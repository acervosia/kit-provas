import { expect, test, vi, afterEach } from 'vitest'
import { novo, esquema } from '../src/dados/caso'
import { analisar } from '../src/regras/analisar'
import { redigir, seguro } from '../src/ia/texto'
import gerar from '../api/gerar-reclamacao'

// MOCK: dados exclusivamente para verificação, sem documentos pessoais.
const caso={...novo(),operadora:'Vivo',pedido:'2026-10-23',protocolo:'DEMO01',
  cobrancas:[{data:'2026-11-02',inicio:'2026-11-01',valor:12990,paga:true}],
  contestacao:'2026-11-08',numero:'DEMO02'}
const data='2026-12-13'
test('exemplo Vivo completo',()=>{
  const a=analisar(caso,data)
  expect(a.efeito).toBe('2026-10-27')
  expect(a.status.texto).toBe('Vencido')
  expect(a.estimativa).toBe(25980)
  expect(a.devida?.medida).toBe('devolução')
  expect(a.eventos.find(e=>e.titulo==='Devolução por banco')?.data).toBe('2027-01-07')
  expect(redigir(caso,'Anatel',data).local).toContain('DEMO02')
})
test('exclui consumo anterior e separa cobranças em aberto',()=>{
  const f=caso.cobrancas[0]
  const a=analisar({...caso,cobrancas:[f,{...f,paga:false},{...f,inicio:caso.pedido}]},data)
  expect(a.aberto).toBe(12990)
  expect(a.estimativa).toBe(25980)
  expect(a.total).toBe(38970)
})
test('agrupa faturas e o único recibo quando há duas cobranças pagas',()=>{
  const primeira=caso.cobrancas[0]
  const segunda={...primeira,data:'2026-11-05',valor:15990}
  const recibo={nome:'recibo-da-segunda.pdf',tipo:'Pagamento' as const,data,
    arquivo:'data:application/pdf;base64,JVBERg=='}
  const fatura={...recibo,nome:'fatura-da-segunda.pdf',tipo:'Fatura' as const}
  const analise=analisar({...caso,cobrancas:[primeira,segunda],provas:[recibo,fatura]},data)
  const provasNasCobrancas=analise.eventos.filter(e=>e.titulo.startsWith('Cobrança de')).flatMap(e=>e.provas??[])
  expect(provasNasCobrancas).toEqual([])
  expect(analise.provasDoCaso).toEqual([recibo,fatura])
})
test('backup inválido e links inseguros',()=>{
  expect(esquema.safeParse({...caso,provas:[{nome:'falso'}]}).success).toBe(false)
  expect(seguro('javascript:alert(1)')).toBe('')
})
const pedido={method:'POST',headers:{'content-type':'application/json'},
  body:{destino:'Procon',corpo:redigir(caso,'Procon',data).corpo}}
function resposta(){
  return {status:vi.fn().mockReturnThis(),json:vi.fn(),setHeader:vi.fn()}
}
afterEach(()=>{vi.unstubAllEnvs();vi.unstubAllGlobals()})
test('sem chave mantém texto local',async()=>{
  vi.stubEnv('IA_API_KEY','')
  const res=resposta()
  await gerar(pedido,res)
  expect(res.json).toHaveBeenCalledWith({local:true})
})
test('recusa anexos no servidor',async()=>{
  const res=resposta()
  await gerar({...pedido,body:{...pedido.body,arquivos:[]}},res)
  expect(res.status).toHaveBeenCalledWith(400)
})
test('provedor só redige trechos sem números',async()=>{
  // MOCK: resposta simulada do provedor de texto.
  vi.stubEnv('IA_API_KEY','simulada')
  for(const [inicio,codigo] of [['Prezado Procon,',200],['Artigo 123',502]] as const){
    vi.stubGlobal('fetch',async()=>Response.json({choices:[{message:{content:JSON.stringify({inicio,fim:'Aguardo retorno.'})}}]}))
    const res=resposta()
    await gerar(pedido,res)
    expect(res.status).toHaveBeenCalledWith(codigo)
  }
})

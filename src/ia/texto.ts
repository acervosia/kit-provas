import type { Caso } from '../dados/caso'
import { analisar } from '../regras/analisar'
import { dataBR, reais } from '../regras/datas'
import { resposta } from '../regras/prazos'

export const destinos=['Operadora/Ouvidoria','Anatel','Consumidor.gov.br','Procon'] as const
export type Destino=typeof destinos[number]
export const sites:Record<string,string>={
  Vivo:'https://vivo.com.br/',Claro:'https://www.claro.com.br/atendimento/ouvidoria',
  TIM:'https://www.tim.com.br/',Oi:'https://www.oi.com.br/',
  Anatel:'https://www.gov.br/anatel/pt-br/consumidor/reclamacao',
  'Consumidor.gov.br':'https://www.consumidor.gov.br/'
}
export function seguro(url:string){
  try {const u=new URL(url); return u.protocol==='https:'&&!u.username&&!u.password?u.href:''}catch{return ''}
}
// MOCK: redação local para funcionamento sem chave e sem conexão.
export function redigir(c:Caso,destino:Destino,agora:string){
  const a=analisar(c,agora)
  const abertura={
    'Operadora/Ouvidoria':'À equipe de atendimento da '+c.operadora+',',
    Anatel:'À Anatel, solicito apoio na solução da minha reclamação contra a '+c.operadora+'.',
    'Consumidor.gov.br':'Peço à '+c.operadora+' uma solução por meio do Consumidor.gov.br.',
    Procon:'Ao Procon, solicito a mediação desta disputa com a '+c.operadora+'.'
  }
  const protocolo=(numero:string)=>numero?' Protocolo '+numero+'.':''
  const fatos=[
    'Em '+dataBR(c.pedido)+', pedi o cancelamento do serviço de '+c.servico.toLowerCase()+
    ' da '+c.operadora+(c.atendente?' com atendente':' sem atendente')+'.'+protocolo(c.protocolo)+
    ' A data de efeito calculada é '+dataBR(a.efeito)+' (RGC, art. '+(c.atendente?'83':'84')+').',
    c.cobrancas.map(f=>'Em '+dataBR(f.data)+', recebi uma cobrança de '+reais(f.valor)+
      ' pelo período iniciado em '+dataBR(f.inicio)+'. '+(f.paga?'Paguei esse valor.':'Não paguei esse valor.')).join(' ')+
      ' Peço a revisão proporcional do período de uso (RGC, art. 58).'
  ]
  if(c.contestacao) fatos.push('Contestei em '+dataBR(c.contestacao)+'.'+protocolo(c.numero)+
    ' O prazo de 30 dias para resposta '+(agora>resposta(c.contestacao)?'terminou':'termina')+
    ' em '+dataBR(resposta(c.contestacao))+' (RGC, art. 61, § 1º). '+
    (c.resposta?'Recebi resposta em '+dataBR(c.resposta)+(c.aceita?' com aceite.':' com negativa.'):'Ainda não recebi resposta.'))
  const vencidos=a.eventos.filter(e=>e.prazo&&!e.feito&&e.data<agora&&
    (e.titulo.startsWith('Protocolo')||e.titulo.includes('pela Anatel')||e.titulo.startsWith('Resposta no Consumidor')))
  if(vencidos.length) fatos.push('Prazos vencidos sem registro de conclusão — '+vencidos.map(e=>
    e.titulo+' em '+dataBR(e.data)+' ('+e.base+')').join(', ')+'.')
  if(a.devida){
    const pedidos=[]
    if(a.pago) pedidos.push('a devolução automática em dobro, estimada em '+reais(a.estimativa)+
      ', acrescida de correção e juros de 1% ao mês (RGC, art. 64 e CDC, art. 42, parágrafo único)')
    if(a.aberto) pedidos.push('o cancelamento de '+reais(a.aberto)+' em aberto')
    fatos.push('Com base no art. 62 do RGC, solicito '+pedidos.join(' e ')+'.')
  } else if(a.aberto&&!c.resposta) fatos.push('Solicito a suspensão do valor contestado e uma nova fatura sem ele (RGC, art. 60).')
  else fatos.push('Solicito a correção das cobranças indevidas e a restituição dos valores pagos em excesso, se confirmados.')
  if(c.provas.length) fatos.push('Documentos disponíveis — '+[...new Set(c.provas.map(p=>p.tipo))].join(', ')+'.')
  const corpo=fatos.join('\n\n')
  const montar=(inicio:string,fim:string)=>[inicio,corpo,fim].join('\n\n')
  return {corpo,montar,local:montar(abertura[destino],'Aguardo a solução e a confirmação por escrito.')}
}

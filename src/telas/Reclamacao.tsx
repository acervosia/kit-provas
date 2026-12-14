import { useState } from 'react'
import { Copy, ExternalLink, Share2, Paperclip, Check } from 'lucide-react'
import { Aviso, Botao, Cabecalho, Campo, Folha, type Acoes } from '../componentes/Base'
import { Dossie } from '../componentes/Dossie'
import { Kit } from '../componentes/Kit'
import { analisar } from '../regras/analisar'
import { hoje } from '../regras/datas'
import { destinos, redigir, seguro, sites, type Destino } from '../ia/texto'

export function Reclamacao(props:Acoes){
  const {caso:c,ir}=props
  const [destino,escolher]=useState<Destino>(destinos[0])
  const [gerado,escrever]=useState('')
  const [aviso,dizer]=useState('')
  const [ocupado,ocupar]=useState(false)
  const [url,definir]=useState('')
  const a=analisar(c,hoje())
  const modelo=redigir(c,destino,hoje())
  const texto=gerado||modelo.local
  const site=sites[destino===destinos[0]?c.operadora:destino]
  const endereco=seguro(typeof site==='string'?site:url)
  const bloqueado=destino==='Anatel'&&!a.canal.liberada
  const livre=destino===destinos[0]||c.kit
  async function gerar(){
    dizer('');ocupar(true)
    try{
      const r=await fetch('/api/gerar-reclamacao',{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({destino,corpo:modelo.corpo}),signal:AbortSignal.timeout(15000)})
      if(!r.ok) throw Error()
      const dados=await r.json()
      if(!dados.inicio||!dados.fim) throw Error()
      escrever(modelo.montar(dados.inicio,dados.fim))
      dizer('Redação atualizada. Confira antes de enviar.')
    }catch{dizer('IA indisponível. O texto local já está pronto para copiar.')}
    finally{ocupar(false)}
  }
  async function copiar(){
    try{await navigator.clipboard.writeText(texto);dizer('Reclamação copiada.')}
    catch{dizer('Selecione o texto na folha e use Copiar no seu aparelho.')}
  }
  async function compartilhar(){
    if(!navigator.share){await copiar();return}
    try{await navigator.share({text:texto})}
    catch(e){if(!(e instanceof Error&&e.name==='AbortError')) dizer('Não foi possível compartilhar. Use Copiar.')}
  }
  return <>
    <Cabecalho voltar={()=>ir('linha')} nome="Linha do tempo" acao={<small>Caso {c.codigo}</small>}/>
    <main className="limite carta-ficha">
      <div className="titulo-ficha"><div className="grupo">
        <span className="aba-ficha">Caso {c.codigo}</span>
        <h1>Reclamação pronta</h1>
      </div></div>
      <div className="canais-ficha grupo">
      <label>Destino
        <select aria-label="Destino" value={destino} disabled={ocupado} onChange={e=>{
          escolher(e.target.value as Destino); escrever('');definir('');dizer('')
        }}>
          {destinos.map((d,i)=><option value={d} key={d}>{d}{i===0?' · Grátis':c.kit?'':' · Kit completo'}</option>)}
        </select>
      </label>
      {livre && !bloqueado && !site && <Campo rotulo={destino==='Procon'?'Site do Procon do seu estado':'Site da operadora'}
        type="url" placeholder="https://" value={url} onChange={e=>definir(e.target.value)}/>}
      </div>
      {bloqueado?<Folha className="grupo">
        <h2>Falta o protocolo</h2>
        <p>Para reclamar na Anatel, informe o protocolo da operadora em “Atualizar andamento”.</p>
        <Botao onClick={()=>ir('linha')}>Voltar à linha do tempo</Botao>
      </Folha>:!livre?<Kit {...props}/>:<>
        <Folha className="papel-carta">
          <div className="protocolo-carta"><span>Texto da reclamação</span><span>{c.operadora} · {c.servico}</span></div>
          <p className="texto">{texto}</p>
        </Folha>
        <section className="grupo anexos-carta"><h2>Anexe estas provas</h2>
          {c.provas.length?<ul>{c.provas.map((p,i)=><li className="flex gap-2 py-1" key={i}>
            <Check/>{p.tipo} · {p.nome}</li>)}</ul>:<p>Separe a fatura, o protocolo e o comprovante de pagamento, se houver.</p>}
          <Botao onClick={()=>ir('provas')}><Paperclip/>Revisar provas</Botao>
        <details><summary>Ajustar o texto com IA</summary>
          <p className="miudo mb-3">Ao ajustar, você envia o texto do caso, incluindo protocolos, ao serviço de IA. Os arquivos ficam no aparelho. Datas, pedidos e artigos são mantidos.</p>
          <Botao disabled={ocupado} onClick={gerar}>{ocupado?'Ajustando…':'Ajustar redação'}</Botao>
        </details>
        {c.kit?<Dossie caso={c} texto={texto}/>:<p className="miudo">Para imprimir o dossiê, selecione um dos destinos do Kit completo.</p>}
        </section>
      </>}
    </main>
    {!bloqueado&&livre && <div className="barra acoes"><div className="limite flex gap-1">
      <Botao className="principal" onClick={copiar}><Copy/>Copiar</Botao>
      <Botao className="livre" onClick={compartilhar}><Share2/>Compartilhar</Botao>
      {endereco?<a className="botao livre" href={endereco} target="_blank" rel="noreferrer"><ExternalLink/>Abrir site</a>:
        <Botao className="livre" onClick={()=>dizer('Preencha o site oficial com https:// no campo acima.')}><ExternalLink/>Abrir site</Botao>}
    </div></div>}
    {aviso && <Aviso texto={aviso} fechar={()=>dizer('')}/>}
  </>
}

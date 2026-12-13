import { useRef, useState } from 'react'
import { ArrowRight, Camera, FileText, Image, Plus, X, FolderOpen } from 'lucide-react'
import { tipos, type Prova } from '../dados/caso'
import { dataBR, hoje } from '../regras/datas'
import { baixar } from '../dados/banco'
import { Botao, Cabecalho, Modal, Barra, Aviso, type Acoes } from '../componentes/Base'

const imagens='image/jpeg,image/png,image/webp'
export function Provas({caso:c,ir,salvar}:Acoes){
  const [aberto,abrir]=useState(false)
  const [erro,avisar]=useState('')
  const [lendo,ocupar]=useState(false)
  const campo=useRef<HTMLInputElement>(null)
  function escolher(origem:string){
    const el=campo.current!
    el.accept=origem==='Arquivo'?imagens+',application/pdf':imagens
    if(origem==='Câmera') el.setAttribute('capture','environment')
    else el.removeAttribute('capture')
    el.click()
    abrir(false)
  }
  function anexar(f:File){
    if(![...imagens.split(','),'application/pdf'].includes(f.type)||!f.size){
      avisar('Escolha uma imagem JPG, PNG, WebP ou um PDF válido.');return
    }
    ocupar(true)
    const leitor=new FileReader()
    leitor.onerror=()=>{avisar('Não consegui ler a prova. Selecione o arquivo novamente.');ocupar(false)}
    leitor.onload=async ()=>{
      const prova:Prova={nome:f.name,tipo:'Outro',data:hoje(),arquivo:String(leitor.result)}
      await salvar({...c,provas:[...c.provas,prova]})
      ocupar(false)
    }
    leitor.readAsDataURL(f)
  }
  return <>
    <Cabecalho voltar={()=>ir('casos')} nome="Meus casos" acao={<small>{c.operadora} · {c.servico}</small>}/>
    <main className="limite">
      <h1>Provas</h1>
      <p className="mt-3">Junte faturas, recibos e prints. Selecione o tipo de cada documento.</p>
      {c.cobrancas.length>1 && <p className="miudo">Adicione faturas e recibos na ordem em que cadastrou as cobranças.</p>}
      {!c.provas.length && <p className="miudo">Ainda sem anexos. Você pode adicioná-los depois.</p>}
      <ul>{c.provas.map((p,i)=><li key={i} className="flex items-start gap-3 py-5 border-b border-[var(--linha)]">
        <button aria-label={'Baixar '+p.nome} onClick={()=>baixar(p.arquivo,p.nome)}
          className="w-12 h-16 shrink-0 rounded-lg bg-white grid place-items-center border border-[var(--linha)]">
          {p.arquivo.startsWith('data:image')?<img src={p.arquivo} className="w-full h-16 object-cover rounded-lg" alt=""/>:
            <span className="grid justify-items-center gap-1 text-xs"><FileText/>PDF</span>}
        </button>
        <div className="grow">
          <strong>{p.nome}</strong><small className="block">Adicionada em {dataBR(p.data)}</small>
          <select className="mt-2 max-w-64" aria-label={'Tipo de '+p.nome} value={p.tipo}
            onChange={e=>void salvar({...c,provas:c.provas.map((item,n)=>n===i?{...item,tipo:e.target.value as Prova['tipo']}:item)})}>
            {tipos.map(t=><option key={t}>{t}</option>)}
          </select>
        </div>
        <Botao className="livre" aria-label={'Remover '+p.nome} onClick={()=>{
          if(confirm('Remover '+p.nome+' deste caso?')) void salvar({...c,provas:c.provas.filter((_,n)=>n!==i)})
        }}><X/></Botao>
      </li>)}</ul>
      <Botao className="w-full" disabled={lendo} onClick={()=>abrir(true)}><Plus/>{lendo?'Lendo arquivo…':'Adicionar prova'}</Botao>
      <p className="miudo">Os anexos ficam só neste aparelho. Toque na miniatura para baixar.</p>
      <input hidden type="file" ref={campo} onChange={e=>{
        const f=e.target.files?.[0]; if(f) anexar(f);e.target.value=''
      }}/>
    </main>
    <Barra><Botao className="principal" disabled={lendo} onClick={()=>ir('linha')}>Ver linha do tempo<ArrowRight/></Botao></Barra>
    {aberto && <Modal titulo="Adicionar prova" fechar={()=>abrir(false)}>
      <div className="grid">{[Camera,Image,FolderOpen].map((Icone,i)=>{
        const nome=['Câmera','Galeria','Arquivo'][i]
        return <Botao key={nome} className="livre !justify-start !min-h-14" onClick={()=>escolher(nome)}><Icone/>{nome}</Botao>
      })}</div><small>Fotos em JPG, PNG, WebP ou documento PDF.</small>
    </Modal>}
    {erro && <Aviso texto={erro} fechar={()=>avisar('')}/>}
  </>
}

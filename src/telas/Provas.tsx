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
      <div className="titulo-ficha">
        <div className="grupo">
          <span className="aba-ficha">Documentos do caso</span>
          <h1>Provas</h1>
          <p>Junte faturas, recibos e prints. Selecione o tipo de cada documento.</p>
        </div>
        <Botao disabled={lendo} onClick={()=>abrir(true)}><Plus/>{lendo?'Lendo arquivo…':'Adicionar prova'}</Botao>
      </div>
      {c.cobrancas.length>1 && <p className="miudo">A linha do tempo agrupa faturas e recibos deste caso.</p>}
      <section className="painel-provas">
        <h2>{c.provas.length===1?'1 arquivo':c.provas.length+' arquivos'}</h2>
        {!c.provas.length && <p className="miudo">Ainda sem anexos. Você pode adicioná-los depois.</p>}
      <ul>{c.provas.map((p,i)=><li key={i} className="flex items-start gap-2 sm:gap-4 py-4">
        <button aria-label={'Baixar '+p.nome} onClick={()=>baixar(p.arquivo,p.nome)}
          className="arquivo-miniatura w-12 h-16 shrink-0 grid place-items-center">
          {p.arquivo.startsWith('data:image')?<img src={p.arquivo}  alt=""/>:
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
      </section>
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

import { createPortal } from 'react-dom'
import { useState } from 'react'
import { Printer, Share2 } from 'lucide-react'
import type { Caso } from '../dados/caso'
import { analisar } from '../regras/analisar'
import { dataBR, hoje } from '../regras/datas'
import { Botao } from './Base'
import { salvar } from '../dados/banco'

export function Dossie({caso:c,texto}:{caso:Caso,texto:string}){
  const [mensagem,dizer]=useState('')
  const eventos=analisar(c,hoje()).eventos
  const conteudo=['Dossiê • '+c.codigo,texto,'Linha do tempo',...eventos.map(e=>
    dataBR(e.data)+' — '+e.titulo+' • '+e.base+'\n'+e.detalhe),'Provas',...c.provas.map(p=>p.tipo+' — '+p.nome)].join('\n\n')
  async function compartilhar(){
    try{
      if(!navigator.share) throw Error()
      const arquivos=await Promise.all(c.provas.map(async p=>{
        const blob=await (await fetch(p.arquivo)).blob()
        return new File([blob],p.nome,{type:blob.type})
      }))
      const dados={text:conteudo,...(arquivos.length?{files:arquivos}:{})}
      if(!navigator.canShare?.(dados)) throw Error()
      await navigator.share(dados)
    }catch(e){
      if(e instanceof Error && e.name==='AbortError') return
      salvar(conteudo,'text/plain','dossie-'+c.codigo+'.txt')
      dizer('Dossiê em texto baixado. Anexe os documentos separadamente.')
    }
  }
  return <>
    <section className="grupo">
      <h2>Dossiê do caso</h2>
      <p className="miudo">A impressão inclui as fotos. Junte os PDFs à parte. Ao compartilhar o dossiê, você também compartilha as provas.</p>
      <Botao onClick={()=>window.print()}><Printer/>Imprimir ou salvar em PDF</Botao>
      <Botao onClick={compartilhar}><Share2/>Compartilhar com provas</Botao>
      {mensagem && <p role="status">{mensagem}</p>}
    </section>
    {createPortal(<div className="imprimir"><h1>Kit de Provas</h1><p className="texto">{conteudo}</p>
      {c.provas.filter(p=>p.arquivo.startsWith('data:image')).map((p,i)=><img key={i} src={p.arquivo} alt={p.nome}/>)}
    </div>,document.getElementById('raiz')!)}
  </>
}

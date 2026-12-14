import type { ComponentProps, ReactNode } from 'react'
import { ArrowLeft, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import type { Caso } from '../dados/caso'

export type Acoes={caso:Caso, salvar:(c:Caso,tela?:Tela)=>Promise<void>, ir:(t:Tela)=>void}
export type Tela='casos'|'novo'|'provas'|'linha'|'texto'
export function Botao({className='',...props}:ComponentProps<'button'>) {
  return <button type="button" className={'botao '+className} {...props}/>
}
export function Campo({rotulo,...props}:ComponentProps<'input'> & {rotulo:string}){
  return <label>{rotulo}<input {...props}/></label>
}
export function Folha({children,className=''}:{children:ReactNode,className?:string}){
  return <section className={'folha '+className}>{children}</section>
}
export function Aviso({texto,fechar}:{texto:string,fechar:()=>void}) {
  return <div role="alert" className="aviso">{texto}<Botao aria-label="Fechar aviso" className="livre" onClick={fechar}><X/></Botao></div>
}
export function Cabecalho({voltar,nome,acao}:{voltar?:()=>void,nome?:string,acao?:ReactNode}) {
  return <header className="cabecalho-app"><div className="limite">
    {voltar?<Botao className="livre retorno" onClick={voltar}><ArrowLeft/>{nome}</Botao>:
      <div className="marca"><img src="/pasta-192.png" alt=""/>Kit de Provas</div>}
    {acao ?? <span className="indice">Arquivo local</span>}
  </div></header>
}
export function Barra({children}:{children:ReactNode}) {
  return <div className="barra"><div className="limite flex gap-2">{children}</div></div>
}
export function Modal({titulo,fechar,children}:{titulo:string,fechar:()=>void,children:ReactNode}){
  const ref=useRef<HTMLDialogElement>(null)
  useEffect(()=>{ref.current?.showModal()},[])
  return <dialog ref={ref} onCancel={fechar} aria-label={titulo}>
    <div className="flex justify-between items-center mb-4"><h2>{titulo}</h2>
      <Botao className="livre" aria-label="Fechar" onClick={fechar}><X/></Botao></div>{children}
  </dialog>
}

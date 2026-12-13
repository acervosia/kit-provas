import { useRef, useState } from 'react'
import { ArrowDownToLine, ArrowUpFromLine, ChevronRight, FolderOpen, Plus, Paperclip } from 'lucide-react'
import { exportar, importar } from '../dados/banco'
import type { Caso } from '../dados/caso'
import { analisar } from '../regras/analisar'
import { hoje, reais, dataBR } from '../regras/datas'
import { Botao, Cabecalho, Aviso } from '../componentes/Base'

type Props={casos:Caso[], abrir:(c?:Caso)=>void, atualizar:(c:Caso[])=>void}
export function MeusCasos({casos,abrir,atualizar}:Props){
  const arquivo=useRef<HTMLInputElement>(null)
  const [aviso,dizer]=useState('')
  const [ocupado,ocupar]=useState(false)
  async function restaurar(f:File) {
    ocupar(true)
    try{
      const dados=await importar(f,casos)
      if(dados){atualizar(dados); dizer('Backup importado.')}
    }catch{dizer('Não consegui importar. Confira o arquivo JSON e o espaço no aparelho e tente de novo.')}
    finally{ocupar(false)}
  }
  const criar=<Botao className="principal" onClick={()=>abrir()}><Plus/>Novo caso</Botao>
  return <>
    <Cabecalho/>
    <main className="limite">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1>Meus casos</h1>{casos.length>0 && criar}
      </div>
      <p className="mt-2 text-[var(--apoio)]">Cobrança depois do cancelamento</p>
      {!casos.length && <div className="py-12 grid justify-items-center gap-5 text-center">
        <FolderOpen className="!size-14 text-[var(--verde)]"/>
        <p className="max-w-72">Reúna as faturas e os protocolos para contestar uma cobrança.</p>{criar}
      </div>}
      {[false,true].map(fechado=>{
        const grupo=casos.filter(c=>c.encerrado===fechado).sort((a,b)=>b.pedido.localeCompare(a.pedido))
        return grupo.length>0 && <section key={String(fechado)} className="grid gap-3 mt-10">
          <h2>{fechado?'Encerrados':'Em andamento'}</h2>
          {grupo.map(c=>{
            const {total,status,principal}=analisar(c,hoje())
            return <button key={c.codigo} className="folha text-left hover:border-neutral-500" onClick={()=>abrir(c)}>
              <div className="flex justify-between items-start gap-2 flex-wrap">
                <h3>{c.operadora} · {c.servico}</h3><span className={'selo '+status.cor}>{status.texto}</span>
              </div>
              <div className="flex justify-between items-center my-3">
                <div><small>Valor em disputa</small><div className="text-2xl font-semibold">{reais(total)}</div></div><ChevronRight/>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 miudo border-t border-[var(--linha)] pt-3">
                <span>{principal&&!fechado?principal.titulo+' · '+dataBR(principal.data):'Caso '+c.codigo}</span>
                <span className="flex items-center gap-1"><Paperclip/>{c.provas.length} {c.provas.length===1?'prova':'provas'}</span>
              </div>
            </button>
          })}
        </section>
      })}
    </main>
    <footer className="limite mt-auto border-t border-[var(--linha)] py-6">
      <p className="miudo">Seus casos ficam neste navegador. Guarde uma cópia privada antes de trocar de aparelho ou limpar os dados.</p>
      <div className="flex flex-wrap gap-2 mt-2 -ml-2">
        {casos.length>0 && <Botao className="livre" onClick={()=>exportar(casos)}><ArrowDownToLine/>Exportar backup</Botao>}
        <Botao className="livre" disabled={ocupado} onClick={()=>arquivo.current?.click()}><ArrowUpFromLine/>
          {ocupado?'Importando…':'Importar backup'}</Botao>
        <input ref={arquivo} hidden type="file" accept=".json,application/json" onChange={e=>{
          const f=e.target.files?.[0]; if(f) void restaurar(f); e.target.value=''
        }}/>
      </div>
    </footer>
    {aviso && <Aviso texto={aviso} fechar={()=>dizer('')}/>}
  </>
}

import { useRef, useState } from 'react'
import { ArrowDownToLine, ArrowUpFromLine, ChevronRight, Plus, Paperclip } from 'lucide-react'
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
      <div className="capa-ficha">
        <div className="grupo">
          <span className="aba-ficha">Cobrança depois do cancelamento</span>
          <h1>Meus casos</h1>
        </div>
        {criar}
      </div>
      {!casos.length && <section className="pasta-vazia">
        <div>
          <h2>Nenhum caso registrado</h2>
          <p>Reúna as faturas e os protocolos para contestar uma cobrança.</p>
        </div>
        <img className="pasta-desenho" src="/pasta-arquivo.svg" width={308} height={207} alt=""/>
      </section>}
      {[false,true].map(fechado=>{
        const grupo=casos.filter(c=>c.encerrado===fechado).sort((a,b)=>b.pedido.localeCompare(a.pedido))
        return grupo.length>0 && <section key={String(fechado)} className="lista-arquivo">
          <h2>{fechado?'Encerrados':'Em andamento'}</h2>
          {grupo.map(c=>{
            const {total,status,principal}=analisar(c,hoje())
            return <button key={c.codigo} className="ficha-caso" onClick={()=>abrir(c)}>
              <div>
                <span className="codigo">Caso {c.codigo}</span>
                <h3>{c.operadora} · {c.servico}</h3>
                <span className="miudo flex items-center gap-1"><Paperclip/>{c.provas.length} {c.provas.length===1?'prova':'provas'}</span>
              </div>
              <div className="valor-ficha">
                <small>Valor em disputa</small><strong>{reais(total)}</strong>
              </div>
              <div className="prazo-ficha">
                <span className={'selo '+status.cor}>{status.texto}</span>
                {principal&&!fechado && <div className="mt-2">{principal.titulo} · {dataBR(principal.data)}</div>}
              </div>
              <ChevronRight/>
            </button>
          })}
        </section>
      })}
    </main>
    <footer className="limite rodape-arquivo mt-auto border-t border-[var(--linha)]">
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

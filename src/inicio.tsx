import { createRoot } from 'react-dom/client'
import { useEffect, useState } from 'react'
import { novo, esquema, type Caso } from './dados/caso'
import { ler, gravar } from './dados/banco'
import { Aviso, Botao, type Tela } from './componentes/Base'
import { MeusCasos } from './telas/MeusCasos'
import { NovoCaso } from './telas/NovoCaso'
import { Provas } from './telas/Provas'
import { LinhaDoTempo } from './telas/LinhaDoTempo'
import { Reclamacao } from './telas/Reclamacao'
import './estilo/base.css'
import './estilo/detalhes.css'
import './estilo/fichas.css'

function Aplicativo(){
  const [casos,atualizar]=useState<Caso[]>([])
  const [caso,selecionar]=useState<Caso>()
  const [tela,mudar]=useState<Tela>('casos')
  const [erro,avisar]=useState('')
  const [estado,definir]=useState('abrindo')
  function carregar(){
    definir('abrindo')
    ler().then(lista=>{atualizar(lista);definir('pronto')}).catch(()=>definir('erro'))
  }
  useEffect(carregar,[])
  useEffect(()=>{
    window.scrollTo(0,0)
    const titulo=document.querySelector('h1')
    if(titulo){titulo.tabIndex=-1;titulo.focus({preventScroll:true})}
  },[tela,estado==='abrindo'])
  function ir(t:Tela){avisar('');mudar(t)}
  function abrir(c?:Caso){selecionar(c||novo());ir(c?'linha':'novo')}
  async function salvar(c:Caso,t?:Tela){
    const valido=esquema.safeParse(c)
    if(!valido.success){
      avisar('Confira as datas, os valores e os protocolos. Para manter o registro na Anatel, informe um protocolo.')
      return
    }
    definir('gravando')
    try{
      await gravar([valido.data])
      atualizar(lista=>[valido.data,...lista.filter(item=>item.codigo!==c.codigo)])
      selecionar(valido.data); avisar('')
      if(t) ir(t)
    }catch{avisar('Não foi possível salvar. Confira o espaço no aparelho e tente novamente.')}
    finally{definir('pronto')}
  }
  if(estado==='abrindo') return <main className="limite" role="status">Abrindo seus casos…</main>
  if(estado==='erro') return <main className="limite"><h1>Não foi possível abrir seus casos</h1>
    <p>Permita o armazenamento neste navegador e tente de novo.</p><Botao onClick={carregar}>Tentar de novo</Botao></main>
  const props={caso:caso!,salvar,ir}
  return <>
    {tela==='casos' && <MeusCasos casos={casos} abrir={abrir} atualizar={atualizar}/>}
    {tela==='novo' && <NovoCaso {...props} editar={casos.some(c=>c.codigo===caso?.codigo)}/>}
    {tela==='provas' && <Provas {...props}/>}
    {tela==='linha' && <LinhaDoTempo {...props}/>}
    {tela==='texto' && <Reclamacao {...props}/>}
    {erro && <Aviso texto={erro} fechar={()=>avisar('')}/>}
    {estado==='gravando' && <div role="status" className="fixed inset-0 z-10 grid place-items-center bg-white/80">Salvando…</div>}
  </>
}
createRoot(document.getElementById('raiz')!).render(<Aplicativo/>)

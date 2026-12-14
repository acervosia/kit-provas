import { useState } from 'react'
import { ArrowRight, CalendarPlus, Check, Info, Paperclip, Pencil, Plus } from 'lucide-react'
import { Botao, Cabecalho, Folha, Barra, type Acoes } from '../componentes/Base'
import { Andamento } from '../componentes/Andamento'
import { analisar } from '../regras/analisar'
import { hoje, reais, dataBR, situacao } from '../regras/datas'
import { baixar, calendario } from '../dados/banco'

export function LinhaDoTempo(props:Acoes) {
  const {caso:c,ir}=props
  const [aberto,abrir]=useState(false)
  const [historico,mostrar]=useState(false)
  const agora=hoje()
  const a=analisar(c,agora)
  return <>
    <Cabecalho voltar={()=>ir('casos')} nome="Meus casos"
      acao={<Botao className="livre" onClick={()=>ir('novo')}><Pencil/>Editar caso</Botao>}/>
    <main className="limite">
      <h1>Linha do tempo</h1>
      <p className="mt-2">{c.operadora} · {c.servico} · {reais(a.total)}</p>
      <Folha className="grupo">
        <div className="flex justify-between gap-2 flex-wrap items-center"><h2>Próximo passo</h2>
          <span className={'selo '+a.status.cor}>{a.status.texto}</span></div>
        <div><p>{a.passo}</p>
          {a.devida && a.pago>0 && !c.encerrado && <>
            <p className="mt-3 font-semibold text-xl">{reais(a.estimativa)} estimados</p>
            <p className="miudo mt-1">Devolução automática devida. Estimativa sem juros e correção.</p>
          </>}
        </div>
        <Botao onClick={()=>abrir(true)}>Atualizar andamento</Botao>
      </Folha>
      {!c.atendente && (c.pedido<'2026' || a.efeito>='2028') &&
        <p className="miudo">Confira os feriados. O calendário cobre apenas 2026 e 2027.</p>}
      <ol className="eixo">{a.eventos.map((e,i)=>{
        const pendente=e.prazo&&!e.feito
        const estado=situacao(e.data,agora)
        return <li key={i}>
          <span className={'marco '+(pendente?estado.cor:'verde')}>{pendente?<Info/>:<Check/>}</span>
          <div className="flex gap-2 items-center flex-wrap">
            <strong>{e.titulo}</strong>
            {pendente && <span className={'selo '+estado.cor}>{estado.texto}</span>}
          </div>
          <div className="miudo mt-1">{e.data>agora?'Estimado em ':e.prazo?'Prazo até ':''}
            <time dateTime={e.data}>{dataBR(e.data)}</time> · {e.base}</div>
          <p className="mt-2">{e.detalhe}</p>
          {e.provas?.map((p,n)=><Botao key={n} className="livre !flex !text-left" onClick={()=>baixar(p.arquivo,p.nome)}>
            <Paperclip/>{p.nome}</Botao>)}
          {e.prazo && (historico || (pendente && e.data>=agora)) && <Botao className="livre -ml-2 !text-[var(--verde)]" onClick={()=>calendario(e.data,e.titulo,c.codigo)}>
            <CalendarPlus/>Adicionar ao calendário</Botao>}
        </li>
      })}</ol>
      {a.provasDoCaso.length>0 && <Folha className="grupo">
        <h2>Faturas e recibos do caso</h2>
        <p className="miudo">Confira nos arquivos a qual cobrança cada documento se refere.</p>
        <ul>{a.provasDoCaso.map((p,i)=><li key={i}>
          <Botao className="livre !text-left" onClick={()=>baixar(p.arquivo,p.nome)}>
            <Paperclip/>{p.nome}
          </Botao>
        </li>)}</ul>
      </Folha>}
      <Botao className="w-full" onClick={()=>ir('provas')}><Plus/>Adicionar ou revisar provas ({c.provas.length})</Botao>
      <Botao className="livre" aria-pressed={historico} onClick={()=>mostrar(!historico)}>
        <CalendarPlus/>{historico?'Ocultar agenda de prazos anteriores':'Ver agenda de prazos anteriores'}
      </Botao>
      <p className="miudo">Prazos calculados pelo RGC da Anatel (Res. 765/2023) e pelo CDC. Confira as datas dos seus documentos.</p>
    </main>
    <Barra><Botao className="principal" onClick={()=>ir('texto')}>Preparar reclamação<ArrowRight/></Botao></Barra>
    {aberto && <Andamento {...props} fechar={()=>abrir(false)}/>}
  </>
}

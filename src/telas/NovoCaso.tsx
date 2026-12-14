import { useState, useEffect } from 'react'
import { ArrowRight, Check, ChevronRight, Pencil } from 'lucide-react'
import { servicos, type Caso } from '../dados/caso'
import { dataBR, hoje } from '../regras/datas'
import { Botao, Cabecalho, Campo, type Acoes } from '../componentes/Base'
import { Cobrancas } from '../componentes/Cobrancas'

const operadoras=['Vivo','Claro','TIM','Oi']
const perguntas=['Qual é a sua operadora?','Qual serviço você cancelou?','Quando pediu o cancelamento?',
  'Como você cancelou?','Qual é o protocolo do cancelamento?','O que a operadora cobrou?',
  'Você já contestou a cobrança?','Quando fez a contestação?']

export function NovoCaso({caso,salvar,ir,editar}:Acoes & {editar:boolean}){
  const [c,definir]=useState(caso)
  const [etapa,passo]=useState(0)
  const [outra,personalizar]=useState(!!c.operadora&&!operadoras.includes(c.operadora))
  const [visitada,visitar]=useState(editar?7:-1)
  const voltar=()=>etapa?passo(etapa-1):ir(editar?'linha':'casos')
  const mudar=(dados:Partial<Caso>)=>definir({...c,...dados})
  function avancar(dados:Partial<Caso>={}){
    mudar(dados)
    visitar(Math.max(visitada,etapa))
    passo(etapa+1)
  }
  useEffect(()=>{window.scrollTo(0,0);document.querySelector('h1')?.focus()},[etapa])
  const anteriores=['',c.operadora,c.servico,dataBR(c.pedido),c.atendente?'Com atendente':'Sem atendente',
    c.protocolo||'Sem protocolo',c.cobrancas.length===1?'1 cobrança':c.cobrancas.length+' cobranças','Já contestei']
  function opcao(nome:string,acao:()=>void,selecionada=false){
    return <Botao key={nome} className="opcao" data-revisada={selecionada && visitada>=etapa || undefined} onClick={acao}>
      {nome}{selecionada && visitada>=etapa?<Check/>:<ChevronRight/>}
    </Botao>
  }
  const destino=editar?'linha':'provas'
  const minimo=c.cobrancas.map(f=>f.data).sort().at(-1)
  const concluir=(dados:Caso)=>void salvar(dados,destino)
  return <>
    <Cabecalho voltar={voltar} nome="Voltar" acao={<Botao className="livre" onClick={()=>{
      if(confirm('Sair sem salvar as alterações?')) ir(editar?'linha':'casos')
    }}>Sair</Botao>}/>
    <main className="limite formulario-ficha">
      <div className="identificacao-ficha">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <strong className="aba-ficha">{editar?'Editar caso':'Novo caso'}</strong>
          <span className="etapa-ficha">Etapa {etapa+1} de 8</span>
        </div>
        <progress value={etapa+1} max="8" aria-label="Progresso"/>
        <h1 tabIndex={-1}>{perguntas[etapa]}</h1>
        {etapa>0 && <Botao className="livre revisao-ficha mt-3" onClick={voltar}><Pencil/>{anteriores[etapa]}</Botao>}
      </div>
      <form key={etapa} className="respostas-ficha" onSubmit={e=>{
        e.preventDefault()
        if(etapa===7) concluir(c)
        else avancar()
      }}>
        {etapa===0 && !outra && <>
          {operadoras.map(o=>opcao(o,()=>avancar({operadora:o}),c.operadora===o))}
          {opcao('Outra operadora',()=>{personalizar(true);mudar({operadora:''})})}
        </>}
        {etapa===0 && outra && <>
          <Campo rotulo="Nome da operadora" required maxLength={60} pattern=".*\S.*" value={c.operadora}
            onChange={e=>mudar({operadora:e.target.value})}/>
          <Botao className="livre" onClick={()=>personalizar(false)}>Ver lista</Botao>
        </>}
        {etapa===1 && servicos.map(s=>opcao(s,()=>avancar({servico:s}),c.servico===s))}
        {etapa===2 && <Campo rotulo="Data do pedido" type="date" required min="1900-01-01" max={hoje()}
          value={c.pedido} onChange={e=>mudar({pedido:e.target.value})}/>}
        {etapa===3 && <>
          {opcao('Com atendente',()=>avancar({atendente:true}),c.atendente)}
          {opcao('Sem atendente',()=>avancar({atendente:false}),!c.atendente)}
          <p className="miudo">App, site ou menu automático contam como atendimento sem atendente.</p>
        </>}
        {etapa===4 && <>
          <Campo rotulo="Protocolo (opcional)" maxLength={60} value={c.protocolo} onChange={e=>mudar({protocolo:e.target.value})}/>
          <p className="miudo">Pode preencher depois. A Anatel pede um protocolo da operadora.</p>
        </>}
        {etapa===5 && <Cobrancas pedido={c.pedido} lista={c.cobrancas} mudar={cobrancas=>mudar({cobrancas})}/>}
        {etapa===6 && <>
          {opcao('Sim, já contestei',()=>avancar(),!!c.contestacao)}
          {opcao('Ainda não',()=>concluir({...c,contestacao:'',numero:'',resposta:'',aceita:false}),!c.contestacao)}
          <p className="miudo">Agrupe no mesmo caso só as cobranças da mesma contestação.</p>
        </>}
        {etapa===7 && <>
          <Campo rotulo="Data da contestação" type="date" min={minimo} max={hoje()} required
            value={c.contestacao} onChange={e=>mudar({contestacao:e.target.value})}/>
          <Campo rotulo="Protocolo da contestação (opcional)" maxLength={60}
            value={c.numero} onChange={e=>mudar({numero:e.target.value})}/>
        </>}
        {((etapa===0&&outra)||[2,4,5,7].includes(etapa)) &&
          <Botao type="submit" className="principal mt-3">{etapa===7?editar?'Salvar alterações':'Salvar caso':'Continuar'}<ArrowRight/></Botao>}
      </form>
    </main>
  </>
}

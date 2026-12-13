import { useState } from 'react'
import { Botao, Campo, Modal, type Acoes } from './Base'
import { hoje } from '../regras/datas'
import type { Caso } from '../dados/caso'

export function Andamento({caso,salvar,fechar}:Acoes & {fechar:()=>void}){
  const [c,definir]=useState(caso)
  const mudar=(campos:Partial<Caso>)=>definir({...c,...campos})
  const marcar=(texto:string,campo:'comprovante'|'aceita'|'avaliou'|'encerrado')=>
    <label className="flex! items-center min-h-11 gap-3!">
      <input type="checkbox" className="!size-5 !min-h-5" checked={c[campo]} onChange={e=>mudar({[campo]:e.target.checked})}/>{texto}
    </label>
  const data=(rotulo:string,campo:'contestacao'|'resposta'|'anatel'|'consumidor'|'retorno'|'respostaAnatel',
    min:string,limpar:Partial<Caso>={})=>
    <Campo rotulo={rotulo} type="date" min={min} max={hoje()} value={c[campo]} onChange={e=>
      mudar({[campo]:e.target.value,...(!e.target.value?limpar:{})})}/>
  return <Modal titulo="Atualizar andamento" fechar={fechar}>
    <form className="grupo" onSubmit={async e=>{e.preventDefault();await salvar(c);fechar()}}>
      <p className="miudo">Preencha apenas o que já aconteceu. Deixe as demais datas em branco.</p>
      <Campo rotulo="Protocolo de cancelamento" maxLength={60} value={c.protocolo} onChange={e=>mudar({protocolo:e.target.value})}/>
      {marcar('Recebi o comprovante de cancelamento','comprovante')}
      {data('Contestação na operadora','contestacao',c.cobrancas.map(f=>f.data).sort().at(-1)!,{numero:'',resposta:'',aceita:false})}
      {c.contestacao && <>
        <Campo rotulo="Protocolo de contestação" maxLength={60} value={c.numero} onChange={e=>mudar({numero:e.target.value})}/>
        {data('Resposta da operadora','resposta',c.contestacao,{aceita:false})}
        {c.resposta && marcar('A operadora aceitou a contestação','aceita')}
      </>}
      <h3>Outros canais</h3>
      {c.protocolo.trim()||c.numero.trim()||c.anatel?data('Registrei na Anatel','anatel',c.pedido,{respostaAnatel:''}):
        <p className="miudo">Registre um protocolo da operadora para usar a Anatel.</p>}
      {c.anatel && data('Resposta pela Anatel','respostaAnatel',c.anatel)}
      {data('Registrei no Consumidor.gov.br','consumidor',c.pedido,{retorno:'',avaliou:false})}
      {c.consumidor && data('Resposta no Consumidor.gov.br','retorno',c.consumidor,{avaliou:false})}
      {c.retorno && marcar('Já avaliei a resposta','avaliou')}
      {marcar('Caso encerrado','encerrado')}
      <Botao type="submit" className="principal">Salvar andamento</Botao>
    </form>
  </Modal>
}

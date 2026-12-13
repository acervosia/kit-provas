import type { Caso, Prova } from '../dados/caso'
import { reais, dataBR, situacao } from './datas'
import * as r from './prazos'

export type Evento = {
  data:string, titulo:string, detalhe:string, base:string, prazo?:boolean, feito?:boolean, provas?:Prova[]
}
export function analisar(c:Caso, agora:string) {
  const efeito=c.atendente?r.comAtendente(c.pedido):r.semAtendente(c.pedido)
  const eventos:Evento[]=[]
  const adicionar=(e:Evento)=>eventos.push(e)
  const prazo=(data:string,titulo:string,base:string,detalhe:string,feito=false)=>
    adicionar({data,titulo,base,detalhe,prazo:true,feito})
  const documentos=(...tipos:string[])=>c.provas.filter(p=>tipos.includes(p.tipo))
  const artigo=c.atendente?'RGC, art. 83':'RGC, art. 84'
  const protocolo=(data:string,numero:string,assunto:string)=>prazo(r.protocolo(data),'Protocolo de '+assunto,
    'RGC, art. 9º',numero?'Registrado • '+numero:'Peça o número por meio eletrônico e registre aqui.',!!numero)
  adicionar({data:c.pedido,titulo:'Pedido de cancelamento',detalhe:c.atendente?'Com atendente':'Sem atendente',
    base:artigo,provas:documentos('Cancelamento','Print do app','Outro',...(!c.contestacao?['Contestação']:[]))})
  protocolo(c.pedido,c.protocolo,'cancelamento')
  adicionar({data:efeito,titulo:'Efeito do cancelamento',base:artigo,prazo:efeito>agora,
    detalhe:c.atendente?'Efeito imediato.':'2 dias úteis depois do pedido. O uso até essa data pode ser cobrado.'})
  prazo(r.comprovante(efeito),'Comprovante de cancelamento','RGC, arts. 76 e 85',
    c.comprovante?'Recebimento confirmado.':'Confira o e-mail ou a correspondência. Prazo de 7 dias no pós-pago.',c.comprovante)
  let total=0, pago=0, aberto=0, fora=false
  const contestada=c.contestacao
  const faturas=documentos('Fatura')
  const recibos=documentos('Pagamento')
  let indicePago=0
  const quantidadePaga=c.cobrancas.filter(f=>f.paga).length
  c.cobrancas.forEach((f,i)=>{
    const depois=r.posterior(f.inicio,efeito)
    const limite=r.limiteCobranca(f.data)
    const passou=limite<(contestada||agora)
    total+=f.valor
    if(depois && !passou) {
      if(f.paga) pago+=f.valor
      else aberto+=f.valor
    }
    fora ||= passou
    const provas=faturas.slice(i,i===c.cobrancas.length-1?undefined:i+1)
    if(f.paga){
      provas.push(...recibos.slice(indicePago,indicePago===quantidadePaga-1?undefined:indicePago+1))
      indicePago++
    }else if(!quantidadePaga && i===0) provas.push(...recibos)
    adicionar({data:f.data,titulo:'Cobrança de '+reais(f.valor),base:'RGC, art. 58',
      detalhe:(f.paga?'Paga':'Não paga')+' • Uso a partir de '+dataBR(f.inicio)+'. '+
        (depois?'Período posterior ao cancelamento.':'Confira a parte proporcional até a rescisão. Parcela excluída da estimativa.'),
      provas})
    if(!contestada || passou) prazo(limite,'Limite para contestar','RGC, art. 60',
      passou?'Passaram mais de 3 anos. Confira a data e procure orientação.':'Até 3 anos da cobrança.')
  })
  const fim=contestada?r.resposta(contestada):''
  const resultado=r.resultado(contestada,c.resposta,c.aceita,agora,pago>0)
  const devida=resultado && (pago||aberto)?resultado:undefined
  const estimativa=r.dobro(pago)
  if(contestada){
    adicionar({data:contestada,titulo:'Contestação na operadora',base:'RGC, arts. 60 e 61',
      detalhe:!c.resposta && !devida?'Enquanto aguarda resposta, os prazos de corte ficam suspensos.'+
        (aberto?' Não pague a parte contestada. Peça nova fatura sem ela e pague o restante.':''):'Contestação registrada.',
      provas:documentos('Contestação')})
    protocolo(contestada,c.numero,'contestação')
    prazo(fim,'Resposta à contestação','RGC, art. 61, § 1º','30 dias corridos'+
      (c.resposta?' • Resposta em '+dataBR(c.resposta)+'.':'. Sem resposta registrada.'),!!c.resposta && c.resposta<=fim)
    if(c.resposta) adicionar({data:c.resposta,titulo:c.aceita?'Contestação aceita':'Contestação negada',
      detalhe:'Resposta registrada.',base:'RGC, arts. 61 e 62'})
    if(devida){
      adicionar({data:devida.inicio,titulo:pago?'Devolução automática devida':'Cancelamento da cobrança devido',
        base:'RGC, art. 62'+(pago?' e art. 64 • CDC, art. 42, parágrafo único':''),
        detalhe:(pago?'Em dobro, cerca de '+reais(estimativa)+', sem correção e juros de 1% ao mês. ':'')+
          (aberto?'A operadora deve cancelar '+reais(aberto)+' em aberto.':'')})
      if(pago) prazo(r.devolucao(devida.inicio,true),'Devolução por banco','RGC, art. 65, I e III',
        'Até 30 dias se escolher depósito. Outra opção é o abatimento na próxima fatura.',c.encerrado)
    }
  }
  const canal=r.anatel(c.numero||c.protocolo,c.anatel)
  if(canal.limite) prazo(canal.limite,'Resposta pela Anatel','Anatel Consumidor',
    'Registro em '+dataBR(c.anatel)+' • 10 dias corridos.'+(c.respostaAnatel?' Respondida em '+dataBR(c.respostaAnatel)+'.':''),!!c.respostaAnatel)
  if(c.consumidor){
    const datas=r.consumidor(c.consumidor,c.retorno)
    prazo(datas.limite,'Resposta no Consumidor.gov.br','Senacon','Registro em '+dataBR(c.consumidor)+' • 10 dias.',!!c.retorno)
    if(datas.avaliar) prazo(datas.avaliar,'Avaliar no Consumidor.gov.br','Senacon','20 dias da resposta de '+dataBR(c.retorno)+'.',c.avaliou)
  }
  eventos.sort((a,b)=>a.data.localeCompare(b.data))
  const pendentes=eventos.filter(e=>e.prazo&&!e.feito)
  const principal=pendentes.find(e=>e.titulo==='Resposta à contestação') ??
    pendentes.find(e=>e.data>=agora) ?? pendentes.at(-1)
  const status=c.encerrado?{texto:'Encerrado',cor:'verde'}:principal?situacao(principal.data,agora):{texto:'Registrado',cor:'verde'}
  let passo=contestada?c.resposta?'Confira a resposta da operadora e peça revisão se discordar.':
    'Acompanhe a resposta da operadora até '+dataBR(fim)+'.':'Conteste a cobrança e peça um protocolo.'
  if(!pago&&!aberto) passo=fora?'Confira o limite de 3 anos e procure orientação.':'Confira o período cobrado antes de reclamar.'
  if(devida) passo=(devida.tardia?'Prazo vencido. ':'')+(pago?'Peça a devolução em dobro.':'Peça o cancelamento do valor em aberto.')
  if(c.encerrado) passo='Caso encerrado. Reabra se precisar atualizar o andamento.'
  return {eventos,efeito,total,pago,aberto,estimativa,devida,canal,status,passo,principal,fora}
}

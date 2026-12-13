import { somar, util } from './datas'

// R1 • RGC, art. 83 e parágrafo único
export function comAtendente(pedido:string) { return pedido }

// R2 • RGC, art. 84
export function semAtendente(pedido:string) {
  let data = pedido
  for(let dias=0; dias<2;) {
    data = somar(data,1)
    if(util(data)) dias++
  }
  return data
}

// R3 • RGC, art. 58. Considera somente a parcela atribuída a uso posterior.
export function posterior(inicio:string, efeito:string) { return inicio > efeito }

// R4 • RGC, arts. 76 e 85, pós-pago
export function comprovante(efeito:string) { return somar(efeito,7) }

// R5 • RGC, art. 9º, III
export function protocolo(atendimento:string) { return somar(atendimento,1) }

// R6 • RGC, art. 60, prazo em anos civis
export function limiteCobranca(data:string) {
  const aniversario = (Number(data.slice(0,4))+3)+data.slice(4)
  return somar(aniversario,0)===aniversario ? aniversario : somar(aniversario,-1)
}

// R7 • RGC, art. 61, § 1º
export function resposta(data:string) { return somar(data,30) }

// R8 • RGC, art. 62, I e II. Resposta tardia não desfaz o decurso do prazo.
export function resultado(contestacao:string, retorno:string, aceita:boolean, agora:string, pago:boolean) {
  if(!contestacao) return
  const fim = resposta(contestacao)
  const tardia = agora>fim && (!retorno || retorno>fim)
  if(tardia || (retorno && aceita && retorno<=agora))
    return {inicio:tardia?fim:retorno, medida:pago?'devolução':'cancelamento', tardia}
}

// R9 • RGC, art. 64 e CDC, art. 42, parágrafo único. Sem atualização ou juros.
export function dobro(centavos:number) { return centavos*2 }

// R10 • RGC, art. 65, I e III
export function devolucao(inicio:string, banco:boolean) { return banco ? somar(inicio,30) : 'Próxima fatura' }

// R11 • Anatel Consumidor, registro de reclamação
export function anatel(numero:string, registro:string) {
  return {liberada:!!numero.trim(), limite:numero.trim() && registro ? somar(registro,10) : ''}
}

// R12 • Senacon, Consumidor.gov.br. Avaliação conta da resposta efetiva.
export function consumidor(registro:string, retorno:string) {
  return {limite:somar(registro,10), avaliar:retorno?somar(retorno,20):''}
}

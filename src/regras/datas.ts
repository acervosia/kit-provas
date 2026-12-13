export function hoje() {
  const agora = new Date()
  return new Date(+agora - agora.getTimezoneOffset()*60000).toISOString().slice(0,10)
}
export function somar(data:string, dias:number) {
  return new Date(Date.parse(data)+dias*86400000).toISOString().slice(0,10)
}
export function dataBR(data:string) { return data.split('-').reverse().join('/') }
export function reais(centavos:number) {
  return (centavos/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
}
export function situacao(data:string, agora:string) {
  const dias = (Date.parse(data)-Date.parse(agora))/86400000
  if(dias<0) return {cor:'vermelho',texto:'Vencido'}
  if(dias<=5) return {cor:'amarelo',texto:dias===0?'Vence hoje':'Vence em '+dias+(dias===1?' dia':' dias')}
  return {cor:'verde',texto:'No prazo'}
}
// MOCK: atualizar com calendário oficial automático após 2027.
const feriados = new Set(['2026-04-03','2027-03-26',...[2026,2027].flatMap(ano=>
  ['01-01','04-21','05-01','09-07','10-12','11-02','11-15','11-20','12-25'].map(dia=>ano+'-'+dia))])
export function util(data:string) {
  return ![0,6].includes(new Date(data).getUTCDay()) && !feriados.has(data)
}

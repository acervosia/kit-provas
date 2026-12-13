import { test, expect } from 'vitest'
import * as r from '../src/regras/prazos'
import { situacao } from '../src/regras/datas'

test('R1 • sexta e véspera de feriado com atendente',()=>{
  for(const dia of ['2026-10-09','2026-04-20']) expect(r.comAtendente(dia)).toBe(dia)
})
test.each([
  ['2026-03-06','2026-03-10'], ['2026-10-09','2026-10-14'],
  ['2026-04-20','2026-04-23'], ['2026-12-31','2027-01-05'],
  ['2027-03-25','2027-03-30']
])('R2 • sem atendente em %s', (dia,fim)=>expect(r.semAtendente(dia)).toBe(fim))
test('R3 • importa o período, não a emissão',()=>{
  expect(r.posterior('2026-04-03','2026-04-03')).toBe(false)
  expect(r.posterior('2026-04-04','2026-04-03')).toBe(true)
})
test('R4 • comprovante em uma semana',()=>expect(r.comprovante('2026-02-25')).toBe('2026-03-04'))
test('R5 • protocolo até sábado',()=>expect(r.protocolo('2026-03-06')).toBe('2026-03-07'))
test('R6 • três anos',()=>{
  expect(r.limiteCobranca('2024-02-29')).toBe('2027-02-28')
  expect(r.limiteCobranca('2026-05-04')).toBe('2029-05-04')
})
test('R7 • 30 corridos',()=>expect(r.resposta('2026-11-08')).toBe('2026-12-08'))
test('R8 • silêncio, procedência, negativa e resposta tardia',()=>{
  const dia='2026-11-08', agora='2026-12-13'
  expect(r.resultado(dia,'',false,'2026-12-08',true)).toBeUndefined()
  expect(r.resultado(dia,'',false,agora,true)?.medida).toBe('devolução')
  expect(r.resultado(dia,'2026-11-09',true,agora,false)?.medida).toBe('cancelamento')
  expect(r.resultado(dia,'2026-12-08',false,agora,true)).toBeUndefined()
  expect(r.resultado(dia,'2026-12-09',false,agora,true)?.inicio).toBe('2026-12-08')
})
test('R9 • Vivo, valor em centavos',()=>expect(r.dobro(12990)).toBe(25980))
test('R10 • banco ou abatimento',()=>{
  expect(r.devolucao('2026-12-08',true)).toBe('2027-01-07')
  expect(r.devolucao('2026-12-08',false)).toBe('Próxima fatura')
})
test('R11 • exige protocolo',()=>{
  expect(r.anatel(' ','2026-12-10')).toEqual({liberada:false,limite:''})
  expect(r.anatel('001','2026-12-10').limite).toBe('2026-12-20')
})
test('R12 • avaliação a partir da resposta',()=>{
  expect(r.consumidor('2026-12-10','2026-12-12')).toEqual({limite:'2026-12-20',avaliar:'2027-01-01'})
  expect(r.consumidor('2026-12-10','').avaliar).toBe('')
})
test('cores de prazo',()=>{
  expect([1,2,7,8].map(n=>situacao('2026-01-0'+n,'2026-01-02').cor))
    .toEqual(['vermelho','amarelo','amarelo','verde'])
})

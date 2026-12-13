import { z } from 'zod'
import { hoje } from '../regras/datas'
export const tipos = ['Fatura','Pagamento','Cancelamento','Print do app','Contestação','Outro'] as const
export const servicos = ['Internet','Celular','TV','Telefone fixo'] as const
const data = z.iso.date().refine(d=>d<=hoje() && d>='1900-01-01')
const opcional = z.union([data,z.literal('')])
const texto = z.string().trim().max(60)
const prova = z.object({
  nome:z.string().min(1).max(255), tipo:z.enum(tipos), data,
  arquivo:z.string().regex(/^data:(application\/pdf|image\/(jpeg|png|webp));base64,[a-zA-Z0-9+/]+={0,2}$/)
})
const cobranca = z.object({
  data, inicio:data, valor:z.number().int().positive().max(999999999), paga:z.boolean()
})
export const esquema = z.object({
  codigo:z.string().regex(/^[A-F0-9]{8}$/), operadora:texto.min(1), servico:z.enum(servicos),
  pedido:data, atendente:z.boolean(), protocolo:texto, comprovante:z.boolean(),
  cobrancas:z.array(cobranca).min(1).max(24), contestacao:opcional, numero:texto,
  resposta:opcional, aceita:z.boolean(), anatel:opcional, consumidor:opcional, retorno:opcional,
  respostaAnatel:opcional, avaliou:z.boolean(), provas:z.array(prova), kit:z.boolean(), encerrado:z.boolean()
}).refine(c=>c.cobrancas.every(f=>f.data>=c.pedido && (!c.contestacao || f.data<=c.contestacao))
  && (!c.resposta || (c.contestacao && c.resposta>=c.contestacao))
  && (!c.retorno || (c.consumidor && c.retorno>=c.consumidor))
  && (!c.respostaAnatel || (c.anatel && c.respostaAnatel>=c.anatel))
  && (!c.anatel || (c.anatel>=c.pedido && (c.protocolo || c.numero)))
  && (!c.consumidor || c.consumidor>=c.pedido)
  && (!c.numero || c.contestacao))
export type Caso = z.infer<typeof esquema>
export type Prova = Caso['provas'][number]
export type Cobranca = Caso['cobrancas'][number]
export function novaCobranca():Cobranca {return {data:'',inicio:'',valor:0,paga:false}}
export function novo():Caso {
  return {
    codigo:crypto.randomUUID().slice(0,8).toUpperCase(), operadora:'', servico:'Internet',
    pedido:'', atendente:false, protocolo:'', comprovante:false, cobrancas:[novaCobranca()],
    contestacao:'', numero:'', resposta:'', aceita:false, anatel:'', consumidor:'', retorno:'',
    respostaAnatel:'', avaliou:false, provas:[], kit:false, encerrado:false
  }
}

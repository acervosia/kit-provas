import { instrucao } from '../src/ia/prompts/reclamacao.js'
import { z } from 'zod'

const entrada=z.strictObject({
  destino:z.enum(['Operadora/Ouvidoria','Anatel','Consumidor.gov.br','Procon']),
  corpo:z.string().min(40).max(8000).refine(t=>!t.includes('base64,'))
})
const frase=z.string().trim().min(4).max(260).regex(/^[\p{L} ,.!?–-]+$/u)
  .refine(t=>!/(artigo|prazo|data|protocolo|lei |https|www\.)/i.test(t))
const saida=z.object({inicio:frase,fim:frase})
type Pedido={method?:string,body:unknown,headers:Record<string,string|string[]|undefined>}
type Resposta={status:(n:number)=>Resposta,json:(dados:unknown)=>void,setHeader:(nome:string,valor:string)=>void}

export default async function gerar(pedido:Pedido,res:Resposta){
  res.setHeader('Cache-Control','no-store')
  if(pedido.method!=='POST') return res.status(405).json({})
  if(!String(pedido.headers['content-type']).startsWith('application/json')) return res.status(415).json({})
  const dados=entrada.safeParse(pedido.body)
  if(!dados.success) return res.status(400).json({})
  const chave=process.env.IA_API_KEY
  // MOCK: sem credencial, o cliente mantém o modelo local.
  if(!chave) return res.status(200).json({local:true})
  const base=(process.env.IA_URL_BASE||'https://api.groq.com/openai/v1').replace(/\/$/,'')
  try{
    if(!base.startsWith('https://')) throw Error()
    const resposta=await fetch(base+'/chat/completions',{
      method:'POST',signal:AbortSignal.timeout(12000),redirect:'error',
      headers:{Authorization:'Bearer '+chave,'Content-Type':'application/json'},
      body:JSON.stringify({model:process.env.IA_MODELO||'llama-3.3-70b-versatile',temperature:0.2,
        max_tokens:220,messages:[{role:'system',content:instrucao},{role:'user',content:JSON.stringify(dados.data)}]})
    })
    if(!resposta.ok) throw Error()
    const dadosIA=await resposta.json()
    return res.status(200).json(saida.parse(JSON.parse(dadosIA.choices[0].message.content)))
  }catch{return res.status(502).json({local:true})}
}

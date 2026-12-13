import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { novaCobranca, type Cobranca } from '../dados/caso'
import { hoje } from '../regras/datas'
import { Botao, Campo, Folha } from './Base'

type Props={lista:Cobranca[], pedido:string, mudar:(lista:Cobranca[])=>void}
export function Cobrancas({lista,pedido,mudar}:Props) {
  const [chaves,definir]=useState(()=>lista.map(()=>crypto.randomUUID()))
  return <div className="grupo">
    <p>Informe só a parte em disputa. Confira na fatura quando começou o período de uso dessa parcela.</p>
    {lista.map((f,i)=>{
      const alterar=(dados:Partial<Cobranca>)=>mudar(lista.map((item,n)=>n===i?{...item,...dados}:item))
      return <Folha className="grupo" key={chaves[i]}>
        <div className="flex justify-between items-center">
          <h3>Cobrança {i+1}</h3>
          {lista.length>1 && <Botao className="livre" aria-label="Remover cobrança" onClick={()=>{
            definir(chaves.filter((_,n)=>n!==i)); mudar(lista.filter((_,n)=>n!==i))
          }}><Trash2/></Botao>}
        </div>
        <Campo rotulo="Data da cobrança" type="date" required min={pedido} max={hoje()} value={f.data}
          onChange={e=>alterar({data:e.target.value})}/>
        <Campo rotulo="Início do período cobrado" type="date" required min="1900-01-01" max={hoje()} value={f.inicio}
          onChange={e=>alterar({inicio:e.target.value})}/>
        <Campo rotulo="Valor em disputa (R$)" inputMode="decimal" placeholder="0,00" required
          pattern="(?!0+([,.]0{1,2})?$)[0-9]{1,7}([,.][0-9]{1,2})?" title="Informe um valor positivo, como 129,90"
          defaultValue={f.valor?(f.valor/100).toFixed(2).replace('.',','):''}
          onChange={e=>alterar({valor:Math.round(Number(e.target.value.replace(',','.'))*100)||0})}/>
        <label>Já pagou essa cobrança?
          <select aria-label="Já pagou essa cobrança?" value={f.paga?'sim':'nao'} onChange={e=>alterar({paga:e.target.value==='sim'})}>
            <option value="nao">Não paguei</option><option value="sim">Já paguei</option>
          </select>
        </label>
      </Folha>
    })}
    {lista.length<24 && <Botao onClick={()=>{
      definir([...chaves,crypto.randomUUID()]);mudar([...lista,novaCobranca()])
    }}><Plus/>Adicionar outra cobrança</Botao>}
  </div>
}

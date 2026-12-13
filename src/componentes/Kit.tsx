import { useState } from 'react'
import { LockKeyhole, MessageCircle, QrCode } from 'lucide-react'
import { Botao, Campo, Folha, type Acoes } from './Base'
import { seguro } from '../ia/texto'

// MOCK: substituir os códigos de teste por validação do pagamento no servidor por caso.
const codigos=['KITDEMO','TESTE990']
export function Kit({caso:c,salvar}:Acoes){
  const [erro,avisar]=useState('')
  const pix=seguro(import.meta.env.VITE_LINK_PIX||'')
  const telefone=(import.meta.env.VITE_WHATSAPP||'').replace(/\D/g,'')
  const whatsapp=/^\d{12,13}$/.test(telefone)?'https://wa.me/'+telefone+'?text='+
    encodeURIComponent('Quero liberar o Kit completo de R$ 9,90 para o caso '+c.codigo+'.'):''
  return <Folha className="grupo">
    <LockKeyhole/><h2>Kit completo por R$ 9,90</h2>
    <p>Pagamento único para o caso <strong>{c.codigo}</strong>. Libera os três canais extras e o dossiê para imprimir ou compartilhar.</p>
    {pix && <a className="botao principal" href={pix} target="_blank" rel="noreferrer"><QrCode/>Pagar com Pix</a>}
    {whatsapp && <a className="botao" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle/>Pedir código pelo WhatsApp</a>}
    {!pix && <p className="miudo">Pix ainda indisponível.</p>}
    {!whatsapp && <p className="miudo">WhatsApp ainda indisponível. Se já tem um código, use o campo abaixo.</p>}
    <form className="grupo" onSubmit={e=>{
      e.preventDefault()
      const codigo=String(new FormData(e.currentTarget).get('codigo')).trim().toUpperCase()
      if(!codigos.includes(codigo)){avisar('Código inválido. Confira e tente novamente.');return}
      void salvar({...c,kit:true})
    }}>
      <Campo rotulo="Código de desbloqueio" name="codigo" maxLength={32} required/>
      {erro && <p role="alert" className="text-[var(--tijolo)]">{erro}</p>}
      <Botao type="submit" className="principal">Liberar kit</Botao>
    </form>
  </Folha>
}

import { preview } from 'vite'
import { chromium } from 'playwright-core'
import { AxeBuilder } from '@axe-core/playwright'
import { mkdir, readFile } from 'node:fs/promises'
import assert from 'node:assert/strict'
import { verificar } from './estados.mjs'

await mkdir('entrega/prints',{recursive:true})
await mkdir('work',{recursive:true})
const servidor=await preview({preview:{host:'127.0.0.1',port:4179,strictPort:true}})
const erros=[]
const navegador=await chromium.launch({channel:process.env.NAVEGADOR||'msedge',headless:true,
  args:['--disable-extensions','--disable-gpu','--renderer-process-limit=2']}).catch(e=>{servidor.httpServer.close();throw e})
try {
  for(const largura of [320,390,1280]){
    const contexto=await navegador.newContext({locale:'pt-BR',timezoneId:'America/Sao_Paulo',
      viewport:{width:largura,height:largura===320?690:largura===390?844:900},permissions:['clipboard-read','clipboard-write']})
    const p=await contexto.newPage()
    p.setDefaultTimeout(45000)
    p.on('pageerror',e=>erros.push(String(e)))
    p.on('console',m=>{if(m.type()==='error')erros.push(m.text())})
    await p.clock.setFixedTime(new Date('2026-12-13T15:00:00Z'))
    const botao=nome=>p.getByRole('button',{name:nome,exact:true})
    const clicar=nome=>botao(nome).click()
    const campo=nome=>p.getByLabel(nome,{exact:true})
    const texto=nome=>p.getByText(nome,{exact:true}).first().waitFor()
    const captura=async nome=>{
      await p.evaluate(async()=>{await document.fonts.ready;scrollTo(0,0)})
      if(nome==='novo-caso'){
        const ultimaOpcao=await botao('Telefone fixo').boundingBox()
        assert.ok(ultimaOpcao.y+ultimaOpcao.height<=p.viewportSize().height)
      }
      if(nome==='reclamacao'||nome==='linha-do-tempo'||nome==='provas'){
        const barra=await p.locator('.barra').boundingBox()
        assert.ok(barra.y+barra.height<=p.viewportSize().height+1)
      }
      await p.waitForFunction(()=>!document.querySelector('[role=status]'))
      const falhas=await p.evaluate(()=>{
        const alertas=[]
        if(document.documentElement.scrollWidth>innerWidth)alertas.push('rolagem')
        for(const el of document.querySelectorAll('button,a,input,select,summary,h1,h2,p')){
          const r=el.getBoundingClientRect()
          if(!r.width||!r.height)continue
          if(r.left< -1||r.right>innerWidth+1)alertas.push(el.outerHTML.slice(0,100))
          if(el.matches('button,a,input,select,summary')&&(r.height<43.9||r.width<43.9))alertas.push(el.outerHTML.slice(0,100))
        }
        return alertas
      })
      if(falhas.length)erros.push({nome,largura,falhas})
      const auditoria=await new AxeBuilder({page:p}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()
      for(const v of auditoria.violations)erros.push([nome,largura,v.id,v.impact,v.nodes[0].target,v.nodes[0].failureSummary])
      await p.screenshot({style:'.barra{position:static!important}',fullPage:true,path:'entrega/prints/'+nome+'-'+largura+'.png',animations:'disabled'})
      console.log(nome,largura)
    }
    try{
      await p.goto('http://127.0.0.1:4179')
      await texto('Novo caso')
      await p.evaluate(()=>navigator.serviceWorker.ready.then(()=>true))
      await captura('meus-casos-vazio')
      await clicar('Novo caso')
      await clicar('Vivo')
      await captura('novo-caso')
      await clicar('Internet')
      await campo('Data do pedido').fill('2026-10-23')
      await clicar('Continuar')
      await clicar('Voltar')
      assert.equal(await campo('Data do pedido').inputValue(),'2026-10-23')
      await clicar('Continuar')
      await clicar('Sem atendente')
      await campo('Protocolo (opcional)').fill('DEMO-2401')
      await clicar('Continuar')
      await campo('Data da cobrança').fill('2026-11-02')
      await campo('Início do período cobrado').fill('2026-11-01')
      await campo('Valor em disputa (R$)').fill('129,90')
      await p.getByRole('combobox').selectOption('sim')
      await clicar('Continuar')
      await clicar('Sim, já contestei')
      await campo('Data da contestação').fill('2026-11-08')
      await campo('Protocolo da contestação (opcional)').fill('DEMO-3502')
      await clicar('Salvar caso')
      await texto('Provas')
      // MOCK: três documentos sintéticos gerados só para a demonstração.
      const doc=await contexto.newPage()
      await doc.setViewportSize({width:360,height:480})
      for(const [nome,tipo,valor] of [['Cancelamento','Cancelamento','23/10/2026'],['Fatura','Fatura','R$ 129,90'],['Recibo','Pagamento','R$ 129,90']]){
        await doc.setContent('<body style="margin:0;font:24px system-ui;color:#191917"><h2 style="padding:24px;background:#f9e7e2">'+nome+
          '</h2><div style="padding:24px">Exemplo<br><h2>'+valor+'</h2><hr>Documento fictício</div></body>')
        const buffer=await doc.screenshot()
        await clicar('Adicionar prova')
        const escolha=p.waitForEvent('filechooser')
        await clicar('Arquivo')
        await (await escolha).setFiles({name:nome+'.png',mimeType:'image/png',buffer})
        await campo('Tipo de '+nome+'.png').selectOption(tipo)
        await p.waitForFunction(t=>Array.from(document.querySelectorAll('select')).some(s=>s.value===t),tipo)
      }
      await doc.close()
      await captura('provas')
      await clicar('Ver linha do tempo')
      await texto('27/10/2026')
      await texto('08/12/2026')
      await texto('Vencido')
      await texto('R$ 259,80 estimados')
      await texto('Devolução automática devida')
      await captura('linha-do-tempo')
      await clicar('Preparar reclamação')
      await texto('Reclamação pronta')
      await captura('reclamacao')
      await clicar('Linha do tempo')
      await clicar('Meus casos')
      await captura('meus-casos')
      if(largura===390) await verificar({contexto,p,botao,clicar,campo,texto,readFile})
    }catch(e){console.log((await p.locator('body').innerText()).slice(-900));throw e}
    finally{await contexto.close()}
  }
  console.log(JSON.stringify(erros,null,2))
  assert.equal(erros.length,0)
}finally{
  await navegador.close()
  servidor.httpServer.close()
}

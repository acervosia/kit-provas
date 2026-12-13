import { openDB } from 'idb'
import { z } from 'zod'
import { esquema, type Caso } from './caso'
import { hoje, somar } from '../regras/datas'

function abrir() {
  return openDB('kit-de-provas',1,{upgrade(banco){banco.createObjectStore('casos',{keyPath:'codigo'})}})
}
export async function ler():Promise<Caso[]> {
  const banco=await abrir()
  try {return await banco.getAll('casos')} finally {banco.close()}
}
export async function gravar(casos:Caso[]) {
  const banco=await abrir()
  try {
    const tx=banco.transaction('casos','readwrite')
    await Promise.all([...casos.map(c=>tx.store.put(c)),tx.done])
  } finally {banco.close()}
}
export function baixar(href:string,nome:string) {
  const link=document.createElement('a')
  link.href=href
  link.download=nome
  link.click()
}
export function salvar(texto:string,tipo:string,nome:string) {
  const url=URL.createObjectURL(new Blob([texto],{type:tipo}))
  baixar(url,nome)
  setTimeout(()=>URL.revokeObjectURL(url),30000)
}
export function exportar(casos:Caso[]) {
  salvar(JSON.stringify({versao:1,casos}),'application/json','kit-'+hoje()+'.json')
}
export async function importar(arquivo:File,atuais:Caso[]) {
  const {casos}=z.object({versao:z.literal(1),casos:z.array(esquema).min(1)}).parse(JSON.parse(await arquivo.text()))
  if(new Set(casos.map(c=>c.codigo)).size!==casos.length) throw Error()
  if(casos.some(c=>atuais.some(a=>a.codigo===c.codigo)) &&
    !confirm('Há casos com o mesmo código. Substituir esses casos pelos do backup?')) return
  await gravar(casos)
  return ler()
}
export function calendario(data:string,titulo:string,codigo:string) {
  const compacta=(d:string)=>d.replaceAll('-','')
  const linhas=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Kit de Provas//PT-BR','BEGIN:VEVENT',
    'UID:'+crypto.randomUUID()+'@kit-provas.local',
    'DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').split('.')[0]+'Z',
    'DTSTART;VALUE=DATE:'+compacta(data),'DTEND;VALUE=DATE:'+compacta(somar(data,1)),
    'SUMMARY:'+titulo.replace(/[,;]/g,' ')+' • '+codigo,'END:VEVENT','END:VCALENDAR','']
  salvar(linhas.join('\r\n'),'text/calendar;charset=utf-8','prazo-'+data+'.ics')
}

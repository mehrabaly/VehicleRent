// Loopback-only integration fixture. No real credentials or network services.
import {PGlite} from '@electric-sql/pglite'
import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
const db=new PGlite()
for(let file of ['tests/auth.sql','supabase/migrations/20261230182619_rentals.sql','tests/seed.sql'])await db.exec(fs.readFileSync(file,'utf8'))
http.createServer(async(req,res)=>{
try{
const url=req.url.split('?')[0]
if(req.method==='GET'&&!url.startsWith('/auth/')){
let f=path.resolve('dist','.'+(url==='/'?'/index.html':url))
if(!f.startsWith(path.resolve('dist')+'/')||!fs.existsSync(f)){res.writeHead(404);return res.end()}
res.setHeader('Content-Type',{'js':'text/javascript','html':'text/html','css':'text/css','png':'image/png','woff2':'font/woff2'}[f.split('.').pop()]||'text/plain')
return res.end(fs.readFileSync(f))}
let body='';for await(const s of req)body+=s
const input=JSON.parse(body||'{}'),id='00000000-0000-4000-8000-00000000000'+(['owner','staff','customer'].indexOf(input.email?.split('@')[0])+1)
res.setHeader('Content-Type','application/json')
if(url==='/auth/v1/token')return res.end(JSON.stringify({access_token:id,refresh_token:'fixture',token_type:'bearer',expires_in:3600,user:{email:input.email,id}}))
if(url==='/auth/v1/logout')return res.end('{}')
const token=req.headers.authorization?.slice(7)
await db.query("select set_config('demo.uid',$1,false)",[token?.startsWith('0000')?token:''])
const result=await db.query('select public.rental($1,$2) as r',[input.op,input.p])
return res.end(JSON.stringify(result.rows[0].r))
}catch(e){res.writeHead(400);res.end(JSON.stringify({message:e.message,code:e.code}))}
}).listen(4111,'127.0.0.1',()=>console.log('ready'))

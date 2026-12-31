import { createClient } from 'npm:@supabase/supabase-js@2'
const headers = { 'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'authorization, x-client-info, apikey, content-type','Content-Type':'application/json' }
Deno.serve(async req=>{
 const reply=(status:number,message:string)=>new Response(JSON.stringify({message}),{headers,status})
 if(req.method==='OPTIONS')return new Response('ok',{headers})
 if(req.method!=='POST')return reply(405,'Use POST')
 try{
 const url=Deno.env.get('SUPABASE_URL')!
 const token=req.headers.get('Authorization')?.replace(/^Bearer /i,'')
 if(!token)return reply(401,'Sign in')
 const server=createClient(url,Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,{auth:{persistSession:false,autoRefreshToken:false}})
 const {data:{user},error}=await server.auth.getUser(token)
 if(error||!user)return reply(401,'Invalid session')
 const {data:allowed,error:denied}=await server.rpc('can_invite',{subject:user.id})
 if(denied||!allowed)return reply(403,'Owner access required')
 const {email}=await req.json()
 if(typeof email!=='string'||!/^\S+@\S+\.\S+$/.test(email))return reply(400,'Check email')
 const {error:issue}=await server.auth.admin.inviteUserByEmail(email.trim().toLowerCase())
 if(issue)return reply(400,'Could not invite. Check existing accounts and email settings.')
 return reply(200,'Invitation sent. After verification, grant staff access from Accounts.')
 }catch{return reply(400,'Unable to send invitation.')}
})

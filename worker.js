const COOKIE = 'b2b_session';
const enc = new TextEncoder();
const json = (data, status=200, headers={}) => new Response(JSON.stringify(data), {status, headers:{'content-type':'application/json; charset=utf-8', 'cache-control':'no-store', ...headers}});
const b64u = (bytes) => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const unb64u = (s) => Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')), c=>c.charCodeAt(0));
async function hmacKey(secret){return crypto.subtle.importKey('raw',enc.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign','verify']);}
async function sign(payload,secret){const body=b64u(enc.encode(JSON.stringify(payload)));const key=await hmacKey(secret);const sig=await crypto.subtle.sign('HMAC',key,enc.encode(body));return body+'.'+b64u(sig)}
async function verify(token,secret){try{const [body,sig]=token.split('.');const key=await hmacKey(secret);if(!await crypto.subtle.verify('HMAC',key,unb64u(sig),enc.encode(body)))return null;const p=JSON.parse(new TextDecoder().decode(unb64u(body)));return p.exp>Date.now()?p:null}catch{return null}}
async function hashPassword(password,salt){const material=await crypto.subtle.importKey('raw',enc.encode(password),'PBKDF2',false,['deriveBits']);const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt,iterations:310000,hash:'SHA-256'},material,256);return b64u(bits)}
async function safeEqual(a,b){const da=new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(String(a))));const db=new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(String(b))));let diff=0;for(let i=0;i<da.length;i++)diff|=da[i]^db[i];return diff===0}
async function sessionUser(request,env){const cookie=request.headers.get('Cookie')||'';const token=cookie.split(';').map(x=>x.trim()).find(x=>x.startsWith(COOKIE+'='))?.slice(COOKIE.length+1);if(!token)return null;return verify(token,env.SESSION_SECRET)}
async function route(request,env){
 if(request.method==='OPTIONS')return new Response(null,{status:204,headers:{'Access-Control-Allow-Origin':new URL(request.url).origin,'Access-Control-Allow-Credentials':'true','Access-Control-Allow-Headers':'Content-Type','Access-Control-Allow-Methods':'GET,POST,PUT,OPTIONS'}});
 const url=new URL(request.url); if(!url.pathname.startsWith('/api/'))return env.ASSETS.fetch(request);
 // Public diagnostics: show the exact setup issue on the login screen.
 if(url.pathname==='/api/status'&&request.method==='GET'){
  if(!env.DB)return json({ok:false,error:'D1 binding DB is missing. Add the D1 binding named DB to this Worker.'},503);
  try{const row=await env.DB.prepare('SELECT id FROM app_auth WHERE id=1').first();await env.DB.prepare('SELECT id FROM app_state WHERE id=1').first();return json({ok:true,configured:!!env.LOGIN_MPIN||!!env.LOGIN_PASSWORD||!!row,mpinReady:!!env.LOGIN_MPIN,loginPasswordReady:!!env.LOGIN_PASSWORD,secretReady:!!env.SESSION_SECRET,databaseReady:true,databaseName:'b2breceipt',loginMode:env.LOGIN_MPIN?'LOGIN_MPIN':(env.LOGIN_PASSWORD?'LOGIN_PASSWORD':(row?'D1_SHARED_PASSWORD':'FIRST_SETUP_REQUIRED')),persistentStorage:'Cloudflare D1 app_state'})}
  catch(e){return json({ok:false,error:'D1 is connected, but app_auth/app_state table is missing or SQL failed. Check B2BReceipt migrations. Details: '+String(e.message||e)},503)}
 }
 if(!env.DB)return json({error:'D1 binding DB is missing. Add the D1 binding named DB.'},503);
 if(!env.SESSION_SECRET)return json({error:'SESSION_SECRET is missing. Open Worker > Settings > Variables and Secrets, add a Secret named SESSION_SECRET, then Save and Deploy.'},503);
 if(url.pathname==='/api/login'&&request.method==='POST'){
  try {
  let body;try{body=await request.json()}catch{return json({error:'Invalid JSON'},400)}
  const password=String(body.password||'');if(password.length<4)return json({error:'Password must be at least 4 characters'},400);
  if(env.LOGIN_MPIN){
   if(!/^\d{4,6}$/.test(password))return json({error:'Enter your 4 to 6 digit MPIN'},400);
   if(!await safeEqual(password,env.LOGIN_MPIN))return json({error:'Incorrect MPIN'},401);
  }else if(env.LOGIN_PASSWORD){
   if(!await safeEqual(password,env.LOGIN_PASSWORD))return json({error:'Incorrect shared password'},401);
  }else{
   let auth=await env.DB.prepare('SELECT salt, password_hash FROM app_auth WHERE id=1').first();
   if(!auth){const salt=crypto.getRandomValues(new Uint8Array(16));const digest=await hashPassword(password,salt);try{await env.DB.prepare('INSERT INTO app_auth(id,salt,password_hash,created_at) VALUES(1,?,?,?)').bind(b64u(salt),digest,new Date().toISOString()).run()}catch(e){auth=await env.DB.prepare('SELECT salt,password_hash FROM app_auth WHERE id=1').first();if(!auth)return json({error:'Could not initialize shared login: '+String(e.message||e)},500)}if(!auth)auth={salt:b64u(salt),password_hash:digest}}
   const candidate=await hashPassword(password,unb64u(auth.salt));if(candidate!==auth.password_hash)return json({error:'Incorrect shared password'},401);
  }
  let row=await env.DB.prepare('SELECT payload, revision FROM app_state WHERE id=1').first();
  if(!row){const initial={families:[],electric:[],transfers:[],loans:[],settings:{company:'B2B RECEIPT PRINT',agent:'',mobile:'',address:'',logo:'',electricName:'WBSEDCL',electricLogo:'',transferLogo:'',transferAgent:''}};const now=new Date().toISOString();await env.DB.prepare('INSERT INTO app_state(id,payload,revision,updated_at) VALUES(1,?,1,?)').bind(JSON.stringify(initial),now).run();row={payload:JSON.stringify(initial),revision:1};}
  const token=await sign({uid:1,exp:Date.now()+1000*60*60*24*14},env.SESSION_SECRET);
  return json({ok:true,revision:row?.revision||0,state:row?.payload?JSON.parse(row.payload):null,loginMode:env.LOGIN_MPIN?'LOGIN_MPIN':(env.LOGIN_PASSWORD?'LOGIN_PASSWORD':'D1_SHARED_PASSWORD')},200,{'Set-Cookie':`${COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=1209600`});
  } catch(e) { console.error('B2B login failure:',e&&e.stack||e); return json({error:'LOGIN_SETUP_FAILED: '+String(e&&e.message||e)},500); }
 }
 const user=await sessionUser(request,env);if(!user)return json({error:'Session expired. Please login again.'},401);
 if(url.pathname==='/api/logout'&&request.method==='POST')return json({ok:true},200,{'Set-Cookie':`${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`});
 if(url.pathname==='/api/ifsc'&&request.method==='GET'){const code=(url.searchParams.get('code')||'').toUpperCase().trim();if(!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(code))return json({error:'Enter a valid 11-character IFSC code'},400);try{const r=await fetch('https://ifsc.razorpay.com/'+encodeURIComponent(code));if(!r.ok)return json({error:'IFSC not found'},404);const d=await r.json();return json({bank:d.BANK||'',branch:d.BRANCH||'',ifsc:d.IFSC||code,address:d.ADDRESS||''})}catch{return json({error:'IFSC lookup unavailable'},502)}}
 if(url.pathname==='/api/state'&&request.method==='GET'){const row=await env.DB.prepare('SELECT payload,revision,updated_at FROM app_state WHERE id=1').first();return json({state:row?.payload?JSON.parse(row.payload):null,revision:row?.revision||0,updatedAt:row?.updated_at||null})}
 if(url.pathname==='/api/state'&&request.method==='PUT'){
  const raw=await request.text();if(raw.length>5_000_000)return json({error:'Data exceeds 5 MB. Reduce uploaded logo/photo size.'},413);
  let body;try{body=JSON.parse(raw)}catch{return json({error:'Invalid JSON'},400)}
  if(!body.state||!Array.isArray(body.state.families)||!Array.isArray(body.state.electric)||!Array.isArray(body.state.transfers)||typeof body.state.settings!=='object')return json({error:'Invalid application data'},400);
  const current=await env.DB.prepare('SELECT revision FROM app_state WHERE id=1').first();const revision=current?.revision||0;const expected=Number(body.revision||0);if(expected!==revision)return json({error:'Data changed on another device. Latest shared data was not overwritten.',conflict:true,revision},409);
  const next=revision+1;await env.DB.prepare(`INSERT INTO app_state(id,payload,revision,updated_at) VALUES(1,?,?,?) ON CONFLICT(id) DO UPDATE SET payload=excluded.payload, revision=excluded.revision, updated_at=excluded.updated_at`).bind(JSON.stringify(body.state),next,new Date().toISOString()).run();return json({ok:true,revision:next});
 }
 return json({error:'Not found'},404);
}
export default {async fetch(request,env,ctx){try{return await route(request,env,ctx)}catch(e){console.error('B2B RECEIPT Worker error:',e&&e.stack||e);return json({error:'Worker internal error: '+String(e&&e.message||e)},500)}}};

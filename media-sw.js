'use strict';
// Static self-owned audio bundle. No user tracking or private uploads.
const ROOT=new URL(self.registration.scope);
const packPrefix=new URL('web-media/',ROOT);
const chunks=new Map();
let mapping=null;
function getJSON(url){return fetch(url).then(r=>{if(!r.ok)throw new Error('Media pack unavailable');return r.json()})}
function packMap(){return mapping??=getJSON(new URL('manifest.json',packPrefix)).catch(e=>{mapping=null;throw e})}
function packGet(name){
 if(!/^pack-\d+\.json$/.test(name))throw Error('Invalid pack');
 if(!chunks.has(name)){
  if(chunks.size>=6)chunks.delete(chunks.keys().next().value)
  chunks.set(name,getJSON(new URL(name,packPrefix)).catch(e=>{chunks.delete(name);throw e}))
 }
 return chunks.get(name)
}
function byteRange(header,total){
 if(!header)return null
 const m=header.match(/^bytes=(\d*)-(\d*)$/);
 if(!m||(!m[1]&&!m[2]))return false
 let start=m[1]?Number(m[1]):Math.max(0,total-Number(m[2]));
 let end=m[1]&&m[2]?Math.min(total-1,Number(m[2])):total-1;
 if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start<0||start>=total||start>end)return false;
 return {start,end}
}
async function voiceResponse(request,path){
 const map=await packMap(),name=map[path];
 if(!name)return new Response('Voice clip not found',{status:404})
 const pack=await packGet(name),encoded=pack[path];
 if(typeof encoded!=='string')return new Response('Voice clip not found',{status:404})
 const raw=atob(encoded),n=raw.length,range=byteRange(request.headers.get('Range'),n)
 if(range===false)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+n}})
 const start=range?.start??0,end=range?.end??n-1;
 const bytes=new Uint8Array(end-start+1)
 for(let i=0;i<bytes.length;i++)bytes[i]=raw.charCodeAt(start+i)
 const headers={'Content-Type':'audio/mpeg','Accept-Ranges':'bytes','Content-Length':String(bytes.length),'Cache-Control':'public, max-age=300'}
 if(range)headers['Content-Range']='bytes '+start+'-'+end+'/'+n
 return new Response(request.method==='HEAD'?null:bytes,{status:range?206:200,headers})
}
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname)||!['GET','HEAD'].includes(e.request.method))return;
 const path=u.pathname.slice(ROOT.pathname.length);
 if(!/^(neural40|voices36)\/[a-z0-9_]+\/[a-z0-9_]+\.mp3$/.test(path))return;
 e.respondWith(voiceResponse(e.request,path).catch(()=>new Response('Voice pack temporarily unavailable',{status:503})));
});

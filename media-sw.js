'use strict';
// Static self-owned audio bundle. No user tracking or private uploads.
const ROOT=new URL(self.registration.scope);
const APP_CACHE='yatra-shell-4.11.0', MEDIA_CACHE='yatra-media-v1';
const packPrefix=new URL('web-media/',ROOT);
const chunks=new Map();
let mapping=null;
async function cacheMediaResponse57(url){const cache=await caches.open(MEDIA_CACHE);let r=await cache.match(url);if(!r){r=await fetch(url);if(!r.ok)throw new Error('Media pack unavailable');await cache.put(url,r.clone()).catch(()=>{})}return r}
async function getJSON(url){return (await cacheMediaResponse57(url)).json()}
function packMap(){return mapping??=getJSON(new URL('manifest.json',packPrefix)).catch(e=>{mapping=null;throw e})}
// Keep at most two decoded JSON voice packs in worker memory. All original
// immutable bytes remain in CacheStorage, so evicted voices play offline.
function packGet(name){
 if(!/^pack-\d+\.json$/.test(name))throw Error('Invalid pack');
 if(chunks.has(name)){const value=chunks.get(name);chunks.delete(name);chunks.set(name,value);return value}
 let promise=getJSON(new URL(name,packPrefix)).catch(e=>{if(chunks.get(name)===promise)chunks.delete(name);throw e});
 if(chunks.size>=2)chunks.delete(chunks.keys().next().value);
 chunks.set(name,promise);return promise;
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
 const name=path.startsWith('voices36/te/')?'pack-06.json':(await packMap())[path];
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
// Validate prior shell bytes against this release's SHA-256 manifest before
// copying. This avoids re-downloading unchanged maps and textures on upgrades.
async function responseDigest57(response){
 const bytes=await response.clone().arrayBuffer();
 return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
}
async function copyVerified57(name,hash,cache,oldCaches){
 const url=new URL(name,ROOT).href;
 const check=typeof hash==='string'&&/^[a-f0-9]{64}$/.test(hash)&&self.crypto?.subtle;
 if(check)for(const old of oldCaches){
  const hit=await old.match(url);if(!hit||!hit.ok)continue;
  try{if(await responseDigest57(hit)===hash){await cache.put(url,hit);return}}catch{}
 }
 // Let a cold install reuse the bytes fetched during the garage startup.
 // Verify the exact release hash. Retry stale HTTP entries against the origin.
 let response=await fetch(new Request(url,{cache:check?'force-cache':'reload',priority:'low'}));
 if(check&&(!response.ok||await responseDigest57(response)!==hash)){
  response=await fetch(new Request(url,{cache:'reload',priority:'low'}));
  if(await responseDigest57(response)!==hash)throw Error('Shell asset version mismatch: '+name);
 }
 if(!response.ok)throw Error('Shell asset unavailable: '+name);
 await cache.put(url,response);
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const [manifest,hashResponse]=await Promise.all([fetch(new URL('pwa-assets.json',ROOT),{cache:'no-store'}),fetch(new URL('pwa-hashes57.json',ROOT),{cache:'no-store'}).catch(()=>null)]);
 if(!manifest.ok)throw Error('App cache manifest unavailable');
 const names=await manifest.json(),hashes=hashResponse?.ok?await hashResponse.json().catch(()=>({})):{};
 const cache=await caches.open(APP_CACHE),previous=(await caches.keys()).filter(k=>k.startsWith('yatra-shell-')&&k!==APP_CACHE);
 const oldCaches=await Promise.all(previous.map(k=>caches.open(k)));
 for(let i=0;i<names.length;i+=3)await Promise.all(names.slice(i,i+3).map(n=>copyVerified57(n,hashes?.[n],cache,oldCaches)));
 // Prefetch Telugu bytes without parsing the 2 MB JSON into resident memory.
 await cacheMediaResponse57(new URL('pack-06.json',packPrefix)).catch(()=>{});
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const name of await caches.keys())if(name.startsWith('yatra-shell-')&&name!==APP_CACHE)await caches.delete(name);await self.clients.claim()})()));
async function shellResponse(req,path){
 const cache=await caches.open(APP_CACHE);
 if(req.mode==='navigate'&&(path===''||path==='index.html'))return (await cache.match(new URL('index.html',ROOT)))||fetch(req);
 const cached=await cache.match(req,{ignoreSearch:true});if(cached)return cached;
 // Keep optional small images and local audio once requested; range streaming is network-only.
 if(req.method==='GET'&&!req.headers.has('Range')&&/\.(?:png|jpg|jpeg|webp|wav|ogg|mp3)$/i.test(path)&&!path.startsWith('downloads/')){
  const media=await caches.open(MEDIA_CACHE);const found=await media.match(req);if(found)return found;
  const response=await fetch(req);if(response.ok&&response.status===200)await media.put(req,response.clone()).catch(()=>{});return response;
 }
 return fetch(req);
}
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname)||!['GET','HEAD'].includes(e.request.method))return;
 const path=u.pathname.slice(ROOT.pathname.length);
 if(!/^(neural40|voices36)\/[a-z0-9_]+\/[a-z0-9_]+\.mp3$/.test(path)){if(e.request.method==='GET')e.respondWith(shellResponse(e.request,path));return;}
 e.respondWith(voiceResponse(e.request,path).catch(()=>new Response('Voice pack temporarily unavailable',{status:503})));
});

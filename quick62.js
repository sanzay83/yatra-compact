// Use small local mip levels immediately. Upgrade the same texture objects so
// meshes, shader uniforms and cloned materials do not need to be recreated.
const graphics62=(()=>{
 const sources=new Map(), waiting=new Map(), active=new Map(), retry=new Set()
 const groups={
  skyline:['view33.js',()=>({skyline:view33})],
  vehicle:['maps21.js',()=>art21],
  truck:['maps25.js',()=>({truck0:sources25[0],truck1:sources25[1],truck2:sources25[2]})],
  surfaces:['fast62/surfaces.js',()=>finish62],
  ultra:['fast62/ultra.js',()=>({'color-ultra.jpg':ultra62})],
  nature:['maps18.js',()=>atlas18],
  buildings:['fast62/fronts.js',()=>elevations62],
  paving:['maps28.js',()=>sources28],
  street:['fast62/street.js',()=>street62],
  engine:['engine32.js',()=>({})]
 }
 function deliver(key,data){
  sources.set(key,data)
  for(const apply of waiting.get(key)||[])apply(data)
  waiting.delete(key)
 }
 function load(id){
  if(active.has(id))return active.get(id)
  const [url,get]=groups[id]
  const promise=new Promise(done=>{
   const s=document.createElement('script')
   s.src=url;s.async=true;s.fetchPriority='low'
   s.onload=()=>{
    for(const [key,data] of Object.entries(get()))deliver(key,data)
    s.remove();done(true)
   }
   s.onerror=()=>{
    s.remove();active.delete(id)
    if(!retry.has(id)){retry.add(id);setTimeout(()=>load(id),1750)}
    done(false)
   }
   document.head.appendChild(s)
  })
  active.set(id,promise)
  return promise
 }
 const aliases=new WeakMap()
 function texture(key,onload,error){
  const tex=new T.Texture()
  let alive=true,complete=false
  const receive=data=>{
   if(!alive)return
   const img=new Image();img.decoding='async'
   img.onload=()=>{
    if(!alive)return
    complete=true
    // WebGL 2 storage is immutable. Drop every GPU view of the preview
    // before replacing it with a larger source. Materials retain their handles.
    const copies=Array.from(aliases.get(tex)||[])
    if(tex.image){
     for(const c of copies)c.dispose()
     tex.dispose()
     tex.source=new T.Source(img)
     for(const c of copies)c.source=tex.source
    }else tex.image=img
    tex.needsUpdate=true
    for(const c of copies)c.needsUpdate=true
    if(onload)onload(tex)
   }
   img.onerror=()=>{if(alive&&error)error()}
   img.src=data
  }
  tex.addEventListener('dispose',()=>{
   alive=false;waiting.get(key)?.delete(receive);aliases.delete(tex)
  })
  if(sources.has(key))receive(sources.get(key))
  else{
   if(preview62[key]){
    const img=new Image()
    img.onload=()=>{
     if(!alive||complete)return
     tex.image=img;tex.needsUpdate=true
     for(const c of aliases.get(tex)||[])c.needsUpdate=true
    }
    img.src=preview62[key]
   }
   if(!waiting.has(key))waiting.set(key,new Set())
   waiting.get(key).add(receive)
  }
  if(key.endsWith('.jpg'))setTimeout(()=>{if(alive)load(key==='color-ultra.jpg'?'ultra':'surfaces')},0)
  return tex
 }
 function sharedCopy(tex){
  const clone=tex.clone()
  if(!aliases.has(tex))aliases.set(tex,new Set())
  aliases.get(tex).add(clone)
  clone.addEventListener('dispose',()=>aliases.get(tex)?.delete(clone))
  return clone
 }
 let started=false
 function warm(){
  if(started)return
  started=true
  const list=['vehicle','skyline','paving','nature','buildings','street','engine','truck']
  if(state.k===2)load('truck')
  if(typeof requestIdleCallback==='function')requestIdleCallback(()=>cinema60.prepare())
  let next=0
  const advance=()=>{if(next<list.length)load(list[next++]).then(()=>setTimeout(advance,12))}
  advance();advance()
 }
 function drive(){
  warm()
  for(const id of ['engine','nature','paving','street'])load(id)
  if(tr?.network&&!regional61(tr))load('buildings')
  if(state.k===2)load('truck')
 }
 return {texture,sharedCopy,load,warm,drive,ready:key=>sources.has(key)}
})()

// Bounded warm scenery cache. Detached groups are never in the scene or
// collision/light index. Memory-pressure and world resets evict immediately.
const warm58=new Map(),streamStats58={built:0,reused:0,evicted:0,bytes:0,lastBuildMs:0,maxBuildMs:0};
function warmCap58(){return state.eco||saver31||state.quality===0||perfTier42()>=2||scale19<.85?0:state.quality>=2?4:2}
function cellBytes58(c){
 let bytes=0;const geos=new Set(),maps=new Set();
 c.g.traverse(o=>{if(!o.isMesh||o.userData.stock28)return;
  if(!geos.has(o.geometry)){geos.add(o.geometry);for(const a of Object.values(o.geometry.attributes))bytes+=a.array?.byteLength||0;bytes+=o.geometry.index?.array.byteLength||0}
  bytes+=o.instanceMatrix?.array.byteLength||0;bytes+=o.instanceColor?.array.byteLength||0;
  if(o.userData.label28&&o.material.map&&!maps.has(o.material.map)){const m=o.material.map;maps.add(m);bytes+=(m.image?.width||0)*(m.image?.height||0)*4*1.34}
 });return Math.ceil(bytes);
}
function evictWarm58(cap=warmCap58()){
 while(warm58.size&&(warm58.size>cap||streamStats58.bytes>12*1024*1024)){
  const [k,v]=warm58.entries().next().value;warm58.delete(k);streamStats58.bytes-=v.bytes;dispose28(v.c);streamStats58.evicted++
 }
}
function retireWarm58(k,c,keep){
 if(!keep||!warmCap58()){dispose28(c);return}
 const bytes=cellBytes58(c);if(bytes>12*1024*1024){dispose28(c);return}
 c.g.removeFromParent();warm58.set(k,{c,bytes});streamStats58.bytes+=bytes;evictWarm58();
}
function loadWarm58(i,j){
 const k=key28(i,j),v=warm58.get(k);
 if(v){warm58.delete(k);streamStats58.bytes-=v.bytes;town8.add(v.c.g);active28.set(k,v.c);addCityCell42(v.c,cityBlocks28,bucketIndex32,lights9);streamStats58.reused++;return}
 const t=performance.now();cell28(i,j);const ms=performance.now()-t;streamStats58.built++;streamStats58.lastBuildMs=ms;streamStats58.maxBuildMs=Math.max(ms,streamStats58.maxBuildMs);
}
// Leave enough room for the whole entering vehicle plus a buffer. At the
// transition itself do not assume the next vehicle will move out of the way.
// One original batch for selected procedural vehicle bodies; no new colliders.
function exterior58(r,s,traffic){
 if(traffic||!r?.parts||typeof ref25==='function'&&ref25(modelID())||s.i===5||s.i===11||modelID()===0)return;
 const {w,d,f,bus,truck,van,belt}=s,trim=group16(r.parts);trim.userData.detail52=true;
 if(bus){
  for(const a of [-1,1])for(const z of [-.16,.16].map(k=>k*d)){
   box(0x262e30,a*(w+.018),.83,z,.018,.095,.19);
   box(0xa0a6a4,a*(w+.031),.84,z,.013,.028,.12);
  }
  for(let j=-4;j<=4;j++)box(0x42494c,j*w*.13,.60,d+.107,w*.105,.026,.018);
 }else if(truck){
  for(let j=-4;j<=4;j++){box(0x1f2729,j*w*.14,.87,f-.082,w*.125,.18,.032);box(0x7b8384,j*w*.14,.91,f-.104,w*.11,.028,.012)}
  for(const a of [-1,1])for(let j=0;j<4;j++)box(0x687374,a*(w-.072),.35,f+1.02+j*.08,.115,.022,.035);
 }else if(van){
  for(let j=-4;j<=4;j++)box(0x424d50,j*w*.14,.58,f-.102,w*.11,.075,.016);
 }
 const m=mesh16(trim);if(m){m.userData.detail52=true;m.castShadow=false}
}
function cabDesign58(id){
 const k=catalogue[id][2],ev=[8,13,23].includes(id),rows=[],put=(color,x,y,z,w,h,d)=>rows.push({color,p:[x,y,z],s:[w,h,d]});
 const accent=ev?0x48bdb8:k===1?0xd6b58a:k===2?0xd2a84a:0x899baf;
 put(0x252e33,0,0,0,.56,.21,.055);
 put(accent,0,.093,.028,.55,.013,.019);
 if(k===1||ev){put(0x111c23,0,.025,.035,.35,.105,.025);for(let i=0;i<5;i++)put(i===2?0x75c4c2:0x516879,(i-2)*.058,.022,.052,.043,.014,.009);}
 else{for(const x of [-.145,.145]){put(0x151a1d,x,.034,.035,.23,.080,.028);for(let i=0;i<4;i++)put(0x657076,x,.009+i*.016,.053,.20,.006,.012)}}
 for(let i=0;i<(k===2?7:5);i++){const n=k===2?7:5,x=(i-(n-1)/2)*.078;put(i===Math.floor(n/2)?0x9d3931:0x3d484e,x,-.057,.037,.061,.049,.022);put(accent,x,-.066,.052,.033,.005,.008)}
 return rows;
}
let cab58=null,cabId58=-1;
function fitCab58(){
 const id=modelID(),show=cab.visible&&id!==0&&!state.eco&&state.quality>0&&!window.safe11&&perfTier42()<2;
 if(!show){if(cab58)cab58.visible=false;return}
 if(id!==cabId58){
  if(cab58){cab58.removeFromParent();cab58.dispose();cab58.geometry.dispose();cab58.material.dispose()}
  const rows=cabDesign58(id);cab58=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial({color:0xffffff,toneMapped:false}),rows.length);
  const o=new T.Object3D();for(const [i,v] of rows.entries()){o.position.set(...v.p);o.scale.set(...v.s);o.updateMatrix();cab58.setMatrixAt(i,o.matrix);cab58.setColorAt(i,new T.Color(v.color))}
  cab58.instanceMatrix.needsUpdate=true;cab58.instanceColor.needsUpdate=true;panel21.add(cab58);cabId58=id;
 }
 const d=.91;cab58.position.set(-camera.aspect*.43*d,-.65*d,-d);cab58.scale.setScalar(d*.81);cab58.visible=true;
}
// Opt-in real rendered-frame timing, bounded rolling data; no GPS or private data.
const diag58={intervals:new Float32Array(300),work:new Float32Array(300),n:0,at:0,last:0,update:0,start:0,report:null};
function resetDiag58(){diag58.n=diag58.at=diag58.last=diag58.update=0;diag58.report=null;}
function beginDiag58(t){
 if(!state.diag58||document.hidden||mode!=='drive'){if(diag58.last)resetDiag58();const el=$('diag58');if(el&&!el.hidden)el.hidden=true;return}
 diag58.start=performance.now();
 if(diag58.last&&t-diag58.last>2000)resetDiag58();
}
function sampleDiag58(t){
 if(!state.diag58||mode!=='drive'||document.hidden)return;
 if(diag58.last&&t>diag58.last){
  const a=diag58.at;diag58.intervals[a]=t-diag58.last;diag58.work[a]=Math.max(0,performance.now()-diag58.start);diag58.at=(a+1)%300;diag58.n=Math.min(300,diag58.n+1);
 }
 diag58.last=t;if(t-diag58.update<1000||diag58.n<2)return;diag58.update=t;
 const a=Array.from(diag58.intervals.slice(0,diag58.n)).sort((x,y)=>x-y),w=Array.from(diag58.work.slice(0,diag58.n)).sort((x,y)=>x-y),p=(ar,q)=>ar[Math.ceil(ar.length*q)-1],round=n=>Math.round(n*10)/10;
 const m=renderer.info.memory,r=renderer.info.render,heap=performance.memory?.usedJSHeapSize;
 const report=diag58.report={samples:a.length,fps:round(1000*a.length/a.reduce((s,v)=>s+v,0)),p95Ms:round(p(a,.95)),p99Ms:round(p(a,.99)),cpuP95Ms:round(p(w,.95)),hitches:a.filter(x=>x>50).length,draws:r.calls,geometries:m.geometries,textures:m.textures,jsHeapMB:heap?round(heap/1048576):null,cells:active28.size,warmCells:warm58.size,warmMB:round(streamStats58.bytes/1048576),built:streamStats58.built,reused:streamStats58.reused,maxBuildMs:round(streamStats58.maxBuildMs),width:renderer.domElement.width};
 const el=$('diag58');el.hidden=false;el.textContent=report.fps+' FPS · p95 '+report.p95Ms+'ms · p99 '+report.p99Ms+'ms\nWork p95 '+report.cpuP95Ms+'ms · >50ms '+report.hitches+' · '+report.draws+' draws\n'+report.geometries+' geo / '+report.textures+' tex · '+(report.jsHeapMB===null?'JS heap n/a':report.jsHeapMB+' MB JS')+'\nTiles '+report.cells+' + '+report.warmCells+' warm ('+report.warmMB+' MB est.) · '+report.reused+' reused · '+report.width+'px';
}
function toggleDiag58(graphics=false){state.diag58=!state.diag58;resetDiag58();$('diag58').hidden=true;save();if(graphics)renderMenu31();else display33()}
document.addEventListener('visibilitychange',()=>{resetDiag58();if($('diag58'))$('diag58').hidden=true});

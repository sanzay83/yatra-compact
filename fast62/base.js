// quick62.js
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

;
// chassis.js
// Mesh construction, called while assembling each vehicle.
function shell(w,h,b,d,k,c){
 const r=w*.5,lean=[.64,.33,.19][k],nose=-d
 let layers=[[.44,.08,.05],[.55,0,0],[h*.48,0,0],[h*.88,lean,.045],[h-.09,lean+.06,.095],[h,lean+.15,.18]]
 function ring([y,z,shrink]){
 let x=r-shrink,f=nose+z,e=nose+b-shrink
 return [[-x+.16,y,f],[x-.16,y,f],[x,y,f+.19],[x,y,e-.16],[x-.15,y,e],[-x+.15,y,e],[-x,y,e-.16],[-x,y,f+.19]]
 }
 for(let j=0;j<layers.length-1;j++){
 let a=ring(layers[j]),t=ring(layers[j+1])
 for(let i=0;i<8;i++){
 if(j===2&&[0,2,6].includes(i))continue;let v=(i+1)%8
 color.set(j===2&&i<2?0x183440:j===4?0xe3e5df:c)
 for(let p of [a[i],a[v],t[i],a[v],t[v],t[i]])point(...p)
 }}
 let theta=-atan(lean/(.4*h))
 
 for(let a of [-1,1]){
 box(0xb9d6db,a*(r-.15),.68*h,nose+lean*.5-.05,.052,Math.hypot(.4*h,lean),.055,0,0,-theta)
 box(0x141d25,a*w*.185,h*.525,nose+lean*.09-.09,w*.34,.036,.035,a*.084)
 }
 box(0x14212c,0,h*.895,nose+lean-.034,w-.27,.135,.13)
 box(0xf7bb51,0,h-.045,nose+lean-.06,w-.08,.09,.27)
 box(0xeff0e8,0,h-.024,nose+b*.5+lean*.5,w-.32,.055,b-lean-.25)
 for(let a of [-1,1]){
 for(let i=0;i<4;i++)box(0xffb142,a*(r-.17),.73,-d-.04,.06,.025,.025)
 box(0x22333a,a*(r-.1),.59,-d+.3,.135,.11,.66)
 }
}
function runningGear(g,k){
 const {w,h,l}=specs[k],r=w/2,d=l/2,R=k?.48:.365
 g.userData.axles=[]
 for(let z of (k===2?[-2.55,1.87,2.99]:[-l*.31,l*.31])){
 for(let a of [-1,1]){
 let pivot=new T.Group(),hub=new T.Group()
 pivot.position.set(a*(r-.043),R,z);g.add(pivot);pivot.add(hub)
 part(cyl,0x11181c,0,0,0,2*R,.327,2*R,pi/2)
 part(cyl,0x38434b,.169*a,0,0,1.63*R,.024,1.63*R,pi/2)
 part(cyl,0xd7ddd8,.185*a,0,0,1.37*R,.032,1.37*R,pi/2)
 part(cyl,0x394851,.21*a,0,0,.58*R,.057,.58*R,pi/2)
 for(let j=0;j<8;j++){
 let t=j*pi/4
 part(cyl,0x19252a,.209*a,R*.49*cos(t),R*.49*sin(t),R*.192,.025,R*.192,pi/2)
 }
 batch(hub)
 g.userData.axles.push({a,z,pivot,hub,R})
 }}
 if(k===2)return
 const panel=new T.Group(),z=k?-d+1.1:-.5,span=k?1.12:1.28
 panel.position.set(-r-.09,0,z);g.add(panel)
 box(0x101d23,0,1.32,0,.057,1.96,span)
 box(0x3b5e6e,-.04,1.75,0,.036,.91,span-.15)
 box(0x6d909a,-.06,2.04,0,.025,.14,span-.18)
 box(k?0x15767a:0xe1dfcf,-.046,.85,0,.04,.71,span-.1)
 box(0xe5b355,-.07,.98,0,.046,.075,span-.1)
 box(0xd8dccd,-.1,1.16,.38,.09,.066,.25)
 batch(panel)
 box(0x10171a,-r-.068,1.35,z,.02,2.01,span)
 for(let j=0;j<3;j++)box(0xacb8b4,-r-.077,.41+j*.159,z,.035,.056,.95)
 batch(g);g.userData.door={panel,z}
}

;
// terrain23.js
// Road widths are horizontal in the route renderer. Sample both alternatives
// before placing a rigid structure near a curve.
function verge23(s,half,side=-1){
 let edge=-Infinity
 for(let k=-half;k<=half;k++){
  const t=s+k,v=X(t)-branch(t)
  edge=max(edge,side*v,side*(v+forkWave(t)))
 }
 return side*edge
}
const solids23=new Map()
let sector23=null
function record23(g,x,y,z,w,h,d){
 if(!sector23||abs(x-X(-z))>96||g!==cube&&g!==rock&&g!==cyl)return
 const base=height(-z)
 if(y+h*.5<base+.45||y-h*.5>base+2.7||w>20||d>28||h<.68)return
 if(g===rock&&w<4)return
 if(g===cube&&w>5&&h<1.2)return
 const cut=g===rock?.35:.5
 sector23.push({x,z,w:w*cut,d:d*cut})
}
function shoulders23(r,q,off,dt){
 if(abs(off)>5.3)r.v*=1-dt*.36
 const n=Math.floor(r.s/100),rad=q.w*.47,reach=q.l*.5-rad
 let dx=-sin(r.yaw),dz=-cos(r.yaw)
 for(let j=n-1;j<=n+1;j++)for(const o of solids23.get(j)||[]){
  if(abs(o.z+r.s)>o.d+q.l*.5||abs(o.x-r.x)>o.w+q.l*.5)continue
  const steps=Math.ceil(2*reach/rad)
  for(let i=0;i<=steps;i++){
   const t=reach*(2*i/steps-1),x=r.x+t*dx-o.x,z=-r.s+t*dz-o.z
   let a=x-clamp(x,-o.w,o.w),b=z-clamp(z,-o.d,o.d),len=Math.hypot(a,b)
   if(len>=rad)continue
   if(len<.0001){a=Math.sign(x)||1;b=0}else{a/=len;b/=len}
   const speed=max(0,-(a*dx+b*dz)*r.v)
   r.x+=a*(rad-len+.01);r.s-=b*(rad-len+.01)
   if(speed>.1){damage8(speed,a,b);r.v*=max(0,1-speed/max(.1,abs(r.v)));cruise=false}
   return
  }
 }
 // Only the uphill bank has a rising rock face. Bridge spans have no hill.
 const edge24=off< -24?cut24(r.s).wall-X(r.s):-27
 if(off<edge24+rad){
  const normal=ang(r.s),impact=r.v*sin(r.yaw-normal)
  if(impact>0&&abs(height(r.s)-height(r.s+1))<1&&!routeBridge45(roadKind,r.s)){
   damage8(impact,cos(normal),-sin(normal))
  }
  r.x=X(r.s)+edge24+rad;r.v*=1-dt*2
 }
 if(off>6.5){r.x=X(r.s)+6.5;r.v*=1-dt*1.6}
}
function gravel23(r,q,dt){
 const world=isWorld(),active=world?locate(r.x,-r.s).e.mud:dirt(r.s)
 const s=world?r.x*.72+r.s*1.13:r.s,x=world?r.x*.93-r.s*.49:r.x-X(r.s)
 const strength=active?clamp(abs(r.v)*.18,0,1):0
 function bed(t,u){
  return .086*sin(t*1.42+u*.72)+.055*sin(t*2.74+sin(u*1.2))+.035*sin(t*5.31+u*2.4)-.14*Math.exp(-((sin(t*.387+u*.27)*5)**2))
 }
 const l=bed(s+q.l*.28,x-q.w*.4),b=bed(s+q.l*.28,x+q.w*.4),rear=bed(s-q.l*.28,x)
 const damp=1-Math.exp(-dt*13)
 r.bank23=(r.bank23||0)*(1-damp)+damp*strength*(b-l)*.32
 r.nod23=(r.nod23||0)*(1-damp)+damp*strength*((b+l)*.5-rear)*.21
 return strength*(.4*(l+b)+.34*rear)
}
function stones23(s,x,y){
 for(let j=0;j<22;j++){
  let t=s+rand()*2,a=rand()*9.6-4.8,h=.026+rand()**3*.082
  part(rock,[0x97836e,0x685748,0xb49e80,0x746356][j%4],X(t)+a,height(t)+.014,-t,h*2,h,h*2.4)
 }
}
// Move terminals as units so jobs, pump locations and buildings stay aligned.
function lots23(){
 for(let [i,l] of lots.entries()){
  const [u,v]=junctions[l.id]
  let best=-Infinity,pick
  for(let a of [l.a,-l.a])for(let b of [Math.sign(l.z-v),-Math.sign(l.z-v)])for(let dx of [37,46,55])for(let dz of [32,43,54]){
   let x=u+a*dx,z=v+b*dz
   if(lake8(x,z)||x< -1005||x>1040||z>791||z< -732)continue
   let clearance=Infinity
   for(let [cx,cz,w,d] of [[x+18*a,z,11,19],[x-a*17,z+Math.sign(z||1)*12,7,5],[x,z,8,12]]){
    for(let j=-d;j<=d;j+=2)clearance=min(clearance,locate(cx,cz+j).d-w)
   }
   let score=min(12,clearance)*100-dist8(x,z,l.x,l.z)
   if(lots.slice(0,i).some(o=>dist8(o.x,o.z,x,z)<68))score-=500
   if(score>best){best=score;pick={x,z,a}}
   if(score===1200)break
  }
  if(pick)Object.assign(l,pick)
 }
}
function populate23(force=false){
 if(!(typeof modeDensity52==="function"?modeDensity52(state,tr,typeof lesson!=="undefined"&&lesson):state.density))return
 let r=tr,now=r.clock||0
 if(!force&&now<(r.crowd23||0))return
 r.crowd23=now+(state.eco?2.6:1.28)
 const need=nearbyTarget61(),gap=a=>dist8(a.x,a.z,r.x,-r.s)
 let local=shuttles.filter(a=>a.active&&gap(a)<215).length
 if(local>=need)return
 const near=locate(r.x,-r.s),candidates=[]
 for(let e of local28(r.x,-r.s,3)){
  if(e.i===r.closed||!localRoad61(r,e))continue
  for(let s=22;s<e.l-19;s+=30){
   const x=e.x+s*e.dx,z=e.z+s*e.dz,d=dist8(x,z,r.x,-r.s)
   if(d<(force?30:141)||d>208)continue
   candidates.push({e,s,x,z,score:d+rand()*66-(e===near.e?75:0)})
  }
 }
 candidates.sort((a,b)=>a.score-b.score)
 // Give the responder a visible corridor on its next dispatch, never move it in view.
 const unit=shuttles[0]
 if(r.x>1160&&state.incidents&&unit?.active&&gap(unit)>420&&!unit.path&&(now+8)%96<35){
  const v=candidates.find(p=>p.e.w>6&&p.e.l>76&&!p.e.deck29&&!p.e.bridge&&p.e.i!==r.closed&&dist8(p.x,p.z,r.x,-r.s)>64&&!shuttles.some(q=>q.active&&dist8(q.x,q.z,p.x,p.z)<18))
  if(v){const sign=(r.x-v.x)*v.e.dx+(-r.s-v.z)*v.e.dz>=0?1:-1
   Object.assign(unit,{e:v.e,u:v.s/v.e.l,sign,wait:0,speed:7,lane:0,pass:0,next:null,junction11:null,park10:false,blink:0});position8(unit);local++
  }
 }
 const pool=shuttles.filter((a,i)=>i>0&&a.active&&gap(a)>275&&!a.fuel15&&!a.path).sort((a,b)=>gap(b)-gap(a))
 for(let {e,s,x,z} of candidates){
  if(!pool.length||local>=need)break
  if(shuttles.some(a=>a.active&&dist8(a.x,a.z,x,z)<20))continue
  const a=pool.pop()
  if(a.model24!=null){
   a.base28??=a.model24
   a.school28=r.x>1160&&school28()&&a.k!==2&&(local%4===0||local%5===1||schoolZone28(x,z))
   const choice=a.school28?(a.k===1?9:21):a.base28
   if(choice!==a.model24){a.model24=choice;a.spec24=variantSpecs[choice];a.drawn24=false}
  }
  Object.assign(a,{e,u:s/e.l,sign:local%2?1:-1,wait:0,lane:0,pass:0,blink:0,served10:false,park10:false,junction11:null,next:null,speed:6})
  position8(a);local++
 }
}
function pass23(t){
 return 35*sin(t/43)+17*sin(t/19.3)+7*sin(t/11.6+sin(t/63))
}
function music23(){
 if(!ctx||!state.audio||ctx.currentTime<(ctx.horn23||0))return
 const id=[null,2,3,4,5,19][state.tune26]||([2,3,4,5,19].includes(modelID())?modelID():2),base=[196,220,207.65,185,233.08][[2,3,4,5,19].indexOf(id)]
 const tune=horns31[state.music31]||[[0,4,7,9,7,4,2,4,0],[7,9,12,11,9,7,4,7,9],[0,2,3,7,5,3,2,3,0],[12,11,7,9,7,5,4,2,0],[0,5,7,10,9,7,5,2,0]][[2,3,4,5,19].indexOf(id)]
 let at=ctx.currentTime
 ctx.horn23=at+1.61
 const filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=2150;filter.connect(ctx.destination)
 tune.forEach((n,i)=>{
  const duration=[.155,.125,.215,.164,.118,.162,.113,.128,.39][i]
  for(let ratio of [1,1.502,2.008]){
   const osc=ctx.createOscillator(),gain=ctx.createGain(),hz=base*ratio*2**(n/12)
   osc.type=ratio===1?'sawtooth':'triangle'
   osc.frequency.setValueAtTime(hz*(i===3?.892:.964),at)
   osc.frequency.exponentialRampToValueAtTime(hz,at+.031)
   osc.frequency.linearRampToValueAtTime(hz*.989,at+duration)
   gain.gain.setValueAtTime(.0001,at);gain.gain.linearRampToValueAtTime(ratio===1?.0455:.024,at+.022)
   gain.gain.setValueAtTime(ratio===1?.038:.02,at+duration*.76);gain.gain.exponentialRampToValueAtTime(.0001,at+duration+.038)
   osc.connect(gain);gain.connect(filter);osc.start(at);osc.stop(at+duration+.045)
  }
  at+=duration
 })
 setTimeout(()=>filter.disconnect(),1950)
}

;
// world.js
'use strict';
const T=THREE, scene=new T.Scene(), camera=new T.PerspectiveCamera(57,1,.08,1600),renderer=new T.WebGLRenderer({antialias:!window.safe11,alpha:false});
document.body.prepend(renderer.domElement)
function size(){renderer.setPixelRatio(Math.min(window.limit19||2,(window.renderWidth||1280)/innerWidth,devicePixelRatio));renderer.setSize(innerWidth,innerHeight,false);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()}
onresize=size;size()
const V=T.Vector3,pi=Math.PI,{sin,cos,atan,abs,min,max,sqrt}=Math,clamp=(x,a,b)=>min(b,max(a,x))
let seed=845;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
let roadKind=0
const X=s=>(roadKind===3?8*sin(s/136)+4*sin(s/65):roadKind===4?pass23(s):23*sin(s/79)+11*sin(s/40)+4*sin(s/23))+(roadKind?branch(s)+(works(s)?2.8*sin(pi*(s%3100-1820)/90)**2:0):0)+(typeof bypass==="function"?bypass(s):0)+(typeof intercityCurve39==="function"?intercityCurve39(roadKind,s):0),height=s=>roadKind===3?.5*sin(s/120):(roadKind===4?21*sin(s/109)+4.1*sin(s/58)-1.1*sin(s/28)-1.7*sin(s/65)-max(0,min(1,(s-6000)/800))*8*sin((s-6000)/186):0)+2.2*sin(s/65)+.6*sin(s/28)+max(0,min(1,(s-6000)/800))*10*sin((s-6000)/186)+(typeof intercityHeight39==="function"?intercityHeight39(roadKind,s):0),slope=s=>(X(s+.2)-X(s-.2))/.4,ang=s=>-atan(slope(s))
scene.fog=new T.FogExp2(0xc5dedc,.00285)
const sun=new T.DirectionalLight(0xffecd0,2.05);sun.position.set(180,260,105);scene.add(sun,new T.HemisphereLight(0xfffaff,0xaba598,1.77))
let sky=new T.Mesh(new T.SphereGeometry(1250,32,20),new T.ShaderMaterial({side:T.BackSide,uniforms:{east10:{value:1},wind:{value:0},cloud:{value:0},darkness:{value:0}},vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float wind;uniform float darkness;uniform float east10;uniform float cloud;varying vec3 v;void main(){vec3 d=normalize(v);float h=smoothstep(-.06,.64,d.y);vec3 c=mix(vec3(.99,.905,.72),vec3(.18,.60,.85),pow(h,.6));float s=distance(d,normalize(vec3(.53*east10,.34-.49*darkness,-1.)));c+=vec3(1.,.78,.39)*(.22*exp(-5.*s)+1.-smoothstep(.037,.04,s));vec2 u=vec2(wind,wind*.28)+d.xz/max(.02,d.y);u+=.24*vec2(sin(wind*31.+u.y),cos(wind*23.+u.x));float wave=sin(u.x*3.+sin(u.y*5.))+sin(u.y*12.+2.*sin(u.x*5.))+0.5*sin(dot(u,vec2(14.,23.)));c=mix(c,vec3(1.,.97,.88),smoothstep(.55,2.6,wave)*.6*smoothstep(.09,.32,d.y));c=mix(c,vec3(.47,.58,.66)+.15*(1.-h),cloud);c+=vec3(.77,.27,.056)*exp(-abs(d.y)*9.)*sin(3.14159*darkness);vec3 dusk=mix(vec3(.94,.38,.18),vec3(.2,.18,.37),smoothstep(.01,.46,d.y));c=mix(c,dusk,4.*darkness*(1.-darkness)*.86);c+=vec3(1.,.45,.1)*exp(-s*4.8)*darkness*(1.-darkness)*3.;vec3 night=mix(vec3(.085,.14,.23),vec3(.015,.025,.068),h);night+=vec3(.8,.9,1.)*(1.-smoothstep(.021,.023,s));gl_FragColor=vec4(mix(c,night,darkness),1.);}'}));scene.add(sky)
const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,flatShading:true}),cube=new T.BoxGeometry(),cyl=new T.CylinderGeometry(.5,.5,1,18),cone=new T.ConeGeometry(.5,1,7),rock=new T.DodecahedronGeometry(.5)
// Geometry runs use a compact side channel for surface identity and road coordinates.
var land18
let runs18=[]
function mark18(start,kind,edge=0,far=0,half=0){
 if(kind&&land18)runs18.push([start,pts.length/3,kind,edge,far,half])
}
let pts=[],colors=[],matrix=new T.Matrix4(),v3=new V(),color=new T.Color()
function point(x,y,z){pts.push(x,y,z);colors.push(color.r,color.g,color.b)}
const bakeEuler62=new T.Euler()
function faceNormals62(g){
 const p=g.attributes.position.array
 if(g.index||p.length%9){g.computeVertexNormals();return}
 const out=new Float32Array(p.length)
 for(let i=0;i<p.length;i+=9){
  const ax=p[i+3]-p[i],ay=p[i+4]-p[i+1],az=p[i+5]-p[i+2]
  const bx=p[i+6]-p[i],by=p[i+7]-p[i+1],bz=p[i+8]-p[i+2]
  let x=ay*bz-az*by,y=az*bx-ax*bz,z=ax*by-ay*bx
  const q=x*x+y*y+z*z
  if(q>0){const f=1/Math.sqrt(q);x*=f;y*=f;z*=f}
  out[i]=out[i+3]=out[i+6]=x;out[i+1]=out[i+4]=out[i+7]=y;out[i+2]=out[i+5]=out[i+8]=z
 }
 g.setAttribute('normal',new T.BufferAttribute(out,3))
}
function part(g,c,x,y,z,w,h,d,rz=0,ry=0,rx=0){
 if(window.lightFleet24?.())g=g===cyl?tire24:g===ball12?ball24:g===torus12?torus24:g
 if(sector23)record23(g,x,y,z,w,h,d)
 const start18=pts.length/3
 color.set(c)
 const attr=g.attributes.position,idx=g.index?.array
 if(attr.itemSize===3&&!attr.isInterleavedBufferAttribute&&!attr.normalized){
  const a=attr.array,n=idx?idx.length:attr.count,r=color.r,green=color.g,b=color.b
  if(!rx&&!ry&&!rz){
   for(let j=0;j<n;j++){
    const u=(idx?idx[j]:j)*3
    pts.push(a[u]*w+x,a[u+1]*h+y,a[u+2]*d+z)
    colors.push(r,green,b)
   }
  }else{
   const e=matrix.makeRotationFromEuler(bakeEuler62.set(rx,ry,rz)).scale(v3.set(w,h,d)).elements
   for(let j=0;j<n;j++){
    const u=(idx?idx[j]:j)*3,X=a[u],Y=a[u+1],Z=a[u+2]
    pts.push(e[0]*X+e[4]*Y+e[8]*Z+x,e[1]*X+e[5]*Y+e[9]*Z+y,e[2]*X+e[6]*Y+e[10]*Z+z)
    colors.push(r,green,b)
   }
  }
 }else{
  matrix.makeRotationFromEuler(bakeEuler62.set(rx,ry,rz)).scale(v3.set(w,h,d)).setPosition(x,y,z)
  for(let j=0;j<(idx?idx.length:attr.count);j++){v3.fromBufferAttribute(attr,idx?idx[j]:j).applyMatrix4(matrix);point(v3.x,v3.y,v3.z)}
 }
 if(g===cyl&&c===0x308991)mark18(start18,6)
 else if(g===rock&&w>=4&&h>=2)mark18(start18,4)
 else if(g===cube&&[0x787974,0x869094,0xb1a79a,0x434749].includes(c))mark18(start18,7)
 else if(g===cube&&[0xaabe55,0x879a3f,0x95ab46,0xb7b359,0x9eb143,0x749331].includes(c))mark18(start18,3)
 else if(g===cyl&&c===0x444a50)mark18(start18,1)
}
function box(...a){part(cube,...a)}
function batch(parent=scene){if(!pts.length)return;let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));faceNormals62(g);let m=new T.Mesh(g,mat)
 if(runs18.length){
  const data=new Int16Array(pts.length)
  for(const [start,end,kind,u,v,w] of runs18)for(let j=start;j<end;j++){
   const i=j*3,n=j-start
   data[i]=kind;data[i+1]=Math.round(((n===0||n===2||n===3)?u:v)*64);data[i+2]=Math.round(w*64)
  }
  g.setAttribute('surface18',new T.BufferAttribute(data,3));m.material=land18;runs18=[]
 }
 parent.add(m);pts=[];colors=[];return m}
function strip(s,t,a,b,c,y=0,l=y,r=y,m=l,n=r){
 color.set(c);let A=[X(s)+a,height(s)+l,-s],B=[X(s)+b,height(s)+r,-s],C=[X(t)+a,height(t)+m,-t],D=[X(t)+b,height(t)+n,-t]
 for(let p of [A,B,C,C,B,D])point(...p)
 if(land18)mark18(pts.length/3-6,stripCode18(c),a,b,5)
}
function label(parent,str,w,h,x,y,z,bg='#105c53',fg='#fff',rot=0){
 let el=document.createElement('canvas');el.width=512;el.height=128;let ctx=el.getContext('2d');ctx.fillStyle=bg;ctx.fillRect(0,0,512,128);ctx.strokeStyle=fg;ctx.lineWidth=5;ctx.strokeRect(6,6,500,116);ctx.fillStyle=fg;ctx.font='bold 71px sans-serif';ctx.textAlign='center';ctx.fillText(str,256,89,470)
 let tex=new T.CanvasTexture(el);tex.colorSpace=T.SRGBColorSpace;let q=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex}));q.position.set(x,y,z);q.rotation.y=rot;parent.add(q);if(parent===scene){q.chunk=-z;if(building)building.push(q)}return q
}
function tree(x,y,z,k){
 const pick=rand()
 plant18(x,y-.23,z,k,pick<.33?1:pick<.56?3:pick<.79?2:0)
}
function house(s,i){
 let x=verge23(s,5)-12.6,y=height(s),z=-s,h=rand()>.42?6:3,c=[0xecc680,0xc06949,0x93ccbb,0xf0e5ce][i%4]
 shopWalls18(x,y,z,6,6,h,i);box(c,x,y+h/2-.4,z,6,h+.8,6)
 for(let f=0;f<h;f+=3){
 box(0xfbe7be,x,y+f+2.85,z,6.5,.25,6.45)
 for(let t of [-1.75,0,1.75]){
 box(0x244050,x+t,y+f+1.35,z+3.01,1.1,1.6,.09);box(0x304652,x+3,y+f+1.32,z+t,.09,1.7,1.17)
 box(0xe2975d,x+t,y+f+1.35,z+3.07,.08,1.6,.05)
 }}
 for(let a of [-1,1])box(i%2?0x236b88:0xa84030,x+a*1.73,y+h+.48,z,3.8,.17,7,-.28*a)
 box(0xbd4129,x+3.65,y+2.45,z,1.6,.15,6.4,-.18)
 bazaar(s,x,y,z);if(i%2===0)label(scene,['चिया पसल','यात्रा होटल','खाजा घर'][i/2%3],3,.82,x,y+2.32,z+3.1,'#a33824')
}
const stations=[420,2100,5200,7900,10800,13800,15900,19400,22900,26800,29400]
let building=null,sections=new Map()
function terrain(at){
 let center=Math.floor(at/100),extent=state.eco||state.quality===0?3:4
 for(let [n,objects] of sections)if(abs(n-center)>extent+1){
 for(let m of objects){scene.remove(m);m.geometry.dispose();if(m.material!==mat&&!m.material.userData.shared18){m.material.map?.dispose();m.material.dispose()}}
 sections.delete(n);solids23.delete(n)
 }
 let budget=sections.has(center)?1:2*extent+1
 for(let i=0;i<=2*extent;i++){
 let n=center+Math.ceil(i/2)*(i%2?1:-1)
 if(sections.has(n))continue
 if(budget--<=0)break
 seed=(n+220)*891;building=[];sector23=[];solids23.set(n,sector23)
 for(let s=n*100;s<(n+1)*100;s+=2){
 let t=s+2,x=X(s),y=height(s)
 strip(s,t,-6.8,6.8,0xb2946a,-.06);strip(s,t,-5,5,dirt(s)===2?0x75533c:dirt(s)?0x9a876d:s%86?0x42494f:0x363d40)
 for(let a of [-3.33,-1.46,1.46,3.33])strip(s,t,a-.22,a+.22,dirt(s)?0x795e42:0x3c4248,.008)
 if(dirt(s))stones23(s,x,y)
 if(!dirt(s)){if(s%118===0)strip(s,t,-4.2,-2.75,0x2e363a,.014)
 if(s%16===0)for(let a of [-1,1])box(0xffd270,x+a*4.6,y+.044,-s,.12,.06,.22)
 for(let a of [-4.65,4.52])strip(s,t,a,a+.13,0xffefd0,.016)
 if(s%8===0)strip(s,t,-.08,.08,0xffd58a,.022)}
 if(lesson){yard(s,x,y);continue}
 scenery(s,x,y);ground(s,x,y);let bridge=routeBridge45(roadKind,s)
 if(bridge){
 strip(s,t,-135,14,0x379e9e,-7)
 strip(s,t,-175,-65,0x487653,0,55+8*sin(s/18),-7,55+8*sin(t/18),-7)
 for(let a of [-1,1]){
 let b=6.2*a
 if(roadKind===8){
  strip(s,t,b-.21,b+.21,0xb5b0a4,.88);
  strip(s,t,b-.23,b+.23,0x555b5c,.24);
  if(s%10===0)box(0x8f8f83,x+b,y+.43,-s,.39,.87,.55);
  continue;
 }
 strip(s,t,b-.18,b+.18,0xa02d20,8.4)
 strip(s,t,b-.19,b+.19,0x90271b,.65)
 if(s%10===0){
 box(0xb63825,x+b,y+3.95,-s,.36,9,.47)
 let side=s%20?1:-1,dx=X(s+10)-x,dy=height(s+10)-y+side*7.8
 box(0xd1502a,x+b+dx/2,(y+height(s+10))/2+4.5,-s-5,.26,.28,Math.hypot(10,dx,dy),0,-atan(dx/10),atan(dy/Math.hypot(10,dx)))
 if(a===1)box(0x9d3021,x,y+8.37,-s,12.7,.41,.4)
 }
 }
 }else{
 shelf24(s,t)
 if(roadKind===3)strip(s,t,6,35,0x98917e,-.15)
 strip(s,t,6,14,0x887862,0,-.1,bpPlain45(roadKind,s)>.54?-(6.9*(1-bpPlain45(roadKind,s))+.55):-7)
 }
 const plain=bpPlain45(roadKind,s),plain2=bpPlain45(roadKind,t),field=plain>.54&&!bridge;
 if(field){
  const d=1-plain,d2=1-plain2;
  strip(s,t,14,59,0x9dac60,0,-6.9*d-.55,-.7,-6.9*d2-.55,-.7)
  strip(s,t,59,150,0x849956,0,-.7,45*d, -.7,45*d2)
  strip(s,t,150,260,0x789251,0,45*d,-22*d-.8,45*d2,-22*d2-.8)
 }else{
  strip(s,t,14,59,0x369e9e,-7)
  strip(s,t,150,260,0x46694c,0,45+14*sin(s/64),-22,45+14*sin(t/64),-22)
  strip(s,t,59,150,0x5b824b,0,-7,45+14*sin(s/64),-7,45+14*sin(t/64))
 }
 if(s%4===0){
 let j=14+rand()*42;if(!field)strip(s,t,j,j+rand()*3,0x82ccc0,-6.94)
 box(0xc5c4b5,x+5.52,y+.28,-s,.22,.8,.24)
 box(0xf19239,x+5.52,y+.69,-s,.25,.12,.26)
 }
 if(!roadKind||!forkWave(s)&&!forkWave(s+2))strip(s,t,5.44,5.63,0x9eaaa5,.55)
 if(!bridge&&s%6===0&&!clean(s)){
 if(s>6000&&s%12===0&&!field){
 for(let i=0;i<6;i++)box(i%2?0x95ab46:0xb7b359,x+68+i*6,y-5+i*2.15,-s,10,3.5,14)
 }
 let village=village45(roadKind,s)??(roadKind===3?false:s<6000?(s+300)%300<82:(s+105)%730<136)
 if(village&&s%12===0)shop24(s,Math.abs(s/12))
 else if(!village&&roadKind!==3&&s%144>13&&s%144<131&&s%300>100&&(s+105)%730>151){tree(x-9-rand()*10,y,-s,.65+rand());part(rock,0x716c55,verge23(s,7)-18,y+2,-s,14,8+rand()*13,13)}
 if(roadKind!==3&&rand()>(field?.88:.64))tree(x+9,y-(field?.65:3),-s,.6+rand()*.68)
 tree(x+65+rand()*18,y+1,-s,1+rand())
 }
 if(!bridge&&!clean(s)&&s%36===0){
 box(0x665948,x-6.5,y+4.2,-s,.19,8.6,.19);box(0x524235,x-6.5,y+7.8,-s,2,.17,.2)
 let dx=X(s+36)-x
 for(let j of [-.8,.8])box(0x34302b,x-6.5+dx/2+j,(y+height(s+36))/2+7.9,-s-18,.045,.045,Math.hypot(dx,36),0,-atan(dx/36),atan((height(s+36)-y)/36))
 }
 
 scenicRoute45(roadKind,s,x,y);if(stations.includes(s)){fuelPlaza(s);if(typeof facilityPlaza49==="function")facilityPlaza49(s)}
 }
 let obj=batch();pack13(obj);obj.chunk=(n+1)*100;building.push(obj)
 finishPlants18(scene,n);sections.set(n,building);building=null;sector23=null
 }
}
const legacy=new T.Group();scene.add(legacy);for(let s of [75,395,742,1350,1775,2310,3490,4410,5410]){
 let x=X(s)-6,y=height(s)
 box(0x585e5e,x,y+1.7,-s,.13,3.6,.13);label(legacy,'पोखरा   ↑',3.6,1,x,y+3.4,-s)
}
for(let s of [90,505,1015,1560,1940,2770,3780,4980,5890]){
 let x=X(s),y=height(s)
 for(let a of [-1,1])box(0x644336,x+a*6,y+3.6,-s,.14,7.2,.14)
 for(let i=0;i<24;i++)box([0xbd3423,0xfac842,0x0d8462,0xeedec1,0x3576ab][i%5],x-5.75+i*.5,y+5.9+((i-12)/12)**2,-s,.45,.62,.035,0,0,.17)
}
batch(legacy)
const specs=[
 {w:2,l:5.5,h:2.48,c:0xeeeadd,trim:0x117b8d,acc:3.8,stop:6.7,top:24,end:650,pay:850,load:12},
 {w:2.52,l:10.6,h:3.55,c:0x13767b,trim:0xf5bc45,acc:2.68,stop:5.2,top:21,end:1320,pay:1680,load:34},
 {w:2.45,l:8,h:3.72,c:0x106f50,trim:0xf7b335,acc:2.25,stop:4.9,top:18,end:2000,pay:2350,load:4}]
function vehicle(k,detail=true){
 if(!detail&&window.roadBody18)return roadBody18(k)
 let {w,l,h,c,trim}=specs[k],g=new T.Group(),r=w/2,d=l/2,b=k==2?2.45:l,glass=0x183646,dark=0x17212a,ty=k?.48:.365
 scene.add(g)
 box(dark,0,.57,0,w*.86,.36,l-.15)
 if(detail)shell(w,h,b,d,k,c);else box(c,0,(h+.5)/2,-d+b/2,w,h-.5,b)
 if(detail){
 for(let a of [-1,1]){
 for(let j=[.73,.42,.28][k];j<b-1.09;j+=1.32){
 box(0x59717a,a*(r+.023),h*.818,-d+j+.63,.015,.115,1.05)
 box(0x8a9fa0,a*(r+.02),h*.515,-d+j+.58,.023,.04,1.08)
 }
 box(0x192d36,a*(r+.022),.63,-d+b/2,.068,.135,b)
 for(let j=0;j<4;j++)box(0xf3cd76,a*(r+.061),.68,-d+.3+j*(b-.6)/3,.02,.05,.12)
 }
 box(0x182331,0,.534,-d-.048,w+.09,.19,.23)
 box(0xd7dbd3,0,.578,-d-.17,w,.048,.07)

 if(k===1){box(0xeae0c7,0,h+.14,0,1.56,.32,3)
 for(let j=0;j<12;j++)box(0x5a6568,0,h+.315,j*.19-1.07,1.23,.05,.085)}
 if(k===2)for(let j=0;j<7;j++)box(0x282e2a,0,3.34,b-d+.07+j*(l-b-.2)/6,w+.03,.045,.06)
 }
 if(!detail)box(0xf1e5ce,0,h-.05,-d+b/2,w+.04,.15,b+.05)
 for(let a of [-1,1]){
 let x=r*a
 let setback=detail?[.73,.42,.28][k]:.1;if(!detail)box(glass,x, h*.7,-d+b/2+setback*.5,.04,h*.37,b-setback-.22)
 for(let j=setback;j<b-.3;j+=1.32)box(dark,x,h*.7,-d+j+.1,.08,h*.39,.09)
 box(trim,x,1.09,-d+b/2,.07,.22,b)
 box(k?0xffffff:0xe98432,x,.91,-d+b/2,.08,.083,b)
 box(dark,x*1.14,h*.68,-d+.21,.21,.48,.18)
 box(dark,x*1.07,h*.69,-d+.21,.3,.06,.08)
 if(!detail)for(let z of [-d+l*.19,d-l*.19]){
 part(cyl,0x131b22,x*.95,ty,z,ty*2,.32,ty*2,pi/2)
 part(cyl,0xc2c5bc,x*1.10,ty,z,ty*1.23,.07,ty*1.23,pi/2)
 part(cyl,dark,x*1.13,ty,z,ty*.58,.08,ty*.58,pi/2)
 box(dark,x*.96,.42,z+ty,.36,.64,.05)
 }
 for(let j of [-1,1]){
 box(j>0?0xcf281c:0xffecac,x*.79,.94,j*d,.32,.24,.06)
 box(0xffac21,x*.79,1.13,j*d,.32,.08,.07)}
 }
 if(!detail)box(glass,0,h*.69,-d,w*.91,h*.42,.06)
 if(!detail)box(0x355461,0,h*.765,-d-.04,w*.89,h*.22,.04)
 box(dark,0,.99,-d-.04,w*.53,.47,.05)
 for(let j=0;j<3;j++)box(0xccd7cc,0,.85+.13*j,-d-.08,w*.5,.037,.03)
 if(k===2){
 box(0x306f84,0,1.65,b/2,w,1.9,l-b-.12)
 box(0x425541,0,2.93,b/2,w+.04,.8,l-b-.05)
 for(let i=0;i<=6;i++)box(0xc6a161,0,1.84,b-d+i*(l-b)/6,w+.1,2.12,.083)
 for(let j=0;j<4;j++)box(0xe59732,0,1.14+j*.35,d,w,.066,.08)
 for(let a of [-1,1])box(0xfcdb70,a*.91,1.68,d+.05,.15,1.72,.1)
 }else{
 box(glass,0,h*.715,d,w*.89,h*.36,.07);box(trim,0,h*.5,d,w,.103,.08)
 if(!k)for(let a of [-1,1]){
 box(dark,a*.86,h+.19,0,.06,.06,l*.76)
 for(let j=-1;j<=1;j++)box(dark,a*.86,h+.08,j*l*.34,.06,.24,.07)}
 }
 box(dark,0,.51,d,w,.18,.13);box(0x911d21,0,.7,d+.07,.54,.16,.03)
 if(detail){
 g.userData.destination=label(g,k===2?'शुभ यात्रा':'यात्रा   •   पोखरा',w*.72,w*.18,0,k===2?1.75:h*.72,d+.11,k===2?'#a82219':'#102a38','#ffcf65')
 g.userData.frontSign=label(g,k===2?'यात्रा':'काठमाडौँ  •  पोखरा',w*.84,w*.155,0,h*.91,-d+[.64,.33,.19][k]-.15,'#162833','#ffe492',pi)
 label(g,'बा २ ख ०१',.55,.14,0,.71,d+.095,'#911d21')
 }
 let bodyMesh=batch(g)
 if(detail){
 bodyMesh.userData.coachwork=true
 let attr=bodyMesh.geometry.attributes.color,tint=new T.Color(c),indices=[]
 for(let i=0;i<attr.count;i++)if(abs(attr.getX(i)-tint.r)+abs(attr.getY(i)-tint.g)+abs(attr.getZ(i)-tint.b)<.0001)indices.push(i)
 g.userData.panels=indices;runningGear(g,k)
 }
 let sh=new T.Mesh(new T.PlaneGeometry(w*1.24,l*1.03),new T.MeshBasicMaterial({color:0x091723,transparent:true,opacity:.52,depthWrite:false}));sh.rotation.x=-pi/2;sh.position.y=.06;g.add(sh)
 return g
}
const fleet=specs.map((_,i)=>vehicle(i)),traffic=Array.from({length:13},(_,i)=>({m:vehicle(i%3,false),s:115+i*184}))
const zone=new T.Group();scene.add(zone)
for(let i=-8;i<8;i++)for(let a of [-1,1])box(0xffc53b,1.82*a,.055,i,.14,.045,.9)
for(let a of [-1,1])box(0xffc53b,0,.05,8*a,3.65,.05,.18)
batch(zone)
let beacon=label(zone,'STOP • रोक्नुहोस्',3.8,.98,0,4.4,-7,'#eeaa3a','#182d31')
function place(m,s,u){m.position.set(X(s)+u,height(s),-s);m.rotation.order='YXZ';m.rotation.y=ang(s);m.rotation.x=atan(roadGrade(s))}
// Driver's viewpoint. The wheel and live instrument are attached to the cabin.
scene.add(camera)
const cab=new T.Group(),wheel=new T.Group()
camera.add(cab);cab.add(wheel)
box(0x19272d,-.35,-.49,-.87,3,.34,.55)
box(0x354449,-.35,-.34,-.92,3,.055,.54)
box(0x121b20,-.35,-.36,-.64,3,.025,.04)
box(0x15232a,0,-.29,-.82,.47,.14,.19)
for(let a of [-1,1]){
 box(0x333b3b,a*.96,.05,-1,.083,1.5,.13,-a*.16)
 box(0x1f3135,a*.56,-.294,-1.21,.76,.013,.015,.04*a)
 box(0x101b1e,a*.56,-.34,-1.21,.02,.11,.015,.5)
}
box(0x17212a,-.3,.56,-1,3,.14,.32)
box(0x102125,-.49,.35,-.93,.33,.102,.042)
box(0x647e88,-.49,.35,-.905,.31,.082,.009)
box(0x13252e,-.49,.45,-.93,.036,.16,.045)
for(let j=0;j<10;j++)part(rock,j%2?0xf08a1e:0xffc239,-.49,.28-j*.016,-.92,.024,.023,.023)
part(rock,0xb63720,-.49,.11,-.92,.05,.06,.05)
batch(cab)
wheel.position.set(0,-.32,-.56)
part(new T.TorusGeometry(.168,.016,8,40),0x141b21,0,0,0,1,1,1)
for(let a of [0,pi,1.5*pi])box(0x324249,.085*cos(a),.085*sin(a),0,.16,.036,.018,a)
part(cyl,0x151e22,0,0,0,.133,.044,.133,0,0,pi/2)
box(0xe6b056,0,0,.027,.05,.012,.012)
batch(wheel)
const instrument=label(cab,'0',.24,.065,0,-.27,-.716,'#091719','#96edcb')
function dash(kph,gear,steering){
 wheel.rotation.z=steering*1.7
 const str=gear+'    '+kph+' km/h'
 if(instrument.name===str)return
 instrument.name=str
 const tx=instrument.material.map,c=tx.image.getContext('2d')
 c.fillStyle='#071a25';c.fillRect(0,0,512,128);c.fillStyle='#89efc6';c.fillText(str,256,92,480);tx.needsUpdate=true
}

;
// textures19.js
// Start parallel image decoding while the rest of the engine initializes.
// Yatra 1.7 • local texture maps, continuous mountain sky, terrain and streets
const loaded18=[],failed18=[],texture18=name=>{
 const map=graphics62.texture(name,()=>loaded18.push(name),()=>failed18.push(name))
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=min(4,renderer.capabilities.getMaxAnisotropy())
 return map
}
const street19=texture18("street")
const range18=texture18('range'),trees18=texture18('trees'),groundTex18=texture18('ground'),shops18=texture18('shops')

;
// update.js
// Route choices, input preferences and weather for v0.2.
function endpoint(){return !lesson&&state.region?corridors[state.region].at(-1)[0]:state.cross?30000:state.express?15000:state.long?6000:car().end}
function earnings(){return !lesson&&state.free?0:!lesson&&state.region?Math.round(endpoint()*[.83,1.16,1.34][state.k]):state.cross?[22200,31400,36600][state.k]:state.express?[10800,14800,17500][state.k]:state.long?[4600,6500,7900][state.k]:car().pay}
function remainingStops(){return !lesson&&state.region&&!state.free&&state.k!==2?corridors[state.region].slice(1).map(p=>p[0]):state.cross&&state.k!==2?places.slice(1).map(p=>p[0]):state.express&&state.k!==2?[1650,3650,6000,8300,11400,15000]:state.long&&state.k!==2?[1650,3650,6000]:[endpoint()]}
function nextStop(){return !tr.loaded?36:remainingStops()[tr.stage||0]}
function toggleRoute(){
 if(!state.trip&&!routeOK24(modelID(),0))return dispatch24()
 if(state.trip)return
 if(state.region)return dispatch()
 if(state.cross){state.cross=state.express=state.long=false}else if(state.express)state.cross=true;else if(state.long){state.express=true}else state.long=true;refresh();save()
}
function options(){
 const w=[L('Clear','सफा'),L('Rain','वर्षा'),L('Fog','कुहिरो'),L('Changing','परिवर्तनशील'),L('Monsoon','मनसुन')]
 panel(L('Drive setup','सेटिङ'),L('Settings apply immediately and are saved.','सेटिङ स्वतः सुरक्षित हुन्छ।'),[
 [L('Driver console','ड्राइभर प्यानल'),'console22()'],[L('Voice packs','आवाज प्याक'),'voiceMenu20(false)'],[L('Flagship','उच्चतम')+' · '+(state.flag19?'ON':'OFF'),'flagship19()'],[L('Controls & compatibility','नियन्त्रण र अनुकूलता'),'settings11()'],[L('Battery saver','ब्याट्री बचत')+' · '+(state.eco?'ON · 30':'OFF'),'power10()'],[L('Graphics • ','ग्राफिक्स • ')+L(['Low','Medium','High','Ultra'][state.quality],['न्यून','मध्यम','उच्च','अति उच्च'][state.quality]),"setting('quality',4)"],
 [L('Gears • ','गियर • ')+[L('Automatic','स्वचालित'),L('Sequential','क्रमिक'),L('Manual + clutch','म्यानुअल र क्लच')][state.gears],"setting('gears',3)"],
 [L('Time • ','समय • ')+[L('Day','दिन'),L('Dusk','साँझ'),L('Night','रात'),L('Cycle','चक्र')][state.time],"setting('time',4)"],
 [L('Weather • ','मौसम • ')+w[state.weather],"setting('weather',5)"],
 [L('Steering • ','स्टेयरिङ • ')+(state.manual?L('Manual','म्यानुअल'):L('Assisted','सहायता')),"setting('manual',2)"],
 [L('Control • ','नियन्त्रण • ')+(state.wheel?L('Wheel','पाङ्ग्रा'):L('Arrows','तीर')),"setting('wheel',2)"],
 ['FPS • '+[30,45,60,90,120][state.fps],"setting('fps',5)"],
 [L('FPS monitor • ','फ्रेम दर • ')+(state.monitor?L('ON','चालु'):L('OFF','बन्द')),"setting('monitor',2)"],
 [L('Auto gas • ','स्वचालित ग्यास • ')+(state.auto?L('On','चालु'):L('Off','बन्द')),"setting('auto',2)"],
 ...[['gyro','Tilt steering','ढल्काएर मोड्ने'],['adapt','Auto graphics','स्वचालित ग्राफिक्स'],['hill','Hill hold','उकालो रोक']].map(([k,a,b])=>[L(a,b)+' • '+(state[k]?L('On','चालु'):L('Off','बन्द')),"setting('"+k+"',2)"]),
 [L('Handling & world','नियन्त्रण र संसार'),'advanced9()'],[L('Done','ठीक छ'),"if(mode==='pause'){mode='drive';pause()}else closePanel()"]]);$('panel').className='setup'
}
function setting(key,n){state[key]=(state[key]+1)%n;cruise=false;if(key==='quality'){state.flag19=false;quality()};inputMode();save();options()}
let turn=0,cruise=false
function inputMode(){driveInputs();turn=0;show('dial',!!state.wheel);show('steer',!state.wheel);$('gas').textContent=state.auto?L('AUTO','अटो'):L('GAS','ग्यास')}
function bindWheel(){
 const d=$('dial')
 let origin=0
 d.onpointerdown=e=>{origin=e.clientX;d.setPointerCapture(e.pointerId)}
 d.onpointermove=e=>{if(d.hasPointerCapture(e.pointerId))turn=wheelDrag46(origin-e.clientX,d.offsetWidth,lesson?0:state.wheel46)}
 d.onpointerup=d.onlostpointercapture=d.onpointercancel=()=>turn=0
}
function wet(at=tr?.s){
 if(lesson||typeof rainFront45!=='function'){
  if(state.weather===4||state.weather===1)return 1
  if(state.weather!==3||mode==='menu'||!tr)return 0
  const f=isWorld()?(tr.clock*13+150)%1700:(at+150)%1700
  return clamp(min((f-400)/170,(1280-f)/170),0,1)
 }
 if(mode==='menu'||!tr)return state.weather===4||state.weather===1?1:0
 return rainFront45(state.weather,tr.clock,at,isWorld())
}
function stopping(at=tr.s){return car().stop*(tr.grip13??1)*(1-.20*abs((tr.front13??.52)-.52))*(1-.49*clamp(((tr?.heat11||0)-350)/260,0,1))*grip(at)*(1+.18*mod(1))*(1-.0016*(tr.brakeWear||0))*(tr.flat?.71:1)*(tr.fade17?0:1)*(1-.31*(typeof roadGripWater45==="function"?roadGripWater45(at):wet(at)))*(tr.loaded?[.94,.88,.8][state.k]:1)*(1-tr.damage*.0012)}
function autoPress(id){
 if(id==='brake'){cruise=false;return}
 if(id==='gas'&&state.auto&&!tr.rev&&!keys.brake)cruise=!cruise
}
let wiped13=new Float64Array(285),drizzle=[],lastWeather=''
function climate(t){
 let a=wet(),fog=state.weather===2,c=fog?.83:a
 let id=String(Math.round(c*40))+fog
 scene.fog.density=fog?.014:.00285+a*.0046
 if(id!==lastWeather){
 scene.fog.color.set(fog?0xd0dcdf:a>.2?0x9aafbc:0xc5dedc)
 sky.material.uniforms.cloud.value=c
 sun.intensity=2.05-1.66*c
 mat.color.setRGB(1-.28*c,1-.21*c,1-.1*c)
 lastWeather=id
 }
 let r=$('rain')
 r.hidden=a<.03||!!(tr&&mode!=="menu"&&(isWorld()?tunnel15(tr):inTunnel(tr.s)))
 if(r.hidden)return
 if(!drizzle.length){r.width=1000;r.height=500;for(let i=0;i<280;i++)drizzle.push([rand()*1100,rand()*500,rand()])}
 let cx=r.getContext('2d')
 cx.clearRect(0,0,1000,500)
 cx.save()
 if(cab.visible){
 cx.beginPath()
 cx.moveTo(24,0);cx.lineTo(896,0);cx.lineTo(974,312);cx.lineTo(8,312);cx.closePath()

 cx.clip('evenodd')
 }
 cx.strokeStyle='rgba(225,245,255,'+(.48*a)+')';cx.lineWidth=1.1;cx.beginPath()
 const streaks=Math.min(drizzle.length,rainBudget46(Math.round((state.eco?130:280)*(.18+.82*a)),perfTier42()))
 for(let i=0;i<streaks;i++){
 const [x,y,z]=drizzle[i]
 let py=(y+t*(.54+z*.25))%500,px=x-py*(.16+.09*sin(t*.0017))
 cx.moveTo(px,py);cx.lineTo(px-2,py+6+z*(state.weather===4?13+22*a:12))
 }
 cx.stroke()
 if(cab.visible){
 glass31(cx,t,a)
 let f=wipe===0?0:(1-cos(t*(wipe===2?.009:.005)))*.5
 for(let i=0;i<rainBudget46(Math.round((state.eco?88:state.weather===4?285:190)*(.24+.76*a)),perfTier42());i++){
 let x=(i*197.3)%995,y=(i*103.6+t*(.004+.002*(i%6)+.00032*abs(tr.v)))%402,dx=490+(x>=490?410:0)-x,dy=310-y
 let radius=Math.hypot(dx,dy)
 if(wipe&&radius>60&&radius<350&&abs(Math.atan2(dy,dx)-.095-f*.91)<.21)wiped13[i]=t
 if(wiped13[i]&&t-wiped13[i]<360+(i%5)*83)continue
 if(i%6===0){cx.beginPath();cx.moveTo(x,y);cx.quadraticCurveTo(x+4,y-13,x+2+sin(t*.002)*4,y-19-16*a);cx.strokeStyle='rgba(194,226,240,.33)';cx.lineWidth=1.45;cx.stroke()}
 cx.beginPath();cx.ellipse(x,y,1.1+(i%3),1.85+(i%4),.19,0,Math.PI*2);cx.fillStyle="rgba(18,47,61,.19)";cx.fill();cx.fillStyle="rgba(242,251,255,.72)";cx.fillRect(x-.7,y-1.5,1.3,.92);cx.strokeStyle="rgba(209,237,255,.52)";cx.stroke()
 }
 for(let i=0;i<2;i++){
 cx.save()
 cx.translate(490+410*i,310)
 cx.rotate(.06+f*.91);cx.shadowColor="#111b";cx.shadowBlur=3;cx.shadowOffsetY=2
 cx.lineCap='round'
 cx.lineWidth=6;cx.strokeStyle='#202c30'
 cx.beginPath();cx.moveTo(0,0);cx.lineTo(-180,-13);cx.stroke()
 cx.lineWidth=8;cx.beginPath();cx.moveTo(-70,-17);cx.lineTo(-345,-17);cx.stroke()
 cx.restore()
 }
 }
 cx.restore()
}

// Small rear camera rendered only when the cockpit is in view.
const rearTarget=new T.WebGLRenderTarget(256,80), rearCam=new T.PerspectiveCamera(32,3.2,.09,170)
rearTarget.texture.repeat.x=-1
rearTarget.texture.offset.x=1
let rearGlass=new T.Mesh(new T.PlaneGeometry(.31,.082),new T.MeshBasicMaterial({map:rearTarget.texture}))
rearGlass.position.set(-.49,.35,-.893)
cab.add(rearGlass)
let rearTime=-200
function renderRear(t){
 if(state.rearCam45===false||!cab.visible||t-rearTime<[220,145,100,70][state.quality])return
 rearTime=t
 rearCam.position.set(tr.x,(isWorld()?rideY28(tr.x,-tr.s,tr.yaw):height(tr.s))+car().h*.78,-tr.s)
 rearCam.position.add(new V(0,0,car().l*.5+.1).applyAxisAngle(new V(0,1,0),tr.yaw))
 rearCam.rotation.order='YXZ'
 rearCam.rotation.set(-.14-fleet[state.k].rotation.x,tr.yaw+pi,0)
 cab.visible=false
 const skyBg=scene.background;scene.background=scene.fog.color;renderer.setRenderTarget(rearTarget);renderer.render(scene,rearCam);renderer.setRenderTarget(null);scene.background=skyBg
 cab.visible=true
}

;
// valley.js
// Yatra 0.3 • road surface, vehicle liveries, fuel stops and garage
function fuelPlaza(s){
 let x=verge23(s,10)-12,y=height(s)
 box(0x869094,x,y-.19,-s,10,.38,19)
 for(let a of [-1,1]){
 box(0x18473e,x,y+2.84,-s+5*a,.43,5.7,.43)
 box(0x006856,x+2,y+1,-s+4*a,1.05,2,1)
 box(0xe5ebe6,x+2,y+1.5,-s+4*a,1.12,.79,1.1)
 box(0x122329,x+2.62,y+1.55,-s+4*a,.11,.39,.76)
 }
 box(0x118265,x,y+5.7,-s,9,.77,16)
 box(0xf9c352,x,y+6.08,-s,9.09,.16,16.06)
 label(scene,'DIESEL  •  इन्धन',5,1.13,x,y+5.65,-s+8.1)
 label(scene,'FUEL   80 m',3,.85,X(s-80)-6,height(s-80)+2.9,80-s)
 box(0x454f4e,X(s-80)-6,height(s-80)+1.46,80-s,.13,3,.13)
}
const grain=document.createElement('canvas');grain.width=grain.height=256
let gr=grain.getContext('2d'),pixels=gr.createImageData(256,256)
for(let i=0;i<pixels.data.length;i+=4){let v=rand()*255;pixels.data.set([v,v,v,255],i)}
gr.putImageData(pixels,0,0)
let grainMap=new T.CanvasTexture(grain);grainMap.wrapS=grainMap.wrapT=T.RepeatWrapping
mat.onBeforeCompile=p=>{
 p.uniforms.grain={value:grainMap}
 p.vertexShader='varying vec3 terrainPos;\n'+p.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nterrainPos=position;')
 p.fragmentShader='uniform sampler2D grain; varying vec3 terrainPos;\n'+p.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec2 coord=terrainPos.xz+terrainPos.y*vec2(.37,.7);
 float textureFactor=texture2D(grain,coord*.17).r-.5;
 float detail=texture2D(grain,coord*.002).r-.5;
 diffuseColor.rgb*=1.+textureFactor*.25+detail*.15;
 if(abs(diffuseColor.g-.066)<.026 && abs(diffuseColor.b-diffuseColor.r)<.048){
 float grit=texture2D(grain,coord*.074).r;
 float tar=texture2D(grain,coord*vec2(.004,.0007)).r;
 diffuseColor.rgb*=.65+.39*grit+.31*tar;
 }`)
}
function livery(g,k){
 let {w,l,h}=specs[k],d=l/2
 const tile=document.createElement('canvas');tile.width=1024;tile.height=144
 let c=tile.getContext('2d')
 c.fillStyle=['#126580','#133940','#873024'][k];c.fillRect(0,0,1024,144)
 for(let j=0;j<4;j++){
 c.fillStyle=['#feae31','#f8e2af','#d25036','#166f76'][j]
 c.beginPath();c.moveTo(0,72+j*11);c.bezierCurveTo(280,204,650,10+j*14,1024,6+j*14);c.lineTo(1024,144);c.lineTo(0,144);c.fill()
 }
 c.fillStyle='#fff7d3';c.font='bold 49px sans-serif';c.fillText(k===2?'हिमाल   •   CARGO':'यात्रा    /    '+(k?'VALLEY EXPRESS':'RIVER LINE'),34,62,595)
 const tex=new T.CanvasTexture(tile);tex.colorSpace=T.SRGBColorSpace
 for(let a of [-1,1]){
 let side=new T.Mesh(new T.PlaneGeometry(k===2?5.2:l*.89,k===1?.56:k===0?.36:.75),new T.MeshBasicMaterial({map:tex}))
 side.rotation.y=a*pi/2;side.position.set(a*(w/2+.06),k===1?1.36:k===0?1.03:1.96,k===2?1.17:0);g.add(side)
 }
 label(g,'बा २ ख ०'+(k+1),.55,.14,0,.69,-d-.185,'#861423','#fff',pi)
 let lights={}
 for(let name of ['L','R','brake','beam']){
 let group=new T.Group();g.add(group)
 for(let a of [-1,1]){
 if(name==='L'&&a>0||name==='R'&&a<0)continue
 let light=new T.Mesh(cube,new T.MeshBasicMaterial({color:name==='brake'?0xff3028:name==='beam'?0xfff4cc:0xffab19}))
 light.position.set(w*.395*a,name==='L'||name==='R'?1.13:.94,name==='beam'?-d-.07:d+.07)
 light.scale.set(.34,name==='L'||name==='R'?.14:.235,.06);group.add(light)
 }
 group.visible=false;lights[name]=group
 }
 g.userData.lights=lights
}
fleet.forEach(livery)
const depot=new T.Group();scene.add(depot);depot.position.set(0,40,120)
box(0x495b62,0,-.25,0,48,.48,48)
for(let i=-18;i<=18;i+=3){box(0x364448,i,0,0,.025,.015,40);box(0x364448,0,0,i,40,.015,.025)}
for(let a of [-1,1]){
 box(0xffbf43,a*2,.012,0,.11,.02,14)
 for(let j=-6;j<7;j++)box(0xfdb234,a*2.42,.013,j,.42,.018,.14,0,.49)
}
box(0x263b44,-8,4,0,.3,9,36)
box(0x304650,0,4,10,32,9,.4)
for(let z=-14;z<=10;z+=4){
 box(0x172b35,-7.7,4,z,.45,9,.41)
 box(0xf4ad32,-7.7,1,z,.5,2,.45)
 box(0x1e323a,0,8,z,22,.45,.37)
 box(0xfff9d6,0,7.76,z,8,.12,.23)
}
for(let i=0;i<28;i++)box(0x435860,-1,.2+i*.205,9.7,9,.18,.09)
box(0xffb02b,-1,6.15,9.66,10,.14,.15)
label(depot,'यात्रा   /   ०३',5,1.24,-1,5,9.55,'#172d35','#ffce65',pi)
for(let i=0;i<3;i++)for(let j=0;j<3;j++)part(cyl,0x162329,-6.4,.21+.42*j,2+i*1.3,1.1,.4,1.1)
const floor12=batch(depot);floor12.receiveShadow=true
let orbit=.73,dragX
renderer.domElement.onpointerdown=e=>{dragX=e.clientX}
function spinGarage(){
 const menuEl=document.getElementById('shade')
 menuEl.onpointerdown=e=>{dragX=e.clientX;menuEl.setPointerCapture(e.pointerId)}
 menuEl.onpointermove=e=>{if(menuEl.hasPointerCapture(e.pointerId)){orbit=showroom?orbit+(e.clientX-dragX)*.011:clamp(orbit+(e.clientX-dragX)*.011,-.4,2.14);if(showroom)elevation9=clamp((.5-e.clientY/innerHeight)*11,-1.5,6);dragX=e.clientX}}
}
const head=new T.SpotLight(0xfff0c3,0,65,.46,.58,1.25);scene.add(head,head.target)
const hemi=scene.children.find(o=>o.isHemisphereLight)
let signal='',beams=0
function lightWorld(t){
 const home=mode==='menu',r=tr
 const dynamic=!home&&autoSchedule39(r),hourAngle=dynamic?(scheduleHour39(r)-12)*pi/12:0
 let darkness=home?0:dynamic?clamp(.5-.72*cos(hourAngle),0,1):state.time===1?.53:state.time===2?1:0
 let mist=state.weather===2?.83:wet()
 sky.material.uniforms.east10.value=dynamic?sin(hourAngle):1;sky.material.uniforms.darkness.value=darkness
 sun.color.setRGB(1,.89-.27*sin(pi*darkness),.76-.42*sin(pi*darkness));sun.intensity=(2.05-1.66*mist)*(1-darkness)
 hemi.intensity=1.77-1.41*darkness
 hemi.color.setRGB(1-.53*darkness,.97-.35*darkness,1)
 scene.fog.color.set(state.weather===2?0xd0dcdf:mist>.2?0x9aafbc:0xc5dedc).lerp(new T.Color(0x13223d),darkness)
 let on=!home&&(isWorld()?tunnel15(r):inTunnel(r.s))||!home&&(beams===3||beams===1||beams===0&&(darkness>.35||mist>.3))
 head.intensity=on?(beams===3?1320:580):0;head.distance=beams===3?148:85;head.angle=beams===3?.32:.46;head.penumbra=.58
 head.castShadow=on&&state.quality>=2&&!state.eco&&scale19>.72
 if(head.castShadow){
 head.shadow.mapSize.set(512,512);head.shadow.bias=-.00024;head.shadow.normalBias=.045;head.shadow.camera.near=.68
 }
 if(on){
 head.position.copy(fleet[state.k].position).add(new V(0,1.24,-car().l/2-1.34).applyAxisAngle(new V(0,1,0),r.yaw))
 head.target.position.copy(head.position).add(new V(0,-1.65+(isWorld()?grade8():roadGrade(r.s))*(beams===3?40:15),beams===3?-40:-15).applyAxisAngle(new V(0,1,0),r.yaw))
 }
 let lights=fleet[state.k].userData.lights
 lights.beam.visible=on;lights.brake.visible=!home&&(!!keys.brake||padBrake||tr.hand||on)
 for(let lamp of lights.brake.children)lamp.material.color.set(keys.brake||padBrake||tr?.hand?0xff3028:0x991c15)
 for(let a of ['L','R'])lights[a].visible=!home&&(signal===a||r?.hazard42)&&t%880<440
}
function tone(freq,duration,volume,type='sine'){
 if(!ctx||!state.audio)return
 let voice=ctx.createOscillator(),env=ctx.createGain()
 voice.type=type;voice.frequency.value=freq;env.gain.value=volume;env.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+duration)
 voice.connect(env);env.connect(ctx.destination);voice.start();voice.stop(ctx.currentTime+duration)
}
function honk(){if(tr)tr.horn26=tr.clock+2.4;if(isWorld()){reply15();flash17()};initSound();if(festivalHorn34())return;if(customHorn38())return;if([2,3,4,5,19,22].includes(modelID())){if(state.music31===4)airHorn19();else music23();return}if(state.horn){melody();return}airHorn19()}
function flash(a){if(tr)tr.hazard42=false;signal=signal===a?'':a;tone(680,.045,.08)}
function lamps(){beams=(beams+1)%4;notice(L('Headlights ','बत्ती ')+L(['AUTO','ON','OFF','HIGH'][beams],['स्वतः','चालु','बन्द','तेज'][beams]))}
function impact(speed){
 if(tr.cool>0||speed<1)return
 const before=tr.damage;tr.cool=2;tr.damage=min(100,tr.damage+Math.ceil(speed*1.13));tr.contact32='Route obstacle';reportHit32(tr);vehicleImpact38(tr,speed,sin(tr.yaw),cos(tr.yaw),before,'obstacle')
 tone(57,.55,.3,'sawtooth');cruise=false
 notice(L('Damage ','क्षति ')+tr.damage+'%')
}
function service(){
 if(!atPump()||abs(tr.v)>.3||tr.repair31)return
 log10();if(tr.failed)tr.engine=true;tr.gearWear13=tr.mud13=0;tr.air=100;tr.line17=0;tr.fade17=false;tr.heat11=35;tr.failed=false;tr.tyre=100;tr.temp=68;tr.flat=false;tr.brakeWear=0;tr.v=0;cruise=false;tr.replenished+=100-tr.fuel;tr.fixed+=tr.damage;tr.fuel=100;tr.damage=0
 save();tone(920,.5,.16);notice(L('Tank full • Repaired','ट्याङ्की भरियो • मर्मत भयो'))
}
function atPump(){if(isWorld())return lots.some(v=>dist8(v.x,v.z,tr.x,-tr.s)<22);return stations.some(s=>abs(s-tr.s)<10)&&tr.x-X(tr.s)<-1}
const walkers=[]
for(let i=0;i<5;i++){
 let g=new T.Group();scene.add(g)
 part(rock,0xbc815b,0,1.51,0,.34,.41,.34)
 part(rock,0x322823,0,1.64,0,.36,.22,.39)
 box([0xa33443,0x385568,0xe6a332,0x236e69,0x722643][i],0,1,0,.43,.69,.26)
 for(let a of [-1,1])box(0xb97654,.265*a,1,0,.097,.51,.14)
 batch(g)
 let legs=[]
 for(let a of [-1,1]){
 let pivot=new T.Group();g.add(pivot);pivot.position.set(a*.11,.7,0)
 box(0x233141,0,-.32,0,.175,.67,.2)
 box(0x201f24,0,-.65,-.04,.18,.1,.28)
 batch(pivot);legs.push(pivot)
 }
 g.visible=false;walkers.push({g,legs})
}
let boarding=0
function board(){
 if(typeof tollAction49==='function'&&tollAction49(tr))return;
 if(isWorld())return action9()
 if(mode!=='drive'||!parked()||boarding)return
 if(lesson){schoolStop();return}
 if(!tr.engine||walking)return
 if(startTip26(tr.loaded&&target()===endpoint()))return
 announce(!tr.loaded?"board":target()===endpoint()?"finish":"leave")
 tr.v=0;keys={};cruise=false;boarding=2.65;if(!freight9())beginBoarding39(tr);tone(780,.26,.09)
}
function passengers(){
 const active=mode!=='menu'&&state.k!==2&&abs(target()-tr.s)<110&&target()<endpoint()
 const count=active?Math.min(walkers.length,(boarding?(tr.serviceQueue39||servicePlan39(tr)):servicePlan39(tr)).board):0
 walkers.forEach(({g,legs},i)=>{
 let u=boarding?clamp((2.65-boarding-i*.29)/1.39,0,1):0
 g.visible=active&&i<count&&u<1
 if(!g.visible)return
 let a=target()+i*.77-2,entrance=new V(-car().w*.45,0,fleet[state.k].userData.door.z).applyAxisAngle(new V(0,1,0),tr.yaw),b=tr.s-entrance.z
 g.position.set((X(a)-5.9)*(1-u)+(tr.x+entrance.x)*u,height(a)*(1-u)+height(b)*u+.32*u*u,-a*(1-u)-b*u)
 g.rotation.y=-pi/2+ang(a)
 legs[0].rotation.x=sin(u*17)*.55;legs[1].rotation.x=-legs[0].rotation.x
 })
}
let harmonics=[]
function engineLayers(){diesel();
 for(let i of [2,3.02,5]){
 let o=ctx.createOscillator(),v=ctx.createGain();o.type=i===5?'triangle':'sine';v.gain.value=.55/i;o.connect(v);v.connect(gain);o.start();harmonics.push([o,i])
 }
}
function motor(u,th){
 cylinders19(th);boost(u,th&&![8,13,23].includes(modelID()));osc.type=[8,13,23].includes(modelID())?"sine":["triangle","sine","sawtooth"][state.pipe11];let base=catalogue[modelID()][4],gear=min(5,Math.floor(u/4.5))
 base*=([1,.91,1.13][state.pipe11]);let pitch=state.gears&&!tr.rev?base+(keys.clutch||!tr.gear?0:min(1.18,u/speedCap(tr.gear)))*78+(th?6:0):base+(u/(1+gear*.48))*6+(th?7:0)
 if([8,13,23].includes(modelID()))pitch=102+u*16;osc.frequency.setTargetAtTime(pitch,ctx.currentTime,.075)
 for(let [o,i] of harmonics)o.frequency.setTargetAtTime(pitch*i,ctx.currentTime,.085)
 gain.gain.value=state.audio ? .5*([8,13,23].includes(modelID())?(th?.03:.005):th?.094:.037)*(windowDown&&cam===1?1.38:1):0
}
// Predict distance along the route, sampling gradients and grip over the approach.
function brakingDistance(){
 let s=tr.s,u=abs(tr.v),dir=tr.rev?-1:1
 for(let i=0;u>.05&&i<160;i++){
 let gradient=roadGrade(s)
 let decel=stopping(s)+7*gradient*dir
 let v=max(0,u-decel*.1)
 s+=dir*(u+v)*.05*cos(ang(s))
 u=v
 }
 return abs(s-tr.s)
}

;
// career.js
// Fictional prices, in whole game rupees. Every owner trip settles once.
const stickers=[36000,92000,68000], paints=[0xf7ebd7,0x187782,0xd44d32,0x38579b,0xe7a633,0x4d7355]
const amt=n=>Math.round(n).toLocaleString('en-US'), money=n=>'NPR '+amt(n)
function title(k){return L(['River microbus','Deluxe coach','Cargo truck'][k],['माइक्रोबस','डिलक्स बस','मालवाहक ट्रक'][k])}
function routeName(n,region=state.region){if(region&&corridors[region]?.at(-1)?.[0]===n)return corridorName(region);const i=typeof routeId39==='function'?routeId39(n):0;if(i&&n!==30000)return corridorName(i);return [50000,25000,8000,12000].includes(n)?corridorName([0,50000,25000,8000,12000].indexOf(n)):n===30000?L('Pokhara','पोखरा'):n===15000?L('Highland','पहाडी यात्रा'):n===6000?L('Valley','उपत्यका'):L('Local','स्थानीय')}
function owned(){return state.owned[modelID()]}
function independent(){return !!(state.trip?state.trip.owner:owned()?.active)}
function demand(){return [100,113,94,122,108,97][(state.done+2*state.k+(state.express?2:state.long?1:0))%6]}
function rate(){return Math.round([151,155,162,158,149,154][state.done%6]*(typeof market46==='function'?market46(state,state.trip).fuel:1))}
function quoted(){return independent()?Math.round(earnings()*1.84*demand()/100):earnings()}
function offer(){return state.trip?.gross??quoted()}
function beginContract(r){
 r.owner??=false;r.gross??=earnings();r.rate??=rate();r.replenished??=0;r.fixed??=0
}
function quoteTrip(){return {owner:independent(),gross:quoted(),rate:rate(),replenished:0,fixed:0}}
function expenses(r){
 if(!r.owner)return {fuel:0,repair:0}
 let litres=(r.replenished+100-r.fuel)*[11,18,22][state.k]/100
 return {fuel:typeof fuelExpense45==='function'?fuelExpense45(r,Math.round(litres*([8,13,23].includes(modelID())?27:r.rate))):Math.round(litres*([8,13,23].includes(modelID())?27:r.rate)),repair:Math.round((r.fixed+r.damage)*[9,17,14][state.k])}
}
function finishContract(){
 if(mode!=='drive'||tr!==state.trip)return
 if(typeof checkpointBeforeFinish45==='function')checkpointBeforeFinish45(state,tr);
 let distance=tr.contract?.distance||endpoint();let {fuel,repair}=expenses(tr),gross=tr.gross,margin=gross-fuel-repair
 let instalment=tr.owner?min(owned().due,Math.floor(max(0,margin)*.25)):0
 let detail=accounts(tr,repair),net=margin-instalment+detail.extra
 if(typeof settleTolls49==='function')net+=settleTolls49(tr,detail);
 if(tr.owner){
  let van=owned();van.due-=instalment;van.meters+=distance;van.jobs++
 }
 net+=settle31(tr,detail)+settle32(tr,detail);finishPassenger38(state,tr,detail,!freight9()&&!lesson);if(typeof settleObjectives45==='function'&&!lesson){net+=settleObjectives45(state,tr,detail);detail.extra+=detail.objective45||0;detail.checkpoint45=checkpointStatement45(tr);detail.passengerFlow45=passengerSummary45(tr);updateCompany45(state,tr,detail)}if(typeof settleCareer48==='function'&&!lesson)net+=settleCareer48(state,tr,detail,modelID(),state.k);awards10(tr);trust35(tr);state.cash+=net;state.done++;state.special=false
 if(typeof persistBusiness46==='function')persistBusiness46(state,tr);
 const row={detail,rental:!!tr.rental41,region:state.region||0,model:modelID(),network:tr.contract?.goal,origin:tr.contract?.origin,k:state.k,distance,owner:tr.owner,gross,fuel,repair,instalment,net,cash:state.cash,id:state.done}
 if(tr.contract?.taxi21){
  receipt22(row,tr.contract);row.taxi21=true;row.guest=tr.contract.guest
  state.drop21=tr.contract.goal;state.rides21=(state.rides21||0)+1;state.stars21=(state.stars21||0)+detail.stars11
 }
 book26(row);state.log.unshift(row);state.log.length=min(20,state.log.length)
 settleRental41(state,modelID(),tr);
 if(typeof capturePanels50==='function')capturePanels50(tr);state.trip=null;mode='result';mute();keys={};save()
 panel(row.taxi21?L('Ride complete','यात्रा पूरा भयो'):L('Shift complete','यात्रा पूरा भयो'),receipt(row),[...(row.taxi21&&(!row.rental||rentalFor41(state,row.model))?[[L('Next ride','अर्को यात्रा'),'menu();rides21()']]:[]),[L('Return to garage','ग्यारेज फर्कनुहोस्'),'menu()']])
}
function line(key,value){return '<div class="entry"><span>'+key+'</span><b>'+value+'</b></div>'}
function receipt(row){
 let s='<small>'+modelName(row.model??row.k)+' · '+(row.network!=null?stopName(row.origin)+' → '+stopName(row.network):routeName(row.distance,row.region??0))+' · '+(row.distance/1000)+' km</small>'
 s+=line(row.taxi21?guest21(row)+' · '+L('Agreed fare','सहमत भाडा'):row.owner?L('Contract','सम्झौता'):L('Wage','ज्याला'),money(row.gross))
 if(row.owner)s+=line([8,13,23].includes(row.model)?L('Charging','चार्ज'):L('Diesel','डिजेल'),'− '+amt(row.fuel))+line(L('Repairs','मर्मत'),'− '+amt(row.repair))+line(L('Loan repayment','किस्ता'),'− '+amt(row.instalment))
 else s+=line(L('Operating costs','सञ्चालन खर्च'),L('Employer paid','रोजगारदाता'))
 if(row.rental)s+=line(L('Rental','भाडा'),L('Rental fee paid separately','भाडा अलग तिरेको'));
 return s+(row.pay22?line('Payment',row.pay22):'')+statement(row.detail)+(typeof careerStatement45==='function'?careerStatement45(row.detail):'')+(typeof careerDetail48==='function'?careerDetail48(row.detail):'')+(typeof tollStatement49==='function'?tollStatement49(row.detail):'')+'<div class="total">'+line(L('Take-home pay','खुद आय'),money(row.net))+'</div>'+line(L('Balance','मौज्दात'),money(row.cash))+savings35()
}
function ownToggle(){
 if(!owned()||state.trip)return
 owned().active=!owned().active;save();refresh();career()
}
function deal(financed){
 if(owned()||state.trip)return
 let price=purchaseBalance41(state,modelID()),now=financed?Math.ceil(price/5):price
 if(state.cash<now)return
 let due=financed?price-now:0
 panel(modelName(modelID()),line(L('Pay now','अहिले तिर्ने'),money(now))+line(L('Cash left','बाँकी नगद'),money(state.cash-now))+line(L('Loan balance','बाँकी ऋण'),money(due))+'<p>'+L('Resale is available after repayment.','ऋण तिरेपछि बेच्न सकिन्छ।')+'</p>',[[L('Confirm purchase','खरिद पक्का गर्नुहोस्'),'buyVehicle('+modelID()+','+financed+')'],[L('Back','फर्कनुहोस्'),'career()']])
}
function buyVehicle(k,financed){
 if(k!==modelID()||owned()||state.trip||mode!=='menu')return
 const price=purchaseBalance41(state,k),now=financed?Math.ceil(price/5):price
 if(state.cash<now)return
 state.owned[k]={active:true,due:price-now,jobs:0,meters:0,paint:k%6}
 state.cash-=now;clearRental41(state,k,'purchased');closePlan41(state,k);save();refresh();career()
}
function selectMarket(k,tab=0){
 if(state.trip)return
 browse39(k);career(tab)
}
function repaint(i){if(!owned()||state.trip)return;delete state.wraps[modelID()].color;owned().paint=i;save();refresh();career()}
function applyPaint(){
 fleet.forEach((m,k)=>{
  if(!m.userData.panels)return
  let attr=m.children.find(o=>o.userData.coachwork).geometry.attributes.color
  let c=new T.Color(state.owned[k]?.active?paints[state.owned[k].paint]:specs[k].c)
  for(let j of m.userData.panels)attr.setXYZ(j,c.r,c.g,c.b)
  attr.needsUpdate=true
 })
}
function career(tab=0){
 if(mode!=='menu')return
 let k=modelID(),price=stickers[k],v=owned()
 let header='<div class="ledgerHead"><small>YATRA  /  '+L('CAREER','करियर')+'</small><b>'+money(state.cash)+'</b><button onclick="closePanel()">×</button></div>'
 let tabs='<div class="tabs">'+[L('Dealership','शोरुम'),L('Contracts','सम्झौता'),L('Trip log','यात्रा विवरण')].map((a,i)=>'<button class="'+(i===tab?'selected':'')+'" onclick="career('+i+')">'+a+'</button>').join('')+'</div>'
 let body=''
 if(tab===2){
  body='<p>'+state.done+' '+L('completed shifts · Latest 20 records since v0.4','यात्रा पूरा · ०.४ पछिका पछिल्ला २० विवरण')+'</p>'
  for(let r of state.log)body+='<details><summary>#'+r.id+' &nbsp; '+modelName(r.model??r.k)+' · '+money(r.net)+'</summary>'+receipt(r)+'</details>'
  if(!state.log.length)body+='<h3>'+L('Finish a shift to see your first report.','विवरणका लागि यात्रा पूरा गर्नुहोस्।')+'</h3>'
 }else{
  body='<div class="market"><div class="fleetList">'+catalogue.map((_,i)=>'<button '+(state.trip?'disabled':'')+' class="'+(i===k?'picked':'')+'" onclick="selectMarket('+i+','+tab+')">'+modelName(i)+'<br><small>'+(state.owned[i]?L('OWNED','आफ्नो'):money(stickers[i]))+'</small></button>').join('')+'</div><div class="detail">'
  if(state.trip)body+='<p>'+L('Finish or end your shift to make changes.','परिवर्तनका लागि यात्रा पूरा गर्नुहोस्।')+'</p>'
  if(tab===1){
   body+=line(L('Shift','यात्रा'),independent()?L('Owner','आफ्नो'):L('Employed','जागिर'))
   body+=line(L('Gross offer','कुल आम्दानी'),money(offer()))
   if(independent())body+=line(L('Demand','माग'),demand()+'%')+line(L('Diesel / L','डिजेल / लि.'),money(state.trip?.rate??rate()))+'<p>'+L('Fuel and repairs settle at the finish. Loan repayments use 25% of positive earnings after costs.','अन्त्यमा खर्च कट्छ। नाफाको २५% ऋणमा जान्छ।')+'</p>'
   else body+='<p>'+L('The employer provides a vehicle, fuel and repairs.','रोजगारदाताले सवारी, इन्धन र मर्मत दिन्छ।')+'</p>'
   if(!state.trip)body+='<button class="gold wide" onclick="careerRoute32()">'+routeName(endpoint())+' • '+endpoint()/1000+' km ⇄</button>'
  }else if(v){
   body+=line(L('Remaining loan','बाँकी ऋण'),money(v.due))+line(L('Owner jobs','आफ्नो यात्रा'),v.jobs+' • '+(v.meters/1000).toFixed(2)+' km')
   if(!state.trip){
    body+='<button class="gold wide" onclick="ownToggle()">'+(v.active?L('Switch to employer','जागिरमा जानुहोस्'):L('Drive my vehicle','आफ्नो चलाउनुहोस्'))+'</button>'
    if(v.active)body+='<div class="paints">'+paints.map((p,i)=>'<button aria-label="Paint '+i+'" style="background:#'+p.toString(16).padStart(6,'0')+'" onclick="repaint('+i+')">'+(v.paint===i?'✓':'')+'</button>').join('')+'</div>'
   }
  }else{
   body+=line(L('Full price','मूल्य'),money(price))+line(L('20% deposit','२०% अग्रिम'),money(price/5))
   body+='<p>'+L('Zero interest. Repay 25% of each profitable owner trip after expenses.','ब्याज छैन। हरेक आफ्नै यात्राको नाफाबाट २५% किस्ता।')+'</p>'
   if(!state.trip){
    if(state.cash<price/5)body+='<small>'+money(price/5-state.cash)+' '+L('more for deposit','थप आवश्यक')+'</small>'
    else body+='<div class="row"><button class="gold" onclick="deal(true)">'+L('Finance','किस्ता')+'</button><button '+(state.cash<price?'disabled':'')+' onclick="deal(false)">'+L('Pay cash','नगद')+'</button></div>'
   }
  }
  body+='</div></div>'
 }
 body+='<button onclick="company()">'+L('Company & used vehicles','कम्पनी र पुराना गाडी')+'</button>';$('panel').className='ledger';$('panel').innerHTML=header+tabs+body;$('panel').scrollTop=0;show('dialog',true)
}

;
// drive.js
// Camera feeds, instrument clusters, transmission and tire motion.
const qualityWidths=[840,1120,1440,1920]
function quality(){
 scale19=1;slow19=good19=0;resize19();textureQuality31();if(typeof realismTier51==="function")realismTier51()
 for(let m of mirrors){let w=state.eco?72:state.flag19&&state.quality===3?304:[72,96,160,256][state.quality];m.rt.setSize(w,Math.round(w*1.25))}
}
function driveGear(){
 if(tr.rev)return 'R'
 return state.gears?(tr.gear?'M'+tr.gear:'N'):'D'+(typeof d48active==='function'&&d48active()?tr.autoGear48||1:min(6,1+Math.floor(abs(tr.v)/4.6)))
}
function shiftGear(delta){
 if(mode!=='drive'||!state.gears||tr.rev||boarding)return
 if(state.gears===2&&!keys.clutch){if(abs(tr.v)>1)grind13(2);notice(L('Hold clutch to shift','क्लच थिच्नुहोस्'));tone(96,.16,.07);return}
 let gear=clamp(tr.gear+delta,0,6)
 if(gear&&abs(tr.v)>speedCap(gear)*1.18){grind13(4);notice(L('Slow down first','गति घटाउनुहोस्'));return}
 tr.gear=gear;cruise=false;tone(147,.06,.08)
}
function speedCap(g){return car().top*[0,.24,.4,.57,.73,.88,1][g]}
function engineReady(){
 return !state.gears||(!(state.gears===2&&keys.clutch)&&(tr.rev||tr.gear>0&&abs(tr.v)<speedCap(tr.gear)))
}
function torque(){
 if([8,13,23].includes(modelID()))return 1.13-.2*min(1,abs(tr.v)/15);if(tr.rev)return 1
 let n=state.gears?tr.gear:1+Math.floor(abs(tr.v)/4.6);
 if(typeof d48active==='function'&&d48active()){
  if(!state.gears)return 1;
  const ratio=abs(tr.v)/Math.max(.1,speedCap(n));
  return n===1?1.13:clamp(.48+ratio*.58,.48,1.025);
 }
 return (state.gears?(n===1?1.13:clamp(.55+abs(tr.v)/speedCap(n),.55,1)):1)*(1.045-.16*((rpm10()-1570)/1100)**2)
}
function driveInputs(){
 show('shifts',state.gears>0);show('clutch',state.gears===2)
 $('clutch').textContent=L('CLUTCH','क्लच')
 if(tr)tr.gear??=1
}
function axlePose(m,r){
 let data=m.userData
 let s=r?r.s:0
 for(let {a,z,pivot,hub,R} of data.axles){
 let j=s-z,bump=r?(tyreDip12(r,a,z)+.009*sin(j*1.46+a)+.012*sin(j*.82)+.047*Math.exp(-Math.pow(((j+59)%118-59)/.85,2))*(a<0?1:.3)):0
 pivot.position.y=R+(r?spring13(pivot,bump):0)+(r?.pitch||0)*z-(m.rotation.z*pivot.position.x)
 pivot.rotation.y=z<0&&r?r.steer*.34:0
 hub.rotation.x=-(r?.wheelDist||0)/R
 }
 if(data.door){
 let f=r&&r.door?1:r&&(boarding||r.handling)?clamp(min(2.65-(boarding||r.handling),boarding||r.handling)/.43,0,1):0
 f=f*f*(3-2*f)
 data.door.panel.position.z=data.door.z+f*1.23
 data.door.panel.position.x=-specs[fleet.indexOf(m)].w/2-.09-.13*f
 }
}
function aiStep(a,r,dt){
 let dist=a.s-r.s
 if(dist< -48||dist>2392){
 a.s=Math.max(r.s+250,...traffic.filter(b=>b!==a).map(b=>b.s))+130+rand()*64
 dist=a.s-r.s
 }
 let next=Infinity
 for(let b of traffic)if(b!==a&&a.s>b.s)next=min(next,a.s-b.s)
 let curve=abs(ang(a.s)-ang(a.s-24)),limit=(a.speedLimit-curve*7)*(1-.16*a.rain)
 const line24=gate24(a,-1)
 let targetSpeed=min(max(5,limit),max(0,(next-14)*.55),approach24(line24))
 let conflict=dist>0&&dist<65&&r.x-X(r.s)>-.4
 if(conflict)targetSpeed=min(targetSpeed,max(0,(dist-12)*.32))
 if(a.hitUntil39>r.clock)targetSpeed=0
 a.speed+=clamp(targetSpeed-a.speed,-5*dt,1.6*dt)
 a.offset+=((conflict?3.24:2.45)-a.offset)*dt*2
 a.s-=min(line24,dt*a.speed);if(line24<.02)a.speed=0
}
const mirrors=[]
for(let sign of [-1,1]){
 let camSide=new T.PerspectiveCamera(56,.8,.1,180)
 let rt=new T.WebGLRenderTarget(136,170)
 rt.texture.repeat.x=-1;rt.texture.offset.x=1
 let body=new T.Group();cab.add(body)
 box(0x101419,0,0,-.013,.158,.197,.02)
 box(0x44505b,0,-.102,-.012,.104,.016,.013)
 batch(body)
 let screen=new T.Mesh(new T.PlaneGeometry(.144,.18),new T.MeshBasicMaterial({map:rt.texture,toneMapped:false}))
 body.add(screen);mirrors.push({sign,camSide,rt,body})
}
let mirrorTick=-1000,mirrorIndex=0
function sideViews(t){
 if(!cab.visible||tr.fold22)return

 if(t-mirrorTick<(state.eco?185:[130,87,55,35][state.quality]))return
 let set=mirrorTick<0||!saver31&&!state.eco&&t-mirrorTick>450&&(!state.adapt||load13<25)?mirrors:[mirrors[(mirrorIndex++)%2]]
 mirrorTick=t
 cab.visible=false
 for(let {sign,camSide,rt} of set){
 camSide.position.copy(fleet[state.k].position).add(new V(sign*(car().w*.5+.26),car().h*.69,-car().l*.45).applyAxisAngle(new V(0,1,0),tr.yaw))
 camSide.rotation.order='YXZ';camSide.rotation.set(-(heavy17()?.194:.227)+((state.pitch32??2)-2)*.028-fleet[state.k].rotation.x,tr.yaw+pi+sign*((heavy17()?.168:.14)+(state.mirror+((sign>0?state.right32:state.left32)??2)*3-6)*pi/180),0)
 const skyBg=scene.background;scene.background=scene.fog.color;renderer.setRenderTarget(rt);renderer.render(scene,camSide);scene.background=skyBg
 }
 renderer.setRenderTarget(null);cab.visible=true
}
const interiors=[]
for(let i=0;i<3;i++){
 const pack=new T.Group();cab.add(pack)
 let edge=[0x8497a2,0xb78044,0xb84728][i]
 box(edge,-.18,-.318,-.699,1.54,.02,.024)
 for(let j=0;j<4+i;j++)box(0x0b131c,-.35+j*.034,-.277,-.714,.024,.045,.022)
 for(let j=0;j<6;j++)box(j===i?0xfbd16d:0x42525c,.24+.036*j,-.273,-.714,.027,.042,.022)
 if(i===0){
 for(let a of [-1,1])part(cyl,0x304958,a*.207,-.282,-.717,.084,.035,.084,0,0,pi/2)
 }else if(i===1){
 for(let a of [-1,1])for(let j=0;j<7;j++)box(j%2?0x7a2926:0xc46238,a*(.88+j*.016),.147,-.99,.024,.72,.044)
 for(let j=-7;j<=7;j++)part(rock,j%2?0xffc975:0xab5328,j*.117,.443,-.98,.037,.08,.035)
 }else{
 box(0x273a45,.274,.421,-.96,.36,.094,.04)
 for(let j=0;j<9;j++)box(0x657982,.156+j*.031,.42,-.932,.014,.044,.011)
 }
 batch(pack);interiors.push(pack)
}
const screenTex=instrument.material.map
screenTex.image.width=640;screenTex.image.height=206
instrument.scale.set(1.54,1.82,1);instrument.position.set(0,-.23,-.686)
wheel.position.y=-.405
let dashKey=''
function cluster(t=performance.now()){
 for(let i=0;i<3;i++)interiors[i].visible=i===state.k
 wheel.rotation.z=tr.steer*(heavy17()?3.8:2.9)
 if(clusterDue42(t,tr))instruments12()

}
// Distant horizon. Irregular ridgelines at several depths with sun-facing snow.
const himalaya=new T.Group();scene.add(himalaya)
function ridgeLayer(radius,base,relief,shift,light,shade,snow){
 const N=960
 function vertex(i,j){
 let a=i*2*pi/N,b=a+shift; a+=j*.012*sin(11*b+.14*j)+j*.0025*cos(b*37)
 let peak=.48+.12*sin(b*13)+.095*cos(27*b)+.18*cos(b*7)+.05*sin(b*51)+.032*cos(89*b)+.022*sin(179*b)+.017*sin(113*b+sin(49*b)*4.)
 let f=j/12,r=radius*(1-.28*f-.025*sin(i*.28+j*.41)*f)
 let y=radius*(base+peak*relief-(.59+sin(b*9)*.07)*f+.012*sin(j*2.17+i*.19)*sin(j))
 return [r*sin(a),y,-r*cos(a)]
 }
 for(let i=0;i<N;i++)for(let j=0;j<12;j++){
 const A=vertex(i,j),B=vertex(i+1,j),C=vertex(i,j+1),D=vertex(i+1,j+1)
 let lit=clamp(.5+(A[1]-B[1])/radius*22+.22*cos(i*.54+j*.53),.04,.99)
 color.set(shade).lerp(new T.Color(light),lit)
 if(snow&&A[1]/radius>.153+.021*sin(i*.184)+.017*cos(i*.056)+.041*rand()&&j<2+rand()*2.5)
 color.set(0x8ba9cc).lerp(new T.Color(0xfffcf2),lit)
 for(let v of [A,B,C])point(...v);color.multiplyScalar(.75+.30*rand());for(let v of [C,B,D])point(...v)
 }
 let m=batch(himalaya)
 m.material=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,fog:false})
}
ridgeLayer(830,.079,.34,0,0xb1c4d0,0x587999,true)
ridgeLayer(570,.036,.13,.21,0x719895,0x3e636c,false)
function horizon(){
 himalaya.visible=mode!=='menu'&&!range18.image
 if(!himalaya.visible)return
 let night=sky.material.uniforms.darkness.value
 himalaya.position.copy(camera.position)
 himalaya.rotation.y=tr.s*.000061
 for(let m of himalaya.children){m.visible=state.weather!==2;m.material.color.setRGB(1-.986*night,1-.972*night-.16*sin(night*pi),1-.923*night-.31*sin(night*pi))}
}


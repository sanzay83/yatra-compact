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
 const need=[0,6,12,18][(typeof modeDensity52==="function"?modeDensity52(state,tr,typeof lesson!=="undefined"&&lesson):state.density)]+(r.x>1160&&school28()&&schoolZone28(r.x,-r.s)&&!saver31?4:0)+Math.round(pressure31(r)*(state.eco?2:7)),gap=a=>dist8(a.x,a.z,r.x,-r.s)
 let local=shuttles.filter(a=>a.active&&gap(a)<215).length
 if(local>=need)return
 const near=locate(r.x,-r.s),candidates=[]
 for(let e of local28(r.x,-r.s,3)){
  if(e.i===r.closed)continue
  for(let s=28;s<e.l-22;s+=38){
   const x=e.x+s*e.dx,z=e.z+s*e.dz,d=dist8(x,z,r.x,-r.s)
   if(d<(force?30:135)||d>208)continue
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

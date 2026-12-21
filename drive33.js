// Tyre demand is in m/s², speeds in m/s. A wheel cannot deliver peak
// longitudinal force and peak cornering force at the same time.
function tyre33(r,q,v,drive,braking,coast,dt){
 const dry=(!r.loose11?9.45:r.lock11&&v<6?6.25:5.45)
 const limit=max(1.15,dry*(1-wet()*.29)*(r.flat?.59:1)*r.grip13)
 const standard=state.assist33||lesson
 const wheelbase=q.l*[.58,.56,.6][state.k],load=load26(r)
 const angle=r.steer*[.67,.69,.64][state.k]/(1+.0026*v*v)
 const lat=v*v*Math.tan(angle)/wheelbase
 const effort=abs(lat)/limit
 // Tyre relaxation prevents an instant full sideways force at steering onset.
 const relax=1-Math.exp(-dt*(5+min(21,v*1.42))/(1+.35*load))
 r.side33=(r.side33||0)+(lat-(r.side33||0))*relax
 const use=clamp(abs(r.side33)/limit,0,.89)
 const longLimit=limit*Math.sqrt(1-use*use)
 const heavy=heavy17()
 const pull=drive>0&&!r.rev&&![8,13,23].includes(modelID())?drive*(1-.069*clamp(v/q.top,0,1)**2):drive
 const slowing=braking+coast
 const demand=pull-slowing
 const force=clamp(demand,-longLimit,longLimit)
 const spent=min(.96,abs(force)/limit)
 r.vector33=standard?1:Math.sqrt(1-spent*spent)
 r.gripUse33=Math.hypot(min(effort,1.42),demand/limit)
 r.abs33=braking>0&&!standard&&demand< -longLimit
 const rolling=clamp((v-2)*.14,0,1)*(.012+(heavy?.063:.099)*(v/q.top)**2)
 return standard?drive-slowing:force-rolling
}
function suspension33(r,dt){
 if(lesson||state.assist33){r.pitch=(r.pitch||0)*.92+.08*clamp(r.acc13*.004,-.038,.023);r.roll33=0;return}
 const cargo=load26(r),heavy=heavy17()
 const target=clamp(r.acc13*(heavy?.0061:.0047)*(1+cargo*.18),-.054,.032)
 const hz=(heavy?9.3:12.5)/(1+.17*cargo),damping=.64+.08*mod(2)
 r.pitchSpeed33=(r.pitchSpeed33||0)+dt*((target-(r.pitch||0))*hz*hz-2*hz*damping*(r.pitchSpeed33||0))
 r.pitch=clamp((r.pitch||0)+r.pitchSpeed33*dt,-.071,.051)
 const lean=-clamp((r.side33||0)*(heavy?.0038:.0023)*(1+.45*cargo),-.039,.039)
 r.rollSpeed33=(r.rollSpeed33||0)+dt*((lean-(r.roll33||0))*hz*hz-1.25*hz*(r.rollSpeed33||0))
 r.roll33=clamp((r.roll33||0)+r.rollSpeed33*dt,-.05,.05)
}
function gauge33(r){
 const el=$('grip33'),on=!!(state.meter33&&!walking&&!lesson&&!state.simple&&!photo&&!state.assist33)
 show('grip33',on)
 if(!on)return
 const pct=Math.round(min(1,r.gripUse33||0)*100)
 el.textContent=(r.abs33?'ABS':L('Grip','पकड'))+'  '+pct+'%'
 el.style.setProperty('--grip',pct>92?'#ff7254':pct>72?'#ffbd52':'#5bdfb7')
}
// Retain an open road ahead when possible, especially for long coaches and trucks.
function chooseEdge33(a,id,opts){
 let best=a.e,score=-Infinity
 for(const [,e] of opts){
  const k=e.a===id?1:-1
  const straight=(e.dx*a.e.dx+e.dz*a.e.dz)*k*a.sign
  let cost=rand()*2.25+straight*(a.spec24.l>7?1.28:.81)
  if(e.narrow&&a.spec24.l>7)cost-=2.5
  if(e.l<27&&a.spec24.l>8)cost-=.75
  if(e.rank===a.e.rank)cost+=.32
  for(const b of shuttles)if(a!==b&&b.active&&b.e===e&&b.sign===k&&e.l*(k>0?b.u:1-b.u)<37)cost-=b.speed<2?1.7:.45
  if(cost>score){score=cost;best=e}
 }
 return best
}
function spacing33(a,b,delta){
 const distance=delta-(a.spec24.l+b.spec24.l)*.5
 const reaction=(a.spec24.l>7?1.24:1.07)+.6*wet()
 const v=max(0,b.speed),brake=a.spec24.l>7?3.6:4.5
 const stopping=Math.sqrt(max(0,v*v+2*brake*(distance-2)))
 const follow=v+(distance-2-a.speed*reaction)*.71
 return max(0,min(stopping,follow))
}
function gate33(a,id,dist){
 if(!a.next||dist>46||dist<13.3)return Infinity
 const {edge,sign}=a.next
 if(edge.l<28||paths8[id]?.length<3)return Infinity
 // Do not enter a junction that has no room beyond the crossing.
 for(const b of shuttles){
  if(a===b||!b.active||b.e!==edge||b.sign!==sign||b.speed>2.7||b.path)continue
  const d=edge.l*(sign>0?b.u:1-b.u)
  if(d>0&&d<13+(b.spec24.l+a.spec24.l)*.5+2.1)return max(0,dist-15-a.spec24.l*.5)
 }
 return Infinity
}
function approach33(a,dist,v){
 if(!a.next||dist>=48)return v
 const turn=1-clamp((a.next.edge.dx*a.e.dx+a.next.edge.dz*a.e.dz)*a.sign*a.next.sign,-1,1)
 const safe=(a.spec24.l>7?10:12)/Math.sqrt(1+turn*3.45)
 return min(v,Math.sqrt(safe*safe+max(0,dist-14)*5.42))
}
function arcRate33(a,x,z,id){
 const p=a.path
 const length=max(4,.55*Math.hypot(p.tx-x,p.tz-z)+.45*(Math.hypot(p.cx-x,p.cz-z)+Math.hypot(p.cx-p.tx,p.cz-p.tz)))
 const turn=paths8[id]?.length!==2||a.blink
 const cap=(turn?(a.spec24.l>7?5.35:6.73):11.6)*(1-.17*wet())
 return clamp(min(cap,max(3.95,a.speed+.97))/length,.144,.68)
}
// Reserved crossings remain protected until the walker reaches the far kerb.
// An aborted start leaves the pedestrian on the same side for the next cycle.
const crossingHolds33=new Map()
function protected33(id){
 const end=crossingHolds33.get(id)
 return end!==undefined&&tr.clock<end
}
function crossThreat33(e,x,z,speed,X,Z,yaw,L){
 const dx=x-X,dz=z-Z
 const along=dx*e.dx+dz*e.dz,across=dx*e.dz-dz*e.dx
 if(abs(across)>e.w+1.6||abs(along)>max(12,2.5*abs(speed)+L))return false
 const closing=(sin(yaw)*e.dx+cos(yaw)*e.dz)*speed*Math.sign(along)
 return abs(along)<1.6+.5*L||closing>.15&&abs(along)<.5*L+1.4+closing*2.15
}
function walking33(a,t){
 const e=paths8[a.id][0][1],at=e.a===a.id?11.5:e.l-11.5
 const [X,,Z]=lineSide28(e,at,0),r=tr
 const phase=(r.clock+a.id*3)%28,cycle=Math.floor((r.clock+a.id*3)/28)
 if(a.side33==null)a.side33=(a.id%2?1:-1)
 if(a.begin33!=null&&r.clock>=a.end33){
  a.side33*=-1;a.begin33=null
 }
 if(a.begin33==null&&phase>=24&&phase<26.5&&a.cycle33!==cycle&&e.l>26){
  const hazard=(x,z,v,yaw,L)=>crossThreat33(e,x,z,v,X,Z,yaw,L)
  if(!hazard(r.x,-r.s,r.v,r.yaw,car().l)&&!shuttles.some(b=>b.active&&hazard(b.x,b.z,b.speed,b.m.rotation.y,b.spec24.l))){
   a.cycle33=cycle;a.begin33=r.clock;a.end33=r.clock+clamp(2*(e.w+.67)/(1.61+.11*a.style),4.3,10.3)
   crossingHolds33.set(a.id,a.end33+.28)
  }
 }
 let p=a.begin33==null?0:clamp((r.clock-a.begin33)/(a.end33-a.begin33),0,1)
 const [x,y,z]=lineSide28(e,at,(1-2*p)*a.side33*(e.w+.67),.074)
 a.o.position.set(x,y,z);a.o.rotation.y=e.angle-a.side33*pi/2
 if(a.begin33!=null)stride10(a.o,(r.clock-a.begin33)*9.36)
 else a.o.rotation.y+=.31*sin(.004*t+a.id)
}

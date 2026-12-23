// Tyre demand is in m/s², speeds in m/s. A wheel cannot deliver peak
// longitudinal force and peak cornering force at the same time.
function tyre33(r,q,v,drive,braking,coast,dt){
 const dry=(!r.loose11?9.45:r.lock11&&v<6?6.25:5.45)*(typeof tyreGrip38==='function'?tyreGrip38(r):1)
 const water=typeof roadGripWater45==='function'?roadGripWater45(r.s,r):wet()
 const axle=state.assist33||lesson?1:1-.18*abs((r.front13??.52)-.52)
 const real48=typeof d48active==='function'&&d48active()
 const contact48=real48?clamp(r.brakeGrip48??1,.57,1):1
 const road49=typeof roadGripFactor49==="function"?roadGripFactor49(r):1
 const extra50=typeof tyreFactor50==="function"?tyreFactor50(r,v,water,dt):1
 const limit=max(1.15,extra50*dry*(1-water*.29)*(r.flat?.59:1)*r.grip13*axle*contact48*road49)
 const standard=state.assist33||lesson
 const family=!standard&&typeof vehicleDynamics46==='function'?vehicleDynamics46(modelID()):null
 const wheelbase=q.l*(family?.wheelbase??[.58,.56,.6][state.k]),load=load26(r)
 const angle=r.steer*[.67,.69,.64][state.k]*(family?.steer??1)/(1+.0026*v*v)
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
 const driveCap48=real48?longLimit*clamp(r.traction48??1,.43,1):longLimit
 const demand=pull-slowing
 const force=clamp(demand,-longLimit,driveCap48)
 const spent=min(.96,abs(force)/limit)
 // Longitudinal effort uses grip, while lateral overload progressively opens
 // the turning radius instead of producing impossible sideways acceleration.
 const lateralCap=1/(1+.58*max(0,effort-.86)**1.3)
 r.vector33=standard?1:Math.sqrt(1-spent*spent)*lateralCap
 r.gripUse33=Math.hypot(min(effort,1.42),demand/limit)
 r.abs33=braking>0&&!standard&&demand< -longLimit
 const rolling=clamp((v-2)*.14,0,1)*(.012+(heavy?.063:.099)*(v/q.top)**2)
 return standard?drive-slowing:force-rolling
}
// Modest service-brake tuning: quicker initial bite and better last-metre
// control without raising the tyre/ABS grip ceiling or affecting the handbrake.
function serviceBrake43(r,v,pedal){
 const pressure=clamp(pedal,0,1)
 if(!pressure)return 0
 const available=(typeof brakeMultiplier52==='function'?brakeMultiplier52(state,r,lesson):1)*brakeFactor42(state,modelID(),r)*tyreFactor42(state,modelID(),r)*force17(r)*stopping()*brakeLoad31(r)
 if(lesson||available<=0)return available*pressure
 const heavy=heavy17(),wetRoad=clamp(typeof roadGripWater45==="function"?roadGripWater45(r.s,r):wet(),0,1)
 const intact=clamp((r.air??100)/58,.40,1)
 const health=r.flat?.32:heavy?intact:1
 const gain=health*(1-.38*wetRoad)
 const response=pressure+.105*gain*pressure*(1-pressure)
 const lowSpeed=1-clamp(v/3.5,0,1)
 const extra=(heavy?.052:.062)+lowSpeed*(heavy?.036:.046)
 return available*response*(1+extra*gain)
}
// Closed-form underdamped sprung-body response for consistent 30/60 FPS.
function inertialSpring45(r,key,vel,target,dt,hz,damping,lo,hi){
 const y=(r[key]||0)-target,v=r[vel]||0
 const gamma=hz*damping,omega=hz*Math.sqrt(1-damping*damping)
 const e=Math.exp(-gamma*dt),a=Math.cos(omega*dt),b=Math.sin(omega*dt)
 const B=(v+gamma*y)/omega
 const x=y*a+B*b,next=target+e*x
 r[key]=clamp(next,lo,hi)
 r[vel]=next===r[key]?e*(-gamma*x+omega*(-y*b+B*a)):0
}
function suspension33(r,dt){
 if(lesson||state.assist33){r.pitch=(r.pitch||0)*.92+.08*clamp(r.acc13*.004,-.038,.023);r.roll33=0;return}
 dt=clamp(dt,0,.10)
 const cargo=load26(r),heavy=heavy17(),front=r.front13??.52
 const target=clamp(r.acc13*(heavy?.0061:.0047)*(1+cargo*.18),-.054,.032)
 const family=typeof vehicleDynamics46==='function'?vehicleDynamics46(modelID()):null
 const hz=(heavy?9.3:12.5)*(family?.spring??1)/(1+.17*cargo),damping=clamp(.66+.07*mod(2)+(family?.damping??0),.55,.84)
 inertialSpring45(r,'pitch','pitchSpeed33',target,dt,hz,damping,-.071,.051)
 // Larger high-CG bodies roll farther and more slowly under load, limited
 // to the available tyre lateral effort. Body roll is not an extra force.
 const lean=-clamp((r.side33||0)*(heavy?.0041:.0023)*(1+.45*cargo)*(1+.14*abs(front-.52)),-.039,.039)
 inertialSpring45(r,'roll33','rollSpeed33',lean,dt,hz*.81,damping*.89,-.05,.05)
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
function trafficProfile36(a){
 const {l}=a.spec24,k=a.k??0
 if(l>=10||k===2&&l>=7)return {reaction:1.55,buffer:3.2,brake:3.45,accel:1.55}
 if(l>=7)return {reaction:1.36,buffer:2.7,brake:3.95,accel:1.85}
 if(k===1||l<2.9)return {reaction:.91,buffer:1.5,brake:4.9,accel:2.9}
 return {reaction:1.12,buffer:2.15,brake:4.45,accel:2.42}
}
function spacing33(a,b,delta){
 const p=trafficProfile36(a),rain=wet(),v=max(0,b.speed)
 const distance=delta-(a.spec24.l+b.spec24.l)*.5
 const clear=distance-p.buffer*(1+.16*rain)
 const reaction=p.reaction*(1+.50*rain)
 const brake=p.brake*(1-.29*rain)
 const closing=max(0,a.speed-v)
 const stopping=Math.sqrt(max(0,v*v+2*brake*(clear-closing*.25)))
 const follow=v+(clear-a.speed*reaction)*.70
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
// Legacy road edges omit w; their rendered half-width is 4.7/7.8 m.
function crossingWidth47(e){return Number.isFinite(e?.w)&&e.w>0?e.w:e?.narrow?4.7:7.8}
function crossThreat33(e,x,z,speed,X,Z,yaw,L,y,crossY){
 if(y!=null&&crossY!=null&&abs(y-crossY)>1.35)return false
 const dx=x-X,dz=z-Z
 const along=dx*e.dx+dz*e.dz,across=dx*e.dz-dz*e.dx
 if(abs(across)>crossingWidth47(e)+1.6||abs(along)>max(12,2.5*abs(speed)+L))return false
 // Positive speed moves toward local -Z (and negative speed reverses).
 const closing=(sin(yaw)*e.dx+cos(yaw)*e.dz)*speed*Math.sign(along)
 return abs(along)<1.6+.5*L||closing>.15&&abs(along)<.5*L+1.4+closing*2.15
}
function crossingHazard36(e,X,Y,Z){
 const r=tr
 return crossThreat33(e,r.x,-r.s,r.v,X,Z,r.yaw,car().l,rideY28(r.x,-r.s,r.yaw),Y)||
  shuttles.some(b=>b.active&&crossThreat33(e,b.x,b.z,b.speed,X,Z,b.m.rotation.y,b.spec24.l,b.m.position.y,Y))
}
function walking33(a,t){
 const link=paths8[a.id]?.find(([,e])=>!e.deck29&&e.l>26)
 if(!link)return
 const e=link[1],at=e.a===a.id?11.5:e.l-11.5
 const [X,Y,Z]=lineSide28(e,at,0),r=tr
 const phase=(r.clock+a.id*3)%28,cycle=Math.floor((r.clock+a.id*3)/28)
 if(a.trip36!==r){
  a.trip36=r;a.side33=(a.id%2?1:-1);a.begin33=null;a.cycle33=null
 }
 if(a.begin33!=null&&r.clock>=a.end33){a.side33*=-1;a.begin33=null}
 // Only start during the all-red pedestrian window and with a clear approach.
 if(a.begin33==null&&phase>=24.18&&phase<26.85&&a.cycle33!==cycle&&!crossingHazard36(e,X,Y,Z)){
  a.cycle33=cycle;a.begin33=r.clock;a.end33=r.clock+clamp(2*(crossingWidth47(e)+.67)/(1.53+.11*a.style),4.3,11.5)
  crossingHolds33.set(a.id,max(crossingHolds33.get(a.id)||0,a.end33+.36))
 }
 const p=a.begin33==null?0:clamp((r.clock-a.begin33)/(a.end33-a.begin33),0,1)
 const [x,y,z]=lineSide28(e,at,(1-2*p)*a.side33*(crossingWidth47(e)+.67),.074)
 a.o.position.set(x,y,z);a.o.rotation.y=e.angle-a.side33*pi/2
 if(a.begin33!=null)stride10(a.o,(r.clock-a.begin33)*9.36)
 else {stride10(a.o,0);a.o.rotation.y+=.26*sin(.004*t+a.id)}
}

// Four contact patches. Transfer the axle load gradually over crests and potholes.
function suspension31(r,q,v,dt){
 const cargo=load26(r),t=r.wheelDist,rough=r.loose11||!isWorld()&&dirt(r.s)
 const h=(s,z)=>{
  const p=t+z
  let a=(rough?.041:.0061)*(sin(p*1.43+s*.41)+.66*sin(p*3.32+s))
  if(isWorld()&&r.x>1160){
   const x=r.x+s*q.w*.39*cos(r.yaw)-z*sin(r.yaw),Z=-r.s-s*q.w*.39*sin(r.yaw)-z*cos(r.yaw)
   return a*min(1,v*.23)+rideY28(x,Z,r.yaw)-rideY28(r.x,-r.s,r.yaw)
  }
  return a*min(1,v*.23)
 }
 const l=q.l*.3,A=h(-1,l),B=h(1,l),C=h(-1,-l),D=h(1,-l)
 const k=1-Math.exp(-dt*(heavy17()?6.3:9.5)/(1+cargo))
 const lean=clamp((A+C-B-D)*.174+r.steer*v*v*(cargo+.12)*.00032,-.058,.058)
 r.lean31=(r.lean31||0)*(1-k)+lean*k
 const delta=clamp(.25*(A+B+C+D),-.088,.078)
 r.spring31=(r.spring31||0)*(1-k)+delta*k
 r.sag31=clamp((r.sag31||0)*(1-k)+cargo*k*(heavy17()?.114:.069),0,.085)
 if(r.loaded&&!lesson)comfort31(r,dt,v)
 return r.spring31-r.sag31
}
function brakeLoad31(r){return clamp((1-.32*load26(r))*(1-.28*(r.aqua13||0)),.59,1)}
function pressure31(r){
 if(!r||!(typeof modeDensity52==="function"?modeDensity52(state,r,typeof lesson!=="undefined"&&lesson):state.density))return 0
 const phase=phaseSchedule39(scheduleHour39(r))
 let demand=phase.name==='Peak'?1:phase.name==='Night'?.12:phase.name==='Quiet'?.24:.34
 if(r.x>1160&&[7,15,17,18,20,27].some(i=>{let l=lots[first27+i];return (l.x-r.x)**2+(l.z+r.s)**2<180**2}))demand+=.21
 return min(1.17,demand)
}
function pass31(a,front,dist){
 if(!front||a.yield11||a.wait>0||a.path||a.pass||a.park10||a.fuel15||a.block11)return false
 const e=a.e,b=front.b,dv=a.v*1.15-b.speed
 if(e.w<7.5||e.deck29||e.bridge||e.ridge||dv<2.6||front.delta<11||b.pass||b.blink||b.wait>0||wet()>.45||state.weather===2)return false
 const need=a.v*(1.65+(front.delta+(a.spec24.l+b.spec24.l)*.5+3)/dv)+20
 if(dist<need||dist<64||signals9.includes(a.sign===1?e.b:e.a)&&dist<90)return false
 const safe=(x,z,speed)=>{
  const d=((x-a.x)*e.dx+(z-a.z)*e.dz)*a.sign,lat=((x-a.x)*e.dz-(z-a.z)*e.dx)*a.sign
  return d< -max(14,speed*2)||d>need||lat> -1.25||lat< -6.08
 }
 if(!safe(tr.x,-tr.s,abs(tr.v)))return false
 return !shuttles.some(v=>v!==a&&v!==b&&v.active&&v.e===e&&v.sign===a.sign&&!safe(v.x,v.z,v.speed))
}
function returnClear31(a){
 const e=a.e
 const clear=(x,z,l,speed)=>{
  const d=((x-a.x)*e.dx+(z-a.z)*e.dz)*a.sign,lat=((x-a.x)*e.dz-(z-a.z)*e.dx)*a.sign
  return lat<1.41||lat>6.65||abs(d)>(l+a.spec24.l)*.5+3+max(0,speed-a.speed)
 }
 return clear(tr.x,-tr.s,car().l,abs(tr.v))&&!shuttles.some(b=>a!==b&&b.active&&b.e===e&&b.sign===a.sign&&!clear(b.x,b.z,b.spec24.l,b.speed))
}
// A lower, broader pool of light fills the shoulder below the main headlight cone.
let fill31=null
function sky31(t,m){
 const home=mode==='menu'
 if(home){if(fill31)fill31.intensity=0;return}
 if(!saver31&&!state.eco&&state.quality>=2){
  if(!fill31){fill31=new T.SpotLight(0xffdda7,0,31,.67,.86,1.5);scene.add(fill31,fill31.target)}
  fill31.angle=.67;fill31.penumbra=.86;fill31.distance=31;
  fill31.intensity=head.intensity>0?(wet()>.6?95:136):0
  if(typeof nightOptics53==="function"&&nightOptics53(m,tr)){}
  else if(fill31.intensity){
   fill31.position.copy(head.position)
   const angle=tr.yaw+tr.steer*.24+.075
   fill31.target.position.copy(fill31.position).add(new V(-sin(angle)*9,-1.72+9*(isWorld()?grade8():roadGrade(tr.s)),-cos(angle)*9))
  }
 }else if(fill31)fill31.intensity=0
 if(wet()>.3||state.weather===2){
  const gust=.5+.5*sin(tr.clock*.108+tr.x*.003+tr.s*.004)
  scene.fog.density*=1+gust*(state.weather===4?.47:.24)
 }
 if(autoSchedule39(tr)){
  const a=(scheduleHour39(tr)-12)*pi/12
  sun.position.copy(m.position).add(new V(sin(a)*77,max(9,cos(a)*79),-41))
  sun.target.position.copy(m.position);sun.target.updateMatrixWorld()
 }
}
function glass31(c,t,a){
 const storm=state.weather===4
 if(state.eco||!a)return
 c.save()
 const edge=c.createLinearGradient(0,0,0,387)
 edge.addColorStop(0,'rgba(197,213,223,.19)');edge.addColorStop(.32,'rgba(198,210,223,0)');edge.addColorStop(1,'rgba(188,211,216,.09)')
 c.fillStyle=edge;c.fillRect(0,0,995,387)
 const run=storm?41:15
 for(let j=0;j<run;j++){
  const z=(j*37.93+t*(.037+.0017*j))%473,x=j%2?12+(j*77)%143:866+(j*57)%125
  const d=3+j%4
  c.strokeStyle='rgba(94,123,143,.29)';c.lineWidth=d*.86;c.beginPath();c.moveTo(x,z)
  c.bezierCurveTo(x+7,z-19,x-4,z-38,x+8,z-53);c.stroke()
  c.strokeStyle='rgba(246,253,255,.48)';c.lineWidth=.97;c.stroke()
  c.fillStyle='rgba(30,57,69,.25)';c.beginPath();c.ellipse(x,z,d*.66,d,.18,0,2*pi);c.fill()
  c.fillStyle='rgba(249,251,246,.81)';c.fillRect(x-1,z-2,1.83,1.44)
 }
 c.restore()
}

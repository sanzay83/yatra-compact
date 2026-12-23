// Filter steering but preserve the sign of the raw landscape input and full lock at low speed.
function progressive19(value,speed){
 const amount=abs(value),fraction=clamp((speed-3)/21,0,1)
 const bias=state.gyro&&!turn&&!padTurn?.43:.21
 return value*(1-bias*(1-amount))*(1-.25*fraction*fraction)
}
function descent19(r,grade,gas,spd,dt){
 const slope=grade*(r.rev?-1:1),down=max(0,-slope)
 const braking=keys.brake||padBrake
 // Engine braking is tied to gear and coupling. Retarder use takes heat out of the service brakes.
 const ratio=clamp(1.34-((state.gears?r.gear:1+Math.floor(spd/4.6))-1)*.165,.44,1.34)
 const available=r.engine&&!keys.clutch&&(!state.gears||r.gear)&&!gas&&!r.rev
 const demand=available?clamp((down-.018)*11.2,0,1)*ratio*clamp((spd-1.6)*.28,0,1):0
 const assist=retarder?1.47:state.gears?.52:.83
 r.down19=demand*assist*r.bite13*(r.loaded?.83:1)
 if(braking&&!r.fade17)r.heat11+=dt*spd*(down*(r.loaded?8.8:6.3)-r.down19*.51)
 if(down>.05&&spd>9&&r.heat11>325&&!retarder&&r.clock>(r.warn19||0)){
  r.warn19=r.clock+18;notice(L('Descent · Cab → Engine brake','ओरालो · इन्जिन ब्रेक'))
 }
 return r.down19
}
const horns19=[[386,482],[246,311],[195,246],[212,268],[220,293],[173,219],[402,504],[238,318],[526,658],[312,390],[363,450],[435,526]]
function airHorn19(){
 if(!state.audio||!ctx)return
 const [f,g]=typeof hornProfile48==='function'?hornProfile48(modelID()):horns19[modelID()%horns19.length],brass=heavy17()&&![8,13,23].includes(modelID())
 const at=ctx.currentTime,stop=at+(brass?.876:.566)
 for(let [j,pitch] of [f,g,f*2.006,g*1.998].entries()){
  const bell=ctx.createOscillator(),amp=ctx.createGain()
  bell.type=j<2&&brass?'sawtooth':'triangle'
  bell.frequency.setValueAtTime(pitch*.931,at);bell.frequency.exponentialRampToValueAtTime(pitch,at+.041)
  bell.frequency.linearRampToValueAtTime(pitch*.985,stop)
  let gain19=j<2?.084:.036
  amp.gain.setValueAtTime(0,at);amp.gain.linearRampToValueAtTime(gain19,at+.026)
  amp.gain.setValueAtTime(gain19*.86,stop-.12);amp.gain.exponentialRampToValueAtTime(.0001,stop)
  bell.connect(amp);amp.connect(ctx.destination);bell.start(at);bell.stop(stop+.02)
 }
 if(brass)noise17(.185,.053,1600)
}
let motor19=null
function cylinders19(throttle){
 if(!ctx||!gain)return
 if(!motor19){
  const crank=ctx.createOscillator(),filter=ctx.createBiquadFilter(),level=ctx.createGain()
  const wave=ctx.createPeriodicWave(new Float32Array(9),new Float32Array([0,.64,.3,.4,.17,.131,.16,.076,.051]))
  crank.setPeriodicWave(wave);filter.type='lowpass';filter.Q.value=.85
  crank.connect(filter);filter.connect(level);level.connect(gain);crank.start()
  motor19={crank,filter,level,last:0}
 }
 const p=motor19,t=ctx.currentTime
 if(t-p.last<.035)return
 p.last=t
 let firing=[4,6,6,4,6,6,4,6,0,6,4,4,3,0,4,6,4,4,6,6,4,4,6,0][modelID()]
 const rate=clamp(rpm10(),625,3750)*firing/120
 const work=(throttle?.43:.096)+(tr.loaded&&throttle?.125:0)
 motor31(p,t,rate,work);sample32(throttle)
 p.crank.frequency.setTargetAtTime(max(1,rate*(1+.006*sin(t*37))),t,.072)
 p.level.gain.setTargetAtTime(firing?work:0,t,.055)
 p.filter.frequency.setTargetAtTime((cam===1&&!windowDown?345:552)+work*851,t,.086)
}
function cabinShake19(t){
 if(cam!==1||walking||photo||tr.rev||!state.vibration)return
 let pulse=tr.engine&&![8,13,23].includes(modelID())?(sin(t*.0001047*rpm10())+.29*sin(t*.0002094*rpm10()))*(heavy17()?.00123:.00074):0
 const road=abs(tr.v)*.000034*sin(tr.wheelDist*4.9)
 camera.rotation.x+=pulse+road+clamp(tr.bounceSpeed*.014,-.007,.007)
 camera.rotation.z+=.35*road+.00049*tr.steer*abs(tr.v)
}
function queue19(){
 // A new busy shift starts with short queues on the two Kathmandu approaches.
 if((typeof modeDensity52==="function"?modeDensity52(state,tr,typeof lesson!=="undefined"&&lesson):state.density)!==3)return
 for(let j=0;j<8;j++){
  const e=roads[j<4?21:31],u=(j<4?28:34)+(j%4)*17.2
  const a=shuttles[11+j]
  let [x,y,z]=coords15(e,u,-3.45)
  if(e.i===tr.closed||dist8(x,z,tr.x,-tr.s)<24||shuttles.some(b=>b!==a&&b.active&&dist8(b.x,b.z,x,z)<14))continue
  a.e=e;a.sign=-1;a.u=u/e.l;a.speed=0;a.wait=(j%4)*.72+.15;position8(a)
 }
}
function lanes19(a,e,id,remaining,V){
 a.edge19=0
 if(e.narrow){
  let tight=Infinity
  for(let b of shuttles)if(b.active&&a!==b&&b.e===e&&b.sign!==a.sign){
   let gap=(b.u-a.u)*e.l*a.sign
   if(gap> -9)tight=min(tight,gap)
  }
  const gap=((tr.x-a.x)*e.dx+(-tr.s-a.z)*e.dz)*a.sign
  const across=abs((tr.x-a.x)*e.dz-(-tr.s-a.z)*e.dx)
  if(gap> -10&&across<6.6&&a.sign*(sin(tr.yaw)*e.dx+cos(tr.yaw)*e.dz)>.47)tight=min(tight,gap)
  if(tight<48){
   a.edge19=-.72*clamp((48-tight)/23,0,1)
   V=min(V,3.25+max(0,tight)*.054)
   if(tight===gap&&across<3.03&&gap>0&&gap<16)V=min(V,max(0,gap-10))
  }
 }
 if(rush9()&&remaining<94&&signals9.includes(id))V=min(V,5.4+remaining*.028)
 return V
}
function legalPass19(a,b,remaining,i){
 if(i===0)return true
 const relative=a.v*1.16-max(b.speed,1)
 if(relative<2||a.e.ridge||a.e.narrow||state.weather===2||wet()>.41||a.e.mud)return false
 const time=clamp(1.45+27/relative,4,11),need=18+time*a.v
 if(remaining<need)return false
 for(let other of shuttles){
  if(other===a||other===b||!other.active||other.e!==a.e)continue
  const d=(other.u-a.u)*a.sign*a.e.l
  if(other.sign!==a.sign&&d>0&&d<need+time*other.speed)return false
  if(other.sign===a.sign&&(other.pass&&d> -23&&d<need||d>0&&d<need*.64))return false
 }
 const other=((tr.x-a.x)*a.e.dx+(-tr.s-a.z)*a.e.dz)*a.sign
 return other<0||other>need+abs(tr.v)*time||abs((tr.x-a.x)*a.e.dz-(-tr.s-a.z)*a.e.dx)>8
}
function danger19(r,road){
 if(r.closed<0)return
 let e=roads[r.closed],p=coords15(e,e.l*.5),d=dist8(r.x,-r.s,p[0],p[2])
 if(r.event15==='Landslide'&&d<145&&r.clock>(r.rockWarning19||0)){
  notice(L('Landslide · GPS rerouted','पहिरो · अर्को बाटो'));r.rockWarning19=r.clock+23
  noise17(.76,.18,128)
 }
 if(road.e===e&&road.d<8.26&&abs(road.s-e.l/2)<12){
  const angle=-sin(r.yaw)*e.dx-cos(r.yaw)*e.dz
  if((road.s-e.l/2)*angle*r.v<0){r.v=0;cruise=false}
 }
}
function landslip19(){
 const g=group16(town8)
 for(let j=0;j<12;j++){
  part(rock,0x6b6052,0,0,0,.4+noise18(j,2)*1.2,.85,.71)
  batch(g)
 }
 district19.slide=g
}
function stones19(t){
 const r=tr,g=district19.slide
 g.visible=r.closed>=0&&r.event15==='Landslide'
 if(!g.visible)return
 const e=roads[r.closed]
 g.position.set(...coords15(e,e.l/2));g.rotation.y=e.angle
 for(let [j,o] of g.children.entries()){
  let u=(j*.739+t*.000146)%1
  o.position.set(8-13*min(1,u*1.59),.27+max(0,6-30*u*u)+abs(sin(u*23))*max(0,2-2.8*u),-2+4*sin(j*873))
  o.rotation.z=min(.731,u)*7.2
 }
}

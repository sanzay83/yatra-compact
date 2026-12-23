// Per-mode optional tuning and signed manual uphill motion. Existing career
// profile defaults, steering, routes, collision and lesson logic are retained.
const clamp52d=(v,a,b)=>Math.max(a,Math.min(b,v))
function modeKey52(s,r,training=false){return training?'school':r?.free||(!r&&s.free)?'free':'career'}
function modePrefs52(s,key){
 const p=s.mode52?.[key]||{}
 return {difficulty:[0,1,2].includes(p.difficulty)?p.difficulty:0,traffic:[0,1,2,3,4].includes(p.traffic)?p.traffic:0}
}
function modeDensity52(s,r,training=false){
 if(training)return s.density;
 const n=modePrefs52(s,modeKey52(s,r)).traffic
 return n?n-1:s.density
}
function driveMultiplier52(s,r,training=false){
 if(training||s.assist33)return 1;
 return [1,1.065,.97][modePrefs52(s,modeKey52(s,r)).difficulty]
}
function brakeMultiplier52(s,r,training=false){
 if(training||s.assist33)return 1;
 return [1,1.06,.985][modePrefs52(s,modeKey52(s,r)).difficulty]
}
function driveModes52(){
 const rows=[]
 for(const [key,label] of [['career','Paid work'],['free','Free drive']]){
  const p=modePrefs52(state,key);
  rows.push([label+' difficulty · '+['Profile default','Relaxed','Demanding'][p.difficulty],"cycleMode52('"+key+"','difficulty')"]);
  rows.push([label+' traffic · '+['Profile default','Empty','Light','Normal','Busy'][p.traffic],"cycleMode52('"+key+"','traffic')"])
 }
 rows.push(['Back','expansionMenu48()']);
 grid('Mode-specific driving','Separate overrides for paid work and free drive. Profile default keeps ordinary settings; the academy retains its original lessons.',rows)
}
function cycleMode52(key,field){
 if(!['career','free'].includes(key)||!['difficulty','traffic'].includes(field))return;
 if(!state.mode52||typeof state.mode52!=='object'||Array.isArray(state.mode52))state.mode52={};const p=modePrefs52(state,key);p[field]=(p[field]+1)%(field==='traffic'?5:3);state.mode52[key]=p;save();driveModes52()
}
// Signed longitudinal integration only during slow uphill manual rollback.
// Opposing force never pushes a stationary vehicle forward via the brake.
function rollbackStep52({v,dt,grade,drive,brake,load,hold,hand,throttle}){
 dt=clamp52d(dt,0,.1);const gravity=clamp52d(grade,-.35,.35)*(7+1.5*clamp52d(load,0,2))
 const traction=Math.max(0,Number.isFinite(drive)?drive:0),stop=Math.max(0,brake||0)
 if(v<0){
  const opposing=(hand?7:stop)+(hold?3:0)+traction+.055;
  return clamp52d(v+dt*(opposing-gravity),-2.2,0)
 }
 if(hand||hold||stop>0)return Math.max(0,v-dt*(gravity+stop+(hand?7:0)))
 const net=traction-gravity
 return clamp52d(v+dt*(net<0?net:Math.max(0,net)), -2.2, 2.2)
}
function hillMotion52(r,dt,u,grade,accel,brake,spd,th){
 if(lesson||state.assist33||state.gears!==2||r.rev||!Number.isFinite(grade)||!Number.isFinite(r.v))return u
 // Continue existing signed rolling motion even if road grade changes.
 if(r.v>=0&&(grade<.032||r.v>.25))return u
 const hold=!!(state.hill&&r.hold>0&&Math.abs(r.v)<.55)
 if(r.v>=0&&!hold&&!r.hand&&!brake&&accel>=grade*(7+1.5*load26(r))&&u>=0)return u
 const candidate=rollbackStep52({v:r.v,dt,grade,drive:th&&r.engine?accel:0,brake,load:load26(r),hold,hand:!!r.hand,throttle:th})
 // Existing constraints remain authoritative for positive motion.
 return candidate>0?Math.min(candidate,Math.max(0,u)):candidate
}
// Cab-mounted projected three-dimensional pedal and gear shapes. They're
// attached to the cockpit panel rather than the route world; no collision geometry.
let cabControls52=null,lastCab52=0,pedalPivot52=[],lever52=null;
function controlPose52(old,target,dt){return old+(target-old)*(1-Math.exp(-Math.max(0,Math.min(.12,dt))*16))}
function cabinControlsFrame52(t){
 if(typeof cab==='undefined'||!cab.visible||mode!=='drive'||cam!==1||walking||photo){if(cabControls52)cabControls52.visible=false;return}
 if(!cabControls52){
  cabControls52=new T.Group();panel21.add(cabControls52)
  const material=(c)=>new T.MeshBasicMaterial({color:c});
  const mesh=(g,c,p)=>{const o=new T.Mesh(g,material(c));p.add(o);return o}
  const base=mesh(new T.BoxGeometry(.56,.245,.025),0x222a2d,cabControls52);base.position.set(0,-.02,-.005)
  for(let i=0;i<3;i++){
   const p=new T.Group();cabControls52.add(p);p.position.set(-.18+i*.12,.067,.025);
   const shaft=mesh(new T.BoxGeometry(.028,.136,.018),0x80898b,p);shaft.position.y=-.065
   const pedal=mesh(new T.BoxGeometry(.084,.09,.033),i===2?0x3c4649:0x596269,p);pedal.position.y=-.13
   for(let j=0;j<3;j++){const tread=mesh(new T.BoxGeometry(.07,.008,.008),0x171c1d,p);tread.position.set(0,-.16+j*.026,.019)}
   pedalPivot52.push(p)
  }
  lever52=new T.Group();cabControls52.add(lever52);lever52.position.set(.205,-.06,.026)
  const boot=mesh(new T.BoxGeometry(.095,.05,.033),0x141a1d,lever52);boot.position.y=-.008
  const shaft=mesh(new T.CylinderGeometry(.013,.018,.14,8),0x91999b,lever52);shaft.position.y=.064
  const knob=mesh(new T.SphereGeometry(.038,10,6),0x343b40,lever52);knob.position.y=.145
 }
 cabControls52.visible=true;
 const dt=lastCab52?clamp52d((t-lastCab52)*.001,.001,.09):.016;lastCab52=t
 // Right-hand-drive instrument cluster, cab inset at the lower left to leave steering-wheel visibility.
 const d=.67;cabControls52.position.set(-camera.aspect*.72*d,-.83*d,-d);cabControls52.scale.setScalar(d*.78)
 const v=[keys.clutch&&state.gears===2?1:0,keys.brake?pedals9.brake:padBrake?padLevel9[1]:0,keys.gas?pedals9.gas:padGas?padLevel9[0]:cruise?1:0]
 for(let i=0;i<3;i++)pedalPivot52[i].rotation.x=controlPose52(pedalPivot52[i].rotation.x,-.64*clamp52d(v[i]||0,0,1),dt)
 const gear=tr.rev?-1:state.gears?(tr.gear||0):tr.autoGear48||1
 const lr=gear<0?.35:gear===0?0:gear<3?-.32:gear<5?0:.32
 const fore=gear===0?0:gear<0?.33:gear%2?-.24:.24
 lever52.rotation.z=controlPose52(lever52.rotation.z,lr,dt);lever52.rotation.x=controlPose52(lever52.rotation.x,fore,dt);
}

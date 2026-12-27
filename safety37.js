// Road-user contact checks: non-graphic, same physical footprint on every camera.
let roadUsers37=[],roadTrip37=null,latched37=new Set(),samples36=new Map()
function moveAnimal36(a,o,dog,clock){
 if(!Number.isFinite(a.x)||!Number.isFinite(a.z))return
 let m=a.roam36
 if(!m||m.trip!==tr||clock<m.clock){
  const near=nearest28(a.x,a.z,0),e=near.e
  const side=Math.sign((a.x-near.u)*e.dz-(a.z-near.v)*e.dx)||1
  const cross=(a.x-near.u)*e.dz-(a.z-near.v)*e.dx
  m=a.roam36={trip:tr,clock,x:a.x,z:a.z,e,at:near.s,side,cross,phase:(Math.abs(a.x*13.1+a.z*7.3)%60)/10,distance:0}
 }
 const dt=clamp(clock-m.clock,0,.12),e=m.e
 m.clock=clock
 const r=tr,nearPlayer=Math.hypot(r.x-m.x,-r.s-m.z)
 const level=ground8(m.x,m.z)
 const range=(dog?15:19)+Math.min(12,abs(r.v)*.48);
 const danger=(nearPlayer<range&&abs(rideY28(r.x,-r.s,r.yaw)-level)<1.35&&(abs(r.v)>1.15||r.horn26>clock))||
  (typeof shuttles!=='undefined'&&shuttles.some(b=>b.active&&b.speed>2.3&&Math.hypot(b.x-m.x,b.z-m.z)<(dog?9:12)&&Math.abs(b.m.position.y-level)<1.35))
 // Local tangent keeps roaming parallel to the roadside. When a vehicle approaches
 // at this level the animal pauses and moves toward its own shoulder, never across it.
 if(danger)m.retreat=clock+(dog?2.3:3.6)
 const retreat=clock<(m.retreat||0)
 if(!retreat)m.phase+=dt*(dog?.65:.37)
 const pat=m.phase%(2*pi)
 const bend=sin(pat)*(dog?2.9:1.7),clearance=(Number.isFinite(e.w)&&e.w>0?e.w:e.narrow?4.7:7.8)+(dog?.88:1.35)
 const sideOffset=m.side*max(abs(m.cross),clearance)+(retreat?m.side*(dog?1.35:1.8):0)
 const station=clamp(m.at+bend,0,e.l)
 const targetX=e.x+e.dx*station+e.dz*sideOffset,targetZ=e.z+e.dz*station-e.dx*sideOffset
 const dx=targetX-m.x,dz=targetZ-m.z,gap=Math.hypot(dx,dz)
 const moving=retreat||cos(pat)>.03||cos(pat)<-.56
 const step=min(gap,dt*(moving?(dog?(retreat?2.55:1.30):retreat?1.30:.77):0))
 if(step>.0005){
  m.x+=dx/gap*step;m.z+=dz/gap*step;m.distance+=step
  const angle=Math.atan2(dx,dz)-o.rotation.y
  o.rotation.y+=clamp(Math.atan2(sin(angle),cos(angle)),-dt*4.7,dt*4.7)
 }
 o.position.set(m.x,ground8(m.x,m.z)+.016,m.z)
 const stride=step>.0005?sin(m.distance*(dog?7.6:4.7))*(dog?.35:.26):0
 if(o.children[1]){
  const head=o.children[1],lower=retreat?.05:step>.001?.23+.095*sin(m.distance*5):.84+.19*sin(clock*1.7+m.phase)
  head.rotation.x+=clamp(lower-head.rotation.x,-dt*1.64,dt*1.64)
  head.rotation.y=retreat?-.42*m.side:.17*sin(clock*1.58+m.phase)
 }
 for(let j=2;j<=5;j++)if(o.children[j])o.children[j].rotation.x=stride*(j===2||j===5?1:-1)
 if(o.children[6])o.children[6].rotation.z=sin(clock*(dog?5:2))*(dog?.58:.23)
}

function sweptBox37(a,b,x,z,yaw,halfW,halfL,radius){
 // Invalid actor transforms are not a physical contact. Never let NaN pass slab intervals.
 if(![a?.x,a?.z,b?.x,b?.z,x,z,yaw,halfW,halfL,radius].every(Number.isFinite)||halfW<=0||halfL<=0||radius<0)return false;
 const c=Math.cos(yaw),s=Math.sin(yaw);
 const local=(p)=>[(x-p.x)*c-(z-p.z)*s,(x-p.x)*s+(z-p.z)*c];
 const u=local(a),v=local(b),w=halfW+radius,l=halfL+radius;
 const inside=p=>Math.abs(p[0])<=w&&Math.abs(p[1])<=l;
 const gap=p=>Math.max(Math.abs(p[0])/w,Math.abs(p[1])/l)
 // An already touching vehicle may reverse safely away.
 if(inside(u)&&gap(v)>gap(u)+1e-5)return false;
 let enter=0,exit=1
 for(let i=0;i<2;i++){
  const cap=i?l:w,d=v[i]-u[i]
  if(Math.abs(d)<1e-8){if(Math.abs(u[i])>cap)return false;continue}
  const t0=(-cap-u[i])/d,t1=(cap-u[i])/d
  enter=Math.max(enter,Math.min(t0,t1));exit=Math.min(exit,Math.max(t0,t1))
  if(enter>exit)return false
 }
 return true
}
function captureRoadUsers37(){
 if(mode!=='drive'||lesson||!tr){roadUsers37=[];samples36.clear();return}
 if(roadTrip37!==tr){roadTrip37=tr;latched37.clear();samples36.clear();if(typeof actorReaction39!=='undefined')actorReaction39.clear()}
 const seen=new Set(),list=[],v=new V(),nextSamples=new Map()
 const add=(o,kind,rad,key=o,offset=null)=>{
  if(!o||!o.visible||seen.has(key))return
  // Only actors actually visible in an active scene group are collidable.
  for(let p=o.parent;p;p=p.parent)if(!p.visible)return
  if(!offset&&typeof updateActorReaction39==='function')updateActorReaction39(o,key,tr.clock)
  if(offset){v.set(...offset);o.localToWorld(v)}else o.getWorldPosition(v)
  if(![v.x,v.y,v.z,rad].every(Number.isFinite)||rad<0||Math.hypot(v.x-tr.x,v.z+tr.s)>45)return
  const prev=samples36.get(key),dt=tr.clock-(prev?.t??tr.clock)
  const tuning=dt>.001&&dt<.32&&Math.hypot(v.x-prev.x,v.z-prev.z)<dt*4.2
  const ux=tuning?(v.x-prev.x)/dt:0,uz=tuning?(v.z-prev.z)/dt:0
  const item=dt<=.001&&prev?{ux:prev.ux,uz:prev.uz}:{ux,uz}
  nextSamples.set(key,{...item,t:tr.clock,x:v.x,z:v.z})
  seen.add(key);list.push({key,kind,rad,x:v.x,y:v.y,z:v.z,object39:offset?null:o,canMove39:!offset,...item})
 }
 if(isWorld()){
  if(typeof locals61!=='undefined')for(const a of locals61.values())add(a.o,a.animal?'animal':'pedestrian',a.radius)
  for(const a of people19)add(a.m,'pedestrian',.35)
  for(const a of animals19){
   if(a.m.visible)moveAnimal36(a,a.m,a.dog,tr.clock)
   add(a.m,'animal',a.dog?.36:.78)
  }
  if(typeof goat10!=='undefined')add(goat10,'animal',.51)
  for(const a of walk9){add(a.p,'pedestrian',.35);if(a.companion45){if(!a.p.visible)a.companion45.visible=false;add(a.companion45,'pedestrian',.35)}}
  for(const a of bay15)add(a.p,'pedestrian',.35)
  for(const a of queues15)add(a,'pedestrian',.35)
  if(typeof passenger9!=='undefined')add(passenger9,'pedestrian',.35)
  if(typeof guard10!=='undefined')add(guard10,'pedestrian',.35)
  for(const c of active28.values()){
   if(!c.g.visible||Math.hypot(c.i*200+100-tr.x,c.j*200+100+tr.s)>210)continue;
   for(const a of c.people)if(a.style<8){add(a.o,a.style<6?'pedestrian':'animal',a.style<6?.35:a.style===6?.36:.78);if(a.companion45){if(!a.o.visible)a.companion45.visible=false;add(a.companion45,'pedestrian',.35)}}
  }
 }else{
  for(const a of walkers)add(a.g,'pedestrian',.35)
  add(pedestrian,'pedestrian',.35)
  if(typeof conductor!=='undefined')add(conductor,'pedestrian',.35)
  if(people.visible)for(const a of people.children)add(a,'pedestrian',.35)
  if(herd.visible)for(let i=0;i<3;i++)add(herd,'animal',.78,'herd'+i,[0,0,i*2.5])
 }
 roadUsers37=list;samples36=nextSamples
 // Reset contact latch only after the actor is separated far from the vehicle.
 for(const key of latched37){const a=list.find(v=>v.key===key);if(!a||Math.hypot(a.x-tr.x,a.z+tr.s)>car().l*.5+a.rad+3)latched37.delete(key)}
}
function roadUserResult37(r,kind,speed){
 const fine=globalThis.yatraBasic63?0:kind==='pedestrian'?2500:900
 const already=Math.max(0,Number(r.damage)||0)
 r.damage=Math.min(100,already+Math.max(1,Math.min(18,Math.round(speed*(kind==='pedestrian'?.56:.9)))))
 r.fines=(r.fines||0)+fine
 if(r.free)state.cash=Math.max(0,(state.cash||0)-fine)
 if(!globalThis.yatraBasic63)state.rep=Math.max(0,(state.rep??75)-(kind==='pedestrian'?5:2))
 r.safetyContacts37=(r.safetyContacts37||0)+1
 r.contact32=kind==='pedestrian'?'Pedestrian contact':'Animal contact'
 r.comfort=Math.max(0,(r.comfort??100)-8)
 reportHit32(r)
 if(typeof roadUserImpact38==='function')roadUserImpact38(r,kind,speed,already)
}
function roadSafety37(r,q,prev,speed){
 if(lesson||roadTrip37!==r||!roadUsers37.length)return false
 const curr={x:r.x,z:-r.s}
 // A stationary vehicle is not fined when someone walks nearby.
 const motion=Math.hypot(curr.x-prev.x,curr.z-prev.z)
 if(motion<.001||motion>40||speed<.04)return false
 const y=isWorld()?rideY28(r.x,-r.s,r.yaw):height(r.s)
 for(const a of roadUsers37){
  if(![a.x,a.y,a.z,a.rad,y].every(Number.isFinite)||Math.abs(a.y-y)>1.35)continue // separate flyovers, ramps, and sidewalks below
  if(Math.hypot(a.x-curr.x,a.z-curr.z)>q.l*.5+q.w+3)continue
  if(!sweptBox37(prev,curr,a.x,a.z,r.yaw,q.w*.48,q.l*.49,a.rad))continue
  r.x=prev.x;r.s=-prev.z;r.v=r.acc13=r.yawRate=0;cruise=false
  if(!latched37.has(a.key)&&!(typeof pedestrianProtected40==='function'&&pedestrianProtected40(a.key,r))){
   latched37.add(a.key);roadUserResult37(r,a.kind,speed)
   if(typeof actorContactNormal39==='function'){
    const normal=actorContactNormal39(prev,curr,r.yaw,q.w*.48,q.l*.49,a);
    if(a.kind==='pedestrian'&&typeof startPedestrian40==='function')startPedestrian40(a,r,speed,normal);
    else if(typeof startActorReaction39==='function')startActorReaction39(a,r,speed,normal);
   }
   r.hand=true;r.shock=.10
   keys.gas=false;padGas=false;release9('gas')
   buzz9(100);tone(95,.18,.09)
   notice(a.kind==='pedestrian'?L('Pedestrian contact • stop and check • release parking brake when clear','पैदलयात्री सम्पर्क • रोकेर जाँच्नुहोस्'):L('Animal contact • stop and check • release parking brake when clear','जनावर सम्पर्क • रोकेर जाँच्नुहोस्'))
   warning=5;save()
  }
  return true
 }
 // A brief warning gives the driver time to brake, not an automatic steering assist.
 if(speed>2&&r.clock>(r.safetyHint37||0)){
  const d=Math.min(23,Math.max(6,speed*1.1+speed*speed/10)),dir=r.rev?-1:1
  const ahead={x:curr.x-Math.sin(r.yaw)*d*dir,z:curr.z-Math.cos(r.yaw)*d*dir}
  const hazard=roadUsers37.find(a=>Math.abs(a.y-y)<=1.35&&sweptBox37(curr,ahead,a.x,a.z,r.yaw,q.w*.53,q.l*.50,a.rad))
  if(hazard){r.safetyHint37=r.clock+3;notice(hazard.kind==='pedestrian'?L('Pedestrian ahead • slow down','अगाडि पैदलयात्री • बिस्तारै'):L('Animal ahead • slow down','अगाडि जनावर • बिस्तारै'))}
 }
 return false
}
// Nearby AI traffic leaves space for visible people/animals on the same road level.
function actorGap37(a,dx,dz){
 if(roadTrip37!==tr||!roadUsers37.length||Math.hypot(a.x-tr.x,a.z+tr.s)>78)return Infinity
 const half=a.spec24.l*.5,side=a.spec24.w*.5,y=a.path&&a.m?.position? a.m.position.y:roadY28(a.e,a.x,a.z)
 let gap=Infinity
 for(const b of roadUsers37){
  if(![b.x,b.y,b.z,b.rad,y].every(Number.isFinite)||Math.abs(b.y-y)>1.35)continue
  const x=b.x-a.x,z=b.z-a.z,along=x*dx+z*dz
  if(along<0||along>39)continue
  const lateral=x*dz-z*dx,margin=side+b.rad+.18
  const lateralRate=(b.ux||0)*dz-(b.uz||0)*dx
  const time=Math.min(1.65,along/Math.max(4,a.speed||0))
  const predicted=lateral+lateralRate*time
  const entering=lateral*lateralRate<0&&(lateral*predicted<=0||Math.abs(predicted)<=margin)
  if(Math.abs(lateral)>margin&&!entering)continue
  gap=Math.min(gap,Math.max(0,along-half-b.rad-(b.kind==='animal'?1.15:.7)-(entering?.85:0)))
 }
 return gap
}

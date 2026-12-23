// Gameplay contacts use a separating normal and capped restitution, not raw impact speed.
const limit39=(v,a,b)=>Math.min(b,Math.max(a,v));
const finite39=(v,f=0)=>Number.isFinite(v)?v:f;
function impulse39(p,q,n,mu=.10){
 const len=Math.hypot(n.x,n.z);
 if(len<.0001)return {closing:0,damageSpeed:0,ax:p.x,az:p.z,bx:q.x,bz:q.z};
 const nx=n.x/len,nz=n.z/len,tx=-nz,tz=nx;
 const rx=p.x-q.x,rz=p.z-q.z,closing=Math.max(0,-(rx*nx+rz*nz));
 const iA=1/Math.max(20,finite39(p.mass,2400)),iB=q.fixed?0:1/Math.max(3,finite39(q.mass,1700));
 if(closing<.001)return {closing,damageSpeed:0,ax:p.x,az:p.z,bx:q.x,bz:q.z};
 const j=closing*(1+limit39(finite39(q.bounce,.10),0,.35))/(iA+iB);
 const tangent=rx*tx+rz*tz,friction=limit39(-tangent/(iA+iB),-j*mu,j*mu);
 const x=nx*j+tx*friction,z=nz*j+tz*friction;
 // Equivalent impact speed scales with effective mass, penalizing sharp normal hits.
 const damageSpeed=closing*Math.sqrt((iA/(iA+iB)))*limit39(Math.pow(p.mass/2400,.09),.83,1.22);
 return {closing,damageSpeed,ax:p.x+x*iA,az:p.z+z*iA,bx:q.x-x*iB,bz:q.z-z*iB};
}
function massTraffic39(a){
 if(a.bike45)return 245;
 return typeof mass13!=='undefined'&&mass13[a.model24]?mass13[a.model24][0]:[1800,7500,9000][a.k]||2200;
}
function bodyHeading39(yaw){return {x:-Math.sin(yaw),z:-Math.cos(yaw)}}
function playerBody39(r){
 const h=bodyHeading39(r.yaw),v=finite39(r.v);
 return {x:h.x*v,z:h.z*v,mass:Math.max(950,finite39(r.mass13,2400)),h};
}
function trafficBody39(a,yaw){
 const h=bodyHeading39(yaw),v=finite39(a.speed);
 return {x:h.x*v,z:h.z*v,mass:massTraffic39(a),h,bounce:.12};
}
function aiContactReaction39(a,body,out,nx,nz,clock){
 const forward=Math.max(0,out.bx*body.h.x+out.bz*body.h.z);
 const dv=Math.hypot(out.bx-body.x,out.bz-body.z);
 a.speed=limit39(forward,0,Math.max(4,finite39(a.speed)+3));
 a.hitUntil39=Math.max(finite39(a.hitUntil39),clock+limit39(.4+dv*.22,.5,2.7));
 a.brake=true;a.pass=0;a.want39=0;if(a.bike45&&typeof resetFilter45==='function')resetFilter45(a);a.hitFlash39=clock+2.8;
 const distance=limit39(dv*.065,.02,.85);
 if(a.e&&!a.path){
  const e=a.e;
  const dx=-nx*distance,dz=-nz*distance;
  a.u=limit39(a.u+(dx*e.dx+dz*e.dz)/e.l,.005,.995);
  a.lane=limit39(finite39(a.lane)+(-dx*e.dz+dz*e.dx)*(a.sign||1),-1.25,e.w>=7.5?e.w*.49:6.5);
  if(typeof position8==='function'&&a.m)position8(a);
 }
}
const activeParked39=new Set(),parkLatched39=new Set();
const parkedRadius39=1.25;
let parkedTrip39=null;
function parkedPoly39(b){
 if(b.poly29?.length>2)return b.poly29;
 return [[b.x-b.w,b.z-b.d],[b.x+b.w,b.z-b.d],[b.x+b.w,b.z+b.d],[b.x-b.w,b.z+b.d]];
}
function parkedOverlap39(a,b,dx=0,dz=0){
 const A=parkedPoly39(a),B=parkedPoly39(b);let overlap=Infinity;
 for(const seq of [A,B])for(let i=0,j=seq.length-1;i<seq.length;j=i++){
  const x=seq[i][0]-seq[j][0],z=seq[i][1]-seq[j][1],l=Math.hypot(x,z);
  if(l<.0001)continue;
  const u=-z/l,v=x/l;
  let loA=Infinity,hiA=-Infinity,loB=Infinity,hiB=-Infinity;
  for(const [x,z] of A){const f=(x+dx)*u+(z+dz)*v;loA=Math.min(loA,f);hiA=Math.max(hiA,f);}
  for(const [x,z] of B){const f=x*u+z*v;loB=Math.min(loB,f);hiB=Math.max(hiB,f);}
  const reach=Math.min(hiA-loB,hiB-loA);
  if(reach<=0)return 0;
  overlap=Math.min(overlap,reach);
 }
 return Number.isFinite(overlap)?overlap:0;
}
function nearbyParked39(b){
 if(typeof bucketIndex32==='undefined'||!bucketIndex32.size)return typeof cityBlocks28==='undefined'?[]:cityBlocks28;
 const list=new Set(),R=parkedRadius39+.3;
 for(let i=Math.floor((b.x-b.w-R)/32);i<=Math.floor((b.x+b.w+R)/32);i++)
  for(let j=Math.floor((b.z-b.d-R)/32);j<=Math.floor((b.z+b.d+R)/32);j++)
   for(const q of bucketIndex32.get(i*4096+j)||[])list.add(q);
 return list;
}
function canShiftParked39(b,dx,dz,near=nearbyParked39(b)){
 const x=b.x+dx,z=b.z+dz,p=b.park39;
 if(!p||Math.hypot(x-p.originX,z-p.originZ)>parkedRadius39+1e-6)return false;
 for(const q of near){
  if(q===b||Math.abs(x-q.x)>=b.w+q.w+.04||Math.abs(z-q.z)>=b.d+q.d+.04)continue;
  // A hidden parked actor is not solid; fixed streamed polygons still constrain the push.
  if(q.actor29&&typeof blockVisible29==='function'&&!blockVisible29(q))continue;
  const depth=parkedOverlap39(b,q,dx,dz);
  if(depth>.003&&depth>=parkedOverlap39(b,q)-.002)return false;
 }
 return true;
}
function indexParked39(b){
 if(typeof bucketIndex32==='undefined'||!bucketIndex32.size)return;
 for(let x=Math.floor((b.x-b.w-2)/32);x<=Math.floor((b.x+b.w+2)/32);x++)
  for(let z=Math.floor((b.z-b.d-2)/32);z<=Math.floor((b.z+b.d+2)/32);z++){
   const k=x*4096+z,bin=bucketIndex32.get(k);
   if(!bin)bucketIndex32.set(k,[b]);else if(!bin.includes(b))bin.push(b);
  }
 // Historic nearby bins are harmless: queries still use the current AABB, and
 // the next streamed-cell rebuild discards those aliases.
}
function shiftParked39(b,dx,dz){
 const p=b.park39,o=b.actor29,q=p.cell?.people?.find(a=>a.o===o);
 if(typeof ground8==='function')o.position.y+=ground8(b.x+dx,b.z+dz)-ground8(b.x,b.z);
 o.position.x+=dx;o.position.z+=dz;b.x+=dx;b.z+=dz;
 for(const v of b.poly29){v[0]+=dx;v[1]+=dz;}
 if(q){q.x=b.x;q.z=b.z;}
 indexParked39(b);
}
function parkedResponse39(r,p,b,nx,nz){
 const q=b.park39,ax=Math.sin(b.actor29.rotation.y),az=Math.cos(b.actor29.rotation.y),sideways=1-Math.abs(nx*ax+nz*az);
 const body={x:q.vx||0,z:q.vz||0,mass:q.mass,bounce:.07};
 const trial=impulse39(p,body,{x:nx,z:nz},.18);
 const speed=Math.hypot(trial.bx,trial.bz),breakaway=finite39(q.brake,.9)*(1.4+1.03*sideways);
 const visible=!b.cell29||b.cell29.visible&&b.actor29.visible;
 if(parkLatched39.has(b)&&r.clock===q.last)return {closing:0,damageSpeed:0};
 if(!visible||!b.actor29.parent||trial.closing<2||speed<breakaway||
   parkLatched39.has(b)||r.clock-q.last<.55)
  return impulse39(p,{fixed:true,x:0,z:0,bounce:.08},{x:nx,z:nz},.17);
 const brake=4.9+3.9*finite39(q.brake,.9)+2.5*sideways;
 const remaining=parkedRadius39-Math.hypot(b.x-q.originX,b.z-q.originZ);
 const pushSpeed=Math.min(3.1,Math.sqrt(Math.max(0,remaining)*2*brake),speed-breakaway*.7);
 if(pushSpeed<.18||!canShiftParked39(b,trial.bx/speed*.065,trial.bz/speed*.065))
  return impulse39(p,{fixed:true,x:0,z:0,bounce:.08},{x:nx,z:nz},.17);
 q.vx=trial.bx/speed*pushSpeed;q.vz=trial.bz/speed*pushSpeed;q.drag=brake;q.last=finite39(r.clock);
 activeParked39.add(b);parkLatched39.add(b);
 return trial;
}
function tickParked39(r,rawDT){
 if(parkedTrip39!==r){
  for(const b of activeParked39)b.park39.vx=b.park39.vz=0;
  activeParked39.clear();parkLatched39.clear();parkedTrip39=r;
 }
 const dt=limit39(finite39(rawDT),0,.12);
 for(const b of parkLatched39){
  const halfPlayer=typeof car==='function'?car().l*.5:2.6;
  if(!b.actor29.parent||b.cell29?.parent===null||
     Math.hypot(r.x-b.x,-r.s-b.z)>Math.hypot(b.w,b.d)+halfPlayer+.7)parkLatched39.delete(b);
 }
 for(const b of activeParked39){
  const p=b.park39,s=Math.hypot(p.vx,p.vz),slow=Math.max(0,s-p.drag*dt);
  if(!b.actor29.parent||b.cell29?.parent===null||b.cell29?.visible===false||s<.02){
   p.vx=p.vz=0;activeParked39.delete(b);continue;
  }
  if(!dt)continue;
  const stop=Math.min(dt,s/p.drag),move=(s+slow)*stop*.5,dx=p.vx/s*move,dz=p.vz/s*move;
  if(!canShiftParked39(b,dx,dz)){
   p.vx=p.vz=0;activeParked39.delete(b);continue;
  }
  shiftParked39(b,dx,dz);p.vx*=slow/s;p.vz*=slow/s;
 }
}
function resolvePlayerContact39(r,q,nx,nz,along,a=null,label='Obstacle'){
 const p=playerBody39(r);
 const parked=a?.park39;
 const b=a&&!parked?trafficBody39(a,a.m.rotation.y):{fixed:true,x:0,z:0,bounce:.08};
 const result=parked?parkedResponse39(r,p,a,nx,nz):impulse39(p,b,{x:nx,z:nz},a ? .12 : .17);
 if(result.closing<.03)return result;
 const v=result.ax*p.h.x+result.az*p.h.z;
 r.v=Math.abs(v)<.18?0:limit39(v,Math.min(-1,r.v-.3),Math.max(1,r.v+.3));
 const inertia=Math.max(1,q.l)*Math.max(1,q.l);
 r.yaw=finite39(r.yaw)+limit39((p.h.x*nz-p.h.z*nx)*along*result.closing/inertia*.55,-.16,.16);
 if(result.damageSpeed>1.3){
  r.contact32=label;
  damage8(result.damageSpeed,nx,nz);
 }
 if(a&&!parked)aiContactReaction39(a,b,result,nx,nz,finite39(r.clock));
 cruise=false;
 return result;
}
function routeVehicleImpact39(r,q,a){
 const lane=r.x-X(r.s)-(a.offset??2.45),length=r.s-a.s;
 const sw=(q.w+a.spec24.w)*.5,sl=(q.l+a.spec24.l)*.5;
 if(Math.abs(lane)>=sw||Math.abs(length)>=sl)return false;
 if(lesson)return false;
 const lateral=sw-Math.abs(lane),axial=sl-Math.abs(length);
 const x=lateral<axial?(Math.sign(lane)||-1):0,z=x?0:-(Math.sign(length)||-1);
 const pen=(x?lateral:axial)+.07;
 r.x+=x*pen;r.s=Math.max(0,r.s-z*pen);
 const p=playerBody39(r),b=trafficBody39(a,ang(a.s)+Math.PI),v=impulse39(p,b,{x,z},.15);
 if(v.closing>.04){
  r.v=v.ax*p.h.x+v.az*p.h.z;
  r.yaw+=limit39(x*v.closing*.007,-.12,.12);
  r.contact32='Traffic';damage8(v.damageSpeed,x,z);
  a.speed=Math.max(0,v.bx*b.h.x+v.bz*b.h.z);
  a.hitUntil39=finite39(r.clock)+limit39(.6+.12*v.closing,.7,2.8);
  a.offset=limit39((a.offset??2.45)-x*limit39(v.closing*.03,0,.65),1.0,3.65);
  a.s=Math.max(0,a.s+z*limit39(v.closing*.045,0,.7));cruise=false;
 }
 return true;
}

const movable39=[];
let propTrip39=null,propEdge39=null;
function makeRoadProps39(group){
 for(const side of [-5.8,5.8]){
  const o=new T.Group();
  const base=new T.Mesh(new T.BoxGeometry(.58,.065,.58),new T.MeshStandardMaterial({color:0x2a2a2a,roughness:.85}));
  const shell=new T.Mesh(new T.CylinderGeometry(.055,.235,.66,8),new T.MeshStandardMaterial({color:0xff7324,roughness:.65}));
  const stripe=new T.Mesh(new T.CylinderGeometry(.092,.139,.14,8),new T.MeshStandardMaterial({color:0xf2e9d8,roughness:.59}));
  base.position.y=.033;shell.position.y=.36;stripe.position.y=.43;o.add(base,shell,stripe);
  o.position.set(side,0,-3.1);group.add(o);
  movable39.push({o,side,z0:-3.1,ux:0,uz:0,tilt:0,radius:.30,mass:13,wake:-1});
 }
}
function propStep39(r,dt,closed){
 tickParked39(r,dt);
 const reset=propTrip39!==r||propEdge39!==closed;
 if(reset){propTrip39=r;propEdge39=closed;}
 for(const c of movable39){
  if(reset){c.o.position.set(c.side,0,c.z0);c.o.rotation.set(0,0,0);c.ux=c.uz=c.tilt=0;c.wake=-1;}
  if(closed<0)continue;
  const drag=Math.exp(-4*dt),p=c.o.position;
  p.x=limit39(p.x+c.ux*dt,c.side-3,c.side+3);p.z=limit39(p.z+c.uz*dt,c.z0-3,c.z0+3);
  c.ux*=drag;c.uz*=drag;c.tilt*=Math.exp(-.8*dt);
  c.o.rotation.z=c.tilt;
 }
}
function impactRoadProps39(r,q,prev){
 if(typeof isWorld!=='function'||!isWorld()||lesson||r.closed<0||!movable39.length)return;
 if(Math.abs(finite39(r.v))<.23)return;
 const curr={x:r.x,z:-r.s},y=rideY28(r.x,-r.s,r.yaw),p=playerBody39(r),v=new V();
 for(const c of movable39){
  if(c.wake>r.clock||!c.o.parent?.visible)continue;
  c.o.getWorldPosition(v);
  if(Math.abs(v.y-y)>1.15||Math.hypot(v.x-curr.x,v.z-curr.z)>q.l*.5+q.w+2)continue;
  if(!sweptBox37(prev,curr,v.x,v.z,r.yaw,q.w*.48,q.l*.49,c.radius))continue;
  let nx=curr.x-v.x,nz=curr.z-v.z,l=Math.hypot(nx,nz);
  if(l<.001){nx=-p.h.x;nz=-p.h.z;l=1;}
  const f=impulse39(p,{x:0,z:0,mass:c.mass,bounce:.20},{x:nx/l,z:nz/l},.09);
  if(f.closing<.10)continue;
  const angle=c.o.parent.rotation.y,C=Math.cos(angle),S=Math.sin(angle);
  c.ux=limit39(f.bx*C-f.bz*S,-3.5,3.5);c.uz=limit39(f.bx*S+f.bz*C,-3.5,3.5);
  c.tilt=(Math.sign(c.ux)||1)*limit39(f.closing*.13,.12,.85);c.wake=r.clock+.7;
  const forward=f.ax*p.h.x+f.az*p.h.z;
  r.v=forward;r.shock=Math.max(r.shock||0,.028);
  if(f.damageSpeed>1.3){r.contact32='Movable bollard';damage8(f.damageSpeed,nx/l,nz/l);}
 }
}

// Soft visual retreat only for people/animals: no ragdoll, injury effect, or incentive.
const actorReaction39=new Map();
function actorContactNormal39(prev,curr,yaw,w,l,actor){
 const C=Math.cos(yaw),S=Math.sin(yaw);
 const local=p=>{const x=actor.x-p.x,z=actor.z-p.z;return [x*C-z*S,x*S+z*C]};
 const a=local(prev),b=local(curr),rad=finite39(actor.rad,.35),caps=[w+rad,l+rad];
 let t=0;
 for(let i=0;i<2;i++){
  const d=b[i]-a[i];
  if(Math.abs(d)<.00001)continue;
  t=Math.max(t,Math.min((-caps[i]-a[i])/d,(caps[i]-a[i])/d));
 }
 t=limit39(t,0,1);
 const x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;
 let nx=x-limit39(x,-w,w),nz=z-limit39(z,-l,l);
 if(Math.hypot(nx,nz)<.00001){
  if(w-Math.abs(x)<l-Math.abs(z)){nx=Math.sign(x)||1;nz=0}
  else {nx=0;nz=Math.sign(z)||-1}
 }
 const m=Math.hypot(nx,nz);
 return {x:(nx*C+nz*S)/m,z:(-nx*S+nz*C)/m};
}
function startActorReaction39(a,r,speed,normal){
 if(!a?.object39||a.kind==='animal'&&!a.canMove39||!normal)return;
 const len=Math.hypot(normal.x,normal.z);if(len<.0001)return;
 const animal=a.kind==='animal',soft=Math.min(16,Math.max(0,finite39(speed)));
 const length=animal?limit39(.23+soft*.031,.23,.72):limit39(.17+soft*.026,.17,.58);
 actorReaction39.set(a.key,{start:finite39(r.clock),dx:normal.x/len,dz:normal.z/len,length});
}
function updateActorReaction39(o,key,clock){
 const prior=o.userData?.reaction39;
 if(prior&&Math.abs(prior.x-o.position.x)+Math.abs(prior.z-o.position.z)<.00001){o.position.x-=prior.dx;o.position.z-=prior.dz;}
 if(o.userData)delete o.userData.reaction39;
 const r=actorReaction39.get(key);if(!r)return;
 const t=clock-r.start;
 if(t>=1.6||t<0){actorReaction39.delete(key);return;}
 const factor=r.length*Math.sin(Math.PI*limit39(t/1.6,0,1));
 let dx=r.dx*factor,dz=r.dz*factor;
 if(o.parent?.worldToLocal){
  const a=o.getWorldPosition(new V()),b=a.clone();b.x+=dx;b.z+=dz;
  o.parent.worldToLocal(a);o.parent.worldToLocal(b);dx=b.x-a.x;dz=b.z-a.z;
 }
 o.position.x+=dx;o.position.z+=dz;
 if(o.userData)o.userData.reaction39={dx,dz,x:o.position.x,z:o.position.z};
}

// A triangular forecast checks front and rear lanes, with reservation in the signal phase.
function laneGap39(a,b,dx,dz,target,frontMargin,rearMargin){
 const X=b.x-a.x,Z=b.z-a.z;
 const along=X*dx+Z*dz,lat=-(X*dz-Z*dx);
 const half=(a.spec24.w+b.w)*.5+.32;
 if(Math.abs(lat-target)>half)return true;
 const gap=(a.spec24.l+b.l)*.5;
 const speed=finite39(a.speed),other=finite39(b.speed);
 const far=frontMargin+gap+Math.max(0,speed-other)*2.05;
 const behind=rearMargin+gap+Math.max(0,other-speed)*1.5;
 // Reject a target lane occupied anywhere in the forecast envelope.
 return along>far||along<-behind;
}
function passingLaneClear39(a,dx,dz,target,frontMargin,rearMargin){
 const check=(x,z,w,l,speed)=>laneGap39(a,{x,z,w,l,speed},dx,dz,target,frontMargin,rearMargin);
 const h=bodyHeading39(tr.yaw),spec=car();
 if(!crossLevel29(a,tr)&&!check(tr.x,-tr.s,spec.w,spec.l,finite39(tr.v)*(h.x*dx+h.z*dz)))return false;
 for(const b of shuttles){
  if(b===a||!b.active||b.e!==a.e||separate29(a,b))continue;
  if(b.sign!==a.sign&&a.e.w<8.65&&((b.x-a.x)*dx+(b.z-a.z)*dz)>0&&Math.hypot(b.x-a.x,b.z-a.z)<frontMargin+85)return false;
  if(!check(b.x,b.z,b.spec24.w,b.spec24.l,(b.sign===a.sign?1:-1)*finite39(b.speed)))return false;
  if(b.sign===a.sign&&(b.want39>0||b.filterWait45>0||b.filter45)&&Math.abs(b.u-a.u)*a.e.l<43&&b.trafficOrder36<a.trafficOrder36)return false;
 }
 return true;
}
function passIntent39(a,front,dist,dt,dx,dz,water,obstacle){
 const e=a.e,side=e.w*.49,remaining=dist,follow=front?.b;
 const invalid=e.w<7.5||e.narrow||e.bridge||e.deck29||e.ridge||water>.45||
  (typeof state!=="undefined"&&state.weather===2)||remaining<45||a.path||a.wait>0||a.yield11||a.park10||a.fuel15||a.block11||obstacle<18;
 if(a.pass>0){
  a.pass=Math.max(0,a.pass-dt);
  if(invalid||!passingLaneClear39(a,dx,dz,side-(a.lane||0),14,7))a.pass=0;
  return a.pass>0;
 }
 if(invalid||!follow||follow.pass||follow.blink||follow.wait>0||remaining<105||front.delta<11||front.delta>56){
  a.want39=0;return false;
 }
 const gain=a.v*1.14-Math.max(0,finite39(follow.speed));
 if(gain<2.5||a.speed<3||a.lane>1||remaining<30+a.v*(front.delta+a.spec24.l+follow.spec24.l+7)/gain){
  a.want39=0;return false;
 }
 if(!passingLaneClear39(a,dx,dz,side-(a.lane||0),32,13)){a.want39=0;return false;}
 a.want39=finite39(a.want39)+dt;
 if(a.want39<.58)return false;
 a.want39=0;a.pass=limit39(2.3+(front.delta+a.spec24.l+follow.spec24.l)/gain,4,12);
 return true;
}
function safeFollowing39(a,b,delta,rain,rush){
 const clear=Math.max(0,delta-(a.spec24.l+b.spec24.l)*.5);
 const speed=Math.max(0,finite39(b.speed)),headway=1.02+rain*.43+rush*.25;
 const desired=(2.6+headway*Math.max(speed,a.speed*.6))/(typeof yieldFactor48==='function'?yieldFactor48(a,a.e||{},0):1);
 if(clear<1.8)return 0;
 return Math.max(0,speed+(clear-desired)*.56);
}
function trafficQueue39(a,target,dt,rush){
 const standing=target<1.1&&a.speed<1.35;
 a.queue39=limit39(finite39(a.queue39)+(standing?dt:-dt*.9),0,9);
 if(a.queue39>1.1&&target>=1.1){
  const restart=.43+(a.trafficOrder36%5)*.115+rush*.23;
  a.release39=finite39(a.release39)+dt;
  if(a.release39<restart)return Math.min(.35,target);
  a.queue39=0;
 }else if(standing)a.release39=0;
 return target;
}

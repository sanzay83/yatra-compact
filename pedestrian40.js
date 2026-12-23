// A short authored stumble/side fall, never a ragdoll or injury effect.
const pedestrianScenes40=new Map(),pedestrianRestore40=[];
let pedestrianTrip40=null;
const clamp40=(x,a,b)=>Math.min(b,Math.max(a,x)), mix40=(a,b,t)=>a+(b-a)*t;
const smooth40=t=>{t=clamp40(t,0,1);return t*t*(3-2*t);};
function stumbleProfile40(speed){
 const v=clamp40(Number.isFinite(speed)?speed:0,0,16);
 return {stride:clamp40(.52+v*.067,.52,1.58),steps:v<6?2:3,
  stumble:.72+v*.012,fall:.43,lean:Math.min(1.42,1.22+v*.013)};
}
function startPedestrian40(a,r,speed,n){
 const o=a?.object39;if(!o?.getWorldPosition||!o?.getWorldQuaternion||!n)return false;
 const len=Math.hypot(n.x,n.z);if(len<.0001)return false;
 if(pedestrianTrip40!==r){pedestrianScenes40.clear();pedestrianTrip40=r;}
 if(pedestrianScenes40.has(a.key))return false;
 const p=o.getWorldPosition(new T.Vector3()),q=o.getWorldQuaternion(new T.Quaternion());
 const ground=o.getWorldScale(new T.Vector3()).y;
 const limbs=o.children.filter(x=>x.isGroup&&Math.abs(x.position.x)>.03&&x.position.y>=.56&&x.position.y<1.46);
 pedestrianScenes40.set(a.key,{o,p,q,dir:new T.Vector3(n.x/len,0,n.z/len),ground,
  limbs,profile:stumbleProfile40(speed),start:null,checkedAt:null,knownIncident:r.incident38});
 return true;
}
function pedestrianProtected40(key,r){return pedestrianTrip40===r&&pedestrianScenes40.has(key)}
function poseProgress40(scene,time,canRecover){
 const begin=scene.start??=time,elapsed=Math.max(0,time-begin),p=scene.profile;
 const after=p.stumble+p.fall;
 if(canRecover&&elapsed>=after+.4&&scene.checkedAt==null)scene.checkedAt=elapsed;
 const recovery=scene.checkedAt==null?0:clamp40((elapsed-scene.checkedAt)/1.25,0,1);
 const stepTime=clamp40(elapsed/p.stumble,0,1),stepProgress=stepTime*p.steps;
 const stepArc=stepTime<1?Math.abs(Math.sin(Math.PI*stepProgress)):0;
 const falling=smooth40((elapsed-p.stumble)/p.fall);
 const lean=elapsed<p.stumble?(.10+.23*stepTime)*stepArc:p.lean*falling+(1-falling)*.15;
 return {done:recovery>=1,lean:lean*(1-smooth40(recovery)),stepArc,
  gait:Math.sin(stepProgress*2*Math.PI)*Math.sin(Math.PI*stepTime),
  distance:p.stride*(.78*stepTime+.22*falling),sync:smooth40((recovery-.42)/.58),
  lift:(stepArc*.047+(p.lean>0?Math.sin(lean)*.23:0))*(1-smooth40(recovery))};
}
function restorePedestrians40(){
 for(const frame of pedestrianRestore40){
  frame.o.position.copy(frame.pos);frame.o.quaternion.copy(frame.rot);
  for(const [limb,rot] of frame.limbs)limb.quaternion.copy(rot);
 }
 pedestrianRestore40.length=0;
}
function renderPedestrians40(r,t,mode){
 if(mode==='menu'||mode==='yard'||!r||pedestrianTrip40!==r){
  pedestrianScenes40.clear();pedestrianTrip40=r;return;
 }
 if(!pedestrianScenes40.size)return;
 const now=(Number.isFinite(t)?t:0)*.001;
 for(const [key,s] of pedestrianScenes40){
  const o=s.o;if(!o.parent||!o.visible){pedestrianScenes40.delete(key);continue;}
  if(!o.parent.visible)continue;
  const i=r.incident38,checked=i?.stage==='closed'||i?.kind==='pedestrian'&&i.stage==='call';
  // Older/no-incident builds still release actors only after a stationary pause.
  const fallback=!s.knownIncident&&Math.abs(r.v)<.24&&r.hand&&now-(s.start??now)>4;
  const done=poseProgress40(s,now,checked||fallback);
  if(done.done){pedestrianScenes40.delete(key);continue;}
  const f={o,pos:o.position.clone(),rot:o.quaternion.clone(),limbs:s.limbs.map(x=>[x,x.quaternion.clone()])};
  pedestrianRestore40.push(f);
  const current=o.getWorldPosition(new T.Vector3()),currentQ=o.getWorldQuaternion(new T.Quaternion());
  const target=s.p.clone().addScaledVector(s.dir,done.distance);
  target.y+=done.lift*s.ground;target.lerp(current,done.sync);
  o.position.copy(o.parent.worldToLocal(target));
  const axis=new T.Vector3(s.dir.z,0,-s.dir.x),tilt=new T.Quaternion().setFromAxisAngle(axis,done.lean);
  const world=tilt.multiply(s.q.clone()).slerp(currentQ,done.sync);
  o.quaternion.copy(o.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(world));
  for(let j=0;j<s.limbs.length;j++){
   const o=s.limbs[j],leg=o.position.y<1.02,sign=Math.sign(o.position.x)||1;
   o.rotation.x+=sign*done.gait*(leg?.54:.31);
  }
 }
}

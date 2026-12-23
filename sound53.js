// RPM-aware recorded loops plus one bounded, synthesized passing-traffic
// emitter. Existing music/FM and speech use separate channels as before.
function recordedRate53(rpm,throttle,previous,fallback){
 if(!Number.isFinite(rpm)||rpm<=0)return fallback;
 const target=Math.max(.71,Math.min(2.06,.72+Math.max(0,rpm-650)/1730+(throttle?.08:0)));
 const p=Number.isFinite(previous)?previous:fallback;
 return Math.max(.71,Math.min(2.06,p+(target-p)*.29));
}
function trafficPose53(x,z,yaw,actor){
 if(!actor||![x,z,yaw,actor.x,actor.z,actor.speed].every(Number.isFinite))return null;
 const dx=actor.x-x,dz=actor.z-z,d=Math.hypot(dx,dz);
 if(d<.5||d>39)return null;
 return {x:Math.cos(yaw)*dx-Math.sin(yaw)*dz,z:Math.sin(yaw)*dx+Math.cos(yaw)*dz,
  d,hz:Math.max(42,Math.min(112,42+Math.abs(actor.speed)*2.7))};
}
let passing53=null;
function silencePassing53(){
 if(passing53&&ctx)passing53.vol.gain.setTargetAtTime(0,ctx.currentTime,.045);
}
function passingTraffic53(){
 if(!ctx||!state.audio||state.recordedSound46===false||mode!=='drive'||document.hidden||lesson||!tr||!camera){silencePassing53();return}
 const yaw=camera.rotation.y,pos=camera.position,rows=isWorld()?shuttles:traffic;
 let nearest=null;
 for(const a of rows){
  if(!a.m?.visible||isWorld()&&!a.active)continue;
  const p=trafficPose53(pos.x,pos.z,yaw,{x:a.m.position.x,z:a.m.position.z,speed:a.speed||0});
  if(p&&(!nearest||p.d<nearest.d)&&Math.abs(a.m.position.y-pos.y)<8)nearest=p;
 }
 if(!nearest){silencePassing53();return}
 try{
  if(!passing53){
   const voice=ctx.createOscillator(),filter=ctx.createBiquadFilter(),pan=ctx.createPanner(),vol=ctx.createGain();
   voice.type='triangle';filter.type='lowpass';filter.frequency.value=240;
   pan.panningModel='HRTF';pan.distanceModel='inverse';pan.refDistance=5;pan.maxDistance=42;pan.rolloffFactor=1.45;
   vol.gain.value=0;voice.connect(filter);filter.connect(vol);vol.connect(pan);pan.connect(ctx.destination);voice.start();passing53={voice,filter,pan,vol};
  }
  const {voice,filter,pan,vol}=passing53,t=ctx.currentTime;
  const enclosed=cam===1&&!windowDown&&!walking;
  voice.frequency.setTargetAtTime(nearest.hz,t,.13);
  filter.frequency.setTargetAtTime(enclosed?105:280,t,.14);
  vol.gain.setTargetAtTime(.065*Math.max(0,Math.min(1,(state.streetLevel46??45)/100))*(enclosed?.35:1)*(talking20()?.38:1),t,.12);
  if(pan.positionX){pan.positionX.setTargetAtTime(nearest.x,t,.09);pan.positionY.setTargetAtTime(0,t,.09);pan.positionZ.setTargetAtTime(nearest.z,t,.09)}
  else pan.setPosition(nearest.x,0,nearest.z);
 }catch{silencePassing53()}
}

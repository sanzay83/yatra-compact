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
// Quiet driving: passing traffic is visual only; never create an ambient oscillator.
function passingTraffic53(){silencePassing53()}

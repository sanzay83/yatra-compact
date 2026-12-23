// Dual lamp optics for the detailed night renderer. Original single cone
// remains available in Battery and under adaptive rendering pressure.
function lampPlan53(high,wetness,fog,side){
 const rain=Math.max(0,Math.min(1,Number.isFinite(wetness)?wetness:0));
 const obscured=Math.max(rain*.72,fog?.86:0);
 // Low beam biases toward the left-hand shoulder. High beams stay parallel.
 const distance=(high?142:86)*(1-.4*obscured);
 return {distance,reach:high?38:19,aim:high?0:.027,
  angle:high?.30:.43,penumbra:high?.48:.67,
  drop:high?.16:1.38,energy:(side<0?.54:.46)*(1-.22*obscured)};
}
function nightOptics53(m,r){
 const lamps=m?.userData?.lights?.beam?.children;
 if(!r||!lamps||lamps.length<2||head.intensity<=0||state.eco||saver31||
    state.quality<2||perfTier42()>=2||realisticTier51(state,window.safe11)===0)return false;
 const hi=beams===3,weather=wet(),fog=state.weather===2;
 const grade=isWorld()?grade8():roadGrade(r.s),base=head.intensity,oldDistance=head.distance;
 const left=lamps.find(o=>o.position.x<0),right=lamps.find(o=>o.position.x>0);
 if(!left||!right)return false;
 function placeLamp(light,source,side){
  const p=lampPlan53(hi,weather,fog,side);
  light.intensity=source.visible?base*p.energy:0;
  light.distance=Math.min(oldDistance,p.distance);
  light.angle=p.angle;light.penumbra=p.penumbra;
  // Lamp locations are already aligned to the active vehicle model.
  light.position.copy(source.position).applyEuler(m.rotation).add(m.position);
  const yaw=r.yaw+p.aim;
  light.target.position.copy(light.position).add(new V(-sin(yaw)*p.reach,
    grade*p.reach-p.drop,-cos(yaw)*p.reach));
  light.target.updateMatrixWorld();
 }
 placeLamp(head,left,-1);
 placeLamp(fill31,right,1);
 return true;
}

// Chassis road response and simulated fuel/charge. State is lazy and save-compatible.
const bounded42=(v,lo,hi)=>Math.max(lo,Math.min(hi,v))
const number42=(v,d=0)=>Number.isFinite(v)?v:d
function rideSpring42(r,value,velocity,target,dt,omega,limit){
 const delta=number42(r[value])-target,old=number42(r[velocity]),decay=Math.exp(-omega*dt)
 const b=old+omega*delta
 const next=target+(delta+b*dt)*decay
 r[value]=bounded42(next,-limit,limit)
 r[velocity]=r[value]===next?(old-omega*b*dt)*decay:0
}
function roadPatch42(r,q,v,side,axle){
 // Road defects are sampled at all four wheels; use wheel distance for noise,
 // so idling on pavement does not make the suspension move.
 const z=axle*q.l*.36,p=number42(r.wheelDist)+z
 const rough=r.loose11||(!isWorld()&&dirt(r.s))
 const texture=Math.sin(p*1.57+side*.72)+.46*Math.sin(p*3.8-side*.9)
 return bounded42(tyreDip12(r,side,z),-.22,.12)+texture*(rough?.031:.0075)*bounded42(v*.21,0,1)+(typeof roadDip49==="function"?roadDip49(r,q,v,side,axle):0)
}
// One bounded body impulse per new contact/damage event; no extra damage,
// displacement, collision force or safety penalty is generated here.
function impactRide45(r,heavy){
 const damage=number42(r.damage)
 const last=number42(r.rideDamage45,damage)
 r.rideDamage45=damage
 const change=damage-last
 if(change<=0||!(r.cool>0||r.shock>.01)||lesson||state.assist33)return
 const impulse=bounded42(Math.sqrt(change)*.085,0,heavy?.38:.51)
 const side=bounded42(number42(r.side32),-1,1),end=Number.isFinite(r.dent)?Math.sign(r.dent):1
 r.bounceSpeed=bounded42(number42(r.bounceSpeed)-impulse*.62,-.72,.72)
 r.roadPitchSpeed42=bounded42(number42(r.roadPitchSpeed42)+impulse*.42*end,-.34,.34)
 r.roadRollSpeed42=bounded42(number42(r.roadRollSpeed42)-impulse*.58*side,-.43,.43)
 r.roadVibe42=Math.max(number42(r.roadVibe42),impulse)
}
function stepSuspension42(r,q,v,dt){
 dt=bounded42(number42(dt),0,.10)
 if(!dt)return
 const cargo=load26(r),heavy=heavy17(),assisted=lesson||state.assist33
 impactRide45(r,heavy)
 const speed=Math.abs(number42(r.v,v))
 const frontL=roadPatch42(r,q,speed,-1,-1),frontR=roadPatch42(r,q,speed,1,-1)
 const rearL=roadPatch42(r,q,speed,-1,1),rearR=roadPatch42(r,q,speed,1,1)
 if(typeof d48active==='function'&&d48active())r.patch48=[frontL,frontR,rearL,rearR]
 r.nod23=number42(r.gravelNod42)
 const gravel=gravel23(r,q,dt)
 r.gravelNod42=number42(r.nod23)
 const front=(frontL+frontR)*.5,rear=(rearL+rearR)*.5
 const travelScale=assisted?.58:1,speedScale=bounded42(.49+v*.042,.49,1)
 const sag=cargo*(heavy?.088:.047)
 // The sprung body's heave, pitch and road-induced roll each get their own
 // critically damped response; suspension33 models inertia from braking/turning.
 const rideHeight50=typeof wheelTravel50==="function"?wheelTravel50(r,[frontL,frontR,rearL,rearR],sag,dt,heavy):0
 const heave=bounded42(rideHeight50+(front*.56+rear*.44+gravel*.52)*speedScale-sag,-.20,.13)*travelScale
 const pitch=bounded42((front-rear)/Math.max(1.7,q.l*.65),-.077,.077)*travelScale
 const roll=bounded42((frontR+rearR-frontL-rearL)/Math.max(2.8,q.w*2.5),-.073,.073)*travelScale
 const springScale48=typeof d48active==='function'&&d48active()?[.83,1,1.18][tune48(modelID()).spring]:1
 const rate=(heavy?9.2:13.1)*(1-.24*cargo)*(1+.07*mod(2))*springScale48
 const axleBias=assisted?1:bounded42(1+(number42(r.front13,.52)-.52)*.52,.83,1.17)
 // Preserve the existing wheel-hub articulation contract as well as body pose.
 const follow=1-Math.exp(-dt*rate)
 r.spring31=number42(r.spring31)+(bounded42((front+rear)*.5,-.11,.09)-number42(r.spring31))*follow
 r.sag31=number42(r.sag31)+(sag-number42(r.sag31))*follow
 rideSpring42(r,'bounce','bounceSpeed',heave,dt,rate,.24)
 rideSpring42(r,'roadPitch42','roadPitchSpeed42',pitch,dt,rate*.80*axleBias,.083)
 rideSpring42(r,'lean31','roadRollSpeed42',roll,dt,rate*.70/(1+.13*cargo),.085)
 r.nod23=bounded42(number42(r.nod23)*.47+r.roadPitch42,-.105,.105)
 // Compress suspension feedback when it is under accessibility/lesson assist.
 const prompt=bounded42((Math.abs(front-rear)*5+Math.abs(r.bounceSpeed)*.50+Math.abs(gravel)*1.25)*bounded42(speed*.28,0,1),0,.8)
 const wash=1-Math.exp(-dt*(prompt>number42(r.roadVibe42)?15:5.5))
 r.roadVibe42=number42(r.roadVibe42)+(prompt-number42(r.roadVibe42))*wash
 if(r.loaded&&!lesson)comfort31(r,dt,v)
}
function cabinRide42(t){
 if(cam!==1||walking||photo||!state.vibration||!tr)return
 const r=tr,ev=electric42(modelID()),dist=number42(r.wheelDist),v=Math.abs(number42(r.v))
 const base=!r.rev&&r.engine&&!ev?(Math.sin(t*.0001047*rpm10())+.29*Math.sin(t*.0002094*rpm10()))*(heavy17()?.00123:.00074):0
 const mix=number42(r.roadVibe42),m=Math.sin(dist*4.55),n=Math.sin(dist*3.26+.45)
 camera.rotation.x+=base+bounded42(m*(v*.000022+.0068*mix)+r.bounceSpeed*.009,-.008,.008)
 camera.rotation.z+=bounded42(n*(v*.000009+.0048*mix)+number42(r.roadRollSpeed42)*.012,-.006,.006)
 camera.position.y+=bounded42(m*mix*.012,-.007,.007)
}
const electric42=id=>id===8||id===13||id===23
function energyDelta42(e){
 const {ev,engine,throttle,brake,flat,rough,grade,moving,dt}=e
 const load=bounded42(number42(e.load),0,.8),speed=bounded42(number42(e.speed),0,45)
 const acceleration=bounded42(number42(e.accel),-11,6)
 const scale=e.heavy?1.13:1
 const caps=bounded42(number42(grade),-.18,.18)
 const steer=Math.abs(number42(e.steer))
 const up=Math.max(0,caps),down=Math.max(0,-caps)
 // Engine/accessory baseline remains small and applies at idle.
 const idle=engine?(ev?.00047:.0022)*dt:0
 if(!moving||!engine)return {use:idle,recover:0}
 const pace=(speed/16)**2
 const surface=(rough?.23:0)+(flat?.34:0)+steer*.09
 const accel=Math.max(0,acceleration-(ev?.17:.28))
 const harsh=Math.max(0,acceleration-2.45)
 const road=(ev?.00102:.00138)*(1+1.02*load+surface)+(ev?.00062:.00084)*pace
 const work=(ev?.00049:.00064)*accel*(1+load*1.7)+(ev?.00015:.00027)*harsh**1.22
 const climb=(ev?.0068:.0096)*up*(1+load*1.8)
 const steady=throttle?1:.36
 const use=idle+moving*scale*(road*steady+work*(throttle?1:.10)+climb)
 // EV coast/brake regeneration is partial and only for energy actually available
 // from deceleration or downhill travel; a curb impact or parking brake isn't regen.
 const recover=ev&&!throttle&&!e.impact&&speed>1.6?moving*Math.min(.0026,
   (Math.max(0,-acceleration-.19)*(brake>0?.00038:.00022)+down*.0032)*(1+.33*load)):0
 return {use,recover}
}
function stepEconomy42(r,grade,throttle,brake,dt,prev,oldSpeed){
 const speed=Math.abs(number42(r.v))
 if(lesson){
  // School exercises retain the original method and don't affect trip averages.
  r.fuel=Math.max(0,number42(r.fuel,100)-dt*(r.engine?.0009:0)-dt*speed*(throttle?.00372:.00135)*(r.loaded?1.09:.91)*(1+Math.abs(number42(r.steer))*.3+Math.max(0,number42(grade))*2+(r.flat?.3:0)))
  return
 }
 const raw=Math.hypot(r.x-prev.x,-r.s-prev.z)
 const moving=Number.isFinite(raw)&&raw<=Math.max(1.5,oldSpeed*dt*3)?Math.min(raw,(oldSpeed+speed+1)*.5*dt):0
 const ev=electric42(modelID())
 const d=energyDelta42({ev,engine:r.engine,throttle,brake,flat:r.flat,rough:r.loose11,grade:r.rev?-grade:grade,moving,dt,load:load26(r),
  speed:(speed+oldSpeed)*.5,accel:r.acc13,steer:r.steer,heavy:heavy17(),impact:r.hand||r.cool>.5})
 const drivetrainLoad48=typeof d48active==='function'&&d48active()&&!ev?1+Math.max(0,number42(r.engineLoad48)-.8)*.12+Math.max(0,number42(r.rpm48)/(heavy17()?2700:5200)-.62)*.07:1
 const tank=bounded42(number42(r.fuel,100),0,100),used=Math.min(tank,d.use*drivetrainLoad48)
 const recovered=Math.min(100-tank+used,d.recover)
 r.fuel=bounded42(tank-used+recovered,0,100)
 if(!used&&!recovered&&!moving)return
 r.economyM42=number42(r.economyM42)+moving
 r.economyUse42=number42(r.economyUse42)+used
 r.economyRegen42=number42(r.economyRegen42)+recovered
}
function economyReport42(r){
 const used=number42(r.economyUse42),recovered=number42(r.economyRegen42),km=number42(r.economyM42)/1000,ev=electric42(modelID())
 if(!used&&!recovered)return ''
 let out=line(ev?L('Charge used','खपत चार्ज'):L('Fuel used','खपत इन्धन'),used.toFixed(2)+'%')
 if(ev)out+=line(L('Charge recovered','फिर्ता चार्ज'),recovered.toFixed(2)+'%')
 if(km>=.15)out+=line(L('Average net use','औसत खुद खपत'),((used-recovered)/km).toFixed(2)+'% / km')
 return out
}

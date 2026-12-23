// A terminal service transfer: the road rig is parked at its assigned freight
// bay and its actual current job is held while a local articulated rig can
// uncouple and re-couple. No money, cargo or route position changes in this bay.
// The road engine's combined collider remains untouched; roadside separation
// outside this enclosed transfer is deliberately unsupported.
function rigEligible52(r,id,near){
 return id===5&&!!near&&!!r?.network&&!!r?.contract&&!r.free&&!r.failed&&!r.pump11&&!r.handling&&!r.deck29&&!!r.hand&&Number.isFinite(r.v)&&Math.abs(r.v)<.12&&r.contract.order?.[r.contract.index]===r.goal
}
function rigNear52(r){
 return !!r?.network&&!!r.contract&&Number.isInteger(r.goal)&&!!lots[r.goal]&&r===tr&&r===state.trip&&isWorld()&&terminal9()===r.goal&&guide8().near
}
function rigPauseRows52(){
 const r=state.trip;
 if(mode!=='pause'||!r||lesson||!rigEligible52(r,modelID(),rigNear52(r)))return [];
 return [[L('Trailer service bay','ट्रेलर सेवा केन्द्र'),'startRig52()']]
}
function rigNew52(r){
 const s=couplingNew49();
 s.tractor={x:0,z:-4.35,yaw:0,v:0,park:true};
 s.trailer={x:0,z:-3,yaw:0,attached:true,park:false,legs:false};
 s.stage=2;s.rig52={trip:r,detached:false,clear:false,recoupled:false};
 s.msg='Rig parked in freight service bay. Set trailer brake, lower legs, then unlock kingpin.';
 return s
}
function rigProgress52(s){
 if(!s?.rig52)return;
 const op=s.rig52,u=s.trailer;
 if(!u.attached)op.detached=true;
 if(s.stage===4&&op.detached&&!u.attached){
  op.clear=true;s.stage=0;s.msg='Tractor clear. Release tractor brake and reverse back to pin. Stop and lock kingpin.';
 }
 if(op.clear&&u.attached){op.recoupled=true;if(rigReturnable52(s))s.msg='Kingpin locked and secured. Return to shift to complete service.';else if(!u.park&&!u.legs)s.msg='Stop and apply tractor parking brake before returning.';else s.msg='Re-coupled. Raise legs, release trailer brake. Tractor parked and stopped to return.'}
}
function rigReturnable52(s){
 return !!(s?.rig52?.clear&&s.rig52.recoupled&&s.trailer.attached&&!s.trailer.legs&&!s.trailer.park&&s.tractor.park&&Math.abs(s.tractor.v)<.12&&couplingMetrics49(s).gap<.001&&couplingClear49(s.tractor,s.trailer))
}
function rigRecord52(r,s){
 if(r!==s?.rig52?.trip||s.rig52.recorded||!rigReturnable52(s))return false;
 s.rig52.recorded=true;
 r.couplings52=Math.min(999,Math.max(0,Number.isSafeInteger(r.couplings52)?r.couplings52:0)+1);return true
}
function startRig52(){
 const r=state.trip;
 if(mode!=='pause'||lesson||!rigEligible52(r,modelID(),rigNear52(r)))return main35();
 couplingUI49();closePanel();for(const id of ['menu','opts','pager','shade','hud','extras','dash32'])show(id,false);
 mode='trailer49';mute();show('trailerPractice49',true);
 trailerYard49=rigNew52(r);trailerYard49.last=performance.now();couplingScene49(trailerYard49);
 $('tr49exit').textContent='Return to shift';$('tr49reset').textContent='Reset bay';$('tr49exit').parentNode.querySelector('b').textContent='Freight trailer service bay';
}
function resetRig52(){
 const old=trailerYard49,r=old?.rig52?.trip;
 if(!r||r!==state.trip)return;
 old.scene.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});
 trailerYard49=rigNew52(r);trailerYard49.last=performance.now();couplingScene49(trailerYard49);
 trailerYard49.msg='Bay reset safely; original road rig remains attached. Complete the cycle or return without service.';
}
function exitRig52(){
 const s=trailerYard49;
 if(!s?.rig52)return false;
 // A pristine/reset attached rig may exit without service credit; after
 // detachment a return requires the full realign/lock sequence.
 const untouched=!s.rig52.detached&&s.trailer.attached&&!s.trailer.legs&&!s.trailer.park&&s.tractor.park&&Math.abs(s.tractor.v)<.12;
 if(!untouched&&!rigReturnable52(s)){
  s.msg='Attach trailer, raise legs, release trailer brake and park tractor before returning (or reset bay).';return true
 }
 if(s.rig52.trip!==state.trip){s.msg='Original shift changed; reset the bay.';return true}
 rigRecord52(state.trip,s);
 s.scene.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});trailerYard49=null;
 show('trailerPractice49',false);show('hud',true);mode='pause';now=performance.now();save();main35();return true
}

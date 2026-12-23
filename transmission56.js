// Model-class transmission timbre and temporary RPM release around a shift.
// Recorded baseline samples remain unchanged; shift transient is synthetic.
const shiftState56=new WeakMap();
function soundProfile56(id,kind){
 if([8,13,23].includes(id))return {ev:true,ratio:1,shiftHz:0,decay:0};
 if([11,12].includes(id))return {ev:false,ratio:1.10,shiftHz:158,decay:.15};
 if(kind===2)return {ev:false,ratio:.86+(id%3)*.025,shiftHz:68+(id%3)*5,decay:.24};
 if(kind===1)return {ev:false,ratio:.92+(id%4)*.018,shiftHz:93+(id%4)*5,decay:.21};
 return {ev:false,ratio:1.02+(id%3)*.022,shiftHz:132+(id%3)*6,decay:.16};
}
function shiftTransition56(r,gear,clock,profile){
 if(!r||!Number.isFinite(gear)||!Number.isFinite(clock)||profile.ev)return {dip:0,changed:false};
 const prev=shiftState56.get(r);
 if(!prev||clock<prev.clock){shiftState56.set(r,{gear,clock,change:-100});return {dip:0,changed:false};}
 const changed=gear!==prev.gear&&gear>0&&prev.gear>0;
 if(changed)prev.change=clock;
 prev.gear=gear;prev.clock=clock;
 const t=Math.max(0,clock-prev.change);
 return {dip:Math.max(0,1-t/profile.decay),changed};
}
function clickShift56(profile,vol){
 try{
  if(!ctx||ctx.state!=='running'||!(vol>0))return;
  const o=ctx.createOscillator(),g=ctx.createGain(),f=ctx.createBiquadFilter(),t=ctx.currentTime;
  o.type='triangle';o.frequency.setValueAtTime(profile.shiftHz*2.2,t);o.frequency.exponentialRampToValueAtTime(profile.shiftHz,t+.085);
  f.type='lowpass';f.frequency.value=420;g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(Math.min(.032,vol),t+.009);g.gain.exponentialRampToValueAtTime(.001,t+.12);
  o.connect(f);f.connect(g);g.connect(ctx.destination);o.start();o.stop(t+.13);o.onended=()=>{o.disconnect();f.disconnect();g.disconnect()};
 }catch{}
}
function soundTransmission56(mix,r,id,kind){
 if(!r||!r.engine||walking)return;
 const p=soundProfile56(id,kind);if(p.ev||!mix.clip)return;
 const gear=r.rev?-1:state.gears?r.gear:r.autoGear48||1;
 const q=shiftTransition56(r,gear,r.clock,p);
 mix.rate=Math.max(.70,Math.min(2.13,mix.rate*p.ratio*(1-.13*q.dip)));
 mix.engine*=1-.16*q.dip;
 if(q.changed&&Math.abs(r.v)>.4)clickShift56(p,.045*mix.engine*(cam===1&&!windowDown?1:.64)*(talking20()?.3:1));
}

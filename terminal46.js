// Dispatch board at existing mapped bays. Platform numbers are virtual game
// dispatch assignments (not claimed actual surveyed stand positions).
function terminalSlots46(stop){
 const n=lots[stop]?.num;
 return [7,27,121,155,15,20,0].includes(n)?4:lots[stop]?.area?3:2;
}
function platform46(origin,goal,type=state.k){
 return 1+Math.abs((origin*17+goal*7+type*3)%terminalSlots46(origin));
}
function dispatchSlot46(origin,goal,type=state.k,h=scheduleHour39()){
 const phase=phaseSchedule39(h),platform=platform46(origin,goal,type),minute=((Math.round(h*60)%1440)+1440)%1440;
 const offset=((origin+platform*3)%phase.headway);
 const next=(Math.ceil((minute-offset)/phase.headway)*phase.headway+offset);
 return {platform,hour:(next%1440)/60,wait:Math.max(0,next-minute),headway:phase.headway};
}
function terminalAssignment46(c,h=scheduleHour39(),type=state.k){
 if(!c||!Array.isArray(c.order)||c.order.length<2||type===2||c.taxi21||c.service24)return null;
 const rows=c.order.map((origin,index)=>({stop:origin,platform:platform46(origin,c.order[Math.min(c.order.length-1,index+1)],type)}));
 const slot=dispatchSlot46(c.origin??c.order[0],c.goal??c.order.at(-1),type,h);
 return {rows,departure:c.depart39?.hour??slot.hour,wait:c.depart39?0:slot.wait,headway:slot.headway};
}
function attachTerminal46(r){
 if(!r?.network||!r.contract||r.free||freight9()||r.contract.terminal46)return;
 const a=terminalAssignment46(r.contract,scheduleHour39(r));
 if(a){a.clock46=num46(r.clock);r.contract.terminal46=a;}
}
function terminalQueue46(r){
 const c=r?.contract,a=c?.terminal46;
 if(!a||!Number.isInteger(c.index)||!a.rows?.[c.index])return null;
 const p=r.serviceQueue39?.index===c.index?r.serviceQueue39:servicePlan39(r);
 return {stop:c.order[c.index],platform:a.rows[c.index].platform,board:p.board,leave:p.leave,depart:c.index===0?a.departure:c.depart39?c.depart39.hour+(c.depart39.offsets[c.index]||0)/hourSeconds39:null};
}
function terminalHUD46(r){
 if(lesson||walking)return;
 const q=terminalQueue46(r);
 if(!q)return;
 const el=$('condition');
 if(el)el.innerHTML+='<br>'+L('Platform ','प्लेटफर्म ')+q.platform+' · '+L('Waiting ','पर्खिरहेका ')+q.board+(q.depart==null?'':' · '+formatTime39(q.depart));
}
function terminalTripBoard46(){
 const r=state.trip,c=r?.contract,a=c?.terminal46;
 if(!r||!a)return main35();
 grid(L('Current terminal dispatch','हालको टर्मिनल तालिका'),line(L('Assigned departure','तोकिएको प्रस्थान'),formatTime39(a.departure))+
 a.rows.map((x,i)=>line((c.index===i?'▶ ':'')+stopName(x.stop),L('Platform ','प्लेटफर्म ')+x.platform+(c.index===i?' · '+L('Current','हाल'):''))).join('')+
 '<p>'+L('Use the marked bay for your assigned game platform. Departures are published game times, not real traffic schedules.','तोकिएको खेल प्लेटफर्मको बस स्टप प्रयोग गर्नुहोस्।')+'</p>',
 [[L('Back','फर्कनुहोस्'),'main35()']]);
}
function mappedTerminals46(){
 const mapped=typeof first27==='number'?[7,27,121,155,0,15,20,13,85,38,108,137].map(n=>first27+n).filter(i=>lots[i]):[];
 return mapped.length?mapped:[0,1,2,4,6,8,10,14,15,20].filter(i=>lots[i]);
}
function terminalBase46(){
 if(state.trip)return terminalTripBoard46();
 grid(L('Choose terminal','टर्मिनल छान्नुहोस्'),L('Mapped Valley terminal stops, with simulated dispatch times.','उपत्यकाका नक्सामा रहेका बिसौनी र खेल तालिका।'),mappedTerminals46().map(i=>[stopName(i),'state.dispatchBase46='+i+';save();terminalBoard46()']).concat([[L('Back','फर्कनुहोस्'),'terminalBoard46()']]));
}
function terminalBoard46(){
 if(state.trip)return terminalTripBoard46();
 if(freight9())return board9();
 const all=mappedTerminals46(),origin=all.includes(state.dispatchBase46)?state.dispatchBase46:all[0];
 const targets=all.filter(i=>i!==origin), h=scheduleHour39();
 grid(L('Terminal departure board','टर्मिनल प्रस्थान तालिका'),stopName(origin)+' · '+formatTime39(h)+'<br>'+L('Select a published service; accept to drive to the marked terminal bay. Times and platforms are simulated.','प्रकाशित सेवा छान्नुहोस्। तालिका खेलको हो।'),[
 ...targets.map(i=>{const slot=dispatchSlot46(origin,i,state.k,h),count=freight9()?0:demand24(origin,i);return [formatTime39(slot.hour)+' · P'+slot.platform+' · '+stopName(i)+(freight9()?'':' · '+count+' / '+car().load),'job35('+origin+','+i+')']}),
 [L('Change terminal','टर्मिनल बदल्नुहोस्'),'terminalBase46()'],[L('Back','फर्कनुहोस्'),'work35()']]);
}
function terminalOffer46(c){
 const a=terminalAssignment46(c);
 return a?line(L('Departure','प्रस्थान'),formatTime39(a.departure))+line(L('Assigned game platform','तोकिएको खेल प्लेटफर्म'),a.rows[0].platform)+line(L('Waiting passengers','पर्खिरहेका यात्रु'),c.count):'';
}
function terminalDepart46(r){
 const c=r?.contract,a=c?.terminal46;
 if(!a||c.index!==0||r.loaded||a.departed46)return false;
 // Boarding automatically holds until the advertised departure, using
 // simulated time only. Avoid imposing an actual wall-clock wait or
 // resetting an already commenced timed-line contract.
 if(!c.depart39){
  const elapsed=Math.max(0,num46(r.clock)-num46(a.clock46));
  const wait=Math.max(0,a.wait*hourSeconds39/60-elapsed);
  r.clock=num46(r.clock)+wait;
 }
 a.departed46=true;
 return true;
}

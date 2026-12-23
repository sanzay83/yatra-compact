// The city, timetable and traffic share a simulation clock. Menus, pause and
// application suspension never move the clock by real-world elapsed time.
const hourSeconds39=15;
const wrapHour39=n=>((n%24)+24)%24;
const validHour39=n=>Number.isFinite(n)&&n>=0&&n<24;
function scheduleTrip39(){
 if(state.trip)return state.trip;
 return mode==='result'?tr:null;
}
function autoSchedule39(r=scheduleTrip39()){
 return (r?.contract?.depart39&&validHour39(r.contract.depart39.hour))||state.time===3;
}
function scheduleHour39(r=scheduleTrip39()){
 if(r?.contract?.depart39&&validHour39(r.contract.depart39.hour))
  return wrapHour39(r.contract.depart39.hour+Math.max(0,r.serviceMS32||0)/(1000*hourSeconds39));
 if(state.time===3){
  const base=validHour39(r?.hourBase39)?r.hourBase39:r?12:validHour39(state.hour39)?state.hour39:12;
  return wrapHour39(base+Math.max(0,r?.clock||0)/hourSeconds39);
 }
 return [13,8,23][state.time]??13;
}
function startSchedule39(r){
 if(!r)return;
 if(typeof beginBusiness46==='function')beginBusiness46(state,r);
 // Migrate old resumed jobs using the preexisting noon-based clock.
 if(!validHour39(r.hourBase39))r.hourBase39=r.clock>0?12:validHour39(state.hour39)?state.hour39:12;
}
function persistSchedule39(){
 const r=scheduleTrip39();
 if(typeof persistBusiness46==='function')persistBusiness46(state,r);
 if(r&&autoSchedule39(r)&&!lesson)state.hour39=scheduleHour39(r);
}
function phaseSchedule39(hour=scheduleHour39()){
 const h=wrapHour39(hour),peak=h>=7&&h<9.5||h>=16&&h<19;
 if(peak)return {name:'Peak',np:'व्यस्त समय',traffic:1.34,demand:1.25,queue:5,headway:15};
 if(h<5.5||h>=22)return {name:'Night',np:'रात',traffic:.52,demand:.53,queue:2,headway:60};
 if(h<7||h>=19)return {name:'Quiet',np:'शान्त समय',traffic:.76,demand:.77,queue:3,headway:30};
 return {name:'Daytime',np:'दिउँसो',traffic:1,demand:1,queue:4,headway:20};
}
function rushHours39(r=scheduleTrip39()){return phaseSchedule39(scheduleHour39(r)).name==='Peak'}
function schoolHours39(r=scheduleTrip39()){
 const h=scheduleHour39(r);
 return h>=6.75&&h<8.75||h>=14.5&&h<16.5;
}
function trafficFactor39(r=scheduleTrip39()){return phaseSchedule39(scheduleHour39(r)).traffic}
function demandScale39(r=scheduleTrip39()){return phaseSchedule39(scheduleHour39(r)).demand}
function formatTime39(h){
 const n=((Math.round(h*60)%1440)+1440)%1440;
 return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
}
function scheduleLabel39(r=scheduleTrip39()){
 const h=scheduleHour39(r),p=phaseSchedule39(h);
 return formatTime39(h)+' · '+L(p.name,p.np);
}
function scheduleHUD39(r){
 if(lesson)return;
 if(typeof terminalHUD46==='function')terminalHUD46(r);
 const el=$('condition');if(el)el.innerHTML+='<br>'+scheduleLabel39(r);
 if((r?.handling>0||boarding>0)&&r?.serviceQueue39){
  const q=r.serviceQueue39,parts=[];
  if(q.leave)parts.push(L('Leaving','ओर्लँदै')+' '+q.leave);
  if(q.board)parts.push(L('Boarding','चढ्दै')+' '+q.board);
  if(parts.length)$('dest').textContent=parts.join(' · ');
 }
}
function departureHour39(line,h=scheduleHour39()){
 // Choose the next published virtual departure; accepting sets game time.
 const p=phaseSchedule39(h),n=Math.ceil(h*60-.00001),offset=(line*5)%p.headway;
 return wrapHour39((Math.ceil((n-offset)/p.headway)*p.headway+offset)/60);
}
function serviceTimes39(legs){
 const offsets=[0];
 for(const d of legs)offsets.push(offsets.at(-1)+Math.ceil(12+Math.max(0,d)/7.65));
 return offsets;
}
function departureStamp39(plan,j){
 return formatTime39(plan.hour+(plan.offsets[j]||0)/hourSeconds39);
}
function lineBoardForecast39(r,c,index=c.index){
 const end=c.order.length-1,limit=Math.max(0,Math.floor(car().load));
 const held=Array.isArray(r.pass28)?r.pass28.filter(j=>Number.isInteger(j)&&j>index&&j<=end):[];
 if(index>=end)return 0;
 const request=c.requests28?.includes(c.order[index]);
 const base=request?1+index%3:1+Math.floor(limit*(index? .12+.29*((index*13+c.line28)%7)/7:.62));
 return Math.max(0,Math.min(Math.max(0,limit-held.length),Math.round(base*demandScale39(r))));
}

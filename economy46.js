// All rates and duty rules are fictional simulation values. The monotonic
// business clock counts only elapsed in-game shifts, never offline wall time.
const rosters46=[
 {label:['Flexible','लचिलो'],start:0,end:24,cap:Infinity},
 {label:['Morning · 05:00–13:00','बिहान · ०५–१३'],start:5,end:13,cap:3},
 {label:['Afternoon · 13:00–21:00','दिउँसो · १३–२१'],start:13,end:21,cap:3},
 {label:['Night · 21:00–05:00','रात · २१–०५'],start:21,end:5,cap:3}
];
function num46(n,fallback=0){return Number.isFinite(n)?n:fallback}
function businessAge46(s,r){
 const base=Math.max(0,num46(s.businessAge46));
 if(!r||!Number.isFinite(r.businessStart46))return base;
 return Math.max(base,r.businessStart46+Math.max(0,num46(r.clock))/hourSeconds39);
}
function beginBusiness46(s,r){
 if(!r||lesson)return;
 if(!Number.isFinite(r.businessStart46))
  r.businessStart46=businessAge46(s)-Math.max(0,num46(r.clock))/hourSeconds39;
}
function persistBusiness46(s,r){
 if(!r||lesson)return;
 s.businessAge46=businessAge46(s,r);
}
function roster46(v){return rosters46[v?.roster46]||rosters46[0]}
function setRoster46(s,id,index){
 const v=s.owned?.[id];
 if(s.trip||!s.firm||!v?.driver||!Number.isInteger(index)||!rosters46[index])return false;
 v.roster46=index;return true;
}
function rosterDuty46(v,s,r,h){
 const roster=roster46(v),hour=((num46(h,12)%24)+24)%24;
 const open=roster.start<roster.end?hour>=roster.start&&hour<roster.end:hour>=roster.start||hour<roster.end;
 const day=Math.floor(businessAge46(s,r)/24);
 const count=v?.dutyDay46===day?Math.max(0,num46(v.dutyCount46)):0;
 return {open,count,day,eligible:open&&count<roster.cap,status:!open?'off':count>=roster.cap?'rest':'ready'};
}
function markDuty46(v,duty){
 v.dutyDay46=duty.day;v.dutyCount46=duty.count+1;
}
function market46(s,r,h){
 const hour=Number.isFinite(h)?h:typeof scheduleHour39==='function'?scheduleHour39(r):12;
 const phase=phaseSchedule39(hour),day=Math.floor(businessAge46(s,r)/24);
 const cycle=[1,.96,1.05,.99,1.08,.94,1.02][day%7];
 return {hour,day,phase:phase.name,traffic:phase.traffic,demand:phase.demand,
  fares:Math.max(.85,Math.min(1.2,(.92+phase.demand*.08)*cycle*(phase.name==='Peak'?1.09:phase.name==='Night'?.95:1))),
  fuel:[.98,1.01,1.04,1,1.06,.95,1.02][day%7],
  wages:phase.name==='Night'?1.16:phase.name==='Peak'?1.08:1};
}
function livingEconomy46(){
 const m=market46(state,state.trip),rows=state.owned.flatMap((v,i)=>{
  if(!v?.driver)return [];
  const duty=rosterDuty46(v,state,state.trip,m.hour),name=roster46(v);
  const status=v.off10?L('Resting','विश्राम'):duty.status==='off'?L('Off duty','काम बाहिर'):duty.status==='rest'?L('Duty quota reached','कोटा पूरा'):L('Ready','तयार');
  return [line(modelName(i),L(...name.label)+' · '+status)];
 });
 const pct=n=>Math.round(n*100)+'%';
 grid(L('Living economy','जीवित अर्थतन्त्र'),line(L('Simulation day','खेलको दिन'),m.day+1)+line(L('Market time','बजार समय'),formatTime39(m.hour))+
 line(L('Passenger demand','यात्रु माग'),pct(m.demand))+line(L('New fares','नयाँ भाडा'),pct(m.fares))+line(L('Operating fuel rate','इन्धन दर'),pct(m.fuel))+line(L('Staff wage rate','चालक तलब दर'),pct(m.wages))+
 '<p>'+L('Fares are fixed when a job is accepted, and company staff settle once per completed paid shift. Scheduled staff can finish up to 3 jobs per game day; flexible drivers keep the legacy unrestricted service.','काम लिँदा भाडा निर्धारण हुन्छ। तालिकाका चालकले दिनमा तीन यात्रा गर्न सक्छन्।')+'</p>'+
 rows.join(''),[[L('Company & fleet','कम्पनी र सवारी'),'company38()'],[L('Back','फर्कनुहोस्'),'driver35()']]);
}
function rosterMenu46(id,page=0){
 const v=state.owned?.[id];if(!v?.driver)return companyVehicle38(id,page);
 const h=scheduleHour39(),d=rosterDuty46(v,state,state.trip,h);
 grid(L('Staff duty schedule','चालक कार्यतालिका'),line(L('Driver vehicle','चालकको सवारी'),modelName(id))+line(L('Current time','हालको समय'),formatTime39(h))+line(L('Completed jobs this game day','आज पूरा यात्रा'),d.count)+
 '<p>'+L('Staff work only inside their assigned windows and need a mechanical condition of at least 35% and operating reserve.','तोकिएको समयमा मात्र काम, ३५% अवस्था र नगद आवश्यक।')+'</p>',[
 ...(!state.trip?rosters46.map((x,i)=>[L(...x.label)+(roster46(v)===x?' ✓':''),'chooseRoster46('+id+','+page+','+i+')']):[]),
 [L('Back','फर्कनुहोस्'),'companyVehicle38('+id+','+page+')']]);
}
function chooseRoster46(id,page,index){if(mode==='menu'&&setRoster46(state,id,index))save();rosterMenu46(id,page)}

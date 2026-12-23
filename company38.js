// Company dispatch and passenger experience. Values are fictional game rupees.
const companyPlans38=[
 {name:['Local service','स्थानीय सेवा'],distance:0,revenue:1,wage:240},
 {name:['Express service','द्रुत सेवा'],distance:2,revenue:1.08,wage:350},
 {name:['Economy service','किफायती सेवा'],distance:-1,revenue:.96,wage:185}
];
const staffHire38=2000,staffReserve38=350;
const n38=(x,otherwise=0)=>Number.isFinite(x)?x:otherwise;
const clip38=(v,a,b)=>Math.min(b,Math.max(a,v));
const whole38=x=>Math.round(n38(x));
function dispatchPlan38(v){return companyPlans38[v?.dispatch38]||companyPlans38[0]}
function fleetBook38(s){return s.company38&&typeof s.company38==='object'&&!Array.isArray(s.company38)?s.company38:(s.company38={})}
function hiredStaff38(s,id){
 const v=s.owned?.[id];if(!s.firm||s.trip||!v||v.driver||n38(s.cash)<staffHire38)return false;
 s.cash-=staffHire38;v.driver=true;v.off10=false;v.dispatch38=0;
 const b=fleetBook38(s);b.hiring=n38(b.hiring)+staffHire38;return true;
}
function assignStaff38(s,id,plan){
 const v=s.owned?.[id];if(!s.firm||s.trip||!v?.driver||!Number.isInteger(plan)||!companyPlans38[plan])return false;
 v.dispatch38=plan;return true;
}
function restStaff38(s,id){
 const v=s.owned?.[id];if(!s.firm||s.trip||!v?.driver)return false;
 v.off10=!v.off10;return true;
}
function serviceCost38(v){return Math.max(0,Math.ceil((100-clip38(n38(v?.condition32,v?.used?73:100),0,100))*13))}
function serviceStaff38(s,id){
 const v=s.owned?.[id],cost=serviceCost38(v);
 if(!s.firm||s.trip||!v||!cost||n38(s.cash)<cost)return false;
 s.cash-=cost;v.condition32=100;
 const b=fleetBook38(s);b.workshop=n38(b.workshop)+cost;return true;
}
function staffQuote38(s,id,v,type,sequence=1,r=null){
 const plan=dispatchPlan38(v),km=Math.max(2,3+(sequence+3*id)%7+plan.distance);
 const condition=clip38(n38(v.condition32,v.used?73:100),0,100);
 const demand=clip38(.84+n38(s.rep,50)*.003+((sequence+7*id)%5)*.035,.8,1.16);
 const reputationFactor=typeof companyRep45==='function'?1+(companyRep45(s)-50)*.0015:1;
 const market=typeof market46==='function'?market46(s,r):{fares:1,fuel:1,wages:1};
 let gross=Math.round(km*([175,260,220][type]||175)*plan.revenue*demand*reputationFactor*market.fares);
 const fuel=Math.round(km*([39,71,67][type]||39)*([8,13,23].includes(id)?.48:1)*market.fuel);
 let reserve=Math.round(km*(8+(100-condition)*.20));
 let wages=Math.round(plan.wage*market.wages),wear=1;
 if(typeof staffAdjust48==='function')({gross,wages,reserve,wear}=staffAdjust48(s,type,condition,km,gross,wages,reserve));
 const margin=gross-fuel-wages-reserve;
 const loan=Math.min(Math.max(0,whole38(v.due)),Math.max(0,Math.floor(margin*.25)));
 const q={id,km,gross,fuel,wages,reserve,loan,net:margin-loan,wear};
 return typeof staffMarket50==='function'?staffMarket50(s,id,v,type,q):q;
}
function getPassengerRun38(r){return r.passenger38&&typeof r.passenger38==='object'&&!Array.isArray(r.passenger38)?r.passenger38:(r.passenger38={})}
function settleFleet38(s,r,current,models){
 const row={jobs:0,gross:0,fuel:0,wages:0,reserve:0,loan:0,net:0,held:0,offDuty:0,details:[]};
 if(!r||r.free||!s.firm||!Array.isArray(s.owned))return row;
 const b=fleetBook38(s),sequence=whole38(s.done)+1;
 // Both the saved shift serial and the individual trip marker prevent double settlement.
 if(r.fleetSettled38||n38(b.lastShift)>=sequence)return row;
 r.fleetSettled38=sequence;b.lastShift=sequence;
 let cash=n38(s.cash);
 s.owned.forEach((v,id)=>{
  if(!v?.driver||v.off10||id===current||!models?.[id])return;
  const duty=typeof rosterDuty46==='function'?rosterDuty46(v,s,r,scheduleHour39(r)):null;
  if(duty&&!duty.eligible){row.offDuty++;return;}
  if(typeof staffReady50==='function'&&!staffReady50(s,v,r)){row.held++;return;}
  const work=staffQuote38(s,id,v,models[id][2],sequence,r);
  if(n38(v.condition32,v.used?73:100)<35||cash<staffReserve38||cash+work.net<staffReserve38){row.held++;return;}
  cash+=work.net;v.due=Math.max(0,n38(v.due)-work.loan);
  v.meters=n38(v.meters)+work.km*1000;v.jobs=whole38(v.jobs)+1;
  v.condition32=Math.max(0,n38(v.condition32,v.used?73:100)-work.km*.055*(work.wear??1));
  if(duty)markDuty46(v,duty);
  row.jobs++;for(const k of ['gross','fuel','wages','reserve','loan','net'])row[k]+=work[k];
  row.details.push(work);
 });
 if(row.jobs||row.held||row.offDuty){
  b.totals??={};
  for(const k of ['jobs','gross','fuel','wages','reserve','loan','net'])b.totals[k]=n38(b.totals[k])+row[k];
  b.last={...row,sequence};
 }
 return row;
}
function samplePassenger38(r,dt,v){
 if(!r||r.free||!r.loaded||!Number.isFinite(dt)||dt<=0)return;
 const p=getPassengerRun38(r),s=Math.min(.25,dt),speed=Math.abs(n38(v));
 p.time=n38(p.time)+s;
 if(speed>3&&n38(r.acc13)<-4.36)p.brake=n38(p.brake)+s;
 if(speed*Math.abs(n38(r.yawRate,n38(r.steer)*speed*.046))>4.4)p.turn=n38(p.turn)+s;
 if(n38(r.mud13)>.8)p.dirt=n38(p.dirt)+s;
 const damage=n38(r.damage);
 if(p.lastDamage!=null&&damage>p.lastDamage+.5)p.hits=whole38(p.hits)+1;
 p.lastDamage=damage;
}
function passengerReport38(r,d={}){
 const p=r?.passenger38||{},total=n38(p.time),sec=k=>Math.max(0,n38(p[k]));
 const comfort=clip38(whole38(Math.min(n38(r?.comfort,100),n38(r?.care31,100))),0,100);
 const smooth=clip38(Math.round(100-16*sec('hits')-(total?135*(sec('brake')+sec('turn'))/total:0)),0,100);
 const clean=clip38(Math.round(100-(total?62*sec('dirt')/total:0)-(n38(r?.mud13)>.8?12:0)),0,100);
 const score=clip38(Math.round(.65*n38(d.service31,comfort)+.24*smooth+.11*clean),0,100);
 const timing=d.timing32, issues=[sec('hits')*3,sec('brake'),sec('turn'),sec('dirt')*.25];
 const main=issues.indexOf(Math.max(...issues));
 const stars=clip38(Math.round(score/20),1,5);
 return {score,stars,comfort,smooth,clean,boarded:r?.contract?.taxi21?1:(Array.isArray(r?.manifest)?r.manifest.length:0),timing,
  tip:issues[main]>0?main+1:0,seconds:Math.round(total)};
}
function finishPassenger38(s,r,d,eligible=true){
 if(!eligible||!r||r.free||!d)return null;
 if(d.passenger38)return d.passenger38;
 const report=passengerReport38(r,d);
 d.passenger38=report;d.stars11=report.stars;
 const sequence=whole38(s.done)+1;
 let a=s.passengerHistory38;
 if(!a||typeof a!=='object'||Array.isArray(a))a=s.passengerHistory38={};
 if(n38(a.last)<sequence){
  a.last=sequence;a.jobs=whole38(a.jobs)+1;a.score=n38(a.score)+report.score;a.stars=n38(a.stars)+report.stars;a.recent=report.score;
 }
 return report;
}
function fleetStatement38(x){
 if(!x?.jobs&&!x?.held&&!x?.offDuty)return '';
 return (x.jobs?line(L('Staff jobs','चालकका यात्रा'),x.jobs)+line(L('Staff fares','चालकको भाडा'),money(x.gross))+
 line(L('Staff wages included','चालकको तलब समावेश'),money(-x.wages))+line(L('Staff fuel & maintenance included','इन्धन र मर्मत समावेश'),money(-(x.fuel+x.reserve)))+
 (x.loan?line(L('Staff loan payments included','ऋणको किस्ता समावेश'),money(-x.loan)):''):'')+
 (x.held?line(L('Vehicles held for cash or repairs','नगद वा मर्मतका लागि रोकिएका सवारी'),x.held):'')+
 (x.offDuty?line(L('Staff outside duty window or resting','कामको समय बाहिर वा विश्राम'),x.offDuty):'');
}
function passengerStatement38(d){
 const r=d?.passenger38;if(!r)return '';
 const tip=[L('No major issues','ठूलो समस्या छैन'),L('Avoid impacts','ठक्करबाट बच्नुहोस्'),L('Brake progressively','बिस्तारै ब्रेक गर्नुहोस्'),L('Ease off before bends','मोडअघि गति घटाउनुहोस्'),L('Keep the vehicle clean','सवारी सफा राख्नुहोस्')][r.tip];
 return line(L('Passenger experience','यात्रु अनुभव'),r.score+'/100')+
 line(L('Ride smoothness','यात्राको सहजता'),r.smooth+'/100')+line(L('Vehicle cleanliness','सवारीको सफाइ'),r.clean+'/100')+
 (r.boarded?line(L('Boardings recorded','यात्रु चढेको अभिलेख'),r.boarded):'')+line(L('Passenger feedback','यात्रुको प्रतिक्रिया'),tip);
}
function company38(page=0){
 const list=state.owned.flatMap((v,i)=>v?[i]:[]),b=state.company38||{},t=b.totals||{},a=state.passengerHistory38||{};
 const count=list.filter(i=>state.owned[i].driver).length;
 page=clip38(whole38(page),0,Math.max(0,Math.ceil(list.length/5)-1));
 const desc=line(L('Balance','मौज्दात'),money(state.cash))+
 line(L('Staffed fleet','चालक भएका सवारी'),count+'/'+list.length)+
 (state.firm&&typeof companyRep45==='function'?line(L('Company reputation','कम्पनी प्रतिष्ठा'),Math.round(companyRep45(state))+'/100'):'')+
 (t.jobs?line(L('Lifetime staff net','चालकबाट कुल खुद आय'),money(t.net)):'')+
 (a.jobs?line(L('Average passenger rating','औसत यात्रु मूल्याङ्कन'),(a.stars/a.jobs).toFixed(1)+'/5 · '+a.jobs+' '+L('trips','यात्रा')):'')+
 (!state.firm?'<p>'+L('Register your company to hire fleet drivers.','चालक राख्न कम्पनी दर्ता गर्नुहोस्।')+'</p>':state.trip?'<p>'+L('Finish this trip before changing staff assignments.','चालकको काम बदल्न यात्रा सक्नुहोस्।')+'</p>':'');
 grid(L('Company & fleet','कम्पनी र सवारी'),desc,[
 ...(!state.firm?[[L('Register company','कम्पनी दर्ता'),'company()']]:[[L('Fleet expansion','सवारी विस्तार'),'expansion45()'],...(typeof businessMenu50==='function'?[[L('Transport empire','यातायात साम्राज्य'),'businessMenu50()']]:[]),[L('Facilities & crew','सुविधा र कर्मचारी'),'facilities48()'],...(typeof companyFacility49==='function'?[[L('Company service base','कम्पनी सेवा आधार'),'companyFacility49()']]:[]),...(typeof livingEconomy46==='function'?[[L('Duty schedules & market','कार्यतालिका र बजार'),'livingEconomy46()']]:[])]),
 ...list.slice(page*5,page*5+5).map(i=>[modelName(i)+' · '+(state.owned[i].driver?(state.owned[i].off10?L('Resting','विश्राम'):L('Assigned','काममा')):L('Unstaffed','चालक छैन')),'companyVehicle38('+i+','+page+')']),
 ...(page>0?[[L('Previous vehicles','अघिल्ला सवारी'),'company38('+(page-1)+')']]:[]),
 ...((page+1)*5<list.length?[[L('More vehicles','थप सवारी'),'company38('+(page+1)+')']]:[]),
 ...(b.last?[[L('Latest staff settlement','चालकको पछिल्लो हिसाब'),'companyBook38()']]:[]),
 [L('Back','फर्कनुहोस्'),'driver35()']
 ]);
}
function companyVehicle38(id,page=0){
 const v=state.owned[id];if(!v)return company38(page);
 const selected=id===modelID(),estimate=staffQuote38(state,id,v,catalogue[id][2],whole38(state.done)+1);
 const plan=dispatchPlan38(v).name,cost=serviceCost38(v);
 const able=state.firm&&!state.trip&&mode==='menu';
 grid(modelName(id),line(L('Staff jobs finish after your next paid shift','तपाईंको अर्को भुक्तानी हुने यात्रापछि चालकको हिसाब हुन्छ'),L('One per eligible vehicle','प्रति योग्य सवारी एक'))+
 (selected?'<p>'+L('Your selected vehicle is reserved for you. Staff cannot earn with it on the same shift.','रोजेको सवारी तपाईंका लागि हो। एउटै यात्रामा चालकले यसबाट कमाउँदैन।')+'</p>':'')+
 line(L('Mechanical condition','यान्त्रिक अवस्था'),Math.round(n38(v.condition32,v.used?73:100))+'%')+
 (v.driver?line(L('Route plan','मार्ग योजना'),L(...plan))+line(L('Estimated staff net','चालकको अनुमानित खुद आय'),money(estimate.net)):'')+
 '<p>'+L('Staff jobs need an operating reserve of NPR 350 and a serviceable vehicle. Estimates include wages, fuel, maintenance and any loan payment.','चालकका लागि रु ३५० जगेडा र चल्ने सवारी चाहिन्छ। अनुमानमा तलब, इन्धन, मर्मत र किस्ता समावेश छन्।')+'</p>',[
 ...(able&&!v.driver?[[L('Hire driver','चालक राख्नुहोस्')+' · '+money(staffHire38),'companyManage38('+id+','+page+',0)']]:[]),
 ...(able&&v.driver?[...(typeof rosterMenu46==='function'?[[L('Duty schedule','कार्यतालिका'),'rosterMenu46('+id+','+page+')']]:[]),[v.off10?L('Dispatch driver','चालक पठाउनुहोस्'):L('Rest driver','चालकलाई विश्राम'),'companyManage38('+id+','+page+',1)'],
 ...companyPlans38.map((p,i)=>[L(...p.name)+(dispatchPlan38(v)===p?' ✓':''),'companyManage38('+id+','+page+','+(i+2)+')'])]:[]),
 ...(able&&cost>0?[[L('Service vehicle','सवारी मर्मत')+' · '+money(cost),'companyManage38('+id+','+page+',5)']]:[]),
 [L('Back','फर्कनुहोस्'),'company38('+page+')']
 ]);
}
function companyManage38(id,page,action){
 if(mode!=='menu')return company38(page);
 const changed=action===0?hiredStaff38(state,id):action===1?restStaff38(state,id):action===5?serviceStaff38(state,id):assignStaff38(state,id,action-2);
 if(changed)save();else if((action===0&&state.cash<staffHire38)||(action===5&&state.cash<serviceCost38(state.owned[id])))notice(L('Not enough cash','नगद अपुग'));
 companyVehicle38(id,page);
}
function companyBook38(){
 const b=state.company38||{},x=b.last,t=b.totals||{},startup=n38(b.hiring)+n38(b.workshop);
 const summary=t.jobs?'<h3>'+L('Since this update','यो अपडेटपछि')+'</h3>'+
  line(L('Completed staff jobs','चालकले पूरा गरेका यात्रा'),t.jobs)+line(L('Staff fares','चालकको भाडा'),money(t.gross))+
  line(L('Operating costs and loan payments','सञ्चालन खर्च र किस्ता'),money(-(t.fuel+t.wages+t.reserve+t.loan)))+
  (startup?line(L('Hiring and garage service','भर्ना र ग्यारेज मर्मत'),money(-startup)):'')+
  line(L('Company operating result','कम्पनीको खुद परिणाम'),money(t.net-startup)):'';
 grid(L('Staff settlement','चालकको हिसाब'),(x?fleetStatement38(x)+line(L('Staff net already included in your trip payout','चालकको खुद आय यात्रा भुक्तानीमै समावेश छ'),money(x.net))+
 x.details.map(row=>line(modelName(row.id)+' · '+row.km+' km',money(row.net))).join(''):'')+summary,[[L('Back','फर्कनुहोस्'),'company38()']]);
}

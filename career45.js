// Simulated transport operations. Checkpoint rules, objectives and prices are
// fictional gameplay, not real Nepal licensing or legal requirements.
const careerClamp45=(v,lo,hi)=>Math.max(lo,Math.min(hi,Number.isFinite(v)?v:lo));
const careerCount45=v=>Math.max(0,Math.floor(Number.isFinite(v)?v:0));
function checkpointEligible45(r){
 return !!(r&&r.contract&&!r.free&&r.network&&r.loaded&&Number.isInteger(r.goal)&&r.goal===r.contract.order?.at(-1));
}
function checkpointRange45(r){
 const p=lots[r.goal];return p?Math.hypot(r.x-p.x,-r.s-p.z):Infinity;
}
function checkpointFine45(s,r,c,amount){
 if(c.fine45)return false;
 c.fine45=amount;r.fines=careerCount45(r.fines)+amount;if(typeof logChallan48==='function')logChallan48(s,r,'checkpoint'+careerCount45(r.goal),amount);
 return true;
}
function checkpointReview45(s,r,id,ownership){
 if(!r?.checkpoint45||!['requested','ready'].includes(r.checkpoint45.status)||!ownership)return null;
 const c=r.checkpoint45;
 const tyre=Number.isFinite(r.tyre)?r.tyre:100;
 const findings=[];
 if(r.flat||tyre<45)findings.push('tyres');
 if((r.damage||0)>60)findings.push('condition');
 if(typeof docStatus48==='function'&&ownership&&s.owned?.[id]&&docStatus48(s,id,typeof businessAge46==='function'?businessAge46(s,r):0)?.due)c.renewal48=true;
 c.status='checked';c.findings=findings;c.model=id;
 if(findings.length)checkpointFine45(s,r,c,200*findings.length);
 c.checkedAt=careerCount45(r.clock);
 s.checks45=careerCount45(s.checks45)+1;
 if(!findings.length)s.passedChecks45=careerCount45(s.passedChecks45)+1;
 return c;
}
function checkpointTick45(r,dt){
 if(typeof lesson!=='undefined'&&lesson||!checkpointEligible45(r)||r.handling||r.check15!=null||r.failed||walking)return;
 const d=checkpointRange45(r);
 if(!r.checkpoint45&&d<=50){
  r.checkpoint45={status:'requested',goal:r.goal,nearest:d,approach:careerCount45(r.distance34)};
  notice(L('Police check ahead · stop at destination bay','प्रहरी जाँच अगाडि · गन्तव्यमा रोक्नुहोस्'));
 }
 const c=r.checkpoint45;
 if(!c||c.goal!==r.goal||!['requested','ready'].includes(c.status))return;
 c.nearest=Math.min(c.nearest,d);
 // Turning around near a bay does not immediately incur a penalty. Leaving
 // the marked vicinity after a substantial approach does.
 if(d>115&&c.nearest<30&&careerCount45(r.distance34)>c.approach+90){
  c.status='missed';checkpointFine45(state,r,c,300);
  notice(L('Checkpoint bypassed · game fine NPR 300','प्रहरी जाँच छुट्यो · खेल जरिवाना रु ३००'));save();
 }
}
function checkpointReady45(r){
 return checkpointEligible45(r)&&['requested','ready'].includes(r.checkpoint45?.status)&&r.checkpoint45.goal===r.goal&&checkpointRange45(r)<50&&Math.abs(r.v||0)<.25&&!r.handling&&!walking&&!r.check15&&!r.pump11&&!r.failed&&r.toll==null&&guide8().near;
}
function checkpointHUD45(r){
 if(typeof lesson!=='undefined'&&lesson||!checkpointEligible45(r)||!['requested','ready'].includes(r.checkpoint45?.status)||r.handling||walking||r.check15!=null||r.failed||r.pump11||r.toll!=null)return;
 if(checkpointRange45(r)>85)return;
 show('routeHint',true);$('routeHint').textContent=L('Police document check · stop at the bay','प्रहरी कागजात जाँच · बिसौनीमा रोक्नुहोस्');
 if(checkpointReady45(r)){$('action').textContent=L('Show documents','कागजात देखाउनुहोस्');show('action',true)}
}
function checkpointAction45(r){
 if(mode!=='drive'||!checkpointReady45(r))return false;
 const c=r.checkpoint45;c.status='ready';r.v=0;pause();checkpointMenu45();save();return true;
}
function checkpointMenu45(){
 const r=state.trip,c=r?.checkpoint45;
 if(!r||mode!=='pause'||!c||!['ready','checked'].includes(c.status))return main35();
 const id=modelID(),v=state.owned[id],hire=!!r.rental41&&!!rentalFor41(state,id),status=c.status;
 const access=hire?L('Rental pass','भाडा अनुमति'):v?L('Driver / employer registration','चालक / रोजगारदाता दर्ता'):L('Employer registration','रोजगारदाता दर्ता');
 const licence=L(...licenceNames42[licenceStats42(state).tier]);
 const desc=line(L('Vehicle','सवारी'),modelName(id))+line(L('Game permit','खेल अनुमति'),access)+line(L('Driver licence','चालक अनुमतिपत्र'),licence)+
 line(L('Destination','गन्तव्य'),stopName(c.goal))+
 line(L('Tyres','टायर'),Math.round(r.tyre??100)+'%')+line(L('Vehicle damage','सवारी क्षति'),Math.round(r.damage||0)+'%')+
 (status==='checked'?line(L('Inspection','जाँच'),c.findings?.length?L('Safety violations noted','सुरक्षा उल्लङ्घन'):L('Cleared','स्वीकृत'))+(c.fine45?line(L('Game fine','खेल जरिवाना'),money(c.fine45)):'')+(c.renewal48?line(L('Registration renewal','दर्ता नवीकरण'),L('Due · advisory','बाँकी · सुझाव')):''):'<p>'+L('Present your game permit. Tyres below 45% or major damage above 60% incur NPR 200 each. Your current job is not cancelled.','खेल अनुमति देखाउनुहोस्। ४५% भन्दा कम टायर वा ६०% भन्दा बढी क्षतिमा रु २०० प्रति जरिवाना। यात्रा रद्द हुँदैन।')+'</p>');
 grid(L('Police document check','प्रहरी कागजात जाँच'),desc,status==='checked'?[[L('Continue shift','यात्रा जारी राख्नुहोस्'),'resume()']]:[[L('Present documents','कागजात देखाउनुहोस्'),'confirmCheckpoint45()'],[L('Return to pause menu','मेनुमा फर्कनुहोस्'),'main35()']]);
}
function confirmCheckpoint45(){
 if(mode!=='pause'||!state.trip||state.trip.checkpoint45?.status!=='ready')return;
 checkpointReview45(state,state.trip,modelID(),true);save();checkpointMenu45();
}
function checkpointPauseRows45(){
 const r=state.trip,c=r?.checkpoint45;
 return mode==='pause'&&c&&['ready','checked'].includes(c.status)?[[L('Police document check','प्रहरी कागजात जाँच'),'checkpointMenu45()']]:[];
}
function checkpointBeforeFinish45(s,r){
 if(!r?.checkpoint45||!['requested','ready'].includes(r.checkpoint45.status))return;
 r.checkpoint45.status='missed';checkpointFine45(s,r,r.checkpoint45,300);
}
function checkpointClose45(s,r){
 const c=r?.checkpoint45;if(!c||c.charged45)return;
 // A confirmed check fine or a bypass fine survives voluntarily ending a job.
 // Other existing collision and service policies remain unchanged.
 if(c.fine45){s.cash-=c.fine45;c.charged45=true}
}
function checkpointStatement45(r){
 return r?.checkpoint45?{status:r.checkpoint45.status,fine:careerCount45(r.checkpoint45.fine45)}:null;
}
// Record passenger flows apart from the ticket revenue ledger (already settled
// by the existing ticket rules). Count newly allocated riders, not seat redraws.
function passengerFlow45(r){
 const p=r.passengerFlow45;
 if(!p||typeof p!=='object'||Array.isArray(p))r.passengerFlow45={board:0,leave:0,ratings:0,ratingTotal:0,stops:[]};
 return r.passengerFlow45;
}
function flowStop45(p,r,index){
 const a=Array.isArray(p.stops)?p.stops:(p.stops=[]);
 let row=a.at(-1);
 if(!row||row.index!==index){
  row={index,board:0,leave:0};a.push(row);if(a.length>8)a.shift();
 }
 return row;
}
function passengerBoardFlow45(r,newCount){
 if(!r.serviceQueue39)return;
 const p=passengerFlow45(r),n=careerCount45(newCount),index=careerCount45(r.serviceQueue39.index??r.stage);
 p.board=careerCount45(p.board)+n;
 const row=flowStop45(p,r,index);row.board+=n;
}
function passengerLeaveFlow45(r,leaving){
 if(!leaving.length)return;
 const p=passengerFlow45(r),index=careerCount45(r.serviceQueue39?.index??r.contract?.index??r.stage);
 p.leave=careerCount45(p.leave)+leaving.length;p.ratings=careerCount45(p.ratings)+leaving.length;
 p.ratingTotal=(Number.isFinite(p.ratingTotal)?p.ratingTotal:0)+leaving.reduce((a,v)=>a+careerClamp45(v.score??100,0,100),0);
 const row=flowStop45(p,r,index);row.leave+=leaving.length;
}
function passengerLedger45(){
 const r=state.trip;if(!r||r.free||freight9())return main35();
 const p=r.passengerFlow45||{},seats=Array.isArray(r.seats15)?r.seats15:[],manifest=Array.isArray(r.manifest)?r.manifest:[];
 const title=L('Passenger service & tickets','यात्रु सेवा र टिकट');
 const desc=line(L('Occupied seats','भरिएका सिट'),(r.loaded?seats.length:0)+' / '+seatCapacity39())+
 line(L('Riders boarded this shift','यात्रु चढेको'),careerCount45(p.board))+
 line(L('Riders alighted','यात्रु झरेको'),careerCount45(p.leave))+
 line(L('Tickets issued','टिकट जारी'),manifest.length)+line(L('Ticket value','टिकट रकम'),money(r.tickets||0))+
 (r.contract?.taxi21?line(L('Taxi agreed fare','ट्याक्सी सहमति भाडा'),money(r.gross)):'')+
 (p.ratings?line(L('Alighted rider rating','झरेका यात्रुको मूल्याङ्कन'),Math.round(p.ratingTotal/p.ratings)+'/100'):'')+
 '<h3>'+L('Current passenger feedback','हालको यात्रु प्रतिक्रिया')+'</h3>'+
 (seats.length?seats.slice(0,36).map((x,i)=>line(L('Seat','सिट')+' '+((x.seat39??i)+1)+(r.network&&lots[x.stop]?' · '+stopName(x.stop):''),Math.round(careerClamp45(x.score??100,0,100))+'/100'+(Number.isFinite(x.bag48)?' · '+x.bag48+' kg · '+['Calm','Luggage','Cautious','Commuter','Flexible'][x.mood48]:''))).join(''):L('No passengers aboard','यात्रु छैनन्'))+
 (Array.isArray(p.stops)&&p.stops.length?'<h3>'+L('Recent boarding stops','पछिल्ला बिसौनी')+'</h3>'+p.stops.slice(-5).map(x=>line(r.network&&lots[r.contract?.order?.[x.index]]?stopName(r.contract.order[x.index]):L('Stop','बिसौनी')+' '+(x.index+1),'↑ '+careerCount45(x.board)+' · ↓ '+careerCount45(x.leave))).join(''):'')+
 (manifest.length?'<h3>'+L('Latest ticket values','पछिल्ला टिकट रकम')+'</h3>'+manifest.slice(-8).map((x,i)=>line('#'+(manifest.length-Math.min(8,manifest.length)+1+i),money(x[2]))).join(''):'');
 grid(title,desc,[[L('Back','फर्कनुहोस्'),'main35()']]);
}
function passengerPauseRows45(){
 const r=state.trip;
 return r&&!r.free&&!freight9()?[[L('Passenger service & tickets','यात्रु सेवा र टिकट'),'passengerLedger45()']]:[];
}
function passengerSummary45(r){
 const p=r.passengerFlow45;if(!p||!p.ratings)return null;
 return {board:careerCount45(p.board),leave:careerCount45(p.leave),rating:Math.round(careerClamp45(p.ratingTotal/p.ratings,0,100))};
}
// Automatically paid Nepal-calendar-day objectives, cumulative within a day.
// Never pay the same objective or shift twice, even across save/reload.
const objectives45=[
 {name:['Finish a clean paid shift','जरिवानाबिना भुक्तानी हुने यात्रा पूरा गर्नुहोस्'],goal:1,reward:350},
 {name:['Earn a passenger score of 85+','यात्रु मूल्याङ्कन ८५+ प्राप्त गर्नुहोस्'],goal:1,reward:275},
 {name:['Complete two paid shifts','दुई भुक्तानी हुने यात्रा पूरा गर्नुहोस्'],goal:2,reward:450}
];
function careerDay45(now=Date.now()){return new Date(now+345*60000).toISOString().slice(0,10)}
function dailyRecord45(s,day=careerDay45(),create=true){
 const old=s.daily45;
 if(old&&old.day===day&&Array.isArray(old.progress)&&old.progress.length===3&&Array.isArray(old.claimed)&&old.claimed.length===3)return old;
 // Clock rollback doesn't reopen an already-past objective day.
 if(old?.day>day)return null;
 const rec={day,progress:[0,0,0],claimed:[false,false,false],last:careerCount45(s.done)};
 if(create)s.daily45=rec;return rec;
}
function settleObjectives45(s,r,d,day=careerDay45()){
 if(!r||r.free||!(r.gross>0)||r.lesson45)return 0;
 const rec=dailyRecord45(s,day),seq=careerCount45(s.done)+1;
 if(!rec||rec.last>=seq)return 0;rec.last=seq;
 const qualify=[!r.fines&&(r.damage||0)<=5,(d.passenger38?.score??0)>=85,true];
 let reward=0;
 for(let i=0;i<3;i++)if(qualify[i]){
  const q=objectives45[i];rec.progress[i]=Math.min(q.goal,careerCount45(rec.progress[i])+1);
  if(!rec.claimed[i]&&rec.progress[i]>=q.goal){rec.claimed[i]=true;reward+=q.reward}
 }
 s.objectiveTotal45=careerCount45(s.objectiveTotal45)+reward;d.objective45=reward;return reward;
}
function dailyMenu45(){
 const rec=dailyRecord45(state,careerDay45(),false);
 const desc=careerDay45()+' · '+L('Nepal day · rewards paid automatically with completed shifts','नेपाल दिन · पूरा यात्रामा पुरस्कार स्वतः')+
 (rec?objectives45.map((q,i)=>line(L(...q.name),(rec.claimed[i]?'✓ ':careerCount45(rec.progress[i])+'/'+q.goal+' · ')+money(q.reward))).join(''):L('Objectives resume on the next saved calendar day.','अर्को सुरक्षित दिनमा उद्देश्य खुल्छ।'))+
 line(L('Lifetime objective rewards','कुल उद्देश्य पुरस्कार'),money(state.objectiveTotal45||0));
 grid(L('Daily objectives','दैनिक उद्देश्य'),desc,[[L('Back','फर्कनुहोस्'),'driver35()']]);
}
function companyRep45(s){return Number.isFinite(s.companyRep45)?careerClamp45(s.companyRep45,0,100):50}
function updateCompany45(s,r,d){
 if(!s.firm||!r||r.free||!(r.gross>0))return;
 const seq=careerCount45(s.done)+1;if(careerCount45(s.companyLast45)>=seq)return;s.companyLast45=seq;
 const good=!r.fines&&(r.damage||0)<=5&&(d.passenger38?.score??100)>=80;
 s.companyRep45=careerClamp45(companyRep45(s)+(good?3:-4),0,100);
 d.companyRep45=s.companyRep45;
}
function expansion45(){
 if(!state.firm)return company38();
 const ownedCount=state.owned.filter(Boolean).length;
 const opts=catalogue.map((v,i)=>({i,v,p:usedOffer32(i)})).filter(x=>!state.owned[x.i]&&planCredit41(state,x.i)===0).sort((a,b)=>a.p.price-b.p.price).slice(0,3);
 grid(L('Fleet expansion','सवारी विस्तार'),line(L('Owned vehicles','आफ्ना सवारी'),ownedCount+'/'+catalogue.length)+
 line(L('Company reputation','कम्पनी प्रतिष्ठा'),companyRep45(state)+'/100')+
 line(L('Cash','नगद'),money(state.cash))+
 '<p>'+L('Lowest-priced used vehicles today. Review before buying; your fleet still needs maintenance and operating reserves.','आजका कम मूल्यका पुराना सवारी। किन्नुअघि समीक्षा गर्नुहोस्; मर्मत र जगेडा आवश्यक छ।')+'</p>',
 [...(!state.trip?opts.map(x=>[modelName(x.i)+' · '+money(x.p.price),'offerUsed32('+x.i+')']):[]),[L('All vehicles','सबै सवारी'),'market35()'],[L('Back','फर्कनुहोस्'),'company38()']]);
}
function careerStatement45(d){
 if(!d)return '';let s='';
 if(d.objective45)s+=line(L('Daily objective rewards','दैनिक उद्देश्य पुरस्कार'),money(d.objective45));
 if(d.checkpoint45)s+=line(L('Police check','प्रहरी जाँच'),d.checkpoint45.status==='checked'?L('Completed','पूरा'):L('Missed','छुटेको'));
 if(d.passengerFlow45)s+=line(L('Riders served','यात्रु सेवा'),d.passengerFlow45.leave)+line(L('Average rider rating','औसत यात्रु मूल्याङ्कन'),d.passengerFlow45.rating+'/100');
 if(d.companyRep45!=null)s+=line(L('Company reputation','कम्पनी प्रतिष्ठा'),d.companyRep45+'/100');
 return s;
}

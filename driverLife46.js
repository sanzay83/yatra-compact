// Driver life is an in-game economy; opening hours and prices are fictional.
const lifeClamp46=(v,lo=0,hi=100)=>Math.max(lo,Math.min(hi,Number.isFinite(v)?v:lo));
const shopHours46=[[6,21],[7,19],[10,22],[7,20]];
const lifeOffers46={
 water:{label:['Drinking water','पिउने पानी'],cost:15,mins:5,water:65,hunger:0,fatigue:2},
 tea:{label:['Milk tea & snack','दूध चिया र खाजा'],cost:35,mins:15,water:25,hunger:28,fatigue:8},
 meal:{label:['Dal bhat','दाल भात'],cost:95,mins:35,water:35,hunger:85,fatigue:16},
 fruit:{label:['Fruit & water','फलफूल र पानी'],cost:45,mins:10,water:45,hunger:40,fatigue:4},
 break:{label:['Short rest & water','छोटो विश्राम र पानी'],cost:0,mins:20,water:40,hunger:0,fatigue:16},
 nap:{label:['Rest in parked cab','पार्क गरेको क्याबमा आराम'],cost:0,mins:60,water:0,hunger:-7,fatigue:42},
 lodge:{label:['Lodge overnight','रातको बास'],cost:350,mins:480,water:50,hunger:40,fatigue:100}
};
function businessOpen46(hour,start,end){
 const h=((hour%24)+24)%24;
 return start<=end?h>=start&&h<end:h>=start||h<end;
}
function shopOpen46(kind,h){const [a,b]=shopHours46[kind]||shopHours46[0];return businessOpen46(h,a,b)}
function driverLifeParked46(r){
 return !!(r&&r.hand&&Number.isFinite(r.v)&&Math.abs(r.v)<.21&&!r.handling&&!r.pump11&&!r.repair31&&!r.rinse17&&!r.over10&&!r.dump26);
}
function lifeCanOffer46(r,loc,key,hour){
 if(!driverLifeParked46(r)||!lifeOffers46[key]||!loc)return false;
 if(key==='nap')return (!r.loaded||r.free)&&loc.kind==='terminal';
 if(key==='lodge')return (!r.loaded||r.free)&&loc.kind==='terminal';
 if(key==='break')return loc.kind==='terminal'||loc.kind==='shop'&&loc.open;
 if(loc.kind==='terminal'){
  return key==='water'||businessOpen46(hour,5,23)&&['tea','meal','fruit'].includes(key);
 }
 return loc.kind==='shop'&&loc.open&&loc.items.includes(key);
}
function lifeApply46(s,r,loc,key,hour){
 const q=lifeOffers46[key];if(!q||!lifeCanOffer46(r,loc,key,hour)||!Number.isFinite(s.cash)||s.cash<q.cost&&q.cost>0)return null;
 s.cash-=q.cost;
 r.hunger15=lifeClamp46((r.hunger15||0)-q.hunger);
 r.thirst46=lifeClamp46((r.thirst46||0)-q.water);
 r.tired11=lifeClamp46((r.tired11||0)-q.fatigue);
 r.fatigue=lifeClamp46((r.fatigue||0)-q.fatigue);
 if(key==='lodge')r.nights15=(r.nights15||0)+1;
 if(key==='lodge'||key==='nap')r.heat11=Math.min(35,r.heat11??35);
 // 15 simulated seconds per calendar hour. A paid timetable still records
 // elapsed break time, including rest before final delivery when loaded.
 const elapsed=q.mins*15/60;
 r.clock=(Number.isFinite(r.clock)?r.clock:0)+elapsed;
 if(r.contract?.depart39||r.contract?.due32)r.serviceMS32=(r.serviceMS32||0)+elapsed*1000;
 const ledger=Array.isArray(s.lifeLog46)?s.lifeLog46:(s.lifeLog46=[]);
 ledger.unshift({kind:key,cost:q.cost,mins:q.mins,location:loc.label,time:hour});
 if(ledger.length>30)ledger.length=30;
 s.lifeSpent46=(Number.isFinite(s.lifeSpent46)?s.lifeSpent46:0)+q.cost;
 return q;
}
function lifeFoot46(){
 if(!walking||inside22)return null;
 return {x:tr.x+walkX*Math.cos(tr.yaw)+walkZ*Math.sin(tr.yaw),z:-tr.s+walkZ*Math.cos(tr.yaw)-walkX*Math.sin(tr.yaw)};
}
function lifeShop46(h){
 const f=lifeFoot46();if(!f)return null;
 let best=null,distance=7;
 if(isWorld()){
  for(const c of active28.values()){
   for(const a of c.streetObjects45||[]){
    if(a.kind!=='shop')continue;
    const d=Math.hypot(a.x-f.x,a.z-f.z);if(d>=distance)continue;
    const style=a.style46??0;
    best={kind:'shop',id:[c.i,c.j,a.x,a.z].join(':'),label:['Tea & snacks','Fruit shop','Momo shop','Grocery'][style],open:shopOpen46(style,h),hours:shopHours46[style],items:[['water','tea'],['water','fruit'],['water','meal'],['water','fruit','tea']][style]};distance=d;
   }
   for(const a of c.shop32||[]){
    const d=Math.hypot(a.x-f.x,a.z-f.z);if(d>=distance)continue;
    best={kind:'shop',id:[c.i,c.j,a.x,a.z].join(':'),label:'Neighbourhood shop',open:businessOpen46(h,a.open,a.close),hours:[a.open,a.close],items:['water','tea','meal']};distance=d;
   }
  }
 }else if(tea26())best={kind:'shop',id:'tea',label:'Khaja ghar',open:shopOpen46(0,h),hours:shopHours46[0],items:['water','tea','meal']};
 return best;
}
function driverLifeLocation46(hour=scheduleHour39(tr)){
 if(!tr||!driverLifeParked46(tr))return null;
 const id=isWorld()?terminal9():-1,f=lifeFoot46();
 const sideSafe=id>=0||atPump()||(isWorld()?(()=>{const road=locate(tr.x,-tr.s);return road?.e&&road.d>=road.e.w-.35&&!road.e.bridge&&!road.e.deck29})():Math.abs(tr.x-X(tr.s))>=3.9);
 const shop=sideSafe?lifeShop46(hour):null;
 if(shop)return shop;
 if(walking&&inside22)return null;
 if(id>=0&&(!f||Math.hypot(f.x-lots[id].x,f.z-lots[id].z)<25))return {kind:'terminal',id:'terminal'+id,label:stopName(id)};
 if(atPump()&&(!f||Math.hypot(f.x-tr.x,f.z+tr.s)<12))return {kind:'terminal',id:'station',label:L('Roadside service stop','सडक सेवा केन्द्र')};
 return null;
}
let lifePending46=null;
function driverLifeMenu46(){
 if(!tr||lesson||!['drive','pause'].includes(mode))return;
 lifePending46=null;
 if(mode==='drive'){if(walking){mode='pause';walkDrive=turnWalk=0;keys={};mute();syncRadio13()}else pause()}
 const h=scheduleHour39(tr),loc=driverLifeLocation46(h),rows=[];
 let desc=line(L('Time','समय'),formatTime39(h))+line(L('Location','स्थान'),loc?.label||L('Roadside','सडक किनार'))+line(L('Wallet','मौज्दात'),money(state.cash))+line(L('Hunger','भोक'),Math.round(tr.hunger15||0)+'%')+line(L('Thirst','तिर्खा'),Math.round(tr.thirst46||0)+'%')+line(L('Fatigue','थकान'),Math.round(tr.tired11||0)+'%');
 if(loc?.kind==='shop')desc+=line(L('Hours','खुल्ने समय'),formatTime39(loc.hours[0])+' – '+formatTime39(loc.hours[1])+' · '+(loc.open?L('Open','खुला'):L('Closed','बन्द')));
 if(loc?.kind==='terminal')desc+=line(L('Canteen','खाजा घर'),businessOpen46(h,5,23)?L('Open · 05–23','खुला · ०५–२३'):L('Closed · water/rest available','बन्द · पानी र विश्राम उपलब्ध'));
 if(!loc)desc+='<p>'+L('Apply the parking brake at a terminal/service stop, or walk to within 7 m of an open shop.','बिसौनीमा पार्किङ ब्रेक लगाउनुहोस् वा खुला पसलको ७ मिटर नजिक हिँड्नुहोस्।')+'</p>';
 for(const [key,q] of Object.entries(lifeOffers46))if(lifeCanOffer46(tr,loc,key,h))rows.push([L(...q.label)+' · '+(q.cost?money(q.cost):L('Included','निःशुल्क'))+' · '+q.mins+L(' min',' मि'),'lifeConfirm46("'+key+'")']);
 if(loc?.kind==='terminal'&&tr.loaded&&!tr.free)desc+='<p>'+L('Long rest and overnight stays are unavailable until passengers/cargo are delivered.','यात्रु वा सामान पुर्‍याएपछि मात्रै लामो विश्राम उपलब्ध हुन्छ।')+'</p>';
 if(typeof facilityMenu49==='function'&&loc?.kind==='terminal')rows.push([L('Service centre · workshop & office','सेवा केन्द्र · मर्मत र कार्यालय'),'facilityMenu49()']);
 rows.push([L('Driver receipts','खर्च विवरण'),'driverLifeReceipts46()']);
 rows.push([L('Back to driver','चालकमा फर्कनुहोस्'),walking?'life22()':'resume()']);
 grid(L('Driver life','चालक जीवन'),desc,rows)
}
function lifeConfirm46(key){
 const h=scheduleHour39(tr),loc=driverLifeLocation46(h),q=lifeOffers46[key];
 if(mode!=='pause'||!q||!lifeCanOffer46(tr,loc,key,h))return driverLifeMenu46();
 lifePending46={r:tr,loc:loc.id,key};
 const ok=q.cost===0||state.cash>=q.cost;
 grid(L('Confirm stop','विश्राम पुष्टि'),line(L(...q.label),money(q.cost))+line(L('Game minutes','खेल मिनेट'),q.mins)+line(L('Balance after','बाँकी'),money(state.cash-q.cost))+(ok?'':L('Insufficient cash','पर्याप्त पैसा छैन')),[
 ...(ok?[[L('Confirm','पुष्टि गर्नुहोस्'),'lifePay46("'+key+'")']]:[]),[L('Back','फर्कनुहोस्'),'driverLifeMenu46()']]);
}
function lifePay46(key){
 const p=lifePending46;lifePending46=null;
 if(mode!=='pause'||!p||p.r!==tr||p.key!==key)return driverLifeMenu46();
 const h=scheduleHour39(tr),loc=driverLifeLocation46(h);
 if(!loc||loc.id!==p.loc||!lifeApply46(state,tr,loc,key,h))return driverLifeMenu46();
 save();driverLifeMenu46();
}
function driverLifeReceipts46(){
 const rows=Array.isArray(state.lifeLog46)?state.lifeLog46:[];
 grid(L('Driver receipts','खर्च विवरण'),line(L('Total personal expenses','व्यक्तिगत खर्च'),money(state.lifeSpent46||0))+rows.slice(0,10).map(q=>line(L(...(lifeOffers46[q.kind]?.label||['Driver stop','विश्राम']))+' · '+q.location+' · '+formatTime39(q.time),money(q.cost))).join(''),[[L('Back','फर्कनुहोस्'),'driverLifeMenu46()']])
}
function lifeTick46(r,dt){
 if(!r||lesson||mode!=='drive'||!Number.isFinite(dt))return;
 // Driving uses original connected-map hunger logic; walking/corridor drives
 // fill the missing hunger progression. No advance while paused or in garage.
 const active=walking||Math.abs(r.v)>1;
 if(!active)return;
 if(walking||!isWorld())r.hunger15=lifeClamp46((r.hunger15||0)+dt*(walking?.12:.15+Math.abs(r.v)*.004));
 r.thirst46=lifeClamp46((r.thirst46||0)+dt*(walking?.16:.09+Math.abs(r.v)*.004));
 if(r.thirst46>=80)r.tired11=lifeClamp46((r.tired11||0)+dt*.13);
 if(walking){r.clock=(r.clock||0)+dt;if(run22)r.tired11=lifeClamp46((r.tired11||0)+dt*.07)}
}
function lifeHud46(r){
 if(!r||lesson)return;
 if(r.thirst46>55||r.hunger15>60||r.tired11>65)$('condition').innerHTML+='<br>'+L('Hunger','भोक')+' '+Math.round(r.hunger15||0)+'% · '+L('Thirst','तिर्खा')+' '+Math.round(r.thirst46||0)+'% · '+L('Fatigue','थकान')+' '+Math.round(r.tired11||0)+'%';
 if(walking){const el=$('foot22')?.lastElementChild,loc=driverLifeLocation46();if(el&&el.tagName==='BUTTON')el.textContent=loc?.kind==='shop'?(loc.open?L('Shop · Open','पसल · खुला'):L('Shop · Closed','पसल · बन्द')):L('Driver','चालक')}
}

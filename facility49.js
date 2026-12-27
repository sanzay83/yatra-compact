// Physical service counters at existing game bays; no claims about real Nepal
// workshop locations, operating hours, fees, insurance or dispatch services.
const facilitySites49=[0,7,15,20,27,85,108,121,137,155];
const f49num=(n,d=0)=>Number.isFinite(n)?n:d;
const f49cap=(n,a=0,b=100)=>Math.min(b,Math.max(a,f49num(n,a)));
const f49esc=t=>String(t??'').replace(/[&<>]/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[x]));
const facilityParts49=[
 {key:'engine',name:['Engine & clutch','इन्जिन र क्लच'],part:0,minutes:45},
 {key:'tyres',name:['Tyre service','टायर मर्मत'],part:1,minutes:25},
 {key:'brakes',name:['Brake service','ब्रेक मर्मत'],part:2,minutes:30},
 {key:'all',name:['Full mechanical service','पूर्ण यान्त्रिक मर्मत'],part:-1,minutes:80},
 {key:'check',name:['Workshop inspection','कार्यशाला जाँच'],part:null,minutes:10}
];
function facilityStopIds49(){
 return typeof first27==='number'?facilitySites49.map(n=>first27+n).filter(i=>lots[i]):[];
}
function facilityCanPark49(r){
 return !!(r&&r.hand&&Number.isFinite(r.v)&&Math.abs(r.v)<.16&&
 !r.handling&&!r.pump11&&!r.repair31&&!r.rinse17&&!r.over10&&!r.dump26&&
 (!r.incident38||r.incident38.stage==='closed'));
}
function facilityPlace49(c,l){
 // Reserve the whole radius, including roof overhang and apron. Never place
 // through a mapped bay/access road, building, tree, lamp, river or tile edge.
 const a=f49num(l.yaw27),C=Math.cos(a),S=Math.sin(a);
 const offsets=short30?[10,13,16,19,23,27,31]:[16,20,24,28,32];
 for(const d of [0,-5,5,-11,11,-18,18])for(const u of offsets)for(const side of [-1,1]){
  const x=l.x+C*u*side+S*d,z=l.z-S*u*side+C*d;
  if(!Number.isFinite(x)||!Number.isFinite(z)||!streetClear45(c,x,z,2.65))continue;
  return {x,z,a,side,u,d};
 }
 return null;
}
function facilityTile49(c){
 if(!c?.data?.st)return 0;
 let added=0;
 for(const l of c.data.st){
  if(!facilitySites49.includes(l.num)||added>=2)continue;
  const p=facilityPlace49(c,l);if(!p)continue;
  const {x,z,a,side}=p,C=Math.cos(a),S=Math.sin(a),y=ground8(x,z);
  if(!Number.isFinite(y))continue;
  const P=(u,h,v)=>[x+C*u+S*v,y+h,z-S*u+C*v];
  const B=(col,u,h,v,w,H,D)=>box(col,...P(u,h,v),w,H,D,0,a);
  const corporate=state.firm&&state.facilityBase49===l.num&&
   ['garage','depot','office'].some(k=>state.career48?.assets?.[k]===true);
  // Self-contained walk-up service counter. The visible floor/walls and the
  // blocking polygon share a footprint; the existing driving bay stays clear.
  B(0x8a8e86,0,.08,0,2.34,.16,3.82);
  B(corporate?0x2f6e63:0x40585b,side*.20,1.25,0,1.91,2.3,3.52);
  B(0x303e41,0,2.49,0,2.4,.18,3.88);
  B(0xd8a344,-side*1.12,2.36,0,.09,.19,3.60);
  B(0x25434a,-side*.77,1.57,-.73,.10,.70,1.36);
  B(0xc7ba9c,-side*.83,.93,-.73,.22,.14,1.42);
  B(0x48514d,-side*.79,.89,.97,.10,1.86,.78);
  for(const v of [-1.66,1.66])B(0xc4b88b,-side*1.03,1.32,v,.11,2.02,.10);
  B(0x986b44,side*.36,.43,-1.25,.72,.72,.65);
  // A workshop sign and service window face the existing terminal bay.
  if(!state.eco){tag28(c.g,corporate?'YATRA COMPANY DESK':'WORKSHOP · OFFICE',3.48,.38,...P(-side*1.21,2.29,0),'#365553',a-side*Math.PI/2);}
  streetSolid45(c,x,z,a,1.22,1.95,'facility49');
  (c.facility49??=[]).push({num:l.num,x,z,a,corporate:!!corporate});added++;
 }
 return added;
}
function facilityPlaza49(s){
 // Existing regional fuel plaza is a cleared 10 m x 19 m apron. Place a
 // narrow booth under its roof, on the far side from the pumps and lane.
 if(!Number.isFinite(s))return;
 const x=verge23(s,10)-12,y=height(s),z=-s;
 if(![x,y,z].every(Number.isFinite))return;
 box(0x6d827d,x-2.72,y+1.14,z,1.14,2.24,2.20);
 box(0x344644,x-2.72,y+2.36,z,1.34,.16,2.36);
 box(0x25454c,x-2.13,y+1.58,z,.05,.69,1.49);
 box(0xceb78e,x-1.99,y+1.12,z,.23,.11,1.62);
 label(scene,'WORKSHOP • सेवा',3.8,.64,x,y+5.69,z-8.16,'#305f58','#fff',Math.PI);
}
function facilityLocation49(r=tr){
 if(!r||!facilityCanPark49(r)||typeof state==='undefined'||r!==state.trip)return null;
 if(isWorld()){
  const i=terminal9(),l=lots[i];
  // The current vehicle must be inside the central terminal bay, not just
  // somewhere near a stop marker or on a flyover vertically overlapping it.
  if(i<0||!l||r.deck29||Math.hypot(r.x-l.x,-r.s-l.z)>(short30&&l.area?8.5:12))return null;
  const m=l.num,central=facilitySites49.includes(m),ownedBase=!!(central&&state.firm&&state.facilityBase49===m);
  let marked=false;
  if(central)for(const c of active28.values())if(c.facility49?.some(f=>f.num===m))marked=true;
  return {id:'terminal:'+i,kind:'terminal',index:i,num:m,label:stopName(i),marked,ownedBase};
 }
 const i=stations.findIndex(s=>Math.abs(s-r.s)<9);
 // Park on the shoulder within the existing regional service apron.
 if(i<0||r.x-X(r.s)>-5.6||r.x-X(r.s)<-23.5)return null;
 return {id:'road:'+String(state.region||0)+':'+stations[i],kind:'road',index:i,label:L('Roadside service plaza','सडक सेवा केन्द्र'),marked:true};
}
function facilityIdle49(){
 return !!(tr&&tr===state.trip&&!lesson&&['drive','pause'].includes(mode)&&!boarding&&facilityCanPark49(tr));
}
function facilityNeed49(s,r,i,part){
 if(part===null)return true;
 if(part<0)return [0,1,2].some(p=>facilityNeed49(s,r,i,p));
 const wear=useWear42(s,i,r)&&conditionPart42(s,i,part)<99.98;
 if(part===0)return !!(wear||f49num(r.gearWear13)>0||f49num(r.temp,68)>85||
  f49num(r.battery48,100)<98||f49num(r.thermal48)>0);
 if(part===1)return !!(wear||r.flat||f49num(r.tyre,100)<98||f49num(r.puncture48)>0);
 if(part===2)return !!(wear||f49num(r.brakeWear)>0||r.fade17||f49num(r.heat11,35)>60||f49num(r.air,100)<98);
 return false;
}
function facilityQuote49(s,r,i,key,loc){
 const a=facilityParts49.find(q=>q.key===key);
 if(!a||!loc||!facilityCanPark49(r)||!Number.isInteger(i)||
 !Number.isFinite(s.cash)||r.loaded&&!r.free&&a.part!==null||
 !facilityNeed49(s,r,i,a.part))return null;
 let cost=0;
 if(a.part!==null&&useWear42(s,i,r)){
  cost=serviceQuote42(s,i,a.part);
  const b=s.career48?.assets,ownBase=loc.ownedBase&&s.firm;
  // Existing garage/mechanic purchase is an economic benefit at the selected
  // company base only. No spontaneous upkeep charge and no collision fee here.
  const discount=ownBase?((b?.garage===true?.18:0)+(b?.mechanic===true?.08:0)):0;
  cost=Math.max(0,Math.ceil(cost*(1-discount)));
 }
 return {...a,cost};
}
function facilityReceipt49(s,r,loc,key,cost,mins,deferred=0){
 const logs=Array.isArray(s.facilityLog49)?s.facilityLog49:(s.facilityLog49=[]);
 logs.unshift({name:key,location:String(loc?.label||'Roadside support').slice(0,70),
  cost:f49cap(cost,0,1e7),deferred:f49cap(deferred,0,1e7),
  mins:f49cap(mins,0,1e4),clock:f49num(r?.clock)});
 logs.length=Math.min(logs.length,30);
 s.facilitySpent49=f49num(s.facilitySpent49)+f49cap(cost,0,1e7);
}
function facilityApply49(s,r,i,key,loc,quoted){
 const q=facilityQuote49(s,r,i,key,loc);
 if(!q||q.cost!==quoted||q.cost>0&&s.cash<q.cost)return null;
 if(q.part!==null){
  if(useWear42(s,i,r)){
   const wear=condition42(s,i);
   for(let p=0;p<3;p++)if(q.part<0||q.part===p)wear[p]=100;
   s.owned[i].wear42=wear;
   s.maintenanceTotal42=f49num(s.maintenanceTotal42)+q.cost;
  }
  if(q.part<0||q.part===0){
   r.gearWear13=0;r.temp=Math.min(f49num(r.temp,68),71);
   r.battery48=100;r.batteryWarn48=false;r.thermal48=0;
  }
  if(q.part<0||q.part===1){r.tyre=100;r.flat=false;r.puncture48=0}
  if(q.part<0||q.part===2){r.brakeWear=0;r.fade17=false;r.heat11=35;r.air=100;r.line17=0}
  if(f49num(r.damage)<85&&f49num(r.fuel)>0&&f49num(r.gearWear13)<85)r.failed=false;
 }
 // Tyre wear, brake wear and engine wear are separate from damage/fixed and
 // owner accident repair accounting; do not touch those amounts.
 s.cash-=q.cost;
 const t=q.minutes*15/60;
 r.clock=f49num(r.clock)+t;
 if(r.contract?.depart39||r.contract?.due32)r.serviceMS32=f49num(r.serviceMS32)+t*1000;
 facilityReceipt49(s,r,loc,q.key,q.cost,q.minutes);
 return q;
}
let facilityPending49=null;
function facilityMenu49(){
 if(!tr||tr!==state.trip||lesson||!['drive','pause'].includes(mode))return;
 if(mode==='drive'){
  if(Math.abs(tr.v)>.16)return notice(L('Park before service','पहिले गाडी पार्क गर्नुहोस्'));
  if(walking){walkDrive=turnWalk=0;keys={};mode='pause';mute();syncRadio13()}else pause();
 }
 facilityPending49=null;
 const ready=facilityIdle49(),loc=ready?facilityLocation49():null,i=modelID(),r=tr;
 const rows=[];
 let desc=line(L('Location','स्थान'),f49esc(loc?.label||L('Roadside','सडक किनार')))+line(L('Balance','मौज्दात'),money(state.cash));
 if(loc?.marked)desc+='<p>'+L('Service counter at the game terminal/plaza.','खेल बिसौनीको सेवा केन्द्र।')+'</p>';
 if(loc?.ownedBase)desc+=line(L('Company desk','कम्पनी केन्द्र'),L('Selected base','छानिएको आधार'));
 if(!ready)desc+='<p>'+L('Stop completely, apply the parking brake, and complete any incident response.','पूरै रोकेर पार्किङ ब्रेक लगाउनुहोस् र घटना व्यवस्थापन पूरा गर्नुहोस्।')+'</p>';
 else if(!loc)desc+='<p>'+L('Park inside a terminal bay or on the fuel-plaza shoulder for on-site services. Simulated roadside support is available when necessary.','सेवाका लागि बिसौनी वा इन्धन केन्द्रको किनारमा पार्क गर्नुहोस्।')+'</p>';
 else if(walking)desc+='<p>'+L('Return to the parked cab for mechanical work.','मर्मतका लागि पार्क गरेको गाडीमा फर्कनुहोस्।')+'</p>';
 else{
  if(r.loaded&&!r.free)desc+='<p>'+L('Complete delivery before elective mechanical work.','यात्रु वा सामान पुर्‍याएपछि नियमित मर्मत गर्नुहोस्।')+'</p>';
  for(const a of facilityParts49){
   const q=facilityQuote49(state,r,i,a.key,loc);
   if(q)rows.push([L(...a.name)+' · '+(q.cost?money(q.cost):L('Included','समावेश'))+' · '+q.minutes+L(' min',' मि'),"facilityConfirm49('"+q.key+"')"]);
  }
  rows.push([L('Fuel / charge','इन्धन / चार्ज'),'stationOpen45()']);
  rows.push([L('Body & lamps · existing collision repair','बडी र बत्ती मर्मत'),'cabinRepair48()']);
 }
 if(loc){
  if(!walking&&typeof facilityRows56==='function')rows.push(...facilityRows56(loc));
  if(typeof serviceRoomStart50==='function')rows.push([L('Walk through service stop','सेवा केन्द्र भित्र हिँड्नुहोस्'),'serviceRoomStart50()']);
  rows.push([L('Driver rest & food','चालक विश्राम र खाना'),'driverLifeMenu46()']);
  if(loc.kind==='terminal')rows.push([L('Dispatch & company desk','डिस्प्याच र कम्पनी'),'facilityOffice49()']);
  if(r.owner&&owned()?.insured&&r.report32&&!r.claim32)rows.push([L('Accident report and insurance claim','दुर्घटना र बीमा दाबी'),'reports32()']);
 }
 if(ready&&!walking&&(r.damage>0||r.flat||f49num(r.tyre,100)<45||r.failed||f49num(r.temp)>100||r.fuel<10||f49num(r.gearWear13)>15)){
  rows.push([L('Call simulated roadside technician','सडक मिस्त्री बोलाउनुहोस्')+' · '+money(180),"facilityConfirm49('tech')"]);
  if(isWorld())rows.push([L('Tow to nearest game terminal','नजिकको खेल बिसौनीमा टो')+(r.contract?' · '+money(240):''),"facilityConfirm49('tow')"]);
 }
 rows.push([L('Find or navigate to service stops','सेवा केन्द्र खोज्नुहोस्'),'facilityStops49()']);
 rows.push([L('Service centre receipts','सेवा रसिद'),'facilityReceipts49()']);
 rows.push([L('Resume','जारी राख्नुहोस्'),'resume()']);
 grid(L('Service centre','सेवा केन्द्र'),desc,rows);
}
function facilityJobQuote49(key){
 if(mode!=='pause'||!facilityIdle49()||walking)return null;
 const loc=facilityLocation49(),r=tr,i=modelID();
 if(key==='tech'||key==='tow'){
  if(key==='tow'&&!isWorld())return null;
  if(!(r.damage>0||r.flat||f49num(r.tyre,100)<45||r.failed||f49num(r.temp)>100||r.fuel<10||f49num(r.gearWear13)>15))return null;
  return {key,loc:loc||{id:'roadside',label:L('Roadside','सडक किनार')},cost:key==='tech'?180:0,deferred:key==='tow'&&r.contract?240:0,minutes:0,
   name:key==='tech'?L('Roadside technician','सडक मिस्त्री'):L('Tow to nearest terminal','नजिकको बिसौनीमा टो')};
 }
 const q=facilityQuote49(state,r,i,key,loc);
 return q?{...q,loc,name:L(...q.name),deferred:0}:null;
}
function facilityConfirm49(key){
 const q=facilityJobQuote49(key),r=tr;
 if(!q)return facilityMenu49();
 const ok=q.cost===0||state.cash>=q.cost;
 facilityPending49=ok?{r,key,id:q.loc.id,cost:q.cost,deferred:q.deferred}:null;
 const desc=line(q.name,money(q.cost))+line(L('Balance after','बाँकी'),money(state.cash-q.cost))+
 (q.deferred?line(L('Deducted from shift','यात्रामा काटिने'),money(q.deferred)):'')+
 (q.minutes?line(L('Game minutes','खेल मिनेट'),q.minutes):'<p>'+L('Simulation only; existing game roadside recovery is used. No real call is made.','खेलको सहायता मात्र; वास्तविक फोन हुँदैन।')+'</p>')+
 (ok?'':L('Insufficient cash','पर्याप्त पैसा छैन'));
 grid(L('Confirm service','सेवा पुष्टि'),desc,[...(ok?[[L('Confirm','पुष्टि गर्नुहोस्'),"facilityPay49('"+key+"')"]]:[]),[L('Back','फर्कनुहोस्'),'facilityMenu49()']]);
}
function facilityPay49(key){
 const p=facilityPending49;facilityPending49=null;
 if(mode!=='pause')return;
 const q=facilityJobQuote49(key),r=tr;
 if(!p||p.r!==r||p.key!==key||!q||p.id!==q.loc.id||p.cost!==q.cost||p.deferred!==q.deferred||q.cost>0&&state.cash<q.cost)return facilityMenu49();
 if(key==='tech'){
  const cash=state.cash;call31();
  if(state.cash===cash-180&&r.repair31>0){facilityReceipt49(state,r,q.loc,'tech',180,0);save()}
  return;
 }
 if(key==='tow'){
  if(typeof startTow52==='function'){startTow52(q);return}
  const before=f49num(r.tows32);
  tow9();
  if(f49num(r.tows32)>before){facilityReceipt49(state,r,q.loc,'tow',0,0,q.deferred);save()}
  return;
 }
 if(facilityApply49(state,r,modelID(),key,q.loc,q.cost)){save();notice(L('Service complete','सेवा पूरा भयो'))}
 facilityMenu49();
}
function facilityOffice49(){
 if(mode!=='pause'||!facilityIdle49())return facilityMenu49();
 const r=tr,a=state.career48?.assets||{},loc=facilityLocation49();if(loc?.kind!=='terminal')return facilityMenu49();
 let d=line(L('Terminal','टर्मिनल'),f49esc(loc.label))+line(L('Company','कम्पनी'),state.firm?L('Registered','दर्ता भएको'):L('Independent driver','स्वतन्त्र चालक'));
 const q=terminalQueue46(r);if(q)d+=line(L('Assigned platform','तोकिएको प्लेटफर्म'),q.platform)+line(L('Waiting','पर्खिरहेका'),q.board);
 d+=line(L('Fleet drivers','चालक'),state.owned?.filter(v=>v?.driver).length||0)+
 line(L('Company workshop','कम्पनी कार्यशाला'),a.garage?L('Owned','आफ्नो'):L('Public counter','सार्वजनिक सेवा'));
 if(loc.ownedBase)d+=line(L('Mechanic','मिस्त्री'),a.mechanic?L('Available','उपलब्ध'):L('Not hired','राखिएको छैन'));
 d+='<p>'+L('View your dispatch and financial records here; active contracts and staff schedules are not changed.','यहाँ तालिका र हिसाब हेर्नुहोस्; चालु यात्रा र कर्मचारी तालिका बदलिँदैन।')+'</p>';
 grid(L('Dispatch desk','डिस्प्याच डेस्क'),d,[
 ...(q?[[L('Current terminal dispatch','वर्तमान तालिका'),'terminalTripBoard46()']]:[]),
 [L('Service receipts','सेवा रसिद'),'facilityReceipts49()'],[L('Accident reports','दुर्घटना प्रतिवेदन'),'reports32()'],
 [L('Back','फर्कनुहोस्'),'facilityMenu49()']]);
}
function facilityReceipts49(){
 const logs=Array.isArray(state.facilityLog49)?state.facilityLog49:[];
 const title=k=>L(...(facilityParts49.find(a=>a.key===k)?.name||(k==='tech'?['Roadside technician','सडक मिस्त्री']:k==='tow'?['Tow','टो']:['Service','सेवा'])));
 grid(L('Service centre receipts','सेवा केन्द्र रसिद'),line(L('Direct expenses','सीधा खर्च'),money(f49num(state.facilitySpent49)))+
 logs.slice(0,12).map(q=>line(title(q.name)+' · '+f49esc(q.location),money(f49num(q.cost))+(q.deferred?' · '+L('Shift ','यात्रा ')+money(q.deferred):'')+(q.mins?' · '+q.mins+' min':''))).join(''),
 [[L('Back','फर्कनुहोस्'),mode==='menu'?'company38()':'facilityMenu49()']]);
}
function facilityStops49(){
 if(mode!=='pause'||!tr)return;
 if(isWorld()){
  if(regional61(tr))return destinations9()
  const ids=facilityStopIds49();
  grid(L('Mapped service terminals','नक्सा सेवा बिसौनी'),L('Choose an existing game terminal as a temporary navigation stop. A kiosk is shown only where there is clearance.','खेलको बिसौनीलाई अस्थायी गन्तव्य छान्नुहोस्।'),[
   ...ids.map(i=>[stopName(i)+' · '+Math.round(Math.hypot(tr.x-lots[i].x,-tr.s-lots[i].z))+' m','facilityNav49('+i+')']),
   [L('Back','फर्कनुहोस्'),'facilityMenu49()']]);
 }else{
  grid(L('Regional service plazas','क्षेत्रीय सेवा केन्द्र'),stations.slice().sort((a,b)=>Math.abs(a-tr.s)-Math.abs(b-tr.s)).slice(0,5).map(n=>line(L('Route marker','मार्ग चिन्ह')+' '+(n/1000).toFixed(2)+' km',Math.round(Math.abs(n-tr.s))+' m')).join(''),[[L('Back','फर्कनुहोस्'),'facilityMenu49()']]);
 }
}
function facilityNav49(i){
 if(mode!=='pause'||!isWorld()||!facilityStopIds49().includes(i)||walking)return;
 setPin9(i);resume();
}
function companyFacility49(){
 const a=state.career48?.assets||{},can=mode==='menu'&&!state.trip&&state.firm&&['garage','office','depot'].some(k=>a[k]===true);
 const selected=facilitySites49.includes(state.facilityBase49)?state.facilityBase49:null;
 grid(L('Company service base','कम्पनी सेवा आधार'),L('Owned workshop/depot/office benefits can use one existing mapped terminal as the company base. This is a fictional service counter, not a surveyed building. Staff schedules and facility purchase costs are unchanged.','आफ्नो कार्यशाला वा कार्यालयको खेल बिसौनी आधार छान्नुहोस्।')+
 (selected!=null&&typeof first27==='number'&&lots[first27+selected]?line(L('Selected base','छानिएको आधार'),stopName(first27+selected)):'')+
 (!can?'<p>'+L('Own a company workshop, depot or office and finish the active trip to choose a base.','आफ्नो कम्पनी सुविधा लिएर यात्रा पूरा गर्नुहोस्।')+'</p>':''),
 [...(can?facilityStopIds49().map(i=>[stopName(i)+(i-first27===selected?' ✓':''),'companyFacilitySet49('+(i-first27)+')']):[]),
 [L('Workshop receipts','कार्यशाला रसिद'),'facilityReceipts49()'],
 [L('Back','फर्कनुहोस्'),'company38()']]);
}
function companyFacilitySet49(n){
 const a=state.career48?.assets||{};
 if(mode!=='menu'||state.trip||!state.firm||!facilitySites49.includes(n)||!['garage','office','depot'].some(k=>a[k]===true))return companyFacility49();
 state.facilityBase49=n;save();companyFacility49();
}
function facilityMenuRow49(){return mode==='pause'&&tr&&!lesson?[[L('Service centre & roadside support','सेवा केन्द्र र सहायता'),'facilityMenu49()']]:[]}

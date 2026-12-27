// career35.js
// Keep old profiles playable. A new slot begins with one used microbus.
function initCareer35(previous) {
 if (state.career35) return;
 state.career35=true;
 const id=previous?modelID():0;
 if(!state.owned[id]) state.owned[id]={active:true,used:true,due:0,meters:0,jobs:0,paint:0};
}
function category35(){return taxi22(modelID())?'taxi':freight9()?'freight':'passenger'}
function progress35(){return Math.max(0,Number(state.customers35?.[category35()])||0)}
function trust35(r){
 if(r.free||lesson||!r.contract||(r.fines||0)>0||(r.damage||0)>5)return;
 creditLicence42(state,r,lesson);
 state.customers35??={};
 state.customers35[category35()]=progress35()+1;
 if(r.contract.taxi21)state.returnGuest35=r.contract.guest;
}
function savings35(){
 const id=state.goal35;
 return Number.isInteger(id)&&catalogue[id]&&!state.owned[id]?line(modelName(id),money(Math.max(0,purchaseBalance41(state,id)-state.cash))+L(' to go',' बाँकी')):'';
}
function browse39(i){
 if(state.trip||mode!=='menu'||!catalogue[i])return
 state.variant=i>2?i:0;state.k=catalogue[i][2];zoom9=1;refresh()
 // Browsing is not ownership. Only owned selections need persist immediately.
 if(canDrive41(i))save()
}
function garageHome39(){
 if(mode==='menu'){showroom9(false);closePanel();refresh();return}
 menu() // save and show home, retaining state.trip and current vehicle
}
function home35(){
 const active=!!state.trip,current=modelID(),rental=rentalFor41(state,current),locked=!active&&!canDrive41(current);
 const routeReady=!active&&!locked&&!!(state.region||state.free||state.special||state.cross||state.long||state.express)&&(state.free||routeOK24(current,state.region||0));
 $('go').textContent=active?L('Resume shift','यात्रा जारी राख्नुहोस्'):locked?L('Rent / buy vehicle','भाडा / खरिद'):rental?L('Start rental shift','भाडाको यात्रा सुरु गर्नुहोस्'):L('Start shift','यात्रा सुरु गर्नुहोस्');
 if(routeReady)$('go').textContent=L('Depart selected route','छानेको मार्ग सुरु');
 $('go').onclick=active?start:locked?()=>vehicle35(current):routeReady?preflight:work35;
 // The End shift action replaces the unavailable map shortcut during an active shift.
 $('endShift45').textContent=L('End shift','यात्रा समाप्त गर्नुहोस्');
 $('endShift45').hidden=!active;$('find33').hidden=active;$('open8').hidden=active;

 $('hub10').textContent=L('Menu','मेनु');
 $('career').textContent=L('Driver','चालक');
 $('shop').textContent=L('Vehicles','सवारी');
 $('shop').onclick=garage35;
 $('settings').textContent=L('Settings','सेटिङ');
 $('wallet').textContent=money(state.cash);
 $('page').textContent=(current+1)+' / '+catalogue.length;
 for(const id of ['dispatch','find33','contracts9','rides21','open8','route'])if($(id))$(id).disabled=locked||active;
 if(locked){
  const card=$('job');if(card?.querySelector){card.querySelector('small').textContent=L('RENT OR BUY · NOT OWNED','भाडा वा खरिद · आफ्नो होइन');card.querySelector('p').textContent=modelName(current)+' · '+L('Rent ','भाडा ')+money(rentFee41(current))+' / '+L('Buy ','खरिद ')+money(stickers[current]);card.querySelector('p:nth-of-type(2)').textContent=L('Rent for 24 hours or buy permanently.','२४ घण्टा भाडामा वा स्थायी खरिद।')}
 }
 if(rental&&!active){const card=$('job');card.querySelector('small').textContent=L('RENTED','भाडामा');card.querySelector('p:nth-of-type(2)').textContent=rentalStatus41(rental)}
 const arrows=$('pager').querySelectorAll('button');
 arrows.forEach((button,index)=>{
  button.disabled=active||catalogue.length<2;
  button.onclick=()=>{if(!state.trip)browse39((current+(index?1:-1)+catalogue.length)%catalogue.length)};
 });
}
function main35(){
 if(globalThis.yatraBasic63)return menuBasic63()
 grid(L('Menu','मेनु'),modelName(modelID())+' · '+money(state.cash),[
 ...(mode==='pause'?[[L('Resume drive','जारी राख्नुहोस्'),'resume()']]:[]),
 [L('Work','काम'),'work35()'],[L('Garage','ग्यारेज'),'garageHome39()'],[L('Vehicles','सवारी'),'garage35()'],
 [L('Driver','चालक'),'driver35()'],[L('Settings','सेटिङ'),'settings35()'],
 [L('4.4 Transport Empire','४.४ यातायात साम्राज्य'),'expansionMenu48()'],
 ...(typeof incidentMenuRow38==='function'?incidentMenuRow38():[]),
 ...(typeof checkpointPauseRows45==='function'?checkpointPauseRows45():[]),
 ...(typeof tollPauseRows49==='function'?tollPauseRows49():[]),
 ...(typeof facilityMenuRow49==='function'?facilityMenuRow49():[]),
 ...(typeof freightPauseRows50==='function'?freightPauseRows50():[]),
 ...(typeof rigPauseRows52==='function'?rigPauseRows52():[]),
 ...(typeof servicePauseRows50==='function'?servicePauseRows50():[]),
 ...(typeof passengerPauseRows45==='function'?passengerPauseRows45():[]),
 ...(typeof openWorldPauseRows46==='function'?openWorldPauseRows46():[]),
 ...(mode==='pause'&&state.trip?.contract?.terminal46?[[L('Terminal dispatch','टर्मिनल तालिका'),'terminalTripBoard46()']]:[]),
 ...(mode==='pause'?[[L('Save & return to garage','सेभ गरेर ग्यारेज जानुहोस्'),'menu()']]:[[L('Close','बन्द गर्नुहोस्'),'closePanel()']])]);
 $('panel').classList.add('compactMenu36');
}
function work35(){
 if(!state.trip&&!canDrive41())return vehicle35(modelID())
 if(state.trip)return grid(L('Current drive','हालको यात्रा'),modelName(modelID()),[
 [L('Resume drive','यात्रा जारी राख्नुहोस्'),mode==='pause'?'resume()':'start()'],
 ...(mode==='pause'?[[L('Trip report','यात्रा विवरण'),'report34()'],[L('Recover vehicle','सवारी फर्काउनुहोस्'),'recover()']]:[]),
 [L('End this drive…','यात्रा समाप्त…'),'endShiftPrompt45()'],[L('Back','फर्कनुहोस्'),'return32()']]);
 const regular=progress35()>=3;
 grid(L('Work','काम'),modelName(modelID())+' · '+L(role24[modelID()],serviceNames33[modelID()]),[
 ...(state.region&&(state.free||routeOK24(modelID(),state.region))?[[L('Depart selected route','छानेको मार्ग सुरु'),'preflight()']]:[]),
 [L('Find paid work','काम खोज्नुहोस्'),taxi22(modelID())?'rides21()':reserved24(modelID())?'work24()':'board9()'],
 ...(!taxi22(modelID())&&!reserved24(modelID())&&!freight9()?[[L('Terminal departure board','टर्मिनल प्रस्थान तालिका'),'terminalBoard46()']]:[]),
 ...(!taxi22(modelID())&&!reserved24(modelID())&&licenceStats42(state).tier?[[L('Premium terminal contracts','उच्च टर्मिनल सम्झौता'),'premiumBoard42()']]:[]),
 ...(regular?[[L('Repeat customer','नियमित ग्राहक'),'regular35()']]:[]),
 [L('Specialist contracts','विशेष सम्झौता'),'specialBoard48()'],
 [L('Intercity contracts','अन्तरशहर सम्झौता'),'dispatch24()'],
 [L('Kathmandu Valley','काठमाडौं उपत्यका'),'map33()'],[L('Open World','खुला संसार'),'regionalMenu61()'],[L('Intercity routes','अन्तरशहरी मार्गहरू'),'dispatch()'],
 [L('Driving school','ड्राइभिङ अभ्यास'),'schoolMenu()'],[L('Back','फर्कनुहोस्'),'return32()']]);
}
function regular35(){
 if(state.trip||progress35()<3)return;
 if(taxi22(modelID())){
  rides21(false,state.drop21??0);
  const c=offers21[0];if(!c)return;
  if(Number.isInteger(state.returnGuest35)&&names21[state.returnGuest35])c.guest=state.returnGuest35;
  c.gross=Math.round(c.gross*1.12);c.limit=Math.max(c.limit,c.gross);return bid21(0);
 }
 if(reserved24(modelID()))return work24();
 const a=first27+(freight9()?0:27),b=first27+(freight9()?7:15);
 job35(a,b,true);
}
function estimated35(distance){return Math.round(Math.max(0,distance)/1000*[14,24,33][state.k])}
function job35(a,b,regular=false){
 if(state.trip)return;
 const c=quote9(a,b);if(regular&&progress35()>=3)c.gross=Math.round(c.gross*1.12);
 grid(L('Job offer','कामको प्रस्ताव'),line(L('Pickup','सुरु'),stopName(a))+line(L('Destination','गन्तव्य'),stopName(b))+
 line(L('Gross pay','कुल आय'),money(c.gross))+line(L('Estimated running cost','अनुमानित खर्च'),money(estimated35(c.distance)))+
 line(L('Distance','दूरी'),(c.distance/1000).toFixed(1)+' km')+(typeof terminalOffer46==='function'?terminalOffer46(c):''),
 [[L('Accept shift','काम लिनुहोस्'),'acceptOffer35('+a+','+b+','+!!regular+')'],[L('Back','फर्कनुहोस्'),'return32()']]);
}
function acceptOffer35(a,b,repeat){
 if(state.trip)return;
 const c=quote9(a,b);if(repeat&&progress35()>=3)c.gross=Math.round(c.gross*1.12);
 accept9(a,b,c);
}
function garage35(){
 if(globalThis.yatraBasic63)return garageBasic63()
 const rows=state.owned.flatMap((o,i)=>o?[[modelName(i)+(modelID()===i?' ✓':''),'selectOwned35('+i+')']]:[]);
 grid(L('Garage','ग्यारेज'),money(state.cash)+savings35(),[...rows,
 ...(state.rental41&&rentalFor41(state,state.rental41.id)?[[modelName(state.rental41.id)+L(' · Rented',' · भाडामा'),'vehicle35('+state.rental41.id+')']]:[]),
 [L('Rent / buy vehicles','सवारी भाडा / खरिद'),'market35()'],
 ...(mode==='menu'&&!state.trip?[[L('Workshop & customization','मर्मत र सजावट'),'workshop()'],[L('Parking practice','पार्किङ अभ्यास'),'parking34()']]:[]),
 [L('Vehicle resale','सवारी पुनः बिक्री'),'resaleList48()'],[L('Vehicle maintenance','सवारी मर्मत'),'maintenance42()'],[L('Vehicle inspection','सवारी निरीक्षण'),'inspection34()'],[L('Garage home','ग्यारेज घर'),'garageHome39()'],[L('Back','फर्कनुहोस्'),'return32()']]);
}
function selectOwned35(i){
 if(state.trip||mode!=='menu')return garage35();
 if(state.owned[i]){choose9(i);garage35()}
}
function market35(){
 grid(L('Vehicle market','सवारी बजार'),money(state.cash)+savings35(),catalogue.flatMap((q,i)=>state.owned[i]?[]:[[modelName(i)+' · '+(rentalFor41(state,i)?L('RENTED','भाडामा'):L('Rent ','भाडा ')+money(rentFee41(i)))+' / '+L('Buy ','खरिद ')+money(purchaseBalance41(state,i)),'vehicle35('+i+')']]).concat([[L('Used-vehicle auction','पुरानो सवारी लिलाम'),'auctionList48()'],[L('Back','फर्कनुहोस्'),'return32()']]));
}
function vehicle35(i){
 if(!catalogue[i])return;
 const rental=rentalFor41(state,i);
 grid(modelName(i),line(L('Price to own','खरिद मूल्य'),money(stickers[i]))+line(L('24-hour rental','२४ घण्टाको भाडा'),rental?rentalStatus41(rental):money(rentFee41(i)))+line(L('Rent-to-own credit','खरिदमा जम्मा'),money(planCredit41(state,i)))+line(L('Service','काम'),L(role24[i],serviceNames33[i]))+line(L('Still needed','बाँकी'),money(Math.max(0,purchaseBalance41(state,i)-state.cash))),[
 ...(mode==='menu'&&!state.trip&&rental?[[L('Drive rented vehicle','भाडाको सवारी चलाउनुहोस्'),'choose9('+i+');closePanel()'],[L('Return rental (no refund)','भाडा फर्काउनुहोस्'),'returnRental41('+i+')']]:mode==='menu'&&!state.trip&&!state.owned[i]?[[state.cash>=0?L('Rent for ','भाडामा ')+money(rentFee41(i)):L('Earn to clear negative balance','ऋणात्मक मौज्दात तिर्नुहोस्'),state.cash>=0?'rentalAsk41('+i+')':'garageHome39()']]:[]),
 ...(mode==='menu'&&!state.trip&&!state.owned[i]?[[L('Rent-to-own plan','भाडाबाट स्वामित्व योजना'),'planMenu41('+i+')']]:[]),
 ...(mode==='menu'&&!state.trip&&state.cash>=purchaseBalance41(state,i)&&!state.owned[i]?[[L('Buy for ','किन्नुहोस् ')+money(purchaseBalance41(state,i)),'buy35('+i+')']]:[]),
 ...(mode==='menu'&&!state.trip&&!state.owned[i]&&purchaseBalance41(state,i)>0?[[L('Finance purchase','किस्ता खरिद'),'financeOffer48('+i+')']]:[]),
 [L('Set savings goal','बचत लक्ष्य राख्नुहोस्'),'state.goal35='+i+';save();market35()'],[L('Back','फर्कनुहोस्'),'return32()']]);
}
function buy35(i){
 if(!catalogue[i]||mode!=='menu'||state.trip||state.owned[i]||state.cash<purchaseBalance41(state,i))return;
 state.cash-=purchaseBalance41(state,i);state.owned[i]={active:true,due:0,jobs:0,meters:0,paint:i%6};
 clearRental41(state,i,'purchased');closePlan41(state,i);if(state.goal35===i)delete state.goal35;
 choose9(i);garage35();
}
function driver35(){
 grid(L('Driver','चालक'),line(L('Balance','मौज्दात'),money(state.cash))+savings35()+line(L('Rental fees paid','भाडा तिरेको'),money(state.rentalTotal41||0))+
 line(L('Reliable jobs in this service','यस सेवामा सफल काम'),progress35()+' / 3'),[
 [L('Traffic challans','ट्राफिक जरिवाना'),'challanMenu48()'],[L('Career statistics','करियर तथ्याङ्क'),'statsMenu48()'],[L('Class assessments','श्रेणी परीक्षा'),'assessment48()'],[L('Registration & finance','दर्ता र किस्ता'),'docsMenu48()'],[L('Daily objectives','दैनिक उद्देश्य'),'dailyMenu45()'],[L('Market & duty schedules','बजार र कार्यतालिका'),'livingEconomy46()'],[L('Licence & reputation','अनुमतिपत्र र प्रतिष्ठा'),'licenceMenu42()'],[L('Rental history','भाडा विवरण'),'rentalHistory41()'],
 [L('Fuel / charge receipts','इन्धन चार्ज रसिद'),'stationLedger48()'],[L('Earnings & expenses','आय र खर्च'),'ledger26()'],[L('Trip history','यात्रा विवरण'),'history35()'],
 [L('Company & fleet','कम्पनी र सवारी'),'company38()'],[L('Vehicle papers','कागजात'),'papers34()'],[L('Back','फर्कनुहोस्'),'return32()']]);
}
function history35(){
 grid(L('Trip history','यात्रा विवरण'),state.log.length?state.log.map(row=>'<details><summary>'+modelName(row.model??row.k)+' · '+money(row.net)+'</summary>'+receipt(row)+'</details>').join(''):L('Your first completed shift will appear here.','पहिलो यात्रा पूरा गरेपछि यहाँ देखिन्छ।'),[[L('Back','फर्कनुहोस्'),'return32()']]);
}
function settings35(){
 if(globalThis.yatraBasic63)return settingsBasic63()
 grid(L('Settings','सेटिङ'),'',[[L('Steering & tilt','स्टेयरिङ र टिल्ट'),'tiltMenu34()'],
 [L('Display & performance','दृश्य र गति'),'display33()'],[L('Sound & weather','ध्वनि र मौसम'),'conditions34()'],
 [L('Voice packs','आवाज प्याक')+' · '+voiceLangLabel36(),'voiceMenu20(false)'],[L('More controls','थप नियन्त्रण'),'options()'],[L('Language · नेपाली / English','भाषा · नेपाली / English'),'state.ne=!state.ne;save();if(mode==="menu")refresh();settings35()'],
 ...(mode==='menu'?[[L('Driver save transfer','सेभ सार्नुहोस्'),'transfer31()']]:[[L('Cab controls','क्याबिन'),'resume();cabPanel()'],[L('Photo mode','फोटो मोड'),'photoStart()']]),
 [L('Back','फर्कनुहोस्'),'return32()']]);
}

;
// safety37.js
// Road-user contact checks: non-graphic, same physical footprint on every camera.
let roadUsers37=[],roadTrip37=null,latched37=new Set(),samples36=new Map()
function moveAnimal36(a,o,dog,clock){
 if(!Number.isFinite(a.x)||!Number.isFinite(a.z))return
 let m=a.roam36
 if(!m||m.trip!==tr||clock<m.clock){
  const near=nearest28(a.x,a.z,0),e=near.e
  const side=Math.sign((a.x-near.u)*e.dz-(a.z-near.v)*e.dx)||1
  const cross=(a.x-near.u)*e.dz-(a.z-near.v)*e.dx
  m=a.roam36={trip:tr,clock,x:a.x,z:a.z,e,at:near.s,side,cross,phase:(Math.abs(a.x*13.1+a.z*7.3)%60)/10,distance:0}
 }
 const dt=clamp(clock-m.clock,0,.12),e=m.e
 m.clock=clock
 const r=tr,nearPlayer=Math.hypot(r.x-m.x,-r.s-m.z)
 const level=ground8(m.x,m.z)
 const range=(dog?15:19)+Math.min(12,abs(r.v)*.48);
 const danger=(nearPlayer<range&&abs(rideY28(r.x,-r.s,r.yaw)-level)<1.35&&(abs(r.v)>1.15||r.horn26>clock))||
  (typeof shuttles!=='undefined'&&shuttles.some(b=>b.active&&b.speed>2.3&&Math.hypot(b.x-m.x,b.z-m.z)<(dog?9:12)&&Math.abs(b.m.position.y-level)<1.35))
 // Local tangent keeps roaming parallel to the roadside. When a vehicle approaches
 // at this level the animal pauses and moves toward its own shoulder, never across it.
 if(danger)m.retreat=clock+(dog?2.3:3.6)
 const retreat=clock<(m.retreat||0)
 if(!retreat)m.phase+=dt*(dog?.65:.37)
 const pat=m.phase%(2*pi)
 const bend=sin(pat)*(dog?2.9:1.7),clearance=(Number.isFinite(e.w)&&e.w>0?e.w:e.narrow?4.7:7.8)+(dog?.88:1.35)
 const sideOffset=m.side*max(abs(m.cross),clearance)+(retreat?m.side*(dog?1.35:1.8):0)
 const station=clamp(m.at+bend,0,e.l)
 const targetX=e.x+e.dx*station+e.dz*sideOffset,targetZ=e.z+e.dz*station-e.dx*sideOffset
 const dx=targetX-m.x,dz=targetZ-m.z,gap=Math.hypot(dx,dz)
 const moving=retreat||cos(pat)>.03||cos(pat)<-.56
 const step=min(gap,dt*(moving?(dog?(retreat?2.55:1.30):retreat?1.30:.77):0))
 if(step>.0005){
  m.x+=dx/gap*step;m.z+=dz/gap*step;m.distance+=step
  const angle=Math.atan2(dx,dz)-o.rotation.y
  o.rotation.y+=clamp(Math.atan2(sin(angle),cos(angle)),-dt*4.7,dt*4.7)
 }
 o.position.set(m.x,ground8(m.x,m.z)+.016,m.z)
 const stride=step>.0005?sin(m.distance*(dog?7.6:4.7))*(dog?.35:.26):0
 if(o.children[1]){
  const head=o.children[1],lower=retreat?.05:step>.001?.23+.095*sin(m.distance*5):.84+.19*sin(clock*1.7+m.phase)
  head.rotation.x+=clamp(lower-head.rotation.x,-dt*1.64,dt*1.64)
  head.rotation.y=retreat?-.42*m.side:.17*sin(clock*1.58+m.phase)
 }
 for(let j=2;j<=5;j++)if(o.children[j])o.children[j].rotation.x=stride*(j===2||j===5?1:-1)
 if(o.children[6])o.children[6].rotation.z=sin(clock*(dog?5:2))*(dog?.58:.23)
}

function sweptBox37(a,b,x,z,yaw,halfW,halfL,radius){
 // Invalid actor transforms are not a physical contact. Never let NaN pass slab intervals.
 if(![a?.x,a?.z,b?.x,b?.z,x,z,yaw,halfW,halfL,radius].every(Number.isFinite)||halfW<=0||halfL<=0||radius<0)return false;
 const c=Math.cos(yaw),s=Math.sin(yaw);
 const local=(p)=>[(x-p.x)*c-(z-p.z)*s,(x-p.x)*s+(z-p.z)*c];
 const u=local(a),v=local(b),w=halfW+radius,l=halfL+radius;
 const inside=p=>Math.abs(p[0])<=w&&Math.abs(p[1])<=l;
 const gap=p=>Math.max(Math.abs(p[0])/w,Math.abs(p[1])/l)
 // An already touching vehicle may reverse safely away.
 if(inside(u)&&gap(v)>gap(u)+1e-5)return false;
 let enter=0,exit=1
 for(let i=0;i<2;i++){
  const cap=i?l:w,d=v[i]-u[i]
  if(Math.abs(d)<1e-8){if(Math.abs(u[i])>cap)return false;continue}
  const t0=(-cap-u[i])/d,t1=(cap-u[i])/d
  enter=Math.max(enter,Math.min(t0,t1));exit=Math.min(exit,Math.max(t0,t1))
  if(enter>exit)return false
 }
 return true
}
function captureRoadUsers37(){
 if(mode!=='drive'||lesson||!tr){roadUsers37=[];samples36.clear();return}
 if(roadTrip37!==tr){roadTrip37=tr;latched37.clear();samples36.clear();if(typeof actorReaction39!=='undefined')actorReaction39.clear()}
 const seen=new Set(),list=[],v=new V(),nextSamples=new Map()
 const add=(o,kind,rad,key=o,offset=null)=>{
  if(!o||!o.visible||seen.has(key))return
  // Only actors actually visible in an active scene group are collidable.
  for(let p=o.parent;p;p=p.parent)if(!p.visible)return
  if(!offset&&typeof updateActorReaction39==='function')updateActorReaction39(o,key,tr.clock)
  if(offset){v.set(...offset);o.localToWorld(v)}else o.getWorldPosition(v)
  if(![v.x,v.y,v.z,rad].every(Number.isFinite)||rad<0||Math.hypot(v.x-tr.x,v.z+tr.s)>45)return
  const prev=samples36.get(key),dt=tr.clock-(prev?.t??tr.clock)
  const tuning=dt>.001&&dt<.32&&Math.hypot(v.x-prev.x,v.z-prev.z)<dt*4.2
  const ux=tuning?(v.x-prev.x)/dt:0,uz=tuning?(v.z-prev.z)/dt:0
  const item=dt<=.001&&prev?{ux:prev.ux,uz:prev.uz}:{ux,uz}
  nextSamples.set(key,{...item,t:tr.clock,x:v.x,z:v.z})
  seen.add(key);list.push({key,kind,rad,x:v.x,y:v.y,z:v.z,object39:offset?null:o,canMove39:!offset,...item})
 }
 if(isWorld()){
  if(typeof locals61!=='undefined')for(const a of locals61.values())add(a.o,a.animal?'animal':'pedestrian',a.radius)
  for(const a of people19)add(a.m,'pedestrian',.35)
  for(const a of animals19){
   if(a.m.visible)moveAnimal36(a,a.m,a.dog,tr.clock)
   add(a.m,'animal',a.dog?.36:.78)
  }
  if(typeof goat10!=='undefined')add(goat10,'animal',.51)
  for(const a of walk9){add(a.p,'pedestrian',.35);if(a.companion45){if(!a.p.visible)a.companion45.visible=false;add(a.companion45,'pedestrian',.35)}}
  for(const a of bay15)add(a.p,'pedestrian',.35)
  for(const a of queues15)add(a,'pedestrian',.35)
  if(typeof passenger9!=='undefined')add(passenger9,'pedestrian',.35)
  if(typeof guard10!=='undefined')add(guard10,'pedestrian',.35)
  for(const c of active28.values()){
   if(!c.g.visible||Math.hypot(c.i*200+100-tr.x,c.j*200+100+tr.s)>210)continue;
   for(const a of c.people)if(a.style<8){add(a.o,a.style<6?'pedestrian':'animal',a.style<6?.35:a.style===6?.36:.78);if(a.companion45){if(!a.o.visible)a.companion45.visible=false;add(a.companion45,'pedestrian',.35)}}
  }
 }else{
  for(const a of walkers)add(a.g,'pedestrian',.35)
  add(pedestrian,'pedestrian',.35)
  if(typeof conductor!=='undefined')add(conductor,'pedestrian',.35)
  if(people.visible)for(const a of people.children)add(a,'pedestrian',.35)
  if(herd.visible)for(let i=0;i<3;i++)add(herd,'animal',.78,'herd'+i,[0,0,i*2.5])
 }
 roadUsers37=list;samples36=nextSamples
 // Reset contact latch only after the actor is separated far from the vehicle.
 for(const key of latched37){const a=list.find(v=>v.key===key);if(!a||Math.hypot(a.x-tr.x,a.z+tr.s)>car().l*.5+a.rad+3)latched37.delete(key)}
}
function roadUserResult37(r,kind,speed){
 const fine=globalThis.yatraBasic63?0:kind==='pedestrian'?2500:900
 const already=Math.max(0,Number(r.damage)||0)
 r.damage=Math.min(100,already+Math.max(1,Math.min(18,Math.round(speed*(kind==='pedestrian'?.56:.9)))))
 r.fines=(r.fines||0)+fine
 if(r.free)state.cash=Math.max(0,(state.cash||0)-fine)
 if(!globalThis.yatraBasic63)state.rep=Math.max(0,(state.rep??75)-(kind==='pedestrian'?5:2))
 r.safetyContacts37=(r.safetyContacts37||0)+1
 r.contact32=kind==='pedestrian'?'Pedestrian contact':'Animal contact'
 r.comfort=Math.max(0,(r.comfort??100)-8)
 reportHit32(r)
 if(typeof roadUserImpact38==='function')roadUserImpact38(r,kind,speed,already)
}
function roadSafety37(r,q,prev,speed){
 if(lesson||roadTrip37!==r||!roadUsers37.length)return false
 const curr={x:r.x,z:-r.s}
 // A stationary vehicle is not fined when someone walks nearby.
 const motion=Math.hypot(curr.x-prev.x,curr.z-prev.z)
 if(motion<.001||motion>40||speed<.04)return false
 const y=isWorld()?rideY28(r.x,-r.s,r.yaw):height(r.s)
 for(const a of roadUsers37){
  if(![a.x,a.y,a.z,a.rad,y].every(Number.isFinite)||Math.abs(a.y-y)>1.35)continue // separate flyovers, ramps, and sidewalks below
  if(Math.hypot(a.x-curr.x,a.z-curr.z)>q.l*.5+q.w+3)continue
  if(!sweptBox37(prev,curr,a.x,a.z,r.yaw,q.w*.48,q.l*.49,a.rad))continue
  r.x=prev.x;r.s=-prev.z;r.v=r.acc13=r.yawRate=0;cruise=false
  if(!latched37.has(a.key)&&!(typeof pedestrianProtected40==='function'&&pedestrianProtected40(a.key,r))){
   latched37.add(a.key);roadUserResult37(r,a.kind,speed)
   if(typeof actorContactNormal39==='function'){
    const normal=actorContactNormal39(prev,curr,r.yaw,q.w*.48,q.l*.49,a);
    if(a.kind==='pedestrian'&&typeof startPedestrian40==='function')startPedestrian40(a,r,speed,normal);
    else if(typeof startActorReaction39==='function')startActorReaction39(a,r,speed,normal);
   }
   r.hand=true;r.shock=.10
   keys.gas=false;padGas=false;release9('gas')
   buzz9(100);tone(95,.18,.09)
   notice(a.kind==='pedestrian'?L('Pedestrian contact • stop and check • release parking brake when clear','पैदलयात्री सम्पर्क • रोकेर जाँच्नुहोस्'):L('Animal contact • stop and check • release parking brake when clear','जनावर सम्पर्क • रोकेर जाँच्नुहोस्'))
   warning=5;save()
  }
  return true
 }
 // A brief warning gives the driver time to brake, not an automatic steering assist.
 if(speed>2&&r.clock>(r.safetyHint37||0)){
  const d=Math.min(23,Math.max(6,speed*1.1+speed*speed/10)),dir=r.rev?-1:1
  const ahead={x:curr.x-Math.sin(r.yaw)*d*dir,z:curr.z-Math.cos(r.yaw)*d*dir}
  const hazard=roadUsers37.find(a=>Math.abs(a.y-y)<=1.35&&sweptBox37(curr,ahead,a.x,a.z,r.yaw,q.w*.53,q.l*.50,a.rad))
  if(hazard){r.safetyHint37=r.clock+3;notice(hazard.kind==='pedestrian'?L('Pedestrian ahead • slow down','अगाडि पैदलयात्री • बिस्तारै'):L('Animal ahead • slow down','अगाडि जनावर • बिस्तारै'))}
 }
 return false
}
// Nearby AI traffic leaves space for visible people/animals on the same road level.
function actorGap37(a,dx,dz){
 if(roadTrip37!==tr||!roadUsers37.length||Math.hypot(a.x-tr.x,a.z+tr.s)>78)return Infinity
 const half=a.spec24.l*.5,side=a.spec24.w*.5,y=a.path&&a.m?.position? a.m.position.y:roadY28(a.e,a.x,a.z)
 let gap=Infinity
 for(const b of roadUsers37){
  if(![b.x,b.y,b.z,b.rad,y].every(Number.isFinite)||Math.abs(b.y-y)>1.35)continue
  const x=b.x-a.x,z=b.z-a.z,along=x*dx+z*dz
  if(along<0||along>39)continue
  const lateral=x*dz-z*dx,margin=side+b.rad+.18
  const lateralRate=(b.ux||0)*dz-(b.uz||0)*dx
  const time=Math.min(1.65,along/Math.max(4,a.speed||0))
  const predicted=lateral+lateralRate*time
  const entering=lateral*lateralRate<0&&(lateral*predicted<=0||Math.abs(predicted)<=margin)
  if(Math.abs(lateral)>margin&&!entering)continue
  gap=Math.min(gap,Math.max(0,along-half-b.rad-(b.kind==='animal'?1.15:.7)-(entering?.85:0)))
 }
 return gap
}

;
// city38.js
// Locally modeled Kathmandu street details. These are cosmetic: none participates
// in lane rules, collision geometry, signal animation, or the underlying stop signs.
const cityPalette38=[
 ['मोमो घर','#833c30',0xbf694d,0xe9c385],
 ['चिया पसल','#754b30',0xa8794b,0xefce9f],
 ['किराना पसल','#284f45',0x4f8170,0xf1bb58],
 ['तरकारी पसल','#405729',0x829157,0xdba157],
 ['औषधि पसल','#264d66',0x568298,0xebeee1]
]
const templeIds38=new Set([36,100,120,155,158])
const cityMaterial38=new T.MeshLambertMaterial({flatShading:true})
const cityMeshMatrix38=new T.Object3D(),cityMeshColor38=new T.Color()
const maxDecorBoxes38=264
function cityBox38(c,col,x,y,z,w,h,d,yaw=0,rz=0){
 const parts=c.cityParts38??=[]
 if(parts.length<maxDecorBoxes38)parts.push([col,x,y,z,w,h,d,yaw,rz])
}
function citySignsParent38(c){
 if(!c.citySigns38){c.citySigns38=new T.Group();c.g.add(c.citySigns38)}
 return c.citySigns38
}
function storefront38(c,x,z,ex,ez,angle,len,y,step,shop,heritage,seed){
 if(!shop||len<4.4||step<2.6||(c.cityShops38||0)>=4||state.eco)return
 c.cityShops38=(c.cityShops38||0)+1
 const type=Math.floor(Math.abs(seed))%cityPalette38.length
 const [title,bg,paint,accent]=cityPalette38[type],wood=heritage?0x714832:0x4d5050
 const point=(u,v)=>[x+u*cos(angle)+ex*v,z-u*sin(angle)+ez*v]
 const box=(col,u,h,v,W,H,D,tilt=0)=>{
  const [X,Z]=point(u,v);cityBox38(c,col,X,y+h,Z,W,H,D,angle,tilt)
 }
 const width=min(len*.73,4.2),signY=step-.47
 box(wood,0,signY,.24,width+.21,.61,.20)
 const [sx,sz]=point(0,.357)
 tag28(citySignsParent38(c),title,width,.46,sx,y+signY,sz,bg,angle)
 const k=width*.35
 // A small service hatch and a shop-specific display, behind the awning line.
 box(paint,-k,1.39,.24,.37,1.79,.31)
 box(paint,k,1.39,.24,.37,1.79,.31)
 box(wood,0,.89,.36,width*.82,.15,.55)
 box(accent,0,1.005,.39,width*.88,.09,.57)
 if(type===2||type===3){
  for(let j=-1;j<=1;j++){
   box(wood,j*width*.231,1.12,.44,width*.20,.22,.41)
   for(let t=-1;t<=1;t++)box([0xc76a48,0xe8b054,0x6c8a4d][(t+j+4)%3],(j*.231+t*.05)*width,1.25,.46,width*.05,.13,.22)
  }
 }else if(type===0||type===1){
  for(let j=-1;j<=1;j++)box(j===0?accent:0xe2ddd2,j*.22,1.115,.47,.12,.14,.15)
 }else{
  box(0xf7eee0,0,1.28,.54,.42,.42,.04)
  box(0xb34541,0,1.28,.568,.27,.075,.022)
  box(0xb34541,0,1.28,.572,.075,.27,.022)
 }
}
function temple38(c,l,x,z){
 if(!templeIds38.has(l.num)||state.eco)return
 const y=ground8(x,z),brick=0x995742,timber=0x472e24,copper=l.num===100?0xe3b44f:0xbe8051
 const tiers=l.num===155?5:l.num===100?2:3
 for(let face=0;face<4;face++){
  const a=face*pi*.5
  const B=(color,u,h,v,w,H,d,rz=0)=>cityBox38(c,color,x+u*cos(a)+v*sin(a),y+h,z-u*sin(a)+v*cos(a),w,H,d,a,rz)
  // Recessed lintels and small-scale strut geometry on the existing pagoda tiers.
  for(let t=0;t<tiers;t++){
   const size=13.6-t*2.15,h=3.6+t*4.42,v=size*.51
   for(const side of [-1,1]){
    const u=side*size*.37
    B(timber,u,h+1.68,v+.32,.32,2.93,.36,-side*.13)
    B(copper,u,h+2.58,v+.534,.38,.25,.13)
    B(brick,u,h+.46,v+.50,.53,.25,.48)
   }
   B(copper,0,h+2.73,v+.32,size*.83,.128,.29)
  }
 }
}
function bayBadge38(c,l,x,y,z,dx,dz){
 if((c.cityBays38||0)>=5)return
 c.cityBays38=(c.cityBays38||0)+1
 const yaw=l.yaw27+pi,X=x-dx*.091,Z=z-dz*.091
 // Place the wayfinding badge under the existing destination plaque, on the
 // same poles with no additional object entering the passenger bay.
 tag28(c.g,'बस बिसौनी  •  BUS STOP',4.9,.56,X,y+2.72,Z,'#234658',yaw)
}
function finishCity38(c){
 if(!c.cityParts38?.length)return
 const pieces=c.cityParts38
 const mesh=new T.InstancedMesh(new T.BoxGeometry(),cityMaterial38,pieces.length)
 for(let i=0;i<pieces.length;i++){
  const [color,x,y,z,w,h,d,yaw,rz]=pieces[i],m=cityMeshMatrix38
  m.position.set(x,y,z);m.scale.set(w,h,d);m.rotation.set(0,yaw,rz,'YXZ');m.updateMatrix()
  mesh.setMatrixAt(i,m.matrix);mesh.setColorAt(i,cityMeshColor38.set(color))
 }
 mesh.instanceMatrix.needsUpdate=true;mesh.instanceColor.needsUpdate=true
 mesh.computeBoundingSphere();c.g.add(mesh);c.cityDecor38=mesh;c.cityParts38=null
}
function disposeCity38(c){
 // The ordinary cell traversal disposes geometry and label textures, but the
 // instance matrix/color attributes also need the mesh's dispose event.
 c.cityDecor38?.dispose()
}
function cityDecorRange38(quality,eco,saver,adaptive,scale,load,underPressure){
 if(eco||saver||quality===0)return 68
 if(adaptive&&(load>(underPressure?25:28)||scale<(underPressure?.86:.82)))return 94
 return quality>1?171:136
}
function drawCity38(c,x,z,t){
 if(!c.citySigns38&&!c.cityDecor38)return
 // Cull by distance to the nearest edge, not the tile center: a player at a
 // tile corner must still see the storefront next to the vehicle.
 const dx=max(0,abs(c.i*200+100-x)-100),dz=max(0,abs(c.j*200+100-z)-100),d2=dx*dx+dz*dz
 const range=cityDecorRange38(state.quality,state.eco,saver31,state.adapt,scale19,load13,c.cityPressure38)
 c.cityPressure38=range===94
 if(c.cityDecor38)c.cityDecor38.visible=d2<range*range
 if(c.citySigns38)c.citySigns38.visible=d2<280*280
}

;
// company38.js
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

;
// incidents38.js
// A non-graphic, offline incident response workflow. All responders are simulated.
// The legacy collision report, repair prices, and insurance settlement remain authoritative.
const responseTimes38=Object.freeze({police:10,ambulance:8,assistance:6})
const cap38=(value,lo=0,hi=100)=>Math.min(hi,Math.max(lo,Number(value)||0))
function damageProfile38(r){
 if(!r)return null
 const total=cap38(r.damage)
 const d=r.damage38??={front:0,rear:0,left:0,right:0,headL:0,headR:0,tyreL:0,tyreR:0,total}
 // Existing repair/service/tow methods update the total; keep components in step with them.
 if(total<d.total){const ratio=d.total?total/d.total:0
  for(const key of ['front','rear','left','right','headL','headR','tyreL','tyreR'])d[key]=cap38(d[key]*ratio)
 }
 d.total=total
 return d
}
function impactDamage38(r,added,speed,face,side){
 const d=damageProfile38(r)
 if(!d||!(added>0))return
 added=cap38(added);speed=cap38(speed);side=cap38(side,-1,1)
 const end=face<0?'rear':'front',edge=side<0?'left':'right',wheel=side<0?'tyreL':'tyreR'
 d[end]=cap38(d[end]+added)
 if(Math.abs(side)>=.32)d[edge]=cap38(d[edge]+added*Math.abs(side))
 if(end==='front'){
  d.headL=cap38(d.headL+added*(.72-.50*side))
  d.headR=cap38(d.headR+added*(.72+.50*side))
 }
 if(Math.abs(side)>=.35||speed>=12)d[wheel]=cap38(d[wheel]+added*(.44+.66*Math.abs(side)))
 d.total=cap38(r.damage)
}
function tyreGrip38(r){
 if(!r?.damage38||r.flat)return 1 // legacy flat tyre already applies its own penalty
 const d=damageProfile38(r)
 return 1-.24*Math.max(d.tyreL,d.tyreR)/100
}
function responseIncident38(r,kind,speed){
 if(!r||!['pedestrian','animal','vehicle','obstacle'].includes(kind))return null
 const previous=r.incident38
 if(previous&&previous.stage!=='closed')return previous // never replace an outstanding response
 const required=kind==='pedestrian'?['police','ambulance']:
  kind==='animal'?['police']:['assistance']
 const incident={kind,speed:cap38(speed),stage:'stop',required,requests:{},hazards:false}
 r.incident38=incident
 return incident
}
function parkedResponse38(r){return !!r?.hand&&Number.isFinite(r.v)&&Math.abs(r.v)<.32}
function responseAction38(r,action){
 const i=r?.incident38
 if(!i||i.stage==='closed'||!parkedResponse38(r))return false
 if(action==='secure'){if(i.stage!=='stop')return false;i.stage='check';i.hazards=true;return true}
 if(action==='check'){if(i.stage!=='check')return false;i.stage='call';return true}
 if(i.stage!=='call')return false
 if(action==='close'){
  if(!i.required.every(s=>i.requests[s]?.status==='arrived'))return false
  if(Object.values(i.requests).some(s=>s.status==='enroute'))return false
  i.stage='closed';i.hazards=false;return true
 }
 if(!Object.prototype.hasOwnProperty.call(responseTimes38,action)||i.requests[action])return false
 i.requests[action]={status:'enroute',left:responseTimes38[action]}
 return true
}
function responseTick38(r,dt){
 const i=r?.incident38
 if(i?.stage!=='call'||!parkedResponse38(r)||!(dt>0))return false
 let changed=false
 for(const s of Object.values(i.requests))if(s.status==='enroute'){
  s.left=Math.max(0,s.left-Math.min(dt,1))
  if(s.left===0){s.status='arrived';changed=true}
 }
 return changed
}
function vehicleImpact38(r,speed,nx,nz,before,kind){
 if(!r||lesson)return
 const added=Math.max(0,cap38(r.damage)-cap38(before))
 if(added<=0&&!(speed>=6&&!r.incident38))return
 const x=Number(nx)||0,z=Number(nz)||0,yaw=Number(r.yaw)||0
 const f=(x*Math.sin(yaw)+z*Math.cos(yaw))>=0?1:-1
 const side=z*Math.sin(yaw)-x*Math.cos(yaw)
 impactDamage38(r,added,speed,f,side)
 if(speed>=6)responseIncident38(r,kind==='vehicle'?'vehicle':'obstacle',speed)
}
function roadUserImpact38(r,kind,speed,before){
 if(!r||lesson)return
 impactDamage38(r,Math.max(0,cap38(r.damage)-cap38(before)),speed,1,0)
 responseIncident38(r,kind,speed)
}
function incidentTick38(dt){
 if(!lesson&&responseTick38(tr,dt)){
  notice(L('Simulated responder arrived · Pause → Incident response','अभ्यास सेवा आइपुग्यो · रोक्नुहोस् → घटना व्यवस्थापन'))
  save()
 }
}
function incidentMenuRow38(){
 return mode==='pause'&&tr&&!lesson?[[L('Incident response','घटना व्यवस्थापन'),'incidentMenu38()']]:[]
}
function incidentMenu38(){
 if(mode!=='pause'||!tr||lesson)return
 const i=tr.incident38,rows=[],parts=[L('Simulation only. No real emergency calls are placed.','यो खेलको अभ्यास हो। वास्तविक आपतकालीन फोन हुँदैन।')]
 const labels={police:L('Police','प्रहरी'),ambulance:L('Ambulance','एम्बुलेन्स'),assistance:L('Roadside assistance','सडक सहायता')}
 if(!i||i.stage==='closed')parts.push(i?L('Response completed.','घटना व्यवस्थापन पूरा भयो।'):L('No active incident.','सक्रिय घटना छैन।'))
 else{
  if(!parkedResponse38(tr))parts.push(L('Stop in a safe place and apply the parking brake.','सुरक्षित ठाउँमा रोकेर पार्किङ ब्रेक लगाउनुहोस्।'))
  else if(i.stage==='stop')rows.push([L('Secure scene · switch on hazards','सुरक्षित बनाउनुहोस् · हाजार्ड बत्ती'),'incidentChoose38("secure")'])
  else if(i.stage==='check')rows.push([L('Check the scene and occupants','घटना स्थल र यात्रु जाँच्नुहोस्'),'incidentChoose38("check")'])
  else {
   for(const key of Object.keys(labels)){
    const s=i.requests[key]
    if(s)parts.push(labels[key]+' · '+(s.status==='arrived'?L('Arrived','आइपुग्यो'):L('On the way','बाटोमा')+' '+Math.ceil(s.left)+' s'))
    if(!s)rows.push([labels[key]+(i.required.includes(key)?' *':'')+' · '+L('Request','बोलाउनुहोस्'),'incidentChoose38("'+key+'")'])
   }
   if(Object.values(i.requests).some(s=>s.status==='enroute'))rows.push([L('Wait in cab with parking brake set','पार्किङ ब्रेक लगाएर क्याबमा पर्खनुहोस्'),'resume()'])
   if(i.required.every(key=>i.requests[key]?.status==='arrived')&&!Object.values(i.requests).some(s=>s.status==='enroute'))
    rows.push([L('Complete response','घटना व्यवस्थापन सक्नुहोस्'),'incidentChoose38("close")'])
  }
 }
 const d=tr.damage38&&damageProfile38(tr)
 if(d)parts.push(incidentDamageText38(tr))
 grid(L('Incident response','घटना व्यवस्थापन'),parts.filter(Boolean).join('<br>'),rows.concat([
  [L('Reports, insurance and tow','प्रतिवेदन, बीमा र टो'),'reports32()'],
  [L('Repair and roadside support','मर्मत र सडक सहायता'),'emergency31()'],
  [L('Back','फर्कनुहोस्'),'return32()']]))
}
function incidentChoose38(action){
 if(mode!=='pause'||!tr||lesson)return
 if(responseAction38(tr,action))save()
 incidentMenu38()
}
function incidentDamageText38(r){
 if(!r?.damage38)return ''
 const d=damageProfile38(r),out=[]
 if(Math.max(d.front,d.rear,d.left,d.right)>=12)out.push(L('Bodywork','बडी')+' '+Math.round(Math.max(d.front,d.rear,d.left,d.right))+'%')
 if(Math.max(d.headL,d.headR)>=12)out.push(L('Headlight','हेडलाइट')+' '+Math.round(Math.max(d.headL,d.headR))+'%')
 if(Math.max(d.tyreL,d.tyreR)>=10)out.push(L('Tyre','टायर')+' '+Math.round(Math.max(d.tyreL,d.tyreR))+'%')
 return out.join(' · ')
}
function incidentHud38(r){
 if(!r||lesson)return
 const el=$('condition'),detail=incidentDamageText38(r)
 if(detail)el.textContent+=' • '+detail
 if(r.incident38&&r.incident38.stage!=='closed')el.textContent+=' • '+L('Pause → Incident response','रोक्नुहोस् → घटना व्यवस्थापन')
}
function incidentLights38(m,r,t,light){
 const groups=m?.userData?.lights
 if(!groups)return
 const d=r?.damage38&&damageProfile38(r),active=!!r&&!lesson
 if(active&&d&&light.intensity>0){
  light.intensity*=1-(d.headL+d.headR)*.0043
  light.distance*=1-Math.max(d.headL,d.headR)*.004
 }
 for(const o of groups.beam?.children||[]){
  const severity=active&&d?(o.position.x<0?d.headL:d.headR):0
  // Always restore on a repaired/fresh trip as the same rig is reused from the fleet.
  o.visible=severity<84&&(severity<48||(Math.floor(t/125)%5)!==0)
 }
 if(active&&r.incident38?.hazards)for(const key of ['L','R'])if(groups[key])groups[key].visible=t%880<440
}
function incidentWheels38(rollers,r){
 const active=!!r&&!lesson,d=active&&r.damage38&&damageProfile38(r)
 for(const item of rollers||[]){
  if(!item?.hub?.scale)continue
  const severity=d?(item.a<0?d.tyreL:d.tyreR):0
  item.hub.scale.y=1-.14*severity/100 // flatten in chassis space, not rotating wheel space
 }
}
// Feed this offset into the existing pose16 shell deformation pass. It is relative
// to the already-reset original geometry, so nothing accumulates frame over frame.
function incidentPanelDent38(d,x,y,z,w,len,h){
 if(!d||!(w>0&&len>0&&h>0))return 0
 const damage=x<0?d.left:d.right
 if(!(damage>0))return 0
 const edge=cap38((Math.abs(x)-w*.65)/(w*.35),0,1)
 const centre=cap38(1-Math.abs(z)/(len*.43),0,1)
 const belt=cap38(1-Math.abs(y-h*.44)/(h*.36),0,1)
 return Math.sign(x)*Math.min(.23,w*.17)*damage/100*edge*centre*belt
}

;
// custom38.js
// Optional per-vehicle workshop upgrades. No migration is needed for legacy saves.
const catalogCustom38=Object.freeze({
 livery:{en:'Livery',np:'बाहिरी रङ ढाँचा',items:[
  ['Factory','मूल ढाँचा',0],['Himalayan ribbon','हिमाली धर्का',1100,0xea9670,0xf6e5bd],
  ['Valley sunrise','उपत्यकाको सूर्योदय',1450,0xb5373a,0xffc056],['Midnight coachline','गाढा नीलो धर्का',1850,0x303e71,0x91dbce]]},
 decor:{en:'Exterior decor',np:'बाहिरी सजावट',items:[
  ['Factory','मूल सजावट',0],['Amber badge bar','सुनौलो ब्याज बार',580,0xf6b14f],
  ['Brushed bumper fittings','म्याट धातुको बम्पर',830,0x99b1c0]]},
 interior:{en:'Cab interior',np:'क्याबिन सजावट',items:[
  ['Factory','मूल क्याबिन',0],['Walnut fascia','काठको ड्यासबोर्ड',690,0x6a4636,0xe9b075],
  ['Jade dash trim','हरियो ड्यासबोर्ड',820,0x145b55,0xa1dbba],['Indigo dash trim','नीलो ड्यासबोर्ड',1020,0x3e4977,0xb5c3f6]]},
 horn:{en:'Horn',np:'हर्न',items:[
  ['Factory','मूल हर्न',0],['Classic twin-tone','दुई स्वरको हर्न',350,[360,470]],
  ['Deep air chord','गहिरो हावाको हर्न',620,[158,210,315]],['Valley triple chime','तीन स्वरको घण्टी',790,[392,494,587]]]}
});
const customKeys38=Object.keys(catalogCustom38);
function customEntry38(v){
 const raw=v?.custom38, equipped={}, bought={};
 for(const key of customKeys38){
  const n=catalogCustom38[key].items.length;
  const ids=Array.isArray(raw?.bought?.[key])?raw.bought[key]:[];
  bought[key]=[...new Set(ids.filter(i=>Number.isInteger(i)&&i>0&&i<n))];
  const active=raw?.equipped?.[key];
  equipped[key]=bought[key].includes(active)?active:0;
 }
 return {equipped,bought};
}
function canCustom38(){
 return mode==='menu'&&!state.trip&&!lesson&&!!owned();
}
// Validate mode, ownership, option and available balance again at the point of purchase.
function setCustom38(key,id){
 if(!canCustom38()||!customKeys38.includes(key)||!Number.isInteger(id))return false;
 const opt=catalogCustom38[key].items[id];
 if(!opt)return false;
 const v=owned(),row=customEntry38(v);
 if(row.equipped[key]===id)return true;
 if(id&&!row.bought[key].includes(id)){
  if(!Number.isFinite(state.cash)||state.cash<opt[2])return false;
  state.cash-=opt[2];row.bought[key].push(id);
 }
 row.equipped[key]=id;v.custom38=row;save();applyCustom38();
 if($('wallet'))$('wallet').textContent=money(state.cash);
 return true;
}
function customization38(){
 if(!canCustom38())return;
 remember32(customization38);
 const summary=customEntry38(owned()).equipped;
 grid(L('Vehicle style','सवारी सजावट'),modelName(modelID())+' · '+money(state.cash),
  [...customKeys38.map(key=>{
   const c=catalogCustom38[key],o=c.items[summary[key]];
   return [L(c.en,c.np)+' · '+L(o[0],o[1]),"customizationPicker38('"+key+"')"];
  }),...(typeof identity48==='function'?[[L('Fleet name and number plate','सवारीको नाम र नम्बर'),'identity48()']]:[]),...(typeof workshopStyle46==='function'?[[L('Premium paint, wheels & textiles','विशेष रङ, पाङ्ग्रा र कपडा'),'workshopStyle46()']]:[]),[L('Back','फर्कनुहोस्'),'return32()']]);
}
function customizationPicker38(key){
 if(!canCustom38()||!customKeys38.includes(key))return;
 remember32(customizationPicker38,[key]);
 const c=catalogCustom38[key],data=customEntry38(owned());
 const rows=c.items.map(([en,np,price],id)=>{
  const isActive=data.equipped[key]===id, purchased=!id||data.bought[key].includes(id);
  const verb=isActive?L('Fitted','जडान भएको'):purchased?L('Fit','जडान गर्नुहोस्'):
   state.cash>=price?L('Buy & fit','किनेर जडान गर्नुहोस्'):L('Need more money','रकम पुगेन');
  return [L(en,np)+' · '+verb+(purchased?'':' · '+money(price)),
   isActive?'':"fitCustom38('"+key+"',"+id+")"];
 });
 if(key==='horn')rows.push([L('Preview fitted horn','जडान भएको हर्न सुन्नुहोस्'),'previewCustomHorn38()']);
 rows.push([L('Back','फर्कनुहोस्'),'return32()']);
 grid(L(c.en,c.np),modelName(modelID())+' · '+money(state.cash)+'<br>'+
  L('Bought styles can be fitted again free on this vehicle.','किनेको सजावट यही सवारीमा फेरि निःशुल्क जडान गर्न सकिन्छ।'),rows);
}
function fitCustom38(key,id){
 if(!canCustom38())return;
 if(!setCustom38(key,id))notice(L('Unable to fit this option','यो विकल्प जडान हुन सकेन'));
 customizationPicker38(key);
}
let customGear38=null,customCab38=null,customStamp38='',customParent38=null;
function clearCustomGear38(g){
 if(!g)return;
 g.removeFromParent();
 for(const mesh of g.children){mesh.geometry.dispose();mesh.material.dispose()}
}
function applyCustom38(){
 const a=customEntry38(owned()).equipped,q=car(),id=modelID();
 const parent=running9?.g??fleet[state.k],mark=[id,a.livery,a.decor,a.interior].join(':');
 if(customStamp38===mark&&customParent38===parent&&(!customGear38||customGear38.parent===parent)&&(!customCab38||customCab38.parent===cab))return;
 clearCustomGear38(customGear38);clearCustomGear38(customCab38);
 customGear38=customCab38=null;customStamp38=mark;customParent38=parent;
 const w=q.w/2,d=q.l/2,h=q.h, coach=state.k===1;
 const mesh=(g,color,x,y,z,sx,sy,sz,angle=0)=>{
  const m=new T.Mesh(new T.BoxGeometry(sx,sy,sz),new T.MeshPhongMaterial({color,shininess:32}));
  m.position.set(x,y,z);m.rotation.x=angle;g.add(m);
 };
 if(a.livery||a.decor){customGear38=new T.Group();parent.add(customGear38);}
 if(a.livery){
  const [, , ,main,edge]=catalogCustom38.livery.items[a.livery];
  // Freight stripes remain on the cab, not a removable cargo body or trailer.
  const length=coach?q.l-.45:Math.min(1.72,q.l*.42),z=coach?0:-d+.17+length/2,y=h*.365+.12;
  for(const side of [-1,1]){
   mesh(customGear38,main,side*(w+.061),y,z,.026,.105,length);
   mesh(customGear38,edge,side*(w+.064),y-.078,z+.045,.027,.037,length*.92);
   if(a.livery!==3)mesh(customGear38,edge,side*(w+.064),y+.095,z-length*.33,.027,.041,length*.29,side*.14);
  }
 }
 if(a.decor){
  const color=catalogCustom38.decor.items[a.decor][3];
  for(const side of [-1,1]){
   if(a.decor===1){
    mesh(customGear38,0x302a23,side*w*.53,.54,-d-.168,.30,.089,.10);
    for(let n=-1;n<=1;n++)mesh(customGear38,color,side*w*.53+n*.071,.54,-d-.225,.045,.043,.015);
   }else{
    mesh(customGear38,color,side*w*.72,.51,-d-.162,.38,.075,.094);
    mesh(customGear38,color,side*w*.73,.54,d+.157,.28,.052,.068);
   }
  }
 }
 if(a.interior){
  const [, , ,main,edge]=catalogCustom38.interior.items[a.interior];
  customCab38=new T.Group();cab.add(customCab38);
  mesh(customCab38,main,0,-.325,-.685,1.40,.068,.023);
  mesh(customCab38,edge,0,-.309,-.668,1.35,.016,.014);
  for(const side of [-1,1])mesh(customCab38,edge,side*.55,-.310,-.655,.025,.034,.015);
 }
}
function customHorn38(){
 const id=customEntry38(owned()).equipped.horn;
 const notes=catalogCustom38.horn.items[id]?.[3];
 if(!notes)return false;
 if(id===3)notes.forEach((hz,i)=>setTimeout(()=>tone(hz,.22,.0475,'triangle'),i*110));
 else notes.forEach(hz=>tone(hz,id===2?.49:.33,.039,id===2?'sawtooth':'triangle'));
 return true;
}
function previewCustomHorn38(){
 if(!canCustom38())return;
 initSound();
 // Do not invoke the traffic-response horn while previewing in the garage.
 if(!customHorn38())airHorn19();
}

function showCustom38(){if(typeof applyIdentity48==='function')applyIdentity48(fleet[state.k]);if(typeof bodyScuffs48==='function')bodyScuffs48(fleet[state.k],mode==='menu'?null:tr);if((customGear38&&!customGear38.parent)||(customCab38&&!customCab38.parent))applyCustom38();if(customGear38)customGear38.visible=true;if(customCab38)customCab38.visible=true;}

;
// rental41.js
// The lease is paid access, never ownership. The game uses a rolling 24-hour
// rental day; the number of shifts within it is unlimited.
const rentalDay41=86400000
function rentFee41(i,prices=stickers){
 const price=Number(prices[i]);return Number.isFinite(price)&&price>0?Math.max(100,Math.min(350,Math.round(price*.004/25)*25)):0;
}
function rentalStateValid41(s){
 const r=s.rental41
 if(r==null)return true
 if(!(r&&typeof r==='object'&&Number.isInteger(r.id)&&catalogue[r.id]&&r.fee===rentFee41(r.id)))return false
 return r.v===undefined||r.v===2&&Number.isSafeInteger(r.started)&&r.started>=0&&r.until===r.started+rentalDay41
}
function rentalFor41(s,i,now=Date.now()){
 if(!Number.isInteger(i)||s.rental41?.id!==i||s.owned[i]||!rentalStateValid41(s))return null
 const r=s.rental41
 return r.v!==2||now<r.until||s.trip?.rental41?r:null
}
function rentalEvent41(s,i,type,fee=0,when=Date.now()){
 const before=Array.isArray(s.rentalHistory41)?s.rentalHistory41:[]
 s.rentalHistory41=[{id:i,type,fee,when},...before].slice(0,30)
}
function expireRental41(s,now=Date.now()){
 const r=s.rental41
 if(!s.trip&&r?.v===2&&r.until<=now){rentalEvent41(s,r.id,'expired',0,r.until);delete s.rental41;return true}
 return false
}
function canDrive41(i=modelID()){return !!(state.owned[i]||rentalFor41(state,i))}
function rentAllowed41(s,i,now=Date.now()){
 return Number.isInteger(i)&&!!catalogue[i]&&!s.owned[i]&&!rentalFor41(s,i,now)&&!s.trip&&Number.isFinite(s.cash)&&s.cash>=0&&rentFee41(i)>0;
}
function hireRental41(s,i,now=Date.now()){
 if(!Number.isSafeInteger(now)||now<0||!rentAllowed41(s,i,now))return false
 expireRental41(s,now)
 if(s.rental41)clearRental41(s,s.rental41.id,'replaced',now)
 const fee=rentFee41(i)
 s.cash-=fee;s.rental41={v:2,id:i,fee,started:now,until:now+rentalDay41}
 s.rentalTotal41=Math.max(0,Number.isFinite(s.rentalTotal41)?s.rentalTotal41:0)+fee
 rentalEvent41(s,i,'hired',fee,now);return true
}
function clearRental41(s,i,type='returned',now=Date.now()){
 if(s.rental41?.id!==i)return false
 delete s.rental41;rentalEvent41(s,i,type,0,now);return true
}
function settleRental41(s,i,r,now=Date.now()){
 if(!r.rental41||s.rental41?.id!==i)return
 if(s.rental41.v!==2){if(!r.free)clearRental41(s,i,'completed',now);return}
 if(s.rental41.until<=now)clearRental41(s,i,'expired',now)
}
function rentalAsk41(i){
 if(mode!=='menu'||!rentAllowed41(state,i))return vehicle35(i)
 const fee=rentFee41(i)
 grid(L('Rent vehicle','सवारी भाडामा'),line(L('Vehicle','सवारी'),modelName(i))+
 line(L('24-hour rental fee','२४ घण्टाको भाडा'),money(fee))+line(L('Balance after fee','भाडापछिको मौज्दात'),money(state.cash-fee))+
 '<p>'+L('One fee covers all shifts started in the next 24 hours. An active shift can finish after expiry. Rent does not count towards ownership.','२४ घण्टाभित्र सुरु गरिएका यात्रामा एकपटक मात्रै भाडा लाग्छ। समय सकिएपछि चलिरहेको यात्रा पूरा गर्न सकिन्छ। भाडा खरिद मूल्यमा जोडिँदैन।')+'</p>'+
 (state.cash<fee?'<p>'+L('You can start with a small negative balance. Earnings repay it; another hire is unavailable until the balance is non-negative.','थोरै ऋणात्मक मौज्दातमा सुरु गर्न सकिन्छ। आम्दानीले तिर्नुहोस्। मौज्दात ऋणात्मक हुँदा फेरि भाडामा लिन सकिँदैन।')+'</p>':'')+
 (state.rental41?'<p>'+L('This replaces your existing rental without a refund.','यसले पुरानो भाडा बिना फिर्ता बदल्छ।')+'</p>':''),[
 [L('Confirm rent · ','भाडा पक्का · ')+money(fee),'rentVehicle41('+i+')'],[L('Back','फर्कनुहोस्'),'return32()']])
}
function rentVehicle41(i){
 if(mode!=='menu'||!hireRental41(state,i))return vehicle35(i)
 choose9(i);closePanel();notice(L('Vehicle rented for 24 hours','२४ घण्टाका लागि सवारी भाडामा लिइयो'))
}
function returnRental41(i){
 if(mode!=='menu'||state.trip||!rentalFor41(state,i))return
 clearRental41(state,i);save();refresh();closePanel()
}
function rentalStatus41(r,now=Date.now()){
 return r.v===2?L('Time left: ','समय बाँकी: ')+Math.max(0,Math.ceil((r.until-now)/3600000))+' h':L('Legacy one-shift rental','पुरानो एक-यात्रे भाडा')
}
function rentalHistory41(){
 if(expireRental41(state))save()
 const rows=Array.isArray(state.rentalHistory41)?state.rentalHistory41:[]
 const types={hired:['Hired','भाडामा'],returned:['Returned','फर्काइयो'],replaced:['Replaced','बदलियो'],expired:['Expired','समय सकियो'],completed:['Shift completed','यात्रा पूरा'],purchased:['Purchased','किनियो']}
 grid(L('Rental history','भाडा विवरण'),line(L('Lifetime rental fees','कुल भाडा'),money(state.rentalTotal41||0))+
 rows.filter(x=>x&&Number.isInteger(x.id)&&catalogue[x.id]&&Object.hasOwn(types,x.type)&&Number.isFinite(x.when)).map(x=>line(modelName(x.id)+' · '+new Date(x.when).toLocaleDateString(),L(...types[x.type])+(x.fee?' · '+money(x.fee):''))).join(''),[[L('Back','फर्कनुहोस्'),'driver35()']])
}
function planCredit41(s,i){
 const p=s.rentalPlans41?.[i],price=stickers[i]
 return p?.price===price&&Number.isSafeInteger(p.paid)?Math.min(price,Math.max(0,p.paid)):0
}
function purchaseBalance41(s,i){return Math.max(0,stickers[i]-planCredit41(s,i))}
function closePlan41(s,i){if(s.rentalPlans41)delete s.rentalPlans41[i]}
function planQuote41(s,i){
 if(!Number.isInteger(i)||!catalogue[i]||s.owned[i]||!Number.isSafeInteger(stickers[i])||stickers[i]<=0)return null
 const price=stickers[i],paid=planCredit41(s,i),balance=price-paid
 return {price,paid,balance,principal:Math.min(balance,Math.ceil(price/5)),fee:paid?0:rentFee41(i)}
}
function payPlan41(s,i,now=Date.now()){
 const q=planQuote41(s,i)
 if(!q||s.trip||q.principal<=0||!Number.isFinite(s.cash)||s.cash<q.principal+q.fee)return false
 s.cash-=q.principal+q.fee
 if(!s.rentalPlans41||typeof s.rentalPlans41!=='object'||Array.isArray(s.rentalPlans41))s.rentalPlans41={}
 s.rentalPlans41[i]={price:q.price,paid:q.paid+q.principal}
 if(q.principal===q.balance){
  s.owned[i]={active:true,due:0,jobs:0,meters:0,paint:i%6}
  clearRental41(s,i,'purchased',now);closePlan41(s,i)
  if(s.goal35===i)delete s.goal35
 }
 return true
}
function planMenu41(i){
 const q=planQuote41(state,i)
 if(!q||mode!=='menu'||state.trip)return vehicle35(i)
 const cost=q.principal+q.fee
 grid(L('Rent-to-own plan','भाडाबाट स्वामित्व योजना'),modelName(i)+line(L('Full purchase price','पूरा खरिद मूल्य'),money(q.price))+
 line(L('Paid towards ownership','खरिदमा जम्मा'),money(q.paid))+line(L('Purchase balance','खरिदमा बाँकी'),money(q.balance))+
 line(L('Purchase payment today','आजको खरिद किस्ता'),money(q.principal))+line(L('One-time setup fee today','आजको एकपटकको योजना शुल्क'),money(q.fee))+
 '<p>'+L('Payments are manual. Ownership begins only when the full purchase price is paid. An active rental is billed separately; joining the plan does not add rental days.','किस्ता आफैँ तिर्नुहोस्। पूरा खरिद मूल्य तिरेपछि मात्र स्वामित्व पाइन्छ। भाडा छुट्टै हो र योजनाले भाडाको समय बढाउँदैन।')+'</p>',
 [...(state.cash>=cost?[[L('Confirm payment · ','भुक्तानी पक्का · ')+money(cost),'planPayMenu41('+i+')']]:[]),[L('Back','फर्कनुहोस्'),'vehicle35('+i+')']])
}
function planPayMenu41(i){
 if(mode!=='menu'||!payPlan41(state,i))return planMenu41(i)
 if(state.owned[i])choose9(i);else{save();refresh()}
 if(state.owned[i])garage35();else planMenu41(i)
}

;
// dashboard42.js
// Accessible live cockpit controls. These buttons actuate the same driving systems,
// so the indications always reflect vehicle state, not independent animations.
function dashIndicators42(r,signals,beam,engineBrake,wiper,hazards=false){
 const n=x=>Number.isFinite(x)?x:0
 const ev=[8,13,23].includes(modelID())
 return {left:signals==='L'||hazards,right:signals==='R'||hazards,hazard:!!hazards,park:!!r.hand,
  brake:!!engineBrake,engine:!!r.engine,low:r.fuel<15,hot:n(r.temp)>100,flat:!!r.flat,
  abs:!!r.abs33,beam:beam===3,wiper:wiper!==0,ev,odo:Math.max(0,n(r.distance34))/1000}
}
function hazards42(){
 if(mode!=='drive'||walking||!tr)return
 tr.hazard42=!tr.hazard42
 if(tr.hazard42)signal=''
 tone(680,.045,.08);save();dashFrame42(performance.now(),true)
}
function dashRetarder42(){
 if(mode!=='drive'||walking)return
 retarder=!retarder
 notice(retarder?L('Engine brake enabled','इन्जिन ब्रेक चालु'):L('Engine brake disabled','इन्जिन ब्रेक बन्द'))
 dashFrame42(performance.now(),true)
}
function dashPark42(){if(mode!=='drive')return;handbrake();dashFrame42(performance.now(),true)}
let dashLiveKey42='',dashLiveTime42=-1000
function dashFrame42(t,force=false){
 if(typeof cabinFrame45==='function')cabinFrame45()
 const visible=mode==='drive'&&cam===1&&!walking&&!photo&&cab.visible&&state.switch32!==0&&$('cabTools').hidden&&$('tuner13').hidden
 if(!visible||!tr)return
 if(!force&&t-dashLiveTime42<100)return
 dashLiveTime42=t
 const x=dashIndicators42(tr,signal,beams,retarder,wipe,tr.hazard42)
 const q=typeof cabLive45==='function'?cabLive45(tr,modelID()):null
 const key=[q?.fuel,q?.air,x.hazard,x.park,x.brake,x.left,x.right,x.hot,x.low,x.flat,x.abs,x.beam,x.odo.toFixed(1),tr.climate48?.fog>.15,tr.door,tr.right11,tr.rear11,tr.baggage32,tr.failed,tr.fade17,tr.air<36].join('|')
 if(key===dashLiveKey42&&!force)return
 dashLiveKey42=key
 for(const [id,on] of [['hazard42',x.hazard],['park42',x.park],['retard42',x.brake]]){
  const el=$(id);el.classList.toggle('lit32',on);el.setAttribute('aria-pressed',String(on))
 }
 const labels=[x.left?'◀':'',x.right?'▶':'',x.beam?'HIGH':'',x.park?'PARK':'',x.abs?'ABS':'',x.hot?'TEMP!':'',x.low?'LOW '+(x.ev?'CHARGE':'FUEL'):'',x.flat?'TYRE!':'',tr.failed?'SERVICE!':'',tr.door||tr.right11||tr.rear11||tr.baggage32?'DOOR!':'',heavy17()&&tr.air<36?'AIR!':'',tr.fade17?'BRAKES!':'',tr.climate48?.fog>.15?'DEFOG':''].filter(Boolean)
 $('indicator42').textContent=(labels.length?labels.join(' · ')+'  |  ':'')+x.odo.toFixed(1)+' km'+(q?'  |  '+(q.ev?'EV':'F')+' '+q.fuel+'%'+(heavy17()?' · AIR '+q.air+'%':''):'')
}
function chooseClock42(){
 if(state.trip||mode!=='menu')return conditions34()
 grid(L('Game clock','खेलको समय'),L('Set the next drive time. The clock advances while driving and pauses with the game.','अर्को यात्राको समय मिलाउनुहोस्। चलाउँदा मात्र समय अघि बढ्छ।'),[
 ...[6,8,12,18,23].map(h=>[formatTime39(h)+' · '+L(phaseSchedule39(h).name,phaseSchedule39(h).np),'selectClock42('+h+')']),
 [L('Back','फर्कनुहोस्'),'conditions34()']])
}
function selectClock42(h){if(state.trip||mode!=='menu'||![6,8,12,18,23].includes(h))return;state.time=3;state.hour39=h;save();conditions34()}

;
// performance42.js
// Adaptive CPU budget works independently of the user-selected quality. Sample actual
// rendered frames, apply hysteresis, never lower simulation frequency or collision checks.
function budgetLevel42(prior,fps,target,lowCount,goodCount){
 const ratio=fps/Math.max(15,target)
 const low=ratio<.76,good=ratio>.94
 let down=low?lowCount+1:0,up=good?goodCount+1:0,level=prior
 if(down>=2){level=Math.min(2,prior+1);down=0;up=0}
 if(up>=5){level=Math.max(0,prior-1);down=0;up=0}
 return {level,down,up}
}
let frameBudget42={level:0,down:0,up:0}
function perfSample42(fps){
 if(mode!=='drive'||document.hidden||!state.adapt||photo||lesson){frameBudget42={level:0,down:0,up:0};return}
 const target=saver31||state.eco?30:Math.min(60,[30,45,60,90,120][state.fps]||60)
 frameBudget42=budgetLevel42(frameBudget42.level,fps,target,frameBudget42.down,frameBudget42.up)
}
function perfTier42(){return state.adapt&&!photo&&!lesson?Math.max(saver31||state.eco?1:0,frameBudget42.level):0}
function hudPeriod42(){return [70,95,125][perfTier42()]}
function streamRadius42(range){return range===2?3:range===0&&perfTier42()>0?1:2}
function streamBudget42(){return [3.55,1.7,.85][perfTier42()]}
let clusterTime42=-1000,clusterCritical42=''
function clusterDue42(t,r){
 const critical=[r.engine,r.hand,r.flat,r.abs33,r.hazard42,signal,beams,r.temp>100,r.fuel<15].join('|')
 if(critical!==clusterCritical42||t-clusterTime42>=[33,50,83][perfTier42()]){clusterTime42=t;clusterCritical42=critical;return true}
 return false
}
let shadowTime42=-1000
function shadowDue42(t){const gap=[0,45,80][perfTier42()];if(t-shadowTime42>=gap){shadowTime42=t;return true}return false}

// Incremental city occupancy. Bin geometry and object order match the previous
// full rebuild. Full-list callers still see every collider in insertion order.
const cityPerf42={addedBlocks:0,retiredBlocks:0,actorChecks:0,actorGroupsSkipped:0,decorTicks45:0,decorSkipped45:0}
function forBlockBin42(b,x,z,pad,visit){
 if(!Number.isFinite(x+z+b.w+b.d)||b.w<0||b.d<0)return
 const l=Math.floor((x-b.w-pad)/32),r=Math.floor((x+b.w+pad)/32)
 const t=Math.floor((z-b.d-pad)/32),v=Math.floor((z+b.d+pad)/32)
 for(let i=l;i<=r;i++)for(let j=t;j<=v;j++)visit(i*4096+j)
}
function addCityCell42(c,blocks,bins,lights){
 for(const b of c.blocks){
  blocks.push(b);cityPerf42.addedBlocks++
  forBlockBin42(b,b.x,b.z,2,k=>{
   const a=bins.get(k);if(a)a.push(b);else bins.set(k,[b])
  })
 }
 for(const l of c.light)lights.push(l)
}
function compactCityArray42(array,drop){
 let j=0
 for(let i=0;i<array.length;i++){const x=array[i];if(!drop.has(x))array[j++]=x}
 array.length=j
}
function removeCityCells42(retired,blocks,bins,lights){
 if(!retired.length)return
 const dropBlocks=new Set(),dropLights=new Set(),keys=new Set()
 for(const c of retired){
  for(const b of c.blocks){
   dropBlocks.add(b);cityPerf42.retiredBlocks++
   // Parked objects can acquire historic bin aliases during a push. Cover
   // their full legal movement around the original centre when retiring them.
   if(b.park39){
    const reach=typeof parkedRadius39==='number'?parkedRadius39:1.25
    forBlockBin42(b,b.park39.originX,b.park39.originZ,2+reach,k=>keys.add(k))
   }
   forBlockBin42(b,b.x,b.z,2,k=>keys.add(k))
  }
  for(const l of c.light)dropLights.add(l)
 }
 if(dropBlocks.size)compactCityArray42(blocks,dropBlocks)
 if(dropLights.size)compactCityArray42(lights,dropLights)
 for(const k of keys){
  const bin=bins.get(k);if(!bin)continue
  compactCityArray42(bin,dropBlocks);if(!bin.length)bins.delete(k)
 }
}
function peopleBounds42(people){
 let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity
 for(const a of people){
  if(!Number.isFinite(a.x+a.z))continue
  left=Math.min(left,a.x);right=Math.max(right,a.x);top=Math.min(top,a.z);bottom=Math.max(bottom,a.z)
 }
 return [left,right,top,bottom]
}
function peopleNear42(bounds,x,z){
 if(!bounds||!Number.isFinite(bounds[0]))return false
 if(!Number.isFinite(x+z))return true
 const dx=Math.max(bounds[0]-x,0,x-bounds[1]),dz=Math.max(bounds[2]-z,0,z-bounds[3])
 // 147 m is the existing parked-object draw threshold. The extra 2 m exceeds
 // legal parked-object displacement; pedestrians use the smaller 108 m test.
 return dx*dx+dz*dz<149*149
}
function freezeCityMatrices42(c){
 const freeze=o=>{if(o){o.updateMatrix();o.matrixAutoUpdate=false}}
 freeze(c.g)
 for(const o of [c.main31,c.night,c.houses29,c.far31,c.cityDecor38,c.citySigns38])freeze(o)
 for(const o of c.g.children)if(o.userData.label28)freeze(o)
 if(c.citySigns38)for(const o of c.citySigns38.children)if(o.userData.label28)freeze(o)
}

// Shops' shutters and purely visual pedestrians outside the nearby tile band
// can refresh at a lower rate under pressure. Road users/collision/signals
// still receive exactly their existing updates; entering the band immediately
// refreshes cosmetic visibility, as does any change in display state.
function cosmeticCityDue45(c,x,z,t,tier){
 const dx=Math.max(0,Math.abs(c.i*200+100-x)-100),dz=Math.max(0,Math.abs(c.j*200+100-z)-100);
 // Some long roads owned by a cell span its nominal edge. Include the
 // actual authored actors and shutters, with their animation travel margin.
 c.decorActorBounds45??=peopleBounds42([...(c.cast32||[]),...(c.gates32||[]),...(c.shop32||[])]);
 const b=c.decorActorBounds45;
 const bx=Math.max(0,b[0]-x,x-b[1]),bz=Math.max(0,b[2]-z,z-b[3]);
 const key=[tier,!!state.city28,!!state.eco,!!saver31].join('|');
 const gap=tier>=2?167:100;
 if(!tier||dx*dx+dz*dz<=130*130||bx*bx+bz*bz<=170*170||c.decorKey45!==key||!Number.isFinite(c.decorTime45)||t<c.decorTime45||t-c.decorTime45>=gap){
  c.decorTime45=t;c.decorKey45=key;return true;
 }
 return false;
}

;
// ride42.js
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

;
// routes39.js
// Compressed, stylized intercity corridors. Legacy region IDs and distances
// remain unchanged so a saved route keeps its progress and destinations.
const newCorridors39=[
 {id:5,en:'Sauraha via Bharatpur',ne:'भरतपुर हुँदै सौराहा',route:[[36,'Kathmandu','काठमाडौं'],[3650,'Naubise','नौबिसे'],[8300,'Malekhu','मलेखु'],[15000,'Mugling','मुग्लिन'],[19000,'Dasdhunga','दासढुंगा'],[22400,'Narayanghat','नारायणगढ'],[27000,'Bharatpur','भरतपुर'],[31400,'Tandi','टाँडी'],[35000,'Sauraha','सौराहा']],stations:[23200,27800,31900],plain:22100},
 {id:6,en:'Gorkha Bazaar',ne:'गोरखा बजार',route:[[36,'Kathmandu','काठमाडौं'],[3650,'Naubise','नौबिसे'],[8300,'Malekhu','मलेखु'],[15000,'Mugling','मुग्लिन'],[18200,'Anbu Khaireni','आँबुखैरेनी'],[24800,'Chhepetar','छेपेटार'],[30000,'Gorkha Bazaar','गोरखा बजार']],stations:[19200,25200],hill:18200},
 {id:7,en:'Hetauda via Chitwan',ne:'चितवन हुँदै हेटौंडा',route:[[36,'Kathmandu','काठमाडौं'],[3650,'Naubise','नौबिसे'],[8300,'Malekhu','मलेखु'],[15000,'Mugling','मुग्लिन'],[22400,'Narayanghat','नारायणगढ'],[27000,'Bharatpur','भरतपुर'],[33600,'Ratnanagar','रत्ननगर'],[39300,'Bhandara','भण्डारा'],[45300,'Manahari','मनहरी'],[54000,'Hetauda','हेटौंडा']],stations:[23300,28400,35400,40900,47400,51000],plain:22100},
 // JICA Sindhuli project map and Nepal DoR NH42 project. Distances in
 // compressed game metres, not surveyed geometry or current restrictions.
 {id:8,en:'BP Highway · Bardibas',ne:'बीपी राजमार्ग · बर्दिबास',route:[[36,'Kathmandu','काठमाडौं'],[6000,'Dhulikhel','धुलिखेल'],[10800,'Bhakundebesi','भकुण्डेबेँसी'],[16500,'Nepalthok','नेपालथोक'],[24400,'Khurkot','खुर्कोट'],[30400,'Sindhuligadhi','सिन्धुलीगढी'],[36300,'Sindhuli Bazaar','सिन्धुली बजार'],[44000,'Bardibas','बर्दिबास']],stations:[6600,13200,18400,25600,34200,39900],bridges:[[11600,11760],[20300,20480],[24200,24360],[39000,39120]],landscape:'bp'},
 {id:9,en:'Trishuli Valley · Syabrubesi',ne:'त्रिशूली उपत्यका · स्याफ्रुबेँसी',route:[[36,'Kathmandu','काठमाडौं'],[3650,'Naubise','नौबिसे'],[6500,'Galchhi','गल्छी'],[13000,'Trishuli','त्रिशूली'],[17400,'Betrawati','बेत्रावती'],[23200,'Mailung','मैलुङ'],[33000,'Syabrubesi','स्याफ्रुबेँसी']],stations:[7000,13700,18100,24800,30600],bridges:[[8400,8560],[16700,16880],[22500,22700],[28600,28740]],landscape:'trishuli'}
]
function corridorInfo39(id){return newCorridors39.find(r=>r.id===id)}
function routeId39(distance){return newCorridors39.find(r=>r.route.at(-1)[0]===distance)?.id||0}
function corridorRows39(){return Array.from({length:corridors.length-1},(_,i)=>i+1)}
function intercityCurve39(kind,s){
 const r=corridorInfo39(kind)
 if(!r)return 0
 if(r.landscape)return curve45(r.landscape,s)
 if(r.plain)return -11*Math.sin(s/79)*blendRoute39(s,r.plain,1200)-5*Math.sin(s/40)*blendRoute39(s,r.plain,1200)
 return 7*Math.sin((s-r.hill)/117)*blendRoute39(s,r.hill,1050)
}
function intercityHeight39(kind,s){
 const r=corridorInfo39(kind)
 if(!r)return 0
 if(r.landscape)return height45(r.landscape,s)
 if(r.plain)return -7.8*Math.sin((s-6000)/186)*blendRoute39(s,r.plain,1300)
 const a=blendRoute39(s,r.hill,1100)
 return a*(4*Math.sin((s-r.hill)/171)+.0008*Math.max(0,s-r.hill))
}
function blendRoute39(s,after,width){const t=Math.max(0,Math.min(1,(s-after)/width));return t*t*(3-2*t)}
// Route profiles modify the legacy sinuous hill geometry smoothly. The BP
// road rises across the Mahabharat range then descends gradually to Terai;
// Trishuli follows an increasingly deep valley. Grades are game estimates.
function curve45(kind,s){
 if(kind==='bp'){
  const foothill=blendRoute39(s,6000,1600),gorge=blendRoute39(s,12000,1700)*(1-blendRoute39(s,24500,1400)),ridge=blendRoute39(s,24500,1700)*(1-blendRoute39(s,34500,2000)),plain=blendRoute39(s,36500,2200);
  return -10*Math.sin(s/79)*foothill-4*Math.sin(s/40)*foothill+14*Math.sin(s/111)*gorge+19*Math.sin(s/87)*ridge+plain*(-11*Math.sin(s/79)-5*Math.sin(s/40)-3*Math.sin(s/23)+5*Math.sin(s/150));
 }
 const upper=blendRoute39(s,6500,1400),gorge=blendRoute39(s,17000,1600);
 return upper*(9*Math.sin(s/136)-3*Math.sin(s/40))+gorge*(14*Math.sin(s/100)+5*Math.sin(s/64));
}
function height45(kind,s){
 if(kind==='bp'){
  const descent=blendRoute39(s,6100,4200),ridge=blendRoute39(s,24400,5000)*(1-blendRoute39(s,31500,6200)),plain=blendRoute39(s,36500,2200);
  return -24*descent+69*ridge-22*plain-9*Math.sin((s-6000)/186)*plain;
 }
 const lower=blendRoute39(s,6500,8000),upper=blendRoute39(s,17500,14500);
 return -22*lower+68*upper+6*Math.sin(s/247)*upper;
}
const bridgeSpans45=[[19100,19300],[26200,26400],[6630,6840],[9640,9870],[12360,12600],[780,940],[2450,2680],[4550,4770]];
function routeBridge45(kind,s){
 return kind!==3&&(corridorInfo39(kind)?.bridges||bridgeSpans45).some(([a,b])=>s>=a&&s<b);
}
function routeTunnel45(kind,legacy){
 return corridorInfo39(kind)?.landscape||kind===10?[]:legacy;
}
function bpPlain45(kind,s){return kind===8||kind===11?blendRoute39(s,36500,2200):kind===10?blendRoute39(s,22100,2200):0;}
function village45(kind,s){
 const r=corridorInfo39(kind);
 if(!r?.landscape)return null;
 if(r.route.some(([p])=>Math.abs(s-p)<310))return true;
 if(routeBridge45(kind,s))return false;
 return r.landscape==='bp'?(s+200)%1050<150:(s+250)%1500<138;
}
function scenicRoute45(kind,s,x,y){
 const r=corridorInfo39(kind);
 if((!r?.landscape&&kind!==10)||s<0||s%100!==0||routeBridge45(kind,s)||clean(s)||inTunnel(s)||forkWave(s))return;
 // A few low-cost landscape objects placed well behind the existing road
 // shoulders. Distinct roofs, colours and terraces; no exact reconstruction.
 const side=-1,z=-s,b=verge23(s,7,side)-19;
 if((kind===10&&s>22100||r.landscape==='bp'&&s>37000)){
  if(s%200===0){
   for(let i=0;i<4;i++)box(i%2?0x9cb155:0x8a9d44,x+65+i*7,y-5.8,z,6.6,.32,12);
   box(0xcab982,b,y+1.18,z,5.4,2.4,5.1);
   box(0x8e5f47,b,y+2.51,z,6.3,.22,5.8);
   if(kind===10||kind===11){for(const q of [-1.6,0,1.6]){box(0x6e4834,b+2.75,y+1.22,z+q,.09,1.8,.95);box(0xc39a6a,b+2.83,y+1.18,z+q,.07,1.43,.74)}box(0xbfa480,b+3.15,y+2.2,z,.92,.16,5.7);}
  }
 }else if(r.landscape==='trishuli'&&s>17500&&s%200===0){
  box(0x938d83,b,y+1.28,z,5.6,2.9,4.8);
  for(let a of [-1,1])box(0x5c6570,b+a*1.43,y+3.1,z,3.3,.19,5.7,-a*.4);
  for(let a of [-1,1])box(0x443d36,b+a*1.5,y+1.46,z+2.43,.79,1.12,.095);
 }else if(s%200===0){
  box(0xcabf9d,b,y+1.28,z,5.5,2.9,4.8);
  for(let a of [-1,1])box(0x965f45,b+a*1.43,y+3.1,z,3.3,.19,5.7,-a*.33);
 }
}
function rollRoad39(seed,salt){
 let x=Math.imul((seed|0)^Math.imul(salt|0,0x45d9f3b),0x27d4eb2d);x^=x>>>15
 return (x>>>0)/4294967296
}
function planRoad39(seed,end,avoid=()=>false,id=0){
 const rows=[],stride=Math.max(850,Math.floor(end/13))
 for(let slot=1;slot*stride<end-450&&rows.length<12;slot++){
  const home=slot*stride+Math.round((rollRoad39(seed,slot)-.5)*stride*.45)
  const kinds=typeof hazardPool48==='function'&&id?hazardPool48(id,home):['breakdown','construction','diversion'];
  const kind=kinds[(slot+Math.floor(rollRoad39(seed,99)*kinds.length))%kinds.length]
  let at=null
  for(const delta of [0,-65,65,-130,130,-195,195]){
   const x=home+delta
   if(x<420||x+230>end||rows.some(e=>Math.abs(e.s-x)<420)||avoid(x,kind))continue
   at=x;break
  }
  if(at!==null)rows.push({s:at,kind,phaseSeed:Math.floor(rollRoad39(seed,slot+77)*240)})
 }
 return rows
}
function initRoadEvents39(r,fresh,id=roadKind){
 if(!r||!fresh||lesson||r.network||!id||!state.incidents)return
 const max=endpoint(),seed=typeof persistentSeed49==="function"?persistentSeed49(state,r,id):(Date.now()^Math.floor(Math.random()*2147483647)^Math.imul(id,251))|0
 const safe=x=>[x-125,x-85,x-40,x,x+35].some(inTunnel)||[...places,...stations.map(s=>[s])].some(([s])=>Math.abs(s-x)<145)||Math.abs(crossing(x)-x)<105||Math.abs(checkpoint(x)-x)<80||[x-40,x,x+18].some(works)
 r.roadEvents39={seed,rows:planRoad39(seed,max,safe,id)}
}
function eventPhase39(e,clock){
 // Independent release cycles: a truck may be towed away and work lanes
 // periodically reopen. There is always sufficient time to wait to get through.
 const t=((Math.floor(clock||0)+(e.phaseSeed||0))%240+240)%240
 const open=(typeof hazardPeriod48==='function'&&hazardPeriod48(e.kind))||(e.kind==='breakdown'?145:e.kind==='construction'?178:152)
 return t<open
}
function roadEvent39(r,range=220){
 if(!r?.roadEvents39||!Array.isArray(r.roadEvents39.rows)||!Number.isFinite(r.s))return null
 let best=null,dist=range
 for(const e of r.roadEvents39.rows){
  const delta=e.s-r.s
  if(delta< -43||delta>range||!eventPhase39(e,r.clock)||typeof clearedEvent49==="function"&&clearedEvent49(state,r,roadKind,e.s)||r.roadClear39?.s===e.s&&r.clock<r.roadClear39.until)continue
  const d=Math.abs(delta);if(d<dist){dist=d;best=e}
 }
 return best
}
function eventWidth39(kind){return kind==='construction'?.77:.9}
function eventGate39(e,previous,current,offset,width){
 if(!e||e.kind==='breakdown'||current<=previous)return false
 const gate=e.s-1.8
 if(previous>gate+.02||current<gate)return false
 // cones occupy the outside of the left lane; neither right lane nor shoulder
 // is required. Wide coaches can pass just left of the center stripe.
 if(typeof hazardClosed48==='function'&&hazardClosed48(e.kind))return Math.abs(offset)<5.5+width*.47
 const innerEdge=-3.7+eventWidth39(e.kind)/2
 return offset-width*.47<innerEdge&&offset+width*.47> -5.4
}
function eventCopy39(kind){
 const h=typeof hazardText48==='function'?hazardText48(kind):null;if(h)return L(...h)
 if(kind==='breakdown')return L('Vehicle breakdown ahead · Keep clear of the shoulder','अगाडि गाडी बिग्रिएको छ · सडक किनार खाली राख्नुहोस्')
 if(kind==='construction')return L('Roadwork ahead · Slow down and follow the cones','अगाडि सडक मर्मत · बिस्तारै जानुहोस् र कोन पछ्याउनुहोस्')
 return L('Temporary diversion · Follow the marked lane','अस्थायी डाइभर्सन · चिन्ह लगाएको लेनमा जानुहोस्')
}
function roadConePose39(e,i){
 return {s:e.s+(i-4)*4.3,x:e.kind==='breakdown'?-4.12:-4.48+Math.min(i,4)*.18}
}
function sweepRoadCones39(r,e,previous,oldX,q){
 const delta=r.s-previous,speed=Math.abs(r.v)
 if(!Number.isFinite(delta)||!Number.isFinite(speed)||speed<.65||Math.abs(delta)<1e-5)return
 const halfL=Math.max(.6,(Number(q.l)||3)*.49),halfW=Math.max(.4,(Number(q.w)||1.8)*.48)
 // A collision is local to this encounter, never a cash fine and never a second
 // hit from a cone already touched. Another event resets the visible props.
 if(r.roadCones39?.s!==e.s||!r.roadCones39.moved||typeof r.roadCones39.moved!=='object')r.roadCones39={s:e.s,moved:{}}
 const hits=r.roadCones39.moved
 const start=Number.isFinite(oldX)?oldX-X(previous):r.x-X(r.s)
 const end=r.x-X(r.s)
 const front=Math.sign(delta)*halfL
 for(let i=0;i<6;i++){
  if(hits[i])continue
  const p=roadConePose39(e,i)
  if(p.s<Math.min(previous+front,r.s+front)-.32||p.s>Math.max(previous+front,r.s+front)+.32)continue
  const f=Math.min(1,Math.max(0,(p.s-previous-front)/delta))
  const offset=start+(end-start)*f
  if(Math.abs(p.x-offset)>halfW+.19)continue
  const away=Math.sign(p.x-offset)||-1,strength=Math.min(1,speed/12)
  hits[i]={shift:away*(.18+.58*strength),along:Math.sign(delta)*(.08+.48*strength),tilt:-away*(.27+1.04*strength)}
 }
}
function updateRoadEvents39(r,previous,q,oldX){
 if(!r||mode!=='drive'||lesson||isWorld()||!state.incidents)return
 const e=roadEvent39(r,180)
 if(!e){r.roadCones39=null;return}
 if(r.roadCones39&&r.roadCones39.s!==e.s)r.roadCones39=null
 sweepRoadCones39(r,e,previous,oldX,q)
 const gap=e.s-r.s
 if(gap>=0&&gap<145&&r.roadEventNotice39!==e.s&&r.v>=0){
  r.roadEventNotice39=e.s
  notice(eventCopy39(e.kind))
 }
 // A driver waiting just back from the closure gets a short green window,
 // even on the widest city bus. This is not a reverse/recovery requirement.
 if(e.kind!=='breakdown'&&gap>=0&&gap<19&&Math.abs(r.v)<.45&&Number.isFinite(r.clock)){
  if(r.roadHold39?.s!==e.s)r.roadHold39={s:e.s,from:r.clock}
  if(r.clock-r.roadHold39.from>=(typeof hazardWait48==='function'?hazardWait48(e.kind):10)){
   r.roadClear39={s:e.s,until:r.clock+22};r.roadHold39=null
   if(typeof persistRepair49==="function"&&persistRepair49(state,r,roadKind,e))save()
   notice(L('Traffic marshals opened the lane · Proceed slowly','ट्राफिक सहायकले लेन खोले · बिस्तारै जानुहोस्'));return
  }
 }else r.roadHold39=null
 const offset=r.x-X(r.s)
 if(eventGate39(e,previous,r.s,offset,q.w)){
  const closing=Math.abs(r.v)
  const hits=Array.isArray(r.roadBarrierHits39)?r.roadBarrierHits39:(r.roadBarrierHits39=[])
  if(closing>=3.6&&typeof damage8==='function'&&typeof tr!=='undefined'&&r===tr&&!(r.cool>0)&&!hits.includes(e.s)){
   hits.push(e.s);if(hits.length>12)hits.shift();r.contact32=e.kind==='construction'?'Construction barrier':e.kind==='diversion'?'Diversion barrier':'Road closure barrier'
   const heading=ang(e.s);damage8(closing,Math.sin(heading),Math.cos(heading))
  }
  r.s=Math.min(previous,e.s-1.82);r.x=X(r.s)+offset;r.v=0;r.acc13=0;cruise=false
  if((r.roadGateNotice39||0)<r.clock){
   r.roadGateNotice39=(r.clock||0)+3
   notice(typeof hazardClosed48==='function'&&hazardClosed48(e.kind)?L('Road closed · Wait behind barrier','सडक बन्द · अवरोध पछाडि पर्खनुहोस्'):L('Lane closed at cones · Shift gently toward the centre or wait','कोनमा लेन बन्द छ · मध्यतिर बिस्तारै सार्नुहोस् वा पर्खनुहोस्'))
  }
 }
}
let renderedRoad39=null
function roadMesh39(g,color,w,h,d,x,y,z){
 const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshLambertMaterial({color}));mesh.position.set(x,y,z);g.add(mesh);return mesh
}
function coneRoad39(g){
 const b=new T.Mesh(new T.ConeGeometry(.22,.56,8),new T.MeshLambertMaterial({color:0xed6e19}));b.position.y=.34;g.add(b)
 roadMesh39(g,0x3c4249,.45,.062,.44,0,.031,0)
 const stripe=new T.Mesh(new T.CylinderGeometry(.097,.128,.083,8),new T.MeshLambertMaterial({color:0xfff3d7}));stripe.position.y=.39;g.add(stripe)
}
function roadScene39(){
 const all=new T.Group(),zones={};all.visible=false;scene.add(all)
 for(const key of typeof hazardKinds48==='undefined'?['breakdown','construction','diversion']:hazardKinds48){
  const page=new T.Group(),sign=new T.Group(),asset=new T.Group(),cones=[]
  all.add(page);page.add(sign,asset)
  roadMesh39(sign,0x686457,.075,1.27,.08,0,.58,0)
  const captions={breakdown:['BREAKDOWN','गाडी बिग्रियो'],construction:['ROADWORK','सडक मर्मत'],diversion:['DETOUR →','डाइभर्सन →']}
  const [en,ne]=captions[key]||(typeof hazardLabel48==='function'?hazardLabel48(key):null)||['ROAD CLOSED','सडक बन्द']
  label(sign,en,2.22,.56,0,1.33,0,'#ed9c27','#231a08')
  label(sign,ne,2.22,.56,0,.76,0,'#ed9c27','#231a08')
  if(key==='breakdown'){
   roadMesh39(asset,0x9c6942,1.56,1.25,2.8,0,1.13,.18)
   roadMesh39(asset,0xb5c6c8,1.5,.48,.68,0,1.46,-1.5)
   roadMesh39(asset,0x524339,1.59,.52,3.65,0,.66,0)
   for(const x of [-.72,.72])for(const z of [-1.03,1.05])roadMesh39(asset,0x272924,.29,.55,.59,x,.34,z)
   roadMesh39(asset,0xffa622,.25,.13,.15,-.63,.74,1.86)
   roadMesh39(asset,0xffa622,.25,.13,.15,.63,.74,1.86)
  }else if(typeof hazardClosed48==='function'&&hazardClosed48(key)){
   roadMesh39(asset,0xe3b94e,10.1,.29,.22,0,.96,-1.8)
   for(let i=-4;i<=4;i++)roadMesh39(asset,i%2?0x283237:0xe9c45e,.95,.29,.23,i*1.06,.96,-1.8)
   for(const x of [-4.8,4.8])roadMesh39(asset,0x484a45,.22,1.6,.28,x,.74,-1.8)
   if(key==='landslide')for(let i=-3;i<=3;i++)roadMesh39(asset,i%2?0x80634d:0x68645b,1.37,.4+Math.abs(i)*.19,2.1,i*1.2,.3,3+Math.abs(i%2))
   if(key==='flood')roadMesh39(asset,0x4d858d,9.9,.035,11,0,.045,6)
   if(key==='rail')for(const z of [2.1,3.5])roadMesh39(asset,0x555b60,10.3,.055,.15,0,.08,z)
   if(key==='festival')for(let i=-4;i<=4;i++)roadMesh39(asset,[0x982f35,0xeac04e,0x275d6b][Math.abs(i)%3],.13,.55,.1,i,.82,3)
  }else{
   roadMesh39(asset,0xda711e,.63,.57,1.8,0,.38,0)
   roadMesh39(asset,0xfce8c3,.66,.09,1.8,0,.50,0)
   roadMesh39(asset,0x695942,.85,.16,2.06,0,.11,0)
  }
  for(let k=0;k<6;k++){const g=new T.Group();page.add(g);coneRoad39(g);cones.push(g)}
  zones[key]={page,sign,asset,cones,people52:typeof worldEventScene52==='function'?worldEventScene52(asset,key):null,marshal:typeof marshal50==='function'?marshal50(asset,key):null}
 }
 return {all,zones}
}
function drawRoadEvents39(r,t){
 if(!r||mode==='menu'||lesson||isWorld()||!state.incidents){
  if(renderedRoad39)renderedRoad39.all.visible=false
  return
 }
 const e=roadEvent39(r,230)
 if(!e){if(renderedRoad39)renderedRoad39.all.visible=false;return}
 const gfx=renderedRoad39??=roadScene39();gfx.all.visible=true
 for(const [key,z] of Object.entries(gfx.zones))z.page.visible=key===e.kind
 const z=gfx.zones[e.kind]
 if(typeof worldEventAnimate52==='function')worldEventAnimate52(z.people52,r.clock);
 if(z.marshal)z.marshal.rotation.z=.32+.65*Math.sin(r.clock*3.4);
 place(z.sign,e.s-100,-5.22);place(z.asset,e.s,e.kind==='breakdown'?-4.85:typeof hazardClosed48==='function'&&hazardClosed48(e.kind)?0:-3.72)
 z.cones.forEach((g,i)=>{
  const p=roadConePose39(e,i),hit=r.roadCones39?.s===e.s?r.roadCones39.moved?.[i]:null
  place(g,p.s+(hit?.along||0),p.x+(hit?.shift||0));g.rotation.z=hit?.tilt||0
 })
}
if(typeof corridors!=='undefined')for(const route of newCorridors39)corridors[route.id]=route.route
// Imported/rolling saves may be older and have no schedule at all.
function validRoadEvents39(r){
 const p=r?.roadEvents39
 if(p==null)return true
 if(r.network||typeof p!=='object'||!Number.isSafeInteger(p.seed)||!Array.isArray(p.rows)||p.rows.length>12)return false
 let previous=-420
 for(const e of p.rows){
  if(!e||!Number.isInteger(e.s)||e.s<420||e.s>150000||e.s-previous<420||!(typeof hazardKinds48==='undefined'?['breakdown','construction','diversion']:hazardKinds48).includes(e.kind)||!Number.isInteger(e.phaseSeed)||e.phaseSeed<0||e.phaseSeed>=240)return false
  previous=e.s
 }
 return true
}

;
// economy42.js
// Fleet maintenance is separate from collision repairs and rental fees.
const wearNames42=[['Engine','इन्जिन'],['Tyres','टायर'],['Brakes','ब्रेक']]
const clean42=n=>Number.isFinite(n)?Math.max(0,n):0
const unit42=(x,a,b)=>Math.max(a,Math.min(b,x))
const usedWear42=[86,83,88]
function conditionPart42(s,i,n){
 const v=s.owned?.[i],x=v?.wear42?.[n]
 return Number.isFinite(x)?unit42(x,20,100):v?.used?usedWear42[n]:100
}
function condition42(s,i){return [conditionPart42(s,i,0),conditionPart42(s,i,1),conditionPart42(s,i,2)]}
function useWear42(s,i,r){return !!(s.owned?.[i]?.active&&r?.owner&&!r.rental41&&!r.lesson42&&(typeof lesson==='undefined'||!lesson))}
function maintTick42(s,i,r,metres,dt,throttle,braking){
 if(!useWear42(s,i,r)||!Number.isFinite(metres)||metres<=0||!Number.isFinite(dt)||dt<=0)return
 const v=s.owned[i]
 if(!Array.isArray(v.wear42)||v.wear42.length!==3||!v.wear42.every(Number.isFinite))v.wear42=condition42(s,i)
 const w=v.wear42,km=Math.min(metres,dt*90)/1000
 w[0]=Math.max(20,w[0]-km*(.17+(throttle?.18:0)+Math.max(0,clean42(r.temp)-95)*.008))
 w[1]=Math.max(20,w[1]-km*(.21+clean42(r.slip11)*.08))
 w[2]=Math.max(20,w[2]-km*(braking?.9:.055))
}
function engineFactor42(s,i,r){return useWear42(s,i,r)?1-(100-conditionPart42(s,i,0))*.003:1}
function tyreFactor42(s,i,r){return useWear42(s,i,r)?1-(100-conditionPart42(s,i,1))*.0022:1}
function brakeFactor42(s,i,r){return useWear42(s,i,r)?1-(100-conditionPart42(s,i,2))*.0032:1}
function serviceQuote42(s,i,id){
 if(!s.owned?.[i]||!Number.isInteger(id)||id< -1||id>2)return 0
 const w=condition42(s,i),scale=1+unit42(clean42(stickers[i])/180000,0,1)
 return w.reduce((n,v,j)=>n+((id<0||id===j)&&v<99.98?Math.ceil((100-v)*[12,10,9][j]*scale):0),0)
}
function payService42(s,i,part){
 const cost=serviceQuote42(s,i,part)
 if(!cost||s.trip||!Number.isFinite(s.cash)||s.cash<cost)return 0
 const v=s.owned[i],w=condition42(s,i)
 for(let j=0;j<3;j++)if(part<0||part===j)w[j]=100
 v.wear42=w;s.cash-=cost
 s.maintenanceTotal42=clean42(s.maintenanceTotal42)+cost
 return cost
}
function maintenance42(i=modelID()){
 const v=state.owned?.[i],w=condition42(state,i)
 if(!v)return grid(L('Maintenance','मर्मत'),L('Rental maintenance is included in the hire fee. Choose an owned vehicle to book service.','भाडाको सवारीको मर्मत भाडामै समावेश छ। आफ्नो सवारी छानी मर्मत गर्नुहोस्।'),[[L('Back','फर्कनुहोस्'),'garage35()']])
 const jobs=[0,1,2,-1].filter(j=>mode==='menu'&&!state.trip&&serviceQuote42(state,i,j)>0)
 grid(L('Maintenance','मर्मत'),modelName(i)+w.map((v,j)=>line(L(...wearNames42[j]),Math.floor(v+.0001)+'%')).join('')+
 '<p>'+L('Wear reduces power, grip and braking. Service restores the selected parts.','घिसावटले शक्ति, पकड र ब्रेक घटाउँछ। मर्मतले छानेका भाग सुधार्छ।')+'</p>'+
 line(L('Lifetime servicing cost','कुल मर्मत खर्च'),money(state.maintenanceTotal42||0)),[
 ...jobs.map(j=>[(j<0?L('Full service','पूर्ण मर्मत'):L('Service ','मर्मत ')+L(...wearNames42[j]))+' · '+money(serviceQuote42(state,i,j)),'maintenanceConfirm42('+i+','+j+')']),
 [L('Back','फर्कनुहोस्'),'garage35()']])
}
function maintenanceConfirm42(i,j){
 const q=serviceQuote42(state,i,j)
 if(mode!=='menu'||!q||state.trip)return maintenance42(i)
 grid(L('Confirm service','मर्मत पक्का गर्नुहोस्'),modelName(i)+line(L('Cost today','आजको खर्च'),money(q))+line(L('Balance after service','मर्मतपछिको मौज्दात'),money(state.cash-q)),[
 ...(state.cash>=q?[[L('Pay for service','मर्मत तिर्नुहोस्'),'maintenancePay42('+i+','+j+')']]:[]),[L('Back','फर्कनुहोस्'),'maintenance42('+i+')']])
}
function maintenancePay42(i,j){
 if(mode!=='menu')return
 if(payService42(state,i,j)){save();refresh()}
 maintenance42(i)
}
const licenceNames42=[['Novice','सुरुआती'],['Commercial','व्यावसायिक'],['Professional','उन्नत']]
function licenceStats42(s){
 const rep=Number.isFinite(s.rep)?unit42(s.rep,0,100):75
 // Existing clean customers count as licence credit on 3.6.3 saves.
 const old=['taxi','freight','passenger'].reduce((n,k)=>n+clean42(s.customers35?.[k]),0)
 const jobs=Math.floor(Math.max(old,clean42(s.licenceJobs42)))
 const tier=jobs>=10&&rep>=78?2:jobs>=4&&rep>=65?1:0
 return {rep,jobs,tier}
}
function creditLicence42(s,r,isLesson){
 if(isLesson||r.free||!r.contract||clean42(r.fines)>0||clean42(r.damage)>5)return false
 s.licenceJobs42=licenceStats42(s).jobs+1
 return true
}
function premiumRoutes42(tier,origin){
 return (tier===2?[4,8,10,22,23,24,28,29]:tier===1?[6,14,20,21,25,27]:[]).filter(x=>x!==origin&&lots[x])
}
function premiumQuote42(s,origin,goal){
 const tier=licenceStats42(s).tier
 if(!tier||!Number.isInteger(origin)||!lots[origin]||!premiumRoutes42(tier,origin).includes(goal))return null
 const c=quote9(origin,goal)
 return {...c,gross:Math.round(c.gross*(tier===2?1.35:1.20)),premium42:tier}
}
function premiumBoard42(){
 if(state.trip||!canDrive41()||taxi22(modelID())||reserved24(modelID()))return work35()
 const {tier}=licenceStats42(state),origin=state.base9||0
 if(!tier)return licenceMenu42()
 grid(L('Premium terminal contracts','उच्च टर्मिनल सम्झौता'),line(L('Licence','अनुमतिपत्र'),L(...licenceNames42[tier]))+line(L('Pickup','सुरु'),stopName(origin)),[
 ...premiumRoutes42(tier,origin).map(goal=>[stopName(goal)+' · '+money(premiumQuote42(state,origin,goal).gross),'premiumOffer42('+origin+','+goal+')']),[L('Back','फर्कनुहोस्'),'work35()']])
}
function premiumOffer42(a,b){
 if(state.trip||!canDrive41()||taxi22(modelID())||reserved24(modelID()))return work35()
 const c=premiumQuote42(state,a,b)
 if(!c)return licenceMenu42()
 grid(L('Premium contract','उच्च सम्झौता'),line(L('Pickup','सुरु'),stopName(a))+line(L('Destination','गन्तव्य'),stopName(b))+
 line(L('Gross pay','कुल आय'),money(c.gross))+line(L('Distance','दूरी'),(c.distance/1000).toFixed(1)+' km'),[
 [L('Accept shift','काम लिनुहोस्'),'acceptPremium42('+a+','+b+')'],[L('Back','फर्कनुहोस्'),'premiumBoard42()']])
}
function acceptPremium42(a,b){
 if(state.trip||mode!=='menu'||!canDrive41()||taxi22(modelID())||reserved24(modelID()))return
 const c=premiumQuote42(state,a,b)
 if(c)accept9(a,b,c)
}
function licenceMenu42(){
 const {tier,jobs,rep}=licenceStats42(state)
 grid(L('Licence & reputation','अनुमतिपत्र र प्रतिष्ठा'),line(L('Licence','अनुमतिपत्र'),L(...licenceNames42[tier]))+
 line(L('Reputation','प्रतिष्ठा'),Math.round(rep)+'/100')+line(L('Clean paid contracts','जरिवाना बिनाका सम्झौता'),jobs)+
 (tier<2?line(L('Next licence','अर्को अनुमतिपत्र'),L(...licenceNames42[tier+1]))+line(L('Clean contracts remaining','बाँकी सफल सम्झौता'),Math.max(0,(tier===1?10:4)-jobs))+line(L('Required reputation','चाहिने प्रतिष्ठा'),(tier===1?78:65)+'/100'):line(L('Elite safety badge','उत्कृष्ट सुरक्षा पदक'),jobs>=20&&rep>=85?'✓':Math.min(jobs,20)+'/20 · '+Math.round(rep)+'/85'))+
 '<p>'+L('Commercial: 4 clean contracts and 65 reputation. Professional: 10 and 78. Higher licences open better-paid terminal contracts. Rentals and starter work never require an advanced licence.','व्यावसायिक: ४ सफल सम्झौता र ६५ प्रतिष्ठा। उन्नत: १० र ७८। उच्च अनुमतिपत्रले राम्रो आम्दानीका टर्मिनल सम्झौता खोल्छ। भाडा र सुरुआती काममा यो चाहिँदैन।')+'</p>',[[L('Back','फर्कनुहोस्'),'driver35()']])
}

;
// mapPicker43.js
// Bounded DOM destination chooser: all stops remain searchable and accessible.
// Only one small page of buttons is created, including when a user types.
const pageSize43=36;
function pageStops43(items,query,page,match,size=pageSize43){
 const q=String(query??'').trim(),filtered=q?items.filter(row=>match(row,q)):items;
 const pages=Math.max(1,Math.ceil(filtered.length/size)),current=Math.max(0,Math.min(pages-1,Number.isInteger(page)?page:0));
 return {rows:filtered.slice(current*size,(current+1)*size),count:filtered.length,page:current,pages};
}
const pickerBar43=id=>'<div class="picker43"><output id="'+id+'Count" aria-live="polite"></output><div class="picker43nav"><button type="button" id="'+id+'Prev" aria-label="Previous results">‹</button><button type="button" id="'+id+'Next" aria-label="Next results">›</button></div><div id="'+id+'Rows"></div></div>';
function bindPicker43(id,input,items,match,label,select){
 const out=$(id+'Count'),prev=$(id+'Prev'),next=$(id+'Next'),rows=$(id+'Rows');
 let page=0,currentQuery='';
 function render(){
  if(!rows.isConnected)return;
  const data=pageStops43(items,currentQuery,page,match);page=data.page;
  out.textContent=data.count+' '+L('matches','नतिजा')+' · '+(data.page+1)+' / '+data.pages;
  prev.disabled=page===0;next.disabled=page===data.pages-1;
  const fragment=document.createDocumentFragment();
  for(const row of data.rows){
   const b=document.createElement('button');b.type='button';b.textContent=label(row);b.onclick=()=>select(row);fragment.append(b);
  }
  rows.replaceChildren(fragment);
 }
 function setQuery(value){currentQuery=String(value??'');page=0;render()}
 prev.onclick=()=>{page--;render()};next.onclick=()=>{page++;render()};
 input.oninput=()=>setQuery(input.value);
 input.onchange=()=>setQuery(input.value);
 render();return {setQuery};
}

;
// pedestrian40.js
// A short authored stumble/side fall, never a ragdoll or injury effect.
const pedestrianScenes40=new Map(),pedestrianRestore40=[];
let pedestrianTrip40=null;
const clamp40=(x,a,b)=>Math.min(b,Math.max(a,x)), mix40=(a,b,t)=>a+(b-a)*t;
const smooth40=t=>{t=clamp40(t,0,1);return t*t*(3-2*t);};
function stumbleProfile40(speed){
 const v=clamp40(Number.isFinite(speed)?speed:0,0,16);
 return {stride:clamp40(.52+v*.067,.52,1.58),steps:v<6?2:3,
  stumble:.72+v*.012,fall:.43,lean:Math.min(1.42,1.22+v*.013)};
}
function startPedestrian40(a,r,speed,n){
 const o=a?.object39;if(!o?.getWorldPosition||!o?.getWorldQuaternion||!n)return false;
 const len=Math.hypot(n.x,n.z);if(len<.0001)return false;
 if(pedestrianTrip40!==r){pedestrianScenes40.clear();pedestrianTrip40=r;}
 if(pedestrianScenes40.has(a.key))return false;
 const p=o.getWorldPosition(new T.Vector3()),q=o.getWorldQuaternion(new T.Quaternion());
 const ground=o.getWorldScale(new T.Vector3()).y;
 const limbs=o.children.filter(x=>x.isGroup&&Math.abs(x.position.x)>.03&&x.position.y>=.56&&x.position.y<1.46);
 pedestrianScenes40.set(a.key,{o,p,q,dir:new T.Vector3(n.x/len,0,n.z/len),ground,
  limbs,profile:stumbleProfile40(speed),start:null,checkedAt:null,knownIncident:r.incident38});
 return true;
}
function pedestrianProtected40(key,r){return pedestrianTrip40===r&&pedestrianScenes40.has(key)}
function poseProgress40(scene,time,canRecover){
 const begin=scene.start??=time,elapsed=Math.max(0,time-begin),p=scene.profile;
 const after=p.stumble+p.fall;
 if(canRecover&&elapsed>=after+.4&&scene.checkedAt==null)scene.checkedAt=elapsed;
 const recovery=scene.checkedAt==null?0:clamp40((elapsed-scene.checkedAt)/1.25,0,1);
 const stepTime=clamp40(elapsed/p.stumble,0,1),stepProgress=stepTime*p.steps;
 const stepArc=stepTime<1?Math.abs(Math.sin(Math.PI*stepProgress)):0;
 const falling=smooth40((elapsed-p.stumble)/p.fall);
 const lean=elapsed<p.stumble?(.10+.23*stepTime)*stepArc:p.lean*falling+(1-falling)*.15;
 return {done:recovery>=1,lean:lean*(1-smooth40(recovery)),stepArc,
  gait:Math.sin(stepProgress*2*Math.PI)*Math.sin(Math.PI*stepTime),
  distance:p.stride*(.78*stepTime+.22*falling),sync:smooth40((recovery-.42)/.58),
  lift:(stepArc*.047+(p.lean>0?Math.sin(lean)*.23:0))*(1-smooth40(recovery))};
}
function restorePedestrians40(){
 for(const frame of pedestrianRestore40){
  frame.o.position.copy(frame.pos);frame.o.quaternion.copy(frame.rot);
  for(const [limb,rot] of frame.limbs)limb.quaternion.copy(rot);
 }
 pedestrianRestore40.length=0;
}
function renderPedestrians40(r,t,mode){
 if(mode==='menu'||mode==='yard'||!r||pedestrianTrip40!==r){
  pedestrianScenes40.clear();pedestrianTrip40=r;return;
 }
 if(!pedestrianScenes40.size)return;
 const now=(Number.isFinite(t)?t:0)*.001;
 for(const [key,s] of pedestrianScenes40){
  const o=s.o;if(!o.parent||!o.visible){pedestrianScenes40.delete(key);continue;}
  if(!o.parent.visible)continue;
  const i=r.incident38,checked=i?.stage==='closed'||i?.kind==='pedestrian'&&i.stage==='call';
  // Older/no-incident builds still release actors only after a stationary pause.
  const fallback=!s.knownIncident&&Math.abs(r.v)<.24&&r.hand&&now-(s.start??now)>4;
  const done=poseProgress40(s,now,checked||fallback);
  if(done.done){pedestrianScenes40.delete(key);continue;}
  const f={o,pos:o.position.clone(),rot:o.quaternion.clone(),limbs:s.limbs.map(x=>[x,x.quaternion.clone()])};
  pedestrianRestore40.push(f);
  const current=o.getWorldPosition(new T.Vector3()),currentQ=o.getWorldQuaternion(new T.Quaternion());
  const target=s.p.clone().addScaledVector(s.dir,done.distance);
  target.y+=done.lift*s.ground;target.lerp(current,done.sync);
  o.position.copy(o.parent.worldToLocal(target));
  const axis=new T.Vector3(s.dir.z,0,-s.dir.x),tilt=new T.Quaternion().setFromAxisAngle(axis,done.lean);
  const world=tilt.multiply(s.q.clone()).slerp(currentQ,done.sync);
  o.quaternion.copy(o.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(world));
  for(let j=0;j<s.limbs.length;j++){
   const o=s.limbs[j],leg=o.position.y<1.02,sign=Math.sign(o.position.x)||1;
   o.rotation.x+=sign*done.gait*(leg?.54:.31);
  }
 }
}

;
// heritage43.js
// Purpose-built, approximate Newar city silhouettes. See HERITAGE-3.8-SOURCES.md.
// All architecture uses the existing streamed-cell batch. No extra asset downloads.
const heritagePlans43=Object.freeze({
 36:{label:'Hanuman Dhoka · Basantapur',style:'palace',radius:15.5,color:'#743a2a'},
 120:{label:'Patan · Krishna Mandir',style:'shikhara',radius:15.5,color:'#653d33'},
 155:{label:'Bhaktapur · Nyatapola & Golden Gate',style:'pagoda',radius:15.5,color:'#88472e'}
});
const palette43=Object.freeze({
 brick:0x9a4b35,paleBrick:0xa75a40,timber:0x432a22,frame:0x714c36,opening:0x221d1c,stone:0xa49c8b,
 paleStone:0xbdb39c,redTile:0x713e30,darkTile:0x47332b,gold:0xb98a39,mortar:0x7e4738
});
function heritageSite43(c,l,x,z){
 const p=heritagePlans43[l.num];if(!p)return false;
 const yaw=Number.isFinite(l.yaw27)?l.yaw27+Math.PI:0,C=Math.cos(yaw),S=Math.sin(yaw);
 const base=ground8(x,z),a=palette43,detail=!state.eco&&state.quality>0;
 const xy=(u,h,v)=>[x+u*C+v*S,base+h,z-u*S+v*C];
 const B=(col,u,h,v,w,H,D,rz=0)=>box(col,...xy(u,h,v),w,H,D,0,yaw,rz);
 const high=(col,u,h,v,w,H,D)=>part(cone,col,...xy(u,h,v),w,H,D,0,yaw);
 const Q=(col,A,B,C,D)=>quad28(col,xy(...A),xy(...C),xy(...B),xy(...D));
 const line=(col,A,B,width)=>line16(col,xy(...A),xy(...B),width);
 const roof=(u,v,h,halfW,halfD,rise,red=true)=>{
  const outer=[[-halfW,-halfD],[halfW,-halfD],[halfW,halfD],[-halfW,halfD]];
  const ridge=[[-halfW*.28,-halfD*.18],[halfW*.28,-halfD*.18],[halfW*.28,halfD*.18],[-halfW*.28,halfD*.18]];
  const point=(q,y)=>[u+q[0],h+y,v+q[1]];
  for(let j=0;j<4;j++){
   const k=(j+1)%4;
   Q(j%2||!red?a.darkTile:a.redTile,point(outer[j],0),point(outer[k],0),point(ridge[j],rise),point(ridge[k],rise));
   line(a.timber,point(outer[j],0),point(outer[k],0),.16);
  }
  Q(a.redTile,point(ridge[0],rise),point(ridge[1],rise),point(ridge[3],rise),point(ridge[2],rise));
 };
 const opening=(u,h,v,w,H,c=a.frame)=>{
  B(a.opening,u,h,v,w,H,.09);B(c,u,h+H*.53,v+.067,w*1.22,.139,.20);
  B(c,u,h-H*.51,v+.067,w*1.18,.112,.22);
  if(detail)for(const d of [-.32,.32])B(c,u+w*d,h,v+.072,.078,H,.12);
 };
 const temple=(u,v,tiers,span,tall,open=false)=>{
  const firstY=tall?2.6:.66,step=tall?.48:.22,steps=tall?5:2;
  for(let j=0;j<steps;j++){
   const r=span+1.1-j*.42;
   B(j%2?a.paleStone:a.stone,u,.26+step*j,v,r*2,step+.16,r*2);
  }
  for(let t=0;t<tiers;t++){
   const r=span*(1-t*(tall?.133:.175))-.5,h=firstY+t*(tall?2.9:2.38);
   if(t>0||!open)B(t%2?a.paleBrick:a.brick,u,h+1.08,v,r*1.49,2.25,r*1.49);
   else{
    for(const s of [-1,1])for(const j of [-1,0,1]){
     B(a.timber,u+s*r*.67,h+1.05,v+j*r*.65,.29,2.18,.30);
     if(j===0)B(a.timber,u,h+1.05,v+s*r*.67,.29,2.18,.30);
    }
    B(a.frame,u,h+2.05,v,r*1.56,.26,r*1.53);
   }
   if(t>0||!open)opening(u,h+1.05,v+r*.755,Math.max(.44,r*.38),1.18,a.timber);
   if(detail&&t<3)for(let face=0;face<4;face++)for(const s of [-1,1]){
    const b=face*Math.PI*.5,cs=Math.cos(b),sn=Math.sin(b);
    const bP=(h,d)=>[u+s*r*.43*cs+d*sn,h,v-s*r*.43*sn+d*cs];
    line(a.frame,bP(h+.75,r*.76),bP(h+2.17,r+span*.08),.123);
   }
   roof(u,v,h+2.20,r+span*.13,r+span*.13,tall?1.33:1.02,true);
  }
  const peak=firstY+(tiers-1)*(tall?2.9:2.38)+(tall?3.55:3.24);
  high(a.gold,u,peak+.36,v,.34,1.1,.34);
 };
 const palace=(u,v,w,H,windows=7,golden=false)=>{
  const W=w/2,D=2.35;
  B(a.paleStone,u,.22,v,w+.5,.43,2*D+.48);
  B(a.brick,u,H/2+.4,v,w,H,2*D);
  B(a.timber,u,H+.24,v,w+.28,.25,2*D+.18);
  roof(u,v,H+.51,W+.39,D+.42,1.35,true);
  if(golden){
   B(a.timber,u,H*.74,v+D+.09,w*.9,.93,.14);
   // Eleven groups of five lights evoke the palace's famous carved window gallery.
   for(let j=0;j<11;j++){
    const gx=u+(j-5)*w*.081;
    B(a.frame,gx,H*.74,v+D+.18,w*.067,.79,.09);
    if(detail)for(let k=-2;k<=2;k++)B(a.opening,gx+k*w*.0118,H*.74,v+D+.235,w*.0082,.62,.04);
   }
  }else for(let row=0;row<2;row++)for(let j=0;j<windows;j++){
   if(row===0&&j===Math.floor(windows/2))continue;
   opening(u+((j+.5)/windows-.5)*w*.94,1.6+row*H*.49,v+D+.054,w/windows*.57,row?.99:1.33);
  }
  const gate=golden?u+w*.34:u;
  opening(gate,1.55,v+D+.116,Math.min(1.45,w*.14),2.47,golden?a.gold:a.frame);
  if(golden)B(a.gold,gate,3.13,v+D+.23,2.06,.21,.31);
  B(a.stone,u,.48,v-D-.149,w,.26,.12);
 };
 // Dusty brick terraces and stone edge bands, not drivable graph surfaces.
 const plaza=(w,d)=>{
  const tile=(a,b)=>{const [X,,Z]=xy(a,0,b);return [X,ground8(X,Z)+.071,Z]};
  const pave=(col,w,lo,hi)=>quad28(col,tile(-w/2,lo),tile(-w/2,hi),tile(w/2,lo),tile(w/2,hi));
  for(let j=0;j<(detail?10:4);j++){
   const n=detail?10:4,lo=-d/2+j*d/n,hi=lo+d/n-.035;
   pave(j%3===1?a.paleBrick:j%3===2?a.mortar:a.brick,w,lo,hi);
  }
  for(const k of [-1,1]){
   pave(a.paleStone,w,k*d/2-.21,k*d/2+.21);
   if(detail)for(let j=-2;j<=2;j++)B(a.stone,j*w*.177,.27,k*d*.44,.48,.54,.48);
  }
 };
 const blocks=[];
 if(p.style==='palace'){
  plaza(29,27);palace(3,-8,22,7.0,9,false);temple(-7.05,2.2,3,3.75,false,true);
  // Brick walls and a light-through timber pavilion distinguish this from a solid pagoda tower.
  B(a.brick,12.25,1.45,2.2,.57,2.90,11.1);B(a.darkTile,12.25,3.03,2.2,.74,.22,11.3);
  blocks.push([3,-8,11,2.35],[-7.05,2.2,4.7,4.7],[12.25,2.2,.29,5.55]);
 }else if(p.style==='shikhara'){
  plaza(28,25);palace(3,-7.7,21,6.5,7,false);
  const u=-5.45,v=1.63;
  for(let j=0;j<4;j++)B(j%2?a.stone:a.paleStone,u,.22+.42*j,v,9.1-j*.66,.4,8.65-j*.66);
  B(a.stone,u,3.08,v,5.9,2.7,5.9);
  if(detail)for(const s of [-1,1])for(const j of [-2,-1,0,1,2]){
   B(a.paleStone,u+j*.93,3.28,v+s*2.98,.23,2.28,.31);
   B(a.paleStone,u+s*2.98,3.28,v+j*.93,.31,2.28,.23);
  }
  for(let j=0;j<8;j++){
   const shrink=5.50*(1-j*.111);
   B(j%2?a.paleStone:a.stone,u,4.52+j*.66,v,shrink,.665,shrink);
   if(j<5)for(const [dx,dz] of [[-1,-1],[1,-1],[-1,1],[1,1]])
    B(a.paleStone,u+dx*shrink*.417,4.76+j*.66,v+dz*shrink*.417,.51,.46,.51);
  }
  high(a.gold,u,10.03,v,.32,.86,.32);
  blocks.push([3,-7.7,10.5,2.35],[u,v,4.55,4.33]);
 }else{
  plaza(29,28);palace(2,-8.8,23.2,6.7,11,true);
  temple(-4.25,3.05,5,4.2,true);
  blocks.push([2,-8.8,11.6,2.35],[-4.25,3.05,5.3,5.3]);
 }
 // Supply contact polygons only where each actual solid volume stands. The open
 // paved court and any nearby roads remain unobstructed by a large precinct box.
 for(const [U,V,w,d] of blocks){
  const [X,,Z]=xy(U,0,V);
  const poly29=[[-w,-d],[w,-d],[w,d],[-w,d]].map(([u,v])=>{const q=xy(U+u,0,V+v);return [q[0],q[2]]});
  c.blocks.push({x:X,z:Z,w:Math.abs(w*C)+Math.abs(d*S),d:Math.abs(d*C)+Math.abs(w*S),poly29,special29:true});
 }
 (c.heritageModels43??=[]).push(l.num);
 if(!state.eco){
  const [X,Y,Z]=xy(3,1.23,11.4);
  tag28(c.g,p.label,8.4,.77,X,Y,Z,p.color,yaw);
 }
 return true;
}
function heritageRoof43(near,role,seed,n,h,w,d){
 // Preserve mapped footprints; in the named historic buffers infer only
 // small residential / retail roofs, never offices, industry or high-rises.
 return near&&[0,4,5].includes(role)&&n===4&&h>=5.2&&h<=18&&w>=2.5&&d>=2.5&&seed%5<3;
}
function heritageFront43(c,F,len,y,step,floors,storefront,seed){
 if(state.eco||state.quality===0||len<4||floors<2||(c.carved43||0)>=5)return;
 c.carved43=(c.carved43||0)+1;
 const a=palette43,span=Math.min(len*.74,4.62);
 // Jhyā-inspired lattice opening, lintel, deep wooden sill, and stepped cornice.
 const h=y+step*(floors>=3?1.58:1.48);
 F(a.opening,0,h,.067,span,step*.57,.083);
 F(a.frame,0,h-step*.283,.11,span*1.07,.14,.21);
 F(a.timber,0,h+step*.302,.123,span*1.10,.175,.25);
 for(let j=-3;j<=3;j++)F(j%3===0?a.timber:a.frame,j*span*.122,h,.142,j%3===0?.12:.074,step*.55,.095);
 for(const f of [-.283,.05,.28])F(a.frame,0,h+step*f,.15,span,.051,.11);
 F(a.redTile,0,y+step*floors-.16,.175,len*.99,.16,.39);
 if(storefront&&seed%2===0){
  for(const s of [-1,1])F(a.timber,s*len*.415,y+step*.40,.18,.17,step*.63,.29);
 }
}
const transitStops43={7:['Gongabu','गोङ्गबु'],27:['Ratna Park','रत्नपार्क'],121:['Lagankhel','लगनखेल']};
function transitArchitecture43(c){
 const l=c.data.st.find(a=>Object.prototype.hasOwnProperty.call(transitStops43,a.num));
 if(!l)return false;
 // Compact covered waiting frontage outside the existing lane and service bay.
 // Try multiple offsets, never move or replace the actual stop.
 const a=l.yaw27||0,s=Math.sin(a),C=Math.cos(a);
 let placed=null;
 const candidates=[[9,0],[-9,0],[12.5,0],[-12.5,0],[17,0],[-17,0]];
 for(const along of [-6,6,-12,12,-19,19])for(const u of [9,-9,13,-13,17,-17,22,-22])candidates.push([u,along]);
 for(const [u,v] of candidates){
  const x=l.x+C*u+s*v,z=l.z-s*u+C*v;
  // Do not cross into a neighbour's tile: its mapped collision volumes may not
  // have streamed in yet. Precise footprint checks are for this active tile.
  if(x<c.i*200+4.1||x>=(c.i+1)*200-4.1||z<c.j*200+4.1||z>=(c.j+1)*200-4.1)continue;
  const y=ground8(x,z);
  if(open31(c,[x,y,z],4.1)){placed=[x,y,z];break}
 }
 if(!placed)return false;
 const [x,y,z]=placed,clr=l.num===121?0x855444:0x315f60;
 const P=(u,h,v)=>[x+u*C+v*s,y+h,z-u*s+v*C];
 const B=(col,u,h,v,w,H,D)=>box(col,...P(u,h,v),w,H,D,0,a);
 B(0x9d9692,0,.095,0,6.35,.19,2.52);
 B(clr,0,2.55,0,6.55,.18,2.62);
 B(0xc79a56,0,2.49,1.22,6.52,.06,.094);
 for(const u of [-2.94,0,2.94])B(0x484e4b,u,1.34,-.89,.11,2.47,.13);
 B(0x576e6b,0,1.69,-.96,5.69,1.02,.056);
 B(0x754e37,0,.64,-.62,5.00,.14,.51);
 if(!state.eco){
  const [X,Y,Z]=P(0,2.27,1.21);
  tag28(c.g,transitStops43[l.num][1]+' · DISPATCH / P1–P4',5.44,.34,X,Y,Z,'#29434a',a);
  // Virtual stand assignments are posted at the existing shelter rather than
  // inventing surveyed slots or taking away carriageway space.
  for(let i=1;i<=4;i++){const [A,F,G]=P(-2.25+(i-1)*1.5,1.74,-.63);tag28(c.g,'P'+i,.73,.33,A,F,G,'#315f60',a)}
  const spot=(j,d)=>{const [X,,Z]=P(j,0,d);return [X,ground8(X,Z)+.098,Z]};
  quad28(0xd8ad64,spot(-2.87,.89),spot(-2.87,1.17),spot(2.87,.89),spot(2.87,1.17));
 }
 c.transitModel43=l.num;
 c.blocks.push({x,z,w:Math.abs(3.2*C)+Math.abs(1.28*s),d:Math.abs(3.2*s)+Math.abs(1.28*C),
  poly29:[[-3.2,-1.28],[3.2,-1.28],[3.2,1.28],[-3.2,1.28]].map(([u,v])=>{const [x,,z]=P(u,0,v);return [x,z]}),special29:true});
 return true;
}

;
// valleyRoads44.js
// © OpenStreetMap contributors (ODbL 1.0). Road geometry and named edges
// come from the game's bundled Geofabrik Nepal extract; no raster tiles.
// Route reference numbers and the Tinkune–Koteshwor overlap were checked
// against Government of Nepal DoR and JICA/DoR public project documents.
const valleyRoad44={
 39:{en:'Kathmandu Ring Road',ne:'काठमाडौं चक्रपथ',color:'#58d6b4',via:[0,6,13,17,18,20,21,0]},
 34:{en:'Araniko Highway',ne:'अरनिको राजमार्ग',color:'#f19ba8',via:[59,57,17,18,167,147,148]},
 41:{en:'Tribhuvan Rajpath',ne:'त्रिभुवन राजपथ',color:'#a9b7ff',via:[0,104]},
}
const wayfinding44=[
 [0,41,'Thankot · Naubise','थानकोट · नौबिसे'],
 [6,39,'Banasthali · Gongabu','बनस्थली · गोंगबु'],
 [13,39,'Gaushala · Maharajgunj','गौशाला · महाराजगञ्ज'],
 [14,39,'Airport · Chabahil','विमानस्थल · चाबहिल'],
 [17,34,'Ring Road / Araniko Highway','चक्रपथ / अरनिको राजमार्ग'],
 [18,34,'Jadibuti · Bhaktapur','जडीबुटी · भक्तपुर'],
 [20,39,'Koteshwor · Satdobato','कोटेश्वर · सातदोबाटो'],
 [21,39,'Gwarko · Ekantakuna','ग्वार्को · एकान्तकुना'],
 [57,34,'Maitighar · Tinkune','माइतीघर · तीनकुने'],
 [59,34,'New Baneshwor · Bhaktapur','नयाँ बानेश्वर · भक्तपुर'],
 [104,41,'Kalanki · Naubise','कलंकी · नौबिसे'],
 [147,34,'Thimi · Suryabinayak','ठिमी · सूर्यविनायक'],
 [148,34,'Sallaghari · Dhulikhel','सल्लाघारी · धुलिखेल'],
 [167,34,'Koteshwor · Lokanthali','कोटेश्वर · लोकन्थली'],
]
const roadMeta44=new Map(),sharedEast44=new Set()
function namedRoad44(name){
 // Exact aliases from this snapshot, not every local lane named “Ring Road”.
 const k=String(name||'').toLowerCase().replace(/[^a-z]/g,'')
 if(['aranikohighway','arnikohighway','arnikorajmarga','aranikorajmarga'].includes(k))return 34
 if(['tribhuvanrajpath','tribhuvanhighway'].includes(k))return 41
 if(k==='kathmanduringroad')return 39
 return 0
}
function edgeRoad44(e){return roadMeta44.get(e?.i)||0}
function roadHas44(e,num){return edgeRoad44(e)===num||num===34&&sharedEast44.has(e?.i)}
function roadLabel44(e){
 const id=edgeRoad44(e)
 if(!id)return ''
 const nominal='NH'+id+' '+L(valleyRoad44[id].en,valleyRoad44[id].ne)
 return sharedEast44.has(e.i)?'NH39 / NH34 '+L('Ring Road · Araniko Highway','चक्रपथ · अरनिको राजमार्ग'):nominal
}
function currentRoad44(r){
 if(!r||r.x<1160||r.legacy27||r.prior29)return ''
 const p=nearest28(r.x,-r.s,r.deck29||0)
 return p&&p.d<=18?roadLabel44(p.e):''
}
function nearestNamed44(x,z,num){
 let row=null,d=Infinity
 for(const e of local28(x,z,1)){
  if(e.rank<2||e.deck29||!roadHas44(e,num))continue
  const s=Math.min(e.l,Math.max(0,(x-e.x)*e.dx+(z-e.z)*e.dz))
  const distance=Math.hypot(x-e.x-e.dx*s,z-e.z-e.dz*s)
  if(distance<d){d=distance;row={e,s,d}}
 }
 return row
}
function sharedConnector44(a,b,limit){
 // Recover the short NH39/NH34 overlap along the mapped Ring Road only,
 // not a hand-drawn straight line or a route through nearby side streets.
 const pending=[[a,0]],dist=new Map([[a,0]]),parent=new Map()
 while(pending.length){
  pending.sort((x,y)=>y[1]-x[1])
  const [u,d]=pending.pop()
  if(d!==dist.get(u)||d>limit)continue
  if(u===b){
   const result=[]
   for(let v=u;v!==a;){const [p,e]=parent.get(v);result.push(e);v=p}
   return result
  }
  for(const [n,e] of paths8[u]){
   if(!e.ring27||e.deck29)continue
   const w=d+e.l
   if(w>limit||w>=(dist.get(n)??Infinity))continue
   dist.set(n,w);parent.set(n,[u,e]);pending.push([n,w])
  }
 }
 return []
}
function classifyValleyRoads44(){
 for(const e of roads){
  if(e.a<base27||e.b<base27||e.rank<2)continue
  const name=streets28[e.street]?.[0]||''
  const x=((e.x+e.dx*e.l*.5)-east28)*mapScale31,z=(e.z+e.dz*e.l*.5)*mapScale31
  // JICA's present-alignment overview names this western approach Madan
  // Bhandari Path. Limit alias promotion to the actual Maitighar–Tinkune arc.
  const westernApproach=name.toLowerCase()==='madan bhandari path'&&x>=-160&&x<=2750&&z>=950&&z<=2320
  const code=e.ring27?39:westernApproach?34:namedRoad44(name)
  if(code)roadMeta44.set(e.i,code)
 }
 const anchors=[17,18].map(i=>{
  const [x,z]=junctions[lots[first27+i].id],snap=nearestNamed44(x,z,39)
  if(!snap||snap.d>150/mapScale31+20)return null
  return snap.s<snap.e.l*.5?snap.e.a:snap.e.b
 })
 if(anchors.every(v=>v!==null)){
  for(const e of sharedConnector44(...anchors,1650/mapScale31+80))sharedEast44.add(e.i)
 }
}
classifyValleyRoads44()
function roadPreference44(e,id){
 if(!valleyRoad44[id])return 1
 if(roadHas44(e,id))return .82
 if(e.rank>=3)return 1
 return e.rank===2?1.11:1.22
}
function corridorMenu44(){
 if(state.trip&&!worldEligible46(state.trip))return busy32()
 grid(L('Valley road corridors','उपत्यकाका मुख्य सडक'),L('Three named routes on the existing OpenStreetMap-derived road network. Roads and junctions are simplified for driving practice.','विद्यमान OpenStreetMap सडक सञ्जालका तीन मुख्य मार्ग। खेलका लागि सडक र चोकलाई सरलीकृत गरिएको छ।'),
 [39,34,41].map(id=>['NH'+id+' · '+L(valleyRoad44[id].en,valleyRoad44[id].ne),'corridorGuide44('+id+')']).concat([[L('Back','फर्कनुहोस्'),'valleyMenu27()']]))
}
function corridorGuide44(id){
 const route=valleyRoad44[id]
 if(!route)return corridorMenu44()
 const stops=route.via
 const legs=stops.slice(1).map((end,i)=>{
  const start=stops[i];return [start,end,stopName(first27+start)+' → '+stopName(first27+end)]
 })
 grid('NH'+id+' · '+L(route.en,route.ne),L('Choose a stage. GPS prefers the marked corridor where mapped without blocking connecting streets.','खण्ड रोज्नुहोस्। जहाँ नक्सामा छ, GPS ले मुख्य मार्गलाई प्राथमिकता दिन्छ।'),
 [...legs.map(([a,b,title])=>[title,'go27('+a+','+b+',false,'+id+')']),...(id!==39?[[L('Drive the full mapped corridor','नक्सामा देखिएको पूरा मार्ग चलाउनुहोस्'),'go27('+stops[0]+','+stops[1]+',false,'+id+','+JSON.stringify((state.trip?stops:stops.slice(1)).map(i=>first27+i))+')']]:[]),[L('Back','फर्कनुहोस्'),'corridorMenu44()']])
}
function corridorAtlas44(c,X,Z,scale,list){
 // Draw in small batches; no spatial tree or unbounded work per frame.
 const keys=[39,34,41],groups=Object.fromEntries(keys.map(k=>[k,[]]))
 for(const e of list){
  const id=edgeRoad44(e)
  if(id)groups[id].push(e)

 }
 c.save()
 for(const id of keys){
  c.beginPath();c.strokeStyle=valleyRoad44[id].color;c.lineWidth=scale<.07?2.8:4
  for(const e of groups[id]){
   const x=X(e.x),z=Z(e.z),u=X(e.x+e.dx*e.l),v=Z(e.z+e.dz*e.l)
   if(Math.max(x,u)<-5||Math.min(x,u)>c.canvas.width+5||Math.max(z,v)<-5||Math.min(z,v)>c.canvas.height+5)continue
   c.moveTo(x,z);c.lineTo(u,v)
  }
  c.stroke()
 }
 c.beginPath();c.strokeStyle=valleyRoad44[34].color;c.lineWidth=scale<.07?2.1:2.8;c.setLineDash([3,4])
 for(const e of groups[39])if(sharedEast44.has(e.i)){c.moveTo(X(e.x),Z(e.z));c.lineTo(X(e.x+e.dx*e.l),Z(e.z+e.dz*e.l))}
 c.stroke();c.setLineDash([])
 // Put the legend in the lower left so the existing heading and GPS remain intact.
 c.font='bold 11px sans-serif';c.textAlign='left';c.textBaseline='middle'
 for(let i=0;i<keys.length;i++){
  const id=keys[i],y=c.canvas.height-54+i*16
  c.fillStyle='#15353a';c.fillRect(12,y-6,58,13)
  c.fillStyle=valleyRoad44[id].color;c.fillRect(16,y-2,11,4);c.fillText('NH'+id,32,y)
 }
 c.restore()
}
let signs44=null
function drawWayfinding44(r,t){
 if(!r||!isWorld()||r.legacy27||r.prior29){
  if(signs44)signs44.visible=false
  return
 }
 if(!signs44){
  signs44=new T.Group();scene.add(signs44)
  for(const [i,code,nextEn,nextNe] of wayfinding44){
   const lot=lots[first27+i],[x,z]=junctions[lot.id],p=nearestNamed44(x,z,code)
   if(!p||p.d>125/mapScale31+30)continue
   const {e}=p,t=Math.max(2,Math.min(e.l-2,p.s+(p.s<e.l*.5?1:-1)*Math.min(18,e.l*.22)))
   const lateral=e.w+1.5,sx=e.x+e.dx*t+e.dz*lateral,sz=e.z+e.dz*t-e.dx*lateral
   const sign=new T.Group();sign.position.set(sx,Math.max(ground8(sx,sz),roadY28(e,sx,sz)),sz)
   sign.rotation.y=e.angle;signs44.add(sign)
   for(const a of [-1,1]){
    const pole=new T.Mesh(new T.BoxGeometry(.08,3.51,.08),new T.MeshLambertMaterial({color:0x7d8586}))
    pole.position.set(a*1.12,1.75,0);sign.add(pole)
   }
   const top='NH'+code+' · '+L(lot.en,lot.np)
   const lower=L(nextEn,nextNe)
   for(const dir of [0,Math.PI]){
    const dz=dir===0?.023:-.023
    label(sign,top,3.68,.76,0,3.92,dz,'#145848','#fff2cc',dir)
    label(sign,lower,3.68,.63,0,3.25,dz,'#145848','#fff2cc',dir)
   }
  }
 }
 signs44.visible=true
 for(const g of signs44.children)g.visible=Math.hypot(g.position.x-r.x,g.position.z+r.s)<245
}

;
// traffic45.js
// 3.9: small two-wheel traffic shares the real traffic pool and collision system.
// All lane forecasts are conservative; filtering is a slow same-direction maneuver.
const motorcycleSpec45=Object.freeze({w:.86,l:2.08,h:1.73});
function makeMotorcycle45(a,i){
 if(i===0||i%4!==3)return false;
 a.bike45=true;a.model24=null;a.spec24=motorcycleSpec45;a.v=10.7+i%4*.66;
 a.drawn24=true;a.turners24=[];a.slides26=[];
 for(const o of [...a.m.children])a.m.remove(o);
 const root=new T.Group();a.m.add(root);
 const materials={rubber:0x25262b,metal:0x7f8f9b,dark:0x272b32,body:[0x1e4e7e,0xb04d37,0x294f3f,0x7b8b9a][Math.floor(i/4)%4],seat:0x201f20,jacket:[0x445361,0x715848,0x324643][Math.floor(i/4)%3],helmet:0x23313c,trouser:0x2c3541};
 const mesh=(g,mat,x,y,z)=>{const o=new T.Mesh(g,new T.MeshStandardMaterial({color:materials[mat],roughness:mat==='metal'?.44:.83}));o.position.set(x,y,z);root.add(o);return o};
 const box=(mat,w,h,d,x,y,z)=>mesh(new T.BoxGeometry(w,h,d),mat,x,y,z);
 const ell=(mat,w,h,d,x,y,z)=>{const o=mesh(new T.SphereGeometry(.5,8,6),mat,x,y,z);o.scale.set(w,h,d);return o};
 for(const z of [-.73,.73]){
  const wheel=new T.Group();wheel.position.set(0,.32,z);wheel.userData.radius=.32;root.add(wheel);
  const tire=new T.Mesh(new T.CylinderGeometry(.32,.32,.115,16),new T.MeshStandardMaterial({color:materials.rubber,roughness:.92}));tire.rotation.z=Math.PI/2;wheel.add(tire);
  const rim=new T.Mesh(new T.CylinderGeometry(.21,.21,.122,12),new T.MeshStandardMaterial({color:materials.metal,roughness:.55}));rim.rotation.z=Math.PI/2;wheel.add(rim);
  a.turners24.push(wheel);
 }
 box('metal',.24,.26,.98,0,.52,.04);box('dark',.32,.33,.48,0,.61,.09);
 ell('body',.45,.38,.59,0,.86,-.19);
 box('seat',.32,.12,.67,0,.86,.43);
 ell('body',.36,.21,.38,0,.73,.77);
 for(const side of [-1,1]){
  const fork=box('metal',.07,.62,.07,side*.095,.59,-.71);fork.rotation.x=-.22;
  box('dark',.09,.17,.44,side*.21,.42,.11);
  const leg=ell('trouser',.18,.58,.25,side*.20,.65,.29);leg.rotation.x=-.40;
  const arm=ell('jacket',.13,.46,.16,side*.23,1.13,-.20);arm.rotation.x=-1.10;
 }
 box('metal',.75,.055,.07,0,1.10,-.53);
 ell('jacket',.43,.57,.29,0,1.16,.13).rotation.x=-.22;
 ell('helmet',.34,.35,.35,0,1.57,.01);
 const visor=ell('dark',.26,.12,.12,0,1.57,-.13);visor.rotation.x=-.16;
 root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});
 return true;
}
function resetFilter45(a){a.filterEdge45=null;a.filter45=false;a.filterWait45=0;}
function filterIntent45(a,front,dist,dt,dx,dz,water,controls){
 const e=a.e;
 if(a.filterEdge45!==e){resetFilter45(a);a.filterEdge45=e;}
 const lane=a.lane||0,side=e.w*.45;
 const wide=e.w>=7.5&&!e.narrow&&!e.bridge&&!e.deck29&&!e.ridge&&!e.mud;
 const invalid=!wide||water>.36||dist<43||a.path||a.wait>0||a.yield11||a.fuel15||a.block11||controls<20||a.clear32||a.scene32;
 const clear=(target,front,rear)=>passingLaneClear39(a,dx,dz,target-lane,front,rear);
 if(a.filter45||lane>1.35&&wide){
  // Once beside a queue, do not merge across an occupied vehicle.
  if(invalid||!front&&lane<.75||!clear(side,8,5)){
   if(clear(0,7,5)){resetFilter45(a);a.filterEdge45=e;return {lane:0,cap:4.2,stop:Infinity};}
   a.filter45=true;return {lane:Math.max(0,lane),cap:0,stop:0};
  }
  // An opening back into the ordinary lane is preferred near the queue head.
  if(!front&&clear(0,12,7)){resetFilter45(a);a.filterEdge45=e;return {lane:0,cap:5.4,stop:Infinity};}
  a.filter45=true;return {lane:side,cap:5.8,stop:Math.max(0,dist-36)};
 }
 const queue=front?.b;
 if(invalid||!queue||queue.bike45||queue.pass||queue.turn15||front.delta<4||front.delta>33||queue.speed>3.8||a.speed>5.5||!clear(side,10,7)){
  a.filterWait45=0;return {lane:0,cap:Infinity,stop:Infinity};
 }
 a.filterWait45+=dt;
 if(a.filterWait45<.65)return {lane:0,cap:3.8,stop:Infinity};
 a.filter45=true;return {lane:side,cap:5.4,stop:Math.max(0,dist-36)};
}
function exitClear58(a,b,e,dir,dist){
 const s=e.l*(dir>0?b.u:1-b.u);
 const projected=b.path?0:Math.min(Math.max(0,b.speed||0),8)*Math.min(1.15,Math.max(0,(dist-13.3)/18));
 // The entrant's centre starts 13 m inside the outgoing edge.
 return s>0&&s+projected<13+(a.spec24.l+b.spec24.l)*.5+2.9;
}
function downstreamLine45(a,id,dist){
 if(!a.next||dist>48)return Infinity;
 const e=a.next.edge,dir=a.next.sign;
 if(e.l<28)return Infinity;
 // Require an actual vehicle-length opening beyond the junction before entering.
 // Moving vehicles do not reserve a blocked exit forever.
 for(const b of shuttles){
  if(a===b||!b.active||b.e!==e||b.sign!==dir)continue;
  if(b.lane>1.45&&b.bike45)continue;
  if(exitClear58(a,b,e,dir,dist))return Math.max(0,dist-15-a.spec24.l*.5);
 }
 return Infinity;
}
// Group behavior at existing mapped crossings: wait, look toward approaching
// traffic, step back at the kerb if necessary, walk abreast with extra room.
function walking45(a,t){
 walking33(a,t);
 const o=a.o;
 if(!o?.visible)return;
 const link=paths8[a.id]?.find(([,e])=>!e.deck29&&e.l>26);
 if(!link)return;
 const e=link[1],at=e.a===a.id?11.5:e.l-11.5,clock=tr.clock,[X,Y,Z]=lineSide28(e,at,0);
 const active=a.begin33!=null;
 if(a.waitTrip45!==tr){a.waitTrip45=tr;a.lookBack45=0;a.stepBack45=0;a.waitClock45=clock;}
 const dt=Math.max(0,Math.min(.12,clock-a.waitClock45));a.waitClock45=clock;
 const close=!active&&crossingHazard36(e,X,Y,Z);
 a.stepBack45+=Math.max(-dt*.9,Math.min(dt*.9,(close?.57:0)-a.stepBack45));
 if(!active){
  const paced=typeof sidewalkWalk52==='function'?sidewalkWalk52(a,e,at,(clock+a.id*3)%28,clock,a.side33,close):null;
  const offset=typeof sidewalkOffset50==='function'&&e.rank!=null&&!e.narrow&&e.l>42?sidewalkOffset50((clock+a.id*3)%28,close,a.group45):0;
  const [x,y,z]=lineSide28(e,at+(paced?paced.offset:(e.a===a.id?offset:-offset)),a.side33*(crossingWidth47(e)+(paced?paced.kerb:.67)+a.stepBack45),paced?paced.height:.074);
  o.position.set(x,y,z);
  // Watch the near traffic direction. The authored walk resumes once safe.
  const phase=clock*1.9+a.id;
  o.rotation.y=paced?.walking?e.angle+((clock+a.id*3)%28<10.9?0:Math.PI)+(e.a===a.id?0:Math.PI):e.angle-a.side33*Math.PI/2+(close?.75*a.side33:.45*Math.sin(phase));
  stride10(o,paced?.walking||offset>.08||close&&a.stepBack45<.56?clock*7:0);
 }
 const wantCompanion=!state.eco&&(typeof modeDensity52==="function"?modeDensity52(state,tr,typeof lesson!=="undefined"&&lesson):state.density)>=2&&Math.hypot(X-tr.x,Z+tr.s)<84&&((a.id%3===0)||rush9());
 if(wantCompanion&&!a.companion45&&o.parent){
  const p=o.clone();p.visible=false;p.position.copy(o.position);p.rotation.copy(o.rotation);o.parent.add(p);a.companion45=p;
 }
 const p=a.companion45;
 if(!p)return;
 // Never materialize/disappear midway across the roadway because of distance.
 // A companion starts from the bank with the main walker, or waits until next cycle.
 if(!active){a.group45=wantCompanion;p.visible=wantCompanion;}
 else p.visible=!!a.group45;
 if(!p.visible)return;
 p.position.copy(o.position);
 const along=e.a===a.id?1:-1;
 p.position.x+=along*e.dx*1.04;p.position.z+=along*e.dz*1.04;
 p.position.y+=ground8(p.position.x,p.position.z)-ground8(o.position.x,o.position.z);
 p.rotation.copy(o.rotation);if(!active)p.rotation.y+=.20*Math.sin(clock*1.77);
 stride10(p,active?(clock-a.begin33)*9.36+.9:close&&a.stepBack45<.56?clock*7+.9:0);
}

;
// weather45.js
// Deterministic precipitation fronts and accumulated water. Only simulation time
// advances rainfall and drying; pause, garage and low FPS do not consume weather.
const weatherClamp45=(v,lo=0,hi=1)=>Math.max(lo,Math.min(hi,v))
const weatherNumber45=(v,f=0)=>Number.isFinite(v)?v:f
const smoothWeather45=v=>{const x=weatherClamp45(v);return x*x*(3-2*x)}
function rainFront45(choice,clock=0,at=0,connected=true){
 const t=Math.max(0,weatherNumber45(clock));
 // Existing constant rain and fog/clear presets are retained. Changeable mode
 // crosses dry, light rain and heavy showers; monsoon has repeated downpours.
 if(choice===1)return 1
 if(choice===4){
  const surge=.5+.5*Math.cos(t*Math.PI/35),gust=.5+.5*Math.sin(t*.271)
  return weatherClamp45(.34+.60*smoothWeather45(surge)+.06*gust)
 }
 if(choice!==3)return 0
 const f=((connected?t*13+150:weatherNumber45(at)+t*3+150)%1700+1700)%1700
 return smoothWeather45(Math.min((f-330)/180,(1310-f)/230))
}
function advancePools45(previous,rain,dt,monsoon){
 dt=weatherClamp45(weatherNumber45(dt),0,.35)
 previous=weatherClamp45(weatherNumber45(previous,rain*.3))
 const target=rain*(monsoon?1:.72),rate=target>previous?(monsoon?.044:.022):.012
 return weatherClamp45(previous+Math.sign(target-previous)*Math.min(Math.abs(target-previous),dt*rate))
}
function stepWeather45(r,dt){
 if(!r||lesson)return
 const rain=rainFront45(state.weather,r.clock,r.s,isWorld())
 r.pool28=advancePools45(r.pool28,rain,dt,state.weather===4)
 r.wetClock28=weatherNumber45(r.clock)
 if(typeof stepRoadCondition49==="function")stepRoadCondition49(r,dt,rain)
}
function roadGripWater45(at=tr?.s,r=tr){
 const rain=wet(at)
 if(lesson||!r||mode==='menu')return rain
 const pool=weatherClamp45(weatherNumber45(r.pool28,rain*.30))
 // Immediate film from new rain, standing water remaining as a shower passes.
 return weatherClamp45(Math.max(rain*.90,.66*rain+.59*pool))
}
function puddleDepth45(r,s=r.s,x=r.x){
 const water=weatherClamp45(weatherNumber45(r.pool28))
 // Bounded local patches spanning several metres, not random per frame.
 const patch=(.5+.5*Math.sin(weatherNumber45(s)*.29+weatherNumber45(x)*.51))**3
 const flood=typeof localFlood54==="function"?localFlood54(r):null;
 return Math.max(water*(.29+.71*patch),flood?.depth||0)
}
function weatherVisibility45(choice,rain,pool,clock){
 if(choice===2)return .014
 const haze=weatherClamp45(.46*rain+.16*pool+.12*(.5+.5*Math.sin(weatherNumber45(clock)*.13)))
 return .00285+haze*.0105+(choice===4?rain*.0029:0)
}
function renderWeather45(r,t){
 if(typeof mountainFrame50==='function')mountainFrame50(r,t);
 if(!r||lesson)return
 if(state.weather===2){
  const winter=winterFog46(activeSeason46(),scheduleHour39(r),state.weather)
  if(winter!==null)scene.fog.density=Math.max(winter,r.mountainFog50||0)
  return
 }
 const rain=wet(),pool=weatherClamp45(weatherNumber45(r.pool28))
 // Reset density on each draw rather than multiplying the previous frame's fog.
 // Other road/tunnel constraints can retain the denser of the two.
 if(state.weather===3||state.weather===4||pool>.04){
  const target=weatherVisibility45(state.weather,rain,pool,r.clock)
  scene.fog.density=Math.max(scene.fog.density,target)
 }
}

;
// street45.js
// Additional original Kathmandu-inspired street details. These are procedural
// designs, not surveyed shop locations or utility infrastructure.
const streetKinds45=[
 ['चिया तथा खाजा','#775039',0xb98a5c,0x91413a],
 ['फलफूल पसल','#345d46',0x859c59,0xe6b75c],
 ['मोमो पसल','#85433a',0xc78d6b,0x315b68],
 ['किराना पसल','#305766',0x8babab,0x9e4934]
];
const streetMaterial45=new T.MeshLambertMaterial({flatShading:true});
const streetMatrix45=new T.Object3D(),streetColor45=new T.Color();
function streetParts45(c,color,p,w,h,d,yaw=0){
 const arr=c.streetPieces45??=[];
 if(arr.length<112)arr.push([color,...p,w,h,d,yaw]);
}
function streetClear45(c,x,z,r){
 if(x<c.i*200+r||x>=(c.i+1)*200-r||z<c.j*200+r||z>=(c.j+1)*200-r)return false;
 if(!open31(c,[x,ground8(x,z),z],r))return false;
 // Don't occlude other landmarks, parking candidates, trees, or lamps.
 if(c.pending.some(q=>Math.hypot(q[1]-x,q[3]-z)<r+(q[0]>7?4.5:1.3)))return false;
 if(c.trees.some(q=>Math.hypot(q[0]-x,q[2]-z)<r+1.35))return false;
 if(c.light.some(q=>Math.hypot(q.x-x,q.z-z)<r+.42))return false;
 if(c.people.some(q=>Math.hypot(q.x-x,q.z-z)<r+.6))return false;
 for(const p of poi28.values())if(Math.hypot(p[0]-x,p[1]-z)<r+16)return false;
 for(const [a,b,u,v,w] of c.rivers){
  const U=u-a,V=v-b,t=Math.max(0,Math.min(1,((x-a)*U+(z-b)*V)/(U*U+V*V||1)));
  if(Math.hypot(x-a-U*t,z-b-V*t)<r+w+1.2)return false;
 }
 return true;
}
function streetSolid45(c,x,z,yaw,w,d,kind){
 const C=Math.cos(yaw),S=Math.sin(yaw);
 const q=[[-w,-d],[w,-d],[w,d],[-w,d]].map(([u,v])=>[x+C*u+S*v,z-S*u+C*v]);
 c.blocks.push({x,z,w:Math.abs(w*C)+Math.abs(d*S),d:Math.abs(w*S)+Math.abs(d*C),poly29:q,special29:true,street45:kind});
 (c.streetObjects45??=[]).push({x,z,w,d,yaw,kind,poly:q});
}
function streetKiosk45(c,e,t,side,style){
 const [x,,z]=lineSide28(e,t,side*(e.w+5.35),0),yaw=e.angle;
 if(!streetClear45(c,x,z,2.68))return false;
 const y=ground8(x,z),C=Math.cos(yaw),S=Math.sin(yaw);
 const P=(u,h,v)=>[x+u*C+v*S,y+h,z-u*S+v*C];
 const K=(col,u,h,v,W,H,D,ang=yaw)=>box(col,...P(u,h,v),W,H,D,0,ang);
 const D=(col,u,h,v,W,H,dep,ang=yaw)=>streetParts45(c,col,P(u,h,v),W,H,dep,ang);
 const [title,bg,paint,accent]=streetKinds45[style];
 // Core shop silhouette is batched into permanent terrain geometry. Its
 // footprint and foundation stay present even when near detail is omitted.
 K(0x89867e,0,.10,0,2.03,.20,3.72);
 K(paint,side*.35,1.26,0,1.19,2.35,3.43);
 K(0x493e38,-side*.39,.66,0,.62,1.24,3.35);
 K(0x303839,0,2.58,0,2.14,.17,3.81);
 K(accent,-side*.98,2.37,0,.091,.24,3.56);
 for(const v of [-1.61,1.61])K(0x463b36,-side*.78,1.77,v,.11,1.25,.13);
 streetSolid45(c,x,z,yaw,1.03,1.88,'shop');
 const shop=c.streetObjects45.at(-1);shop.style46=style;
 if(!state.eco&&typeof T.Mesh==='function'&&typeof shopOpen46==='function'){
  const shutter=new T.Mesh(new T.BoxGeometry(.075,1.55,3.4),new T.MeshLambertMaterial({color:0x647078}));
  shutter.position.set(...P(-side*.756,1.45,0));shutter.rotation.y=yaw;shutter.userData.disposable33=true;shutter.visible=!shopOpen46(style,scheduleHour39(tr));c.g.add(shutter);shop.shutter46=shutter;
 }
 if(!state.eco){
  const toward=yaw-side*Math.PI/2;
  tag28(c.g,title,2.90,.37,...P(-side*1.08,2.38,0),bg,toward);
  // Display crates, containers and the awning fascia share an instanced mesh.
  for(let j=-2;j<=2;j++){
   D(0x6d5436,-side*.76,1.30,j*.43,.27,.15,.40);
   D([0xaa6341,0xd5a74b,0x638d48][(j+2+style)%3],-side*.78,1.43,j*.43,.23,.12,.30);
  }
  for(let j=-3;j<=3;j++)D(j%2?accent:0xdfd0ad,-side*.99,2.56,j*.51,.27,.08,.50);
 }
 return true;
}
function streetPole45(c,e,t,side){
 const [x,,z]=lineSide28(e,t,side*(e.w+3.72),0);
 if(!streetClear45(c,x,z,.62))return false;
 const y=ground8(x,z),a=e.angle;
 const P=(u,h,v)=>[x+Math.cos(a)*u+Math.sin(a)*v,y+h,z-Math.sin(a)*u+Math.cos(a)*v];
 box(0x868981,...P(0,3.15,0),.24,6.3,.24,0,a);
 box(0x535a57,...P(0,.43,0),.29,.86,.29,0,a);
 box(0x444a48,...P(0,5.85,0),1.42,.11,.13,0,a);
 streetSolid45(c,x,z,a,.15,.15,'pole');
 if(!state.eco){
  for(let j=-1;j<=1;j++){
   streetParts45(c,0x3f4240,P(j*.5,5.96,0),.12,.19,.12,a);
   streetParts45(c,0xc5c3aa,P(j*.5,6.10,0),.16,.127,.16,a);
  }
  streetParts45(c,0x665d4f,P(side*.19,2.37,0),.12,.30,.25,a);
 }
 return true;
}
function tactile45(c,e,t,side){
 // Existing concrete footpath height from roadSkin30. This painted tile
 // texture never intrudes on the lane; only use an intact verge.
 for(const k of [-1.7,0,1.7]){
  const [x,,z]=lineSide28(e,t+k,side*(e.w+.92),0);
  if(!streetClear45(c,x,z,.34))return false;
 }
 const q=side*(e.w+.92),a=t-1.7,b=t+1.7;
 ribbon28(e,a,b,q-.25,q+.25,0xbb9c53,.239);
 for(let j=0;j<7;j++){const at=a+.13+j*.47;ribbon28(e,at,at+.078,q-.205,q+.205,0x8c7646,.243)}
 c.streetTactile45=(c.streetTactile45||0)+1;
 return true;
}
function streetLayout45(c){
 let shops=0,poles=0,paths=0,drains=0;
 for(const e of c.data.es){
  if(e.bridge||e.deck29||e.rank<2||e.l<41||e.narrow)continue;
  if(shops>=2&&poles>=3&&paths>=3)break;
  if(drains<2&&typeof roadsideDetail48==='function'&&roadsideDetail48(c,e))drains++;
  const firstSide=e.i%2?1:-1;
  for(const side of [firstSide,-firstSide]){
   if(shops<2&&e.l>=50&&e.i%3!==1&&streetKiosk45(c,e,e.l*(.40+e.i%4*.053),side,e.i%streetKinds45.length))shops++;
   if(poles<3&&streetPole45(c,e,e.l*.73,side))poles++;
   if(paths<3&&!state.eco&&tactile45(c,e,Math.min(23,e.l*.5),side))paths++;
   if(shops>=2&&poles>=3&&paths>=3)break;
  }
 }
}
function finishStreet45(c){
 const arr=c.streetPieces45;if(!arr?.length)return;
 const m=new T.InstancedMesh(new T.BoxGeometry(),streetMaterial45,arr.length);
 for(let i=0;i<arr.length;i++){
  const [col,x,y,z,w,h,d,yaw]=arr[i],q=streetMatrix45;
  q.position.set(x,y,z);q.rotation.set(0,yaw,0);q.scale.set(w,h,d);q.updateMatrix();
  m.setMatrixAt(i,q.matrix);m.setColorAt(i,streetColor45.set(col));
 }
 m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true;m.computeBoundingSphere();
 c.g.add(m);c.streetDecor45=m;c.streetPieces45=null;
 m.updateMatrix();m.matrixAutoUpdate=false;
}
function disposeStreet45(c){c.streetDecor45?.dispose()}
function drawStreet45(c,x,z){
 if(c.streetObjects45){const h=scheduleHour39(tr);for(const a of c.streetObjects45)if(a.shutter46)a.shutter46.visible=!shopOpen46(a.style46,h)}
 if(!c.streetDecor45)return;
 const dx=Math.max(0,Math.abs(c.i*200+100-x)-100),dz=Math.max(0,Math.abs(c.j*200+100-z)-100);
 const dist=[130,98,64][perfTier42()];
 c.streetDecor45.visible=dx*dx+dz*dz<dist*dist;
}

;
// service45.js
// Fictional economy: a refill uses the same game-scale tank units and unit
// prices as the existing owner-shift petrol/charge estimate. It is not a live tariff.
// Direct owner purchases are already debited, so don't debit them again at settlement.
const stationAmounts45=[10,25,50,100]
function stationQuote45(r,k,i,amount){
 if(!r||![0,1,2].includes(k)||!stationAmounts45.includes(amount)||!Number.isFinite(r.fuel))return null
 const ev=[8,13,23].includes(i),base=ev?27:(Number.isFinite(r.rate)&&r.rate>0?r.rate:155)
 const price=typeof servicePumpPrice50==='function'&&typeof state!=='undefined'?servicePumpPrice50(base,state,r,ev):base
 const fill=Math.max(0,Math.min(amount,100-r.fuel))
 const units=fill*[11,18,22][k]/100
 return {ev,price,fill,units,cost:Math.round(units*price),pay:r.owner?Math.round(units*price):0}
}
function fuelExpense45(r,base){
 return Math.max(0,base-Math.max(0,Number.isFinite(r.fuelPaid45)?r.fuelPaid45:0))
}
function stationBuy45(s,r,k,i,amount){
 const q=stationQuote45(r,k,i,amount)
 if(!q||q.fill<.01||!Number.isFinite(s.cash)||q.pay>0&&s.cash<q.pay)return null
 s.cash-=q.pay;r.fuel=Math.min(100,r.fuel+q.fill)
 r.replenished=(Number.isFinite(r.replenished)?r.replenished:0)+q.fill
 r.fuelPaid45=(Number.isFinite(r.fuelPaid45)?r.fuelPaid45:0)+q.pay
 s.stationPaid45=(Number.isFinite(s.stationPaid45)?s.stationPaid45:0)+q.pay
 if(r.damage<85&&r.gearWear13<85&&r.fuel>0)r.failed=false
 return q
}
function stationReady45(knownAtPump=false){
 return !!(tr&&!lesson&&!walking&&['drive','pause'].includes(mode)&&(knownAtPump||atPump())&&Math.abs(tr.v)<.16&&!boarding&&!tr.handling&&!tr.pump11&&!tr.repair31&&!tr.rinse17)
}
function stationName45(){
 if(isWorld()){
  const id=terminal9()
  return id>=0?stopName(id):L('Terminal service area','टर्मिनल सेवा क्षेत्र')
 }
 return L('Roadside service plaza','सडक सेवा केन्द्र')
}
let stationPending45=null
function stationOpen45(){
 stationPending45=null
 if(!stationReady45())return notice(L('Park completely at a station first','पहिले पम्पमा रोकिनुहोस्'))
 if(mode==='drive')pause()
 const q=stationQuote45(tr,state.k,modelID(),100),r=tr
 const unit=q.ev?'kWh':'L',name=q.ev?L('Charge station','चार्ज केन्द्र'):L('Fuel station','इन्धन केन्द्र')
 const rows=stationAmounts45.flatMap(amount=>{
  const a=stationQuote45(r,state.k,modelID(),amount)
  if(a.fill<.01||amount!==100&&amount>100-r.fuel)return []
  return [[(amount===100?L('Fill to 100%','पूरा भर्नुहोस्'):L('Add ','थप्नुहोस् ')+amount+'%')+' · '+a.units.toFixed(1)+' '+unit+' · '+money(a.pay),'stationConfirm45('+amount+')']]
 })
 // Don't duplicate the full-tank row when exactly 10/25/50 percent remains.
 if(rows.length>1&&stationAmounts45.slice(0,-1).includes(100-r.fuel))rows.splice(-2,1)
 if(typeof facilityMenu49==='function')rows.push([L('Service centre · workshop & office','सेवा केन्द्र · मर्मत र कार्यालय'),'facilityMenu49()'])
 rows.push([L('Driver life · food & rest','चालक जीवन · खाना र आराम'),'driverLifeMenu46()'])
 rows.push([L('Workshop / roadside support','मर्मत / बाटोमा सहायता'),'emergency31()'])
 if(isWorld()&&terminal9()>=0)rows.push([L('Terminal amenities','टर्मिनल सुविधा'),'amenities9()'])
 rows.push([L('Fuel / charge receipts','इन्धन चार्ज रसिद'),'stationLedger48()']);
 rows.push([L('Resume','जारी राख्नुहोस्'),'resume()'])
 grid(name,line(L('Location','स्थान'),stationName45())+line(q.ev?L('Battery','ब्याट्री'):L('Tank','ट्याङ्की'),r.fuel.toFixed(1)+'%')+line(L('Game price','खेल मूल्य'),money(q.price)+' / '+unit)+line(L('Balance','मौज्दात'),money(state.cash))+
 '<p>'+L('Fictional game tariff, not real fuel or charging prices.','खेलको काल्पनिक दर, वास्तविक मूल्य होइन।')+' '+(r.owner?L('Pay at the pump; prepaid fuel is credited against the existing shift fuel cost.','पम्पमा तिरेको इन्धन यात्राको इन्धन खर्चमा समायोजन हुन्छ।'):L('Employer / rental operating costs are included.','रोजगारदाता / भाडामा सञ्चालन खर्च समावेश छ।'))+'</p>',rows)
}
function stationConfirm45(amount){
 if(!stationReady45()||mode!=='pause')return
 const q=stationQuote45(tr,state.k,modelID(),amount)
 if(!q||q.fill<.01)return stationOpen45()
 const ok=q.pay===0||state.cash>=q.pay
 stationPending45=ok?{trip:tr,amount,fuel:tr.fuel,price:q.price}:null
 grid(L('Confirm refill','इन्धन भर्ने पुष्टि'),line(L('Amount','परिमाण'),q.units.toFixed(2)+' '+(q.ev?'kWh':'L'))+line(L('New level','नयाँ स्तर'),(tr.fuel+q.fill).toFixed(1)+'%')+line(L('Pay now','अहिले तिर्ने'),money(q.pay))+line(L('Balance after','बाँकी'),money(state.cash-q.pay))+
 (ok?'':L('Insufficient balance for this refill.','यो परिमाण भर्न पर्याप्त मौज्दात छैन।')),[
 ...(ok?[[L('Confirm and refill','पुष्टि गरी भर्नुहोस्'),'stationPay45('+amount+')']]:[]),
 [L('Back','फर्कनुहोस्'),'stationOpen45()']])
}
function stationPay45(amount){
 if(!stationReady45()||mode!=='pause')return
 const pending=stationPending45;stationPending45=null
 if(!pending||pending.trip!==tr||pending.amount!==amount||pending.fuel!==tr.fuel||pending.price!==stationQuote45(tr,state.k,modelID(),amount)?.price)return stationOpen45()
 const r=tr,before=r.fuel,q=stationBuy45(state,r,state.k,modelID(),amount)
 if(!q)return stationOpen45()
 // Wallet debit and fuel change are committed together, so backing out or reloading
 // does not repeat a purchase. The amount is logged even if a shift is abandoned.
 if(q.pay>0){
  const day=day26(),days=state.days26??={},rec=days[day]??={jobs:0,gross:0,tickets:0,staff:0,wages:0,daily:0,fuel:0,repair:0,net:0}
  rec.fuel=(rec.fuel||0)+q.pay;rec.net=(rec.net||0)-q.pay
  for(const d of Object.keys(days).sort().reverse().slice(30))delete days[d]
 }
 if(typeof stationReceipt48==='function')stationReceipt48(state,r,q,stationName45());
 state.serviceLog.unshift([dayKey(),modelID(),0,Math.round(r.fuel-before),stationName45()])
 state.serviceLog.length=Math.min(36,state.serviceLog.length)
 r.clock=(r.clock||0)+q.fill*(q.ev?.4:.1);r.v=0;cruise=false;keys={}
 save();stationOpen45()
}
function serviceHud45(){
 if(!tr||mode!=='drive')return
 const el=$('service')
 el.onclick=stationOpen45
 if(!el.hidden&&stationReady45(true)){
  el.textContent=[8,13,23].includes(modelID())?L('Charge station','चार्ज केन्द्र'):L('Fuel station','इन्धन केन्द्र')
 }else if(!el.hidden){show('service',false)}
}

;
// cabin45.js
// Cockpit shortcut with direct access to the real mirror, cabin and camera
// systems. Night dimmer operates the dash texture, not the external scene.
const cabinDimLevels45=[.38,.68,1]
function cabinDim45(s){return Number.isInteger(s.cabDim45)&&s.cabDim45>=0&&s.cabDim45<=2?s.cabDim45:2}
function cabEnsure45(){
 if($('moreCab45'))return
 const el=document.createElement('button');el.id='moreCab45';el.textContent='CAB';el.setAttribute('aria-label',L('Cabin controls','क्याबिन नियन्त्रण'));el.onclick=cabOpen45;$('dash32').append(el)
}
function cabOpen45(){
 if(mode==='drive'){
  if(walking)return
  pause()
 }
 if(mode!=='pause'||!tr)return
 const mirror=['−6°','−3°','0°','+3°','+6°'],dim=cabinDim45(state)
 const q=cabLive45(tr,modelID())
 grid(L('Cabin controls','क्याबिन नियन्त्रण'),line(L('Speed','गति'),q.speed+' km/h')+line(q.ev?L('Battery','ब्याट्री'):L('Fuel','इन्धन'),q.fuel+'%')+line(q.ev?L('Motor','मोटर'):L('Engine','इन्जिन'),q.rpm+' rpm')+line(L('Brake pressure','ब्रेक चाप'),q.air+'%')+line(L('Temperature','तापक्रम'),q.temp+' °C'),[
  [L('Instrument brightness','मिटर उज्यालो')+' · '+L(['Night','Dim','Bright'][dim],['रात','मध्यम','उज्यालो'][dim]),"cabSwitch45('dim')"],
  [L('Cabin lamp','क्याबिन बत्ती')+' · '+(tr.cab22?'ON':'OFF'),"cabSwitch45('lamp')"],
  [L('Rear camera display','पछाडिको क्यामेरा')+' · '+(state.rearCam45===false?'OFF':'ON'),"cabSwitch45('rear')"],
  [L('Left mirror','बायाँ ऐना')+' · '+mirror[state.left32??2],"cabSwitch45('left')"],
  [L('Right mirror','दायाँ ऐना')+' · '+mirror[state.right32??2],"cabSwitch45('right')"],
  [L('Mirror elevation','ऐनाको उचाइ')+' · '+['Low','Down','Level','Up','High'][state.pitch32??2],"cabSwitch45('pitch')"],
  [L('Fold side mirrors','ऐना मोड्नुहोस्')+' · '+(tr.fold22?'ON':'OFF'),"cabSwitch45('fold')"],
  [L('Cab fan','क्याबिन पंखा')+' · '+(state.fan26===false?'OFF':'ON'),"cabSwitch45('fan')"],
  ...(typeof cabinMenu48==='function'?[[L('Advanced cabin & parking','क्याबिन र पार्किङ'),'cabinMenu48()']]:[]),[L('Resume drive','जारी राख्नुहोस्'),'resume()']
 ])
}
function cabSwitch45(key){
 if(mode!=='pause'||!tr)return
 if(key==='dim')state.cabDim45=(cabinDim45(state)+1)%3
 else if(key==='lamp')tr.cab22=!tr.cab22
 else if(key==='rear')state.rearCam45=state.rearCam45===false
 else if(key==='fold')tr.fold22=!tr.fold22
 else if(key==='fan')state.fan26=state.fan26===false
 else if(['left','right','pitch'].includes(key)){const k=key+'32';state[k]=((state[k]??2)+1)%5}
 else return
 save();cabOpen45()
}
function cabLive45(r,i){
 const n=(v,d=0)=>Number.isFinite(v)?v:d
 return {speed:Math.round(Math.abs(n(r.v))*3.6),fuel:Math.round(n(r.fuel)),rpm:Math.round(typeof rpm10==='function'&&r.engine?rpm10():0),air:Math.round(n(r.air,100)),temp:Math.round(n(r.temp)),ev:[8,13,23].includes(i)}
}
let appliedDim45=-1
function cabinFrame45(){
 cabEnsure45()
 if(!cab.visible||mode==='menu')return
 const dim=cabinDim45(state)
 if(appliedDim45!==dim){appliedDim45=dim;$('dash32').style.setProperty('--dim45',cabinDimLevels45[dim])}
 if(instrument.material.color)instrument.material.color.setScalar(cabinDimLevels45[dim])
 rearGlass.visible=state.rearCam45!==false
 const button=$('moreCab45');button.classList.toggle('lit32',!!tr?.cab22)
}

;
// career45.js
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

;
// openWorld46.js
// Continuous Valley exploration uses the existing mapped road graph at the
// selected scale. A destination change never recreates the physical trip.
// Regional scenic drives remain separate simulations, not a surveyed national map.
const worldPlanLimit46=32;
const worldPresets46=[
 {en:'Three-city heritage journey',ne:'तीन सहरको सम्पदा यात्रा',via:[27,36,120,155,148],code:0},
 {en:'NH34 · Araniko Highway',ne:'NH34 · अरनिको राजमार्ग',via:[59,57,17,18,167,147,148],code:34},
 {en:'NH39 · Ring Road circuit',ne:'NH39 · चक्रपथ परिक्रमा',via:[0,...Array.from({length:26},(_,i)=>i+1),0],code:39},
 {en:'NH41 · Tribhuvan Rajpath',ne:'NH41 · त्रिभुवन राजपथ',via:[0,104],code:41},
 {en:'Airport to the valley east',ne:'विमानस्थलदेखि पूर्वी उपत्यका',via:[15,18,167,147,155],code:0},
 // These added itineraries use the existing mapped graph, not invented roads.
 {en:'Northern foothills · Tokha to Shivapuri',ne:'टोखादेखि शिवपुरी',via:[6,74,75,79,80],code:0},
 {en:'Eastern valley · Boudha to Sundarijal',ne:'बौद्धदेखि सुन्दरीजल',via:[100,85,86,87,89],code:0},
 {en:'Southern valley · Kirtipur to Dakshinkali',ne:'कीर्तिपुरदेखि दक्षिणकाली',via:[0,108,112,114,115],code:0},
 {en:'Garden route · Kaiser Mahal to Godawari',ne:'केशरमहलदेखि गोदावरी',via:[171,27,120,137],code:0},
 {en:'NH34 east · Sanga to Banepa',ne:'अरनिको राजमार्ग · साँगादेखि बनेपा',via:[18,167,147,150,619],code:34}
]
function worldEligible46(r){return !!(r&&r.network&&r.free&&!r.contract&&!r.legacy27)}
function worldStop46(i,r=state.trip){return typeof localStop61==='function'?localStop61(r,i):Number.isInteger(i)&&i>=first27&&i<lots.length}
function worldCode46(code){return [34,39,41].includes(code)?code:0}
function worldPlan46(r){
 const p=r?.journey46
 if(!worldEligible46(r)||!p||!Array.isArray(p.stops)||!p.stops.length||p.stops.length>worldPlanLimit46||
    !p.stops.every(i=>worldStop46(i,r))||!Number.isInteger(p.index)||p.index<0||p.index>p.stops.length||
    ![0,34,39,41].includes(p.code)||r.goal!==p.stops[Math.min(p.index,p.stops.length-1)])return null
 return p
}
function assignWorldPlan46(r,stops,code=0){
 if(!worldEligible46(r)||!Array.isArray(stops)||!stops.length||stops.length>worldPlanLimit46||
    !stops.every(i=>worldStop46(i,r))||stops.some((s,i)=>i>0&&s===stops[i-1]))return false
 code=worldCode46(code)
 r.journey46={stops:[...stops],index:0,code}
 r.goal=stops[0];r.corridor44=code; r.ring27=0;r.waypoint=null
 return true
}
function appendWorldPlan46(r,stop){
 if(!worldEligible46(r)||!worldStop46(stop,r))return false
 const p=worldPlan46(r)
 if(!p)return assignWorldPlan46(r,r.goal!==stop&&worldStop46(r.goal,r)?[r.goal,stop]:[stop],r.corridor44)
 if(p.stops.length>=worldPlanLimit46||p.stops.at(-1)===stop)return false
 p.stops.push(stop)
 if(p.index===p.stops.length-1){r.goal=stop;r.corridor44=p.code}
 return true
}
function advanceWorldPlan46(r){
 const p=worldPlan46(r)
 if(!p||p.index>=p.stops.length)return 'none'
 p.index++
 if(p.index===p.stops.length)return 'complete'
 r.goal=p.stops[p.index];r.corridor44=p.code
 return 'next'
}
function clearWorldPlan46(r){
 if(r&&r.journey46)delete r.journey46
}
function worldPauseRows46(r,activeMode){
 return worldEligible46(r)&&activeMode==='pause'?[[typeof regional61==='function'&&!regional61(r)?L('Valley navigator','उपत्यका नक्सा'):L('Open World navigator','खुला संसार नक्सा'),'openWorldMenu46()']]:[]
}
function openWorldPauseRows46(){return worldPauseRows46(state.trip,mode)}
function resumeWorld46(){
 // Only a deliberately exited garage needs to construct the scene again.
 if(mode==='menu')start()
 else if(mode==='pause')resume()
}
function retargetWorld46(stops,code=0){
 const r=state.trip
 if(!worldEligible46(r))return false
 // Route positions are mapped stop ids. Confirm the first new destination is
 // reachable from the current real road position before changing the GPS.
 if(!Array.isArray(stops)||!stops.length||!stops.every(i=>worldStop46(i,r)))return false
 const path=path27(r.x,-r.s,lots[stops[0]].id,false,worldCode46(code))
 if(!path.seq.length||path.seq.at(-1)!==lots[stops[0]].id||!Number.isFinite(path.distance)){
  notice(L('No connected road to that stop','त्यहाँ जोडिएको बाटो छैन'));return false
 }
 if(!assignWorldPlan46(r,stops,code))return false
 save();resumeWorld46();notice(L('Next stop · ','अर्को बिसौनी · ')+stopName(r.goal));return true
}
function presetWorld46(i){
 const p=worldPresets46[i]
 if(!p)return
 const stops=p.via.map(v=>first27+v)
 if(state.trip){
  if(!retargetWorld46(stops,p.code))openWorldMenu46()
  return
 }
 // A new drive can choose its initial bay. A running drive never teleports.
 go27(p.via[0],p.via[1],false,p.code,stops.slice(1))
}
function itineraryText46(r){
 const p=worldPlan46(r)
 if(!p)return L('Destination · ','गन्तव्य · ')+stopName(r.goal)
 return '<b>'+L('Itinerary','यात्रा सूची')+' · '+p.index+'/'+p.stops.length+'</b><br>'+
 p.stops.map((stop,i)=>(i<p.index?'✓ ':i===p.index?'→ ':((i+1)+'. '))+stopName(stop)).join('<br>')
}
function openWorldMenu46(){
 const r=state.trip
 if(r&&!worldEligible46(r))return busy32()
 if(regional61(r))return regionalNavigator61()
 const presets=worldPresets46.map((p,i)=>[L(p.en,p.ne),'presetWorld46('+i+')'])
 if(!r){
  grid(L('Valley itineraries','उपत्यका भ्रमण'),L('One continuous Valley road network at the chosen map scale. Start a new free drive or choose a multi-stop journey.','छानिएको नक्साको दूरीमा एकै सडक सञ्जाल। नयाँ स्वतन्त्र यात्रा वा धेरै बिसौनीको यात्रा छान्नुहोस्।')+
  '<br>'+L('Kathmandu · Lalitpur · Bhaktapur · mapped highways','काठमाडौं · ललितपुर · भक्तपुर · नक्साका राजमार्ग'),[
   [L('Choose start & destination','सुरु र गन्तव्य छान्नुहोस्'),'pick27()'],...presets,
   [L('Back','फर्कनुहोस्'),'map33()']])
  return
 }
 grid(typeof regional61==='function'&&!regional61(r)?L('Valley navigator','उपत्यका नक्सा'):L('Open World navigator','खुला संसार नक्सा'),itineraryText46(r)+'<br><br>'+
  L('Change or queue stops from your current location. The same vehicle, fuel, odometer and simulation continue. Regional scenic maps are separate.','हालको स्थानबाट बिसौनी बदल्नुहोस् वा थप्नुहोस्। सवारी, इन्धन र दूरी जस्ताको तस्तै रहन्छ। क्षेत्रीय मार्गका नक्सा अलग छन्।'),[
  [L('Choose new destination','नयाँ गन्तव्य छान्नुहोस्'),'pickWorld46(false)'],
  ...(typeof routeLabel48==='function'?[[routeLabel48(r)+' ↔','toggleRoute48()']]:[]),
  [L('Add stop to itinerary','यात्रामा बिसौनी थप्नुहोस्'),'pickWorld46(true)'],
  ...(worldPlan46(r)&&worldPlan46(r).index<worldPlan46(r).stops.length-1?[[L('Skip current itinerary stop','हालको बिसौनी छोड्नुहोस्'),'skipWorld46()']]:[]),
  ...presets,[L('Resume drive','यात्रा जारी राख्नुहोस्'),'resumeWorld46()'],[L('Back','फर्कनुहोस्'),'return32()']])
}
function skipWorld46(){
 const r=state.trip,p=worldPlan46(r)
 if(!p||p.index>=p.stops.length-1)return openWorldMenu46()
 const next=p.stops[p.index+1]
 p.stops.splice(p.index,1);r.goal=next
 save();openWorldMenu46()
}
function pickWorld46(add=false,area=''){
 const r=state.trip
 if(!worldEligible46(r))return busy32()
 const choices=lots.map((l,i)=>[l,i]).filter(([l,i])=>worldStop46(i)&&(!area||l.area===area)).sort(([a],[b])=>a.en.localeCompare(b.en))
 const filter=regional61(r)?'':'<select id="worldArea46">'+['','K','L','B','V'].map(k=>'<option value="'+k+'" '+(area===k?'selected':'')+'>'+(k?L(...districts27[k]):L('All districts','सबै जिल्ला'))+'</option>').join('')+'</select>'
 grid(add?L('Add next stop','अर्को बिसौनी थप्नुहोस्'):L('Choose new destination','नयाँ गन्तव्य छान्नुहोस्'),filter+
 ' <input id="worldLook46" style="max-width:50%" maxlength="38" placeholder="Search / खोज" autocomplete="off">'+pickerBar43('world46'),[[L('Back','फर्कनुहोस्'),'openWorldMenu46()']])
  if(!regional61(r))$('worldArea46').onchange=e=>pickWorld46(add,e.target.value)
 bindPicker43('world46',$('worldLook46'),choices,([l],q)=>match27(l,q),([,i])=>stopName(i),([,i])=>{
  if(add){
   if(appendWorldPlan46(state.trip,i)){save();openWorldMenu46()}
   else {notice(L('Stop already last, or itinerary full','अन्तिम वा सूची भरियो'));openWorldMenu46()}
  }else if(!retargetWorld46([i]))openWorldMenu46()
 })
}
function worldHud46(r){
 const p=worldPlan46(r)
 if(!p)return
 const complete=p.index>=p.stops.length
 $('dest').insertAdjacentHTML('beforeend','<small style="display:block;color:#e8cd87">'+
 (complete?L('Journey complete · choose another stop','यात्रा पूरा · अर्को बिसौनी'):L('Journey stop ','यात्रा बिसौनी ')+(p.index+1)+'/'+p.stops.length)+'</small>')
}

;
// fleet46.js
// Player vehicle detail package: authored profiles, cosmetics and family-specific cabin badges.
// No changes to advertised load capacity, collision shape, or the basic 3.9 braking system.
const family46Of=id=>id>=24?"sport":[11,12,13,16].includes(id)?'taxi':[8].includes(id)?'citybus':[1,7,9,15,18].includes(id)?'coach':[6,10,17].includes(id)?'lighttruck':[2,3,4,5,19,22].includes(id)?'heavytruck':'microbus';
const fleetProfiles46={
 sport:{wheelbase:.59,steer:1.23,spring:1.22,damping:.08,badge:"SPORT / GT",accent:0xe4d7c5},
 taxi:{wheelbase:.60,steer:1.12,spring:1.16,damping:.04,badge:'CITY / TAXI',accent:0xe4bd55},
 microbus:{wheelbase:.59,steer:1.03,spring:1.03,damping:.015,badge:'LOCAL / SHUTTLE',accent:0x91c3d3},
 citybus:{wheelbase:.61,steer:.88,spring:1.01,damping:.04,badge:'CITY / ELECTRIC',accent:0x63dac4},
 coach:{wheelbase:.61,steer:.91,spring:.95,damping:.02,badge:'TOUR / INTERCITY',accent:0xe8c286},
 lighttruck:{wheelbase:.60,steer:1.05,spring:1.08,damping:0,badge:'UTILITY / LIGHT',accent:0xd6aa68},
 heavytruck:{wheelbase:.64,steer:.88,spring:.91,damping:-.015,badge:'CARGO / HEAVY',accent:0xe49863}
};
function vehicleDynamics46(id){return fleetProfiles46[family46Of(id)]}
const styleCatalog46={
 paint:{en:'Premium body paint',np:'विशेष बाहिरी रङ',items:[['Existing paint','अहिलेको रङ',0],['Champagne bronze','काँसे रङ',1250,0x9b7457,0xf2d6a4],['Himalayan pearl','मोती सेतो',1400,0xebdfcc,0x306f84],['Deep garnet','गाढा रातो',1500,0x7c283f,0xd3b579],['Electric teal','हरियो नीलो',1650,0x125b62,0x9ce6d4]]},
 rim:{en:'Wheel finish',np:'पाङ्ग्रा सजावट',items:[['Stock hubs','मूल पाङ्ग्रा',0],['Satin silver','चाँदी रङ',700,0xc0c3c2,0x6e7781],['Graphite sport','गाढा खैरो',950,0x343e43,0x78919d],['Bronze machined','काँसे धातु',1200,0xa77b4e,0xebca99]]},
 kit:{en:'Exterior accessories',np:'बाहिरी सामान',items:[['Stock body','मूल ढाँचा',0],['Amber side markers','सुनौलो बत्ती',850,0xf6ac53],['Reflective safety bars','सुरक्षा धर्का',980,0xf8ddaa],['Touring side trim','पार्श्व सजावट',1150,0x8baab0]]},
 textile:{en:'Cabin textile & ornament',np:'क्याबिनको कपडा',items:[['Stock cabin','मूल क्याबिन',0],['Dhaka weave','ढाका बुट्टा',520,0x8d304a,0xecc46e],['Warm charcoal','गाढा खैरो',620,0x26333b,0x9ab0b2],['Indigo mountain','नीलो पहाड',750,0x293b75,0xdde4d9]]}
};
function styleEntry46(v){
 const src=v?.style46,equipped={},bought={};
 for(const [key,c] of Object.entries(styleCatalog46)){
  const a=Array.isArray(src?.bought?.[key])?src.bought[key]:[];
  bought[key]=[...new Set(a.filter(i=>Number.isInteger(i)&&i>0&&i<c.items.length))];
  const e=src?.equipped?.[key];equipped[key]=bought[key].includes(e)?e:0;
 }
 return {equipped,bought};
}
function buyStyle46(s,v,key,i){
 if(!v||!Object.hasOwn(styleCatalog46,key)||!Number.isInteger(i)||!styleCatalog46[key].items[i])return false;
 const row=styleEntry46(v),price=styleCatalog46[key].items[i][2];
 if(i&&!row.bought[key].includes(i)){
  if(!Number.isFinite(s.cash)||s.cash<price)return false;
  s.cash-=price;row.bought[key].push(i);
 }
 row.equipped[key]=i;v.style46=row;return true;
}
function equippedStyle46(v,key){return styleCatalog46[key].items[styleEntry46(v).equipped[key]]}
function palette46(v){const p=equippedStyle46(v,'paint');return p[2]?[p[3],p[4]]:null}
function workshopStyle46(){
 if(!canCustom38())return;
 remember32(workshopStyle46);
 grid(L('Premium vehicle styling','विशेष सवारी सजावट'),modelName(modelID())+' · '+money(state.cash)+'<br>'+L('Styles are unlocked per owned vehicle. Existing paint is restored by selecting Stock.','सजावट प्रत्येक आफ्नै सवारीका लागि हो। मूल विकल्पले पुरानो रङ फर्काउँछ।'),[
 ...Object.keys(styleCatalog46).map(k=>[L(styleCatalog46[k].en,styleCatalog46[k].np)+' · '+L(...equippedStyle46(owned(),k).slice(0,2)),"stylePicker46('"+k+"')"]),
 [L('Back','फर्कनुहोस्'),'return32()']]);
}
function stylePicker46(key){
 if(!canCustom38()||!Object.hasOwn(styleCatalog46,key))return;
 remember32(stylePicker46,[key]);
 const cat=styleCatalog46[key],r=styleEntry46(owned());
 grid(L(cat.en,cat.np),modelName(modelID())+' · '+money(state.cash),[
 ...cat.items.map(([en,np,price],i)=>[L(en,np)+' · '+(i===r.equipped[key]?L('Fitted','जडान'):!i||r.bought[key].includes(i)?L('Fit','जडान गर्नुहोस्'):money(price)),"fitStyle46('"+key+"',"+i+")"]),
 [L('View vehicle','सवारी हेर्नुहोस्'),'closePanel()'],[L('Back','फर्कनुहोस्'),'return32()']]);
}
function fitStyle46(key,i){
 if(!canCustom38())return;
 if(!buyStyle46(state,owned(),key,i))notice(L('Insufficient balance or invalid option','रकम पुगेन वा अमान्य विकल्प'));
 else{
  trim11();applyCustom38();save();
  $('wallet').textContent=money(state.cash);
 }
 stylePicker46(key);
}
// Exterior geometry is attached only to the player detail rig; no added
// traffic entities, collider extent, lighting or material per frame.
function buildFleet46(r,s){
 const family=family46Of(modelID()),v=owned(),style=styleEntry46(v).equipped;
 const {w,h,d,f,b,bus,truck,pick,van}=s,g=r.parts,ink=0x1c2629,silver=0xaeb6b6,accent=vehicleDynamics46(modelID()).accent;
 // Disciplined trim at low body levels; stays inside existing silhouette.
 if(family==='coach'||family==='citybus'){
  for(const a of [-1,1]){
   for(let j=0;j<3;j++){
    const z=(j-1)*d*.42;
    box(ink,a*(w+.021),h*.23,z,.035,.22,Math.min(1.12,d*.26));
    box(silver,a*(w+.047),h*.275,z,.045,.032,.19);
   }
   for(let j=0;j<3;j++)box(family==='citybus'?accent:0x8d9f9f,a*(w+.028),h*.33,d*.68+j*.118,.034,.031,.08);
  }
 }else if(family==='heavytruck'||family==='lighttruck'){
  for(const a of [-1,1]){
   const y=Math.max(.43,h*.20),z=f+(pick||van?2.27:1.80);
   box(ink,a*(w-.11),y,z,.21,.12,.54);
   for(let j=0;j<5;j++)box(silver,a*(w-.012),y+.068,z+(j-2)*.092,.032,.025,.065);
   box(accent,a*(w+.021),h*.36,f+.60,.025,.056,.22);
  }
 }else if(family==='taxi'){
  for(const a of [-1,1]){
   box(ink,a*(w+.018),h*.33,-d*.15,.022,.054,d*.70);
   for(let j=0;j<3;j++)box(accent,a*(w+.036),h*.405,d*.38+j*.105,.026,.052,.095);
  }
 }else{
  for(const a of [-1,1]){
   box(ink,a*(w+.012),h*.29,f+1.2,.03,.13,.48);
   for(let j=0;j<3;j++)box(silver,a*(w+.035),h*.31,f+1.03+j*.125,.021,.023,.081);
   box(accent,a*(w+.035),h*.41,d*.42,.019,.042,.31);
  }
 }
 if(style.kit){
  const color=styleCatalog46.kit.items[style.kit][3],length=truck||pick?Math.min(1.55,d*.8):Math.min(d*1.42,6.6),z=truck||pick?f+1.1:0;
  for(const a of [-1,1]){
   if(style.kit===1)for(let j=0;j<4;j++)box(color,a*(w+.054),h*.28,z+length*(j/3-.5),.034,.063,.15);
   if(style.kit===2)for(let j=0;j<6;j++)box(j%2?0xbc4138:color,a*(w+.056),h*.265,z+length*(j/5-.5),.028,.061,length/8);
   if(style.kit===3){box(color,a*(w+.032),h*.285,z,.052,.06,length);box(ink,a*(w+.035),h*.252,z,.056,.025,length*.94)}
  }
 }
 mesh16(g,'chrome12');
 if(style.rim){
  const [, , ,face,bolt]=styleCatalog46.rim.items[style.rim];
  for(const {wheel,a,R} of r.rollers){
   const rad=R*(truck||bus?.36:.43);
   part(cyl,face,a*(truck||bus?.225:.20),0,0,rad*2,.024,rad*2,pi/2);
   for(let i=0;i<6;i++){
    const ang=i*pi/3;
    part(cyl,bolt,a*(truck||bus?.24:.215),rad*.62*cos(ang),rad*.62*sin(ang),rad*.22,.02,rad*.22,pi/2);
   }
   part(cyl,bolt,a*(truck||bus?.248:.223),0,0,rad*.43,.038,rad*.43,pi/2);mesh16(wheel,'chrome12');
  }
 }
}
let cabBadge46=null,cabBadgeKey46='';
function layoutCab46(id,wide,top){
 const profile=vehicleDynamics46(id),style=equippedStyle46(owned(),'textile'),active=style[2]>0,theme=active?style[3]:0x1b2d35;
 if(!cabBadge46){
  const cv=document.createElement('canvas');cv.width=512;cv.height=96;
  const texture=new T.CanvasTexture(cv);texture.colorSpace=T.SRGBColorSpace;
  cabBadge46=plate21(panel21,new T.MeshBasicMaterial({map:texture,toneMapped:false}));
 }
 const k=[id,theme,active?style[4]:profile.accent,state.ne].join('/');
 if(k!==cabBadgeKey46){
  cabBadgeKey46=k;const tx=cabBadge46.material.map,c=tx.image.getContext('2d');
  const css=h=>'#'+h.toString(16).padStart(6,'0');
  c.fillStyle='#0b1117';c.fillRect(0,0,512,96);
  c.fillStyle=css(theme);c.fillRect(5,5,502,86);
  c.fillStyle=css(active?style[4]:profile.accent);
  if(active)for(let i=0;i<7;i++){
   let x=10+i*17;c.beginPath();c.moveTo(x,48);c.lineTo(x+8,30);c.lineTo(x+16,48);c.lineTo(x+8,66);c.closePath();c.fill();
  }
  c.fillRect(5,8,502,4);c.fillRect(5,84,502,4);
  c.font='bold 29px sans-serif';c.textAlign='center';c.textBaseline='middle';
  c.fillText(profile.badge,active?319:256,49,active?340:465);tx.needsUpdate=true;
 }
 // Low centre fascia, separate from mirrors, navigation, meter and windscreens.
 project21(cabBadge46,-wide*.06,Math.min(-.72,top-.53),wide*.32,.075,.925);
}

;
// economy46.js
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

;
// terminal46.js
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

;
// driverLife46.js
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

;
// seasons46.js
// Optional environment seasons inspired by Nepal's seasonal contrasts. Not live weather.
const seasons46=[
 {en:'Classic',ne:'सामान्य',weather:null,leaf:[1,1,1],field:[1,1,1]},
 {en:'Spring',ne:'वसन्त',weather:3,leaf:[1.05,1.15,.88],field:[1.03,1.13,.91]},
 {en:'Monsoon',ne:'मनसुन',weather:4,leaf:[.78,1.08,.83],field:[.82,1.08,.84]},
 {en:'Autumn',ne:'शरद',weather:0,leaf:[1.21,.91,.66],field:[1.18,.93,.72]},
 {en:'Winter',ne:'जाडो',weather:2,leaf:[.94,.86,.79],field:[1.05,.91,.86]}
]
function seasonIndex46(i){return Number.isInteger(i)&&i>=0&&i<seasons46.length?i:0}
function activeSeason46(){return lesson?0:seasonIndex46(state.season46)}
function seasonName46(){const a=seasons46[seasonIndex46(state.season46)];return L(a.en,a.ne)}
function seasonMenu46(){
 grid(L('Seasonal environments','ऋतु अनुसार दृश्य'),L('Season changes foliage, fields and the default weather. You can override precipitation separately. Select Classic for the original visuals.','ऋतुले रुख बिरुवा, खेत र मौसम बदल्छ। मौसम छुट्टै मिलाउन सकिन्छ।'),[
  ...seasons46.map((a,i)=>[L(a.en,a.ne)+(i===seasonIndex46(state.season46)?' ✓':''),'setSeason46('+i+')']),
  [L('Back','फर्कनुहोस्'),'conditions34()']])
}
function setSeason46(i){
 if(!Number.isInteger(i)||i!==seasonIndex46(i))return
 state.season46=i
 if(seasons46[i].weather!=null)state.weather=seasons46[i].weather
 save();seasonMenu46()
}
function winterFog46(i,h,weather){
 if(i!==4||weather!==2)return null
 const hour=((Number.isFinite(h)?h:12)%24+24)%24
 // Valley mist is heavier overnight/dawn and lifts during daylight.
 return .0045+.0095*(.5+.5*Math.cos((hour-6)*Math.PI/12))**2
}
const fieldTint46={value:new T.Vector3(1,1,1)}
let appliedSeason46=-1,appliedWoods46=-1
function seasonFrame46(){
 const i=activeSeason46()
 if(i!==appliedSeason46){
  fieldTint46.value.set(...seasons46[i].field)
  leaves18.color.setRGB(...seasons46[i].leaf)
  appliedSeason46=i
  appliedWoods46=-1
 }
 if(woods19.length!==appliedWoods46){
  for(const tree of woods19)tree.material.color.setRGB(...seasons46[i].leaf)
  appliedWoods46=woods19.length
 }
}

;
// visual46.js
// Adaptive visual budget only: changes shade/detail and decorative vegetation,
// never touch collision data, simulation tick frequency or traffic.
function cityDetail46(visible,house,shadow,tier){
 const a=[1,.89,.77][tier]??1,b=[1,.79,.59][tier]??1
 return {visible,house:Math.max(180,house*a),shadow:Math.max(88,shadow*b)}
}
function treeBudget46(base,tier){
 return Math.max(0,Math.floor(Math.max(0,base)*([1,.72,.45][tier]??1)))
}
function rainBudget46(base,tier){return Math.max(0,Math.round(base*([1,.74,.52][tier]??1)))}
// Give nearby cells (using actual tile extents) priority; forward-facing
// prefetch is a small tie-breaker, so rear/side safety cells cannot starve.
function streamWeight46(i,j,x,z,yaw=0,v=0){
 const dx=i*200+100-x,dz=j*200+100-z
 const a=Math.max(0,Math.abs(dx)-100),b=Math.max(0,Math.abs(dz)-100)
 const distance=Math.hypot(a,b)
 const direction=Math.sign(v)||1,fwd=-direction*(dx*Math.sin(yaw)+dz*Math.cos(yaw))
 return distance+Math.hypot(dx,dz)*.035-Math.max(-20,Math.min(20,fwd*.06))*Math.min(1,Math.abs(v)/4)
}
function prioritizeStream46(rows,x,z,yaw,v){
 for(const row of rows)row[2]=streamWeight46(row[0],row[1],x,z,yaw,v)
 rows.sort((a,b)=>b[2]-a[2]||b[1]-a[1]||b[0]-a[0])
}
// Steering-wheel drag presets. Preserve the original linear 42%-of-wheel
// response for old profiles and require re-grab after pointer release.
const wheelModes46=[['Balanced','सन्तुलित',.42,0],['Gentle','नरम',.61,.055],['Direct','सीधा',.30,.022]]
function wheelMode46(i){return Number.isInteger(i)&&i>=0&&i<wheelModes46.length?i:0}
function wheelDrag46(dx,width,i){
 const a=wheelModes46[wheelMode46(i)]
 if(!Number.isFinite(dx)||!Number.isFinite(width)||width<=0)return 0
 const d=Math.min(1,Math.abs(dx)/(width*a[2]))
 return Math.sign(dx)*Math.max(0,(d-a[3])/(1-a[3]))
}
function wheelResponse46(){const a=wheelModes46[wheelMode46(state.wheel46)];return L(a[0],a[1])}
function cycleWheel46(){state.wheel46=(wheelMode46(state.wheel46)+1)%wheelModes46.length;save();controlMenu31()}

// Game-time latitude-inspired solar arc (Kathmandu's representative 27.7°
// north). Seasons use representative declination, NOT a live ephemeris.
// X east, Y up, Z south on map compass; day age drives a stylized lunar cycle.
function sunVector48(hour,declination){
 const rad=Math.PI/180,lat=27.7*rad,dec=declination*rad;
 const h=(hour-12)*Math.PI/12;
 return [-Math.cos(dec)*Math.sin(h),
  Math.sin(lat)*Math.sin(dec)+Math.cos(lat)*Math.cos(dec)*Math.cos(h),
  Math.sin(lat)*Math.cos(dec)*Math.cos(h)-Math.cos(lat)*Math.sin(dec)];
}
function celestial48(hour=12,season=0,day=0){
 hour=Number.isFinite(hour)?((hour%24)+24)%24:12;
 const dec=[0,11,22,-10,-22][season]??0;
 const solar=sunVector48(hour,dec);
 // Keep directional lighting above ground while still fading by night factor.
 const phaseFrac=(((Number.isFinite(day)?day:0)%29.53)+29.53)%29.53/29.53;
 const moon=sunVector48(hour-phaseFrac*24,-dec*.45);
 return {sun:[solar[0],Math.max(.025,solar[1]),solar[2]],moon,
  altitude:Math.asin(Math.max(-1,Math.min(1,solar[1])))*180/Math.PI,
  phase:(1-Math.cos(phaseFrac*Math.PI*2))*.5,side:phaseFrac<.5?1:-1};
}
function sunShadow48(r,m){
 if(!r||mode==='menu')return;
 sun.position.copy(m.position).addScaledVector(skyPos19.value,90);
 sun.target.position.copy(m.position);sun.target.updateMatrixWorld();
}

;
// audio46.js
// Original recorded sound layers, not synthetic speech. See audio46/CREDITS.txt.
// Only two HTML media loops are active; the existing sound engine remains a fallback.
const engineIds46={ev:[8,13,23],taxi:[11,12]}
function recordedEngine46(id,kind){
 return engineIds46.ev.includes(id)?null:(id>=24||engineIds46.taxi.includes(id))?'taxi':kind===2?'truck':kind===1?'coach':'microbus'
}
function audioMix46({id,kind,speed,throttle,windowOpen,cabin,walking,engine,urban,weather,night,speech,engineLevel=70,streetLevel=45}){
 const clamp46=n=>Math.max(0,Math.min(1,n||0))
 const v=Math.max(0,Math.min(40,Math.abs(speed)||0)),ext=walking?1:cabin?(windowOpen?.83:.38):.72,duck=speech?.38:1
 const clip=recordedEngine46(id,kind),rate=Math.min(2.1,.76+v*.037+(throttle?.31:0))
 return {clip,rate,engine:engine&&!walking&&clip?clamp46(engineLevel/100)*ext*duck*(throttle?.52:.29)*.5:0,
  ambient:0,synth:clip?.31:1}
}
let loops46={},lastAudio46=-1
function setAudioLoop46(key,file,volume,rate=1){
 let s=loops46[key]
 if(!file||volume<=.002){
  if(s&&!s.clip.paused)s.clip.pause()
  return false
 }
 if(!s||s.file!==file){
  if(s){s.clip.pause();s.clip.removeAttribute('src');s.clip.load()}
  const clip=new Audio('audio46/'+file+'.wav');clip.loop=true;clip.preload='auto';clip.preservesPitch=false
  s=loops46[key]={clip,file,attempt:0,pending:false,failed:false};clip.onerror=()=>{s.failed=true}
 }
 const a=s.clip;if(s.failed)return false
 a.volume=Math.max(0,Math.min(1,volume));a.playbackRate=rate
 if(a.paused&&!s.pending&&performance.now()>s.attempt){s.attempt=performance.now()+1800;s.pending=true;a.play().catch(()=>{}).finally(()=>s.pending=false)}
 return !a.paused&&a.readyState>=2
}
function audioSilence46(force=false){for(const [key,s] of Object.entries(loops46)){if((force||key==='engine'||mode!=='drive'||!state.audio||document.hidden)&&!s.clip.paused)s.clip.pause()}if(force||mode!=='drive'||!state.audio||document.hidden)lastAudio46=-1;if(typeof silencePassing53==="function"&&(force||mode!=="drive"||!state.audio||document.hidden))silencePassing53()}
function audioFrame46(u,th){
 if(walking&&gain)gain.gain.value=0;
 if(mode!=='drive'||!state.audio||document.hidden){audioSilence46(true);return}
 if(state.recordedSound46===false){if(gain)gain.gain.value*=Math.max(0,Math.min(1,(state.engineLevel46??70)/70));audioSilence46(true);return}
 const current=performance.now()
 if(current-lastAudio46<85&&lastAudio46>=0){if(gain){gain.gain.value*=Math.max(0,Math.min(1,(state.engineLevel46??70)/70));if(loops46.engine&&!loops46.engine.clip.paused&&loops46.engine.clip.readyState>=2)gain.gain.value*=.31}return}
 lastAudio46=current
 const urban=isWorld(),hour=typeof scheduleHour39==='function'?scheduleHour39(tr):12
 const mix=audioMix46({id:modelID(),kind:state.k,speed:u,throttle:th,windowOpen:windowDown,cabin:cam===1,walking,engine:tr.engine,urban,weather:wet(),night:hour<6||hour>=20,speech:talking20(),engineLevel:state.engineLevel46??70,streetLevel:state.streetLevel46??45})
 if(typeof recordedRate53==='function'&&mix.clip&&tr.engine)mix.rate=recordedRate53(rpm10(),th,loops46.engine?.file===mix.clip?loops46.engine.clip.playbackRate:null,mix.rate);if(typeof passingTraffic53==='function')passingTraffic53();
 if(typeof soundTransmission56==='function')soundTransmission56(mix,tr,modelID(),state.k);
 if(gain)gain.gain.value*=Math.max(0,Math.min(1,(state.engineLevel46??70)/70));if(setAudioLoop46('engine',mix.clip,mix.engine,mix.rate)&&gain)gain.gain.value*=mix.synth
 setAudioLoop46('street',null,0)
}
function audioSettings46(){
 const row=(key,title,def)=>'<label>'+title+' <input type="range" min="0" max="100" step="5" value="'+(Number.isFinite(state[key])?Math.max(0,Math.min(100,state[key])):def)+'" onchange="setAudioLevel46(\''+key+'\',this.value)"></label>'
 grid(L('Soundscape','ध्वनि'),L('Quiet driving: street, traffic and weather background sound is off. Vehicle engine and effects are at half their previous mix; voices and radio are unchanged.','शान्त यात्रा: सडक, ट्राफिक र मौसमको पृष्ठभूमि ध्वनि बन्द। सवारी ध्वनि आधा।')+'<br>'+row('engineLevel46',L('Engine level','इन्जिन'),70),[
 [L('Recorded sound layers','रेकर्ड ध्वनि')+' · '+(state.recordedSound46===false?'OFF':'ON'),"state.recordedSound46=state.recordedSound46===false;audioSilence46();save();audioSettings46()"],
 [L('Audio recording credits','ध्वनि श्रेय'),'audioCredits46()'],[L('Back','पछाडि'),'voiceMenu20()']])
}
function setAudioLevel46(key,value){if(key!=='engineLevel46')return;state[key]=Math.max(0,Math.min(100,Number(value)||0));save()}
function audioCredits46(){
 grid(L('Recording credits','रेकर्डिङ श्रेय'),'Coach/truck: Work With Sounds, Technical Museum of Slovenia, Dušan Oblak (CC BY 4.0). Microbus: Jojhnjoy / Johannes Maximilian (CC BY-SA 4.0). Taxi: Netlore / James Lewis (CC BY-SA 3.0). Asan street: Timothée Flutre (CC BY-SA 4.0). Adapted clips trimmed, normalized, downmixed and faded. See audio46/CREDITS.txt for links, licenses and source details.',[[L('Back','पछाडि'),'audioSettings46()']])
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)audioSilence46(true)})
window.addEventListener('pagehide',()=>audioSilence46(true))

// Optional user-authorized recordings. IndexedDB keeps audio on this device;
// an imported partial set overrides only its own language and known cue names.
const uploaded46=new Map()
const voiceLangs46=['ne','hi','en','te']
function localVoiceKey46(lang,name){return voiceLangs46.includes(lang)&&neuralCues40.has(name)?lang+'/'+name:null}
function activeLocalVoice46(lang,name){return state.localHuman46?.[lang]===true?uploaded46.get(localVoiceKey46(lang,name))||null:null}
function countLocalVoice46(lang){return [...uploaded46.keys()].filter(n=>n.startsWith(lang+'/')).length}
function voiceDB46(){
 return new Promise((resolve,reject)=>{if(!globalThis.indexedDB)return reject(Error('Local storage unavailable'));const request=indexedDB.open('YatraRecordedDialogue46',1);request.onupgradeneeded=()=>request.result.createObjectStore('clips');request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error)})
}
async function readVoices46(){
 try{const db=await voiceDB46();await new Promise((resolve,reject)=>{const req=db.transaction('clips','readonly').objectStore('clips').openCursor();req.onerror=()=>reject(req.error);req.onsuccess=()=>{const c=req.result;if(!c){resolve();return}const [lang,name]=String(c.key).split('/');if(localVoiceKey46(lang,name)&&c.value instanceof Blob){if(uploaded46.has(c.key))URL.revokeObjectURL(uploaded46.get(c.key));uploaded46.set(c.key,URL.createObjectURL(c.value))}c.continue()}});db.close()}catch(e){/* built-in speech fallback stays available */}
}
function namedVoice46(file,lang){
 const name=file?.name?.match(/^([a-z0-9_]+)\.mp3$/i)?.[1]?.toLowerCase()
 return file.size>512&&file.size<=1500000&&localVoiceKey46(lang,name)?localVoiceKey46(lang,name):null
}
function decodeVoice46(blob){
 return new Promise(resolve=>{const url=URL.createObjectURL(blob),a=new Audio();let timer
 const done=ok=>{clearTimeout(timer);a.onloadedmetadata=a.onerror=null;a.removeAttribute('src');a.load();URL.revokeObjectURL(url);resolve(ok)}
 a.preload='metadata';a.onloadedmetadata=()=>done(a.duration>=.25&&a.duration<=30);a.onerror=()=>done(false);timer=setTimeout(()=>done(false),3000);a.src=url})
}
function localVoiceMenu46(){
 const lang=voiceLang36(),count=countLocalVoice46(lang),on=state.localHuman46?.[lang]===true
 grid(L('My recorded voice clips','मेरो रेकर्ड आवाज'),voiceLangLabel36()+' · '+count+'/132 · '+(on?'Enabled':'Disabled')+' · '+(state.recordedOnly48?.[lang]?'Recorded only · missing cues silent':'Mixed mode')+'<br>'+L('Import MP3 dialogue recorded with permission. This cannot establish whether a clip is human. Mixed mode uses synthesized fallback; recorded-only mode is silent for missing cues. Files remain on this device. Android accepts Yatra Recorded Voice JSON packs made from named MP3s (use voicepack46.py in source). Browser accepts named MP3 files, e.g. hello.mp3, left.mp3, board0.mp3.','अनुमति पाएका रेकर्डिङ MP3 फाइल छान्नुहोस्। नभएका क्लिपमा कृत्रिम आवाज बज्छ। फाइल यस उपकरणमा रहन्छ।'),[
 [L('Import authorized MP3 recordings','अनुमतिप्राप्त रेकर्ड आयात'),'localVoicePermission46()'],
 [L('Use imported clips','रेकर्ड चलाउने')+' · '+(on?'ON':'OFF'),"toggleLocalVoice46()"],
 ...(typeof recordedVoiceRows48==='function'?recordedVoiceRows48(lang):[]),
 [L('Back','पछाडि'),'voiceMenu20()']])
}
function toggleLocalVoice46(){quiet20();state.localHuman46??={};state.localHuman46[voiceLang36()]=state.localHuman46[voiceLang36()]!==true;save();localVoiceMenu46()}
function localVoicePermission46(){
 grid(L('Recording permission','रेकर्डिङ अनुमति'),L('Only choose files you recorded yourself or have permission to use. Confirm the speaker agreed to this use; no automatic human-voice verification is performed.','आफूले रेकर्ड गरेको वा प्रयोग अनुमति पाएको फाइल मात्र छान्नुहोस्।'),[
 [L('I have permission · choose files','मलाई अनुमति छ · फाइल छान्नुहोस्'),'pickLocalVoices46()'],[L('Cancel','रद्द'),'localVoiceMenu46()']])
}
function pickLocalVoices46(){
 if(window.YatraFiles){window.YatraFiles.read();return}
 const lang=voiceLang36(),f=document.createElement('input');f.type='file';f.accept='.mp3,audio/mpeg';f.multiple=true;f.onchange=async()=>{
  const files=[...f.files];if(!files.length)return
  if(files.length>132||files.reduce((n,x)=>n+x.size,0)>20000000){notice(L('Choose no more than 132 clips / 20 MB','१३२ क्लिप / २० एमबी सम्म'));return}
  quiet20();const ready=new Map(),seen=new Set()
  for(const file of files){const k=namedVoice46(file,lang);if(!k||seen.has(k))continue;seen.add(k);if(await decodeVoice46(file))ready.set(k,file.slice(0,file.size,'audio/mpeg'))}
  if(!ready.size){notice(L('No valid named MP3 clips found','मान्य MP3 भेटिएन'));return}
  try{const db=await voiceDB46();await new Promise((resolve,reject)=>{const tx=db.transaction('clips','readwrite');tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);for(const [k,v] of ready)tx.objectStore('clips').put(v,k)});db.close()
   await readVoices46();state.localHuman46??={};state.localHuman46[lang]=true;save();localVoiceMenu46();notice(ready.size+' '+L('recorded clips imported','रेकर्ड क्लिप आयात भयो'))
  }catch(e){notice(L('Could not save imported recordings on this device','यस उपकरणमा रेकर्ड बचत भएन'))}
 };f.click()
}
document.addEventListener('DOMContentLoaded',readVoices46)

// Android's unchanged native wrapper exposes a JSON picker, not an HTML file
// chooser. Decode only a strict recognized voice-pack schema after confirmation.
let pendingVoicePack46=null
const voicePackLimit46=1000000
function parseVoicePack46(raw){
 if(typeof raw!=='string'||raw.length>voicePackLimit46)return null
 let p;try{p=JSON.parse(raw)}catch{return null}
 if(!p||p.application!=='Yatra Recorded Voice'||p.schema!==1||!voiceLangs46.includes(p.language)||!p.clips||Array.isArray(p.clips)||typeof p.clips!=='object')return null
 const items=Object.entries(p.clips)
 if(items.length<1||items.length>132)return null
 const clips=new Map()
 for(const [name,data] of items){
  const key=localVoiceKey46(p.language,name)
  if(!key||typeof data!=='string'||data.length<684||data.length>voicePackLimit46||data.length%4!==0||!/^[A-Za-z0-9+/]+={0,2}$/.test(data))return null
  let binary
  try{binary=atob(data)}catch{return null}
  if(binary.length<=512||binary.length>750000)return null
  const a=Uint8Array.from(binary,c=>c.charCodeAt(0))
  // MPEG frame sync or ID3 header; media decoder additionally checks duration.
  if(!(a[0]===0x49&&a[1]===0x44&&a[2]===0x33)&&!(a[0]===0xff&&(a[1]&0xe0)===0xe0))return null
  clips.set(key,new Blob([a],{type:'audio/mpeg'}))
 }
 return {language:p.language,clips}
}
function receiveVoicePack46(raw){
 if(typeof raw!=='string'||!raw.includes('Yatra Recorded Voice'))return false
 let marker;try{if(raw.length<=1048576)marker=JSON.parse(raw)?.application}catch{}
 if(marker!=='Yatra Recorded Voice')return false
 pendingVoicePack46=parseVoicePack46(raw)
 if(!pendingVoicePack46){grid(L('Invalid recorded voice pack','अमान्य रेकर्ड आवाज प्याक'),L('The file must be a valid Yatra Recorded Voice JSON pack under 1 MB.','१ एमबी भन्दा सानो मान्य JSON प्याक चाहिन्छ।'),[[L('Back','पछाडि'),'voiceMenu20()']]);return true}
 grid(L('Import voice pack?','आवाज प्याक आयात गर्ने?'),pendingVoicePack46.language.toUpperCase()+' · '+pendingVoicePack46.clips.size+' '+L('clips. Confirm all speakers gave permission. Mixed mode uses built-in speech; recorded-only mode leaves missing cues silent; files stay on this device.','क्लिप। वक्ताबाट अनुमति लिनुहोस्।'),[
 [L('I have permission · import','मलाई अनुमति छ · आयात'),'confirmVoicePack46()'],
 [L('Cancel','रद्द'),'pendingVoicePack46=null;localVoiceMenu46()']])
 return true
}
async function confirmVoicePack46(){
 const pack=pendingVoicePack46;if(!pack)return
 pendingVoicePack46=null;quiet20()
 const ready=new Map()
 for(const [key,blob] of pack.clips)if(await decodeVoice46(blob))ready.set(key,blob)
 if(!ready.size){notice(L('No playable MP3 clips found','बज्ने MP3 भेटिएन'));localVoiceMenu46();return}
 try{
  const db=await voiceDB46()
  await new Promise((resolve,reject)=>{const tx=db.transaction('clips','readwrite');tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);for(const [k,v] of ready)tx.objectStore('clips').put(v,k)})
  db.close()
  await readVoices46();state.localHuman46??={};state.localHuman46[pack.language]=true;state.voiceLang36=pack.language;save();localVoiceMenu46()
  notice(ready.size+' / '+pack.clips.size+' '+L('recorded clips imported','रेकर्ड क्लिप आयात भयो'))
 }catch(e){notice(L('Could not save imported recordings on this device','यस उपकरणमा रेकर्ड बचत भएन'));localVoiceMenu46()}
}

;
// world48.js
// Yatra 4.1 road realism. All stations, restrictions and hazard times below
// are fictionalized gameplay. New regional routes are compressed, separate maps.
const regionalRoutes48=[
 {id:10,en:'Birgunj · via Hetauda',ne:'हेटौंडा हुँदै वीरगञ्ज',route:[[36,'Kathmandu','काठमाडौं'],[3650,'Naubise','नौबिसे'],[8300,'Malekhu','मलेखु'],[15000,'Mugling','मुग्लिन'],[22400,'Narayanghat','नारायणगढ'],[35000,'Ratnanagar','रत्ननगर'],[45000,'Manahari','मनहरी'],[54000,'Hetauda','हेटौंडा'],[58800,'Pathlaiya','पथलैया'],[60800,'Jitpur','जीतपुर'],[64000,'Birgunj','वीरगञ्ज']],stations:[22800,28400,36500,47000,55600,59600,63000],plain:22100,bridges:[[19100,19300],[26200,26400],[42800,42980],[57000,57140]]},
 {id:11,en:'Janakpur · via Bardibas',ne:'बर्दिबास हुँदै जनकपुर',route:[[36,'Kathmandu','काठमाडौं'],[6000,'Dhulikhel','धुलिखेल'],[10800,'Bhakundebesi','भकुण्डेबेँसी'],[16500,'Nepalthok','नेपालथोक'],[24400,'Khurkot','खुर्कोट'],[30400,'Sindhuligadhi','सिन्धुलीगढी'],[36300,'Sindhuli Bazaar','सिन्धुली बजार'],[44000,'Bardibas','बर्दिबास'],[49000,'Dhalkebar','ढल्केबर'],[53000,'Janakpur','जनकपुर']],stations:[6600,13200,18400,25600,34200,39900,45800,51000],landscape:'bp',bridges:[[11600,11760],[20300,20480],[24200,24360],[39000,39120],[47600,47740]]}
];
for(const r of regionalRoutes48){newCorridors39.push(r);corridors[r.id]=r.route}
const hazardKinds48=['breakdown','construction','diversion','festival','landslide','flood','maintenance','rail'];
function hazardPool48(id,s){
 if(id===3)return ['breakdown','construction','festival','maintenance','diversion'];
 const flat=id===10&&s>22100||id===11&&s>36600||id===5&&s>22100||id===7&&s>22100||id===8&&s>36500;
 return flat?['breakdown','maintenance','festival','flood','rail','construction','diversion']:['breakdown','construction','diversion','landslide','maintenance','festival'];
}
function hazardClosed48(kind){return ['festival','landslide','flood','rail'].includes(kind)}
function hazardWait48(kind){const local=typeof festivalWait50==='function'&&typeof tr!=='undefined'&&tr&&typeof scheduleHour39==='function'&&typeof activeSeason46==='function'&&activeSeason46()!==0?festivalWait50(kind,activeSeason46(),scheduleHour39(tr)):null;if(local!=null)return local;return ({festival:14,landslide:22,flood:20,rail:9,maintenance:13})[kind]||10}
function hazardPeriod48(kind){return ({festival:162,landslide:198,flood:181,rail:102,maintenance:181})[kind]||0}
function hazardText48(kind){
 const m={festival:['Festival procession ahead · Wait behind the closure','जात्रा अगाडि · बन्द स्थानमा पर्खनुहोस्'],landslide:['Landslide clearance ahead · Wait for marshals','पहिरो हटाउने काम · सहायकलाई पर्खनुहोस्'],flood:['Flooded section ahead · Wait for safety clearance','डुबान क्षेत्र · सुरक्षित भएपछि मात्र जानुहोस्'],rail:['Rail crossing · Wait until gate opens','रेल फाटक खुल्दासम्म पर्खनुहोस्'],maintenance:['Road maintenance · Pass slowly or wait','सडक मर्मत · बिस्तारै जानुहोस् वा पर्खनुहोस्']};
 return m[kind]||null
}
function hazardLabel48(kind){return ({festival:['PROCESSION','जात्रा'],landslide:['LANDSLIDE','पहिरो'],flood:['FLOOD','डुबान'],rail:['RAIL CROSSING','रेल फाटक'],maintenance:['MAINTENANCE','मर्मत']})[kind]||null}
// Traffic at mapped local links varies by road class and simulated travel time.
// A single calculation serves all vehicles; queue/collision rules still win.
function trafficSpeed48(e,clock,hour){
 if(!e||!Number.isFinite(e.l)||e.l<=0)return 1;
 const rural=e.ridge||e.mud,minor=e.narrow||e.rank===0,
   business=hour>=8&&hour<11||hour>=16&&hour<19;
 const local=typeof streetSpeed50==='function'?streetSpeed50(e,hour):1;
 if(rural)return (business?.86:.94)*local;
 if(minor)return (business?.75:.87)*local;
 if(e.rank>=3)return (business?.92:1)*local;
 return (business?.9:1)*local
}
function yieldFactor48(a,e,dt){
 // The current road class sets desired headway, not a new collision rule.
 const base=e.narrow||e.ridge?.85:e.rank===0?.88:1;
 return a?.yield11?base*.76:base
}
// Road alternatives choose a lower narrow/local-road penalty or favor arterials.
// This always leaves every connected edge eligible (apart from real closures).
function routeStyle48(r){return r?.wideRoute48===true?1:0}
function pathCost48(edge,style){
 if(style!==1)return 1;
 if(edge.narrow||edge.rank===0)return 2.4;
 if(edge.rank===1)return 1.7;
 if(edge.rank===2)return 1.16;
 return 1
}
function toggleRoute48(){
 if(!state.trip||!state.trip.network)return;
 state.trip.wideRoute48=!routeStyle48(state.trip);
 save();
 if(typeof atlas8!=='undefined'&&atlas8&&atlas19?.redraw)atlas19.redraw();
 else if(worldEligible46(state.trip))openWorldMenu46()
}
function routeLabel48(r){return routeStyle48(r)?L('GPS · Main roads preferred','जीपीएस · मुख्य सडक प्राथमिकता'):L('GPS · Standard route','जीपीएस · सामान्य मार्ग')}
// Pothole / drainage decoration is a small fixed mesh on mapped verges.
// It is cosmetic, not a second collision surface.
function roadsideDetail48(c,e){
 if(e.bridge||e.deck29||e.narrow||e.l<66||e.i%5!==0||!Number.isFinite(e.w))return false;
 const side=e.i%2?1:-1,t=e.l*.56,[x,,z]=lineSide28(e,t,side*(e.w+4.1),0);
 if(!streetClear45(c,x,z,1.6))return false;
 const y=ground8(x,z),a=e.angle,C=Math.cos(a),S=Math.sin(a),P=(u,h,v)=>[x+u*C+v*S,y+h,z-u*S+v*C];
 // Roadside stone masonry, drainage grates and a small Nepali bus-stop bench.
 box(0x746d62,...P(0,.13,0),.85,.26,2.45,0,a);
 for(let i=-4;i<=4;i++)box(0x3a4340,...P(0,.277,i*.25),.73,.045,.13,0,a);
 if(!state.eco){box(0x866a43,...P(side*.8,.55,0),.52,.13,1.83,0,a);for(const v of [-.73,.73])box(0x59544b,...P(side*.8,.27,v),.16,.53,.14,0,a);const [u,,v]=P(side*.8,0,0);streetSolid45(c,u,v,a,.26,.92,'bench48');}
 streetSolid45(c,x,z,a,.43,1.23,'drain48');
 // Bilingual locality-style sign attached to existing bench footprint, no independent collider.
 if(!state.eco&&typeof tag28==='function'&&c.g){
  tag28(c.g,'पैदलमार्ग · FOOTPATH',1.5,.25,...P(side*.80,.94,0),'#35514d',a-side*Math.PI/2);
 }
 return true;
}

;
// drivetrain48.js
// Optional advanced drivetrain, bounded simulations rather than a vehicle engineering model.
// Existing engine/tyre/brake systems remain authoritative; all tuning is relative.
const d48clip=(v,a,b)=>Math.max(a,Math.min(b,v))
const d48num=(v,d=0)=>Number.isFinite(v)?v:d
const d48approach=(a,b,dt,rate)=>a+(b-a)*(1-Math.exp(-d48clip(dt,0,.2)*rate))
const d48active=()=>!lesson&&!state.assist33&&state.drive48!==false
function tune48(id){
 const entry=state.tune48?.[id]
 return {pressure:Array.from({length:4},(_,i)=>d48clip(d48num(entry?.pressure?.[i],100),65,120)),
 spring:d48clip(Math.round(d48num(entry?.spring,1)),0,2),height:d48clip(Math.round(d48num(entry?.height,1)),0,2),clutch:d48clip(Math.round(d48num(entry?.clutch,1)),0,2)}
}
function patchGrip48(pressure,patch,weight){
 // At each wheel pressure and a transient road depression reduce the contact
 // patch's grip. The wheel must share the axle's weight with its partner.
 return d48clip((1-Math.abs(pressure-100)*.0065)*(1-Math.min(.40,Math.abs(patch)*2.6))*d48clip(weight,0,1),.025,.98)
}
function axleGrip48(tuning,patches,front,side,heavy,locked){
 front=d48clip(front,.25,.75)
 side=d48clip(side,-.14,.14)
 const weights=[front*(.5-side),front*(.5+side),(1-front)*(.5-side),(1-front)*(.5+side)]
 const capacity=weights.map((weight,i)=>patchGrip48(tuning.pressure[i],d48num(patches?.[i]),weight))
 const neutral=weights.reduce((a,b)=>a+b,0)
 const brake=d48clip(capacity.reduce((a,b)=>a+b,0)/neutral,.57,1)
 const n=heavy?2:0
 const axle=weights[n]+weights[n+1]
 // Open differential is constrained by the weaker wheel. Locked low-speed
 // differential can use the stronger side too; never creates extra grip.
 const drive=(locked?capacity[n]+capacity[n+1]:2*Math.min(capacity[n],capacity[n+1]))/axle
 return {drive:d48clip(drive,.43,1),brake,patches:capacity.map((v,i)=>d48clip(v/weights[i],0,1))}
}
function rpmModel48({ev,heavy,speed,top,gear,reverse,manual,clutch,throttle}){
 if(ev)return speed<.03?0:d48clip(speed/top*8500,0,8500)
 const idle=heavy?670:820,limit=heavy?2700:5200
 const ratios=[0,.24,.40,.57,.73,.88,1]
 const selected=d48clip(Math.round(gear),0,6)
 const cap=reverse?(heavy?3.45:4.65):Math.max(1,top*ratios[selected])
 const free=idle+throttle*(limit-idle)*.73
 const road=idle+d48clip(speed/cap,0,1.15)*(limit-idle)*.87
 const linked=!reverse&&!selected?0:manual?d48clip(clutch,0,1):1
 return d48clip(free*(1-linked)+road*linked,idle*.65,limit*1.05)
}
function powerCurve48(rpm,heavy,ev){
 if(ev)return d48clip(1.06-rpm/8500*.27,.80,1.06)
 // broad diesel torque plateau vs higher-rev petrol torque curve
 const centre=heavy?1450:3250,spread=heavy?1520:3900
 return d48clip(1.035-.30*((rpm-centre)/spread)**2,.79,1.035)
}
function drivetrainTelemetry48(r,q,grade,spd,th,dt){
 const id=modelID(),heavy=heavy17(),ev=electric42(id),tuning=tune48(id)
 const side=d48clip(d48num(r.side33)*.012, -.10,.10)
 const axle=axleGrip48(tuning,r.patch48,d48num(r.front13,.52),side,heavy,!!(r.lock11&&spd<6&&(r.loose11||(r.patch48&&Math.max(...r.patch48)-Math.min(...r.patch48)>.04))))
 // Smooth contact transitions so the steering and throttle don't abruptly jerk.
 r.traction48=d48approach(d48num(r.traction48,1),axle.drive,dt,8)
 r.brakeGrip48=d48approach(d48num(r.brakeGrip48,1),axle.brake,dt,8)
 r.wheelGrip48=axle.patches
 const revving=(keys.gas||padGas||cruise)&&r.engine&&!keys.brake&&!padBrake
 const input=revving?d48clip(cruise?1:padGas?padLevel9[0]:pedals9.gas,0,1):0
 let gear=state.gears?r.gear:d48num(r.autoGear48,1)
 if(!state.gears&&!r.rev){
  // Hysteresis and short shift delay avoid gear hunting at the threshold.
  gear=d48clip(Math.round(gear),1,6)
  r.shift48=Math.max(0,d48num(r.shift48)-dt)
  const cap=q.top*[0,.24,.40,.57,.73,.88,1][gear]
  const lower=q.top*[0,.24,.40,.57,.73,.88,1][Math.max(1,gear-1)]
  if(!r.shift48){
   if(gear<6&&spd>cap*(input>.65?.94:.81)){gear++;r.shift48=.26}
   else if(gear>1&&spd<lower*(input>.75?.78:.58)){gear--;r.shift48=.26}
  }
  r.autoGear48=gear
 }
 const rpm=r.engine?rpmModel48({ev,heavy,speed:spd,top:q.top,gear,reverse:r.rev,manual:state.gears===2,clutch:keys.clutch?0:d48num(r.bite13,1),throttle:input}):0
 r.rpm48=d48approach(d48num(r.rpm48,rpm),rpm,dt,5.5)
 r.engineLoad48=(th?input:input*.23)*d48clip(.68+.64*load26(r)+Math.max(0,grade)*2,.45,1.25)
 return {heavy,ev,tuning,rpm:r.rpm48,gear,input}
}
function faultModel48(b,dt){
 const d=d48clip(dt,0,.2),engine=!!b.engine
 const battery=d48clip(d48num(b.battery,100)+d*(engine?.35:-(.022+(b.lights?.15:0)+(b.wipers?.045:0))),0,100)
 const thermal=d48clip(d48num(b.thermal)+d*(engine&&b.temp>103?(b.temp-102)/14:-.19),0,200)
 const punctureRisk=d48clip(d48num(b.punctureRisk)+d*(b.speed>9&&b.tyre<38&&b.patch>.04?(b.speed/12)*(b.patch/.06)*.9*(1+(38-b.tyre)/28):-.015),0,12)
 return {battery,thermal,punctureRisk,puncture:punctureRisk>=10,hot:thermal>18}
}
function faultTick48(r,t,spd,dt){
 const patch=Array.isArray(r.patch48)?Math.max(0,...r.patch48.slice(0,4).map(x=>Math.abs(d48num(x)))):0
 const ev=t.ev,lights=typeof beams==='number'?beams!==2:(state.time===2)
 const fault=faultModel48({battery:r.battery48,thermal:r.thermal48,punctureRisk:r.puncture48,engine:r.engine,
  lights:!ev&&lights,wipers:typeof wipe==='number'&&wipe>0,tyre:r.tyre,temp:r.temp,speed:spd,patch},dt)
 r.battery48=fault.battery;r.thermal48=fault.thermal;r.puncture48=fault.punctureRisk
 if(!r.engine&&fault.battery<12&&!r.batteryWarn48&&!ev){
  notice(L('Starter battery low · use roadside support','ब्याट्री कमजोर · सडक सहायता'));r.batteryWarn48=true
 }else if(fault.battery>20)r.batteryWarn48=false
 if(fault.puncture&&!r.flat){
  r.flat=true;r.puncture48=0;cruise=false
  notice(L('Pothole puncture · stop safely to fit spare','टायर पन्चर · सुरक्षित रोकेर फेर्नुहोस्'))
 }
 if(fault.hot&&r.temp>109&&r.engine&&!r.hotWarn48&&!ev){
  r.hotWarn48=true;notice(L('Sustained engine heat · reduce load and throttle','इन्जिन तात्यो · भार र गति घटाउनुहोस्'))
 }else if(r.temp<95){r.hotWarn48=false}
}
function driveTick48(r,q,grade,spd,th,accel,dt){
 if(!d48active()){r.traction48=r.brakeGrip48=1;return accel}
 const t=drivetrainTelemetry48(r,q,grade,spd,th,dt)
 // A clutch dump can stall a manual combustion engine; automatic, sequential,
 // neutral, engine-off and electric vehicles are expressly excluded.
 if(state.gears===2&&r.engine&&!t.ev&&r.gear>0&&!r.rev){
  if(keys.clutch)r.clutchArmed48=true
  if(r.clutchArmed48&&!keys.clutch&&spd<.12&&r.bite13>.82&&t.input<.16&&(keys.brake||padBrake||r.hand))r.stall48=d48num(r.stall48)+dt
  else r.stall48=0
  if(r.stall48>.62){r.engine=false;cruise=false;r.stall48=0;r.clutchArmed48=false;notice(L('Clutch stall · hold clutch and restart','क्लचले इन्जिन बन्द · क्लच थिचेर सुरु गर्नुहोस्'));return 0}
  if(spd>.9||t.input>.22)r.clutchArmed48=false
 }else{r.clutchArmed48=false;r.stall48=0}
 if(typeof thermalLoad50==="function")thermalLoad50(r,t,grade,spd,dt)
 faultTick48(r,t,spd,dt)
 const wheelspin=th&&r.loose11&&t.input>.5&&r.traction48<.88
 r.spin48=wheelspin&&state.tcs48===false
 r.tcsActive48=wheelspin&&state.tcs48!==false
 // TCS prevents wasting torque on spin; no extra peak grip than the contact
 // constraints. Automatic mode retains a near-stock standstill response.
 const traction=r.spin48?.82:r.tcsActive48?.98:1
 const engineCurve=powerCurve48(t.rpm,t.heavy,t.ev)
 const overheat=d48clip(1-Math.max(0,d48num(r.thermal48)-18)*.002,.84,1)
 const launch=spd<1.5&&!state.gears?Math.max(.98,engineCurve):engineCurve
 const shift=!state.gears&&r.shift48>0?.86:1
 return Math.max(0,accel*traction*launch*overheat*shift)
}
function driveCoast48(r,value,spd){
 if(!d48active()||!r.engine||keys.clutch||r.rev||!r.gear&&state.gears||spd<2)return value
 const t=heavy17(),ev=electric42(modelID()),rpm=d48num(r.rpm48)
 const fraction=d48clip(rpm/(ev?8500:t?2700:5200),0,1)
 // Engine braking is stronger at high RPM/low gear. EV uses existing
 // regeneration accounting; no additional energy is created.
 return value*(1+(retarder?.14:.10)*fraction)
}
function engineRev48(r){
 return d48active()&&Number.isFinite(r.rpm48)&&r.rpm48>=0?r.rpm48:null
}
function revLimit48(){return !d48active()?3000:electric42(modelID())?9000:heavy17()?3000:5500}
function steerWind48(r,input,spd){
 if(!d48active()||!heavy17()||spd<5)return input
 const exposed=(r.loaded?.91:1)*d48clip((spd-5)/18,0,1)
 const windy=state.weather===4?1:state.weather===3?.55:.17
 const gust=Math.sin(r.clock*.39+r.s*.009)+.35*Math.sin(r.clock*.91+r.x*.034)
 return d48clip(input+gust*.031*windy*exposed,-1,1)
}
function starterOK48(r){
 if(!d48active()||electric42(modelID()))return true
 if(d48num(r.battery48,100)<8){
  notice(L('Starter battery empty · roadside jump start','ब्याट्री सकियो · जम्प स्टार्ट'));return false
 }
 r.battery48=Math.max(0,d48num(r.battery48,100)-1.15)
 return true
}
function reservoir48(r,dt,p){
 // Model front/rear independent reservoirs. Existing single air gauge is the
 // arithmetic mean, and external service/refill remains recognized.
 const air=d48clip(d48num(r.air,100),0,100),old=d48clip(d48num(r.line17),0,1)
 const snapshot=d48num(r.lastAir48,air)
 let f=d48num(r.airFront48,air),b=d48num(r.airRear48,air)
 if(Math.abs(air-snapshot)>.75)f=b=air
 const line=d48approach(old,p,dt,p>old?10.5:16)
 const cost=Math.max(0,line-old)*15.4
 const fill=dt*((r.engine?6.1:0)-p*5.8)
 const leak=dt*Math.max(0,d48num(r.damage)-55)*.014
 f=d48clip(f-cost*.91+fill-leak*.8,0,100)
 b=d48clip(b-cost*1.09+fill*(r.engine?1.005:1)-leak*1.2,0,100)
 r.airFront48=f;r.airRear48=b;r.line17=line
 r.air=r.lastAir48=(f+b)/2
}
function serviceBrakeGrip48(r){
 return !d48active()?1:d48clip(d48num(r.brakeGrip48,1),.57,1)
}
function driveSetup48(){
 const r=tr,id=modelID(),t=tune48(id)
 const labels=['Front left','Front right','Rear left','Rear right']
 const rows=[
  ['Advanced driving · '+(state.drive48===false?'OFF':'ON'),'state.drive48=state.drive48===false;save();driveSetup48()'],
  ['Traction control · '+(state.tcs48===false?'OFF':'ON'),'state.tcs48=state.tcs48===false;save();driveSetup48()'],
  ['Suspension · '+['Soft','Standard','Firm'][t.spring],'driveTune48(-1,1)'],
  ['Clutch release · '+['Gentle hill start','Normal','Quick'][t.clutch],'driveTune48(-3,1)'],
  ...(heavy17()?[['Air ride · '+['Low','Normal','Raised'][t.height],'driveTune48(-4,1)']]:[]),
  ...labels.map((label,i)=>[label+' tyre · '+Math.round(t.pressure[i])+'% of recommendation','driveTune48('+i+',10)']),
  ['Reset tyres and suspension','driveTune48(-2,0)']
 ]
 if(r&&mode!=='menu'){
  rows.push(['Differential lock · '+(r.lock11?'ON':'OFF'),'driveDiff48()'])
  if(!r.engine&&d48num(r.battery48,100)<20&&!electric42(id))rows.push(['Roadside jump start · '+(atPump()?'Free at service bay':'NPR 150'),'jumpStart48()'])
 }
 rows.push(['Back','console22()'])
 let details='Tyre pressure is % of recommended pressure, not PSI. Four contact patches and spring presets change simulated grip and ride; adjust only while stopped.'
 if(r&&mode!=='menu')details+='<br>'+driveStatus48(r)
 grid('Drivetrain settings',details,rows)
}
function driveTune48(i,amount){
 if(mode!=='menu'&&(!tr||Math.abs(tr.v)>.2))return notice('Stop before tuning')
 const id=modelID(),t=tune48(id)
 if(i===-2){t.pressure=[100,100,100,100];t.spring=1;t.height=1;t.clutch=1}
 else if(i===-1)t.spring=(t.spring+amount)%3
 else if(i===-3)t.clutch=(t.clutch+amount)%3
 else if(i===-4)t.height=(t.height+amount)%3
 else if(i>=0&&i<4)t.pressure[i]=t.pressure[i]>=120?70:Math.min(120,t.pressure[i]+amount)
 if(!state.tune48||typeof state.tune48!=='object'||Array.isArray(state.tune48))state.tune48={};state.tune48[id]=t;save();driveSetup48()
}
function driveDiff48(){
 if(!tr||Math.abs(tr.v)>.2)return notice('Stop before changing differential lock')
 tr.lock11=!tr.lock11;save();driveSetup48()
}
function jumpStart48(){
 if(!tr||lesson||Math.abs(tr.v)>.2||!tr.hand||tr.engine||d48num(tr.battery48,100)>=20)return notice('Stop and apply the parking brake first')
 const cost=atPump()?0:150
 if(state.cash<cost)return notice('Not enough cash for roadside jump start. Recovery or ending shift remains available.')
 state.cash-=cost;tr.battery48=24;tr.batteryWarn48=false;save();driveSetup48()
}
function driveStatus48(r){
 const rpm=Math.round(d48num(r.rpm48)),press=Math.round(d48num(r.battery48,100))
 const summary='RPM '+rpm+' · Battery '+press+'%'+(r.tcsActive48?' · TCS':r.spin48?' · Wheel slip':'')
 const wheels=Array.isArray(r.wheelGrip48)?r.wheelGrip48.map(v=>Math.round(v*100)+'%').join(' / '):'–'
 return summary+'<br>Tyre grip FL / FR / RL / RR: '+wheels+(heavy17()?'<br>Air front / rear: '+Math.round(d48num(r.airFront48,r.air))+' / '+Math.round(d48num(r.airRear48,r.air))+'%':'')+(typeof driveDetail50==='function'?driveDetail50(r):'')
}
function driveHUD48(r){
 if(!r||!d48active()||mode!=='drive'||walking||photo)return
 const dest=$('grip33')
 if(!dest||dest.hidden)return
 if(r.tcsActive48)dest.textContent+=' · TCS'
 else if(r.spin48)dest.textContent+=' · SLIP'
 if(r.hydro50>.28)dest.textContent+=' · WATER'
 if(state.gears===2&&r.clutchSlip50>.15)dest.textContent+=' · BITE '+Math.round(r.bite13*100)+'%'
}

;
// career48.js
// Expansion contracts, fleet management and game-only finance. All values and
// services are fictional. No checks against real authorities or banking systems.
const n48c=(x,d=0)=>Number.isFinite(x)?x:d;
const cap48c=(x,a,b)=>Math.max(a,Math.min(b,n48c(x,a)));
const tasks48=[
 {name:['School contract','विद्यालय सम्झौता'],kind:'school',type:0,models:[0,9,14,15,21,23],a:121,b:108,load:.92,pay:1.12},
 {name:['Airport shuttle','विमानस्थल शटल'],kind:'airport',type:0,models:[0,1,7,8,14,15,18,23],a:15,b:7,load:.85,pay:1.18},
 {name:['Hotel transfer','होटल शटल'],kind:'hotel',type:0,models:[0,1,7,14,15,18,23],a:15,b:38,load:.64,pay:1.25},
 {name:['Limited-stop express','द्रुत सेवा'],kind:'express',type:0,models:[0,1,7,8,14,15,18,23],a:7,b:155,load:.95,pay:1.2},
 {name:['Refrigerated produce','चिस्यान फलफूल'],kind:'cold',type:2,a:0,b:121,load:.65,pay:1.26},
 {name:['Fragile parcels','नाजुक सामान'],kind:'fragile',type:2,a:38,b:155,load:.45,pay:1.24},
 {name:['Timed freight','समयबद्ध माल'],kind:'freight',type:2,a:7,b:161,load:.87,pay:1.18},
 {name:['Class road assessment','श्रेणी परीक्षा'],kind:'exam',type:-1,a:7,b:27,load:.46,pay:1}
];
function specialAvailable48(id,k,j){
 const t=tasks48[j];return !!t&&(t.kind==='exam'||t.type===2?k===2||t.kind==='exam'&&!taxi22(id)&&!reserved24(id):t.models.includes(id));
}
function specialQuote48(j){
 const id=modelID(),k=state.k,t=tasks48[j];if(!specialAvailable48(id,k,j))return null;
 const a=first27+t.a,b=first27+t.b;
 if(!lots[a]||!lots[b])return null;
 const c=quote9(a,b),travel=Math.round(c.distance/5+65);
 // Quote travels with the trip; market changes cannot alter a signed contract.
 c.order=[a,b];c.service24=true;c.special48=j;
 c.gross=Math.round(c.gross*t.pay);
 c.count=k===2?0:Math.max(1,Math.min(car().load,Math.round(car().load*t.load*demandScale39())));
 c.payload48=k===2?t.load:0;c.deadline48=travel;c.deadline11=undefined;
 return c;
}
function specialBoard48(){
 if(state.trip)return work35();
 grid(L('Specialist contracts','विशेष सम्झौता'),modelName(modelID())+' · '+L('Game-simulated service and timed deliveries.','खेलका विशेष सेवा र समयबद्ध यात्रा।'),[
 ...tasks48.flatMap((t,j)=>{const c=specialQuote48(j);return c?[[L(...t.name)+' · '+money(c.gross),'specialOffer48('+j+')']]:[]}),
 [L('Class licence records','श्रेणी अनुमति'),'assessment48()'],[L('Back','फर्कनुहोस्'),'work35()']]);
}
function specialOffer48(j){
 const c=specialQuote48(j),t=tasks48[j];if(!c||state.trip)return specialBoard48();
 grid(L(...t.name),line(L('Pickup','सुरु'),stopName(c.origin))+line(L('Destination','गन्तव्य'),stopName(c.goal))+
 line(L('Base gross','कुल आय'),money(c.gross))+line(L('Delivery target','समय लक्ष्य'),Math.round(c.deadline48/60)+' min')+
 (state.k===2?line(L('Cargo capacity used','माल भार'),Math.round(c.payload48*100)+'%')+'<p>'+L('Smooth driving and keeping the cold chain healthy improve the cargo payout.','सहज ड्राइभिङले सामानको भुक्तानी बढाउँछ।')+'</p>':line(L('Booked passengers','बुक यात्रु'),c.count))+
 (t.kind==='exam'?'<p>'+L('Assessment passes with no fines, damage at most 5%, service at least 80 and on-time arrival. No real licence issued.','खेल परीक्षा: जरिवाना शून्य, क्षति ५% सम्म, सेवा ८० र समयमै।')+'</p>':''),
 [[L('Accept shift','काम लिनुहोस्'),'specialAccept48('+j+')'],[L('Back','फर्कनुहोस्'),'specialBoard48()']]);
}
function specialAccept48(j){
 if(state.trip||mode!=='menu'||!canDrive41())return;
 const c=specialQuote48(j);if(c)accept9(c.origin,c.goal,c);
}
function payloadMass48(r,base){
 if(!r?.loaded)return base;
 if(Number.isFinite(r.contract?.payload48)&&r.contract.payload48>0)return base*cap48c(r.contract.payload48,.15,1);
 // Per-rider luggage isn't a separate fare: it adds actual simulated kg.
 const luggage=Array.isArray(r.seats15)?r.seats15.reduce((a,p)=>a+cap48c(p.bag48,0,25),0):0;
 return Math.max(0,n48c(base)+luggage);
}
function riderProfile48(seed){
 const i=Math.abs(Math.floor(n48c(seed)))%5;
 return {mood48:i,bag48:[3,18,5,12,0][i],limit48:[3.8,3.4,2.7,3.1,4.4][i]};
}
function beginCargo48(r){
 if(!r?.contract||!freight9())return;
 const t=tasks48[r.contract.special48];if(!t||r.cargo48)return;
 r.cargo48={quality:100,temp:4,chiller:t.kind==='cold',lastDamage:n48c(r.damage),elapsed:0};
}
function cargoTick48(r,dt){
 if(!r?.loaded||!r.cargo48||!Number.isFinite(dt)||dt<=0)return;
 const c=r.cargo48,t=tasks48[r.contract?.special48];if(!t)return;
 const sec=Math.min(.25,dt),speed=Math.abs(n48c(r.v));c.elapsed=n48c(c.elapsed)+sec;
 const hit=Math.max(0,n48c(r.damage)-n48c(c.lastDamage));c.lastDamage=n48c(r.damage);
 const force=Math.max(Math.max(0,-n48c(r.acc13)),Math.abs(n48c(r.yawRate)*speed));
 let loss=hit*(t.kind==='fragile'?2:1)+sec*Math.max(0,force-3)*(t.kind==='fragile'?.7:.15);
 if(t.kind==='cold'){
  const cooling=c.chiller&&r.engine&&r.fuel>0,goal=cooling?4:22;
  c.temp=cap48c(n48c(c.temp,4)+(goal-n48c(c.temp,4))*sec*.015,0,35);
  loss+=Math.max(0,c.temp-8)*sec*.03;
 }
 c.quality=cap48c(n48c(c.quality,100)-loss,0,100);
}
function careerTick48(s,r,dt){
 if(!r||lesson||r.free)return;
 cargoTick48(r,dt);
}
function careerHUD48(r){
 if(!r||lesson||r.free||!tasks48[r.contract?.special48])return;
 const c=r.contract,remaining=Math.ceil(c.deadline48-n48c(r.clock));
 let txt=remaining>=0?L('Target ','लक्ष्य ')+remaining+'s':L('Late ','ढिलो ')+(-remaining)+'s';
 if(r.cargo48)txt+=' · '+L('Cargo','माल')+' '+Math.round(r.cargo48.quality)+'%'+(tasks48[c.special48].kind==='cold'?' · '+r.cargo48.temp.toFixed(1)+'°C':'');
 const el=$('condition');if(el)el.innerHTML+='<br>'+txt;
}
function cargoMenu48(){
 const r=state.trip;if(mode!=='pause'||!r?.cargo48)return main35();
 const c=r.cargo48,t=tasks48[r.contract?.special48];if(!t)return main35();
 grid(L('Cargo manifest','माल विवरण'),line(L(...t.name),Math.round(r.contract.payload48*100)+'%')+
 line(L('Cargo condition','माल अवस्था'),Math.round(c.quality)+'/100')+(t.kind==='cold'?line(L('Refrigeration','चिस्यान'),c.temp.toFixed(1)+'°C · '+(c.chiller?'ON':'OFF')):''),
 [...(t.kind==='cold'?[[c.chiller?L('Switch chiller off','चिस्यान बन्द'):L('Switch chiller on','चिस्यान चालु'),'toggleChiller48()']]:[]),[L('Back','फर्कनुहोस्'),'main35()']]);
}
function toggleChiller48(){const r=state.trip;if(mode==='pause'&&tasks48[r?.contract?.special48]?.kind==='cold'&&r.cargo48){r.cargo48.chiller=!r.cargo48.chiller;save()}cargoMenu48()}
function logisticsPause48(){return mode==='pause'&&state.trip?.cargo48?[[L('Cargo manifest','माल विवरण'),'cargoMenu48()']]:[]}
function book48(s){
 if(!s.career48||typeof s.career48!=='object'||Array.isArray(s.career48))s.career48={};
 return s.career48;
}
function settleCareer48(s,r,d,id,k){
 if(!r||r.free||!(r.gross>0))return 0;
 if(!r.contract)return typeof settleBusiness50==='function'?settleBusiness50(s,r,d):0;
 const b=book48(s),seq=Math.floor(n48c(s.done))+1;
 if(n48c(b.last)>=seq)return 0;b.last=seq;
 settleChallans48(s,r,seq);b.shifts=n48c(b.shifts)+1;b.metres=n48c(b.metres)+Math.max(0,n48c(r.distance34,r.contract.distance));
 b.fines=n48c(b.fines)+Math.max(0,n48c(r.fines));b.riders=n48c(b.riders)+n48c(r.passengerFlow45?.leave);
 if(!r.fines&&n48c(r.damage)<=5)b.clean=n48c(b.clean)+1;
 const business=typeof settleBusiness50==='function'?settleBusiness50(s,r,d):0;
 const t=tasks48[r.contract.special48];if(!t)return business;
 const onTime=n48c(r.clock)<=n48c(r.contract.deadline48,Infinity),quality=cap48c(r.cargo48?.quality??100,0,100);
 let reward=t.kind==='exam'?0:onTime?Math.round(r.gross*.08*quality/100):0;
 if(r.cargo48)reward-=Math.round(r.gross*.16*(1-quality/100));
 if(t.kind==='exam'){
  const passed=!!(onTime&&!r.fines&&n48c(r.damage)<=5&&n48c(d.service31,100)>=80);
  b.exam??={};if(passed)b.exam[k]=true;
  d.assessment48=passed;
 }
 b.special??={};b.special[t.kind]=n48c(b.special[t.kind])+1;
 d.logistics48={kind:t.kind,onTime,quality,r:reward};d.extra=n48c(d.extra)+reward;
 return reward+business;
}
function assessment48(){
 const b=book48(state),names=['Microbus / light vehicle','Coach / bus','Freight / truck'];
 grid(L('Class driving assessments','श्रेणी ड्राइभिङ परीक्षा'),names.map((n,i)=>line(n,b.exam?.[i]?L('Passed','उत्तीर्ण'):L('Not yet passed','बाँकी'))).join('')+
 '<p>'+L('A paid road assessment tests each class. School and parking practice are separate; this does not issue a real driving licence.','हरेक श्रेणीमा खेलको यात्रा परीक्षा हो।')+'</p>',
 [...(!state.trip&&specialAvailable48(modelID(),state.k,7)?[[L('Start assessment','परीक्षा सुरु'),'specialOffer48(7)']]:[]),[L('Practice','अभ्यास'),'schoolMenu()'],[L('Reverse parking','पछाडि पार्किङ'),'parking34()'],[L('Back','फर्कनुहोस्'),'driver35()']]);
}
function statsMenu48(){
 const b=book48(state),h=state.passengerHistory38||{};
 grid(L('Career statistics','करियर तथ्याङ्क'),line(L('All completed shifts','कुल यात्रा'),state.done)+
 line(L('Tracked since update','अपडेटदेखि यात्रा'),n48c(b.shifts))+line(L('Tracked distance','दूरी'),(n48c(b.metres)/1000).toFixed(1)+' km')+
 line(L('Clean shifts','सफा यात्रा'),n48c(b.clean))+line(L('Riders delivered','यात्रु सेवा'),n48c(b.riders))+line(L('Game fines','खेल जरिवाना'),money(n48c(b.fines)))+
 line(L('Average rating','औसत मूल्याङ्कन'),h.jobs?(h.stars/h.jobs).toFixed(1)+'/5':'—')+
 Object.keys(b.special||{}).filter(k=>tasks48.some(t=>t.kind===k)).map(k=>line(L(...tasks48.find(t=>t.kind===k).name),n48c(b.special[k]))).join('')+
 line(L('Milestone','उपलब्धि'),n48c(b.clean)>=10?'★ 10 clean shifts':n48c(b.clean)>=3?'★ 3 clean shifts':Math.min(3,n48c(b.clean))+'/3 clean shifts'),
 [[L('Class assessment records','श्रेणी परीक्षा'),'assessment48()'],[L('Back','फर्कनुहोस्'),'driver35()']]);
}
function careerDetail48(d){
 if(!d?.logistics48)return d?.businessFee50?line('Dispatcher standby',money(-d.businessFee50)):'';
 const x=d.logistics48,t=tasks48.find(t=>t.kind===x.kind);
 return (d.businessFee50?line('Dispatcher standby',money(-d.businessFee50)):'')+(t?line(L('Specialist service','विशेष सेवा'),L(...t.name)):'')+line(L('Delivery target','समय लक्ष्य'),x.onTime?L('On time','समयमै'):L('Late','ढिलो'))+
 (['cold','fragile','freight'].includes(x.kind)?line(L('Cargo condition','माल अवस्था'),Math.round(x.quality)+'%'):'')+
 ('assessment48'in d?line(L('Assessment','परीक्षा'),d.assessment48?L('Passed','उत्तीर्ण'):L('Retake','फेरि प्रयास')):line(L('Contract adjustment','सम्झौता समायोजन'),money(x.r)));
}
// New facility purchases & optional staff. They affect real company payroll
// and reserves but never silently debit the wallet while the game is offline.
const companyAsset48=[
 {name:['Garage workshop','ग्यारेज मर्मत'],price:6500,key:'garage'},
 {name:['Dispatch office','यातायात कार्यालय'],price:9000,key:'office'},
 {name:['Fleet depot','सवारी डिपो'],price:15000,key:'depot'},
 {name:['Company mechanic','मिस्त्री'],price:1800,key:'mechanic'},
 {name:['Conductor pool','सहचालक'],price:1400,key:'conductor'}
];
function assetBuy48(s,j){
 const a=companyAsset48[j];if(!a||!s.firm||s.trip||!Number.isFinite(s.cash)||s.cash<a.price)return false;
 const b=book48(s);b.assets??={};
 if(b.assets[a.key])return false;
 s.cash-=a.price;b.assets[a.key]=true;return true;
}
function staffAdjust48(s,type,condition,km,gross,wages,reserve){
 const b=s.career48?.assets||{};
 // Upkeep charge is included in staff reserve; owned workshop reduces reserve;
 // depot+office improve route efficiency; conductors improve bus ticket service.
 const gain=(b.office?.025:0)+(b.depot?.03:0)+(b.conductor&&type!==2?.045:0);
 const reduction=(b.mechanic?4:0)+(b.garage?5:0);
 return {gross:Math.round(gross*(1+gain)),wages:wages+(b.mechanic?35:0)+(b.conductor&&type!==2?45:0),reserve:Math.max(0,Math.round(reserve-reduction*km)),wear:b.mechanic?.72:1};
}
function facilities48(){
 const b=book48(state);
 grid(L('Company facilities & staff','कम्पनी सुविधा र कर्मचारी'),line(L('Cash','नगद'),money(state.cash))+
 '<p>'+L('Workshops and mechanics reduce maintenance costs. Offices and depots improve staff dispatch efficiency; conductors support passenger-service revenue. Staff wages are included in every simulated staff job.','मर्मत र कर्मचारीले कम्पनी सेवा सुधार्छन्। तलब हरेक खेल यात्रामा समावेश हुन्छ।')+'</p>',
 [...(state.firm&&!state.trip?companyAsset48.map((a,j)=>[L(...a.name)+' · '+(b.assets?.[a.key]?L('Owned','आफ्नो'):money(a.price)),'facilityConfirm48('+j+')']):[]),
 ...(!state.firm?[[L('Register company','कम्पनी दर्ता'),'company()']]:[]),[L('Back','फर्कनुहोस्'),'company38()']]);
}
function facilityConfirm48(j){
 const a=companyAsset48[j],b=book48(state);if(!a||state.trip||b.assets?.[a.key])return facilities48();
 grid(L(...a.name),line(L('Cost','मूल्य'),money(a.price))+line(L('Balance after','बाँकी'),money(state.cash-a.price)),
 [...(state.cash>=a.price?[[L('Confirm game purchase','खेल खरिद पुष्टि'),'facilityPay48('+j+')']]:[]),[L('Back','फर्कनुहोस्'),'facilities48()']]);
}
function facilityPay48(j){if(mode==='menu'&&assetBuy48(state,j))save();facilities48()}
// Auctions are offline and deterministic for each completed-shift serial. They
// use binding game buy-now results only, never pretend real network bidding.
function auctionQuote48(s,id,listPrice,day){
 if(!Number.isInteger(id)||id<0||!Number.isFinite(listPrice)||listPrice<=0)return null;
 const serial=Math.max(0,Math.floor(n48c(s.done))),seed=(id*41+serial*13+Math.floor(n48c(day))*7)%100;
 const condition=58+seed%34,km=15000+seed*973;
 const opening=Math.round(listPrice*(.34+condition*.0026));
 const rival=Math.round(opening*(1.06+(seed%17)*.012));
 return {id,serial,day,condition,km,opening,rival};
}
function auctionPay48(s,a,bid){
 if(!a||s.trip||s.owned?.[a.id]||n48c(s.done)!==a.serial||!Number.isFinite(s.cash)||s.cash<bid||!Number.isInteger(bid)||bid<=a.rival)return false;
 if(s.plan41?.[a.id]||typeof planCredit41==='function'&&planCredit41(s,a.id)>0)return false;
 s.cash-=bid;s.owned[a.id]={active:true,due:0,paint:a.id%6,jobs:0,meters:a.km*1000,used:true,condition32:a.condition,wear42:[a.condition,a.condition,a.condition]};
 if(typeof clearRental41==='function')clearRental41(s,a.id,'purchased');
 const b=book48(s);b.auctions=n48c(b.auctions)+1;return true;
}
const auctionDay48=()=>Math.floor(businessAge46(state)/24);
function auctionList48(){
 const day=auctionDay48(),list=catalogue.flatMap((v,i)=>!state.owned[i]&&!planCredit41(state,i)?[auctionQuote48(state,i,stickers[i],day)]:[]).sort((a,b)=>a.opening-b.opening).slice(0,8);
 grid(L('Used-vehicle auction','पुरानो सवारी लिलाम'),L('Simulated rival bids. Only a winning bid is deducted after confirmation.','खेलको लिलाम: जितेको बोली मात्र तिरिन्छ।'),
 [...(!state.trip?list.map(a=>[modelName(a.id)+' · '+money(a.opening),'auctionOffer48('+a.id+')']):[]),[L('Back','फर्कनुहोस्'),'market35()']]);
}
function auctionOffer48(id){
 if(state.trip||!catalogue[id]||state.owned[id]||planCredit41(state,id))return auctionList48();
 const a=auctionQuote48(state,id,stickers[id],auctionDay48()),bid=a.rival+75;
 grid(modelName(id),line(L('Opening bid','सुरु बोली'),money(a.opening))+line(L('Highest rival bid','उच्च बोली'),money(a.rival))+line(L('Condition','अवस्था'),a.condition+'%')+
 line(L('Odometer','दूरी'),a.km+' km')+line(L('Winning bid','जित्ने बोली'),money(bid)),
 [...(state.cash>=bid?[[L('Confirm winning bid','बोली पुष्टि'),'auctionConfirm48('+id+','+a.serial+','+a.day+','+bid+')']]:[]),[L('Back','फर्कनुहोस्'),'auctionList48()']]);
}
function auctionConfirm48(id,serial,day,bid){
 if(mode==='menu'&&catalogue[id]&&!state.trip&&serial===state.done&&day===auctionDay48()){
  const a=auctionQuote48(state,id,stickers[id],day);
  if(bid===a.rival+75&&auctionPay48(state,a,bid)){save();browse39(id);return garage35()}
 }
 auctionList48();
}
function resaleQuote48(s,id,price){
 const v=s.owned?.[id];if(!v||v.due>0||s.owned.filter(Boolean).length<2)return 0;
 const c=cap48c(n48c(v.condition32,v.used?73:100),20,100),odo=Math.max(0,n48c(v.meters)/1000);
 return Math.round(price*cap48c(.63*c/100-odo*.0000018,.18,.63));
}
function sale48(s,id,quoted,price){
 const value=resaleQuote48(s,id,price);
 if(s.trip||!value||value!==quoted)return false;
 s.cash+=value;s.owned[id]=null;return true;
}
function resaleList48(){
 grid(L('Vehicle resale','सवारी पुनः बिक्री'),L('Condition and mileage affect resale. Keep at least one owned vehicle; financed vehicles cannot be sold before repayment.','अवस्था र दूरी अनुसार मूल्य। एक सवारी राख्नुहोस् र ऋण चुक्ता गर्नुहोस्।'),
 [...(!state.trip?state.owned.flatMap((v,i)=>{const p=resaleQuote48(state,i,stickers[i]);return p?[[modelName(i)+' · '+money(p),'resaleOffer48('+i+')']]:[]}):[]),[L('Back','फर्कनुहोस्'),'garage35()']]);
}
function resaleOffer48(i){
 const p=resaleQuote48(state,i,stickers[i]);if(!p||state.trip)return resaleList48();
 grid(L('Confirm resale','पुनः बिक्री पुष्टि'),modelName(i)+line(L('Proceeds','रकम'),money(p)),[[L('Sell in game','खेलमा बेच्नुहोस्'),'resalePay48('+i+','+p+')'],[L('Back','फर्कनुहोस्'),'resaleList48()']]);
}
function resalePay48(i,p){
 if(mode==='menu'&&sale48(state,i,p,stickers[i])){
  if(modelID()===i)browse39(state.owned.findIndex(Boolean));save();refresh();
 }
 resaleList48();
}
function financeQuote48(s,id,price){
 if(s.trip||s.owned?.[id]||!Number.isInteger(id)||!Number.isFinite(price)||price<=0)return null;
 const deposit=Math.ceil(price*.2);return {deposit,due:price-deposit};
}
function financeBuy48(s,id,price){
 const q=financeQuote48(s,id,price);
 if(!q||!Number.isFinite(s.cash)||s.cash<q.deposit)return false;
 s.cash-=q.deposit;s.owned[id]={active:true,due:q.due,jobs:0,meters:0,paint:id%6};
 if(typeof clearRental41==='function')clearRental41(s,id,'purchased');
 if(typeof closePlan41==='function')closePlan41(s,id);
 return true;
}
function financeOffer48(i){
 if(!catalogue[i]||mode!=='menu')return garage35();
 const q=financeQuote48(state,i,purchaseBalance41(state,i));if(!q)return vehicle35(i);
 grid(L('Vehicle financing','सवारी किस्ता'),modelName(i)+line(L('20% deposit','२०% अग्रिम'),money(q.deposit))+line(L('Loan balance','बाँकी ऋण'),money(q.due))+
 '<p>'+L('Zero-interest game loan: 25% of each profitable owner shift repays the balance. This is not a real financial product.','खेलको ब्याजरहित ऋण; नाफाको २५% किस्ता।')+'</p>',
 [...(state.cash>=q.deposit?[[L('Confirm financed purchase','किस्ता खरिद पुष्टि'),'financeConfirm48('+i+')']]:[]),[L('Back','फर्कनुहोस्'),'vehicle35('+i+')']]);
}
function financeConfirm48(i){
 if(mode==='menu'&&catalogue[i]&&financeBuy48(state,i,purchaseBalance41(state,i))){browse39(i);save();return garage35()}vehicle35(i);
}
function payLoan48(s,i,amount){
 const v=s.owned?.[i];if(!v||s.trip||!Number.isFinite(amount)||amount<=0||!Number.isFinite(v.due)||v.due<amount||!Number.isFinite(s.cash)||s.cash<amount)return false;
 s.cash-=amount;v.due-=amount;return true;
}
const renewalHours48=24*30;
function docStatus48(s,i,h){
 const v=s.owned?.[i];if(!v)return null;
 const age=Math.max(0,n48c(h)),expiry=Number.isFinite(v.registerUntil48)?v.registerUntil48:renewalHours48;
 return {expiry,due:age>=expiry,days:Math.max(0,Math.ceil((expiry-age)/24)),insured:!!v.insured};
}
function renewDoc48(s,i,h){
 const q=docStatus48(s,i,h);
 if(!q||s.trip||!(q.days<=7)||!Number.isFinite(s.cash)||s.cash<280)return false;
 s.cash-=280;s.owned[i].registerUntil48=Math.max(q.expiry,n48c(h))+renewalHours48;return true;
}
function docsMenu48(i=modelID()){
 const v=state.owned[i],age=businessAge46(state,state.trip),q=docStatus48(state,i,age);
 if(!v||!q)return grid(L('Vehicle registration','सवारी दर्ता'),L('Rental and employer papers are supplied with the hire.','भाडा सवारीसँगै कागजात आउँछन्।'),[[L('Back','फर्कनुहोस्'),'driver35()']]);
 const balance=Math.max(0,n48c(v.due));
 grid(L('Registration & finance','दर्ता र किस्ता'),modelName(i)+line(L('Game registration','खेल दर्ता'),q.due?L('Renewal due','नवीकरण बाँकी'):q.days+' days')+
 line(L('Insurance','बीमा'),q.insured?L('Active · NPR 120 per shift','सक्रिय · रु १२० प्रति यात्रा'):L('Not insured','बीमा छैन'))+line(L('Loan balance','ऋण'),money(balance))+
 '<p>'+L('Renewal is optional for playability. Insurance covers 75% of repair expense under existing owner-shift policy.','खेलमा नवीकरण वैकल्पिक छ। बीमाले मर्मत खर्चको ७५% समेट्छ।')+'</p>',[
 ...(!state.trip&&mode==='menu'?[
 ...(q.days<=7?[[L('Renew registration · NPR 280','दर्ता नवीकरण · रु २८०'),'renewDocMenu48('+i+')']]:[]),
 [q.insured?L('Disable insurance','बीमा बन्द'):L('Enable insurance','बीमा चालु'),'insuranceMenu48('+i+')'],
 ...([Math.min(1000,balance),balance].filter((n,j,a)=>n>0&&a.indexOf(n)===j&&state.cash>=n).map(n=>[L('Pay loan','किस्ता तिर्नुहोस्')+' · '+money(n),'loanConfirm48('+i+','+n+')']))]:[]),
 [L('Back','फर्कनुहोस्'),'driver35()']]);
}
function renewDocMenu48(i){grid(L('Renew registration','दर्ता नवीकरण'),line(L('Fee','शुल्क'),money(280)),[[L('Confirm renewal','नवीकरण पुष्टि'),'renewDocPay48('+i+')'],[L('Back','फर्कनुहोस्'),'docsMenu48('+i+')']])}
function renewDocPay48(i){if(mode==='menu'&&renewDoc48(state,i,businessAge46(state)))save();docsMenu48(i)}
function insuranceMenu48(i){
 const v=state.owned[i];if(mode==='menu'&&!state.trip&&v){v.insured=!v.insured;save()}docsMenu48(i);
}
function loanConfirm48(i,amount){grid(L('Loan repayment','ऋण भुक्तानी'),line(L('Pay now','अहिले'),money(amount)),[[L('Confirm payment','भुक्तानी पुष्टि'),'loanPay48('+i+','+amount+')'],[L('Back','फर्कनुहोस्'),'docsMenu48('+i+')']])}
function loanPay48(i,amount){if(mode==='menu'&&payLoan48(state,i,amount))save();docsMenu48(i)}
function stationReceipt48(s,r,q,name){
 if(!q||q.fill<=0)return;
 const b=book48(s);b.station??=[];
 b.station.unshift({ev:!!q.ev,units:Math.round(q.units*100)/100,cost:q.pay,covered:Math.max(0,q.cost-q.pay),level:Math.round(r.fuel*10)/10,name:String(name??'Service').slice(0,70)});
 b.station.length=Math.min(20,b.station.length);
 b.unitsFuel=n48c(b.unitsFuel)+(q.ev?0:q.units);
 b.unitsEV=n48c(b.unitsEV)+(q.ev?q.units:0);
}
function stationLedger48(){
 const b=book48(state),a=Array.isArray(b.station)?b.station:[];
 const esc=x=>String(x).replace(/[<&>]/g,y=>({'<':'&lt;','>':'&gt;','&':'&amp;'}[y]));
 grid(L('Fuel / charge receipts','इन्धन चार्ज रसिद'),line(L('Refuelled','इन्धन भरेको'),n48c(b.unitsFuel).toFixed(1)+' L')+line(L('Charged','चार्ज गरेको'),n48c(b.unitsEV).toFixed(1)+' kWh')+
 (a.length?a.slice(0,10).map(r=>line(esc(r.name)+' · '+n48c(r.units).toFixed(2)+(r.ev?' kWh':' L'),money(n48c(r.cost))+(r.covered?' · '+L('Covered','समावेश'):'')+' · '+n48c(r.level)+'%')).join(''):L('No station receipts yet.','रसिद छैन।')),
 [[L('Back','फर्कनुहोस्'),mode==='pause'?'main35()':'driver35()']]);
}
// A challan is a record of an incurred game fine, not an added charge.
function logChallan48(s,r,key,cost){
 if(!r?.contract||r.free||typeof key!=='string'||!/^((speed|red)\d+|checkpoint\d*|patrol\d*)$/.test(key)||!Number.isFinite(cost)||cost<=0)return false;
 r.challans48??={};if(r.challans48[key])return false;
 r.challans48[key]=true;
 const b=book48(s),a=b.challans??=[];
 a.unshift({shift:Math.floor(n48c(s.done))+1,key,cost:Math.round(cost),at:Math.round(n48c(r.clock)),status:'assessed'});
 a.length=Math.min(40,a.length);return true;
}
function challanMenu48(){
 const a=book48(state).challans||[];
 const label=k=>k.startsWith('speed')?L('Speed camera','गति जाँच'):k.startsWith('red')?L('Red signal','रातो बत्ती'):L('Checkpoint / patrol','प्रहरी जाँच');
 grid(L('Traffic challans','ट्राफिक जरिवाना'),'<p>'+L('Assessed game-only fines. Shift accounts settle them under the original policy; this record never debits a second time.','खेलका जरिवाना अभिलेख हुन्; रकम दुईपटक काटिँदैन।')+'</p>'+
 (a.length?a.slice(0,15).map(x=>line(label(x.key)+' · #'+x.shift,money(x.cost)+' · '+(x.status==='settled'?L('Settled','तिरियो'):L('Assessed','अभिलेख')))).join(''):L('No recorded challans.','जरिवाना छैन।')),
 [[L('Back','फर्कनुहोस्'),mode==='pause'?'main35()':'driver35()']]);
}
function settleChallans48(s,r,seq){
 if(!r.challans48)return;
 const a=book48(s).challans||[];
 for(const x of a)if(x.shift===seq&&r.challans48[x.key])x.status='settled';
}
// Each non-line, multi-stop contract has a predetermined passenger manifest.
// New riders at intermediate stops can travel through to later stops, instead
// of all occupants being repeatedly replaced. Existing scheduled services keep
// their own established manifest implementation.
function dynamicPlan48(c,capacity){
 if(!c||!Array.isArray(c.order)||c.order.length<3||c.line28||c.service24||c.taxi21||!Number.isFinite(capacity))return null;
 const cap=Math.max(1,Math.min(64,Math.floor(capacity))),end=c.order.length-1;
 let occupants=[];const board=[];
 for(let i=0;i<=end;i++){
  occupants=occupants.filter(k=>k>i);
  if(i===end){board.push([]);break;}
  const wanted=i===0?Math.floor(cap48c(c.count,1,cap)):Math.max(1,Math.round(cap*(.24+((c.origin+i*13+c.goal)%5)*.07)));
  const count=Math.min(cap-occupants.length,wanted),newly=[];
  for(let j=0;j<count;j++){
   const dest=i+1+((j+i+c.goal)%2&&i+1<end?Math.min(end-i-1,1):0);
   newly.push(dest);
  }
  occupants=occupants.concat(newly);board.push(newly);
 }
 return board;
}
function prepareRiders48(r,c){
 if(!Array.isArray(c.dynamic48?.[c.index]))return false;
 const held=Array.isArray(r.seats15)?r.seats15.map(x=>x.to39).filter(i=>Number.isInteger(i)&&i>c.index):[];
 const added=c.dynamic48[c.index].filter(i=>Number.isInteger(i)&&i>c.index&&i<c.order.length);
 r.riderLegs48=held.concat(added).slice(0,Math.max(0,Math.floor(car().load)));
 c.count=r.riderLegs48.length;
 return true;
}

;
// cabin48.js
// Incremental cabin/body systems. All values are simulation-only, and cabin
// filters are cosmetic; they never disable the accelerator or override controls.
const cabinClamp48=(n,a=0,b=1)=>Math.max(a,Math.min(b,Number.isFinite(n)?n:a))
const cabinRepairs48={body:['front','rear','left','right'],lights:['headL','headR'],tyres:['tyreL','tyreR']}
function climateStep48(r,wet,dt,open=false,wiper=0,fan=true){
 const a=r.climate48&&typeof r.climate48==='object'?r.climate48:(r.climate48={fog:0,mode:0})
 const climate=[0,1,2,3].includes(a.mode)?a.mode:0
 const gain=.018*cabinClamp48(wet)*(open?.25:1)
 const clear=(open?.047:0)+(fan?.005:0)+(climate===1?.074:climate===2?.035:climate===3?.112:0)+(wiper?.003:0)
 a.fog=cabinClamp48(cabinClamp48(a.fog)+(gain-clear)*cabinClamp48(dt,0,.2),0,.65)
 return a.fog
}
function cabinTick48(r,dt){
 if(!r||mode!=='drive'||lesson)return
 climateStep48(r,wet(),dt,windowDown,wipe,state.fan26!==false)
}
function safeIdentity48(v){
 const text=(x,max)=>typeof x==='string'?x.normalize('NFC').replace(/[^\p{L}\p{N}\p{M} ._-]/gu,'').trim().slice(0,max):''
 return {plate:text(v?.identity48?.plate,18),name:text(v?.identity48?.name,26),stripe:[0,1,2,3].includes(v?.identity48?.stripe)?v.identity48.stripe:0}
}
function identity48(){
 if(!canCustom38())return
 remember32(identity48)
 const a=safeIdentity48(owned())
 grid(L('Fleet identity','सवारी पहिचान'),L('Create your own in-game fleet lettering and plate. These are not legal registrations.','आफ्नो खेलको सवारीमा नाम र नम्बर राख्नुहोस्।')+'<br><label>Plate <input maxlength="18" id="plate48" autocomplete="off"></label><br><label>Company lettering <input maxlength="26" id="name48" autocomplete="off"></label>',[
  ['Accent stripe · '+['None','Gold','Turquoise','Crimson'][a.stripe],'saveIdentity48(true)'],
  [L('Apply identity','पहिचान राख्नुहोस्'),'saveIdentity48(false)'],
  [L('Clear lettering','पहिचान हटाउनुहोस्'),'clearIdentity48()'],
  ...(typeof personalStyle50==='function'?[['Livery & interior','personalStyle50()']]:[]),
  [L('Back','फर्कनुहोस्'),'return32()']])
 $('plate48').value=a.plate;$('name48').value=a.name
}
function saveIdentity48(cycle){
 if(!canCustom38()||!$('plate48')||!$('name48'))return
 const v=owned(),a=safeIdentity48(v)
 v.identity48=safeIdentity48({identity48:{plate:$('plate48').value,name:$('name48').value,stripe:(a.stripe+(cycle?1:0))%4}})
 save();applyIdentity48(fleet[state.k]);identity48()
}
function clearIdentity48(){
 if(!canCustom38())return
 delete owned().identity48;save();applyIdentity48(fleet[state.k]);identity48()
}
let identityGroup48=null,identityMark48=''
function applyIdentity48(m){
 if(!m)return
 const a=safeIdentity48(owned()),key=[modelID(),a.plate,a.name,a.stripe].join('/')
 if(identityMark48===key&&(!identityGroup48||identityGroup48.parent===m)){if(identityGroup48)identityGroup48.visible=true;return}
 if(identityGroup48){
  identityGroup48.removeFromParent();identityGroup48.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.map?.dispose();o.material.dispose()}})
 }
 identityMark48=key;identityGroup48=null
 if(!a.plate&&!a.name&&!a.stripe)return
 const g=identityGroup48=new T.Group(),q=car();m.add(g)
 const flat=(text,color,bg,x,y,z,w,h,rot)=>{
  const cv=document.createElement('canvas');cv.width=512;cv.height=128
  const c=cv.getContext('2d');c.fillStyle=bg;c.fillRect(0,0,512,128)
  c.fillStyle=color;c.textAlign='center';c.textBaseline='middle';c.font='bold 64px sans-serif';c.fillText(text,256,64,482)
  const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace
  const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,transparent:true,side:T.FrontSide,toneMapped:false}))
  mesh.position.set(x,y,z);mesh.rotation.y=rot;g.add(mesh)
 }
 if(a.plate)for(const side of [-1,1])flat(a.plate,'#fff','#8c221b',0,Math.min(.67,q.h*.27),side*(q.l*.5+.195),Math.min(.58,q.w*.39),.155,side<0?Math.PI:0)
 const palette=['#fff','#edc264','#79ded4','#f08180']
 if(a.name||a.stripe)for(const side of [-1,1]){
  const w=Math.min(q.l*.32,1.62),z=state.k===2?-q.l*.5+.90:0
  flat(a.name||'◆',palette[a.stripe],'#23333d',side*(q.w*.5+.075),q.h*.47,z,w,.23,side*Math.PI/2)
 }
}
function repairPart48(r,key){
 if(typeof panelKeys50!=='undefined'&&panelKeys50.includes(key))return repairSingle50(r,key)
 if(!r?.damage38||!Object.prototype.hasOwnProperty.call(cabinRepairs48,key))return 0
 const d=damageProfile38(r),before=cabinClamp48(r.damage,0,100)
 const affected=cabinRepairs48[key],sum=affected.reduce((n,k)=>n+cabinClamp48(d[k],0,100),0)
 if(sum<=0)return 0
 const total=Object.values(cabinRepairs48).flat().reduce((n,k)=>n+cabinClamp48(d[k],0,100),0)
 const restored=before*sum/Math.max(total,sum)
 for(const k of affected)d[k]=0
 r.damage=Math.max(0,before-restored);d.total=r.damage;r.fixed=Math.max(0,Number(r.fixed)||0)+restored
 if(key==='tyres'){r.flat=false;r.tyre=Math.max(85,Number(r.tyre)||0)}
 if(r.damage<85&&r.fuel>0&&r.gearWear13<85)r.failed=false
 return restored
}
function cabinRepairReady48(){
 return mode==='pause'&&tr&&!lesson&&!walking&&tr.hand&&Math.abs(tr.v)<.16&&atPump()&&!tr.handling&&!boarding&&!tr.pump11&&!tr.repair31&&!tr.rinse17
}
function cabinRepair48(){
 if(mode!=='pause'||!tr)return
 const ready=cabinRepairReady48(),d=tr.damage38?damageProfile38(tr):null
 const rows=ready&&d?Object.entries(typeof panelKeys50==='undefined'?cabinRepairs48:Object.fromEntries(panelKeys50.map(k=>[k,[k]]))).filter(([,keys])=>keys.some(k=>d[k]>0)).map(([k,keys])=>['Repair '+k+' · '+Math.round(Math.max(...keys.map(k=>d[k])))+'% damaged',"fixCabin48('"+k+"')"]):[]
 grid(L('Component workshop','पार्टपुर्जा मर्मत'),L('Stop inside a service bay, apply parking brake. Repair charges use the existing job settlement.','सर्भिस क्षेत्रमा रोक्नुहोस् र पार्किङ ब्रेक लगाउनुहोस्।')+'<br>'+(ready?'Ready to service':'Workshop unavailable')+'<br>'+incidentDamageText38(tr),[...rows,[L('Back','फर्कनुहोस्'),'cabinMenu48()']])
}
function fixCabin48(key){
 if(!cabinRepairReady48())return
 const restored=repairPart48(tr,key)
 if(restored>0){save();notice(L('Component repaired','पार्टपुर्जा मर्मत भयो'))}
 cabinRepair48()
}
function cabinMenu48(){
 if(mode!=='pause'||!tr)return
 const a=tr.climate48??={fog:0,mode:0}
 grid(L('Advanced cabin','क्याबिन नियन्त्रण'),line('Glass condensation',Math.round(cabinClamp48(a.fog)*100)+'%')+line('Ventilation',['Off','Defog','AC','Max defog'][a.mode]||'Off')+'<br>AC and defog clear simulated condensation. Parking aid uses observed nearby objects, not a collision guarantee.',[
  ['Ventilation · '+(['Off','Defog','AC','Max defog'][a.mode]||'Off'),'cabinClimate48()'],
  ['View direction · '+(Number(state.look48)||0)+'°','cabinLook48()'],
  ['Seat height · '+Math.round(100*state.seats[state.k])+' cm','cabinSeat48()'],
  ['Driver door · '+(tr.right11?'Open':'Closed'),"cabinDoor48('right11')"],
  ['Rear hatch · '+(tr.rear11?'Open':'Closed'),"cabinDoor48('rear11')"],
  ...(state.k!==2?[['Passenger door · '+(tr.door?'Open':'Closed'),"cabinDoor48('door')"]]:[]),
  ['Parking sensors · '+(state.parkAid48===false?'Off':'On'),'cabinTogglePark48()'],['Overhead parking view','cabinParkCam48()'],
  [L('Component workshop','पार्टपुर्जा मर्मत'),'cabinRepair48()'],
  ...(typeof cabinControls50==='function'?[['Window, sun visor & mirrors','cabinControls50()']]:[]),
  [L('Back','फर्कनुहोस्'),'cabOpen45()'],[L('Resume drive','जारी राख्नुहोस्'),'resume()']])
}
function cabinClimate48(){if(mode==='pause'&&tr){const a=tr.climate48??={fog:0,mode:0};a.mode=((Number.isInteger(a.mode)?a.mode:0)+1)%4;save();cabinMenu48()}}
function cabinLook48(){if(mode==='pause'){const values=[0,8,15,-15,-8],i=values.indexOf(state.look48??0);state.look48=values[(i+1)%values.length];save();cabinMenu48()}}
function cabinSeat48(){if(mode==='pause'){let h=state.seats[state.k];state.seats[state.k]=h>=.30?-.21:cabinClamp48(h+.07,-.28,.42);save();cabinMenu48()}}
function cabinTogglePark48(){if(mode==='pause'){state.parkAid48=state.parkAid48===false;save();cabinMenu48()}}
function cabinDoor48(key){
 if(mode!=='pause'||!tr||!['right11','rear11','door'].includes(key)||walking||tr.handling||boarding||tr.pump11||Math.abs(tr.v)>.16||!tr.hand){notice(L('Park and stop first','पहिले सुरक्षित रोक्नुहोस्'));return}
 tr[key]=!tr[key];cruise=false;tr.v=0;save();cabinMenu48()
}
function cabinParkCam48(){if(mode==='pause'&&tr&&!walking){cam=2;state.parkingView48=true;save();resume()}}
function cabinCamera48(){
 if(mode==='menu'||walking||photo||lesson)return
 if(cam===2&&state.parkingView48&&tr.rev&&Math.abs(tr.v)<5){const q=car();camera.position.set(tr.x, fleet[state.k].position.y+Math.max(8,q.l*.75+4),-tr.s);camera.rotation.set(-Math.PI/2,tr.yaw,0);return}
 if(cam!==1)return
 camera.rotation.y+=cabinClamp48(Number(state.look48)||0,-15,15)*Math.PI/180
}
function sensorDistances48(r,q,items){
 // Positive local z is the rear of the vehicle. Conservative lateral footprint
 // and finite-only samples. Report left/center/right, not autonomous braking.
 const clear=[Infinity,Infinity,Infinity],c=Math.cos(r.yaw),s=Math.sin(r.yaw)
 for(const a of items){
  if(![a.x,a.z,a.wx,a.wz].every(Number.isFinite)||a.wx<0||a.wz<0)continue
  const dx=a.x-r.x,dz=a.z+r.s,x=dx*c-dz*s,z=dx*s+dz*c
  if(Math.hypot(dx,dz)>q.l+Math.max(a.wx,a.wz)+7)continue
  const rx=a.wx*Math.abs(c)+a.wz*Math.abs(s),rz=a.wx*Math.abs(s)+a.wz*Math.abs(c)
  if(z+rz<q.l*.25||Math.abs(x)>q.w*.5+rx+.65)continue
  const gap=Math.max(0,z-rz-q.l*.5)
  for(let i=0;i<3;i++){const cx=(i-1)*q.w*.34;if(Math.abs(x-cx)<=rx+q.w*.17)clear[i]=Math.min(clear[i],gap)}
 }
 return clear.map(n=>n>4?null:Math.round(n*10)/10)
}
let latestPark48=0,lastBeep48=0
function cabinVisual48(m,r,t){
 if(typeof fittingFrame50==='function')fittingFrame50();
 if(typeof cabinControlsFrame52==='function')cabinControlsFrame52(t);
 if(typeof fitMicroCab54==='function')fitMicroCab54();
 if(typeof fitCab58==='function')fitCab58();
 if(!r||mode==='menu')return
 const glass=$('fog48')??$('hud').appendChild(Object.assign(document.createElement('div'),{id:'fog48',hidden:true}))
 const view=mode==='drive'&&cam===1&&!walking&&!photo&&!lesson
 glass.hidden=!view||!(r.climate48?.fog>.015)
 if(!glass.hidden)glass.style.opacity=cabinClamp48(r.climate48.fog)
 const panel=$('park48')??$('hud').appendChild(Object.assign(document.createElement('div'),{id:'park48',hidden:true}))
 const active=mode==='drive'&&!walking&&!photo&&!lesson&&state.parkAid48!==false&&r.rev&&Math.abs(r.v)<5
 panel.hidden=!active
 if(!active||t-latestPark48<150)return
 latestPark48=t
 const items=(typeof roadUsers37==='undefined'?[]:roadUsers37).filter(a=>Number.isFinite(a.x)&&Number.isFinite(a.z)&&Math.abs(a.y-m.position.y)<1.8).map(a=>({x:a.x,z:a.z,wx:a.rad,wz:a.rad}))
 const q=car()
 if(isWorld()){
  for(const a of shuttles){if(a.active&&a.m.visible&&!crossLevel29(a,r)){const w=a.spec24.w*.5,z=a.spec24.l*.5,theta=a.m.rotation.y;items.push({x:a.x,z:a.z,wx:Math.abs(Math.cos(theta))*w+Math.abs(Math.sin(theta))*z,wz:Math.abs(Math.sin(theta))*w+Math.abs(Math.cos(theta))*z})}}
  for(const b of (r.x>1000&&typeof blocks32==='function'?blocks32(r.x,-r.s,q.l+4):blockers))if(!b.actor29||blockVisible29(b))items.push({x:b.x,z:b.z,wx:b.w,wz:b.d})
 }else{
  for(const a of traffic)if(a.m.visible)items.push({x:a.m.position.x,z:a.m.position.z,wx:1.2,wz:2.3})
 }
 const d=sensorDistances48(r,q,items),v=Math.min(...d.filter(n=>n!==null))
 panel.textContent='REVERSE · '+d.map(n=>n===null?'—':n.toFixed(1)+'m').join(' | ')
 panel.dataset.near=String(v<.65)
 panel.setAttribute('aria-label','Rear parking distance, left middle right')
 if(v<3&&t-lastBeep48>Math.max(180,v*260)&&state.audio){lastBeep48=t;tone(v<.65?900:640,.065,.055)}
}
function hornProfile48(id){
 const a=[386,482],[b,c]=[[386,482],[246,311],[195,246],[212,268],[220,293],[173,219],[402,504],[238,318],[526,658],[312,390],[363,450],[435,526],[455,567],[550,686],[398,510],[259,331],[420,535],[310,390],[221,280],[200,254],[470,590],[414,518],[181,230],[514,645]][id]||a
 return [b,c]
}

// Small procedural scuff and corrosion decals, on actual outer lower panels.
// Separate from localized body dents. Washing restores mud, not corrosion.
let scuffGroup48=null,scuffKey48=''
function bodyScuffs48(m,r){
 if(!m)return
 if(typeof exterior50==='function')exterior50(m,r)
 const q=car(),key=[modelID(),q.w,q.l].join(':')
 if(scuffKey48!==key||!scuffGroup48||scuffGroup48.parent!==m){
  if(scuffGroup48){scuffGroup48.removeFromParent();scuffGroup48.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.map?.dispose();o.material.dispose()}})}
  scuffKey48=key;scuffGroup48=new T.Group();m.add(scuffGroup48)
  const decal=(side,damage)=>{
   const cv=document.createElement('canvas');cv.width=256;cv.height=96;const c=cv.getContext('2d')
   // Deterministic placement, no random shimmer between frames.
   for(let i=0;i<38;i++){
    const x=(i*53.7+side*11+256)%256,y=(i*29.2)%92
    c.fillStyle=damage?(i%3?'#c8b8a4':'#4b4240'):(i%3?'#8d4d2a':'#382a23')
    c.globalAlpha=.24+(i%5)*.12
    c.fillRect(x,y,damage?3+(i%9)*2:2+(i%8),damage?1:3+(i%4))
   }
   const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace
   const mat=new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,opacity:0,toneMapped:false})
   const mesh=new T.Mesh(new T.PlaneGeometry(Math.min(q.l*.48,2.7),damage?.30:.22),mat)
   mesh.rotation.y=side*Math.PI/2;mesh.position.set(side*(q.w*.5+.086),q.h*(damage?.38:.20),state.k===2?-q.l*.5+1.45:0)
   mesh.userData.damage48=damage;mesh.userData.side48=side;scuffGroup48.add(mesh)
  }
  for(const side of [-1,1]){decal(side,false);decal(side,true)}
 }
 const d=r?.damage38?damageProfile38(r):null,condition=owned()?.condition32??100
 const wear=cabinClamp48((100-condition)/70),mud=cabinClamp48(r?.mud13)
 for(const o of scuffGroup48.children){
  const strength=o.userData.damage48?cabinClamp48((d?(o.userData.side48<0?d.left:d.right)+Math.max(d.front,d.rear)*.3:r?.damage||0)/45):cabinClamp48(wear*.7+mud*.28)
  o.visible=strength>.035;o.material.opacity=strength
 }
 scuffGroup48.visible=scuffGroup48.children.some(o=>o.visible)
}

;
// audio48.js
// 4.1: local recordings and opt-in offline convoy exchange. No live multiplayer service.
function recordedVoiceTitle48(){
 const lang=voiceLang36(),count=countLocalVoice46(lang),enabled=state.localHuman46?.[lang]===true;
 return voiceLangLabel36()+' · '+(state.recordedOnly48?.[lang]===true?
  L('Recorded only (missing cues silent)','रेकर्ड मात्र'):
  humanPack38()?L('Human recording pack / fallback','मानव आवाज'):
  enabled&&count?L('Imported clips + synthesized fallback','रेकर्ड + कृत्रिम आवाज'):L('Offline synthesized voice','अफलाइन कृत्रिम आवाज'))
}
function toggleRecordedOnly48(){
 quiet20();state.recordedOnly48??={};const lang=voiceLang36();
 state.recordedOnly48[lang]=!state.recordedOnly48[lang];save();localVoiceMenu46()
}
function recordedVoiceRows48(lang){
 return [[L('Recorded only · no TTS fallback','रेकर्ड मात्र')+' · '+(state.recordedOnly48?.[lang]?'ON':'OFF'),'toggleRecordedOnly48()'],
 [L('Check recording coverage','रेकर्ड जाँच'),'coverageVoice48()'],
 [L('Remove recordings for this language','रेकर्ड हटाउनुहोस्'),'confirmClearVoice48()']]
}
function coverageVoice48(){
 const lang=voiceLang36(),missing=[...neuralCues40].filter(n=>!uploaded46.has(localVoiceKey46(lang,n))&&!humanVoicePath38(n))
 const row=['hello','left','right','board0','leave0','stop2','chat2'].filter(n=>uploaded46.has(localVoiceKey46(lang,n))||humanVoicePath38(n)).map(n=>['▶ '+n,"previewRecorded48('"+n+"')"])
 grid(L('Recording coverage','रेकर्ड जाँच'),voiceLangLabel36()+' · '+(neuralCues40.size-missing.length)+' / '+neuralCues40.size+'<br>'+L('Imported files are user-declared recordings, not authenticated human speech.','रेकर्ड आयात गरिएको हो।')+'<br>'+L('Missing cues','नभएका क्लिप')+': '+(missing.join(', ')||'None'),[...row,[L('Back','पछाडि'),'localVoiceMenu46()']])
}
function previewRecorded48(name){
 const lang=voiceLang36(),src=uploaded46.get(localVoiceKey46(lang,name))||humanVoicePath38(name)
 if(!src)return;quiet20();const clip=voiceClip=new Audio(src);preview20=true;priority20=5;clip.volume=Math.max(.1,Math.min(1,(state.loud20??85)/100));clip.onended=clip.onerror=()=>{if(voiceClip===clip)quiet20()};clip.play().catch(()=>{if(voiceClip===clip)quiet20()})
}
function confirmClearVoice48(){
 grid(L('Delete local recordings?','रेकर्ड हटाउनुहोस्?'),voiceLangLabel36()+' · '+L('Only imported copies on this device will be removed. Original recordings and other languages remain.','यस उपकरणका रेकर्ड मात्र हटाइन्छ।'),[[L('Cancel','रद्द'),'localVoiceMenu46()'],[L('Remove recordings','रेकर्ड हटाउनुहोस्'),'clearVoice48()']])
}
async function clearVoice48(){
 const lang=voiceLang36();quiet20();
 try{const db=await voiceDB46();await new Promise((resolve,reject)=>{
 const tx=db.transaction('clips','readwrite'),store=tx.objectStore('clips'),req=store.openCursor()
 req.onsuccess=()=>{const c=req.result;if(!c)return;if(String(c.key).startsWith(lang+'/'))c.delete();c.continue()}
 tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error)
 });db.close();
 for(const [k,url] of uploaded46)if(k.startsWith(lang+'/')){URL.revokeObjectURL(url);uploaded46.delete(k)}
 state.localHuman46??={};state.localHuman46[lang]=false;save();localVoiceMenu46()
 }catch{notice(L('Could not remove local recordings','रेकर्ड हटेन'))}
}
// Lightweight, local multiplayer-style ghost replay. Explicitly export only
// simulated map coordinates, car class and relative time. No personal data.
const maxConvoy48=1200,convoyKey48='YatraConvoyGhost48',recordKey48='YatraConvoyRecording48'
let convoyRec48=null,convoyGhost48=null,convoyPlayer48=null,convoyMesh48=null,pendingConvoy48=null
function routeIdentity48(r){
 return r?.network?'world:'+mapScale31:'region:'+Number(state.region||0)
}
function parseConvoy48(raw){
 if(typeof raw!=='string'||raw.length>250000)return null
 let d;try{d=JSON.parse(raw)}catch{return null}
 if(d?.application!=='Yatra Convoy Ghost'||d.schema!==1||!/^world:(1|3|5)$|^region:[0-9]$/.test(d.route)||!Number.isInteger(d.kind)||d.kind<0||d.kind>2||!Array.isArray(d.points)||d.points.length<2||d.points.length>maxConvoy48)return null
 let prev=-1
 for(const row of d.points){
  if(!Array.isArray(row)||row.length!==5||row.some(x=>!Number.isFinite(x)))return null
  const [t,x,y,z,a]=row;if(t<=prev||t<0||t>600||Math.abs(x)>150000||Math.abs(y)>10000||Math.abs(z)>150000||Math.abs(a)>100)return null
  prev=t
 }
 if(d.points[0][0]!==0)return null
 return {application:d.application,schema:1,route:d.route,kind:d.kind,points:d.points.map(p=>p.slice())}
}
function readConvoy48(key){try{return parseConvoy48(localStorage[key])}catch{return null}}
function persistConvoy48(key,d){try{localStorage[key]=JSON.stringify(d);return true}catch{return false}}
function convoyPose48(d,time){
 const a=d?.points;if(!a?.length||!Number.isFinite(time)||time<0||time>a.at(-1)[0])return null
 let lo=0,hi=a.length-1
 while(hi-lo>1){const m=(lo+hi)>>1;if(time<a[m][0])hi=m;else lo=m}
 const p=a[lo],q=a[hi],u=Math.max(0,Math.min(1,(time-p[0])/(q[0]-p[0]||1))),ang=Math.atan2(Math.sin(q[4]-p[4]),Math.cos(q[4]-p[4]));
 return [p[1]+(q[1]-p[1])*u,p[2]+(q[2]-p[2])*u,p[3]+(q[3]-p[3])*u,p[4]+ang*u]
}
function beginConvoy48(){
 if(!tr||mode!=='pause'||lesson)return convoyMenu48('Start an ordinary drive and open Pause first.')
 convoyRec48={trip:tr,origin:null,last:-1,doc:{application:'Yatra Convoy Ghost',schema:1,route:routeIdentity48(tr),kind:state.k,points:[]}}
 resume();notice(L('Recording convoy path · up to 10 minutes','यात्रा रेकर्ड हुँदैछ'))
}
function endConvoy48(note=true){
 const d=convoyRec48?.doc;convoyRec48=null
 if(d?.points.length>=2){const raw=parseConvoy48(JSON.stringify(d));if(raw){convoyPlayer48=raw;persistConvoy48(recordKey48,raw);if(note)notice(L('Convoy path saved locally','यात्रा बचत भयो'));return true}}
 return false
}
function ghostMesh48(kind){
 if(convoyMesh48){convoyMesh48.removeFromParent();convoyMesh48.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}})}
 const g=new T.Group(),dims=[[1.92,2.24,4.6],[2.52,3.45,10.8],[2.5,3.1,8.1]][kind]
 const piece=(width,height,length,x,y,z,opacity,color)=>{const mesh=new T.Mesh(new T.BoxGeometry(width,height,length),new T.MeshBasicMaterial({color,transparent:true,opacity,depthWrite:false}));mesh.position.set(x,y,z);g.add(mesh)}
 const [w,h,l]=dims;piece(w,h*.48,l,0,h*.53,0,.19,0x7fffc9);piece(w*.9,h*.31,l*.83,0,h*.86,0,.28,0xa4fff1)
 for(const x of [-w*.46,w*.46])for(const z of [-l*.31,l*.31])piece(.34,.69,.72,x,.4,z,.34,0x8df6ea)
 piece(w*1.1,.07,.16,0,h+ .2,0,.85,0x00e5cc);g.visible=false;scene.add(g);convoyMesh48=g;return g
}
function playConvoy48(){
 if(!tr||mode!=='pause'||lesson)return convoyMenu48('Start a drive on the matching map before playing a ghost.')
 const doc=readConvoy48(convoyKey48)||convoyGhost48?.doc
 if(!doc)return convoyMenu48('Import a convoy file first.')
 if(doc.route!==routeIdentity48(tr))return convoyMenu48('Imported route '+doc.route+' does not match this drive ('+routeIdentity48(tr)+').')
 convoyGhost48={doc,trip:tr,origin:null};ghostMesh48(doc.kind);resume();notice(L('Ghost started · no collision or shared jobs','गोस्ट यात्रा सुरु'))
}
function stopGhost48(){convoyGhost48=null;if(convoyMesh48)convoyMesh48.visible=false}
function convoyFrame48(r,t,m){
 const rec=convoyRec48;
 if(rec&&(!r||rec.trip!==r||routeIdentity48(r)!==rec.doc.route))endConvoy48(false)
 if(convoyRec48&&mode==='drive'&&r&&m&&Number.isFinite(r.clock)){
  rec.origin??=r.clock;const time=Math.max(0,r.clock-rec.origin);
  if(time>=600||rec.doc.points.length>=maxConvoy48)endConvoy48()
  else if(rec.last<0||time-rec.last>=.5){
   const p=[time,m.position.x,m.position.y,m.position.z,r.yaw].map(x=>Math.round(x*100)/100);
   if(p.every(Number.isFinite)){rec.doc.points.push(p);rec.last=time}
  }
 }
 if(!convoyGhost48)return
 if(!r||convoyGhost48.trip!==r||routeIdentity48(r)!==convoyGhost48.doc.route){stopGhost48();return}
 if(mode!=='drive'){convoyMesh48.visible=false;return}
 convoyGhost48.origin??=r.clock
 const p=convoyPose48(convoyGhost48.doc,r.clock-convoyGhost48.origin)
 if(!p){stopGhost48();return}
 const dist=Math.hypot(m.position.x-p[0],m.position.z-p[2])
 convoyMesh48.visible=dist<350;convoyMesh48.position.set(...p.slice(0,3));convoyMesh48.rotation.y=p[3]
}
function convoyMenu48(note=''){
 const stored=convoyPlayer48||readConvoy48(recordKey48),imported=readConvoy48(convoyKey48)
 grid(L('Offline convoy ghosts','अफलाइन यात्रा गोस्ट'),(note?note+'<br>':'')+'Record, exchange and follow another driver’s path. Not live network play or cooperative jobs. Ghosts have no collision, reward or driver-profile access.<br>Route: '+(imported?.route||'No imported convoy')+' · '+(stored?'Your recording available':'No saved recording'),[
 ...(mode==='pause'&&!lesson?[[convoyRec48?'Recording… · stop and save':'Record current drive',convoyRec48?'endConvoy48();convoyMenu48()':'beginConvoy48()'],...(imported?[[convoyGhost48?'Stop ghost':'Follow imported ghost',convoyGhost48?'stopGhost48();convoyMenu48()':'playConvoy48()']]:[])]:[]),
 ...(stored?[['Export my convoy path','exportConvoy48()']]:[]),['Import another driver’s path','pickConvoy48()'],['Back','if(mode==="pause")console22();else centre31()']])
}
function exportConvoy48(){
 const d=convoyPlayer48||readConvoy48(recordKey48);if(!d)return
 const raw=JSON.stringify(d)
 if(window.YatraFiles){YatraFiles.write(raw);return}
 const url=URL.createObjectURL(new Blob([raw],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='Yatra-convoy.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)
}
function pickConvoy48(){
 if(window.YatraFiles){YatraFiles.read();return}
 const f=document.createElement('input');f.type='file';f.accept='.json,application/json';
 f.onchange=async()=>{const file=f.files[0];if(file)receiveConvoy48(await file.text())};f.click()
}
function receiveConvoy48(raw){
 if(typeof raw!=='string'||!raw.includes('Yatra Convoy Ghost'))return false
 let marker;try{if(raw.length<=1048576)marker=JSON.parse(raw)?.application}catch{}
 if(marker!=='Yatra Convoy Ghost')return false
 const d=parseConvoy48(raw);
 if(!d){convoyMenu48('Invalid convoy file; saved data unchanged.');return true}
 pendingConvoy48=d
 grid(L('Import convoy ghost?','गोस्ट आयात गर्ने?'),d.route+' · '+Math.round(d.points.at(-1)[0])+' simulated seconds. Only an in-game location trace, not a driver save.',[['Cancel','pendingConvoy48=null;convoyMenu48()'],['Import path','confirmConvoy48()']]);return true
}
function confirmConvoy48(){
 if(!pendingConvoy48)return;const d=pendingConvoy48;pendingConvoy48=null
 convoyMenu48(persistConvoy48(convoyKey48,d)?'Ghost imported. Start the matching route.':'Local storage unavailable; ghost not imported.')
}
// Shared doorway animation usable by the legacy and connected route.
function passengerDoorPose48(a,w,step,door,j=0){
 const p=Math.max(0,Math.min(1,a)),approach=Math.min(1,p/.64),climb=Math.max(0,Math.min(1,(p-.64)/.22)),inside=Math.max(0,Math.min(1,(p-.86)/.14))
 const x=-w/2-(3.0+j*.32)*(1-approach)+.37*climb+.45*inside;
 return [x,step*climb,door-(1-approach)*(.56+j*.34)+inside*.30]
}
function legacyBoardFrame48(r,t,m){
 if(!r||isWorld()||mode!=='drive'||freight9()||lesson||!boarding||!r.serviceQueue39)return
 const q=car(),size=r.serviceQueue39
 walkers.forEach(({g,legs},j)=>{
  const actor=boardActor39(j,size,boarding,2.65);g.visible=!!actor;if(typeof boardingLuggage53==='function')boardingLuggage53(g,j,actor,t);if(!actor)return
  const p=passengerDoorPose48(actor.a,q.w,state.k===1?.91:.45,m.userData.door.z,j)
  g.position.copy(m.position).add(new V(...p).applyAxisAngle(new V(0,1,0),r.yaw));g.rotation.y=r.yaw+(actor.leaving?-1:1)*Math.PI/2
  const stride=Math.sin(t*.014+j*.4)*.5;legs[0].rotation.x=stride;legs[1].rotation.x=-stride
 })
}
// Browsers can choose authorized audio files directly. Android keeps its
// existing native document-picker/playlist bridge. No file is uploaded.
const radioObjects48=new Map()
function radioDB48(){return new Promise((resolve,reject)=>{if(!globalThis.indexedDB){reject(Error('Local music storage unavailable'));return}const req=indexedDB.open('YatraLocalMusic48',1);req.onupgradeneeded=()=>req.result.createObjectStore('tracks');req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}
function validMusic48(f){return !!f&&Number.isFinite(f.size)&&f.size>0&&f.size<=32000000&&/\.(mp3|m4a|ogg|wav|aac|flac|opus)$/i.test(f.name||'')}
/** only blob URL generated on-device, never accept external URL from playlist */
function radioTrack48(source){return radioObjects48.get(source)||null}
async function restoreSongs48(){
 if(window.YatraRadio)return;
 try{const db=await radioDB48();const entries=await new Promise((resolve,reject)=>{
  const req=db.transaction('tracks','readonly').objectStore('tracks').openCursor();const rows=[];
  req.onerror=()=>reject(req.error);req.onsuccess=()=>{const c=req.result;if(!c){resolve(rows);return}if(/^song:[a-f0-9-]+$/.test(c.key)&&c.value?.blob instanceof Blob&&typeof c.value.name==='string')rows.push([c.key,c.value]);c.continue()}
 });db.close()
 for(const [k,url] of radioObjects48)URL.revokeObjectURL(url);radioObjects48.clear()
 const tracks=entries.slice(0,500).map(([k,v])=>{radioObjects48.set(k,URL.createObjectURL(v.blob));return {name:v.name,src:k}})
 songs14=tracks;stations13.splice(firstSong21,Infinity,...tracks.map(t=>t.name))
 try{localStorage.yatraTracks14=JSON.stringify(tracks)}catch{}
 if(mode==='drive'&&tab14==='local'&&!$('tuner13').hidden)tabs14('local')
 }catch{}
}
function pickBrowserMusic48(folder=false){
 const f=document.createElement('input');f.type='file';f.accept='audio/*,.mp3,.m4a,.ogg,.wav,.aac,.flac,.opus';f.multiple=true;if(folder)f.webkitdirectory=true;
 f.onchange=async()=>{
  const files=[...f.files].filter(validMusic48).slice(0,Math.max(0,500-songs14.length));let bytes=0
  const rows=[];for(const file of files){if(bytes+file.size>100000000)break;bytes+=file.size;const key='song:'+(globalThis.crypto?.randomUUID?.()||Math.round(performance.now()*1000).toString(16)+'-'+Math.random().toString(16).slice(2));rows.push([key,{name:file.name.slice(0,180),blob:file.slice(0,file.size,file.type)}])}
  if(!rows.length){status14='No supported audio or playlist full';syncRadio13();return}
  try{const db=await radioDB48();await new Promise((resolve,reject)=>{
  const tx=db.transaction('tracks','readwrite');tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);for(const [k,v] of rows)tx.objectStore('tracks').put(v,k)
  });db.close();await restoreSongs48();tab14='local';status14='Playlist · '+songs14.length+' local tracks';syncRadio13();tabs14('local')}
  catch{status14='Could not save local tracks';syncRadio13()}
 };f.click()
}
async function clearBrowserMusic48(){
 if(window.YatraRadio)return
 try{const db=await radioDB48();await new Promise((resolve,reject)=>{const tx=db.transaction('tracks','readwrite');tx.objectStore('tracks').clear();tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error)});db.close()
 for(const url of radioObjects48.values())URL.revokeObjectURL(url);radioObjects48.clear()
 }catch{status14='Could not delete browser music files';syncRadio13()}
}
function radioCredits48(tab,list){
 if(tab==='yt')return
 const info=document.createElement('small');info.style.cssText='display:block;padding:7px;line-height:1.3;color:#cfebea';
 info.textContent=tab==='local'?'Choose recordings you own or have permission to play. Files stay on this device.':tab==='offline'?'Original generated instrumental game loops, not authentic recorded Nepali songs.':'Live station streams remain with their original broadcasters; station availability varies. Streams are not copied or bundled.'
 list.append(info)
}
document.addEventListener('DOMContentLoaded',restoreSongs48)
// Visual seating fills as the doorway service proceeds, without modifying the
// manifest, passenger count, loading duration, fares or saved trip state.
function seatFlow48(plan,h,duration){
 if(!plan||!(h>0&&duration>0))return null
 const frac=Math.max(0,Math.min(1,1-h/duration)),out=Math.max(0,Math.min(64,plan.leave||0)),inside=Math.max(0,Math.min(64,plan.board||0)),split=out&&inside?.43:out?1:0
 const gone=out&&split?Math.min(out,Math.floor(out*frac/split+1e-8)):0
 // First reaching the doorway/step, then filling progressively.
 const progress=Math.max(0,Math.min(1,(frac-split)/Math.max(.01,1-split)))
 const arrived=Math.min(inside,Math.floor(inside*Math.max(0,Math.min(1,(progress-.2)/.8))))
 return {gone,arrived,progress}
}
function boardingSeats48(r,group){
 if(!r||!group||freight9()||r.free||lesson||mode!=='drive')return
 const h=r.handling||boarding;if(!(h>0)||!r.serviceQueue39)return
 const duration=r.handling?(r.span32||2.6):2.65,plan=r.serviceQueue39,flow=seatFlow48(plan,h,duration)
 if(!flow)return
 const cap=group.children.length,c=r.contract,old=r.loaded?(r.seats15||[]).map(p=>p):[]
 // Use actual assigned seats wherever known; departures on a route line
 // leave only at their target stop. For legacy saves use the visible count.
 let filled=new Set(old.map(p=>p.seat39).filter(j=>Number.isInteger(j)&&j>=0&&j<cap))
 if(r.loaded&&!filled.size){for(let j=0;j<Math.min(cap,passengerCount39(r));j++)filled.add(j)}
 let leaving=c?.line28&&old.length?old.filter(p=>p.to39===c.index).map(p=>p.seat39):[...filled]
 if(flow.gone>leaving.length)leaving=[...filled]
 for(const seat of leaving.slice(0,flow.gone))filled.delete(seat)
 const newcomers=new Set()
 for(let j=0;j<flow.arrived;j++){
  const seq=(r.seatSerial39||0)+j+1,seed=seq+Math.abs((state.done||0)*11+(modelID()||0)*3)
  const seat=pickSeat39(cap,filled,seed,state.k===1);if(seat<0)break;filled.add(seat);newcomers.add(seat)
 }
 group.visible=filled.size>0
 for(const [j,node] of group.children.entries()){
  node.visible=filled.has(j)
  if(newcomers.has(j)){node.position.x=0;node.position.z=0;node.position.y=.025*Math.sin(Math.PI*flow.progress)}
 }
}

;
// controls48.js
// Optional 4.1 control, sandbox, photo, replay and route-mod features.
// Simulation frame recorder is explicit opt-in, in-memory, no microphone,
// camera, network, system screen, or background recording.
const sandboxSlot48=70,sandboxCash48=1000000000;
function sandboxFunds48(){
 if(profile!==sandboxSlot48||lesson)return;
 state.sandbox48=true;state.cash=sandboxCash48;
 // Reacquire any sold practice vehicle; the sandbox roster stays unlocked.
 for(let i=0;i<catalogue.length;i++)if(!state.owned[i])state.owned[i]={active:true,used:false,due:0,meters:0,jobs:0,paint:0};
}
function initSandbox48(){
 if(profile!==sandboxSlot48)return;
 if(!state.sandbox48) {
  state.owned=catalogue.map(()=>({active:true,used:false,due:0,meters:0,jobs:0,paint:0}));
  state.sandbox48=true;state.trip=null;state.free=true;
 }
 // The distinct slot can never mutate career saves.
 sandboxFunds48();
}
function sandboxReturnSlot48(){
 const n=Number(localStorage.yatraCareer48);
 return [0,1,2].includes(n)?n:0;
}
function sandboxSwitch48(enter){
 if(mode!=='menu')return;
 if(enter&&profile!==sandboxSlot48){
  if(![0,1,2].includes(profile))return;
  save();localStorage.yatraCareer48=String(profile);
  localStorage.driverSlot=String(sandboxSlot48);location.reload();
 }else if(!enter&&profile===sandboxSlot48){
  save();localStorage.driverSlot=String(sandboxReturnSlot48());location.reload();
 }
}
function sandboxMenu48(){
 const active=profile===sandboxSlot48;
 grid(active?'Sandbox · no career spending':'Sandbox practice',
  active?'All vehicles available, virtual funds replenish when saved. Your career remains in its original driver slot. Sandbox progress stays in a separate profile.':'All 24 vehicle models and unlimited practice funds without touching your career job, fleet, or money. The current career shift can be resumed when you return.',[
   ...(mode==='menu'?[[active?'Return to career profile':'Enter separate sandbox','sandboxSwitch48('+(!active)+')']]:[['Return to garage first','garageHome39()']]),
   ['Back','main35()']
  ]);
}
function sandboxHome48(){
 if(profile===sandboxSlot48){
  $('wallet').textContent='SANDBOX · ∞ NPR';
  $('menu').querySelector('small').textContent='YATRA · SANDBOX / PRACTICE';
 }
}
const axisClamp48=(v,lo=-1,hi=1)=>Number.isFinite(v)?Math.max(lo,Math.min(hi,v)):0;
function analog48(raw,dead=.13,gain=1){
 const v=axisClamp48(raw),d=axisClamp48(dead,.05,.30);
 return Math.sign(v)*Math.min(1,Math.max(0,Math.abs(v)-d)/(1-d)*axisClamp48(gain,.5,2));
}
function padSample48(pad,dead=.13,gain=1){
 const b=i=>axisClamp48(pad?.buttons?.[i]?.value??(pad?.buttons?.[i]?.pressed?1:0),0,1);
 const x=axisClamp48(pad?.axes?.[0]);
 return {turn:-analog48(Math.abs(x)>dead?x:b(15)-b(14),dead,gain),gas:Math.max(b(7),b(0)),brake:Math.max(b(6),b(1)),keys:[2,3,4,5,10,9].map(i=>b(i)>.5)};
}
let webPad48=false,padPrevious48=[],padIndex48=-1,padFrameAt48=-Infinity,awaitNeutral48=true;
function releasePad48(){
 if(webPad48){padTurn=0;padGas=padBrake=false;padLevel9=[1,1]}
 webPad48=false;padPrevious48=[];padIndex48=-1;awaitNeutral48=true;
}
function browserPad48(t){
 if(typeof wheelFrame50==="function"&&wheelFrame50(t))return;
 // Android uses its native hardware-event bridge; no duplicate browser polling.
 if(window.YatraFiles||!navigator.getGamepads)return;
 if(document.hidden||(!['drive','pause'].includes(mode))||lesson){releasePad48();return}
 if(t-padFrameAt48<24)return;
 padFrameAt48=t;
 let pad;try{pad=Array.from(navigator.getGamepads()).find(p=>p?.connected&&p.mapping==='standard')}catch{return releasePad48()}
 if(!pad){releasePad48();return}
 if(padIndex48!==pad.index){releasePad48();padIndex48=pad.index}
 const v=padSample48(pad,[.07,.13,.21][state.padDead48??1]??.13,[.72,1,1.28][state.padGain48??1]??1)
 const neutral=!v.gas&&!v.brake&&!v.turn&&!v.keys.some(Boolean);
 if(awaitNeutral48){if(neutral){awaitNeutral48=false;padPrevious48=v.keys}return}
 const edge=v.keys.map((x,i)=>x&&!padPrevious48[i]);padPrevious48=v.keys;webPad48=true;
 if(edge[5]){if(mode==='drive')pause();else if(mode==='pause')resume();awaitNeutral48=true;return}
 if(mode!=='drive'){padGas=padBrake=false;padTurn=0;awaitNeutral48=true;return}
 padTurn=v.turn;padGas=v.gas>.12;padBrake=v.brake>.12;padLevel9=[v.gas,v.brake];
 if(edge[0])board();if(edge[1])view();if(edge[2])reverse();if(edge[3])honk();if(edge[4])handbrake();
}
function controlFrame48(t){browserPad48(t);if(clip48.active&&mode!=='drive')clip48.active=false}
function controlSetup48(){
 grid('Controls & cameras','Customize touch, steering and camera settings. Browser gamepads use standard mapping: left stick/D-pad; RT/A gas, LT/B brake, X board, Y view, LB reverse, RB horn, L3 parking brake, Start pause. Android retains its native controller bridge.',[
  ['Steering calibration & response','controlMenu31()'],
 ...(typeof wheelMenu50==='function'&&!window.YatraFiles?[['Steering wheel / pedals','wheelMenu50()']]:[]),
  ...(mode==='pause'?[['Drag, resize pedals & wheel','editor()']]:[]),
  ['Standard controls','controlLayout48(0)'],['Larger pedals','controlLayout48(1)'],['Compact controls','controlLayout48(2)'],
  ['Browser gamepad dead zone · '+[7,13,21][state.padDead48??1]+'%',"cycleControl48('padDead48')"],
  ['Browser gamepad sensitivity · '+['Soft','Balanced','Direct'][state.padGain48??1],"cycleControl48('padGain48')"],
  ['Chase distance · '+Number(state.view11||1).toFixed(1)+"×",'cycleChase48()'],
  ['Cab camera FOV · '+(state.fov||57)+'°','cycleFov48()'],
  ['Back','main35()']
 ]);
}
function cycleControl48(k){if(!['padDead48','padGain48'].includes(k))return;state[k]=((state[k]??1)+1)%3;save();controlSetup48()}
function cycleChase48(){state.view11=state.view11>=1.29?.8:Math.round(((state.view11||1)+.1)*10)/10;save();controlSetup48()}
function cycleFov48(){state.fov=state.fov>=75?45:Math.min(75,(state.fov||57)+5);save();controlSetup48()}
function controlLayout48(i){
 if(![0,1,2].includes(i))return;
 const size=[1,1.16,.84][i];
 for(const id of ['drive','steer','dial'])state.layout[id]=[0,0,size];
 applyLayout();save();controlSetup48();
}
// Bounded, purely data-driven route additions: relative 0..618 existing
// Valley stop numbers only. No downloadable JS, URLs, HTML, external assets,
// route geometry injection or ability to change career cash or ownership.
function routeMod48(raw,maxStops=619){
 if(typeof raw!=='string'||raw.length>8192)return null;
 let d;try{d=JSON.parse(raw)}catch{return null}
 if(!d||typeof d!=='object'||Array.isArray(d)||Object.keys(d).some(k=>!['application','schema','name','via'].includes(k))||d.application!=='Yatra Route Mod'||d.schema!==1||
    typeof d.name!=='string'||!/^[- A-Za-z0-9]{1,40}$/.test(d.name)||!d.name.trim()||
    !Array.isArray(d.via)||d.via.length<2||d.via.length>16||
    !d.via.every((n,i)=>Number.isInteger(n)&&n>=0&&n<maxStops&&(!i||n!==d.via[i-1])))return null;
 return {name:d.name.trim(),via:[...d.via]};
}
function routeMods48(){
 const a=state.routeMods48;
 return Array.isArray(a)?a.slice(0,12).flatMap(m=>{
  const v=routeMod48(JSON.stringify({application:'Yatra Route Mod',schema:1,name:m?.name,via:m?.via}),lots.length-first27);
  return v?[v]:[];
 }):[];
}
function modMenu48(note=''){
 const mods=routeMods48();
 grid('Community route presets',(note?note+'<br>':'')+'Local JSON route mods use existing Valley stops (up to 16 per route). No executable scripts. Example: <code>{"application":"Yatra Route Mod","schema":1,"name":"City tour","via":[27,36,120,155]}</code>.<br>Start with no active shift.',[
   ...mods.map((m,i)=>[m.name+' · '+m.via.length+' stops'+(state.trip?' (end shift first)':''),'launchMod48('+i+')']),
   ...(mode==='menu'&&typeof beginRouteBuilder49==='function'?[[L('Build new route','नयाँ मार्ग बनाउनुहोस्'),'beginRouteBuilder49()'],...mods.flatMap((m,i)=>[[L('Edit · ','सम्पादन · ')+m.name,'beginRouteBuilder49('+i+')'],[L('Export · ','सार्नुहोस् · ')+m.name,'exportMod49('+i+')']])]:[]),
   ['Import route JSON','pickMod48()'],...mods.map((m,i)=>['Remove · '+m.name,'removeMod48('+i+')']),
   ['Back','main35()']
 ]);
}
function receiveMod48(raw){
 if(typeof raw!=='string'||!/["']Yatra Route Mod["']/.test(raw.slice(0,8192)))return false;
 const m=routeMod48(raw,lots.length-first27);
 if(!m){modMenu48('Invalid route mod. No changes made.');return true}
 if(mode!=='menu'){modMenu48('Import from the garage. No changes made.');return true}
 const mods=routeMods48();
 if(mods.length>=12&&!mods.some(v=>v.name===m.name)){modMenu48('12 routes already stored. Remove one first.');return true}
 state.routeMods48=mods.filter(v=>v.name!==m.name).concat(m);save();modMenu48('Route imported locally.');return true;
}
function pickMod48(){
 if(mode!=='menu')return modMenu48('Open the garage to import.');
 if(window.YatraFiles)return YatraFiles.read();
 const f=document.createElement('input');f.type='file';f.accept='.json,application/json';f.onchange=async()=>{
  if(!f.files.length)return;
  if(f.files[0].size>8192)return modMenu48('File is too large.');
  try{if(!receiveMod48(await f.files[0].text()))modMenu48('Not a route preset.')}catch{modMenu48('Could not read route preset.')}
 };f.click()
}
function removeMod48(i){
 const mods=routeMods48();if(!mods[i])return;
 grid('Remove custom route?',mods[i].name,[['Keep','modMenu48()'],['Remove','confirmRemoveMod48('+i+')']])
}
function confirmRemoveMod48(i){
 const mods=routeMods48();if(!mods[i])return;mods.splice(i,1);state.routeMods48=mods;save();modMenu48()
}
function launchMod48(i){
 if(mode!=='menu'||state.trip)return modMenu48('End current shift before starting another route.');
 const m=routeMods48()[i];if(!m)return;
 if(!canDrive41())return vehicle35(modelID());
 for(let i=1;i<m.via.length;i++){
  const a=lots[first27+m.via[i-1]],b=lots[first27+m.via[i]],p=path27(...junctions[a.id],b.id);
  if(!p.seq?.length||p.seq.at(-1)!==b.id||!Number.isFinite(p.distance))return modMenu48('Two stops are not connected on this map.');
 }
 go27(m.via[0],m.via[1],false,0,m.via.slice(1).map(n=>first27+n))
}
// Local opt-in dashcam captures exactly the simulated game canvas, max 60s,
// 2 fps, 320px wide. No audio, no capture of other apps or the real camera.
const clip48={active:false,frames:[],last:-Infinity,trip:null,canvas:null,duration:60};
let photoPending48=false,picture48='',replayTimer48=0;
function appendReplay48(frames,frame,limit=120){
 if(!frame||![frame.t,frame.x,frame.z,frame.speed].every(Number.isFinite))return false;
 if(frames.length&&frame.t<=frames.at(-1).t)return false;
 frames.push(frame);if(frames.length>limit)frames.shift();
 return true;
}
function canvasJpeg48(width,quality=.72){
 const source=renderer.domElement;
 if(!source.width||!source.height)return '';
 const cv=minCaptureCanvas48(width,source.width,source.height),ctx=cv.getContext('2d');
 ctx.drawImage(source,0,0,cv.width,cv.height);
 return cv.toDataURL('image/jpeg',quality);
}
function minCaptureCanvas48(width,w,h){
 const cv=clip48.canvas??=document.createElement('canvas');
 const cw=Math.min(width,w),ch=Math.max(1,Math.round(cw*h/w));
 if(cv.width!==cw)cv.width=cw;if(cv.height!==ch)cv.height=ch;return cv;
}
function recordFrame48(t){
 if(photoPending48&&photo&&mode==='pause'){
  photoPending48=false;
  try{picture48=canvasJpeg48(1280,.9);requestAnimationFrame(photoPreview48)}catch{notice('Photo capture unavailable on this device')}
 }
 if(!clip48.active||mode!=='drive'||clip48.trip!==tr||document.hidden)return;
 if(t-clip48.last<500)return;
 clip48.last=t;
 try{
  const image=canvasJpeg48(320,.6);
  if(!image.startsWith('data:image/jpeg'))throw Error('capture');
  appendReplay48(clip48.frames,{t,x:tr.x,z:-tr.s,speed:Math.abs(tr.v)*3.6,image});
  if(clip48.frames.length>=120){clip48.active=false;notice('Dashcam clip complete · Pause → Replay')}
 }catch{clip48.active=false;notice('Dashcam capture unavailable')}
}
function beginClip48(){
 if(mode!=='pause'||!tr)return;
 clip48.frames=[];clip48.active=true;clip48.last=-Infinity;clip48.trip=tr;resume();
 notice('Simulation dashcam ON · 60 seconds maximum')
}
function replayMenu48(){
 clearInterval(replayTimer48);replayTimer48=0;clip48.active=false;
 grid('Replay & photo',clip48.frames.length?clip48.frames.length+' recorded frames · '+((clip48.frames.length-1)*.5).toFixed(1)+' sec approximately. Clip stays in memory until restart.':'No recorded clip. Record from a paused drive; the clip captures the simulation only, without audio. 60 second maximum.',[
  ...(mode==='pause'?[[clip48.frames.length?'Replace clip and drive':'Record next 60 seconds','beginClip48()'],['Photo mode','photoStart()']]:[]),
  ...(clip48.frames.length?[['Play / scrub clip','replayView48()'],['Clear clip','clip48.frames=[];replayMenu48()']]:[]),
  ['Back','main35()']
 ]);
}
function replayView48(){
 clearInterval(replayTimer48);replayTimer48=0;const frames=clip48.frames;if(!frames.length)return replayMenu48();
 grid('Recorded simulation clip','<img id="replayImage48" alt="Recorded driving frame" style="width:100%;max-height:34vh;object-fit:contain"><p id="clipLabel48"></p><input id="clipSeek48" aria-label="Replay position" type="range" min="0" max="'+(frames.length-1)+'" value="0" style="width:100%">',[
  ['Play / stop','toggleReplay48()'],['Back','replayMenu48()']
 ]);$('clipSeek48').oninput=()=>showReplay48(+$('clipSeek48').value);showReplay48(0)
}
function showReplay48(i){
 const frame=clip48.frames[i],el=$('replayImage48');if(!el||!frame)return;
 el.src=frame.image;$('clipSeek48').value=i;
 $('clipLabel48').textContent=(i+1)+' / '+clip48.frames.length+' · '+Math.round(frame.speed)+' km/h · '+((frame.t-clip48.frames[0].t)/1000).toFixed(1)+' sec'
}
function toggleReplay48(){
 if(replayTimer48){clearInterval(replayTimer48);replayTimer48=0;return}
 if(+$('clipSeek48').value>=clip48.frames.length-1)showReplay48(0);
 replayTimer48=setInterval(()=>{
  const el=$('clipSeek48');if(!el||$('dialog').hidden||mode==='drive'){clearInterval(replayTimer48);replayTimer48=0;return}
  const i=+el.value+1;if(i<clip48.frames.length)showReplay48(i);else{clearInterval(replayTimer48);replayTimer48=0}
 },500)
}
function requestPhoto48(){if(photo&&mode==='pause')photoPending48=true}
function photoPreview48(){
 if(!picture48||mode!=='pause'||!photo)return;
 grid('Photo preview','<img id="photoPreview48" alt="Captured in-game photo" style="width:100%;max-height:55vh;object-fit:contain"><br>'+ (window.YatraFiles?'Photo preview stays in game; Android image-file export is not supported by this build.':'Save the JPEG using the download button.'),[
  ...(window.YatraFiles?[]:[['Download JPEG','savePhoto48()']]),
  ['Return to photo mode','closePanel()'],['Return to game','resume()']
 ]);$('photoPreview48').src=picture48;
}
function savePhoto48(){
 if(!picture48||window.YatraFiles)return;
 const a=document.createElement('a');a.href=picture48;a.download='Yatra-photo.jpg';a.click()
}
function controlsRows48(){return [
 ['Controls & cameras','controlSetup48()'],['Replay & photo','replayMenu48()'],['Community route presets','modMenu48()'],
 [profile===sandboxSlot48?'Leave sandbox mode':'Sandbox mode','sandboxMenu48()']
]}
function initControls48(){
 initSandbox48();
 const p=$('photoTools'),b=document.createElement('button');b.textContent='📷';b.title='Capture photo';b.onclick=requestPhoto48;p.prepend(b);
 addEventListener('gamepaddisconnected',releasePad48);
 addEventListener('blur',()=>{releasePad48();clip48.active=false});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){releasePad48();clip48.active=false}})
}

;
// parking48.js
// Four private practice exercises; never touches money, mileage, or a live trip.
const parkCourses48=[
 {name:'Warehouse · left approach',offset:-2.45,clear:.83,angle:0},
 {name:'Warehouse · right approach',offset:2.45,clear:.83,angle:0},
 {name:'Narrow-bay challenge',offset:-3.2,clear:.39,angle:-.10},
 {name:'Offset approach · cones',offset:3.5,clear:.55,angle:.13}
];
function parkCourse48(i){return parkCourses48[Number.isInteger(i)&&i>=0&&i<parkCourses48.length?i:0]}
function parkObstacle48(y,x,z,w,d){
 if(![y.x,y.z,y.yaw,y.len,y.halfWidth,x,z,w,d].every(Number.isFinite)||w<=0||d<=0)return false;
 const C=Math.cos(y.yaw),S=Math.sin(y.yaw),dx=x-y.x,dz=z-y.z,a=y.halfWidth,b=y.len*.5;
 return Math.abs(dx)<=w+a*Math.abs(C)+b*Math.abs(S)&&Math.abs(dz)<=d+a*Math.abs(S)+b*Math.abs(C)&&
 Math.abs(dx*C-dz*S)<=a+w*Math.abs(C)+d*Math.abs(S)&&Math.abs(dx*S+dz*C)<=b+w*Math.abs(S)+d*Math.abs(C);
}
function parkCones48(y){
 const len=y.len+1.9,points=[];
 for(const side of [-1,1])for(let i=0;i<5;i++)points.push([side*(y.width+.54),17.6-i*len*.24,.235,.235]);
 if(y.offset===3)points.push([-3.9,5,.24,.24],[3.9,5,.24,.24]);
 return points;
}
function parkIsClear48(y){
 if(![y.x,y.z,y.yaw,y.len,y.halfWidth].every(Number.isFinite))return false;
 const C=Math.abs(Math.cos(y.yaw)),S=Math.abs(Math.sin(y.yaw)),bx=y.halfWidth*C+y.len*.5*S,bz=y.halfWidth*S+y.len*.5*C;
 if(y.z+bz>18.38||y.z-bz< -18.38||Math.abs(y.x)+bx>18.55)return false;
 if(parkObstacle48(y,-13.22,13,3.8,1.05)||parkObstacle48(y,13.22,13,3.8,1.05))return false;
 return !parkCones48(y).some(p=>parkObstacle48(y,...p));
}
function parkComplete48(y){
 const course=parkCourse48(y.offset),xTol=Math.min(.58,course.clear*.75),rotTol=y.offset>=2?.07:.096;
 return !!y.backed&&Math.abs(y.x)<xTol&&Math.abs(y.z-y.goal)<.76&&Math.abs(y.yaw)<rotTol&&Math.abs(y.v)<.084&&parkIsClear48(y);
}
function parkingMenu48(){
 if(state.trip||mode!=='menu')return busy32();
 grid(L('Parking academy','पार्किङ अभ्यास'),L('Choose four reverse-parking courses. Cone contacts add practice time, not career fines. Your best time is stored per course.','चार अभ्यास छान्नुहोस्। कोनमा ठोक्किँदा अभ्यास समय बढ्छ।'),
 [...parkCourses48.map((c,i)=>[c.name+(state.parkRecords48?.[i]!=null?' · '+(state.parkRecords48[i]/10).toFixed(1)+' s':''),'startYard32(1,'+i+')']),
 [L('Back','फर्कनुहोस्'),'expansionMenu48()']]);
}

;
// expansion48.js
// Compact entry point for newly added feature groups. Existing menus retained.
function expansionMenu48(){
 const active=mode==='pause'||mode==='drive', rows=[];
 const add=(label,fn)=>{if(typeof window[fn]==='function')rows.push([label,fn+'()'])}
 if(!state.trip&&!active){add(L('Parking academy','पार्किङ अभ्यास'),'parkingMenu48');add(L('Trailer coupling practice','ट्रेलर अभ्यास'),'startTrailer49')}
 add(L('Road conditions & maintenance','सडकको अवस्था'),'roadConditionMenu49')
 add(L('Vehicle dynamics & setup','सवारीको चाल र सेटिङ'),'driveSetup48')
 add('Mode-specific difficulty and traffic','driveModes52')
 if(active){add(L('Cabin comfort and vehicle controls','क्याबिन नियन्त्रण'),'cabinMenu48');add(L('On-site services & assistance','सडक सेवा'),'facilityMenu49')}
 if(!state.trip&&mode==='menu')add(L('Transport business and driver tools','यातायात व्यवसाय'),'businessMenu48')
 add(L('Traffic challans','ट्राफिक जरिवाना'),'challanMenu48')
 add(L('Fuel and charge receipts','इन्धन रसिद'),'stationLedger48')
 if(active&&state.trip?.cargo48)add(L('Cargo manifest','माल विवरण'),'cargoMenu48')
 add(L('Recorded voice and audio options','रेकर्ड गरिएको आवाज'),'voiceMenu20')
 add(L('Convoy exchange · offline','अफलाइन कन्भोय'),'convoyMenu48')
 if(!window.YatraFiles)add('Live convoy · local network prototype','convoyMenu50')
 if(typeof serviceHomeRows50==='function')rows.push(...serviceHomeRows50())
 if(typeof freightPauseRows50==='function')rows.push(...freightPauseRows50())
 if(typeof controlsRows48==='function')rows.push(...controlsRows48())
 rows.push([L('Back','फर्कनुहोस्'),'main35()'])
 grid(L('Yatra 4.4 · Transport Empire','यात्रा ४.४ · व्यवसाय'),L('Extra driving, training, vehicle and career tools. Existing shifts and saves are preserved.','नयाँ सवारी, अभ्यास, करियर र ड्राइभिङ सुविधा।'),rows)
}
function businessMenu48(){
 if(mode!=='menu'||state.trip)return busy32()
 const options=[['Special contracts','specialBoard48'],['Driver statistics','statsMenu48'],['Class assessments','assessment48'],['Used vehicle auctions','auctionList48'],['Vehicle resale','resaleList48'],['Company facilities','facilities48'],['Registration and finance','docsMenu48']]
 grid(L('Career expansion','करियर विस्तार'),L('In-game business, contracts and driver progress.','खेलभित्रको व्यवसाय र चालक प्रगति।'),[...options.filter(([,f])=>typeof window[f]==='function').map(([t,f])=>[t,f+'()']),[L('Back','फर्कनुहोस्'),'expansionMenu48()']])
}

;
// roadCondition49.js
// Yatra 4.2 simulated road history. These are game estimates, never real
// surveyed pavement data, real closure notices or offline wall-clock weather.
const roadHistoryLimit49=96,roadClearLimit49=64,roadAgeLimit49=1e9;
const clampRoad49=(x,lo,hi)=>Math.max(lo,Math.min(hi,Number.isFinite(x)?x:lo));
const roadKeyPattern49=/^(r:(?:[0-9]|1[01]):[0-9]{1,4}|m:(?:0|1|3|5):[0-9]{1,6})$/;
const roadEventKey49=/^r:(?:[1-9]|1[01]):[0-9]{1,6}$/;
const historyAge49=x=>Number.isFinite(x)&&x>=0&&x<=roadAgeLimit49;
function validRoadConditions49(s){
 const h=s?.roadConditions49;
 if(h==null)return true;
 if(!h||typeof h!=='object'||Array.isArray(h)||!Array.isArray(h.rows)||!Array.isArray(h.clear)||h.rows.length>roadHistoryLimit49||h.clear.length>roadClearLimit49)return false;
 const seen=new Set(),seenClear=new Set();
 for(const e of h.rows){
  if(!e||typeof e.key!=='string'||!roadKeyPattern49.test(e.key)||seen.has(e.key)||!historyAge49(e.at)||!Number.isFinite(e.wear)||e.wear<0||e.wear>1||!Number.isInteger(e.repairs)||e.repairs<0||e.repairs>9999)return false;
  seen.add(e.key)
 }
 for(const e of h.clear){
  if(!e||typeof e.key!=='string'||!roadEventKey49.test(e.key)||seenClear.has(e.key)||!historyAge49(e.until))return false;
  seenClear.add(e.key)
 }
 return true;
}
function history49(s){
 if(s.roadConditions49==null||!validRoadConditions49(s))s.roadConditions49={rows:[],clear:[]};
 return s.roadConditions49;
}
function hashRoad49(k){
 let n=2166136261;
 for(let i=0;i<k.length;i++)n=Math.imul(n^k.charCodeAt(i),16777619);
 return (n>>>0)/4294967296;
}
function baseWear49(key){return .10+.34*hashRoad49(key)}
function ageRoad49(s,r){
 const h=typeof businessAge46==='function'?businessAge46(s,r):s.businessAge46;
 return clampRoad49(h,0,roadAgeLimit49);
}
function wearAdvance49(wear,elapsed,season,rain,moving){
 // Simulated hours are accelerated; the measured variables are bounded.
 // Monsoon / standing water increase erosion, dry seasons do so more slowly.
 // Up to 14 game days are accrued when a previously visited segment is revisited.
 const seasonRate=[.0009,.0015,.0042,.0007,.0019][season]??.0009;
 const aging=clampRoad49(elapsed,0,14*24)*(seasonRate+clampRoad49(rain,0,1)*.0024);
 return clampRoad49(wear+aging+(moving?.0006:0),0,1);
}
function touchWear49(s,key,age,season,rain,moving){
 if(!roadKeyPattern49.test(key))return null;
 const h=history49(s),i=h.rows.findIndex(e=>e.key===key);
 const e=i<0?{key,wear:baseWear49(key),at:age,repairs:0}:h.rows.splice(i,1)[0];
 e.wear=wearAdvance49(e.wear,Math.max(0,age-e.at),season,rain,moving);
 e.at=Math.max(e.at,age);
 h.rows.push(e);
 if(h.rows.length>roadHistoryLimit49)h.rows.shift()
 return e;
}
function regionKey49(id,at){
 if(!Number.isInteger(id)||id<0||id>11||!Number.isFinite(at)||at<0||at>150000)return null;
 return 'r:'+id+':'+Math.floor(at/500);
}
function roadPosition49(r){
 if(!r||!Number.isFinite(r.s)||!Number.isFinite(r.x))return null;
 if(r.network&&isWorld()){
  // Locate on the current graph plus current deck; do not create records
  // for ditches, pavements, garages or vehicles far from the road line.
  let q;
  try{q=locate(r.x,-r.s)}catch{return null}
  if(!q?.e||!Number.isFinite(q.d)||!Number.isFinite(q.s))return null;
  const e=q.e,w=Number.isFinite(e.w)?e.w:e.narrow?4.7:7.8;
  if(q.d>w||!Number.isInteger(e.i)||e.i<0||e.i>999999||!Number.isFinite(e.l)||e.l<5)return null;
  const scale=e.x>=1160&&[1,3,5].includes(mapScale31)?mapScale31:0;
  return {key:'m:'+scale+':'+e.i,edge:e,along:q.s,width:w};
 }
 const k=regionKey49(roadKind,r.s);
 if(!k||Math.abs(r.x-X(r.s))>5.4)return null;
 return {key:k,at:Math.floor(r.s/500)*500,along:r.s%500,width:5.4};
}
let roadCache49=new WeakMap();
function roadMode49(r){
 return !!r&&typeof r==='object'&&mode==='drive'&&!lesson&&!state.assist33&&state.drive48!==false;
}
function stepRoadCondition49(r,dt,rain=0){
 if(!roadMode49(r))return;
 let c=roadCache49.get(r);
 if(c&&Number.isFinite(r.clock)&&r.clock<c.next)return;
 const pos=roadPosition49(r),clock=Number.isFinite(r.clock)?r.clock:0;
 if(!pos){roadCache49.set(r,{next:clock+.75,wear:0});return}
 const age=ageRoad49(state,r),season=typeof activeSeason46==='function'?activeSeason46():0;
 const e=touchWear49(state,pos.key,age,season,rain,Math.abs(r.v||0)>.7);
 if(e)roadCache49.set(r,{...pos,wear:e.wear,repairs:e.repairs,next:clock+.75});
}
function roadWear49(r){
 if(!roadMode49(r))return 0;
 return clampRoad49(roadCache49.get(r)?.wear,0,1);
}
function roadGripFactor49(r){
 // Safe lower bound. Never block acceleration or impose extra fines.
 return 1-.19*roadWear49(r);
}
function roadDip49(r,q,v,side,axle){
 const wear=roadWear49(r);
 if(wear<.14||!Number.isFinite(v)||!Number.isFinite(q?.l)||!Number.isFinite(r.wheelDist))return 0;
 const p=r.wheelDist+axle*q.l*.36,phase=Math.sin(p*.99+side*1.38)+.47*Math.sin(p*2.69-side*.72);
 return clampRoad49(phase*.034*wear**1.4*clampRoad49(v*.22,0,1),-.05,.05)
}
function routeEventKey49(id,at){
 if(!Number.isInteger(id)||id<1||id>11||!Number.isInteger(at)||at<420||at>150000)return null;
 return 'r:'+id+':'+at;
}
function persistentSeed49(s,r,id){
 // Same corridor and accelerated game week yield the same plan. Never use
 // actual calendar time or reset active trips that already have a plan.
 const week=Math.floor(ageRoad49(s,r)/168);
 return (0x714a639d^Math.imul(id,0x46013f)^Math.imul(week,0xdeb3187))|0;
}
function clearedEvent49(s,r,id,at){
 const key=routeEventKey49(id,at),h=s?.roadConditions49;
 if(!key||!h||!Array.isArray(h.clear))return false;
 const e=h.clear.find(x=>x?.key===key);
 return !!e&&historyAge49(e.until)&&ageRoad49(s,r)<e.until;
}
function persistRepair49(s,r,id,e){
 if(!e||!['maintenance','construction','diversion','landslide','flood'].includes(e.kind))return false;
 const key=routeEventKey49(id,e.s),segment=regionKey49(id,e.s),age=ageRoad49(s,r);
 if(!key||!segment)return false;
 const h=history49(s);
 // Repeated wait-to-release in the same repair window cannot repeatedly repair.
 if(clearedEvent49(s,r,id,e.s))return false;
 h.clear=h.clear.filter(x=>x.key!==key&&x.until>age);
 h.clear.push({key,until:Math.min(roadAgeLimit49,age+48)});
 if(h.clear.length>roadClearLimit49)h.clear.shift();
 const row=touchWear49(s,segment,age,0,0,false);
 if(row){row.wear=Math.max(.035,row.wear*.34);row.repairs=Math.min(9999,row.repairs+1)}
 // Refresh the actual driver condition next tick if inside this segment.
 roadCache49.delete(r);
 return true;
}
function conditionLabel49(wear){
 return wear>.72?L('Poor','खराब'):wear>.42?L('Worn','जीर्ण'):L('Good','राम्रो')
}
function roadConditionMenu49(){
 const h=state.roadConditions49&&validRoadConditions49(state)?state.roadConditions49:{rows:[],clear:[]};
 const count=h.rows.length,repairs=h.rows.reduce((n,x)=>n+x.repairs,0),rough=h.rows.filter(x=>x.wear>.42).length;
 const recent=[...h.rows].reverse().slice(0,4).map(x=>{const [kind,a,b]=x.key.split(':');const title=kind==='m'?(+a?L('Valley road ','उपत्यका सडक '):L('Connected road ','जोडिएको सडक '))+b:(+a&&typeof corridorName==='function'?corridorName(+a):L('Local route','स्थानीय मार्ग'))+' · '+(+b*.5).toFixed(1)+' km';return line(title,conditionLabel49(x.wear)+' · '+Math.round(x.wear*100)+'%')}).join('');
 const description=L('Seasonal erosion accumulates when roads are revisited. Maintenance marshals can clear a regional work zone for two simulated days. Wear changes grip and suspension only; no real-world road data. Classic handling and lessons keep original physics.','वर्षा र मौसमले सडक अवस्था बदल्छ। मर्मतपछि दुई खेल दिन खुला हुन्छ। यो खेलको अनुमान हो।')
 grid(L('Road conditions','सडक अवस्था'),description+line(L('Recently visited segments','यात्रा गरेको सडक'),count)+line(L('Worn segments','जीर्ण सडक'),rough)+line(L('Persisted repairs','मर्मत'),repairs)+recent,[[L('Back','फर्कनुहोस्'),'main35()']])
}
let wearVisual49=null;
function drawRoadCondition49(r){
 if(!roadMode49(r)||state.eco){if(wearVisual49)wearVisual49.group.visible=false;return}
 const c=roadCache49.get(r);
 if(!c||!c.edge&&!Number.isFinite(c.at)||c.wear<.32&&!c.repairs){
  if(wearVisual49)wearVisual49.group.visible=false;return
 }
 const e=c.edge;
 if(e&&(e.bridge||e.deck29||e.l<24)){if(wearVisual49)wearVisual49.group.visible=false;return}
 if(!wearVisual49){
  const group=new T.Group(),geo=new T.BoxGeometry(1,.012,1),mat=new T.MeshLambertMaterial({color:0x3a3d3e,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
  const patches=Array.from({length:4},()=>{const m=new T.Mesh(geo,mat);group.add(m);return m});
  scene.add(group);wearVisual49={group,patches,key:null,style:null};
 }
 const repaired=c.repairs>0&&c.wear<.4,style=repaired?'repair':'worn',g=wearVisual49;
 g.group.visible=true;
 if(g.key===c.key&&g.style===style)return;
 g.key=c.key;g.style=style;
 for(let i=0;i<4;i++){
  const m=g.patches[i],u=(i%2?1:-1)*(c.width*.40),f=.19+i*.19;
  if(e){
   const [x,y,z]=lineSide28(e,Math.max(7,Math.min(e.l-7,e.l*f)),u,.105);
   m.position.set(x,y,z);m.rotation.set(0,e.angle,0);
  }else{
   const at=c.at+42+i*115;
   if(at>endpoint()-15||inTunnel(at)){m.visible=false;continue}
   place(m,at,u);m.position.y+=.082;
  }
  m.scale.set(repaired?1.34:.82,1,repaired?1.72:1.32);m.visible=true;
 }
 g.patches[0].material.color.set(repaired?0x494c4e:0x34383a)
}

;
// facility49.js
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

;
// toll49.js
// Fictional toll and weigh facilities. The old schematic-map gates retain
// their existing locations. Additional facilities are simulation landmarks,
// NOT asserted real toll roads, official weigh limits or survey locations.
const legacyTolls49=[
 ['L5T',5,'toll',168],['L8T',8,'toll',168],
 ['L26W',26,'weigh',157.5],['L66W',66,'weigh',160]
];
const tollRegions49=[1,2,3,5,6,7,8,9,10,11];
const tollFee49=50, tollMaxRows49=24;
const validTollId49=id=>typeof id==='string'&&(/^(L5T|L8T|L26W|L66W)$/.test(id)||tollRegions49.some(n=>id==='C'+n+'T'));
const tollClamp49=(v,a,b)=>Math.min(b,Math.max(a,Number.isFinite(v)?v:0));
function tollReceipts49(r){
 if(!Array.isArray(r.tolls49))r.tolls49=[];
 // A pre-4.2 save's single old toll latch covered both old booths. Respect
 // this exactly; an already-paid old charge cannot be issued again.
 if(r.paidToll===true&&!r.tollMigration49){
  r.tollMigration49=true;
  for(const id of ['L5T','L8T'])if(!r.tolls49.some(a=>a?.id===id))r.tolls49.push({id,kind:'toll',fee:0,payment:'legacy'});
 }
 const a=r.tolls49;
 const valid=v=>v&&validTollId49(v.id)&&v.kind===(v.id.endsWith('W')?'weigh':'toll')&&
 (v.kind==='weigh'?v.fee===0&&[v.tare,v.cargo,v.kg,v.cap].every(n=>Number.isFinite(n)&&n>=0&&n<=100000)&&v.tare+v.cargo===v.kg:
 ['cash','contract','practice','legacy'].includes(v.payment)&&v.fee===(['cash','contract'].includes(v.payment)?tollFee49:0));
 if(a.some((v,i)=>!valid(v)||a.findIndex(w=>w?.id===v.id)!==i)||a.length>tollMaxRows49)
  r.tolls49=a.filter((v,i)=>valid(v)&&a.findIndex(w=>w?.id===v.id)===i).slice(0,tollMaxRows49);
 return r.tolls49
}
function tollSitePassed49(r,id){return tollReceipts49(r).some(a=>a.id===id)}
function tollReceiptName49(id){
 const type=id.endsWith('W')?'Weight station':'Toll booth';
 return type+' '+id.slice(0,-1);
}
function tollAccount49(r){
 return tollReceipts49(r).reduce((total,a)=>total+(a.kind==='toll'&&a.payment==='contract'?tollClamp49(a.fee,0,tollFee49):0),0)
}
function settleTolls49(r,detail){
 const total=tollAccount49(r);
 detail.tolls49=total;detail.weigh49=tollReceipts49(r).filter(a=>a.kind==='weigh').length;detail.tollReceipts49=tollReceipts49(r).map(a=>({...a}));
 if(r.tollsSettled49)return 0;
 r.tollsSettled49=true;return -total;
}
function closeTolls49(s,r){
 if(!r||r.tollsSettled49)return 0;
 const n=tollAccount49(r);r.tollsSettled49=true;
 if(n)s.cash-=n;
 return n
}
function tollReceiptCopy49(a){
 if(a.kind==='weigh')return Number.isFinite(a.kg)?L('Tare','खाली')+' '+a.tare+' kg · '+L('Cargo','भार')+' '+a.cargo+' kg · '+L('Gross','कुल')+' '+a.kg+' kg / '+a.cap+' kg · '+(a.advice?L('Over rating · advisory','सीमा माथि · सुझाव'):L('Within rating','सीमा भित्र')):'—';
 return a.payment==='legacy'?L('Already paid in old save','पुरानो भुक्तानी'):a.payment==='practice'?L('Practice pass','अभ्यास अनुमति'):money(a.fee)+' · '+(a.payment==='contract'?L('Shift account','यात्रा हिसाब'):L('Paid','तिरियो'));
}
function tollStatement49(d){
 const entries=Array.isArray(d?.tollReceipts49)?d.tollReceipts49.slice(0,tollMaxRows49).filter(a=>validTollId49(a?.id)):[];
 return (d?.tolls49?line(L('Simulation tolls','खेलको टोल'),'− '+money(d.tolls49)):'')+
 (d?.weigh49?line(L('Weigh checks','तौल जाँच'),String(d.weigh49)):'')+
 entries.filter(a=>a.kind==='weigh').map(a=>line(tollReceiptName49(a.id),tollReceiptCopy49(a))).join('');
}
function grossWeigh49(r,model,masses){
 const m=masses[model]||[2000,1000],tare=Math.max(1,Math.round(m[0])),cap=Math.max(tare,Math.round(m[0]+m[1]));
 const fallback=tare+(r.loaded?m[1]:0);
 const kg=Math.round(tollClamp49(Number.isFinite(r.mass13)&&r.mass13>0?r.mass13:fallback,tare,100000));
 return {tare,cargo:kg-tare,kg,cap,advice:kg>cap};
}
function acceptToll49(s,r,site,model,masses,paid=!r.free){
 if(!site||!validTollId49(site.id)||site.kind!==(site.id.endsWith('W')?'weigh':'toll')||tollSitePassed49(r,site.id)||r.tolls49.length>=tollMaxRows49)return null;
 let row;
 if(site.kind==='weigh'){row={id:site.id,kind:'weigh',fee:0,...grossWeigh49(r,model,masses)}}
 else{
  let payment=paid?'contract':Number.isFinite(s.cash)&&s.cash>=tollFee49?'cash':'practice';
  const fee=payment==='practice'?0:tollFee49;
  if(payment==='cash')s.cash-=fee;
  row={id:site.id,kind:'toll',fee,payment}
 }
 r.tolls49.push(row);return row
}
// Coordinates relative to the station's road tangent. All shapes and the stop
// test use the same world metres and the same perpendicular projection.
function tollCoord49(site,x,z){
 const a=x-site.x,b=z-site.z;
 return {along:a*site.dx+b*site.dz,lateral:a*site.dz-b*site.dx}
}
function tollGate49(site,p,c,q){
 if(!site||![p.x,p.z,c.x,c.z,site.x,site.z,site.dx,site.dz,site.half,q.l,q.w].every(Number.isFinite))return null;
 const a=tollCoord49(site,p.x,p.z),b=tollCoord49(site,c.x,c.z);
 const delta=b.along-a.along;if(Math.abs(delta)<1e-7)return null;
 const dir=Math.sign(delta),front=tollClamp49(q.l*.5,1.25,10)+.8;
 // Stop the centre far enough away that the nose cannot cross the boom.
 const target=-dir*front;
 if((a.along-target)*dir>.0001||(b.along-target)*dir<=.0001)return null;
 const f=tollClamp49((target-a.along)/delta,0,1),lane=a.lateral+(b.lateral-a.lateral)*f;
 if(Math.abs(lane)>site.half+q.w*.35)return null;
 return {x:p.x+(c.x-p.x)*f,z:p.z+(c.z-p.z)*f,dir}
}
let legacySitesCache49=null;
function clearScalePad49(b,side){
 // Entire marked pad, shoulder access and booth area must be clear of
 // pre-existing legacy collision solids. The rectangular check is deliberately
 // conservative, in game metres. No fictional site is forced onto a building.
 const w=4.9,l=18,access=6;
 const x=b.x-side*b.dz*access*.5,z=b.z+side*b.dx*access*.5;
 const hw=Math.abs(b.dz)*(w+access*.5)+Math.abs(b.dx)*l,
 hd=Math.abs(b.dx)*(w+access*.5)+Math.abs(b.dz)*l;
 const blocks=typeof blockers==='undefined'?[]:blockers;
 return !blocks.some(a=>Math.abs(a.x-x)<a.w+hw&&Math.abs(a.z-z)<a.d+hd)
}
function chooseScalePad49(e,id,s){
 for(const offset of [0,24,-24,48,-48,72,-72,96,-96]){
 const t=s+offset;if(t<45||t>e.l-45)continue;
 for(const side of [-1,1]){
 const lateral=12.7*side;
 const b={id,kind:'weigh',x:e.x+e.dx*t+e.dz*lateral,z:e.z+e.dz*t-e.dx*lateral,dx:e.dx,dz:e.dz,half:2.38,legacy:true,edge:e.i,side};
 if(clearScalePad49(b,side)&&[t-14,t,t+14].every(a=>!lake8(e.x+e.dx*a+e.dz*lateral,e.z+e.dz*a-e.dx*lateral)))return b
 }
 }
 return null
}
function legacySites49(){
 // Cache after build8 has created the complete schematic scene's blockers.
 const n=typeof blockers==='undefined'?0:blockers.length;
 if(legacySitesCache49?.count===n)return legacySitesCache49.sites;
 const sites=legacyTolls49.map(([id,i,kind,s])=>{
  const e=roads[i];if(!e||e.rank!=null||e.l<=s+24)return null;
  if(kind==='weigh')return chooseScalePad49(e,id,s);
  return {id,kind,x:e.x+e.dx*s,z:e.z+e.dz*s,dx:e.dx,dz:e.dz,half:7.8,legacy:true,edge:i}
 }).filter(Boolean);
 legacySitesCache49={count:n,sites};return sites
}
let corridorSitesCache49=null;
function corridorSites49(){
 const map=typeof roadKind==='undefined'?0:roadKind;
 if(corridorSitesCache49?.region===map)return corridorSitesCache49.sites;
 // A single toll on a comparatively straight/flat compressed route. The
 // corridor shoulder cap and hillside solids make a dedicated weigh pad
 // unsafe there, so weight stations are restricted to cleared legacy pads.
 const candidates=(corridors[map]||[]).slice(1,-1).map(p=>p[0]);
 let sites=[];
 if(tollRegions49.includes(map)&&candidates.length>=2)for(const [kind,range] of [['toll',candidates]]){
  let best=null;
  for(const p of range){
   if(sites.some(a=>Math.abs(a.s-p)<150))continue;
   const s=p-24;
   if([s-20,s,s+20].some(n=>inTunnel(n)||routeBridge45(map,n)))continue;
   const grade=Math.abs(roadGrade(s)),curve=Math.abs(ang(s+14)-ang(s-14));
   if(grade>.095||curve>.25)continue;
   if(typeof works==='function'&&[s-20,s,s+20].some(works))continue;
   const a=ang(s);
   best={id:'C'+map+(kind==='toll'?'T':'W'),kind,s,x:X(s),z:-s,dx:-Math.sin(a),dz:-Math.cos(a),half:4.95,legacy:false};break
  }
  if(best)sites.push(best)
 }
 corridorSitesCache49={region:map,sites};return sites
}
function tollSites49(r){
 if(!r||lesson||(!r.network&&!roadKind))return [];
 return r.network?legacySites49():corridorSites49()
}
function tollNear49(r,all=false){
 const sites=tollSites49(r);let best=null,d=Infinity;
 for(const site of sites){
  if(!all&&(site.kind==='weigh'&&!freight9()||tollSitePassed49(r,site.id)))continue;
  const c=tollCoord49(site,r.x,-r.s),g=Math.abs(c.along);
  if(g<d&&g<(all?150:44)&&Math.abs(c.lateral)<(all?44:site.kind==='weigh'?21:site.half+1.25)){best=site;d=g}
 }
 return best
}
function tollCross49(r,prev,q){
 if(globalThis.yatraBasic63)return false
 if(!r||lesson||walking||r.handling||r.failed||r.pump11){if(r)r.toll=null;return false}
 const site=tollNear49(r);
 r.toll=site?.kind==='toll'?site.id:null;
 if(!site||site.kind==='weigh')return false;
 if(r.network&&r.deck29){r.toll=null;return false}
 const cross=tollGate49(site,prev,{x:r.x,z:-r.s},q);
 if(!cross)return false;
 r.x=cross.x;r.s=-cross.z;r.v=0;r.acc13=0;cruise=false;
 if(r.tollNotice49!==site.id){r.tollNotice49=site.id;notice(site.kind==='toll'?L('Toll stop · use the Pay toll action','टोलमा रोक्नुहोस् · टोल तिर्नुहोस्'):L('Weighbridge · use the Weigh vehicle action','तौल पुल · सवारी तौल्नुहोस्'))}
 return true
}
function tollReady49(r,site){
 if(!site||mode!=='drive'||lesson||walking||r.handling||r.failed||r.pump11||!Number.isFinite(r.v)||Math.abs(r.v)>.27||r.network&&r.deck29)return false;
 const p=tollCoord49(site,r.x,-r.s),front=tollClamp49(car().l*.5,1.25,10)+.8;
 if(site.kind==='weigh'){
  // Entire vehicle footprint must be on the marked pad, not merely the cab.
  // The lane beside it remains open to normal traffic.
  const q=car(),a=-Math.sin(r.yaw),b=-Math.cos(r.yaw);
  const longitudinal=Math.abs(a*site.dx+b*site.dz),lateral=Math.abs(a*site.dz-b*site.dx);
  return freight9()&&[q.l,q.w,longitudinal,lateral].every(Number.isFinite)&&
   Math.abs(p.along)+longitudinal*q.l*.5+lateral*q.w*.5<12.6&&
   Math.abs(p.lateral)+lateral*q.l*.5+longitudinal*q.w*.5<site.half
 }
 return Math.abs(p.along)<front+3&&Math.abs(p.lateral)<=site.half+.35
}
function tollHUD49(r){
 if(globalThis.yatraBasic63)return
 if(!r||lesson||r.failed||r.pump11||walking)return;
 const site=tollNear49(r);
 if(!site)return;
 show('routeHint',true);
 const el=$('routeHint');el.textContent=site.kind==='toll'?L('Simulation toll ahead · stop to pay','खेलको टोल · तिर्न रोक्नुहोस्'):L('Freight scale bay · pull off road and stop on plate','मालवाहक तौल केन्द्र · सडकको छेउमा पातामा रोक्नुहोस्');
 if(tollReady49(r,site)){
 show('action',true);
 $('action').textContent=site.kind==='toll'?(r.free&&state.cash<tollFee49?L('Free practice pass','अभ्यास अनुमति निःशुल्क'):L('Pay toll · NPR 50','टोल तिर्नुहोस् · रु ५०')):L('Weigh vehicle','सवारी तौल्नुहोस्')
 }
}
function tollAction49(r){
 if(!r)return false;
 const site=tollNear49(r);if(!tollReady49(r,site))return false;
 const row=acceptToll49(state,r,site,modelID(),mass13,!r.free);if(!row)return false;
 r.toll=null;r.v=0;cruise=false;
 const caption=row.kind==='weigh'?L('Scale receipt · ','तौल रसिद · ')+row.kg+' kg · '+(row.advice?L('Over rated load · advisory','भार बढी · सुझाव'):L('Within simulated rating','खेल सीमा भित्र')):row.payment==='contract'?L('Toll receipt · NPR 50 deducted at settlement','टोल रसिद · यात्रा पछि रु ५०'):row.payment==='cash'?L('Toll receipt · NPR 50 paid','टोल रसिद · रु ५० तिरियो'):L('Complimentary practice pass','अभ्यास अनुमति निःशुल्क');
 notice(caption);save();tone(670,.15,.08);updateHUD();return true
}
function tollLedger49(){
 const r=state.trip;if(!r)return main35();
 const receipts=tollReceipts49(r);
 grid(L('Toll & weight receipts','टोल र तौल रसिद'),(receipts.length?receipts.map(a=>line(tollReceiptName49(a.id),tollReceiptCopy49(a))).join(''):L('No receipts yet. Stop at a marked booth or freight scale during a journey.','रसिद छैन। टोल वा तौल केन्द्रमा रोक्नुहोस्।'))+'<p>'+L('Fictional gameplay locations, fees and vehicle ratings; not real regulations.','खेलका काल्पनिक स्थान, शुल्क र सवारी सीमा।')+'</p>',[[L('Continue shift','यात्रा जारी राख्नुहोस्'),'resume()'],[L('Back','फर्कनुहोस्'),'main35()']])
}
function tollPauseRows49(){return mode==='pause'&&state.trip&&tollReceipts49(state.trip).length?[[L('Toll and weight receipts','टोल र तौल रसिद'),'tollLedger49()']]:[]}
// A small reusable visual rig, no streaming-cell collision insertion. The
// painted plate sits flush and the marked boom uses the stop test above.
// AI traffic retains its original simulation; the gates enforce player access.
const tollArt49=new Map();
function tollBox49(g,color,x,y,z,w,h,d){
 const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshLambertMaterial({color}));
 mesh.position.set(x,y,z);g.add(mesh);return mesh
}
function tollArtBuild49(kind,wide,side=0){
 const k=kind+'-'+wide+'-'+side;if(tollArt49.has(k))return tollArt49.get(k);
 const g=new T.Group();scene.add(g);g.visible=false;
 const half=kind==='weigh'?2.38:wide?7.8:4.95,span=half*2,off=half+1.6;
 for(const s of [-1,1]){
 const x=s*off;
 tollBox49(g,0xced2c4,x,.12,0,2.75,.23,4.6);
 tollBox49(g,0x235a61,x,1.28,0,2.45,2.3,3.5);
 tollBox49(g,0xe9a940,x,2.52,0,2.75,.24,3.8);
 tollBox49(g,0x88bcc8,x-s*1.24,1.54,0,.09,.68,2.05);
 tollBox49(g,0x3c4542,s*(half+.27),2.8,0,.23,5.55,.23);
 }
 tollBox49(g,0x1f5752,0,5.6,0,span+1.1,.4,.8);
 const en=kind==='weigh'?'WEIGHBRIDGE · FREIGHT':'TOLL · SIM NPR 50',ne=kind==='weigh'?'मालवाहक तौल':'टोल · खेल';
 for(const s of [-1,1]){
 label(g,en,5.6,1.08,0,5.25,s*.48,'#234d54','#fff',s===1?0:Math.PI);
 label(g,ne,3.2,.65,0,4.46,s*.48,'#234d54','#ffdc8c',s===1?0:Math.PI)
 }
 const bars=[];
 if(kind==='weigh'){
  // Flush paved shoulder turnout links the scale to the adjacent road.
  tollBox49(g,0x687371,-side*3.5,.025,0,5.0,.055,31);
  tollBox49(g,0x454c51,0,.075,0,span-.3,.08,25.5);
  for(const s of [-1,1]){
  tollBox49(g,0xf7bc54,s*(half-.23),.13,0,.16,.06,25.8);
  tollBox49(g,0xdce2cf,0,.14,s*12.8,span-.35,.045,.23);
  }
  for(let i=-5;i<=5;i++)tollBox49(g,0x788289,0,.125,i*2.15,span-.46,.026,.052)
 }
 for(const z of kind==='weigh'?[]:[0]){
 const arm=new T.Group();g.add(arm);arm.position.set(0,1.02,z);
 for(let i=0;i<14;i++)tollBox49(arm,i%2?0xfff1da:0xb6312c,-half+(i+.5)*span/14,0,0,span/14-.012,.16,.17);
 bars.push(arm)
 }
 const o={g,bars};tollArt49.set(k,o);return o
}
function renderToll49(r){
 for(const o of tollArt49.values())o.g.visible=false;
 if(!r||lesson||mode==='menu')return;
 const site=tollNear49(r,true);if(!site)return;
 const item=tollArtBuild49(site.kind,site.legacy,site.side||0),g=item.g;
 const y=site.legacy?ground8(site.x,site.z):height(site.s);
 if(!Number.isFinite(y))return;
 g.position.set(site.x,y,site.z);g.rotation.y=Math.atan2(site.dx,site.dz);
 g.visible=true;
 const pass=tollSitePassed49(r,site.id)||site.kind==='weigh'&&!freight9();
 // Raise the visible booms after issuance; no new terrain collider can trap
 // a player or interfere with the existing road/collision systems.
 for(const b of item.bars){b.visible=!pass}
}

;
// trailer49.js
// Independent coupling exercise. Never edits state.trip, wallet, ownership or career.
const TRAILER49={plate:1.35,axle:7.05,clearance:.38,angle:.14,jackknife:1.05};
const limit49=(x,a,b)=>Math.max(a,Math.min(b,x)),angle49=x=>Math.atan2(Math.sin(x),Math.cos(x));
let trailerYard49=null;
function couplingNew49(offset=0){
 return {tractor:{x:offset,z:-2.25,yaw:0,v:0,park:false},trailer:{x:0,z:4,yaw:0,attached:false,park:true,legs:true},stage:0,travel:0,hits:0,clock:0,held:{},msg:'Reverse toward the stationary trailer.',last:0,view:0};
}
function couplingPoint49(o,long=TRAILER49.plate){return {x:o.x+Math.sin(o.yaw)*long,z:o.z+Math.cos(o.yaw)*long}}
function couplingMetrics49(s){const a=couplingPoint49(s.tractor),b=s.trailer,dx=b.x-a.x,dz=b.z-a.z;return {gap:Math.hypot(dx,dz),angle:Math.abs(angle49(s.tractor.yaw-b.yaw)),lateral:dx*Math.cos(b.yaw)-dz*Math.sin(b.yaw),long:dx*Math.sin(b.yaw)+dz*Math.cos(b.yaw)}}
function couplingRect49(o,w,d,localZ=0){const p=couplingPoint49(o,localZ);return {...p,yaw:o.yaw,w,d}}
function couplingCorners49(a){let c=Math.cos(a.yaw),s=Math.sin(a.yaw);return [[-a.w,-a.d],[-a.w,a.d],[a.w,-a.d],[a.w,a.d]].map(([x,z])=>[a.x+c*x+s*z,a.z-s*x+c*z])}
function couplingOverlap49(a,b){
 const A=couplingCorners49(a),B=couplingCorners49(b);
 for(const q of [a,b])for(const k of [0,Math.PI/2]){
  const x=Math.cos(q.yaw+k),z=-Math.sin(q.yaw+k),p=A.map(v=>v[0]*x+v[1]*z),r=B.map(v=>v[0]*x+v[1]*z);
  if(Math.max(...p)<=Math.min(...r)+.002||Math.max(...r)<=Math.min(...p)+.002)return false
 }
 return true
}
function couplingClear49(tractor,trailer){
 const cab=couplingRect49(tractor,1.13,1.25,-1.38),tractorBody=couplingRect49(tractor,1.16,2.63),load=couplingRect49(trailer,1.23,5,4.4);
 // A tractor's rear fifth wheel is allowed beneath the forward overhang.
 // Cab and trailer wheels/landing supports are solid geometric obstacles.
 const parts=[cab,tractorBody,load];if(parts.some(a=>couplingCorners49(a).some(([x,z])=>Math.abs(x)>10.8||z< -18.8||z>19.8)))return false;
 if(couplingOverlap49(cab,load))return false;
 if(!trailer.attached){
  for(const offset of [7.0,8.15])if(couplingOverlap49(tractorBody,couplingRect49(trailer,1.20,.48,offset)))return false;
  if(trailer.legs&&couplingOverlap49(tractorBody,couplingRect49(trailer,.91,.15,2.35)))return false
 }else if(Math.abs(angle49(tractor.yaw-trailer.yaw))>TRAILER49.jackknife)return false;
 return true
}
function couplingAllowed49(s){const m=couplingMetrics49(s);return s.stage===0&&!s.trailer.attached&&s.trailer.park&&s.trailer.legs&&s.tractor.park&&Math.abs(s.tractor.v)<.12&&m.gap<=TRAILER49.clearance&&m.angle<=TRAILER49.angle}
function couplingAction49(s,action){
 const t=s.tractor,u=s.trailer,stopped=t.park&&Math.abs(t.v)<.12;
 if(action==='park'){t.park=!t.park;if(t.park)t.v=0;return true}
 if(action==='couple'){
  if(couplingAllowed49(s)){const p=couplingPoint49(t);const next={...u,x:p.x,z:p.z,attached:true};if(!couplingClear49(t,next)){s.msg='Not enough clearance to lock.';return false}Object.assign(u,next);s.stage=1;s.travel=0;s.msg='Kingpin locked. Raise landing legs and release trailer parking brake.';return true}
  s.msg='Stop and set tractor brake. Align kingpin within 0.38 m and 8°.';return false
 }
 if(action==='uncouple'){
  if(s.stage!==2||!u.attached||!stopped||!u.park||!u.legs){s.msg='Stop in the yard, set both parking brakes and lower landing legs.';return false}
  u.attached=false;s.stage=3;s.msg='Trailer supported. Release tractor parking brake and drive forward clear.';return true
 }
 if(action==='legs'||action==='trailerpark'){
  if(!stopped||!u.attached){s.msg='Secure the attached rig at a complete stop first.';return false}
  if(action==='legs'){if(!u.park){s.msg='Apply trailer parking brake before operating landing legs.';return false}u.legs=!u.legs}
  else {if(u.legs&&!u.park){u.park=true}else if(u.legs){s.msg='Raise landing legs before releasing trailer parking brake.';return false}else u.park=!u.park}
  return true
 }
 return false
}
function couplingTick49(s,dt,throttle,steer){
 if(!Number.isFinite(dt)||dt<=0||!Number.isFinite(throttle)||!Number.isFinite(steer))return false;
 dt=limit49(dt,0,.067);throttle=limit49(throttle,-1,1);steer=limit49(steer,-1,1);
 const t=s.tractor,u=s.trailer;
 if(![t.x,t.z,t.yaw,t.v,u.x,u.z,u.yaw].every(Number.isFinite)){t.v=0;return false}
 s.clock+=dt;
 if(s.stage===4||t.park||u.attached&&(u.legs||u.park)){t.v=0;if(throttle&&!t.park&&u.attached)s.msg='Raise landing legs and release trailer brake before driving.';return true}
 const v=throttle?limit49(t.v+throttle*dt*2.7,-1.5,3):t.v*Math.exp(-5*dt),nt={...t,v};
 nt.yaw=angle49(t.yaw+steer*v*Math.tan(.46)*dt/3.12);
 nt.x-=v*Math.sin(nt.yaw)*dt;nt.z-=v*Math.cos(nt.yaw)*dt;
 let nu={...u};
 if(u.attached){
  const p=couplingPoint49(nt),dx=p.x-u.x,dz=p.z-u.z;
  nu.yaw=angle49(u.yaw-(dx*Math.cos(u.yaw)-dz*Math.sin(u.yaw))/TRAILER49.axle);
  nu.x=p.x;nu.z=p.z
 }
 if(!couplingClear49(nt,nu)){if(Math.abs(v)>.02&&!(s.collisionHold>0)){s.hits++;s.msg='Contact or excessive hitch angle. Steer clear.';s.collisionHold=.6}t.v=0;return false}
 s.collisionHold=Math.max(0,(s.collisionHold||0)-dt);
 if(u.attached&&s.stage===1){s.travel+=Math.hypot(nt.x-t.x,nt.z-t.z);if(s.travel>=5){s.stage=2;s.msg='Stop with tractor brake, set trailer brake, lower legs, then uncouple.'}}
 Object.assign(t,nt);Object.assign(u,nu)
 if(s.stage===3&&couplingMetrics49(s).gap>3.5&&v>.05){s.stage=4;t.v=0;t.park=true;s.msg='Coupling exercise complete! Reset to practise again.'}
 return true
}
// Distinct mesh assemblies: one independent tractor, one semi-trailer.
// Dimensions and kingpin/landing-leg locations correspond to the physics above.
function couplingMesh49(parent,color,x,y,z,w,h,d){
 const g=new T.BoxGeometry(w,h,d),m=new T.MeshStandardMaterial({color,roughness:.72,metalness:.08}),o=new T.Mesh(g,m);o.position.set(x,y,z);parent.add(o);return o
}
function couplingWheel49(parent,x,z,r=.47){const m=new T.Mesh(new T.CylinderGeometry(r,r,.32,16),new T.MeshStandardMaterial({color:0x191f20,roughness:.85}));m.rotation.z=Math.PI/2;m.position.set(x,r,z);parent.add(m);return m}
function couplingRing49(parent,x,y,z,r,c){const m=new T.Mesh(new T.TorusGeometry(r,.055,8,32),new T.MeshBasicMaterial({color:c}));m.rotation.x=Math.PI/2;m.position.set(x,y,z);parent.add(m);return m}
function couplingScene49(s){
 const g=s.scene=new T.Scene();g.background=new T.Color(0x9eb1b8);
 g.add(new T.HemisphereLight(0xfffaf0,0x879ba1,1.8));let light=new T.DirectionalLight(0xffefd0,2);light.position.set(-5,14,-1);g.add(light)
 couplingMesh49(g,0x5a6566,0,-.12,.5,22,.22,39)
 for(let z=-18;z<19;z+=2)couplingMesh49(g,0xe8c76a,0,.005,z,.08,.015,1.05);
 for(const x of [-10.9,10.9]){couplingMesh49(g,0x7d9093,x,.23,.5,.2,.48,39);for(let z=-17;z<20;z+=4)couplingMesh49(g,0xf8c34f,x*.98,.43,z,.32,.86,.3)}
 for(const z of [-18.9,19.9])couplingMesh49(g,0x7d9093,0,.23,z,22,.48,.2);
 const tractor=s.tractorModel=new T.Group();g.add(tractor);
 couplingMesh49(tractor,0x18242a,0,.73,.1,2.06,.28,5.1);couplingMesh49(tractor,0x328989,0,1.42,-1.38,2.24,1.56,2.5);
 couplingMesh49(tractor,0x9dc8d4,0,2.12,-2.66,1.94,.65,.035);couplingMesh49(tractor,0x2b3a3d,0,.77,-2.65,2.28,.25,.15);
 for(const x of [-.94,.94]){couplingMesh49(tractor,0xb9d9e1,x,2.11,-1.75,.10,.62,1.03);for(const z of [-1.85,1.08,2.04])couplingWheel49(tractor,x,z)}
 couplingMesh49(tractor,0x64767e,0,.98,TRAILER49.plate,1.3,.15,1.15);couplingRing49(tractor,0,1.07,TRAILER49.plate,.38,0x4affaa);
 const trailer=s.trailerModel=new T.Group();g.add(trailer);
 couplingMesh49(trailer,0x323b3e,0,1.12,4.4,2.40,.25,10);
 couplingMesh49(trailer,0xa95034,0,2.35,4.4,2.46,2.28,10);
 for(let z=-.38;z<9.4;z+=.58)for(const x of [-1.25,1.25])couplingMesh49(trailer,0xba6a4d,x,2.35,z,.035,2.20,.055)
 couplingMesh49(trailer,0xffd568,0,.92,0,.22,.28,.22);couplingRing49(trailer,0,.88,0,.39,0xffc85a)
 for(const x of [-1,1])for(const z of [7,8.15])couplingWheel49(trailer,x,z)
 s.legs=[];s.pins=[];
 for(const x of [-.75,.75]){const leg=couplingMesh49(trailer,0x66a7aa,x,.48,2.35,.18,.96,.18),foot=couplingMesh49(trailer,0x282e2f,x,.07,2.35,.35,.14,.37);s.legs.push(leg);s.pins.push(foot)}
 for(const x of [-.86,.86])couplingMesh49(trailer,0xf34c37,x,1.18,9.48,.30,.16,.03)
 s.camera=new T.PerspectiveCamera(51,innerWidth/innerHeight,.1,110)
}
function couplingUI49(){
 if(document.getElementById('trailerPractice49'))return;
 const style=document.createElement('style');style.textContent=`
 #trailerPractice49{position:fixed;z-index:70;inset:0;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:auto auto 1fr auto;pointer-events:none;padding:clamp(.35rem,1vw,.8rem);gap:.4rem;color:#fff}
 #trailerPractice49[hidden]{display:none}
 #trailerPractice49 button,#trailerPractice49 header,#trailerPractice49 .tr49panel{pointer-events:auto}
 #trailerPractice49 header{grid-column:1/3;display:flex;align-items:center;justify-content:space-between;gap:.4rem;background:#143338ec;border:1px solid #638f8f;padding:.35rem;border-radius:.55rem}
 #trailerPractice49 .tr49panel{grid-column:1/3;background:#102c30d9;border-radius:.55rem;padding:.45rem;font-size:clamp(12px,2.4vh,18px);line-height:1.25;max-width:100%}
 #trailerPractice49 .tr49actions{grid-column:1/3;align-self:start;display:flex;justify-content:center;gap:.25rem;flex-wrap:wrap;pointer-events:none}
 #trailerPractice49 button{white-space:normal;border-radius:.5rem;border:1px solid #82b9ae;background:#183d40e8;color:white;font-weight:700;padding:.45em .70em;min-height:35px;font-size:clamp(13px,2.8vh,19px);touch-action:none}
 #trailerPractice49 button:active{background:#527b72}
 #trailerPractice49 .tr49drive{display:flex;gap:.4rem;align-self:end;justify-content:flex-start;pointer-events:none}
 #trailerPractice49 .tr49drive:last-child{justify-content:flex-end}
 #trailerPractice49 .tr49drive button{min-width:clamp(52px,10vw,110px);min-height:clamp(53px,12vh,88px);font-size:clamp(18px,4vh,28px)}
 @media(orientation:portrait){#trailerPractice49 .tr49actions button{padding:.4em}.tr49drive{align-self:end}}
 `;document.head.append(style);
 const ui=document.createElement('section');ui.id='trailerPractice49';ui.hidden=true;
 ui.innerHTML='<header><button id="tr49exit">‹ Garage</button><b>Trailer coupling practice</b><span><button id="tr49cam">View</button> <button id="tr49reset">Reset</button></span></header><div class="tr49panel"><div id="tr49info"></div><div id="tr49message" role="status"></div></div><div class="tr49actions"><button id="tr49park">Tractor brake</button><button id="tr49legs">Landing legs</button><button id="tr49tp">Trailer brake</button><button id="tr49hitch" class="gold">Lock kingpin</button></div><div class="tr49drive"><button data-tr49="left" aria-label="Steer left">◀</button><button data-tr49="right" aria-label="Steer right">▶</button></div><div class="tr49drive"><button data-tr49="back" aria-label="Reverse">R</button><button data-tr49="forward" aria-label="Drive forward">D</button></div>';document.body.append(ui)
 ui.querySelector('#tr49exit').onclick=exitTrailer49;ui.querySelector('#tr49cam').onclick=()=>{if(trailerYard49)trailerYard49.view=(trailerYard49.view+1)%2};
 ui.querySelector('#tr49reset').onclick=()=>{if(mode==='trailer49')resetTrailer49()};ui.querySelector('#tr49park').onclick=()=>couplingAction49(trailerYard49,'park');ui.querySelector('#tr49legs').onclick=()=>couplingAction49(trailerYard49,'legs');ui.querySelector('#tr49tp').onclick=()=>couplingAction49(trailerYard49,'trailerpark');ui.querySelector('#tr49hitch').onclick=()=>couplingAction49(trailerYard49,trailerYard49.trailer.attached?'uncouple':'couple')
 for(const b of ui.querySelectorAll('[data-tr49]')){b.onpointerdown=e=>{if(!trailerYard49)return;e.preventDefault();b.setPointerCapture(e.pointerId);trailerYard49.held[b.dataset.tr49]=1};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>{if(trailerYard49)trailerYard49.held[b.dataset.tr49]=0}}
}
function startTrailer49(){
 if(mode!=='menu'||state.trip)return busy32();
 couplingUI49();closePanel();showroom9(false);for(const id of ['menu','opts','pager','shade','hud','extras','dash32'])show(id,false)
 mode='trailer49';mute();show('trailerPractice49',true);$('tr49exit').textContent='‹ Garage';$('tr49reset').textContent='Reset';$('tr49exit').parentNode.querySelector('b').textContent='Trailer coupling practice';resetTrailer49()
}
function resetTrailer49(){
 if(trailerYard49?.rig52&&typeof resetRig52==='function')return resetRig52();
 if(trailerYard49){trailerYard49.scene.traverse(o=>{o.geometry?.dispose();o.material?.dispose()})}
 trailerYard49=couplingNew49();trailerYard49.last=performance.now();couplingScene49(trailerYard49)
}
function exitTrailer49(){
 if(mode!=='trailer49')return;
 if(trailerYard49?.rig52&&typeof exitRig52==='function'&&exitRig52())return;
 if(trailerYard49){trailerYard49.scene.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});trailerYard49=null}
 show('trailerPractice49',false);mode='menu';menu();now=performance.now()
}
function drawTrailer49(t){
 const s=trailerYard49;if(!s)return;
 const dt=limit49((t-s.last)/1000,0,.067);s.last=t;if(document.hidden){s.held={};s.tractor.v=0;return}
 const th=(s.held.forward||0)-(s.held.back||0),steer=(s.held.left||0)-(s.held.right||0);couplingTick49(s,dt,th,steer);if(s.rig52&&typeof rigProgress52==='function')rigProgress52(s);
 const a=s.tractor,b=s.trailer,cam=s.camera;
 s.tractorModel.position.set(a.x,0,a.z);s.tractorModel.rotation.y=a.yaw;
 s.trailerModel.position.set(b.x,0,b.z);s.trailerModel.rotation.y=b.yaw;
 for(let i=0;i<s.legs.length;i++){s.legs[i].scale.y=b.legs?1:.28;s.legs[i].position.y=b.legs?.48:.96;s.pins[i].position.y=b.legs?.07:.83}
 if(cam.aspect!==innerWidth/innerHeight){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
 if(s.view){cam.position.set(a.x+8,13,a.z-8);cam.lookAt(a.x,.8,a.z+3)}else{cam.position.set(a.x,22,a.z-8);cam.lookAt(a.x,.2,a.z+4)}
 const m=couplingMetrics49(s),step=['1 · REVERSE & ALIGN','2 · MOVE COUPLED','3 · SECURE & UNCOUPLE','4 · DRIVE AWAY','✓ COMPLETE'][s.stage];
 $('tr49info').textContent=step+'  |  '+Math.abs(a.v*3.6).toFixed(1)+' km/h  ·  '+(b.attached?'Hitch '+(m.angle*180/Math.PI).toFixed(0)+'°':'Pin '+m.gap.toFixed(2)+'m · angle '+(m.angle*180/Math.PI).toFixed(0)+'°')+'  ·  Contacts '+s.hits;
 $('tr49message').textContent=s.msg;
 $('tr49park').textContent='Tractor brake '+(a.park?'ON':'OFF');$('tr49legs').textContent='Legs '+(b.legs?'DOWN':'UP');$('tr49tp').textContent='Trailer brake '+(b.park?'ON':'OFF');$('tr49hitch').textContent=b.attached?'Unlock kingpin':'Lock kingpin';
 renderer.render(s.scene,cam)
}
window.addEventListener('keydown',e=>{if(typeof mode==='undefined'||mode!=='trailer49'||!trailerYard49)return;const k={ArrowUp:'forward',w:'forward',ArrowDown:'back',s:'back',ArrowLeft:'left',a:'left',ArrowRight:'right',d:'right'}[e.key];if(k){e.preventDefault();trailerYard49.held[k]=1}if(!e.repeat&&e.code==='Space'){e.preventDefault();couplingAction49(trailerYard49,'park')}if(e.key==='Escape'&&!e.repeat){e.preventDefault();exitTrailer49()}});
window.addEventListener('keyup',e=>{if(typeof mode==='undefined'||mode!=='trailer49'||!trailerYard49)return;const k={ArrowUp:'forward',w:'forward',ArrowDown:'back',s:'back',ArrowLeft:'left',a:'left',ArrowRight:'right',d:'right'}[e.key];if(k)trailerYard49.held[k]=0});
window.addEventListener('blur',()=>{if(trailerYard49){trailerYard49.held={};trailerYard49.tractor.v=0}});

;
// routeBuilder49.js
// In-game data-only route editor. No code, uploaded assets, or road geometry.
let routeDraft49=null
const routeEsc49=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function draftRoute49(name='',via=[],original=null){
 return {name:String(name).slice(0,40),via:via.filter(Number.isInteger).slice(0,16),original}
}
function routeDraftChange49(d,op,i,value,limit){
 if(!d||!Array.isArray(d.via)||!Number.isInteger(limit)||limit<2)return false
 const a=d.via.slice();
 if(op==='add'){
  if(a.length>=16||!Number.isInteger(value)||value<0||value>=limit||a.at(-1)===value)return false
  a.push(value)
 }else if(op==='remove'){
  if(!Number.isInteger(i)||i<0||i>=a.length)return false
  a.splice(i,1)
 }else if(op==='swap'){
  if(!Number.isInteger(i)||![1,-1].includes(value)||i<0||i>=a.length||i+value<0||i+value>=a.length)return false
  ;[a[i],a[i+value]]=[a[i+value],a[i]]
 }else return false
 // Editing cannot introduce duplicate consecutive stops.
 if(a.some((v,j)=>j>0&&v===a[j-1]))return false
 d.via=a;return true
}
function routeDraftValidate49(d){
 if(!d)return null
 return routeMod48(JSON.stringify({application:'Yatra Route Mod',schema:1,name:d.name,via:d.via}),lots.length-first27)
}
function routeKm49(m){
 if(!m||!Array.isArray(m.via)||m.via.length<2)return null
 let km=0;
 for(let v=1;v<m.via.length;v++){
  const a=lots[first27+m.via[v-1]],b=lots[first27+m.via[v]];
  if(!a||!b||!junctions[a.id]||a.id===b.id)return null;
  const p=path27(...junctions[a.id],b.id)
  if(!p.seq?.length||p.seq.at(-1)!==b.id||!Number.isFinite(p.distance)||p.distance<0)return null
  km+=p.distance/1000
 }
 return km
}
function beginRouteBuilder49(i=-1){
 if(mode!=='menu')return modMenu48('Return to the garage to edit routes.')
 const m=routeMods48()[i];routeDraft49=m?draftRoute49(m.name,m.via,m.name):draftRoute49()
 routeBuilder49()
}
function routeBuilder49(note=''){
 if(mode!=='menu'||!routeDraft49)return modMenu48()
 const d=routeDraft49,list='<div><b>'+L('Stops in driving order','यात्राको क्रम')+'</b><br>'+d.via.map((n,i)=>(i+1)+'. '+routeEsc49(stopName(first27+n))).join('<br>')+'</div>'
 grid(L('Build a route','मार्ग निर्माण'),(note?routeEsc49(note)+'<br>':'')+L('Name your itinerary and select two to sixteen stops. No job or money is changed.','यात्राको नाम र दुईदेखि सोह्र बिसौनी छान्नुहोस्।')+
 '<br><label>'+L('Route name','मार्ग नाम')+' <input id="routeName49" maxlength="40" autocomplete="off" placeholder="City tour"></label>'+list,[
  ...(d.via.length<16?[[L('Add mapped stop','बिसौनी थप्नुहोस्'),'pickBuilderStop49()']]:[]),
  ...d.via.map((n,i)=>[L('Edit stop ','बिसौनी सम्पादन ')+(i+1)+' · '+routeEsc49(stopName(first27+n)),'routeStopEdit49('+i+')']),
  ...(d.via.length>=2?[[L('Check route and save','मार्ग जाँच र सेभ'),'saveRouteDraft49()']]:[]),
  [L('Discard draft','मस्यौदा हटाउनुहोस्'),'cancelRouteBuilder49()']
 ])
 $('routeName49').value=d.name;$('routeName49').oninput=e=>d.name=e.target.value.slice(0,40)
}
function pickBuilderStop49(){
 if(mode!=='menu'||!routeDraft49||routeDraft49.via.length>=16)return routeBuilder49()
 const d=routeDraft49,choices=lots.slice(first27).map((l,i)=>[l,i]).filter(([,i])=>i!==d.via.at(-1))
 grid(L('Add mapped stop','बिसौनी थप्नुहोस्'),'<input id="routeFind49" maxlength="40" placeholder="Search / खोज" autocomplete="off">'+pickerBar43('routePick49'),[[L('Back','फर्कनुहोस्'),'routeBuilder49()']])
 bindPicker43('routePick49',$('routeFind49'),choices,([l],q)=>match27(l,q),([,i])=>stopName(first27+i),([,i])=>{
  if(routeDraftChange49(d,'add',0,i,lots.length-first27))routeBuilder49()
  else routeBuilder49('Stop could not be added.')
 })
}
function routeStopEdit49(i){
 if(!routeDraft49?.via[i]&&routeDraft49?.via[i]!==0)return routeBuilder49()
 const name=stopName(first27+routeDraft49.via[i]),n=routeDraft49.via.length
 grid(L('Edit stop','बिसौनी सम्पादन'),routeEsc49(name),[
  ...(i>0?[[L('Move earlier','अघि सार्नुहोस्'),'editRouteDraft49("swap",'+i+',-1)']]:[]),
  ...(i<n-1?[[L('Move later','पछि सार्नुहोस्'),'editRouteDraft49("swap",'+i+',1)']]:[]),
  [L('Remove stop','बिसौनी हटाउनुहोस्'),'editRouteDraft49("remove",'+i+',0)'],
  [L('Back','फर्कनुहोस्'),'routeBuilder49()']
 ])
}
function editRouteDraft49(op,i,value){
 const ok=routeDraftChange49(routeDraft49,op,i,value,lots.length-first27)
 routeBuilder49(ok?'':'Two consecutive stops cannot be identical.')
}
function cancelRouteBuilder49(){routeDraft49=null;modMenu48()}
function saveRouteDraft49(){
 if(mode!=='menu')return
 const d=routeDraft49,m=routeDraftValidate49(d);
 if(!m)return routeBuilder49('Use 1–40 letters, digits, spaces or hyphens and 2–16 stops.')
 const mods=routeMods48();
 if(mods.some(x=>x.name===m.name&&x.name!==d.original))return routeBuilder49('That name already exists. Choose a different name or edit the existing route.')
 if(mods.length>=12&&!d.original)return routeBuilder49('Remove a preset first; the limit is 12.')
 const km=routeKm49(m)
 if(km==null)return routeBuilder49('At least one leg is not connected on this map.')
 state.routeMods48=mods.filter(x=>x.name!==d.original).concat(m);save();routeDraft49=null;modMenu48('Saved · '+km.toFixed(1)+' mapped game km.')
}
function exportMod49(i){
 if(mode!=='menu')return
 const m=routeMods48()[i];if(!m)return
 const raw=JSON.stringify({application:'Yatra Route Mod',schema:1,name:m.name,via:m.via},null,2)
 if(window.YatraFiles){YatraFiles.write(raw);return}
 const url=URL.createObjectURL(new Blob([raw],{type:'application/json'})),a=document.createElement('a')
 a.href=url;a.download='Yatra-route-'+m.name.replaceAll(' ','-')+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)
}

;
// physics50.js
// Advanced driving extension. All quantities bounded and optional; no change to assisted/lesson mode.
const p50clip=(v,a,b)=>Math.max(a,Math.min(b,v))
const p50num=(v,d=0)=>Number.isFinite(v)?v:d
function physics50On(){return typeof d48active==='function'&&d48active()}
function tyreThermal50(t,ambient,speed,effort,water,dt){
 t=p50num(t,ambient);ambient=p50clip(p50num(ambient,25),-5,45)
 const heat=p50clip(speed,0,45)*(.008+.08*p50clip(effort,0,1.8))
 return p50clip(t+p50clip(dt,0,.2)*(heat-(t-ambient)*(.009+water*.029+speed*.00065)),0,115)
}
function hydro50(speed,water,wear,pressure){
 const threshold=18+4*(1-p50clip(wear,0,1))+p50clip((pressure-100)*.055,-2,1)
 return p50clip(water,0,1)*p50clip((speed-threshold)/10,0,1)
}
function tyreFactor50(r,speed,water,dt){
 if(!physics50On())return 1
 water=p50clip(p50num(water),0,1)
 const pressure=tune48(modelID()).pressure
 const effort=p50clip(p50num(r.gripUse33),0,1.8)
 const ambient=state.weather===4?17:state.weather===3?21:28
 const forces=typeof cornerLoads56==='function'?cornerLoads56(r.front13,r.side33):[1,1,1,1];
 r.tyreHeat50=Array.from({length:4},(_,i)=>tyreThermal50(r.tyreHeat50?.[i],ambient,speed,typeof tyreEffort56==='function'?tyreEffort56(effort,forces[i],pressure[i]):effort,water,dt))
 const wear=1-p50clip(p50num(r.tyre,100)/100,0,1)
 const mean=pressure.reduce((a,b)=>a+b,0)/4
 r.hydro50=hydro50(speed,water,wear,mean)
 const thermal=r.tyreHeat50.reduce((a,b)=>a+b,0)/4
 // Existing chassis water and grip model already accounts for moisture; only apply a modest additional high-speed float and hot tyre penalty.
 return p50clip((1-.19*r.hydro50-.0017*Math.max(0,thermal-82))*(typeof asymmetry56==='function'?asymmetry56(r.tyreHeat50):1),.73,1)
}
function thermalLoad50(r,t,grade,spd,dt){
 if(!physics50On()||t.ev||!r.engine)return
 const climb=Math.max(0,p50clip(p50num(grade),-.25,.25))
 const heat=t.input*(.13+climb*4.2+p50num(r.engineLoad48)*.18)*(1+.6*p50num(load26(r)))
 const air=(p50num(r.temp,68)-68)*(.003+spd*.0002)
 r.temp=p50clip(p50num(r.temp,68)+dt*(heat-air),32,120)
}
function clutchBite50(r,dt,spd){
 if(!physics50On()||state.gears!==2){r.coupling50=p50num(r.coupling13,1);r.clutchSlip50=0;return}
 dt=p50clip(p50num(dt),0,.1)
 // Existing digital pedal still disengages fully. Selectable release rate provides longer bite point window for uphill starts.
 const response=tune48(modelID()).clutch
 r.coupling50=p50clip(p50num(r.coupling50,p50num(r.coupling13,1)),0,1)
 if(keys.clutch)r.coupling50=Math.max(0,r.coupling50-dt*9)
 else r.coupling50=Math.min(1,r.coupling50+dt*[1.15,2.45,4.1][response]/(1+.35*load26(r)))
 r.coupling13=r.coupling50
 const phase=p50clip((r.coupling50-.29)/.59,0,1)
 r.bite13=phase*phase*(3-2*phase)
 r.clutchSlip50=r.engine&&r.gear>0&&spd<4&&phase>0&&phase<1?Math.sin(phase*Math.PI):0
}
function wheelTravel50(r,patches,sag,dt,heavy){
 if(!physics50On()){r.wheelTravel50=null;return 0}
 const setup=tune48(modelID())
 const goal=heavy?[ -.055,0,.055][setup.height]:0
 // Air ride settles gradually and can only be selected at standstill.
 r.airRide50=p50num(r.airRide50)+(goal-p50num(r.airRide50))*(1-Math.exp(-dt*2.6))
 const spring=[.72,1,1.35][setup.spring]
 const old=Array.isArray(r.wheelTravel50)?r.wheelTravel50:[0,0,0,0]
 const forces=typeof cornerLoads56==='function'?cornerLoads56(r.front13,r.side33):[1,1,1,1];
 r.wheelTravel50=patches.map((p,i)=>p50clip(p50num(old[i])+((typeof patchLoad56==='function'?patchLoad56(p,forces[i]):p50clip(p,-.15,.09))-p50num(old[i]))*(1-Math.exp(-dt*(heavy?9:14)*spring)),-.15,.09))
 r.axleTwist50=[r.wheelTravel50[1]-r.wheelTravel50[0],r.wheelTravel50[3]-r.wheelTravel50[2]]
 return r.airRide50
}
function hubTravel50(r,a,z){
 if(!r||!physics50On()||!Array.isArray(r.wheelTravel50))return 0
 const pair=z<0?0:2,idx=pair+(a>0?1:0)
 return p50clip(p50num(r.wheelTravel50[idx])-p50num(r.spring31)*.4-p50num(r.airRide50),-.17,.15)
}
function driveDetail50(r){
 const phase=p50num(r.bite13,1),temps=Array.isArray(r.tyreHeat50)?r.tyreHeat50.map(v=>Math.round(v)+'°').join(' / '):'–'
 const travel=Array.isArray(r.wheelTravel50)?r.wheelTravel50.map(v=>Math.round(v*100)+' cm').join(' / '):'–'
 return '<br>Clutch bite: '+Math.round(phase*100)+'% · Coolant '+Math.round(p50num(r.temp,68))+'°C<br>Tyre temperature FL / FR / RL / RR: '+temps+'<br>Wheel travel: '+travel+(heavy17()?'<br>Air ride offset: '+Math.round(p50num(r.airRide50)*100)+' cm':'')+(r.hydro50>.20?' · Aquaplaning risk':'')
}

;
// living50.js
// Additional deterministic simulation ambience. Not real-world traffic, weather or closures.
const livingClamp50=(v,a=0,b=1)=>Math.max(a,Math.min(b,v))
function peakPressure50(hour){
 const h=((Number.isFinite(hour)?hour:12)%24+24)%24;
 return Math.max(0,1-Math.abs(h-8)/1.65,1-Math.abs(h-17.4)/2.05);
}
function streetSpeed50(e,h){
 if(!e||e.rank==null)return 1;
 const p=peakPressure50(h),market=e.rank<=1||e.narrow;
 return 1-(market?.17:e.rank===2?.11:.06)*p
}
// Begin and end the sidewalk approach at the actual marked crossing; no jumps
// into live traffic, and no movement if waiting for an approaching vehicle.
function sidewalkOffset50(phase,blocked,companion){
 if(blocked||companion)return 0;
 const q=livingClamp50((phase-12)/11.5);
 const arrive=q*q*(3-2*q);
 return phase<12||phase>=23.5?0:Math.sin(Math.PI*arrive)*1.0
}
// Simulation terrain elevation is compressed. A local ridge + winter + cold
// elevation can generate occasional flurries; never infer actual snowfall.
function mountainClimate50(season,elevation,clock,hour,choice){
 if(season!==4||![2,3].includes(choice))return {fog:0,snow:0,cold:false};
 const alt=livingClamp50((elevation-1850)/650),night=.65+.35*Math.cos((hour-5)*Math.PI/12),
 pulse=livingClamp50((Math.sin(clock*.047)+.46)*1.1);
 return {fog:alt*(.003+.004*night),snow:alt>0.22?livingClamp50(alt*pulse*night):0,cold:alt>.12}
}
function altitude50(r){
 if(!r)return 1320;
 if(isWorld()){
  const m=typeof mapScale31==='number'&&mapScale31>0?mapScale31:1;
  return 1320+(ground8(r.x,-r.s)-15.66)*m/.46
 }
 // Regional stage height is a stylized relief scale, not a measured altitude.
 const y=height(r.s);
 return 1320+Math.max(0,y-15)*10;
}
let snow50=null;
function mountainFrame50(r,t){
 if(!r||lesson||mode==='menu'||typeof T.Points!=='function'){
  if(snow50)snow50.visible=false;return
 }
 const w=mountainClimate50(activeSeason46(),altitude50(r),r.clock,scheduleHour39(r),state.weather);
 r.mountainFog50=w.fog?w.fog+.004:0;
 if(w.fog)scene.fog.density=Math.max(scene.fog.density,r.mountainFog50);
 if(w.snow<.08||state.eco||typeof inTunnel==='function'&&!isWorld()&&inTunnel(r.s)){
  if(snow50)snow50.visible=false;return
 }
 if(!snow50){
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.BufferAttribute(new Float32Array(144*3),3));
  snow50=new T.Points(g,new T.PointsMaterial({color:0xe4eef5,size:.10,transparent:true,opacity:.8,depthWrite:false}));
  snow50.frustumCulled=false;scene.add(snow50);
 }
 const p=snow50.geometry.attributes.position,base=camera.position;
 for(let i=0;i<144;i++){
  const s=i*97.13,wrap=(x,n)=>((x%n)+n)%n;
  p.array[i*3]=base.x+wrap(s*.429+r.clock*.48,32)-16;
  p.array[i*3+1]=base.y+wrap(s*.172-r.clock*1.45,20)-6;
  p.array[i*3+2]=base.z+wrap(s*.613+r.clock*.19,36)-18;
 }
 p.needsUpdate=true;snow50.visible=true;snow50.geometry.setDrawRange(0,Math.round(144*w.snow));
}
function festivalWait50(kind,season,hour){
 if(kind==='festival')return hour>=9&&hour<18?19:11;
 if(kind==='landslide')return season===2?29:22;
 if(kind==='construction'||kind==='maintenance')return hour>=7&&hour<18?15:9;
 return null;
}
// Animated hi-vis marshal on the existing blocked road segment. The marshal
// remains behind the existing barrier/within roadworks, never a second obstacle.
function marshal50(g,kind){
 if(!['construction','maintenance','festival','landslide','diversion'].includes(kind))return null;
 const m=new T.Group();g.add(m);m.position.set(kind==='festival'||kind==='landslide'?3.9:0,.0,3.3);
 roadMesh39(m,0x28343b,.36,.65,.25,0,.38,0);
 roadMesh39(m,0xf0a425,.48,.63,.27,0,.97,0);
 roadMesh39(m,0xe6ebdf,.49,.10,.28,0,.96,0);
 roadMesh39(m,0xb47e58,.28,.28,.25,0,1.44,0);
 roadMesh39(m,0xf7c84a,.35,.14,.31,0,1.61,0);
 const arm=new T.Group();arm.position.set(-.31,1.18,0);m.add(arm);
 roadMesh39(arm,0xe5a124,.15,.46,.17,0,-.13,0);
 roadMesh39(arm,0x9b5443,.065,.39,.07,0,-.49,0);
 roadMesh39(arm,0xc94335,.36,.25,.03,.15,-.65,0);
 return arm
}

;
// business50.js
// Offline transport-market simulation. Permits, companies, staff and money are fictional.
const markets50=[['Kathmandu Valley',0,0,1],['Pokhara',1,900,1.25],['Chitwan',2,650,1.18],['Bardibas',8,800,1.22]];
const rivals50=['Himalaya Transit','Valley Express','Terai Logistics'];
const roles50=[['Mechanic',1300,45],['Conductor',950,35],['Dispatcher',1500,55]];
const finite50=(x,d=0)=>Number.isFinite(x)?x:d;
const bound50=(x,a,b)=>Math.max(a,Math.min(b,finite50(x,a)));
const integer50=(x,a,b)=>Number.isSafeInteger(x)&&x>=a&&x<=b;
const day50=(s,r)=>Math.max(0,Math.floor(typeof businessAge46==='function'?businessAge46(s,r)/24:finite50(s.businessAge46)/24));
function validBusiness50(s){
 const b=s.business50;if(b==null)return true;
 if(!b||typeof b!=='object'||Array.isArray(b))return false;
 const arrays=[['permits',4,x=>integer50(x,0,10000000)],['crew',3,x=>typeof x==='boolean'],['rivals',3,x=>x&&integer50(x.fleet,1,24)&&integer50(x.rep,0,100)&&integer50(x.jobs,0,10000000)],['months',12,x=>x&&integer50(x.month,0,1000000)&&['income','fuel','wages','reserve','charges','net','jobs'].every(k=>Number.isSafeInteger(x[k])&&Math.abs(x[k])<1e12)]];
 for(const [k,n,check] of arrays)if(!Array.isArray(b[k])||b[k].length>n||!b[k].every(check)||(k!=='months'&&b[k].length!==n))return false;
 if(!integer50(b.last,0,10000000)||!integer50(b.hiring,0,1e10)||!integer50(b.permitSpend,0,1e10)||!integer50(b.serviceSpend,0,1e10))return false;
 return (s.owned||[]).every(v=>!v||((v.market50==null||integer50(v.market50,0,3))&&(v.service50==null||integer50(v.service50,0,1000000000))));
}
function book50(s){
 if(!s.business50||!validBusiness50(s)){
  s.business50={permits:[0,0,0,0],crew:[false,false,false],rivals:[{fleet:3,rep:65,jobs:0},{fleet:4,rep:58,jobs:0},{fleet:2,rep:70,jobs:0}],months:[],last:0,hiring:0,permitSpend:0,serviceSpend:0};
  for(const v of s.owned||[])if(v){delete v.market50;delete v.service50;}
 }
 return s.business50;
}
function monthly50(s,r){
 const b=book50(s),month=Math.floor(day50(s,r)/30);
 let row=b.months.find(x=>x.month===month);
 if(!row){row={month,income:0,fuel:0,wages:0,reserve:0,charges:0,net:0,jobs:0};b.months.unshift(row);b.months.sort((a,b)=>b.month-a.month);b.months.length=Math.min(12,b.months.length);}
 return row;
}
function validPermit50(s,i,r){return i===0||((s.business50?.permits?.[i]||0)>day50(s,r))}
function permit50(s,i){if(!s.firm||s.trip||!integer50(i,1,markets50.length-1)||validPermit50(s,i)||finite50(s.cash)<markets50[i][2])return false;
 const b=book50(s),fee=markets50[i][2];b.permits[i]=day50(s)+30;s.cash-=fee;b.permitSpend+=fee;const m=monthly50(s);m.charges+=fee;m.net-=fee;return true}
function crew50(s,i){if(!s.firm||s.trip||!integer50(i,0,roles50.length-1))return false;
 const b=book50(s),fee=roles50[i][1];if(b.crew[i]||finite50(s.cash)<fee)return false;
 b.crew[i]=true;s.cash-=fee;b.hiring+=fee;const m=monthly50(s);m.charges+=fee;m.net-=fee;return true}
function assignMarket50(s,id,i){const v=s.owned?.[id];if(!s.firm||s.trip||!v?.driver||!integer50(i,0,3)||!validPermit50(s,i))return false;v.market50=i;return true}
function serviceDue50(v){return v.service50!=null&&finite50(v.meters)>=v.service50}
function scheduleService50(s,id){const v=s.owned?.[id];if(!s.firm||s.trip||!v)return false;v.service50=Math.min(1000000000,Math.round(finite50(v.meters))+15000);return true}
function inspection50(s,id){const v=s.owned?.[id];if(!s.firm||s.trip||!v||!serviceDue50(v))return false;const b=book50(s),fee=(b.crew[0]?130:210)+Math.round(Math.max(0,100-finite50(v.condition32,100))*9);
 if(s.cash<fee)return false;s.cash-=fee;v.condition32=100;v.service50=Math.round(finite50(v.meters))+15000;b.serviceSpend+=fee;const m=monthly50(s);m.charges+=fee;m.net-=fee;return true}
function staffReady50(s,v,r){return validPermit50(s,v.market50||0,r)&&!serviceDue50(v)}
function staffMarket50(s,id,v,type,quote){
 const b=s.business50;if(!b||!validBusiness50(s))return quote;
 const market=markets50[v.market50||0]||markets50[0],rival=b.rivals[(v.market50||0)%3],ratings=bound50(s.companyRep45??50,0,100);
 const share=bound50(1+(ratings-rival.rep)*.002-rival.fleet*.005,.82,1.15);
 const crew=b.crew;const gross=Math.round(quote.gross*market[3]*share*(1+(crew[2]?.045:0)+(crew[1]&&type!==2?.045:0)));
 const fuel=Math.round(quote.fuel*(market[0]===markets50[0][0]?1:1.12));
 const reserve=Math.max(0,quote.reserve-(crew[0]?Math.min(quote.reserve,15):0));
 const wages=quote.wages+(crew[0]?45:0)+(crew[1]&&type!==2?35:0)+(crew[2]?55:0);
 const margin=gross-fuel-wages-reserve,loan=Math.min(Math.max(0,finite50(v.due)),Math.max(0,Math.floor(margin*.25)));
 return {...quote,gross,fuel,wages,reserve,loan,net:margin-loan,wear:quote.wear*(crew[0]?.85:1),market:market[0]};
}
function settleBusiness50(s,r,d){
 if(!s.firm||!r||r.free||!(r.gross>0))return 0;
 const b=book50(s),seq=Math.floor(finite50(s.done))+1;if(b.last>=seq)return 0;b.last=seq;
 for(let j=0;j<3;j++){const x=b.rivals[j];x.jobs+=x.fleet;const pulse=(seq+j*3)%7;x.rep=bound50(x.rep+(pulse===0?-3:pulse===3?2:0),0,100);if(seq%(7+j*2)===0)x.fleet=Math.min(24,x.fleet+1);}
 const f=d.fleet38||{},m=monthly50(s,r);m.income+=finite50(f.gross);m.fuel+=finite50(f.fuel);m.wages+=finite50(f.wages);m.reserve+=finite50(f.reserve);m.charges+=finite50(f.loan);m.net+=finite50(f.net);m.jobs+=finite50(f.jobs);
 // Existing fleet wages already included. Only fixed dispatcher payroll when active and no dispatched vehicles.
 const fee=b.crew[2]&&!f.jobs?roles50[2][2]:0;
 m.wages+=fee;m.net-=fee;if(fee){d.extra=finite50(d.extra)-fee;d.businessFee50=fee}
 return -fee;
}
function businessMenu50(){
 const b=book50(state),summary=line('Market reputation',Math.round(state.companyRep45??50)+'/100')+b.rivals.map((x,i)=>line(rivals50[i],x.fleet+' vehicles · '+x.rep+'/100 · '+x.jobs+' jobs')).join('')+'<p>Offline rival companies grow as paid shifts finish. Their reputation and fleets compete with your dispatched services.</p>';
 grid('Transport empire',summary,[[L('Dispatch map','सवारी नक्सा'),'dispatchMap50()'],[L('Regional permits','क्षेत्र अनुमति'),'permitMenu50()'],[L('Recruit staff','कर्मचारी भर्ती'),'crewMenu50()'],[L('Monthly fleet accounts','मासिक हिसाब'),'report50()'],[L('Vehicle inspections','सवारी निरीक्षण'),'inspectionMenu50()'],[L('Back','फर्कनुहोस्'),'company38()']]);
}
function permitMenu50(){const b=book50(state);grid('Regional permits','<p>Optional regional dispatch is available for 30 simulated days. Local work remains available. Existing player routes are unrestricted.</p>'+markets50.map((x,i)=>line(x[0],i===0?'Included':validPermit50(state,i)?(b.permits[i]-day50(state))+' days left':'Not active')).join(''),[...markets50.flatMap((x,i)=>state.firm&&!state.trip&&i&&!validPermit50(state,i)?[[x[0]+' · '+money(x[2]),'buyPermit50('+i+')']]:[]),['Back','businessMenu50()']]);}
function buyPermit50(i){if(mode==='menu'&&permit50(state,i))save();permitMenu50()}
function crewMenu50(){const b=book50(state);grid('Recruit staff','<p>One-time hire fees. Wages included in simulated staff jobs; mechanic cuts wear, conductor improves passenger fares, dispatcher improves gross and is paid standby on a shift with no staff jobs.</p>'+roles50.map((x,i)=>line(x[0],(b.crew[i]?'Employed':money(x[1]))+' · '+money(x[2])+'/shift')).join(''),[...roles50.flatMap((r,i)=>state.firm&&!state.trip&&!b.crew[i]?[[r[0]+' · '+money(r[1]),'hireCrew50('+i+')']]:[]),['Back','businessMenu50()']]);}
function hireCrew50(i){if(mode==='menu'&&crew50(state,i))save();crewMenu50()}
function dispatchMap50(){const b=book50(state),fleet=state.owned.flatMap((v,i)=>v?.driver?[i]:[]);grid('Fleet dispatch map','<div style="background:#17252a;border:1px solid #4b727d;padding:12px"><svg viewBox="0 0 300 120" style="width:100%;color:#e2dfc9"><path d="M135 63L36 28M135 63L80 100M135 63L244 89" fill="none" stroke="#70c9ae" stroke-width="3"/>'+[[135,63],[36,28],[80,100],[244,89]].map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="8" fill="#f8b951"/><text x="'+x+'" y="'+(y-12)+'" fill="currentColor" text-anchor="middle" font-size="10">'+markets50[i][0]+'</text><text x="'+x+'" y="'+(y+4)+'" fill="#000" text-anchor="middle" font-size="10">'+fleet.filter(j=>(state.owned[j].market50||0)===i).length+'</text>').join('')+'</svg></div><p>Strategic map, not live GPS. Drivers complete one simulated job per eligible paid shift.</p>'+fleet.map(i=>line(modelName(i),markets50[state.owned[i].market50||0][0]+(staffReady50(state,state.owned[i])?'':' · held'))).join(''),[...fleet.map(i=>[modelName(i),'chooseMarket50('+i+')']),['Back','businessMenu50()']]);}
function chooseMarket50(i){if(!state.owned[i]?.driver)return dispatchMap50();grid(modelName(i),'Assign regional contract',[...markets50.flatMap((r,j)=>validPermit50(state,j)?[[r[0],'setMarket50('+i+','+j+')']]:[]),['Back','dispatchMap50()']]);}
function setMarket50(i,j){if(mode==='menu'&&assignMarket50(state,i,j))save();dispatchMap50()}
function inspectionMenu50(){grid('Vehicle inspections','<p>Schedule optional service every 15 simulated km. Overdue staff vehicles wait until inspected. Inspecting restores mechanical condition.</p>'+state.owned.flatMap((v,i)=>v?[line(modelName(i),v.service50==null?'Not scheduled':serviceDue50(v)?'Due':((v.service50-v.meters)/1000).toFixed(1)+' km remaining')]:[]).join(''),[...state.owned.flatMap((v,i)=>v&&!state.trip&&state.firm&&(v.service50==null||serviceDue50(v))?[[modelName(i)+(v.service50==null?' · Schedule':' · Inspect'),'serviceAction50('+i+')']]:[]),['Back','businessMenu50()']]);}
function serviceAction50(i){if(mode==='menu'&&(state.owned[i]?.service50==null?scheduleService50(state,i):inspection50(state,i)))save();inspectionMenu50()}
function report50(){const b=book50(state);grid('Monthly fleet accounts','<p>30 simulated days per month. Fleet jobs and the new empire expenses are included; personal driving income remains in the existing ledger.</p>'+b.months.map(m=>'<h3>Month '+(m.month+1)+'</h3>'+line('Jobs',m.jobs)+line('Gross',money(m.income))+line('Fuel',money(-m.fuel))+line('Wages',money(-m.wages))+line('Maintenance reserves',money(-m.reserve))+line('Loans & new costs',money(-m.charges))+line('Fleet net',money(m.net))).join(''),[['Back','businessMenu50()']]);}

;
// freight50.js
// Fictional freight supply chains; all weights conserved within each contract.
// Stationary warehouse transfer: optional 3D forklift and accessible menu controls.
const supply50=[
 {name:['Medical cold chain','औषधि शीत श्रृंखला'],kind:'cold',type:2,a:7,b:121,mid:27,load:.45,pay:1.30},
 {name:['Farm to market','कृषि बजार'],kind:'cold',type:2,a:155,b:27,mid:121,load:.72,pay:1.22},
 {name:['Factory to retail','कारखाना देखि पसल'],kind:'freight',type:2,a:38,b:155,mid:27,load:.83,pay:1.26}
];
const supplyStart50=tasks48.length;tasks48.push(...supply50);
function supplyTask50(c){return Number.isInteger(c?.special48)?supply50[c.special48-supplyStart50]||null:null}
function supplyPlan50(c,j){
 const t=supply50[j-supplyStart50];if(!t)return c;
 const mid=first27+t.mid;if(!lots[mid]||mid===c.origin||mid===c.goal)return null;
 const a=quote9(c.origin,mid),b=quote9(mid,c.goal);
 if(!Number.isFinite(a.distance)||!Number.isFinite(b.distance)||a.distance<=0||b.distance<=0)return null;
 c.order=[c.origin,mid,c.goal];c.distance=a.distance+b.distance; c.gross=Math.round((a.gross+b.gross)*t.pay*.80);
 c.deadline48=Math.round(c.distance/5+160);return c;
}
function supplyState50(r){
 if(!supplyTask50(r?.contract))return null;
 let c=r.contract,f=r.freight50;
 if(!f||!Number.isInteger(f.stage)||f.stage!==c.index)f=r.freight50={stage:c.index,moved:0,front:0};
 f.moved=Math.max(0,Math.min(4,Number.isInteger(f.moved)?f.moved:0));
 return f;
}
function supplyStation50(r){return !!(r&&mode==='drive'&&!walking&&!r.handling&&!r.failed&&!r.pump11&&!r.free&&Math.abs(r.v)<.25&&r.goal===r.contract?.order[r.contract.index]&&guide8().near)}
function warehouseReady50(r){const f=supplyState50(r);return !f||f.moved===4}
function warehouseAction50(r){if(!supplyTask50(r?.contract)||warehouseReady50(r))return false;if(!supplyStation50(r))return true;
 r.hand=true;pause();warehouseMenu50();return true}
function palletMove50(r){const f=supplyState50(r);if(!f||f.moved>=4)return false;f.moved++;return true}
function warehouseMenu50(){
 const r=state.trip,f=supplyState50(r);if(mode!=='pause'||!f)return main35();
 const c=r.contract,t=supplyTask50(c),n=c.index===0?'Load pallets':c.index===c.order.length-1?'Unload pallets':'Cross-dock transfer';
 const kg=Math.round(mass13[modelID()][1]*c.payload48);
 grid(L(...t.name),line(L('Warehouse operation','गोदाम काम'),n)+line(L('Cargo weight','माल भार'),kg+' kg')+line(L('Pallet groups handled','प्यालेट समूह'),f.moved+'/4')+'<p>'+L('Use the stationary warehouse handling control. Midpoint transfer exchanges equal weight; the contracted mass does not disappear.','गोदाममा रोकिएर समान भारको सामान साट्नुहोस्।')+'</p>',
 [...(f.moved<4?[...(typeof forkStation52==='function'&&forkStation52(r)?[[L('Drive 3D forklift','फोर्कलिफ्ट चलाउनुहोस्'),'startForklift52()']]:[]),[L('Accessible pallet transfer (menu)','अर्को प्यालेट सार्नुहोस्'),'warehouseMoveUI50()']]:[]),
 [L('Resume and confirm service','यात्रामा फर्केर सेवा पक्का गर्नुहोस्'),'resume()'],[L('Back','फर्कनुहोस्'),'main35()']]);
}
function warehouseMoveUI50(){
 const r=state.trip,f=supplyState50(r);if(mode!=='pause'||!f||!r.hand||Math.abs(r.v)>.25||r.goal!==r.contract.order[r.contract.index]||tr!==r||!guide8().near)return main35();
 if(palletMove50(r))save();warehouseMenu50();
}
// Redistribution preserves gross mass and adjusts longitudinal load transfer.
function freightBias50(r){return Number.isFinite(r?.freightBias50)?Math.max(-.11,Math.min(.11,r.freightBias50)):0}
function freightMassBias50(r,dt){
 if(!r?.loaded||!freight9()||lesson||state.assist33||!Number.isFinite(r.front13)||!Number.isFinite(dt))return;
 const desired=freightBias50(r),f=Math.max(0,Math.min(1,dt*7)),prior=Number.isFinite(r.biasApplied50)?r.biasApplied50:0;
 r.biasApplied50=prior+(desired-prior)*f;
 // chassis13 computes its baseline using prior front13; blend only the
 // correction not yet reflected in its damped response.
 r.front13=Math.max(.23,Math.min(.77,r.front13+r.biasApplied50*(1-Math.exp(-9*dt))));
}
function freightScale50(r){
 if(!r?.loaded||!freight9()||r.free||r.failed||r.pump11||!r.hand||!Number.isFinite(r.v)||Math.abs(r.v)>.25||r.handling)return null;
 const site=tollNear49(r,true);
 if(!site||site.kind!=='weigh')return null;
 const receipts=tollReceipts49(r);if(!receipts.some(a=>a.id===site.id))return null;
 // Same complete-vehicle footprint test as the weighbridge, without its
 // driving-mode guard (menu is entered only after stopping on the pad).
 const p=tollCoord49(site,r.x,-r.s),q=car(),a=-Math.sin(r.yaw),b=-Math.cos(r.yaw),along=Math.abs(a*site.dx+b*site.dz),across=Math.abs(a*site.dz-b*site.dx);
 return !r.deck29&&[q.l,q.w,along,across].every(Number.isFinite)&&Math.abs(p.along)+along*q.l*.5+across*q.w*.5<12.6&&Math.abs(p.lateral)+across*q.l*.5+along*q.w*.5<site.half?site:null
}
function freightRedistribute50(r,n){if(![-.08,0,.08].includes(n))return false;r.freightBias50=n;return true}
function freightScaleMenu50(){
 const r=state.trip;if(mode!=='pause'||!freightScale50(r))return main35();
 const g=grossWeigh49(r,modelID(),mass13),b=freightBias50(r),front=Math.round((.52-.29*g.cargo/g.kg+b)*100);
 grid(L('Cargo redistribution','माल वितरण'),line(L('Gross mass (unchanged)','कुल भार'),g.kg+' kg')+line(L('Estimated front / rear share on level road','अगाडि / पछाडि भार'),front+'% / '+(100-front)+'%')+'<p>'+L('Redistribute the same load across the axles. This adjusts load balance but does not change gross mass or the existing scale receipt.','उही भारलाई धुरीमा बाँड्नुहोस्। कुल तौल बदलिँदैन।')+'</p>',[
 [L('Move load forward','माल अगाडि'),'freightRedistributeUI50(.08)'],[L('Balance load','भार मिलाउनुहोस्'),'freightRedistributeUI50(0)'],[L('Move load rearward','माल पछाडि'),'freightRedistributeUI50(-.08)'],[L('Resume','जारी राख्नुहोस्'),'resume()'],[L('Back','फर्कनुहोस्'),'main35()']]);
}
function freightRedistributeUI50(n){const r=state.trip;if(mode==='pause'&&freightScale50(r)&&freightRedistribute50(r,n))save();freightScaleMenu50()}
function freightPauseRows50(){
 const r=state.trip,rows=[];
 if(mode==='pause'){
 if(supplyTask50(r?.contract))rows.push([L('Warehouse manifest','गोदाम विवरण'),'warehouseMenu50()']);
 if(freightScale50(r))rows.push([L('Redistribute cargo at scale','तौल केन्द्रमा भार मिलाउनुहोस्'),'freightScaleMenu50()']);
 }
 return rows;
}
const baseSpecialQuote50=specialQuote48;
specialQuote48=function(j){const c=baseSpecialQuote50(j);return c?supplyPlan50(c,j):c}

;
// cabin50.js
// Owned livery and cabin options. No remote images, HTML, or executable data.
const panelKeys50=['front','rear','left','right','headL','headR','tyreL','tyreR']
const paint50=['#e0ad51','#71b7b1','#d35155','#d1d8dc']
const badge50=['None','Mountain','Sun','Compass']
const pattern50=['None','Twin stripe','Diagonal','Wave']
const trim50=['Factory','Tan leather','Burgundy','Blue fabric']
function style50(v){const x=v?.style50||{},idx=(k,n)=>Number.isInteger(x[k])&&x[k]>=0&&x[k]<n?x[k]:0;return {badge:idx('badge',4),pattern:idx('pattern',4),color:idx('color',4),trim:idx('trim',4),accessory:idx('accessory',3)}}
function panelValues50(v){const x=v?.panels50||{};return Object.fromEntries(panelKeys50.map(k=>[k,cabinClamp48(x[k],0,100)]))}
function accumulatePanels50(v,r){
 if(!v||!r?.damage38)return false
 const d=damageProfile38(r),old=r.panelSample50||{},next=panelValues50(v)
 for(const k of panelKeys50){const n=cabinClamp48(d[k],0,100);next[k]=cabinClamp48(next[k]+n-cabinClamp48(old[k],0,100),0,100)}
 r.panelSample50=Object.fromEntries(panelKeys50.map(k=>[k,cabinClamp48(d[k],0,100)]));v.panels50=next;return true
}
function capturePanels50(r){if(r?.owner&&!r.rental41&&!lesson&&typeof owned==='function')accumulatePanels50(owned(),r)}
function panelRepairCost50(v,k){return panelKeys50.includes(k)?Math.ceil(panelValues50(v)[k]*8):0}
function repairOwnedPanel50(s,v,k){
 const cost=panelRepairCost50(v,k);if(!v||!cost||!(s.cash>=cost))return false
 const p=panelValues50(v);p[k]=0;v.panels50=p;s.cash-=cost;return true
}
function personalStyle50(){
 if(!canCustom38())return
 const a=style50(owned()),p=panelValues50(owned())
 grid('Livery & interior','Custom graphics are local to this driver. Panel scars persist between shifts; cosmetic workshop charges are separate from trip incident costs.',[
 ['Company emblem · '+badge50[a.badge],"cycleStyle50('badge',4)"],
 ['Livery · '+pattern50[a.pattern],"cycleStyle50('pattern',4)"],
 ['Livery color · '+['Gold','Teal','Red','Silver'][a.color],"cycleStyle50('color',4)"],
 ['Seat & cabin trim · '+trim50[a.trim],"cycleStyle50('trim',4)"],
 ['Dashboard · '+['None','Prayer beads','Travel mug'][a.accessory],"cycleStyle50('accessory',3)"],
 ...panelKeys50.filter(k=>p[k]>.01).map(k=>['Restore '+k+' · '+Math.round(p[k])+'% · '+money(panelRepairCost50(owned(),k)),"restorePanel50('"+k+"')"]),
 ['Back','identity48()']])
}
function cycleStyle50(k,n){if(!canCustom38()||!['badge','pattern','color','trim','accessory'].includes(k))return;const a=style50(owned());a[k]=(a[k]+1)%n;owned().style50=style50({style50:a});save();personalStyle50()}
function restorePanel50(k){if(!canCustom38())return;if(!repairOwnedPanel50(state,owned(),k))notice('Insufficient balance or no damage');save();personalStyle50()}
function graphic50(ctx,a,w,h){
 const c=paint50[a.color];ctx.strokeStyle=c;ctx.fillStyle=c;ctx.lineWidth=h*.12
 if(a.pattern===1){ctx.fillRect(0,h*.30,w,h*.13);ctx.fillRect(0,h*.58,w,h*.11)}
 if(a.pattern===2){for(let x=-w*.2;x<w;x+=w*.19){ctx.beginPath();ctx.moveTo(x,h);ctx.lineTo(x+w*.2,0);ctx.stroke()}}
 if(a.pattern===3){ctx.beginPath();ctx.moveTo(0,h*.55);ctx.bezierCurveTo(w*.25,-h*.15,w*.37,h*1.4,w*.57,h*.45);ctx.bezierCurveTo(w*.73,0,w*.88,h*.95,w,h*.4);ctx.stroke()}
 if(a.badge){const x=w*.5,y=h*.5,R=h*.39;ctx.fillStyle='#17252d';ctx.beginPath();ctx.arc(x,y,R,0,Math.PI*2);ctx.fill();ctx.strokeStyle=c;ctx.lineWidth=3;ctx.stroke();ctx.fillStyle=c
  if(a.badge===1){ctx.beginPath();ctx.moveTo(x-R*.75,y+R*.58);ctx.lineTo(x-R*.12,y-R*.72);ctx.lineTo(x+R*.19,y-R*.16);ctx.lineTo(x+R*.34,y-R*.42);ctx.lineTo(x+R*.78,y+R*.58);ctx.fill()}
  else if(a.badge===2){ctx.beginPath();ctx.arc(x,y,R*.5,0,Math.PI*2);ctx.fill();for(let i=0;i<8;i++){const t=i*Math.PI/4;ctx.beginPath();ctx.moveTo(x+Math.cos(t)*R*.62,y+Math.sin(t)*R*.62);ctx.lineTo(x+Math.cos(t)*R*.86,y+Math.sin(t)*R*.86);ctx.stroke()}}
  else{ctx.beginPath();ctx.moveTo(x+R*.62,y-R*.62);ctx.lineTo(x-R*.17,y+R*.16);ctx.lineTo(x-R*.62,y+R*.62);ctx.lineTo(x+R*.16,y-R*.17);ctx.closePath();ctx.fill()}
 }
}
let livery50=null,mark50='',panelGroup50=null,panelMark50=''
function disposeGroup50(g){if(!g)return;g.removeFromParent();g.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.map?.dispose();o.material.dispose()}})}
function decal50(g,cv,w,h,x,y,z,rot){const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,toneMapped:false}));m.position.set(x,y,z);m.rotation.y=rot;g.add(m);return m}
function artCanvas50(w=512,h=128){const cv=document.createElement('canvas');cv.width=w;cv.height=h;return cv}
function exterior50(m,r){
 if(!m)return
 const a=style50(owned()),q=car(),id=modelID(),key=[id,a.badge,a.pattern,a.color].join('/');seatCovers50(q,a)
 if(mark50!==key||livery50?.parent!==m){disposeGroup50(livery50);mark50=key;livery50=new T.Group();m.add(livery50)
  if(a.badge||a.pattern)for(const side of [-1,1]){const cv=artCanvas50();graphic50(cv.getContext('2d'),a,cv.width,cv.height);decal50(livery50,cv,Math.min(q.l*.50,3.5),.32,side*(q.w*.5+.09),q.h*.36,state.k===2?-q.l*.5+1.6:0,side*Math.PI/2)}
 }
 if(panelMark50!==id||panelGroup50?.parent!==m){
  disposeGroup50(panelGroup50);panelMark50=id;panelGroup50=new T.Group();m.add(panelGroup50)
  for(const k of ['front','rear','left','right']){
   const cv=artCanvas50(192,96),c=cv.getContext('2d');c.strokeStyle='#352f2c';c.lineWidth=2
   for(let n=0;n<16;n++){const x=(n*37)%180,y=(n*27)%88;c.beginPath();c.moveTo(x,y);c.lineTo(x+9,y+4);c.lineTo(x+18,y+1);c.stroke()}
   const side=k==='left'||k==='right',s=k==='left'||k==='front'?-1:1
   const o=decal50(panelGroup50,cv,side?Math.min(2.1,q.l*.38):q.w*.72,.26,side?s*(q.w*.5+.102):0,q.h*.27,side?0:s*(q.l*.5+.21),side?s*Math.PI/2:s===1?0:Math.PI);o.userData.panel50=k
  }
 }
 const p=panelValues50(owned()),d=r?.damage38?damageProfile38(r):null
 for(const o of panelGroup50.children){const k=o.userData.panel50;const n=r?.owner&&!r.rental41?Math.max(p[k],d?.[k]||0):mode==='menu'?p[k]:d?.[k]||0;o.material.opacity=cabinClamp48(n/45);o.visible=n>.5}
}
function cabinPrefs50(s){return {visor:[0,1,2].includes(s.visor50)?s.visor50:0}}
function cabinControls50(){
 if(mode!=='pause'||!tr)return
 grid('Cab fittings','Sun visor shades the upper windscreen. Window changes ventilation and engine audio. Mirrors use the existing live rear-view render.',[
 ['Window · '+(windowDown?'Open':'Closed'),"cabinSet50('window')"],
 ['Sun visor · '+['Stowed','Half','Down'][cabinPrefs50(state).visor],"cabinSet50('visor')"],
 ['Mirrors · '+(tr.fold22?'Folded':'Open'),"cabinSet50('mirror')"],
 ['Mirror angle / elevation','cabOpen45()'],['Back','cabinMenu48()'],['Resume','resume()']])
}
function cabinSet50(k){if(mode!=='pause'||!tr)return;if(k==='visor')state.visor50=(cabinPrefs50(state).visor+1)%3;else if(k==='window')windowDown=!windowDown;else if(k==='mirror')tr.fold22=!tr.fold22;save();cabinControls50()}
let cabinProps50=null,visorMesh50=null,accessoryMesh50=[],trimMesh50=null
function fittingFrame50(){
 if(!cab.visible||mode==='menu'){if(cabinProps50)cabinProps50.visible=false;return}
 if(!cabinProps50){
  cabinProps50=new T.Group();panel21.add(cabinProps50)
  const rect=(color)=>{const m=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({color,depthWrite:false}));cabinProps50.add(m);return m}
  visorMesh50=rect(0x272b2c);trimMesh50=rect(0xcbaa88)
  for(let i=0;i<12;i++)accessoryMesh50.push(rect(i%2?0x9c5233:0xcbb076))
 }
 cabinProps50.visible=true
 const a=style50(owned()),v=cabinPrefs50(state).visor,w=camera.aspect
 visorMesh50.visible=v>0;project21(visorMesh50,w*.37,1-(v===1?.105:.19),w*.95,v===1?.21:.38,.49)
 trimMesh50.visible=a.trim>0
 trimMesh50.material.color.setHex([0,0xa68158,0x763a45,0x416c88][a.trim]);project21(trimMesh50,-w*.25,-.82,w*.7,.1,.70)
 for(let i=0;i<accessoryMesh50.length;i++){const o=accessoryMesh50[i];o.visible=a.accessory===1||a.accessory===2&&i<2;if(a.accessory===1){let t=i/(accessoryMesh50.length-1)*Math.PI;project21(o,-w*.12+Math.cos(t)*.065,.85-Math.sin(t)*.23,.025,.031,.56)}
  else if(a.accessory===2)project21(o,-w*.55,-.52+i*.074,i?.095:.084,i?.025:.13,.64)}
}
function repairSingle50(r,k){
 if(!r?.damage38||!panelKeys50.includes(k))return 0
 const d=damageProfile38(r),before=cabinClamp48(r.damage,0,100),sum=panelKeys50.reduce((n,k)=>n+cabinClamp48(d[k],0,100),0),part=cabinClamp48(d[k],0,100)
 if(!part||!sum)return 0
 const restored=before*part/sum
 d[k]=0;r.damage=Math.max(0,before-restored);d.total=r.damage;r.fixed=Math.max(0,Number(r.fixed)||0)+restored
 if(k.startsWith('tyre')&&!d.tyreL&&!d.tyreR){r.flat=false;r.tyre=Math.max(85,Number(r.tyre)||0)}
 if(r.damage<85&&r.fuel>0&&r.gearWear13<85)r.failed=false
 return restored
}
// The procedural interior has dedicated original seat colors. Replace those
// vertices in the active rig's interior only, preserving all other surfaces.
// Alternate reference vehicle models keep their original seats.
let seatRig50=null,seatTrim50=-1,seatAreas50=[]
function seatCovers50(q,a){
 if(typeof rig16==='undefined'||!rig16?.parts||typeof ref25==='function'&&ref25(modelID())||rig16.i===11)return
 if(seatRig50===rig16.parts&&seatTrim50===a.trim)return
 if(seatRig50!==rig16.parts){
  seatRig50=rig16.parts;seatAreas50=[]
  const base=new T.Color(state.k===1?0x3f566e:0x3b454e)
  rig16.parts.traverse(o=>{if(!o.isMesh||!o.geometry?.attributes?.color||!o.geometry?.attributes?.position)return
   const c=o.geometry.attributes.color,p=o.geometry.attributes.position,indices=[]
   for(let i=0;i<c.count;i++)if(Math.abs(c.getX(i)-base.r)<1e-5&&Math.abs(c.getY(i)-base.g)<1e-5&&Math.abs(c.getZ(i)-base.b)<1e-5&&Math.abs(p.getX(i))<q.w*.5-.15&&p.getY(i)>q.h*.32&&p.getY(i)<q.h*.95)indices.push(i)
   if(indices.length)seatAreas50.push({c,indices,base})
  })
 }
 for(const area of seatAreas50){const color=a.trim?new T.Color([0,0xa68158,0x763a45,0x416c88][a.trim]):area.base;for(const i of area.indices)area.c.setXYZ(i,color.r,color.g,color.b);area.c.needsUpdate=true}
 seatTrim50=a.trim
}

;
// services50.js
// In-game transport desk, pricing and navigable 2-D terminal interior. All rates,
// tickets, seats, room layouts and charter offers are simulation values.
const serviceCap50=n=>Math.max(0,Math.min(64,Math.floor(Number.isFinite(n)?n:0)));
function servicePumpPrice50(base,s,r,ev){
 const age=typeof businessAge46==='function'?businessAge46(s,r):0;
 const day=Math.max(0,Math.floor(age/24)),region=Math.max(0,Math.floor(Number(s.region)||0));
 const regional=[1,1.04,1.07,1.01,1.06,1.03,1.08,1.02][region%8],
 cycle=[1,.97,1.025,1.04,.99,1.02,.98][day%7];
 return Math.max(1,Math.round(base*(ev?1+(regional-1)*.45:regional)*cycle));
}
let booking50=null;
function bookable50(){
 return mode==='menu'&&!state.trip&&!freight9()&&!reserved24(modelID())&&serviceCap50(car().load)>0;
}
function bookPlan50(q,origin,goal,capacity,seats,label='Intercity reserved service'){
 const ids=[...new Set(seats)].filter(n=>Number.isInteger(n)&&n>=1&&n<=serviceCap50(capacity)).sort((a,b)=>a-b);
 if(origin===goal||!ids.length||!q||!Number.isFinite(q.gross)||!Number.isFinite(q.distance))return null;
 return {...q,order:[origin,goal],index:0,origin,goal,count:ids.length,booking50:ids,charter50:label,gross:Math.round(q.gross*(.55+.45*ids.length/serviceCap50(capacity)))};
}
function serviceHome50(){
 if(state.trip)return busy32();
 const rows=[];
 if(bookable50())rows.push(['Reserve bus seats · departure planner','bookingOrigin50()'],['Group charters · school, tour, hotel, airport','charterMenu50()']);
 rows.push(['School / specialist vehicle duties','duty22()'],['Airport and hotel taxi transfers','airport28()'],['Driver training for selected vehicle','serviceTutorial50()'],['Back','closePanel()']);
 grid(L('Passenger transport desk','यात्री यातायात डेस्क'),L('Select a scheduled route, group charter, taxi transfer or practice course. Rates and seat reservations are for the game.','खेलभित्रको यात्री सेवा र अभ्यास छान्नुहोस्।'),rows);
}
function bookingOrigin50(){
 if(!bookable50())return serviceHome50();
 grid('Booking · select terminal','Choose a departure bay.',mappedTerminals46().map(i=>[stopName(i),'bookingDestination50('+i+')']).concat([['Back','serviceHome50()']]));
}
function bookingDestination50(a){
 if(!bookable50()||!mappedTerminals46().includes(a))return serviceHome50();
 grid('Booking · '+stopName(a),'Choose a destination.',mappedTerminals46().filter(i=>i!==a).map(i=>[stopName(i),'bookingStart50('+a+','+i+')']).concat([['Back','bookingOrigin50()']]));
}
function bookingStart50(a,b,kind=-1){
 if(!bookable50()||!lots[a]||!lots[b]||a===b)return serviceHome50();
 booking50={a,b,model:modelID(),seats:[],label:charterOffers50[kind]?.label||'Intercity reserved service'};bookingDesk50();
}
function bookingDesk50(){
 const p=booking50;if(!p||!bookable50()||p.model!==modelID())return serviceHome50();
 const q=quote9(p.a,p.b),cap=serviceCap50(car().load),plan=bookPlan50(q,p.a,p.b,cap,p.seats,p.label);
 const seats=Array.from({length:cap},(_,i)=>i+1);
 const cols=state.k===1?4:3;
 const seatHtml='<div style="display:grid;grid-template-columns:repeat('+cols+',1fr);gap:4px;max-width:330px;margin:auto">'+seats.map(n=>'<button style="margin:0;padding:6px;background:'+(p.seats.includes(n)?'#22736c':'#36434d')+'" onclick="bookingToggle50('+n+')">'+(p.seats.includes(n)?'✓ ':'')+n+'</button>').join('')+'</div>';
 grid('Reserve seats · '+p.label,line(stopName(p.a),stopName(p.b))+line('Booked',p.seats.length+'/'+cap)+line('Estimated gross',money(plan?.gross||0))+'<p>Front of vehicle ↑ · Tap individual seats or fill all seats.</p>'+seatHtml,[['Select all / clear','bookingAll50()'],...(plan?[['Confirm and start shift','bookingAccept50()']]:[]),['Cancel','serviceHome50()']]);
}
function bookingToggle50(n){
 if(!booking50||booking50.model!==modelID()||!bookable50()||!Number.isInteger(n)||n<1||n>serviceCap50(car().load))return;
 const i=booking50.seats.indexOf(n);if(i>=0)booking50.seats.splice(i,1);else booking50.seats.push(n);bookingDesk50();
}
function bookingAll50(){if(!booking50||!bookable50()||booking50.model!==modelID())return;const n=serviceCap50(car().load);booking50.seats=booking50.seats.length===n?[]:Array.from({length:n},(_,i)=>i+1);bookingDesk50()}
function bookingAccept50(){
 const p=booking50;if(!p||!bookable50()||p.model!==modelID())return serviceHome50();
 const q=bookPlan50(quote9(p.a,p.b),p.a,p.b,car().load,p.seats,p.label);if(!q)return bookingDesk50();
 booking50=null;accept9(p.a,p.b,q);
}
const charterOffers50=[
 {label:'School group charter',a:15,b:109},
 {label:'Tourist heritage shuttle',a:38,b:155},
 {label:'Airport group transfer',a:15,b:38},
 {label:'Hotel group transfer',a:49,b:120}
];
function charterMenu50(){
 if(!bookable50())return serviceHome50();
 grid('Group charter assignments','Reserved seat manifests and direct pickup-to-drop routes at mapped stops. Fictional service destinations.',charterOffers50.flatMap((o,i)=>{
  const a=first27+o.a,b=first27+o.b;
  return lots[a]&&lots[b]?[[o.label+' · '+stopName(a)+' → '+stopName(b),'bookingStart50('+a+','+b+','+i+')']]:[];
 }).concat([['Back','serviceHome50()']]));
}
function manifestRows50(r){
 if(!r?.contract||!Array.isArray(r.manifest))return [];
 const c=r.contract,assigned=Array.isArray(c.booking50)?c.booking50:null,checks=Array.isArray(r.checkedTickets50)?r.checkedTickets50:[];
 const active=r.manifest.map((m,i)=>({i,origin:m?.[0],dest:m?.[1],fare:m?.[2],seat:assigned?.[i]??null,checked:checks.includes(i)})).filter(o=>Number.isInteger(o.origin)&&Number.isInteger(o.dest)&&Number.isFinite(o.fare));
 return active.slice(-64);
}
function conductorReady50(){return mode==='pause'&&tr===state.trip&&!lesson&&!walking&&!freight9()&&tr?.loaded&&tr.contract&&facilityCanPark49(tr)}
function conductorCheck50(r,i){
 if(!r||!r.loaded||!Number.isInteger(i)||!manifestRows50(r).some(q=>q.i===i&&!q.checked))return false;
 if(!Array.isArray(r.checkedTickets50))r.checkedTickets50=[];
 r.checkedTickets50.push(i);r.checkedTickets50=r.checkedTickets50.slice(-64);
 return true;
}
function conductorMenu50(){
 if(mode!=='pause'||!tr||freight9()||!tr.contract)return;
 const rows=manifestRows50(tr),ready=conductorReady50(),checked=rows.filter(x=>x.checked).length;
 grid('Conductor · ticket manifest',line('Booked seats',tr.contract.booking50?.join(', ')||'Standard manifest')+line('Ticket checks',checked+'/'+rows.length)+line('Collected fares',money(tr.tickets||0))+'<p>'+(!ready?'Park with handbrake and open this desk after boarding.':'Tap each recorded ticket to check it. This never collects the fare twice.')+'</p>',
 rows.map(q=>[(q.checked?'✓ ':'')+(q.seat?'Seat '+q.seat:'Ticket '+(q.i+1))+' · '+stopName(q.origin)+' → '+stopName(q.dest)+' · '+money(q.fare),ready&&!q.checked?'conductorTap50('+q.i+')':'conductorMenu50()']).concat([['Resume','resume()']]));
}
function conductorTap50(i){if(conductorReady50()&&conductorCheck50(tr,i))save();conductorMenu50()}
const serviceRoomCells50=[['Entrance','Waiting area','Dispatch'],['Canteen','Lobby','Workshop'],['Rest area','Corridor','Fuel desk']];
let serviceRoom50=null;
function serviceRoomStart50(){
 if(typeof startRoom52==='function')return startRoom52();
 if(mode!=='pause'||!facilityIdle49()||!facilityLocation49())return notice('Park and apply the handbrake at a service stop.');
 serviceRoom50={r:tr,x:0,y:0};serviceRoomMenu50();
}
function serviceRoomMove50(p,dx,dy){
 if(!p||!Number.isInteger(dx)||!Number.isInteger(dy)||Math.abs(dx)+Math.abs(dy)!==1)return false;
 const x=p.x+dx,y=p.y+dy;if(x<0||x>2||y<0||y>2)return false;p.x=x;p.y=y;return true;
}
function serviceRoomMenu50(){
 const p=serviceRoom50;if(!p||p.r!==tr||mode!=='pause'||!facilityIdle49()||!facilityLocation49())return;
 const room=serviceRoomCells50[p.y][p.x],routes={'Dispatch':'facilityOffice49()', 'Workshop':'facilityMenu49()', 'Fuel desk':'stationOpen45()', 'Canteen':'driverLifeMenu46()', 'Rest area':'driverLifeMenu46()'};
 const map='<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px">'+serviceRoomCells50.flatMap((row,y)=>row.map((n,x)=>'<div style="padding:10px 3px;text-align:center;border:1px solid #576c74;background:'+(x===p.x&&y===p.y?'#28746a':'#26323b')+'">'+(x===p.x&&y===p.y?'● ':'')+n+'</div>')).join('')+'</div>';
 const buttons=[['↑ Forward',0,-1],['↓ Back',0,1],['← Left',-1,0],['Right →',1,0]].filter(([,dx,dy])=>p.x+dx>=0&&p.x+dx<3&&p.y+dy>=0&&p.y+dy<3).map(([n,dx,dy])=>[n,'serviceRoomStep50('+dx+','+dy+')']);
 if(routes[room]&&!(room==='Dispatch'&&facilityLocation49().kind!=='terminal'))buttons.unshift(['Use '+room,routes[room]]);
 grid('Service stop interior · '+room,'<p>Walk room-to-room in this 2D floor plan. Service actions use the parked vehicle and actual in-game prices.</p>'+map,buttons.concat([['Exit to service centre','facilityMenu49()'],['Return to vehicle','resume()']]));
}
function serviceRoomStep50(dx,dy){if(serviceRoom50&&serviceRoom50.r===tr&&mode==='pause')serviceRoomMove50(serviceRoom50,dx,dy);serviceRoomMenu50()}
function serviceTutorial50(){
 if(state.trip||mode!=='menu')return busy32();
 const cat=['Microbus','Coach','Truck'][state.k]||'Vehicle';
 const lessonTip=['Keep clear of pedestrians and use low-speed progressive braking at every stop.','Allow a wider turning path and longer brake distance; align the coach before reversing.','Use low gears uphill, keep a large stopping gap when loaded, and make wide careful reversing corrections.'][state.k];
 grid(cat+' training academy',modelName(modelID())+'<p>'+lessonTip+'</p><p>Practice leaves career money unchanged. Choose guided stops or reverse parking.</p>',[['Basic driving and three successful stops','training(false)'],['Precision parking','training(true)'],['Reverse parking academy','parkingMenu48()'],['Truck trailer handling practice','startTrailer49()'],['Back','serviceHome50()']]);
}
function serviceHomeRows50(){return mode==='menu'&&!state.trip?[[L('Passenger booking, charters & driving academy','यात्री बुकिङ र अभ्यास'),'serviceHome50()']]:[]}
function servicePauseRows50(){return mode==='pause'&&tr&&!lesson?[[L('Walk through service stop','सेवा केन्द्र भित्र हिँड्नुहोस्'),'serviceRoomStart50()'],...(!freight9()&&tr.contract?[[L('Conductor ticket checks','कन्डक्टर टिकट जाँच'),'conductorMenu50()']]:[])]:[]}

;
// convoy50.js
// Optional direct two-player practice convoy. No server, real GPS, chat or career rewards.
let convoyPeer50=null, convoyChannel50=null, convoyGhost50=null, convoyRemote50=null, convoyLast50=0, convoyEpoch50=0;
function convoyScope50(r){
 if(!r||!r.free||!r.network)return null;
 const ids=[r.contract?.origin??r.start19,r.contract?.goal??r.goal].map(v=>Number.isInteger(v)?v:-1);
 return [r.osm28?1:0,r.compact30?1:0,r.scale31??-1,ids.join(':')].join('/');
}
function convoyPacket50(r,t){
 const map=convoyScope50(r);
 if(!map||![r.x,r.s,r.yaw,r.v].every(Number.isFinite))return null;
 return {v:1,map,x:r.x,s:r.s,y:r.yaw,speed:r.v,t};
}
function validConvoy50(p){
 return !!p&&p.v===1&&typeof p.map==='string'&&/^[01]\/[01]\/-?\d{1,2}\/-?\d{1,8}:-?\d{1,8}$/.test(p.map)&&[p.x,p.s,p.y,p.speed,p.t].every(Number.isFinite)&&Math.abs(p.x)<1e6&&Math.abs(p.s)<1e6&&Math.abs(p.y)<100&&Math.abs(p.speed)<100&&p.t>=0;
}
function convoyConnect50(ch){
 convoyChannel50=ch;ch.onopen=()=>convoyStatus50('Connected · same free-drive route required');
 ch.onclose=()=>{convoyRemote50=null;convoyStatus50('Disconnected')};
 ch.onerror=()=>convoyStatus50('Connection interrupted');
 ch.onmessage=e=>{try{if(typeof e.data!=='string'||e.data.length>512)return;const p=JSON.parse(e.data);if(validConvoy50(p))convoyRemote50={...p,received:performance.now()}}catch{}};
}
function convoyStatus50(t){const el=document.getElementById('convoyStatus50');if(el)el.textContent=t}
function convoyClose50(){++convoyEpoch50;try{convoyChannel50?.close();convoyPeer50?.close()}catch{}convoyChannel50=convoyPeer50=convoyRemote50=null;if(convoyGhost50)convoyGhost50.visible=false;convoyStatus50('Not connected')}
function convoyCreate50(){
 convoyClose50();const pc=new RTCPeerConnection({iceServers:[]});convoyPeer50=pc;
 pc.ondatachannel=e=>{if(e.channel.label==='yatra50')convoyConnect50(e.channel);else e.channel.close()};
 pc.onconnectionstatechange=()=>{if(['failed','closed','disconnected'].includes(pc.connectionState))convoyStatus50(pc.connectionState)};
 return pc;
}
function convoyICE50(pc){return new Promise(resolve=>{if(pc.iceGatheringState==='complete')return resolve();const fn=()=>{if(pc.iceGatheringState==='complete'){clearTimeout(timer);pc.removeEventListener('icegatheringstatechange',fn);resolve()}};const timer=setTimeout(()=>{pc.removeEventListener('icegatheringstatechange',fn);resolve()},7000);pc.addEventListener('icegatheringstatechange',fn)})}
async function convoyOffer50(answer=false){
 try{
  const input=document.getElementById('peerText50');if(!input)return;
  let offer;if(answer){offer=JSON.parse(input.value);if(offer.type!=='offer'||typeof offer.sdp!=='string'||offer.sdp.length>65536)throw Error('Invalid offer')}
  const pc=convoyCreate50();const epoch=convoyEpoch50;convoyStatus50('Preparing connection…');
  if(answer){await pc.setRemoteDescription(offer);await pc.setLocalDescription(await pc.createAnswer())}
  else {convoyConnect50(pc.createDataChannel('yatra50',{ordered:false,maxRetransmits:0}));await pc.setLocalDescription(await pc.createOffer())}
  await convoyICE50(pc);if(epoch!==convoyEpoch50)return;
  input.value=JSON.stringify(pc.localDescription);convoyStatus50(answer?'Copy your answer to the host':'Copy your offer to the other player')
 }catch{convoyStatus50('Unable to prepare connection. Check the code and try again.')}
}
async function convoyJoin50(){
 try{const pc=convoyPeer50;const a=JSON.parse(document.getElementById('peerText50').value);if(!pc||a.type!=='answer'||typeof a.sdp!=='string'||a.sdp.length>65536)throw Error();await pc.setRemoteDescription(a);convoyStatus50('Connecting…')}catch{convoyStatus50('Invalid answer or missing host offer')}
}
function convoyMenu50(){
 if(typeof RTCPeerConnection==='undefined')return grid('Live convoy prototype','WebRTC is unavailable in this browser. Offline convoy exchange still works.',[['Back','expansionMenu48()']]);
 grid('Live convoy prototype','Direct two-player experimental connection on the same local network. Both players must use the same mapped free drive. Exchange codes privately; no public server or matchmaking. Codes may contain local-network addressing details. Remote marker does not collide or affect earnings.',[['Create host offer','convoyOffer50()'],['Answer pasted host offer','convoyOffer50(true)'],['Accept pasted answer','convoyJoin50()'],['Disconnect','convoyClose50()'],['Back','expansionMenu48()']]);
 const el=document.createElement('textarea');el.id='peerText50';el.maxLength=70000;el.rows=4;el.placeholder='Paste offer or answer, or copy generated code';el.style.cssText='width:100%;box-sizing:border-box;color:#eee;background:#17232d;resize:vertical';$('panel').insertBefore(el,$('panel').querySelector('button'));
 const status=document.createElement('p');status.id='convoyStatus50';status.textContent=convoyChannel50?.readyState==='open'?'Connected':'Not connected';el.after(status);
}
function convoyFrame50(t){
 if(convoyGhost50)convoyGhost50.visible=false;
 if(mode!=='drive'||typeof tr==='undefined'||!tr?.free||!tr.network||convoyChannel50?.readyState!=='open')return;
 if(t-convoyLast50>150&&convoyChannel50.bufferedAmount<4096){convoyLast50=t;const p=convoyPacket50(tr,t);if(p)try{convoyChannel50.send(JSON.stringify(p))}catch{}}
 const p=convoyRemote50;if(!p||performance.now()-p.received>3000||p.map!==convoyScope50(tr)||Math.hypot(p.x-tr.x,p.s-tr.s)>180)return;
 if(typeof THREE==='undefined'||typeof scene==='undefined')return;
 // Low-cost translucent remote van. Marker not a collision object.
 if(!convoyGhost50){convoyGhost50=new THREE.Mesh(new THREE.BoxGeometry(2.1,2.5,5.1),new THREE.MeshBasicMaterial({color:0x4ddaff,transparent:true,opacity:.5,depthWrite:false}));scene.add(convoyGhost50)}
 const y=rideY28(p.x,-p.s,p.y);if(!Number.isFinite(y))return;
 convoyGhost50.position.set(p.x,y+1.25,-p.s);convoyGhost50.rotation.y=p.y;convoyGhost50.visible=true;
}

;
// wheel50.js
// Configurable nonstandard browser steering wheel axis mapping. UI requires a real connected device.
let wheelNeutral50=true,wheelActive50=false,wheelAt50=-Infinity,wheelPrevious50=false,wheelGear50=[];
function wheelAxis50(p,i,fallback){const n=p?.axes?.[i];return Number.isFinite(n)?Math.max(-1,Math.min(1,n)):fallback}
function wheelConfig50(s){
 const x=s.wheel50||{};return {enabled:x.enabled===true,steer:[0,1,2,3,4,5,6,7].includes(x.steer)?x.steer:0,gas:[0,1,2,3,4,5,6,7].includes(x.gas)?x.gas:1,brake:[0,1,2,3,4,5,6,7].includes(x.brake)?x.brake:2,invert:x.invert===true,shiftUp:Number.isInteger(x.shiftUp)&&x.shiftUp>=0&&x.shiftUp<32?x.shiftUp:4,shiftDown:Number.isInteger(x.shiftDown)&&x.shiftDown>=0&&x.shiftDown<32?x.shiftDown:5}
}
function wheelSample50(p,c){
 if(!p||p.axes?.length<=Math.max(c.steer,c.gas,c.brake)||new Set([c.steer,c.gas,c.brake]).size!==3)return null;
 const pedal=i=>{const v=wheelAxis50(p,i,c.invert?-1:1);return Math.max(0,Math.min(1,(c.invert?v+1:1-v)/2))};
 const turn=-wheelAxis50(p,c.steer,0);return {turn:Math.abs(turn)<.07?0:turn,gas:pedal(c.gas),brake:pedal(c.brake),up:!!p.buttons?.[c.shiftUp]?.pressed,down:!!p.buttons?.[c.shiftDown]?.pressed}
}
function wheelRelease50(){if(wheelActive50){padTurn=0;padGas=padBrake=false;padLevel9=[1,1]}wheelActive50=false;wheelNeutral50=true;wheelGear50=[]}
function wheelFrame50(t){
 const c=wheelConfig50(state);if(!c.enabled||window.YatraFiles||!navigator.getGamepads||document.hidden||mode!=='drive'||lesson){wheelRelease50();return false}
 if(t-wheelAt50<25)return wheelActive50;
 wheelAt50=t;let p;try{p=Array.from(navigator.getGamepads()).find(p=>p?.connected&&p.mapping!=='standard')}catch{wheelRelease50();return false}
 const v=wheelSample50(p,c);if(!v){wheelRelease50();return false}
 wheelActive50=true;
 if(wheelNeutral50){padTurn=0;padGas=padBrake=false;padLevel9=[1,1];if(Math.abs(v.turn)<.1&&v.gas<.08&&v.brake<.08&&!v.up&&!v.down)wheelNeutral50=false;return true}
 padTurn=v.turn;padGas=v.gas>.08;padBrake=v.brake>.08;padLevel9=[v.gas,v.brake];
 // Gear changes use the existing verified keyboard input, retaining clutch restrictions.
 if(v.up&&!wheelGear50[0])shiftGear(1);
 if(v.down&&!wheelGear50[1])shiftGear(-1);
 wheelGear50=[v.up,v.down];return true
}
function wheelMenu50(){
 const c=wheelConfig50(state);
 let device='No nonstandard wheel detected';try{const p=Array.from(navigator.getGamepads()).find(p=>p?.connected&&p.mapping!=='standard');if(p)device=p.axes.length+' axes / '+p.buttons.length+' buttons available'}catch{}
 grid('Steering wheel / pedals','Browser only. Connect the wheel, select separate axis numbers and pedal polarity. Release pedals and centre steering before driving. Uses existing Q/E gear rules. Physical hardware not yet certified. '+device,[
  ['Wheel input · '+(c.enabled?'On':'Off'),'wheelSet50("enabled")'],['Steering axis · '+c.steer,'wheelSet50("steer")'],['Throttle axis · '+c.gas,'wheelSet50("gas")'],['Brake axis · '+c.brake,'wheelSet50("brake")'],['Pedal polarity · '+(c.invert?'Rest −1':'Rest +1'),'wheelSet50("invert")'],['Upshift button · '+c.shiftUp,'wheelSet50("shiftUp")'],['Downshift button · '+c.shiftDown,'wheelSet50("shiftDown")'],['Back','controlSetup48()']
 ])
}
function wheelSet50(k){const c=wheelConfig50(state);if(!(k in c))return;c[k]=typeof c[k]==='boolean'?!c[k]:(c[k]+1)%(k.startsWith('shift')?32:8);state.wheel50=c;wheelRelease50();save();wheelMenu50()}
if(typeof addEventListener==='function'){addEventListener('blur',wheelRelease50);addEventListener('gamepaddisconnected',wheelRelease50)}

;
// realism51.js
// Realism refresh: photographed CC0 surface maps, bounded material sampling,
// micro-normal lighting and separate battery / balanced / cinematic tiers.
// Main physics, collision geometry and game clock are never modified.
const realism51Color={value:null},realism51Normals={value:null},realism51Level={value:0},realism51Sun={value:new V(0,1,0)},realism51Dark={value:0};
let realism51Mode=-1,realism51Pending=0,realism51Ready=false,realism51Sky=null,realism51Tex=[],realism51Env=null;
function realisticTier51(s,compat=false){return compat||s.eco||s.quality===0?0:[0,1,2].includes(s.realism51)?s.realism51:1}
function realismReady51(){const t=realisticTier51(state,window.safe11);return !t||!!(realism51Tex[t===2?1:0]?.color.image&&realism51Tex[t===2?1:0]?.normal.image)}
function tex51(path,srgb=true,optional=false){
 const tx=graphics62.texture(path,()=>{if(!optional){realism51Pending--;if(realism51Pending===0)realism51Ready=true}},()=>{if(!optional){realism51Pending--;realism51Ready=false;realism51Level.value=0}});
 if(srgb)tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return tx
}
function realismTier51(){
 const level=realisticTier51(state,window.safe11);
 if(level===realism51Mode)return;
 realism51Mode=level;realism51Level.value=0;
 finishMaterials60(level);
 renderer.toneMapping=level?T.ACESFilmicToneMapping:T.NoToneMapping;renderer.toneMappingExposure=level===2?1.10:level===1?1.09:1;
 if(!level){if(realism51Env)restoreVehicleReflection51();for(const m of realism51Tex){m?.color.dispose();m?.normal.dispose()}realism51Tex=[];realism51Color.value=realism51Normals.value=null;if(realism51Sky){realism51Sky.dispose();realism51Sky=null}skyPhoto51.value=null;return}
 const idx=level===2?1:0;
 for(let i=0;i<realism51Tex.length;i++)if(i!==idx&&realism51Tex[i]){realism51Tex[i].color.dispose();realism51Tex[i].normal.dispose();realism51Tex[i]=null}
 if(!realism51Tex[idx]){
  realism51Pending=2;realism51Ready=false;
  realism51Tex[idx]={color:tex51(level===2?'color-ultra.jpg':'color-balanced.jpg'),normal:tex51('normal.jpg',false)}
 }else if(realism51Tex[idx].color.image&&realism51Tex[idx].normal.image){realism51Ready=true;realism51Pending=0}
 realism51Color.value=realism51Tex[idx].color;realism51Normals.value=realism51Tex[idx].normal;
 if(!realism51Sky){realism51Sky=tex51('sky.jpg',true,true);realism51Sky.mapping=T.EquirectangularReflectionMapping}
}
function restoreVehicleReflection51(){if(!realism51Env)return;for(const [m,power,env] of realism51Env){m.envMap=env;m.envMapIntensity=power;m.needsUpdate=true}realism51Env=null}
function setVehicleReflection51(){
 if(realism51Env||!realism51Sky?.image||!custom12.car)return;
 const mats=[custom12.car,custom12.trim,custom12.glass].filter(Boolean);realism51Env=mats.map(m=>[m,m.envMapIntensity,m.envMap]);
 for(const m of mats){m.envMap=realism51Sky;m.envMapIntensity=(m===custom12.glass ? .56 : .86);m.needsUpdate=true}
}
function realismFrame51(){
 realismTier51();
 if(realism51Mode&&realismReady51()){realism51Level.value=realism51Mode;realism51Sun.value.copy(skyPos19.value).normalize();realism51Dark.value=dusk18.value;setVehicleReflection51();if(realism51Env)for(const [m] of realism51Env)m.envMapIntensity=(m===custom12.glass ? .56 : .86)*Math.max(.12,1-.88*dusk18.value)}
 else realism51Level.value=0;
}
function setRealism51(index,showMenu=true){
 if(window.safe11&&index>0)return notice('Switch off Compatibility first');
 state.realism51=[0,1,2].includes(index)?index:1;
 state.visual33=state.realism51;state.maxPerf57=false;
 if(index===2){state.quality=3;state.eco=0;state.texture31=2;state.adapt=1}
 if(index===1){state.quality=Math.max(1,state.quality);state.eco=0;state.texture31=Math.max(1,state.texture31||1)}
 if(index===0){state.quality=0;state.eco=1;state.texture31=0;state.adapt=1;state.fps=0}
 quality();realismTier51();if(showMenu){save();realismMenu51()}
}
function realismMenu51(){
 const active=realisticTier51(state,window.safe11);
 const mark = i => active===i?' ✓':'';
 const blur = blurLevel60(state);
 const desc = !cinema60.supported && active
   ? L('This device uses surface lighting and shadows.','यो उपकरणमा सतहको प्रकाश र छाया उपलब्ध छ।')
   : L('Choose Cinematic for full lighting. Try Dusk in Sound & weather for golden hour.','पूरा प्रकाशका लागि सिनेमाटिक र सुनौलो घामका लागि ध्वनि र मौसममा साँझ रोज्नुहोस्।');
 grid(L('Visual realism','यथार्थ दृश्य'),desc,[
  [L('Battery saver','ब्याट्री बचत')+mark(0),'setRealism51(0)'],
  [L('Balanced','सन्तुलित')+mark(1),'setRealism51(1)'],
  [L('Cinematic','सिनेमाटिक')+mark(2),'setRealism51(2)'],
  ...(active && cinema60.supported ? [
   [L('Motion blur','गतिको धमिलोपन')+' · '+[L('Off','बन्द'),L('Light','हल्का'),L('Strong','धेरै')][blur],
    'state.blur60='+(blur+1)%3+';save();realismMenu51()'],
   [L('Bloom','प्रकाशको चमक')+' · '+(state.bloom60===false?L('Off','बन्द'):L('On','चालु')),
    'state.bloom60=state.bloom60===false;save();realismMenu51()']
  ] : []),
  [L('Back','फर्कनुहोस्'),'display33()']
 ])
}
const oldRealLand51=land18.onBeforeCompile;
land18.onBeforeCompile=s=>{
 oldRealLand51(s);
 Object.assign(s.uniforms,{realColor51:realism51Color,realNormal51:realism51Normals,realLevel51:realism51Level,realSun51:realism51Sun,realDark51:realism51Dark,detail60:daylight60.grain,direct60:daylight60.light,tint60:daylight60.lightColor,gold60:daylight60.gold,reflectPass60:daylight60.reflections});
 s.fragmentShader=`uniform bool reflectPass60;uniform sampler2D realColor51,realNormal51,detail60;uniform float direct60,gold60;uniform vec3 tint60;uniform float realLevel51,realDark51;uniform vec3 realSun51;
 vec2 cellUV51(vec2 cell,vec2 p){
  // Mirror repeat for continuous sampling; leave half a percent margin at atlas boundaries.
  vec2 f=abs(fract(p*.5)*2.-1.);
  return (vec2(cell.x,1.-cell.y)+.006+.988*f)/vec2(3.,2.);
 }
 vec3 samplePhoto51(vec2 cell,vec2 uv){return texture2D(realColor51,cellUV51(cell,uv)).rgb;}
 // Correct the tangent directions whenever the atlas UV mirrors.
 vec2 atlasSlope60(vec2 cell,vec2 uv){
  vec2 gradient=texture2D(realNormal51,cellUV51(cell,uv)).rg*2.-1.;
  return gradient*sign(fract(uv*.5)-.5);
 }
 vec3 environment60(vec3 ray,sampler2D range19,float bend19,float cloud19){
  float u=1.-abs(fract(atan(ray.x,-ray.z)/3.14159+.216+bend19)*2.-1.);
  vec3 ridge=texture2D(range19,vec2(u,clamp(.083+ray.y*2.9,.004,.995))).rgb;
  vec3 sky=mix(vec3(.48,.66,.81),vec3(.09,.28,.58),smoothstep(.02,.75,ray.y));
  sky+=gold60*vec3(.6,.18,.022)*exp(-max(0.,ray.y)*4.);
  vec3 environment=mix(ridge,sky,smoothstep(.27,.36,ray.y));
  environment=mix(environment,vec3(.45,.5,.53),cloud19*.74);
  environment=mix(environment,environment*vec3(1.19,.69,.47)+vec3(.16,.047,.013),gold60*.9);
  return mix(environment,vec3(.009,.016,.034),realDark51);
 }
 `+s.fragmentShader.replace('#include <alphamap_fragment>',`
 vec2 relief60=vec2(0.);
 vec2 axes60=vec2(0.,0.);
 float rough60=1.;
 float spec60=0.;
 bool water60=layer>5.5&&layer<6.5;
 bool glass60=layer>11.5&&layer<12.5;
 // All surface classification uses existing batched geometry, preserving road markings.
 if(realLevel51>.5&&dist<180.){
  vec3 n=normalize(cross(dFdx(place18),dFdy(place18)));
  vec3 nn=abs(n);float fade51=1.-smoothstep(32.,165.,dist);
  float detail51=realLevel51>1.5?.88:.73;
  vec2 plane60=nn.y>.68?p:vec2(nn.x>nn.z?p.y:p.x,place18.y);
  axes60=vec2(nn.y>.68?0.:1.,nn.x>nn.z?1.:0.);
  vec4 grit60=texture2D(detail60,plane60*.72);
  float weather60=texture2D(detail60,plane60*.057).a;
  vec2 micro60=(grit60.rg*2.-1.)*fade51;
  float grain60=(grit60.a-.5)*.49+(weather60-.5)*.56;
  if(layer>.5&&layer<1.5){
   vec2 uv51=mat2(.934,.357,-.357,.934)*p*.291;
   vec3 photo51=samplePhoto51(vec2(0.,0.),uv51);
   float multi51=texture2D(grain18,p*.013).r;
   // Break up repeated aggregate with long patches and dry mineral flecks.
   float patch62=smoothstep(.24,.81,weather60*.68+multi51*.32);
   photo51*=mix(vec3(.86,.89,.92),vec3(1.15,1.085,1.),patch62)*(1.-.49*rain18);
   photo51*=1.+(multi51-.5)*.21+(grit60.b-.5)*.18*fade51;
   float film60=rain18*smoothstep(.22,.68,weather60+.14*(1.-grit60.b));
   rough60=mix(clamp(.53+.48*grit60.b,.45,.94),.13,film60);
   spec60=.17+.68*film60;
   vec2 relief62=mat2(.934,-.357,.357,.934)*atlasSlope60(vec2(0.,0.),uv51);
   relief60=(.46*relief62*fade51+.13*micro60)*(1.-.85*film60);
   diffuseColor.rgb=mix(diffuseColor.rgb,photo51*(1.+grain60*mix(.44,1.,fade51))*vec3(.95,.99,1.025),fade51*detail51);
  }else if(layer>1.5&&layer<2.5){
   relief60=.29*micro60;
   rough60=.52+.44*grit60.b;
   spec60=.12;
   vec3 soil51=samplePhoto51(vec2(1.,1.),p*.29)*(1.-.38*rain18);
   diffuseColor.rgb=mix(diffuseColor.rgb,soil51,fade51*detail51*.8);
  }else if(layer>2.5&&layer<3.5){
   relief60=.27*micro60;
   vec3 field51=samplePhoto51(vec2(0.,1.),p*.24)*vec3(.72,.91,.61);
   field51=mix(field51,samplePhoto51(vec2(1.,1.),p*.075),smoothstep(.60,.9,macro)*.43);
   diffuseColor.rgb=mix(diffuseColor.rgb,field51*(1.-.24*rain18),fade51*detail51*.83);
  }else if(layer>3.5&&layer<4.5){
   relief60=.36*micro60;
   diffuseColor.rgb*=1.+grain60*fade51;
  }else if(water60){
   // Sheared, counter-moving wave normals. The reflected horizon moves with the camera.
   vec2 flow=p*vec2(.033,.091);
   float drift60=texture2D(detail60,p*.025+vec2(0.,clock18*.003)).a;
   flow+=vec2(.23,-.15)*drift60;
   vec2 chop=texture2D(detail60,flow+clock18*vec2(.007,.023)).rg-.5;
   vec2 swell=texture2D(detail60,flow.yx*.49-clock18*vec2(.014,.009)).rg-.5;
   relief60=chop*.12+swell*.145;
   relief60+=vec2(.018*sin(p.x*1.9+clock18+drift60*9.),.015*sin(p.y*2.3-clock18+drift60*13.));
   rough60=.115+.14*grit60.b;
   spec60=.86;
   diffuseColor.rgb*=vec3(.55,.73,.76);
  }else if(glass60){
   spec60=fade51;
   rough60=.14;
  }else if(layer>10.5&&layer<11.5){
   vec2 wallUV60=plane60*.42;
   vec3 plaster60=samplePhoto51(vec2(2.,0.),wallUV60);
   float mottling60=dot(plaster60,vec3(.23,.64,.13));
   diffuseColor.rgb*=mix(1.,clamp(.72+.81*mottling60+grain60*.36,.57,1.18),fade51);
   relief60=atlasSlope60(vec2(2.,0.),wallUV60)*fade51*.23+.065*micro60;
  }else if(layer>7.5&&layer<8.5){
   vec2 uv51=vec2(nn.x>nn.z?p.y:p.x,place18.y)/2.;
   vec3 brick51=samplePhoto51(vec2(1.,0.),uv51);
   relief60=atlasSlope60(vec2(1.,0.),uv51)*.51*fade51+micro60*.09;
   float shade51=1.+grain60*.44;
   diffuseColor.rgb=mix(diffuseColor.rgb,brick51*shade51,fade51*detail51*.8);
  }else if(layer>8.5&&layer<10.5){
   vec2 uv51=plane60*.67;
   vec3 cement51=samplePhoto51(vec2(2.,0.),uv51);
   relief60=atlasSlope60(vec2(2.,0.),uv51)*.38*fade51+.105*micro60;
   rough60=.51+.41*grit60.b-.24*rain18;
   spec60=.15+.24*rain18;
   float shade51=1.+grain60*.68;
   diffuseColor.rgb=mix(diffuseColor.rgb,cement51*shade51*(1.-.38*rain18),fade51*detail51*.71);
  }
 }
 #include <alphamap_fragment>`)
 .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
  if(realLevel51>.5 && dist<180.){
   vec3 u60=axes60.x<.5||axes60.y<.5?vec3(1.,0.,0.):vec3(0.,0.,1.);
   vec3 v60=axes60.x<.5?vec3(0.,0.,1.):vec3(0.,1.,0.);
   vec3 slope60=mat3(viewMatrix)*(u60*relief60.x+v60*relief60.y);
   normal=normalize(normal+slope60-normal*dot(slope60,normal));
  }`)
 .replace('#include <opaque_fragment>',`
  if(spec60>0.){
   vec3 view60=normalize(vViewPosition);
   vec3 ray60=inverseTransformDirection(reflect(-view60,normal),viewMatrix);
   float grazing60=pow(1.-clamp(dot(view60,normal),0.,1.),5.);
   float fresnel60=.035+.965*grazing60;
   float gloss60=1.-rough60;
   float coverage60=1.-smoothstep(100.,180.,dist);
   float shine60=pow(max(0.,dot(ray60,realSun51)),mix(9.,410.,gloss60*gloss60));
   float sunMask60=smoothstep(.001,.038,dot(reflectedLight.directDiffuse,vec3(.333)));
   outgoingLight+=direct60*tint60*spec60*shine60*(.19+2.2*gloss60)*sunMask60*coverage60;
   if(water60||glass60||rain18>.04){
    float reflect60=spec60*(.04+fresnel60*.55)*gloss60;
    if(water60)reflect60=.12+.47*fresnel60;
    if(glass60)reflect60=.13+.37*fresnel60;
    outgoingLight=mix(outgoingLight,environment60(ray60,range19,bend19,cloud19),reflect60*coverage60);
   }
  }
  #include <opaque_fragment>
  // Encode reflection strength in the opaque offscreen alpha channel only.
  if(reflectPass60&&spec60>0.){
   if(water60)gl_FragColor.a=.22;
   else if(layer>.5&&layer<1.5&&rain18>.15)gl_FragColor.a=1.-.45*spec60*rain18;
  }`);
};
land18.customProgramCacheKey=()=> 'land-relief60';
land18.needsUpdate=true;
// Keep the local mountain panorama; photo skies are sampled above its silhouettes only.
const skyPhoto51={value:null},skyPhotoReady51={value:0};
sky.material.uniforms.photoCloud51=skyPhoto51;sky.material.uniforms.photoReady51=skyPhotoReady51;sky.material.uniforms.realLevel51=realism51Level;
sky.material.fragmentShader='uniform sampler2D photoCloud51; uniform float realLevel51,photoReady51;\n'+sky.material.fragmentShader.replace('float glow=sin(3.14159*darkness);',`
 if(realLevel51>.5&&photoReady51>.5&&h>.36){
  vec2 uv51=vec2(fract(angle+.5),clamp(.5+asin(clamp(d.y,-1.,1.))/3.14159265,.0,1.));
  vec3 cloud51=texture2D(photoCloud51,uv51).rgb;
  float blend51=smoothstep(.36,.76,h)*.66*(1.-cloud*.39);
  day=mix(day,cloud51,blend51);
 }
 float glow=sin(3.14159*darkness);`);
sky.material.needsUpdate=true;
function realismSkyFrame51(){skyPhotoReady51.value=realism51Sky?.image?1:0;if(skyPhotoReady51.value)skyPhoto51.value=realism51Sky}
// Preserve existing facade photographs/signboards. Detail is added from the
// new real masonry photographs with a separate subtle glazing reflection.
function realismFacade51(mat){
 if(!mat||mat.userData.realism51)return;mat.userData.realism51=true;
 const prev=mat.onBeforeCompile;
 mat.onBeforeCompile=s=>{
  prev(s);
  Object.assign(s.uniforms,{realFacadeColor51:realism51Color,realFacadeLevel51:realism51Level,realFacadeSky51:skyPhoto51,realFacadeSkyReady51:skyPhotoReady51,realFacadeDark51:realism51Dark});
  s.vertexShader='varying vec3 facadeWorld51;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfacadeWorld51=(modelMatrix*vec4(position,1.)).xyz;');
  s.fragmentShader=`varying vec3 facadeWorld51;uniform sampler2D realFacadeColor51,realFacadeSky51;uniform float realFacadeLevel51,realFacadeSkyReady51,realFacadeDark51;
 vec2 facadeUV51(vec2 cell,vec2 p){return (vec2(cell.x,1.-cell.y)+.006+.988*abs(fract(p*.5)*2.-1.))/vec2(3.,2.);}
 `+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
  if(realFacadeLevel51>.5){
   float d51=length(vViewPosition);
   if(d51<105.){
    vec3 N51=normalize(cross(dFdx(facadeWorld51),dFdy(facadeWorld51)));
    vec3 absN51=abs(N51);vec2 u51=vec2(absN51.x>absN51.z?facadeWorld51.z:facadeWorld51.x,facadeWorld51.y);
    float detailFade51=(1.-smoothstep(15.,100.,d51))*(realFacadeLevel51>1.5?1.:.7);
    float warmth51=diffuseColor.r-diffuseColor.b;
    vec3 material51=texture2D(realFacadeColor51,facadeUV51(warmth51>.035?vec2(1.,0.):vec2(2.,0.),u51*.5)).rgb;
    float tone51=dot(material51,vec3(.2126,.7152,.0722));
    float luma51=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
    float glass51=smoothstep(.0,.035,diffuseColor.b-diffuseColor.r)*smoothstep(.015,.047,luma51)*(1.-smoothstep(.15,.26,luma51));
    diffuseColor.rgb*=mix(1.,clamp(.79+.8*tone51,.72,1.18),detailFade51*(1.-glass51));
    // Subtle floor overhang shade, fading before it can shimmer in the distance.
    float floor62=fract(vMapUv.y*12.);
    float lintel62=smoothstep(.85,.985,floor62)*(1.-absN51.y);
    diffuseColor.rgb*=1.-.17*lintel62*detailFade51;
    if(realFacadeSkyReady51>.5&&glass51>.04&&absN51.y<.4){
     vec3 ray51=reflect(normalize(facadeWorld51-cameraPosition),N51);
     vec2 ref51=vec2(fract(atan(ray51.x,-ray51.z)/6.2831853+.5),clamp(.5+asin(clamp(ray51.y,-1.,1.))/3.14159265,0.,1.));
     vec3 reflection51=texture2D(realFacadeSky51,ref51).rgb;
     float edge62=1.-abs(dot(normalize(cameraPosition-facadeWorld51),N51));
     float fresnel62=.25+.54*edge62*edge62;
     diffuseColor.rgb=mix(diffuseColor.rgb,reflection51*.47,glass51*detailFade51*fresnel62*(1.-realFacadeDark51));
    }
   }
  }`);
 };
 mat.customProgramCacheKey=()=> 'facade-realism51-v1';mat.needsUpdate=true;
}

;
// rig52.js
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

;
// forklift52.js
// Warehouse work cell: separate 3D scene, tied to the current stationary
// supply-chain receipt. Exit never changes road position or grants partial cargo.
let forkYard52=null;
const forkClamp52=(n,a,b)=>Math.max(a,Math.min(b,n));
function forkNew52(moved=0){
 return {x:0,z:-6,yaw:0,v:0,carry:false,waiting:false,lift:0,moved:forkClamp52(moved,0,4),hits:0,held:{},view:0,msg:'Drive to the marked pallet; stop with forks aligned.'}
}
function forkPoint52(s){return {x:s.x+Math.sin(s.yaw)*1.53,z:s.z+Math.cos(s.yaw)*1.53}}
function forkNear52(s,z){
 const p=forkPoint52(s);
 return Math.hypot(p.x,p.z-z)<.56&&Math.cos(s.yaw)>.91&&Math.abs(s.v)<.14
}
// Yards have a clear central aisle, shelf racks at both sides and a stationary
// truck dock. Bounding radii conservative for the machine and raised fork load.
function forkClear52(s){
 const p=forkPoint52(s);
 if(Math.abs(s.x)>4.35||s.z< -8.2||s.z>6.1||Math.abs(p.x)>4.75||p.z< -8.6||p.z>6.0)return false;
 if(Math.abs(p.x)>3.10&&Math.abs(p.z)<6.5)return false;
 if(Math.abs(s.x)>3.15&&Math.abs(s.z)<6.5)return false;
 // A resting source pallet cannot be driven through. Forks may enter the slots.
 if(!s.carry&&!s.waiting&&s.moved<4&&Math.hypot(s.x,s.z+3)<1.25)return false;
 return true
}
function forkTick52(s,dt,th,steer){
 if(!s||s.moved>=4)return;
 dt=forkClamp52(Number.isFinite(dt)?dt:0,0,.067);th=forkClamp52(th||0,-1,1);steer=forkClamp52(steer||0,-1,1);
 const target=th*(s.carry?1.55:2.35),acc=th?2.4:5.5;
 let v=s.v+forkClamp52(target-s.v,-acc*dt,acc*dt);
 let n={...s,v,yaw:s.yaw+steer*v*dt*.51};
 n.x+=Math.sin(n.yaw)*v*dt;n.z+=Math.cos(n.yaw)*v*dt;
 if(!forkClear52(n)){
  if(Math.abs(v)>.08&&!s.hitHold){s.hits++;s.msg='Contact — reverse clear of the pallet, shelf or dock.';s.hitHold=.65}
  s.v=0
 }else{Object.assign(s,n)}
 s.hitHold=Math.max(0,(s.hitHold||0)-dt)
 if(s.waiting&&s.z<-5.3&&Math.abs(s.x)<1.2){s.waiting=false;s.msg="Next pallet staged safely. Drive forward to pick it up."}
 s.lift+=(+(s.carry)-s.lift)*Math.min(1,dt*5)
}
function forkAction52(s,commit){
 if(!s||s.moved>=4)return false;
 if(!s.carry){
  if(s.waiting){s.msg='Reverse behind the green staging line for the next pallet.';return false}
  if(!forkNear52(s,-3)){s.msg='Stop and align your forks with the pickup pallet.';return false}
  s.carry=true;s.msg='Pallet raised. Drive slowly to the gold delivery bay.';return true
 }
 if(!forkNear52(s,4.8)){s.msg='Stop with raised pallet aligned inside the delivery bay.';return false}
 if(!commit(s.moved)){s.msg='Warehouse receipt changed; return to the truck.';return false}
 s.carry=false;s.moved++;s.waiting=s.moved<4;s.msg=s.moved===4?'Warehouse complete. Return to truck and confirm service.':'Pallet transferred. Reverse behind green staging line to stage next pallet.';
 return true
}
function forkStation52(r){
 return !!(r&&r===state.trip&&r===tr&&(mode==='pause'||mode==='forklift52')&&supplyTask50(r.contract)&&!r.free&&!r.failed&&!r.pump11&&!r.handling&&r.hand&&Math.abs(r.v)<.25&&r.goal===r.contract.order[r.contract.index]&&guide8().near)
}
function forkCommit52(s,expected){
 if(mode!=='forklift52'||s!==forkYard52||!forkStation52(s.trip)||s.trip.contract.index!==s.stage)return false;
 const f=supplyState50(s.trip);
 if(!f||f.moved!==expected||!palletMove50(s.trip))return false;
 save();return true
}
function forkBox52(g,c,x,y,z,w,h,d){
 const o=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color:c,roughness:.65,metalness:c===0x28373c?.24:.05}));o.position.set(x,y,z);g.add(o);return o
}
function forkScene52(s){
 const g=s.scene=new T.Scene();g.background=new T.Color(0x9baab4);g.add(new T.HemisphereLight(0xe5f4ff,0x7a7b75,1.4));
 const light=new T.DirectionalLight(0xffeed6,2.15);light.position.set(-6,10,-5);g.add(light);
 forkBox52(g,0x929ca0,0,-.14,0,12,.25,20);
 for(const x of [-5.7,5.7]){forkBox52(g,0xb7b8b4,x,1.6,0,.16,3.2,20);for(let z=-7;z<=7;z+=3.5){
   // industrial rack frames and cargo stacked off the aisle
   forkBox52(g,0x2f4854,x*.77,1.3,z,1.65,.16,2.65);
   forkBox52(g,0x374b57,x*.77,.78,z,1.65,.16,2.65);
   for(const zz of [z-1.22,z+1.22])forkBox52(g,0x1a4f73,x*.77,1.4,zz,.13,2.8,.13);
   for(const y of [1.17,1.72])forkBox52(g,0xb9986a,x*.77,y,z,1.48,.5,1.2)
 }}
 for(let z=-8;z<6;z+=1.5)forkBox52(g,0xf4c453,0,.002,z,.065,.013,.85);
 forkBox52(g,0x67d0ac,0,.02,-5.3,2.6,.025,.09);
 for(const z of [-3,4.8]){for(const x of [-.89,.89])forkBox52(g,z<0?0x67d0ac:0xffbf49,x,.01,z,.07,.024,1.9);for(const d of [-.95,.95])forkBox52(g,z<0?0x67d0ac:0xffbf49,0,.01,z+d,1.8,.024,.07)}
 // A stationary docked cargo truck, visually outside the work-cell limits.
 forkBox52(g,0x3b4b54,0,.71,7.8,2.6,.29,3.4);forkBox52(g,0x8dacae,0,2.0,9,2.65,2.5,1.6);
 for(const x of [-1.13,1.13])for(const z of [7.3,8.65]){const wheel=new T.Mesh(new T.CylinderGeometry(.43,.43,.29,16),new T.MeshStandardMaterial({color:0x1e2529}));wheel.rotation.z=Math.PI/2;wheel.position.set(x,.45,z);g.add(wheel)}
 // Forklift: chassis, detailed counterweight, cage/mast, independently raised forks.
 const m=s.model=new T.Group();g.add(m);
 forkBox52(m,0xf0a724,0,.54,-.15,1.25,.68,1.9);forkBox52(m,0x28373c,0,.88,-.38,1.16,.21,1.0);
 forkBox52(m,0x343f42,0,1.10,-.26,.38,.36,.35);
 for(const x of [-.55,.55]){
  for(const z of [-.68,.64]){const wheel=new T.Mesh(new T.CylinderGeometry(.31,.31,.21,16),new T.MeshStandardMaterial({color:0x23282b,roughness:.91}));wheel.rotation.z=Math.PI/2;wheel.position.set(x,.31,z);m.add(wheel)}
  for(const z of [-.75,.38])forkBox52(m,0x28373c,x,1.62,z,.075,1.45,.08);
  forkBox52(m,0x354347,x,.98,.82,.11,1.91,.12);
 }
 forkBox52(m,0xe5a324,0,2.34,-.18,1.24,.09,1.30);
 s.forks=new T.Group();m.add(s.forks);for(const x of [-.37,.37]){forkBox52(s.forks,0x28373c,x,.10,1.18,.13,.09,.96);forkBox52(s.forks,0x28373c,x,.34,.79,.13,.5,.12)}
 const pallet=s.pallet=new T.Group();g.add(pallet);
 for(const x of [-.44,0,.44])forkBox52(pallet,0x765a35,x,.08,0,.14,.16,.83);
 for(const z of [-.33,0,.33])forkBox52(pallet,0xb39264,0,.15,z,1.06,.085,.22);
 for(const x of [-.25,.25])for(const z of [-.19,.19]){forkBox52(pallet,0xc3a174,x,.42,z,.48,.46,.36);forkBox52(pallet,0xe7c58b,x,.655,z,.07,.014,.37)}
 s.camera=new T.PerspectiveCamera(55,innerWidth/innerHeight,.1,70)
}
function forkUI52(){
 if(document.getElementById('forkUI52'))return;
 const st=document.createElement('style');st.textContent=`#forkUI52{position:fixed;inset:0;z-index:75;pointer-events:none;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:auto auto 1fr auto;gap:.5rem;padding:.5rem;color:white}#forkUI52[hidden]{display:none}#forkUI52 header,#forkUI52 p{grid-column:1/3;background:#132f36ee;margin:0;padding:.5rem;border-radius:.6rem;pointer-events:auto}#forkUI52 header{display:flex;align-items:center;justify-content:space-between}#forkUI52 button{pointer-events:auto;touch-action:none;border:1px solid #88b4a6;background:#1c414ce8;border-radius:.55rem;color:#fff;padding:.7em;font-weight:700;font-size:clamp(15px,2.5vh,22px)}#forkUI52 .forkAct{grid-column:1/3;text-align:center;align-self:start}#forkUI52 .forkDrive{display:flex;gap:.3rem;align-self:end}#forkUI52 .forkDrive:last-child{justify-content:end}#forkUI52 .forkDrive button{min-height:54px;min-width:56px}`;document.head.append(st)
 const ui=document.createElement('section');ui.id='forkUI52';ui.hidden=true;ui.innerHTML='<header><button id="forkExit52">‹ Truck</button><b>Warehouse forklift</b><button id="forkView52">View</button></header><p><b id="forkInfo52"></b><br><span id="forkMsg52"></span></p><div class="forkAct"><button id="forkAction52" class="gold">Lift pallet</button></div><div class="forkDrive"><button data-fork52="left">◀</button><button data-fork52="right">▶</button></div><div class="forkDrive"><button data-fork52="back">R</button><button data-fork52="forward">D</button></div>';document.body.append(ui);
 $('forkExit52').onclick=exitForklift52;$('forkView52').onclick=()=>{if(forkYard52)forkYard52.view^=1};$('forkAction52').onclick=()=>{if(forkYard52)forkAction52(forkYard52,n=>forkCommit52(forkYard52,n))};
 for(const b of ui.querySelectorAll('[data-fork52]')){b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);if(forkYard52)forkYard52.held[b.dataset.fork52]=1};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>{if(forkYard52)forkYard52.held[b.dataset.fork52]=0}}
}
function startForklift52(){
 const r=state.trip;if(mode!=='pause'||!forkStation52(r))return warehouseMenu50();
 const f=supplyState50(r);if(f.moved>=4)return warehouseMenu50();
 forkUI52();closePanel();mode='forklift52';mute();show('hud',false);show('forkUI52',true);
 const s=forkYard52=forkNew52(f.moved);s.trip=r;s.stage=r.contract.index;s.last=performance.now();forkScene52(s)
}
function exitForklift52(){
 if(mode!=='forklift52')return;
 if(forkYard52){forkYard52.scene.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});forkYard52=null}
 show('forkUI52',false);show('hud',true);mode='pause';now=performance.now();warehouseMenu50()
}
function drawForklift52(t){
 const s=forkYard52;if(!s)return;
 const dt=forkClamp52((t-s.last)/1000,0,.067);s.last=t;
 if(document.hidden){s.held={};s.v=0;return}
 forkTick52(s,dt,(s.held.forward||0)-(s.held.back||0),(s.held.right||0)-(s.held.left||0));
 s.model.position.set(s.x,0,s.z);s.model.rotation.y=s.yaw;s.forks.position.y=s.lift*.49;
 const p=forkPoint52(s);s.pallet.visible=s.moved<4&&!s.waiting;s.pallet.position.set(s.carry?p.x:0,s.carry?s.lift*.49:0,s.carry?p.z:-3);s.pallet.rotation.y=s.carry?s.yaw:0;
 const cam=s.camera;if(cam.aspect!==innerWidth/innerHeight){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
 if(s.view){cam.position.set(s.x+6,8,s.z-5);cam.lookAt(s.x,0,s.z+2)}else{cam.position.set(s.x-3.3*Math.sin(s.yaw),4.4,s.z-3.3*Math.cos(s.yaw));cam.lookAt(p.x,.4,p.z+2)}
 $('forkInfo52').textContent='Pallet groups '+s.moved+'/4  •  '+Math.abs(s.v*3.6).toFixed(1)+' km/h  •  Contacts '+s.hits;
 $('forkMsg52').textContent=s.msg;$('forkAction52').textContent=s.carry?'Lower & transfer':'Lift pallet';$('forkAction52').disabled=s.moved>=4;
 renderer.render(s.scene,cam)
}
if(typeof window!=='undefined'){
 window.addEventListener('keydown',e=>{if(typeof mode==='undefined'||mode!=='forklift52'||!forkYard52)return;const k={ArrowUp:'forward',w:'forward',ArrowDown:'back',s:'back',ArrowLeft:'left',a:'left',ArrowRight:'right',d:'right'}[e.key];if(k){e.preventDefault();forkYard52.held[k]=1}if(!e.repeat&&e.code==='Space'){e.preventDefault();forkAction52(forkYard52,n=>forkCommit52(forkYard52,n))}if(!e.repeat&&e.key==='Escape'){e.preventDefault();exitForklift52()}});
 window.addEventListener('keyup',e=>{if(typeof mode==='undefined'||mode!=='forklift52'||!forkYard52)return;const k={ArrowUp:'forward',w:'forward',ArrowDown:'back',s:'back',ArrowLeft:'left',a:'left',ArrowRight:'right',d:'right'}[e.key];if(k)forkYard52.held[k]=0});
 window.addEventListener('blur',()=>{if(forkYard52){forkYard52.held={};forkYard52.v=0}})
}

;
// rooms52.js
// Parked service-centre interiors. A self-contained first-person scene; no
// driving ticks, money or service eligibility are altered by walking here.
const roomDesks52=[
 {key:'canteen',label:'Canteen / restaurant',np:'खाजा घर',x:-4.3,z:3.2,act:'life'},
 {key:'rest',label:'Rest / lodging',np:'विश्राम गृह',x:-4.3,z:-2.8,act:'life'},
 {key:'workshop',label:'Workshop',np:'कार्यशाला',x:4.3,z:3.2,act:'work'},
 {key:'dispatch',label:'Dispatch office',np:'डिस्प्याच',x:4.3,z:-2.8,act:'dispatch'}
];
const roomWall52=[
 [-6,0,.2,14],[6,0,.2,14],[0,-7,12,.2],[0,7,12,.2],
 [-4,0,4,.16],[4,0,4,.16],[-4,-6,4,.15],[4,-6,4,.15],
 // Side partition walls retain wide door openings onto 4-metre corridor.
 [-2,5.7,.16,2.4],[-2,.2,.16,1.0],[-2,-5,.16,2.0],
 [2,5.7,.16,2.4],[2,.2,.16,1.0],[2,-5,.16,2.0]
];
const roomFurniture52=[
 [-5.2,3.2,1.2,2.2],[-5.2,-2.8,1.2,2.2],[5.2,3.2,1.2,2.2],[5.2,-2.8,1.2,2.2],
 [-3.9,5.4,1.4,.65],[-3.8,-5.15,1.5,1.0],[3.9,5.35,1.4,.65],[4.1,-5.1,1.7,.7],
 [-.95,-5.7,1.0,.9],[.95,-5.7,1.0,.9]
];
const roomBlocks52=[...roomWall52,...roomFurniture52];
function clearRoom52(x,z){
 if(!Number.isFinite(x)||!Number.isFinite(z)||Math.abs(x)>5.72||Math.abs(z)>6.72)return false;
 const r=.24;
 return roomBlocks52.every(([cx,cz,w,d])=>Math.abs(x-cx)>w/2+r||Math.abs(z-cz)>d/2+r);
}
function walkRoom52(p,dt,forward,strafe,rotate){
 dt=Math.max(0,Math.min(.067,Number(dt)||0));
 const lim=v=>Math.max(-1,Math.min(1,Number(v)||0));
 p.yaw=(p.yaw+lim(rotate)*dt*1.8+Math.PI*2)%(Math.PI*2);
 const f=lim(forward),s=lim(strafe),speed=1.9*dt/Math.max(1,Math.hypot(f,s));
 const dx=(-Math.sin(p.yaw)*f+Math.cos(p.yaw)*s)*speed,dz=(-Math.cos(p.yaw)*f-Math.sin(p.yaw)*s)*speed;
 const clear=(x,z)=>p.layout56&&typeof clearFacility56==='function'?clearFacility56(p.layout56,x,z):clearRoom52(x,z);
 if(clear(p.x+dx,p.z))p.x+=dx;
 if(clear(p.x,p.z+dz))p.z+=dz;
}
function nearbyRoomDesk52(p,kind){
 const list=(p.layout56?.desks||roomDesks52).filter(d=>kind==='terminal'||d.act!=='dispatch');
 let target=null,dist=1.55;
 for(const d of list){const n=Math.hypot(d.x-p.x,d.z-p.z);if(n<dist){target=d;dist=n}}
 return target;
}
let room52=null;
function roomBox52(g,c,x,y,z,w,h,d,rough=.74,metal=0){
 const o=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color:c,roughness:rough,metalness:metal}));
 o.position.set(x,y,z);g.add(o);return o
}
function roomSign52(g,label,np,x,y,z,rotation){
 const cv=document.createElement('canvas');cv.width=512;cv.height=128;const c=cv.getContext('2d');
 c.fillStyle='#193d42';c.fillRect(0,0,512,128);c.strokeStyle='#d4b760';c.lineWidth=4;c.strokeRect(3,3,506,122);
 c.fillStyle='#faf0cd';c.textAlign='center';c.font='bold 33px sans-serif';c.fillText(label,256,45,480);c.font='29px sans-serif';c.fillText(np,256,94,480);
 const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;
 const o=new T.Mesh(new T.PlaneGeometry(2.5,.64),new T.MeshBasicMaterial({map:t,side:T.DoubleSide}));
 o.position.set(x,y,z);o.rotation.y=rotation;g.add(o)
}
function buildRoom52(s){
 const g=s.scene=new T.Scene();g.background=new T.Color(0xa6b6b7);
 g.add(new T.HemisphereLight(0xfdf4df,0x899aa0,2.2));
 const sun=new T.DirectionalLight(0xfff4d3,1.4);sun.position.set(1,6,-3);g.add(sun);
 roomBox52(g,0x898d7e,0,-.1,0,12,.2,14);
 // One shared floor texture replaces 168 tile meshes on mobile.
 const floorCV=document.createElement('canvas');floorCV.width=768;floorCV.height=896;
 const f=floorCV.getContext('2d');f.fillStyle='#817e75';f.fillRect(0,0,768,896);
 for(let x=0;x<12;x++)for(let z=0;z<14;z++){
  f.fillStyle=(x+z)%2?'#bcb8ab':'#cfccbf';f.fillRect(x*64+1,z*64+1,62,62);
  for(let k=0;k<22;k++){let a=(x*71+z*73+k*19)%61,b=(x*19+z*37+k*31)%61;f.fillStyle=k%2?'#827e7013':'#faf6e717';f.fillRect(x*64+1+a,z*64+1+b,2,2)}
 }
 f.fillStyle='#bca151';for(let z=1;z<13;z++)f.fillRect(381,z*64,6,32);
 const floorTex=new T.CanvasTexture(floorCV);floorTex.colorSpace=T.SRGBColorSpace;
 const floor=new T.Mesh(new T.PlaneGeometry(12,14),new T.MeshStandardMaterial({map:floorTex,roughness:.82}));
 floor.rotation.x=-Math.PI/2;floor.position.y=.012;g.add(floor);
 for(const [x,z,w,d] of roomWall52){
  roomBox52(g,0xc4baa3,x,1.5,z,w,3,d);
  roomBox52(g,0x536d68,x,.32,z,w+.025,.64,d+.025);
 }
 roomBox52(g,0xd9d9d2,0,3.07,0,12,.12,14);
 for(const z of [-4,0,4])roomBox52(g,0xfffbd8,0,2.97,z,1.3,.045,.37);
 for(const d of roomDesks52){
  const k=d.x<0?-1:1;
  const locked=d.act==='dispatch'&&s.kind!=='terminal';
  roomBox52(g,0x80705d,k*5.2,.54,d.z,1.2,1.08,2.2);
  roomBox52(g,0xc6b99c,k*5.2,1.13,d.z,1.22,.1,2.23);
  roomBox52(g,0x27373b,k*5.25,1.28,d.z,.21,.22,.42);
  roomBox52(g,0x496a75,k*5.36,1.48,d.z,.16,.32,.55);
  roomSign52(g,locked?'Office closed':d.label,locked?'बन्द':d.np,k*5.87,2.22,d.z,k<0?Math.PI/2:-Math.PI/2);
  // Back room display shelves, workshop tools, bottles, or terminal paperwork.
  for(let j=0;j<4;j++)roomBox52(g,d.act==='work'?0x65787b:j%2?0xc68139:0x59827a,k*5.7,1.36,d.z-.69+j*.43,.2,.32,.23);
 }
 for(const [x,z,w,d] of roomFurniture52.slice(4)){
  roomBox52(g,0x6d7870,x,.27,z,w,.54,d);
  roomBox52(g,0xa08d72,x,.62,z,w,.17,d);
  roomBox52(g,0x736c5f,x,.88,z-d*.4,w,.44,.13)
 }
 roomSign52(g,'YATRA SERVICE CENTRE','यात्रा सेवा केन्द्र',0,2.25,-6.86,0);
 roomSign52(g,'EXIT TO VEHICLE','गाडीमा फर्कनुहोस्',0,2.25,6.86,Math.PI);
 s.camera=new T.PerspectiveCamera(66,innerWidth/innerHeight,.08,30)
}
function roomUI52(){
 if(document.getElementById('roomUI52'))return;
 const st=document.createElement('style');st.textContent='#roomUI52[hidden]{display:none}#roomUI52{position:fixed;inset:0;z-index:75;pointer-events:none;color:white;display:flex;flex-direction:column;justify-content:space-between;padding:12px;gap:5px}#roomUI52 button,#roomUI52 header{pointer-events:auto;background:#183d40ed;color:white;border:1px solid #9eb7ac;border-radius:7px;padding:8px;touch-action:none;font-size:clamp(13px,2.6vh,20px)}#roomUI52 header{display:flex;justify-content:space-between;align-items:center;gap:8px}#roomUI52 .room52controls{display:flex;justify-content:space-between;align-items:end;gap:7px}#roomUI52 .room52controls button{min-width:clamp(42px,8vw,90px);min-height:clamp(45px,10vh,76px)}#room52info{padding:8px;border-radius:6px;background:#142c31d9;text-align:center;font-size:clamp(12px,2.4vh,18px)}';document.head.append(st);
 const ui=document.createElement('section');ui.id='roomUI52';ui.hidden=true;ui.innerHTML='<header><button id="room52exit">Exit centre</button><b>Service centre interior</b><button id="room52use" disabled>Use desk</button></header><div id="room52info" role="status">Walk to a service counter.</div><div class="room52controls"><span><button data-room52="left" aria-label="Turn left">↶</button><button data-room52="right" aria-label="Turn right">↷</button></span><span><button data-room52="strafeL" aria-label="Step left">←</button><button data-room52="forward" aria-label="Walk forward">↑</button><button data-room52="back" aria-label="Walk backward">↓</button><button data-room52="strafeR" aria-label="Step right">→</button></span></div>';document.body.append(ui);
 $('room52exit').onclick=()=>exitRoom52();$('room52use').onclick=useRoom52;
 for(const b of ui.querySelectorAll('[data-room52]')){
  b.onpointerdown=e=>{if(!room52)return;e.preventDefault();b.setPointerCapture(e.pointerId);room52.held[b.dataset.room52]=1};
  b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>{if(room52)room52.held[b.dataset.room52]=0}
 }
}
function startRoom52(kind=null){
 if(mode!=='pause'||walking||!facilityIdle49())return notice('Park and set the handbrake before entering.');
 const loc=facilityLocation49();if(!loc)return notice('Park inside a service-stop bay before entering.');
 const layout=kind&&typeof facilityLayouts56!=='undefined'?facilityLayouts56[kind]:null;
 if(kind&&(!layout||!facilityEligible56(kind,loc,typeof stationReady45==='function'&&stationReady45())))return notice('This facility is not available at your current parking bay.');
 roomUI52();closePanel();
 const hidden={};for(const id of ['hud','dash32','tuner13','cabTools','atlas','foot22']){const el=$(id);if(el){hidden[id]=el.hidden;show(id,false)}}
 room52={trip:tr,kind:loc.kind,label:loc.label,x:0,z:5.8,yaw:0,held:{},hidden,last:performance.now()};
 if(layout){room52.layout56=layout;room52.facility56=kind;}
 mode='room52';mute();if(layout)buildFacility56(room52);else buildRoom52(room52);
 const head=$('roomUI52')?.querySelector?.('header b');if(head)head.textContent=layout?.title||'Service centre interior';show('roomUI52',true)
}
function exitRoom52(action='centre'){
 if(mode!=='room52'||!room52)return;
 const s=room52;room52=null;show('roomUI52',false);
 const geometries=new Set(),materials=new Set(),textures=new Set();
 s.scene.traverse(o=>{if(o.geometry)geometries.add(o.geometry);if(o.material){materials.add(o.material);if(o.material.map)textures.add(o.material.map)}});
 for(const x of [...geometries,...materials,...textures])x.dispose();
 for(const [id,hidden] of Object.entries(s.hidden))show(id,!hidden);
 mode='pause';now=performance.now();
 if(s.trip!==tr||!facilityIdle49()||!facilityLocation49())return main35();
 if(action==='fuel'&&typeof stationReady45==='function'&&stationReady45())return stationOpen45();
 if(action==='body'&&typeof cabinRepair48==='function')return cabinRepair48();
 if(action==='life')return driverLifeMenu46();if(action==='dispatch'&&s.kind==='terminal')return facilityOffice49();
 // Workshop/exit retain the existing eligibility, pricing and repair menus.
 facilityMenu49()
}
function useRoom52(){
 if(mode!=='room52'||!room52)return;
 const d=nearbyRoomDesk52(room52,room52.kind);if(d)exitRoom52(d.act)
}
function drawRoom52(t){
 const s=room52;if(!s)return;
 const dt=Math.max(0,Math.min(.067,(t-s.last)/1000));s.last=t;
 if(document.hidden){s.held={};return}
 walkRoom52(s,dt,(s.held.forward||0)-(s.held.back||0),(s.held.strafeR||0)-(s.held.strafeL||0),(s.held.left||0)-(s.held.right||0));
 const cam=s.camera;cam.position.set(s.x,1.63,s.z);cam.rotation.set(0,s.yaw,0);
 if(cam.aspect!==innerWidth/innerHeight){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
 const target=nearbyRoomDesk52(s,s.kind);
 $('room52info').textContent=s.label+' · '+(target?'Nearby: '+target.label+' · Use desk':'Walk to a marked counter · service costs apply only when confirmed.');
 $('room52use').disabled=!target;$('room52use').textContent=target?'Use '+target.label:'Use desk';
 renderer.render(s.scene,cam)
}
const roomKeys52={ArrowUp:'forward',ArrowDown:'back',ArrowLeft:'left',ArrowRight:'right',w:'forward',s:'back',a:'strafeL',d:'strafeR'};
window.addEventListener('keydown',e=>{if(typeof mode==='undefined'||mode!=='room52'||!room52)return;const k=roomKeys52[e.key];if(k){e.preventDefault();room52.held[k]=1}if(e.key==='Enter'&&!e.repeat){e.preventDefault();useRoom52()}if(e.key==='Escape'&&!e.repeat){e.preventDefault();exitRoom52()}});
window.addEventListener('keyup',e=>{if(room52&&roomKeys52[e.key])room52.held[roomKeys52[e.key]]=0});
window.addEventListener('blur',()=>{if(room52)room52.held={}});

;
// drive52.js
// Per-mode optional tuning and signed manual uphill motion. Existing career
// profile defaults, steering, routes, collision and lesson logic are retained.
const clamp52d=(v,a,b)=>Math.max(a,Math.min(b,v))
function modeKey52(s,r,training=false){return training?'school':r?.free||(!r&&s.free)?'free':'career'}
function modePrefs52(s,key){
 const p=s.mode52?.[key]||{}
 return {difficulty:[0,1,2].includes(p.difficulty)?p.difficulty:0,traffic:[0,1,2,3,4].includes(p.traffic)?p.traffic:0}
}
function modeDensity52(s,r,training=false){
 if(training)return s.density;
 const n=modePrefs52(s,modeKey52(s,r)).traffic
 return n?n-1:s.density
}
function driveMultiplier52(s,r,training=false){
 if(training||s.assist33)return 1;
 return [1,1.065,.97][modePrefs52(s,modeKey52(s,r)).difficulty]
}
function brakeMultiplier52(s,r,training=false){
 if(training||s.assist33)return 1;
 return [1,1.06,.985][modePrefs52(s,modeKey52(s,r)).difficulty]
}
function driveModes52(){
 const rows=[]
 for(const [key,label] of [['career','Paid work'],['free','Free drive']]){
  const p=modePrefs52(state,key);
  rows.push([label+' difficulty · '+['Profile default','Relaxed','Demanding'][p.difficulty],"cycleMode52('"+key+"','difficulty')"]);
  rows.push([label+' traffic · '+['Profile default','Empty','Light','Normal','Busy'][p.traffic],"cycleMode52('"+key+"','traffic')"])
 }
 rows.push(['Back','expansionMenu48()']);
 grid('Mode-specific driving','Separate overrides for paid work and free drive. Profile default keeps ordinary settings; the academy retains its original lessons.',rows)
}
function cycleMode52(key,field){
 if(!['career','free'].includes(key)||!['difficulty','traffic'].includes(field))return;
 if(!state.mode52||typeof state.mode52!=='object'||Array.isArray(state.mode52))state.mode52={};const p=modePrefs52(state,key);p[field]=(p[field]+1)%(field==='traffic'?5:3);state.mode52[key]=p;save();driveModes52()
}
// Signed longitudinal integration only during slow uphill manual rollback.
// Opposing force never pushes a stationary vehicle forward via the brake.
function rollbackStep52({v,dt,grade,drive,brake,load,hold,hand,throttle}){
 dt=clamp52d(dt,0,.1);const gravity=clamp52d(grade,-.35,.35)*(7+1.5*clamp52d(load,0,2))
 const traction=Math.max(0,Number.isFinite(drive)?drive:0),stop=Math.max(0,brake||0)
 if(v<0){
  const opposing=(hand?7:stop)+(hold?3:0)+traction+.055;
  return clamp52d(v+dt*(opposing-gravity),-2.2,0)
 }
 if(hand||hold||stop>0)return Math.max(0,v-dt*(gravity+stop+(hand?7:0)))
 const net=traction-gravity
 return clamp52d(v+dt*(net<0?net:Math.max(0,net)), -2.2, 2.2)
}
function hillMotion52(r,dt,u,grade,accel,brake,spd,th){
 if(lesson||state.assist33||state.gears!==2||r.rev||!Number.isFinite(grade)||!Number.isFinite(r.v))return u
 // Continue existing signed rolling motion even if road grade changes.
 if(r.v>=0&&(grade<.032||r.v>.25))return u
 const hold=!!(state.hill&&r.hold>0&&Math.abs(r.v)<.55)
 if(r.v>=0&&!hold&&!r.hand&&!brake&&accel>=grade*(7+1.5*load26(r))&&u>=0)return u
 const candidate=rollbackStep52({v:r.v,dt,grade,drive:th&&r.engine?accel:0,brake,load:load26(r),hold,hand:!!r.hand,throttle:th})
 // Existing constraints remain authoritative for positive motion.
 return candidate>0?Math.min(candidate,Math.max(0,u)):candidate
}
// Cab-mounted projected three-dimensional pedal and gear shapes. They're
// attached to the cockpit panel rather than the route world; no collision geometry.
let cabControls52=null,lastCab52=0,pedalPivot52=[],lever52=null;
function controlPose52(old,target,dt){return old+(target-old)*(1-Math.exp(-Math.max(0,Math.min(.12,dt))*16))}
function cabinControlsFrame52(t){
 if(typeof cab==='undefined'||!cab.visible||mode!=='drive'||cam!==1||walking||photo){if(cabControls52)cabControls52.visible=false;return}
 if(!cabControls52){
  cabControls52=new T.Group();panel21.add(cabControls52)
  const material=(c)=>new T.MeshBasicMaterial({color:c});
  const mesh=(g,c,p)=>{const o=new T.Mesh(g,material(c));p.add(o);return o}
  const base=mesh(new T.BoxGeometry(.56,.245,.025),0x222a2d,cabControls52);base.position.set(0,-.02,-.005)
  for(let i=0;i<3;i++){
   const p=new T.Group();cabControls52.add(p);p.position.set(-.18+i*.12,.067,.025);
   const shaft=mesh(new T.BoxGeometry(.028,.136,.018),0x80898b,p);shaft.position.y=-.065
   const pedal=mesh(new T.BoxGeometry(.084,.09,.033),i===2?0x3c4649:0x596269,p);pedal.position.y=-.13
   for(let j=0;j<3;j++){const tread=mesh(new T.BoxGeometry(.07,.008,.008),0x171c1d,p);tread.position.set(0,-.16+j*.026,.019)}
   pedalPivot52.push(p)
  }
  lever52=new T.Group();cabControls52.add(lever52);lever52.position.set(.205,-.06,.026)
  const boot=mesh(new T.BoxGeometry(.095,.05,.033),0x141a1d,lever52);boot.position.y=-.008
  const shaft=mesh(new T.CylinderGeometry(.013,.018,.14,8),0x91999b,lever52);shaft.position.y=.064
  const knob=mesh(new T.SphereGeometry(.038,10,6),0x343b40,lever52);knob.position.y=.145
 }
 cabControls52.visible=true;
 const dt=lastCab52?clamp52d((t-lastCab52)*.001,.001,.09):.016;lastCab52=t
 // Right-hand-drive instrument cluster, cab inset at the lower left to leave steering-wheel visibility.
 const d=.67;cabControls52.position.set(-camera.aspect*.72*d,-.83*d,-d);cabControls52.scale.setScalar(d*.78)
 const v=[keys.clutch&&state.gears===2?1:0,keys.brake?pedals9.brake:padBrake?padLevel9[1]:0,keys.gas?pedals9.gas:padGas?padLevel9[0]:cruise?1:0]
 for(let i=0;i<3;i++)pedalPivot52[i].rotation.x=controlPose52(pedalPivot52[i].rotation.x,-.64*clamp52d(v[i]||0,0,1),dt)
 const gear=tr.rev?-1:state.gears?(tr.gear||0):tr.autoGear48||1
 const lr=gear<0?.35:gear===0?0:gear<3?-.32:gear<5?0:.32
 const fore=gear===0?0:gear<0?.33:gear%2?-.24:.24
 lever52.rotation.z=controlPose52(lever52.rotation.z,lr,dt);lever52.rotation.x=controlPose52(lever52.rotation.x,fore,dt);
}

;
// vehicle52.js
// Close-range vehicle refinements. Nothing here changes dimensions, wheel pivots,
// collision geometry or ownership. All meshes are bounded, shared or batched.
function paint52(){
 const p=new T.MeshPhysicalMaterial({vertexColors:true,side:T.DoubleSide,metalness:.32,roughness:.23,clearcoat:.96,clearcoatRoughness:.125,envMap:custom12.probe??=maps21.reflect,envMapIntensity:1.08});
 p.userData.shared12=true;
 return finish33(p,false);
}
let optical52=null;
function lens52(){
 if(!optical52){
  optical52=new T.MeshPhysicalMaterial({map:maps21.optics,side:T.DoubleSide,metalness:.12,roughness:.19,clearcoat:1,clearcoatRoughness:.065,envMap:maps21.reflect,envMapIntensity:.65});
  optical52.userData.shared12=true;
 }
 return optical52;
}
let tireMaterial52=null;
function tyreDecal52(){
 if(tireMaterial52)return tireMaterial52;
 const c=document.createElement('canvas');c.width=c.height=256;
 const a=c.getContext('2d');a.clearRect(0,0,256,256);a.translate(128,128);
 a.strokeStyle='#666663';a.lineWidth=1.2;
 for(const radius of [111,115,98]){a.beginPath();a.arc(0,0,radius,0,Math.PI*2);a.stroke()}
 a.font='bold 10px Arial';a.textAlign='center';a.textBaseline='middle';a.fillStyle='#898985';
 for(const [words,start] of [['RADIAL',-.35],['ALL SEASON',Math.PI-.55]]){
  for(let j=0;j<words.length;j++){const v=start+j*.095;a.save();a.rotate(v);a.translate(0,-105);a.fillText(words[j],0,0);a.restore()}
 }
 a.strokeStyle='#777772';
 for(let j=0;j<24;j++){a.save();a.rotate(j*Math.PI/12);a.beginPath();a.moveTo(0,-111);a.lineTo(0,-114);a.stroke();a.restore()}
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 tireMaterial52=new T.MeshStandardMaterial({map,transparent:true,depthWrite:false,roughness:.93,metalness:0,side:T.DoubleSide});
 tireMaterial52.userData.shared12=true;
 return tireMaterial52;
}
function hardware52(s,rollers){
 // A conservative free interval, strictly away from the wheel arch and rear hitch.
 if(!s.truck||s.i===5||s.i===6||s.i===11||s.i===10)return null;
 const lo=s.f+2.73,hi=s.d-.67;
 for(let z=lo+.5;z+.5<=hi;z+=.24){
  if(Math.abs(z-.21)>1.19&&rollers.every(o=>Math.abs(o.z-z)>o.R+.61))return {z,len:Math.min(1.05,hi-z+.5)};
 }
 return null;
}
function detailsVehicle52(r,s,traffic){
 if(traffic||!r?.body||!r?.rollers?.length)return;
 const {w,d,f,belt,van,bus,truck,i}=s;
 // Decals follow each independently rotating wheel, never the fixed body.
 for(const {a,R,wheel} of r.rollers){
  if(!wheel||!(R>0))continue;
  const m=new T.Mesh(new T.PlaneGeometry(2*R,2*R),tyreDecal52());
  m.rotation.y=a*Math.PI/2;m.position.x=a*.135;
  m.userData.detail52=true;wheel.add(m);
 }
 // New trim is deliberately applied only to procedurally shaped vehicles.
 // Imported reference bodies may have different silhouettes and fitment.
 if(typeof ref25==='function'&&ref25(modelID())||i===11||i===5)return;
 const parts=group16(r.parts);parts.userData.detail52=true;
 for(const a of [-1,1]){
  // Recessed marker lens housing, twin nickel fasteners and tiny reflector ribs.
  // Coordinates are aligned to the existing sill, not the glazing or doorway.
  const y=van?.70:bus?.71:.66,z=van?d-.74:bus?d-.84:f+1.66;
  box(0x171b1c,a*(w+.016),y,z,.032,.115,.205);
  box(0x98621e,a*(w+.037),y,z,.018,.083,.168);
  for(let j=-2;j<=2;j++)box(0xd5a448,a*(w+.049),y,z+j*.026,.008,.059,.011);
  for(const k of [-1,1])box(0xa2a8ab,a*(w+.045),y,z+k*.090,.012,.015,.013);
  if(van){
   // Pressed rubber step, with raised anti-slip tread inset beneath the door.
   const z=f+1.18,Y=.335;
   box(0x262b2c,a*(w-.078),Y,z,.133,.036,.49);
   for(let j=0;j<5;j++)box(0x777d7b,a*(w-.078),Y+.021,z-.17+j*.085,.105,.009,.018);
  }
  const tank=hardware52(s,r.rollers);
  if(tank){
   // Rounded diesel reservoir, strap buckles and filler neck, inside wheel envelope.
   const x=a*(w-.37),y=.69,z=tank.z,l=tank.len;
   part(cyl,0x89918e,x,y,z,.386,l,.386,0,0,Math.PI/2);
   for(const k of [-1,1]){
    part(cyl,0x333b3c,x,y,z+k*l*.31,.414,.055,.414,0,0,Math.PI/2);
    box(0xb1b7b2,x+a*.204,y+.061,z+k*l*.31,.032,.106,.076);
   }
   line16(0x727c7d,[x,y+.17,z-.22],[x+a*.11,y+.27,z-.22],.055);
   box(0x232929,x+a*.11,y+.275,z-.22,.086,.036,.082);
  }
 }
 const mesh=mesh16(parts);if(mesh){mesh.userData.detail52=true;mesh.receiveShadow=true;mesh.castShadow=false;}
}

;
// world52.js
// Yatra 4.4 bounded world details. Simulated scenes, not live closures or measured sidewalk data.
// A walking span exists only where the game's pavement mesh was actually emitted.
function sidewalkSpan52(c,e,side,a,b){
 if(!c||!e||!Number.isFinite(a)||!Number.isFinite(b)||b-a<1.3)return;
 (c.walkSpans52??=[]).push({e,side,a,b});
}
function sidewalkLength52(spans,e,side,at,dir,maxLength=8.4){
 const rows=spans.filter(v=>v.e===e&&v.side===side).sort((a,b)=>a.a-b.a);
 const p=rows.find(v=>at>=v.a+.18&&at<=v.b-.18);
 if(!p)return 0;
 let edge=dir>0?p.b:p.a;
 for(const q of dir>0?rows:[...rows].reverse()){
  if(dir>0&&q.a<=edge+.055&&q.b>edge)edge=q.b;
  if(dir<0&&q.b>=edge-.055&&q.a<edge)edge=q.a;
 }
 return Math.max(0,Math.min(maxLength,(edge-at)*dir-.25));
}
function sidewalkPace52(phase,length){
 if(!Number.isFinite(phase)||phase<0||phase>=21.8||length<=0)return 0;
 return length*Math.pow(Math.sin(Math.PI*phase/21.8),2);
}
function sidewalkSafe52(c,x,z){
 if(!c||!c.blocks)return false;
 // Footpath decorations have collision blocks; never pace onto one.
 return !c.blocks.some(b=>Math.abs(b.x-x)<(b.w||0)+.42&&Math.abs(b.z-z)<(b.d||0)+.42)&&
  !c.light?.some(p=>Number.isFinite(p.x)&&Number.isFinite(p.z)&&Math.hypot(p.x-x,p.z-z)<.72)&&
  !c.people?.some(p=>Number.isFinite(p.x)&&Number.isFinite(p.z)&&Math.hypot(p.x-x,p.z-z)<.82);
}
function sidewalkWalk52(a,e,at,phase,clock,side,blocked){
 if(!e||e.rank<2||e.narrow||e.bridge||e.deck29||a.group45||(!state.eco&&state.density>=2&&(a.id%3===0||rush9()))||typeof active28==='undefined'||typeof lineSide28!=='function')return null;
 const dir=e.a===a.id?1:-1;
 const [x,,z]=lineSide28(e,at,side*(e.w+.82));
 const cycle=Math.floor((clock+a.id*3)/28);
 // Don't change the plan during one walking cycle, and never start halfway through it.
 if(!a.walk52||a.walk52.e!==e||a.walk52.side!==side||a.walk52.cycle!==cycle||a.walk52.trip!==tr){
  const spanCells=[...active28.values()].filter(c=>c.walkSpans52?.some(v=>v.e===e&&v.side===side));
  let length=phase<=2.1&&!blocked?sidewalkLength52(spanCells.flatMap(c=>c.walkSpans52),e,side,at,dir):0;
  // Check all proposed points, including the wider shoulder step-back envelope.
  for(let k=0;k<=length+.05;k+=.35){
   const p=lineSide28(e,at+dir*k,side*(e.w+.82));
   const local=active28.get(key28(stamp28(p[0]),stamp28(p[2])));
   if(!sidewalkSafe52(local,p[0],p[2])){length=Math.max(0,k-.6);break}
  }
  a.walk52={e,side,cycle,trip:tr,length};
 }
 // During the existing protected crossing window, always restore the original kerb.
 const length=a.walk52.length,offset=sidewalkPace52(phase,length);
 if(length<.8)return null;
 const rise=Math.max(0,Math.min(1,phase/2,(21.8-phase)/2));
 return {offset:dir*offset,height:.074+.144*rise,kerb:.67+.15*rise,sidewalk:true,walking:offset>.13&&phase>0&&phase<21.8};
}
// Local seasonal scene styling remains independent of closure rules, collisions,
// and the existing wait-to-reopen gate. Participants stay BEYOND the barrier.
function festivalPose52(i,clock){
 const sign=i%2?1:-1,phase=((clock*.14+i*.19)%1+1)%1;
 const wave=-Math.cos(phase*2*Math.PI);
 return {x:sign*3.24*wave,z:-5.2-Math.floor(i/2)*.95,step:Math.sin(clock*6+i*1.8),direction:phase<.5?sign:-sign};
}
function worldEventScene52(asset,kind){
 if(kind!=='festival'&&!['construction','maintenance','diversion'].includes(kind))return null;
 const group=new T.Group();asset.add(group);const actors=[];
 const count=kind==='festival'?8:2;
 const colors=[0xa0363f,0xe0ae4b,0x284f63,0x557650];
 for(let i=0;i<count;i++){
  const actor=new T.Group();group.add(actor);
  const c=kind==='festival'?colors[i%4]:0xe98d27;
  const body=roadMesh39(actor,c,.37,.56,.23,0,1.05,0);
  const head=new T.Mesh(new T.SphereGeometry(.13,10,7),new T.MeshLambertMaterial({color:0xb37d54}));head.scale.y=1.18;head.position.y=1.48;actor.add(head);
  roadMesh39(actor,kind==='festival'?0x513a31:0xf3c644,.26,.095,.25,0,1.61,0);
  const legs=[],arms=[];
  for(let d of [-1,1]){
   const pivot=new T.Group();actor.add(pivot);pivot.position.set(d*.099,.73,0);roadMesh39(pivot,0x33353a,.14,.58,.17,0,-.29,0);roadMesh39(pivot,0x28292a,.16,.11,.27,0,-.58,.035);legs.push(pivot);
   const arm=new T.Group();actor.add(arm);arm.position.set(d*.24,1.28,0);roadMesh39(arm,c,.12,.38,.14,0,-.16,0);roadMesh39(arm,0xa97653,.085,.22,.1,0,-.40,0);arms.push(arm);
  }
  if(kind==='festival'){
   if(i%3===0){roadMesh39(actor,0x765138,.07,1.09,.07,.31,1.49,0);roadMesh39(actor,colors[(i+1)%4],.53,.34,.03,.55,1.92,0)}
   else {roadMesh39(actor,0xb37b47,.37,.27,.22,0,.99,.26);roadMesh39(actor,0xdac29c,.39,.035,.23,0,1.14,.26)}
  }else{
   roadMesh39(actor,0xf4ead2,.39,.075,.24,0,1.05,0);roadMesh39(arms[1],0x694c30,.05,.71,.05,0,-.64,.07);roadMesh39(arms[1],0x6d777b,.17,.25,.04,0,-.94,.07);
  }
  actors.push({actor,legs,arms});
 }
 return {actors,kind,group};
}
function worldEventAnimate52(scene,clock){
 if(!scene)return;
 scene.group.visible=!state.eco;
 if(!scene.group.visible)return;
 for(let i=0;i<scene.actors.length;i++){
  const {actor,legs,arms}=scene.actors[i];
  if(scene.kind==='festival'){
   const p=festivalPose52(i,clock);actor.position.set(p.x,0,p.z);actor.rotation.y=p.direction*Math.PI/2;legs[0].rotation.x=p.step*.38;legs[1].rotation.x=-p.step*.38;arms[0].rotation.x=-.27-.19*p.step;arms[1].rotation.x=-.3+.19*p.step;
  }else{
   // Existing work-zone asset is on shoulder/outer lane, never extend into the open lane.
   actor.position.set(i?-.28:.28,0,-1.25-i*1.55);actor.rotation.y=i?.25:-.28;arms[1].rotation.x=-.64+.45*Math.sin(clock*2.4+i);arms[0].rotation.x=-.28;
  }
 }
}
// Small façade-mounted hardware and roofline wire details, strictly inside the
// pre-existing awning / balcony envelope. No collision geometry changes.
function facadeExtra52(frontPart,length,base,step,floors,shop,seed,heritage){
 if(length<4.2||step<2.45||!shop)return;
 const metal=heritage?0x634536:0x454a4a,w=Math.min(1.16,length*.23);
 const side=seed%2?1:-1,u=side*length*.36;
 frontPart(0xa49a80,u,base+step-.34,.13,.31,.38,.09);
 frontPart(metal,u,base+step-.34,.185,.20,.23,.027);
 frontPart(0x403e37,u,base+step-.11,.11,.035,.45,.04);
 // Two shutter headers and hanging shop lanterns, contained under original awning.
 for(const s of [-1,1]){
  frontPart(metal,s*length*.235,base+step-.63,.18,w,.07,.09);
  frontPart(0x594a34,s*length*.39,base+step-.44,.19,.045,.22,.04);
  frontPart(0xe4c58a,s*length*.39,base+step-.55,.21,.16,.15,.11);
 }
}

;
// tow52.js
// An in-game recovery loading sequence in an isolated service scene.
// The actual terminal transfer and existing charge happen once on explicit completion.
// It is not a road-driving tow physics simulation and does not advance shift time.
let towScene52=null;
function towPlan52(length,width){
 const L=Number.isFinite(length)?Math.max(2.5,Math.min(23,length)):5;
 const W=Number.isFinite(width)?Math.max(1.4,Math.min(3.2,width)):2;
 const bed=L+1.4,ramp=3.2,park=-(bed+.2+ramp+L/2+.2);
 return {L,W,bed,ramp,park,loadedZ:park+bed*.5+.2};
}
const clampTow52=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),easeTow52=t=>{t=clampTow52(t);return t*t*(3-2*t)};
function towPose52(p,t){
 t=clampTow52(t,0,14);
 const approach=easeTow52(t/4.0),move=easeTow52((t-6)/5),z=p.loadedZ*move;
 // When front wheels traverse the lowered bed ramp, body rises progressively.
 const lift=easeTow52(move/.54)*.92;
 return {truckZ:p.park-12*(1-approach),z,lift,pitch:-.14*Math.sin(Math.PI*clampTow52(move/.54)),ramp:t<11?1:1-easeTow52((t-11)/1.7),phase:t<4?0:t<6?1:t<11?2:t<13?3:4,done:t>=13};
}
function towEligible52(){
 return mode==='pause'&&typeof tr!=='undefined'&&tr&&tr===state.trip&&!lesson&&!boarding&&!tr.handling&&isWorld()&&Math.abs(tr.v)<.25;
}
function towMenu52(){
 if(!towEligible52())return notice('Stop safely before requesting recovery.');
 grid('Recovery truck','In-game flatbed loading and terminal transfer. '+(tr.contract?'NPR 240 is deducted from your shift.':'Free-drive recovery is included.')+' No real service is called.',[
 ['Dispatch recovery truck','startTow52()'],['Back','reports32()']
 ]);
}
function towMesh52(s,parent,col,x,y,z,w,h,d,rough=.76){
 const g=new T.BoxGeometry(w,h,d),m=new T.MeshStandardMaterial({color:col,roughness:rough,metalness:rough<.45 ? .24 : 0});
 const o=new T.Mesh(g,m);o.position.set(x,y,z);parent.add(o);s.owned.push(o);return o;
}
function towWheel52(s,group,x,z,r=.46){
 const g=new T.CylinderGeometry(r,r,.30,18),m=new T.MeshStandardMaterial({color:0x25292a,roughness:.92});const o=new T.Mesh(g,m);
 o.rotation.z=Math.PI/2;o.position.set(x,r,z);group.add(o);s.owned.push(o);
 const hub=new T.Mesh(new T.CylinderGeometry(r*.52,r*.52,.315,14),new T.MeshStandardMaterial({color:0xa4aaac,roughness:.45,metalness:.45}));hub.rotation.z=Math.PI/2;hub.position.copy(o.position);group.add(hub);s.owned.push(hub);
}
function towClone52(s){
 // Do not clone game userdata or dispose shared player geometry/materials.
 const root=fleet[state.k];root.updateWorldMatrix(true,true);const inv=new T.Matrix4().copy(root.matrixWorld).invert(),g=new T.Group();
 root.traverseVisible(o=>{if(!o.isMesh||!o.geometry||!o.material)return;const m=new T.Mesh(o.geometry,o.material);const a=new T.Matrix4().multiplyMatrices(inv,o.matrixWorld);a.decompose(m.position,m.quaternion,m.scale);g.add(m)});
 s.scene.add(g);return g;
}
function towBuild52(s){
 const g=s.scene=new T.Scene();g.background=new T.Color(0xb3c6d0);g.fog=new T.Fog(0xb3c6d0,62,120);
 g.add(new T.HemisphereLight(0xeef5ff,0x958d79,1.65));let light=new T.DirectionalLight(0xffecce,2.2);light.position.set(-7,16,5);g.add(light);
 const B=s.plan.bed,W=s.plan.W+.30;
 const ground=towMesh52(s,g,0x656563,0,-.14,-B*.65,25,.25,Math.max(67,B*3.4));
 if(typeof pavement28!=='undefined'&&pavement28.image){const tx=graphics62.sharedCopy(pavement28);tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(8,20);tx.needsUpdate=true;ground.material.map=tx;s.texture=tx}
 for(let z=-Math.max(32,B*2.5);z<15;z+=3){towMesh52(s,g,0xe8dfba,-4,.008,z,.11,.017,1.6);towMesh52(s,g,0xf4d15d,4,.008,z,.10,.017,1.6)}
 for(const x of [-9,9]){towMesh52(s,g,0x848c8a,x,.21,-B*.65,.28,.45,65);for(let i=0;i<6;i++)towMesh52(s,g,0xf0b63d,x,.62,-B*1.8+i*6,.18,.8,.18)}
 const truck=s.truck=new T.Group();g.add(truck);
 towMesh52(s,truck,0x343b3e,0,.67,B*.45,W*.93,.30,B+5.3);
 towMesh52(s,truck,0xe69a28,0,1.65,-1.66,2.61,1.79,3.1,.37);
 towMesh52(s,truck,0x334b57,0,2.10,-3.24,2.36,.68,.05,.22);
 towMesh52(s,truck,0x151d21,0,.67,-3.26,2.68,.35,.16);
 towMesh52(s,truck,0x545a5b,0,1.03,-3.25,1.26,.34,.09,.46);
 for(const side of [-1,1]){
  towMesh52(s,truck,0xd9e7e8,side*.94,1.01,-3.31,.50,.28,.08,.19);
  towMesh52(s,truck,0x526570,side*1.322,2.07,-2.04,.045,.63,1.25,.19);
  towMesh52(s,truck,0x1d292d,side*1.35,1.46,-1.10,.07,.04,.24);
  towMesh52(s,truck,0x242729,side*1.48,1.98,-2.72,.24,.36,.14);
  towWheel52(s,truck,side*1.10,-2.02,.49);towWheel52(s,truck,side*(W*.45),B-.93,.46);if(B>6)towWheel52(s,truck,side*(W*.45),B-2.0,.46);
  towMesh52(s,truck,0xf8bb43,side*1.04,2.67,-1.45,.39,.16,.34,.25);
 }
 const deck=towMesh52(s,truck,0x757b78,0,.83,B*.5+.2,W,.21,B,.57);
 for(let z=.47;z<B;z+=.48)towMesh52(s,truck,0x636b69,0,.951,z,W*.95,.025,.044);
 for(const side of [-1,1]){towMesh52(s,truck,0xd7af44,side*W*.49,1.004,B*.5+.2,.08,.13,B);
 for(let z=.36;z<B;z+=1.25)towMesh52(s,truck,0xd4ad50,side*W*.49,.79,z,.08,.08,.54)}
 s.rampPivot=new T.Group();s.rampPivot.position.set(0,.94,B+.2);truck.add(s.rampPivot);
 towMesh52(s,s.rampPivot,0x555e5e,0,-.04,s.plan.ramp*.5,W,.125,s.plan.ramp,.73);
 for(let z=.11;z<s.plan.ramp;z+=.26)towMesh52(s,s.rampPivot,0x858c8a,0,.036,z,W*.94,.02,.06);
 // A winch line attached to the actual selected vehicle's nose during loading.
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute([0,0,0,0,0,0],3));
 s.cable=new T.Line(geo,new T.LineBasicMaterial({color:0x413f38}));g.add(s.cable);s.owned.push(s.cable);
 s.vehicle=towClone52(s);
 s.camera=new T.PerspectiveCamera(48,innerWidth/innerHeight,.1,180);
}
function towUI52(){
 if($('towScene52'))return;
 const style=document.createElement('style');style.textContent='#towScene52{position:fixed;inset:0;z-index:70;pointer-events:none;color:white;display:flex;flex-direction:column;justify-content:space-between;padding:clamp(6px,2vw,20px)}#towScene52[hidden]{display:none}#towScene52 header,#towScene52 footer{background:#10292dea;border:1px solid #6d8889;border-radius:9px;padding:.6rem;display:flex;align-items:center;justify-content:space-between;gap:.5rem;pointer-events:auto}#towScene52 button{pointer-events:auto;padding:.55em .9em;border:1px solid #80959a;border-radius:.45em;background:#1b4145;color:white}#towScene52 button:disabled{opacity:.45}';document.head.append(style);
 const el=document.createElement('section');el.id='towScene52';el.hidden=true;el.innerHTML='<header><b>YATRA · Recovery truck</b><span id="towPhase52"></span></header><footer><button id="towCancel52">Cancel recovery</button><span>Simulated loading · terminal transfer only</span><button id="towFinish52" disabled>Transfer to terminal</button></footer>';document.body.append(el);
 $('towCancel52').onclick=()=>exitTow52(false);$('towFinish52').onclick=()=>exitTow52(true);
}
function startTow52(quote=null){
 if(!towEligible52())return;
 const q=car(),s={plan:towPlan52(q.l,q.w),trip:tr,quote,elapsed:0,last:performance.now(),owned:[]};
 towUI52();try{towBuild52(s)}catch(e){disposeTow52(s);notice('Recovery scene unavailable');return}
 towScene52=s;save();closePanel();show('hud',false);mode='tow52';mute();show('towScene52',true);$('towFinish52').disabled=true;
}
function disposeTow52(s){for(const o of s.owned){o.geometry?.dispose();o.material?.dispose()}s.texture?.dispose();}
function drawTow52(t){
 const s=towScene52;if(!s)return;
 const dt=clampTow52((t-s.last)/1000,0,.1);s.last=t;if(!document.hidden)s.elapsed=Math.min(s.elapsed+dt,14);
 const f=towPose52(s.plan,s.elapsed);s.truck.position.z=f.truckZ;s.rampPivot.rotation.x=f.ramp*.29-(1-f.ramp)*Math.PI*.46;
 s.vehicle.position.set(0,f.lift,f.z);s.vehicle.rotation.x=f.pitch;s.cable.visible=f.phase===1||f.phase===2;
 if(s.cable.visible){const a=s.cable.geometry.attributes.position;a.setXYZ(0,0,1.05,f.truckZ+.2);a.setXYZ(1,0,f.lift+.5,f.z-s.plan.L/2+.16);a.needsUpdate=true;s.cable.geometry.computeBoundingSphere()}
 $('towPhase52').textContent=['Dispatch truck · reversing safely','Connect winch','Load vehicle onto flatbed','Raise ramp & secure vehicle','Ready for recovery transfer'][f.phase];$('towFinish52').disabled=!f.done;
 const c=s.camera; c.aspect=innerWidth/innerHeight;c.updateProjectionMatrix();c.position.set(12+s.plan.bed*.47,9+s.plan.bed*.19,-s.plan.bed*.6-1);c.lookAt(0,.9,-s.plan.bed*.5);renderer.render(s.scene,c);
}
function exitTow52(commit=false){
 const s=towScene52;if(mode!=='tow52'||!s||commit&&s.elapsed<13)return;
 towScene52=null;disposeTow52(s);show('towScene52',false);show('hud',true);mode='pause';now=performance.now();
 if(!commit||!towEligible52()||s.trip!==tr){if(s.quote)facilityMenu49();else reports32();return}
 const before=tr.tows32||0;tow9();
 if(s.quote&&tr.tows32>before){facilityReceipt49(state,tr,s.quote.loc,'tow',0,0,s.quote.deferred);save()}
}
if(typeof window!=='undefined')window.addEventListener('keydown',e=>{if(typeof mode!=='undefined'&&mode==='tow52'&&e.key==='Escape'){e.preventDefault();exitTow52(false)}})

;
// passenger53.js
// Small animated hand luggage attached to the existing boarding passenger,
// not an additional physics actor. Reuse geometry/materials across all bags.
let luggageAssets53=null;
function luggagePose53(index,progress,leaving,clock){
 if(index%3===2||!Number.isFinite(progress)||progress<0||progress>1)return null;
 const swing=Math.sin((Number.isFinite(clock)?clock:0)*.012+index*.9);
 // The real doorway approach ends when the actor disappears into the cabin.
 // Lift the bag above the step during that portion of the existing animation.
 const lift=Math.max(0,Math.min(1,(progress-.58)/.30));
 return {x:index%2?-.33:.33,y:.47+.19*lift,z:.08+.055*swing,
  pitch:(1-.65*lift)*swing*.16*(leaving?-1:1),tilt:(index%2?-1:1)*(.08+.14*lift)};
}
function initLuggage53(){
 if(luggageAssets53)return luggageAssets53;
 const make=(color)=>new T.MeshStandardMaterial({color,roughness:.81,metalness:.04});
 return luggageAssets53={shell:new T.BoxGeometry(.28,.31,.16),trim:new T.BoxGeometry(.29,.035,.17),
  handle:new T.TorusGeometry(.071,.013,5,12,Math.PI),colors:[make(0x484640),make(0x6c3d31),make(0x254b54)],hardware:make(0x242628)};
}
function boardingLuggage53(o,j,a,t){
 if(!o)return;
 const pose=a&&luggagePose53(j,a.a,a.leaving,t),enabled=!!pose&&!state.eco&&perfTier42()<2;
 let g=o.userData.luggage53;
 if(!enabled){if(g)g.visible=false;return}
 if(!g){
  const A=initLuggage53();g=new T.Group();g.userData.luggage53=true;o.userData.luggage53=g;o.add(g);
  const bag=new T.Mesh(A.shell,A.colors[j%3]);g.add(bag);
  for(const y of [-.12,.12]){const trim=new T.Mesh(A.trim,A.hardware);trim.position.y=y;g.add(trim)}
  const handle=new T.Mesh(A.handle,A.hardware);handle.position.y=.164;g.add(handle);
 }
 g.visible=true;g.position.set(pose.x,pose.y,pose.z);g.rotation.set(pose.pitch,0,pose.tilt);
}
function clearLegacyLuggage53(){
 if(boarding&&mode==='drive'&&!isWorld())return;
 for(const {g} of walkers)if(g.userData.luggage53)g.userData.luggage53.visible=false;
}

;
// sound53.js
// RPM-aware recorded loops plus one bounded, synthesized passing-traffic
// emitter. Existing music/FM and speech use separate channels as before.
function recordedRate53(rpm,throttle,previous,fallback){
 if(!Number.isFinite(rpm)||rpm<=0)return fallback;
 const target=Math.max(.71,Math.min(2.06,.72+Math.max(0,rpm-650)/1730+(throttle?.08:0)));
 const p=Number.isFinite(previous)?previous:fallback;
 return Math.max(.71,Math.min(2.06,p+(target-p)*.29));
}
function trafficPose53(x,z,yaw,actor){
 if(!actor||![x,z,yaw,actor.x,actor.z,actor.speed].every(Number.isFinite))return null;
 const dx=actor.x-x,dz=actor.z-z,d=Math.hypot(dx,dz);
 if(d<.5||d>39)return null;
 return {x:Math.cos(yaw)*dx-Math.sin(yaw)*dz,z:Math.sin(yaw)*dx+Math.cos(yaw)*dz,
  d,hz:Math.max(42,Math.min(112,42+Math.abs(actor.speed)*2.7))};
}
let passing53=null;
function silencePassing53(){
 if(passing53&&ctx)passing53.vol.gain.setTargetAtTime(0,ctx.currentTime,.045);
}
// Quiet driving: passing traffic is visual only; never create an ambient oscillator.
function passingTraffic53(){silencePassing53()}

;
// landmark53.js
// Original interpretation-scale landmarks on previously mapped stop approaches.
// Source references in GARDENS-4.5-SOURCES.md; no copied meshes or imagery.
const gardenSites53={171:{name:'Garden of Dreams',np:'स्वप्न बगैँचा',style:'formal'},137:{name:'National Botanical Garden',np:'राष्ट्रिय वनस्पति उद्यान',style:'botanical'}};
function gardenSite53(c,l,x,z){
 const site=gardenSites53[l.num];if(!site)return false;
 const y=ground8(x,z),yaw=Number.isFinite(l.yaw27)?l.yaw27:0,C=Math.cos(yaw),S=Math.sin(yaw);
 const xyz=(u,h,v)=>[x+C*u+S*v,y+h,z-S*u+C*v];
 const B=(col,u,h,v,w,H,d)=>box(col,...xyz(u,h,v),w,H,d,0,yaw);
 const D=(col,u,h,v,w,H)=>part(cyl,col,...xyz(u,h,v),w,H,w,0,yaw);
 const detail=!state.eco&&state.quality>0,cream=0xe4dac0,green=0x536d36,stone=0x969c8e;
 B(0xc1b99b,0,.12,0,21,.24,21);
 if(site.style==='formal'){
  B(0x769155,0,.28,0,18,.22,18);
  for(const u of [-7,7])B(cream,u,.42,0,2.5,.18,18);
  for(const v of [-7,7])B(cream,0,.42,v,18,.18,2.5);
  D(cream,0,.54,0,7.2,.25);D(0x4a9796,0,.68,0,6.54,.06);
  D(stone,0,1.09,0,1.30,.88);D(cream,0,1.57,0,2.48,.18);
  for(const u of [-6.2,6.2]){
   B(cream,u,2.36,-6.6,5.2,4.0,3.7);
   B(0x69675d,u,4.48,-6.6,5.6,.24,4.0);
   for(const dx of [-1.69,0,1.69])D(cream,u+dx,2.31,-4.52,.34,3.78);
   B(0x44483a,u,2.6,-4.73,2.72,2.52,.07);
   B(cream,u,4.65,-4.59,5.4,.34,.31);
  }
  if(detail)for(const u of [-8.8,8.8])for(let j=-4;j<=4;j++){
   D(0xa79880,u,.72,j*1.8,.34,.75);
   B(cream,u,1.1,j*1.8,.65,.17,.65);
  }
 }else{
  B(green,0,.29,0,19,.22,19);B(0xd3c4a5,0,.42,0,2.45,.14,18);
  for(const u of [-5.4,5.4]){
   B(stone,u,.54,1.5,5.4,.3,6.5);
   // Original greenhouse silhouette with opaque teal glazing so it remains
   // compatible with the shared city mesh, not an inaccurate transparent model.
   B(0x517d76,u,2.05,-5.3,5.25,3.35,5.6);
   for(const side of [-1,1])B(0x374d49,u+side*1.35,3.93,-5.3,2.95,.14,5.75);
   for(let j=-2;j<=2;j++)B(0xb0c2b5,u+j*1.0,2.1,-2.45,.096,3.42,.13);
   for(let j=0;j<4;j++){
    const v=-.1+j*1.08;
    B([0xc57371,0xbab051,0x849b45,0x805875][j],u,.84,v,4.5,.56,.62);
   }
  }
  for(const u of [-7,7])for(const v of [5,8])part(ball12,green,...xyz(u,1.45,v),1.7,2.2,1.7);
 }
 // One bounded collider keeps vehicles out of off-lane protected scenery.
 c.blocks.push({x,z,w:15,d:15,special29:true,poly29:[[-10.5,-10.5],[10.5,-10.5],[10.5,10.5],[-10.5,10.5]].map(([u,v])=>{const a=xyz(u,0,v);return [a[0],a[2]]})});
 tag28(c.g,site.name,12,1.30,...xyz(0,2.15,10.45),'#285743',yaw);
 c.garden53??=[];c.garden53.push(l.num);return true;
}

;
// night53.js
// Dual lamp optics for the detailed night renderer. Original single cone
// remains available in Battery and under adaptive rendering pressure.
function lampPlan53(high,wetness,fog,side){
 const rain=Math.max(0,Math.min(1,Number.isFinite(wetness)?wetness:0));
 const obscured=Math.max(rain*.72,fog?.86:0);
 // Low beam biases toward the left-hand shoulder. High beams stay parallel.
 const distance=(high?142:86)*(1-.4*obscured);
 return {distance,reach:high?38:19,aim:high?0:.027,
  angle:high?.30:.43,penumbra:high?.48:.67,
  drop:high?.16:1.38,energy:(side<0?.54:.46)*(1-.22*obscured)};
}
function nightOptics53(m,r){
 const lamps=m?.userData?.lights?.beam?.children;
 if(!r||!lamps||lamps.length<2||head.intensity<=0||state.eco||saver31||
    state.quality<2||perfTier42()>=2||realisticTier51(state,window.safe11)===0)return false;
 const hi=beams===3,weather=wet(),fog=state.weather===2;
 const grade=isWorld()?grade8():roadGrade(r.s),base=head.intensity,oldDistance=head.distance;
 const left=lamps.find(o=>o.position.x<0),right=lamps.find(o=>o.position.x>0);
 if(!left||!right)return false;
 function placeLamp(light,source,side){
  const p=lampPlan53(hi,weather,fog,side);
  light.intensity=source.visible?base*p.energy:0;
  light.distance=Math.min(oldDistance,p.distance);
  light.angle=p.angle;light.penumbra=p.penumbra;
  // Lamp locations are already aligned to the active vehicle model.
  light.position.copy(source.position).applyEuler(m.rotation).add(m.position);
  const yaw=r.yaw+p.aim;
  light.target.position.copy(light.position).add(new V(-sin(yaw)*p.reach,
    grade*p.reach-p.drop,-cos(yaw)*p.reach));
  light.target.updateMatrixWorld();
 }
 placeLamp(head,left,-1);
 placeLamp(fill31,right,1);
 return true;
}

;
// merge54.js
// A returning driver needs enough longitudinal space for both vehicles now
// and after a bounded reaction interval. Every quantity is in metres or m/s.
function mergeGap54(a,b,dx,dz,target){
 if(!a?.spec24||![a.x,a.z,dx,dz,target,b.x,b.z,a.spec24.w,a.spec24.l,b.w,b.l].every(Number.isFinite))return false;
 const X=b.x-a.x,Z=b.z-a.z,along=X*dx+Z*dz,lat=-(X*dz-Z*dx);
 const half=(a.spec24.w+b.w)*.5+.34;
 if(Math.abs(lat-target)>half)return true;
 const length=(a.spec24.l+b.l)*.5;
 const self=Math.max(0,Number.isFinite(a.speed)?a.speed:0),other=Number.isFinite(b.speed)?b.speed:0;
 const ahead=length+3.5+Math.max(self*.68,(self-other)*2.25);
 const rear=length+3.5+Math.max(Math.max(0,other)*.64,(other-self)*2.0);
 return along>ahead||along< -rear;
}
function mergeClear54(a,dx,dz,lane){
 const target=lane-(a.lane||0);
 const check=(x,z,w,l,speed)=>mergeGap54(a,{x,z,w,l,speed},dx,dz,target);
 const spec=car(),h=bodyHeading39(tr.yaw);
 if(!crossLevel29(a,tr)&&!check(tr.x,-tr.s,spec.w,spec.l,finite39(tr.v)*(h.x*dx+h.z*dz)))return false;
 for(const b of shuttles){
  if(b===a||!b.active||b.e!==a.e||separate29(a,b))continue;
  if(!check(b.x,b.z,b.spec24.w,b.spec24.l,(b.sign===a.sign?1:-1)*finite39(b.speed)))return false;
 }
 return true;
}
function mergeIntent54(a,lane,dist,dx,dz){
 // Only address the positive, outer passing lane of wide roads, not parking,
 // emergency yielding, motorcycle filtering or narrow-road geometry.
 if(a.bike45||a.e.w<7.5||a.lane<.55||lane>=a.lane-.18)return {lane,cap:Infinity,stop:Infinity};
 if(mergeClear54(a,dx,dz,lane))return {lane,cap:Infinity,stop:Infinity};
 // Stay at the current lateral position instead of steering through the car
 // in the target lane. Never enter a junction while a return gap is blocked.
 return {lane:a.lane,cap:dist<44?3.2:5.8,stop:Math.max(0,dist-17-a.spec24.l*.5)};
}

;
// microbus54.js
// Original microbus-specific close-up geometry, built from existing body
// dimensions and confined to the authored paint/collision envelope.
let microExterior54=null;
function microbusExterior54(r,s,traffic){
 if(traffic||!r?.parts||modelID()!==0||s.i!==0)return;
 const {w,d,f,belt,top}=s,trim=group16(r.parts);trim.userData.detail52=true;microExterior54=trim;
 // Recessed lower air intake, finite louvres and fasteners; follows nose crown.
 for(let j=-6;j<=6;j++){
  const x=j*w*.058,z=f-.125+.095*(x/w)**2+.072*(x/w)**8;
  box(0x20282a,x,.562,z-.009,w*.053,.106,.017);
  box(0x686f70,x,.606,z-.021,w*.052,.014,.013);
 }
 // Rear washer nozzle and wiper mechanism below the glass.
 const z=d+.09,y=belt+.122,x=-w*.27;
 bead12(0x262e31,x,y,z,.075,.07,.04);
 line16(0x141b1f,[x,y,z+.013],[x+w*.38,y+.24,z+.023],.023);
 line16(0x343b3b,[x+w*.17,y+.10,z+.027],[x+w*.67,y+.42,z+.027],.032);
 for(const sign of [-1,1]){
  // Small independent fixing points near hatch perimeter; clear of tail lamps.
  box(0xaeb7b7,sign*w*.49,top-.145,d+.054,.045,.034,.022);
  box(0x333e40,sign*w*.49,top-.145,d+.069,.018,.014,.011);
 }
 const m=mesh16(trim);if(m){m.userData.detail52=true;m.castShadow=false}
}
let microCab54=null;
// The fascia already holds physical mirrors and animated wheel. Add an original
// moulded console and vent controls on the passenger side of its right-hand-drive
// layout. The group is small, instanced, and never intercepts touch input.
function microCabDesign54(){
 const rows=[];
 const box=(color,x,y,z,w,h,d)=>rows.push({color,p:[x,y,z],s:[w,h,d]});
 box(0x1e2428,0,0,0,.55,.205,.052);
 box(0x566065,0,.076,.025,.53,.035,.027);
 for(const x of [-.145,.145]){
  box(0x111619,x,.026,.037,.238,.074,.026);
  for(let j=-2;j<=2;j++)box(0x545c5d,x,.025+j*.012,.056,.215,.006,.009);
  box(0x959c9d,x,.027,.063,.025,.033,.008);
 }
 for(let j=0;j<5;j++){
  const x=(j-2)*.102;
  box(j===2?0x7b2824:0x333d42,x,-.052,.032,.078,.047,.026);
  box(j===2?0xca6d56:0x88999e,x,-.066,.048,.051,.005,.005);
 }
 return rows;
}
function fitMicroCab54(){
 if(microExterior54)microExterior54.visible=!state.eco&&state.quality>0&&perfTier42()<2&&!window.safe11;
 const show=!!cab.visible&&modelID()===0&&!state.eco&&state.quality>0&&!window.safe11&&perfTier42()<2;
 if(!show){if(microCab54)microCab54.visible=false;return}
 if(!microCab54){
  const rows=microCabDesign54(),geo=new T.BoxGeometry(1,1,1),mat=new T.MeshBasicMaterial({color:0xffffff,toneMapped:false});
  microCab54=new T.InstancedMesh(geo,mat,rows.length);const o=new T.Object3D();
  for(const [i,v] of rows.entries()){o.position.set(...v.p);o.scale.set(...v.s);o.updateMatrix();microCab54.setMatrixAt(i,o.matrix);microCab54.setColorAt(i,new T.Color(v.color))}
  microCab54.instanceMatrix.needsUpdate=true;microCab54.instanceColor.needsUpdate=true;panel21.add(microCab54);
 }
 const d=.91;microCab54.position.set(-camera.aspect*.43*d,-.65*d,-d);microCab54.scale.setScalar(d*.81);microCab54.visible=true;
}

;
// flood54.js
// Localised standing water on simulated flat road stretches. Not measured
// real flood locations, depths or a closure engine. No new collision boxes.
function floodPlan54(edge,pool,slope){
 if(!edge||edge.bridge||edge.deck29||edge.ridge||edge.narrow||edge.l<35||
    !Number.isFinite(pool)||pool<.60||!Number.isFinite(slope)||Math.abs(slope)>.026)return null;
 const phase=((edge.i||0)*.61803398875)%1;
 const center=edge.l*(.33+.28*phase);
 const half=Math.min(7.6,edge.l*.14);
 const depth=Math.min(.92,Math.max(0,(pool-.60)*2.25));
 return {center,half,depth,width:Math.min(edge.w*.82,4.2)};
}
function floodAt54(plan,along,lat){
 if(!plan||![along,lat].every(Number.isFinite))return 0;
 const a=Math.abs(along-plan.center)/plan.half,b=Math.abs(lat)/plan.width;
 if(a>=1||b>=1)return 0;
 return plan.depth*Math.min(1,(1-a)*3,(1-b)*3);
}
let floodRoad54=new WeakMap(),floodVisual54=null;
function localFlood54(r){
 if(!r||!r.network||!isWorld()||state.weather!==4||lesson||state.assist33||
    Math.max(0,r.pool28||0)<.60)return null;
 const cached=typeof roadCache49!=='undefined'?roadCache49.get(r):null;
 const e=cached?.edge;if(!e)return null;
 let rec=floodRoad54.get(e);
 if(!rec){
  const mid=e.l*.5,span=Math.min(10,e.l*.25);
  const P=lineSide28(e,mid-span,0,0),Q=lineSide28(e,mid+span,0,0);
  rec={slope:(Q[1]-P[1])/(span*2)};floodRoad54.set(e,rec);
 }
 const plan=floodPlan54(e,r.pool28,rec.slope);if(!plan)return null;
 const along=(r.x-e.x)*e.dx+(-r.s-e.z)*e.dz,lat=(r.x-e.x)*e.dz-(-r.s-e.z)*e.dx;
 return {e,plan,depth:floodAt54(plan,along,lat)};
}
function floodFrame54(r){
 const data=localFlood54(r);
 if(!data||state.eco||perfTier42()>=2){if(floodVisual54)floodVisual54.visible=false;return;}
 const {e,plan}=data;
 if(!floodVisual54){
  const geom=new T.PlaneGeometry(1,1);
  const mat=new T.MeshBasicMaterial({color:0x647d86,opacity:.33,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});
  floodVisual54=new T.Mesh(geom,mat);scene.add(floodVisual54);
 }
 const p=lineSide28(e,plan.center,0,.128);
 floodVisual54.position.set(...p);floodVisual54.rotation.order='YXZ';floodVisual54.rotation.set(-Math.PI/2,e.angle,0);
 floodVisual54.scale.set(plan.width*2,plan.half*2,1);floodVisual54.material.opacity=Math.min(.38,plan.depth*.47);floodVisual54.visible=true;
}

;
// facilities56.js
// Dedicated first-person facility interiors. These are separate parked
// service scenes, not continuously connected buildings or real floor plans.
const facilityLayouts56={
 terminal:{title:'Bus terminal',np:'बस टर्मिनल',colors:[0xc4c3b5,0x526d7c,0x9c9c8c],desks:[
  {key:'tickets',label:'Ticket & dispatch office',np:'टिकट र डिस्प्याच',x:-3.8,z:-3.6,act:'dispatch'},
  {key:'food',label:'Snack counter',np:'खाजा पसल',x:3.8,z:-3.6,act:'life'}],
  furniture:[[-4.9,-3.6,1.2,2.4,'desk'],[4.9,-3.6,1.2,2.4,'desk'],[-3.9,1.1,2.5,.7,'bench'],[3.9,1.1,2.5,.7,'bench'],[-3.9,3.3,2.5,.7,'bench'],[3.9,3.3,2.5,.7,'bench']]},
 garage:{title:'Vehicle garage',np:'सवारी कार्यशाला',colors:[0xb9b4a1,0x606e65,0x777d79],desks:[
  {key:'parts',label:'Parts and mechanic',np:'मर्मत काउन्टर',x:-3.8,z:-3.7,act:'work'},
  {key:'repair',label:'Body & lamp repair',np:'बडी र बत्ती',x:3.8,z:-3.7,act:'body'}],
  furniture:[[-4.9,-3.7,1.2,2.4,'desk'],[4.9,-3.7,1.2,2.4,'desk'],[-3.85,1.4,2.55,3.55,'rig'],[3.85,1.4,2.4,3.7,'tools']]},
 fuel:{title:'Fuel station shop',np:'इन्धन केन्द्र पसल',colors:[0xe5ded0,0x357f73,0xb8b5aa],desks:[
  {key:'cashier',label:'Fuel / charging cashier',np:'इन्धन र चार्ज',x:-3.8,z:-3.7,act:'fuel'},
  {key:'snacks',label:'Food & rest counter',np:'खाजा र आराम',x:3.8,z:-3.7,act:'life'}],
  furniture:[[-4.9,-3.7,1.2,2.4,'desk'],[4.9,-3.7,1.2,2.4,'desk'],[-3.8,.9,2.1,2.2,'shelves'],[3.8,.9,2.1,2.2,'shelves'],[-4.2,3.7,1.3,.7,'bench'],[4.2,3.7,1.3,.7,'bench']]}
};
const facilityWalls56=[[-6,0,.2,14],[6,0,.2,14],[0,-7,12,.2],[0,7,12,.2]];
function facilityEligible56(kind,loc,pump=false){
 return !!loc&&!!facilityLayouts56[kind]&&(kind==='terminal'?loc.kind==='terminal':kind==='fuel'?!!pump:loc.kind==='road'||!!loc.marked||!!loc.ownedBase);
}
function facilityRows56(loc){
 const pump=typeof stationReady45==='function'&&stationReady45();
 return Object.keys(facilityLayouts56).filter(k=>facilityEligible56(k,loc,pump)).map(k=>[L('Enter '+facilityLayouts56[k].title,facilityLayouts56[k].np),"startRoom52('"+k+"')"]);
}
function clearFacility56(layout,x,z){
 if(!layout||!Number.isFinite(x)||!Number.isFinite(z)||Math.abs(x)>5.72||Math.abs(z)>6.72)return false;
 return [...facilityWalls56,...layout.furniture].every(([a,b,w,d])=>Math.abs(x-a)>w*.5+.24||Math.abs(z-b)>d*.5+.24);
}
function buildFacility56(s){
 const p=s.layout56,g=s.scene=new T.Scene();g.background=new T.Color(0x8ba1a6);
 g.add(new T.HemisphereLight(0xfff8e6,0x809899,2.05));const sun=new T.DirectionalLight(0xfff2d4,1.45);sun.position.set(2,6,-4);g.add(sun);
 const [wall,trim,floor]=p.colors,B=(c,x,y,z,w,h,d)=>roomBox52(g,c,x,y,z,w,h,d);
 B(floor,0,-.12,0,12,.24,14);
 for(const [x,z,w,d] of facilityWalls56){B(wall,x,1.6,z,w,3.2,d);B(trim,x,.37,z,w+.023,.74,d+.023)}
 B(0xd2d4cb,0,3.27,0,12,.14,14);
 for(const z of [-4,0,4])for(const x of [-3,3])B(0xfff5d2,x,3.16,z,1.7,.06,.24);
 // Painted guidance is coplanar with the floor; no collider.
 for(let z=-5.7;z<5.7;z+=.8)B(0xe2c266,0,.009,z,.06,.018,.38);
 for(const [x,z,w,d,type] of p.furniture){
  if(type==='desk'){
   B(0x526164,x,.53,z,w,1.06,d);B(0xadb3ab,x,1.09,z,w+.04,.09,d+.03);
   B(0x1b3339,x,1.27,z,w*.4,.28,.36);B(0x93b7bb,x,1.43,z,w*.38,.25,.018)
  }else if(type==='bench'){
   B(0x5b6f74,x,.26,z,w,.52,d);B(0xb38f5d,x,.56,z,w,.1,d);B(0x3e5e69,x,.8,z-d*.38,w,.46,.14)
  }else if(type==='rig'){
   // Original non-drivable demonstration microbus shape on a mechanic lift.
   B(0x586064,x,.13,z,w,.26,d);
   B(0x62747c,x,.58,z,w*.77,.62,d*.9);
   B(0xddd7c5,x,1.27,z,w*.75,1.03,d*.86);
   B(0x385363,x,1.68,z-d*.452,w*.68,.38,.04);
   for(const a of [-1,1])for(const q of [-.24,.24]){
    B(0x252b2c,x+a*w*.41,.53,z+q*d,.19,.53,.55);
    B(0x5e8992,x+a*w*.384,1.51,z+q*d,.05,.4,d*.36)
   }
  }else{
   B(0x465b5b,x,.68,z,w,1.36,d);B(0x8d8e80,x,1.37,z,w+.04,.11,d+.04);
   for(let j=0;j<4;j++)B(type==='tools'?0x878e96:[0xdeb45a,0x62968b,0xb55a43,0x527ea0][j],x-w*.29+j*w*.19,1.55,z,.22,.24,.25)
  }
 }
 for(const desk of p.desks){const sign=desk.x<0?-1:1;roomSign52(g,desk.label,desk.np,sign*5.86,2.18,desk.z,sign<0?Math.PI/2:-Math.PI/2)}
 roomSign52(g,p.title,p.np,0,2.47,-6.86,0);
 roomSign52(g,'Exit to vehicle','गाडीमा फर्कनुहोस्',0,2.47,6.86,Math.PI);
 if(s.facility56==='terminal'){
  roomSign52(g,'DEPARTURES · CHECK DISPATCH','प्रस्थान',0,1.85,-6.85,0);
 }else if(s.facility56==='garage'){
  roomSign52(g,'WORKSHOP · PARKING BRAKE','सुरक्षित मर्मत',0,1.85,-6.85,0);
 }else roomSign52(g,'FUEL · CHARGE · SHOP','इन्धन · चार्ज',0,1.85,-6.85,0);
 s.camera=new T.PerspectiveCamera(66,innerWidth/innerHeight,.08,30);
}

;
// transmission56.js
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

;
// load56.js
// Bounded game approximation of dynamic corner loads. Normalized corner
// forces sum to four; no new dimensional claims or physical safety advice.
function cornerLoads56(front,side){
 const f=Math.max(.28,Math.min(.72,Number.isFinite(front)?front:.5));
 const s=Math.max(-.20,Math.min(.20,(Number.isFinite(side)?side:0)*.022));
 return [4*f*(.5+s),4*f*(.5-s),4*(1-f)*(.5+s),4*(1-f)*(.5-s)];
}
function tyreEffort56(effort,load,pressure){
 const p=Number.isFinite(pressure)?pressure:100;
 return Math.max(0,Math.min(1.8,effort*load*(1+Math.max(0,100-p)*.003)));
}
function asymmetry56(t){
 if(!Array.isArray(t)||t.length!==4||!t.every(Number.isFinite))return 1;
 const spread=Math.max(...t)-Math.min(...t);
 // only high temperature imbalance, no benefit beyond baseline grip
 return Math.max(.95,1-Math.max(0,spread-9)*.0015);
}
function patchLoad56(travel,load){
 if(!Number.isFinite(load))return travel;
 return Math.max(-.15,Math.min(.09,travel-(load-1)*.014));
}

;
// performance57.js
// Yatra 4.6.1. Keep simulation and rendering budgets separate.
// Three r159's renderer traverses every Object3D even in hidden city tiles,
// parked fleet models and inactive interior branches. Only prune that internal
// render pass; normal updateWorldMatrix/getWorldPosition remain untouched.
const renderMatrix57={passes:0,visited:0,hiddenRoots:0,updates:0}
function visibleMatrix57(o,force,stats,base,root=false){
 if(!root&&!o.visible){if(force)o.matrixWorldNeedsUpdate=true;stats.hiddenRoots++;return}
 stats.visited++
 if(!root&&o.updateMatrixWorld!==base){o.updateMatrixWorld(force);return}
 if(o.matrixAutoUpdate)o.updateMatrix()
 if(o.matrixWorldNeedsUpdate||force){
  if(o.parent===null)o.matrixWorld.copy(o.matrix)
  else o.matrixWorld.multiplyMatrices(o.parent.matrixWorld,o.matrix)
  o.matrixWorldNeedsUpdate=false;force=true;stats.updates++
 }
 const children=o.children
 for(let i=0,n=children.length;i<n;i++){
  const c=children[i]
  if(c.matrixWorldAutoUpdate===true||force===true)visibleMatrix57(c,force,stats,base)
 }
}
function visibleSceneMatrices57(force){
 renderMatrix57.passes++
 visibleMatrix57(this,force,renderMatrix57,T.Object3D.prototype.updateMatrixWorld,true)
}
function installRenderBudget57(){
 const original=renderer.render
 renderer.render=function(world,eye){
  // Camera-attached objects, explicit matrix calls, separate facility scenes
  // and all physics paths keep Three's original behavior.
  if(world!==scene||world.updateMatrixWorld!==T.Object3D.prototype.updateMatrixWorld)return original.call(this,world,eye)
  const prior=world.updateMatrixWorld
  world.updateMatrixWorld=visibleSceneMatrices57
  try{return original.call(this,world,eye)}finally{world.updateMatrixWorld=prior}
 }
}
// Scaled resolution even when the battery preset is selected. Pixel width is
// never raised above the physical device's DPR by this function.
function renderWidth57(s,scale,power){
 const bounded=Math.max(.68,Math.min(1,Number.isFinite(scale)?scale:1))
 const maxMode=s.maxPerf57===true&&s.eco&&s.quality===0
 const base=maxMode?640:s.eco?760:power?925:s.flag19&&s.quality===3?2380:[840,1120,1440,1920][s.quality]||1120
 return Math.max(432,Math.round(base*bounded))
}
function applyMaxPerf57(){
 Object.assign(state,{maxPerf57:true,quality:0,fps:0,eco:1,adapt:1,flag19:false,range31:0,texture31:0,preset31:3,realism51:0})
 // Keep traffic density, saves, voice, controls, map scale and driving physics.
 quality();textureQuality31()
 if(isWorld())clearCells28()
 save();renderMenu31()
}
installRenderBudget57()

;
// upgrade58.js
// Bounded warm scenery cache. Detached groups are never in the scene or
// collision/light index. Memory-pressure and world resets evict immediately.
const warm58=new Map(),streamStats58={built:0,reused:0,evicted:0,bytes:0,lastBuildMs:0,maxBuildMs:0};
function warmCap58(){return state.eco||saver31||state.quality===0||perfTier42()>=2||scale19<.85?0:state.quality>=2?4:2}
function cellBytes58(c){
 let bytes=0;const geos=new Set(),maps=new Set();
 c.g.traverse(o=>{if(!o.isMesh||o.userData.stock28)return;
  if(!geos.has(o.geometry)){geos.add(o.geometry);for(const a of Object.values(o.geometry.attributes))bytes+=a.array?.byteLength||0;bytes+=o.geometry.index?.array.byteLength||0}
  bytes+=o.instanceMatrix?.array.byteLength||0;bytes+=o.instanceColor?.array.byteLength||0;
  if(o.userData.label28&&o.material.map&&!maps.has(o.material.map)){const m=o.material.map;maps.add(m);bytes+=(m.image?.width||0)*(m.image?.height||0)*4*1.34}
 });return Math.ceil(bytes);
}
function evictWarm58(cap=warmCap58()){
 while(warm58.size&&(warm58.size>cap||streamStats58.bytes>12*1024*1024)){
  const [k,v]=warm58.entries().next().value;warm58.delete(k);streamStats58.bytes-=v.bytes;dispose28(v.c);streamStats58.evicted++
 }
}
function retireWarm58(k,c,keep){
 if(!keep||!warmCap58()){dispose28(c);return}
 const bytes=cellBytes58(c);if(bytes>12*1024*1024){dispose28(c);return}
 c.g.removeFromParent();warm58.set(k,{c,bytes});streamStats58.bytes+=bytes;evictWarm58();
}
function loadWarm58(i,j){
 const k=key28(i,j),v=warm58.get(k);
 if(v){warm58.delete(k);streamStats58.bytes-=v.bytes;town8.add(v.c.g);active28.set(k,v.c);addCityCell42(v.c,cityBlocks28,bucketIndex32,lights9);streamStats58.reused++;return}
 const t=performance.now();cell28(i,j);const ms=performance.now()-t;streamStats58.built++;streamStats58.lastBuildMs=ms;streamStats58.maxBuildMs=Math.max(ms,streamStats58.maxBuildMs);
}
// Leave enough room for the whole entering vehicle plus a buffer. At the
// transition itself do not assume the next vehicle will move out of the way.
// One original batch for selected procedural vehicle bodies; no new colliders.
function exterior58(r,s,traffic){
 if(traffic||!r?.parts||typeof ref25==='function'&&ref25(modelID())||s.i===5||s.i===11||modelID()===0)return;
 const {w,d,f,bus,truck,van,belt}=s,trim=group16(r.parts);trim.userData.detail52=true;
 if(bus){
  for(const a of [-1,1])for(const z of [-.16,.16].map(k=>k*d)){
   box(0x262e30,a*(w+.018),.83,z,.018,.095,.19);
   box(0xa0a6a4,a*(w+.031),.84,z,.013,.028,.12);
  }
  for(let j=-4;j<=4;j++)box(0x42494c,j*w*.13,.60,d+.107,w*.105,.026,.018);
 }else if(truck){
  for(let j=-4;j<=4;j++){box(0x1f2729,j*w*.14,.87,f-.082,w*.125,.18,.032);box(0x7b8384,j*w*.14,.91,f-.104,w*.11,.028,.012)}
  for(const a of [-1,1])for(let j=0;j<4;j++)box(0x687374,a*(w-.072),.35,f+1.02+j*.08,.115,.022,.035);
 }else if(van){
  for(let j=-4;j<=4;j++)box(0x424d50,j*w*.14,.58,f-.102,w*.11,.075,.016);
 }
 const m=mesh16(trim);if(m){m.userData.detail52=true;m.castShadow=false}
}
function cabDesign58(id){
 const k=catalogue[id][2],ev=[8,13,23].includes(id),rows=[],put=(color,x,y,z,w,h,d)=>rows.push({color,p:[x,y,z],s:[w,h,d]});
 const accent=ev?0x48bdb8:k===1?0xd6b58a:k===2?0xd2a84a:0x899baf;
 put(0x252e33,0,0,0,.56,.21,.055);
 put(accent,0,.093,.028,.55,.013,.019);
 if(k===1||ev){put(0x111c23,0,.025,.035,.35,.105,.025);for(let i=0;i<5;i++)put(i===2?0x75c4c2:0x516879,(i-2)*.058,.022,.052,.043,.014,.009);}
 else{for(const x of [-.145,.145]){put(0x151a1d,x,.034,.035,.23,.080,.028);for(let i=0;i<4;i++)put(0x657076,x,.009+i*.016,.053,.20,.006,.012)}}
 for(let i=0;i<(k===2?7:5);i++){const n=k===2?7:5,x=(i-(n-1)/2)*.078;put(i===Math.floor(n/2)?0x9d3931:0x3d484e,x,-.057,.037,.061,.049,.022);put(accent,x,-.066,.052,.033,.005,.008)}
 return rows;
}
let cab58=null,cabId58=-1;
function fitCab58(){
 const id=modelID(),show=cab.visible&&id!==0&&!state.eco&&state.quality>0&&!window.safe11&&perfTier42()<2;
 if(!show){if(cab58)cab58.visible=false;return}
 if(id!==cabId58){
  if(cab58){cab58.removeFromParent();cab58.dispose();cab58.geometry.dispose();cab58.material.dispose()}
  const rows=cabDesign58(id);cab58=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial({color:0xffffff,toneMapped:false}),rows.length);
  const o=new T.Object3D();for(const [i,v] of rows.entries()){o.position.set(...v.p);o.scale.set(...v.s);o.updateMatrix();cab58.setMatrixAt(i,o.matrix);cab58.setColorAt(i,new T.Color(v.color))}
  cab58.instanceMatrix.needsUpdate=true;cab58.instanceColor.needsUpdate=true;panel21.add(cab58);cabId58=id;
 }
 const d=.91;cab58.position.set(-camera.aspect*.43*d,-.65*d,-d);cab58.scale.setScalar(d*.81);cab58.visible=true;
}
// Opt-in real rendered-frame timing, bounded rolling data; no GPS or private data.
const diag58={intervals:new Float32Array(300),work:new Float32Array(300),n:0,at:0,last:0,update:0,start:0,report:null};
function resetDiag58(){diag58.n=diag58.at=diag58.last=diag58.update=0;diag58.report=null;}
function beginDiag58(t){
 if(!state.diag58||document.hidden||mode!=='drive'){if(diag58.last)resetDiag58();const el=$('diag58');if(el&&!el.hidden)el.hidden=true;return}
 diag58.start=performance.now();
 if(diag58.last&&t-diag58.last>2000)resetDiag58();
}
function sampleDiag58(t){
 if(!state.diag58||mode!=='drive'||document.hidden)return;
 if(diag58.last&&t>diag58.last){
  const a=diag58.at;diag58.intervals[a]=t-diag58.last;diag58.work[a]=Math.max(0,performance.now()-diag58.start);diag58.at=(a+1)%300;diag58.n=Math.min(300,diag58.n+1);
 }
 diag58.last=t;if(t-diag58.update<1000||diag58.n<2)return;diag58.update=t;
 const a=Array.from(diag58.intervals.slice(0,diag58.n)).sort((x,y)=>x-y),w=Array.from(diag58.work.slice(0,diag58.n)).sort((x,y)=>x-y),p=(ar,q)=>ar[Math.ceil(ar.length*q)-1],round=n=>Math.round(n*10)/10;
 const m=renderer.info.memory,r=renderer.info.render,heap=performance.memory?.usedJSHeapSize;
 const report=diag58.report={samples:a.length,fps:round(1000*a.length/a.reduce((s,v)=>s+v,0)),p95Ms:round(p(a,.95)),p99Ms:round(p(a,.99)),cpuP95Ms:round(p(w,.95)),hitches:a.filter(x=>x>50).length,draws:r.calls,geometries:m.geometries,textures:m.textures,jsHeapMB:heap?round(heap/1048576):null,cells:active28.size,warmCells:warm58.size,warmMB:round(streamStats58.bytes/1048576),built:streamStats58.built,reused:streamStats58.reused,maxBuildMs:round(streamStats58.maxBuildMs),width:renderer.domElement.width};
 const el=$('diag58');el.hidden=false;el.textContent=report.fps+' FPS · p95 '+report.p95Ms+'ms · p99 '+report.p99Ms+'ms\nWork p95 '+report.cpuP95Ms+'ms · >50ms '+report.hitches+' · '+report.draws+' draws\n'+report.geometries+' geo / '+report.textures+' tex · '+(report.jsHeapMB===null?'JS heap n/a':report.jsHeapMB+' MB JS')+'\nTiles '+report.cells+' + '+report.warmCells+' warm ('+report.warmMB+' MB est.) · '+report.reused+' reused · '+report.width+'px';
}
function toggleDiag58(graphics=false){state.diag58=!state.diag58;resetDiag58();$('diag58').hidden=true;save();if(graphics)renderMenu31();else display33()}
document.addEventListener('visibilitychange',()=>{resetDiag58();if($('diag58'))$('diag58').hidden=true});

;
// lighting60.js
// Yatra 4.8. World-space material detail and light shared by the main view and mirrors.
const daylight60 = {
  grain: {value: null},
  reflections: {value: false},
  gold: {value: 0},
  light: {value: 0},
  lightColor: {value: new T.Color()},
  mist: {value: 0},
  axisX: new V(),
  axisY: new V(),
  up: new V(0, 1, 0),
  skyTint: new T.Color()
};

// Tileable octave noise. RG store signed surface slopes, B is roughness, A is
// albedo variation. Keep the seed separate from gameplay and scenery placement.
function aggregateMap60() {
  const size = 256;
  const height = new Float32Array(size * size);
  let seed = 28879;
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  function smooth(t) { return t * t * (3 - 2 * t); }
  for (const [cells, weight] of [[4,.16],[16,.19],[64,.24],[128,.16],[256,.25]]) {
    const grid = Float32Array.from({length: cells * cells}, random);
    for (let y = 0; y < size; y++) {
      const v = y * cells / size, top = Math.floor(v), bottom = (top + 1) % cells;
      const fy = smooth(v - top);
      for (let x = 0; x < size; x++) {
        const u = x * cells / size, left = Math.floor(u), right = (left + 1) % cells;
        const fx = smooth(u - left);
        const a = grid[top*cells+left] * (1-fx) + grid[top*cells+right] * fx;
        const b = grid[bottom*cells+left] * (1-fx) + grid[bottom*cells+right] * fx;
        height[y*size+x] += weight * (a * (1-fy) + b * fy);
      }
    }
  }
  const pixels = new Uint8Array(size * size * 4);
  const at = (x,y) => height[((y+size)%size)*size+(x+size)%size];
  const byte = x => Math.round(255 * clamp(x,0,1));
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const offset = (y * size + x) * 4;
      pixels[offset] = byte(.5 + (at(x-1,y)-at(x+1,y)) * 1.35);
      pixels[offset+1] = byte(.5 + (at(x,y-1)-at(x,y+1)) * 1.35);
      pixels[offset+2] = byte(.76 - .53 * at(x,y) + .27 * (random()-.5));
      pixels[offset+3] = byte(at(x,y));
    }
  }
  const tex = new T.DataTexture(pixels, size, size);
  tex.name = 'Aggregate and roughness';
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.magFilter = T.LinearFilter;
  tex.minFilter = T.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}

function finishMaterials60(level) {
  if (level && !daylight60.grain.value) daylight60.grain.value = aggregateMap60();
  if (!level) {
    daylight60.grain.value?.dispose();
    daylight60.grain.value = null;
    daylight60.gold.value = daylight60.light.value = daylight60.mist.value = 0;
    if (custom12.car) {
      custom12.car.roughness = .23;
      custom12.car.clearcoatRoughness = .125;
    }
    cinema60.release();
  }
  // Three's soft-PCF mode has a fixed footprint. Its PCF mode exposes the
  // filter radius, so the low evening sun can produce a wider penumbra.
  renderer.shadowMap.type = level === 2 ? T.PCFShadowMap : T.PCFSoftShadowMap;
  renderer.shadowMap.needsUpdate = true;
}

// Anchor the directional shadow projection to whole texels as the driver moves.
function stableShadow60(position, direction) {
  const x = daylight60.axisX.crossVectors(daylight60.up, direction).normalize();
  const y = daylight60.axisY.crossVectors(direction, x).normalize();
  const camera = sun.shadow.camera;
  const cell = (camera.right-camera.left) / sun.shadow.mapSize.x;
  const offset = v => Math.round(v/cell)*cell-v;
  const anchor = sun.target.position.copy(position);
  anchor.addScaledVector(x, offset(position.dot(x)));
  anchor.addScaledVector(y, offset(position.dot(y)));
  sun.position.copy(anchor).addScaledVector(direction,90);
  sun.target.updateMatrixWorld();
}

function goldenStrength60(elevation, cloud, night) {
  const ramp = (a,b) => {
    const k = clamp((elevation-a)/(b-a),0,1);
    return k*k*(3-2*k);
  };
  return ramp(-.065,.07) * (1-ramp(.17,.47)) * (1-.78*cloud) * (1-night*night);
}

function sunlight60(m) {
  if (!realism51Mode) return;
  const dark = dusk18.value;
  const cloud = clamp(sky.material.uniforms.cloud.value,0,1);
  const dir = skyPos19.value;
  let elevation = dir.y;
  if (!autoSchedule39(tr) && state.time === 1) {
    // The fixed Dusk preset has a morning timetable. Draw a western sun
    // without modifying the job, passenger or traffic clock.
    dir.set(-1,.205,[.11,-.12,-.31,.26,.48][activeSeason46()] ?? .11).normalize();
    elevation = dir.y;
  } else if (autoSchedule39(tr)) {
    elevation = sunVector48(scheduleHour39(tr),[0,11,22,-10,-22][activeSeason46()] ?? 0)[1];
  }
  const gold = goldenStrength60(elevation,cloud,dark);
  daylight60.gold.value = gold;
  daylight60.mist.value = mist12.value;
  realism51Sun.value.copy(dir);
  realism51Dark.value = dark;
  sunBlend.value = 1-dark;
  // lightWorld resets all four values at the start of each frame.
  sun.color.r += .23*gold;
  sun.color.g *= 1-.19*gold;
  sun.color.b *= 1-.49*gold;
  sun.intensity *= (1+.67*gold) * clamp((elevation+.085)/.105,0,1);
  hemi.color.r *= 1-.11*gold;
  hemi.color.g *= 1-.06*gold;
  hemi.color.b += .08*gold;
  hemi.intensity *= 1-.12*gold;
  scene.fog.color.r += .18*gold;
  scene.fog.color.g += .053*gold;
  scene.fog.color.b += .012*gold;
  daylight60.light.value = clamp(sun.intensity*.52,0,1);
  daylight60.lightColor.value.copy(sun.color);
  sun.shadow.radius = 1.85 + 1.35*gold;
  stableShadow60(m.position,dir);
  daylight60.skyTint.copy(scene.fog.color);

  // The older vehicle lighting pass resets these during each frame. Vary
  // clearcoat, paint roughness and environment energy with actual road wetness.
  if (custom12.car) {
    const wetness = roadWet.value;
    const reflection = (1-.86*dark)*(1-.4*cloud);
    custom12.car.roughness = .245-.103*wetness;
    custom12.car.clearcoatRoughness = .134-.076*wetness;
    custom12.car.envMapIntensity = (.87+.28*wetness)*reflection;
    custom12.trim.envMapIntensity = 1.08*reflection;
    custom12.glass.envMapIntensity = (.69+.2*wetness)*reflection;
  }
}

Object.assign(sky.material.uniforms, {
  gold60:daylight60.gold,
  mist60:daylight60.mist,
  airColor60:{value:daylight60.skyTint}
});
sky.material.fragmentShader = `
 uniform float gold60,mist60;
 uniform vec3 airColor60;
` + sky.material.fragmentShader.replace('vec3 night=mix(peaks', `
  float veil60 = gold60*exp(-abs(h-.135)*3.6);
  day = mix(day, day*vec3(1.22,.93,.79)+vec3(.195,.07,.006),veil60*.72);
  day += vec3(1.,.54,.18)*gold60*(.83*exp(-gap*6.)+1.8*exp(-gap*28.));
  vec3 night=mix(peaks`).replace('#include <colorspace_fragment>', `
  float horizon60 = 1.-smoothstep(.04,.68,h);
  gl_FragColor.rgb=mix(gl_FragColor.rgb,airColor60,mist60*horizon60*.93);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>`);
sky.material.needsUpdate = true;

// Thin-sheet scattering for leaf clusters. Transmitted sunlight is strongest
// when looking through a leaf toward the sun. Woody branch pixels stay opaque.
function leafLight60(material, billboard) {
  const prior = material.onBeforeCompile;
  material.onBeforeCompile = shader => {
    prior(shader);
    Object.assign(shader.uniforms, {
      sunDir60:skyPos19, sunColor60:daylight60.lightColor, power60:daylight60.light
    });
    shader.vertexShader = 'varying vec3 toViewer60;\n' + shader.vertexShader.replace(
      '#include <project_vertex>', `#include <project_vertex>
       toViewer60 = -mvPosition.xyz;`);
    shader.fragmentShader = `
      varying vec3 toViewer60;
      uniform vec3 sunDir60, sunColor60;
      uniform float power60;
    ` + shader.fragmentShader.replace('#include <opaque_fragment>', `
      vec3 direction60 = mat3(viewMatrix)*sunDir60;
      float through60 = max(0.,dot(-normalize(toViewer60),direction60));
      float thickness60 = ${billboard ? 'clamp(1.-.65*diffuseColor.a,.25,1.)' :
        'smoothstep(.0,.022,vColor.g-vColor.b)*smoothstep(-.01,.012,vColor.g-vColor.r)*(.95-.55*scatter19)'};
      float transmission60 = thickness60 * (.15 + 1.85*pow(through60,4.));
      outgoingLight += power60 * transmission60 * diffuseColor.rgb * sunColor60 * vec3(1.35,1.18,.56);
      #include <opaque_fragment>`);
  };
  material.customProgramCacheKey = () => billboard ? 'leaf-card-60' : 'leaf-cluster-60';
}
leafLight60(leaves18,true);


;
// cinema60.js
// Driving-only post processing. The scene is rendered once, in linear colour.
// The HUD, mirrors, garage and facility scenes keep their own render paths.
function blurLevel60(settings) {
  return [0,1,2].includes(settings.blur60) ? settings.blur60 : 1;
}

function motionScale60(settings, speed, dt, continuous) {
  if (!continuous || dt <= 0 || dt > 125 || !Number.isFinite(speed)) return 0;
  const motion = clamp((Math.abs(speed)-3)/10,0,1);
  // Limit exposure to 1/100 s at low frame rates to prevent long streaks.
  return [0,.55,1][blurLevel60(settings)] * motion * Math.min(1,10/dt);
}

const cinema60 = (() => {
  const supported = renderer.capabilities.isWebGL2;
  let buffers = null, failed = false;
  let previousTime = 0, previousCam = -1, previousTrip = null;
  const previousEye = new V(), previousRotation = new T.Quaternion();
  const lastVP = new T.Matrix4();
  const fullscreen = new T.Scene();
  const flatCamera = new T.OrthographicCamera(-1,1,1,-1,0,1);
  const vertex = `
    varying vec2 coord;
    void main(){
      coord=position.xy*.5+.5;
      gl_Position=vec4(position.xy,0.,1.);
    }`;
  const uniforms = {
    image60:{value:null}, depth60:{value:null}, haze60:{value:null}, bloom60:{value:null},
    noise60:daylight60.grain, shadow60:{value:null}, lightFromView:{value:new T.Matrix4()},
    viewToWorld:{value:new T.Matrix4()}, viewToPrevious:{value:new T.Matrix4()},
    viewToBody:{value:new T.Matrix4()}, invProject:{value:new T.Matrix4()},
    bodyHalfSize:{value:new V()}, pixel:{value:new T.Vector2()}, axis:{value:new T.Vector2()},
    sunVector:skyPos19, sunlight:daylight60.light, sunTint:daylight60.lightColor,
    mist:daylight60.mist, gold:daylight60.gold, fogTint:{value:daylight60.skyTint},
    clock:time18, night:realism51Dark, useShadow:{value:false}, detailed:{value:false},
    motion:{value:0}, glow:{value:0}, hdr:{value:false}, multisampled:{value:false}
  };
  function shader(name, fragmentShader, toneMapped = false) {
    return new T.ShaderMaterial({name,uniforms,vertexShader:vertex,fragmentShader,
      depthTest:false,depthWrite:false,toneMapped});
  }
  const depthCode = `
    varying vec2 coord;
    uniform sampler2D depth60;
    uniform mat4 invProject;
    uniform vec2 pixel;
    uniform bool detailed;
    vec3 eyePoint(vec2 uv){
      float z=texture2D(depth60,uv).x;
      vec4 view=invProject*vec4(uv*2.-1.,z*2.-1.,1.);
      return view.xyz/view.w;
    }
    float encodeDistance(float z){return z/(z+16.);}
  `;

  // R is occlusion, G is optical density, B is sunlit density. The final
  // component preserves depth for the edge-aware upsample in the resolve pass.
  const atmosphere = shader('Valley atmosphere',depthCode+`
    #include <packing>
    uniform sampler2D noise60,shadow60;
    uniform mat4 lightFromView,viewToWorld;
    uniform float mist,gold,clock,sunlight;
    uniform bool useShadow;
    uniform vec3 sunVector;

    float ambient(vec3 p,vec3 normal,float jitter){
      float z=-p.z;
      if(z>82. || z<.18)return 0.;
      float radius=clamp(.085*z,.24,1.65);
      vec2 size=.5*radius/(z*vec2(invProject[0][0],invProject[1][1]));
      float angle=jitter*6.2831853;
      vec2 axis=vec2(cos(angle),sin(angle));
      float count=detailed?10.:6.;
      float obscured=0.;
      for(int i=0;i<10;i++){
        if(float(i)>=count)break;
        float r=(float(i)+.65)/count;
        vec2 location=coord+axis*size*(.085+.915*r*r);
        vec3 delta=eyePoint(location)-p;
        float distance=length(delta);
        float weight=1.-smoothstep(.28*radius,radius,distance);
        float horizon=max(0.,dot(normal,delta)-.009-.075*distance);
        obscured+=weight*horizon/max(.012,distance);
        axis=mat2(-.73737,.67549,-.67549,-.73737)*axis;
      }
      return min(.49,obscured*2.05/count)*(1.-smoothstep(34.,82.,z));
    }
    float visibility(vec3 point){
      if(!useShadow)return 1.;
      vec3 uv=(lightFromView*vec4(point,1.)).xyz;
      float edge=max(max(abs(uv.x-.5),abs(uv.y-.5)),abs(uv.z-.5));
      if(edge>=.5)return 1.;
      float z=unpackRGBAToDepth(texture2D(shadow60,uv.xy));
      return mix(smoothstep(uv.z-.002,uv.z+.001,z),1.,smoothstep(.44,.50,edge));
    }
    vec2 integrate(vec3 p,float jitter){
      float reach=min(230.,length(p));
      if(reach<2.)return vec2(0.);
      vec3 ray=normalize(p);
      vec3 direction=mat3(viewToWorld)*ray;
      float density=.00051+.00082*gold+.0051*mist;
      float phase=pow(max(0.,dot(direction,sunVector)),8.);
      // For a clear midday sky the integral is smooth. Preserve full sampling
      // in thick fog, at golden hour and when cinematic light shafts are active.
      if(!detailed && mist<.04 && gold<.08){
        float falloff=exp(-max(0.,reach*direction.y*.5+1.8)*.058);
        float air=1.-exp(-reach*density*(.18+.82*falloff));
        return vec2(air,air*sunlight*(.22+gold*.7+phase*2.35));
      }
      float samples=detailed?8.:4.;
      float stride=reach/samples;
      float depth=0.,illuminated=0.;
      // Sample a moving layer of valley mist up to the visible surface.
      for(int i=0;i<8;i++){
        if(float(i)>=samples)break;
        float d=(float(i)+.18+.64*jitter)*stride;
        vec3 local=ray*d;
        vec3 world=(viewToWorld*vec4(local,1.)).xyz;
        vec2 wind=vec2(clock*.00058,clock*.00013);
        float eddy=texture2D(noise60,world.xz*.004+wind+world.y*.0015).a;
        float falloff=exp(-max(0.,d*direction.y+1.8)*.058);
        float fog=max(.2,eddy*2.)*(.18+.82*falloff)*stride*density;
        depth+=fog;
        if(sunlight>.01)illuminated+=fog*visibility(local);
      }
      float opacity=1.-exp(-depth);
      float beam=sunlight*(.22+gold*.7+phase*2.35);
      return vec2(opacity,opacity*beam*illuminated/max(.0001,depth));
    }
    void main(){
      vec3 p=eyePoint(coord);
      vec3 n=cross(dFdx(p),dFdy(p));
      n*=inversesqrt(max(dot(n,n),1.e-14));
      float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
      vec2 fog=integrate(p,jitter);
      gl_FragColor=vec4(ambient(p,n,jitter),fog,encodeDistance(-p.z));
    }`);

  const bright = shader('Bloom threshold',`
    varying vec2 coord;
    uniform sampler2D image60;
    uniform vec2 pixel;
    uniform float night;
    uniform bool hdr;
    vec3 selectLight(vec2 at){
      vec3 rgb=texture2D(image60,at).rgb;
      float peak=max(max(rgb.r,rgb.g),rgb.b);
      float threshold=mix(hdr?1.08:.85,.43,night);
      float knee=smoothstep(threshold-.19,threshold+.26,peak);
      return min(rgb,vec3(4.))*knee;
    }
    void main(){
      vec2 dx=vec2(pixel.x,-pixel.y);
      vec3 light=selectLight(coord+pixel)+selectLight(coord-pixel);
      light+=selectLight(coord+dx)+selectLight(coord-dx);
      gl_FragColor=vec4(light*.25,1.);
    }`);
  const diffuse = shader('Bloom falloff',`
    varying vec2 coord;
    uniform sampler2D bloom60;
    uniform vec2 axis;
    void main(){
      vec3 halo=texture2D(bloom60,coord).rgb*.227027;
      halo+=.316216*(texture2D(bloom60,coord+axis*1.384615).rgb+texture2D(bloom60,coord-axis*1.384615).rgb);
      halo+=.070270*(texture2D(bloom60,coord+axis*3.230769).rgb+texture2D(bloom60,coord-axis*3.230769).rgb);
      gl_FragColor=vec4(halo,1.);
    }`);
  const resolve = shader('Yatra filmic output',depthCode+`
    uniform sampler2D image60,haze60,bloom60;
    uniform mat4 viewToPrevious,viewToBody,viewToWorld;
    uniform sampler2D noise60;
    uniform float clock;
    uniform vec3 sunTint,fogTint,bodyHalfSize;
    uniform float glow,motion,night;
    uniform bool multisampled;
    vec3 edges(vec3 base){
      // Subpixel antialiasing for single-sample render targets.
      if(multisampled)return base;
      vec2 stepUV=pixel*.55;
      vec2 flip=vec2(stepUV.x,-stepUV.y);
      vec3 a=texture2D(image60,coord+stepUV).rgb;
      vec3 b=texture2D(image60,coord-stepUV).rgb;
      vec3 c=texture2D(image60,coord+flip).rgb;
      vec3 d=texture2D(image60,coord-flip).rgb;
      vec3 lum=vec3(.2126,.7152,.0722);
      vec2 slope=vec2(dot(a+c-b-d,lum),dot(a+d-b-c,lum));
      float contrast=length(slope);
      // Retain fine paint and lettering with a bounded local contrast adjustment.
      // Reuse all four AA taps and keep the correction out of hard silhouettes.
      vec3 local=.25*(a+b+c+d);
      float luma=dot(base,lum);
      float threshold=.032+.175*luma;
      if(contrast<threshold){
        float strength=(1.-smoothstep(.0,threshold,contrast))*(detailed?.27:.21);
        vec3 bound=vec3(.008+.08*luma);
        return base+clamp((base-local)*strength,-bound,bound);
      }
      vec2 along=vec2(slope.y,-slope.x)*pixel/max(contrast,.001)*.69;
      vec3 line=.5*(texture2D(image60,coord+along).rgb+texture2D(image60,coord-along).rgb);
      float weight=smoothstep(threshold,threshold*3.4,contrast);
      return mix(mix(base,local,.16),line,mix(.28,.64,weight));
    }
    // Trace reflections only on water and wet road pixels. Off-screen
    // rays fall back to the terrain shader's mountain and sky environment.
    vec2 projectPoint(vec3 p){
      return .5-.5*p.xy/(p.z*vec2(invProject[0][0],invProject[1][1]));
    }
    vec3 localReflection(vec4 base,vec3 p){
      if(!detailed || base.a>.97 || p.z< -110.)return base.rgb;
      bool river=base.a<.48;
      vec3 world=(viewToWorld*vec4(p,1.)).xyz;
      vec2 uv=world.xz*vec2(.062,.173);
      if(river)uv+=vec2(.006,-.018)*clock;
      vec2 distortion=(texture2D(noise60,uv).rg-.5)*(river?.17:.035);
      vec3 normal=normalize(vec3(distortion.x,1.,distortion.y)*mat3(viewToWorld));
      vec3 ray=reflect(normalize(p),normal);
      if(dot(normal,ray)<.012)return base.rgb;
      float travel=.57;
      float start=0.;
      float confidence=0.;
      vec2 at=coord;
      for(int i=0;i<13;i++){
        vec3 probe=p+ray*travel;
        if(probe.z>-.1)break;
        vec2 candidate=projectPoint(probe);
        vec2 edge=min(candidate,1.-candidate);
        if(min(edge.x,edge.y)<=.0)break;
        float crossed=eyePoint(candidate).z-probe.z;
        if(crossed>.0){
          if(crossed>max(.38,.48*travel))break;
          // Refine the surface intersection without fetching a second scene.
          for(int j=0;j<3;j++){
            float mid=.5*(start+travel);
            vec3 samplePoint=p+ray*mid;
            vec2 hit=projectPoint(samplePoint);
            if(eyePoint(hit).z>samplePoint.z)travel=mid;
            else start=mid;
          }
          at=projectPoint(p+ray*travel);
          confidence=smoothstep(.0,.075,min(edge.x,edge.y))*(1.-smoothstep(44.,95.,travel));
          break;
        }
        start=travel;
        travel=travel*1.43+.19;
      }
      float grazing=1.-clamp(dot(normal,ray),0.,1.);
      float weight=confidence*(1.-base.a)*(.33+.58*grazing);
      return mix(base.rgb,min(texture2D(image60,at).rgb,vec3(2.)),weight);
    }
    vec3 inMotion(vec3 base,vec3 p){
      if(motion<=0. || -p.z<1.8 || -p.z>320.)return base;
      vec3 body=(viewToBody*vec4(p,1.)).xyz;
      body.y-=bodyHalfSize.y;
      if(all(lessThan(abs(body),bodyHalfSize)))return base;
      vec4 old=viewToPrevious*vec4(p,1.);
      if(old.w<=0.)return base;
      vec2 span=(old.xy/old.w*.5+.5-coord)*motion;
      float pixels=length(span/pixel);
      if(pixels<.46)return base;
      span*=min(1.,11./pixels);
      float total=1.;
      vec3 sum=base;
      for(int i=1;i<=4;i++){
        vec2 location=coord+span*(float(i)*.25);
        float delta=abs(eyePoint(location).z-p.z);
        float weight=(1.-smoothstep(.03,.14,delta/max(.01,-p.z)))*(1.-float(i)*.125);
        sum+=texture2D(image60,location).rgb*weight;
        total+=weight;
      }
      return sum/total;
    }
    void main(){
      vec3 p=eyePoint(coord);
      vec4 scenePixel=texture2D(image60,coord);
      vec3 rgb=inMotion(edges(localReflection(scenePixel,p)),p);
      vec4 air=texture2D(haze60,coord);
      float matchDepth=1.-smoothstep(.012,.075,abs(air.a-encodeDistance(-p.z)));
      rgb*=1.-air.r*matchDepth;
      float veil=air.g*mix(.32,1.,matchDepth);
      rgb=mix(rgb,fogTint,veil)+sunTint*air.b*mix(.25,1.,matchDepth);
      if(glow>0.)rgb+=glow*texture2D(bloom60,coord).rgb;
      // Lift the darkest night details before the single display transform.
      rgb+=vec3(.0015,.0023,.0038)*night;
      gl_FragColor=vec4(max(rgb,vec3(0.)),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,true);

  // One full-screen triangle avoids a seam along the centre of the frame.
  const triangle = new T.BufferGeometry();
  triangle.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));
  const quad = new T.Mesh(triangle,resolve);
  quad.frustumCulled = false;
  fullscreen.add(quad);
  function release() {
    previousTime = 0;
    previousTrip = null;
    if (!buffers) return;
    for (const target of Object.values(buffers)) target.dispose();
    buffers = null;
    for (const name of ['depth60','image60','shadow60','haze60','bloom60']) uniforms[name].value=null;
  }
  // Keep the extra multisample storage below 48 MiB. Larger viewports
  // use the edge filter alone. Depth and colour must support the same count.
  function sampleCount(gl,hdr) {
    const counts = format => gl.getInternalformatParameter(gl.RENDERBUFFER,format,gl.SAMPLES);
    const depth = counts(gl.DEPTH_COMPONENT24);
    const color = counts(hdr ? gl.RGBA16F : gl.RGBA8);
    return [4,2].find(n => depth?.includes(n) && color?.includes(n)) || 0;
  }
  function setup(width,height,tier) {
    const allowMSAA=realism51Mode===2 && tier===0 && width*height<=1048576;
    const airScale=tier===1?3:2;
    const bloom=state.bloom60!==false && tier===0;
    if (buffers && buffers.scene.width===width && buffers.scene.height===height &&
        buffers.scene.userDataMSAA===allowMSAA && !!buffers.lights===bloom &&
        buffers.air.width===Math.ceil(width/airScale)) return true;
    release();
    const gl = renderer.getContext();
    const hdr = renderer.extensions.has('EXT_color_buffer_float') || renderer.extensions.has('EXT_color_buffer_half_float');
    const type = hdr ? T.HalfFloatType : T.UnsignedByteType;
    const target = (divisor,format) => new T.WebGLRenderTarget(
      Math.ceil(width/divisor),Math.ceil(height/divisor),{type:format,depthBuffer:false});
    buffers = {
      scene: new T.WebGLRenderTarget(width,height,{
        type, samples:allowMSAA ? sampleCount(gl,hdr) : 0,
        depthBuffer:true,depthTexture:new T.DepthTexture(width,height,T.UnsignedIntType)
      }),
      air: target(airScale,T.UnsignedByteType),
      ...(bloom?{lights:target(4,type),soft:target(4,type)}:{})
    };
    buffers.scene.userDataMSAA=allowMSAA;
    for (const rt of Object.values(buffers)) {
      renderer.setRenderTarget(rt);
      if (gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE) {
        renderer.setRenderTarget(null);
        release();
        failed = true;
        return false;
      }
    }
    renderer.setRenderTarget(null);
    uniforms.hdr.value = hdr;
    uniforms.multisampled.value = buffers.scene.samples>0;
    uniforms.pixel.value.set(1/width,1/height);
    uniforms.image60.value = buffers.scene.texture;
    uniforms.depth60.value = buffers.scene.depthTexture;
    uniforms.haze60.value = buffers.air.texture;
    return true;
  }
  function pass(shader, output) {
    quad.material=shader;
    renderer.setRenderTarget(output);
    renderer.render(fullscreen,flatCamera);
  }
  function updateMotion(t,vehicle) {
    const continuous = mode==='drive' && !photo && !walking && !boarding &&
      previousTime>0 && previousTrip===tr && previousCam===cam &&
      previousEye.distanceToSquared(camera.position)<36 &&
      Math.abs(previousRotation.dot(camera.quaternion))>.995;
    uniforms.motion.value=motionScale60(state,tr.v,t-previousTime,continuous);
    uniforms.viewToPrevious.value.multiplyMatrices(lastVP,camera.matrixWorld);
    lastVP.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    previousEye.copy(camera.position);
    previousRotation.copy(camera.quaternion);
    previousCam=cam;
    previousTrip=tr;
    previousTime=mode==='drive' && !photo && !walking && !boarding ? t : 0;
    const q=car();
    uniforms.bodyHalfSize.value.set(q.w*.57,q.h*.55,q.l*.55);
    // The cab camera hides the exterior, which skips its matrix update.
    if (!vehicle.visible) vehicle.updateWorldMatrix(true,false);
    uniforms.viewToBody.value.copy(vehicle.matrixWorld).invert().multiply(camera.matrixWorld);
  }
  function render(t,vehicle) {
    const tier = perfTier42();
    if (!supported || failed || !realism51Mode || saver31 || tier>=2) {
      release();
      renderer.render(scene,camera);
      return;
    }
    const {width,height} = renderer.domElement;
    if (!width || !height || !setup(width,height,tier)) {
      renderer.render(scene,camera);
      return;
    }
    // Three.js writes linear light into an offscreen target. ACES is applied
    // only by the final screen pass. Preserve the draw counts in diagnostics.
    const autoReset = renderer.info.autoReset;
    try {
      uniforms.detailed.value=realism51Mode===2 && tier===0;
      daylight60.reflections.value=uniforms.detailed.value;
      renderer.setRenderTarget(buffers.scene);
      renderer.render(scene,camera);
      renderer.info.autoReset=false;
      daylight60.reflections.value=false;
      uniforms.invProject.value.copy(camera.projectionMatrixInverse);
      uniforms.viewToWorld.value.copy(camera.matrixWorld);
      uniforms.shadow60.value=sun.shadow.map?.texture || null;
      uniforms.useShadow.value=!!sun.shadow.map && sun.castShadow && uniforms.detailed.value;
      uniforms.lightFromView.value.multiplyMatrices(sun.shadow.matrix,camera.matrixWorld);
      updateMotion(t,vehicle);
      pass(atmosphere,buffers.air);
      const bloom=state.bloom60!==false && tier===0;
      uniforms.glow.value=bloom ? .155+.15*dusk18.value : 0;
      if (bloom) {
        pass(bright,buffers.lights);
        uniforms.bloom60.value=buffers.lights.texture;
        uniforms.axis.value.set(1/buffers.lights.width,0);
        pass(diffuse,buffers.soft);
        uniforms.bloom60.value=buffers.soft.texture;
        uniforms.axis.value.set(0,1/buffers.soft.height);
        pass(diffuse,buffers.lights);
        uniforms.bloom60.value=buffers.lights.texture;
      }
      pass(resolve,null);
    } finally {
      daylight60.reflections.value=false;
      renderer.info.autoReset=autoReset;
      renderer.setRenderTarget(null);
    }
  }
  // On GPUs with parallel compilation, link the filmic resolve while the
  // garage is idle. No extra frames or screen-size targets are allocated.
  let prepared=false;
  function prepare(){
    if(prepared||!supported||failed||!realism51Mode||saver31||state.eco||
       mode!=='menu'||document.hidden||renderer.getRenderTarget()||
       !renderer.extensions.has('KHR_parallel_shader_compile'))return;
    const previous=quad.material;
    try{
      quad.material=resolve;
      renderer.compile(fullscreen,flatCamera);
      prepared=true;
    }finally{quad.material=previous;}
  }
  renderer.domElement.addEventListener('webglcontextrestored',()=>{release();failed=false;prepared=false;});
  return {
    render,release,prepare,
    get supported(){return supported && !failed;},
    get status(){
      return buffers ? {width:buffers.scene.width, height:buffers.scene.height,
        airWidth:buffers.air.width,targets:Object.keys(buffers).length,samples:buffers.scene.samples, hdr:uniforms.hdr.value, detailed:uniforms.detailed.value,
        bloom:uniforms.glow.value, motion:uniforms.motion.value} : null;
    }
  };
})();


;
// maps61.js
// Two disjoint road networks. Absolute stop IDs stay stable for save files,
// timetables and speech. The first 30 stops belong to the regional network.
const regional61=r=>!!r?.network&&(r.map61==='open'||(!r.map61&&r.goal<first27))
const localStop61=(r,i)=>Number.isInteger(i)&&!!lots[i]&&regional61(r)===(i<first27)
const localRoad61=(r,e)=>!!e&&!e.retired61&&regional61(r)===(e.i<oldRoads27)
const mapTitle61=r=>regional61(r)?L('Open World','खुला संसार'):L('Kathmandu Valley','काठमाडौं उपत्यका')
const localCount61=r=>regional61(r)?first27:lots.length-first27
function locateTrip61(r){
 if(!r.network)return
 const target=r.contract?.order?.[r.contract.index]??r.goal
 const region=target<first27
 r.map61=region?'open':'valley'
 if(!localStop61(r,r.goal)){r.waypoint=null;r.goal=target}
 if(r.closed!=null&&!localRoad61(r,roads[r.closed]))r.closed=-1
 // Old saves could be on the former link or driving to a pin on the other map.
 // Keep all progress and place only a stranded vehicle on its destination network.
 const p=nearest28(r.x,-r.s,r.deck29||0)
 const stranded=roads.some(e=>{
  if(!e.retired61)return false
  const u=r.x-e.x,v=-r.s-e.z,s=clamp(u*e.dx+v*e.dz,0,e.l)
  return Math.hypot(u-e.dx*s,v-e.dz*s)<min(p.d,e.w+6)
 })
 if(!localRoad61(r,p.e)||stranded){
  const site=lots.filter((l,i)=>localStop61(r,i)).reduce((a,b)=>
   Math.hypot(a.x-r.x,a.z+r.s)<Math.hypot(b.x-r.x,b.z+r.s)?a:b)
  Object.assign(r,{x:site.x,s:-site.z,yaw:site.yaw27??site.a*pi/2,v:0,deck29:0})
  delete r.safe34
 }
 if(r.journey46&&!r.journey46.stops?.every(i=>localStop61(r,i)))delete r.journey46
}
const regionalTrips61=[
 ['Lakeside to Chitwan','लेकसाइडदेखि चितवन',[12,2,18,9,8]],
 ['Trishuli hill drive','त्रिशूली पहाडी यात्रा',[25,24,17,16,3]],
 ['Eastern markets','पूर्वका बजार',[15,7,27,21,29]],
 ['Forest and foothills','वन र फेदी',[22,8,9,28,10,23]]
]
function regionalStart61(via){
 if(globalThis.yatraBasic63)return mapBasic63()
 if(!Array.isArray(via)||via.length<2||!via.every(i=>Number.isInteger(i)&&i>=0&&i<first27))return
 if(state.trip){
  if(!regional61(state.trip)||!worldEligible46(state.trip))return busy32()
  return retargetWorld46(via)
 }
 if(!canDrive41())return vehicle35(modelID())
 const [origin,goal]=via,bay=lots[origin]
 const r=state.trip={network:true,map61:'open',osm28:true,free:true,owner:!!owned()?.active,loaded:false,
  x:bay.x,s:-bay.z,yaw:bay.a*pi/2,goal,visited:{[origin]:true},fuel:100,slides:[],gross:0}
 if(via.length>2)assignWorldPlan46(r,via.slice(1))
 start();notice(stopName(origin)+' → '+stopName(goal))
}
function regionalPick61(origin=-1){
 if(state.trip)return regionalNavigator61()
 const list=lots.slice(0,first27).map((l,i)=>[l,i]).filter(([,i])=>i!==origin).sort(([a],[b])=>a.en.localeCompare(b.en))
 grid(origin<0?L('Choose a starting point','सुरु छान्नुहोस्'):stopName(origin)+' →',
  '<input id="regionalSearch61" type="search" maxlength="38" placeholder="Search / खोज">'+pickerBar43('regional61'),
  [[L('Back','फर्कनुहोस्'),'return32()']])
 bindPicker43('regional61',$('regionalSearch61'),list,([l],q)=>match27(l,q),([,i])=>stopName(i),
  ([,i])=>origin<0?regionalPick61(i):regionalStart61([origin,i]))
}
function regionalRows61(){
 return regionalTrips61.map(([en,ne],i)=>[L(en,ne),'regionalStart61(regionalTrips61['+i+'][2])'])
}
function regionalNavigator61(){
 const r=state.trip
 if(!worldEligible46(r)||!regional61(r))return busy32()
 grid(L('Open World navigator','खुला संसार नक्सा'),itineraryText46(r),[
  [L('Choose new destination','नयाँ गन्तव्य छान्नुहोस्'),'pickWorld46(false)'],
  [L('Add stop to itinerary','यात्रामा बिसौनी थप्नुहोस्'),'pickWorld46(true)'],
  ...(worldPlan46(r)&&worldPlan46(r).index<worldPlan46(r).stops.length-1?[[L('Skip current itinerary stop','हालको बिसौनी छोड्नुहोस्'),'skipWorld46()']]:[]),
  ...regionalRows61(),[L('Resume drive','यात्रा जारी राख्नुहोस्'),'resumeWorld46()'],
  [L('Back','फर्कनुहोस्'),'return32()']])
}
function regionalMenu61(){
 if(globalThis.yatraBasic63)return mapBasic63()
 if(state.trip)return regional61(state.trip)?regionalNavigator61():busy32()
 grid(L('Open World','खुला संसार'),L('30 stops · Regional free drive','३० बिसौनी · स्वतन्त्र क्षेत्रीय यात्रा')+mapStrip61(),[
  [L('Start at Lakeside','लेकसाइडबाट सुरु'),'start19(1)'],
  [L('Choose start & destination','सुरु र गन्तव्य छान्नुहोस्'),'regionalPick61()'],
  ...regionalRows61(),[L('More starting points','थप सुरु स्थानहरू'),'tours19()'],
  [L('Intercity routes','अन्तरशहरी मार्गहरू'),'dispatch()'],
  [L('Back','फर्कनुहोस्'),'return32()']])
 drawStrip61(true)
}
function mapStrip61(){
 return '<canvas id="mapStrip61" width="1110" height="220" style="position:static;display:block;width:100%;height:auto;max-height:23vh;border-radius:9px;margin:8px 0 0" aria-hidden="true"></canvas>'
}
const bounds61=[]
function mapBounds61(open){
 const key=+open
 if(bounds61[key])return bounds61[key]
 let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity
 function add(x,z){left=min(x,left);right=max(x,right);top=min(z,top);bottom=max(z,bottom)}
 for(let i=open?0:base27;i<(open?base27:junctions.length);i++)if(paths8[i].length)add(...junctions[i])
 for(let i=open?0:first27;i<(open?first27:lots.length);i++)add(lots[i].x,lots[i].z)
 return bounds61[key]={left,right,top,bottom,x:(left+right)/2,z:(top+bottom)/2,w:right-left,h:bottom-top}
}
// Draw the actual road network around a recognisable segment at the current scale.
function drawStrip61(open){
 $('panel').classList.add('mapPanel61')
 const el=$('mapStrip61'),g=el.getContext('2d'),W=el.width,H=el.height
 const stops=open?[2,0,13,7]:[0,27,15,155].map(i=>first27+i)
 const anchors=stops.map(i=>lots[i]),xs=anchors.map(l=>l.x),zs=anchors.map(l=>l.z)
 const x0=min(...xs),z0=min(...zs),s=min((W-230)/(max(...xs)-x0),(H-100)/max(1,max(...zs)-z0))
 const midX=(max(...xs)+x0)/2,midZ=(max(...zs)+z0)/2,sx=open?(W-240)/(max(...xs)-x0):s
 const X=x=>W/2+(x-midX)*sx,Z=z=>H/2+(z-midZ)*s
 const sky=g.createLinearGradient(0,0,W,H)
 sky.addColorStop(0,open?'#183d35':'#123249');sky.addColorStop(1,open?'#132e32':'#172e39')
 g.fillStyle=sky;g.fillRect(0,0,W,H)
 function stroke(points,col,w){
  g.beginPath();g.strokeStyle=col;g.lineWidth=w;g.lineCap='round'
  for(const [x,z] of points)g.lineTo(X(x),Z(z))
  g.stroke()
 }
 if(open)stroke([[-1300,-224],[1300,-224]],'#226385',100*s)
 else for(const [a,b,c,d] of river28)stroke([[east28+a,b],[east28+c,d]],'#236285',3)
 const levels=[[],[],[]]
 for(const e of roads)if(!e.retired61&&open===(e.i<oldRoads27)){
  if(abs(X(e.x)-W/2)>W/2+s*e.l||abs(Z(e.z)-H/2)>H/2+s*e.l)continue
  levels[e.ring27?2:e.rank>=3||open?1:0].push(e)
 }
 levels.forEach((list,i)=>{
  g.beginPath();g.strokeStyle=['#35505b','#638485','#3da695'][i];g.lineWidth=[1.4,3,5][i]
  for(const e of list){g.moveTo(X(e.x),Z(e.z));g.lineTo(X(e.x+e.l*e.dx),Z(e.z+e.l*e.dz))}
  g.stroke()
 })
 const route=path27(...junctions[anchors[0].id],anchors.at(-1).id)
 stroke(route.seq.map(i=>junctions[i]),'#ffca64',5)
 g.font='bold 23px system-ui';g.textAlign='center';g.lineJoin='round'
 anchors.forEach((l,i)=>{
  const name=!open&&i===3?L('Bhaktapur','भक्तपुर'):stopName(stops[i])
  const [u,v]=junctions[l.id],x=X(u),z=Z(v),ty=clamp(z>H/2?z-22:z+35,29,H-13)
  g.beginPath();g.arc(x,z,8,0,2*pi);g.fillStyle=i&&i<anchors.length-1?'#97e1cc':'#ffce72';g.fill()
  g.strokeStyle='#0d252d';g.lineWidth=7;g.strokeText(name,x,ty,184)
  g.fillStyle='#fff';g.fillText(name,x,ty,184)
 })
}

;
// streetLife61.js
// Active road users in both networks. Simulate each vehicle once and choose
// a rendering level independently of signals, braking and collision detection.
const streetStats61={traffic:0,vehicles:0,walkers:0,animals:0,batches:0}
const maxCars61=68
function trafficLimit61(){
 const d=modeDensity52(state,tr,lesson)
 if(!d)return 0
 const peak=Math.round(pressure31(tr)*7*trafficFactor39())
 return Math.min(maxCars61,[0,27,47,61][d]+peak-(state.eco?6:0))
}
function nearbyTarget61(){
 const d=modeDensity52(state,tr,lesson)
 if(!d)return 0
 const busy=!regional61(tr)&&school28()&&schoolZone28(tr.x,-tr.s)&&!saver31
 return Math.min(36,(state.eco||saver31?[0,8,14,21]:[0,11,21,30])[d]+(busy?3:0)+Math.round(pressure31(tr)*5))
}
function hash61(seed){
 seed=Math.imul(seed^(seed>>>16),0x7feb352d)
 seed=Math.imul(seed^(seed>>>15),0x846ca68b)
 return ((seed^(seed>>>16))>>>0)/4294967296
}
// Place a finite pool across the selected network. Candidate spacing uses
// real lane centres, so opposing flows can share a section without overlapping.
function seedCars61(){
 const open=regional61(tr),pool=[],far=[],goal=nearbyTarget61()
 const range=open?roads.slice(0,oldRoads27):roads.slice(oldRoads27)
 let serial=0
 for(const e of range){
  if(e.retired61||e.i===tr.closed||e.deck29||e.l<43)continue
  const station=clamp((tr.x-e.x)*e.dx+(-tr.s-e.z)*e.dz,0,e.l)
  const close=Math.hypot(e.x+station*e.dx-tr.x,e.z+station*e.dz+tr.s)<250
  if(!close&&!open&&far.length>450&&hash61(e.i)>.025)continue
  for(const sign of [-1,1]){
   const offset=sign*(e.narrow?2.15:e.w>=7.5?e.w*.735:3.45)
   for(let s=21+hash61(5*e.i+sign)*min(17,e.l-42);s<e.l-20;s+=close?29:80){
    const x=e.x+s*e.dx+e.dz*offset,z=e.z+s*e.dz-e.dx*offset
    const d=Math.hypot(x-tr.x,z+tr.s)
    if(d<28||d>212&&d<280)continue
    const score=hash61(++serial+e.i*17)
    if(d<=212){
     const forward=-(x-tr.x)*sin(tr.yaw)-(z+tr.s)*cos(tr.yaw)
     pool.push({e,s,x,z,sign,score:score*85+d*.48-(forward>0?18:0)})
    }else if(far.length<450||score<.12)far.push({e,s,x,z,sign,score})
   }
  }
 }
 pool.sort((a,b)=>a.score-b.score);far.sort((a,b)=>a.score-b.score)
 const placed=[],limit=trafficLimit61()
 function take(list,n){
  for(const p of list){
   if(placed.length>=n)break
   if(placed.some(a=>{
    const d2=(a.x-p.x)**2+(a.z-p.z)**2
    return d2<(a.e===p.e&&a.sign!==p.sign?14:18*18)
   }))continue
   const a=shuttles[placed.length]
   Object.assign(a,{e:p.e,sign:p.sign,u:p.s/p.e.l,speed:4+3*hash61(p.e.i+placed.length),
    lane:0,wait:0,path:null,next:null,park10:false,junction11:null,pass:0,brake:false,
    served10:false,fuel15:null,blink:0,turn15:0,prev24:tr.clock,school28:false})
   if(a.base28!=null&&a.model24!==a.base28){a.model24=a.base28;a.spec24=variantSpecs[a.model24];a.drawn24=false}
   resetFilter45(a);position8(a);placed.push(p)
  }
 }
 take(pool,goal);take(far,shuttles.length)
 for(let i=0;i<shuttles.length;i++){
  const a=shuttles[i];a.available61=i<placed.length;a.active=a.available61&&i<limit
  if(!a.active)a.m.visible=false
 }
 tr.crowd23=0
}
const batches61=new Map(),matrix61=new T.Matrix4(),tmp61=new T.Object3D(),tint61=new T.Color()
let streetRoot61=null
function add61(name,geometry,material,matrix,tint=0xffffff){
 let group=batches61.get(name)
 if(!group){
  group=new T.InstancedMesh(geometry,material,160)
  group.name='Yatra '+name;group.count=0;group.frustumCulled=false
  group.instanceMatrix.setUsage(T.DynamicDrawUsage)
  group.receiveShadow=true;streetRoot61.add(group);batches61.set(name,group)
 }
 const i=group.count++
 group.setMatrixAt(i,matrix);group.setColorAt(i,tint61.set(tint))
}
let nextModel62=-1
function beginStreet61(){
 // Spend at most one new medium-distance prototype per frame. The closest
 // traffic gets its full geometry immediately. Movement and lamps never wait.
 nextModel62=-1
 let closest=Infinity
 for(const a of shuttles){
  if(!a.active||a.drawn24||a.bike45||cache24.has(a.model24))continue
  const d=(a.x-tr.x)**2+(a.z+tr.s)**2
  if(d<closest){nextModel62=a.model24;closest=d}
 }
 if(!streetRoot61){streetRoot61=new T.Group();streetRoot61.name='Street life';town8.add(streetRoot61)}
 for(const b of batches61.values())b.count=0
 Object.assign(streetStats61,{vehicles:0,traffic:0,batches:0,walkers:0,animals:0})
}
function flushStreet61(){
 if(!isWorld()||!streetRoot61)return
 for(const a of locals61.values())if(a.o.visible)drawLocal61(a)
 for(const b of batches61.values()){
  b.visible=!!b.count
  if(!b.visible)continue
  streetStats61.batches++
  b.instanceMatrix.needsUpdate=true;b.instanceColor.needsUpdate=true
 }
}
const shades61=[0xffffff,0xaacbd1,0xd6a375,0x9cbb92,0x7399be,0xd28578,0xded4be]
const glowMat61=new T.MeshBasicMaterial({toneMapped:false})
const shadowPlane61=new T.PlaneGeometry(1,1)
function footprint61(matrix,w,d){
 tmp61.position.set(0,.045,0);tmp61.rotation.set(-pi/2,0,0);tmp61.scale.set(w,d,1);tmp61.updateMatrix()
 add61('contact',shadowPlane61,tyreShadow18,matrix61.multiplyMatrices(matrix,tmp61.matrix))
}
function renderCar61(a,d){
 if(!a.m.visible)return
 streetStats61.traffic++
 const cut=state.eco||saver31?36:perfTier42()===2?44:state.quality===3?86:63
 const pending=d>21&&!a.bike45&&!a.drawn24&&a.model24!==nextModel62&&!cache24.has(a.model24)
 const far=(pending||d>(a.bike45?32:cut)+(a.far61?-6:6))&&a!==shuttles[0]&&!a.park10
 // Preserve the full nearby garage model and its working doors and wheels.
 // Distant cars draw a shared class body plus instanced lamps and shadows.
 if(!far){
  if(a.far61){for(const m of a.m.children)m.visible=true;a.prev24=tr.clock}
  a.far61=false;show24(a);return
 }
 a.far61=true
 for(const m of a.m.children)m.visible=false
 const k=a.k,q=a.spec24,base=specs[k]
 if(a.bike45){
  const geo=model61('two-wheel',p=>{
   const bike=a.m.children[0]
   for(const mesh of bike.children){
    if(!mesh.isMesh)continue
    const {x,y,z}=mesh.position,s=mesh.scale,r=mesh.rotation
    p(mesh.geometry,mesh.material.color,x,y,z,s.x,s.y,s.z,r.z,r.x,r.y)
   }
   for(const z of [-.73,.73]){
    p(tube61,0x242428,0,.32,z,.72,.13,.72,pi/2)
    p(tube61,0x999b9d,0,.32,z,.36,.159,.36,pi/2)
   }
  })
  a.m.updateMatrix()
  add61('two-wheel',geo,localMaterial61,a.m.matrix,shades61[(a.trafficOrder36||0)%shades61.length])
  footprint61(a.m.matrix,.93,2.44);streetStats61.vehicles++
  return
 }
 const style=k===2?(a.model24===4?9:[5,10,22].includes(a.model24)?10:8):k===1?4:0
 const body=trafficCache18[style]?.[0]||trafficCache18.find((b,i)=>b&&Math.floor(i/4)===k)[0]
 a.m.updateMatrix()
 tmp61.rotation.set(0,0,0);tmp61.position.set(0,0,0);tmp61.scale.set(q.w/base.w,q.h/base.h,q.l/base.l);tmp61.updateMatrix()
 add61('traffic '+body.geometry.id,body.geometry,trafficMat18,matrix61.multiplyMatrices(a.m.matrix,tmp61.matrix),shades61[a.model24%shades61.length])
 footprint61(a.m.matrix,q.w*1.38,q.l*1.22)
 streetStats61.vehicles++
}
function distantLamps61(a,t){
 if(!a.far61||!a.m.visible)return
 const q=a.spec24,flash=a.hitFlash39>tr.clock,blink=a.turn15||a.blink
 function lamp(x,y,z,col){
  tmp61.position.set(x,y,z);tmp61.rotation.set(0,0,0);tmp61.scale.set(.31,.17,.09);tmp61.updateMatrix()
  add61('lamp',cube,glowMat61,matrix61.multiplyMatrices(a.m.matrix,tmp61.matrix),col)
 }
 for(const side of [-1,1]){
  if(a.bike45&&side<0)continue
  if(a.brake)lamp(q.w*.38*side,q.h*.32,q.l*.5+.13,0xff3030)
  if(t%800<400&&(flash||blink===side))lamp(q.w*.38*side,q.h*.32+.2,q.l*.5+.13,0xffb628)
  if(a.flash17>tr.clock&&t%400<220||sky.material.uniforms.darkness.value>.4)lamp(q.w*.38*side,q.h*.33,-q.l*.5-.14,0xfff7dc)
 }
}

// Rigged street models. Bake small indexed primitives into one geometry per
// moving part. Arms and shins share their own batch across every outfit.
const models61=new Map()
const localMaterial61=new T.MeshLambertMaterial({vertexColors:true})
const sphere61=new T.SphereGeometry(.5,8,6),tube61=new T.CylinderGeometry(.48,.42,1,9),flare61=new T.CylinderGeometry(.38,.50,1,10)
function model61(key,fn){
 if(models61.has(key))return models61.get(key)
 const pos=[],nrm=[],rgb=[],idx=[]
 const v=new V(),m=new T.Matrix4(),n=new T.Matrix3(),c=new T.Color(),s=new V(),rot=new T.Euler()
 function part(g,col,x,y,z,w,h,d,rz=0,rx=0,ry=0){
  const start=pos.length/3,attr=g.attributes;c.set(col)
  m.makeRotationFromEuler(rot.set(rx,ry,rz)).scale(s.set(w,h,d)).setPosition(x,y,z)
  n.getNormalMatrix(m)
  for(let i=0;i<attr.position.count;i++){
   v.fromBufferAttribute(attr.position,i).applyMatrix4(m);pos.push(v.x,v.y,v.z)
   v.fromBufferAttribute(attr.normal,i).applyNormalMatrix(n);nrm.push(v.x,v.y,v.z)
   rgb.push(c.r,c.g,c.b)
  }
  for(const i of g.index.array)idx.push(start+i)
 }
 fn(part)
 const g=new T.BufferGeometry()
 for(const [a,data] of [['position',pos],['normal',nrm],['color',rgb]])g.setAttribute(a,new T.Float32BufferAttribute(data,3))
 g.setIndex(idx);g.computeBoundingSphere();models61.set(key,g)
 return g
}
const outfits61=[0xa33836,0x168080,0xc17a26,0x395882,0x742d61,0x43464d]
const trims61=[0xffc24b,0xf9a895,0x8c2820,0xbbb9af,0x70c9c4,0xe5d9bf]
const skin61=0xb77851,hair61=0x291d19,shoe61=0x302824
function clothes61(style){
 return model61('shirt'+style,p=>{
  const cloth=outfits61[style],trim=trims61[style],kurta=style%2===0
  p(tube61,cloth,0,1.073,0,.428,.53,.29)
  p(sphere61,cloth,0,1.296,0,.465,.192,.305)
  p(tube61,skin61,0,1.381,0,.133,.164,.139)
  if(kurta){
   p(flare61,cloth,0,.821,0,.465,.39,.34)
   p(flare61,trim,0,.638,0,.475,.031,.35)
   p(sphere61,trim,0,1.337,.022,.423,.141,.328)
   p(cube,trim,.042,1.113,.15,.111,.556,.034,-.49)
   p(cube,trim,-.149,1.045,-.142,.1,.72,.038,-.092)
   for(const y of [.768,.807])p(cube,0xf0bb65,-.099,y,.165,.088,.013,.022)
  }else{
   p(tube61,0x2b3541,0,.881,0,.398,.125,.31)
   p(tube61,shoe61,0,.95,0,.411,.065,.307)
   for(const x of [-1,1]){
    p(cube,trim,x*.064,1.298,.14,.056,.17,.048,-x*.54)
    p(cube,cloth,x*.168,1.231,-.073,.05,.29,.16,-x*.19)
   }
   for(const y of [.99,1.06,1.13,1.2])p(sphere61,0xddd4b5,0,y,.142,.017,.017,.017)
   if(style===3){
    p(sphere61,0x613c27,0,1.127,-.19,.38,.475,.24)
    p(cube,0x835036,0,1.034,-.294,.249,.136,.052)
    for(const side of [-1,1])p(cube,0x472821,side*.14,1.192,.121,.047,.341,.06,side*.16)
   }else{
    p(cube,0x382b25,0,1.145,.154,.046,.52,.025,-.695)
    p(cube,0x80563a,-.17,.93,.09,.137,.21,.202,-.16)
   }
  }
 })
}
function face61(style){
 return model61('face'+style,p=>{
  p(sphere61,skin61,0,.10,0,.254,.327,.267)
  p(sphere61,hair61,0,.181,-.027,.276,.204,.277)
  p(sphere61,skin61,0,.082,.126,.043,.057,.052)
  for(const side of [-1,1]){
   p(sphere61,skin61,side*.121,.094,0,.047,.084,.042)
   p(sphere61,0x211914,side*.049,.115,.118,.023,.015,.016)
   p(cube,hair61,side*.05,.144,.116,.048,.01,.014,side*.14)
  }
  p(cube,0x7a3f37,0,.034,.119,.058,.011,.014)
  if(style%2===0){
   p(sphere61,hair61,0,.121,-.145,.186,.19,.15)
   p(sphere61,0xd83724,0,.149,.133,.017,.017,.013)
   for(const s of [-1,1])p(sphere61,0xffce69,.134*s,.053,.015,.024,.04,.024)
   if(style===4)p(tube61,hair61,0,-.014,-.159,.083,.213,.081,0,.15)
  }else if(style!==3){
   const fabric=style===5?0x312d32:0x963648
   p(tube61,fabric,0,.25,0,.308,.163,.297,.11)
   if(style===1){
    for(let j=0;j<12;j++){
     const a=j*pi/6
     p(cube,j%2?0xedaf6e:0xd7d3bb,.134*sin(a),.246+.014*sin(a),.132*cos(a),.042,.05,.025,pi/4,0,a)
    }
   }
  }
 })
}
const animalPalette61=[0xae6c37,0xe0c49b,0xece3ca]
function animalBody61(kind){
 return model61('animal'+kind,p=>{
  const cow=kind===1,goat=kind===2,fur=animalPalette61[kind]
  p(sphere61,fur,0,.91,0,cow?.78:.60,cow?.83:.65,1.59)
  p(sphere61,fur,0,.926,.467,cow?.735:.58,cow?.78:.67,.75)
  
  if(cow){
   p(sphere61,fur,0,1.30,.39,.49,.272,.51)
   p(sphere61,0x88543d,-.342,1.015,-.205,.123,.42,.597)
   p(sphere61,0x915d46,.328,1.043,.232,.126,.413,.408)
   p(sphere61,0xedd7b1,0,.714,.673,.24,.53,.18)
  }else if(goat){
   for(const s of [-1,1])p(sphere61,0x7c6554,.226*s,.957,.14,.167,.477,.658)
  }else{
   p(sphere61,0xe7d3b8,0,.822,.694,.34,.593,.37)
   p(sphere61,0x794632,0,1.125,-.06,.47,.279,1.12)
  }

 })
}
function animalHead61(kind){
 return model61('muzzle'+kind,p=>{
  const fur=animalPalette61[kind],cow=kind===1,dog=kind===0
  p(sphere61,fur,0,.012,.101,cow?.511:.44,cow?.601:.47,.561)
  p(sphere61,cow?0xc19278:fur,0,-.118,.381,cow?.41:.292,cow?.269:.203,.365)
  p(sphere61,0x3a2923,0,-.093,.524,cow?.31:.22,.108,.115)
  for(const side of [-1,1]){
   p(sphere61,0x211c1b,side*.151,.063,.272,.048,.059,.061)
   p(sphere61,fur,side*.269,.14,.08,.254,.089,.167,side*(dog?1.1:-.36))
   if(!dog){
    p(tube61,0x765a3e,side*.143,.256,.04,.103,.202,.094,-side*.38,-.28)
    p(tube61,0x3c322c,side*.192,.393,-.018,.046,.177,.052,-side*.18,-.46)
   }
  }
  if(kind===2)p(flare61,0x46382e,0,-.257,.287,.124,.219,.132)
 })
}
function piece61(name,geo,root,x,y,z,rx=0,ry=0,rz=0,tint=0xffffff){
 tmp61.position.set(x,y,z);tmp61.rotation.set(rx,ry,rz,'YXZ');tmp61.scale.set(1,1,1);tmp61.updateMatrix()
 add61(name,geo,localMaterial61,matrix61.multiplyMatrices(root,tmp61.matrix),tint)
}
function drawLocal61(a){
 const {o,style,seed,animal,pace,phase,look}=a
 o.updateMatrix()
 const root=o.matrix,t=tr.clock
 if(animal){
  streetStats61.animals++
  const fur=a.tint
  piece61('body'+style,animalBody61(style),root,0,0,0,0,0,0,fur)
  const neck=model61('neck'+style,p=>{
   const cow=style===1
   p(tube61,animalPalette61[style],0,.295,0,cow?.46:.345,.85,cow?.45:.35)
   p(tube61,style===0?0x347e87:0xb73e33,0,.421,0,cow?.49:.37,.064,cow?.461:.363)
   p(sphere61,0xd19a32,0,.406,cow?.245:.186,.069,.092,.079)
  })
  const nod=.54+a.lower,reach=.56*sin(nod)
  piece61('neck'+style,neck,root,0,.957,.53,nod,look,0,fur)
  piece61('head'+style,animalHead61(style),root,reach*sin(look),.957+.56*cos(nod),.53+reach*cos(look),a.lower*.7,look,0,fur)
  const leg=model61('animal leg',p=>{
   p(tube61,0xe7dbbd,0,-.182,0,.171,.414,.169)
   p(tube61,0xcbb999,0,-.518,.008,.119,.314,.113,0,-.065)
   p(sphere61,shoe61,0,-.683,.048,.157,.137,.223)
  })
  for(const side of [-1,1])for(const end of [-1,1]){
   const stride=sin(phase+.27*end)*pace*side*end
   piece61('legs',leg,root,side*.191,.748+.036*max(0,stride),end*.493,stride*.47,0,0,fur)
  }
  const tail=model61('tail'+style,p=>{
   const length=[.51,.72,.25][style]
   p(tube61,animalPalette61[style],0,-length/2,0,.074,length,.088)
   p(sphere61,style?hair61:0xe0c18b,0,-length,0,.111,.179,.103)
  })
  piece61('tail'+style,tail,root,0,1.122,-.635,style===1?.236:1.96,0,sin(seed+t*(style?2.6:7.1))*(style?.28:.66),fur)
  footprint61(root,1.02,1.92)
  return
 }
 streetStats61.walkers++
 const bob=pace*(1-cos(phase*2))*.016,sway=.029*sin(phase)*pace
 piece61('outfit'+style,clothes61(style),root,sway,bob,0,0,-.091*pace*sin(phase),0,a.tint)
 piece61('face'+style,face61(style),root,sway,1.44+bob,0,.032*sin(t*2.1+seed),look,.045*look,a.tint)
 const thigh=model61('upper leg',p=>p(tube61,0x343643,0,-.201,0,.156,.431,.172))
 const shin=model61('lower leg',p=>{
  p(tube61,0x343643,0,-.181,0,.127,.377,.134)
  p(sphere61,shoe61,0,-.361,.048,.146,.134,.262)
  p(cube,0x645347,0,-.409,.052,.127,.026,.215)
 })
 const arm=model61('arm'+style,p=>{
  p(tube61,outfits61[style],0,-.132,0,.13,.3,.14)
  p(sphere61,outfits61[style],0,0,0,.132,.136,.146)
  p(tube61,skin61,0,-.383,.051,.095,.271,.094,0,-.39)
  p(sphere61,skin61,0,-.53,.115,.089,.13,.095)
 })
 for(let j=0;j<2;j++){
  const side=j?1:-1,swing=pace*sin(phase)*side
  const bend=pace*max(0,-side*cos(phase))*.59
  const hip=o.children[j].rotation.x,elbow=o.children[j+2].rotation.x
  piece61('thigh',thigh,root,.091*side,.82+bob,0,hip,0,0,a.tint)
  piece61('shin',shin,root,.091*side,.82+bob-.40*cos(hip),-.40*sin(hip),hip+bend,0,0,a.tint)
  piece61('arms'+style,arm,root,.216*side+sway,1.266+bob,-.034*swing,elbow,0,.08*side,a.tint)
 }
 footprint61(root,.86,.61)
}

// Rescan at cell changes or after travelling 12 m, never once per simulation
// tick. A stable road/side/segment key keeps each gait and reaction continuous.
const locals61=new Map(),freeRoots61=[]
let scan61=null
function retireLocal61(key,a){
 a.o.removeFromParent();a.o.visible=false;freeRoots61.push(a.o)
 actorReaction39.delete(a.o);pedestrianScenes40.delete(a.o);locals61.delete(key)
}
function clearLocals61(){
 for(const [k,a] of locals61)retireLocal61(k,a)
 scan61=null
 for(const group of batches61.values()){group.count=0;group.visible=false}
}
function spawnLocal61(path){
 const seed=path.seed,animal=path.animal
 const o=freeRoots61.pop()||new T.Group()
 if(!o.children.length)for(const side of [-1,1,-1,1])group16(o,.1*side,o.children.length<2?.82:1.266,0)
 o.visible=true;o.rotation.set(0,0,0);delete o.userData.reaction39
 const style=animal?seed%3:seed%6
 if(animal){
  const scale=[[.43,.42,.453],[.948,.922,1.065],[.513,.52,.579]][style]
  o.scale.set(...scale).multiplyScalar(.92+hash61(seed+15)*.14)
 }else o.scale.setScalar(.91+hash61(seed+711)*.17)
 o.name=animal?['Dog','Cattle','Goat'][style]:'Walker'
 streetRoot61.add(o)
 const a={...path,o,style,radius:animal?[.35,.77,.46][style]:.34,phase:seed%13,clock:tr.clock,first:true,
  pace:0,look:0,lower:0,retreat:0,sideStep:0,tint:(animal?[0xffefde,0xc7b3a9,0xffffff,0x907b70]:[0xffffff,0xffe9df,0xc8dcf4,0xd9af95,0xebdbbf])[(seed>>3)%(animal?4:5)]}
 locals61.set(path.key,a)
 return a
}
function validPath61(open,e,side,s,k,r){
 const x=e.x+s*e.dx+side*k*e.dz,z=e.z+s*e.dz-side*k*e.dx
 if(open){
  if(lake8(x,z)||water19(x,z)||ravine15(x,z)>.01||abs(x)<34&&abs(z)<34)return false
  if(blockers.some(b=>abs(b.x-x)<b.w+r&&abs(b.z-z)<b.d+r))return false
  const near=locate(x,z)
  if(near.e!==e&&near.d<crossingWidth47(near.e)+r)return false
  if(people19.some(a=>a.kind!=='walk'&&abs(a.x-x)<.85&&abs(a.z-z)<.85))return false
 }else{
  const c=active28.get(key28(stamp28(x),stamp28(z)))
  if(!c||inBay30(c,x,z,r)||!vergeFree29(x,z,r)||!sidewalkSafe52(c,x,z))return false
  for(const b of blocks32(x,z,r))if(abs(b.x-x)<b.w+r&&abs(b.z-z)<b.d+r)return false
 }
 return true
}
function pathsForLocals61(open,range){
 const paths=[],x=tr.x,z=-tr.s,groups=new Map()
 if(!open)for(const c of active28.values())for(const w of c.walkSpans52||[]){
  const k=w.e.i*2+(w.side>0?1:0)
  if(!groups.has(k))groups.set(k,[])
  groups.get(k).push(w)
 }
 for(const e of local28(x,z)){
  if(!localRoad61(tr,e)||e.l<30||e.bridge||e.deck29||e.i===tr.closed)continue
  const s=clamp((x-e.x)*e.dx+(z-e.z)*e.dz,0,e.l)
  if(Math.hypot(e.x+s*e.dx-x,e.z+s*e.dz-z)>range+16)continue
  const width=crossingWidth47(e),start=open?19:14,last=e.l-start
  for(const side of [-1,1]){
   const spans=groups.get(2*e.i+(side>0?1:0))||[]
   for(let at=start;at<last-3;at+=13){
    const seed=((e.i+1)*7993+Math.floor(at)*419+side*173)>>>0
    const middle=(at+min(at+12,last))*.5
    const k=side*(width+1)
    const d=Math.hypot(e.x+middle*e.dx+k*e.dz-x,e.z+middle*e.dz-k*e.dx-z)
    if(d>range+7)continue
    const paved=spans.some(v=>v.a<=middle&&v.b>=middle)
    // Leave the centre of every road, bay, underpass and bridge free.
    if(!open&&!paved&&e.rank>=2)continue
    const animal=hash61(seed+103)<(e.narrow||e.ridge?.29:.125)
    const large=animal&&seed%3===1,r=large?.86:animal?.51:.39
    const k0=width+(open?1.64:paved?.87:.98)+(large?.21:0),step=animal?.55:.32
    const length=min(last-.32,at+11.8)
    let lo=0,hi=-1,run=-1
    for(let pos=at;pos<=length;pos+=.54){
     const ok=(!paved||spans.some(v=>v.a<=pos&&v.b>=pos))&&
      validPath61(open,e,side,pos,k0,r)&&validPath61(open,e,side,pos,k0+step,r)
     if(!ok){run=-1;continue}
     if(run<0)run=pos
     if(pos-run>hi-lo){lo=run;hi=pos}
    }
    if(hi-lo<(large?3:2.05))continue
    paths.push({key:seed,seed,e,side,k0,step,lo:lo+(large?.85:.41),hi:hi-(large?.85:.41),animal,paved,d})
   }
  }
 }
 paths.sort((a,b)=>a.d-b.d)
 return paths
}
function planLocals61(){
 const open=regional61(tr),low=state.eco||saver31||state.quality===0||window.safe11
 const tier=low?2:perfTier42(),density=modeDensity52(state,tr,lesson)
 const grade=state.city28===false?0:density===0?1:density
 const settings=[tier,grade,open,tr.closed].join('/')
 const now=tr.clock,x=tr.x,z=-tr.s
 if(scan61&&scan61.settings===settings&&scan61.r===tr&&Math.hypot(x-scan61.x,z-scan61.z)<12&&
    (open||scan61.n===active28.size||now-scan61.at<.52)&&now>=scan61.at&&now-scan61.at<4)return
 scan61={settings,r:tr,x,z,n:active28.size,at:now}
 const range=[123,98,69][tier],night=phaseSchedule39(scheduleHour39(tr)).name==='Night'
 const limit=Math.round(([0,18,36,52][grade])*[1,.72,.42][tier]*(night?.52:1))
 const pets=grade?[7,5,3][tier]:0,chosen=new Map()
 let people=0,animals=0
 if(limit)for(const p of pathsForLocals61(open,range)){
  if(p.animal?animals>=pets:people>=limit)continue
  if(p.animal)animals++;else people++
  chosen.set(p.key,p)
 }
 for(const [key,a] of locals61){
  if(chosen.has(key))continue
  if(pedestrianProtected40(a.o,tr)&&Math.hypot(x-a.o.position.x,z-a.o.position.z)<40)continue
  retireLocal61(key,a)
 }
 for(const [key,p] of chosen)if(!locals61.has(key))spawnLocal61(p)
}
function walkLocal61(a){
 const {o,animal,style,lo,hi,seed,e,side}=a
 const clock=tr.clock,dt=clamp(clock-a.clock,0,.12),dog=animal&&style===0
 a.clock=clock
 if(!a.first&&dt===0)return
 const pace=animal?[1.18,.62,.78][style]:.94+.52*hash61(seed+137)
 const duration=(hi-lo)/pace,pause=animal?2.5+hash61(seed)*4:.66+hash61(seed)*1.61
 const cycle=duration+pause
 a.time??=hash61(seed+2)*cycle*2
 if(!a.first&&!pedestrianProtected40(o,tr)){
  const x=o.position.x,z=o.position.z
  const dist=Math.hypot(x-tr.x,z+tr.s)
  if(dist<25&&Math.abs(rideY28(tr.x,-tr.s,tr.yaw)-o.position.y)<1.45&&
    (dist<6+min(15,abs(tr.v)*.9)||tr.horn26>clock))a.retreat=clock+(animal?2.25:.85)
  if(animal&&dist<68&&shuttles.some(b=>b.active&&b.speed>3&&
    abs(b.x-x)<10&&abs(b.z-z)<10&&abs(b.m.position.y-o.position.y)<1.25))a.retreat=clock+1.45
  if(clock>=a.retreat)a.time+=dt
 }
 const alert=clock<a.retreat,phase=a.time%cycle,sign=Math.floor(a.time/cycle)%2?-1:1
 const u=min(phase/duration,1),turn=clamp((phase-duration)/pause,0,1)
 const pos=lo+(hi-lo)*(sign>0?u:1-u)
 const ease=turn*turn*(3-2*turn)
 const yaw=e.angle+(sign<0?pi:0)+ease*pi
 const desired=phase<duration&&!alert?1:0
 a.pace+=clamp(desired-a.pace,-dt*5,dt*5)
 a.lower+=clamp((!alert&&!desired?(dog?1.79:1.70):.12)-a.lower,-dt*.82,dt*.82)
 a.look=alert?-.56*side*sign:.18*sin(clock*1.23+seed)+.065*sin(clock*3.13+seed)
 a.sideStep+=clamp((alert?a.step:0)-a.sideStep,-dt*.63,dt*(dog?1.35:.96))
 a.phase+=dt*a.pace*pace*(dog?9.3:animal?5.7:5.25)
 const k=side*(a.k0+a.sideStep)
 const x=e.x+pos*e.dx+k*e.dz,z=e.z+pos*e.dz-k*e.dx
 let lift=a.paved?.215:.025
 if(e.rank==null&&abs(x)<14&&z>300&&z<410)lift=.18
 o.position.set(x,ground8(x,z)+lift,z);o.rotation.y=yaw
 for(let i=0;i<4;i++)o.children[i].rotation.x=(i%2?1:-1)*sin(a.phase)*a.pace*(i<2?.439:-.34)+(i>=2?-.08:0)
 a.first=false
}
function walkStreets61(){
 planLocals61()
 for(const a of locals61.values())walkLocal61(a)
}

;
// basic63.js
// The simplified game is deliberately isolated in slot 71; career and previous
// sandbox data remain readable by earlier versions, and are not modified.
function initBasic63(){
 if(!state.basic63){
  const old=valid10(localStorage[slotKey(Number(localStorage.yatraPrevious63)||0)]);
  if(old) for(const key of ['ne','audio','voice','voiceLang36','voiceChoice40','loud20','recordedSound46','engineLevel46','quality','visual33','realism51','adapt','eco','fps','density','gyro','wheel','gears','auto','weather','time','station13','radio13'])if(Object.hasOwn(old,key))state[key]=old[key];
  state.basic63=true;state.trip=null;
 }
 if(state.trip&&(!state.trip.network||state.trip.goal<first27||state.trip.contract||state.trip.scale31!==1))state.trip=null;
 state.free=true;state.region=0;state.cross=state.long=state.express=state.special=false;
 state.owned=catalogue.map((q,i)=>state.owned[i]||{active:true,used:false,due:0,meters:0,jobs:0,paint:0});
 while(state.wraps.length<catalogue.length)state.wraps.push({});
 for(let i=24;i<catalogue.length;i++)state.wraps[i].rgb17??=variantSpecs[i].c;
 if(state.trip){state.trip.owner=false;state.trip.fines=0;state.trip.free=true;}
}
function homeBasic63(){
 const active=!!state.trip;
 $('menu').querySelector('small').textContent='NEPAL · 4.11.0 · 1:1';
 $('job').innerHTML='<small>KATHMANDU VALLEY · FREE DRIVE</small><h2>'+modelName(modelID())+'</h2><p>'+L('All vehicles available · No fines','सबै सवारी · जरिवाना छैन')+'</p><p>'+Math.round(car().top*3.6)+' km/h · '+(modelID()>=24?'Sport handling':'Standard handling')+'</p>';
 // Keep existing element for legacy refresh logic, hide all career entries.
 const route=document.createElement('button');route.id='route';route.hidden=true;$('job').append(route);
 for(const id of ['dispatch','career','wallet','hub10','roadbook34','quick33','showroom9','school','transfer33','open8','rides21','contracts9'])show(id,false);
 show('shop',true);show('find33',!active);show('endShift45',active);
 $('shop').textContent=L('Vehicles','सवारी');$('shop').onclick=garageBasic63;
 $('find33').textContent=L('Choose route','मार्ग छान्नुहोस्');$('find33').onclick=mapBasic63;
 $('go').textContent=active?L('Resume drive','यात्रा जारी'):L('Drive Kathmandu','काठमाडौं चलाउनुहोस्');
 $('go').onclick=active?start:()=>go27(27,155);
 $('endShift45').textContent=L('End drive','यात्रा समाप्त');$('endShift45').onclick=endBasic63;
}
function mapBasic63(){
 if(state.trip)return menuBasic63();
 grid(L('Kathmandu Valley','काठमाडौं उपत्यका'),L('Full length · 1:1 · 620 destinations','पूरा · १:१ · ६२० गन्तव्य'),[
 [L('Ratna Park → Bhaktapur','रत्नपार्क → भक्तपुर'),'go27(27,155)'],
 [L('Choose start & destination','सुरु र गन्तव्य छान्नुहोस्'),'pick27()'],
 [L('Ring Road · 28 km','चक्रपथ · २८ किमि'),'go27(0,1,true)'],
 [L('Back','फर्कनुहोस्'),'closePanel()']]);
}
function garageBasic63(){
 if(state.trip){endBasic63();return}
 grid(L('Choose vehicle','सवारी छान्नुहोस्'),L('All vehicles unlocked','सबै सवारी खुला'),[
 ...[24,25,26,...Array.from({length:24},(_,i)=>i)].map(i=>[modelName(i)+(modelID()===i?' ✓':''),'choose9('+i+');closePanel()']),
 [L('Back','फर्कनुहोस्'),'closePanel()']]);
}
function menuBasic63(){
 grid('Yatra',L('Kathmandu Valley · Free drive','काठमाडौं उपत्यका · स्वतन्त्र यात्रा'),mode==='pause'?[
 [L('Resume','जारी'),'resume()'],[L('Recover vehicle','सवारी फर्काउनुहोस्'),'recover()'],
 [L('Settings','सेटिङ'),'settingsBasic63()'],[L('Return to garage','ग्यारेज'),'menu()'],[L('End drive','यात्रा समाप्त'),'endBasic63()']
 ]:[[L('Drive','चलाउनुहोस्'),'start()'],[L('Vehicles','सवारी'),'garageBasic63()'],[L('Settings','सेटिङ'),'settingsBasic63()'],[L('Close','बन्द'),'closePanel()']]);
}
function endBasic63(){
 if(!state.trip)return menu();
 panel(L('End drive?','यात्रा समाप्त?'),L('Return to garage and choose another vehicle.','ग्यारेजमा अर्को सवारी छान्नुहोस्।'),[[L('Keep driving','जारी'),'closePanel()'],[L('End drive','यात्रा समाप्त'),'state.trip=null;menu()']]);
}
function settingsBasic63(){
 remember32(settingsBasic63);grid(L('Settings','सेटिङ'),'',[
 [L('Steering & tilt','स्टेयरिङ र टिल्ट'),'tiltMenu34()'],
 [L('Display & performance','दृश्य र गति'),'display33()'],
 [L('Sound & weather','ध्वनि र मौसम'),'conditions34()'],
 [L('Voice packs','आवाज प्याक'),'voiceMenu20(false)'],
 [L('Engine volume','इन्जिन'),'audioSettings46()'],
 [L('Language · नेपाली / English','भाषा · नेपाली / English'),'state.ne=!state.ne;save();if(mode==="menu")refresh();settingsBasic63()'],
 [L('Back','फर्कनुहोस्'),mode==='pause'?'menuBasic63()':'closePanel()']]);
}

;
// game.js
'use strict';
const $=id=>document.getElementById(id),show=(id,yes)=>$(id).hidden=!yes
const profile=Number(localStorage.driverSlot||0)
let state={tuner22:1,tuner21:1,wheel11:1,alpha11:1,view11:1,trim11:0,art11:0,roof11:0,lift11:1,pipe11:0,eco:0,serviceLog:[],badge10:0,kit10:0,clean10:0,pass10:0,variant:0,sense:1,center:1,density:2,simple:0,incidents:1,haptic:1,vibration:1,region:0,free:false,special:false,firm:"",xp:0,rep:75,mirror:0,gyro:0,hill:1,adapt:1,cross:false,seats:[0,0,0],layout:{},wraps:[{},{},{}],fov:57,horn:0,voice:true,voice20:0,voiceLang36:"ne",voiceChoice40:{},loud20:85,chat20:true,gps20:true,staff20:true,fps:2,monitor:0,quality:2,gears:0,owned:[null,null,null],log:[],time:3,express:false,weather:0,manual:0,auto:0,wheel:0,long:false,cash:0,k:0,ne:false,audio:true,trip:null,done:0},mode='menu',tr,cam=0,keys={},warning=0,lastSave=0
setupBack32()
read10();if(globalThis.yatraBasic63)initBasic63();initCareer35(!!localStorage[slotKey(profile)]||rescued10);loadScale30();init19();if(state.trip?.osm28&&!state.trip.layers29)state.trip.prior29=true;if(state.trip?.network&&!state.trip.osm28)state.trip.legacy27=true;if(window.safe11){state.eco=1;state.adapt=0;state.quality=0;state.density=min(state.density,1)}
while(state.wraps.length<catalogue.length)state.wraps.push({})
while(state.owned.length<catalogue.length)state.owned.push(null)
const L=(a,b)=>state.ne?b:a,car=()=>variantSpecs[modelID()],target=()=>lesson?lessons[stepNo][0]:nextStop()
function save(){if(lesson)return;if(globalThis.yatraBasic63&&state.trip){state.trip.fines=0;state.trip.owner=false;}if(typeof sandboxFunds48==="function")sandboxFunds48();try{if(typeof capturePanels50==="function")capturePanels50(state.trip);persistSchedule39();write10()}catch(e){notice(L('Storage unavailable','भण्डारण उपलब्ध छैन'))}}
function refresh(){
 document.documentElement.lang=state.ne?'ne':'en';$('speedUnit').textContent=L('km/h','किमि/घ')
 $('menu').querySelector('small').textContent=L('NEPAL   /   4.11.0   •   NEPAL TRANSIT','नेपाल   /   ४.११.०   •   हिमालय')
 $('photoTools').title=L('Drag to orbit • Tap the eye to hide controls','घुमाउन तान्नुहोस् • नियन्त्रण लुकाउन आँखा थिच्नुहोस्')
 setWorld();$('dispatch').textContent=L('Routes','मार्ग');const k=state.k,q=car()
 $('job').innerHTML='<small>'+(independent()?L('OWNER CONTRACT','स्वतन्त्र चालक'):L('EMPLOYER SHIFT','चालकको काम'))+' &nbsp; / &nbsp; '+(k+1)+' </small><h2>'+L(['River microbus','Deluxe coach','Cargo truck'][k],['माइक्रोबस','डिलक्स बस','मालवाहक ट्रक'][k])+'</h2><p>'+L(['12 passengers','34 passengers','4 t of rice'][k],['१२ यात्रु','३४ यात्रु','४ टन चामल'][k])+' &nbsp;•&nbsp; '+endpoint()+' m &nbsp;•&nbsp; NPR '+amt(offer())+'</p><p>'+(independent()?L('Before costs • Tap Career for details','खर्च कट्नु अघि • करियर हेर्नुहोस्'):L('Employer covers fuel','इन्धन खर्च रोजगारदाताले तिर्छ'))+'</p>'
 $('job').innerHTML+='<button id="route" onclick="toggleRoute()" '+(state.trip?'disabled':'')+'>'+(state.region?corridorName(state.region)+' · '+endpoint()/1000+L(' km',' किमि'):state.cross?L('Pokhara • 30 km','पोखरा • ३० किमि'):state.express?L('Highland • 15 km','पहाडी यात्रा • १५ किमि'):state.long?L('Valley run • 6 km','उपत्यका • ६ किमि'):L('Local shift','स्थानीय यात्रा'))+(state.trip?'':' ⇄')+'</button>'
 if(state.free||state.special)$('job').querySelector('p').textContent=state.free?L('Free roam · No contract','स्वतन्त्र यात्रा · सम्झौता छैन'):L('Daily express · + NPR 5,000','आजको विशेष · थप रु ५,०००');$('open8').textContent=L('Explore connected map','खुला नक्सा घुम्नुहोस्')
 if(state.trip?.network){$('job').querySelector('p').textContent=mapTitle61(state.trip)+' · '+stopName(state.trip.goal);$('job').querySelector('p:nth-of-type(2)').textContent=L('Free drive','स्वतन्त्र यात्रा');$('route').hidden=true}
 show('open8',!state.trip?.network)
 $('settings').textContent=L('Setup','सेटिङ')
 $('career').textContent=L('Career','करियर');applyPaint();if(modelID()<3)wrapPreview();initUpgrade();$('wallet').textContent=money(state.cash);$('go').textContent=(state.trip?L('Continue shift','जारी राख्नुहोस्'):L('Start driving','चलाउनुहोस्'))+'   →'
 $('page').textContent='0'+(k+1)+'   /   03';$('sound').textContent='♪ '+(state.audio?L('ON','चालु'):L('OFF','बन्द'))
 $('lang').textContent=L('नेपाली','English');$('startFlash').textContent=L('IGNITION •••','इन्जिन सुरु •••');$('help').textContent=L('Controls','नियन्त्रण');$('gas').textContent=L('GAS','ग्यास');$('brake').textContent=L('BRAKE','ब्रेक');$('cam').textContent=L('VIEW','दृश्य')
 fleet.forEach((m,i)=>m.visible=i===k);garage9();dress10();trim11();applyCustom38();
 if(!state.trip&&!state.free&&!routeOK24(modelID(),state.region||0)){
 $('route').textContent=role24[modelID()]+'  ›';$('route').onclick=dispatch24
 $('go').textContent=taxi22(modelID())?'Ride requests':reserved24(modelID())?'Special work':'Choose service'
 }
 routeButton32();$('hub10').textContent=L('My Yatra','मेरो यात्रा');home33();home35();if(typeof sandboxHome48==="function")sandboxHome48();if(globalThis.yatraBasic63)homeBasic63()
}
function toggleLang(){state.ne=!state.ne;refresh();save()}
function choose(n){if(state.trip)return endShiftPrompt45()
 choose9((modelID()+n+catalogue.length)%catalogue.length)}
function endShiftPrompt45(){
 if(globalThis.yatraBasic63)return endBasic63()
 if(!state.trip||!['menu','pause'].includes(mode))return
 panel(L('End current shift?','हालको यात्रा समाप्त गर्ने?'),
 state.trip.free?L('Your current free drive will end. Saved driver progress is kept.','हालको स्वतन्त्र यात्रा समाप्त हुनेछ। सुरक्षित चालक प्रगति यथावत् रहन्छ।'):L('Unfinished work will not be paid. Completed earnings and vehicle ownership are kept. Issued checkpoint fines and tolls still apply.','अधुरो कामको भुक्तानी हुँदैन। पहिलेको आम्दानी र सवारी स्वामित्व यथावत् रहन्छ। जाँच चौकीको जरिवाना र टोल भने तिर्नुपर्छ।'),
 [[L('Keep shift','यात्रा जारी राख्नुहोस्'),mode==='pause'?'main35()':'closePanel()'],[L('End shift','यात्रा समाप्त गर्नुहोस्'),'abandon()']])
}
function abandon(){
 if(!state.trip||!['menu','pause'].includes(mode))return
 persistSchedule39();if(typeof closeTolls49==="function")closeTolls49(state,state.trip);checkpointClose45(state,state.trip);if(typeof capturePanels50==="function")capturePanels50(state.trip);state.trip=null;state.special=false;expireRental41(state);menu()
}
function menu(){cinema60.release();garageDay18.value=1;dusk18.value=0;if(typeof renderToll49==='function')renderToll49(null);remote22=false;showroom9(false);exit8();photoEnd();precision=false;endPractice();restoreDriving();camera.fov=57;camera.updateProjectionMatrix();boarding=0;mode='menu';syncRadio13();keys={};mute();closePanel();for(let id of ['shade','menu','opts','pager','extras'])show(id,true);show('hud',false);show('dash32',false);cab.visible=false;zone.visible=false;refresh();save()}
function panel(title,desc,options){$('panel').scrollTop=0;$('panel').className='';$('panel').innerHTML='<small>YATRA / यात्रा</small><h2>'+title+'</h2><p>'+desc+'</p>'+options.map(([txt,cmd],i)=>'<button class="'+(!i?'gold':'')+'" onclick="'+attr32(cmd)+'">'+txt+'</button>').join('');show('dialog',true);local11()}
function closePanel(){nav32.length=0;if(preview20)quiet20();$('panel').className='';show('dialog',false)}
function guide(){if(globalThis.yatraBasic63)return panel('Driving controls','Hold GAS to accelerate; BRAKE to stop. Steer using arrows or tilt. Use CAM to change views and Menu to pause. Stay on the left.',[['Got it','closePanel()']]);panel(L('Your first shift','पहिलो यात्रा'),L('Hold CLUTCH (Shift) to change gears with −/+ (Q/E). Tap the route to switch jobs. Hold GAS to move. In Auto mode tap once, brake to cancel. Drag the wheel sideways. Use ◀ ▶ to steer and BRAKE to stop. Stay on the left. Stop inside the yellow bay and tap the pickup button. Follow the map to the second bay. Shift into reverse only when stopped.','ग्यास थिचेर अगाडि बढ्नुहोस्। ◀ ▶ ले मोड्नुहोस्। बायाँ लेनमा चलाउनुहोस्। पहेँलो घेरामा ब्रेक लगाएर रोक्नुहोस् र यात्रु वा सामान चढाउनुहोस्। नक्सा हेरेर अर्को बिसौनीमा जानुहोस्।')+'<br><br>W A S D / ↑ ← ↓ → &nbsp; • &nbsp; R &nbsp; • &nbsp; C &nbsp; • &nbsp; Enter',[[L('Got it','बुझेँ'),'closePanel()']])}
let ctx,osc,gain
function initSound(){try{if(!ctx){ctx=new AudioContext();osc=ctx.createOscillator();osc.type='triangle';gain=ctx.createGain();gain.gain.value=0;osc.connect(gain);gain.connect(ctx.destination);osc.start();engineLayers()}ctx.resume()}catch(e){}}
function sound(){state.audio=!state.audio;refresh();save();if(state.audio)initSound();else {quiet20();mute()}}
function mute(){if(gain)gain.gain.value=0;silence32();if(typeof audioSilence46==='function')audioSilence46()}
function start(){
 if(globalThis.yatraBasic63&&!lesson&&!state.trip)return go27(27,155)
 if(!lesson&&!canDrive41()&&!state.trip)return vehicle35(modelID())
 if(!lesson&&!state.trip&&!state.free&&!routeOK24(modelID(),state.region||0))return reserved24(modelID())?work24():dispatch24()
 showroom9(false);
 setWorld();
 initSound();closePanel();for(let id of ['shade','menu','opts','pager','extras'])show(id,false);show('hud',true)
 const freshRoad39=!state.trip;cruise=false;inputMode();tr=state.trip||{...quoteTrip(),s:0,x:X(0)-2.5,yaw:ang(0),loaded:false,fuel:100};upgrade28(tr);if(tr.network){locateTrip61(tr);tr.compact30=short30;tr.scale31=mapScale31;migrate29(tr);select29(tr,!tr.layers29);tr.layers29=true}beginContract(tr);if(!globalThis.yatraBasic63&&rentalFor41(state,modelID())&&!lesson)tr.rental41=true;tr.gear??=1;tr.wheelDist??=0;tr.bounce??=0;tr.bounceSpeed??=0;tr.damage??=0;tr.clock??=0;tr.cool=0;signal='';beams=0;boarding=0;state.trip=tr;startSchedule39(tr);initRoadEvents39(tr,freshRoad39);traffic.forEach((a,i)=>Object.assign(a,{s:tr.s+115+i*184,speed:9,offset:2.45,speedLimit:11+i%4,rain:0}));tr.v=0;tr.rev=false;tr.steer=0;mode='drive';zone.visible=true;keys={};cam=0;warning=0;initSystems();prepareDriver();graphics62.drive();if(isWorld())enter8();start9();start11();startTalk20();syncRadio13();resumeRadio13();save();updateHUD()
}
function pause(){if(mode!=='drive')return;if(walking)leaveCab(true);restoreDriving();mode='pause';syncRadio13();keys={};release9('gas');release9('brake');padGas=padBrake=false;padTurn=look=0;cruise=false;turn=0;document.querySelectorAll('.on').forEach(b=>b.classList.remove('on'));save();mute()
 main35()}

function resume(){closeAtlas8();photoEnd();show('atlas',false);initSound();mode='drive';resumeRadio13();closePanel()}
function recover(){upright10();if(isWorld())return recover8();tr.s=min(tr.s,target());if(tr.fuel<=0){tr.fuel=10;tr.replenished+=10;}boarding=0;tr.x=X(tr.s)-2.5;tr.v=tr.steer=0;tr.yaw=ang(tr.s);tr.rev=false;resume();save()}
function view(){camera19()}
function reverse(){cruise=false;if(mode!=='drive')return;if(abs(tr.v)<.45){tr.rev=!tr.rev;tr.gear=1;tr.v=0}else notice(L('Stop before shifting','पहिले रोक्नुहोस्'))}
function notice(msg){warning=2;$('notice').textContent=msg}
function parked(){if(precision)return precisionStop();return !tr.free&& abs(tr.s-target())<8-car().l*.5&&abs(tr.x-X(tr.s)+2.5)<1.05&&abs(tr.yaw-ang(tr.s))<.33&&abs(tr.v)<.32}
function interact(){
 if(mode!=='drive'||!parked()||tr.free)return
 tickets()
 tr.v=0;tr.rev=false;cruise=false
 if(!tr.loaded){if(!freight9())talk20('door26',4);tr.loaded=true;notice(L('Loaded • Follow the route','अब गन्तव्यतर्फ जानुहोस्'));save();return}
 if(target()<endpoint()){talk20('fare26',4);tr.stage=(tr.stage||0)+1;notice(L('Passengers exchanged • Next stop ahead','यात्रु फेरिए • अर्को बिसौनी अगाडि'));save();updateHUD();return}
 finishContract()
}
for(let id of ['gas','brake','left','right','clutch']){
 let b=$(id);b.onpointerdown=e=>{if(e.cancelable)e.preventDefault();b.setPointerCapture(e.pointerId);pressure9(id,e);autoPress(id);keys[id]=true;b.classList.add('on')}
 b.onpointermove=e=>{if(b.hasPointerCapture(e.pointerId))pressure9(id,e)}
 b.onlostpointercapture=b.onpointercancel=b.onpointerup=()=>{release9(id);keys[id]=false;b.classList.remove('on')}
}
const mapping={ArrowUp:'gas',ArrowDown:'brake',ArrowLeft:'left',ArrowRight:'right',Shift:'clutch',w:'gas',s:'brake',a:'left',d:'right'}
onkeydown=e=>{if(e.target.matches?.('input,textarea,select'))return;if(mode!=='drive')return;e.preventDefault();if(mapping[e.key]){if(!e.repeat)autoPress(mapping[e.key]);keys[mapping[e.key]]=true}
 if(!e.repeat)({r:reverse,c:view,q:()=>shiftGear(-1),e:()=>shiftGear(1),Q:()=>shiftGear(-1),E:()=>shiftGear(1),Enter:board,h:honk,l:lamps,m:fullMap,x:leaveCab,i:ignition,Escape:pause,' ':pause})[e.key]?.()}
onkeyup=e=>keys[mapping[e.key]]=false
onblur=()=>{clearControls34();pause()};document.onvisibilitychange=()=>{if(document.hidden){clearControls34();pause()}}
let map=$('map').getContext('2d')
function updateHUD(){
 gauge33(tr)
 $('gas').classList.toggle('on',cruise||!!keys.gas)
 $('dial').style.transform='rotate('+(-tr.steer*106)+'deg)'
 $('condition').textContent=L('Damage ','क्षति ')+tr.damage+'%'
 if(tr.owner&&!globalThis.yatraBasic63){let costs=expenses(tr);$('condition').textContent+=' • '+money(costs.fuel+costs.repair)}
 incidentHud38(tr)
 $('horn').textContent=L('Horn','हर्न');$('lamp').textContent=L('Lights','बत्ती')
 $('turnL').classList.toggle('active',signal==='L'||!!tr.hazard42);$('turnR').classList.toggle('active',signal==='R'||!!tr.hazard42)
 $('service').textContent=L('Refuel + repair','इन्धन र मर्मत');show('service',atPump()&&abs(tr.v)<.31)
 $('speed').textContent=Math.round(abs(tr.v)*3.6);$('gear').textContent=driveGear();$('rev').textContent=tr.rev?(state.gears?'M1':'D'):'R'
 $('fuel').textContent=L('Fuel ','इन्धन ')+tr.fuel.toFixed(1)+'%'
 if(isWorld()){hud8();tripHud9();hud28();status11();hud15();taxiHud21();hud22();serviceHud31();serviceHud45();scheduleHUD39(tr);lifeHud46(tr);checkpointHUD45(tr);if(typeof careerHUD48==="function")careerHUD48(tr);if(typeof driveHUD48==="function")driveHUD48(tr);if(typeof tollHUD49==="function")tollHUD49(tr);return}
 let gap=target()-tr.s,near=abs(gap)<8
 $('dest').innerHTML='<b>'+L(tr.loaded?'Drop-off':'Pickup',tr.loaded?'गन्तव्य':'सुरु')+' • '+Math.round(abs(gap))+' m</b><br>'+(gap< -3?L('Reverse','पछाडि'):near?L('Stop in yellow bay','पहेँलो घेरामा रोक्नुहोस्'):L('Keep left','बायाँ रहनुहोस्'))
 if(tr.loaded&&target()<endpoint()&&!near)$('dest').innerHTML='<b>'+L('Bus stop','बिसौनी')+' '+((tr.stage||0)+1)+'/'+(remainingStops().length-1)+'</b><br>'+Math.round(abs(gap))+' m'
 let dx=tr.x-X(tr.s)+2.5
 if(near&&abs(dx)>=1.05)$('dest').innerHTML=dx>0?L('◀ Move left','◀ बायाँ'):L('Move right ▶','दायाँ ▶')
 else if(!parked()&&gap*tr.v>0&&abs(gap)<brakingDistance()+abs(tr.v)*.55+1)$('dest').innerHTML='<b style="color:#ffb43d">'+L('BRAKE','ब्रेक')+' • '+Math.round(abs(gap))+' m</b>'
 let distance=stations.find(n=>n>tr.s-9&&n<tr.s+100&&n<target())
 if(distance&&abs(gap)>25)$('dest').innerHTML='<b>'+L('Fuel • ','इन्धन • ')+max(0,Math.round(distance-tr.s))+' m</b><br>'+L('Optional stop','ऐच्छिक')
 if(boarding)$('dest').innerHTML=state.k===2?L('Handling cargo…','सामान सेवा…'):L('Passenger service…','यात्रु सेवा…')
 show('action',parked()&&!boarding&&!tr.dump26);$('action').textContent=tr.loaded&&target()<endpoint()?L('Serve stop','यात्रु चढाउनुहोस्'):tr.loaded?L('Finish shift','यात्रा सक्नुहोस्'):state.k===2?L('Load cargo','सामान राख्नुहोस्'):L('Board passengers','यात्रु चढाउनुहोस्')
 show('notice',warning>0)
 roadHud();newHUD();status11();serviceHud31();serviceHud45();scheduleHUD39(tr);lifeHud46(tr);checkpointHUD45(tr);if(typeof careerHUD48==="function")careerHUD48(tr);if(typeof driveHUD48==="function")driveHUD48(tr);if(typeof tollHUD49==="function")tollHUD49(tr);if(!isWorld()&&!freight9()&&!tr.free&&tr.loaded)$('condition').innerHTML+=' · '+passengers24(tr)+'/'+car().load;map.clearRect(0,0,120,120);map.lineCap='round';map.beginPath()
 let mx=n=>60+clamp((X(tr.s+n)-2.5-tr.x)*1.22,-54,54)
 for(let j=-15;j<100;j+=2)map.lineTo(mx(j),98-j)
 for(let [w,c] of [[17,'#56717a'],[6,'#7ac6b5']]){map.lineWidth=w;map.strokeStyle=c;map.stroke()}
 if(abs(gap)<98){map.fillStyle='#ffb742';map.fillRect(mx(gap)-7,92-gap,14,12)}
 map.fillStyle='white';map.beginPath();map.moveTo(60,84);map.lineTo(50,106);map.lineTo(70,106);map.fill()
}
function tick(dt){
 if(recoverInvalid34(tr))return
 incidentTick38(dt);checkpointTick45(tr,dt);lifeTick46(tr,dt);if(typeof cabinTick48==="function")cabinTick48(tr,dt)
 if(roadsideTick31(dt))return;shiftTick32(dt)
 if(tr.rinse17>0){tr.rinse17=max(0,tr.rinse17-dt);tr.v=0;if(!tr.rinse17)notice("Wash complete");return}
 warning-=dt;if(service26(dt))return;if(tr.pump11>0){tr.pump11=max(0,tr.pump11-dt);if(!tr.pump11)service();return}if(tr.over10){tr.tip10+=dt*4*(Math.sign(tr.tip10)*1.51-tr.tip10);return}if(tr.handling>0){tr.handling-=dt;if(tr.handling<=0)complete9();return}
 if(walking){walkTick(dt);if(typeof audioFrame46==='function')audioFrame46(0,false);return}driverTick(dt);if((tr.door||tr.right11||tr.rear11||tr.baggage32)&&!boarding){tr.v=0;return}
 if(boarding){boarding=max(0,boarding-dt);if(!boarding)interact();return}
 tr.cool=max(0,tr.cool-dt);tr.clock+=dt;stepWeather45(tr,dt);sim22(dt);simulate11(dt);systems(dt);simulate17(dt);let prevS=tr.s
 
 const q=car(),r=tr,prev37={x:r.x,z:-r.s},spd=abs(r.v),th=(keys.gas||padGas||cruise)&&!keys.brake&&!padBrake&&!r.hand&&r.fuel>0&&engineReady()&&r.engine&&!r.failed&&!(heavy17()&&r.air<36&&spd<.15)
 if(keys.brake||padBrake||r.rev)cruise=false
 let input=turn||padTurn||(state.gyro&&performance.now()-lastTilt34<650?tiltInput:0)||(keys.left?1:0)-(keys.right?1:0)
 if(typeof steerWind48==="function")input=steerWind48(r,input,spd);chassis13(r,dt,spd);if(typeof clutchBite50==="function")clutchBite50(r,dt,spd);if(typeof freightMassBias50==="function")freightMassBias50(r,dt);steering13(r,input,spd,dt)
 // Short first gear gives heavy vehicles extra wheel torque below 22 km/h.
 let crawler=!isWorld()&&roadKind===4&&(!state.gears||r.gear===1)?1+1.55*max(0,1-spd/6):1
 let accel=th?engineFactor42(state,modelID(),r)*tyreFactor42(state,modelID(),r)*(cruise?1:padGas?padLevel9[0]:pedals9.gas)*q.acc*(r.lock11&&spd<6&&r.loose11?1.29:1)*torque()*crawler*grip(r.s)*(1+.18*mod(0))*(r.temp>105?.8:1)*(mass13[modelID()][0]/r.mass13)**.43*r.grip13*r.bite13*(1-.004*r.gearWear13)*(1-.004*r.damage)*max(0,1-spd/(r.rev?reverse17():q.top)):0
 let grade=isWorld()?grade8():roadGrade(r.s)
 if(typeof driveMultiplier52==="function")accel*=driveMultiplier52(state,r,lesson);
 if(typeof driveTick48==="function")accel=driveTick48(r,q,grade,spd,th,accel,dt)
 hillClutch34(r,grade,spd,th,accel,dt)
 const resist19=descent19(r,grade,th,spd,dt)
 const brake=keys.brake||padBrake?serviceBrake43(r,spd,padBrake?padLevel9[1]:pedals9.brake):0
 const coast=keys.brake||padBrake?0:th?.08:(typeof driveCoast48==="function"?driveCoast48(r,coast13(r,spd),spd):coast13(r,spd))
 const tireForce=tyre33(r,q,spd,pull26(r,r.engine?accel:0,spd,th&&r.engine),brake,coast,dt)
 let u=clamp(spd+dt*(tireForce-resist19-grade*(7+1.5*load26(r))*(r.rev?-1:1)),0,r.rev?reverse17():q.top)
 u=movement(u,dt,th);if(state.hill&&r.hold>0&&grade>.025&&spd<.15&&accel<grade*7)u=0;if(!isWorld()&&!precision&&abs(r.s-target())<7&&keys.brake&&u<.85)u=0
 if(typeof hillMotion52==="function")u=hillMotion52(r,dt,u,grade,accel,brake,spd,th);
 r.acc13=clamp((u-(r.rev?spd:r.v))/dt,-11,6);suspension33(r,dt)
 r.v=u*(r.rev?-1:1)
 r.wheelDist+=r.v*dt;maintTick42(state,modelID(),r,abs(r.v)*dt,dt,th,!!(keys.brake||padBrake))
 if(!lesson){r.distance34=(r.distance34||0)+abs(r.v)*dt;r.peak34=max(r.peak34||0,abs(r.v))}
 stepSuspension42(r,q,spd,dt)
 if(isWorld())worldMotion(dt,th,u,spd);else{
 let heading=ang(r.s),drift=r.yaw-heading
 if(state.manual){
 let lock=(state.k===0?.58:.52)/(1+spd*.052)
 let rate=r.v*Math.tan(lock*r.steer*r.grip13*r.vector33)/(q.l*.61)
 r.yaw=heading+clamp(drift+clamp(rate,-.93,.93)*dt,-1.15,1.15)
 r.s+=r.v*cos(r.yaw)*dt;r.x-=r.v*sin(r.yaw)*dt
 }else{
 drift+=dt*(r.steer*r.grip13*r.vector33*min(1.12,abs(u)*.21)*(r.v<0?-1:1)-drift*(3.5+u*.14))
 r.yaw=heading+drift
 let oldS=r.s;r.s+=r.v*cos(r.yaw)*dt;r.x+=X(r.s)-X(oldS)-r.v*sin(drift)*dt;r.yaw=ang(r.s)+drift
 }
 updateRoadEvents39(r,prevS,q,prev37.x);rules(prevS);if(r.free&&r.s>=endpoint()){r.s=0;r.x=X(0)-2.5;r.yaw=ang(0);resetCars()}
 if(r.s<0||r.s>target()+32){r.s=clamp(r.s,0,target()+32);r.v=0;cruise=false}
 let off=r.x-X(r.s)
 shoulders23(r,q,off,dt)
 }
 if(typeof tollCross49==="function")tollCross49(r,prev37,q);roadSafety37(r,q,prev37,max(spd,abs(r.v)));impactRoadProps39(r,q,prev37)
 if(recoverInvalid34(r))return
 safeRoad34(r,dt)
 r.roll+=dt*3*(clamp((r.roll||0)*(1+.34*(.52-r.front13)+.15*(r.loaded?1:0)),-.12,.12)-r.roll);balance10(r,dt);physical9(r,dt);stepEconomy42(r,grade,th,brake,dt,prev37,spd)
 if(!isWorld())for(let a of traffic){
 if(lesson)break;a.rain=wet();aiStep(a,r,dt);overtaking(a,r,dt)
 routeVehicleImpact39(r,q,a)
 }
 passengerTick39(r,dt);if(typeof careerTick48==="function")careerTick48(state,r,dt);if(gain&&r.engine)motor(abs(u),th);else mute();if(typeof audioFrame46==='function')audioFrame46(abs(u),th)
 if((lastSave+=dt)>4){save();lastSave=0;if(!lesson&&tr===state.trip&&tr.clock>=(tr.nextRoad19||0)&&!tr.failed&&!tr.over10&&tr.v>=0&&tr.damage<85){tr.nextRoad19=tr.clock+28;snapshot19()}}
}
let now=0,acc=0,lastHUD=0
function draw(t){
 if(mode!=='drive'&&diag58.last)beginDiag58(t);
 restorePedestrians40();
 if(mode==='trailer49'&&typeof drawTrailer49==='function'){drawTrailer49(t);requestAnimationFrame(draw);return}
 if(mode==='room52'&&typeof drawRoom52==='function'){drawRoom52(t);requestAnimationFrame(draw);return}
 if(mode==='forklift52'&&typeof drawForklift52==='function'){drawForklift52(t);requestAnimationFrame(draw);return}
 if(mode==='tow52'&&typeof drawTow52==='function'){drawTow52(t);requestAnimationFrame(draw);return}
 if(mode==='yard'){drawYard32(t);requestAnimationFrame(draw);return}
 if(!pacing(t))return
 beginDiag58(t);
 if(document.hidden||mode==='pause'&&!$('atlas').hidden){now=t;requestAnimationFrame(draw);return}
 if(typeof controlFrame48==='function')controlFrame48(t)
 if(typeof realismFrame51==='function'){realismFrame51();realismSkyFrame51()}
 if(typeof convoyFrame50==='function')convoyFrame50(t)
 let dt=clamp((t-now)*.001,0,.1);now=t
 const m=fleet[state.k],q=car()
 document.body.classList.toggle('driver33',mode==='drive'&&cam===1&&!walking)
 if(mode==='menu'){
 m.visible=true;m.position.copy(depot.position);m.rotation.set(0,0,0)
 preview33(t,m,q);requestAnimationFrame(draw);return
 }else{
 if(mode==='drive'){acc+=dt;while(mode==='drive'&&acc>=1/60){tick(1/60);acc-=1/60}if(t-lastHUD>hudPeriod42()){updateHUD();lastHUD=t}}
 let r=tr;if(isWorld()){m.position.set(r.x,rideY28(r.x,-r.s,r.yaw)+(r.x>1160?.065:0),-r.s);m.rotation.order='YXZ';m.rotation.x=atan(grade8())}else place(m,r.s,r.x-X(r.s));m.position.y+=r.bounce;m.rotation.y=r.yaw;m.rotation.x+=(r.pitch||0)+(r.nod23||0);m.rotation.z=(r.roll33||0)+(r.lean31||0)+(r.bank23||0)+(r.tip10||0)+r.roll+r.shiftLoad*.165-r.steer*abs(r.v)*.001
 m.visible=cam!==1
 if(isWorld()&&r.x>1160){
 const a=cos(r.yaw),b=sin(r.yaw)
 m.rotation.z+=clamp(atan((rideY28(r.x+a,-r.s-b,r.yaw)-rideY28(r.x-a,-r.s+b,r.yaw))*.5),-.13,.13)
 }
 let z=cam===0?(q.l/2+7.2+(modelID()===5?9.5:0))*state.view11:cam===1?-q.l/2-.16:13
 let pos=cam===1?new V(...seat21(q)).applyEuler(m.rotation):new V(0,cam===0?q.h+2.08:12,z).applyAxisAngle(new V(0,1,0),r.yaw)
 if(!isWorld()&&cam===2&&(inTunnel(r.s)||inTunnel(r.s-18))){pos.y=5.45;pos.z*=.48;pos.x*=.48}
 if(!isWorld()&&cam===2&&[[760,975],[2430,2710],[4530,4800],[6610,6870],[9620,9900],[12340,12630]].some(([a,b])=>r.s>=a&&r.s<=b)){pos.y=6.8;pos.x*=.57;pos.z*=.57}
 if(boarding&&state.k===2&&cam===0)pos=new V(4,4,15).applyAxisAngle(new V(0,1,0),r.yaw)
 if(boarding&&state.k!==2&&cam===0){
 let front=r.s+q.l*.5+1.7
 pos.set(X(front)-5.7-r.x,2.4, r.s-front)
 }
 let bay10=isWorld()&&cam===0&&terminal9()>=0&&abs(r.v)<.45
 if(bay10){pos.set(-14,8.8,3.4).applyAxisAngle(new V(0,1,0),r.yaw)}
 camera.position.copy(m.position).add(pos);camera.rotation.order='YXZ';camera.rotation.set((cam===0?-.191:cam===1?-.075:-.61)+m.rotation.x,r.yaw,0);if(typeof cabinCamera48==="function")cabinCamera48()
 if(r.dump26&&cam===0){camera.position.copy(m.position).add(new V(9,4.4,6).applyAxisAngle(new V(0,1,0),r.yaw));camera.lookAt(m.position.clone().add(new V(0,2,0)))}else if(bay10)camera.lookAt(m.position.clone().add(new V(0,1.5,0)))
 if(boarding&&state.k!==2&&cam===0)camera.lookAt(m.position.clone().add(new V(-1.65,1.27,m.userData.door.z+.65).applyAxisAngle(new V(0,1,0),r.yaw)))
 if(!isWorld())place(zone,target(),-2.5);zone.scale.set(precision?.87:1,1,precision?(car().l+1.3)/16:1);beacon.position.y=4.4+.14*sin(t*.003)
 }
 finish8(m,t);axlePose(m,mode==="menu"?null:tr);if(isWorld()){animate8(t);renderUpgrade()}else{for(let a of traffic){place(a.m,a.s,a.offset||2.45);a.m.rotation.y+=pi;a.m.rotation.x*=-1;a.m.visible=!lesson&&mode!=='menu'&&a.s-tr.s<220&&a.s-tr.s> -48;show24(a)}
 depot.visible=mode==='menu'
 if(!depot.visible)terrain(tr.s)
 drawRoad(t);routeEvents(t);shimmer(t);renderUpgrade();if(!lesson)passengers();else walkers.forEach(w=>w.g.visible=false)
 for(let child of scene.children){
 if(child.chunk!=null)child.visible=Math.abs(child.chunk+camera.position.z-50)<[215,280,340,390][state.quality]
 if(child.ridge!=null)child.visible=Math.abs(child.ridge+camera.position.z)<1000
 }
 }
 drawRoadEvents39(mode==='menu'?null:tr,t);if(typeof drawRoadCondition49==='function')drawRoadCondition49(mode==='menu'?null:tr);if(typeof floodFrame54==='function')floodFrame54(mode==='menu'?null:tr);drawWayfinding44(mode==='menu'?null:tr,t);if(typeof renderToll49==="function")renderToll49(mode==="menu"?null:tr);climate(t);lightWorld(t);storm(t);lens();cab.visible=!photo&&mode!=='menu'&&cam===1&&!walking
 render9(t,m);animate10(t,m);frame11(t,m);pose16(m);incidentLights38(m,mode==='menu'?null:tr,t,head);if(isWorld())frame15(t,m);if(cab.visible)cluster(t);lighting12(t);render13(t);frame17(t,m)
 frame18(t,m);climate19(t,m);animatePeople19(t,m);if(isWorld())stones19(t);if(mode!=="menu")cabinRide42(t);fitCab21();render22(t,m);frame28(t,m);sky31(t,m);if(typeof sunShadow48==="function")sunShadow48(mode==="menu"?null:tr,m);renderWeather45(mode==='menu'?null:tr,t);cabFrame32(t,m);dashFrame42(t);if(typeof cabinVisual48==="function")cabinVisual48(m,tr,t);renderPedestrians40(tr,t,mode);if(typeof legacyBoardFrame48==="function")legacyBoardFrame48(mode==="menu"?null:tr,t,m);if(typeof convoyFrame48==="function")convoyFrame48(mode==="menu"?null:tr,t,m);if(typeof clearLegacyLuggage53==="function")clearLegacyLuggage53();captureRoadUsers37();flushStreet61();if(isWorld())chase29(m,q,tr);horizon();sky.position.copy(camera.position);sunlight60(m);mirrorBudget33(t);cinema60.render(t,m);sampleDiag58(t);if(typeof recordFrame48==="function")recordFrame48(t);requestAnimationFrame(draw)
}
if(typeof initControls48==="function")initControls48();quality();spinGarage();bindWheel();menu();boot10();
performance.mark('yatra-garage-ready')
requestAnimationFrame(draw)
setTimeout(graphics62.warm,160)
if(sessionStorage.openScale30){delete sessionStorage.openScale30;valleyMenu27()}


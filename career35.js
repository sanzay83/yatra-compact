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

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

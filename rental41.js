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

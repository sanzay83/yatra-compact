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

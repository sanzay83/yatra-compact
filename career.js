// Fictional prices, in whole game rupees. Every owner trip settles once.
const stickers=[36000,92000,68000], paints=[0xf7ebd7,0x187782,0xd44d32,0x38579b,0xe7a633,0x4d7355]
const amt=n=>Math.round(n).toLocaleString('en-US'), money=n=>'NPR '+amt(n)
function title(k){return L(['River microbus','Deluxe coach','Cargo truck'][k],['माइक्रोबस','डिलक्स बस','मालवाहक ट्रक'][k])}
function routeName(n,region=state.region){if(region&&corridors[region]?.at(-1)?.[0]===n)return corridorName(region);const i=typeof routeId39==='function'?routeId39(n):0;if(i&&n!==30000)return corridorName(i);return [50000,25000,8000,12000].includes(n)?corridorName([0,50000,25000,8000,12000].indexOf(n)):n===30000?L('Pokhara','पोखरा'):n===15000?L('Highland','पहाडी यात्रा'):n===6000?L('Valley','उपत्यका'):L('Local','स्थानीय')}
function owned(){return state.owned[modelID()]}
function independent(){return !!(state.trip?state.trip.owner:owned()?.active)}
function demand(){return [100,113,94,122,108,97][(state.done+2*state.k+(state.express?2:state.long?1:0))%6]}
function rate(){return Math.round([151,155,162,158,149,154][state.done%6]*(typeof market46==='function'?market46(state,state.trip).fuel:1))}
function quoted(){return independent()?Math.round(earnings()*1.84*demand()/100):earnings()}
function offer(){return state.trip?.gross??quoted()}
function beginContract(r){
 r.owner??=false;r.gross??=earnings();r.rate??=rate();r.replenished??=0;r.fixed??=0
}
function quoteTrip(){return {owner:independent(),gross:quoted(),rate:rate(),replenished:0,fixed:0}}
function expenses(r){
 if(!r.owner)return {fuel:0,repair:0}
 let litres=(r.replenished+100-r.fuel)*[11,18,22][state.k]/100
 return {fuel:typeof fuelExpense45==='function'?fuelExpense45(r,Math.round(litres*([8,13,23].includes(modelID())?27:r.rate))):Math.round(litres*([8,13,23].includes(modelID())?27:r.rate)),repair:Math.round((r.fixed+r.damage)*[9,17,14][state.k])}
}
function finishContract(){
 if(mode!=='drive'||tr!==state.trip)return
 if(typeof checkpointBeforeFinish45==='function')checkpointBeforeFinish45(state,tr);
 let distance=tr.contract?.distance||endpoint();let {fuel,repair}=expenses(tr),gross=tr.gross,margin=gross-fuel-repair
 let instalment=tr.owner?min(owned().due,Math.floor(max(0,margin)*.25)):0
 let detail=accounts(tr,repair),net=margin-instalment+detail.extra
 if(typeof settleTolls49==='function')net+=settleTolls49(tr,detail);
 if(tr.owner){
  let van=owned();van.due-=instalment;van.meters+=distance;van.jobs++
 }
 net+=settle31(tr,detail)+settle32(tr,detail);finishPassenger38(state,tr,detail,!freight9()&&!lesson);if(typeof settleObjectives45==='function'&&!lesson){net+=settleObjectives45(state,tr,detail);detail.extra+=detail.objective45||0;detail.checkpoint45=checkpointStatement45(tr);detail.passengerFlow45=passengerSummary45(tr);updateCompany45(state,tr,detail)}if(typeof settleCareer48==='function'&&!lesson)net+=settleCareer48(state,tr,detail,modelID(),state.k);awards10(tr);trust35(tr);state.cash+=net;state.done++;state.special=false
 if(typeof persistBusiness46==='function')persistBusiness46(state,tr);
 const row={detail,rental:!!tr.rental41,region:state.region||0,model:modelID(),network:tr.contract?.goal,origin:tr.contract?.origin,k:state.k,distance,owner:tr.owner,gross,fuel,repair,instalment,net,cash:state.cash,id:state.done}
 if(tr.contract?.taxi21){
  receipt22(row,tr.contract);row.taxi21=true;row.guest=tr.contract.guest
  state.drop21=tr.contract.goal;state.rides21=(state.rides21||0)+1;state.stars21=(state.stars21||0)+detail.stars11
 }
 book26(row);state.log.unshift(row);state.log.length=min(20,state.log.length)
 settleRental41(state,modelID(),tr);
 if(typeof capturePanels50==='function')capturePanels50(tr);state.trip=null;mode='result';mute();keys={};save()
 panel(row.taxi21?L('Ride complete','यात्रा पूरा भयो'):L('Shift complete','यात्रा पूरा भयो'),receipt(row),[...(row.taxi21&&(!row.rental||rentalFor41(state,row.model))?[[L('Next ride','अर्को यात्रा'),'menu();rides21()']]:[]),[L('Return to garage','ग्यारेज फर्कनुहोस्'),'menu()']])
}
function line(key,value){return '<div class="entry"><span>'+key+'</span><b>'+value+'</b></div>'}
function receipt(row){
 let s='<small>'+modelName(row.model??row.k)+' · '+(row.network!=null?stopName(row.origin)+' → '+stopName(row.network):routeName(row.distance,row.region??0))+' · '+(row.distance/1000)+' km</small>'
 s+=line(row.taxi21?guest21(row)+' · '+L('Agreed fare','सहमत भाडा'):row.owner?L('Contract','सम्झौता'):L('Wage','ज्याला'),money(row.gross))
 if(row.owner)s+=line([8,13,23].includes(row.model)?L('Charging','चार्ज'):L('Diesel','डिजेल'),'− '+amt(row.fuel))+line(L('Repairs','मर्मत'),'− '+amt(row.repair))+line(L('Loan repayment','किस्ता'),'− '+amt(row.instalment))
 else s+=line(L('Operating costs','सञ्चालन खर्च'),L('Employer paid','रोजगारदाता'))
 if(row.rental)s+=line(L('Rental','भाडा'),L('Rental fee paid separately','भाडा अलग तिरेको'));
 return s+(row.pay22?line('Payment',row.pay22):'')+statement(row.detail)+(typeof careerStatement45==='function'?careerStatement45(row.detail):'')+(typeof careerDetail48==='function'?careerDetail48(row.detail):'')+(typeof tollStatement49==='function'?tollStatement49(row.detail):'')+'<div class="total">'+line(L('Take-home pay','खुद आय'),money(row.net))+'</div>'+line(L('Balance','मौज्दात'),money(row.cash))+savings35()
}
function ownToggle(){
 if(!owned()||state.trip)return
 owned().active=!owned().active;save();refresh();career()
}
function deal(financed){
 if(owned()||state.trip)return
 let price=purchaseBalance41(state,modelID()),now=financed?Math.ceil(price/5):price
 if(state.cash<now)return
 let due=financed?price-now:0
 panel(modelName(modelID()),line(L('Pay now','अहिले तिर्ने'),money(now))+line(L('Cash left','बाँकी नगद'),money(state.cash-now))+line(L('Loan balance','बाँकी ऋण'),money(due))+'<p>'+L('Resale is available after repayment.','ऋण तिरेपछि बेच्न सकिन्छ।')+'</p>',[[L('Confirm purchase','खरिद पक्का गर्नुहोस्'),'buyVehicle('+modelID()+','+financed+')'],[L('Back','फर्कनुहोस्'),'career()']])
}
function buyVehicle(k,financed){
 if(k!==modelID()||owned()||state.trip||mode!=='menu')return
 const price=purchaseBalance41(state,k),now=financed?Math.ceil(price/5):price
 if(state.cash<now)return
 state.owned[k]={active:true,due:price-now,jobs:0,meters:0,paint:k%6}
 state.cash-=now;clearRental41(state,k,'purchased');closePlan41(state,k);save();refresh();career()
}
function selectMarket(k,tab=0){
 if(state.trip)return
 browse39(k);career(tab)
}
function repaint(i){if(!owned()||state.trip)return;delete state.wraps[modelID()].color;owned().paint=i;save();refresh();career()}
function applyPaint(){
 fleet.forEach((m,k)=>{
  if(!m.userData.panels)return
  let attr=m.children.find(o=>o.userData.coachwork).geometry.attributes.color
  let c=new T.Color(state.owned[k]?.active?paints[state.owned[k].paint]:specs[k].c)
  for(let j of m.userData.panels)attr.setXYZ(j,c.r,c.g,c.b)
  attr.needsUpdate=true
 })
}
function career(tab=0){
 if(mode!=='menu')return
 let k=modelID(),price=stickers[k],v=owned()
 let header='<div class="ledgerHead"><small>YATRA  /  '+L('CAREER','करियर')+'</small><b>'+money(state.cash)+'</b><button onclick="closePanel()">×</button></div>'
 let tabs='<div class="tabs">'+[L('Dealership','शोरुम'),L('Contracts','सम्झौता'),L('Trip log','यात्रा विवरण')].map((a,i)=>'<button class="'+(i===tab?'selected':'')+'" onclick="career('+i+')">'+a+'</button>').join('')+'</div>'
 let body=''
 if(tab===2){
  body='<p>'+state.done+' '+L('completed shifts · Latest 20 records since v0.4','यात्रा पूरा · ०.४ पछिका पछिल्ला २० विवरण')+'</p>'
  for(let r of state.log)body+='<details><summary>#'+r.id+' &nbsp; '+modelName(r.model??r.k)+' · '+money(r.net)+'</summary>'+receipt(r)+'</details>'
  if(!state.log.length)body+='<h3>'+L('Finish a shift to see your first report.','विवरणका लागि यात्रा पूरा गर्नुहोस्।')+'</h3>'
 }else{
  body='<div class="market"><div class="fleetList">'+catalogue.map((_,i)=>'<button '+(state.trip?'disabled':'')+' class="'+(i===k?'picked':'')+'" onclick="selectMarket('+i+','+tab+')">'+modelName(i)+'<br><small>'+(state.owned[i]?L('OWNED','आफ्नो'):money(stickers[i]))+'</small></button>').join('')+'</div><div class="detail">'
  if(state.trip)body+='<p>'+L('Finish or end your shift to make changes.','परिवर्तनका लागि यात्रा पूरा गर्नुहोस्।')+'</p>'
  if(tab===1){
   body+=line(L('Shift','यात्रा'),independent()?L('Owner','आफ्नो'):L('Employed','जागिर'))
   body+=line(L('Gross offer','कुल आम्दानी'),money(offer()))
   if(independent())body+=line(L('Demand','माग'),demand()+'%')+line(L('Diesel / L','डिजेल / लि.'),money(state.trip?.rate??rate()))+'<p>'+L('Fuel and repairs settle at the finish. Loan repayments use 25% of positive earnings after costs.','अन्त्यमा खर्च कट्छ। नाफाको २५% ऋणमा जान्छ।')+'</p>'
   else body+='<p>'+L('The employer provides a vehicle, fuel and repairs.','रोजगारदाताले सवारी, इन्धन र मर्मत दिन्छ।')+'</p>'
   if(!state.trip)body+='<button class="gold wide" onclick="careerRoute32()">'+routeName(endpoint())+' • '+endpoint()/1000+' km ⇄</button>'
  }else if(v){
   body+=line(L('Remaining loan','बाँकी ऋण'),money(v.due))+line(L('Owner jobs','आफ्नो यात्रा'),v.jobs+' • '+(v.meters/1000).toFixed(2)+' km')
   if(!state.trip){
    body+='<button class="gold wide" onclick="ownToggle()">'+(v.active?L('Switch to employer','जागिरमा जानुहोस्'):L('Drive my vehicle','आफ्नो चलाउनुहोस्'))+'</button>'
    if(v.active)body+='<div class="paints">'+paints.map((p,i)=>'<button aria-label="Paint '+i+'" style="background:#'+p.toString(16).padStart(6,'0')+'" onclick="repaint('+i+')">'+(v.paint===i?'✓':'')+'</button>').join('')+'</div>'
   }
  }else{
   body+=line(L('Full price','मूल्य'),money(price))+line(L('20% deposit','२०% अग्रिम'),money(price/5))
   body+='<p>'+L('Zero interest. Repay 25% of each profitable owner trip after expenses.','ब्याज छैन। हरेक आफ्नै यात्राको नाफाबाट २५% किस्ता।')+'</p>'
   if(!state.trip){
    if(state.cash<price/5)body+='<small>'+money(price/5-state.cash)+' '+L('more for deposit','थप आवश्यक')+'</small>'
    else body+='<div class="row"><button class="gold" onclick="deal(true)">'+L('Finance','किस्ता')+'</button><button '+(state.cash<price?'disabled':'')+' onclick="deal(false)">'+L('Pay cash','नगद')+'</button></div>'
   }
  }
  body+='</div></div>'
 }
 body+='<button onclick="company()">'+L('Company & used vehicles','कम्पनी र पुराना गाडी')+'</button>';$('panel').className='ledger';$('panel').innerHTML=header+tabs+body;$('panel').scrollTop=0;show('dialog',true)
}

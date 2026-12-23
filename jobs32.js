// Board, clock, claims and owner jobs. No clock or external service is required for ordinary runs.
function depot32(){
 const active=!!state.trip
 grid(L('Depot & jobs','डिपो र काम'),modelName(modelID())+'   ·   '+money(state.cash)+'<br>'+L('Kathmandu Valley • 619 stops','काठमाडौं उपत्यका • ६१९ बिसौनी'),[
 ...(active?[[L('Resume shift','यात्रा जारी राख्नुहोस्'),'start()']]:[
 [L('Walk through dealership','शोरुम घुम्नुहोस्'),'startYard32(0)'],
 [L('Warehouse · reverse challenge','गोदाम · पार्किङ अभ्यास'),'startYard32(1)'],
 ['Used vehicles','used32()'],['Taxi · custom request','custom32()'],['Scheduled bus departures','schedule32()']]),
 [L('My garage & company','मेरो ग्यारेज र कम्पनी'),'yardInfo32()'],['Licence jobs','licences32()'],['Accident reports','reports32()'],['Back','return32()']])
}
function yardInfo32(){
 const cars=state.owned.map((a,i)=>a?i:-1).filter(i=>i>=0)
 const rows=[['Office · staff and plans','office31()'],[state.firm?'Manage selected vehicle':'Register company','company()']]
 if(!state.trip){
  if(cars.length)rows.push(['Walk around owned fleet','startYard32(2)'])
  for(const i of cars)rows.push([modelName(i)+' · '+amt(Math.round(state.owned[i].meters/1000))+' km · '+(state.owned[i].insured?'Insured':'Uninsured'),'choose9('+i+');company()'])
 }
 rows.push(['Back','return32()'])
 grid('My garage',line('Vehicles',cars.length)+line('Staff on duty',cars.filter(i=>state.owned[i].driver&&!state.owned[i].off10).length)+line('Parking best',state.parkBest32?(state.parkBest32/10).toFixed(1)+' s':'—')+line('Cash',money(state.cash)),rows)
}
function usedOffer32(i){
 const code=((i+11)*7537+state.done*2311+Math.floor((Date.now()+20700000)/86400000)*411)%135000
 const km=17000+code,condition=clamp(99-Math.round(km/3890),56,96)
 return {km,condition,price:Math.round(stickers[i]*(.43+(condition-55)*.0062))}
}
function used32(){
 if(state.trip)return busy32()
 const rows=[]
 for(let j=0;j<catalogue.length;j++){
  const i=(j+modelID())%catalogue.length
  if(state.owned[i])continue
  const a=usedOffer32(i)
  rows.push([modelName(i)+'   ·   '+money(a.price)+'<br><small>'+amt(a.km)+' km   /   '+a.condition+'% condition</small>','offerUsed32('+i+')'])
 }
 grid('Used vehicles','Prices and mileage refresh daily and after each completed shift. Register a company to buy.',rows.concat([['Company','company()'],['Back','return32()']]))
}
function offerUsed32(i){
 if(state.trip||state.owned[i])return
 const a=usedOffer32(i)
 grid(modelName(i),line('Odometer',amt(a.km)+' km')+line('Condition',a.condition+'%')+line('Price',money(a.price))+line('Cash',money(state.cash)),[
 [!state.firm?'Register company':state.cash<a.price?'Review finances':'Buy for '+money(a.price),!state.firm||state.cash<a.price?'choose9('+i+');company()':'confirmUsed32('+i+','+a.price+')'],['Listings','used32()']])
}
function confirmUsed32(i,price){
 if(state.trip||state.owned[i]||!state.firm||usedOffer32(i).price!==price||state.cash<price)return used32()
 browse39(i);invest(0)
}
const moods32=[['Budget conscious',0],['Flexible',20],['In a hurry',60],['Travelling with bags',40]]
function personality32(c){
 if(c.mood32==null)c.mood32=(c.guest+c.origin+2*c.goal)%4
 c.limit=c.gross+moods32[c.mood32][1]
}
function bidBack32(i){if(offers21[i])bid21(i);else list21()}
let request32=null
function custom32(){
 if(state.trip&&!remote22)return busy32()
 const home=remote22?lots.reduce((b,l,i)=>dist8(tr.x,-tr.s,l.x,l.z)<dist8(tr.x,-tr.s,lots[b].x,lots[b].z)?i:b,0):first27+27
 request32={home,origin:home,goal:home>=first27?first27+(home===first27+15?38:15):(home===2?4:2),count:1}
 picker32()
}
function picker32(){
 const p=request32,cap=seats24[taxi22(modelID())?modelID():11]
 const select=(key,label)=>'<label>'+label+'<br><select style="width:100%" id="'+key+'32" onchange="request32.'+key+'=Number(this.value)"></select></label>'
 grid('Taxi · custom request',select('origin','Pickup')+'<br>'+select('goal','Drop-off')+'<br><input id="find32" type="search" placeholder="Find a stop / ठाउँ खोज्नुहोस्" oninput="filterStops32(this.value)"><div id="match32"></div>',[
 [L('Passengers','यात्रु')+' · '+p.count+' / '+cap,'request32.count=1+request32.count%'+cap+';picker32()'],
 ['Get quote','requestFare32()'],...(!remote22?[[p.origin<first27?'Switch to Kathmandu':'Switch to regional stops','switchArea32()']]:[]),['Back','return32()']])
 filterStops32('')
}
function switchArea32(){
 const v=request32.origin<first27
 Object.assign(request32,{origin:v?first27+27:0,goal:v?first27+15:2});picker32()
}
function filterStops32(q){
 const p=request32
 const ids=lots.map((a,i)=>i).filter(i=>(i>=first27)===(p.origin>=first27)&&((lots[i].en||'')+' '+(lots[i].np||'')+' '+stopName(i)).toLowerCase().includes(q.toLowerCase().trim())).sort((a,b)=>stopName(a).localeCompare(stopName(b)))
 for(const k of ['origin','goal']){
  const el=$(k+'32');el.replaceChildren()
  for(const i of new Set([p[k],...ids]))el.add(new Option(stopName(i),i,false,i===p[k]))
 }
 $('match32').textContent=ids.length+' matches · select from either list'
}
function requestFare32(){
 const p=request32
 if(p.origin===p.goal){$('match32').textContent='Choose different stops.';return}
 const a=lots[p.origin],b=lots[p.goal],d=route8(...junctions[a.id],b.id).distance
 if(!Number.isFinite(d)){ $('match32').textContent='Choose a connected route.';return}
 const distance=Math.round(d+(a.reach30||53)+(b.reach30||53))
 const k=(p.origin+p.goal+state.done)%10,night=state.time===2||remote22&&hour32()>21
 const gross=Math.ceil((145+distance*.46+(p.count-1)*18)*(night?1.28:1)/10)*10
 const c=quote31({...p,home:remote22?p.home:p.origin,taxi21:true,guest:k,order:[p.origin,p.goal],index:0,distance,gross,limit:gross,period22:night?'Night':'Day',pay22:k%2?'Cash':'Wallet'},k)
 personality32(c);offers21=[c];bid21(0)
}
function stamp32(ms){return new Date(ms+20700000).toISOString().slice(11,19)}
function schedule32(){
 if(state.trip)return busy32()
 const ok=!reserved24(modelID())&&state.k!==2
 const lines=lines28.map(([name],i)=>[formatTime39(departureHour39(i))+'  ·  '+name,'timed32('+i+',false,true)'])
 grid(L('Scheduled departures','प्रस्थान समय'),scheduleLabel39()+'<br>'+
 L('Depart immediately at the listed game time. No real-time wait.','देखाइएको खेलको समयमा तुरुन्त प्रस्थान गर्नुहोस्। पर्खनुपर्दैन।')+
 '<br>'+(ok?modelName(modelID()):L('Select a passenger vehicle first.','पहिले यात्रुवाहक सवारी छान्नुहोस्।')),
 [...(ok?lines:[[L('Use city bus','सिटी बस प्रयोग गर्नुहोस्'),'canDrive41(8)?(choose9(8),schedule32()):vehicle35(8)']]),[L('Back','फर्कनुहोस्'),'return32()']])
}
function timed32(i,reverse,hails){
 if(state.trip||reserved24(modelID())||state.k===2||!lines28[i])return schedule32()
 const p=linePlan28(i,reverse,hails),plan={hour:departureHour39(i),offsets:serviceTimes39(p.legs)};
 const rows=p.order.map((id,j)=>line(stopName(id),departureStamp39(plan,j))).join('')
 grid('L'+(i+1)+' · '+departureStamp39(plan,0),L('Start now at the listed game time. Earn NPR 25 for reaching stops within 20 simulation seconds of schedule. Time pauses with the trip.','देखाइएको खेलको समयमा अहिले सुरु गर्नुहोस्। समयभन्दा २० सिमुलेसन सेकेन्डभित्र पुगेमा रु २५ पाउनुहोस्। यात्रा रोक्दा समय पनि रोकिन्छ।')+rows,[
 [L('Take this departure','यो प्रस्थान लिनुहोस्'),'startTimed32('+[i,reverse,hails,plan.hour].join(',')+')'],[L('Back','फर्कनुहोस्'),'schedule32()']])
}
function startTimed32(i,reverse,hails,start){
 if(state.trip||reserved24(modelID())||state.k===2||!lines28[i])return
 const p=linePlan28(i,reverse,hails),hour=validHour39(start)?start:departureHour39(i);
 p.depart39={hour,offsets:serviceTimes39(p.legs)};
 accept9(p.origin,p.goal,p)
}
function scheduleTick32(r,dt){
 if((r.contract?.due32||r.contract?.depart39)&&r.loaded)r.serviceMS32=(r.serviceMS32||0)+dt*1000
 if(r.handling&&(r.contract?.due32||r.contract?.depart39)&&!r.loaded)r.serviceMS32=0
}
function checkTime32(r,c){
 if(!c.due32&&!c.depart39)return
 if(c.index===0)r.serviceMS32=0;
 const due=c.depart39?c.depart39.offsets[c.index]:(c.due32[c.index]-c.due32[0])/1000;
 const diff=(r.serviceMS32||0)/1000-due;
 if(abs(diff)<=20)r.onTime32=(r.onTime32||0)+1
}
function timeHud32(r,c){
 const due=c.depart39?c.depart39.offsets[c.index]:(c.due32[c.index]-c.due32[0])/1000;
 const d=Math.ceil(due-(r.serviceMS32||0)/1000);
 $('condition').innerHTML+='<br>'+(c.depart39?departureStamp39(c.depart39,c.index):stamp32(c.due32[c.index]))+' · '+(d>=0?d+'s':-d+L('s late',' सेकेन्ड ढिलो'))
}
function settle32(r,d){
 let pay=0
 if(r.contract?.due32||r.contract?.depart39){d.timing32=(r.onTime32||0)+'/'+r.contract.order.length;pay=d.reward32=25*(r.onTime32||0);d.extra+=pay}
 d.claim32=!!(r.claim32&&r.cover)
 return pay
}
function licences32(){
 const rank=rank10(),rows=[]
 const jobs=[['Local · Gongabu → Ratna Park',7,27,0],['Commercial · Kalanki → Koteshwor',0,18,12],['Mountain · Thamel → Nagarkot',38,161,25]]
 if(!state.trip&&!reserved24(modelID()))jobs.forEach(([name,a,b,n],i)=>{
  if(rank>=i)rows.push([name+' · +'+n+'%','licenceJob32('+i+','+a+','+b+','+n+')'])
 })
 grid('Licence jobs',line('Driver',[ 'Local','Commercial','Mountain'][rank])+line('XP',state.xp)+line('Clean shifts',state.clean10)+'Commercial requires 60 XP and one clean shift. Mountain requires 250 XP and three clean shifts. '+(state.trip?'Finish the current shift.':reserved24(modelID())?'Choose a public passenger or freight vehicle.':''),rows.concat([['Back','return32()']]))
}
function licenceJob32(rank,a,b,n){
 if(rank>rank10()||state.trip||reserved24(modelID()))return
 const c=quote9(first27+a,first27+b);c.gross=Math.round(c.gross*(1+n*.01));c.licence32=rank;accept9(c.origin,c.goal,c)
}
function reportHit32(r){
 if(lesson||!r)return
 const nearest=r.network?nearestStop32(r):null
 const report={type:r.contact32||'Impact',i:modelID(),d:Math.round(r.damage),place:nearest,metre:Math.round(r.s),time:Math.floor(r.clock||0),level:r.deck29||0}
 const a=state.reports32??=[]
 a.unshift(report);a.length=min(12,a.length);r.report32=true
}
function nearestStop32(r){
 let best=Infinity,id=0
 for(const [i,a] of lots.entries()){let d=(r.x-a.x)**2+(r.s+a.z)**2;if(d<best){best=d;id=i}}
 return id
}
function reports32(){
 const live=mode==='pause'&&tr&&tr===state.trip,rows=[]
 if(live&&tr.owner&&owned()?.insured&&tr.report32&&!tr.claim32)rows.push(['File insurance claim','claim32()'])
 if(live&&isWorld()&&!tr.handling&&abs(tr.v)<.25&&!lesson)rows.push([tr.contract?'Tow · NPR 240':'Tow to station',typeof towMenu52==='function'?'towMenu52()':'tow9()'])
 const a=state.reports32||[]
 grid('Accident reports',(live&&tr.claim32?'Filed · ':'')+'Insurance reimburses 75% of repair costs on insured owner shifts at settlement. Filing records the incident without duplicating the automatic credit.'+(a.length?a.map(h=>line(modelName(h.i)+' · '+(h.place!=null&&lots[h.place]?stopName(h.place):h.metre+' m'),attr32(h.type)+' · '+h.d+'%'+(h.filed?' ✓':''))).join(''):'<br>No impacts recorded.'),rows.concat([['Back','return32()']]))
}
function claim32(){
 if(mode!=='pause'||!owned()?.insured||!tr.owner||!tr.report32||tr.claim32)return
 tr.claim32=true;if(state.reports32?.[0])state.reports32[0].filed=true;save();reports32()
}

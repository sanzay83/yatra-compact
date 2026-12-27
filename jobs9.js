// Independently saved connected-map contracts. Only the final served bay settles a job.
const freight9=()=>state.k===2
const work9=()=>!!(isWorld()&&tr.contract)
function terminal9(){
 return lots.findIndex(l=>dist8(tr.x,-tr.s,l.x,l.z)<(short30&&l.area?10:22))
}
function payload9(){
 return car().load+(freight9()?L(' t · ',' टन · ')+L(['','','Rice','Stone','Fuel','Containers','Produce','','','','Parcels','','','','','','','Produce','','Stone','','','Freight'][modelID()],['','','चामल','ढुङ्गा','इन्धन','कन्टेनर','तरकारी','','','','पार्सल','','','','','','','तरकारी','','ढुङ्गा','','','मालसामान'][modelID()]):L(' passengers',' यात्रु'))
}
function board9(){
 if(reserved24(modelID()))return work24()
 if(state.trip)return busy32()
 let origin=state.base9||0
 let rows=[1,2,4,6,8,10,14,15,20,21,22,23,24,25,26,27,28,29].filter(i=>i!==origin)
 grid(L('Terminal jobs','टर्मिनल काम'),modelName(modelID())+' · '+payload9()+'<br>'+L('Collect at ','सुरु ')+stopName(origin)+L(' • gross pay',' • कुल आय'),rows.map(i=>{
 const q=quote9(origin,i)
 return [stopName(i)+(freight9()?'':' · '+q.count+'/'+car().load)+' · '+money(q.gross),'job35('+origin+','+i+')']
 }).concat([...(freight9()?[]:[[L('Terminal departure board','टर्मिनल प्रस्थान तालिका'),'terminalBoard46()']]),[L('Departure terminal','सुरु टर्मिनल'),'base9()'],[L('Back','फर्कनुहोस्'),'closePanel()']]))
}
function base9(){
 if(state.trip)return
 grid(L('Departure terminal','सुरु टर्मिनल'),L('Choose where to start your next job.','काम सुरु गर्ने ठाउँ छान्नुहोस्।'),[0,2,4,6,8,10,11,14,20,21,22,23,24,25,26,27,28,29].map(i=>[stopName(i),'state.base9='+i+';save();board9()']))
}
function quote9(origin,goal){
 const a=lots[origin],b=lots[goal]
 const path=route8(...junctions[a.id],b.id),via=path.seq.slice(1,-1).map(n=>lotAt28.get(n)).find(i=>i>=0)
 let order=freight9()||via==null?[origin,goal]:[origin,via,goal]
 const distance=Math.round(path.distance+(short30&&a.area&&b.area?order.reduce((total,j,i)=>total+(lots[j].reach30||49)*(i===0||i===order.length-1?1:2),0):100*order.length))
 const gross=Math.round((580+distance*(freight9()?1.62:1.17)+car().load*(freight9()?75:12))*(owned()?.active?1.54:1)*(typeof market46==='function'?market46(state,null).fares:1))
 return {order,gross,distance,index:0,origin,goal,count:freight9()?0:demand24(origin,goal)}
}
function accept9(origin,goal,plan=null){
 if(!lesson&&!canDrive41()&&!state.trip)return vehicle35(modelID());
 if(state.trip||(!plan&&origin===goal))return
 const c=plan||quote9(origin,goal),v=lots[origin]
 if(taxi22(modelID())||reserved24(modelID())&&!c.service24)return work24()
 if(!freight9()){c.count=clamp(c.count||demand24(origin,goal),1,car().load);if(typeof dynamicPlan48==='function'&&!c.dynamic48)c.dynamic48=dynamicPlan48(c,car().load)}
 if(c.tour===13)state.time=2
 state.trip={...quoteTrip(),network:true,free:false,owner:!!owned()?.active,s:-v.z,x:v.x,yaw:v.yaw27??v.a*pi/2,contract:c,loaded:false,goal:origin,visited:{},fuel:100,slides:[],gross:c.gross}
 start()
}
function serve9(){
 const r=tr,c=r.contract
 if(r.pump11>0||walking||!c||mode!=='drive'||r.handling||!guide8().near||abs(r.v)>.25||r.goal!==c.order[c.index])return
 if(typeof warehouseAction50==='function'&&warehouseAction50(r))return
 if(startTip26(r.loaded&&c.index===c.order.length-1))return
 if(typeof terminalDepart46==='function')terminalDepart46(r);
 r.v=0;keys={};cruise=false;r.handling=c.line28?4.5:freight9()?5.4:2.6;if(freight9()&&Number.isFinite(c.payload48))r.handling=3.4+5*c.payload48;r.span32=r.handling;if(!freight9())beginBoarding39(r)
 announce(!r.loaded?'board':c.index===c.order.length-1?'finish':'leave')
 buzz9(40);tone(608,.24,.08)
}
function complete9(){
 const r=tr,c=r.contract
 checkTime32(r,c);r.fareTime32=r.clock;arrive15(r);r.handling=0;r.visited[r.goal]=true
 if(c.index===c.order.length-1){r.loaded=false;delete r.serviceQueue39;finishContract();return}
 if(c.line28){board28(r,c)}else if(!freight9()&&!c.taxi21&&![9,20,21].includes(modelID())){
 talk20(r.loaded?'fare26':'door26',4)
 const planned=c.dynamic48?.[c.index];
 const n=Array.isArray(planned)?planned.length:c.count||car().load
 for(let i=0;i<n;i++){
 const dest=planned?planned[i]:c.index+1;
 let fare=18+Math.round(c.distance*.012*(planned?(dest-c.index)/(c.order.length-1):1))+(i%3)*3
 r.manifest.push([r.goal,c.order[dest],fare]);r.tickets+=fare
 }
 }
 if([1,7,15,18].includes(modelID()))r.bags32=min(4,Math.ceil((c.count||0)/4))
 if(typeof prepareRiders48==='function'&&c.dynamic48)prepareRiders48(r,c);
 r.loaded=true;r.goal=c.order[++c.index];board15(r);if(typeof beginCargo48==='function')beginCargo48(r);delete r.serviceQueue39;r.waypoint=null
 notice(L('Next · ','अब · ')+stopName(r.goal));save()
}
function next9(){
 const r=tr,c=r.contract
 return c?c.order[c.index]:r.goal
}
function setPin9(i){
 if(!isWorld()||!localStop61(tr,i))return
 if(tr.contract)tr.waypoint=i===next9()?null:i
 if(i!==tr.goal){tr.ring27=0;if(!tr.contract&&typeof clearWorldPlan46==='function')clearWorldPlan46(tr)}tr.goal=i;save()
}
function destinations9(){
 let d='<input id="search9" maxlength="38" placeholder="'+L('Search by terminal name','नाम खोज्नुहोस्')+'" autocomplete="off">'
 if(tr.contract)d+='<br>'+L('Job stop · ','कामको बिसौनी · ')+stopName(next9())
 grid(L('Navigation','नक्सा'),d+pickerBar43('nav43'),[...(typeof worldEligible46==='function'&&worldEligible46(tr)?[[mapTitle61(tr)+L(' itinerary',' यात्रा सूची'),'openWorldMenu46()']]:[]),[L('Resume','जारी राख्नुहोस्'),'resume()']])
 bindPicker43('nav43',$('search9'),lots.map((l,i)=>[l,i]).filter(([,i])=>localStop61(tr,i)),([l],q)=>match27(l,q),([l,i])=>(tr.goal===i?'✓ ':'')+stopName(i)+(l.area?' · '+L(...districts27[l.area]):''),([l,i])=>{setPin9(i);resume()})
}
function amenities9(){
 const i=terminal9()
 if(i<0||abs(tr.v)>.25||tr.handling||tr.pump11>0||walking)return
 pause()
 const a=[
 [L('Fuel / charge station','इन्धन / चार्ज केन्द्र'),'stationOpen45()'],[L('Roadside support & wash','बाटोमा सहायता र धुलाई'),'emergency31()'],
 [[8,13,23].includes(modelID())?L('Charge & repair','चार्ज र मर्मत'):L('Fuel & repair','इन्धन र मर्मत'),'pump11()'],
 [L('Driver life · food & rest','चालक जीवन · खाना र आराम'),'driverLifeMenu46()'],
 [L('Garage · return to base','ग्यारेज फर्कनुहोस्'),'menu()'],
 [L('Resume','जारी राख्नुहोस्'),'resume()']]
 grid(stopName(i),L('Terminal · Fuel, rest and repairs','टर्मिनल · इन्धन, विश्राम र मर्मत')+' · '+Math.round(tr.fuel)+'%',a)
}
function tow9(){upright10();
 if(!isWorld())return
 tr.pump11=0;tr.baggage32=false;tr.right11=tr.rear11=false
 let l=lots.filter((o,i)=>localStop61(tr,i)).sort((a,b)=>dist8(a.x,a.z,tr.x,-tr.s)-dist8(b.x,b.z,tr.x,-tr.s))[0]
 Object.assign(tr,{x:l.x,s:-l.z,yaw:l.yaw27??l.a*pi/2,v:0,yawRate:0,rev:false,steer:0,hand:false,hitch:0,engine:true,failed:false,door:false})
 if(tr.contract)tr.fines+=240
 tr.deck29=0;tr.tows32=(tr.tows32||0)+1;select29(tr,true)
 service();save();resume()
}
function tripHud9(){
 const r=tr,c=r.contract
 if(c){
 const atEnd=c.index===c.order.length-1
 $('condition').innerHTML+='<br>'+money(c.gross)+(freight9()?'':' · '+passengers24(r)+'/'+car().load)
 if(r.waypoint==null){
 $('action').textContent=atEnd?(freight9()?L('Unload','सामान झार्नुहोस्'):L('Finish run','यात्रा पूरा')):freight9()?L('Load cargo','सामान चढाउनुहोस्'):L('Board','यात्रु चढाउनुहोस्')
 if(freight9()&&r.loaded&&!atEnd)$('action').textContent=L('Check in','दर्ता');if(r.handling){$('dest').textContent=L('Terminal service · ','सेवा · ')+Math.ceil(r.handling);show('action',false)}
 }else $('action').textContent=L('Continue job','काम जारी')
 }
 let msg=r.trafficMsg||''
 if(r.pump11){msg=L('Refuelling','इन्धन भर्दै')+' · '+Math.ceil(r.pump11);show('action',false);show('service',false)}
 if(r.failed){msg=L('Breakdown · Pause → Tow','बिग्रियो · सहयोग लिनुहोस्');show('action',false)}
 if(typeof tollHUD49!=='function'&&r.toll!=null&&!r.paidToll){msg=L('Toll · stop to pay','टोल · रोक्नुहोस्');if(abs(r.v)<.25){show('action',true);$('action').textContent=L('Pay toll','टोल तिर्नुहोस्')}}
 if(msg){show('routeHint',true);$('routeHint').textContent=msg}
 $('service').textContent=L('Station','सेवा')
 if([8,13,23].includes(modelID()))$('fuel').textContent=L('Charge ','चार्ज ')+r.fuel.toFixed(1)+'%'
}
function action9(){
 if(tr.check15&&abs(tr.v)<.25&&!tr.handling){inspect15();return}
 if(typeof tollAction49!=='function'&&tr.toll!=null&&!tr.paidToll&&abs(tr.v)<.25){
 tr.paidToll=true;if(tr.contract)tr.fines+=50;tr.toll=null;tone(670,.2,.1);save();return
 }
 if(tr.contract){
 if(tr.waypoint!=null&&guide8().near){setPin9(next9());return}
 serve9()
 }else arrive8()
}
function start9(){
 const r=tr
 r.hitch??=0;r.shiftLoad??=0;r.fatigue??=0;r.waypoint??=null
 if(isWorld()){
 init15(r);r.free=!r.contract;if(typeof attachTerminal46==='function')attachTerminal46(r);r.failed??=false;r.trafficMsg='';r.toll=null
 if(!('closed' in r))r.closed=regional61(r)&&state.incidents?[2,9,29,35][Math.floor(Math.random()*4)]:-1
 if(r.start19!=null&&r.closed===locate(r.x,-r.s).e.i)r.closed=-1
 if(r.contract?.tour!=null)r.closed=r.contract.tour===5?2:-1
 if(r.contract){r.daily=null;r.loaded=r.contract.index>0}
 resetTraffic9()
 }
}

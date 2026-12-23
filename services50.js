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

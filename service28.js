// Original route plans and simulated fares. Distances come from the offline graph.
const lines28=[
 ['Ratna Park – Bhaktapur',[27,28,59,58,57,17,18,167,142,143,144,145,146,147,155]],
 ['Lagankhel – Ratna Park',[121,119,117,116,60,29,28,27]],
 ['Gongabu – Airport',[7,8,9,10,11,12,13,14,15]],
 ['Ring Road · Clockwise',[...Array.from({length:27},(_,j)=>j),0]],
 ['Chabahil – Sankhu',[13,84,85,86,90,91,92,93,94]],
 ['Lagankhel – Godawari',[121,21,134,135,136,137]]
]
const crewCalls28=new Set([27,28,59,58,57,167,142,143,144,145,146,147,155,121,119,117,116])
function busMenu28(){
 const ok=!reserved24(modelID())&&state.k!==2
 if(state.trip||!ok)return panel(L('Valley bus lines','उपत्यका बस सेवा'),state.trip?L('Finish the active trip or switch profiles first.','पहिले यात्रा पूरा गर्नुहोस्।'):L('Choose a public bus or microbus.','बस वा माइक्रोबस छान्नुहोस्।'),state.trip?[['Resume','start()'],['Profiles','profiles()'],['Back','hub10()']]:[['Bagmati EV','choose9(23);busMenu28()'],['Deluxe coach','choose9(1);busMenu28()'],['Back','hub10()']])
 grid(L('Valley bus lines','उपत्यका बस सेवा'),modelName(modelID())+' · '+car().load+' seats · '+L('Stop at each yellow bay to collect fares.','हरेक बिसौनीमा रोक्नुहोस्।'),lines28.map(([name,seq],i)=>[name+' · '+seq.length,'lineMenu28('+i+')']).concat([['Back','valleyMenu27()']]))
}

const hotels28=new Map([[38,'Himal Hotel · ठमेल'],[49,'Hotel Rani · दरबारमार्ग'],[120,'Patan Inn · पाटन'],[155,'Heritage Inn · भक्तपुर']])
function linePlan28(i,reverse=false,hails=true){
 const scheduled=lines28[i][1].map(j=>j+first27),requests28=[]
 if(reverse)scheduled.reverse()
 const order=[scheduled[0]],legs=[],ring=i===3
 const access=(a,b)=>short30?lots[a].reach30+lots[b].reach30:60
 const leg=(a,b)=>path27(...junctions[lots[a].id],lots[b].id,ring)
 for(let dest of scheduled.slice(1)){
 const prev=order[order.length-1],p=leg(prev,dest)
 let via=null
 if(hails&&p.distance>(short30?200:690)&&requests28.length<4){
 let score=Infinity,along=0
 for(let j=1;j<p.seq.length-1;j++){
 const [x,z]=junctions[p.seq[j]]
 along+=dist8(...junctions[p.seq[j-1]],x,z)
 if(min(along,p.distance-along)<(short30?75:290))continue
 const u=stamp28(x),v=stamp28(z)
 for(let h=u-1;h<=u+1;h++)for(let k=v-1;k<=v+1;k++){
 for(const l of tiles28.get(key28(h,k))?.st||[]){
 const n=l.num+first27
 if(scheduled.includes(n)||requests28.includes(n))continue
 const d=dist8(...junctions[l.id],x,z),cost=d+.024*abs(along-p.distance/2)
 if(d<(ring?28:short30?44:121)&&cost<score){score=cost;via=n}
 }
 }
 }
 }
 if(via!=null){
 const a=leg(prev,via).distance,b=leg(via,dest).distance
 if(a+b<=p.distance+(short30?68:270)&&min(a,b)>(short30?57:216)){
 requests28.push(via);order.push(via,dest);legs.push(Math.round(a+access(prev,via)),Math.round(b+access(via,dest)));continue
 }
 }
 order.push(dest);legs.push(Math.round(p.distance+access(prev,dest)))
 }
 const distance=legs.reduce((a,b)=>a+b,0)
 return {line28:i+1,loop28:i===3,order,legs,distance,requests28,index:0,origin:order[0],goal:order[order.length-1],count:car().load,gross:Math.round(420+distance*.83),reverse28:reverse}
}
function lineMenu28(i,reverse=false,hails=true){
 const p=linePlan28(i,reverse,hails),n=p.order.length
 const args=i+','+reverse+','+hails
 grid('L'+(i+1)+' · '+stopName(p.origin)+' → '+stopName(p.goal),line('Stops',n)+line('Road distance',(p.distance/1000).toFixed(1)+' km')+line('Base pay',money(p.gross))+line('Fares','NPR 15 + 4/km')+(p.requests28.length?line('✋ Request stops',p.requests28.length):'')+'<br>'+p.order.map(j=>(p.requests28.includes(j)?'✋ ':'')+stopName(j)).join(' › '),[['Start service','runLine28('+args+')'],['Timed departure','timed32('+args+')'],['Reverse route','lineMenu28('+i+','+!reverse+','+hails+')'],['Extra pickups · '+(hails?'On':'Off'),'lineMenu28('+i+','+reverse+','+!hails+')'],['Back','busMenu28()']])
}
function runLine28(i,reverse,hails=true){
 if(state.trip||reserved24(modelID())||freight9())return busMenu28()
 let p=linePlan28(i,reverse,hails);accept9(p.origin,p.goal,p)
}
function board28(r,c){
 const n=c.index,end=c.order.length-1
 r.pass28=(r.pass28||[]).filter(j=>j>n)
 const room=car().load-r.pass28.length,k=min(room,r.serviceQueue39?.index===n?r.serviceQueue39.board:lineBoardForecast39(r,c))
 let charge=0
 for(let j=0;j<k;j++){
 const to=min(end,n+1+(j*5+n*7+c.line28)%min(5,end-n))
 let fare=15+Math.ceil(c.legs.slice(n,to).reduce((a,b)=>a+b,0)/1000)*4
 r.manifest.push([r.goal,c.order[to],fare]);r.tickets+=fare;charge+=fare;r.pass28.push(to)
 }
 r.onboard28=r.pass28.length;c.count=r.onboard28;c.gross+=charge;r.gross=c.gross;r.ann28=null
 r.lastBoard28=k;r.lastFare28=charge
}
function airport28(){
 if(state.trip)return panel('Airport transfers',L('Use an idle profile for airport transfers. You can also take local requests in a parked taxi.','विमानस्थल सेवाका लागि खाली प्रोफाइल छान्नुहोस्।'),[['Resume','start()'],['Profiles','profiles()'],['Back','hub10()']])
 if(!taxi22(modelID()))return panel('Airport transfers',L('Choose a taxi for passenger transfers.','ट्याक्सी छान्नुहोस्।'),[['Valley taxi','choose9(11);airport28()'],['Metro EV','choose9(13);airport28()'],['Back','hub10()']])
 const home=first27+15
 offers21=[38,49,120,155].map((n,j)=>{
 let origin=j%2?first27+n:home,goal=j%2?home:first27+n
 let distance=Math.round(path27(...junctions[lots[origin].id],lots[goal].id).distance+60)
 let c=offersDecor22({home:origin,taxi21:true,origin,goal,guest:(j+state.done)%names21.length,count:min(car().load,j+1),order:[origin,goal],index:0,distance},0,j)
 c.air28=true;c.transfer22=j%2?hotels28.get(n)+' → TIA':'TIA → '+hotels28.get(n);c.gross+=90;c.limit+=90
 return c
 })
 list21()
}
function sights28(){
 grid('Kathmandu · Landmarks',L('Start at the approach bay. Locations and architecture are approximate.','नजिकको बिसौनीबाट सुरु गर्नुहोस्।'),site28.map((j,k)=>[stopName(j+first27),'go27('+j+','+site28[(k+1)%site28.length]+')']).concat([['Back','valleyMenu27()']]))
}
function credits28(){
 panel('Map credits','© OpenStreetMap contributors · ODbL 1.0<br>www.openstreetmap.org/copyright<br>Geofabrik Nepal · 18 Dec 2026 UTC<br>Mapzen terrain · USGS SRTM<br>Poly Haven · Rob Tuytel, Dimitrios Savva, Amal Kumar & Charlotte Baglioni<br>Offline, simplified game routes. Use real navigation for travel. Source database and credits are in assets/osm28.js, footprints29.js, compact30.js, compactLots30.js and MAP-LICENSE.txt. Mapped footprints use simulated façades. Heritage references: UNESCO Kathmandu Valley World Heritage Site (list/121) and Nepal Tourism Board. Route research: Nepal Department of Roads and the JICA urban transport study. Maps are compressed and representative; no live navigation or photographic replicas.',[['Back','valleyMenu27()']])
}
function galaxy28(){
 if(window.safe11)return notice('Compatibility mode is active')
 Object.assign(state,{quality:3,eco:0,flag19:true,adapt:1,fps:2,density:3,city28:true,galaxy28:true})
 scale19=.85;quality();resize19();save();console22()
}
function hud28(){
 const r=tr,c=r.contract
 if(r.x<1100)return
 const {e,s}=nearest28(r.x,-r.s)
 let [en,np]=streets28[e.street]||[]
 let name=e.ring27?ringName33(e,s,r):L(en||np,np||en)
 if(!name)name=e.narrow?L('Local lane','गल्ली'):L('Valley road','उपत्यका सडक')
 if(r.deck29)name=r.deck29===1?'Kalanki · Underpass':'Gwarko · Flyover'
 if(!r.trafficMsg&&!walking&&!r.pump11&&!r.check15&&!r.failed&&!c?.taxi21&&!r.handling){
 if(school28()&&schoolZone28(r.x,-r.s))name+=' · '+L('School zone','विद्यालय क्षेत्र')
 if(c?.requests28?.includes(r.goal))name='✋ '+L('Request stop','अनुरोध बिसौनी')+' · '+stopName(r.goal)
 show('routeHint',true);$('routeHint').textContent=name+(e.i%23===1&&e.l>119&&!e.narrow&&abs(s-e.l*.5)<60?' · Roadwork':'')
 }
 if(c?.line28){
 const goal=r.goal-first27,delta=dist8(r.x,-r.s,lots[r.goal].x,lots[r.goal].z)
 if(r.loaded&&r.waypoint==null&&delta<(short30?74:160)&&r.ann28!==c.index&&state.staff20!==false&&!r.handling){
 if(talk20(crewCalls28.has(goal)?'line28_'+goal:'arrive'+c.index%3,4))r.ann28=c.index
 }
 if(c.due32||c.depart39)timeHud32(r,c)
 $('condition').innerHTML+='<br>L'+c.line28+' · '+(c.index+1)+'/'+c.order.length+' · '+money(r.tickets)
 if(r.handling)$('dest').textContent=stopName(r.goal)+' · '+Math.ceil(r.handling)+'s'
 }
 if(r.clock>(r.dip28||0)&&abs(r.v)>2)for(let tile of active28.values())for(let [x,z] of tile.holes){
 if(dist8(r.x,-r.s,x,z)<1.62){r.dip28=r.clock+.45;r.shock=.085;r.bounceSpeed=-.46;noise17(.22,.083,244);buzz9(20);return}
 }
}
let conductor28,boarders28=[]
function crew28(t,m){
 if(!isWorld()||!tr?.contract||freight9()||mode!=='drive'){
 if(conductor28)conductor28.visible=false
 for(let o of boarders28)o.visible=false
 return
 }
 const r=tr,c=r.contract,h=r.handling||0,q=car(),bus=state.k===1
 if(!conductor28){
 conductor28=stock28(0,town8,0,0,0)
 for(let j=0;j<4;j++)boarders28.push(stock28(j,town8,0,0,0))
 }
 const door=-q.l/2+(bus?.86:2.05),end=c.index===c.order.length-1
 const place=(o,x,y,z)=>o.position.copy(m.position).add(new V(x,y,z).applyAxisAngle(new V(0,1,0),r.yaw))
 conductor28.visible=!!c.line28&&(!!h||bus&&cam!==1)
 conductor28.scale.setScalar(bus?.94:.89)
 place(conductor28,h?-q.w/2-1.18:-.42,h?.01:.91,door+1.11)
 conductor28.rotation.y=r.yaw+(h?-pi/2:.24)
 conductor28.children[3].rotation.x=h?-1.17+.45*sin(t*.008):-.42
 conductor28.children[4].rotation.z=.28+.18*sin(t*.006)
 fare32(r,c,m,t,door,bus);if(h)for(const p of [...riders10,...queues15])p.visible=false
 const plan=h>0?(r.serviceQueue39||servicePlan39(r,c)):null;
 for(let [j,o] of boarders28.entries()){
 const a39=plan&&boardActor39(j,plan,h,r.span32||(c.line28?4.5:2.6));
 o.visible=!!a39;
 if(!a39){if(typeof boardingLuggage53==="function")boardingLuggage53(o,j,a39,t);continue;}
 const {a,leaving}=a39;
 if(typeof passengerDoorPose48==='function')place(o,...passengerDoorPose48(a,q.w,bus?.92:.47,door,j))
 else place(o,-q.w/2-4.13-j*.91+(4.55+j*.91)*a,(bus?.92:.47)*smooth26((a-.74)/.26),door-(1-a)*(.73+j*.52))
 o.rotation.y=r.yaw+(leaving?-1:1)*pi/2
 stride10(o,t*.012+j);if(typeof boardingLuggage53==="function")boardingLuggage53(o,j,a39,t)
 }
}
// Vehicle-specific trim. Each wheel is already articulated independently.
function details28(r,s){
 const {truck,bus,van,w,f,d,belt,top,i}=s,id=modelID(),g=r.parts,chrome=0xadb5b5,ink=0x24282a
 for(let a of [-1,1]){
 if(truck){
 const y=id===3?1.24:1.09,z=f+(id===3?2.4:1.26)
 for(let k=0;k<2;k++){
 box(ink,a*(w-.025),.64+k*.173,z,.23,.063,.671)
 for(let j=0;j<5;j++)box(chrome,a*(w+.079),.668+k*.173,z-.253+j*.121,.045,.024,.066)
 }
 box(chrome,a*(w+.021),y+.393,z+.245,.047,.36,.044)
 }else if(bus){
 for(let j=0;j<4;j++){
 const z=f+2.25+(j+.5)*(d*2-3.19)/4
 box(ink,a*(w+.022),1.02,z,.032,.077,.231)
 box(chrome,a*(w+.041),1.026,z,.017,.035,.166)
 for(let k=0;k<4;k++)box(0x434649,a*(w+.012),.79+k*.037,d-.606,.036,.023,.747)
 }
 }else{
 const z=d*.64
 box(chrome,a*(w+.015),.46,z*.21,.031,.044,d*1.16)
 if(van)box(ink,a*(w+.018),belt-.125,z-.32,.029,.035,d*.83)
 }
 }
 mesh16(g,'chrome12')
 if(truck&&[2,3,19,22].includes(id)){
 const gate=r.flap
 for(let a of [-1,1]){
 let P=a*w*.69
 for(let j=0;j<7;j++){
 const u=(j-3)*.071
 box([0xe43827,0xf6bc29,0x148878,0x1754a6][(j+id)%4],P+u,-1.045,.143,.076,.076,.03,pi/4)
 }
 for(let j=-1;j<=1;j++){
 const z=P+j*.062
 line16(ink,[z,-1.23,.13],[z,-1.52,.13],.022)
 part(cone,j===0?0xe8a23a:0xb6271d,z,-1.55,.13,.071,.165,.071)
 }
 }
 mesh16(gate,'paint12')
 }
 if(generating24)return
 for(let {wheel,a,R} of r.rollers){
 for(let j=0;j<24;j++){
 const p=j*pi/12
 box(0x222322,a*.081,R*.993*cos(p),R*.993*sin(p),.094,.014,.034,0,0,p)
 }
 mesh16(wheel)
 }
}
const pedals28=[],boot28=group16(pod22)
function panelWork28(mid,y,R,wide,top){
 if(!pedals28.length){
 for(let i=0;i<3;i++){
 let g=group16(pod22);pedals28.push(g)
 box(0x585959,0,-.062,-.045,.022,.117,.03)
 box(0x171b20,0,-.111,0,i===2?.078:.103,.119,.027)
 for(let j=0;j<4;j++)box(0x7e8182,0,-.067-j*.026,.017,i===2?.059:.079,.007,.009)
 mesh16(g)
 }
 for(let j=0;j<5;j++)box(j%2?0x252c33:0x131617,0,j*.019,0,.26-j*.031,.023,.088)
 mesh16(boot28)
 }
 const r=tr,ev=[8,13,23].includes(modelID()),heavy=heavy17(),gear=driveGear()
 const g=r.rev?0:parseInt(gear.slice(1))||0
 const shift=clamp((performance.now()-grab22)/530,0,1),kick=sin(shift*pi)
 boot28.position.set(mid-.746,-1.039,0);boot28.scale.x=heavy?1.22:.84
 shifter22.rotation.x=ev?.18:(g%2?.17:-.18)+kick*.28
 shifter22.position.x+=ev?0:(Math.floor((g-1)/2)-1)*.061*(1-kick)
 shifter22.scale.y=ev?.69:state.k===2?1.26:state.k===1?1.09:.97
 for(let [i,o] of pedals28.entries()){
 o.visible=i>0||!!state.gears&&!ev
 let amount=i===0?+!!keys.clutch:i===1?(keys.brake||padBrake?padBrake?padLevel9[1]:pedals9.brake:0):cruise?1:keys.gas||padGas?padGas?padLevel9[0]:pedals9.gas:0
 o.position.set(mid-.54+i*.129,-.806,-.007)
 o.rotation.x+=(-.18-amount*.88-o.rotation.x)*.24;o.rotation.z=i===2?.1:0
 }
}
function frame28(t,m){
 crew28(t,m)
 if(!isWorld())return
 if(tr.x>=1160){

 if(!state.eco&&state.weather22!==false){
 const s=.5+.5*sin(tr.x*.012-tr.s*.018+tr.clock*.065)
 sun.intensity*=1-.21*s*s*(.52+.48*wet())
 }
 if(autoSchedule39(tr))sky.material.uniforms.east10.value=cos((scheduleHour39(tr)-12)*pi/12)
 if(tr.x>14200)sky.material.uniforms.bend18.value=clamp((tr.x-east28)*.000008,-.088,.088)
 }
}

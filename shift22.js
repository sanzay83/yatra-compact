let remote22=false,run22=false,inside22=false,raw22=0,prev22=0
const nearDoor22=()=>abs(walkX-car().w/2)<1.3&&abs(walkZ+car().l*.28)<1.44
const unpaid22=()=>isWorld()&&!tr.contract&&taxi22(modelID())
function change22(k,cmd){
 state[k]=state[k]===false;save();cmd()
}
function console22(){
 const play=mode!=='menu'
 show('cabTools',false)
 if(mode==='drive'){pause()}
 const toggle=(k,n)=>[n+' · '+(state[k]===false?'OFF':'ON'),'change22(\''+k+'\',console22)']
 const rows=[
  ['Graphics & traffic','renderMenu31()'],['Steering & tilt','controlMenu31()'],['Samsung Galaxy · Adaptive 60','galaxy28()'],toggle('city28','Valley street life'),toggle('fan26','Cabin fan'),['Seat depth · '+(['Normal','Forward','Back'][state.depth26||0]),'cycle26(0)'],['Truck horn · '+tunes31[state.music31||0],"setting31('music31',5,console22)"],['Stock melody · '+(state.tune26||'By model'),'cycle26(1)'],
  toggle('dashGPS22','Dashboard GPS'),toggle('gloves22','Driver hands'),toggle('decor22','Dashboard charm'),
  toggle('weather22','Cloud shadows'),toggle('sound22','Street sounds'),
  ['Calibrate tilt','state.zero22=raw22;state.gyro=1;save();console22()'],
  ['Reset tilt centre','state.zero22=0;save();console22()'],
  ['Ultra · 60 FPS','performance22(2)'],['Ultra · 90 FPS','performance22(3)'],['Battery · 30 FPS','performance22(0)'],
  ['Jacket · '+['Teal','Blue','Maroon','Khaki'][state.coat22||0],'coat22()']
 ]
 if(play){
  rows.unshift(['Fold mirrors · '+(tr.fold22?'ON':'OFF'),'tr.fold22=!tr.fold22;save();console22()'],
    ['Cab light · '+(tr.cab22?'ON':'OFF'),'tr.cab22=!tr.cab22;save();console22()'])
  if(modelID()===20)rows.unshift(['Siren · '+(tr.siren22?'ON':'OFF'),'tr.siren22=!tr.siren22;save();console22()'])
 }
 rows.push([L('Back','फर्कनुहोस्'),'return32()'])
 grid(L('Driver console','ड्राइभर प्यानल'),'Hold the phone in landscape at your usual driving angle to calibrate. Frame rates are targets.',rows)
}
function performance22(rate){
 if(rate===2||rate===0)return preset31(rate?2:0)
 state.quality=rate?3:1;state.fps=rate;state.eco=rate?0:1;state.adapt=1;state.flag19=!!rate;save();quality();console22()
}
function coat22(){
 state.coat22=((state.coat22||0)+1)%4
 if(walker21){
  walker21.actor.removeFromParent()
  walker21.actor.traverse(o=>{if(!o.geometry)return;o.geometry.dispose();if(o.material.map&&o.material.map!==softShadow){o.material.map.dispose();o.material.dispose()}})
  walker21=null
 }
 save();console22()
}
function life22(){
 if(!walking)return
 walkDrive=turnWalk=0;keys={};mode='pause';mute();syncRadio13()
 const at=atPump(),id=isWorld()?terminal9():-1
 let rows=[['Vehicle inspection','life22detail()']]
 if(state.k===1)rows.push([inside22?'Return to kerb':'Walk the aisle','aisle22()'])
 if(state.k===2)rows.push(['Sleep in cab','break26(0)'])
 if(at||id>=0||tea26())rows.push(['Khaja ghar','diner26()'])
 if(at)rows.push(['Fill 10%','visit22(0)'],['Repair · NPR 100','visit22(1)'],['Wash vehicle','visit22(2)'],['Tea & momo · NPR 45','visit22(3)'],['Lodge rest · NPR 120','visit22(4)'])
 rows.push(['Back to driver','resume()'])
 grid('Driver stop',line('Location',id>=0?stopName(id):at?'Fuel station':'Roadside')+line('Cash',money(state.cash))+(at?'':'Park at a terminal or fuel station to eat, rest or service the vehicle.'),rows)
}
function life22detail(){
 panel(modelName(modelID()),line('Fuel',Math.round(tr.fuel)+'%')+line('Damage',Math.round(tr.damage)+'%')+line('Tyres',Math.round(tr.tyre)+'%')+line('Brake heat',Math.round(tr.heat11)+'°C')+line('Fatigue',Math.round(tr.tired11)+'%'),[['Back','life22()']])
}
function aisle22(){
 inside22=!inside22;walkX=inside22?0:-car().w*.5-.78;walkZ=inside22?car().l*.5-1.88:-car().l*.5+1.92
 walkYaw=0;resume()
}
function visit22(i){
 if(!walking||!atPump())return
 const cost=[0,100,0,45,120][i]
 if(state.cash<cost)return panel('Driver stop','Insufficient balance',[['Back','life22()']])
 state.cash-=cost
 if(i===0){let add=min(10,100-tr.fuel);tr.fuel+=add;tr.replenished+=add}
 if(i===1){tr.damage=0;tr.tyre=100;tr.flat=false;tr.brakeWear=0;tr.gearWear13=0;tr.temp=68;tr.failed=false;tr.engine=true}
 if(i===2){tr.mud13=0;tr.rinse17=3}
 if(i===3){tr.hunger15=0;tr.tired11=max(0,tr.tired11-20)}
 if(i===4){tr.tired11=0;tr.fatigue=0;tr.heat11=35;tr.clock+=60}
 save();resume();notice(['Fuel added','Repairs complete','Washed','Tea break','Rested'][i])
 if(i===3&&state.audio&&state.voice)talk20('rest22',2,true)
}
function fleetMenu22(){
 if(state.trip)return choose(0)
 grid('Fleet • 24','Choose a vehicle. Use Special work to start its service.',catalogue.map((v,j)=>[String(j+1).padStart(2,'0')+' · '+modelName(j)+' · '+role24[j]+(seats24[j]?' • '+seats24[j]:''),'choose9('+j+');closePanel()']).concat([['Back','hub10()']]))
}
function duty22(){
 if(state.trip)return busy32()
 let i=modelID()
 if(taxi22(i))return rides21()
 const duties={9:[26,6,'School bus · 30 seats'],14:[0,2,'Tourist shuttle'],15:[26,9,'Intercity express'],17:[19,20,'Farm delivery'],18:[2,0,'Night sleeper'],19:[18,11,'Construction haul'],20:[20,13,'Emergency transfer'],21:[15,6,'School run']}
 if(!duties[i])return board9()
 const [a,b,title]=duties[i],q=quote9(a,b)
 panel(title,stopName(a)+' → '+stopName(b)+' · '+money(q.gross),[['Start shift','service22('+a+','+b+')'],['Back','hub10()']])
}
function service22(a,b){
 if(state.trip)return
 const c=quote9(a,b);c.order=[a,b];c.service24=true
 if(modelID()===18)state.time=2
 if(modelID()===20)c.deadline11=90+Math.round(c.distance/7)
 accept9(a,b,c);if(modelID()===20)tr.siren22=true;save()
}
function phone22(){
 if(!unpaid22()||walking)return
 if(abs(tr.v)>.2)return notice('Stop to view requests')
 pause();remote22=true;rides21()
}
function back22(){if(remote22){remote22=false;resume()}else closePanel()}
function offersDecor22(c,j,k){
 const n=c.origin>=first27?[null,first27+15,first27+38,first27+120][j]:j===1?15:j===2?2:j===3?20:null
 if(n!=null&&n!==c.origin){
  c.goal=n;c.order[1]=n;c.transfer22=n===15||n===first27+15?'Airport':c.origin>=first27?'City':'Hotel'
  c.distance=Math.round(route8(...junctions[lots[c.origin].id],lots[n].id).distance+125)
 }
 const night=state.time===2||state.time===3&&tr?.clock%360>120&&tr?.clock%360<240
 c.period22=night?'Night':state.time===1?'Peak':'Day'
 c.pay22=k%2?'Wallet':'Cash'
 c.gross=10*Math.round((149+c.distance*.46+(c.transfer22?90:0))*(night?1.35:state.time===1?1.2:1)*(modelID()===13?1.24:1)/10)
 c.limit=c.gross+10*(1+k%4)
 return quote31(c,k)
}
function portrait22(c){
 const tint=['#9a4c38','#1f736e','#56558e','#496180'][c.guest%4]
 return '<svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="'+tint+'"/><path d="M7 34 Q20 16 33 34Z" fill="#c3d7d4"/><ellipse cx="20" cy="17" rx="9" ry="11" fill="#d99b73"/><path d="M10 17Q10 1 22 6Q31 6 30 16L19 11Z" fill="#251f20"/><path d="M16 17h2m4 0h2m-7 5q3 2 6 0" stroke="#492f29" fill="none"/></svg>'
}
function total22(days){
 return (state.ledger22||[]).filter(o=>o.day>Math.floor((Date.now()+20700000)/86400000)-days).reduce((a,b)=>a+b.amount,0)
}
function receipt22(row,c){
 row.pay22=c.pay22||'Cash';row.transfer22=c.transfer22
 const day=Math.floor((Date.now()+20700000)/86400000)
 state.ledger22=(state.ledger22||[]).filter(o=>o.day>day-7)
 let item=state.ledger22.find(o=>o.day===day)
 if(item)item.amount+=row.net
 else state.ledger22.push({day,amount:row.net})
}
function sim22(dt){
 const r=tr
 if(unpaid22()&&r.clock>=(r.ping22??8)){
  r.ping22=r.clock+55;page21++;notice('Yatra Taxi • New request');tone(783,.16,.061);talk20('ride22',2)
 }
 if(state.audio&&r.siren22&&r.engine&&r.clock>=(r.beep22||0)){
  r.beep22=r.clock+.39;tone((r.clock*2.5|0)%2?740:994,.365,.078)
 }
 if(state.sound22!==false&&state.audio&&isWorld()&&r.clock>=(r.nextNoise22??5)){
  r.nextNoise22=r.clock+6+rand()*6
  const near=shuttles.some(a=>a.active&&dist8(r.x,-r.s,a.x,a.z)<27)
  if(near){tone(367,.112,.019);tone(461,.107,.017)}
  else if(state.weather===2&&!r.warn22){r.warn22=true;talk20('wind22',2)}
  else if(state.time!==2){tone(2250,.074,.009);tone(2610,.142,.006)}
 }
}
function hud22(){
 show('job22',!walking&&unpaid22()&&!tr.handling)
 $('job22').textContent=tr.ping22?'● Rides':'Taxi'
}
function render22(t,m){
 const world=isWorld()
 if(world)neighbourhood22()
 if(mode==='menu'||!tr){show('flash22',false);return}
 const r=tr
 if(cab.visible){
  if(r.cab22){dash21.material.color.setRGB(.91,.755,.58);leather21.material.color.setRGB(.88,.715,.55)}
  for(const {body} of mirrors)body.visible=!r.fold22
 }
 let storm=state.weather===4&&!state.eco
 const f=(r.clock+11)%29
 show('flash22',storm&&f<.29)
 if(storm&&f<.29){$('flash22').style.opacity=.14*(1-f/.29);sun.intensity+=1.85}
 if(!state.eco&&state.weather!==0&&state.weather22!==false){
  sun.intensity*=.87+.117*sin(.24*r.clock+r.x*.018)
  scene.fog.density=max(scene.fog.density,.0028+wet()*.0019+.00042*sin(.19*r.clock+r.s*.011))
 }
 if(state.time===1||state.time===3)sun.color.g*=.94
 if(cam===0&&!walking&&!photo&&!boarding&&mode==='drive'&&abs(r.v)>1){
  camera.rotation.z+=clamp(-r.roll*.23,-.034,.034)
  camera.rotation.x-=.006*abs(r.steer)
 }
 sky.material.uniforms.travel22.value=state.weather22===false||state.eco?0:r.clock;prev22=t
}
function ledger22(){
 panel('Taxi earnings',line('Completed rides',state.rides21||0)+line('Today',money(total22(1)))+line('Last 7 days',money(total22(7)))+state.log.filter(o=>o.taxi21).slice(0,6).map(o=>line(guest21(o)+' · '+(o.pay22||'Cash'),money(o.net))).join(''),[['Back','hub10()']])
}

let pedals9={gas:1,brake:1},padLevel9=[1,1],lastBuzz9=0
function buzz9(ms){
 if(!state.haptic||performance.now()-lastBuzz9<290)return
 lastBuzz9=performance.now()
 try{if(window.YatraTouch)YatraTouch.pulse(ms);else navigator.vibrate?.(ms)}catch{}
}
function pressure9(id,e){
 if(id!=='brake'&&id!=='gas')return
 let b=$(id).getBoundingClientRect()
 pedals9[id]=clamp((b.bottom-e.clientY)/b.height*1.24,.18,1)
 $(id).style.setProperty('--pressure',Math.round(pedals9[id]*100)+'%')
}
function release9(id){
 if(id==='brake'||id==='gas'){pedals9[id]=1;$(id).style.removeProperty('--pressure')}
}
function advanced9(){
 const toggle=(key,a,b)=>[L(a,b)+' · '+(state[key]?L('On','चालु'):L('Off','बन्द')),'state.'+key+'=!state.'+key+';save();advanced9()']
 grid(L('Handling & world','नियन्त्रण र संसार'),L('Slide up on a pedal for more pressure.','बढी दबाबका लागि माथि तान्नुहोस्।'),[
 [L('Steering','स्टेयरिङ')+' · '+[70,100,130,160][state.sense]+'%','state.sense=(state.sense+1)%4;save();advanced9()'],
 [L('Centering','केन्द्रमा फर्कने')+' · '+L(['Soft','Normal','Fast'][state.center],['सुस्त','सामान्य','छिटो'][state.center]),'state.center=(state.center+1)%3;save();advanced9()'],
 [L('Traffic','ट्राफिक')+' · '+L(['Off','Light','Normal','Busy'][state.density],['बन्द','कम','सामान्य','धेरै'][state.density]),'state.density=(state.density+1)%4;save();advanced9()'],
 toggle('haptic','Haptics','कम्पन'),toggle('simple','Minimal HUD','कम विवरण'),toggle('incidents','New trip incidents','नयाँ यात्रा घटना'),toggle('vibration','Engine vibration','इन्जिन कम्पन'),
 [L('Back','फर्कनुहोस्'),'options()']])
 $('hud').classList.toggle('minimal9',!!state.simple)
}
function garage9(){
 const i=modelID(),v=catalogue[i]
 present9();cache11()
 $('page').textContent=String(i+1).padStart(2,'0')+' / '+catalogue.length
 $('job').querySelector('h2').textContent=modelName(i)
 if(!state.trip?.network)$('job').querySelector('p').textContent=payload9()+' · '+money(offer())
 if(state.trip?.contract)$('job').querySelector('p:nth-of-type(2)').textContent=money(state.trip.gross)
 $('job').querySelector('small').textContent=(state.trip?.contract?L('IN TRANSIT','यात्रा जारी'):freight9()?L('FREIGHT','मालवाहक'):L('PASSENGER','यात्रु'))+'   /   '+car().l+' m'
 $('contracts9').textContent=L('Terminal jobs','टर्मिनल काम')+'   ↗'
 $('showroom9').textContent=L('Showroom','शोरुम')
 $('tourName').textContent=modelName(i)+'  ·  '+payload9()
 $('back9').textContent=L('Back','फर्कनुहोस्')
 $('go').textContent=state.trip?L('Resume drive →','जारी राख्नुहोस् →'):L('Route shift →','मार्ग यात्रा →')
 show('contracts9',!state.trip)
 show('rides21',!state.trip);$('rides21').textContent=L('Yatra Taxi','यात्रा ट्याक्सी')
 if(!state.trip&&i===11)$('job').querySelector('p').textContent=payload9()+' · '+L('Fares by offer','सहमतिको भाडा')
 $('hud').classList.toggle('minimal9',!!state.simple)
}
function showroom9(on){
 showroom=on;zoom9=1;elevation9=0
 document.body.classList.toggle('tour9',on);show('tour9',on)
 if(!on)orbit=.73
}
function physical9(r,dt){
 let mass=r.loaded?min(1,car().load/(freight9()?14:48)):0
 const force=r.steer*abs(r.v)*.018+(r.yawRate||0)*r.v*.018
 r.shiftLoad+=(clamp(-force,-.17,.17)*mass-r.shiftLoad)*dt*3.5
 if(modelID()===5){
 const dyaw=(r.yaw-(r.prevYaw??r.yaw))
 r.hitch=clamp((r.hitch||0)-Math.atan2(sin(dyaw),cos(dyaw))-dt*r.v*sin(r.hitch||0)/7.1,-1.28,1.28)
 trailer13(r,dt);r.prevYaw=r.yaw
 if(isWorld()){
 for(let s of [2,5,8,10]){
 const x=r.x+sin(r.yaw)*1.39+sin(r.yaw+r.hitch)*s,z=-r.s+cos(r.yaw)*1.39+cos(r.yaw+r.hitch)*s
 if(blockers.some(b=>abs(x-b.x)<b.w+.98&&abs(z-b.z)<b.d+.98)||dist8(x,z,0,0)<13){
 damage8(abs(r.v),sin(r.yaw),cos(r.yaw));r.v*=.62;r.hitch*=.975;break
 }
 }
 }
 }
}
const stick9=new T.Group();cab.add(stick9)
stick9.position.set(-.268,-.396,-.602)
part(cyl,0x829299,0,.084,0,.022,.17,.022)
part(rock,0x232933,0,.18,0,.057,.069,.057)
box(0xeab954,0,.197,.02,.029,.007,.008)
batch(stick9)
const spray9=new T.Group();scene.add(spray9)
for(let s of [-1,1])for(let i=0;i<100;i++)part(rock,0x9aacb5,s*(1+rand()*.65),rand()*.45,rand()*3,.047,.036,.15)
let drops9=batch(spray9)
drops9.material=new T.MeshBasicMaterial({color:0xcfe4ef,transparent:true,opacity:.41,depthWrite:false})
function render9(t,m){
 pose9(t)
 let active=mode!=='menu'
 spray9.visible=active&&wet()>.6&&abs(tr.v)>4&&cam!==1
 if(spray9.visible){
 spray9.position.copy(m.position).add(new V(0,.29,car().l*.33+(t%121)*.004).applyAxisAngle(new V(0,1,0),tr.yaw))
 spray9.rotation.y=tr.yaw;spray9.scale.y=min(3,abs(tr.v)/6)
 }
 if(!active)return
 stick9.visible=true
 stick9.rotation.z+=((tr.rev?-.35:(2-Math.ceil(tr.gear/2))*.24)-stick9.rotation.z)*.2
 stick9.rotation.x+=((tr.gear%2?-.33:.25)-stick9.rotation.x)*.22
 if(photo||walking)return
 if(cam===3)film19(t,m)
 if(tr.rev&&cam===1){
 let a=tr.yaw+(tr.hitch||0)
 camera.position.copy(m.position).add(new V(0,car().h*.87,car().l/2+.13).applyAxisAngle(new V(0,1,0),tr.yaw))
 if(modelID()===5)camera.position.copy(m.position).add(new V(0,0,1.39).applyAxisAngle(new V(0,1,0),tr.yaw)).add(new V(0,3.74,9.7).applyAxisAngle(new V(0,1,0),a))
 camera.rotation.set(-.31,a+pi,0,'YXZ');cab.visible=false
 }
 if(tr.engine&&cam===1&&state.vibration&&![8,13,23].includes(modelID()))camera.position.y+=sin(t*.154)*.004
}

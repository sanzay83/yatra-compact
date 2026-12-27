'use strict';
const $=id=>document.getElementById(id),show=(id,yes)=>$(id).hidden=!yes
const profile=Number(localStorage.driverSlot||0)
let state={tuner22:1,tuner21:1,wheel11:1,alpha11:1,view11:1,trim11:0,art11:0,roof11:0,lift11:1,pipe11:0,eco:0,serviceLog:[],badge10:0,kit10:0,clean10:0,pass10:0,variant:0,sense:1,center:1,density:2,simple:0,incidents:1,haptic:1,vibration:1,region:0,free:false,special:false,firm:"",xp:0,rep:75,mirror:0,gyro:0,hill:1,adapt:1,cross:false,seats:[0,0,0],layout:{},wraps:[{},{},{}],fov:57,horn:0,voice:true,voice20:0,voiceLang36:"ne",voiceChoice40:{},loud20:85,chat20:true,gps20:true,staff20:true,fps:2,monitor:0,quality:2,gears:0,owned:[null,null,null],log:[],time:3,express:false,weather:0,manual:0,auto:0,wheel:0,long:false,cash:0,k:0,ne:false,audio:true,trip:null,done:0},mode='menu',tr,cam=0,keys={},warning=0,lastSave=0
setupBack32()
read10();if(globalThis.yatraBasic63)initBasic63();initCareer35(!!localStorage[slotKey(profile)]||rescued10);loadScale30();init19();if(state.trip?.osm28&&!state.trip.layers29)state.trip.prior29=true;if(state.trip?.network&&!state.trip.osm28)state.trip.legacy27=true;if(window.safe11){state.eco=1;state.adapt=0;state.quality=0;state.density=min(state.density,1)}
while(state.wraps.length<catalogue.length)state.wraps.push({})
while(state.owned.length<catalogue.length)state.owned.push(null)
const L=(a,b)=>state.ne?b:a,car=()=>variantSpecs[modelID()],target=()=>lesson?lessons[stepNo][0]:nextStop()
function save(){if(lesson)return;if(globalThis.yatraBasic63&&state.trip){state.trip.fines=0;state.trip.owner=false;}if(typeof sandboxFunds48==="function")sandboxFunds48();try{if(typeof capturePanels50==="function")capturePanels50(state.trip);persistSchedule39();write10()}catch(e){notice(L('Storage unavailable','भण्डारण उपलब्ध छैन'))}}
function refresh(){
 document.documentElement.lang=state.ne?'ne':'en';$('speedUnit').textContent=L('km/h','किमि/घ')
 $('menu').querySelector('small').textContent=L('NEPAL   /   4.11.0   •   NEPAL TRANSIT','नेपाल   /   ४.११.०   •   हिमालय')
 $('photoTools').title=L('Drag to orbit • Tap the eye to hide controls','घुमाउन तान्नुहोस् • नियन्त्रण लुकाउन आँखा थिच्नुहोस्')
 setWorld();$('dispatch').textContent=L('Routes','मार्ग');const k=state.k,q=car()
 $('job').innerHTML='<small>'+(independent()?L('OWNER CONTRACT','स्वतन्त्र चालक'):L('EMPLOYER SHIFT','चालकको काम'))+' &nbsp; / &nbsp; '+(k+1)+' </small><h2>'+L(['River microbus','Deluxe coach','Cargo truck'][k],['माइक्रोबस','डिलक्स बस','मालवाहक ट्रक'][k])+'</h2><p>'+L(['12 passengers','34 passengers','4 t of rice'][k],['१२ यात्रु','३४ यात्रु','४ टन चामल'][k])+' &nbsp;•&nbsp; '+endpoint()+' m &nbsp;•&nbsp; NPR '+amt(offer())+'</p><p>'+(independent()?L('Before costs • Tap Career for details','खर्च कट्नु अघि • करियर हेर्नुहोस्'):L('Employer covers fuel','इन्धन खर्च रोजगारदाताले तिर्छ'))+'</p>'
 $('job').innerHTML+='<button id="route" onclick="toggleRoute()" '+(state.trip?'disabled':'')+'>'+(state.region?corridorName(state.region)+' · '+endpoint()/1000+L(' km',' किमि'):state.cross?L('Pokhara • 30 km','पोखरा • ३० किमि'):state.express?L('Highland • 15 km','पहाडी यात्रा • १५ किमि'):state.long?L('Valley run • 6 km','उपत्यका • ६ किमि'):L('Local shift','स्थानीय यात्रा'))+(state.trip?'':' ⇄')+'</button>'
 if(state.free||state.special)$('job').querySelector('p').textContent=state.free?L('Free roam · No contract','स्वतन्त्र यात्रा · सम्झौता छैन'):L('Daily express · + NPR 5,000','आजको विशेष · थप रु ५,०००');$('open8').textContent=L('Explore connected map','खुला नक्सा घुम्नुहोस्')
 if(state.trip?.network){$('job').querySelector('p').textContent=mapTitle61(state.trip)+' · '+stopName(state.trip.goal);$('job').querySelector('p:nth-of-type(2)').textContent=L('Free drive','स्वतन्त्र यात्रा');$('route').hidden=true}
 show('open8',!state.trip?.network)
 $('settings').textContent=L('Setup','सेटिङ')
 $('career').textContent=L('Career','करियर');applyPaint();if(modelID()<3)wrapPreview();initUpgrade();$('wallet').textContent=money(state.cash);$('go').textContent=(state.trip?L('Continue shift','जारी राख्नुहोस्'):L('Start driving','चलाउनुहोस्'))+'   →'
 $('page').textContent='0'+(k+1)+'   /   03';$('sound').textContent='♪ '+(state.audio?L('ON','चालु'):L('OFF','बन्द'))
 $('lang').textContent=L('नेपाली','English');$('startFlash').textContent=L('IGNITION •••','इन्जिन सुरु •••');$('help').textContent=L('Controls','नियन्त्रण');$('gas').textContent=L('GAS','ग्यास');$('brake').textContent=L('BRAKE','ब्रेक');$('cam').textContent=L('VIEW','दृश्य')
 fleet.forEach((m,i)=>m.visible=i===k);garage9();dress10();trim11();applyCustom38();
 if(!state.trip&&!state.free&&!routeOK24(modelID(),state.region||0)){
 $('route').textContent=role24[modelID()]+'  ›';$('route').onclick=dispatch24
 $('go').textContent=taxi22(modelID())?'Ride requests':reserved24(modelID())?'Special work':'Choose service'
 }
 routeButton32();$('hub10').textContent=L('My Yatra','मेरो यात्रा');home33();home35();if(typeof sandboxHome48==="function")sandboxHome48();if(globalThis.yatraBasic63)homeBasic63()
}
function toggleLang(){state.ne=!state.ne;refresh();save()}
function choose(n){if(state.trip)return endShiftPrompt45()
 choose9((modelID()+n+catalogue.length)%catalogue.length)}
function endShiftPrompt45(){
 if(globalThis.yatraBasic63)return endBasic63()
 if(!state.trip||!['menu','pause'].includes(mode))return
 panel(L('End current shift?','हालको यात्रा समाप्त गर्ने?'),
 state.trip.free?L('Your current free drive will end. Saved driver progress is kept.','हालको स्वतन्त्र यात्रा समाप्त हुनेछ। सुरक्षित चालक प्रगति यथावत् रहन्छ।'):L('Unfinished work will not be paid. Completed earnings and vehicle ownership are kept. Issued checkpoint fines and tolls still apply.','अधुरो कामको भुक्तानी हुँदैन। पहिलेको आम्दानी र सवारी स्वामित्व यथावत् रहन्छ। जाँच चौकीको जरिवाना र टोल भने तिर्नुपर्छ।'),
 [[L('Keep shift','यात्रा जारी राख्नुहोस्'),mode==='pause'?'main35()':'closePanel()'],[L('End shift','यात्रा समाप्त गर्नुहोस्'),'abandon()']])
}
function abandon(){
 if(!state.trip||!['menu','pause'].includes(mode))return
 persistSchedule39();if(typeof closeTolls49==="function")closeTolls49(state,state.trip);checkpointClose45(state,state.trip);if(typeof capturePanels50==="function")capturePanels50(state.trip);state.trip=null;state.special=false;expireRental41(state);menu()
}
function menu(){cinema60.release();garageDay18.value=1;dusk18.value=0;if(typeof renderToll49==='function')renderToll49(null);remote22=false;showroom9(false);exit8();photoEnd();precision=false;endPractice();restoreDriving();camera.fov=57;camera.updateProjectionMatrix();boarding=0;mode='menu';syncRadio13();keys={};mute();closePanel();for(let id of ['shade','menu','opts','pager','extras'])show(id,true);show('hud',false);show('dash32',false);cab.visible=false;zone.visible=false;refresh();save()}
function panel(title,desc,options){$('panel').scrollTop=0;$('panel').className='';$('panel').innerHTML='<small>YATRA / यात्रा</small><h2>'+title+'</h2><p>'+desc+'</p>'+options.map(([txt,cmd],i)=>'<button class="'+(!i?'gold':'')+'" onclick="'+attr32(cmd)+'">'+txt+'</button>').join('');show('dialog',true);local11()}
function closePanel(){nav32.length=0;if(preview20)quiet20();$('panel').className='';show('dialog',false)}
function guide(){if(globalThis.yatraBasic63)return panel('Driving controls','Hold GAS to accelerate; BRAKE to stop. Steer using arrows or tilt. Use CAM to change views and Menu to pause. Stay on the left.',[['Got it','closePanel()']]);panel(L('Your first shift','पहिलो यात्रा'),L('Hold CLUTCH (Shift) to change gears with −/+ (Q/E). Tap the route to switch jobs. Hold GAS to move. In Auto mode tap once, brake to cancel. Drag the wheel sideways. Use ◀ ▶ to steer and BRAKE to stop. Stay on the left. Stop inside the yellow bay and tap the pickup button. Follow the map to the second bay. Shift into reverse only when stopped.','ग्यास थिचेर अगाडि बढ्नुहोस्। ◀ ▶ ले मोड्नुहोस्। बायाँ लेनमा चलाउनुहोस्। पहेँलो घेरामा ब्रेक लगाएर रोक्नुहोस् र यात्रु वा सामान चढाउनुहोस्। नक्सा हेरेर अर्को बिसौनीमा जानुहोस्।')+'<br><br>W A S D / ↑ ← ↓ → &nbsp; • &nbsp; R &nbsp; • &nbsp; C &nbsp; • &nbsp; Enter',[[L('Got it','बुझेँ'),'closePanel()']])}
let ctx,osc,gain
function initSound(){try{if(!ctx){ctx=new AudioContext();osc=ctx.createOscillator();osc.type='triangle';gain=ctx.createGain();gain.gain.value=0;osc.connect(gain);gain.connect(ctx.destination);osc.start();engineLayers()}ctx.resume()}catch(e){}}
function sound(){state.audio=!state.audio;refresh();save();if(state.audio)initSound();else {quiet20();mute()}}
function mute(){if(gain)gain.gain.value=0;silence32();if(typeof audioSilence46==='function')audioSilence46()}
function start(){
 if(globalThis.yatraBasic63&&!lesson&&!state.trip)return go27(27,155)
 if(!lesson&&!canDrive41()&&!state.trip)return vehicle35(modelID())
 if(!lesson&&!state.trip&&!state.free&&!routeOK24(modelID(),state.region||0))return reserved24(modelID())?work24():dispatch24()
 showroom9(false);
 setWorld();
 initSound();closePanel();for(let id of ['shade','menu','opts','pager','extras'])show(id,false);show('hud',true)
 const freshRoad39=!state.trip;cruise=false;inputMode();tr=state.trip||{...quoteTrip(),s:0,x:X(0)-2.5,yaw:ang(0),loaded:false,fuel:100};upgrade28(tr);if(tr.network){locateTrip61(tr);tr.compact30=short30;tr.scale31=mapScale31;migrate29(tr);select29(tr,!tr.layers29);tr.layers29=true}beginContract(tr);if(!globalThis.yatraBasic63&&rentalFor41(state,modelID())&&!lesson)tr.rental41=true;tr.gear??=1;tr.wheelDist??=0;tr.bounce??=0;tr.bounceSpeed??=0;tr.damage??=0;tr.clock??=0;tr.cool=0;signal='';beams=0;boarding=0;state.trip=tr;startSchedule39(tr);initRoadEvents39(tr,freshRoad39);traffic.forEach((a,i)=>Object.assign(a,{s:tr.s+115+i*184,speed:9,offset:2.45,speedLimit:11+i%4,rain:0}));tr.v=0;tr.rev=false;tr.steer=0;mode='drive';zone.visible=true;keys={};cam=0;warning=0;initSystems();prepareDriver();graphics62.drive();if(isWorld())enter8();start9();start11();startTalk20();syncRadio13();resumeRadio13();save();updateHUD()
}
function pause(){if(mode!=='drive')return;if(walking)leaveCab(true);restoreDriving();mode='pause';syncRadio13();keys={};release9('gas');release9('brake');padGas=padBrake=false;padTurn=look=0;cruise=false;turn=0;document.querySelectorAll('.on').forEach(b=>b.classList.remove('on'));save();mute()
 main35()}

function resume(){closeAtlas8();photoEnd();show('atlas',false);initSound();mode='drive';resumeRadio13();closePanel()}
function recover(){upright10();if(isWorld())return recover8();tr.s=min(tr.s,target());if(tr.fuel<=0){tr.fuel=10;tr.replenished+=10;}boarding=0;tr.x=X(tr.s)-2.5;tr.v=tr.steer=0;tr.yaw=ang(tr.s);tr.rev=false;resume();save()}
function view(){camera19()}
function reverse(){cruise=false;if(mode!=='drive')return;if(abs(tr.v)<.45){tr.rev=!tr.rev;tr.gear=1;tr.v=0}else notice(L('Stop before shifting','पहिले रोक्नुहोस्'))}
function notice(msg){warning=2;$('notice').textContent=msg}
function parked(){if(precision)return precisionStop();return !tr.free&& abs(tr.s-target())<8-car().l*.5&&abs(tr.x-X(tr.s)+2.5)<1.05&&abs(tr.yaw-ang(tr.s))<.33&&abs(tr.v)<.32}
function interact(){
 if(mode!=='drive'||!parked()||tr.free)return
 tickets()
 tr.v=0;tr.rev=false;cruise=false
 if(!tr.loaded){if(!freight9())talk20('door26',4);tr.loaded=true;notice(L('Loaded • Follow the route','अब गन्तव्यतर्फ जानुहोस्'));save();return}
 if(target()<endpoint()){talk20('fare26',4);tr.stage=(tr.stage||0)+1;notice(L('Passengers exchanged • Next stop ahead','यात्रु फेरिए • अर्को बिसौनी अगाडि'));save();updateHUD();return}
 finishContract()
}
for(let id of ['gas','brake','left','right','clutch']){
 let b=$(id);b.onpointerdown=e=>{if(e.cancelable)e.preventDefault();b.setPointerCapture(e.pointerId);pressure9(id,e);autoPress(id);keys[id]=true;b.classList.add('on')}
 b.onpointermove=e=>{if(b.hasPointerCapture(e.pointerId))pressure9(id,e)}
 b.onlostpointercapture=b.onpointercancel=b.onpointerup=()=>{release9(id);keys[id]=false;b.classList.remove('on')}
}
const mapping={ArrowUp:'gas',ArrowDown:'brake',ArrowLeft:'left',ArrowRight:'right',Shift:'clutch',w:'gas',s:'brake',a:'left',d:'right'}
onkeydown=e=>{if(e.target.matches?.('input,textarea,select'))return;if(mode!=='drive')return;e.preventDefault();if(mapping[e.key]){if(!e.repeat)autoPress(mapping[e.key]);keys[mapping[e.key]]=true}
 if(!e.repeat)({r:reverse,c:view,q:()=>shiftGear(-1),e:()=>shiftGear(1),Q:()=>shiftGear(-1),E:()=>shiftGear(1),Enter:board,h:honk,l:lamps,m:fullMap,x:leaveCab,i:ignition,Escape:pause,' ':pause})[e.key]?.()}
onkeyup=e=>keys[mapping[e.key]]=false
onblur=()=>{clearControls34();pause()};document.onvisibilitychange=()=>{if(document.hidden){clearControls34();pause()}}
let map=$('map').getContext('2d')
function updateHUD(){
 gauge33(tr)
 $('gas').classList.toggle('on',cruise||!!keys.gas)
 $('dial').style.transform='rotate('+(-tr.steer*106)+'deg)'
 $('condition').textContent=L('Damage ','क्षति ')+tr.damage+'%'
 if(tr.owner&&!globalThis.yatraBasic63){let costs=expenses(tr);$('condition').textContent+=' • '+money(costs.fuel+costs.repair)}
 incidentHud38(tr)
 $('horn').textContent=L('Horn','हर्न');$('lamp').textContent=L('Lights','बत्ती')
 $('turnL').classList.toggle('active',signal==='L'||!!tr.hazard42);$('turnR').classList.toggle('active',signal==='R'||!!tr.hazard42)
 $('service').textContent=L('Refuel + repair','इन्धन र मर्मत');show('service',atPump()&&abs(tr.v)<.31)
 $('speed').textContent=Math.round(abs(tr.v)*3.6);$('gear').textContent=driveGear();$('rev').textContent=tr.rev?(state.gears?'M1':'D'):'R'
 $('fuel').textContent=L('Fuel ','इन्धन ')+tr.fuel.toFixed(1)+'%'
 if(isWorld()){hud8();tripHud9();hud28();status11();hud15();taxiHud21();hud22();serviceHud31();serviceHud45();scheduleHUD39(tr);lifeHud46(tr);checkpointHUD45(tr);if(typeof careerHUD48==="function")careerHUD48(tr);if(typeof driveHUD48==="function")driveHUD48(tr);if(typeof tollHUD49==="function")tollHUD49(tr);return}
 let gap=target()-tr.s,near=abs(gap)<8
 $('dest').innerHTML='<b>'+L(tr.loaded?'Drop-off':'Pickup',tr.loaded?'गन्तव्य':'सुरु')+' • '+Math.round(abs(gap))+' m</b><br>'+(gap< -3?L('Reverse','पछाडि'):near?L('Stop in yellow bay','पहेँलो घेरामा रोक्नुहोस्'):L('Keep left','बायाँ रहनुहोस्'))
 if(tr.loaded&&target()<endpoint()&&!near)$('dest').innerHTML='<b>'+L('Bus stop','बिसौनी')+' '+((tr.stage||0)+1)+'/'+(remainingStops().length-1)+'</b><br>'+Math.round(abs(gap))+' m'
 let dx=tr.x-X(tr.s)+2.5
 if(near&&abs(dx)>=1.05)$('dest').innerHTML=dx>0?L('◀ Move left','◀ बायाँ'):L('Move right ▶','दायाँ ▶')
 else if(!parked()&&gap*tr.v>0&&abs(gap)<brakingDistance()+abs(tr.v)*.55+1)$('dest').innerHTML='<b style="color:#ffb43d">'+L('BRAKE','ब्रेक')+' • '+Math.round(abs(gap))+' m</b>'
 let distance=stations.find(n=>n>tr.s-9&&n<tr.s+100&&n<target())
 if(distance&&abs(gap)>25)$('dest').innerHTML='<b>'+L('Fuel • ','इन्धन • ')+max(0,Math.round(distance-tr.s))+' m</b><br>'+L('Optional stop','ऐच्छिक')
 if(boarding)$('dest').innerHTML=state.k===2?L('Handling cargo…','सामान सेवा…'):L('Passenger service…','यात्रु सेवा…')
 show('action',parked()&&!boarding&&!tr.dump26);$('action').textContent=tr.loaded&&target()<endpoint()?L('Serve stop','यात्रु चढाउनुहोस्'):tr.loaded?L('Finish shift','यात्रा सक्नुहोस्'):state.k===2?L('Load cargo','सामान राख्नुहोस्'):L('Board passengers','यात्रु चढाउनुहोस्')
 show('notice',warning>0)
 roadHud();newHUD();status11();serviceHud31();serviceHud45();scheduleHUD39(tr);lifeHud46(tr);checkpointHUD45(tr);if(typeof careerHUD48==="function")careerHUD48(tr);if(typeof driveHUD48==="function")driveHUD48(tr);if(typeof tollHUD49==="function")tollHUD49(tr);if(!isWorld()&&!freight9()&&!tr.free&&tr.loaded)$('condition').innerHTML+=' · '+passengers24(tr)+'/'+car().load;map.clearRect(0,0,120,120);map.lineCap='round';map.beginPath()
 let mx=n=>60+clamp((X(tr.s+n)-2.5-tr.x)*1.22,-54,54)
 for(let j=-15;j<100;j+=2)map.lineTo(mx(j),98-j)
 for(let [w,c] of [[17,'#56717a'],[6,'#7ac6b5']]){map.lineWidth=w;map.strokeStyle=c;map.stroke()}
 if(abs(gap)<98){map.fillStyle='#ffb742';map.fillRect(mx(gap)-7,92-gap,14,12)}
 map.fillStyle='white';map.beginPath();map.moveTo(60,84);map.lineTo(50,106);map.lineTo(70,106);map.fill()
}
function tick(dt){
 if(recoverInvalid34(tr))return
 incidentTick38(dt);checkpointTick45(tr,dt);lifeTick46(tr,dt);if(typeof cabinTick48==="function")cabinTick48(tr,dt)
 if(roadsideTick31(dt))return;shiftTick32(dt)
 if(tr.rinse17>0){tr.rinse17=max(0,tr.rinse17-dt);tr.v=0;if(!tr.rinse17)notice("Wash complete");return}
 warning-=dt;if(service26(dt))return;if(tr.pump11>0){tr.pump11=max(0,tr.pump11-dt);if(!tr.pump11)service();return}if(tr.over10){tr.tip10+=dt*4*(Math.sign(tr.tip10)*1.51-tr.tip10);return}if(tr.handling>0){tr.handling-=dt;if(tr.handling<=0)complete9();return}
 if(walking){walkTick(dt);if(typeof audioFrame46==='function')audioFrame46(0,false);return}driverTick(dt);if((tr.door||tr.right11||tr.rear11||tr.baggage32)&&!boarding){tr.v=0;return}
 if(boarding){boarding=max(0,boarding-dt);if(!boarding)interact();return}
 tr.cool=max(0,tr.cool-dt);tr.clock+=dt;stepWeather45(tr,dt);sim22(dt);simulate11(dt);systems(dt);simulate17(dt);let prevS=tr.s
 
 const q=car(),r=tr,prev37={x:r.x,z:-r.s},spd=abs(r.v),th=(keys.gas||padGas||cruise)&&!keys.brake&&!padBrake&&!r.hand&&r.fuel>0&&engineReady()&&r.engine&&!r.failed&&!(heavy17()&&r.air<36&&spd<.15)
 if(keys.brake||padBrake||r.rev)cruise=false
 let input=turn||padTurn||(state.gyro&&performance.now()-lastTilt34<650?tiltInput:0)||(keys.left?1:0)-(keys.right?1:0)
 if(typeof steerWind48==="function")input=steerWind48(r,input,spd);chassis13(r,dt,spd);if(typeof clutchBite50==="function")clutchBite50(r,dt,spd);if(typeof freightMassBias50==="function")freightMassBias50(r,dt);steering13(r,input,spd,dt)
 // Short first gear gives heavy vehicles extra wheel torque below 22 km/h.
 let crawler=!isWorld()&&roadKind===4&&(!state.gears||r.gear===1)?1+1.55*max(0,1-spd/6):1
 let accel=th?engineFactor42(state,modelID(),r)*tyreFactor42(state,modelID(),r)*(cruise?1:padGas?padLevel9[0]:pedals9.gas)*q.acc*(r.lock11&&spd<6&&r.loose11?1.29:1)*torque()*crawler*grip(r.s)*(1+.18*mod(0))*(r.temp>105?.8:1)*(mass13[modelID()][0]/r.mass13)**.43*r.grip13*r.bite13*(1-.004*r.gearWear13)*(1-.004*r.damage)*max(0,1-spd/(r.rev?reverse17():q.top)):0
 let grade=isWorld()?grade8():roadGrade(r.s)
 if(typeof driveMultiplier52==="function")accel*=driveMultiplier52(state,r,lesson);
 if(typeof driveTick48==="function")accel=driveTick48(r,q,grade,spd,th,accel,dt)
 hillClutch34(r,grade,spd,th,accel,dt)
 const resist19=descent19(r,grade,th,spd,dt)
 const brake=keys.brake||padBrake?serviceBrake43(r,spd,padBrake?padLevel9[1]:pedals9.brake):0
 const coast=keys.brake||padBrake?0:th?.08:(typeof driveCoast48==="function"?driveCoast48(r,coast13(r,spd),spd):coast13(r,spd))
 const tireForce=tyre33(r,q,spd,pull26(r,r.engine?accel:0,spd,th&&r.engine),brake,coast,dt)
 let u=clamp(spd+dt*(tireForce-resist19-grade*(7+1.5*load26(r))*(r.rev?-1:1)),0,r.rev?reverse17():q.top)
 u=movement(u,dt,th);if(state.hill&&r.hold>0&&grade>.025&&spd<.15&&accel<grade*7)u=0;if(!isWorld()&&!precision&&abs(r.s-target())<7&&keys.brake&&u<.85)u=0
 if(typeof hillMotion52==="function")u=hillMotion52(r,dt,u,grade,accel,brake,spd,th);
 r.acc13=clamp((u-(r.rev?spd:r.v))/dt,-11,6);suspension33(r,dt)
 r.v=u*(r.rev?-1:1)
 r.wheelDist+=r.v*dt;maintTick42(state,modelID(),r,abs(r.v)*dt,dt,th,!!(keys.brake||padBrake))
 if(!lesson){r.distance34=(r.distance34||0)+abs(r.v)*dt;r.peak34=max(r.peak34||0,abs(r.v))}
 stepSuspension42(r,q,spd,dt)
 if(isWorld())worldMotion(dt,th,u,spd);else{
 let heading=ang(r.s),drift=r.yaw-heading
 if(state.manual){
 let lock=(state.k===0?.58:.52)/(1+spd*.052)
 let rate=r.v*Math.tan(lock*r.steer*r.grip13*r.vector33)/(q.l*.61)
 r.yaw=heading+clamp(drift+clamp(rate,-.93,.93)*dt,-1.15,1.15)
 r.s+=r.v*cos(r.yaw)*dt;r.x-=r.v*sin(r.yaw)*dt
 }else{
 drift+=dt*(r.steer*r.grip13*r.vector33*min(1.12,abs(u)*.21)*(r.v<0?-1:1)-drift*(3.5+u*.14))
 r.yaw=heading+drift
 let oldS=r.s;r.s+=r.v*cos(r.yaw)*dt;r.x+=X(r.s)-X(oldS)-r.v*sin(drift)*dt;r.yaw=ang(r.s)+drift
 }
 updateRoadEvents39(r,prevS,q,prev37.x);rules(prevS);if(r.free&&r.s>=endpoint()){r.s=0;r.x=X(0)-2.5;r.yaw=ang(0);resetCars()}
 if(r.s<0||r.s>target()+32){r.s=clamp(r.s,0,target()+32);r.v=0;cruise=false}
 let off=r.x-X(r.s)
 shoulders23(r,q,off,dt)
 }
 if(typeof tollCross49==="function")tollCross49(r,prev37,q);roadSafety37(r,q,prev37,max(spd,abs(r.v)));impactRoadProps39(r,q,prev37)
 if(recoverInvalid34(r))return
 safeRoad34(r,dt)
 r.roll+=dt*3*(clamp((r.roll||0)*(1+.34*(.52-r.front13)+.15*(r.loaded?1:0)),-.12,.12)-r.roll);balance10(r,dt);physical9(r,dt);stepEconomy42(r,grade,th,brake,dt,prev37,spd)
 if(!isWorld())for(let a of traffic){
 if(lesson)break;a.rain=wet();aiStep(a,r,dt);overtaking(a,r,dt)
 routeVehicleImpact39(r,q,a)
 }
 passengerTick39(r,dt);if(typeof careerTick48==="function")careerTick48(state,r,dt);if(gain&&r.engine)motor(abs(u),th);else mute();if(typeof audioFrame46==='function')audioFrame46(abs(u),th)
 if((lastSave+=dt)>4){save();lastSave=0;if(!lesson&&tr===state.trip&&tr.clock>=(tr.nextRoad19||0)&&!tr.failed&&!tr.over10&&tr.v>=0&&tr.damage<85){tr.nextRoad19=tr.clock+28;snapshot19()}}
}
let now=0,acc=0,lastHUD=0
function draw(t){
 if(mode!=='drive'&&diag58.last)beginDiag58(t);
 restorePedestrians40();
 if(mode==='trailer49'&&typeof drawTrailer49==='function'){drawTrailer49(t);requestAnimationFrame(draw);return}
 if(mode==='room52'&&typeof drawRoom52==='function'){drawRoom52(t);requestAnimationFrame(draw);return}
 if(mode==='forklift52'&&typeof drawForklift52==='function'){drawForklift52(t);requestAnimationFrame(draw);return}
 if(mode==='tow52'&&typeof drawTow52==='function'){drawTow52(t);requestAnimationFrame(draw);return}
 if(mode==='yard'){drawYard32(t);requestAnimationFrame(draw);return}
 if(!pacing(t))return
 beginDiag58(t);
 if(document.hidden||mode==='pause'&&!$('atlas').hidden){now=t;requestAnimationFrame(draw);return}
 if(typeof controlFrame48==='function')controlFrame48(t)
 if(typeof realismFrame51==='function'){realismFrame51();realismSkyFrame51()}
 if(typeof convoyFrame50==='function')convoyFrame50(t)
 let dt=clamp((t-now)*.001,0,.1);now=t
 const m=fleet[state.k],q=car()
 document.body.classList.toggle('driver33',mode==='drive'&&cam===1&&!walking)
 if(mode==='menu'){
 m.visible=true;m.position.copy(depot.position);m.rotation.set(0,0,0)
 preview33(t,m,q);requestAnimationFrame(draw);return
 }else{
 if(mode==='drive'){acc+=dt;while(mode==='drive'&&acc>=1/60){tick(1/60);acc-=1/60}if(t-lastHUD>hudPeriod42()){updateHUD();lastHUD=t}}
 let r=tr;if(isWorld()){m.position.set(r.x,rideY28(r.x,-r.s,r.yaw)+(r.x>1160?.065:0),-r.s);m.rotation.order='YXZ';m.rotation.x=atan(grade8())}else place(m,r.s,r.x-X(r.s));m.position.y+=r.bounce;m.rotation.y=r.yaw;m.rotation.x+=(r.pitch||0)+(r.nod23||0);m.rotation.z=(r.roll33||0)+(r.lean31||0)+(r.bank23||0)+(r.tip10||0)+r.roll+r.shiftLoad*.165-r.steer*abs(r.v)*.001
 m.visible=cam!==1
 if(isWorld()&&r.x>1160){
 const a=cos(r.yaw),b=sin(r.yaw)
 m.rotation.z+=clamp(atan((rideY28(r.x+a,-r.s-b,r.yaw)-rideY28(r.x-a,-r.s+b,r.yaw))*.5),-.13,.13)
 }
 let z=cam===0?(q.l/2+7.2+(modelID()===5?9.5:0))*state.view11:cam===1?-q.l/2-.16:13
 let pos=cam===1?new V(...seat21(q)).applyEuler(m.rotation):new V(0,cam===0?q.h+2.08:12,z).applyAxisAngle(new V(0,1,0),r.yaw)
 if(!isWorld()&&cam===2&&(inTunnel(r.s)||inTunnel(r.s-18))){pos.y=5.45;pos.z*=.48;pos.x*=.48}
 if(!isWorld()&&cam===2&&[[760,975],[2430,2710],[4530,4800],[6610,6870],[9620,9900],[12340,12630]].some(([a,b])=>r.s>=a&&r.s<=b)){pos.y=6.8;pos.x*=.57;pos.z*=.57}
 if(boarding&&state.k===2&&cam===0)pos=new V(4,4,15).applyAxisAngle(new V(0,1,0),r.yaw)
 if(boarding&&state.k!==2&&cam===0){
 let front=r.s+q.l*.5+1.7
 pos.set(X(front)-5.7-r.x,2.4, r.s-front)
 }
 let bay10=isWorld()&&cam===0&&terminal9()>=0&&abs(r.v)<.45
 if(bay10){pos.set(-14,8.8,3.4).applyAxisAngle(new V(0,1,0),r.yaw)}
 camera.position.copy(m.position).add(pos);camera.rotation.order='YXZ';camera.rotation.set((cam===0?-.191:cam===1?-.075:-.61)+m.rotation.x,r.yaw,0);if(typeof cabinCamera48==="function")cabinCamera48()
 if(r.dump26&&cam===0){camera.position.copy(m.position).add(new V(9,4.4,6).applyAxisAngle(new V(0,1,0),r.yaw));camera.lookAt(m.position.clone().add(new V(0,2,0)))}else if(bay10)camera.lookAt(m.position.clone().add(new V(0,1.5,0)))
 if(boarding&&state.k!==2&&cam===0)camera.lookAt(m.position.clone().add(new V(-1.65,1.27,m.userData.door.z+.65).applyAxisAngle(new V(0,1,0),r.yaw)))
 if(!isWorld())place(zone,target(),-2.5);zone.scale.set(precision?.87:1,1,precision?(car().l+1.3)/16:1);beacon.position.y=4.4+.14*sin(t*.003)
 }
 finish8(m,t);axlePose(m,mode==="menu"?null:tr);if(isWorld()){animate8(t);renderUpgrade()}else{for(let a of traffic){place(a.m,a.s,a.offset||2.45);a.m.rotation.y+=pi;a.m.rotation.x*=-1;a.m.visible=!lesson&&mode!=='menu'&&a.s-tr.s<220&&a.s-tr.s> -48;show24(a)}
 depot.visible=mode==='menu'
 if(!depot.visible)terrain(tr.s)
 drawRoad(t);routeEvents(t);shimmer(t);renderUpgrade();if(!lesson)passengers();else walkers.forEach(w=>w.g.visible=false)
 for(let child of scene.children){
 if(child.chunk!=null)child.visible=Math.abs(child.chunk+camera.position.z-50)<[215,280,340,390][state.quality]
 if(child.ridge!=null)child.visible=Math.abs(child.ridge+camera.position.z)<1000
 }
 }
 drawRoadEvents39(mode==='menu'?null:tr,t);if(typeof drawRoadCondition49==='function')drawRoadCondition49(mode==='menu'?null:tr);if(typeof floodFrame54==='function')floodFrame54(mode==='menu'?null:tr);drawWayfinding44(mode==='menu'?null:tr,t);if(typeof renderToll49==="function")renderToll49(mode==="menu"?null:tr);climate(t);lightWorld(t);storm(t);lens();cab.visible=!photo&&mode!=='menu'&&cam===1&&!walking
 render9(t,m);animate10(t,m);frame11(t,m);pose16(m);incidentLights38(m,mode==='menu'?null:tr,t,head);if(isWorld())frame15(t,m);if(cab.visible)cluster(t);lighting12(t);render13(t);frame17(t,m)
 frame18(t,m);climate19(t,m);animatePeople19(t,m);if(isWorld())stones19(t);if(mode!=="menu")cabinRide42(t);fitCab21();render22(t,m);frame28(t,m);sky31(t,m);if(typeof sunShadow48==="function")sunShadow48(mode==="menu"?null:tr,m);renderWeather45(mode==='menu'?null:tr,t);cabFrame32(t,m);dashFrame42(t);if(typeof cabinVisual48==="function")cabinVisual48(m,tr,t);renderPedestrians40(tr,t,mode);if(typeof legacyBoardFrame48==="function")legacyBoardFrame48(mode==="menu"?null:tr,t,m);if(typeof convoyFrame48==="function")convoyFrame48(mode==="menu"?null:tr,t,m);if(typeof clearLegacyLuggage53==="function")clearLegacyLuggage53();captureRoadUsers37();flushStreet61();if(isWorld())chase29(m,q,tr);horizon();sky.position.copy(camera.position);sunlight60(m);mirrorBudget33(t);cinema60.render(t,m);sampleDiag58(t);if(typeof recordFrame48==="function")recordFrame48(t);requestAnimationFrame(draw)
}
if(typeof initControls48==="function")initControls48();quality();spinGarage();bindWheel();menu();boot10();
performance.mark('yatra-garage-ready')
requestAnimationFrame(draw)
setTimeout(graphics62.warm,160)
if(sessionStorage.openScale30){delete sessionStorage.openScale30;valleyMenu27()}

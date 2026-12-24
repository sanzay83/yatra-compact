let walking=false,lesson=false,backup=null,stepNo=0,walkX=0,walkZ=0,walkYaw=0,turnWalk=0,walkDrive=0,windowDown=false,wipe=1,retarder=false,voiceClip,stating=0
const lessons=[[36,'Stop at the cones','कोनमा रोक्नुहोस्'],[128,'Hill approach','उकालो अभ्यास'],[110,'Reverse into the bay','पछाडि पार्क गर्नुहोस्']]
function prepareDriver(){
 resetTerrain()
 walking=false;windowDown=false;retarder=false;wipe=1;walkDrive=turnWalk=0
 stating=0;tr.baggage32=false;tr.engine??=true;tr.right11=tr.rear11=false;tr.air??=heavy17()?58:100;tr.door=false;tr.slides??=lesson?[]:hazards.map((_,i)=>i).filter(i=>i===0||Math.random()<.53)
 tr.air=max(1,tr.air);tr.lastVoice??=-1
 traffic.forEach((a,i)=>{a.resting=0;a.stopper=i%3===0;a.passing=null;a.lastStop=-1})
 if(state.slides===false)tr.slides=[]
 show('walkPad',false);show('schoolHud',lesson)
 $('nav').onclick=fullMap
 $('nav').style.cursor='pointer'
 $('horn').oncontextmenu=e=>e.preventDefault()
 $('extra').textContent=L('Cab','क्याबिन')
 $('exitCab').textContent=L('Exit','बाहिर')
 applyLayout()
}
function melody(){
 let seq=state.horn===1?[392,494,587,494,659,587,392]:[523,392,440,494,392,330]
 seq.forEach((hz,i)=>setTimeout(()=>{if(mode==='drive'||mode==='menu'){tone(hz,.28,.05,'sawtooth');tone(hz*1.5,.31,.055,'triangle')}},i*146))
}
function ignition(){
 if(abs(tr.v)>.2||boarding)return notice(L('Stop before using the key','पहिले गाडी रोक्नुहोस्'))
 if(stating)return
 if(!tr.engine&&tr.temp>=100)return notice(L('Cool below 100°C','पहिले चिस्याउनुहोस्'))
 if(tr.engine){tr.stop32=.49;tr.engine=false;cruise=false;mute();tone(83,.4,.04)}
 else{if(typeof starterOK48==='function'&&!starterOK48(tr))return;initSound();if(heavy17())tr.air=min(tr.air,64);stating=.88;for(let i=0;i<4;i++)setTimeout(()=>tone(70+i*10,.2,.045,'sawtooth'),i*160)}
}
function cabPanel(){
 if(mode!=='drive'||boarding||walking||tr.handling||tr.pump11>0)return
 const flip=(a,b,val,cmd)=>[L(a,b)+' • '+(val?L('On','चालु'):L('Off','बन्द')),cmd+';cabPanel()']
 show('tuner13',false);$('cabTools').innerHTML=[
 [L('Seat, mirrors & switches','सिट र ऐना'),'show("cabTools",false);pause();cabMenu32()'],
 ...([1,7,15,18].includes(modelID())?[[tr.baggage32?'Close luggage bay':'Open luggage bay','luggage32();cabPanel()']]:[]),
 [L('Driver console','ड्राइभर प्यानल'),'console22()'],
 ...(typeof driveSetup48==='function'?[[L('Drivetrain settings','सवारी नियन्त्रण'),'show(\"cabTools\",false);pause();driveSetup48()']]:[]),
 [L('♫ Radio','♫ रेडियो'),'open13()'],
 [stating?L('Starting…','सुरु हुँदै'):tr.engine?L('Engine stop','इन्जिन बन्द'):L('Ignition','इन्जिन सुरु'),'ignition();cabPanel()'],
 [L('Wipers','वाइपर')+' • '+L(['OFF','AUTO','FAST'][wipe],['बन्द','स्वतः','छिटो'][wipe]),'wipe=(wipe+1)%3;cabPanel()'],
 flip('Engine brake','इन्जिन ब्रेक',retarder,'retarder=!retarder'),
 flip('Open window','झ्याल खोल्ने',windowDown,'windowDown=!windowDown'),
 ...(state.k===2?[]:[flip('Door','ढोका',tr.door,'if(abs(tr.v)<.2){tr.door=!tr.door;cruise=false;save()}')]),
 [L('Seat +','सिट +'),'adjustSeat(.07)'],[L('Seat −','सिट −'),'adjustSeat(-.07)'],
 [L('FOV','दृश्य')+' '+state.fov+'°','state.fov=state.fov>=75?45:state.fov+5;save();cabPanel()'],
 [L('Horn','हर्न')+' '+(state.horn+1),'state.horn=(state.horn+1)%3;honk();save();cabPanel()'],
 [L('Voice packs','आवाज प्याक')+' · '+(state.voice&&state.audio?L('On','चालु'):L('Off','बन्द')),'voiceMenu20(true)'],
 [L('Brakes ','ब्रेक ')+Math.round(100-tr.brakeWear)+'%','notice(L("Service at a fuel station","पम्पमा मर्मत गर्नुहोस्"))'],
 [L('Mirrors','ऐना')+' '+state.mirror+'°','state.mirror=state.mirror>=15?-15:state.mirror+5;save();cabPanel()'],
 ...cab11(),...(tr.flat?[[L('Fit spare','जगेडा टायर'),'spare()']]:[]),
 [L('Close','बन्द'),'show("cabTools",false)']
 ].map(([txt,cmd])=>'<button onclick=\''+attr32(cmd)+'\'>'+txt+'</button>').join('')
 show('cabTools',true)
}
function adjustSeat(d){state.seats[state.k]=clamp(state.seats[state.k]+d,-.28,.42);notice(L('Seat ','सिट ')+Math.round(state.seats[state.k]*100)+L(' cm',' सेमि'));save()}
function leaveCab(instant=false){
 if(tr.dump26)return
 if(!walking&&instant!==true&&!lesson&&!tr.hand)return notice(L('Apply parking brake before exiting','बाहिरिनुअघि पार्किङ ब्रेक लगाउनुहोस्'))
 if(instant!==true&&walking&&!inside22&&Math.hypot(walkX-car().w/2-.65,walkZ+car().l*.28)<2.8){
 if(!step26)step26={enter:true,t:0,x:walkX,z:walkZ};return}
 if(instant!==true&&walking&&!inside22)return notice(L('Walk back to the driver door','चालकको ढोकासम्म फर्कनुहोस्'))
 step26=null
 if(tr.pump11>0||tr.handling||tr.over10)return
 if(mode!=='drive'||boarding||abs(tr.v)>.21)return notice(L('Stop the vehicle first','पहिले रोक्नुहोस्'))
 inside22=false;walking=!walking;cruise=false;keys={};tr.v=0;walkX=car().w/2+.65;walkZ=-car().l*.28;walkYaw=.43;walkDrive=turnWalk=0
 if(walking){step26={enter:false,t:0};walker21??=person21();walker21.pace=walker21.stride=0}
 if(walker21)walker21.actor.visible=walking
 for(let id of ['drive','aux','shifts','steer','dial','action','service','nav','cabTools','cam'])show(id,!walking&&!['cabTools','action','service'].includes(id))
 run22=false;show('foot22',walking);show('job22',false);show('walkPad',walking);$('exitCab').textContent=walking?L('Enter','भित्र'):L('Exit','बाहिर')
 if(!walking)inputMode();show('extra',!walking)
}
function walkTick(dt){if(step26){climb26(dt);return}
 const x0=walkX,z0=walkZ
 moveFoot21(dt);steps21(x0,z0,dt)
}
function moveFoot21(dt){
 const turn=turnWalk+(keys.left?1:0)-(keys.right?1:0)
 walkYaw+=dt*turn*1.8
 const move=walkDrive+(keys.gas?1:0)-(keys.brake?1:0)
 const pace=inside22?1.18:run22?4.6:2.2;let x=walkX-sin(walkYaw)*move*dt*pace,z=walkZ-cos(walkYaw)*move*dt*pace
 if(inside22){walkX=clamp(x,-.19,.19);walkZ=clamp(z,-car().l*.5+1.81,car().l*.5-.99);return}
 if(abs(x)<car().w*.5+.275&&abs(z)<car().l*.5+.275){
  if(abs(walkX)>=car().w*.5+.275)x=walkX
  else z=walkZ
 }
 const w=new V(x,0,z).applyAxisAngle(new V(0,1,0),tr.yaw)
 if(isWorld()){
 let xx=tr.x+w.x,zz=-tr.s+w.z
 if(Math.hypot(x,z)<25&&(!lake8(xx,zz)||locate(xx,zz).d<7.3)&&!blockers.some(b=>abs(b.x-xx)<b.w+.23&&abs(b.z-zz)<b.d+.23)){walkX=x;walkZ=z}
 return
 }
 const offset=tr.x+w.x-X(tr.s-w.z)
 if(abs(offset)<5.14&&abs(z)<12){walkX=x;walkZ=z}
}
function training(hard=false){
 if(mode!=='menu')return
 precision=hard;backup=state;state=JSON.parse(JSON.stringify(state));state.trip=null;state.cross=false;state.express=false;state.long=false
 lesson=true;stepNo=0;state.region=0;state.free=false;state.weather=state.time=0;state.auto=0
 start();tr.owner=false;tr.slides=[]
}
function schoolStop(){
 if(stepNo+1<lessons.length){stepNo++;notice(L('Good stop','राम्रो'));tr.rev=stepNo===2;tr.hand=false;tr.v=0;cruise=false;updateHUD();return}
 mode='result';mute();keys={}
 panel(L('Lesson complete','अभ्यास पूरा भयो'),(precision?Math.round(tr.clock)+L(' seconds · ',' सेकेन्ड · '):'')+L('Three successful stops. Your career balance is unchanged.','तीन अभ्यास पूरा भयो। मौज्दात परिवर्तन भएको छैन।'),[[L('Return to garage','ग्यारेज'),'menu()']])
}
function endPractice(){if(lesson){state=backup;backup=null;lesson=false;quality();resetTerrain()}}
function yard(s,x,y){
 strip(s,s+2,-21,21,0x525958,-.045)
 if(s%10===0)for(let a of [-1,1]){
 part(cone,0xff6d29,x+4.35*a,y+.37,-s,.51,.81,.51)
 box(0xe9edcf,x+4.35*a,y+.26,-s,.41,.08,.38)
 }
 if(s===8)label(scene,'TRAINING • अभ्यास',4,1,x-6,y+2,-s)
}
function driverTick(dt){
 if(stating>0){stating-=dt;if(stating<=0){stating=0;tr.engine=true;show('cabTools',false);tone(112,.22,.07)}}
 if(!isWorld()&&!lesson&&!tr.free&&target()-tr.s<92&&target()-tr.s>5&&tr.loaded&&tr.lastVoice!==target()){
 tr.lastVoice=target();announce('arrive')
 }
 airSystem17(tr,dt)
 if(keys.brake&&!tr.hiss&&heavy17()&&abs(tr.v)>1){
 tr.hiss=true
 if(ctx&&state.audio){
 let noise=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.32),ctx.sampleRate),b=noise.getChannelData(0)
 for(let i=0;i<b.length;i++)b[i]=(Math.random()-.5)*.08*(1-i/b.length)
 let source=ctx.createBufferSource();source.buffer=noise;source.connect(ctx.destination);source.start()
 }}
 if(!keys.brake)tr.hiss=false
}
function roadHud(){
 if(walking){show('action',false);show('service',false);return}
 if(lesson){$('schoolHud').textContent=(stepNo+1)+'/3 • '+L(lessons[stepNo][1],lessons[stepNo][2]);$('action').textContent=L('Confirm stop','पुष्टि');show('service',false)}
 if(precision)$('dest').textContent=(target()-tr.s).toFixed(1)+L(' m · Offset ',' मि · फरक ')+(tr.x-X(tr.s)+2.5).toFixed(1)+(stepNo===2?' · R + Ⓟ':'');if(heavy17())$("condition").innerHTML+='<br>'+L('Air ','हावा ')+Math.round(tr.air)+'%'+(retarder?' • EB':'')
 if(stating||!tr.engine||tr.door)$('dest').textContent=stating?L('Starting…','सुरु हुँदै'):tr.door?L('Close door • Cab','ढोका बन्द गर्नुहोस्'):L('Cab → Ignition','क्याबिन → सुरु')
 if(disruption(tr.s+42))$('dest').textContent=L('Slide • Follow detour','पहिरो • वैकल्पिक बाटो')
}
let frames=0,stamp=0,deadline=0
function pacing(t){
 const ms=mode==='menu'&&!$('dialog').hidden?1000/8:mode==='menu'&&!showroom?1000/(saver31||state.eco?12:24):mode==='pause'?1000/15:saver31||state.eco?1000/30:1000/[30,45,60,90,120][state.fps]
 if(t+.8<deadline){requestAnimationFrame(draw);return false}
 deadline=deadline>0&&t-deadline<ms*.85?deadline+ms:t+ms
 frames++
 if(t-stamp>=1000){$('fps').textContent=Math.round(1000*frames/(t-stamp))+' FPS'+(saver31?' · Power save':'')+' · '+renderer.domElement.width+'px · '+renderer.info.render.calls+' draws'+(isWorld()?' · '+active28.size+' cells':'')+(performance.memory?.usedJSHeapSize?' · '+Math.round(performance.memory.usedJSHeapSize/1048576)+' MB JS':' · '+renderer.info.memory.textures+' tex');perfSample42(1000*frames/(t-stamp));tune(1000*frames/(t-stamp),t);stamp=t;frames=0}
 show('fps',state.monitor===1)
 return true
}
function applyLayout(){
 for(let id of hudGroups){
 const el=$(id),a=state.layout[id]||[0,0,1]
 el.style.translate=a[0]+'vw '+a[1]+'vh';el.style.scale=a[2]
 }
 apply11()
}
function editor(){
 if(mode!=='pause')return
 closePanel();show('layoutBar',true);$('hud').classList.add('editing')
 let pick='drive';$('selected').textContent=hudName(pick)
 const buttons=hudGroups;for(let id of buttons){let b=$(id);b.wasHidden=b.hidden;if(b.hidden&&['action','service','notice','routeHint'].includes(id)){b.hidden=false;if(!b.textContent)b.textContent=L('Alert','सूचना')}}
 function adjust(n){let a=state.layout[pick]||[0,0,1];a[2]=clamp(a[2]+n,.6,1.32);state.layout[pick]=a;applyLayout();bound(pick)}
 function bound(id){
 const el=$(id),b=el.getBoundingClientRect(),a=state.layout[id]
 a[0]+=(max(0,-b.left)-max(0,b.right-innerWidth))*100/innerWidth
 a[1]+=(max(0,-b.top)-max(0,b.bottom-innerHeight))*100/innerHeight;applyLayout()
 }
 for(let id of buttons){
 let el=$(id),x,y,prev
 el.oldClick=el.onclick;el.onclick=null;el.onpointerdown0=el.onpointerdown;el.onpointermove0=el.onpointermove
 el.onpointerdown=e=>{x=e.clientX;y=e.clientY;prev=state.layout[id]||[0,0,1];pick=id;el.setPointerCapture(e.pointerId);$('selected').textContent=hudName(id)}
 el.onpointermove=e=>{if(!el.hasPointerCapture(e.pointerId))return;state.layout[id]=[prev[0]+100*(e.clientX-x)/innerWidth,prev[1]+100*(e.clientY-y)/innerHeight,prev[2]];applyLayout();bound(id)}
 }
 $('bigger').onclick=()=>adjust(.08);$('smaller').onclick=()=>adjust(-.08)
 $('resetLayout').onclick=()=>{state.layout={};applyLayout()}
 $('layoutDone').onclick=()=>{
 for(let id of buttons){let el=$(id);el.hidden=el.wasHidden;el.onclick=el.oldClick;el.onpointerdown=el.onpointerdown0;el.onpointermove=el.onpointermove0}
 $('hud').classList.remove('editing');show('layoutBar',false);save();resume()
 }
}
function fullMap(){
 if(isWorld()&&mode==="drive")return map8()
 if(mode!=='drive'||walking||boarding)return
 pause();closePanel();show('atlas',true)
 let zoom=1,focus=tr.s
 const canvas=$('chart'),c=canvas.getContext('2d')
 function paint(){
 let end=lesson?150:endpoint(),span=end/zoom,lo=clamp(focus-span/2,0,end-span)
 let px=s=>60+880*(s-lo)/span,py=s=>218+X(s)*Math.min(1,760/span)+42*sin(s/1180)+16*cos(s/650)
 c.fillStyle='#0c2b34';c.fillRect(0,0,1000,450)
 for(let i=0;i<45;i++){
 c.strokeStyle='#193941';c.beginPath();c.moveTo(0,i*10);c.bezierCurveTo(320,10*i+100,650,10*i-140,1000,i*10);c.stroke()
 }
 for(let [v,col,w] of [[40,'#216c85',22],[0,'#eee6d2',7],[0,'#e9ac36',3]]){
 c.beginPath();c.strokeStyle=col;c.lineWidth=w
 for(let j=0;j<=880;j++){let s=lo+span*j/880;c.lineTo(60+j,py(s)+v)}
 c.stroke()
 }
 let marks=lesson?lessons:places.filter(p=>p[0]<end)
 marks=marks.concat([(end===30000||roadKind)?places[places.length-1]:[end,L('Finish','गन्तव्य'),'गन्तव्य']])
 c.textAlign='center';c.font='bold 16px sans-serif'
 for(let [i,p] of marks.entries()){
 let s=p[0],x=px(s),y=py(s),yy=i%2?64:378
 if(x<40||x>960)continue
 c.strokeStyle='#78969a';c.lineWidth=1;c.beginPath();c.moveTo(x,y);c.lineTo(x,yy);c.stroke()
 c.fillStyle='#fdf2ce';c.fillRect(x-5,y-5,10,10)
 c.fillText(L(p[1],p[2]),clamp(x,72,928),yy-9,112);c.fillText(s/1000+L(' km',' किमि'),clamp(x,72,928),yy+14)
 }
 for(let s of stations.filter(s=>s<end)){c.fillStyle='#7feab0';c.fillText('F',px(s),py(s)-13)}
 for(let k of tr.slides){let s=hazards[k];if(s<end){c.fillStyle='#ff8955';c.fillText('!',px(s),py(s)-18)}}
 for(let [s,col] of [[target(),'#ffae26'],[tr.s,'#18cbe2']]){c.fillStyle=col;c.beginPath();c.arc(px(s),py(s),11,0,Math.PI*2);c.fill();c.lineWidth=3;c.strokeStyle='#fff';c.stroke()}
 $('zoom').textContent=zoom+'×'
 }
 canvas.onclick=e=>{let box=canvas.getBoundingClientRect(),end=lesson?150:endpoint(),span=end/zoom;focus=clamp(focus-span/2,0,end-span)+span*((e.clientX-box.left)/box.width*1000-60)/880;zoom=min(8,zoom*2);paint()}
 $('zoom').onclick=()=>{zoom=zoom===8?1:zoom*2;focus=tr.s;paint()}
 $('mapBack').onclick=()=>{show('atlas',false);resume()}
 paint()
}
const plateBoards=[]
fleet.forEach((g,k)=>{
 const d=specs[k].l/2
 const plates=[label(g,'',.61,.165,0,.71,d+.115),label(g,'',.61,.165,0,.69,-d-.196,'#881d1b','#fff',pi)]
 const stickers=[-1,1].map(a=>label(g,'',1.19,.24,a*(specs[k].w*.5+.081),k===2?2.55:.71,0,'#112834','#ffcb64',a*pi/2))
 plateBoards.push({plates,stickers})
})
function wrapPreview(){
 if(modelID()>2)return paint9()
 let k=state.k,custom=state.wraps[k],body=custom.color
 if(body!=null){
 let attr=fleet[k].children.find(o=>o.userData.coachwork).geometry.attributes.color,c=new T.Color(paints[body])
 for(let i of fleet[k].userData.panels)attr.setXYZ(i,c.r,c.g,c.b)
 attr.needsUpdate=true
 }
 for(let [set,text,bg] of [[plateBoards[k].plates,custom.plate||'बा २ ख ०'+(k+1),'#961e1c'],[plateBoards[k].stickers,custom.sticker,'#18354b']]){
 for(let mesh of set){mesh.visible=!!text;if(!text)continue
 let tex=mesh.material.map,c=tex.image.getContext('2d');c.fillStyle=bg;c.fillRect(0,0,512,128);c.fillStyle='#fff1bd';c.fillText(text,256,90,478);tex.needsUpdate=true}
 }
}
function workshop(){
 let w=state.wraps[modelID()]
 panel(L('Workshop','कार्यशाला'),'<div id="wrapPaint" class="paints">'+paints.map((a,i)=>'<button style="background:#'+a.toString(16).padStart(6,'0')+'" onclick="delete state.wraps[modelID()].rgb17;state.wraps[modelID()].color='+i+';refresh();save()">●</button>').join('')+'</div><p>'+L('Plate','नम्बर')+' <input id="plate" maxlength="16" placeholder="बा २ ख ०१"></p><p>'+L('Side sticker','स्टिकर')+' <input id="sticker" maxlength="24" placeholder="शुभ यात्रा"></p>',[[L('Vehicle style','सजावट र हर्न'),'customization38()'],[L('Save design','सुरक्षित गर्नुहोस्'),'storeWrap()'],[L('Reset','रिसेट'),'state.wraps[modelID()]={};refresh();save();closePanel()']])
 $('plate').value=w.plate||'';$('sticker').value=w.sticker||''
}
function storeWrap(){let w=state.wraps[modelID()];w.plate=$('plate').value.trim();w.sticker=$('sticker').value.trim();refresh();save();closePanel()}
function renderUpgrade(){
 if(mode==='menu')return
 if(walking)walkCamera()
 const nextFov=cam===1&&!walking?state.fov:57
 if(camera.fov!==nextFov){camera.fov=nextFov;camera.updateProjectionMatrix()}
 show('glass',cam===1&&!walking);$('glass').style.transform=windowDown?'translateY(97%)':'translateY(0)'
 show('startFlash',stating>0)
}
function initUpgrade(){
 for(let b of $('walkPad').children){
 b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);if(b.dataset.a==='t')turnWalk=+b.value;else walkDrive=+b.value}
 b.onpointerup=b.onlostpointercapture=b.onpointercancel=()=>{if(b.dataset.a==='t')turnWalk=0;else walkDrive=0}
 }
 $('layoutBar').firstChild.textContent=L('Drag • ','तान्नुहोस् • ');$('school').textContent=L('Driving school','प्रशिक्षण');$('shop').textContent=L('Workshop','कार्यशाला')
}
function restoreDriving(){inside22=false;show('foot22',false);show('job22',false);
 show('atlas',false);show('cabTools',false);show('walkPad',false);show('layoutBar',false)
 show('routeHint',false);if(walking){walking=false;walker21.actor.visible=false;show('extra',true);show('cam',true);show('nav',true);show('drive',true);show('aux',true);inputMode()}
 show('glass',false);show('startFlash',false);quiet20();stating=0
}

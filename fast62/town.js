// corridor.js
const places=[[36,'Kathmandu','काठमाडौं'],[1650,'Thankot','थानकोट'],[3650,'Naubise','नौबिसे'],[6000,'Galchhi','गल्छी'],[8300,'Malekhu','मलेखु'],[11400,'Benighat','बेनीघाट'],[15000,'Mugling','मुग्लिन'],[18200,'Anbu Khaireni','आँबुखैरेनी'],[21100,'Dumre','डुम्रे'],[24200,'Damauli','दमौली'],[27200,'Kotre','कोत्रे'],[30000,'Pokhara','पोखरा']]
const tunnels=[[1290,1460],[5600,5850],[16900,17300],[24900,25300]]
const falls=[550,3290,10450,16100,23400,28700],footbridges=[280,1840,3940,6820+360,11700,18900,22800,29300]
const hazards=[3100,8950,15600,21900,27700]
const bumpSites=[124,580,1520,3160,5950,8120,11900,15150,17700,20000,24400,27600,29800]
const inTunnel=s=>!isWorld()&&roadKind!==3&&(typeof routeTunnel45==='function'?routeTunnel45(roadKind,tunnels):tunnels).some(([a,b])=>s>=a&&s<b)
function depotAt(s){return s===36||[650,1320,2000,6000,15000,30000].includes(s)}
function clean(s){return inTunnel(s)||[...places.map(p=>p[0]),650,1320,2000,...stations,...hazards].some(z=>abs(s-z)<28)}
function disruption(s){return hazards.some((p,i)=>abs(s-p)<43&&(tr?.slides||[]).includes(i))}
function ground(s,x,y){
 const z=-s
 if(s%500===0&&s>0){
 box(0xe7e1cd,x+5.1,y+.55,z,.5,1.14,.29)
 box(0xffac13,x+5.1,y+1.1,z,.52,.24,.31)
 label(scene,(s/1000)+' km',.61,.35,x+5.1,y+.73,z+.16,'#e4e2ce','#20302b')
 }
 const town=places.find(p=>p[0]===s+96)
 if(town){
 box(0x414e54,x-6.25,y+1.91,z,.17,4,.17)
 label(scene,town[2]+'  ↑',4.1,1.08,x-6.3,y+3.7,z)
 label(scene,town[1]+'   100 m',4.1,.66,x-6.3,y+2.77,z)
 }
 if(inTunnel(s)){
 let a=X(s+2)-x,rot=0,w=2.22
 for(let side of [-1,1]){
 box(0x455361,X(s+1)+side*(6.45+abs(a)*.54),y+3.7,z-1,1.4,8,w,0,rot)
 box(0xd49c33,X(s+1)+side*(5.74+abs(a)*.54),y+.86,z-1,.12,.23,w,0,rot)
 }
 box(0x374653,x+a*.5,y+7.58,z-1,15,.68,w+4,0,rot)
 if(s%12===0){
 for(let side of [-1,1])box(0xffdd8b,x+side*3.4,y+7.08,z,.38,.21,3.5)
 box(0x79828a,x,y+6.94,z,12,.23,.24)
 }
 return
 }
 if((typeof routeTunnel45==='function'?routeTunnel45(roadKind,tunnels):tunnels).some(([a,b])=>s===a-2||s===b)){
 box(0x424a4b,x,y+8,z,21,2,4)
 }
 if(bumpSites.includes(s)){
 for(let j=0;j<14;j++)box(j%2?0xf1ce47:0x151e23,x-4.55+j*.7,y+.064,z,.71,.139,.64,0,ang(s))
 label(scene,'गति कम   ↓',2.4,.74,X(s-26)-5.75,height(s-26)+2,z+26,'#e9ae36','#172530')
 box(0x45463d,X(s-26)-5.75,height(s-26)+.92,z+26,.12,2,.12)
 }
 if(s>190&&s%238===0){
 hole12(x-2.8,z,s,false)
 }
 if(footbridges.includes(s)){
 for(let end of [9,71]){
 for(let t of [-1,1])box(0xb84b27,x+end,y+1,z+t, .41,11,.37)
 box(0xb84b27,x+end,y+6.28,z,.55,.54,2.45)
 }
 for(let j=0;j<62;j++){
 let wave=sin(j*pi/62)
 box(0xad8563,x+9+j,y-1.1-wave*1.8,z,.99,.18,1.84)
 for(let t of [-1,1]){
 box(0x435869,x+9+j,y+6-wave*6.7,z+t,.97,.14,.13)
 if(j%2===0)box(0x3c4648,x+9+j,y+2.46-wave*4.25,z+t,.052,7.1-wave*4.9,.058)
 }
 }
 }
 if(falls.includes(s)){
 for(let k=-5;k<6;k++)part(rock,0x485a50,x+63,y+6,z+k*4,20,35+rand()*10,9)
 for(let j=-3;j<=3;j++)box(j%2?0xd8f0ef:0xa5cfda,x+52+rand(),y+6,z+j*1.17,1.7,28,1.32,0,0,.026*j)
 for(let i=0;i<13;i++)part(rock,0xd5f4ee,x+49+rand()*3,y-6.96,z-6+rand()*12,4,1.26,2.7)
 }
 if(depotAt(s)||places.some(p=>p[0]===s)){
 let freight=state.k===2;x=verge23(s,14)-1.6
 box(0x727578,x-13,y-.24,z,15,.42,26)
 box(freight?0x486073:0xe9b67a,x-15.2,y+2.35,z,6,5,18)
 box(0x284f53,x-12,y+5,z,13.5,.33,20)
 for(let i=-1;i<=1;i++){
 box(0x244655,x-7.2,y+2.46,z+i*8,.19,5,.21)
 box(freight?0x96a5a4:0x2a4450,x-12.11,y+2,z+i*5.7,.18,freight?3.94:1.71,4.85)
 if(freight)box(0xb88544,x-9,y+.75,z+i*2,1.6,1.5,1.65)
 else box(0x88452b,x-8.5,y+.5,z+i*4,.72,.4,3)
 }
 label(scene,freight?'माल गोदाम':'बसपार्क',5.3,1.22,x-9,y+4.94,z+10.03,'#1b414e','#ffd76a')
 label(scene,freight?'CARGO DEPOT':'BUS TERMINAL',4.6,.76,x-6.95,y+3.9,z,'#1b414e','#ffffff',pi/2)
 }
 if(s%90===0&&!clean(s))for(let i=0;i<5;i++)tree(x+68+i*3,y+i*1.8-4,z+rand()*35,.62+rand()*.48)
}
function bazaar(s,x,y,z){
 const id=Math.abs(s/12)%4
 label(scene,['मिठो चिया','थकाली भान्सा','फलफूल पसल','खाना र खाजा'][id],4.4,.95,x+3.07,y+2.89,z,'#8d3329','#ffe09a',pi/2)
 for(let j=-3;j<=3;j++)box(j%2?0xb7332d:0xeedbbe,x+3.9,y+2.32,z+j*.85,1.75,.19,.84,-.21)
 for(let j=-1;j<2;j++){
 box(0x864d2a,x+4.38,y+.44,z+1.6*j,.78,.83,1.36)
 for(let i=0;i<5;i++)part(rock,[0xd34221,0xf6b323,0x99ac38][j+1],x+4.43+rand()*.2,y+.95,z+1.6*j-.53+i*.24,.3,.29,.28)
 }
}
function resetTerrain(){
 for(let objects of sections.values())for(let m of objects){
 scene.remove(m);m.geometry.dispose()
 if(m.material!==mat&&!m.material.userData.shared18){m.material.map?.dispose();m.material.dispose()}
 }
 sections.clear();solids23.clear()
}
function surface(s,x){
 let hit=0
 for(let b of bumpSites)if(abs(s-b)<1)hit=.125*(1-abs(s-b))
 if(s>190){let d=((s-Math.round(s/238)*238)/.85)**2+((x+2.8)/.7)**2;if(d<1)hit=-.098*(1-d)}
 return hit
}
function crowd(){
 let g=new T.Group();scene.add(g)
 for(let i=0;i<4;i++){
 let p=walkers[i].g.clone();p.visible=true;p.position.set(i*.16,0,-i*1.82);g.add(p)
 }
 return g
}
const people=crowd(),herd=new T.Group(),fork=new T.Group(),rocks=new T.Group()
scene.add(herd,fork,rocks)
for(let j=0;j<3;j++){
 let z=j*2.5,c=j===0?0x98775b:0xe8dac1
 part(rock,c,0,.85,z,.78,.82,1.46);part(rock,c,0,1.19,z-.65,.53,.59,.74)
 for(let a of [-1,1]){
 part(cone,0x44362a,a*.21,1.56,z-.71,.117,.36,.14,-.29*a)
 for(let b of [-1,1])box(0x584331,a*.21,.35,z+b*.39,.13,.76,.14)
 }
}
batch(herd)
box(0xbe8746,0,.66,0,1.53,1.35,1.36);for(let i of [-1,1]){box(0x67412a,i*.53,.65,0,.1,1.44,1.4);box(0x252728,0,-.1,i*.4,2,.13,.12)}
batch(fork)
for(let i=0;i<50;i++)part(rock,i%2?0x795943:0x907762,-7+rand()*7,rand()*1.5,-7+rand()*14,2+rand()*2,1+rand()*2,2.8)
batch(rocks)
let eventPoint=0
function routeEvents(t){
 const active=mode!=='menu'&&!lesson
 for(let m of [people,herd,fork,rocks])m.visible=false
 if(!active)return
 let s=tr.s,p=Math.round((s-102)/360)*360+102,h=Math.round((s-350)/940)*940+350
 if(!inTunnel(p)&&abs(s-p)<132){
 people.visible=true;place(people,p+sin(t*.0004)*2,-5.78)
 for(let [i,f] of people.children.entries()){f.children[1].rotation.x=.4*sin(t*.004+i);f.children[2].rotation.x=-f.children[1].rotation.x}
 }
 if(!inTunnel(h)&&abs(s-h)<162){herd.visible=true;place(herd,h,-5.55)}
 if(boarding&&state.k===2){
 let u=1-boarding/2.65
 fork.visible=true;fork.position.copy(fleet[2].position).add(new V(0,.62+1.45*sin(pi*u),4.95+(tr.loaded?u:1-u)*4).applyAxisAngle(new V(0,1,0),tr.yaw));fork.rotation.y=tr.yaw
 }
 let i=hazards.findIndex((h,k)=>tr.slides.includes(k)&&abs(h-s)<210)
 if(i>=0){
 eventPoint=hazards[i];rocks.visible=true;place(rocks,eventPoint,-6.5)
 rocks.position.y-=clamp((eventPoint-s-120)*.16,0,6)
 }
}
function bypass(s){
 if(!tr?.slides||lesson)return 0
 for(let k of tr.slides){
 let d=abs(s-hazards[k])
 if(d<88)return 6.5*(1+cos(pi*d/88))*.5
 }
 return 0
}
function overtaking(a,r,dt){
 if(gate24(a,-1)<60){a.passing=null;return}
 const spot=Math.round((a.s-490)/1200)*1200+490
 let d=a.s-spot
 if(a.resting){
 a.resting-=dt
 if(a.resting<0)a.resting=0
 a.speed=0;a.offset+=dt*(4.07-a.offset)*3;return
 }
 if(a.stopper&&a.lastStop!==spot&&abs(d)<1.45&&!inTunnel(spot)){
 a.resting=10;a.lastStop=spot;return
 }
 if(a.stopper&&a.lastStop!==spot&&d>0&&d<33){
 a.speed=Math.min(a.speed,1+d*.28);a.offset+=(3.95-a.offset)*dt*2
 }
 if(a.passing!=null){
 let gap=a.s-a.passing
 a.speed=min(11,a.speed+dt*4)
 a.offset+=((gap> -12?-.42:2.45)-a.offset)*dt*2
 if(gap< -25)a.passing=null
 return
 }
 let front=traffic.find(b=>b.resting>4&&a.s-b.s>0&&a.s-b.s<33)
 if(front&&a.s-r.s>140&&!traffic.some(b=>b.passing!=null)&&!disruption(a.s)&&!inTunnel(a.s))a.passing=front.s
}
// Mobile-friendly sky and tree-line reflections, softened underbody shadows.
const reflectionCanvas=document.createElement('canvas')
reflectionCanvas.width=512;reflectionCanvas.height=256
const rc=reflectionCanvas.getContext('2d'),reflection=rc.createLinearGradient(0,0,0,256)
for(let [y,c] of [[0,'#112126'],[.47,'#4e6461'],[.51,'#c9e4f6'],[.75,'#548ac4'],[1,'#254878']])reflection.addColorStop(y,c)
rc.fillStyle=reflection;rc.fillRect(0,0,512,256);rc.fillStyle='#315447'
for(let i=0;i<128;i++){
 rc.beginPath();rc.moveTo(i*4,119);rc.lineTo(i*4+5,135+rand()*27);rc.lineTo(i*4+11,119);rc.fill()
}
const env=new T.CanvasTexture(reflectionCanvas);env.mapping=T.EquirectangularReflectionMapping;env.colorSpace=T.SRGBColorSpace
const shadowPic=document.createElement('canvas');shadowPic.width=shadowPic.height=128
const sc=shadowPic.getContext('2d')
sc.filter='blur(9px)';sc.fillRect(14,12,100,104)
let softShadow=new T.CanvasTexture(shadowPic)
for(let g of [...fleet,...traffic.map(t=>t.m)]){
 let s=g.children.find(m=>m.material?.opacity===.52)
 if(s){s.material.map=softShadow;s.material.opacity=.83;s.scale.set(1.32,1.24,1)}
}
fleet.forEach((g,k)=>{
 let body=g.children.find(o=>o.userData.coachwork)
 body.material=new T.MeshPhongMaterial({side:T.DoubleSide,flatShading:true,vertexColors:true,envMap:env,reflectivity:.16,combine:T.MixOperation,shininess:45,specular:0x32404d})
 let q=specs[k],r=q.w*.5,d=q.l*.5
 for(let a of [-1,1]){
 for(let j=0;j<6;j++)box(0xe6edf0,a*.18,.807+j*.04,-d-.106,.33,.014,.04)
 part(cyl,0xffe5b0,a*(r-.21),.55,-d-.18,.135,.04,.135,0,0,pi/2)
 for(let z of [-d*.62,d*.62])for(let j=0;j<10;j++){
 let phi=(j+.5)*pi/10
 box(0x1e2b31,a*(r+.056),(k?.48:.365)+sin(phi)*(k?.54:.424),z+cos(phi)*(k?.54:.424),.086,.057,k?.184:.144,0,0,-phi)
 }
 if(k!==2)for(let j=1;j<q.l-1.2;j+=1.32){
 box(k?0x893728:0x506779,a*(r+.042),q.h*.68,-d+j+.55,.034,q.h*.31,.12)
 }
 }
 batch(g)
})
const mistCloud=new T.Group();scene.add(mistCloud)
for(let i=0;i<35;i++)part(rock,0xcde9ed,rand()*3,rand()*1.8,rand()*11,2.4,1.2,2.5)
batch(mistCloud)
const riverClock={value:0}
const initialShader=mat.onBeforeCompile
mat.onBeforeCompile=p=>{
 initialShader(p);p.uniforms.seconds=riverClock
 p.fragmentShader='uniform float seconds;\n'+p.fragmentShader.replace('#include <alphatest_fragment>',`
 if(diffuseColor.b>.20&&diffuseColor.g>.19&&diffuseColor.r<.09){
 float wave=texture2D(grain,terrainPos.xz*vec2(.006,.03)+vec2(seconds*.005,-seconds*.05)).r;
 diffuseColor.rgb*=.85+wave*.38;
 }
 #include <alphatest_fragment>`)
}
function shimmer(t){
 riverClock.value=t*.001
 const s=mode==='menu'?undefined:falls.find(p=>abs(p-tr.s)<180)
 mistCloud.visible=s!==undefined
 if(mistCloud.visible)mistCloud.position.set(X(s)+47,height(s)-6+.3*sin(t*.006),-s-5.5)
}

;
// driver.js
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

;
// dispatch.js
// Corridor data uses metres. Preserve all four existing save formats.
const corridors=[
 [],
 [[36,'Kathmandu','काठमाडौं'],[3650,'Naubise','नौबिसे'],[8300,'Malekhu','मलेखु'],[15000,'Mugling','मुग्लिन'],[21100,'Dumre','डुम्रे'],[27200,'Kotre','कोत्रे'],[31800,'Khairenitar','खैरेनीटार'],[36600,'Dulegauda','दुलेगौंडा'],[40900,'Gagangauda','गगनगौंडा'],[45400,'Talchowk','तालचोक'],[50000,'Pokhara','पोखरा']],
 [[36,'Kathmandu','काठमाडौं'],[3650,'Naubise','नौबिसे'],[8300,'Malekhu','मलेखु'],[15000,'Mugling','मुग्लिन'],[19000,'Dasdhunga','दासढुंगा'],[22400,'Narayanghat','नारायणगढ'],[25000,'Chitwan','चितवन']],
 [[36,'Kalanki','कलंकी'],[1200,'Balaju','बालाजु'],[2600,'Maharajgunj','महाराजगञ्ज'],[3900,'Chabahil','चाबहिल'],[5100,'Koteshwor','कोटेश्वर'],[6600,'Satdobato','सातदोबाटो'],[8000,'Kalanki','कलंकी']],
 [[36,'Valley depot','उपत्यका डिपो'],[2600,'Pine grove','सल्लाघारी'],[5300,'Cloud pass','बादल भञ्ज्याङ'],[9100,'High camp','उच्च शिविर'],[12000,'Snow ridge','हिमडाँडा']]
]
const originalPlaces=places.slice(),originalStations=stations.slice()
function corridorName(n){const route=typeof corridorInfo39==='function'?corridorInfo39(n):null;if(route)return L(route.en,route.ne);return L(['','Pokhara','Chitwan','Ring Road','Himalayan pass'][n],['','पोखरा','चितवन','चक्रपथ','हिमाली भञ्ज्याङ'][n])}
function setWorld(){
 roadKind=lesson?0:state.region;legacy.visible=!roadKind&&!lesson
 if(state.k!==2){
 const dest=roadKind?corridors[roadKind].at(-1)[2]:state.cross?'पोखरा':state.express?'मुग्लिन':state.long?'गल्छी':'स्थानीय'
 for(let board of [fleet[state.k].userData.destination,fleet[state.k].userData.frontSign]){
 if(!board||board.name===dest)continue
 board.name=dest
 let tx=board.material.map,c=tx.image.getContext('2d')
 c.fillStyle='#102a38';c.fillRect(0,0,512,128);c.fillStyle='#ffde7d';c.fillText('यात्रा  •  '+dest,256,88,476);tx.needsUpdate=true
 }
 }
 places.splice(0,places.length,...(roadKind?corridors[roadKind]:originalPlaces))
 const extended=typeof corridorInfo39==='function'?corridorInfo39(roadKind):null
 stations.splice(0,stations.length,...(extended?[...new Set([...originalStations,...extended.stations])].filter(s=>s<extended.route.at(-1)[0]-60&&!routeBridge45(roadKind,s)):[...originalStations,33300,37400,41500,44700,48200]))
}
function routeSelect(n,free=false,special=false){
 if(state.trip)return
 if(!free&&!routeOK24(modelID(),n))return dispatch24()
 state.region=n;state.free=free;state.special=special
 state.cross=state.long=state.express=false
 setWorld();save();refresh();closePanel()
}
function dayKey(){return new Date(Date.now()+20700000).toISOString().slice(0,10)}
function dispatch(){
 if(!state.trip&&(reserved24(modelID())||!routeOK24(modelID(),4)))return dispatch24()
 const today=dayKey(),n=1+(Math.floor((Date.now()+20700000)/86400000)%4)
 let a=state.trip?[[L('Continue','जारी राख्नुहोस्'),'start()'],[L('Leave job…','काम छोड्नुहोस्…'),'choose(0)']]:
 corridorRows39().filter(i=>routeOK24(modelID(),i)).map(i=>[corridorName(i)+' · '+corridors[i].at(-1)[0]/1000+L(' km',' किमि'),'routeSelect('+i+')'])
 if(!state.trip){
 a.unshift([L('Yatra Taxi · requests','यात्रा ट्याक्सी · अनुरोधहरू'),'rides21()'])
 a.push([L('Free roam · ','स्वतन्त्र यात्रा · ')+corridorName(state.region||3),'routeSelect('+(state.region||3)+',true)'])
 if(state.claimed!==today)a.push([L('Daily express · ','आजको विशेष · ')+corridorName(n)+' + 5,000','routeSelect('+n+',false,true)'])
 a.push([L('Kathmandu Valley','काठमाडौं उपत्यका'),'valleyMenu27()'],[L('Open World','खुला संसार'),'regionalMenu61()'])
 a.push([L('Original routes','पुराना मार्ग'),'routeSelect(0)'])
 }
 a.push([L('Company & used vehicles','कम्पनी र पुराना गाडी'),'company()'],[L('Profiles','चालक प्रोफाइल'),'profiles()'],[L('Close','बन्द'),'closePanel()'])
 grid(L('Dispatch','यात्रा केन्द्र'),L('Choose a route, then start from the garage. Intercity routes use compressed game distances.','मार्ग छानेर ग्यारेजबाट सुरु गर्नुहोस्। स्वतन्त्र यात्रा रोजिएको मार्गमा हुन्छ।'),a)
}
function grid(t,d,a){panel(t,d,a);$('panel').className='sheet';$('panel').scrollTop=0}
function slotKey(i){return i===0?'yatra':'yatra'+i}
function profiles(){
 grid(L('Driver profiles','चालक प्रोफाइल'),L('Separate vehicles, settings and journeys','अलग गाडी, सेटिङ र यात्राहरू'),[0,1,2].map(i=>{
 let v=valid10(localStorage[slotKey(i)])||valid10(localStorage[slotKey(i)+'.prev'])||{}
 return [(i===profile?'✓ ':'')+L('Driver ','चालक ')+(i+1)+' · '+money(v.cash||0),'switchSlot('+i+')']
 }).concat([[L('Back','फर्कनुहोस्'),'dispatch()']]))
}
function switchSlot(i){save();localStorage.driverSlot=String(i);location.reload()}
function company(){
 let v=owned(),a=[[L('Fleet office','सवारी कार्यालय'),'hub10()']],d=modelName(modelID())+' · '+money(state.cash)+'<br>'+L('Level ','तह ')+(1+Math.floor(state.xp/100))+' · '+state.xp+L(' XP · Reputation ',' अनुभव · प्रतिष्ठा ')+state.rep+'/100'
 if(!state.firm){
 d+='<br><input id="firm" maxlength="26" placeholder="'+L('Company name','कम्पनीको नाम')+'">'
 a.push([L('Register company','कम्पनी खोल्नुहोस्'),"registerFirm()"])
 }else{
 d+='<br>'+L('Each completed shift pays available hired drivers for one job. Insurance costs 120 per shift and covers 75% of repairs.','प्रत्येक यात्रापछि उपलब्ध चालकको कमाइ आउँछ। बीमा प्रति यात्रा १२० र मर्मतको ७५% समेट्छ।')
 if(!state.trip){
 if(!v)a.push(planCredit41(state,modelID())>0?[L('Continue ownership plan','स्वामित्व योजना जारी'),'planMenu41('+modelID()+')']:[L('Buy used · ','पुरानो किन्नुहोस् · ')+money(usedOffer32(modelID()).price),'invest(0)'])
 else{
 d+='<br>'+L('Odometer ','दूरी ')+Math.round(v.meters/1000)+L(' km',' किमि')
 if(!v.driver)a.push([L('Hire driver · 2,000','चालक राख्नुहोस् · २,०००'),'invest(1)'])
 else d+=' · '+L('Staff driver ','चालक ')+['माया','सुमन','दीपक'][state.k]
 a.push([(v.insured?'✓ ':'')+L('Insurance','बीमा'),'invest(2)'])
 for(let i=0;i<3;i++)if(!v['mod'+i])a.push([L(['Engine','Brakes','Suspension'][i],['इन्जिन','ब्रेक','सस्पेन्सन'][i])+' · 3,000','invest('+(i+3)+')'])
 if(!v.due)a.push([L('Sell vehicle…','गाडी बेच्नुहोस्…'),'sellAsk()'])
 }
 }else d+='<br>'+L('Finish this trip to change the fleet.','गाडी बदल्न यात्रा सक्नुहोस्।')
 }
 a.push([L('Depot & jobs','डिपो र काम'),'depot32()'],[L('Dealership','शोरुम'),'career()'],[L('Back','फर्कनुहोस्'),'dispatch()'])
 grid('',d,a);$('panel').querySelector('h2').textContent=state.firm||L('Transport company','यातायात कम्पनी')
}
function registerFirm(){let s=$('firm').value.trim();if(s)state.firm=s;dress10();save();company()}
function sellAsk(){panel(modelName(modelID()),L('Sell for ','बिक्री मूल्य ')+money(stickers[modelID()]*.4)+'?',[[L('Sell','बेच्नुहोस्'),'sellCar()'],[L('Cancel','रद्द'),'company()']])}
function sellCar(){if(state.owned.filter(Boolean).length<=1)return notice(L("Keep one vehicle","एक सवारी राख्नुहोस्"));if(!owned()||owned().due||state.trip)return;state.cash+=stickers[modelID()]*.4;state.owned[modelID()]=null;refresh();save();company()}
function invest(i){
 let v=owned(),cost=[usedOffer32(modelID()).price,2000,0,3000,3000,3000][i]
 if(state.trip||!state.firm||!!v===(i===0))return
 if(!i&&planCredit41(state,modelID())>0)return planMenu41(modelID())
 if(state.cash<cost){$('panel').querySelector('p').textContent=L('Insufficient funds · ','रकम अपुग · ')+money(cost-state.cash);return}
 if(!i)state.owned[modelID()]={active:true,due:0,paint:state.k,jobs:0,meters:usedOffer32(modelID()).km*1000,used:true,condition32:usedOffer32(modelID()).condition}
 else if(i===1)v.driver=true
 else if(i===2)v.insured=!v.insured
 else v['mod'+(i-3)]=true
 if(!i)clearRental41(state,modelID());state.cash-=cost;save();refresh();company()
}
function mod(i){return tr?.owner&&owned()?.['mod'+i]?1:0}
function accounts(r,repair){
 const fleet38=settleFleet38(state,r,modelID(),catalogue);let wages26=fleet38.wages,staff=fleet38.net,premium=0,cover=0,bonus=0
 state.owned.forEach((v,i)=>{
 if(!v)return
 if(v.insured){premium+=120;if(i===modelID()&&r.owner)cover=Math.round(.75*repair)}

 })
 if(r.daily&&state.claimed!==r.daily&&r.damage<20&&!r.fines){bonus=5000;state.claimed=r.daily}
 let tips=r.owner?Math.round(r.tickets*r.comfort/100*(r.contract?.line28 ? .05 : 1)):0
 let express11=r.contract?.deadline11&&r.clock<=r.contract.deadline11?Math.round(r.gross*.2):0
 state.xp+=10+Math.floor((r.contract?.distance||endpoint())/500)+Math.floor(r.comfort/20)
 state.rep=clamp(state.rep+(r.fines||r.comfort<70?-4:2),0,100)
 const date26=day26(),overhead26=state.days26?.[date26]?0:state.owned.filter(Boolean).length*55
 return {date26,fleet38,wages26,overhead26,express11,stars11:state.k!==2?max(1,Math.round(r.comfort/20)):0,staff,premium,cover,bonus,tips,fines:r.fines,tickets:r.tickets,comfort:Math.round(r.comfort),extra:express11-overhead26+staff-premium+cover+bonus+tips-r.fines}
}
function statement(x){
 if(!x)return ''
 let d=line(L('Comfort','आराम'),x.comfort+'%')+statement31(x)
 if(x.stars11)d+=line(L('Passenger rating','यात्रु मूल्याङ्कन'),'★'.repeat(x.stars11))
 d+=fleetStatement38(x.fleet38)+passengerStatement38(x);
 for(let [n,en,np] of [[-x.overhead26,'Daily fleet costs','दैनिक खर्च'],[x.express11,'On-time bonus','समय बोनस'],[x.tickets,'Tickets issued (NPR)','टिकट रकम'],[x.tips,'Owner fare share','धनीको भाडा'],[x.staff,'Fleet net','गाडीको आय'],[-x.premium,'Premiums','बीमा शुल्क'],[x.cover,'Coverage','बीमा भुक्तानी'],[x.bonus,'Daily bonus','दैनिक बोनस'],[-x.fines,'Fines','जरिवाना']])if(n)d+=line(L(en,np),money(n))
 return d
}
function preflight(){
 if(state.trip){start();return}
 const q=independent()&&owned()?.used
 grid(L('Pre-trip inspection','यात्रा अघिको जाँच'),modelName(modelID())+' · '+routeName(endpoint())+line(L('Fuel • coolant','इन्धन • तापक्रम'),'100% · 68°C')+line(L('Tyres • brakes','टायर • ब्रेक'),(q?'70%':'100%')+' · '+L('OK','ठीक'))+line(L('Lights • mirrors','बत्ती • ऐना'),L('Ready','तयार'))+(state.special?L('Finish with less than 20% damage and no fines for the daily bonus.','दैनिक बोनस पाउन क्षति २०% भन्दा कम र जरिवाना शून्य हुनुपर्छ।'):''),[[L('Depart →','सुरु →'),'start()'],[L('Garage','ग्यारेज'),'closePanel()']])
}

;
// roads.js
// A fork rejoins the main road after 270 metres. Select the branch before the split.
function forkBase(s){return Math.floor((s-470)/2450)*2450+650}
function forkWave(s){let d=s-forkBase(s);return d>0&&d<270?28*sin(pi*d/270)**2:0}
function branch(s){return roadKind&&tr?.paths?.[forkBase(s)]?forkWave(s):0}
function pickRoad(alt){
 const f=forkBase(tr.s)
 if(!roadKind||f<tr.s||f-tr.s>180)return
 tr.paths[f]=alt;resetTerrain();save()
}
function dirt(s){
 if(isWorld())return 0
 if(!roadKind||lesson)return 0
 if(branch(s)>3)return 1
 if(roadKind===4&&s%1600>820)return s%1600>1270?2:1
 if(roadKind!==3&&s%3900>3590)return 1
 return 0
}
function grip(s){return [1,.81,wet(s)>.5?.54:.67][dirt(s)]}
function crossing(s){let period=roadKind===3?440:1700;return Math.round((s-320)/period)*period+320}
function red(s){return ((tr.clock+Math.floor(s/127))%22)<9}
function checkpoint(s){return Math.round((s-1070)/3300)*3300+1070}
function works(s){return roadKind&&s%3100>=1820&&s%3100<1910}
function scenery(s,x,y){
 if(lesson)return
 let z=-s,city=roadKind===3
 if(roadKind===4&&!inTunnel(s)&&s%1000>150&&s%1000<460){
 for(let side of [-1,1]){
 let edge=side*3.99
 strip(s,s+2,edge-.105,edge+.105,0xffd679,.04)
 strip(s,s+2,side*4.18,side*5.04,0x776652,.044)
 if(s%10===0){
 box(0xf8e9bd,x+side*4.36,y+.36,z,.21,.73,.25)
 box(0xd25122,x+side*4.36,y+.59,z,.22,.2,.26)
 }
 }
 if(s%1000===160)label(scene,'साँघुरो मोड ↱',3.6,.94,x-5.7,y+2.44,z,'#f7b646','#342219')
 }
 if(city&&s%16===0&&!clean(s)&&!inTunnel(s)){
 for(let side of [-1,1]){
 box(0xb1a79a,x+side*6.36,y+.058,z,2.21,.14,16)
 box(0xd7c7ad,x+side*5.31,y+.14,z,.23,.18,16)
 }
 }
 if(roadKind){
 let wave=forkWave(s),next=forkWave(s+2),dir=branch(s)>0?-1:1
 if(wave||next){
 color.set(dir===1?0xa07c51:0x495259)
 const a=x+dir*wave,b=X(s+2)+dir*next
 for(let [dx,j] of [[-5,0],[5,0],[-5,2],[-5,2],[5,0],[5,2]])point((j?b:a)+dx,height(s+j)-.015,z-j)
 }
 if(s===forkBase(s)-64)label(scene,'सिधा ↑   /   गाउँ ↗',5,1.2,x-6,y+3,z)
 if(s===crossing(s)){
 for(let i=-4;i<=4;i++)strip(s,s+3,i-.29,i+.29,0xe3e3d0,.038)
 box(0x293941,x-5.6,y+2.55,z,.18,5.1,.18)
 box(0x142232,x-5.6,y+4.38,z,.83,1.46,.46)
 for(let a of [-1,1])box(0x434749,x+11*a,y-.13,z,12,.21,7)
 }
 if(s===checkpoint(s)){
 box(0xdee7eb,verge23(s,2)-8.4,y+1.32,z,3.4,2.65,3.2);box(0x1a4766,verge23(s,2)-8.4,y+1.86,z+1.62,2.76,.98,.08)
 label(scene,'ट्राफिक प्रहरी · ३०',4,.86,verge23(s,2)-8.4,y+3,z+1.72,'#1e4674')
 }
 if(works(s)&&s%6===0){
 part(cone,0xe76a21,x-4.6,y+.53,z,.69,1.1,.69);box(0xffeacf,x-4.6,y+.47,z,.42,.13,.42)
 if(s%3100===1860){
 box(0xe19c35,verge23(s,4)-9,y+1,z,3,2,4);box(0x272e37,verge23(s,4)-9,y+2.4,z-1,2.1,1.65,2)
 box(0xf3ac38,verge23(s,4)-9,y+3,z+2,.7,.68,6,0,0,-.6)
 label(scene,'मर्मत · २०',3,.88,x-6,y+2.5,z+37,'#feb53d','#172632')
 }
 }
 }
 if(inTunnel(s))return
 if(s%80===0){
 box(0x394451,x-5.32,y+3.2,z,.14,6.5,.14);box(0x414e54,x-4.07,y+6.43,z,2.69,.13,.2)
 box(0xffe98d,x-3.1,y+6.32,z,.8,.12,.37)
 }
 if(city&&s%16===0&&!clean(s)){
 if((s/16)%3!==0)shop24(s,abs(s/16))
 for(let sign of ((s/16)%3===0?[-1,1]:[1])){
 let h=3+Math.floor(rand()*5),b=verge23(s,6,sign)+sign*12
 box(0x898174,b,y-2.18,z,8.43,4.35,11.3)
 shopWalls18(b,y,z,8,11,h*3,h+sign)
 let kind=abs(s/16+sign*5)%12
 label(scene,facades24[kind],5,.91,b-sign*4.19,y+2.64,z,['#984229','#1a5b50','#243e60'][kind%3],'#ffebc9',-sign*pi/2)
 box([0xb7b1a4,0xcf8262,0xaecac8,0xe6c393][h%4],b,y+h*1.5-1,z,8,h*3+2,11)
 box(0x364754,b,y+h*3+.14,z,8.4,.28,11.45)
 for(let f=0;f<h;f++){
 for(let j=-2;j<=2;j++){
 box((j+f+h)%4===0?0xa8845a:0x25445a,b-sign*4.03,y+f*3+1.55,z+j*1.92,.1,1.64,1.35)
 box(0xe3daca,b-sign*4.15,y+f*3+.71,z+j*1.92,.36,.11,1.65)
 }
 if(f===0)box(0x23665c,b-sign*4.4,y+2.72,z,.98,.24,10,-sign*.12)
 for(let j=-1;j<=1;j++)box(0x294254,b+2.45*j,y+f*3+1.6,z+5.53,1.61,1.54,.11)
 }
 }
 }else if(s%144===0&&s>0&&!clean(s)&&!city&&!((s<6000?(s+300)%300<82:(s+105)%730<136))){
 let b=verge23(s,5)-18
 shopWalls18(b,y,z,7,5.99,5.3,0)
 box(0x994433,b,y+2.6,z,7,5.5,6)
 for(let h of [2.42,5.25])for(let a of [-1,1])box(0x3e2921,b+a*2.1,y+h+.65,z,4.58,.21,7.6,-a*.34)
 for(let j=-1;j<=1;j++){
 box(0x44261e,b+j*2,y+3.9,z+3.11,1.34,1.61,.22)
 for(let i=-1;i<=1;i++)box(0xbc8352,b+j*2+i*.29,y+3.9,z+3.24,.065,1.55,.09)
 }
 }
}
const followers=[0,1,2,0,1].map(k=>({k,m:vehicle(k,false)}))
const bulbs=new T.Group();scene.add(bulbs)
const trafficLight=new T.Mesh(new T.SphereGeometry(.29,10,8),new T.MeshBasicMaterial());scene.add(trafficLight)
const litRoad=new T.PointLight(0xffcd83,0,23);scene.add(litRoad)
const lightBlocks=Array.from({length:7},()=>{
 let g=new T.Group();bulbs.add(g)
 box(0xffefb6,-3.1,6.22,0,.91,.14,.41)
 for(let j=0;j<3;j++)box(0xffc780,-11+2.45*(j-1),4.6,5.61,1.32,1.26,.11)
 let m=batch(g);m.material=new T.MeshBasicMaterial({vertexColors:true});return g
})
const conductor=walkers[2].g.clone(),pedestrian=walkers[1].g.clone();scene.add(conductor,pedestrian)
const hand=new T.Group();conductor.add(hand);hand.position.set(.27,1.28,0)
box(0xb87753,0,-.27,0,.12,.55,.14);box(0xf6d079,0,-.6,0,.26,.16,.03);batch(hand)
function resetCars(){
 followers.forEach((a,i)=>Object.assign(a,{s:tr.s+80+i*33,offset:-2.45,v:7,wait:0,passing:null,stop:tr.s+190+rand()*100}))
}
function cars(dt){
 if(!roadKind||lesson)return
 for(let a of followers){
 if(a.s<tr.s-58||a.s>tr.s+420){a.s=tr.s+244+rand()*90;a.wait=0;a.stop=a.s+100+rand()*165;a.passing=null}
 let limit=[15,11,8][a.k],junction=crossing(a.s),gap=junction-a.s
 const line24=gate24(a,1);limit=min(limit,approach24(line24))
 if(a.k===1&&a.s>=a.stop){a.wait=3+rand()*6;a.stop=a.s+240+rand()*360}
 a.wait=max(0,a.wait-dt)
 let front=followers.find(b=>b!==a&&b.s>a.s&&b.s-a.s<32&&abs(b.offset-a.offset)<2.2)
 if(front&&!a.passing&&a.v>front.v+1&&gap>75&&!traffic.some(b=>b.s>a.s-15&&b.s<a.s+165)&&!followers.some(b=>b.passing))a.passing=front
 if(a.passing&&(a.s>a.passing.s+13||a.passing.s-a.s>56))a.passing=null
 a.offset+=((a.passing?1.45:a.wait?-3.9:-2.5)-a.offset)*dt*2.4
 if(front&&abs(a.offset-front.offset)<2)limit=min(limit,max(0,front.s-a.s-12))
 if(tr.s>a.s&&abs(tr.x-X(tr.s)-a.offset)<2)limit=min(limit,max(0,tr.s-a.s-11))
 a.v+=clamp((a.wait?0:limit)-a.v,-6*dt,2*dt);a.s+=min(line24,a.v*dt);if(line24<.02)a.v=0
 }
}
function rules(old){
 if(!roadKind||lesson)return
 const r=tr,c=crossing(old),p=checkpoint(old)
 if((r.s>=c&&old<c&&red(c))||(r.s>=p&&old<p&&abs(r.v)>8.35)){
 let marker=old<c&&r.s>=c?c:p
 if(!r.free&&r.lastFine!==marker){r.fines+=350;r.lastFine=marker;notice(L('Traffic fine • NPR 350','जरिवाना • रु ३५०'))}
 }
}
function drawRoad(t){
 const active=mode!=='menu'&&!lesson
 const s=active?tr.s:0,c=crossing(s),night=sky.material.uniforms.darkness.value>.35
 bulbs.visible=active&&night;litRoad.intensity=bulbs.visible?100:0
 if(bulbs.visible){
 const n=Math.round(s/80)*80
 litRoad.position.set(X(n)-3,height(n)+6,-n)
 lightBlocks.forEach((g,i)=>{let d=n+(i-2)*80;g.visible=!inTunnel(d);g.position.set(X(d),height(d),-d);g.children[0].geometry.setDrawRange(0,roadKind===3&&!clean(d)?144:36)})
 }
 for(let a of followers){a.m.visible=!!(active&&roadKind&&abs(a.s-s)<215);if(a.m.visible){show24(a);place(a.m,a.s,a.offset)}}
 trafficLight.visible=!!(active&&roadKind&&abs(s-c)<210)
 pedestrian.visible=trafficLight.visible&&red(c)
 if(trafficLight.visible){
 const amber24=(tr.clock+Math.floor(c/127))%22>=19;trafficLight.position.set(X(c)-5.6,height(c)+(red(c)?4.7:amber24?4.38:4.05),-c+.29);trafficLight.material.color.set(red(c)?0xff2815:amber24?0xffbf13:0x35ff80)
 place(pedestrian,c+1,((tr.clock+Math.floor(c/127))%22)*1.34-6)
 for(let j=1;j<=2;j++)pedestrian.children[j].rotation.x=sin(tr.clock*8+j*pi)*.54
 }
 conductor.visible=active&&state.k!==2&&boarding>0
 if(conductor.visible){
 let m=fleet[state.k];conductor.position.copy(m.position).add(new V(-car().w/2-.84,0,m.userData.door.z+.91).applyAxisAngle(new V(0,1,0),tr.yaw))
 conductor.rotation.y=tr.yaw+pi;hand.rotation.x=-1.18+sin(t*.013)*.56
 }
}

;
// systems.js
let look=0,tiltInput=0,padTurn=0,padGas=false,padBrake=false,adaptive=0,lastTune=0
const hudGroups=['steer','drive','dial','shifts','tools','info','nav','aux','utility','routeHint','action','service','notice']
function initSystems(){
 const r=tr
 setWorld();resetCars()
 r.brakeWear??=0;r.temp??=68;r.tyre??=r.owner&&owned()?.used?70:100;r.flat??=false;r.paths??={};r.hand=false;r.hold=0;r.roll=0;r.tickets??=0;r.manifest??=[];r.fines??=0;r.comfort??=100;r.free=!r.contract&&(!!state.free||!!r.network)&&!lesson
 if(!r.network&&!lesson&&state.special&&!r.daily&&state.claimed!==dayKey())r.daily=dayKey()
 look=0;padTurn=0;padGas=padBrake=false
 if(r.free){r.loaded=!r.network;if(!r.network)r.owner=false;r.gross=0;zone.visible=false}
 show('utility',true);$('utility').onclick=handbrake
 $('layoutDone').textContent=L('Done','ठीक छ');$('resetLayout').textContent=L('Reset','रिसेट')
 $('mapBack').textContent=L('Resume','जारी राख्नुहोस्')
 $('atlas').querySelector('span').textContent=L('● You · Stop · F Fuel · ! Detour · Tap to zoom','● तपाईं · बिसौनी · F इन्धन · ! घुमाउरो · थिचेर हेर्नुहोस्')
}
function handbrake(){
 if(mode!=='drive'||walking)return
 tr.hand=!tr.hand;cruise=false
}
function systems(dt){
 const r=tr,v=abs(r.v),grade=isWorld()?grade8():roadGrade(r.s)
 if(lesson)return
 if(!isWorld())cars(dt)
 const gas=(keys.gas||cruise||padGas)&&r.engine&&!keys.brake&&!padBrake
 r.temp=clamp(r.temp+dt*((gas?.39+(r.loaded?.12:0)+max(0,grade)*1.4+(r.flat?.46:0)+r.damage*.004+(r.loaded&&heavy17()?.055:0):0)-(r.temp-(r.engine?68:34))*(.015+v*.00044)),32,120)
 if(r.temp>=116&&r.engine){r.engine=false;cruise=false;notice(L('Overheated · cool below 100°C','तात्यो · १००°C मुनि चिस्याउनुहोस्'))}
 if(keys.brake||padBrake)r.brakeWear=min(100,r.brakeWear+dt*v*.009)
 const harsh=dirt(r.s)&&v>13
 r.tyre=max(0,r.tyre-dt*v*(.00063+(harsh?.003:0)+(r.hand?.014:0)))
 if(!r.flat&&(r.tyre<=0||r.tyre<32&&surface(r.s,r.x-X(r.s))<0&&v>14)){
 r.flat=true;cruise=false;notice(L('Puncture · stop to fit spare','टायर पन्चर · रोकेर फेर्नुहोस्'))
 }
 if((keys.brake||padBrake)&&v<.55)r.hold=(r.loaded?3.1:2.6)+(typeof d48active==='function'&&d48active()&&state.hill&&grade>.055?.65:0)
 else r.hold=max(0,r.hold-dt)
 if(state.gears===2&&r.engine&&!keys.clutch&&!r.rev&&r.gear>1&&(r.bite13??1)>.8&&v<.64*(r.gear-1)&&(gas||r.wasRolling)){
 r.engine=false;cruise=false;r.gear=1;notice(L('Stalled · Cab → Ignition','इन्जिन बन्द · फेरि सुरु गर्नुहोस्'))
 }
 r.wasRolling=v>1.4
 if(isWorld())return
 const turnForce=(ang(r.s+1)-ang(r.s-1))*.5*v*v+r.steer*v*.68
 r.roll+=(clamp(-turnForce*.006,-.108,.108)*(1-.36*mod(2))-r.roll)*dt*4
 if(r.loaded&&state.k!==2&&(harsh||abs(r.roll)>.092||r.hand&&v>5)){
 let prev=r.comfort;r.comfort=max(0,r.comfort-dt*1.15)
 if(Math.floor(prev/15)!==Math.floor(r.comfort/15))notice(L('Passenger · Please drive gently!','यात्रु · बिस्तारै चलाउनुहोस्!'))
 }
}
function movement(u,dt,gas){
 const r=tr
 if(r.hand)return max(0,abs(r.v)-dt*7)
 if(!gas&&r.hold>0&&state.hill&&abs(r.v)<.55)return 0
 if(lesson)return u
 if(isWorld()&&!gas&&!r.rev&&!keys.brake&&!padBrake&&abs(r.v)<1.15&&grade8()>.042&&(!state.hill||!r.hold)&&r.v<.14)return -min(1.12,abs(r.v)+dt*grade8()*6)
 if(isWorld())return r.flat?min(u,max(4,abs(r.v)-dt*6)):u
 if(!gas&&!keys.brake&&!padBrake&&!r.rev&&state.gears===2&&keys.clutch&&height(r.s+1)-height(r.s)>.04&&r.s>1&&r.v<.15)return -min(1.3,abs(r.v)+dt*.4)
 let cap=r.flat?4:dirt(r.s)===2?10:dirt(r.s)?15:99
 if(roadKind&&!r.rev){
 for(let a of followers){
 let gap=a.s-r.s
 if(gap>0&&gap<45&&abs(r.x-X(r.s)-a.offset)<2.22)cap=min(cap,max(0,a.v+(gap-13)*.68))
 }
 }
 return min(u,max(cap,abs(r.v)-dt*6))
}
function tickets(){
 const r=tr
 if(lesson||r.free||state.k===2)return
 const finish=r.loaded&&target()===endpoint();
 arriveSeats39(r,finish);
 if(finish){delete r.serviceQueue39;return}
 const count=r.onboard24=r.serviceQueue39?.board||demand24(target(),(r.stage||0)+1,r)
 const next=remainingStops()[r.loaded?(r.stage||0)+1:0]
 boardSeats39(r,next);delete r.serviceQueue39;
 const price=15+Math.ceil((next-target())*.004)
 for(let i=0;i<count;i++){
 let fare=i%6===0?Math.round(price*.6):price
 r.manifest.push([target(),next,fare]);r.tickets+=fare
 }
}
function fareList(){
 let d=line(L('Tickets','टिकट'),tr.manifest.length)+line(L('Total','जम्मा'),money(tr.tickets))
 d+=tr.manifest.map(([a,b,f],i)=>line('#'+(i+1)+' · '+a/1000+' → '+b/1000+' km',money(f))).join('')
 panel(L('Passenger ledger','यात्रु विवरण'),d,[[L('Resume','जारी राख्नुहोस्'),'resume()']])
}
function spare(){
 if(abs(tr.v)>.2)return
 tr.tyre=85;notice(L("Spare fitted","जगेडा टायर जडान भयो"));tr.flat=false;tr.fixed+=8;save();cabPanel()
}
function newHUD(){
 let r=tr,s=r.s,c=crossing(s),f=forkBase(s),p=checkpoint(s)
 show('utility',!walking);$('utility').textContent=r.hand?L('Ⓟ Release','Ⓟ खोल्नुहोस्'):L('Ⓟ Park','Ⓟ रोक्नुहोस्')
 $('utility').classList.toggle('on',r.hand)
 if(!lesson){
 $('condition').innerHTML+='<br>'+Math.round(r.temp)+'°C · '+L('Tyre ','टायर ')+Math.round(r.tyre)+'%'
 if(state.k!==2&&r.loaded&&!r.free)$('condition').innerHTML+='<br>'+L('Comfort ','आराम ')+Math.floor(r.comfort)+'%'
 }
 if(r.free){show('action',false);$('dest').textContent=L('Free roam','स्वतन्त्र यात्रा')+' · '+(s/1000).toFixed(1)+' km'}
 if(r.hand&&!precision)$('dest').textContent=L('Release parking brake','हाते ब्रेक खोल्नुहोस्')
 if(r.flat)$('dest').textContent=L('Stop → Cab → Spare','रोक्नुहोस् → क्याबिन → जगेडा')
 if(r.temp>107)$('dest').textContent=L('Ease off · hot engine','ग्यास घटाउनुहोस्')
 let msg=''
 if(roadKind&&!boarding){
 if(f-s<180&&f>s+3)msg='<button onclick="pickRoad(false)">'+(!r.paths[f]?'✓ ':'')+L('↑ Highway','↑ राजमार्ग')+'</button> <button onclick="pickRoad(true)">'+(r.paths[f]?'✓ ':'')+L('↗ Village','↗ गाउँ')+'</button>'
 else if(c>s&&c-s<104)msg=(red(c)?L('🔴 Stop','🔴 रोक्नुहोस्'):L('🟢 Go','🟢 जानुहोस्'))+' · '+Math.round(c-s)+' m'
 else if(p>s&&p-s<155)msg=L('Police · 30 km/h','प्रहरी · ३० किमि/घण्टा')
 else if(works(s+35))msg=L('Roadworks · 20 km/h','मर्मत · २० किमि/घण्टा')
 else if(dirt(s))msg=dirt(s)===2?L('Mud','हिलो'):L('Gravel','ग्राभेल')
 }
 show('routeHint',!!msg&&!walking)
 if($('routeHint').innerHTML!==msg)$('routeHint').innerHTML=msg
}
function tune(fps,t){
 adapt19(fps,t);if(saver31||state.flag19||scale19>.701&&fps<45)return
 if(state.eco||!state.adapt||mode!=='drive'||document.hidden||t-lastTune<(lastTune?7500:3200))return
 let goal=min(60,[30,45,60,90,120][state.fps])
 adaptive=clamp(adaptive+(fps<goal*.52?-3:fps<goal*.72?-1:fps>goal*.94?1:0),-4,12)
 if(adaptive<=-3&&state.quality>0||adaptive>=8&&state.quality<3){
 state.quality+=adaptive<0?-1:1;adaptive=0;lastTune=t;quality()
 }
}
let photo=false,azimuth=0,elev=.25,radius=12,pan=0
function photoStart(){
 closePanel();photo=true;$('photoTools').classList.remove('invisible');show('hud',false);show('photoTools',true);azimuth=.64;elev=.23;radius=car().l+6;pan=0
}
function photoEnd(){photo=false;show('photoTools',false);show('hud',true)}
function lens(){
 if(photo){
 let c=fleet[state.k].position.clone();c.y+=car().h*.5+pan;fleet[state.k].visible=true
 camera.position.copy(c).add(new V(radius*cos(elev)*sin(azimuth),radius*sin(elev),radius*cos(elev)*cos(azimuth)))
 camera.lookAt(c);zone.visible=false
 }else if(mode!=='menu'&&!walking){camera.rotation.y+=look;zone.visible=!tr.free}
}
let anchor
addEventListener('pointerdown',e=>{
 if(photo&&$('photoTools').classList.contains('invisible')){$('photoTools').classList.remove('invisible');return}
 if(e.target.closest('button,#nav,#dialog,#dial,input,#atlas'))return
 if(photo||mode==='drive'&&!walking)anchor=[e.clientX,e.clientY,photo?azimuth:look,elev,e.pointerId]
})
addEventListener('pointermove',e=>{
 if(!anchor||anchor[4]!==e.pointerId)return
 let a=anchor[2]+(anchor[0]-e.clientX)*.007
 if(photo){azimuth=a;elev=clamp(anchor[3]+(e.clientY-anchor[1])*.006,-.06,1.48)}
 else look=clamp(a,-1.51,1.51)
})
for(let key of ['pointerup','pointercancel'])addEventListener(key,e=>{if(anchor?.[4]===e.pointerId){anchor=null;look=0}})
function gamepadInput(x,g,b){
 if(mode!=='drive')return
 padLevel9=[clamp(g,0,1),clamp(b,0,1)];padTurn=abs(x)>.13?-x:0;padGas=g>.18;padBrake=b>.18
}
function padKey(k,down){
 if(k===108&&down){if(mode==='pause')resume();else pause();return}
 if(mode!=='drive')return
 if(k===96)keys.gas=down
 if(k===97)keys.brake=down
 if(down)({99:board,100:view,102:reverse,103:honk,106:handbrake})[k]?.()
}

addEventListener('deviceorientation',e=>{if(typeof state!=="undefined"&&state.gyro&&!window.androidMotion)browserTilt13(e.beta,screen.orientation?.angle??window.orientation??90)})
function diesel(){
 const turbo=ctx.createOscillator(),vol=ctx.createGain()
 turbo.type='sine';turbo.connect(vol);vol.connect(gain);vol.gain.value=0;turbo.start()
 boost=(u,th)=>{turbo.frequency.setTargetAtTime(380+catalogue[modelID()][4]*2.1+u*49,ctx.currentTime,.26);vol.gain.setTargetAtTime(th?.065:0,ctx.currentTime,.16)}
}
let boost=()=>{},thunderAt=0
function storm(t){
 sky.material.uniforms.wind.value=t*.000021
 if(mode==='drive'&&state.weather===4&&!inTunnel(tr.s)&&t>=thunderAt){
 thunderAt=t+12000+rand()*13000
 $('bolt').animate([{opacity:.56},{opacity:0}],{duration:420})
 // Lightning remains visual; background thunder is muted.
 }
}
// Timed precision practice runs in a separate copy of the profile.
let precision=false
function schoolMenu(){
 grid(L('Driving school','ड्राइभिङ अभ्यास'),L('In precision mode, stop within 65 cm of each mark. Reverse into the last bay and set the handbrake.','सटीक अभ्यासमा प्रत्येक चिन्हको ६५ सेमिभित्र रोक्नुहोस्। अन्तिम ठाउँमा पछाडि लगेर हाते ब्रेक लगाउनुहोस्।'),[[L('Basic course','सामान्य अभ्यास'),'training()'],[L('Precision parking','सटीक पार्किङ'),'training(true)'],[L('Back','फर्कनुहोस्'),'closePanel()']])
}
function precisionStop(){
 return abs(tr.s-target())<.65&&abs(tr.x-X(tr.s)+2.5)<.38&&abs(tr.yaw-ang(tr.s))<.14&&abs(tr.v)<.09&&(stepNo!==2||tr.rev&&tr.hand)
}
function polish(){
 fleet.forEach((g,k)=>{
 let {w,l,h}=specs[k],d=l/2
 for(let side of [-1,1]){
 for(let j=0;j<5;j++)box(0xffd77e,side*(.09+.18*j),h-.046,-d+[.58,.22,.06][k],.11,.046,.06)
 for(let j=0;j<3;j++)box([0xe74832,0xffa129,0xe6dfbd][j],side*(w/2-.2),1.02+.105*j,d+.092,.29,.085,.064)
 if(k===2){
 box(0x383f41,side*(w/2-.15),.64,0,.35,.39,1.65)
 part(cyl,0x89939a,side*.96,2.18,-d+2.65,.112,3.07,.112)
 for(let j=0;j<5;j++)box(0x252a2c,side*(w/2+.03),2.22,-d+2.67+j*1.14,.065,2.28,.07)
 }else{
 for(let z=-d+.8;z<d-.7;z+=1.4)box(0xffdf89,side*(w/2+.05),h-.14,z,.04,.076,.14)
 box(0x28383c,side*.76,h+.29,0,.06,.065,l*.73)
 }
 }
 if(k===0){
 for(let j=0;j<3;j++)box([0xa8482f,0x315478,0xcba37b][j],.06,h+.31,-.8+j*.85,1.22,.44,.76)
 for(let side of [-1,1])box(0x25353c,side*.39,h+.54,0,.045,.024,2.66)
 }
 if(k===1){
 for(let a of [.64,1.02])box(0xa2afb1,a,h*.59,d+.19,.05,h*.83,.054)
 for(let i=0;i<9;i++)box(0x97aaaf,.83,.82+i*.33,d+.19,.42,.047,.064)
 }
 batch(g)
 const p=interiors[k]
 if(k===2){
 for(let j=0;j<3;j++){
 part(cyl,0x172026,-.41+j*.079,-.23,-.707,.074,.022,.074,0,0,pi/2)
 box(0xf29842,-.41+j*.079,-.229,-.689,.004,.05,.005,j-.8)
 }
 }else if(k===0){
 box(0x122536,.36,-.20,-.72,.11,.186,.02)
 box(0x50797e,.36,-.198,-.707,.091,.149,.01)
 for(let j=-1;j<=1;j++)box(0xffce76,.36+j*.014,-.20+j*.044,-.70,.009,.055,.005,-j*.39)
 }else{
 box(0x543121,-.365,-.265,-.704,.249,.114,.03)
 for(let j=0;j<5;j++)box(j===3?0xe99541:0xdec299,-.45+j*.041,-.25,-.682,.026,.054,.012)
 }
 batch(p)
 })
}
polish()
function hudName(id){return L(id,({steer:'दिशा',drive:'ग्यास',dial:'पाङ्ग्रा',shifts:'गियर',tools:'साधन',info:'सूचना',nav:'मार्ग',aux:'हर्न',utility:'हाते ब्रेक',routeHint:'बाटो',action:'कार्य',service:'सेवा',notice:'सन्देश'})[id])}

function roadGrade(s){return (height(s+1)-height(s-1))*.5*(roadKind===4?cos(ang(s)):1)}

;
// network.js
// East is +x, south is +z. Coordinates in metres, shared by GPS and rendering.
const junctions=[
 [-650,-470],[-315,-470],[0,-470],[320,-470],[680,-470],
 [-650,0],[-315,0],[0,0],[320,0],[680,0],
 [-650,430],[-315,430],[0,430],[320,430],[680,430],
 [-315,250],[115,250],[115,430],[-495,-470],[-495,0],
 [530,-330],[430,-210],[565,-90],[470,0],[520,430],
 [0,250],[0,-630],[320,-630],[-650,250],[680,250],[-315,-630],[320,250],[-650,-585],[-490,-549],[-438,-575],[-475,-606],[-690,-650],[-707,-693],[-495,-696],[-160,527],[155,527],[-132,135],[-255,125],[-160,58],
 [1000,0],[1000,430],[680,750],[320,750],[-315,750],[-960,750],[-960,430],[-960,0],[-960,-470],[-960,-690],[-805,-583],[-875,-635],[-751,-690],[-960,-110],[0,750],[-423,143],[-207,352],[1000,-470]]
const links=[[0,18],[18,1],[1,2],[2,3],[3,4],[0,5],[1,6],[2,7],[3,8],[4,9],
 [5,19],[19,6],[6,7],[7,8],[8,23],[23,9],[5,28],[28,10],[6,15],[15,11],[7,25],[25,12],[8,13],[9,29],[29,14],
 [10,11],[11,12],[12,17],[17,13],[13,24],[24,14],[15,25],[25,16],[16,17],[3,20],[20,21],[21,22],[22,23],
 [2,26],[26,27],[27,3],[28,15],[16,8],[29,13],[1,30],[30,26],[16,31],[31,29],[0,32],[32,33],[33,34],[34,35],[35,36],[36,37],[37,38],[38,30],[11,39],[39,40],[40,17],[25,41],[41,42],[42,6],[42,43],[43,41],
 [9,44],[44,45],[45,14],[14,46],[46,47],[47,13],[47,58],[58,48],[48,11],[48,49],[49,50],[50,10],[50,51],[51,5],[51,57],[57,52],[52,0],[52,53],[32,54],[54,55],[55,56],[56,53],[53,36],[58,12],[28,59],[59,15],[15,60],[60,12],[4,61],[61,44]]
const stops8=[
 [25,'Kathmandu','काठमाडौं'],[15,'Kalanki Depot','कलंकी डिपो'],[6,'Pokhara','पोखरा'],[0,'Baglung','बागलुङ'],[2,'Riverside','नदी किनार'],[27,'High camp','उच्च शिविर'],[4,'Dhulikhel','धुलिखेल'],[9,'East market','पूर्वी बजार'],[14,'Chitwan','चितवन'],[13,'Narayanghat','नारायणगढ'],[10,'Butwal','बुटवल'],[17,'Freight yard','माल गोदाम'],[1,'Lakeside','लेकसाइड'],[8,'Temple square','मन्दिर चोक'],[30,'North bazaar','उत्तरी बजार'],[31,'Bus park','बसपार्क'],[32,'Thankot','थानकोट'],[38,'Naubise','नौबिसे'],[19,'Mugling','मुग्लिन'],[39,'Farm road','खेत मार्ग'],[41,'Kathmandu Market','काठमाडौं बजार'],
 [44,'Dharan','धरान'],[46,'Chitwan Forest','चितवन वन'],[50,'Butwal West','बुटवल पश्चिम'],[53,'Nagdhunga','नागढुङ्गा'],[57,'Trishuli','त्रिशूली'],[58,'Kathmandu Bus Park','काठमाडौं बसपार्क'],[45,'East Bazaar','पूर्व बजार'],[48,'Village Inn','गाउँ बास'],[61,'Dharan North','धरान उत्तर']]
const lots=stops8.map(([id,en,np],i)=>{
 const [x,z]=junctions[id],a=[0,1,2,5,8,10,11,12,16,17,18,19,23,24,25].includes(i)?-1:1
 return {id,en,np,x:x+a*37,z:z+(i===16||i===19?32:z<0?-32:32),a}
})
const roads=links.map(([a,b],i)=>{
 let [x,z]=junctions[a],[u,v]=junctions[b],l=Math.hypot(u-x,v-z)
 return {i,a,b,x,z,l,dx:(u-x)/l,dz:(v-z)/l,angle:Math.atan2(u-x,v-z),ridge:i>=81&&i<=86||i>=34&&i<=37||i>=48&&i<=58,narrow:i>=71&&i<=73||i>=82&&i<=85||i>=48&&i<=58,mud:i===73||i>=56&&i<=58}
})
const paths8=junctions.map(()=>[])
for(let e of roads){paths8[e.a].push([e.b,e]);paths8[e.b].push([e.a,e])}
const isWorld=()=>mode!=='menu'&&!!tr?.network&&!lesson
// Cut a ravine into the south side of the Nagdhunga climb.
const ravine15=(x,z)=>clamp((-x-708)/60,0,1)*clamp((x+944)/64,0,1)*clamp((z+571+max(0,-x-805)*.735)/23,0,1)*clamp((-z-485)/30,0,1)
const ground8=(x,z)=>x>=1160?elevation28(x,z):-31*ravine15(x,z)+.088*clamp(-x-678,0,265)*clamp((-z-470)/96,0,1)+.085*clamp(-z-585,0,105)*clamp((-x-320)/140,0,1)+.087*clamp(x-420,0,180)+.053*clamp(-z-540,0,60)
const lake8=(x,z)=>x<1160&&z< -173&&z> -273
const stopName=i=>L(lots[i].en,lots[i].np)
const dist8=(x,z,a,b)=>Math.hypot(x-a,z-b)
function locate(x,z){
 if(x>=1120&&typeof atDeck29==='function'){
 const player=isWorld()&&abs(x-tr.x)+abs(z+tr.s)<.03&&atDeck29(x,z)
 return nearest28(x,z,player?tr.deck29||0:null)
 }
 let best=Infinity,res
 for(const e of roads){
 if(e.rank!=null)break
 let s=clamp((x-e.x)*e.dx+(z-e.z)*e.dz,0,e.l),u=e.x+s*e.dx,v=e.z+s*e.dz,d=(u-x)**2+(v-z)**2
 if(d<best){best=d;res={e,s,u,v}}
 }
 res.d=sqrt(best);return res
}
;[[-37,293,-1],[-352,293,-1],[-352,43,-1],[-613,-513,1],[37,-513,1],[283,-673,-1],[717,-513,1],[717,43,1],[643,473,-1],[357,473,1],[-687,473,-1],[78,473,-1],[-352,-513,-1],[357,43,1],[-278,-673,1],[357,293,1],[-687,-542,-1],[-458,-728,1],[-532,43,-1],[-197,559,-1],[-95,103,1],[1037,32,1],[717,782,1],[-997,462,-1],[-997,-722,-1],[-997,-142,-1],[37,707,1],[1037,462,1],[-278,707,1],[1037,-502,1]].forEach(([x,z,a],i)=>Object.assign(lots[i],{x,z,a}))
function route8(x,z,goal,corridor){return path27(x,z,goal,false,corridor,typeof routeStyle48==='function'?routeStyle48(tr):0)}
function guide8(){
 const r=tr,lot=lots[r.goal],z=-r.s
 let from=!r.deck29&&lots.find(l=>l!==lot&&dist8(r.x,z,l.x,l.z)<(short30&&l.area?11:21))
 let path=from?route8(...junctions[from.id],lot.id,r.corridor44):route8(r.x,z,lot.id,r.corridor44),points=path.seq.map(i=>junctions[i])
 if(from&&points[0]!==junctions[from.id])points.unshift(junctions[from.id])
 if(points.length>1&&dist8(r.x,z,...points[0])<15)points.shift()
 // Replace the centre of the circle with a clockwise series of travel points.
 const circle=points.findIndex(p=>p===junctions[7])
 if(circle>=0&&points[circle+1]){
 const [ax,az]=circle?points[circle-1]:[r.x,z],[bx,bz]=points[circle+1]
 const start=Math.atan2(az,ax),end=Math.atan2(bz,bx)
 const delta=(end-start+2*pi)%(2*pi),arc=[]
 for(let j=0;j<=Math.ceil(delta*5);j++){
 let a=start+min(j*.20,delta)
 let u=20*cos(a),v=20*sin(a)
 if(circle||dist8(r.x,z,u,v)>9)arc.push([u,v])
 }
 points.splice(circle,1,...arc)
 }
 if(!points.length)points.push([lot.x,lot.z])
 let [tx,tz]=points[0],direct=dist8(r.x,z,lot.x,lot.z)
 const approach=lot.area?short30?lot.reach30+3:39:73
 if(direct<approach){tx=lot.x;tz=lot.z;points.length=0}
 let f=Math.atan2(-(tx-r.x),-(tz-z))-r.yaw,angle=Math.atan2(sin(f),cos(f))
 let arrow=abs(angle)>2.22?'↶':angle>.47?'←':angle<-.47?'→':'↑'
 let text=arrow+' '+Math.round(dist8(r.x,z,tx,tz))+L(' m',' मि')
 if(points.length>1&&direct>=approach&&abs(angle)<.55){
 const [nx,nz]=points[1],dir=Math.atan2(-(nx-tx),-(nz-tz))-r.yaw
 text=(sin(dir)>.45?'↰':sin(dir)<-.45?'↱':'↑')+text.slice(1)
 }
 if(dist8(r.x,z,0,0)<55&&circle===0)text=L('↻ Keep left · Roundabout','↻ बायाँ रहनुहोस् · चोक')
 const near=direct<(short30&&lot.area?9:12)
 if(near)text=abs(r.v)>.25?L('Brake to stop','ब्रेक लगाउनुहोस्'):L('At the bay','बिसौनीमा')
 if(abs(angle)>2.22&&direct>60&&abs(r.v)>1)text=L('↶ U-turn · ','↶ फर्कनुहोस् · ')+Math.round(direct)+' m'
 if(typeof laneHint32==='function'&&!near&&points.length>1&&abs(angle)<.64)text=laneHint32(r,tx,tz,points[1],text)
 if(!Number.isFinite(path.distance)&&direct>=approach)return {text:L('Road closed','बाटो बन्द'),near:false,lot,points:[],dist:direct}
 return {text,near,lot,points,dist:direct<approach?direct:path.distance+(lot.reach30||49)+(short30&&from?dist8(r.x,z,...junctions[from.id]):0)}
}
let atlas8=false
function paint8(c,big,g){
 const W=c.canvas.width,H=c.canvas.height,r=tr,x=r.x,z=-r.s
 const trf=big?mapTransform19(W,H):null,scale=big?trf.s:.232,px=big?trf.x:W*.5-x*scale,py=big?trf.y:H*.5-z*scale
 const Xp=u=>px+u*scale,Zp=v=>py+v*scale
 c.fillStyle='#112e35';c.fillRect(0,0,W,H)
 if(regional61(r)){c.fillStyle='#186079';c.fillRect(Xp(-1160),Zp(-273),2320*scale,scale*100)}
 c.strokeStyle='#29434a';c.lineWidth=1
 const step=scale<.12?500:100,first=Math.max(-1120,Math.ceil((-px/scale+1120)/step)*step-1120),last=Math.min(36000,(W-px)/scale);c.beginPath();for(let i=first;i<last;i+=step){c.moveTo(Xp(i),0);c.lineTo(Xp(i),H)}c.stroke()
 c.lineCap='round';c.lineJoin='round'
 function path(p,col,width){
 c.beginPath();c.strokeStyle=col;c.lineWidth=width
 for(let [a,b] of p)c.lineTo(Xp(a),Zp(b));c.stroke()
 }
 cityMap28(c,Xp,Zp,scale,big)
 if(regional61(r)){c.strokeStyle='#b4bfb4';c.beginPath();c.arc(Xp(0),Zp(0),scale*23,0,2*pi);c.stroke()}
 path([[x,z],...g.points,[g.lot.x,g.lot.z]],'#ffc552',big?5:3)
 if(big){
 c.fillStyle='#83e5d3';c.font='bold 15px sans-serif';c.textAlign='left';c.fillText(mapTitle61(r)+'   •   '+localCount61(r)+' STOPS',20,23)
 c.textAlign='right';c.fillStyle='#ffc552';c.fillText('GPS   →   '+stopName(r.goal),940,23)
 if(regional61(r))for(let p of sites15){let [sx,,sz]=coords15(roads[p.edge],p.s);c.fillStyle='#f99552';c.fillRect(Xp(sx)-4,Zp(sz)-4,8,8)}
 c.fillStyle='#baefff';c.font='italic 13px sans-serif';if(regional61(r))c.fillText('TRISHULI',Xp(0),Zp(-207))
 }
 c.textAlign='center';c.font='bold 16px sans-serif'
 // Place the destination first, then fit other labels around markers and one another.
 const pins=[];for(let i=0;i<lots.length;i++){if(!localStop61(r,i))continue;const v=lots[i],x=Xp(v.x),y=Zp(v.z);if(x>=0&&y>=0&&x<=W&&y<=H)pins.push({i,x,y})}
 const occupied=big?pins.map(p=>[p.x-9,p.y-10,p.x+9,p.y+10]):[]
 if(big)occupied.push([Xp(x)-13,Zp(z)-13,Xp(x)+13,Zp(z)+13])
 for(const [kind,color] of [[0,'#c8eee0'],[1,'#f0a684'],[2,'#ffb737']]){c.fillStyle=color;c.beginPath();for(const p of pins){if((r.goal===p.i?2:heritage27.includes(p.i-first27)?1:0)!==kind)continue;const rad=big?(kind===2?9:scale<.2?3:6):3;c.moveTo(p.x+rad,p.y);c.arc(p.x,p.y,rad,0,pi*2)}c.fill()}
 if(big){
  for(const p of [pins.find(p=>p.i===r.goal),...pins.filter(p=>p.i!==r.goal)]){
   if(p&&p.i!==r.goal&&scale<.21&&p.i>=first27&&![0,7,15,18,21,27,79,85,94,105,115,120,137,155,161].includes(p.i-first27))continue
   if(!p||p.x<0||p.x>W||p.y<37||p.y>H)continue
   const name=stopName(p.i),wid=min(69,c.measureText(name).width/2+4)
   for(let [dx,dy] of [[0,-17],[0,28],[wid+14,5],[-wid-14,5],[wid*.68,-22],[-wid*.68,28],[0,47]]){
    const u=p.x+dx,w=p.y+dy,a=u-wid,b=w-16,d=u+wid,h=w+4
    if(a<1||d>W-1||b<46||h>H-1||occupied.some(q=>a<q[2]&&d>q[0]&&b<q[3]&&h>q[1]))continue
    occupied.push([a,b,d,h])
    c.lineWidth=6;c.strokeStyle='#102a31';c.strokeText(name,u,w,131)
    c.fillStyle=r.goal===p.i?'#ffcb66':'#c8eee0';c.fillText(name,u,w,131)
    break
   }
  }
 }
 c.save();c.translate(Xp(x),Zp(z));c.rotate(-r.yaw)
 c.fillStyle='#18ced0';c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.moveTo(0,-11);c.lineTo(8,8);c.lineTo(0,5);c.lineTo(-8,8);c.closePath();c.fill();c.stroke();c.restore()
}
function map8(){if(mode==="drive")mapPanel19()}
function closeAtlas8(){
 if(!atlas8)return
 atlas8=false;atlas19=null;$('atlas').classList.remove('large19');let e=$('chart');e.onpointerdown=e.onpointermove=e.onpointerup=e.onlostpointercapture=e.onpointercancel=null;e.height=450;e.width=1000;e.style.width='';$('zoom').hidden=false
}
function choose8(){destinations9()}
function arrive8(){
 if(mode!=='drive'||!guide8().near||abs(tr.v)>.25)return
 tr.v=0;cruise=false;tr.visited[tr.goal]=true;if(check27())return
 const step=advanceWorldPlan46(tr)
 if(step==='next'){save();notice(L('Next stop · ','अर्को बिसौनी · ')+stopName(tr.goal));return}
 save();pause();if(worldEligible46(tr))openWorldMenu46();else destinations9()
}
function hud8(){
 const r=tr,g=guide8();directions20(g)
 $('dest').innerHTML='<b class="to31">'+stopName(r.goal)+'</b><div class="route31"><span>'+g.text+'</span><strong>'+(g.dist<1000?Math.round(g.dist)+' m':(g.dist/1000).toFixed(2)+' km')+'</strong></div>'
 const road44=typeof currentRoad44==='function'?currentRoad44(r):''
 if(road44)$('dest').insertAdjacentHTML('beforeend','<small style="display:block;color:#c1d6d6">'+road44+'</small>')
 if(typeof routeStyle48==='function'&&routeStyle48(r))$('dest').insertAdjacentHTML('beforeend','<small>'+routeLabel48(r)+'</small>')
 if(typeof worldHud46==='function')worldHud46(r)
 paint8(map,false,g)
 $('action').textContent=L('Check in','दर्ता गर्नुहोस्')
 show('action',g.near&&abs(r.v)<=.25&&!walking)
 $('condition').innerHTML+='<br>'+L('Stops ','बिसौनी ')+Object.keys(r.visited).filter(i=>localStop61(r,+i)).length+'/'+localCount61(r)
 show('notice',warning>0);show('utility',!walking)
 $('utility').textContent=r.hand?L('Ⓟ Release','Ⓟ खोल्नुहोस्'):L('Ⓟ Park','Ⓟ रोक्नुहोस्')
 $('utility').classList.toggle('on',r.hand)
 if(r.rev)$('dest').textContent=L("Reverse · Watch mirrors","पछाडि · ऐना हेर्नुहोस्")
 if(r.hand)$('dest').textContent=L('Release parking brake','हाते ब्रेक खोल्नुहोस्')
 if(!r.engine)$('dest').textContent=L('Cab → Ignition','क्याबिन → सुरु')
 if(r.door)$('dest').textContent=L('Close door','ढोका बन्द गर्नुहोस्')
 show('service',abs(r.v)<.25&&lots.some(v=>dist8(v.x,v.z,r.x,-r.s)<22))
 $('service').textContent=L('Service','मर्मत');show('routeHint',false)
}
function launch8(){
 if(!state.trip&&!canDrive41())return vehicle35(modelID());
 if(state.trip){if(state.trip.network)return start()
 panel(L('Shift in progress','काम जारी छ'),L('Finish your current shift or use another driver profile to explore without losing progress.','यात्रा पूरा गर्नुहोस् वा अर्को प्रोफाइल छान्नुहोस्।'),[[L('Continue shift','जारी राख्नुहोस्'),'start()'],[L('Profiles','प्रोफाइल'),'profiles()'],[L('Back','फर्कनुहोस्'),'closePanel()']]);return}
 state.trip={network:true,free:true,owner:!!owned()?.active,loaded:false,s:-372,x:-3.35,yaw:0,goal:2,visited:{},fuel:100,slides:[],gross:0}
 start()
}
// Static town geometry is batched into short sections for frustum culling.
let town8=null,parkedScene=[],blockers=[],shuttles=[],river8,marker8
function solid8(x,z,w,d){blockers.push({x,z,w:w/2,d:d/2})}
function tower8(x,z,h,i){
 const y=ground8(x,z),w=11,d=10
 solid8(x,z,w,d);shopWalls18(x,y,z,w,d,h,i)
 if(i%3===0){
 part(cyl,0x20343c,x+2,y+h+1.76,z,1.61,1.78,1.61)
 for(let j=-3;j<=3;j++)box(0x704026,x+j*1.25,y+3.54,z+5.33,.116,1,.115)
 box(0xe0b280,x,y+4,z+5.33,8,.15,.18)
 }
 box([0xbf6146,0xddba82,0x76a29d,0xe6d8ba][i%4],x,y+h*.5-.5,z,w,h+1,d)
 for(let f=0;f<h;f+=3.25){
 box(0xe8d9bb,x,y+f+3,z,11.65,.24,10.5)
 for(let a of [-1,1])for(let j=-1;j<2;j++){
 box(0x284451,x+j*3,y+f+1.64,z+a*5.04,1.7,1.96,.12)
 box(0x3a221b,x+j*3,y+f+2.72,z+a*5.2,2.2,.14,.55)
 box(0x2a3b44,x+a*5.52,y+f+1.55,z+j*3,.15,1.86,1.76)
 box(0x783921,x+a*5.72,y+f+2.6,z+j*3,.51,.17,2.25)
 box(0xbd9e75,x+j*3,y+f+1.65,z+a*5.13,.08,1.96,.06)
 }}
 for(let a of [-1,1]){
 box(i%3?0x833e30:0x375354,x+a*3.05,y+h+.92,z,6.6,.22,11.6,-a*.29)
 box(0x472e23,x+a*3.15,y+h+.52,z,6.7,.23,11.75,-a*.25)
 for(let j=-3;j<=3;j++)box(j%2?0xfbdaa0:0xaa3d27,x+a*6.22,y+2.76,z+j*1.3,1.96,.13,1.31,-a*.26)
 }
}
function lodge8(x,z){
 const y=ground8(x,z)
 for(let i=0;i<3;i++){
 let r=9-i*2,b=y+i*3.5
 box(0x932f1c,x,b+1.38,z,r,2.8,r)
 for(let a of [-1,1])for(let j=-1;j<=1;j++){
 box(0x402320,x+j*(r/3),b+1.32,z+a*r/2,1.1,2,.16)
 box(0xe0af5e,x+a*r/2,b+1.32,z+j*(r/3),.2,2,.39)}
 for(let j=0;j<6;j++)box(j===0?0xbe914e:0x3a302e,x,b+2.55+j*.24,z,r+4-j*.87,.28,r+4-j*.87)
 }
 part(cone,0xf1b53e,x,y+12,z,1.8,3.8,1.8)
}
function surface8(x,z,side){return ground8(x,z)+side}
function ribbon8(e,s,t,l,r,col,h){
 color.set(col)
 for(let [d,k] of [[s,l],[s,r],[t,l],[t,l],[s,r],[t,r]]){
 const x=e.x+d*e.dx+k*e.dz,z=e.z+d*e.dz-k*e.dx
 point(x,surface8(x,z,h),z)
 }
 mark18(pts.length/3-6,stripCode18(col),l,r,e.narrow?4.7:7.8)
}
function build8(){
 if(town8)return
 town8=new T.Group();scene.add(town8);seed=13420
 const flush=()=>{let obj=batch(town8);if(obj){obj.receiveShadow=true;obj.castShadow=true}}
 for(let x=-1120;x<1160;x+=20)for(let z=-800;z<900;z+=20){
 if(x>=-960&&x< -700&&z>=-660&&z< -460){
 for(let a=x;a<x+20;a+=4)for(let b=z;b<z+20;b+=4){
 color.set(ravine15(a,b)>.03?0x71614e:0x6a8346)
 for(let [u,v] of [[0,0],[4,0],[0,4],[0,4],[4,0],[4,4]])point(a+u,ground8(a+u,b+v)-.27,b+v)
 }
 continue
 }
 let a=z>=-280&&z< -160
 color.set(a?0x30595a:0x719450).multiplyScalar(.85+rand()*.16)
 for(let [u,v] of [[0,0],[20,0],[0,20],[0,20],[20,0],[20,20]])point(x+u,a?-6.:(x>=380&&x<420&&z>=340&&z<520?-3.8:ground8(x+u,z+v)-.26),z+v)
 }
 mark18(0,3);flush()
 const waterMat=new T.MeshPhongMaterial({color:0x398c8e,shininess:86,specular:0x99f3f9,flatShading:true,side:T.DoubleSide})
 river8=new T.Mesh(new T.PlaneGeometry(2340,120,210,18),waterMat);river8.position.set(0,-2.1,-220);river8.rotation.x=-pi/2;town8.add(river8)
 for(let e of roads){
 for(let i=0;i<e.l;i+=4){
 let j=min(i+4,e.l)
 let width=e.narrow?4.7:7.8; ribbon8(e,i,j,-width-1,width+1,0x998875,-.09)
 ribbon8(e,i,j,-width,width,e.mud?0x79533a:0x454b50,.01+e.i*.0003)
 if(i>21&&i<e.l-21){
 if(e.mud){for(let a of [-3,-1,1,3])ribbon8(e,i,j,a-.21,a+.21,0x593c2a,.048)}else if(i%12===0)ribbon8(e,i,j,-.11,.11,0xf7ce78,.056)
 for(let a of [-1,1])ribbon8(e,i,j,a*(width-.5)-.075,a*(width-.5)+.075,0xf5efdf,.05)
 }
 const x=e.x+e.dx*i,z=e.z+e.dz*i,y=ground8(x,z)
 if(z< -155&&z> -286){
 for(let a of [-1,1]){
 const bx=x+a*8*e.dz,bz=z-a*8*e.dx
 box(i%8?0xf5e3b9:0x963827,bx,y+.57,bz,.54,1.3,4.12,0,e.angle)
 if(locate(bx,bz).d>6)solid8(bx,bz,.54*abs(e.dz)+4.12*abs(e.dx),4.12*abs(e.dz)+.54*abs(e.dx))
 if(i%20===0){
 box(0xb44026,bx,y+4.3,bz,.45,10.5,.55)
 box(0xa43b26,x,y+9.43,z,16.62,.52,.55,0,e.angle)
 }
 box(0x773325,bx,y+8.8,bz,.45,.4,4.2,0,e.angle)
 if(i%20===0&&z> -275&&z< -165&&e.dz>.99){
 for(let k=0;k<2;k++){
  let start=bz+k*10
  line16(0x763224,[bx,y+(k?8.8:1),start],[bx,y+(k?1:8.8),start+10],.185)
  for(let h of [1.24,8.55])box(0x593532,bx,y+h,start,.52,.61,.44)
 }
 }
 }
 }else if(i%32===0&&i>22&&i<e.l-24){
 let tx=x+9.4*e.dz,tz=z-9.4*e.dx
 box(0x364b54,tx,y+3.6,tz,.14,7.3,.14)
 box(0x354751,tx-1.4*e.dz,y+7.1,tz+1.4*e.dx,3.1,.16,.22,0,e.angle)
 box(0xffdd9d,tx-2.6*e.dz,y+6.96,tz+2.6*e.dx,1,.14,.46,0,e.angle)
 }
 }
 flush()
 }
 junctions.forEach(([x,z],i)=>{
 let y=ground8(x,z)
 part(cyl,0x444a50,x,y-.08,z,i===7?59:36,.19,i===7?59:36)
 if(i===7){
 apron31()
 part(cyl,0xfaead6,x,.27,z,24,.66,24);part(cyl,0x52814d,x,.61,z,23,.32,23)
 lodge8(x,z)
 for(let j=0;j<36;j++)box(0xf6e6bd,20*sin(j*pi/18),.09,20*cos(j*pi/18),2,.06,.16,0,j*pi/18)
 }
 if(i===25||i===7||i===2||i===6){
 for(let a of [-1,1]){
 box(0x5e3929,x+a*9,y+4.4,z+54,.24,9,.24)
 box(0x694331,x+a*9,y+4.4,z+47,.24,9,.24)
 }
 for(let b of [47,54])for(let j=0;j<32;j++){
 let s=(j-15.5)/16
 box([0x8c2d20,0xffcf43,0xf3eee5,0x247971,0x284c97][(j+b)%5],x+s*9,y+7.16+s*s*1.46,z+b,.53,.8,.046,.16*s)
 }
 }
 })
 flush()
 lots.forEach((v,i)=>{
 let {x,z,a}=v,y=ground8(x,z)
 const [xx,zz]=junctions[v.id]
 box(0x787974,(xx+x)/2,y-.2,(zz+z)/2,109,.32,95)
 box(0x203b49,x+22*a,y+2.7,z,10,5.9,32);solid8(x+22*a,z,10,32)
 box(0x2c5157,x+18*a,y+5.78,z,21,.58,37)
 for(let j=-2;j<3;j++){
 solid8(x+9*a,z+j*7,.36,.37);box(0xeba451,x+9*a,y+2.61,z+j*7,.36,5.32,.37)
 box(0x9ac6be,x+16.95*a,y+2.4,z+j*7,.22,3.4,5.21)
 box(0xf9edcb,x-a*2,y+.12,z+j*6,16,.05,.13)
 }
 label(town8,v.np,8,1.5,x+a*17,y+4.2,z+16.2,'#0f414b','#ffcf64')
 label(town8,v.en,8,1.35,x+a*8.36,y+4.8,z,'#18353a','#fffbeb',-a*pi/2)
 for(let a of [-1,1])if(!lake8(xx,zz+a*32)){
 box(0x193832,xx-8.4,ground8(xx,zz+a*32)+2,zz+a*32,.25,4,.25)
 label(town8,v.en+(v.a<0?'  ↖':'  ↗'),6.1,1.05,xx-8.42,ground8(xx,zz+a*32)+4.15,zz+a*32,'#0d5955','#f6f0da',a>0?0:pi)
 }
 flush()
 })
 for(let n=0;n<junctions.length;n++){
 const [x,z]=junctions[n]
 for(let j=-5;j<=5;j++)for(let a of [-1,1]){
 let tx=x+a*23,tz=z+17*j
 if(water19(tx,tz)||abs(j)<2||locate(tx,tz).d<17||tz< -142&&tz> -302||lots.some(l=>abs(l.x-tx)<58&&abs(l.z-tz)<57))continue
 if(n>=52&&n<=56)continue; if(n%3===1||j%3===0)tower8(tx,tz,3.25*(1+Math.floor(rand()*3)),n+j+8)
 else tree(tx,ground8(tx,tz),tz,1.4+rand())
 }
 flush()
 }
 for(let e of roads){
 for(let j=27;j<e.l-25;j+=14){
 const x=e.x+j*e.dx,z=e.z+j*e.dz
 if(z< -140&&z> -310)continue
 for(let a of [-1,1]){
 let u=x+13*a*e.dz,v=z-13*a*e.dx
 if(water19(u,v)||locate(u,v).d<11||lots.some(l=>abs(l.x-u)<55&&abs(l.z-v)<49))continue
 let y=ground8(u,v)
 if(e.i===64||e.i>=82&&e.i<=86)continue; if(rand()<.28){
 tree(u,y,v,.74+rand()*.66)
 solid8(u,v,.42,.42)
 }else if(rand()<.54)for(let n=0;n<4;n++)if(n%2===0)plant18(u+n*.77,y-.42,v+.32*n,.27+n*.052,3,true)
 }
 }
 flush()
 }
 for(let i=0;i<85;i++){
 let x=rand()*1800-900,z=rand()*1450-800
 if(locate(x,z).d<65||z> -340&&z< -113)continue
 for(let j=0;j<16;j++){
 let tx=x+rand()*50-25,tz=z+rand()*50-25
 if(lots.some(l=>dist8(l.x,l.z,tx,tz)<45))continue
 tree(tx,ground8(tx,tz),tz,.83+rand()*1.67)
 }
 flush()
 }
 for(let i=0;i<170;i++)rand()
 for(let i=0;i<145;i++){
 let x=rand()*1510-768,z=rand()<.5?-280:-160
 if(locate(x,z).d>14)part(rock,i%2?0x5b6454:0x838878,x,-1.8,z,6+rand()*12,3+rand()*4,7)
 }
 flush()
 for(let j=0;j<42;j++){
 let x=1124+rand()*35,z=j*21-520
 part(rock,j%2?0x746458:0x857467,x,38,z,83,63+rand()*80,65)
 }
 flush()
 marker8=new T.Group();town8.add(marker8)
 for(let i=0;i<32;i++)box(0xffbc39,11*sin(i*pi/16),.14,11*cos(i*pi/16),1.8,.1,.32,0,i*pi/16)
 part(cone,0xffb126,0,5.1,0,1.85,1.98,1.85,pi)
 batch(marker8)
 for(let i=0;i<10;i++){
 let m=vehicle(i%3,false);m.traverse(o=>{if(o.isMesh&&!o.material.transparent)o.castShadow=true});town8.add(m)
 shuttles.push({m,e:roads[[2,5,8,11,15,14,22,26,28,30][i]],u:.19+.055*i,sign:i%2?1:-1,v:7+i%5,k:i%3})
 }
 streetScene9();build10();district11();potholes12();build15();build17();valley18();residents19();landslip19();finishPlants18(town8);build22();chunk9()
}
function enter8(){
 build27()
 const keep=[town8,camera,sky,himalaya,sun,sun.target,head,head.target,hemi,streetLight19,fill31,fill31?.target,...fleet]
 parkedScene=scene.children.filter(m=>!keep.includes(m)).map(m=>[m,m.visible])
 for(let [o] of parkedScene)o.visible=false
 town8.visible=true;stream28(true);town8.last9=-9999
 zone.visible=false
 $('nav').onclick=map8
 show('exitCab',true);if(!tr.contract)notice(L('Steer freely · Tap map for stops','आफैँ मोड्नुहोस् · नक्सामा गन्तव्य रोज्नुहोस्'))
 tr.visited??={};tr.free=true;tr.hand=false
 for(let o of shuttles)position8(o)
}
function exit8(){
 clearLocals61()
 clearCells28()
 closeAtlas8()
 if(town8)town8.visible=false
 for(let [m,v] of parkedScene)m.visible=v
 parkedScene=[];show('exitCab',true)
}
function position8(a){
 let e=a.e,k=-a.sign*((e.narrow?2.15:e.w>=7.5?e.w*.735:3.45)-(a.lane||0))
 a.x=e.x+e.dx*a.u*e.l-e.dz*k;a.z=e.z+e.dz*a.u*e.l+e.dx*k
 a.m.position.set(a.x,roadY28(e,a.x,a.z),a.z)
 a.m.rotation.y=e.angle+(a.sign>0?pi:0)
 a.m.rotation.x=atan((roadY28(e,a.x+e.dx,a.z+e.dz)-roadY28(e,a.x-e.dx,a.z-e.dz))*.5*a.sign)
}
function damage8(v,nx,nz){
 let r=tr
 if(r.cool>0||v<1.3)return
 let before=r.damage,severity=min(42,Math.round((v-1)*1.55+v*v*.032))
 r.side32=clamp(nz*sin(r.yaw)-nx*cos(r.yaw),-1,1)
 r.dent=(nx*sin(r.yaw)+nz*cos(r.yaw))>0?1:-1
 r.damage=min(100,r.damage+severity);r.cool=.72;r.shock=min(.19,v*.012)
 if(typeof reportHit32==='function')reportHit32(r);if(typeof vehicleImpact38==='function')vehicleImpact38(r,v,nx,nz,before,/vehicle|traffic/i.test(r.contact32||'')?'vehicle':'obstacle');cruise=false;buzz9(100);tone(64,.41,.18,'sawtooth');notice(L('Impact · Damage ','ठक्कर · क्षति ')+r.damage+'%')
}
function touches8(){
 const r=tr,q=car(),radius=q.w*.49,dx=-sin(r.yaw),dz=-cos(r.yaw)
 const n=Math.ceil((q.l-2*radius)/(radius*1.27))
 for(let j=0;j<=n;j++){
 let along=(q.l/2-radius)*(1-2*j/n),x=r.x+dx*along,z=-r.s+dz*along
 let contact32='Median'
 function push(a,b,p,relative=0,solid=true,other=null){
 if(p<=0||!Number.isFinite(p))return
 const normal=dx*a+dz*b,closing=max(0,-normal*r.v+relative)
 r.x+=a*(p+.004);r.s-=b*(p+.004)
 if(closing>.02){
 if(solid&&!lesson){resolvePlayerContact39(r,q,a,b,along,other,contact32);return}
 if(solid){r.contact32=contact32;damage8(closing,a,b)}
 const turnImpulse=clamp((dx*b-dz*a)*along*closing/(q.l*q.l)*.42,-.1,.1)
 r.yaw-=turnImpulse
 r.v*=1-min(1.09,.07+1.1*normal*normal)
 if(abs(r.v)<.3)r.v=0
 }
 }
 function circle(cx,cz,rad,rel=0){
 let a=x-cx,b=z-cz,d=Math.hypot(a,b)
 if(d>0&&d<radius+rad)push(a/d,b/d,radius+rad-d,rel)
 }
 circle(0,0,12)
 if(r.x>1000){
 contact32="Ramp rail";rampBarrier29(x,z,r.deck29||0,radius,push)
 for(const b of (typeof blocks32==="function"?blocks32(x,z,radius):cityBlocks28)){
 if(abs(b.x-x)>b.w+radius||abs(b.z-z)>b.d+radius||!blockVisible29(b))continue
 if(b.park39&&Math.abs(b.actor29.position.y-rideY28(r.x,-r.s,r.yaw))>1.35)continue;
 contact32=b.actor29?"Parked vehicle":b.special29?"Landmark":b.poly29?"Wall":"Roadside structure";hitShape29(b,x,z,radius,b.park39?(nx,nz,penetration)=>push(nx,nz,penetration,0,true,b):push)
 }
 }else for(let b of blockers){
 contact32="Roadside structure"
 if(abs(b.x-x)>b.w+radius||abs(b.z-z)>b.d+radius)continue
 circle(clamp(x,b.x-b.w,b.x+b.w),clamp(z,b.z-b.d,b.z+b.d),0)
 }
 for(let a of shuttles){
 if(!a.active||!a.m.visible||abs(a.x-x)>10||abs(a.z-z)>10||crossLevel29(a,r))continue
 // Use the actual heading during curved junction turns, with the same dimensions as the model.
 const ca=cos(a.m.rotation.y),sa=sin(a.m.rotation.y),X=x-a.x,Z=z-a.z
 const W=a.spec24.w*.48,D=a.spec24.l*.49
 const u=clamp(X*ca-Z*sa,-W,W),v=clamp(X*sa+Z*ca,-D,D)
 const nx=X-u*ca-v*sa,nz=Z+u*sa-v*ca,L=Math.hypot(nx,nz)
 if(L>.00001&&L<radius){
 const relative=a.wait?0:-(a.speed||0)*(sa*nx+ca*nz)/L
 contact32="Traffic";push(nx/L,nz/L,radius-L,relative,true,a)
 }
 }
 contact32="Barrier";if(x>380&&x<420&&z>340&&z<520&&abs(z-430)>9&&abs(z-430+(x-320)*.5)>9.82){
 const d=[x-380,420-x,z-340,520-z,abs(z-430)-9],j=d.indexOf(min(...d))
 push([-1,1,0,0,0][j],[0,0,-1,1,Math.sign(430-z)][j],min(1,d[j]))
 }
 if(x>730&&x<952&&abs(z)<11&&abs(z)>8.5-radius)push(0,-Math.sign(z),abs(z)+radius-8.5)
 if(x< -700&&ravine15(x,z)>.018)push(0,-1,min(1.8,ravine15(x,z)*23))
 if(regional61(r)&&x>1084-radius)push(-1,0,x+radius-1084,0,false)
 if(!regional61(r)&&x<1160+radius)push(1,0,1160+radius-x,0,false)
 const eastLimit30=balanced31?12700:short30?8400:34900
 if(x>eastLimit30-radius)push(-1,0,x+radius-eastLimit30,0,false)
 if(x<1160&&(z>839||z< -777)&&x>1090)push(1,0,1160-x,0,false)
 if(x< -1060+radius)push(1,0,-1060+radius-x,0,false)
 const hi=x>=1160?balanced31?5460:short30?3400:15900:839,lo=x>=1160?balanced31?-4020:short30?-2500:-11500:-777
 if(z>hi-radius)push(0,-1,z+radius-hi,0,false)
 if(z<lo+radius)push(0,1,lo+radius-z,0,false)
 if(x<1160&&z> -282&&z< -158&&locate(x,z).d>8.23)push(0,z< -220?-1:1,min(z+282,-158-z),0,false)
 }
}
function worldMotion(dt,th,u,spd){
 let r=tr,q=car(),z=-r.s,road=locate(r.x,z)
 cars9(dt);trafficRules9(dt,road);rules10(road,dt);tick15(r,dt,road);danger19(r,road)
 const rough=road.d>(road.e.w?road.e.w+1.6:9)&&dist8(r.x,z,0,0)>31&&!lots.some(v=>dist8(v.x,v.z,r.x,z)<(v.area&&short30?v.reach30+4:55))
 r.loose11=rough||road.e.mud;const mu=(r.lock11&&spd<6&&r.loose11?.79:road.e.mud?.54:rough?.52:1)*(1-.33*wet())*(r.flat?.55:1)
 if(r.flat&&abs(r.v)>4)r.v*=1-dt*1.8
 if(rough&&(keys.brake||padBrake)&&!r.hand)r.v=Math.sign(r.v)*min(spd,abs(r.v)+stopping()*dt*.27)
 const lock=[.67,.69,.64][state.k]/(1+.0026*spd*spd)
 const base=q.l*[.58,.56,.6][state.k]
 const steerRate=r.v*Math.tan(r.steer*lock*r.grip13)/base
 const limit=9.5*mu*r.grip13*(r.vector33??1)/max(spd,1)
 r.yawRate=abs(r.v)<.04?0:(r.yawRate||0)+(clamp(steerRate,-limit,limit)-(r.yawRate||0))*dt*(state.k?7:10)
 r.yaw+=r.yawRate*dt
 const slip=clamp((steerRate-r.yawRate)*.32,-.24,.24)
 r.skid10=abs(slip)>.09;const yaw=r.yaw+clamp(r.steer*lock*.45,-.32,.32)-slip
 r.v*=1-dt*(abs(slip)*.71+(rough?.26:0))
 r.x-=sin(yaw)*r.v*dt;r.s+=cos(yaw)*r.v*dt
 r.roll+=(clamp(-r.v*r.yawRate*(r.loaded?.0103:.009),-.107,.107)*(1-mod(2)*.34)-r.roll)*dt*4.5
 r.shock=max(0,(r.shock||0)-dt*.44)
 levelMove32(r);touches8()
}
function recover8(){
 const r=tr
 restoreRoad34(r,!finiteDrive34(r))
 r.baggage32=false;r.right11=r.rear11=false;r.pump11=0;r.v=r.steer=r.yawRate=0;r.hand=r.rev=false;r.fuel=max(10,r.fuel)
 resume();save()
}
function grade8(){
 let r=tr,x=r.x,z=-r.s,a=sin(r.yaw),b=cos(r.yaw)
 return (rideY28(x-a,z-b,r.yaw)-rideY28(x+a,z+b,r.yaw))*.5
}
function animate8(t){
 const r=tr,lot=lots[r.goal]
 marker8.position.set(lot.x,ground8(lot.x,lot.z),lot.z)
 marker8.visible=!photo
 for(let a of shuttles)a.m.visible=dist8(a.x,a.z,r.x,-r.s)<240
 beginStreet61();showTraffic9(t);renderTown9(t);draw28(t);walkStreets61()
 if(regional61(r)&&t-(river8.last||0)>(state.eco?175:68)&&abs(r.s-220)<480){
 const v=river8.geometry.attributes.position
 for(let i=0;i<v.count;i++)v.setZ(i,.18*sin(v.getX(i)*.22+v.getY(i)*.44-t*.0025)+.086*cos(v.getY(i)*.81+t*.003)+.047*sin(v.getX(i)+t*.004))
 v.needsUpdate=true;river8.geometry.computeVertexNormals();river8.last=t
 }
}

;
// finish.js
// Moving sun shadow volume and asphalt highlights. Keep mobile Low on contact shadows.
renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.PCFSoftShadowMap
sun.shadow.mapSize.set(1024,1024)
Object.assign(sun.shadow.camera,{left:-38,right:38,top:38,bottom:-38,near:1,far:200})
sun.shadow.camera.updateProjectionMatrix()
sun.shadow.normalBias=.045;sun.shadow.bias=-.00028
scene.add(sun.target)
const roadWet={value:0},sunBlend={value:1}
const base8=mat.onBeforeCompile
mat.onBeforeCompile=shader=>{
 base8(shader)
 shader.uniforms.surfaceWater=roadWet
 shader.uniforms.daylight8=sunBlend
 shader.fragmentShader='uniform float surfaceWater;uniform float daylight8;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
 // Use the asphalt material's original vertex colour, before the grain pass.
 if(vColor.r>.047 && vColor.r<.068 && vColor.b-vColor.r>.012 && vColor.b-vColor.r<.037 && abs(normal.y)>.015){
  vec2 p=terrainPos.xz;
  float patch8=texture2D(grain,p*.0019).r;
  float stone8=texture2D(grain,p*.081).r;
  float glint8=pow(1.-abs(dot(normalize(vViewPosition),normalize(normal))),3.);
  float basin45=texture2D(grain,p*vec2(.019,.047)).r;
  float pool8=smoothstep(.33,.80,patch8*.63+basin45*.37)*surfaceWater;
  float spread45=smoothstep(.28,.67,surfaceWater)*smoothstep(.51,.74,basin45);
  pool8=clamp(pool8+spread45*.48,0.,1.);
  float ripple13=sin(p.x*19.+sin(p.y*31.)+time12*2.2)*stone8;
  glint8=clamp(glint8*(1.+.25*ripple13)+pool8*.13,0.,1.);
  vec3 sheen8=mix(vec3(.035,.068,.124),vec3(.42,.58,.64),daylight8);
  float rut=abs(fract((abs(normal.x)>abs(normal.z)?p.y:p.x)*.25)-.5); outgoingLight*=1.-.075*smoothstep(.35,.49,rut)*patch8;outgoingLight*=.87+.24*stone8+.12*patch8-.36*surfaceWater;
  sheen8+=vec3(.5,.34,.16)*smoothstep(.65,.94,patch8)*surfaceWater*(1.-daylight8);outgoingLight=mix(outgoingLight,sheen8,glint8*(.08+pool8*.77));
 }
 #include <opaque_fragment>`)
}
function coachwork8(m,k){
 const q=specs[k],d=q.l/2,w=q.w/2,h=q.h,b=k===2?2.45:q.l
 // Front fascia, air intake, headlamp reflectors and luggage lockers.
 for(let a of [-1,1]){
 for(let j=0;j<4;j++)box(0x162430,a*(w-.34),.48+j*.047,-d-.188,.43,.023,.05)
 for(let j=0;j<2;j++){
 const x=a*(w-.205-j*.206)
 part(cyl,0x16212c,x,.899,-d-.121,.219,.072,.219,0,0,pi/2)
 part(cyl,0xc2d7db,x,.899,-d-.167,.177,.036,.177,0,0,pi/2)
 part(cyl,0xffffe8,x,.899,-d-.196,.107,.033,.107,0,0,pi/2)
 }
 for(let j=0;j<6;j++)box(0xffb655,a*(w-.117),.81+.034*j,-d-.159,.06,.017,.024)
 box(0x243441,a*(w+.12),h*.72,-d+.26,.066,.076,.79)
 box(0x151f28,a*(w+.295),h*.67,-d+.6,.195,.506,.161)
 box(0x87aeb7,a*(w+.296),h*.67,-d+.697,.154,.446,.03)
 for(let z=-d+1.3;z<b-d-.44;z+=1.32){
 box(0x658997,a*(w+.041),h*.805,z,.017,.032,1.16)
 box(0x54737e,a*(w+.044),h*.685,z-.47,.014,h*.229,.056,0,0,-.28)
 }
 if(k===1)for(let j=-2;j<=2;j++){
 box(0x113839,a*(w+.081),.835,j*1.01,.04,.49,.025)
 box(0xd5dbcb,a*(w+.084),.862,j*1.01+.3,.048,.054,.19)
 }
 if(k===2){
 for(let j=0;j<11;j++)box(0x21465a,a*(w+.051),2.07,-1.31+.473*j,.034,1.58,.052)
 for(let j=0;j<5;j++)box(j%2?0xad301c:0xf6e8ce,a*(w+.093),.79,-.84+.49*j,.062,.086,.49)
 box(0x263642,a*(w-.2),.35,d-.24,.51,.58,.095)
 }
 for(let j=0;j<5;j++)box(j%2?0xffefcb:0xbe2818,a*(.31+j*.162),.49,d+.12,.158,.07,.05)
 for(let j=0;j<3;j++)box(0x182c32,a*(w-.22),1.46+.069*j,d+.112,.34,.038,.044)
 }
 for(let j=0;j<9;j++)box(0x232e32,-.453+j*.114,.959,-d-.115,.025,.39,.021)
 box(0xe1b049,0,1.03,-d-.157,.158,.158,.035,.785)
 box(0x142b33,0,1.03,-d-.18,.08,.08,.029,.785)
 if(k===2){
 // Faceted canvas roof with tie-down ropes.
 for(let j=0;j<11;j++){
 let x=(j-5)*.223,dy=.24*(1-(x/1.3)**2)
 box(j%2?0x426459:0x3f5b4e,x,3.35+dy,1.22,.239,.084,5.47,-.28*x)
 }
 for(let j=0;j<6;j++)for(let a of [-1,1]){
 const z=-1.43+j*1.059
 box(0xc2a179,a*1.23,2.975,z,.047,.92,.056,a*.08)
 box(0x342f27,a*.608,3.535,z,1.26,.037,.05,-.17*a)
 }
 }else{
 box(0x1b2933,0,h*.5,d+.132,q.w*.89,.076,.054)
 box(0x151d27,0,h*.567,d+.104,1.18,.03,.049,.09)
 }
 batch(m)
 const body=m.children.find(x=>x.userData.coachwork)
 m.userData.undamaged=body.geometry.attributes.position.array.slice()
 m.userData.sheet=body
 m.traverse(o=>{if(o.isMesh&&!o.material.transparent&&!o.material.isMeshBasicMaterial){o.castShadow=true;o.receiveShadow=true}})
}
fleet.forEach(coachwork8)
function updateDamage8(m,amount,side){
 let data=m.userData,body=data.sheet
 const key=amount+'-'+side
 if(key===data.repairKey)return
 data.repairKey=key
 const v=body.geometry.attributes.position,p=data.undamaged,d=car().l*.5
 v.array.set(p)
 if(amount>0)for(let i=0;i<v.count;i++){
 const x=p[i*3],y=p[i*3+1],z=p[i*3+2]
 const f=clamp((-side*z-d+1.12)/1.12,0,1)*clamp(2.4-y,0,1)*min(1,amount/55)
 if(f>0)v.setXYZ(i,x*(1-.12*f),y+f*.154*cos(6*x+2*y),z+side*f*(.28+.15*sin(7*x+4*y)))
 }
 v.needsUpdate=true;body.geometry.computeVertexNormals()
}
function finish8(m,t){
 const driving=mode!=='menu'
 let r=driving?tr:null
 updateDamage8(m,r?.damage||0,r?.dent||1)
 const active=state.quality>0&&!state.eco
 sun.castShadow=active
 const p=m.position
 sun.target.position.copy(p)
 let arc=driving?(autoSchedule39(r)?(scheduleHour39(r)-12)*pi/12:state.time===1?1.18:sin(r.clock*.004)*.22):0;sun.position.set(p.x+47*cos(arc),p.y+64-40*abs(sin(arc)),p.z+32+22*sin(arc))
 sun.target.updateMatrixWorld()
 renderer.shadowMap.autoUpdate=false
 if(active&&shadowDue42(t))renderer.shadowMap.needsUpdate=true
 if(!isWorld())for(let objects of sections.values())for(let mesh of objects){
 mesh.receiveShadow=true
 mesh.castShadow=state.quality>=2&&(mesh.material===mat||mesh.material.userData.shadow18)&&abs(mesh.chunk+p.z-50)<120
 }
 if(driving){
 const rain=wet()
 // New pools advance in physics ticks. Render reads the same accumulated state
 // as tyre physics, including standing water during a pause between showers.
 roadWet.value=clamp(.29*rain+.71*(r.pool28??0),0,1)
 }else roadWet.value=0
 sunBlend.value=1-sky.material.uniforms.darkness.value
 if(driving){
 const shake=r.shock||0
 camera.position.y+=sin(t*.088)*shake
 if(!isWorld())r.shock=max(0,shake-.013)
 if(cam===1&&!walking)camera.rotation.z=r.roll*.6
 }
}
// Fine aggregate, worn road edges and varied masonry across the shared terrain shader.
const roadShader9=mat.onBeforeCompile
mat.onBeforeCompile=p=>{
 roadShader9(p)
 p.fragmentShader=p.fragmentShader.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>').replace('#include <alphamap_fragment>',`
 if(vColor.r>.047&&vColor.r<.068&&vColor.b-vColor.r>.012&&vColor.b-vColor.r<.037){
   vec2 stoneUV=terrainPos.xz;
   float chips=texture2D(grain,stoneUV*.31).r;
   float seal=texture2D(grain,stoneUV*.0075).r;
   diffuseColor.rgb*=.78+.30*chips+.15*seal;
 }else if(vColor.r>.085&&vColor.r<.29&&abs(vColor.r-vColor.g)<.085&&terrainPos.y>4.){
   vec2 cliffUV=vec2(terrainPos.x+terrainPos.z,terrainPos.y*2.4);
   float rockNoise=texture2D(grain,cliffUV*.025).r;
   diffuseColor.rgb*=.73+.38*rockNoise+.1*sin(terrainPos.y*2.6+rockNoise*4.);
 }else if(vColor.r>.33&&vColor.r>vColor.b*1.4&&terrainPos.y>.25){
   float row=floor(terrainPos.y*5.);
   vec2 brick=fract(vec2((terrainPos.x+terrainPos.z)*2.25+.5*mod(row,2.),terrainPos.y*5.));
   diffuseColor.rgb*=.91+.09*smoothstep(.01,.09,min(brick.x,brick.y));
 }
 #include <alphamap_fragment>`)
}

;
// fleet9.js
// Vehicle model is independent of the legacy driving class (microbus, coach, freight).
const catalogue=[
 ['River microbus','माइक्रोबस',0,12,42,0xefe6cc],
 ['Deluxe coach','डिलक्स बस',1,34,34,0x13767b],
 ['Shubha Yatra • Cargo','शुभ यात्रा • मालवाहक',2,4,30,0xc6492e],
 ['Quarry 1616 • Tipper','सेतो टिपर',2,10,27,0xe0e8e9,2.43,6.94,3.52,1.93,16],
 ['Valley tanker','ट्याङ्कर',2,14,25,0x37789b,2.48,9.4,3.23,1.72,17],
 ['Container hauler','कन्टेनर ट्रक',2,20,23,0xcc4325,2.55,5.75,3.57,1.64,17],
 ['Trail pickup','पिकअप',2,1,53,0x377c67,1.97,5.44,1.89,4.1,26],
 ['Tourist sleeper','पर्यटक बस',1,40,32,0x234e73,2.56,11.65,3.78,2.42,22],
 ['Electric city bus','विद्युतीय बस',1,52,67,0x1b9585,2.51,10.5,3.13,3.18,18],
 ['School 30','विद्यालय बस',1,30,39,0xe9a121,2.42,8.6,2.97,2.74,16],
 ['Express cargo van','कार्गो भ्यान',2,2,48,0xe6dcc4,2.06,6.02,2.66,3.55,24],
 ['Valley taxi','उपत्यका ट्याक्सी',0,4,54,0xf4f5ec,1.735,4.24,1.51,4.48,29]
]
stickers.push(81000,99000,135000,41000,132000,149000,70000,46500,31500)
const modelID=()=>state.variant>=3?state.variant:state.k
const modelName=i=>L(catalogue[i][0],catalogue[i][1])
const variantSpecs=catalogue.map(([en,np,k,load,hz,c,w,l,h,acc,top],i)=>i<3?specs[k]:{...specs[k],load,c,w,l,h,acc,top,stop:[5,5,5,4.9,4.8,4.6,6.7,5.2,5.8,5.5,6.4,7.2][i]})
let showroom=false,zoom9=1,elevation9=0,defaultChildren=fleet.map(g=>g.children.slice()),running9=null
const custom9=[]
function choose9(i){
 if(!canDrive41(i)&&state.career35)return vehicle35(i)
 if(state.trip)return choose(0)
 state.variant=i>2?i:0;state.k=catalogue[i][2];zoom9=1;refresh();save()
}
function wheel9(g,a,z,w,r){
 const p=new T.Group();g.add(p);p.position.set(a*(w-.09),r,z)
 part(cyl,0x151e25,0,0,0,r*2,.31,r*2,pi/2)
 part(cyl,0x424953,a*.16,0,0,r*1.62,.042,r*1.62,pi/2)
 part(cyl,0xc5cbd1,a*.19,0,0,r*1.25,.05,r*1.25,pi/2)
 for(let j=0;j<8;j++)part(cyl,0x333c44,a*.222,r*.46*cos(j*pi/4),r*.46*sin(j*pi/4),r*.18,.033,r*.18,pi/2)
 part(cyl,0x888e94,a*.23,0,0,r*.46,.06,r*.46,pi/2)
 for(let j=0;j<16;j++){let t=j*pi/8;box(0x26323b,a*.11,r*.99*cos(t),r*.99*sin(t),.08,.024,.052,0,0,t)}batch(p);return p
}
function make9(id22){
 const i=shape22(id22),q=variantSpecs[id22],g=new T.Group(),d=q.l/2,h=q.h,w=q.w/2,c=q.c,bus=catalogue[i][2]===1,small=i===6||i===10||i===0,r=i===11?.309:small?.365:bus?.492:.515
 const cabLen=bus?q.l:small?2.89:2.44,glass=0x183545,trim=0x18232b
 const wheels=[],body=new T.Group(),cargo=new T.Group(),dash=new T.Group()
 fleet[catalogue[i][2]].add(g);g.add(body,cargo)
 box(trim,0,r+.11,0,q.w-.3,.32,q.l-.16)
 box(c,0,h*.25+.245,-d+cabLen/2,q.w,h*.5-.49,cabLen-.08);for(let a of [-1,1])for(let b of [-1,1])box(c,a*(w-.06),h*.7,-d+cabLen/2+b*(cabLen/2-.11),.13,h*.42,.16)
 box(i===9?c:0xe1e6e4,0,h*.95,-d+cabLen/2,q.w-.12,.1*h,cabLen-.15)
 box(trim,0,h*.493,-d+.16,q.w-.18,.05,.31)
 box(0x537588,0,h*.81,-d-.033,q.w-.23,.065,.02)
 box(trim,0,h*.48,-d-.03,q.w*.85,.068,.062)
 if(i===6){box(c,0,1.09,-d+.36,q.w+.016,.4,.96);box(0x162531,0,1.19,-d+.02,1.25,.19,.35)}
 box(trim,0,.51,-d-.05,q.w+.06,.22,.17)
 for(let j=0;j<5;j++)box(j%2?0x263842:0x9ba8ae,0,.68+j*.066,-d-.052,q.w*.55,.055,.069)
 for(let a of [-1,1]){
 const x=a*w
 box(0xfff3cb,a*w*.77,.82,-d-.064,.36,.19,.089)
 box(0xffa617,a*w*.77,.989,-d-.067,.36,.072,.081)
 box(trim,x*1.08,h*.65,-d+.46,.19,.38,.19)
 box(trim,x,h*.506,-d+cabLen*.5,.05,.044,cabLen-.33)
 for(let j=.54;j<cabLen-.15;j+=bus?1.17:1.63)box(trim,x*1.025,h*.695,-d+j,.08,h*.389,.095)
 box(i===9?0x191f23:0xffbd56,a*(w+.019),h*.445,-d+cabLen/2,.044,.146,cabLen-.1)
 box(0xffe7b8,a*(w+.022),h*.41,-d+cabLen/2,.048,.037,cabLen-.15)
 box(0xd33125,x*.81,.84,d+.019,.31,.21,.091)
 if(bus){
 box(i===7?0xca7657:0x182a37,x*1.015,1.01,0,.047,.136,q.l-.18)
 if(i===8)for(let z of [-d+1.44,1.87])box(0x193439,-w-.047,h*.485,z,.061,h*.82,1.31)
 if(i===7)for(let z=1;z<q.l-.3;z+=1.17)box(0xa86450,a*(w+.033),h*.689,-d+z,.04,1.18,.127)
 }
 }
 if(bus){
 box(glass,0,h*.686,d,q.w-.19,h*.379,.1)
 box(i===8?0x223745:0xdfe5e5,0,h+.17,0,1.58,.36,i===8?6:2.94)
 for(let j=0;j<10;j++)box(0x596369,0,h+.365,j*.222-1,1.3,.023,.105)
 if(i===9)for(let a of [-1,1])for(let j=0;j<2;j++)part(cyl,j?0xf95122:0xffc039,a*(w-.21-j*.2),h*.935,-d-.011,.15,.096,.15,0,0,pi/2)
 label(body,i===8?'EV   •   CITY':i===9?'SCHOOL BUS':'TOURIST EXPRESS',1.7,.32,0,h*.74,d+.09,'#15282d','#ffe38c')
 }
 if(i===10){
 box(c,0,1.58,1.392,q.w,2.15,3.25)
 box(0x21505a,0,1.55,d+.035,.055,2.09,.06)
 for(let a of [-1,1]){
 box(0xb76b39,a*(w+.03),1.65,1.37,.04,.4,3.19)
 label(body,'YATRA   /   EXPRESS',2.65,.44,a*(w+.081),1.7,1.42,'#c56b30','#fff',a*pi/2)
 }
 }
 if(i===3||i===6){
 const start=-d+cabLen+.08,len=q.l-cabLen-.1,mid=start+len/2,wall=i===3?1.53:.61,base=r+.37
 box(trim,0,base,mid,q.w,.24,len)
 for(let a of [-1,1]){
 box(c,a*(w-.066),base+wall*.53,mid,.14,wall,len)
 for(let j=0;j<6;j++)box(i===3?0x874229:trim,a*(w+.013),base+wall*.52,start+len*j/5,.093,wall+.09,.081)
 }
 box(c,0,base+wall*.53,d-.04,q.w,wall,.13)
 box(c,0,base+wall*.53,start,q.w,wall,.11)
 }
 if(i===4){
 let z=1.14
 part(cyl,0xc5cbca,0,2.12,z,2.39,6.47,2.39,0,0,pi/2)
 for(let j=0;j<=5;j++)part(cyl,j===2?0xd36a31:0x385763,0,2.12,z-3.18+1.272*j,2.43,.085,2.43,0,0,pi/2)
 for(let a of [-1,1])box(0xe96125,a*1.206,2.08,z,.055,.27,6.51)
 for(let j=0;j<3;j++)part(cyl,0x253741,0,3.35,z+1.8*j-1.8,.56,.15,.56)
 for(let a of [-.84,-.45])box(0x374c57,a,1.99,4.47,.05,2.86,.08)
 for(let j=0;j<10;j++)box(0x374c57,-.65,.74+j*.28,4.47,.4,.044,.05)
 label(body,'ENERGY',1.28,.4,0,2.23,4.49,'#be462a','#fff')
 }
 box(0x1f2730,0,.535,d,q.w,.24,.23)
 for(let side of [-1,1]){
 const x=side*(w+.041)
 for(let j=.32;j<cabLen-.25;j+=.81)box(0xffcc72,x,h*.91,-d+j,.035,.044,.125)
 for(let j=.8;j<cabLen-1;j+=1.17){
 box(0x79949d,x,h*.81,-d+j,.018,.038,.78)
 box(0x4b6776,x,h*.702,-d+j-.16,.022,h*.257,.096,0,0,-.38)
 if(bus&&i===7)box(0x3e5172,x,h*.60,-d+j+.24,.014,.12,.29)
 }
 if(!bus){
 box(0x333e40,x,.47,-d+1.51,.19,.14,1.04)
 box(0x707f84,x*.94,.69,-d+cabLen+.3,.29,.34,.58)
 }
 for(let j=0;j<4;j++)box(0xebc96b,side*(.29+j*.145),.534,d+.137,.112,.045,.048)
 for(let j=0;j<2;j++)box(0xeb7b34,side*(w-.2),1.03+j*.076,d+.072,.25,.047,.047)
 box(0x23323c,side*.42,h*.55,-d-.069,.78,.03,.024,side*.09)
 }
 if(i===3){
 for(let j=0;j<5;j++)box(0x874229,0,1.11+j*.28,d+.042,2.38,.041,.07)
 box(0x523b24,0,2.48,d+.04,q.w,.083,.11)
 }
 if(i===6){
 box(0x162e32,0,1.45,-d+2.88,1.57,.49,.12)
 for(let j of [-1,1])box(0x393e3a,j*.8,1.38,1.37,.084,.053,2.47)
 }
 if(bus){
 for(let j=0;j<6;j++)box(0x162d3a,0,.9+j*.082,d+.068,1.54,.038,.075)
 box(0xefce71,0,h*.953,d+.043,1.78,.049,.053)
 }
 const mesh=batch(body)
 const attrs=mesh.geometry.attributes.color,tint=new T.Color(c),panels=[]
 for(let j=0;j<attrs.count;j++)if(abs(attrs.getX(j)-tint.r)+abs(attrs.getY(j)-tint.g)+abs(attrs.getZ(j)-tint.b)<.0001)panels.push(j)
 let door=null
 if(bus){
 door=new T.Group();g.add(door)
 box(0x132733,0,1.44,0,.08,2.45,1.2)
 box(0x52717a,-.047,1.69,0,.02,1.67,1.04)
 box(0x899898,-.08,1.49,0,.026,2.31,.056)
 batch(door)
 }
 const decals=[-1,1].map(a=>label(g,'',1.78,.27,a*(w+.128),bus?.74:1.24,-d+1.4,'#12232c','#fff',a*pi/2))
 if(i===3||i===6)for(let j=0;j<15;j++){
 const z=(j%5)/5*(q.l-cabLen-.6)+.33-d+cabLen
 if(i===3)part(rock,0x807164,(Math.floor(j/5)-1)*.65,2.25,z,.92,.98,.98)
 else box(0xc08a58,(Math.floor(j/5)-1)*.54,1.24,z,.49,.65,.38)
 }
 batch(cargo)
 const axles=i===11?[-1.29,1.28]:[-d+(bus?2.27:small?1.04:1.36),d-(bus?2.4:small?1.02:1.22)]
 if(id22===3)axles[0]=-d+1.145
 if(id22===22||id22!==3&&[3,4,5,7].includes(i))axles.push(axles[1]-1.07)
 if(id22===19)axles.push(axles[0]+1.36)
 for(let a of [-1,1])for(let z of axles)wheels.push(wheel9(g,a,z,w,r))
 let pivot=null
 if(i===5){
 pivot=new T.Group();g.add(pivot);pivot.position.z=1.39
 box(0x292f35,0,.84,4.21,2.4,.27,10.62)
 box(0x206571,0,2.42,4.21,2.46,2.92,10.48)
 for(let a of [-1,1]){
 for(let j=0;j<40;j++)box(0x287e85,a*1.244,2.4,-.93+j*.261,.07,2.76,.11)
 label(pivot,'YATRA  •  FREIGHT',4.72,.9,a*1.31,2.5,4.4,'#155763','#f9ead3',a*pi/2)
 for(let j=0;j<2;j++)box(0xb8c1bf,a*(.36+.58*j),2.41,9.50,.05,2.72,.075)
 box(0xe74a20,a*.94,.88,9.57,.38,.16,.1)
 }
 batch(pivot)
 for(let a of [-1,1])for(let j=0;j<3;j++)wheels.push(wheel9(pivot,a,6.3+1.06*j,1.24,.47))
 }
 const plate=label(body,'बा ९ ख ०'+i,.67,.16,0,.58,d+.136,'#9c1926','#fff')
 const shade=new T.Mesh(new T.PlaneGeometry(q.w*1.24,q.l*1.1),new T.MeshBasicMaterial({color:0x08191b,map:softShadow,opacity:.7,transparent:true,depthWrite:false}))
 shade.rotation.x=-pi/2;shade.position.y=.09;g.add(shade)
 for(let j=0;j<(i%4)+3;j++)box(j===0?c:0x2d3e43,.26+j*.032,-.239,-.69,.025,.032,.018)
 box(c,.012,-.301,-.676,1.28,.019,.032)
 label(dash,catalogue[i][0].toUpperCase(),.33,.069,-.357,-.234,-.703,'#1a2a30','#ffe5ac')
 batch(dash)
 g.traverse(o=>{if(o.isMesh&&!o.material.transparent&&!o.material.isMeshBasicMaterial){o.castShadow=true;o.receiveShadow=true}})
 return {g,door,plate,decals,panels,pivot,cargo,wheels,mesh,dash,original:mesh.geometry.attributes.position.array.slice(),r}
}
function present9(){
 const i=modelID()
 if(running9){running9.g.visible=false;running9.dash.visible=false}
 running9=i>=3?(custom9[i]??=make9(i)):null
 defaultChildren.forEach((children,k)=>children.forEach(o=>{
 if(o.hidden9!==undefined){o.visible=o.hidden9;delete o.hidden9}
 if(running9&&k===state.k){o.hidden9=o.visible;o.visible=false}
 }))
 if(running9){running9.g.visible=true;running9.dash.visible=true;paint9()}
}
function pose9(t){
 if(!running9)return
 const {g,pivot,cargo,wheels,mesh,original,r}=running9
 const x=mode==='menu'?null:tr
 for(let o of wheels){o.rotation.x=-(x?.wheelDist||0)/r;o.base10??=o.position.y
 let p=o.position;o.position.y=o.base10+(x&&o.parent===g?spring13(o,tyreDip12(x,Math.sign(p.x),p.z)):0)+(x?.v?(.024*sin(x.wheelDist*1.8+p.x+p.z)-x.roll*p.x+(x.pitch||0)*p.z):0)}
 if(pivot)pivot.rotation.y=x?.hitch||0
 if(running9.door){
 const f=x?.door?1:clamp(min(2.6-(x?.handling||boarding),x?.handling||boarding)/.48,0,1)
 running9.door.position.set(-car().w*.5-.12,0,-car().l*.5+1.05+f*1.16)
 }
 cargo.visible=!x||x.loaded;cargo.position.x=x?.shiftLoad||0
 const amount=x?.damage||0
 if(amount!==running9.dmg){
 running9.dmg=amount
 let pos=mesh.geometry.attributes.position
 pos.array.set(original)
 for(let j=0;j<pos.count&&amount;j++){
 let z=pos.getZ(j),a=x.dent||1
 if(z*a< -car().l/2+.4){
 let fold=min(.48,amount*.009)*clamp((.4-car().l/2-z*a)/.4,0,1),x0=pos.getX(j),y0=pos.getY(j)
 pos.setXYZ(j,x0*(1-.18*fold),y0+fold*.27*sin(7*x0+5*y0),z+a*fold*(.81+.19*cos(x0*10)))
 }
 }
 pos.needsUpdate=true
 }
}
function paint9(){
 if(!running9)return
 let custom=state.wraps[modelID()],c=new T.Color(custom.color!=null?paints[custom.color]:owned()?.active?paints[owned().paint]:car().c)
 const a=running9.mesh.geometry.attributes.color
 for(let j of running9.panels)a.setXYZ(j,c.r,c.g,c.b)
 a.needsUpdate=true
 for(let m of [running9.plate,...running9.decals]){
 const plate=m===running9.plate,txt=plate?custom.plate||'बा ९ ख '+modelID():custom.sticker
 m.visible=!!txt;if(!txt)continue
 let tx=m.material.map,g=tx.image.getContext('2d');g.fillStyle=plate?'#8c2330':'#112733';g.fillRect(0,0,512,128);g.fillStyle='#fff3cd';g.fillText(txt,256,88,479);tx.needsUpdate=true
 }
}

;
// jobs9.js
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

;
// schedule39.js
// The city, timetable and traffic share a simulation clock. Menus, pause and
// application suspension never move the clock by real-world elapsed time.
const hourSeconds39=15;
const wrapHour39=n=>((n%24)+24)%24;
const validHour39=n=>Number.isFinite(n)&&n>=0&&n<24;
function scheduleTrip39(){
 if(state.trip)return state.trip;
 return mode==='result'?tr:null;
}
function autoSchedule39(r=scheduleTrip39()){
 return (r?.contract?.depart39&&validHour39(r.contract.depart39.hour))||state.time===3;
}
function scheduleHour39(r=scheduleTrip39()){
 if(r?.contract?.depart39&&validHour39(r.contract.depart39.hour))
  return wrapHour39(r.contract.depart39.hour+Math.max(0,r.serviceMS32||0)/(1000*hourSeconds39));
 if(state.time===3){
  const base=validHour39(r?.hourBase39)?r.hourBase39:r?12:validHour39(state.hour39)?state.hour39:12;
  return wrapHour39(base+Math.max(0,r?.clock||0)/hourSeconds39);
 }
 return [13,8,23][state.time]??13;
}
function startSchedule39(r){
 if(!r)return;
 if(typeof beginBusiness46==='function')beginBusiness46(state,r);
 // Migrate old resumed jobs using the preexisting noon-based clock.
 if(!validHour39(r.hourBase39))r.hourBase39=r.clock>0?12:validHour39(state.hour39)?state.hour39:12;
}
function persistSchedule39(){
 const r=scheduleTrip39();
 if(typeof persistBusiness46==='function')persistBusiness46(state,r);
 if(r&&autoSchedule39(r)&&!lesson)state.hour39=scheduleHour39(r);
}
function phaseSchedule39(hour=scheduleHour39()){
 const h=wrapHour39(hour),peak=h>=7&&h<9.5||h>=16&&h<19;
 if(peak)return {name:'Peak',np:'व्यस्त समय',traffic:1.34,demand:1.25,queue:5,headway:15};
 if(h<5.5||h>=22)return {name:'Night',np:'रात',traffic:.52,demand:.53,queue:2,headway:60};
 if(h<7||h>=19)return {name:'Quiet',np:'शान्त समय',traffic:.76,demand:.77,queue:3,headway:30};
 return {name:'Daytime',np:'दिउँसो',traffic:1,demand:1,queue:4,headway:20};
}
function rushHours39(r=scheduleTrip39()){return phaseSchedule39(scheduleHour39(r)).name==='Peak'}
function schoolHours39(r=scheduleTrip39()){
 const h=scheduleHour39(r);
 return h>=6.75&&h<8.75||h>=14.5&&h<16.5;
}
function trafficFactor39(r=scheduleTrip39()){return phaseSchedule39(scheduleHour39(r)).traffic}
function demandScale39(r=scheduleTrip39()){return phaseSchedule39(scheduleHour39(r)).demand}
function formatTime39(h){
 const n=((Math.round(h*60)%1440)+1440)%1440;
 return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
}
function scheduleLabel39(r=scheduleTrip39()){
 const h=scheduleHour39(r),p=phaseSchedule39(h);
 return formatTime39(h)+' · '+L(p.name,p.np);
}
function scheduleHUD39(r){
 if(lesson)return;
 if(typeof terminalHUD46==='function')terminalHUD46(r);
 const el=$('condition');if(el)el.innerHTML+='<br>'+scheduleLabel39(r);
 if((r?.handling>0||boarding>0)&&r?.serviceQueue39){
  const q=r.serviceQueue39,parts=[];
  if(q.leave)parts.push(L('Leaving','ओर्लँदै')+' '+q.leave);
  if(q.board)parts.push(L('Boarding','चढ्दै')+' '+q.board);
  if(parts.length)$('dest').textContent=parts.join(' · ');
 }
}
function departureHour39(line,h=scheduleHour39()){
 // Choose the next published virtual departure; accepting sets game time.
 const p=phaseSchedule39(h),n=Math.ceil(h*60-.00001),offset=(line*5)%p.headway;
 return wrapHour39((Math.ceil((n-offset)/p.headway)*p.headway+offset)/60);
}
function serviceTimes39(legs){
 const offsets=[0];
 for(const d of legs)offsets.push(offsets.at(-1)+Math.ceil(12+Math.max(0,d)/7.65));
 return offsets;
}
function departureStamp39(plan,j){
 return formatTime39(plan.hour+(plan.offsets[j]||0)/hourSeconds39);
}
function lineBoardForecast39(r,c,index=c.index){
 const end=c.order.length-1,limit=Math.max(0,Math.floor(car().load));
 const held=Array.isArray(r.pass28)?r.pass28.filter(j=>Number.isInteger(j)&&j>index&&j<=end):[];
 if(index>=end)return 0;
 const request=c.requests28?.includes(c.order[index]);
 const base=request?1+index%3:1+Math.floor(limit*(index? .12+.29*((index*13+c.line28)%7)/7:.62));
 return Math.max(0,Math.min(Math.max(0,limit-held.length),Math.round(base*demandScale39(r))));
}

;
// passengers39.js
// Stable seat numbers and per-rider reactions. Persisted using the existing
// trip save; legacy seats/manifest data is migrated only when needed.
function seatCapacity39(){return Math.max(0,Math.min(64,Math.floor(car().load||0)))}
function passengerCount39(r){
 if(!r||freight9())return 0;
 const n=r.contract?.line28?r.pass28?.length??r.onboard28:r.contract?.count??r.onboard24;
 return Math.min(seatCapacity39(),Math.max(0,Math.floor(n??car().load)));
}
function pickSeat39(cap,used,seed,coach){
 const cols=coach?4:3,wantsWindow=seed%5!==0;
 let best=-1,value=Infinity;
 for(let i=0;i<cap;i++){
  if(used.has(i))continue;
  const c=i%cols,window=c===0||c===cols-1;
  const rank=(window===wantsWindow?0:1)*5+Math.floor(i/cols)*.85+((seed*19+i*17)%23)*.09;
  if(rank<value){best=i;value=rank;}
 }
 return best;
}
function nextSeat39(r,used,to,stop,previous=null){
 const seq=r.seatSerial39=(r.seatSerial39||0)+1;
 const seed=seq+Math.abs((state.done||0)*11+(modelID()||0)*3);
 const profile=typeof riderProfile48==='function'?riderProfile48(seed):null;
 return {...(profile?{mood48:previous?.mood48??profile.mood48,bag48:previous?.bag48??profile.bag48}:{}),seat39:pickSeat39(seatCapacity39(),used,seed,state.k===1),seq39:seq,to39:to,stop,
  score:Number.isFinite(previous?.score)?Math.max(0,Math.min(100,previous.score)):100,
  limit:Number.isFinite(previous?.limit)?Math.max(2.35,Math.min(5.2,previous.limit)):profile?profile.limit48:2.6+(seed*17%23)/10};
}
function boardSeats39(r,localStop){
 if(!r||freight9()||r.free)return;
 const c=r.contract,old=Array.isArray(r.seats15)?r.seats15:[],cap=seatCapacity39();
 const n=passengerCount39(r),wanted=c?.line28?(Array.isArray(r.pass28)?r.pass28.slice(0,n):Array(n).fill(c.index+1)):c?.dynamic48&&Array.isArray(r.riderLegs48)?r.riderLegs48.slice(0,n):Array(n).fill(c?.index??null);
 const available=old.filter(p=>p&&typeof p==='object').slice(0,cap),used=new Set();
 const seats=[];let newCount45=0;
 for(let i=0;i<wanted.length;i++){
  const to=wanted[i],dest=c?.line28||c?.dynamic48?c.order[to]??r.goal:localStop??r.goal;
  const j=available.findIndex(p=>p.to39===to);
  const p=j<0?null:available.splice(j,1)[0];
  const keep=p&&Number.isInteger(p.seat39)&&p.seat39>=0&&p.seat39<cap&&!used.has(p.seat39);
  const row=keep?p:nextSeat39(r,used,to,dest,p??(old[i]?.seat39==null?old[i]:null));
  if(!keep)newCount45++;used.add(row.seat39);seats.push(row);
 }
 r.seats15=seats;
 if(typeof passengerBoardFlow45==='function')passengerBoardFlow45(r,newCount45);
 r.request15=false;
}
function arriveSeats39(r,finish=false){
 if(!r?.seats15?.length)return;
 const c=r.contract;
 const keep=!finish&&(c?.line28||c?.dynamic48)?r.seats15.filter(p=>Number.isInteger(p.to39)&&p.to39>c.index):[];
 const leaving=r.seats15.filter(p=>!keep.includes(p));
 if(leaving.length){
  if(typeof passengerLeaveFlow45==='function')passengerLeaveFlow45(r,leaving);
  const avg=leaving.reduce((sum,p)=>sum+(Number.isFinite(p.score)?p.score:100),0)/leaving.length;
  r.comfort=Math.min(r.comfort??100,Math.round(avg));
 }
 r.seats15=keep;r.request15=false;
}
function servicePlan39(r,c=r.contract){
 if(!r||freight9()||r.free||lesson)return {board:0,leave:0};
 const occupied=r.loaded?passengerCount39(r):0;
 if(!c){
  const here=target(),finish=here>=endpoint();
  return {index:r.stage||0,leave:occupied,board:finish?0:demand24(here,(r.stage||0)+1,r)};
 }
 const end=c.index===c.order.length-1;
 const leave=end?occupied:c.dynamic48?(r.seats15||[]).filter(p=>p.to39===c.index).length:c.line28?(r.pass28||[]).filter(j=>j===c.index).length:occupied;
 return {index:c.index,leave,board:end?0:c.dynamic48?c.dynamic48[c.index]?.length||0:c.line28?lineBoardForecast39(r,c):passengerCount39(r)};
}
function beginBoarding39(r){r.serviceQueue39=servicePlan39(r)}
function queueCount39(r,index){
 if(freight9()||lesson)return 0;
 if(r?.contract&&index===r.goal){
  const p=r.handling&&r.serviceQueue39?r.serviceQueue39:servicePlan39(r);
  return p.board;
 }
 return phaseSchedule39(scheduleHour39(r)).queue;
}
function boardActor39(j,size,h,duration){
 // A bounded foreground sample walks through one doorway. Alighting completes
 // before anyone boards at mixed stops; no overlapping actors, no added delay.
 const f=Math.max(0,Math.min(1,1-h/duration)),out=Math.min(4,size.leave),inN=Math.min(4,size.board);
 const split=out&&inN?.43:out?1:0;
 const leaving=split>0&&f<split,slots=leaving?out:inN;
 if(j>=slots||h<=0)return null;
 const t=leaving?f/split:(f-split)/Math.max(.01,1-split);
 const p=Math.max(0,Math.min(1,(t-j*.12)/.62));
 if(p>=1||leaving&&p<=0)return null;
 return {leaving,a:leaving?1-p:p};
}
const visibleSeats39=new WeakMap();
function renderSeated39(r,group,t){
 if(!group)return;
 if(r?.loaded&&!freight9()&&!r.free&&(!Array.isArray(r.seats15)||r.seats15.length&&r.seats15[0]?.seat39==null))boardSeats39(r);
 group.visible=!!r?.loaded&&!freight9();
 if(!group.visible)return;
 const a=Array.isArray(r.seats15)?r.seats15:null;
 let occupied=a&&visibleSeats39.get(a);
 if(a&&!occupied){occupied=new Set(a.map(s=>s.seat39));visibleSeats39.set(a,occupied)}
 const count=a?.length?0:passengerCount39(r);
 const sway=Math.max(-1,Math.min(1,(r.yawRate||0)*Math.abs(r.v||0)*.18));
 const brace=r.reactUntil39>(r.clock||0)?Math.min(1,(r.reactUntil39-r.clock)*.9):0;
 for(let j=0;j<group.children.length;j++){
  const p=group.children[j];
  p.visible=a?.length?occupied.has(j):j<count;
  if(p.visible){
   p.position.x=.036*sway;
   p.position.z=.052*brace;
   p.position.y=-.038*brace+Math.sin(t*.002+j)*.005;
  }
 }
}
function passengerTick39(r,dt){
 if(!r?.loaded||r.free||freight9()||lesson||!(dt>0))return;
 const speed=Math.abs(r.v||0),brake=Math.max(0,-(r.acc13||0)),turn=Math.abs((r.yawRate||(r.steer||0)*speed*.044)*speed),hit=(r.cool||0)>.2;
 if((r.clock||0)<(r.reactNext39||0)||!hit&&speed<2.5||!hit&&brake<4.7&&turn<4.45)return;
 r.reactUntil39=(r.clock||0)+1.3;r.reactNext39=(r.clock||0)+12;
 if(warning>0)return;
 notice(hit?L('Passengers startled','यात्रुहरू झस्किए'):brake>=turn?L('Passengers braced · brake gently','यात्रु सम्हालिँदै छन् · बिस्तारै ब्रेक गर्नुहोस्'):L('Passengers are swaying · slow for bends','यात्रु हल्लिँदै छन् · मोडमा गति घटाउनुहोस्'));
}

;
// traffic39.js
// Gameplay contacts use a separating normal and capped restitution, not raw impact speed.
const limit39=(v,a,b)=>Math.min(b,Math.max(a,v));
const finite39=(v,f=0)=>Number.isFinite(v)?v:f;
function impulse39(p,q,n,mu=.10){
 const len=Math.hypot(n.x,n.z);
 if(len<.0001)return {closing:0,damageSpeed:0,ax:p.x,az:p.z,bx:q.x,bz:q.z};
 const nx=n.x/len,nz=n.z/len,tx=-nz,tz=nx;
 const rx=p.x-q.x,rz=p.z-q.z,closing=Math.max(0,-(rx*nx+rz*nz));
 const iA=1/Math.max(20,finite39(p.mass,2400)),iB=q.fixed?0:1/Math.max(3,finite39(q.mass,1700));
 if(closing<.001)return {closing,damageSpeed:0,ax:p.x,az:p.z,bx:q.x,bz:q.z};
 const j=closing*(1+limit39(finite39(q.bounce,.10),0,.35))/(iA+iB);
 const tangent=rx*tx+rz*tz,friction=limit39(-tangent/(iA+iB),-j*mu,j*mu);
 const x=nx*j+tx*friction,z=nz*j+tz*friction;
 // Equivalent impact speed scales with effective mass, penalizing sharp normal hits.
 const damageSpeed=closing*Math.sqrt((iA/(iA+iB)))*limit39(Math.pow(p.mass/2400,.09),.83,1.22);
 return {closing,damageSpeed,ax:p.x+x*iA,az:p.z+z*iA,bx:q.x-x*iB,bz:q.z-z*iB};
}
function massTraffic39(a){
 if(a.bike45)return 245;
 return typeof mass13!=='undefined'&&mass13[a.model24]?mass13[a.model24][0]:[1800,7500,9000][a.k]||2200;
}
function bodyHeading39(yaw){return {x:-Math.sin(yaw),z:-Math.cos(yaw)}}
function playerBody39(r){
 const h=bodyHeading39(r.yaw),v=finite39(r.v);
 return {x:h.x*v,z:h.z*v,mass:Math.max(950,finite39(r.mass13,2400)),h};
}
function trafficBody39(a,yaw){
 const h=bodyHeading39(yaw),v=finite39(a.speed);
 return {x:h.x*v,z:h.z*v,mass:massTraffic39(a),h,bounce:.12};
}
function aiContactReaction39(a,body,out,nx,nz,clock){
 const forward=Math.max(0,out.bx*body.h.x+out.bz*body.h.z);
 const dv=Math.hypot(out.bx-body.x,out.bz-body.z);
 a.speed=limit39(forward,0,Math.max(4,finite39(a.speed)+3));
 a.hitUntil39=Math.max(finite39(a.hitUntil39),clock+limit39(.4+dv*.22,.5,2.7));
 a.brake=true;a.pass=0;a.want39=0;if(a.bike45&&typeof resetFilter45==='function')resetFilter45(a);a.hitFlash39=clock+2.8;
 const distance=limit39(dv*.065,.02,.85);
 if(a.e&&!a.path){
  const e=a.e;
  const dx=-nx*distance,dz=-nz*distance;
  a.u=limit39(a.u+(dx*e.dx+dz*e.dz)/e.l,.005,.995);
  a.lane=limit39(finite39(a.lane)+(-dx*e.dz+dz*e.dx)*(a.sign||1),-1.25,e.w>=7.5?e.w*.49:6.5);
  if(typeof position8==='function'&&a.m)position8(a);
 }
}
const activeParked39=new Set(),parkLatched39=new Set();
const parkedRadius39=1.25;
let parkedTrip39=null;
function parkedPoly39(b){
 if(b.poly29?.length>2)return b.poly29;
 return [[b.x-b.w,b.z-b.d],[b.x+b.w,b.z-b.d],[b.x+b.w,b.z+b.d],[b.x-b.w,b.z+b.d]];
}
function parkedOverlap39(a,b,dx=0,dz=0){
 const A=parkedPoly39(a),B=parkedPoly39(b);let overlap=Infinity;
 for(const seq of [A,B])for(let i=0,j=seq.length-1;i<seq.length;j=i++){
  const x=seq[i][0]-seq[j][0],z=seq[i][1]-seq[j][1],l=Math.hypot(x,z);
  if(l<.0001)continue;
  const u=-z/l,v=x/l;
  let loA=Infinity,hiA=-Infinity,loB=Infinity,hiB=-Infinity;
  for(const [x,z] of A){const f=(x+dx)*u+(z+dz)*v;loA=Math.min(loA,f);hiA=Math.max(hiA,f);}
  for(const [x,z] of B){const f=x*u+z*v;loB=Math.min(loB,f);hiB=Math.max(hiB,f);}
  const reach=Math.min(hiA-loB,hiB-loA);
  if(reach<=0)return 0;
  overlap=Math.min(overlap,reach);
 }
 return Number.isFinite(overlap)?overlap:0;
}
function nearbyParked39(b){
 if(typeof bucketIndex32==='undefined'||!bucketIndex32.size)return typeof cityBlocks28==='undefined'?[]:cityBlocks28;
 const list=new Set(),R=parkedRadius39+.3;
 for(let i=Math.floor((b.x-b.w-R)/32);i<=Math.floor((b.x+b.w+R)/32);i++)
  for(let j=Math.floor((b.z-b.d-R)/32);j<=Math.floor((b.z+b.d+R)/32);j++)
   for(const q of bucketIndex32.get(i*4096+j)||[])list.add(q);
 return list;
}
function canShiftParked39(b,dx,dz,near=nearbyParked39(b)){
 const x=b.x+dx,z=b.z+dz,p=b.park39;
 if(!p||Math.hypot(x-p.originX,z-p.originZ)>parkedRadius39+1e-6)return false;
 for(const q of near){
  if(q===b||Math.abs(x-q.x)>=b.w+q.w+.04||Math.abs(z-q.z)>=b.d+q.d+.04)continue;
  // A hidden parked actor is not solid; fixed streamed polygons still constrain the push.
  if(q.actor29&&typeof blockVisible29==='function'&&!blockVisible29(q))continue;
  const depth=parkedOverlap39(b,q,dx,dz);
  if(depth>.003&&depth>=parkedOverlap39(b,q)-.002)return false;
 }
 return true;
}
function indexParked39(b){
 if(typeof bucketIndex32==='undefined'||!bucketIndex32.size)return;
 for(let x=Math.floor((b.x-b.w-2)/32);x<=Math.floor((b.x+b.w+2)/32);x++)
  for(let z=Math.floor((b.z-b.d-2)/32);z<=Math.floor((b.z+b.d+2)/32);z++){
   const k=x*4096+z,bin=bucketIndex32.get(k);
   if(!bin)bucketIndex32.set(k,[b]);else if(!bin.includes(b))bin.push(b);
  }
 // Historic nearby bins are harmless: queries still use the current AABB, and
 // the next streamed-cell rebuild discards those aliases.
}
function shiftParked39(b,dx,dz){
 const p=b.park39,o=b.actor29,q=p.cell?.people?.find(a=>a.o===o);
 if(typeof ground8==='function')o.position.y+=ground8(b.x+dx,b.z+dz)-ground8(b.x,b.z);
 o.position.x+=dx;o.position.z+=dz;b.x+=dx;b.z+=dz;
 for(const v of b.poly29){v[0]+=dx;v[1]+=dz;}
 if(q){q.x=b.x;q.z=b.z;}
 indexParked39(b);
}
function parkedResponse39(r,p,b,nx,nz){
 const q=b.park39,ax=Math.sin(b.actor29.rotation.y),az=Math.cos(b.actor29.rotation.y),sideways=1-Math.abs(nx*ax+nz*az);
 const body={x:q.vx||0,z:q.vz||0,mass:q.mass,bounce:.07};
 const trial=impulse39(p,body,{x:nx,z:nz},.18);
 const speed=Math.hypot(trial.bx,trial.bz),breakaway=finite39(q.brake,.9)*(1.4+1.03*sideways);
 const visible=!b.cell29||b.cell29.visible&&b.actor29.visible;
 if(parkLatched39.has(b)&&r.clock===q.last)return {closing:0,damageSpeed:0};
 if(!visible||!b.actor29.parent||trial.closing<2||speed<breakaway||
   parkLatched39.has(b)||r.clock-q.last<.55)
  return impulse39(p,{fixed:true,x:0,z:0,bounce:.08},{x:nx,z:nz},.17);
 const brake=4.9+3.9*finite39(q.brake,.9)+2.5*sideways;
 const remaining=parkedRadius39-Math.hypot(b.x-q.originX,b.z-q.originZ);
 const pushSpeed=Math.min(3.1,Math.sqrt(Math.max(0,remaining)*2*brake),speed-breakaway*.7);
 if(pushSpeed<.18||!canShiftParked39(b,trial.bx/speed*.065,trial.bz/speed*.065))
  return impulse39(p,{fixed:true,x:0,z:0,bounce:.08},{x:nx,z:nz},.17);
 q.vx=trial.bx/speed*pushSpeed;q.vz=trial.bz/speed*pushSpeed;q.drag=brake;q.last=finite39(r.clock);
 activeParked39.add(b);parkLatched39.add(b);
 return trial;
}
function tickParked39(r,rawDT){
 if(parkedTrip39!==r){
  for(const b of activeParked39)b.park39.vx=b.park39.vz=0;
  activeParked39.clear();parkLatched39.clear();parkedTrip39=r;
 }
 const dt=limit39(finite39(rawDT),0,.12);
 for(const b of parkLatched39){
  const halfPlayer=typeof car==='function'?car().l*.5:2.6;
  if(!b.actor29.parent||b.cell29?.parent===null||
     Math.hypot(r.x-b.x,-r.s-b.z)>Math.hypot(b.w,b.d)+halfPlayer+.7)parkLatched39.delete(b);
 }
 for(const b of activeParked39){
  const p=b.park39,s=Math.hypot(p.vx,p.vz),slow=Math.max(0,s-p.drag*dt);
  if(!b.actor29.parent||b.cell29?.parent===null||b.cell29?.visible===false||s<.02){
   p.vx=p.vz=0;activeParked39.delete(b);continue;
  }
  if(!dt)continue;
  const stop=Math.min(dt,s/p.drag),move=(s+slow)*stop*.5,dx=p.vx/s*move,dz=p.vz/s*move;
  if(!canShiftParked39(b,dx,dz)){
   p.vx=p.vz=0;activeParked39.delete(b);continue;
  }
  shiftParked39(b,dx,dz);p.vx*=slow/s;p.vz*=slow/s;
 }
}
function resolvePlayerContact39(r,q,nx,nz,along,a=null,label='Obstacle'){
 const p=playerBody39(r);
 const parked=a?.park39;
 const b=a&&!parked?trafficBody39(a,a.m.rotation.y):{fixed:true,x:0,z:0,bounce:.08};
 const result=parked?parkedResponse39(r,p,a,nx,nz):impulse39(p,b,{x:nx,z:nz},a ? .12 : .17);
 if(result.closing<.03)return result;
 const v=result.ax*p.h.x+result.az*p.h.z;
 r.v=Math.abs(v)<.18?0:limit39(v,Math.min(-1,r.v-.3),Math.max(1,r.v+.3));
 const inertia=Math.max(1,q.l)*Math.max(1,q.l);
 r.yaw=finite39(r.yaw)+limit39((p.h.x*nz-p.h.z*nx)*along*result.closing/inertia*.55,-.16,.16);
 if(result.damageSpeed>1.3){
  r.contact32=label;
  damage8(result.damageSpeed,nx,nz);
 }
 if(a&&!parked)aiContactReaction39(a,b,result,nx,nz,finite39(r.clock));
 cruise=false;
 return result;
}
function routeVehicleImpact39(r,q,a){
 const lane=r.x-X(r.s)-(a.offset??2.45),length=r.s-a.s;
 const sw=(q.w+a.spec24.w)*.5,sl=(q.l+a.spec24.l)*.5;
 if(Math.abs(lane)>=sw||Math.abs(length)>=sl)return false;
 if(lesson)return false;
 const lateral=sw-Math.abs(lane),axial=sl-Math.abs(length);
 const x=lateral<axial?(Math.sign(lane)||-1):0,z=x?0:-(Math.sign(length)||-1);
 const pen=(x?lateral:axial)+.07;
 r.x+=x*pen;r.s=Math.max(0,r.s-z*pen);
 const p=playerBody39(r),b=trafficBody39(a,ang(a.s)+Math.PI),v=impulse39(p,b,{x,z},.15);
 if(v.closing>.04){
  r.v=v.ax*p.h.x+v.az*p.h.z;
  r.yaw+=limit39(x*v.closing*.007,-.12,.12);
  r.contact32='Traffic';damage8(v.damageSpeed,x,z);
  a.speed=Math.max(0,v.bx*b.h.x+v.bz*b.h.z);
  a.hitUntil39=finite39(r.clock)+limit39(.6+.12*v.closing,.7,2.8);
  a.offset=limit39((a.offset??2.45)-x*limit39(v.closing*.03,0,.65),1.0,3.65);
  a.s=Math.max(0,a.s+z*limit39(v.closing*.045,0,.7));cruise=false;
 }
 return true;
}

const movable39=[];
let propTrip39=null,propEdge39=null;
function makeRoadProps39(group){
 for(const side of [-5.8,5.8]){
  const o=new T.Group();
  const base=new T.Mesh(new T.BoxGeometry(.58,.065,.58),new T.MeshStandardMaterial({color:0x2a2a2a,roughness:.85}));
  const shell=new T.Mesh(new T.CylinderGeometry(.055,.235,.66,8),new T.MeshStandardMaterial({color:0xff7324,roughness:.65}));
  const stripe=new T.Mesh(new T.CylinderGeometry(.092,.139,.14,8),new T.MeshStandardMaterial({color:0xf2e9d8,roughness:.59}));
  base.position.y=.033;shell.position.y=.36;stripe.position.y=.43;o.add(base,shell,stripe);
  o.position.set(side,0,-3.1);group.add(o);
  movable39.push({o,side,z0:-3.1,ux:0,uz:0,tilt:0,radius:.30,mass:13,wake:-1});
 }
}
function propStep39(r,dt,closed){
 tickParked39(r,dt);
 const reset=propTrip39!==r||propEdge39!==closed;
 if(reset){propTrip39=r;propEdge39=closed;}
 for(const c of movable39){
  if(reset){c.o.position.set(c.side,0,c.z0);c.o.rotation.set(0,0,0);c.ux=c.uz=c.tilt=0;c.wake=-1;}
  if(closed<0)continue;
  const drag=Math.exp(-4*dt),p=c.o.position;
  p.x=limit39(p.x+c.ux*dt,c.side-3,c.side+3);p.z=limit39(p.z+c.uz*dt,c.z0-3,c.z0+3);
  c.ux*=drag;c.uz*=drag;c.tilt*=Math.exp(-.8*dt);
  c.o.rotation.z=c.tilt;
 }
}
function impactRoadProps39(r,q,prev){
 if(typeof isWorld!=='function'||!isWorld()||lesson||r.closed<0||!movable39.length)return;
 if(Math.abs(finite39(r.v))<.23)return;
 const curr={x:r.x,z:-r.s},y=rideY28(r.x,-r.s,r.yaw),p=playerBody39(r),v=new V();
 for(const c of movable39){
  if(c.wake>r.clock||!c.o.parent?.visible)continue;
  c.o.getWorldPosition(v);
  if(Math.abs(v.y-y)>1.15||Math.hypot(v.x-curr.x,v.z-curr.z)>q.l*.5+q.w+2)continue;
  if(!sweptBox37(prev,curr,v.x,v.z,r.yaw,q.w*.48,q.l*.49,c.radius))continue;
  let nx=curr.x-v.x,nz=curr.z-v.z,l=Math.hypot(nx,nz);
  if(l<.001){nx=-p.h.x;nz=-p.h.z;l=1;}
  const f=impulse39(p,{x:0,z:0,mass:c.mass,bounce:.20},{x:nx/l,z:nz/l},.09);
  if(f.closing<.10)continue;
  const angle=c.o.parent.rotation.y,C=Math.cos(angle),S=Math.sin(angle);
  c.ux=limit39(f.bx*C-f.bz*S,-3.5,3.5);c.uz=limit39(f.bx*S+f.bz*C,-3.5,3.5);
  c.tilt=(Math.sign(c.ux)||1)*limit39(f.closing*.13,.12,.85);c.wake=r.clock+.7;
  const forward=f.ax*p.h.x+f.az*p.h.z;
  r.v=forward;r.shock=Math.max(r.shock||0,.028);
  if(f.damageSpeed>1.3){r.contact32='Movable bollard';damage8(f.damageSpeed,nx/l,nz/l);}
 }
}

// Soft visual retreat only for people/animals: no ragdoll, injury effect, or incentive.
const actorReaction39=new Map();
function actorContactNormal39(prev,curr,yaw,w,l,actor){
 const C=Math.cos(yaw),S=Math.sin(yaw);
 const local=p=>{const x=actor.x-p.x,z=actor.z-p.z;return [x*C-z*S,x*S+z*C]};
 const a=local(prev),b=local(curr),rad=finite39(actor.rad,.35),caps=[w+rad,l+rad];
 let t=0;
 for(let i=0;i<2;i++){
  const d=b[i]-a[i];
  if(Math.abs(d)<.00001)continue;
  t=Math.max(t,Math.min((-caps[i]-a[i])/d,(caps[i]-a[i])/d));
 }
 t=limit39(t,0,1);
 const x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;
 let nx=x-limit39(x,-w,w),nz=z-limit39(z,-l,l);
 if(Math.hypot(nx,nz)<.00001){
  if(w-Math.abs(x)<l-Math.abs(z)){nx=Math.sign(x)||1;nz=0}
  else {nx=0;nz=Math.sign(z)||-1}
 }
 const m=Math.hypot(nx,nz);
 return {x:(nx*C+nz*S)/m,z:(-nx*S+nz*C)/m};
}
function startActorReaction39(a,r,speed,normal){
 if(!a?.object39||a.kind==='animal'&&!a.canMove39||!normal)return;
 const len=Math.hypot(normal.x,normal.z);if(len<.0001)return;
 const animal=a.kind==='animal',soft=Math.min(16,Math.max(0,finite39(speed)));
 const length=animal?limit39(.23+soft*.031,.23,.72):limit39(.17+soft*.026,.17,.58);
 actorReaction39.set(a.key,{start:finite39(r.clock),dx:normal.x/len,dz:normal.z/len,length});
}
function updateActorReaction39(o,key,clock){
 const prior=o.userData?.reaction39;
 if(prior&&Math.abs(prior.x-o.position.x)+Math.abs(prior.z-o.position.z)<.00001){o.position.x-=prior.dx;o.position.z-=prior.dz;}
 if(o.userData)delete o.userData.reaction39;
 const r=actorReaction39.get(key);if(!r)return;
 const t=clock-r.start;
 if(t>=1.6||t<0){actorReaction39.delete(key);return;}
 const factor=r.length*Math.sin(Math.PI*limit39(t/1.6,0,1));
 let dx=r.dx*factor,dz=r.dz*factor;
 if(o.parent?.worldToLocal){
  const a=o.getWorldPosition(new V()),b=a.clone();b.x+=dx;b.z+=dz;
  o.parent.worldToLocal(a);o.parent.worldToLocal(b);dx=b.x-a.x;dz=b.z-a.z;
 }
 o.position.x+=dx;o.position.z+=dz;
 if(o.userData)o.userData.reaction39={dx,dz,x:o.position.x,z:o.position.z};
}

// A triangular forecast checks front and rear lanes, with reservation in the signal phase.
function laneGap39(a,b,dx,dz,target,frontMargin,rearMargin){
 const X=b.x-a.x,Z=b.z-a.z;
 const along=X*dx+Z*dz,lat=-(X*dz-Z*dx);
 const half=(a.spec24.w+b.w)*.5+.32;
 if(Math.abs(lat-target)>half)return true;
 const gap=(a.spec24.l+b.l)*.5;
 const speed=finite39(a.speed),other=finite39(b.speed);
 const far=frontMargin+gap+Math.max(0,speed-other)*2.05;
 const behind=rearMargin+gap+Math.max(0,other-speed)*1.5;
 // Reject a target lane occupied anywhere in the forecast envelope.
 return along>far||along<-behind;
}
function passingLaneClear39(a,dx,dz,target,frontMargin,rearMargin){
 const check=(x,z,w,l,speed)=>laneGap39(a,{x,z,w,l,speed},dx,dz,target,frontMargin,rearMargin);
 const h=bodyHeading39(tr.yaw),spec=car();
 if(!crossLevel29(a,tr)&&!check(tr.x,-tr.s,spec.w,spec.l,finite39(tr.v)*(h.x*dx+h.z*dz)))return false;
 for(const b of shuttles){
  if(b===a||!b.active||b.e!==a.e||separate29(a,b))continue;
  if(b.sign!==a.sign&&a.e.w<8.65&&((b.x-a.x)*dx+(b.z-a.z)*dz)>0&&Math.hypot(b.x-a.x,b.z-a.z)<frontMargin+85)return false;
  if(!check(b.x,b.z,b.spec24.w,b.spec24.l,(b.sign===a.sign?1:-1)*finite39(b.speed)))return false;
  if(b.sign===a.sign&&(b.want39>0||b.filterWait45>0||b.filter45)&&Math.abs(b.u-a.u)*a.e.l<43&&b.trafficOrder36<a.trafficOrder36)return false;
 }
 return true;
}
function passIntent39(a,front,dist,dt,dx,dz,water,obstacle){
 const e=a.e,side=e.w*.49,remaining=dist,follow=front?.b;
 const invalid=e.w<7.5||e.narrow||e.bridge||e.deck29||e.ridge||water>.45||
  (typeof state!=="undefined"&&state.weather===2)||remaining<45||a.path||a.wait>0||a.yield11||a.park10||a.fuel15||a.block11||obstacle<18;
 if(a.pass>0){
  a.pass=Math.max(0,a.pass-dt);
  if(invalid||!passingLaneClear39(a,dx,dz,side-(a.lane||0),14,7))a.pass=0;
  return a.pass>0;
 }
 if(invalid||!follow||follow.pass||follow.blink||follow.wait>0||remaining<105||front.delta<11||front.delta>56){
  a.want39=0;return false;
 }
 const gain=a.v*1.14-Math.max(0,finite39(follow.speed));
 if(gain<2.5||a.speed<3||a.lane>1||remaining<30+a.v*(front.delta+a.spec24.l+follow.spec24.l+7)/gain){
  a.want39=0;return false;
 }
 if(!passingLaneClear39(a,dx,dz,side-(a.lane||0),32,13)){a.want39=0;return false;}
 a.want39=finite39(a.want39)+dt;
 if(a.want39<.58)return false;
 a.want39=0;a.pass=limit39(2.3+(front.delta+a.spec24.l+follow.spec24.l)/gain,4,12);
 return true;
}
function safeFollowing39(a,b,delta,rain,rush){
 const clear=Math.max(0,delta-(a.spec24.l+b.spec24.l)*.5);
 const speed=Math.max(0,finite39(b.speed)),headway=1.02+rain*.43+rush*.25;
 const desired=(2.6+headway*Math.max(speed,a.speed*.6))/(typeof yieldFactor48==='function'?yieldFactor48(a,a.e||{},0):1);
 if(clear<1.8)return 0;
 return Math.max(0,speed+(clear-desired)*.56);
}
function trafficQueue39(a,target,dt,rush){
 const standing=target<1.1&&a.speed<1.35;
 a.queue39=limit39(finite39(a.queue39)+(standing?dt:-dt*.9),0,9);
 if(a.queue39>1.1&&target>=1.1){
  const restart=.43+(a.trafficOrder36%5)*.115+rush*.23;
  a.release39=finite39(a.release39)+dt;
  if(a.release39<restart)return Math.min(.35,target);
  a.queue39=0;
 }else if(standing)a.release39=0;
 return target;
}

;
// traffic9.js
const signals9=[1,2,6,8,13,15,25,44,46,50,58],gates9=[5,8],lamps9=[],walk9=[],barriers9=[],ambulance9=[],flashes9=[]
let signalCount57=-1,signalSet57=new Set()
function signalHas57(id){if(signalCount57!==signals9.length){signalCount57=signals9.length;signalSet57=new Set(signals9)}return signalSet57.has(id)}

let crash9,closure9,luggage9,street9,station9,passenger9
function glow9(parent,col,w,h,d,x,y,z){
 const b=new T.Mesh(cube,new T.MeshBasicMaterial({color:col}));b.position.set(x,y,z);b.scale.set(w,h,d);parent.add(b);return b
}
const lens21=new T.CircleGeometry(.287,24)
function streetScene9(){
 const flush=()=>{let m=batch(town8);if(m){m.castShadow=true;m.receiveShadow=true}}
 for(let i=shuttles.length;i<maxCars61;i++){
 let k=i%3,m=vehicle(k,false);town8.add(m)
 shuttles.push({m,k,e:roads[(i*7+2)%roads.length],sign:i%2?1:-1,u:.45,v:8+i%4})
 }
 shuttles.forEach((a,i)=>{
 assign24(a,i,a.k)
 makeMotorcycle45(a,i)
 let d=a.spec24.l/2,w=a.spec24.w*.39
 a.led=[-1,1].map(j=>[glow9(a.m,0xf72715,a.bike45?.13:.33,a.bike45?.08:.18,.1,w*j,a.bike45?.76:.95,d+.11),glow9(a.m,0xffb224,a.bike45?.12:.25,a.bike45?.07:.15,.1,w*j,a.bike45?.91:1.17,d+.11)])
 if(i===0){
 box(0xf3eedb,0,2.04,.6,2.12,1.99,4.42)
 for(let j of [-1,1]){
 box(0xdb4629,j*1.076,1.74,.7,.04,.17,4.35)
 box(0x226b8a,j*1.076,2.49,.7,.04,.65,.23)
 box(0x226b8a,j*1.076,2.49,.7,.04,.23,.65)
 ambulance9.push(glow9(a.m,j<0?0xf42616:0x297aff,.49,.23,.39,j*.34,3.13,-.94))
 }
 label(a.m,'AMBULANCE',1.82,.53,0,2.21,2.84,'#fff','#953527');batch(a.m)
 }
 })
 for(let node of signals9){
 const [x,z]=junctions[node],y=ground8(x,z)
 for(let [n,e] of paths8[node]){
 let s=e.a===node?1:-1,dx=e.dx*s,dz=e.dz*s
 let u=x+dx*14-dz*8.45,v=z+dz*14+dx*8.45
 box(0x253136,u,y+2.87,v,.19,5.74,.19)
 const yaw=Math.atan2(dx,dz)
 box(0x101a1c,u,y+5.24,v,.883,2.294,.403,0,yaw)
 function light21(c,H){
  // Recessed sockets, three independent lenses and a visor over each one.
  part(cyl,0x384146,u+dx*.221,y+H,v+dz*.221,.691,.076,.691,0,yaw,pi/2)
  part(cyl,0x11191a,u+dx*.268,y+H,v+dz*.268,.596,.049,.596,0,yaw,pi/2)
  box(0x142027,u+dx*.326,y+H+.323,v+dz*.326,.706,.041,.356,0,yaw)
  const lens=new T.Mesh(lens21,new T.MeshBasicMaterial({color:c,toneMapped:false}))
  lens.position.set(u+dx*.313,y+H,v+dz*.313);lens.rotation.y=yaw
  town8.add(lens)
  return lens
 }
 const red=light21(0xff2e18,5.95),green=light21(0x35ff89,4.55),amber=light21(0xffbf00,5.25)
 lamps9.push({node,e,red,amber,green})
 for(let j=-5;j<=5;j++)box(0xeadfc9,x+dx*13-dz*j*1.28,y+.087,z+dz*13+dx*j*1.28,.65,.034,3.25,0,e.angle)
 }
 let p=walkers[node%5].g.clone();p.visible=false;town8.add(p);walk9.push({node,p,id:node,style:node%4,o:p})
 }
 flush()
 lots.forEach(({x,z,a},i)=>{
 const u=x-a*17,v=z+Math.sign(z||1)*12,y=ground8(u,v)
 for(let j of [-1,1]){
 solid8(u+j*4,v,1.42,1);box(0x144540,u+j*4,y+2.85,v,.34,5.7,.34)
 box(0xf2e4c5,u+j*4,y+.99,v,1.42,2,1)
 box(0x172936,u+j*4,y+1.43,v,1.29,.62,1.08)
 }
 box(0x197765,u,y+5.72,v,13,.69,8.8)
 box(0xffba32,u,y+5.34,v,13.14,.11,8.89)
 label(town8,'FUEL    /    EV',5,.93,u,y+5.67,v+4.49)
 label(town8,'चिया  •  REST',4.2,.89,x+16.86*a,y+3.67,z+9,'#934525','#ffe4bb',-a*pi/2)
 flush();const park=vehiclePark9(i,x+12*a,z-8)
 if(i%3===0){
 box(0x1f3448,x+12*a,y+1.38,z+18,3.4,2.84,3)
 label(town8,'TRAFFIC POLICE',4,.73,x+12*a,y+3.11,z+19.55,'#215580')
 }
 flush()
 })
 if(typeof renderToll49!=='function')for(let e of gates9.map(i=>roads[i])){
 let y=ground8(e.x,-302)
 box(0x1f5752,e.x,y+6,-302,17,.78,4)
 for(let a of [-1,1])box(0xe6b358,e.x+a*7.6,y+2.9,-302,.53,6,.53)
 box(0x175152,e.x,y+1.53,-302,1.8,3.14,3.5)
 for(let a of [-1,1])label(town8,'TOLL   •   रु ५०',5,1.04,e.x,y+6,-302+a*2.1,'#274654','#fff',a===1?0:pi)
 const g=new T.Group();g.position.set(e.x,y+.95,-302);town8.add(g)
 for(let j=-6;j<=6;j++)box(j%2?0xffead4:0xc73126,j,0,0,1,.19,.21)
 batch(g);barriers9.push(g)
 }
 closure9=new T.Group();town8.add(closure9)
 for(let j=-6;j<=6;j++){
 box(j%2?0xff9d2b:0x222933,j,1.14,0,1,.69,.28)
 if(j%3===0)box(0x333435,j,.58,0,.17,1.4,.2)
 }
 label(closure9,'DIVERSION ↶',5,1.04,0,2.04,.14,'#d47417','#202020')
 batch(closure9)
 makeRoadProps39(closure9)
 crash9=vehicle(0,false);town8.add(crash9);crash9.position.set(186,0,425);crash9.rotation.y=.6
 passenger9=walkers[2].g.clone();town8.add(passenger9)
 luggage9=new T.Group();town8.add(luggage9)
 box(0xb95b2d,0,.39,0,.73,.77,.47);box(0x362719,0,.83,0,.32,.13,.09);batch(luggage9)
 street9=new T.Group();town8.add(street9)
 for(let i=0;i<95;i++){
 let e=roads[i%roads.length],s=(i<roads.length?.26:.71)*e.l,x=e.x+e.dx*s+e.dz*9,z=e.z+e.dz*s-e.dx*9,y=ground8(x,z)
 box(0x374852,x,y+3,z,.176,6,.19)
 box(0xffde9a,x,y+6.11,z,.95,.3,.75)
 }
 flush()
 const halo=new T.MeshBasicMaterial({color:0xffdf9a})
 for(let i=0;i<95;i++){
 let e=roads[i%roads.length],s=(i<roads.length?.26:.71)*e.l,x=e.x+e.dx*s+e.dz*9,z=e.z+e.dz*s-e.dx*9
 box(0xffde91,x,ground8(x,z)+6.13,z,1,.37,.79)
 }
 batch(street9).material=halo
 for(let i=0;i<75;i++){
 const x=1124+rand()*50,z=-702+i*17.6,h=45+rand()*77
 part(rock,i%2?0x816859:0x635647,x,28,z,62,h,49)
 }
 flush()
}
function vehiclePark9(i,x,z){
 const m=vehicle(i%3,false);town8.add(m);m.position.set(x,ground8(x,z),z);solid8(x,z,specs[i%3].w,specs[i%3].l)
 return m
}
// Keep both 12-second movements and the 4-second pedestrian interval on one clock.
function phase21(id,e){
 const t=(tr.clock+id*3+(abs(e.dx)>abs(e.dz)?16:0))%28
 if(typeof hold32==='function'&&hold32(id)||typeof protected33==='function'&&protected33(id))return 2
 return t<9?0:t<12?1:2
}
function red9(id,e){return signalHas57(id)&&phase21(id,e)===2}
function rush9(){if(typeof rushHours39==='function')return rushHours39();const t=(tr?.clock||0)%360;return state.time===1||state.time===3&&(t>58&&t<107||t>269&&t<307)}
function school28(){if(typeof schoolHours39==='function')return schoolHours39();const t=(tr?.clock||0)%360;return state.time===1||state.time===3&&(t>34&&t<79||t>285&&t<326)}
function schoolZone28(x,z){return [109,198,312].some(j=>{const l=lots[first27+j];return dist8(l.x,l.z,x,z)<(balanced31?90:short30?67:210)})}
function count9(){return trafficLimit61()}
function resetTraffic9(){
 crossingHolds33.clear();propStep39(tr,0,-1)
 shuttles.forEach((a,i)=>{
 a.active=false
 a.flash17=0;a.junction11=null;a.park10=false;a.served10=false;a.wait=a.pass=a.lane=a.speed=0;a.path=null;a.next=null;a.want39=a.queue39=a.release39=a.hitUntil39=a.hitFlash39=0;resetFilter45(a)
 if(a.e.i===tr.closed)a.e=roads[12]
 position8(a)
 })
 seedCars61();populate23(true)
}
function plan9(a,id){
 let opts=paths8[id].filter(([n,e])=>e!==a.e&&e.i!==tr.closed&&n!==7)
 if(!opts.length)opts=paths8[id].filter(([n,e])=>e.i!==tr.closed)
 let edge=chooseEdge33(a,id,opts),sign=edge.a===id?1:-1
 a.next={edge,sign}
 a.blink=Math.sign((a.e.dx*edge.dz-a.e.dz*edge.dx)*a.sign*sign)
}
function junctionGap36(a,dx,dz){
 let result=Infinity
 for(const b of shuttles){
  if(a===b||!b.active||abs(a.m.position.y-b.m.position.y)>1.35)continue
  const x=b.x-a.x,z=b.z-a.z,along=x*dx+z*dz
  if(along<=0||along>22||abs(x*dz-z*dx)>(a.spec24.w+b.spec24.w)*.5+.45)continue
  const turn=(b.path?b.m.rotation.y:b.e.angle+(b.sign>0?pi:0))
  const parallel=abs(sin(turn)*dx+cos(turn)*dz)
  // Give one already-entered vehicle priority through an intersecting conflict.
  if(b.path&&parallel<.63&&along>2.8&&a.junction11===b.junction11&&(a.path.t>b.path.t+.13||abs(a.path.t-b.path.t)<=.13&&a.trafficOrder36<b.trafficOrder36))continue
  const projected=(b.spec24.l*parallel+b.spec24.w*(1-parallel))*.5
  result=min(result,max(0,along-a.spec24.l*.5-projected-.95))
 }
 return result
}
function cars9(dt){
 const r=tr,limit=count9(),rush31=pressure31(tr);populate23();priorities11();incident32(r,dt);propStep39(r,dt,r.closed)
 for(let [i,a] of shuttles.entries()){
 a.active=a.available61&&i<limit;a.trafficOrder36=i
 if(!a.active)continue
 if(a.hitUntil39>r.clock){
  a.speed=Math.max(0,a.speed-7.8*dt);a.brake=true;a.turn15=0;
  if(!a.path){a.u+=a.speed*dt*.22*a.sign/a.e.l;position8(a)}
  continue;
 }
 if(a.path){
 a.brake=false;let p=a.path,u=min(1,p.t+dt*(p.rate33??=arcRate33(a,p.x,p.z,a.junction11))),b=1-u,oldX=a.x,oldZ=a.z
 const nx=b*b*p.x+2*u*b*p.cx+u*u*p.tx,nz=b*b*p.z+2*u*b*p.cz+u*u*p.tz,step=Math.hypot(nx-oldX,nz-oldZ)
 if(step>0){
  const dx=(nx-oldX)/step,dz=(nz-oldZ)/step
  const clearance=min(actorGap37(a,dx,dz),playerGap34(a,r,dx,dz),junctionGap36(a,dx,dz))
  if(clearance<step){a.brake=true;a.speed=0;continue}
 }
 p.t=u
 a.x=b*b*p.x+2*u*b*p.cx+u*u*p.tx
 a.z=b*b*p.z+2*u*b*p.cz+u*u*p.tz
 a.speed=min(14,Math.hypot(a.x-oldX,a.z-oldZ)/dt)
 a.m.position.set(a.x,p.y+(p.ty-p.y)*u,a.z);a.m.rotation.y=Math.atan2(oldX-a.x,oldZ-a.z)
 if(u===1){a.path=null;a.blink=0}
 continue
 }
 const e=a.e,dx=e.dx*a.sign,dz=e.dz*a.sign,id=a.sign>0?e.b:e.a
 let dist=(a.sign>0?1-a.u:a.u)*e.l
 if(dist<56&&!a.next)plan9(a,id)
 let maxV=i===0?15:a.v*(1-.206*rush31)*(1-.076*wet()),front=null
 if(typeof trafficSpeed48==='function')maxV*=trafficSpeed48(e,r.clock,scheduleHour39(r));
 maxV=flow15(a,i,e,id,dist,maxV,dt);if(maxV<0)continue;maxV=limit11(a,i,id,dist,maxV);maxV=lanes19(a,e,id,dist,maxV);if(!a.bike45)stop10(a,e,dist,dt,i);if(a.wait>0){maxV=0;a.wait-=dt}
 if(id<base27&&signalHas57(id)&&dist<45&&dist>13&&((r.clock+id*3)%28)>=24)maxV=min(maxV,max(0,dist-19))
 if(signalHas57(id)&&dist<48&&dist>13.3&&(phase21(id,e)===2||phase21(id,e)===1&&dist>19+a.speed*a.speed/12))maxV=min(maxV,max(0,(dist-20)*.86))
 for(let b of shuttles){
 if(!b.active||a===b||separate29(a,b))continue
 if(b.e!==e){
 const gap=(b.x-a.x)*dx+(b.z-a.z)*dz
 if(gap>0&&gap<19&&abs((b.x-a.x)*dz-(b.z-a.z)*dx)<2.9)maxV=min(maxV,max(0,gap-9))
 continue
 }
 let delta=(b.u-a.u)*a.sign*e.l
 if(b.sign===a.sign&&delta>0&&delta<max(50,a.speed*2.6+28)&&abs(b.lane-a.lane)<(a.spec24.w+b.spec24.w)*.5+.60&&(!front||delta<front.delta))front={delta,b}
 }
 const wide31=e.w>=7.5,wetRoad=wet(),peopleLine=actorGap37(a,dx,dz)
 const exitLine=downstreamLine45(a,id,dist);
 const controls=min(peopleLine,playerGap34(a,r,dx,dz),lamps24(a,id,dist,e),gate33(a,id,dist),exitLine)
 const filter=a.bike45?filterIntent45(a,front,dist,dt,dx,dz,wetRoad,controls):null;
 const passing=!a.bike45&&passIntent39(a,front,dist,dt,dx,dz,wetRoad,controls)
 if(filter)maxV=min(maxV,filter.cap)
 if(passing)maxV*=1.14
 if(front)maxV=min(maxV,safeFollowing39(a,front.b,front.delta,wetRoad,rush31))
 const margin31=wide31?.39:1
 let lane=a.yield11?-1.85*margin31:a.park10?-2.7*margin31:passing?e.w*.49:filter?filter.lane:a.edge19||0
 if(typeof mergeIntent54!=="function"&&!a.bike45&&wide31&&a.lane>1.75&&lane<1&&!returnClear31(a)){
  lane=e.w*.49;maxV=min(maxV,dist<58?5:8)
 }
 if(e.rank!=null){
  if(!a.bike45&&e.i%23===1&&e.l>119&&!e.narrow&&!e.deck29&&!e.bridge&&Math.abs(a.u-.5)*e.l<25&&a.sign===(e.i%2?1:-1)){lane=max(1.48,lane);maxV=min(maxV,5)}
  if(a.clear32){lane=-min(1.06,max(.23,e.w-4.56));maxV=min(maxV,2.25)}
  if(a.scene32)maxV=0
 }
 const merge54=typeof mergeIntent54==="function"?mergeIntent54(a,lane,dist,dx,dz):null;
 if(merge54){lane=merge54.lane;maxV=min(maxV,merge54.cap)}
 a.turn15=a.want39>0||a.filterWait45>0&&!a.filter45?1:abs(lane-a.lane)>.35?Math.sign(lane-a.lane):0
 a.lane+=clamp((lane-a.lane)*1.9,-2.5,2.5)*dt
 const px=r.x-a.x,pz=-r.s-a.z,playerAlong=px*dx+pz*dz
 if(!crossLevel29(a,r)&&playerAlong>0&&playerAlong<max(42,a.speed*2.6+25)&&abs(px*dz-pz*dx)<(a.spec24.w+car().w)*.5+.48){
  const projected=max(0,-r.v*(sin(r.yaw)*dx+cos(r.yaw)*dz))
  maxV=min(maxV,spacing33(a,{spec24:car(),speed:projected},playerAlong))
 }
 maxV=driver28(a,i,e,id,dist,maxV);maxV=approach33(a,dist,maxV);const leadLine=front?max(0,front.delta-(a.spec24.l+front.b.spec24.l)*.5-1.1):Infinity,line24=min(lamps24(a,id,dist,e),gate33(a,id,dist),playerGap34(a,r,dx,dz),peopleLine,leadLine,exitLine,filter?.stop??Infinity,merge54?.stop??Infinity)
 maxV=min(approach24(line24),traffic22(a,i,e,dist,maxV,dx,dz))
 maxV=trafficQueue39(a,maxV,dt,rush31)
 const profile=trafficProfile36(a)
 if(peopleLine<14){a.pass=0;maxV=min(maxV,4.3)}
 a.brake=maxV<a.speed-.2||maxV<1
 a.speed+=clamp(maxV-a.speed,-7*dt,dt*profile.accel*(1-.15*wet()))
 a.u+=min(line24,dt*a.speed)*a.sign/e.l;if(line24<.02)a.speed=0
 position8(a)
 if(dist<13.3&&a.next&&line24>0&&!a.block11&&(a.lane<1.35||(!a.bike45&&typeof mergeIntent54!=="function"))&&(!signalHas57(id)||phase21(id,e)===0||dist<14.95+a.spec24.l*.5-1.1)){a.junction11=id;
 let x=a.x,z=a.z,y=a.m.position.y,yaw=a.m.rotation.y
 a.served10=false;a.e=a.next.edge;a.sign=a.next.sign;a.next=null;a.u=a.sign===1?13/a.e.l:1-13/a.e.l;a.pass=a.lane=0
 position8(a)
 a.path={x,z,y,cx:junctions[id][0],cz:junctions[id][1],tx:a.x,tz:a.z,ty:a.m.position.y,t:0};a.x=x;a.z=z;a.m.position.set(x,y,z);a.m.rotation.y=yaw
 }
 }
}
function trafficRules9(dt,road){
 const r=tr,e=road.e,forward=-sin(r.yaw)*e.dx-cos(r.yaw)*e.dz>=0,id=forward?e.b:e.a,d=forward?e.l-road.s:road.s
 const speed=Math.round(abs(r.v)*3.6),cap=e.ridge?30:signalHas57(id)&&d<94?35:60
 let msg=''
 function fine(key,cost){
 if(!r.contract||r[key])return
 r[key]=true;r.fines+=cost;notice(L('Fine · ','जरिवाना · ')+money(cost))
 }
 if(signalHas57(id)&&d<87&&road.d<10){
 let colour=phase21(id,e),stop=colour===2
 msg=countdown15(id,e)+"s · "+['🟢 ','🟡 ','🔴 '][colour]+Math.round(d)+' m · '+cap+' km/h'
 if(stop&&r.lastApproach===id&&r.lastDist>=14&&d<14)fine('red'+id,350)
 }
 r.lastApproach=id;r.lastDist=d
 if(e.i%(e.rank==null?3:71)===0&&abs(road.s-e.l*.51)<32){
 msg=L('Speed camera · ','गति जाँच · ')+cap+' km/h'
 if(speed>cap+2)fine('speed'+e.i,250)
 }
 if(typeof tollCross49!=='function'){
 const toll=gates9.includes(e.i)&&abs(-r.s+302)<22&&road.d<9&&!r.paidToll
 r.toll=toll?e.i:null
 if(toll&&abs(-r.s+302)<7&&!r.rev)r.v=0
 }
 if(e.i===r.closed&&road.d<10){
 msg=L('Closed · Turn back','बन्द · फर्कनुहोस्')
 if(abs(road.s-e.l*.5)<6&&!r.rev&&(road.s-e.l*.5)*(forward?1:-1)<=0)r.v=0
 }
 
 if(!r.failed&&(r.damage>=85||r.fuel<=0)){r.failed=true;r.engine=false;cruise=false}
 if(r.failed){r.engine=false;r.v*=.94}
 if(shuttles[0].active&&dist8(r.x,-r.s,shuttles[0].x,shuttles[0].z)<65&&r.clock>(r.siren||0)){
 r.siren=r.clock+.68;tone(490,.3,.08);setTimeout(()=>{if(mode==='drive'&&isWorld())tone(740,.29,.07)},330)
 }
 r.trafficMsg=police11(road)||msg
}
function showTraffic9(t){
 for(let {red,amber,green,node,e} of lamps9){const p=phase21(node,e);green.visible=p===0;amber.visible=p===1;red.visible=p===2}
 for(const a of walk9){
 const [x,z]=junctions[a.node]
 a.p.visible=dist8(x,z,tr.x,-tr.s)<128
 if(a.p.visible)walking45(a,t);else if(a.companion45)a.companion45.visible=false
 }
 for(let a of shuttles){
 traffic13(a)
 if(a.far61)distantLamps61(a,t);else if(a.m.visible)a.led.forEach(([br,bl],j)=>{br.visible=!!a.brake;bl.visible=(a.hitFlash39>tr.clock||(a.turn15||a.blink)===(j?1:-1))&&t%800<400})
 }
 ambulance9.forEach((o,i)=>o.visible=(t%460<230)===!!i);reflect32(t)
 for(let g of barriers9)g.visible=!tr.paidToll&&dist8(tr.x,-tr.s,g.position.x,g.position.z)<80
 crash9.visible=closure9.visible=tr.closed>=0
 if(closure9.visible){
 let e=roads[tr.closed],x=e.x+e.dx*e.l*.5,z=e.z+e.dz*e.l*.5
 closure9.position.set(x,ground8(x,z),z);closure9.rotation.y=e.angle
 }
 street9.visible=sky.material.uniforms.darkness.value>.32
 let m=fleet[state.k]
 passenger9.visible=luggage9.visible=!!tr.handling&&!freight9()
 if(passenger9.visible){
 let step=clamp(tr.handling/2.6,0,1);if(tr.contract?.index===tr.contract?.order.length-1)step=1-step;let p=new V(-car().w*.5+.25-3.2*step,.42*(1-step)+.08*abs(sin(step*16)),-car().l*.34+step).applyAxisAngle(new V(0,1,0),tr.yaw)
 passenger9.position.copy(m.position).add(p);luggage9.position.copy(passenger9.position);luggage9.position.z+=.64
 }
}
// Keep distant buildings out of mirror and main passes on small screens.
let static9=[],pools9,lights9=[],asphalt9,lit9
function chunk9(){
 static9=town8.children.filter(m=>m.isMesh&&(m.material===mat||m.material.userData.shared18)&&m.geometry!==cube)
 for(let m of static9){m.updateMatrix();m.matrixAutoUpdate=false;pack13(m);if(!m.geometry.boundingSphere)m.geometry.computeBoundingSphere()}
 pools9=new T.Group();town8.add(pools9)
 const tex=document.createElement('canvas');tex.width=tex.height=64
 const c=tex.getContext('2d'),gradient=c.createRadialGradient(32,32,1,32,32,32)
 gradient.addColorStop(0,'#ffdf90a0');gradient.addColorStop(1,'#ffc06600');c.fillStyle=gradient;c.fillRect(0,0,64,64)
 const halo=new T.MeshBasicMaterial({map:new T.CanvasTexture(tex),transparent:true,depthWrite:false,blending:T.AdditiveBlending})
 for(let j=0;j<12;j++){
 const disk=new T.Mesh(new T.PlaneGeometry(14,19),halo)
 disk.rotation.x=-pi/2;pools9.add(disk)
 }
 for(let i=0;i<95;i++){
 let e=roads[i%roads.length],s=(i<roads.length?.26:.71)*e.l,x=e.x+e.dx*s+e.dz*6,z=e.z+e.dz*s-e.dx*6
 lights9.push({x,z,e})
 }
 for(const e of roads){
 for(let j=29;j<e.l-25;j+=31){
 const k=rand()*8-4
 ribbon8(e,j,j+2.3,k-1.05,k+1.3,0x688291,.046)
 ribbon8(e,j+2.3,j+3.5,k-.43,k+1.67,0x688291,.046)
 }
 }
 asphalt9=batch(town8)
 asphalt9.material=new T.MeshPhongMaterial({color:0x809dae,transparent:true,opacity:.36,depthWrite:false,side:T.DoubleSide,envMap:env,reflectivity:.56})
 for(let [i,l] of lots.entries()){
 const a=l.a,x=l.x+a*22,z=l.z,y=ground8(x,z)
 for(let j=-3;j<=3;j++){
 box(0xffc888,x+j*1.17,y+3.68,z+16.15,.82,1.39,.09)
 box(0xffc888,x+j*1.17,y+3.68,z-16.15,.82,1.39,.09)
 }
 }
 lit9=batch(town8);lit9.material=new T.MeshBasicMaterial({vertexColors:true})
}
function renderTown9(t){
 const night=sky.material.uniforms.darkness.value>.35
 const regional=regional61(tr)
 pools9.visible=night;lit9.visible=night&&regional
 river8.visible=regional
 asphalt9.visible=regional&&wet()>.45
 let pos=fleet[state.k].position
 if(t-(town8.last9||-500)<166&&town8.lod19===state.quality+4*state.eco)return
 town8.lod19=state.quality+4*state.eco
 town8.last9=t
 for(let m of static9){
 const b=m.geometry.boundingSphere
 const radius=b.radius+(state.eco?150:[175,250,340,445][state.quality])
 m.visible=regional&&pos.distanceToSquared(b.center)<radius*radius
 }
 if(night){
 for(let l of lights9)l.distance=dist8(l.x,l.z,tr.x,-tr.s)
 lights9.sort((a,b)=>a.distance-b.distance)
 pools9.children.forEach((p,i)=>{
 const l=lights9[i]
 p.position.set(l.x,ground8(l.x,l.z)+.135,l.z);p.rotation.z=l.e.angle
 })
 }
}

;
// play9.js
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

;
// tour10.js
// Slots use a rolling fallback and an independent, player-controlled checkpoint.
function valid10(d){
 if(!d)return null
 try{
 const o=JSON.parse(d)
 if(o&&o.variant===undefined&&Array.isArray(o.owned)&&o.owned.length===3){o.quality??=2;o.wraps??=[{},{},{}];o.log??=[];o.layout??={};o.seats??=[0,0,0]}
 if(![0,1,2,3].includes(o?.quality)||!Number.isInteger(o?.variant??0)||(o.variant??0)<0||(o.variant??0)>=catalogue.length||!Array.isArray(o?.owned)||!Array.isArray(o.wraps)||!Array.isArray(o.log)||!Number.isFinite(o.cash)||![0,1,2].includes(o.k))return null
 if(!rentalStateValid41(o))return null;
 if(o.region!=null&&(!Number.isInteger(o.region)||o.region<0||!corridors[o.region]))return null
 if(typeof validRoadEvents39==='function'&&!validRoadEvents39(o.trip))return null
 if(o.trip&&(!Number.isFinite(o.trip.s)||!Number.isFinite(o.trip.x)||o.trip.network&&!lots[o.trip.goal]))return null
 if(o?.variant>=3&&catalogue[o.variant][2]!==o.k||o.wraps.some(x=>!x||typeof x!=='object')||!Number.isFinite(o.done)||!o.layout||!Array.isArray(o.seats))return null
 if(o.trip?.contract&&(!Array.isArray(o.trip.contract.order)||!o.trip.contract.order.every(i=>lots[i])||!Number.isInteger(o.trip.contract.index)))return null
 // Local tracks used to follow only three FM channels.
 if(!o.tuner22){const start=o.tuner21?12:7;if(o.station13>=start)o.station13+=firstSong21-start;o.tuner22=1}
 o.tuner21=1
 while(o.owned.length<catalogue.length)o.owned.push(null)
 while(o.wraps.length<catalogue.length)o.wraps.push({})
 return o
 }catch{return null}
}
let rescued10=false
function read10(){
 let k=slotKey(profile),s=localStorage[k],o=valid10(s)
 if(!o){o=valid10(localStorage[k+'.prev'])||valid10(localStorage[k+'.road19'])||valid10(localStorage[k+'.safe']);rescued10=!!s}
 if(o)Object.assign(state,o)
}
function write10(){
 let k=slotKey(profile),old=localStorage[k],s=JSON.stringify(state)
 if(old===s)return
 if(!valid10(s))throw Error("Invalid profile")
 if(valid10(old))localStorage[k+'.prev']=old
 localStorage[k]=s
}
function boot10(){
 show('boot10',false)
 if(rescued10)backups10('Unreadable save. Loaded the latest valid data available.')
 addEventListener('pagehide',()=>{if(mode==='drive')pause()})
 renderer.domElement.addEventListener('webglcontextlost',e=>{
 e.preventDefault();if(mode==='drive')pause()
 let first=!window.safe11;localStorage.yatraSafe11='1';show('boot10',true);show('again10',true);if(first)setTimeout(()=>location.reload(),1300);$('step10').textContent='Graphics interrupted. Retry to reload your last save.'
 })
}
function backups10(msg=''){
 let k=slotKey(profile),o=valid10(localStorage[k+'.safe'])
 grid('Save manager · '+(profile+1),msg+'<br>Local to this installation and profile. Uninstalling deletes all copies.<br>'+(o?'Checkpoint · '+o.done+' shifts · '+money(o.cash)+'<br>'+new Date(+localStorage[k+'.when']).toLocaleString():'No checkpoint yet'),[
 ...(valid10(localStorage[k+'.road19'])?[['Road save · '+new Date(+localStorage[k+'.time19']).toLocaleTimeString(),'askRoad19()']]:[]),[o?'Replace checkpoint':'Create checkpoint','snapshot10()'],...(o?[['Restore checkpoint','confirm10()']]:[]),['Back','hub10()']])
}
function snapshot10(){
 const k=slotKey(profile)
 try{localStorage[k+'.safe']=JSON.stringify(state);localStorage[k+'.when']=Date.now();backups10('Checkpoint saved.')}catch{backups10('Insufficient storage.')}
}
function confirm10(){
 grid('Restore this profile?','Changes since this checkpoint will be replaced.',[['Cancel','backups10()'],['Restore and reload','restore10()']])
}
function restore10(){
 let k=slotKey(profile),s=localStorage[k+'.safe']
 if(valid10(s)){localStorage[k+'.prev']=localStorage[k];localStorage[k]=s;location.reload()}
}
function power10(){state.flag19=false;state.eco=+!state.eco;quality();save();options()}
const tours10=[
 ['Kathmandu Ring Road',[0,1,2,13,15,0],'Urban loop'],
 ['Thankot – Naubise',[16,17],'Narrow switchbacks'],
 ['Prithvi Highway',[17,16,18,2],'Village and river'],
 ['Mugling – Narayanghat',[18,1,11,9],'Via the freight yard'],
 ['Pokhara Lakeside',[2,12,4],'Suspension bridge'],
 ['North ridge diversion',[12,4],'Landslide on direct road'],
 ['Farm road',[19,11],'Mud and livestock'],
 ['Dharan tunnel express',[7,21,29],'East highway • light your lamps'],
 ['Chitwan jungle line',[27,8,22,9],'Forest lookout and scales'],
 ['Westbound to Butwal',[26,28,23,10],'Bus park • village inn • western bypass'],
 ['Nagdhunga cliff line',[16,24,17],'Steep bends and document control'],
 ['Trishuli crossing',[23,25,3],'West bridge and riverside highway'],
 ['Valley ring service',[26,0,1,10,23,28,26],'Kalanki interchange and southern loop'],
 ['Narayanghat night coach',[9,22,8,27,21],'Dharan via the Chitwan forest'],
 ['Kathmandu – Pokhara express',[0,1,18,2],'Kalanki and Mugling to the lake district'],
 ['Narayanghat – Mugling link',[9,11,1,18],'Northbound via the freight yard'],
 ['High pass challenge',[25,24,16,17,14,5],'Cliff roads, document check and mountain switchbacks']
]
function plan10(tour){
 let [name,order]=tours10[tour],origin=order[0],goal=order[order.length-1],distance=0,gross=0
 for(let j=1;j<order.length;j++){
 let a=quote9(order[j-1],order[j]);distance+=a.distance;gross+=a.gross
 if(tour===5){distance+=320;gross+=520}
 }
 gross=Math.round(gross*(1+.05*rank10()))
 return {order:[...order],origin,goal,index:0,distance,gross,tour}
}
function toursMenu10(){
 if(!state.trip&&(reserved24(modelID())||modelID()===8))return dispatch24()
 if(state.trip)return start()
 grid(L('Scenic contracts','विशेष यात्रा'),modelName(modelID())+' · '+payload9()+'<br>Fictional routes · serve every marked bay · 15–17 new',tours10.map(([n],i)=>[n,'brief10('+i+')']).concat([['Back','hub10()']]))
}
function brief10(i){
 const c=plan10(i)
 grid(tours10[i][0],tours10[i][2]+'<br>'+c.order.map(stopName).join(' → ')+'<br>'+money(c.gross)+' · gross pay',[[L('Start contract','यात्रा सुरु'),'run10('+i+')'],[L('Timed · +20% on time','समयभित्र २०% थप'),'run11('+i+')'],['Other routes','toursMenu10()']])
}
function run10(i){
 let c=plan10(i)
 accept9(c.origin,c.goal,c)
}
function log10(){
 if(lesson)return
 state.serviceLog.unshift([dayKey(),modelID(),Math.round(tr.damage),Math.round(100-tr.fuel),isWorld()?stopName(terminal9()):routeName(endpoint())]);state.serviceLog.length=min(36,state.serviceLog.length)
}
function awards10(r){
 if(!r.fines&&r.damage<1)state.clean10++
 if(r.contract?.tour!=null)state.pass10|=1<<r.contract.tour
 if(r.contract&&!r.fines&&r.damage<1&&state.daily10!==dayKey()){state.daily10=dayKey();state.xp+=40}
}
const rank10=()=>state.xp>=250&&state.clean10>=3?2:state.xp>=60&&state.clean10?1:0
function hub10(){
 grid(L('My Yatra','मेरो यात्रा'),'<b class="record10">'+['Learner','Commercial','Mountain'][rank10()]+' licence · '+state.xp+' XP</b> · '+money(state.cash),[
 [L('Depot & jobs','डिपो र काम'),'depot32()'],[L('Kathmandu Valley','काठमाडौं उपत्यका'),'valleyMenu27()'],[L('Drive settings · 3.4','यात्रा सेटिङ · ३.४'),'centre31()'],[L('Save transfer','सेभ सार्नुहोस्'),'transfer31()'],['Daily accounts','ledger26()'],['Fleet • 24','fleetMenu22()'],['Special work','duty22()'],['Driver console','console22()'],['Taxi earnings','ledger22()'],
 [state.trip?'Resume active job':L('Scenic contracts','विशेष यात्रा'), 'toursMenu10()'],
 ...(!state.trip?[[L('Scenic starts','दृश्य यात्रा'),'tours19()']]:[]),[L('Vehicle studio','सवारी सजावट'),'studio11()'],['Company & hiring','company()'],['Fleet dispatch','fleet10()'],['Service history','history10()'],['Driver awards','records10()'],['Save manager','backups10()'],[L('Garage','ग्यारेज'),'closePanel()']])
}
function records10(){
 let badges=[['First shift',state.done],['Clean run',state.clean10],['Fleet owner',state.owned.some(Boolean)],['Highland driver',state.pass10&2],['Original seven tours',(state.pass10&127)===127],['All 14 tours',(state.pass10&16383)===16383]]
 grid('Driver awards',line('Commercial · 60 XP + 1 clean',rank10()>=1?'✓':'—')+line('Mountain · 250 XP + 3 clean',rank10()===2?'✓':'—')+line('Scenic pay bonus',5*rank10()+'%')+line('Clean jobs',state.clean10)+line('Daily · clean terminal job',state.daily10===dayKey()?'✓ +40 XP':'+40 XP')+'No fines or fees and under 1% damage.<br>'+badges.map(([name,yes])=>line(name,yes?'✓':'—')).join(''),[['Back','hub10()']])
}
function history10(){
 grid('Service history',state.serviceLog.map(([d,i,damage,fill,l])=>line(modelName(i)+' · '+l+' · '+d,damage+'% repair · '+fill+'% refill')).join('')||'No services yet. Stop at a station to repair or refuel.',[['Back','hub10()']])
}
function fleet10(){
 let a=[]
 state.owned.forEach((v,i)=>{if(v)a.push([modelName(i)+' · '+v.jobs+' jobs · '+(v.driver?v.off10?'Resting':'Working':'Unstaffed'),'manage10('+i+')'])})
 grid('Fleet dispatch','Staff earn per completed shift when available. Select a vehicle to assign rest or change your active vehicle.',a.concat([['Dealership','career()'],['Back','hub10()']]))
}
function manage10(i){
 let v=state.owned[i]
 grid(modelName(i),Math.floor(v.meters/1000)+' km · '+money(v.due)+' due',[
 ...(v.driver?[[v.off10?'Dispatch driver':'Rest driver','state.owned['+i+'].off10=!state.owned['+i+'].off10;save();fleet10()']]:[]),
 ...(!state.trip?[['Select & manage','choose9('+i+');company()']]:[]),['Back','fleet10()']])
}
function marks10(){
 grid('Fleet identity','Logo uses your company initials. Select a mark, then inspect the cab in Showroom.',[
 ['Mark · '+['Mountain','Sun','Monogram'][state.badge10],'state.badge10=(state.badge10+1)%3;dress10();save();marks10()'],
 ['Roof · '+['Standard','Marker lights','Cargo rack'][state.kit10],'state.kit10=(state.kit10+1)%3;dress10();save();marks10()'],
 ['Paint, plates & decals','workshop()'],['Horn · '+(state.horn+1),'state.horn=(state.horn+1)%3;honk();save();marks10()'],['Back','hub10()']])
}
function rpm10(){
 if(!tr?.engine)return 0
 const advancedRPM=typeof engineRev48==='function'?engineRev48(tr):null
 if(advancedRPM!==null)return advancedRPM
 let v=abs(tr.v),ratio=state.gears&&!tr.rev?v/speedCap(max(1,tr.gear)):min(1,v/7)*.45+v%4.6/9
 return clamp(680+ratio*1910+(keys.gas?90:0),680,2950)
}
function upright10(){if(tr){tr.over10=false;tr.tip10=tr.risk10=0}}
function balance10(r,dt){
 if(lesson)return
 let force=abs(r.v*(r.yawRate||0)),limit=(r.loaded?7.6:8.9)+(state.k===0?1.1:0)+(modelID()===4?-.65:0)
 r.risk10=clamp((r.risk10||0)+dt*(force>limit&&abs(r.steer)>.78?1:-2.2),0,1)
 if(r.risk10>=1&&isWorld()){
 r.over10=true;r.tip10=-Math.sign(r.yawRate)*.48;r.damage=min(100,r.damage+38);r.v=0;cruise=false;mute();buzz9(100);save()
 }
}

;
// life10.js
// Small groups of shared geometry keep the road scene within mobile draw budgets.
let decor10,rail10,boom10,goat10,crew10,falls10,guard10,tail10
const arms10=[],gates10=[],riders10=[]
function dress10(){
 if(decor10){
 decor10.removeFromParent()
 decor10.traverse(m=>{if(m.isMesh){m.geometry.dispose();if(m.material.map&&m.material!==mat){m.material.map.dispose();m.material.dispose()}}})
 }
 const q=car(),d=q.l/2,w=q.w/2,h=q.h,k=state.k
 decor10=new T.Group();fleet[k].add(decor10)
 const logo=Array.from(state.firm.trim()||'YT').slice(0,3).join('').toUpperCase()
 for(let a of [-1,1]){
 let x=a*(w+.026)
 for(let j=0;j<3;j++)box(0xc6d2d3,x,.53+j*.06,-d+1.15,.046,.024,.73)
 box(0x17262d,x,1.46,-d+1.54,.041,.048,.25)
 for(let j=0;j<3;j++)box(j===1?0xffc43e:0xd54b30,x,.48,d-.35-.24*j,.035,.08,.19)
 const bg=['#105752','#a63c21','#122c4a'][state.badge10]
 let tag=label(decor10,['▲ ','☀ ',''][state.badge10]+logo,.92,.33,x+a*.042,1.18,-d+.89,bg,'#ffe4a4',a*pi/2)
 tag.renderOrder=1
 if(state.kit10===2){box(0x374451,x*.78,h+.14,-d+1.2,.045,.11,1.95)}
 }
 for(let j=-2;j<=2;j++){
 box(0x26323b,0,.65+j*.07,-d-.165,w*.85,.036,.04)
 if(state.kit10===1)box(0xffb22a,j*w*.34,h+.057,-d+.35,.17,.112,.19)
 if(state.kit10===2)box(0x242b34,0,h+.1,-d+1.2+j*.42,w*1.65,.06,.07)
 }
 let mesh=batch(decor10);mesh.castShadow=true
}
function cabin10(){
 for(let s of [-1,1]){
 for(let j=0;j<6;j++)box(0x101a21,s*.394,-.264+j*.009,-.854,.134,.005,.016)
 let g=new T.Group();cab.add(g);arms10.push(g);g.position.set(s*.39,-.32,-1.16)
 box(0x202833,0,.163,0,.011,.34,.009);box(0x12171b,.028,.39,0,.022,.33,.014,0,0,-.14)
 batch(g)
 }
 box(0x283b40,.687,.385,-1.13,.024,.196,.02)
 part(rock,0xf5a845,.687,.26,-1.13,.062,.073,.044)
 for(let j=0;j<4;j++)box(j===0?0xf34c31:0x6fc2ac,-.35+j*.033,-.29,-.812,.02,.016,.024)
 batch(cab)
}
cabin10()
function place10(x,z,w,d){
 return !blockers.some(b=>abs(b.x-x)<b.w+w&&abs(b.z-z)<b.d+d)&&locate(x,z).d>Math.hypot(w,d)+9&&!lots.some(l=>dist8(x,z,l.x,l.z)<65)
}
function build10(){
 const flush=parent=>{let m=batch(parent||town8);if(m)m.castShadow=m.receiveShadow=true}
 // Suspension cables on the western and Lakeside bridges.
 for(let x of [-650,-315]){
 for(let a of [-1,1]){
 for(let z of [-279,-165])box(0xb14932,x+a*8.5,8,z,.8,16,.9)
 for(let j=0;j<57;j++){
 let u=j/57,v=(j+1)/57,y=11+18*(u-.5)**2,h=11+18*(v-.5)**2
 box(0x412e2d,x+a*8.5,(y+h)*.5,-278+j*2,.205,.22,2.16,-atan((h-y)*.5))
 if(!(j%3))box(0x516573,x+a*8.5,y/2,-279+j*2,.064,y,.064)
 }
 }
 flush()
 }
 falls10=new T.Group();town8.add(falls10)
 for(let j=-4;j<=4;j++){
 part(rock,0x606357,-749+j*5,6,-300,13,31+8*cos(j),23)
 box(0x90d2db,-749+j*1.32,8,-287,1.62,21,2.2,-.11)
 for(let n=0;n<6;n++)box(0xecffff,-749+j*1.32,3*n+sin(j),-284.1,.32,1.51,.47)
 }
 flush(falls10)
 for(let j=0;j<24;j++)part(rock,0xcaedf4,-750+sin(j*4)*9,-2,-283+5*cos(j),3,2.3,4)
 flush()
 let ads=['हिमाल चिया','यात्रा होटल','खाजा घर','हाम्रो पसल','ताजा फलफूल','सफा यात्रा']
 for(let e of roads){
 if(e.l>122&&!e.narrow)for(let [id,sign] of [[e.b,1],[e.a,-1]]){
 if(!lots.some(l=>l.id===id))continue
 let ds=sign===1?e.l-43:43,dx=e.dx*sign,dz=e.dz*sign,x=e.x+ds*e.dx-dz*9.4,z=e.z+ds*e.dz+dx*9.4,y=ground8(x,z)
 if(z<-155&&z>-285||locate(x,z).d<9.25)continue
 solid8(x,z,.12,.12)
 box(0x2c4542,x,y+1.6,z,.12,3.2,.12)
 label(town8,'BUS STOP',1.56,.65,x,y+3,z,'#124450','#fff',e.angle+(sign>0?pi:0))
 flush()
 }
 if(e.l<115||abs(e.dz)>.1)continue
 const x=e.x+e.dx*e.l*.55,z=e.z-19,y=ground8(x,z)
 if(!place10(x,z,6,5))continue
 box(0xf2d195,x,y+3,z,11,6.5,8)
 box(0x8a482e,x,y+6.25,z,11.8,.57,9)
 for(let a=-1;a<=1;a++){
 box(0x234552,x+a*3.45,y+4.8,z+4.1,2.13,1.51,.17)
 box(0x7a4131,x+a*3.45,y+1.36,z+4.1,2.77,2.8,.25)
 }
 for(let a=-5;a<=5;a++)box(a%2?0xb63124:0xffd795,x+a,y+2.85,z+4.72,1,.16,1.6,.17)
 label(town8,ads[e.i%6],8,1.04,x,y+3.54,z+4.18,e.i%2?'#106255':'#a52721','#fff1b7')
 solid8(x,z,11,8);flush()
 }
 goat10=new T.Group();town8.add(goat10)
 box(0xe8d6ae,0,.61,0,.46,.54,.97);box(0x784b37,0,.94,-.5,.41,.39,.4)
 for(let s of [-1,1]){box(0xe4c17f,s*.15,1.17,-.47,.07,.29,.08,-.39);for(let a of [-1,1])box(0x473c31,s*.15,.25,a*.31,.09,.5,.09)}
 flush(goat10)
 for(let i=0;i<18;i++)part(rock,i%2?0x805a40:0x86745a,sin(i*37)*6.3,0,-2+2*cos(i),1+i%3,1+i%4,3)
 flush(closure9)
 crew10=walkers[2].g.clone();closure9.add(crew10);crew10.position.set(-5,0,3.8)
 box(0xf88726,0,1,0,.49,.53,.32);part(cyl,0xffc21b,0,1.75,0,.53,.17,.46);flush(crew10)
 guard10=walkers[1].g.clone();town8.add(guard10)
 box(0x183852,0,1.69,0,.42,.12,.52);box(0xeedfb7,.09,1.13,.15,.17,.094,.035);flush(guard10)
 for(let a of [0,1]){let p=walkers[a].g.clone();town8.add(p);riders10.push(p)}
}
function stop10(a,e,dist,dt,i){
 a.park10=false
 if(i&&a.k!==2&&!e.narrow&&lotAt28.has(a.sign>0?e.b:e.a)&&dist<52&&dist>24){
 if(!a.served10){a.served10=true;a.wait=(a.k===1?6.3+min(3,(seats24[a.model24]||0)/12):4.8)+(i%3)*.65}
 a.park10=a.wait>.45
 }
}
function rules10(road,dt){
 const r=tr,z=-r.s
 if(road.e.mud){
 r.v*=1-dt*(.126+wet()*.14)
 if(abs(r.x)<63&&r.clock%24<10){r.trafficMsg=L('Livestock · slow down','चौपाया · बिस्तारै');if(abs(r.x)<6&&abs(z-539+2.4*(r.clock%24))<3)r.v=0}
 }
 if(r.skid10)r.trafficMsg=L('Skidding · ease steering','चिप्लिँदै · बिस्तारै मोड्नुहोस्')
 if(r.risk10>.34)r.trafficMsg=L('Rollover risk · slow down','पल्टिने जोखिम · गति घटाउनुहोस्')
}
function stride10(person,t){
 person.children.forEach((o,i)=>{if(o.isGroup)o.rotation.x=(i%2?1:-1)*sin(t)*(i>2?-.32:.48)})
}
function animate10(t,m){
 if(mode==='menu')return
 const r=tr
 for(let a of arms10)a.rotation.z=-1.43+(wipe===2||wipe===1&&wet()>.08?1.25*(1-cos(t*(wipe===2?.009:.005))):0)
 if(!isWorld())return
 const u=r.clock%24
 goat10.visible=u<10;goat10.position.set(0,.04*abs(sin(u*8)),539-u*2.4)
 falls10.position.y=-((t*.007)%3)
 crew10.rotation.y=.54*sin(t*.003);stride10(crew10,t*.005)
 guard10.visible=!!r.handling&&!freight9()
 if(guard10.visible){
 guard10.position.copy(m.position).add(new V(-car().w*.5-.94,0,-car().l*.34-.84).applyAxisAngle(new V(0,1,0),r.yaw))
 guard10.rotation.y=r.yaw+.46*sin(t*.004);passenger9.rotation.y=r.yaw+(r.contract?.index===r.contract?.order.length-1?-pi/2:pi/2)
 stride10(passenger9,t*.012)
 }
 riders10.forEach((o,j)=>{
 o.visible=guard10.visible
 if(!o.visible)return
 let f=clamp((r.handling-.38*j)/1.75,0,1)
 if(r.contract?.index===r.contract?.order.length-1)f=1-f
 o.position.copy(m.position).add(new V(-car().w*.5+.33-(4.1+j*.83)*f,.55*(1-f),-car().l*.34+f*(1.4+j)).applyAxisAngle(new V(0,1,0),r.yaw))
 o.rotation.y=r.yaw+(r.contract?.index===r.contract?.order.length-1?-pi/2:pi/2);stride10(o,t*.011+j)
 })
 if(r.over10){show('routeHint',true);$('routeHint').textContent=L('Rolled over · Pause → Recover or Tow','पल्टियो · पज गरी उद्धार गर्नुहोस्');show('action',false)}
}

;
// upgrade11.js
// All extra preferences have defaults before a 1.0 profile is merged.
function start11(){
 let r=tr
 r.heat11??=35;r.tired11??=0;r.checked11??=false;r.lock11??=false
 if(isWorld())show('exitCab',true);if(r.pump11>0&&!atPump())r.pump11=0
}
function simulate11(dt){
 const r=tr,v=abs(r.v),pedal=keys.brake?pedals9.brake:padBrake?padLevel9[1]:0
 r.heat11=clamp(r.heat11+dt*(pedal*v*(r.loaded?2.9:2.2)-(r.heat11-33)*(.017+v*.0011+wet()*.004)),28,690)
 if(v>1&&!lesson)r.tired11=min(100,r.tired11+dt/8)
 if(isWorld()&&r.loaded&&!freight9()&&v>3){
 r.comfort=max(0,r.comfort-dt*((v*abs(r.yawRate||0)>4?2:0)+(pedal>.83&&v>10?1.45:0)+(r.tired11>=90?.4:0)))
 }
 if(r.tired11>94&&v>13)r.v*=1-dt*.23
}
function status11(){
 if(walking){for(let id of ['action','service','utility','routeHint'])show(id,false);return}
 const r=tr,left=r.contract?.deadline11
 let t=left?Math.max(0,Math.ceil(left-r.clock)):0
 let line11=left?(t?L('Bonus ','बोनस ')+Math.floor(t/60)+':'+String(t%60).padStart(2,'0'):L('Bonus expired','बोनस सकियो')):''
 if(r.heat11>285)line11=L('Brakes ','ब्रेक ')+Math.round(r.heat11)+'°C'
 if(r.tired11>78)line11=L('Rest at station','बिसौनीमा आराम गर्नुहोस्')
 if(r.right11||r.rear11||r.door)line11=L('Close doors · Cab','ढोका बन्द गर्नुहोस्')
 if(r.lock11)line11+=' 4×4'
 if(r.fade17)line11='BRAKES OUT · engine brake + Park';else if(r.air<36&&heavy17())line11='LOW AIR · idle to refill'
 if(line11)$('condition').innerHTML+='<br>'+line11
 if(r.pump11>0){show('service',false);show('action',false)}
}
function pump11(){
 if(!atPump()||tr.handling||walking)return
 tr.pump11=3;cruise=false;tr.v=0;keys={};resume()
}
function run11(i){
 let c=plan10(i)
 c.deadline11=Math.round(70+c.distance/5+c.order.length*14)
 accept9(c.origin,c.goal,c)
}
function cab11(){
 let r=tr
 const toggle=(a,b,k)=>[L(a,b)+' · '+(r[k]?'✓':'–'),'flip11("'+k+'")']
 let rows=[['Road log','log17()'],['Wash at station','wash17()'],toggle('Driver door','चालकको ढोका','right11'),toggle('Rear door','पछाडिको ढोका','rear11'),
 toggle('Diff lock','डिफ लक','lock11'),[L('Inspect','जाँच'),'inspect11()']]
 if(isWorld()&&!freight9())rows.push([L("Passenger feedback","यात्रु प्रतिक्रिया"),"ratings15()"]);if(isWorld()&&!freight9())rows.push([L('Tickets','टिकट'),'ledger11()'])
 if(!lesson)rows.push([L('Driver life · food & rest','चालक जीवन · खाना र आराम'),'rest11()'])
 return rows
}
function rest11(){return driverLifeMenu46()}
function flip11(k){
 if(abs(tr.v)>.2||tr.handling||tr.pump11>0)return notice(L('Stop first','पहिले रोक्नुहोस्'))
 tr[k]=!tr[k];cruise=false;tr.v=0;save();cabPanel()
}
function inspect11(){
 show('cabTools',false);pause()
 const r=tr
 grid(L('Inspection','सवारी जाँच'),modelName(modelID())+
 line(L('Brake temperature','ब्रेक तापक्रम'),Math.round(r.heat11)+' °C')+
 line(L('Gear wear / dirt','गियर घिसावट / धुलो'),Math.round(r.gearWear13||0)+'% / '+Math.round(100*(r.mud13||0))+'%')+
 line(L('Air / tyres','हावा / टायर'),Math.round(r.air)+'% / '+Math.round(r.tyre)+'%')+
 line(L('Fuel / damage','इन्धन / क्षति'),Math.round(r.fuel)+'% / '+Math.round(r.damage)+'%')+
 line(L('Fatigue','थकान'),Math.round(r.tired11)+'%')+
 line(L('Doors','ढोका'),r.rear11||r.door||r.right11?L('Open','खुला'):L('Closed','बन्द'))+
 line(L('Comfort','आराम'),Math.round(r.comfort)+'%'),[[L('Confirm inspection','जाँच पूरा'),'tr.checked11=true;save();resume()']])
}
function ledger11(){
 show('cabTools',false);pause()
 let r=tr,groups={}
 for(let [a,b,f] of r.manifest){let row=groups[a+'-'+b]??=[a,b,0,0];row[2]++;row[3]+=f}
 let d=Object.values(groups).map(([a,b,n,sum])=>line(stopName(a)+' → '+stopName(b)+' × '+n,money(sum))).join('')
 grid(L('Ticket collection','टिकट सङ्कलन'),d+line(L('Collected','जम्मा'),money(r.tickets)),[[L('Resume','जारी राख्नुहोस्'),'resume()']])
}
const choices11={wheel11:[.78,1,1.17],alpha11:[.55,.75,1],view11:[.85,1,1.24],trim11:[0,1,2],art11:[0,1,2],roof11:[0,1,2],lift11:[0,1,2],pipe11:[0,1,2]}
function cycle11(k){
 let a=choices11[k];state[k]=a[(a.indexOf(state[k])+1)%a.length]
 apply11();save()
 if(mode==='menu'){trim11();studio11()}else settings11()
}
function apply11(){
 document.documentElement.style.setProperty('--keys11',state.alpha11)
 $('dial').style.scale=String(state.wheel11*(state.layout.dial?.[2]||1))
}
function settings11(){
 let rows=[['wheel11','Wheel size','स्टेयरिङ आकार'],['alpha11','Button opacity','बटन स्पष्टता'],['view11','Chase distance','क्यामेरा दूरी']].map(([k,a,b])=>[L(a,b)+' · '+Math.round(state[k]*100)+'%',"adjust11('"+k+"')"])
 grid(L('Controls & compatibility','नियन्त्रण र अनुकूलता'),L('Pause → Move controls to reposition pedals. Compatibility changes restart the game.','पेडल सार्न पज मेनु प्रयोग गर्नुहोस्। अनुकूलता बदल्दा खेल पुनः खुल्छ।'),[...rows,
 [L('Compatibility','अनुकूलता')+' · '+(window.safe11?L('On','चालु'):L('Off','बन्द')),'safeMode11()'],[L('Back','फर्कनुहोस्'),'options()']])
}
function adjust11(k){
 let a=choices11[k];state[k]=a[(a.indexOf(state[k])+1)%a.length];apply11();save();settings11()
}
function safeMode11(){
 if(lesson)return notice(L('Finish practice first','पहिले अभ्यास सक्नुहोस्'))
 save();localStorage.yatraSafe11=window.safe11?'0':'1';location.reload()
}
function studio11(){
 const rows=[['trim11','Cab trim','भित्री सजावट',['Standard','Amber','Teal'],['सामान्य','सुनौलो','हरियो']],['art11','Artwork','चित्रकला',['Plain','Himal','Sunrise'],['सादा','हिमाल','सूर्योदय']],['roof11','Luggage','सामान',['None','Cases','Tarpaulin'],['छैन','झोला','त्रिपाल']],['lift11','Ride height','उचाइ',['Low','Standard','Raised'],['होचो','सामान्य','अग्लो']],['pipe11','Exhaust','साइलेन्सर',['Standard','Quiet','Sport'],['सामान्य','शान्त','स्पोर्ट']]]
 grid(L('Vehicle studio','सवारी सजावट'),modelName(modelID()),rows.map(([k,a,b,en,np])=>[L(a,b)+' · '+L(en,np)[state[k]],"cycle11('"+k+"')"]).concat([['Custom paint','paint17()'],[L('Destination board','गन्तव्य पाटी'),'sign11()'],[L('Logo, paint & horn','लोगो, रङ र हर्न'),'marks10()'],[L('Back','फर्कनुहोस्'),'hub10()']]))
}
function sign11(){
 grid(L('Destination board','गन्तव्य पाटी'),'<input maxlength="22" id="sign11" placeholder="यात्रा">',[[L('Save','सुरक्षित'),'state.wraps[modelID()].sign11=$("sign11").value.trim();trim11();save();studio11()'.replaceAll('"',"'")],[L('Cancel','रद्द'),'studio11()']])
 $('sign11').value=state.wraps[modelID()].sign11||''
}
let rankRoad11=new Map()
function priorities11(){
 rankRoad11.clear()
 for(let [i,a] of shuttles.entries()){
 if(!a.active)continue
 const e=a.e,dist=e.l*(a.sign>0?1-a.u:a.u),id=a.path?a.junction11:a.sign>0?e.b:e.a
 if(!a.path&&(dist>41||a.wait>0||red9(id,e)&&dist>14))continue
 let priority=a.path?-100:dist<14?-65:i===0?-40:dist
 if(!rankRoad11.has(id)||priority<rankRoad11.get(id).p)rankRoad11.set(id,{a,p:priority})
 }
}
function limit11(a,i,id,d,v){
 const first=rankRoad11.get(id)?.a
 a.block11=first&&first!==a&&d<39
 if(a.block11)v=min(v,max(0,(d-17)*.82))
 let em=shuttles[0]
 const behind=(a.u-em.u)*a.sign*a.e.l
 a.yield11=!!(i&&em.active&&a.e===em.e&&em.sign===a.sign&&behind>-12&&behind<65&&!a.e.narrow)
 if(a.yield11)v=min(v,4)
 if(i&&dist8(a.x,a.z,tr.x,-tr.s)<16&&a.speed<1&&abs(tr.v)<1&&tr.clock>(tr.horn11||7)){
 tone(315+i*4,.22,.045);tr.horn11=tr.clock+9
 }
 return v*(phaseSchedule39(scheduleHour39(tr)).name==='Night'?.78:1)
}
function police11(road){
 if(road.e.i!==12||abs(road.s-145)>35||road.d>9||tr.post11)return ''
 if(abs(tr.v)<.24){tr.post11=true;return L('Cleared','जाँच पूरा')}
 if(abs(road.s-145)<6&&tr.contract&&!tr.fee11){tr.fines+=120;tr.fee11=tr.post11=true;notice(L('Missed checkpoint · 120','जाँच छुट्यो · १२०'))}
 return L('Police check · stop','प्रहरी जाँच · रोक्नुहोस्')
}
// Translate remaining fixed interface strings only. Player inputs remain unchanged.
const np11={
 'Save manager':'सेभ व्यवस्थापन','Restore this profile?':'यो प्रोफाइल पुनर्स्थापना गर्ने?','Local to this installation and profile. Uninstalling deletes all copies.':'यो प्रोफाइल र उपकरणमा मात्र सुरक्षित रहन्छ। एप हटाउँदा सबै प्रतिलिपि मेटिन्छन्।','No checkpoint yet':'सुरक्षित प्रतिलिपि छैन','Create checkpoint':'प्रतिलिपि बनाउनुहोस्','Replace checkpoint':'प्रतिलिपि फेर्नुहोस्','Restore checkpoint':'प्रतिलिपि पुनर्स्थापना','Changes since this checkpoint will be replaced.':'प्रतिलिपि बनाएपछिका परिवर्तनहरू हट्नेछन्।','Restore and reload':'पुनर्स्थापना गरी खोल्नुहोस्','Cancel':'रद्द','Checkpoint saved.':'प्रतिलिपि सुरक्षित भयो।','Insufficient storage.':'ठाउँ पुगेन।','Checkpoint':'प्रतिलिपि',' shifts':' यात्रा','Back':'फर्कनुहोस्','Resume active job':'यात्रा जारी राख्नुहोस्','Company & hiring':'कम्पनी र नियुक्ति','Fleet dispatch':'सवारी व्यवस्थापन','Service history':'मर्मत विवरण','Driver awards':'चालक पुरस्कार','Fleet identity':'कम्पनीको पहिचान','Logo uses your company initials. Select a mark, then inspect the cab in Showroom.':'कम्पनीको सुरुका अक्षरबाट लोगो बन्छ। चिह्न छानी शोरुममा हेर्नुहोस्।','Staff earn per completed shift when available. Select a vehicle to assign rest or change your active vehicle.':'उपलब्ध चालकले हरेक यात्रापछि कमाउँछन्। आराम दिन वा सवारी फेर्न छान्नुहोस्।','No services yet. Stop at a station to repair or refuel.':'मर्मत विवरण छैन। मर्मत वा इन्धनका लागि सेवा केन्द्रमा रोक्नुहोस्।','First shift':'पहिलो यात्रा','Clean run':'त्रुटिरहित यात्रा','Fleet owner':'सवारी धनी','Highland driver':'पहाडी चालक','All seven tours':'सातै यात्रा','Clean jobs':'त्रुटिरहित काम','Daily · clean terminal job':'दैनिक त्रुटिरहित काम','No fines or fees and under 1% damage.':'शुल्क वा जरिवाना नलागेको र १% भन्दा कम क्षति।','Scenic pay bonus':'विशेष यात्रा बोनस','Learner':'सिकारु','Commercial':'व्यावसायिक','Mountain':'पहाडी',' licence':' अनुमतिपत्र',' clean':' त्रुटिरहित','Select & manage':'छान्नुहोस् र प्रबन्ध गर्नुहोस्','Dispatch driver':'चालक खटाउनुहोस्','Rest driver':'चालकलाई आराम','Resting':'आराम','Working':'कार्यरत','Unstaffed':'चालक छैन',' jobs':' यात्रा',' due':' बाँकी',' repair':' मर्मत',' refill':' इन्धन','Dealership':'शोरुम','Paint, plates & decals':'रङ, नम्बर र स्टिकर','Mark ·':'चिह्न ·','Roof ·':'छत ·','Horn ·':'हर्न ·','Standard':'सामान्य','Marker lights':'सानो बत्ती','Cargo rack':'सामान र्‍याक','Monogram':'अक्षर','Sun':'सूर्य','Other routes':'अन्य मार्ग','Fictional routes · serve every marked bay':'काल्पनिक मार्ग · हरेक चिह्नमा सेवा दिनुहोस्','gross pay':'कुल आम्दानी',
 'Kathmandu Ring Road':'काठमाडौं चक्रपथ','Thankot – Naubise':'थानकोट – नौबिसे','Prithvi Highway':'पृथ्वी राजमार्ग','Mugling – Narayanghat':'मुग्लिन – नारायणगढ','Pokhara Lakeside':'पोखरा लेकसाइड','North ridge diversion':'उत्तरी वैकल्पिक बाटो','Farm road':'खेत मार्ग','Urban loop':'सहरी चक्र','Narrow switchbacks':'साँघुरा घुम्ती','Village and river':'गाउँ र नदी','Rail crossing via freight yard':'माल गोदाम हुँदै रेल क्रसिङ','Suspension bridge':'झोलुङ्गे पुल','Landslide on direct road':'सिधा सडकमा पहिरो','Mud and livestock':'हिलो र चौपाया','Unreadable save. Loaded the latest valid data available.':'सेभ खुल्न सकेन। उपलब्ध पछिल्लो प्रतिलिपि खोलियो।'
}
const keys11=Object.keys(np11).sort((a,b)=>b.length-a.length)
function local11(){
 if(!state.ne)return
 const walk=document.createTreeWalker($('panel'),NodeFilter.SHOW_TEXT)
 while(walk.nextNode()){
 const n=walk.currentNode
 if(!/[A-Za-z]/.test(n.data))continue
 let t=n.data
 for(let k of keys11)if(t.includes(k))t=t.replaceAll(k,np11[k])
 if(n.data!==t)n.data=t
 }
}
function cache11(){
 if(!running9)return
 const active=modelID()
 let order=cache11.order??=[]
 order=order.filter(i=>i!==active);order.push(active)
 while(order.length>(window.safe11||state.eco?1:2)){
 const i=order.shift(),entry=custom9[i]
 if(!entry)continue
 for(let g of [entry.g,entry.dash]){
 g.removeFromParent()
 g.traverse(o=>{
 if(!o.isMesh)return
 o.geometry.dispose()
 if(o.material!==mat&&!o.material.userData.shared12){if(o.material.map&&o.material.map!==softShadow)o.material.map.dispose();o.material.dispose()}
 })
 }
 custom9[i]=null
 }
 cache11.order=order
}

;
// scene11.js
// Player-only details share one opaque batch, with separate glass and moving pieces.
const lever11=new T.Group(),band11=new T.Group()
cab.add(lever11,band11);lever11.position.set(.28,-.37,-.64)
box(0x232f36,0,.069,0,.02,.138,.02);box(0xd75126,0,.134,0,.077,.039,.036);batch(lever11)
for(let i=0;i<3;i++){
 const col=[0x33494b,0xf7ac39,0x08b49c][i]
 box(col,0,-.31,-.706,1.47,.009,.013)
 for(let a of [-1,1])box(col,a*.853,.13,-.96,.018,.55,.022,-a*.16)
 batch(band11)
}
for(let a of [-1,1]){
 box(0x96a2a4,a*.098,0,.01,.083,.027,.006)
 for(let j=-1;j<=1;j++)box(0x132632,a*(.091+j*.014),0,.016,.011,.015,.007)
}
for(let j=0;j<34;j++)box(0x74817c,.165*sin(j*.185),.165*cos(j*.185),.016,.005,.002,.003,-j*.185)
batch(wheel)
let details11,riders11,driver11,pane11,right11,back11,box11,smoke11,truck11,policeGuy11,flow11,trail11=[]
function trim11(){
 apply11()
 if(details11){
 details11.removeFromParent()
 details11.traverse(o=>{if(!o.isMesh)return;o.geometry.dispose();if(o.userData.base12?.isMeshPhongMaterial)o.userData.base12.dispose();if(o.material!==mat&&!o.material.userData.shared12){o.material.map?.dispose();o.material.dispose()}})
 }
 const g=details11=new T.Group(),q=car(),w=q.w*.5,h=q.h,d=q.l*.5,id=modelID(),b=freight9()?([6,10].includes(id)?2.89:2.45):q.l
 fleet[state.k].add(g)
 for(let [i,c] of band11.children.entries())c.visible=i===state.trim11
 const lean=id<3?[.64,.33,.19][id]:0,skin=0xbc805b
 box(0x263139,0,h*.509,-d+b/2,q.w-.19,.061,b-.24)
 box(0x24313a,0,h*.562,-d+.42+lean*.4,q.w-.26,h*.095,.54)
 if(freight9())box(0x293842,0,h*.69,-d+b-.09,q.w-.11,h*.39,.1)
 for(let a of [-1,1]){
 box(0x1d3037,a*w,h*.875,-d+b*.5,.068,.063,b-.23)
 for(let j=0;j<4;j++)box(j%2?0xfce398:0xf4921d,a*w*.82,h*.904,-d+.25+j*(b-.49)/3,.11,.053,.11)
 }
 batch(g)
 box(0x17415b,0,h*.691,-d+lean*.5-.047,q.w-.21,Math.hypot(.39*h,lean),.022,0,0,atan(lean/(.39*h)))
 pane11=batch(g)
 const glass=new T.MeshPhongMaterial({color:0x487688,transparent:true,opacity:.32,depthWrite:false,side:T.DoubleSide,shininess:42})
 pane11.material=glass
 for(let a of [-1,1])box(0x325164,a*w,h*.69,-d+b/2+lean*.5,.018,h*.37,b-lean-.21)
 batch(g).material=glass
 const person=(x,z,i)=>{
 const y=h*.53,up=h*.207
 box(0x283640,x,y+.165,z+.21,.47,.57,.16)
 box([0x20568b,0xc25536,0xd8a048,0x23847e,0x713945][i%5],x,y+up*.46,z,.42,up*.84,.245)
 part(rock,skin,x,y+up,z-.02,.3,.35,.3)
 part(rock,0x231e21,x,y+up+.12,z,.31,.189,.309)
 for(let a of [-1,1]){
 box(skin,x+.21*a,y+up*.5,z-.18,.095,.104,.34)
 if(i){
 const fabric=[0x182e44,0x272730,0x493832][i%3]
 box(fabric,x+.107*a,y+.02,z-.13,.165,.18,.39)
 box(fabric,x+.107*a,y-.142,z-.27,.137,.33,.16)
 box(0x231f1e,x+.107*a,y-.326,z-.32,.143,.108,.236)
 if(i%3===2)part(rock,0x291f1c,x+.086*a,y+up,z+.074,.155,.37,.19)
 }
 box(0x21222a,x+.062*a,y+up+.012,z-.159,.032,.024,.024)
 }
 }
 person(w*.51,-d+1.01+lean*.31,0);driver11=batch(g)
 if(!freight9()){
 riders11=riders24(g,person,w,d,id)
 }else riders11=null
 right11=new T.Group();g.add(right11);right11.position.set(w+.09,h*.5,-d+.36)
 box(q.c,0,-.29,.54,.075,.63,1.09)
 box(0x17242c,0,.21,1.04,.059,.43,.058)
 box(0xbcc8c4,.053,-.16,.83,.033,.047,.22)
 batch(right11)
 back11=new T.Group();g.add(back11)
 back11.position.set(-w+.06,1,d+.135)
 box(0x183440,w-.06,0,0,q.w-.14,.3,.075)
 for(let a of [-1,1])box(0xf6aa2b,w-.06+a*.71,0,.04,.32,.066,.031)
 batch(back11)
 const name=state.wraps[id].sign11
 if(name){
 label(g,name,q.w*.83,.32,0,h*.908,-d+lean-.21,'#092937','#ffdd79',pi)
 label(g,name,q.w*.85,.31,0,h*.733,d+.26,'#092937','#ffdd79')
 }
 if(state.art11){
 let tag=label(g,state.art11===1?'हिमाल  •  यात्रा':'शुभ यात्रा',q.w*.76,.42,0,freight9()?1.83:1.42,d+.21,state.art11===1?'#077476':'#962b23','#fff4b2')
 for(let a of [-1,1])for(let i=0;i<5;i++)box(i%2?0xffad2b:0x119da4,a*(w-.14),1.35+i*.12,d+.19,.14,.12,.046,a*.55)
 }
 if(state.roof11){
 for(let j=0;j<3;j++)box(0x343c44,0,h+.099,-d+.55+j*.64,q.w*.87,.16,.086)
 if(state.roof11===2)box(0x254d5f,0,h+.42,-d+1.2,q.w*.78,.5,1.52)
 else for(let a of [-1,1])for(let j=0;j<2;j++)box(j?0x93513d:0x375567,.413*a,h+.36,-d+.92+j*.69,.8,.42,.63)
 for(let a of [-1,1])box(0xd19342,a*.46,h+.683,-d+1.21,.066,.034,1.54)
 }
 for(let a of [-1,1])box(0x90989d,a*.84,.58,d+.19,.21,.08,.057)
 batch(g)
 smoke11=new T.Group();g.add(smoke11)
 for(let j=0;j<6;j++)part(rock,0x66666a,.26*sin(j*12),.14*j,.23*j,.28+j*.13,.26+j*.1,.29+j*.115)
 batch(smoke11).material=new T.MeshBasicMaterial({transparent:true,opacity:.175,color:0x687578,depthWrite:false})
 box11=new T.Group();g.add(box11)
 box(0xba8050,0,.45,0,1.22,.94,1.05)
 for(let a of [-1,1])box(0x422a23,.41*a,.45,0,.062,.99,1.1)
 batch(box11);box11.visible=smoke11.visible=false;surfaces12();rebuild16()
}
function frame11(t,m){
 const r=mode==='menu'?null:tr
 const lift=(state.lift11-1)*.083
 m.position.y+=lift
 if(running9)for(let o of running9.wheels)o.position.y-=lift
 else for(let a of m.userData.axles)a.pivot.position.y-=lift
 driver11.visible=!!r&&!walking
 if(riders11){renderSeated39(r,riders11,t);if(typeof boardingSeats48==='function')boardingSeats48(r,riders11)}
 right11.rotation.y+=((r?.right11?1.22:0)-right11.rotation.y)*.14
 right11.visible=right11.rotation.y>.025
 back11.rotation.x+=((r?.rear11||r?.handling&&freight9()?-1.42:0)-back11.rotation.x)*.17
 lever11.rotation.x=r?.hand ? .18 : -1.12
 smoke11.visible=!!r?.engine&&![8,13,23].includes(modelID())&&cam!==1&&!state.eco&&(keys.gas||cruise||padGas)
 if(smoke11.visible)smoke11.position.set(.78,.46+.14*sin(t*.007),car().l*.5+.23+(t%520)*.002)
 box11.visible=!!r&&freight9()&&!!(r.handling||boarding)
 if(box11.visible){
 let p=clamp(1-(r.handling||boarding)/2.6,0,1)
 if(r.loaded)p=1-p
 box11.position.set(-3.35*(1-p),1.12*p+.5*sin(pi*p),car().l*.5+1.6-2.1*p)
 }
 if(!isWorld())return
 if(r.pump11>0&&terminal9()<0)r.pump11=0
 if(truck11){
 truck11.visible=r.closed>=0
 truck11.position.x=200+clamp(28-r.clock,0,28)*4
 truck11.rotation.y=pi/2
 }
 for(let a of trail11)a.position.x=sin(t*.00065+a.userData.phase)*32
 if(policeGuy11)policeGuy11.rotation.y=.8*sin(t*.002)
}
function district11(){
 const flush=()=>{const m=batch(town8);if(m)m.receiveShadow=m.castShadow=true}
 // Retail and bus shelters around the south side of Kathmandu.
 for(let j=0;j<5;j++){
 let x=-76-j*23,z=341
 if(!place10(x,z,10,7))continue
 let h=7+j%3*3;shopWalls18(x,0,z,18,13,h,j);shop13(x,0,z,j)
 box([0xb65e38,0xd0b479,0x468582][j%3],x,h*.5,z,18,h,13)
 for(let k=0;k<h-1;k+=3)for(let a=-2;a<=2;a++)box(0x1a3641,x+3.32*a,k+1.38,z-6.53,2.34,1.93,.13)
 box(0x314346,x,h,z,19,.36,14);solid8(x,z,18,13)
 label(town8,['नेपाली खाना','काठमाडौं होटल','लस्सी पसल','यात्रा खाजा','पहाडी चिया'][j],13,1.41,x,3.45,z-6.79,'#912d24','#fff1a6',pi)
 }
 flush()
 for(let i of [0,1,2,8,20]){
 let l=lots[i],x=l.x,z=[21,-21,25,-25].map(k=>l.z+k).find(v=>locate(x,v).d>15&&!blockers.some(b=>abs(b.x-x)<b.w+6&&abs(b.z-v)<b.d+2));if(z===undefined)continue;let y=ground8(x,z)
 for(let a of [-1,1])solid8(x+a*5,z,.19,.19)
 for(let a of [-1,1])box(0x28414e,x+a*5,y+1.78,z,.19,3.56,.19)
 box(0x296558,x,y+3.57,z,11,.21,3)
 box(0xf2a130,x,y+.46,z,8,.115,.61)
 label(town8,'बस बिसौनी  •  '+l.np,8,1.21,x,y+2.71,z-.16,'#10545d','#ffefae',pi)
 for(let j=0;j<4;j++)box(0xf7dfb4,x+5*j-7.5,y+.143,z-6,.106,.034,7)
 flush()
 }
 // A low mountain tunnel on the north ridge road.
 for(let x=79;x<=241;x+=6){
 let y=ground8(x,-630)
 for(let a of [-1,1]){
 box(0x464342,x,y+3.38,-630+a*8.6,6.1,7,.72)
 part(rock,x%3?0x716357:0x53554e,x,y+5,-630+a*16,14,21,15)
 }
 box(0x3a3838,x,y+7,-630,6.2,.58,18)
 part(rock,0x606256,x,y+12,-630,15,9.6,25)
 if(x%18===7)box(0xffe3a2,x,y+6.64,-630,2,.17,1.25)
 }
 flush()
 for(let [x,z] of [[-242,183],[249,115]]){
 if(!place10(x,z,12,13))continue
 for(let j=0;j<3;j++){
 box(0xa44927,x,1.5+3*j,z,10-2*j,3,10-2*j)
 part(cone,0x463837,x,3.45+3*j,z,20-3*j,3.1,20-3*j)
 for(let n of [-1,1])box(0xffd566,x+n*(4-j),1.5+3*j,z+5-j,.31,3,.35)
 }
 part(cone,0xffc447,x,11.5,z,1.5,3,1.5);solid8(x,z,10,10);flush()
 }
 for(let j=0;j<8;j++){
 let x=205,z=-440+j*15
 box(j%2?0x9eb143:0x749331,x,5-j*.72,z,139,11-j*1.46,16)
 for(let a=0;a<12;a++)tree(x-66+a*12,ground8(x,z)-.6,-130+j*11,1+rand())
 }
 flush()
 for(let k=0;k<4;k++){
 const g=new T.Group();town8.add(g);g.userData.phase=k*1.6;trail11.push(g)
 for(let j=0;j<34;j++){
 let x=rand()*1380-690,z=-271+rand()*105
 if(locate(x,z).d>32)box(0x91cfcb,x,-2.01,z,4+rand()*6,.026,.27)
 }
 batch(g)
 }
 let x=-170,z=11
 box(0x174660,x,1.52,z,4,3.2,3)
 label(town8,'प्रहरी  •  STOP',5,1.15,x,3.6,z-1.8,'#162f58','#ffe8ab',pi)
 solid8(x,z,4,3)
 policeGuy11=walkers[1].g.clone();town8.add(policeGuy11);policeGuy11.position.set(x,0,8.2)
 for(let a of [-1,1])for(let j=0;j<6;j++)box(0xefe4c2,x+19*a,.096,(j-2.5)*2.2,.55,.04,1.26)
 flush()
 truck11=vehicle(2,false);town8.add(truck11);truck11.position.set(200,0,419);truck11.rotation.y=pi/2
 label(truck11,'RECOVERY',2.2,.55,0,2.19,4.3,'#f2aa21','#182333')
 box(0xffaa29,0,3.57,-2.8,1.34,.23,.48);batch(truck11)
}

;
// graphics12.js
// Yatra 1.2.1. PBR on the selected vehicle only. The map retains its batched shader.
const custom12={tier:-1,probe:null,car:null},mist12={value:0},clock12={value:0},budget12={value:0}
function panorama12(){
 const c=document.createElement('canvas');c.width=512;c.height=256
 const b=c.getContext('2d'),sky=b.createLinearGradient(0,0,0,256)
 for(let [t,v] of [[0,'#407bb1'],[.36,'#b7d9f1'],[.49,'#fff0c6'],[.52,'#4a5357'],[1,'#171c23']])sky.addColorStop(t,v)
 b.fillStyle=sky;b.fillRect(0,0,512,256)
 for(let j=0;j<64;j++){
 const h=8+15*(.5+.5*sin(j*.6))+9*sin(12*j)
 b.fillStyle=['#2f414a','#3c555c','#566973'][j%3];b.fillRect(j*8,130-h,8,h+7)
 if(j%4!==0){b.fillStyle='#ffefd2';b.fillRect(j*8,135-h,6,2)}
 }
 for(let j=0;j<8;j++){b.fillStyle='#fffffa';b.fillRect(4+j*64,44,44,7)}
 const env=new T.CanvasTexture(c)
 env.mapping=T.EquirectangularReflectionMapping;env.colorSpace=T.SRGBColorSpace
 return env
}
function material12(metal,rough,extra={}){
 const p=new T.MeshStandardMaterial({vertexColors:true,metalness:metal,roughness:rough,envMap:custom12.probe??=maps21.reflect,envMapIntensity:1.18,side:T.DoubleSide,...extra})
 p.userData.shared12=true;return p
}
function surfaces12(){
 let high=state.quality>0&&!state.eco&&!window.safe11
 if(high&&!custom12.car){
 custom12.car=typeof paint52==='function'?paint52():finish33(material12(.33,.183),false)
 custom12.cloth=finish33(material12(.035,.71),true)
 custom12.trim=material12(.73,.18)
 custom12.dash=material12(.12,.65)
 custom12.glass=material12(.55,.135,{vertexColors:false,color:0x63899c,opacity:.42,transparent:true,depthWrite:false,side:T.FrontSide})
 }
 function convert(o){
 if(o.userData.detail52)o.visible=high
 if(!o.isMesh)return
 if(o.userData.lightLens52&&typeof lens52==='function'){o.material=high?lens52():lamps21;return}
 if(o.material===mat)o.userData.base12=mat
 if(o.material.isMeshPhongMaterial&&(o.material.transparent||o.userData.paint12))o.userData.base12=o.material
 const base=o.userData.base12
 if(!base)return
 o.material=!high?base:o.userData.canvas33?custom12.cloth:o.userData.paint12?custom12.car:base!==mat?custom12.glass:o.userData.chrome12?custom12.trim:custom12.dash
 }
 let model=fleet[state.k]
 model.userData.sheet.userData.paint12=true
 if(running9)running9.mesh.userData.paint12=true
 model.traverse(convert);cab.traverse(convert)
 custom12.tier=state.quality;custom12.eco=state.eco
}
const torus12=new T.TorusGeometry(1,.072,6,36),ball12=new T.SphereGeometry(.5,12,8)
function bead12(c,x,y,z,sx,sy,sz,rz=0,ry=0,rx=0){part(ball12,c,x,y,z,sx,sy,sz,rz,ry,rx)}
function rim12(p,a,r){
 if(p.userData.rim12)return
 p.userData.rim12=true
 for(let row of [-1,1])for(let i=0;i<32;i++){
 let theta=(i+.35*row)*pi/16
 box(i%3?0x191c21:0x292c30,.073*row,r*cos(theta),r*sin(theta),.134,.021,r*.125,0,row*.29,theta)
 }
 for(let i=0;i<32;i++){
 let t=i*pi/16
 box(0x23262a,a*.103,r*.985*cos(t),r*.985*sin(t),.146,.019,r*.11,0,.09*a,t)
 }
 batch(p)
 part(torus12,0x9da9ab,a*.213,0,0,r*.638,r*.638,r*.638,0,pi/2)
 for(let i=0;i<8;i++){
 let t=i*pi*.25
 part(cyl,0xe8e9da,.249*a,r*.292*cos(t),r*.292*sin(t),r*.067,.038,r*.067,0,pi/2)
 }
 batch(p).userData.chrome12=true
}
function coach12(){
 const q=car(),d=q.l/2,w=q.w/2,h=q.h,id=modelID(),freight=freight9(),small=[0,6,10].includes(id)
 const g=details11,reach=id<3?[.64,.33,.19][id]:.045
 const base=id<3?.185:.109
 box(0xbcc8c4,w+.065,h*.5-.13,-d+1.19,.074,.05,.225)
 for(let side of [-1,1]){
 // Corner stacks, rub strips and calibrated lamp housings.
 let x=side*(w-.23)
 box(0x101d26,x,.866,-d-base,.396,.227,.05)
 for(let j=0;j<2;j++){
 let xx=x+side*(j-.5)*.173
 part(cyl,0xabb5bd,xx,.885,-d-base-.036,.158,.038,.158,0,0,pi/2)
 part(cyl,0x384b5e,xx,.885,-d-base-.058,.126,.019,.126,0,0,pi/2)
 bead12(0xc8e8fc,xx,.883,-d-base-.077,.108,.107,.042)
 }
 box(0xffaa22,x,.773,-d-base-.047,.36,.031,.033)
 box(0x202a30,side*(w+.015),.452,-d+1.48,.093,.086,1.03)
 for(let j=0;j<5;j++)box(0x909797,side*(w+.047),.49,-d+1.1+j*.174,.078,.018,.074)
 if(!freight){
 for(let z=-d+1.55;z<d-1.1;z+=1.26){
 box(0x1a2831,side*(w+.038),h*.682,z,.048,h*.37,.054)
 box(0x142b35,side*(w+.038),h*.326,z,.012,h*.172,.016)
 box(0xcbd1d1,side*(w+.05),h*.375,z+.22,.027,.032,.147)
 }
 }
 for(let z of [-d+.22,d-.22])box(0xff981b,side*(w+.06),.88,z,.025,.084,.148)
 box(0x101b22,side*(w+.157),h*.68,-d+.34,.147,h*.189,.195)
 box(0x83a3af,side*(w+.157),h*.68,-d+.449,.124,h*.155,.024)
 box(0x132029,side*(w+.08),h*.773,-d+.34,.258,.033,.05)
 box(0x172931,side*(w-.137),h*.695,-d+reach*.49-.057,.064,Math.hypot(h*.399,reach),.073,0,0,atan(reach/(h*.39)))
 }
 box(0x172028,0,.97,-d-base-.02,q.w*.50,.41,.054)
 for(let j=0;j<6;j++)box(0x546570,0,.81+j*.061,-d-base-.059,q.w*.499,.019,.048)
 box(0x22313a,0,.473,-d-base-.01,q.w*.916,.091,.097)
 box(0xe5dacf,0,.543,-d-base-.062,q.w*.81,.027,.033)
 for(let j=-1;j<=1;j++)box(0xf0a532,j*.073,.997,-d-base-.097,.05,.161,.015,-.38)
 box(0x1c2a36,0,h*.88,-d+reach-.125,q.w*.933,.049,.215)
 if(freight){
 for(let a of [-1,1])for(let j=0;j<2;j++)box(0xadbac0,a*(w-.069),.57+j*.194,.2,.104,.087,max(.75,q.l*.26))
 }else{
 for(let j=0;j<7;j++)box(0x1e3038,0,1.03+.052*j,d+.143,q.w*.49,.027,.041)
 }
 const chrome=batch(g);chrome.userData.chrome12=true;chrome.castShadow=true;chrome.receiveShadow=true
 // Wheel arch profile follows each model's axle layout.
 const wheelSet=running9?running9.wheels.filter(o=>o.parent===running9.g).map(o=>({hub:o,z:o.position.z,a:Math.sign(o.position.x),R:running9.r})):fleet[state.k].userData.axles
 for(let {hub,a,R} of wheelSet)rim12(hub,a,R)
 for(let {hub,z,a,R} of wheelSet){
 for(let k=0;k<18;k++){
 let u=(k+.5)*pi/18
 box(0x1a232a,a*(w+.037),R+R*1.115*sin(u),z+R*1.115*cos(u),.105,.085,R*.213,0,0,pi/2-u)
 }
 }
 const arch=batch(g);arch.castShadow=true
 if(id===5)for(let o of running9.wheels.filter(o=>o.parent===running9.pivot))rim12(o,Math.sign(o.position.x),running9.r)
 surfaces12()
}
// Dials with illuminated scales, paired readouts and a central digital speed display.
function instruments12(){
 const v=Math.round(abs(tr.v)*3.6),gear=driveGear(),rpm=rpm10(),key=[v,gear,Math.round(rpm/40),Math.floor(tr.fuel),Math.round(tr.temp),Math.round(tr.air),Math.round(tr.heat11),tr.fade17,tr.hand,tr.engine,modelID(),state.ne,tr.mass13,tr.loaded,tr.contract?.gross,tr.failed,tr.hazard42,signal,beams,tr.flat,tr.abs33,retarder].join('|')
 if(dashKey===key)return
 dashKey=key
 const c=screenTex.image.getContext('2d'),layout23=designs23[modelID()][7],accent='#'+designs23[modelID()][5]
 c.fillStyle='#08090b';c.fillRect(0,0,800,272)
 c.textAlign='center';c.textBaseline='middle'
 function txt(s,x,y,size,col='#e6f4fb'){c.fillStyle=col;c.font='bold '+size+'px Arial';c.fillText(s,x,y)}
 function arc(x,r,from,to,col,width){
 c.strokeStyle=col;c.lineWidth=width;c.beginPath();c.arc(x,137,r,from,to);c.stroke()
 }
 for(let j=0;j<2;j++){
 let x=j?660:140,start=layout23===2?.88*pi:.74*pi,sweep=layout23===2?1.24*pi:1.52*pi
 if(layout23===3){
  const val=j?tr.fuel:clamp(100*rpm/(typeof revLimit48==="function"?revLimit48():3000),0,100)
  for(let b=0;b<14;b++){
   c.fillStyle=b<val*.14?accent:'#1d3948'
   c.fillRect(x-83,208-b*12,100+b*5,8)
  }
  txt(j?'ENERGY':'POWER',x,238,22,accent);txt(Math.round(val)+'%',x,25,24);continue
 }
 if(layout23===1){arc(x,113,0,pi*2,'#1e3240',14);arc(x,118,0,pi*2,'#cccccc',3)}
 if(layout23===2){arc(x,116,0,pi*2,'#4c453c',14);arc(x,103,0,pi*2,'#302a24',12)}
 arc(x,116,0,2*pi,'#43606d',6);arc(x,105,start,start+sweep,'#203b4e',9)
 arc(x,105,start,start+sweep*min(1,j?v/120:rpm/(typeof revLimit48==="function"?revLimit48():3000)),accent,9)
 arc(x,97,start+sweep*.852,start+sweep,'#ec6052',4)
 for(let n=0;n<=30;n++){
 const a=start+sweep*n/30,r=n%5===0?84:92
 c.strokeStyle='#e6f2f6';c.lineWidth=n%5===0?3:1.5;c.beginPath();c.moveTo(x+cos(a)*r,137+sin(a)*r);c.lineTo(x+cos(a)*98,137+sin(a)*98);c.stroke()
 if(!(n%5))txt(j?n*4:n/5*5,x+cos(a)*71,137+sin(a)*71,18)
 }
 const a=start+sweep*min(1,j?v/120:rpm/(typeof revLimit48==="function"?revLimit48():3000))
 c.strokeStyle='#ff613e';c.lineWidth=6;c.beginPath();c.moveTo(x-9*cos(a),137-9*sin(a));c.lineTo(x+cos(a)*80,137+sin(a)*80);c.stroke()
 arc(x,8,0,2*pi,'#ccdde1',7)
 txt(j?'km/h':'RPM ×100',x,200,17,accent)
 }
 txt(gear,400,37,39,accent);txt(tr.fade17?'STOP':Math.round(tr.heat11||35)+'°',482,38,21,tr.fade17?'#ff5020':accent);txt(v,400,115,102)
 txt(tr.hand?'Ⓟ   PARK':'km/h',400,179,27,tr.hand?'#ff7455':'#8ea9b8')
 txt(Math.round(tr.temp)+'°C   '+(heavy17()?Math.round(tr.air)+'% AIR':'HYD'),400,213,23)
 c.fillStyle='#1a3949';c.fillRect(291,239,218,10);c.fillStyle=tr.fuel<15?'#ff6945':accent;c.fillRect(291,239,2.18*tr.fuel,10)
 dial31(c,accent)
 const indicators=dashIndicators42(tr,signal,beams,retarder,wipe,tr.hazard42)
 const bulbs=[['◀',indicators.left,'#70e39a'],['▶',indicators.right,'#70e39a'],['ABS',indicators.abs,'#ffc44b'],['EB',indicators.brake,'#83a7ff'],['HI',indicators.beam,'#82b7ff'],['TYRE',indicators.flat,'#ffc44b']]
 bulbs.forEach(([label,on,col],i)=>txt(label,309+36*i,263,12,on?col:'#33414a'))
 screenTex.needsUpdate=true
}
screenTex.image.width=800;screenTex.image.height=272
instrument.position.set(0,-.199,-.69);instrument.scale.set(1.14,1.4,1)
wheel.position.set(0,-.275,-.60)
wheel.scale.setScalar(.935)
const hands12=[],shift12={old:'',at:-1000,fromX:0,fromZ:0}
function cockpit12(){
 for(let a of [-1,1]){
 box(0x0c1821,a*.246,-.196,-.702,.106,.102,.032)
 for(let i=-2;i<3;i++)box(0x586675,a*.246,-.196+i*.017,-.68,.092,.004,.02)
 for(let i=-1;i<=1;i++){
 part(cyl,0x283844,a*(.36+i*.056),-.266,-.702,.044,.024,.044,0,0,pi/2)
 box(i===0?0xf19642:0xafd0c9,a*(.36+i*.056),-.254,-.684,.004,.012,.007)
 }
 box(0x233644,a*.554,-.313,-.83,.3,.046,.029)
 }
 box(0x101a20,0,-.2,-.731,.347,.128,.052)
 box(0x25343c,0,-.129,-.712,.365,.022,.092)
 box(0x5d737b,0,-.133,-.662,.341,.004,.006)
 batch(cab)
 for(let i=0;i<7;i++){
 box(0x0f1f27,-.49+i*.028,-.219,-.665,.024,.019,.016)
 box(i===2?0xfda847:0x95c9bf,-.49+i*.028,-.217,-.655,.016,.003,.002)
 }
 box(0x835838,0,-.25,-.728,1.19,.015,.02)
 batch(cab)
 stick9.position.set(-.306,-.37,-.675)
 // Articulated grips. Each curled finger has three segments wrapped around the rim.
 for(let a of [-1,1]){
 const hand=new T.Group(),arm=new T.Group();cab.add(hand,arm)
 const leather=0x273442,light=0x495b66
 bead12(leather,a*.012,0,.017,.072,.091,.053)
 bead12(0x16222d,a*.016,-.034,.023,.063,.045,.048)
 for(let j=0;j<4;j++){
 let y=.031-.018*j,l=1-abs(1-j)*.083
 bead12(light,a*.016,y,-.005,.029,.018,.043*l)
 bead12(leather,a*.003,y,-.022,.034,.017,.02)
 bead12(leather,-a*.013,y,-.013,.018,.016,.029)
 bead12(0x364753,a*.011,y,.034,.035,.013,.013)
 }
 bead12(light,-a*.018,-.011,.027,.031,.049,.029,-a*.62)
 bead12(leather,-a*.032,.009,.013,.023,.036,.025,-a*.39)
 box(0xe19a38,a*.01,-.039,.046,.041,.005,.003)
 batch(hand)
 part(cyl,0x1b303b,0,-.5,0,.091,1,.082)
 part(cyl,0x3c525c,0,-.129,0,.083,.19,.077)
 part(cyl,0xc98433,0,-.063,0,.084,.033,.078)
 batch(arm)
 hands12.push({a,hand,arm,axis:new V(0,1,0),tip:new V()})
 }
}
cockpit12()
function grip12(t){
 const s=shift12
 if(!cab.visible){s.old='';return}
 const g=driveGear()
 if(g!==s.old){
 s.at=s.old?t:-1000;s.old=g;s.fromX=stick9.rotation.x;s.fromZ=stick9.rotation.z
 }
 let u=clamp((t-s.at)/620,0,1),m=clamp((u-.30)/.39,0,1)
 m=m*m*(3-2*m)
 const h=tr.rev?0:state.gears?tr.gear:parseInt(g.slice(1))||1
 const gx=tr.rev?-.26:!h?0:h%2?-.19:.19,gz=tr.rev?.42:!h?0:(2-Math.ceil(h/2))*.24
 stick9.visible=true
 stick9.rotation.x=m<.42?s.fromX*(1-m/.42):m>.58?gx*(m-.58)/.42:0
 stick9.rotation.z=s.fromZ+(gz-s.fromZ)*clamp((m-.24)/.52,0,1)
 const lever=new V(0,.181,.018).applyEuler(stick9.rotation).add(stick9.position)
 const rotation=wheel.rotation.z
 for(const {a,hand,arm,axis,tip} of hands12){
 let turn=.72*Math.tanh(rotation/.72),angle=(a<0?pi-.44:.44)+turn
 hand.position.set(.157*cos(angle),.157*sin(angle),0).add(wheel.position)
 let grab=a<0?min(1,u/.30,(1-u)/.31):0
 grab=grab*grab*(3-2*grab)
 hand.position.lerp(lever,grab);hand.position.z+=.052*sin(grab*pi)
 hand.rotation.y=-a*(.085+.11*abs(turn))-.32*grab;hand.rotation.x=.09+.14*grab
 hand.rotation.z=(a<0?angle-pi:angle)*(1-grab)-grab*.35
 tip.set(a*.237,-.415,-.391)
 arm.position.copy(hand.position);arm.position.z+=.02;arm.position.y-=.022
 axis.subVectors(arm.position,tip)
 arm.scale.y=axis.length();arm.quaternion.setFromUnitVectors(new V(0,1,0),axis.normalize())
 }
}
// Low-lying mist is integrated in world space along the eye-to-surface segment.
const oldRoad12=mat.onBeforeCompile
mat.onBeforeCompile=s=>{
 oldRoad12(s)
 Object.assign(s.uniforms,{fog12:mist12,time12:clock12,detail12:budget12})
 s.vertexShader='uniform float time12; varying vec3 world12;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nworld12=(modelMatrix*vec4(position,1.0)).xyz;\n #ifdef USE_COLOR\n if(color.g>color.r*1.7 && color.g>color.b*1.3 && color.g<.34)transformed.x+=.069*sin(time12*1.81+world12.z*.74+world12.y*.64)*sin(world12.x*.7+time12);\n #endif')
 s.fragmentShader='varying vec3 world12; uniform float time12; uniform float fog12; uniform float detail12;\n'+s.fragmentShader.replace('#include <alphamap_fragment>',`
 if(vColor.r>.042&&vColor.r<.072&&vColor.b-vColor.r>.011&&vColor.b-vColor.r<.044){
  vec2 uv12=world12.xz;
  float fissure=texture2D(grain,uv12*.016).r;
  float grit12=texture2D(grain,uv12*.128).r;
  float fade12=1.-smoothstep(6.,85.,length(vViewPosition));
  float crack12=(1.-smoothstep(.004,.034,abs(fissure-.5)))*smoothstep(.51,.68,texture2D(grain,uv12*.0025).r);
  diffuseColor.rgb*=1.+fade12*(.57*(grit12-.52)-.39*crack12);
 }
 #include <alphamap_fragment>`).replace('#include <fog_fragment>',`
 #include <fog_fragment>
 #ifdef USE_FOG
 if(fog12>.01&&detail12>.5&&vFogDepth>4.){
  vec3 ray=world12-cameraPosition;
  float len=min(length(ray),224.);
  vec3 step12=normalize(ray)*len*.166667;
  float optical=0.;
  for(int k=0;k<6;k++){
   vec3 samplePos=cameraPosition+step12*(float(k)+.5);
   vec2 wind12=samplePos.xz*.00031+vec2(time12*.00022,-time12*.00011);
   float body=texture2D(grain,wind12).r;
   float plume=exp(-max(0.,samplePos.y-1.2)*.145);
   optical+=(.23+.95*smoothstep(.16,.86,body))*plume;
  }
  float inscatter=1.-exp(-optical*len*fog12*.00245);
  gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,inscatter);
 }
 #endif`)
}
const holes12=[]
function hole12(x,z,seed,world){
 const radius=.68+.08*sin(seed),sides=21
 const vertices=[]
 for(let i=0;i<sides;i++){
 const t=i*2*pi/sides,rad=radius*(1+.12*sin(7*t+seed)+.11*cos(t*9))
 vertices.push([rad*cos(t),rad*1.28*sin(t)])
 }
 function pos(i,r,dy){
 const point12=vertices[i%sides],v=z+point12[1]*r,u=x+point12[0]*r+(world?0:X(-v)-X(-z))
 return [u,(world?ground8(u,v):height(-v))+dy,v]
 }
 const rim=[0,.52,.72,.8,.92,1,1.14]
 for(let i=0;i<sides;i++)for(let k=1;k<rim.length;k++){
 let height12=[.04,.044,.048,.071,.08+.018*sin(i),.051,.036]
 let a=pos(i,rim[k-1],height12[k-1]),b=pos(i+1,rim[k-1],height12[k-1]),c=pos(i,rim[k],height12[k]),d=pos(i+1,rim[k],height12[k])
 color.set([0,0x171e21,0x242829,0x302e2b,0x786754,0x5d554e,0x373938][k]).multiplyScalar(.8+.23*cos(i*8.13))
 for(let p of [a,b,c,c,b,d])point(...p)
 }
 if(world)holes12.push({x,z,radius})
}
function potholes12(){
 for(let e of roads){
 if(e.l<166||e.mud||e.i%3!==0)continue
 const j=e.l*.63,x=e.x+e.dx*j-e.dz*2.36,z=e.z+e.dz*j+e.dx*2.36
 if(!lake8(x,z)&&abs(x)<405&&z>-490&&!lots.some(l=>dist8(l.x,l.z,x,z)<55))hole12(x,z,e.i,true)
 }
 hole12(-4.36,321,82,true)
 let mesh=batch(town8);mesh.receiveShadow=true
}
function tyreDip12(r,side,z){
 const sx=side*(car().w*.5-.11),x=r.x+cos(r.yaw)*sx+sin(r.yaw)*z,b=-r.s-sin(r.yaw)*sx+cos(r.yaw)*z
 if(!isWorld())return surface(-b,x-X(-b))
 for(const h of holes12){
 let dx=h.x-x;if(abs(dx)>.9)continue
 let d=(dx*dx+((b-h.z)*.78)**2)/(h.radius*h.radius)
 if(d<1)return -.088*(1-d)
 }
 return 0
}
let shadowTier12=-1
function lighting12(t){
 if(custom12.tier!==state.quality||custom12.eco!==state.eco)surfaces12()
 let tier=state.eco?0:saver31||state.adapt&&scale19<.78?min(state.quality,1):state.quality
 if(tier!==shadowTier12){
 shadowTier12=tier
 let n=[512,768,1024,2048][tier],w=[25,25,31,38][tier]
 if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}
 sun.shadow.mapSize.set(n,n)
 Object.assign(sun.shadow.camera,{left:-w,right:w,top:w,bottom:-w})
 sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.normalBias=.025;sun.shadow.bias=-.00014;sun.shadow.radius=1.85
 }
 let dark=sky.material.uniforms.darkness.value
 if(custom12.car){
 for(let p of [custom12.car,custom12.trim,custom12.glass,custom12.dash])p.envMapIntensity=(1-.84*dark)*(p===custom12.dash?.42:1.32)
 }
 mist12.value=mode==='menu'?0:state.weather===2?1:wet()*.26
 clock12.value=t*.001;budget12.value=tier
 if(mist12.value>.75&&tier)scene.fog.density=.0089+.0011*sin(t*.00033)
 grip12(t)
}

;
// radio14.js
// Playback stays local to the device. Station URLs are independently allowlisted by the host.
const fm14=[
 {name:'Radio Kantipur 96.1',src:'https://radio-broadcast.ekantipur.com/stream'},
 {name:'Hits FM 91.2',src:'https://usa15.fastcast4u.com/proxy/hitsfm912?mp=/1'},
 {name:'Radio Himalaya',src:'https://live.itech.host/himalayaradio'},
 {name:'Image FM',src:'https://radio-stream-relay-np.hamropatro.com/radio/8020/radio.mp3'},
 {name:'Radio Kathmandu 92.1',src:'https://streaming.webhostnepal.com/8064/stream'},
 {name:'Kalika FM 95.2',src:'https://streaming.softnep.net:10828/stream'},
 {name:'Radio Audio',src:'https://radio-stream-relay-np.hamropatro.com/radio/8040/radio.mp3'},
 {name:'Radio Buddha Aawaz',src:'https://live.itech.host:9358/stream'},
 {name:'Radio Bandipur',src:'https://www.hamropatro.com/api/radio/stream/60'},
 {name:'Times FM 90.6',src:'https://www.hamropatro.com/api/radio/stream/82'},
 {name:'ACORAB',src:'https://www.hamropatro.com/api/radio/stream/156'},
 {name:'Gurkha Radio',src:'https://listen-ssvcbfbs.sharp-stream.com/ssvcbfbs3.aac'}
]
const firstSong21=4+fm14.length
let songs14=[],token14=0,held14=false,status14='',volume14=-1,tab14='fm'
try{songs14=JSON.parse(localStorage.yatraTracks14||'[]').filter(t=>typeof t.name==='string'&&/^song:[a-f0-9-]+$/.test(t.src))}catch{}
const stations13=['','Himal • Folk','Ring Road • Beats','Phewa • Chill',...fm14.map(t=>t.name),...songs14.map(t=>t.name)]
let deck13=new Audio(),channel13=0
// Browser streams use HTMLAudioElement. Native Android keeps its original scan and playback clock.
const webFM14=()=>!window.YatraRadio;
const browserFMStatus14=new Map();
const fmWait14=()=>webFM14()?20000:3000;
function levels14(){
 const v=(state.volume13??45)/100*(cam===1?1:walking?.28:.75)*(talking20()?(priority20===1?.72:.31):1)
 if(v===volume14)return
 volume14=v;deck13.volume=v
 if(window.YatraRadio)YatraRadio.volume(v)
}
function event14(id,what){
 if(!id){status14='No compatible app found';syncRadio13();return}
 if(id!==token14||!channel13)return
 if(channel13>=4&&channel13<firstSong21){
  if(webFM14()){
   if(what==='playing'){started24=0;fast24.add(channel13);browserFMStatus14.set(channel13,'live');status14='LIVE FM';syncRadio13();if(tab14==='fm'&&!$('tuner13').hidden)tabs14('fm');return}
   if(what==='buffering'){if(!started24){started24=performance.now();setTimeout(()=>{if(token14===id&&started24)event14(id,'error')},fmWait14())}status14='Buffering…';syncRadio13();return}
   if(what==='error'||what==='ended'){
    const last=channel13;fast24.delete(last);browserFMStatus14.set(last,'retry');
    radio13(0);status14='Station unavailable · tap to retry';syncRadio13();if(tab14==='fm'&&!$('tuner13').hidden)tabs14('fm');reconnect19(last);return
   }
  }
  if(what==='playing'){
   if(started24&&performance.now()-started24>3000)what='error'
   else started24=0
  }
  if(what==='ended'||what==='error'){
   const last=channel13;fast24.delete(last)
   if(state.star19===last)state.star19=0
   radio13(0);status14='FM unavailable · station removed';syncRadio13();reconnect19(last);return
  }
 }
 if(what==='buffering'){if(!started24&&channel13>=4&&channel13<firstSong21){started24=performance.now();setTimeout(()=>{if(token14===id&&started24)event14(id,'error')},3000)}status14='Buffering…';syncRadio13();return}
 if(what==='ended'&&channel13>=firstSong21){tab14='local';step14(state.repeat14?0:1);return}
 if(what==='error'||what==='ended'){
 radio13(0);status14='Track unavailable · select again'
 }else status14=channel13>=firstSong21?'MY MUSIC':'LIVE FM'
 syncRadio13()
}
function hold14(){
 held14=true;deck13.pause()
 if(channel13>=4&&window.YatraRadio){
 if(channel13<firstSong21){token14++;YatraRadio.stop()}
 else YatraRadio.hold(true)
 }
}
function syncRadio13(){
 if(mode!=='drive'||document.hidden){
 if(!held14)hold14()
 show('tuner13',false)
 }
 $('radio13').classList.toggle('active',!!channel13)
 $('station13').textContent=stations13[channel13]||L('Radio off','रेडियो बन्द')
 $('radio13').textContent='♫ '+L('Radio','रेडियो')
 $('power13').textContent=channel13?L('Off','बन्द'):L('Play','बजाउनुहोस्')
 $('vol13').value=state.volume13??45
 $('status14').textContent=status14;fmControls19()
 levels14()
}
let retry17=false
function radio13(n,retry=false){
 retry17=retry;if(n&&!retry)fmTried19.clear()
 if(mode!=='drive'&&n)return
 if(n>=4&&n<firstSong21&&!webFM14()&&!fast24.has(n)){tabs14('fm');return}
 if(!stations13[n]&&n)n=1
 let id=++token14
 started24=0
 if(n>=4&&n<firstSong21){
  started24=performance.now()
  setTimeout(()=>{if(id===token14&&started24)event14(id,'error')},fmWait14())
 }
 deck13.onerror=null;deck13.onended=null;deck13.onwaiting=null;deck13.onplaying=null;deck13.pause()
 if(window.YatraRadio)YatraRadio.stop()
 if(deck13.hasAttribute('src')){deck13.removeAttribute('src');deck13.load()}
 held14=false;channel13=n;status14=''
 if(n){
 state.station13=n;tab14=n<4?'offline':n<firstSong21?'fm':'local'
 if(n>=4)status14=retry?'Reconnecting…':'Connecting…'
 else status14='OFFLINE'
 let source=n<4?'radio'+n+'.mp3':n<firstSong21?fm14[n-4].src:songs14[n-firstSong21].src
 if(n>=4&&window.YatraRadio)YatraRadio.play(source,id)
 else{
 deck13.loop=n<4
 deck13.onerror=()=>event14(id,'error')
 deck13.onended=()=>event14(id,'ended')
 if(webFM14()&&n>=4&&n<firstSong21){deck13.onwaiting=()=>event14(id,'buffering');deck13.onplaying=()=>event14(id,'playing')}
 const playable=n>=firstSong21&&typeof radioTrack48==='function'?radioTrack48(source):source
 if(!playable){event14(id,'error');return}
 deck13.src=playable
 deck13.play().then(()=>{if(n>=4)event14(id,'playing')}).catch(e=>{if(e.name!=='AbortError')event14(id,'error')})
 }
 }
 syncRadio13();tabs14(tab14);save()
}
function step14(delta){
 if(tab14==='fm'){
  const keys=webFM14()?fm14.map((_,i)=>i+4):[...fast24].sort((a,b)=>a-b),idx=keys.indexOf(channel13||state.station13)
  if(!keys.length)return tabs14('fm')
  return radio13(keys[idx<0?0:(idx+delta+keys.length)%keys.length])
 }
 const base=tab14==='local'?firstSong21:tab14==='fm'?4:1
 const len=base===firstSong21?songs14.length:base===4?fm14.length:3
 if(!len){status14='Select songs first';syncRadio13();return}
 let old=channel13||state.station13||base
 if(old<base||old>=base+len)old=base
 if(base===firstSong21&&delta&&state.shuffle14&&len>1)delta=1+Math.floor(Math.random()*(len-1))
 radio13(base+(old-base+len+delta)%len)
}
function open13(){
 show('cabTools',false);show('tuner13',$('tuner13').hidden)
 syncRadio13();tabs14(tab14)
}
function resumeRadio13(){
 if(mode!=='drive'||document.hidden||!held14)return
 held14=false
 if(!channel13)return
 if(channel13>=4&&channel13<firstSong21)radio13(channel13)
 else if(channel13>=firstSong21&&window.YatraRadio)YatraRadio.hold(false)
 else deck13.play().catch(()=>event14(token14,'error'))
}
function pick14(folder){
 if(!window.YatraRadio){if(typeof pickBrowserMusic48==='function')pickBrowserMusic48(folder);return}
 pause();YatraRadio.pick(folder)
}
function import14(items){
 for(const t of items)if(!songs14.some(o=>o.src===t.src)&&songs14.length<500)songs14.push(t)
 localStorage.yatraTracks14=JSON.stringify(songs14)
 stations13.splice(firstSong21,Infinity,...songs14.map(t=>t.name))
 if(mode==='pause')resume()
 tab14='local';status14=items.length?'Playlist · '+songs14.length+' songs':'No audio found'
 if(mode==='drive'){show('tuner13',true);syncRadio13();tabs14(tab14)}
}
function clear14(){
 if(channel13>=firstSong21)radio13(0)
 if(window.YatraRadio)YatraRadio.clear()
 else if(typeof clearBrowserMusic48==='function')clearBrowserMusic48()
 songs14=[];stations13.length=firstSong21;delete localStorage.yatraTracks14
 if(state.station13>=firstSong21)state.station13=1
 status14='Playlist cleared';save();syncRadio13();tabs14('local')
}
function youtube14(){
 const query=$('query14').value.trim()
 $('query14').blur();radio13(0);pause()
 if(window.YatraRadio)YatraRadio.youtube(query)
 else window.open('https://www.youtube.com/results?search_query='+encodeURIComponent(query),'_blank','noopener')
}
function tabs14(tab){
 tab14=tab;$('tuner13').classList.toggle('live21',tab==='fm');fmControls19()
 for(const b of $('tabs14').children)b.classList.toggle('sel14',b.dataset.page===tab)
 const local=tab==='local',yt=tab==='yt'
 show('files14',local);show('yt14',yt);show('tracks14',!yt)
 const list=$('tracks14');list.replaceChildren()
 let start=local?firstSong21:tab==='fm'?4:1,end=local?stations13.length:start===4?firstSong21:start+3
 for(let i=start;i<end;i++){
 if(tab==='fm'&&!webFM14()&&!fast24.has(i))continue
 const b=document.createElement('button')
 b.textContent=(channel13===i?'▶  ':'')+stations13[i]+(tab==='fm'&&webFM14()&&browserFMStatus14.get(i)==='retry'?' · retry':'')
 b.className=channel13===i?'sel14':''
 b.onclick=()=>radio13(i);list.append(b)
 }
 if(tab==='fm')fmList24(list)
 if(typeof radioCredits48==='function')radioCredits48(tab,list)
 $('shuffle14').classList.toggle('sel14',!!state.shuffle14)
 $('repeat14').classList.toggle('sel14',!!state.repeat14)
 $('clear14').hidden=!songs14.length
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)hold14();else resumeRadio13()})

// Only display live services which have actually advanced the Android
// playback clock on the current connection. Keep stable preset IDs.
const fast24=new Set(),probe24=new Set()
let next24=4,round24=0,started24=0
function fmResult24(round,i,ok){
 if(round!==round24||!probe24.delete(i))return
 if(ok)fast24.add(i)
 if(tab14==='fm'&&!$('tuner13').hidden)tabs14('fm')
}
function scan24(){
 if(!window.YatraRadio?.probe||document.hidden||mode!=='drive'||$('tuner13').hidden)return
 while(probe24.size<2&&next24<firstSong21){
  const i=next24++
  probe24.add(i);YatraRadio.probe(fm14[i-4].src,round24,i)
 }
}
function rescan24(){
 if(probe24.size)return
 round24++;next24=4;fast24.clear();tabs14('fm')
}
function fmList24(el){
 if(webFM14()){
  const note=document.createElement('small');note.textContent='Internet Live FM · tap a station to tune. Requires an internet connection.';el.append(note);
  const f=document.createElement('button');f.textContent='Play offline music';f.onclick=()=>radio13(1);el.append(f);return
 }
 scan24()
 const busy=probe24.size>0||next24<firstSong21
 const b=document.createElement('button')
 b.textContent=busy?'Checking FM · '+(next24-4-probe24.size)+' / '+fm14.length:fast24.size?'Scan again · 3 s limit':'No fast stations · scan again'
 b.disabled=busy;b.onclick=rescan24;el.append(b)
 if(!fast24.size){
  const f=document.createElement('button');f.textContent='Play offline music';f.onclick=()=>radio13(1);el.append(f)
 }
}

;
// update13.js
// Native Android reports the upward component on the portrait Y axis,
// already reversed for rotation 270. Positive steering in Yatra turns left.
function tilt(v){
 if(!Number.isFinite(v))return
 raw22=v;recordTilt34(v)
 const goal=steeringTilt34(v,state.zero22||0,deadZones31[state.dead31??1],tiltGains31[state.response31??1])
 tiltInput=goal===0?0:tiltInput+.58*(goal-tiltInput)
 updateTiltReadout34(tiltInput)
}
function browserTilt13(beta,angle){
 if(!window.androidMotion&&Number.isFinite(beta))
 tilt(sin(beta*pi/180)*((angle===270||angle===-90)?-1:1))
}
// Approximate kerb mass, payload and longitudinal centre of mass for each model.
const mass13=[[2150,1000],[7900,3600],[6200,9500],[5100,2600],[9300,4100],[8200,21000],[2190,1550],[11500,3500],[10200,3400],[7500,9500],[2600,1800],[1120,275]]
function chassis13(r,dt,spd){
 const [tare,payload]=mass13[modelID()],defaultLoad=r.loaded?freight9()?payload:passengers24(r)*73:0
 const extraLoad=typeof payloadMass48==='function'?payloadMass48(r,defaultLoad):defaultLoad
 const load=Number.isFinite(extraLoad)?clamp(extraLoad,0,payload*1.2):defaultLoad
 r.mass13=tare+load
 const cg=heavy17()?.030:.022
 const targetFront=clamp(.52-.29*load/r.mass13-(r.acc13||0)*(lesson?.026:cg),.23,.77)
 // Axle load response has finite settling time and is damped on rough roads.
 r.front13=lesson||state.assist33?targetFront:(r.front13??targetFront)+(targetFront-(r.front13??targetFront))*(1-Math.exp(-dt*(heavy17()?9.0:12.0)))
 const worn=1-clamp((r.tyre??100)/100,0,1)
 const water=lesson?wet()*(state.weather===4?1:.73):clamp(roadGripWater45(r.s,r)*.65+puddleDepth45(r)*.55,0,1)
 r.aqua13=water*clamp((spd-17+5*worn+(r.loaded?.7:0))/9,0,1)
 r.grip13=(1-.55*r.aqua13)*(1-.22*worn)*(1-.17*abs(r.front13-.5))
 const manual=state.gears===2
 r.coupling13=manual?clamp((r.coupling13??1)+dt*(keys.clutch?-9:(typeof d48active==='function'&&d48active()?2.45/(1+load/tare*.35):2.1)),0,1):1
 r.bite13=manual?clamp((r.coupling13-.32)/.55,0,1):1
 r.gearWear13??=0
 r.mud13=clamp((r.mud13||0)+dt*spd*(r.loose11||!isWorld()&&dirt(r.s)?.00056:.000016+wet()*.000056),0,1)
 if(r.aqua13>.36&&!r.floating13)notice(L('Water • ease off throttle','पानी • गति घटाउनुहोस्'))
 r.floating13=r.aqua13>.36
}
function grind13(points){
 tr.gearWear13=min(100,(tr.gearWear13||0)+points)
 tr.damage=min(100,tr.damage+points*.18)
}
function coast13(r,spd){
 if(!r.engine||state.gears&&!r.gear||keys.clutch)return .29
 const rpm=clamp(rpm10()/2200,0,1.45)
 return .31+r.bite13*(retarder?1.62+rpm*1.59:.34+.48*rpm)*(r.loaded?.86:1)
}
function steering13(r,input,spd,dt){
 input=progressive19(input,spd)
 const sense=[.7,1,1.3,1.6][state.sense]
 const resistance=1/(1+spd*.012+(r.mass13>12000?.07:0))
 const speed=input?6*sense*resistance:[3,6,11][state.center]*(1+spd*.022)*r.grip13
 const d=r.damage38
 const pull=!lesson&&!state.assist33&&d&&spd>1.0&&Math.abs(input)<.45?clamp(((d.tyreR||0)-(d.tyreL||0))*.00055,-.045,.045)*min(1,spd/8):0
 r.steer+=(clamp(input*sense+pull,-1,1)-r.steer)*min(1,dt*speed)
}
const springs13=new WeakMap()
function spring13(p,offset){
 let s=springs13.get(p)
 if(!s||s.trip!==tr){s={trip:tr,y:offset,v:0,t:tr.clock};springs13.set(p,s)}
 let elapsed=clamp(tr.clock-s.t,0,.12);s.t=tr.clock
 while(elapsed>0){
 const dt=min(1/90,elapsed)
 s.v+=dt*((offset-s.y)*(tr.loaded?440-48*(1-mass13[modelID()][0]/(tr.mass13||mass13[modelID()][0])):560)-s.v*(29+mod(2)*5))
 s.y+=s.v*dt;elapsed-=dt
 }
 return s.y
}
function trailer13(r,dt){
 const angle=abs(r.hitch)
 if(typeof d48active==='function'&&d48active()&&Number.isFinite(angle)){
  const load=load26(r),risk=clamp((angle-.45)/.64,0,1)
  r.hitchStress48=risk
  if(risk>0&&abs(r.v)>2.0)r.v*=max(.98,1-dt*risk*(.38+.44*load))
 }
 if(angle>1.09){
 if(!r.fold13)notice(L('Trailer angle • pull forward','ट्रेलर • अगाडि बढ्नुहोस्'))
 r.fold13=true
 if(r.rev)r.v*=max(0,1-9*dt)
 if(angle>1.24&&r.rev)r.v=0
 }else if(angle<.87)r.fold13=false
}
// Low-cost distant traffic uses one shared three-part silhouette per class.
const shapes13=[]
function traffic13(a){
 let d=dist8(a.x,a.z,tr.x,-tr.s)
 a.m.visible=!!a.active&&d<(state.eco?128:state.quality?204:144)
 renderCar61(a,d)
}
function pack13(m){
 // Static terrain has no per-vertex edits. Keep positions at float precision.
 const g=m.geometry
 for(let [key,Type,scale] of [['color',Uint8Array,255],['normal',Int8Array,127]]){
 const attr=g.attributes[key]
 if(!attr||attr.normalized)continue
 const data=new Type(attr.array.length)
 for(let j=0;j<data.length;j++)data[j]=Math.round(clamp(attr.array[j],-1,1)*scale)
 g.setAttribute(key,new T.BufferAttribute(data,3,true))
 }
}
let load13=0,last13=0,shadow13=0
function pace13(t){
 if(last13&&t>last13&&t-last13<240)load13+=.075*((t-last13)-load13)
 last13=t
 if(state.eco||!state.adapt||mode!=='drive')return
 if(t-shadow13<(load13>39?66:state.fps===2?32:15))renderer.shadowMap.needsUpdate=false
 else shadow13=t
}
const mudUniform13={value:0}
function patina13(){
 const paint=custom12.car
 if(paint&&!paint.userData.patina13){
 paint.userData.patina13=true
 paint.onBeforeCompile=s=>{
 s.uniforms.street21={value:maps21.reflect};s.uniforms.sun21=dusk18;
 s.uniforms.mud13=mudUniform13;s.uniforms.scuffs19=damage19
 s.vertexShader='varying vec3 local13;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocal13=position;')
 s.fragmentShader='uniform sampler2D street21;uniform float sun21,scuffs19,mud13; varying vec3 local13;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 float speck13=fract(sin(dot(floor(local13.xz*60.+local13.y*80.),vec2(32.1,13.7)))*735.89);
 float stain13=(1.-smoothstep(.38,1.74,local13.y+.25*sin(local13.z*4.)))*mud13;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.127,.056),stain13*(.36+.62*speck13));
 vec2 uv19=vec2(local13.x+local13.z,local13.y);
 float scar19=abs(fract(uv19.y*5.7+uv19.x*.6+.03*sin(uv19.x*25.))-.5);
 float hit19=smoothstep(.79,1.,sin(uv19.x*4.+floor(uv19.y*5.7)*3.5)+scuffs19*.25);
 float scratch19=(1.-smoothstep(.003,.047,scar19))*hit19*min(scuffs19*4.,1.);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.61,.54,.45),scratch19*.94);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.108,.06,.027),stain13*smoothstep(.64,.98,speck13));
 diffuseColor.rgb*=.765+.213*smoothstep(.11,1.24,local13.y)+.022*speck13;`).replace('#include <opaque_fragment>',`
 vec3 ref21=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
 vec3 view21=texture2D(street21,vec2(fract(atan(ref21.x,-ref21.z)*.159155+.53),clamp(.423+.49*ref21.y,.02,.98))).rgb;
 float fresnel21=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
 float coat21=(.106+.29*fresnel21)*(1.-mud13*.6)*(1.-sun21*.81);
 outgoingLight=mix(outgoingLight,view21*(1.13+.13*sin(local13.z*.7+ref21.x*5.)),coat21);
 #include <opaque_fragment>`)
 }
 paint.needsUpdate=true
 }
 mudUniform13.value=mode==='menu'?0:tr.mud13||0
}
const readout13=label(cab,'YATRA   /   FM',.205,.045,-.407,-.157,-.674,'#071d27','#92e9de')
let lastStation13=-1
function render13(t){
 pace13(t);patina13()
 if(channel13)levels14()
 if(mode!=='drive'&&(!held14||!$('tuner13').hidden))syncRadio13()
 if(lastStation13!==channel13){
 const tex=readout13.material.map,b=tex.image.getContext('2d')
 b.fillStyle='#081d23';b.fillRect(0,0,512,128);b.fillStyle='#94efdb'
 b.fillText(channel13?stations13[channel13]:'YATRA  /  AUX',256,89,470);tex.needsUpdate=true;lastStation13=channel13
 }
 if(mode==='menu')return
 const twilight=sin(pi*sky.material.uniforms.darkness.value)
 scene.fog.color.lerp(new T.Color(0xff985c),.23*twilight*(1-wet()))
 if(head.intensity){
 head.penumbra=.71
 head.target.position.add(new V(-tr.steer*2.65,0,0).applyAxisAngle(new V(0,1,0),tr.yaw))
 }
}
function shop13(x,y,z,i){
 // Tea counter, wooden lattice balcony, brass kettles and striped canopy.
 for(let a of [-1,1]){
 box(0x42291c,x+4.4*a,y+2.23,z-6.97,.18,4.46,.18)
 box(0x6e3823,x+4*a,y+.8,z-7.38,2.46,1.56,.68)
 part(cyl,0xc99240,x+4*a,y+1.79,z-7.4,.4,.44,.4)
 }
 box(0x492719,x,y+4.43,z-7,13,.18,1.39)
 for(let j=-15;j<=15;j++)box(0x7c3f2b,x+j*.4,y+4.96,z-7.6,.076,1.04,.084)
 box(0xa26c44,x,y+5.51,z-7.6,12.4,.14,.17)
 for(let j=-7;j<=7;j++)box(j%2?0xffdea4:i%2?0x116f73:0xb84725,x+j*.91,y+2.78,z-7.48,.91,.11,1.95,0,0,-.22)
}

;
// nepal15.js
// Nepal 1.4.0. Compressed fictional corridors, metres in the shared driving graph.
const bay15=[],police15=[],queues15=[],sites15=[{edge:82,name:'Documents',s:78},{edge:68,name:'Weighbridge',s:173},{edge:75,name:'Weighbridge',s:162}]
let rubble15,loading15,crane15
function tunnel15(r){return r.deck29===1&&clearRoof29(r)||abs(r.s-630)<9&&r.x>60&&r.x<255||abs(r.s)<9&&r.x>731&&r.x<951}
function coords15(e,s,side=0){
 const x=e.x+e.dx*s+side*e.dz,z=e.z+e.dz*s-side*e.dx
 return [x,ground8(x,z),z]
}
function build15(){
 const flush=()=>{const o=batch(town8);if(o)o.castShadow=o.receiveShadow=true}
 const paint=[0x047768,0xe9b034,0x166488,0xc84732,0xf0ebd0]
 function gantry(i,s,title,back){
 const e=roads[i],[x,y,z]=coords15(e,s)
 for(let side of [-1,1]){
 let [u,b,v]=coords15(e,s,side*(e.narrow?6.3:8.9))
 box(0x415865,u,y+3.63,v,.24,7.38,.24)
 }
 box(0x34494d,x,y+7.11,z,e.narrow?13:18,.39,.42,0,e.angle)
 for(let d of [-1,1])label(town8,d<0?title:back,11,1.62,x+d*.27*e.dx,y+7.17,z+d*.27*e.dz,'#075b49','#fff4c6',e.angle+(d<0?pi:0))
 }
 for(let row of [[31,141,'कलंकी  •  KALANKI','काठमाडौं  •  RING ROAD'],[64,37,'धरान  •  TUNNEL  220 m','EAST MARKET'],[68,53,'NARAYANGHAT  ↑','चितवन  •  FOREST'],[75,98,'बुटवल  •  BUTWAL','WEST BYPASS'],[79,35,'त्रिशूली  •  BRIDGE','RIVERSIDE'],[82,69,'THANKOT  •  CHECK','थानकोट'],[11,47,'पोखरा  ↑','मुग्लिन  ↑'],[87,173,'काठमाडौं  •  CITY','BUS PARK  ↑'],[89,70,'कलंकी  ↗','WEST LINK'],[69,183,'नारायणगढ  ↑','CHITWAN']])gantry(...row)
 flush()
 // Dharan ridge. Open centre, continuous arch ribs, lit centre and shoulder markers.
 for(let x=731;x<=951;x+=5){
 const y=ground8(x,0)
 for(let a of [-1,1]){
 box(0x44454a,x,y+3.05,a*9,5.08,6.7,.83)
 box(0x737d7f,x,y+7.15,a*7.9,5.1,.56,3.68,0,0,a*.65)
 box(0xc4b77c,x,y+.85,a*8.54,5,.24,.13)
 if((x-731)%15===0)box(0xffd788,x,y+4.7,a*8.48,2.15,.24,.16)
 if((x-731)%10===0)part(rock,0x56654e,x,y+7,a*22,24,29,24)
 }
 box(0x343e44,x,y+8.04,0,5.13,.91,13.62)
 box(0xf8edbb,x,y+7.52,0,2.7,.1,.6)
 if((x-731)%10===0)part(rock,0x47674d,x,y+16,0,23,14,36)
 }
 flush()
 for(let x of [730,952]){
 for(let a of [-1,1]){
 box(0xc2b8a2,x,ground8(x,0)+3.0,a*9.23,1.31,6.4,1.51)
 for(let k=0;k<10;k++)box(k%2?0x111c24:0xf5ae36,x,ground8(x,0)+.29+k*.55,a*9.23,1.38,.55,1.03)
 box(0xb2a692,x,ground8(x,0)+7.11,a*7.75,1.41,1.03,4,0,0,a*.65)
 for(let j=0;j<6;j++){
 let y=ground8(x,0),z=a*(15+4*j)
 part(rock,j%2?0x555c49:0x6a7159,x+cos(j*1.2)*2,y+3,z,10,15+j*1.8,8)
 tree(x,y+9+j*.86,z,1.21)
 }
 }
 box(0xe5d7bd,x,ground8(x,0)+8.4,0,1.51,1.24,13.7)
 }
 flush()
 // Forest reserve and the western valley.
 for(let i of [67,68,71,73,79,81,83,84,85]){
 const e=roads[i]
 for(let s=21;s<e.l-18;s+=i===67||i===68?7:13){
 for(let d of [-1,1]){
 let [x,y,z]=coords15(e,s,d*(17+3*cos(s)))
 if(locate(x,z).d<12||lots.some(l=>dist8(x,z,l.x,l.z)<51))continue
 if(i>=81){
 if(d===1&&i!==82&&i!==83||d===-1&&(i===82||i===83))part(rock,0x86735a,x,y+3,z,14,19,14)
 const [u,b,v]=coords15(e,s,d*5.4)
 box(0xf5ecce,u,b+.57,v,.31,1.1,.31);box(0x293538,u,b+.58,v,.34,.36,.34)
 }else if(!lake8(x,z))tree(x,y,z,1.14+.37*sin(s))
 }
 }
 flush()
 }
 // Lake, promenade, moored boats and tea terraces.
 part(cyl,0x308991,-213,.25,-378,138,.22,90)
 for(let j=0;j<22;j++)box(0xb58e65,-215+j*1.07,.59,-426,1.03,.17,4)
 for(let j=0;j<4;j++){
 let x=-211+j*8,z=-412+j%2*7
 box(paint[j],x,.75,z,2.1,.66,6.6,0,.27)
 box(0xffedd0,x,1.05,z,1.7,.22,4.5,0,.27)
 }
 label(town8,'फेवा ताल   •   LAKESIDE',9,1.54,-218,3.72,-455,'#16516a','#fff',pi)
 flush()
 for(let [x,z,name] of [[-491,44,'मुग्लिन  •  थकाली खाना'],[354,496,'नारायणगढ  •  खाजा घर'],[-458,707,'पहाडी भान्सा'],[962,113,'धरान  •  चिया पसल'],[-913,-81,'त्रिशूली  •  माछा']]){
 if(!place10(x,z,10,8))continue
 let y=ground8(x,z)
 box(0xb65c36,x,y+3.22,z,17,6.44,13);box(0x174953,x,y+6.55,z,19,.36,14)
 shopWalls18(x,y,z,17,13,6.44,1);shop13(x,y,z,1);solid8(x,z,17,13);label(town8,name,13,1.35,x,y+3.62,z-6.69,'#903929','#fff3aa',pi)
 flush()
 }
 for(let site of sites15){
 const e=roads[site.edge],[x,y,z]=coords15(e,site.s)
 if(site.name!=='Documents'){
 gantry(e.i,site.s-22,'TRUCKS  •  SCALE','TRUCKS  •  SCALE')
 box(0x757f80,x,y+.076,z,14,.064,14,0,e.angle)
 for(let k of [-6,6])box(0xf7bc35,x+k*e.dx,y+.13,z+k*e.dz,14,.04,.26,0,e.angle)
 }
 let [u,h,v]=coords15(e,site.s,-11.9)
 box(0x22658d,u,h+1.59,v,3.4,3.18,3.4)
 box(0xafdbde,u,h+2,v,3.51,1.14,3.51)
 box(0xf2d5a8,u,h+3.27,v,4.23,.27,4.23)
 }
 flush()
 for(let [i,l] of lots.entries()){
 let {x,z,a}=l,y=ground8(x,z),sign=Math.sign(z||1)
 let u=x-a*17,v=z+sign*12
 for(let j of [-1,1]){
 box(0x1b3034,u+4*j,y+.9,v+.66,.12,1.7,.1)
 box(0x3a454c,u+4*j+.31,y+1.55,v+.63,.52,.095,.09)
 box(0x282c28,u+4*j+.5,y+1.21,v+.65,.08,.73,.11)
 }
 if(i>=21||i===0){
 label(town8,'LODGE   •   खाना',7.2,1.06,x+16.85*a,y+4.22,z-9,'#713025','#fff6d4',-a*pi/2)
 if(i===26){
 for(let j=-2;j<=2;j++){
 box(0x17475f,x+j*7,y+5,z-19,6.94,.48,7)
 box(0xffbd43,x+j*7,y+2.45,z-22,.24,4.9,.24)
 label(town8,'BAY 0'+(j+3),3,.89,x+j*7,y+4.37,z-15.46)
 }
 }
 }
 flush()
 }
 // Reusable passengers, patrol beacons and terminal loading equipment.
 for(let j=0;j<5;j++){let p=walkers[j%4].g.clone();town8.add(p);queues15.push(p)}
 for(let [i,a] of shuttles.entries()){
 if(i===3||i===12){
 box(0x154368,0,2.23,0,2.16,.23,4.36)
 label(a.m,'नेपाल प्रहरी',1.86,.41,0,1.77,specs[a.k].l/2+.17,'#123060','#fff')
 batch(a.m)
 for(let d of [-1,1])police15.push(glow9(a.m,d<0?0xe93425:0x2189ff,.49,.23,.32,d*.31,2.99,-.22))
 }
 if(a.k!==2&&i!==0){
 let p=walkers[i%4].g.clone();town8.add(p);bay15.push({a,p})
 }
 }
 rubble15=new T.Group();town8.add(rubble15)
 for(let j=0;j<13;j++)part(rock,j%2?0x827261:0x5f5246,j-6,.74,1.4*sin(j*11),2.37,2+1.6*cos(j*3),2.75)
 batch(rubble15)
 loading15=new T.Group();town8.add(loading15)
 box(0xe6a01a,0,.66,0,1.37,1.11,1.94)
 box(0x2b3e47,0,1.4,-.93,1.21,2.8,.19)
 for(let a of [-1,1])for(let z of [-.62,.62])part(cyl,0x192432,a*.65,.39,z,.78,.24,.78,pi/2)
 batch(loading15)
 crane15=new T.Group();loading15.add(crane15)
 for(let d of [-1,1])box(0x474b4b,d*.43,0,-1.73,.16,.12,1.83)
 batch(crane15)
}
function init15(r){
 r.hunger15??=0;r.nights15??=0;r.cleared15??={};r.check15=null
 r.cycle15??=0;r.event15??=r.contract?.tour===5?'Landslide':'Roadworks'
 r.next15??=r.clock+83
 if(r.loaded&&!freight9()&&r.contract&&!r.seats15)board15(r)
 for(let a of shuttles){a.fuel15=null;a.turn15=0;a.lift15=0}
}
function board15(r){boardSeats39(r)}
function arrive15(r){arriveSeats39(r)}
function ratings15(){
 show('cabTools',false);pause()
 let seats=tr.seats15||[]
 grid('Passenger feedback',seats.length?seats.map((p,i)=>line('Seat '+((p.seat39??i)+1)+' · '+stopName(p.stop),Math.round(p.score)+'%')).join(''):'No passengers aboard', [['Resume','resume()']])
}
function rest15(night){return driverLifeMenu46()}
function incident15(r){
 if(!regional61(r)||!state.incidents||r.contract?.tour===5||r.clock<r.next15)return
 if(r.closed>=0){
 r.closed=-1;r.next15=r.clock+71;notice('Road reopened · GPS updated')
 }else{
 const type=r.cycle15++%3
 const ids=[[28,66,70,12],[84,53,81,35],[89,75,47,18]][type]
 const i=ids.find(i=>{let [x,,z]=coords15(roads[i],roads[i].l/2);return dist8(x,z,r.x,-r.s)>95&&!shuttles.some(a=>a.active&&a.e.i===i)})
 if(i==null){r.next15+=10;return}
 r.closed=i;r.event15=['Accident','Landslide','Roadworks'][type];r.next15=r.clock+54
 for(let a of shuttles)if(a.next?.edge.i===i)a.next=null
 notice(r.event15+' · follow GPS diversion')
 }
}
function tick15(r,dt,road){
 incident15(r)
 const speed=abs(r.v)
 if(r.x< -710&&ravine15(r.x,-r.s)>.005)r.trafficMsg='Cliff edge · steer back'
 if(speed>1)r.hunger15=min(100,r.hunger15+dt*(.15+speed*.004))
 if(r.hunger15>=85)r.tired11=min(100,r.tired11+dt*.16)
 if(r.seats15?.length&&r.loaded){
 const force=max(abs(r.acc13||0),abs(r.v*(r.yawRate||0)))
 if(force>2.6)for(let p of r.seats15)p.score=max(0,p.score-dt*max(0,force-p.limit)*1.75)
 if(!r.request15&&dist8(r.x,-r.s,lots[next9()].x,lots[next9()].z)<105){
 r.request15=true;notice('Stop requested · '+stopName(next9()));tone(835,.19,.08)
 }
 }
 r.check15=null
 for(let p of sites15){
 if(road.e.i!==p.edge||road.d>8||r.cleared15[p.edge]||p.name==='Weighbridge'&&!freight9())continue
 let delta=road.s-p.s
 if(abs(delta)>38)continue
 r.trafficMsg=p.name+' · stop within 12 m · '+Math.round(abs(delta))+' m'
 if(abs(delta)<12)r.check15=p.edge
 if(abs(delta)<2&&delta*r.v*(-sin(r.yaw)*road.e.dx-cos(r.yaw)*road.e.dz)<=0){
 r.v=0;cruise=false
 }
 }
 if(r.closed>=0&&r.event15==='Accident'&&paths8[road.e.a].some(n=>n[1].i===r.closed)&&road.s<82)r.trafficMsg='Accident queue · use GPS diversion'
 if(r.closed===road.e.i)r.trafficMsg=r.event15+' · detour ↶'
 if(r.clock<(r.yield15||0))r.trafficMsg='Ambulance · keep left'
}
function inspect15(){
 let p=sites15.find(a=>a.edge===tr.check15)
 if(!p||mode!=='drive'||walking)return
 tr.cleared15[p.edge]=true;tr.check15=null;tr.v=0;pause()
 let details=p.name==='Documents'?line('Route',tr.contract?'Commercial':'Free drive')+line('Vehicle',modelName(modelID()))+line('Plate',String(state.wraps[modelID()].plate||'Temporary').replace(/[^a-zA-Z0-9 \u0900-\u097F-]/g,''))+line('Road permit','Verified'):line('Gross mass',Math.round(tr.mass13)+' kg')+line('Cargo',tr.loaded?payload9():'Empty')
 grid(p.name,details+line('Inspection','Cleared'),[['Continue','resume()']])
}
function hud15(){
 if(walking)return
 if(tr.check15&&abs(tr.v)<.25&&!tr.handling){
 show('action',true);$('action').textContent=tr.check15===82?'Show documents':'Weigh vehicle'
 }
 if(tr.hunger15>69)$('condition').innerHTML+='<br>Hunger '+Math.floor(tr.hunger15)+'% · Station'
 if(tr.request15&&tr.loaded&&!tr.handling&&!tr.trafficMsg){show('routeHint',true);$('routeHint').textContent='Stop requested · '+stopName(next9())}
}
function countdown15(id,e){
 const t=(tr.clock+id*3+(abs(e.dx)>abs(e.dz)?16:0))%28
 return Math.ceil((t<9?9:t<12?12:28)-t)
}
function reply15(){
 if(!state.audio||tr.clock<(tr.reply15||0))return
 let a=shuttles.find(a=>a.active&&dist8(a.x,a.z,tr.x,-tr.s)<37)
 if(a){tr.reply15=tr.clock+5;/* visual traffic response retained; no background horn */}
}
function flow15(a,i,e,id,dist,v,dt){
 if(a.path)return v
 if(a.fuel15){
 const f=a.fuel15;f.elapsed+=dt
 let p=clamp(f.elapsed/6,0,1)-clamp((f.elapsed-10)/6,0,1)
 p=p*p*(3-2*p)
 const nx=f.x+(f.tx-f.x)*p,nz=f.z+(f.tz-f.z)*p
 if(dist8(nx,nz,tr.x,-tr.s)<10){f.elapsed-=dt;a.brake=true;return -1}
 a.x=nx;a.z=nz
 a.m.position.set(a.x,ground8(a.x,a.z),a.z)
 a.speed=0;a.brake=true;a.blink=f.elapsed<8?-1:1
 if(f.elapsed>=16){a.fuel15=null;a.blink=0;a.served10=true}
 return -1
 }
 if(i>0&&i%4===2&&!a.served10&&dist<49&&dist>26&&!e.narrow){
 let l=lots.find(l=>l.id===id)
 if(l&&dist8(l.x,l.z,tr.x,-tr.s)>62){
 let tx=l.x-l.a*17,tz=l.z+Math.sign(l.z||1)*12
 if(!shuttles.some(b=>b.fuel15?.tx===tx&&b.fuel15?.tz===tz)){
 a.fuel15={tx,tz,x:a.x,z:a.z,elapsed:0};a.wait=0;return 0
 }
 }
 }
 if(i===0&&dist8(tr.x,-tr.s,a.x,a.z)<42)tr.yield15=tr.clock+.45
 if(signalHas57(id)&&dist<35&&dist>12&&(tr.clock+id*3)%28>=24)v=min(v,max(0,dist-19))
 if(tr.closed>=0&&tr.event15==='Accident'){
 let b=roads[tr.closed], [x,,z]=coords15(b,b.l*.5)
 if(dist8(x,z,a.x,a.z)<115)v*=.28
 if(paths8[id].some(q=>q[1]===b)&&dist<75)v*=.51
 }
 if(rush9()&&signalHas57(id)&&dist<82)v*=.78
 if(e.narrow)v=min(v,6)
 if(i===3||i===12)v=min(9,v)
 return v
}
function frame15(t,m){
 const r=tr,l=lots[r.goal],loading=r.handling>0
 police15.forEach((p,i)=>p.visible=!shuttles[i<2?3:12].far61&&(t%660<330)===!!(i%2))
 let near=lots.find(v=>dist8(v.x,v.z,r.x,-r.s)<102)
 queues15.forEach((p,i)=>{
 p.visible=!!near&&i<queueCount39(r,lots.indexOf(near))&&(!loading||near!==l||i/5<r.handling/2.6)
 if(!p.visible)return
 let x=near.x+near.a*7,z=near.z-4+i*1.42
 p.position.set(x,ground8(x,z),z);p.rotation.y=-near.a*pi/2+.12*sin(i+t*.002)
 })
 for(let {a,p} of bay15){
 p.visible=a.active&&a.park10&&a.wait>.55&&!a.fuel15&&dist8(a.x,a.z,r.x,-r.s)<98
 if(p.visible){
 const f=clamp((a.wait-.55)/4,0,1)
 p.position.copy(a.m.position).add(new V(-1.02-f*2,.43*(1-f),-specs[a.k].l*.31).applyAxisAngle(new V(0,1,0),a.m.rotation.y))
 p.rotation.y=a.m.rotation.y-pi/2;stride10(p,t*.012)
 }
 }
 if(loading&&!freight9())for(let [i,p] of riders10.entries()){
 const f=clamp((r.handling-.35*i)/1.96,0,1)
 p.position.y+=.13*sin(f*pi)
 }
 loading15.visible=loading&&freight9()
 if(loading15.visible){
 let f=clamp(1-r.handling/2.6,0,1);if(r.loaded)f=1-f
 loading15.position.copy(m.position).add(new V(0,0,car().l/2+5.1-2.67*f).applyAxisAngle(new V(0,1,0),r.yaw))
 loading15.rotation.y=r.yaw;crane15.position.y=.35+1.03*min(1,2*f)
 box11.position.set(0,crane15.position.y+.05,car().l/2+3.37-2.67*f)
 }
 rubble15.visible=r.closed>=0&&r.event15==='Landslide'
 crash9.visible=truck11.visible=r.closed>=0&&r.event15==='Accident'
 if(r.closed>=0){
 let e=roads[r.closed], [x,y,z]=coords15(e,e.l/2)
 rubble15.position.set(x,y,z);rubble15.rotation.y=e.angle
 crash9.position.set(x,y,z);crash9.rotation.y=e.angle+.65
 truck11.position.set(x+9*e.dx,y,z+9*e.dz);truck11.rotation.y=e.angle-.34
 }
}

;
// body20.js
// Sheet metal and glazing. All distances are in the local frame of the moving vehicle.
// Body rings, windows and lamps share the same rail, front crown and corner radii.
const rubber20=0x10171c, alloy20=0xc9d0d2, shadow20=0x1b272f
function dims20(i,bus,truck,van,pick,h){
 const vanRoof=i===0?.441:.53
 return {
 sill:bus?.315:truck?.658:pick?.416:.312,
 belt:bus?h*(i===8?.464:i===9?.50:.51):truck?h*(i===5?.522:.544):pick?1.115:i===0?1.237:1.277,
 top:bus?h-(i===9?.381:.372):truck?h-(i===5?.739:.536):pick?h-.148:h-vanRoof,
 rake:bus?(i===7?.464:i===1?.36:.227):truck?(i===2?.174:.249):pick?1.887:i===0?.892:.858,
 low:bus?.068:truck?.059:pick?1.19:i===0?.263:.225,
 cap:van?.145:pick?.156:bus?.072:.076,lip:van||pick?.834:1.11
 }
}
function surface20(col,fn,n,m=1){
 for(let j=0;j<n;j++)for(let k=0;k<m;k++){
  const t=j/n,u=(j+1)/n,v=k/m,w=(k+1)/m
  quad16(col,fn(t,v),fn(u,v),fn(u,w),fn(t,w))
 }
}
function ribbon20(col,fn,a,b,n=18){surface20(col,(t,k)=>fn(t,a+(b-a)*k),n)}
function run20(col,fn,width,n=14,depth=width){
 let prev=fn(0)
 for(let j=1;j<=n;j++){
  const p=fn(j/n);line16(col,prev,p,width,depth);prev=p
 }
}
function shell20(r,s,axles){
 const {i,c,bus,van,pick,truck,d,f,w,b,h,lip,low,rake,cap,belt,top,sill}=s,g=r.parts
 const edge=van?.199:bus?.247:truck?.156:.194
 const hood=pick?.97:van?1.071:belt-.084
 // The deck now tapers under the doors and swells above the shoulder crease.
 const core=[
  [lip,w-.014,f+.019,b-.027],
  [lip+.04,w-.006,f+.008,b-.018],
  [hood-.025,w-.004,f+.002,b-.009],
  [hood,w,f+.003,b-.008],
  [hood+(belt-hood)*.4,w+.002,f+low*.246,b-.009],
  [belt-.029,w-.001,f+low*.829,b-.018],
  [belt,w-.012,f+low,b-.031]
 ]
 loft16(c,core,edge,.104)
 const lower=van&&i===0?0x3c4449:pick?0x2e3438:truck?0x252b2e:c
 loft16(lower,[[sill,w-.094,f+.036,f+.551],[sill+.066,w-.039,f-.032,f+.55],
  [sill+.105,w-.018,f-.035,f+.552],[lip-.033,w-.007,f-.016,f+.553],[lip,w-.014,f+.019,f+.551]],edge,.108)
 if(bus||van)loft16(c,[[sill,w-.07,d-.61,d-.045],[sill+.147,w-.023,d-.61,d+.013],[lip,w-.014,d-.61,d-.027]],.174,.046)
 const arches=axles.filter(([z])=>z<b).sort((a,b)=>a[0]-b[0])
 for(const a of [-1,1]){
  let last=f+.313
  // Wrap the bumper round to a vertical panel joint, clear of the wheel well.
  if(!bus&&i!==10){
   const side=(u,v)=>[a*(w-.004+.014*sin(v*pi)),sill+v*(lip-sill),f+.242+.286*u]
   surface20(lower,side,1,6)
   run20(rubber20,t=>side(1,t),.009,6,.013)
  }
  function sillSection(z,Z){
   if(Z-z<.01)return
   const rows=[[sill,.069],[sill+.041,.033],[sill+.078,.022],[lip-.052,.006],[lip,.014]]
   for(let j=1;j<rows.length;j++){
    let [y,x]=rows[j-1],[Y,X]=rows[j]
    quad16(c,[a*(w-x),y,z],[a*(w-x),y,Z],[a*(w-X),Y,Z],[a*(w-X),Y,z])
   }
  }
  for(let [z,R] of arches){
   const rad=R+.048
   sillSection(last,z-rad)
   const ar=(u,extra,x)=>[a*(w+x),R+(rad+extra)*sin(pi*u),z+(rad+extra)*cos(pi*u)]
   for(let k=0;k<30;k++){
    let u=k/30,v=(k+1)/30,p=ar(u,0,-.015),q=ar(v,0,-.015)
    quad16(c,p,q,[a*(w-.014),lip,q[2]],[a*(w-.014),lip,p[2]])
    quad16(0x121418,ar(u,0,.018),ar(v,0,.018),ar(v,0,-.31),ar(u,0,-.31))
    quad16(pick||truck?rubber20:c,ar(u,0,.018),ar(v,0,.018),ar(v,.038,.032),ar(u,.038,.032))
    quad16(truck?0x374348:c,ar(u,.038,.032),ar(v,.038,.032),ar(v,.088,-.013),ar(u,.088,-.013))
   }
   last=z+rad
  }
  sillSection(last,b-.249)
 }
 let rise=h-top
 loft16(c,[[top,w-cap*.6,f+rake,b-.07],[top+.14*rise,w-cap*.62,f+rake+.016,b-.076],
  [top+.22*rise,w-cap*.62,f+rake+.026,b-.081],[top+.32*rise,w-cap*.73,f+rake+.042,b-.093],
  [top+.68*rise,w-cap*.89,f+rake+(truck&&i===5?.35:.127),b-.127],
  [top+.856*rise,w-cap-.017,f+rake+(truck&&i===5?.53:.198),b-.181],
  [h-.014,w-cap-.097,f+rake+(truck&&i===5?.71:.289),b-.26],
  [h,w-cap-.281,f+rake+(truck&&i===5?.87:.475),b-.39]],edge,.077)
 r.shell=mesh16(g,'paint12')
 soften18(r.shell.geometry);r.original=r.shell.geometry.attributes.position.array.slice()
 // The front glass has a bow and a return toward each A-pillar.
 const brow=bus?.176:van?.129:.116, curve=bus?.088:van?.061:.024
 const wind=s.wind=(u,v,e=0)=>{
  const side=w-.012-v*(cap*.6-.012), U=u*u
  return [u*(side-brow*.71),belt+(top-belt)*v+(bus?.055:.016)*(1-U)*(1-v),
    f+low+(rake-low)*v-.115+.033*v+U*.081+U*U*brow*.568-curve*sin(pi*v)+e]
 }
 for(let a of [-1,1]){
  const side=(z,v,x=0)=>[a*(w-.012-(cap*.6-.012)*v+x),belt+v*(top-belt),z]
  const seam=v=>f+low+(rake-low)*v+.202-curve*sin(pi*v)
  // Curved return, with a separate rubber seal and a continuous folded pillar.
  surface20(bus?0x152532:c,(u,v)=>{
   const p=wind(a,v),end=side(seam(v),v)
   return [p[0]+(end[0]-p[0])*sin(u*pi*.5),p[1],p[2]+(end[2]-p[2])*(1-cos(u*pi*.5))]
  },7,9)
  const barZ=bus?f+1.616:truck?f+1.784:pick?f+2.26:f+1.595
  const back=b-(truck?.246:van?.263:pick?.188:.221)
  const count=bus?Math.max(4,Math.round((back-barZ)/1.43)):truck?0:pick||i===10?1:i===0?3:2
  const stops=[barZ]
  for(let k=1;k<=count;k++)stops.push(barZ+(back-barZ)*k/count)
  const edgeZ=truck?barZ:back
  surface20(c,(t,v)=>side(edgeZ+(b-.1-edgeZ)*t,v),1)
  surface20(c,(t,v)=>side(b-.099+.06*t,v,-t*.093),1)
  for(let j=0;j<stops.length;j++){
   const z=stops[j-1],Z=stops[j],blind=(i===10&&j===1),corner=j===0||j===count
   const bounds=(v,k)=>{
    const start=j?z:seam(v)
    const lo=(van&&j?.069:bus?.041:.064),hi=1-(van?.072:bus?.052:.071)
    const E=clamp((v-lo)/(hi-lo),0,1)
    const radius=van?.112:bus?.071:.068
    const inset=radius*(1-sqrt(1-clamp(1-min(E,1-E)*8,0,1)**2))
    const pillar=j?bus?.033:van?.031:.049:bus?.031:.067
    const cut=(van&&j===count?.236:bus&&i!==8&&j===count?.116:0)*(1-E)
    return k?Z-pillar-inset-cut:start+pillar+inset
   }
   const frame=bus||van&&j&&i!==10?rubber20:c
   if(blind){
    surface20(c,(u,v)=>side(z+(Z-z)*u,v),1)
    for(let y of [.11,.88])line16(0xa8aaa5,side(z+.172,y,.009),side(Z-.15,y,.009),.012)
    continue
   }
   const base=van&&j?.069:bus?.041:.064,high=1-(van?.072:bus?.052:.071)
   const at=(u,v,off=0)=>side(bounds(v,0)*(1-u)+bounds(v,1)*u,v,off)
   const left=v=>j?z:seam(v)
   const span=(u,v)=>side(left(v)*(1-u)+Z*u,v)
   for(const [y,Y] of [[0,base],[high,1]])surface20(frame,(u,v)=>span(u,y+v*(Y-y)),1)
   for(let k=0;k<12;k++){
    const v=base+(high-base)*k/12,V=base+(high-base)*(k+1)/12
    quad16(frame,side(left(v),v),at(0,v),at(0,V),side(left(V),V))
    quad16(frame,at(1,v),side(Z,v),side(Z,V),at(1,V))
    for(let m of [0,1])quad16(rubber20,at(m,v),at(m,V),at(m,V,-.021),at(m,v,-.021))
   }
   for(let y of [base,high])quad16(rubber20,at(0,y),at(1,y),at(1,y,-.021),at(0,y,-.021))
   mesh16(g,frame===c?'paint12':'')
   const glass=(u,t)=>at(u,base+(high-base)*t,-.017+.013*sin(pi*u)*sin(pi*t))
   surface20(j===0?0x344d58:bus?0x233d4b:0x1c303a,glass,4,12)
   if(!j&&a===1){
    const pane=r.window22=mesh16(r.body,'glass')
    pane.userData.belt=belt;pane.userData.top=top
   }else mesh16(g,'glass')
   if(j===0||van&&j>0||bus&&i!==8){
    let x=j?(.47+(j%2)*.072):truck?.212:.28
    if(j||truck)line16(rubber20,at(x,base),at(x,high),van?.025:.04)
    if(bus&&j){
     line16(0x12202b,at(.001,.712),at(.999,.712),.035)
     line16(0x8c9999,at(.02,.726),at(.98,.726),.008)
    }
    if(j&&!pick){
     for(let k=0;k<(bus?7:4);k++){
      const pt=(v,x)=>at(.043+k*.016+x+.021*cos(v*5.8),v,-.088-.014*(k%2))
      quad16(k%2?(i===7?0x9c603a:0xac8161):(i===7?0x633c31:0x684839),pt(.09,0),pt(.91,0),pt(.91,.023),pt(.09,.019))
     }
    }
   }
   if(!j||van){
    line16(0x20292c,at(.03,high,.018),at(.97,high,.018),.029,.04)
    line16(0x758187,at(.03,high-.022,.013),at(.97,high-.022,.013),.008)
   }
  }
  const y=belt-.117
  box(0x19232b,a*(w+.008),y,barZ-.179,.029,.068,.204)
  box(alloy20,a*(w+.027),y+.009,barZ-.179,.03,.032,.161)
  line16(0x27343a,[a*(w+.002),belt-.018,barZ],[a*(w+.002),lip+.016,barZ],.009)
  box(rubber20,a*(w-.009),belt-.003,(f+low+.215+b-.136)/2,.024,.031,b-.136-(f+low+.215))
 }
 mesh16(g)
 surface20(0x284250,wind,28,10)
 // A dark sun tint bleeds into the clear glass under the ceramic border.
 let gm=mesh16(g,'glass')
 soften18(gm.geometry)
 for(let [a,b] of [[.001,.052],[.933,1]])ribbon20(0x0c161c,(t,v)=>wind(t*2-1,v,-.006),a,b,26)
 for(let a of [-1,1]){
  surface20(rubber20,(t,v)=>wind(a*(.968+.035*t),v,-.007),2,10)
  const at=(t,v)=>wind(a*(.077+t*(bus?.793:.769)),v,-.028)
  run20(0x1b2529,t=>at(t,.103+.025*t),.023,11)
  run20(0x1b2529,t=>at(.094+.397*t,.018+.096*t),.018,7)
  run20(0x677175,t=>at(t,.124+.025*t),.006,11)
  bead12(0x1f2427,...at(.094,.034),.061,.054,.039)
 }
 if(truck)run20(0x20313a,t=>wind(0,t,-.012),.044,10)
 box(0x202629,0,belt-.034,f+low+.35,2*w-.264,.094,.747)
 mesh16(g)
}
// Sections across the nose carry glass, headlamp castings and pressed grilles.
function face20(g,s){
 const {c,i,bus,truck,van,pick,w,h,belt,top,rake,low,f,wind,accent,sill,custom}=s
 const steel=alloy20,ink=rubber20,pale=0xe7eff0,gold=0xf3b142
 const grille23=designs23[modelID()][3]
 const plate=custom.plate||'बा २ ख '+(2641+modelID()*303)
 const route=custom.sign11||(i===9?'SCHOOL BUS':i===8?'नगर यातायात':i===7?'पोखरा   •   काठमाडौँ':truck?'शुभ यात्रा':'काठमाडौँ   •   पोखरा')
 const crest=bus?.134:truck?.126:.125
 const nose=(x,y,offset=0)=>[x,y,f-crest+.095*(x/w)**2+.072*(x/w)**8-offset]
 const center=(y,span,thick,col,depth=0,camber=0)=>ribbon20(col,(t,v)=>nose((2*t-1)*span,y+v+camber*(2*t-1)**2,depth),-thick/2,thick/2,22)
 const t=bus?1.028:truck?1.194:pick?.902:.867
 const gw=(bus?w*.569:truck?w*.645:pick?w*.46:w*.449)*[1,.93,1.13,1.07,1.04][grille23]
 const gh=truck?.617:bus?.444:pick?.337:.219
 const reach=(v)=>gw*(bus?.774+.226*v:truck?.985:van?.949+.051*v:.934+.066*v)
 const fan=(u,v,z=0)=>nose((u*2-1)*reach(v),t+(v-.5)*gh+(bus?.095:0)*(u*2-1)**2,.026+z)
 surface20(grille23===4?c:0x10171a,fan,22,2)
 if(grille23===1||grille23===3)for(let j=0;j<11;j++){let u=(j+.5)/11;line16(grille23===1?steel:0x697176,fan(u,.03,.021),fan(u,.96,.021),grille23===1?.042:.022)}
 for(let j=0;j<(grille23===4?0:truck?15:9);j++){
  const u=(j+.5)/(truck?15:9)
  line16(0x354045,fan(u,.05,.003),fan(u,.98,.003),.014)
 }
 for(let [v,V] of [[-.022,.023],[.968,1.037]]){
  ribbon20(bus?steel:shadow20,(u,y)=>fan(u,y,.018),v,V)
 }
 for(let j=0;j<(grille23===1||grille23===4?0:grille23===2?2:truck?6:bus?3:van?2:4);j++){
  const y=grille23===2?.24+.43*j:truck?.12+.15*j:bus?.16+.315*j:van?.23+.579*j:.109+j*.236
  ribbon20(j%2&&truck&&i!==2?0x55636a:steel,(u,v)=>fan(u,v,.023),y,y+(bus?.109:van?.159:.044),22)
  ribbon20(0xf9f4dd,(u,v)=>fan(u,v,.025),y+.012,y+.028,22)
 }
 // Body-coloured bridging surface between the compound glass and the upper grille.
 const shoulder=(u,v)=>{
  const a=(u*2-1),P=wind(a,0,.011),Q=nose(a*(w-.146),bus?1.243:truck?1.521:pick?1.039:.997,.006)
  return [P[0]*v+Q[0]*(1-v),Q[1]*(1-v)+P[1]*v+.021*sin(v*pi),P[2]*v+Q[2]*(1-v)-.025*sin(pi*v)]
 }
 surface20(bus?0x11212a:c,shoulder,28,5)
 mesh16(g,bus?'':'paint12')
 if(bus){
  const detail=(t,y)=>{let p=shoulder(t,y);p[2]-=.021;return p}
  ribbon20(c,detail,0,.38,24)
  ribbon20(steel,detail,.37,.425,24)
  ribbon20(0x132431,detail,.45,.53,24)
  ribbon20(accent,detail,.545,.561,24)
  ribbon20(0x0c1822,(t,v)=>wind(t*1.98-.99,v,-.009),.817,.998,32)
  label(g,route,1.712,.187,0,top-.176,wind(0,.885,-.071)[2],'#0b151e','#ffeaba',pi)
  center(.692,.583,.099,ink,.061,.004)
 }else if(truck){
  label(g,route,1.536,.169,0,top+.195,f+rake-.148,'#102534','#ffdc75',pi)
  for(let y of [1.505,belt-.028])center(y,w-.131,.029,steel,.013)
  center(belt-.097,w-.12,.079,i===2?0x0a5c68:ink,.017)
  center(belt-.076,w-.12,.018,0xf7cb62,.019)
  if(i===5){
   for(let a of [-1,1]){
    const start=[a*(w-.065),top,f+1.5]
    line16(c,start,[a*(w-.103),h+.284,f+2.34],.095,.664)
   }
   loft16(c,[[h-.06,w-.205,f+.71,f+2.18],[h+.286,w-.24,f+1.448,f+2.379],[h+.346,w-.279,f+1.66,f+2.33]],.156,.037)
  }
 }else{
  center(1.005,gw+.104,.032,steel,.032,.017)
  center(1.04,w-.205,.008,0x4f565a,.016,.014)
  if(i===0)box(ink,0,top+.134,f+rake-.022,1.259,.151,.126)
  if(i===0)label(g,route,1.243,.143,0,top+.134,f+rake-.092,'#1b2932','#f8e4a5',pi)
  if(pick){
   for(let a of [-1,1])line16(0x25353b,[a*.67,1.047,f+.054],[a*.811,belt+.003,f+1.169],.013)
  }
 }
 // A recessed cooling duct, split bumper, licence-plate recess and a stainless stone guard.
 const by=truck?.55:bus?.528:pick?.583:.574
 const apron=truck?.205:.157
 if(truck)loft16(i===2?0x096165:shadow20,[[.393,w-.06,f-.096,f+.329],[.46,w-.006,f-.15,f+.317],[.68,w-.01,f-.15,f+.337],[.716,w-.041,f-.11,f+.314]],.15,.087)
 if(!truck){
  center(by-.007,bus?.556:.467,apron+.018,ink,.054)
  for(let j=-1;j<=1;j++)center(by+j*.046,bus?.542:.437,.013,0x646c70,.063)
  center(sill+.058,w-.143,.059,ink,.035,.058)
  center(sill+.098,w-.136,.014,steel,.037,.05)
 }
 const pz=f-(truck?.249:.207)
 box(ink,0,by,pz+.005,.589,.188,.041)
 label(g,plate,.543,.146,0,by,pz-.018,'#951a22','#fff',pi)
 // Split-lens lighting, scalloped castings, corner turn signal and fog reflector.
 for(let a of [-1,1]){
  const origin=bus?gw+.01:truck?gw+.033:gw+.031
  const end=w-.057
  const at=(u,v,o=0)=>{
   const x=a*(origin+(end-origin)*u)
   const bottom=bus?.768-.014*sin(pi*u):truck?.742:pick?.786:.786
   const upper=bus?.981+.301*u**1.73:truck?1.003:pick?1.016+.075*u:1.003+.057*u
   return nose(x,bottom+(upper-bottom)*v,.041+o-.056*u**6)
  }
  surface20(ink,at,12,2)
  lightPatch21(s,truck||i===9?1:0,(u,v)=>at(.021+.956*u,.068+.856*v,.025+.004*sin(pi*u)))
  surface20(bus?0x344450:0xa9b5b9,(u,v)=>at(.043+.907*u,.063+.852*v,.007),10,2)
  for(let y of [.035,.918])ribbon20(steel,(u,v)=>at(u,v,.019),y,y+.047)
  if(bus){
   ribbon20(0xe5f6ff,(u,v)=>at(u,v,.034),.758,.827)
   ribbon20(accent,(u,v)=>at(u,v,.034),1.019,1.092)
  }
  const focal=truck?.865:bus?.867:.89
  for(let j=0;j<2;j++){
   const u=j?.616:.265,pt=at(u,.5,.019)
   const x=pt[0],z=pt[2],y=focal+(j&&bus?.044:j&&van?.011:0),D=(end-origin)*(truck?.419:bus?.309:.32)
   for(let [f,r,col] of [[0,1,0x111c28],[.006,.89,steel],[.009,.748,0x475860],[.012,.60,0x89a7b3],[.015,.465,0xeaf4ed]]){
    part(cyl,col,x,y,z-f,D*r,.018,D*r,0,0,pi/2)
   }
   bead12(0xf7fcff,x-D*.091,y+D*.126,z-.028,D*.238,D*.114,.014)
  }
  surface20(0xf89c38,(u,v)=>at(.828+.147*u,.102+.68*v,.021),5)
  for(let j=0;j<4;j++)line16(0xffca6b,at(.851,.19+.154*j,.024),at(.977,.19+.154*j,.024),.007)
  for(let j=0;j<4;j++){
   const y=truck?.419+.078*j:bus?.46+.057*j:.441+.043*j
   if(truck){
    let x=a*(w-.417+j*.094)
    box(j%2?0xf7eadd:0xdf452d,x,.547,pz+.029,.077,.174,.023,a*.35)
   }else{
    line16(ink,nose(a*(w-.445),y,.044),nose(a*(w-.129),y+.02,.056),.069)
   }
  }
  const x=a*(w-.259),y=truck?.542:bus?.551:.511,z=truck?pz-.006:nose(x,y,.075)[2]
  for(let [j,col] of [ink,alloy20,0xffedc5].entries())part(cyl,col,x,y,z-j*.009,.153-.032*j,.026,.153-.032*j,0,0,pi/2)
  if(truck){
   for(let j=0;j<4;j++)line16(j===0?gold:steel,nose(a*.818,1.108+j*.081,.019),nose(a*(w-.123),1.108+j*.081,.021),.018)
   for(let j=0;j<2;j++){
    const y=.461+.172*j
    box(rubber20,a*(w-.092),y,f+2.104,.241,.058,.6)
    for(let k=0;k<4;k++)box(steel,a*(w-.171+k*.061),y+.031,f+2.104,.029,.013,.586)
   }
  }
  if(i===0){
   // A pair of stainless bars curls back into the lower bumper.
   for(let j=0;j<2;j++){
    const y=.398+j*.161
    run20(steel,t=>[a*(.334+t*(w-.405)),y+.03*t*t,f-.278+.206*t**6],.041,11)
   }
   line16(0x323a3d,[a*.369,.339,f-.275],[a*.402,.768,f-.256],.072,.054)
  }
 }
 if(i===0)for(let a of [-1,1])line16(steel,[a*.345,.398,f-.277],[a*.358,.398,f-.019],.042)
 if(i===0)run20(steel,t=>[(2*t-1)*.403,.766-.032*(2*t-1)**6,f-.252],.038,16)
 if(truck&&i===2)label(g,'हिमाल',.441,.124,0,t,f-.214,'#144046','#fff7dd',pi)
 else {
  const y=bus?1.383:van?1.018:t,z=bus?shoulder(.5,.37)[2]-.045:f-.189
  bead12(steel,0,y,z,.162,.127,.032)
  bead12(ink,0,y,z-.012,.136,.098,.027)
  for(let a of [-1,1])line16(steel,[0,y-.021,z-.029],[a*.041,y+.022,z-.029],.014)
 }
 mesh16(g,'chrome12')
}
function mirrors20(g,s){
 const {w,f,top,belt,bus,truck,van,pick,c,rake,low,i}=s
 for(let a of [-1,1]){
  const x=a*(w+(bus?.28:truck?.217:.161)), y=bus?top-.506:truck?belt+.364:belt+.173,z=f+(bus?-.146:truck?.293:low+.204)
  const W=bus?.246:truck?.228:.204,H=bus?.62:truck?.464:.275,D=bus?.109:.083
  if(bus){
   const arm=t=>[a*(w-.12+.4*(1-(1-t)**2)),top+.051-t**3*.331,f+rake+.275-(rake+.423)*(1-(1-t)**2.6)]
   const arc=new T.CatmullRomCurve3(Array.from({length:11},(_,i)=>new V(...arm(i/10))))
   const duct=new T.TubeGeometry(arc,22,.062,10,false)
   part(duct,i===9?rubber20:c,0,0,0,1,1,1)
   duct.dispose()
   bead12(rubber20,...arm(.011),.167,.137,.177)
   bead12(0x27353c,...arm(.963),.135,.13,.142)
  }else if(truck){
   for(let j of [-1,1]){
    const attach=[a*(w-.033),y+j*.434,z+.088],arm=[x,y+j*.3,z]
    line16(0x283338,attach,arm,.03)
    line16(0x283338,arm,[x,y,z],.03)
   }
  }else {
   line16(rubber20,[a*(w-.073),belt+.076,z+.027],[x,y-.087,z],.057,.081)
  }
  if(pick){
   box(0x303639,a*(w-.014),.389,f+2.312,.187,.084,1.488)
   for(let j=0;j<4;j++)box(alloy20,a*(w-.039+j*.033),.434,f+2.291,.017,.012,1.39)
  }
  const shade=truck||pick?0x232c32:c
  const rows=[[-.5,.62],[-.456,.855],[-.373,.989],[.301,1],[.441,.893],[.5,.51]]
  for(let j=1;j<rows.length;j++){
   const point=(u,k)=>[x+W*.5*rows[k][1]*cos(2*pi*u),y+H*rows[k][0],z+D*rows[k][1]*sin(2*pi*u)]
   surface20(j===1?rubber20:shade,(u,v)=>point(u,j-1+v),12)
  }
  rounded16(rubber20,x,y,z+D,W,H,.052)
  rounded16(0x8cabb4,x,y,z+D+.004,W-.031,H-.047,.038)
  if(bus||truck)box(shadow20,x,y-H*.216,z+D+.009,W-.021,.015,.009)
  if(bus||van)box(0xffc65a,x,y-.012,z-D,.168,.017,.012)
 }
 const mirrorGroup=mesh16(rig16.body,'paint12');rig16.mirror22=mirrorGroup
 if(bus)soften18(mirrorGroup.geometry)
}
function structure20(r,s){
 const {c,w,i,gold=0xf9bd4e,truck,van,bus,pick,top,low,rake,h,accent,lip,d,f,b,belt,sill}=s,g=r.parts
 const iron=0x243038,silver=0xbcc5c7
 if(truck){
  const bright=i===2?0x086667:0x162c3a
  const brow=(u,y)=>[(u*2-1)*(w+.03),top+.058+y+.023*(2*u-1)**2,f+rake-.308+.156*(u*2-1)**4]
  ribbon20(bright,brow,-.092,.076)
  ribbon20(0xecb438,brow,-.09,-.067)
  surface20(bright,(u,k)=>{let a=brow(u,.077);a[2]+=k*.46;a[1]+=k*.03;return a},24)
  for(let j=-8;j<=8;j++){
   const u=.5+j*.056
   let p=brow(u,-.171);p[2]-=.012
   quad16([0x259791,0xffae34,0xe3dfd2,0xce412b][(8+j)%4],brow(u-.027,-.089),brow(u+.027,-.089),p,p)
   if(!(j%2)){let a=brow(u,.003);a[2]-=.008;bead12(gold,...a,.096,.041,.045)}
  }
  for(const a of [-1,1]){
   box(bright,a*(w+.014),belt-.211,f+1.22,.021,.236,1.984)
   for(let j=0;j<3;j++)box([gold,0xeae4d2,0xdf511d][j],a*(w+.029),belt-.297+j*.066,f+.933,.016,.027,1.418)
   for(let j=0;j<3;j++)box(0xe7dfcb,a*(w+.035),belt-.204,f+1.751+j*.127,.016,.149,.049,0,0,-.5)
   for(let k=0;k<2;k++)box(silver,a*(w+.041),2.176,b-.378+k*.127,.03,.853,.025)
   line16(silver,[a*(w+.08),.727,b-.192],[a*(w+.08),1.49,b-.192],.028)
   if(i!==5){
    const Z=r.rollers.filter(e=>e.a===a&&e.z>0).map(e=>e.z)
    let lo=min(...Z)-.568,hi=max(...Z)+.568
    box(iron,a*(w-.191),1.073,(hi+lo)/2,.47,.078,hi-lo)
    for(let y of [.973,1.012])box(silver,a*(w+.023),y,(hi+lo)/2,.043,.019,hi-lo)
    for(let dz of [lo,hi])box(0x25272a,a*(w-.17),.75,dz,.415,.625,.046)
   }
  }
 }
 if(bus||van){
  for(let a of [-1,1]){
   const scale=bus?1:.75, start=bus?f+1.534:f+.318
   const line=(t,y)=>{
    let z=start+t*(d-start-.188)
    let H=bus?(1.422-.723*Math.sin(t*pi*1.08+.214)**2+.15*t):(.906-.141*sin(t*pi*1.461))
    return [a*(w+.025),H+y*scale,z]
   }
   for(let [n,m,col] of [[-.124,-.097,0x112835],[-.084,-.045,accent],[-.023,.113,bus?(i===7?0xdbbd86:0xe6e4db):0x173449],[.129,.154,accent]])ribbon20(col,line,n,m,52)
  }
 }
 mesh16(g,'chrome12')
}

// Driven hubs have two tyres. Keep the inner shoulder and bead in the same batch as the tread.
function inner20(side,R){
 const profile=[[.44,.16],[.8,.16],[.955,.186],[1,.212],[1,.387],[.945,.414],[.73,.429],[.45,.414]]
 for(let j=1;j<profile.length;j++){
  surface20(j===7?0x45484b:j===4?0x121418:0x1a1e21,(t,v)=>{
   let [r,u]=profile[j-1+v]
   return [-side*u,r*R*cos(2*t*pi),r*R*sin(2*t*pi)]
  },32)
 }
 for(let k=0;k<32;k++){
  let t=k*pi/16
  box(0x27292a,-side*.306,R*.995*cos(t),R*.995*sin(t),.17,.011,R*.121,0,.1,t)
 }
}
function frame20(r,s){
 const {truck,bus,pick,van,w,d,b,top,belt,c,i,accent,f}=s
 const iron=0x252e34,g=r.parts
 const dual=truck||bus
 let back=r.rollers.filter(o=>o.a===1&&o.z>0).map(o=>o.z)
 if(dual){
  for(const z of back){
   bead12(iron,0,.481,z,.52,.478,.48)
   for(let a of [-1,1]){
    const x=a*(w-.536)
    for(let k=0;k<3;k++){
     let len=.64-.082*k
     run20(0x323a3c,t=>[x,.555+.021*k+.131*(2*t-1)**2,z+(2*t-1)*len],.023,8,.078)
    }
    for(let M of [-1,1])box(0x222528,x,.651,z+M*.176,.121,.19,.037)
   }
  }
  for(let a of [-1,1])for(let z of back)box(iron,a*(w-.425),.651,z,.053,.264,.38)
 }
 if(truck&&i!==5){
  // Under-run guard, pressure reservoirs and the spare carried flat beneath the body.
  const mid=back.reduce((lo,z)=>min(lo,z),d)-.83
  if(mid>b+1.62){
   const length=mid-b-1.62
   for(let a of [-1,1])for(let y of [.509,.722])box(alloy20,a*(w-.096),y,mid-length*.5,.068,.057,length)
   for(let a of [-1,1])part(cyl,iron,a*(w-.38),.718,mid-length*.48,.32,length*.91,.32,0,0,pi/2)
  }
  part(cyl,0x1d2124,0,.697,d-.669,.935,.239,.935)
  part(cyl,0x4f585d,0,.57,d-.669,.508,.063,.508)
  for(let a of [-1,1])box(iron,a*.371,.577,d-.669,.053,.082,.89)
 }
 if(bus||van){
  // Pressed tail panel, louvres, curved shoulder trims, and prismatic rear lamp lenses.
  const backAt=(t,y,off=.126)=>[(t*2-1)*w*.914,y,d+off-.097*(t*2-1)**6]
  for(let a of [-1,1]){
   let X=a*(w-.159),Y=bus?1.19:.945,H=bus?.824:.615
   for(let k=-1;k<=1;k++){
    const y=Y+H*k*.32
    for(let n=-2;n<=2;n++)box([0xff4831,0xfefcf2,0xffbb52][k+1],X,y+n*H*.044,d+.12,.137,.01,.008)
    box(0x25191c,X+a*.074,y,d+.12,.009,H*.263,.009)
   }
   box(0xe3e5e6,X-a*.096,Y,d+.117,.012,H+.033,.014)
   if(van){
    box(0x283538,a*(w-.267),.843,d+.091,.009,.711,.021)
    box(0x273037,a*.602,.47,d+.136,.25,.039,.016)
   }
   if(i===0){
    box(iron,a*.725,top+.194,d-.086,.057,.031,.214)
    box(iron,a*.725,top+.132,d+.013,.049,.132,.027)
   }
  }
  if(bus){
   rounded16(0x152025,0,1.022,d+.109,1.49,.531,.073)
   for(let j=0;j<8;j++){
    const y=.811+.061*j
    box(0x435057,0,y,d+.119,1.412,.028,.016)
    box(0x829092,0,y+.011,d+.13,1.408,.007,.008)
   }
   for(let x of [-.448,.448])box(0x17232b,x,1.017,d+.13,.023,.469,.015)
   const sweep=(t,y)=>backAt(t,1.384+y+.327*(t*2-1)**2,.133)
   if(!state.art11&&i!==8&&i!==9){
    ribbon20(0x202f3a,sweep,-.052,.031,36)
    ribbon20(accent,sweep,.034,.067,36)
    ribbon20(alloy20,sweep,.072,.092,36)
   }
   for(let a of [-1,1])box(0x5a6263,a*.555,.556,d+.117,.334,.026,.033)
  }else{
   const strip=(t,y)=>backAt(.11+.78*t,y+.032*(2*t-1)**2,.122)
   ribbon20(0x30373e,strip,.498,.522)
   ribbon20(alloy20,strip,.53,.548)
  }
  // Roof presses stop at the air conditioner or luggage rack.
  for(let j=-2;j<=2;j++)for(let a of [-1,1]){
   let z=bus?(a<0?-d*.5-.915:d*.5+1.014):a*.77
   let size=bus?d-2.91:1.498
   box(c,.238*j,s.h+.007,z,.047,.017,size)
  }
  // Dedicated low side mouldings between the axles.
  const z0=min(...r.rollers.map(v=>v.z))+(bus?.59:.478),z1=min(...back)-(bus?.59:.478)
  for(let a of [-1,1]){
   const width=z1-z0
   box(iron,a*(w-.011),.462,(z0+z1)/2,.04,.071,width)
   box(alloy20,a*(w+.011),.474,(z0+z1)/2,.016,.017,width-.035)
  }
 }
 mesh16(g,'chrome12')
 // A single soft contact patch mesh follows the chassis. The transparent margin fades into the road.
 const geom=new T.BufferGeometry(),ps=[],uv=[]
 for(const {hub,R,z} of r.rollers){
  const x=hub.position.x*(dual&&z>0?.912:1),W=dual&&z>0?.566:.36,D=R*1.082
  for(let [u,v] of [[0,0],[0,1],[1,1],[0,0],[1,1],[1,0]]){
   ps.push(x+(2*u-1)*W,.047,z+(2*v-1)*D);uv.push(u,v)
  }
 }
 geom.setAttribute('position',new T.Float32BufferAttribute(ps,3))
 geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 if(!contactMaterial20){
  const shade=new T.MeshBasicMaterial({map:softShadow,transparent:true,opacity:.92,color:0x07090b,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1})
  shade.userData.shared12=true
  contactMaterial20=shade
 }
 r.contact20=new T.Mesh(geom,contactMaterial20);r.contact20.renderOrder=-1;r.body.add(r.contact20)
}
let contactMaterial20

;
// fleet16.js
// Coach builder. Dimensions use metres, with the front at negative Z.
let rig16
const black16=0x161c21,chrome16=0xc5cdd2,seal16=0x0b1117,red16=0xb8161d
function quad16(c,a,b,d,e){
 color.set(c);for(let p of [a,b,d,a,d,e])point(...p)
}
function mesh16(parent,kind=''){
 const m=batch(parent)
 if(!m)return
 if(kind==='glass'){
 const glass=glass16()
 m.material=glass
 }else{
 if(kind)m.userData[kind]=true
 m.castShadow=m.receiveShadow=true
 }
 return m
}
let glazing16
function glass16(){
 if(!glazing16){
 glazing16=new T.MeshStandardMaterial({vertexColors:true,metalness:.32,roughness:.17,side:T.DoubleSide,envMap:custom12.probe||env,envMapIntensity:.76,transparent:true,opacity:.69,depthWrite:false})
 glaze18(glazing16);glazing16.forceSinglePass=true;glazing16.userData.shared12=true
 }
 return glazing16
}
function group16(parent,x=0,y=0,z=0){
 const g=new T.Group();parent.add(g);g.position.set(x,y,z);return g
}
// Horizontal sections with radiused corners and crowned front and rear faces.
function loft16(c,rows,r=.17,bow=.062){
 function ring([y,w,f,b]){
 let p=[],R=min(r,w*.48,(b-f)*.42)
 for(let [sx,sz,start] of [[1,-1,-pi/2],[1,1,0],[-1,1,pi/2],[-1,-1,pi]]){
 for(let j=0;j<=10;j++){
 let a=start+pi*j/20
 p.push([sx*(w-R)+R*cos(a),y,(sz<0?f+R:b-R)+R*sin(a)])
 }
 if(sx===sz)for(let j=1;j<12;j++){
 let u=j/6-1;p.push([-sx*u*(w-R),y,(sz<0?f:b)+sz*bow*(1-u*u)])
 }
 }
 return p
 }
 let lower
 for(let row of rows){
 let p=ring(row)
 for(let j=0;j<p.length;j++){
 let k=(j+1)%p.length
 if(lower)quad16(c,lower[j],p[j],p[k],lower[k])
 if(row===rows[0]||row===rows[rows.length-1]){
 let centre=[0,row[0],(row[2]+row[3])/2]
 color.set(c);for(let v of [p[j],p[k],centre])point(...v)
 }
 }
 lower=p
 }
}
function line16(c,p,q,width,depth=width){
 const a=new V(...p),b=new V(...q),mid=a.clone().lerp(b,.5)
 const rot=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new V(0,1,0),b.clone().sub(a).normalize()))
 box(c,mid.x,mid.y,mid.z,width,a.distanceTo(b),depth,rot.z,rot.y,rot.x)
}
function rounded16(c,x,y,z,w,h,r,axis=0){
 let prev
 for(let i=0;i<=24;i++){
 let k=i%24,a=k*pi/12,j=Math.floor(k/6)
 let u=(j===0||j===3?1:-1)*(w*.5-r)+r*cos(a),v=(j<2?1:-1)*(h*.5-r)+r*sin(a)
 let next=[x+(axis?0:u),y+v,z+(axis?u:0)]
 if(prev){color.set(c);point(x,y,z);point(...prev);point(...next)}
 prev=next
 }
}
function wheel16(g,side,R,trucker,dual){
 if(dual&&!generating24)inner20(side,R)
 const rim=R*(trucker?.58:.61)
 // Revolve a tyre section, including the bead, tread shoulders and rim lip.
 let rows=[[.001,.081,0x23282b],[rim*.92,.082,0x666969],[rim,.115,chrome16],[rim+.014,.116,0x14171b],[R*.84,.13,0x24272a],[R*.95,.112,0x202225],[R,.082,0x15181a],[R,-.127,0x17191c],[R*.92,-.155,0x171a1b],[0,-.155,black16]]
 for(let i=1;i<rows.length;i++){
 const v=(j,k)=>[side*rows[j][1],rows[j][0]*sin(k*pi/24),rows[j][0]*cos(k*pi/24)]
 for(let k=0;k<48;k++)quad16(rows[i][2],v(i-1,k),v(i,k),v(i,k+1),v(i-1,k+1))
 }
 for(let i=0;i<(generating24?0:48);i++){
 let a=i*pi/24
 for(let j of [-1,1])box(0x25292b,side*(j*.053-.015),R*.995*cos(a),R*.995*sin(a),.096,.012,R*.108,0,.21*j,a)
 }
 mesh16(g)
 for(let j of [.73,.88])part(torus12,0x424448,side*.129,0,0,R*j,R*j,R*j,0,pi/2)
 if(!trucker)return alloy21(g,side,rim)
 part(cyl,0xb1b6bb,side*.087,0,0,rim*1.77,.032,rim*1.77,pi/2)
 for(let i=0;i<(trucker?10:6);i++){
 let a=i*2*pi/(trucker?10:6)
 part(cyl,seal16,side*.108,rim*.693*cos(a),rim*.693*sin(a),rim*.292,.018,rim*.292,pi/2)
 part(cyl,0x667580,side*.128,rim*.36*cos(a),rim*.36*sin(a),.034,.054,.034,pi/2)
 }
 part(cyl,0x78868d,side*.14,0,0,rim*.57,.096,rim*.57,pi/2)
 part(cyl,chrome16,side*.193,0,0,rim*.48,.017,rim*.48,pi/2)
 mesh16(g,'chrome12')
}
function rebuild16(trafficBuild=false){
 const i=shape22(modelID()),q=car(),parent=fleet[state.k],d=q.l/2,w=q.w/2,h=q.h
 const bus=state.k===1,van=i===0||i===10,pick=i===6,truck=i!==11&&!bus&&!van&&!pick
 const custom=state.wraps[modelID()],premium=!trafficBuild&&typeof palette46==='function'?palette46(owned()):null,c=premium?.[0]??(Number.isInteger(custom.rgb17)?custom.rgb17:custom.color!=null?paints[custom.color]:owned()?.active?paints[owned().paint]:q.c)
 const accent=premium?.[1]??(Number.isInteger(custom.stripe17)?custom.stripe17:[0x14768b,0xffb929,0x118a91,0x852916,0xd85722,0xffc54e,0xb8c3c8,0xdf9740,0xa4d33d,black16,0xdf7837,0xffbb13][i])
 const f=-d,b=truck?f+2.45:pick?f+3.14:d
 let {sill,belt,top,rake,low,cap,lip}=dims20(i,bus,truck,van,pick,h)
 const profile23=designs23[modelID()];rake+=profile23[0];top+=profile23[1]
 const body=group16(details11),parts=group16(body)
 rig16={body,i,parts,rollers:[],devices:[],shell:null}
 const r=rig16,axles=running9?running9.wheels.filter(o=>o.parent===running9.g&&o.position.x>0).map(o=>[o.position.z,running9.r]):parent.userData.axles.filter(o=>o.a>0).map(o=>[o.z,o.R])
 // Inset steel chassis, driveline, axle tubes and mud flaps.
 box(0x202529,0,i===11?.308:.53,0,q.w-.54,i===11?.188:.25,q.l-.4)
 for(let [z,R] of axles){
 part(cyl,0x262c2d,0,R,z,R*.38,q.w-.18,R*.38,pi/2)
 for(let a of [-1,1]){
 const hub=group16(body,a*(w-.105),R,z),wheel=group16(hub)
 r.rollers.push({hub,wheel,z,R,a});mesh16(parts);wheel16(wheel,a,R,truck||bus,(truck||bus)&&z>0)
 box(0x181c1e,a*(w-.14),R*.78,z+R+.08,.29,R*1.25,.034)
 }
 }
 mesh16(parts)
 const spec={i,c,accent,bus,truck,van,pick,f,b,d,w,h,top,belt,cap,rake,low,lip,sill,custom}
 if(ref25(modelID()))build25(r,spec,axles)
 else if(i===11)sedan21(r,spec,axles)
 else {shell20(r,spec,axles);face20(parts,spec);mirrors20(parts,spec);finishCab16(r,spec);interior16(parts,spec);tailArt18(parts,spec);rear16(r,spec);vehicle19(r,spec)}
 if(!ref25(modelID())){equipment22(r,spec);style23(r,spec);nepal24(r,spec);frame20(r,spec);lampsFinish21(parts,spec)}compact16(parts,r.shell);addons26(r,spec);details28(r,spec);frameKit31(r,spec,axles);coachwork32(r,spec,trafficBuild);outfitting33(r,spec,trafficBuild);fittings34(r,spec,trafficBuild)
 if(trafficBuild)return
 if(typeof buildFleet46==='function')buildFleet46(r,spec)
 surfaces12()
 pose16(parent)
}
function finishCab16(r,s){
 const {i,c,accent,bus,truck,van,pick,f,b,d,w,h,top,belt,cap,rake,low,lip,sill,custom}=s
 const g=r.parts,ink=black16,silver=chrome16,cream=0xffe5ae
 const plate=custom.plate||'बा २ ख '+(2641+i*417)
 const title=custom.sign11||(i===9?'SCHOOL BUS':i===8?'CITY  •  ELECTRIC':i===7?'TOURIST  EXPRESS':truck?'शुभ यात्रा':'काठमाडौँ  •  पोखरा')
 const logo=custom.sticker||state.firm||['HIMAL EXPRESS','SAGARMATHA','NEPAL CARRIER','HILL WORKS','FUEL TRANSIT','ROAD KING','4 × 4','TOURIST DELUXE','ELECTRIC','SCHOOL BUS','PARCEL EXPRESS'][i]
 if(bus){
 loft16(i===8?0x333f40:0xcad1d2,[[h, .86,-1.86,1.98],[h+.21,.82,-1.62,1.81],[h+.255,.72,-1.43,1.68]],.18,.015)
 for(let j=-1;j<=1;j++){
 part(cyl,0x27343b,0,h+.261,j*.88,.714,.021,.714)
 for(let k=-3;k<=3;k++)box(0x73838c,0,h+.277,j*.88+.078*k,.53,.011,.017)
 }
 }
 for(let a of [-1,1]){
 if(van||bus){
  if(bus){
   for(let j=-2;j<=2;j++){
    box(0x1b232b,a*(w+.011),.842,j*1.09,.021,.811,.012)
    box(silver,a*(w+.03),1.098,j*1.09+.32,.037,.042,.186)
   }
  }
  box(ink,a*(w-.003),sill+.121,0,.024,.041,2*d-.58)
  if(!van||i===10||custom.sticker||state.firm)label(g,logo,bus?2.84:1.683,bus?.233:.148,a*(w+.033),bus?belt-.233:i===10?1.76:belt-.134,i===10?.92:0,'#162e3b','#f4e8c6',a*pi/2)
 }
 }
 mesh16(g)
 if(truck||pick){
 box(c,0,(top+belt)/2,b-.067,w*1.88,top-belt,.1)
 rounded16(0x1a303b,0,(top+belt)/2,b,1.47,(top-belt)*.64,.087)
 // Chassis rails, diesel tanks and side guards.
 for(let a of [-1,1]){
 box(0x353c40,a*.494,.72,1,.141,.21,2*d-2.28)
 if(truck&&i!==5){
 box(0x424949,a*(w-.279),.665,b+.88,.45,.493,1.24)
 for(let z of [.52,1.22])box(0x9a9c91,a*(w-.051),.67,b+z,.035,.473,.051)
 for(let j=0;j<2;j++)box(0xb3bdba,a*(w-.014),.52+j*.228,b+.85,.053,.079,1.48)
 }
 }
 if(i===4){
 const z=1.16
 part(cyl,0xc3cbcd,0,2.09,z,2.27,6.18,2.27,0,0,pi/2)
 for(let a of [-1,1]){
 bead12(0xb1bcbf,0,2.09,z+a*3.05,2.26,.48,2.26,0,0,pi/2)
 box(0xde4c1c,a*1.131,2.08,z,.043,.228,6.09)
 }
 for(let j=-2;j<=2;j++){
 part(cyl,0x405563,0,2.09,z+j*1.441,2.299,.077,2.299,0,0,pi/2)
 if(j%2===0)part(cyl,0x34424a,0,3.244,z+j*1.04,.48,.104,.48)
 }
 for(let a of [-1,1])box(ink,-.59+a*.18,1.945,d-.161,.035,2.62,.043)
 for(let j=0;j<10;j++)box(0x677780,-.59,.742+j*.26,d-.154,.39,.041,.044)
 label(g,'FUEL',.77,.261,0,2.082,d-.193,'#b92218')
 }else if(i!==5){
 let start=b+.045,len=d-start,mid=(d+start)/2,base=pick?.887:1.046,height=pick?.545:i===2?1.46:1.427
 box(ink,0,base-.065,mid,(w*1.98),.199,len)
 for(let a of [-1,1]){
 let x=a*(w-.066)
 box(i===2?0x176673:c,x,base+height*.5,mid,.123,height,len)
 for(let k=0;k<=(pick?2:7);k++){
 let z=start+.049+(len-.089)*k/(pick?2:7)
 box(i===2?0xf2bf53:truck?0x78351e:ink,a*w,base+height*.5,z,.084,height+.06,.088)
 }
 for(let j=0;j<3;j++)box(i===2?0xc7e0d4:0x463834,a*(w+.011),base+.044+j*(height-.094)/2,mid,.036,.035,len)
 if(i===2)label(g,logo,2.66,.36,a*(w+.055),1.89,mid,'#16314a','#ffc559',a*pi/2)
 }
 box(i===2?0x235563:c,0,base+height/2,d-.052,w*2,height,.103)
 box(c,0,base+height/2,start,w*2,height,.102)
 for(let j=0;j<4;j++)box(i===2?0xffb644:ink,0,base+j*(height-.06)/3,d+.02,w*1.96,.046,.035)
 if(i===2){
 mesh16(g,"paint12");cloth18(g,s)
 label(g,custom.art||'शुभ यात्रा',1.35,.31,0,1.79,d+.074,'#173745','#ffdd83')
 }
 }
 mesh16(g,'paint12')
 }else{
 // Full rear hatch, roof spoiler, recess for registration and vertical light towers.
 const back=d+.043,tailH=top-belt
 box(c,0,belt+tailH*.5,d-.112,w*1.89,tailH,.142)
 rounded16(0x10171c,0,belt+tailH*.487,back,w*1.83,tailH+.026,.125)
 rounded16(0x243e4b,0,belt+tailH*.49,back+.007,w*1.647,tailH-.087,.095)
 if(i===10)box(c,0,belt+tailH*.49,back+.026,.106,tailH+.026,.038)
 for(let j=0;j<7;j++)box(0x435661,0,belt+.12+j*tailH*.1,back+.017,w*1.54,.006,.009)
 box(0x292d33,0,belt+.122,back+.056,w*.82,.032,.028,.096)
 box(c,0,top+.097,d-.024,1.76*w,.086,.252)
 box(red16,0,top+.067,d+.11,.48,.038,.019)
 label(g,custom.sign11||custom.sticker||(state.art11?state.art11===1?'हिमाल  •  यात्रा':'शुभ यात्रा':title),w*1.36,.213,0,top-.21,back+.048,'#0c1e27','#ffc961')
 if(bus)for(let j=0;j<7;j++)box(ink,0,.824+j*.064,d+.075,w*1.15,.033,.053)
 else{
 box(silver,0,1.093,d+.065,w*1.34,.061,.043)
 box(0x243643,0,1.04,d+.063,.26,.034,.07)
 for(let a of [-1,1])box(ink,a*w*.728,.77,d+.043,.014,.66,.017)
 }
 }
 for(let a of [-1,1]){
 let x=a*(w-.159),y=truck||pick?.809:bus?1.19:.945
 let H=truck||pick?.286:bus?.824:.615,W=truck||pick?.344:.169
 if(truck||pick)x=a*(w-.234)
 rounded16(0x121b20,x,y,d+.108,W+.042,H+.055,.044)
 for(let j=-1;j<=1;j++){
 rounded16(j<0?0xd51d20:j?0xff8716:0xe9eddf,x,y+H*j*.32,d+.116,W,H*.272,.021)
 }
 }
 box(truck?0x272f35:ink,0,truck?.509:.401,d+.036,w*1.924,.139,.148)
 label(g,plate,.595,.159,0,truck?.655:bus?.588:.798,d+.126,'#831323','#fff')
 if(state.art11)label(g,state.art11===1?'हिमाल  •  यात्रा':'शुभ यात्रा',1.05,.21,0,bus?1.46:truck?1.37:1.42,d+.139,'#0a6466','#fff3a3')
 mesh16(g)
 // Door panels are hinged on the driver side and slide along the passenger side.
 for(let a of [-1,1]){
 const start=f+(bus?.34:truck?.23:pick?1.34:a<0?1.6:.44),len=bus?1.12:truck?1.29:pick?.864:1.056
 const panel=group16(r.body,a*(w+.018),0,start)
 r.devices.push({panel,a,start})
 if(a>0||bus||i===0){
 for(let z of [0,len])box(0x243039,0,(belt+lip)/2,z,.015,belt-lip,.014)
 if(a<0&&bus){
 box(ink,0,belt*.62,len/2,.049,belt*.69,len)
 box(0x224153,-.031,belt*.64,len/2,.034,belt*.53,len-.11)
 box(silver,-.057,belt*.64,len/2,.014,belt*.6,.044)
 }
 mesh16(panel)
 }
 const leaf=group16(panel)
 panel.userData.leaf=leaf
 box(c,0,(belt+lip)/2,len/2,.059,belt-lip,len)
 box(ink,0,(belt+top)/2,len/2,.054,top-belt,len)
 box(0x2e5060,a*.034,(belt+top)/2,len/2,.035,top-belt-.095,len-.117)
 mesh16(leaf)
 }
 if(state.roof11||state.kit10===2){
 const height=h+(bus?.365:.084)
 for(let a of [-1,1])box(ink,a*w*.69,height,f+rake+1.01,.05,.07,1.97)
 for(let j=0;j<5;j++)box(ink,0,height+.05,f+rake+.1+j*.45,w*1.52,.045,.038)
 if(state.roof11)for(let j=-1;j<=1;j++)box(state.roof11===2?0x3b5661:0x945b3a,j*.46,height+.24,f+rake+1.02,.448,.336,1.21)
 }
 if(state.kit10===1)for(let j=-2;j<=2;j++)box(0xff9a31,j*.31,h+.02,f+rake+.24,.174,.118,.18)
 mesh16(g)
}

function pose16(m){
 const r=rig16
 if(!r)return
 const i=r.i,q=car(),active=mode!=='menu'?tr:null,w=q.w/2
 for(const child of m.children){
 if(Object.values(m.userData.lights).includes(child))continue
 child.visible=child===details11||child===running9?.g||(!running9&&child.material?.map===softShadow)
 }
 if(running9)for(let child of running9.g.children){
 if(child===running9.cargo||child===running9.pivot||child.material?.map===softShadow)continue
 child.visible=false
 }
 for(let o of details11.children)if(o!==r.body&&o!==driver11&&o!==riders11&&o!==smoke11&&o!==box11)o.visible=false
 driver11.position.z=modelID()===3?1.217:i===6?.99:i===10?.23:i===11?.72:0
 if(i===11){
  driver11.position.y=-.065
  riders11.visible=false
  r.users21.forEach((m,n)=>m.visible=!!active?.loaded&&n<passengers24(active))
 }
 for(let item of r.rollers){
 const {a,z,hub,wheel,R}=item
 let actual=running9?running9.wheels.find(o=>o.parent===running9.g&&Math.sign(o.position.x)===a&&o.position.z===z):m.userData.axles.find(o=>o.a===a&&o.z===z)?.pivot
 hub.position.y=(actual?.position.y??R)+(active?.sag31||0)-(active?.spring31||0)*.51+a*(active?.lean31||0)*w*.7
 if(typeof hubTravel50==="function")hub.position.y+=hubTravel50(active,a,z)
 hub.rotation.y=active&&z<0&&z< -q.l*.11?active.steer*.39:0
 wheel.rotation.x=-(active?.wheelDist||0)/R
 }
 incidentWheels38(r.rollers,active)
 for(let {a,panel,start} of r.devices){
 const amount=a===1?+!!(active?.right11||walking&&nearDoor22()):state.k===2?0:active?.door?1:clamp(min(active?.handling||boarding||0,(active?.contract?.line28?4.5:2.65)-(active?.handling||boarding||0))/.42,0,1)
 panel.rotation.y+=((a===1?amount*1.12:i===11?-amount*1.072:0)-panel.rotation.y)*.21
 panel.position.z+=((a<0&&i!==11?amount*1.16:0)+start-panel.position.z)*.21
 panel.userData.leaf.visible=abs(panel.rotation.y)>.04||panel.position.z>start+.04
 }
 if(r.contact20)r.contact20.position.y=(active?.network&&active.x>1160?.049:0)-(state.lift11-1)*.083-(active?.bounce||0)
 fittings19(r,active);flex22(r,active)
 const opening=active&&(active.rear11||active.handling&&state.k===2)
 r.flap.rotation.x+=((opening?-1.41:0)-r.flap.rotation.x)*.17
 r.hatch.visible=abs(r.flap.rotation.x)>.024;motion26(r,active);dust31(r,active)
 if(i===5)r.hatch.parent.position.z=1.39
 if(i===5)r.hatch.parent.rotation.y=active?.hitch||0
 poseCab32(r,active)
 const damage=active?.damage||0,side=active?.dent||1
 if(r.damage!==damage||r.side!==side){
 r.damage=damage;r.side=side
 const localized=active?.damage38&&damageProfile38(active)
 const v=r.shell.geometry.attributes.position;v.array.set(r.original)
 if(damage)for(let j=0;j<v.count;j++){
 let x=v.getX(j),y=v.getY(j),z=v.getZ(j),zone=state.k===1?.84:state.k===2?.68:.56,focus=active?.side32||0,fold=clamp((-side*z-q.l/2+zone)/zone,0,1)*min(state.k===2?.23:.36,damage*.008)*(1-.63*min(1,abs(x-focus*w)/max(.38,w)))*(y>q.h*.76?.18:1)
 v.setXYZ(j,x*(1-fold*.14)-incidentPanelDent38(localized,x,y,z,w,q.l,q.h),y+fold*.17*sin(9*x)+fold*.082*cos(25*y),z+side*fold*(.84+.15*cos(y*18+x*9)))
 }
 v.needsUpdate=true;if(r.shell.geometry.attributes.normal)r.shell.geometry.computeVertexNormals()
 }
 for(let [name,group] of Object.entries(m.userData.lights)){
 if(!active){group.visible=false;continue}
 for(let o of group.children){
 const a=Math.sign(o.position.x),beam=name==='beam',cargo=state.k===2&&i!==10
 o.position.set(a*(w-(beam?.25:cargo?.234:.152)),beam?(cargo?.835:.89):(cargo?.81:state.k===1?1.19:.945)+(name==='brake'?-.14:.14),beam?-q.l/2-.173:q.l/2+.134)
 o.scale.set(beam?.292:cargo?.31:.148,beam?.118:.092,.024)
 if(i===11){
  o.position.set(a*(beam?.546:.676),beam?.651:name==='brake'?.702:.761,beam?-2.272:2.207)
  o.scale.set(beam?.265:.184,.061,.022)
 }
 }
 }
 if(typeof showCustom38==='function')showCustom38()
}
// Seal and bench details are inside the glass, never attached to the camera.
function interior16(g,{i,f,b,d,w,h,top,belt,cap,rake,low,van,bus,truck,pick,c,accent,custom}){
 const y=belt+.17,driver=f+(pick?2.03:van?1.24:1.09)
 const chair=bus?0x3f566e:0x3b454e
 for(let z=driver;z<b-.28;z+=bus?1.03:.947){
 for(let a of [-1,1]){
 let x=a*(w-.407)
 box(chair,x,y+.086,z+.17,.445,.612,.146,0,0,.134)
 bead12(chair,x,y+.475,z+.217,.352,.217,.148)
 if(bus)box(0xe9e4da,x,y+.321,z+.199,.456,.18,.171,0,0,.134)
 }
 if(truck||pick||i===10)break
 }
 box(0x253440,0,belt+.023,f+low+.381,w*1.73,.116,.53)
 part(torus12,0x17212b,w*.53,belt+.158,driver-.35,.21,.21,.21,0,0,-.61)
 box(0x252c33,0,top-.15,f+rake+.072,.34,.094,.079)
 box(0x282e33,0,top-.072,f+rake+.09,.046,.142,.028)
 mesh16(g)
 for(let a of [-1,1]){
 // Body seams, belt mouldings, protective step edges.
 const cabZ=f+(pick?2.26:truck?1.795:bus?1.61:1.575)
 const x=a*(w+.009)
 let seg=bus?d-1.26:truck||pick?b-.28:d-.28
 box(0x313f49,x,belt-.047,(cabZ+seg)/2,.024,.024,seg-cabZ)
 if(van){
 box(0x596065,x,belt-.109,.58,.025,.032,2.42)
 box(0x363e41,x,.493,.08,.031,.063,2.33)
 for(let z of [f+1.64,d-1.13]){
 box(0x4b5254,x,.617,z,.013,.44,.014)
 box(0x485056,x,1.01,z,.019,.39,.014)
 }
 if(i===10){
 const u=a*(w-cap*.25+.008)
 for(let dz of [-1,1])line16(0x929489,[u,belt+.176,dz<0?f+1.74:b-.285],[a*(w-cap*.55),top-.179,dz<0?f+1.74:b-.285],.018)
 }
 }
 if(truck){
 let sidePanel=a*(w+.012)
 box(0x1e303c,sidePanel,belt-.24,f+1.21,.034,.081,1.86)
 box(0xffdb84,sidePanel,belt-.17,f+1.21,.031,.043,1.86)
 box(0x172935,sidePanel,1.086,f+.49,.052,.249,.515)
 for(let j=0;j<4;j++)box(0x737f81,a*(w+.04),1.001+.055*j,f+.49,.041,.021,.418)
 for(let j=0;j<5;j++)box(0x16262e,a*(w-.033),top-.144-j*.108,b-.166,.039,.067,.17)
 line16(black16,[a*(w-.021),belt,f+1.63],[a*(w-.067),top,f+1.63],.053)
 for(let j=0;j<2;j++)line16(black16,[a*(w-.014),belt+.055+j*.44,f+.319],[a*(w+.158),belt+.14+j*.234,f+.29],.037)
 }
 if(bus){
 for(let z of [f+1.64,b-1.34])box(0x172b33,x*.994,1.117,z,.027,.838,.023)
 for(let j=0;j<9;j++)box(0x14232e,x,1.061+j*.053,b-.855,.028,.024,.982)
 for(let j=0;j<6;j++)box(0xf49d1b,a*(w-.055),top+.16,f+.75+j*(2*d-1.42)/5,.034,.052,.118)
 }
 }
 mesh16(g)
 if(i===8){
 for(let z of [1.31,1.99]){
 box(black16,-w-.028,1.36,z,.046,2.07,.634)
 box(0x283e4c,-w-.06,1.435,z,.031,1.687,.525)
 }
 }
 if(i===9){
 for(let a of [-1,1]){
 box(black16,a*w,belt-.341,0,.05,.087,d*1.91)
 for(let k=0;k<3;k++)box(0x37454b,a*(w-.012),belt+.21+k*.161,.34,.043,.031,2*d-.97)
 for(let j=0;j<2;j++)part(cyl,j?0xf8a526:0xbc1c17,a*(w-.23-j*.161),top+.162,f+rake-.093,.124,.084,.124,0,0,pi/2)
 }
 }
 if(truck&&i!==5)for(let a of [-1,1]){
 box(0x24272a,a*.978,.54,d-.469,.44,.946,.07)
 for(let j=0;j<3;j++)box(0xb9ac93,a*.978,.17+j*.043,d-.428,.386,.018,.032)
 }
 if(bus||van){
 for(let a of [-1,1]){
 box(c,a*(w-.097),belt+(top-belt)*.485,d-.117,.129,top-belt,.156)
 if(bus)for(let j=0;j<3;j++)box(0xf9862b,a*(w-.249),top+.096+j*.044,d-.003,.105,.027,.078)
 }
 }
 mesh16(g)
}
function compact16(parent,exclude){
 // Batch the fixed, non-interactive surfaces by finish. Moving doors and wheels stay separate.
 const groups=new Map()
 for(const m of parent.children){
 if(!m.isMesh||m===exclude||m.material!==mat&&m.material!==glazing16)continue
 const key=m.material===glazing16?'glass':m.userData.chrome12?'chrome12':m.userData.paint12?'paint12':''
 if(!groups.has(key))groups.set(key,[])
 groups.get(key).push(m)
 }
 for(const [kind,meshes] of groups){
 if(meshes.length<2)continue
 const geo=new T.BufferGeometry(),dst=new T.Mesh(geo,meshes[0].material)
 for(const key of ['position','color','normal']){
 let length=0;for(const m of meshes)length+=m.geometry.attributes[key].array.length
 const array=new Float32Array(length);let offset=0
 for(const m of meshes){let data=m.geometry.attributes[key].array;array.set(data,offset);offset+=data.length}
 geo.setAttribute(key,new T.BufferAttribute(array,3))
 }
 if(kind&&kind!=='glass')dst.userData[kind]=true
 dst.castShadow=dst.receiveShadow=kind!=='glass'
 parent.add(dst);for(const m of meshes){parent.remove(m);m.geometry.dispose()}
 }
}
function rear16(r,s){
 const {i,w,d,bus,truck,pick,c,belt,top}=s
 const base=truck||pick?.96:bus?.68:.49,high=truck||pick?(pick?1.36:2.47):bus?1.59:top-.022
 const depth=(i===5?9.59:d+.165)
 const group=group16(r.body)
 const container=i===5
 const height=container?2.86:high-base
 const width=container?1.97:w*1.36
 r.hatch=group16(group,0,base+height,depth)
 box(0x121b22,0,-height*.5,-.019,width,height,.038)
 for(let j of [-1,1]){
 box(0x5d696b,j*width*.48,-height*.5,.012,.047,height,.049)
 box(0x4d3926,j*width*.235,-height+.19,.04,width*.42,.337,.07)
 }
 mesh16(r.hatch)
 const flap=r.flap=group16(r.hatch)
 box(container?0x236c74:c,0,-height*.5,0,width,height,.058)
 box(0x303638,0,-height+.087,.042,.234,.062,.039)
 if(!truck&&!pick&&!bus){
 box(0x203648,0,-height*.26,.039,width*.87,height*.414,.038)
 box(0x122331,0,-height*.26,-.039,width*.87,height*.414,.038)
 }
 mesh16(flap)
}

;
// summit17.js
// Summit. Cabin controls, journey log and vehicle systems.
function paint17(){
 const a=state.wraps[modelID()]
 const field=(name,n)=>'<label>'+name+' <input style="width:84px;height:40px" type="color" id="'+name+'17" value="#'+n.toString(16).padStart(6,'0')+'"></label> '
 grid('Custom paint',field('Body',a.rgb17??paints[a.color]??car().c)+field('Stripe',a.stripe17??0xf8ad28),[['Apply paint','color17(true)'],['Restore preset','color17(false)'],['Back','studio11()']])
}
function color17(apply){
 const a=state.wraps[modelID()]
 if(apply){a.rgb17=parseInt($('Body17').value.slice(1),16);a.stripe17=parseInt($('Stripe17').value.slice(1),16)}
 else{delete a.rgb17;delete a.stripe17}
 refresh();save();studio11()
}
function log17(){
 show('cabTools',false);pause()
 const found=lots.filter((l,i)=>state.stamps17?.[i])
 grid('Road log',line('Terminal stamps',found.length+' / '+lots.length)+line('Dirt',Math.round(100*(tr.mud13||0))+'%')+line('Brake heat',Math.round(tr.heat11)+' °C')+line('Air reservoir',heavy17()?Math.round(100*(tr.air??100)/100)+'%':'Hydraulic')+line('Mass',Math.round(tr.mass13||mass13[modelID()][0])+' kg')+'<br>'+found.map(l=>l.en).join(' · ')+'<br>Stop at any terminal in free drive for a stamp and a free wash.',[['Resume','resume()'],...(isWorld()?[['Tow to nearest terminal','tow9()']]:[])])
}
function wash17(){
 show('cabTools',false)
 if(!atPump()||abs(tr.v)>.16||tr.handling)return notice('Stop inside a terminal or fuel bay')
 tr.mud13=0;tr.rinse17=3;cruise=false;tr.v=0;save();notice('Wash started · 3 seconds')
}
const heavy17=()=>![0,6,10,11].includes(shape22(modelID()))
const reverse17=()=>heavy17()?3.45:4.65
function force17(r){return r.fade17?0:heavy17()?clamp(((r.air??100)/100)*2,.09,1)*clamp((r.line17??1)*1.45,.16,1):1}
function airSystem17(r,dt){
 let p=keys.brake?pedals9.brake:padBrake?padLevel9[1]:0
 if(heavy17()){
 let old=r.line17||0
 if(typeof d48active==='function'&&d48active())reservoir48(r,dt,p)
 else{
 r.line17=old+(p-old)*min(1,dt*(p>old?(lesson?9:10.5):16))
 r.air=100*clamp(((r.air??100)/100)-max(0,r.line17-old)*.154+dt*((r.engine?.061:0)-p*.058),0,1)
 }
 if(old>.24&&!p&&!r.burst17){noise17(.18+old*.32,.059+old*.085,2200);noise17(.14+old*.17,.043,810);r.burst17=true}
 if(p)r.burst17=false
 }
 }
function simulate17(dt){
 const r=tr
 if(r.heat11>=580&&!r.fade17){r.fade17=true;cruise=false;retarder=true;notice('Brake failure · use Park and engine brake')}
 if(r.fade17&&r.heat11<320){r.fade17=false;notice('Brakes cooled')}
 if(isWorld()&&r.free&&abs(r.v)<.25){
 let i=terminal9()
 if(i>=0){state.stamps17??={};if(!state.stamps17[i]){state.stamps17[i]=true;notice('Road log +1 · '+stopName(i));save()}}
 }
 sound17(r)
}
function noise17(duration,volume,hz){
 if(!state.audio||!ctx||ctx.state!=='running')return
 const n=ctx.createBufferSource(),b=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*duration),ctx.sampleRate),d=b.getChannelData(0)
 for(let j=0;j<d.length;j++)d[j]=(Math.random()*2-1)*(1-j/d.length)**2
 const f=ctx.createBiquadFilter(),g=ctx.createGain()
 n.buffer=b;f.type='bandpass';f.frequency.value=hz;g.gain.value=volume*.5
 n.connect(f);f.connect(g);g.connect(ctx.destination);n.start()
}
function sound17(r){
 if(!state.audio||!ctx)return
 let t=r.clock,v=abs(r.v),tunnel=isWorld()?tunnel15(r):inTunnel(r.s)
 if(t>=(r.sound17||0)){
 r.sound17=t+.24;roadSound26(r,v)
 // Cabin wind, rain and tunnel background beds intentionally disabled.
 if(r.rev&&heavy17()&&Math.floor(t*4)%4===0)tone(940,.4,.026)
 if(heavy17()&&r.engine&&![8,13,23].includes(modelID())&&(keys.gas||padGas)&&v>4)tone(540+rpm10()*.41,.38,.0065)
 }
 chatter20(r)
}
function flash17(){
 const a=shuttles.filter(a=>a.active&&dist8(a.x,a.z,tr.x,-tr.s)<45).sort((a,b)=>dist8(a.x,a.z,tr.x,-tr.s)-dist8(b.x,b.z,tr.x,-tr.s))[0]
 if(a)a.flash17=tr.clock+1.2
}
// World additions use the same metre grid as navigation.
let spray17,fall17,probe17,nextProbe17=0
function build17(){
 for(const [i,a] of shuttles.entries()){
 if(a.bike45){a.bulbs17=[glow9(a.m,0xfff3bc,.22,.17,.08,0,.96,-.92)];continue}
 const {w,l,h}=specs[a.k],b=l/2
 for(let side of [-1,1]){
 box(0x303638,side*(w*.5+.12),h*.68,-b+.18,.21,.41,.15)
 box(0xa9bac0,side*(w*.5+.12),h*.68,-b+.27,.17,.33,.03)
 box(0x272529,side*w*.38,.35,b-.22,.3,.49,.06)
 box([0xe4b655,0x118895,0xd03924][i%3],side*(w*.5+.018),h*.45,0,.043,.09,l-.24)
 for(let j=.4;j<(a.k===2?2:l-.22);j+=1.23)box(0x1f252b,side*(w*.5+.033),h*.7,j-b,.065,h*.32,.055)
 }
 for(let j=0;j<5;j++)box(j%2?0x343e41:0xc1c5bb,0,.68+j*.08,-b-.052,w*.48,.072,.062)
 batch(a.m)
 a.bulbs17=[-1,1].map(d=>glow9(a.m,0xfff3bc,.48,.23,.1,d*w*.36,.85,-b-.1))
 }
 // West bank terraces, fir stands and a small hill village.
 for(let j=0;j<8;j++){
 let x=-845+j*11,z=-372,y=j*.73
 box(0x836c4e,x,y/2,z,11,y+.6,103-j*5)
 box(j%2?0xaabe55:0x879a3f,x,y+.38,z,10.8,.23,102-j*5)
 for(let k=0;k<6;k++)box(0x6b913a,x+k*1.72-4,y+.59,z,.3,.24,99-j*5)
 }
 for(let j=0;j<74;j++){
 let x=-934+(j*77%212),z=-457+j*31%29,h=4+j%8
 plant18(x,-.23,z,h/8,3)
 }
 for(let j=0;j<5;j++){
 let x=-929,z=-408+j*22
 box(j%2?0xe7b46c:0xe3d4b7,x,3,z,16,6,13)
 box(0x79352b,x,6.19,z,17,.41,14)
 for(let k of [-1,1])for(let h of [1.45,4.55])box(0x324450,x-8.05,h,z+k*3.8,.18,1.63,2.27)
 box(0x4f3327,x-8.1,1.3,z,.22,2.6,1.58)
 shopWalls18(x,0,z,16,13,6,j);shop13(x,0,z,j%2);solid8(x,z,17,13)
 label(town8,['चिया घर','ताजा फलफूल','होटल हिमाल','खाजा घर','किराना पसल'][j],9,1.32,x-8.65,3.24,z,'#8c3928','#ffefb2',-pi/2)
 }
 for(let j=0;j<3;j++){
 box(0xe5a276,-744,1.6+j*3,-350,8-j*2,3,8-j*2)
 part(cone,0x923427,-744,3.5+j*3,-350,14-j*3,3.3,14-j*3)
 }
 part(cone,0xffc645,-744,11,-350,1.7,4,1.7)
 batch(town8)
 // Footbridge and falls over the eastern river beside the road bridge.
 for(let d of [-1,1]){
 for(let z of [-288,-152])box(0x994832,738+d*2,6,z,.48,13,.48)
 for(let j=0;j<68;j++){
 const z=-288+j*2,y=4+8*((j-34)/34)**2
 box(0x565d65,738+d*2,y,z,.14,.18,2.2)
 box(0x475963,738+d*2,y*.5+.64,z,.062,y-1.2,.062)
 box(0xad794e,738+d,1.18,z,2,.27,1.96)
 }
 }
 for(let j=0;j<22;j++)part(rock,0x627073,803+sin(j)*4,4,-270+4*j,14,14+sin(j*.41)*5,9)
 batch(town8)
 fall17=new T.Group();town8.add(fall17)
 for(let j=0;j<14;j++){
 box(j%3?0x9ddbdc:0xe6f5f3,786+sin(j),9,-251+j*2,1.7,23,2.14)
 part(rock,0xe2fcff,785,-1.9,-251+j*2,3,.95,2)
 }
 batch(fall17)
 for(let j=0;j<56;j++)box(0xd8ffff,784.8,Math.random()*18,-251+Math.random()*26,.21,1.24,.31)
 fall17.streak=batch(fall17)
 for(let l of lots){
 const x=l.x+l.a*10,z=l.z+6,y=ground8(x,z)
 box(0x167676,x,y+1.4,z,.14,3,.14)
 label(town8,'WASH  •  धुलाई',3.5,.83,x,y+3,z,'#07556f','#efffff',-l.a*pi/2)
 }
 batch(town8)
}
function particles17(t,m){
 if(!spray17){
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(new Float32Array(54*3),3))
 spray17=new T.Points(g,new T.PointsMaterial({size:.22,transparent:true,opacity:.41,depthWrite:false}))
 scene.add(spray17);spray17.frustumCulled=false
 }
 const r=tr,washing=r.rinse17>0,dust=wet()<.06&&abs(r.v)>4&&(isWorld()?locate(r.x,-r.s).e.mud:dirt(r.s))
 spray17.visible=!!(washing||!state.eco&&cam!==1&&(dust||r.engine&&![8,13,23].includes(modelID())))
 if(!spray17.visible)return
 const p=spray17.geometry.attributes.position,q=car()
 spray17.position.copy(m.position);spray17.rotation.y=r.yaw
 spray17.material.color.set(washing?0xb0edff:dust?0xcbaa79:0x58616b)
 spray17.material.opacity=washing?.78:dust?.35:.15
 spray17.geometry.setDrawRange(0,washing||dust?54:15)
 for(let i=0;i<54;i++){
 let u=(t*.0013+i*.618)%1,a=i%2?-1:1
 if(washing)p.setXYZ(i,a*(q.w/2+.16),q.h*(1-u),q.l*(i/54-.5))
 else p.setXYZ(i,(dust?a:.78)*q.w*.4+u*sin(i),.32+u*(dust?1.45:.76),q.l*.5+u*(dust?4:1.3))
 }
 p.needsUpdate=true
}
function frame17(t,m){
 if(spray17)spray17.visible=false
 const live=mode!=='menu'&&state.quality===3&&!state.eco&&cam!==1
 if(custom12.car&&!live&&custom12.car.envMap!==custom12.probe){
 custom12.car.envMap=custom12.probe;custom12.car.needsUpdate=true
 }
 if(mode==='menu')return
 particles17(t,m)
 if(isWorld()){
 fall17.streak.position.y=1.5-t*.008%3
 for(let a of shuttles)for(let b of a.bulbs17)b.visible=!a.far61&&!!(a.flash17>tr.clock&&t%400<220||sky.material.uniforms.darkness.value>.4)
 if(tr.handling&&!freight9()){
 let u=clamp(1-tr.handling/2.6,0,1)
 if(tr.contract?.index===tr.contract?.order.length-1)u=1-u
 luggage9.position.copy(m.position).add(new V(-car().w*.5-2.6+3*u,.54*u+.58*sin(pi*u),car().l*.23).applyAxisAngle(new V(0,1,0),tr.yaw))
 luggage9.rotation.z=.21*sin(pi*u)
 }
 }
 if(live&&custom12.car&&t>nextProbe17){
 nextProbe17=t+1250
 if(!probe17)probe17=new T.CubeCamera(.45,300,new T.WebGLCubeRenderTarget(64))
 probe17.position.copy(m.position);probe17.position.y+=car().h*.67
 let visible=m.visible;m.visible=false
 try{probe17.update(renderer,scene)}finally{m.visible=visible}
 if(custom12.car.envMap!==probe17.renderTarget.texture){custom12.car.envMap=probe17.renderTarget.texture;custom12.car.needsUpdate=true}
 }
}

;
// valley18.js
// Sky and terrain
const dusk18=sky.material.uniforms.darkness,time18={value:0},wind18={value:0},strength18={value:1}
sky.material.uniforms.peaks18={value:range18}
sky.material.uniforms.bend18={value:0}
sky.material.uniforms.travel22={value:0}
sky.material.fragmentShader=`
uniform float travel22;
uniform float darkness,cloud,wind,east10,bend18;
uniform sampler2D peaks18;
varying vec3 v;
void main(){
 vec3 d=normalize(v);
 float angle=atan(d.x,-d.z)/6.2831853;
 float across=1.-abs(fract(angle*2.+0.216+bend18)*2.-1.);
 float h=asin(clamp(d.y,-1.,1.));
 float north=smoothstep(-.70,.98,-d.z);
 float rise=.228+.212*north+.024*sin(angle*18.8496+1.);
 float y=.083+h/rise;
 vec3 peaks=texture2D(peaks18,vec2(.003+.994*across,clamp(y,.004,.999))).rgb;
 vec3 zenith=mix(vec3(.133,.338,.685),vec3(.029,.136,.36),smoothstep(.24,1.43,h));
 vec3 day=mix(peaks,zenith,smoothstep(.85,1.03,y));
 day=mix(day,vec3(.104,.169,.202),.76*(1.-smoothstep(.0,.014,h-.053-.017*sin(angle*81.)-.011*cos(angle*147.)-.007*sin(angle*264.))));
 vec2 sheet=d.xz/max(.083,d.y)*.98+vec2(.005*travel22,.002*travel22);
 float wisps=.37*sin(sheet.x+1.41*sin(sheet.y))+.32*cos(sheet.y*2.3+sheet.x*.28)+.21*sin(sheet.x*4.1+sheet.y*2.)+.10*sin(sheet.y*8.4+sheet.x*5.);
 day=mix(day,vec3(.83,.87,.90),smoothstep(.25,.84,wisps)*smoothstep(.147,.61,h)*.68);
 // Distant foothill silhouettes with haze between the snowline and the valley.
 float fold32=sin(angle*125.66)*.009+sin(angle*483.8)*.0035+sin(angle*1300.6)*.0009;
 float rim32=.072+north*.043+fold32+.018*sin(angle*37.6991)+.008*sin(angle*87.965);
 float mist32=1.-smoothstep(.019,.097,abs(h-rim32));
 day=mix(day,vec3(.56,.644,.714),.165*mist32);
 day=mix(day,vec3(.206,.304,.366)+fold32*2.,.60*(1.-smoothstep(rim32,rim32+.002,h)));
 day=mix(day,vec3(.104,.192,.222),.65*(1.-smoothstep(.060,.062,h-fold32*.7-.014*sin(angle*62.83))));
 float valley=1.-smoothstep(.04,.236,y);
 day=mix(day,vec3(.135,.241,.316),.81*valley+.045);
 float glow=sin(3.14159*darkness);
 float air=smoothstep(.42,.85,y);
 vec3 sun=normalize(vec3(.42*east10,.5-.41*darkness,-1.));
 float gap=distance(d,sun);
 day=mix(day,day*vec3(1.54,.78,.49)+vec3(.13,.014,.001),glow*(1.-.81*air));
 day+=glow*(vec3(.5,.16,.06)*exp(-abs(h)*4.)+vec3(1.,.44,.15)*exp(-gap*5.));
 day+=air*vec3(1.,.82,.55)*(2.1*(1.-smoothstep(.011,.014,gap))+.27*exp(-gap*6.));
 day=mix(day,vec3(.34,.422,.47)*(.96-.31*smoothstep(-.1,.48,h)),cloud*(.98-.41*smoothstep(.025,.26,h)));
 vec3 night=mix(peaks*vec3(.022,.032,.063),vec3(.003,.008,.024),smoothstep(.3,.98,y));
 gl_FragColor=vec4(mix(day,night,smoothstep(.14,1.,darkness)),1.);
 #include <colorspace_fragment>
}`
const terrainCodes18=new Map()
;[[1,0x454b50,0x42494f,0x363d40,0x3c4248,0x2e363a,0x495259],
[2,0xb2946a,0x75533c,0x9a876d,0x795e42,0x79533a,0x593c2a,0x998875,0x776652,0xa07c51],
[3,0x82944b,0x406847,0x547341,0x46694c,0x5b824b,0x487653],
[4,0x887862],[5,0xffefd0,0xffd58a,0xf7ce78,0xf5efdf,0xffd679,0xe3e3d0],
[6,0x369e9e,0x379e9e,0x82ccc0]].forEach(([code,...values])=>values.forEach(n=>terrainCodes18.set(n,code)))
function stripCode18(c){return terrainCodes18.get(c)||0}
land18=mat.clone();land18.userData={shared18:true,shadow18:true}
land18.onBeforeCompile=s=>{
 Object.assign(s.uniforms,{aggregate30:{value:aggregate30},slabs30:{value:slabs30},tar28:{value:pavement28},wall28:{value:brick28},albedo18:{value:groundTex18},rain18:roadWet,grain18:{value:grainMap},sun18:sunBlend,clock18:time18,quality18:strength18,mist18:mist12,ao18:{value:shadeMap18},inTown18:groundShade18})
 s.vertexShader='attribute vec3 surface18;varying vec3 zone18,place18;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nzone18=vec3(surface18.x,surface18.yz/64.);place18=(modelMatrix*vec4(position,1.)).xyz;')
 s.fragmentShader=`
 varying vec3 zone18,place18;
 uniform sampler2D albedo18,grain18,ao18,tar28,wall28,aggregate30,slabs30;uniform float inTown18;
 uniform float rain18,sun18,clock18,quality18,mist18;
 // Mirror tiling inside an atlas cell avoids discontinuities across repeats.
 vec3 tile18(vec2 cell,vec2 p){
  vec2 f=abs(fract(p*.5)*2.-1.);
  return texture2D(albedo18,cell+.012+.476*f).rgb;
 }
 `+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 float layer=zone18.x;
 vec2 p=place18.xz;
 vec2 lateral=zone18.yz;
 float a=abs(lateral.x);
 float dist=length(vViewPosition);
 float fine=1.-smoothstep(12.,88.,dist);
 float macro=texture2D(grain18,p*.00083).r;
 float grain=texture2D(grain18,p*.064).r;
 if(layer>.5&&layer<1.5){
   vec2 u=p+vec2(.18,-.32)*macro;
   vec3 tar=tile18(vec2(0.,.5),u*.168);
   tar=mix(vec3(.112,.122,.131),tar,.25+fine*.72)*vec3(.94,1.,1.045);
   if(quality18>.5)tar=mix(tar,texture2D(tar28,p*.173).rgb*.91+vec3(.018),.78*fine);
   float roadWidth=lateral.y;
   float wheelCenter=roadWidth>7.48?(a<roadWidth*.5?roadWidth*.242:roadWidth*.733):max(1.85,roadWidth*.48);
   float track=abs(abs(a-wheelCenter)-.86);
   if(fine>.01&&quality18>.4){
    vec3 grit30=texture2D(aggregate30,mat2(.76,-.65,.65,.76)*p*.287).rgb;
    float stones30=dot(grit30,vec3(.27,.62,.11));
    tar=mix(tar,vec3(stones30*1.72+.009)*vec3(1.035,1.,.97),.43*fine);
    float patch30=texture2D(grain18,p*.0088).r;
    tar*=.84+.33*patch30;
    // Multi-scale patched tar, road-edge dust and hairline aggregate cracks.
    float coarse33=texture2D(grain18,p*.019+grain*.012).r;
    float seam33=1.-smoothstep(.0016,.009+fwidth(coarse33),abs(coarse33-.43));
    float chip33=smoothstep(.2,.83,stones30*3.+grain*.37);
    float dirt33=smoothstep(.61,.93,grain*.39+macro*.77);
    tar*=1.-.34*seam33*fine*(.22+.78*dirt33);
    tar+=vec3(.014,.012,.009)*fine*chip33;
    tar*=.89+.21*coarse33;
    if(roadWidth>.01){
     float grit33=smoothstep(.65,1.,a/roadWidth)*(.21+.79*chip33)*fine;
     tar=mix(tar,vec3(.275,.224,.162),grit33*.37);
    }
    tar*=mix(1.,.84,fine*(1.-smoothstep(.014,.066,abs(patch30-.445))));
   }
   float darken=roadWidth>.1?1.-.195*(1.-smoothstep(.08,.52,track+.087*macro)):1.;
   float wear=smoothstep(lateral.y-1.58,lateral.y+.03,a+grain*.18);
   if(lateral.y==0.)wear=.0;
   diffuseColor.rgb=mix(tar,vec3(.25,.204,.161),wear*.46)*(.69+.31*macro+.1*grain)*darken;
   diffuseColor.rgb*=1.-.49*rain18;
 }else if(layer>1.5&&layer<2.5){
   diffuseColor.rgb=tile18(vec2(.5),p*.226)*(.82+.32*macro)*(.96-.45*rain18);
 }else if(layer>2.5&&layer<3.5){
   vec2 u=p+place18.y*.3;
   vec3 field=tile18(vec2(0.),u*.155);
   vec3 soilPatch=tile18(vec2(0.),u.yx*.032+macro*.04);
   diffuseColor.rgb=mix(field,soilPatch,.46)*(vec3(.49,.72,.69)+vec3(.61,.52,.35)*macro)*(.94-.29*rain18);
   if(p.x>1160.){
    vec2 city30=p-vec2(${balanced31?'5600.':short30?'4000.':'14000.'},0.);
    city30*=${mapScale31+'.'};
    float range30=min(length(city30*vec2(.92,.88)),length(city30-vec2(10500.,3400.))*2.35);
    float urban30=(1.-smoothstep(3800.,7200.,range30))*smoothstep(.16,.57,macro+grain*.3);
    vec3 soil30=texture2D(slabs30,p*.125).rgb*vec3(.82,.73,.65);
    diffuseColor.rgb=mix(diffuseColor.rgb,soil30*(.58+.69*grain)*(.92-.45*rain18),urban30*.89);
   }
 }else if(layer>3.5&&layer<4.5){
   vec3 n=abs(normalize(cross(dFdx(place18),dFdy(place18))));
   vec2 uv=n.y>.68?p:vec2(n.x>n.z?p.y:p.x,place18.y);
   diffuseColor.rgb=tile18(vec2(.5,0.),uv*.122)*(.68+.42*macro)*vec3(.85,.94,.98);
 }else if(layer>4.5&&layer<5.5){
   float flake33=texture2D(grain18,p*.86).r;
   float paint33=clamp(.61+grain*.46-.32*macro,.24,.98);
   diffuseColor.rgb=mix(vec3(.091,.095,.101),diffuseColor.rgb,paint33*(1.-fine*.58*smoothstep(.65,.83,flake33)));
 }else if(layer>5.5&&layer<6.5){
   float wave=texture2D(grain18,p*vec2(.004,.057)+clock18*vec2(.002,.032)).r;
   diffuseColor.rgb=vec3(.041,.212,.213)*(.77+wave*.52);
  }else if(layer>10.5){
   // Retain original paint and glazing colours for the detailed material pass.
  }else if(layer>9.5){
   vec3 surface30=texture2D(aggregate30,p*.37).rgb;
   diffuseColor.rgb=(diffuseColor.rgb*.72+vec3(dot(surface30,vec3(.26,.64,.1)))*.5)*(.87+.25*grain)*(.99-.39*rain18);
 }else if(layer>8.5){
   diffuseColor.rgb=texture2D(slabs30,p*.36).rgb*vec3(1.16,1.14,1.1)*(.82+.19*macro+.18*grain)*(.97-.44*rain18);
 }else if(layer>7.5){
   vec3 n28=abs(normalize(cross(dFdx(place18),dFdy(place18))));
   vec2 b28=vec2(n28.x>n28.z?p.y:p.x,-place18.y);
   diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(wall28,b28*.23).rgb*1.23,.48+.39*fine);
 }else if(layer>6.5){
   diffuseColor.rgb=vec3(.226,.213,.193)*(.62+tile18(vec2(0.,.5),p*.13)*2.68+macro*.24);
 }else{
   diffuseColor.rgb*=.82+.18*grain+.12*macro;
 }
 `).replace('#include <opaque_fragment>',`
 if(layer>.5&&layer<1.5){
  float glint=pow(1.-abs(dot(normalize(vViewPosition),normalize(normal))),3.);
  float pool=smoothstep(.25,.87,macro+grain*.16);
  float ripple=sin(41.*p.x+52.*p.y+clock18*4.)*.052*grain;
  if(rain18>.27&&quality18>.5&&fine>.05){
   vec2 cell=p*4.2;
   float phase=fract(clock18*2.24+dot(floor(cell),vec2(.385,.761)));
   vec2 center=fract(cell)-.5;
   float ring=1.-smoothstep(.013,.064,abs(length(center)-.41*phase));
   ripple+=ring*pool*(1.-phase)*.39*fine;
  }
  vec3 sky18=mix(vec3(.025,.045,.09),vec3(.37,.52,.64),sun18);
  if(quality18>.5&&rain18>.13){
   vec2 view33=normalize(vViewPosition.xz+vec2(.0001));
   float gloss33=pow(max(0.,dot(view33,vec2(.854,.52))),16.);
   sky18+=vec3(.52,.353,.214)*gloss33*pool*sun18;
   sky18*=.89+.19*grain+.11*ripple;
  }
  outgoingLight=mix(outgoingLight,sky18,clamp(rain18*(.07+glint*(pool*.54+.16+ripple)),.0,.76));
 }
 if(inTown18>.5&&layer>.5&&layer<7.5){
   outgoingLight*=mix(.38,1.,texture2D(ao18,p/2400.+.5).r);
 }
 #include <opaque_fragment>`).replace('#include <fog_fragment>',`#include <fog_fragment>
 #ifdef USE_FOG
 if(mist18>.12&&quality18>.5&&vFogDepth>6.){
  vec3 path=place18-cameraPosition;
  float od=0.;
  for(int k=0;k<5;k++){
   vec3 samplePoint=cameraPosition+path*(float(k)+.5)*.2;
   float haze=texture2D(grain18,samplePoint.xz*.00032+vec2(clock18*.00016,.0)).r;
   od+=haze*exp(-max(.0,samplePoint.y)*.083);
  }
  gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,1.-exp(-od*mist18*min(dist,165.)*.00095));
 }
 #endif`)
}
// Collect vegetation and facades by cell for frustum culling and streamed route disposal.
const cells18=new Map()
function cell18(x,z){
 const key=building?0:Math.floor(x/124)*100+Math.floor(z/124)
 if(!cells18.has(key))cells18.set(key,{trees:[],faces:[]})
 return cells18.get(key)
}
const noise18=(x,z)=>abs(sin(x*12.32+z*7.415)*43758.7)%1
function plant18(x,y,z,k,index,shrub=false){
 const v=noise18(x,z),height=k*(index%2?8.45:7.35),w=height*[.86,.48,1.05,.51][index]
 cell18(x,z).trees.push([x,y,z,height,w,index,v,shrub])
}
function facade18(x,y,z,w,h,ang,index,level=0){
 cell18(x,z).faces.push([x,y,z,w,h,ang,index,level])
}
function shopWalls18(x,y,z,w,d,h,i){
 const index=Math.abs(i)%4,levels=Math.max(1,Math.round(h/3.2)),floor=h/levels
 for(let j=0;j<4;j++){
  let angle=j*pi/2,width=j%2?d:w,offset=(j%2?w:d)/2+.157
  let a=x+sin(angle)*offset,b=z+cos(angle)*offset
  for(let r=0;r<levels;r++){
   const business=r===0
   facade18(a,y+floor*r,b,width,floor,angle,index,business?1:2)
  }
 }
}
const leaves18=new T.MeshBasicMaterial({map:trees18,alphaTest:.39,vertexColors:true,side:T.DoubleSide})
const walls18=new T.MeshLambertMaterial({map:shops18,vertexColors:true,side:T.DoubleSide})
const treeDepth18=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:trees18,alphaTest:.45,side:T.DoubleSide})
leaves18.userData=walls18.userData={shared18:true,shadow18:true}
const eye18={value:new V()}
function foliageShader18(s){
 Object.assign(s.uniforms,{origin18:eye18,t18:time18})
 s.vertexShader='attribute vec2 offset18;uniform vec3 origin18;uniform float t18;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 vec2 delta=origin18.xz-position.xz;
 vec2 right18=normalize(vec2(delta.y+.0001,-delta.x));
 float gust32=.56+.44*sin(position.z*.054+t18*.83+position.x*.047);
 float sway32=.052*offset18.y*sin(.41*position.x+.49*position.z+t18*1.8);
 transformed.xz+=right18*(offset18.x+sway32+gust32*offset18.y*.054*sin(t18*3.2+position.x*.43+offset18.x*.35));
 transformed.y+=abs(offset18.x)*.021*gust32*sin(t18*3.9+position.z+offset18.x);
 `)
}
leaves18.onBeforeCompile=treeDepth18.onBeforeCompile=foliageShader18
function finishPlants18(parent,n,local=null){
 for(let {trees,faces} of local?[local]:cells18.values()){
 for(const leafy of [true,false]){
 const list=leafy?trees:faces
 if(!list.length)continue
 const pos=[],uv=[],off=[],tint=[],inds=[]
 const corners=[[0,0],[1,0],[1,1],[0,1]]
 for(let row of list){
  let [x,y,z,h,w,index,v,shrub]=row
  let base=pos.length/3
  if(leafy){
   const [u0,u1,mid]=[[.004,.295,.154],[.301,.485,.38],[.493,.775,.589],[.785,.998,.887]][index]
   for(const [a,b] of corners){
    const edge=v>.5?a:1-a,U=u0+(u1-u0)*edge
    pos.push(x,y+h*b,z);off.push((U-mid)/(u1-u0)*w*(v>.5?-1:1),b)
    uv.push(U,shrub?.24+.745*b:.007+b*(index===2?.837:.99))
    const tone=(.58+v*.46)*(.48+.68*b)
    tint.push(tone*.93,tone,tone*(.96+.25*v))
   }
  }else{
   let [x,y,z,width,height,angle,i,level]=row
   for(let [a,b] of corners){
    pos.push(x+width*(a-.5)*cos(angle),y+b*height,z-width*(a-.5)*sin(angle))
    uv.push((i%2)*.5+.004+a*.492,.5-Math.floor(i/2)*.5+(level===2?.257:.005)+b*(level?.237:.49))
    let f=.88+noise18(x,z)*.17
    tint.push(f,f,f)
   }
  }
  for(let k of [0,1,2,0,2,3])inds.push(base+k)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.setAttribute('color',new T.Float32BufferAttribute(tint,3))
 if(leafy)geo.setAttribute('offset18',new T.Float32BufferAttribute(off,2))
 geo.setIndex(inds);if(!leafy)geo.computeVertexNormals()
 if(leafy)geo.setAttribute('uv',new T.Uint16BufferAttribute(uv.map(n=>Math.round(n*65535)),2,true))
 geo.computeBoundingSphere();geo.boundingSphere.radius+=14
 const m=new T.Mesh(geo,leafy?leaves18:walls18)
 if(leafy){m.customDepthMaterial=treeDepth18;m.userData.trees19=list}
 m.castShadow=true;m.receiveShadow=!leafy;parent.add(m)
 if(!local&&building){m.chunk=(n+1)*100;building.push(m)}
 }
 }
 if(!local)cells18.clear()
}

function frame18(t,m){
 const home=mode==='menu',dark=dusk18.value,cloud=sky.material.uniforms.cloud.value
 garageDay18.value=home?1:0
 if(home){bayView18.value.copy(camera.position).sub(m.position);depot.scale.z=modelID()===5?1.48:1}
 time18.value=.001*t;strength18.value=state.eco?0:state.quality
 eye18.value.copy(camera.position)
 sky.material.uniforms.bend18.value=home?0:clamp(tr.x*.000037,-.064,.064)
 let twilight=sin(dark*pi)
 leaves18.color.setRGB(1-.976*dark,.95-.925*dark,.90-.84*dark).multiplyScalar(1-.4*cloud)
 leaves18.color.r+=.25*twilight
 if(!home&&state.weather!==2)scene.fog.density=.00241+.0057*cloud
 if(!home&&state.weather!==2){
  const dawn=sin(dark*pi)
  scene.fog.color.setRGB(.103+.155*dawn,.187+.035*dawn,.246-.049*dawn)
  scene.fog.color.lerp(new T.Color(0x9aafbc),cloud).lerp(new T.Color(0x13223d),dark*dark)
 }
 groundShade18.value=!!isWorld()?1:0
 if(!home)sky.material.uniforms.bend18.value+=.08
 if(!home&&cam===0&&!photo&&!walking&&!(isWorld()&&terminal9()>=0&&abs(tr.v)<.45)&&!boarding){
  camera.position.y-=clamp(m.rotation.x,-.12,.12)*(7.2+car().l/2)*state.view11
 }

}
// Low-frequency, baked contact shade under roadside homes and trees.
const groundShade18={value:0},shadeCanvas18=document.createElement('canvas')
shadeCanvas18.width=shadeCanvas18.height=1536
const shadeMap18=new T.CanvasTexture(shadeCanvas18);shadeMap18.flipY=false
function bake18(){
 const c=shadeCanvas18.getContext('2d')
 c.fillStyle='#fff';c.fillRect(0,0,1536,1536)
 c.setTransform(.64,0,0,.64,768,768)
 function disc(x,z,r,d){
 const a=c.createRadialGradient(x,z,0,x,z,r)
 a.addColorStop(0,'rgba(0,0,0,'+d+')');a.addColorStop(.47,'rgba(0,0,0,'+d*.55+')');a.addColorStop(1,'rgba(0,0,0,0)')
 c.fillStyle=a;c.fillRect(x-r,z-r,2*r,2*r)
 }
 for(const cell of cells18.values())for(let [x,y,z,h,w,i,t,low] of cell.trees){
  disc(x,z,low?1.7:4+h*.31,.67)
  if(!low)disc(x-h*.27,z-h*.22,w*.66,.59)
 }
 for(const b of blockers)if(b.d>1.2)disc(b.x,b.z,Math.max(b.d,b.w)+6,.92)
 shadeMap18.needsUpdate=true
}
// A roadside Buddhist shrine, including stepped plinth, white dome, gilded spire and bunting.
function chaitya18(x,z,size){
 const y=ground8(x,z),white=0xeee4cc,gold=0xd49834
 const post=(c,dy,r,h)=>part(cyl,c,x,y+dy*size,z,r*size,h*size,r*size)
 for(let n=0;n<4;n++)post(n===1?0x99503a:white,.22+.44*n,12-n*1.11,.48)
 part(ball12,white,x,y+1.63*size,z,8.05*size,7*size,8.05*size)
 for(let j of [-1,1])box(0xf0bf4b,x,y+(5.6+.72*j)*size,z,3.1*size,.19*size,3.1*size)
 box(white,x,y+5.6*size,z,2.75*size,1.4*size,2.75*size)
 for(let n=0;n<13;n++)post(n%2?0xe5ab45:gold,6.5+.246*n,2.97-n*.181,.26)
 post(0x5b3726,10.03,.13,1.26);post(gold,9.82,1.36,.19)
 part(ball12,gold,x,y+10.76*size,z,.52*size,.73*size,.52*size)
 for(let j=0;j<8;j++){
  let a=pi*j/4
  const p=f=>[x+6.6*f*sin(a)*size,y+(9.84-7.96*f-.51*sin(pi*f))*size,z+6.6*f*cos(a)*size]
  for(let k=0;k<18;k++){
   const q=p(k/18),r=p((k+1)/18)
   line16(0x48382c,q,r,.018)
   if(k%3!==2)quad16([0xa62f28,0xf0e9c8,0x195d86,0xfccb3f,0x26835f][(j+k)%5],q,r,[r[0],r[1]-.39,r[2]],[q[0],q[1]-.35,q[2]])
  }
 }
 for(let j=0;j<4;j++){
  let a=j*pi/2
  for(let d of [-1,1]){
   const p=(u,v)=>[x+(1.39*sin(a)+d*u*cos(a))*size,y+v*size,z+(1.39*cos(a)-d*u*sin(a))*size]
   line16(0x132433,p(.12,5.69),p(.53,5.88),.065)
   line16(0x132433,p(.53,5.88),p(1.01,5.83),.065)
   part(ball12,0x172b3a,...p(.56,5.59),.24*size,.24*size,.24*size)
   line16(0x172b3a,p(.25,5.6),p(.95,5.6),.048)
  }
 }
 solid8(x,z,11*size,11*size)
}
function bazaar18(x,z,a){
 const y=ground8(x,z)
 for(let k of [-1,0,1]){
 const t=z+k*1.04
 box(0x92613b,x,y+.37,t,1.11,.77,.98)
 for(let r=0;r<4;r++)box(0xba8750,x+.56*a,y+r*.18+.12,t,.044,.135,1)
 for(let n=0;n<10;n++)part(rock,[0xe09322,0xc3391d,0x92a53f][k+1],x+.26*sin(n),y+.83,t+n*.084-.4,.23,.21,.23)
 }
 box(0x765032,x,y+1.28,z,.08,2.62,.08)
 for(let n=0;n<12;n++){
 let p=k=>[x+1.84*sin(k*pi/6),y+2.15,z+1.84*cos(k*pi/6)]
 let q=p(n),r=p(n+1)
 quad16(n%2?0xf1cc5f:0xa6271b,[x,y+2.84,z],q,r,[x,y+2.84,z])
 }
}
function valley18(){
 const flush=()=>{let m=batch(town8);if(m)m.castShadow=m.receiveShadow=true}
 // Water-height corrections at the raised east bank and graded ends.
 river8.material=new T.MeshPhongMaterial({specular:0xaccfdb,shininess:63,color:0x398880,side:T.DoubleSide})
 river8.material.onBeforeCompile=s=>{
  s.uniforms.clock18=time18;s.uniforms.grain18={value:grainMap}
  s.vertexShader='varying vec2 water18;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nwater18=position.xy;')
  s.fragmentShader='uniform float clock18;uniform sampler2D grain18;varying vec2 water18;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float a=texture2D(grain18,water18*vec2(.005,.028)+vec2(-.004,.012)*clock18).r;
   float b=texture2D(grain18,water18*vec2(.012,.074)+vec2(-.022,-.017)*clock18).r;
   diffuseColor.rgb=mix(vec3(.026,.154,.162),vec3(.29,.53,.55),pow(a*.56+b*.44,3.2));
   float seam19=sin(.93*water18.y+3.41*a-.416*water18.x+3.52*clock18);
   float foam19=smoothstep(.925,.995,seam19)*smoothstep(.39,.76,b);
   diffuseColor.rgb+=vec3(.22,.29,.31)*foam19;
   diffuseColor.rgb*=.91+.145*sin(.162*water18.y+2.*a+.6*clock18);
   `).replace('#include <opaque_fragment>',`#include <opaque_fragment>
    if(reflectPass60)gl_FragColor.a=.22;`)
  s.uniforms.reflectPass60=daylight60.reflections
  s.fragmentShader='uniform bool reflectPass60;\n'+s.fragmentShader
 }
 for(const z of [-280,-160]){
 const sign=z===-280?1:-1
 for(let j=-1120;j<1160;j+=5){
  let depth=p=>9+sin(.044*p)*2.3+cos(.09*p)*1.5
  let at=(x,v)=>[x,v?-3:ground8(x,z)-.17,z+sign*(v?depth(x):-.35)]
  quad16(0x86887a,at(j,0),at(j+5,0),at(j+5,1),at(j,1))
  mark18(pts.length/3-6,4)
  if(locate(j,z).d>14&&noise18(j,z)>.15)plant18(j,ground8(j,z)-.28,z-sign*(1.5+noise18(z,j)*6),.55+.85*noise18(j,z),j%3?1:2)
  if(j%100===0)flush()
 }
 }
 flush()
 // Tree-covered rolling hills at the outer edges of the map.
 for(let k=0;k<4;k++){
 const east=k%2,side=k<2?1:-1
 const pointAt=(s,t)=>{
  let w=east?(side>0?1156:1116):(side>0?896:796)
  const p=(w+t)*side,x=east?p:s,z=east?s:p
  return [x,ground8(x,z)-.52+t*(.46+.15*sin(.023*s)+.075*cos(.065*s+.012*t)+.11*sin(.049*t+.016*s)),z]
 }
 for(let u=-1260;u<1260;u+=12){
  for(let t=0;t<288;t+=16){
   const p=pointAt(u,t)
   quad16(0x285328,p,pointAt(u+12,t),pointAt(u+12,t+16),pointAt(u,t+16));mark18(pts.length/3-6,t>76?4:3)
   if(t<100&&(t<40||noise18(u,t)>.59))plant18(p[0],p[1]-.96,p[2],1.4+.9*noise18(u,t),u%7?3:1)
  }
  if(u%120===0)flush()
 }
 flush()
 }
 for(let [x,z,size] of [[39,197,1.35],[-341,-98,1.23],[-894,-342,1.37],[519,345,1.2],[-562,-434,1.42],[744,93,1.2]]){
  if(!place10(x,z,10,10))continue
  chaitya18(x,z,size);flush()
 }
 for(let [x,z] of [[-947,-366],[-947,-409],[13,310],[13,371]]){
  if(locate(x,z).d>10){bazaar18(x,z,-1);solid8(x,z,1.2,3.1);flush()}
 }
 // Interrupted banks of service poles, with slack cables, insulators and fuse boxes.
 for(const e of roads){
  if(e.narrow||e.l<134||e.i===64||e.ridge)continue
  let last=null
  for(let s=29;s<e.l-19;s+=38){
   let [x,y,z]=coords15(e,s,-9.56)
   if(locate(x,z).d<9.2||z< -148&&z> -292||lots.some(l=>dist8(x,z,l.x,l.z)<41)){last=null;continue}
   box(0x787469,x,y+4.2,z,.205,8.91,.204)
   box(0x413939,x,y+8.08,z,2.9,.13,.16,0,e.angle)
   box(0xe0d5bd,x,y+1.22,z,.225,1.94,.223)
   for(let k of [-1,0,1]){
    let q=[x+k*e.dz,y+8.3,z-k*e.dx]
    box(0x332d21,...q,.129,.37,.125)
    if(!last)continue
    let p=last[k+1]
    const at=f=>[p[0]+f*(q[0]-p[0]),p[1]+f*(q[1]-p[1])-.82*sin(pi*f),p[2]+f*(q[2]-p[2])]
    for(let j=0;j<4;j++)line16(0x2e2825,at(j/4),at((j+1)/4),.031)
   }
   last=[-1,0,1].map(k=>[x+k*e.dz,y+8.3,z-k*e.dx])
  }
  flush()
 }
 // Soft clumps on the verge soften the road cut without putting obstacles on the lane.
 for(const e of roads){
  for(let s=23;s<e.l-23;s+=6.37){
   for(let a of [-1,1]){
    let w=noise18(e.i+s,a)
    if(w<.26)continue
    let [x,y,z]=coords15(e,s,a*((e.narrow?6.06:9.16)+3*w))
    if(locate(x,z).d<8||lake8(x,z)||lots.some(l=>dist8(x,z,l.x,l.z)<45))continue
    plant18(x,y-.36,z,.099+.18*w,3,true)
    if(w>.72&&e.ridge)plant18(x+a*e.dz*2.6,y-.69,z-a*e.dx*2.6,1+w*.34,1)
   }
  }
 }
 valleyTown19()
 for(const cell of cells18.values())cell.trees=cell.trees.filter(([x,y,z])=>!water19(x,z)&&!(abs(x)<22&&z>301&&z<401||x> -340&&x< -286&&z< -319&&z> -413))
 bake18()
}


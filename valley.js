// Yatra 0.3 • road surface, vehicle liveries, fuel stops and garage
function fuelPlaza(s){
 let x=verge23(s,10)-12,y=height(s)
 box(0x869094,x,y-.19,-s,10,.38,19)
 for(let a of [-1,1]){
 box(0x18473e,x,y+2.84,-s+5*a,.43,5.7,.43)
 box(0x006856,x+2,y+1,-s+4*a,1.05,2,1)
 box(0xe5ebe6,x+2,y+1.5,-s+4*a,1.12,.79,1.1)
 box(0x122329,x+2.62,y+1.55,-s+4*a,.11,.39,.76)
 }
 box(0x118265,x,y+5.7,-s,9,.77,16)
 box(0xf9c352,x,y+6.08,-s,9.09,.16,16.06)
 label(scene,'DIESEL  •  इन्धन',5,1.13,x,y+5.65,-s+8.1)
 label(scene,'FUEL   80 m',3,.85,X(s-80)-6,height(s-80)+2.9,80-s)
 box(0x454f4e,X(s-80)-6,height(s-80)+1.46,80-s,.13,3,.13)
}
const grain=document.createElement('canvas');grain.width=grain.height=256
let gr=grain.getContext('2d'),pixels=gr.createImageData(256,256)
for(let i=0;i<pixels.data.length;i+=4){let v=rand()*255;pixels.data.set([v,v,v,255],i)}
gr.putImageData(pixels,0,0)
let grainMap=new T.CanvasTexture(grain);grainMap.wrapS=grainMap.wrapT=T.RepeatWrapping
mat.onBeforeCompile=p=>{
 p.uniforms.grain={value:grainMap}
 p.vertexShader='varying vec3 terrainPos;\n'+p.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nterrainPos=position;')
 p.fragmentShader='uniform sampler2D grain; varying vec3 terrainPos;\n'+p.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec2 coord=terrainPos.xz+terrainPos.y*vec2(.37,.7);
 float textureFactor=texture2D(grain,coord*.17).r-.5;
 float detail=texture2D(grain,coord*.002).r-.5;
 diffuseColor.rgb*=1.+textureFactor*.25+detail*.15;
 if(abs(diffuseColor.g-.066)<.026 && abs(diffuseColor.b-diffuseColor.r)<.048){
 float grit=texture2D(grain,coord*.074).r;
 float tar=texture2D(grain,coord*vec2(.004,.0007)).r;
 diffuseColor.rgb*=.65+.39*grit+.31*tar;
 }`)
}
function livery(g,k){
 let {w,l,h}=specs[k],d=l/2
 const tile=document.createElement('canvas');tile.width=1024;tile.height=144
 let c=tile.getContext('2d')
 c.fillStyle=['#126580','#133940','#873024'][k];c.fillRect(0,0,1024,144)
 for(let j=0;j<4;j++){
 c.fillStyle=['#feae31','#f8e2af','#d25036','#166f76'][j]
 c.beginPath();c.moveTo(0,72+j*11);c.bezierCurveTo(280,204,650,10+j*14,1024,6+j*14);c.lineTo(1024,144);c.lineTo(0,144);c.fill()
 }
 c.fillStyle='#fff7d3';c.font='bold 49px sans-serif';c.fillText(k===2?'हिमाल   •   CARGO':'यात्रा    /    '+(k?'VALLEY EXPRESS':'RIVER LINE'),34,62,595)
 const tex=new T.CanvasTexture(tile);tex.colorSpace=T.SRGBColorSpace
 for(let a of [-1,1]){
 let side=new T.Mesh(new T.PlaneGeometry(k===2?5.2:l*.89,k===1?.56:k===0?.36:.75),new T.MeshBasicMaterial({map:tex}))
 side.rotation.y=a*pi/2;side.position.set(a*(w/2+.06),k===1?1.36:k===0?1.03:1.96,k===2?1.17:0);g.add(side)
 }
 label(g,'बा २ ख ०'+(k+1),.55,.14,0,.69,-d-.185,'#861423','#fff',pi)
 let lights={}
 for(let name of ['L','R','brake','beam']){
 let group=new T.Group();g.add(group)
 for(let a of [-1,1]){
 if(name==='L'&&a>0||name==='R'&&a<0)continue
 let light=new T.Mesh(cube,new T.MeshBasicMaterial({color:name==='brake'?0xff3028:name==='beam'?0xfff4cc:0xffab19}))
 light.position.set(w*.395*a,name==='L'||name==='R'?1.13:.94,name==='beam'?-d-.07:d+.07)
 light.scale.set(.34,name==='L'||name==='R'?.14:.235,.06);group.add(light)
 }
 group.visible=false;lights[name]=group
 }
 g.userData.lights=lights
}
fleet.forEach(livery)
const depot=new T.Group();scene.add(depot);depot.position.set(0,40,120)
box(0x495b62,0,-.25,0,48,.48,48)
for(let i=-18;i<=18;i+=3){box(0x364448,i,0,0,.025,.015,40);box(0x364448,0,0,i,40,.015,.025)}
for(let a of [-1,1]){
 box(0xffbf43,a*2,.012,0,.11,.02,14)
 for(let j=-6;j<7;j++)box(0xfdb234,a*2.42,.013,j,.42,.018,.14,0,.49)
}
box(0x263b44,-8,4,0,.3,9,36)
box(0x304650,0,4,10,32,9,.4)
for(let z=-14;z<=10;z+=4){
 box(0x172b35,-7.7,4,z,.45,9,.41)
 box(0xf4ad32,-7.7,1,z,.5,2,.45)
 box(0x1e323a,0,8,z,22,.45,.37)
 box(0xfff9d6,0,7.76,z,8,.12,.23)
}
for(let i=0;i<28;i++)box(0x435860,-1,.2+i*.205,9.7,9,.18,.09)
box(0xffb02b,-1,6.15,9.66,10,.14,.15)
label(depot,'यात्रा   /   ०३',5,1.24,-1,5,9.55,'#172d35','#ffce65',pi)
for(let i=0;i<3;i++)for(let j=0;j<3;j++)part(cyl,0x162329,-6.4,.21+.42*j,2+i*1.3,1.1,.4,1.1)
const floor12=batch(depot);floor12.receiveShadow=true
let orbit=.73,dragX
renderer.domElement.onpointerdown=e=>{dragX=e.clientX}
function spinGarage(){
 const menuEl=document.getElementById('shade')
 menuEl.onpointerdown=e=>{dragX=e.clientX;menuEl.setPointerCapture(e.pointerId)}
 menuEl.onpointermove=e=>{if(menuEl.hasPointerCapture(e.pointerId)){orbit=showroom?orbit+(e.clientX-dragX)*.011:clamp(orbit+(e.clientX-dragX)*.011,-.4,2.14);if(showroom)elevation9=clamp((.5-e.clientY/innerHeight)*11,-1.5,6);dragX=e.clientX}}
}
const head=new T.SpotLight(0xfff0c3,0,65,.46,.58,1.25);scene.add(head,head.target)
const hemi=scene.children.find(o=>o.isHemisphereLight)
let signal='',beams=0
function lightWorld(t){
 const home=mode==='menu',r=tr
 const dynamic=!home&&autoSchedule39(r),hourAngle=dynamic?(scheduleHour39(r)-12)*pi/12:0
 let darkness=home?0:dynamic?clamp(.5-.72*cos(hourAngle),0,1):state.time===1?.53:state.time===2?1:0
 let mist=state.weather===2?.83:wet()
 sky.material.uniforms.east10.value=dynamic?sin(hourAngle):1;sky.material.uniforms.darkness.value=darkness
 sun.color.setRGB(1,.89-.27*sin(pi*darkness),.76-.42*sin(pi*darkness));sun.intensity=(2.05-1.66*mist)*(1-darkness)
 hemi.intensity=1.77-1.41*darkness
 hemi.color.setRGB(1-.53*darkness,.97-.35*darkness,1)
 scene.fog.color.set(state.weather===2?0xd0dcdf:mist>.2?0x9aafbc:0xc5dedc).lerp(new T.Color(0x13223d),darkness)
 let on=!home&&(isWorld()?tunnel15(r):inTunnel(r.s))||!home&&(beams===3||beams===1||beams===0&&(darkness>.35||mist>.3))
 head.intensity=on?(beams===3?1320:580):0;head.distance=beams===3?148:85;head.angle=beams===3?.32:.46;head.penumbra=.58
 head.castShadow=on&&state.quality>=2&&!state.eco&&scale19>.72
 if(head.castShadow){
 head.shadow.mapSize.set(512,512);head.shadow.bias=-.00024;head.shadow.normalBias=.045;head.shadow.camera.near=.68
 }
 if(on){
 head.position.copy(fleet[state.k].position).add(new V(0,1.24,-car().l/2-1.34).applyAxisAngle(new V(0,1,0),r.yaw))
 head.target.position.copy(head.position).add(new V(0,-1.65+(isWorld()?grade8():roadGrade(r.s))*(beams===3?40:15),beams===3?-40:-15).applyAxisAngle(new V(0,1,0),r.yaw))
 }
 let lights=fleet[state.k].userData.lights
 lights.beam.visible=on;lights.brake.visible=!home&&(!!keys.brake||padBrake||tr.hand||on)
 for(let lamp of lights.brake.children)lamp.material.color.set(keys.brake||padBrake||tr?.hand?0xff3028:0x991c15)
 for(let a of ['L','R'])lights[a].visible=!home&&(signal===a||r?.hazard42)&&t%880<440
}
function tone(freq,duration,volume,type='sine'){
 if(!ctx||!state.audio)return
 let voice=ctx.createOscillator(),env=ctx.createGain()
 voice.type=type;voice.frequency.value=freq;env.gain.value=volume;env.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+duration)
 voice.connect(env);env.connect(ctx.destination);voice.start();voice.stop(ctx.currentTime+duration)
}
function honk(){if(tr)tr.horn26=tr.clock+2.4;if(isWorld()){reply15();flash17()};initSound();if(festivalHorn34())return;if(customHorn38())return;if([2,3,4,5,19,22].includes(modelID())){if(state.music31===4)airHorn19();else music23();return}if(state.horn){melody();return}airHorn19()}
function flash(a){if(tr)tr.hazard42=false;signal=signal===a?'':a;tone(680,.045,.08)}
function lamps(){beams=(beams+1)%4;notice(L('Headlights ','बत्ती ')+L(['AUTO','ON','OFF','HIGH'][beams],['स्वतः','चालु','बन्द','तेज'][beams]))}
function impact(speed){
 if(tr.cool>0||speed<1)return
 const before=tr.damage;tr.cool=2;tr.damage=min(100,tr.damage+Math.ceil(speed*1.13));tr.contact32='Route obstacle';reportHit32(tr);vehicleImpact38(tr,speed,sin(tr.yaw),cos(tr.yaw),before,'obstacle')
 tone(57,.55,.3,'sawtooth');cruise=false
 notice(L('Damage ','क्षति ')+tr.damage+'%')
}
function service(){
 if(!atPump()||abs(tr.v)>.3||tr.repair31)return
 log10();if(tr.failed)tr.engine=true;tr.gearWear13=tr.mud13=0;tr.air=100;tr.line17=0;tr.fade17=false;tr.heat11=35;tr.failed=false;tr.tyre=100;tr.temp=68;tr.flat=false;tr.brakeWear=0;tr.v=0;cruise=false;tr.replenished+=100-tr.fuel;tr.fixed+=tr.damage;tr.fuel=100;tr.damage=0
 save();tone(920,.5,.16);notice(L('Tank full • Repaired','ट्याङ्की भरियो • मर्मत भयो'))
}
function atPump(){if(isWorld())return lots.some(v=>dist8(v.x,v.z,tr.x,-tr.s)<22);return stations.some(s=>abs(s-tr.s)<10)&&tr.x-X(tr.s)<-1}
const walkers=[]
for(let i=0;i<5;i++){
 let g=new T.Group();scene.add(g)
 part(rock,0xbc815b,0,1.51,0,.34,.41,.34)
 part(rock,0x322823,0,1.64,0,.36,.22,.39)
 box([0xa33443,0x385568,0xe6a332,0x236e69,0x722643][i],0,1,0,.43,.69,.26)
 for(let a of [-1,1])box(0xb97654,.265*a,1,0,.097,.51,.14)
 batch(g)
 let legs=[]
 for(let a of [-1,1]){
 let pivot=new T.Group();g.add(pivot);pivot.position.set(a*.11,.7,0)
 box(0x233141,0,-.32,0,.175,.67,.2)
 box(0x201f24,0,-.65,-.04,.18,.1,.28)
 batch(pivot);legs.push(pivot)
 }
 g.visible=false;walkers.push({g,legs})
}
let boarding=0
function board(){
 if(typeof tollAction49==='function'&&tollAction49(tr))return;
 if(isWorld())return action9()
 if(mode!=='drive'||!parked()||boarding)return
 if(lesson){schoolStop();return}
 if(!tr.engine||walking)return
 if(startTip26(tr.loaded&&target()===endpoint()))return
 announce(!tr.loaded?"board":target()===endpoint()?"finish":"leave")
 tr.v=0;keys={};cruise=false;boarding=2.65;if(!freight9())beginBoarding39(tr);tone(780,.26,.09)
}
function passengers(){
 const active=mode!=='menu'&&state.k!==2&&abs(target()-tr.s)<110&&target()<endpoint()
 const count=active?Math.min(walkers.length,(boarding?(tr.serviceQueue39||servicePlan39(tr)):servicePlan39(tr)).board):0
 walkers.forEach(({g,legs},i)=>{
 let u=boarding?clamp((2.65-boarding-i*.29)/1.39,0,1):0
 g.visible=active&&i<count&&u<1
 if(!g.visible)return
 let a=target()+i*.77-2,entrance=new V(-car().w*.45,0,fleet[state.k].userData.door.z).applyAxisAngle(new V(0,1,0),tr.yaw),b=tr.s-entrance.z
 g.position.set((X(a)-5.9)*(1-u)+(tr.x+entrance.x)*u,height(a)*(1-u)+height(b)*u+.32*u*u,-a*(1-u)-b*u)
 g.rotation.y=-pi/2+ang(a)
 legs[0].rotation.x=sin(u*17)*.55;legs[1].rotation.x=-legs[0].rotation.x
 })
}
let harmonics=[]
function engineLayers(){diesel();
 for(let i of [2,3.02,5]){
 let o=ctx.createOscillator(),v=ctx.createGain();o.type=i===5?'triangle':'sine';v.gain.value=.55/i;o.connect(v);v.connect(gain);o.start();harmonics.push([o,i])
 }
}
function motor(u,th){
 cylinders19(th);boost(u,th&&![8,13,23].includes(modelID()));osc.type=[8,13,23].includes(modelID())?"sine":["triangle","sine","sawtooth"][state.pipe11];let base=catalogue[modelID()][4],gear=min(5,Math.floor(u/4.5))
 base*=([1,.91,1.13][state.pipe11]);let pitch=state.gears&&!tr.rev?base+(keys.clutch||!tr.gear?0:min(1.18,u/speedCap(tr.gear)))*78+(th?6:0):base+(u/(1+gear*.48))*6+(th?7:0)
 if([8,13,23].includes(modelID()))pitch=102+u*16;osc.frequency.setTargetAtTime(pitch,ctx.currentTime,.075)
 for(let [o,i] of harmonics)o.frequency.setTargetAtTime(pitch*i,ctx.currentTime,.085)
 gain.gain.value=state.audio ? .5*([8,13,23].includes(modelID())?(th?.03:.005):th?.094:.037)*(windowDown&&cam===1?1.38:1):0
}
// Predict distance along the route, sampling gradients and grip over the approach.
function brakingDistance(){
 let s=tr.s,u=abs(tr.v),dir=tr.rev?-1:1
 for(let i=0;u>.05&&i<160;i++){
 let gradient=roadGrade(s)
 let decel=stopping(s)+7*gradient*dir
 let v=max(0,u-decel*.1)
 s+=dir*(u+v)*.05*cos(ang(s))
 u=v
 }
 return abs(s-tr.s)
}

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

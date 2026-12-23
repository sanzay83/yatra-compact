// Camera feeds, instrument clusters, transmission and tire motion.
const qualityWidths=[840,1120,1440,1920]
function quality(){
 scale19=1;slow19=good19=0;resize19();textureQuality31();if(typeof realismTier51==="function")realismTier51()
 for(let m of mirrors){let w=state.eco?72:state.flag19&&state.quality===3?304:[72,96,160,256][state.quality];m.rt.setSize(w,Math.round(w*1.25))}
}
function driveGear(){
 if(tr.rev)return 'R'
 return state.gears?(tr.gear?'M'+tr.gear:'N'):'D'+(typeof d48active==='function'&&d48active()?tr.autoGear48||1:min(6,1+Math.floor(abs(tr.v)/4.6)))
}
function shiftGear(delta){
 if(mode!=='drive'||!state.gears||tr.rev||boarding)return
 if(state.gears===2&&!keys.clutch){if(abs(tr.v)>1)grind13(2);notice(L('Hold clutch to shift','क्लच थिच्नुहोस्'));tone(96,.16,.07);return}
 let gear=clamp(tr.gear+delta,0,6)
 if(gear&&abs(tr.v)>speedCap(gear)*1.18){grind13(4);notice(L('Slow down first','गति घटाउनुहोस्'));return}
 tr.gear=gear;cruise=false;tone(147,.06,.08)
}
function speedCap(g){return car().top*[0,.24,.4,.57,.73,.88,1][g]}
function engineReady(){
 return !state.gears||(!(state.gears===2&&keys.clutch)&&(tr.rev||tr.gear>0&&abs(tr.v)<speedCap(tr.gear)))
}
function torque(){
 if([8,13,23].includes(modelID()))return 1.13-.2*min(1,abs(tr.v)/15);if(tr.rev)return 1
 let n=state.gears?tr.gear:1+Math.floor(abs(tr.v)/4.6);
 if(typeof d48active==='function'&&d48active()){
  if(!state.gears)return 1;
  const ratio=abs(tr.v)/Math.max(.1,speedCap(n));
  return n===1?1.13:clamp(.48+ratio*.58,.48,1.025);
 }
 return (state.gears?(n===1?1.13:clamp(.55+abs(tr.v)/speedCap(n),.55,1)):1)*(1.045-.16*((rpm10()-1570)/1100)**2)
}
function driveInputs(){
 show('shifts',state.gears>0);show('clutch',state.gears===2)
 $('clutch').textContent=L('CLUTCH','क्लच')
 if(tr)tr.gear??=1
}
function axlePose(m,r){
 let data=m.userData
 let s=r?r.s:0
 for(let {a,z,pivot,hub,R} of data.axles){
 let j=s-z,bump=r?(tyreDip12(r,a,z)+.009*sin(j*1.46+a)+.012*sin(j*.82)+.047*Math.exp(-Math.pow(((j+59)%118-59)/.85,2))*(a<0?1:.3)):0
 pivot.position.y=R+(r?spring13(pivot,bump):0)+(r?.pitch||0)*z-(m.rotation.z*pivot.position.x)
 pivot.rotation.y=z<0&&r?r.steer*.34:0
 hub.rotation.x=-(r?.wheelDist||0)/R
 }
 if(data.door){
 let f=r&&r.door?1:r&&(boarding||r.handling)?clamp(min(2.65-(boarding||r.handling),boarding||r.handling)/.43,0,1):0
 f=f*f*(3-2*f)
 data.door.panel.position.z=data.door.z+f*1.23
 data.door.panel.position.x=-specs[fleet.indexOf(m)].w/2-.09-.13*f
 }
}
function aiStep(a,r,dt){
 let dist=a.s-r.s
 if(dist< -48||dist>2392){
 a.s=Math.max(r.s+250,...traffic.filter(b=>b!==a).map(b=>b.s))+130+rand()*64
 dist=a.s-r.s
 }
 let next=Infinity
 for(let b of traffic)if(b!==a&&a.s>b.s)next=min(next,a.s-b.s)
 let curve=abs(ang(a.s)-ang(a.s-24)),limit=(a.speedLimit-curve*7)*(1-.16*a.rain)
 const line24=gate24(a,-1)
 let targetSpeed=min(max(5,limit),max(0,(next-14)*.55),approach24(line24))
 let conflict=dist>0&&dist<65&&r.x-X(r.s)>-.4
 if(conflict)targetSpeed=min(targetSpeed,max(0,(dist-12)*.32))
 if(a.hitUntil39>r.clock)targetSpeed=0
 a.speed+=clamp(targetSpeed-a.speed,-5*dt,1.6*dt)
 a.offset+=((conflict?3.24:2.45)-a.offset)*dt*2
 a.s-=min(line24,dt*a.speed);if(line24<.02)a.speed=0
}
const mirrors=[]
for(let sign of [-1,1]){
 let camSide=new T.PerspectiveCamera(56,.8,.1,180)
 let rt=new T.WebGLRenderTarget(136,170)
 rt.texture.repeat.x=-1;rt.texture.offset.x=1
 let body=new T.Group();cab.add(body)
 box(0x101419,0,0,-.013,.158,.197,.02)
 box(0x44505b,0,-.102,-.012,.104,.016,.013)
 batch(body)
 let screen=new T.Mesh(new T.PlaneGeometry(.144,.18),new T.MeshBasicMaterial({map:rt.texture,toneMapped:false}))
 body.add(screen);mirrors.push({sign,camSide,rt,body})
}
let mirrorTick=-1000,mirrorIndex=0
function sideViews(t){
 if(!cab.visible||tr.fold22)return

 if(t-mirrorTick<(state.eco?185:[130,87,55,35][state.quality]))return
 let set=mirrorTick<0||!saver31&&!state.eco&&t-mirrorTick>450&&(!state.adapt||load13<25)?mirrors:[mirrors[(mirrorIndex++)%2]]
 mirrorTick=t
 cab.visible=false
 for(let {sign,camSide,rt} of set){
 camSide.position.copy(fleet[state.k].position).add(new V(sign*(car().w*.5+.26),car().h*.69,-car().l*.45).applyAxisAngle(new V(0,1,0),tr.yaw))
 camSide.rotation.order='YXZ';camSide.rotation.set(-(heavy17()?.194:.227)+((state.pitch32??2)-2)*.028-fleet[state.k].rotation.x,tr.yaw+pi+sign*((heavy17()?.168:.14)+(state.mirror+((sign>0?state.right32:state.left32)??2)*3-6)*pi/180),0)
 const skyBg=scene.background;scene.background=scene.fog.color;renderer.setRenderTarget(rt);renderer.render(scene,camSide);scene.background=skyBg
 }
 renderer.setRenderTarget(null);cab.visible=true
}
const interiors=[]
for(let i=0;i<3;i++){
 const pack=new T.Group();cab.add(pack)
 let edge=[0x8497a2,0xb78044,0xb84728][i]
 box(edge,-.18,-.318,-.699,1.54,.02,.024)
 for(let j=0;j<4+i;j++)box(0x0b131c,-.35+j*.034,-.277,-.714,.024,.045,.022)
 for(let j=0;j<6;j++)box(j===i?0xfbd16d:0x42525c,.24+.036*j,-.273,-.714,.027,.042,.022)
 if(i===0){
 for(let a of [-1,1])part(cyl,0x304958,a*.207,-.282,-.717,.084,.035,.084,0,0,pi/2)
 }else if(i===1){
 for(let a of [-1,1])for(let j=0;j<7;j++)box(j%2?0x7a2926:0xc46238,a*(.88+j*.016),.147,-.99,.024,.72,.044)
 for(let j=-7;j<=7;j++)part(rock,j%2?0xffc975:0xab5328,j*.117,.443,-.98,.037,.08,.035)
 }else{
 box(0x273a45,.274,.421,-.96,.36,.094,.04)
 for(let j=0;j<9;j++)box(0x657982,.156+j*.031,.42,-.932,.014,.044,.011)
 }
 batch(pack);interiors.push(pack)
}
const screenTex=instrument.material.map
screenTex.image.width=640;screenTex.image.height=206
instrument.scale.set(1.54,1.82,1);instrument.position.set(0,-.23,-.686)
wheel.position.y=-.405
let dashKey=''
function cluster(t=performance.now()){
 for(let i=0;i<3;i++)interiors[i].visible=i===state.k
 wheel.rotation.z=tr.steer*(heavy17()?3.8:2.9)
 if(clusterDue42(t,tr))instruments12()

}
// Distant horizon. Irregular ridgelines at several depths with sun-facing snow.
const himalaya=new T.Group();scene.add(himalaya)
function ridgeLayer(radius,base,relief,shift,light,shade,snow){
 const N=960
 function vertex(i,j){
 let a=i*2*pi/N,b=a+shift; a+=j*.012*sin(11*b+.14*j)+j*.0025*cos(b*37)
 let peak=.48+.12*sin(b*13)+.095*cos(27*b)+.18*cos(b*7)+.05*sin(b*51)+.032*cos(89*b)+.022*sin(179*b)+.017*sin(113*b+sin(49*b)*4.)
 let f=j/12,r=radius*(1-.28*f-.025*sin(i*.28+j*.41)*f)
 let y=radius*(base+peak*relief-(.59+sin(b*9)*.07)*f+.012*sin(j*2.17+i*.19)*sin(j))
 return [r*sin(a),y,-r*cos(a)]
 }
 for(let i=0;i<N;i++)for(let j=0;j<12;j++){
 const A=vertex(i,j),B=vertex(i+1,j),C=vertex(i,j+1),D=vertex(i+1,j+1)
 let lit=clamp(.5+(A[1]-B[1])/radius*22+.22*cos(i*.54+j*.53),.04,.99)
 color.set(shade).lerp(new T.Color(light),lit)
 if(snow&&A[1]/radius>.153+.021*sin(i*.184)+.017*cos(i*.056)+.041*rand()&&j<2+rand()*2.5)
 color.set(0x8ba9cc).lerp(new T.Color(0xfffcf2),lit)
 for(let v of [A,B,C])point(...v);color.multiplyScalar(.75+.30*rand());for(let v of [C,B,D])point(...v)
 }
 let m=batch(himalaya)
 m.material=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,fog:false})
}
ridgeLayer(830,.079,.34,0,0xb1c4d0,0x587999,true)
ridgeLayer(570,.036,.13,.21,0x719895,0x3e636c,false)
function horizon(){
 himalaya.visible=mode!=='menu'&&!range18.image
 if(!himalaya.visible)return
 let night=sky.material.uniforms.darkness.value
 himalaya.position.copy(camera.position)
 himalaya.rotation.y=tr.s*.000061
 for(let m of himalaya.children){m.visible=state.weather!==2;m.material.color.setRGB(1-.986*night,1-.972*night-.16*sin(night*pi),1-.923*night-.31*sin(night*pi))}
}

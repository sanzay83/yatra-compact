// Route choices, input preferences and weather for v0.2.
function endpoint(){return !lesson&&state.region?corridors[state.region].at(-1)[0]:state.cross?30000:state.express?15000:state.long?6000:car().end}
function earnings(){return !lesson&&state.free?0:!lesson&&state.region?Math.round(endpoint()*[.83,1.16,1.34][state.k]):state.cross?[22200,31400,36600][state.k]:state.express?[10800,14800,17500][state.k]:state.long?[4600,6500,7900][state.k]:car().pay}
function remainingStops(){return !lesson&&state.region&&!state.free&&state.k!==2?corridors[state.region].slice(1).map(p=>p[0]):state.cross&&state.k!==2?places.slice(1).map(p=>p[0]):state.express&&state.k!==2?[1650,3650,6000,8300,11400,15000]:state.long&&state.k!==2?[1650,3650,6000]:[endpoint()]}
function nextStop(){return !tr.loaded?36:remainingStops()[tr.stage||0]}
function toggleRoute(){
 if(!state.trip&&!routeOK24(modelID(),0))return dispatch24()
 if(state.trip)return
 if(state.region)return dispatch()
 if(state.cross){state.cross=state.express=state.long=false}else if(state.express)state.cross=true;else if(state.long){state.express=true}else state.long=true;refresh();save()
}
function options(){
 const w=[L('Clear','सफा'),L('Rain','वर्षा'),L('Fog','कुहिरो'),L('Changing','परिवर्तनशील'),L('Monsoon','मनसुन')]
 panel(L('Drive setup','सेटिङ'),L('Settings apply immediately and are saved.','सेटिङ स्वतः सुरक्षित हुन्छ।'),[
 [L('Driver console','ड्राइभर प्यानल'),'console22()'],[L('Voice packs','आवाज प्याक'),'voiceMenu20(false)'],[L('Flagship','उच्चतम')+' · '+(state.flag19?'ON':'OFF'),'flagship19()'],[L('Controls & compatibility','नियन्त्रण र अनुकूलता'),'settings11()'],[L('Battery saver','ब्याट्री बचत')+' · '+(state.eco?'ON · 30':'OFF'),'power10()'],[L('Graphics • ','ग्राफिक्स • ')+L(['Low','Medium','High','Ultra'][state.quality],['न्यून','मध्यम','उच्च','अति उच्च'][state.quality]),"setting('quality',4)"],
 [L('Gears • ','गियर • ')+[L('Automatic','स्वचालित'),L('Sequential','क्रमिक'),L('Manual + clutch','म्यानुअल र क्लच')][state.gears],"setting('gears',3)"],
 [L('Time • ','समय • ')+[L('Day','दिन'),L('Dusk','साँझ'),L('Night','रात'),L('Cycle','चक्र')][state.time],"setting('time',4)"],
 [L('Weather • ','मौसम • ')+w[state.weather],"setting('weather',5)"],
 [L('Steering • ','स्टेयरिङ • ')+(state.manual?L('Manual','म्यानुअल'):L('Assisted','सहायता')),"setting('manual',2)"],
 [L('Control • ','नियन्त्रण • ')+(state.wheel?L('Wheel','पाङ्ग्रा'):L('Arrows','तीर')),"setting('wheel',2)"],
 ['FPS • '+[30,45,60,90,120][state.fps],"setting('fps',5)"],
 [L('FPS monitor • ','फ्रेम दर • ')+(state.monitor?L('ON','चालु'):L('OFF','बन्द')),"setting('monitor',2)"],
 [L('Auto gas • ','स्वचालित ग्यास • ')+(state.auto?L('On','चालु'):L('Off','बन्द')),"setting('auto',2)"],
 ...[['gyro','Tilt steering','ढल्काएर मोड्ने'],['adapt','Auto graphics','स्वचालित ग्राफिक्स'],['hill','Hill hold','उकालो रोक']].map(([k,a,b])=>[L(a,b)+' • '+(state[k]?L('On','चालु'):L('Off','बन्द')),"setting('"+k+"',2)"]),
 [L('Handling & world','नियन्त्रण र संसार'),'advanced9()'],[L('Done','ठीक छ'),"if(mode==='pause'){mode='drive';pause()}else closePanel()"]]);$('panel').className='setup'
}
function setting(key,n){state[key]=(state[key]+1)%n;cruise=false;if(key==='quality'){state.flag19=false;quality()};inputMode();save();options()}
let turn=0,cruise=false
function inputMode(){driveInputs();turn=0;show('dial',!!state.wheel);show('steer',!state.wheel);$('gas').textContent=state.auto?L('AUTO','अटो'):L('GAS','ग्यास')}
function bindWheel(){
 const d=$('dial')
 let origin=0
 d.onpointerdown=e=>{origin=e.clientX;d.setPointerCapture(e.pointerId)}
 d.onpointermove=e=>{if(d.hasPointerCapture(e.pointerId))turn=wheelDrag46(origin-e.clientX,d.offsetWidth,lesson?0:state.wheel46)}
 d.onpointerup=d.onlostpointercapture=d.onpointercancel=()=>turn=0
}
function wet(at=tr?.s){
 if(lesson||typeof rainFront45!=='function'){
  if(state.weather===4||state.weather===1)return 1
  if(state.weather!==3||mode==='menu'||!tr)return 0
  const f=isWorld()?(tr.clock*13+150)%1700:(at+150)%1700
  return clamp(min((f-400)/170,(1280-f)/170),0,1)
 }
 if(mode==='menu'||!tr)return state.weather===4||state.weather===1?1:0
 return rainFront45(state.weather,tr.clock,at,isWorld())
}
function stopping(at=tr.s){return car().stop*(tr.grip13??1)*(1-.20*abs((tr.front13??.52)-.52))*(1-.49*clamp(((tr?.heat11||0)-350)/260,0,1))*grip(at)*(1+.18*mod(1))*(1-.0016*(tr.brakeWear||0))*(tr.flat?.71:1)*(tr.fade17?0:1)*(1-.31*(typeof roadGripWater45==="function"?roadGripWater45(at):wet(at)))*(tr.loaded?[.94,.88,.8][state.k]:1)*(1-tr.damage*.0012)}
function autoPress(id){
 if(id==='brake'){cruise=false;return}
 if(id==='gas'&&state.auto&&!tr.rev&&!keys.brake)cruise=!cruise
}
let wiped13=new Float64Array(285),drizzle=[],lastWeather=''
function climate(t){
 let a=wet(),fog=state.weather===2,c=fog?.83:a
 let id=String(Math.round(c*40))+fog
 scene.fog.density=fog?.014:.00285+a*.0046
 if(id!==lastWeather){
 scene.fog.color.set(fog?0xd0dcdf:a>.2?0x9aafbc:0xc5dedc)
 sky.material.uniforms.cloud.value=c
 sun.intensity=2.05-1.66*c
 mat.color.setRGB(1-.28*c,1-.21*c,1-.1*c)
 lastWeather=id
 }
 let r=$('rain')
 r.hidden=a<.03||!!(tr&&mode!=="menu"&&(isWorld()?tunnel15(tr):inTunnel(tr.s)))
 if(r.hidden)return
 if(!drizzle.length){r.width=1000;r.height=500;for(let i=0;i<280;i++)drizzle.push([rand()*1100,rand()*500,rand()])}
 let cx=r.getContext('2d')
 cx.clearRect(0,0,1000,500)
 cx.save()
 if(cab.visible){
 cx.beginPath()
 cx.moveTo(24,0);cx.lineTo(896,0);cx.lineTo(974,312);cx.lineTo(8,312);cx.closePath()

 cx.clip('evenodd')
 }
 cx.strokeStyle='rgba(225,245,255,'+(.48*a)+')';cx.lineWidth=1.1;cx.beginPath()
 const streaks=Math.min(drizzle.length,rainBudget46(Math.round((state.eco?130:280)*(.18+.82*a)),perfTier42()))
 for(let i=0;i<streaks;i++){
 const [x,y,z]=drizzle[i]
 let py=(y+t*(.54+z*.25))%500,px=x-py*(.16+.09*sin(t*.0017))
 cx.moveTo(px,py);cx.lineTo(px-2,py+6+z*(state.weather===4?13+22*a:12))
 }
 cx.stroke()
 if(cab.visible){
 glass31(cx,t,a)
 let f=wipe===0?0:(1-cos(t*(wipe===2?.009:.005)))*.5
 for(let i=0;i<rainBudget46(Math.round((state.eco?88:state.weather===4?285:190)*(.24+.76*a)),perfTier42());i++){
 let x=(i*197.3)%995,y=(i*103.6+t*(.004+.002*(i%6)+.00032*abs(tr.v)))%402,dx=490+(x>=490?410:0)-x,dy=310-y
 let radius=Math.hypot(dx,dy)
 if(wipe&&radius>60&&radius<350&&abs(Math.atan2(dy,dx)-.095-f*.91)<.21)wiped13[i]=t
 if(wiped13[i]&&t-wiped13[i]<360+(i%5)*83)continue
 if(i%6===0){cx.beginPath();cx.moveTo(x,y);cx.quadraticCurveTo(x+4,y-13,x+2+sin(t*.002)*4,y-19-16*a);cx.strokeStyle='rgba(194,226,240,.33)';cx.lineWidth=1.45;cx.stroke()}
 cx.beginPath();cx.ellipse(x,y,1.1+(i%3),1.85+(i%4),.19,0,Math.PI*2);cx.fillStyle="rgba(18,47,61,.19)";cx.fill();cx.fillStyle="rgba(242,251,255,.72)";cx.fillRect(x-.7,y-1.5,1.3,.92);cx.strokeStyle="rgba(209,237,255,.52)";cx.stroke()
 }
 for(let i=0;i<2;i++){
 cx.save()
 cx.translate(490+410*i,310)
 cx.rotate(.06+f*.91);cx.shadowColor="#111b";cx.shadowBlur=3;cx.shadowOffsetY=2
 cx.lineCap='round'
 cx.lineWidth=6;cx.strokeStyle='#202c30'
 cx.beginPath();cx.moveTo(0,0);cx.lineTo(-180,-13);cx.stroke()
 cx.lineWidth=8;cx.beginPath();cx.moveTo(-70,-17);cx.lineTo(-345,-17);cx.stroke()
 cx.restore()
 }
 }
 cx.restore()
}

// Small rear camera rendered only when the cockpit is in view.
const rearTarget=new T.WebGLRenderTarget(256,80), rearCam=new T.PerspectiveCamera(32,3.2,.09,170)
rearTarget.texture.repeat.x=-1
rearTarget.texture.offset.x=1
let rearGlass=new T.Mesh(new T.PlaneGeometry(.31,.082),new T.MeshBasicMaterial({map:rearTarget.texture}))
rearGlass.position.set(-.49,.35,-.893)
cab.add(rearGlass)
let rearTime=-200
function renderRear(t){
 if(state.rearCam45===false||!cab.visible||t-rearTime<[220,145,100,70][state.quality])return
 rearTime=t
 rearCam.position.set(tr.x,(isWorld()?rideY28(tr.x,-tr.s,tr.yaw):height(tr.s))+car().h*.78,-tr.s)
 rearCam.position.add(new V(0,0,car().l*.5+.1).applyAxisAngle(new V(0,1,0),tr.yaw))
 rearCam.rotation.order='YXZ'
 rearCam.rotation.set(-.14-fleet[state.k].rotation.x,tr.yaw+pi,0)
 cab.visible=false
 const skyBg=scene.background;scene.background=scene.fog.color;renderer.setRenderTarget(rearTarget);renderer.render(scene,rearCam);renderer.setRenderTarget(null);scene.background=skyBg
 cab.visible=true
}

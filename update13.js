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

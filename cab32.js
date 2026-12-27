// Recordings are engine families. EVs keep their motor and inverter layers.
const clips32=[],loops32=[],pitches32=[.98,.94,.89,1.05,.86,.81,1.15,.9,0,1.08,1.05,1.18,1.28,0,1.01,1.12,1.09,1.13,.84,.98,1.14,1.06,.8,0]
function silence32(){for(const a of loops32)if(a)a.gain.gain.value=0}
function sample32(throttle){
 const i=modelID(),p=pitches32[i],n=[6,17].includes(i)?0:state.k
 if(!p||!ctx||!state.audio||mode!=='drive'||!tr.engine||!gain){silence32();return}
 if(typeof samples32==='undefined'){graphics62.load('engine');return}
 if(!clips32[n]){
  clips32[n]=1
  const data=Uint8Array.from(atob(samples32[n]),x=>x.charCodeAt(0))
  ctx.decodeAudioData(data.buffer,b=>{clips32[n]=b},()=>{clips32[n]=-1});return
 }
 if(!clips32[n].duration)return
 if(!loops32[n]){
  const s=ctx.createBufferSource(),g=ctx.createGain(),f=ctx.createBiquadFilter()
  s.buffer=clips32[n];s.loop=true;g.gain.value=0;f.type='lowpass';s.connect(f);f.connect(g);g.connect(gain);s.start()
  loops32[n]={s,gain:g,f}
 }
 for(let k=0;k<loops32.length;k++)if(loops32[k]&&k!==n)loops32[k].gain.gain.value=0
 const a=loops32[n],t=ctx.currentTime
 a.gain.gain.setTargetAtTime(throttle?.68:1.1,t,.06)
 a.f.frequency.setTargetAtTime(cam===1&&!windowDown?1390:4500,t,.15)
 a.s.playbackRate.setTargetAtTime(p*clamp(.73+rpm10()/2760,.81,1.95),t,.086)
}
function cabSet32(k,n,initial){
 state[k]=((state[k]??initial)+1)%n;save();cabMenu32()
}
function cabMenu32(){
 const entry=(k,label,values,start=2)=>[label+' · '+values[state[k]??start],"cabSet32('"+k+"',"+values.length+","+start+")"]
 const mirror=['−6°','−3°','0°','+3°','+6°']
 grid(L('Driver position','चालकको सिट'),modelName(modelID())+' · '+L('Tap a setting to cycle it. Changes are saved with this driver.','सेटिङ बदल्न थिच्नुहोस्।'),[
 entry('left32','Left mirror',mirror),entry('right32','Right mirror',mirror),entry('pitch32','Mirror elevation',['Low','Down','Level','Up','High']),
 entry('slide32','Seat offset',['−8 cm','−4 cm','Centre','+4 cm','+8 cm']),entry('depth26','Seat depth',['Normal','Forward','Back'],0),
 entry('reflection32','Windscreen',['Clear','Light reflection','Deep reflection'],1),
 entry('switch32','Dashboard switches',['Hidden','Visible'],1),
 ['Reset position','resetCab32()'],[mode==='pause'?'Return to drive':'Back',mode==='pause'?'resume()':'return32()']])
}
function resetCab32(){
 for(const k of ['left32','right32','pitch32','slide32'])state[k]=2
 state.mirror=0;state.depth26=0;state.seats[state.k]=0;save();cabMenu32()
}
function luggage32(){
 if(abs(tr.v)>.18||tr.handling)return notice(L('Stop first','पहिले रोक्नुहोस्'))
 tr.baggage32=!tr.baggage32;cruise=false;tr.v=0;save()
 notice(tr.baggage32?'Luggage open · '+(tr.bags32||0)+' bags':'Luggage secured')
}
function coachwork32(r,s,traffic){
 const {w,bus,truck,f,d,top,belt,accent,c}=s,id=modelID()
 const chrome=0xb4b9b4,black=0x242629
 // Raised jambs, rub strips, drainage rails and reflectors.
 for(const sign of [-1,1]){
  if(ref25(id)||s.i===11)continue
  const len=truck?2.09:bus?d*2-.79:d*1.49
  const h=max(.46,belt-.16)
  const at=(col,y,z,width,H,L)=>box(col,sign*(w+.006),y,z+(truck||bus?0:d*.26),width,H,L)
  at(black,h,f+.26+len*.5,.029,.045,len)
  at(chrome,h+.037,f+.26+len*.5,.026,.016,len)
  const m=bus?5:truck?2:3
  for(let j=0;j<m;j++){
   const Z=f+.34+j*(len-.17)/(m-1)
   at(j===m-1?0xb63219:0xe79d38,.53,Z,.033,.083,.168)
   at(chrome,.59,Z,.042,.021,.176)
  }
  if(bus||truck){
   const y=top-.145
   at(black,y,f+.24+len*.5,.052,.061,len)
   for(let j=0;j<3;j++)at(chrome,y-.092-j*.064,f+len-.32,.047,.024,.49)
  }
 }
 if(bus){
  for(let z=f+2.1;z<d-1.3;z+=1.19){
   box(0x3e4344,0,top+.042,z,.76,.102,.43)
   box(0xb6bdbe,0,top+.093,z,.72,.077,.37)
  }
 }
 if(!truck&&id!==11&&id!==12&&id!==13)for(let j=-1;j<=1;j++){
  box(0x474c4c,j*.24,top+.057,f+.78,.176,.073,.267)
  box(0xdd9e32,j*.24,top+.073,f+.636,.148,.058,.026)
 }
 mesh16(r.parts)
 if(traffic||![1,7,15,18].includes(id))return
 const bay=r.bay32=group16(r.parts,-w-.037,1.072,.06)
 box(c,0,-.306,0,.046,.612,2.21)
 box(chrome,-.032,-.05,0,.019,.041,2.19);box(black,-.047,-.469,0,.027,.092,.24)
 mesh16(bay)
 box(0x1a2021,-w-.021,.76,.06,.03,.59,2.19);mesh16(r.parts)
 r.cases32=[]
 for(let k=0;k<4;k++){
  const o=group16(r.parts,-w-.067,.693,-.726+k*.51)
  box([0x654138,0x18626b,0x64435a,0x9d6c39][k],0,0,0,.178,.397,.444)
  box(chrome,0,.23,0,.088,.058,.144);box(black,-.089,0,.12,.023,.38,.052)
  mesh16(o);r.cases32.push(o)
 }
}
function poseCab32(r,a){
 if(!r.bay32)return
 const open=a&&(a.baggage32||a.handling)
 r.bay32.rotation.z+=((open?-1.72:0)-r.bay32.rotation.z)*.142
 for(const [i,o] of r.cases32.entries())o.visible=abs(r.bay32.rotation.z)>.17&&i<(a?.bags32||0)
}
function fare32(r,c,m,t,door,bus){
 if(!bus||!c.line28||r.handling||!r.loaded||!conductor28.visible)return
 const f=((r.clock-(r.fareTime32??0))%17+17)%17
 const k=min(.89,min(f,17-f)/7.5),u=f%2
 conductor28.position.copy(m.position).add(new V(.05,.91,door+1.07+k*max(.3,car().l-3.35)).applyAxisAngle(new V(0,1,0),r.yaw))
 conductor28.rotation.y=r.yaw+(f<8.5?0:pi)+(u>.92?.97:0)
 stride10(conductor28,f*6.4)
 conductor28.children[3].rotation.x=u>.92?-1.18-.43*sin(f*6):-.13
}
function fascia32(c,id,trim){
 const series=['H12','D34','ST4','1616','FL14','CT20','TR4','SL32','E36','SCH30','EX','TX4','MINI','EV4','V15','M23','4WD','AG1','N32','HD','EMS','S10','GT','EM15'][id]
 const x=550+(id%3)*42,n=[3,5,6][state.k]
 c.save();c.translate(x,424);c.fillStyle='rgba(13,20,23,.91)';c.fillRect(0,0,390,54)
 c.fillStyle=trim;c.font='bold 24px sans-serif';c.textAlign='left';c.fillText(series,12,35)
 for(let j=0;j<n;j++){
  const i=123+j*42
  c.fillStyle='#606362';c.fillRect(i,7,32,39);c.fillStyle='#21272a';c.fillRect(i,9,32,34)
  c.fillStyle=j===(id%n)?trim:'#96a4a6';c.fillRect(i+7,16,18,3)
  c.fillStyle='#a3a8a4';c.fillRect(i+10,28,12,4)
 }
 c.restore()
}
let glare32=null,oldDash32='',lastDash32=0
function windshield32(){
 const cv=document.createElement('canvas');cv.width=768;cv.height=256
 const c=cv.getContext('2d'),tex=new T.CanvasTexture(cv)
 const m=new T.Mesh(new T.PlaneGeometry(2,1),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,depthTest:false,opacity:.11,blending:T.AdditiveBlending,toneMapped:false}))
 m.userData.pen=c;m.renderOrder=7;camera.add(m);return m
}
function cabFrame32(t,m){
 if(typeof loaderFrame32==='function')loaderFrame32(t,m)
 const view=mode==='drive'&&cam===1&&!walking&&!photo&&cab.visible
 if(glare32)glare32.visible=false
 const visible=view&&state.switch32!==0&&$('cabTools').hidden&&$('tuner13').hidden
 if($('dash32').hidden===visible)show('dash32',visible)
 if(mode==='menu')return
 if(view){
  if(state.gears===2){
   const value=Math.round(10*clamp(1-(tr.coupling13??1),0,1))
   if($('clutch').dataset.stroke!==String(value)){
    $('clutch').dataset.stroke=String(value)
    $('clutch').style.setProperty('--throw32',value*10+'%')
   }
  }
  if(state.reflection32!==0&&!state.eco){
   const glass=glare32??=windshield32(),c=glass.userData.pen
   if(glass.userData.id32!==modelID()){
    glass.userData.id32=modelID();c.clearRect(0,0,768,256)
    c.save();c.globalAlpha=.49;c.translate(0,256);c.scale(1,-1);c.drawImage(fascia23.image,0,0,768,156);c.restore()
    c.globalCompositeOperation='destination-in'
    const grad=c.createLinearGradient(0,80,0,256);grad.addColorStop(0,'transparent');grad.addColorStop(1,'#fff')
    c.fillStyle=grad;c.fillRect(0,0,768,256);c.globalCompositeOperation='source-over';glass.material.map.needsUpdate=true
   }
   glass.visible=true
   const z=.61,b=Math.tan(camera.fov*pi/360)*z
   glass.position.set(sin(tr.yaw)*b*.09,-b*.1,-z);glass.scale.set(b*camera.aspect,b*.81,1)
   glass.material.opacity=(state.reflection32===2?.32:.144)*(1-dusk18.value*.79)
  }
  const clutch=keys.clutch||state.gears===2&&(tr.coupling13??1)<.4
  stick9.position.y+=((clutch?-.428:-.396)-stick9.position.y)*.29
  if(clutch)stick9.rotation.x*=.5
  if(stating||tr.stop32>0)camera.rotation.z+=sin(t*.061)*(stating?.005:.003)
  if(visible&&t-lastDash32>125){
   dock32()
   lastDash32=t
   const d=[stating?'START':tr.engine?'ON':'OFF','L·'+['AUTO','LOW','OFF','HIGH'][beams],'W·'+['OFF','AUTO','FAST'][wipe],windowDown?'OPEN':'VENT']
   let key=d.join('|')
   if(oldDash32!==key){oldDash32=key;['key32','light32','wipe32','vent32'].forEach((id,i)=>{
    const b=$(id);b.textContent=d[i];b.className=i===0&&tr.engine?'on32':(i===1?beams===1||beams===3:i===2?wipe===2:i===3&&windowDown)?'lit32':''
   })}
  }
 }
 if(mode==='drive'&&tr.baggage32)$('dest').textContent=L('Cab · Close luggage bay','क्याबिन · सामान बन्द गर्नुहोस्')
}
function shiftTick32(dt){
 const r=tr
 r.stop32=max(0,(r.stop32||0)-dt)
 if(heavy17()&&r.engine&&r.air<72&&r.air>=71.8&&!r.airOK32){r.airOK32=true;noise17(.16,.038,1150)}
 if(r.air<66)r.airOK32=false
 if(typeof scheduleTick32==='function')scheduleTick32(r,dt)
}
let lastDock32=''
function dock32(){
 const el=$('dash32'),list=['utility','action','service','shifts','rev','brake','gas','left','right','shifts','tools','tuner13','job22']
 const key=[innerWidth,innerHeight,state.gears,state.ne,...list.map(id=>$(id)?.hidden),$('action').textContent,$('utility').textContent].join(':')
 if(key===lastDock32)return
 lastDock32=key
 const zones=list.map(id=>$(id)).filter(b=>b&&!b.hidden&&b.offsetWidth).map(b=>b.getBoundingClientRect())
 const W=max(el.offsetWidth,208),H=max(35,el.offsetHeight)+18
 for(const dy of [12,55,98,141,185])for(const k of [.536,.5,.45,.60,.38,.67]){
  const x=innerWidth*k,y=innerHeight-dy-H
  if(y<innerHeight*.42||zones.some(p=>p.left<x+W/2+3&&p.right>x-W/2-3&&p.top<y+H+4&&p.bottom>y-4))continue
  el.style.left=(100*k)+'%';el.style.bottom=dy+'px';return
 }
 el.style.left='50%';el.style.bottom='19vh'
}

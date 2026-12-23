// Separate training scene. Yard movement never rewrites a saved drive position or clock.
let yard32=null
for(const b of document.querySelectorAll('[data-yard]')){
 b.onpointerdown=e=>{if(!yard32)return;e.preventDefault();b.setPointerCapture(e.pointerId);yard32.keys[b.dataset.yard]=1}
 b.onpointercancel=b.onlostpointercapture=b.onpointerup=()=>{if(yard32)yard32.keys[b.dataset.yard]=0}
}
function keyYard32(e,on){
 if(mode!=='yard'||!yard32)return
 const k={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',a:'left',d:'right',w:'up',s:'down'}[e.key]
 if(k){e.preventDefault();yard32.keys[k]=on}
 if(on&&!e.repeat&&e.key==='Enter')chooseYard32()
}
window.addEventListener('keydown',e=>keyYard32(e,1))
window.addEventListener('keyup',e=>keyYard32(e,0))
window.addEventListener('blur',()=>{if(yard32)yard32.keys={}})
function yardFloor32(y){
 const g=y.g,parking=y.parking
 box(0x6a777a,0,-.17,0,42,.33,48)
 for(let j=-6;j<=6;j++){
  box(0x586568,j*3.1,.004,0,.024,.003,42)
  box(0x586568,0,.004,j*3.1,41,.003,.024)
 }
 for(const a of [-1,1]){
  box(0x9dafaf,0,4.5,a*19.2,40,9,.28)
  box(0x32424b,0,1.43,a*19.01,39,2.86,.14)
  box(0xf0a83e,0,2.88,a*18.92,39,.13,.14)
  for(let i=-3;i<=3;i++){
   const z=i*5.4,x=a*19.1
   box(0x43606b,x,4.52,z,.32,9.1,.31)
   box(0x93b5bf,x+a*.22,4.52,z,.15,8.7,5.42)
   box(0xd7d4bd,x-a*.024,3.03,z,.24,.19,5.33)
   box(0x465a62,0,9.04,z,39.4,.41,.31)
   box(0xfff0ce,i*5.1,8.86,0,.17,.16,31)
   for(let n=-2;n<=2;n++)box(0x637788,x-a*.08,5.89,z+n*.92,.12,5.33,.073)
  }
 }
 box(0xd4dbd5,0,9.52,0,41,.39,41)
 for(let j=-2;j<=2;j++){
  box(0x45585d,j*7.1,2.82,18.91,6.05,5.64,.22)
  for(let k=0;k<13;k++)box(0x526065,j*7.1,.24+k*.39,18.75,5.91,.056,.07)
  for(let a of [-1,1])for(let n=0;n<7;n++)box(n%2?0xf7b942:0x1c2428,j*7.1+a*3.17,.24+n*.49,18.65,.24,.51,.24)
 }
 if(parking){
  const len=y.len+1.9
  for(let i=-2;i<=2;i++)for(const side of [-1,1])box(i===0?0xf8c556:0xf1e7cc,i*7.1+side*y.width,.017,17.8-len*.5,.14,.023,len)
  box(0xffba31,0,.022,17.8,y.width*2,.02,.22)
  for(let n=0;n<11;n++)box(0xe4d5a6,0,.018,-10+n*2.4,.087,.018,1.28)
  for(const [x,z] of parkCones48(y)){
   part(cone,0xea6f25,x,.37,z,.47,.76,.47);part(cyl,0xfff8ea,x,.44,z,.235,.096,.235)
  }
  for(let j=0;j<4;j++)for(let a of [-1,1])for(let h=0;h<3;h++){
   const x=a*(10.4+1.88*j),z=13
   box(0x9d734c,x,.73+1.51*h,z,1.75,1.43,1.79)
   for(let s of [-.6,.6])box(0x604333,x+s,.75+1.51*h,z,.12,1.49,1.83)
  }
 }else{
  for(let i=-1;i<=1;i++){
   const x=i*9.1
   box(0x839293,x,.005,-6,7.63,.036,18)
   for(let a of [-1,1])box(0xe4b653,x+a*3.74,.03,-6,.092,.021,17.95)
   for(let k=-1;k<=1;k++)box(0x304b53,x+k*2.18,3.77,-18.86,2.1,7.16,.17)
  }
 }
 batch(g)
 if(parking)for(let j=-2;j<=2;j++)tag28(g,j===0?'03   /   UNLOAD':'BAY  0'+(3-j),4.2,.96,j*7.1,6.39,18.5,j===0?'#c87b22':'#315660',pi)
 else tag28(g,y.kind===2?'यात्रा   /   GARAGE':'यात्रा   /   MOTOR HALL',12,1.82,0,7.78,-18.21,'#143e46')
}
function shadowYard32(g,w,d){
 for(const [size,col,h] of [[1.19,0x536264,.039],[1.08,0x3b4b4c,.043],[.93,0x253236,.046]])box(col,0,h,0,w*size,.006,d*size)
 return batch(g)
}
function startYard32(kind,offset=0){
 if(state.trip)return busy32()
 if(mode==='yard')cleanYard32()
 const ids=catalogue.map((_,i)=>i).filter(i=>kind!==2||state.owned[i])
 if(!ids.length)return yardInfo32()
 const parking=kind===1,id=modelID()
 if(parking&&id===5) return grid('Warehouse practice','The articulated container needs a longer dock. Choose a rigid truck for this bay.',[['Use cargo truck','choose9(2);startYard32(1)'],['Back','depot32()']])
 const g=new T.Scene(),cam=new T.PerspectiveCamera(parking?54:61,innerWidth/innerHeight,.08,130)
 g.background=new T.Color(0xbcd2db)
 const y=yard32={kind,parking,ids,offset,keys:{},cam,g,models:[],x:parking?parkCourse48(offset).offset:0,z:parking?-6:9,yaw:parking?parkCourse48(offset).angle:0,v:0,len:car().l,halfWidth:car().w*.5,width:car().w*.5+parkCourse48(offset).clear,clock:0,last:performance.now(),id,aim:id,hold:0}
 g.environment=scene.environment
 g.add(new T.HemisphereLight(0xfff9e8,0xb6c9cc,1.78))
 const light=new T.DirectionalLight(0xfff5cf,1.65);light.position.set(-6,9,4);g.add(light)
 closePanel();showroom9(false);for(const k of ['menu','opts','pager','shade','hud','extras'])show(k,false)
 show('yard32',true);mode='yard';mute()
 yardFloor32(y)
 if(parking){
  y.truck=stock28(10+id,g,y.x,0,y.z);shadowYard32(y.truck,car().w,y.len)
  y.goal=16.95-y.len*.5
 }else{
  const row=ids.slice(offset,offset+3)
  for(const [j,num] of row.entries()){
   const x=(j-(row.length-1)*.5)*9.1,q=variantSpecs[num],z=.79-q.l/2
   const car=stock28(10+num,g,x,.04,z,pi)
   shadowYard32(car,q.w,q.l)
   tag28(g,modelName(num),5.27,.86,x,5.03,-3.23,'#153b41')
   y.models.push({x,z,id:num})
  }
  y.avatar=stock28(0,g,0,.02,8,pi)
 }
 $('yardName32').textContent=parking?parkCourse48(offset).name:kind===2?'Company garage':'Showroom   /   '+(offset/3+1)+' of '+Math.ceil(ids.length/3)
 $('yardMove32').textContent=parking?'Reset':'Next row ›'
 show('yardMove32',parking||ids.length>3)
 $('up32').textContent=parking?'Drive':'Walk';$('down32').textContent=parking?'Reverse':'Back'
 $('yardSelect32').textContent=parking?'Hold brake':'Choose vehicle'
 drawYard32(performance.now())
}
function turnPage32(){
 const y=yard32
 if(y)startYard32(y.kind,y.parking?y.offset:y.offset+3<y.ids.length?y.offset+3:0)
}
function cleanYard32(){
 if(yard32){dispose28({g:yard32.g});yard32=null}
}
function exitYard32(){
 if(mode!=='yard')return
 cleanYard32();show('yard32',false);mode='menu';menu();hub10();depot32();now=performance.now()
}
function chooseYard32(){
 const y=yard32;if(!y)return
 if(y.parking){
  if(y.won)return turnPage32()
  y.v=0;y.hold=1.4;return
 }
 const id=y.aim
 exitYard32();browse39(id);if(canDrive41(id))closePanel();else vehicle35(id)
}
function drawYard32(t){
 const y=yard32;if(!y)return
 let dt=clamp((t-y.last)/1000,0,.067)
 if(document.hidden){y.last=t;return}
 if(t-y.last<1000/(state.eco?30:60)-1&&y.drawn)return
 y.drawn=true;y.last=t
 const turn=(y.keys.left||0)-(y.keys.right||0),move=(y.keys.up||0)-(y.keys.down||0)
 const cam=y.cam
 if(cam.aspect!==innerWidth/innerHeight){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
 if(y.parking){
  if(!y.won){
   y.clock+=dt
   y.hold=max(0,y.hold-dt)
   y.v=y.hold?0:move?clamp(y.v+move*dt*3.15,-3.39,4.22):y.v*Math.exp(-4.05*dt)
   const oldPose=[y.x,y.z,y.yaw];
   y.yaw=clamp(y.yaw+turn*dt*y.v/max(2.95,y.len*.64)*.8,-1.17,1.17)
   y.x=clamp(y.x-y.v*dt*sin(y.yaw),-14,14);y.z=clamp(y.z-y.v*dt*cos(y.yaw),-15+y.len*.5,18.2-y.len*.5)
   if(!parkIsClear48(y)){[y.x,y.z,y.yaw]=oldPose;y.v=0;y.clock+=1.25;y.hold=.25;y.hits=(y.hits||0)+1}
   y.truck.position.set(y.x,.035,y.z);y.truck.rotation.y=y.yaw
   if(y.v<-.38)y.backed=true
   if(parkComplete48(y)){
    y.won=true;y.v=0;state.parkBest32=min(state.parkBest32||1e8,Math.round(y.clock*10));state.parkRecords48??={};state.parkRecords48[y.offset]=min(state.parkRecords48[y.offset]||1e8,Math.round(y.clock*10));save();$('yardSelect32').textContent='Try again'
   }
  }
  cam.position.set(y.x*.73,8.04,max(-17.34,y.z-9.75));cam.lookAt(y.x*.72,1.12,y.z+2.92)
  const msg=y.won?'Parked in '+y.clock.toFixed(1)+' s  ·  Best '+(state.parkRecords48[y.offset]/10).toFixed(1)+' s · Contacts '+(y.hits||0):'Reverse into 03  ·  '+(y.goal-y.z).toFixed(1)+' m  ·  '+(y.x<0?'←':'→')+' '+abs(y.x).toFixed(1)+' m  ·  '+Math.round(y.yaw*180/pi)+'° · Contacts '+(y.hits||0)
  if($('yardMessage32').textContent!==msg)$('yardMessage32').textContent=msg
 }else{
  y.yaw+=turn*dt*1.87
  let x=clamp(y.x-sin(y.yaw)*move*dt*4.35,-15.2,15.2),z=clamp(y.z-cos(y.yaw)*move*dt*4.35,-15.3,14)
  for(const a of y.models)if(abs(a.x-x)<variantSpecs[a.id].w*.5+.49&&z<1.23&&z>2*a.z-1.26){x=y.x;z=y.z;break}
  y.x=x;y.z=z;y.avatar.position.set(x,.04,z);y.avatar.rotation.y=y.yaw+pi
  stride10(y.avatar,move?t*.0094:0)
  cam.position.set(x+2.89*sin(y.yaw)+.67*cos(y.yaw),2.35,z+2.89*cos(y.yaw)-.67*sin(y.yaw));cam.lookAt(x-3.24*sin(y.yaw),1.39,z-3.24*cos(y.yaw))
  const score=a=>Math.hypot(a.x-x+sin(y.yaw)*3.7,.71-z+cos(y.yaw)*3.7)
  y.aim=y.models.reduce((b,a)=>score(a)<score(b)?a:b).id
  const msg=modelName(y.aim)+'   ·   '+(state.owned[y.aim]?'Owned':money(stickers[y.aim]))
  if($('yardMessage32').textContent!==msg)$('yardMessage32').textContent=msg
 }
 renderer.render(y.g,cam)
}
// Short lift cycle during collection and delivery. The arm and pallet are separate pivots.
let loader32=null
function loaderFrame32(t,m){
 const show=mode==='drive'&&isWorld()&&freight9()&&tr.handling>0&&cam!==1
 if(loader32)loader32.root.visible=false
 if(!show)return
 if(!loader32){
  let root=group16(scene),h=group16(root)
  box(0xe1a12d,0,.55,0,1.41,.94,1.99);box(0x3d4547,0,1.16,.24,1.18,.55,.66)
  for(let sign of [-1,1]){
   for(let j of [-.68,.66])part(cyl,0x202425,sign*.68,.33,j,.64,.32,.64,0,0,pi/2)
   for(let j of [-.81,.78])box(0x323a39,sign*.58,1.72,j,.084,1.86,.089)
   box(0x20282b,sign*.48,1.46,-1.03,.116,2.88,.134)
  }
  box(0xf7b82c,0,2.69,0,1.32,.15,1.85);batch(h)
  const fork=group16(h,0,.29,-1.04)
  for(let sign of [-1,1])box(0x4d5355,sign*.37,0,-.65,.12,.083,1.28)
  batch(fork)
  const crate=group16(fork,0,.51,-.66)
  box(0xad804a,0,0,0,1.15,.92,1.2)
  for(let sign of [-1,1])box(0x714421,sign*.34,0,0,.069,.96,1.25)
  batch(crate)
  stock28(5,h,0,.7,.09,pi)
  const dig=group16(root)
  for(let sign of [-1,1])box(0x2b2d2e,sign*.71,.32,0,.47,.59,2.23)
  box(0xdc942b,0,.97,0,1.88,.89,2.37);box(0x334950,-.36,1.79,.19,.87,1.11,1.06)
  box(0xf0a92b,-.36,2.37,.19,1.09,.12,1.25);batch(dig)
  const arm=group16(dig,.47,1.29,-.62);box(0xe5a22a,0,1.37,0,.32,2.86,.47);batch(arm)
  const stick=group16(arm,0,2.67,0);box(0xe3a12a,0,0,-1,.31,.39,2.19);batch(stick)
  const pan=group16(stick,0,0,-2);box(0x373f41,0,-.32,0,1.12,.71,.89);box(0x444246,0,-.64,-.34,1.18,.091,.63);batch(pan)
  loader32={root,h,fork,crate,dig,arm,stick,pan}
 }
 const {root,h,fork,crate,dig,arm,stick,pan}=loader32
 const tip=[3,19].includes(modelID()),out=!!tr.loaded
 const u=clamp(1-tr.handling/(tr.span32||5.4),0,1),p=out?1-u:u
 root.visible=true;h.visible=!tip;dig.visible=tip
 root.position.copy(m.position).add(new V(-car().w*.5-(tip?3.34:4.1-2.39*sin(pi*u)),0,.54).applyAxisAngle(new V(0,1,0),tr.yaw))
 root.rotation.y=tr.yaw-pi/2
 fork.position.y=.28+1.13*smooth26(p*3);crate.visible=p<.56
 arm.rotation.x=-.38+.22*cos(u*pi*2);stick.rotation.x=-.31+.54*sin(u*pi);pan.rotation.x=-1.2*smooth26((u-.48)*5)
}

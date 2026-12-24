// Incremental cabin/body systems. All values are simulation-only, and cabin
// filters are cosmetic; they never disable the accelerator or override controls.
const cabinClamp48=(n,a=0,b=1)=>Math.max(a,Math.min(b,Number.isFinite(n)?n:a))
const cabinRepairs48={body:['front','rear','left','right'],lights:['headL','headR'],tyres:['tyreL','tyreR']}
function climateStep48(r,wet,dt,open=false,wiper=0,fan=true){
 const a=r.climate48&&typeof r.climate48==='object'?r.climate48:(r.climate48={fog:0,mode:0})
 const climate=[0,1,2,3].includes(a.mode)?a.mode:0
 const gain=.018*cabinClamp48(wet)*(open?.25:1)
 const clear=(open?.047:0)+(fan?.005:0)+(climate===1?.074:climate===2?.035:climate===3?.112:0)+(wiper?.003:0)
 a.fog=cabinClamp48(cabinClamp48(a.fog)+(gain-clear)*cabinClamp48(dt,0,.2),0,.65)
 return a.fog
}
function cabinTick48(r,dt){
 if(!r||mode!=='drive'||lesson)return
 climateStep48(r,wet(),dt,windowDown,wipe,state.fan26!==false)
}
function safeIdentity48(v){
 const text=(x,max)=>typeof x==='string'?x.normalize('NFC').replace(/[^\p{L}\p{N}\p{M} ._-]/gu,'').trim().slice(0,max):''
 return {plate:text(v?.identity48?.plate,18),name:text(v?.identity48?.name,26),stripe:[0,1,2,3].includes(v?.identity48?.stripe)?v.identity48.stripe:0}
}
function identity48(){
 if(!canCustom38())return
 remember32(identity48)
 const a=safeIdentity48(owned())
 grid(L('Fleet identity','सवारी पहिचान'),L('Create your own in-game fleet lettering and plate. These are not legal registrations.','आफ्नो खेलको सवारीमा नाम र नम्बर राख्नुहोस्।')+'<br><label>Plate <input maxlength="18" id="plate48" autocomplete="off"></label><br><label>Company lettering <input maxlength="26" id="name48" autocomplete="off"></label>',[
  ['Accent stripe · '+['None','Gold','Turquoise','Crimson'][a.stripe],'saveIdentity48(true)'],
  [L('Apply identity','पहिचान राख्नुहोस्'),'saveIdentity48(false)'],
  [L('Clear lettering','पहिचान हटाउनुहोस्'),'clearIdentity48()'],
  ...(typeof personalStyle50==='function'?[['Livery & interior','personalStyle50()']]:[]),
  [L('Back','फर्कनुहोस्'),'return32()']])
 $('plate48').value=a.plate;$('name48').value=a.name
}
function saveIdentity48(cycle){
 if(!canCustom38()||!$('plate48')||!$('name48'))return
 const v=owned(),a=safeIdentity48(v)
 v.identity48=safeIdentity48({identity48:{plate:$('plate48').value,name:$('name48').value,stripe:(a.stripe+(cycle?1:0))%4}})
 save();applyIdentity48(fleet[state.k]);identity48()
}
function clearIdentity48(){
 if(!canCustom38())return
 delete owned().identity48;save();applyIdentity48(fleet[state.k]);identity48()
}
let identityGroup48=null,identityMark48=''
function applyIdentity48(m){
 if(!m)return
 const a=safeIdentity48(owned()),key=[modelID(),a.plate,a.name,a.stripe].join('/')
 if(identityMark48===key&&(!identityGroup48||identityGroup48.parent===m)){if(identityGroup48)identityGroup48.visible=true;return}
 if(identityGroup48){
  identityGroup48.removeFromParent();identityGroup48.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.map?.dispose();o.material.dispose()}})
 }
 identityMark48=key;identityGroup48=null
 if(!a.plate&&!a.name&&!a.stripe)return
 const g=identityGroup48=new T.Group(),q=car();m.add(g)
 const flat=(text,color,bg,x,y,z,w,h,rot)=>{
  const cv=document.createElement('canvas');cv.width=512;cv.height=128
  const c=cv.getContext('2d');c.fillStyle=bg;c.fillRect(0,0,512,128)
  c.fillStyle=color;c.textAlign='center';c.textBaseline='middle';c.font='bold 64px sans-serif';c.fillText(text,256,64,482)
  const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace
  const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,transparent:true,side:T.FrontSide,toneMapped:false}))
  mesh.position.set(x,y,z);mesh.rotation.y=rot;g.add(mesh)
 }
 if(a.plate)for(const side of [-1,1])flat(a.plate,'#fff','#8c221b',0,Math.min(.67,q.h*.27),side*(q.l*.5+.195),Math.min(.58,q.w*.39),.155,side<0?Math.PI:0)
 const palette=['#fff','#edc264','#79ded4','#f08180']
 if(a.name||a.stripe)for(const side of [-1,1]){
  const w=Math.min(q.l*.32,1.62),z=state.k===2?-q.l*.5+.90:0
  flat(a.name||'◆',palette[a.stripe],'#23333d',side*(q.w*.5+.075),q.h*.47,z,w,.23,side*Math.PI/2)
 }
}
function repairPart48(r,key){
 if(typeof panelKeys50!=='undefined'&&panelKeys50.includes(key))return repairSingle50(r,key)
 if(!r?.damage38||!Object.prototype.hasOwnProperty.call(cabinRepairs48,key))return 0
 const d=damageProfile38(r),before=cabinClamp48(r.damage,0,100)
 const affected=cabinRepairs48[key],sum=affected.reduce((n,k)=>n+cabinClamp48(d[k],0,100),0)
 if(sum<=0)return 0
 const total=Object.values(cabinRepairs48).flat().reduce((n,k)=>n+cabinClamp48(d[k],0,100),0)
 const restored=before*sum/Math.max(total,sum)
 for(const k of affected)d[k]=0
 r.damage=Math.max(0,before-restored);d.total=r.damage;r.fixed=Math.max(0,Number(r.fixed)||0)+restored
 if(key==='tyres'){r.flat=false;r.tyre=Math.max(85,Number(r.tyre)||0)}
 if(r.damage<85&&r.fuel>0&&r.gearWear13<85)r.failed=false
 return restored
}
function cabinRepairReady48(){
 return mode==='pause'&&tr&&!lesson&&!walking&&tr.hand&&Math.abs(tr.v)<.16&&atPump()&&!tr.handling&&!boarding&&!tr.pump11&&!tr.repair31&&!tr.rinse17
}
function cabinRepair48(){
 if(mode!=='pause'||!tr)return
 const ready=cabinRepairReady48(),d=tr.damage38?damageProfile38(tr):null
 const rows=ready&&d?Object.entries(typeof panelKeys50==='undefined'?cabinRepairs48:Object.fromEntries(panelKeys50.map(k=>[k,[k]]))).filter(([,keys])=>keys.some(k=>d[k]>0)).map(([k,keys])=>['Repair '+k+' · '+Math.round(Math.max(...keys.map(k=>d[k])))+'% damaged',"fixCabin48('"+k+"')"]):[]
 grid(L('Component workshop','पार्टपुर्जा मर्मत'),L('Stop inside a service bay, apply parking brake. Repair charges use the existing job settlement.','सर्भिस क्षेत्रमा रोक्नुहोस् र पार्किङ ब्रेक लगाउनुहोस्।')+'<br>'+(ready?'Ready to service':'Workshop unavailable')+'<br>'+incidentDamageText38(tr),[...rows,[L('Back','फर्कनुहोस्'),'cabinMenu48()']])
}
function fixCabin48(key){
 if(!cabinRepairReady48())return
 const restored=repairPart48(tr,key)
 if(restored>0){save();notice(L('Component repaired','पार्टपुर्जा मर्मत भयो'))}
 cabinRepair48()
}
function cabinMenu48(){
 if(mode!=='pause'||!tr)return
 const a=tr.climate48??={fog:0,mode:0}
 grid(L('Advanced cabin','क्याबिन नियन्त्रण'),line('Glass condensation',Math.round(cabinClamp48(a.fog)*100)+'%')+line('Ventilation',['Off','Defog','AC','Max defog'][a.mode]||'Off')+'<br>AC and defog clear simulated condensation. Parking aid uses observed nearby objects, not a collision guarantee.',[
  ['Ventilation · '+(['Off','Defog','AC','Max defog'][a.mode]||'Off'),'cabinClimate48()'],
  ['View direction · '+(Number(state.look48)||0)+'°','cabinLook48()'],
  ['Seat height · '+Math.round(100*state.seats[state.k])+' cm','cabinSeat48()'],
  ['Driver door · '+(tr.right11?'Open':'Closed'),"cabinDoor48('right11')"],
  ['Rear hatch · '+(tr.rear11?'Open':'Closed'),"cabinDoor48('rear11')"],
  ...(state.k!==2?[['Passenger door · '+(tr.door?'Open':'Closed'),"cabinDoor48('door')"]]:[]),
  ['Parking sensors · '+(state.parkAid48===false?'Off':'On'),'cabinTogglePark48()'],['Overhead parking view','cabinParkCam48()'],
  [L('Component workshop','पार्टपुर्जा मर्मत'),'cabinRepair48()'],
  ...(typeof cabinControls50==='function'?[['Window, sun visor & mirrors','cabinControls50()']]:[]),
  [L('Back','फर्कनुहोस्'),'cabOpen45()'],[L('Resume drive','जारी राख्नुहोस्'),'resume()']])
}
function cabinClimate48(){if(mode==='pause'&&tr){const a=tr.climate48??={fog:0,mode:0};a.mode=((Number.isInteger(a.mode)?a.mode:0)+1)%4;save();cabinMenu48()}}
function cabinLook48(){if(mode==='pause'){const values=[0,8,15,-15,-8],i=values.indexOf(state.look48??0);state.look48=values[(i+1)%values.length];save();cabinMenu48()}}
function cabinSeat48(){if(mode==='pause'){let h=state.seats[state.k];state.seats[state.k]=h>=.30?-.21:cabinClamp48(h+.07,-.28,.42);save();cabinMenu48()}}
function cabinTogglePark48(){if(mode==='pause'){state.parkAid48=state.parkAid48===false;save();cabinMenu48()}}
function cabinDoor48(key){
 if(mode!=='pause'||!tr||!['right11','rear11','door'].includes(key)||walking||tr.handling||boarding||tr.pump11||Math.abs(tr.v)>.16||!tr.hand){notice(L('Park and stop first','पहिले सुरक्षित रोक्नुहोस्'));return}
 tr[key]=!tr[key];cruise=false;tr.v=0;save();cabinMenu48()
}
function cabinParkCam48(){if(mode==='pause'&&tr&&!walking){cam=2;state.parkingView48=true;save();resume()}}
function cabinCamera48(){
 if(mode==='menu'||walking||photo||lesson)return
 if(cam===2&&state.parkingView48&&tr.rev&&Math.abs(tr.v)<5){const q=car();camera.position.set(tr.x, fleet[state.k].position.y+Math.max(8,q.l*.75+4),-tr.s);camera.rotation.set(-Math.PI/2,tr.yaw,0);return}
 if(cam!==1)return
 camera.rotation.y+=cabinClamp48(Number(state.look48)||0,-15,15)*Math.PI/180
}
function sensorDistances48(r,q,items){
 // Positive local z is the rear of the vehicle. Conservative lateral footprint
 // and finite-only samples. Report left/center/right, not autonomous braking.
 const clear=[Infinity,Infinity,Infinity],c=Math.cos(r.yaw),s=Math.sin(r.yaw)
 for(const a of items){
  if(![a.x,a.z,a.wx,a.wz].every(Number.isFinite)||a.wx<0||a.wz<0)continue
  const dx=a.x-r.x,dz=a.z+r.s,x=dx*c-dz*s,z=dx*s+dz*c
  if(Math.hypot(dx,dz)>q.l+Math.max(a.wx,a.wz)+7)continue
  const rx=a.wx*Math.abs(c)+a.wz*Math.abs(s),rz=a.wx*Math.abs(s)+a.wz*Math.abs(c)
  if(z+rz<q.l*.25||Math.abs(x)>q.w*.5+rx+.65)continue
  const gap=Math.max(0,z-rz-q.l*.5)
  for(let i=0;i<3;i++){const cx=(i-1)*q.w*.34;if(Math.abs(x-cx)<=rx+q.w*.17)clear[i]=Math.min(clear[i],gap)}
 }
 return clear.map(n=>n>4?null:Math.round(n*10)/10)
}
let latestPark48=0,lastBeep48=0
function cabinVisual48(m,r,t){
 if(typeof fittingFrame50==='function')fittingFrame50();
 if(typeof cabinControlsFrame52==='function')cabinControlsFrame52(t);
 if(typeof fitMicroCab54==='function')fitMicroCab54();
 if(typeof fitCab58==='function')fitCab58();
 if(!r||mode==='menu')return
 const glass=$('fog48')??$('hud').appendChild(Object.assign(document.createElement('div'),{id:'fog48',hidden:true}))
 const view=mode==='drive'&&cam===1&&!walking&&!photo&&!lesson
 glass.hidden=!view||!(r.climate48?.fog>.015)
 if(!glass.hidden)glass.style.opacity=cabinClamp48(r.climate48.fog)
 const panel=$('park48')??$('hud').appendChild(Object.assign(document.createElement('div'),{id:'park48',hidden:true}))
 const active=mode==='drive'&&!walking&&!photo&&!lesson&&state.parkAid48!==false&&r.rev&&Math.abs(r.v)<5
 panel.hidden=!active
 if(!active||t-latestPark48<150)return
 latestPark48=t
 const items=(typeof roadUsers37==='undefined'?[]:roadUsers37).filter(a=>Number.isFinite(a.x)&&Number.isFinite(a.z)&&Math.abs(a.y-m.position.y)<1.8).map(a=>({x:a.x,z:a.z,wx:a.rad,wz:a.rad}))
 const q=car()
 if(isWorld()){
  for(const a of shuttles){if(a.active&&a.m.visible&&!crossLevel29(a,r)){const w=a.spec24.w*.5,z=a.spec24.l*.5,theta=a.m.rotation.y;items.push({x:a.x,z:a.z,wx:Math.abs(Math.cos(theta))*w+Math.abs(Math.sin(theta))*z,wz:Math.abs(Math.sin(theta))*w+Math.abs(Math.cos(theta))*z})}}
  for(const b of (r.x>1000&&typeof blocks32==='function'?blocks32(r.x,-r.s,q.l+4):blockers))if(!b.actor29||blockVisible29(b))items.push({x:b.x,z:b.z,wx:b.w,wz:b.d})
 }else{
  for(const a of traffic)if(a.m.visible)items.push({x:a.m.position.x,z:a.m.position.z,wx:1.2,wz:2.3})
 }
 const d=sensorDistances48(r,q,items),v=Math.min(...d.filter(n=>n!==null))
 panel.textContent='REVERSE · '+d.map(n=>n===null?'—':n.toFixed(1)+'m').join(' | ')
 panel.dataset.near=String(v<.65)
 panel.setAttribute('aria-label','Rear parking distance, left middle right')
 if(v<3&&t-lastBeep48>Math.max(180,v*260)&&state.audio){lastBeep48=t;tone(v<.65?900:640,.065,.055)}
}
function hornProfile48(id){
 const a=[386,482],[b,c]=[[386,482],[246,311],[195,246],[212,268],[220,293],[173,219],[402,504],[238,318],[526,658],[312,390],[363,450],[435,526],[455,567],[550,686],[398,510],[259,331],[420,535],[310,390],[221,280],[200,254],[470,590],[414,518],[181,230],[514,645]][id]||a
 return [b,c]
}

// Small procedural scuff and corrosion decals, on actual outer lower panels.
// Separate from localized body dents. Washing restores mud, not corrosion.
let scuffGroup48=null,scuffKey48=''
function bodyScuffs48(m,r){
 if(!m)return
 if(typeof exterior50==='function')exterior50(m,r)
 const q=car(),key=[modelID(),q.w,q.l].join(':')
 if(scuffKey48!==key||!scuffGroup48||scuffGroup48.parent!==m){
  if(scuffGroup48){scuffGroup48.removeFromParent();scuffGroup48.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.map?.dispose();o.material.dispose()}})}
  scuffKey48=key;scuffGroup48=new T.Group();m.add(scuffGroup48)
  const decal=(side,damage)=>{
   const cv=document.createElement('canvas');cv.width=256;cv.height=96;const c=cv.getContext('2d')
   // Deterministic placement, no random shimmer between frames.
   for(let i=0;i<38;i++){
    const x=(i*53.7+side*11+256)%256,y=(i*29.2)%92
    c.fillStyle=damage?(i%3?'#c8b8a4':'#4b4240'):(i%3?'#8d4d2a':'#382a23')
    c.globalAlpha=.24+(i%5)*.12
    c.fillRect(x,y,damage?3+(i%9)*2:2+(i%8),damage?1:3+(i%4))
   }
   const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace
   const mat=new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,opacity:0,toneMapped:false})
   const mesh=new T.Mesh(new T.PlaneGeometry(Math.min(q.l*.48,2.7),damage?.30:.22),mat)
   mesh.rotation.y=side*Math.PI/2;mesh.position.set(side*(q.w*.5+.086),q.h*(damage?.38:.20),state.k===2?-q.l*.5+1.45:0)
   mesh.userData.damage48=damage;mesh.userData.side48=side;scuffGroup48.add(mesh)
  }
  for(const side of [-1,1]){decal(side,false);decal(side,true)}
 }
 const d=r?.damage38?damageProfile38(r):null,condition=owned()?.condition32??100
 const wear=cabinClamp48((100-condition)/70),mud=cabinClamp48(r?.mud13)
 for(const o of scuffGroup48.children){
  const strength=o.userData.damage48?cabinClamp48((d?(o.userData.side48<0?d.left:d.right)+Math.max(d.front,d.rear)*.3:r?.damage||0)/45):cabinClamp48(wear*.7+mud*.28)
  o.visible=strength>.035;o.material.opacity=strength
 }
 scuffGroup48.visible=scuffGroup48.children.some(o=>o.visible)
}

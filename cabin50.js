// Owned livery and cabin options. No remote images, HTML, or executable data.
const panelKeys50=['front','rear','left','right','headL','headR','tyreL','tyreR']
const paint50=['#e0ad51','#71b7b1','#d35155','#d1d8dc']
const badge50=['None','Mountain','Sun','Compass']
const pattern50=['None','Twin stripe','Diagonal','Wave']
const trim50=['Factory','Tan leather','Burgundy','Blue fabric']
function style50(v){const x=v?.style50||{},idx=(k,n)=>Number.isInteger(x[k])&&x[k]>=0&&x[k]<n?x[k]:0;return {badge:idx('badge',4),pattern:idx('pattern',4),color:idx('color',4),trim:idx('trim',4),accessory:idx('accessory',3)}}
function panelValues50(v){const x=v?.panels50||{};return Object.fromEntries(panelKeys50.map(k=>[k,cabinClamp48(x[k],0,100)]))}
function accumulatePanels50(v,r){
 if(!v||!r?.damage38)return false
 const d=damageProfile38(r),old=r.panelSample50||{},next=panelValues50(v)
 for(const k of panelKeys50){const n=cabinClamp48(d[k],0,100);next[k]=cabinClamp48(next[k]+n-cabinClamp48(old[k],0,100),0,100)}
 r.panelSample50=Object.fromEntries(panelKeys50.map(k=>[k,cabinClamp48(d[k],0,100)]));v.panels50=next;return true
}
function capturePanels50(r){if(r?.owner&&!r.rental41&&!lesson&&typeof owned==='function')accumulatePanels50(owned(),r)}
function panelRepairCost50(v,k){return panelKeys50.includes(k)?Math.ceil(panelValues50(v)[k]*8):0}
function repairOwnedPanel50(s,v,k){
 const cost=panelRepairCost50(v,k);if(!v||!cost||!(s.cash>=cost))return false
 const p=panelValues50(v);p[k]=0;v.panels50=p;s.cash-=cost;return true
}
function personalStyle50(){
 if(!canCustom38())return
 const a=style50(owned()),p=panelValues50(owned())
 grid('Livery & interior','Custom graphics are local to this driver. Panel scars persist between shifts; cosmetic workshop charges are separate from trip incident costs.',[
 ['Company emblem · '+badge50[a.badge],"cycleStyle50('badge',4)"],
 ['Livery · '+pattern50[a.pattern],"cycleStyle50('pattern',4)"],
 ['Livery color · '+['Gold','Teal','Red','Silver'][a.color],"cycleStyle50('color',4)"],
 ['Seat & cabin trim · '+trim50[a.trim],"cycleStyle50('trim',4)"],
 ['Dashboard · '+['None','Prayer beads','Travel mug'][a.accessory],"cycleStyle50('accessory',3)"],
 ...panelKeys50.filter(k=>p[k]>.01).map(k=>['Restore '+k+' · '+Math.round(p[k])+'% · '+money(panelRepairCost50(owned(),k)),"restorePanel50('"+k+"')"]),
 ['Back','identity48()']])
}
function cycleStyle50(k,n){if(!canCustom38()||!['badge','pattern','color','trim','accessory'].includes(k))return;const a=style50(owned());a[k]=(a[k]+1)%n;owned().style50=style50({style50:a});save();personalStyle50()}
function restorePanel50(k){if(!canCustom38())return;if(!repairOwnedPanel50(state,owned(),k))notice('Insufficient balance or no damage');save();personalStyle50()}
function graphic50(ctx,a,w,h){
 const c=paint50[a.color];ctx.strokeStyle=c;ctx.fillStyle=c;ctx.lineWidth=h*.12
 if(a.pattern===1){ctx.fillRect(0,h*.30,w,h*.13);ctx.fillRect(0,h*.58,w,h*.11)}
 if(a.pattern===2){for(let x=-w*.2;x<w;x+=w*.19){ctx.beginPath();ctx.moveTo(x,h);ctx.lineTo(x+w*.2,0);ctx.stroke()}}
 if(a.pattern===3){ctx.beginPath();ctx.moveTo(0,h*.55);ctx.bezierCurveTo(w*.25,-h*.15,w*.37,h*1.4,w*.57,h*.45);ctx.bezierCurveTo(w*.73,0,w*.88,h*.95,w,h*.4);ctx.stroke()}
 if(a.badge){const x=w*.5,y=h*.5,R=h*.39;ctx.fillStyle='#17252d';ctx.beginPath();ctx.arc(x,y,R,0,Math.PI*2);ctx.fill();ctx.strokeStyle=c;ctx.lineWidth=3;ctx.stroke();ctx.fillStyle=c
  if(a.badge===1){ctx.beginPath();ctx.moveTo(x-R*.75,y+R*.58);ctx.lineTo(x-R*.12,y-R*.72);ctx.lineTo(x+R*.19,y-R*.16);ctx.lineTo(x+R*.34,y-R*.42);ctx.lineTo(x+R*.78,y+R*.58);ctx.fill()}
  else if(a.badge===2){ctx.beginPath();ctx.arc(x,y,R*.5,0,Math.PI*2);ctx.fill();for(let i=0;i<8;i++){const t=i*Math.PI/4;ctx.beginPath();ctx.moveTo(x+Math.cos(t)*R*.62,y+Math.sin(t)*R*.62);ctx.lineTo(x+Math.cos(t)*R*.86,y+Math.sin(t)*R*.86);ctx.stroke()}}
  else{ctx.beginPath();ctx.moveTo(x+R*.62,y-R*.62);ctx.lineTo(x-R*.17,y+R*.16);ctx.lineTo(x-R*.62,y+R*.62);ctx.lineTo(x+R*.16,y-R*.17);ctx.closePath();ctx.fill()}
 }
}
let livery50=null,mark50='',panelGroup50=null,panelMark50=''
function disposeGroup50(g){if(!g)return;g.removeFromParent();g.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.map?.dispose();o.material.dispose()}})}
function decal50(g,cv,w,h,x,y,z,rot){const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,toneMapped:false}));m.position.set(x,y,z);m.rotation.y=rot;g.add(m);return m}
function artCanvas50(w=512,h=128){const cv=document.createElement('canvas');cv.width=w;cv.height=h;return cv}
function exterior50(m,r){
 if(!m)return
 const a=style50(owned()),q=car(),id=modelID(),key=[id,a.badge,a.pattern,a.color].join('/');seatCovers50(q,a)
 if(mark50!==key||livery50?.parent!==m){disposeGroup50(livery50);mark50=key;livery50=new T.Group();m.add(livery50)
  if(a.badge||a.pattern)for(const side of [-1,1]){const cv=artCanvas50();graphic50(cv.getContext('2d'),a,cv.width,cv.height);decal50(livery50,cv,Math.min(q.l*.50,3.5),.32,side*(q.w*.5+.09),q.h*.36,state.k===2?-q.l*.5+1.6:0,side*Math.PI/2)}
 }
 if(panelMark50!==id||panelGroup50?.parent!==m){
  disposeGroup50(panelGroup50);panelMark50=id;panelGroup50=new T.Group();m.add(panelGroup50)
  for(const k of ['front','rear','left','right']){
   const cv=artCanvas50(192,96),c=cv.getContext('2d');c.strokeStyle='#352f2c';c.lineWidth=2
   for(let n=0;n<16;n++){const x=(n*37)%180,y=(n*27)%88;c.beginPath();c.moveTo(x,y);c.lineTo(x+9,y+4);c.lineTo(x+18,y+1);c.stroke()}
   const side=k==='left'||k==='right',s=k==='left'||k==='front'?-1:1
   const o=decal50(panelGroup50,cv,side?Math.min(2.1,q.l*.38):q.w*.72,.26,side?s*(q.w*.5+.102):0,q.h*.27,side?0:s*(q.l*.5+.21),side?s*Math.PI/2:s===1?0:Math.PI);o.userData.panel50=k
  }
 }
 const p=panelValues50(owned()),d=r?.damage38?damageProfile38(r):null
 for(const o of panelGroup50.children){const k=o.userData.panel50;const n=r?.owner&&!r.rental41?Math.max(p[k],d?.[k]||0):mode==='menu'?p[k]:d?.[k]||0;o.material.opacity=cabinClamp48(n/45);o.visible=n>.5}
}
function cabinPrefs50(s){return {visor:[0,1,2].includes(s.visor50)?s.visor50:0}}
function cabinControls50(){
 if(mode!=='pause'||!tr)return
 grid('Cab fittings','Sun visor shades the upper windscreen. Window changes ventilation and engine audio. Mirrors use the existing live rear-view render.',[
 ['Window · '+(windowDown?'Open':'Closed'),"cabinSet50('window')"],
 ['Sun visor · '+['Stowed','Half','Down'][cabinPrefs50(state).visor],"cabinSet50('visor')"],
 ['Mirrors · '+(tr.fold22?'Folded':'Open'),"cabinSet50('mirror')"],
 ['Mirror angle / elevation','cabOpen45()'],['Back','cabinMenu48()'],['Resume','resume()']])
}
function cabinSet50(k){if(mode!=='pause'||!tr)return;if(k==='visor')state.visor50=(cabinPrefs50(state).visor+1)%3;else if(k==='window')windowDown=!windowDown;else if(k==='mirror')tr.fold22=!tr.fold22;save();cabinControls50()}
let cabinProps50=null,visorMesh50=null,accessoryMesh50=[],trimMesh50=null
function fittingFrame50(){
 if(!cab.visible||mode==='menu'){if(cabinProps50)cabinProps50.visible=false;return}
 if(!cabinProps50){
  cabinProps50=new T.Group();panel21.add(cabinProps50)
  const rect=(color)=>{const m=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({color,depthWrite:false}));cabinProps50.add(m);return m}
  visorMesh50=rect(0x272b2c);trimMesh50=rect(0xcbaa88)
  for(let i=0;i<12;i++)accessoryMesh50.push(rect(i%2?0x9c5233:0xcbb076))
 }
 cabinProps50.visible=true
 const a=style50(owned()),v=cabinPrefs50(state).visor,w=camera.aspect
 visorMesh50.visible=v>0;project21(visorMesh50,w*.37,1-(v===1?.105:.19),w*.95,v===1?.21:.38,.49)
 trimMesh50.visible=a.trim>0
 trimMesh50.material.color.setHex([0,0xa68158,0x763a45,0x416c88][a.trim]);project21(trimMesh50,-w*.25,-.82,w*.7,.1,.70)
 for(let i=0;i<accessoryMesh50.length;i++){const o=accessoryMesh50[i];o.visible=a.accessory===1||a.accessory===2&&i<2;if(a.accessory===1){let t=i/(accessoryMesh50.length-1)*Math.PI;project21(o,-w*.12+Math.cos(t)*.065,.85-Math.sin(t)*.23,.025,.031,.56)}
  else if(a.accessory===2)project21(o,-w*.55,-.52+i*.074,i?.095:.084,i?.025:.13,.64)}
}
function repairSingle50(r,k){
 if(!r?.damage38||!panelKeys50.includes(k))return 0
 const d=damageProfile38(r),before=cabinClamp48(r.damage,0,100),sum=panelKeys50.reduce((n,k)=>n+cabinClamp48(d[k],0,100),0),part=cabinClamp48(d[k],0,100)
 if(!part||!sum)return 0
 const restored=before*part/sum
 d[k]=0;r.damage=Math.max(0,before-restored);d.total=r.damage;r.fixed=Math.max(0,Number(r.fixed)||0)+restored
 if(k.startsWith('tyre')&&!d.tyreL&&!d.tyreR){r.flat=false;r.tyre=Math.max(85,Number(r.tyre)||0)}
 if(r.damage<85&&r.fuel>0&&r.gearWear13<85)r.failed=false
 return restored
}
// The procedural interior has dedicated original seat colors. Replace those
// vertices in the active rig's interior only, preserving all other surfaces.
// Alternate reference vehicle models keep their original seats.
let seatRig50=null,seatTrim50=-1,seatAreas50=[]
function seatCovers50(q,a){
 if(typeof rig16==='undefined'||!rig16?.parts||typeof ref25==='function'&&ref25(modelID())||rig16.i===11)return
 if(seatRig50===rig16.parts&&seatTrim50===a.trim)return
 if(seatRig50!==rig16.parts){
  seatRig50=rig16.parts;seatAreas50=[]
  const base=new T.Color(state.k===1?0x3f566e:0x3b454e)
  rig16.parts.traverse(o=>{if(!o.isMesh||!o.geometry?.attributes?.color||!o.geometry?.attributes?.position)return
   const c=o.geometry.attributes.color,p=o.geometry.attributes.position,indices=[]
   for(let i=0;i<c.count;i++)if(Math.abs(c.getX(i)-base.r)<1e-5&&Math.abs(c.getY(i)-base.g)<1e-5&&Math.abs(c.getZ(i)-base.b)<1e-5&&Math.abs(p.getX(i))<q.w*.5-.15&&p.getY(i)>q.h*.32&&p.getY(i)<q.h*.95)indices.push(i)
   if(indices.length)seatAreas50.push({c,indices,base})
  })
 }
 for(const area of seatAreas50){const color=a.trim?new T.Color([0,0xa68158,0x763a45,0x416c88][a.trim]):area.base;for(const i of area.indices)area.c.setXYZ(i,color.r,color.g,color.b);area.c.needsUpdate=true}
 seatTrim50=a.trim
}

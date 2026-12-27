// Full-screen map. One invertible transform for pointer picking, waypoint pins and closure overlays.
let atlas19=null
function mapTransform19(W,H){
 let zoom=atlas19?.zoom||1,s=zoom===.05?min((W-75)/atlas19.bounds.w,(H-126)/atlas19.bounds.h):min((W-85)/2228,(H-122)/1664)*zoom
 return {s,x:W*.5-s*(atlas19?.x||0),y:H*.51-s*(atlas19?.z||0)}
}
function mapPanel19(){
 pause();closePanel();show('atlas',true);atlas8=true
 const box=$('atlas'),el=$('chart'),note=box.querySelector('span')
 box.classList.add('large19')
 const bounds=mapBounds61(regional61(tr))
 atlas19={x:tr.x,z:-tr.s,zoom:1,bounds}
 let lastPan43=-Infinity,routeState43='',routeResult43=null
 const route=()=>{const key=[tr.x,tr.s,tr.yaw,tr.goal,tr.closed,tr.deck29,tr.wideRoute48].join('|');if(key!==routeState43){routeState43=key;routeResult43=guide8()}return routeResult43}
 function redraw(){
  if(!atlas8)return
  let w=Math.round(innerWidth*1.68),h=Math.round(innerHeight*1.68*.866)
  if(el.width!==w||el.height!==h){el.width=w;el.height=h}
  const c=el.getContext('2d'),g=route(),{s,x,y}=mapTransform19(w,h)
  paint8(c,true,g)
  if(tr.closed>=0){
   let e=roads[tr.closed],[u,,v]=coords15(e,e.l*.5)
   c.fillStyle='#e44a33';c.beginPath();c.arc(x+u*s,y+v*s,14,0,pi*2);c.fill()
   c.font='bold 17px sans-serif';c.textAlign='center';c.fillStyle='#fff';c.fillText('×',x+u*s,y+v*s+6)
  }
  c.fillStyle='#0a202c';c.fillRect(0,0,w,44)
  c.textAlign='left';c.fillStyle='#91f0d8';c.font='bold 22px sans-serif'
  c.fillText(mapTitle61(tr)+'   /   '+(g.dist/1000).toFixed(2)+' km   →   '+stopName(tr.goal),18,30,w*.61)
  c.textAlign='right';c.fillStyle='#ffce75'
  c.fillText(tr.closed>=0?'×   '+tr.event15+'  •  '+L('Detour','वैकल्पिक मार्ग'):g.text,w-18,30,w*.35)
  note.textContent=(regional61(tr)?L('Open World · 30 regional stops','खुला संसार · ३० बिसौनी'):'© OpenStreetMap contributors · ODbL · openstreetmap.org/copyright')+(typeof routeLabel48==='function'?' · '+routeLabel48(tr):'')
  $('zoom19').textContent=atlas19.zoom===.05?'All':atlas19.zoom+'×'
 }
 const zoomIn=()=>{atlas19.zoom=atlas19.zoom===4?.05:atlas19.zoom===.05?.25:atlas19.zoom*2;if(atlas19.zoom===.05){atlas19.x=bounds.x;atlas19.z=bounds.z}else if(atlas19.zoom===.25){atlas19.x=tr.x;atlas19.z=-tr.s};redraw()}
 $('zoom19').onclick=zoomIn
 $('here19').onclick=()=>{Object.assign(atlas19,{x:tr.x,z:-tr.s,zoom:2});redraw()}
 $('zoom').hidden=false;$('zoom').textContent=L('Find','खोज')
 $('zoom').onclick=()=>{show('atlas',false);closeAtlas8();destinations9()}
 $('mapBack').onclick=resume
 let drag=null;el.onclick=null
 el.onpointerdown=e=>{
  if(drag)return
  el.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,atlas19.x,atlas19.z,e.pointerId,0]
 }
 el.onpointermove=e=>{
  if(!drag||e.pointerId!==drag[4])return
  const dx=e.clientX-drag[0],dy=e.clientY-drag[1]
  if(!drag[5]&&Math.hypot(dx,dy)<5)return
  drag[5]=1
  const {s}=mapTransform19(el.width,el.height)
  atlas19.x=clamp(drag[2]-dx*el.width/el.clientWidth/s,bounds.left,bounds.right)
  atlas19.z=clamp(drag[3]-dy*el.height/el.clientHeight/s,bounds.top,bounds.bottom)
  if(performance.now()-lastPan43>=40){lastPan43=performance.now();redraw()}
 }
 el.onpointercancel=el.onlostpointercapture=()=>{drag=null}
 el.onpointerup=e=>{
  if(!drag||drag[4]!==e.pointerId)return
  if(!drag[5]){
   const rect=el.getBoundingClientRect(),{x,y,s}=mapTransform19(el.width,el.height)
   let mx=(e.clientX-rect.left)*el.width/rect.width,my=(e.clientY-rect.top)*el.height/rect.height
   let best=39,pick=-1
   lots.forEach((v,i)=>{if(!localStop61(tr,i))return;let d=dist8(mx,my,x+v.x*s,y+v.z*s);if(d<best){best=d;pick=i}})
   if(pick>=0&&my>44){setPin9(pick);redraw()}
  }
  if(drag[5])redraw();drag=null
 }
 atlas19.redraw=redraw;redraw()
}
function film19(t,m){
 // Relative orbit avoids throwing the camera across the map after a vehicle change or recovery.
 let phase=tr.clock*.213,flight=.5+.5*sin(.63*phase),near=car().l*.5
 let angle=tr.yaw+.99*sin(phase)
 let range=near+6.4+flight*4.3+(modelID()===5?8.5:0)
 let y=car().h*.69+1.18+flight*3.45
 if(isWorld()){
  const e=locate(tr.x,-tr.s).e
  if(tunnel15(tr)||e.narrow||lake8(tr.x,-tr.s)||abs(tr.x-400)<36&&abs(tr.s+430)<12){angle=tr.yaw+.18*sin(phase);y=car().h+1.28}
  for(let trial=0;trial<4;trial++){
   const x=tr.x+sin(angle)*range,z=-tr.s+cos(angle)*range
   if(!blockers.some(b=>abs(x-b.x)<b.w+1&&abs(z-b.z)<b.d+1))break
   angle=tr.yaw+(angle-tr.yaw)*.44
  }
 }else if(inTunnel(tr.s)||inTunnel(tr.s-14)){angle=tr.yaw;y=car().h+.44}
 else angle=tr.yaw+.49*sin(phase)
 camera.position.set(m.position.x+range*sin(angle),m.position.y+y,m.position.z+range*cos(angle))
 camera.lookAt(m.position.x-sin(tr.yaw)*1.49,m.position.y+car().h*.523,m.position.z-cos(tr.yaw)*1.49)
}
function fmControls19(){
 const active=tab14==='fm'
 show('fm19',active)
 if(!active)return
 let fav=(typeof webFM14==='function'&&webFM14()?state.star19>=4&&state.star19<firstSong21:fast24.has(state.star19))?state.star19:0,live=channel13>=4&&channel13<firstSong21
 $('favorite19').textContent=(live&&fav===channel13?'★ ':'☆ ')+L('Favourite','मनपर्ने')
 $('favorite19').disabled=!live
 $('recall19').disabled=!fav
 $('recall19').textContent=fav?'▶ '+stations13[fav]:L('No preset','खाली')
 $('fallback19').textContent=L('Auto switch','स्वतः फेर्ने')+' · '+(state.switch19?'ON':'OFF')
}
function favorite19(){
 if(channel13>=4&&channel13<firstSong21){state.star19=channel13===state.star19?0:channel13;save();fmControls19()}
}
function reconnect19(last){
 if(!state.switch19||last<4||last>=firstSong21||mode!=='drive'||document.hidden)return
 fmTried19.add(last)
 const next=[state.star19,...fm14.map((_,i)=>i+4)].find(k=>k>=4&&k<firstSong21&&fast24.has(k)&&!fmTried19.has(k))
 if(!next)return
 const token=token14
 status14=L('Trying ','प्रयास ')+stations13[next]
 setTimeout(()=>{if(token14===token&&!held14&&mode==='drive'&&!document.hidden)radio13(next,true)},80)
}
const fmTried19=new Set()
function camera19(){
 if(mode!=='drive'||walking)return
 cam=(cam+1)%4
 if(cam===3)notice(L('Cinematic • View to return','सिनेमा • फर्कन दृश्य'))
}
// Fine resolution steps precede the heavier changes to textures and shadows.
let scale19=1,slow19=0,good19=0,at19=0
function adapt19(fps,t){
 if(!state.adapt||document.hidden||mode!=='drive'||photo||t-at19<990)return
 at19=t
 const target=state.eco||saver31?30:min(60,[30,45,60,90,120][state.fps])
 slow19=fps<target*.811?slow19+1:0
 good19=fps>target*.968?good19+1:0
 if(slow19>=2&&scale19>.69||good19>=5&&scale19<1){
  scale19=clamp(scale19+(slow19>=2?-.11:.062),.68,1)
  slow19=good19=0;resize19()
 }
}
function resize19(){
 window.limit19=state.flag19&&state.quality===3&&!state.eco?2.75:2
 window.renderWidth=typeof renderWidth57==="function"?renderWidth57(state,scale19,saver31):Math.round((state.eco?760:saver31?925:state.flag19&&state.quality===3?2380:qualityWidths[state.quality])*scale19)
 size()
}
function flagship19(){
 if(window.safe11){notice(L('Switch off Compatibility first','पहिले अनुकूलता बन्द गर्नुहोस्'));return}
 if(!state.flag19){
  state.return19=[state.quality,state.eco,state.fps,state.adapt]
  state.quality=3;state.eco=0;state.fps=2;state.adapt=1;state.flag19=true
 }else{
  const [tier,eco,fps,adapt]=state.return19||[2,0,2,1]
  Object.assign(state,{quality:tier,eco,fps,adapt,flag19:false})
 }
 quality();save();options()
}
function snapshot19(){
 const k=slotKey(profile)
 try{
  const copy=JSON.stringify(state)
  if(valid10(copy)){localStorage[k+'.road19']=copy;localStorage[k+'.time19']=Date.now()}
 }catch{}
}
function askRoad19(){
 grid(L('Restore last road save?','पछिल्लो यात्रा फर्काउने?'),L('This will replace the current profile. A copy of it will be kept in the previous-save slot.','हालको प्रोफाइलको प्रतिलिपि राखिनेछ।'),[['Cancel','backups10()'],['Restore','roadRestore19()']])
}
function roadRestore19(){
 const k=slotKey(profile),s=localStorage[k+'.road19']
 if(valid10(s)){localStorage[k+'.prev']=localStorage[k];localStorage[k]=s;location.reload()}
 else backups10('No valid road save available.')
}
function init19(){
 if(window.safe11)state.flag19=false
 addEventListener('resize',()=>atlas19?.redraw())
 addEventListener('pagehide',()=>{if(state.trip&&mode!=='menu'&&!lesson)save()})
}


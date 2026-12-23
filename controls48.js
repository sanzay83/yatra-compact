// Optional 4.1 control, sandbox, photo, replay and route-mod features.
// Simulation frame recorder is explicit opt-in, in-memory, no microphone,
// camera, network, system screen, or background recording.
const sandboxSlot48=70,sandboxCash48=1000000000;
function sandboxFunds48(){
 if(profile!==sandboxSlot48||lesson)return;
 state.sandbox48=true;state.cash=sandboxCash48;
 // Reacquire any sold practice vehicle; the sandbox roster stays unlocked.
 for(let i=0;i<catalogue.length;i++)if(!state.owned[i])state.owned[i]={active:true,used:false,due:0,meters:0,jobs:0,paint:0};
}
function initSandbox48(){
 if(profile!==sandboxSlot48)return;
 if(!state.sandbox48) {
  state.owned=catalogue.map(()=>({active:true,used:false,due:0,meters:0,jobs:0,paint:0}));
  state.sandbox48=true;state.trip=null;state.free=true;
 }
 // The distinct slot can never mutate career saves.
 sandboxFunds48();
}
function sandboxReturnSlot48(){
 const n=Number(localStorage.yatraCareer48);
 return [0,1,2].includes(n)?n:0;
}
function sandboxSwitch48(enter){
 if(mode!=='menu')return;
 if(enter&&profile!==sandboxSlot48){
  if(![0,1,2].includes(profile))return;
  save();localStorage.yatraCareer48=String(profile);
  localStorage.driverSlot=String(sandboxSlot48);location.reload();
 }else if(!enter&&profile===sandboxSlot48){
  save();localStorage.driverSlot=String(sandboxReturnSlot48());location.reload();
 }
}
function sandboxMenu48(){
 const active=profile===sandboxSlot48;
 grid(active?'Sandbox · no career spending':'Sandbox practice',
  active?'All vehicles available, virtual funds replenish when saved. Your career remains in its original driver slot. Sandbox progress stays in a separate profile.':'All 24 vehicle models and unlimited practice funds without touching your career job, fleet, or money. The current career shift can be resumed when you return.',[
   ...(mode==='menu'?[[active?'Return to career profile':'Enter separate sandbox','sandboxSwitch48('+(!active)+')']]:[['Return to garage first','garageHome39()']]),
   ['Back','main35()']
  ]);
}
function sandboxHome48(){
 if(profile===sandboxSlot48){
  $('wallet').textContent='SANDBOX · ∞ NPR';
  $('menu').querySelector('small').textContent='YATRA · SANDBOX / PRACTICE';
 }
}
const axisClamp48=(v,lo=-1,hi=1)=>Number.isFinite(v)?Math.max(lo,Math.min(hi,v)):0;
function analog48(raw,dead=.13,gain=1){
 const v=axisClamp48(raw),d=axisClamp48(dead,.05,.30);
 return Math.sign(v)*Math.min(1,Math.max(0,Math.abs(v)-d)/(1-d)*axisClamp48(gain,.5,2));
}
function padSample48(pad,dead=.13,gain=1){
 const b=i=>axisClamp48(pad?.buttons?.[i]?.value??(pad?.buttons?.[i]?.pressed?1:0),0,1);
 const x=axisClamp48(pad?.axes?.[0]);
 return {turn:-analog48(Math.abs(x)>dead?x:b(15)-b(14),dead,gain),gas:Math.max(b(7),b(0)),brake:Math.max(b(6),b(1)),keys:[2,3,4,5,10,9].map(i=>b(i)>.5)};
}
let webPad48=false,padPrevious48=[],padIndex48=-1,padFrameAt48=-Infinity,awaitNeutral48=true;
function releasePad48(){
 if(webPad48){padTurn=0;padGas=padBrake=false;padLevel9=[1,1]}
 webPad48=false;padPrevious48=[];padIndex48=-1;awaitNeutral48=true;
}
function browserPad48(t){
 if(typeof wheelFrame50==="function"&&wheelFrame50(t))return;
 // Android uses its native hardware-event bridge; no duplicate browser polling.
 if(window.YatraFiles||!navigator.getGamepads)return;
 if(document.hidden||(!['drive','pause'].includes(mode))||lesson){releasePad48();return}
 if(t-padFrameAt48<24)return;
 padFrameAt48=t;
 let pad;try{pad=Array.from(navigator.getGamepads()).find(p=>p?.connected&&p.mapping==='standard')}catch{return releasePad48()}
 if(!pad){releasePad48();return}
 if(padIndex48!==pad.index){releasePad48();padIndex48=pad.index}
 const v=padSample48(pad,[.07,.13,.21][state.padDead48??1]??.13,[.72,1,1.28][state.padGain48??1]??1)
 const neutral=!v.gas&&!v.brake&&!v.turn&&!v.keys.some(Boolean);
 if(awaitNeutral48){if(neutral){awaitNeutral48=false;padPrevious48=v.keys}return}
 const edge=v.keys.map((x,i)=>x&&!padPrevious48[i]);padPrevious48=v.keys;webPad48=true;
 if(edge[5]){if(mode==='drive')pause();else if(mode==='pause')resume();awaitNeutral48=true;return}
 if(mode!=='drive'){padGas=padBrake=false;padTurn=0;awaitNeutral48=true;return}
 padTurn=v.turn;padGas=v.gas>.12;padBrake=v.brake>.12;padLevel9=[v.gas,v.brake];
 if(edge[0])board();if(edge[1])view();if(edge[2])reverse();if(edge[3])honk();if(edge[4])handbrake();
}
function controlFrame48(t){browserPad48(t);if(clip48.active&&mode!=='drive')clip48.active=false}
function controlSetup48(){
 grid('Controls & cameras','Customize touch, steering and camera settings. Browser gamepads use standard mapping: left stick/D-pad; RT/A gas, LT/B brake, X board, Y view, LB reverse, RB horn, L3 parking brake, Start pause. Android retains its native controller bridge.',[
  ['Steering calibration & response','controlMenu31()'],
 ...(typeof wheelMenu50==='function'&&!window.YatraFiles?[['Steering wheel / pedals','wheelMenu50()']]:[]),
  ...(mode==='pause'?[['Drag, resize pedals & wheel','editor()']]:[]),
  ['Standard controls','controlLayout48(0)'],['Larger pedals','controlLayout48(1)'],['Compact controls','controlLayout48(2)'],
  ['Browser gamepad dead zone · '+[7,13,21][state.padDead48??1]+'%',"cycleControl48('padDead48')"],
  ['Browser gamepad sensitivity · '+['Soft','Balanced','Direct'][state.padGain48??1],"cycleControl48('padGain48')"],
  ['Chase distance · '+Number(state.view11||1).toFixed(1)+"×",'cycleChase48()'],
  ['Cab camera FOV · '+(state.fov||57)+'°','cycleFov48()'],
  ['Back','main35()']
 ]);
}
function cycleControl48(k){if(!['padDead48','padGain48'].includes(k))return;state[k]=((state[k]??1)+1)%3;save();controlSetup48()}
function cycleChase48(){state.view11=state.view11>=1.29?.8:Math.round(((state.view11||1)+.1)*10)/10;save();controlSetup48()}
function cycleFov48(){state.fov=state.fov>=75?45:Math.min(75,(state.fov||57)+5);save();controlSetup48()}
function controlLayout48(i){
 if(![0,1,2].includes(i))return;
 const size=[1,1.16,.84][i];
 for(const id of ['drive','steer','dial'])state.layout[id]=[0,0,size];
 applyLayout();save();controlSetup48();
}
// Bounded, purely data-driven route additions: relative 0..618 existing
// Valley stop numbers only. No downloadable JS, URLs, HTML, external assets,
// route geometry injection or ability to change career cash or ownership.
function routeMod48(raw,maxStops=619){
 if(typeof raw!=='string'||raw.length>8192)return null;
 let d;try{d=JSON.parse(raw)}catch{return null}
 if(!d||typeof d!=='object'||Array.isArray(d)||Object.keys(d).some(k=>!['application','schema','name','via'].includes(k))||d.application!=='Yatra Route Mod'||d.schema!==1||
    typeof d.name!=='string'||!/^[- A-Za-z0-9]{1,40}$/.test(d.name)||!d.name.trim()||
    !Array.isArray(d.via)||d.via.length<2||d.via.length>16||
    !d.via.every((n,i)=>Number.isInteger(n)&&n>=0&&n<maxStops&&(!i||n!==d.via[i-1])))return null;
 return {name:d.name.trim(),via:[...d.via]};
}
function routeMods48(){
 const a=state.routeMods48;
 return Array.isArray(a)?a.slice(0,12).flatMap(m=>{
  const v=routeMod48(JSON.stringify({application:'Yatra Route Mod',schema:1,name:m?.name,via:m?.via}),lots.length-first27);
  return v?[v]:[];
 }):[];
}
function modMenu48(note=''){
 const mods=routeMods48();
 grid('Community route presets',(note?note+'<br>':'')+'Local JSON route mods use existing Valley stops (up to 16 per route). No executable scripts. Example: <code>{"application":"Yatra Route Mod","schema":1,"name":"City tour","via":[27,36,120,155]}</code>.<br>Start with no active shift.',[
   ...mods.map((m,i)=>[m.name+' · '+m.via.length+' stops'+(state.trip?' (end shift first)':''),'launchMod48('+i+')']),
   ...(mode==='menu'&&typeof beginRouteBuilder49==='function'?[[L('Build new route','नयाँ मार्ग बनाउनुहोस्'),'beginRouteBuilder49()'],...mods.flatMap((m,i)=>[[L('Edit · ','सम्पादन · ')+m.name,'beginRouteBuilder49('+i+')'],[L('Export · ','सार्नुहोस् · ')+m.name,'exportMod49('+i+')']])]:[]),
   ['Import route JSON','pickMod48()'],...mods.map((m,i)=>['Remove · '+m.name,'removeMod48('+i+')']),
   ['Back','main35()']
 ]);
}
function receiveMod48(raw){
 if(typeof raw!=='string'||!/["']Yatra Route Mod["']/.test(raw.slice(0,8192)))return false;
 const m=routeMod48(raw,lots.length-first27);
 if(!m){modMenu48('Invalid route mod. No changes made.');return true}
 if(mode!=='menu'){modMenu48('Import from the garage. No changes made.');return true}
 const mods=routeMods48();
 if(mods.length>=12&&!mods.some(v=>v.name===m.name)){modMenu48('12 routes already stored. Remove one first.');return true}
 state.routeMods48=mods.filter(v=>v.name!==m.name).concat(m);save();modMenu48('Route imported locally.');return true;
}
function pickMod48(){
 if(mode!=='menu')return modMenu48('Open the garage to import.');
 if(window.YatraFiles)return YatraFiles.read();
 const f=document.createElement('input');f.type='file';f.accept='.json,application/json';f.onchange=async()=>{
  if(!f.files.length)return;
  if(f.files[0].size>8192)return modMenu48('File is too large.');
  try{if(!receiveMod48(await f.files[0].text()))modMenu48('Not a route preset.')}catch{modMenu48('Could not read route preset.')}
 };f.click()
}
function removeMod48(i){
 const mods=routeMods48();if(!mods[i])return;
 grid('Remove custom route?',mods[i].name,[['Keep','modMenu48()'],['Remove','confirmRemoveMod48('+i+')']])
}
function confirmRemoveMod48(i){
 const mods=routeMods48();if(!mods[i])return;mods.splice(i,1);state.routeMods48=mods;save();modMenu48()
}
function launchMod48(i){
 if(mode!=='menu'||state.trip)return modMenu48('End current shift before starting another route.');
 const m=routeMods48()[i];if(!m)return;
 if(!canDrive41())return vehicle35(modelID());
 for(let i=1;i<m.via.length;i++){
  const a=lots[first27+m.via[i-1]],b=lots[first27+m.via[i]],p=path27(...junctions[a.id],b.id);
  if(!p.seq?.length||p.seq.at(-1)!==b.id||!Number.isFinite(p.distance))return modMenu48('Two stops are not connected on this map.');
 }
 go27(m.via[0],m.via[1],false,0,m.via.slice(1).map(n=>first27+n))
}
// Local opt-in dashcam captures exactly the simulated game canvas, max 60s,
// 2 fps, 320px wide. No audio, no capture of other apps or the real camera.
const clip48={active:false,frames:[],last:-Infinity,trip:null,canvas:null,duration:60};
let photoPending48=false,picture48='',replayTimer48=0;
function appendReplay48(frames,frame,limit=120){
 if(!frame||![frame.t,frame.x,frame.z,frame.speed].every(Number.isFinite))return false;
 if(frames.length&&frame.t<=frames.at(-1).t)return false;
 frames.push(frame);if(frames.length>limit)frames.shift();
 return true;
}
function canvasJpeg48(width,quality=.72){
 const source=renderer.domElement;
 if(!source.width||!source.height)return '';
 const cv=minCaptureCanvas48(width,source.width,source.height),ctx=cv.getContext('2d');
 ctx.drawImage(source,0,0,cv.width,cv.height);
 return cv.toDataURL('image/jpeg',quality);
}
function minCaptureCanvas48(width,w,h){
 const cv=clip48.canvas??=document.createElement('canvas');
 const cw=Math.min(width,w),ch=Math.max(1,Math.round(cw*h/w));
 if(cv.width!==cw)cv.width=cw;if(cv.height!==ch)cv.height=ch;return cv;
}
function recordFrame48(t){
 if(photoPending48&&photo&&mode==='pause'){
  photoPending48=false;
  try{picture48=canvasJpeg48(1280,.9);requestAnimationFrame(photoPreview48)}catch{notice('Photo capture unavailable on this device')}
 }
 if(!clip48.active||mode!=='drive'||clip48.trip!==tr||document.hidden)return;
 if(t-clip48.last<500)return;
 clip48.last=t;
 try{
  const image=canvasJpeg48(320,.6);
  if(!image.startsWith('data:image/jpeg'))throw Error('capture');
  appendReplay48(clip48.frames,{t,x:tr.x,z:-tr.s,speed:Math.abs(tr.v)*3.6,image});
  if(clip48.frames.length>=120){clip48.active=false;notice('Dashcam clip complete · Pause → Replay')}
 }catch{clip48.active=false;notice('Dashcam capture unavailable')}
}
function beginClip48(){
 if(mode!=='pause'||!tr)return;
 clip48.frames=[];clip48.active=true;clip48.last=-Infinity;clip48.trip=tr;resume();
 notice('Simulation dashcam ON · 60 seconds maximum')
}
function replayMenu48(){
 clearInterval(replayTimer48);replayTimer48=0;clip48.active=false;
 grid('Replay & photo',clip48.frames.length?clip48.frames.length+' recorded frames · '+((clip48.frames.length-1)*.5).toFixed(1)+' sec approximately. Clip stays in memory until restart.':'No recorded clip. Record from a paused drive; the clip captures the simulation only, without audio. 60 second maximum.',[
  ...(mode==='pause'?[[clip48.frames.length?'Replace clip and drive':'Record next 60 seconds','beginClip48()'],['Photo mode','photoStart()']]:[]),
  ...(clip48.frames.length?[['Play / scrub clip','replayView48()'],['Clear clip','clip48.frames=[];replayMenu48()']]:[]),
  ['Back','main35()']
 ]);
}
function replayView48(){
 clearInterval(replayTimer48);replayTimer48=0;const frames=clip48.frames;if(!frames.length)return replayMenu48();
 grid('Recorded simulation clip','<img id="replayImage48" alt="Recorded driving frame" style="width:100%;max-height:34vh;object-fit:contain"><p id="clipLabel48"></p><input id="clipSeek48" aria-label="Replay position" type="range" min="0" max="'+(frames.length-1)+'" value="0" style="width:100%">',[
  ['Play / stop','toggleReplay48()'],['Back','replayMenu48()']
 ]);$('clipSeek48').oninput=()=>showReplay48(+$('clipSeek48').value);showReplay48(0)
}
function showReplay48(i){
 const frame=clip48.frames[i],el=$('replayImage48');if(!el||!frame)return;
 el.src=frame.image;$('clipSeek48').value=i;
 $('clipLabel48').textContent=(i+1)+' / '+clip48.frames.length+' · '+Math.round(frame.speed)+' km/h · '+((frame.t-clip48.frames[0].t)/1000).toFixed(1)+' sec'
}
function toggleReplay48(){
 if(replayTimer48){clearInterval(replayTimer48);replayTimer48=0;return}
 if(+$('clipSeek48').value>=clip48.frames.length-1)showReplay48(0);
 replayTimer48=setInterval(()=>{
  const el=$('clipSeek48');if(!el||$('dialog').hidden||mode==='drive'){clearInterval(replayTimer48);replayTimer48=0;return}
  const i=+el.value+1;if(i<clip48.frames.length)showReplay48(i);else{clearInterval(replayTimer48);replayTimer48=0}
 },500)
}
function requestPhoto48(){if(photo&&mode==='pause')photoPending48=true}
function photoPreview48(){
 if(!picture48||mode!=='pause'||!photo)return;
 grid('Photo preview','<img id="photoPreview48" alt="Captured in-game photo" style="width:100%;max-height:55vh;object-fit:contain"><br>'+ (window.YatraFiles?'Photo preview stays in game; Android image-file export is not supported by this build.':'Save the JPEG using the download button.'),[
  ...(window.YatraFiles?[]:[['Download JPEG','savePhoto48()']]),
  ['Return to photo mode','closePanel()'],['Return to game','resume()']
 ]);$('photoPreview48').src=picture48;
}
function savePhoto48(){
 if(!picture48||window.YatraFiles)return;
 const a=document.createElement('a');a.href=picture48;a.download='Yatra-photo.jpg';a.click()
}
function controlsRows48(){return [
 ['Controls & cameras','controlSetup48()'],['Replay & photo','replayMenu48()'],['Community route presets','modMenu48()'],
 [profile===sandboxSlot48?'Leave sandbox mode':'Sandbox mode','sandboxMenu48()']
]}
function initControls48(){
 initSandbox48();
 const p=$('photoTools'),b=document.createElement('button');b.textContent='📷';b.title='Capture photo';b.onclick=requestPhoto48;p.prepend(b);
 addEventListener('gamepaddisconnected',releasePad48);
 addEventListener('blur',()=>{releasePad48();clip48.active=false});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){releasePad48();clip48.active=false}})
}

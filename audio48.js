// 4.1: local recordings and opt-in offline convoy exchange. No live multiplayer service.
function recordedVoiceTitle48(){
 const lang=voiceLang36(),count=countLocalVoice46(lang),enabled=state.localHuman46?.[lang]===true;
 return voiceLangLabel36()+' · '+(state.recordedOnly48?.[lang]===true?
  L('Recorded only (missing cues silent)','रेकर्ड मात्र'):
  humanPack38()?L('Human recording pack / fallback','मानव आवाज'):
  enabled&&count?L('Imported clips + synthesized fallback','रेकर्ड + कृत्रिम आवाज'):L('Offline synthesized voice','अफलाइन कृत्रिम आवाज'))
}
function toggleRecordedOnly48(){
 quiet20();state.recordedOnly48??={};const lang=voiceLang36();
 state.recordedOnly48[lang]=!state.recordedOnly48[lang];save();localVoiceMenu46()
}
function recordedVoiceRows48(lang){
 return [[L('Recorded only · no TTS fallback','रेकर्ड मात्र')+' · '+(state.recordedOnly48?.[lang]?'ON':'OFF'),'toggleRecordedOnly48()'],
 [L('Check recording coverage','रेकर्ड जाँच'),'coverageVoice48()'],
 [L('Remove recordings for this language','रेकर्ड हटाउनुहोस्'),'confirmClearVoice48()']]
}
function coverageVoice48(){
 const lang=voiceLang36(),missing=[...neuralCues40].filter(n=>!uploaded46.has(localVoiceKey46(lang,n))&&!humanVoicePath38(n))
 const row=['hello','left','right','board0','leave0','stop2','chat2'].filter(n=>uploaded46.has(localVoiceKey46(lang,n))||humanVoicePath38(n)).map(n=>['▶ '+n,"previewRecorded48('"+n+"')"])
 grid(L('Recording coverage','रेकर्ड जाँच'),voiceLangLabel36()+' · '+(neuralCues40.size-missing.length)+' / '+neuralCues40.size+'<br>'+L('Imported files are user-declared recordings, not authenticated human speech.','रेकर्ड आयात गरिएको हो।')+'<br>'+L('Missing cues','नभएका क्लिप')+': '+(missing.join(', ')||'None'),[...row,[L('Back','पछाडि'),'localVoiceMenu46()']])
}
function previewRecorded48(name){
 const lang=voiceLang36(),src=uploaded46.get(localVoiceKey46(lang,name))||humanVoicePath38(name)
 if(!src)return;quiet20();const clip=voiceClip=new Audio(src);preview20=true;priority20=5;clip.volume=Math.max(.1,Math.min(1,(state.loud20??85)/100));clip.onended=clip.onerror=()=>{if(voiceClip===clip)quiet20()};clip.play().catch(()=>{if(voiceClip===clip)quiet20()})
}
function confirmClearVoice48(){
 grid(L('Delete local recordings?','रेकर्ड हटाउनुहोस्?'),voiceLangLabel36()+' · '+L('Only imported copies on this device will be removed. Original recordings and other languages remain.','यस उपकरणका रेकर्ड मात्र हटाइन्छ।'),[[L('Cancel','रद्द'),'localVoiceMenu46()'],[L('Remove recordings','रेकर्ड हटाउनुहोस्'),'clearVoice48()']])
}
async function clearVoice48(){
 const lang=voiceLang36();quiet20();
 try{const db=await voiceDB46();await new Promise((resolve,reject)=>{
 const tx=db.transaction('clips','readwrite'),store=tx.objectStore('clips'),req=store.openCursor()
 req.onsuccess=()=>{const c=req.result;if(!c)return;if(String(c.key).startsWith(lang+'/'))c.delete();c.continue()}
 tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error)
 });db.close();
 for(const [k,url] of uploaded46)if(k.startsWith(lang+'/')){URL.revokeObjectURL(url);uploaded46.delete(k)}
 state.localHuman46??={};state.localHuman46[lang]=false;save();localVoiceMenu46()
 }catch{notice(L('Could not remove local recordings','रेकर्ड हटेन'))}
}
// Lightweight, local multiplayer-style ghost replay. Explicitly export only
// simulated map coordinates, car class and relative time. No personal data.
const maxConvoy48=1200,convoyKey48='YatraConvoyGhost48',recordKey48='YatraConvoyRecording48'
let convoyRec48=null,convoyGhost48=null,convoyPlayer48=null,convoyMesh48=null,pendingConvoy48=null
function routeIdentity48(r){
 return r?.network?'world:'+mapScale31:'region:'+Number(state.region||0)
}
function parseConvoy48(raw){
 if(typeof raw!=='string'||raw.length>250000)return null
 let d;try{d=JSON.parse(raw)}catch{return null}
 if(d?.application!=='Yatra Convoy Ghost'||d.schema!==1||!/^world:(1|3|5)$|^region:[0-9]$/.test(d.route)||!Number.isInteger(d.kind)||d.kind<0||d.kind>2||!Array.isArray(d.points)||d.points.length<2||d.points.length>maxConvoy48)return null
 let prev=-1
 for(const row of d.points){
  if(!Array.isArray(row)||row.length!==5||row.some(x=>!Number.isFinite(x)))return null
  const [t,x,y,z,a]=row;if(t<=prev||t<0||t>600||Math.abs(x)>150000||Math.abs(y)>10000||Math.abs(z)>150000||Math.abs(a)>100)return null
  prev=t
 }
 if(d.points[0][0]!==0)return null
 return {application:d.application,schema:1,route:d.route,kind:d.kind,points:d.points.map(p=>p.slice())}
}
function readConvoy48(key){try{return parseConvoy48(localStorage[key])}catch{return null}}
function persistConvoy48(key,d){try{localStorage[key]=JSON.stringify(d);return true}catch{return false}}
function convoyPose48(d,time){
 const a=d?.points;if(!a?.length||!Number.isFinite(time)||time<0||time>a.at(-1)[0])return null
 let lo=0,hi=a.length-1
 while(hi-lo>1){const m=(lo+hi)>>1;if(time<a[m][0])hi=m;else lo=m}
 const p=a[lo],q=a[hi],u=Math.max(0,Math.min(1,(time-p[0])/(q[0]-p[0]||1))),ang=Math.atan2(Math.sin(q[4]-p[4]),Math.cos(q[4]-p[4]));
 return [p[1]+(q[1]-p[1])*u,p[2]+(q[2]-p[2])*u,p[3]+(q[3]-p[3])*u,p[4]+ang*u]
}
function beginConvoy48(){
 if(!tr||mode!=='pause'||lesson)return convoyMenu48('Start an ordinary drive and open Pause first.')
 convoyRec48={trip:tr,origin:null,last:-1,doc:{application:'Yatra Convoy Ghost',schema:1,route:routeIdentity48(tr),kind:state.k,points:[]}}
 resume();notice(L('Recording convoy path · up to 10 minutes','यात्रा रेकर्ड हुँदैछ'))
}
function endConvoy48(note=true){
 const d=convoyRec48?.doc;convoyRec48=null
 if(d?.points.length>=2){const raw=parseConvoy48(JSON.stringify(d));if(raw){convoyPlayer48=raw;persistConvoy48(recordKey48,raw);if(note)notice(L('Convoy path saved locally','यात्रा बचत भयो'));return true}}
 return false
}
function ghostMesh48(kind){
 if(convoyMesh48){convoyMesh48.removeFromParent();convoyMesh48.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}})}
 const g=new T.Group(),dims=[[1.92,2.24,4.6],[2.52,3.45,10.8],[2.5,3.1,8.1]][kind]
 const piece=(width,height,length,x,y,z,opacity,color)=>{const mesh=new T.Mesh(new T.BoxGeometry(width,height,length),new T.MeshBasicMaterial({color,transparent:true,opacity,depthWrite:false}));mesh.position.set(x,y,z);g.add(mesh)}
 const [w,h,l]=dims;piece(w,h*.48,l,0,h*.53,0,.19,0x7fffc9);piece(w*.9,h*.31,l*.83,0,h*.86,0,.28,0xa4fff1)
 for(const x of [-w*.46,w*.46])for(const z of [-l*.31,l*.31])piece(.34,.69,.72,x,.4,z,.34,0x8df6ea)
 piece(w*1.1,.07,.16,0,h+ .2,0,.85,0x00e5cc);g.visible=false;scene.add(g);convoyMesh48=g;return g
}
function playConvoy48(){
 if(!tr||mode!=='pause'||lesson)return convoyMenu48('Start a drive on the matching map before playing a ghost.')
 const doc=readConvoy48(convoyKey48)||convoyGhost48?.doc
 if(!doc)return convoyMenu48('Import a convoy file first.')
 if(doc.route!==routeIdentity48(tr))return convoyMenu48('Imported route '+doc.route+' does not match this drive ('+routeIdentity48(tr)+').')
 convoyGhost48={doc,trip:tr,origin:null};ghostMesh48(doc.kind);resume();notice(L('Ghost started · no collision or shared jobs','गोस्ट यात्रा सुरु'))
}
function stopGhost48(){convoyGhost48=null;if(convoyMesh48)convoyMesh48.visible=false}
function convoyFrame48(r,t,m){
 const rec=convoyRec48;
 if(rec&&(!r||rec.trip!==r||routeIdentity48(r)!==rec.doc.route))endConvoy48(false)
 if(convoyRec48&&mode==='drive'&&r&&m&&Number.isFinite(r.clock)){
  rec.origin??=r.clock;const time=Math.max(0,r.clock-rec.origin);
  if(time>=600||rec.doc.points.length>=maxConvoy48)endConvoy48()
  else if(rec.last<0||time-rec.last>=.5){
   const p=[time,m.position.x,m.position.y,m.position.z,r.yaw].map(x=>Math.round(x*100)/100);
   if(p.every(Number.isFinite)){rec.doc.points.push(p);rec.last=time}
  }
 }
 if(!convoyGhost48)return
 if(!r||convoyGhost48.trip!==r||routeIdentity48(r)!==convoyGhost48.doc.route){stopGhost48();return}
 if(mode!=='drive'){convoyMesh48.visible=false;return}
 convoyGhost48.origin??=r.clock
 const p=convoyPose48(convoyGhost48.doc,r.clock-convoyGhost48.origin)
 if(!p){stopGhost48();return}
 const dist=Math.hypot(m.position.x-p[0],m.position.z-p[2])
 convoyMesh48.visible=dist<350;convoyMesh48.position.set(...p.slice(0,3));convoyMesh48.rotation.y=p[3]
}
function convoyMenu48(note=''){
 const stored=convoyPlayer48||readConvoy48(recordKey48),imported=readConvoy48(convoyKey48)
 grid(L('Offline convoy ghosts','अफलाइन यात्रा गोस्ट'),(note?note+'<br>':'')+'Record, exchange and follow another driver’s path. Not live network play or cooperative jobs. Ghosts have no collision, reward or driver-profile access.<br>Route: '+(imported?.route||'No imported convoy')+' · '+(stored?'Your recording available':'No saved recording'),[
 ...(mode==='pause'&&!lesson?[[convoyRec48?'Recording… · stop and save':'Record current drive',convoyRec48?'endConvoy48();convoyMenu48()':'beginConvoy48()'],...(imported?[[convoyGhost48?'Stop ghost':'Follow imported ghost',convoyGhost48?'stopGhost48();convoyMenu48()':'playConvoy48()']]:[])]:[]),
 ...(stored?[['Export my convoy path','exportConvoy48()']]:[]),['Import another driver’s path','pickConvoy48()'],['Back','if(mode==="pause")console22();else centre31()']])
}
function exportConvoy48(){
 const d=convoyPlayer48||readConvoy48(recordKey48);if(!d)return
 const raw=JSON.stringify(d)
 if(window.YatraFiles){YatraFiles.write(raw);return}
 const url=URL.createObjectURL(new Blob([raw],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='Yatra-convoy.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)
}
function pickConvoy48(){
 if(window.YatraFiles){YatraFiles.read();return}
 const f=document.createElement('input');f.type='file';f.accept='.json,application/json';
 f.onchange=async()=>{const file=f.files[0];if(file)receiveConvoy48(await file.text())};f.click()
}
function receiveConvoy48(raw){
 if(typeof raw!=='string'||!raw.includes('Yatra Convoy Ghost'))return false
 let marker;try{if(raw.length<=1048576)marker=JSON.parse(raw)?.application}catch{}
 if(marker!=='Yatra Convoy Ghost')return false
 const d=parseConvoy48(raw);
 if(!d){convoyMenu48('Invalid convoy file; saved data unchanged.');return true}
 pendingConvoy48=d
 grid(L('Import convoy ghost?','गोस्ट आयात गर्ने?'),d.route+' · '+Math.round(d.points.at(-1)[0])+' simulated seconds. Only an in-game location trace, not a driver save.',[['Cancel','pendingConvoy48=null;convoyMenu48()'],['Import path','confirmConvoy48()']]);return true
}
function confirmConvoy48(){
 if(!pendingConvoy48)return;const d=pendingConvoy48;pendingConvoy48=null
 convoyMenu48(persistConvoy48(convoyKey48,d)?'Ghost imported. Start the matching route.':'Local storage unavailable; ghost not imported.')
}
// Shared doorway animation usable by the legacy and connected route.
function passengerDoorPose48(a,w,step,door,j=0){
 const p=Math.max(0,Math.min(1,a)),approach=Math.min(1,p/.64),climb=Math.max(0,Math.min(1,(p-.64)/.22)),inside=Math.max(0,Math.min(1,(p-.86)/.14))
 const x=-w/2-(3.0+j*.32)*(1-approach)+.37*climb+.45*inside;
 return [x,step*climb,door-(1-approach)*(.56+j*.34)+inside*.30]
}
function legacyBoardFrame48(r,t,m){
 if(!r||isWorld()||mode!=='drive'||freight9()||lesson||!boarding||!r.serviceQueue39)return
 const q=car(),size=r.serviceQueue39
 walkers.forEach(({g,legs},j)=>{
  const actor=boardActor39(j,size,boarding,2.65);g.visible=!!actor;if(typeof boardingLuggage53==='function')boardingLuggage53(g,j,actor,t);if(!actor)return
  const p=passengerDoorPose48(actor.a,q.w,state.k===1?.91:.45,m.userData.door.z,j)
  g.position.copy(m.position).add(new V(...p).applyAxisAngle(new V(0,1,0),r.yaw));g.rotation.y=r.yaw+(actor.leaving?-1:1)*Math.PI/2
  const stride=Math.sin(t*.014+j*.4)*.5;legs[0].rotation.x=stride;legs[1].rotation.x=-stride
 })
}
// Browsers can choose authorized audio files directly. Android keeps its
// existing native document-picker/playlist bridge. No file is uploaded.
const radioObjects48=new Map()
function radioDB48(){return new Promise((resolve,reject)=>{if(!globalThis.indexedDB){reject(Error('Local music storage unavailable'));return}const req=indexedDB.open('YatraLocalMusic48',1);req.onupgradeneeded=()=>req.result.createObjectStore('tracks');req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}
function validMusic48(f){return !!f&&Number.isFinite(f.size)&&f.size>0&&f.size<=32000000&&/\.(mp3|m4a|ogg|wav|aac|flac|opus)$/i.test(f.name||'')}
/** only blob URL generated on-device, never accept external URL from playlist */
function radioTrack48(source){return radioObjects48.get(source)||null}
async function restoreSongs48(){
 if(window.YatraRadio)return;
 try{const db=await radioDB48();const entries=await new Promise((resolve,reject)=>{
  const req=db.transaction('tracks','readonly').objectStore('tracks').openCursor();const rows=[];
  req.onerror=()=>reject(req.error);req.onsuccess=()=>{const c=req.result;if(!c){resolve(rows);return}if(/^song:[a-f0-9-]+$/.test(c.key)&&c.value?.blob instanceof Blob&&typeof c.value.name==='string')rows.push([c.key,c.value]);c.continue()}
 });db.close()
 for(const [k,url] of radioObjects48)URL.revokeObjectURL(url);radioObjects48.clear()
 const tracks=entries.slice(0,500).map(([k,v])=>{radioObjects48.set(k,URL.createObjectURL(v.blob));return {name:v.name,src:k}})
 songs14=tracks;stations13.splice(firstSong21,Infinity,...tracks.map(t=>t.name))
 try{localStorage.yatraTracks14=JSON.stringify(tracks)}catch{}
 if(mode==='drive'&&tab14==='local'&&!$('tuner13').hidden)tabs14('local')
 }catch{}
}
function pickBrowserMusic48(folder=false){
 const f=document.createElement('input');f.type='file';f.accept='audio/*,.mp3,.m4a,.ogg,.wav,.aac,.flac,.opus';f.multiple=true;if(folder)f.webkitdirectory=true;
 f.onchange=async()=>{
  const files=[...f.files].filter(validMusic48).slice(0,Math.max(0,500-songs14.length));let bytes=0
  const rows=[];for(const file of files){if(bytes+file.size>100000000)break;bytes+=file.size;const key='song:'+(globalThis.crypto?.randomUUID?.()||Math.round(performance.now()*1000).toString(16)+'-'+Math.random().toString(16).slice(2));rows.push([key,{name:file.name.slice(0,180),blob:file.slice(0,file.size,file.type)}])}
  if(!rows.length){status14='No supported audio or playlist full';syncRadio13();return}
  try{const db=await radioDB48();await new Promise((resolve,reject)=>{
  const tx=db.transaction('tracks','readwrite');tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);for(const [k,v] of rows)tx.objectStore('tracks').put(v,k)
  });db.close();await restoreSongs48();tab14='local';status14='Playlist · '+songs14.length+' local tracks';syncRadio13();tabs14('local')}
  catch{status14='Could not save local tracks';syncRadio13()}
 };f.click()
}
async function clearBrowserMusic48(){
 if(window.YatraRadio)return
 try{const db=await radioDB48();await new Promise((resolve,reject)=>{const tx=db.transaction('tracks','readwrite');tx.objectStore('tracks').clear();tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error)});db.close()
 for(const url of radioObjects48.values())URL.revokeObjectURL(url);radioObjects48.clear()
 }catch{status14='Could not delete browser music files';syncRadio13()}
}
function radioCredits48(tab,list){
 if(tab==='yt')return
 const info=document.createElement('small');info.style.cssText='display:block;padding:7px;line-height:1.3;color:#cfebea';
 info.textContent=tab==='local'?'Choose recordings you own or have permission to play. Files stay on this device.':tab==='offline'?'Original generated instrumental game loops, not authentic recorded Nepali songs.':'Live station streams remain with their original broadcasters; station availability varies. Streams are not copied or bundled.'
 list.append(info)
}
document.addEventListener('DOMContentLoaded',restoreSongs48)
// Visual seating fills as the doorway service proceeds, without modifying the
// manifest, passenger count, loading duration, fares or saved trip state.
function seatFlow48(plan,h,duration){
 if(!plan||!(h>0&&duration>0))return null
 const frac=Math.max(0,Math.min(1,1-h/duration)),out=Math.max(0,Math.min(64,plan.leave||0)),inside=Math.max(0,Math.min(64,plan.board||0)),split=out&&inside?.43:out?1:0
 const gone=out&&split?Math.min(out,Math.floor(out*frac/split+1e-8)):0
 // First reaching the doorway/step, then filling progressively.
 const progress=Math.max(0,Math.min(1,(frac-split)/Math.max(.01,1-split)))
 const arrived=Math.min(inside,Math.floor(inside*Math.max(0,Math.min(1,(progress-.2)/.8))))
 return {gone,arrived,progress}
}
function boardingSeats48(r,group){
 if(!r||!group||freight9()||r.free||lesson||mode!=='drive')return
 const h=r.handling||boarding;if(!(h>0)||!r.serviceQueue39)return
 const duration=r.handling?(r.span32||2.6):2.65,plan=r.serviceQueue39,flow=seatFlow48(plan,h,duration)
 if(!flow)return
 const cap=group.children.length,c=r.contract,old=r.loaded?(r.seats15||[]).map(p=>p):[]
 // Use actual assigned seats wherever known; departures on a route line
 // leave only at their target stop. For legacy saves use the visible count.
 let filled=new Set(old.map(p=>p.seat39).filter(j=>Number.isInteger(j)&&j>=0&&j<cap))
 if(r.loaded&&!filled.size){for(let j=0;j<Math.min(cap,passengerCount39(r));j++)filled.add(j)}
 let leaving=c?.line28&&old.length?old.filter(p=>p.to39===c.index).map(p=>p.seat39):[...filled]
 if(flow.gone>leaving.length)leaving=[...filled]
 for(const seat of leaving.slice(0,flow.gone))filled.delete(seat)
 const newcomers=new Set()
 for(let j=0;j<flow.arrived;j++){
  const seq=(r.seatSerial39||0)+j+1,seed=seq+Math.abs((state.done||0)*11+(modelID()||0)*3)
  const seat=pickSeat39(cap,filled,seed,state.k===1);if(seat<0)break;filled.add(seat);newcomers.add(seat)
 }
 group.visible=filled.size>0
 for(const [j,node] of group.children.entries()){
  node.visible=filled.has(j)
  if(newcomers.has(j)){node.position.x=0;node.position.z=0;node.position.y=.025*Math.sin(Math.PI*flow.progress)}
 }
}

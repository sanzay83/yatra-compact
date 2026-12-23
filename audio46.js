// Original recorded sound layers, not synthetic speech. See audio46/CREDITS.txt.
// Only two HTML media loops are active; the existing sound engine remains a fallback.
const engineIds46={ev:[8,13,23],taxi:[11,12]}
function recordedEngine46(id,kind){
 return engineIds46.ev.includes(id)?null:engineIds46.taxi.includes(id)?'taxi':kind===2?'truck':kind===1?'coach':'microbus'
}
function audioMix46({id,kind,speed,throttle,windowOpen,cabin,walking,engine,urban,weather,night,speech,engineLevel=70,streetLevel=45}){
 const clamp46=n=>Math.max(0,Math.min(1,n||0))
 const v=Math.max(0,Math.min(40,Math.abs(speed)||0)),ext=walking?1:cabin?(windowOpen?.83:.38):.72,duck=speech?.38:1
 const clip=recordedEngine46(id,kind),rate=Math.min(2.1,.76+v*.037+(throttle?.31:0))
 return {clip,rate,engine:engine&&!walking&&clip?clamp46(engineLevel/100)*ext*duck*(throttle?.52:.29):0,
  ambient:clamp46(streetLevel/100)*ext*duck*(urban?.52:.105)*(night?.48:1)*(1-.35*clamp46(weather)),synth:clip?.31:1}
}
let loops46={},lastAudio46=-1
function setAudioLoop46(key,file,volume,rate=1){
 let s=loops46[key]
 if(!file||volume<=.002){
  if(s&&!s.clip.paused)s.clip.pause()
  return false
 }
 if(!s||s.file!==file){
  if(s){s.clip.pause();s.clip.removeAttribute('src');s.clip.load()}
  const clip=new Audio('audio46/'+file+'.wav');clip.loop=true;clip.preload='auto';clip.preservesPitch=false
  s=loops46[key]={clip,file,attempt:0,pending:false,failed:false};clip.onerror=()=>{s.failed=true}
 }
 const a=s.clip;if(s.failed)return false
 a.volume=Math.max(0,Math.min(1,volume));a.playbackRate=rate
 if(a.paused&&!s.pending&&performance.now()>s.attempt){s.attempt=performance.now()+1800;s.pending=true;a.play().catch(()=>{}).finally(()=>s.pending=false)}
 return !a.paused&&a.readyState>=2
}
function audioSilence46(force=false){for(const [key,s] of Object.entries(loops46)){if((force||key==='engine'||mode!=='drive'||!state.audio||document.hidden)&&!s.clip.paused)s.clip.pause()}if(force||mode!=='drive'||!state.audio||document.hidden)lastAudio46=-1;if(typeof silencePassing53==="function"&&(force||mode!=="drive"||!state.audio||document.hidden))silencePassing53()}
function audioFrame46(u,th){
 if(mode!=='drive'||!state.audio||document.hidden||state.recordedSound46===false){audioSilence46(true);return}
 const current=performance.now()
 if(current-lastAudio46<85&&lastAudio46>=0){if(gain){gain.gain.value*=Math.max(0,Math.min(1,(state.engineLevel46??70)/70));if(loops46.engine&&!loops46.engine.clip.paused&&loops46.engine.clip.readyState>=2)gain.gain.value*=.31}return}
 lastAudio46=current
 const urban=isWorld(),hour=typeof scheduleHour39==='function'?scheduleHour39(tr):12
 const mix=audioMix46({id:modelID(),kind:state.k,speed:u,throttle:th,windowOpen:windowDown,cabin:cam===1,walking,engine:tr.engine,urban,weather:wet(),night:hour<6||hour>=20,speech:talking20(),engineLevel:state.engineLevel46??70,streetLevel:state.streetLevel46??45})
 if(typeof recordedRate53==='function'&&mix.clip&&tr.engine)mix.rate=recordedRate53(rpm10(),th,loops46.engine?.file===mix.clip?loops46.engine.clip.playbackRate:null,mix.rate);if(typeof passingTraffic53==='function')passingTraffic53();
 if(typeof soundTransmission56==='function')soundTransmission56(mix,tr,modelID(),state.k);
 if(gain)gain.gain.value*=Math.max(0,Math.min(1,(state.engineLevel46??70)/70));if(setAudioLoop46('engine',mix.clip,mix.engine,mix.rate)&&gain)gain.gain.value*=mix.synth
 setAudioLoop46('street','street',mix.ambient)
}
function audioSettings46(){
 const row=(key,title,def)=>'<label>'+title+' <input type="range" min="0" max="100" step="5" value="'+(Number.isFinite(state[key])?Math.max(0,Math.min(100,state[key])):def)+'" onchange="setAudioLevel46(\''+key+'\',this.value)"></label>'
 grid(L('Soundscape','ध्वनि'),L('Recorded bus and car engines, and Asan market, Kathmandu. Engine recordings are representative, not exact Nepal fleet models. EV drive sound remains synthesized.','रेकर्ड गरिएको इन्जिन र असन बजारको ध्वनि। विद्युतीय सवारीको आवाज कृत्रिम।')+'<br>'+row('engineLevel46',L('Engine','इन्जिन'),70)+'<br>'+row('streetLevel46',L('Street','सडक'),45),[
 [L('Recorded sound layers','रेकर्ड ध्वनि')+' · '+(state.recordedSound46===false?'OFF':'ON'),"state.recordedSound46=state.recordedSound46===false;audioSilence46();save();audioSettings46()"],
 [L('Audio recording credits','ध्वनि श्रेय'),'audioCredits46()'],[L('Back','पछाडि'),'voiceMenu20()']])
}
function setAudioLevel46(key,value){if(!['engineLevel46','streetLevel46'].includes(key))return;state[key]=Math.max(0,Math.min(100,Number(value)||0));save()}
function audioCredits46(){
 grid(L('Recording credits','रेकर्डिङ श्रेय'),'Coach/truck: Work With Sounds, Technical Museum of Slovenia, Dušan Oblak (CC BY 4.0). Microbus: Jojhnjoy / Johannes Maximilian (CC BY-SA 4.0). Taxi: Netlore / James Lewis (CC BY-SA 3.0). Asan street: Timothée Flutre (CC BY-SA 4.0). Adapted clips trimmed, normalized, downmixed and faded. See audio46/CREDITS.txt for links, licenses and source details.',[[L('Back','पछाडि'),'audioSettings46()']])
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)audioSilence46(true)})
window.addEventListener('pagehide',()=>audioSilence46(true))

// Optional user-authorized recordings. IndexedDB keeps audio on this device;
// an imported partial set overrides only its own language and known cue names.
const uploaded46=new Map()
const voiceLangs46=['ne','hi','en','te']
function localVoiceKey46(lang,name){return voiceLangs46.includes(lang)&&neuralCues40.has(name)?lang+'/'+name:null}
function activeLocalVoice46(lang,name){return state.localHuman46?.[lang]===true?uploaded46.get(localVoiceKey46(lang,name))||null:null}
function countLocalVoice46(lang){return [...uploaded46.keys()].filter(n=>n.startsWith(lang+'/')).length}
function voiceDB46(){
 return new Promise((resolve,reject)=>{if(!globalThis.indexedDB)return reject(Error('Local storage unavailable'));const request=indexedDB.open('YatraRecordedDialogue46',1);request.onupgradeneeded=()=>request.result.createObjectStore('clips');request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error)})
}
async function readVoices46(){
 try{const db=await voiceDB46();await new Promise((resolve,reject)=>{const req=db.transaction('clips','readonly').objectStore('clips').openCursor();req.onerror=()=>reject(req.error);req.onsuccess=()=>{const c=req.result;if(!c){resolve();return}const [lang,name]=String(c.key).split('/');if(localVoiceKey46(lang,name)&&c.value instanceof Blob){if(uploaded46.has(c.key))URL.revokeObjectURL(uploaded46.get(c.key));uploaded46.set(c.key,URL.createObjectURL(c.value))}c.continue()}});db.close()}catch(e){/* built-in speech fallback stays available */}
}
function namedVoice46(file,lang){
 const name=file?.name?.match(/^([a-z0-9_]+)\.mp3$/i)?.[1]?.toLowerCase()
 return file.size>512&&file.size<=1500000&&localVoiceKey46(lang,name)?localVoiceKey46(lang,name):null
}
function decodeVoice46(blob){
 return new Promise(resolve=>{const url=URL.createObjectURL(blob),a=new Audio();let timer
 const done=ok=>{clearTimeout(timer);a.onloadedmetadata=a.onerror=null;a.removeAttribute('src');a.load();URL.revokeObjectURL(url);resolve(ok)}
 a.preload='metadata';a.onloadedmetadata=()=>done(a.duration>=.25&&a.duration<=30);a.onerror=()=>done(false);timer=setTimeout(()=>done(false),3000);a.src=url})
}
function localVoiceMenu46(){
 const lang=voiceLang36(),count=countLocalVoice46(lang),on=state.localHuman46?.[lang]===true
 grid(L('My recorded voice clips','मेरो रेकर्ड आवाज'),voiceLangLabel36()+' · '+count+'/132 · '+(on?'Enabled':'Disabled')+' · '+(state.recordedOnly48?.[lang]?'Recorded only · missing cues silent':'Mixed mode')+'<br>'+L('Import MP3 dialogue recorded with permission. This cannot establish whether a clip is human. Mixed mode uses synthesized fallback; recorded-only mode is silent for missing cues. Files remain on this device. Android accepts Yatra Recorded Voice JSON packs made from named MP3s (use voicepack46.py in source). Browser accepts named MP3 files, e.g. hello.mp3, left.mp3, board0.mp3.','अनुमति पाएका रेकर्डिङ MP3 फाइल छान्नुहोस्। नभएका क्लिपमा कृत्रिम आवाज बज्छ। फाइल यस उपकरणमा रहन्छ।'),[
 [L('Import authorized MP3 recordings','अनुमतिप्राप्त रेकर्ड आयात'),'localVoicePermission46()'],
 [L('Use imported clips','रेकर्ड चलाउने')+' · '+(on?'ON':'OFF'),"toggleLocalVoice46()"],
 ...(typeof recordedVoiceRows48==='function'?recordedVoiceRows48(lang):[]),
 [L('Back','पछाडि'),'voiceMenu20()']])
}
function toggleLocalVoice46(){quiet20();state.localHuman46??={};state.localHuman46[voiceLang36()]=state.localHuman46[voiceLang36()]!==true;save();localVoiceMenu46()}
function localVoicePermission46(){
 grid(L('Recording permission','रेकर्डिङ अनुमति'),L('Only choose files you recorded yourself or have permission to use. Confirm the speaker agreed to this use; no automatic human-voice verification is performed.','आफूले रेकर्ड गरेको वा प्रयोग अनुमति पाएको फाइल मात्र छान्नुहोस्।'),[
 [L('I have permission · choose files','मलाई अनुमति छ · फाइल छान्नुहोस्'),'pickLocalVoices46()'],[L('Cancel','रद्द'),'localVoiceMenu46()']])
}
function pickLocalVoices46(){
 if(window.YatraFiles){window.YatraFiles.read();return}
 const lang=voiceLang36(),f=document.createElement('input');f.type='file';f.accept='.mp3,audio/mpeg';f.multiple=true;f.onchange=async()=>{
  const files=[...f.files];if(!files.length)return
  if(files.length>132||files.reduce((n,x)=>n+x.size,0)>20000000){notice(L('Choose no more than 132 clips / 20 MB','१३२ क्लिप / २० एमबी सम्म'));return}
  quiet20();const ready=new Map(),seen=new Set()
  for(const file of files){const k=namedVoice46(file,lang);if(!k||seen.has(k))continue;seen.add(k);if(await decodeVoice46(file))ready.set(k,file.slice(0,file.size,'audio/mpeg'))}
  if(!ready.size){notice(L('No valid named MP3 clips found','मान्य MP3 भेटिएन'));return}
  try{const db=await voiceDB46();await new Promise((resolve,reject)=>{const tx=db.transaction('clips','readwrite');tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);for(const [k,v] of ready)tx.objectStore('clips').put(v,k)});db.close()
   await readVoices46();state.localHuman46??={};state.localHuman46[lang]=true;save();localVoiceMenu46();notice(ready.size+' '+L('recorded clips imported','रेकर्ड क्लिप आयात भयो'))
  }catch(e){notice(L('Could not save imported recordings on this device','यस उपकरणमा रेकर्ड बचत भएन'))}
 };f.click()
}
document.addEventListener('DOMContentLoaded',readVoices46)

// Android's unchanged native wrapper exposes a JSON picker, not an HTML file
// chooser. Decode only a strict recognized voice-pack schema after confirmation.
let pendingVoicePack46=null
const voicePackLimit46=1000000
function parseVoicePack46(raw){
 if(typeof raw!=='string'||raw.length>voicePackLimit46)return null
 let p;try{p=JSON.parse(raw)}catch{return null}
 if(!p||p.application!=='Yatra Recorded Voice'||p.schema!==1||!voiceLangs46.includes(p.language)||!p.clips||Array.isArray(p.clips)||typeof p.clips!=='object')return null
 const items=Object.entries(p.clips)
 if(items.length<1||items.length>132)return null
 const clips=new Map()
 for(const [name,data] of items){
  const key=localVoiceKey46(p.language,name)
  if(!key||typeof data!=='string'||data.length<684||data.length>voicePackLimit46||data.length%4!==0||!/^[A-Za-z0-9+/]+={0,2}$/.test(data))return null
  let binary
  try{binary=atob(data)}catch{return null}
  if(binary.length<=512||binary.length>750000)return null
  const a=Uint8Array.from(binary,c=>c.charCodeAt(0))
  // MPEG frame sync or ID3 header; media decoder additionally checks duration.
  if(!(a[0]===0x49&&a[1]===0x44&&a[2]===0x33)&&!(a[0]===0xff&&(a[1]&0xe0)===0xe0))return null
  clips.set(key,new Blob([a],{type:'audio/mpeg'}))
 }
 return {language:p.language,clips}
}
function receiveVoicePack46(raw){
 if(typeof raw!=='string'||!raw.includes('Yatra Recorded Voice'))return false
 let marker;try{if(raw.length<=1048576)marker=JSON.parse(raw)?.application}catch{}
 if(marker!=='Yatra Recorded Voice')return false
 pendingVoicePack46=parseVoicePack46(raw)
 if(!pendingVoicePack46){grid(L('Invalid recorded voice pack','अमान्य रेकर्ड आवाज प्याक'),L('The file must be a valid Yatra Recorded Voice JSON pack under 1 MB.','१ एमबी भन्दा सानो मान्य JSON प्याक चाहिन्छ।'),[[L('Back','पछाडि'),'voiceMenu20()']]);return true}
 grid(L('Import voice pack?','आवाज प्याक आयात गर्ने?'),pendingVoicePack46.language.toUpperCase()+' · '+pendingVoicePack46.clips.size+' '+L('clips. Confirm all speakers gave permission. Mixed mode uses built-in speech; recorded-only mode leaves missing cues silent; files stay on this device.','क्लिप। वक्ताबाट अनुमति लिनुहोस्।'),[
 [L('I have permission · import','मलाई अनुमति छ · आयात'),'confirmVoicePack46()'],
 [L('Cancel','रद्द'),'pendingVoicePack46=null;localVoiceMenu46()']])
 return true
}
async function confirmVoicePack46(){
 const pack=pendingVoicePack46;if(!pack)return
 pendingVoicePack46=null;quiet20()
 const ready=new Map()
 for(const [key,blob] of pack.clips)if(await decodeVoice46(blob))ready.set(key,blob)
 if(!ready.size){notice(L('No playable MP3 clips found','बज्ने MP3 भेटिएन'));localVoiceMenu46();return}
 try{
  const db=await voiceDB46()
  await new Promise((resolve,reject)=>{const tx=db.transaction('clips','readwrite');tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);for(const [k,v] of ready)tx.objectStore('clips').put(v,k)})
  db.close()
  await readVoices46();state.localHuman46??={};state.localHuman46[pack.language]=true;state.voiceLang36=pack.language;save();localVoiceMenu46()
  notice(ready.size+' / '+pack.clips.size+' '+L('recorded clips imported','रेकर्ड क्लिप आयात भयो'))
 }catch(e){notice(L('Could not save imported recordings on this device','यस उपकरणमा रेकर्ड बचत भएन'));localVoiceMenu46()}
}

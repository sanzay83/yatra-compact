// All phrases are pre-rendered speech, available without a device TTS engine or an internet connection.
const voiceLang36=()=>['ne','hi','en','te'].includes(state.voiceLang36)?state.voiceLang36:'ne'
const voiceLangLabel36=()=>({ne:L('Nepali','नेपाली'),hi:L('Hindi','हिन्दी'),en:L('English','अङ्ग्रेजी'),te:'Telugu · తెలుగు'})[voiceLang36()]
function voicePath36(name){
 const lang=voiceLang36();
 if(lang!=='ne')return 'voices36/'+lang+'/'+name+'.mp3';
 return 'nepali/'+(name.startsWith('chat')?'':(state.voice20===1?'1/':'0/'))+name+'.mp3';
}
function chooseVoice36(lang){
 if(!['ne','hi','en','te'].includes(lang))return;
 quiet20();state.voiceLang36=lang;save();voiceMenu20();demo20('hello');
}
const voices20=()=>[L('Sajilo','सजिलो'),L('Kala','कला')]
let call20=null,preview20=false,priority20=0,repeat20={}
const canTalk20=()=>mode==='drive'&&state.audio&&state.voice&&!walking&&!lesson&&!document.hidden
const talking20=()=>!!voiceClip&&!voiceClip.paused&&!voiceClip.ended
function quiet20(){
 const old=voiceClip;voiceClip=null;priority20=0;preview20=false
 if(old){old.onended=old.onerror=null;old.pause();old.removeAttribute('src');old.load()}
 const label=$('sample20');if(label)label.textContent=L('▶  Listen','▶  सुन्नुहोस्')
 if(channel13)levels14()
}
// San requested the previous audio be restored. Verified human packs still take precedence.
function humanPack38(){return typeof HUMAN38!=='undefined'?HUMAN38[voiceLang36()]:null}
function humanVoicePath38(name){return humanPack38()?.clips?.[name+'.mp3']?'humanvoices38/'+voiceLang36()+'/'+name+'.mp3':null}
const neuralVoices40={hi:['hf_alpha','hm_omega','legacy'],en:['bf_emma','bm_george','legacy']}
const neuralNames40={hf_alpha:'Alpha',hm_omega:'Omega',bf_emma:'Emma',bm_george:'George',legacy:'Legacy'}
const neuralCues40=new Set(["airport22","arrive0","arrive1","arrive2","bay","board0","board1","board2","cargo","chat0","chat1","chat10","chat11","chat2","chat3","chat4","chat5","chat6","chat7","chat8","chat9","detour","done","door26","fare26","finish0","finish1","finish2","fuel","hello","leave0","leave1","leave2","left","line28_0","line28_1","line28_10","line28_11","line28_116","line28_117","line28_119","line28_12","line28_120","line28_121","line28_13","line28_134","line28_135","line28_136","line28_137","line28_14","line28_142","line28_143","line28_144","line28_145","line28_146","line28_147","line28_15","line28_155","line28_16","line28_167","line28_17","line28_18","line28_19","line28_2","line28_20","line28_21","line28_22","line28_23","line28_24","line28_25","line28_26","line28_27","line28_28","line28_29","line28_3","line28_38","line28_4","line28_5","line28_57","line28_58","line28_59","line28_6","line28_60","line28_7","line28_8","line28_85","line28_86","line28_9","line28_91","line28_94","med22","paid22","rest22","ride22","rider22","right","round","school22","stop0","stop1","stop10","stop11","stop12","stop13","stop14","stop15","stop16","stop17","stop18","stop19","stop2","stop20","stop21","stop22","stop23","stop24","stop25","stop26","stop27","stop28","stop29","stop3","stop4","stop5","stop6","stop7","stop8","stop9","tea26","tip26","uturn","wind22"])
function voiceChoice40(lang=voiceLang36()){
 const v=state.voiceChoice40?.[lang];return neuralVoices40[lang]?.includes(v)?v:neuralVoices40[lang]?.[0]
}
function setNeural40(){
 const lang=voiceLang36(),options=neuralVoices40[lang];if(!options)return
 quiet20();if(!state.voiceChoice40||typeof state.voiceChoice40!=='object'||Array.isArray(state.voiceChoice40))state.voiceChoice40={}
 state.voiceChoice40[lang]=options[(options.indexOf(voiceChoice40(lang))+1)%options.length]
 save();voiceMenu20();demo20('hello')
}
function activeVoicePath39(name){
 const lang=voiceLang36(),voice=voiceChoice40(lang),human=humanVoicePath38(name)
 const local=typeof activeLocalVoice46==='function'?activeLocalVoice46(lang,name):null
 if(local)return local
 if(human)return human
 if(state.recordedOnly48?.[lang]===true)return null
 if(voice&&voice!=='legacy'&&neuralCues40.has(name))return 'neural40/'+voice+'/'+name+'.mp3'
 return voicePath36(name)
}
function talk20(name,rank=2,test=false){
 const source38=activeVoicePath39(name);
 if(!source38){if(test){quiet20();notice(L('No recording for this cue · import authorized clips','यो आवाज उपलब्ध छैन · रेकर्ड आयात गर्नुहोस्'))}return false}
 if(!test&&(!canTalk20()||voiceClip&&priority20>=rank))return false
 quiet20()
 const clip=voiceClip=new Audio(source38)
 preview20=test;priority20=rank
 clip.volume=Math.max(.01,Math.min(1,(state.loud20??85)/100))*(rank===1?.36:1)
 function finish(failed){
  if(voiceClip!==clip)return
  quiet20()
  if(test&&failed&&$('sample20'))$('sample20').textContent=L('Try again','फेरि प्रयास गर्नुहोस्')
 }
 clip.onended=()=>finish(false);clip.onerror=()=>finish(true)
 clip.play().then(()=>{if(voiceClip===clip&&channel13)levels14()}).catch(()=>finish(true))
 if(test&&$('sample20'))$('sample20').textContent=L('Ⅱ  Stop','Ⅱ  रोक्नुहोस्')
 return true
}
function announce(name){
 if(!canTalk20())return
 if(state.staff20!==false&&name==='board'&&(tr.contract?.taxi21||modelID()===21||modelID()===20))return talk20(modelID()===21?'school22':modelID()===20?'med22':tr.contract?.transfer22==='Airport'?'airport22':'rider22',4)
 if(state.staff20!==false&&tr.contract?.taxi21&&name==='finish')return talk20('paid22',4)
 if(freight9()){
  if(name==='arrive'){if(state.gps20!==false)talk20('bay',3)}
  else if(state.staff20!==false)talk20(name==='finish'?'done':'cargo',4)
  return
 }
 if(state.staff20===false)return
 const count=repeat20[name]||0
 if(talk20(name+(count%3),name==='arrive'?3:4))repeat20[name]=count+1
}
function startTalk20(){
 quiet20()
 call20={goal:-1,next:0,last:-15,round:-18,turn:'',turnAt:0,recent:new Map(),slide:-1}
 if(canTalk20()&&tr.free&&tr.clock<1&&state.gps20!==false)talk20('hello')
}
function chatter20(r){
 if(!canTalk20()||freight9()||!r.loaded||r.handling||boarding||r.rev||state.chat20===false||r.clock<(r.chat17??11))return
 const num=(r.order20||0)%12
 if(talk20('chat'+num,1)){r.order20=num+1;r.chat17=r.clock+46+(num*11)%23}
 else r.chat17=r.clock+6
}
// Use the same waypoint and next-junction information as the visual GPS. Require a stable turn.
function directions20(g){
 if(!call20||!canTalk20()||tr.clock<call20.next||tr.rev||!tr.engine||tr.handling||tr.hand||photo)return
 const q=call20, t=tr.clock
 q.next=t+.16
 if(q.goal!==tr.goal){q.goal=tr.goal;q.arrived=false;q.turn='';q.last=-15;q.recent.clear()}
 if(tr.fuel>20)q.fuel=false
 if(state.gps20!==false){
  if(tr.closed>=0&&tr.event15&&tr.closed!==q.slide&&talk20('detour',3)){q.slide=tr.closed;q.last=t;return}
  if(![8,13,23].includes(modelID())&&tr.fuel<10&&!q.fuel&&talk20('fuel',2)){q.fuel=true;q.last=t;return}
 }
 if(tr.v<1||g.near)return
 let direct=dist8(tr.x,-tr.s,g.lot.x,g.lot.z)
 // Never announce the job's final stop while the player is following a temporary pin.
 const passenger=work9()&&tr.loaded&&!freight9()&&tr.waypoint==null
 if(direct<clamp(30+abs(tr.v)*3.24,35,79)&&g.dist<max(53,42+abs(tr.v)*3.4)){
  if(!q.arrived&&(passenger?state.staff20!==false:state.gps20!==false)&&talk20(tr.goal<first27?'stop'+tr.goal:crewCalls28.has(tr.goal-first27)&&!tr.contract?.line28?'line28_'+(tr.goal-first27):passenger?'arrive'+(tr.goal%3):'bay',3)){
   q.arrived=true;q.last=t
  }
  return
 }
 if(state.gps20===false||t-q.last<(tr.x>1160&&short30?2.58:4.55))return
 const [p,next]=g.points
 let distance=p?dist8(tr.x,-tr.s,...p):Infinity
 let cmd={'↰':'left','↱':'right','↻':'round','↶':'uturn'}[g.text[0]]
 if(cmd==='uturn'&&tr.v<2.8)cmd=null
 if(cmd==='left'||cmd==='right'){
  const lead=clamp(tr.v*(wet()>.4?6.4:5.3)+load26(tr)*19,short30?31:42,111)
  if(!next||distance>lead||distance<8)cmd=null
 }
 if(!cmd){q.turn='';return}
 const key=cmd==='uturn'||cmd==='round'?cmd:cmd+p.join(',')
 if(q.turn!==key){q.turn=key;q.turnAt=t;return}
 if(t-q.turnAt<(cmd==='uturn'?1.85:.31)||t-(q.recent.get(key)??-50)<(cmd==='uturn'?32:21))return
 if(talk20(cmd,2)){q.last=t;q.recent.set(key,t);if(q.recent.size>32)q.recent.delete(q.recent.keys().next().value)}
}
function demo20(what){
 if(preview20&&what==='hello')quiet20()
 else talk20(what,5,true)
}
function setSpeech20(k){
 quiet20()
 if(k==='speaker')state.voice20=state.voice20===1?0:1
 else if(k==='voice'){
  const on=!(state.audio&&state.voice)
  state.voice=on
  if(on&&!state.audio){state.audio=true;$('sound').textContent='♪ '+L('ON','चालु')}
 }else state[k]=state[k]===false
 save();voiceMenu20()
 if(k==='speaker')demo20('hello')
}
let voiceFrom20=false
function voiceMenu20(from){
 if(from!==undefined)voiceFrom20=from
 if(mode==='drive'){show('cabTools',false);pause()}
 quiet20()
 const flip=(title,key)=>[title+' · '+((key==='voice'?state.audio&&state.voice:state[key]!==false)?L('On','चालु'):L('Off','बन्द')),"setSpeech20('"+key+"')"]
 const level=state.loud20??85
 const meter='<label id="volume20">'+L('Voice volume','आवाजको स्तर')+' <input id="volumeVoice20" type="range" min="10" max="100" step="5" value="'+level+'" oninput="volume20change(this)" onchange="save()"><b id="level20">'+level+'%</b></label>'
 grid(L('Voice packs','आवाज प्याक'),(typeof recordedVoiceTitle48==='function'?recordedVoiceTitle48():(humanPack38()?L('Human recording pack: ','मानव आवाज: '):L('Offline synthesized voice: ','अफलाइन कृत्रिम आवाज: '))+voiceLangLabel36())+meter,[
  ...['ne','hi','en','te'].map((lang,i)=>[(voiceLang36()===lang?'✓ ':'')+[L('Nepali','नेपाली'),L('Hindi','हिन्दी'),L('English','अङ्ग्रेजी'),'Telugu · తెలుగు'][i],"chooseVoice36('"+lang+"')"]),
  ['<span id="sample20">'+L('▶  Listen','▶  सुन्नुहोस्')+'</span>',"demo20('hello')"],

  ...(voiceLang36()==='ne'&&!humanPack38()?[[L('Voice','आवाज')+' · '+voices20()[state.voice20===1?1:0]+'  ›',"setSpeech20('speaker')"]]:[]),
  ...(neuralVoices40[voiceLang36()]&&!humanPack38()?[[L('Voice','आवाज')+' · '+neuralNames40[voiceChoice40()]+'  ›',"setNeural40()"]]:[]),
  [L('▶  Turn','▶  मोडको नमुना'),"demo20('left')"],
  [L('▶  Board','▶  चढ्ने नमुना'),"demo20('board0')"],
  [L('▶  Stop call','▶  बिसौनीको नमुना'),"demo20('stop2')"],
  [L('▶  Passengers','▶  कुराकानीको नमुना'),"demo20('chat2')"],
  flip(L('Assistant','सहायक'),'voice'),flip(L('GPS directions','बाटो निर्देशन'),'gps20'),
  flip(L('Crew calls','सहयोगीको आवाज'),'staff20'),flip(L('Passenger chat','यात्रुको कुराकानी'),'chat20'),
  ...(typeof localVoiceMenu46==='function'?[[L('My recorded clips','मेरो रेकर्ड क्लिप')+' · '+countLocalVoice46(voiceLang36())+'/132','localVoiceMenu46()'],[L('Engine & street sound','इन्जिन र सडक ध्वनि'),'audioSettings46()']]:[]),
  [L('Voice credits','आवाजको श्रेय'),'credits20()'],
  [voiceFrom20?L('Resume','जारी राख्नुहोस्'):L('Back','पछाडि'),'quiet20();if(voiceFrom20)resume();else options()']
 ])
 $('panel').classList.add('speech20')
}
function volume20change(x){
 state.loud20=+x.value;$('level20').textContent=x.value+'%'
 if(voiceClip)voiceClip.volume=state.loud20/100
}
function credits20(){
 quiet20()
 grid(L('Voice credits','आवाजको श्रेय'),humanPack38()?L('Human recording credit is included in the installed pack.','मानव आवाजको श्रेय प्याकमा छ।'):L('Synthesized voices: Kokoro-82M (Alpha/Omega Hindi, Emma/George English); legacy Hindi eSpeak NG and English CMU Flite; Nepali Sajilo/Kala (Ampixa); Telugu Venkatesh (Piper, trained by PravalX on AI4Bharat IndicVoices-R, CC BY 4.0). No bundled human dialogue recordings are installed. Optional on-device imported recordings are user-declared and may override individual cues.','पुनःस्थापित कृत्रिम आवाज: नेपाली सजिलो/कला, हिन्दी, अङ्ग्रेजी र तेलुगु। मानव आवाज उपलब्ध छैन।'),[[L('Back','पछाडि'),'voiceMenu20()']])
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)quiet20()})
window.addEventListener('pagehide',quiet20)

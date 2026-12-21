// All phrases are pre-rendered speech, available without a device TTS engine or an internet connection.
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
function talk20(name,rank=2,test=false){
 if(!test&&(!canTalk20()||voiceClip&&priority20>=rank))return false
 const folder=name.startsWith('chat')?'':(state.voice20===1?'1/':'0/')
 quiet20()
 const clip=voiceClip=new Audio('nepali/'+folder+name+'.mp3')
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
 grid(L('Nepali voice','नेपाली आवाज'),L('Offline · Choose a voice and listen before driving.','अफलाइन · यात्रा सुरु गर्नुअघि आवाज छानेर सुन्नुहोस्।')+meter,[
  ['<span id="sample20">'+L('▶  Listen','▶  सुन्नुहोस्')+'</span>',"demo20('hello')"],
  [L('Voice','आवाज')+' · '+voices20()[state.voice20===1?1:0]+'  ›',"setSpeech20('speaker')"],
  [L('▶  Stop call','▶  बिसौनीको नमुना'),"demo20('stop2')"],
  [L('▶  Passengers','▶  कुराकानीको नमुना'),"demo20('chat2')"],
  flip(L('Assistant','सहायक'),'voice'),flip(L('GPS directions','बाटो निर्देशन'),'gps20'),
  flip(L('Crew calls','सहयोगीको आवाज'),'staff20'),flip(L('Passenger chat','यात्रुको कुराकानी'),'chat20'),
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
 grid(L('Voice credits','आवाजको श्रेय'),'Yatra · Original Nepali dialogue<br>Ampixa · Kala v0.2 · kala, slr143_F, barsha<br>huggingface.co/ampixa/real-nepali-v0.2-kala<br>OpenSLR 143 & 43 · Synthesized, edited and mixed for Yatra<br>CC BY-SA 4.0 · creativecommons.org/licenses/by-sa/4.0/',[[L('Back','पछाडि'),'voiceMenu20()']])
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)quiet20()})
window.addEventListener('pagehide',quiet20)

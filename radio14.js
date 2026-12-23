// Playback stays local to the device. Station URLs are independently allowlisted by the host.
const fm14=[
 {name:'Radio Kantipur 96.1',src:'https://radio-broadcast.ekantipur.com/stream'},
 {name:'Hits FM 91.2',src:'https://usa15.fastcast4u.com/proxy/hitsfm912?mp=/1'},
 {name:'Radio Himalaya',src:'https://live.itech.host/himalayaradio'},
 {name:'Image FM',src:'https://radio-stream-relay-np.hamropatro.com/radio/8020/radio.mp3'},
 {name:'Radio Kathmandu 92.1',src:'https://streaming.webhostnepal.com/8064/stream'},
 {name:'Kalika FM 95.2',src:'https://streaming.softnep.net:10828/stream'},
 {name:'Radio Audio',src:'https://radio-stream-relay-np.hamropatro.com/radio/8040/radio.mp3'},
 {name:'Radio Buddha Aawaz',src:'https://live.itech.host:9358/stream'},
 {name:'Radio Bandipur',src:'https://www.hamropatro.com/api/radio/stream/60'},
 {name:'Times FM 90.6',src:'https://www.hamropatro.com/api/radio/stream/82'},
 {name:'ACORAB',src:'https://www.hamropatro.com/api/radio/stream/156'},
 {name:'Gurkha Radio',src:'https://listen-ssvcbfbs.sharp-stream.com/ssvcbfbs3.aac'}
]
const firstSong21=4+fm14.length
let songs14=[],token14=0,held14=false,status14='',volume14=-1,tab14='fm'
try{songs14=JSON.parse(localStorage.yatraTracks14||'[]').filter(t=>typeof t.name==='string'&&/^song:[a-f0-9-]+$/.test(t.src))}catch{}
const stations13=['','Himal • Folk','Ring Road • Beats','Phewa • Chill',...fm14.map(t=>t.name),...songs14.map(t=>t.name)]
let deck13=new Audio(),channel13=0
// Browser streams use HTMLAudioElement. Native Android keeps its original scan and playback clock.
const webFM14=()=>!window.YatraRadio;
const browserFMStatus14=new Map();
const fmWait14=()=>webFM14()?20000:3000;
function levels14(){
 const v=(state.volume13??45)/100*(cam===1?1:walking?.28:.75)*(talking20()?(priority20===1?.72:.31):1)
 if(v===volume14)return
 volume14=v;deck13.volume=v
 if(window.YatraRadio)YatraRadio.volume(v)
}
function event14(id,what){
 if(!id){status14='No compatible app found';syncRadio13();return}
 if(id!==token14||!channel13)return
 if(channel13>=4&&channel13<firstSong21){
  if(webFM14()){
   if(what==='playing'){started24=0;fast24.add(channel13);browserFMStatus14.set(channel13,'live');status14='LIVE FM';syncRadio13();if(tab14==='fm'&&!$('tuner13').hidden)tabs14('fm');return}
   if(what==='buffering'){if(!started24){started24=performance.now();setTimeout(()=>{if(token14===id&&started24)event14(id,'error')},fmWait14())}status14='Buffering…';syncRadio13();return}
   if(what==='error'||what==='ended'){
    const last=channel13;fast24.delete(last);browserFMStatus14.set(last,'retry');
    radio13(0);status14='Station unavailable · tap to retry';syncRadio13();if(tab14==='fm'&&!$('tuner13').hidden)tabs14('fm');reconnect19(last);return
   }
  }
  if(what==='playing'){
   if(started24&&performance.now()-started24>3000)what='error'
   else started24=0
  }
  if(what==='ended'||what==='error'){
   const last=channel13;fast24.delete(last)
   if(state.star19===last)state.star19=0
   radio13(0);status14='FM unavailable · station removed';syncRadio13();reconnect19(last);return
  }
 }
 if(what==='buffering'){if(!started24&&channel13>=4&&channel13<firstSong21){started24=performance.now();setTimeout(()=>{if(token14===id&&started24)event14(id,'error')},3000)}status14='Buffering…';syncRadio13();return}
 if(what==='ended'&&channel13>=firstSong21){tab14='local';step14(state.repeat14?0:1);return}
 if(what==='error'||what==='ended'){
 radio13(0);status14='Track unavailable · select again'
 }else status14=channel13>=firstSong21?'MY MUSIC':'LIVE FM'
 syncRadio13()
}
function hold14(){
 held14=true;deck13.pause()
 if(channel13>=4&&window.YatraRadio){
 if(channel13<firstSong21){token14++;YatraRadio.stop()}
 else YatraRadio.hold(true)
 }
}
function syncRadio13(){
 if(mode!=='drive'||document.hidden){
 if(!held14)hold14()
 show('tuner13',false)
 }
 $('radio13').classList.toggle('active',!!channel13)
 $('station13').textContent=stations13[channel13]||L('Radio off','रेडियो बन्द')
 $('radio13').textContent='♫ '+L('Radio','रेडियो')
 $('power13').textContent=channel13?L('Off','बन्द'):L('Play','बजाउनुहोस्')
 $('vol13').value=state.volume13??45
 $('status14').textContent=status14;fmControls19()
 levels14()
}
let retry17=false
function radio13(n,retry=false){
 retry17=retry;if(n&&!retry)fmTried19.clear()
 if(mode!=='drive'&&n)return
 if(n>=4&&n<firstSong21&&!webFM14()&&!fast24.has(n)){tabs14('fm');return}
 if(!stations13[n]&&n)n=1
 let id=++token14
 started24=0
 if(n>=4&&n<firstSong21){
  started24=performance.now()
  setTimeout(()=>{if(id===token14&&started24)event14(id,'error')},fmWait14())
 }
 deck13.onerror=null;deck13.onended=null;deck13.onwaiting=null;deck13.onplaying=null;deck13.pause()
 if(window.YatraRadio)YatraRadio.stop()
 if(deck13.hasAttribute('src')){deck13.removeAttribute('src');deck13.load()}
 held14=false;channel13=n;status14=''
 if(n){
 state.station13=n;tab14=n<4?'offline':n<firstSong21?'fm':'local'
 if(n>=4)status14=retry?'Reconnecting…':'Connecting…'
 else status14='OFFLINE'
 let source=n<4?'radio'+n+'.mp3':n<firstSong21?fm14[n-4].src:songs14[n-firstSong21].src
 if(n>=4&&window.YatraRadio)YatraRadio.play(source,id)
 else{
 deck13.loop=n<4
 deck13.onerror=()=>event14(id,'error')
 deck13.onended=()=>event14(id,'ended')
 if(webFM14()&&n>=4&&n<firstSong21){deck13.onwaiting=()=>event14(id,'buffering');deck13.onplaying=()=>event14(id,'playing')}
 const playable=n>=firstSong21&&typeof radioTrack48==='function'?radioTrack48(source):source
 if(!playable){event14(id,'error');return}
 deck13.src=playable
 deck13.play().then(()=>{if(n>=4)event14(id,'playing')}).catch(e=>{if(e.name!=='AbortError')event14(id,'error')})
 }
 }
 syncRadio13();tabs14(tab14);save()
}
function step14(delta){
 if(tab14==='fm'){
  const keys=webFM14()?fm14.map((_,i)=>i+4):[...fast24].sort((a,b)=>a-b),idx=keys.indexOf(channel13||state.station13)
  if(!keys.length)return tabs14('fm')
  return radio13(keys[idx<0?0:(idx+delta+keys.length)%keys.length])
 }
 const base=tab14==='local'?firstSong21:tab14==='fm'?4:1
 const len=base===firstSong21?songs14.length:base===4?fm14.length:3
 if(!len){status14='Select songs first';syncRadio13();return}
 let old=channel13||state.station13||base
 if(old<base||old>=base+len)old=base
 if(base===firstSong21&&delta&&state.shuffle14&&len>1)delta=1+Math.floor(Math.random()*(len-1))
 radio13(base+(old-base+len+delta)%len)
}
function open13(){
 show('cabTools',false);show('tuner13',$('tuner13').hidden)
 syncRadio13();tabs14(tab14)
}
function resumeRadio13(){
 if(mode!=='drive'||document.hidden||!held14)return
 held14=false
 if(!channel13)return
 if(channel13>=4&&channel13<firstSong21)radio13(channel13)
 else if(channel13>=firstSong21&&window.YatraRadio)YatraRadio.hold(false)
 else deck13.play().catch(()=>event14(token14,'error'))
}
function pick14(folder){
 if(!window.YatraRadio){if(typeof pickBrowserMusic48==='function')pickBrowserMusic48(folder);return}
 pause();YatraRadio.pick(folder)
}
function import14(items){
 for(const t of items)if(!songs14.some(o=>o.src===t.src)&&songs14.length<500)songs14.push(t)
 localStorage.yatraTracks14=JSON.stringify(songs14)
 stations13.splice(firstSong21,Infinity,...songs14.map(t=>t.name))
 if(mode==='pause')resume()
 tab14='local';status14=items.length?'Playlist · '+songs14.length+' songs':'No audio found'
 if(mode==='drive'){show('tuner13',true);syncRadio13();tabs14(tab14)}
}
function clear14(){
 if(channel13>=firstSong21)radio13(0)
 if(window.YatraRadio)YatraRadio.clear()
 else if(typeof clearBrowserMusic48==='function')clearBrowserMusic48()
 songs14=[];stations13.length=firstSong21;delete localStorage.yatraTracks14
 if(state.station13>=firstSong21)state.station13=1
 status14='Playlist cleared';save();syncRadio13();tabs14('local')
}
function youtube14(){
 const query=$('query14').value.trim()
 $('query14').blur();radio13(0);pause()
 if(window.YatraRadio)YatraRadio.youtube(query)
 else window.open('https://www.youtube.com/results?search_query='+encodeURIComponent(query),'_blank','noopener')
}
function tabs14(tab){
 tab14=tab;$('tuner13').classList.toggle('live21',tab==='fm');fmControls19()
 for(const b of $('tabs14').children)b.classList.toggle('sel14',b.dataset.page===tab)
 const local=tab==='local',yt=tab==='yt'
 show('files14',local);show('yt14',yt);show('tracks14',!yt)
 const list=$('tracks14');list.replaceChildren()
 let start=local?firstSong21:tab==='fm'?4:1,end=local?stations13.length:start===4?firstSong21:start+3
 for(let i=start;i<end;i++){
 if(tab==='fm'&&!webFM14()&&!fast24.has(i))continue
 const b=document.createElement('button')
 b.textContent=(channel13===i?'▶  ':'')+stations13[i]+(tab==='fm'&&webFM14()&&browserFMStatus14.get(i)==='retry'?' · retry':'')
 b.className=channel13===i?'sel14':''
 b.onclick=()=>radio13(i);list.append(b)
 }
 if(tab==='fm')fmList24(list)
 if(typeof radioCredits48==='function')radioCredits48(tab,list)
 $('shuffle14').classList.toggle('sel14',!!state.shuffle14)
 $('repeat14').classList.toggle('sel14',!!state.repeat14)
 $('clear14').hidden=!songs14.length
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)hold14();else resumeRadio13()})

// Only display live services which have actually advanced the Android
// playback clock on the current connection. Keep stable preset IDs.
const fast24=new Set(),probe24=new Set()
let next24=4,round24=0,started24=0
function fmResult24(round,i,ok){
 if(round!==round24||!probe24.delete(i))return
 if(ok)fast24.add(i)
 if(tab14==='fm'&&!$('tuner13').hidden)tabs14('fm')
}
function scan24(){
 if(!window.YatraRadio?.probe||document.hidden||mode!=='drive'||$('tuner13').hidden)return
 while(probe24.size<2&&next24<firstSong21){
  const i=next24++
  probe24.add(i);YatraRadio.probe(fm14[i-4].src,round24,i)
 }
}
function rescan24(){
 if(probe24.size)return
 round24++;next24=4;fast24.clear();tabs14('fm')
}
function fmList24(el){
 if(webFM14()){
  const note=document.createElement('small');note.textContent='Internet Live FM · tap a station to tune. Requires an internet connection.';el.append(note);
  const f=document.createElement('button');f.textContent='Play offline music';f.onclick=()=>radio13(1);el.append(f);return
 }
 scan24()
 const busy=probe24.size>0||next24<firstSong21
 const b=document.createElement('button')
 b.textContent=busy?'Checking FM · '+(next24-4-probe24.size)+' / '+fm14.length:fast24.size?'Scan again · 3 s limit':'No fast stations · scan again'
 b.disabled=busy;b.onclick=rescan24;el.append(b)
 if(!fast24.size){
  const f=document.createElement('button');f.textContent='Play offline music';f.onclick=()=>radio13(1);el.append(f)
 }
}

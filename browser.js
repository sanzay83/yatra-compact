(()=>{
 const entry=document.createElement('button')
 entry.id='webHelp';entry.textContent='Web · ?'
 $('menu').firstElementChild.append(entry)
 const help=document.createElement('dialog')
 help.id='webGuide'
 help.innerHTML='<form method="dialog"><button aria-label="Close">×</button></form><small>YATRA  /  यात्रा</small><h2>Driving on the web</h2><p>Turn your phone sideways and use the pedals or play with a keyboard. Choose Explore for a free drive.</p><div class="guideKeys"><b>W A S D / arrows</b> Drive <b>C / R</b> Camera / reverse <b>H / L</b> Horn / lights <b>M / X</b> Map / exit vehicle <b>Enter / Space</b> Board / pause</div><p>Progress stays in this browser. Use Import driver for an exported Android save. Export a backup in Settings → Save transfer. Android and browser progress stay separate unless you import a backup. Live FM is available while driving: tap Radio, then Live FM, and select a station. Internet required.</p><button id="expandWeb">Fullscreen</button> <button id="motionWeb">Enable tilt</button> <button id="installWeb">Install Yatra</button><p id="offlineWeb">Preparing offline game…</p><p id="feedbackWeb"></p><a href="MAP-LICENSE.txt" target="_blank" rel="noopener">© OpenStreetMap contributors &amp; credits</a><p><a href="download.html" target="_blank" rel="noopener">Download Android APK</a></p>'
 document.body.append(help)
 entry.onclick=()=>help.showModal()
 let installPrompt=null;
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e});
 $('installWeb').onclick=async()=>{if(installPrompt){try{await installPrompt.prompt();await installPrompt.userChoice}finally{installPrompt=null}}else $('offlineWeb').textContent='Use your browser menu: Install app / Add to Home screen.'};
 if('serviceWorker' in navigator)navigator.serviceWorker.ready.then(()=>{$('offlineWeb').textContent='Offline game ready. Previously accessed media also works offline.'});else $('offlineWeb').textContent='Offline installation unavailable in this browser.';

 // Keep fullscreen available in the garage, in the cab and on the portrait
 // orientation screen. Reflect native exits (Esc / Android Back) as well.
 const active=()=>!!(document.fullscreenElement||document.webkitFullscreenElement)
 const buttons=[]
 let changing=false,orientationLocked=false,noticeTimer=0
 const tip=document.createElement('output')
 tip.id='webFullNotice';tip.hidden=true;tip.setAttribute('role','status')
 document.body.append(tip)
 function message(text){
  tip.textContent=text;tip.hidden=false
  $('feedbackWeb').textContent=text
  clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>{tip.hidden=true},6500)
 }
 function updateFull(){
  const on=active(),label=on?'Exit fullscreen':'Fullscreen'
  for(const b of buttons){
   b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',label)
   b.title=label+' (F)';b.dataset.full=on?'1':'0'
   b.querySelector('.webFullIcon').textContent=on?'×':'⛶'
   b.querySelector('.webFullText').textContent=label
  }
  $('expandWeb').textContent=label
  if(!on&&orientationLocked){
   try{screen.orientation?.unlock?.()}catch{}
   orientationLocked=false
  }
 }
 async function toggleFull(){
  if(changing)return
  changing=true
  try{
   if(active()){
    const exit=document.exitFullscreen||document.webkitExitFullscreen
    if(!exit)throw Error('unsupported')
    await exit.call(document)
   }else{
    const start=document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen
    if(!start)throw Error('unsupported')
    await start.call(document.documentElement)
    if(active()&&screen.orientation?.lock&&matchMedia('(orientation:portrait)').matches){
     try{await screen.orientation.lock('landscape');orientationLocked=true}catch{}
    }
   }
   if(help.open)help.close()
   tip.hidden=true
  }catch{
   message('Fullscreen is unavailable in this browser or embedded view. Open Yatra directly in Chrome or use your browser’s fullscreen or home-screen option.')
  }finally{changing=false;updateFull()}
 }
 function addFull(id,parent){
  const b=document.createElement('button');b.type='button';b.id=id;b.className='webFull'
  b.innerHTML='<span class="webFullIcon" aria-hidden="true">⛶</span><span class="webFullText">Fullscreen</span>'
  b.addEventListener('click',toggleFull)
  parent.append(b);buttons.push(b)
 }
 addFull('webFullMenu',$('opts'))
 addFull('webFullDrive',$('tools'))
 addFull('webPortraitFull',document.body)
 $('expandWeb').onclick=toggleFull
 document.addEventListener('fullscreenchange',updateFull)
 document.addEventListener('webkitfullscreenchange',updateFull)
 updateFull()
 $('motionWeb').onclick=async()=>{
  try{if(!window.DeviceOrientationEvent||DeviceOrientationEvent.requestPermission&&await DeviceOrientationEvent.requestPermission()!=='granted')throw Error()
  state.gyro=1;save();$('feedbackWeb').textContent='Tilt enabled. Set centre under Steering & tilt.'}
  catch{$('feedbackWeb').textContent='Motion unavailable. Use on-screen controls.'}
 }
 addEventListener('keydown',e=>{
  if(!e.repeat&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&(e.key==='f'||e.key==='F')&&!e.target.matches?.('input,textarea,select,[contenteditable]')){
   e.preventDefault();e.stopImmediatePropagation();toggleFull();return
  }
  if(help.open){e.stopImmediatePropagation();return}
  if(mode==='menu'&&e.key==='?'&&$('dialog').hidden)entry.click()
 },true)
 addEventListener('blur',()=>{keys={};turn=0;cruise=false;for(const key of ['gas','brake'])release9(key)})
 if(!window.YatraRadio){
  for(const b of $('tabs14').children)if(b.dataset.page==='fm')b.hidden=false
  tab14='fm'
 }
})()

(()=>{
 const entry=document.createElement('button')
 entry.id='webHelp';entry.textContent='Web · ?'
 $('menu').firstElementChild.append(entry)
 const help=document.createElement('dialog')
 help.id='webGuide'
 help.innerHTML='<form method="dialog"><button aria-label="Close">×</button></form><small>YATRA  /  यात्रा</small><h2>Driving on the web</h2><p>Turn your phone sideways and use the pedals or play with a keyboard. Choose Explore for a free drive.</p><div class="guideKeys"><b>W A S D / arrows</b> Drive <b>C / R</b> Camera / reverse <b>H / L</b> Horn / lights <b>M / X</b> Map / exit vehicle <b>Enter / Space</b> Board / pause</div><p>Progress stays in this browser. Use Import driver for an exported Android save. Export a backup in My Yatra → Save transfer.</p><button id="expandWeb">Fullscreen</button> <button id="motionWeb">Enable tilt</button><p id="feedbackWeb"></p><a href="MAP-LICENSE.txt" target="_blank" rel="noopener">© OpenStreetMap contributors &amp; credits</a>'
 document.body.append(help)
 entry.onclick=()=>help.showModal()
 $('expandWeb').onclick=async()=>{
  try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();help.close()}
  catch{$('feedbackWeb').textContent='Fullscreen is unavailable here. Try the browser menu.'}
 }
 $('motionWeb').onclick=async()=>{
  try{if(!window.DeviceOrientationEvent||DeviceOrientationEvent.requestPermission&&await DeviceOrientationEvent.requestPermission()!=='granted')throw Error()
  state.gyro=1;save();$('feedbackWeb').textContent='Tilt enabled. Set centre under Steering & tilt.'}
  catch{$('feedbackWeb').textContent='Motion unavailable. Use on-screen controls.'}
 }
 addEventListener('keydown',e=>{if(help.open){e.stopImmediatePropagation();return}if(mode==='menu'&&e.key==='?'&&$('dialog').hidden)entry.click()},true)
 addEventListener('blur',()=>{keys={};turn=0;cruise=false;for(const key of ['gas','brake'])release9(key)})
 if(!window.YatraRadio){
  for(const b of $('tabs14').children)if(['fm','local'].includes(b.dataset.page))b.hidden=true
  tab14='offline'
 }
})()

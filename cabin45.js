// Cockpit shortcut with direct access to the real mirror, cabin and camera
// systems. Night dimmer operates the dash texture, not the external scene.
const cabinDimLevels45=[.38,.68,1]
function cabinDim45(s){return Number.isInteger(s.cabDim45)&&s.cabDim45>=0&&s.cabDim45<=2?s.cabDim45:2}
function cabEnsure45(){
 if($('moreCab45'))return
 const el=document.createElement('button');el.id='moreCab45';el.textContent='CAB';el.setAttribute('aria-label',L('Cabin controls','क्याबिन नियन्त्रण'));el.onclick=cabOpen45;$('dash32').append(el)
}
function cabOpen45(){
 if(mode==='drive'){
  if(walking)return
  pause()
 }
 if(mode!=='pause'||!tr)return
 const mirror=['−6°','−3°','0°','+3°','+6°'],dim=cabinDim45(state)
 const q=cabLive45(tr,modelID())
 grid(L('Cabin controls','क्याबिन नियन्त्रण'),line(L('Speed','गति'),q.speed+' km/h')+line(q.ev?L('Battery','ब्याट्री'):L('Fuel','इन्धन'),q.fuel+'%')+line(q.ev?L('Motor','मोटर'):L('Engine','इन्जिन'),q.rpm+' rpm')+line(L('Brake pressure','ब्रेक चाप'),q.air+'%')+line(L('Temperature','तापक्रम'),q.temp+' °C'),[
  [L('Instrument brightness','मिटर उज्यालो')+' · '+L(['Night','Dim','Bright'][dim],['रात','मध्यम','उज्यालो'][dim]),"cabSwitch45('dim')"],
  [L('Cabin lamp','क्याबिन बत्ती')+' · '+(tr.cab22?'ON':'OFF'),"cabSwitch45('lamp')"],
  [L('Rear camera display','पछाडिको क्यामेरा')+' · '+(state.rearCam45===false?'OFF':'ON'),"cabSwitch45('rear')"],
  [L('Left mirror','बायाँ ऐना')+' · '+mirror[state.left32??2],"cabSwitch45('left')"],
  [L('Right mirror','दायाँ ऐना')+' · '+mirror[state.right32??2],"cabSwitch45('right')"],
  [L('Mirror elevation','ऐनाको उचाइ')+' · '+['Low','Down','Level','Up','High'][state.pitch32??2],"cabSwitch45('pitch')"],
  [L('Fold side mirrors','ऐना मोड्नुहोस्')+' · '+(tr.fold22?'ON':'OFF'),"cabSwitch45('fold')"],
  [L('Cab fan','क्याबिन पंखा')+' · '+(state.fan26===false?'OFF':'ON'),"cabSwitch45('fan')"],
  ...(typeof cabinMenu48==='function'?[[L('Advanced cabin & parking','क्याबिन र पार्किङ'),'cabinMenu48()']]:[]),[L('Resume drive','जारी राख्नुहोस्'),'resume()']
 ])
}
function cabSwitch45(key){
 if(mode!=='pause'||!tr)return
 if(key==='dim')state.cabDim45=(cabinDim45(state)+1)%3
 else if(key==='lamp')tr.cab22=!tr.cab22
 else if(key==='rear')state.rearCam45=state.rearCam45===false
 else if(key==='fold')tr.fold22=!tr.fold22
 else if(key==='fan')state.fan26=state.fan26===false
 else if(['left','right','pitch'].includes(key)){const k=key+'32';state[k]=((state[k]??2)+1)%5}
 else return
 save();cabOpen45()
}
function cabLive45(r,i){
 const n=(v,d=0)=>Number.isFinite(v)?v:d
 return {speed:Math.round(Math.abs(n(r.v))*3.6),fuel:Math.round(n(r.fuel)),rpm:Math.round(typeof rpm10==='function'&&r.engine?rpm10():0),air:Math.round(n(r.air,100)),temp:Math.round(n(r.temp)),ev:[8,13,23].includes(i)}
}
let appliedDim45=-1
function cabinFrame45(){
 cabEnsure45()
 if(!cab.visible||mode==='menu')return
 const dim=cabinDim45(state)
 if(appliedDim45!==dim){appliedDim45=dim;$('dash32').style.setProperty('--dim45',cabinDimLevels45[dim])}
 if(instrument.material.color)instrument.material.color.setScalar(cabinDimLevels45[dim])
 rearGlass.visible=state.rearCam45!==false
 const button=$('moreCab45');button.classList.toggle('lit32',!!tr?.cab22)
}

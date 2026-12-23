// Accessible live cockpit controls. These buttons actuate the same driving systems,
// so the indications always reflect vehicle state, not independent animations.
function dashIndicators42(r,signals,beam,engineBrake,wiper,hazards=false){
 const n=x=>Number.isFinite(x)?x:0
 const ev=[8,13,23].includes(modelID())
 return {left:signals==='L'||hazards,right:signals==='R'||hazards,hazard:!!hazards,park:!!r.hand,
  brake:!!engineBrake,engine:!!r.engine,low:r.fuel<15,hot:n(r.temp)>100,flat:!!r.flat,
  abs:!!r.abs33,beam:beam===3,wiper:wiper!==0,ev,odo:Math.max(0,n(r.distance34))/1000}
}
function hazards42(){
 if(mode!=='drive'||walking||!tr)return
 tr.hazard42=!tr.hazard42
 if(tr.hazard42)signal=''
 tone(680,.045,.08);save();dashFrame42(performance.now(),true)
}
function dashRetarder42(){
 if(mode!=='drive'||walking)return
 retarder=!retarder
 notice(retarder?L('Engine brake enabled','इन्जिन ब्रेक चालु'):L('Engine brake disabled','इन्जिन ब्रेक बन्द'))
 dashFrame42(performance.now(),true)
}
function dashPark42(){if(mode!=='drive')return;handbrake();dashFrame42(performance.now(),true)}
let dashLiveKey42='',dashLiveTime42=-1000
function dashFrame42(t,force=false){
 if(typeof cabinFrame45==='function')cabinFrame45()
 const visible=mode==='drive'&&cam===1&&!walking&&!photo&&cab.visible&&state.switch32!==0&&$('cabTools').hidden&&$('tuner13').hidden
 if(!visible||!tr)return
 if(!force&&t-dashLiveTime42<100)return
 dashLiveTime42=t
 const x=dashIndicators42(tr,signal,beams,retarder,wipe,tr.hazard42)
 const q=typeof cabLive45==='function'?cabLive45(tr,modelID()):null
 const key=[q?.fuel,q?.air,x.hazard,x.park,x.brake,x.left,x.right,x.hot,x.low,x.flat,x.abs,x.beam,x.odo.toFixed(1),tr.climate48?.fog>.15,tr.door,tr.right11,tr.rear11,tr.baggage32,tr.failed,tr.fade17,tr.air<36].join('|')
 if(key===dashLiveKey42&&!force)return
 dashLiveKey42=key
 for(const [id,on] of [['hazard42',x.hazard],['park42',x.park],['retard42',x.brake]]){
  const el=$(id);el.classList.toggle('lit32',on);el.setAttribute('aria-pressed',String(on))
 }
 const labels=[x.left?'◀':'',x.right?'▶':'',x.beam?'HIGH':'',x.park?'PARK':'',x.abs?'ABS':'',x.hot?'TEMP!':'',x.low?'LOW '+(x.ev?'CHARGE':'FUEL'):'',x.flat?'TYRE!':'',tr.failed?'SERVICE!':'',tr.door||tr.right11||tr.rear11||tr.baggage32?'DOOR!':'',heavy17()&&tr.air<36?'AIR!':'',tr.fade17?'BRAKES!':'',tr.climate48?.fog>.15?'DEFOG':''].filter(Boolean)
 $('indicator42').textContent=(labels.length?labels.join(' · ')+'  |  ':'')+x.odo.toFixed(1)+' km'+(q?'  |  '+(q.ev?'EV':'F')+' '+q.fuel+'%'+(heavy17()?' · AIR '+q.air+'%':''):'')
}
function chooseClock42(){
 if(state.trip||mode!=='menu')return conditions34()
 grid(L('Game clock','खेलको समय'),L('Set the next drive time. The clock advances while driving and pauses with the game.','अर्को यात्राको समय मिलाउनुहोस्। चलाउँदा मात्र समय अघि बढ्छ।'),[
 ...[6,8,12,18,23].map(h=>[formatTime39(h)+' · '+L(phaseSchedule39(h).name,phaseSchedule39(h).np),'selectClock42('+h+')']),
 [L('Back','फर्कनुहोस्'),'conditions34()']])
}
function selectClock42(h){if(state.trip||mode!=='menu'||![6,8,12,18,23].includes(h))return;state.time=3;state.hour39=h;save();conditions34()}

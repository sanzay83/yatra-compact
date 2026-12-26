// Driver controls for a single profile. Preferences remain optional on 2.9 saves.
function centre31(){
 const entries=[
 [L('Valley drives','उपत्यका यात्रा'),'valleyMenu27()'],
 [L('Map length','नक्साको दूरी')+' · '+scaleName31(),'scaleMenu30()'],
 [L('Graphics & traffic','दृश्य र ट्राफिक'),'renderMenu31()'],
 [L('Seat, mirrors & switches','सिट र ऐना'),'cabMenu32()'],
 [L('Steering & tilt','स्टेयरिङ र टिल्ट'),'controlMenu31()'],
 [L('Driving feel','सवारीको चाल'),'handling33()'],
 [L('Fleet office','यातायात कम्पनी'),'office31()'],
 [L('Paint & trim','रङ र सजावट'),'livery31()'],
 [L('Save transfer','सेभ सार्नुहोस्'),'transfer31()'],
 [L('Back','फर्कनुहोस्'),'hub10()']]
 grid(L('Drive settings','यात्रा सेटिङ'),'<span class="intro31">YATRA &nbsp; / &nbsp; 3.3</span>'+L('Kathmandu Valley · 620 stops','काठमाडौं उपत्यका · ६२० बिसौनी'),entries)
 $('panel').classList.add('tools31')
}
function back31(){if(mode==='menu')centre31();else console22()}
function setting31(name,limit,menu){
 state[name]=((state[name]??(name==='range31'||name==='texture31'||name==='dead31'||name==='response31'?1:0))+1)%limit
 if(name==='range31'||name==='texture31'){if(town8&&isWorld())clearCells28();textureQuality31()}
 if(name==='density'&&isWorld()&&town8)resetTraffic9()
 save();menu()
}
function preset31(i){
 if(i===2&&window.safe11)return notice(L('Turn off compatibility mode first','पहिले अनुकूलता बन्द गर्नुहोस्'))
 const [q,f,range,tex,eco]=[[1,0,0,0,1],[2,2,1,1,0],[3,2,2,2,0]][i]
 Object.assign(state,{maxPerf57:false,quality:q,fps:f,eco,adapt:1,flag19:i===2,range31:range,texture31:tex,preset31:i,realism51:i})
 quality();textureQuality31();if(isWorld())clearCells28()
 save();renderMenu31()
}
function textureQuality31(){
 const aniso=min(renderer.capabilities.getMaxAnisotropy(),[1,4,8][state.texture31??1])
 for(const t of [slabs30,aggregate30,brick28,pavement28,faces29?.map,trees18])if(t&&t.anisotropy!==aniso){t.anisotropy=aniso;t.needsUpdate=true}
}
function renderMenu31(){
 grid(L('Graphics & traffic','दृश्य र ट्राफिक'),L('Frame rates are targets. Adaptive mode reduces distance and resolution when needed.','आवश्यकताअनुसार दृश्यको दूरी र गुणस्तर स्वतः घट्छ।'),[
 ['Ultra · 60 FPS','preset31(2)'],['Balanced · 60 FPS','preset31(1)'],['Battery · 30 FPS','preset31(0)'],['Maximum performance · 30 FPS','applyMaxPerf57()'],
 [L('Detailed frame diagnostics','विस्तृत गति सूचक')+' · '+(state.diag58?'ON':'OFF'),"toggleDiag58(true)"],
 ...(typeof realismMenu51==='function'?[['Visual realism','realismMenu51()']]:[]),
 ['Adaptive · '+(state.adapt?'ON':'OFF'),'state.adapt=state.adapt?0:1;quality();save();renderMenu31()'],
 ['Traffic · '+['Empty','Light','Normal','Busy'][state.density],"setting31('density',4,renderMenu31)"],
 ['View distance · '+['Near','Normal','Far'][state.range31??1],"setting31('range31',3,renderMenu31)"],
 ['Surface detail · '+['Low','High','Ultra'][state.texture31??1],"setting31('texture31',3,renderMenu31)"],
 ['Back','back31()']])
}
const deadZones31=[.022,.048,.078,.115],tiltGains31=[1.92,2.58,3.45,4.2]
function controlMenu31(){
 grid(L('Steering & tilt','स्टेयरिङ र टिल्ट'),L('Hold the phone level in landscape, then set centre. Tilt left to turn left.','फोन तेर्सो समातेर केन्द्र मिलाउनुहोस्। बायाँ ढल्काउँदा बायाँ मोडिन्छ।'),[
 [L('Touch wheel response','स्पर्श स्टेयरिङ')+' · '+wheelResponse46(),'cycleWheel46()'],
 [L('Live tilt calibration','टिल्ट मिलाउनुहोस्'),'tiltMenu34()'],
 [L('Set centre & enable tilt','केन्द्र मिलाएर टिल्ट चलाउनुहोस्'),'state.zero22=raw22;state.gyro=1;tiltInput=0;inputMode();save();controlMenu31()'],
 ['Tilt · '+(state.gyro?'ON':'OFF'),'state.gyro=state.gyro?0:1;tiltInput=0;inputMode();save();controlMenu31()'],
 ['Dead zone · '+Math.round(100*deadZones31[state.dead31??1])+'%',"setting31('dead31',4,controlMenu31)"],
 ['Tilt response · '+['Gentle','Normal','Quick','Sport'][state.response31??1],"setting31('response31',4,controlMenu31)"],
 ['Steering · '+['Soft','Normal','Fast','Direct'][state.sense],"setting31('sense',4,controlMenu31)"],
 ['Return · '+['Slow','Normal','Quick'][state.center],"setting31('center',3,controlMenu31)"],
 ['Reset centre','state.zero22=0;tiltInput=0;save();controlMenu31()'],['Back','back31()']])
}
let pending31=null
function transfer31(note=''){
 pending31=null
 grid(L('Save transfer','सेभ सार्नुहोस्'),note||L('One driver profile, including its fleet, active trip and settings. Local music files stay on this device.','हालको प्रोफाइल, सवारी र यात्रा सार्न सकिन्छ। गीतहरू यही फोनमा रहन्छन्।'),[
 ['Export driver '+(profile+1),'export31()'],['Import backup','pick31()'],...(valid10(localStorage[slotKey(profile)+'.before31'])?[[L('Previous driver','अघिल्लो चालक'),'undo31()']]:[]),['Local checkpoints','backups10()'],['Back','centre31()']])
}
function export31(){
 const raw=JSON.stringify({application:'Yatra Compact',schema:1,scale:mapScale31,profile:state})
 if(window.YatraFiles){YatraFiles.write(raw);return}
 const f=new Blob([raw],{type:'application/json'}),u=URL.createObjectURL(f),a=document.createElement('a')
 a.href=u;a.download='Yatra-driver-'+(profile+1)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),5000)
}
function pick31(){
 if(window.YatraFiles)return YatraFiles.read()
 const f=document.createElement('input');f.type='file';f.accept='.json,application/json'
 f.onchange=async()=>{const file=f.files[0];if(!file)return;if(file.size>1048576)return transfer31('Choose a Yatra backup under 1 MB.');try{receive31(await file.text())}catch{transfer31('Could not read that backup.')}}
 f.click()
}
function validate31(raw){
 if(typeof raw!=='string'||raw.length>1048576)return null
 const doc=JSON.parse(raw,(k,v)=>{
  if(['constructor','prototype','__proto__'].includes(k)||/[^a-zA-Z0-9_ .:-]/.test(k)||typeof v==='string'&&/[<>]/.test(v))throw Error('Invalid field')
  if(typeof v==='number'&&!Number.isFinite(v))throw Error('Invalid number')
  return v
 })
 if(doc?.application!=='Yatra Compact'||doc.schema!==1||![1,3,5].includes(doc.scale))return null
 const data=valid10(JSON.stringify(doc.profile))
 if(!data||data.owned.length!==catalogue.length||data.wraps.length!==catalogue.length||
 !data.wraps.every(x=>x&&typeof x==='object'&&!Array.isArray(x))||!Number.isInteger(data.density)||data.density<0||data.density>3||
 !Array.isArray(data.serviceLog)||!Number.isFinite(data.xp)||!Number.isFinite(data.rep)||typeof data.firm!=='string'||!/^[^"'{}\\]{0,64}$/.test(data.firm))return null
 if(!Number.isInteger(data.fps)||data.fps<0||data.fps>4)return null
 if(!data.owned.every(o=>o===null||o&&typeof o==='object'&&['jobs','meters','due'].every(t=>Number.isFinite(o[t]))))return null
 for(const w of data.wraps)for(const [name,cap] of [['trim31',3],['scheme31',4],['rgb17',0xffffff],['stripe17',0xffffff]])if(w[name]!=null&&(!Number.isInteger(w[name])||w[name]<0||w[name]>cap))return null
 if(!data.log.every(o=>o&&Number.isFinite(o.net)&&Number.isInteger(o.model??o.k)&&catalogue[o.model??o.k]))return null
 if(!!data.sandbox48!==(profile===70))return null
 if('blur60' in data&&![0,1,2].includes(data.blur60))return null
 if('bloom60' in data&&typeof data.bloom60!=='boolean')return null
 if(typeof validRoadConditions49==="function"&&!validRoadConditions49(data))return null
 if(typeof validBusiness50==="function"&&!validBusiness50(data))return null
 const r=data.trip
 if(r&&(!Number.isFinite(r.x)||abs(r.x)>100000||abs(r.s)>150000||r.closed>=roads.length||r.network&&r.deck29!=null&&![0,1,2].includes(r.deck29)))return null
 if(r?.network&&(tripScale31(r)!==doc.scale||!Number.isInteger(r.goal)||!lots[r.goal]||!Number.isFinite(r.yaw)||!r.visited||r.shift30!=null||r.contract&&(!r.contract.order.length||r.contract.index<0||r.contract.index>=r.contract.order.length)))return null
 for(const k of ['range31','texture31','response31','dead31','sense','center','music31','plan31'])if(k in data&&(!Number.isInteger(data[k])||data[k]<0||data[k]>(['range31','texture31','center'].includes(k)?2:k==='music31'?4:3)))return null
 for(const [key,cap] of Object.entries({left32:4,right32:4,slide32:4,pitch32:4,reflection32:2,switch32:1}))if(key in data&&(!Number.isInteger(data[key])||data[key]<0||data[key]>cap))return null
 if(data.reports32&&(!Array.isArray(data.reports32)||data.reports32.length>12||data.reports32.some(h=>!h||!catalogue[h.i]||!Number.isFinite(h.d)||typeof h.type!=='string')))return null
 if(r?.contract?.due32&&(!Array.isArray(r.contract.due32)||r.contract.due32.length!==r.contract.order.length||!r.contract.due32.every(x=>Number.isSafeInteger(x))))return null
 return {data,scale:doc.scale}
}
function receive31(raw){
 if(typeof receiveVoicePack46==='function'&&receiveVoicePack46(raw))return;
 if(typeof receiveConvoy48==='function'&&receiveConvoy48(raw))return;
 if(typeof receiveMod48==='function'&&receiveMod48(raw))return;
 try{pending31=validate31(raw)}catch{pending31=null}
 if(!pending31)return transfer31('Invalid or incompatible Yatra file. Your profile is unchanged.')
 grid('Replace driver '+(profile+1)+'?',line('Cash',money(pending31.data.cash))+line('Completed jobs',pending31.data.done)+line('Valley',pending31.scale+':1')+'<br>The current profile will remain in Previous driver.',[['Cancel','transfer31()'],['Import this profile','applySave31()']])
}
function applySave31(){
 if(!pending31||mode!=='menu')return
 const k=slotKey(profile),old=localStorage[k],prevScale=localStorage[scaleKey30()]
 try{
  if(old){localStorage[k+'.before31']=old;localStorage[k+'.scaleBefore31']=mapScale31;localStorage[k+'.prev']=old}
  localStorage[scaleKey30()]=pending31.scale===5?'short':pending31.scale===3?'balanced':'full'
  localStorage[k]=JSON.stringify(pending31.data);pending31=null;location.reload()
 }catch{if(prevScale)localStorage[scaleKey30()]=prevScale;else delete localStorage[scaleKey30()];transfer31('Storage full. Import cancelled.')}
}
function range31(){
 const r=state.range31??(state.quality===3?2:1)
 return saver31||state.eco||state.quality===0?0:min(r,state.adapt?(scale19<.76?0:scale19<.9?1:2):2)
}
// Android power and memory hints affect current rendering only.
let saver31=false,pressureUntil31=0
function device31(level,power=false,trim=false){
 if(trim){
  pressureUntil31=performance.now()+46000
  smallCells30.clear()
 }
 const lower=power||level>=3||performance.now()<pressureUntil31
 if(saver31!==lower){
  saver31=lower
  if(lower)scale19=min(scale19,.74)
  else scale19=1
  resize19()
 }
}
function undo31(){
 const k=slotKey(profile),data=valid10(localStorage[k+'.before31'])
 if(!data)return transfer31('No previous driver available.')
 const scale=data.trip?.network?tripScale31(data.trip):Number(localStorage[k+'.scaleBefore31'])||3
 receive31(JSON.stringify({application:'Yatra Compact',schema:1,profile:data,scale}))
}

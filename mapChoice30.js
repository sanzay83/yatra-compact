// Never reinterpret an active trip on a map with different vertex IDs.
const scaleKey30=()=>slotKey(Number(localStorage.driverSlot||0))+'.scale30'
function tripScale31(r){return [1,3,5].includes(r.scale31)?r.scale31:r.compact30?5:1}
const mapScale31=(()=>{
 if(globalThis.yatraBasic63)return 1
 if(typeof localStorage==='undefined')return 1
 try{
 const saved=JSON.parse(localStorage[slotKey(Number(localStorage.driverSlot||0))]||'null')
 if(saved?.trip?.network&&saved.trip.shift30==null)return tripScale31(saved.trip)
 const pref=localStorage[scaleKey30()]
 return pref==='full'?1:pref==='short'?5:3
 }catch{return 3}
})()
const short30=mapScale31!==1,balanced31=mapScale31===3
const scaleName31=()=>mapScale31===3?L('Balanced · 3:1','मध्यम · ३:१'):mapScale31===5?L('Compact · 5:1','छोटो · ५:१'):L('Full length · 1:1','पूरा · १:१')
function scaleMenu30(){
 if(state.trip&&(!state.trip.network||state.trip.contract))return busy32()
 const note=state.trip?L('Changing length moves your free drive to the nearest stop. Your destination and check-ins are saved.','नक्सा फेर्दा नजिकैको बिसौनीबाट यात्रा सुरु हुन्छ।'):''
 grid(L('Valley map length','उपत्यकाको दूरी'),scaleName31()+'<br>'+L('Distances below are for the Ring Road. Vehicles keep their original dimensions.','तलको दूरी चक्रपथको हो। सवारीको आकार उस्तै रहन्छ।')+'<br>'+note,[
 [(balanced31?'✓  ':'')+L('Balanced · 3:1 · 9.09 km','मध्यम · ३:१ · ९.०९ किमि'),'switchScale30(3)'],
 [(mapScale31===5?'✓  ':'')+L('Compact · 5:1 · 5.51 km','छोटो · ५:१ · ५.५१ किमि'),'switchScale30(5)'],
 [(mapScale31===1?'✓  ':'')+L('Full length · 1:1 · 28.07 km','पूरा · १:१ · २८.०७ किमि'),'switchScale30(1)'],
 [L('Back','फर्कनुहोस्'),'valleyMenu27()']])
}
function switchScale30(compact){
 const choice=compact===true?5:compact===false?1:compact
 if(choice===mapScale31||![1,3,5].includes(choice))return valleyMenu27()
 const r=state.trip
 if(r&&(!r.network||r.contract))return busy32()
 try{
 if(r){
  let d=Infinity,idx=0
  for(const [i,l] of lots.entries()){
   const t=dist8(l.x,l.z,r.x,-r.s)
   if(t<d){d=t;idx=i}
  }
  r.shift30=idx;write10()
 }
 localStorage[scaleKey30()]=choice===3?'balanced':choice===5?'short':'full'
 sessionStorage.openScale30='1';location.reload()
 }catch(e){notice(L('Storage unavailable','भण्डारण उपलब्ध छैन'))}
}
function loadScale30(){
 const r=state.trip
 if(!r?.network)return
 if(r.shift30!=null){
 const l=lots[r.shift30]
 Object.assign(r,{x:l.x,s:-l.z,yaw:l.yaw27??l.a*pi/2,v:0,steer:0,hand:true,deck29:0,layers29:true,osm28:true,compact30:short30,scale31:mapScale31,closed:-1,slides:[],nextRoad19:0})
 delete r.prior29;delete r.legacy27;delete r.shift30
 write10()
 }else if(tripScale31(r)!==mapScale31){
 localStorage[scaleKey30()]=tripScale31(r)===3?'balanced':r.compact30?'short':'full'
 write10();location.reload()
 }
}

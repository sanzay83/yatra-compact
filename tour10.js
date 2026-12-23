// Slots use a rolling fallback and an independent, player-controlled checkpoint.
function valid10(d){
 if(!d)return null
 try{
 const o=JSON.parse(d)
 if(o&&o.variant===undefined&&Array.isArray(o.owned)&&o.owned.length===3){o.quality??=2;o.wraps??=[{},{},{}];o.log??=[];o.layout??={};o.seats??=[0,0,0]}
 if(![0,1,2,3].includes(o?.quality)||!Number.isInteger(o?.variant??0)||(o.variant??0)<0||(o.variant??0)>=catalogue.length||!Array.isArray(o?.owned)||!Array.isArray(o.wraps)||!Array.isArray(o.log)||!Number.isFinite(o.cash)||![0,1,2].includes(o.k))return null
 if(!rentalStateValid41(o))return null;
 if(o.region!=null&&(!Number.isInteger(o.region)||o.region<0||!corridors[o.region]))return null
 if(typeof validRoadEvents39==='function'&&!validRoadEvents39(o.trip))return null
 if(o.trip&&(!Number.isFinite(o.trip.s)||!Number.isFinite(o.trip.x)||o.trip.network&&!lots[o.trip.goal]))return null
 if(o?.variant>=3&&catalogue[o.variant][2]!==o.k||o.wraps.some(x=>!x||typeof x!=='object')||!Number.isFinite(o.done)||!o.layout||!Array.isArray(o.seats))return null
 if(o.trip?.contract&&(!Array.isArray(o.trip.contract.order)||!o.trip.contract.order.every(i=>lots[i])||!Number.isInteger(o.trip.contract.index)))return null
 // Local tracks used to follow only three FM channels.
 if(!o.tuner22){const start=o.tuner21?12:7;if(o.station13>=start)o.station13+=firstSong21-start;o.tuner22=1}
 o.tuner21=1
 while(o.owned.length<catalogue.length)o.owned.push(null)
 while(o.wraps.length<catalogue.length)o.wraps.push({})
 return o
 }catch{return null}
}
let rescued10=false
function read10(){
 let k=slotKey(profile),s=localStorage[k],o=valid10(s)
 if(!o){o=valid10(localStorage[k+'.prev'])||valid10(localStorage[k+'.road19'])||valid10(localStorage[k+'.safe']);rescued10=!!s}
 if(o)Object.assign(state,o)
}
function write10(){
 let k=slotKey(profile),old=localStorage[k],s=JSON.stringify(state)
 if(old===s)return
 if(!valid10(s))throw Error("Invalid profile")
 if(valid10(old))localStorage[k+'.prev']=old
 localStorage[k]=s
}
function boot10(){
 show('boot10',false)
 if(rescued10)backups10('Unreadable save. Loaded the latest valid data available.')
 addEventListener('pagehide',()=>{if(mode==='drive')pause()})
 renderer.domElement.addEventListener('webglcontextlost',e=>{
 e.preventDefault();if(mode==='drive')pause()
 let first=!window.safe11;localStorage.yatraSafe11='1';show('boot10',true);show('again10',true);if(first)setTimeout(()=>location.reload(),1300);$('step10').textContent='Graphics interrupted. Retry to reload your last save.'
 })
}
function backups10(msg=''){
 let k=slotKey(profile),o=valid10(localStorage[k+'.safe'])
 grid('Save manager · '+(profile+1),msg+'<br>Local to this installation and profile. Uninstalling deletes all copies.<br>'+(o?'Checkpoint · '+o.done+' shifts · '+money(o.cash)+'<br>'+new Date(+localStorage[k+'.when']).toLocaleString():'No checkpoint yet'),[
 ...(valid10(localStorage[k+'.road19'])?[['Road save · '+new Date(+localStorage[k+'.time19']).toLocaleTimeString(),'askRoad19()']]:[]),[o?'Replace checkpoint':'Create checkpoint','snapshot10()'],...(o?[['Restore checkpoint','confirm10()']]:[]),['Back','hub10()']])
}
function snapshot10(){
 const k=slotKey(profile)
 try{localStorage[k+'.safe']=JSON.stringify(state);localStorage[k+'.when']=Date.now();backups10('Checkpoint saved.')}catch{backups10('Insufficient storage.')}
}
function confirm10(){
 grid('Restore this profile?','Changes since this checkpoint will be replaced.',[['Cancel','backups10()'],['Restore and reload','restore10()']])
}
function restore10(){
 let k=slotKey(profile),s=localStorage[k+'.safe']
 if(valid10(s)){localStorage[k+'.prev']=localStorage[k];localStorage[k]=s;location.reload()}
}
function power10(){state.flag19=false;state.eco=+!state.eco;quality();save();options()}
const tours10=[
 ['Kathmandu Ring Road',[0,1,2,13,15,0],'Urban loop'],
 ['Thankot – Naubise',[16,17],'Narrow switchbacks'],
 ['Prithvi Highway',[17,16,18,2],'Village and river'],
 ['Mugling – Narayanghat',[18,1,11,9],'Via the freight yard'],
 ['Pokhara Lakeside',[2,12,4],'Suspension bridge'],
 ['North ridge diversion',[12,4],'Landslide on direct road'],
 ['Farm road',[19,11],'Mud and livestock'],
 ['Dharan tunnel express',[7,21,29],'East highway • light your lamps'],
 ['Chitwan jungle line',[27,8,22,9],'Forest lookout and scales'],
 ['Westbound to Butwal',[26,28,23,10],'Bus park • village inn • western bypass'],
 ['Nagdhunga cliff line',[16,24,17],'Steep bends and document control'],
 ['Trishuli crossing',[23,25,3],'West bridge and riverside highway'],
 ['Valley ring service',[26,0,1,10,23,28,26],'Kalanki interchange and southern loop'],
 ['Narayanghat night coach',[9,22,8,27,21],'Dharan via the Chitwan forest'],
 ['Kathmandu – Pokhara express',[0,1,18,2],'Kalanki and Mugling to the lake district'],
 ['Narayanghat – Mugling link',[9,11,1,18],'Northbound via the freight yard'],
 ['High pass challenge',[25,24,16,17,14,5],'Cliff roads, document check and mountain switchbacks']
]
function plan10(tour){
 let [name,order]=tours10[tour],origin=order[0],goal=order[order.length-1],distance=0,gross=0
 for(let j=1;j<order.length;j++){
 let a=quote9(order[j-1],order[j]);distance+=a.distance;gross+=a.gross
 if(tour===5){distance+=320;gross+=520}
 }
 gross=Math.round(gross*(1+.05*rank10()))
 return {order:[...order],origin,goal,index:0,distance,gross,tour}
}
function toursMenu10(){
 if(!state.trip&&(reserved24(modelID())||modelID()===8))return dispatch24()
 if(state.trip)return start()
 grid(L('Scenic contracts','विशेष यात्रा'),modelName(modelID())+' · '+payload9()+'<br>Fictional routes · serve every marked bay · 15–17 new',tours10.map(([n],i)=>[n,'brief10('+i+')']).concat([['Back','hub10()']]))
}
function brief10(i){
 const c=plan10(i)
 grid(tours10[i][0],tours10[i][2]+'<br>'+c.order.map(stopName).join(' → ')+'<br>'+money(c.gross)+' · gross pay',[[L('Start contract','यात्रा सुरु'),'run10('+i+')'],[L('Timed · +20% on time','समयभित्र २०% थप'),'run11('+i+')'],['Other routes','toursMenu10()']])
}
function run10(i){
 let c=plan10(i)
 accept9(c.origin,c.goal,c)
}
function log10(){
 if(lesson)return
 state.serviceLog.unshift([dayKey(),modelID(),Math.round(tr.damage),Math.round(100-tr.fuel),isWorld()?stopName(terminal9()):routeName(endpoint())]);state.serviceLog.length=min(36,state.serviceLog.length)
}
function awards10(r){
 if(!r.fines&&r.damage<1)state.clean10++
 if(r.contract?.tour!=null)state.pass10|=1<<r.contract.tour
 if(r.contract&&!r.fines&&r.damage<1&&state.daily10!==dayKey()){state.daily10=dayKey();state.xp+=40}
}
const rank10=()=>state.xp>=250&&state.clean10>=3?2:state.xp>=60&&state.clean10?1:0
function hub10(){
 grid(L('My Yatra','मेरो यात्रा'),'<b class="record10">'+['Learner','Commercial','Mountain'][rank10()]+' licence · '+state.xp+' XP</b> · '+money(state.cash),[
 [L('Depot & jobs','डिपो र काम'),'depot32()'],[L('Kathmandu Valley','काठमाडौं उपत्यका'),'valleyMenu27()'],[L('Drive settings · 3.4','यात्रा सेटिङ · ३.४'),'centre31()'],[L('Save transfer','सेभ सार्नुहोस्'),'transfer31()'],['Daily accounts','ledger26()'],['Fleet • 24','fleetMenu22()'],['Special work','duty22()'],['Driver console','console22()'],['Taxi earnings','ledger22()'],
 [state.trip?'Resume active job':L('Scenic contracts','विशेष यात्रा'), 'toursMenu10()'],
 ...(!state.trip?[[L('Scenic starts','दृश्य यात्रा'),'tours19()']]:[]),[L('Vehicle studio','सवारी सजावट'),'studio11()'],['Company & hiring','company()'],['Fleet dispatch','fleet10()'],['Service history','history10()'],['Driver awards','records10()'],['Save manager','backups10()'],[L('Garage','ग्यारेज'),'closePanel()']])
}
function records10(){
 let badges=[['First shift',state.done],['Clean run',state.clean10],['Fleet owner',state.owned.some(Boolean)],['Highland driver',state.pass10&2],['Original seven tours',(state.pass10&127)===127],['All 14 tours',(state.pass10&16383)===16383]]
 grid('Driver awards',line('Commercial · 60 XP + 1 clean',rank10()>=1?'✓':'—')+line('Mountain · 250 XP + 3 clean',rank10()===2?'✓':'—')+line('Scenic pay bonus',5*rank10()+'%')+line('Clean jobs',state.clean10)+line('Daily · clean terminal job',state.daily10===dayKey()?'✓ +40 XP':'+40 XP')+'No fines or fees and under 1% damage.<br>'+badges.map(([name,yes])=>line(name,yes?'✓':'—')).join(''),[['Back','hub10()']])
}
function history10(){
 grid('Service history',state.serviceLog.map(([d,i,damage,fill,l])=>line(modelName(i)+' · '+l+' · '+d,damage+'% repair · '+fill+'% refill')).join('')||'No services yet. Stop at a station to repair or refuel.',[['Back','hub10()']])
}
function fleet10(){
 let a=[]
 state.owned.forEach((v,i)=>{if(v)a.push([modelName(i)+' · '+v.jobs+' jobs · '+(v.driver?v.off10?'Resting':'Working':'Unstaffed'),'manage10('+i+')'])})
 grid('Fleet dispatch','Staff earn per completed shift when available. Select a vehicle to assign rest or change your active vehicle.',a.concat([['Dealership','career()'],['Back','hub10()']]))
}
function manage10(i){
 let v=state.owned[i]
 grid(modelName(i),Math.floor(v.meters/1000)+' km · '+money(v.due)+' due',[
 ...(v.driver?[[v.off10?'Dispatch driver':'Rest driver','state.owned['+i+'].off10=!state.owned['+i+'].off10;save();fleet10()']]:[]),
 ...(!state.trip?[['Select & manage','choose9('+i+');company()']]:[]),['Back','fleet10()']])
}
function marks10(){
 grid('Fleet identity','Logo uses your company initials. Select a mark, then inspect the cab in Showroom.',[
 ['Mark · '+['Mountain','Sun','Monogram'][state.badge10],'state.badge10=(state.badge10+1)%3;dress10();save();marks10()'],
 ['Roof · '+['Standard','Marker lights','Cargo rack'][state.kit10],'state.kit10=(state.kit10+1)%3;dress10();save();marks10()'],
 ['Paint, plates & decals','workshop()'],['Horn · '+(state.horn+1),'state.horn=(state.horn+1)%3;honk();save();marks10()'],['Back','hub10()']])
}
function rpm10(){
 if(!tr?.engine)return 0
 const advancedRPM=typeof engineRev48==='function'?engineRev48(tr):null
 if(advancedRPM!==null)return advancedRPM
 let v=abs(tr.v),ratio=state.gears&&!tr.rev?v/speedCap(max(1,tr.gear)):min(1,v/7)*.45+v%4.6/9
 return clamp(680+ratio*1910+(keys.gas?90:0),680,2950)
}
function upright10(){if(tr){tr.over10=false;tr.tip10=tr.risk10=0}}
function balance10(r,dt){
 if(lesson)return
 let force=abs(r.v*(r.yawRate||0)),limit=(r.loaded?7.6:8.9)+(state.k===0?1.1:0)+(modelID()===4?-.65:0)
 r.risk10=clamp((r.risk10||0)+dt*(force>limit&&abs(r.steer)>.78?1:-2.2),0,1)
 if(r.risk10>=1&&isWorld()){
 r.over10=true;r.tip10=-Math.sign(r.yawRate)*.48;r.damage=min(100,r.damage+38);r.v=0;cruise=false;mute();buzz9(100);save()
 }
}

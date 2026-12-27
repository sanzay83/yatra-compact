// Back stores only navigation to a read-only screen. Never re-run a purchase, job or bid.
const nav32=[]
const attr32=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
function routeButton32(){
 const i=modelID(),special=!state.trip&&!state.free&&!routeOK24(i,state.region||0)
 const btn=$('go')
 btn.onclick=special?(reserved24(i)?work24:dispatch24):preflight
 if(!state.trip&&reserved24(i))show('contracts9',false)
 if(!state.trip&&taxi22(i)&&!state.free)show('rides21',false)
 if(!state.trip&&state.free){btn.textContent=L('Free drive →','स्वतन्त्र यात्रा →');$('job').querySelector('p').textContent=L('Free drive · No contract','स्वतन्त्र यात्रा')}
 if(special){
  btn.textContent=taxi22(i)?L('Ride requests','ट्याक्सी अनुरोध'):reserved24(i)?L('Special work','विशेष काम'):L('Choose service','सेवा छान्नुहोस्')
  $('job').querySelector('p').textContent=role24[i]+' · '+payload9()
 }
}
function busy32(){
 grid(L('Active shift','यात्रा जारी छ'),modelName(modelID())+' · '+L('Finish the shift before starting another job or changing maps.','नयाँ यात्रा सुरु गर्न हालको यात्रा सक्नुहोस्।'),[[L('Continue shift','जारी राख्नुहोस्'),'start()'],[L('Back','फर्कनुहोस्'),'return32()'],[L('Leave job…','काम छोड्नुहोस्…'),'endShiftPrompt45()']])
}
function careerRoute32(){
 if(state.region||!routeOK24(modelID(),0))return dispatch()
 toggleRoute();career(1)
}
function remember32(fn,args=[]){
 let a=nav32.at(-1)
 const same=q=>q.fn===fn&&(!['pick27','regionalPick61'].includes(fn.name)||(q.args[0]??-1)===(args[0]??-1))
 if(a&&same(a)){a.args=args;return}
 if(a)a.scroll=$('panel').scrollTop
 let i=nav32.findIndex(same)
 if(i>=0)nav32.length=i
 nav32.push({fn,args,scroll:0})
 if(nav32.length>16)nav32.shift()
}
function return32(){
 if(remote22&&nav32.length<2)return back22()
 nav32.pop()
 const prev=nav32.at(-1)
 if(prev){const y=prev.scroll;prev.fn(...prev.args);$('panel').scrollTop=y;return}
 if(mode==='pause'){main35();return;}else if(mode==='result')menu();else closePanel()
}
function reopenPause32(){
 if(mode==='pause'){mode='drive';pause()}
}
function androidBack32(){
 if(typeof mode==='undefined')return false
 if(mode==='trailer49'&&typeof exitTrailer49==='function'){exitTrailer49();return true}
 if(mode==='room52'&&typeof exitRoom52==='function'){exitRoom52();return true}
 if(mode==='forklift52'&&typeof exitForklift52==='function'){exitForklift52();return true}
 if(mode==='tow52'&&typeof exitTow52==='function'){exitTow52(false);return true}
 if(mode==='yard'){exitYard32();return true}
 if(!$('dialog').hidden){return32();return true}
 if(showroom){showroom9(false);return true}
 if(mode==='drive'&&!$('cabTools').hidden){show('cabTools',false);return true}
 return false
}
let activePanel32=null
function setupBack32(){
 for(const name of ('regionalMenu61 regionalPick61 regionalNavigator61 towMenu52 driveModes52 realismMenu51 expansionMenu48 businessMenu50 convoyMenu50 wheelMenu50 serviceHome50 parkingMenu48 businessMenu48 routeBuilder49 roadConditionMenu49 driveSetup48 cabinMenu48 convoyMenu48 controlSetup48 replayMenu48 modMenu48 sandboxMenu48 licenceMenu42 premiumBoard42 premiumOffer42 maintenance42 maintenanceConfirm42 planMenu41 rentalHistory41 chooseClock42 corridorMenu44 corridorGuide44 company38 companyVehicle38 companyBook38 incidentMenu38 history35 main35 work35 garage35 market35 vehicle35 rentalAsk41 driver35 settings35 job35 roadbook34 papers34 inspection34 report34 journeys34 parking34 conditions34 tiltMenu34 display33 handling33 map33 hub10 busMenu28 lineMenu28 crossings29 plan27 sights28 credits28 settings11 voiceMenu20 advanced9 brief10 base9 ledger22 centre31 renderMenu31 controlMenu31 transfer31 office31 livery31 company career fleetMenu22 workshop studio11 dispatch dispatch24 console22 scaleMenu30 valleyMenu27 list21 board9 duty22 emergency31 profiles history10 records10 fleet10 backups10 ledger26 toursMenu10 tours19 schoolMenu options guide pick27 preflight busy32 cabMenu32 depot32 used32 custom32 licences32 reports32 schedule32 yardInfo32').split(' ')){
  const f=window[name];if(typeof f!=='function')continue
  const enter=function(...args){
   const parent=activePanel32
   if(parent&&nav32.at(-1)?.fn===parent)nav32.pop() // A redirected screen never appeared.
   const keep=['regionalPick61','vehicle35','rentalAsk41','corridorGuide44','maintenance42','maintenanceConfirm42','premiumOffer42','planMenu41','job35','plan27','lineMenu28','brief10','pick27','voiceMenu20'].includes(name)
   const params=keep?args.filter(a=>['number','string','boolean'].includes(typeof a)):name==='career'?[args[0]||0]:[]
   remember32(enter,params);activePanel32=enter
   try{return f.apply(this,args)}finally{activePanel32=parent}
  }
  Object.defineProperty(enter,'name',{value:name});window[name]=enter
 }
 // Resolve inner Back buttons to the same caller as the Android navigation key.
 document.addEventListener('click',e=>{
  const b=e.target.closest('#panel button')
  if(b&&/^(Back|फर्कनुहोस्|फिर्ता)$/i.test(b.textContent.trim())&&nav32.length>1){
   const target=b.getAttribute('onclick')||''
   if(/^(hub10|back31|centre31|company|console22|return32|closePanel|dispatch|office31|options|resume|valleyMenu27)\(\)$/.test(target)){e.stopImmediatePropagation();e.preventDefault();return32()}
  }
 },true)
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!e.repeat&&androidBack32())e.preventDefault()})
}


// The simplified game is deliberately isolated in slot 71; career and previous
// sandbox data remain readable by earlier versions, and are not modified.
function initBasic63(){
 if(!state.basic63){
  const old=valid10(localStorage[slotKey(Number(localStorage.yatraPrevious63)||0)]);
  if(old) for(const key of ['ne','audio','voice','voiceLang36','voiceChoice40','loud20','recordedSound46','engineLevel46','quality','visual33','realism51','adapt','eco','fps','density','gyro','wheel','gears','auto','weather','time','station13','radio13'])if(Object.hasOwn(old,key))state[key]=old[key];
  state.basic63=true;state.trip=null;
 }
 if(state.trip&&(!state.trip.network||state.trip.goal<first27||state.trip.contract||state.trip.scale31!==1))state.trip=null;
 state.free=true;state.region=0;state.cross=state.long=state.express=state.special=false;
 state.owned=catalogue.map((q,i)=>state.owned[i]||{active:true,used:false,due:0,meters:0,jobs:0,paint:0});
 while(state.wraps.length<catalogue.length)state.wraps.push({});
 for(let i=24;i<catalogue.length;i++)state.wraps[i].rgb17??=variantSpecs[i].c;
 if(state.trip){state.trip.owner=false;state.trip.fines=0;state.trip.free=true;}
}
function homeBasic63(){
 const active=!!state.trip;
 $('menu').querySelector('small').textContent='NEPAL · 4.11.0 · 1:1';
 $('job').innerHTML='<small>KATHMANDU VALLEY · FREE DRIVE</small><h2>'+modelName(modelID())+'</h2><p>'+L('All vehicles available · No fines','सबै सवारी · जरिवाना छैन')+'</p><p>'+Math.round(car().top*3.6)+' km/h · '+(modelID()>=24?'Sport handling':'Standard handling')+'</p>';
 // Keep existing element for legacy refresh logic, hide all career entries.
 const route=document.createElement('button');route.id='route';route.hidden=true;$('job').append(route);
 for(const id of ['dispatch','career','wallet','hub10','roadbook34','quick33','showroom9','school','transfer33','open8','rides21','contracts9'])show(id,false);
 show('shop',true);show('find33',!active);show('endShift45',active);
 $('shop').textContent=L('Vehicles','सवारी');$('shop').onclick=garageBasic63;
 $('find33').textContent=L('Choose route','मार्ग छान्नुहोस्');$('find33').onclick=mapBasic63;
 $('go').textContent=active?L('Resume drive','यात्रा जारी'):L('Drive Kathmandu','काठमाडौं चलाउनुहोस्');
 $('go').onclick=active?start:()=>go27(27,155);
 $('endShift45').textContent=L('End drive','यात्रा समाप्त');$('endShift45').onclick=endBasic63;
}
function mapBasic63(){
 if(state.trip)return menuBasic63();
 grid(L('Kathmandu Valley','काठमाडौं उपत्यका'),L('Full length · 1:1 · 620 destinations','पूरा · १:१ · ६२० गन्तव्य'),[
 [L('Ratna Park → Bhaktapur','रत्नपार्क → भक्तपुर'),'go27(27,155)'],
 [L('Choose start & destination','सुरु र गन्तव्य छान्नुहोस्'),'pick27()'],
 [L('Ring Road · 28 km','चक्रपथ · २८ किमि'),'go27(0,1,true)'],
 [L('Back','फर्कनुहोस्'),'closePanel()']]);
}
function garageBasic63(){
 if(state.trip){endBasic63();return}
 grid(L('Choose vehicle','सवारी छान्नुहोस्'),L('All vehicles unlocked','सबै सवारी खुला'),[
 ...[24,25,26,...Array.from({length:24},(_,i)=>i)].map(i=>[modelName(i)+(modelID()===i?' ✓':''),'choose9('+i+');closePanel()']),
 [L('Back','फर्कनुहोस्'),'closePanel()']]);
}
function menuBasic63(){
 grid('Yatra',L('Kathmandu Valley · Free drive','काठमाडौं उपत्यका · स्वतन्त्र यात्रा'),mode==='pause'?[
 [L('Resume','जारी'),'resume()'],[L('Recover vehicle','सवारी फर्काउनुहोस्'),'recover()'],
 [L('Settings','सेटिङ'),'settingsBasic63()'],[L('Return to garage','ग्यारेज'),'menu()'],[L('End drive','यात्रा समाप्त'),'endBasic63()']
 ]:[[L('Drive','चलाउनुहोस्'),'start()'],[L('Vehicles','सवारी'),'garageBasic63()'],[L('Settings','सेटिङ'),'settingsBasic63()'],[L('Close','बन्द'),'closePanel()']]);
}
function endBasic63(){
 if(!state.trip)return menu();
 panel(L('End drive?','यात्रा समाप्त?'),L('Return to garage and choose another vehicle.','ग्यारेजमा अर्को सवारी छान्नुहोस्।'),[[L('Keep driving','जारी'),'closePanel()'],[L('End drive','यात्रा समाप्त'),'state.trip=null;menu()']]);
}
function settingsBasic63(){
 remember32(settingsBasic63);grid(L('Settings','सेटिङ'),'',[
 [L('Steering & tilt','स्टेयरिङ र टिल्ट'),'tiltMenu34()'],
 [L('Display & performance','दृश्य र गति'),'display33()'],
 [L('Sound & weather','ध्वनि र मौसम'),'conditions34()'],
 [L('Voice packs','आवाज प्याक'),'voiceMenu20(false)'],
 [L('Engine volume','इन्जिन'),'audioSettings46()'],
 [L('Language · नेपाली / English','भाषा · नेपाली / English'),'state.ne=!state.ne;save();if(mode==="menu")refresh();settingsBasic63()'],
 [L('Back','फर्कनुहोस्'),mode==='pause'?'menuBasic63()':'closePanel()']]);
}

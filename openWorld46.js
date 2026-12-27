// Continuous Valley exploration uses the existing mapped road graph at the
// selected scale. A destination change never recreates the physical trip.
// Regional scenic drives remain separate simulations, not a surveyed national map.
const worldPlanLimit46=32;
const worldPresets46=[
 {en:'Three-city heritage journey',ne:'तीन सहरको सम्पदा यात्रा',via:[27,36,120,155,148],code:0},
 {en:'NH34 · Araniko Highway',ne:'NH34 · अरनिको राजमार्ग',via:[59,57,17,18,167,147,148],code:34},
 {en:'NH39 · Ring Road circuit',ne:'NH39 · चक्रपथ परिक्रमा',via:[0,...Array.from({length:26},(_,i)=>i+1),0],code:39},
 {en:'NH41 · Tribhuvan Rajpath',ne:'NH41 · त्रिभुवन राजपथ',via:[0,104],code:41},
 {en:'Airport to the valley east',ne:'विमानस्थलदेखि पूर्वी उपत्यका',via:[15,18,167,147,155],code:0},
 // These added itineraries use the existing mapped graph, not invented roads.
 {en:'Northern foothills · Tokha to Shivapuri',ne:'टोखादेखि शिवपुरी',via:[6,74,75,79,80],code:0},
 {en:'Eastern valley · Boudha to Sundarijal',ne:'बौद्धदेखि सुन्दरीजल',via:[100,85,86,87,89],code:0},
 {en:'Southern valley · Kirtipur to Dakshinkali',ne:'कीर्तिपुरदेखि दक्षिणकाली',via:[0,108,112,114,115],code:0},
 {en:'Garden route · Kaiser Mahal to Godawari',ne:'केशरमहलदेखि गोदावरी',via:[171,27,120,137],code:0},
 {en:'NH34 east · Sanga to Banepa',ne:'अरनिको राजमार्ग · साँगादेखि बनेपा',via:[18,167,147,150,619],code:34}
]
function worldEligible46(r){return !!(r&&r.network&&r.free&&!r.contract&&!r.legacy27)}
function worldStop46(i,r=state.trip){return typeof localStop61==='function'?localStop61(r,i):Number.isInteger(i)&&i>=first27&&i<lots.length}
function worldCode46(code){return [34,39,41].includes(code)?code:0}
function worldPlan46(r){
 const p=r?.journey46
 if(!worldEligible46(r)||!p||!Array.isArray(p.stops)||!p.stops.length||p.stops.length>worldPlanLimit46||
    !p.stops.every(i=>worldStop46(i,r))||!Number.isInteger(p.index)||p.index<0||p.index>p.stops.length||
    ![0,34,39,41].includes(p.code)||r.goal!==p.stops[Math.min(p.index,p.stops.length-1)])return null
 return p
}
function assignWorldPlan46(r,stops,code=0){
 if(!worldEligible46(r)||!Array.isArray(stops)||!stops.length||stops.length>worldPlanLimit46||
    !stops.every(i=>worldStop46(i,r))||stops.some((s,i)=>i>0&&s===stops[i-1]))return false
 code=worldCode46(code)
 r.journey46={stops:[...stops],index:0,code}
 r.goal=stops[0];r.corridor44=code; r.ring27=0;r.waypoint=null
 return true
}
function appendWorldPlan46(r,stop){
 if(!worldEligible46(r)||!worldStop46(stop,r))return false
 const p=worldPlan46(r)
 if(!p)return assignWorldPlan46(r,r.goal!==stop&&worldStop46(r.goal,r)?[r.goal,stop]:[stop],r.corridor44)
 if(p.stops.length>=worldPlanLimit46||p.stops.at(-1)===stop)return false
 p.stops.push(stop)
 if(p.index===p.stops.length-1){r.goal=stop;r.corridor44=p.code}
 return true
}
function advanceWorldPlan46(r){
 const p=worldPlan46(r)
 if(!p||p.index>=p.stops.length)return 'none'
 p.index++
 if(p.index===p.stops.length)return 'complete'
 r.goal=p.stops[p.index];r.corridor44=p.code
 return 'next'
}
function clearWorldPlan46(r){
 if(r&&r.journey46)delete r.journey46
}
function worldPauseRows46(r,activeMode){
 return worldEligible46(r)&&activeMode==='pause'?[[typeof regional61==='function'&&!regional61(r)?L('Valley navigator','उपत्यका नक्सा'):L('Open World navigator','खुला संसार नक्सा'),'openWorldMenu46()']]:[]
}
function openWorldPauseRows46(){return worldPauseRows46(state.trip,mode)}
function resumeWorld46(){
 // Only a deliberately exited garage needs to construct the scene again.
 if(mode==='menu')start()
 else if(mode==='pause')resume()
}
function retargetWorld46(stops,code=0){
 const r=state.trip
 if(!worldEligible46(r))return false
 // Route positions are mapped stop ids. Confirm the first new destination is
 // reachable from the current real road position before changing the GPS.
 if(!Array.isArray(stops)||!stops.length||!stops.every(i=>worldStop46(i,r)))return false
 const path=path27(r.x,-r.s,lots[stops[0]].id,false,worldCode46(code))
 if(!path.seq.length||path.seq.at(-1)!==lots[stops[0]].id||!Number.isFinite(path.distance)){
  notice(L('No connected road to that stop','त्यहाँ जोडिएको बाटो छैन'));return false
 }
 if(!assignWorldPlan46(r,stops,code))return false
 save();resumeWorld46();notice(L('Next stop · ','अर्को बिसौनी · ')+stopName(r.goal));return true
}
function presetWorld46(i){
 const p=worldPresets46[i]
 if(!p)return
 const stops=p.via.map(v=>first27+v)
 if(state.trip){
  if(!retargetWorld46(stops,p.code))openWorldMenu46()
  return
 }
 // A new drive can choose its initial bay. A running drive never teleports.
 go27(p.via[0],p.via[1],false,p.code,stops.slice(1))
}
function itineraryText46(r){
 const p=worldPlan46(r)
 if(!p)return L('Destination · ','गन्तव्य · ')+stopName(r.goal)
 return '<b>'+L('Itinerary','यात्रा सूची')+' · '+p.index+'/'+p.stops.length+'</b><br>'+
 p.stops.map((stop,i)=>(i<p.index?'✓ ':i===p.index?'→ ':((i+1)+'. '))+stopName(stop)).join('<br>')
}
function openWorldMenu46(){
 const r=state.trip
 if(r&&!worldEligible46(r))return busy32()
 if(regional61(r))return regionalNavigator61()
 const presets=worldPresets46.map((p,i)=>[L(p.en,p.ne),'presetWorld46('+i+')'])
 if(!r){
  grid(L('Valley itineraries','उपत्यका भ्रमण'),L('One continuous Valley road network at the chosen map scale. Start a new free drive or choose a multi-stop journey.','छानिएको नक्साको दूरीमा एकै सडक सञ्जाल। नयाँ स्वतन्त्र यात्रा वा धेरै बिसौनीको यात्रा छान्नुहोस्।')+
  '<br>'+L('Kathmandu · Lalitpur · Bhaktapur · mapped highways','काठमाडौं · ललितपुर · भक्तपुर · नक्साका राजमार्ग'),[
   [L('Choose start & destination','सुरु र गन्तव्य छान्नुहोस्'),'pick27()'],...presets,
   [L('Back','फर्कनुहोस्'),'map33()']])
  return
 }
 grid(typeof regional61==='function'&&!regional61(r)?L('Valley navigator','उपत्यका नक्सा'):L('Open World navigator','खुला संसार नक्सा'),itineraryText46(r)+'<br><br>'+
  L('Change or queue stops from your current location. The same vehicle, fuel, odometer and simulation continue. Regional scenic maps are separate.','हालको स्थानबाट बिसौनी बदल्नुहोस् वा थप्नुहोस्। सवारी, इन्धन र दूरी जस्ताको तस्तै रहन्छ। क्षेत्रीय मार्गका नक्सा अलग छन्।'),[
  [L('Choose new destination','नयाँ गन्तव्य छान्नुहोस्'),'pickWorld46(false)'],
  ...(typeof routeLabel48==='function'?[[routeLabel48(r)+' ↔','toggleRoute48()']]:[]),
  [L('Add stop to itinerary','यात्रामा बिसौनी थप्नुहोस्'),'pickWorld46(true)'],
  ...(worldPlan46(r)&&worldPlan46(r).index<worldPlan46(r).stops.length-1?[[L('Skip current itinerary stop','हालको बिसौनी छोड्नुहोस्'),'skipWorld46()']]:[]),
  ...presets,[L('Resume drive','यात्रा जारी राख्नुहोस्'),'resumeWorld46()'],[L('Back','फर्कनुहोस्'),'return32()']])
}
function skipWorld46(){
 const r=state.trip,p=worldPlan46(r)
 if(!p||p.index>=p.stops.length-1)return openWorldMenu46()
 const next=p.stops[p.index+1]
 p.stops.splice(p.index,1);r.goal=next
 save();openWorldMenu46()
}
function pickWorld46(add=false,area=''){
 const r=state.trip
 if(!worldEligible46(r))return busy32()
 const choices=lots.map((l,i)=>[l,i]).filter(([l,i])=>worldStop46(i)&&(!area||l.area===area)).sort(([a],[b])=>a.en.localeCompare(b.en))
 const filter=regional61(r)?'':'<select id="worldArea46">'+['','K','L','B','V'].map(k=>'<option value="'+k+'" '+(area===k?'selected':'')+'>'+(k?L(...districts27[k]):L('All districts','सबै जिल्ला'))+'</option>').join('')+'</select>'
 grid(add?L('Add next stop','अर्को बिसौनी थप्नुहोस्'):L('Choose new destination','नयाँ गन्तव्य छान्नुहोस्'),filter+
 ' <input id="worldLook46" style="max-width:50%" maxlength="38" placeholder="Search / खोज" autocomplete="off">'+pickerBar43('world46'),[[L('Back','फर्कनुहोस्'),'openWorldMenu46()']])
  if(!regional61(r))$('worldArea46').onchange=e=>pickWorld46(add,e.target.value)
 bindPicker43('world46',$('worldLook46'),choices,([l],q)=>match27(l,q),([,i])=>stopName(i),([,i])=>{
  if(add){
   if(appendWorldPlan46(state.trip,i)){save();openWorldMenu46()}
   else {notice(L('Stop already last, or itinerary full','अन्तिम वा सूची भरियो'));openWorldMenu46()}
  }else if(!retargetWorld46([i]))openWorldMenu46()
 })
}
function worldHud46(r){
 const p=worldPlan46(r)
 if(!p)return
 const complete=p.index>=p.stops.length
 $('dest').insertAdjacentHTML('beforeend','<small style="display:block;color:#e8cd87">'+
 (complete?L('Journey complete · choose another stop','यात्रा पूरा · अर्को बिसौनी'):L('Journey stop ','यात्रा बिसौनी ')+(p.index+1)+'/'+p.stops.length)+'</small>')
}

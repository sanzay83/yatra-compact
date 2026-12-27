// Corridor data uses metres. Preserve all four existing save formats.
const corridors=[
 [],
 [[36,'Kathmandu','काठमाडौं'],[3650,'Naubise','नौबिसे'],[8300,'Malekhu','मलेखु'],[15000,'Mugling','मुग्लिन'],[21100,'Dumre','डुम्रे'],[27200,'Kotre','कोत्रे'],[31800,'Khairenitar','खैरेनीटार'],[36600,'Dulegauda','दुलेगौंडा'],[40900,'Gagangauda','गगनगौंडा'],[45400,'Talchowk','तालचोक'],[50000,'Pokhara','पोखरा']],
 [[36,'Kathmandu','काठमाडौं'],[3650,'Naubise','नौबिसे'],[8300,'Malekhu','मलेखु'],[15000,'Mugling','मुग्लिन'],[19000,'Dasdhunga','दासढुंगा'],[22400,'Narayanghat','नारायणगढ'],[25000,'Chitwan','चितवन']],
 [[36,'Kalanki','कलंकी'],[1200,'Balaju','बालाजु'],[2600,'Maharajgunj','महाराजगञ्ज'],[3900,'Chabahil','चाबहिल'],[5100,'Koteshwor','कोटेश्वर'],[6600,'Satdobato','सातदोबाटो'],[8000,'Kalanki','कलंकी']],
 [[36,'Valley depot','उपत्यका डिपो'],[2600,'Pine grove','सल्लाघारी'],[5300,'Cloud pass','बादल भञ्ज्याङ'],[9100,'High camp','उच्च शिविर'],[12000,'Snow ridge','हिमडाँडा']]
]
const originalPlaces=places.slice(),originalStations=stations.slice()
function corridorName(n){const route=typeof corridorInfo39==='function'?corridorInfo39(n):null;if(route)return L(route.en,route.ne);return L(['','Pokhara','Chitwan','Ring Road','Himalayan pass'][n],['','पोखरा','चितवन','चक्रपथ','हिमाली भञ्ज्याङ'][n])}
function setWorld(){
 roadKind=lesson?0:state.region;legacy.visible=!roadKind&&!lesson
 if(state.k!==2){
 const dest=roadKind?corridors[roadKind].at(-1)[2]:state.cross?'पोखरा':state.express?'मुग्लिन':state.long?'गल्छी':'स्थानीय'
 for(let board of [fleet[state.k].userData.destination,fleet[state.k].userData.frontSign]){
 if(!board||board.name===dest)continue
 board.name=dest
 let tx=board.material.map,c=tx.image.getContext('2d')
 c.fillStyle='#102a38';c.fillRect(0,0,512,128);c.fillStyle='#ffde7d';c.fillText('यात्रा  •  '+dest,256,88,476);tx.needsUpdate=true
 }
 }
 places.splice(0,places.length,...(roadKind?corridors[roadKind]:originalPlaces))
 const extended=typeof corridorInfo39==='function'?corridorInfo39(roadKind):null
 stations.splice(0,stations.length,...(extended?[...new Set([...originalStations,...extended.stations])].filter(s=>s<extended.route.at(-1)[0]-60&&!routeBridge45(roadKind,s)):[...originalStations,33300,37400,41500,44700,48200]))
}
function routeSelect(n,free=false,special=false){
 if(state.trip)return
 if(!free&&!routeOK24(modelID(),n))return dispatch24()
 state.region=n;state.free=free;state.special=special
 state.cross=state.long=state.express=false
 setWorld();save();refresh();closePanel()
}
function dayKey(){return new Date(Date.now()+20700000).toISOString().slice(0,10)}
function dispatch(){
 if(!state.trip&&(reserved24(modelID())||!routeOK24(modelID(),4)))return dispatch24()
 const today=dayKey(),n=1+(Math.floor((Date.now()+20700000)/86400000)%4)
 let a=state.trip?[[L('Continue','जारी राख्नुहोस्'),'start()'],[L('Leave job…','काम छोड्नुहोस्…'),'choose(0)']]:
 corridorRows39().filter(i=>routeOK24(modelID(),i)).map(i=>[corridorName(i)+' · '+corridors[i].at(-1)[0]/1000+L(' km',' किमि'),'routeSelect('+i+')'])
 if(!state.trip){
 a.unshift([L('Yatra Taxi · requests','यात्रा ट्याक्सी · अनुरोधहरू'),'rides21()'])
 a.push([L('Free roam · ','स्वतन्त्र यात्रा · ')+corridorName(state.region||3),'routeSelect('+(state.region||3)+',true)'])
 if(state.claimed!==today)a.push([L('Daily express · ','आजको विशेष · ')+corridorName(n)+' + 5,000','routeSelect('+n+',false,true)'])
 a.push([L('Kathmandu Valley','काठमाडौं उपत्यका'),'valleyMenu27()'],[L('Open World','खुला संसार'),'regionalMenu61()'])
 a.push([L('Original routes','पुराना मार्ग'),'routeSelect(0)'])
 }
 a.push([L('Company & used vehicles','कम्पनी र पुराना गाडी'),'company()'],[L('Profiles','चालक प्रोफाइल'),'profiles()'],[L('Close','बन्द'),'closePanel()'])
 grid(L('Dispatch','यात्रा केन्द्र'),L('Choose a route, then start from the garage. Intercity routes use compressed game distances.','मार्ग छानेर ग्यारेजबाट सुरु गर्नुहोस्। स्वतन्त्र यात्रा रोजिएको मार्गमा हुन्छ।'),a)
}
function grid(t,d,a){panel(t,d,a);$('panel').className='sheet';$('panel').scrollTop=0}
function slotKey(i){return i===0?'yatra':'yatra'+i}
function profiles(){
 grid(L('Driver profiles','चालक प्रोफाइल'),L('Separate vehicles, settings and journeys','अलग गाडी, सेटिङ र यात्राहरू'),[0,1,2].map(i=>{
 let v=valid10(localStorage[slotKey(i)])||valid10(localStorage[slotKey(i)+'.prev'])||{}
 return [(i===profile?'✓ ':'')+L('Driver ','चालक ')+(i+1)+' · '+money(v.cash||0),'switchSlot('+i+')']
 }).concat([[L('Back','फर्कनुहोस्'),'dispatch()']]))
}
function switchSlot(i){save();localStorage.driverSlot=String(i);location.reload()}
function company(){
 let v=owned(),a=[[L('Fleet office','सवारी कार्यालय'),'hub10()']],d=modelName(modelID())+' · '+money(state.cash)+'<br>'+L('Level ','तह ')+(1+Math.floor(state.xp/100))+' · '+state.xp+L(' XP · Reputation ',' अनुभव · प्रतिष्ठा ')+state.rep+'/100'
 if(!state.firm){
 d+='<br><input id="firm" maxlength="26" placeholder="'+L('Company name','कम्पनीको नाम')+'">'
 a.push([L('Register company','कम्पनी खोल्नुहोस्'),"registerFirm()"])
 }else{
 d+='<br>'+L('Each completed shift pays available hired drivers for one job. Insurance costs 120 per shift and covers 75% of repairs.','प्रत्येक यात्रापछि उपलब्ध चालकको कमाइ आउँछ। बीमा प्रति यात्रा १२० र मर्मतको ७५% समेट्छ।')
 if(!state.trip){
 if(!v)a.push(planCredit41(state,modelID())>0?[L('Continue ownership plan','स्वामित्व योजना जारी'),'planMenu41('+modelID()+')']:[L('Buy used · ','पुरानो किन्नुहोस् · ')+money(usedOffer32(modelID()).price),'invest(0)'])
 else{
 d+='<br>'+L('Odometer ','दूरी ')+Math.round(v.meters/1000)+L(' km',' किमि')
 if(!v.driver)a.push([L('Hire driver · 2,000','चालक राख्नुहोस् · २,०००'),'invest(1)'])
 else d+=' · '+L('Staff driver ','चालक ')+['माया','सुमन','दीपक'][state.k]
 a.push([(v.insured?'✓ ':'')+L('Insurance','बीमा'),'invest(2)'])
 for(let i=0;i<3;i++)if(!v['mod'+i])a.push([L(['Engine','Brakes','Suspension'][i],['इन्जिन','ब्रेक','सस्पेन्सन'][i])+' · 3,000','invest('+(i+3)+')'])
 if(!v.due)a.push([L('Sell vehicle…','गाडी बेच्नुहोस्…'),'sellAsk()'])
 }
 }else d+='<br>'+L('Finish this trip to change the fleet.','गाडी बदल्न यात्रा सक्नुहोस्।')
 }
 a.push([L('Depot & jobs','डिपो र काम'),'depot32()'],[L('Dealership','शोरुम'),'career()'],[L('Back','फर्कनुहोस्'),'dispatch()'])
 grid('',d,a);$('panel').querySelector('h2').textContent=state.firm||L('Transport company','यातायात कम्पनी')
}
function registerFirm(){let s=$('firm').value.trim();if(s)state.firm=s;dress10();save();company()}
function sellAsk(){panel(modelName(modelID()),L('Sell for ','बिक्री मूल्य ')+money(stickers[modelID()]*.4)+'?',[[L('Sell','बेच्नुहोस्'),'sellCar()'],[L('Cancel','रद्द'),'company()']])}
function sellCar(){if(state.owned.filter(Boolean).length<=1)return notice(L("Keep one vehicle","एक सवारी राख्नुहोस्"));if(!owned()||owned().due||state.trip)return;state.cash+=stickers[modelID()]*.4;state.owned[modelID()]=null;refresh();save();company()}
function invest(i){
 let v=owned(),cost=[usedOffer32(modelID()).price,2000,0,3000,3000,3000][i]
 if(state.trip||!state.firm||!!v===(i===0))return
 if(!i&&planCredit41(state,modelID())>0)return planMenu41(modelID())
 if(state.cash<cost){$('panel').querySelector('p').textContent=L('Insufficient funds · ','रकम अपुग · ')+money(cost-state.cash);return}
 if(!i)state.owned[modelID()]={active:true,due:0,paint:state.k,jobs:0,meters:usedOffer32(modelID()).km*1000,used:true,condition32:usedOffer32(modelID()).condition}
 else if(i===1)v.driver=true
 else if(i===2)v.insured=!v.insured
 else v['mod'+(i-3)]=true
 if(!i)clearRental41(state,modelID());state.cash-=cost;save();refresh();company()
}
function mod(i){return tr?.owner&&owned()?.['mod'+i]?1:0}
function accounts(r,repair){
 const fleet38=settleFleet38(state,r,modelID(),catalogue);let wages26=fleet38.wages,staff=fleet38.net,premium=0,cover=0,bonus=0
 state.owned.forEach((v,i)=>{
 if(!v)return
 if(v.insured){premium+=120;if(i===modelID()&&r.owner)cover=Math.round(.75*repair)}

 })
 if(r.daily&&state.claimed!==r.daily&&r.damage<20&&!r.fines){bonus=5000;state.claimed=r.daily}
 let tips=r.owner?Math.round(r.tickets*r.comfort/100*(r.contract?.line28 ? .05 : 1)):0
 let express11=r.contract?.deadline11&&r.clock<=r.contract.deadline11?Math.round(r.gross*.2):0
 state.xp+=10+Math.floor((r.contract?.distance||endpoint())/500)+Math.floor(r.comfort/20)
 state.rep=clamp(state.rep+(r.fines||r.comfort<70?-4:2),0,100)
 const date26=day26(),overhead26=state.days26?.[date26]?0:state.owned.filter(Boolean).length*55
 return {date26,fleet38,wages26,overhead26,express11,stars11:state.k!==2?max(1,Math.round(r.comfort/20)):0,staff,premium,cover,bonus,tips,fines:r.fines,tickets:r.tickets,comfort:Math.round(r.comfort),extra:express11-overhead26+staff-premium+cover+bonus+tips-r.fines}
}
function statement(x){
 if(!x)return ''
 let d=line(L('Comfort','आराम'),x.comfort+'%')+statement31(x)
 if(x.stars11)d+=line(L('Passenger rating','यात्रु मूल्याङ्कन'),'★'.repeat(x.stars11))
 d+=fleetStatement38(x.fleet38)+passengerStatement38(x);
 for(let [n,en,np] of [[-x.overhead26,'Daily fleet costs','दैनिक खर्च'],[x.express11,'On-time bonus','समय बोनस'],[x.tickets,'Tickets issued (NPR)','टिकट रकम'],[x.tips,'Owner fare share','धनीको भाडा'],[x.staff,'Fleet net','गाडीको आय'],[-x.premium,'Premiums','बीमा शुल्क'],[x.cover,'Coverage','बीमा भुक्तानी'],[x.bonus,'Daily bonus','दैनिक बोनस'],[-x.fines,'Fines','जरिवाना']])if(n)d+=line(L(en,np),money(n))
 return d
}
function preflight(){
 if(state.trip){start();return}
 const q=independent()&&owned()?.used
 grid(L('Pre-trip inspection','यात्रा अघिको जाँच'),modelName(modelID())+' · '+routeName(endpoint())+line(L('Fuel • coolant','इन्धन • तापक्रम'),'100% · 68°C')+line(L('Tyres • brakes','टायर • ब्रेक'),(q?'70%':'100%')+' · '+L('OK','ठीक'))+line(L('Lights • mirrors','बत्ती • ऐना'),L('Ready','तयार'))+(state.special?L('Finish with less than 20% damage and no fines for the daily bonus.','दैनिक बोनस पाउन क्षति २०% भन्दा कम र जरिवाना शून्य हुनुपर्छ।'):''),[[L('Depart →','सुरु →'),'start()'],[L('Garage','ग्यारेज'),'closePanel()']])
}

// All extra preferences have defaults before a 1.0 profile is merged.
function start11(){
 let r=tr
 r.heat11??=35;r.tired11??=0;r.checked11??=false;r.lock11??=false
 if(isWorld())show('exitCab',true);if(r.pump11>0&&!atPump())r.pump11=0
}
function simulate11(dt){
 const r=tr,v=abs(r.v),pedal=keys.brake?pedals9.brake:padBrake?padLevel9[1]:0
 r.heat11=clamp(r.heat11+dt*(pedal*v*(r.loaded?2.9:2.2)-(r.heat11-33)*(.017+v*.0011+wet()*.004)),28,690)
 if(v>1&&!lesson)r.tired11=min(100,r.tired11+dt/8)
 if(isWorld()&&r.loaded&&!freight9()&&v>3){
 r.comfort=max(0,r.comfort-dt*((v*abs(r.yawRate||0)>4?2:0)+(pedal>.83&&v>10?1.45:0)+(r.tired11>=90?.4:0)))
 }
 if(r.tired11>94&&v>13)r.v*=1-dt*.23
}
function status11(){
 if(walking){for(let id of ['action','service','utility','routeHint'])show(id,false);return}
 const r=tr,left=r.contract?.deadline11
 let t=left?Math.max(0,Math.ceil(left-r.clock)):0
 let line11=left?(t?L('Bonus ','बोनस ')+Math.floor(t/60)+':'+String(t%60).padStart(2,'0'):L('Bonus expired','बोनस सकियो')):''
 if(r.heat11>285)line11=L('Brakes ','ब्रेक ')+Math.round(r.heat11)+'°C'
 if(r.tired11>78)line11=L('Rest at station','बिसौनीमा आराम गर्नुहोस्')
 if(r.right11||r.rear11||r.door)line11=L('Close doors · Cab','ढोका बन्द गर्नुहोस्')
 if(r.lock11)line11+=' 4×4'
 if(r.fade17)line11='BRAKES OUT · engine brake + Park';else if(r.air<36&&heavy17())line11='LOW AIR · idle to refill'
 if(line11)$('condition').innerHTML+='<br>'+line11
 if(r.pump11>0){show('service',false);show('action',false)}
}
function pump11(){
 if(!atPump()||tr.handling||walking)return
 tr.pump11=3;cruise=false;tr.v=0;keys={};resume()
}
function run11(i){
 let c=plan10(i)
 c.deadline11=Math.round(70+c.distance/5+c.order.length*14)
 accept9(c.origin,c.goal,c)
}
function cab11(){
 let r=tr
 const toggle=(a,b,k)=>[L(a,b)+' · '+(r[k]?'✓':'–'),'flip11("'+k+'")']
 let rows=[['Road log','log17()'],['Wash at station','wash17()'],toggle('Driver door','चालकको ढोका','right11'),toggle('Rear door','पछाडिको ढोका','rear11'),
 toggle('Diff lock','डिफ लक','lock11'),[L('Inspect','जाँच'),'inspect11()']]
 if(isWorld()&&!freight9())rows.push([L("Passenger feedback","यात्रु प्रतिक्रिया"),"ratings15()"]);if(isWorld()&&!freight9())rows.push([L('Tickets','टिकट'),'ledger11()'])
 if(!isWorld())rows.push([L('Rest 1 min','१ मिनेट आराम'),'rest11()'])
 return rows
}
function rest11(){
 if(abs(tr.v)>.2)return notice(L('Stop first','पहिले रोक्नुहोस्'))
 tr.clock+=60;tr.tired11=0;tr.heat11=35;tr.comfort=100;save();show('cabTools',false);notice(L('Rested','आराम पूरा'))
}
function flip11(k){
 if(abs(tr.v)>.2||tr.handling||tr.pump11>0)return notice(L('Stop first','पहिले रोक्नुहोस्'))
 tr[k]=!tr[k];cruise=false;tr.v=0;save();cabPanel()
}
function inspect11(){
 show('cabTools',false);pause()
 const r=tr
 grid(L('Inspection','सवारी जाँच'),modelName(modelID())+
 line(L('Brake temperature','ब्रेक तापक्रम'),Math.round(r.heat11)+' °C')+
 line(L('Gear wear / dirt','गियर घिसावट / धुलो'),Math.round(r.gearWear13||0)+'% / '+Math.round(100*(r.mud13||0))+'%')+
 line(L('Air / tyres','हावा / टायर'),Math.round(r.air)+'% / '+Math.round(r.tyre)+'%')+
 line(L('Fuel / damage','इन्धन / क्षति'),Math.round(r.fuel)+'% / '+Math.round(r.damage)+'%')+
 line(L('Fatigue','थकान'),Math.round(r.tired11)+'%')+
 line(L('Doors','ढोका'),r.rear11||r.door||r.right11?L('Open','खुला'):L('Closed','बन्द'))+
 line(L('Comfort','आराम'),Math.round(r.comfort)+'%'),[[L('Confirm inspection','जाँच पूरा'),'tr.checked11=true;save();resume()']])
}
function ledger11(){
 show('cabTools',false);pause()
 let r=tr,groups={}
 for(let [a,b,f] of r.manifest){let row=groups[a+'-'+b]??=[a,b,0,0];row[2]++;row[3]+=f}
 let d=Object.values(groups).map(([a,b,n,sum])=>line(stopName(a)+' → '+stopName(b)+' × '+n,money(sum))).join('')
 grid(L('Ticket collection','टिकट सङ्कलन'),d+line(L('Collected','जम्मा'),money(r.tickets)),[[L('Resume','जारी राख्नुहोस्'),'resume()']])
}
const choices11={wheel11:[.78,1,1.17],alpha11:[.55,.75,1],view11:[.85,1,1.24],trim11:[0,1,2],art11:[0,1,2],roof11:[0,1,2],lift11:[0,1,2],pipe11:[0,1,2]}
function cycle11(k){
 let a=choices11[k];state[k]=a[(a.indexOf(state[k])+1)%a.length]
 apply11();save()
 if(mode==='menu'){trim11();studio11()}else settings11()
}
function apply11(){
 document.documentElement.style.setProperty('--keys11',state.alpha11)
 $('dial').style.scale=String(state.wheel11*(state.layout.dial?.[2]||1))
}
function settings11(){
 let rows=[['wheel11','Wheel size','स्टेयरिङ आकार'],['alpha11','Button opacity','बटन स्पष्टता'],['view11','Chase distance','क्यामेरा दूरी']].map(([k,a,b])=>[L(a,b)+' · '+Math.round(state[k]*100)+'%',"adjust11('"+k+"')"])
 grid(L('Controls & compatibility','नियन्त्रण र अनुकूलता'),L('Pause → Move controls to reposition pedals. Compatibility changes restart the game.','पेडल सार्न पज मेनु प्रयोग गर्नुहोस्। अनुकूलता बदल्दा खेल पुनः खुल्छ।'),[...rows,
 [L('Compatibility','अनुकूलता')+' · '+(window.safe11?L('On','चालु'):L('Off','बन्द')),'safeMode11()'],[L('Back','फर्कनुहोस्'),'options()']])
}
function adjust11(k){
 let a=choices11[k];state[k]=a[(a.indexOf(state[k])+1)%a.length];apply11();save();settings11()
}
function safeMode11(){
 if(lesson)return notice(L('Finish practice first','पहिले अभ्यास सक्नुहोस्'))
 save();localStorage.yatraSafe11=window.safe11?'0':'1';location.reload()
}
function studio11(){
 const rows=[['trim11','Cab trim','भित्री सजावट',['Standard','Amber','Teal'],['सामान्य','सुनौलो','हरियो']],['art11','Artwork','चित्रकला',['Plain','Himal','Sunrise'],['सादा','हिमाल','सूर्योदय']],['roof11','Luggage','सामान',['None','Cases','Tarpaulin'],['छैन','झोला','त्रिपाल']],['lift11','Ride height','उचाइ',['Low','Standard','Raised'],['होचो','सामान्य','अग्लो']],['pipe11','Exhaust','साइलेन्सर',['Standard','Quiet','Sport'],['सामान्य','शान्त','स्पोर्ट']]]
 grid(L('Vehicle studio','सवारी सजावट'),modelName(modelID()),rows.map(([k,a,b,en,np])=>[L(a,b)+' · '+L(en,np)[state[k]],"cycle11('"+k+"')"]).concat([['Custom paint','paint17()'],[L('Destination board','गन्तव्य पाटी'),'sign11()'],[L('Logo, paint & horn','लोगो, रङ र हर्न'),'marks10()'],[L('Back','फर्कनुहोस्'),'hub10()']]))
}
function sign11(){
 grid(L('Destination board','गन्तव्य पाटी'),'<input maxlength="22" id="sign11" placeholder="यात्रा">',[[L('Save','सुरक्षित'),'state.wraps[modelID()].sign11=$("sign11").value.trim();trim11();save();studio11()'.replaceAll('"',"'")],[L('Cancel','रद्द'),'studio11()']])
 $('sign11').value=state.wraps[modelID()].sign11||''
}
let rankRoad11=new Map()
function priorities11(){
 rankRoad11.clear()
 for(let [i,a] of shuttles.entries()){
 if(!a.active)continue
 const e=a.e,dist=e.l*(a.sign>0?1-a.u:a.u),id=a.path?a.junction11:a.sign>0?e.b:e.a
 if(!a.path&&(dist>41||a.wait>0||red9(id,e)&&dist>14))continue
 let priority=a.path?-100:dist<14?-65:i===0?-40:dist
 if(!rankRoad11.has(id)||priority<rankRoad11.get(id).p)rankRoad11.set(id,{a,p:priority})
 }
}
function limit11(a,i,id,d,v){
 const first=rankRoad11.get(id)?.a
 a.block11=first&&first!==a&&d<39
 if(a.block11)v=min(v,max(0,(d-17)*.82))
 let em=shuttles[0]
 const behind=(a.u-em.u)*a.sign*a.e.l
 a.yield11=!!(i&&em.active&&a.e===em.e&&em.sign===a.sign&&behind>-12&&behind<65&&!a.e.narrow)
 if(a.yield11)v=min(v,4)
 if(i&&dist8(a.x,a.z,tr.x,-tr.s)<16&&a.speed<1&&abs(tr.v)<1&&tr.clock>(tr.horn11||7)){
 tone(315+i*4,.22,.045);tr.horn11=tr.clock+9
 }
 return v*(state.time===2||state.time===3&&cos(tr.clock*pi/180)<-.3?.78:1)
}
function police11(road){
 if(road.e.i!==12||abs(road.s-145)>35||road.d>9||tr.post11)return ''
 if(abs(tr.v)<.24){tr.post11=true;return L('Cleared','जाँच पूरा')}
 if(abs(road.s-145)<6&&tr.contract&&!tr.fee11){tr.fines+=120;tr.fee11=tr.post11=true;notice(L('Missed checkpoint · 120','जाँच छुट्यो · १२०'))}
 return L('Police check · stop','प्रहरी जाँच · रोक्नुहोस्')
}
// Translate remaining fixed interface strings only. Player inputs remain unchanged.
const np11={
 'Save manager':'सेभ व्यवस्थापन','Restore this profile?':'यो प्रोफाइल पुनर्स्थापना गर्ने?','Local to this installation and profile. Uninstalling deletes all copies.':'यो प्रोफाइल र उपकरणमा मात्र सुरक्षित रहन्छ। एप हटाउँदा सबै प्रतिलिपि मेटिन्छन्।','No checkpoint yet':'सुरक्षित प्रतिलिपि छैन','Create checkpoint':'प्रतिलिपि बनाउनुहोस्','Replace checkpoint':'प्रतिलिपि फेर्नुहोस्','Restore checkpoint':'प्रतिलिपि पुनर्स्थापना','Changes since this checkpoint will be replaced.':'प्रतिलिपि बनाएपछिका परिवर्तनहरू हट्नेछन्।','Restore and reload':'पुनर्स्थापना गरी खोल्नुहोस्','Cancel':'रद्द','Checkpoint saved.':'प्रतिलिपि सुरक्षित भयो।','Insufficient storage.':'ठाउँ पुगेन।','Checkpoint':'प्रतिलिपि',' shifts':' यात्रा','Back':'फर्कनुहोस्','Resume active job':'यात्रा जारी राख्नुहोस्','Company & hiring':'कम्पनी र नियुक्ति','Fleet dispatch':'सवारी व्यवस्थापन','Service history':'मर्मत विवरण','Driver awards':'चालक पुरस्कार','Fleet identity':'कम्पनीको पहिचान','Logo uses your company initials. Select a mark, then inspect the cab in Showroom.':'कम्पनीको सुरुका अक्षरबाट लोगो बन्छ। चिह्न छानी शोरुममा हेर्नुहोस्।','Staff earn per completed shift when available. Select a vehicle to assign rest or change your active vehicle.':'उपलब्ध चालकले हरेक यात्रापछि कमाउँछन्। आराम दिन वा सवारी फेर्न छान्नुहोस्।','No services yet. Stop at a station to repair or refuel.':'मर्मत विवरण छैन। मर्मत वा इन्धनका लागि सेवा केन्द्रमा रोक्नुहोस्।','First shift':'पहिलो यात्रा','Clean run':'त्रुटिरहित यात्रा','Fleet owner':'सवारी धनी','Highland driver':'पहाडी चालक','All seven tours':'सातै यात्रा','Clean jobs':'त्रुटिरहित काम','Daily · clean terminal job':'दैनिक त्रुटिरहित काम','No fines or fees and under 1% damage.':'शुल्क वा जरिवाना नलागेको र १% भन्दा कम क्षति।','Scenic pay bonus':'विशेष यात्रा बोनस','Learner':'सिकारु','Commercial':'व्यावसायिक','Mountain':'पहाडी',' licence':' अनुमतिपत्र',' clean':' त्रुटिरहित','Select & manage':'छान्नुहोस् र प्रबन्ध गर्नुहोस्','Dispatch driver':'चालक खटाउनुहोस्','Rest driver':'चालकलाई आराम','Resting':'आराम','Working':'कार्यरत','Unstaffed':'चालक छैन',' jobs':' यात्रा',' due':' बाँकी',' repair':' मर्मत',' refill':' इन्धन','Dealership':'शोरुम','Paint, plates & decals':'रङ, नम्बर र स्टिकर','Mark ·':'चिह्न ·','Roof ·':'छत ·','Horn ·':'हर्न ·','Standard':'सामान्य','Marker lights':'सानो बत्ती','Cargo rack':'सामान र्‍याक','Monogram':'अक्षर','Sun':'सूर्य','Other routes':'अन्य मार्ग','Fictional routes · serve every marked bay':'काल्पनिक मार्ग · हरेक चिह्नमा सेवा दिनुहोस्','gross pay':'कुल आम्दानी',
 'Kathmandu Ring Road':'काठमाडौं चक्रपथ','Thankot – Naubise':'थानकोट – नौबिसे','Prithvi Highway':'पृथ्वी राजमार्ग','Mugling – Narayanghat':'मुग्लिन – नारायणगढ','Pokhara Lakeside':'पोखरा लेकसाइड','North ridge diversion':'उत्तरी वैकल्पिक बाटो','Farm road':'खेत मार्ग','Urban loop':'सहरी चक्र','Narrow switchbacks':'साँघुरा घुम्ती','Village and river':'गाउँ र नदी','Rail crossing via freight yard':'माल गोदाम हुँदै रेल क्रसिङ','Suspension bridge':'झोलुङ्गे पुल','Landslide on direct road':'सिधा सडकमा पहिरो','Mud and livestock':'हिलो र चौपाया','Unreadable save. Loaded the latest valid data available.':'सेभ खुल्न सकेन। उपलब्ध पछिल्लो प्रतिलिपि खोलियो।'
}
const keys11=Object.keys(np11).sort((a,b)=>b.length-a.length)
function local11(){
 if(!state.ne)return
 const walk=document.createTreeWalker($('panel'),NodeFilter.SHOW_TEXT)
 while(walk.nextNode()){
 const n=walk.currentNode
 if(!/[A-Za-z]/.test(n.data))continue
 let t=n.data
 for(let k of keys11)if(t.includes(k))t=t.replaceAll(k,np11[k])
 if(n.data!==t)n.data=t
 }
}
function cache11(){
 if(!running9)return
 const active=modelID()
 let order=cache11.order??=[]
 order=order.filter(i=>i!==active);order.push(active)
 while(order.length>(window.safe11||state.eco?1:2)){
 const i=order.shift(),entry=custom9[i]
 if(!entry)continue
 for(let g of [entry.g,entry.dash]){
 g.removeFromParent()
 g.traverse(o=>{
 if(!o.isMesh)return
 o.geometry.dispose()
 if(o.material!==mat&&!o.material.userData.shared12){if(o.material.map&&o.material.map!==softShadow)o.material.map.dispose();o.material.dispose()}
 })
 }
 custom9[i]=null
 }
 cache11.order=order
}

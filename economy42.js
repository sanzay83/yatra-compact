// Fleet maintenance is separate from collision repairs and rental fees.
const wearNames42=[['Engine','इन्जिन'],['Tyres','टायर'],['Brakes','ब्रेक']]
const clean42=n=>Number.isFinite(n)?Math.max(0,n):0
const unit42=(x,a,b)=>Math.max(a,Math.min(b,x))
const usedWear42=[86,83,88]
function conditionPart42(s,i,n){
 const v=s.owned?.[i],x=v?.wear42?.[n]
 return Number.isFinite(x)?unit42(x,20,100):v?.used?usedWear42[n]:100
}
function condition42(s,i){return [conditionPart42(s,i,0),conditionPart42(s,i,1),conditionPart42(s,i,2)]}
function useWear42(s,i,r){return !!(s.owned?.[i]?.active&&r?.owner&&!r.rental41&&!r.lesson42&&(typeof lesson==='undefined'||!lesson))}
function maintTick42(s,i,r,metres,dt,throttle,braking){
 if(!useWear42(s,i,r)||!Number.isFinite(metres)||metres<=0||!Number.isFinite(dt)||dt<=0)return
 const v=s.owned[i]
 if(!Array.isArray(v.wear42)||v.wear42.length!==3||!v.wear42.every(Number.isFinite))v.wear42=condition42(s,i)
 const w=v.wear42,km=Math.min(metres,dt*90)/1000
 w[0]=Math.max(20,w[0]-km*(.17+(throttle?.18:0)+Math.max(0,clean42(r.temp)-95)*.008))
 w[1]=Math.max(20,w[1]-km*(.21+clean42(r.slip11)*.08))
 w[2]=Math.max(20,w[2]-km*(braking?.9:.055))
}
function engineFactor42(s,i,r){return useWear42(s,i,r)?1-(100-conditionPart42(s,i,0))*.003:1}
function tyreFactor42(s,i,r){return useWear42(s,i,r)?1-(100-conditionPart42(s,i,1))*.0022:1}
function brakeFactor42(s,i,r){return useWear42(s,i,r)?1-(100-conditionPart42(s,i,2))*.0032:1}
function serviceQuote42(s,i,id){
 if(!s.owned?.[i]||!Number.isInteger(id)||id< -1||id>2)return 0
 const w=condition42(s,i),scale=1+unit42(clean42(stickers[i])/180000,0,1)
 return w.reduce((n,v,j)=>n+((id<0||id===j)&&v<99.98?Math.ceil((100-v)*[12,10,9][j]*scale):0),0)
}
function payService42(s,i,part){
 const cost=serviceQuote42(s,i,part)
 if(!cost||s.trip||!Number.isFinite(s.cash)||s.cash<cost)return 0
 const v=s.owned[i],w=condition42(s,i)
 for(let j=0;j<3;j++)if(part<0||part===j)w[j]=100
 v.wear42=w;s.cash-=cost
 s.maintenanceTotal42=clean42(s.maintenanceTotal42)+cost
 return cost
}
function maintenance42(i=modelID()){
 const v=state.owned?.[i],w=condition42(state,i)
 if(!v)return grid(L('Maintenance','मर्मत'),L('Rental maintenance is included in the hire fee. Choose an owned vehicle to book service.','भाडाको सवारीको मर्मत भाडामै समावेश छ। आफ्नो सवारी छानी मर्मत गर्नुहोस्।'),[[L('Back','फर्कनुहोस्'),'garage35()']])
 const jobs=[0,1,2,-1].filter(j=>mode==='menu'&&!state.trip&&serviceQuote42(state,i,j)>0)
 grid(L('Maintenance','मर्मत'),modelName(i)+w.map((v,j)=>line(L(...wearNames42[j]),Math.floor(v+.0001)+'%')).join('')+
 '<p>'+L('Wear reduces power, grip and braking. Service restores the selected parts.','घिसावटले शक्ति, पकड र ब्रेक घटाउँछ। मर्मतले छानेका भाग सुधार्छ।')+'</p>'+
 line(L('Lifetime servicing cost','कुल मर्मत खर्च'),money(state.maintenanceTotal42||0)),[
 ...jobs.map(j=>[(j<0?L('Full service','पूर्ण मर्मत'):L('Service ','मर्मत ')+L(...wearNames42[j]))+' · '+money(serviceQuote42(state,i,j)),'maintenanceConfirm42('+i+','+j+')']),
 [L('Back','फर्कनुहोस्'),'garage35()']])
}
function maintenanceConfirm42(i,j){
 const q=serviceQuote42(state,i,j)
 if(mode!=='menu'||!q||state.trip)return maintenance42(i)
 grid(L('Confirm service','मर्मत पक्का गर्नुहोस्'),modelName(i)+line(L('Cost today','आजको खर्च'),money(q))+line(L('Balance after service','मर्मतपछिको मौज्दात'),money(state.cash-q)),[
 ...(state.cash>=q?[[L('Pay for service','मर्मत तिर्नुहोस्'),'maintenancePay42('+i+','+j+')']]:[]),[L('Back','फर्कनुहोस्'),'maintenance42('+i+')']])
}
function maintenancePay42(i,j){
 if(mode!=='menu')return
 if(payService42(state,i,j)){save();refresh()}
 maintenance42(i)
}
const licenceNames42=[['Novice','सुरुआती'],['Commercial','व्यावसायिक'],['Professional','उन्नत']]
function licenceStats42(s){
 const rep=Number.isFinite(s.rep)?unit42(s.rep,0,100):75
 // Existing clean customers count as licence credit on 3.6.3 saves.
 const old=['taxi','freight','passenger'].reduce((n,k)=>n+clean42(s.customers35?.[k]),0)
 const jobs=Math.floor(Math.max(old,clean42(s.licenceJobs42)))
 const tier=jobs>=10&&rep>=78?2:jobs>=4&&rep>=65?1:0
 return {rep,jobs,tier}
}
function creditLicence42(s,r,isLesson){
 if(isLesson||r.free||!r.contract||clean42(r.fines)>0||clean42(r.damage)>5)return false
 s.licenceJobs42=licenceStats42(s).jobs+1
 return true
}
function premiumRoutes42(tier,origin){
 return (tier===2?[4,8,10,22,23,24,28,29]:tier===1?[6,14,20,21,25,27]:[]).filter(x=>x!==origin&&lots[x])
}
function premiumQuote42(s,origin,goal){
 const tier=licenceStats42(s).tier
 if(!tier||!Number.isInteger(origin)||!lots[origin]||!premiumRoutes42(tier,origin).includes(goal))return null
 const c=quote9(origin,goal)
 return {...c,gross:Math.round(c.gross*(tier===2?1.35:1.20)),premium42:tier}
}
function premiumBoard42(){
 if(state.trip||!canDrive41()||taxi22(modelID())||reserved24(modelID()))return work35()
 const {tier}=licenceStats42(state),origin=state.base9||0
 if(!tier)return licenceMenu42()
 grid(L('Premium terminal contracts','उच्च टर्मिनल सम्झौता'),line(L('Licence','अनुमतिपत्र'),L(...licenceNames42[tier]))+line(L('Pickup','सुरु'),stopName(origin)),[
 ...premiumRoutes42(tier,origin).map(goal=>[stopName(goal)+' · '+money(premiumQuote42(state,origin,goal).gross),'premiumOffer42('+origin+','+goal+')']),[L('Back','फर्कनुहोस्'),'work35()']])
}
function premiumOffer42(a,b){
 if(state.trip||!canDrive41()||taxi22(modelID())||reserved24(modelID()))return work35()
 const c=premiumQuote42(state,a,b)
 if(!c)return licenceMenu42()
 grid(L('Premium contract','उच्च सम्झौता'),line(L('Pickup','सुरु'),stopName(a))+line(L('Destination','गन्तव्य'),stopName(b))+
 line(L('Gross pay','कुल आय'),money(c.gross))+line(L('Distance','दूरी'),(c.distance/1000).toFixed(1)+' km'),[
 [L('Accept shift','काम लिनुहोस्'),'acceptPremium42('+a+','+b+')'],[L('Back','फर्कनुहोस्'),'premiumBoard42()']])
}
function acceptPremium42(a,b){
 if(state.trip||mode!=='menu'||!canDrive41()||taxi22(modelID())||reserved24(modelID()))return
 const c=premiumQuote42(state,a,b)
 if(c)accept9(a,b,c)
}
function licenceMenu42(){
 const {tier,jobs,rep}=licenceStats42(state)
 grid(L('Licence & reputation','अनुमतिपत्र र प्रतिष्ठा'),line(L('Licence','अनुमतिपत्र'),L(...licenceNames42[tier]))+
 line(L('Reputation','प्रतिष्ठा'),Math.round(rep)+'/100')+line(L('Clean paid contracts','जरिवाना बिनाका सम्झौता'),jobs)+
 (tier<2?line(L('Next licence','अर्को अनुमतिपत्र'),L(...licenceNames42[tier+1]))+line(L('Clean contracts remaining','बाँकी सफल सम्झौता'),Math.max(0,(tier===1?10:4)-jobs))+line(L('Required reputation','चाहिने प्रतिष्ठा'),(tier===1?78:65)+'/100'):line(L('Elite safety badge','उत्कृष्ट सुरक्षा पदक'),jobs>=20&&rep>=85?'✓':Math.min(jobs,20)+'/20 · '+Math.round(rep)+'/85'))+
 '<p>'+L('Commercial: 4 clean contracts and 65 reputation. Professional: 10 and 78. Higher licences open better-paid terminal contracts. Rentals and starter work never require an advanced licence.','व्यावसायिक: ४ सफल सम्झौता र ६५ प्रतिष्ठा। उन्नत: १० र ७८। उच्च अनुमतिपत्रले राम्रो आम्दानीका टर्मिनल सम्झौता खोल्छ। भाडा र सुरुआती काममा यो चाहिँदैन।')+'</p>',[[L('Back','फर्कनुहोस्'),'driver35()']])
}

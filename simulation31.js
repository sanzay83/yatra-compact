// Fictional operating costs. Settle a job and its fleet incentive only once.
const companyPlans31=['Standard','Punctual service','Careful handling','Fleet contracts']
function office31(){
 const list=state.owned.filter(Boolean),plan=state.plan31||0
 const tip=['Existing fares and operating costs.','Finish within the time budget for an 8% bonus. Late dispatch costs NPR 45.','Keep service at 92 or better without fines or damage for a 10% bonus. A missed target costs NPR 60.','Available hired drivers earn an extra 12% after loan deductions. Dispatch costs NPR 90 per shift.'][plan]
 const detail=line('Shifts',state.done)+line('Fleet',list.length+' vehicles · '+list.filter(v=>v.driver&&!v.off10).length+' on duty')+line('Balance',money(state.cash))+line('Plan earnings',money(state.bonus31||0))+line('Last service',state.log[0]?.detail?.service31!=null?state.log[0].detail.service31+'/100':'—')
 grid(L('Fleet office','यातायात कम्पनी'),detail+(state.firm?tip:'Register a company to select a contract plan.'),[
 [state.firm?'Vehicles & hiring':'Register company','company()'],
 ...(state.firm&&!state.trip?[['Plan · '+companyPlans31[plan],"setting31('plan31',4,office31)"]]:[]),
 ['Company ledger','ledger26()'],['Back','centre31()']])
}
function comfort31(r,dt,v){
 const freight=freight9(),lateral=v*abs(r.yawRate||r.steer*v*.046)
 if(!freight)samplePassenger38(r,dt,v);
 const harsh=r.acc13< -4.36&&v>3,turning=lateral>4.4,dirty=r.mud13>.8
 const impact=r.damage>(r.lastDamage31??0)+.5
 r.lastDamage31=r.damage
 const loss=dt*((harsh?3.9:0)+(turning?2.8:0)+(dirty&&!freight?.27:0))+(impact?5:0)
 r.care31=clamp((r.care31??100)-loss,0,100)
 if(loss>0)r.issue31=impact?1:harsh?2:turning?3:4
 if(!freight&&loss>0&&r.clock>=(r.speak31||0)&&((r.care31<96&&r.issue31)||impact)){
  r.speak31=r.clock+19
  notice(L(['','Passenger · Please watch the road','Passenger · Brake more gently','Passenger · Slow down on bends','Passenger · Please wash the car'][r.issue31],['','यात्रु · बाटो हेर्नुहोस्','यात्रु · बिस्तारै ब्रेक लगाउनुहोस्','यात्रु · मोडमा बिस्तारै चलाउनुहोस्','यात्रु · गाडी धुनुहोस्'][r.issue31]))
 }
}
function settle31(r,d){
 const plan=state.firm?state.plan31||0:0
 const score=d.service31=clamp(Math.round(min(r.care31??100,r.comfort??100)-r.damage*.39-(r.fines?4:0)),0,100)
 d.issue31=r.issue31||0
 if(!freight9())d.stars11=clamp(Math.round(score/20),1,5)
 const clean=score>=92&&!r.fines&&!r.damage
 const deadline=r.contract?.deadline11||67+(r.contract?.distance||endpoint())/5+14*(r.contract?.order.length||0)
 const onTime=(r.clock-(r.start31||0))<=deadline
 d.plan31=plan
 const diff=d.adjust31=plan===1?onTime?Math.round(.08*r.gross):-45:plan===2?clean?Math.round(.10*r.gross):-60:plan===3?Math.round(d.staff*.12)-90:0
 state.bonus31=(state.bonus31||0)+diff
 d.extra+=diff
 return diff
}
function statement31(d){
 if(d.service31==null)return ''
 let s=line('Service',d.service31+'/100')
 if(d.timing32!=null)s+=line('On-time stops',d.timing32+' · '+money(d.reward32))
 if(d.claim32)s+=line('Claim filed','Insurance credit included')
 if(d.issue31)s+=line('Feedback',['','Impact','Hard braking','Cornering','Cleanliness'][d.issue31])
 if(d.plan31)s+=line(companyPlans31[d.plan31],money(d.adjust31))
 return s
}
function quote31(c,k){
 const airport=[first27+15,15].includes(c.origin)||[first27+15,15].includes(c.goal)
 const rain=[1,4].includes(state.weather)
 const pressure=(k*7+Math.floor(Date.now()/90000)+c.origin)%9
 c.surge31=1+(airport?.09:0)+(rain?.12:0)+(pressure>5?.13:0)
 const diff=Math.round(c.gross*(c.surge31-1)/10)*10
 c.gross+=diff;c.limit+=diff
 c.expires31=Date.now()+90000+10000*(k%3)
 return c
}
function stale31(c){
 if(!c?.expires31||Date.now()<c.expires31)return false
 grid('Request expired','The rider found a different vehicle.',[['New requests',c.air28?'airport28()':'rides21(true)'],['Back','back22()']]);return true
}
function fuelStop31(n){
 if(!atPump()||abs(tr.v)>.16||tr.handling||tr.pump11||tr.repair31)return
 const add=min(n,100-tr.fuel)
 if(add<.01){notice('Already full');return}
 tr.add31=add;tr.repair31=1.9+add*.049;tr.v=0;cruise=false;keys={};save();resume()
}
function emergency31(){
 const r=tr,at=atPump(),ev=[8,13,23].includes(modelID())
 const idle=abs(r.v)<.16&&!r.handling&&!r.repair31&&!r.pump11&&!boarding&&!r.rinse17
 const fault=r.damage>=85?'Collision damage':r.fuel<=0?'Empty':r.gearWear13>=85?'Clutch':r.temp>=108?'Cooling':r.flat?'Puncture':r.failed?'Powertrain':'None'
 const rows=[]
 if(idle&&!lesson){
 if(at){
  rows.push([ev?'Charge station':'Fuel station','stationOpen45()'],[ev?'Combined charge & repair':'Combined fill & repair','pump11()'],['Wash vehicle','wash17();resume()'])
 }
 if(r.damage>0||r.flat||r.tyre<45||r.failed||r.temp>100||r.fuel<10||r.gearWear13>15){
  rows.push(['Call technician · NPR 180','call31()'])
 }
 }
 rows.push(['Accidents & claims','reports32()'],['Resume','resume()'])
 grid(L('Roadside support','बाटोमा सहायता'),line('Fault',fault)+line(ev?'Charge':'Fuel',Math.round(r.fuel)+'%')+line('Damage',Math.round(r.damage)+'%')+line('Road dirt',Math.round((r.mud13||0)*100)+'%')+line('Service',Math.round(r.care31??100)+'/100')+line('Mass',Math.round(r.mass13||mass13[modelID()][0])+' kg')+(idle?(at?'Fuel and energy costs settle with owner jobs.':'Park at a terminal or pump for washing and refills.'):'Stop completely and finish any service first.'),rows)
}
function call31(){
 const r=tr
 if(r.repair31||abs(r.v)>.21||r.handling||boarding||r.pump11||lesson)return
 if(state.cash<180)return grid('Roadside support','Insufficient balance. Recovery is still available.',[['Back','resume()']])
 state.cash-=180;r.v=0;r.repair31=6;cruise=false;keys={};save();resume()
}
function roadsideTick31(dt){
 const r=tr
 if(r.repair31>0){
  r.v=0;r.repair31=max(0,r.repair31-dt);r.clock+=dt
  if(!r.repair31){
   if(r.add31){r.replenished+=r.add31;r.fuel=min(100,r.fuel+r.add31);r.add31=0;if(r.damage<85&&r.gearWear13<85)r.failed=false}
   else{
    const amount=max(0,10-r.fuel)
    r.fuel+=amount;r.replenished+=amount;r.fixed+=max(0,r.damage-12);r.damage=min(12,r.damage)
    r.tyre=max(78,r.tyre);r.flat=false;r.gearWear13=0;r.temp=71;r.heat11=42;r.failed=false;r.engine=true;r.fade17=false;r.air=100
   }
   save();notice(L('Service complete','सेवा पूरा भयो'))
  }
  return true
 }
 if(!r.failed&&!lesson&&(r.damage>=85||r.gearWear13>=85||r.fuel<=0)){
  r.failed=true;r.engine=false;cruise=false;notice(L('Breakdown · Pause for support','गाडी बिग्रियो · सहायता लिन रोक्नुहोस्'))
 }
 return false
}
function serviceHud31(){
 const r=tr
 if(r.repair31>0||r.rinse17>0){
  $('dest').textContent=(r.rinse17?'Washing':r.add31?'Refilling':'Repairing')+' · '+Math.ceil(r.repair31||r.rinse17)+' s'
  show('service',false);show('action',false)
 }else if(r.failed)$('dest').textContent=L('Pause → Roadside support','रोक्नुहोस् → बाटोमा सहायता')
}
function fuelKiosk31(c,l){
 if(l.num%5&&![0,7,15,18,27].includes(l.num))return
 const a=l.yaw27
 for(let b of [-1,1]){
  const delta=(short30?11.4:18.4)*b
  const x=l.x+delta*cos(a),z=l.z-delta*sin(a),y=ground8(x,z)
  if(!open31(c,[x,y,z],4.3))continue
  const at=(u,h,v)=>[x+u*cos(a)+v*sin(a),y+h,z-u*sin(a)+v*cos(a)]
  const B=(col,u,h,v,w,H,d)=>box(col,...at(u,h,v),w,H,d,0,a)
  B(0xe3e2cc,0,4.79,0,5.46,.36,6.68);B(0xa43225,0,4.96,0,5.48,.18,6.72)
  tag28(c.g,'इन्धन   •   EV',5.4,.97,...at(-b*2.76,4.74,0),'#155458',a-b*pi/2)
  B(0x919393,0,.14,0,1.68,.29,5.39)
  for(const k of [-1,1]){
   B(0xbdb7af,.39*b,2.29,k*1.92,.19,4.8,.22)
   B(0xd8ddd5,0,1.09,k,1.16,1.86,.94)
   B(k<0?0xbc3a2d:0x258263,0,.66,k,1.18,.87,.98)
   B(0x233534,-.6*b,1.61,k,.09,.43,.66)
   // Pump display, card reader, protective bumper and hose inside the existing island.
   B(0x102628,-.66*b,1.66,k,.025,.20,.46)
   B(0xa7cc9a,-.685*b,1.69,k,.015,.10,.32)
   B(0x6b777a,-.654*b,1.41,k+.20,.03,.19,.17)
   for(let n=0;n<3;n++)B(0xd5d8c8,-.674*b,1.40+n*.047,k+.20,.012,.014,.083)
   B(0x181c20,-.65*b,1.26,k-.30,.12,.36,.11)
   const hose=[];for(let n=0;n<=8;n++){const t=n/8;hose.push(at(-.64*b,1.28-1.03*Math.sin(t*pi),k-.33+.61*t))}
   for(let n=0;n<8;n++)line16(0x151b1e,hose[n],hose[n+1],.037)
   B(0x8e9696,-.68*b,.285,k,.10,.09,.87)
   B(0x394247,0,4.56,k*2,4.95,.075,.12)
   c.glow.push([0xfdf4d4,...at(0,4.54,k*2),3.06,.07,.76,0,a])
  }
  c.blocks.push({x,z,w:abs(cos(a))*.84+abs(sin(a))*2.7,d:abs(sin(a))*.84+abs(cos(a))*2.7,special29:true,poly29:[[-.84,-2.7],[.84,-2.7],[.84,2.7],[-.84,2.7]].map(([u,v])=>{let [X,,Z]=at(u,0,v);return [X,Z]})})
  c.station31=(c.station31||0)+1;break
 }
}

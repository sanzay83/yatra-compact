// Optional advanced drivetrain, bounded simulations rather than a vehicle engineering model.
// Existing engine/tyre/brake systems remain authoritative; all tuning is relative.
const d48clip=(v,a,b)=>Math.max(a,Math.min(b,v))
const d48num=(v,d=0)=>Number.isFinite(v)?v:d
const d48approach=(a,b,dt,rate)=>a+(b-a)*(1-Math.exp(-d48clip(dt,0,.2)*rate))
const d48active=()=>!lesson&&!state.assist33&&state.drive48!==false
function tune48(id){
 const entry=state.tune48?.[id]
 return {pressure:Array.from({length:4},(_,i)=>d48clip(d48num(entry?.pressure?.[i],100),65,120)),
 spring:d48clip(Math.round(d48num(entry?.spring,1)),0,2),height:d48clip(Math.round(d48num(entry?.height,1)),0,2),clutch:d48clip(Math.round(d48num(entry?.clutch,1)),0,2)}
}
function patchGrip48(pressure,patch,weight){
 // At each wheel pressure and a transient road depression reduce the contact
 // patch's grip. The wheel must share the axle's weight with its partner.
 return d48clip((1-Math.abs(pressure-100)*.0065)*(1-Math.min(.40,Math.abs(patch)*2.6))*d48clip(weight,0,1),.025,.98)
}
function axleGrip48(tuning,patches,front,side,heavy,locked){
 front=d48clip(front,.25,.75)
 side=d48clip(side,-.14,.14)
 const weights=[front*(.5-side),front*(.5+side),(1-front)*(.5-side),(1-front)*(.5+side)]
 const capacity=weights.map((weight,i)=>patchGrip48(tuning.pressure[i],d48num(patches?.[i]),weight))
 const neutral=weights.reduce((a,b)=>a+b,0)
 const brake=d48clip(capacity.reduce((a,b)=>a+b,0)/neutral,.57,1)
 const n=heavy?2:0
 const axle=weights[n]+weights[n+1]
 // Open differential is constrained by the weaker wheel. Locked low-speed
 // differential can use the stronger side too; never creates extra grip.
 const drive=(locked?capacity[n]+capacity[n+1]:2*Math.min(capacity[n],capacity[n+1]))/axle
 return {drive:d48clip(drive,.43,1),brake,patches:capacity.map((v,i)=>d48clip(v/weights[i],0,1))}
}
function rpmModel48({ev,heavy,speed,top,gear,reverse,manual,clutch,throttle}){
 if(ev)return speed<.03?0:d48clip(speed/top*8500,0,8500)
 const idle=heavy?670:820,limit=heavy?2700:5200
 const ratios=[0,.24,.40,.57,.73,.88,1]
 const selected=d48clip(Math.round(gear),0,6)
 const cap=reverse?(heavy?3.45:4.65):Math.max(1,top*ratios[selected])
 const free=idle+throttle*(limit-idle)*.73
 const road=idle+d48clip(speed/cap,0,1.15)*(limit-idle)*.87
 const linked=!reverse&&!selected?0:manual?d48clip(clutch,0,1):1
 return d48clip(free*(1-linked)+road*linked,idle*.65,limit*1.05)
}
function powerCurve48(rpm,heavy,ev){
 if(ev)return d48clip(1.06-rpm/8500*.27,.80,1.06)
 // broad diesel torque plateau vs higher-rev petrol torque curve
 const centre=heavy?1450:3250,spread=heavy?1520:3900
 return d48clip(1.035-.30*((rpm-centre)/spread)**2,.79,1.035)
}
function drivetrainTelemetry48(r,q,grade,spd,th,dt){
 const id=modelID(),heavy=heavy17(),ev=electric42(id),tuning=tune48(id)
 const side=d48clip(d48num(r.side33)*.012, -.10,.10)
 const axle=axleGrip48(tuning,r.patch48,d48num(r.front13,.52),side,heavy,!!(r.lock11&&spd<6&&(r.loose11||(r.patch48&&Math.max(...r.patch48)-Math.min(...r.patch48)>.04))))
 // Smooth contact transitions so the steering and throttle don't abruptly jerk.
 r.traction48=d48approach(d48num(r.traction48,1),axle.drive,dt,8)
 r.brakeGrip48=d48approach(d48num(r.brakeGrip48,1),axle.brake,dt,8)
 r.wheelGrip48=axle.patches
 const revving=(keys.gas||padGas||cruise)&&r.engine&&!keys.brake&&!padBrake
 const input=revving?d48clip(cruise?1:padGas?padLevel9[0]:pedals9.gas,0,1):0
 let gear=state.gears?r.gear:d48num(r.autoGear48,1)
 if(!state.gears&&!r.rev){
  // Hysteresis and short shift delay avoid gear hunting at the threshold.
  gear=d48clip(Math.round(gear),1,6)
  r.shift48=Math.max(0,d48num(r.shift48)-dt)
  const cap=q.top*[0,.24,.40,.57,.73,.88,1][gear]
  const lower=q.top*[0,.24,.40,.57,.73,.88,1][Math.max(1,gear-1)]
  if(!r.shift48){
   if(gear<6&&spd>cap*(input>.65?.94:.81)){gear++;r.shift48=.26}
   else if(gear>1&&spd<lower*(input>.75?.78:.58)){gear--;r.shift48=.26}
  }
  r.autoGear48=gear
 }
 const rpm=r.engine?rpmModel48({ev,heavy,speed:spd,top:q.top,gear,reverse:r.rev,manual:state.gears===2,clutch:keys.clutch?0:d48num(r.bite13,1),throttle:input}):0
 r.rpm48=d48approach(d48num(r.rpm48,rpm),rpm,dt,5.5)
 r.engineLoad48=(th?input:input*.23)*d48clip(.68+.64*load26(r)+Math.max(0,grade)*2,.45,1.25)
 return {heavy,ev,tuning,rpm:r.rpm48,gear,input}
}
function faultModel48(b,dt){
 const d=d48clip(dt,0,.2),engine=!!b.engine
 const battery=d48clip(d48num(b.battery,100)+d*(engine?.35:-(.022+(b.lights?.15:0)+(b.wipers?.045:0))),0,100)
 const thermal=d48clip(d48num(b.thermal)+d*(engine&&b.temp>103?(b.temp-102)/14:-.19),0,200)
 const punctureRisk=d48clip(d48num(b.punctureRisk)+d*(b.speed>9&&b.tyre<38&&b.patch>.04?(b.speed/12)*(b.patch/.06)*.9*(1+(38-b.tyre)/28):-.015),0,12)
 return {battery,thermal,punctureRisk,puncture:punctureRisk>=10,hot:thermal>18}
}
function faultTick48(r,t,spd,dt){
 const patch=Array.isArray(r.patch48)?Math.max(0,...r.patch48.slice(0,4).map(x=>Math.abs(d48num(x)))):0
 const ev=t.ev,lights=typeof beams==='number'?beams!==2:(state.time===2)
 const fault=faultModel48({battery:r.battery48,thermal:r.thermal48,punctureRisk:r.puncture48,engine:r.engine,
  lights:!ev&&lights,wipers:typeof wipe==='number'&&wipe>0,tyre:r.tyre,temp:r.temp,speed:spd,patch},dt)
 r.battery48=fault.battery;r.thermal48=fault.thermal;r.puncture48=fault.punctureRisk
 if(!r.engine&&fault.battery<12&&!r.batteryWarn48&&!ev){
  notice(L('Starter battery low · use roadside support','ब्याट्री कमजोर · सडक सहायता'));r.batteryWarn48=true
 }else if(fault.battery>20)r.batteryWarn48=false
 if(fault.puncture&&!r.flat){
  r.flat=true;r.puncture48=0;cruise=false
  notice(L('Pothole puncture · stop safely to fit spare','टायर पन्चर · सुरक्षित रोकेर फेर्नुहोस्'))
 }
 if(fault.hot&&r.temp>109&&r.engine&&!r.hotWarn48&&!ev){
  r.hotWarn48=true;notice(L('Sustained engine heat · reduce load and throttle','इन्जिन तात्यो · भार र गति घटाउनुहोस्'))
 }else if(r.temp<95){r.hotWarn48=false}
}
function driveTick48(r,q,grade,spd,th,accel,dt){
 if(!d48active()){r.traction48=r.brakeGrip48=1;return accel}
 const t=drivetrainTelemetry48(r,q,grade,spd,th,dt)
 // A clutch dump can stall a manual combustion engine; automatic, sequential,
 // neutral, engine-off and electric vehicles are expressly excluded.
 if(state.gears===2&&r.engine&&!t.ev&&r.gear>0&&!r.rev){
  if(keys.clutch)r.clutchArmed48=true
  if(r.clutchArmed48&&!keys.clutch&&spd<.12&&r.bite13>.82&&t.input<.16&&(keys.brake||padBrake||r.hand))r.stall48=d48num(r.stall48)+dt
  else r.stall48=0
  if(r.stall48>.62){r.engine=false;cruise=false;r.stall48=0;r.clutchArmed48=false;notice(L('Clutch stall · hold clutch and restart','क्लचले इन्जिन बन्द · क्लच थिचेर सुरु गर्नुहोस्'));return 0}
  if(spd>.9||t.input>.22)r.clutchArmed48=false
 }else{r.clutchArmed48=false;r.stall48=0}
 if(typeof thermalLoad50==="function")thermalLoad50(r,t,grade,spd,dt)
 faultTick48(r,t,spd,dt)
 const wheelspin=th&&r.loose11&&t.input>.5&&r.traction48<.88
 r.spin48=wheelspin&&state.tcs48===false
 r.tcsActive48=wheelspin&&state.tcs48!==false
 // TCS prevents wasting torque on spin; no extra peak grip than the contact
 // constraints. Automatic mode retains a near-stock standstill response.
 const traction=r.spin48?.82:r.tcsActive48?.98:1
 const engineCurve=powerCurve48(t.rpm,t.heavy,t.ev)
 const overheat=d48clip(1-Math.max(0,d48num(r.thermal48)-18)*.002,.84,1)
 const launch=spd<1.5&&!state.gears?Math.max(.98,engineCurve):engineCurve
 const shift=!state.gears&&r.shift48>0?.86:1
 return Math.max(0,accel*traction*launch*overheat*shift)
}
function driveCoast48(r,value,spd){
 if(!d48active()||!r.engine||keys.clutch||r.rev||!r.gear&&state.gears||spd<2)return value
 const t=heavy17(),ev=electric42(modelID()),rpm=d48num(r.rpm48)
 const fraction=d48clip(rpm/(ev?8500:t?2700:5200),0,1)
 // Engine braking is stronger at high RPM/low gear. EV uses existing
 // regeneration accounting; no additional energy is created.
 return value*(1+(retarder?.14:.10)*fraction)
}
function engineRev48(r){
 return d48active()&&Number.isFinite(r.rpm48)&&r.rpm48>=0?r.rpm48:null
}
function revLimit48(){return !d48active()?3000:electric42(modelID())?9000:heavy17()?3000:5500}
function steerWind48(r,input,spd){
 if(!d48active()||!heavy17()||spd<5)return input
 const exposed=(r.loaded?.91:1)*d48clip((spd-5)/18,0,1)
 const windy=state.weather===4?1:state.weather===3?.55:.17
 const gust=Math.sin(r.clock*.39+r.s*.009)+.35*Math.sin(r.clock*.91+r.x*.034)
 return d48clip(input+gust*.031*windy*exposed,-1,1)
}
function starterOK48(r){
 if(!d48active()||electric42(modelID()))return true
 if(d48num(r.battery48,100)<8){
  notice(L('Starter battery empty · roadside jump start','ब्याट्री सकियो · जम्प स्टार्ट'));return false
 }
 r.battery48=Math.max(0,d48num(r.battery48,100)-1.15)
 return true
}
function reservoir48(r,dt,p){
 // Model front/rear independent reservoirs. Existing single air gauge is the
 // arithmetic mean, and external service/refill remains recognized.
 const air=d48clip(d48num(r.air,100),0,100),old=d48clip(d48num(r.line17),0,1)
 const snapshot=d48num(r.lastAir48,air)
 let f=d48num(r.airFront48,air),b=d48num(r.airRear48,air)
 if(Math.abs(air-snapshot)>.75)f=b=air
 const line=d48approach(old,p,dt,p>old?10.5:16)
 const cost=Math.max(0,line-old)*15.4
 const fill=dt*((r.engine?6.1:0)-p*5.8)
 const leak=dt*Math.max(0,d48num(r.damage)-55)*.014
 f=d48clip(f-cost*.91+fill-leak*.8,0,100)
 b=d48clip(b-cost*1.09+fill*(r.engine?1.005:1)-leak*1.2,0,100)
 r.airFront48=f;r.airRear48=b;r.line17=line
 r.air=r.lastAir48=(f+b)/2
}
function serviceBrakeGrip48(r){
 return !d48active()?1:d48clip(d48num(r.brakeGrip48,1),.57,1)
}
function driveSetup48(){
 const r=tr,id=modelID(),t=tune48(id)
 const labels=['Front left','Front right','Rear left','Rear right']
 const rows=[
  ['Advanced driving · '+(state.drive48===false?'OFF':'ON'),'state.drive48=state.drive48===false;save();driveSetup48()'],
  ['Traction control · '+(state.tcs48===false?'OFF':'ON'),'state.tcs48=state.tcs48===false;save();driveSetup48()'],
  ['Suspension · '+['Soft','Standard','Firm'][t.spring],'driveTune48(-1,1)'],
  ['Clutch release · '+['Gentle hill start','Normal','Quick'][t.clutch],'driveTune48(-3,1)'],
  ...(heavy17()?[['Air ride · '+['Low','Normal','Raised'][t.height],'driveTune48(-4,1)']]:[]),
  ...labels.map((label,i)=>[label+' tyre · '+Math.round(t.pressure[i])+'% of recommendation','driveTune48('+i+',10)']),
  ['Reset tyres and suspension','driveTune48(-2,0)']
 ]
 if(r&&mode!=='menu'){
  rows.push(['Differential lock · '+(r.lock11?'ON':'OFF'),'driveDiff48()'])
  if(!r.engine&&d48num(r.battery48,100)<20&&!electric42(id))rows.push(['Roadside jump start · '+(atPump()?'Free at service bay':'NPR 150'),'jumpStart48()'])
 }
 rows.push(['Back','console22()'])
 let details='Tyre pressure is % of recommended pressure, not PSI. Four contact patches and spring presets change simulated grip and ride; adjust only while stopped.'
 if(r&&mode!=='menu')details+='<br>'+driveStatus48(r)
 grid('Drivetrain settings',details,rows)
}
function driveTune48(i,amount){
 if(mode!=='menu'&&(!tr||Math.abs(tr.v)>.2))return notice('Stop before tuning')
 const id=modelID(),t=tune48(id)
 if(i===-2){t.pressure=[100,100,100,100];t.spring=1;t.height=1;t.clutch=1}
 else if(i===-1)t.spring=(t.spring+amount)%3
 else if(i===-3)t.clutch=(t.clutch+amount)%3
 else if(i===-4)t.height=(t.height+amount)%3
 else if(i>=0&&i<4)t.pressure[i]=t.pressure[i]>=120?70:Math.min(120,t.pressure[i]+amount)
 if(!state.tune48||typeof state.tune48!=='object'||Array.isArray(state.tune48))state.tune48={};state.tune48[id]=t;save();driveSetup48()
}
function driveDiff48(){
 if(!tr||Math.abs(tr.v)>.2)return notice('Stop before changing differential lock')
 tr.lock11=!tr.lock11;save();driveSetup48()
}
function jumpStart48(){
 if(!tr||lesson||Math.abs(tr.v)>.2||!tr.hand||tr.engine||d48num(tr.battery48,100)>=20)return notice('Stop and apply the parking brake first')
 const cost=atPump()?0:150
 if(state.cash<cost)return notice('Not enough cash for roadside jump start. Recovery or ending shift remains available.')
 state.cash-=cost;tr.battery48=24;tr.batteryWarn48=false;save();driveSetup48()
}
function driveStatus48(r){
 const rpm=Math.round(d48num(r.rpm48)),press=Math.round(d48num(r.battery48,100))
 const summary='RPM '+rpm+' · Battery '+press+'%'+(r.tcsActive48?' · TCS':r.spin48?' · Wheel slip':'')
 const wheels=Array.isArray(r.wheelGrip48)?r.wheelGrip48.map(v=>Math.round(v*100)+'%').join(' / '):'–'
 return summary+'<br>Tyre grip FL / FR / RL / RR: '+wheels+(heavy17()?'<br>Air front / rear: '+Math.round(d48num(r.airFront48,r.air))+' / '+Math.round(d48num(r.airRear48,r.air))+'%':'')+(typeof driveDetail50==='function'?driveDetail50(r):'')
}
function driveHUD48(r){
 if(!r||!d48active()||mode!=='drive'||walking||photo)return
 const dest=$('grip33')
 if(!dest||dest.hidden)return
 if(r.tcsActive48)dest.textContent+=' · TCS'
 else if(r.spin48)dest.textContent+=' · SLIP'
 if(r.hydro50>.28)dest.textContent+=' · WATER'
 if(state.gears===2&&r.clutchSlip50>.15)dest.textContent+=' · BITE '+Math.round(r.bite13*100)+'%'
}

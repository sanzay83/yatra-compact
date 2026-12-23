// Advanced driving extension. All quantities bounded and optional; no change to assisted/lesson mode.
const p50clip=(v,a,b)=>Math.max(a,Math.min(b,v))
const p50num=(v,d=0)=>Number.isFinite(v)?v:d
function physics50On(){return typeof d48active==='function'&&d48active()}
function tyreThermal50(t,ambient,speed,effort,water,dt){
 t=p50num(t,ambient);ambient=p50clip(p50num(ambient,25),-5,45)
 const heat=p50clip(speed,0,45)*(.008+.08*p50clip(effort,0,1.8))
 return p50clip(t+p50clip(dt,0,.2)*(heat-(t-ambient)*(.009+water*.029+speed*.00065)),0,115)
}
function hydro50(speed,water,wear,pressure){
 const threshold=18+4*(1-p50clip(wear,0,1))+p50clip((pressure-100)*.055,-2,1)
 return p50clip(water,0,1)*p50clip((speed-threshold)/10,0,1)
}
function tyreFactor50(r,speed,water,dt){
 if(!physics50On())return 1
 water=p50clip(p50num(water),0,1)
 const pressure=tune48(modelID()).pressure
 const effort=p50clip(p50num(r.gripUse33),0,1.8)
 const ambient=state.weather===4?17:state.weather===3?21:28
 const forces=typeof cornerLoads56==='function'?cornerLoads56(r.front13,r.side33):[1,1,1,1];
 r.tyreHeat50=Array.from({length:4},(_,i)=>tyreThermal50(r.tyreHeat50?.[i],ambient,speed,typeof tyreEffort56==='function'?tyreEffort56(effort,forces[i],pressure[i]):effort,water,dt))
 const wear=1-p50clip(p50num(r.tyre,100)/100,0,1)
 const mean=pressure.reduce((a,b)=>a+b,0)/4
 r.hydro50=hydro50(speed,water,wear,mean)
 const thermal=r.tyreHeat50.reduce((a,b)=>a+b,0)/4
 // Existing chassis water and grip model already accounts for moisture; only apply a modest additional high-speed float and hot tyre penalty.
 return p50clip((1-.19*r.hydro50-.0017*Math.max(0,thermal-82))*(typeof asymmetry56==='function'?asymmetry56(r.tyreHeat50):1),.73,1)
}
function thermalLoad50(r,t,grade,spd,dt){
 if(!physics50On()||t.ev||!r.engine)return
 const climb=Math.max(0,p50clip(p50num(grade),-.25,.25))
 const heat=t.input*(.13+climb*4.2+p50num(r.engineLoad48)*.18)*(1+.6*p50num(load26(r)))
 const air=(p50num(r.temp,68)-68)*(.003+spd*.0002)
 r.temp=p50clip(p50num(r.temp,68)+dt*(heat-air),32,120)
}
function clutchBite50(r,dt,spd){
 if(!physics50On()||state.gears!==2){r.coupling50=p50num(r.coupling13,1);r.clutchSlip50=0;return}
 dt=p50clip(p50num(dt),0,.1)
 // Existing digital pedal still disengages fully. Selectable release rate provides longer bite point window for uphill starts.
 const response=tune48(modelID()).clutch
 r.coupling50=p50clip(p50num(r.coupling50,p50num(r.coupling13,1)),0,1)
 if(keys.clutch)r.coupling50=Math.max(0,r.coupling50-dt*9)
 else r.coupling50=Math.min(1,r.coupling50+dt*[1.15,2.45,4.1][response]/(1+.35*load26(r)))
 r.coupling13=r.coupling50
 const phase=p50clip((r.coupling50-.29)/.59,0,1)
 r.bite13=phase*phase*(3-2*phase)
 r.clutchSlip50=r.engine&&r.gear>0&&spd<4&&phase>0&&phase<1?Math.sin(phase*Math.PI):0
}
function wheelTravel50(r,patches,sag,dt,heavy){
 if(!physics50On()){r.wheelTravel50=null;return 0}
 const setup=tune48(modelID())
 const goal=heavy?[ -.055,0,.055][setup.height]:0
 // Air ride settles gradually and can only be selected at standstill.
 r.airRide50=p50num(r.airRide50)+(goal-p50num(r.airRide50))*(1-Math.exp(-dt*2.6))
 const spring=[.72,1,1.35][setup.spring]
 const old=Array.isArray(r.wheelTravel50)?r.wheelTravel50:[0,0,0,0]
 const forces=typeof cornerLoads56==='function'?cornerLoads56(r.front13,r.side33):[1,1,1,1];
 r.wheelTravel50=patches.map((p,i)=>p50clip(p50num(old[i])+((typeof patchLoad56==='function'?patchLoad56(p,forces[i]):p50clip(p,-.15,.09))-p50num(old[i]))*(1-Math.exp(-dt*(heavy?9:14)*spring)),-.15,.09))
 r.axleTwist50=[r.wheelTravel50[1]-r.wheelTravel50[0],r.wheelTravel50[3]-r.wheelTravel50[2]]
 return r.airRide50
}
function hubTravel50(r,a,z){
 if(!r||!physics50On()||!Array.isArray(r.wheelTravel50))return 0
 const pair=z<0?0:2,idx=pair+(a>0?1:0)
 return p50clip(p50num(r.wheelTravel50[idx])-p50num(r.spring31)*.4-p50num(r.airRide50),-.17,.15)
}
function driveDetail50(r){
 const phase=p50num(r.bite13,1),temps=Array.isArray(r.tyreHeat50)?r.tyreHeat50.map(v=>Math.round(v)+'°').join(' / '):'–'
 const travel=Array.isArray(r.wheelTravel50)?r.wheelTravel50.map(v=>Math.round(v*100)+' cm').join(' / '):'–'
 return '<br>Clutch bite: '+Math.round(phase*100)+'% · Coolant '+Math.round(p50num(r.temp,68))+'°C<br>Tyre temperature FL / FR / RL / RR: '+temps+'<br>Wheel travel: '+travel+(heavy17()?'<br>Air ride offset: '+Math.round(p50num(r.airRide50)*100)+' cm':'')+(r.hydro50>.20?' · Aquaplaning risk':'')
}

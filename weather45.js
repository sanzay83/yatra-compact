// Deterministic precipitation fronts and accumulated water. Only simulation time
// advances rainfall and drying; pause, garage and low FPS do not consume weather.
const weatherClamp45=(v,lo=0,hi=1)=>Math.max(lo,Math.min(hi,v))
const weatherNumber45=(v,f=0)=>Number.isFinite(v)?v:f
const smoothWeather45=v=>{const x=weatherClamp45(v);return x*x*(3-2*x)}
function rainFront45(choice,clock=0,at=0,connected=true){
 const t=Math.max(0,weatherNumber45(clock));
 // Existing constant rain and fog/clear presets are retained. Changeable mode
 // crosses dry, light rain and heavy showers; monsoon has repeated downpours.
 if(choice===1)return 1
 if(choice===4){
  const surge=.5+.5*Math.cos(t*Math.PI/35),gust=.5+.5*Math.sin(t*.271)
  return weatherClamp45(.34+.60*smoothWeather45(surge)+.06*gust)
 }
 if(choice!==3)return 0
 const f=((connected?t*13+150:weatherNumber45(at)+t*3+150)%1700+1700)%1700
 return smoothWeather45(Math.min((f-330)/180,(1310-f)/230))
}
function advancePools45(previous,rain,dt,monsoon){
 dt=weatherClamp45(weatherNumber45(dt),0,.35)
 previous=weatherClamp45(weatherNumber45(previous,rain*.3))
 const target=rain*(monsoon?1:.72),rate=target>previous?(monsoon?.044:.022):.012
 return weatherClamp45(previous+Math.sign(target-previous)*Math.min(Math.abs(target-previous),dt*rate))
}
function stepWeather45(r,dt){
 if(!r||lesson)return
 const rain=rainFront45(state.weather,r.clock,r.s,isWorld())
 r.pool28=advancePools45(r.pool28,rain,dt,state.weather===4)
 r.wetClock28=weatherNumber45(r.clock)
 if(typeof stepRoadCondition49==="function")stepRoadCondition49(r,dt,rain)
}
function roadGripWater45(at=tr?.s,r=tr){
 const rain=wet(at)
 if(lesson||!r||mode==='menu')return rain
 const pool=weatherClamp45(weatherNumber45(r.pool28,rain*.30))
 // Immediate film from new rain, standing water remaining as a shower passes.
 return weatherClamp45(Math.max(rain*.90,.66*rain+.59*pool))
}
function puddleDepth45(r,s=r.s,x=r.x){
 const water=weatherClamp45(weatherNumber45(r.pool28))
 // Bounded local patches spanning several metres, not random per frame.
 const patch=(.5+.5*Math.sin(weatherNumber45(s)*.29+weatherNumber45(x)*.51))**3
 const flood=typeof localFlood54==="function"?localFlood54(r):null;
 return Math.max(water*(.29+.71*patch),flood?.depth||0)
}
function weatherVisibility45(choice,rain,pool,clock){
 if(choice===2)return .014
 const haze=weatherClamp45(.46*rain+.16*pool+.12*(.5+.5*Math.sin(weatherNumber45(clock)*.13)))
 return .00285+haze*.0105+(choice===4?rain*.0029:0)
}
function renderWeather45(r,t){
 if(typeof mountainFrame50==='function')mountainFrame50(r,t);
 if(!r||lesson)return
 if(state.weather===2){
  const winter=winterFog46(activeSeason46(),scheduleHour39(r),state.weather)
  if(winter!==null)scene.fog.density=Math.max(winter,r.mountainFog50||0)
  return
 }
 const rain=wet(),pool=weatherClamp45(weatherNumber45(r.pool28))
 // Reset density on each draw rather than multiplying the previous frame's fog.
 // Other road/tunnel constraints can retain the denser of the two.
 if(state.weather===3||state.weather===4||pool>.04){
  const target=weatherVisibility45(state.weather,rain,pool,r.clock)
  scene.fog.density=Math.max(scene.fog.density,target)
 }
}

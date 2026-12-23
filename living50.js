// Additional deterministic simulation ambience. Not real-world traffic, weather or closures.
const livingClamp50=(v,a=0,b=1)=>Math.max(a,Math.min(b,v))
function peakPressure50(hour){
 const h=((Number.isFinite(hour)?hour:12)%24+24)%24;
 return Math.max(0,1-Math.abs(h-8)/1.65,1-Math.abs(h-17.4)/2.05);
}
function streetSpeed50(e,h){
 if(!e||e.rank==null)return 1;
 const p=peakPressure50(h),market=e.rank<=1||e.narrow;
 return 1-(market?.17:e.rank===2?.11:.06)*p
}
// Begin and end the sidewalk approach at the actual marked crossing; no jumps
// into live traffic, and no movement if waiting for an approaching vehicle.
function sidewalkOffset50(phase,blocked,companion){
 if(blocked||companion)return 0;
 const q=livingClamp50((phase-12)/11.5);
 const arrive=q*q*(3-2*q);
 return phase<12||phase>=23.5?0:Math.sin(Math.PI*arrive)*1.0
}
// Simulation terrain elevation is compressed. A local ridge + winter + cold
// elevation can generate occasional flurries; never infer actual snowfall.
function mountainClimate50(season,elevation,clock,hour,choice){
 if(season!==4||![2,3].includes(choice))return {fog:0,snow:0,cold:false};
 const alt=livingClamp50((elevation-1850)/650),night=.65+.35*Math.cos((hour-5)*Math.PI/12),
 pulse=livingClamp50((Math.sin(clock*.047)+.46)*1.1);
 return {fog:alt*(.003+.004*night),snow:alt>0.22?livingClamp50(alt*pulse*night):0,cold:alt>.12}
}
function altitude50(r){
 if(!r)return 1320;
 if(isWorld()){
  const m=typeof mapScale31==='number'&&mapScale31>0?mapScale31:1;
  return 1320+(ground8(r.x,-r.s)-15.66)*m/.46
 }
 // Regional stage height is a stylized relief scale, not a measured altitude.
 const y=height(r.s);
 return 1320+Math.max(0,y-15)*10;
}
let snow50=null;
function mountainFrame50(r,t){
 if(!r||lesson||mode==='menu'||typeof T.Points!=='function'){
  if(snow50)snow50.visible=false;return
 }
 const w=mountainClimate50(activeSeason46(),altitude50(r),r.clock,scheduleHour39(r),state.weather);
 r.mountainFog50=w.fog?w.fog+.004:0;
 if(w.fog)scene.fog.density=Math.max(scene.fog.density,r.mountainFog50);
 if(w.snow<.08||state.eco||typeof inTunnel==='function'&&!isWorld()&&inTunnel(r.s)){
  if(snow50)snow50.visible=false;return
 }
 if(!snow50){
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.BufferAttribute(new Float32Array(144*3),3));
  snow50=new T.Points(g,new T.PointsMaterial({color:0xe4eef5,size:.10,transparent:true,opacity:.8,depthWrite:false}));
  snow50.frustumCulled=false;scene.add(snow50);
 }
 const p=snow50.geometry.attributes.position,base=camera.position;
 for(let i=0;i<144;i++){
  const s=i*97.13,wrap=(x,n)=>((x%n)+n)%n;
  p.array[i*3]=base.x+wrap(s*.429+r.clock*.48,32)-16;
  p.array[i*3+1]=base.y+wrap(s*.172-r.clock*1.45,20)-6;
  p.array[i*3+2]=base.z+wrap(s*.613+r.clock*.19,36)-18;
 }
 p.needsUpdate=true;snow50.visible=true;snow50.geometry.setDrawRange(0,Math.round(144*w.snow));
}
function festivalWait50(kind,season,hour){
 if(kind==='festival')return hour>=9&&hour<18?19:11;
 if(kind==='landslide')return season===2?29:22;
 if(kind==='construction'||kind==='maintenance')return hour>=7&&hour<18?15:9;
 return null;
}
// Animated hi-vis marshal on the existing blocked road segment. The marshal
// remains behind the existing barrier/within roadworks, never a second obstacle.
function marshal50(g,kind){
 if(!['construction','maintenance','festival','landslide','diversion'].includes(kind))return null;
 const m=new T.Group();g.add(m);m.position.set(kind==='festival'||kind==='landslide'?3.9:0,.0,3.3);
 roadMesh39(m,0x28343b,.36,.65,.25,0,.38,0);
 roadMesh39(m,0xf0a425,.48,.63,.27,0,.97,0);
 roadMesh39(m,0xe6ebdf,.49,.10,.28,0,.96,0);
 roadMesh39(m,0xb47e58,.28,.28,.25,0,1.44,0);
 roadMesh39(m,0xf7c84a,.35,.14,.31,0,1.61,0);
 const arm=new T.Group();arm.position.set(-.31,1.18,0);m.add(arm);
 roadMesh39(arm,0xe5a124,.15,.46,.17,0,-.13,0);
 roadMesh39(arm,0x9b5443,.065,.39,.07,0,-.49,0);
 roadMesh39(arm,0xc94335,.36,.25,.03,.15,-.65,0);
 return arm
}

// Adaptive visual budget only: changes shade/detail and decorative vegetation,
// never touch collision data, simulation tick frequency or traffic.
function cityDetail46(visible,house,shadow,tier){
 const a=[1,.89,.77][tier]??1,b=[1,.79,.59][tier]??1
 return {visible,house:Math.max(180,house*a),shadow:Math.max(88,shadow*b)}
}
function treeBudget46(base,tier){
 return Math.max(0,Math.floor(Math.max(0,base)*([1,.72,.45][tier]??1)))
}
function rainBudget46(base,tier){return Math.max(0,Math.round(base*([1,.74,.52][tier]??1)))}
// Give nearby cells (using actual tile extents) priority; forward-facing
// prefetch is a small tie-breaker, so rear/side safety cells cannot starve.
function streamWeight46(i,j,x,z,yaw=0,v=0){
 const dx=i*200+100-x,dz=j*200+100-z
 const a=Math.max(0,Math.abs(dx)-100),b=Math.max(0,Math.abs(dz)-100)
 const distance=Math.hypot(a,b)
 const direction=Math.sign(v)||1,fwd=-direction*(dx*Math.sin(yaw)+dz*Math.cos(yaw))
 return distance+Math.hypot(dx,dz)*.035-Math.max(-20,Math.min(20,fwd*.06))*Math.min(1,Math.abs(v)/4)
}
function prioritizeStream46(rows,x,z,yaw,v){
 for(const row of rows)row[2]=streamWeight46(row[0],row[1],x,z,yaw,v)
 rows.sort((a,b)=>b[2]-a[2]||b[1]-a[1]||b[0]-a[0])
}
// Steering-wheel drag presets. Preserve the original linear 42%-of-wheel
// response for old profiles and require re-grab after pointer release.
const wheelModes46=[['Balanced','सन्तुलित',.42,0],['Gentle','नरम',.61,.055],['Direct','सीधा',.30,.022]]
function wheelMode46(i){return Number.isInteger(i)&&i>=0&&i<wheelModes46.length?i:0}
function wheelDrag46(dx,width,i){
 const a=wheelModes46[wheelMode46(i)]
 if(!Number.isFinite(dx)||!Number.isFinite(width)||width<=0)return 0
 const d=Math.min(1,Math.abs(dx)/(width*a[2]))
 return Math.sign(dx)*Math.max(0,(d-a[3])/(1-a[3]))
}
function wheelResponse46(){const a=wheelModes46[wheelMode46(state.wheel46)];return L(a[0],a[1])}
function cycleWheel46(){state.wheel46=(wheelMode46(state.wheel46)+1)%wheelModes46.length;save();controlMenu31()}

// Game-time latitude-inspired solar arc (Kathmandu's representative 27.7°
// north). Seasons use representative declination, NOT a live ephemeris.
// X east, Y up, Z south on map compass; day age drives a stylized lunar cycle.
function sunVector48(hour,declination){
 const rad=Math.PI/180,lat=27.7*rad,dec=declination*rad;
 const h=(hour-12)*Math.PI/12;
 return [-Math.cos(dec)*Math.sin(h),
  Math.sin(lat)*Math.sin(dec)+Math.cos(lat)*Math.cos(dec)*Math.cos(h),
  Math.sin(lat)*Math.cos(dec)*Math.cos(h)-Math.cos(lat)*Math.sin(dec)];
}
function celestial48(hour=12,season=0,day=0){
 hour=Number.isFinite(hour)?((hour%24)+24)%24:12;
 const dec=[0,11,22,-10,-22][season]??0;
 const solar=sunVector48(hour,dec);
 // Keep directional lighting above ground while still fading by night factor.
 const phaseFrac=(((Number.isFinite(day)?day:0)%29.53)+29.53)%29.53/29.53;
 const moon=sunVector48(hour-phaseFrac*24,-dec*.45);
 return {sun:[solar[0],Math.max(.025,solar[1]),solar[2]],moon,
  altitude:Math.asin(Math.max(-1,Math.min(1,solar[1])))*180/Math.PI,
  phase:(1-Math.cos(phaseFrac*Math.PI*2))*.5,side:phaseFrac<.5?1:-1};
}
function sunShadow48(r,m){
 if(!r||mode==='menu')return;
 sun.position.copy(m.position).addScaledVector(skyPos19.value,90);
 sun.target.position.copy(m.position);sun.target.updateMatrixWorld();
}

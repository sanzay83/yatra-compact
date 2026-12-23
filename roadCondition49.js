// Yatra 4.2 simulated road history. These are game estimates, never real
// surveyed pavement data, real closure notices or offline wall-clock weather.
const roadHistoryLimit49=96,roadClearLimit49=64,roadAgeLimit49=1e9;
const clampRoad49=(x,lo,hi)=>Math.max(lo,Math.min(hi,Number.isFinite(x)?x:lo));
const roadKeyPattern49=/^(r:(?:[0-9]|1[01]):[0-9]{1,4}|m:(?:0|1|3|5):[0-9]{1,6})$/;
const roadEventKey49=/^r:(?:[1-9]|1[01]):[0-9]{1,6}$/;
const historyAge49=x=>Number.isFinite(x)&&x>=0&&x<=roadAgeLimit49;
function validRoadConditions49(s){
 const h=s?.roadConditions49;
 if(h==null)return true;
 if(!h||typeof h!=='object'||Array.isArray(h)||!Array.isArray(h.rows)||!Array.isArray(h.clear)||h.rows.length>roadHistoryLimit49||h.clear.length>roadClearLimit49)return false;
 const seen=new Set(),seenClear=new Set();
 for(const e of h.rows){
  if(!e||typeof e.key!=='string'||!roadKeyPattern49.test(e.key)||seen.has(e.key)||!historyAge49(e.at)||!Number.isFinite(e.wear)||e.wear<0||e.wear>1||!Number.isInteger(e.repairs)||e.repairs<0||e.repairs>9999)return false;
  seen.add(e.key)
 }
 for(const e of h.clear){
  if(!e||typeof e.key!=='string'||!roadEventKey49.test(e.key)||seenClear.has(e.key)||!historyAge49(e.until))return false;
  seenClear.add(e.key)
 }
 return true;
}
function history49(s){
 if(s.roadConditions49==null||!validRoadConditions49(s))s.roadConditions49={rows:[],clear:[]};
 return s.roadConditions49;
}
function hashRoad49(k){
 let n=2166136261;
 for(let i=0;i<k.length;i++)n=Math.imul(n^k.charCodeAt(i),16777619);
 return (n>>>0)/4294967296;
}
function baseWear49(key){return .10+.34*hashRoad49(key)}
function ageRoad49(s,r){
 const h=typeof businessAge46==='function'?businessAge46(s,r):s.businessAge46;
 return clampRoad49(h,0,roadAgeLimit49);
}
function wearAdvance49(wear,elapsed,season,rain,moving){
 // Simulated hours are accelerated; the measured variables are bounded.
 // Monsoon / standing water increase erosion, dry seasons do so more slowly.
 // Up to 14 game days are accrued when a previously visited segment is revisited.
 const seasonRate=[.0009,.0015,.0042,.0007,.0019][season]??.0009;
 const aging=clampRoad49(elapsed,0,14*24)*(seasonRate+clampRoad49(rain,0,1)*.0024);
 return clampRoad49(wear+aging+(moving?.0006:0),0,1);
}
function touchWear49(s,key,age,season,rain,moving){
 if(!roadKeyPattern49.test(key))return null;
 const h=history49(s),i=h.rows.findIndex(e=>e.key===key);
 const e=i<0?{key,wear:baseWear49(key),at:age,repairs:0}:h.rows.splice(i,1)[0];
 e.wear=wearAdvance49(e.wear,Math.max(0,age-e.at),season,rain,moving);
 e.at=Math.max(e.at,age);
 h.rows.push(e);
 if(h.rows.length>roadHistoryLimit49)h.rows.shift()
 return e;
}
function regionKey49(id,at){
 if(!Number.isInteger(id)||id<0||id>11||!Number.isFinite(at)||at<0||at>150000)return null;
 return 'r:'+id+':'+Math.floor(at/500);
}
function roadPosition49(r){
 if(!r||!Number.isFinite(r.s)||!Number.isFinite(r.x))return null;
 if(r.network&&isWorld()){
  // Locate on the current graph plus current deck; do not create records
  // for ditches, pavements, garages or vehicles far from the road line.
  let q;
  try{q=locate(r.x,-r.s)}catch{return null}
  if(!q?.e||!Number.isFinite(q.d)||!Number.isFinite(q.s))return null;
  const e=q.e,w=Number.isFinite(e.w)?e.w:e.narrow?4.7:7.8;
  if(q.d>w||!Number.isInteger(e.i)||e.i<0||e.i>999999||!Number.isFinite(e.l)||e.l<5)return null;
  const scale=e.x>=1160&&[1,3,5].includes(mapScale31)?mapScale31:0;
  return {key:'m:'+scale+':'+e.i,edge:e,along:q.s,width:w};
 }
 const k=regionKey49(roadKind,r.s);
 if(!k||Math.abs(r.x-X(r.s))>5.4)return null;
 return {key:k,at:Math.floor(r.s/500)*500,along:r.s%500,width:5.4};
}
let roadCache49=new WeakMap();
function roadMode49(r){
 return !!r&&typeof r==='object'&&mode==='drive'&&!lesson&&!state.assist33&&state.drive48!==false;
}
function stepRoadCondition49(r,dt,rain=0){
 if(!roadMode49(r))return;
 let c=roadCache49.get(r);
 if(c&&Number.isFinite(r.clock)&&r.clock<c.next)return;
 const pos=roadPosition49(r),clock=Number.isFinite(r.clock)?r.clock:0;
 if(!pos){roadCache49.set(r,{next:clock+.75,wear:0});return}
 const age=ageRoad49(state,r),season=typeof activeSeason46==='function'?activeSeason46():0;
 const e=touchWear49(state,pos.key,age,season,rain,Math.abs(r.v||0)>.7);
 if(e)roadCache49.set(r,{...pos,wear:e.wear,repairs:e.repairs,next:clock+.75});
}
function roadWear49(r){
 if(!roadMode49(r))return 0;
 return clampRoad49(roadCache49.get(r)?.wear,0,1);
}
function roadGripFactor49(r){
 // Safe lower bound. Never block acceleration or impose extra fines.
 return 1-.19*roadWear49(r);
}
function roadDip49(r,q,v,side,axle){
 const wear=roadWear49(r);
 if(wear<.14||!Number.isFinite(v)||!Number.isFinite(q?.l)||!Number.isFinite(r.wheelDist))return 0;
 const p=r.wheelDist+axle*q.l*.36,phase=Math.sin(p*.99+side*1.38)+.47*Math.sin(p*2.69-side*.72);
 return clampRoad49(phase*.034*wear**1.4*clampRoad49(v*.22,0,1),-.05,.05)
}
function routeEventKey49(id,at){
 if(!Number.isInteger(id)||id<1||id>11||!Number.isInteger(at)||at<420||at>150000)return null;
 return 'r:'+id+':'+at;
}
function persistentSeed49(s,r,id){
 // Same corridor and accelerated game week yield the same plan. Never use
 // actual calendar time or reset active trips that already have a plan.
 const week=Math.floor(ageRoad49(s,r)/168);
 return (0x714a639d^Math.imul(id,0x46013f)^Math.imul(week,0xdeb3187))|0;
}
function clearedEvent49(s,r,id,at){
 const key=routeEventKey49(id,at),h=s?.roadConditions49;
 if(!key||!h||!Array.isArray(h.clear))return false;
 const e=h.clear.find(x=>x?.key===key);
 return !!e&&historyAge49(e.until)&&ageRoad49(s,r)<e.until;
}
function persistRepair49(s,r,id,e){
 if(!e||!['maintenance','construction','diversion','landslide','flood'].includes(e.kind))return false;
 const key=routeEventKey49(id,e.s),segment=regionKey49(id,e.s),age=ageRoad49(s,r);
 if(!key||!segment)return false;
 const h=history49(s);
 // Repeated wait-to-release in the same repair window cannot repeatedly repair.
 if(clearedEvent49(s,r,id,e.s))return false;
 h.clear=h.clear.filter(x=>x.key!==key&&x.until>age);
 h.clear.push({key,until:Math.min(roadAgeLimit49,age+48)});
 if(h.clear.length>roadClearLimit49)h.clear.shift();
 const row=touchWear49(s,segment,age,0,0,false);
 if(row){row.wear=Math.max(.035,row.wear*.34);row.repairs=Math.min(9999,row.repairs+1)}
 // Refresh the actual driver condition next tick if inside this segment.
 roadCache49.delete(r);
 return true;
}
function conditionLabel49(wear){
 return wear>.72?L('Poor','खराब'):wear>.42?L('Worn','जीर्ण'):L('Good','राम्रो')
}
function roadConditionMenu49(){
 const h=state.roadConditions49&&validRoadConditions49(state)?state.roadConditions49:{rows:[],clear:[]};
 const count=h.rows.length,repairs=h.rows.reduce((n,x)=>n+x.repairs,0),rough=h.rows.filter(x=>x.wear>.42).length;
 const recent=[...h.rows].reverse().slice(0,4).map(x=>{const [kind,a,b]=x.key.split(':');const title=kind==='m'?(+a?L('Valley road ','उपत्यका सडक '):L('Connected road ','जोडिएको सडक '))+b:(+a&&typeof corridorName==='function'?corridorName(+a):L('Local route','स्थानीय मार्ग'))+' · '+(+b*.5).toFixed(1)+' km';return line(title,conditionLabel49(x.wear)+' · '+Math.round(x.wear*100)+'%')}).join('');
 const description=L('Seasonal erosion accumulates when roads are revisited. Maintenance marshals can clear a regional work zone for two simulated days. Wear changes grip and suspension only; no real-world road data. Classic handling and lessons keep original physics.','वर्षा र मौसमले सडक अवस्था बदल्छ। मर्मतपछि दुई खेल दिन खुला हुन्छ। यो खेलको अनुमान हो।')
 grid(L('Road conditions','सडक अवस्था'),description+line(L('Recently visited segments','यात्रा गरेको सडक'),count)+line(L('Worn segments','जीर्ण सडक'),rough)+line(L('Persisted repairs','मर्मत'),repairs)+recent,[[L('Back','फर्कनुहोस्'),'main35()']])
}
let wearVisual49=null;
function drawRoadCondition49(r){
 if(!roadMode49(r)||state.eco){if(wearVisual49)wearVisual49.group.visible=false;return}
 const c=roadCache49.get(r);
 if(!c||!c.edge&&!Number.isFinite(c.at)||c.wear<.32&&!c.repairs){
  if(wearVisual49)wearVisual49.group.visible=false;return
 }
 const e=c.edge;
 if(e&&(e.bridge||e.deck29||e.l<24)){if(wearVisual49)wearVisual49.group.visible=false;return}
 if(!wearVisual49){
  const group=new T.Group(),geo=new T.BoxGeometry(1,.012,1),mat=new T.MeshLambertMaterial({color:0x3a3d3e,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
  const patches=Array.from({length:4},()=>{const m=new T.Mesh(geo,mat);group.add(m);return m});
  scene.add(group);wearVisual49={group,patches,key:null,style:null};
 }
 const repaired=c.repairs>0&&c.wear<.4,style=repaired?'repair':'worn',g=wearVisual49;
 g.group.visible=true;
 if(g.key===c.key&&g.style===style)return;
 g.key=c.key;g.style=style;
 for(let i=0;i<4;i++){
  const m=g.patches[i],u=(i%2?1:-1)*(c.width*.40),f=.19+i*.19;
  if(e){
   const [x,y,z]=lineSide28(e,Math.max(7,Math.min(e.l-7,e.l*f)),u,.105);
   m.position.set(x,y,z);m.rotation.set(0,e.angle,0);
  }else{
   const at=c.at+42+i*115;
   if(at>endpoint()-15||inTunnel(at)){m.visible=false;continue}
   place(m,at,u);m.position.y+=.082;
  }
  m.scale.set(repaired?1.34:.82,1,repaired?1.72:1.32);m.visible=true;
 }
 g.patches[0].material.color.set(repaired?0x494c4e:0x34383a)
}

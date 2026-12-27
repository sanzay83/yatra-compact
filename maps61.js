// Two disjoint road networks. Absolute stop IDs stay stable for save files,
// timetables and speech. The first 30 stops belong to the regional network.
const regional61=r=>!!r?.network&&(r.map61==='open'||(!r.map61&&r.goal<first27))
const localStop61=(r,i)=>Number.isInteger(i)&&!!lots[i]&&regional61(r)===(i<first27)
const localRoad61=(r,e)=>!!e&&!e.retired61&&regional61(r)===(e.i<oldRoads27)
const mapTitle61=r=>regional61(r)?L('Open World','खुला संसार'):L('Kathmandu Valley','काठमाडौं उपत्यका')
const localCount61=r=>regional61(r)?first27:lots.length-first27
function locateTrip61(r){
 if(!r.network)return
 const target=r.contract?.order?.[r.contract.index]??r.goal
 const region=target<first27
 r.map61=region?'open':'valley'
 if(!localStop61(r,r.goal)){r.waypoint=null;r.goal=target}
 if(r.closed!=null&&!localRoad61(r,roads[r.closed]))r.closed=-1
 // Old saves could be on the former link or driving to a pin on the other map.
 // Keep all progress and place only a stranded vehicle on its destination network.
 const p=nearest28(r.x,-r.s,r.deck29||0)
 const stranded=roads.some(e=>{
  if(!e.retired61)return false
  const u=r.x-e.x,v=-r.s-e.z,s=clamp(u*e.dx+v*e.dz,0,e.l)
  return Math.hypot(u-e.dx*s,v-e.dz*s)<min(p.d,e.w+6)
 })
 if(!localRoad61(r,p.e)||stranded){
  const site=lots.filter((l,i)=>localStop61(r,i)).reduce((a,b)=>
   Math.hypot(a.x-r.x,a.z+r.s)<Math.hypot(b.x-r.x,b.z+r.s)?a:b)
  Object.assign(r,{x:site.x,s:-site.z,yaw:site.yaw27??site.a*pi/2,v:0,deck29:0})
  delete r.safe34
 }
 if(r.journey46&&!r.journey46.stops?.every(i=>localStop61(r,i)))delete r.journey46
}
const regionalTrips61=[
 ['Lakeside to Chitwan','लेकसाइडदेखि चितवन',[12,2,18,9,8]],
 ['Trishuli hill drive','त्रिशूली पहाडी यात्रा',[25,24,17,16,3]],
 ['Eastern markets','पूर्वका बजार',[15,7,27,21,29]],
 ['Forest and foothills','वन र फेदी',[22,8,9,28,10,23]]
]
function regionalStart61(via){
 if(globalThis.yatraBasic63)return mapBasic63()
 if(!Array.isArray(via)||via.length<2||!via.every(i=>Number.isInteger(i)&&i>=0&&i<first27))return
 if(state.trip){
  if(!regional61(state.trip)||!worldEligible46(state.trip))return busy32()
  return retargetWorld46(via)
 }
 if(!canDrive41())return vehicle35(modelID())
 const [origin,goal]=via,bay=lots[origin]
 const r=state.trip={network:true,map61:'open',osm28:true,free:true,owner:!!owned()?.active,loaded:false,
  x:bay.x,s:-bay.z,yaw:bay.a*pi/2,goal,visited:{[origin]:true},fuel:100,slides:[],gross:0}
 if(via.length>2)assignWorldPlan46(r,via.slice(1))
 start();notice(stopName(origin)+' → '+stopName(goal))
}
function regionalPick61(origin=-1){
 if(state.trip)return regionalNavigator61()
 const list=lots.slice(0,first27).map((l,i)=>[l,i]).filter(([,i])=>i!==origin).sort(([a],[b])=>a.en.localeCompare(b.en))
 grid(origin<0?L('Choose a starting point','सुरु छान्नुहोस्'):stopName(origin)+' →',
  '<input id="regionalSearch61" type="search" maxlength="38" placeholder="Search / खोज">'+pickerBar43('regional61'),
  [[L('Back','फर्कनुहोस्'),'return32()']])
 bindPicker43('regional61',$('regionalSearch61'),list,([l],q)=>match27(l,q),([,i])=>stopName(i),
  ([,i])=>origin<0?regionalPick61(i):regionalStart61([origin,i]))
}
function regionalRows61(){
 return regionalTrips61.map(([en,ne],i)=>[L(en,ne),'regionalStart61(regionalTrips61['+i+'][2])'])
}
function regionalNavigator61(){
 const r=state.trip
 if(!worldEligible46(r)||!regional61(r))return busy32()
 grid(L('Open World navigator','खुला संसार नक्सा'),itineraryText46(r),[
  [L('Choose new destination','नयाँ गन्तव्य छान्नुहोस्'),'pickWorld46(false)'],
  [L('Add stop to itinerary','यात्रामा बिसौनी थप्नुहोस्'),'pickWorld46(true)'],
  ...(worldPlan46(r)&&worldPlan46(r).index<worldPlan46(r).stops.length-1?[[L('Skip current itinerary stop','हालको बिसौनी छोड्नुहोस्'),'skipWorld46()']]:[]),
  ...regionalRows61(),[L('Resume drive','यात्रा जारी राख्नुहोस्'),'resumeWorld46()'],
  [L('Back','फर्कनुहोस्'),'return32()']])
}
function regionalMenu61(){
 if(globalThis.yatraBasic63)return mapBasic63()
 if(state.trip)return regional61(state.trip)?regionalNavigator61():busy32()
 grid(L('Open World','खुला संसार'),L('30 stops · Regional free drive','३० बिसौनी · स्वतन्त्र क्षेत्रीय यात्रा')+mapStrip61(),[
  [L('Start at Lakeside','लेकसाइडबाट सुरु'),'start19(1)'],
  [L('Choose start & destination','सुरु र गन्तव्य छान्नुहोस्'),'regionalPick61()'],
  ...regionalRows61(),[L('More starting points','थप सुरु स्थानहरू'),'tours19()'],
  [L('Intercity routes','अन्तरशहरी मार्गहरू'),'dispatch()'],
  [L('Back','फर्कनुहोस्'),'return32()']])
 drawStrip61(true)
}
function mapStrip61(){
 return '<canvas id="mapStrip61" width="1110" height="220" style="position:static;display:block;width:100%;height:auto;max-height:23vh;border-radius:9px;margin:8px 0 0" aria-hidden="true"></canvas>'
}
const bounds61=[]
function mapBounds61(open){
 const key=+open
 if(bounds61[key])return bounds61[key]
 let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity
 function add(x,z){left=min(x,left);right=max(x,right);top=min(z,top);bottom=max(z,bottom)}
 for(let i=open?0:base27;i<(open?base27:junctions.length);i++)if(paths8[i].length)add(...junctions[i])
 for(let i=open?0:first27;i<(open?first27:lots.length);i++)add(lots[i].x,lots[i].z)
 return bounds61[key]={left,right,top,bottom,x:(left+right)/2,z:(top+bottom)/2,w:right-left,h:bottom-top}
}
// Draw the actual road network around a recognisable segment at the current scale.
function drawStrip61(open){
 $('panel').classList.add('mapPanel61')
 const el=$('mapStrip61'),g=el.getContext('2d'),W=el.width,H=el.height
 const stops=open?[2,0,13,7]:[0,27,15,155].map(i=>first27+i)
 const anchors=stops.map(i=>lots[i]),xs=anchors.map(l=>l.x),zs=anchors.map(l=>l.z)
 const x0=min(...xs),z0=min(...zs),s=min((W-230)/(max(...xs)-x0),(H-100)/max(1,max(...zs)-z0))
 const midX=(max(...xs)+x0)/2,midZ=(max(...zs)+z0)/2,sx=open?(W-240)/(max(...xs)-x0):s
 const X=x=>W/2+(x-midX)*sx,Z=z=>H/2+(z-midZ)*s
 const sky=g.createLinearGradient(0,0,W,H)
 sky.addColorStop(0,open?'#183d35':'#123249');sky.addColorStop(1,open?'#132e32':'#172e39')
 g.fillStyle=sky;g.fillRect(0,0,W,H)
 function stroke(points,col,w){
  g.beginPath();g.strokeStyle=col;g.lineWidth=w;g.lineCap='round'
  for(const [x,z] of points)g.lineTo(X(x),Z(z))
  g.stroke()
 }
 if(open)stroke([[-1300,-224],[1300,-224]],'#226385',100*s)
 else for(const [a,b,c,d] of river28)stroke([[east28+a,b],[east28+c,d]],'#236285',3)
 const levels=[[],[],[]]
 for(const e of roads)if(!e.retired61&&open===(e.i<oldRoads27)){
  if(abs(X(e.x)-W/2)>W/2+s*e.l||abs(Z(e.z)-H/2)>H/2+s*e.l)continue
  levels[e.ring27?2:e.rank>=3||open?1:0].push(e)
 }
 levels.forEach((list,i)=>{
  g.beginPath();g.strokeStyle=['#35505b','#638485','#3da695'][i];g.lineWidth=[1.4,3,5][i]
  for(const e of list){g.moveTo(X(e.x),Z(e.z));g.lineTo(X(e.x+e.l*e.dx),Z(e.z+e.l*e.dz))}
  g.stroke()
 })
 const route=path27(...junctions[anchors[0].id],anchors.at(-1).id)
 stroke(route.seq.map(i=>junctions[i]),'#ffca64',5)
 g.font='bold 23px system-ui';g.textAlign='center';g.lineJoin='round'
 anchors.forEach((l,i)=>{
  const name=!open&&i===3?L('Bhaktapur','भक्तपुर'):stopName(stops[i])
  const [u,v]=junctions[l.id],x=X(u),z=Z(v),ty=clamp(z>H/2?z-22:z+35,29,H-13)
  g.beginPath();g.arc(x,z,8,0,2*pi);g.fillStyle=i&&i<anchors.length-1?'#97e1cc':'#ffce72';g.fill()
  g.strokeStyle='#0d252d';g.lineWidth=7;g.strokeText(name,x,ty,184)
  g.fillStyle='#fff';g.fillText(name,x,ty,184)
 })
}

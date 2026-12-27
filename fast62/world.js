// geo28.js
// Offline road network. Map coordinates use 85.32 E, 27.705 N as the origin.
// Preserve the original 30 lot IDs and the first 200 Valley IDs.
const first27=lots.length,base27=junctions.length,oldRoads27=roads.length
const east28=balanced31?5600:short30?4000:14000,stamp28=p=>Math.floor(p/200),key28=(i,j)=>i*2048+j,tiles28=new Map()
const lotAt28=new Map(lots.map((l,i)=>[l.id,i])),near28=new Map()
const districts27={K:['Kathmandu','काठमाडौं'],L:['Lalitpur','ललितपुर'],B:['Bhaktapur','भक्तपुर'],V:['Kavrepalanchok','काभ्रेपलाञ्चोक']}
const heritage27=[3,36,85,100,120,155,158],site28=[...heritage27,7,15,172,200,201,202,171,137]
function bucket28(x,z){
 const i=stamp28(x),j=stamp28(z),k=key28(i,j)
 if(!tiles28.has(k))tiles28.set(k,{i,j,es:[],ps:[],st:[],water:[]})
 return tiles28.get(k)
}
function index28(e){
 for(const v of nearestCache57)v.valid=false;
 for(let i=stamp28(min(e.x,e.x+e.dx*e.l));i<=stamp28(max(e.x,e.x+e.dx*e.l));i++)
 for(let j=stamp28(min(e.z,e.z+e.dz*e.l));j<=stamp28(max(e.z,e.z+e.dz*e.l));j++){
 const k=key28(i,j);if(!near28.has(k))near28.set(k,[])
 near28.get(k).push(e)
 }
}
const smallCells30=new Map()
function local28(x,z,r=1){
 const tile=key28(stamp28(x),stamp28(z)),entry=r===1?tile:r>=2&&r<=4?r+":"+tile:null
 if(entry!=null&&smallCells30.has(entry))return smallCells30.get(entry)
 const rows=new Set(),u=stamp28(x),v=stamp28(z)
 for(let i=u-r;i<=u+r;i++)for(let j=v-r;j<=v+r;j++){
 let a=near28.get(key28(i,j));if(a)for(let e of a)rows.add(e)
 }
 if(entry!=null&&rows.size){if(smallCells30.size>=80)smallCells30.delete(smallCells30.keys().next().value);smallCells30.set(entry,rows)}
 return rows
}
// Fixed-size exact-coordinate cache. Never round map coordinates or share a
// mutable result object; collision/grade selection keeps full precision.
const nearestCache57=Array.from({length:8},()=>({valid:false}));let nearestSlot57=0
const nearestStats57={hits:0,misses:0,scans:0}
function nearest28(x,z,level=null){
 for(let i=0;i<nearestCache57.length;i++){
  const v=nearestCache57[i]
  if(v.valid&&v.x===x&&v.z===z&&v.level===level){nearestStats57.hits++;return {e:v.e,s:v.s,u:v.u,v:v.v,d:v.d}}
 }
 nearestStats57.misses++
 let best=Infinity,edge=null,along=0,bx=0,bz=0
 function scan(list){
 for(const e of list){
 if(e.retired61)continue
 if(level!=null&&(e.deck29||0)!==level)continue
 nearestStats57.scans++
 const s=clamp((x-e.x)*e.dx+(z-e.z)*e.dz,0,e.l),u=e.x+s*e.dx,v=e.z+s*e.dz,d=(u-x)**2+(v-z)**2
 if(d<best){best=d;edge=e;along=s;bx=u;bz=v}
 }}
 scan(local28(x,z))
 let result
 if(best>40000&&level)result=nearest28(x,z)
 else {if(best>40000)scan(roads);result={e:edge,s:along,u:bx,v:bz,d:sqrt(best)}}
 const entry=nearestCache57[nearestSlot57];nearestSlot57=(nearestSlot57+1)%nearestCache57.length
 Object.assign(entry,{valid:true,x,z,level,e:result.e,s:result.s,u:result.u,v:result.v,d:result.d})
 return result
}
for(let e of roads)index28(e)
for(let [x,z] of v28){junctions.push([x+east28,z]);paths8.push([])}
for(let [i,[u,v,en,np,area,alias,node,bx,bz]] of nodes27.entries()){
 const id=node+base27,x=bx+east28,z=bz,a=bx>=u?1:-1,yaw27=Math.atan2(bx-u,bz-v)
 lotAt28.set(id,lots.length)
 const l={id,en,np,area,alias,x,z,a,yaw27,reach30:Math.hypot(bx-u,bz-v),num:i}
 lots.push(l);bucket28(x,z).st.push(l)
}
const ringSet28=new Set(ring28.map((v,i)=>[v,ring28[(i+1)%ring28.length]].sort((a,b)=>a-b).join('/')))
function link28(a,b,rank,street,bridge,deck29=0,retired61=false){
 const [x,z]=junctions[a],[u,v]=junctions[b],l=Math.hypot(u-x,v-z)
 const ring27=rank===5||ringSet28.has([a-base27,b-base27].sort((a,b)=>a-b).join('/'))
 const w=ring27&&rank>1?8.4:[4.15,4.8,5.8,6.7,7.6,8.4][rank]
 const e={a,b,x,z,l,deck29,dx:(u-x)/l,dz:(v-z)/l,angle:Math.atan2(u-x,v-z),i:roads.length,ring27,narrow:w<5,ridge:false,mud:false,w,rank,street,bridge}
 // Retain old edge indices for saves, but never index, render or route over the link.
 roads.push(e);if(retired61){e.retired61=true;return}
 paths8[a].push([b,e]);paths8[b].push([a,e]);index28(e);bucket28((x+u)/2,(z+v)/2).es.push(e)
}
for(let [a,b,w,s,r,level] of ways28)link28(a+base27,b+base27,w,s,r,level)
{
 const [x,z]=junctions[lots[first27+105].id]
 let a=45
 for(let i=1;i<=12;i++){
 const b=i===12?lots[first27+105].id:junctions.length
 if(i<12){junctions.push([1000+(x-1000)*i/12,430+(z-430)*i/12]);paths8.push([])}
 link28(a,b,3,0,0,0,true);a=b
 }
}
// 4.6: NH34 eastern approach beyond previous graph extent (OpenStreetMap-derived).
// Append after the legacy connector: every existing vertex, road and stop ID stays fixed.
const nh34East56={"1":{"anchor":6757,"relative":[[75.73,26.14],[134.56,92.1],[193.38,158.07],[252.21,224.03],[318.17,281.51],[384.13,338.98],[450.09,396.46],[502.91,419.51],[555.73,442.56],[639.08,440.06],[722.44,437.55],[805.79,435.05],[857.02,412.12],[908.26,389.2],[1005.16,413.21],[1057.33,395.78],[1109.5,378.35],[1178.62,369.87],[1247.73,361.4],[1316.85,352.92],[1404.76,383.81],[1492.67,414.69],[1580.58,445.58],[1648.83,445.62],[1717.08,445.66],[1787.78,412.08],[1858.49,378.51],[1929.19,344.93],[1980.16,341.99],[2065.73,350.41],[2151.31,358.83],[2236.88,367.25],[2322.45,375.67],[2408.03,384.09],[2493.6,392.51],[2583.64,414.1],[2673.69,435.69],[2763.73,457.28],[2853.77,478.87],[2943.81,500.46],[3033.86,522.05],[3123.9,543.64],[3213.94,565.23],[3303.99,586.82],[3394.03,608.41]],"osmWayIds":[25512380,171609949,232567680,232567682,334574286,334574290,1226369869],"sourceDistance":3658.49,"snap":0.19,"bridgeIndex":34},"3":{"anchor":3367,"relative":[[61.14,31.19],[122.27,62.39],[173.79,118.9],[225.3,175.41],[286.98,191.5],[348.66,207.6],[402.5,254.3],[456.34,301.0],[510.18,347.7],[594.75,337.74],[679.32,327.78],[763.89,317.82],[830.59,333.27],[897.3,348.73],[984.99,314.17],[1070.57,322.59],[1156.14,331.01],[1231.18,349.01],[1306.21,367.0],[1381.25,384.99],[1456.28,402.98]],"osmWayIds":[25512380,171609949,232567680,232567682,334574286,334574290,575206899,1226369869],"sourceDistance":4842.63,"snap":53.12,"bridgeIndex":16},"5":{"anchor":1863,"relative":[[69.75,35.76],[131.57,103.57],[205.58,122.88],[254.04,164.91],[302.49,206.94],[378.61,197.98],[454.72,189.01],[534.76,207.56],[587.38,186.83],[681.64,204.59],[775.9,222.35],[870.15,240.11]],"osmWayIds":[25512380,171609949,232567680,232567682,334574286,334574290,575206899,1226369869],"sourceDistance":4822.7,"snap":137.43,"bridgeIndex":10}};
const eastRoute56=nh34East56[mapScale31],eastRoadStart56=roads.length,eastNodeStart56=junctions.length;
{
 const origin=eastRoute56.anchor+base27,[x,z]=junctions[origin];
 let a=origin;
 for(const [step,[u,v]] of eastRoute56.relative.entries()){
  const b=junctions.length;junctions.push([x+u,z+v]);paths8.push([]);
  link28(a,b,4,24,step===eastRoute56.bridgeIndex?1:0);a=b;
 }
 const [u,v]=junctions[a],tail=roads.at(-1);
 // A deliberate game bay beside the end of the new route, not a surveyed
 // bus-station entrance. Source topology is retained in the road coordinates.
 const offset=30,side=1,X=u+tail.dz*offset,Z=v-tail.dx*offset;
 const l={id:a,en:'Banepa',np:'बनेपा',area:'V',alias:'Araniko Highway Kavre Tindobato',x:X,z:Z,a:side,
  yaw27:Math.atan2(X-u,Z-v),reach30:offset,num:lots.length-first27};
 lotAt28.set(a,lots.length);lots.push(l);bucket28(X,Z).st.push(l);
}
for(let i=base27;i<junctions.length;i++)if(paths8[i].length)bucket28(...junctions[i]).ps.push(i)
for(let [x,z,u,v,w] of river28)bucket28(east28+(x+u)/2,(z+v)/2).water.push([x+east28,z,u+east28,v,w])
const officers28=new Set(),signal28=new Set()
for(let j=base27;j<junctions.length;j++){
 const a=paths8[j],major=a.filter(([,e])=>e.rank>=3)
 if(a.length>=3&&major.length>=2&&(j%7===0||lotAt28.has(j))&&a.every(([,e])=>e.l>39)){
 if([0,20].includes(lotAt28.get(j)-first27))continue
 signal28.add(j)
 if(j%3===0||lotAt28.has(j))officers28.add(j)
 }
}
let cache27=null
function path27(x,z,goal,ringOnly=false,prefer=null,style=0){
 const corridor=prefer??(isWorld()&&abs(tr.x-x)+abs(tr.s+z)<.01?tr.corridor44:0)??0
 const closed=isWorld()?tr.closed:-1
 const round=ringOnly||isWorld()&&(tr.ring27||tr.contract?.loop28)&&tr.waypoint==null
 if(!cache27||cache27.goal!==goal||cache27.closed!==closed||cache27.round!==round||cache27.corridor!==corridor||cache27.style!==style){
 const size=junctions.length,cost=new Float64Array(size).fill(Infinity),length=new Float64Array(size),next=new Int32Array(size).fill(-1),heap=[]
 function push(u,w){
 let k=heap.length;while(k>0){let j=(k-1)>>1;if(heap[j][1]<=w)break;heap[k]=heap[j];k=j}heap[k]=[u,w]
 }
 cost[goal]=0;push(goal,0)
 while(heap.length){
 const [u,c]=heap[0],end=heap.pop()
 if(heap.length){
 let k=0
 while(2*k+1<heap.length){let j=2*k+1;if(j+1<heap.length&&heap[j+1][1]<heap[j][1])j++
 if(heap[j][1]>=end[1])break;heap[k]=heap[j];k=j}
 heap[k]=end
 }
 if(cost[u]!==c)continue
 for(const [n,r] of paths8[u]){
 if(r.i===closed)continue
 const w=c+r.l*(r.deck29?.87:round&&!r.ring27?18:r.rank===0?1.6:r.narrow?1.2:1)*(corridor&&typeof roadPreference44==="function"?roadPreference44(r,corridor):1)*(typeof pathCost48==='function'?pathCost48(r,style):1)
 if(w<cost[n]){cost[n]=w;length[n]=length[u]+r.l;next[n]=u;push(n,w)}
 }
 }
 cache27={goal,closed,cost,next,length,round,corridor,style}
 }
 const current=isWorld()&&abs(tr.x-x)+abs(tr.s+z)<.01&&atDeck29(x,z)
 const {cost,next,length}=cache27,{e,s}=nearest28(x,z,current?tr.deck29||0:null)
 let k=e.i===closed?(s<e.l*.5?e.a:e.b):cost[e.a]+s<=cost[e.b]+e.l-s?e.a:e.b
 if(!Number.isFinite(cost[k]))return {seq:[],distance:Infinity}
 const distance=(k===e.a?s:e.l-s)+length[k],seq=[k]
 while(k!==goal&&next[k]>=0){k=next[k];seq.push(k)}
 return {seq,distance}
}
// Uniform cubic B-spline on the softened 100 m survey grid, continuous at every seam.
function elevation28(x,z){
 const blend30=smooth26((x-1160)/(short30?450:1900))
 if(short30){x=14000+mapScale31*(x-east28);z*=mapScale31}
 const a=clamp(x*.01,1,358.9999),b=clamp(z*.01+120,1,288.9999),i=Math.floor(a),j=Math.floor(b),p=361*(j-1)+i-1,f=a-i,g=b-j
 const a0=(1-f)**3,a1=4+f*f*(3*f-6),a2=1+3*f+3*f*f-3*f**3,a3=f**3
 const y=k=>dem28[k]*a0+dem28[k+1]*a1+dem28[k+2]*a2+dem28[k+3]*a3
 const h=(y(p)*(1-g)**3+y(p+361)*(4+g*g*(3*g-6))+y(p+722)*(1+3*g+3*g*g-3*g**3)+y(p+1083)*g**3)/36
 return 15.66+(h-1320)*(.46/mapScale31)*blend30
}
function build27(){
 if(!town8){
 const add=roads.splice(oldRoads27),stops=lots.splice(first27),points=junctions.splice(base27)
 try{build8()}finally{roads.push(...add);lots.push(...stops);junctions.push(...points)}
 signals9.push(...signal28)
 }
}
function upgrade28(r){
 if(!r.network||r.osm28)return
 if(r.x>1090&&r.legacy27){
 let old=legacy28.reduce((a,b)=>dist8(r.x,-r.s,...b)<dist8(r.x,-r.s,...a)?b:a)
 let l=lots[first27+legacy28.indexOf(old)]
 Object.assign(r,{x:l.x,s:-l.z,yaw:l.yaw27,v:0,hand:true})
 }
 r.osm28=true;delete r.legacy27
}
function cityMap28(c,X,Z,scale,big){
 const w=c.canvas.width,h=c.canvas.height
 c.lineCap='round'
 const batchLine=(arr,col,l)=>{
 if(!arr.length)return
 c.beginPath();c.lineWidth=l;c.strokeStyle=col
 for(const e of arr){c.moveTo(X(e.x),Z(e.z));c.lineTo(X(e.x+e.l*e.dx),Z(e.z+e.l*e.dz))}
 c.stroke()
 }
 const groups=[[],[],[],[],[]],full=big&&scale<.13
 const list=full?roads:local28(big?atlas19.x:tr.x,big?atlas19.z:-tr.s,Math.ceil(max(w,h)*.5/scale/200)+1)
 for(const e of list){
 if(!localRoad61(tr,e))continue
 if(full&&scale<.046&&e.rank<2)continue
 let x=X(e.x),y=Z(e.z),pad=e.l*scale+3
 if(x< -pad||x>w+pad||y< -pad||y>h+pad)continue
 groups[e.i===tr.closed?4:e.ring27?3:e.rank<=1?0:e.rank<=3?1:2].push(e)
 }
 c.strokeStyle='#2883a5';c.lineWidth=clamp(scale*16,2,9);c.beginPath()
 if(!regional61(tr))for(let [x,z,u,v] of river28){
 if(X(east28+x)<-120*scale||X(east28+x)>w+120*scale||Z(z)<-120*scale||Z(z)>h+120*scale)continue
 c.moveTo(X(east28+x),Z(z));c.lineTo(X(east28+u),Z(v))
 }
 c.stroke()
 groups.forEach((g,i)=>batchLine(g,['#3d5960','#678086','#9dafac','#52d6ba','#ff5038'][i],(big?1:.65)*[2,3,4,6,6][i]*(full?.63:1)))
 if(big&&typeof corridorAtlas44==='function')corridorAtlas44(c,X,Z,scale,groups.slice(0,4).flat())
}
function overview28(){
 const box=$('chart'),w=box.width,h=box.height
 if(balanced31)return min((w-55)/14150,(h-80)/9540)
 if(short30)return min((w-55)/9650,(h-80)/6150)
 return min((w-55)/38000,(h-80)/28500)
}

;
// levels29.js
// The grade is attached to a route, never to the vehicle's heading.
// Project a vehicle and the rendered deck onto the same chain of sections.
const decks29=[null],levelNodes29=new Set(),section29=new Map()
for(let [j,raw] of deckIds29.entries()){
 const ids=raw.map(i=>base27+i),edges=[],steps=[0]
 for(let k=0;k<ids.length-1;k++){
  const e=paths8[ids[k]].find(([id])=>id===ids[k+1])[1]
  edges.push(e);steps.push(steps[k]+e.l)
  if(k)levelNodes29.add(ids[k])
 }
 const mid=steps[j&&!short30?6:4],start=steps[1]-mid,end=steps[steps.length-2]-mid
 const road={n:j+1,ids,edges,mid,start,end,H:j?6.94:-6.94,center:junctions[ids[j&&!short30?6:4]]}
 // Miter the section boundaries. All surface strips share the same vertices at a bend.
 const normals=ids.map((id,i)=>{
  const a=edges[max(i-1,0)],b=edges[min(i,edges.length-1)]
  const scale=1/(1+a.dx*b.dx+a.dz*b.dz)
  return [(a.dz+b.dz)*scale,-(a.dx+b.dx)*scale]
 })
 for(let k=0;k<edges.length;k++){
  const e=edges[k]
  section29.set(e,{road,s:steps[k]-mid,n:normals[k],m:normals[k+1],walls:k>0&&k<edges.length-1})
 }
 decks29.push(road)
}
function offset29(road,s){
 const a=s<0?-road.start:road.end
 const land=short30?18:road.n===1?23:37
 return road.H*smooth26((a-abs(s))/(a-land))
}
function project29(road,x,z){
 let best=1e12,hit
 for(const e of road.edges){
  const u=x-e.x,v=z-e.z,t=clamp(u*e.dx+v*e.dz,0,e.l),x0=e.x+e.dx*t,z0=e.z+e.dz*t
  const d=(x-x0)**2+(z-z0)**2
  if(d<best){
   best=d;const r=section29.get(e)
   hit={e,t,s:r.s+t,side:u*e.dz-v*e.dx,d:sqrt(d),road}
  }
 }
 return hit
}
function atDeck29(x,z){
 if(short30){
  for(let i=1;i<=2;i++){
   const d=decks29[i],a=d.center
   if(abs(x-a[0])<168&&abs(z-a[1])<172)return d
  }
  return null
 }
 if(abs(x-10219)<170&&abs(z-1292)<248)return decks29[1]
 if(abs(x-15203)<393&&abs(z-4242)<355)return decks29[2]
 return null
}
function select29(r,restoring=false){
 const x=r.x,z=-r.s,d=atDeck29(x,z)
 if(!d){r.deck29=0;return}
 const p=project29(d,x,z),margin=min(p.s-d.start,d.end-p.s)
 if(r.deck29===d.n){
  if(p.d>15||margin<3.4&&p.d>8.55||p.s< -d.mid+.5||p.s>d.end+d.edges[d.edges.length-1].l-.5)r.deck29=0
  return
 }
 r.deck29=0
 if(p.d>8.55||p.s< -d.mid+5||p.s>d.end+d.edges[d.edges.length-1].l-5)return
 // Detect entry only at the open ends, in either direction. An old save in the
 // middle has no layer token, so migrate it once, using its orientation.
 if(margin<3.4||restoring&&(abs(p.s)>14||abs(sin(r.yaw)*p.e.dx+cos(r.yaw)*p.e.dz)>.66))r.deck29=d.n
}
function roadY28(e,x,z){
 const y=ground8(x,z)
 if(!e?.deck29)return y
 const p=section29.get(e)
 return y+offset29(p.road,p.s+(x-e.x)*e.dx+(z-e.z)*e.dz)
}
function rideY28(x,z,yaw,level=tr?.deck29||0){
 const d=decks29[level]
 return ground8(x,z)+(d?offset29(d,project29(d,x,z).s):0)
}
function smoothRise28(x,z){
 const d=atDeck29(x,z)
 if(!d)return 0
 const p=project29(d,x,z)
 return p.d<10.1?offset29(d,p.s):0
}
function separate29(a,b){
 return (a.e.deck29||0)!==(b.e.deck29||0)&&abs(a.m.position.y-b.m.position.y)>3.3
}
function crossLevel29(a,r){
 return (a.e.deck29||0)!==(r.deck29||0)&&abs(a.m.position.y-rideY28(r.x,-r.s,r.yaw))>3.3
}
function clearRoof29(r){
 const d=decks29[r.deck29||0]
 if(d?.n===1)return abs(project29(d,r.x,-r.s).s)<36
 if(r.deck29)return false
 const other=atDeck29(r.x,-r.s)
 if(other?.n!==2)return false
 const p=project29(other,r.x,-r.s)
 return p.d<29&&abs(p.s)<58
}
function chase29(m,q,r){
 if(!isWorld()||!clearRoof29(r)||walking||cam===1||photo)return
 const u=cam===0?q.l*.5+6.2:q.l*.5+8.5
 const y=max(q.h+.67,3.36)
 const X=r.x+sin(r.yaw)*u,Z=-r.s+cos(r.yaw)*u
 camera.position.set(X,rideY28(X,Z,r.yaw)+min(4.93,y),Z)
 camera.lookAt(r.x-sin(r.yaw)*3.5,m.position.y+q.h*.53,-r.s-cos(r.yaw)*3.5)
}
function rampBarrier29(x,z,level,radius,push){
 const d=atDeck29(x,z)
 if(!d)return
 const p=project29(d,x,z)
 if(p.s<d.start||p.s>d.end)return
 if(level!==d.n){
  if(d.n!==1||abs(p.s)<11.6)return
  if(abs(p.side)>11.5||abs(p.side)<7.5)return
 }
 const sign=p.side<0?-1:1,inverted=level===d.n?-1:1
 const into=level===d.n?abs(p.side)+radius-8.61:9.28+radius-abs(p.side)
 if(into>0&&into<3.5)push(inverted*sign*p.e.dz,-inverted*sign*p.e.dx,into)
}

;
// buildings29.js
// Mapped shells use the same signed footprint coordinates for walls and contact.
// Facade panels are generated once and shared across streamed neighbourhoods.
// Decode the two lightweight mip levels before the first streamed cell is built.
const fronts62=graphics62.texture('facades'), windows62=graphics62.texture('windows')
let faces29=null
function facadeBook29(){
 if(faces29)return faces29
 const image=fronts62,emit=windows62
 graphics62.load('buildings')
 image.colorSpace=T.SRGBColorSpace;image.anisotropy=4
 faces29=new T.MeshLambertMaterial({map:image,emissiveMap:emit,emissive:0xffd7a0,emissiveIntensity:0,side:T.DoubleSide,vertexColors:true});if(typeof realismFacade51==="function")realismFacade51(faces29)
 return faces29
}
function buildLots29(c,raw){
 if(!raw)return
 const data=atob(raw),get=i=>data.charCodeAt(i),baseX=c.i*200,baseZ=c.j*200
 const coord=[],uv=[],idx=[],shade=[],far=[],landmarks=[...poi28.entries()]
 let roofs=0,featured=0
 function panel(a,b,d,e,style,num,tint=1,base=false){
 const u=(num+.015)/8,v=1-(style+.02)/12,w=.121,h=.08,k=coord.length/3
 coord.push(...a,...b,...d,...e);uv.push(u+w,v-h,u,v-h,u,v,u+w,v)
 for(let i=0;i<4;i++){
 const v=tint*(style===7?1:i<2?(base?.61:style===4?.74:.88):.985)
 const cool=base&&i<2&&style!==7
 shade.push(cool?v*.95:v,v,cool?v*1.07:v)
 }
 idx.push(k,k+2,k+1,k,k+3,k+2)
 }
 for(let p=0;p<data.length;){
 const x=baseX+get(p++),z=baseZ+get(p++),H=(get(p++)+256*get(p++))*.1,floors=get(p++),flags=get(p++),n=get(p++)
 const role=flags&7,tone=(flags>>3)&7,pitch=(flags&64)>0,seed=Math.abs(x*31+z*43)%11791
 const ps=[];let w=0,d=0
 for(let j=0;j<n;j++){let a=get(p++)-128,b=get(p++)-128;ps.push([x+a,z+b]);w=max(w,abs(a));d=max(d,abs(b))}
 if(landmarks.some(([i,[u,v]])=>abs(u-x)<w+([172,202].includes(i)?26:i===15||i===7?20:14)&&abs(v-z)<d+(i===7?20:14)))continue
 if(c.blocks.some(g=>g.special29&&abs(g.x-x)<w+g.w+.6&&abs(g.z-z)<d+g.d+.6))continue
 // Reserve the Kalanki ramp, retaining walls and portal shoulders before emitting walls or contact shapes.
 const kalanki=decks29[1], radius=Math.hypot(w,d)
 if(kalanki && atDeck29(x,z)?.n===1){
  const approach=project29(kalanki,x,z)
  if(approach.s>=kalanki.start-radius && approach.s<=kalanki.end+radius && approach.d<=10.5+radius)continue
 }
 const levels=ps.map(a=>ground8(...a))
 // Sample internally and halfway along long edges, too. A sloping block sits on a level plinth.
 if(w+d>10){levels.push(ground8(x,z));for(let j=0;j<n;j++){let r=ps[j],s=ps[(j+1)%n];levels.push(ground8((r[0]+s[0])*.5,(r[1]+s[1])*.5))}}
 const top=max(...levels)+H,bottom=min(...levels)-.63
 const roleColor=role===1?1:role===2?6:tone
 const detailed=featured<(state.eco?3:14)&&n<=8&&H<27
 const nearHeritage=[36,120,155,158].some(j=>{
 const l=lots[first27+j];return dist8(x,z,l.x,l.z)<(short30?151:455)
 })
 const oldTownRoof=typeof heritageRoof43==='function'&&heritageRoof43(nearHeritage,role,seed,n,H,w,d);
 const retail=role===4||role===5||role===0&&seed%7<3
 const storefront=retail&&seed%5!==0
 const theme=nearHeritage?0:roleColor
 const weathered=role===0&&(nearHeritage||seed%6<2)
 if(!state.eco&&n<=8)plinth30(ps)
 let row=role===3?2:role===1||role===2?0:seed%3
 for(let j=0;j<n;j++){
 const A=ps[j],B=ps[(j+1)%n],length=dist8(...A,...B),front=j===n-1
 if(length<.2)continue
 const face=front||length>7.2&&(seed%3||j%2===0),step=H/floors,num=length>14?min(3,Math.round(length/8)):1
 const base31=coord.length/3
 const last31=base31+4*(num*floors-1)
 far.push(base31,last31+2,last31+1-4*(floors-1),base31,base31+4*(floors-1)+3,last31+2)
 const pointAt=(f,h)=>[A[0]+(B[0]-A[0])*f,h,A[1]+(B[1]-A[1])*f]
 for(let k=0;k<num;k++){
 for(let floor=0;floor<floors;floor++){
 const y=floor?top-(floors-floor)*step:bottom,Y=top-(floors-floor-1)*step
 let style=length<2.9?4:floor===0?(front?(role===4||role===5?seed%2?6:3:role===3?2:5):4):face?row:4
 if(length>3.7&&front){
  if(!floor&&storefront)style=seed%3===0?8:11
  if(floor&&(weathered||storefront&&seed%4))style=seed%2?9:10
 }else if(length>7&&floor&&face&&weathered)style=9
 else if(!floor&&length>5.8&&style===4&&seed%4!==1)style=(storefront&&length<15)?3:5
 const paint=style>=8?(nearHeritage&&!retail?(style===9?0:3):(theme+seed%5)%8):theme
 panel(pointAt(k/num,y),pointAt((k+1)/num,y),pointAt((k+1)/num,Y),pointAt(k/num,Y),style,paint,.91+.023*(seed%8),floor===0)
 }
 }
 if(detailed&&!pitch&&!oldTownRoof&&length>=2.5&&length<26&&!state.eco){
 const a=Math.atan2(A[1]-B[1],B[0]-A[0])
 const u=(A[0]+B[0])/2,v=(A[1]+B[1])/2
 if(!front)box(nearHeritage?0x634636:0xc5b8a4,u,top+.066,v,length+.15,.195,.205,0,a)
 if(!front&&j===0&&floors>=2)box(0x8a8b86,A[0]+.23*cos(a)+.085*sin(a),top-H/2,A[1]-.23*sin(a)+.085*cos(a),.13,H,.139,0,a)
 }
 if(detailed&&front&&length>3.3&&length<19){
 const angle=Math.atan2(A[1]-B[1],B[0]-A[0]),ex=(B[1]-A[1])/length,ez=(A[0]-B[0])/length
 const ledge=(y,over,dep,h,col)=>box(col,(A[0]+B[0])*.5+ex*over,y,(A[1]+B[1])*.5+ez*over,length*.98,h,dep,0,angle)
 const step=H/floors
 ledge(top+.11,.1,.31,.3,0xf0e3c6)
 const X=(A[0]+B[0])/2,Z=(A[1]+B[1])/2
 const frontPart=(col,u,h,v,l,th,d,tilt=0)=>box(col,X+u*cos(angle)+ex*v,h,Z-u*sin(angle)+ez*v,l,th,d,0,angle,tilt)
 if(!state.eco)facade31(c,frontPart,X,Z,ex,ez,angle,length,top-H,step,storefront,nearHeritage,seed,H)
 if(nearHeritage&&typeof heritageFront43==='function')heritageFront43(c,frontPart,length,top-H,step,floors,storefront,seed);
 if(typeof storefront38==='function')storefront38(c,X,Z,ex,ez,angle,length,top-H,step,storefront,nearHeritage,seed)
 if(!state.eco&&typeof facadeExtra52==='function')facadeExtra52(frontPart,length,top-H,step,floors,storefront,seed,nearHeritage);
 const paint=nearHeritage?0x593020:seed%2?0xd8c6ab:0xa9a89e
 const rail=nearHeritage?0x46291d:0x373e41
 if(storefront&&step>2.4){
  const canopy=[0x8c352b,0x235450,0x395368,0xa58159,0x67624a][seed%5]
  const y=top-H+step-.81
  frontPart(canopy,0,y-.075,.59,length*.993,.075,1.22,.14)
  frontPart(canopy,0,y-.23,1.18,length*.99,.23,.045)
  frontPart(0xd6bb8a,0,y-.29,1.209,length*.98,.034,.033)
  for(const side of [-1,1])frontPart(0x756555,side*length*.454,y+.06,.48,.052,.078,1.18,.33)
  frontPart(0x87796e,0,top-H+.103,.32,length,.17,.7)
 }
 for(let a=1;a<min(5,floors);a++){
 const y=top-step*a
 const balcony=!nearHeritage&&(row===1||storefront||weathered)&&!state.eco&&a<=3
 ledge(y,balcony?.46:.16,balcony?1:.37,.162,paint)
 if(balcony){
  ledge(y+.94,.899,.05,.067,rail)
  ledge(y+.26,.899,.043,.044,rail)
  for(const q of [-.468,-.245,0,.245,.468])frontPart(rail,q*length,y+.52,.897,.047,.86,.056)
  if(seed%3===0&&a===1){
   frontPart(0x9b5336,.32*length,y+.262,.548,1.15,.342,.428)
   for(let t=-2;t<=2;t++)part(rock,t%2?0x465f33:0x5f7635,X+.54*ex+(.32*length+t*.23)*cos(angle),y+.51+.04*t,Z+.54*ez-(.32*length+t*.23)*sin(angle),.39,.34,.35)
  }
 }else if(!state.eco&&a===1&&seed%3===2){
  frontPart(0xc2bcb1,-length*.28,y+.59,.29,1.01,.62,.47)
  frontPart(0x595b57,-length*.28,y+.59,.534,.79,.48,.026)
  for(let j=-2;j<=2;j++)frontPart(0x93948c,-length*.28,y+.59+.074*j,.561,.82,.025,.019)
 }
 }
 featured++
 }
 }
 // Triangulate irregular roofs as polygons. Preserve courtyards and recessed corners.
 const triangles=n===4&&ps.every(([X,Z],j)=>{
 const [u,v]=ps[(j+1)%4],[a,b]=ps[(j+2)%4];return (u-X)*(b-v)-(v-Z)*(a-u)>=0
 })?[[0,1,2],[0,2,3]]:T.ShapeUtils.triangulateShape(ps.map(a=>new T.Vector2(...a)),[])
 const roof31=idx.length
 const hip=(pitch||oldTownRoof)&&n===4&&triangles.length===2,finish=hip?2+(seed%3):seed%2
 if(hip){
 for(let j=0;j<n;j++){
 const a=ps[j],b=ps[(j+1)%n],tip=[x,top+min(3.45,.42*min(w,d)),z]
 panel([a[0],top,a[1]],[b[0],top,b[1]],tip,tip,7,finish)
 }
 }else{
 const k=coord.length/3
 for(let [u,v] of ps){
 coord.push(u,top,v);uv.push((finish+.5+.46*(u-x)/max(w,1))/8,(4.5+.46*(v-z)/max(d,1))/12);shade.push(1,1,1)
 }
 for(let [a,b,z] of triangles)idx.push(k+a,k+z,k+b)
 if(n===4&&roofs<7&&floors>=2&&w>3&&d>3&&seed%3!==1){
 if(seed%2)box(0x978776,x,top+.86,z,2.67,1.76,2.79)
 if(!state.eco){
  const y=top+(seed%2?1.75:0)
  for(let gap of [.19,.54,1.1,1.38])part(cyl,0x373b3d,x,y+gap,z,1.599,.062,1.599)
  if(seed%3===2)box(0x3b5866,x+2.38,top+.67,z,1.74,.132,2.45,0,.25,.29)
 }
 part(cyl,0x20272d,x,top+.83+(seed%2?1.75:0),z,1.56,1.69,1.56)
 part(cyl,0x383c3c,x,top+1.61+(seed%2?1.75:0),z,1.63,.18,1.63)
 roofs++
 }
 }
 for(let j=roof31;j<idx.length;j++)far.push(idx[j])
 c.blocks.push({x,z,w,d,poly29:ps})
 }
 if(!coord.length)return
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(coord,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.setAttribute('color',new T.Float32BufferAttribute(shade,3))
 geo.setIndex(idx);geo.computeVertexNormals();geo.computeBoundingSphere()
 const mesh=new T.Mesh(geo,facadeBook29())
 mesh.castShadow=mesh.receiveShadow=true;pack13(mesh);c.g.add(mesh)
 c.houses29=mesh;far31(c,mesh,far);textureQuality31()
}
function blockVisible29(b){
 if(!b.cell29?.visible)return false
 if(b.actor29&&(!b.actor29.visible||state.city28===false||state.eco))return false
 return true
}
function hitShape29(b,x,z,r,push){
 if(b.radius29){
 const d=Math.hypot(x-b.x,z-b.z)
 if(d>0&&d<r+b.radius29)push((x-b.x)/d,(z-b.z)/d,r+b.radius29-d)
 return
 }
 if(b.poly29){
 const q=b.poly29
 let minD=Infinity,a=0,u=0
 for(let i=0,j=q.length-1;i<q.length;j=i++){
 let [px,pz]=q[j],[vx,vz]=q[i];vx-=px;vz-=pz
 const t=clamp(((x-px)*vx+(z-pz)*vz)/(vx*vx+vz*vz||1),0,1)
 const A=x-px-t*vx,B=z-pz-t*vz,L=A*A+B*B
 if(L<minD){minD=L;a=A;u=B}
 }
 if(minD<r*r&&minD>1e-10){
 const m=sqrt(minD);push(a/m,u/m,r-m)
 }
 }else{
 const a=x-clamp(x,b.x-b.w,b.x+b.w),u=z-clamp(z,b.z-b.d,b.z+b.d),L=Math.hypot(a,u)
 if(L>0&&L<r)push(a/L,u/L,r-L)
 }
}
function parked29(c,o,t,x,z,yaw){
 const q=variantSpecs[t-10],a=cos(yaw),b=sin(yaw),w=q.w*.49,d=q.l*.485
 const poly29=[[-w,-d],[w,-d],[w,d],[-w,d]].map(([u,v])=>[x+u*a+v*b,z+v*a-u*b])
 const model=t-10,mass=typeof mass13!=='undefined'?mass13[model]?.[0]:undefined
 // Parked vehicles retain their starting position and a simulated parking-brake grip.
 const park39={originX:x,originZ:z,vx:0,vz:0,last:-Infinity,
  mass:mass||Math.max(1200,q.l*q.w*205),brake: .81+(model%5)*.045,cell:c}
 c.blocks.push({x,z,w:w*abs(a)+d*abs(b),d:w*abs(b)+d*abs(a),actor29:o,poly29,park39})
}

;
// surface29.js
// Elevation-conforming intersection fans, clipped terrain and separated Ring Road decks.
function soil29(x,z){
 const h=(u,v)=>[u,ground8(u,v)-.34,v]
 const triangles=short30?trench29[x+'/'+z]:x>=10140&&x<=10320&&z>=1120&&z<=1440?trench29[x+'/'+z]:null
 if(triangles){
  for(const t of triangles){
   const begin=pts.length/3
   color.set(0x70904f);for(let k=0;k<6;k+=2)point(...h(t[k],t[k+1]))
   mark18(begin,3)
  }
 }else quad28(0x70904f,h(x,z),h(x,z+20),h(x+20,z),h(x+20,z+20),3)
}
function joint29(x,z,w){
 const P=(u,v)=>[u,ground8(u,v)+.069,v],a=P(x,z),steps=14,b=pts.length/3
 color.set(0x454b50)
 let p=P(x,z+w)
 for(let i=1;i<=steps;i++){
  const t=i*2*pi/steps,q=P(x+w*sin(t),z+w*cos(t))
  point(...a);point(...p);point(...q);p=q
 }
 mark18(b,1)
}
function railClear29(e,P,Q,s,t){
 if(s<10||t>e.l-10||e.l<36)return false
 for(let p of [P,Q,[(P[0]+Q[0])/2,0,(P[2]+Q[2])/2]]){
 const x=p[0],z=p[2]
 for(const r of local28(x,z)){
  if(r===e)continue
  const k=clamp((x-r.x)*r.dx+(z-r.z)*r.dz,0,r.l)
  if(Math.hypot(x-r.x-k*r.dx,z-r.z-k*r.dz)<(r.w||7)+.64)return false
 }
 }
 return true
}
function span29(c,e){
 const q=section29.get(e),d=q.road,low=d.n===1,edges=q.walls
 portals31(c,e)
 const pos=(s,h,k=0,upper=false)=>{
  const t=s/e.l
  const x=e.x+e.dx*s+h*(q.n[0]+(q.m[0]-q.n[0])*t)
  const z=e.z+e.dz*s+h*(q.n[1]+(q.m[1]-q.n[1])*t)
  const a=upper?0:offset29(d,project29(d,x,z).s)
  return [x,ground8(x,z)+a+k,z]
 }
 if(!state.eco)deckDetail32(c,e,pos,low)
 const N=Math.ceil(e.l/3.5)
 for(let j=0;j<N;j++){
 const a=e.l*j/N,b=e.l*(j+1)/N,mid=q.s+(a+b)*.5
 const band=(l,r,h,col,kind=0,upper=false)=>quad28(col,pos(a,l,h,upper),pos(a,r,h,upper),pos(b,l,h,upper),pos(b,r,h,upper),kind,l,r,8.4)
 band(-9.42,9.42,.028,0x928e7d)
 band(-8.57,8.57,.064,0x444b50,1)
 for(let f of [-1,1]){
 band(f*.05,f*.19,.102,0xf6bf36,5)
 if(j%2===0)band(f*4.01,f*4.15,.102,0xf0eee0,5)
 band(f*7.96,f*8.13,.111,0xe9e6c8,5)
 if(!edges)continue
 if(j%2===1){
 const r=pos(a,f*8.43,low?.78:.95)
 box(low?0xfbe3a5:0xe9bc46,...r,.075,.23,.63,0,e.angle)
 c.glow.push([low?0xfad484:0xff6a29,...r,.083,.155,.57,0,e.angle])
 if(low&&abs(offset29(d,mid))>3.1){
 line16(0xbac2c2,pos(a,f*8.715,2.44),pos(b,f*8.715,2.44),.087)
 c.glow.push([0xfff3cf,...pos(a,f*8.66,2.44),.128,.19,1.35,0,e.angle])
 }
 }
 const k=f*8.8
 if(low){
  const at=(s,n,h=0,up=false)=>pos(s,f*n,h,up)
  // Cast concrete walls stand just outside the drivable width.
  quad28(j%5===2?0x98948a:0xbcb9af,at(a,8.87,-.26),at(b,8.87,-.26),at(a,8.87,.04,true),at(b,8.87,.04,true))
  band(f*8.46,f*8.98,.23,0xb3aca0)
  if(abs(mid)>13){
   line16(0x9b9d98,at(a,9.03,.43,true),at(b,9.03,.43,true),.56,.92)
   if(j%2===0)line16(0x383d42,at(a,8.72,.42,true),at(b,8.72,.42,true),.08,.54)
  }
  if(abs(offset29(d,mid))>1.1){
   line16(0x868682,at(a,8.84,.15),at(a,8.84,-.37,true),.19,.21)
   line16(0x72716a,at(a,8.74,.95),at(b,8.74,.95),.09,.15)
  }
 }else{
  band(-9.23,9.23,-.76,0x8e8882)
  quad28(0x878a87,pos(a,k,-.76),pos(b,k,-.76),pos(a,k,.22),pos(b,k,.22))
  line16(0xb7b5aa,pos(a,k,.57),pos(b,k,.57),.46,1.11)
  line16(0x4a4f59,pos(a,k,1.24),pos(b,k,1.24),.15,.13)
  if(j%8===2&&abs(mid)>29&&abs(offset29(d,mid))>1.6){
   const p=pos(a,f*6.18,-.65),y=ground8(p[0],p[2])
   const check=nearest28(p[0],p[2],0)
   if(check.d>check.e.w+2.14)box(0x9b9992,p[0],(y+p[1])/2-.3,p[2],1.78,p[1]-y+.66,2.02,0,e.angle)
  }
 }
 line16(j%2?0x3c4141:0xf2bf3e,pos(a,f*8.56,.24),pos(b,f*8.56,.24),.13,.36)
 if(j%4===0)box(0xf7f5ca,...pos(a,f*8.55,.57),.16,.22,.23)
 }
 }
 if(low&&e===d.edges[4]){
 // Upper carriageway is an independent road spanning the opening.
 const [x,z]=d.center,y=ground8(x,z),rot=.22
 box(0x8a8c87,x,y-.57,z-.6,25.5,.71,21.2,0,rot)
 for(const f of [-1,1]){
  const x0=x+f*2.34,z0=z+f*10.22-.6
  box(0xb8b9b3,x0,y-.32,z0,23.6,.94,.55,0,rot)
  box(0x5b6667,x0,y+.91,z0,23.45,.115,.142,0,rot)
  for(let i=-5;i<=5;i++)box(0x636869,x0+i*2.2,y+.52,z0-i*.493,.12,.95,.12)
  tag28(c.g,'कलंकी  •  KALANKI',9.43,1.12,x0+f*.12,y+.31,z0+f*.45,'#12694b',rot+(f<0?pi:0))
 }
 }
}
const strip30=new Map()
for(const e of roads.slice(oldRoads27)){
 if(e.retired61)continue
 for(let i=Math.floor((min(e.x,e.x+e.dx*e.l)-16)/32);i<=Math.floor((max(e.x,e.x+e.dx*e.l)+16)/32);i++)
 for(let j=Math.floor((min(e.z,e.z+e.dz*e.l)-16)/32);j<=Math.floor((max(e.z,e.z+e.dz*e.l)+16)/32);j++){
 const k=key28(i,j);if(!strip30.has(k))strip30.set(k,[]);strip30.get(k).push(e)
 }
}
function vergeFree29(x,z,clearance){
 const roads30=clearance<=7?strip30.get(key28(Math.floor(x/32),Math.floor(z/32)))||[]:local28(x,z)
 for(let e of roads30){
 const s=clamp((x-e.x)*e.dx+(z-e.z)*e.dz,0,e.l)
 if(Math.hypot(x-e.x-s*e.dx,z-e.z-s*e.dz)<(e.w||7)+clearance)return false
 }
 return true
}

;
// city28.js
// Valley scenery is grouped into 200 m cells. Retire geometry and canvas
// textures together. Actor prototypes and terrain materials remain shared.
const active28=new Map(),cityBlocks28=[],protos28=new Map(),sv28=new T.TextureLoader()
function photos28(file){
 const t=graphics62.texture(file);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
}
const pavement28=photos28('asphalt_02'),brick28=photos28('brick_wall_02')
const signs28=['खाजा घर','तरकारी बजार','मोमो पसल','दूध डेरी','मोटर पार्ट्स','चिया चौतारी','औषधि पसल','किराना पसल','मिठाई पसल','नेपाली भान्सा']
const shopColors28=['#116359','#a33228','#1a4271','#674027']
const glow28=new T.MeshBasicMaterial({vertexColors:true,toneMapped:false}),poi28=new Map()
const dispose28=c=>{
 disposeCity38(c);disposeStreet45(c);c.g.removeFromParent()
 c.g.traverse(o=>{
 if(o.userData.stock28)return
 if(o.isMesh){o.geometry.dispose();if(o.userData.shutter32||o.userData.disposable33)o.material.dispose();if(o.userData.label28){o.material.map.dispose();o.material.dispose()}}
 })
}
function stock28(k,parent,x,y,z,angle=0){
 if(!protos28.has(k)){
 const o=k<6?person19(k):k===6||k===7?cattle19(k===6):prototype24(k-10)
 o.traverse(p=>p.userData.stock28=true);protos28.set(k,o)
 }
 const o=protos28.get(k).clone()
 o.position.set(x,y,z);o.rotation.y=angle;parent.add(o);return o
}
function tag28(g,title,w,h,x,y,z,bg,dir=0){
 const o=label(g,title,w,h,x,y,z,bg,'#fff6d5',dir)
 o.userData.label28=true;o.material.side=T.DoubleSide;o.material.map.anisotropy=3
 return o
}
function quad28(col,A,B,C,D,kind=0,l=0,r=0,w=0){
 const p=pts.length/3;color.set(col)
 for(const a of [A,B,C,C,B,D])point(...a)
 if(kind)mark18(p,kind,l,r,w)
}
function ribbon28(e,a,b,l,r,col,h,kind=0){
 const at=(t,k)=>{
 let x=e.x+t*e.dx+k*e.dz,z=e.z+t*e.dz-k*e.dx
 return [x,roadY28(e,x,z)+h,z]
 }
 quad28(col,at(a,l),at(a,r),at(b,l),at(b,r),kind,l,r,e.w)
}
function flat28(x,z,width,depth,angle,col,h,kind=0){
 const p=(a,b)=>{const X=x+a*cos(angle)+b*sin(angle),Z=z-a*sin(angle)+b*cos(angle);return [X,ground8(X,Z)+h,Z]}
 quad28(col,p(-width/2,-depth/2),p(-width/2,depth/2),p(width/2,-depth/2),p(width/2,depth/2),kind)
}
function plot28(c,x,z,rad){
 for(let [j,p] of poi28)if(dist8(x,z,...p)<rad+([172,202,7,15].includes(j)?26:18))return false
 if(x<1180||nearest28(x,z).d<rad+10||abs(smoothRise28(x,z))>.1)return false
 for(let p of c.bays)if((x-p.x)**2+(z-p.z)**2<(rad+19)**2)return false
 for(let b of c.blocks)if(abs(b.x-x)<rad+b.w&&abs(b.z-z)<rad+b.d)return false
 for(let r of c.rivers){
 const [u,v,s,t,w]=r,dx=s-u,dz=t-v,f=clamp(((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz||1),0,1)
 if(Math.hypot(x-u-f*dx,z-v-f*dz)<rad+w+2)return false
 }
 return true
}
function lineSide28(e,t,k,h=0){
 const x=e.x+t*e.dx+k*e.dz,z=e.z+t*e.dz-k*e.dx
 return [x,roadY28(e,x,z)+h,z]
}
function stall28(c,x,y,z,t){
 const r=t%2
 box(0x77492a,x,y+.75,z,3,.23,1.48)
 for(let a of [-1,1])for(let b of [-1,1])box(0x514438,x+1.34*a,y+1.21,z+.6*b,.071,2.5,.071)
 for(let j=-3;j<=3;j++)box(j%2?0xe1c479:r?0x983335:0x126460,x+j*.5,y+2.52,z,.51,.132,2.57,0,0,.15)
 for(let j=-5;j<=5;j++)for(let k=0;k<3;k++)part(rock,[0xc54327,0xf1a536,0x8aaa37][k],x+j*.238,y+.99,z+.4*(k-1),.26,.28,.35)
 c.blocks.push({x,z,w:1.45,d:.81})
 if(state.city28!==false)market32(c,x,y,z,t)
}
function structure28(c,l,x,z){
 const y=ground8(x,z),i=l.num,g=c.g
 const b=(col,u,h,v,w,H,d)=>box(col,x+u,y+h,z+v,w,H,d)
 const drum=(col,u,h,v,w,H)=>part(cyl,col,x+u,y+h,z+v,w,H,w)
 const dome=(col,u,h,v,w,H)=>part(ball12,col,x+u,y+h,z+v,w,H,w)
 const stone=0xf1e4cc,wood=0x512c22,gold=0xe5af40,red=0x953f28
 if(i===200){
 drum(stone,0,2,0,25,4);drum(stone,0,29,0,7.7,55)
 for(let j=0;j<11;j++){
 drum(0xc7bba4,0,5+j*4.52,0,8.18,.38)
 for(let a=0;a<6;a++)box(0x48555a,x+3.83*sin(pi*a/3),y+7+j*4.52,z+3.83*cos(pi*a/3),.84,1.57,.17,0,a*pi/3)
 }
 drum(stone,0,54,0,11.6,1.4);drum(0x64594d,0,55,0,11.3,.51);dome(stone,0,57,0,8.44,6);part(cone,gold,x,y+63,z,1.46,8,1.46)
 }else if(i===201){
 b(stone,0,11,0,6.6,24,6.6)
 for(let j of [4,11,17,24])b(0xb35b44,0,j,0,7.5,.76,7.5)
 for(let k=0;k<4;k++){
 const a=k*pi/2
 part(cyl,0xffffff,x+3.4*sin(a),y+20.5,z+3.4*cos(a),4.98,.22,4.98,0,a,pi/2)
 if(state.eco)for(let j of [0,2.19])line16(0x1c2832,[x+3.58*sin(a),y+20.5,z+3.58*cos(a)],[x+3.58*sin(a)+1.84*sin(j)*cos(a),y+20.5+1.84*cos(j),z+3.58*cos(a)-1.84*sin(j)*sin(a)],.22)
 }
 for(let j=0;j<8;j++)b(wood,0,24.73+.45*j,0,9-j,.53,9-j)
 drum(gold,0,29,0,.38,2)
 }else if(i===3||i===85){
 const start=blockers.length;chaitya18(x,z,i===3?2.26:2.81);blockers.length=start
 if(i===3)for(let j=0;j<6;j++)drum(0x795748,0,.22+j*.38,0,36-j*1.49,.5)
 }else if([36,120,155,100,158].includes(i)){
 const start=pts.length/3
 b(red,0,1.5,0,22,4.5,18);mark18(start,8)
 const tiers=i===155?5:i===100?2:3
 for(let n=0;n<tiers;n++){
 const size=13.6-n*2.15,h=3.6+n*4.42
 b(red,0,h+1.63,0,size,3.4,size)
 for(let a of [-1,1])for(let k=-1;k<=1;k++){
 b(wood,size*k/3,h+1.27,a*size*.51,size*.237,2.49,.21)
 b(wood,a*size*.51,h+1.27,size*k/3,.21,2.49,size*.237)
 }
 for(let j=0;j<6;j++)b(i===100?gold:j===0?0x372423:0x76261a,0,h+3.1+j*.26,0,size+5-j*1.35,.31,size+5-j*1.35)
 }
 part(cone,gold,x,y+5.3+tiers*4.42,z,1.69,4.1,1.69)
 }else if(i===202||i===172){
 const palace=i===172
 b(palace?0xd59872:stone,0,7,0,44,15,18)
 for(let n=-8;n<=8;n++)for(let h of [3,8,12])for(let a of [-1,1])b(0x384454,n*2.49,h,a*9.06,1.32,2.1,.19)
 for(let a of [-1,1])for(let j=-3;j<=3;j++)drum(stone,j*2.22,5.3,a*10.34,.94,10.6)
 for(let k=0;k<6;k++)b(palace?0x804032:0xf3ead6,0,15+k*.45,0,49-k*3,.55,24-k*2)
 if(palace)for(let j=0;j<9;j++)b(wood,0,18+j*.59,0,16-j*1.72,.65,16-j*1.72)
 else dome(gold,0,17.5,0,10,7)
 }else if(i===15){
 b(red,0,4,0,33,9,15);b(0x382f2c,0,9,0,36,.92,18)
 drum(stone,-11,12,0,4.49,23);drum(0x2d5763,-11,23,0,9,4);drum(stone,-11,25,0,10,.52)
 b(0xf3f2ed,5,14,0,3,3,25);b(0xc8dae6,5,14,0,22,.52,3);b(0xc23c33,5,16,10,.51,5,3)
 }else{
 b(0x637372,0,2,0,33,4,14)
 for(let j=-2;j<=2;j++){b(0x25454f,j*6,2,0,5.1,4.6,15);b(0x3778a0,j*6,4.67,0,5.89,.47,18)}
 for(let j of [-1,0,1])c.pending.push([11,x+7*j,y,z+14,0])
 }
 const rad=i===200?12.5:i===3?17.75:i===85?16.86:0
 const w=rad||(i===201?3.3:i===172||i===202?22:i===15||i===7?16.5:11)
 c.blocks.push({x,z,w,d:rad||(i===201?3.3:i===7?7:i===15?7.5:9),radius29:rad,special29:true})
 for(let a of [-1,1])tag28(g,l.en,14,1.87,x,y+3.13,z+11*a,'#713925',a<0?pi:0)
}
function addTerrain28(c){
 const u=c.i*200,v=c.j*200
 for(let a=0;a<200;a+=20)for(let b=0;b<200;b+=20){
 if(u+a<1160)continue
 soil29(u+a,v+b)
 }
 for(const [x,z,U,V,w] of c.data.water){
 const len=Math.hypot(U-x,V-z)
 if(!len)continue
 const dir={x,z,dx:(U-x)/len,dz:(V-z)/len,w}
 river31(c,dir,len)
 for(let t=0;t<len;t+=10){
 ribbon28(dir,t,min(t+10,len),-w-2,w+2,0x8b7652,-.45)
 ribbon28(dir,t,min(t+10,len),-w,w,0x369e9e,-.27,6)
 }
 }
}
function tree28(c,x,z,n){
 const i=n%4,h=(.77+(n%13)*.039)*(i%2?8.45:7.35)
 c.trees.push([x,ground8(x,z)-.47,z,h,h*[.86,.48,1.05,.51][i],i,noise18(x,z),false])
}
function road28(c,e){
 const {x,z,w,l,dx,dz,i}=e
 const sign=e.i%2?1:-1,h=.051+(i%5)*.001
 const ptside=(s,k,r)=>lineSide28(e,s,k,r)
 if(e.deck29){span29(c,e);return}
 roadSkin30(c,e);roadFinish33(c,e);streetWear34(e);marker33(c,e);if(!state.eco&&!e.bridge)paving32(c,e)
 if(e.bridge)return
 for(let a of [-1,1]){
 const d=a*(w+2.36),X=(s,h)=>ptside(s,d,h)
 for(let t=19;t<l-16;t+=43){
 const p=X(t,0)
 if(!state.eco&&a!==sign&&(short30||i%3)&&t<l-18){
 const [u,,v]=ptside(t,a*(w+5.15),0)
 if(vergeFree29(u,v,3.25)&&!inBay30(c,u,v,2.85)&&!c.blocks.some(b=>abs(b.x-u)<b.w+2&&abs(b.z-v)<b.d+2))tree28(c,u,v,i+t)
 }
 if(!vergeFree29(p[0],p[2],.67)||c.blocks.some(b=>abs(b.x-p[0])<b.w+.3&&abs(b.z-p[2])<b.d+.3)||inBay30(c,p[0],p[2],1.25))continue
 if(a===sign){
 line16(0x434443,p,X(t,7.46),.17)
 line16(0x717270,X(t,6.75),ptside(t,d*.72,7.18),.082)
 c.glow.push([0xffdfa6,...ptside(t,d*.72,7.18),1.24,.16,.49,0,e.angle])
 c.light.push({e,x:p[0],z:p[2]})
 if(t+43<l-16&&!state.eco){
 for(let j=0;j<3;j++){
 let last=X(t,7.42-j*.34)
 for(let k=1;k<=4;k++){
 const A=X(t+k*10.75,7.42-.95*sin(k*pi/4)-j*.34)
 line16(0x23292e,last,A,.036);last=A
 }
 }
 }
 }
 }
 for(let t=28,j=0;t<l-27;t+=e.narrow?32:24,j++){
 const n=Math.abs(i*19+j*29+a*11),suburb=e.rank<2||abs(z)>(6800/mapScale31)||x<(east28-6500/mapScale31)
 const [u,y,v]=ptside(t,a*(w+12+n%6),0)
 if(!plot28(c,u,v,7))continue
 if((suburb&&n%4<2)||n%11===3){
 tree28(c,u,v,n)
 if(!state.eco&&n%3===0)tree28(c,u+3.47*e.dx,v+3.47*e.dz,n+7)
 if(n%31===0)c.pending.push([n%2?7:6,u+2,y,v,1])
 }else if(n%13===1&&c.stalls<2){stall28(c,u,y,v,n);c.stalls++}
 else if(n%5===2)tree28(c,u,v,n)
 }
 }
 if(l>105&&i%9===4){
 const [x,y,z]=ptside(l*.51,sign*(w+2.86),0)
 if(vergeFree29(x,z,2.04)&&!inBay30(c,x,z,5.5)&&!c.blocks.some(g=>abs(g.x-x)<g.w+4&&abs(g.z-z)<g.d+4)&&!c.bays.some(b=>dist8(b.x,b.z,x,z)<34)){
 c.pending.push([10+[11,12,13,16,23,17][Math.floor(i/9)%6],x,ground8(x,z),z,e.angle])
 flat28(x,z,4.5,9,e.angle,0x867d6c,-.021)
 }}
 if(i%8===2&&l>60){
 const [X,Y,Z]=ptside(l*.46,sign*2.25,0)
 part(cyl,0x59564e,X,Y+.063,Z,1.02,.025,1.37,0,e.angle);part(cyl,0x33332f,X,Y+.079,Z,.78,.015,1.22,0,e.angle)
 c.holes.push([X,Z])
 }
 if(l>119&&i%23===1&&!e.narrow){
 for(let k=-3;k<=3;k++){
 let A=ptside(l*.5+k*3,sign*(w-1.02),.48)
 part(cone,0xe85617,...A,.62,.93,.62);part(cyl,0xffefdf,A[0],A[1]+.066,A[2],.35,.127,.35)
 }
 ribbon28(e,l*.5-10,l*.5+10,sign*(w-1),sign*w,0x827365,.082,2)
 const [X,Y,Z]=ptside(l*.5,sign*(w+.61),0);c.pending.push([5,X,Y,Z,0])
 }
}
function junction28(c,id){
 const [x,z]=junctions[id],near=paths8[id],y=ground8(x,z),R=max(...near.map(([,e])=>e.w||7))
 if(levelNodes29.has(id))return
 joint29(x,z,R);corner31(id,near,x,z)
 if(!signal28.has(id))return
 const crossings=[]
 for(let [,e] of near){
 const a=e.a===id?1:-1,yaw=e.angle+(a<0?pi:0),w=e.w
 let [X,Y,Z]=lineSide28(e,a===1?14:e.l-14,a*(w+.96),0)
 if(!vergeFree29(X,Z,.38)||inBay30(c,X,Z,1.1)){
  ;[X,Y,Z]=lineSide28(e,a===1?14:e.l-14,-a*(w+.96),0)
  if(!vergeFree29(X,Z,.38)||inBay30(c,X,Z,1.1)){
   ;[X,Y,Z]=lineSide28(e,a===1?18:e.l-18,a*(w+.96),0)
   if(!vergeFree29(X,Z,.38)||inBay30(c,X,Z,1.1))continue
  }
 }
 const stop=a===1?14:e.l-14
 ribbon28(e,stop-.18,stop+.18,a*(-w+.6),a*(-.3),0xf6efdb,.106,5)
 box(0x31393d,X,Y+2.21,Z,.17,4.64,.17)
 box(0x17222b,X,Y+4.68,Z,.82,2.03,.47,0,yaw)
 for(let k=-w+1;k<w-.6;k+=1.46){
  const [cx,,cz]=lineSide28(e,a===1?11.5:e.l-11.5,k+.325,0)
  if(crossings.some(q=>q.e!==e&&(q.x-cx)**2+(q.z-cz)**2<9.6))continue
  ribbon28(e,a===1?10:e.l-13,a===1?13:e.l-10,k,k+.65,0xffefd0,.088,5)
  crossings.push({x:cx,z:cz,e})
 }
 const name=streets28[e.street]
 if(name&&(name[1]||name[0])&&c.tags<4){
 const caption=name[1]||name[0],angle=e.angle+(a<0?pi:0)
 tag28(c.g,caption,4.78,1.07,X,Y+6.31,Z,'#165041',angle)
 box(0x344544,X,Y+5.41,Z,.11,1.86,.11)
 c.tags++
 }
 c.signals.push({id,e,x:X,y:Y,z:Z,yaw})
 }
 if(officers28.has(id))c.people.push({id,x,z,style:4})
 c.people.push({id,x,z,style:id%4})
}
function bays28(c,l){
 const [u,v]=junctions[l.id],x=l.x,z=l.z,ang=l.yaw27,y=ground8(x,z)
 const e={x:u,z:v,dx:sin(ang),dz:cos(ang),w:12}
 if(short30)bay30(c,l,e)
 else{
 for(let t=4;t<42;t+=6)ribbon28(e,t,t+6,-12,12,0x626863,-.017)
 for(let k of [-1,1])ribbon28(e,19,41,k*9.3-.1,k*9.3+.1,0xf9cc58,.034)
 const [U,Y,V]=lineSide28(e,43,0,0)
 if(nearest28(U,V).d>10){
 box(0x304644,U,Y+2.25,V,.18,4.65,.18)
 tag28(c.g,L(l.en,l.np),9.5,1.76,U,Y+4.51,V,l.area==='K'?'#13564f':l.area==='L'?'#8b3933':'#154570',ang+pi)
 }
 }
 if(hotels28.has(l.num)){
 for(const side of [1,-1]){
 const [X,Y,Z]=lineSide28(e,47,side*19,0)
 if(nearest28(X,Z).d<18||[...poi28.values()].some(q=>dist8(...q,X,Z)<33)||c.bays.some(b=>dist8(b.x,b.z,X,Z)<22))continue
 box(0xc5a576,X,Y+6.5,Z,11,13,10,0,ang)
 for(let j=0;j<4;j++)for(let a=-1;a<=1;a++)box(0x30495c,X+cos(ang)*a*3.2-sin(ang)*5.05,Y+2+j*3,Z-sin(ang)*a*3.2-cos(ang)*5.05,2,1.94,.16,0,ang)
 tag28(c.g,hotels28.get(l.num),10,1.56,X-sin(ang)*5.2,Y+3.53,Z-cos(ang)*5.2,'#593d27',ang+pi)
 c.blocks.push({x:X,z:Z,w:7.45,d:7.45,special29:true,poly29:[[-5.5,-5],[5.5,-5],[5.5,5],[-5.5,5]].map(([u,v])=>[X+cos(ang)*u+sin(ang)*v,Z-sin(ang)*u+cos(ang)*v])});break
 }
 }
 if(site28.includes(l.num)){
 const fp=poi28.get(l.num)
 if(fp&&!heritageSite43(c,l,...fp)&&!(typeof gardenSite53==="function"&&gardenSite53(c,l,...fp))){structure28(c,l,...fp);site31(c,l,...fp);detailSite32(c,l,...fp);landmark33(c,l,...fp);temple38(c,l,...fp)}
 }
 if(l.num===27)crossing31(c,l)
 if(l.num===167||l.num===18){
 const [px,py,pz]=lineSide28(e,42,6,0)
 tag28(c.g,l.num===167?'← पेप्सीकोला   भक्तपुर →':'← तीनकुने   जडीबुटी →',10,1.65,px,py+6.39,pz,'#134575',ang+pi)
 }
}
function placeSites28(){
 for(let j of site28){
 const l=lots[first27+j],d=j===172||j===202?26:j===7||j===15||j===85?21:16
 let best=-Infinity
 for(let r of (short30?[35,45,53,61,72,83,96,116,135,155,178,205,231]:[40,56,76,98,123,154]))for(let n=0;n<(short30?48:32);n++){
 const a=l.yaw27+n*pi/(short30?24:16),x=l.x+r*sin(a),z=l.z+r*cos(a)
 const score=cos(a-l.yaw27)*(short30?18:48)-r
 if(score<=best||!vergeFree29(x,z,d+6)||lots.some(b=>(x-b.x)**2+(z-b.z)**2<(d+(short30?15:22))**2)||[...poi28.entries()].some(([k,p])=>k!==j&&dist8(...p,x,z)<53))continue
 if(nearest28(x,z).d<d+10)continue
 if(score>best){poi28.set(j,[x,z]);best=score}
 }
 }
}
function cell28(i,j){
 const k=key28(i,j),data=tiles28.get(k)||{es:[],st:[],water:[],ps:[]}
 const c={g:group16(town8),i,j,data,trees:[],faces:[],blocks:[],glow:[],tags:0,stalls:0,pending:[],people:[],light:[],holes:[],signals:[],rivers:[],bays:[]}
 for(let u=i-1;u<=i+1;u++)for(let v=j-1;v<=j+1;v++){
 const a=tiles28.get(key28(u,v));if(a){c.rivers.push(...a.water);c.bays.push(...a.st)}
 }
 addTerrain28(c)
 for(let id of data.ps)junction28(c,id)
 for(let l of data.st)bays28(c,l)
 buildLots29(c,structures29.get(k))
 transitArchitecture43(c);
 for(let e of data.es){road28(c,e);roadDetails31(c,e);gardens31(c,e)}
 for(const l of data.st)fuelKiosk31(c,l)
 if(!state.eco){streetLife30(c);localLife32(c)}
 streetLayout45(c);if(typeof facilityTile49==="function")facilityTile49(c);
 if(c.trees.length)finishPlants18(c.g,0,c)
 const main=c.main31=batch(c.g)
 if(main){main.castShadow=main.receiveShadow=true;pack13(main)}
 for(let a of c.glow)box(...a)
 c.night=batch(c.g);if(c.night)c.night.material=glow28
 for(let r of c.signals){
 const lens=new T.Mesh(new T.CircleGeometry(.287,12),glow28)
 lens.userData.label28=false;lens.position.set(r.x+.26*sin(r.yaw),r.y+4.68,r.z+.26*cos(r.yaw));lens.rotation.y=r.yaw
 r.lens=lens;c.g.add(lens)
 }
 for(let a of c.people)a.o=stock28(a.style,c.g,a.x,ground8(a.x,a.z),a.z)
 if(state.city28!==false)for(let [t,x,y,z,yaw] of c.pending){
 if(t>7&&state.eco)continue
 const o=stock28(t,c.g,x,y,z,yaw)
 if(t>7)parked29(c,o,t,x,z,yaw)
 c.people.push({x,y,z,style:t,o})
 }
 for(const b of c.blocks)b.cell29=c.g
 finishCity38(c);finishStreet45(c);c.peopleBounds42=peopleBounds42(c.people);c.peopleShown42=true;freezeCityMatrices42(c);active28.set(k,c)
 addCityCell42(c,cityBlocks28,bucketIndex32,lights9)
}
let baseLights28=null,tileX28=-1,tileZ28=-1,cityRange28=0,waiting28=[],planX46=Infinity,planZ46=Infinity,planYaw46=0
function clearCells28(){
 evictWarm58(0);
 for(const c of active28.values())dispose28(c)
 active28.clear();bucketIndex32.clear();cityBlocks28.length=0;waiting28=[];tileX28=tileZ28=-1
 if(baseLights28)lights9.splice(0,lights9.length,...baseLights28)
}
function stream28(force=false){
 const x=tr.x,z=-tr.s,at=!regional61(tr),u=stamp28(x),v=stamp28(z),r=at?streamRadius42(range31()):0
 evictWarm58(force||!r?0:warmCap58());
 const changed=force||u!==tileX28||v!==tileZ28||cityRange28!==r
 if(!changed&&!waiting28.length)return
 baseLights28??=lights9.slice()
 if(changed){
 tileX28=u;tileZ28=v;cityRange28=r
 if(!poi28.size&&at)placeSites28()
 const retired=[]
 for(let [k,c] of active28)if(force||!r||abs(c.i-u)>r||abs(c.j-v)>r){retired.push(c);retireWarm58(k,c,!force&&r>0);active28.delete(k)}
 removeCityCells42(retired,cityBlocks28,bucketIndex32,lights9)
 waiting28=[]
 if(r)for(let i=max(5,u-r);i<=u+r;i++)for(let j=v-r;j<=v+r;j++){
 if(active28.has(key28(i,j)))continue
 if(i===u&&j===v)loadWarm58(i,j)
 else waiting28.push([i,j,dist8(i*200+100,j*200+100,x,z)])
 }
 prioritizeStream46(waiting28,x,z,tr.yaw,tr.v);planX46=x;planZ46=z;planYaw46=tr.yaw
 }else{
 if(Math.hypot(x-planX46,z-planZ46)>=18||Math.abs(Math.sin((tr.yaw-planYaw46)/2))>.24){prioritizeStream46(waiting28,x,z,tr.yaw,tr.v);planX46=x;planZ46=z;planYaw46=tr.yaw}
 const end=performance.now()+Math.min(streamBudget42(),saver31||scale19<.84||state.eco?.92:load13>23?1.69:3.55)
 do{
 const [i,j]=waiting28.pop()
 loadWarm58(i,j)
 }while(waiting28.length&&performance.now()<end)
 }
 town8.last9=-9999
}
const lenses28=[0x42fd8d,0xffc031,0xff3934].map(color=>new T.MeshBasicMaterial({color,toneMapped:false}))
function draw28(t){
 stream28()
 if(faces29)faces29.emissiveIntensity=.83*dusk18.value
 const x=tr.x,z=-tr.s,night=dusk18.value>.34,range=range31(),band46=cityDetail46([402,560,749][range],[236,338,439][range],state.eco||saver31||load13>28?106:218,perfTier42()),visibleD=band46.visible,houseD=band46.house,shadowD=band46.shadow
 const cityPeople=state.city28!==false,eco=state.eco
 for(let c of active28.values()){
 const dx=c.i*200+100-x,dz=c.j*200+100-z,S=dx*dx+dz*dz
 c.g.visible=S<visibleD*visibleD
 if(c.far31){
 const detail=S<houseD*houseD
 c.far31.visible=!detail;c.houses29.visible=detail
 }
 if(c.main31)c.main31.castShadow=S<shadowD*shadowD
 if(!c.g.visible)continue
 drawCity38(c,x,z,t);drawStreet45(c,x,z)
 if(c.night)c.night.visible=night;clock33(c)
 if(c.cast32||c.gates32){
  if(cosmeticCityDue45(c,x,z,t,perfTier42())){const d=Math.sqrt(S);districtTick32(c,t,d);openShops32(c,d);cityPerf42.decorTicks45++}
  else cityPerf42.decorSkipped45++
 }
 for(let r of c.signals){
 const f=phase21(r.id,r.e)
 if(r.displayPhase42!==f){r.displayPhase42=f;r.lens.position.y=r.y+4.68+.61*(f-1);r.lens.material=lenses28[f]}
 }
 if(!cityPeople||!peopleNear42(c.peopleBounds42,x,z)){
  if(c.peopleShown42)for(const a of c.people){a.o.visible=false;if(a.companion45)a.companion45.visible=false}
  c.peopleShown42=false;cityPerf42.actorGroupsSkipped++;continue
 }
 c.peopleShown42=true
 for(let a of c.people){
 const o=a.o,px=a.x-x,pz=a.z-z,limit=a.style>7?147:108
 cityPerf42.actorChecks++
 o.visible=!(eco&&a.style>7)&&px*px+pz*pz<limit*limit
 if(!o.visible){if(a.companion45)a.companion45.visible=false;continue}
 if(a.id!=null){
 const f=(tr.clock+a.id*3)%28
 if(a.style===4){
 if(direct32(a,t))continue
 const hold=f>=24||f>=9&&f<12||f>=21
 o.rotation.y=f<12?pi:pi/2;o.children[4].rotation.z=hold?1.71:.73+.44*sin(t*.006);o.children[3].rotation.x=hold?-1.67:-.43-.39*cos(t*.006)
 }else{
 walking45(a,t)
 }
 }else if(a.style===6||a.style===7)moveAnimal36(a,o,a.style===6,tr.clock)
 }
 }
}
function driver28(a,i,e,id,d,v){
 if(e.rank==null)return v
 if(e.deck29)return min(v,12.5)
 if(e.narrow)v=min(v,6.75)
 if(school28()&&schoolZone28(a.x,a.z))v=min(v,a.school28?3.7:5.4)
 if(e.i%23===1&&e.l>119&&abs(a.u-.5)*e.l<33)v=min(v,4.1)
 if(rush9()&&e.rank>1&&d<120)v*=.81
 if(state.city28!==false&&signal28.has(id)){
 const f=(tr.clock+id*3)%28
 if(f>=23.45&&d>13.3)v=min(v,max(0,d-19))
 }
 if(a.k===1&&rush9()&&lotAt28.has(id)&&d<86)v=min(v,6.1)
 return v
}

;
// streets30.js
// CC0 surface materials. Vehicles and road geometry use a common height sampler.
const aggregate30=photos28('worn_asphalt'),slabs30=photos28('concrete_pavement_02')
function inBay30(c,x,z,r){
 return c.bays.some(l=>{
  const [u,v]=junctions[l.id],a=x-u,b=z-v,dx=(l.x-u)/l.reach30,dz=(l.z-v)/l.reach30
  const t=clamp(a*dx+b*dz,0,l.reach30+(short30?7.2:18))
  return (a-dx*t)**2+(b-dz*t)**2<((short30?5.9:12)+r)**2
 })
}
function bay30(c,l,e){
 const d=l.reach30,w=5.75
 e.w=w
 for(let a=1;a<d+6;a+=4)ribbon28(e,a,min(d+6,a+4),-w,w,0x575957,.026,1)
 for(let k of [-1,1]){
 ribbon28(e,d-7,d+5.8,k*4.73-.082,k*4.73+.082,0xf8c541,.104,5)
 ribbon28(e,d+5.6,d+5.81,k*.56,k*4.73,0xffdd86,.104,5)
 }
 const [x,y,z]=lineSide28(e,d+7.1,0,0)
 if(!vergeFree29(x,z,3.6))return
 for(let j of [-1,1]){
  const [X,Y,Z]=lineSide28(e,d+7.1,j*2.7,0)
  box(0x415152,X,Y+1.89,Z,.1,4.08,.1)
  box(0xd7d7d2,X,Y+1.29,Z,.117,.47,.117)
 }
 box(0xc1c4b7,x,y+3.7,z,6.7,1.43,.128,0,l.yaw27)
 tag28(c.g,L(l.en,l.np),6.49,1.24,x-e.dx*.076,y+3.7,z-e.dz*.076,l.area==='K'?'#155e55':l.area==='L'?'#873b31':'#1a5068',l.yaw27+pi)
 if(typeof bayBadge38==='function')bayBadge38(c,l,x,y,z,e.dx,e.dz)
}
function roadSkin30(c,e){
 const {l,w,i,rank}=e,h=.057+.001*(i%4),wide=w>=7.5
 const at=(s,k,r=0)=>lineSide28(e,s,k,r)
 const marking=(s,t,k,b,col=0xede8d8)=>ribbon28(e,s,t,k-b/2,k+b/2,col,.096,5)
 const trim=id=>paths8[id].length===2&&!lotAt28.has(id)?1.6:signal28.has(id)?14:9
 const first=trim(e.a),last=l-trim(e.b)
 const count=Math.ceil(l/(short30?5.7:8.25))
 for(let j=0;j<count;j++){
  const a=l*j/count,b=l*(j+1)/count
  ribbon28(e,a,b,-w-1.45,w+1.45,0x998875,-.022,2)
  ribbon28(e,a,b,-w,w,0x454b50,h,1)
  const s=max(a,first),t=min(b,last)
  if(t<=s+.03)continue
  if(wide){marking(s,t,-.115,.094,0xeeb243);marking(s,t,.115,.094,0xeeb243)}
  for(const sign of [-1,1]){
   if(!e.narrow)marking(s,t,sign*(w-.45),.116)
   if(!e.bridge||s<9||t>l-9)continue
   const k=sign*(w+.6),P=at(s,k,.65),Q=at(t,k,.65)
   if(!railClear29(e,P,Q,s,t))continue
   line16(0x9b9d97,P,Q,.39,.93)
   line16(0x4b5150,at(s,k,1.23),at(t,k,1.23),.113)
   box(0x565959,...P,.25,1.32,.25)
  }
 }
 if(!e.narrow)for(let s=first+1;s<last-.7;s+=7.6){
  const t=min(last,s+3.42)
  if(wide)for(const f of [-1,1])marking(s,t,f*w*.49,.137)
  else marking(s,t,0,.143,rank===2?0xe8e2d2:0xf4c361)
 }
 if(e.bridge)return
 if(rank>=2){
  const n=Math.ceil(l/8)
  for(const k of [-1,1])for(let j=0;j<n;j++){
   const a=max(l*j/n,first),b=min(l*(j+1)/n,last)
   if(b-a<1.3)continue
   const f=w+.03,s=(a+b)/2
   const clean=[a+.1,s,b-.1].every(t=>{
    const [x,,z]=at(t,k*(f+.85))
    return !inBay30(c,x,z,1.1)&&vergeFree29(x,z,.34)
   })
   if(!clean)continue
   if(typeof sidewalkSpan52==='function')sidewalkSpan52(c,e,k,a,b);
   const left=k*f,right=k*(f+1.72),lo=at(a,left,.012),hi=at(b,left,.012)
   const A=at(a,left,.218),B=at(b,left,.218),C=at(a,right,.191),D=at(b,right,.191)
   quad28(0xafa28f,A,C,B,D,9)
   quad28(0x9e9589,at(a,right,-.4),C,at(b,right,-.4),D)
   quad28(0x81796f,lo,A,hi,B)
   for(let u=a;u<b;u+=2.2){
    const v=min(b,u+2.19),col=rank>2?(Math.floor(u/2.2)%2?0x393a38:0xddd7c6):0xb7ac9a
    ribbon28(e,u,v,left,k*(f+.21),col,.224)
    quad28(col,at(u,left-k*.012,.061),at(v,left-k*.012,.061),at(u,left-k*.012,.218),at(v,left-k*.012,.218))
   }
   if(!state.eco&&(i+j)%5===2&&b-a>2){
    const side=k*(w-.2)
    ribbon28(e,s-.46,s+.46,side-.16,side+.16,0x242a29,.085)
    for(let t=-.41;t<.46;t+=.115)ribbon28(e,s+t,s+t+.033,side-.16,side+.16,0x81817b,.093)
   }
   if(j===0||a===first)quad28(0x897e74,lo,A,at(a,right,-.16),C)
   if(j===n-1||b===last)quad28(0x897e74,hi,B,at(b,right,-.16),D)
  }
 }
 if(state.eco)return
 if(l>=49&&i%3===1){
  const s=l*.54,d=(i%2?1:-1)*(w*.6)
  const p=(u,v)=>at(s+u,d+v,.079)
  quad28(0x403f3d,p(-2.9,-.63),p(-2.76,.76),p(2.28,-.67),p(2.43,.66),10)
  const q=(u,v)=>at(s+u,d+v,.082)
  quad28(0x313338,q(-2.8,-.58),q(-2.66,.68),q(2.2,-.61),q(2.33,.59),10)
 }
 if(i%5===0&&l>47){
  const s=l*.42,k=(i%2?-1:1)*w*.67
  const [x,y,z]=at(s,k,0)
  part(cyl,0x373b3a,x,y+.068,z,.73,.052,.73)
  part(cyl,0x595952,x,y+.098,z,.63,.021,.63)
  for(let m=-2;m<=2;m++)box(0x2e3433,x,y+.115,z+m*.089,.34,.013,.025)
 }
}
function streetLife30(c){
 for(const l of c.data.st){
  const f=l.yaw27
  for(const side of [-1,1]){
   const p=short30?9.3:16.8,x=l.x+side*cos(f)*p,z=l.z-side*sin(f)*p
   if(!vergeFree29(x,z,3.5)||inBay30(c,x,z,2.2)||c.blocks.some(o=>abs(o.x-x)<o.w+2.4&&abs(o.z-z)<o.d+2.4))continue
   const y=ground8(x,z)
   if((l.num+side+1)%3===0){tree28(c,x,z,l.num+side+9);continue}
   if(l.num%2&&side<0)continue
   const at=(s,d,h)=>[x+sin(f)*s+d*cos(f),y+h,z+cos(f)*s-d*sin(f)]
   const metal=0x344c52
   for(const s of [-2.27,2.27]){
    box(metal,...at(s,.79*side,1.16),.074,2.93,.088,0,f)
    box(metal,...at(s,0,2.52),1.9,.09,.083,0,f)
   }
   box(l.area==='L'?0x82372d:0x396776,...at(0,0,2.63),2.38,.135,5.32,0,f)
   box(0x82847c,...at(0,.42*side,.46),.49,.09,4.09,0,f)
   for(const s of [-1.8,0,1.8])box(metal,...at(s,.46*side,.22),.41,.5,.12,0,f)
   if(c.people.length<9&&state.city28!==false){
    const [u,,v]=at(.88,-.49*side,0)
    queue32(c,l,at,side,f)
   }
  }
 }
}
function plinth30(ps){
 for(let i=0;i<ps.length;i++){
  const a=ps[i],b=ps[(i+1)%ps.length],l=dist8(...a,...b)
  if(l<.1)continue
  const ex=(b[1]-a[1])/l,ez=(a[0]-b[0])/l
  const point=(p,d,h)=>[p[0]+ex*d,ground8(p[0]+ex*d,p[1]+ez*d)+h,p[1]+ez*d]
  quad28(0x92867b,point(a,0,-.308),point(b,0,-.308),point(a,1.5,-.309),point(b,1.5,-.309),9)
  quad28(0x504943,point(a,0,-.264),point(b,0,-.264),point(a,.34,-.266),point(b,.34,-.266))
 }
}

;
// service28.js
// Original route plans and simulated fares. Distances come from the offline graph.
const lines28=[
 ['Ratna Park – Bhaktapur',[27,28,59,58,57,17,18,167,142,143,144,145,146,147,155]],
 ['Lagankhel – Ratna Park',[121,119,117,116,60,29,28,27]],
 ['Gongabu – Airport',[7,8,9,10,11,12,13,14,15]],
 ['Ring Road · Clockwise',[...Array.from({length:27},(_,j)=>j),0]],
 ['Chabahil – Sankhu',[13,84,85,86,90,91,92,93,94]],
 ['Lagankhel – Godawari',[121,21,134,135,136,137]]
]
const crewCalls28=new Set([27,28,59,58,57,167,142,143,144,145,146,147,155,121,119,117,116])
function busMenu28(){
 const ok=!reserved24(modelID())&&state.k!==2
 if(state.trip||!ok)return panel(L('Valley bus lines','उपत्यका बस सेवा'),state.trip?L('Finish the active trip or switch profiles first.','पहिले यात्रा पूरा गर्नुहोस्।'):L('Choose a public bus or microbus.','बस वा माइक्रोबस छान्नुहोस्।'),state.trip?[['Resume','start()'],['Profiles','profiles()'],['Back','hub10()']]:[['Bagmati EV','choose9(23);busMenu28()'],['Deluxe coach','choose9(1);busMenu28()'],['Back','hub10()']])
 grid(L('Valley bus lines','उपत्यका बस सेवा'),modelName(modelID())+' · '+car().load+' seats · '+L('Stop at each yellow bay to collect fares.','हरेक बिसौनीमा रोक्नुहोस्।'),lines28.map(([name,seq],i)=>[name+' · '+seq.length,'lineMenu28('+i+')']).concat([['Back','valleyMenu27()']]))
}

const hotels28=new Map([[38,'Himal Hotel · ठमेल'],[49,'Hotel Rani · दरबारमार्ग'],[120,'Patan Inn · पाटन'],[155,'Heritage Inn · भक्तपुर']])
function linePlan28(i,reverse=false,hails=true){
 const scheduled=lines28[i][1].map(j=>j+first27),requests28=[]
 if(reverse)scheduled.reverse()
 const order=[scheduled[0]],legs=[],ring=i===3
 const access=(a,b)=>short30?lots[a].reach30+lots[b].reach30:60
 const leg=(a,b)=>path27(...junctions[lots[a].id],lots[b].id,ring)
 for(let dest of scheduled.slice(1)){
 const prev=order[order.length-1],p=leg(prev,dest)
 let via=null
 if(hails&&p.distance>(short30?200:690)&&requests28.length<4){
 let score=Infinity,along=0
 for(let j=1;j<p.seq.length-1;j++){
 const [x,z]=junctions[p.seq[j]]
 along+=dist8(...junctions[p.seq[j-1]],x,z)
 if(min(along,p.distance-along)<(short30?75:290))continue
 const u=stamp28(x),v=stamp28(z)
 for(let h=u-1;h<=u+1;h++)for(let k=v-1;k<=v+1;k++){
 for(const l of tiles28.get(key28(h,k))?.st||[]){
 const n=l.num+first27
 if(scheduled.includes(n)||requests28.includes(n))continue
 const d=dist8(...junctions[l.id],x,z),cost=d+.024*abs(along-p.distance/2)
 if(d<(ring?28:short30?44:121)&&cost<score){score=cost;via=n}
 }
 }
 }
 }
 if(via!=null){
 const a=leg(prev,via).distance,b=leg(via,dest).distance
 if(a+b<=p.distance+(short30?68:270)&&min(a,b)>(short30?57:216)){
 requests28.push(via);order.push(via,dest);legs.push(Math.round(a+access(prev,via)),Math.round(b+access(via,dest)));continue
 }
 }
 order.push(dest);legs.push(Math.round(p.distance+access(prev,dest)))
 }
 const distance=legs.reduce((a,b)=>a+b,0)
 return {line28:i+1,loop28:i===3,order,legs,distance,requests28,index:0,origin:order[0],goal:order[order.length-1],count:car().load,gross:Math.round(420+distance*.83),reverse28:reverse}
}
function lineMenu28(i,reverse=false,hails=true){
 const p=linePlan28(i,reverse,hails),n=p.order.length
 const args=i+','+reverse+','+hails
 grid('L'+(i+1)+' · '+stopName(p.origin)+' → '+stopName(p.goal),line('Stops',n)+line('Road distance',(p.distance/1000).toFixed(1)+' km')+line('Base pay',money(p.gross))+line('Fares','NPR 15 + 4/km')+(p.requests28.length?line('✋ Request stops',p.requests28.length):'')+'<br>'+p.order.map(j=>(p.requests28.includes(j)?'✋ ':'')+stopName(j)).join(' › '),[['Start service','runLine28('+args+')'],['Timed departure','timed32('+args+')'],['Reverse route','lineMenu28('+i+','+!reverse+','+hails+')'],['Extra pickups · '+(hails?'On':'Off'),'lineMenu28('+i+','+reverse+','+!hails+')'],['Back','busMenu28()']])
}
function runLine28(i,reverse,hails=true){
 if(state.trip||reserved24(modelID())||freight9())return busMenu28()
 let p=linePlan28(i,reverse,hails);accept9(p.origin,p.goal,p)
}
function board28(r,c){
 const n=c.index,end=c.order.length-1
 r.pass28=(r.pass28||[]).filter(j=>j>n)
 const room=car().load-r.pass28.length,k=min(room,r.serviceQueue39?.index===n?r.serviceQueue39.board:lineBoardForecast39(r,c))
 let charge=0
 for(let j=0;j<k;j++){
 const to=min(end,n+1+(j*5+n*7+c.line28)%min(5,end-n))
 let fare=15+Math.ceil(c.legs.slice(n,to).reduce((a,b)=>a+b,0)/1000)*4
 r.manifest.push([r.goal,c.order[to],fare]);r.tickets+=fare;charge+=fare;r.pass28.push(to)
 }
 r.onboard28=r.pass28.length;c.count=r.onboard28;c.gross+=charge;r.gross=c.gross;r.ann28=null
 r.lastBoard28=k;r.lastFare28=charge
}
function airport28(){
 if(state.trip)return panel('Airport transfers',L('Use an idle profile for airport transfers. You can also take local requests in a parked taxi.','विमानस्थल सेवाका लागि खाली प्रोफाइल छान्नुहोस्।'),[['Resume','start()'],['Profiles','profiles()'],['Back','hub10()']])
 if(!taxi22(modelID()))return panel('Airport transfers',L('Choose a taxi for passenger transfers.','ट्याक्सी छान्नुहोस्।'),[['Valley taxi','choose9(11);airport28()'],['Metro EV','choose9(13);airport28()'],['Back','hub10()']])
 const home=first27+15
 offers21=[38,49,120,155].map((n,j)=>{
 let origin=j%2?first27+n:home,goal=j%2?home:first27+n
 let distance=Math.round(path27(...junctions[lots[origin].id],lots[goal].id).distance+60)
 let c=offersDecor22({home:origin,taxi21:true,origin,goal,guest:(j+state.done)%names21.length,count:min(car().load,j+1),order:[origin,goal],index:0,distance},0,j)
 c.air28=true;c.transfer22=j%2?hotels28.get(n)+' → TIA':'TIA → '+hotels28.get(n);c.gross+=90;c.limit+=90
 return c
 })
 list21()
}
function sights28(){
 grid('Kathmandu · Landmarks',L('Start at the approach bay. Locations and architecture are approximate.','नजिकको बिसौनीबाट सुरु गर्नुहोस्।'),site28.map((j,k)=>[stopName(j+first27),'go27('+j+','+site28[(k+1)%site28.length]+')']).concat([['Back','valleyMenu27()']]))
}
function credits28(){
 panel('Map credits','© OpenStreetMap contributors · ODbL 1.0<br>www.openstreetmap.org/copyright<br>Geofabrik Nepal · 18 Dec 2026 UTC<br>Mapzen terrain · USGS SRTM<br>Poly Haven · Rob Tuytel, Dimitrios Savva, Amal Kumar & Charlotte Baglioni<br>Offline, simplified game routes. Use real navigation for travel. Source database and credits are in assets/osm28.js, footprints29.js, compact30.js, compactLots30.js and MAP-LICENSE.txt. Mapped footprints use simulated façades. Heritage references: UNESCO Kathmandu Valley World Heritage Site (list/121) and Nepal Tourism Board. Route research: Nepal Department of Roads and the JICA urban transport study. Maps are compressed and representative; no live navigation or photographic replicas.',[['Back','valleyMenu27()']])
}
function galaxy28(){
 if(window.safe11)return notice('Compatibility mode is active')
 Object.assign(state,{quality:3,eco:0,flag19:true,adapt:1,fps:2,density:3,city28:true,galaxy28:true})
 scale19=.85;quality();resize19();save();console22()
}
function hud28(){
 const r=tr,c=r.contract
 if(r.x<1100)return
 const {e,s}=nearest28(r.x,-r.s)
 let [en,np]=streets28[e.street]||[]
 let name=e.ring27?ringName33(e,s,r):L(en||np,np||en)
 if(!name)name=e.narrow?L('Local lane','गल्ली'):L('Valley road','उपत्यका सडक')
 if(r.deck29)name=r.deck29===1?'Kalanki · Underpass':'Gwarko · Flyover'
 if(!r.trafficMsg&&!walking&&!r.pump11&&!r.check15&&!r.failed&&!c?.taxi21&&!r.handling){
 if(school28()&&schoolZone28(r.x,-r.s))name+=' · '+L('School zone','विद्यालय क्षेत्र')
 if(c?.requests28?.includes(r.goal))name='✋ '+L('Request stop','अनुरोध बिसौनी')+' · '+stopName(r.goal)
 show('routeHint',true);$('routeHint').textContent=name+(e.i%23===1&&e.l>119&&!e.narrow&&abs(s-e.l*.5)<60?' · Roadwork':'')
 }
 if(c?.line28){
 const goal=r.goal-first27,delta=dist8(r.x,-r.s,lots[r.goal].x,lots[r.goal].z)
 if(r.loaded&&r.waypoint==null&&delta<(short30?74:160)&&r.ann28!==c.index&&state.staff20!==false&&!r.handling){
 if(talk20(crewCalls28.has(goal)?'line28_'+goal:'arrive'+c.index%3,4))r.ann28=c.index
 }
 if(c.due32||c.depart39)timeHud32(r,c)
 $('condition').innerHTML+='<br>L'+c.line28+' · '+(c.index+1)+'/'+c.order.length+' · '+money(r.tickets)
 if(r.handling)$('dest').textContent=stopName(r.goal)+' · '+Math.ceil(r.handling)+'s'
 }
 if(r.clock>(r.dip28||0)&&abs(r.v)>2)for(let tile of active28.values())for(let [x,z] of tile.holes){
 if(dist8(r.x,-r.s,x,z)<1.62){r.dip28=r.clock+.45;r.shock=.085;r.bounceSpeed=-.46;noise17(.22,.083,244);buzz9(20);return}
 }
}
let conductor28,boarders28=[]
function crew28(t,m){
 if(!isWorld()||!tr?.contract||freight9()||mode!=='drive'){
 if(conductor28)conductor28.visible=false
 for(let o of boarders28)o.visible=false
 return
 }
 const r=tr,c=r.contract,h=r.handling||0,q=car(),bus=state.k===1
 if(!conductor28){
 conductor28=stock28(0,town8,0,0,0)
 for(let j=0;j<4;j++)boarders28.push(stock28(j,town8,0,0,0))
 }
 const door=-q.l/2+(bus?.86:2.05),end=c.index===c.order.length-1
 const place=(o,x,y,z)=>o.position.copy(m.position).add(new V(x,y,z).applyAxisAngle(new V(0,1,0),r.yaw))
 conductor28.visible=!!c.line28&&(!!h||bus&&cam!==1)
 conductor28.scale.setScalar(bus?.94:.89)
 place(conductor28,h?-q.w/2-1.18:-.42,h?.01:.91,door+1.11)
 conductor28.rotation.y=r.yaw+(h?-pi/2:.24)
 conductor28.children[3].rotation.x=h?-1.17+.45*sin(t*.008):-.42
 conductor28.children[4].rotation.z=.28+.18*sin(t*.006)
 fare32(r,c,m,t,door,bus);if(h)for(const p of [...riders10,...queues15])p.visible=false
 const plan=h>0?(r.serviceQueue39||servicePlan39(r,c)):null;
 for(let [j,o] of boarders28.entries()){
 const a39=plan&&boardActor39(j,plan,h,r.span32||(c.line28?4.5:2.6));
 o.visible=!!a39;
 if(!a39){if(typeof boardingLuggage53==="function")boardingLuggage53(o,j,a39,t);continue;}
 const {a,leaving}=a39;
 if(typeof passengerDoorPose48==='function')place(o,...passengerDoorPose48(a,q.w,bus?.92:.47,door,j))
 else place(o,-q.w/2-4.13-j*.91+(4.55+j*.91)*a,(bus?.92:.47)*smooth26((a-.74)/.26),door-(1-a)*(.73+j*.52))
 o.rotation.y=r.yaw+(leaving?-1:1)*pi/2
 stride10(o,t*.012+j);if(typeof boardingLuggage53==="function")boardingLuggage53(o,j,a39,t)
 }
}
// Vehicle-specific trim. Each wheel is already articulated independently.
function details28(r,s){
 const {truck,bus,van,w,f,d,belt,top,i}=s,id=modelID(),g=r.parts,chrome=0xadb5b5,ink=0x24282a
 for(let a of [-1,1]){
 if(truck){
 const y=id===3?1.24:1.09,z=f+(id===3?2.4:1.26)
 for(let k=0;k<2;k++){
 box(ink,a*(w-.025),.64+k*.173,z,.23,.063,.671)
 for(let j=0;j<5;j++)box(chrome,a*(w+.079),.668+k*.173,z-.253+j*.121,.045,.024,.066)
 }
 box(chrome,a*(w+.021),y+.393,z+.245,.047,.36,.044)
 }else if(bus){
 for(let j=0;j<4;j++){
 const z=f+2.25+(j+.5)*(d*2-3.19)/4
 box(ink,a*(w+.022),1.02,z,.032,.077,.231)
 box(chrome,a*(w+.041),1.026,z,.017,.035,.166)
 for(let k=0;k<4;k++)box(0x434649,a*(w+.012),.79+k*.037,d-.606,.036,.023,.747)
 }
 }else{
 const z=d*.64
 box(chrome,a*(w+.015),.46,z*.21,.031,.044,d*1.16)
 if(van)box(ink,a*(w+.018),belt-.125,z-.32,.029,.035,d*.83)
 }
 }
 mesh16(g,'chrome12')
 if(truck&&[2,3,19,22].includes(id)){
 const gate=r.flap
 for(let a of [-1,1]){
 let P=a*w*.69
 for(let j=0;j<7;j++){
 const u=(j-3)*.071
 box([0xe43827,0xf6bc29,0x148878,0x1754a6][(j+id)%4],P+u,-1.045,.143,.076,.076,.03,pi/4)
 }
 for(let j=-1;j<=1;j++){
 const z=P+j*.062
 line16(ink,[z,-1.23,.13],[z,-1.52,.13],.022)
 part(cone,j===0?0xe8a23a:0xb6271d,z,-1.55,.13,.071,.165,.071)
 }
 }
 mesh16(gate,'paint12')
 }
 if(generating24)return
 for(let {wheel,a,R} of r.rollers){
 for(let j=0;j<24;j++){
 const p=j*pi/12
 box(0x222322,a*.081,R*.993*cos(p),R*.993*sin(p),.094,.014,.034,0,0,p)
 }
 mesh16(wheel)
 }
}
const pedals28=[],boot28=group16(pod22)
function panelWork28(mid,y,R,wide,top){
 if(!pedals28.length){
 for(let i=0;i<3;i++){
 let g=group16(pod22);pedals28.push(g)
 box(0x585959,0,-.062,-.045,.022,.117,.03)
 box(0x171b20,0,-.111,0,i===2?.078:.103,.119,.027)
 for(let j=0;j<4;j++)box(0x7e8182,0,-.067-j*.026,.017,i===2?.059:.079,.007,.009)
 mesh16(g)
 }
 for(let j=0;j<5;j++)box(j%2?0x252c33:0x131617,0,j*.019,0,.26-j*.031,.023,.088)
 mesh16(boot28)
 }
 const r=tr,ev=[8,13,23].includes(modelID()),heavy=heavy17(),gear=driveGear()
 const g=r.rev?0:parseInt(gear.slice(1))||0
 const shift=clamp((performance.now()-grab22)/530,0,1),kick=sin(shift*pi)
 boot28.position.set(mid-.746,-1.039,0);boot28.scale.x=heavy?1.22:.84
 shifter22.rotation.x=ev?.18:(g%2?.17:-.18)+kick*.28
 shifter22.position.x+=ev?0:(Math.floor((g-1)/2)-1)*.061*(1-kick)
 shifter22.scale.y=ev?.69:state.k===2?1.26:state.k===1?1.09:.97
 for(let [i,o] of pedals28.entries()){
 o.visible=i>0||!!state.gears&&!ev
 let amount=i===0?+!!keys.clutch:i===1?(keys.brake||padBrake?padBrake?padLevel9[1]:pedals9.brake:0):cruise?1:keys.gas||padGas?padGas?padLevel9[0]:pedals9.gas:0
 o.position.set(mid-.54+i*.129,-.806,-.007)
 o.rotation.x+=(-.18-amount*.88-o.rotation.x)*.24;o.rotation.z=i===2?.1:0
 }
}
function frame28(t,m){
 crew28(t,m)
 if(!isWorld())return
 if(tr.x>=1160){

 if(!state.eco&&state.weather22!==false){
 const s=.5+.5*sin(tr.x*.012-tr.s*.018+tr.clock*.065)
 sun.intensity*=1-.21*s*s*(.52+.48*wet())
 }
 if(autoSchedule39(tr))sky.material.uniforms.east10.value=cos((scheduleHour39(tr)-12)*pi/12)
 if(tr.x>14200)sky.material.uniforms.bend18.value=clamp((tr.x-east28)*.000008,-.088,.088)
 }
}

;
// valley27.js
const legacy28=[[2800, 500], [2700, 300], [2700, 100], [2700, -200], [2800, -500], [2900, -700], [3100, -900], [3300, -1000], [3500, -1000], [3700, -1000], [3900, -1000], [4100, -900], [4300, -800], [4500, -600], [4600, -400], [4700, -200], [4700, 0], [4700, 200], [4700, 400], [4600, 600], [4500, 800], [4300, 1000], [4100, 1000], [3900, 1000], [3700, 900], [3400, 800], [3100, 700], [3700, 0], [3700, 200], [3700, 400], [3500, 400], [3300, 400], [3100, 500], [2900, 100], [3100, 100], [3300, 100], [3500, 100], [3500, -100], [3500, -300], [3300, -400], [3300, -600], [3100, -300], [3300, -100], [3700, -200], [3700, -400], [3800, -600], [3900, -800], [4000, -600], [4100, -400], [3900, -200], [3900, 0], [4100, 0], [4100, -200], [4300, -200], [4300, -400], [4400, 0], [4500, 200], [4300, 200], [4100, 200], [3900, 200], [3900, 400], [4100, 400], [4300, 400], [4500, 400], [4300, -600], [3500, -700], [3200, -1200], [3000, -1400], [3200, -1700], [2700, -1200], [2600, -900], [2400, -700], [2300, -200], [2300, 100], [3400, -1300], [3500, -1700], [3700, -1400], [3900, -1200], [4000, -1400], [4100, -1700], [4100, -2000], [4300, -1300], [4400, -1100], [4600, -900], [4700, -700], [4900, -700], [5100, -700], [5200, -1000], [5300, -1300], [5600, -1600], [5400, -700], [5700, -800], [6000, -900], [6300, -1000], [6700, -1100], [7100, -1400], [5100, -400], [5500, -300], [5200, 0], [4900, 100], [4800, -400], [2500, 500], [2200, 500], [1900, 500], [1600, 500], [1300, 400], [1700, 800], [2300, 800], [2800, 900], [3100, 900], [2700, 1200], [2400, 1200], [3100, 1300], [3100, 1600], [3000, 2000], [3000, 2300], [3900, 600], [3900, 800], [3700, 700], [4100, 800], [4200, 600], [4300, 800], [4400, 600], [4100, 1200], [3800, 1200], [3700, 1500], [3500, 1700], [3700, 1900], [3900, 2200], [4300, 1300], [4300, 1600], [4300, 1900], [4300, 2300], [4600, 1300], [4600, 1100], [4800, 1400], [5000, 1700], [5200, 2000], [4800, 800], [5100, 900], [5400, 1100], [5700, 1300], [5000, 400], [5200, 400], [5400, 400], [5600, 400], [5800, 400], [6000, 400], [6300, 500], [6600, 500], [6900, 500], [5300, 700], [5600, 100], [5900, 0], [6100, 200], [6300, 200], [6500, 200], [6700, 100], [6300, -400], [6700, -300], [7100, -500], [7600, -700], [7000, 100], [6300, 800], [6600, 900], [6000, 900], [5700, 800], [4900, 400], [3800, 100], [3800, 200], [3600, 200], [3600, -300], [3800, -400], [4000, -300], [4200, -300], [4400, -400], [4500, -300], [4600, -100], [3300, -800], [3500, -500], [3200, 300], [2900, 300], [3000, -100], [2600, 600], [2600, 1500], [3100, 1800], [3300, -2000], [3900, -1600], [4800, -800], [5300, -100], [4000, 700], [4200, 700], [4500, 700], [4200, 900], [3600, 1200], [4400, 2200], [5100, 1500], [5700, 200], [6100, 400], [6800, 700]]
const norm27=s=>s.toLowerCase().replace(/[\s.\-_]/g,'')
function match27(l,s){
 return norm27([l.en,l.np,l.alias||'',...(districts27[l.area]||[]),l.num<27?'Ring Road चक्रपथ':'',heritage27.includes(l.num)?'Heritage सम्पदा':''].join(' ')).includes(norm27(s))
}
function valleyMenu27(){
 if(globalThis.yatraBasic63)return mapBasic63()
 const active=state.trip
 if(active){if(!worldEligible46(active))return busy32();return openWorldMenu46()}
 const rows=[[L('Choose start & destination','सुरु र गन्तव्य छान्नुहोस्'),'pick27()'],[L('Ring Road · 27 stops','चक्रपथ · २७ बिसौनी'),'go27(0,1,true)']]
 for(const [a,b] of [[27,155],[7,15],[121,137],[85,94],[108,115],[155,161],[38,79],[36,120]])rows.push([stopName(first27+a)+' → '+stopName(first27+b),'go27('+a+','+b+')'])
 rows.push([L('Back','फर्कनुहोस्'),'hub10()'])
 rows.splice(1,0,[L('Ring Road crossings','चक्रपथका मार्ग'),'crossings29()'],[L('Airport transfers','विमानस्थल ट्याक्सी'),'airport28()'],[L('Valley bus lines','उपत्यका बस सेवा'),'busMenu28()'],[L('Landmark drives','सम्पदा यात्रा'),'sights28()'],[L('Map credits','नक्सा स्रोत'),'credits28()'])
 rows.unshift([L('Valley itineraries','उपत्यका भ्रमण'),'openWorldMenu46()'])
 rows.splice(1,0,[L('Map length','नक्साको दूरी')+' · '+scaleName31(),'scaleMenu30()'])
 if(typeof corridorMenu44==='function')rows.splice(2,0,[L('Named road corridors','मुख्य सडक मार्ग'),'corridorMenu44()'])
 grid(L('Kathmandu Valley','काठमाडौं उपत्यका'),(scaleName31()+' · ')+L('620 destinations · © OpenStreetMap contributors<br>Choose a drive. Starting here moves your free drive and keeps check-ins.','६२० गन्तव्य · © OpenStreetMap contributors<br>स्थान बदल्दा पुरानो दर्ता सुरक्षित रहन्छ।'),rows)
}
function pick27(origin=-1,area=''){
 if(state.trip)return worldEligible46(state.trip)?pickWorld46(false,area):busy32()
 const choices=lots.slice(first27).map((l,i)=>[l,i]).filter(([l,i])=>i!==origin&&(!area||l.area===area)).sort(([a],[b])=>a.en.localeCompare(b.en))
 const sel='<select style="max-width:45%;padding:7px" id="area27">'+['','K','L','B','V'].map(k=>'<option value="'+k+'" '+(area===k?'selected':'')+'>'+(k?L(...districts27[k]):L('All districts','सबै जिल्ला'))+'</option>').join('')+'</select>'
 grid(origin<0?L('Start from','सुरु'):stopName(origin+first27)+' →',sel+' <input id="look27" style="max-width:50%;padding:7px" placeholder="Search / खोज" autocomplete="off">'+pickerBar43('stop43'),[[L('Back','फर्कनुहोस्'),origin<0?'valleyMenu27()':'pick27()']])
 $('area27').onchange=e=>pick27(origin,e.target.value)
 bindPicker43('stop43',$('look27'),choices,([l],q)=>match27(l,q),([,i])=>stopName(first27+i),([,i])=>origin<0?pick27(i):plan27(origin,i))
}
function plan27(a,b){
 const A=a+first27,B=b+first27,p=path27(...junctions[lots[A].id],lots[B].id)
 const rows=[[L('Free drive','स्वतन्त्र यात्रा'),'go27('+a+','+b+')']]
 if(!state.trip&&!reserved24(modelID()))rows.push([L('Take job','काम लिनुहोस्')+' · '+money(quote9(A,B).gross),'accept9('+A+','+B+')'])
 if(!state.trip&&taxi22(modelID()))rows.push([L('Local ride requests','स्थानीय अनुरोध'),'rides21(false,'+A+')'])
 rows.push([L('Change destination','गन्तव्य बदल्नुहोस्'),'pick27('+a+')'])
 grid(stopName(A)+' → '+stopName(B),(p.distance/1000).toFixed(2)+' km · '+L('Game roads','खेलको दूरी')+'<canvas id="preview27" width="840" height="294" style="display:block;width:100%;max-height:27vh;object-fit:contain;margin:6px 0"></canvas>'+p.seq.filter(n=>lotAt28.has(n)).map(n=>stopName(lotAt28.get(n))).join(' › '),rows)
 preview27(p.seq)
}
function go27(a,b,ring=false,corridor=0,itinerary=null){
 if(!state.trip&&!canDrive41())return vehicle35(modelID());
 if(state.trip){
  if(!worldEligible46(state.trip))return busy32()
  const stops=itinerary||(ring?[...Array.from({length:27},(_,i)=>first27+i),first27]:[first27+b])
  if(!retargetWorld46(stops,ring?39:corridor))openWorldMenu46()
  return
 }
 let v=lots[a+first27],prev=state.trip
 state.trip={osm28:true,network:true,free:true,owner:!globalThis.yatraBasic63&&!!owned()?.active,loaded:false,s:-v.z,x:v.x,yaw:v.yaw27,goal:first27+b,visited:{...prev?.visited,[a+first27]:true},fuel:prev?.fuel??100,slides:[],gross:0,ring27:ring?1:0,closed:-1,...([34,39,41].includes(corridor)?{corridor44:corridor}:{})}
 if(itinerary)assignWorldPlan46(state.trip,itinerary,corridor)
 start();notice(v.en+' → '+stopName(tr.goal))
}
function check27(){
 if(!tr.ring27)return false
 if(tr.ring27===27){tr.ring27=0;tr.laps27=(tr.laps27||0)+1;save();notice(L('Ring Road complete','चक्रपथ पूरा'));return true}
 tr.ring27++;tr.goal=first27+tr.ring27%27;save()
 notice(tr.ring27+'/27 · '+stopName(tr.goal));return true
}
function preview27(path){
 const el=$('preview27'),c=el.getContext('2d'),ps=path.map(i=>junctions[i]),xs=ps.map(p=>p[0]),zs=ps.map(p=>p[1])
 const mid=v=>(Math.min(...v)+Math.max(...v))/2,span=v=>Math.max(...v)-Math.min(...v)
 const s=min(690/max(650,span(xs)),205/max(360,span(zs))),X=x=>420+(x-mid(xs))*s,Z=z=>147+(z-mid(zs))*s
 c.fillStyle='#102e36';c.fillRect(0,0,840,294);c.lineCap='round'
 function line(a,b,color,w){
 c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(X(a[0]),Z(a[1]));c.lineTo(X(b[0]),Z(b[1]));c.stroke()
 }
 const groups=[[],[],[]]
 for(let j=oldRoads27;j<roads.length;j++){
  const e=roads[j];if(e.retired61||s<=.08&&e.rank<2)continue
  const a=junctions[e.a],b=junctions[e.b],ax=X(a[0]),az=Z(a[1]),bx=X(b[0]),bz=Z(b[1])
  if(Math.max(ax,bx)<-8||Math.min(ax,bx)>848||Math.max(az,bz)<-8||Math.min(az,bz)>302)continue
  groups[e.ring27?2:e.rank>=3?1:0].push([ax,az,bx,bz])
 }
 groups.forEach((g,i)=>{if(!g.length)return;c.beginPath();c.lineWidth=[2,3,5][i];c.strokeStyle=['#46656b','#779396','#39a998'][i];for(const [ax,az,bx,bz]of g){c.moveTo(ax,az);c.lineTo(bx,bz)}c.stroke()})
 ps.slice(1).forEach((q,j)=>line(ps[j],q,'#ffd062',7))
 for(let j=0;j<ps.length;j++){
 let [x,z]=ps[j],end=j===ps.length-1;if(j&&!end&&!lotAt28.has(path[j]))continue
 c.fillStyle=end?'#ffd062':'#ecffff';c.beginPath();c.arc(X(x),Z(z),!j||end?10:4,0,2*pi);c.fill()
 }
 c.font='bold 22px sans-serif';c.fillStyle='#fff';c.fillText('↑ N',15,29)
 c.fillStyle='#ecffff';c.fillText('A',X(xs[0])-23,Z(zs[0])-9)
 c.fillStyle='#ffd062';c.fillText('B',X(xs[xs.length-1])+11,Z(zs[zs.length-1])-9)
}

;
// crossings29.js
// Free-drive entry points on the approach lanes, far enough back to see the whole ramp.
function crossings29(){
 if(state.trip&&(!state.trip.network||state.trip.contract))return launch8()
 grid(L('Ring Road crossings','चक्रपथका मार्ग'),L('Free drive starts on the approach. Stay on the main lanes to go through. Side roads lead to the surface junction.','मुख्य लेनबाट सिधा जानुहोस्। छेउको बाटो चोकतिर जान्छ।'),[
 [L('Kalanki underpass → Balkhu','कलंकी अन्डरपास → बल्खु'),'approach29(1,1)'],
 [L('Kalanki underpass → Bafal','कलंकी अन्डरपास → बाफल'),'approach29(1,-1)'],
 [L('Gwarko flyover → Satdobato','ग्वार्को फ्लाइओभर → सातदोबाटो'),'approach29(2,1)'],
 [L('Gwarko flyover → Balkumari','ग्वार्को फ्लाइओभर → बालकुमारी'),'approach29(2,-1)'],
 [L('Kalanki surface → Kalanki Mandir','कलंकी चोक → कलंकी मन्दिर'),'approach29(1,0)'],
 [L('Gwarko surface → Lamatar','ग्वार्को चोक → लामाटार'),'approach29(2,0)'],
 [L('Back','फर्कनुहोस्'),'valleyMenu27()']])
}
function approach29(id,dir){
 let prev=state.trip
 if(prev&&(!prev.network||prev.contract))return launch8()
 const d=decks29[id],stop=dir>0?(id===1?25:21):dir<0?(id===1?1:19):id===1?181:141
 let e=dir<0?d.edges[d.edges.length-1]:d.edges[0],sign=dir,goal=first27+stop
 if(!dir){
 const center=lots[first27+(id===1?0:20)].id
 const [nbr,inbound]=paths8[center].filter(([j,r])=>r.rank>=3&&!r.deck29).sort((a,b)=>junctions[a[0]][0]-junctions[b[0]][0])[0]
 e=inbound;sign=e.a===nbr?1:-1
 goal=lots.findIndex(v=>v.en===(id===1?'Kalanki Mandir':'Lamatar'))
 if(goal<0)goal=first27+(id===1?181:141)
 }
 const inset=Math.min(16,e.l*.38),s=sign===1?inset:e.l-inset,k=sign*(e.narrow?1.9:2.32)
 if(!state.trip&&!canDrive41())return vehicle35(modelID());
 state.trip={network:true,osm28:true,layers29:true,deck29:dir?id:0,free:true,owner:!!owned()?.active,loaded:false,x:e.x+s*e.dx+k*e.dz,s:-(e.z+s*e.dz-k*e.dx),yaw:e.angle+(sign>0?pi:0),goal,visited:{...prev?.visited},fuel:prev?.fuel??100,slides:[],gross:0,ring27:0,closed:-1}
 start();notice((id===1?'Kalanki':'Gwarko')+' → '+stopName(goal))
}
function migrate29(r){
 if(!r.prior29||r.x<1070)return
 delete r.prior29
 const x=r.x,z=-r.s,b=atDeck29(x,z)
 if(b){
 const p=project29(b,x,z),s=-(p.e.dx*sin(r.yaw)+p.e.dz*cos(r.yaw))
 if(p.d<18&&abs(s)>.84&&abs(p.s)<(b.n===1?120:305)){
  const side=s>0?2.75:-2.75
  r.x=p.e.x+p.e.dx*p.t+p.e.dz*side;r.s=-(p.e.z+p.e.dz*p.t-p.e.dx*side)
  r.yaw=p.e.angle+(s>0?pi:0);r.v=0;r.deck29=b.n;return
 }
 }
 const near=lots.find(l=>l.area&&dist8(x,z,l.x,l.z)<16)
 if(near){r.x=near.x;r.s=-near.z;r.yaw=near.yaw27;r.v=0;return}
 const p=nearest28(x,z,0)
 if(p.d>p.e.w+.8){
 const s=-sin(r.yaw)*p.e.dx-cos(r.yaw)*p.e.dz>0?1:-1
 r.x=p.u+s*2*p.e.dz;r.s=-(p.v-s*2*p.e.dx);r.yaw=p.e.angle+(s>0?pi:0);r.v=0
 }
}

;
// settings31.js
// Driver controls for a single profile. Preferences remain optional on 2.9 saves.
function centre31(){
 const entries=[
 [L('Valley drives','उपत्यका यात्रा'),'valleyMenu27()'],
 [L('Map length','नक्साको दूरी')+' · '+scaleName31(),'scaleMenu30()'],
 [L('Graphics & traffic','दृश्य र ट्राफिक'),'renderMenu31()'],
 [L('Seat, mirrors & switches','सिट र ऐना'),'cabMenu32()'],
 [L('Steering & tilt','स्टेयरिङ र टिल्ट'),'controlMenu31()'],
 [L('Driving feel','सवारीको चाल'),'handling33()'],
 [L('Fleet office','यातायात कम्पनी'),'office31()'],
 [L('Paint & trim','रङ र सजावट'),'livery31()'],
 [L('Save transfer','सेभ सार्नुहोस्'),'transfer31()'],
 [L('Back','फर्कनुहोस्'),'hub10()']]
 grid(L('Drive settings','यात्रा सेटिङ'),'<span class="intro31">YATRA &nbsp; / &nbsp; 3.3</span>'+L('Kathmandu Valley · 620 stops','काठमाडौं उपत्यका · ६२० बिसौनी'),entries)
 $('panel').classList.add('tools31')
}
function back31(){if(mode==='menu')centre31();else console22()}
function setting31(name,limit,menu){
 state[name]=((state[name]??(name==='range31'||name==='texture31'||name==='dead31'||name==='response31'?1:0))+1)%limit
 if(name==='range31'||name==='texture31'){if(town8&&isWorld())clearCells28();textureQuality31()}
 if(name==='density'&&isWorld()&&town8)resetTraffic9()
 save();menu()
}
function preset31(i){
 if(i===2&&window.safe11)return notice(L('Turn off compatibility mode first','पहिले अनुकूलता बन्द गर्नुहोस्'))
 const [q,f,range,tex,eco]=[[1,0,0,0,1],[2,2,1,1,0],[3,2,2,2,0]][i]
 Object.assign(state,{maxPerf57:false,quality:q,fps:f,eco,adapt:1,flag19:i===2,range31:range,texture31:tex,preset31:i,realism51:i})
 quality();textureQuality31();if(isWorld())clearCells28()
 save();renderMenu31()
}
function textureQuality31(){
 const aniso=min(renderer.capabilities.getMaxAnisotropy(),[1,4,8][state.texture31??1])
 for(const t of [slabs30,aggregate30,brick28,pavement28,faces29?.map,trees18])if(t&&t.anisotropy!==aniso){t.anisotropy=aniso;t.needsUpdate=true}
}
function renderMenu31(){
 grid(L('Graphics & traffic','दृश्य र ट्राफिक'),L('Frame rates are targets. Adaptive mode reduces distance and resolution when needed.','आवश्यकताअनुसार दृश्यको दूरी र गुणस्तर स्वतः घट्छ।'),[
 ['Ultra · 60 FPS','preset31(2)'],['Balanced · 60 FPS','preset31(1)'],['Battery · 30 FPS','preset31(0)'],['Maximum performance · 30 FPS','applyMaxPerf57()'],
 [L('Detailed frame diagnostics','विस्तृत गति सूचक')+' · '+(state.diag58?'ON':'OFF'),"toggleDiag58(true)"],
 ...(typeof realismMenu51==='function'?[['Visual realism','realismMenu51()']]:[]),
 ['Adaptive · '+(state.adapt?'ON':'OFF'),'state.adapt=state.adapt?0:1;quality();save();renderMenu31()'],
 ['Traffic · '+['Empty','Light','Normal','Busy'][state.density],"setting31('density',4,renderMenu31)"],
 ['View distance · '+['Near','Normal','Far'][state.range31??1],"setting31('range31',3,renderMenu31)"],
 ['Surface detail · '+['Low','High','Ultra'][state.texture31??1],"setting31('texture31',3,renderMenu31)"],
 ['Back','back31()']])
}
const deadZones31=[.022,.048,.078,.115],tiltGains31=[1.92,2.58,3.45,4.2]
function controlMenu31(){
 grid(L('Steering & tilt','स्टेयरिङ र टिल्ट'),L('Hold the phone level in landscape, then set centre. Tilt left to turn left.','फोन तेर्सो समातेर केन्द्र मिलाउनुहोस्। बायाँ ढल्काउँदा बायाँ मोडिन्छ।'),[
 [L('Touch wheel response','स्पर्श स्टेयरिङ')+' · '+wheelResponse46(),'cycleWheel46()'],
 [L('Live tilt calibration','टिल्ट मिलाउनुहोस्'),'tiltMenu34()'],
 [L('Set centre & enable tilt','केन्द्र मिलाएर टिल्ट चलाउनुहोस्'),'state.zero22=raw22;state.gyro=1;tiltInput=0;inputMode();save();controlMenu31()'],
 ['Tilt · '+(state.gyro?'ON':'OFF'),'state.gyro=state.gyro?0:1;tiltInput=0;inputMode();save();controlMenu31()'],
 ['Dead zone · '+Math.round(100*deadZones31[state.dead31??1])+'%',"setting31('dead31',4,controlMenu31)"],
 ['Tilt response · '+['Gentle','Normal','Quick','Sport'][state.response31??1],"setting31('response31',4,controlMenu31)"],
 ['Steering · '+['Soft','Normal','Fast','Direct'][state.sense],"setting31('sense',4,controlMenu31)"],
 ['Return · '+['Slow','Normal','Quick'][state.center],"setting31('center',3,controlMenu31)"],
 ['Reset centre','state.zero22=0;tiltInput=0;save();controlMenu31()'],['Back','back31()']])
}
let pending31=null
function transfer31(note=''){
 pending31=null
 grid(L('Save transfer','सेभ सार्नुहोस्'),note||L('One driver profile, including its fleet, active trip and settings. Local music files stay on this device.','हालको प्रोफाइल, सवारी र यात्रा सार्न सकिन्छ। गीतहरू यही फोनमा रहन्छन्।'),[
 ['Export driver '+(profile+1),'export31()'],['Import backup','pick31()'],...(valid10(localStorage[slotKey(profile)+'.before31'])?[[L('Previous driver','अघिल्लो चालक'),'undo31()']]:[]),['Local checkpoints','backups10()'],['Back','centre31()']])
}
function export31(){
 const raw=JSON.stringify({application:'Yatra Compact',schema:1,scale:mapScale31,profile:state})
 if(window.YatraFiles){YatraFiles.write(raw);return}
 const f=new Blob([raw],{type:'application/json'}),u=URL.createObjectURL(f),a=document.createElement('a')
 a.href=u;a.download='Yatra-driver-'+(profile+1)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),5000)
}
function pick31(){
 if(window.YatraFiles)return YatraFiles.read()
 const f=document.createElement('input');f.type='file';f.accept='.json,application/json'
 f.onchange=async()=>{const file=f.files[0];if(!file)return;if(file.size>1048576)return transfer31('Choose a Yatra backup under 1 MB.');try{receive31(await file.text())}catch{transfer31('Could not read that backup.')}}
 f.click()
}
function validate31(raw){
 if(typeof raw!=='string'||raw.length>1048576)return null
 const doc=JSON.parse(raw,(k,v)=>{
  if(['constructor','prototype','__proto__'].includes(k)||/[^a-zA-Z0-9_ .:-]/.test(k)||typeof v==='string'&&/[<>]/.test(v))throw Error('Invalid field')
  if(typeof v==='number'&&!Number.isFinite(v))throw Error('Invalid number')
  return v
 })
 if(doc?.application!=='Yatra Compact'||doc.schema!==1||![1,3,5].includes(doc.scale))return null
 const data=valid10(JSON.stringify(doc.profile))
 if(!data||data.owned.length!==catalogue.length||data.wraps.length!==catalogue.length||
 !data.wraps.every(x=>x&&typeof x==='object'&&!Array.isArray(x))||!Number.isInteger(data.density)||data.density<0||data.density>3||
 !Array.isArray(data.serviceLog)||!Number.isFinite(data.xp)||!Number.isFinite(data.rep)||typeof data.firm!=='string'||!/^[^"'{}\\]{0,64}$/.test(data.firm))return null
 if(!Number.isInteger(data.fps)||data.fps<0||data.fps>4)return null
 if(!data.owned.every(o=>o===null||o&&typeof o==='object'&&['jobs','meters','due'].every(t=>Number.isFinite(o[t]))))return null
 for(const w of data.wraps)for(const [name,cap] of [['trim31',3],['scheme31',4],['rgb17',0xffffff],['stripe17',0xffffff]])if(w[name]!=null&&(!Number.isInteger(w[name])||w[name]<0||w[name]>cap))return null
 if(!data.log.every(o=>o&&Number.isFinite(o.net)&&Number.isInteger(o.model??o.k)&&catalogue[o.model??o.k]))return null
 if(!!data.sandbox48!==(profile===70))return null
 if('blur60' in data&&![0,1,2].includes(data.blur60))return null
 if('bloom60' in data&&typeof data.bloom60!=='boolean')return null
 if(typeof validRoadConditions49==="function"&&!validRoadConditions49(data))return null
 if(typeof validBusiness50==="function"&&!validBusiness50(data))return null
 const r=data.trip
 if(r&&(!Number.isFinite(r.x)||abs(r.x)>100000||abs(r.s)>150000||r.closed>=roads.length||r.network&&r.deck29!=null&&![0,1,2].includes(r.deck29)))return null
 if(r?.network&&(tripScale31(r)!==doc.scale||!Number.isInteger(r.goal)||!lots[r.goal]||!Number.isFinite(r.yaw)||!r.visited||r.shift30!=null||r.contract&&(!r.contract.order.length||r.contract.index<0||r.contract.index>=r.contract.order.length)))return null
 for(const k of ['range31','texture31','response31','dead31','sense','center','music31','plan31'])if(k in data&&(!Number.isInteger(data[k])||data[k]<0||data[k]>(['range31','texture31','center'].includes(k)?2:k==='music31'?4:3)))return null
 for(const [key,cap] of Object.entries({left32:4,right32:4,slide32:4,pitch32:4,reflection32:2,switch32:1}))if(key in data&&(!Number.isInteger(data[key])||data[key]<0||data[key]>cap))return null
 if(data.reports32&&(!Array.isArray(data.reports32)||data.reports32.length>12||data.reports32.some(h=>!h||!catalogue[h.i]||!Number.isFinite(h.d)||typeof h.type!=='string')))return null
 if(r?.contract?.due32&&(!Array.isArray(r.contract.due32)||r.contract.due32.length!==r.contract.order.length||!r.contract.due32.every(x=>Number.isSafeInteger(x))))return null
 return {data,scale:doc.scale}
}
function receive31(raw){
 if(typeof receiveVoicePack46==='function'&&receiveVoicePack46(raw))return;
 if(typeof receiveConvoy48==='function'&&receiveConvoy48(raw))return;
 if(typeof receiveMod48==='function'&&receiveMod48(raw))return;
 try{pending31=validate31(raw)}catch{pending31=null}
 if(!pending31)return transfer31('Invalid or incompatible Yatra file. Your profile is unchanged.')
 grid('Replace driver '+(profile+1)+'?',line('Cash',money(pending31.data.cash))+line('Completed jobs',pending31.data.done)+line('Valley',pending31.scale+':1')+'<br>The current profile will remain in Previous driver.',[['Cancel','transfer31()'],['Import this profile','applySave31()']])
}
function applySave31(){
 if(!pending31||mode!=='menu')return
 const k=slotKey(profile),old=localStorage[k],prevScale=localStorage[scaleKey30()]
 try{
  if(old){localStorage[k+'.before31']=old;localStorage[k+'.scaleBefore31']=mapScale31;localStorage[k+'.prev']=old}
  localStorage[scaleKey30()]=pending31.scale===5?'short':pending31.scale===3?'balanced':'full'
  localStorage[k]=JSON.stringify(pending31.data);pending31=null;location.reload()
 }catch{if(prevScale)localStorage[scaleKey30()]=prevScale;else delete localStorage[scaleKey30()];transfer31('Storage full. Import cancelled.')}
}
function range31(){
 const r=state.range31??(state.quality===3?2:1)
 return saver31||state.eco||state.quality===0?0:min(r,state.adapt?(scale19<.76?0:scale19<.9?1:2):2)
}
// Android power and memory hints affect current rendering only.
let saver31=false,pressureUntil31=0
function device31(level,power=false,trim=false){
 if(trim){
  pressureUntil31=performance.now()+46000
  smallCells30.clear()
 }
 const lower=power||level>=3||performance.now()<pressureUntil31
 if(saver31!==lower){
  saver31=lower
  if(lower)scale19=min(scale19,.74)
  else scale19=1
  resize19()
 }
}
function undo31(){
 const k=slotKey(profile),data=valid10(localStorage[k+'.before31'])
 if(!data)return transfer31('No previous driver available.')
 const scale=data.trip?.network?tripScale31(data.trip):Number(localStorage[k+'.scaleBefore31'])||3
 receive31(JSON.stringify({application:'Yatra Compact',schema:1,profile:data,scale}))
}

;
// places31.js
// Shortened landmark approaches use local road bearings and full-size lanes.
function open31(c,p,r){
 const [x,,z]=p
 return vergeFree29(x,z,r)&&!inBay30(c,x,z,r)&&!c.blocks.some(b=>abs(b.x-x)<b.w+r&&abs(b.z-z)<b.d+r)
}
function corner31(id,near,x,z){
 if(near.length!==2||near.some(([,e])=>e.deck29||e.l<12))return
 const arms=near.map(([,e])=>{let f=id===e.a?1:-1;return [e.dx*f,e.dz*f,e.w]})
 const [[a,b,w],[u,v,h]]=arms,turn=a*v-b*u
 if(abs(turn)<.06||a*u+b*v>.22)return
 // Join the two edge stripes with quadratic curves. No curb or obstacle at the apex.
 for(const side of [-1,1]){
  let Q=(t,k)=>{
   const r=1-t,d=side*(w-.45+k),e=-side*(h-.45+k)
   const X=x+r*r*(a*1.62+b*d)+t*t*(u*1.62+v*e)+t*r*(b*d+v*e)*1.1
   const Z=z+r*r*(b*1.62-a*d)+t*t*(v*1.62-u*e)-t*r*(a*d+u*e)*1.1
   return [X,ground8(X,Z)+.099,Z]
  }
  if(min(w,h)>5)for(let j=0;j<6;j++)quad28(0xe2dfd2,Q(j/6,-.055),Q(j/6,.055),Q((j+1)/6,-.055),Q((j+1)/6,.055),5)
 }
}
function arrow31(e,s,dir,k,turn){
 const a=(t,u)=>lineSide28(e,s+dir*t,dir*(k+u),.113)
 const color=0xf2eee0
 const paint=(p,q,r,t)=>quad28(color,a(...p),a(...q),a(...r),a(...t),5)
 paint([-2,-.12],[-2,.12],[.95,-.12],[.95,.12])
 paint([.83,-.63],[.83,.63],[2.08,0],[2.08,0])
 if(turn){
 paint([-.89,0],[-.63,0],[-.22,turn*.81],[.04,turn*.81])
 paint([-.66,turn*.64],[.32,turn*.64],[.38,turn*1.24],[.38,turn*1.24])
 }
}
function apron31(){
 for(let j=0;j<48;j++){
  const f=j*pi/24
  box(j%2?0x36393a:0xf5c643,12.06*sin(f),.32,12.06*cos(f),1.56,.47,.29,0,f)
  if(j%6===3){
   for(let a of [-1,1])box(0xf4eac7,16*sin(f)+cos(f)*.42,.071,16*cos(f)-sin(f)*.42,1.89,.04,.21,0,f+a*.56)
   box(0x27373b,11*sin(f),1.21,11*cos(f),.09,2.34,.09)
   part(cyl,0x194d9a,11*sin(f),2.34,11*cos(f),1.36,.13,1.36,0,f,pi/2)
   box(0xfffbee,11.09*sin(f),2.34,11.09*cos(f),.87,.17,.04,0,f)
   for(let a of [-1,1])box(0xfffbee,11.1*sin(f)-cos(f)*.31,2.34+a*.129,11.1*cos(f)+sin(f)*.31,.49,.13,.04,a*.76,f)
  }
 }
}
function crossing31(c,l){
 // Ratna Park. Reserve both stair runs before placing the overhead walkway.
 const arms=paths8[l.id].map(p=>p[1]).filter(e=>e.w>=5&&!e.bridge&&!e.deck29).sort((a,b)=>b.l-a.l)
 for(const e of arms)for(const f of [.5,.39,.61,.29,.71]){
  const t=e.l*f,d=e.w+2
  if(min(t,e.l-t)<18)continue
  const P=(u,k,h)=>lineSide28(e,t+u,k,h)
  if(![-1,1].every(b=>[0,3,6,9,12].every(u=>open31(c,P(b*u,b*d,0),1.19))))continue
  const steel=0x30424b,red=0xb72d26
  const B=(color,u,v,h,w,H,D)=>box(color,...P(u,v,h),w,H,D,0,e.angle)
  B(steel,0,0,6.14,d*2+2.1,.46,2.62)
  for(const b of [-1,1]){
   B(steel,0,d*b,2.91,.61,6.45,.63)
   B(steel,b*1.27,0,7.49,d*2+2.1,.09,.1)
   B(red,b*1.29,0,6.93,d*2+2.1,1.09,.09)
   tag28(c.g,'रत्नपार्क     •     RATNA PARK',min(12,d*1.7),.95,...P(b*1.35,0,6.94),'#b11e27',e.angle+(b<0?pi:0))
   for(let j=0;j<29;j++){
    const u=(1.31+j*.366)*b,H=6.27-j*.216
    B(0x9a9488,u,b*d,H,2,.22,.38)
    if(j%4===0)for(const s of [-1,1])B(steel,u,b*d+s,.55+H,.065,1.13,.07)
   }
   for(const s of [-1,1]){
    line16(steel,P(1.31*b,d*b+s,7.4),P(11.64*b,d*b+s,1.28),.09)
    line16(steel,P(1.31*b,d*b+s,6.01),P(11.64*b,d*b+s,-.1),.22)
   }
   c.glow.push([0xffdda1,...P(0,4*b,5.89),2,.08,.27,0,e.angle])
  }
  c.cross31=true;return
 }
}
function roadDetails31(c,e){
 if(e.deck29||e.l<22)return
 for(const f of [-1,1]){
  const id=f===1?e.b:e.a,n=lotAt28.get(id)-first27
  if(e.w>=6.5&&paths8[id].length>2&&e.l>36){
   const t=f===1?e.l-20:20
   if(e.w>=7.5){
    arrow31(e,t,f,e.w*.74,1);arrow31(e,t,f,e.w*.246,-1)
    if(e.l>54)for(let s=0;s<4;s++){
     const q=t-f*(3.25+s*2.84),k=e.w*.49*f
     ribbon28(e,q-1.31,q+1.31,k-.068,k+.068,0xf4edcc,.112,5)
    }
   }else arrow31(e,t,f,e.w*.49,0)
  }
  const name=({0:'कलंकी   •   KALANKI',20:'ग्वार्को   •   GWARKO',17:'तीनकुने  /  विमानस्थल',18:'कोटेश्वर  /  भक्तपुर',15:'त्रिभुवन विमानस्थल',7:'नयाँ बसपार्क',38:'ठमेल  •  THAMEL'})[n]
  if(e.l>32&&(name||e.ring27&&paths8[id].length>2&&e.i%3===0)){
   const t=f>0?e.l-min(32,e.l*.53):min(32,e.l*.53)
   const A=(u,h)=>lineSide28(e,t,f*u,h)
   if(!open31(c,A(e.w+1.37,0),.68))continue
   const k=e.w+1.37
   line16(0x5b6261,A(k,0),A(k,7.47),.27)
   line16(0x5b6261,A(k,6.72),A(.16,6.72),.21)
   tag28(c.g,name||'चक्रपथ  •  RING ROAD',e.w+.35,1.64,...A(e.w*.51,6.75),n===20||n===15?'#204679':'#105c49',e.angle+(f>0?pi:0))
   if([17,18].includes(n)){
    // Tapered median refuge and transverse warning bars on the arterial approaches.
    for(let j=0;j<6;j++){
     const s=t-f*(j-1)*1.1
     ribbon28(e,s,s+.18,-.16-j*.074,.16+j*.074,0xffcb4a,.116,5)
    }
   }
  }
 }
 if(state.eco)return
 if(e.bridge){
  for(let s=14;s<e.l-12;s+=6)for(const side of [-1,1]){
   const P=h=>lineSide28(e,s,side*(e.w+.62),h)
   if(!railClear29(e,P(0),P(.5),s,s+.2))continue
   box(0xd9b953,...P(1.24),.24,.23,.3,0,e.angle)
   c.glow.push([0xfbb055,...P(1.36),.23,.059,.14,0,e.angle])
  }
 }else if(e.l>49){
  const b=e.i%2?1:-1,s=19,at=(u,h,k=0)=>lineSide28(e,s+u,b*(e.w+2.36+k),h)
  if(e.i%4===1&&open31(c,at(0,0),.85)){
   box(0x545f61,...at(0,4.2),1.28,1.36,1.05,0,e.angle)
   for(let j=-3;j<=3;j++)box(0x84918b,...at(j*.14,4.23,.61),.184,1.11,.06,0,e.angle)
   for(let j of [-1,0,1])line16(0x363937,at(j*.35,4.89),at(j*.35,7.06),.048)
   box(0xe3b456,...at(0,2.4),.32,.58,.27)
  }
  for(let u=0;u<min(4,e.l/15);u++){
   const p=at(10+u*1.47,-.14,-8.7-e.w*2)
   if(!open31(c,p,1.01))continue
   part(rock,[0x4d6736,0x899548,0x3f5429,0x627d43][u],...p,1.82,1.42+.18*u,1.83)
   if(!u)tree28(c,p[0],p[2],e.i+3)
  }
 }
}
function river31(c,e,len){
 for(const b of [-1,1])for(let t=0;t<len;t+=6){
  const u=min(len,t+6),d=e.w+.27
  const A=(s,k,h)=>lineSide28(e,s,b*(d+k),h)
  if(![t,u].every(s=>{const [x,,z]=A(s,1.36,0);return vergeFree29(x,z,1.75)&&!inBay30(c,x,z,1.82)}))continue
  quad28(0x8b8175,A(t,0,-.38),A(t,1.35,.025),A(u,0,-.38),A(u,1.35,.025),10)
  ribbon28(e,t,u,b*(d+1.35),b*(d+3.38),0xb2a591,.021,9)
  line16(0x787a73,A(t,1.31,.09),A(u,1.31,.09),.22)
  if(!state.eco&&t%24===0){
   const [x,y,z]=A(t,3.46,0)
   if(open31(c,[x,y,z],2))tree28(c,x,z,abs(~~x))
  }
 }
}
function site31(c,l,x,z){
 const y=ground8(x,z),i=l.num
 const B=(col,u,h,v,w,H,D)=>box(col,x+u,y+h,z+v,w,H,D)
 for(const side of [-1,1]){
  if(i===7||i===15){
   const airport=i===15
   if(airport)for(let j=-7;j<=7;j++){
    B(j%2?0x465e62:0x365465,j*2.13,5.9,7.57*side,2.02,3.11,.14)
    B(0xd2cabb,j*2.13,5.6,7.69*side,.086,3.56,.22)
    if(j%4===0)c.glow.push([0xffebb7,x+j*2.13,y+5.38,z+side*7.69,1.81,.85,.078])
   }
   for(let j=-2;j<=2;j++){
    B(0xbebeb5,j*6+2.51,2.46,side*8.47,.24,5.18,.24)
    c.glow.push([0xffdf90,x+j*6,y+4.38,z+side*8.13,2.94,.11,.18])
    if(side>0&&!airport){
     tag28(c.g,'प्लेटफर्म  0'+(j+3),3.9,.88,x+j*6,y+4.91,z+side*9.12,'#254679')
     for(let k=0;k<3;k++)B(0xf4d678,j*6+2.86,.055,11.3+k*3,.11,.05,2)
    }
   }
   if(airport){
    B(0xcac7bb,0,4.17,side*9.75,32,.39,4.8)
    for(let j=-4;j<=4;j++)B(j%2?0xcc3535:0xf5ecde,-11+j*.97,25.63,side*2.45,.97,1.15,.28)
    tag28(c.g,'आगमन   •   ARRIVALS',9,1.3,x,y+4.81,z+side*9.74,'#143f63',side<0?pi:0)
   }
  }else if(i===120||i===155){
   const wood=i===120?0x45291e:0x5b3326
   for(let k=0;k<(i===155?5:3);k++){
    const h=3.6+4.42*k,w=13.6-k*2.15
    B(0xd49f43,0,h+3.29,side*(w/2+2.51),w+5,.105,.155)
    for(let j=-3;j<=3;j++){
     const U=x+w*j*.146
     line16(wood,[U,y+h+1.4,z+side*w*.51],[U,y+h+3,z+side*(w*.5+1.94)],.165,.185)
     line16(wood,[x+side*w*.51,y+h+1.4,z+w*j*.146],[x+side*(w*.5+1.94),y+h+3,z+w*j*.146],.165,.185)
    }
    for(let j=-1;j<=1;j++)for(let a=-2;a<=2;a++)B(0xaa7350,w*(j/3+a*.04),h+1.26,side*(w*.51+.131),.053,2.31,.06)
   }
  }
 }
}
function facade31(c,frontPart,x,z,ex,ez,angle,length,y,step,storefront,heritage,seed,H){
 const shop=lots[first27+38],thamel=dist8(x,z,shop.x,shop.z)<(short30?135:348)
 households33(c,frontPart,x,z,ex,ez,angle,length,y,step,storefront,heritage,seed,H)
 const localSigns=frontage32(c,frontPart,x,z,ex,ez,angle,length,y,step,storefront,seed,H)
 const poster=localSigns|| (thamel?['TREK  •  GEAR','PASHMINA','ठमेल खाजा घर','MOUNTAIN BOOKS','COFFEE  •  चिया','मुद्रा सटही']:heritage?['हस्तकला','जुजु धौ','नेवारी खाजा','धातुकला']:['मिठाई पसल','ढुवानी सेवा','न्यू फार्मेसी','दूध डेरी','ताजा फलफूल','सेवा केन्द्र','मोटर पार्ट्स','चिया चौतारी','दर्जी पसल','फेन्सी स्टोर'])
 if((storefront||thamel)&&step>2.4){
  if((c.sign31||0)<(thamel||localSigns?6:2)){
   tag28(c.g,poster[seed%poster.length],min(5.18,length*.89),.81,x+.23*ex,y+step-.32,z+.23*ez,shopColors28[(seed>>3)%4],angle+pi)
   c.sign31=(c.sign31||0)+1
  }
  if(seed%2)for(let j=0;j<6;j++)frontPart(0xeee1bf,length*(j-2.5)/6,y+step-.883,.59,length*.062,.087,1.231,.14)
  c.glow.push([0xffda8b,x+.37*ex,y+step-1.02,z+.37*ez,length*.67,.111,.17,0,angle])
  if(thamel)for(let j=0;j<10;j++)frontPart([0x206594,0xeee0cb,0xb94028,0x268053,0xdca43a][j%5],length*(j-4.5)/10,y+step-.2+.017*(j-5)**2,1.3,.4,.61,.023)
  if(seed%3===0){
   for(let j=0;j<3;j++){
    frontPart(0x9c6837,(j-1)*.83,y+.29,.9,.76,.37,.63)
    for(let q=-1;q<=1;q++)frontPart([0xaa4029,0xe9ba49,0x6e863d][j],(j-1)*.83+.187*q,y+.57,.88,.16,.19,.43)
   }
  }
 }else if(H>7&&length>4){
  if(heritage){
   for(let j=-4;j<=4;j++)frontPart(0x583629,j*length*.11,y+step*.54,.12,.14,step,.21)
   frontPart(0x77412e,0,y+step,.45,length,.15,1.01,.26)
  }else if(seed%3===0){
   frontPart(0x384e57,0,y+H*.5,.11,length*.41,H-.53,.174)
   for(let j=-2;j<=2;j++)frontPart(0xafb2a8,j*length*.102,y+H*.5,.22,.092,H-.51,.104)
   for(let h=step;h<H-.1;h+=step)frontPart(0x928c7d,0,y+h,.235,length*.41,.16,.155)
  }else if(seed%4===1){
   frontPart(0xa98162,0,y+.88,.37,length*.95,1.85,.21)
   frontPart(0xdcc6a3,0,y+1.89,.37,length*.98,.16,.28)
  }
 }
}
// Reuse the near facade vertex buffer with a much smaller, independent index buffer at distance.
function far31(c,mesh,far){
 const g=new T.BufferGeometry()
 for(const k of ['position','uv','normal','color'])g.setAttribute(k,mesh.geometry.attributes[k])
 g.setIndex(far);g.boundingSphere=mesh.geometry.boundingSphere
 const o=new T.Mesh(g,mesh.material)
 o.visible=false;c.g.add(o);c.far31=o
}
function gardens31(c,e){
 const l=lots[first27+27],near=dist8(e.x+e.l*.5*e.dx,e.z+e.l*.5*e.dz,l.x,l.z)<(short30?99:244)
 if(!near||e.l<39||e.bridge||e.deck29||e.w<5)return
 for(const side of [-1,1]){
  const p=(t,k,h)=>lineSide28(e,t,side*(e.w+k),h)
  for(let s=12;s<e.l-19;s+=8.6){
   const points=[p(s,3,0),p(s+4,3,0),p(s+8.5,3,0),p(s+4,7,0)]
   if(!points.every(q=>open31(c,q,2.05)))continue
   for(let j=0;j<2;j++){
    const a=s+j*4.28,b=a+4.27
    quad28(0x657734,p(a,2,-.19),p(a,7.96,-.19),p(b,2,-.19),p(b,7.96,-.19))
    line16(0x9a5c40,p(a,2.48,.134),p(b,2.48,.134),.51,.568)
    line16(0xc4b39b,p(a,2.48,.47),p(b,2.48,.47),.6,.12)
    for(let k=0;k<9;k++)box(0x304842,...p(a+.47*k,2.48,1.06),.047,1.14,.054,0,e.angle)
    line16(0x273d37,p(a,2.48,1.57),p(b,2.48,1.57),.08)
    box(0xa66047,...p(a,2.48,.77),.58,1.97,.58,0,e.angle)
    box(0xd7c597,...p(a,2.48,1.787),.67,.111,.67,0,e.angle)
    for(let k=0;k<4;k++)part(rock,k%2?0x647e39:0x4c632b,...p(a+k*1.1,3.71,.424),1.49,1.48,1.42)
    const [X,,Z]=p(a+1,5.78,0)
    tree28(c,X,Z,(e.i+~~s+j*2)%26*2)
   }
   c.garden31=(c.garden31||0)+1
  }
 }
}
function portals31(c,e){
 const q=section29.get(e),d=q.road
 if(q.walls)return
 const f=q.s<0?1:-1,k=f===1?.42:.58,s=e.l*k
 const P=(u,h)=>lineSide28(e,s,u,h)
 const angle=e.angle+(f===1?pi:0)
 let support=9.53*f
 if(!open31(c,P(support,0),.44))support=-support
 if(!open31(c,P(support,0),.44))return
 if(d.n===2&&f===1)tag28(c.g,'ग्वार्को  •  GWARKO',9.1,1.36,...P(f*4,6.91),'#195977',angle)
 else tag28(c.g,d.n===1?'कलंकी   ↓   UNDERPASS':'ग्वार्को   ↑   FLYOVER',9.1,1.36,...P(f*4,6.91),'#165447',angle)
 line16(0x424e50,P(support*f<0?8.84*f:-.91*f,7.65),P(support,7.65),.19)
 line16(0x424e50,P(support,0),P(support,7.65),.29)
 for(let j=-3;j<=3;j++)c.glow.push([0xffedbe,...P(f*4+j,7.73),.31,.12,.13,0,angle])
}

;
// driving31.js
// Four contact patches. Transfer the axle load gradually over crests and potholes.
function suspension31(r,q,v,dt){
 const cargo=load26(r),t=r.wheelDist,rough=r.loose11||!isWorld()&&dirt(r.s)
 const h=(s,z)=>{
  const p=t+z
  let a=(rough?.041:.0061)*(sin(p*1.43+s*.41)+.66*sin(p*3.32+s))
  if(isWorld()&&r.x>1160){
   const x=r.x+s*q.w*.39*cos(r.yaw)-z*sin(r.yaw),Z=-r.s-s*q.w*.39*sin(r.yaw)-z*cos(r.yaw)
   return a*min(1,v*.23)+rideY28(x,Z,r.yaw)-rideY28(r.x,-r.s,r.yaw)
  }
  return a*min(1,v*.23)
 }
 const l=q.l*.3,A=h(-1,l),B=h(1,l),C=h(-1,-l),D=h(1,-l)
 const k=1-Math.exp(-dt*(heavy17()?6.3:9.5)/(1+cargo))
 const lean=clamp((A+C-B-D)*.174+r.steer*v*v*(cargo+.12)*.00032,-.058,.058)
 r.lean31=(r.lean31||0)*(1-k)+lean*k
 const delta=clamp(.25*(A+B+C+D),-.088,.078)
 r.spring31=(r.spring31||0)*(1-k)+delta*k
 r.sag31=clamp((r.sag31||0)*(1-k)+cargo*k*(heavy17()?.114:.069),0,.085)
 if(r.loaded&&!lesson)comfort31(r,dt,v)
 return r.spring31-r.sag31
}
function brakeLoad31(r){return clamp((1-.32*load26(r))*(1-.28*(r.aqua13||0)),.59,1)}
function pressure31(r){
 if(!r||!(typeof modeDensity52==="function"?modeDensity52(state,r,typeof lesson!=="undefined"&&lesson):state.density))return 0
 const phase=phaseSchedule39(scheduleHour39(r))
 let demand=phase.name==='Peak'?1:phase.name==='Night'?.12:phase.name==='Quiet'?.24:.34
 if(r.x>1160&&[7,15,17,18,20,27].some(i=>{let l=lots[first27+i];return (l.x-r.x)**2+(l.z+r.s)**2<180**2}))demand+=.21
 return min(1.17,demand)
}
function pass31(a,front,dist){
 if(!front||a.yield11||a.wait>0||a.path||a.pass||a.park10||a.fuel15||a.block11)return false
 const e=a.e,b=front.b,dv=a.v*1.15-b.speed
 if(e.w<7.5||e.deck29||e.bridge||e.ridge||dv<2.6||front.delta<11||b.pass||b.blink||b.wait>0||wet()>.45||state.weather===2)return false
 const need=a.v*(1.65+(front.delta+(a.spec24.l+b.spec24.l)*.5+3)/dv)+20
 if(dist<need||dist<64||signalHas57(a.sign===1?e.b:e.a)&&dist<90)return false
 const safe=(x,z,speed)=>{
  const d=((x-a.x)*e.dx+(z-a.z)*e.dz)*a.sign,lat=((x-a.x)*e.dz-(z-a.z)*e.dx)*a.sign
  return d< -max(14,speed*2)||d>need||lat> -1.25||lat< -6.08
 }
 if(!safe(tr.x,-tr.s,abs(tr.v)))return false
 return !shuttles.some(v=>v!==a&&v!==b&&v.active&&v.e===e&&v.sign===a.sign&&!safe(v.x,v.z,v.speed))
}
function returnClear31(a){
 const e=a.e
 const clear=(x,z,l,speed)=>{
  const d=((x-a.x)*e.dx+(z-a.z)*e.dz)*a.sign,lat=((x-a.x)*e.dz-(z-a.z)*e.dx)*a.sign
  return lat<1.41||lat>6.65||abs(d)>(l+a.spec24.l)*.5+3+max(0,speed-a.speed)
 }
 return clear(tr.x,-tr.s,car().l,abs(tr.v))&&!shuttles.some(b=>a!==b&&b.active&&b.e===e&&b.sign===a.sign&&!clear(b.x,b.z,b.spec24.l,b.speed))
}
// A lower, broader pool of light fills the shoulder below the main headlight cone.
let fill31=null
function sky31(t,m){
 const home=mode==='menu'
 if(home){if(fill31)fill31.intensity=0;return}
 if(!saver31&&!state.eco&&state.quality>=2){
  if(!fill31){fill31=new T.SpotLight(0xffdda7,0,31,.67,.86,1.5);scene.add(fill31,fill31.target)}
  fill31.angle=.67;fill31.penumbra=.86;fill31.distance=31;
  fill31.intensity=head.intensity>0?(wet()>.6?95:136):0
  if(typeof nightOptics53==="function"&&nightOptics53(m,tr)){}
  else if(fill31.intensity){
   fill31.position.copy(head.position)
   const angle=tr.yaw+tr.steer*.24+.075
   fill31.target.position.copy(fill31.position).add(new V(-sin(angle)*9,-1.72+9*(isWorld()?grade8():roadGrade(tr.s)),-cos(angle)*9))
  }
 }else if(fill31)fill31.intensity=0
 if(wet()>.3||state.weather===2){
  const gust=.5+.5*sin(tr.clock*.108+tr.x*.003+tr.s*.004)
  scene.fog.density*=1+gust*(state.weather===4?.47:.24)
 }
 if(autoSchedule39(tr)){
  const a=(scheduleHour39(tr)-12)*pi/12
  sun.position.copy(m.position).add(new V(sin(a)*77,max(9,cos(a)*79),-41))
  sun.target.position.copy(m.position);sun.target.updateMatrixWorld()
 }
}
function glass31(c,t,a){
 const storm=state.weather===4
 if(state.eco||!a)return
 c.save()
 const edge=c.createLinearGradient(0,0,0,387)
 edge.addColorStop(0,'rgba(197,213,223,.19)');edge.addColorStop(.32,'rgba(198,210,223,0)');edge.addColorStop(1,'rgba(188,211,216,.09)')
 c.fillStyle=edge;c.fillRect(0,0,995,387)
 const run=storm?41:15
 for(let j=0;j<run;j++){
  const z=(j*37.93+t*(.037+.0017*j))%473,x=j%2?12+(j*77)%143:866+(j*57)%125
  const d=3+j%4
  c.strokeStyle='rgba(94,123,143,.29)';c.lineWidth=d*.86;c.beginPath();c.moveTo(x,z)
  c.bezierCurveTo(x+7,z-19,x-4,z-38,x+8,z-53);c.stroke()
  c.strokeStyle='rgba(246,253,255,.48)';c.lineWidth=.97;c.stroke()
  c.fillStyle='rgba(30,57,69,.25)';c.beginPath();c.ellipse(x,z,d*.66,d,.18,0,2*pi);c.fill()
  c.fillStyle='rgba(249,251,246,.81)';c.fillRect(x-1,z-2,1.83,1.44)
 }
 c.restore()
}

;
// fleet31.js
// Body-level details follow each wheel set, wheelbase and body style.
const palettes31=[['Factory'],['Sajha green',0x207158,0xf5cf57],['Himal blue',0x1b447d,0xa9e1dd],['Sindoor',0x9f3228,0xffbf38],['Quarry white',0xe2e4e1,0xf09b29]]
const tunes31=['Model tune','Hill call','Mela','Night road','Twin air']
function livery31(){
 const id=modelID(),w=state.wraps[id]
 grid(L('Paint & trim','रङ र सजावट'),modelName(id)+' · '+role24[id]+'<br>'+L('Colours are saved for this vehicle.','यो रङ यही सवारीमा रहन्छ।'),[
 ['Body · '+palettes31[w.scheme31||0][0],'kit31(0)'],['Trim · '+['Standard','Pinstripe','Diamonds','Roof markers'][w.trim31||0],'kit31(1)'],
 ['Truck horn · '+tunes31[state.music31||0],"setting31('music31',5,livery31)"],
 ['Preview horn','preview31()'],['Custom colour','paint17()'],['Vehicle studio','studio11()'],['View in garage','closePanel()'],['Back','centre31()']])
}
function kit31(kind){
 const a=state.wraps[modelID()]
 if(kind)a.trim31=((a.trim31||0)+1)%4
 else{
  a.scheme31=((a.scheme31||0)+1)%palettes31.length
  const [,body,stripe]=palettes31[a.scheme31]
  if(body!=null){a.rgb17=body;a.stripe17=stripe}else{delete a.rgb17;delete a.stripe17;delete a.color}
 }
 refresh();save();livery31()
}
function preview31(){
 if(!state.audio)return notice(L('Enable sound in the garage','ग्यारेजमा ध्वनि खोल्नुहोस्'))
 initSound()
 if(state.music31===4)airHorn19();else music23()
}
const horns31=[null,[0,3,5,7,5,8,7,3,0],[7,7,9,12,9,7,5,4,7],[12,9,7,5,7,8,7,3,5]]
function frameKit31(r,s,axles){
 const {truck,bus,van,w,h,d,f,belt,top,custom,accent}=s,id=modelID(),metal=0x8c9594,ink=0x242726,trim=custom.trim31||0
 const zone=id===3?1.55:truck?min(2.19,d*1.2):bus?2*d-.69:d*1.04,edge=id===3?f+2.21:truck?f+.31+zone*.5:0
 for(const b of [-1,1]){
  const side=(col,y,z,W,H,D,p=0,a=0)=>box(col,b*(w+p),y,z,W,H,D,0,0,a)
  const seam=bus?.93:truck?1.24:van?.76:.49
  side(ink,seam,edge,.026,.038,zone,.026)
  for(let j=0;j<(bus?5:truck?1:2);j++){
   const p=edge+(j/(bus?5:truck?1:2)-.5)*zone
   side(ink,seam+.176,p,.024,.362,.019,.032)
   side(metal,seam+.27,p+.146,.041,.036,.139,.052)
  }
  if(trim===1||trim===2){
   for(let j=0;j<2;j++)side(j?0xffe8ae:accent,seam+.104+j*.065,edge,.028,j?.019:.09,zone,.052)
   if(trim===2)for(let p=edge-.43*zone;p<edge+.44*zone;p+=.36)side(0xf7be43,seam+.108,p,.026,.109,.109,.076,pi/4)
  }
  if(bus||truck){
   if(ref25(id))continue
   const p=f+.61,Y=top-.81
   line16(ink,[b*(w-.13),Y+.37,p+.26],[b*(w+.235),Y+.31,p-.14],.052)
   side(ink,Y-.133,p-.136,.236,.359,.097,.233)
   side(0x94a4ac,Y-.134,p-.075,.208,.322,.04,.233)
   side(ink,Y-.434,p-.135,.227,.172,.11,.233)
   side(0x708691,Y-.43,p-.077,.203,.146,.038,.233)
   for(let [Z,R] of axles){
    for(let j of [-1,1])side(0x373932,R+.042,Z+j*R*.69,.132,.13,R*.73,-.283)
    side(0x292b29,R*.87,Z+R*1.21,.37,R*1.17,.042,-.18)
    side(0xd0b583,R*.4,Z+R*1.22,.366,.039,.047,-.18)
   }
  }else{
   side(0x303235,belt-.023,f+1.21,.213,.121,.213,.116)
   side(0x81939a,belt-.018,f+1.322,.169,.094,.024,.117)
  }
 }
 if(truck){
  for(let j of [-1,1]){
   part(cyl,metal,j*(w-.324),.75,.21,.412,1.19,.412,0,0,pi/2)
   for(let k of [-1,1])part(cyl,ink,j*(w-.324),.75,.21+k*.4,.442,.062,.442,0,0,pi/2)
  }
 }
 if(![8,13,23].includes(id)){
  const r0=truck?.119:bus?.105:.071
  part(cyl,metal,w*.68,.328,d-.068,r0,.536,r0,0,0,pi/2)
  part(cyl,0x161617,w*.68,.328,d+.211,r0*.81,.02,r0*.81,0,0,pi/2)
 }
 if(trim===3){
  const z=f+(id===3?2.37:truck||bus?.63:1.32)
  box(ink,0,top+.058,z,w*1.63,.071,.11)
  for(let j=-3;j<=3;j++)box(j%2?0xffb32b:0xffefb1,j*w*.24,top+.149,z,.165,.115,.147)
 }
 mesh16(r.parts,'chrome12')
 if(generating24)return
 for(const {wheel,a,R} of r.rollers){
  for(let j=0;j<12;j++){
   const p=j*pi/6
   box(0x131719,a*.108,R*.88*cos(p),R*.88*sin(p),.028,R*.077,R*.131,0,0,p+.14)
  }
  mesh16(wheel)
 }
 for(const side of [-1,1])for(let j=0;j<35;j++){
  const v=(j*73%101)*.01,z=f+.21+v*(d*2-.42)
  const lift=truck?.63:bus?.39:.31
  box(0x715036,side*(w+.061),lift+.14+sin(j*7.9)*.073,z,.014,.096+.22*((j*11)%7)/7,d*.104,0,0,.13*sin(j))
 }
 r.soil31=mesh16(r.parts)
 r.soil31.material=new T.MeshLambertMaterial({color:0x916d4d,transparent:true,opacity:0,depthWrite:false})
 r.soil31.visible=r.soil31.castShadow=false
}
function dust31(r,active){
 if(!r.soil31)return
 const dirt=active?.mud13||0
 r.soil31.visible=dirt>.07
 r.soil31.material.opacity=min(.83,dirt*.94)
}
const instruments31=['LOCAL 12','TOUR 34','CARRIER','SK TIPPER','TANKER','TRACTOR','PICKUP','SLEEPER','CITY EV','SCHOOL','PARCEL','METER','CITY MINI','CAB EV','SHUTTLE','MINI BUS','4WD','FARM','NIGHT','SITE','MEDIC','SCHOOL VAN','HAULER','E-MICRO']
function dial31(c,accent){
 const id=modelID(),electric=[8,13,23].includes(id),truck=freight9(),taxi=taxi22(id)
 const style=truck?'#f2bd74':electric?'#78ecd8':taxi?'#ffe28a':accent
 c.save()
 c.textAlign='center';c.textBaseline='middle';c.fillStyle='#121b21';c.fillRect(267,2,266,23)
 c.fillStyle=style;c.font='bold 19px sans-serif';c.fillText(instruments31[id],400,14)
 c.fillStyle='#111b21';c.fillRect(264,192,272,43);c.fillStyle=style;c.font='bold 21px monospace'
 const kg=Math.round((tr.mass13||mass13[id][0])/10)/100
 let msg=truck?kg.toFixed(2)+'t   '+Math.round(tr.air)+'% AIR':taxi?tr.contract?.taxi21?'NPR '+tr.contract.gross:'FOR HIRE':electric?Math.round(tr.fuel)+'%   '+(tr.acc13<-.2?'REGEN':'DRIVE'):passengers24(tr)+' / '+car().load+'  SEATS'
 if(tr.temp>103||tr.failed)msg=tr.failed?'SERVICE':Math.round(tr.temp)+'°C  HOT'
 c.fillText(msg,400,211,251)
 if(truck){
  c.strokeStyle='#302f29';c.lineWidth=4;c.strokeRect(270,1,260,269)
  for(const b of [-1,1])for(let j=0;j<13;j++){
   c.fillStyle=j<tr.air*.13?(j<4?'#fa734d':style):'#2d3739'
   c.fillRect(b<0?253:538,204-j*12,9,9)
  }
 }
 if(taxi){
  c.fillStyle='#151b19';c.fillRect(560,110,202,58)
  c.fillStyle=style;c.font='bold 29px monospace';c.fillText(tr.loaded?'HIRED':'TAXI',661,137)
 }
 c.restore()
}
// The compressor or inverter is mixed through the same master gain as the engine.
const voices31=[.93,1.04,.81,.96,.76,.72,1.31,.97,1.25,1.16,1.21,1.39,1.46,1.52,.99,1.11,1.24,.87,.84,.73,1.28,1.34,.69,1.42]
function motor31(p,t,rate,work){
 if(!p.o31){
  p.o31=ctx.createOscillator();p.vol31=ctx.createGain();p.vol31.gain.value=0
  p.o31.connect(p.vol31);p.vol31.connect(gain);p.o31.start()
 }
 const id=modelID(),ev=[8,13,23].includes(id),f=voices31[id]??[1.48,1.60,1.72][id-24]??1
 if(p.id31!==id){p.o31.type=ev?'sine':freight9()?'triangle':'sine';p.id31=id}
 const hz=ev?(143+abs(tr.v)*22)*f:max(23,rate*(freight9()?.5:1.5)*f)*(1+.005*sin(t*19))
 p.o31.frequency.setTargetAtTime(hz,t,.061)
 p.vol31.gain.setTargetAtTime((cam===1&&!windowDown?.46:.84)*(ev?.078:.126)*(.28+work+load26(tr)*.54),t,.054)
}

;
// simulation31.js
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

;
// menu32.js
// Back stores only navigation to a read-only screen. Never re-run a purchase, job or bid.
const nav32=[]
const attr32=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
function routeButton32(){
 const i=modelID(),special=!state.trip&&!state.free&&!routeOK24(i,state.region||0)
 const btn=$('go')
 btn.onclick=special?(reserved24(i)?work24:dispatch24):preflight
 if(!state.trip&&reserved24(i))show('contracts9',false)
 if(!state.trip&&taxi22(i)&&!state.free)show('rides21',false)
 if(!state.trip&&state.free){btn.textContent=L('Free drive →','स्वतन्त्र यात्रा →');$('job').querySelector('p').textContent=L('Free drive · No contract','स्वतन्त्र यात्रा')}
 if(special){
  btn.textContent=taxi22(i)?L('Ride requests','ट्याक्सी अनुरोध'):reserved24(i)?L('Special work','विशेष काम'):L('Choose service','सेवा छान्नुहोस्')
  $('job').querySelector('p').textContent=role24[i]+' · '+payload9()
 }
}
function busy32(){
 grid(L('Active shift','यात्रा जारी छ'),modelName(modelID())+' · '+L('Finish the shift before starting another job or changing maps.','नयाँ यात्रा सुरु गर्न हालको यात्रा सक्नुहोस्।'),[[L('Continue shift','जारी राख्नुहोस्'),'start()'],[L('Back','फर्कनुहोस्'),'return32()'],[L('Leave job…','काम छोड्नुहोस्…'),'endShiftPrompt45()']])
}
function careerRoute32(){
 if(state.region||!routeOK24(modelID(),0))return dispatch()
 toggleRoute();career(1)
}
function remember32(fn,args=[]){
 let a=nav32.at(-1)
 const same=q=>q.fn===fn&&(!['pick27','regionalPick61'].includes(fn.name)||(q.args[0]??-1)===(args[0]??-1))
 if(a&&same(a)){a.args=args;return}
 if(a)a.scroll=$('panel').scrollTop
 let i=nav32.findIndex(same)
 if(i>=0)nav32.length=i
 nav32.push({fn,args,scroll:0})
 if(nav32.length>16)nav32.shift()
}
function return32(){
 if(remote22&&nav32.length<2)return back22()
 nav32.pop()
 const prev=nav32.at(-1)
 if(prev){const y=prev.scroll;prev.fn(...prev.args);$('panel').scrollTop=y;return}
 if(mode==='pause'){main35();return;}else if(mode==='result')menu();else closePanel()
}
function reopenPause32(){
 if(mode==='pause'){mode='drive';pause()}
}
function androidBack32(){
 if(typeof mode==='undefined')return false
 if(mode==='trailer49'&&typeof exitTrailer49==='function'){exitTrailer49();return true}
 if(mode==='room52'&&typeof exitRoom52==='function'){exitRoom52();return true}
 if(mode==='forklift52'&&typeof exitForklift52==='function'){exitForklift52();return true}
 if(mode==='tow52'&&typeof exitTow52==='function'){exitTow52(false);return true}
 if(mode==='yard'){exitYard32();return true}
 if(!$('dialog').hidden){return32();return true}
 if(showroom){showroom9(false);return true}
 if(mode==='drive'&&!$('cabTools').hidden){show('cabTools',false);return true}
 return false
}
let activePanel32=null
function setupBack32(){
 for(const name of ('regionalMenu61 regionalPick61 regionalNavigator61 towMenu52 driveModes52 realismMenu51 expansionMenu48 businessMenu50 convoyMenu50 wheelMenu50 serviceHome50 parkingMenu48 businessMenu48 routeBuilder49 roadConditionMenu49 driveSetup48 cabinMenu48 convoyMenu48 controlSetup48 replayMenu48 modMenu48 sandboxMenu48 licenceMenu42 premiumBoard42 premiumOffer42 maintenance42 maintenanceConfirm42 planMenu41 rentalHistory41 chooseClock42 corridorMenu44 corridorGuide44 company38 companyVehicle38 companyBook38 incidentMenu38 history35 main35 work35 garage35 market35 vehicle35 rentalAsk41 driver35 settings35 job35 roadbook34 papers34 inspection34 report34 journeys34 parking34 conditions34 tiltMenu34 display33 handling33 map33 hub10 busMenu28 lineMenu28 crossings29 plan27 sights28 credits28 settings11 voiceMenu20 advanced9 brief10 base9 ledger22 centre31 renderMenu31 controlMenu31 transfer31 office31 livery31 company career fleetMenu22 workshop studio11 dispatch dispatch24 console22 scaleMenu30 valleyMenu27 list21 board9 duty22 emergency31 profiles history10 records10 fleet10 backups10 ledger26 toursMenu10 tours19 schoolMenu options guide pick27 preflight busy32 cabMenu32 depot32 used32 custom32 licences32 reports32 schedule32 yardInfo32').split(' ')){
  const f=window[name];if(typeof f!=='function')continue
  const enter=function(...args){
   const parent=activePanel32
   if(parent&&nav32.at(-1)?.fn===parent)nav32.pop() // A redirected screen never appeared.
   const keep=['regionalPick61','vehicle35','rentalAsk41','corridorGuide44','maintenance42','maintenanceConfirm42','premiumOffer42','planMenu41','job35','plan27','lineMenu28','brief10','pick27','voiceMenu20'].includes(name)
   const params=keep?args.filter(a=>['number','string','boolean'].includes(typeof a)):name==='career'?[args[0]||0]:[]
   remember32(enter,params);activePanel32=enter
   try{return f.apply(this,args)}finally{activePanel32=parent}
  }
  Object.defineProperty(enter,'name',{value:name});window[name]=enter
 }
 // Resolve inner Back buttons to the same caller as the Android navigation key.
 document.addEventListener('click',e=>{
  const b=e.target.closest('#panel button')
  if(b&&/^(Back|फर्कनुहोस्|फिर्ता)$/i.test(b.textContent.trim())&&nav32.length>1){
   const target=b.getAttribute('onclick')||''
   if(/^(hub10|back31|centre31|company|console22|return32|closePanel|dispatch|office31|options|resume|valleyMenu27)\(\)$/.test(target)){e.stopImmediatePropagation();e.preventDefault();return32()}
  }
 },true)
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!e.repeat&&androidBack32())e.preventDefault()})
}


;
// streets32.js
// Roadside detail lives and dies with its streamed cell. No new collision volumes across lanes.
const glints32=Array.from({length:5},()=>new T.Vector4(0,0,0,0))
let lastGlint32=-1000
function reflect32(t){
 if(t-lastGlint32<115)return
 lastGlint32=t
 for(const p of glints32)p.w=0
 if(state.eco||saver31||wet()<.05||state.quality<1)return
 const near=[],lamps=[]
 function add(list,item,limit){
  if(item[0]>78||list.length>=limit&&list.at(-1)[0]<=item[0])return
  list.push(item);list.sort((a,b)=>a[0]-b[0]);if(list.length>limit)list.pop()
 }
 for(const a of shuttles)if(a.active&&a.m.visible&&!crossLevel29(a,tr)){
  const x=a.x-tr.x,z=a.z+tr.s
  if(abs(x)>78||abs(z)>78)continue
  const dx=sin(a.m.rotation.y),dz=cos(a.m.rotation.y),red=x*dx+z*dz<0
  const l=a.spec24.l*(red?.5:-.5)
  add(near,[Math.hypot(x,z),a.x+l*dx,a.z+l*dz,red?1:0,red&&a.brake?1:.23+.56*dusk18.value],3)
 }
 if(dusk18.value>.28&&!tr.deck29)for(const c of active28.values())if(c.g.visible)for(const p of c.light)
  add(lamps,[dist8(p.x,p.z,tr.x,-tr.s),p.x,p.z,2,1.17*dusk18.value],2)
 let j=0;for(const [,x,z,a,b] of near.concat(lamps))glints32[j++].set(x,z,a,b)
}
function laneHint32(r,x,z,next,text){
 const e=nearest28(r.x,-r.s,r.deck29||0).e
 if(!e||e.w<7.5||dist8(x,z,r.x,-r.s)>93)return text
 const dx=next[0]-x,dz=next[1]-z,u=(dz*sin(r.yaw)-dx*cos(r.yaw))/max(1,Math.hypot(dx,dz))
 const label=u>.48?L('Left lane','बायाँ लेन'):u<-.48?L('Right lane','दायाँ लेन'):L('Keep lane','लेनमै')
 return text+' · '+label
}
function paving32(c,e){
 const {i,l,w}=e
 if(l<36||i%3===0&&i%23!==1)return
 const t=l*(.33+(i%7)*.047),s=i%2?1:-1,k=s*w*.49
 if(i%4===1){
  ribbon28(e,t-1.62,t+1.71,k-1.06,k+.99,0x363a3d,.069)
  ribbon28(e,t-1.53,t+1.64,k-.98,k+.89,0x414548,.074)
 }
 let p=lineSide28(e,t-1.2,k-.7,.085)
 for(let j=1;j<=6;j++){
  const q=lineSide28(e,t-1.2+j*.37,k-.7+.2*j+.13*sin(i+j*12.1),.084)
  line16(0x25282a,p,q,.024,.017)
  if(j===4)line16(0x343535,q,lineSide28(e,t+.74,k-.51,.08),.019)
  p=q
 }
 if(l>119&&i%23===1&&!e.narrow){
  for(let j=-4;j<=4;j++){
   const v=(j+4)*.125
   ribbon28(e,l*.5+j*3-1,l*.5+j*3+.82,s*(w-1.55-.45*sin(pi*v))-.065,s*(w-1.55-.45*sin(pi*v))+.065,0xf3b52d,.103,5)
  }
  const [X,Y,Z]=lineSide28(e,l*.5-18*s,s*(w+1.24),0)
  if(open31(c,[X,Y,Z],.75))tag28(c.g,'काम हुँदैछ  •  MERGE',3.32,.82,X,Y+1.38,Z,'#a1431d',e.angle+(s>0?pi:0))
 }
}
function deckDetail32(c,e,pos,low){
 // Fixtures follow the same interpolated normals and elevation as the playable surface.
 for(let j=0;j<e.l-1;j+=11)for(const sign of [-1,1]){
  const a=pos(j,sign*8.39,low?.37:.56),b=pos(min(e.l,j+7.3),sign*8.39,low?.37:.56)
  line16(low?0x36383b:0x777d80,a,b,.079,.085)
  if(low){
   const p=pos(j,sign*8.38,1.24)
   box(0xe7e0cf,...p,.11,.84,.47,0,e.angle)
   c.glow.push([0xffba42,...pos(j,sign*8.31,1.25),.082,.16,.36,0,e.angle])
  }else{
   line16(0x606669,pos(j,sign*8.5,.74),pos(j,sign*8.5,1.29),.077)
   line16(0x8a9497,pos(j,sign*8.51,1.06),pos(min(e.l,j+11),sign*8.51,1.06),.068)
  }
 }
}
function detailSite32(c,l,x,z){
 const y=ground8(x,z)
 if(l.num===3||l.num===85){
  const r=l.num===3?2.26:2.81
  for(let j=0;j<4;j++){
   const a=j*pi/2
   const pt=(u,v,h)=>[x+r*(u*cos(a)+v*sin(a)),y+r*h,z+r*(v*cos(a)-u*sin(a))]
   for(const side of [-1,1]){
    part(ball12,0xfaf5e4,...pt(.61*side,1.393,5.58),r*.91,r*.294,r*.125,0,a)
    part(ball12,0x16304f,...pt(.59*side,1.448,5.58),r*.246,r*.263,r*.089,0,a)
    line16(0x1c2735,pt(.18*side,1.417,5.75),pt(.71*side,1.417,5.87),.056*r)
    line16(0x1c2735,pt(.71*side,1.417,5.87),pt(1.15*side,1.417,5.75),.049*r)
   }
   part(ball12,0xb92c21,...pt(0,1.4,5.86),.3,.32,.24)
   for(let k=-3;k<=3;k++){
    const u=k*(l.num===85?1.04:.85)
    part(cyl,0xac7c37,...pt(u,4.69,1.02),.59,1.18,.56)
    part(cyl,0x693827,...pt(u,4.69,1.27),.66,.14,.66)
   }
  }
 }else if(l.num===15||l.num===7){
  const airport=l.num===15
  for(let j=-2;j<=2;j++){
   const X=x+j*5.8
   if(airport){
    for(const d of [-1,1])box(0x265567,X+2.2*d,y+2.2,z+8,.19,4.52,.2)
    box(0x223d4c,X,y+3.28,z+8.2,4.4,.76,.23)
    tag28(c.g,'GATE   0'+(j+3),3.51,.53,X,y+3.28,z+8.36,'#17384d')
    for(const d of [-1,1])flat28(X+d*1.56,z+14,.11,6.3,0,0xffeda8,.08)
    if(abs(j)===1&&vergeFree29(X,z+14,3.2))c.pending.push([j===1?23:21,X,ground8(X,z+14),z+14,pi])
   }else{
    box(0xf4e6c2,X,y+1.21,z+7.73,2.74,2.47,.77)
    box(0x2d4951,X,y+1.52,z+8.14,2.17,1.1,.1)
    tag28(c.g,['पोखरा','धरान','चितवन','बुटवल','नेपालगञ्ज'][j+2],2.54,.71,X,y+2.64,z+8.16,'#882f26')
   }
  }
 }
}
const locations32={0:['कलंकी','THANKOT   ↖    ↗   KIRTIPUR',0x326866],20:['ग्वार्को','SATDOBATO   •   KOTESHWOR',0x395378],18:['कोटेश्वर','BHAKTAPUR   ↗    ↖   TINKUNE',0x1c594c],17:['तीनकुने','AIRPORT   ↗    ↖   BANESHWOR',0x1d5366],57:['नयाँ बानेश्वर','NEW BANESHWOR',0x4e6170],29:['त्रिपुरेश्वर','TRIPURESHWOR',0x8c412b],60:['थापाथली','THAPATHALI',0x544333],59:['माइतीघर मण्डला','MAITIGHAR',0x883123]}
function locality32(c,l){
 const n=l.num,style=locations32[n]
 if(!style)return
 const radius=n===59?5.7:n===57||n===60||n===29?6.4:2.35
 // Avoid the through carriageway, mapped structures and passenger bays. Prefer the nearest free plot.
 let spot=null
 for(let d=10;!spot&&d<67;d+=4)for(let k=0;k<20;k++){
  const a=l.yaw27+k*pi/10,x=l.x+d*sin(a),z=l.z+d*cos(a),p=[x,ground8(x,z),z]
  if(Math.floor(x/200)!==c.i||Math.floor(z/200)!==c.j||!open31(c,p,radius)||c.rivers.some(r=>dist8(x,z,r[0],r[1])<r[4]+radius))continue
  spot=p;break
 }
 if(!spot) {
  const a=l.yaw27,[x,z]=junctions[l.id]
  tag28(c.g,style[0]+'   /   '+style[1].toUpperCase(),9.8,1.06,x,ground8(x,z)+6.92,z,'#1c4e55',a+pi)
  return
 }
 const [x,y,z]=spot,ang=Math.atan2(l.x-x,l.z-z)
 const P=(u,h,v)=>[x+u*cos(ang)+v*sin(ang),y+h,z-u*sin(ang)+v*cos(ang)]
 const B=(col,u,h,v,w,H,D)=>box(col,...P(u,h,v),w,H,D,0,ang)
 if(n===59){
  for(let j=0;j<6;j++)part(cyl,[0x978471,0x932f25,0xd4ad62,0x9d2921,0xf1ebd0,0x215263][j],x,y+.086+j*.091,z,10.57-j*1.5,.15,10.57-j*1.5)
  for(let j=0;j<24;j++){
   const a=j*pi/12
   part(rock,j%2?0xc1352a:0xe4af32,x+sin(a)*4.29,y+.32,z+cos(a)*4.29,.74,.47,.74)
   line16(0xf1d198,[x+sin(a)*2,y+.57,z+cos(a)*2],[x+sin(a)*3.54,y+.4,z+cos(a)*3.54],.072)
  }
  B(0xbcbabc,0,6,0,.145,12,.145)
  for(let j=0;j<2;j++){
   const A=P(0,12-1.43*j,0),D=P(0,10.31-1.43*j,0),E=P(2.17+j*.51,10.31-1.43*j,0)
   quad28(0xbf163f,A,D,E,E);line16(0x243865,A,E,.087);line16(0x253665,D,E,.084)
   part(rock,0xfdf3e8,...P(.59,10.78-1.43*j,.025),.44,.44,.078,0,ang)
  }
 }else if(radius>6){
  const shop=n===57,h=shop?16:10
  B(shop?0x74929a:0x964c39,0,h/2-.39,0,9,h+.95,6)
  for(let k=0;k<h/3-1;k++)for(let i=-2;i<=2;i++){
   B(shop?0x294954:0x3a2722,1.72*i,k*3+2,3.09,shop?1.62:1.21,2.1,.19)
   B(0xe2dbbf,1.72*i,k*3+3,3.24,1.76,.17,.59)
  }
  B(0x42474a,0,h+.18,0,9.51,.33,6.77)
  if(!shop)for(let j=0;j<4;j++)B(j%2?0x653325:0x89402a,0,h+.39+j*.3,0,10-j,.3,7.5-j)
  tag28(c.g,shop?'बानेश्वर  •  PLAZA':n===29?'खेलकुद  •  SPORTS':'थापाथली  •  AUTO',8.3,1.16,...P(0,3.85,3.42),'#814033',ang)
  const poly29=[[-4.5,-3],[4.5,-3],[4.5,3],[-4.5,3]].map(([u,v])=>{const [x,,z]=P(u,0,v);return [x,z]})
  c.blocks.push({x,z,w:5.5,d:5.5,poly29,special29:true})
 }else{
  for(let u of [-1.74,1.74])B(0x656968,u,2.24,0,.146,4.78,.148)
  B(style[2],0,3.89,0,4.4,1.73,.18)
  tag28(c.g,style[0],4.22,.87,...P(0,4.21,.11),'#155041',ang)
  tag28(c.g,style[1].toUpperCase(),4.22,.58,...P(0,3.53,.11),'#165142',ang)
  if(n===17)for(let j=0;j<5;j++)part(rock,0x557733,...P(j*.79-1.58,.43,.54),.82,.76,.84)
 }
}
function actor32(c,style,x,y,z,yaw,act){
 if(state.city28===false)return
 ;(c.cast32??=[]).push({style,x,y,z,yaw,...act})
}
function queue32(c,l,at,side,f){
 const n=([7,15,27,57,18,59].includes(l.num)||l.num%7===0)?4:2
 for(let j=0;j<n;j++){
  const [x,y,z]=at(1.48-j*.94,-.47*side,0)
  actor32(c,(l.num+j)%4,x,y,z,f-side*pi*.5,{type:1,j})
 }
}
function market32(c,x,y,z,t){
 actor32(c,2,x,y,z-1.27,0,{type:2,phase:t%11})
 actor32(c,1,x,y,z+1.37,pi,{type:3,phase:t%11})
 ;(c.shop32??=[]).push({x,y,z,open:6+t%4,close:18+t%5})
}
function localLife32(c){
 for(const l of c.data.st)locality32(c,l)
 if(state.city28===false)return
 for(const e of c.data.es){
  if(e.deck29||e.l<52||e.bridge||e.i%3!==2||c.cast32?.length>=9)continue
  let sign=e.i%2?1:-1,k=sign*(e.w+1.32),s=e.l*.4
  const [x,y,z]=lineSide28(e,s,k,.07)
  if(![-5,0,5].every(v=>open31(c,lineSide28(e,s+v,k),.49)))continue
  actor32(c,e.i%4,x,y,z,e.angle,{type:0,e,s,k})
 }
}
function hour32(){return scheduleHour39()}
function districtTick32(c,t,d){
 if(d>(saver31?202:271)||!c.cast32||state.city28===false){if(c.cast32&&c.was32){for(const a of c.cast32)if(a.o)a.o.visible=false;c.was32=false}return}
 c.was32=true
 let hour=hour32()
 for(const q of c.shop32||[]){
  // Open shops don't require a closed-shutter GPU object at all. A shutter
  // still appears immediately on the first frame after a shop closes.
  q.closed38=hour<q.open||hour>=q.close
  if(q.closed38&&!q.shutter){
   const o=new T.Mesh(new T.BoxGeometry(3.3,1.58,.11),new T.MeshStandardMaterial({color:0x5a717b,roughness:.86}))
   o.position.set(q.x,q.y+1.63,q.z+.78);o.userData.shutter32=true;c.g.add(o);q.shutter=o
  }
  if(q.shutter)q.shutter.visible=q.closed38
 }
 for(const a of c.cast32){
  const near=abs(a.x-tr.x)<88&&abs(a.z+tr.s)<88
  if(!near||state.eco||saver31&&a.type===0){if(a.o)a.o.visible=false;continue}
  if(!a.o)a.o=stock28(a.style,c.g,a.x,a.y,a.z,a.yaw)
  const o=a.o,r=tr.clock
  const shop=a.type>=2?c.shop32?.find(q=>q.x===a.x):null
  o.visible=!shop?.closed38
  if(!o.visible)continue
  // Lightweight cosmetic actor LOD only. Nearby people and the actual
  // road users/signals remain full-rate, independent of this cadence.
  const far=max(abs(a.x-tr.x),abs(a.z+tr.s))>51
  const pressure=state.adapt&&(scale19<.83||load13>26)
  if(far&&pressure&&Number.isFinite(a.lastPose38)&&t>=a.lastPose38&&t-a.lastPose38<90)continue
  a.lastPose38=t
  if(a.type===0){
   let p=(r*1.13+a.e.i)%20,forward=p<10
   o.position.set(...lineSide28(a.e,a.s+(forward?p:20-p)-5,a.k,.072));o.rotation.y=a.yaw+(forward?0:pi);stride10(o,r*7.35)
  }else if(a.type===1){
   const q=.24*sin(r*.49-a.j*.4)
   o.position.x=a.x+q*cos(a.yaw);o.position.z=a.z-q*sin(a.yaw);o.rotation.y=a.yaw+.23*sin(r+a.j)
  }else{
   let pass=(1+sin(r*1.8+a.phase+(a.type===2?0:.91)))*.5
   o.children[3].rotation.x=-.22-pass*1.07;o.children[4].rotation.x=-.45-pass*.62
   if(a.type===3){o.position.z=a.z+(r%10>6?min(r%10-6,10-r%10)*.62:0);if(r%10>6)stride10(o,r*6)}
  }
 }
}
function hold32(id){
 // A marshal can extend the protected pedestrian interval into the next phase.
 return state.city28!==false&&state.incidents&&officers28.has(id)&&id%2===0&&((tr.clock+id*3)%84)<2.2
}
function direct32(a,t){
 if(!hold32(a.id))return false
 a.o.children[4].rotation.z=1.62;a.o.children[3].rotation.x=-2.11+.28*sin(t*.008)
 a.o.rotation.y=.33*sin(t*.004);return true
}
function incident32(r,dt){
 const em=shuttles[0]
 if(!em||!em.active||!state.incidents||state.city28===false){
  for(const a of shuttles){a.clear32=false;a.scene32=false}
  return
 }
 const stage=(r.clock+8)%96,respond=stage<52
 for(const a of shuttles){
  a.clear32=a.scene32=false
  if(!a.active)continue
  if(a===em){
   if(stage>40&&stage<48&&a.e.l>80&&abs(a.u-.5)<.27&&!a.path&&!a.e.deck29){
    a.scene32=true;a.yield11=true;a.pass=0
   }
   continue
  }
  if(respond&&!a.path&&!em.path&&a.e===em.e&&a.sign===em.sign&&!a.e.narrow){
   const delta=(a.u-em.u)*a.e.l*a.sign
   if(delta>-7&&delta<87){a.clear32=a.yield11=true;a.pass=0}
  }
 }
 if(em.scene32&&dist8(em.x,em.z,r.x,-r.s)<65&&r.clock>(r.call32||0)){
  r.call32=r.clock+15;notice(L('Medical stop · Keep clear','एम्बुलेन्स · बाटो छोड्नुहोस्'))
 }
}
// Local 32 m bins replace a scan of every streamed outline per vehicle contact.
// Padding exceeds the largest vehicle radius. Visibility and exact polygon tests still run.
const bucketIndex32=new Map(),empty32=[]
function indexBlocks32(){
 bucketIndex32.clear()
 for(const b of cityBlocks28){
  if(!Number.isFinite(b.x+b.z+b.w+b.d)||b.w<0||b.d<0)continue
  const l=Math.floor((b.x-b.w-2)/32),r=Math.floor((b.x+b.w+2)/32)
  const t=Math.floor((b.z-b.d-2)/32),v=Math.floor((b.z+b.d+2)/32)
  for(let x=l;x<=r;x++)for(let z=t;z<=v;z++){
   const k=x*4096+z
   if(!bucketIndex32.has(k))bucketIndex32.set(k,[])
   bucketIndex32.get(k).push(b)
  }
 }
}
function blocks32(x,z,radius){
 if(radius>2||!bucketIndex32.size)return cityBlocks28
 return bucketIndex32.get(Math.floor(x/32)*4096+Math.floor(z/32))||empty32
}
function levelMove32(r){
 const previous=r.deck29||0
 select29(r)
 // A crossing deck can change only where both surfaces have merged.
 // Never lift or drop a vehicle to the intersecting carriageway mid-span.
 if(previous!==(r.deck29||0)){
  const d=decks29[previous||r.deck29]
  if(!d)return
  const p=project29(d,r.x,-r.s)
  if(p.d<17+Math.min(1.4,(typeof car==="function"?car().w:2)*.5)&&abs(offset29(d,p.s))>.14)r.deck29=previous
 }
}
const districtSigns32=[
 [57,['बानेश्वर प्लाजा','मोबाइल बजार','BANK  /  ATM','किताब पसल','रेस्टुरेन्ट']],
 [18,['कोटेश्वर  •  टायर','ढुवानी सेवा','जडीबुटी बस सेवा','पार्ट्स पसल']],
 [17,['तीनकुने मोटर्स','कलेज पुस्तकालय','कार्गो  •  AIR','चिया घर']],
 [29,['खेलकुद सामग्री','त्रिपुरेश्वर फार्मेसी','SPORTS WEAR','चस्मा घर']],
 [60,['थापाथली अटो','MOTOR WORKS','औजार पसल','इन्जिनियरिङ']],
 [7,['टिकट काउन्टर','यात्रु होटल','खाना घर','लगेज सेवा']],
 [15,['AIR CARGO','आगमन  •  TAXI','होटल  /  LODGE','यात्रा सेवा']]]
function frontage32(c,F,x,z,ex,ez,angle,len,y,step,shop,seed,H){
 const match=districtSigns32.find(([i])=>{const a=lots[first27+i];return (x-a.x)**2+(z-a.z)**2<(short30?131:311)**2})
 if(match&&len>4.9&&H>6.5){
  const business=match[0]===57||match[0]===17
  if(business){
   F(0x405963,0,y+(H+step)*.5,.08,len*.856,H-step,.079)
   for(let i=-3;i<=3;i++)F(0xc4c7bf,i*len*.142,y+(H+step)*.5,.15,.071,H-step,.121)
   for(let k=1;k*step<H-.1;k++)F(0x33464c,0,y+k*step,.16,len*.866,.19,.17)
  }else{
   for(let j=-2;j<=2;j++)F(0x813e31,j*len*.208,y+(H+step)*.5,.11,.21,H-step,.21)
   F(0xe8d5ba,0,y+H,.16,len,.188,.33)
  }
 }
 if(shop&&step>2.4&&len>4.1&&seed%3!==1&&(c.gates32?.length||0)<4)
  (c.gates32??=[]).push({x:x+ex*.288,z:z+ez*.288,y,angle,h:min(step-.82,2.42),width:min(len*.73,5.89),open:6+seed%4,close:18+seed%5})
 return match?.[1]
}
function openShops32(c,d){
 if(!c.gates32)return
 const hour=hour32()
 for(const b of c.gates32){
  const down=!saver31&&d<268&&(hour<b.open||hour>=b.close)&&abs(b.x-tr.x)<115&&abs(b.z+tr.s)<115
  if(!down){if(b.o)b.o.visible=false;continue}
  if(!b.o){
   const o=group16(c.g,b.x,b.y,b.z)
   o.rotation.y=b.angle
   box(0x626c71,0,b.h*.5,0,b.width,b.h,.042)
   for(let j=0;j<12;j++)box(0x4a5357,0,b.h*(j+.4)/12,0,b.width,.027,.064)
   box(0xb9bab0,0,.34,0,.271,.128,.103);batch(o);b.o=o
  }
  b.o.visible=true
 }
}

;
// cab32.js
// Recordings are engine families. EVs keep their motor and inverter layers.
const clips32=[],loops32=[],pitches32=[.98,.94,.89,1.05,.86,.81,1.15,.9,0,1.08,1.05,1.18,1.28,0,1.01,1.12,1.09,1.13,.84,.98,1.14,1.06,.8,0]
function silence32(){for(const a of loops32)if(a)a.gain.gain.value=0}
function sample32(throttle){
 const i=modelID(),p=pitches32[i],n=[6,17].includes(i)?0:state.k
 if(!p||!ctx||!state.audio||mode!=='drive'||!tr.engine||!gain){silence32();return}
 if(typeof samples32==='undefined'){graphics62.load('engine');return}
 if(!clips32[n]){
  clips32[n]=1
  const data=Uint8Array.from(atob(samples32[n]),x=>x.charCodeAt(0))
  ctx.decodeAudioData(data.buffer,b=>{clips32[n]=b},()=>{clips32[n]=-1});return
 }
 if(!clips32[n].duration)return
 if(!loops32[n]){
  const s=ctx.createBufferSource(),g=ctx.createGain(),f=ctx.createBiquadFilter()
  s.buffer=clips32[n];s.loop=true;g.gain.value=0;f.type='lowpass';s.connect(f);f.connect(g);g.connect(gain);s.start()
  loops32[n]={s,gain:g,f}
 }
 for(let k=0;k<loops32.length;k++)if(loops32[k]&&k!==n)loops32[k].gain.gain.value=0
 const a=loops32[n],t=ctx.currentTime
 a.gain.gain.setTargetAtTime(throttle?.68:1.1,t,.06)
 a.f.frequency.setTargetAtTime(cam===1&&!windowDown?1390:4500,t,.15)
 a.s.playbackRate.setTargetAtTime(p*clamp(.73+rpm10()/2760,.81,1.95),t,.086)
}
function cabSet32(k,n,initial){
 state[k]=((state[k]??initial)+1)%n;save();cabMenu32()
}
function cabMenu32(){
 const entry=(k,label,values,start=2)=>[label+' · '+values[state[k]??start],"cabSet32('"+k+"',"+values.length+","+start+")"]
 const mirror=['−6°','−3°','0°','+3°','+6°']
 grid(L('Driver position','चालकको सिट'),modelName(modelID())+' · '+L('Tap a setting to cycle it. Changes are saved with this driver.','सेटिङ बदल्न थिच्नुहोस्।'),[
 entry('left32','Left mirror',mirror),entry('right32','Right mirror',mirror),entry('pitch32','Mirror elevation',['Low','Down','Level','Up','High']),
 entry('slide32','Seat offset',['−8 cm','−4 cm','Centre','+4 cm','+8 cm']),entry('depth26','Seat depth',['Normal','Forward','Back'],0),
 entry('reflection32','Windscreen',['Clear','Light reflection','Deep reflection'],1),
 entry('switch32','Dashboard switches',['Hidden','Visible'],1),
 ['Reset position','resetCab32()'],[mode==='pause'?'Return to drive':'Back',mode==='pause'?'resume()':'return32()']])
}
function resetCab32(){
 for(const k of ['left32','right32','pitch32','slide32'])state[k]=2
 state.mirror=0;state.depth26=0;state.seats[state.k]=0;save();cabMenu32()
}
function luggage32(){
 if(abs(tr.v)>.18||tr.handling)return notice(L('Stop first','पहिले रोक्नुहोस्'))
 tr.baggage32=!tr.baggage32;cruise=false;tr.v=0;save()
 notice(tr.baggage32?'Luggage open · '+(tr.bags32||0)+' bags':'Luggage secured')
}
function coachwork32(r,s,traffic){
 const {w,bus,truck,f,d,top,belt,accent,c}=s,id=modelID()
 const chrome=0xb4b9b4,black=0x242629
 // Raised jambs, rub strips, drainage rails and reflectors.
 for(const sign of [-1,1]){
  if(ref25(id)||s.i===11)continue
  const len=truck?2.09:bus?d*2-.79:d*1.49
  const h=max(.46,belt-.16)
  const at=(col,y,z,width,H,L)=>box(col,sign*(w+.006),y,z+(truck||bus?0:d*.26),width,H,L)
  at(black,h,f+.26+len*.5,.029,.045,len)
  at(chrome,h+.037,f+.26+len*.5,.026,.016,len)
  const m=bus?5:truck?2:3
  for(let j=0;j<m;j++){
   const Z=f+.34+j*(len-.17)/(m-1)
   at(j===m-1?0xb63219:0xe79d38,.53,Z,.033,.083,.168)
   at(chrome,.59,Z,.042,.021,.176)
  }
  if(bus||truck){
   const y=top-.145
   at(black,y,f+.24+len*.5,.052,.061,len)
   for(let j=0;j<3;j++)at(chrome,y-.092-j*.064,f+len-.32,.047,.024,.49)
  }
 }
 if(bus){
  for(let z=f+2.1;z<d-1.3;z+=1.19){
   box(0x3e4344,0,top+.042,z,.76,.102,.43)
   box(0xb6bdbe,0,top+.093,z,.72,.077,.37)
  }
 }
 if(!truck&&id!==11&&id!==12&&id!==13)for(let j=-1;j<=1;j++){
  box(0x474c4c,j*.24,top+.057,f+.78,.176,.073,.267)
  box(0xdd9e32,j*.24,top+.073,f+.636,.148,.058,.026)
 }
 mesh16(r.parts)
 if(traffic||![1,7,15,18].includes(id))return
 const bay=r.bay32=group16(r.parts,-w-.037,1.072,.06)
 box(c,0,-.306,0,.046,.612,2.21)
 box(chrome,-.032,-.05,0,.019,.041,2.19);box(black,-.047,-.469,0,.027,.092,.24)
 mesh16(bay)
 box(0x1a2021,-w-.021,.76,.06,.03,.59,2.19);mesh16(r.parts)
 r.cases32=[]
 for(let k=0;k<4;k++){
  const o=group16(r.parts,-w-.067,.693,-.726+k*.51)
  box([0x654138,0x18626b,0x64435a,0x9d6c39][k],0,0,0,.178,.397,.444)
  box(chrome,0,.23,0,.088,.058,.144);box(black,-.089,0,.12,.023,.38,.052)
  mesh16(o);r.cases32.push(o)
 }
}
function poseCab32(r,a){
 if(!r.bay32)return
 const open=a&&(a.baggage32||a.handling)
 r.bay32.rotation.z+=((open?-1.72:0)-r.bay32.rotation.z)*.142
 for(const [i,o] of r.cases32.entries())o.visible=abs(r.bay32.rotation.z)>.17&&i<(a?.bags32||0)
}
function fare32(r,c,m,t,door,bus){
 if(!bus||!c.line28||r.handling||!r.loaded||!conductor28.visible)return
 const f=((r.clock-(r.fareTime32??0))%17+17)%17
 const k=min(.89,min(f,17-f)/7.5),u=f%2
 conductor28.position.copy(m.position).add(new V(.05,.91,door+1.07+k*max(.3,car().l-3.35)).applyAxisAngle(new V(0,1,0),r.yaw))
 conductor28.rotation.y=r.yaw+(f<8.5?0:pi)+(u>.92?.97:0)
 stride10(conductor28,f*6.4)
 conductor28.children[3].rotation.x=u>.92?-1.18-.43*sin(f*6):-.13
}
function fascia32(c,id,trim){
 const series=['H12','D34','ST4','1616','FL14','CT20','TR4','SL32','E36','SCH30','EX','TX4','MINI','EV4','V15','M23','4WD','AG1','N32','HD','EMS','S10','GT','EM15'][id]
 const x=550+(id%3)*42,n=[3,5,6][state.k]
 c.save();c.translate(x,424);c.fillStyle='rgba(13,20,23,.91)';c.fillRect(0,0,390,54)
 c.fillStyle=trim;c.font='bold 24px sans-serif';c.textAlign='left';c.fillText(series,12,35)
 for(let j=0;j<n;j++){
  const i=123+j*42
  c.fillStyle='#606362';c.fillRect(i,7,32,39);c.fillStyle='#21272a';c.fillRect(i,9,32,34)
  c.fillStyle=j===(id%n)?trim:'#96a4a6';c.fillRect(i+7,16,18,3)
  c.fillStyle='#a3a8a4';c.fillRect(i+10,28,12,4)
 }
 c.restore()
}
let glare32=null,oldDash32='',lastDash32=0
function windshield32(){
 const cv=document.createElement('canvas');cv.width=768;cv.height=256
 const c=cv.getContext('2d'),tex=new T.CanvasTexture(cv)
 const m=new T.Mesh(new T.PlaneGeometry(2,1),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,depthTest:false,opacity:.11,blending:T.AdditiveBlending,toneMapped:false}))
 m.userData.pen=c;m.renderOrder=7;camera.add(m);return m
}
function cabFrame32(t,m){
 if(typeof loaderFrame32==='function')loaderFrame32(t,m)
 const view=mode==='drive'&&cam===1&&!walking&&!photo&&cab.visible
 if(glare32)glare32.visible=false
 const visible=view&&state.switch32!==0&&$('cabTools').hidden&&$('tuner13').hidden
 if($('dash32').hidden===visible)show('dash32',visible)
 if(mode==='menu')return
 if(view){
  if(state.gears===2){
   const value=Math.round(10*clamp(1-(tr.coupling13??1),0,1))
   if($('clutch').dataset.stroke!==String(value)){
    $('clutch').dataset.stroke=String(value)
    $('clutch').style.setProperty('--throw32',value*10+'%')
   }
  }
  if(state.reflection32!==0&&!state.eco){
   const glass=glare32??=windshield32(),c=glass.userData.pen
   if(glass.userData.id32!==modelID()){
    glass.userData.id32=modelID();c.clearRect(0,0,768,256)
    c.save();c.globalAlpha=.49;c.translate(0,256);c.scale(1,-1);c.drawImage(fascia23.image,0,0,768,156);c.restore()
    c.globalCompositeOperation='destination-in'
    const grad=c.createLinearGradient(0,80,0,256);grad.addColorStop(0,'transparent');grad.addColorStop(1,'#fff')
    c.fillStyle=grad;c.fillRect(0,0,768,256);c.globalCompositeOperation='source-over';glass.material.map.needsUpdate=true
   }
   glass.visible=true
   const z=.61,b=Math.tan(camera.fov*pi/360)*z
   glass.position.set(sin(tr.yaw)*b*.09,-b*.1,-z);glass.scale.set(b*camera.aspect,b*.81,1)
   glass.material.opacity=(state.reflection32===2?.32:.144)*(1-dusk18.value*.79)
  }
  const clutch=keys.clutch||state.gears===2&&(tr.coupling13??1)<.4
  stick9.position.y+=((clutch?-.428:-.396)-stick9.position.y)*.29
  if(clutch)stick9.rotation.x*=.5
  if(stating||tr.stop32>0)camera.rotation.z+=sin(t*.061)*(stating?.005:.003)
  if(visible&&t-lastDash32>125){
   dock32()
   lastDash32=t
   const d=[stating?'START':tr.engine?'ON':'OFF','L·'+['AUTO','LOW','OFF','HIGH'][beams],'W·'+['OFF','AUTO','FAST'][wipe],windowDown?'OPEN':'VENT']
   let key=d.join('|')
   if(oldDash32!==key){oldDash32=key;['key32','light32','wipe32','vent32'].forEach((id,i)=>{
    const b=$(id);b.textContent=d[i];b.className=i===0&&tr.engine?'on32':(i===1?beams===1||beams===3:i===2?wipe===2:i===3&&windowDown)?'lit32':''
   })}
  }
 }
 if(mode==='drive'&&tr.baggage32)$('dest').textContent=L('Cab · Close luggage bay','क्याबिन · सामान बन्द गर्नुहोस्')
}
function shiftTick32(dt){
 const r=tr
 r.stop32=max(0,(r.stop32||0)-dt)
 if(heavy17()&&r.engine&&r.air<72&&r.air>=71.8&&!r.airOK32){r.airOK32=true;noise17(.16,.038,1150)}
 if(r.air<66)r.airOK32=false
 if(typeof scheduleTick32==='function')scheduleTick32(r,dt)
}
let lastDock32=''
function dock32(){
 const el=$('dash32'),list=['utility','action','service','shifts','rev','brake','gas','left','right','shifts','tools','tuner13','job22']
 const key=[innerWidth,innerHeight,state.gears,state.ne,...list.map(id=>$(id)?.hidden),$('action').textContent,$('utility').textContent].join(':')
 if(key===lastDock32)return
 lastDock32=key
 const zones=list.map(id=>$(id)).filter(b=>b&&!b.hidden&&b.offsetWidth).map(b=>b.getBoundingClientRect())
 const W=max(el.offsetWidth,208),H=max(35,el.offsetHeight)+18
 for(const dy of [12,55,98,141,185])for(const k of [.536,.5,.45,.60,.38,.67]){
  const x=innerWidth*k,y=innerHeight-dy-H
  if(y<innerHeight*.42||zones.some(p=>p.left<x+W/2+3&&p.right>x-W/2-3&&p.top<y+H+4&&p.bottom>y-4))continue
  el.style.left=(100*k)+'%';el.style.bottom=dy+'px';return
 }
 el.style.left='50%';el.style.bottom='19vh'
}

;
// jobs32.js
// Board, clock, claims and owner jobs. No clock or external service is required for ordinary runs.
function depot32(){
 const active=!!state.trip
 grid(L('Depot & jobs','डिपो र काम'),modelName(modelID())+'   ·   '+money(state.cash)+'<br>'+L('Kathmandu Valley • 620 stops','काठमाडौं उपत्यका • ६२० बिसौनी'),[
 ...(active?[[L('Resume shift','यात्रा जारी राख्नुहोस्'),'start()']]:[
 [L('Walk through dealership','शोरुम घुम्नुहोस्'),'startYard32(0)'],
 [L('Warehouse · reverse challenge','गोदाम · पार्किङ अभ्यास'),'startYard32(1)'],
 ['Used vehicles','used32()'],['Taxi · custom request','custom32()'],['Scheduled bus departures','schedule32()']]),
 [L('My garage & company','मेरो ग्यारेज र कम्पनी'),'yardInfo32()'],['Licence jobs','licences32()'],['Accident reports','reports32()'],['Back','return32()']])
}
function yardInfo32(){
 const cars=state.owned.map((a,i)=>a?i:-1).filter(i=>i>=0)
 const rows=[['Office · staff and plans','office31()'],[state.firm?'Manage selected vehicle':'Register company','company()']]
 if(!state.trip){
  if(cars.length)rows.push(['Walk around owned fleet','startYard32(2)'])
  for(const i of cars)rows.push([modelName(i)+' · '+amt(Math.round(state.owned[i].meters/1000))+' km · '+(state.owned[i].insured?'Insured':'Uninsured'),'choose9('+i+');company()'])
 }
 rows.push(['Back','return32()'])
 grid('My garage',line('Vehicles',cars.length)+line('Staff on duty',cars.filter(i=>state.owned[i].driver&&!state.owned[i].off10).length)+line('Parking best',state.parkBest32?(state.parkBest32/10).toFixed(1)+' s':'—')+line('Cash',money(state.cash)),rows)
}
function usedOffer32(i){
 const code=((i+11)*7537+state.done*2311+Math.floor((Date.now()+20700000)/86400000)*411)%135000
 const km=17000+code,condition=clamp(99-Math.round(km/3890),56,96)
 return {km,condition,price:Math.round(stickers[i]*(.43+(condition-55)*.0062))}
}
function used32(){
 if(state.trip)return busy32()
 const rows=[]
 for(let j=0;j<catalogue.length;j++){
  const i=(j+modelID())%catalogue.length
  if(state.owned[i])continue
  const a=usedOffer32(i)
  rows.push([modelName(i)+'   ·   '+money(a.price)+'<br><small>'+amt(a.km)+' km   /   '+a.condition+'% condition</small>','offerUsed32('+i+')'])
 }
 grid('Used vehicles','Prices and mileage refresh daily and after each completed shift. Register a company to buy.',rows.concat([['Company','company()'],['Back','return32()']]))
}
function offerUsed32(i){
 if(state.trip||state.owned[i])return
 const a=usedOffer32(i)
 grid(modelName(i),line('Odometer',amt(a.km)+' km')+line('Condition',a.condition+'%')+line('Price',money(a.price))+line('Cash',money(state.cash)),[
 [!state.firm?'Register company':state.cash<a.price?'Review finances':'Buy for '+money(a.price),!state.firm||state.cash<a.price?'choose9('+i+');company()':'confirmUsed32('+i+','+a.price+')'],['Listings','used32()']])
}
function confirmUsed32(i,price){
 if(state.trip||state.owned[i]||!state.firm||usedOffer32(i).price!==price||state.cash<price)return used32()
 browse39(i);invest(0)
}
const moods32=[['Budget conscious',0],['Flexible',20],['In a hurry',60],['Travelling with bags',40]]
function personality32(c){
 if(c.mood32==null)c.mood32=(c.guest+c.origin+2*c.goal)%4
 c.limit=c.gross+moods32[c.mood32][1]
}
function bidBack32(i){if(offers21[i])bid21(i);else list21()}
let request32=null
function custom32(){
 if(state.trip&&!remote22)return busy32()
 const home=remote22?lots.reduce((b,l,i)=>dist8(tr.x,-tr.s,l.x,l.z)<dist8(tr.x,-tr.s,lots[b].x,lots[b].z)?i:b,0):first27+27
 request32={home,origin:home,goal:home>=first27?first27+(home===first27+15?38:15):(home===2?4:2),count:1}
 picker32()
}
function picker32(){
 const p=request32,cap=seats24[taxi22(modelID())?modelID():11]
 const select=(key,label)=>'<label>'+label+'<br><select style="width:100%" id="'+key+'32" onchange="request32.'+key+'=Number(this.value)"></select></label>'
 grid('Taxi · custom request',select('origin','Pickup')+'<br>'+select('goal','Drop-off')+'<br><input id="find32" type="search" placeholder="Find a stop / ठाउँ खोज्नुहोस्" oninput="filterStops32(this.value)"><div id="match32"></div>',[
 [L('Passengers','यात्रु')+' · '+p.count+' / '+cap,'request32.count=1+request32.count%'+cap+';picker32()'],
 ['Get quote','requestFare32()'],...(!remote22?[[p.origin<first27?'Switch to Kathmandu':'Switch to regional stops','switchArea32()']]:[]),['Back','return32()']])
 filterStops32('')
}
function switchArea32(){
 const v=request32.origin<first27
 Object.assign(request32,{origin:v?first27+27:0,goal:v?first27+15:2});picker32()
}
function filterStops32(q){
 const p=request32
 const ids=lots.map((a,i)=>i).filter(i=>(i>=first27)===(p.origin>=first27)&&((lots[i].en||'')+' '+(lots[i].np||'')+' '+stopName(i)).toLowerCase().includes(q.toLowerCase().trim())).sort((a,b)=>stopName(a).localeCompare(stopName(b)))
 for(const k of ['origin','goal']){
  const el=$(k+'32');el.replaceChildren()
  for(const i of new Set([p[k],...ids]))el.add(new Option(stopName(i),i,false,i===p[k]))
 }
 $('match32').textContent=ids.length+' matches · select from either list'
}
function requestFare32(){
 const p=request32
 if(p.origin===p.goal){$('match32').textContent='Choose different stops.';return}
 const a=lots[p.origin],b=lots[p.goal],d=route8(...junctions[a.id],b.id).distance
 if(!Number.isFinite(d)){ $('match32').textContent='Choose a connected route.';return}
 const distance=Math.round(d+(a.reach30||53)+(b.reach30||53))
 const k=(p.origin+p.goal+state.done)%10,night=state.time===2||remote22&&hour32()>21
 const gross=Math.ceil((145+distance*.46+(p.count-1)*18)*(night?1.28:1)/10)*10
 const c=quote31({...p,home:remote22?p.home:p.origin,taxi21:true,guest:k,order:[p.origin,p.goal],index:0,distance,gross,limit:gross,period22:night?'Night':'Day',pay22:k%2?'Cash':'Wallet'},k)
 personality32(c);offers21=[c];bid21(0)
}
function stamp32(ms){return new Date(ms+20700000).toISOString().slice(11,19)}
function schedule32(){
 if(state.trip)return busy32()
 const ok=!reserved24(modelID())&&state.k!==2
 const lines=lines28.map(([name],i)=>[formatTime39(departureHour39(i))+'  ·  '+name,'timed32('+i+',false,true)'])
 grid(L('Scheduled departures','प्रस्थान समय'),scheduleLabel39()+'<br>'+
 L('Depart immediately at the listed game time. No real-time wait.','देखाइएको खेलको समयमा तुरुन्त प्रस्थान गर्नुहोस्। पर्खनुपर्दैन।')+
 '<br>'+(ok?modelName(modelID()):L('Select a passenger vehicle first.','पहिले यात्रुवाहक सवारी छान्नुहोस्।')),
 [...(ok?lines:[[L('Use city bus','सिटी बस प्रयोग गर्नुहोस्'),'canDrive41(8)?(choose9(8),schedule32()):vehicle35(8)']]),[L('Back','फर्कनुहोस्'),'return32()']])
}
function timed32(i,reverse,hails){
 if(state.trip||reserved24(modelID())||state.k===2||!lines28[i])return schedule32()
 const p=linePlan28(i,reverse,hails),plan={hour:departureHour39(i),offsets:serviceTimes39(p.legs)};
 const rows=p.order.map((id,j)=>line(stopName(id),departureStamp39(plan,j))).join('')
 grid('L'+(i+1)+' · '+departureStamp39(plan,0),L('Start now at the listed game time. Earn NPR 25 for reaching stops within 20 simulation seconds of schedule. Time pauses with the trip.','देखाइएको खेलको समयमा अहिले सुरु गर्नुहोस्। समयभन्दा २० सिमुलेसन सेकेन्डभित्र पुगेमा रु २५ पाउनुहोस्। यात्रा रोक्दा समय पनि रोकिन्छ।')+rows,[
 [L('Take this departure','यो प्रस्थान लिनुहोस्'),'startTimed32('+[i,reverse,hails,plan.hour].join(',')+')'],[L('Back','फर्कनुहोस्'),'schedule32()']])
}
function startTimed32(i,reverse,hails,start){
 if(state.trip||reserved24(modelID())||state.k===2||!lines28[i])return
 const p=linePlan28(i,reverse,hails),hour=validHour39(start)?start:departureHour39(i);
 p.depart39={hour,offsets:serviceTimes39(p.legs)};
 accept9(p.origin,p.goal,p)
}
function scheduleTick32(r,dt){
 if((r.contract?.due32||r.contract?.depart39)&&r.loaded)r.serviceMS32=(r.serviceMS32||0)+dt*1000
 if(r.handling&&(r.contract?.due32||r.contract?.depart39)&&!r.loaded)r.serviceMS32=0
}
function checkTime32(r,c){
 if(!c.due32&&!c.depart39)return
 if(c.index===0)r.serviceMS32=0;
 const due=c.depart39?c.depart39.offsets[c.index]:(c.due32[c.index]-c.due32[0])/1000;
 const diff=(r.serviceMS32||0)/1000-due;
 if(abs(diff)<=20)r.onTime32=(r.onTime32||0)+1
}
function timeHud32(r,c){
 const due=c.depart39?c.depart39.offsets[c.index]:(c.due32[c.index]-c.due32[0])/1000;
 const d=Math.ceil(due-(r.serviceMS32||0)/1000);
 $('condition').innerHTML+='<br>'+(c.depart39?departureStamp39(c.depart39,c.index):stamp32(c.due32[c.index]))+' · '+(d>=0?d+'s':-d+L('s late',' सेकेन्ड ढिलो'))
}
function settle32(r,d){
 let pay=0
 if(r.contract?.due32||r.contract?.depart39){d.timing32=(r.onTime32||0)+'/'+r.contract.order.length;pay=d.reward32=25*(r.onTime32||0);d.extra+=pay}
 d.claim32=!!(r.claim32&&r.cover)
 return pay
}
function licences32(){
 const rank=rank10(),rows=[]
 const jobs=[['Local · Gongabu → Ratna Park',7,27,0],['Commercial · Kalanki → Koteshwor',0,18,12],['Mountain · Thamel → Nagarkot',38,161,25]]
 if(!state.trip&&!reserved24(modelID()))jobs.forEach(([name,a,b,n],i)=>{
  if(rank>=i)rows.push([name+' · +'+n+'%','licenceJob32('+i+','+a+','+b+','+n+')'])
 })
 grid('Licence jobs',line('Driver',[ 'Local','Commercial','Mountain'][rank])+line('XP',state.xp)+line('Clean shifts',state.clean10)+'Commercial requires 60 XP and one clean shift. Mountain requires 250 XP and three clean shifts. '+(state.trip?'Finish the current shift.':reserved24(modelID())?'Choose a public passenger or freight vehicle.':''),rows.concat([['Back','return32()']]))
}
function licenceJob32(rank,a,b,n){
 if(rank>rank10()||state.trip||reserved24(modelID()))return
 const c=quote9(first27+a,first27+b);c.gross=Math.round(c.gross*(1+n*.01));c.licence32=rank;accept9(c.origin,c.goal,c)
}
function reportHit32(r){
 if(lesson||!r)return
 const nearest=r.network?nearestStop32(r):null
 const report={type:r.contact32||'Impact',i:modelID(),d:Math.round(r.damage),place:nearest,metre:Math.round(r.s),time:Math.floor(r.clock||0),level:r.deck29||0}
 const a=state.reports32??=[]
 a.unshift(report);a.length=min(12,a.length);r.report32=true
}
function nearestStop32(r){
 let best=Infinity,id=0
 for(const [i,a] of lots.entries()){let d=(r.x-a.x)**2+(r.s+a.z)**2;if(d<best){best=d;id=i}}
 return id
}
function reports32(){
 const live=mode==='pause'&&tr&&tr===state.trip,rows=[]
 if(live&&tr.owner&&owned()?.insured&&tr.report32&&!tr.claim32)rows.push(['File insurance claim','claim32()'])
 if(live&&isWorld()&&!tr.handling&&abs(tr.v)<.25&&!lesson)rows.push([tr.contract?'Tow · NPR 240':'Tow to station',typeof towMenu52==='function'?'towMenu52()':'tow9()'])
 const a=state.reports32||[]
 grid('Accident reports',(live&&tr.claim32?'Filed · ':'')+'Insurance reimburses 75% of repair costs on insured owner shifts at settlement. Filing records the incident without duplicating the automatic credit.'+(a.length?a.map(h=>line(modelName(h.i)+' · '+(h.place!=null&&lots[h.place]?stopName(h.place):h.metre+' m'),attr32(h.type)+' · '+h.d+'%'+(h.filed?' ✓':''))).join(''):'<br>No impacts recorded.'),rows.concat([['Back','return32()']]))
}
function claim32(){
 if(mode!=='pause'||!owned()?.insured||!tr.owner||!tr.report32||tr.claim32)return
 tr.claim32=true;if(state.reports32?.[0])state.reports32[0].filed=true;save();reports32()
}

;
// yard32.js
// Separate training scene. Yard movement never rewrites a saved drive position or clock.
let yard32=null
for(const b of document.querySelectorAll('[data-yard]')){
 b.onpointerdown=e=>{if(!yard32)return;e.preventDefault();b.setPointerCapture(e.pointerId);yard32.keys[b.dataset.yard]=1}
 b.onpointercancel=b.onlostpointercapture=b.onpointerup=()=>{if(yard32)yard32.keys[b.dataset.yard]=0}
}
function keyYard32(e,on){
 if(mode!=='yard'||!yard32)return
 const k={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',a:'left',d:'right',w:'up',s:'down'}[e.key]
 if(k){e.preventDefault();yard32.keys[k]=on}
 if(on&&!e.repeat&&e.key==='Enter')chooseYard32()
}
window.addEventListener('keydown',e=>keyYard32(e,1))
window.addEventListener('keyup',e=>keyYard32(e,0))
window.addEventListener('blur',()=>{if(yard32)yard32.keys={}})
function yardFloor32(y){
 const g=y.g,parking=y.parking
 box(0x6a777a,0,-.17,0,42,.33,48)
 for(let j=-6;j<=6;j++){
  box(0x586568,j*3.1,.004,0,.024,.003,42)
  box(0x586568,0,.004,j*3.1,41,.003,.024)
 }
 for(const a of [-1,1]){
  box(0x9dafaf,0,4.5,a*19.2,40,9,.28)
  box(0x32424b,0,1.43,a*19.01,39,2.86,.14)
  box(0xf0a83e,0,2.88,a*18.92,39,.13,.14)
  for(let i=-3;i<=3;i++){
   const z=i*5.4,x=a*19.1
   box(0x43606b,x,4.52,z,.32,9.1,.31)
   box(0x93b5bf,x+a*.22,4.52,z,.15,8.7,5.42)
   box(0xd7d4bd,x-a*.024,3.03,z,.24,.19,5.33)
   box(0x465a62,0,9.04,z,39.4,.41,.31)
   box(0xfff0ce,i*5.1,8.86,0,.17,.16,31)
   for(let n=-2;n<=2;n++)box(0x637788,x-a*.08,5.89,z+n*.92,.12,5.33,.073)
  }
 }
 box(0xd4dbd5,0,9.52,0,41,.39,41)
 for(let j=-2;j<=2;j++){
  box(0x45585d,j*7.1,2.82,18.91,6.05,5.64,.22)
  for(let k=0;k<13;k++)box(0x526065,j*7.1,.24+k*.39,18.75,5.91,.056,.07)
  for(let a of [-1,1])for(let n=0;n<7;n++)box(n%2?0xf7b942:0x1c2428,j*7.1+a*3.17,.24+n*.49,18.65,.24,.51,.24)
 }
 if(parking){
  const len=y.len+1.9
  for(let i=-2;i<=2;i++)for(const side of [-1,1])box(i===0?0xf8c556:0xf1e7cc,i*7.1+side*y.width,.017,17.8-len*.5,.14,.023,len)
  box(0xffba31,0,.022,17.8,y.width*2,.02,.22)
  for(let n=0;n<11;n++)box(0xe4d5a6,0,.018,-10+n*2.4,.087,.018,1.28)
  for(const [x,z] of parkCones48(y)){
   part(cone,0xea6f25,x,.37,z,.47,.76,.47);part(cyl,0xfff8ea,x,.44,z,.235,.096,.235)
  }
  for(let j=0;j<4;j++)for(let a of [-1,1])for(let h=0;h<3;h++){
   const x=a*(10.4+1.88*j),z=13
   box(0x9d734c,x,.73+1.51*h,z,1.75,1.43,1.79)
   for(let s of [-.6,.6])box(0x604333,x+s,.75+1.51*h,z,.12,1.49,1.83)
  }
 }else{
  for(let i=-1;i<=1;i++){
   const x=i*9.1
   box(0x839293,x,.005,-6,7.63,.036,18)
   for(let a of [-1,1])box(0xe4b653,x+a*3.74,.03,-6,.092,.021,17.95)
   for(let k=-1;k<=1;k++)box(0x304b53,x+k*2.18,3.77,-18.86,2.1,7.16,.17)
  }
 }
 batch(g)
 if(parking)for(let j=-2;j<=2;j++)tag28(g,j===0?'03   /   UNLOAD':'BAY  0'+(3-j),4.2,.96,j*7.1,6.39,18.5,j===0?'#c87b22':'#315660',pi)
 else tag28(g,y.kind===2?'यात्रा   /   GARAGE':'यात्रा   /   MOTOR HALL',12,1.82,0,7.78,-18.21,'#143e46')
}
function shadowYard32(g,w,d){
 for(const [size,col,h] of [[1.19,0x536264,.039],[1.08,0x3b4b4c,.043],[.93,0x253236,.046]])box(col,0,h,0,w*size,.006,d*size)
 return batch(g)
}
function startYard32(kind,offset=0){
 if(state.trip)return busy32()
 if(mode==='yard')cleanYard32()
 const ids=catalogue.map((_,i)=>i).filter(i=>kind!==2||state.owned[i])
 if(!ids.length)return yardInfo32()
 const parking=kind===1,id=modelID()
 if(parking&&id===5) return grid('Warehouse practice','The articulated container needs a longer dock. Choose a rigid truck for this bay.',[['Use cargo truck','choose9(2);startYard32(1)'],['Back','depot32()']])
 const g=new T.Scene(),cam=new T.PerspectiveCamera(parking?54:61,innerWidth/innerHeight,.08,130)
 g.background=new T.Color(0xbcd2db)
 const y=yard32={kind,parking,ids,offset,keys:{},cam,g,models:[],x:parking?parkCourse48(offset).offset:0,z:parking?-6:9,yaw:parking?parkCourse48(offset).angle:0,v:0,len:car().l,halfWidth:car().w*.5,width:car().w*.5+parkCourse48(offset).clear,clock:0,last:performance.now(),id,aim:id,hold:0}
 g.environment=scene.environment
 g.add(new T.HemisphereLight(0xfff9e8,0xb6c9cc,1.78))
 const light=new T.DirectionalLight(0xfff5cf,1.65);light.position.set(-6,9,4);g.add(light)
 closePanel();showroom9(false);for(const k of ['menu','opts','pager','shade','hud','extras'])show(k,false)
 show('yard32',true);mode='yard';mute()
 yardFloor32(y)
 if(parking){
  y.truck=stock28(10+id,g,y.x,0,y.z);shadowYard32(y.truck,car().w,y.len)
  y.goal=16.95-y.len*.5
 }else{
  const row=ids.slice(offset,offset+3)
  for(const [j,num] of row.entries()){
   const x=(j-(row.length-1)*.5)*9.1,q=variantSpecs[num],z=.79-q.l/2
   const car=stock28(10+num,g,x,.04,z,pi)
   shadowYard32(car,q.w,q.l)
   tag28(g,modelName(num),5.27,.86,x,5.03,-3.23,'#153b41')
   y.models.push({x,z,id:num})
  }
  y.avatar=stock28(0,g,0,.02,8,pi)
 }
 $('yardName32').textContent=parking?parkCourse48(offset).name:kind===2?'Company garage':'Showroom   /   '+(offset/3+1)+' of '+Math.ceil(ids.length/3)
 $('yardMove32').textContent=parking?'Reset':'Next row ›'
 show('yardMove32',parking||ids.length>3)
 $('up32').textContent=parking?'Drive':'Walk';$('down32').textContent=parking?'Reverse':'Back'
 $('yardSelect32').textContent=parking?'Hold brake':'Choose vehicle'
 drawYard32(performance.now())
}
function turnPage32(){
 const y=yard32
 if(y)startYard32(y.kind,y.parking?y.offset:y.offset+3<y.ids.length?y.offset+3:0)
}
function cleanYard32(){
 if(yard32){dispose28({g:yard32.g});yard32=null}
}
function exitYard32(){
 if(mode!=='yard')return
 cleanYard32();show('yard32',false);mode='menu';menu();hub10();depot32();now=performance.now()
}
function chooseYard32(){
 const y=yard32;if(!y)return
 if(y.parking){
  if(y.won)return turnPage32()
  y.v=0;y.hold=1.4;return
 }
 const id=y.aim
 exitYard32();browse39(id);if(canDrive41(id))closePanel();else vehicle35(id)
}
function drawYard32(t){
 const y=yard32;if(!y)return
 let dt=clamp((t-y.last)/1000,0,.067)
 if(document.hidden){y.last=t;return}
 if(t-y.last<1000/(state.eco?30:60)-1&&y.drawn)return
 y.drawn=true;y.last=t
 const turn=(y.keys.left||0)-(y.keys.right||0),move=(y.keys.up||0)-(y.keys.down||0)
 const cam=y.cam
 if(cam.aspect!==innerWidth/innerHeight){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
 if(y.parking){
  if(!y.won){
   y.clock+=dt
   y.hold=max(0,y.hold-dt)
   y.v=y.hold?0:move?clamp(y.v+move*dt*3.15,-3.39,4.22):y.v*Math.exp(-4.05*dt)
   const oldPose=[y.x,y.z,y.yaw];
   y.yaw=clamp(y.yaw+turn*dt*y.v/max(2.95,y.len*.64)*.8,-1.17,1.17)
   y.x=clamp(y.x-y.v*dt*sin(y.yaw),-14,14);y.z=clamp(y.z-y.v*dt*cos(y.yaw),-15+y.len*.5,18.2-y.len*.5)
   if(!parkIsClear48(y)){[y.x,y.z,y.yaw]=oldPose;y.v=0;y.clock+=1.25;y.hold=.25;y.hits=(y.hits||0)+1}
   y.truck.position.set(y.x,.035,y.z);y.truck.rotation.y=y.yaw
   if(y.v<-.38)y.backed=true
   if(parkComplete48(y)){
    y.won=true;y.v=0;state.parkBest32=min(state.parkBest32||1e8,Math.round(y.clock*10));state.parkRecords48??={};state.parkRecords48[y.offset]=min(state.parkRecords48[y.offset]||1e8,Math.round(y.clock*10));save();$('yardSelect32').textContent='Try again'
   }
  }
  cam.position.set(y.x*.73,8.04,max(-17.34,y.z-9.75));cam.lookAt(y.x*.72,1.12,y.z+2.92)
  const msg=y.won?'Parked in '+y.clock.toFixed(1)+' s  ·  Best '+(state.parkRecords48[y.offset]/10).toFixed(1)+' s · Contacts '+(y.hits||0):'Reverse into 03  ·  '+(y.goal-y.z).toFixed(1)+' m  ·  '+(y.x<0?'←':'→')+' '+abs(y.x).toFixed(1)+' m  ·  '+Math.round(y.yaw*180/pi)+'° · Contacts '+(y.hits||0)
  if($('yardMessage32').textContent!==msg)$('yardMessage32').textContent=msg
 }else{
  y.yaw+=turn*dt*1.87
  let x=clamp(y.x-sin(y.yaw)*move*dt*4.35,-15.2,15.2),z=clamp(y.z-cos(y.yaw)*move*dt*4.35,-15.3,14)
  for(const a of y.models)if(abs(a.x-x)<variantSpecs[a.id].w*.5+.49&&z<1.23&&z>2*a.z-1.26){x=y.x;z=y.z;break}
  y.x=x;y.z=z;y.avatar.position.set(x,.04,z);y.avatar.rotation.y=y.yaw+pi
  stride10(y.avatar,move?t*.0094:0)
  cam.position.set(x+2.89*sin(y.yaw)+.67*cos(y.yaw),2.35,z+2.89*cos(y.yaw)-.67*sin(y.yaw));cam.lookAt(x-3.24*sin(y.yaw),1.39,z-3.24*cos(y.yaw))
  const score=a=>Math.hypot(a.x-x+sin(y.yaw)*3.7,.71-z+cos(y.yaw)*3.7)
  y.aim=y.models.reduce((b,a)=>score(a)<score(b)?a:b).id
  const msg=modelName(y.aim)+'   ·   '+(state.owned[y.aim]?'Owned':money(stickers[y.aim]))
  if($('yardMessage32').textContent!==msg)$('yardMessage32').textContent=msg
 }
 renderer.render(y.g,cam)
}
// Short lift cycle during collection and delivery. The arm and pallet are separate pivots.
let loader32=null
function loaderFrame32(t,m){
 const show=mode==='drive'&&isWorld()&&freight9()&&tr.handling>0&&cam!==1
 if(loader32)loader32.root.visible=false
 if(!show)return
 if(!loader32){
  let root=group16(scene),h=group16(root)
  box(0xe1a12d,0,.55,0,1.41,.94,1.99);box(0x3d4547,0,1.16,.24,1.18,.55,.66)
  for(let sign of [-1,1]){
   for(let j of [-.68,.66])part(cyl,0x202425,sign*.68,.33,j,.64,.32,.64,0,0,pi/2)
   for(let j of [-.81,.78])box(0x323a39,sign*.58,1.72,j,.084,1.86,.089)
   box(0x20282b,sign*.48,1.46,-1.03,.116,2.88,.134)
  }
  box(0xf7b82c,0,2.69,0,1.32,.15,1.85);batch(h)
  const fork=group16(h,0,.29,-1.04)
  for(let sign of [-1,1])box(0x4d5355,sign*.37,0,-.65,.12,.083,1.28)
  batch(fork)
  const crate=group16(fork,0,.51,-.66)
  box(0xad804a,0,0,0,1.15,.92,1.2)
  for(let sign of [-1,1])box(0x714421,sign*.34,0,0,.069,.96,1.25)
  batch(crate)
  stock28(5,h,0,.7,.09,pi)
  const dig=group16(root)
  for(let sign of [-1,1])box(0x2b2d2e,sign*.71,.32,0,.47,.59,2.23)
  box(0xdc942b,0,.97,0,1.88,.89,2.37);box(0x334950,-.36,1.79,.19,.87,1.11,1.06)
  box(0xf0a92b,-.36,2.37,.19,1.09,.12,1.25);batch(dig)
  const arm=group16(dig,.47,1.29,-.62);box(0xe5a22a,0,1.37,0,.32,2.86,.47);batch(arm)
  const stick=group16(arm,0,2.67,0);box(0xe3a12a,0,0,-1,.31,.39,2.19);batch(stick)
  const pan=group16(stick,0,0,-2);box(0x373f41,0,-.32,0,1.12,.71,.89);box(0x444246,0,-.64,-.34,1.18,.091,.63);batch(pan)
  loader32={root,h,fork,crate,dig,arm,stick,pan}
 }
 const {root,h,fork,crate,dig,arm,stick,pan}=loader32
 const tip=[3,19].includes(modelID()),out=!!tr.loaded
 const u=clamp(1-tr.handling/(tr.span32||5.4),0,1),p=out?1-u:u
 root.visible=true;h.visible=!tip;dig.visible=tip
 root.position.copy(m.position).add(new V(-car().w*.5-(tip?3.34:4.1-2.39*sin(pi*u)),0,.54).applyAxisAngle(new V(0,1,0),tr.yaw))
 root.rotation.y=tr.yaw-pi/2
 fork.position.y=.28+1.13*smooth26(p*3);crate.visible=p<.56
 arm.rotation.x=-.38+.22*cos(u*pi*2);stick.rotation.x=-.31+.54*sin(u*pi);pan.rotation.x=-1.2*smooth26((u-.48)*5)
}

;
// valley33.js
// Valley overlook. This scene shares the exact fleet object, including its accessories.
// Nothing from the streamed drive map is drawn during a garage preview.
const skyline33=graphics62.texture('skyline');skyline33.colorSpace=T.SRGBColorSpace
let terrace33=null
function buildTerrace33(){
 const world=new T.Scene(),eye=new T.PerspectiveCamera(36,1,.07,145)
 const pano=skyline33
 world.background=pano
 const key=new T.DirectionalLight(0xffecd4,2.13)
 key.position.set(8,10,6)
 const edge=new T.DirectionalLight(0xd2ebff,1.89);edge.position.set(-5,6,-6)
 world.add(key,edge,new T.HemisphereLight(0xe6f0ff,0xe1cbb9,1.85))
 const rock=graphics62.sharedCopy(pavement28)
 rock.repeat.set(9,5)
 const pavement=new T.Mesh(new T.PlaneGeometry(84,47),new T.MeshStandardMaterial({color:0xbcb6b1,map:rock,roughness:.87}))
 pavement.rotation.x=-pi/2;pavement.position.set(0,-.009,11.5)
 world.add(pavement)
 const base=new T.Group();world.add(base)
 // Masonry at the overlook and a steel guardrail.
 for(let j=-13;j<14;j++){
  const x=j*2.76
  box(0x918d83,x,.16,-11,2.738,.32,.42)
  box(0xddd7c7,x,.33,-11,2.745,.06,.47)
  box(0x53595b,x,.665,-11,.087,.72,.088)
  box(0xd5d4bf,x,.89,-10.945,.125,.12,.021)
  box(0xd68f24,x,.89,-10.924,.082,.078,.014)
  for(let k=-2;k<=2;k++)box((j+k)%2?0x373b40:0xe5ddcc,x+k*.55,.17,-10.78,.548,.21,.017)
 }
 for(const y of [.64,1])box(0x62747b,0,y,-11,76,.064,.072)
 for(const x of [-7,7])for(let j=-4;j<5;j++){
  box(0xd6b375,x,.002,2.17*j,.082,.006,1.88)
  box(0xeee4c9,x+.16,.002,2.17*j,.031,.006,1.88)
 }
 for(const i of [-1,1]){
  box(0x4b575a,i*9,2.72,-10.6,.053,5.45,.053)
  bead12(0xd09445,i*9,5.5,-10.6,.14,.19,.14)
 }
 // Prayer flags on the two outer spans.
 for(const i of [-1,1]){
  const point=j=>[i*(8.95+.59*j),5.36-1.5*sin(.1047*j),-10.6+j*.17]
  for(let j=0;j<30;j++){
   const p=point(j),q=point(j+1)
   line16(0x363a36,p,q,.017)
   const x=(p[0]+q[0])/2,y=(p[1]+q[1])/2,z=(p[2]+q[2])/2
   box([0x25529a,0xf4eada,0xc13e2c,0x217c5c,0xeaa72f][j%5],x,y-.32,z,.49,.61,.016,(q[1]-p[1])*i*1.7,0,.2+.16*sin(7*j))
  }
 }
 const stone=batch(base)
 if(stone)stone.receiveShadow=true
 const shadow=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:softShadow,opacity:.69,transparent:true,depthWrite:false}))
 shadow.rotation.x=-pi/2;world.add(shadow)
 const patches=new T.InstancedMesh(shadow.geometry,new T.MeshBasicMaterial({
   map:softShadow,transparent:true,depthWrite:false,opacity:.94,color:0x151c26
 }),20)
 patches.frustumCulled=false;patches.count=0;patches.instanceMatrix.setUsage(T.DynamicDrawUsage)
 world.add(patches)
 return {world,eye,pano,shadow,patches,patch:new T.Object3D()}
}
function preview33(t,m,q){
 const {world,eye,pano,shadow,patches,patch}=terrace33??=buildTerrace33()
 const a=orbit+(showroom?0:.061*sin(t*.00036)),trailer=modelID()===5,ext=trailer?7.6:0
 const aspect=innerWidth/innerHeight,span=q.l+ext
 const height=max(q.h+.12,span*.4)
 const dist=max((height+span*.092)/(.428),span/(aspect*(showroom?.465:.31)))*zoom9
 const cent=trailer?3.8:0,aim=q.h*.452
 eye.aspect=aspect;eye.position.set(0,aim+dist*.16+elevation9,dist)
 eye.lookAt(0,aim,0);eye.updateProjectionMatrix()
 eye.projectionMatrix.elements[8]=showroom?0:-.297
 eye.projectionMatrix.elements[9]=showroom?0:-.023
 eye.projectionMatrixInverse.copy(eye.projectionMatrix).invert()
 pano.repeat.set(min(1,.67*aspect/2.05),1.31)
 pano.offset.set((1-pano.repeat.x)*(.47+.09*sin(a)), -.305)
 const parent=m.parent
 m.rotation.set(0,a-pi,0);m.position.set(sin(a)*cent,0,cos(a)*cent)
 shadow.position.set(-.16,.007,-.14)
 shadow.scale.set(q.w*2.15,span*1.45,1);shadow.rotation.set(-pi/2,0,a-pi,'YXZ')
 world.add(m)
 try{
  axlePose(m,null);render9(t,m);frame11(t,m);pose16(m)
  if(custom12.tier!==state.quality||custom12.eco!==state.eco)surfaces12()
  patches.count=0
  if(!state.eco&&rig16?.rollers){
   for(const {hub,R} of rig16.rollers){
    if(patches.count>=20)break
    hub.getWorldPosition(patch.position);patch.position.y=.012
    patch.rotation.set(-pi/2,0,a-pi,'YXZ')
    patch.scale.set(Math.max(.68,1.96*R),R*2.58,1);patch.updateMatrix()
    patches.setMatrixAt(patches.count++,patch.matrix)
   }
   patches.instanceMatrix.needsUpdate=true
  }
  renderer.render(world,eye)
 }finally{
  parent.add(m);m.position.copy(depot.position);m.rotation.set(0,0,0)
 }
}
// Avoid rendering the Valley three extra times on one frame. Under GPU pressure,
// stagger the camera feeds and let the road view take priority.
function mirrorBudget33(t){
 if(!cab.visible||!tr)return
 if(mirrorTick<0||!state.adapt&&!saver31&&!state.eco){renderRear(t);sideViews(t);return}
 const low=saver31||state.eco||scale19<.81||load13>27
 const maneuver=tr.rev||abs(tr.v)<3&&abs(tr.steer)>.2
 const dt=maneuver?(low?177:110):low?330:state.quality<2?203:145
 if(t-rearTime>dt&&t-mirrorTick<=t-rearTime+(low?130:60)){renderRear(t);if(t===rearTime)return}
 if(!low||t-mirrorTick>152)sideViews(t)
}

;
// menu33.js
// Primary actions stay tied to the matching contract and vehicle.
const serviceNames33=['स्थानीय माइक्रोबस','लामो दूरीको बस','बजार ढुवानी','टिपर','इन्धन ढुवानी','कन्टेनर ढुवानी','कृषि पिकअप','स्लीपर बस','विद्युतीय नगर बस','विद्यालय सेवा','पार्सल सेवा','ट्याक्सी सेवा','सानो ट्याक्सी','विद्युतीय ट्याक्सी','यात्रु शटल','क्षेत्रीय मिनिबस','जीप सेवा','कृषि ढुवानी','रात्रि बस','निर्माण ढुवानी','बिरामी सेवा','विद्यालय शटल','लामो दूरी ढुवानी','विद्युतीय माइक्रोबस']
if(globalThis.yatraBasic63)serviceNames33.push("स्पोर्ट्स कार","स्पोर्ट्स कार","रेस कार");
function home33(){
 const i=modelID()
 $('menu').querySelector('small').textContent=L('NEPAL   /   4.11.0','नेपाल   /   ४.११.०')
 $('menu').querySelector('h1').innerHTML='YATRA <span>यात्रा</span>'
 $('find33').textContent=L('Kathmandu Valley','काठमाडौं उपत्यका')
 $('transfer33').textContent=L('Import driver','चालक सार्नुहोस्')
 $('roadbook34').textContent=L('Roadbook','यात्रा पुस्तिका')
 $('quick33').textContent=L('Display','डिस्प्ले')
 $('open8').textContent=L('Open World','खुला संसार')
 $('contracts9').textContent=L('Terminal jobs','डिपोमा काम')
 $('rides21').textContent=L('Taxi','ट्याक्सी')
 $('school').textContent=L('Driving school','तालिम')
 $('job').querySelector('small').textContent=(state.trip?L('IN TRANSIT','यात्रा जारी'):L(role24[i].toUpperCase(),serviceNames33[i]))+'  /  '+car().l+L(' m',' मि')
 if(state.ne&&!state.trip&&!state.free&&!routeOK24(i,state.region||0))$('job').querySelector('p').textContent=serviceNames33[i]+' · '+payload9()
 $('pager').querySelector('button').setAttribute('aria-label',L('Previous vehicle','अघिल्लो सवारी'))
 $('pager').lastElementChild.setAttribute('aria-label',L('Next vehicle','अर्को सवारी'))
}
function map33(){
 if(globalThis.yatraBasic63)return mapBasic63()
 if(state.trip)return worldEligible46(state.trip)?openWorldMenu46():busy32()
 grid(L('Kathmandu Valley','काठमाडौं उपत्यका'),scaleName31()+' · '+(lots.length-first27)+L(' stops',' बिसौनी')+' · © OpenStreetMap contributors'+mapStrip61(),[
  [L('Ratna Park → Bhaktapur','रत्नपार्क → भक्तपुर'),'go27(27,155)'],
  [L('Choose start & destination','सुरु र गन्तव्य छान्नुहोस्'),'pick27()'],
  [L('Valley itineraries','उपत्यका भ्रमण'),'openWorldMenu46()'],
  [L('Ring Road · 27 stops','चक्रपथ · २७ बिसौनी'),'go27(0,1,true)'],
  [L('Named highway routes','मुख्य राजमार्गहरू'),'corridorMenu44()'],
  [L('Road crossings','सडक क्रसिङ'),'crossings29()'],
  [L('All Valley routes','उपत्यकाका मार्गहरू'),'valleyMenu27()'],
  [L('Map length','नक्साको दूरी'),'scaleMenu30()'],
  [L('Back','फर्कनुहोस्'),'return32()']])
 drawStrip61(false)
}
function display33(){
 const rows=[[L('Battery saver','ब्याट्री बचत'),0,0,0,0],[L('Balanced','सन्तुलित'),1,1,2,1],[L('Detail','उच्च विवरण'),2,2,3,2]]
 grid(L('Display','डिस्प्ले'),L('Choose a preset or adjust individual settings. Frame rates are targets.','विवरण र फ्रेम दर मिलाउनुहोस्।'),[
 ...rows.map(([n,f,d,q,k],i)=>[n+' · '+[30,45,60][f]+' FPS'+(state.visual33===i?' ✓':''),'preset33('+i+')']),
 [L('Graphics & mirrors','ग्राफिक्स र ऐना'),'renderMenu31()'],
  ...(typeof realismMenu51==='function'?[[L('Visual realism','यथार्थ दृश्य'),'realismMenu51()']]:[]),
 [L('Driving feel','सवारीको चाल'),'handling33()'],
 [L('Detailed frame diagnostics','विस्तृत गति सूचक')+' · '+(state.diag58?'ON':'OFF'),"toggleDiag58()"],
 [L('Performance monitor','गति सूचक')+' · '+(state.monitor?'ON':'OFF'),"state.monitor=state.monitor?0:1;save();display33()"],
 [L('Back','फर्कनुहोस्'),'return32()']])
}
function preset33(n){
 if(window.safe11&&n>0)return notice(L('Switch off Compatibility first','पहिले अनुकूलता बन्द गर्नुहोस्'))
 state.visual33=n;state.realism51=n;state.flag19=false;state.eco=+(n===0);state.fps=n;state.range31=n;state.quality=[0,2,3][n];state.texture31=n;state.adapt=1
 quality();save();display33()
}
function handling33(){
 grid(L('Driving feel','सवारीको चाल'),L('Realistic handling shares grip between steering and braking. The driving school keeps its original handling.','मोड र ब्रेक दुवैले टायरको पकड प्रयोग गर्छन्।'),[
  [state.assist33?L('Handling · Classic','चाल · पुरानो'):L('Handling · Realistic','चाल · यथार्थ'),"state.assist33=!state.assist33;save();handling33()"],
  [L('Grip indicator','टायरको पकड')+' · '+(state.meter33?'ON':'OFF'),"state.meter33=!state.meter33;save();handling33()"],
  [L('Steering & tilt','स्टेयरिङ र टिल्ट'),'controlMenu31()'],[L('Back','फर्कनुहोस्'),'return32()']])
}

;
// drive33.js
// Tyre demand is in m/s², speeds in m/s. A wheel cannot deliver peak
// longitudinal force and peak cornering force at the same time.
function tyre33(r,q,v,drive,braking,coast,dt){
 const dry=(!r.loose11?9.45:r.lock11&&v<6?6.25:5.45)*(typeof tyreGrip38==='function'?tyreGrip38(r):1)
 const water=typeof roadGripWater45==='function'?roadGripWater45(r.s,r):wet()
 const axle=state.assist33||lesson?1:1-.18*abs((r.front13??.52)-.52)
 const real48=typeof d48active==='function'&&d48active()
 const contact48=real48?clamp(r.brakeGrip48??1,.57,1):1
 const road49=typeof roadGripFactor49==="function"?roadGripFactor49(r):1
 const extra50=typeof tyreFactor50==="function"?tyreFactor50(r,v,water,dt):1
 const limit=max(1.15,extra50*dry*(1-water*.29)*(r.flat?.59:1)*r.grip13*axle*contact48*road49)
 const standard=state.assist33||lesson
 const family=!standard&&typeof vehicleDynamics46==='function'?vehicleDynamics46(modelID()):null
 const wheelbase=q.l*(family?.wheelbase??[.58,.56,.6][state.k]),load=load26(r)
 const angle=r.steer*[.67,.69,.64][state.k]*(family?.steer??1)/(1+.0026*v*v)
 const lat=v*v*Math.tan(angle)/wheelbase
 const effort=abs(lat)/limit
 // Tyre relaxation prevents an instant full sideways force at steering onset.
 const relax=1-Math.exp(-dt*(5+min(21,v*1.42))/(1+.35*load))
 r.side33=(r.side33||0)+(lat-(r.side33||0))*relax
 const use=clamp(abs(r.side33)/limit,0,.89)
 const longLimit=limit*Math.sqrt(1-use*use)
 const heavy=heavy17()
 const pull=drive>0&&!r.rev&&![8,13,23].includes(modelID())?drive*(1-.069*clamp(v/q.top,0,1)**2):drive
 const slowing=braking+coast
 const driveCap48=real48?longLimit*clamp(r.traction48??1,.43,1):longLimit
 const demand=pull-slowing
 const force=clamp(demand,-longLimit,driveCap48)
 const spent=min(.96,abs(force)/limit)
 // Longitudinal effort uses grip, while lateral overload progressively opens
 // the turning radius instead of producing impossible sideways acceleration.
 const lateralCap=1/(1+.58*max(0,effort-.86)**1.3)
 r.vector33=standard?1:Math.sqrt(1-spent*spent)*lateralCap
 r.gripUse33=Math.hypot(min(effort,1.42),demand/limit)
 r.abs33=braking>0&&!standard&&demand< -longLimit
 const rolling=clamp((v-2)*.14,0,1)*(.012+(heavy?.063:.099)*(v/q.top)**2)
 return standard?drive-slowing:force-rolling
}
// Modest service-brake tuning: quicker initial bite and better last-metre
// control without raising the tyre/ABS grip ceiling or affecting the handbrake.
function serviceBrake43(r,v,pedal){
 const pressure=clamp(pedal,0,1)
 if(!pressure)return 0
 const available=(typeof brakeMultiplier52==='function'?brakeMultiplier52(state,r,lesson):1)*brakeFactor42(state,modelID(),r)*tyreFactor42(state,modelID(),r)*force17(r)*stopping()*brakeLoad31(r)
 if(lesson||available<=0)return available*pressure
 const heavy=heavy17(),wetRoad=clamp(typeof roadGripWater45==="function"?roadGripWater45(r.s,r):wet(),0,1)
 const intact=clamp((r.air??100)/58,.40,1)
 const health=r.flat?.32:heavy?intact:1
 const gain=health*(1-.38*wetRoad)
 const response=pressure+.105*gain*pressure*(1-pressure)
 const lowSpeed=1-clamp(v/3.5,0,1)
 const extra=(heavy?.052:.062)+lowSpeed*(heavy?.036:.046)
 return available*response*(1+extra*gain)
}
// Closed-form underdamped sprung-body response for consistent 30/60 FPS.
function inertialSpring45(r,key,vel,target,dt,hz,damping,lo,hi){
 const y=(r[key]||0)-target,v=r[vel]||0
 const gamma=hz*damping,omega=hz*Math.sqrt(1-damping*damping)
 const e=Math.exp(-gamma*dt),a=Math.cos(omega*dt),b=Math.sin(omega*dt)
 const B=(v+gamma*y)/omega
 const x=y*a+B*b,next=target+e*x
 r[key]=clamp(next,lo,hi)
 r[vel]=next===r[key]?e*(-gamma*x+omega*(-y*b+B*a)):0
}
function suspension33(r,dt){
 if(lesson||state.assist33){r.pitch=(r.pitch||0)*.92+.08*clamp(r.acc13*.004,-.038,.023);r.roll33=0;return}
 dt=clamp(dt,0,.10)
 const cargo=load26(r),heavy=heavy17(),front=r.front13??.52
 const target=clamp(r.acc13*(heavy?.0061:.0047)*(1+cargo*.18),-.054,.032)
 const family=typeof vehicleDynamics46==='function'?vehicleDynamics46(modelID()):null
 const hz=(heavy?9.3:12.5)*(family?.spring??1)/(1+.17*cargo),damping=clamp(.66+.07*mod(2)+(family?.damping??0),.55,.84)
 inertialSpring45(r,'pitch','pitchSpeed33',target,dt,hz,damping,-.071,.051)
 // Larger high-CG bodies roll farther and more slowly under load, limited
 // to the available tyre lateral effort. Body roll is not an extra force.
 const lean=-clamp((r.side33||0)*(heavy?.0041:.0023)*(1+.45*cargo)*(1+.14*abs(front-.52)),-.039,.039)
 inertialSpring45(r,'roll33','rollSpeed33',lean,dt,hz*.81,damping*.89,-.05,.05)
}
function gauge33(r){
 const el=$('grip33'),on=!!(state.meter33&&!walking&&!lesson&&!state.simple&&!photo&&!state.assist33)
 show('grip33',on)
 if(!on)return
 const pct=Math.round(min(1,r.gripUse33||0)*100)
 el.textContent=(r.abs33?'ABS':L('Grip','पकड'))+'  '+pct+'%'
 el.style.setProperty('--grip',pct>92?'#ff7254':pct>72?'#ffbd52':'#5bdfb7')
}
// Retain an open road ahead when possible, especially for long coaches and trucks.
function chooseEdge33(a,id,opts){
 let best=a.e,score=-Infinity
 for(const [,e] of opts){
  const k=e.a===id?1:-1
  const straight=(e.dx*a.e.dx+e.dz*a.e.dz)*k*a.sign
  let cost=rand()*2.25+straight*(a.spec24.l>7?1.28:.81)
  if(e.narrow&&a.spec24.l>7)cost-=2.5
  if(e.l<27&&a.spec24.l>8)cost-=.75
  if(e.rank===a.e.rank)cost+=.32
  for(const b of shuttles)if(a!==b&&b.active&&b.e===e&&b.sign===k&&e.l*(k>0?b.u:1-b.u)<37)cost-=b.speed<2?1.7:.45
  if(cost>score){score=cost;best=e}
 }
 return best
}
function trafficProfile36(a){
 const {l}=a.spec24,k=a.k??0
 if(l>=10||k===2&&l>=7)return {reaction:1.55,buffer:3.2,brake:3.45,accel:1.55}
 if(l>=7)return {reaction:1.36,buffer:2.7,brake:3.95,accel:1.85}
 if(k===1||l<2.9)return {reaction:.91,buffer:1.5,brake:4.9,accel:2.9}
 return {reaction:1.12,buffer:2.15,brake:4.45,accel:2.42}
}
function spacing33(a,b,delta){
 const p=trafficProfile36(a),rain=wet(),v=max(0,b.speed)
 const distance=delta-(a.spec24.l+b.spec24.l)*.5
 const clear=distance-p.buffer*(1+.16*rain)
 const reaction=p.reaction*(1+.50*rain)
 const brake=p.brake*(1-.29*rain)
 const closing=max(0,a.speed-v)
 const stopping=Math.sqrt(max(0,v*v+2*brake*(clear-closing*.25)))
 const follow=v+(clear-a.speed*reaction)*.70
 return max(0,min(stopping,follow))
}
function gate33(a,id,dist){
 if(!a.next||dist>46||dist<13.3)return Infinity
 const {edge,sign}=a.next
 if(edge.l<28||paths8[id]?.length<3)return Infinity
 // Do not enter a junction that has no room beyond the crossing.
 for(const b of shuttles){
  if(a===b||!b.active||b.e!==edge||b.sign!==sign||b.speed>2.7||b.path)continue
  const d=edge.l*(sign>0?b.u:1-b.u)
  if(d>0&&d<13+(b.spec24.l+a.spec24.l)*.5+2.1)return max(0,dist-15-a.spec24.l*.5)
 }
 return Infinity
}
function approach33(a,dist,v){
 if(!a.next||dist>=48)return v
 const turn=1-clamp((a.next.edge.dx*a.e.dx+a.next.edge.dz*a.e.dz)*a.sign*a.next.sign,-1,1)
 const safe=(a.spec24.l>7?10:12)/Math.sqrt(1+turn*3.45)
 return min(v,Math.sqrt(safe*safe+max(0,dist-14)*5.42))
}
function arcRate33(a,x,z,id){
 const p=a.path
 const length=max(4,.55*Math.hypot(p.tx-x,p.tz-z)+.45*(Math.hypot(p.cx-x,p.cz-z)+Math.hypot(p.cx-p.tx,p.cz-p.tz)))
 const turn=paths8[id]?.length!==2||a.blink
 const cap=(turn?(a.spec24.l>7?5.35:6.73):11.6)*(1-.17*wet())
 return clamp(min(cap,max(3.95,a.speed+.97))/length,.144,.68)
}
// Reserved crossings remain protected until the walker reaches the far kerb.
// An aborted start leaves the pedestrian on the same side for the next cycle.
const crossingHolds33=new Map()
function protected33(id){
 const end=crossingHolds33.get(id)
 return end!==undefined&&tr.clock<end
}
// Legacy road edges omit w; their rendered half-width is 4.7/7.8 m.
function crossingWidth47(e){return Number.isFinite(e?.w)&&e.w>0?e.w:e?.narrow?4.7:7.8}
function crossThreat33(e,x,z,speed,X,Z,yaw,L,y,crossY){
 if(y!=null&&crossY!=null&&abs(y-crossY)>1.35)return false
 const dx=x-X,dz=z-Z
 const along=dx*e.dx+dz*e.dz,across=dx*e.dz-dz*e.dx
 if(abs(across)>crossingWidth47(e)+1.6||abs(along)>max(12,2.5*abs(speed)+L))return false
 // Positive speed moves toward local -Z (and negative speed reverses).
 const closing=(sin(yaw)*e.dx+cos(yaw)*e.dz)*speed*Math.sign(along)
 return abs(along)<1.6+.5*L||closing>.15&&abs(along)<.5*L+1.4+closing*2.15
}
function crossingHazard36(e,X,Y,Z){
 const r=tr
 return crossThreat33(e,r.x,-r.s,r.v,X,Z,r.yaw,car().l,rideY28(r.x,-r.s,r.yaw),Y)||
  shuttles.some(b=>b.active&&crossThreat33(e,b.x,b.z,b.speed,X,Z,b.m.rotation.y,b.spec24.l,b.m.position.y,Y))
}
function walking33(a,t){
 const link=paths8[a.id]?.find(([,e])=>!e.deck29&&e.l>26)
 if(!link)return
 const e=link[1],at=e.a===a.id?11.5:e.l-11.5
 const [X,Y,Z]=lineSide28(e,at,0),r=tr
 const phase=(r.clock+a.id*3)%28,cycle=Math.floor((r.clock+a.id*3)/28)
 if(a.trip36!==r){
  a.trip36=r;a.side33=(a.id%2?1:-1);a.begin33=null;a.cycle33=null
 }
 if(a.begin33!=null&&r.clock>=a.end33){a.side33*=-1;a.begin33=null}
 // Only start during the all-red pedestrian window and with a clear approach.
 if(a.begin33==null&&phase>=24.18&&phase<26.85&&a.cycle33!==cycle&&!crossingHazard36(e,X,Y,Z)){
  a.cycle33=cycle;a.begin33=r.clock;a.end33=r.clock+clamp(2*(crossingWidth47(e)+.67)/(1.53+.11*a.style),4.3,11.5)
  crossingHolds33.set(a.id,max(crossingHolds33.get(a.id)||0,a.end33+.36))
 }
 const p=a.begin33==null?0:clamp((r.clock-a.begin33)/(a.end33-a.begin33),0,1)
 const [x,y,z]=lineSide28(e,at,(1-2*p)*a.side33*(crossingWidth47(e)+.67),.074)
 a.o.position.set(x,y,z);a.o.rotation.y=e.angle-a.side33*pi/2
 if(a.begin33!=null)stride10(a.o,(r.clock-a.begin33)*9.36)
 else {stride10(a.o,0);a.o.rotation.y+=.26*sin(.004*t+a.id)}
}

;
// city33.js
// Detail is attached to a streamed plot or an existing lane. Decorations have no hit boxes.
function landmark33(c,l,x,z){
 if(state.eco)return
 const n=l.num,y=ground8(x,z)
 const timber=0x512819,cream=0xf8e8c8,gold=0xe4ac46,iron=0x344145
 const B=(col,u,h,v,w,H,d)=>box(col,x+u,y+h,z+v,w,H,d)
 if(n===201){
  // The four dial faces share one simulated local clock.
  c.dials33=[]
  for(let j=0;j<4;j++){
   const a=j*pi/2,X=x+sin(a)*3.57,Z=z+cos(a)*3.57
   for(let k=0;k<12;k++){
    const b=k*pi/6
    const p=r=>[X+cos(a)*r*sin(b),y+20.5+cos(b)*r,Z-sin(a)*r*sin(b)]
    line16(iron,p(k%3?2.03:1.82),p(2.29),.097)
   }
   const axis=group16(c.g,X+.05*sin(a),y+20.5,Z+.05*cos(a))
   axis.rotation.y=a
   for(const k of [0,1]){
    const hand=group16(axis),len=k?1.83:1.32
    // Independent mesh here because city geometry is still being batched.
    const o=new T.Mesh(new T.BoxGeometry(k?.096:.155,len,.083),new T.MeshBasicMaterial({color:k?0x42291d:0x18232d}))
    o.position.set(0,len*.45,k*.086);o.userData.disposable33=true;hand.add(o)
    c.dials33.push({hand,k})
   }
   if(!j)for(const h of [4.8,11.8,17.7,24.7])B(cream,0,h,0,7.63,.22,7.63)
  }
 }else if(n===200){
  for(let j=0;j<32;j++){
   const a=j*pi/16
   line16(iron,[x+5.67*sin(a),y+54.55,z+5.67*cos(a)],[x+5.67*sin(a),y+55.9,z+5.67*cos(a)],.087)
   const b=a+pi/16
   line16(cream,[x+5.67*sin(a),y+55.92,z+5.67*cos(a)],[x+5.67*sin(b),y+55.92,z+5.67*cos(b)],.138)
   if(j%2===0)c.glow.push([0xffdfa3,x+4.1*sin(a),y+50.8,z+4.1*cos(a),.13,4.5,.13])
  }
  for(let j=0;j<4;j++)part(cyl,j%2?gold:cream,x,y+59.62+j*.58,z,6-j*1.24,.51,6-j*1.24)
 }else if([36,120,155,158,100].includes(n)){
  const N=n===155?5:n===100?2:3
  // Deep lattice openings and carved roof braces on all four elevations.
  for(let t=0;t<N;t++){
   const size=13.6-t*2.15,h=3.6+t*4.42
   for(let j=0;j<4;j++){
    const a=j*pi/2
    const p=(u,H,v)=>[x+u*cos(a)+v*sin(a),y+h+H,z-u*sin(a)+v*cos(a)]
    const f=(color,u,H,v,w,height,d)=>box(color,...p(u,H,v),w,height,d,0,a)
    const wall=size*.51
    f(timber,0,.21,wall+.12,size*1.08,.26,.33)
    for(let s of [-1,0,1]){
     const mid=s*size*.331
     f(0x1f1c19,mid,1.48,wall+.133,size*.202,1.68,.12)
     f(n===100?gold:0x935630,mid,2.45,wall+.24,size*.265,.187,.46)
     for(let v of [-1,0,1])f(0x865131,mid+v*size*.063,1.43,wall+.223,.083,1.77,.067)
     f(0x996337,mid,1.53,wall+.247,size*.215,.09,.075)
     if(s)line16(timber,p(mid,.43,wall+.31),p(mid,3.01,wall+1.93),.21)
    }
    f(n===120?gold:0xb96237,0,3.06,wall+2.41,size+5,.102,.119)
    for(const s of [-1,1])line16(gold,p(s*(size*.5+1.81),3.22,wall+2.34),p(s*(size*.5+2.62),3.56,wall+2.34),.095)
   }
  }
 }else if(n===85||n===3){
  const radius=n===85?2.81:2.26
  // Fabric bunting draped from the spire to the prayer-wheel wall.
  for(let j=0;j<8;j++){
   let a=j*pi/4
   const p=t=>[x+sin(a)*t*radius*4.44,y+radius*(7.42-6.03*t-.64*sin(t*pi)),z+cos(a)*t*radius*4.44]
   for(let k=1;k<14;k++){
    const A=p(k/14),D=p((k+1)/14)
    line16(0x5b574a,A,D,.028)
    quad28([0x295e98,cream,0xc73332,0x248858,0xebb948][(j+k)%5],A,D,[A[0]+.12,A[1]-.86,A[2]+.08],[D[0]+.12,D[1]-.83,D[2]+.08])
   }
  }
 }else if(n===15||n===7){
  const air=n===15
  tag28(c.g,air?'TRIBHUVAN   •   अन्तर्राष्ट्रिय विमानस्थल':'गोंगबु  •  नयाँ बसपार्क',air?23:19,1.38,x,y+(air?9.32:5.87),z+9.24,air?'#71352d':'#234651')
  if(air){
   for(let j=0;j<16;j++){
    const a=j*pi/8
    box(cream,x-11+4.48*sin(a),y+23,z+4.48*cos(a),.16,4,.18,0,a)
   }
   B(0xa13a28,-11,27.51,0,.19,4.89,.19)
   c.glow.push([0xff473a,x-11,y+30,z,.34,.36,.34])
  }
 }
 c.landmark33=n
}
function clock33(c){
 if(!c.dials33)return
 const hour=hour32()
 for(const {hand,k} of c.dials33)hand.rotation.z=-2*pi*(k?hour%1:hour/12)
}
// Street-level variations on the existing mapped footprints.
function households33(c,F,x,z,ex,ez,angle,L,y,step,shop,heritage,seed,H){
 if(H<5.88||L<4.12||saver31||state.quality<1||(c.trim33||0)>=12)return
 c.trim33=(c.trim33||0)+1
 const timber=0x5a3426,metal=0x374146,base=y+H
 const motif=seed%6
 if(heritage){
  const width=min(1.89,L*.31),u=L*.21
  F(timber,0,base-step*.49,.34,width*1.69,step*.67,.46)
  F(0x1a1716,0,base-step*.49,.589,width*1.49,step*.54,.057)
  for(let k=-4;k<=4;k++)F(0x945039,k*width*.169,base-step*.49,.64,.071,step*.59,.097)
  for(let k of [-1,0,1])F(timber,0,base-step*(.49+k*.215),.693,width*1.72,.092,.13)
  F(0x7b3a24,0,base-.31,.45,width*1.96,.16,1.2,.18)
 }else if(motif===0||motif===2){
  F(metal,-L*.23,base+.27,-1.54,.154,.73,.16)
  F(0x234963,-L*.23,base+.94,-1.54,2.16,.12,1.91,-.48)
  for(let j=-2;j<=2;j++)F(0xb8c8ce,-L*.23+.52*j,base+1.01,-1.54,.035,.027,1.89,-.48)
  F(0xbeb7ae,-L*.23,base+1.41,-2.46,2.27,.47,.53)
 }else if(motif===1||motif===3){
  F(0x282f34,.28*L,base+1.27,-.5,.052,2.73,.05)
  for(let j=-1;j<=2;j++)F(0x858784,.28*L,base+2.37+j*.119,-.5,1.07-abs(j)*.136,.036,.038)
  for(let j=-1;j<=1;j++){
   F(0x984f33,j*.68,base+.27,-.35,.5,.41,.53)
   F(j%2?0x466737:0x627639,j*.68,base+.55,-.35,.48,.32,.46)
  }
 }else{
  F(0xe1d8c2,.26*L,base-.76,.31,1.1,.69,.54)
  for(let j=0;j<6;j++)F(metal,.26*L,base-.54-j*.083,.59,.84,.04,.022)
  F(0x756952,.26*L+.51,y+H*.5,.197,.071,H,.072)
 }
 if(shop||motif!==0||H<8.7)return
 for(let k=0;k<5;k++){
  F([0xd58246,0xa9332c,0xf4f4e4,0x2e6084,0x208470][k],L*(k-2)*.121,base-1.57+.049*(k-2)**2,.83,L*.098,.67+.16*(k%3),.05)
 }
 F(0x454444,0,base-1.2,.83,L*.68,.028,.03)
}
function roadFinish33(c,e){
 if(e.deck29||e.bridge||e.l<33||e.narrow||state.eco||saver31)return
 const {w,l,i}=e,wide=w>=7.5
 // Flush drainage covers, inset grates and amber road studs. No new road colliders.
 if(i%4===1){
  const s=l*.48,a=i%2?1:-1,k=a*w*.63
  for(const [sz,col,h] of [[.895,0x232932,.078],[.764,0x5a5a57,.084]])part(cyl,col,...lineSide28(e,s,k,h),sz,.008,sz)
  for(let j=-2;j<=2;j++)ribbon28(e,s-.198,s+.198,k+j*.11-.014,k+j*.11+.014,0x292d30,.091)
 }
 if(wide||e.ring27){
  for(let s=17;s<l-15;s+=12.35){
   const u=wide?.25:0
   ribbon28(e,s,s+.161,u-.064,u+.064,0xffcb52,.108)
   if(i%3===0)for(const v of [-1,1]){
    const k=v*(w-.69)
    ribbon28(e,s,s+.19,k-.066,k+.066,0xfff6dd,.103)
   }
  }
 }
 if(!wide&&i%3===0)return
 for(let v of [-1,1]){
  const s=18+(l-35)*((i*7+v+8)%13)/13,k=v*(w-.24)
  ribbon28(e,s,s+1.02,k-.17,k+.17,0x41403b,.09)
  for(let p=0;p<7;p++)ribbon28(e,s+.08+p*.136,s+.145+p*.136,k-.148,k+.148,0x161918,.095)
 }
}
// Compute distances to the next named stop in each direction on the selected
// Ring Road polyline. Avoid nearby service roads and the separated deck layers.
let ringIndex33
function ringStops33(){
 if(ringIndex33)return ringIndex33
 const index=new Map(),N=ring28.length
 const node=k=>base27+ring28[(k+N)%N]
 const destinations=new Map()
 for(let i=0;i<27;i++)destinations.set(lots[first27+i].id,i)
 for(const direction of [-1,1]){
  // Walk back once from each named node, covering only the segment behind it.
  for(let end=0;end<N;end++){
   const target=destinations.get(node(end))
   if(target==null)continue
   let total=0
   for(let j=1;j<=N;j++){
    const A=node(end-direction*j),B=node(end-direction*(j-1))
    const edge=paths8[A].find(([b,e])=>b===B&&!e.deck29)?.[1]
    if(!edge)break
    const sign=edge.a===A?1:-1
    if(!index.has(edge))index.set(edge,{})
    // The full-size Tinkune approach doubles back on five segments.
    // Record both exit candidates. Never guess a branch without a matching goal.
    const previous=index.get(edge)[sign]
    if(previous&&previous.target!==target)previous.alternative={target,remain:total}
    else index.get(edge)[sign]={target,remain:total}
    total+=edge.l
    if(destinations.has(A))break
   }
  }
 }
 ringIndex33=index;return index
}
function nextRing33(e,s,sign,goal=-1){
 let step=ringStops33().get(e)?.[sign]
 if(step?.alternative){
  if(step.alternative.target===goal)step=step.alternative
  else if(step.target!==goal)return null
 }
 if(!step)return null
 return {n:step.target,d:step.remain+(sign>0?e.l-s:s)}
}
function ringName33(e,s,r){
 const title=L('Ring Road','चक्रपथ')
 const along=-sin(r.yaw)*e.dx-cos(r.yaw)*e.dz
 if(abs(along)<.62||r.deck29||e.deck29)return title
 const step=nextRing33(e,s,along>0?1:-1,r.goal-first27)
 if(!step)return title
 const m=step.d<995?Math.round(step.d/5)*5+L(' m',' मि'):(step.d/1000).toFixed(1)+L(' km',' किमि')
 return title+' · '+stopName(first27+step.n)+'  '+m
}
function marker33(c,e){
 if(!e.ring27||e.deck29||e.bridge||e.l<44||state.eco)return
 for(const sign of [-1,1]){
  const mid=e.l*.5,step=nextRing33(e,mid,sign)
  if(!step)continue
  const threshold=mapScale31===5?75:150
  const s=mid+sign*(step.d-threshold)
  if(s<15||s>e.l-15)continue
  const k=sign*(e.w+1.85)
  if(!open31(c,lineSide28(e,s,k),.7))continue
  const [x,y,z]=lineSide28(e,s,k),yaw=e.angle+(sign>0?pi:0)
  const U=(u,h)=>lineSide28(e,s,sign*u,h)
  line16(0x656f70,[x,y,z],[x,y+5.83,z],.152)
  line16(0x68767a,U(e.w+1.85,5.63),U(e.w-2.34,5.63),.139)
  const l=lots[first27+step.n]
  const caption=L(l.en,l.np)+'  ·  '+threshold+L(' m',' मि')
  tag28(c.g,caption,5.21,1.021,...U(e.w-.16,5.86),l.area==='L'?'#863f2a':'#18564d',yaw)
  c.markers33=(c.markers33||0)+1
 }
}

;
// coach33.js
// Close-up finishes share an environment probe and use object-space variation.
// Low detail uses the original batched materials without any extra texture reads.
function finish33(m,cloth){
 m.customProgramCacheKey=()=>cloth?'canvas33':'enamel33'
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 body33;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n body33=position;')
  s.uniforms.pores33={value:grainMap}
  s.fragmentShader='uniform sampler2D pores33; varying vec3 body33;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec2 uv33=vec2(body33.z+body33.x*.69,body33.y+body33.x*.26);
    float grit33=texture2D(pores33,uv33*.076).r;
    float chip33=texture2D(pores33,uv33*.993).r;
    float dust33=(1.-smoothstep(.25,1.07,body33.y+grit33*.23))*.19;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.157,.127,.094),dust33*(.45+chip33));
    diffuseColor.rgb*=.966+.059*grit33+.016*chip33;
  `+(cloth?`
    float twill33=.5+.5*sin(body33.y*163.+grit33*3.)*sin(uv33.x*166.);
    float faded33=smoothstep(2.54,3.62,body33.y);
    diffuseColor.rgb*=.81+.2*grit33+.11*twill33;
    diffuseColor.rgb+=vec3(.03,.043,.055)*faded33*(chip33+.33);
  `:'')).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor=clamp(roughnessFactor+dust33+.071*grit33+.04*chip33,.06,1.);')
 }
 return m
}
function outfitting33(r,s,traffic){
 const {w,d,f,top,belt,truck,bus,van,i,accent}=s,id=modelID(),taxi=taxi22(id)
 const dark=0x232c30,rim=0xbec6c3,cream=0xf9e9c6,reflect=0xcf3922
 const decorated=id===2||id===22,heavy=truck||bus
 const tip=id===3
 const stripe=decorated?(id===22?0x274785:0x108662):accent
 // Rear body corners, rubber seals, visible hinge barrels and stepped lamp surrounds.
 for(const a of [-1,1]){
  const side=(col,h,z,H,L,X=.028,W=.036)=>box(col,a*(w+X),h,z,W,H,L)
  if(bus){
   const count=Math.ceil((2*d-2.56)/1.61),length=(2*d-2.56)/count
   for(let j=0;j<count;j++){
    const z=f+2.01+length*(j+.5)
    side(j%2?0xf4ecce:stripe,1.225,z,.038,length-.026,.043)
    side(0x1b232a,1.162,z,.015,length-.026,.044)
    side(0x90989c,1.096,z+.12,.037,.24,.056,.044)
    if(!traffic)for(const p of [-1,1])side(dark,1.096,z+.12+p*.104,.018,.017,.081,.018)
   }
   const tail=d+.071
   box(dark,a*(w-.195),1.018,tail,.187,1.1,.041)
   for(let j=0;j<5;j++){
    box([0x96261d,0xc13c31,0xfadca3,0xe77d18,0x992c24][j],a*(w-.195),.626+j*.193,tail+.032,.138,.161,.031)
    if(!traffic)box(0xefb584,a*(w-.184),.68+j*.193,tail+.048,.105,.011,.007)
   }
   box(rim,a*(w-.211),1.623,tail,.191,.041,.061)
   for(let j=0;j<4;j++)box(j%2?stripe:cream,a*(.22+j*.155),1.521,d+.098,.18,.052,.027,0,0,0)
   if([7,18,1].includes(id)){
    // Painted upper window cornice on long-distance coaches.
    side(0x141c23,top-.18,.09,.102,d*2-.86,-.029,.058)
    side(stripe,top-.157,.09,.036,d*2-.89,.003,.027)
   }
  }else if(truck){
   const bumper=d+.168
   box(0x303537,a*.68,.45,bumper,.84,.157,.078)
   for(let j=0;j<5;j++)box(j%2?cream:reflect,a*(.359+j*.141),.45,bumper+.045,.126,.079,.015)
   if(decorated){
    const lo=f+2.68,len=d-lo-.109,bays=id===22?8:7
    const paints=[0xffcb40,0x0964b1,0xd44a29,0x109162]
    for(let j=0;j<bays;j++){
     const center=lo+len*(j+.5)/bays
     for(const h of [1.322,2.326]){
      side(0xf1cc72,h,center,.026,len/bays-.122,.003)
      side(dark,h-.036,center,.021,len/bays-.123,.004)
     }
     side(paints[(j+id)%4],1.903,center,.181,.181,.012,.029)
     if(!traffic){
      box(cream,a*(w+.032),1.903,center,.018,.094,.094,0,0,pi/4)
      line16(0xb79b69,[a*(w+.074),1.21,center-len/bays*.49],[a*(w+.149),2.576,center],.018)
      line16(0xad9567,[a*(w+.149),2.576,center],[a*(w+.074),1.21,center+len/bays*.49],.018)
     }
    }
    // Curved visor, raised grille fins and lower protective bar on regional freight cabs.
    for(let j=0;j<8;j++)box([0xcc4032,0xffba59,0x168770][Math.floor(j/3)],0,1.538-j*.081,f-.077,.848,.024,.021)
    box(0xa92e22,a*(w-.087),.643,f-.118,.136,.21,.102)
    for(let j=0;j<7;j++)box(paints[(j+id)%4],a*(.101+.137*j),2.932,f+.09,.122,.086,.081)
    if(!traffic){
     for(let j=0;j<5;j++)bead12(j%2?0xffb232:0xf4ebaf,a*(.162+.204*j),2.989,f+.069,.056,.054,.051)
     for(let j=0;j<4;j++)line16(j%2?0xedc15b:reflect,[a*(w-.213),.419,f-.124],[a*(w-.25+j*.035),.186,f-.139],.026)
    }
   }else if(tip){
    const x=a*.638
    box(0x909da1,x,1.211,f-.062,.034,.823,.035)
    for(let j=1;j<4;j++)box(0x9aa4a6,x*(1-j/4),1.211,f-.061,.008,.791,.011)
    for(let j=0;j<3;j++)side(0x656e71,1.465,f+2.47+j*.122,.156,.019,-.015,.034)
    for(let j=0;j<3;j++)box(0x565954,a*(.528+j*.15),.607,f-.205,.088,.046,.021)
    for(let j=0;j<6;j++)side(0x8b9798,1.276,f+3.41+j*.62,.036,.041,.061,.027)
   }else{
    for(let j=0;j<5;j++)side(0x384349,1.61-j*.044,f+1.927,.024,.39)
   }
  }else{
   const z=van?.209:.176
   side(0x28292b,belt-.104,z,.066,.262,.004)
   side(rim,belt-.098,z-.025,.035,.178,.033)
   if(van){
    side(0x344048,top-.144,.402,.029,d*1.36,-.064,.038)
    for(let j=0;j<3;j++)side(0x4e5c62,.81+j*.05,d-.352,.022,.26,.005,.022)
    box(0x273036,a*(w-.108),.974,d+.038,.123,.637,.061)
    for(let j=0;j<4;j++)box([reflect,cream,0xe48025,reflect][j],a*(w-.108),.75+j*.151,d+.083,.089,.122,.026)
   }
   if(taxi){
    box(dark,a*(w-.206),.45,d+.063,.23,.105,.043)
    box(reflect,a*(w-.206),.45,d+.085,.176,.069,.021)
   }
  }
  // Wheel-arch beading follows the actual axle centres.
  if(!traffic)for(const {a:sideA,z,R} of r.rollers){
   if(a!==sideA||truck&&z>0)continue
   const P=t=>[a*(w+.014),R+(R+.087)*sin(t),z+(R+.087)*cos(t)]
   for(let j=0;j<18;j++)line16(heavy?dark:0x4b5151,P(.048+j*.168),P(.048+(j+1)*.168),heavy?.036:.022)
  }
 }
 if(tip)for(const y of [.799,1.609])box(rim,0,y,f-.064,1.244,.033,.05)
 if(bus)for(let j=0;j<4;j++)box(0xc8ccbe,0,.736+.079*j,d+.097,min(1.49,w*1.31),.016,.017)
 mesh16(r.parts,'chrome12')
 if(typeof detailsVehicle52==='function')detailsVehicle52(r,s,traffic)
 if(typeof microbusExterior54==='function')microbusExterior54(r,s,traffic)
 if(typeof exterior58==='function')exterior58(r,s,traffic)
}
// Passenger side panels and the driver's instrument hood are integrated into the
// dashboard atlas. The moving gauges and all three video feeds stay independent.
function fascia33(c,id,trim,body,panel,grad,type,ix){
 const bus=state.k===1,haul=state.k===2&&heavy17(),taxi=taxi22(id),ev=[8,13,23].includes(id)
 const tan=[2,7,18,19,22].includes(id),accent=ev?'#61d6cc':trim
 c.save()
 if(heavy17()&&maps21.cabin.image?.width){
  const img=maps21.cabin.image
  c.save();c.globalAlpha=.38;c.globalCompositeOperation='soft-light'
  c.drawImage(img,0,img.height*.5,img.width,img.height*.5,0,0,2048,512);c.restore()
 }
 // Profiled surround, trim channels and paired stitches.
 const width=bus?634:haul?569:510,sy=bus?68:haul?81:49
 const leather=tan?['#b67c52','#633a25','#3b241e']:['#646d71',body,'#181d20']
 panel(52,sy,width,18,6,grad(sy,18,...leather))
 for(let h of [sy+3,sy+14]){
  c.strokeStyle='#e2d4b198';c.lineWidth=1.6;c.setLineDash([7,5])
  c.beginPath();c.moveTo(61,h);c.lineTo(48+width,h);c.stroke()
 }
 c.setLineDash([])
 if(bus||haul){
  const wood=tan?['#2d1812','#a4673a','#6c351e','#291713']:['#1b2122','#6c777a','#3d4647','#161c21']
  panel(38,105,618,44,7,grad(105,44,...wood))
  for(let j=0;j<19;j++){
   c.strokeStyle=j%2?'#f3e1ce20':'#0f0a0b58';c.lineWidth=.8;c.beginPath()
   c.moveTo(44,107+j*2);c.bezierCurveTo(150,105+j*2.5,370,105+j*1.6,650,107+j*2);c.stroke()
  }
  panel(38,147,618,3,1,accent)
  if(bus){
   const service=id===9?'SCHOOL':id===8?'ELECTRIC':id===7||id===18?'DELUXE':'EXPRESS'
   panel(674,42,453,117,12,grad(42,117,'#939994','#535761','#1b2229'))
   panel(682,50,437,100,7,grad(50,100,'#0c191a','#142d2d','#0b1113'))
   type(service,900,118,42,ev?'#83fce4':'#ffcc6a')
   for(const j of [-1,1])for(let k=0;k<4;k++)panel(894+j*185,68+k*18,9,6,2,k>1?'#81ceaa':'#de913f')
   // Yellow grab rail and stippled chrome base.
   panel(587,159,43,144,16,grad(159,144,'#777775','#252725','#151918'))
   panel(596,162,24,138,12,grad(162,138,'#e2aa43','#ffda69','#eb991c','#8e530c'))
   panel(599,167,3,131,1,'#ffefbc')
  }else{
   panel(669,29,382,137,9,grad(29,137,...wood))
   for(let j=0;j<2;j++){
    const x=681+205*j
    panel(x,40,149,111,15,grad(40,111,'#a0a295','#171b1b','#070808','#686e71'))
    for(let k=0;k<7;k++)panel(x+7,49+k*14,135,12,3,grad(49+k*14,12,'#818784','#2c3032','#131615'))
    panel(x+54,87,41,16,4,grad(87,16,'#c7cdcc','#494641','#34373b'))
   }
   panel(838,68,41,57,5,grad(68,57,'#cf6458','#9d2a27','#53151d'))
   type('△',858,108,29,'#fff9d6')
  }
 }else{
  panel(135,93,353,64,14,grad(93,64,'#81837c','#282d32','#0d1012'))
  panel(141,98,341,52,11,'#151a1a')
  type(taxi?'TAXI   /   NEPAL':ev?'ELECTRIC':id===20?'AMBULANCE':role24[id].toUpperCase(),312,134,23,accent)
 }
 const arc=haul?14:61
 const hw=heavy17()?283:243
 panel(ix-hw-17,4,hw*2+34,26,arc,grad(4,26,'#86847c','#22282b','#151a1d'))
 panel(ix-hw+6,9,hw*2-12,1.7,1,'#ead7adad')
 for(let j=-1;j<=1;j+=2){
  panel(ix+j*(hw+5)-7,41,13,154,5,grad(41,154,'#87837c','#242426','#413b36'))
  for(let h of [58,171]){
   panel(ix+j*(hw+5)-4,h,8,8,4,'#9a9d96')
   panel(ix+j*(hw+5)-3,h+3,6,2,1,'#121414')
  }
 }
 c.restore()
}
const tripFace33=texture23(512,160)
const computer33=plate21(panel21,new T.MeshBasicMaterial({map:tripFace33,toneMapped:false}))
let lastFace33=''
function cabDevice33(id,left,w,top){
 const haul=heavy17()&&state.k===2,bus=state.k===1,taxi=taxi22(id),ev=[8,13,23].includes(id)
 computer33.visible=!state.simple&&!state.eco&&innerWidth>=640
 if(!computer33.visible)return
 const r=tr
 const slope=Math.round(100*(isWorld()?grade8():roadGrade(r.s)))
 const role=haul?'GRADE':bus?'SEATS':taxi?(r.contract?.taxi21?'NPR':'TAXI'):ev?'CHARGE':'TRIP'
 const val=haul?(slope>0?'+':'')+slope+'%':bus?passengers24(r)+'/'+car().load:taxi?(r.contract?.taxi21?String(r.contract.gross):'FREE'):ev?Math.round(r.fuel)+'%':(abs(r.wheelDist||0)/1000).toFixed(1)+' km'
 const heat=Math.round(r.heat11||0)
 const key=[id,val,role,heat>345,signal,r.engine].join('-')
 const mid=haul||bus?.205:taxi?.295:.152
 project21(computer33,(-1+2*mid)*camera.aspect,top-.13,camera.aspect*.198,.144,.929)
 if(key===lastFace33)return
 lastFace33=key
 const c=tripFace33.image.getContext('2d')
 const swatch=(x,y,W,H,r,...stops)=>{
  const g=c.createLinearGradient(0,y,0,y+H)
  stops.forEach((v,i)=>g.addColorStop(i/(stops.length-1),v));c.fillStyle=g
  c.beginPath();c.roundRect(x,y,W,H,r);c.fill()
 }
 c.fillStyle='#121617';c.fillRect(0,0,512,160)
 swatch(1,1,510,156,17,'#c5c3b8','#707271','#191c1d','#55575a')
 swatch(8,9,496,141,13,'#353939','#0b0c0e','#242526')
 swatch(28,22,456,111,10,'#080d0e','#192824','#101515')
 c.fillStyle=haul?'#ffbc71':taxi?'#fff199':'#a7fde3'
 if(r.engine){
  c.font='bold 46px sans-serif';c.textAlign='left';c.fillText(heat>345&&haul?'HOT':role,50,98,165)
  c.font='bold 73px monospace';c.textAlign='right';c.fillText(val,453,103,225)
  swatch(20,9,473,59,13,'#d9fef721','#bccbcc04')
 }
 tripFace33.needsUpdate=true
}

;
// details34.js
// Batched fittings use the same body mesh path for drivable and traffic vehicles.
function fittings34(r,s,traffic) {
 const {w,d,f,belt,top,truck,bus,van,accent} = s;
 const rubber = 0x242a2b, steel = 0x737a79, red = 0xaa3228, amber = 0xcf852e;
 for (const side of [-1,1]) {
  const edge = side*(w+.025);
  if (truck) {
   const boxZ = f+2.27;
   box(rubber,side*(w-.23),.64,boxZ,.43,.38,.58);
   box(steel,side*(w-.22),.69,boxZ+.054,.45,.025,.41);
   box(red,side*(w-.13),.41,d+.18,.146,.085,.039);
   if (!traffic) {
    for (const h of [.33,.45,.57]) box(steel,edge,h,boxZ,.055,.035,.38);
    box(rubber,side*(w-.16),.53,d-.15,.34,.42,.039);
   }
  } else if (bus) {
   for (let j=0;j<4;j++) box(j%2?accent:amber,edge,.71,f+1.1+j*(d-f-2.2)/3,.04,.076,.134);
   if (!traffic) for (let j=0;j<5;j++) box(rubber,side*(w*.46),top+.014,.8+j*.118,.37,.022,.035);
  } else if (van) {
   box(steel,edge,belt-.176,.49,.028,.034,1.11);
   box(rubber,edge+side*.016,belt-.152,.49,.028,.022,1.11);
  } else {
   box(amber,side*(w-.152),.63,d+.057,.132,.041,.027);
  }
 }
 mesh16(r.parts,'chrome12');
}

function streetWear34(e) {
 if (state.eco || state.quality<2 || saver31 || e.l<38 || !e.w || e.deck29 || e.bridge) return;
 const factor = (e.i*23%41)/41;
 const side = (e.i%2===0?1:-1);
 const start = 13+(e.l-28)*factor, offset = side*e.w*.59;
 const tones = [0x373838,0x363736,0x393a39,0x3b3b39];
 // Tapered repair bands avoid raised geometry and are purely visual.
 for (let row=0;row<9;row++) {
  const a=start+row*.26,b=a+.24;
  const width=.13+.34*Math.sin((row+1)*Math.PI/10);
  const shift=.07*Math.sin((row+e.i)*1.3);
  ribbon28(e,a,b,offset+shift-width,offset+shift+width,tones[(row+e.i)%tones.length],.082);
 }
}

function fasciaMarks34(c,id,accent,drawPanel) {
 const truck = state.k===2 && heavy17(), bus = state.k===1;
 const ev = [8,13,23].includes(id);
 const labels = truck ? ['AIR','PTO','RET'] : bus ? ['DOOR','AIR','FAN'] : ev ? ['ECO','CHG','FAN'] : ['HAZ','VENT','FOG'];
 // Each starter cab has a different instrument housing below the windscreen.
 if(id===0){
  drawPanel(62,163,408,45,12,'#434847');
  drawPanel(72,171,386,8,3,'#222a2a');
  drawPanel(224,188,88,6,2,'#8b9390');
 }else if(id===1){
  drawPanel(72,164,448,75,8,'#343e40');
  for(let n=0;n<4;n++){
   drawPanel(92+103*n,180,82,36,5,'#192528');
   drawPanel(102+103*n,186,57,4,2,n%2?'#e9b266':'#81c6a8');
  }
 }else if(id===2){
  drawPanel(82,157,412,104,13,'#394046');
  c.save();
  for(let n=0;n<2;n++){
   const x=191+184*n,y=205;
   c.fillStyle='#171f21';c.beginPath();c.arc(x,y,38,0,2*Math.PI);c.fill();
   c.strokeStyle='#dbd4ae';c.lineWidth=2;
   for(let t=0;t<9;t++){const a=(.8+t*.173)*Math.PI;c.beginPath();c.moveTo(x+26*Math.cos(a),y+26*Math.sin(a));c.lineTo(x+32*Math.cos(a),y+32*Math.sin(a));c.stroke()}
   c.fillStyle='#d9d6bd';c.font='bold 10px sans-serif';c.textAlign='center';c.fillText(n?'SECONDARY':'PRIMARY',x,y+14);
   c.strokeStyle='#db8649';c.beginPath();c.moveTo(x,y);c.lineTo(x+19,y-15);c.stroke();
  }
  c.restore();
 }
 const x0=truck?762:bus?698:733,y=truck?230:bus?168:197;
 c.save();
 for(let i=0;i<labels.length;i++){
  const x=x0+i*57;
  drawPanel(x,y,49,25,4,'#1c2325');
  drawPanel(x+3,y+3,43,3,2,accent);
  c.font='600 10px sans-serif';
  c.fillStyle='#e2e9e2';
  c.textAlign='center';
  c.fillText(labels[i],x+24,y+18);
 }
 c.restore();
}

;
// android34.js
// Android controls, road recovery and driver roadbook.
const tiltSamples34 = [];
let lastTilt34 = -Infinity;

function recordTilt34(value) {
 const now = performance.now();
 if (now - lastTilt34 > 650) tiltSamples34.length = 0;
 lastTilt34 = now;
 tiltSamples34.push(value);
 if (tiltSamples34.length > 21) tiltSamples34.shift();
}

function steeringTilt34(value, centre, dead, gain) {
 const delta = value - centre;
 return -Math.sign(delta) * Math.min(1, Math.max(0, Math.abs(delta) - dead) * gain);
}

let calibration34;
function tiltMenu34(message = '') {
 grid(L('Tilt calibration','टिल्ट मिलाउनुहोस्'),
  (message || L('Hold the phone level in landscape. After calibration, tilt each way to check steering.','फोन तेर्सो र समतल समात्नुहोस्। केन्द्र मिलाएपछि दुवैतिर ढल्काएर जाँच्नुहोस्।')) +
  '<output id="tilt34" class="readout34" aria-live="off">—</output>', [
  [L('Measure centre','केन्द्र नाप्नुहोस्'),'calibrate34()'],
  [L('Button steering','बटनबाट चलाउनुहोस्'),'state.gyro=0;tiltInput=0;inputMode();save();tiltMenu34()'],
  [L('Sensitivity & dead zone','संवेदनशीलता'),'controlMenu31()'],
  [L('Back','फर्कनुहोस्'),'return32()']
 ]);
 updateTiltReadout34(tiltInput);
}

function updateTiltReadout34(value) {
 if ($('dialog').hidden) return;
 const output = $('tilt34');
 if (!output) return;
 const label = Math.abs(value) < .025 ? L('Centre','केन्द्र') :
  (value > 0 ? L('Left','बायाँ') : L('Right','दायाँ')) + ' ' + Math.round(Math.abs(value) * 100) + '%';
 if (output.textContent !== label) output.textContent = label;
}

function calibrate34() {
 clearTimeout(calibration34);
 tiltSamples34.length = 0;
 tiltMenu34(L('Hold still for one second…','एक सेकेन्ड स्थिर राख्नुहोस्…'));
 calibration34 = setTimeout(() => {
  if ($('dialog').hidden || !$('tilt34')) return;
  const samples = tiltSamples34.slice().sort((a,b) => a-b);
  if (samples.length < 3 || samples.at(-1) - samples[0] > .065) {
   return tiltMenu34(L('No steady motion sample. Hold level and try again.','फोन स्थिर राखेर फेरि प्रयास गर्नुहोस्।'));
  }
  state.zero22 = samples[Math.floor(samples.length / 2)];
  state.gyro = 1;
  tiltInput = 0;
  inputMode();
  save();
  tiltMenu34(L('Centre saved. Tilt left and right to check.','केन्द्र मिल्यो। दुवैतर्फ ढल्काएर जाँच्नुहोस्।'));
 }, 1100);
}

function clearControls34() {
 keys = {};
 cruise = false;
 turn = tiltInput = padTurn = 0;
 padGas = padBrake = false;
 release9('gas');
 release9('brake');
 for (const id of ['gas','brake','clutch','left','right']) $(id).classList.remove('on');
 if (mode === 'yard' && yard32) yard32.keys = {};
}

function finiteDrive34(r) {
 return [r.x,r.s,r.yaw,r.v].every(Number.isFinite);
}

function safeRoad34(r, dt) {
 if (!r.network || !finiteDrive34(r)) return;
 r.safeTimer34 = (r.safeTimer34 || 0) - dt;
 if (r.safeTimer34 > 0) return;
 r.safeTimer34 = .85;
 const road = locate(r.x, -r.s);
 const edge = road.e;
 if (road.d > (edge.w || 6) * .65 || (edge.deck29 || 0) !== (r.deck29 || 0)) return;
 if (road.s < Math.min(9, edge.l*.24) || edge.l-road.s < Math.min(9, edge.l*.24)) return;
 if (!Number.isFinite(roadY28(edge,r.x,-r.s))) return;
 r.safe34 = [r.x,r.s,r.yaw,r.deck29 || 0,mapScale31];
}

function restoreRoad34(r, preferCheckpoint = false) {
 const saved = r.safe34;
 if (preferCheckpoint && Array.isArray(saved) && saved.length === 5 &&
     saved.every(Number.isFinite) && Math.abs(saved[0]) < 40000 && Math.abs(saved[1]) < 40000 &&
     [0,1,2].includes(saved[3]) && saved[4] === mapScale31) {
  const road = nearest28(saved[0], -saved[1], saved[3]);
  if ((typeof localRoad61!=="function"||localRoad61(r,road.e)) && road.d <= (road.e.w || 6) * .7 && (road.e.deck29 || 0) === saved[3]) {
   [r.x,r.s,r.yaw,r.deck29] = saved;
   return true;
  }
 }
 const lot = lots[r.goal] || lots[0];
 if (!Number.isFinite(r.x) || !Number.isFinite(r.s)) {
  r.x = lot.x;
  r.s = -lot.z;
  r.deck29 = 0;
 }
 const {e,s} = locate(r.x,-r.s);
 const t = clamp(s,Math.min(18,e.l*.43),Math.max(e.l*.57,e.l-18));
 const forward = Number.isFinite(r.yaw) && -sin(r.yaw)*e.dx-cos(r.yaw)*e.dz < 0 ? -1 : 1;
 const lane = forward * Math.min(3.5,(e.w || 6)*.43);
 r.x = e.x+t*e.dx+e.dz*lane;
 r.s = -(e.z+t*e.dz-e.dx*lane);
 r.deck29 = e.deck29 || 0;
 r.yaw = e.angle+(forward === 1 ? pi : 0);
 return false;
}

function recoverInvalid34(r) {
 if (finiteDrive34(r)) return false;
 if (r.network) restoreRoad34(r,true);
 else {
  r.s = clamp(Number.isFinite(r.s) ? r.s : 0,0,endpoint());
  r.x = X(r.s)-2.5;
  r.yaw = ang(r.s);
 }
 r.v = r.steer = r.yawRate = r.bounce = r.bounceSpeed = 0;
 r.rev = false;
 clearControls34();
 notice(L('Returned to a safe road position','सुरक्षित सडकमा फर्काइयो'));
 save();
 return true;
}

function hillClutch34(r, grade, speed, throttle, drive, dt) {
 if (lesson || state.assist33 || state.gears !== 2 || !r.engine || r.rev ||
     r.gear !== 1 || keys.clutch || keys.brake || padBrake || r.hand || grade < .04 ||
     speed > .62 || r.bite13 < .6 || !throttle) {
  r.lug34 = 0;
  return;
 }
 const load = grade * (7 + 1.5*load26(r));
 r.lug34 = drive < load*.84 ? (r.lug34 || 0) + dt : 0;
 if (r.lug34 < .75) return;
 r.engine = false;
 r.lug34 = 0;
 cruise = false;
 notice(L('Stalled on the hill. Brake, hold clutch, then restart.','उकालोमा इन्जिन बन्द भयो। ब्रेक र क्लच थिचेर फेरि सुरु गर्नुहोस्।'));
}

function playerGap34(a,r,dx,dz) {
 if (crossLevel29(a,r)) return Infinity;
 const x = r.x-a.x, z = -r.s-a.z;
 const along = x*dx+z*dz;
 const lane = Math.abs(x*dz-z*dx);
 const spec = car();
 if (along <= 0 || along > 60 || lane > (spec.w + (a.spec24.w || 2.2))*.5+.48) return Infinity;
 const projected = Math.max(0,-r.v*(sin(r.yaw)*dx+cos(r.yaw)*dz));
 return Math.max(0,along-(spec.l+a.spec24.l)*.5-2.4+projected*.65);
}

function roadbook34() {
 const active = mode === 'pause' && !!state.trip;
 const rows = active ? [
  [L('Trip report','यात्रा विवरण'),'report34()'],
  [L('Vehicle papers','सवारी कागजात'),'papers34()'],
  [L('Roadside support','बाटोमा सहायता'),'emergency31()'],
  [L('Tilt calibration','टिल्ट मिलाउनुहोस्'),'tiltMenu34()']
 ] : [
  [L('Departures & contracts','प्रस्थान र सम्झौता'),'schedule32()'],
  [L('Vehicle papers','सवारी कागजात'),'papers34()'],
  [L('Vehicle inspection','सवारी निरीक्षण'),'inspection34()'],
  [L('Valley journeys','उपत्यका यात्रा'),'journeys34()'],
  [L('Reverse parking','पछाडि पार्किङ'),'parking34()'],
  [L('Tilt calibration','टिल्ट मिलाउनुहोस्'),'tiltMenu34()'],
  [L('Horn & weather','हर्न र मौसम'),'conditions34()']
 ];
 grid(L('Roadbook','यात्रा पुस्तिका'),modelName(modelID())+' · '+scaleName31(),
  [...rows,[L('Back','फर्कनुहोस्'),'return32()']]);
}

function papers34() {
 const q = car(), id = modelID();
 grid(L('Vehicle papers','सवारी कागजात'),
  line(L('Vehicle','सवारी'),modelName(id))+
  line(L('Service','सेवा'),L(role24[id],serviceNames33[id]))+
  line(L('Length','लम्बाइ'),q.l+' m')+
  line(L('Ownership','स्वामित्व'),rentalFor41(state,id)?L('Rented','भाडामा'):owned()?L('Driver owned','चालकको'):L('Not owned','आफ्नो होइन'))+
  line(L('Licence','अनुमतिपत्र'),['Learner','Commercial','Mountain'][rank10()])+
  line(L('Completed shifts','सम्पन्न यात्रा'),state.done),
  [[L('Back','फर्कनुहोस्'),'return32()']]);
}

function inspection34() {
 const r = state.trip;
 const read = (v,suffix) => Number.isFinite(v) ? Math.round(v)+suffix : '—';
 grid(L('Vehicle inspection','सवारी निरीक्षण'),
  line(L('Fuel / charge','इन्धन / चार्ज'),read(r?.fuel,'%'))+
  line(L('Tyres','टायर'),read(r?.tyre,'%'))+
  line(L('Damage','क्षति'),read(r?.damage,'%'))+
  line(L('Temperature','तापक्रम'),read(r?.temp,'°C'))+
  line(L('Service history','मर्मत इतिहास'),state.serviceLog.length),
  [[L('Workshop','कार्यशाला'),'workshop()'],[L('Back','फर्कनुहोस्'),'return32()']]);
}

function report34() {
 const r = state.trip;
 if (!r) return return32();
 grid(L('Trip report','यात्रा विवरण'),
  line(L('Distance driven','चलाएको दूरी'),((r.distance34 || 0)/1000).toFixed(2)+' km')+
  line(L('Peak speed','अधिकतम गति'),Math.round(3.6*(r.peak34 || 0))+' km/h')+
  economyReport42(r)+line(L('Fines','जरिवाना'),money(r.fines || 0))+
  line(L('Destination','गन्तव्य'),r.network && lots[r.goal] ? stopName(r.goal) : routeName(endpoint())),
  [[L('Back','फर्कनुहोस्'),'return32()']]);
}

const tours34 = [[27,200],[7,15],[3,85],[36,120],[201,27],[0,20],[155,158]];
function journeys34() {
 if (state.trip) return busy32();
 const rows = tours34.map(([a,b]) =>
  [stopName(first27+a)+' → '+stopName(first27+b),'go27('+a+','+b+')']);
 grid(L('Valley journeys','उपत्यका यात्रा'),L('Choose a free drive through Kathmandu Valley.','काठमाडौं उपत्यकामा मार्ग छान्नुहोस्।'),
  [...rows,[L('Back','फर्कनुहोस्'),'return32()']]);
}

function parking34() {
 if (state.trip) return busy32();
 grid(L('Reverse parking','पछाडि पार्किङ'),L('Reverse the vehicle into the marked warehouse bay.','गोदामको चिन्हित ठाउँमा पछाडि सार्नुहोस्।'),[
  [L('Left approach','बायाँबाट'),'startYard32(1,0)'],
  [L('Right approach','दायाँबाट'),'startYard32(1,1)'],
  [L('Back','फर्कनुहोस्'),'return32()']
 ]);
}

function conditions34() {
 const weather = [L('Clear','सफा'),L('Rain','वर्षा'),L('Fog','कुहिरो'),L('Changeable','बदलिँदो'),L('Monsoon','मनसुन')];
 grid(L('Horn & weather','हर्न र मौसम'),L('The extra musical horn is an original melody for trucks.','ट्रकको थप धुन मौलिक हो।'),[
  [L('Season','ऋतु')+' · '+seasonName46(),'seasonMenu46()'],
  [L('Weather','मौसम')+' · '+weather[state.weather], 'state.weather=(state.weather+1)%5;save();conditions34()'],
  [L('Time','समय')+' · '+[L('Day','दिन'),L('Dusk','साँझ'),L('Night','रात'),L('Cycle','चक्र')][state.time], 'state.time=(state.time+1)%4;save();conditions34()'],
  ...(!state.trip&&mode==='menu'?[[L('Set next departure time','अर्को प्रस्थान समय')+' · '+formatTime39(scheduleHour39()),'chooseClock42()']]:[]),
  [L('Festival horn','सांगीतिक हर्न')+' · '+(state.horn34?L('On','चालु'):L('Off','बन्द')),
   'state.horn34=!state.horn34;save();conditions34()'],
  [L('Preview horn','हर्न सुन्नुहोस्'),'honk()'],
  [L('Back','फर्कनुहोस्'),'return32()']
 ]);
}

function festivalHorn34() {
 if (!state.horn34 || ![2,3,4,5,19,22].includes(modelID())) return false;
 if (ctx && state.audio && ctx.currentTime >= (ctx.horn23 || 0)) {
  ctx.horn23 = ctx.currentTime + 1.8;
  const notes = [0,5,9,7,2,7,10,9,5,0];
  notes.forEach((step,i) => setTimeout(() => {
   if (!state.audio || document.hidden || !['drive','menu'].includes(mode)) return;
   const hz = 190*2**(step/12);
   tone(hz,i===notes.length-1?.3:.135,.036,'sawtooth');
   tone(hz*1.5,.135,.02,'triangle');
  },i*147));
 }
 return true;
}


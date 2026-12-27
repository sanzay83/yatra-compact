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

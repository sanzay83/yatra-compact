// Offline road network. Map coordinates use 85.32 E, 27.705 N as the origin.
// Preserve the original 30 lot IDs and the first 200 Valley IDs.
const first27=lots.length,base27=junctions.length,oldRoads27=roads.length
const east28=balanced31?5600:short30?4000:14000,stamp28=p=>Math.floor(p/200),key28=(i,j)=>i*2048+j,tiles28=new Map()
const lotAt28=new Map(lots.map((l,i)=>[l.id,i])),near28=new Map()
const districts27={K:['Kathmandu','काठमाडौं'],L:['Lalitpur','ललितपुर'],B:['Bhaktapur','भक्तपुर']}
const heritage27=[3,36,85,100,120,155,158],site28=[...heritage27,7,15,172,200,201,202,171,137]
function bucket28(x,z){
 const i=stamp28(x),j=stamp28(z),k=key28(i,j)
 if(!tiles28.has(k))tiles28.set(k,{i,j,es:[],ps:[],st:[],water:[]})
 return tiles28.get(k)
}
function index28(e){
 for(let i=stamp28(min(e.x,e.x+e.dx*e.l));i<=stamp28(max(e.x,e.x+e.dx*e.l));i++)
 for(let j=stamp28(min(e.z,e.z+e.dz*e.l));j<=stamp28(max(e.z,e.z+e.dz*e.l));j++){
 const k=key28(i,j);if(!near28.has(k))near28.set(k,[])
 near28.get(k).push(e)
 }
}
const smallCells30=new Map()
function local28(x,z,r=1){
 const entry=r===1?key28(stamp28(x),stamp28(z)):null
 if(entry!=null&&smallCells30.has(entry))return smallCells30.get(entry)
 const rows=new Set(),u=stamp28(x),v=stamp28(z)
 for(let i=u-r;i<=u+r;i++)for(let j=v-r;j<=v+r;j++){
 let a=near28.get(key28(i,j));if(a)for(let e of a)rows.add(e)
 }
 if(entry!=null&&rows.size){if(smallCells30.size>=80)smallCells30.delete(smallCells30.keys().next().value);smallCells30.set(entry,rows)}
 return rows
}
function nearest28(x,z,level=null){
 let best=Infinity,res=null
 function scan(list){
 for(const e of list){
 if(level!=null&&(e.deck29||0)!==level)continue
 const s=clamp((x-e.x)*e.dx+(z-e.z)*e.dz,0,e.l),u=e.x+s*e.dx,v=e.z+s*e.dz,d=(u-x)**2+(v-z)**2
 if(d<best){best=d;res={e,s,u,v}}
 }}
 scan(local28(x,z))
 if(best>40000&&level)return nearest28(x,z)
 if(best>40000)scan(roads)
 res.d=sqrt(best);return res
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
function link28(a,b,rank,street,bridge,deck29=0){
 const [x,z]=junctions[a],[u,v]=junctions[b],l=Math.hypot(u-x,v-z)
 const ring27=rank===5||ringSet28.has([a-base27,b-base27].sort((a,b)=>a-b).join('/'))
 const w=ring27&&rank>1?8.4:[4.15,4.8,5.8,6.7,7.6,8.4][rank]
 const e={a,b,x,z,l,deck29,dx:(u-x)/l,dz:(v-z)/l,angle:Math.atan2(u-x,v-z),i:roads.length,ring27,narrow:w<5,ridge:false,mud:false,w,rank,street,bridge}
 roads.push(e);paths8[a].push([b,e]);paths8[b].push([a,e]);index28(e);bucket28((x+u)/2,(z+v)/2).es.push(e)
}
for(let [a,b,w,s,r,level] of ways28)link28(a+base27,b+base27,w,s,r,level)
{
 const [x,z]=junctions[lots[first27+105].id]
 let a=45
 for(let i=1;i<=12;i++){
 const b=i===12?lots[first27+105].id:junctions.length
 if(i<12){junctions.push([1000+(x-1000)*i/12,430+(z-430)*i/12]);paths8.push([])}
 link28(a,b,3,0,0);a=b
 }
}
for(let i=base27;i<junctions.length;i++)bucket28(...junctions[i]).ps.push(i)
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
 if(full&&scale<.046&&e.rank<2)continue
 let x=X(e.x),y=Z(e.z),pad=e.l*scale+3
 if(x< -pad||x>w+pad||y< -pad||y>h+pad)continue
 groups[e.i===tr.closed?4:e.ring27?3:e.rank<=1?0:e.rank<=3?1:2].push(e)
 }
 c.strokeStyle='#2883a5';c.lineWidth=clamp(scale*16,2,9);c.beginPath()
 if(big||tr.x>1160)for(let [x,z,u,v] of river28){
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

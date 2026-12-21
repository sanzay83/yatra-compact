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

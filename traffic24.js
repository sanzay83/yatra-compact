// Build a parked copy through exactly the same builder as the showroom.
// Only immutable render data is shared between traffic instances.
let generating24=false
window.lightFleet24=()=>generating24
const tire24=new T.CylinderGeometry(.5,.5,1,10),ball24=new T.SphereGeometry(.5,6,4),torus24=new T.TorusGeometry(1,.072,4,16)
const cache24=new Map(),groups24=[[0,11,14,13,12,16,21,20,23],[1,8,9,15,18,7],[2,3,22,4,6,10,17,19]]
function prototype24(id){
 if(cache24.has(id))return cache24.get(id)
 const saved=[state.k,state.variant,details11,rig16,running9,seed],holder=new T.Group()
 try{
  generating24=true;state.k=catalogue[id][2];state.variant=id;details11=holder
  running9=id<3?null:make9(id)
  if(running9)running9.g.removeFromParent()
  rebuild16(true)
  const r=rig16
  for(let dev of r.devices)dev.panel.userData.leaf.visible=false
  for(let ob of [r.hatch,r.well19,r.step19,...(r.motors22||[])])if(ob)ob.visible=false
  if(running9)holder.add(running9.cargo)
  const q=car(),f=-q.l*.5,head=seat21(q)
  bead12(0x945f44,head[0],head[1],head[2],.216,.265,.216)
  bead12(0x242125,head[0],head[1]+.082,head[2],.234,.146,.24)
  bead12(0x3b5673,head[0],head[1]-.334,head[2]+.06,.44,.49,.258)
  mesh16(holder)
  holder.updateMatrixWorld(true)
  const root=new T.Group(),spins=new Map(),sliding=new Set()
  if(state.k===1)for(const dev of r.devices)if(dev.a<0)dev.panel.traverse(o=>sliding.add(o))
  for(const roller of r.rollers){
   const axis=new T.Group()
   axis.userData.radius=roller.R
   axis.position.setFromMatrixPosition(roller.wheel.matrixWorld)
   roller.wheel.traverse(o=>spins.set(o,axis));root.add(axis)
  }
  holder.traverseVisible(o=>{
   if(!o.isMesh)return
   const m=new T.Mesh(o.geometry,o.material===mat?trafficMat18:o.material)
   m.matrix.copy(o.matrixWorld);m.matrixAutoUpdate=false
   if(sliding.has(o))m.userData.stopZ=m.matrix.elements[14]
   if(m.geometry.attributes.color&&m.geometry.attributes.normal&&!m.geometry.index&&m.geometry.type==='BufferGeometry')pack13(m)
   const axis=spins.get(o)
   if(axis){
    const p=axis.position;m.matrix.premultiply(new T.Matrix4().makeTranslation(-p.x,-p.y,-p.z));axis.add(m)
   }else root.add(m)
  })
  cache24.set(id,root);return root
 }finally{
  generating24=false
  ;[state.k,state.variant,details11,rig16,running9,seed]=saved
 }
}
function assign24(a,i,k){
 const ids=groups24[k]
 a.model24=i===0&&a.e?20:ids[Math.floor(i/3)%ids.length]
 a.spec24=variantSpecs[a.model24]
}
function show24(a){
 if(!a.m.visible)return
 if(a.drawn24){
  const t=tr.clock||0,dt=clamp(t-(a.prev24??t),0,.1)
  a.prev24=t
  if(a.slides26?.length){
   a.open26=(a.open26||0)+clamp((a.park10&&a.wait>.9&&abs(a.speed||0)<.22?1:0)-(a.open26||0),-dt*2,dt*2)
   for(const p of a.slides26){p.matrix.elements[14]=p.userData.stopZ+1.12*a.open26;p.matrixWorldNeedsUpdate=true}
  }
  for(const wheel of a.turners24)wheel.rotation.x-=(a.speed??a.v??0)*dt/wheel.userData.radius
  return
 }
 const source=prototype24(a.model24)
 const keep=new Set([...(a.led||[]).flat(),...(a.bulbs17||[]),...ambulance9,...police15])
 for(const ob of [...a.m.children])if(!keep.has(ob))a.m.remove(ob)
 const q=a.spec24
 if(a.led)a.led.forEach((pair,j)=>pair.forEach((lamp,b)=>{
  lamp.position.set((j?1:-1)*q.w*.38,min(q.h*.55,.88)+b*.162,q.l*.5+.146)
  lamp.scale.set(.235,.111,.054)
 }))
 for(const ob of a.bulbs17||[]){ob.position.z=-q.l*.5-.16;ob.position.y=min(.92,q.h*.39)}
 const clone=source.clone();a.m.add(clone);a.turners24=clone.children.filter(o=>o.userData.radius);a.slides26=clone.children.filter(o=>o.userData.stopZ!=null);a.drawn24=true
}
function gate24(a,dir){
 if(!roadKind||lesson)return Infinity
 let c=crossing(a.s),gap=(c-a.s)*dir
 if(gap<0||gap>85)return Infinity
 const phase=(tr.clock+Math.floor(c/127))%22
 const d=gap-a.spec24.l*.5-3.4
 if(phase>=9&&phase<19||d< -1.2)return Infinity
 if(phase>=19&&d<(a.speed||a.v||0)**2/10+1)return Infinity
 return max(0,d)
}
function approach24(d,brake=4){return min(sqrt(2*brake*d),d*1.45)}
function lamps24(a,node,dist,e){
 if(!signals9.includes(node)||dist>75)return Infinity
 let colour=phase21(node,e),gap=dist-14.95-a.spec24.l*.5
 if(colour===0||gap< -1.1||colour===1&&gap<a.speed*a.speed/10+1)return Infinity
 return max(0,gap)
}
for(const [j,a] of traffic.entries())assign24(a,j,j%3)
for(const [j,a] of followers.entries())assign24(a,j+6,a.k)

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

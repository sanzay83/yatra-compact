// Active road users in both networks. Simulate each vehicle once and choose
// a rendering level independently of signals, braking and collision detection.
const streetStats61={traffic:0,vehicles:0,walkers:0,animals:0,batches:0}
const maxCars61=68
function trafficLimit61(){
 const d=modeDensity52(state,tr,lesson)
 if(!d)return 0
 const peak=Math.round(pressure31(tr)*7*trafficFactor39())
 return Math.min(maxCars61,[0,27,47,61][d]+peak-(state.eco?6:0))
}
function nearbyTarget61(){
 const d=modeDensity52(state,tr,lesson)
 if(!d)return 0
 const busy=!regional61(tr)&&school28()&&schoolZone28(tr.x,-tr.s)&&!saver31
 return Math.min(36,(state.eco||saver31?[0,8,14,21]:[0,11,21,30])[d]+(busy?3:0)+Math.round(pressure31(tr)*5))
}
function hash61(seed){
 seed=Math.imul(seed^(seed>>>16),0x7feb352d)
 seed=Math.imul(seed^(seed>>>15),0x846ca68b)
 return ((seed^(seed>>>16))>>>0)/4294967296
}
// Place a finite pool across the selected network. Candidate spacing uses
// real lane centres, so opposing flows can share a section without overlapping.
function seedCars61(){
 const open=regional61(tr),pool=[],far=[],goal=nearbyTarget61()
 const range=open?roads.slice(0,oldRoads27):roads.slice(oldRoads27)
 let serial=0
 for(const e of range){
  if(e.retired61||e.i===tr.closed||e.deck29||e.l<43)continue
  const station=clamp((tr.x-e.x)*e.dx+(-tr.s-e.z)*e.dz,0,e.l)
  const close=Math.hypot(e.x+station*e.dx-tr.x,e.z+station*e.dz+tr.s)<250
  if(!close&&!open&&far.length>450&&hash61(e.i)>.025)continue
  for(const sign of [-1,1]){
   const offset=sign*(e.narrow?2.15:e.w>=7.5?e.w*.735:3.45)
   for(let s=21+hash61(5*e.i+sign)*min(17,e.l-42);s<e.l-20;s+=close?29:80){
    const x=e.x+s*e.dx+e.dz*offset,z=e.z+s*e.dz-e.dx*offset
    const d=Math.hypot(x-tr.x,z+tr.s)
    if(d<28||d>212&&d<280)continue
    const score=hash61(++serial+e.i*17)
    if(d<=212){
     const forward=-(x-tr.x)*sin(tr.yaw)-(z+tr.s)*cos(tr.yaw)
     pool.push({e,s,x,z,sign,score:score*85+d*.48-(forward>0?18:0)})
    }else if(far.length<450||score<.12)far.push({e,s,x,z,sign,score})
   }
  }
 }
 pool.sort((a,b)=>a.score-b.score);far.sort((a,b)=>a.score-b.score)
 const placed=[],limit=trafficLimit61()
 function take(list,n){
  for(const p of list){
   if(placed.length>=n)break
   if(placed.some(a=>{
    const d2=(a.x-p.x)**2+(a.z-p.z)**2
    return d2<(a.e===p.e&&a.sign!==p.sign?14:18*18)
   }))continue
   const a=shuttles[placed.length]
   Object.assign(a,{e:p.e,sign:p.sign,u:p.s/p.e.l,speed:4+3*hash61(p.e.i+placed.length),
    lane:0,wait:0,path:null,next:null,park10:false,junction11:null,pass:0,brake:false,
    served10:false,fuel15:null,blink:0,turn15:0,prev24:tr.clock,school28:false})
   if(a.base28!=null&&a.model24!==a.base28){a.model24=a.base28;a.spec24=variantSpecs[a.model24];a.drawn24=false}
   resetFilter45(a);position8(a);placed.push(p)
  }
 }
 take(pool,goal);take(far,shuttles.length)
 for(let i=0;i<shuttles.length;i++){
  const a=shuttles[i];a.available61=i<placed.length;a.active=a.available61&&i<limit
  if(!a.active)a.m.visible=false
 }
 tr.crowd23=0
}
const batches61=new Map(),matrix61=new T.Matrix4(),tmp61=new T.Object3D(),tint61=new T.Color()
let streetRoot61=null
function add61(name,geometry,material,matrix,tint=0xffffff){
 let group=batches61.get(name)
 if(!group){
  group=new T.InstancedMesh(geometry,material,160)
  group.name='Yatra '+name;group.count=0;group.frustumCulled=false
  group.instanceMatrix.setUsage(T.DynamicDrawUsage)
  group.receiveShadow=true;streetRoot61.add(group);batches61.set(name,group)
 }
 const i=group.count++
 group.setMatrixAt(i,matrix);group.setColorAt(i,tint61.set(tint))
}
let nextModel62=-1
function beginStreet61(){
 // Spend at most one new medium-distance prototype per frame. The closest
 // traffic gets its full geometry immediately. Movement and lamps never wait.
 nextModel62=-1
 let closest=Infinity
 for(const a of shuttles){
  if(!a.active||a.drawn24||a.bike45||cache24.has(a.model24))continue
  const d=(a.x-tr.x)**2+(a.z+tr.s)**2
  if(d<closest){nextModel62=a.model24;closest=d}
 }
 if(!streetRoot61){streetRoot61=new T.Group();streetRoot61.name='Street life';town8.add(streetRoot61)}
 for(const b of batches61.values())b.count=0
 Object.assign(streetStats61,{vehicles:0,traffic:0,batches:0,walkers:0,animals:0})
}
function flushStreet61(){
 if(!isWorld()||!streetRoot61)return
 for(const a of locals61.values())if(a.o.visible)drawLocal61(a)
 for(const b of batches61.values()){
  b.visible=!!b.count
  if(!b.visible)continue
  streetStats61.batches++
  b.instanceMatrix.needsUpdate=true;b.instanceColor.needsUpdate=true
 }
}
const shades61=[0xffffff,0xaacbd1,0xd6a375,0x9cbb92,0x7399be,0xd28578,0xded4be]
const glowMat61=new T.MeshBasicMaterial({toneMapped:false})
const shadowPlane61=new T.PlaneGeometry(1,1)
function footprint61(matrix,w,d){
 tmp61.position.set(0,.045,0);tmp61.rotation.set(-pi/2,0,0);tmp61.scale.set(w,d,1);tmp61.updateMatrix()
 add61('contact',shadowPlane61,tyreShadow18,matrix61.multiplyMatrices(matrix,tmp61.matrix))
}
function renderCar61(a,d){
 if(!a.m.visible)return
 streetStats61.traffic++
 const cut=state.eco||saver31?36:perfTier42()===2?44:state.quality===3?86:63
 const pending=d>21&&!a.bike45&&!a.drawn24&&a.model24!==nextModel62&&!cache24.has(a.model24)
 const far=(pending||d>(a.bike45?32:cut)+(a.far61?-6:6))&&a!==shuttles[0]&&!a.park10
 // Preserve the full nearby garage model and its working doors and wheels.
 // Distant cars draw a shared class body plus instanced lamps and shadows.
 if(!far){
  if(a.far61){for(const m of a.m.children)m.visible=true;a.prev24=tr.clock}
  a.far61=false;show24(a);return
 }
 a.far61=true
 for(const m of a.m.children)m.visible=false
 const k=a.k,q=a.spec24,base=specs[k]
 if(a.bike45){
  const geo=model61('two-wheel',p=>{
   const bike=a.m.children[0]
   for(const mesh of bike.children){
    if(!mesh.isMesh)continue
    const {x,y,z}=mesh.position,s=mesh.scale,r=mesh.rotation
    p(mesh.geometry,mesh.material.color,x,y,z,s.x,s.y,s.z,r.z,r.x,r.y)
   }
   for(const z of [-.73,.73]){
    p(tube61,0x242428,0,.32,z,.72,.13,.72,pi/2)
    p(tube61,0x999b9d,0,.32,z,.36,.159,.36,pi/2)
   }
  })
  a.m.updateMatrix()
  add61('two-wheel',geo,localMaterial61,a.m.matrix,shades61[(a.trafficOrder36||0)%shades61.length])
  footprint61(a.m.matrix,.93,2.44);streetStats61.vehicles++
  return
 }
 const style=k===2?(a.model24===4?9:[5,10,22].includes(a.model24)?10:8):k===1?4:0
 const body=trafficCache18[style]?.[0]||trafficCache18.find((b,i)=>b&&Math.floor(i/4)===k)[0]
 a.m.updateMatrix()
 tmp61.rotation.set(0,0,0);tmp61.position.set(0,0,0);tmp61.scale.set(q.w/base.w,q.h/base.h,q.l/base.l);tmp61.updateMatrix()
 add61('traffic '+body.geometry.id,body.geometry,trafficMat18,matrix61.multiplyMatrices(a.m.matrix,tmp61.matrix),shades61[a.model24%shades61.length])
 footprint61(a.m.matrix,q.w*1.38,q.l*1.22)
 streetStats61.vehicles++
}
function distantLamps61(a,t){
 if(!a.far61||!a.m.visible)return
 const q=a.spec24,flash=a.hitFlash39>tr.clock,blink=a.turn15||a.blink
 function lamp(x,y,z,col){
  tmp61.position.set(x,y,z);tmp61.rotation.set(0,0,0);tmp61.scale.set(.31,.17,.09);tmp61.updateMatrix()
  add61('lamp',cube,glowMat61,matrix61.multiplyMatrices(a.m.matrix,tmp61.matrix),col)
 }
 for(const side of [-1,1]){
  if(a.bike45&&side<0)continue
  if(a.brake)lamp(q.w*.38*side,q.h*.32,q.l*.5+.13,0xff3030)
  if(t%800<400&&(flash||blink===side))lamp(q.w*.38*side,q.h*.32+.2,q.l*.5+.13,0xffb628)
  if(a.flash17>tr.clock&&t%400<220||sky.material.uniforms.darkness.value>.4)lamp(q.w*.38*side,q.h*.33,-q.l*.5-.14,0xfff7dc)
 }
}

// Rigged street models. Bake small indexed primitives into one geometry per
// moving part. Arms and shins share their own batch across every outfit.
const models61=new Map()
const localMaterial61=new T.MeshLambertMaterial({vertexColors:true})
const sphere61=new T.SphereGeometry(.5,8,6),tube61=new T.CylinderGeometry(.48,.42,1,9),flare61=new T.CylinderGeometry(.38,.50,1,10)
function model61(key,fn){
 if(models61.has(key))return models61.get(key)
 const pos=[],nrm=[],rgb=[],idx=[]
 const v=new V(),m=new T.Matrix4(),n=new T.Matrix3(),c=new T.Color(),s=new V(),rot=new T.Euler()
 function part(g,col,x,y,z,w,h,d,rz=0,rx=0,ry=0){
  const start=pos.length/3,attr=g.attributes;c.set(col)
  m.makeRotationFromEuler(rot.set(rx,ry,rz)).scale(s.set(w,h,d)).setPosition(x,y,z)
  n.getNormalMatrix(m)
  for(let i=0;i<attr.position.count;i++){
   v.fromBufferAttribute(attr.position,i).applyMatrix4(m);pos.push(v.x,v.y,v.z)
   v.fromBufferAttribute(attr.normal,i).applyNormalMatrix(n);nrm.push(v.x,v.y,v.z)
   rgb.push(c.r,c.g,c.b)
  }
  for(const i of g.index.array)idx.push(start+i)
 }
 fn(part)
 const g=new T.BufferGeometry()
 for(const [a,data] of [['position',pos],['normal',nrm],['color',rgb]])g.setAttribute(a,new T.Float32BufferAttribute(data,3))
 g.setIndex(idx);g.computeBoundingSphere();models61.set(key,g)
 return g
}
const outfits61=[0xa33836,0x168080,0xc17a26,0x395882,0x742d61,0x43464d]
const trims61=[0xffc24b,0xf9a895,0x8c2820,0xbbb9af,0x70c9c4,0xe5d9bf]
const skin61=0xb77851,hair61=0x291d19,shoe61=0x302824
function clothes61(style){
 return model61('shirt'+style,p=>{
  const cloth=outfits61[style],trim=trims61[style],kurta=style%2===0
  p(tube61,cloth,0,1.073,0,.428,.53,.29)
  p(sphere61,cloth,0,1.296,0,.465,.192,.305)
  p(tube61,skin61,0,1.381,0,.133,.164,.139)
  if(kurta){
   p(flare61,cloth,0,.821,0,.465,.39,.34)
   p(flare61,trim,0,.638,0,.475,.031,.35)
   p(sphere61,trim,0,1.337,.022,.423,.141,.328)
   p(cube,trim,.042,1.113,.15,.111,.556,.034,-.49)
   p(cube,trim,-.149,1.045,-.142,.1,.72,.038,-.092)
   for(const y of [.768,.807])p(cube,0xf0bb65,-.099,y,.165,.088,.013,.022)
  }else{
   p(tube61,0x2b3541,0,.881,0,.398,.125,.31)
   p(tube61,shoe61,0,.95,0,.411,.065,.307)
   for(const x of [-1,1]){
    p(cube,trim,x*.064,1.298,.14,.056,.17,.048,-x*.54)
    p(cube,cloth,x*.168,1.231,-.073,.05,.29,.16,-x*.19)
   }
   for(const y of [.99,1.06,1.13,1.2])p(sphere61,0xddd4b5,0,y,.142,.017,.017,.017)
   if(style===3){
    p(sphere61,0x613c27,0,1.127,-.19,.38,.475,.24)
    p(cube,0x835036,0,1.034,-.294,.249,.136,.052)
    for(const side of [-1,1])p(cube,0x472821,side*.14,1.192,.121,.047,.341,.06,side*.16)
   }else{
    p(cube,0x382b25,0,1.145,.154,.046,.52,.025,-.695)
    p(cube,0x80563a,-.17,.93,.09,.137,.21,.202,-.16)
   }
  }
 })
}
function face61(style){
 return model61('face'+style,p=>{
  p(sphere61,skin61,0,.10,0,.254,.327,.267)
  p(sphere61,hair61,0,.181,-.027,.276,.204,.277)
  p(sphere61,skin61,0,.082,.126,.043,.057,.052)
  for(const side of [-1,1]){
   p(sphere61,skin61,side*.121,.094,0,.047,.084,.042)
   p(sphere61,0x211914,side*.049,.115,.118,.023,.015,.016)
   p(cube,hair61,side*.05,.144,.116,.048,.01,.014,side*.14)
  }
  p(cube,0x7a3f37,0,.034,.119,.058,.011,.014)
  if(style%2===0){
   p(sphere61,hair61,0,.121,-.145,.186,.19,.15)
   p(sphere61,0xd83724,0,.149,.133,.017,.017,.013)
   for(const s of [-1,1])p(sphere61,0xffce69,.134*s,.053,.015,.024,.04,.024)
   if(style===4)p(tube61,hair61,0,-.014,-.159,.083,.213,.081,0,.15)
  }else if(style!==3){
   const fabric=style===5?0x312d32:0x963648
   p(tube61,fabric,0,.25,0,.308,.163,.297,.11)
   if(style===1){
    for(let j=0;j<12;j++){
     const a=j*pi/6
     p(cube,j%2?0xedaf6e:0xd7d3bb,.134*sin(a),.246+.014*sin(a),.132*cos(a),.042,.05,.025,pi/4,0,a)
    }
   }
  }
 })
}
const animalPalette61=[0xae6c37,0xe0c49b,0xece3ca]
function animalBody61(kind){
 return model61('animal'+kind,p=>{
  const cow=kind===1,goat=kind===2,fur=animalPalette61[kind]
  p(sphere61,fur,0,.91,0,cow?.78:.60,cow?.83:.65,1.59)
  p(sphere61,fur,0,.926,.467,cow?.735:.58,cow?.78:.67,.75)
  
  if(cow){
   p(sphere61,fur,0,1.30,.39,.49,.272,.51)
   p(sphere61,0x88543d,-.342,1.015,-.205,.123,.42,.597)
   p(sphere61,0x915d46,.328,1.043,.232,.126,.413,.408)
   p(sphere61,0xedd7b1,0,.714,.673,.24,.53,.18)
  }else if(goat){
   for(const s of [-1,1])p(sphere61,0x7c6554,.226*s,.957,.14,.167,.477,.658)
  }else{
   p(sphere61,0xe7d3b8,0,.822,.694,.34,.593,.37)
   p(sphere61,0x794632,0,1.125,-.06,.47,.279,1.12)
  }

 })
}
function animalHead61(kind){
 return model61('muzzle'+kind,p=>{
  const fur=animalPalette61[kind],cow=kind===1,dog=kind===0
  p(sphere61,fur,0,.012,.101,cow?.511:.44,cow?.601:.47,.561)
  p(sphere61,cow?0xc19278:fur,0,-.118,.381,cow?.41:.292,cow?.269:.203,.365)
  p(sphere61,0x3a2923,0,-.093,.524,cow?.31:.22,.108,.115)
  for(const side of [-1,1]){
   p(sphere61,0x211c1b,side*.151,.063,.272,.048,.059,.061)
   p(sphere61,fur,side*.269,.14,.08,.254,.089,.167,side*(dog?1.1:-.36))
   if(!dog){
    p(tube61,0x765a3e,side*.143,.256,.04,.103,.202,.094,-side*.38,-.28)
    p(tube61,0x3c322c,side*.192,.393,-.018,.046,.177,.052,-side*.18,-.46)
   }
  }
  if(kind===2)p(flare61,0x46382e,0,-.257,.287,.124,.219,.132)
 })
}
function piece61(name,geo,root,x,y,z,rx=0,ry=0,rz=0,tint=0xffffff){
 tmp61.position.set(x,y,z);tmp61.rotation.set(rx,ry,rz,'YXZ');tmp61.scale.set(1,1,1);tmp61.updateMatrix()
 add61(name,geo,localMaterial61,matrix61.multiplyMatrices(root,tmp61.matrix),tint)
}
function drawLocal61(a){
 const {o,style,seed,animal,pace,phase,look}=a
 o.updateMatrix()
 const root=o.matrix,t=tr.clock
 if(animal){
  streetStats61.animals++
  const fur=a.tint
  piece61('body'+style,animalBody61(style),root,0,0,0,0,0,0,fur)
  const neck=model61('neck'+style,p=>{
   const cow=style===1
   p(tube61,animalPalette61[style],0,.295,0,cow?.46:.345,.85,cow?.45:.35)
   p(tube61,style===0?0x347e87:0xb73e33,0,.421,0,cow?.49:.37,.064,cow?.461:.363)
   p(sphere61,0xd19a32,0,.406,cow?.245:.186,.069,.092,.079)
  })
  const nod=.54+a.lower,reach=.56*sin(nod)
  piece61('neck'+style,neck,root,0,.957,.53,nod,look,0,fur)
  piece61('head'+style,animalHead61(style),root,reach*sin(look),.957+.56*cos(nod),.53+reach*cos(look),a.lower*.7,look,0,fur)
  const leg=model61('animal leg',p=>{
   p(tube61,0xe7dbbd,0,-.182,0,.171,.414,.169)
   p(tube61,0xcbb999,0,-.518,.008,.119,.314,.113,0,-.065)
   p(sphere61,shoe61,0,-.683,.048,.157,.137,.223)
  })
  for(const side of [-1,1])for(const end of [-1,1]){
   const stride=sin(phase+.27*end)*pace*side*end
   piece61('legs',leg,root,side*.191,.748+.036*max(0,stride),end*.493,stride*.47,0,0,fur)
  }
  const tail=model61('tail'+style,p=>{
   const length=[.51,.72,.25][style]
   p(tube61,animalPalette61[style],0,-length/2,0,.074,length,.088)
   p(sphere61,style?hair61:0xe0c18b,0,-length,0,.111,.179,.103)
  })
  piece61('tail'+style,tail,root,0,1.122,-.635,style===1?.236:1.96,0,sin(seed+t*(style?2.6:7.1))*(style?.28:.66),fur)
  footprint61(root,1.02,1.92)
  return
 }
 streetStats61.walkers++
 const bob=pace*(1-cos(phase*2))*.016,sway=.029*sin(phase)*pace
 piece61('outfit'+style,clothes61(style),root,sway,bob,0,0,-.091*pace*sin(phase),0,a.tint)
 piece61('face'+style,face61(style),root,sway,1.44+bob,0,.032*sin(t*2.1+seed),look,.045*look,a.tint)
 const thigh=model61('upper leg',p=>p(tube61,0x343643,0,-.201,0,.156,.431,.172))
 const shin=model61('lower leg',p=>{
  p(tube61,0x343643,0,-.181,0,.127,.377,.134)
  p(sphere61,shoe61,0,-.361,.048,.146,.134,.262)
  p(cube,0x645347,0,-.409,.052,.127,.026,.215)
 })
 const arm=model61('arm'+style,p=>{
  p(tube61,outfits61[style],0,-.132,0,.13,.3,.14)
  p(sphere61,outfits61[style],0,0,0,.132,.136,.146)
  p(tube61,skin61,0,-.383,.051,.095,.271,.094,0,-.39)
  p(sphere61,skin61,0,-.53,.115,.089,.13,.095)
 })
 for(let j=0;j<2;j++){
  const side=j?1:-1,swing=pace*sin(phase)*side
  const bend=pace*max(0,-side*cos(phase))*.59
  const hip=o.children[j].rotation.x,elbow=o.children[j+2].rotation.x
  piece61('thigh',thigh,root,.091*side,.82+bob,0,hip,0,0,a.tint)
  piece61('shin',shin,root,.091*side,.82+bob-.40*cos(hip),-.40*sin(hip),hip+bend,0,0,a.tint)
  piece61('arms'+style,arm,root,.216*side+sway,1.266+bob,-.034*swing,elbow,0,.08*side,a.tint)
 }
 footprint61(root,.86,.61)
}

// Rescan at cell changes or after travelling 12 m, never once per simulation
// tick. A stable road/side/segment key keeps each gait and reaction continuous.
const locals61=new Map(),freeRoots61=[]
let scan61=null
function retireLocal61(key,a){
 a.o.removeFromParent();a.o.visible=false;freeRoots61.push(a.o)
 actorReaction39.delete(a.o);pedestrianScenes40.delete(a.o);locals61.delete(key)
}
function clearLocals61(){
 for(const [k,a] of locals61)retireLocal61(k,a)
 scan61=null
 for(const group of batches61.values()){group.count=0;group.visible=false}
}
function spawnLocal61(path){
 const seed=path.seed,animal=path.animal
 const o=freeRoots61.pop()||new T.Group()
 if(!o.children.length)for(const side of [-1,1,-1,1])group16(o,.1*side,o.children.length<2?.82:1.266,0)
 o.visible=true;o.rotation.set(0,0,0);delete o.userData.reaction39
 const style=animal?seed%3:seed%6
 if(animal){
  const scale=[[.43,.42,.453],[.948,.922,1.065],[.513,.52,.579]][style]
  o.scale.set(...scale).multiplyScalar(.92+hash61(seed+15)*.14)
 }else o.scale.setScalar(.91+hash61(seed+711)*.17)
 o.name=animal?['Dog','Cattle','Goat'][style]:'Walker'
 streetRoot61.add(o)
 const a={...path,o,style,radius:animal?[.35,.77,.46][style]:.34,phase:seed%13,clock:tr.clock,first:true,
  pace:0,look:0,lower:0,retreat:0,sideStep:0,tint:(animal?[0xffefde,0xc7b3a9,0xffffff,0x907b70]:[0xffffff,0xffe9df,0xc8dcf4,0xd9af95,0xebdbbf])[(seed>>3)%(animal?4:5)]}
 locals61.set(path.key,a)
 return a
}
function validPath61(open,e,side,s,k,r){
 const x=e.x+s*e.dx+side*k*e.dz,z=e.z+s*e.dz-side*k*e.dx
 if(open){
  if(lake8(x,z)||water19(x,z)||ravine15(x,z)>.01||abs(x)<34&&abs(z)<34)return false
  if(blockers.some(b=>abs(b.x-x)<b.w+r&&abs(b.z-z)<b.d+r))return false
  const near=locate(x,z)
  if(near.e!==e&&near.d<crossingWidth47(near.e)+r)return false
  if(people19.some(a=>a.kind!=='walk'&&abs(a.x-x)<.85&&abs(a.z-z)<.85))return false
 }else{
  const c=active28.get(key28(stamp28(x),stamp28(z)))
  if(!c||inBay30(c,x,z,r)||!vergeFree29(x,z,r)||!sidewalkSafe52(c,x,z))return false
  for(const b of blocks32(x,z,r))if(abs(b.x-x)<b.w+r&&abs(b.z-z)<b.d+r)return false
 }
 return true
}
function pathsForLocals61(open,range){
 const paths=[],x=tr.x,z=-tr.s,groups=new Map()
 if(!open)for(const c of active28.values())for(const w of c.walkSpans52||[]){
  const k=w.e.i*2+(w.side>0?1:0)
  if(!groups.has(k))groups.set(k,[])
  groups.get(k).push(w)
 }
 for(const e of local28(x,z)){
  if(!localRoad61(tr,e)||e.l<30||e.bridge||e.deck29||e.i===tr.closed)continue
  const s=clamp((x-e.x)*e.dx+(z-e.z)*e.dz,0,e.l)
  if(Math.hypot(e.x+s*e.dx-x,e.z+s*e.dz-z)>range+16)continue
  const width=crossingWidth47(e),start=open?19:14,last=e.l-start
  for(const side of [-1,1]){
   const spans=groups.get(2*e.i+(side>0?1:0))||[]
   for(let at=start;at<last-3;at+=13){
    const seed=((e.i+1)*7993+Math.floor(at)*419+side*173)>>>0
    const middle=(at+min(at+12,last))*.5
    const k=side*(width+1)
    const d=Math.hypot(e.x+middle*e.dx+k*e.dz-x,e.z+middle*e.dz-k*e.dx-z)
    if(d>range+7)continue
    const paved=spans.some(v=>v.a<=middle&&v.b>=middle)
    // Leave the centre of every road, bay, underpass and bridge free.
    if(!open&&!paved&&e.rank>=2)continue
    const animal=hash61(seed+103)<(e.narrow||e.ridge?.29:.125)
    const large=animal&&seed%3===1,r=large?.86:animal?.51:.39
    const k0=width+(open?1.64:paved?.87:.98)+(large?.21:0),step=animal?.55:.32
    const length=min(last-.32,at+11.8)
    let lo=0,hi=-1,run=-1
    for(let pos=at;pos<=length;pos+=.54){
     const ok=(!paved||spans.some(v=>v.a<=pos&&v.b>=pos))&&
      validPath61(open,e,side,pos,k0,r)&&validPath61(open,e,side,pos,k0+step,r)
     if(!ok){run=-1;continue}
     if(run<0)run=pos
     if(pos-run>hi-lo){lo=run;hi=pos}
    }
    if(hi-lo<(large?3:2.05))continue
    paths.push({key:seed,seed,e,side,k0,step,lo:lo+(large?.85:.41),hi:hi-(large?.85:.41),animal,paved,d})
   }
  }
 }
 paths.sort((a,b)=>a.d-b.d)
 return paths
}
function planLocals61(){
 const open=regional61(tr),low=state.eco||saver31||state.quality===0||window.safe11
 const tier=low?2:perfTier42(),density=modeDensity52(state,tr,lesson)
 const grade=state.city28===false?0:density===0?1:density
 const settings=[tier,grade,open,tr.closed].join('/')
 const now=tr.clock,x=tr.x,z=-tr.s
 if(scan61&&scan61.settings===settings&&scan61.r===tr&&Math.hypot(x-scan61.x,z-scan61.z)<12&&
    (open||scan61.n===active28.size||now-scan61.at<.52)&&now>=scan61.at&&now-scan61.at<4)return
 scan61={settings,r:tr,x,z,n:active28.size,at:now}
 const range=[123,98,69][tier],night=phaseSchedule39(scheduleHour39(tr)).name==='Night'
 const limit=Math.round(([0,18,36,52][grade])*[1,.72,.42][tier]*(night?.52:1))
 const pets=grade?[7,5,3][tier]:0,chosen=new Map()
 let people=0,animals=0
 if(limit)for(const p of pathsForLocals61(open,range)){
  if(p.animal?animals>=pets:people>=limit)continue
  if(p.animal)animals++;else people++
  chosen.set(p.key,p)
 }
 for(const [key,a] of locals61){
  if(chosen.has(key))continue
  if(pedestrianProtected40(a.o,tr)&&Math.hypot(x-a.o.position.x,z-a.o.position.z)<40)continue
  retireLocal61(key,a)
 }
 for(const [key,p] of chosen)if(!locals61.has(key))spawnLocal61(p)
}
function walkLocal61(a){
 const {o,animal,style,lo,hi,seed,e,side}=a
 const clock=tr.clock,dt=clamp(clock-a.clock,0,.12),dog=animal&&style===0
 a.clock=clock
 if(!a.first&&dt===0)return
 const pace=animal?[1.18,.62,.78][style]:.94+.52*hash61(seed+137)
 const duration=(hi-lo)/pace,pause=animal?2.5+hash61(seed)*4:.66+hash61(seed)*1.61
 const cycle=duration+pause
 a.time??=hash61(seed+2)*cycle*2
 if(!a.first&&!pedestrianProtected40(o,tr)){
  const x=o.position.x,z=o.position.z
  const dist=Math.hypot(x-tr.x,z+tr.s)
  if(dist<25&&Math.abs(rideY28(tr.x,-tr.s,tr.yaw)-o.position.y)<1.45&&
    (dist<6+min(15,abs(tr.v)*.9)||tr.horn26>clock))a.retreat=clock+(animal?2.25:.85)
  if(animal&&dist<68&&shuttles.some(b=>b.active&&b.speed>3&&
    abs(b.x-x)<10&&abs(b.z-z)<10&&abs(b.m.position.y-o.position.y)<1.25))a.retreat=clock+1.45
  if(clock>=a.retreat)a.time+=dt
 }
 const alert=clock<a.retreat,phase=a.time%cycle,sign=Math.floor(a.time/cycle)%2?-1:1
 const u=min(phase/duration,1),turn=clamp((phase-duration)/pause,0,1)
 const pos=lo+(hi-lo)*(sign>0?u:1-u)
 const ease=turn*turn*(3-2*turn)
 const yaw=e.angle+(sign<0?pi:0)+ease*pi
 const desired=phase<duration&&!alert?1:0
 a.pace+=clamp(desired-a.pace,-dt*5,dt*5)
 a.lower+=clamp((!alert&&!desired?(dog?1.79:1.70):.12)-a.lower,-dt*.82,dt*.82)
 a.look=alert?-.56*side*sign:.18*sin(clock*1.23+seed)+.065*sin(clock*3.13+seed)
 a.sideStep+=clamp((alert?a.step:0)-a.sideStep,-dt*.63,dt*(dog?1.35:.96))
 a.phase+=dt*a.pace*pace*(dog?9.3:animal?5.7:5.25)
 const k=side*(a.k0+a.sideStep)
 const x=e.x+pos*e.dx+k*e.dz,z=e.z+pos*e.dz-k*e.dx
 let lift=a.paved?.215:.025
 if(e.rank==null&&abs(x)<14&&z>300&&z<410)lift=.18
 o.position.set(x,ground8(x,z)+lift,z);o.rotation.y=yaw
 for(let i=0;i<4;i++)o.children[i].rotation.x=(i%2?1:-1)*sin(a.phase)*a.pace*(i<2?.439:-.34)+(i>=2?-.08:0)
 a.first=false
}
function walkStreets61(){
 planLocals61()
 for(const a of locals61.values())walkLocal61(a)
}

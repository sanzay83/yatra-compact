// Eye location from the front bumper. The seat and the windscreen framing are independent.
function seat21(q){const a=seatBase26(q),id=modelID();if(id===0){a[0]+=.035;a[1]-=.075;a[2]+=.08}else if(id===1){a[0]+=.068;a[1]+=.14;a[2]-=.15}else if(id===2){a[0]+=.075;a[1]+=.21;a[2]+=.14};a[0]+=((state.slide32??2)-2)*.041;a[2]+=[0,-.18,.22][state.depth26||0];return a}
function seatBase26(q){
 const i=shape22(modelID())
 if(modelID()===3)return [q.w*.246,2.156+state.seats[2],-q.l*.5+2.33]
 return [q.w*((hub23(modelID())-.72)*.45+(i===11?.246:state.k===1?.282:.259)),
  (i===11?1.17:i===6?1.47:state.k===1?2.12:heavy17()?2.19:1.71)+state.seats[state.k],
  -q.l*.5+(i===11?1.72:i===6?2.01:state.k===1?1.17:heavy17()?1.09:1.352)]
}
const maps21={},ready21=[]
for(const name of Object.keys(art21)){
 const tex=maps21[name]=new T.TextureLoader().load(art21[name],()=>ready21.push(name),undefined,()=>failed18.push(name))
 tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=min(4,renderer.capabilities.getMaxAnisotropy())
 delete art21[name]
}
maps21.reflect.mapping=T.EquirectangularReflectionMapping
// The original one-piece mesh included a suspended mirror block. The three camera
// feeds now sit on their own physical surfaces, with the centre feed in the fascia.
cab.clear();wheel.clear()
const panel21=group16(cab),columns21=[],darkPanel21=new T.MeshBasicMaterial({color:0x101317})
function plate21(parent,material){
 const obj=new T.Mesh(new T.PlaneGeometry(1,1),material)
 parent.add(obj);return obj
}
const dash21=plate21(panel21,new T.MeshBasicMaterial({map:maps21.cabin,toneMapped:false}))
const backing21=plate21(panel21,darkPanel21),monitor21=plate21(panel21,darkPanel21)
const leather21=plate21(wheel,new T.MeshBasicMaterial({map:maps21.wheel,alphaTest:.45,toneMapped:false}))
for(const a of [-1,1]){
 const side=group16(panel21)
 for(const [u,v,c] of [[-.061,.015,0x12161a],[-.041,.027,0x3a3f43],[-.02,.033,0x525a60],[.011,.044,0x656b6d],[.037,.021,0x424747],[.06,.027,0x202227],[.08,.013,0x090e13]])
  box(c,u*a,0,0,v,2.46,.025)
 batch(side);columns21.push(side)
}
panel21.add(wheel,instrument,readout13,rearGlass,...mirrors.map(m=>m.body))
for(const m of mirrors){
 const display=m.body.children.find(a=>a.isMesh&&a.material.map===m.rt.texture)
 m.body.clear()
 // Round the housing and the reflected image. Leave a small dark gasket.
 const make=(rx,ry,r)=>{
  let shape=new T.Shape();shape.moveTo(rx-r,ry)
  for(let j=0;j<4;j++){
   let a=(j+1)*pi/2
   shape.absarc((j===0||j===1?-1:1)*(rx-r),j===0||j===3?ry-r:r-ry,r,a,a+pi/2,false)
  }
  const g=new T.ShapeGeometry(shape,6),p=g.attributes.position
  for(let j=0;j<p.count;j++)g.attributes.uv.setXY(j,p.getX(j)/(2*rx)+.5,p.getY(j)/(2*ry)+.5)
  return g
 }
 const rim=new T.Mesh(make(.16,.196,.047),darkPanel21)
 display.geometry=make(.146,.179,.038);display.position.z=.004
 m.body.add(rim,display)
}
function project21(o,x,y,w,h,d=1,geoX=1,geoY=1){
 o.position.set(x*d,y*d,-d)
 o.scale.set(w*d/geoX,h*d/geoY,1)
}
function fitCab21(){
 if(!cab.visible)return
 const wide=camera.aspect,factor=Math.tan(camera.fov*pi/360),bus=heavy17(),i=modelID()
 cabArt23(i)
 panel21.scale.set(factor,factor,1)
 // Each strip is half the atlas. Map the actual radio and instrument recesses.
 maps21.cabin.repeat.set(1,.497);maps21.cabin.offset.y=bus?.001:.501
 const w=max(3.46,wide*(i===0?2.04:i===1?2.23:2.13)),right=wide*.944,left=right-w,top=i===0?-.304:i===1?-.248:i===2?-.164:bus?-.221:-.266,h=bus?1.024:1.002
 const layout=designs23[i],mid=left+w*hub23(i),y=top-h*(layout[7]===2?.296:.259)
 project21(backing21,0,-.798,wide*2.1,1.076,1.106)
 project21(dash21,left+w*.5,top-h*.5,w,h,1);cockpit26(wide,bus,top)
 project21(instrument,mid,y,w*.209,layout[7]===3?.241:.278,.97,.24,.065)
 project21(readout13,left+w*layout[9],top-h*(layout[7]===3?.285:(52+i%3*10+162)/512),w*.094,.054,.97,.205,.045)
 const rx=taxi22(i)?-wide*.705:-wide*.398
 project21(monitor21,rx,top-.128,wide*.261,.188,.968)
 project21(rearGlass,rx,top-.128,wide*.246,.168,.955,.31,.082)
 fitHeavy24(i,left,w,top,h,wide,mid);cabDevice33(i,left,w,top)
 if(bus){
  project21(instrument,mid,top-.249,w*.236,.303,.962,.24,.065)
  project21(readout13,left+w*(state.k===1?.442:.42),top-.414,w*.104,.085,.952,.205,.045)
  project21(monitor21,-wide*.847,top-.132,wide*.253,.193,.966)
  project21(rearGlass,-wide*.847,top-.132,wide*.239,.174,.951,.31,.082)
 }
 const R=(bus?(state.k===1?1.344:1.427):1.074)+(layout[8]-3)*.046
 project21(wheel,mid,y-.334,R,R,.588);interior22(mid,y,R,wide,top);panelWork28(mid,y,R,wide,top)
 let outside=sky.material.uniforms.darkness.value
 const light=(1-outside*.91)*(1-.31*wet())
 dash21.material.color.setRGB(light,light,light*(1+outside*.32))
 leather21.material.color.setRGB(light*.94,light*.96,light)
 for(let j=0;j<2;j++){
  const dir=j?1:-1,edge=columns21[j]
  edge.position.set(dir*wide*(j?.903:.993)*1.16,.34,-1.16);edge.rotation.z=dir*(j?.192:.099)
 }
 for(const {body,sign} of mirrors){
  let d=.82,scale=i===2?1.27:i===1?1.15:i===0?.91:bus?1.18:.87
  body.position.set(sign*(wide-.178*scale)*d,-.024*d,-d)
  body.scale.setScalar(d*scale)
 }
 if(typeof layoutCab46==='function')layoutCab46(i,wide,top)
}

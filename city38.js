// Locally modeled Kathmandu street details. These are cosmetic: none participates
// in lane rules, collision geometry, signal animation, or the underlying stop signs.
const cityPalette38=[
 ['मोमो घर','#833c30',0xbf694d,0xe9c385],
 ['चिया पसल','#754b30',0xa8794b,0xefce9f],
 ['किराना पसल','#284f45',0x4f8170,0xf1bb58],
 ['तरकारी पसल','#405729',0x829157,0xdba157],
 ['औषधि पसल','#264d66',0x568298,0xebeee1]
]
const templeIds38=new Set([36,100,120,155,158])
const cityMaterial38=new T.MeshLambertMaterial({flatShading:true})
const cityMeshMatrix38=new T.Object3D(),cityMeshColor38=new T.Color()
const maxDecorBoxes38=264
function cityBox38(c,col,x,y,z,w,h,d,yaw=0,rz=0){
 const parts=c.cityParts38??=[]
 if(parts.length<maxDecorBoxes38)parts.push([col,x,y,z,w,h,d,yaw,rz])
}
function citySignsParent38(c){
 if(!c.citySigns38){c.citySigns38=new T.Group();c.g.add(c.citySigns38)}
 return c.citySigns38
}
function storefront38(c,x,z,ex,ez,angle,len,y,step,shop,heritage,seed){
 if(!shop||len<4.4||step<2.6||(c.cityShops38||0)>=4||state.eco)return
 c.cityShops38=(c.cityShops38||0)+1
 const type=Math.floor(Math.abs(seed))%cityPalette38.length
 const [title,bg,paint,accent]=cityPalette38[type],wood=heritage?0x714832:0x4d5050
 const point=(u,v)=>[x+u*cos(angle)+ex*v,z-u*sin(angle)+ez*v]
 const box=(col,u,h,v,W,H,D,tilt=0)=>{
  const [X,Z]=point(u,v);cityBox38(c,col,X,y+h,Z,W,H,D,angle,tilt)
 }
 const width=min(len*.73,4.2),signY=step-.47
 box(wood,0,signY,.24,width+.21,.61,.20)
 const [sx,sz]=point(0,.357)
 tag28(citySignsParent38(c),title,width,.46,sx,y+signY,sz,bg,angle)
 const k=width*.35
 // A small service hatch and a shop-specific display, behind the awning line.
 box(paint,-k,1.39,.24,.37,1.79,.31)
 box(paint,k,1.39,.24,.37,1.79,.31)
 box(wood,0,.89,.36,width*.82,.15,.55)
 box(accent,0,1.005,.39,width*.88,.09,.57)
 if(type===2||type===3){
  for(let j=-1;j<=1;j++){
   box(wood,j*width*.231,1.12,.44,width*.20,.22,.41)
   for(let t=-1;t<=1;t++)box([0xc76a48,0xe8b054,0x6c8a4d][(t+j+4)%3],(j*.231+t*.05)*width,1.25,.46,width*.05,.13,.22)
  }
 }else if(type===0||type===1){
  for(let j=-1;j<=1;j++)box(j===0?accent:0xe2ddd2,j*.22,1.115,.47,.12,.14,.15)
 }else{
  box(0xf7eee0,0,1.28,.54,.42,.42,.04)
  box(0xb34541,0,1.28,.568,.27,.075,.022)
  box(0xb34541,0,1.28,.572,.075,.27,.022)
 }
}
function temple38(c,l,x,z){
 if(!templeIds38.has(l.num)||state.eco)return
 const y=ground8(x,z),brick=0x995742,timber=0x472e24,copper=l.num===100?0xe3b44f:0xbe8051
 const tiers=l.num===155?5:l.num===100?2:3
 for(let face=0;face<4;face++){
  const a=face*pi*.5
  const B=(color,u,h,v,w,H,d,rz=0)=>cityBox38(c,color,x+u*cos(a)+v*sin(a),y+h,z-u*sin(a)+v*cos(a),w,H,d,a,rz)
  // Recessed lintels and small-scale strut geometry on the existing pagoda tiers.
  for(let t=0;t<tiers;t++){
   const size=13.6-t*2.15,h=3.6+t*4.42,v=size*.51
   for(const side of [-1,1]){
    const u=side*size*.37
    B(timber,u,h+1.68,v+.32,.32,2.93,.36,-side*.13)
    B(copper,u,h+2.58,v+.534,.38,.25,.13)
    B(brick,u,h+.46,v+.50,.53,.25,.48)
   }
   B(copper,0,h+2.73,v+.32,size*.83,.128,.29)
  }
 }
}
function bayBadge38(c,l,x,y,z,dx,dz){
 if((c.cityBays38||0)>=5)return
 c.cityBays38=(c.cityBays38||0)+1
 const yaw=l.yaw27+pi,X=x-dx*.091,Z=z-dz*.091
 // Place the wayfinding badge under the existing destination plaque, on the
 // same poles with no additional object entering the passenger bay.
 tag28(c.g,'बस बिसौनी  •  BUS STOP',4.9,.56,X,y+2.72,Z,'#234658',yaw)
}
function finishCity38(c){
 if(!c.cityParts38?.length)return
 const pieces=c.cityParts38
 const mesh=new T.InstancedMesh(new T.BoxGeometry(),cityMaterial38,pieces.length)
 for(let i=0;i<pieces.length;i++){
  const [color,x,y,z,w,h,d,yaw,rz]=pieces[i],m=cityMeshMatrix38
  m.position.set(x,y,z);m.scale.set(w,h,d);m.rotation.set(0,yaw,rz,'YXZ');m.updateMatrix()
  mesh.setMatrixAt(i,m.matrix);mesh.setColorAt(i,cityMeshColor38.set(color))
 }
 mesh.instanceMatrix.needsUpdate=true;mesh.instanceColor.needsUpdate=true
 mesh.computeBoundingSphere();c.g.add(mesh);c.cityDecor38=mesh;c.cityParts38=null
}
function disposeCity38(c){
 // The ordinary cell traversal disposes geometry and label textures, but the
 // instance matrix/color attributes also need the mesh's dispose event.
 c.cityDecor38?.dispose()
}
function cityDecorRange38(quality,eco,saver,adaptive,scale,load,underPressure){
 if(eco||saver||quality===0)return 68
 if(adaptive&&(load>(underPressure?25:28)||scale<(underPressure?.86:.82)))return 94
 return quality>1?171:136
}
function drawCity38(c,x,z,t){
 if(!c.citySigns38&&!c.cityDecor38)return
 // Cull by distance to the nearest edge, not the tile center: a player at a
 // tile corner must still see the storefront next to the vehicle.
 const dx=max(0,abs(c.i*200+100-x)-100),dz=max(0,abs(c.j*200+100-z)-100),d2=dx*dx+dz*dz
 const range=cityDecorRange38(state.quality,state.eco,saver31,state.adapt,scale19,load13,c.cityPressure38)
 c.cityPressure38=range===94
 if(c.cityDecor38)c.cityDecor38.visible=d2<range*range
 if(c.citySigns38)c.citySigns38.visible=d2<280*280
}

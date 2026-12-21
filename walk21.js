// Right-door exit, separate camera boom and distance-driven steps.
let walker21
function person21(){
 const actor=group16(scene),jacket=[0x175358,0x285594,0x832d3e,0x967044][state.coat22||0],trim=0xeba533,shoe=0x221d19,skin=0xa36341
 const spine=group16(actor,0,.911,0),limbs=[]
 const body=(col,rows,p)=>{
  let prev
  for(const [y,rx,rz,dz=0] of rows){
   let ring=Array.from({length:20},(_,j)=>[rx*cos(j*pi/10),y,rz*sin(j*pi/10)+dz])
   if(prev)for(let j=0;j<20;j++)quad16(col,prev[j],ring[j],ring[(j+1)%20],prev[(j+1)%20])
   prev=ring
  }
  let m=mesh16(p);soften18(m.geometry)
 }
 body(jacket,[[-.069,.174,.117],[-.021,.197,.126],[.07,.175,.121],[.231,.18,.142],[.369,.223,.139],[.47,.24,.124],[.519,.147,.113],[.53,.053,.043]],spine)
 body(0x203d43,[[.421,.236,.142],[.476,.226,.137],[.522,.154,.12],[.529,.086,.095]],spine)
 body(0x243644,[[.036,.126,.091],[.018,.183,.124],[-.058,.19,.135],[-.107,.121,.084]],spine)
 body(0x182930,[[.509,.119,.103],[.574,.1,.088],[.577,.075,.072]],spine)
 part(cyl,skin,0,.598,0,.129,.136,.135)
 bead12(skin,0,.708,-.025,.216,.284,.233)
 bead12(0x201b19,0,.762,.007,.237,.231,.236)
 bead12(0x1f1917,0,.709,.071,.188,.158,.109)
 bead12(skin,0,.686,-.14,.043,.055,.047)
 for(let a of [-1,1]){
  bead12(skin,a*.104,.695,-.014,.047,.077,.046)
  bead12(0x201c1a,a*.042,.721,-.131,.027,.011,.011)
  line16(trim,[a*.032,.395,.142],[a*.181,.397,.091],.018,.009)
  line16(0x0d3137,[a*.156,-.004,.071],[a*.169,.294,.079],.019)
 }
 mesh16(spine)
 // Dhaka-pattern topi.
 body(0x552435,[[.769,.12,.127],[.782,.127,.129],[.871,.108,.118],[.89,.096,.114],[.903,0,0]],spine)
 for(let j=0;j<24;j++){
  const pt=(v,y)=>[(.126-y*.165)*cos((j+v)*pi/12),.782+y,(.131-y*.1)*sin((j+v)*pi/12)]
  quad16(j%2?0xe99762:0xf3dcb4,pt(0,.043),pt(.5,.005),pt(1,.043),pt(.5,.083))
 }
 mesh16(spine)
 const logo=label(spine,'YATRA',.218,.064,0,.314,.142,'#133d42','#f6ede0')
 for(const a of [-1,1]){
  const thigh=group16(actor,a*.099,.875,0),shin=group16(thigh,0,-.402,0),arm=group16(spine,a*.238,.434,0),fore=group16(arm,0,-.294,0)
  body(0x293948,[[.012,.092,.109],[-.062,.096,.104],[-.21,.086,.089],[-.352,.071,.073],[-.422,.071,.072]],thigh)
  body(0x22323f,[[.027,.071,.072],[-.109,.072,.077],[-.281,.053,.058],[-.367,.064,.067]],shin)
  bead12(0x344657,0,0,0,.133,.108,.125)
  bead12(shoe,0,-.392,-.046,.142,.141,.281)
  bead12(0x141b20,0,-.433,-.052,.157,.066,.295)
  bead12(0x8e7c5c,0,-.428,-.05,.156,.027,.29)
  mesh16(shin)
  bead12(jacket,0,0,0,.143,.173,.161)
  mesh16(arm)
  body(jacket,[[.038,.068,.077],[-.155,.071,.072],[-.289,.057,.059],[-.324,.055,.055]],arm)
  body(trim,[[-.12,.073,.078],[-.151,.073,.078]],arm)
  body(0x164448,[[.032,.055,.056],[-.079,.063,.064],[-.229,.048,.046],[-.262,.042,.041]],fore)
  bead12(skin,0,-.316,0,.081,.146,.09);bead12(skin,-a*.029,-.305,-.035,.044,.071,.052)
  mesh16(fore)
  limbs.push({a,thigh,shin,arm,fore})
 }
 const shadow=new T.Mesh(new T.PlaneGeometry(.99,.64),new T.MeshBasicMaterial({map:softShadow,transparent:true,depthWrite:false,opacity:.7}))
 shadow.rotation.x=-pi/2;shadow.position.y=.037;actor.add(shadow)
 actor.visible=false
 return {actor,spine,limbs,stride:0,pace:0}
}
function steps21(x,z,dt){
 const p=walker21
 const distance=Math.hypot(walkX-x,walkZ-z)
 p.pace+=clamp(dt*15,0,1)*((distance>0?1:0)-p.pace)
 p.stride+=distance*3.96*Math.sign((x-walkX)*sin(walkYaw)+(z-walkZ)*cos(walkYaw))
}
function walkCamera(){
 const {actor,spine,limbs,stride,pace}=walker21
 const y=tr.yaw+walkYaw,q=car(),axis=new V(0,1,0)
 const pos=new V(walkX,0,walkZ).applyAxisAngle(axis,tr.yaw)
 const x=tr.x+pos.x,z=pos.z-tr.s
 const floor=(xx,zz)=>isWorld()?ground8(xx,zz):height(-zz)
 const h=floor(x,z)+(step26?.lift||0)+(inside22?1.02:.051)
 actor.visible=true;actor.position.set(x,h,z);actor.rotation.y=y
 const swing=sin(stride)*pace
 spine.rotation.y=.147*swing;spine.rotation.x=-.08*pace
 spine.position.y=.911+.031*pace*abs(cos(stride))
 for(const {a,thigh,shin,fore,arm} of limbs){
  const lift=max(0,a*cos(stride))*pace
  thigh.rotation.x=.48*swing*a+.23*lift
  shin.rotation.x=-.055-.63*lift
  arm.rotation.x=-.39*swing*a-.084;arm.rotation.z=a*(.075+.022*pace)
  fore.rotation.x=.229+.311*pace
 }
 // Stay on the same side of the vehicle as the walker, including while reversing.
 if(inside22){
  camera.position.set(x+.76*sin(y),h+1.71,z+.76*cos(y));camera.lookAt(x-.93*sin(y),h+1.44,z-.93*cos(y));fleet[state.k].visible=true;return
 }
 const boom=walkYaw+.225
 let bearing=boom,reach=3.68
 const free=(a,t)=>{
  let dx=walkX+t*sin(a),dz=walkZ+t*cos(a)
  if(abs(dx)<q.w/2+.27&&abs(dz)<q.l/2+.27)return false
  if(!isWorld())return true
  const wx=tr.x+dx*cos(tr.yaw)+dz*sin(tr.yaw),wz=-tr.s+dz*cos(tr.yaw)-dx*sin(tr.yaw)
  return !blockers.some(b=>abs(b.x-wx)<b.w+.17&&abs(b.z-wz)<b.d+.17)
 }
 let score=-100
 for(const offset of [0,.33,-.33,.68,-.68,1.03,-1.03,1.38,-1.38,1.77,-1.77,2.2,-2.2,2.65,-2.65,pi]){
  let t=.26
  while(t<3.7&&free(boom+offset,t))t+=.19
  const rank=t-abs(offset)*.67
  if(rank>score){reach=max(.56,t-.19);bearing=boom+offset;score=rank}
  if(!offset&&reach>3.4)break
 }
 const a=bearing+tr.yaw,bx=x+reach*sin(a),bz=z+reach*cos(a)
 camera.position.set(bx,max(h+1.62+reach*.19,floor(bx,bz)+1.22),bz)
 camera.lookAt(x-.34*sin(y),h+1.025,z-.34*cos(y))
 fleet[state.k].visible=true
}

// Reuse figures, animation pivots and materials. Animate only actors within walking distance.
const people19=[],animals19=[],work19=[];
const humanRound51=new T.SphereGeometry(.5,12,8),humanLimb51=new T.CylinderGeometry(.5,.37,1,10);
const humanMat51=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,flatShading:false});humanMat51.userData.shared18=true;
function humanMesh51(parent,detailed){const m=mesh16(parent);if(detailed&&m){soften18(m.geometry);m.material=humanMat51}return m}
function person19(style){
 let police=style===4,worker=style===5,woman=style===1||style===3
 const skin=[0xab6945,0xc28d68,0x824d36,0xb7754a,0xa26e50,0xab7343][style]
 const shirt=[0x428499,0xb23c39,0x73513b,0x108575,0x3265a0,0xf78116][style],dark=0x27202a
 const body=new T.Group(),detailed=typeof state!=='undefined'&&!state.eco&&state.quality>0&&!window.safe11;
 const round=detailed?humanRound51:rock,limb=detailed?humanLimb51:cyl;
 part(round,shirt,0,1.072,0,.441,.681,.318)
 part(cyl,skin,0,1.406,0,.125,.152,.132)
 part(round,skin,0,1.536,0,.248,.315,.264)
 part(round,0x271f1a,0,1.633,-.024,.272,.187,.274)
 part(round,skin,0,1.529,.132,.044,.058,.055)
 for(let a of [-1,1]){
  box(dark,a*.044,1.562,.118,.032,.011,.012)
  part(round,skin,a*.117,1.517,0,.05,.072,.045)
  if(detailed){part(round,shirt,a*.133,1.274,0,.20,.174,.239);box(0x524139,a*.044,1.582,.116,.034,.009,.014)}else box(shirt,a*.102,1.274,0,.218,.149,.232)
  if(worker||police)box(0xeaf4a5,a*.11,1.196,.12,.055,.341,.057)
 }
 if(police||worker){
  part(cyl,worker?0xffda42:0xecf0e9,0,1.678,0,.31,.147,.301)
  box(police?dark:0xffb12f,0,1.63,.117,.313,.022,.204)
  part(cyl,police?0x2c3c4a:0xf1ffac,0,.988,0,.445,.056,.324)
 }else if(woman){
  part(round,dark,0,1.573,-.139,.126,.133,.112)
  part(cyl,shirt,0,.858,0,.476,.289,.336)
  box(0xffbe5e,0,1.139,.144,.076,.577,.047,-.486)
  box(0xffc675,-.156,1.096,-.13,.076,.824,.085)
 }else{
  part(cyl,style===2?0x993832:0x44434a,0,1.68,.011,.275,.155,.272,.18)
  box(0x574539,0,1.053,-.163,.305,.482,.176)
  box(0xb88451,0,1.076,-.263,.271,.049,.039)
 }
 if(detailed){box(0x312b28,0,1.468,.123,.055,.013,.013);box(0x4b3c33,.102,1.112,.152,.077,.092,.012);box(0x9e886c,0,.861,.158,.11,.037,.012);part(round,shirt,0,.951,0,.376,.19,.306)}
 humanMesh51(body,detailed)
 for(let a of [-1,1]){
  const leg=group16(body,.096*a,.843,0)
  part(limb,woman?0x663038:0x243140,0,-.355,0,.155,.763,.151)
  part(round,dark,0,-.775,.044,.156,.146,.285)
  if(detailed){box(0x383c3c,0,-.37,.077,.11,.019,.014);box(0x6b665e,0,-.826,.062,.152,.024,.254)}
  humanMesh51(leg,detailed)
 }
 for(let a of [-1,1]){
  const arm=group16(body,.233*a,1.277,0)
  part(limb,shirt,0,-.155,0,.115,.333,.13,-.07*a)
  line16(skin,[0,-.29,0],[0,-.54,.127],.088)
  part(round,skin,0,-.553,.135,.091,.121,.103)
  humanMesh51(arm,detailed)
 }
 body.scale.setScalar([.983,.951,1.032,.924,1.021,1][style])
 return body
}
function cattle19(dog){
 const g=new T.Group(),fur=dog?0xb5793a:0xe1d5bc,nose=0x453121
 const smooth=state.eco?rock:humanRound51
 part(smooth,fur,0,.995,0,dog?.56:.732,dog?.648:.815,1.671)
 if(!dog)for(const a of [-1,1])part(smooth,0x795039,a*.288,1.031,-.18,.172,.481,.56)
 part(rock,dog?fur:0x684835,0,1.145,.36,.752,.673,.727)
 line16(fur,[0,1.03,.523],[0,1.421,.906],.479)
 mesh16(g)
 let head=group16(g,0,1.42,.931)
 part(smooth,fur,0,.023,.098,.532,.596,.667)
 part(smooth,nose,0,-.109,.438,.402,.226,.313)
 part(cyl,dog?0x286b93:0xa62921,0,-.198,-.073,.51,.076,.418,0,0,.46)
 for(let a of [-1,1]){
  part(rock,0x161715,a*.172,.064,.306,.061,.061,.063)
  part(rock,fur,a*.28,.124,.078,.284,.107,.205,a*.48)
  part(cone,dog?fur:0x766853,a*.181,.328,.037,dog?.237:.107,.293,.137,-a*.22)
 }
 mesh16(head)
 for(let side of [-1,1])for(let end of [-1,1]){
  const leg=group16(g,side*.204,.781,end*.489)
  part(cyl,fur,0,-.211,0,.179,.455,.18,0,0,-end*.092)
  part(cyl,fur,0,-.544,.017,.115,.397,.119,0,0,end*.127)
  part(smooth,nose,0,-.721,.042,.147,.125,.189);mesh16(leg)
 }
 const tail=group16(g,0,1.185,-.662)
 line16(fur,[0,0,0],[0,dog?.541:-.723,-.305],.061);mesh16(tail)
 if(dog)g.scale.set(.356,.386,.464)
 else g.scale.set(.92,.905,1.133)
 return g
}
function residents19(){
 const people=Array.from({length:6},(_,i)=>person19(i))
 function replaceActor(o,k){
  const fresh=people[k].clone()
  o.clear();o.add(...fresh.children.slice());o.scale.copy(fresh.scale)
 }
 replaceActor(passenger9,1);riders10.forEach((o,j)=>replaceActor(o,j+2))
 for(let [j,o] of queues15.entries())replaceActor(o,j%4)
 for(let [j,{p}] of walk9.entries())replaceActor(p,j%4)
 function add(style,x,z,yaw,kind,dist=0){
  const m=people[style].clone();m.visible=false;town8.add(m)
  people19.push({x,z,m,kind,dist,yaw})
 }
 for(let [x,y,z,yaw] of district19.stands)add(people19.length%4,x,z,yaw,'vendor')
 for(let [x,z,rot] of [[-10,350,0],[10,338,0],[-11.3,379,0],[11.43,388,0],[-326,-373,0],[-302,-368,0],[-304,-343,0],[-104,261,pi/2],[-596,-10,pi/2],[331,96,0],[309,98,0],[-949,-347,0]]){
  for(let j=0;j<3;j++)add(people19.length%4,x+cos(rot)*.563*j,z-sin(rot)*.563*j,rot,'walk',9+j*1.25)
 }
 for(let [x,z] of [[9.8,269],[-324.6,-447],[330,412],[-639,-12],[9.74,191],[-950,-451],[560,11]])add(4,x,z,-pi/2,'police')
 for(let [i,v] of lots.entries()){
  if(![0,1,2,8,9,12,15,21,26].includes(i))continue
  for(let j=0;j<8;j++){
   const b=(j%4)*1.18-2.04,walking=j>3
   add(j%4,v.x+v.a*(walking?10.69:12.77),v.z+(j<4?8:-8)+b,walking?0:-v.a*pi/2,walking?'walk':'wait',4.95)
  }
  for(let z of [-11.4,11.4]){
   let x=v.x+v.a*12.4,h=ground8(x,v.z)
   box(0x92502a,x,h+.558,v.z+z,.546,.114,3.31)
   for(let j of [-1,1])box(0x38393d,x,h+.25,v.z+z+j*1.24,.345,.54,.162)
  }
  flush19()
 }
 for(let j=0;j<3;j++){
  const o=people[5].clone()
  closure9.add(o);o.position.set(-3.63+3.243*j,.01,-3.84);work19.push(o)
  for(let a of [-1,1]){
   const x=-4.1+3.42*j
   part(cone,0xf5742c,x,.47,a*4.77,.54,.941,.531)
   part(cyl,0xf4e7cf,x,.493,a*4.77,.287,.104,.287)
  }
 }
 mesh16(closure9)
 for(let [x,z,dog] of [[-9.41,366,1],[-302,-379,1],[-139,150,1],[-977,-359,0],[-973,-337,1],[668,665,0],[-274,515,0],[10.6,481,1],[-540,10,1],[302,81,0]]){
  const m=cattle19(dog);town8.add(m);animals19.push({x,z,m,dog})
 }
}
function animatePeople19(t,m){
 const r=tr,time=tr?.clock||0
 if(!isWorld())return
 let off=state.eco?22:state.quality===0?29:state.quality===1?48:78
 for(let [i,v] of people19.entries()){
  const {m:o,x,z,dist,yaw,kind}=v
  o.visible=(x-r.x)**2+(z+r.s)**2<off*off&&(!state.eco||i%3!==1)&&(kind!=='vendor'||businessOpen46(scheduleHour39(r),6,21))
  if(!o.visible)continue
  let k=r.clock*(.123+.014*(i%3))+6.77*i,way=dist*sin(k),X=x+way*sin(yaw),Z=z+way*cos(yaw)
  let pace=kind==='walk'?.47*sin(way*5.15+i)*min(1,4*abs(cos(k))):0
  o.position.set(X,ground8(X,Z)+(abs(X)<14&&Z>300&&Z<410?.179:.012)+.058*abs(pace),Z)
  o.rotation.y=yaw+(dist?pi*smooth26((.18-cos(k))/.36):0)+.084*sin(k*4)
  o.children[1].rotation.x=pace;o.children[2].rotation.x=-pace
  o.children[3].rotation.x=kind==='vendor'?-.57-.29*sin(2.16*time+i):-pace*.76
  o.children[4].rotation.x=kind==='police'?-1.37+.51*sin(time*2):pace*.76
  o.children[4].rotation.z=kind==='police'?.84+.59*sin(time*2):0
 }
 for(let [i,{m:o,x,z,dog}] of animals19.entries()){
  o.visible=(x-r.x)**2+(z+r.s)**2<off*off&&(!state.eco||i%3!==1)
  if(!o.visible)continue
  let phase=time*(dog?.374:.157)+i,step=sin(time*(dog?9:4))*cos(phase)
  let Z=z+(dog?3.38:2.08)*sin(phase)
  o.position.set(x,ground8(x,Z)+(abs(x)<14&&z>300&&z<410?.174:0),Z)
  o.rotation.y=cos(phase)<0?pi:0
  o.children[1].rotation.x=.18+.25*sin(phase*5)
  for(let j=2;j<=5;j++)o.children[j].rotation.x=(j===2||j===5?1:-1)*step*.36
  o.children[6].rotation.z=(dog?.73:.39)*sin(time*(dog?6:2))
 }
 for(let [i,o] of work19.entries()){
  o.visible=r.event15!=='Accident';o.rotation.x=.24+.22*sin(3*time+i)
  for(let j of [3,4])o.children[j].rotation.x=-.69+.64*sin(3*time+i)
 }
 if(r.handling&&!freight9()){
  const door=rig16.devices[0],out=r.contract.index===r.contract.order.length-1
  for(let [i,o] of [passenger9,...riders10].entries()){
   if(r.contract?.taxi21&&i>=r.contract.count){o.visible=false;continue}
   let u=clamp((2.6-r.handling-.27-.304*i)/1.37,0,1)
   if(out)u=1-u
   const approach=min(1,u/.68),lift=clamp((u-.67)/.28,0,1)
   o.position.set(-car().w*.5-.72-(1-approach)*(2.03+i*.61)+.83*lift,.035+.495*lift+.068*abs(sin(6*pi*u)),door.start+.57+(1-approach)*(1.1+i*.657))
   o.position.applyAxisAngle(new V(0,1,0),r.yaw).add(m.position)
   o.rotation.y=r.yaw+(out?-1:1)*pi/2;o.visible=u<.981
   stride10(o,u*25)
  }
 }
}


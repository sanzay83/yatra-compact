// Curated starting positions on the existing network. No fast travel during jobs.
const drives19=[
 ['Kathmandu • Tea Street',-3.42,376,0,20],
 ['Pokhara • Lakeside',-318.4,-305,0,12],
 ['Mugling • Thakali highway',-624,-3.4,-pi/2,2],
 ['Narayanghat • Narayani',345,426.55,-pi/2,8],
 ['Nagdhunga • Climb',-713,-541,1.0,24],
 ['Trishuli • Village',-963.4,-286,0,24],
 ['Chitwan • Forest',676.55,725,0,8],
 ['Temple Square',316.55,135,0,13]
]
function tours19(){
 if(state.trip)return launch8()
 grid(L('Scenic starts','दृश्य यात्रा'),L('Free drive • Choose a starting point and follow GPS or explore.','स्वतन्त्र यात्रा • सुरु गर्ने ठाउँ छान्नुहोस्'),drives19.map(([name],i)=>[name,'start19('+i+')']).concat([['‹  '+L('Back','फर्कनुहोस्'),'hub10()']]))
}
function start19(i){
 if(state.trip)return launch8()
 let [name,x,z,yaw,goal]=drives19[i]
 if(i===4){
  let e=roads[82];[x,,z]=coords15(e,51,2.02);yaw=e.angle+pi
 }
 if(!state.trip&&!canDrive41())return vehicle35(modelID());
 state.trip={network:true,free:true,owner:!!owned()?.active,loaded:false,s:-z,x,yaw,goal,visited:{},fuel:100,slides:[],gross:0,start19:i}
 start();notice(name)
}
const district19={shops:[],stands:[],boats:[],lit:[],cast:[]}
function water19(x,z){
 return (x>379&&x<421&&z>339&&z<521&&abs(z-430)>8.5)||((x+213)/70)**2+((z+378)/46)**2<1
}
function flush19(){
 const m=batch(town8)
 if(m)m.castShadow=m.receiveShadow=true
}
const shop19=new T.MeshLambertMaterial({map:street19,side:T.DoubleSide})
shop19.userData.shared18=true
function house19(x,z,style,rot=0){
 const y=ground8(x,z),w=7.82,h=10.27
 if(locate(x,z).d<14||water19(x,z)||blockers.some(o=>abs(x-o.x)<o.w+3.94&&abs(z-o.z)<o.d+3.94))return
 const at=(u,v,t)=>[x+cos(rot)*u+sin(rot)*t,y+v,z+cos(rot)*t-sin(rot)*u]
 const block=(col,u,v,t,W,H,D)=>box(col,...at(u,v,t),W,H,D,0,rot)
 const clay=style?0x97ac91:0x92452e,wood=style?0x504c42:0x442a21
 solid8(x,z,w,w)
 district19.shops.push([x,z,style])
 block(clay,0,h*.5-.42,0,w,h+.84,w)
 for(let a of [-1,1]){
  for(let j=0;j<3;j++){
   let W=2.02,v=2.05+3*j
   block(wood,a*3.94,v,0,.096,1.84,W)
   block(0x1b3337,a*4.0,v,0,.06,1.59,W-.23)
   for(let k of [-1,0,1])block(clay,a*4.052,v,k*.606,.073,1.63,.06)
   block(wood,a*4.098,v+1.06,0,.587,.15,W+.45)
  }
 }
 const u=style?.502:.004,U=u+.493
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute([at(-w/2,0,3.94),at(w/2,0,3.94),at(w/2,h,3.94),at(-w/2,h,3.94)].flat(),3))
 geo.setAttribute('uv',new T.Float32BufferAttribute([u,.003,U,.003,U,.997,u,.997],2))
 geo.setIndex([0,1,2,0,2,3]);geo.computeVertexNormals()
 const front=new T.Mesh(geo,shop19);front.receiveShadow=true;town8.add(front)
 for(let j of [4.03,7.13,10.28]){
  block(wood,0,j,4.14,w+.34,.125,.548)
  if(!style)for(let k=0;k<9;k++)block(0x593521,-3.4+.85*k,j-.16,4.051,.079,.23,.27)
 }
 if(!style){
  for(let a of [-1,1])box(0x7d3927,...at(0,10.97,a*2.28),8.68,.218,4.95,0,rot,a*.307)
  block(wood,0,11.734,0,8.93,.226,.31)
  for(let j of [-1,1]){
   block(wood,j*2.74,.427,4.61,1.58,.142,.548)
   for(let d of [-.55,.55])block(wood,j*2.74+d,.193,4.61,.131,.447,.451)
  }
 }else{
  block(0xeee0b8,0,h+.122,0,w+.4,.266,w+.4)
  part(cyl,0x202d34,...at(1.74,h+1.07,-1.24),1.97,1.85,1.97)
  for(let j=0;j<5;j++)part(cyl,0x343942,...at(1.74,h+.23+j*.351,-1.24),2,.049,2)
 }
 block(0x8a8177,0,.06,4.53,w,.174,1.31)
 for(let d of [-2,2])district19.lit.push([at(d,3.1,4.026),rot])
}
function dhaba19(x,z,rot,name){
 let y=ground8(x,z)
 if(blockers.some(o=>abs(x-o.x)<o.w+5&&abs(z-o.z)<o.d+4)||locate(x,z).d<15)return
 const at=(u,v,t)=>[x+cos(rot)*u+sin(rot)*t,y+v,z+cos(rot)*t-sin(rot)*u]
 const bar=(c,u,v,t,W,H,D)=>box(c,...at(u,v,t),W,H,D,0,rot)
 solid8(x,z,9,8)
 bar(0xc38847,0,1.61,0,9,3.26,6.04);bar(0x46291b,0,1.5,3.03,8.67,3,.098)
 bar(0x7b2d20,0,3.45,.84,10.4,.174,9.41)
 for(let j=-6;j<=6;j++)bar(j%2?0xd55037:0xfdf3d9,j*.762,3.213,5.42,.759,.39,.142)
 for(let u of [-4.29,-1.39,4.29])bar(0x523b26,u,1.72,5.3,.159,3.44,.14)
 for(let u of [-3.5,-2.27,.51,1.84,3.16])for(let k of [0,1,2]){
  bar(0xe09838,u,.923+.46*k,3.25,1.11,.089,.413)
  for(let j=0;j<4;j++)part(cyl,[0xcb673a,0xe4b765,0x4d8761][k],...at(u+j*.227-.341,1.132+.46*k,3.3),.14,.329,.14)
 }
 bar(0x773e28,2,.467,4.5,3.4,.958,.829);bar(0xd9ac7a,2,.99,4.5,3.54,.068,.84)
 for(let j=0;j<4;j++){
  const u=.94+.641*j
  part(cyl,0xc3b9ab,...at(u,1.256,4.48),.44,.457,.44)
  part(cone,0xd1c6b7,...at(u,1.558,4.48),.48,.171,.48)
  part(cyl,0x222324,...at(u,1.659,4.48),.128,.058,.128)
 }
 label(town8,name,8.45,.957,...at(0,3.948,4.733),'#7c281c','#ffeba7',rot)
 for(let j of [-3.37,-1.24]){
  bar(0x986338,j,.81,5.61,1.31,.108,.83)
  for(let d of [-1,1]){bar(0x573325,j+d*.497,.37,5.61,.134,.775,.681);bar(0x188e89,j,.403,5.61+d*.74,1.21,.11,.31)}
 }
 district19.stands.push([...at(-.49,0,4.51),rot])
}
function river19(){
 // A short separate channel under the east-west road. Road heights remain unchanged.
 const mesh=new T.Mesh(new T.PlaneGeometry(41,180,17,40),river8.material)
 mesh.position.set(400,-1.26,430);mesh.rotation.x=-pi/2;town8.add(mesh)
 for(let a of [-1,1]){
  for(let x=374;x<=426;x+=4){
   const z=430+a*8.04,y=ground8(x,z)
   box(0x394950,x,y+.274,z,4.057,.589,.39)
   for(let h of [.68,1.16])box(0xf0c984,x,y+h,z,4.12,.089,.109)
   box(0xf2dfc3,x,y+.691,z,.178,1.47,.181)
   if(x<380||x>420)continue
   const height=u=>1.18+8.9*(1-((u-400)/22)**2)
   line16(0x155c70,[x,height(x),z],[x+4,height(x+4),z],.49)
   line16(0x24464f,[x,.71,z],[x,height(x),z],.126)
   if(x>383&&x<418&&x%8===6)box(0x4d8181,x,height(x),430,.243,.234,16.6)
  }
  solid8(400,430+8.24*a,48,.388)
  for(let i=0;i<14;i++){
   const x=375+i*4,z=430-(x-320)*.5+9*a
   box(0xd6ccb4,x,.445,z,.26,.94,4.55,0,-1.107)
   box(0x29546b,x,1,z,.205,.151,4.55,0,-1.107)
  }
  for(let k=0;k<22;k++){
   let z=342+k*8
   let p=380+(a>0?40:0)
   quad16(0x847b6b,[p+a*1,.01,z],[p+a*1,.01,z+8],[p-a*4,-2.1,z+8],[p-a*4,-2.1,z])
   mark18(pts.length/3-6,4)
  }
 }
 for(let z of [341,519])box(0x92714a,400,-2,z,41,4,4)
 for(let x of [377,423]){
  box(0x103a41,x,5,439.9,.207,10,.24)
  label(town8,'नारायणी  •  NARAYANI',6.62,1.04,x,4.63,440.16,'#06594e','#fff',x===377?-pi/2:pi/2)
 }
 flush19()
}
function valleyTown19(){
 river19()
 for(let a of [-1,1]){
  for(let j=0;j<12;j++){
   const z=306+j*8.49,x=a*16.94
   if(a<0&&z<313)continue
   house19(x,z,j%5===3?1:0,-a*pi/2)
   if(j%3===2)flush19()
  }
  box(0x968c7a,10.95*a,.065,356,4.85,.226,109)
  for(let j=0;j<41;j++)box(j%2?0xe2ded3:0x414343,8.54*a,.126,303+j*2.65,.237,.227,2.63)
  flush19()
 }
 for(let j=0;j<12;j++)house19(-332,-322-8.42*j,j%4?1:0,pi/2)
 // Promenade with painted boats, ghat steps, jetty and mooring posts.
 for(let j=0;j<5;j++)box(0xb79875,-291+j*2,.473-j*.056,-377,2.1,.41,53-j*3.6)
 for(let k=0;k<20;k++)box(0x876346,-287+1.291*k,.731,-379,1.245,.175,3.1)
 flush19()
 for(let k=0;k<8;k++){
  const x=-272+k*7.79,z=-388-7.66*sin(k*7)
  const boat=group16(town8,x,.49,z)
  for(let a of [-1,1]){
   line16(0xb54d32,[0,.28,3.79],[a*.821,.163,1.81],.16)
   line16(0xb54d32,[0,.28,-3.79],[a*.821,.163,-1.81],.16)
   box([0x2475a3,0xed8c32,0xc63225,0x1d8770][k%4],a*.751,0,0,.166,.54,4.11)
  }
  for(let j=-2;j<=2;j++)box(0xc88a44,0,.121,.85*j,1.52,.133,.348)
  box(0x593425,0,-.064,0,1.48,.182,4.89)
  batch(boat);district19.boats.push(boat)
 }
 for(let k=0;k<13;k++){
  let z=-333-k*7.32
  box(0x36393b,-297,2.22,z,.129,4.56,.138)
  box(0xfbe1a8,-297,4.57,z,.418,.61,.411)
  part(cone,0x264d51,-297,5.053,z,.9,.37,.91)
 }
 flush19()
 dhaba19(-590,18,pi,'मुग्लिन   •   थकाली भान्सा');dhaba19(-559,-19,0,'मुग्लिन   •   चिया र खाजा')
 dhaba19(73,268,pi,'खाना घर  •  DAL BHAT')
 dhaba19(656,592,pi/2,'चितवन   •   खाजा घर')
 flush19()
 // Colourful vegetable stalls around the market road and the free drive starting lane.
 for(let [x,z] of [[10.5,351],[10.5,367],[-10.44,330],[-10.44,363],[-143,148],[-149,148],[-155,148],[-161,148],[-964-8,-376]]){
  if(locate(x,z).d<9.73)continue
  const a=x<0?1:-1
  bazaar18(x,z,a);solid8(x,z,1.26,3.24)
  for(let k of [-1,1]){
   box(0x83461f,x,.3,z+1.82*k,1.15,.59,.612)
   for(let i=0;i<7;i++)part(rock,k>0?0x5d922e:0xe4b92c,x+i*.138-.413,.713,z+k*1.82+.096*sin(i),.236,.212,.244)
  }
  district19.stands.push([x-a*.87,0,z,a*pi/2])
 }
 flush19()
 // Courtyard monastery, gilded roof ribs and a bank of hand turned prayer wheels.
 const mx=283,mz=64
 for(let k=-1;k<=1;k++){
  let x=mx+15*k,H=k?6.1:10.1
  box(0xe4d9bd,x,H*.5,mz,14.92,H,11);solid8(x,mz,15,11)
  box(0x9b2f1e,x,H-1,mz,15.1,1.97,11.27)
  for(let a of [-1,1]){
   for(let n=-2;n<=2;n++){
    box(0x4b231c,x+n*2.58,2.03,mz+5.56*a,1.97,3.67,.21)
    box(0xce933c,x+n*2.58,3.93,mz+5.61*a,2.31,.231,.41)
   }
   box(0xb8341c,x+4.34*a,H+1.19,mz,9.28,.357,13,-a*.25)
   for(let n=-6;n<=6;n++)box(0xe8a52e,x+4.34*a,H+1.416,mz+n,9.29,.109,.131,-a*.25)
  }
  box(0xf1bb43,x,H+2.51,mz,.5,.51,13.64)
  part(cone,0xf4c359,x,H+3.68,mz,1.23,2.45,1.27)
 }
 for(let j=0;j<16;j++){
  let x=mx-12+j*.92
  part(cyl,0xc6852d,x,1.1,mz+11,.573,.85,.573)
  part(cyl,0x542d22,x,1.1,mz+11,.089,2.15,.089)
 }
 box(0xa33420,mx-5,2.26,mz+11,16.96,.34,1.75)
 flush19()
 // Nagdhunga hairpin chevrons at the descending edges, forest belt and stepped crop rows.
 for(let i of [82,83,84,85,86]){
  let e=roads[i]
  for(let k=13;k<e.l-11;k+=14){
   let [x,y,z]=coords15(e,k,6.4)
   if(locate(x,z).d<5)continue
   box(0x2e3031,x,y+1,z,.105,2,.109)
   box(0xffc834,x,y+1.64,z,1.08,1.027,.17,0,e.angle)
   for(let a of [-1,1])box(0x292326,x+.08*e.dz,y+1.64+a*.157,z-.08*e.dx,.594,.15,.21,a*.67,e.angle)
  }
  flush19()
 }
 for(let i=0;i<9;i++){
  let x=-991-10*i,y=.982*i
  box(0x76523a,x,y/2-.6,-364,10,y+1.75,132-6*i)
  box(i%3?0xaabe55:0x5b824b,x,y+.39,-364,10,.29,131-6*i)
  for(let j=0;j<6;j++)box(j%2?0x708732:0x8eab44,x-4.23+1.61*j,y+.566,-364,.679,.117,128-6*i)
 }
 flush19()
 for(let j=0;j<590;j++){
  const x=680+(j%2?1:-1)*(13+98*noise18(42,j)),z=493+199*noise18(36,j)
  if(locate(x,z).d>12&&!blockers.some(o=>abs(x-o.x)<o.w+1&&abs(z-o.z)<o.d+1))plant18(x,ground8(x,z)-.38,z,.934+1.39*noise18(j,6),j%3?2:1)
 }
 // Forest waterfall, stepped rocks and a catch pool.
 for(let j=0;j<31;j++){
  let z=638+21*sin(j*2.17),x=720+7*cos(j*3),h=9+12*noise18(j,12)
  part(rock,0x776457,x,ground8(x,z)+.38*h,z,16,h*1.84,14)
 }
 part(cyl,0x308991,703,ground8(703,636)+.18,636,22,.37,31)
 flush19()
 const water=group16(town8,710,ground8(710,636),636)
 for(let j=0;j<30;j++){
  const z=4.5*sin(j*2.39)
  line16(0x92c2c6,[6,17,z],[-.61,.14,z],.51)
  line16(0x72b7c9,[-.61,1.29,z],[-4,.34,z],.6)
 }
 batch(water);district19.mist=group16(water)
 for(let j=0;j<143;j++){
  let t=noise18(4,j)
  box(j%2?0xd1e8e2:0xf4f8ef,t*5.81-1.12,t*15+.6,4.12*sin(j*2.39),.13,.742,.141,0,0,0)
 }
 batch(district19.mist)
 for(let [p,a] of district19.lit)box(0xffd082,...p,1.31,.097,.28,0,a)
 district19.lamps=batch(town8)
 if(district19.lamps)district19.lamps.material=new T.MeshBasicMaterial({vertexColors:true})
}


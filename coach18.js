// Nepal fleet • construction details that follow the active wheelbase and custom paint.
// Blend normals only at coincident corners where adjacent faces share a tangent.
function soften18(geometry){
 const {position:p,normal:n}=geometry.attributes,clusters=new Map()
 const result=n.array.slice()
 for(let j=0;j<p.count;j++){
  const k=Math.round(p.getX(j)*4000)+','+Math.round(p.getY(j)*4000)+','+Math.round(p.getZ(j)*4000)
  if(!clusters.has(k))clusters.set(k,[])
  clusters.get(k).push(j)
 }
 for(const list of clusters.values()){
  for(const i of list){
   const a=new V().fromBufferAttribute(n,i),b=a.clone()
   for(const j of list){
    if(j===i)continue
    let c=new V().fromBufferAttribute(n,j)
    if(c.dot(a)>.735)b.add(c)
   }
   b.normalize().toArray(result,i*3)
  }
 }
 n.array.set(result);n.needsUpdate=true
}
// Fresnel highlights on fixed glazing. The reflected view follows the surface normal.
function glaze18(material){
 if(material.userData.glaze18)return
 material.userData.glaze18=true
 material.roughness=.115;material.metalness=.27
 material.onBeforeCompile=s=>{
  s.uniforms.garage18=garageDay18;s.uniforms.range18={value:maps21.reflect};s.uniforms.shade18=dusk18
  s.uniforms.gold60=daylight60.gold;s.uniforms.sunGlass60=skyPos19
  s.fragmentShader='uniform sampler2D range18; uniform float shade18,garage18,gold60;uniform vec3 sunGlass60;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 reflected=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
    float u=atan(reflected.x,-reflected.z)*.159155;
    vec3 scenery=texture2D(range18,vec2(fract(u+.53),clamp(reflected.y*.49+.423,.03,.97))).rgb;
    scenery=mix(scenery,vec3(.10,.157,.215)+vec3(.27)*smoothstep(.76,.87,cos(reflected.x*12.+reflected.y*4.))*smoothstep(-.13,.45,reflected.y),garage18);
    float edge=1.-abs(dot(normalize(vViewPosition),normal));
    float amber60=gold60*(1.-garage18);
    float facing60=max(0.,dot(reflected,sunGlass60));
    scenery=mix(scenery,scenery*vec3(1.38,.77,.51)+vec3(.12,.048,.018),amber60);
    scenery+=vec3(1.,.61,.24)*amber60*(.45*pow(facing60,6.)+2.7*pow(facing60,82.));
    outgoingLight=mix(outgoingLight*.55,scenery*vec3(.52,.66,.74)*(1.0-shade18*.94),.36+.42*edge);
    diffuseColor.a=.71+.24*edge;
    #include <opaque_fragment>`)
 }
 material.needsUpdate=true
}
function cloth18(g,s){
 const {w,b,d}=s,front=b+.04,span=d-front
 // Continuous folded canopy, supported by bows underneath the load straps.
 const surf=(t,f)=>{
  const theta=t*pi*.5,seat=sin(pi*f*7)
  const sag=.12*seat*seat,fold=.034*cos(t*30+3*f)*cos(t*4.2+f*20)+.019*sin(59*t-6*f)
  const k=sin(theta)
  return [k*(w+.046+fold),2.47+(1-t**4)*(.841-sag+fold)-.05*t*t,front+span*f]
 }
 const clothBase=0x315055
 for(let j=0;j<42;j++)for(let k=0;k<36;k++){
  let f=j/42,f2=(j+1)/42,u=k/18-1,u2=(k+1)/18-1
  quad16(clothBase,surf(u,f),surf(u2,f),surf(u2,f2),surf(u,f2))
 }
 for(let f of [0,1])for(let j=0;j<36;j++){
  let a=surf(j/18-1,f),b=surf((j+1)/18-1,f)
  quad16(0x345251,a,b,[b[0],2.43,b[2]],[a[0],2.43,a[2]])
 }
 const cloth=mesh16(g)
 soften18(cloth.geometry)
 cloth.material=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.94})
 cloth.material.onBeforeCompile=s=>{
  s.uniforms.grain18={value:grainMap}
  s.vertexShader='varying vec3 cloth18;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ncloth18=position;')
  s.fragmentShader='uniform sampler2D grain18;varying vec3 cloth18;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float a=texture2D(grain18,cloth18.xz*.061+cloth18.y*.04).r;
   float b=texture2D(grain18,cloth18.zx*.008+cloth18.y*.015).r;
   diffuseColor.rgb*=.71+.44*a+.31*b+.065*sin(cloth18.y*49.+a*1.2);`)
 }
 for(let j=0;j<=7;j++){
  let f=j/7
  for(let k=-12;k<12;k++){
   const at=t=>{let p=surf(t/12,f);p[1]+=.022;p[0]*=1.014;return p}
   line16(0xae9c7b,at(k),at(k+1),.029)
  }
  for(let a of [-1,1]){
   let x=a*(w+.067),z=front+f*span
   line16(0xc2ac83,[x,2.51,z],[x,2.136,z+.044],.023)
   box(0x343733,x,2.136,z,.066,.086,.112)
  }
 }
 for(let a of [-1,1]){
  line16(0xc7af78,[a*w,2.43,d+.046],[a*.38,3.27,d+.046],.034)
  line16(0xb69c70,[a*.38,3.27,d+.046],[0,2.46,d+.046],.026)
 }
 mesh16(g)
}
function tailArt18(g,s){
 const {i,d,w,bus,truck,van,pick,top,accent,belt,c,custom,h,rake,f,b}=s
 const black=0x172430,steel=0x98a1a2,gold=0xefba4f
 let long=i===5
 // Raised rims, reflective chevrons, mud flaps, catches and lower bumper.
 if(!long)for(let a of [-1,1]){
  const x=(w-.205)*a
  box(0x182027,x,.346,d-.226,.342,.464,.05)
  for(let j=0;j<3;j++)box(0x999483,x,.159+j*.043,d-.194,.296,.018,.018)
  if(truck||pick){
   for(let k=0;k<4;k++)box(k%2?0xa62817:0xeee3b9,a*(.378+k*.18),.534,d+.124,.17,.071,.025,-a*.18)
   if(i!==4){
    let upper=pick?1.39:2.47
    for(let j of [1,2]){
     let pos=a*(w-.1-(j-1)*.21)
     box(black,pos,(upper+1)/2,d+.056,.065,upper-1,.049)
     box(steel,pos,(upper+1)/2,d+.082,.038,upper-.998,.019)
     for(let y of [1.12,upper-.095])box(steel,pos,y,d+.096,.094,.078,.045)
    }
   }
  }else{
   let x=a*(w-.104)
   for(let j=0;j<3;j++){
    box(j===1?0xffbf49:0xb53125,x,top-.13-j*.097,d+.031,.072,.068,.063)
   }
   if(bus){
    for(let j=0;j<10;j++)box(0x253038,a*.865,1.02+j*.048,d+.081,.154,.022,.028)
    box(steel,a*.75,.63,d+.11,.32,.038,.061)
    for(let j=0;j<3;j++)box(0x9b1a13,a*(.57+j*.11),.474,d+.139,.09,.042,.018)
   }
   if(van){
    box(0x253038,x,.807,d+.03,.088,.671,.027)
    box(0xe32e18,x,1.21,d+.063,.085,.267,.034)
    box(0xc0c8cb,x,.605,d+.062,.08,.102,.042)
   }
  }
  if(i!==8){
   part(cyl,0x676966,x,.273,d-.11,.103,.47,.103,0,0,pi/2)
   part(cyl,0x141516,x,.273,d+.133,.084,.015,.084,0,0,pi/2)
  }
 }
 mesh16(g,'chrome12')
 if(i===2||i===3){
  const z=d+.114
  // Painted lotus medallions, lines and reflective triangles.
  for(let a of [-1,1]){
   let x=.832*a
   for(let j=0;j<8;j++){
    let t=j*pi/4
    bead12(j%2?0xf7d260:0xe97742,x+.087*cos(t),1.782+.087*sin(t),z,.073,.149,.017,-t+pi/2)
   }
   part(cyl,0xcf3218,x,1.782,z+.016,.102,.02,.102,0,0,pi/2)
   for(let j=0;j<3;j++){
    let x0=a*(.35+j*.177)
    box(j%2?0x169d95:0xeb4b24,x0,1.287,z,.113,.209,.023,-a*.57)
   }
   for(let j=0;j<3;j++)box(j%2?0xe33221:0xffec96,a*(.3+j*.18),2.287,z,.155,.062,.028)
   line16(black,[a*.84,1.378,z],[a*.96,1.079,z],.046)
  }
  if(i===3)label(g,'बिस्तारै',1.31,.34,0,1.77,z,'#482821','#ffecc6')
  if(i===2&&!custom.art)label(g,'फेरि भेटौँला',1.21,.221,0,2.137,z,'#155554','#fff6c9')
  mesh16(g)
 }
 if(bus||van){
  // Slightly convex reflective rear window; silver rain channels follow the roof.
  let z=d+.059,height=top-belt
  for(let j=-10;j<10;j++){
   const p=(t,k)=>[t*.795*w,belt+.074+(height-.152)*k,z+.014*(1.-t*t)]
   quad16(0x223846,p(j/10,0),p((j+1)/10,0),p((j+1)/10,1),p(j/10,1))
  }
  mesh16(g,'glass')
  for(let a of [-1,1]){
   let x=a*(w-.182)
   line16(0x889397,[x,h-.043,f+rake+.35],[x,h-.043,d-.295],.026)
   for(let j=0;j<3;j++){
    let dx=a*(.21+j*.105)
    part(cyl,0xca2a24,dx,top+.087,d+.123,.044,.019,.044,0,0,pi/2)
   }
   if(i===0&&!state.roof11){
    line16(0x1f2e37,[a*.751,h+.129,-1.63],[a*.751,h+.129,d-.33],.045)
    for(let j=0;j<4;j++)box(black,a*.749,h+.049,-1.62+j*1.334,.07,.157,.093)
   }
  }
  if(i===0&&!state.roof11)for(let j=0;j<6;j++)box(0x556168,0,h+.114,-1.61+j*.798,1.49,.04,.047)
  if(bus){
   box(0x232f35,0,h+.026,d-1.11,.99,.061,.82)
   box(0xadbab6,0,h+.084,d-1.11,.948,.071,.76)
   if(i===7||i===1){
    for(let x of [-.986,-.669])box(steel,x,2.13,d+.18,.044,2.73,.043)
    for(let k=0;k<10;k++)box(steel,-.828,.83+k*.284,d+.182,.341,.033,.04)
   }
  }
  mesh16(g,'chrome12')
  if(i===0)label(g,'माइक्रो',.56,.134,0,1.134,d+.119,'#154259','#f6eee2')
  if(i===8)label(g,'EV  /  १००% विद्युत्',1.26,.225,0,1.39,d+.117,'#116755','#fff')
  if(i===9)label(g,'SCHOOL BUS',1.43,.253,0,1.42,d+.119,'#fbd04d','#212732')
  if(i===10)label(g,'YATRA   /   PARCEL',1.12,.194,0,1.12,d+.121,'#e1b675','#1c2126')
 }
 if(i===4){
  for(let x of [-1,1])box(0x444e52,x*.46,3.28,1.16,.055,.088,5.96)
  for(let z=-1.4;z<4;z+=.36)box(steel,0,3.281,z,.85,.06,.146)
  for(let j=0;j<4;j++)box(j%2?0xe6e6db:0xde3420,.48,1.53+j*.107,d-.105,.5,.094,.041)
  mesh16(g,'chrome12')
 }
 if(i===6){
  for(let side of [-1,1]){
   line16(black,[side*.82,1.41,b+.5],[side*.82,1.94,b+.25],.068)
   line16(black,[side*.82,1.94,b+.25],[side*.82,1.423,b+1.144],.055)
  }
  box(black,0,1.94,b+.25,1.68,.076,.067)
  for(let i=-5;i<=5;i++)box(0x273136,i*.135,.913,(d+b)/2,.049,.049,d-b-.26)
  mesh16(g,'chrome12')
  label(g,'4×4',.34,.109,.512,1.231,d+.112,'#222832','#ffeece')
 }
 if(long&&running9?.pivot&&!running9.pivot.userData.rear18){
  let t=running9.pivot;t.userData.rear18=true
  for(let a of [-1,1]){
   box(0x172734,a*.57,2.42,9.48,1.111,2.61,.046)
   box(0x255458,a*.57,2.42,9.524,1.064,2.56,.068)
   for(let j=0;j<4;j++)box(0x1f4048,a*.57,1.46+j*.635,9.56,1.029,.445,.055)
   for(let x of [.25,.88]){
    box(steel,x*a,2.44,9.61,.044,2.74,.048)
    box(steel,x*a,1.678,9.649,.187,.053,.055)
    for(let y of [1.21,2.8,3.6])box(0x767c7c,a*x,y,9.62,.12,.091,.081)
   }
   for(let j=0;j<3;j++)box(j%2?0xffe7ba:0xda5420,a*(.27+j*.19),.81,9.601,.174,.074,.063)
  }
  mesh16(t,'chrome12')
  label(t,'YATRA',.505,.166,-.56,3.18,9.647,'#24515b','#ebeada')
 }
 // Slim metal side strips, fasteners, roof antenna and front windscreen pennants.
 for(let a of [-1,1]){
  const end=truck||pick?b:d
  for(let z=f+.25;z<end-.19;z+=.77)box(steel,a*(w+.016),belt-.11,z,.019,.021,.019)
  if(i===2||i===3){
   for(let j=0;j<7;j++){
    const z=b+.44+j*(d-b-.15)/7
    box(0xe46c35,a*(w+.029),1.304,z,.025,.12,.43)
    for(let y of [1.12,2.435])box(steel,a*(w+.061),y,z,.04,.06,.059)
   }
  }
 }
 line16(0x17212a,[w*.63,h-.034,f+rake+.44],[w*.61,h+.37,f+rake+.579],.022)
 mesh16(g)
}
// Road traffic shares a small set of detailed meshes, with distance culling in traffic9.
const trafficCache18=[],trafficMat18=new T.MeshPhongMaterial({side:T.DoubleSide,vertexColors:true,shininess:37,specular:0x35393a,envMap:env,reflectivity:.09,combine:T.MixOperation})
const tyreShadow18=new T.MeshBasicMaterial({color:0x131618,map:softShadow,opacity:.74,transparent:true,depthWrite:false})
let serial18=0
function roadBody18(k){
 const g=new T.Group(),q=specs[k],w=q.w/2,d=q.l/2,h=q.h,R=k?.474:.36,back=k===2?-d+2.42:d
 const index=k*4+(serial18++%4)
 g.userData.family18=index
 if(!trafficCache18[index]){
 const c=[0xe5e2d8,0x879499,0xeee8cf,0xf4f4f1,0xb84634,0x20717e,0x237653,0xdfb02b,0xc96624,0x136a83,0xa43b35,0x185d52][index]
 const stripe=[0xc7452f,0x1b516e,0x2f748d,0x713939,0xffd14c,0x87cad1][index%6]
 const panel=0x151e27,lean=[.61,.41,.18][k]+[-.09,.07,.17,0][index%4]
 const shape=(y,X,z)=>[[-X+.12,y,-d+z],[X-.12,y,-d+z],[X,y,-d+.157+z],[X,y,back-.13],[X-.109,y,back],[-X+.109,y,back],[-X,y,back-.13],[-X,y,-d+.157+z]]
 let last=null
 for(let [y,x,z,col] of [[.36,w-.1,.083,c],[.54,w,0,c],[h*.492,w,.01,c],[h*.87,w-.084,lean,0x1e3643],[h-.055,w-.104,lean+.08,c],[h,w-.188,lean+.15,c]]){
  const ring=shape(y,x,z)
  if(last)for(let j=0;j<8;j++)quad16(col,last[j],last[(j+1)%8],ring[(j+1)%8],ring[j])
  last=ring
 }
 box(c,0,h-.039,(back-d+lean+.15)/2,w*2-.375,.077,back+d-lean-.17)
 box(panel,0,.463,0,q.w-.24,.31,q.l-.13)
 box(panel,0,.93,-d-.031,1.18,.46,.093)
 for(let j=0;j<4;j++)box(0xbac6c6,0,.76+j*.097,-d-.093,1.08,.031,.034)
 box(0x861f21,0,.498,-d-.079,.58,.149,.028)
 box(panel,0,.469,d-.034,q.w,.173,.21)
 box(0x8c2124,0,.608,d+.027,.53,.148,.025)
 if(index===9){
  part(cyl,0xc9d1ce,0,1.91,1.24,2.24,q.l-2.57,2.24,0,0,pi/2)
  for(let j=0;j<4;j++)part(cyl,j%2?stripe:panel,0,1.91,-1+j*1.5,2.28,.117,2.28,0,0,pi/2)
 }else if(index===10){
  box(0xaf4534,0,1.99,1.23,q.w,2.74,q.l-2.51)
  for(let a of [-1,1])for(let j=0;j<17;j++)box(0x993725,a*w,2,-1.33+j*.31,.06,2.61,.071)
 }else if(k===2){
  box(0x20555a,0,1.512,1.22,q.w,1.68,q.l-2.51)
  box(0x41534e,0,2.564,1.22,q.w+.037,.576,q.l-2.49)
  for(let j=0;j<7;j++)box(0xa0a98b,0,2.888,-1.362+j*.86,q.w+.08,.05,.053)
 }else if(k===1)box(0xc6d2d0,0,h+.098,.44,1.49,.24,3.24)
 for(let a of [-1,1]){
  const side=a*w
  box(stripe,side,h*.396,(back-d)/2,.045,.094,back+d-.21)
  box(0xf1d998,side,h*.355,(back-d)/2,.05,.041,back+d-.21)
  for(let z=-d+.12+lean;z<back-.21;z+=1.284){
   box(panel,side*.963,h*.679,z,.081,h*.408,.064,0,0,0)
   box(c,side*.988,h*.824,z+.452,.054,.04,.87)
  }
  for(let z of [-d+q.l*.196,d-q.l*.196]){
   part(cyl,0x171a1e,side*.948,R,z,2*R,.34,2*R,pi/2)
   part(cyl,0x929c9f,a*(w+.124),R,z,R*1.26,.073,R*1.26,pi/2)
   part(cyl,0x414549,a*(w+.165),R,z,R*.56,.038,R*.56,pi/2)
   for(let j=0;j<6;j++){
    let theta=j*pi/3
    box(0x272a2b,a*(w+.169),R+R*.46*sin(theta),z+R*.46*cos(theta),.023,.059,.071)
   }
  }
  box(0x1c2327,side*1.104,h*.672,-d+.4,.174,.4,.129)
  box(0x151d2a,side*.813,.933,-d-.057,.42,.25,.12)
  box(0xe9e1cc,side*.813,.94,-d-.124,.358,.168,.04)
  box(0xf79329,side*.924,.921,-d-.154,.059,.158,.044)
  box(0xe74623,side*.799,.961,d+.037,.173,.427,.089)
  box(0xe8cd98,side*.799,.988,d+.087,.161,.102,.021)
  const x=side*.47,base=h*.525
  box(panel,x,base,-d+.019,w*.68,.036,.044,.1)
  if(index===8||index===11)for(let j=0;j<7;j++)box(0xcda266,a*(w+.024),1.788,-1.362+j*.86,.082,2.22,.066)
  if(k===1)for(let j=-2;j<3;j++)box(panel,side,.74,j*1.31,.03,.71,.035)
 }
 if(index===0||index===5){
  for(let a of [-1,1])box(panel,a*w*.72,h+.13,0,.045,.212,q.l*.67)
  for(let j=-3;j<=3;j++)box(0x727e83,0,h+.09,j*q.l*.11,w*1.5,.045,.042)
 }else if(index===7)for(let a of [-1,1])for(let j=0;j<3;j++)box(panel,a*w,h*.556+j*.174,0,.051,.037,q.l*.87)
 if(index===3)box(0xf9b439,0,h+.103,0,.69,.174,.317)
 const body=batch(g);body.material=trafficMat18;body.castShadow=body.receiveShadow=true;pack13(body)
 const sh=new T.Mesh(new T.PlaneGeometry(q.w*1.48,q.l*1.24),tyreShadow18);sh.rotation.x=-pi/2;sh.position.y=.074;g.add(sh)
 trafficCache18[index]=g.children.slice()
 }else for(let m of trafficCache18[index])g.add(m.clone())
 scene.add(g);return g
}
for(let [j,a] of [...traffic,...followers].entries()){
 const g=a.m
 for(const o of g.children){o.geometry.dispose();if(o.material!==mat)o.material.dispose()}
 g.clear()
 const updated=roadBody18(j<traffic.length?j%3:a.k)
 g.add(...updated.children.slice());updated.removeFromParent()
}
// Workshop with a ribbed roof, diffuse window light, roof trusses, storage and a service trolley.
const garageDay18={value:0}
function workshop18(){
 const steel=0x2b393e,edge=0x636f72,safety=0xd09435
 const white=0xc7cec8,deep=0x193136
 // Extend the inspection floor for the articulated trailer.
 depot.children.find(o=>o.material?.isMeshBasicMaterial&&o.material.map)?.position.set(-1,5,9.55)
 for(let x=-7;x<=11;x+=3){
  box(0x2a3a41,x,8.4,-4,.12,.18,27)
  for(let z=-16;z<10;z+=4)line16(edge,[x,7.7,z],[x+3,8.5,z],.061)
 }
 for(let a of [-1,1]){
  const x=a===-1?-7.53:10.9
  for(let j=0;j<9;j++){
   const z=8-j*3.08
   box(0x48545a,x,2.11,z,.21,4.16,3.09)
   box(safety,x-a*.124,2.1,z,.054,.071,3.09)
   box(deep,x-a*.118,1.013,z,.07,2.018,3.09)
   box(white,x,7.37,z,.16,2.03,3.08)
   for(let i=0;i<3;i++){
    box(steel,x-a*.205,5.358,z-1.43+i*1.024,.134,2.795,.084)
   }
   box(0x323f43,x-a*.14,5.316,z,.182,.097,3.158)
   box(steel,x-a*.182,3.993,z,.36,.217,3.146)
   box(steel,x-a*.193,4.01,z+1.47,.31,8.1,.258)
   box(safety,x-a*.198,1.094,z+1.47,.32,2.16,.282)
  }
 }
 for(let z=-17;z<10;z+=.43){
  box(0x39484d,1.5,8.69,z,19.7,.14,.44)
  box(0x566464,1.5,8.58,z,19.7,.081,.066)
 }
 box(0x263a42,1,3.65,-17,19.5,9.8,.18)
 for(let k=0;k<28;k++)box(0x657171,1,k*.228,-16.81,8.9,.202,.13)
 for(let a of [-1,1])for(let j=0;j<3;j++){
  const x=a>0?6.22:-5.92,z=-5.42+j*5
  for(let t of [-1,1])box(0x405564,x,.95,z+t*1.738,.77,1.94,.063)
  for(let i=0;i<3;i++){
   box(0x56626a,x,i*.88+.14,z,.819,.09,3.55)
   for(let n=0;n<6;n++){
    const col=[0x853323,0x987633,0x677f78,0x203746][(j+n*i)%4],y=i*.88+.39
    if(i<2)box(col,x,y,z+n*.553-1.387,.61,.422,.514)
    else{part(cyl,col,x,y,z+n*.553-1.387,.28,.422,.28);part(cyl,steel,x,y+.211,z+n*.553-1.387,.198,.047,.198)}
   }
  }
 }
 for(let j=0;j<2;j++){
  let x=j?5.28:-4.83,z=j?-5.11:1.79
  box(0x8e281d,x,.6,z,.74,.896,1.379)
  box(0x212729,x,1.08,z,.79,.064,1.41)
  for(let n=0;n<5;n++)box(edge,x+(j?-.39:.39),.272+.161*n,z,.046,.049,1.23)
  for(let a of [-1,1])for(let k of [-1,1])part(cyl,steel,x+a*.251,.127,z+k*.566,.211,.089,.211,pi/2)
 }
 const hardware=batch(depot);hardware.receiveShadow=true
 // Non-shadow-casting ceiling lets sunlight stand in for large, soft strip lights.
 for(let x of [-7.53,10.9])for(let j=0;j<9;j++)box(0xc6e1ed,x,5.227,8-j*3.08,.107,2.37,3.081)
 for(let z=-14;z<10;z+=4)for(let x of [-3.7,3.7])box(0xfff8d7,x,7.53,z,.64,.097,3.31)
 batch(depot).material=new T.MeshBasicMaterial({vertexColors:true})
 label(depot,'सवारी मर्मत   /   SERVICE',4,.58,-7.151,3.33,2.31,'#132e35','#ffdb7a',pi/2)
 label(depot,'YATRA     •     FLEET CARE',4.86,.68,1,6.89,-16.723,'#102327','#e6e8d9')
 const finish=new T.MeshPhongMaterial({vertexColors:true,shininess:16,specular:0x42464a,side:T.DoubleSide})
 finish.onBeforeCompile=s=>{
  s.uniforms.grain18={value:grainMap};s.uniforms.tar18={value:groundTex18}
  s.vertexShader='varying vec3 workshop18;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nworkshop18=position;')
  s.fragmentShader='uniform sampler2D grain18,tar18;varying vec3 workshop18;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec2 uv18=workshop18.xz;
   if(workshop18.y<.012){
    vec3 texel18=texture2D(tar18,vec2(.011,.511)+abs(fract(uv18*.048)*2.-1.)*.478).rgb;
    float wear18=texture2D(grain18,uv18*.011).r;
    diffuseColor.rgb*=vec3(.81)+texel18*.96+wear18*.29;
    diffuseColor.rgb*=1.-.37*exp(-abs(abs(workshop18.x)-.88)*6.);
    diffuseColor.rgb*=1.-.32*smoothstep(3.6,6.5,abs(workshop18.x));
   }
   `)
 }
 floor12.material=finish
}
workshop18()
// The orbital camera can leave the service bay. Cut away only its near wall and
// storage on that side, including their signs. The floor stays continuous.
const bayView18={value:new V()}
function orbitBay18(){
 for(const part of depot.children){
  if(!part.isMesh)continue
  if(part.material===mat)part.material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,flatShading:true})
  const material=part.material,old=material.onBeforeCompile,source=material.customProgramCacheKey()
  material.onBeforeCompile=(s,renderer)=>{
   old.call(material,s,renderer)
   s.uniforms.bayView18=bayView18
   s.vertexShader='varying vec3 bay18;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nbay18=(modelMatrix*vec4(position,1.)).xyz;')
   s.fragmentShader='uniform vec3 bayView18;varying vec3 bay18;\n'+s.fragmentShader.replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
   if(bay18.y>40.03){
    vec3 p=bay18-vec3(0.,40.,120.);
    if((p.x>4.1&&bayView18.x>3.45)||(p.x< -3.94&&bayView18.x< -3.45))discard;
    if((p.z>9.1&&bayView18.z>7.)||(p.z< -16.1&&bayView18.z< -14.))discard;
    if(p.y>7.35&&bayView18.y>6.65)discard;
   }`)
  }
  material.customProgramCacheKey=()=>source+'-workshop18';material.needsUpdate=true
 }
}
orbitBay18()

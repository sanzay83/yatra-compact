// coach18.js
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

;
// fleet19.js
// Yatra 1.8. Dimensions in local vehicle space. Fixed details merge into the existing finish batches.
const damage19={value:0},profiles19=[
 ['RIVER   •   12',0x13898c,0x193441],['SAGARMATHA   •   34',0xd9a550,0x202730],
 ['CARRIER   •   4T',0xf49d36,0x432f29],['QUARRY   •   10T',0xf79828,0x343235],
 ['TRANSIT   •   14T',0x9bcccf,0x234355],['TRACTOR   •   20T',0xc8cdd1,0x282934],
 ['TRAIL   •   4×4',0xc68550,0x332d2b],['LUXE   •   32',0xd7a25e,0x301e28],
 ['CITY   •   EV',0x3de2c2,0x133c43],['SCHOOL   •   30',0xffc947,0x24282c],['EXPRESS   •   2T',0xd89249,0x313944],['VALLEY   •   TAXI',0xfbb825,0x222427]
]
function vehicle19(r,s){
 const {i,w,h,f,b,d,belt,top,low,rake,c,accent,bus,truck,van}=s,g=r.parts
 const ink=0x111c23,al=0xc5cdd4,gold=0xe6ac48,bone=0xf4eeda
 structure20(r,s)
 // Paired sidewall ribs, directional wear bars, flexible shocks on each axle.
 for(let v of r.rollers){
  let {a,z,hub,wheel,R}=v
  for(let j=0;j<24;j++){
   const t=j*pi/12
   box(0x363639,a*.128,R*.799*cos(t),R*.799*sin(t),.009,.031,.011,0,0,t)
   if(j%3===0)box(0x616162,a*.127,R*.739*cos(t),R*.739*sin(t),.009,.015,.055,0,0,t)
  }
  mesh16(wheel)
  const damper=v.damper=group16(hub,-a*.286,0,0)
  part(cyl,al,0,.257,0,.035,.29,.035)
  for(let j=0;j<6;j++)part(cyl,j%2?0x394044:0x946133,0,j*.034,0,.098,.031,.098)
  mesh16(damper,'chrome12')
 }
 r.blink19=[];r.running19=[]
 for(let a of [-1,1]){
  const y=truck?.862:bus?.953:.895
  box(0xff8819,a*(w-.103),y,f-.115,.037,.117,.024)
  box(0xffb91e,a*(w+.054),belt-.191,f+.36,.023,.066,.142)
  const indicator=batch(r.body)
  indicator.material=new T.MeshBasicMaterial({color:0xffa60f})
  r.blink19.push(indicator)
  for(let n=0;n<9;n++)box(bone,a*(w-.432+n*.037),y+.088+(bus?.145:.029)*(n/8)**2,f-.129+.042*(n/8),.036,.014,.012)
  for(let z=f+1.34;z<d-.15;z+=1.69)box(gold,a*(w+.04),bus?.499:.728,z,.025,.046,.092)
  const running=batch(r.body)
  running.material=new T.MeshBasicMaterial({vertexColors:true})
  r.running19.push(running)
 }
 if(bus||i===0){
  const door=r.devices[0],z=door.start
  r.step19=group16(r.body,-w,.254,z+.52)
  box(ink,0,0,0,.483,.076,.963)
  for(let j=-2;j<=2;j++)box(0xbab7b0,j*.087,.048,0,.052,.015,.921)
  box(gold,-.242,.013,0,.018,.075,.965)
  mesh16(r.step19)
  box(ink,-w-.027,belt*.56,z+.53,.034,belt-.37,1.038)
  for(let j=0;j<3;j++)box(j===0?gold:0x56676b,-w-.047,.405+j*.211,z+.53,.036,.046,.94)
  box(0xc2c4bc,-w-.052,belt*.68,z+.114,.027,belt*.6,.05)
  r.well19=mesh16(r.body)
 }
}
function fittings19(r,active){
 for(let v of r.rollers){
  if(!v.damper)continue
  v.damper.scale.y=clamp(1+(v.R-v.hub.position.y)*2.2,.64,1.52)
  v.wheel.scale.y=v.wheel.scale.z=active?.flat&&v.a<0&&v.z<0?.88:1
 }
 const open=r.devices[0].panel.position.z-r.devices[0].start
 if(r.step19){
  r.well19.visible=r.step19.visible=open>.035
  r.step19.position.x=-car().w*.5-.17*min(1,open*1.5)
 }
 r.blink19.forEach((o,i)=>o.visible=!!active&&fleet[state.k].userData.lights[i?'R':'L'].visible)
 r.running19.forEach(o=>o.visible=!!active&&!!active.engine&&([8,13,23].includes(modelID())||head.intensity>0))
 damage19.value=(active?.damage||0)/100
}
// RHD dashboard inserts. Reuse the same switch banks across vehicle selections.
const cabs19=[]
function cabin19(){
 for(const [i,[name,trim,base]] of profiles19.entries()){
  let panel=group16(cab)
  cabs19.push(panel)
  box(base,0,-.262,-.673,1.33,.041,.037)
  box(trim,0,-.241,-.649,1.30,.004,.009)
  box(base,.415,-.199,-.68,.217,.087,.014)
  if([2,3,4,5].includes(i)){
   for(let j=0;j<3;j++){
    let x=.345+.067*j
    part(cyl,0x959ca2,x,-.193,-.664,.058,.009,.058,0,0,pi/2)
    part(cyl,0x111c25,x,-.193,-.658,.052,.008,.052,0,0,pi/2)
    box(trim,x,-.188,-.651,.003,.027,.005,.45*j-.6)
   }
  }else if([0,6,10].includes(i)){
   for(let x of [.366,.469]){
    part(cyl,trim,x,-.194,-.665,.078,.009,.078,0,0,pi/2)
    part(cyl,0x1b232e,x,-.194,-.659,.069,.009,.069,0,0,pi/2)
    for(let j=-2;j<=2;j++)box(0x6e7c85,x,-.194+j*.01,-.649,.049,.003,.004)
   }
  }else{
   for(let j=0;j<9;j++)box(j%3?trim:0x5e737b,.333+j*.021,-.187,-.658,.012,.032,.014)
   for(let a of [-1,1])for(let j=0;j<5;j++)box(j%2?base:trim,a*(.565+.016*j),.1,-.839,.019,.435,.018)
  }
  batch(panel)
  label(panel,name,.166,.032,.397,-.226,-.65,'#0d1921','#ffe0a4')
  panel.visible=false
 }
 hands12.forEach(({a,hand})=>{
  for(let j=-2;j<=2;j++)box(0x917451,a*.004+j*.009,-.03,.042,.004,.002,.003)
  box(0x121921,0,-.059,.022,.071,.029,.057)
  if(a<0){
   part(cyl,0xc7974f,0,-.059,.054,.036,.009,.036,0,0,pi/2)
   part(cyl,0x182638,0,-.059,.06,.03,.006,.03,0,0,pi/2)
   box(bone19,0,-.054,.065,.002,.012,.001,.26)
   box(bone19,.004,-.059,.065,.009,.002,.001)
  }
  batch(hand)
 })
}
const bone19=0xe6e7dc
cabin19()


;
// district19.js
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


;
// climate19.js
// Three-dimensional close vegetation over the distant leaf silhouettes.
// Instance two small meshes, keeping just the nearby branches in the depth pass.
const woods19=[],bark19=new T.CylinderGeometry(.24,.42,1,7),crowns19=new T.IcosahedronGeometry(.5,0)
function grove19(fir){
 const stem=0x5a4731
 part(bark19,stem,0,.318,0,.058,.651,.057)
 for(let j=0;j<(fir?18:14);j++){
  let a=2.4*j,t=j/(fir?18:14),y=.244+t*.584
  let reach=(fir?.46*(1-t*.96):.353*sin(.186+t*2.93))*(.7+.29*noise18(j,51))
  let x=reach*sin(a),z=reach*cos(a),h=y+(fir?.019:.139)
  line16(j%2?stem:0x42392a,[0,y,0],[x*.85,h,z*.85],.018*(1-t*.68))
  line16(stem,[x*.51,y+.05,z*.51],[x*.74,h+.065,z*.556],.009)
  for(let k=0;k<2;k++){
   const tone=(fir?[0x233c27,0x355336,0x3b5333]:[0x516329,0x637636,0x8a9541])[j%3]
   let r=fir?.213*(1.22-t*.88):.135+.078*noise18(j,k)
   part(crowns19,tone,x*(k?.92:.51),h+.035*k,z*(k?.92:.51),r,fir?.059:.118,r*1.08,-.23,a,.187)
  }
 }
 let seedMesh=batch(new T.Group())
 let material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 let m=new T.InstancedMesh(seedMesh.geometry,material,60)
 m.castShadow=m.receiveShadow=true;m.frustumCulled=false;m.visible=false
 m.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking})
 material.onBeforeCompile=m.customDepthMaterial.onBeforeCompile=shader=>{
  shader.uniforms.clock19=time18
  shader.uniforms.bark19={value:grainMap}
  shader.vertexShader='varying vec3 g19;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ng19=position;')
  shader.fragmentShader='uniform sampler2D bark19;varying vec3 g19;\n'+shader.fragmentShader.replace('#include <alphatest_fragment>',`#include <alphatest_fragment>
   vec2 forest19=vec2(g19.x+g19.z*.71,g19.y+.39*g19.z);
   float scatter19=texture2D(bark19,forest19*1.36).r;
   float gap19=texture2D(bark19,forest19*.434).r;
   if(length(g19.xz)>.035&&scatter19*.61+gap19*.39<.471)discard;
   #ifdef USE_COLOR
    diffuseColor.rgb*=.37+scatter19*.84+gap19*.61;
   #endif`)
  shader.vertexShader='uniform float clock19;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
  transformed.x+=position.y*position.y*.021*sin(2.06*clock19+instanceMatrix[3].z+4.*position.z);`)
 }
 leafLight60(material,false)
 scene.add(m);return m
}
let lastWood19=-1,region19='',woodCam19=new V(),near19=new T.Object3D()
function trees19(m,t){
 const high=state.quality>0&&!state.eco,world=isWorld()
 if(!high||mode==='menu'){for(let tree of woods19)tree.visible=false;region19='';return}
 if(!woods19.length)woods19.push(grove19(false),grove19(true))
 const key=state.quality+':'+world+':'+perfTier42()
 if(region19===key&&t-lastWood19<[300,450,650][perfTier42()]&&woodCam19.distanceToSquared(m.position)<64)return
 region19=key;woodCam19.copy(m.position);lastWood19=t
 let scatter=[],r=state.flag19?71:state.quality===3?57:state.quality===2?44:31
 for(let tree of woods19){tree.visible=true;tree.count=0}
 const consider=o=>{
  if(!o.userData.trees19||woodCam19.distanceToSquared(o.geometry.boundingSphere.center)>(r+o.geometry.boundingSphere.radius)**2)return
  for(let row of o.userData.trees19){
   if(row[7])continue
   let d=(row[0]-woodCam19.x)**2+(row[2]-woodCam19.z)**2
   if(d<r*r)scatter.push([d,row])
  }
 }
 if(world){for(let o of static9)consider(o)}
 else for(let group of sections.values())for(let o of group)consider(o)
 scatter.sort((a,b)=>a[0]-b[0])
 for(let [d,[x,y,z,h,w,i,v]] of scatter){
  let tree=woods19[i%2]
  if(tree.count>=treeBudget46(state.flag19?60:[0,12,24,42][state.quality],perfTier42()))continue
  near19.position.set(x,y,z);near19.scale.set(w,h,w);near19.rotation.y=v*6.28
  near19.updateMatrix()
  tree.setMatrixAt(tree.count++,near19.matrix)
 }
 for(let tree of woods19)tree.instanceMatrix.needsUpdate=true
}
// Atmospheric perspective and two slow cloud layers. Shadow depth shares the foliage sway clock.
const skyPos19={value:new V()},moonPos48={value:new V(.31,.37,-1)},moonPhase48={value:1},moonSide48={value:1},reflect19={value:range18}
Object.assign(sky.material.uniforms,{solar19:skyPos19,moonPos48,moonPhase48,moonSide48,dust19:{value:grainMap},time19:time18})
sky.material.fragmentShader=sky.material.fragmentShader.replace('varying vec3 v;',`
uniform sampler2D dust19;
uniform vec3 solar19;
uniform vec3 moonPos48;
uniform float moonPhase48,moonSide48;
uniform float time19;
varying vec3 v;
float cloud19(vec2 p){
 vec2 d=vec2(time19*.00022,time19*.00004);
 return .53*texture2D(dust19,p+d).x+.28*texture2D(dust19,p*2.21+d*1.84).x+.13*texture2D(dust19,p*5.71+d*2.79).x+.06*texture2D(dust19,p*12.41+d*6.12).x;
}`).replace('vec3 sun=normalize(vec3(.42*east10,.5-.41*darkness,-1.));',`
 vec3 sun=normalize(solar19);
 vec2 plane19=d.xz*.010/max(.12,d.y);
 float shape19=cloud19(plane19);
 float bank19=smoothstep(.584-.164*cloud,.807-.101*cloud,shape19)*smoothstep(.72,1.15,y);
 vec3 wool19=mix(vec3(.93,.95,.99),vec3(.39,.495,.59),smoothstep(.58,.72,shape19)*(.39+.55*cloud));
 day=mix(day,wool19,bank19*.77);
 `).replace('1.-smoothstep(.011,.014,gap)','(1.-bank19*.73)*(1.-smoothstep(.011,.014,gap))').replace('gl_FragColor=vec4(mix(day,night',`
 float stars19=step(.998,texture2D(dust19,d.xy*.76).r)*smoothstep(.48,.95,y);
 night+=vec3(.26,.31,.44)*(.045*bank19+stars19*.54*(1.-cloud));
 vec3 moonNorm48=normalize(moonPos48);
 float moon19=length(d-moonNorm48);
 vec3 moonRight48=normalize(cross(vec3(0.,1.,0.),moonNorm48));
 vec2 moonUV48=vec2(dot(d-moonNorm48,moonRight48),dot(d-moonNorm48,cross(moonNorm48,moonRight48)))/.019;
 float limb48=sqrt(max(0.,1.-moonUV48.y*moonUV48.y));
 float lit48=smoothstep(-.06,.06,moonSide48*moonUV48.x-(1.-2.*moonPhase48)*limb48);
 float disc48=(1.-smoothstep(.018,.020,moon19))*lit48;
 night+=vec3(.61,.72,.92)*(1.-cloud)*(.092*moonPhase48*exp(-moon19*13.)+disc48)*smoothstep(0.,.075,moonNorm48.y);
 gl_FragColor=vec4(mix(day,night`)
const oldLand19=land18.onBeforeCompile
land18.onBeforeCompile=s=>{
 oldLand19(s)
 s.uniforms.fieldTint46=fieldTint46
 s.fragmentShader='uniform vec3 fieldTint46;\n'+s.fragmentShader.replace('float fine=1.-smoothstep(12.,88.,dist);','float fine=1.-smoothstep(12.,88.,dist);').replace('}else if(layer>3.5&&layer<4.5){','diffuseColor.rgb*=fieldTint46;}else if(layer>3.5&&layer<4.5){')
 s.uniforms.glints32={value:glints32}
 Object.assign(s.uniforms,{range19:reflect19,solar19:skyPos19,cloud19:sky.material.uniforms.cloud,bend19:sky.material.uniforms.bend18})
 s.fragmentShader='uniform vec4 glints32[5];uniform sampler2D range19;uniform vec3 solar19;uniform float cloud19,bend19;\n'+s.fragmentShader.replace('float pool=smoothstep(.25,.87,macro+grain*.16);',`
  float patch19=texture2D(grain18,p*.00184).r;
  float pool=smoothstep(.59-.127*rain18,.704-.088*rain18,patch19*.71+macro*.22+grain*.07);
  vec3 ray19=normalize(place18-cameraPosition);
  vec3 reflection19=reflect(ray19,vec3(0.,1.,0.));
  float shine19=pow(max(0.,dot(normalize(solar19),reflection19)),95.);
  outgoingLight+=vec3(.97,.64,.32)*shine19*sun18*(.05+.34*rain18);
  if(rain18>.05&&quality18>.5){
   vec2 drop26=p*.82;
   float rings26=sin(length(fract(drop26)-.5)*38.-clock18*11.)*(1.-smoothstep(.09,.49,length(fract(drop26)-.5)));
   float up19=reflection19.y+.012*rain18*pool*rings26+.011*sin(36.*p.y+clock18*5.)+.016*(grain-.5);
   float u19=1.-abs(fract(atan(ray19.x,-ray19.z)/3.14159+.216+bend19)*2.-1.);
   vec3 mirror19=texture2D(range19,vec2(u19,clamp(.084+up19*2.6,.025,.97))).rgb;
   mirror19=mix(mirror19,vec3(.36,.449,.51),cloud19*.49);
   outgoingLight=mix(outgoingLight,mirror19*(.034+.74*sun18),rain18*(.045+.62*pool)*(.27+.73*glint));
   vec2 axis32=normalize(ray19.xz+vec2(.00001));
   for(int b32=0;b32<5;b32++){
    vec4 lamp32=glints32[b32];
    vec2 v32=lamp32.xy-place18.xz;
    float ax32=dot(v32,axis32);
    float side32=abs(dot(v32,vec2(axis32.y,-axis32.x))+.19*rings26);
    float len32=lamp32.z>1.5?14.:6.;
    float fall32=max(0.,1.-abs(ax32-len32*.36)/len32);
    float shape32=max(0.,1.-side32/(.58+.067*max(0.,ax32)));
    vec3 colour32=lamp32.z>1.5?vec3(1.,.66,.29):lamp32.z>.5?vec3(1.,.041,.012):vec3(.87,.91,1.);
    outgoingLight+=colour32*(fall32*shape32*shape32*lamp32.w*rain18*(.22+.7*pool)*(.33+grain));
   }
  }
  `).replace('pool*.54+.16','pool*.18+.065').replace('if(mist18>.12&&quality18>.5',`
  if(quality18>1.5&&vFogDepth>30.){
   float plume19=texture2D(grain18,place18.xz*.000085+clock18*.00016).r;
   float haze19=smoothstep(30.,290.,vFogDepth)*exp(-abs(place18.y-12.)*.039);
   gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,haze19*(.085+.32*cloud19)*plume19);
  }
  if(mist18>.12&&quality18>.5`)
}
// Pooled tyre jets, with outward velocity and a short ballistic return.
const dropGeo19=new T.BufferGeometry()
dropGeo19.setAttribute('position',new T.BufferAttribute(new Float32Array(96*3),3))
const jet19=new T.Points(dropGeo19,new T.PointsMaterial({size:.076,opacity:.63,transparent:true,color:0xd8e7f2,depthWrite:false}))
jet19.frustumCulled=false;jet19.visible=false;scene.add(jet19)
function waterSpray19(m,t){
 const rain=wet(),speed=abs(tr.v),a=jet19.geometry.attributes.position
 jet19.visible=rain>.28&&speed>2.2&&cam!==1&&!walking&&!state.eco
 if(!jet19.visible)return
 jet19.position.copy(m.position);jet19.quaternion.copy(m.quaternion)
 const splash=.36+.66*(.5+.5*sin(tr.s*1.29+tr.x*.774))**4
 const draws48=Math.floor(a.count*[1,.75,.5][perfTier42()]);jet19.geometry.setDrawRange(0,draws48);
 for(let j=0;j<draws48;j++){
  let u=(t*.00235+j*.618)%1,d=j%2?1:-1,v=.01*(j*71%100)
  let x=car().w*.49+u*(.42+.93*v)*splash
  a.setXYZ(j,d*x,.12+u*(1-u)*min(3.6,.3*speed)*splash,v*.42+(j%4<2?.31:-.29)*car().l+u*speed*.31)
 }
 a.needsUpdate=true
}
const streetLight19=new T.PointLight(0xffcc82,0,24,1.67)
scene.add(streetLight19)
function climate19(t,m){
 const dark=dusk18.value,night=dark>.39,home=mode==='menu'
 const hour=home?13:scheduleHour39(tr),season=activeSeason46(),day=home?14:Math.floor(businessAge46(state,tr)/24);
 const sky48=celestial48(hour,season,day);
 skyPos19.value.set(...sky48.sun).normalize();
 moonPos48.value.set(...sky48.moon).normalize();moonPhase48.value=sky48.phase;moonSide48.value=sky48.side;
 if(!home){
  sun.position.copy(m.position).addScaledVector(skyPos19.value,90)
  sun.intensity*=1-.17*sky.material.uniforms.cloud.value
  if(night)hemi.intensity+=.08*dark
 }
 trees19(m,t);seasonFrame46()
 streetLight19.intensity=0;jet19.visible=false
 if(home)return
 if(isWorld()){
  const env=district19
  for(let [i,b] of env.boats.entries()){
   b.position.y=.493+.038*sin(t*.0024+i)
   b.rotation.set(sin(t*.0014+i)*.047,.21*cos(i*41),.056*cos(t*.002+i))
  }
  env.mist.position.y=.62-(t*.006%1.4)
  env.mist.position.x=env.mist.position.y*.385
  if(env.lamps)env.lamps.visible=night
  if(night&&lights9.length&&!state.eco){
   const l=lights9[0],dist=dist8(l.x,l.z,tr.x,-tr.s)
   streetLight19.position.set(l.x,ground8(l.x,l.z)+6.7,l.z)
   streetLight19.intensity=max(0,1-dist/36)*49
  }
 }
 waterSpray19(m,t)
}


;
// life19.js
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


;
// road19.js
// Filter steering but preserve the sign of the raw landscape input and full lock at low speed.
function progressive19(value,speed){
 const amount=abs(value),fraction=clamp((speed-3)/21,0,1)
 const bias=state.gyro&&!turn&&!padTurn?.43:.21
 return value*(1-bias*(1-amount))*(1-.25*fraction*fraction)
}
function descent19(r,grade,gas,spd,dt){
 const slope=grade*(r.rev?-1:1),down=max(0,-slope)
 const braking=keys.brake||padBrake
 // Engine braking is tied to gear and coupling. Retarder use takes heat out of the service brakes.
 const ratio=clamp(1.34-((state.gears?r.gear:1+Math.floor(spd/4.6))-1)*.165,.44,1.34)
 const available=r.engine&&!keys.clutch&&(!state.gears||r.gear)&&!gas&&!r.rev
 const demand=available?clamp((down-.018)*11.2,0,1)*ratio*clamp((spd-1.6)*.28,0,1):0
 const assist=retarder?1.47:state.gears?.52:.83
 r.down19=demand*assist*r.bite13*(r.loaded?.83:1)
 if(braking&&!r.fade17)r.heat11+=dt*spd*(down*(r.loaded?8.8:6.3)-r.down19*.51)
 if(down>.05&&spd>9&&r.heat11>325&&!retarder&&r.clock>(r.warn19||0)){
  r.warn19=r.clock+18;notice(L('Descent · Cab → Engine brake','ओरालो · इन्जिन ब्रेक'))
 }
 return r.down19
}
const horns19=[[386,482],[246,311],[195,246],[212,268],[220,293],[173,219],[402,504],[238,318],[526,658],[312,390],[363,450],[435,526]]
function airHorn19(){
 if(!state.audio||!ctx)return
 const [f,g]=typeof hornProfile48==='function'?hornProfile48(modelID()):horns19[modelID()%horns19.length],brass=heavy17()&&![8,13,23].includes(modelID())
 const at=ctx.currentTime,stop=at+(brass?.876:.566)
 for(let [j,pitch] of [f,g,f*2.006,g*1.998].entries()){
  const bell=ctx.createOscillator(),amp=ctx.createGain()
  bell.type=j<2&&brass?'sawtooth':'triangle'
  bell.frequency.setValueAtTime(pitch*.931,at);bell.frequency.exponentialRampToValueAtTime(pitch,at+.041)
  bell.frequency.linearRampToValueAtTime(pitch*.985,stop)
  let gain19=j<2?.042:.018
  amp.gain.setValueAtTime(0,at);amp.gain.linearRampToValueAtTime(gain19,at+.026)
  amp.gain.setValueAtTime(gain19*.86,stop-.12);amp.gain.exponentialRampToValueAtTime(.0001,stop)
  bell.connect(amp);amp.connect(ctx.destination);bell.start(at);bell.stop(stop+.02)
 }
 if(brass)noise17(.185,.053,1600)
}
let motor19=null
function cylinders19(throttle){
 if(!ctx||!gain)return
 if(!motor19){
  const crank=ctx.createOscillator(),filter=ctx.createBiquadFilter(),level=ctx.createGain()
  const wave=ctx.createPeriodicWave(new Float32Array(9),new Float32Array([0,.64,.3,.4,.17,.131,.16,.076,.051]))
  crank.setPeriodicWave(wave);filter.type='lowpass';filter.Q.value=.85
  crank.connect(filter);filter.connect(level);level.connect(gain);crank.start()
  motor19={crank,filter,level,last:0}
 }
 const p=motor19,t=ctx.currentTime
 if(t-p.last<.035)return
 p.last=t
 let firing=[4,6,6,4,6,6,4,6,0,6,4,4,3,0,4,6,4,4,6,6,4,4,6,0][modelID()]??4
 const rate=clamp(rpm10(),625,3750)*firing/120
 const work=(throttle?.43:.096)+(tr.loaded&&throttle?.125:0)
 motor31(p,t,rate,work);sample32(throttle)
 p.crank.frequency.setTargetAtTime(max(1,rate*(1+.006*sin(t*37))),t,.072)
 p.level.gain.setTargetAtTime(firing?work:0,t,.055)
 p.filter.frequency.setTargetAtTime((cam===1&&!windowDown?345:552)+work*851,t,.086)
}
function cabinShake19(t){
 if(cam!==1||walking||photo||tr.rev||!state.vibration)return
 let pulse=tr.engine&&![8,13,23].includes(modelID())?(sin(t*.0001047*rpm10())+.29*sin(t*.0002094*rpm10()))*(heavy17()?.00123:.00074):0
 const road=abs(tr.v)*.000034*sin(tr.wheelDist*4.9)
 camera.rotation.x+=pulse+road+clamp(tr.bounceSpeed*.014,-.007,.007)
 camera.rotation.z+=.35*road+.00049*tr.steer*abs(tr.v)
}
function queue19(){
 // A new busy shift starts with short queues on the two Kathmandu approaches.
 if((typeof modeDensity52==="function"?modeDensity52(state,tr,typeof lesson!=="undefined"&&lesson):state.density)!==3)return
 for(let j=0;j<8;j++){
  const e=roads[j<4?21:31],u=(j<4?28:34)+(j%4)*17.2
  const a=shuttles[11+j]
  let [x,y,z]=coords15(e,u,-3.45)
  if(e.i===tr.closed||dist8(x,z,tr.x,-tr.s)<24||shuttles.some(b=>b!==a&&b.active&&dist8(b.x,b.z,x,z)<14))continue
  a.e=e;a.sign=-1;a.u=u/e.l;a.speed=0;a.wait=(j%4)*.72+.15;position8(a)
 }
}
function lanes19(a,e,id,remaining,V){
 a.edge19=0
 if(e.narrow){
  let tight=Infinity
  for(let b of shuttles)if(b.active&&a!==b&&b.e===e&&b.sign!==a.sign){
   let gap=(b.u-a.u)*e.l*a.sign
   if(gap> -9)tight=min(tight,gap)
  }
  const gap=((tr.x-a.x)*e.dx+(-tr.s-a.z)*e.dz)*a.sign
  const across=abs((tr.x-a.x)*e.dz-(-tr.s-a.z)*e.dx)
  if(gap> -10&&across<6.6&&a.sign*(sin(tr.yaw)*e.dx+cos(tr.yaw)*e.dz)>.47)tight=min(tight,gap)
  if(tight<48){
   a.edge19=-.72*clamp((48-tight)/23,0,1)
   V=min(V,3.25+max(0,tight)*.054)
   if(tight===gap&&across<3.03&&gap>0&&gap<16)V=min(V,max(0,gap-10))
  }
 }
 if(rush9()&&remaining<94&&signalHas57(id))V=min(V,5.4+remaining*.028)
 return V
}
function legalPass19(a,b,remaining,i){
 if(i===0)return true
 const relative=a.v*1.16-max(b.speed,1)
 if(relative<2||a.e.ridge||a.e.narrow||state.weather===2||wet()>.41||a.e.mud)return false
 const time=clamp(1.45+27/relative,4,11),need=18+time*a.v
 if(remaining<need)return false
 for(let other of shuttles){
  if(other===a||other===b||!other.active||other.e!==a.e)continue
  const d=(other.u-a.u)*a.sign*a.e.l
  if(other.sign!==a.sign&&d>0&&d<need+time*other.speed)return false
  if(other.sign===a.sign&&(other.pass&&d> -23&&d<need||d>0&&d<need*.64))return false
 }
 const other=((tr.x-a.x)*a.e.dx+(-tr.s-a.z)*a.e.dz)*a.sign
 return other<0||other>need+abs(tr.v)*time||abs((tr.x-a.x)*a.e.dz-(-tr.s-a.z)*a.e.dx)>8
}
function danger19(r,road){
 if(r.closed<0)return
 let e=roads[r.closed],p=coords15(e,e.l*.5),d=dist8(r.x,-r.s,p[0],p[2])
 if(r.event15==='Landslide'&&d<145&&r.clock>(r.rockWarning19||0)){
  notice(L('Landslide · GPS rerouted','पहिरो · अर्को बाटो'));r.rockWarning19=r.clock+23
  noise17(.76,.18,128)
 }
 if(road.e===e&&road.d<8.26&&abs(road.s-e.l/2)<12){
  const angle=-sin(r.yaw)*e.dx-cos(r.yaw)*e.dz
  if((road.s-e.l/2)*angle*r.v<0){r.v=0;cruise=false}
 }
}
function landslip19(){
 const g=group16(town8)
 for(let j=0;j<12;j++){
  part(rock,0x6b6052,0,0,0,.4+noise18(j,2)*1.2,.85,.71)
  batch(g)
 }
 district19.slide=g
}
function stones19(t){
 const r=tr,g=district19.slide
 g.visible=r.closed>=0&&r.event15==='Landslide'
 if(!g.visible)return
 const e=roads[r.closed]
 g.position.set(...coords15(e,e.l/2));g.rotation.y=e.angle
 for(let [j,o] of g.children.entries()){
  let u=(j*.739+t*.000146)%1
  o.position.set(8-13*min(1,u*1.59),.27+max(0,6-30*u*u)+abs(sin(u*23))*max(0,2-2.8*u),-2+4*sin(j*873))
  o.rotation.z=min(.731,u)*7.2
 }
}

;
// journey19.js
// Full-screen map. One invertible transform for pointer picking, waypoint pins and closure overlays.
let atlas19=null
function mapTransform19(W,H){
 let zoom=atlas19?.zoom||1,s=zoom===.05?min((W-75)/atlas19.bounds.w,(H-126)/atlas19.bounds.h):min((W-85)/2228,(H-122)/1664)*zoom
 return {s,x:W*.5-s*(atlas19?.x||0),y:H*.51-s*(atlas19?.z||0)}
}
function mapPanel19(){
 pause();closePanel();show('atlas',true);atlas8=true
 const box=$('atlas'),el=$('chart'),note=box.querySelector('span')
 box.classList.add('large19')
 const bounds=mapBounds61(regional61(tr))
 atlas19={x:tr.x,z:-tr.s,zoom:1,bounds}
 let lastPan43=-Infinity,routeState43='',routeResult43=null
 const route=()=>{const key=[tr.x,tr.s,tr.yaw,tr.goal,tr.closed,tr.deck29,tr.wideRoute48].join('|');if(key!==routeState43){routeState43=key;routeResult43=guide8()}return routeResult43}
 function redraw(){
  if(!atlas8)return
  let w=Math.round(innerWidth*1.68),h=Math.round(innerHeight*1.68*.866)
  if(el.width!==w||el.height!==h){el.width=w;el.height=h}
  const c=el.getContext('2d'),g=route(),{s,x,y}=mapTransform19(w,h)
  paint8(c,true,g)
  if(tr.closed>=0){
   let e=roads[tr.closed],[u,,v]=coords15(e,e.l*.5)
   c.fillStyle='#e44a33';c.beginPath();c.arc(x+u*s,y+v*s,14,0,pi*2);c.fill()
   c.font='bold 17px sans-serif';c.textAlign='center';c.fillStyle='#fff';c.fillText('×',x+u*s,y+v*s+6)
  }
  c.fillStyle='#0a202c';c.fillRect(0,0,w,44)
  c.textAlign='left';c.fillStyle='#91f0d8';c.font='bold 22px sans-serif'
  c.fillText(mapTitle61(tr)+'   /   '+(g.dist/1000).toFixed(2)+' km   →   '+stopName(tr.goal),18,30,w*.61)
  c.textAlign='right';c.fillStyle='#ffce75'
  c.fillText(tr.closed>=0?'×   '+tr.event15+'  •  '+L('Detour','वैकल्पिक मार्ग'):g.text,w-18,30,w*.35)
  note.textContent=(regional61(tr)?L('Open World · 30 regional stops','खुला संसार · ३० बिसौनी'):'© OpenStreetMap contributors · ODbL · openstreetmap.org/copyright')+(typeof routeLabel48==='function'?' · '+routeLabel48(tr):'')
  $('zoom19').textContent=atlas19.zoom===.05?'All':atlas19.zoom+'×'
 }
 const zoomIn=()=>{atlas19.zoom=atlas19.zoom===4?.05:atlas19.zoom===.05?.25:atlas19.zoom*2;if(atlas19.zoom===.05){atlas19.x=bounds.x;atlas19.z=bounds.z}else if(atlas19.zoom===.25){atlas19.x=tr.x;atlas19.z=-tr.s};redraw()}
 $('zoom19').onclick=zoomIn
 $('here19').onclick=()=>{Object.assign(atlas19,{x:tr.x,z:-tr.s,zoom:2});redraw()}
 $('zoom').hidden=false;$('zoom').textContent=L('Find','खोज')
 $('zoom').onclick=()=>{show('atlas',false);closeAtlas8();destinations9()}
 $('mapBack').onclick=resume
 let drag=null;el.onclick=null
 el.onpointerdown=e=>{
  if(drag)return
  el.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,atlas19.x,atlas19.z,e.pointerId,0]
 }
 el.onpointermove=e=>{
  if(!drag||e.pointerId!==drag[4])return
  const dx=e.clientX-drag[0],dy=e.clientY-drag[1]
  if(!drag[5]&&Math.hypot(dx,dy)<5)return
  drag[5]=1
  const {s}=mapTransform19(el.width,el.height)
  atlas19.x=clamp(drag[2]-dx*el.width/el.clientWidth/s,bounds.left,bounds.right)
  atlas19.z=clamp(drag[3]-dy*el.height/el.clientHeight/s,bounds.top,bounds.bottom)
  if(performance.now()-lastPan43>=40){lastPan43=performance.now();redraw()}
 }
 el.onpointercancel=el.onlostpointercapture=()=>{drag=null}
 el.onpointerup=e=>{
  if(!drag||drag[4]!==e.pointerId)return
  if(!drag[5]){
   const rect=el.getBoundingClientRect(),{x,y,s}=mapTransform19(el.width,el.height)
   let mx=(e.clientX-rect.left)*el.width/rect.width,my=(e.clientY-rect.top)*el.height/rect.height
   let best=39,pick=-1
   lots.forEach((v,i)=>{if(!localStop61(tr,i))return;let d=dist8(mx,my,x+v.x*s,y+v.z*s);if(d<best){best=d;pick=i}})
   if(pick>=0&&my>44){setPin9(pick);redraw()}
  }
  if(drag[5])redraw();drag=null
 }
 atlas19.redraw=redraw;redraw()
}
function film19(t,m){
 // Relative orbit avoids throwing the camera across the map after a vehicle change or recovery.
 let phase=tr.clock*.213,flight=.5+.5*sin(.63*phase),near=car().l*.5
 let angle=tr.yaw+.99*sin(phase)
 let range=near+6.4+flight*4.3+(modelID()===5?8.5:0)
 let y=car().h*.69+1.18+flight*3.45
 if(isWorld()){
  const e=locate(tr.x,-tr.s).e
  if(tunnel15(tr)||e.narrow||lake8(tr.x,-tr.s)||abs(tr.x-400)<36&&abs(tr.s+430)<12){angle=tr.yaw+.18*sin(phase);y=car().h+1.28}
  for(let trial=0;trial<4;trial++){
   const x=tr.x+sin(angle)*range,z=-tr.s+cos(angle)*range
   if(!blockers.some(b=>abs(x-b.x)<b.w+1&&abs(z-b.z)<b.d+1))break
   angle=tr.yaw+(angle-tr.yaw)*.44
  }
 }else if(inTunnel(tr.s)||inTunnel(tr.s-14)){angle=tr.yaw;y=car().h+.44}
 else angle=tr.yaw+.49*sin(phase)
 camera.position.set(m.position.x+range*sin(angle),m.position.y+y,m.position.z+range*cos(angle))
 camera.lookAt(m.position.x-sin(tr.yaw)*1.49,m.position.y+car().h*.523,m.position.z-cos(tr.yaw)*1.49)
}
function fmControls19(){
 const active=tab14==='fm'
 show('fm19',active)
 if(!active)return
 let fav=(typeof webFM14==='function'&&webFM14()?state.star19>=4&&state.star19<firstSong21:fast24.has(state.star19))?state.star19:0,live=channel13>=4&&channel13<firstSong21
 $('favorite19').textContent=(live&&fav===channel13?'★ ':'☆ ')+L('Favourite','मनपर्ने')
 $('favorite19').disabled=!live
 $('recall19').disabled=!fav
 $('recall19').textContent=fav?'▶ '+stations13[fav]:L('No preset','खाली')
 $('fallback19').textContent=L('Auto switch','स्वतः फेर्ने')+' · '+(state.switch19?'ON':'OFF')
}
function favorite19(){
 if(channel13>=4&&channel13<firstSong21){state.star19=channel13===state.star19?0:channel13;save();fmControls19()}
}
function reconnect19(last){
 if(!state.switch19||last<4||last>=firstSong21||mode!=='drive'||document.hidden)return
 fmTried19.add(last)
 const next=[state.star19,...fm14.map((_,i)=>i+4)].find(k=>k>=4&&k<firstSong21&&fast24.has(k)&&!fmTried19.has(k))
 if(!next)return
 const token=token14
 status14=L('Trying ','प्रयास ')+stations13[next]
 setTimeout(()=>{if(token14===token&&!held14&&mode==='drive'&&!document.hidden)radio13(next,true)},80)
}
const fmTried19=new Set()
function camera19(){
 if(mode!=='drive'||walking)return
 cam=(cam+1)%4
 if(cam===3)notice(L('Cinematic • View to return','सिनेमा • फर्कन दृश्य'))
}
// Fine resolution steps precede the heavier changes to textures and shadows.
let scale19=1,slow19=0,good19=0,at19=0
function adapt19(fps,t){
 if(!state.adapt||document.hidden||mode!=='drive'||photo||t-at19<990)return
 at19=t
 const target=state.eco||saver31?30:min(60,[30,45,60,90,120][state.fps])
 slow19=fps<target*.811?slow19+1:0
 good19=fps>target*.968?good19+1:0
 if(slow19>=2&&scale19>.69||good19>=5&&scale19<1){
  scale19=clamp(scale19+(slow19>=2?-.11:.062),.68,1)
  slow19=good19=0;resize19()
 }
}
function resize19(){
 window.limit19=state.flag19&&state.quality===3&&!state.eco?2.75:2
 window.renderWidth=typeof renderWidth57==="function"?renderWidth57(state,scale19,saver31):Math.round((state.eco?760:saver31?925:state.flag19&&state.quality===3?2380:qualityWidths[state.quality])*scale19)
 size()
}
function flagship19(){
 if(window.safe11){notice(L('Switch off Compatibility first','पहिले अनुकूलता बन्द गर्नुहोस्'));return}
 if(!state.flag19){
  state.return19=[state.quality,state.eco,state.fps,state.adapt]
  state.quality=3;state.eco=0;state.fps=2;state.adapt=1;state.flag19=true
 }else{
  const [tier,eco,fps,adapt]=state.return19||[2,0,2,1]
  Object.assign(state,{quality:tier,eco,fps,adapt,flag19:false})
 }
 quality();save();options()
}
function snapshot19(){
 const k=slotKey(profile)
 try{
  const copy=JSON.stringify(state)
  if(valid10(copy)){localStorage[k+'.road19']=copy;localStorage[k+'.time19']=Date.now()}
 }catch{}
}
function askRoad19(){
 grid(L('Restore last road save?','पछिल्लो यात्रा फर्काउने?'),L('This will replace the current profile. A copy of it will be kept in the previous-save slot.','हालको प्रोफाइलको प्रतिलिपि राखिनेछ।'),[['Cancel','backups10()'],['Restore','roadRestore19()']])
}
function roadRestore19(){
 const k=slotKey(profile),s=localStorage[k+'.road19']
 if(valid10(s)){localStorage[k+'.prev']=localStorage[k];localStorage[k]=s;location.reload()}
 else backups10('No valid road save available.')
}
function init19(){
 if(window.safe11)state.flag19=false
 addEventListener('resize',()=>atlas19?.redraw())
 addEventListener('pagehide',()=>{if(state.trip&&mode!=='menu'&&!lesson)save()})
}


;
// humanvoices38/manifest.js
const HUMAN38={}; // genuine recordings not supplied

;
// speech20.js
// All phrases are pre-rendered speech, available without a device TTS engine or an internet connection.
const voiceLang36=()=>['ne','hi','en','te'].includes(state.voiceLang36)?state.voiceLang36:'ne'
const voiceLangLabel36=()=>({ne:L('Nepali','नेपाली'),hi:L('Hindi','हिन्दी'),en:L('English','अङ्ग्रेजी'),te:'Telugu · తెలుగు'})[voiceLang36()]
function voicePath36(name){
 const lang=voiceLang36();
 if(lang!=='ne')return 'voices36/'+lang+'/'+name+'.mp3';
 return 'nepali/'+(name.startsWith('chat')?'':(state.voice20===1?'1/':'0/'))+name+'.mp3';
}
function chooseVoice36(lang){
 if(!['ne','hi','en','te'].includes(lang))return;
 quiet20();state.voiceLang36=lang;save();voiceMenu20();demo20('hello');
}
const voices20=()=>[L('Sajilo','सजिलो'),L('Kala','कला')]
let call20=null,preview20=false,priority20=0,repeat20={}
const canTalk20=()=>mode==='drive'&&state.audio&&state.voice&&!walking&&!lesson&&!document.hidden
const talking20=()=>!!voiceClip&&!voiceClip.paused&&!voiceClip.ended
function quiet20(){
 const old=voiceClip;voiceClip=null;priority20=0;preview20=false
 if(old){old.onended=old.onerror=null;old.pause();old.removeAttribute('src');old.load()}
 const label=$('sample20');if(label)label.textContent=L('▶  Listen','▶  सुन्नुहोस्')
 if(channel13)levels14()
}
// San requested the previous audio be restored. Verified human packs still take precedence.
function humanPack38(){return typeof HUMAN38!=='undefined'?HUMAN38[voiceLang36()]:null}
function humanVoicePath38(name){return humanPack38()?.clips?.[name+'.mp3']?'humanvoices38/'+voiceLang36()+'/'+name+'.mp3':null}
const neuralVoices40={hi:['hf_alpha','hm_omega','legacy'],en:['bf_emma','bm_george','legacy']}
const neuralNames40={hf_alpha:'Alpha',hm_omega:'Omega',bf_emma:'Emma',bm_george:'George',legacy:'Legacy'}
const neuralCues40=new Set(["airport22","arrive0","arrive1","arrive2","bay","board0","board1","board2","cargo","chat0","chat1","chat10","chat11","chat2","chat3","chat4","chat5","chat6","chat7","chat8","chat9","detour","done","door26","fare26","finish0","finish1","finish2","fuel","hello","leave0","leave1","leave2","left","line28_0","line28_1","line28_10","line28_11","line28_116","line28_117","line28_119","line28_12","line28_120","line28_121","line28_13","line28_134","line28_135","line28_136","line28_137","line28_14","line28_142","line28_143","line28_144","line28_145","line28_146","line28_147","line28_15","line28_155","line28_16","line28_167","line28_17","line28_18","line28_19","line28_2","line28_20","line28_21","line28_22","line28_23","line28_24","line28_25","line28_26","line28_27","line28_28","line28_29","line28_3","line28_38","line28_4","line28_5","line28_57","line28_58","line28_59","line28_6","line28_60","line28_7","line28_8","line28_85","line28_86","line28_9","line28_91","line28_94","med22","paid22","rest22","ride22","rider22","right","round","school22","stop0","stop1","stop10","stop11","stop12","stop13","stop14","stop15","stop16","stop17","stop18","stop19","stop2","stop20","stop21","stop22","stop23","stop24","stop25","stop26","stop27","stop28","stop29","stop3","stop4","stop5","stop6","stop7","stop8","stop9","tea26","tip26","uturn","wind22"])
function voiceChoice40(lang=voiceLang36()){
 const v=state.voiceChoice40?.[lang];return neuralVoices40[lang]?.includes(v)?v:neuralVoices40[lang]?.[0]
}
function setNeural40(){
 const lang=voiceLang36(),options=neuralVoices40[lang];if(!options)return
 quiet20();if(!state.voiceChoice40||typeof state.voiceChoice40!=='object'||Array.isArray(state.voiceChoice40))state.voiceChoice40={}
 state.voiceChoice40[lang]=options[(options.indexOf(voiceChoice40(lang))+1)%options.length]
 save();voiceMenu20();demo20('hello')
}
function activeVoicePath39(name){
 const lang=voiceLang36(),voice=voiceChoice40(lang),human=humanVoicePath38(name)
 const local=typeof activeLocalVoice46==='function'?activeLocalVoice46(lang,name):null
 if(local)return local
 if(human)return human
 if(state.recordedOnly48?.[lang]===true)return null
 if(voice&&voice!=='legacy'&&neuralCues40.has(name))return 'neural40/'+voice+'/'+name+'.mp3'
 return voicePath36(name)
}
function talk20(name,rank=2,test=false){
 const source38=activeVoicePath39(name);
 if(!source38){if(test){quiet20();notice(L('No recording for this cue · import authorized clips','यो आवाज उपलब्ध छैन · रेकर्ड आयात गर्नुहोस्'))}return false}
 if(!test&&(!canTalk20()||voiceClip&&priority20>=rank))return false
 quiet20()
 const clip=voiceClip=new Audio(source38)
 preview20=test;priority20=rank
 clip.volume=Math.max(.01,Math.min(1,(state.loud20??85)/100))*(rank===1?.36:1)
 function finish(failed){
  if(voiceClip!==clip)return
  quiet20()
  if(test&&failed&&$('sample20'))$('sample20').textContent=L('Try again','फेरि प्रयास गर्नुहोस्')
 }
 clip.onended=()=>finish(false);clip.onerror=()=>finish(true)
 clip.play().then(()=>{if(voiceClip===clip&&channel13)levels14()}).catch(()=>finish(true))
 if(test&&$('sample20'))$('sample20').textContent=L('Ⅱ  Stop','Ⅱ  रोक्नुहोस्')
 return true
}
function announce(name){
 if(!canTalk20())return
 if(state.staff20!==false&&name==='board'&&(tr.contract?.taxi21||modelID()===21||modelID()===20))return talk20(modelID()===21?'school22':modelID()===20?'med22':tr.contract?.transfer22==='Airport'?'airport22':'rider22',4)
 if(state.staff20!==false&&tr.contract?.taxi21&&name==='finish')return talk20('paid22',4)
 if(freight9()){
  if(name==='arrive'){if(state.gps20!==false)talk20('bay',3)}
  else if(state.staff20!==false)talk20(name==='finish'?'done':'cargo',4)
  return
 }
 if(state.staff20===false)return
 const count=repeat20[name]||0
 if(talk20(name+(count%3),name==='arrive'?3:4))repeat20[name]=count+1
}
function startTalk20(){
 quiet20()
 call20={goal:-1,next:0,last:-15,round:-18,turn:'',turnAt:0,recent:new Map(),slide:-1}
 if(canTalk20()&&tr.free&&tr.clock<1&&state.gps20!==false)talk20('hello')
}
function chatter20(r){
 if(!canTalk20()||freight9()||!r.loaded||r.handling||boarding||r.rev||state.chat20===false||r.clock<(r.chat17??11))return
 const num=(r.order20||0)%12
 if(talk20('chat'+num,1)){r.order20=num+1;r.chat17=r.clock+46+(num*11)%23}
 else r.chat17=r.clock+6
}
// Use the same waypoint and next-junction information as the visual GPS. Require a stable turn.
function directions20(g){
 if(!call20||!canTalk20()||tr.clock<call20.next||tr.rev||!tr.engine||tr.handling||tr.hand||photo)return
 const q=call20, t=tr.clock
 q.next=t+.16
 if(q.goal!==tr.goal){q.goal=tr.goal;q.arrived=false;q.turn='';q.last=-15;q.recent.clear()}
 if(tr.fuel>20)q.fuel=false
 if(state.gps20!==false){
  if(tr.closed>=0&&tr.event15&&tr.closed!==q.slide&&talk20('detour',3)){q.slide=tr.closed;q.last=t;return}
  if(![8,13,23].includes(modelID())&&tr.fuel<10&&!q.fuel&&talk20('fuel',2)){q.fuel=true;q.last=t;return}
 }
 if(tr.v<1||g.near)return
 let direct=dist8(tr.x,-tr.s,g.lot.x,g.lot.z)
 // Never announce the job's final stop while the player is following a temporary pin.
 const passenger=work9()&&tr.loaded&&!freight9()&&tr.waypoint==null
 if(direct<clamp(30+abs(tr.v)*3.24,35,79)&&g.dist<max(53,42+abs(tr.v)*3.4)){
  if(!q.arrived&&(passenger?state.staff20!==false:state.gps20!==false)&&talk20(tr.goal<first27?'stop'+tr.goal:crewCalls28.has(tr.goal-first27)&&!tr.contract?.line28?'line28_'+(tr.goal-first27):passenger?'arrive'+(tr.goal%3):'bay',3)){
   q.arrived=true;q.last=t
  }
  return
 }
 if(state.gps20===false||t-q.last<(tr.x>1160&&short30?2.58:4.55))return
 const [p,next]=g.points
 let distance=p?dist8(tr.x,-tr.s,...p):Infinity
 let cmd={'↰':'left','↱':'right','↻':'round','↶':'uturn'}[g.text[0]]
 if(cmd==='uturn'&&tr.v<2.8)cmd=null
 if(cmd==='left'||cmd==='right'){
  const lead=clamp(tr.v*(wet()>.4?6.4:5.3)+load26(tr)*19,short30?31:42,111)
  if(!next||distance>lead||distance<8)cmd=null
 }
 if(!cmd){q.turn='';return}
 const key=cmd==='uturn'||cmd==='round'?cmd:cmd+p.join(',')
 if(q.turn!==key){q.turn=key;q.turnAt=t;return}
 if(t-q.turnAt<(cmd==='uturn'?1.85:.31)||t-(q.recent.get(key)??-50)<(cmd==='uturn'?32:21))return
 if(talk20(cmd,2)){q.last=t;q.recent.set(key,t);if(q.recent.size>32)q.recent.delete(q.recent.keys().next().value)}
}
function demo20(what){
 if(preview20&&what==='hello')quiet20()
 else talk20(what,5,true)
}
function setSpeech20(k){
 quiet20()
 if(k==='speaker')state.voice20=state.voice20===1?0:1
 else if(k==='voice'){
  const on=!(state.audio&&state.voice)
  state.voice=on
  if(on&&!state.audio){state.audio=true;$('sound').textContent='♪ '+L('ON','चालु')}
 }else state[k]=state[k]===false
 save();voiceMenu20()
 if(k==='speaker')demo20('hello')
}
let voiceFrom20=false
function voiceMenu20(from){
 if(from!==undefined)voiceFrom20=from
 if(mode==='drive'){show('cabTools',false);pause()}
 quiet20()
 const flip=(title,key)=>[title+' · '+((key==='voice'?state.audio&&state.voice:state[key]!==false)?L('On','चालु'):L('Off','बन्द')),"setSpeech20('"+key+"')"]
 const level=state.loud20??85
 const meter='<label id="volume20">'+L('Voice volume','आवाजको स्तर')+' <input id="volumeVoice20" type="range" min="10" max="100" step="5" value="'+level+'" oninput="volume20change(this)" onchange="save()"><b id="level20">'+level+'%</b></label>'
 grid(L('Voice packs','आवाज प्याक'),(typeof recordedVoiceTitle48==='function'?recordedVoiceTitle48():(humanPack38()?L('Human recording pack: ','मानव आवाज: '):L('Offline synthesized voice: ','अफलाइन कृत्रिम आवाज: '))+voiceLangLabel36())+meter,[
  ...['ne','hi','en','te'].map((lang,i)=>[(voiceLang36()===lang?'✓ ':'')+[L('Nepali','नेपाली'),L('Hindi','हिन्दी'),L('English','अङ्ग्रेजी'),'Telugu · తెలుగు'][i],"chooseVoice36('"+lang+"')"]),
  ['<span id="sample20">'+L('▶  Listen','▶  सुन्नुहोस्')+'</span>',"demo20('hello')"],

  ...(voiceLang36()==='ne'&&!humanPack38()?[[L('Voice','आवाज')+' · '+voices20()[state.voice20===1?1:0]+'  ›',"setSpeech20('speaker')"]]:[]),
  ...(neuralVoices40[voiceLang36()]&&!humanPack38()?[[L('Voice','आवाज')+' · '+neuralNames40[voiceChoice40()]+'  ›',"setNeural40()"]]:[]),
  [L('▶  Turn','▶  मोडको नमुना'),"demo20('left')"],
  [L('▶  Board','▶  चढ्ने नमुना'),"demo20('board0')"],
  [L('▶  Stop call','▶  बिसौनीको नमुना'),"demo20('stop2')"],
  [L('▶  Passengers','▶  कुराकानीको नमुना'),"demo20('chat2')"],
  flip(L('Assistant','सहायक'),'voice'),flip(L('GPS directions','बाटो निर्देशन'),'gps20'),
  flip(L('Crew calls','सहयोगीको आवाज'),'staff20'),flip(L('Passenger chat','यात्रुको कुराकानी'),'chat20'),
  ...(typeof localVoiceMenu46==='function'?[[L('My recorded clips','मेरो रेकर्ड क्लिप')+' · '+countLocalVoice46(voiceLang36())+'/132','localVoiceMenu46()'],[L('Engine & street sound','इन्जिन र सडक ध्वनि'),'audioSettings46()']]:[]),
  [L('Voice credits','आवाजको श्रेय'),'credits20()'],
  [voiceFrom20?L('Resume','जारी राख्नुहोस्'):L('Back','पछाडि'),'quiet20();if(voiceFrom20)resume();else options()']
 ])
 $('panel').classList.add('speech20')
}
function volume20change(x){
 state.loud20=+x.value;$('level20').textContent=x.value+'%'
 if(voiceClip)voiceClip.volume=state.loud20/100
}
function credits20(){
 quiet20()
 grid(L('Voice credits','आवाजको श्रेय'),humanPack38()?L('Human recording credit is included in the installed pack.','मानव आवाजको श्रेय प्याकमा छ।'):L('Synthesized voices: Kokoro-82M (Alpha/Omega Hindi, Emma/George English); legacy Hindi eSpeak NG and English CMU Flite; Nepali Sajilo/Kala (Ampixa); Telugu Venkatesh (Piper, trained by PravalX on AI4Bharat IndicVoices-R, CC BY 4.0). No bundled human dialogue recordings are installed. Optional on-device imported recordings are user-declared and may override individual cues.','पुनःस्थापित कृत्रिम आवाज: नेपाली सजिलो/कला, हिन्दी, अङ्ग्रेजी र तेलुगु। मानव आवाज उपलब्ध छैन।'),[[L('Back','पछाडि'),'voiceMenu20()']])
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)quiet20()})
window.addEventListener('pagehide',quiet20)

;
// cabin21.js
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
for(const name of ['cabin','wheel','reflect','optics']){
 const tex=maps21[name]=graphics62.texture(name,()=>ready21.push(name),()=>failed18.push(name))
 tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=min(4,renderer.capabilities.getMaxAnisotropy())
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

;
// walk21.js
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

;
// metal21.js
// Each lens follows the compound curvature of the panel. Bake four lamps into one mesh.
const lamps21=new T.MeshStandardMaterial({map:maps21.optics,side:T.DoubleSide,metalness:.24,roughness:.145,envMap:maps21.reflect,envMapIntensity:.54})
lamps21.userData.shared12=true
function lightPatch21(s,row,at){
 const p=s.lens21??={xyz:[],uv:[]}
 for(let j=0;j<14;j++)for(let k=0;k<4;k++){
  for(const [a,b] of [[0,0],[0,1],[1,1],[0,0],[1,1],[1,0]]){
   const u=(j+a)/14,v=(k+b)/4
   p.xyz.push(...at(u,v));p.uv.push(.008+.984*u,1-(row+.982-.964*v)*.25)
  }
 }
}
function lampsFinish21(g,s){
 const {w,d,i,bus,van,truck}=s
 if(i!==11&&i!==5)for(const a of [-1,1]){
  if(bus||van)lightPatch21(s,3,(u,v)=>[a*(w-.164+(v-.5)*.171),(bus?1.19:.946)+(u-.5)*(bus?.826:.631),d+.131+.009*sin(pi*v)])
  else lightPatch21(s,3,(u,v)=>[a*(w-.431+.382*u),.677+v*.254,d+.132+.009*sin(pi*v)])
 }
 if(!s.lens21)return
 const {xyz,uv}=s.lens21,geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.computeVertexNormals();soften18(geo)
 const lamp=new T.Mesh(geo,lamps21)
 lamp.receiveShadow=true;lamp.userData.lightLens52=true;g.add(lamp)
}
// Short wheelbase four-door city sedan with a pressed bonnet, variable roof section,
// recessed side glazing, an articulated rear passenger door and a taxi roof lamp.
function sedan21(r,s,axles){
 const {f,d,w,c,accent,custom}=s,p=r.parts,black=0x0c141b,al=0xcdd3d7
 const sideZ=(z,y)=>w-.011-.048*Math.max(0,abs(z)-1.55)**2-.019*((y-.69)/.38)**2
 loft16(c,[[.693,w-.02,f+.062,d-.042],[.729,w-.004,f+.081,d-.048],[.772,w-.001,f+.236,d-.06],[.831,w-.006,f+.574,d-.066],[.926,w-.021,f+1.015,d-.106],[.955,w-.05,f+1.104,d-.19]],.268,.093)
 // Only the bumper ends extend to sill height. The fenders bridge the open wheel wells.
 for(const a of [-1,1]){
  const z=a<0?f:d
  loft16(c,[[.192,w-.068,z-a*.168-.231,z-a*.168+.231],[.255,w-.044,z-a*.189-.268,z-a*.189+.268],[.413,w-.017,z-a*.196-.261,z-a*.196+.261],[.517,w-.017,z-a*.204-.271,z-a*.204+.271],[.664,w-.01,z-a*.194-.223,z-a*.194+.223],[.719,w-.02,z-a*.255-.207,z-a*.255+.207]],.208,.068)
 }
 for(const a of [-1,1]){
  for(const [z,Z] of [[-1.869,-1.637],[-.945,.935],[1.625,1.869]]){
   surface20(c,(u,v)=>[a*sideZ(z+(Z-z)*u,.193+.531*v),.193+.531*v,z+(Z-z)*u],8,7)
  }
  for(let [z,R] of axles){
   const arch=(t,b=0,x=0)=>[a*(w+x),R+(R+.036+b)*sin(t*pi),z+(R+.036+b)*cos(t*pi)]
   surface20(black,(t,v)=>arch(t,0,.007-.256*v),28)
   surface20(c,(t,v)=>{let [x,y,Z]=arch(t);return [a*(w-.01*v),y+(.712-y)*v,Z]},28)
   surface20(c,(t,v)=>arch(t,v*.052,.009+.014*sin(pi*v)-.017*v),28,5)
   surface20(black,(t,v)=>arch(t,.011*v,.012),28)
  }
 }
 // The roof swells in the middle and tapers into a compact boot.
 loft16(c,[[1.412,.646,-.349,1.046],[1.461,.615,-.316,.987],[1.495,.543,-.218,.889],[1.508,.36,-.115,.751]],.221,.091)
 r.shell=mesh16(p,'paint12');soften18(r.shell.geometry);r.original=r.shell.geometry.attributes.position.array.slice()
 const glass=(a,t,h,offset=0)=>{
  const x=t*2-1
  return [x*(.773-.137*h),.923+.509*h+.028*(1-x*x),a*((a<0?1.049:1.695)-h*(a<0?.712:.652)+.112*(1-x*x)+offset)]
 }
 const wing=(a,u,v,side=0)=>{
  const start=-1.008+.743*v,end=1.58-.626*v
  return [a*(.838-.181*v+.021*sin(v*pi)+side),.931+v*.483+.032*u+.023*sin(pi*u),start+(end-start)*u]
 }
 for(let a of [-1,1]){
  surface20(0x3f5460,(u,v)=>glass(a,u,v),22,9)
  surface20(0x32434e,(u,v)=>wing(a,u,v),22,6)
 }
 mesh16(p,'glass')
 for(const a of [-1,1]){
  for(const t of [0,1]){
   run20(c,v=>glass(a,t,v,.016),.078,16,.089)
   run20(black,v=>glass(a,t?.962:.038,v,.009),.022)
  }
  for(const y of [.026,.972])run20(black,t=>glass(a,t,y,.008),.028,22)
  const pillar=(u,v)=>wing(a,u,v,.011)
  for(const v of [.024,.966])run20(black,t=>pillar(t,v),.027,22)
  run20(al,t=>wing(a,t,.009,.021),.012,24)
  for(const u of [0,1])ribbon20(c,(t,k)=>pillar(u+(u===0?k:-k),t),-.035,.038)
  surface20(c,(u,v)=>{
   const [x,y,z]=wing(a,1,v)
   return [x-.069*u,y,z+u*(.151-.077*v)]
  },4,11)
  for(const y of [.48,.883])surface20(black,(u,v)=>pillar((y===.48?(.171+1.008-.743*v)/(2.588-1.369*v):y)+(u-.5)*(y===.48?.058:.016),v),3,12)
  for(let z of [-.919,.176,.923]){
   run20(0x29333a,v=>[a*(sideZ(z,.245+.687*v)+.012),.245+.687*v,z+.027*sin(v*pi)],.009,11)
  }
  box(black,a*(w-.031),.214,0,.057,.092,1.797)
  line16(al,[a*(w-.02),.27,-.922],[a*(w-.02),.281,.91],.018)
  for(let z of [.047,.808]){
   bead12(0x393f43,a*(w-.007),.815,z,.054,.052,.172)
   bead12(al,a*(w+.009),.824,z,.052,.035,.15)
  }
  // Checker band between both door creases.
  box(accent,a*w,.725,0,.016,.085,1.884)
  for(let n=0;n<28;n++)box(black,a*(w+.01),.705+n%2*.04,-.907+n*.067,.007,.041,.067)
  box(black,a*(w+.005),.775,0,.009,.009,1.888)
  let Z=-.734
  line16(black,[a*.765,.965,Z],[a*.966,1.038,Z],.057,.082)
  bead12(black,a*.948,1.045,Z,.23,.144,.165)
  bead12(c,a*.949,1.065,Z-.012,.235,.12,.151)
  bead12(0x77878f,a*.953,1.046,Z+.063,.177,.089,.021)
  // Headrests and seat rolls are visible through the sloped windows.
  for(const z of [-.238,.721]){
   bead12(0x26313b,a*.385,.878,z,.497,.594,.181,0,0,.15)
   bead12(0x30373d,a*.385,1.148,z+.039,.252,.201,.141)
  }
  line16(black,[a*.112,.975,-1.135],[a*.653,.976,-1.079],.018)
  run20(0x474e54,t=>[a*(.421+.227*t),.726+.198*t,-2.068+.944*t],.006,17)
 }
 mesh16(p)
 // Inset grille and cooling slots follow the bumper, which bows out at the centre.
 const nose=(x,y,off=0)=>[x,y,-2.266+.097*(x/w)**2+.176*max(0,y-.495)+.68*max(0,y-.662)-off]
 const duct=(u,v)=>nose((u*2-1)*(.501-.087*v),.254+v*.226,.004)
 surface20(black,duct,24,2)
 for(let j=0;j<5;j++)ribbon20(0x444e54,duct,.06+.195*j,.107+.195*j,22)
 const grille=(u,v)=>nose((2*u-1)*(.256+.121*v),.521+v*.156,.019)
 surface20(black,grille,24,2)
 for(let v of [.143,.387,.622,.91])ribbon20(al,grille,v,v+.084)
 bead12(black,0,.626,-2.292,.121,.11,.027);bead12(al,0,.63,-2.308,.085,.077,.021)
 for(const a of [-1,1]){
  const lamp=(u,v)=>nose(a*(.319+.452*u+.027*v),.546+.054*u+v*(.133-.017*u),.018-.073*u*u)
  surface20(black,lamp,18,4)
  lightPatch21(s,0,(u,v)=>{let [x,y,z]=lamp(.017+.964*u,.034+.92*v);return [x,y,z-.007]})
  lightPatch21(s,2,(u,v)=>[a*(.394+.417*u),.616+.153*v+.074*u,d+.116-.095*u*u])
  bead12(black,a*.654,.376,-2.187,.158,.16,.071)
  bead12(0xc8d2d4,a*.654,.376,-2.211,.105,.103,.046)

 }
 // Lower valance, side reflectors and the boot reveal are proud of the crowned bumper.
 const tail=(t,y,z=0)=>[(2*t-1)*.794,y,2.271-.113*(2*t-1)**4+z]
 ribbon20(black,tail,.232,.307,32)
 ribbon20(0x313536,tail,.302,.331,32)
 ribbon20(al,tail,.332,.346,32)
 for(const a of [-1,1]){
  ribbon20(0xa60f19,(u,y)=>tail(.5+a*(.332+.087*u),y,.014),.387,.428)
  run20(0x272d31,t=>[a*(.364+t*.039),.505+t*.288,2.258-.078*t],.011)
 }
 part(cyl,al,.512,.193,2.137,.086,.182,.086,0,0,pi/2)
 part(cyl,black,.512,.193,2.231,.069,.01,.069,0,0,pi/2)
 box(black,0,.56,2.267,.534,.164,.032)
 bead12(0x303638,0,.762,2.136,.107,.087,.048)
 bead12(al,0,.764,2.159,.078,.057,.032)
 box(al,0,.818,2.145,1.11,.019,.02)
 if(modelID()!==16&&modelID()<24){box(black,0,1.516,.128,.526,.031,.201)
 loft16(0xffc434,[[1.524,.244,.04,.224],[1.671,.204,.073,.196],[1.684,.183,.082,.183]],.034,.004)}
 mesh16(p,'chrome12')
 for(const a of [-1,1]){
  if(modelID()!==16&&modelID()<24)label(p,'TAXI',.391,.135,0,1.604,a<0?.033:.228,'#ffc434','#142631',a<0?pi:0)
  label(p,custom.plate||'बा २ ज ४८२१',.461,.13,0,a<0?.422:.564,a<0?-2.29:2.286,'#13191e','#ffffff',a<0?pi:0)
  label(p,custom.sticker||(modelID()>=24?['APEX GT','SUMMIT SPORT','VALLEY RS'][modelID()-24]:modelID()===16?'HIMAL 4WD':'YATRA  •  TAXI'),.626,.12,a*(w+.003),.558,-.352,'#152b34','#ffcd44',a*pi/2)
  label(p,modelID()>=24?'SPORT':modelID()===16?'पहाड':'ट्याक्सी',.463,.106,a*(w+.003),.555,.573,'#152b34','#fff',a*pi/2)
 }
 if(modelID()>=24){
  const id=modelID(),dark=0x172027;
  for(const side of [-1,1]){
   box(dark,side*(w-.055),.245,0,.15,.085,2.92);
   box(dark,side*(w-.24),.584,f+.017,.35,.11,.074);
   box(al,side*(w-.255),.255,d-.13,.15,.058,.17);
  }
  box(dark,0,.245,f+.01,w*1.86,.07,.29);
  box(dark,0,.233,d+.01,w*1.85,.091,.27);
  if(id!==24){for(const a of [-1,1])box(dark,a*w*.52,.98,d-.31,.067,.33,.11);
   box(id===26?dark:c,0,1.15,d-.31,w*1.75,.055,id===26?.34:.24)}
  mesh16(p);
 }
 r.users21=[];
 for(let n=0;n<4;n++){
  const chair=group16(r.body,n===3?-.385:[-.398,.404,0][n],.991,n===3?-.365:.542)
  bead12([0x294657,0x70282c,0x566839,0x15738c][n],0,-.011,0,.309,.398,.234)
  bead12(0xa57048,0,.178,-.034,.178,.221,.186)
  bead12(0x282122,0,.245,-.023,.193,.133,.189)
  mesh16(chair);r.users21.push(chair)
 }
 r.blink19=[];r.running19=[]
 for(const a of [-1,1]){
  const start=a<0?.185:-.849
  const panel=group16(r.body,a*(w-.003),.236,start)
  r.devices.push({a,panel,start})
  const leaf=panel.userData.leaf=group16(panel)
  box(c,0,.341,.388,.045,.656,.774)
  for(let z of [0,.771])line16(black,[0,.65,z],[-a*.097,1.073,z],.047)
  line16(black,[-a*.097,1.07,0],[-a*.097,1.07,.771],.046)
  box(accent,a*.026,.491,.38,.009,.086,.764)
  box(al,a*.029,.59,.617,.021,.032,.14)
  mesh16(leaf)
  box(0xffac22,a*.756,.701,-2.141,.074,.042,.037)
  box(0xffab23,a*.754,.742,2.19,.069,.073,.034)
  let flasher=mesh16(r.body);flasher.material=new T.MeshBasicMaterial({color:0xff9f0d});r.blink19.push(flasher)
  line16(0xfff7d7,[a*.362,.561,-2.276],[a*.704,.624,-2.217],.016)
  let led=mesh16(r.body);led.material=new T.MeshBasicMaterial({color:0xfffde9});r.running19.push(led)
 }
 r.hatch=group16(r.body,0,.926,1.622)
 box(black,0,-.104,.543,1.129,.249,.053);mesh16(r.hatch)
 r.flap=group16(r.hatch);box(c,0,.003,.271,1.235,.061,.537);mesh16(r.flap)
}
// Machined five split spokes, recessed rotor and a flush centre cap on light vehicles.
function alloy21(g,a,r){
 const spot=(x,d,angle)=>[a*x,r*d*cos(angle),r*d*sin(angle)]
 part(cyl,0x181d21,a*.089,0,0,r*1.955,.014,r*1.955,pi/2)
 part(cyl,0x626868,a*.095,0,0,r*1.52,.009,r*1.52,pi/2)
 for(let j=0;j<25;j++)part(cyl,0x111517,...spot(.101,.689,pi*2*j/25),r*.066,.006,r*.066,pi/2)
 mesh16(g)
 for(let j=0;j<5;j++){
  let t=j*2*pi/5
  for(let s of [-1,1]){
   const spoke=(u,v)=>spot(.132-.015*u*u,.212+.747*u,t+s*(.026+.228*u*u)+(.116-.072*u)*(2*v-1))
   surface20(0xbac2c3,spoke,6)
   for(let v of [0,1])surface20(v===0?0x646e75:0x35414f,(u,k)=>{let p=spoke(u,v);p[0]-=a*k*.022;return p},6)
  }
  part(cyl,0x34363a,...spot(.134,.205,t),r*.117,.015,r*.117,pi/2)
  part(cyl,0xc3c8c9,...spot(.14,.205,t),r*.078,.016,r*.078,pi/2)
 }
 for(let k=0;k<48;k++){
  const t=k*pi/24
  quad16(0xcad1d4,spot(.113,.89,t),spot(.119,.98,t),spot(.119,.98,t+pi/24),spot(.113,.89,t+pi/24))
 }
 part(cyl,0x9da6a8,a*.121,0,0,r*.546,.024,r*.546,pi/2)
 part(cyl,0x233139,a*.137,0,0,r*.303,.012,r*.303,pi/2)
 part(cyl,0xdce3e8,a*.144,0,0,r*.182,.006,r*.182,pi/2)
 mesh16(g,'chrome12')
}

;
// taxi21.js
// Local dispatch. A trip stores the agreed quote and both stops, independent of the board.
let offers21=[],page21=0
const names21=[['Asha','आशा'],['Nabin','नवीन'],['Pema','पेमा'],['Suman','सुमन'],['Rita','रीता'],['Amrit','अमृत'],['Tara','तारा'],['Milan','मिलन'],['Binita','बिनिता'],['Sujan','सुजन']]
const guest21=c=>L(...names21[c.guest])
function rides21(next=false,base=null){
 if(!state.trip&&(!taxi22(modelID())&&!canDrive41(11)||taxi22(modelID())&&!canDrive41()))return vehicle35(taxi22(modelID())?modelID():11);
 if(state.trip&&!remote22)return busy32()
 if(next)page21++
 const home=remote22?lots.reduce((a,b,i)=>dist8(tr.x,-tr.s,b.x,b.z)<dist8(tr.x,-tr.s,lots[a].x,lots[a].z)?i:a,0):base??(next?offers21[0]?.home:null)??state.drop21??0,serial=page21+(state.rides21||0)
 const near=lots.map((l,i)=>[i,dist8(l.x,l.z,lots[home].x,lots[home].z)]).filter(([i])=>i!==home&&(i>=first27)===(home>=first27)).sort((a,b)=>a[1]-b[1])
 offers21=Array.from({length:4},(_,j)=>{
  const k=serial*3+j,origin=j?near[(k*3+j)%6][0]:home
  const choices=lots.map((l,i)=>[i,dist8(l.x,l.z,lots[origin].x,lots[origin].z)]).filter(([i])=>i!==origin&&i!==home&&(i>=first27)===(home>=first27)).sort((a,b)=>a[1]-b[1])
  const goal=choices[(serial*2+j*5)%choices.length][0]
  let distance=Math.round(route8(...junctions[lots[origin].id],lots[goal].id).distance+(short30&&lots[origin].area&&lots[goal].area?lots[origin].reach30+lots[goal].reach30:125))
  let gross=Math.round((149+distance*.46)*(1+(k%5)*.021)/10)*10
  return offersDecor22({taxi21:true,guest:k%names21.length,count:1+(k*7)%seats24[taxi22(modelID())?modelID():11],origin,goal,distance,order:[origin,goal],index:0,gross,limit:gross+10*(1+(k%4)),home},j,k)
 })
 list21()
}
function list21(){
 let n=state.rides21||0
 let note=n?n+L(' rides',' यात्रा')+'   ·   ★ '+(state.stars21/n).toFixed(1):L('Offline rides','अफलाइन यात्रा')
 grid(L('Yatra Taxi','यात्रा ट्याक्सी'),(offers21[0]?.air28?L('Airport transfers','विमानस्थल ट्याक्सी'):L('Starting at ','सुरु ')+stopName(offers21[0]?.home??state.drop21??0))+'   ·   '+note,
 offers21.map((c,i)=>['<span class="pair21">'+portrait22(c)+'<b>'+guest21(c)+'  ·  '+c.count+' '+L(c.count===1?'rider':'riders','यात्रु')+' · ★ '+(4.5+c.guest%6*.1).toFixed(1)+'</b><strong>'+money(c.gross)+'</strong></span><span class="journey21">'+stopName(c.origin)+' → '+stopName(c.goal)+'</span><span class="journey21">'+(c.transfer22||'City')+' · '+c.period22+' · '+c.pay22+' · ×'+(c.surge31||1).toFixed(2)+'</span>','bid21('+i+')'])
 .concat([[L('Choose pickup & drop-off','चढ्ने र ओर्लिने ठाउँ'),'custom32()'],offers21[0]?.air28?[L('Local rides','स्थानीय अनुरोध'),'rides21(false,first27+15)']:[L('New requests','नयाँ अनुरोधहरू'),'rides21(true)'],[remote22?'Resume drive':L('Back to garage','ग्यारेजमा फर्कने'),'back22()']]))
 $('panel').classList.add('taxi21')
}
function bid21(i,add=0,send=false){
 const c=offers21[i];if(!c||state.trip&&!remote22)return
 if(stale31(c))return
 personality32(c);remember32(bidBack32,[i])
 const fare=c.gross+add,offered=send?min(fare,c.limit):c.gross
 let msg=send?(fare>c.limit?L('Passenger counteroffer','यात्रुको प्रतिप्रस्ताव'):L('Passenger accepted','यात्रुले स्वीकार गर्नुभयो')):L('Passenger offer','यात्रुको प्रस्ताव')
 let d=line('Rider',moods32[c.mood32][0])+'<span class="bubble22">'+guest21(c)+' · '+(send?(fare>c.limit?'Could we settle on '+money(offered)+'?':'That works. See you there!'):'Please pick us up at '+stopName(c.origin)+'.')+'</span>'+line(L('Pick up','चढाउने'),stopName(c.origin))+line(L('Drop off','ओराल्ने'),stopName(c.goal))+line(msg,money(offered))+line(L('Estimated running cost','अनुमानित खर्च'),money(estimated35(c.distance)))+line('Offer valid for',Math.max(0,Math.ceil((c.expires31-Date.now())/1000))+' s')
 let choices=[[L('Drive · ','चलाउनुहोस् · ')+money(offered),'take21('+i+','+offered+')'],[L('Other requests','अन्य अनुरोधहरू'),'list21()']]
 if(!send){
  d+=line(L('Your fare','तपाईंको भाडा'),money(fare))
  choices.push(['−  NPR 10','bid21('+i+','+max(0,add-10)+')'],['＋  NPR 10','bid21('+i+','+min(200,add+10)+')'],[L('Send offer','प्रस्ताव पठाउनुहोस्'),'bid21('+i+','+add+',true)'],[L('Decline','अस्वीकार'),'offers21.splice('+i+',1);offers21.length?list21():rides21(true)'])
 }else choices.push([L('Change fare','भाडा बदल्ने'),'bid21('+i+','+add+')'],[L('Decline','अस्वीकार'),'offers21.splice('+i+',1);offers21.length?list21():rides21(true)'])
 grid(guest21(c)+'   ·   '+(c.distance/1000).toFixed(2)+' km',d,choices)
 $('panel').classList.add('fare21')
}
function take21(i,fare){
 const o=offers21[i];if(!o||state.trip&&!remote22||!Number.isInteger(fare)||fare<o.gross||fare>o.limit)return
 if(stale31(o))return
 const c={...o,gross:fare},v=lots[c.home]
 if(remote22){
  if(!unpaid22()||abs(tr.v)>.21)return
  remote22=false;offers21=[];tr.care31=100;tr.start31=tr.clock;tr.issue31=0;tr.contract=c;tr.gross=c.gross;tr.goal=c.origin;tr.free=false;tr.loaded=false;tr.waypoint=null;tr.fines=tr.tickets=0;tr.replenished=tr.fixed=0;tr.closed=-1;tr.daily=null
  resume();save();updateHUD();return
 }
 if(!taxi22(modelID())&&!canDrive41(11))return vehicle35(11)
 if(taxi22(modelID())&&!canDrive41())return vehicle35(modelID());
 if(!taxi22(modelID()))choose9(11)
 state.trip={...quoteTrip(),network:true,free:false,owner:!!owned()?.active,s:-v.z,x:v.x,yaw:v.yaw27??v.a*pi/2,contract:c,loaded:false,goal:c.origin,visited:{},fuel:100,slides:[],gross:c.gross,closed:-1}
 offers21=[];start();save()
 notice(L('Pick up ','चढाउनुहोस् · ')+guest21(c)+'  ·  '+stopName(c.origin))
}
function taxiHud21(){
 const c=tr.contract
 if(!c?.taxi21||walking||tr.handling||tr.check15||tr.pump11||tr.toll!=null||tr.waypoint!=null||tr.failed)return
 const name=guest21(c)
 $('action').textContent=(tr.loaded?L('Drop off ','ओराल्नुहोस् · '):L('Pick up ','चढाउनुहोस् · '))+name
 if(!tr.trafficMsg&&$('routeHint').hidden){
  $('routeHint').textContent=(tr.loaded?L('To ','गन्तव्य · '):L('Pickup · ','चढाउने · '))+stopName(tr.goal)+' · '+name+' × '+c.count
  show('routeHint',true)
 }
}

;
// fleet22.js
// Bodies use family-specific hard points. Gear, mass, price and ownership are independent.
const line22=[
 ['City hatch','सिटी ह्याच',0,3,62,0xe3ede9,1.735,4.24,1.51,4.05,26,11,24200,900,224],
 ['Metro electric','मेट्रो इलेक्ट्रिक',0,4,74,0x3193a8,1.735,4.24,1.51,5.39,31,11,78200,1620,310],
 ['Himal 16 commuter','हिमाल १६',0,15,46,0xf4eadb,1.95,5.915,2.28,3.61,24,0,53500,2620,1200],
 ['Valley minicoach','उपत्यका मिनीबस',1,23,41,0xf3e8cb,2.29,7.82,3.01,3.14,22,1,83600,4850,1970],
 ['Summit 4WD','शिखर फोर ह्विल',0,5,48,0x384e48,1.735,4.24,1.51,4.17,28,11,69200,1890,395],
 ['Farm utility','कृषि पिकअप',2,2,51,0x9b4833,1.98,5.56,2.02,3.85,24,6,45700,2090,1940],
 ['Nightliner XL','रात्रि डिलक्स',1,36,31,0x26366c,2.56,12.12,3.84,2.36,22,7,155000,11850,3200],
 ['Granite 8×4','निर्माण टिपर',2,16,26,0xd48120,2.56,8.39,3.27,1.71,16,3,113000,9350,16000],
 ['Rescue van','एम्बुलेन्स',0,2,56,0xfff9eb,2.07,5.81,2.7,4.75,30,0,63700,2690,480],
 ['School shuttle','स्कुल भ्यान',0,10,49,0xffb400,1.96,5.22,2.41,3.45,20,0,42600,2080,780],
 ['Road King 6×4','रोड किङ',2,12,29,0x194c98,2.48,9.04,3.72,1.86,19,2,107500,7700,12000],
 ['Bagmati EV 16','बागमती इभी १६',0,15,66,0xd1e6e5,1.99,5.84,2.44,4.58,27,0,75500,2550,1150]
]
if(globalThis.yatraBasic63)line22.push(
 ["Apex GT","एपेक्स जीटी",0,1,62,0xc72835,1.80,4.24,1.40,6.8,56,11,0,1250,150],
 ["Summit Sport","समिट स्पोर्ट",0,1,67,0x2469ce,1.83,4.24,1.42,7.4,61,11,0,1340,150],
 ["Valley RS","भ्याली आरएस",0,1,70,0xe9ab2c,1.85,4.24,1.39,8.0,65,11,0,1290,150]);
const shape22=i=>i>=12?line22[i-12][11]:i
const taxi22=i=>[11,12,13,16].includes(i)
for(let [j,row] of line22.entries()){
 let [en,np,k,load,hz,c,w,l,h,acc,top,shape,price,tare,payload]=row
 catalogue.push(row.slice(0,11));stickers.push(price);mass13.push([tare,payload])
 variantSpecs.push({...specs[k],load,c,w,l,h,acc,top,stop:j>=12?[10.2,10.8,11.4][j-12]:[7,5.45,5.2][k]})
 horns19.push([328+j*13,417+j*14])
}
function equipment22(r,s){
 const {w,h,f,d,truck,bus,van,pick,i,c}=s,id=modelID(),g=r.parts
 r.motors22=[];r.links22=[]
 if(i===11&&id!==11&&id<24){
  // Lifted passenger greenhouse above the belt. Crossovers get a luggage deck.
  const tall=id===16?.32:id===13?.19:.116
  r.body.scale.set(id===12?.94:1.047,1,id===12?.89:1.023)
  for(const obj of g.children){
   if(!obj.isMesh||obj.material.map||obj.material===lamps21)continue
   const p=obj.geometry.attributes.position
   for(let k=0;k<p.count;k++){
    let y=p.getY(k),z=p.getZ(k),a=clamp((y-.92)/.49,0,1)
    p.setY(k,y+a*tall);if(z>.58)p.setZ(k,z+a*.339)
   }
   p.needsUpdate=true;obj.geometry.computeVertexNormals();soften18(obj.geometry)
  }
  for(let o of g.children)if(o.isMesh&&o.material.map&&o.position.y>1.5)o.position.y+=tall
  r.original=r.shell.geometry.attributes.position.array.slice()
  for(let a of [-1,1]){
   box(0x142328,a*.53,1.511+tall,.524,.054,.059,1.385)
   box(0x172331,a*.855,.252,0,.084,.12,1.87)
   if(id===16)box(0xb9bec0,a*.91,.224,0,.128,.046,1.69)
  }
  box(id===13?0x17d1d6:0x19252b,0,.492,-2.287,1.01,.028,.016)
  if(id===16)for(let k=-2;k<=2;k++)box(0x909698,.184*k,.62,-2.294,.041,.16,.02)
 }
 if(id>=14&&id<22&&i!==11){
  const name=['TOURIST  •  NEPAL','VALLEY  /  23','','KRISHI  •  कृषि','NIGHTLINER  XL','GRANITE  /  16 T','AMBULANCE  •  102','SCHOOL VAN'][id-14]
  const paint=[0x177583,0x854937,0,0xe7b244,0xd2924e,0x292e30,0x147868,0x202629][id-14]
  for(let a of [-1,1]){
   let length=pick||truck?1.85:d*1.54,z=pick||truck?f+1.29:0,y=bus?1.429:truck?1.19:pick?.948:1.038
   box(paint,a*(w+.035),y,z,.024,.175,length)
   label(g,name,min(length-.05,2.27),.165,a*(w+.056),y,z,'#102732','#fff5cf',a*pi/2)
   if(id===20)for(let b of [-1,1])box(0x0c8a77,a*(w+.046),1.621,1.407,.025,b===1?.52:.154,b===1?.154:.52)
   if(id===18)for(let k=0;k<9;k++)box(0xc5a379,a*(w-.098),2.59,f+2.477+k*.992,.044,1.172,.148)
   if(id===17||id===19)for(let k=0;k<5;k++)box(0x233038,a*(w+.014),id===17?1.27:1.985,d-.225-.49*k,.044,id===17?.947:1.742,.068)
  }
  if(id===20||id===21){
   box(0x162533,0,h+.087,f+1.28,1.44,.112,.263)
   for(let a of [-1,1]){
    box(id===21?0xffb12a:a<0?0xed3333:0x3679fb,.404*a,h+.179,f+1.28,.554,.128,.22)
   }
  }
 }
 // Chassis rails, exhaust, steering links and suspension travel.
 for(let a of [-1,1]){
  box(0x252c31,a*w*.54,i===11?.212:.391,0,.087,.103,d*1.62)
  if(id!==13&&id!==8&&a===1)part(cyl,0x747570,.462,i===11?.22:.368,d-.39,.094,.827,.094,0,0,pi/2)
 }
 mesh16(g,'chrome12')
 for(let v of r.rollers){
  let spring=group16(r.body,v.hub.position.x*.696,v.R,v.z)
  for(let k=0;k<6;k++)part(cyl,k%2?0x454b50:0x899398,0,.049*k,0,.089,.045,.089)
  mesh16(spring);r.links22.push([spring,v])
 }
 if([20,21].includes(id))for(let a of [-1,1]){
  const b=new T.Mesh(new T.BoxGeometry(.555,.129,.23),new T.MeshBasicMaterial({color:id===21?0xffca31:a===1?0x398fff:0xff2819}))
  b.position.set(.404*a,h+.183,f+1.28);r.body.add(b);r.motors22.push(b)
 }
}
function flex22(r,active){
 if(r.window22){
  const pane=r.window22
  pane.scale.y+=((active&&windowDown?.052:1)-pane.scale.y)*.145
  pane.position.y=pane.userData.belt*(1-pane.scale.y)
 }
 if(r.mirror22){
  const a=r.mirror22,fold=active?.fold22?.855:1
  a.scale.x+=(fold-a.scale.x)*.16
 }
 for(const [spring,v] of r.links22){
  spring.position.y=v.hub.position.y
  spring.scale.y=clamp(1+(v.R-v.hub.position.y)*2.98,.5,1.6)
  const load=active?.loaded?.019:0,press=(active?.flat&&v.z<0&&v.a<0?.12:0)+load
  v.wheel.scale.set(1+press*.48,1-press,1-press)
  v.hub.position.y-=press*v.R
 }
 r.motors22.forEach((o,i)=>o.visible=!!active&&active.engine&&(modelID()===20?active.siren22:active.handling||active.door)&&((active.clock*5|0)%2===i))
}
const pod22=group16(panel21),grips22=[],shifter22=group16(pod22),idol22=group16(pod22)
const dashMap22=document.createElement('canvas');dashMap22.width=324;dashMap22.height=164
const navTex22=new T.CanvasTexture(dashMap22);navTex22.colorSpace=T.SRGBColorSpace
const navPanel22=plate21(panel21,new T.MeshBasicMaterial({map:navTex22,toneMapped:false}))
let mapAt22=0
function assemble22(){
 for(let a of [-1,1]){
  let arm=group16(pod22)
  bead12(0x171e23,0,0,0,.178,.231,.147)
  for(let j=0;j<4;j++)bead12(0x353c40,-a*.039,.087-.043*j,.032,.118,.051,.092)
  bead12(0x25282d,-a*.074,-.028,.075,.086,.122,.079,-a*.53)
  part(cyl,0x183a44,.031*a,-.267,-.012,.161,.391,.159,a*.157)
  part(cyl,0xb68c52,.011*a,-.131,0,.159,.026,.169)
  mesh16(arm);grips22.push(arm)
 }
 part(cyl,0x8a9296,0,.151,0,.046,.329,.046)
 bead12(0x212932,0,.322,0,.151,.151,.158);bead12(0x919ba1,0,.37,.01,.112,.065,.126);mesh16(shifter22)
 for(let j=0;j<10;j++)bead12(j%2?0xc97419:0xf1b43a,.11*cos(j*.628),.029,.069*sin(j*.628),.064,.049,.051)
 bead12(0xd9a548,0,.08,0,.116,.128,.105);bead12(0xf1c679,0,.16,0,.071,.077,.073)
 part(cyl,0x8e4515,0,.009,0,.298,.027,.176);mesh16(idol22)
}
assemble22()
let lastGear22,grab22=0
function interior22(mid,y,R,wide,top){
 pod22.position.set(0,0,-.505);pod22.scale.setScalar(.505)
 const now=performance.now(),gear=driveGear()
 if(lastGear22!==gear){grab22=now;lastGear22=gear}
 const reach=sin(pi*clamp((now-grab22)/670,0,1))
 shifter22.position.set(mid-.746,-1.115,0);shifter22.rotation.z=(tr.rev?.35:((tr.gear||1)%2?.13:-.13))
 grips22.forEach((arm,i)=>{
  let a=i?1:-1,angle=(i?.32:pi-.32)+.69*Math.tanh(wheel.rotation.z)
  arm.position.set(mid+R*.455*cos(angle),y-.334+R*.455*sin(angle),0)
  if(!i)arm.position.lerp(new V(mid-.746-.32*shifter22.rotation.z,-.79,.021),reach)
  arm.rotation.z=.12*a+.155*sin(angle);arm.visible=state.gloves22!==false
 })
 idol22.position.set(-wide*.74,top-.024,0);idol22.visible=state.decor22!==false
 navPanel22.visible=state.dashGPS22!==false&&isWorld()
 project21(navPanel22,wide*(heavy17()?-.366:-.188),top-.151,wide*(heavy17()?.216:.226),.184,.778)
 if(navPanel22.visible&&now>mapAt22){
  mapAt22=now+240
  const c=dashMap22.getContext('2d'),g=guide8(),mapEl=document.getElementById('map')
  c.fillStyle='#061721';c.fillRect(0,0,324,164)
  if(mapEl?.width)c.drawImage(mapEl,5,8,157,148)
  c.fillStyle='#ffc764';c.font='bold 29px sans-serif';c.fillText(g.text,169,61,149)
  c.font='bold 20px sans-serif';c.fillStyle='#c8eee4';c.fillText(stopName(tr.goal),169,105,148)
  c.fillText((g.dist/1000).toFixed(2)+' km',169,133,148);navTex22.needsUpdate=true
 }
}

;
// city22.js
// Service landmarks on the connected map. Keep their footprints off the driveable lanes.
const districts22=[],officers22=[],displays22=[],hills22=[]
const services22=[
 [0,'असन • मःम र चिया','Momo & tea',0xbb522d],
 [1,'कलंकी • सर्भिस सेन्टर','Motor works',0x176475],
 [2,'पोखरा • लेकसाइड होटल','Lake Hotel',0x2b7975],
 [13,'स्वास्थ्य केन्द्र','Health post',0x1d7652],
 [15,'आन्तरिक विमानस्थल','Domestic Airport',0x24527c],
 [20,'होटल हिमाल','Himal Hotel',0x943b32],
 [18,'मुग्लिन • थकाली खाना','Thakali kitchen',0xa55a24],
 [26,'काठमाडौं • बस सेवा','Bus Terminal',0x32685c],
 [6,'विद्यालय','School',0x995829],
 [10,'पेट्रोल पम्प','Fuel',0x9e3434],
 [24,'नागढुङ्गा • खाजा','Tea house',0x663a23],
 [25,'त्रिशूली बजार','Fresh produce',0x1a7c5d]
]
function build22(){
 if(districts22.length)return
 for(const [n,sign,name,c] of services22){
  const lot=lots[n],g=group16(town8),terminal=n===15,hotel=n===20||n===2,pump=n===10||n===1
  let best=-1
  for(const offset of [22,32,42])for(const dir of [0,pi,pi/2,-pi/2]){
   let x=lot.x-offset*sin(dir),z=lot.z-offset*cos(dir)
   if(locate(x,z).d<(terminal?18:16))continue
   let score=min(25,locate(x,z).d)-blockers.filter(b=>abs(b.x-x)<b.w+7&&abs(b.z-z)<b.d+6).length*32-(lake8(x,z)?110:0)
   if(score>best){best=score;g.position.set(x,ground8(x,z),z);g.rotation.y=dir}
  }
  if(best<0){g.position.set(lot.x,ground8(lot.x,lot.z)+2,lot.z);label(g,sign,6.1,.82,0,4,0,'#103442','#f7edcc');districts22.push(g);continue}
  const W=terminal?15:10,H=hotel?10:terminal?6:3.24
  box(0x8f8b79,0,.09,0,W+.83,.18,7.5)
  if(!pump)box(hotel?0xdcb392:0xe9dec7,0,H/2,-1,W,H,3.6)
  for(let k=-2;k<=2;k++){
   const x=k*W*.19
   if(!pump)for(let y=1.59;y<H-.2;y+=2.95){
    box(0x333331,x,y,.84,W*.17,2.26,.17)
    box(0x244856,x,y,.948,W*.155,2.1,.06)
    box(0x94acaf,x,y,1,.053,2.1,.05)
    if(y>3&&hotel){
     box(0x847e73,x,y-.98,1.32,W*.193,.13,1.34)
     for(let j=-2;j<=2;j++)box(0x273e42,x+.33*j,y-.503,1.913,.043,.95,.038)
     box(0x343f40,x,y,1.913,W*.197,.044,.047)
    }
   }
   if(pump&&k%2){
    box(c,x,1.043,1,.89,1.83,.617);box(0x142d30,x,1.427,1.33,.652,.398,.056)
    for(let j=0;j<12;j++)line16(0x17181d,[x+.486+.199*sin(j*pi/12),1.4-j*.083,1],[x+.486+.199*sin((j+1)*pi/12),1.4-(j+1)*.083,1],.043)
   }
  }
  for(let a of [-1,1])box(c,a*(W*.5-.189),1.86,2.86,.155,3.67,.164)
  box(c,0,3.4,1.61,W+.32,.18,4.34)
  for(let k=0;k<18;k++)box(k%2?c:0xdfdbc7,(k-8.5)*W/18,3.217,3.757,W/18,.36,.08)
  label(g,sign,W*.88,.948,0,3.944,3.737,'#14383b','#fff4ba')
  label(g,name.toUpperCase(),4.35,.569,0,2.753,1.186,'#2c2422','#ffcf73')
  if([0,18,24,25].includes(n))for(let j=-1;j<=1;j++){
   box(0x714527,j*1.98,.524,2.13,1.84,.764,.95)
   for(let a=0;a<28;a++)bead12([0xec9c2c,0xa7bd42,0xc93b19][j+1],j*1.98+(a%7-3)*.241,.966+.086*cos(a),1.8+Math.floor(a/7)*.218,.21,.209,.22)
  }
  if(terminal){
   part(cyl,0xb8b8a8,4,7,0,1.44,6,1.44)
   part(cyl,0x205468,4,10,0,3.35,1.59,3.35)
   part(cyl,0xf1eae0,4,10.88,0,3.72,.23,3.72)
   for(let a of [-1,1])line16(0xeeeeea,[0,7,0],[a*3,7.54,.4],.34,.21)
  }
  mesh16(g);districts22.push(g)
  solid8(g.position.x,g.position.z,abs(sin(g.rotation.y))>.5?5:W,abs(sin(g.rotation.y))>.5?W:5)
 }
 // Lowland rice paddies and terraced fields, with bunds following the hillside.
 for(const [x,z] of [[-813,-342],[-780,137],[-175,561],[819,267],[538,606],[-518,603]]){
  const g=group16(town8,x,ground8(x,z),z)
  for(let j=0;j<10;j++){
   const y=.48*j,w=65-2*j
   box(0x745538,0,y-2.476,6*j,w,5,6.13)
   box([0x79904a,0x9caa43,0xa6a34d][j%3],0,y+.09,6*j,w,.15,6.02)
   for(let k=0;k<7;k++)box(0x687a38,0,y+.194,6*j-2.6+.81*k,w,.073,.083)
  }
  mesh16(g);hills22.push(g)
 }
 for(const x of [11,-11,331]){
  for(let j=0;j<7;j++){
   let z=277+21*j,y=ground8(x,z)
   box(0x625e57,x,y+4.25,z,.189,8.5,.189);box(0x494640,x,y+8,z,2.08,.136,.189)
   if(j<6)for(let a=-1;a<2;a++)run20(0x282c30,t=>[x+a*.646,y+8.14-.749*sin(t*pi),z+21*t],.033,8)
  }
 }
 mesh16(town8)
 for(let id of signals9){
  const [x,z]=junctions[id],o=person19(4)
  o.position.set(x+9,ground8(x+9,z+9)+.06,z+9);town8.add(o);officers22.push({id,o})
 }
 for(const lamp of lamps9){
  let {amber}=lamp,tag=label(town8,'',.982,.572,0,0,0,'#091925','#ffc952')
  tag.position.copy(amber.position);tag.position.y+=1.533;tag.rotation.y=amber.rotation.y
  displays22.push({tag,lamp})
 }
}
function neighbourhood22(){
 for(const g of districts22)g.visible=(g.position.x-tr.x)**2+(g.position.z+tr.s)**2<(state.eco?125:227)**2
 for(const g of hills22)g.visible=(g.position.x-tr.x)**2+(g.position.z+tr.s)**2<352**2
 for(let {o,id} of officers22){
  o.visible=!state.eco&&dist8(tr.x,-tr.s,o.position.x,o.position.z)<91
  if(!o.visible)continue
  let f=(tr.clock+id*3)%28
  o.rotation.y=f>=12?pi*1.5:pi;o.children[4].rotation.z=f>=24?1.75:.79+.52*sin(tr.clock*4)
  o.children[3].rotation.x=f>=24?-1.46:-.58
 }
 for(const {tag,lamp} of displays22){
  tag.visible=dist8(tr.x,-tr.s,tag.position.x,tag.position.z)<82
  if(!tag.visible)continue
  const n=countdown15(lamp.node,lamp.e),phase=phase21(lamp.node,lamp.e),k=n+100*phase
  if(tag.userData.last===k)continue
  tag.userData.last=k
  let t=tag.material.map,b=t.image.getContext('2d')
  b.fillStyle='#101618';b.fillRect(0,0,512,128);b.fillStyle=['#56ff91','#ffcb25','#ff4025'][phase];b.font='bold 119px monospace';b.textAlign='center';b.fillText(String(n).padStart(2,'0'),256,106,473);t.needsUpdate=true
 }
}
function traffic22(a,i,e,dist,v,dx,dz){
 const gap=dist8(tr.x,-tr.s,a.x,a.z)
 if(i&&gap<66&&!crossLevel29(a,tr)){
  const along=(tr.x-a.x)*dx+(-tr.s-a.z)*dz
  const opposing=-sin(tr.yaw)*dx-cos(tr.yaw)*dz<-.52
  if(along>0&&!opposing&&gap<34&&abs((tr.x-a.x)*dz-(-tr.s-a.z)*dx)<2.3){
 const margin=car().l*.5+4+wet()*2+abs(tr.v)*.51
 v=min(v,max(0,abs(tr.v)+(gap-margin)*.68))
 }
 if(tr.horn26>tr.clock&&gap<38&&along<0&&!opposing){a.lane=min(a.lane||0,-.49);v*=.81;a.flash17=tr.clock+.36}
 if(opposing&&along>0&&e.narrow){
   a.lane=min(a.lane||0,-.43)
   if((tr.horn26>tr.clock||heavy17())&&gap<21)v=min(v,max(0,(gap-12)*.41))
   a.flash17=max(a.flash17||0,tr.clock+.25)
   v=min(v,max(1.4,(gap-6)*.31))
  }
  if(tr.siren22&&along<0&&gap<43){a.lane=min(a.lane||0,-.69);v=min(v,3.4)}
 }
 if(i&&shuttles[0].active&&dist8(a.x,a.z,shuttles[0].x,shuttles[0].z)<21&&a.e===shuttles[0].e){
  a.lane=-.79;v=min(v,4.2)
 }
 if(rush9()&&dist<60&&i&&i%3===0)v*=.86
 return v
}

;
// shift22.js
let remote22=false,run22=false,inside22=false,raw22=0,prev22=0
const nearDoor22=()=>abs(walkX-car().w/2)<1.3&&abs(walkZ+car().l*.28)<1.44
const unpaid22=()=>isWorld()&&!tr.contract&&taxi22(modelID())
function change22(k,cmd){
 state[k]=state[k]===false;save();cmd()
}
function console22(){
 const play=mode!=='menu'
 show('cabTools',false)
 if(mode==='drive'){pause()}
 const toggle=(k,n)=>[n+' · '+(state[k]===false?'OFF':'ON'),'change22(\''+k+'\',console22)']
 const rows=[
  ['Graphics & traffic','renderMenu31()'],['Steering & tilt','controlMenu31()'],['Samsung Galaxy · Adaptive 60','galaxy28()'],toggle('city28','Valley street life'),toggle('fan26','Cabin fan'),['Seat depth · '+(['Normal','Forward','Back'][state.depth26||0]),'cycle26(0)'],['Truck horn · '+tunes31[state.music31||0],"setting31('music31',5,console22)"],['Stock melody · '+(state.tune26||'By model'),'cycle26(1)'],
  toggle('dashGPS22','Dashboard GPS'),toggle('gloves22','Driver hands'),toggle('decor22','Dashboard charm'),
  toggle('weather22','Cloud shadows'),toggle('sound22','Street sounds'),
  ['Calibrate tilt','state.zero22=raw22;state.gyro=1;save();console22()'],
  ['Reset tilt centre','state.zero22=0;save();console22()'],
  ['Ultra · 60 FPS','performance22(2)'],['Ultra · 90 FPS','performance22(3)'],['Battery · 30 FPS','performance22(0)'],
  ['Jacket · '+['Teal','Blue','Maroon','Khaki'][state.coat22||0],'coat22()']
 ]
 if(play){
  rows.unshift(['Fold mirrors · '+(tr.fold22?'ON':'OFF'),'tr.fold22=!tr.fold22;save();console22()'],
    ['Cab light · '+(tr.cab22?'ON':'OFF'),'tr.cab22=!tr.cab22;save();console22()'])
  if(modelID()===20)rows.unshift(['Siren · '+(tr.siren22?'ON':'OFF'),'tr.siren22=!tr.siren22;save();console22()'])
 }
 rows.push([L('Back','फर्कनुहोस्'),'return32()'])
 grid(L('Driver console','ड्राइभर प्यानल'),'Hold the phone in landscape at your usual driving angle to calibrate. Frame rates are targets.',rows)
}
function performance22(rate){
 if(rate===2||rate===0)return preset31(rate?2:0)
 state.quality=rate?3:1;state.fps=rate;state.eco=rate?0:1;state.adapt=1;state.flag19=!!rate;save();quality();console22()
}
function coat22(){
 state.coat22=((state.coat22||0)+1)%4
 if(walker21){
  walker21.actor.removeFromParent()
  walker21.actor.traverse(o=>{if(!o.geometry)return;o.geometry.dispose();if(o.material.map&&o.material.map!==softShadow){o.material.map.dispose();o.material.dispose()}})
  walker21=null
 }
 save();console22()
}
function life22(){
 if(!walking)return
 walkDrive=turnWalk=0;keys={};mode='pause';mute();syncRadio13()
 const at=atPump(),id=isWorld()?terminal9():-1
 let rows=[[L('Driver life · food & rest','चालक जीवन · खाना र आराम'),'driverLifeMenu46()'],[L('Vehicle inspection','सवारी जाँच'),'life22detail()']]
 if(state.k===1)rows.push([inside22?'Return to kerb':'Walk the aisle','aisle22()'])
 if(at)rows.push([L('Fuel / charge station','इन्धन / चार्ज केन्द्र'),'resume();leaveCab(true);stationOpen45()'])
 rows.push([L('Back to driver','चालकमा फर्कनुहोस्'),'resume()'])
 grid(L('Driver stop','चालक विश्राम'),line(L('Location','स्थान'),id>=0?stopName(id):at?'Fuel station':'Roadside')+line('Cash',money(state.cash))+L('Walk to a shop or park at a service stop to eat and rest.','पसल नजिक हिँड्नुहोस् वा बिसौनीमा आराम गर्नुहोस्।'),rows)
}
function life22detail(){
 panel(modelName(modelID()),line('Fuel',Math.round(tr.fuel)+'%')+line('Damage',Math.round(tr.damage)+'%')+line('Tyres',Math.round(tr.tyre)+'%')+line('Brake heat',Math.round(tr.heat11)+'°C')+line('Fatigue',Math.round(tr.tired11)+'%'),[['Back','life22()']])
}
function aisle22(){
 inside22=!inside22;walkX=inside22?0:-car().w*.5-.78;walkZ=inside22?car().l*.5-1.88:-car().l*.5+1.92
 walkYaw=0;resume()
}
function visit22(i){if(walking)return driverLifeMenu46()}
function fleetMenu22(){
 if(state.trip)return choose(0)
 grid('Fleet • 24','Choose a vehicle. Use Special work to start its service.',catalogue.map((v,j)=>[String(j+1).padStart(2,'0')+' · '+modelName(j)+' · '+role24[j]+(seats24[j]?' • '+seats24[j]:''),'choose9('+j+');closePanel()']).concat([['Back','hub10()']]))
}
function duty22(){
 if(state.trip)return busy32()
 let i=modelID()
 if(taxi22(i))return rides21()
 const duties={9:[26,6,'School bus · 30 seats'],14:[0,2,'Tourist shuttle'],15:[26,9,'Intercity express'],17:[19,20,'Farm delivery'],18:[2,0,'Night sleeper'],19:[18,11,'Construction haul'],20:[20,13,'Emergency transfer'],21:[15,6,'School run']}
 if(!duties[i])return board9()
 const [a,b,title]=duties[i],q=quote9(a,b)
 panel(title,stopName(a)+' → '+stopName(b)+' · '+money(q.gross),[['Start shift','service22('+a+','+b+')'],['Back','hub10()']])
}
function service22(a,b){
 if(state.trip)return
 const c=quote9(a,b);c.order=[a,b];c.service24=true
 if(modelID()===18)state.time=2
 if(modelID()===20)c.deadline11=90+Math.round(c.distance/7)
 accept9(a,b,c);if(modelID()===20)tr.siren22=true;save()
}
function phone22(){
 if(!unpaid22()||walking)return
 if(abs(tr.v)>.2)return notice('Stop to view requests')
 pause();remote22=true;rides21()
}
function back22(){if(remote22){remote22=false;resume()}else closePanel()}
function offersDecor22(c,j,k){
 const n=c.origin>=first27?[null,first27+15,first27+38,first27+120][j]:j===1?15:j===2?2:j===3?20:null
 if(n!=null&&n!==c.origin){
  c.goal=n;c.order[1]=n;c.transfer22=n===15||n===first27+15?'Airport':c.origin>=first27?'City':'Hotel'
  c.distance=Math.round(route8(...junctions[lots[c.origin].id],lots[n].id).distance+125)
 }
 const night=phaseSchedule39().name==='Night',peak=rushHours39()
 c.period22=night?'Night':peak?'Peak':'Day'
 c.pay22=k%2?'Wallet':'Cash'
 c.gross=10*Math.round((149+c.distance*.46+(c.transfer22?90:0))*(night?1.35:peak?1.2:1)*(modelID()===13?1.24:1)/10)
 c.limit=c.gross+10*(1+k%4)
 return quote31(c,k)
}
function portrait22(c){
 const tint=['#9a4c38','#1f736e','#56558e','#496180'][c.guest%4]
 return '<svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="'+tint+'"/><path d="M7 34 Q20 16 33 34Z" fill="#c3d7d4"/><ellipse cx="20" cy="17" rx="9" ry="11" fill="#d99b73"/><path d="M10 17Q10 1 22 6Q31 6 30 16L19 11Z" fill="#251f20"/><path d="M16 17h2m4 0h2m-7 5q3 2 6 0" stroke="#492f29" fill="none"/></svg>'
}
function total22(days){
 return (state.ledger22||[]).filter(o=>o.day>Math.floor((Date.now()+20700000)/86400000)-days).reduce((a,b)=>a+b.amount,0)
}
function receipt22(row,c){
 row.pay22=c.pay22||'Cash';row.transfer22=c.transfer22
 const day=Math.floor((Date.now()+20700000)/86400000)
 state.ledger22=(state.ledger22||[]).filter(o=>o.day>day-7)
 let item=state.ledger22.find(o=>o.day===day)
 if(item)item.amount+=row.net
 else state.ledger22.push({day,amount:row.net})
}
function sim22(dt){
 const r=tr
 if(unpaid22()&&r.clock>=(r.ping22??8)){
  r.ping22=r.clock+55;page21++;notice('Yatra Taxi • New request');tone(783,.16,.061);talk20('ride22',2)
 }
 if(state.audio&&r.siren22&&r.engine&&r.clock>=(r.beep22||0)){
  r.beep22=r.clock+.39;tone((r.clock*2.5|0)%2?740:994,.365,.078)
 }
 if(state.sound22!==false&&state.audio&&isWorld()&&r.clock>=(r.nextNoise22??5)){
  r.nextNoise22=r.clock+6+rand()*6
  const near=shuttles.some(a=>a.active&&dist8(r.x,-r.s,a.x,a.z)<27)
  if(near){tone(367,.112,.019);tone(461,.107,.017)}
  else if(state.weather===2&&!r.warn22){r.warn22=true;talk20('wind22',2)}
  else if(state.time!==2){tone(2250,.074,.009);tone(2610,.142,.006)}
 }
}
function hud22(){
 show('job22',!walking&&unpaid22()&&!tr.handling)
 $('job22').textContent=tr.ping22?'● Rides':'Taxi'
}
function render22(t,m){
 const world=isWorld()
 if(world)neighbourhood22()
 if(mode==='menu'||!tr){show('flash22',false);return}
 const r=tr
 if(cab.visible){
  if(r.cab22){dash21.material.color.setRGB(.91,.755,.58);leather21.material.color.setRGB(.88,.715,.55)}
  for(const {body} of mirrors)body.visible=!r.fold22
 }
 let storm=state.weather===4&&!state.eco
 const f=(r.clock+11)%29
 show('flash22',storm&&f<.29)
 if(storm&&f<.29){$('flash22').style.opacity=.14*(1-f/.29);sun.intensity+=1.85}
 if(!state.eco&&state.weather!==0&&state.weather22!==false){
  sun.intensity*=.87+.117*sin(.24*r.clock+r.x*.018)
  scene.fog.density=max(scene.fog.density,.0028+wet()*.0019+.00042*sin(.19*r.clock+r.s*.011))
 }
 if(state.time===1||state.time===3)sun.color.g*=.94
 if(cam===0&&!walking&&!photo&&!boarding&&mode==='drive'&&abs(r.v)>1){
  camera.rotation.z+=clamp(-r.roll*.23,-.034,.034)
  camera.rotation.x-=.006*abs(r.steer)
 }
 sky.material.uniforms.travel22.value=state.weather22===false||state.eco?0:r.clock;prev22=t
}
function ledger22(){
 panel('Taxi earnings',line('Completed rides',state.rides21||0)+line('Today',money(total22(1)))+line('Last 7 days',money(total22(7)))+state.log.filter(o=>o.taxi21).slice(0,6).map(o=>line(guest21(o)+' · '+(o.pay22||'Cash'),money(o.net))).join(''),[['Back','hub10()']])
}

;
// design23.js
// Per-model hard points. Hood rake delta, glazing height, rail taper,
// grille pattern, cabin finish, vent style, instruments, spoke count, radio position.
const designs23=[
 [.09,.01,.010,0,'67655e','bdc4ca',0,0,3,.43],
 [.11,.03,.013,2,'253439','b98a51',2,1,4,.49],
 [-.05,-.024,.005,1,'49382c','d48f42',1,2,2,.39],
 [.06,-.016,.002,3,'3d4143','edaa37',3,2,4,.46],
 [-.07,.02,.012,2,'283345','a7bfd2',0,1,3,.45],
 [.13,.042,.021,4,'38393c','cd7854',3,0,4,.51],
 [.09,.02,.034,1,'2a2f32','ababaa',1,0,3,.44],
 [.26,.063,.032,0,'402b2c','dfa55d',1,1,4,.49],
 [-.12,-.04,.005,4,'182e38','4bd3be',2,3,2,.48],
 [-.07,.028,.008,3,'454844','ddad52',0,2,3,.42],
 [.22,-.013,.015,2,'43484b','99a2ae',3,0,4,.41],
 [0,0,0,0,'706050','d0b895',0,0,3,.454],
 [0,0,0,3,'343b41','bc483c',1,1,3,.39],
 [0,0,0,4,'283d46','78e2ee',2,3,2,.484],
 [-.17,.041,.014,2,'524538','c7996a',1,1,4,.47],
 [.02,-.037,.018,1,'333742','789cb4',0,0,3,.43],
 [0,0,0,1,'313633','a6a495',3,2,4,.46],
 [-.24,-.04,.009,3,'524a40','b7a58d',0,2,2,.41],
 [.37,.072,.025,4,'222030','bb865b',2,3,3,.50],
 [-.14,-.039,.002,1,'303134','fb8d29',1,2,4,.38],
 [.054,.069,.008,4,'3d5056','e3e8ec',3,3,4,.446],
 [-.21,-.02,.004,3,'514b46','e6bb51',0,0,3,.421],
 [.03,.024,.012,0,'2e3748','c6964f',1,2,3,.43],
 [-.09,.031,.01,4,'1b3a40','60dec7',2,3,2,.46]
]
if(globalThis.yatraBasic63)designs23.push([0,-.05,.025,1,"20242d","cf3b46",1,2,3,.43],[0,-.04,.03,2,"202632","4f9ddd",3,1,3,.43],[0,-.06,.04,3,"29271e","ddae46",2,2,3,.43]);
function style23(r,s){
 const id=modelID(),{w,h,d,f,c,bus,truck,van,pick,belt,top}=s
 const [,,taper,face]=designs23[id],g=r.parts,steel=0xc3c9cc,black=0x152027
 // Shape the upper shell and all its glazing around the same centreline.
 for(const child of g.children){
  if(!child.isMesh||child.material.map||!taper)continue
  const geo=child.geometry,p=geo.attributes.position
  if(!p||geo.type!=='BufferGeometry')continue
  for(let j=0;j<p.count;j++){
   const t=clamp((p.getY(j)-belt)/(top-belt),0,1)
   p.setX(j,p.getX(j)*(1-t*t*taper))
  }
  p.needsUpdate=true;geo.computeBoundingSphere()
 }
 r.original=r.shell.geometry.attributes.position.array.slice()
 const metal=face===3?0x48505a:steel,front=f-(s.i===11?.184:.188)
 if(truck||id===16||id===17){
  // Tubular bumper cage and kick plates.
  const high=truck?1.03:.71,low=truck?.58:.33
  for(let a of [-1,1]){
   line16(metal,[a*w*.51,low,front-.105],[a*w*.5,high+.094,front-.075],.073,.093)
   line16(black,[a*w*.51,low,front],[a*w*.51,low,front-.175],.09)
   for(let j=0;j<2;j++)box(metal,a*(w+.052),low-.14+j*.13,f+.53,.15,.044,.64)
  }
  for(let y of [low,high])run20(metal,t=>[(2*t-1)*w*.79,y,front-.114+.12*(2*t-1)**4],.054,16)
 }
 if(id===0||id===14||id===17||id===16||id===6){
  const start=pick?f+2.98:id===16?-.12:f+1.35,end=id===16?1.29:d-.41,Y=pick?1.6:id===16?1.875:h+.008
  for(let a of [-1,1]){
   for(let y of [Y,Y+.212])line16(metal,[a*w*.76,y,start],[a*w*.76,y,end],.041)
   for(let j=0;j<6;j++)box(black,a*w*.76,Y+.1,start+(end-start)*j/5,.049,.232,.046)
  }
  for(let j=0;j<7;j++)box(black,0,Y,start+(end-start)*j/6,w*1.55,.043,.065)
  if(id===14||id===17){
   for(let j=-1;j<=1;j++){
    let H=id===17?.52:.35
    box([0x82422c,0x365f64,0x9c7247][j+1],j*w*.47,Y+H/2+.02,(start+end)*.5,w*.44,H,(end-start)*.68)
    for(let a of [-1,1])box(black,j*w*.47,Y+H+.026,(start+end)*.5+a*.46,w*.452,.014,.045)
   }
  }
 }
 if(bus||truck||id===10){
  const level=top+.07,depth=bus?.58:truck?.35:.31
  if(id!==8){
   box(id===7||id===18?black:c,0,level,f+s.rake-depth*.24,w*1.85,.086,depth)
   for(let j=-2;j<=2;j++)box(id===20?0x269dd6:0xffb231,j*w*.36,level+.056,f+s.rake-depth*.69,.124,.048,.078)
  }
  if(id===8||id===18||id===15){
   const len=id===8?4.5:2.3
   box(0xc3c5c3,0,h+.068,.35,1.69,.19,len)
   for(let j=-5;j<=5;j++)box(0x263440,0,h+.167,.35+j*.08*len,1.28,.009,.056)
  }
  if(id===2||id===19||id===5){
   for(let a of [-1,1]){
    const z=f+2.59
    part(cyl,metal,a*(w-.16),h*.62,z,.139,h*.88,.139)
    part(cyl,black,a*(w-.16),h*.8,z,.204,h*.27,.204)
    for(let j=0;j<4;j++)part(cyl,steel,a*(w-.16),h*.7+j*.13,z,.218,.022,.218)
   }
  }
 }
 if(id===12||id===13||id===16){
  const Y=id===16?1.817:id===12?1.612:1.683
  // Rear quarter sections, rising D pillars and tailgate cap.
  for(let a of [-1,1]){
   line16(c,[a*.747,.92,1.72],[a*.596,Y-.083,1.32],.108,.142)
   line16(black,[a*.75,.985,1.69],[a*.592,Y-.113,1.274],.055,.052)
   if(id===16)for(let z of [-1.29,1.28])run20(black,t=>[a*.878,.318+.414*sin(pi*t),z+.41*cos(pi*t)],.056,22)
  }
  box(id===13?black:c,0,Y-.04,1.312,1.235,.062,.283)
  box(0xcc2724,0,Y-.043,1.46,.694,.022,.022)
  if(id===13)box(0x90ecff,0,.605,front-.025,1.36,.022,.04)
 }
 if(id===21||id===9){
  for(let a of [-1,1])for(let j=0;j<3;j++)box(black,a*(w+.032),belt+.139+j*.15,.575,.036,.028,d*1.29)
 }
 if(id===20)for(let a of [-1,1])for(let j=0;j<8;j++)box(j%2?0xf9ee68:0xbf292b,a*(w+.038),.729,d-.31-j*.32,.042,.214,.31)
 mesh16(g,'chrome12')
}
// Draw the fascia in its own model coordinate system. The live camera,
// navigation display, instruments and rotating steering wheel sit above it.
let active23=-1
function texture23(w,h){
 const el=document.createElement('canvas');el.width=w;el.height=h
 const tx=new T.CanvasTexture(el);tx.colorSpace=T.SRGBColorSpace
 return tx
}
const fascia23=texture23(2048,512),rim23=texture23(768,768)
function cabArt23(id){
 if(active23===id)return
 active23=id
 const [,,,,base,alloy,vent,gauge,spokes,centre]=designs23[id],trim='#'+alloy,body='#'+base
 const c=fascia23.image.getContext('2d'),rx=centre*2048,ix=2048*hub23(id)
 const radius=[14,48,7,4][vent],heavy=heavy17(),digital=gauge===3
 function grad(y,h,...colors){
  const g=c.createLinearGradient(0,y,0,y+h)
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g
 }
 function panel(x,y,w,h,r,fill){
  c.fillStyle=fill;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
 }
 function type(str,x,y,size,col){
  c.fillStyle=col;c.font='bold '+size+'px sans-serif';c.textAlign='center';c.fillText(str,x,y)
 }
 function dial(x,y,r){
  const g=c.createRadialGradient(x-6,y-8,1,x,y,r)
  ;['#65686b','#222428','#0b0d0e',trim,'#0b0d0f'].forEach((v,i)=>g.addColorStop([0,.6,.82,.9,1][i],v))
  panel(x-r,y-r,2*r,2*r,r,g);panel(x-1,y-r*.78,3,r*.27,1,'#ebefee')
 }
 function ventAt(x,y,w,h){
  panel(x-4,y-4,w+8,h+8,radius+3,grad(y,h,'#0b0d11',trim,'#828789'))
  panel(x,y,w,h,radius,'#090d10')
  c.save();c.clip()
  for(let j=5;j<(vent===3?w:h);j+=vent===2?9:12){
   if(vent===3)panel(x+j,y,6,h,2,grad(y,h,'#61696b','#24292b'))
   else panel(x,y+j,w,6,2,grad(y+j,6,'#7f8588','#282c2e','#0d1013'))
  }
  panel(x+w*.45,y+h*.42,w*.19,12,4,grad(y+h*.42,12,'#dcdede','#474a4c'));c.restore()
 }
 c.clearRect(0,0,2048,512)
 panel(0,0,2048,512,0,grad(0,512,'#8a9192',body,'#12151b',body,'#18191d','#090b0e'))
 panel(0,5,2048,41,0,grad(5,41,'#292d2f','#141719','#474c4b'))
 for(let j=0;j<130;j++)panel(14+j*16,11,9,16,3,'#090b0d')
 panel(0,179,2048,digital?6:18,0,grad(179,18,'#080c10',trim,'#d4d1c7','#1b1c22'))
 panel(38,203,rx-243,211,18,'#101417')
 panel(42,208,rx-251,200,16,grad(208,200,body,'#222429'))
 panel(rx*.54-65,224,123,24,7,grad(224,24,'#090c11','#4f5254','#101215'))
 for(let j=0;j<99;j++)panel(24+j*21,165,10,1.7,1,'#bbb6a780')
 type(catalogue[id][0].toUpperCase(),rx*.51,302,26,trim)
 const W=digital?193:vent===1?154:172,sy=digital?32:52+id%3*10
 panel(rx-W-6,sy-7,W*2+12,457,radius+16,grad(sy,430,trim,'#131615','#676766','#191d1e'))
 panel(rx-W,sy,W*2,442,radius+12,grad(sy,440,'#2c3033','#11151a',body))
 if(!digital){
  const vw=vent===1?81:W*.65
  for(let a of [-1,1])ventAt(rx+a*W*.51-vw/2,sy+18,vw,75)
  type('▲',rx,sy+63,25,'#fb5350')
 }else ventAt(rx-W+20,sy+10,2*W-40,39)
 const screenY=digital?sy+65:sy+113
 panel(rx-W+12,screenY,2*W-24,digital?172:99,8,grad(screenY,102,'#656a6d','#08090c','#404448'))
 panel(rx-W+16,screenY+4,2*W-32,digital?163:90,7,grad(screenY,90,'#0f161e','#152c31','#070b0d'))
 for(let a of [-1,1])dial(rx+(W-42)*a,screenY+49,22)
 for(let j=-3;j<=3;j++){
  panel(rx+j*42-18,sy+251,36,34,5,grad(sy+251,34,'#77797a','#34373a','#13161a'))
  type(['⏮','−','A/C','△','FM','+','⏭'][j+3],rx+j*42,sy+273,14,j===0?'#ff715b':'#f4f5ee')
 }
 for(let j=-1;j<=1;j++)dial(rx+j*93,sy+338,39)
 const iy=gauge===2?53:34
 panel(ix-262,iy-19,524,233,digital?24:gauge===1?115:62,grad(iy-19,215,'#87898a',body,'#0a0c10','#161b1c'))
 panel(ix-240,iy,480,198,digital?17:55,grad(iy,198,'#141616','#040609','#36393a'))
 ventAt(1844,69,vent===1?105:164,104)
 if(heavy)for(let k=0;k<6;k++){
  panel(1783+k%3*59,227+Math.floor(k/3)*72,48,63,6,grad(218,70,'#727579','#202628','#0c0e13'))
  type(['P','☼','↔','↟','A','!'][k],1807+k%3*59,263+Math.floor(k/3)*72,20,trim)
 }
 if(heavy)commercial24(id,c,panel,grad,type,dial,ventAt,trim,body,ix)
 // Fine moulded-grain variation in the dash surface, independent of game RNG.
 if(!heavy&&maps21.cabin.image?.width){
  const img=maps21.cabin.image
  c.save();c.globalCompositeOperation='soft-light';c.globalAlpha=.32
  c.drawImage(img,0,heavy?img.height*.5:0,img.width,img.height*.5,0,0,2048,512);c.restore()
 }
 const ev28=[8,13,23].includes(id),name28=catalogue[id][0].split('•')[0].trim()
 panel(65,382,460,83,9,grad(382,83,'#374044','#17191b','#242527'))
 type(name28.toUpperCase(),289,418,23,trim)
 type(ev28?'ELECTRIC   /   REGEN':(state.k===2?'FREIGHT   •   '+car().load+' T':role24[id].toUpperCase()),289,447,18,'#d7d6c9')
 for(let k=0;k<3+id%6;k++)panel(94+k*46,467,39,4,2,trim)
 fascia32(c,id,trim);fascia33(c,id,trim,body,panel,grad,type,ix);fasciaMarks34(c,id,trim,panel);const grain=c.getImageData(0,0,2048,512)
 for(let j=0;j<grain.data.length;j+=4){
  let v=(Math.random()-.5)*10
  for(let k=0;k<3;k++)grain.data[j+k]+=v
 }
 c.putImageData(grain,0,0)
 fascia23.needsUpdate=true;dash21.material.map=fascia23
 const a=rim23.image.getContext('2d');a.clearRect(0,0,768,768);a.save();a.translate(384,384)
 function stroke(r,width,color){
  a.beginPath();a.arc(0,0,r,0,2*pi);a.lineWidth=width;a.strokeStyle=color;a.stroke()
 }
 const leather=a.createRadialGradient(0,0,302,0,0,379)
 ;['#0b0d0f','#383a3a','#121516',heavy?'#37393b':'#4a4640','#0a0b0d'].forEach((v,j)=>leather.addColorStop(j/4,v))
 stroke(340,heavy?59:74,leather)
 a.setLineDash([5,6]);stroke(313,2,trim);a.setLineDash([])
 for(let theta of spokes===4?[.14,1.05,2.09,pi-.14]:spokes===3?[.075,pi/2,pi-.075]:[.21,pi-.21]){
  a.save();a.rotate(theta)
  a.fillStyle='#15181a';a.beginPath();a.moveTo(45,-77);a.lineTo(321,-38);a.lineTo(321,43);a.lineTo(69,89);a.fill()
  a.fillStyle=trim;a.fillRect(111,26,177,9)
  if(abs(cos(theta))>.8)for(let k=0;k<3;k++){a.fillStyle='#434749';a.fillRect(165+k*41,-30,35,43);a.fillStyle='#dbdcd7';a.fillRect(174+k*41,-11,16,3)}
  a.restore()
 }
 const hub=a.createLinearGradient(0,-112,0,129);hub.addColorStop(0,'#636463');hub.addColorStop(.2,body);hub.addColorStop(1,'#121314')
 a.fillStyle=hub;a.beginPath();a.roundRect(-159,-111,318,236,vent===1?110:46);a.fill();a.lineWidth=4;a.strokeStyle='#090b0b';a.stroke()
 a.fillStyle=trim;a.textAlign='center';a.font='bold 32px sans-serif';a.fillText(catalogue[id][0].split(' ')[0].toUpperCase(),0,4,211)
 a.font='15px sans-serif';a.fillText(ev28?'EV':heavy?(state.k===1?'COACH':'DIESEL'):'SRS',0,71);a.restore();rim23.needsUpdate=true;leather21.material.map=rim23
}
function hub23(i){return [.712,.764,.689,.734,.718,.748,.709,.728,.757,.694,.739,.719,.687,.75,.732,.716,.743,.681,.765,.711,.724,.705,.693,.72][i]}

;
// services24.js
// Seats exclude the driver. Freight capacities remain tonnes.
const role24=['Local microbus','Intercity coach','Market freight','Aggregate tipper','Fuel delivery','Container freight','Produce pickup','Sleeper coach','Urban electric bus','School service','Parcel delivery','Taxi hire','Compact taxi','Electric taxi','Commuter shuttle','Regional minibus','4WD hire','Farm delivery','Night coach','Construction haul','Medical transfer','School shuttle','Long-haul freight','Electric microbus']
if(globalThis.yatraBasic63)role24.push("GT sports coupe","Sport road car","RS track car");
const seats24=[12,34,0,0,0,0,0,32,36,30,0,4,3,4,15,23,4,0,32,0,2,10,0,15]
for(let i=0;i<catalogue.length;i++)if(seats24[i])catalogue[i][3]=variantSpecs[i].load=seats24[i]
const reserved24=i=>taxi22(i)||[9,20,21].includes(i)
function passengers24(r){
 if(!r?.loaded||freight9())return 0
 return min(car().load,r.contract?.line28?r.onboard28||0:r.contract?.count??r.onboard24??car().load)
}
function demand24(a,b,r=scheduleTrip39()){
 let maxSeats=car().load
 if(modelID()===20||modelID()===9||modelID()===21)return maxSeats
 return max(1,min(maxSeats,Math.round(maxSeats*(.6+.4*((a*53+b*13+modelID()*11)%23)/22)*demandScale39(r))))
}
function work24(){
 if(state.trip)return busy32()
 const id=modelID()
 if(taxi22(id))return rides21()
 if(reserved24(id))return duty22()
 return board9()
}
function routeOK24(id,n){
 if(reserved24(id))return false
 if(id===8)return n===3
 if([1,7,18,5,4].includes(id))return [1,2,5,6,7,8,9,10,11].includes(n)
 return true
}
function dispatch24(){
 let id=modelID(),list=[]
 if(taxi22(id))list.push(['Ride requests · airport / hotel / city','rides21()'])
 else if(reserved24(id))list.push([role24[id],'duty22()'])
 else{
  list.push(['Terminal assignments','board9()'])
  for(const n of corridorRows39())if(routeOK24(id,n))list.push([corridorName(n)+' · '+corridors[n].at(-1)[0]/1000+L(' km',' किमि'),'routeSelect('+n+')'])
  if(routeOK24(id,0))list.push(['Original routes','routeSelect(0)'])
  if([14,15,17,18,19].includes(id))list.push(['Special work','duty22()'])
 }
 list.push([L('Kathmandu Valley','काठमाडौं उपत्यका'),'valleyMenu27()'],[L('Open World','खुला संसार'),'regionalMenu61()'],['Free drive · '+corridorName(state.region||3),'routeSelect('+(state.region||3)+',true)'],['Change vehicle','fleetMenu22()'],['Close','closePanel()'])
 grid(modelName(id),role24[id]+' · '+payload9(),list)
}
function riders24(g,person,w,d,id){
 const total=seats24[id],bus=state.k===1,cols=bus?4:3
 const rows=Math.ceil(total/cols),first=-d+(bus?2.1:1.83),end=d-.55
 const group=group16(g)
 for(let j=0;j<total;j++){
  const row=Math.floor(j/cols),x=(bus?[-.77,-.37,.37,.77]:[-.64,0,.64])[j%cols]*w
  person(x,first+(end-first)*row/max(1,rows-1),j+1)
  const p=batch(group)
  p.scale.x=bus?.89:.95
 }
 return group
}

;
// traffic24.js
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
 if(!signalHas57(node)||dist>75)return Infinity
 let colour=phase21(node,e),gap=dist-14.95-a.spec24.l*.5
 if(colour===0||gap< -1.1||colour===1&&gap<a.speed*a.speed/10+1)return Infinity
 return max(0,gap)
}
for(const [j,a] of traffic.entries())assign24(a,j,j%3)
for(const [j,a] of followers.entries())assign24(a,j+6,a.k)

;
// cabin24.js
// Commercial vehicles use a broad horizontal fascia. Truck switches are
// on a tall angled centre tower, coach controls in a bank beside the wheel.
function commercial24(id,c,panel,grad,type,dial,ventAt,trim,body,ix){
 const bus=state.k===1,ev=id===8
 const metal=grad(0,330,'#969992',body,'#242829','#131617')
 panel(0,0,2048,512,0,metal)
 panel(0,6,2048,53,0,grad(6,52,'#171a19','#343a39','#0a0e12'))
 for(let j=0;j<4;j++)ventAt(96+j*462,13,328,34)
 panel(0,64,2048,9,0,grad(64,9,trim,'#100f0c'))
 if(bus){
  panel(0,79,762,289,11,grad(79,289,body,'#444343','#181a1f'))
  panel(0,294,780,18,4,grad(294,18,'#0c1012',trim,'#121212'))
  for(let j=0;j<24;j++)panel(82+j*24,332,14,92,4,'#0e1215')
  panel(681,41,450,365,23,grad(41,365,'#767978','#313334','#141517'))
  panel(694,53,422,319,14,'#101417')
  panel(711,72,387,82,6,grad(72,82,'#05242b','#1f4241','#0c1e20'))
  type(id===9?'SCHOOL SERVICE':id===7||id===18?'NIGHT EXPRESS':ev?'CITY ELECTRIC':'INTERCITY',904,125,31,'#ffbd57')
  for(let j=0;j<6;j++)dial(744+j*62,304,25)
 }else{
  panel(34,90,603,222,22,grad(90,222,'#15181b','#57554e','#111416'))
  panel(51,97,572,204,17,grad(97,204,body,'#333131'))
  panel(277,251,134,28,6,grad(251,28,'#181a1b','#707072','#141617'))
  panel(65,325,561,41,8,grad(325,41,'#989693','#252627','#090e11'))
  panel(657,25,407,454,18,grad(25,454,'#b6ae98','#3b4141','#111511'))
  panel(666,33,389,447,11,grad(33,447,'#282a29','#131618','#373c42'))
  ventAt(695,56,142,90);ventAt(883,56,142,90)
  type('▲',859,111,28,'#fc533a')
  for(let j=0;j<3;j++)dial(741+j*118,316,45)
 }
 panel(bus?720:682,168,bus?370:354,80,5,grad(168,80,'#06090a','#203133','#06090c'))
 for(let j of [-1,1])dial((bus?905:859)+j*151,207,21)
 const hull=bus?37:13
 panel(ix-303,1,606,292,hull,grad(0,288,'#8b8c88','#272b2d','#0d1012','#2d3235'))
 panel(ix-289,15,578,254,hull,'#111418')
 panel(ix-274,33,548,195,hull,grad(33,195,'#030609','#21272b','#040609'))
 const sx=bus?ix+319:ix-449
 for(let j=0;j<10;j++){
  const x=sx+j%3*53,y=82+Math.floor(j/3)*77
  panel(x,y,45,67,6,grad(y,67,'#787d79','#2e3030','#141617','#08090a'))
  type((bus?['D1','D2','AC','↔','☼','F','R','△','P','STOP']:['H','L','△','↟','P','4L','F','R','AC','!'])[j],x+22,y+29,15,'#eee6d4')
  panel(x+13,y+49,19,4,2,j===2?'#ff694c':j%3?'#37413b':'#d99a44')
 }
 if(!bus)ventAt(1837,81,153,131)
 for(let j=0;j<8;j++)panel(ix-198+j*52,239,33,9,3,j===1?'#b8312f':'#383a35')
}
const aux24=texture23(640,220),board24=plate21(panel21,new T.MeshBasicMaterial({map:aux24,toneMapped:false}))
const trim24=group16(panel21),rail24=group16(trim24),divider24=group16(trim24)
for(let j=0;j<4;j++)box([0x8c5f17,0xc7830b,0xffda54,0x9c6418][j],.014*j,0,0,.015,1.45,.023)
batch(rail24)
box(0x111918,0,0,0,.054,1.23,.032);box(0x585c5b,.014,0,.016,.009,1.23,.012);batch(divider24)
let auxKey24=''
function fitHeavy24(id,left,w,top,h,wide,mid){
 board24.visible=trim24.visible=heavy17()
 if(!heavy17())return
 const bus=state.k===1
 rail24.visible=bus;divider24.visible=!bus&&[2,3,19].includes(id)
 rail24.position.set(-wide*.787,.34,-1.04);divider24.position.set(-wide*.401,.408,-1.035);divider24.scale.y=1.18
 project21(board24,left+w*(bus?.225:.161),top-.392,bus?.674:.746,.216,.944)
 const values=bus?[passengers24(tr),car().load,Math.round(tr.air||0)]:[Math.round(tr.air||0),Math.round(tr.temp),Math.round(tr.fuel)]
 const key=[id,...values,tr.door,Math.round(tr.heat11),tr.contract?.line28,tr.goal,tr.handling>0].join('/')
 if(key===auxKey24)return
 auxKey24=key
 const c=aux24.image.getContext('2d');c.fillStyle='#111619';c.fillRect(0,0,640,220);c.textAlign='center'
 if(bus){
  c.fillStyle='#ffbf57';c.font='bold 71px monospace';c.fillText(values[0]+' / '+values[1],196,115)
  c.font='bold 31px sans-serif';c.fillText(tr.contract?.line28?'L'+tr.contract.line28+' · '+stopName(tr.goal):'PASSENGERS',192,175,348)
  c.fillStyle=tr.door?'#ffa24b':'#6ee1a3';c.fillText(tr.handling?'BOARDING':tr.door?'DOOR OPEN':'DOOR SHUT',492,89)
  c.fillStyle='#c9d9da';c.fillText('AIR '+values[2]+'%',492,153)
 }else values.forEach((v,i)=>{
  const X=109+211*i
  c.fillStyle='#07090b';c.beginPath();c.arc(X,109,96,0,2*pi);c.fill();c.strokeStyle='#afb0aa';c.lineWidth=6;c.stroke()
  for(let k=0;k<=20;k++){
   const t=(.78+k*.072)*pi
   c.strokeStyle=k>17?'#ec793e':'#eeeeea';c.lineWidth=k%5?2:4
   c.beginPath();c.moveTo(X+78*cos(t),109+78*sin(t));c.lineTo(X+89*cos(t),109+89*sin(t));c.stroke()
  }
  c.fillStyle='#f5e8ce';c.font='bold 23px sans-serif';c.fillText(['AIR','TEMP','DIESEL'][i],X,161);c.fillText(v+(i===1?'°':'%'),X,131)
  const angle=(.78+1.44*clamp(v/(i===1?130:100),0,1))*pi
  c.beginPath();c.moveTo(X,101);c.lineTo(X+68*cos(angle),101+68*sin(angle));c.strokeStyle='#ff5725';c.lineWidth=6;c.stroke()
 })
 aux24.needsUpdate=true
}
function nepal24(r,s){
 const {w,h,d,f,bus,truck,van,top,belt,c}=s,id=modelID(),g=r.parts
 if(truck){
  const rail=0xe7e4cd
  for(let a of [-1,1]){
   for(let j=0;j<3;j++)box(j===1?0x315953:0xf6c034,a*(w+.03),belt-.18-j*.059,f+1.26,.024,.05,2.15)
   for(let j=0;j<3;j++)box(0x242c33,a*(w+.09),.43+j*.169,f+2.026,.18,.055,.628)
   box(rail,a*(w-.09),top+.094,f+.981,.069,.214,1.37)
   if(id===2){
    for(let j=0;j<11;j++){
     const z=f+2.76+(2*d-3.09)*j/10
     box(0xa14c26,a*(w+.043),1.84,z,.08,1.97,.091)
     box(0xf9d753,a*(w+.088),1.36,z,.024,.061,.088)
    }
    for(let k=0;k<3;k++)box(rail,a*w,2.899+k*.152,1.29,.07,.058,2*d-2.68)
   }
  }
  for(let j=0;j<11;j++)box([0xbd3420,0xf9b729,0x19776e][j%3],(j-5)*.192,top+.04,f+.03,.182,.08,.089)
  label(g,id===2?'शुभ लाभ':'यात्रा',1.2,.178,0,top+.062,f-.047,'#123537','#ffcd55',pi)
 }else if(bus){
  for(let a of [-1,1])for(let j=0;j<10;j++){
   const z=f+1.74+j*(2*d-2.42)/10
   box(id===9?0x252727:0x344b57,a*(w+.026),belt-.278,z,.034,.086,.51)
   if(id===7||id===18)box(0xd1a06d,a*(w-.079),belt+.47,z,.038,.928,.169)
  }
  if(id===9)for(let a of [-1,1]){
   box(0x111b20,a*(w+.055),belt-.12,0,.04,.26,d*1.58)
   label(g,'SCHOOL BUS',2.34,.207,a*(w+.081),belt-.12,0,'#121d23','#ffdc46',a*pi/2)
  }
 }else if(van){
  for(let a of [-1,1]){
   box(0x29323a,a*(w+.041),belt-.101,.853,.027,.065,d*1.13)
   box(0xb8c2c6,a*(w+.059),belt-.235,f+2.21,.04,.147,.055)
   if(id===14)for(let j=0;j<3;j++)box([0x26526b,0x17858b,0xe1b257][j],a*(w+.043),.881-j*.058,.62,.019,.047,3.85-j*.25)
  }
 }
 mesh16(g,'chrome12')
}

;
// town24.js
// Grade a bench below the plot. The hill starts beyond the back wall
// across the full depth of the plot, including on hairpins and fork roads.
function cut24(s){
 let center=Math.round(s/12)*12,depth=5,edge=29
 for(const t of [36,650,1320,2000,...places.map(p=>p[0]),...stations]){
  if(abs(t-s)<17){center=t;depth=15;edge=34;break}
 }
 if(roadKind===3&&depth===5){center=Math.round(s/16)*16;depth=7}
 const y=height(center)-.18
 let wall=min(X(s)-27,verge23(center,depth)-edge)
 return {y,wall}
}
function shelf24(s,t){
 const A=cut24(s),B=cut24(t)
 function surface(c,u,v){
  color.set(c)
  for(let p of [u[0],v[0],u[1],u[1],v[0],v[1]])point(...p)
  // Exposed soil, terrace risers and crops share the route material atlas.
  mark18(pts.length/3-6,c===0x948364?2:c===0x71583c?4:3)
 }
 const line=(x,h)=>[s,t].map((p,j)=>[x(p,j?B:A),h(p,j?B:A),-p])
 const hillHeight=p=>(24+8*sin(p/30))*(1-bpPlain45(roadKind,p));
 const far=line((p,b)=>b.wall-47,(p,b)=>height(p)+hillHeight(p))
 const wall=line((p,b)=>b.wall,(p,b)=>b.y)
 const lot=line(p=>X(p)-7.4,(p,b)=>b.y)
 surface(0x406847,line(p=>X(p)-230,p=>height(p)-25*(1-bpPlain45(roadKind,p))-.2*bpPlain45(roadKind,p)),far)
 if(roadKind===4||roadKind===3||bpPlain45(roadKind,s)>.85)surface(0x547341,far,wall)
 else{
 let edge=wall
 for(let i=0;i<6;i++){
 const level=(p,b,j)=>b.y+(height(p)+hillHeight(p)-b.y)*j/6
 const lip=line((p,b)=>b.wall-7.84*i-1.9,(p,b)=>level(p,b,i+1))
 const bed=i===5?far:line((p,b)=>b.wall-7.84*(i+1),(p,b)=>level(p,b,i+1))
 surface(0x71583c,lip,edge);surface([0x849940,0x9da44b,0x627f36][i%3],bed,lip);edge=bed
 }
 }
 surface(0x82944b,wall,lot)
 surface(0x948364,lot,line(p=>X(p)-6,p=>height(p)-.14))
}
const facades24=['औषधि पसल','खाजा घर','यात्रु निवास','काठ उद्योग','नेपाली कपडा','हिमाल बैंक','किराना पसल','चिया बगान','कृषि केन्द्र','मोटर वर्कशप','हुलाक','मोमो घर']
function shop24(s,i){
 let n=(i*37+Math.floor(i/7)*5+roadKind*11)%facades24.length
 const x=verge23(s,5)-13.3,z=-s,y=height(s),w=5.7+n%3*.76,d=5.9+(i%4)*.65
 const floor=[1,2,3,1,2,3,1,1,2,1,2,2][n],h=3.2*floor
 const paint=[0xe2eadf,0xb4623e,0xf8db97,0x9a8170,0x96bcc1,0xe9e6da,0xe2a893,0xb9cba1,0xdda051,0x80898b,0xe9cdab,0xa14933][n],ink=0x342d2b,trim=[0x1c7465,0xa43721,0x28465c,0x48342b][n%4]
 const front=x+w*.5,flat=n%3===2||n===0||n===4
 box(0x726d66,x,y-.82,z,w+.62,1.63,d+.65)
 function facade(kind,...args){
  const first=pts.length/3
  box(...args)
  mark18(first,kind)
 }
 facade(11,paint,x,y+h*.5,z,w,h,d)
 for(let f=0;f<floor;f++){
  let H=y+f*3.2
  box(0xede1cb,x,H+3.13,z,w+.28,.18,d+.25)
  for(let a of [-1,1]){
   for(let b of [-1,1]){
    box(ink,x+a*1.51,H+1.68,z+b*(d/2+.036),1.37,1.67,.13)
    facade(12,0x385467,x+a*1.51,H+1.68,z+b*(d/2+.113),1.193,1.42,.04)
    box(0xc7bbb0,x+a*1.51,H+1.68,z+b*(d/2+.14),.064,1.45,.036)
   }
   box(ink,front+.012,H+1.39,z+a*d*.29,.095,1.86,1.36)
   facade(12,0x476475,front+.08,H+1.43,z+a*d*.29,.056,1.65,1.19)
  }
  if(f){
   box(0xbfaf96,front+.54,H,z,1.14,.17,d-.25)
   for(let j=-5;j<=5;j++)box(ink,front+1.03,H+.47,z+j*.52,.048,.96,.046)
   box(ink,front+1.03,H+.98,z,.075,.077,5.47)
  }
 }
 if(flat){
  part(cyl,0x20282e,x-.8,y+h+.81,z+.51,1.35,1.61,1.35)
  for(let j=0;j<3;j++)part(cyl,0x394047,x-.8,y+h+.31+j*.48,z+.51,1.41,.06,1.41)
  if(n===2||n===5)box(0x345572,x+1.1,y+h+.44,z-1.48,2.25,.085,2.15,-.28)
 }else for(let a of [-1,1])box(trim,x+a*w*.26,y+h+.48,z,w*.59,.185,d+.74,-a*.31)
 box(ink,front+.075,y+1.19,z,.15,2.38,n===9?4.98:1.67)
 if(n===9||n===3)for(let j=0;j<8;j++)box(0x778684,front+.17,y+2.27-j*.15,z,.06,.132,n===9?4.91:1.6)
 if(n===0){for(let j of [-1,1])box(0x0c9661,front+.19,y+1.8,z+2,.12,j<0?1:.24,j<0?.24:1)}
 if(n%2)for(let j=-5;j<=5;j++)box(j%2?trim:0xf5e1c2,front+.71,y+2.46,z+j*.5,1.51,.084,.494,-.17)
 street26(s,n,front,y,z,d,floor);label(scene,facades24[n],4.96,.69,front+.21,y+2.87,z,'#'+trim.toString(16),'#fff1ce',pi/2)
}

;
// trucks25.js
// Photo coordinates are measured on the supplied images. Project each piece of
// signwriting onto its own panel so it follows the cab, doors and bumper.
const art25=['quarry','green','blue'].map((name,i)=>{
 const tex=graphics62.texture('truck'+i)
 tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=min(8,renderer.capabilities.getMaxAnisotropy())
 const mat=new T.MeshPhongMaterial({map:tex,side:T.DoubleSide,shininess:13,specular:0x202327})
 mat.userData.shared12=true
 return {mat,w:[1024,2048,960][i],h:[768,1536,642][i]}
})
const ref25=i=>i===3||i===2||i===22
function imagePanel25(parent,id,rect,points,n=5,m=3){
 const {mat,w,h}=art25[id],g=new T.BufferGeometry(),pos=[],uv=[],indices=[]
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  let u=i/n,v=j/m,b=[(1-u)*(1-v),u*(1-v),u*v,(1-u)*v]
  for(let k=0;k<3;k++)pos.push(b.reduce((s,t,l)=>s+t*points[l][k],0))
  uv.push(b.reduce((s,t,l)=>s+t*rect[2*l],0)/w,1-b.reduce((s,t,l)=>s+t*rect[2*l+1],0)/h)
  if(i<n&&j<m){const p=j*(n+1)+i;indices.push(p,p+1,p+n+2,p,p+n+2,p+n+1)}
 }
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices);g.computeVertexNormals()
 const o=new T.Mesh(g,mat);o.receiveShadow=true;parent.add(o);return o
}
function build25(r,s,axles){
 const id=modelID(),tip=id===3,blue=id===22,pic=tip?0:blue?2:1
 const {d,w,f,custom}=s,g=r.parts,ink=0x131b21,steel=0xb9c1c6,red=0xb72021,gold=0xf6b82b
 const paint=custom.rgb17??(custom.color!=null?paints[custom.color]:tip?0xe0e8e9:blue?0xd3d7ce:0x088264)
 const cargo=blue?0x184aa2:paint,z0=f+(tip?1.32:0),rear=f+(tip?3.11:2.46),belt=tip?1.69:1.86,top=tip?2.68:2.89
 const front=(rect,W,H,Y,Z,lean=0)=>imagePanel25(g,pic,rect,[[W/2,Y+H,Z+lean],[-W/2,Y+H,Z+lean],[-W/2,Y,Z],[W/2,Y,Z]])
 r.blink19=[];r.running19=[];r.links22=[];r.motors22=[]
 // Cab lower shell, scuttle and pressed roof, with clearance over the steer tyres.
 loft16(paint,[[1.16,w-.11,z0+.04,rear],[1.26,w-.042,z0,rear],[belt-.09,w-.033,z0,rear],[belt,w-.066,z0+.035,rear-.01]],.115,.02)
 loft16(paint,[[top-.08,w-.083,z0+.175,rear],[top+.018,w-.061,z0+.163,rear+.01],[top+.107,w-.165,z0+.25,rear-.07],[top+.126,w-.24,z0+.29,rear-.115]],.119,.022)
 if(tip){
  loft16(paint,[[.73,.627,f+.025,z0+.13],[1.38,.677,f+.018,z0+.18],[1.57,.644,f+.056,z0+.19],[1.646,.52,f+.146,z0+.21],[1.68,.39,f+.23,z0+.21]],.126,.031)
  for(let a of [-1,1]){
   loftFender25(a,f,w,paint)
   box(paint,a*(w-.087),.926,z0+1.31,.16,.632,.88)
  }
 }else{
  loft16(paint,[[.674,w-.092,f+.01,f+.698],[.805,w-.044,f,f+.776],[1.235,w-.037,f,f+.764]],.092,.025)
  for(let a of [-1,1])box(paint,a*(w-.092),.943,rear-.183,.109,.583,.364)
 }
 r.shell=mesh16(g,'paint12');soften18(r.shell.geometry);r.original=r.shell.geometry.attributes.position.array.slice()
 // Inset panes and the slanted windscreen.
 const rake=tip?.152:.207
 quad16(0x547385,[w-.155,belt,z0+.036],[-w+.155,belt,z0+.036],[-w+.185,top,z0+rake],[w-.185,top,z0+rake])
 mesh16(g,'glass')
 for(let a of [-1,1]){
  const X=a*(w-.094)
  line16(paint,[X,belt-.07,z0+.109],[X*.966,top,z0+.254],.119,.149)
  box(paint,X,(top+belt)/2,rear-.112,.133,top-belt,.213)
  box(ink,X*.99,(top+belt)/2,rear-.582,.076,top-belt,.071)
  const z=z0+.223,L=rear-z-.154
  mesh16(g)
  const panel=group16(r.body,a*(w-.064),0,z)
  panel.userData.leaf=group16(panel)
  r.devices.push({a,panel,start:z})
  box(ink,0,(top+belt)*.5,L/2,.03,top-belt-.04,L)
  mesh16(panel,'glass')
  box(steel,0,belt-.022,L/2,.055,.052,L)
  box(ink,a*.042,belt-.17,L-.162,.039,.05,.185)
  mesh16(panel,'chrome12')
  if(!tip&&!blue){
   let rect=[367,465,832,474,836,1074,368,1076]
   let x=a*.039
   imagePanel25(panel,pic,rect,[[x,top-.054,L],[x,top-.054,.022],[x,1.304,.022],[x,1.304,L]])
  }else{
   if(blue){
    for(let k=0;k<3;k++)box([0x234e93,0xb42b1e,0x334973][k],a*(w-.015),1.461+.122*k,z0+1.213,.04,.084,2.214)
    label(g,'ROAD KING',1.411,.202,a*(w+.019),1.59,z0+1.491,'#1c3378','#efcc64',a*pi/2)
    box(paint,a*(w-.038),2.364,rear-.357,.052,1,.54)
   }else{
    box(gold,a*(w-.024),1.294,z0+.832,.034,.065,1.646)
    imagePanel25(panel,0,[469,181,559,173,569,346,465,336],[[a*.035,top-.034,L],[a*.035,top-.034,.014],[a*.035,1.351,.014],[a*.035,1.351,L]])
   }
  }
  for(let k=0;k<2;k++)line16(ink,[X,top-.12-k*.4,z0+.355],[a*(w+.2),top-.18-k*.373,z0+.067],.034)
  box(ink,a*(w+.205),top-.409,z0+.055,.218,.474,.125)
  box(0x87a1ac,a*(w+.205),top-.409,z0+.124,.176,.406,.018)
  if(!tip)imagePanel25(g,pic,blue?[623,364,639,361,644,387,630,388]:[875,736,949,708,977,806,905,833],[[a*(w+.205)+.101,top-.188,z0-.014],[a*(w+.205)-.101,top-.188,z0-.014],[a*(w+.205)-.101,top-.62,z0-.014],[a*(w+.205)+.101,top-.62,z0-.014]])
  for(let j=0;j<2;j++)box(ink,a*(w-.174),.453+j*.239,rear-.3,.35,.048,.541)
  box(ink,a*.53,1.49,z0+1.077,.532,.682,.142)
  box(ink,a*.53,1.299,z0+.885,.532,.14,.493)
 }
 box(0x22282d,0,belt-.072,z0+.228,w*1.79,.239,.385)
 part(torus12,ink,.581,belt+.135,z0+.512,.218,.218,.218,0,0,-.79)
 box(paint,0,2.003,rear-.038,2*w-.184,1.56,.085)
 mesh16(g)
 if(tip){
  front([584,180,768,183,797,277,594,262],1.984,.823,1.748,z0+.018,.123)
  for(let a of [-1,1])line16(ink,[a*.594,1.748,z0-.006],[a*.139,1.843,z0+.008],.021)
  front([756,312,886,313,886,422,751,430],1.259,.855,.769,f-.056)
  for(let a of [-1,1]){
   box(ink,a*.904,1.006,f-.018,.422,.286,.088)
   const lamp=[670,391,723,390,723,428,670,431]
   imagePanel25(g,0,lamp,[[a*.904+.193,1.132,f-.068],[a*.904-.193,1.132,f-.068],[a*.904-.193,.89,f-.068],[a*.904+.193,.89,f-.068]])
   box(0xf58413,a*1.103,1.281,f+.417,.065,.094,.184)
  }
  box(steel,0,.614,f-.089,2*w,.139,.22)
  box(ink,0,.47,f-.061,2*w-.1,.129,.157)
  box(ink,0,.322,f-.082,2*w-.196,.094,.125)
  for(let a of [-1,1])box(ink,a*.728,.425,f-.08,.079,.283,.103)
 }else{
  const W=2*w-.113
  front(blue?[402,411,636,400,637,483,406,497]:[994,850,1660,839,1655,1244,986,1279],W,1.181,.682,f-.049)
  front(blue?[404,338,613,326,630,391,400,403]:[970,534,1524,526,1621,817,1050,837],W-.121,1.017,1.863,f-.036,.188)
  box(steel,0,1.842,f-.055,W,.057,.084)
  line16(blue?red:0x2545a2,[0,1.855,f-.062],[0,2.897,f+.126],.062,.046)
  for(let a of [-1,1]){
   line16(ink,[a*.466,1.876,f-.082],[a*.74,2.204,f-.012],.014)
   line16(ink,[a*.614,2.172,f-.033],[a*.898,2.223,f-.028],.022)
  }
  box(ink,0,.493,f-.052,W+.08,.363,.19)
  front(blue?[404,503,633,492,639,524,404,539]:[992,1284,1695,1254,1692,1374,985,1419],W+.094,.354,.323,f-.154)
  for(let j=0;j<11;j++)box(blue?steel:j<4?0x008455:j<7?gold:red,0,.804+j*.079,f-.064,.783,.015,.027)
  box(blue?0x323333:0x16814d,0,3.069,f+.123,W,.468,.358)
  front(blue?[394,294,601,283,617,319,393,333]:[942,323,1500,330,1526,516,923,532],W,.483,2.84,f-.069)
  for(let i=0;i<12;i++)box([red,0x15748b,gold,0x174188][i%4],(i-5.5)*W/12,3.313,f+.435,W/12,.043,.985)
  for(let a of [-1,1]){
   for(let j=0;j<6;j++)box([red,steel,0x107f56,gold,0x1f4289,red][j],a*(w-.101),3.143,f+.127+j*.135,.047,.31,.135)
   box(steel,a*(w-.16),3.069,f+1.52,.077,.078,1.64)
   for(let j=0;j<3;j++)box(ink,a*(w-.16),3.015,f+1+j*.624,.05,.156,.056)
   line16(steel,[a*.914,3.07,f+.486],[a*.914,3.521,f+.486],.027)
   for(let j=0;j<2;j++){
    const x=a*(.436+.158*j)
    part(cyl,steel,x,3.411,f+.471,.056,.576,.056,0,0,pi/2)
    part(cone,steel,x,3.411,f+.178,.155,.157,.155,0,0,pi/2)
    part(cyl,ink,x,3.411,f+.094,.122,.014,.122,0,0,pi/2)
   }
   if(!blue){
    const x=a*.904
    imagePanel25(g,1,[1017,117,1091,134,1095,202,1020,184],[[x+.121,3.643,f+.471],[x-.121,3.643,f+.471],[x-.121,3.459,f+.471],[x+.121,3.459,f+.471]])
    for(let j=0;j<4;j++)bead12([0xfc5038,0xffc51a,0xaada1b,0xff8aa8][j],a*1.046,3.354+j*.064,f+.398,.102,.085,.123)
   }
  }
 }
 mesh16(g,'chrome12')
 const shadow=new T.Mesh(new T.PlaneGeometry(w*2.85,d*2.58),tyreShadow18)
 shadow.position.y=.038;shadow.rotation.x=-pi/2;r.body.add(shadow);tyreShadow18.userData.shared12=true
 running25(r,s,axles)
 bed25(r,s,rear)
}
function loftFender25(a,f,w,c){
 {
  const x=a*.911
  box(c,x,1.031,f+.282,.536,.62,.565)
  box(c,x,1.328,f+.686,.545,.159,1.274)
  box(0xf6b82b,x+a*.273,1.305,f+.71,.014,.06,1.195)
 }
}
function running25(r,{f,w,d,custom},axles){
 const g=r.parts,id=modelID(),tip=id===3,blue=id===22,steel=0xa0a8aa,ink=0x151c21
 for(let a of [-1,1]){
  box(ink,a*.512,.682,0,.18,.292,2*d-.34)
  for(const [z,R] of axles){
   const edge=(u,v)=>[a*(w+.033-v*.513),R+(R+.117)*sin(u*pi),z+(R+.117)*cos(u*pi)]
   surface20(ink,edge,26)
   if(z<0){
    const bodyColor=custom.rgb17??(custom.color!=null?paints[custom.color]:tip?0xe0e8e9:blue?0xd3d7ce:0x088264)
    const outer=R+.126
    const upper=tip?1.344:1.248
    surface20(bodyColor,(u,v)=>[a*(w-.012-.034*v),R+(outer*sin(u*pi))*(1-v)+(upper-R)*v,z+outer*cos(u*pi)],32,2)
    for(let side of [-1,1]){
     const back=side>0,limit=back?f+(tip?3.078:2.433):f+.072
     const za=z+outer*side
     box(bodyColor,a*(w-.074),(upper+.626)*.5,(limit+za)*.5,.136,upper-.626,abs(limit-za)+.022)
     box(ink,a*(w-.013),.584,za,.049,.278,.052)
    }
    if(tip){
     box(0xf6b82b,a*(w-.002),1.306,z,.022,.057,2.13)
     box(0xfb9822,a*(w+.008),1.374,z+.168,.068,.083,.141)
    }
   }
   const band=(u,v)=>[a*(w+.037),R+(R+.121-v*.088)*sin(u*pi),z+(R+.121-v*.088)*cos(u*pi)]
   for(let k=0;k<4;k++)ribbon20(z>0||tip?0x242b30:blue?[steel,0x182352,0xa8241c,ink][k]:[0xffc834,0xfff7d2,0xbf2426,ink][k],band,k/4,(k+1)/4,26)
   if(z===axles[0][0]||z===max(...axles.map(v=>v[0])))box(ink,a*(w-.184),.409,z+R+.144,.422,.565,.044)
  }
  box(ink,a*.807,.71,.232,.492,.568,1.012)
  for(let j of [-1,1])box(steel,a*.81,.723,.236+j*.346,.509,.578,.062)
  for(let j=0;j<2;j++)box(ink,a*(w-.069),.51+j*.239,.072,.08,.072,1.64)
  for(let j=0;j<3;j++)box(steel,a*(w-.08),.677,-.703+j*.752,.051,.506,.057)
  box(ink,a*.85,.736,d+.018,.556,.254,.142)
  for(let j=0;j<3;j++)box([0xe6ecec,0x9c121b,0xff951a][j],a*(.688+j*.152),.75,d+.094,.142,.157,.043)
 }
 box(ink,0,.405,d+.091,2*w-.119,.158,.128)
 for(let j=-6;j<=6;j++)box(j%2?0xefe9d5:0x9b1e1a,j*.164,.427,d+.162,.158,.054,.021)
 label(g,custom.plate||(blue?'ना ६ ख २०३१':tip?'बा ५ ख १६१६':'ना ६ ख ४२५२'),.684,.218,0,.733,d+.106,'#161a21','#fef7e3')
 mesh16(g,'chrome12')
 for(let a of [-1,1]){
  const x=a*(tip?.904:.847)
  box(0xfb9632,a*(w-.12),tip?1.27:1.561,f-.089,.124,.081,.038)
  let lamp=batch(r.body);lamp.material=new T.MeshBasicMaterial({color:0xff9308});r.blink19.push(lamp)
  box(0xffebc5,x,tip?1.01:.941,f-(tip?.079:.091),.263,.113,.031)
  lamp=batch(r.body);lamp.material=new T.MeshBasicMaterial({color:0xffebc5});r.running19.push(lamp)
 }
}
function bed25(r,{w,d,custom},rear){
 const id=modelID(),tip=id===3,blue=id===22,g=r.deck26=group16(r.body),start=rear+.123,end=d-.066,L=end-start,z=(start+end)*.5
 const c=custom.rgb17??(custom.color!=null?paints[custom.color]:tip?0xd8e4e5:blue?0x1b4b9b:0x106f50)
 const top=tip?2.548:2.719,base=1.218,ink=0x1d272e,steel=0xa2adb1,trim=tip?0xdde6e7:blue?0x163467:0x125c42
 box(ink,0,1.144,z,2*w-.172,.19,L)
 box(c,0,base,z,2*w-.107,.104,L)
 box(c,0,(top+base)*.5,start,w*2-.045,top-base,.13)
 for(let a of [-1,1]){
  let x=a*(w-.076)
  box(c,x,(top+base)*.5,z,.09,top-base,L)
  for(let Y of [base,top])box(trim,x,Y,z,.155,.126,L+.083)
  const count=tip?4:blue?8:7
  for(let j=0;j<=count;j++){
   let Z=start+j*L/count
   box(trim,a*(w-.018),(top+base)*.5,Z,.096,top-base,.102)
   if(tip&&j<count)line16(0xe5edee,[a*w,top-.082,Z+.026],[a*w,base+.129,Z+L/count-.047],.097,.119)
   if(!tip&&j<count){
    box(j%2?0xe0b243:0xf4ece2,a*(w-.022),1.513,Z+L/count/2,.027,.064,L/count-.14)
    box(steel,a*(w-.019),2.094,Z+L/count/2,.033,.053,.167)
    box(ink,a*w,1.106,Z,.084,.198,.079)
   }
  }
 }
 if(tip){
  box(c,0,2.991,start-.042,2*w-.025,1.07,.144)
  box(0xeaf0ef,0,3.454,start-1.073,2*w-.04,.103,2.219)
  for(let a of [-1,1]){
   line16(trim,[a*(w-.08),1.24,start+.25],[a*(w-.08),3.45,start-.117],.183,.172)
   box(trim,a*(w-.131),3.361,start-.98,.101,.135,1.92)
   part(cyl,ink,a*.422,1.02,start+.71,.179,.987,.179,0,0,1.23)
  }
  imagePanel25(g,0,[211,281,368,266,368,283,211,296],[[w+.041,2.624,end],[w+.041,2.624,start+.17],[w+.041,2.47,start+.17],[w+.041,2.47,end]])
 }else{
  mesh16(g,'paint12')
  // Continuous folded canvas with a peaked ridge, scalloped hems and rope tension.
  const cloth=blue?0x344240:0x244377,hem=blue?0x202b2b:0x182b43
  const edge=(u,v)=>{
   const a=2*u-1,b=abs(a),k=v*7,fold=sin(k*pi)**2
   const x=a*(w+.037+.013*fold)
   return [x,3.492+(blue?.166:.24)*(1-b*b)-.064*fold+.025*sin(32*u+k)+.019*cos(k*5+u*12),start+v*L]
  }
  surface20(cloth,edge,30,56)
  for(let a of [-1,1]){
   const flaps=(u,v)=>{
    let [x,y,Z]=edge(a>0?1:0,u)
    return [x+a*sin(pi*v)*(.031*sin(97*u+2*v)+.041*sin(7*pi*u)**2),y*(1-v)+(2.482+.057*cos(14*pi*u)+.024*sin(63*u))*v,Z]
   }
   surface20(cloth,flaps,84,9);ribbon20(hem,flaps,.79,1,84)
   for(let j=0;j<=7;j++){
    const t=j/7,z0=start+t*L
    run20(0x857765,u=>{let p=flaps(t,u);p[0]+=.012*a;return p},.019,9)
    line16(0x716758,[a*(w+.06),2.541,z0],[a*(w+.04),1.18,z0],.018)
    run20(0x776a54,u=>{let p=edge(u,t);p[1]+=.015;return p},.018,20)
   }
  }
  for(let a of [0,1]){
   let fn=(u,v)=>{let [x,y,Z]=edge(u,a);return [x,y*(1-v)+v*(2.48+.05*cos(8*pi*u)),Z+(a?1:-1)*v*(.05+.028*sin(46*u))]}
   surface20(cloth,fn,44,9);ribbon20(hem,fn,.81,1,44)
  }
  for(let a of [-1,1])line16(0xcbbd96,[a*w,3.486,end+.045],[-a*w,1.212,end+.177],.022)
 }
 const fabric=mesh16(g,'paint12')
 if(!tip&&!generating24){fabric.userData.canvas33=true;r.cloth26=fabric.geometry.attributes.position;r.rest26=r.cloth26.array.slice()}
 if(tip)quarry26(r,start,L,w)
 r.hatch=group16(r.body);r.flap=group16(g,0,top,end+.046)
 const gate=r.flap,H=top-base
 box(c,0,-H/2,0,w*2-.091,H,.124)
 for(let y of [0,-H])box(trim,0,y,.055,2*w,.119,.092)
 for(let a of [-1,1]){
  for(let j of [.47,1])box(trim,a*(w-.086)*j,-H*.5,.082,.086,H,.087)
  box(ink,a*(w-.216),-.058,.113,.225,.093,.091)
  if(tip)line16(trim,[a*(w-.112),-.154,.091],[a*.134,-H+.076,.091],.114)
  else{
   const px=a*(w-.334)
   imagePanel25(gate,1,[110,1289,263,1294,257,1433,104,1427],[[px-.192,-.186,.131],[px+.192,-.186,.131],[px+.192,-H+.233,.131],[px-.192,-H+.233,.131]])
  }
 }
 if(!tip){
  label(gate,custom.sticker||(blue?'ROAD KING':'शुभ यात्रा'),1.093,.314,0,-.43,.147,blue?'#172655':'#9c271b','#fed858')
  label(gate,blue?'नेपाल • यात्रा':'आमा बुबाको आशीर्वाद',1.119,.225,0,-.832,.152,'#163e35','#fff4ce')
  for(let k=-5;k<=5;k++)box(k%2?0xf2c12f:0xc92e23,k*.195,-H+.152,.076,.179,.061,.034)
 }
 mesh16(gate,'paint12')
}

;
// features26.js
// Bodywork, controls and dispatch additions for 2.5
let step26=null,fan26,blade26,flowers26
const smooth26=x=>{x=clamp(x,0,1);return x*x*(3-2*x)}
function quarry26(r,start,L,w){
 if(generating24)return
 r.heap26=group16(r.deck26,0,1.3,start+L/2)
 box(0x756b5c,0,.45,0,2*w-.31,.9,L-.21)
 for(let i=0;i<9;i++)for(let j=0;j<16;j++){
 const x=(i-4)*(w-.28)/4
 part(rock,[0x928b80,0x887f6e,0x595755,0xa29889][(j*5+i*3)%4],x,1.16-.21*x*x+.083*sin(i*7+j*13),(j-7.5)*(L-.52)/15,.4,.46,.48,i,j)
 }
 mesh16(r.heap26)
 r.ram26=group16(r.body,0,.82,start+.48)
 part(cyl,0xc6ced2,0,.5,0,.158,1,.158);mesh16(r.ram26,'chrome12')
 r.socket26=group16(r.body,0,.82,start+.48)
 part(cyl,0x343f4a,0,.165,0,.255,.33,.255);mesh16(r.socket26)
}
function startTip26(final){
 if(!final||modelID()!==3)return false
 if(!tr.dump26){
 tr.dump26=.001;tr.v=0;keys={};cruise=false;tr.rear11=false
 talk20('tip26',4);noise17(2.8,.094,870)
 }
 return true
}
function service26(dt){
 if(!tr.dump26)return false
 const last=tr.dump26;tr.dump26+=dt
 if(last<2.4&&tr.dump26>=2.4)noise17(1.7,.13,310)
 if(last<4&&tr.dump26>=4)noise17(1.9,.083,630)
 if(tr.dump26>=6){tr.dump26=0;isWorld()?complete9():interact()}
 return true
}
function addons26(r,{bus,van,truck,w,d,h,top,belt,f}){
 const id=modelID(),g=r.parts
 if(truck||bus){
 for(let {wheel,a,R} of r.rollers){
 for(let j=0;j<10;j++){
 const t=pi*j/5
 part(cyl,j===0?0xe1b447:0xabb3b7,a*.143,R*.325*sin(t),R*.325*cos(t),.031,.064,.031,pi/2)
 }
 part(cyl,0x424853,a*.145,0,0,.142,.065,.142,pi/2)
 mesh16(wheel,'chrome12')
 }
 }
 if(id===23){
 for(let a of [-1,1]){
 box(0x087a78,a*(w+.014),belt-.21,.07,.035,.194,2*d-.62)
 box(0x65e2cf,a*(w+.016),belt-.35,.07,.036,.046,2*d-.62)
 label(g,'बागमती  •  ELECTRIC',1.87,.197,a*(w+.04),belt-.205,.51,'#087a78','#edfff6',a*pi/2)
 }
 loft16(0xeaf1eb,[[top-.036,.72,-.72,.91],[top+.16,.63,-.53,.75]],.12)
 for(let j=0;j<9;j++)box(0x263f46,0,top+.165,-.37+j*.107,1.04,.015,.046)
 label(g,'रत्नपार्क  •  भक्तपुर',1.48,.184,0,top-.15,f+.015,'#123534','#8bffc3',pi)
 mesh16(g,'paint12')
 }
 if(![0,1,7,14,15,18].includes(id))return
 const len=min(3,d*.93),z=d-len*.5-.42
 box(0x2b3439,0,top+.046,z,1.55,.075,len)
 for(let a of [-1,1]){
 box(0x929fa5,a*.76,top+.252,z,.039,.046,len)
 for(let j=0;j<5;j++)box(0x606e73,a*.76,top+.153,z+len*(j/4-.5),.031,.21,.031)
 }
 mesh16(g,'chrome12')
 for(let j=0;j<6;j++){
 const x=j%2?.36:-.36,Z=z+(Math.floor(j/2)-1)*len/3,H=.24+.11*(j%3)
 bead12([0x833421,0x204162,0xa9844d,0x595850,0x21473d,0x40354d][j],x,top+.083+H/2,Z,.67,H,len*.303)
 for(let a of [-1,1])box(0x241e1b,x+a*.168,top+.09+H/2,Z,.039,H+.024,len*.311)
 }
 mesh16(g)
 if(!bus)return
 r.drapes26=group16(g,0,top-.18,0)
 for(let a of [-1,1])for(let j=0;j<7;j++){
 const Z=-d+2.36+j*(2*d-2.93)/7
 for(let k=0;k<4;k++){
 const c=id===18?[0x713257,0x9a5673]:id===7?[0xa06a30,0xd29b56]:[0x254659,0x42828b]
 box(c[k%2],a*(w-.018+k%2*.016),-.46,Z+k*.053,.034,.89,.056,0,0,(1.5-k)*.036)
 }
 box(0xe4b366,a*(w+.008),-.51,Z+.079,.04,.066,.175)
 }
 mesh16(r.drapes26)
}
function motion26(r,a){
 const t=performance.now()*.001,v=abs(a?.v||0)
 if(r.drapes26)r.drapes26.rotation.x=clamp((a?.roll||0)*.05,-.008,.008)+.002*sin(t*3)*min(1,v/8)
 if(r.cloth26&&!state.eco&&t-(r.time26||0)>.06){
 const p=r.cloth26,b=r.rest26,s=min(v/19,1)*.034
 for(let j=0;j<b.length;j+=3)if(b[j+1]>2.55)p.array[j+1]=b[j+1]+s*sin(5*b[j+2]+t*7)*cos(4*b[j])
 p.needsUpdate=true;r.time26=t
 }
 if(!r.heap26)return
 if(running9?.cargo)running9.cargo.visible=false
 const u=a?.dump26||0,angle=.78*(smooth26(u/2.8)-smooth26((u-4)/2)),D=car().l/2-.066,H=1.15
 r.deck26.rotation.x=angle
 r.deck26.position.set(0,H-H*cos(angle)+D*sin(angle),D-H*sin(angle)-D*cos(angle))
 if(u)r.flap.rotation.x=-angle*1.67
 r.heap26.visible=!!a?.loaded&&u<3.94;r.heap26.scale.y=max(.01,1-smooth26((u-1.84)/2.1))
 const reach=D-r.ram26.position.z,dy=.33+reach*sin(angle),dz=reach*(1-cos(angle))
 r.ram26.scale.y=Math.hypot(dy,dz);r.socket26.rotation.x=r.ram26.rotation.x=Math.atan2(dz,dy)
}
function cycle26(n){
 const k=n?'tune26':'depth26';state[k]=((state[k]||0)+1)%(n?6:3);save();console22()
}
function cockpit26(wide,bus,top){
 if(!fan26){
 const geo=new T.PlaneGeometry(1,1,36,8)
 dash21.geometry=geo
 fan26=group16(panel21);blade26=group16(fan26)
 const make=(p,g,c,x,y,z)=>{let o=new T.Mesh(g,new T.MeshBasicMaterial({color:c}));p.add(o);o.position.set(x,y,z);return o}
 for(let j=0;j<5;j++){
 const a=j*pi*.4
 make(blade26,new T.SphereGeometry(.04,10,6),0x517179,.057*cos(a),.057*sin(a),0).scale.set(1,.42,.18)
 blade26.children[j].rotation.z=a+.26
 }
 for(let j=1;j<=4;j++)make(fan26,new T.TorusGeometry(.026*j,.003,5,32),0x303439,0,0,.013)
 for(let j=0;j<6;j++)make(fan26,new T.BoxGeometry(.207,.004,.006),0x45474b,0,0,.016).rotation.z=j*pi/6
 make(fan26,new T.BoxGeometry(.024,.137,.04),0x242a2c,0,-.143,-.011)
 make(fan26,new T.SphereGeometry(.026,12,6),0xd09850,0,0,.02)
 flowers26=group16(panel21)
 for(let j=0;j<23;j++)make(flowers26,new T.SphereGeometry(.023,8,6),[0xb33618,0xee9017,0xffc738][j%3],(j-11)*.031,.0031*(j-11)**2,0)
 make(wheel,new T.TorusGeometry(.454,.014,8,64),0x252225,0,0,.001)
 }
 if(dash21.userData.w!==wide||dash21.userData.id!==modelID()){
 const p=dash21.geometry.attributes.position,uv=dash21.geometry.attributes.uv
 for(let i=0;i<p.count;i++){
 let x=uv.getX(i)-.5,y=uv.getY(i)-.5,d=.016*cos(x*pi)*sin((.5+y)*pi)*(bus?1:.74)
 p.setXYZ(i,x-d*(x+dash21.position.x/dash21.scale.x),y-d*(y+dash21.position.y/dash21.scale.y),d)
 }
 p.needsUpdate=true;dash21.userData.w=wide;dash21.userData.id=modelID()
 }
 fan26.visible=bus&&state.fan26!==false;fan26.scale.setScalar(.73);fan26.position.set(.73*(.85*wide),.73*(top+.102),-.73)
 blade26.rotation.z=tr.engine?performance.now()*.019:0
 flowers26.visible=bus&&state.decor22!==false;flowers26.position.set(-.32,.666,-.75);flowers26.scale.setScalar(.75);flowers26.rotation.z=(tr.roll||0)*.8
}
const stalls26=new Map()
function street26(s,n,x,y,z,d,floors){
 stalls26.delete(s)
 if([1,7,11].includes(n)){
 stalls26.set(s,[x+1.64,z,roadKind])
 const X=x+1.44,Z=z+d*.24
 part(cyl,0x68402b,X,y+.95,Z,.064,1.9,.064)
 for(let j=0;j<8;j++){
 const a=j*pi/4,b=a+pi/4
 line16(0x663512,[X,y+2.4,Z],[X+1.26*cos(a),y+2.03,Z+1.26*sin(a)],.024)
 box(j%2?0xc92f25:0xf5bd42,X+.57*cos(a),y+2.21,Z+.57*sin(a),1.28,.07,.8,-.29,-a)
 }
 part(cyl,0x965635,X,y+.78,Z,1.24,.08,1.24)
 for(let a of [-1,1]){
 box(0x593826,X,y+.38,Z+a*.85,1.28,.096,.36)
 for(let b of [-1,1])box(0x332820,X+b*.48,y+.18,Z+a*.85,.094,.39,.22)
 part(cyl,0xf5e4c8,X+.22*a,y+.89,Z,.106,.14,.106)
 }
 }else if(floors>1){
 const H=y+3.25
 box(0x512e20,x+.34,H,z,.98,.16,d*.82)
 for(let j=-8;j<=8;j++)box(0x663b24,x+.77,H+.49,z+j*d*.048,.085,.94,.074)
 box(0x352719,x+.77,H+.99,z,.137,.116,d*.82)
 for(let j=-2;j<=2;j++)box(0x8a482d,x+.43,H-.32,z+j*d*.17,.11,.94,.12,-.89)
 }
 if(n%2){
 for(let j=0;j<13;j++){
 const k=j/12
 box([0x2056ad,0xf9eddd,0xcb4138,0x17805b,0xffbd36][j%5],x+.59,y+2.49-.32*sin(k*pi),z+d*.83*(k-.5),.027,.294,.246,0,.15*sin(j),-.21*cos(k*pi))
 }
 }
}
function tea26(){
 if(isWorld())return false
 const x=tr.x+walkX*cos(tr.yaw)+walkZ*sin(tr.yaw),z=-tr.s+walkZ*cos(tr.yaw)-walkX*sin(tr.yaw)
 for(const [X,Z,k] of stalls26.values())if(roadKind===k&&Math.hypot(x-X,z-Z)<6.4)return true
 return false
}
function climb26(dt){
 const a=step26;a.t=min(1,a.t+dt/1.04)
 const p=smooth26(a.enter?1-a.t:a.t),x=car().w*.5,z=-car().l*.28
 walkX=x-.14+((a.x??x+.65)-x+.14)*p;walkZ=z+((a.z??z)-z)*p
 a.lift=(heavy17()?.86:.36)*(1-p)
 walker21.pace=.54*sin(pi*p);walker21.stride=p*8
 if(a.t>=1){step26=null;if(a.enter)leaveCab(true)}
}
function diner26(){return walking&&driverLifeMenu46()}
function break26(i){return walking&&driverLifeMenu46()}
const load26=r=>clamp(1-mass13[modelID()][0]/(r.mass13||mass13[modelID()][0]),0,.8)
function pull26(r,accel,v,th){
 const ev=[8,13,23].includes(modelID()),load=load26(r),g=r.gear||1
 const slip=(r.loose11?.13:.021)*wet()*(1+load)
 const drag=!th&&r.engine&&!r.rev?min(1,v/5)*(ev?.56:(retarder?.93:.34)/Math.sqrt(g))/(1+load):0
 return accel*(1-slip)*(ev||r.rev?1:1+load*(g===1?.16:-.035*(min(g,6)-1)))-drag
}
function roadSound26(r,v){
 if(r.loose11&&v>3&&cam===1){noise17(.081,.024+load26(r)*.031,330);noise17(.052,.022,1470)}
 const throttle=r.engine&&v>7&&(keys.gas||padGas)
 if(heavy17()&&r.power26&&!throttle&&![8,13,23].includes(modelID()))noise17(.38,.056,1880)
 r.power26=!!throttle
}
const day26=()=>new Date(Date.now()+345*60000).toISOString().slice(0,10)
function book26(row){
 const d=row.detail,days=state.days26??={},key=d.date26
 const rec=days[key]??={jobs:0,gross:0,tickets:0,staff:0,wages:0,daily:0,fuel:0,repair:0,net:0}
 rec.jobs++
 for(const [k,x] of Object.entries({gross:row.gross,tickets:d.tickets,staff:d.staff,wages:d.wages26,daily:d.overhead26,fuel:row.fuel,repair:row.repair,net:row.net}))rec[k]+=x||0
 for(const k of Object.keys(days).sort().reverse().slice(30))delete days[k]
}
function ledger26(i=0){
 const days=state.days26||{},keys=Object.keys(days).sort().reverse(),d=days[keys[i]],rows=[]
 if(i>0)rows.push(['Newer','ledger26('+(i-1)+')'])
 if(i+1<keys.length)rows.push(['Older','ledger26('+(i+1)+')'])
 rows.push(['Back','hub10()'])
 panel('Daily accounts',d?line(keys[i]+' · Nepal',d.jobs+' shifts')+[['Gross',d.gross],['Tickets issued',d.tickets],['Driver net',d.staff],['Wages included',d.wages],['Fleet overhead',d.daily],['Fuel / charge',d.fuel],['Repairs',d.repair],['Net after all adjustments',d.net]].map(([k,v])=>line(k,money(v))).join(''):'Complete a shift to open the ledger. Daily cost is NPR 55 per owned vehicle on the first settlement of each working day.',rows)
}

;
// mapChoice30.js
// Never reinterpret an active trip on a map with different vertex IDs.
const scaleKey30=()=>slotKey(Number(localStorage.driverSlot||0))+'.scale30'
function tripScale31(r){return [1,3,5].includes(r.scale31)?r.scale31:r.compact30?5:1}
const mapScale31=(()=>{
 if(globalThis.yatraBasic63)return 1
 if(typeof localStorage==='undefined')return 1
 try{
 const saved=JSON.parse(localStorage[slotKey(Number(localStorage.driverSlot||0))]||'null')
 if(saved?.trip?.network&&saved.trip.shift30==null)return tripScale31(saved.trip)
 const pref=localStorage[scaleKey30()]
 return pref==='full'?1:pref==='short'?5:3
 }catch{return 3}
})()
const short30=mapScale31!==1,balanced31=mapScale31===3
const scaleName31=()=>mapScale31===3?L('Balanced · 3:1','मध्यम · ३:१'):mapScale31===5?L('Compact · 5:1','छोटो · ५:१'):L('Full length · 1:1','पूरा · १:१')
function scaleMenu30(){
 if(state.trip&&(!state.trip.network||state.trip.contract))return busy32()
 const note=state.trip?L('Changing length moves your free drive to the nearest stop. Your destination and check-ins are saved.','नक्सा फेर्दा नजिकैको बिसौनीबाट यात्रा सुरु हुन्छ।'):''
 grid(L('Valley map length','उपत्यकाको दूरी'),scaleName31()+'<br>'+L('Distances below are for the Ring Road. Vehicles keep their original dimensions.','तलको दूरी चक्रपथको हो। सवारीको आकार उस्तै रहन्छ।')+'<br>'+note,[
 [(balanced31?'✓  ':'')+L('Balanced · 3:1 · 9.09 km','मध्यम · ३:१ · ९.०९ किमि'),'switchScale30(3)'],
 [(mapScale31===5?'✓  ':'')+L('Compact · 5:1 · 5.51 km','छोटो · ५:१ · ५.५१ किमि'),'switchScale30(5)'],
 [(mapScale31===1?'✓  ':'')+L('Full length · 1:1 · 28.07 km','पूरा · १:१ · २८.०७ किमि'),'switchScale30(1)'],
 [L('Back','फर्कनुहोस्'),'valleyMenu27()']])
}
function switchScale30(compact){
 const choice=compact===true?5:compact===false?1:compact
 if(choice===mapScale31||![1,3,5].includes(choice))return valleyMenu27()
 const r=state.trip
 if(r&&(!r.network||r.contract))return busy32()
 try{
 if(r){
  let d=Infinity,idx=0
  for(const [i,l] of lots.entries()){
   const t=dist8(l.x,l.z,r.x,-r.s)
   if(t<d){d=t;idx=i}
  }
  r.shift30=idx;write10()
 }
 localStorage[scaleKey30()]=choice===3?'balanced':choice===5?'short':'full'
 sessionStorage.openScale30='1';location.reload()
 }catch(e){notice(L('Storage unavailable','भण्डारण उपलब्ध छैन'))}
}
function loadScale30(){
 const r=state.trip
 if(!r?.network)return
 if(r.shift30!=null){
 const l=lots[r.shift30]
 Object.assign(r,{x:l.x,s:-l.z,yaw:l.yaw27??l.a*pi/2,v:0,steer:0,hand:true,deck29:0,layers29:true,osm28:true,compact30:short30,scale31:mapScale31,closed:-1,slides:[],nextRoad19:0})
 delete r.prior29;delete r.legacy27;delete r.shift30
 write10()
 }else if(tripScale31(r)!==mapScale31){
 localStorage[scaleKey30()]=tripScale31(r)===3?'balanced':r.compact30?'short':'full'
 write10();location.reload()
 }
}


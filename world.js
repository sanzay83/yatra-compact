'use strict';
const T=THREE, scene=new T.Scene(), camera=new T.PerspectiveCamera(57,1,.08,1600),renderer=new T.WebGLRenderer({antialias:!window.safe11,alpha:false});
document.body.prepend(renderer.domElement)
function size(){renderer.setPixelRatio(Math.min(window.limit19||2,(window.renderWidth||1280)/innerWidth,devicePixelRatio));renderer.setSize(innerWidth,innerHeight,false);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()}
onresize=size;size()
const V=T.Vector3,pi=Math.PI,{sin,cos,atan,abs,min,max,sqrt}=Math,clamp=(x,a,b)=>min(b,max(a,x))
let seed=845;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
let roadKind=0
const X=s=>(roadKind===3?8*sin(s/136)+4*sin(s/65):roadKind===4?pass23(s):23*sin(s/79)+11*sin(s/40)+4*sin(s/23))+(roadKind?branch(s)+(works(s)?2.8*sin(pi*(s%3100-1820)/90)**2:0):0)+(typeof bypass==="function"?bypass(s):0)+(typeof intercityCurve39==="function"?intercityCurve39(roadKind,s):0),height=s=>roadKind===3?.5*sin(s/120):(roadKind===4?21*sin(s/109)+4.1*sin(s/58)-1.1*sin(s/28)-1.7*sin(s/65)-max(0,min(1,(s-6000)/800))*8*sin((s-6000)/186):0)+2.2*sin(s/65)+.6*sin(s/28)+max(0,min(1,(s-6000)/800))*10*sin((s-6000)/186)+(typeof intercityHeight39==="function"?intercityHeight39(roadKind,s):0),slope=s=>(X(s+.2)-X(s-.2))/.4,ang=s=>-atan(slope(s))
scene.fog=new T.FogExp2(0xc5dedc,.00285)
const sun=new T.DirectionalLight(0xffecd0,2.05);sun.position.set(180,260,105);scene.add(sun,new T.HemisphereLight(0xfffaff,0xaba598,1.77))
let sky=new T.Mesh(new T.SphereGeometry(1250,32,20),new T.ShaderMaterial({side:T.BackSide,uniforms:{east10:{value:1},wind:{value:0},cloud:{value:0},darkness:{value:0}},vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float wind;uniform float darkness;uniform float east10;uniform float cloud;varying vec3 v;void main(){vec3 d=normalize(v);float h=smoothstep(-.06,.64,d.y);vec3 c=mix(vec3(.99,.905,.72),vec3(.18,.60,.85),pow(h,.6));float s=distance(d,normalize(vec3(.53*east10,.34-.49*darkness,-1.)));c+=vec3(1.,.78,.39)*(.22*exp(-5.*s)+1.-smoothstep(.037,.04,s));vec2 u=vec2(wind,wind*.28)+d.xz/max(.02,d.y);u+=.24*vec2(sin(wind*31.+u.y),cos(wind*23.+u.x));float wave=sin(u.x*3.+sin(u.y*5.))+sin(u.y*12.+2.*sin(u.x*5.))+0.5*sin(dot(u,vec2(14.,23.)));c=mix(c,vec3(1.,.97,.88),smoothstep(.55,2.6,wave)*.6*smoothstep(.09,.32,d.y));c=mix(c,vec3(.47,.58,.66)+.15*(1.-h),cloud);c+=vec3(.77,.27,.056)*exp(-abs(d.y)*9.)*sin(3.14159*darkness);vec3 dusk=mix(vec3(.94,.38,.18),vec3(.2,.18,.37),smoothstep(.01,.46,d.y));c=mix(c,dusk,4.*darkness*(1.-darkness)*.86);c+=vec3(1.,.45,.1)*exp(-s*4.8)*darkness*(1.-darkness)*3.;vec3 night=mix(vec3(.085,.14,.23),vec3(.015,.025,.068),h);night+=vec3(.8,.9,1.)*(1.-smoothstep(.021,.023,s));gl_FragColor=vec4(mix(c,night,darkness),1.);}'}));scene.add(sky)
const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,flatShading:true}),cube=new T.BoxGeometry(),cyl=new T.CylinderGeometry(.5,.5,1,18),cone=new T.ConeGeometry(.5,1,7),rock=new T.DodecahedronGeometry(.5)
// Geometry runs use a compact side channel for surface identity and road coordinates.
var land18
let runs18=[]
function mark18(start,kind,edge=0,far=0,half=0){
 if(kind&&land18)runs18.push([start,pts.length/3,kind,edge,far,half])
}
let pts=[],colors=[],matrix=new T.Matrix4(),v3=new V(),color=new T.Color()
function point(x,y,z){pts.push(x,y,z);colors.push(color.r,color.g,color.b)}
const bakeEuler62=new T.Euler()
function faceNormals62(g){
 const p=g.attributes.position.array
 if(g.index||p.length%9){g.computeVertexNormals();return}
 const out=new Float32Array(p.length)
 for(let i=0;i<p.length;i+=9){
  const ax=p[i+3]-p[i],ay=p[i+4]-p[i+1],az=p[i+5]-p[i+2]
  const bx=p[i+6]-p[i],by=p[i+7]-p[i+1],bz=p[i+8]-p[i+2]
  let x=ay*bz-az*by,y=az*bx-ax*bz,z=ax*by-ay*bx
  const q=x*x+y*y+z*z
  if(q>0){const f=1/Math.sqrt(q);x*=f;y*=f;z*=f}
  out[i]=out[i+3]=out[i+6]=x;out[i+1]=out[i+4]=out[i+7]=y;out[i+2]=out[i+5]=out[i+8]=z
 }
 g.setAttribute('normal',new T.BufferAttribute(out,3))
}
function part(g,c,x,y,z,w,h,d,rz=0,ry=0,rx=0){
 if(window.lightFleet24?.())g=g===cyl?tire24:g===ball12?ball24:g===torus12?torus24:g
 if(sector23)record23(g,x,y,z,w,h,d)
 const start18=pts.length/3
 color.set(c)
 const attr=g.attributes.position,idx=g.index?.array
 if(attr.itemSize===3&&!attr.isInterleavedBufferAttribute&&!attr.normalized){
  const a=attr.array,n=idx?idx.length:attr.count,r=color.r,green=color.g,b=color.b
  if(!rx&&!ry&&!rz){
   for(let j=0;j<n;j++){
    const u=(idx?idx[j]:j)*3
    pts.push(a[u]*w+x,a[u+1]*h+y,a[u+2]*d+z)
    colors.push(r,green,b)
   }
  }else{
   const e=matrix.makeRotationFromEuler(bakeEuler62.set(rx,ry,rz)).scale(v3.set(w,h,d)).elements
   for(let j=0;j<n;j++){
    const u=(idx?idx[j]:j)*3,X=a[u],Y=a[u+1],Z=a[u+2]
    pts.push(e[0]*X+e[4]*Y+e[8]*Z+x,e[1]*X+e[5]*Y+e[9]*Z+y,e[2]*X+e[6]*Y+e[10]*Z+z)
    colors.push(r,green,b)
   }
  }
 }else{
  matrix.makeRotationFromEuler(bakeEuler62.set(rx,ry,rz)).scale(v3.set(w,h,d)).setPosition(x,y,z)
  for(let j=0;j<(idx?idx.length:attr.count);j++){v3.fromBufferAttribute(attr,idx?idx[j]:j).applyMatrix4(matrix);point(v3.x,v3.y,v3.z)}
 }
 if(g===cyl&&c===0x308991)mark18(start18,6)
 else if(g===rock&&w>=4&&h>=2)mark18(start18,4)
 else if(g===cube&&[0x787974,0x869094,0xb1a79a,0x434749].includes(c))mark18(start18,7)
 else if(g===cube&&[0xaabe55,0x879a3f,0x95ab46,0xb7b359,0x9eb143,0x749331].includes(c))mark18(start18,3)
 else if(g===cyl&&c===0x444a50)mark18(start18,1)
}
function box(...a){part(cube,...a)}
function batch(parent=scene){if(!pts.length)return;let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));faceNormals62(g);let m=new T.Mesh(g,mat)
 if(runs18.length){
  const data=new Int16Array(pts.length)
  for(const [start,end,kind,u,v,w] of runs18)for(let j=start;j<end;j++){
   const i=j*3,n=j-start
   data[i]=kind;data[i+1]=Math.round(((n===0||n===2||n===3)?u:v)*64);data[i+2]=Math.round(w*64)
  }
  g.setAttribute('surface18',new T.BufferAttribute(data,3));m.material=land18;runs18=[]
 }
 parent.add(m);pts=[];colors=[];return m}
function strip(s,t,a,b,c,y=0,l=y,r=y,m=l,n=r){
 color.set(c);let A=[X(s)+a,height(s)+l,-s],B=[X(s)+b,height(s)+r,-s],C=[X(t)+a,height(t)+m,-t],D=[X(t)+b,height(t)+n,-t]
 for(let p of [A,B,C,C,B,D])point(...p)
 if(land18)mark18(pts.length/3-6,stripCode18(c),a,b,5)
}
function label(parent,str,w,h,x,y,z,bg='#105c53',fg='#fff',rot=0){
 let el=document.createElement('canvas');el.width=512;el.height=128;let ctx=el.getContext('2d');ctx.fillStyle=bg;ctx.fillRect(0,0,512,128);ctx.strokeStyle=fg;ctx.lineWidth=5;ctx.strokeRect(6,6,500,116);ctx.fillStyle=fg;ctx.font='bold 71px sans-serif';ctx.textAlign='center';ctx.fillText(str,256,89,470)
 let tex=new T.CanvasTexture(el);tex.colorSpace=T.SRGBColorSpace;let q=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex}));q.position.set(x,y,z);q.rotation.y=rot;parent.add(q);if(parent===scene){q.chunk=-z;if(building)building.push(q)}return q
}
function tree(x,y,z,k){
 const pick=rand()
 plant18(x,y-.23,z,k,pick<.33?1:pick<.56?3:pick<.79?2:0)
}
function house(s,i){
 let x=verge23(s,5)-12.6,y=height(s),z=-s,h=rand()>.42?6:3,c=[0xecc680,0xc06949,0x93ccbb,0xf0e5ce][i%4]
 shopWalls18(x,y,z,6,6,h,i);box(c,x,y+h/2-.4,z,6,h+.8,6)
 for(let f=0;f<h;f+=3){
 box(0xfbe7be,x,y+f+2.85,z,6.5,.25,6.45)
 for(let t of [-1.75,0,1.75]){
 box(0x244050,x+t,y+f+1.35,z+3.01,1.1,1.6,.09);box(0x304652,x+3,y+f+1.32,z+t,.09,1.7,1.17)
 box(0xe2975d,x+t,y+f+1.35,z+3.07,.08,1.6,.05)
 }}
 for(let a of [-1,1])box(i%2?0x236b88:0xa84030,x+a*1.73,y+h+.48,z,3.8,.17,7,-.28*a)
 box(0xbd4129,x+3.65,y+2.45,z,1.6,.15,6.4,-.18)
 bazaar(s,x,y,z);if(i%2===0)label(scene,['चिया पसल','यात्रा होटल','खाजा घर'][i/2%3],3,.82,x,y+2.32,z+3.1,'#a33824')
}
const stations=[420,2100,5200,7900,10800,13800,15900,19400,22900,26800,29400]
let building=null,sections=new Map()
function terrain(at){
 let center=Math.floor(at/100),extent=state.eco||state.quality===0?3:4
 for(let [n,objects] of sections)if(abs(n-center)>extent+1){
 for(let m of objects){scene.remove(m);m.geometry.dispose();if(m.material!==mat&&!m.material.userData.shared18){m.material.map?.dispose();m.material.dispose()}}
 sections.delete(n);solids23.delete(n)
 }
 let budget=sections.has(center)?1:2*extent+1
 for(let i=0;i<=2*extent;i++){
 let n=center+Math.ceil(i/2)*(i%2?1:-1)
 if(sections.has(n))continue
 if(budget--<=0)break
 seed=(n+220)*891;building=[];sector23=[];solids23.set(n,sector23)
 for(let s=n*100;s<(n+1)*100;s+=2){
 let t=s+2,x=X(s),y=height(s)
 strip(s,t,-6.8,6.8,0xb2946a,-.06);strip(s,t,-5,5,dirt(s)===2?0x75533c:dirt(s)?0x9a876d:s%86?0x42494f:0x363d40)
 for(let a of [-3.33,-1.46,1.46,3.33])strip(s,t,a-.22,a+.22,dirt(s)?0x795e42:0x3c4248,.008)
 if(dirt(s))stones23(s,x,y)
 if(!dirt(s)){if(s%118===0)strip(s,t,-4.2,-2.75,0x2e363a,.014)
 if(s%16===0)for(let a of [-1,1])box(0xffd270,x+a*4.6,y+.044,-s,.12,.06,.22)
 for(let a of [-4.65,4.52])strip(s,t,a,a+.13,0xffefd0,.016)
 if(s%8===0)strip(s,t,-.08,.08,0xffd58a,.022)}
 if(lesson){yard(s,x,y);continue}
 scenery(s,x,y);ground(s,x,y);let bridge=routeBridge45(roadKind,s)
 if(bridge){
 strip(s,t,-135,14,0x379e9e,-7)
 strip(s,t,-175,-65,0x487653,0,55+8*sin(s/18),-7,55+8*sin(t/18),-7)
 for(let a of [-1,1]){
 let b=6.2*a
 if(roadKind===8){
  strip(s,t,b-.21,b+.21,0xb5b0a4,.88);
  strip(s,t,b-.23,b+.23,0x555b5c,.24);
  if(s%10===0)box(0x8f8f83,x+b,y+.43,-s,.39,.87,.55);
  continue;
 }
 strip(s,t,b-.18,b+.18,0xa02d20,8.4)
 strip(s,t,b-.19,b+.19,0x90271b,.65)
 if(s%10===0){
 box(0xb63825,x+b,y+3.95,-s,.36,9,.47)
 let side=s%20?1:-1,dx=X(s+10)-x,dy=height(s+10)-y+side*7.8
 box(0xd1502a,x+b+dx/2,(y+height(s+10))/2+4.5,-s-5,.26,.28,Math.hypot(10,dx,dy),0,-atan(dx/10),atan(dy/Math.hypot(10,dx)))
 if(a===1)box(0x9d3021,x,y+8.37,-s,12.7,.41,.4)
 }
 }
 }else{
 shelf24(s,t)
 if(roadKind===3)strip(s,t,6,35,0x98917e,-.15)
 strip(s,t,6,14,0x887862,0,-.1,bpPlain45(roadKind,s)>.54?-(6.9*(1-bpPlain45(roadKind,s))+.55):-7)
 }
 const plain=bpPlain45(roadKind,s),plain2=bpPlain45(roadKind,t),field=plain>.54&&!bridge;
 if(field){
  const d=1-plain,d2=1-plain2;
  strip(s,t,14,59,0x9dac60,0,-6.9*d-.55,-.7,-6.9*d2-.55,-.7)
  strip(s,t,59,150,0x849956,0,-.7,45*d, -.7,45*d2)
  strip(s,t,150,260,0x789251,0,45*d,-22*d-.8,45*d2,-22*d2-.8)
 }else{
  strip(s,t,14,59,0x369e9e,-7)
  strip(s,t,150,260,0x46694c,0,45+14*sin(s/64),-22,45+14*sin(t/64),-22)
  strip(s,t,59,150,0x5b824b,0,-7,45+14*sin(s/64),-7,45+14*sin(t/64))
 }
 if(s%4===0){
 let j=14+rand()*42;if(!field)strip(s,t,j,j+rand()*3,0x82ccc0,-6.94)
 box(0xc5c4b5,x+5.52,y+.28,-s,.22,.8,.24)
 box(0xf19239,x+5.52,y+.69,-s,.25,.12,.26)
 }
 if(!roadKind||!forkWave(s)&&!forkWave(s+2))strip(s,t,5.44,5.63,0x9eaaa5,.55)
 if(!bridge&&s%6===0&&!clean(s)){
 if(s>6000&&s%12===0&&!field){
 for(let i=0;i<6;i++)box(i%2?0x95ab46:0xb7b359,x+68+i*6,y-5+i*2.15,-s,10,3.5,14)
 }
 let village=village45(roadKind,s)??(roadKind===3?false:s<6000?(s+300)%300<82:(s+105)%730<136)
 if(village&&s%12===0)shop24(s,Math.abs(s/12))
 else if(!village&&roadKind!==3&&s%144>13&&s%144<131&&s%300>100&&(s+105)%730>151){tree(x-9-rand()*10,y,-s,.65+rand());part(rock,0x716c55,verge23(s,7)-18,y+2,-s,14,8+rand()*13,13)}
 if(roadKind!==3&&rand()>(field?.88:.64))tree(x+9,y-(field?.65:3),-s,.6+rand()*.68)
 tree(x+65+rand()*18,y+1,-s,1+rand())
 }
 if(!bridge&&!clean(s)&&s%36===0){
 box(0x665948,x-6.5,y+4.2,-s,.19,8.6,.19);box(0x524235,x-6.5,y+7.8,-s,2,.17,.2)
 let dx=X(s+36)-x
 for(let j of [-.8,.8])box(0x34302b,x-6.5+dx/2+j,(y+height(s+36))/2+7.9,-s-18,.045,.045,Math.hypot(dx,36),0,-atan(dx/36),atan((height(s+36)-y)/36))
 }
 
 scenicRoute45(roadKind,s,x,y);if(stations.includes(s)){fuelPlaza(s);if(typeof facilityPlaza49==="function")facilityPlaza49(s)}
 }
 let obj=batch();pack13(obj);obj.chunk=(n+1)*100;building.push(obj)
 finishPlants18(scene,n);sections.set(n,building);building=null;sector23=null
 }
}
const legacy=new T.Group();scene.add(legacy);for(let s of [75,395,742,1350,1775,2310,3490,4410,5410]){
 let x=X(s)-6,y=height(s)
 box(0x585e5e,x,y+1.7,-s,.13,3.6,.13);label(legacy,'पोखरा   ↑',3.6,1,x,y+3.4,-s)
}
for(let s of [90,505,1015,1560,1940,2770,3780,4980,5890]){
 let x=X(s),y=height(s)
 for(let a of [-1,1])box(0x644336,x+a*6,y+3.6,-s,.14,7.2,.14)
 for(let i=0;i<24;i++)box([0xbd3423,0xfac842,0x0d8462,0xeedec1,0x3576ab][i%5],x-5.75+i*.5,y+5.9+((i-12)/12)**2,-s,.45,.62,.035,0,0,.17)
}
batch(legacy)
const specs=[
 {w:2,l:5.5,h:2.48,c:0xeeeadd,trim:0x117b8d,acc:3.8,stop:6.7,top:24,end:650,pay:850,load:12},
 {w:2.52,l:10.6,h:3.55,c:0x13767b,trim:0xf5bc45,acc:2.68,stop:5.2,top:21,end:1320,pay:1680,load:34},
 {w:2.45,l:8,h:3.72,c:0x106f50,trim:0xf7b335,acc:2.25,stop:4.9,top:18,end:2000,pay:2350,load:4}]
function vehicle(k,detail=true){
 if(!detail&&window.roadBody18)return roadBody18(k)
 let {w,l,h,c,trim}=specs[k],g=new T.Group(),r=w/2,d=l/2,b=k==2?2.45:l,glass=0x183646,dark=0x17212a,ty=k?.48:.365
 scene.add(g)
 box(dark,0,.57,0,w*.86,.36,l-.15)
 if(detail)shell(w,h,b,d,k,c);else box(c,0,(h+.5)/2,-d+b/2,w,h-.5,b)
 if(detail){
 for(let a of [-1,1]){
 for(let j=[.73,.42,.28][k];j<b-1.09;j+=1.32){
 box(0x59717a,a*(r+.023),h*.818,-d+j+.63,.015,.115,1.05)
 box(0x8a9fa0,a*(r+.02),h*.515,-d+j+.58,.023,.04,1.08)
 }
 box(0x192d36,a*(r+.022),.63,-d+b/2,.068,.135,b)
 for(let j=0;j<4;j++)box(0xf3cd76,a*(r+.061),.68,-d+.3+j*(b-.6)/3,.02,.05,.12)
 }
 box(0x182331,0,.534,-d-.048,w+.09,.19,.23)
 box(0xd7dbd3,0,.578,-d-.17,w,.048,.07)

 if(k===1){box(0xeae0c7,0,h+.14,0,1.56,.32,3)
 for(let j=0;j<12;j++)box(0x5a6568,0,h+.315,j*.19-1.07,1.23,.05,.085)}
 if(k===2)for(let j=0;j<7;j++)box(0x282e2a,0,3.34,b-d+.07+j*(l-b-.2)/6,w+.03,.045,.06)
 }
 if(!detail)box(0xf1e5ce,0,h-.05,-d+b/2,w+.04,.15,b+.05)
 for(let a of [-1,1]){
 let x=r*a
 let setback=detail?[.73,.42,.28][k]:.1;if(!detail)box(glass,x, h*.7,-d+b/2+setback*.5,.04,h*.37,b-setback-.22)
 for(let j=setback;j<b-.3;j+=1.32)box(dark,x,h*.7,-d+j+.1,.08,h*.39,.09)
 box(trim,x,1.09,-d+b/2,.07,.22,b)
 box(k?0xffffff:0xe98432,x,.91,-d+b/2,.08,.083,b)
 box(dark,x*1.14,h*.68,-d+.21,.21,.48,.18)
 box(dark,x*1.07,h*.69,-d+.21,.3,.06,.08)
 if(!detail)for(let z of [-d+l*.19,d-l*.19]){
 part(cyl,0x131b22,x*.95,ty,z,ty*2,.32,ty*2,pi/2)
 part(cyl,0xc2c5bc,x*1.10,ty,z,ty*1.23,.07,ty*1.23,pi/2)
 part(cyl,dark,x*1.13,ty,z,ty*.58,.08,ty*.58,pi/2)
 box(dark,x*.96,.42,z+ty,.36,.64,.05)
 }
 for(let j of [-1,1]){
 box(j>0?0xcf281c:0xffecac,x*.79,.94,j*d,.32,.24,.06)
 box(0xffac21,x*.79,1.13,j*d,.32,.08,.07)}
 }
 if(!detail)box(glass,0,h*.69,-d,w*.91,h*.42,.06)
 if(!detail)box(0x355461,0,h*.765,-d-.04,w*.89,h*.22,.04)
 box(dark,0,.99,-d-.04,w*.53,.47,.05)
 for(let j=0;j<3;j++)box(0xccd7cc,0,.85+.13*j,-d-.08,w*.5,.037,.03)
 if(k===2){
 box(0x306f84,0,1.65,b/2,w,1.9,l-b-.12)
 box(0x425541,0,2.93,b/2,w+.04,.8,l-b-.05)
 for(let i=0;i<=6;i++)box(0xc6a161,0,1.84,b-d+i*(l-b)/6,w+.1,2.12,.083)
 for(let j=0;j<4;j++)box(0xe59732,0,1.14+j*.35,d,w,.066,.08)
 for(let a of [-1,1])box(0xfcdb70,a*.91,1.68,d+.05,.15,1.72,.1)
 }else{
 box(glass,0,h*.715,d,w*.89,h*.36,.07);box(trim,0,h*.5,d,w,.103,.08)
 if(!k)for(let a of [-1,1]){
 box(dark,a*.86,h+.19,0,.06,.06,l*.76)
 for(let j=-1;j<=1;j++)box(dark,a*.86,h+.08,j*l*.34,.06,.24,.07)}
 }
 box(dark,0,.51,d,w,.18,.13);box(0x911d21,0,.7,d+.07,.54,.16,.03)
 if(detail){
 g.userData.destination=label(g,k===2?'शुभ यात्रा':'यात्रा   •   पोखरा',w*.72,w*.18,0,k===2?1.75:h*.72,d+.11,k===2?'#a82219':'#102a38','#ffcf65')
 g.userData.frontSign=label(g,k===2?'यात्रा':'काठमाडौँ  •  पोखरा',w*.84,w*.155,0,h*.91,-d+[.64,.33,.19][k]-.15,'#162833','#ffe492',pi)
 label(g,'बा २ ख ०१',.55,.14,0,.71,d+.095,'#911d21')
 }
 let bodyMesh=batch(g)
 if(detail){
 bodyMesh.userData.coachwork=true
 let attr=bodyMesh.geometry.attributes.color,tint=new T.Color(c),indices=[]
 for(let i=0;i<attr.count;i++)if(abs(attr.getX(i)-tint.r)+abs(attr.getY(i)-tint.g)+abs(attr.getZ(i)-tint.b)<.0001)indices.push(i)
 g.userData.panels=indices;runningGear(g,k)
 }
 let sh=new T.Mesh(new T.PlaneGeometry(w*1.24,l*1.03),new T.MeshBasicMaterial({color:0x091723,transparent:true,opacity:.52,depthWrite:false}));sh.rotation.x=-pi/2;sh.position.y=.06;g.add(sh)
 return g
}
const fleet=specs.map((_,i)=>vehicle(i)),traffic=Array.from({length:13},(_,i)=>({m:vehicle(i%3,false),s:115+i*184}))
const zone=new T.Group();scene.add(zone)
for(let i=-8;i<8;i++)for(let a of [-1,1])box(0xffc53b,1.82*a,.055,i,.14,.045,.9)
for(let a of [-1,1])box(0xffc53b,0,.05,8*a,3.65,.05,.18)
batch(zone)
let beacon=label(zone,'STOP • रोक्नुहोस्',3.8,.98,0,4.4,-7,'#eeaa3a','#182d31')
function place(m,s,u){m.position.set(X(s)+u,height(s),-s);m.rotation.order='YXZ';m.rotation.y=ang(s);m.rotation.x=atan(roadGrade(s))}
// Driver's viewpoint. The wheel and live instrument are attached to the cabin.
scene.add(camera)
const cab=new T.Group(),wheel=new T.Group()
camera.add(cab);cab.add(wheel)
box(0x19272d,-.35,-.49,-.87,3,.34,.55)
box(0x354449,-.35,-.34,-.92,3,.055,.54)
box(0x121b20,-.35,-.36,-.64,3,.025,.04)
box(0x15232a,0,-.29,-.82,.47,.14,.19)
for(let a of [-1,1]){
 box(0x333b3b,a*.96,.05,-1,.083,1.5,.13,-a*.16)
 box(0x1f3135,a*.56,-.294,-1.21,.76,.013,.015,.04*a)
 box(0x101b1e,a*.56,-.34,-1.21,.02,.11,.015,.5)
}
box(0x17212a,-.3,.56,-1,3,.14,.32)
box(0x102125,-.49,.35,-.93,.33,.102,.042)
box(0x647e88,-.49,.35,-.905,.31,.082,.009)
box(0x13252e,-.49,.45,-.93,.036,.16,.045)
for(let j=0;j<10;j++)part(rock,j%2?0xf08a1e:0xffc239,-.49,.28-j*.016,-.92,.024,.023,.023)
part(rock,0xb63720,-.49,.11,-.92,.05,.06,.05)
batch(cab)
wheel.position.set(0,-.32,-.56)
part(new T.TorusGeometry(.168,.016,8,40),0x141b21,0,0,0,1,1,1)
for(let a of [0,pi,1.5*pi])box(0x324249,.085*cos(a),.085*sin(a),0,.16,.036,.018,a)
part(cyl,0x151e22,0,0,0,.133,.044,.133,0,0,pi/2)
box(0xe6b056,0,0,.027,.05,.012,.012)
batch(wheel)
const instrument=label(cab,'0',.24,.065,0,-.27,-.716,'#091719','#96edcb')
function dash(kph,gear,steering){
 wheel.rotation.z=steering*1.7
 const str=gear+'    '+kph+' km/h'
 if(instrument.name===str)return
 instrument.name=str
 const tx=instrument.material.map,c=tx.image.getContext('2d')
 c.fillStyle='#071a25';c.fillRect(0,0,512,128);c.fillStyle='#89efc6';c.fillText(str,256,92,480);tx.needsUpdate=true
}

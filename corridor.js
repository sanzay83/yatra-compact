const places=[[36,'Kathmandu','काठमाडौं'],[1650,'Thankot','थानकोट'],[3650,'Naubise','नौबिसे'],[6000,'Galchhi','गल्छी'],[8300,'Malekhu','मलेखु'],[11400,'Benighat','बेनीघाट'],[15000,'Mugling','मुग्लिन'],[18200,'Anbu Khaireni','आँबुखैरेनी'],[21100,'Dumre','डुम्रे'],[24200,'Damauli','दमौली'],[27200,'Kotre','कोत्रे'],[30000,'Pokhara','पोखरा']]
const tunnels=[[1290,1460],[5600,5850],[16900,17300],[24900,25300]]
const falls=[550,3290,10450,16100,23400,28700],footbridges=[280,1840,3940,6820+360,11700,18900,22800,29300]
const hazards=[3100,8950,15600,21900,27700]
const bumpSites=[124,580,1520,3160,5950,8120,11900,15150,17700,20000,24400,27600,29800]
const inTunnel=s=>!isWorld()&&roadKind!==3&&(typeof routeTunnel45==='function'?routeTunnel45(roadKind,tunnels):tunnels).some(([a,b])=>s>=a&&s<b)
function depotAt(s){return s===36||[650,1320,2000,6000,15000,30000].includes(s)}
function clean(s){return inTunnel(s)||[...places.map(p=>p[0]),650,1320,2000,...stations,...hazards].some(z=>abs(s-z)<28)}
function disruption(s){return hazards.some((p,i)=>abs(s-p)<43&&(tr?.slides||[]).includes(i))}
function ground(s,x,y){
 const z=-s
 if(s%500===0&&s>0){
 box(0xe7e1cd,x+5.1,y+.55,z,.5,1.14,.29)
 box(0xffac13,x+5.1,y+1.1,z,.52,.24,.31)
 label(scene,(s/1000)+' km',.61,.35,x+5.1,y+.73,z+.16,'#e4e2ce','#20302b')
 }
 const town=places.find(p=>p[0]===s+96)
 if(town){
 box(0x414e54,x-6.25,y+1.91,z,.17,4,.17)
 label(scene,town[2]+'  ↑',4.1,1.08,x-6.3,y+3.7,z)
 label(scene,town[1]+'   100 m',4.1,.66,x-6.3,y+2.77,z)
 }
 if(inTunnel(s)){
 let a=X(s+2)-x,rot=0,w=2.22
 for(let side of [-1,1]){
 box(0x455361,X(s+1)+side*(6.45+abs(a)*.54),y+3.7,z-1,1.4,8,w,0,rot)
 box(0xd49c33,X(s+1)+side*(5.74+abs(a)*.54),y+.86,z-1,.12,.23,w,0,rot)
 }
 box(0x374653,x+a*.5,y+7.58,z-1,15,.68,w+4,0,rot)
 if(s%12===0){
 for(let side of [-1,1])box(0xffdd8b,x+side*3.4,y+7.08,z,.38,.21,3.5)
 box(0x79828a,x,y+6.94,z,12,.23,.24)
 }
 return
 }
 if((typeof routeTunnel45==='function'?routeTunnel45(roadKind,tunnels):tunnels).some(([a,b])=>s===a-2||s===b)){
 box(0x424a4b,x,y+8,z,21,2,4)
 }
 if(bumpSites.includes(s)){
 for(let j=0;j<14;j++)box(j%2?0xf1ce47:0x151e23,x-4.55+j*.7,y+.064,z,.71,.139,.64,0,ang(s))
 label(scene,'गति कम   ↓',2.4,.74,X(s-26)-5.75,height(s-26)+2,z+26,'#e9ae36','#172530')
 box(0x45463d,X(s-26)-5.75,height(s-26)+.92,z+26,.12,2,.12)
 }
 if(s>190&&s%238===0){
 hole12(x-2.8,z,s,false)
 }
 if(footbridges.includes(s)){
 for(let end of [9,71]){
 for(let t of [-1,1])box(0xb84b27,x+end,y+1,z+t, .41,11,.37)
 box(0xb84b27,x+end,y+6.28,z,.55,.54,2.45)
 }
 for(let j=0;j<62;j++){
 let wave=sin(j*pi/62)
 box(0xad8563,x+9+j,y-1.1-wave*1.8,z,.99,.18,1.84)
 for(let t of [-1,1]){
 box(0x435869,x+9+j,y+6-wave*6.7,z+t,.97,.14,.13)
 if(j%2===0)box(0x3c4648,x+9+j,y+2.46-wave*4.25,z+t,.052,7.1-wave*4.9,.058)
 }
 }
 }
 if(falls.includes(s)){
 for(let k=-5;k<6;k++)part(rock,0x485a50,x+63,y+6,z+k*4,20,35+rand()*10,9)
 for(let j=-3;j<=3;j++)box(j%2?0xd8f0ef:0xa5cfda,x+52+rand(),y+6,z+j*1.17,1.7,28,1.32,0,0,.026*j)
 for(let i=0;i<13;i++)part(rock,0xd5f4ee,x+49+rand()*3,y-6.96,z-6+rand()*12,4,1.26,2.7)
 }
 if(depotAt(s)||places.some(p=>p[0]===s)){
 let freight=state.k===2;x=verge23(s,14)-1.6
 box(0x727578,x-13,y-.24,z,15,.42,26)
 box(freight?0x486073:0xe9b67a,x-15.2,y+2.35,z,6,5,18)
 box(0x284f53,x-12,y+5,z,13.5,.33,20)
 for(let i=-1;i<=1;i++){
 box(0x244655,x-7.2,y+2.46,z+i*8,.19,5,.21)
 box(freight?0x96a5a4:0x2a4450,x-12.11,y+2,z+i*5.7,.18,freight?3.94:1.71,4.85)
 if(freight)box(0xb88544,x-9,y+.75,z+i*2,1.6,1.5,1.65)
 else box(0x88452b,x-8.5,y+.5,z+i*4,.72,.4,3)
 }
 label(scene,freight?'माल गोदाम':'बसपार्क',5.3,1.22,x-9,y+4.94,z+10.03,'#1b414e','#ffd76a')
 label(scene,freight?'CARGO DEPOT':'BUS TERMINAL',4.6,.76,x-6.95,y+3.9,z,'#1b414e','#ffffff',pi/2)
 }
 if(s%90===0&&!clean(s))for(let i=0;i<5;i++)tree(x+68+i*3,y+i*1.8-4,z+rand()*35,.62+rand()*.48)
}
function bazaar(s,x,y,z){
 const id=Math.abs(s/12)%4
 label(scene,['मिठो चिया','थकाली भान्सा','फलफूल पसल','खाना र खाजा'][id],4.4,.95,x+3.07,y+2.89,z,'#8d3329','#ffe09a',pi/2)
 for(let j=-3;j<=3;j++)box(j%2?0xb7332d:0xeedbbe,x+3.9,y+2.32,z+j*.85,1.75,.19,.84,-.21)
 for(let j=-1;j<2;j++){
 box(0x864d2a,x+4.38,y+.44,z+1.6*j,.78,.83,1.36)
 for(let i=0;i<5;i++)part(rock,[0xd34221,0xf6b323,0x99ac38][j+1],x+4.43+rand()*.2,y+.95,z+1.6*j-.53+i*.24,.3,.29,.28)
 }
}
function resetTerrain(){
 for(let objects of sections.values())for(let m of objects){
 scene.remove(m);m.geometry.dispose()
 if(m.material!==mat&&!m.material.userData.shared18){m.material.map?.dispose();m.material.dispose()}
 }
 sections.clear();solids23.clear()
}
function surface(s,x){
 let hit=0
 for(let b of bumpSites)if(abs(s-b)<1)hit=.125*(1-abs(s-b))
 if(s>190){let d=((s-Math.round(s/238)*238)/.85)**2+((x+2.8)/.7)**2;if(d<1)hit=-.098*(1-d)}
 return hit
}
function crowd(){
 let g=new T.Group();scene.add(g)
 for(let i=0;i<4;i++){
 let p=walkers[i].g.clone();p.visible=true;p.position.set(i*.16,0,-i*1.82);g.add(p)
 }
 return g
}
const people=crowd(),herd=new T.Group(),fork=new T.Group(),rocks=new T.Group()
scene.add(herd,fork,rocks)
for(let j=0;j<3;j++){
 let z=j*2.5,c=j===0?0x98775b:0xe8dac1
 part(rock,c,0,.85,z,.78,.82,1.46);part(rock,c,0,1.19,z-.65,.53,.59,.74)
 for(let a of [-1,1]){
 part(cone,0x44362a,a*.21,1.56,z-.71,.117,.36,.14,-.29*a)
 for(let b of [-1,1])box(0x584331,a*.21,.35,z+b*.39,.13,.76,.14)
 }
}
batch(herd)
box(0xbe8746,0,.66,0,1.53,1.35,1.36);for(let i of [-1,1]){box(0x67412a,i*.53,.65,0,.1,1.44,1.4);box(0x252728,0,-.1,i*.4,2,.13,.12)}
batch(fork)
for(let i=0;i<50;i++)part(rock,i%2?0x795943:0x907762,-7+rand()*7,rand()*1.5,-7+rand()*14,2+rand()*2,1+rand()*2,2.8)
batch(rocks)
let eventPoint=0
function routeEvents(t){
 const active=mode!=='menu'&&!lesson
 for(let m of [people,herd,fork,rocks])m.visible=false
 if(!active)return
 let s=tr.s,p=Math.round((s-102)/360)*360+102,h=Math.round((s-350)/940)*940+350
 if(!inTunnel(p)&&abs(s-p)<132){
 people.visible=true;place(people,p+sin(t*.0004)*2,-5.78)
 for(let [i,f] of people.children.entries()){f.children[1].rotation.x=.4*sin(t*.004+i);f.children[2].rotation.x=-f.children[1].rotation.x}
 }
 if(!inTunnel(h)&&abs(s-h)<162){herd.visible=true;place(herd,h,-5.55)}
 if(boarding&&state.k===2){
 let u=1-boarding/2.65
 fork.visible=true;fork.position.copy(fleet[2].position).add(new V(0,.62+1.45*sin(pi*u),4.95+(tr.loaded?u:1-u)*4).applyAxisAngle(new V(0,1,0),tr.yaw));fork.rotation.y=tr.yaw
 }
 let i=hazards.findIndex((h,k)=>tr.slides.includes(k)&&abs(h-s)<210)
 if(i>=0){
 eventPoint=hazards[i];rocks.visible=true;place(rocks,eventPoint,-6.5)
 rocks.position.y-=clamp((eventPoint-s-120)*.16,0,6)
 }
}
function bypass(s){
 if(!tr?.slides||lesson)return 0
 for(let k of tr.slides){
 let d=abs(s-hazards[k])
 if(d<88)return 6.5*(1+cos(pi*d/88))*.5
 }
 return 0
}
function overtaking(a,r,dt){
 if(gate24(a,-1)<60){a.passing=null;return}
 const spot=Math.round((a.s-490)/1200)*1200+490
 let d=a.s-spot
 if(a.resting){
 a.resting-=dt
 if(a.resting<0)a.resting=0
 a.speed=0;a.offset+=dt*(4.07-a.offset)*3;return
 }
 if(a.stopper&&a.lastStop!==spot&&abs(d)<1.45&&!inTunnel(spot)){
 a.resting=10;a.lastStop=spot;return
 }
 if(a.stopper&&a.lastStop!==spot&&d>0&&d<33){
 a.speed=Math.min(a.speed,1+d*.28);a.offset+=(3.95-a.offset)*dt*2
 }
 if(a.passing!=null){
 let gap=a.s-a.passing
 a.speed=min(11,a.speed+dt*4)
 a.offset+=((gap> -12?-.42:2.45)-a.offset)*dt*2
 if(gap< -25)a.passing=null
 return
 }
 let front=traffic.find(b=>b.resting>4&&a.s-b.s>0&&a.s-b.s<33)
 if(front&&a.s-r.s>140&&!traffic.some(b=>b.passing!=null)&&!disruption(a.s)&&!inTunnel(a.s))a.passing=front.s
}
// Mobile-friendly sky and tree-line reflections, softened underbody shadows.
const reflectionCanvas=document.createElement('canvas')
reflectionCanvas.width=512;reflectionCanvas.height=256
const rc=reflectionCanvas.getContext('2d'),reflection=rc.createLinearGradient(0,0,0,256)
for(let [y,c] of [[0,'#112126'],[.47,'#4e6461'],[.51,'#c9e4f6'],[.75,'#548ac4'],[1,'#254878']])reflection.addColorStop(y,c)
rc.fillStyle=reflection;rc.fillRect(0,0,512,256);rc.fillStyle='#315447'
for(let i=0;i<128;i++){
 rc.beginPath();rc.moveTo(i*4,119);rc.lineTo(i*4+5,135+rand()*27);rc.lineTo(i*4+11,119);rc.fill()
}
const env=new T.CanvasTexture(reflectionCanvas);env.mapping=T.EquirectangularReflectionMapping;env.colorSpace=T.SRGBColorSpace
const shadowPic=document.createElement('canvas');shadowPic.width=shadowPic.height=128
const sc=shadowPic.getContext('2d')
sc.filter='blur(9px)';sc.fillRect(14,12,100,104)
let softShadow=new T.CanvasTexture(shadowPic)
for(let g of [...fleet,...traffic.map(t=>t.m)]){
 let s=g.children.find(m=>m.material?.opacity===.52)
 if(s){s.material.map=softShadow;s.material.opacity=.83;s.scale.set(1.32,1.24,1)}
}
fleet.forEach((g,k)=>{
 let body=g.children.find(o=>o.userData.coachwork)
 body.material=new T.MeshPhongMaterial({side:T.DoubleSide,flatShading:true,vertexColors:true,envMap:env,reflectivity:.16,combine:T.MixOperation,shininess:45,specular:0x32404d})
 let q=specs[k],r=q.w*.5,d=q.l*.5
 for(let a of [-1,1]){
 for(let j=0;j<6;j++)box(0xe6edf0,a*.18,.807+j*.04,-d-.106,.33,.014,.04)
 part(cyl,0xffe5b0,a*(r-.21),.55,-d-.18,.135,.04,.135,0,0,pi/2)
 for(let z of [-d*.62,d*.62])for(let j=0;j<10;j++){
 let phi=(j+.5)*pi/10
 box(0x1e2b31,a*(r+.056),(k?.48:.365)+sin(phi)*(k?.54:.424),z+cos(phi)*(k?.54:.424),.086,.057,k?.184:.144,0,0,-phi)
 }
 if(k!==2)for(let j=1;j<q.l-1.2;j+=1.32){
 box(k?0x893728:0x506779,a*(r+.042),q.h*.68,-d+j+.55,.034,q.h*.31,.12)
 }
 }
 batch(g)
})
const mistCloud=new T.Group();scene.add(mistCloud)
for(let i=0;i<35;i++)part(rock,0xcde9ed,rand()*3,rand()*1.8,rand()*11,2.4,1.2,2.5)
batch(mistCloud)
const riverClock={value:0}
const initialShader=mat.onBeforeCompile
mat.onBeforeCompile=p=>{
 initialShader(p);p.uniforms.seconds=riverClock
 p.fragmentShader='uniform float seconds;\n'+p.fragmentShader.replace('#include <alphatest_fragment>',`
 if(diffuseColor.b>.20&&diffuseColor.g>.19&&diffuseColor.r<.09){
 float wave=texture2D(grain,terrainPos.xz*vec2(.006,.03)+vec2(seconds*.005,-seconds*.05)).r;
 diffuseColor.rgb*=.85+wave*.38;
 }
 #include <alphatest_fragment>`)
}
function shimmer(t){
 riverClock.value=t*.001
 const s=mode==='menu'?undefined:falls.find(p=>abs(p-tr.s)<180)
 mistCloud.visible=s!==undefined
 if(mistCloud.visible)mistCloud.position.set(X(s)+47,height(s)-6+.3*sin(t*.006),-s-5.5)
}

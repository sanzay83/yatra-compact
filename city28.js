// Valley scenery is grouped into 200 m cells. Retire geometry and canvas
// textures together. Actor prototypes and terrain materials remain shared.
const active28=new Map(),cityBlocks28=[],protos28=new Map(),sv28=new T.TextureLoader()
function photos28(file){
 const t=sv28.load(sources28[file]);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
}
const pavement28=photos28('asphalt_02'),brick28=photos28('brick_wall_02')
const signs28=['खाजा घर','तरकारी बजार','मोमो पसल','दूध डेरी','मोटर पार्ट्स','चिया चौतारी','औषधि पसल','किराना पसल','मिठाई पसल','नेपाली भान्सा']
const shopColors28=['#116359','#a33228','#1a4271','#674027']
const glow28=new T.MeshBasicMaterial({vertexColors:true,toneMapped:false}),poi28=new Map()
const dispose28=c=>{
 disposeCity38(c);disposeStreet45(c);c.g.removeFromParent()
 c.g.traverse(o=>{
 if(o.userData.stock28)return
 if(o.isMesh){o.geometry.dispose();if(o.userData.shutter32||o.userData.disposable33)o.material.dispose();if(o.userData.label28){o.material.map.dispose();o.material.dispose()}}
 })
}
function stock28(k,parent,x,y,z,angle=0){
 if(!protos28.has(k)){
 const o=k<6?person19(k):k===6||k===7?cattle19(k===6):prototype24(k-10)
 o.traverse(p=>p.userData.stock28=true);protos28.set(k,o)
 }
 const o=protos28.get(k).clone()
 o.position.set(x,y,z);o.rotation.y=angle;parent.add(o);return o
}
function tag28(g,title,w,h,x,y,z,bg,dir=0){
 const o=label(g,title,w,h,x,y,z,bg,'#fff6d5',dir)
 o.userData.label28=true;o.material.side=T.DoubleSide;o.material.map.anisotropy=3
 return o
}
function quad28(col,A,B,C,D,kind=0,l=0,r=0,w=0){
 const p=pts.length/3;color.set(col)
 for(const a of [A,B,C,C,B,D])point(...a)
 if(kind)mark18(p,kind,l,r,w)
}
function ribbon28(e,a,b,l,r,col,h,kind=0){
 const at=(t,k)=>{
 let x=e.x+t*e.dx+k*e.dz,z=e.z+t*e.dz-k*e.dx
 return [x,roadY28(e,x,z)+h,z]
 }
 quad28(col,at(a,l),at(a,r),at(b,l),at(b,r),kind,l,r,e.w)
}
function flat28(x,z,width,depth,angle,col,h,kind=0){
 const p=(a,b)=>{const X=x+a*cos(angle)+b*sin(angle),Z=z-a*sin(angle)+b*cos(angle);return [X,ground8(X,Z)+h,Z]}
 quad28(col,p(-width/2,-depth/2),p(-width/2,depth/2),p(width/2,-depth/2),p(width/2,depth/2),kind)
}
function plot28(c,x,z,rad){
 for(let [j,p] of poi28)if(dist8(x,z,...p)<rad+([172,202,7,15].includes(j)?26:18))return false
 if(x<1180||nearest28(x,z).d<rad+10||abs(smoothRise28(x,z))>.1)return false
 for(let p of c.bays)if((x-p.x)**2+(z-p.z)**2<(rad+19)**2)return false
 for(let b of c.blocks)if(abs(b.x-x)<rad+b.w&&abs(b.z-z)<rad+b.d)return false
 for(let r of c.rivers){
 const [u,v,s,t,w]=r,dx=s-u,dz=t-v,f=clamp(((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz||1),0,1)
 if(Math.hypot(x-u-f*dx,z-v-f*dz)<rad+w+2)return false
 }
 return true
}
function lineSide28(e,t,k,h=0){
 const x=e.x+t*e.dx+k*e.dz,z=e.z+t*e.dz-k*e.dx
 return [x,roadY28(e,x,z)+h,z]
}
function stall28(c,x,y,z,t){
 const r=t%2
 box(0x77492a,x,y+.75,z,3,.23,1.48)
 for(let a of [-1,1])for(let b of [-1,1])box(0x514438,x+1.34*a,y+1.21,z+.6*b,.071,2.5,.071)
 for(let j=-3;j<=3;j++)box(j%2?0xe1c479:r?0x983335:0x126460,x+j*.5,y+2.52,z,.51,.132,2.57,0,0,.15)
 for(let j=-5;j<=5;j++)for(let k=0;k<3;k++)part(rock,[0xc54327,0xf1a536,0x8aaa37][k],x+j*.238,y+.99,z+.4*(k-1),.26,.28,.35)
 c.blocks.push({x,z,w:1.45,d:.81})
 if(state.city28!==false)market32(c,x,y,z,t)
}
function structure28(c,l,x,z){
 const y=ground8(x,z),i=l.num,g=c.g
 const b=(col,u,h,v,w,H,d)=>box(col,x+u,y+h,z+v,w,H,d)
 const drum=(col,u,h,v,w,H)=>part(cyl,col,x+u,y+h,z+v,w,H,w)
 const dome=(col,u,h,v,w,H)=>part(ball12,col,x+u,y+h,z+v,w,H,w)
 const stone=0xf1e4cc,wood=0x512c22,gold=0xe5af40,red=0x953f28
 if(i===200){
 drum(stone,0,2,0,25,4);drum(stone,0,29,0,7.7,55)
 for(let j=0;j<11;j++){
 drum(0xc7bba4,0,5+j*4.52,0,8.18,.38)
 for(let a=0;a<6;a++)box(0x48555a,x+3.83*sin(pi*a/3),y+7+j*4.52,z+3.83*cos(pi*a/3),.84,1.57,.17,0,a*pi/3)
 }
 drum(stone,0,54,0,11.6,1.4);drum(0x64594d,0,55,0,11.3,.51);dome(stone,0,57,0,8.44,6);part(cone,gold,x,y+63,z,1.46,8,1.46)
 }else if(i===201){
 b(stone,0,11,0,6.6,24,6.6)
 for(let j of [4,11,17,24])b(0xb35b44,0,j,0,7.5,.76,7.5)
 for(let k=0;k<4;k++){
 const a=k*pi/2
 part(cyl,0xffffff,x+3.4*sin(a),y+20.5,z+3.4*cos(a),4.98,.22,4.98,0,a,pi/2)
 if(state.eco)for(let j of [0,2.19])line16(0x1c2832,[x+3.58*sin(a),y+20.5,z+3.58*cos(a)],[x+3.58*sin(a)+1.84*sin(j)*cos(a),y+20.5+1.84*cos(j),z+3.58*cos(a)-1.84*sin(j)*sin(a)],.22)
 }
 for(let j=0;j<8;j++)b(wood,0,24.73+.45*j,0,9-j,.53,9-j)
 drum(gold,0,29,0,.38,2)
 }else if(i===3||i===85){
 const start=blockers.length;chaitya18(x,z,i===3?2.26:2.81);blockers.length=start
 if(i===3)for(let j=0;j<6;j++)drum(0x795748,0,.22+j*.38,0,36-j*1.49,.5)
 }else if([36,120,155,100,158].includes(i)){
 const start=pts.length/3
 b(red,0,1.5,0,22,4.5,18);mark18(start,8)
 const tiers=i===155?5:i===100?2:3
 for(let n=0;n<tiers;n++){
 const size=13.6-n*2.15,h=3.6+n*4.42
 b(red,0,h+1.63,0,size,3.4,size)
 for(let a of [-1,1])for(let k=-1;k<=1;k++){
 b(wood,size*k/3,h+1.27,a*size*.51,size*.237,2.49,.21)
 b(wood,a*size*.51,h+1.27,size*k/3,.21,2.49,size*.237)
 }
 for(let j=0;j<6;j++)b(i===100?gold:j===0?0x372423:0x76261a,0,h+3.1+j*.26,0,size+5-j*1.35,.31,size+5-j*1.35)
 }
 part(cone,gold,x,y+5.3+tiers*4.42,z,1.69,4.1,1.69)
 }else if(i===202||i===172){
 const palace=i===172
 b(palace?0xd59872:stone,0,7,0,44,15,18)
 for(let n=-8;n<=8;n++)for(let h of [3,8,12])for(let a of [-1,1])b(0x384454,n*2.49,h,a*9.06,1.32,2.1,.19)
 for(let a of [-1,1])for(let j=-3;j<=3;j++)drum(stone,j*2.22,5.3,a*10.34,.94,10.6)
 for(let k=0;k<6;k++)b(palace?0x804032:0xf3ead6,0,15+k*.45,0,49-k*3,.55,24-k*2)
 if(palace)for(let j=0;j<9;j++)b(wood,0,18+j*.59,0,16-j*1.72,.65,16-j*1.72)
 else dome(gold,0,17.5,0,10,7)
 }else if(i===15){
 b(red,0,4,0,33,9,15);b(0x382f2c,0,9,0,36,.92,18)
 drum(stone,-11,12,0,4.49,23);drum(0x2d5763,-11,23,0,9,4);drum(stone,-11,25,0,10,.52)
 b(0xf3f2ed,5,14,0,3,3,25);b(0xc8dae6,5,14,0,22,.52,3);b(0xc23c33,5,16,10,.51,5,3)
 }else{
 b(0x637372,0,2,0,33,4,14)
 for(let j=-2;j<=2;j++){b(0x25454f,j*6,2,0,5.1,4.6,15);b(0x3778a0,j*6,4.67,0,5.89,.47,18)}
 for(let j of [-1,0,1])c.pending.push([11,x+7*j,y,z+14,0])
 }
 const rad=i===200?12.5:i===3?17.75:i===85?16.86:0
 const w=rad||(i===201?3.3:i===172||i===202?22:i===15||i===7?16.5:11)
 c.blocks.push({x,z,w,d:rad||(i===201?3.3:i===7?7:i===15?7.5:9),radius29:rad,special29:true})
 for(let a of [-1,1])tag28(g,l.en,14,1.87,x,y+3.13,z+11*a,'#713925',a<0?pi:0)
}
function addTerrain28(c){
 const u=c.i*200,v=c.j*200
 for(let a=0;a<200;a+=20)for(let b=0;b<200;b+=20){
 if(u+a<1160)continue
 soil29(u+a,v+b)
 }
 for(const [x,z,U,V,w] of c.data.water){
 const len=Math.hypot(U-x,V-z)
 if(!len)continue
 const dir={x,z,dx:(U-x)/len,dz:(V-z)/len,w}
 river31(c,dir,len)
 for(let t=0;t<len;t+=10){
 ribbon28(dir,t,min(t+10,len),-w-2,w+2,0x8b7652,-.45)
 ribbon28(dir,t,min(t+10,len),-w,w,0x369e9e,-.27,6)
 }
 }
}
function tree28(c,x,z,n){
 const i=n%4,h=(.77+(n%13)*.039)*(i%2?8.45:7.35)
 c.trees.push([x,ground8(x,z)-.47,z,h,h*[.86,.48,1.05,.51][i],i,noise18(x,z),false])
}
function road28(c,e){
 const {x,z,w,l,dx,dz,i}=e
 const sign=e.i%2?1:-1,h=.051+(i%5)*.001
 const ptside=(s,k,r)=>lineSide28(e,s,k,r)
 if(e.deck29){span29(c,e);return}
 roadSkin30(c,e);roadFinish33(c,e);streetWear34(e);marker33(c,e);if(!state.eco&&!e.bridge)paving32(c,e)
 if(e.bridge)return
 for(let a of [-1,1]){
 const d=a*(w+2.36),X=(s,h)=>ptside(s,d,h)
 for(let t=19;t<l-16;t+=43){
 const p=X(t,0)
 if(!state.eco&&a!==sign&&(short30||i%3)&&t<l-18){
 const [u,,v]=ptside(t,a*(w+5.15),0)
 if(vergeFree29(u,v,3.25)&&!inBay30(c,u,v,2.85)&&!c.blocks.some(b=>abs(b.x-u)<b.w+2&&abs(b.z-v)<b.d+2))tree28(c,u,v,i+t)
 }
 if(!vergeFree29(p[0],p[2],.67)||c.blocks.some(b=>abs(b.x-p[0])<b.w+.3&&abs(b.z-p[2])<b.d+.3)||inBay30(c,p[0],p[2],1.25))continue
 if(a===sign){
 line16(0x434443,p,X(t,7.46),.17)
 line16(0x717270,X(t,6.75),ptside(t,d*.72,7.18),.082)
 c.glow.push([0xffdfa6,...ptside(t,d*.72,7.18),1.24,.16,.49,0,e.angle])
 c.light.push({e,x:p[0],z:p[2]})
 if(t+43<l-16&&!state.eco){
 for(let j=0;j<3;j++){
 let last=X(t,7.42-j*.34)
 for(let k=1;k<=4;k++){
 const A=X(t+k*10.75,7.42-.95*sin(k*pi/4)-j*.34)
 line16(0x23292e,last,A,.036);last=A
 }
 }
 }
 }
 }
 for(let t=28,j=0;t<l-27;t+=e.narrow?32:24,j++){
 const n=Math.abs(i*19+j*29+a*11),suburb=e.rank<2||abs(z)>(6800/mapScale31)||x<(east28-6500/mapScale31)
 const [u,y,v]=ptside(t,a*(w+12+n%6),0)
 if(!plot28(c,u,v,7))continue
 if((suburb&&n%4<2)||n%11===3){
 tree28(c,u,v,n)
 if(!state.eco&&n%3===0)tree28(c,u+3.47*e.dx,v+3.47*e.dz,n+7)
 if(n%31===0)c.pending.push([n%2?7:6,u+2,y,v,1])
 }else if(n%13===1&&c.stalls<2){stall28(c,u,y,v,n);c.stalls++}
 else if(n%5===2)tree28(c,u,v,n)
 }
 }
 if(l>105&&i%9===4){
 const [x,y,z]=ptside(l*.51,sign*(w+2.86),0)
 if(vergeFree29(x,z,2.04)&&!inBay30(c,x,z,5.5)&&!c.blocks.some(g=>abs(g.x-x)<g.w+4&&abs(g.z-z)<g.d+4)&&!c.bays.some(b=>dist8(b.x,b.z,x,z)<34)){
 c.pending.push([10+[11,12,13,16,23,17][Math.floor(i/9)%6],x,ground8(x,z),z,e.angle])
 flat28(x,z,4.5,9,e.angle,0x867d6c,-.021)
 }}
 if(i%8===2&&l>60){
 const [X,Y,Z]=ptside(l*.46,sign*2.25,0)
 part(cyl,0x59564e,X,Y+.063,Z,1.02,.025,1.37,0,e.angle);part(cyl,0x33332f,X,Y+.079,Z,.78,.015,1.22,0,e.angle)
 c.holes.push([X,Z])
 }
 if(l>119&&i%23===1&&!e.narrow){
 for(let k=-3;k<=3;k++){
 let A=ptside(l*.5+k*3,sign*(w-1.02),.48)
 part(cone,0xe85617,...A,.62,.93,.62);part(cyl,0xffefdf,A[0],A[1]+.066,A[2],.35,.127,.35)
 }
 ribbon28(e,l*.5-10,l*.5+10,sign*(w-1),sign*w,0x827365,.082,2)
 const [X,Y,Z]=ptside(l*.5,sign*(w+.61),0);c.pending.push([5,X,Y,Z,0])
 }
}
function junction28(c,id){
 const [x,z]=junctions[id],near=paths8[id],y=ground8(x,z),R=max(...near.map(([,e])=>e.w||7))
 if(levelNodes29.has(id))return
 joint29(x,z,R);corner31(id,near,x,z)
 if(!signal28.has(id))return
 const crossings=[]
 for(let [,e] of near){
 const a=e.a===id?1:-1,yaw=e.angle+(a<0?pi:0),w=e.w
 let [X,Y,Z]=lineSide28(e,a===1?14:e.l-14,a*(w+.96),0)
 if(!vergeFree29(X,Z,.38)||inBay30(c,X,Z,1.1)){
  ;[X,Y,Z]=lineSide28(e,a===1?14:e.l-14,-a*(w+.96),0)
  if(!vergeFree29(X,Z,.38)||inBay30(c,X,Z,1.1)){
   ;[X,Y,Z]=lineSide28(e,a===1?18:e.l-18,a*(w+.96),0)
   if(!vergeFree29(X,Z,.38)||inBay30(c,X,Z,1.1))continue
  }
 }
 const stop=a===1?14:e.l-14
 ribbon28(e,stop-.18,stop+.18,a*(-w+.6),a*(-.3),0xf6efdb,.106,5)
 box(0x31393d,X,Y+2.21,Z,.17,4.64,.17)
 box(0x17222b,X,Y+4.68,Z,.82,2.03,.47,0,yaw)
 for(let k=-w+1;k<w-.6;k+=1.46){
  const [cx,,cz]=lineSide28(e,a===1?11.5:e.l-11.5,k+.325,0)
  if(crossings.some(q=>q.e!==e&&(q.x-cx)**2+(q.z-cz)**2<9.6))continue
  ribbon28(e,a===1?10:e.l-13,a===1?13:e.l-10,k,k+.65,0xffefd0,.088,5)
  crossings.push({x:cx,z:cz,e})
 }
 const name=streets28[e.street]
 if(name&&(name[1]||name[0])&&c.tags<4){
 const caption=name[1]||name[0],angle=e.angle+(a<0?pi:0)
 tag28(c.g,caption,4.78,1.07,X,Y+6.31,Z,'#165041',angle)
 box(0x344544,X,Y+5.41,Z,.11,1.86,.11)
 c.tags++
 }
 c.signals.push({id,e,x:X,y:Y,z:Z,yaw})
 }
 if(officers28.has(id))c.people.push({id,x,z,style:4})
 c.people.push({id,x,z,style:id%4})
}
function bays28(c,l){
 const [u,v]=junctions[l.id],x=l.x,z=l.z,ang=l.yaw27,y=ground8(x,z)
 const e={x:u,z:v,dx:sin(ang),dz:cos(ang),w:12}
 if(short30)bay30(c,l,e)
 else{
 for(let t=4;t<42;t+=6)ribbon28(e,t,t+6,-12,12,0x626863,-.017)
 for(let k of [-1,1])ribbon28(e,19,41,k*9.3-.1,k*9.3+.1,0xf9cc58,.034)
 const [U,Y,V]=lineSide28(e,43,0,0)
 if(nearest28(U,V).d>10){
 box(0x304644,U,Y+2.25,V,.18,4.65,.18)
 tag28(c.g,L(l.en,l.np),9.5,1.76,U,Y+4.51,V,l.area==='K'?'#13564f':l.area==='L'?'#8b3933':'#154570',ang+pi)
 }
 }
 if(hotels28.has(l.num)){
 for(const side of [1,-1]){
 const [X,Y,Z]=lineSide28(e,47,side*19,0)
 if(nearest28(X,Z).d<18||[...poi28.values()].some(q=>dist8(...q,X,Z)<33)||c.bays.some(b=>dist8(b.x,b.z,X,Z)<22))continue
 box(0xc5a576,X,Y+6.5,Z,11,13,10,0,ang)
 for(let j=0;j<4;j++)for(let a=-1;a<=1;a++)box(0x30495c,X+cos(ang)*a*3.2-sin(ang)*5.05,Y+2+j*3,Z-sin(ang)*a*3.2-cos(ang)*5.05,2,1.94,.16,0,ang)
 tag28(c.g,hotels28.get(l.num),10,1.56,X-sin(ang)*5.2,Y+3.53,Z-cos(ang)*5.2,'#593d27',ang+pi)
 c.blocks.push({x:X,z:Z,w:7.45,d:7.45,special29:true,poly29:[[-5.5,-5],[5.5,-5],[5.5,5],[-5.5,5]].map(([u,v])=>[X+cos(ang)*u+sin(ang)*v,Z-sin(ang)*u+cos(ang)*v])});break
 }
 }
 if(site28.includes(l.num)){
 const fp=poi28.get(l.num)
 if(fp&&!heritageSite43(c,l,...fp)&&!(typeof gardenSite53==="function"&&gardenSite53(c,l,...fp))){structure28(c,l,...fp);site31(c,l,...fp);detailSite32(c,l,...fp);landmark33(c,l,...fp);temple38(c,l,...fp)}
 }
 if(l.num===27)crossing31(c,l)
 if(l.num===167||l.num===18){
 const [px,py,pz]=lineSide28(e,42,6,0)
 tag28(c.g,l.num===167?'← पेप्सीकोला   भक्तपुर →':'← तीनकुने   जडीबुटी →',10,1.65,px,py+6.39,pz,'#134575',ang+pi)
 }
}
function placeSites28(){
 for(let j of site28){
 const l=lots[first27+j],d=j===172||j===202?26:j===7||j===15||j===85?21:16
 let best=-Infinity
 for(let r of (short30?[35,45,53,61,72,83,96,116,135,155,178,205,231]:[40,56,76,98,123,154]))for(let n=0;n<(short30?48:32);n++){
 const a=l.yaw27+n*pi/(short30?24:16),x=l.x+r*sin(a),z=l.z+r*cos(a)
 const score=cos(a-l.yaw27)*(short30?18:48)-r
 if(score<=best||!vergeFree29(x,z,d+6)||lots.some(b=>(x-b.x)**2+(z-b.z)**2<(d+(short30?15:22))**2)||[...poi28.entries()].some(([k,p])=>k!==j&&dist8(...p,x,z)<53))continue
 if(nearest28(x,z).d<d+10)continue
 if(score>best){poi28.set(j,[x,z]);best=score}
 }
 }
}
function cell28(i,j){
 const k=key28(i,j),data=tiles28.get(k)||{es:[],st:[],water:[],ps:[]}
 const c={g:group16(town8),i,j,data,trees:[],faces:[],blocks:[],glow:[],tags:0,stalls:0,pending:[],people:[],light:[],holes:[],signals:[],rivers:[],bays:[]}
 for(let u=i-1;u<=i+1;u++)for(let v=j-1;v<=j+1;v++){
 const a=tiles28.get(key28(u,v));if(a){c.rivers.push(...a.water);c.bays.push(...a.st)}
 }
 addTerrain28(c)
 for(let id of data.ps)junction28(c,id)
 for(let l of data.st)bays28(c,l)
 buildLots29(c,structures29.get(k))
 transitArchitecture43(c);
 for(let e of data.es){road28(c,e);roadDetails31(c,e);gardens31(c,e)}
 for(const l of data.st)fuelKiosk31(c,l)
 if(!state.eco){streetLife30(c);localLife32(c)}
 streetLayout45(c);if(typeof facilityTile49==="function")facilityTile49(c);
 if(c.trees.length)finishPlants18(c.g,0,c)
 const main=c.main31=batch(c.g)
 if(main){main.castShadow=main.receiveShadow=true;pack13(main)}
 for(let a of c.glow)box(...a)
 c.night=batch(c.g);if(c.night)c.night.material=glow28
 for(let r of c.signals){
 const lens=new T.Mesh(new T.CircleGeometry(.287,12),glow28)
 lens.userData.label28=false;lens.position.set(r.x+.26*sin(r.yaw),r.y+4.68,r.z+.26*cos(r.yaw));lens.rotation.y=r.yaw
 r.lens=lens;c.g.add(lens)
 }
 for(let a of c.people)a.o=stock28(a.style,c.g,a.x,ground8(a.x,a.z),a.z)
 if(state.city28!==false)for(let [t,x,y,z,yaw] of c.pending){
 if(t>7&&state.eco)continue
 const o=stock28(t,c.g,x,y,z,yaw)
 if(t>7)parked29(c,o,t,x,z,yaw)
 c.people.push({x,y,z,style:t,o})
 }
 for(const b of c.blocks)b.cell29=c.g
 finishCity38(c);finishStreet45(c);c.peopleBounds42=peopleBounds42(c.people);c.peopleShown42=true;freezeCityMatrices42(c);active28.set(k,c)
 addCityCell42(c,cityBlocks28,bucketIndex32,lights9)
}
let baseLights28=null,tileX28=-1,tileZ28=-1,cityRange28=0,waiting28=[],planX46=Infinity,planZ46=Infinity,planYaw46=0
function clearCells28(){
 evictWarm58(0);
 for(const c of active28.values())dispose28(c)
 active28.clear();bucketIndex32.clear();cityBlocks28.length=0;waiting28=[];tileX28=tileZ28=-1
 if(baseLights28)lights9.splice(0,lights9.length,...baseLights28)
}
function stream28(force=false){
 const x=tr.x,z=-tr.s,at=!regional61(tr),u=stamp28(x),v=stamp28(z),r=at?streamRadius42(range31()):0
 evictWarm58(force||!r?0:warmCap58());
 const changed=force||u!==tileX28||v!==tileZ28||cityRange28!==r
 if(!changed&&!waiting28.length)return
 baseLights28??=lights9.slice()
 if(changed){
 tileX28=u;tileZ28=v;cityRange28=r
 if(!poi28.size&&at)placeSites28()
 const retired=[]
 for(let [k,c] of active28)if(force||!r||abs(c.i-u)>r||abs(c.j-v)>r){retired.push(c);retireWarm58(k,c,!force&&r>0);active28.delete(k)}
 removeCityCells42(retired,cityBlocks28,bucketIndex32,lights9)
 waiting28=[]
 if(r)for(let i=max(5,u-r);i<=u+r;i++)for(let j=v-r;j<=v+r;j++){
 if(active28.has(key28(i,j)))continue
 if(i===u&&j===v)loadWarm58(i,j)
 else waiting28.push([i,j,dist8(i*200+100,j*200+100,x,z)])
 }
 prioritizeStream46(waiting28,x,z,tr.yaw,tr.v);planX46=x;planZ46=z;planYaw46=tr.yaw
 }else{
 if(Math.hypot(x-planX46,z-planZ46)>=18||Math.abs(Math.sin((tr.yaw-planYaw46)/2))>.24){prioritizeStream46(waiting28,x,z,tr.yaw,tr.v);planX46=x;planZ46=z;planYaw46=tr.yaw}
 const end=performance.now()+Math.min(streamBudget42(),saver31||scale19<.84||state.eco?.92:load13>23?1.69:3.55)
 do{
 const [i,j]=waiting28.pop()
 loadWarm58(i,j)
 }while(waiting28.length&&performance.now()<end)
 }
 town8.last9=-9999
}
const lenses28=[0x42fd8d,0xffc031,0xff3934].map(color=>new T.MeshBasicMaterial({color,toneMapped:false}))
function draw28(t){
 stream28()
 if(faces29)faces29.emissiveIntensity=.83*dusk18.value
 const x=tr.x,z=-tr.s,night=dusk18.value>.34,range=range31(),band46=cityDetail46([402,560,749][range],[236,338,439][range],state.eco||saver31||load13>28?106:218,perfTier42()),visibleD=band46.visible,houseD=band46.house,shadowD=band46.shadow
 const cityPeople=state.city28!==false,eco=state.eco
 for(let c of active28.values()){
 const dx=c.i*200+100-x,dz=c.j*200+100-z,S=dx*dx+dz*dz
 c.g.visible=S<visibleD*visibleD
 if(c.far31){
 const detail=S<houseD*houseD
 c.far31.visible=!detail;c.houses29.visible=detail
 }
 if(c.main31)c.main31.castShadow=S<shadowD*shadowD
 if(!c.g.visible)continue
 drawCity38(c,x,z,t);drawStreet45(c,x,z)
 if(c.night)c.night.visible=night;clock33(c)
 if(c.cast32||c.gates32){
  if(cosmeticCityDue45(c,x,z,t,perfTier42())){const d=Math.sqrt(S);districtTick32(c,t,d);openShops32(c,d);cityPerf42.decorTicks45++}
  else cityPerf42.decorSkipped45++
 }
 for(let r of c.signals){
 const f=phase21(r.id,r.e)
 if(r.displayPhase42!==f){r.displayPhase42=f;r.lens.position.y=r.y+4.68+.61*(f-1);r.lens.material=lenses28[f]}
 }
 if(!cityPeople||!peopleNear42(c.peopleBounds42,x,z)){
  if(c.peopleShown42)for(const a of c.people){a.o.visible=false;if(a.companion45)a.companion45.visible=false}
  c.peopleShown42=false;cityPerf42.actorGroupsSkipped++;continue
 }
 c.peopleShown42=true
 for(let a of c.people){
 const o=a.o,px=a.x-x,pz=a.z-z,limit=a.style>7?147:108
 cityPerf42.actorChecks++
 o.visible=!(eco&&a.style>7)&&px*px+pz*pz<limit*limit
 if(!o.visible){if(a.companion45)a.companion45.visible=false;continue}
 if(a.id!=null){
 const f=(tr.clock+a.id*3)%28
 if(a.style===4){
 if(direct32(a,t))continue
 const hold=f>=24||f>=9&&f<12||f>=21
 o.rotation.y=f<12?pi:pi/2;o.children[4].rotation.z=hold?1.71:.73+.44*sin(t*.006);o.children[3].rotation.x=hold?-1.67:-.43-.39*cos(t*.006)
 }else{
 walking45(a,t)
 }
 }else if(a.style===6||a.style===7)moveAnimal36(a,o,a.style===6,tr.clock)
 }
 }
}
function driver28(a,i,e,id,d,v){
 if(e.rank==null)return v
 if(e.deck29)return min(v,12.5)
 if(e.narrow)v=min(v,6.75)
 if(school28()&&schoolZone28(a.x,a.z))v=min(v,a.school28?3.7:5.4)
 if(e.i%23===1&&e.l>119&&abs(a.u-.5)*e.l<33)v=min(v,4.1)
 if(rush9()&&e.rank>1&&d<120)v*=.81
 if(state.city28!==false&&signal28.has(id)){
 const f=(tr.clock+id*3)%28
 if(f>=23.45&&d>13.3)v=min(v,max(0,d-19))
 }
 if(a.k===1&&rush9()&&lotAt28.has(id)&&d<86)v=min(v,6.1)
 return v
}

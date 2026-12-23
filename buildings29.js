// Mapped shells use the same signed footprint coordinates for walls and contact.
// Facade panels are generated once and shared across streamed neighbourhoods.
let faces29=null
function facadeBook29(refresh=false){
 if(faces29&&!refresh)return faces29
 const atlas=document.createElement('canvas'),lit=document.createElement('canvas')
 atlas.width=lit.width=2048;atlas.height=lit.height=1536
 const c=atlas.getContext('2d'),lights=lit.getContext('2d')
 lights.fillStyle='#000';lights.fillRect(0,0,2048,1536)
 const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
 const plaster=['#a26950','#dfd4bc','#ce998c','#dfb963','#aaaca9','#97b4a8','#9caebf','#cc926b']
 const shutters=['#405461','#576867','#8e5a43','#495b60','#748690','#708075','#3c5559','#8a8678']
 const boards=['औषधि पसल','खाजा घर','चिया चौतारी','किराना स्टोर','मोबाइल सेवा','नेपाली भान्सा','फ्रेस हाउस','मोटर पार्ट्स']
 let rng=819;const random=()=>{rng=rng*16807%2147483647;return rng/2147483647}
 for(let row=0;row<8;row++)for(let a=0;a<8;a++){
 c.save();lights.save();c.translate(a*256,row*128);lights.translate(a*256,row*128)
 c.beginPath();c.rect(0,0,256,128);c.clip()
 const frame=a===0?'#482a1d':'#423c37'
 rect(0,0,256,128,plaster[a])
 if(a===0||row===4&&a%4===0){
 for(let y=0;y<128;y+=4)for(let x=-(y%8?6:0);x<256;x+=12){
 rect(x,y,11,3,'rgba(87,34,15,'+(.12+random()*.36)+')')
 }
 }
 const photo=walls30[a===0?0:1]
 if(photo?.naturalWidth){
  c.save();c.globalAlpha=a===0?.91:.18+(row===4?.27:.03)
  c.drawImage(photo,0,((a+row)%3)*215,1024,512,0,0,256,128)
  c.restore()
 }
 for(let n=0;n<90;n++)rect(random()*256,random()*105,.4+random()*3,8+random()*30,'rgba(90,62,43,.032)')
 const glass=(x,y,w,h,k)=>{
 rect(x-3,y-3,w+6,h+7,'rgba(50,39,30,.48)')
 rect(x-1,y-1,w+2,h+2,frame)
 let g=c.createLinearGradient(x,y,x+w*.23,y+h);g.addColorStop(0,'#192633');g.addColorStop(.43,random()>.49?'#536171':'#41505d');g.addColorStop(1,'#243039')
 rect(x+3,y+3,w-6,h-6,g)
 for(let j=4;j<w-7;j+=12){
 const roof=y+h*(.32+random()*.34)
 rect(x+j,roof,min(12,w-4-j),y+h-4-roof,'#121e274d')
 if(j%3)rect(x+j+2,roof+1,1.2,3.8,'#adb9c145')
 }
 rect(x+3,y+3,w-6,6,'#080d1744')
 rect(x+3,y+4,1.2,h-8,'#b1ccdf90')
 rect(x+3,y+h-5,w-6,1,'#abc3c584')
 if(k%3===0){
 rect(x+5,y+4,w*.29,h-8,'#aa9886')
 for(let j=6;j<w*.31;j+=5)rect(x+j,y+5,1.2,h-10,'#806f60')
 }
 if(random()>.72){lights.fillStyle=random()>.5?'#ffb963':'#ffdda4';lights.fillRect(x+5,y+5,w-10,h-10)}
 for(let n=1;n<k;n++)rect(x+n*w/k-1,y,2.5,h,frame)
 rect(x,y+h*.3,w,2.4,frame);rect(x-5,y+h+1,w+10,4,'#d9cfb9');rect(x-4,y+h+5,w+8,2,'#605548')
 }
 if(row===0||row===1||row===2){
 if(row===1){glass(21,21,76,91,3);glass(125,21,103,69,4)}
 else if(row===2){glass(12,20,232,75,8);rect(0,12,256,6,'#d6caba')}
 else{glass(19,22,72,70,3);glass(144,22,83,70,3)}
 if(row===1){
 rect(0,88,256,4,'#252c2c');rect(0,108,256,2,'#2b312c')
 for(let x=8;x<256;x+=11)rect(x,89,1.8,28,'#282e2b')
 }
 }else if(row===3||row===6){
 rect(9,31,238,95,'#2a2926')
 for(let j=0;j<2;j++){
 let x=14+j*120
 if(row===6&&j===0){glass(x,37,106,84,3);rect(x+64,38,3,81,'#c7c6b8');continue}
 rect(x,34,108,87,shutters[(a+j)%8])
 for(let y=34;y<121;y+=4){rect(x,y,108,1.5,'#0003');rect(x,y+2,108,1,'#fff2')}
 rect(x+46,114,12,4,'#242121')
 }
 rect(4,2,248,32,['#36535e','#a0362a','#286054','#244678'][a%4])
 c.textAlign='center';c.font='bold 22px sans-serif';c.fillStyle='#fff5d9';c.fillText(boards[a],128,26,220)
 }else if(row===4){if(a%2)glass(101,31,44,49,2);else for(let j=0;j<5;j++)rect(142+j*8,21,4,11,'#564637')}
 else if(row===5){glass(18,31,62,54,2);rect(130,16,76,106,frame);rect(136,20,64,98,'#5c4438');rect(167,20,2,98,'#37271b');rect(156,71,5,5,'#c3a77e')}
 else{rect(0,0,256,128,['#97938b','#928f8a','#b65b46','#457392','#87969b','#c2bcb0','#698586','#985a42'][a]);for(let j=0;j<256;j+=6)rect(j,0,1,128,'#16232922')}
 if(row<7){
 const shade=c.createLinearGradient(0,0,0,33);shade.addColorStop(0,'#190e075e');shade.addColorStop(1,'#100f0b00');rect(0,0,256,33,shade)
 rect(0,116,256,11,'#5346384f');rect(0,116,256,5,'#ded4c2');rect(0,121,256,2,'#564e45')
 }
 c.restore();lights.restore()
 }
 // Use the original Yatra Nepal shop art in separate upper and ground-floor panels.
 const street=shops18.image
 if(!street?.width&&!faces29){
  let tries=0;const wait=()=>{if(shops18.image?.width){if(faces29)facadeBook29(true)}else if(++tries<12)setTimeout(wait,350)}
  setTimeout(wait,190)
 }
 for(let a=0;a<8;a++)for(let row=8;row<12;row++){
  const X=a*256,Y=row*128,shop=row===8||row===11,v=row===9||row===8?a%4:(a+1)%4
  if(!street?.width){c.drawImage(atlas,X,shop?384:128,256,128,X,Y,256,128);continue}
  const w=street.width/2,h=street.height/2
  c.save()
  if(!shop&&a>=4){c.translate(X+256,0);c.scale(-1,1);c.translate(-X,0)}
  c.drawImage(street,(v%2)*w+2,Math.floor(v/2)*h+h*(shop?.49:.008),w-4,h*(shop?.5:.48),X,Y,256,128)
  c.restore()
  if(a>=4)rect(X,Y,256,128,['#6d422734','#364f6231','#94514c31','#3f675933'][a%4])
  if(shop&&row===11){
   rect(X+5,Y+2,246,26,['#155850','#864838','#243856','#354459'][a%4])
   rect(X+9,Y+25,238,1,'#cfb588')
   c.font='bold 18px sans-serif';c.fillStyle='#ffefd1';c.textAlign='center'
   c.fillText(['चिया चौतारी','किराना स्टोर','खाजा घर','अटो सर्भिस','चिया र नास्ता','तरकारी पसल','मःमः घर','मोटर पार्ट्स'][a],X+128,Y+21,218)
  }
  if(shop&&v!==3){
   lights.fillStyle='#975621';lights.fillRect(X+29,Y+42,60,71)
   lights.fillStyle='#ffcf71';lights.fillRect(X+35,Y+40,56,3)
  }else if(!shop&&a%3!==2){
   lights.fillStyle='#cb8742';lights.fillRect(X+105,Y+26,24,37)
  }
 }
 // Photograph strips on commercial and residential upper floors. Keep Nepal shop boards below.
 if(typeof walls32!=='undefined')for(const a of [1,2,4,5,6,7])for(const row of [0,1,2,9,10]){
  const im=walls32[(row+a)%3],x=a*256,y=row*128
  if(!im.naturalWidth||(row+a)%4===1)continue
  c.drawImage(im,0,((a+row)%4)*192,768,192,x,y,256,128)
  rect(x,y,256,128,['#82432516','#54607120','#53352122'][a%3])
  rect(x,y,256,6,'#27171140');rect(x,y+126,256,2,'#41332470')
  lights.fillStyle='#000';lights.fillRect(x,y,256,128)
 }
 const data=c.getImageData(0,0,2048,1536)
 for(let i=0;i<data.data.length;i+=4){const f=(random()-.5)*14;data.data[i]+=f;data.data[i+1]+=f;data.data[i+2]+=f}
 c.putImageData(data,0,0)
 if(faces29){
 faces29.map.image=atlas;faces29.map.needsUpdate=true
 faces29.emissiveMap.image=lit;faces29.emissiveMap.needsUpdate=true
 return faces29
 }
 const image=new T.CanvasTexture(atlas),emit=new T.CanvasTexture(lit)
 image.colorSpace=T.SRGBColorSpace;image.anisotropy=4
 faces29=new T.MeshLambertMaterial({map:image,emissiveMap:emit,emissive:0xffd7a0,emissiveIntensity:0,side:T.DoubleSide,vertexColors:true});if(typeof realismFacade51==="function")realismFacade51(faces29)
 return faces29
}
function buildLots29(c,raw){
 if(!raw)return
 const data=atob(raw),get=i=>data.charCodeAt(i),baseX=c.i*200,baseZ=c.j*200
 const coord=[],uv=[],idx=[],shade=[],far=[],landmarks=[...poi28.entries()]
 let roofs=0,featured=0
 function panel(a,b,d,e,style,num,tint=1){
 const u=(num+.015)/8,v=1-(style+.02)/12,w=.121,h=.08,k=coord.length/3
 coord.push(...a,...b,...d,...e);uv.push(u+w,v-h,u,v-h,u,v,u+w,v)
 for(let i=0;i<4;i++){
 const v=tint*(style===7?1:i<2?(style===4?.71:.89):.98)
 shade.push(v,v,v)
 }
 idx.push(k,k+2,k+1,k,k+3,k+2)
 }
 for(let p=0;p<data.length;){
 const x=baseX+get(p++),z=baseZ+get(p++),H=(get(p++)+256*get(p++))*.1,floors=get(p++),flags=get(p++),n=get(p++)
 const role=flags&7,tone=(flags>>3)&7,pitch=(flags&64)>0,seed=Math.abs(x*31+z*43)%11791
 const ps=[];let w=0,d=0
 for(let j=0;j<n;j++){let a=get(p++)-128,b=get(p++)-128;ps.push([x+a,z+b]);w=max(w,abs(a));d=max(d,abs(b))}
 if(landmarks.some(([i,[u,v]])=>abs(u-x)<w+([172,202].includes(i)?26:i===15||i===7?20:14)&&abs(v-z)<d+(i===7?20:14)))continue
 if(c.blocks.some(g=>g.special29&&abs(g.x-x)<w+g.w+.6&&abs(g.z-z)<d+g.d+.6))continue
 // Reserve the Kalanki ramp, retaining walls and portal shoulders before emitting walls or contact shapes.
 const kalanki=decks29[1], radius=Math.hypot(w,d)
 if(kalanki && atDeck29(x,z)?.n===1){
  const approach=project29(kalanki,x,z)
  if(approach.s>=kalanki.start-radius && approach.s<=kalanki.end+radius && approach.d<=10.5+radius)continue
 }
 const levels=ps.map(a=>ground8(...a))
 // Sample internally and halfway along long edges, too. A sloping block sits on a level plinth.
 if(w+d>10){levels.push(ground8(x,z));for(let j=0;j<n;j++){let r=ps[j],s=ps[(j+1)%n];levels.push(ground8((r[0]+s[0])*.5,(r[1]+s[1])*.5))}}
 const top=max(...levels)+H,bottom=min(...levels)-.63
 const roleColor=role===1?1:role===2?6:tone
 const detailed=featured<(state.eco?3:14)&&n<=8&&H<27
 const nearHeritage=[36,120,155,158].some(j=>{
 const l=lots[first27+j];return dist8(x,z,l.x,l.z)<(short30?151:455)
 })
 const oldTownRoof=typeof heritageRoof43==='function'&&heritageRoof43(nearHeritage,role,seed,n,H,w,d);
 const retail=role===4||role===5||role===0&&seed%7<3
 const storefront=retail&&seed%5!==0
 const theme=nearHeritage?0:roleColor
 const weathered=role===0&&(nearHeritage||seed%6<2)
 if(!state.eco&&n<=8)plinth30(ps)
 let row=role===3?2:role===1||role===2?0:seed%3
 for(let j=0;j<n;j++){
 const A=ps[j],B=ps[(j+1)%n],length=dist8(...A,...B),front=j===n-1
 if(length<.2)continue
 const face=front||length>7.2&&(seed%3||j%2===0),step=H/floors,num=length>14?min(3,Math.round(length/8)):1
 const base31=coord.length/3
 const last31=base31+4*(num*floors-1)
 far.push(base31,last31+2,last31+1-4*(floors-1),base31,base31+4*(floors-1)+3,last31+2)
 const pointAt=(f,h)=>[A[0]+(B[0]-A[0])*f,h,A[1]+(B[1]-A[1])*f]
 for(let k=0;k<num;k++){
 for(let floor=0;floor<floors;floor++){
 const y=floor?top-(floors-floor)*step:bottom,Y=top-(floors-floor-1)*step
 let style=length<2.9?4:floor===0?(front?(role===4||role===5?seed%2?6:3:role===3?2:5):4):face?row:4
 if(length>3.7&&front){
  if(!floor&&storefront)style=seed%3===0?8:11
  if(floor&&(weathered||storefront&&seed%4))style=seed%2?9:10
 }else if(length>7&&floor&&face&&weathered)style=9
 else if(!floor&&length>5.8&&style===4&&seed%4!==1)style=(storefront&&length<15)?3:5
 const paint=style>=8?(nearHeritage&&!retail?(style===9?0:3):(theme+seed%5)%8):theme
 panel(pointAt(k/num,y),pointAt((k+1)/num,y),pointAt((k+1)/num,Y),pointAt(k/num,Y),style,paint,.91+.023*(seed%8))
 }
 }
 if(detailed&&!pitch&&!oldTownRoof&&length>=2.5&&length<26&&!state.eco){
 const a=Math.atan2(A[1]-B[1],B[0]-A[0])
 const u=(A[0]+B[0])/2,v=(A[1]+B[1])/2
 if(!front)box(nearHeritage?0x634636:0xc5b8a4,u,top+.066,v,length+.15,.195,.205,0,a)
 if(!front&&j===0&&floors>=2)box(0x8a8b86,A[0]+.23*cos(a)+.085*sin(a),top-H/2,A[1]-.23*sin(a)+.085*cos(a),.13,H,.139,0,a)
 }
 if(detailed&&front&&length>3.3&&length<19){
 const angle=Math.atan2(A[1]-B[1],B[0]-A[0]),ex=(B[1]-A[1])/length,ez=(A[0]-B[0])/length
 const ledge=(y,over,dep,h,col)=>box(col,(A[0]+B[0])*.5+ex*over,y,(A[1]+B[1])*.5+ez*over,length*.98,h,dep,0,angle)
 const step=H/floors
 ledge(top+.11,.1,.31,.3,0xf0e3c6)
 const X=(A[0]+B[0])/2,Z=(A[1]+B[1])/2
 const frontPart=(col,u,h,v,l,th,d,tilt=0)=>box(col,X+u*cos(angle)+ex*v,h,Z-u*sin(angle)+ez*v,l,th,d,0,angle,tilt)
 if(!state.eco)facade31(c,frontPart,X,Z,ex,ez,angle,length,top-H,step,storefront,nearHeritage,seed,H)
 if(nearHeritage&&typeof heritageFront43==='function')heritageFront43(c,frontPart,length,top-H,step,floors,storefront,seed);
 if(typeof storefront38==='function')storefront38(c,X,Z,ex,ez,angle,length,top-H,step,storefront,nearHeritage,seed)
 if(!state.eco&&typeof facadeExtra52==='function')facadeExtra52(frontPart,length,top-H,step,floors,storefront,seed,nearHeritage);
 const paint=nearHeritage?0x593020:seed%2?0xd8c6ab:0xa9a89e
 const rail=nearHeritage?0x46291d:0x373e41
 if(storefront&&step>2.4){
  const canopy=[0x8c352b,0x235450,0x395368,0xa58159,0x67624a][seed%5]
  const y=top-H+step-.81
  frontPart(canopy,0,y-.075,.59,length*.993,.075,1.22,.14)
  frontPart(canopy,0,y-.23,1.18,length*.99,.23,.045)
  frontPart(0xd6bb8a,0,y-.29,1.209,length*.98,.034,.033)
  for(const side of [-1,1])frontPart(0x756555,side*length*.454,y+.06,.48,.052,.078,1.18,.33)
  frontPart(0x87796e,0,top-H+.103,.32,length,.17,.7)
 }
 for(let a=1;a<min(5,floors);a++){
 const y=top-step*a
 const balcony=!nearHeritage&&(row===1||storefront||weathered)&&!state.eco&&a<=3
 ledge(y,balcony?.46:.16,balcony?1:.37,.162,paint)
 if(balcony){
  ledge(y+.94,.899,.05,.067,rail)
  ledge(y+.26,.899,.043,.044,rail)
  for(const q of [-.468,-.245,0,.245,.468])frontPart(rail,q*length,y+.52,.897,.047,.86,.056)
  if(seed%3===0&&a===1){
   frontPart(0x9b5336,.32*length,y+.262,.548,1.15,.342,.428)
   for(let t=-2;t<=2;t++)part(rock,t%2?0x465f33:0x5f7635,X+.54*ex+(.32*length+t*.23)*cos(angle),y+.51+.04*t,Z+.54*ez-(.32*length+t*.23)*sin(angle),.39,.34,.35)
  }
 }else if(!state.eco&&a===1&&seed%3===2){
  frontPart(0xc2bcb1,-length*.28,y+.59,.29,1.01,.62,.47)
  frontPart(0x595b57,-length*.28,y+.59,.534,.79,.48,.026)
  for(let j=-2;j<=2;j++)frontPart(0x93948c,-length*.28,y+.59+.074*j,.561,.82,.025,.019)
 }
 }
 featured++
 }
 }
 // Triangulate irregular roofs as polygons. Preserve courtyards and recessed corners.
 const triangles=n===4&&ps.every(([X,Z],j)=>{
 const [u,v]=ps[(j+1)%4],[a,b]=ps[(j+2)%4];return (u-X)*(b-v)-(v-Z)*(a-u)>=0
 })?[[0,1,2],[0,2,3]]:T.ShapeUtils.triangulateShape(ps.map(a=>new T.Vector2(...a)),[])
 const roof31=idx.length
 const hip=(pitch||oldTownRoof)&&n===4&&triangles.length===2,finish=hip?2+(seed%3):seed%2
 if(hip){
 for(let j=0;j<n;j++){
 const a=ps[j],b=ps[(j+1)%n],tip=[x,top+min(3.45,.42*min(w,d)),z]
 panel([a[0],top,a[1]],[b[0],top,b[1]],tip,tip,7,finish)
 }
 }else{
 const k=coord.length/3
 for(let [u,v] of ps){
 coord.push(u,top,v);uv.push((finish+.5+.46*(u-x)/max(w,1))/8,(4.5+.46*(v-z)/max(d,1))/12);shade.push(1,1,1)
 }
 for(let [a,b,z] of triangles)idx.push(k+a,k+z,k+b)
 if(n===4&&roofs<7&&floors>=2&&w>3&&d>3&&seed%3!==1){
 if(seed%2)box(0x978776,x,top+.86,z,2.67,1.76,2.79)
 if(!state.eco){
  const y=top+(seed%2?1.75:0)
  for(let gap of [.19,.54,1.1,1.38])part(cyl,0x373b3d,x,y+gap,z,1.599,.062,1.599)
  if(seed%3===2)box(0x3b5866,x+2.38,top+.67,z,1.74,.132,2.45,0,.25,.29)
 }
 part(cyl,0x20272d,x,top+.83+(seed%2?1.75:0),z,1.56,1.69,1.56)
 part(cyl,0x383c3c,x,top+1.61+(seed%2?1.75:0),z,1.63,.18,1.63)
 roofs++
 }
 }
 for(let j=roof31;j<idx.length;j++)far.push(idx[j])
 c.blocks.push({x,z,w,d,poly29:ps})
 }
 if(!coord.length)return
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(coord,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.setAttribute('color',new T.Float32BufferAttribute(shade,3))
 geo.setIndex(idx);geo.computeVertexNormals();geo.computeBoundingSphere()
 const mesh=new T.Mesh(geo,facadeBook29())
 mesh.castShadow=mesh.receiveShadow=true;pack13(mesh);c.g.add(mesh)
 c.houses29=mesh;far31(c,mesh,far);textureQuality31()
}
function blockVisible29(b){
 if(!b.cell29?.visible)return false
 if(b.actor29&&(!b.actor29.visible||state.city28===false||state.eco))return false
 return true
}
function hitShape29(b,x,z,r,push){
 if(b.radius29){
 const d=Math.hypot(x-b.x,z-b.z)
 if(d>0&&d<r+b.radius29)push((x-b.x)/d,(z-b.z)/d,r+b.radius29-d)
 return
 }
 if(b.poly29){
 const q=b.poly29
 let minD=Infinity,a=0,u=0
 for(let i=0,j=q.length-1;i<q.length;j=i++){
 let [px,pz]=q[j],[vx,vz]=q[i];vx-=px;vz-=pz
 const t=clamp(((x-px)*vx+(z-pz)*vz)/(vx*vx+vz*vz||1),0,1)
 const A=x-px-t*vx,B=z-pz-t*vz,L=A*A+B*B
 if(L<minD){minD=L;a=A;u=B}
 }
 if(minD<r*r&&minD>1e-10){
 const m=sqrt(minD);push(a/m,u/m,r-m)
 }
 }else{
 const a=x-clamp(x,b.x-b.w,b.x+b.w),u=z-clamp(z,b.z-b.d,b.z+b.d),L=Math.hypot(a,u)
 if(L>0&&L<r)push(a/L,u/L,r-L)
 }
}
function parked29(c,o,t,x,z,yaw){
 const q=variantSpecs[t-10],a=cos(yaw),b=sin(yaw),w=q.w*.49,d=q.l*.485
 const poly29=[[-w,-d],[w,-d],[w,d],[-w,d]].map(([u,v])=>[x+u*a+v*b,z+v*a-u*b])
 const model=t-10,mass=typeof mass13!=='undefined'?mass13[model]?.[0]:undefined
 // Parked vehicles retain their starting position and a simulated parking-brake grip.
 const park39={originX:x,originZ:z,vx:0,vz:0,last:-Infinity,
  mass:mass||Math.max(1200,q.l*q.w*205),brake: .81+(model%5)*.045,cell:c}
 c.blocks.push({x,z,w:w*abs(a)+d*abs(b),d:w*abs(b)+d*abs(a),actor29:o,poly29,park39})
}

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

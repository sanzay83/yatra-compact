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

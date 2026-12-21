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

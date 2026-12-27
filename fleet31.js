// Body-level details follow each wheel set, wheelbase and body style.
const palettes31=[['Factory'],['Sajha green',0x207158,0xf5cf57],['Himal blue',0x1b447d,0xa9e1dd],['Sindoor',0x9f3228,0xffbf38],['Quarry white',0xe2e4e1,0xf09b29]]
const tunes31=['Model tune','Hill call','Mela','Night road','Twin air']
function livery31(){
 const id=modelID(),w=state.wraps[id]
 grid(L('Paint & trim','रङ र सजावट'),modelName(id)+' · '+role24[id]+'<br>'+L('Colours are saved for this vehicle.','यो रङ यही सवारीमा रहन्छ।'),[
 ['Body · '+palettes31[w.scheme31||0][0],'kit31(0)'],['Trim · '+['Standard','Pinstripe','Diamonds','Roof markers'][w.trim31||0],'kit31(1)'],
 ['Truck horn · '+tunes31[state.music31||0],"setting31('music31',5,livery31)"],
 ['Preview horn','preview31()'],['Custom colour','paint17()'],['Vehicle studio','studio11()'],['View in garage','closePanel()'],['Back','centre31()']])
}
function kit31(kind){
 const a=state.wraps[modelID()]
 if(kind)a.trim31=((a.trim31||0)+1)%4
 else{
  a.scheme31=((a.scheme31||0)+1)%palettes31.length
  const [,body,stripe]=palettes31[a.scheme31]
  if(body!=null){a.rgb17=body;a.stripe17=stripe}else{delete a.rgb17;delete a.stripe17;delete a.color}
 }
 refresh();save();livery31()
}
function preview31(){
 if(!state.audio)return notice(L('Enable sound in the garage','ग्यारेजमा ध्वनि खोल्नुहोस्'))
 initSound()
 if(state.music31===4)airHorn19();else music23()
}
const horns31=[null,[0,3,5,7,5,8,7,3,0],[7,7,9,12,9,7,5,4,7],[12,9,7,5,7,8,7,3,5]]
function frameKit31(r,s,axles){
 const {truck,bus,van,w,h,d,f,belt,top,custom,accent}=s,id=modelID(),metal=0x8c9594,ink=0x242726,trim=custom.trim31||0
 const zone=id===3?1.55:truck?min(2.19,d*1.2):bus?2*d-.69:d*1.04,edge=id===3?f+2.21:truck?f+.31+zone*.5:0
 for(const b of [-1,1]){
  const side=(col,y,z,W,H,D,p=0,a=0)=>box(col,b*(w+p),y,z,W,H,D,0,0,a)
  const seam=bus?.93:truck?1.24:van?.76:.49
  side(ink,seam,edge,.026,.038,zone,.026)
  for(let j=0;j<(bus?5:truck?1:2);j++){
   const p=edge+(j/(bus?5:truck?1:2)-.5)*zone
   side(ink,seam+.176,p,.024,.362,.019,.032)
   side(metal,seam+.27,p+.146,.041,.036,.139,.052)
  }
  if(trim===1||trim===2){
   for(let j=0;j<2;j++)side(j?0xffe8ae:accent,seam+.104+j*.065,edge,.028,j?.019:.09,zone,.052)
   if(trim===2)for(let p=edge-.43*zone;p<edge+.44*zone;p+=.36)side(0xf7be43,seam+.108,p,.026,.109,.109,.076,pi/4)
  }
  if(bus||truck){
   if(ref25(id))continue
   const p=f+.61,Y=top-.81
   line16(ink,[b*(w-.13),Y+.37,p+.26],[b*(w+.235),Y+.31,p-.14],.052)
   side(ink,Y-.133,p-.136,.236,.359,.097,.233)
   side(0x94a4ac,Y-.134,p-.075,.208,.322,.04,.233)
   side(ink,Y-.434,p-.135,.227,.172,.11,.233)
   side(0x708691,Y-.43,p-.077,.203,.146,.038,.233)
   for(let [Z,R] of axles){
    for(let j of [-1,1])side(0x373932,R+.042,Z+j*R*.69,.132,.13,R*.73,-.283)
    side(0x292b29,R*.87,Z+R*1.21,.37,R*1.17,.042,-.18)
    side(0xd0b583,R*.4,Z+R*1.22,.366,.039,.047,-.18)
   }
  }else{
   side(0x303235,belt-.023,f+1.21,.213,.121,.213,.116)
   side(0x81939a,belt-.018,f+1.322,.169,.094,.024,.117)
  }
 }
 if(truck){
  for(let j of [-1,1]){
   part(cyl,metal,j*(w-.324),.75,.21,.412,1.19,.412,0,0,pi/2)
   for(let k of [-1,1])part(cyl,ink,j*(w-.324),.75,.21+k*.4,.442,.062,.442,0,0,pi/2)
  }
 }
 if(![8,13,23].includes(id)){
  const r0=truck?.119:bus?.105:.071
  part(cyl,metal,w*.68,.328,d-.068,r0,.536,r0,0,0,pi/2)
  part(cyl,0x161617,w*.68,.328,d+.211,r0*.81,.02,r0*.81,0,0,pi/2)
 }
 if(trim===3){
  const z=f+(id===3?2.37:truck||bus?.63:1.32)
  box(ink,0,top+.058,z,w*1.63,.071,.11)
  for(let j=-3;j<=3;j++)box(j%2?0xffb32b:0xffefb1,j*w*.24,top+.149,z,.165,.115,.147)
 }
 mesh16(r.parts,'chrome12')
 if(generating24)return
 for(const {wheel,a,R} of r.rollers){
  for(let j=0;j<12;j++){
   const p=j*pi/6
   box(0x131719,a*.108,R*.88*cos(p),R*.88*sin(p),.028,R*.077,R*.131,0,0,p+.14)
  }
  mesh16(wheel)
 }
 for(const side of [-1,1])for(let j=0;j<35;j++){
  const v=(j*73%101)*.01,z=f+.21+v*(d*2-.42)
  const lift=truck?.63:bus?.39:.31
  box(0x715036,side*(w+.061),lift+.14+sin(j*7.9)*.073,z,.014,.096+.22*((j*11)%7)/7,d*.104,0,0,.13*sin(j))
 }
 r.soil31=mesh16(r.parts)
 r.soil31.material=new T.MeshLambertMaterial({color:0x916d4d,transparent:true,opacity:0,depthWrite:false})
 r.soil31.visible=r.soil31.castShadow=false
}
function dust31(r,active){
 if(!r.soil31)return
 const dirt=active?.mud13||0
 r.soil31.visible=dirt>.07
 r.soil31.material.opacity=min(.83,dirt*.94)
}
const instruments31=['LOCAL 12','TOUR 34','CARRIER','SK TIPPER','TANKER','TRACTOR','PICKUP','SLEEPER','CITY EV','SCHOOL','PARCEL','METER','CITY MINI','CAB EV','SHUTTLE','MINI BUS','4WD','FARM','NIGHT','SITE','MEDIC','SCHOOL VAN','HAULER','E-MICRO']
function dial31(c,accent){
 const id=modelID(),electric=[8,13,23].includes(id),truck=freight9(),taxi=taxi22(id)
 const style=truck?'#f2bd74':electric?'#78ecd8':taxi?'#ffe28a':accent
 c.save()
 c.textAlign='center';c.textBaseline='middle';c.fillStyle='#121b21';c.fillRect(267,2,266,23)
 c.fillStyle=style;c.font='bold 19px sans-serif';c.fillText(instruments31[id],400,14)
 c.fillStyle='#111b21';c.fillRect(264,192,272,43);c.fillStyle=style;c.font='bold 21px monospace'
 const kg=Math.round((tr.mass13||mass13[id][0])/10)/100
 let msg=truck?kg.toFixed(2)+'t   '+Math.round(tr.air)+'% AIR':taxi?tr.contract?.taxi21?'NPR '+tr.contract.gross:'FOR HIRE':electric?Math.round(tr.fuel)+'%   '+(tr.acc13<-.2?'REGEN':'DRIVE'):passengers24(tr)+' / '+car().load+'  SEATS'
 if(tr.temp>103||tr.failed)msg=tr.failed?'SERVICE':Math.round(tr.temp)+'°C  HOT'
 c.fillText(msg,400,211,251)
 if(truck){
  c.strokeStyle='#302f29';c.lineWidth=4;c.strokeRect(270,1,260,269)
  for(const b of [-1,1])for(let j=0;j<13;j++){
   c.fillStyle=j<tr.air*.13?(j<4?'#fa734d':style):'#2d3739'
   c.fillRect(b<0?253:538,204-j*12,9,9)
  }
 }
 if(taxi){
  c.fillStyle='#151b19';c.fillRect(560,110,202,58)
  c.fillStyle=style;c.font='bold 29px monospace';c.fillText(tr.loaded?'HIRED':'TAXI',661,137)
 }
 c.restore()
}
// The compressor or inverter is mixed through the same master gain as the engine.
const voices31=[.93,1.04,.81,.96,.76,.72,1.31,.97,1.25,1.16,1.21,1.39,1.46,1.52,.99,1.11,1.24,.87,.84,.73,1.28,1.34,.69,1.42]
function motor31(p,t,rate,work){
 if(!p.o31){
  p.o31=ctx.createOscillator();p.vol31=ctx.createGain();p.vol31.gain.value=0
  p.o31.connect(p.vol31);p.vol31.connect(gain);p.o31.start()
 }
 const id=modelID(),ev=[8,13,23].includes(id),f=voices31[id]??[1.48,1.60,1.72][id-24]??1
 if(p.id31!==id){p.o31.type=ev?'sine':freight9()?'triangle':'sine';p.id31=id}
 const hz=ev?(143+abs(tr.v)*22)*f:max(23,rate*(freight9()?.5:1.5)*f)*(1+.005*sin(t*19))
 p.o31.frequency.setTargetAtTime(hz,t,.061)
 p.vol31.gain.setTargetAtTime((cam===1&&!windowDown?.46:.84)*(ev?.078:.126)*(.28+work+load26(tr)*.54),t,.054)
}

// Close-up finishes share an environment probe and use object-space variation.
// Low detail uses the original batched materials without any extra texture reads.
function finish33(m,cloth){
 m.customProgramCacheKey=()=>cloth?'canvas33':'enamel33'
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 body33;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n body33=position;')
  s.uniforms.pores33={value:grainMap}
  s.fragmentShader='uniform sampler2D pores33; varying vec3 body33;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec2 uv33=vec2(body33.z+body33.x*.69,body33.y+body33.x*.26);
    float grit33=texture2D(pores33,uv33*.076).r;
    float chip33=texture2D(pores33,uv33*.993).r;
    float dust33=(1.-smoothstep(.25,1.07,body33.y+grit33*.23))*.19;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.157,.127,.094),dust33*(.45+chip33));
    diffuseColor.rgb*=.966+.059*grit33+.016*chip33;
  `+(cloth?`
    float twill33=.5+.5*sin(body33.y*163.+grit33*3.)*sin(uv33.x*166.);
    float faded33=smoothstep(2.54,3.62,body33.y);
    diffuseColor.rgb*=.81+.2*grit33+.11*twill33;
    diffuseColor.rgb+=vec3(.03,.043,.055)*faded33*(chip33+.33);
  `:'')).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor=clamp(roughnessFactor+dust33+.071*grit33+.04*chip33,.06,1.);')
 }
 return m
}
function outfitting33(r,s,traffic){
 const {w,d,f,top,belt,truck,bus,van,i,accent}=s,id=modelID(),taxi=taxi22(id)
 const dark=0x232c30,rim=0xbec6c3,cream=0xf9e9c6,reflect=0xcf3922
 const decorated=id===2||id===22,heavy=truck||bus
 const tip=id===3
 const stripe=decorated?(id===22?0x274785:0x108662):accent
 // Rear body corners, rubber seals, visible hinge barrels and stepped lamp surrounds.
 for(const a of [-1,1]){
  const side=(col,h,z,H,L,X=.028,W=.036)=>box(col,a*(w+X),h,z,W,H,L)
  if(bus){
   const count=Math.ceil((2*d-2.56)/1.61),length=(2*d-2.56)/count
   for(let j=0;j<count;j++){
    const z=f+2.01+length*(j+.5)
    side(j%2?0xf4ecce:stripe,1.225,z,.038,length-.026,.043)
    side(0x1b232a,1.162,z,.015,length-.026,.044)
    side(0x90989c,1.096,z+.12,.037,.24,.056,.044)
    if(!traffic)for(const p of [-1,1])side(dark,1.096,z+.12+p*.104,.018,.017,.081,.018)
   }
   const tail=d+.071
   box(dark,a*(w-.195),1.018,tail,.187,1.1,.041)
   for(let j=0;j<5;j++){
    box([0x96261d,0xc13c31,0xfadca3,0xe77d18,0x992c24][j],a*(w-.195),.626+j*.193,tail+.032,.138,.161,.031)
    if(!traffic)box(0xefb584,a*(w-.184),.68+j*.193,tail+.048,.105,.011,.007)
   }
   box(rim,a*(w-.211),1.623,tail,.191,.041,.061)
   for(let j=0;j<4;j++)box(j%2?stripe:cream,a*(.22+j*.155),1.521,d+.098,.18,.052,.027,0,0,0)
   if([7,18,1].includes(id)){
    // Painted upper window cornice on long-distance coaches.
    side(0x141c23,top-.18,.09,.102,d*2-.86,-.029,.058)
    side(stripe,top-.157,.09,.036,d*2-.89,.003,.027)
   }
  }else if(truck){
   const bumper=d+.168
   box(0x303537,a*.68,.45,bumper,.84,.157,.078)
   for(let j=0;j<5;j++)box(j%2?cream:reflect,a*(.359+j*.141),.45,bumper+.045,.126,.079,.015)
   if(decorated){
    const lo=f+2.68,len=d-lo-.109,bays=id===22?8:7
    const paints=[0xffcb40,0x0964b1,0xd44a29,0x109162]
    for(let j=0;j<bays;j++){
     const center=lo+len*(j+.5)/bays
     for(const h of [1.322,2.326]){
      side(0xf1cc72,h,center,.026,len/bays-.122,.003)
      side(dark,h-.036,center,.021,len/bays-.123,.004)
     }
     side(paints[(j+id)%4],1.903,center,.181,.181,.012,.029)
     if(!traffic){
      box(cream,a*(w+.032),1.903,center,.018,.094,.094,0,0,pi/4)
      line16(0xb79b69,[a*(w+.074),1.21,center-len/bays*.49],[a*(w+.149),2.576,center],.018)
      line16(0xad9567,[a*(w+.149),2.576,center],[a*(w+.074),1.21,center+len/bays*.49],.018)
     }
    }
    // Curved visor, raised grille fins and lower protective bar on regional freight cabs.
    for(let j=0;j<8;j++)box([0xcc4032,0xffba59,0x168770][Math.floor(j/3)],0,1.538-j*.081,f-.077,.848,.024,.021)
    box(0xa92e22,a*(w-.087),.643,f-.118,.136,.21,.102)
    for(let j=0;j<7;j++)box(paints[(j+id)%4],a*(.101+.137*j),2.932,f+.09,.122,.086,.081)
    if(!traffic){
     for(let j=0;j<5;j++)bead12(j%2?0xffb232:0xf4ebaf,a*(.162+.204*j),2.989,f+.069,.056,.054,.051)
     for(let j=0;j<4;j++)line16(j%2?0xedc15b:reflect,[a*(w-.213),.419,f-.124],[a*(w-.25+j*.035),.186,f-.139],.026)
    }
   }else if(tip){
    const x=a*.638
    box(0x909da1,x,1.211,f-.062,.034,.823,.035)
    for(let j=1;j<4;j++)box(0x9aa4a6,x*(1-j/4),1.211,f-.061,.008,.791,.011)
    for(let j=0;j<3;j++)side(0x656e71,1.465,f+2.47+j*.122,.156,.019,-.015,.034)
    for(let j=0;j<3;j++)box(0x565954,a*(.528+j*.15),.607,f-.205,.088,.046,.021)
    for(let j=0;j<6;j++)side(0x8b9798,1.276,f+3.41+j*.62,.036,.041,.061,.027)
   }else{
    for(let j=0;j<5;j++)side(0x384349,1.61-j*.044,f+1.927,.024,.39)
   }
  }else{
   const z=van?.209:.176
   side(0x28292b,belt-.104,z,.066,.262,.004)
   side(rim,belt-.098,z-.025,.035,.178,.033)
   if(van){
    side(0x344048,top-.144,.402,.029,d*1.36,-.064,.038)
    for(let j=0;j<3;j++)side(0x4e5c62,.81+j*.05,d-.352,.022,.26,.005,.022)
    box(0x273036,a*(w-.108),.974,d+.038,.123,.637,.061)
    for(let j=0;j<4;j++)box([reflect,cream,0xe48025,reflect][j],a*(w-.108),.75+j*.151,d+.083,.089,.122,.026)
   }
   if(taxi){
    box(dark,a*(w-.206),.45,d+.063,.23,.105,.043)
    box(reflect,a*(w-.206),.45,d+.085,.176,.069,.021)
   }
  }
  // Wheel-arch beading follows the actual axle centres.
  if(!traffic)for(const {a:sideA,z,R} of r.rollers){
   if(a!==sideA||truck&&z>0)continue
   const P=t=>[a*(w+.014),R+(R+.087)*sin(t),z+(R+.087)*cos(t)]
   for(let j=0;j<18;j++)line16(heavy?dark:0x4b5151,P(.048+j*.168),P(.048+(j+1)*.168),heavy?.036:.022)
  }
 }
 if(tip)for(const y of [.799,1.609])box(rim,0,y,f-.064,1.244,.033,.05)
 if(bus)for(let j=0;j<4;j++)box(0xc8ccbe,0,.736+.079*j,d+.097,min(1.49,w*1.31),.016,.017)
 mesh16(r.parts,'chrome12')
 if(typeof detailsVehicle52==='function')detailsVehicle52(r,s,traffic)
 if(typeof microbusExterior54==='function')microbusExterior54(r,s,traffic)
 if(typeof exterior58==='function')exterior58(r,s,traffic)
}
// Passenger side panels and the driver's instrument hood are integrated into the
// dashboard atlas. The moving gauges and all three video feeds stay independent.
function fascia33(c,id,trim,body,panel,grad,type,ix){
 const bus=state.k===1,haul=state.k===2&&heavy17(),taxi=taxi22(id),ev=[8,13,23].includes(id)
 const tan=[2,7,18,19,22].includes(id),accent=ev?'#61d6cc':trim
 c.save()
 if(heavy17()&&maps21.cabin.image?.width){
  const img=maps21.cabin.image
  c.save();c.globalAlpha=.38;c.globalCompositeOperation='soft-light'
  c.drawImage(img,0,img.height*.5,img.width,img.height*.5,0,0,2048,512);c.restore()
 }
 // Profiled surround, trim channels and paired stitches.
 const width=bus?634:haul?569:510,sy=bus?68:haul?81:49
 const leather=tan?['#b67c52','#633a25','#3b241e']:['#646d71',body,'#181d20']
 panel(52,sy,width,18,6,grad(sy,18,...leather))
 for(let h of [sy+3,sy+14]){
  c.strokeStyle='#e2d4b198';c.lineWidth=1.6;c.setLineDash([7,5])
  c.beginPath();c.moveTo(61,h);c.lineTo(48+width,h);c.stroke()
 }
 c.setLineDash([])
 if(bus||haul){
  const wood=tan?['#2d1812','#a4673a','#6c351e','#291713']:['#1b2122','#6c777a','#3d4647','#161c21']
  panel(38,105,618,44,7,grad(105,44,...wood))
  for(let j=0;j<19;j++){
   c.strokeStyle=j%2?'#f3e1ce20':'#0f0a0b58';c.lineWidth=.8;c.beginPath()
   c.moveTo(44,107+j*2);c.bezierCurveTo(150,105+j*2.5,370,105+j*1.6,650,107+j*2);c.stroke()
  }
  panel(38,147,618,3,1,accent)
  if(bus){
   const service=id===9?'SCHOOL':id===8?'ELECTRIC':id===7||id===18?'DELUXE':'EXPRESS'
   panel(674,42,453,117,12,grad(42,117,'#939994','#535761','#1b2229'))
   panel(682,50,437,100,7,grad(50,100,'#0c191a','#142d2d','#0b1113'))
   type(service,900,118,42,ev?'#83fce4':'#ffcc6a')
   for(const j of [-1,1])for(let k=0;k<4;k++)panel(894+j*185,68+k*18,9,6,2,k>1?'#81ceaa':'#de913f')
   // Yellow grab rail and stippled chrome base.
   panel(587,159,43,144,16,grad(159,144,'#777775','#252725','#151918'))
   panel(596,162,24,138,12,grad(162,138,'#e2aa43','#ffda69','#eb991c','#8e530c'))
   panel(599,167,3,131,1,'#ffefbc')
  }else{
   panel(669,29,382,137,9,grad(29,137,...wood))
   for(let j=0;j<2;j++){
    const x=681+205*j
    panel(x,40,149,111,15,grad(40,111,'#a0a295','#171b1b','#070808','#686e71'))
    for(let k=0;k<7;k++)panel(x+7,49+k*14,135,12,3,grad(49+k*14,12,'#818784','#2c3032','#131615'))
    panel(x+54,87,41,16,4,grad(87,16,'#c7cdcc','#494641','#34373b'))
   }
   panel(838,68,41,57,5,grad(68,57,'#cf6458','#9d2a27','#53151d'))
   type('△',858,108,29,'#fff9d6')
  }
 }else{
  panel(135,93,353,64,14,grad(93,64,'#81837c','#282d32','#0d1012'))
  panel(141,98,341,52,11,'#151a1a')
  type(taxi?'TAXI   /   NEPAL':ev?'ELECTRIC':id===20?'AMBULANCE':role24[id].toUpperCase(),312,134,23,accent)
 }
 const arc=haul?14:61
 const hw=heavy17()?283:243
 panel(ix-hw-17,4,hw*2+34,26,arc,grad(4,26,'#86847c','#22282b','#151a1d'))
 panel(ix-hw+6,9,hw*2-12,1.7,1,'#ead7adad')
 for(let j=-1;j<=1;j+=2){
  panel(ix+j*(hw+5)-7,41,13,154,5,grad(41,154,'#87837c','#242426','#413b36'))
  for(let h of [58,171]){
   panel(ix+j*(hw+5)-4,h,8,8,4,'#9a9d96')
   panel(ix+j*(hw+5)-3,h+3,6,2,1,'#121414')
  }
 }
 c.restore()
}
const tripFace33=texture23(512,160)
const computer33=plate21(panel21,new T.MeshBasicMaterial({map:tripFace33,toneMapped:false}))
let lastFace33=''
function cabDevice33(id,left,w,top){
 const haul=heavy17()&&state.k===2,bus=state.k===1,taxi=taxi22(id),ev=[8,13,23].includes(id)
 computer33.visible=!state.simple&&!state.eco&&innerWidth>=640
 if(!computer33.visible)return
 const r=tr
 const slope=Math.round(100*(isWorld()?grade8():roadGrade(r.s)))
 const role=haul?'GRADE':bus?'SEATS':taxi?(r.contract?.taxi21?'NPR':'TAXI'):ev?'CHARGE':'TRIP'
 const val=haul?(slope>0?'+':'')+slope+'%':bus?passengers24(r)+'/'+car().load:taxi?(r.contract?.taxi21?String(r.contract.gross):'FREE'):ev?Math.round(r.fuel)+'%':(abs(r.wheelDist||0)/1000).toFixed(1)+' km'
 const heat=Math.round(r.heat11||0)
 const key=[id,val,role,heat>345,signal,r.engine].join('-')
 const mid=haul||bus?.205:taxi?.295:.152
 project21(computer33,(-1+2*mid)*camera.aspect,top-.13,camera.aspect*.198,.144,.929)
 if(key===lastFace33)return
 lastFace33=key
 const c=tripFace33.image.getContext('2d')
 const swatch=(x,y,W,H,r,...stops)=>{
  const g=c.createLinearGradient(0,y,0,y+H)
  stops.forEach((v,i)=>g.addColorStop(i/(stops.length-1),v));c.fillStyle=g
  c.beginPath();c.roundRect(x,y,W,H,r);c.fill()
 }
 c.fillStyle='#121617';c.fillRect(0,0,512,160)
 swatch(1,1,510,156,17,'#c5c3b8','#707271','#191c1d','#55575a')
 swatch(8,9,496,141,13,'#353939','#0b0c0e','#242526')
 swatch(28,22,456,111,10,'#080d0e','#192824','#101515')
 c.fillStyle=haul?'#ffbc71':taxi?'#fff199':'#a7fde3'
 if(r.engine){
  c.font='bold 46px sans-serif';c.textAlign='left';c.fillText(heat>345&&haul?'HOT':role,50,98,165)
  c.font='bold 73px monospace';c.textAlign='right';c.fillText(val,453,103,225)
  swatch(20,9,473,59,13,'#d9fef721','#bccbcc04')
 }
 tripFace33.needsUpdate=true
}

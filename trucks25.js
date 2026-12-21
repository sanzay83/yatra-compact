// Photo coordinates are measured on the supplied images. Project each piece of
// signwriting onto its own panel so it follows the cab, doors and bumper.
const art25=['quarry','green','blue'].map((name,i)=>{
 const tex=new T.TextureLoader().load(sources25[i])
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

// Each lens follows the compound curvature of the panel. Bake four lamps into one mesh.
const lamps21=new T.MeshStandardMaterial({map:maps21.optics,side:T.DoubleSide,metalness:.24,roughness:.145,envMap:maps21.reflect,envMapIntensity:.54})
lamps21.userData.shared12=true
function lightPatch21(s,row,at){
 const p=s.lens21??={xyz:[],uv:[]}
 for(let j=0;j<14;j++)for(let k=0;k<4;k++){
  for(const [a,b] of [[0,0],[0,1],[1,1],[0,0],[1,1],[1,0]]){
   const u=(j+a)/14,v=(k+b)/4
   p.xyz.push(...at(u,v));p.uv.push(.008+.984*u,1-(row+.982-.964*v)*.25)
  }
 }
}
function lampsFinish21(g,s){
 const {w,d,i,bus,van,truck}=s
 if(i!==11&&i!==5)for(const a of [-1,1]){
  if(bus||van)lightPatch21(s,3,(u,v)=>[a*(w-.164+(v-.5)*.171),(bus?1.19:.946)+(u-.5)*(bus?.826:.631),d+.131+.009*sin(pi*v)])
  else lightPatch21(s,3,(u,v)=>[a*(w-.431+.382*u),.677+v*.254,d+.132+.009*sin(pi*v)])
 }
 if(!s.lens21)return
 const {xyz,uv}=s.lens21,geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.computeVertexNormals();soften18(geo)
 const lamp=new T.Mesh(geo,lamps21)
 lamp.receiveShadow=true;lamp.userData.lightLens52=true;g.add(lamp)
}
// Short wheelbase four-door city sedan with a pressed bonnet, variable roof section,
// recessed side glazing, an articulated rear passenger door and a taxi roof lamp.
function sedan21(r,s,axles){
 const {f,d,w,c,accent,custom}=s,p=r.parts,black=0x0c141b,al=0xcdd3d7
 const sideZ=(z,y)=>w-.011-.048*Math.max(0,abs(z)-1.55)**2-.019*((y-.69)/.38)**2
 loft16(c,[[.693,w-.02,f+.062,d-.042],[.729,w-.004,f+.081,d-.048],[.772,w-.001,f+.236,d-.06],[.831,w-.006,f+.574,d-.066],[.926,w-.021,f+1.015,d-.106],[.955,w-.05,f+1.104,d-.19]],.268,.093)
 // Only the bumper ends extend to sill height. The fenders bridge the open wheel wells.
 for(const a of [-1,1]){
  const z=a<0?f:d
  loft16(c,[[.192,w-.068,z-a*.168-.231,z-a*.168+.231],[.255,w-.044,z-a*.189-.268,z-a*.189+.268],[.413,w-.017,z-a*.196-.261,z-a*.196+.261],[.517,w-.017,z-a*.204-.271,z-a*.204+.271],[.664,w-.01,z-a*.194-.223,z-a*.194+.223],[.719,w-.02,z-a*.255-.207,z-a*.255+.207]],.208,.068)
 }
 for(const a of [-1,1]){
  for(const [z,Z] of [[-1.869,-1.637],[-.945,.935],[1.625,1.869]]){
   surface20(c,(u,v)=>[a*sideZ(z+(Z-z)*u,.193+.531*v),.193+.531*v,z+(Z-z)*u],8,7)
  }
  for(let [z,R] of axles){
   const arch=(t,b=0,x=0)=>[a*(w+x),R+(R+.036+b)*sin(t*pi),z+(R+.036+b)*cos(t*pi)]
   surface20(black,(t,v)=>arch(t,0,.007-.256*v),28)
   surface20(c,(t,v)=>{let [x,y,Z]=arch(t);return [a*(w-.01*v),y+(.712-y)*v,Z]},28)
   surface20(c,(t,v)=>arch(t,v*.052,.009+.014*sin(pi*v)-.017*v),28,5)
   surface20(black,(t,v)=>arch(t,.011*v,.012),28)
  }
 }
 // The roof swells in the middle and tapers into a compact boot.
 loft16(c,[[1.412,.646,-.349,1.046],[1.461,.615,-.316,.987],[1.495,.543,-.218,.889],[1.508,.36,-.115,.751]],.221,.091)
 r.shell=mesh16(p,'paint12');soften18(r.shell.geometry);r.original=r.shell.geometry.attributes.position.array.slice()
 const glass=(a,t,h,offset=0)=>{
  const x=t*2-1
  return [x*(.773-.137*h),.923+.509*h+.028*(1-x*x),a*((a<0?1.049:1.695)-h*(a<0?.712:.652)+.112*(1-x*x)+offset)]
 }
 const wing=(a,u,v,side=0)=>{
  const start=-1.008+.743*v,end=1.58-.626*v
  return [a*(.838-.181*v+.021*sin(v*pi)+side),.931+v*.483+.032*u+.023*sin(pi*u),start+(end-start)*u]
 }
 for(let a of [-1,1]){
  surface20(0x3f5460,(u,v)=>glass(a,u,v),22,9)
  surface20(0x32434e,(u,v)=>wing(a,u,v),22,6)
 }
 mesh16(p,'glass')
 for(const a of [-1,1]){
  for(const t of [0,1]){
   run20(c,v=>glass(a,t,v,.016),.078,16,.089)
   run20(black,v=>glass(a,t?.962:.038,v,.009),.022)
  }
  for(const y of [.026,.972])run20(black,t=>glass(a,t,y,.008),.028,22)
  const pillar=(u,v)=>wing(a,u,v,.011)
  for(const v of [.024,.966])run20(black,t=>pillar(t,v),.027,22)
  run20(al,t=>wing(a,t,.009,.021),.012,24)
  for(const u of [0,1])ribbon20(c,(t,k)=>pillar(u+(u===0?k:-k),t),-.035,.038)
  surface20(c,(u,v)=>{
   const [x,y,z]=wing(a,1,v)
   return [x-.069*u,y,z+u*(.151-.077*v)]
  },4,11)
  for(const y of [.48,.883])surface20(black,(u,v)=>pillar((y===.48?(.171+1.008-.743*v)/(2.588-1.369*v):y)+(u-.5)*(y===.48?.058:.016),v),3,12)
  for(let z of [-.919,.176,.923]){
   run20(0x29333a,v=>[a*(sideZ(z,.245+.687*v)+.012),.245+.687*v,z+.027*sin(v*pi)],.009,11)
  }
  box(black,a*(w-.031),.214,0,.057,.092,1.797)
  line16(al,[a*(w-.02),.27,-.922],[a*(w-.02),.281,.91],.018)
  for(let z of [.047,.808]){
   bead12(0x393f43,a*(w-.007),.815,z,.054,.052,.172)
   bead12(al,a*(w+.009),.824,z,.052,.035,.15)
  }
  // Checker band between both door creases.
  box(accent,a*w,.725,0,.016,.085,1.884)
  for(let n=0;n<28;n++)box(black,a*(w+.01),.705+n%2*.04,-.907+n*.067,.007,.041,.067)
  box(black,a*(w+.005),.775,0,.009,.009,1.888)
  let Z=-.734
  line16(black,[a*.765,.965,Z],[a*.966,1.038,Z],.057,.082)
  bead12(black,a*.948,1.045,Z,.23,.144,.165)
  bead12(c,a*.949,1.065,Z-.012,.235,.12,.151)
  bead12(0x77878f,a*.953,1.046,Z+.063,.177,.089,.021)
  // Headrests and seat rolls are visible through the sloped windows.
  for(const z of [-.238,.721]){
   bead12(0x26313b,a*.385,.878,z,.497,.594,.181,0,0,.15)
   bead12(0x30373d,a*.385,1.148,z+.039,.252,.201,.141)
  }
  line16(black,[a*.112,.975,-1.135],[a*.653,.976,-1.079],.018)
  run20(0x474e54,t=>[a*(.421+.227*t),.726+.198*t,-2.068+.944*t],.006,17)
 }
 mesh16(p)
 // Inset grille and cooling slots follow the bumper, which bows out at the centre.
 const nose=(x,y,off=0)=>[x,y,-2.266+.097*(x/w)**2+.176*max(0,y-.495)+.68*max(0,y-.662)-off]
 const duct=(u,v)=>nose((u*2-1)*(.501-.087*v),.254+v*.226,.004)
 surface20(black,duct,24,2)
 for(let j=0;j<5;j++)ribbon20(0x444e54,duct,.06+.195*j,.107+.195*j,22)
 const grille=(u,v)=>nose((2*u-1)*(.256+.121*v),.521+v*.156,.019)
 surface20(black,grille,24,2)
 for(let v of [.143,.387,.622,.91])ribbon20(al,grille,v,v+.084)
 bead12(black,0,.626,-2.292,.121,.11,.027);bead12(al,0,.63,-2.308,.085,.077,.021)
 for(const a of [-1,1]){
  const lamp=(u,v)=>nose(a*(.319+.452*u+.027*v),.546+.054*u+v*(.133-.017*u),.018-.073*u*u)
  surface20(black,lamp,18,4)
  lightPatch21(s,0,(u,v)=>{let [x,y,z]=lamp(.017+.964*u,.034+.92*v);return [x,y,z-.007]})
  lightPatch21(s,2,(u,v)=>[a*(.394+.417*u),.616+.153*v+.074*u,d+.116-.095*u*u])
  bead12(black,a*.654,.376,-2.187,.158,.16,.071)
  bead12(0xc8d2d4,a*.654,.376,-2.211,.105,.103,.046)

 }
 // Lower valance, side reflectors and the boot reveal are proud of the crowned bumper.
 const tail=(t,y,z=0)=>[(2*t-1)*.794,y,2.271-.113*(2*t-1)**4+z]
 ribbon20(black,tail,.232,.307,32)
 ribbon20(0x313536,tail,.302,.331,32)
 ribbon20(al,tail,.332,.346,32)
 for(const a of [-1,1]){
  ribbon20(0xa60f19,(u,y)=>tail(.5+a*(.332+.087*u),y,.014),.387,.428)
  run20(0x272d31,t=>[a*(.364+t*.039),.505+t*.288,2.258-.078*t],.011)
 }
 part(cyl,al,.512,.193,2.137,.086,.182,.086,0,0,pi/2)
 part(cyl,black,.512,.193,2.231,.069,.01,.069,0,0,pi/2)
 box(black,0,.56,2.267,.534,.164,.032)
 bead12(0x303638,0,.762,2.136,.107,.087,.048)
 bead12(al,0,.764,2.159,.078,.057,.032)
 box(al,0,.818,2.145,1.11,.019,.02)
 if(modelID()!==16&&modelID()<24){box(black,0,1.516,.128,.526,.031,.201)
 loft16(0xffc434,[[1.524,.244,.04,.224],[1.671,.204,.073,.196],[1.684,.183,.082,.183]],.034,.004)}
 mesh16(p,'chrome12')
 for(const a of [-1,1]){
  if(modelID()!==16&&modelID()<24)label(p,'TAXI',.391,.135,0,1.604,a<0?.033:.228,'#ffc434','#142631',a<0?pi:0)
  label(p,custom.plate||'बा २ ज ४८२१',.461,.13,0,a<0?.422:.564,a<0?-2.29:2.286,'#13191e','#ffffff',a<0?pi:0)
  label(p,custom.sticker||(modelID()>=24?['APEX GT','SUMMIT SPORT','VALLEY RS'][modelID()-24]:modelID()===16?'HIMAL 4WD':'YATRA  •  TAXI'),.626,.12,a*(w+.003),.558,-.352,'#152b34','#ffcd44',a*pi/2)
  label(p,modelID()>=24?'SPORT':modelID()===16?'पहाड':'ट्याक्सी',.463,.106,a*(w+.003),.555,.573,'#152b34','#fff',a*pi/2)
 }
 if(modelID()>=24){
  const id=modelID(),dark=0x172027;
  for(const side of [-1,1]){
   box(dark,side*(w-.055),.245,0,.15,.085,2.92);
   box(dark,side*(w-.24),.584,f+.017,.35,.11,.074);
   box(al,side*(w-.255),.255,d-.13,.15,.058,.17);
  }
  box(dark,0,.245,f+.01,w*1.86,.07,.29);
  box(dark,0,.233,d+.01,w*1.85,.091,.27);
  if(id!==24){for(const a of [-1,1])box(dark,a*w*.52,.98,d-.31,.067,.33,.11);
   box(id===26?dark:c,0,1.15,d-.31,w*1.75,.055,id===26?.34:.24)}
  mesh16(p);
 }
 r.users21=[];
 for(let n=0;n<4;n++){
  const chair=group16(r.body,n===3?-.385:[-.398,.404,0][n],.991,n===3?-.365:.542)
  bead12([0x294657,0x70282c,0x566839,0x15738c][n],0,-.011,0,.309,.398,.234)
  bead12(0xa57048,0,.178,-.034,.178,.221,.186)
  bead12(0x282122,0,.245,-.023,.193,.133,.189)
  mesh16(chair);r.users21.push(chair)
 }
 r.blink19=[];r.running19=[]
 for(const a of [-1,1]){
  const start=a<0?.185:-.849
  const panel=group16(r.body,a*(w-.003),.236,start)
  r.devices.push({a,panel,start})
  const leaf=panel.userData.leaf=group16(panel)
  box(c,0,.341,.388,.045,.656,.774)
  for(let z of [0,.771])line16(black,[0,.65,z],[-a*.097,1.073,z],.047)
  line16(black,[-a*.097,1.07,0],[-a*.097,1.07,.771],.046)
  box(accent,a*.026,.491,.38,.009,.086,.764)
  box(al,a*.029,.59,.617,.021,.032,.14)
  mesh16(leaf)
  box(0xffac22,a*.756,.701,-2.141,.074,.042,.037)
  box(0xffab23,a*.754,.742,2.19,.069,.073,.034)
  let flasher=mesh16(r.body);flasher.material=new T.MeshBasicMaterial({color:0xff9f0d});r.blink19.push(flasher)
  line16(0xfff7d7,[a*.362,.561,-2.276],[a*.704,.624,-2.217],.016)
  let led=mesh16(r.body);led.material=new T.MeshBasicMaterial({color:0xfffde9});r.running19.push(led)
 }
 r.hatch=group16(r.body,0,.926,1.622)
 box(black,0,-.104,.543,1.129,.249,.053);mesh16(r.hatch)
 r.flap=group16(r.hatch);box(c,0,.003,.271,1.235,.061,.537);mesh16(r.flap)
}
// Machined five split spokes, recessed rotor and a flush centre cap on light vehicles.
function alloy21(g,a,r){
 const spot=(x,d,angle)=>[a*x,r*d*cos(angle),r*d*sin(angle)]
 part(cyl,0x181d21,a*.089,0,0,r*1.955,.014,r*1.955,pi/2)
 part(cyl,0x626868,a*.095,0,0,r*1.52,.009,r*1.52,pi/2)
 for(let j=0;j<25;j++)part(cyl,0x111517,...spot(.101,.689,pi*2*j/25),r*.066,.006,r*.066,pi/2)
 mesh16(g)
 for(let j=0;j<5;j++){
  let t=j*2*pi/5
  for(let s of [-1,1]){
   const spoke=(u,v)=>spot(.132-.015*u*u,.212+.747*u,t+s*(.026+.228*u*u)+(.116-.072*u)*(2*v-1))
   surface20(0xbac2c3,spoke,6)
   for(let v of [0,1])surface20(v===0?0x646e75:0x35414f,(u,k)=>{let p=spoke(u,v);p[0]-=a*k*.022;return p},6)
  }
  part(cyl,0x34363a,...spot(.134,.205,t),r*.117,.015,r*.117,pi/2)
  part(cyl,0xc3c8c9,...spot(.14,.205,t),r*.078,.016,r*.078,pi/2)
 }
 for(let k=0;k<48;k++){
  const t=k*pi/24
  quad16(0xcad1d4,spot(.113,.89,t),spot(.119,.98,t),spot(.119,.98,t+pi/24),spot(.113,.89,t+pi/24))
 }
 part(cyl,0x9da6a8,a*.121,0,0,r*.546,.024,r*.546,pi/2)
 part(cyl,0x233139,a*.137,0,0,r*.303,.012,r*.303,pi/2)
 part(cyl,0xdce3e8,a*.144,0,0,r*.182,.006,r*.182,pi/2)
 mesh16(g,'chrome12')
}

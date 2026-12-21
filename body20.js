// Sheet metal and glazing. All distances are in the local frame of the moving vehicle.
// Body rings, windows and lamps share the same rail, front crown and corner radii.
const rubber20=0x10171c, alloy20=0xc9d0d2, shadow20=0x1b272f
function dims20(i,bus,truck,van,pick,h){
 const vanRoof=i===0?.441:.53
 return {
 sill:bus?.315:truck?.658:pick?.416:.312,
 belt:bus?h*(i===8?.464:i===9?.50:.51):truck?h*(i===5?.522:.544):pick?1.115:i===0?1.237:1.277,
 top:bus?h-(i===9?.381:.372):truck?h-(i===5?.739:.536):pick?h-.148:h-vanRoof,
 rake:bus?(i===7?.464:i===1?.36:.227):truck?(i===2?.174:.249):pick?1.887:i===0?.892:.858,
 low:bus?.068:truck?.059:pick?1.19:i===0?.263:.225,
 cap:van?.145:pick?.156:bus?.072:.076,lip:van||pick?.834:1.11
 }
}
function surface20(col,fn,n,m=1){
 for(let j=0;j<n;j++)for(let k=0;k<m;k++){
  const t=j/n,u=(j+1)/n,v=k/m,w=(k+1)/m
  quad16(col,fn(t,v),fn(u,v),fn(u,w),fn(t,w))
 }
}
function ribbon20(col,fn,a,b,n=18){surface20(col,(t,k)=>fn(t,a+(b-a)*k),n)}
function run20(col,fn,width,n=14,depth=width){
 let prev=fn(0)
 for(let j=1;j<=n;j++){
  const p=fn(j/n);line16(col,prev,p,width,depth);prev=p
 }
}
function shell20(r,s,axles){
 const {i,c,bus,van,pick,truck,d,f,w,b,h,lip,low,rake,cap,belt,top,sill}=s,g=r.parts
 const edge=van?.199:bus?.247:truck?.156:.194
 const hood=pick?.97:van?1.071:belt-.084
 // The deck now tapers under the doors and swells above the shoulder crease.
 const core=[
  [lip,w-.014,f+.019,b-.027],
  [lip+.04,w-.006,f+.008,b-.018],
  [hood-.025,w-.004,f+.002,b-.009],
  [hood,w,f+.003,b-.008],
  [hood+(belt-hood)*.4,w+.002,f+low*.246,b-.009],
  [belt-.029,w-.001,f+low*.829,b-.018],
  [belt,w-.012,f+low,b-.031]
 ]
 loft16(c,core,edge,.104)
 const lower=van&&i===0?0x3c4449:pick?0x2e3438:truck?0x252b2e:c
 loft16(lower,[[sill,w-.094,f+.036,f+.551],[sill+.066,w-.039,f-.032,f+.55],
  [sill+.105,w-.018,f-.035,f+.552],[lip-.033,w-.007,f-.016,f+.553],[lip,w-.014,f+.019,f+.551]],edge,.108)
 if(bus||van)loft16(c,[[sill,w-.07,d-.61,d-.045],[sill+.147,w-.023,d-.61,d+.013],[lip,w-.014,d-.61,d-.027]],.174,.046)
 const arches=axles.filter(([z])=>z<b).sort((a,b)=>a[0]-b[0])
 for(const a of [-1,1]){
  let last=f+.313
  // Wrap the bumper round to a vertical panel joint, clear of the wheel well.
  if(!bus&&i!==10){
   const side=(u,v)=>[a*(w-.004+.014*sin(v*pi)),sill+v*(lip-sill),f+.242+.286*u]
   surface20(lower,side,1,6)
   run20(rubber20,t=>side(1,t),.009,6,.013)
  }
  function sillSection(z,Z){
   if(Z-z<.01)return
   const rows=[[sill,.069],[sill+.041,.033],[sill+.078,.022],[lip-.052,.006],[lip,.014]]
   for(let j=1;j<rows.length;j++){
    let [y,x]=rows[j-1],[Y,X]=rows[j]
    quad16(c,[a*(w-x),y,z],[a*(w-x),y,Z],[a*(w-X),Y,Z],[a*(w-X),Y,z])
   }
  }
  for(let [z,R] of arches){
   const rad=R+.048
   sillSection(last,z-rad)
   const ar=(u,extra,x)=>[a*(w+x),R+(rad+extra)*sin(pi*u),z+(rad+extra)*cos(pi*u)]
   for(let k=0;k<30;k++){
    let u=k/30,v=(k+1)/30,p=ar(u,0,-.015),q=ar(v,0,-.015)
    quad16(c,p,q,[a*(w-.014),lip,q[2]],[a*(w-.014),lip,p[2]])
    quad16(0x121418,ar(u,0,.018),ar(v,0,.018),ar(v,0,-.31),ar(u,0,-.31))
    quad16(pick||truck?rubber20:c,ar(u,0,.018),ar(v,0,.018),ar(v,.038,.032),ar(u,.038,.032))
    quad16(truck?0x374348:c,ar(u,.038,.032),ar(v,.038,.032),ar(v,.088,-.013),ar(u,.088,-.013))
   }
   last=z+rad
  }
  sillSection(last,b-.249)
 }
 let rise=h-top
 loft16(c,[[top,w-cap*.6,f+rake,b-.07],[top+.14*rise,w-cap*.62,f+rake+.016,b-.076],
  [top+.22*rise,w-cap*.62,f+rake+.026,b-.081],[top+.32*rise,w-cap*.73,f+rake+.042,b-.093],
  [top+.68*rise,w-cap*.89,f+rake+(truck&&i===5?.35:.127),b-.127],
  [top+.856*rise,w-cap-.017,f+rake+(truck&&i===5?.53:.198),b-.181],
  [h-.014,w-cap-.097,f+rake+(truck&&i===5?.71:.289),b-.26],
  [h,w-cap-.281,f+rake+(truck&&i===5?.87:.475),b-.39]],edge,.077)
 r.shell=mesh16(g,'paint12')
 soften18(r.shell.geometry);r.original=r.shell.geometry.attributes.position.array.slice()
 // The front glass has a bow and a return toward each A-pillar.
 const brow=bus?.176:van?.129:.116, curve=bus?.088:van?.061:.024
 const wind=s.wind=(u,v,e=0)=>{
  const side=w-.012-v*(cap*.6-.012), U=u*u
  return [u*(side-brow*.71),belt+(top-belt)*v+(bus?.055:.016)*(1-U)*(1-v),
    f+low+(rake-low)*v-.115+.033*v+U*.081+U*U*brow*.568-curve*sin(pi*v)+e]
 }
 for(let a of [-1,1]){
  const side=(z,v,x=0)=>[a*(w-.012-(cap*.6-.012)*v+x),belt+v*(top-belt),z]
  const seam=v=>f+low+(rake-low)*v+.202-curve*sin(pi*v)
  // Curved return, with a separate rubber seal and a continuous folded pillar.
  surface20(bus?0x152532:c,(u,v)=>{
   const p=wind(a,v),end=side(seam(v),v)
   return [p[0]+(end[0]-p[0])*sin(u*pi*.5),p[1],p[2]+(end[2]-p[2])*(1-cos(u*pi*.5))]
  },7,9)
  const barZ=bus?f+1.616:truck?f+1.784:pick?f+2.26:f+1.595
  const back=b-(truck?.246:van?.263:pick?.188:.221)
  const count=bus?Math.max(4,Math.round((back-barZ)/1.43)):truck?0:pick||i===10?1:i===0?3:2
  const stops=[barZ]
  for(let k=1;k<=count;k++)stops.push(barZ+(back-barZ)*k/count)
  const edgeZ=truck?barZ:back
  surface20(c,(t,v)=>side(edgeZ+(b-.1-edgeZ)*t,v),1)
  surface20(c,(t,v)=>side(b-.099+.06*t,v,-t*.093),1)
  for(let j=0;j<stops.length;j++){
   const z=stops[j-1],Z=stops[j],blind=(i===10&&j===1),corner=j===0||j===count
   const bounds=(v,k)=>{
    const start=j?z:seam(v)
    const lo=(van&&j?.069:bus?.041:.064),hi=1-(van?.072:bus?.052:.071)
    const E=clamp((v-lo)/(hi-lo),0,1)
    const radius=van?.112:bus?.071:.068
    const inset=radius*(1-sqrt(1-clamp(1-min(E,1-E)*8,0,1)**2))
    const pillar=j?bus?.033:van?.031:.049:bus?.031:.067
    const cut=(van&&j===count?.236:bus&&i!==8&&j===count?.116:0)*(1-E)
    return k?Z-pillar-inset-cut:start+pillar+inset
   }
   const frame=bus||van&&j&&i!==10?rubber20:c
   if(blind){
    surface20(c,(u,v)=>side(z+(Z-z)*u,v),1)
    for(let y of [.11,.88])line16(0xa8aaa5,side(z+.172,y,.009),side(Z-.15,y,.009),.012)
    continue
   }
   const base=van&&j?.069:bus?.041:.064,high=1-(van?.072:bus?.052:.071)
   const at=(u,v,off=0)=>side(bounds(v,0)*(1-u)+bounds(v,1)*u,v,off)
   const left=v=>j?z:seam(v)
   const span=(u,v)=>side(left(v)*(1-u)+Z*u,v)
   for(const [y,Y] of [[0,base],[high,1]])surface20(frame,(u,v)=>span(u,y+v*(Y-y)),1)
   for(let k=0;k<12;k++){
    const v=base+(high-base)*k/12,V=base+(high-base)*(k+1)/12
    quad16(frame,side(left(v),v),at(0,v),at(0,V),side(left(V),V))
    quad16(frame,at(1,v),side(Z,v),side(Z,V),at(1,V))
    for(let m of [0,1])quad16(rubber20,at(m,v),at(m,V),at(m,V,-.021),at(m,v,-.021))
   }
   for(let y of [base,high])quad16(rubber20,at(0,y),at(1,y),at(1,y,-.021),at(0,y,-.021))
   mesh16(g,frame===c?'paint12':'')
   const glass=(u,t)=>at(u,base+(high-base)*t,-.017+.013*sin(pi*u)*sin(pi*t))
   surface20(j===0?0x344d58:bus?0x233d4b:0x1c303a,glass,4,12)
   if(!j&&a===1){
    const pane=r.window22=mesh16(r.body,'glass')
    pane.userData.belt=belt;pane.userData.top=top
   }else mesh16(g,'glass')
   if(j===0||van&&j>0||bus&&i!==8){
    let x=j?(.47+(j%2)*.072):truck?.212:.28
    if(j||truck)line16(rubber20,at(x,base),at(x,high),van?.025:.04)
    if(bus&&j){
     line16(0x12202b,at(.001,.712),at(.999,.712),.035)
     line16(0x8c9999,at(.02,.726),at(.98,.726),.008)
    }
    if(j&&!pick){
     for(let k=0;k<(bus?7:4);k++){
      const pt=(v,x)=>at(.043+k*.016+x+.021*cos(v*5.8),v,-.088-.014*(k%2))
      quad16(k%2?(i===7?0x9c603a:0xac8161):(i===7?0x633c31:0x684839),pt(.09,0),pt(.91,0),pt(.91,.023),pt(.09,.019))
     }
    }
   }
   if(!j||van){
    line16(0x20292c,at(.03,high,.018),at(.97,high,.018),.029,.04)
    line16(0x758187,at(.03,high-.022,.013),at(.97,high-.022,.013),.008)
   }
  }
  const y=belt-.117
  box(0x19232b,a*(w+.008),y,barZ-.179,.029,.068,.204)
  box(alloy20,a*(w+.027),y+.009,barZ-.179,.03,.032,.161)
  line16(0x27343a,[a*(w+.002),belt-.018,barZ],[a*(w+.002),lip+.016,barZ],.009)
  box(rubber20,a*(w-.009),belt-.003,(f+low+.215+b-.136)/2,.024,.031,b-.136-(f+low+.215))
 }
 mesh16(g)
 surface20(0x284250,wind,28,10)
 // A dark sun tint bleeds into the clear glass under the ceramic border.
 let gm=mesh16(g,'glass')
 soften18(gm.geometry)
 for(let [a,b] of [[.001,.052],[.933,1]])ribbon20(0x0c161c,(t,v)=>wind(t*2-1,v,-.006),a,b,26)
 for(let a of [-1,1]){
  surface20(rubber20,(t,v)=>wind(a*(.968+.035*t),v,-.007),2,10)
  const at=(t,v)=>wind(a*(.077+t*(bus?.793:.769)),v,-.028)
  run20(0x1b2529,t=>at(t,.103+.025*t),.023,11)
  run20(0x1b2529,t=>at(.094+.397*t,.018+.096*t),.018,7)
  run20(0x677175,t=>at(t,.124+.025*t),.006,11)
  bead12(0x1f2427,...at(.094,.034),.061,.054,.039)
 }
 if(truck)run20(0x20313a,t=>wind(0,t,-.012),.044,10)
 box(0x202629,0,belt-.034,f+low+.35,2*w-.264,.094,.747)
 mesh16(g)
}
// Sections across the nose carry glass, headlamp castings and pressed grilles.
function face20(g,s){
 const {c,i,bus,truck,van,pick,w,h,belt,top,rake,low,f,wind,accent,sill,custom}=s
 const steel=alloy20,ink=rubber20,pale=0xe7eff0,gold=0xf3b142
 const grille23=designs23[modelID()][3]
 const plate=custom.plate||'बा २ ख '+(2641+modelID()*303)
 const route=custom.sign11||(i===9?'SCHOOL BUS':i===8?'नगर यातायात':i===7?'पोखरा   •   काठमाडौँ':truck?'शुभ यात्रा':'काठमाडौँ   •   पोखरा')
 const crest=bus?.134:truck?.126:.125
 const nose=(x,y,offset=0)=>[x,y,f-crest+.095*(x/w)**2+.072*(x/w)**8-offset]
 const center=(y,span,thick,col,depth=0,camber=0)=>ribbon20(col,(t,v)=>nose((2*t-1)*span,y+v+camber*(2*t-1)**2,depth),-thick/2,thick/2,22)
 const t=bus?1.028:truck?1.194:pick?.902:.867
 const gw=(bus?w*.569:truck?w*.645:pick?w*.46:w*.449)*[1,.93,1.13,1.07,1.04][grille23]
 const gh=truck?.617:bus?.444:pick?.337:.219
 const reach=(v)=>gw*(bus?.774+.226*v:truck?.985:van?.949+.051*v:.934+.066*v)
 const fan=(u,v,z=0)=>nose((u*2-1)*reach(v),t+(v-.5)*gh+(bus?.095:0)*(u*2-1)**2,.026+z)
 surface20(grille23===4?c:0x10171a,fan,22,2)
 if(grille23===1||grille23===3)for(let j=0;j<11;j++){let u=(j+.5)/11;line16(grille23===1?steel:0x697176,fan(u,.03,.021),fan(u,.96,.021),grille23===1?.042:.022)}
 for(let j=0;j<(grille23===4?0:truck?15:9);j++){
  const u=(j+.5)/(truck?15:9)
  line16(0x354045,fan(u,.05,.003),fan(u,.98,.003),.014)
 }
 for(let [v,V] of [[-.022,.023],[.968,1.037]]){
  ribbon20(bus?steel:shadow20,(u,y)=>fan(u,y,.018),v,V)
 }
 for(let j=0;j<(grille23===1||grille23===4?0:grille23===2?2:truck?6:bus?3:van?2:4);j++){
  const y=grille23===2?.24+.43*j:truck?.12+.15*j:bus?.16+.315*j:van?.23+.579*j:.109+j*.236
  ribbon20(j%2&&truck&&i!==2?0x55636a:steel,(u,v)=>fan(u,v,.023),y,y+(bus?.109:van?.159:.044),22)
  ribbon20(0xf9f4dd,(u,v)=>fan(u,v,.025),y+.012,y+.028,22)
 }
 // Body-coloured bridging surface between the compound glass and the upper grille.
 const shoulder=(u,v)=>{
  const a=(u*2-1),P=wind(a,0,.011),Q=nose(a*(w-.146),bus?1.243:truck?1.521:pick?1.039:.997,.006)
  return [P[0]*v+Q[0]*(1-v),Q[1]*(1-v)+P[1]*v+.021*sin(v*pi),P[2]*v+Q[2]*(1-v)-.025*sin(pi*v)]
 }
 surface20(bus?0x11212a:c,shoulder,28,5)
 mesh16(g,bus?'':'paint12')
 if(bus){
  const detail=(t,y)=>{let p=shoulder(t,y);p[2]-=.021;return p}
  ribbon20(c,detail,0,.38,24)
  ribbon20(steel,detail,.37,.425,24)
  ribbon20(0x132431,detail,.45,.53,24)
  ribbon20(accent,detail,.545,.561,24)
  ribbon20(0x0c1822,(t,v)=>wind(t*1.98-.99,v,-.009),.817,.998,32)
  label(g,route,1.712,.187,0,top-.176,wind(0,.885,-.071)[2],'#0b151e','#ffeaba',pi)
  center(.692,.583,.099,ink,.061,.004)
 }else if(truck){
  label(g,route,1.536,.169,0,top+.195,f+rake-.148,'#102534','#ffdc75',pi)
  for(let y of [1.505,belt-.028])center(y,w-.131,.029,steel,.013)
  center(belt-.097,w-.12,.079,i===2?0x0a5c68:ink,.017)
  center(belt-.076,w-.12,.018,0xf7cb62,.019)
  if(i===5){
   for(let a of [-1,1]){
    const start=[a*(w-.065),top,f+1.5]
    line16(c,start,[a*(w-.103),h+.284,f+2.34],.095,.664)
   }
   loft16(c,[[h-.06,w-.205,f+.71,f+2.18],[h+.286,w-.24,f+1.448,f+2.379],[h+.346,w-.279,f+1.66,f+2.33]],.156,.037)
  }
 }else{
  center(1.005,gw+.104,.032,steel,.032,.017)
  center(1.04,w-.205,.008,0x4f565a,.016,.014)
  if(i===0)box(ink,0,top+.134,f+rake-.022,1.259,.151,.126)
  if(i===0)label(g,route,1.243,.143,0,top+.134,f+rake-.092,'#1b2932','#f8e4a5',pi)
  if(pick){
   for(let a of [-1,1])line16(0x25353b,[a*.67,1.047,f+.054],[a*.811,belt+.003,f+1.169],.013)
  }
 }
 // A recessed cooling duct, split bumper, licence-plate recess and a stainless stone guard.
 const by=truck?.55:bus?.528:pick?.583:.574
 const apron=truck?.205:.157
 if(truck)loft16(i===2?0x096165:shadow20,[[.393,w-.06,f-.096,f+.329],[.46,w-.006,f-.15,f+.317],[.68,w-.01,f-.15,f+.337],[.716,w-.041,f-.11,f+.314]],.15,.087)
 if(!truck){
  center(by-.007,bus?.556:.467,apron+.018,ink,.054)
  for(let j=-1;j<=1;j++)center(by+j*.046,bus?.542:.437,.013,0x646c70,.063)
  center(sill+.058,w-.143,.059,ink,.035,.058)
  center(sill+.098,w-.136,.014,steel,.037,.05)
 }
 const pz=f-(truck?.249:.207)
 box(ink,0,by,pz+.005,.589,.188,.041)
 label(g,plate,.543,.146,0,by,pz-.018,'#951a22','#fff',pi)
 // Split-lens lighting, scalloped castings, corner turn signal and fog reflector.
 for(let a of [-1,1]){
  const origin=bus?gw+.01:truck?gw+.033:gw+.031
  const end=w-.057
  const at=(u,v,o=0)=>{
   const x=a*(origin+(end-origin)*u)
   const bottom=bus?.768-.014*sin(pi*u):truck?.742:pick?.786:.786
   const upper=bus?.981+.301*u**1.73:truck?1.003:pick?1.016+.075*u:1.003+.057*u
   return nose(x,bottom+(upper-bottom)*v,.041+o-.056*u**6)
  }
  surface20(ink,at,12,2)
  lightPatch21(s,truck||i===9?1:0,(u,v)=>at(.021+.956*u,.068+.856*v,.025+.004*sin(pi*u)))
  surface20(bus?0x344450:0xa9b5b9,(u,v)=>at(.043+.907*u,.063+.852*v,.007),10,2)
  for(let y of [.035,.918])ribbon20(steel,(u,v)=>at(u,v,.019),y,y+.047)
  if(bus){
   ribbon20(0xe5f6ff,(u,v)=>at(u,v,.034),.758,.827)
   ribbon20(accent,(u,v)=>at(u,v,.034),1.019,1.092)
  }
  const focal=truck?.865:bus?.867:.89
  for(let j=0;j<2;j++){
   const u=j?.616:.265,pt=at(u,.5,.019)
   const x=pt[0],z=pt[2],y=focal+(j&&bus?.044:j&&van?.011:0),D=(end-origin)*(truck?.419:bus?.309:.32)
   for(let [f,r,col] of [[0,1,0x111c28],[.006,.89,steel],[.009,.748,0x475860],[.012,.60,0x89a7b3],[.015,.465,0xeaf4ed]]){
    part(cyl,col,x,y,z-f,D*r,.018,D*r,0,0,pi/2)
   }
   bead12(0xf7fcff,x-D*.091,y+D*.126,z-.028,D*.238,D*.114,.014)
  }
  surface20(0xf89c38,(u,v)=>at(.828+.147*u,.102+.68*v,.021),5)
  for(let j=0;j<4;j++)line16(0xffca6b,at(.851,.19+.154*j,.024),at(.977,.19+.154*j,.024),.007)
  for(let j=0;j<4;j++){
   const y=truck?.419+.078*j:bus?.46+.057*j:.441+.043*j
   if(truck){
    let x=a*(w-.417+j*.094)
    box(j%2?0xf7eadd:0xdf452d,x,.547,pz+.029,.077,.174,.023,a*.35)
   }else{
    line16(ink,nose(a*(w-.445),y,.044),nose(a*(w-.129),y+.02,.056),.069)
   }
  }
  const x=a*(w-.259),y=truck?.542:bus?.551:.511,z=truck?pz-.006:nose(x,y,.075)[2]
  for(let [j,col] of [ink,alloy20,0xffedc5].entries())part(cyl,col,x,y,z-j*.009,.153-.032*j,.026,.153-.032*j,0,0,pi/2)
  if(truck){
   for(let j=0;j<4;j++)line16(j===0?gold:steel,nose(a*.818,1.108+j*.081,.019),nose(a*(w-.123),1.108+j*.081,.021),.018)
   for(let j=0;j<2;j++){
    const y=.461+.172*j
    box(rubber20,a*(w-.092),y,f+2.104,.241,.058,.6)
    for(let k=0;k<4;k++)box(steel,a*(w-.171+k*.061),y+.031,f+2.104,.029,.013,.586)
   }
  }
  if(i===0){
   // A pair of stainless bars curls back into the lower bumper.
   for(let j=0;j<2;j++){
    const y=.398+j*.161
    run20(steel,t=>[a*(.334+t*(w-.405)),y+.03*t*t,f-.278+.206*t**6],.041,11)
   }
   line16(0x323a3d,[a*.369,.339,f-.275],[a*.402,.768,f-.256],.072,.054)
  }
 }
 if(i===0)for(let a of [-1,1])line16(steel,[a*.345,.398,f-.277],[a*.358,.398,f-.019],.042)
 if(i===0)run20(steel,t=>[(2*t-1)*.403,.766-.032*(2*t-1)**6,f-.252],.038,16)
 if(truck&&i===2)label(g,'हिमाल',.441,.124,0,t,f-.214,'#144046','#fff7dd',pi)
 else {
  const y=bus?1.383:van?1.018:t,z=bus?shoulder(.5,.37)[2]-.045:f-.189
  bead12(steel,0,y,z,.162,.127,.032)
  bead12(ink,0,y,z-.012,.136,.098,.027)
  for(let a of [-1,1])line16(steel,[0,y-.021,z-.029],[a*.041,y+.022,z-.029],.014)
 }
 mesh16(g,'chrome12')
}
function mirrors20(g,s){
 const {w,f,top,belt,bus,truck,van,pick,c,rake,low,i}=s
 for(let a of [-1,1]){
  const x=a*(w+(bus?.28:truck?.217:.161)), y=bus?top-.506:truck?belt+.364:belt+.173,z=f+(bus?-.146:truck?.293:low+.204)
  const W=bus?.246:truck?.228:.204,H=bus?.62:truck?.464:.275,D=bus?.109:.083
  if(bus){
   const arm=t=>[a*(w-.12+.4*(1-(1-t)**2)),top+.051-t**3*.331,f+rake+.275-(rake+.423)*(1-(1-t)**2.6)]
   const arc=new T.CatmullRomCurve3(Array.from({length:11},(_,i)=>new V(...arm(i/10))))
   const duct=new T.TubeGeometry(arc,22,.062,10,false)
   part(duct,i===9?rubber20:c,0,0,0,1,1,1)
   duct.dispose()
   bead12(rubber20,...arm(.011),.167,.137,.177)
   bead12(0x27353c,...arm(.963),.135,.13,.142)
  }else if(truck){
   for(let j of [-1,1]){
    const attach=[a*(w-.033),y+j*.434,z+.088],arm=[x,y+j*.3,z]
    line16(0x283338,attach,arm,.03)
    line16(0x283338,arm,[x,y,z],.03)
   }
  }else {
   line16(rubber20,[a*(w-.073),belt+.076,z+.027],[x,y-.087,z],.057,.081)
  }
  if(pick){
   box(0x303639,a*(w-.014),.389,f+2.312,.187,.084,1.488)
   for(let j=0;j<4;j++)box(alloy20,a*(w-.039+j*.033),.434,f+2.291,.017,.012,1.39)
  }
  const shade=truck||pick?0x232c32:c
  const rows=[[-.5,.62],[-.456,.855],[-.373,.989],[.301,1],[.441,.893],[.5,.51]]
  for(let j=1;j<rows.length;j++){
   const point=(u,k)=>[x+W*.5*rows[k][1]*cos(2*pi*u),y+H*rows[k][0],z+D*rows[k][1]*sin(2*pi*u)]
   surface20(j===1?rubber20:shade,(u,v)=>point(u,j-1+v),12)
  }
  rounded16(rubber20,x,y,z+D,W,H,.052)
  rounded16(0x8cabb4,x,y,z+D+.004,W-.031,H-.047,.038)
  if(bus||truck)box(shadow20,x,y-H*.216,z+D+.009,W-.021,.015,.009)
  if(bus||van)box(0xffc65a,x,y-.012,z-D,.168,.017,.012)
 }
 const mirrorGroup=mesh16(rig16.body,'paint12');rig16.mirror22=mirrorGroup
 if(bus)soften18(mirrorGroup.geometry)
}
function structure20(r,s){
 const {c,w,i,gold=0xf9bd4e,truck,van,bus,pick,top,low,rake,h,accent,lip,d,f,b,belt,sill}=s,g=r.parts
 const iron=0x243038,silver=0xbcc5c7
 if(truck){
  const bright=i===2?0x086667:0x162c3a
  const brow=(u,y)=>[(u*2-1)*(w+.03),top+.058+y+.023*(2*u-1)**2,f+rake-.308+.156*(u*2-1)**4]
  ribbon20(bright,brow,-.092,.076)
  ribbon20(0xecb438,brow,-.09,-.067)
  surface20(bright,(u,k)=>{let a=brow(u,.077);a[2]+=k*.46;a[1]+=k*.03;return a},24)
  for(let j=-8;j<=8;j++){
   const u=.5+j*.056
   let p=brow(u,-.171);p[2]-=.012
   quad16([0x259791,0xffae34,0xe3dfd2,0xce412b][(8+j)%4],brow(u-.027,-.089),brow(u+.027,-.089),p,p)
   if(!(j%2)){let a=brow(u,.003);a[2]-=.008;bead12(gold,...a,.096,.041,.045)}
  }
  for(const a of [-1,1]){
   box(bright,a*(w+.014),belt-.211,f+1.22,.021,.236,1.984)
   for(let j=0;j<3;j++)box([gold,0xeae4d2,0xdf511d][j],a*(w+.029),belt-.297+j*.066,f+.933,.016,.027,1.418)
   for(let j=0;j<3;j++)box(0xe7dfcb,a*(w+.035),belt-.204,f+1.751+j*.127,.016,.149,.049,0,0,-.5)
   for(let k=0;k<2;k++)box(silver,a*(w+.041),2.176,b-.378+k*.127,.03,.853,.025)
   line16(silver,[a*(w+.08),.727,b-.192],[a*(w+.08),1.49,b-.192],.028)
   if(i!==5){
    const Z=r.rollers.filter(e=>e.a===a&&e.z>0).map(e=>e.z)
    let lo=min(...Z)-.568,hi=max(...Z)+.568
    box(iron,a*(w-.191),1.073,(hi+lo)/2,.47,.078,hi-lo)
    for(let y of [.973,1.012])box(silver,a*(w+.023),y,(hi+lo)/2,.043,.019,hi-lo)
    for(let dz of [lo,hi])box(0x25272a,a*(w-.17),.75,dz,.415,.625,.046)
   }
  }
 }
 if(bus||van){
  for(let a of [-1,1]){
   const scale=bus?1:.75, start=bus?f+1.534:f+.318
   const line=(t,y)=>{
    let z=start+t*(d-start-.188)
    let H=bus?(1.422-.723*Math.sin(t*pi*1.08+.214)**2+.15*t):(.906-.141*sin(t*pi*1.461))
    return [a*(w+.025),H+y*scale,z]
   }
   for(let [n,m,col] of [[-.124,-.097,0x112835],[-.084,-.045,accent],[-.023,.113,bus?(i===7?0xdbbd86:0xe6e4db):0x173449],[.129,.154,accent]])ribbon20(col,line,n,m,52)
  }
 }
 mesh16(g,'chrome12')
}

// Driven hubs have two tyres. Keep the inner shoulder and bead in the same batch as the tread.
function inner20(side,R){
 const profile=[[.44,.16],[.8,.16],[.955,.186],[1,.212],[1,.387],[.945,.414],[.73,.429],[.45,.414]]
 for(let j=1;j<profile.length;j++){
  surface20(j===7?0x45484b:j===4?0x121418:0x1a1e21,(t,v)=>{
   let [r,u]=profile[j-1+v]
   return [-side*u,r*R*cos(2*t*pi),r*R*sin(2*t*pi)]
  },32)
 }
 for(let k=0;k<32;k++){
  let t=k*pi/16
  box(0x27292a,-side*.306,R*.995*cos(t),R*.995*sin(t),.17,.011,R*.121,0,.1,t)
 }
}
function frame20(r,s){
 const {truck,bus,pick,van,w,d,b,top,belt,c,i,accent,f}=s
 const iron=0x252e34,g=r.parts
 const dual=truck||bus
 let back=r.rollers.filter(o=>o.a===1&&o.z>0).map(o=>o.z)
 if(dual){
  for(const z of back){
   bead12(iron,0,.481,z,.52,.478,.48)
   for(let a of [-1,1]){
    const x=a*(w-.536)
    for(let k=0;k<3;k++){
     let len=.64-.082*k
     run20(0x323a3c,t=>[x,.555+.021*k+.131*(2*t-1)**2,z+(2*t-1)*len],.023,8,.078)
    }
    for(let M of [-1,1])box(0x222528,x,.651,z+M*.176,.121,.19,.037)
   }
  }
  for(let a of [-1,1])for(let z of back)box(iron,a*(w-.425),.651,z,.053,.264,.38)
 }
 if(truck&&i!==5){
  // Under-run guard, pressure reservoirs and the spare carried flat beneath the body.
  const mid=back.reduce((lo,z)=>min(lo,z),d)-.83
  if(mid>b+1.62){
   const length=mid-b-1.62
   for(let a of [-1,1])for(let y of [.509,.722])box(alloy20,a*(w-.096),y,mid-length*.5,.068,.057,length)
   for(let a of [-1,1])part(cyl,iron,a*(w-.38),.718,mid-length*.48,.32,length*.91,.32,0,0,pi/2)
  }
  part(cyl,0x1d2124,0,.697,d-.669,.935,.239,.935)
  part(cyl,0x4f585d,0,.57,d-.669,.508,.063,.508)
  for(let a of [-1,1])box(iron,a*.371,.577,d-.669,.053,.082,.89)
 }
 if(bus||van){
  // Pressed tail panel, louvres, curved shoulder trims, and prismatic rear lamp lenses.
  const backAt=(t,y,off=.126)=>[(t*2-1)*w*.914,y,d+off-.097*(t*2-1)**6]
  for(let a of [-1,1]){
   let X=a*(w-.159),Y=bus?1.19:.945,H=bus?.824:.615
   for(let k=-1;k<=1;k++){
    const y=Y+H*k*.32
    for(let n=-2;n<=2;n++)box([0xff4831,0xfefcf2,0xffbb52][k+1],X,y+n*H*.044,d+.12,.137,.01,.008)
    box(0x25191c,X+a*.074,y,d+.12,.009,H*.263,.009)
   }
   box(0xe3e5e6,X-a*.096,Y,d+.117,.012,H+.033,.014)
   if(van){
    box(0x283538,a*(w-.267),.843,d+.091,.009,.711,.021)
    box(0x273037,a*.602,.47,d+.136,.25,.039,.016)
   }
   if(i===0){
    box(iron,a*.725,top+.194,d-.086,.057,.031,.214)
    box(iron,a*.725,top+.132,d+.013,.049,.132,.027)
   }
  }
  if(bus){
   rounded16(0x152025,0,1.022,d+.109,1.49,.531,.073)
   for(let j=0;j<8;j++){
    const y=.811+.061*j
    box(0x435057,0,y,d+.119,1.412,.028,.016)
    box(0x829092,0,y+.011,d+.13,1.408,.007,.008)
   }
   for(let x of [-.448,.448])box(0x17232b,x,1.017,d+.13,.023,.469,.015)
   const sweep=(t,y)=>backAt(t,1.384+y+.327*(t*2-1)**2,.133)
   if(!state.art11&&i!==8&&i!==9){
    ribbon20(0x202f3a,sweep,-.052,.031,36)
    ribbon20(accent,sweep,.034,.067,36)
    ribbon20(alloy20,sweep,.072,.092,36)
   }
   for(let a of [-1,1])box(0x5a6263,a*.555,.556,d+.117,.334,.026,.033)
  }else{
   const strip=(t,y)=>backAt(.11+.78*t,y+.032*(2*t-1)**2,.122)
   ribbon20(0x30373e,strip,.498,.522)
   ribbon20(alloy20,strip,.53,.548)
  }
  // Roof presses stop at the air conditioner or luggage rack.
  for(let j=-2;j<=2;j++)for(let a of [-1,1]){
   let z=bus?(a<0?-d*.5-.915:d*.5+1.014):a*.77
   let size=bus?d-2.91:1.498
   box(c,.238*j,s.h+.007,z,.047,.017,size)
  }
  // Dedicated low side mouldings between the axles.
  const z0=min(...r.rollers.map(v=>v.z))+(bus?.59:.478),z1=min(...back)-(bus?.59:.478)
  for(let a of [-1,1]){
   const width=z1-z0
   box(iron,a*(w-.011),.462,(z0+z1)/2,.04,.071,width)
   box(alloy20,a*(w+.011),.474,(z0+z1)/2,.016,.017,width-.035)
  }
 }
 mesh16(g,'chrome12')
 // A single soft contact patch mesh follows the chassis. The transparent margin fades into the road.
 const geom=new T.BufferGeometry(),ps=[],uv=[]
 for(const {hub,R,z} of r.rollers){
  const x=hub.position.x*(dual&&z>0?.912:1),W=dual&&z>0?.566:.36,D=R*1.082
  for(let [u,v] of [[0,0],[0,1],[1,1],[0,0],[1,1],[1,0]]){
   ps.push(x+(2*u-1)*W,.047,z+(2*v-1)*D);uv.push(u,v)
  }
 }
 geom.setAttribute('position',new T.Float32BufferAttribute(ps,3))
 geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 if(!contactMaterial20){
  const shade=new T.MeshBasicMaterial({map:softShadow,transparent:true,opacity:.92,color:0x07090b,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1})
  shade.userData.shared12=true
  contactMaterial20=shade
 }
 r.contact20=new T.Mesh(geom,contactMaterial20);r.contact20.renderOrder=-1;r.body.add(r.contact20)
}
let contactMaterial20

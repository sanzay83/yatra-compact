// Coach builder. Dimensions use metres, with the front at negative Z.
let rig16
const black16=0x161c21,chrome16=0xc5cdd2,seal16=0x0b1117,red16=0xb8161d
function quad16(c,a,b,d,e){
 color.set(c);for(let p of [a,b,d,a,d,e])point(...p)
}
function mesh16(parent,kind=''){
 const m=batch(parent)
 if(!m)return
 if(kind==='glass'){
 const glass=glass16()
 m.material=glass
 }else{
 if(kind)m.userData[kind]=true
 m.castShadow=m.receiveShadow=true
 }
 return m
}
let glazing16
function glass16(){
 if(!glazing16){
 glazing16=new T.MeshStandardMaterial({vertexColors:true,metalness:.32,roughness:.17,side:T.DoubleSide,envMap:custom12.probe||env,envMapIntensity:.76,transparent:true,opacity:.69,depthWrite:false})
 glaze18(glazing16);glazing16.forceSinglePass=true;glazing16.userData.shared12=true
 }
 return glazing16
}
function group16(parent,x=0,y=0,z=0){
 const g=new T.Group();parent.add(g);g.position.set(x,y,z);return g
}
// Horizontal sections with radiused corners and crowned front and rear faces.
function loft16(c,rows,r=.17,bow=.062){
 function ring([y,w,f,b]){
 let p=[],R=min(r,w*.48,(b-f)*.42)
 for(let [sx,sz,start] of [[1,-1,-pi/2],[1,1,0],[-1,1,pi/2],[-1,-1,pi]]){
 for(let j=0;j<=10;j++){
 let a=start+pi*j/20
 p.push([sx*(w-R)+R*cos(a),y,(sz<0?f+R:b-R)+R*sin(a)])
 }
 if(sx===sz)for(let j=1;j<12;j++){
 let u=j/6-1;p.push([-sx*u*(w-R),y,(sz<0?f:b)+sz*bow*(1-u*u)])
 }
 }
 return p
 }
 let lower
 for(let row of rows){
 let p=ring(row)
 for(let j=0;j<p.length;j++){
 let k=(j+1)%p.length
 if(lower)quad16(c,lower[j],p[j],p[k],lower[k])
 if(row===rows[0]||row===rows[rows.length-1]){
 let centre=[0,row[0],(row[2]+row[3])/2]
 color.set(c);for(let v of [p[j],p[k],centre])point(...v)
 }
 }
 lower=p
 }
}
function line16(c,p,q,width,depth=width){
 const a=new V(...p),b=new V(...q),mid=a.clone().lerp(b,.5)
 const rot=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new V(0,1,0),b.clone().sub(a).normalize()))
 box(c,mid.x,mid.y,mid.z,width,a.distanceTo(b),depth,rot.z,rot.y,rot.x)
}
function rounded16(c,x,y,z,w,h,r,axis=0){
 let prev
 for(let i=0;i<=24;i++){
 let k=i%24,a=k*pi/12,j=Math.floor(k/6)
 let u=(j===0||j===3?1:-1)*(w*.5-r)+r*cos(a),v=(j<2?1:-1)*(h*.5-r)+r*sin(a)
 let next=[x+(axis?0:u),y+v,z+(axis?u:0)]
 if(prev){color.set(c);point(x,y,z);point(...prev);point(...next)}
 prev=next
 }
}
function wheel16(g,side,R,trucker,dual){
 if(dual&&!generating24)inner20(side,R)
 const rim=R*(trucker?.58:.61)
 // Revolve a tyre section, including the bead, tread shoulders and rim lip.
 let rows=[[.001,.081,0x23282b],[rim*.92,.082,0x666969],[rim,.115,chrome16],[rim+.014,.116,0x14171b],[R*.84,.13,0x24272a],[R*.95,.112,0x202225],[R,.082,0x15181a],[R,-.127,0x17191c],[R*.92,-.155,0x171a1b],[0,-.155,black16]]
 for(let i=1;i<rows.length;i++){
 const v=(j,k)=>[side*rows[j][1],rows[j][0]*sin(k*pi/24),rows[j][0]*cos(k*pi/24)]
 for(let k=0;k<48;k++)quad16(rows[i][2],v(i-1,k),v(i,k),v(i,k+1),v(i-1,k+1))
 }
 for(let i=0;i<(generating24?0:48);i++){
 let a=i*pi/24
 for(let j of [-1,1])box(0x25292b,side*(j*.053-.015),R*.995*cos(a),R*.995*sin(a),.096,.012,R*.108,0,.21*j,a)
 }
 mesh16(g)
 for(let j of [.73,.88])part(torus12,0x424448,side*.129,0,0,R*j,R*j,R*j,0,pi/2)
 if(!trucker)return alloy21(g,side,rim)
 part(cyl,0xb1b6bb,side*.087,0,0,rim*1.77,.032,rim*1.77,pi/2)
 for(let i=0;i<(trucker?10:6);i++){
 let a=i*2*pi/(trucker?10:6)
 part(cyl,seal16,side*.108,rim*.693*cos(a),rim*.693*sin(a),rim*.292,.018,rim*.292,pi/2)
 part(cyl,0x667580,side*.128,rim*.36*cos(a),rim*.36*sin(a),.034,.054,.034,pi/2)
 }
 part(cyl,0x78868d,side*.14,0,0,rim*.57,.096,rim*.57,pi/2)
 part(cyl,chrome16,side*.193,0,0,rim*.48,.017,rim*.48,pi/2)
 mesh16(g,'chrome12')
}
function rebuild16(trafficBuild=false){
 const i=shape22(modelID()),q=car(),parent=fleet[state.k],d=q.l/2,w=q.w/2,h=q.h
 const bus=state.k===1,van=i===0||i===10,pick=i===6,truck=i!==11&&!bus&&!van&&!pick
 const custom=state.wraps[modelID()],premium=!trafficBuild&&typeof palette46==='function'?palette46(owned()):null,c=premium?.[0]??(Number.isInteger(custom.rgb17)?custom.rgb17:custom.color!=null?paints[custom.color]:owned()?.active?paints[owned().paint]:q.c)
 const accent=premium?.[1]??(Number.isInteger(custom.stripe17)?custom.stripe17:[0x14768b,0xffb929,0x118a91,0x852916,0xd85722,0xffc54e,0xb8c3c8,0xdf9740,0xa4d33d,black16,0xdf7837,0xffbb13][i])
 const f=-d,b=truck?f+2.45:pick?f+3.14:d
 let {sill,belt,top,rake,low,cap,lip}=dims20(i,bus,truck,van,pick,h)
 const profile23=designs23[modelID()];rake+=profile23[0];top+=profile23[1]
 const body=group16(details11),parts=group16(body)
 rig16={body,i,parts,rollers:[],devices:[],shell:null}
 const r=rig16,axles=running9?running9.wheels.filter(o=>o.parent===running9.g&&o.position.x>0).map(o=>[o.position.z,running9.r]):parent.userData.axles.filter(o=>o.a>0).map(o=>[o.z,o.R])
 // Inset steel chassis, driveline, axle tubes and mud flaps.
 box(0x202529,0,i===11?.308:.53,0,q.w-.54,i===11?.188:.25,q.l-.4)
 for(let [z,R] of axles){
 part(cyl,0x262c2d,0,R,z,R*.38,q.w-.18,R*.38,pi/2)
 for(let a of [-1,1]){
 const hub=group16(body,a*(w-.105),R,z),wheel=group16(hub)
 r.rollers.push({hub,wheel,z,R,a});mesh16(parts);wheel16(wheel,a,R,truck||bus,(truck||bus)&&z>0)
 box(0x181c1e,a*(w-.14),R*.78,z+R+.08,.29,R*1.25,.034)
 }
 }
 mesh16(parts)
 const spec={i,c,accent,bus,truck,van,pick,f,b,d,w,h,top,belt,cap,rake,low,lip,sill,custom}
 if(ref25(modelID()))build25(r,spec,axles)
 else if(i===11)sedan21(r,spec,axles)
 else {shell20(r,spec,axles);face20(parts,spec);mirrors20(parts,spec);finishCab16(r,spec);interior16(parts,spec);tailArt18(parts,spec);rear16(r,spec);vehicle19(r,spec)}
 if(!ref25(modelID())){equipment22(r,spec);style23(r,spec);nepal24(r,spec);frame20(r,spec);lampsFinish21(parts,spec)}compact16(parts,r.shell);addons26(r,spec);details28(r,spec);frameKit31(r,spec,axles);coachwork32(r,spec,trafficBuild);outfitting33(r,spec,trafficBuild);fittings34(r,spec,trafficBuild)
 if(trafficBuild)return
 if(typeof buildFleet46==='function')buildFleet46(r,spec)
 surfaces12()
 pose16(parent)
}
function finishCab16(r,s){
 const {i,c,accent,bus,truck,van,pick,f,b,d,w,h,top,belt,cap,rake,low,lip,sill,custom}=s
 const g=r.parts,ink=black16,silver=chrome16,cream=0xffe5ae
 const plate=custom.plate||'बा २ ख '+(2641+i*417)
 const title=custom.sign11||(i===9?'SCHOOL BUS':i===8?'CITY  •  ELECTRIC':i===7?'TOURIST  EXPRESS':truck?'शुभ यात्रा':'काठमाडौँ  •  पोखरा')
 const logo=custom.sticker||state.firm||['HIMAL EXPRESS','SAGARMATHA','NEPAL CARRIER','HILL WORKS','FUEL TRANSIT','ROAD KING','4 × 4','TOURIST DELUXE','ELECTRIC','SCHOOL BUS','PARCEL EXPRESS'][i]
 if(bus){
 loft16(i===8?0x333f40:0xcad1d2,[[h, .86,-1.86,1.98],[h+.21,.82,-1.62,1.81],[h+.255,.72,-1.43,1.68]],.18,.015)
 for(let j=-1;j<=1;j++){
 part(cyl,0x27343b,0,h+.261,j*.88,.714,.021,.714)
 for(let k=-3;k<=3;k++)box(0x73838c,0,h+.277,j*.88+.078*k,.53,.011,.017)
 }
 }
 for(let a of [-1,1]){
 if(van||bus){
  if(bus){
   for(let j=-2;j<=2;j++){
    box(0x1b232b,a*(w+.011),.842,j*1.09,.021,.811,.012)
    box(silver,a*(w+.03),1.098,j*1.09+.32,.037,.042,.186)
   }
  }
  box(ink,a*(w-.003),sill+.121,0,.024,.041,2*d-.58)
  if(!van||i===10||custom.sticker||state.firm)label(g,logo,bus?2.84:1.683,bus?.233:.148,a*(w+.033),bus?belt-.233:i===10?1.76:belt-.134,i===10?.92:0,'#162e3b','#f4e8c6',a*pi/2)
 }
 }
 mesh16(g)
 if(truck||pick){
 box(c,0,(top+belt)/2,b-.067,w*1.88,top-belt,.1)
 rounded16(0x1a303b,0,(top+belt)/2,b,1.47,(top-belt)*.64,.087)
 // Chassis rails, diesel tanks and side guards.
 for(let a of [-1,1]){
 box(0x353c40,a*.494,.72,1,.141,.21,2*d-2.28)
 if(truck&&i!==5){
 box(0x424949,a*(w-.279),.665,b+.88,.45,.493,1.24)
 for(let z of [.52,1.22])box(0x9a9c91,a*(w-.051),.67,b+z,.035,.473,.051)
 for(let j=0;j<2;j++)box(0xb3bdba,a*(w-.014),.52+j*.228,b+.85,.053,.079,1.48)
 }
 }
 if(i===4){
 const z=1.16
 part(cyl,0xc3cbcd,0,2.09,z,2.27,6.18,2.27,0,0,pi/2)
 for(let a of [-1,1]){
 bead12(0xb1bcbf,0,2.09,z+a*3.05,2.26,.48,2.26,0,0,pi/2)
 box(0xde4c1c,a*1.131,2.08,z,.043,.228,6.09)
 }
 for(let j=-2;j<=2;j++){
 part(cyl,0x405563,0,2.09,z+j*1.441,2.299,.077,2.299,0,0,pi/2)
 if(j%2===0)part(cyl,0x34424a,0,3.244,z+j*1.04,.48,.104,.48)
 }
 for(let a of [-1,1])box(ink,-.59+a*.18,1.945,d-.161,.035,2.62,.043)
 for(let j=0;j<10;j++)box(0x677780,-.59,.742+j*.26,d-.154,.39,.041,.044)
 label(g,'FUEL',.77,.261,0,2.082,d-.193,'#b92218')
 }else if(i!==5){
 let start=b+.045,len=d-start,mid=(d+start)/2,base=pick?.887:1.046,height=pick?.545:i===2?1.46:1.427
 box(ink,0,base-.065,mid,(w*1.98),.199,len)
 for(let a of [-1,1]){
 let x=a*(w-.066)
 box(i===2?0x176673:c,x,base+height*.5,mid,.123,height,len)
 for(let k=0;k<=(pick?2:7);k++){
 let z=start+.049+(len-.089)*k/(pick?2:7)
 box(i===2?0xf2bf53:truck?0x78351e:ink,a*w,base+height*.5,z,.084,height+.06,.088)
 }
 for(let j=0;j<3;j++)box(i===2?0xc7e0d4:0x463834,a*(w+.011),base+.044+j*(height-.094)/2,mid,.036,.035,len)
 if(i===2)label(g,logo,2.66,.36,a*(w+.055),1.89,mid,'#16314a','#ffc559',a*pi/2)
 }
 box(i===2?0x235563:c,0,base+height/2,d-.052,w*2,height,.103)
 box(c,0,base+height/2,start,w*2,height,.102)
 for(let j=0;j<4;j++)box(i===2?0xffb644:ink,0,base+j*(height-.06)/3,d+.02,w*1.96,.046,.035)
 if(i===2){
 mesh16(g,"paint12");cloth18(g,s)
 label(g,custom.art||'शुभ यात्रा',1.35,.31,0,1.79,d+.074,'#173745','#ffdd83')
 }
 }
 mesh16(g,'paint12')
 }else{
 // Full rear hatch, roof spoiler, recess for registration and vertical light towers.
 const back=d+.043,tailH=top-belt
 box(c,0,belt+tailH*.5,d-.112,w*1.89,tailH,.142)
 rounded16(0x10171c,0,belt+tailH*.487,back,w*1.83,tailH+.026,.125)
 rounded16(0x243e4b,0,belt+tailH*.49,back+.007,w*1.647,tailH-.087,.095)
 if(i===10)box(c,0,belt+tailH*.49,back+.026,.106,tailH+.026,.038)
 for(let j=0;j<7;j++)box(0x435661,0,belt+.12+j*tailH*.1,back+.017,w*1.54,.006,.009)
 box(0x292d33,0,belt+.122,back+.056,w*.82,.032,.028,.096)
 box(c,0,top+.097,d-.024,1.76*w,.086,.252)
 box(red16,0,top+.067,d+.11,.48,.038,.019)
 label(g,custom.sign11||custom.sticker||(state.art11?state.art11===1?'हिमाल  •  यात्रा':'शुभ यात्रा':title),w*1.36,.213,0,top-.21,back+.048,'#0c1e27','#ffc961')
 if(bus)for(let j=0;j<7;j++)box(ink,0,.824+j*.064,d+.075,w*1.15,.033,.053)
 else{
 box(silver,0,1.093,d+.065,w*1.34,.061,.043)
 box(0x243643,0,1.04,d+.063,.26,.034,.07)
 for(let a of [-1,1])box(ink,a*w*.728,.77,d+.043,.014,.66,.017)
 }
 }
 for(let a of [-1,1]){
 let x=a*(w-.159),y=truck||pick?.809:bus?1.19:.945
 let H=truck||pick?.286:bus?.824:.615,W=truck||pick?.344:.169
 if(truck||pick)x=a*(w-.234)
 rounded16(0x121b20,x,y,d+.108,W+.042,H+.055,.044)
 for(let j=-1;j<=1;j++){
 rounded16(j<0?0xd51d20:j?0xff8716:0xe9eddf,x,y+H*j*.32,d+.116,W,H*.272,.021)
 }
 }
 box(truck?0x272f35:ink,0,truck?.509:.401,d+.036,w*1.924,.139,.148)
 label(g,plate,.595,.159,0,truck?.655:bus?.588:.798,d+.126,'#831323','#fff')
 if(state.art11)label(g,state.art11===1?'हिमाल  •  यात्रा':'शुभ यात्रा',1.05,.21,0,bus?1.46:truck?1.37:1.42,d+.139,'#0a6466','#fff3a3')
 mesh16(g)
 // Door panels are hinged on the driver side and slide along the passenger side.
 for(let a of [-1,1]){
 const start=f+(bus?.34:truck?.23:pick?1.34:a<0?1.6:.44),len=bus?1.12:truck?1.29:pick?.864:1.056
 const panel=group16(r.body,a*(w+.018),0,start)
 r.devices.push({panel,a,start})
 if(a>0||bus||i===0){
 for(let z of [0,len])box(0x243039,0,(belt+lip)/2,z,.015,belt-lip,.014)
 if(a<0&&bus){
 box(ink,0,belt*.62,len/2,.049,belt*.69,len)
 box(0x224153,-.031,belt*.64,len/2,.034,belt*.53,len-.11)
 box(silver,-.057,belt*.64,len/2,.014,belt*.6,.044)
 }
 mesh16(panel)
 }
 const leaf=group16(panel)
 panel.userData.leaf=leaf
 box(c,0,(belt+lip)/2,len/2,.059,belt-lip,len)
 box(ink,0,(belt+top)/2,len/2,.054,top-belt,len)
 box(0x2e5060,a*.034,(belt+top)/2,len/2,.035,top-belt-.095,len-.117)
 mesh16(leaf)
 }
 if(state.roof11||state.kit10===2){
 const height=h+(bus?.365:.084)
 for(let a of [-1,1])box(ink,a*w*.69,height,f+rake+1.01,.05,.07,1.97)
 for(let j=0;j<5;j++)box(ink,0,height+.05,f+rake+.1+j*.45,w*1.52,.045,.038)
 if(state.roof11)for(let j=-1;j<=1;j++)box(state.roof11===2?0x3b5661:0x945b3a,j*.46,height+.24,f+rake+1.02,.448,.336,1.21)
 }
 if(state.kit10===1)for(let j=-2;j<=2;j++)box(0xff9a31,j*.31,h+.02,f+rake+.24,.174,.118,.18)
 mesh16(g)
}

function pose16(m){
 const r=rig16
 if(!r)return
 const i=r.i,q=car(),active=mode!=='menu'?tr:null,w=q.w/2
 for(const child of m.children){
 if(Object.values(m.userData.lights).includes(child))continue
 child.visible=child===details11||child===running9?.g||(!running9&&child.material?.map===softShadow)
 }
 if(running9)for(let child of running9.g.children){
 if(child===running9.cargo||child===running9.pivot||child.material?.map===softShadow)continue
 child.visible=false
 }
 for(let o of details11.children)if(o!==r.body&&o!==driver11&&o!==riders11&&o!==smoke11&&o!==box11)o.visible=false
 driver11.position.z=modelID()===3?1.217:i===6?.99:i===10?.23:i===11?.72:0
 if(i===11){
  driver11.position.y=-.065
  riders11.visible=false
  r.users21.forEach((m,n)=>m.visible=!!active?.loaded&&n<passengers24(active))
 }
 for(let item of r.rollers){
 const {a,z,hub,wheel,R}=item
 let actual=running9?running9.wheels.find(o=>o.parent===running9.g&&Math.sign(o.position.x)===a&&o.position.z===z):m.userData.axles.find(o=>o.a===a&&o.z===z)?.pivot
 hub.position.y=(actual?.position.y??R)+(active?.sag31||0)-(active?.spring31||0)*.51+a*(active?.lean31||0)*w*.7
 if(typeof hubTravel50==="function")hub.position.y+=hubTravel50(active,a,z)
 hub.rotation.y=active&&z<0&&z< -q.l*.11?active.steer*.39:0
 wheel.rotation.x=-(active?.wheelDist||0)/R
 }
 incidentWheels38(r.rollers,active)
 for(let {a,panel,start} of r.devices){
 const amount=a===1?+!!(active?.right11||walking&&nearDoor22()):state.k===2?0:active?.door?1:clamp(min(active?.handling||boarding||0,(active?.contract?.line28?4.5:2.65)-(active?.handling||boarding||0))/.42,0,1)
 panel.rotation.y+=((a===1?amount*1.12:i===11?-amount*1.072:0)-panel.rotation.y)*.21
 panel.position.z+=((a<0&&i!==11?amount*1.16:0)+start-panel.position.z)*.21
 panel.userData.leaf.visible=abs(panel.rotation.y)>.04||panel.position.z>start+.04
 }
 if(r.contact20)r.contact20.position.y=(active?.network&&active.x>1160?.049:0)-(state.lift11-1)*.083-(active?.bounce||0)
 fittings19(r,active);flex22(r,active)
 const opening=active&&(active.rear11||active.handling&&state.k===2)
 r.flap.rotation.x+=((opening?-1.41:0)-r.flap.rotation.x)*.17
 r.hatch.visible=abs(r.flap.rotation.x)>.024;motion26(r,active);dust31(r,active)
 if(i===5)r.hatch.parent.position.z=1.39
 if(i===5)r.hatch.parent.rotation.y=active?.hitch||0
 poseCab32(r,active)
 const damage=active?.damage||0,side=active?.dent||1
 if(r.damage!==damage||r.side!==side){
 r.damage=damage;r.side=side
 const localized=active?.damage38&&damageProfile38(active)
 const v=r.shell.geometry.attributes.position;v.array.set(r.original)
 if(damage)for(let j=0;j<v.count;j++){
 let x=v.getX(j),y=v.getY(j),z=v.getZ(j),zone=state.k===1?.84:state.k===2?.68:.56,focus=active?.side32||0,fold=clamp((-side*z-q.l/2+zone)/zone,0,1)*min(state.k===2?.23:.36,damage*.008)*(1-.63*min(1,abs(x-focus*w)/max(.38,w)))*(y>q.h*.76?.18:1)
 v.setXYZ(j,x*(1-fold*.14)-incidentPanelDent38(localized,x,y,z,w,q.l,q.h),y+fold*.17*sin(9*x)+fold*.082*cos(25*y),z+side*fold*(.84+.15*cos(y*18+x*9)))
 }
 v.needsUpdate=true;if(r.shell.geometry.attributes.normal)r.shell.geometry.computeVertexNormals()
 }
 for(let [name,group] of Object.entries(m.userData.lights)){
 if(!active){group.visible=false;continue}
 for(let o of group.children){
 const a=Math.sign(o.position.x),beam=name==='beam',cargo=state.k===2&&i!==10
 o.position.set(a*(w-(beam?.25:cargo?.234:.152)),beam?(cargo?.835:.89):(cargo?.81:state.k===1?1.19:.945)+(name==='brake'?-.14:.14),beam?-q.l/2-.173:q.l/2+.134)
 o.scale.set(beam?.292:cargo?.31:.148,beam?.118:.092,.024)
 if(i===11){
  o.position.set(a*(beam?.546:.676),beam?.651:name==='brake'?.702:.761,beam?-2.272:2.207)
  o.scale.set(beam?.265:.184,.061,.022)
 }
 }
 }
 if(typeof showCustom38==='function')showCustom38()
}
// Seal and bench details are inside the glass, never attached to the camera.
function interior16(g,{i,f,b,d,w,h,top,belt,cap,rake,low,van,bus,truck,pick,c,accent,custom}){
 const y=belt+.17,driver=f+(pick?2.03:van?1.24:1.09)
 const chair=bus?0x3f566e:0x3b454e
 for(let z=driver;z<b-.28;z+=bus?1.03:.947){
 for(let a of [-1,1]){
 let x=a*(w-.407)
 box(chair,x,y+.086,z+.17,.445,.612,.146,0,0,.134)
 bead12(chair,x,y+.475,z+.217,.352,.217,.148)
 if(bus)box(0xe9e4da,x,y+.321,z+.199,.456,.18,.171,0,0,.134)
 }
 if(truck||pick||i===10)break
 }
 box(0x253440,0,belt+.023,f+low+.381,w*1.73,.116,.53)
 part(torus12,0x17212b,w*.53,belt+.158,driver-.35,.21,.21,.21,0,0,-.61)
 box(0x252c33,0,top-.15,f+rake+.072,.34,.094,.079)
 box(0x282e33,0,top-.072,f+rake+.09,.046,.142,.028)
 mesh16(g)
 for(let a of [-1,1]){
 // Body seams, belt mouldings, protective step edges.
 const cabZ=f+(pick?2.26:truck?1.795:bus?1.61:1.575)
 const x=a*(w+.009)
 let seg=bus?d-1.26:truck||pick?b-.28:d-.28
 box(0x313f49,x,belt-.047,(cabZ+seg)/2,.024,.024,seg-cabZ)
 if(van){
 box(0x596065,x,belt-.109,.58,.025,.032,2.42)
 box(0x363e41,x,.493,.08,.031,.063,2.33)
 for(let z of [f+1.64,d-1.13]){
 box(0x4b5254,x,.617,z,.013,.44,.014)
 box(0x485056,x,1.01,z,.019,.39,.014)
 }
 if(i===10){
 const u=a*(w-cap*.25+.008)
 for(let dz of [-1,1])line16(0x929489,[u,belt+.176,dz<0?f+1.74:b-.285],[a*(w-cap*.55),top-.179,dz<0?f+1.74:b-.285],.018)
 }
 }
 if(truck){
 let sidePanel=a*(w+.012)
 box(0x1e303c,sidePanel,belt-.24,f+1.21,.034,.081,1.86)
 box(0xffdb84,sidePanel,belt-.17,f+1.21,.031,.043,1.86)
 box(0x172935,sidePanel,1.086,f+.49,.052,.249,.515)
 for(let j=0;j<4;j++)box(0x737f81,a*(w+.04),1.001+.055*j,f+.49,.041,.021,.418)
 for(let j=0;j<5;j++)box(0x16262e,a*(w-.033),top-.144-j*.108,b-.166,.039,.067,.17)
 line16(black16,[a*(w-.021),belt,f+1.63],[a*(w-.067),top,f+1.63],.053)
 for(let j=0;j<2;j++)line16(black16,[a*(w-.014),belt+.055+j*.44,f+.319],[a*(w+.158),belt+.14+j*.234,f+.29],.037)
 }
 if(bus){
 for(let z of [f+1.64,b-1.34])box(0x172b33,x*.994,1.117,z,.027,.838,.023)
 for(let j=0;j<9;j++)box(0x14232e,x,1.061+j*.053,b-.855,.028,.024,.982)
 for(let j=0;j<6;j++)box(0xf49d1b,a*(w-.055),top+.16,f+.75+j*(2*d-1.42)/5,.034,.052,.118)
 }
 }
 mesh16(g)
 if(i===8){
 for(let z of [1.31,1.99]){
 box(black16,-w-.028,1.36,z,.046,2.07,.634)
 box(0x283e4c,-w-.06,1.435,z,.031,1.687,.525)
 }
 }
 if(i===9){
 for(let a of [-1,1]){
 box(black16,a*w,belt-.341,0,.05,.087,d*1.91)
 for(let k=0;k<3;k++)box(0x37454b,a*(w-.012),belt+.21+k*.161,.34,.043,.031,2*d-.97)
 for(let j=0;j<2;j++)part(cyl,j?0xf8a526:0xbc1c17,a*(w-.23-j*.161),top+.162,f+rake-.093,.124,.084,.124,0,0,pi/2)
 }
 }
 if(truck&&i!==5)for(let a of [-1,1]){
 box(0x24272a,a*.978,.54,d-.469,.44,.946,.07)
 for(let j=0;j<3;j++)box(0xb9ac93,a*.978,.17+j*.043,d-.428,.386,.018,.032)
 }
 if(bus||van){
 for(let a of [-1,1]){
 box(c,a*(w-.097),belt+(top-belt)*.485,d-.117,.129,top-belt,.156)
 if(bus)for(let j=0;j<3;j++)box(0xf9862b,a*(w-.249),top+.096+j*.044,d-.003,.105,.027,.078)
 }
 }
 mesh16(g)
}
function compact16(parent,exclude){
 // Batch the fixed, non-interactive surfaces by finish. Moving doors and wheels stay separate.
 const groups=new Map()
 for(const m of parent.children){
 if(!m.isMesh||m===exclude||m.material!==mat&&m.material!==glazing16)continue
 const key=m.material===glazing16?'glass':m.userData.chrome12?'chrome12':m.userData.paint12?'paint12':''
 if(!groups.has(key))groups.set(key,[])
 groups.get(key).push(m)
 }
 for(const [kind,meshes] of groups){
 if(meshes.length<2)continue
 const geo=new T.BufferGeometry(),dst=new T.Mesh(geo,meshes[0].material)
 for(const key of ['position','color','normal']){
 let length=0;for(const m of meshes)length+=m.geometry.attributes[key].array.length
 const array=new Float32Array(length);let offset=0
 for(const m of meshes){let data=m.geometry.attributes[key].array;array.set(data,offset);offset+=data.length}
 geo.setAttribute(key,new T.BufferAttribute(array,3))
 }
 if(kind&&kind!=='glass')dst.userData[kind]=true
 dst.castShadow=dst.receiveShadow=kind!=='glass'
 parent.add(dst);for(const m of meshes){parent.remove(m);m.geometry.dispose()}
 }
}
function rear16(r,s){
 const {i,w,d,bus,truck,pick,c,belt,top}=s
 const base=truck||pick?.96:bus?.68:.49,high=truck||pick?(pick?1.36:2.47):bus?1.59:top-.022
 const depth=(i===5?9.59:d+.165)
 const group=group16(r.body)
 const container=i===5
 const height=container?2.86:high-base
 const width=container?1.97:w*1.36
 r.hatch=group16(group,0,base+height,depth)
 box(0x121b22,0,-height*.5,-.019,width,height,.038)
 for(let j of [-1,1]){
 box(0x5d696b,j*width*.48,-height*.5,.012,.047,height,.049)
 box(0x4d3926,j*width*.235,-height+.19,.04,width*.42,.337,.07)
 }
 mesh16(r.hatch)
 const flap=r.flap=group16(r.hatch)
 box(container?0x236c74:c,0,-height*.5,0,width,height,.058)
 box(0x303638,0,-height+.087,.042,.234,.062,.039)
 if(!truck&&!pick&&!bus){
 box(0x203648,0,-height*.26,.039,width*.87,height*.414,.038)
 box(0x122331,0,-height*.26,-.039,width*.87,height*.414,.038)
 }
 mesh16(flap)
}

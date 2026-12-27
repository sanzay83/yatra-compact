// Bodies use family-specific hard points. Gear, mass, price and ownership are independent.
const line22=[
 ['City hatch','सिटी ह्याच',0,3,62,0xe3ede9,1.735,4.24,1.51,4.05,26,11,24200,900,224],
 ['Metro electric','मेट्रो इलेक्ट्रिक',0,4,74,0x3193a8,1.735,4.24,1.51,5.39,31,11,78200,1620,310],
 ['Himal 16 commuter','हिमाल १६',0,15,46,0xf4eadb,1.95,5.915,2.28,3.61,24,0,53500,2620,1200],
 ['Valley minicoach','उपत्यका मिनीबस',1,23,41,0xf3e8cb,2.29,7.82,3.01,3.14,22,1,83600,4850,1970],
 ['Summit 4WD','शिखर फोर ह्विल',0,5,48,0x384e48,1.735,4.24,1.51,4.17,28,11,69200,1890,395],
 ['Farm utility','कृषि पिकअप',2,2,51,0x9b4833,1.98,5.56,2.02,3.85,24,6,45700,2090,1940],
 ['Nightliner XL','रात्रि डिलक्स',1,36,31,0x26366c,2.56,12.12,3.84,2.36,22,7,155000,11850,3200],
 ['Granite 8×4','निर्माण टिपर',2,16,26,0xd48120,2.56,8.39,3.27,1.71,16,3,113000,9350,16000],
 ['Rescue van','एम्बुलेन्स',0,2,56,0xfff9eb,2.07,5.81,2.7,4.75,30,0,63700,2690,480],
 ['School shuttle','स्कुल भ्यान',0,10,49,0xffb400,1.96,5.22,2.41,3.45,20,0,42600,2080,780],
 ['Road King 6×4','रोड किङ',2,12,29,0x194c98,2.48,9.04,3.72,1.86,19,2,107500,7700,12000],
 ['Bagmati EV 16','बागमती इभी १६',0,15,66,0xd1e6e5,1.99,5.84,2.44,4.58,27,0,75500,2550,1150]
]
if(globalThis.yatraBasic63)line22.push(
 ["Apex GT","एपेक्स जीटी",0,1,62,0xc72835,1.80,4.24,1.40,6.8,56,11,0,1250,150],
 ["Summit Sport","समिट स्पोर्ट",0,1,67,0x2469ce,1.83,4.24,1.42,7.4,61,11,0,1340,150],
 ["Valley RS","भ्याली आरएस",0,1,70,0xe9ab2c,1.85,4.24,1.39,8.0,65,11,0,1290,150]);
const shape22=i=>i>=12?line22[i-12][11]:i
const taxi22=i=>[11,12,13,16].includes(i)
for(let [j,row] of line22.entries()){
 let [en,np,k,load,hz,c,w,l,h,acc,top,shape,price,tare,payload]=row
 catalogue.push(row.slice(0,11));stickers.push(price);mass13.push([tare,payload])
 variantSpecs.push({...specs[k],load,c,w,l,h,acc,top,stop:j>=12?[10.2,10.8,11.4][j-12]:[7,5.45,5.2][k]})
 horns19.push([328+j*13,417+j*14])
}
function equipment22(r,s){
 const {w,h,f,d,truck,bus,van,pick,i,c}=s,id=modelID(),g=r.parts
 r.motors22=[];r.links22=[]
 if(i===11&&id!==11&&id<24){
  // Lifted passenger greenhouse above the belt. Crossovers get a luggage deck.
  const tall=id===16?.32:id===13?.19:.116
  r.body.scale.set(id===12?.94:1.047,1,id===12?.89:1.023)
  for(const obj of g.children){
   if(!obj.isMesh||obj.material.map||obj.material===lamps21)continue
   const p=obj.geometry.attributes.position
   for(let k=0;k<p.count;k++){
    let y=p.getY(k),z=p.getZ(k),a=clamp((y-.92)/.49,0,1)
    p.setY(k,y+a*tall);if(z>.58)p.setZ(k,z+a*.339)
   }
   p.needsUpdate=true;obj.geometry.computeVertexNormals();soften18(obj.geometry)
  }
  for(let o of g.children)if(o.isMesh&&o.material.map&&o.position.y>1.5)o.position.y+=tall
  r.original=r.shell.geometry.attributes.position.array.slice()
  for(let a of [-1,1]){
   box(0x142328,a*.53,1.511+tall,.524,.054,.059,1.385)
   box(0x172331,a*.855,.252,0,.084,.12,1.87)
   if(id===16)box(0xb9bec0,a*.91,.224,0,.128,.046,1.69)
  }
  box(id===13?0x17d1d6:0x19252b,0,.492,-2.287,1.01,.028,.016)
  if(id===16)for(let k=-2;k<=2;k++)box(0x909698,.184*k,.62,-2.294,.041,.16,.02)
 }
 if(id>=14&&id<22&&i!==11){
  const name=['TOURIST  •  NEPAL','VALLEY  /  23','','KRISHI  •  कृषि','NIGHTLINER  XL','GRANITE  /  16 T','AMBULANCE  •  102','SCHOOL VAN'][id-14]
  const paint=[0x177583,0x854937,0,0xe7b244,0xd2924e,0x292e30,0x147868,0x202629][id-14]
  for(let a of [-1,1]){
   let length=pick||truck?1.85:d*1.54,z=pick||truck?f+1.29:0,y=bus?1.429:truck?1.19:pick?.948:1.038
   box(paint,a*(w+.035),y,z,.024,.175,length)
   label(g,name,min(length-.05,2.27),.165,a*(w+.056),y,z,'#102732','#fff5cf',a*pi/2)
   if(id===20)for(let b of [-1,1])box(0x0c8a77,a*(w+.046),1.621,1.407,.025,b===1?.52:.154,b===1?.154:.52)
   if(id===18)for(let k=0;k<9;k++)box(0xc5a379,a*(w-.098),2.59,f+2.477+k*.992,.044,1.172,.148)
   if(id===17||id===19)for(let k=0;k<5;k++)box(0x233038,a*(w+.014),id===17?1.27:1.985,d-.225-.49*k,.044,id===17?.947:1.742,.068)
  }
  if(id===20||id===21){
   box(0x162533,0,h+.087,f+1.28,1.44,.112,.263)
   for(let a of [-1,1]){
    box(id===21?0xffb12a:a<0?0xed3333:0x3679fb,.404*a,h+.179,f+1.28,.554,.128,.22)
   }
  }
 }
 // Chassis rails, exhaust, steering links and suspension travel.
 for(let a of [-1,1]){
  box(0x252c31,a*w*.54,i===11?.212:.391,0,.087,.103,d*1.62)
  if(id!==13&&id!==8&&a===1)part(cyl,0x747570,.462,i===11?.22:.368,d-.39,.094,.827,.094,0,0,pi/2)
 }
 mesh16(g,'chrome12')
 for(let v of r.rollers){
  let spring=group16(r.body,v.hub.position.x*.696,v.R,v.z)
  for(let k=0;k<6;k++)part(cyl,k%2?0x454b50:0x899398,0,.049*k,0,.089,.045,.089)
  mesh16(spring);r.links22.push([spring,v])
 }
 if([20,21].includes(id))for(let a of [-1,1]){
  const b=new T.Mesh(new T.BoxGeometry(.555,.129,.23),new T.MeshBasicMaterial({color:id===21?0xffca31:a===1?0x398fff:0xff2819}))
  b.position.set(.404*a,h+.183,f+1.28);r.body.add(b);r.motors22.push(b)
 }
}
function flex22(r,active){
 if(r.window22){
  const pane=r.window22
  pane.scale.y+=((active&&windowDown?.052:1)-pane.scale.y)*.145
  pane.position.y=pane.userData.belt*(1-pane.scale.y)
 }
 if(r.mirror22){
  const a=r.mirror22,fold=active?.fold22?.855:1
  a.scale.x+=(fold-a.scale.x)*.16
 }
 for(const [spring,v] of r.links22){
  spring.position.y=v.hub.position.y
  spring.scale.y=clamp(1+(v.R-v.hub.position.y)*2.98,.5,1.6)
  const load=active?.loaded?.019:0,press=(active?.flat&&v.z<0&&v.a<0?.12:0)+load
  v.wheel.scale.set(1+press*.48,1-press,1-press)
  v.hub.position.y-=press*v.R
 }
 r.motors22.forEach((o,i)=>o.visible=!!active&&active.engine&&(modelID()===20?active.siren22:active.handling||active.door)&&((active.clock*5|0)%2===i))
}
const pod22=group16(panel21),grips22=[],shifter22=group16(pod22),idol22=group16(pod22)
const dashMap22=document.createElement('canvas');dashMap22.width=324;dashMap22.height=164
const navTex22=new T.CanvasTexture(dashMap22);navTex22.colorSpace=T.SRGBColorSpace
const navPanel22=plate21(panel21,new T.MeshBasicMaterial({map:navTex22,toneMapped:false}))
let mapAt22=0
function assemble22(){
 for(let a of [-1,1]){
  let arm=group16(pod22)
  bead12(0x171e23,0,0,0,.178,.231,.147)
  for(let j=0;j<4;j++)bead12(0x353c40,-a*.039,.087-.043*j,.032,.118,.051,.092)
  bead12(0x25282d,-a*.074,-.028,.075,.086,.122,.079,-a*.53)
  part(cyl,0x183a44,.031*a,-.267,-.012,.161,.391,.159,a*.157)
  part(cyl,0xb68c52,.011*a,-.131,0,.159,.026,.169)
  mesh16(arm);grips22.push(arm)
 }
 part(cyl,0x8a9296,0,.151,0,.046,.329,.046)
 bead12(0x212932,0,.322,0,.151,.151,.158);bead12(0x919ba1,0,.37,.01,.112,.065,.126);mesh16(shifter22)
 for(let j=0;j<10;j++)bead12(j%2?0xc97419:0xf1b43a,.11*cos(j*.628),.029,.069*sin(j*.628),.064,.049,.051)
 bead12(0xd9a548,0,.08,0,.116,.128,.105);bead12(0xf1c679,0,.16,0,.071,.077,.073)
 part(cyl,0x8e4515,0,.009,0,.298,.027,.176);mesh16(idol22)
}
assemble22()
let lastGear22,grab22=0
function interior22(mid,y,R,wide,top){
 pod22.position.set(0,0,-.505);pod22.scale.setScalar(.505)
 const now=performance.now(),gear=driveGear()
 if(lastGear22!==gear){grab22=now;lastGear22=gear}
 const reach=sin(pi*clamp((now-grab22)/670,0,1))
 shifter22.position.set(mid-.746,-1.115,0);shifter22.rotation.z=(tr.rev?.35:((tr.gear||1)%2?.13:-.13))
 grips22.forEach((arm,i)=>{
  let a=i?1:-1,angle=(i?.32:pi-.32)+.69*Math.tanh(wheel.rotation.z)
  arm.position.set(mid+R*.455*cos(angle),y-.334+R*.455*sin(angle),0)
  if(!i)arm.position.lerp(new V(mid-.746-.32*shifter22.rotation.z,-.79,.021),reach)
  arm.rotation.z=.12*a+.155*sin(angle);arm.visible=state.gloves22!==false
 })
 idol22.position.set(-wide*.74,top-.024,0);idol22.visible=state.decor22!==false
 navPanel22.visible=state.dashGPS22!==false&&isWorld()
 project21(navPanel22,wide*(heavy17()?-.366:-.188),top-.151,wide*(heavy17()?.216:.226),.184,.778)
 if(navPanel22.visible&&now>mapAt22){
  mapAt22=now+240
  const c=dashMap22.getContext('2d'),g=guide8(),mapEl=document.getElementById('map')
  c.fillStyle='#061721';c.fillRect(0,0,324,164)
  if(mapEl?.width)c.drawImage(mapEl,5,8,157,148)
  c.fillStyle='#ffc764';c.font='bold 29px sans-serif';c.fillText(g.text,169,61,149)
  c.font='bold 20px sans-serif';c.fillStyle='#c8eee4';c.fillText(stopName(tr.goal),169,105,148)
  c.fillText((g.dist/1000).toFixed(2)+' km',169,133,148);navTex22.needsUpdate=true
 }
}

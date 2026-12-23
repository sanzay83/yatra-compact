// Roadside detail lives and dies with its streamed cell. No new collision volumes across lanes.
const glints32=Array.from({length:5},()=>new T.Vector4(0,0,0,0))
let lastGlint32=-1000
function reflect32(t){
 if(t-lastGlint32<115)return
 lastGlint32=t
 for(const p of glints32)p.w=0
 if(state.eco||saver31||wet()<.05||state.quality<1)return
 const near=[],lamps=[]
 function add(list,item,limit){
  if(item[0]>78||list.length>=limit&&list.at(-1)[0]<=item[0])return
  list.push(item);list.sort((a,b)=>a[0]-b[0]);if(list.length>limit)list.pop()
 }
 for(const a of shuttles)if(a.active&&a.m.visible&&!crossLevel29(a,tr)){
  const x=a.x-tr.x,z=a.z+tr.s
  if(abs(x)>78||abs(z)>78)continue
  const dx=sin(a.m.rotation.y),dz=cos(a.m.rotation.y),red=x*dx+z*dz<0
  const l=a.spec24.l*(red?.5:-.5)
  add(near,[Math.hypot(x,z),a.x+l*dx,a.z+l*dz,red?1:0,red&&a.brake?1:.23+.56*dusk18.value],3)
 }
 if(dusk18.value>.28&&!tr.deck29)for(const c of active28.values())if(c.g.visible)for(const p of c.light)
  add(lamps,[dist8(p.x,p.z,tr.x,-tr.s),p.x,p.z,2,1.17*dusk18.value],2)
 let j=0;for(const [,x,z,a,b] of near.concat(lamps))glints32[j++].set(x,z,a,b)
}
function laneHint32(r,x,z,next,text){
 const e=nearest28(r.x,-r.s,r.deck29||0).e
 if(!e||e.w<7.5||dist8(x,z,r.x,-r.s)>93)return text
 const dx=next[0]-x,dz=next[1]-z,u=(dz*sin(r.yaw)-dx*cos(r.yaw))/max(1,Math.hypot(dx,dz))
 const label=u>.48?L('Left lane','बायाँ लेन'):u<-.48?L('Right lane','दायाँ लेन'):L('Keep lane','लेनमै')
 return text+' · '+label
}
function paving32(c,e){
 const {i,l,w}=e
 if(l<36||i%3===0&&i%23!==1)return
 const t=l*(.33+(i%7)*.047),s=i%2?1:-1,k=s*w*.49
 if(i%4===1){
  ribbon28(e,t-1.62,t+1.71,k-1.06,k+.99,0x363a3d,.069)
  ribbon28(e,t-1.53,t+1.64,k-.98,k+.89,0x414548,.074)
 }
 let p=lineSide28(e,t-1.2,k-.7,.085)
 for(let j=1;j<=6;j++){
  const q=lineSide28(e,t-1.2+j*.37,k-.7+.2*j+.13*sin(i+j*12.1),.084)
  line16(0x25282a,p,q,.024,.017)
  if(j===4)line16(0x343535,q,lineSide28(e,t+.74,k-.51,.08),.019)
  p=q
 }
 if(l>119&&i%23===1&&!e.narrow){
  for(let j=-4;j<=4;j++){
   const v=(j+4)*.125
   ribbon28(e,l*.5+j*3-1,l*.5+j*3+.82,s*(w-1.55-.45*sin(pi*v))-.065,s*(w-1.55-.45*sin(pi*v))+.065,0xf3b52d,.103,5)
  }
  const [X,Y,Z]=lineSide28(e,l*.5-18*s,s*(w+1.24),0)
  if(open31(c,[X,Y,Z],.75))tag28(c.g,'काम हुँदैछ  •  MERGE',3.32,.82,X,Y+1.38,Z,'#a1431d',e.angle+(s>0?pi:0))
 }
}
function deckDetail32(c,e,pos,low){
 // Fixtures follow the same interpolated normals and elevation as the playable surface.
 for(let j=0;j<e.l-1;j+=11)for(const sign of [-1,1]){
  const a=pos(j,sign*8.39,low?.37:.56),b=pos(min(e.l,j+7.3),sign*8.39,low?.37:.56)
  line16(low?0x36383b:0x777d80,a,b,.079,.085)
  if(low){
   const p=pos(j,sign*8.38,1.24)
   box(0xe7e0cf,...p,.11,.84,.47,0,e.angle)
   c.glow.push([0xffba42,...pos(j,sign*8.31,1.25),.082,.16,.36,0,e.angle])
  }else{
   line16(0x606669,pos(j,sign*8.5,.74),pos(j,sign*8.5,1.29),.077)
   line16(0x8a9497,pos(j,sign*8.51,1.06),pos(min(e.l,j+11),sign*8.51,1.06),.068)
  }
 }
}
function detailSite32(c,l,x,z){
 const y=ground8(x,z)
 if(l.num===3||l.num===85){
  const r=l.num===3?2.26:2.81
  for(let j=0;j<4;j++){
   const a=j*pi/2
   const pt=(u,v,h)=>[x+r*(u*cos(a)+v*sin(a)),y+r*h,z+r*(v*cos(a)-u*sin(a))]
   for(const side of [-1,1]){
    part(ball12,0xfaf5e4,...pt(.61*side,1.393,5.58),r*.91,r*.294,r*.125,0,a)
    part(ball12,0x16304f,...pt(.59*side,1.448,5.58),r*.246,r*.263,r*.089,0,a)
    line16(0x1c2735,pt(.18*side,1.417,5.75),pt(.71*side,1.417,5.87),.056*r)
    line16(0x1c2735,pt(.71*side,1.417,5.87),pt(1.15*side,1.417,5.75),.049*r)
   }
   part(ball12,0xb92c21,...pt(0,1.4,5.86),.3,.32,.24)
   for(let k=-3;k<=3;k++){
    const u=k*(l.num===85?1.04:.85)
    part(cyl,0xac7c37,...pt(u,4.69,1.02),.59,1.18,.56)
    part(cyl,0x693827,...pt(u,4.69,1.27),.66,.14,.66)
   }
  }
 }else if(l.num===15||l.num===7){
  const airport=l.num===15
  for(let j=-2;j<=2;j++){
   const X=x+j*5.8
   if(airport){
    for(const d of [-1,1])box(0x265567,X+2.2*d,y+2.2,z+8,.19,4.52,.2)
    box(0x223d4c,X,y+3.28,z+8.2,4.4,.76,.23)
    tag28(c.g,'GATE   0'+(j+3),3.51,.53,X,y+3.28,z+8.36,'#17384d')
    for(const d of [-1,1])flat28(X+d*1.56,z+14,.11,6.3,0,0xffeda8,.08)
    if(abs(j)===1&&vergeFree29(X,z+14,3.2))c.pending.push([j===1?23:21,X,ground8(X,z+14),z+14,pi])
   }else{
    box(0xf4e6c2,X,y+1.21,z+7.73,2.74,2.47,.77)
    box(0x2d4951,X,y+1.52,z+8.14,2.17,1.1,.1)
    tag28(c.g,['पोखरा','धरान','चितवन','बुटवल','नेपालगञ्ज'][j+2],2.54,.71,X,y+2.64,z+8.16,'#882f26')
   }
  }
 }
}
const locations32={0:['कलंकी','THANKOT   ↖    ↗   KIRTIPUR',0x326866],20:['ग्वार्को','SATDOBATO   •   KOTESHWOR',0x395378],18:['कोटेश्वर','BHAKTAPUR   ↗    ↖   TINKUNE',0x1c594c],17:['तीनकुने','AIRPORT   ↗    ↖   BANESHWOR',0x1d5366],57:['नयाँ बानेश्वर','NEW BANESHWOR',0x4e6170],29:['त्रिपुरेश्वर','TRIPURESHWOR',0x8c412b],60:['थापाथली','THAPATHALI',0x544333],59:['माइतीघर मण्डला','MAITIGHAR',0x883123]}
function locality32(c,l){
 const n=l.num,style=locations32[n]
 if(!style)return
 const radius=n===59?5.7:n===57||n===60||n===29?6.4:2.35
 // Avoid the through carriageway, mapped structures and passenger bays. Prefer the nearest free plot.
 let spot=null
 for(let d=10;!spot&&d<67;d+=4)for(let k=0;k<20;k++){
  const a=l.yaw27+k*pi/10,x=l.x+d*sin(a),z=l.z+d*cos(a),p=[x,ground8(x,z),z]
  if(Math.floor(x/200)!==c.i||Math.floor(z/200)!==c.j||!open31(c,p,radius)||c.rivers.some(r=>dist8(x,z,r[0],r[1])<r[4]+radius))continue
  spot=p;break
 }
 if(!spot) {
  const a=l.yaw27,[x,z]=junctions[l.id]
  tag28(c.g,style[0]+'   /   '+style[1].toUpperCase(),9.8,1.06,x,ground8(x,z)+6.92,z,'#1c4e55',a+pi)
  return
 }
 const [x,y,z]=spot,ang=Math.atan2(l.x-x,l.z-z)
 const P=(u,h,v)=>[x+u*cos(ang)+v*sin(ang),y+h,z-u*sin(ang)+v*cos(ang)]
 const B=(col,u,h,v,w,H,D)=>box(col,...P(u,h,v),w,H,D,0,ang)
 if(n===59){
  for(let j=0;j<6;j++)part(cyl,[0x978471,0x932f25,0xd4ad62,0x9d2921,0xf1ebd0,0x215263][j],x,y+.086+j*.091,z,10.57-j*1.5,.15,10.57-j*1.5)
  for(let j=0;j<24;j++){
   const a=j*pi/12
   part(rock,j%2?0xc1352a:0xe4af32,x+sin(a)*4.29,y+.32,z+cos(a)*4.29,.74,.47,.74)
   line16(0xf1d198,[x+sin(a)*2,y+.57,z+cos(a)*2],[x+sin(a)*3.54,y+.4,z+cos(a)*3.54],.072)
  }
  B(0xbcbabc,0,6,0,.145,12,.145)
  for(let j=0;j<2;j++){
   const A=P(0,12-1.43*j,0),D=P(0,10.31-1.43*j,0),E=P(2.17+j*.51,10.31-1.43*j,0)
   quad28(0xbf163f,A,D,E,E);line16(0x243865,A,E,.087);line16(0x253665,D,E,.084)
   part(rock,0xfdf3e8,...P(.59,10.78-1.43*j,.025),.44,.44,.078,0,ang)
  }
 }else if(radius>6){
  const shop=n===57,h=shop?16:10
  B(shop?0x74929a:0x964c39,0,h/2-.39,0,9,h+.95,6)
  for(let k=0;k<h/3-1;k++)for(let i=-2;i<=2;i++){
   B(shop?0x294954:0x3a2722,1.72*i,k*3+2,3.09,shop?1.62:1.21,2.1,.19)
   B(0xe2dbbf,1.72*i,k*3+3,3.24,1.76,.17,.59)
  }
  B(0x42474a,0,h+.18,0,9.51,.33,6.77)
  if(!shop)for(let j=0;j<4;j++)B(j%2?0x653325:0x89402a,0,h+.39+j*.3,0,10-j,.3,7.5-j)
  tag28(c.g,shop?'बानेश्वर  •  PLAZA':n===29?'खेलकुद  •  SPORTS':'थापाथली  •  AUTO',8.3,1.16,...P(0,3.85,3.42),'#814033',ang)
  const poly29=[[-4.5,-3],[4.5,-3],[4.5,3],[-4.5,3]].map(([u,v])=>{const [x,,z]=P(u,0,v);return [x,z]})
  c.blocks.push({x,z,w:5.5,d:5.5,poly29,special29:true})
 }else{
  for(let u of [-1.74,1.74])B(0x656968,u,2.24,0,.146,4.78,.148)
  B(style[2],0,3.89,0,4.4,1.73,.18)
  tag28(c.g,style[0],4.22,.87,...P(0,4.21,.11),'#155041',ang)
  tag28(c.g,style[1].toUpperCase(),4.22,.58,...P(0,3.53,.11),'#165142',ang)
  if(n===17)for(let j=0;j<5;j++)part(rock,0x557733,...P(j*.79-1.58,.43,.54),.82,.76,.84)
 }
}
function actor32(c,style,x,y,z,yaw,act){
 if(state.city28===false)return
 ;(c.cast32??=[]).push({style,x,y,z,yaw,...act})
}
function queue32(c,l,at,side,f){
 const n=([7,15,27,57,18,59].includes(l.num)||l.num%7===0)?4:2
 for(let j=0;j<n;j++){
  const [x,y,z]=at(1.48-j*.94,-.47*side,0)
  actor32(c,(l.num+j)%4,x,y,z,f-side*pi*.5,{type:1,j})
 }
}
function market32(c,x,y,z,t){
 actor32(c,2,x,y,z-1.27,0,{type:2,phase:t%11})
 actor32(c,1,x,y,z+1.37,pi,{type:3,phase:t%11})
 ;(c.shop32??=[]).push({x,y,z,open:6+t%4,close:18+t%5})
}
function localLife32(c){
 for(const l of c.data.st)locality32(c,l)
 if(state.city28===false)return
 for(const e of c.data.es){
  if(e.deck29||e.l<52||e.bridge||e.i%3!==2||c.cast32?.length>=9)continue
  let sign=e.i%2?1:-1,k=sign*(e.w+1.32),s=e.l*.4
  const [x,y,z]=lineSide28(e,s,k,.07)
  if(![-5,0,5].every(v=>open31(c,lineSide28(e,s+v,k),.49)))continue
  actor32(c,e.i%4,x,y,z,e.angle,{type:0,e,s,k})
 }
}
function hour32(){return scheduleHour39()}
function districtTick32(c,t,d){
 if(d>(saver31?202:271)||!c.cast32||state.city28===false){if(c.cast32&&c.was32){for(const a of c.cast32)if(a.o)a.o.visible=false;c.was32=false}return}
 c.was32=true
 let hour=hour32()
 for(const q of c.shop32||[]){
  // Open shops don't require a closed-shutter GPU object at all. A shutter
  // still appears immediately on the first frame after a shop closes.
  q.closed38=hour<q.open||hour>=q.close
  if(q.closed38&&!q.shutter){
   const o=new T.Mesh(new T.BoxGeometry(3.3,1.58,.11),new T.MeshStandardMaterial({color:0x5a717b,roughness:.86}))
   o.position.set(q.x,q.y+1.63,q.z+.78);o.userData.shutter32=true;c.g.add(o);q.shutter=o
  }
  if(q.shutter)q.shutter.visible=q.closed38
 }
 for(const a of c.cast32){
  const near=abs(a.x-tr.x)<88&&abs(a.z+tr.s)<88
  if(!near||state.eco||saver31&&a.type===0){if(a.o)a.o.visible=false;continue}
  if(!a.o)a.o=stock28(a.style,c.g,a.x,a.y,a.z,a.yaw)
  const o=a.o,r=tr.clock
  const shop=a.type>=2?c.shop32?.find(q=>q.x===a.x):null
  o.visible=!shop?.closed38
  if(!o.visible)continue
  // Lightweight cosmetic actor LOD only. Nearby people and the actual
  // road users/signals remain full-rate, independent of this cadence.
  const far=max(abs(a.x-tr.x),abs(a.z+tr.s))>51
  const pressure=state.adapt&&(scale19<.83||load13>26)
  if(far&&pressure&&Number.isFinite(a.lastPose38)&&t>=a.lastPose38&&t-a.lastPose38<90)continue
  a.lastPose38=t
  if(a.type===0){
   let p=(r*1.13+a.e.i)%20,forward=p<10
   o.position.set(...lineSide28(a.e,a.s+(forward?p:20-p)-5,a.k,.072));o.rotation.y=a.yaw+(forward?0:pi);stride10(o,r*7.35)
  }else if(a.type===1){
   const q=.24*sin(r*.49-a.j*.4)
   o.position.x=a.x+q*cos(a.yaw);o.position.z=a.z-q*sin(a.yaw);o.rotation.y=a.yaw+.23*sin(r+a.j)
  }else{
   let pass=(1+sin(r*1.8+a.phase+(a.type===2?0:.91)))*.5
   o.children[3].rotation.x=-.22-pass*1.07;o.children[4].rotation.x=-.45-pass*.62
   if(a.type===3){o.position.z=a.z+(r%10>6?min(r%10-6,10-r%10)*.62:0);if(r%10>6)stride10(o,r*6)}
  }
 }
}
function hold32(id){
 // A marshal can extend the protected pedestrian interval into the next phase.
 return state.city28!==false&&state.incidents&&officers28.has(id)&&id%2===0&&((tr.clock+id*3)%84)<2.2
}
function direct32(a,t){
 if(!hold32(a.id))return false
 a.o.children[4].rotation.z=1.62;a.o.children[3].rotation.x=-2.11+.28*sin(t*.008)
 a.o.rotation.y=.33*sin(t*.004);return true
}
function incident32(r,dt){
 const em=shuttles[0]
 if(!em||!em.active||!state.incidents||state.city28===false){
  for(const a of shuttles){a.clear32=false;a.scene32=false}
  return
 }
 const stage=(r.clock+8)%96,respond=stage<52
 for(const a of shuttles){
  a.clear32=a.scene32=false
  if(!a.active)continue
  if(a===em){
   if(stage>40&&stage<48&&a.e.l>80&&abs(a.u-.5)<.27&&!a.path&&!a.e.deck29){
    a.scene32=true;a.yield11=true;a.pass=0
   }
   continue
  }
  if(respond&&!a.path&&!em.path&&a.e===em.e&&a.sign===em.sign&&!a.e.narrow){
   const delta=(a.u-em.u)*a.e.l*a.sign
   if(delta>-7&&delta<87){a.clear32=a.yield11=true;a.pass=0}
  }
 }
 if(em.scene32&&dist8(em.x,em.z,r.x,-r.s)<65&&r.clock>(r.call32||0)){
  r.call32=r.clock+15;notice(L('Medical stop · Keep clear','एम्बुलेन्स · बाटो छोड्नुहोस्'))
 }
}
// Local 32 m bins replace a scan of every streamed outline per vehicle contact.
// Padding exceeds the largest vehicle radius. Visibility and exact polygon tests still run.
const bucketIndex32=new Map(),empty32=[]
function indexBlocks32(){
 bucketIndex32.clear()
 for(const b of cityBlocks28){
  if(!Number.isFinite(b.x+b.z+b.w+b.d)||b.w<0||b.d<0)continue
  const l=Math.floor((b.x-b.w-2)/32),r=Math.floor((b.x+b.w+2)/32)
  const t=Math.floor((b.z-b.d-2)/32),v=Math.floor((b.z+b.d+2)/32)
  for(let x=l;x<=r;x++)for(let z=t;z<=v;z++){
   const k=x*4096+z
   if(!bucketIndex32.has(k))bucketIndex32.set(k,[])
   bucketIndex32.get(k).push(b)
  }
 }
}
function blocks32(x,z,radius){
 if(radius>2||!bucketIndex32.size)return cityBlocks28
 return bucketIndex32.get(Math.floor(x/32)*4096+Math.floor(z/32))||empty32
}
function levelMove32(r){
 const previous=r.deck29||0
 select29(r)
 // A crossing deck can change only where both surfaces have merged.
 // Never lift or drop a vehicle to the intersecting carriageway mid-span.
 if(previous!==(r.deck29||0)){
  const d=decks29[previous||r.deck29]
  if(!d)return
  const p=project29(d,r.x,-r.s)
  if(p.d<17+Math.min(1.4,(typeof car==="function"?car().w:2)*.5)&&abs(offset29(d,p.s))>.14)r.deck29=previous
 }
}
const districtSigns32=[
 [57,['बानेश्वर प्लाजा','मोबाइल बजार','BANK  /  ATM','किताब पसल','रेस्टुरेन्ट']],
 [18,['कोटेश्वर  •  टायर','ढुवानी सेवा','जडीबुटी बस सेवा','पार्ट्स पसल']],
 [17,['तीनकुने मोटर्स','कलेज पुस्तकालय','कार्गो  •  AIR','चिया घर']],
 [29,['खेलकुद सामग्री','त्रिपुरेश्वर फार्मेसी','SPORTS WEAR','चस्मा घर']],
 [60,['थापाथली अटो','MOTOR WORKS','औजार पसल','इन्जिनियरिङ']],
 [7,['टिकट काउन्टर','यात्रु होटल','खाना घर','लगेज सेवा']],
 [15,['AIR CARGO','आगमन  •  TAXI','होटल  /  LODGE','यात्रा सेवा']]]
function frontage32(c,F,x,z,ex,ez,angle,len,y,step,shop,seed,H){
 const match=districtSigns32.find(([i])=>{const a=lots[first27+i];return (x-a.x)**2+(z-a.z)**2<(short30?131:311)**2})
 if(match&&len>4.9&&H>6.5){
  const business=match[0]===57||match[0]===17
  if(business){
   F(0x405963,0,y+(H+step)*.5,.08,len*.856,H-step,.079)
   for(let i=-3;i<=3;i++)F(0xc4c7bf,i*len*.142,y+(H+step)*.5,.15,.071,H-step,.121)
   for(let k=1;k*step<H-.1;k++)F(0x33464c,0,y+k*step,.16,len*.866,.19,.17)
  }else{
   for(let j=-2;j<=2;j++)F(0x813e31,j*len*.208,y+(H+step)*.5,.11,.21,H-step,.21)
   F(0xe8d5ba,0,y+H,.16,len,.188,.33)
  }
 }
 if(shop&&step>2.4&&len>4.1&&seed%3!==1&&(c.gates32?.length||0)<4)
  (c.gates32??=[]).push({x:x+ex*.288,z:z+ez*.288,y,angle,h:min(step-.82,2.42),width:min(len*.73,5.89),open:6+seed%4,close:18+seed%5})
 return match?.[1]
}
function openShops32(c,d){
 if(!c.gates32)return
 const hour=hour32()
 for(const b of c.gates32){
  const down=!saver31&&d<268&&(hour<b.open||hour>=b.close)&&abs(b.x-tr.x)<115&&abs(b.z+tr.s)<115
  if(!down){if(b.o)b.o.visible=false;continue}
  if(!b.o){
   const o=group16(c.g,b.x,b.y,b.z)
   o.rotation.y=b.angle
   box(0x626c71,0,b.h*.5,0,b.width,b.h,.042)
   for(let j=0;j<12;j++)box(0x4a5357,0,b.h*(j+.4)/12,0,b.width,.027,.064)
   box(0xb9bab0,0,.34,0,.271,.128,.103);batch(o);b.o=o
  }
  b.o.visible=true
 }
}

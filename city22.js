// Service landmarks on the connected map. Keep their footprints off the driveable lanes.
const districts22=[],officers22=[],displays22=[],hills22=[]
const services22=[
 [0,'असन • मःम र चिया','Momo & tea',0xbb522d],
 [1,'कलंकी • सर्भिस सेन्टर','Motor works',0x176475],
 [2,'पोखरा • लेकसाइड होटल','Lake Hotel',0x2b7975],
 [13,'स्वास्थ्य केन्द्र','Health post',0x1d7652],
 [15,'आन्तरिक विमानस्थल','Domestic Airport',0x24527c],
 [20,'होटल हिमाल','Himal Hotel',0x943b32],
 [18,'मुग्लिन • थकाली खाना','Thakali kitchen',0xa55a24],
 [26,'काठमाडौं • बस सेवा','Bus Terminal',0x32685c],
 [6,'विद्यालय','School',0x995829],
 [10,'पेट्रोल पम्प','Fuel',0x9e3434],
 [24,'नागढुङ्गा • खाजा','Tea house',0x663a23],
 [25,'त्रिशूली बजार','Fresh produce',0x1a7c5d]
]
function build22(){
 if(districts22.length)return
 for(const [n,sign,name,c] of services22){
  const lot=lots[n],g=group16(town8),terminal=n===15,hotel=n===20||n===2,pump=n===10||n===1
  let best=-1
  for(const offset of [22,32,42])for(const dir of [0,pi,pi/2,-pi/2]){
   let x=lot.x-offset*sin(dir),z=lot.z-offset*cos(dir)
   if(locate(x,z).d<(terminal?18:16))continue
   let score=min(25,locate(x,z).d)-blockers.filter(b=>abs(b.x-x)<b.w+7&&abs(b.z-z)<b.d+6).length*32-(lake8(x,z)?110:0)
   if(score>best){best=score;g.position.set(x,ground8(x,z),z);g.rotation.y=dir}
  }
  if(best<0){g.position.set(lot.x,ground8(lot.x,lot.z)+2,lot.z);label(g,sign,6.1,.82,0,4,0,'#103442','#f7edcc');districts22.push(g);continue}
  const W=terminal?15:10,H=hotel?10:terminal?6:3.24
  box(0x8f8b79,0,.09,0,W+.83,.18,7.5)
  if(!pump)box(hotel?0xdcb392:0xe9dec7,0,H/2,-1,W,H,3.6)
  for(let k=-2;k<=2;k++){
   const x=k*W*.19
   if(!pump)for(let y=1.59;y<H-.2;y+=2.95){
    box(0x333331,x,y,.84,W*.17,2.26,.17)
    box(0x244856,x,y,.948,W*.155,2.1,.06)
    box(0x94acaf,x,y,1,.053,2.1,.05)
    if(y>3&&hotel){
     box(0x847e73,x,y-.98,1.32,W*.193,.13,1.34)
     for(let j=-2;j<=2;j++)box(0x273e42,x+.33*j,y-.503,1.913,.043,.95,.038)
     box(0x343f40,x,y,1.913,W*.197,.044,.047)
    }
   }
   if(pump&&k%2){
    box(c,x,1.043,1,.89,1.83,.617);box(0x142d30,x,1.427,1.33,.652,.398,.056)
    for(let j=0;j<12;j++)line16(0x17181d,[x+.486+.199*sin(j*pi/12),1.4-j*.083,1],[x+.486+.199*sin((j+1)*pi/12),1.4-(j+1)*.083,1],.043)
   }
  }
  for(let a of [-1,1])box(c,a*(W*.5-.189),1.86,2.86,.155,3.67,.164)
  box(c,0,3.4,1.61,W+.32,.18,4.34)
  for(let k=0;k<18;k++)box(k%2?c:0xdfdbc7,(k-8.5)*W/18,3.217,3.757,W/18,.36,.08)
  label(g,sign,W*.88,.948,0,3.944,3.737,'#14383b','#fff4ba')
  label(g,name.toUpperCase(),4.35,.569,0,2.753,1.186,'#2c2422','#ffcf73')
  if([0,18,24,25].includes(n))for(let j=-1;j<=1;j++){
   box(0x714527,j*1.98,.524,2.13,1.84,.764,.95)
   for(let a=0;a<28;a++)bead12([0xec9c2c,0xa7bd42,0xc93b19][j+1],j*1.98+(a%7-3)*.241,.966+.086*cos(a),1.8+Math.floor(a/7)*.218,.21,.209,.22)
  }
  if(terminal){
   part(cyl,0xb8b8a8,4,7,0,1.44,6,1.44)
   part(cyl,0x205468,4,10,0,3.35,1.59,3.35)
   part(cyl,0xf1eae0,4,10.88,0,3.72,.23,3.72)
   for(let a of [-1,1])line16(0xeeeeea,[0,7,0],[a*3,7.54,.4],.34,.21)
  }
  mesh16(g);districts22.push(g)
  solid8(g.position.x,g.position.z,abs(sin(g.rotation.y))>.5?5:W,abs(sin(g.rotation.y))>.5?W:5)
 }
 // Lowland rice paddies and terraced fields, with bunds following the hillside.
 for(const [x,z] of [[-813,-342],[-780,137],[-175,561],[819,267],[538,606],[-518,603]]){
  const g=group16(town8,x,ground8(x,z),z)
  for(let j=0;j<10;j++){
   const y=.48*j,w=65-2*j
   box(0x745538,0,y-2.476,6*j,w,5,6.13)
   box([0x79904a,0x9caa43,0xa6a34d][j%3],0,y+.09,6*j,w,.15,6.02)
   for(let k=0;k<7;k++)box(0x687a38,0,y+.194,6*j-2.6+.81*k,w,.073,.083)
  }
  mesh16(g);hills22.push(g)
 }
 for(const x of [11,-11,331]){
  for(let j=0;j<7;j++){
   let z=277+21*j,y=ground8(x,z)
   box(0x625e57,x,y+4.25,z,.189,8.5,.189);box(0x494640,x,y+8,z,2.08,.136,.189)
   if(j<6)for(let a=-1;a<2;a++)run20(0x282c30,t=>[x+a*.646,y+8.14-.749*sin(t*pi),z+21*t],.033,8)
  }
 }
 mesh16(town8)
 for(let id of signals9){
  const [x,z]=junctions[id],o=person19(4)
  o.position.set(x+9,ground8(x+9,z+9)+.06,z+9);town8.add(o);officers22.push({id,o})
 }
 for(const lamp of lamps9){
  let {amber}=lamp,tag=label(town8,'',.982,.572,0,0,0,'#091925','#ffc952')
  tag.position.copy(amber.position);tag.position.y+=1.533;tag.rotation.y=amber.rotation.y
  displays22.push({tag,lamp})
 }
}
function neighbourhood22(){
 for(const g of districts22)g.visible=(g.position.x-tr.x)**2+(g.position.z+tr.s)**2<(state.eco?125:227)**2
 for(const g of hills22)g.visible=(g.position.x-tr.x)**2+(g.position.z+tr.s)**2<352**2
 for(let {o,id} of officers22){
  o.visible=!state.eco&&dist8(tr.x,-tr.s,o.position.x,o.position.z)<91
  if(!o.visible)continue
  let f=(tr.clock+id*3)%28
  o.rotation.y=f>=12?pi*1.5:pi;o.children[4].rotation.z=f>=24?1.75:.79+.52*sin(tr.clock*4)
  o.children[3].rotation.x=f>=24?-1.46:-.58
 }
 for(const {tag,lamp} of displays22){
  tag.visible=dist8(tr.x,-tr.s,tag.position.x,tag.position.z)<82
  if(!tag.visible)continue
  const n=countdown15(lamp.node,lamp.e),phase=phase21(lamp.node,lamp.e),k=n+100*phase
  if(tag.userData.last===k)continue
  tag.userData.last=k
  let t=tag.material.map,b=t.image.getContext('2d')
  b.fillStyle='#101618';b.fillRect(0,0,512,128);b.fillStyle=['#56ff91','#ffcb25','#ff4025'][phase];b.font='bold 119px monospace';b.textAlign='center';b.fillText(String(n).padStart(2,'0'),256,106,473);t.needsUpdate=true
 }
}
function traffic22(a,i,e,dist,v,dx,dz){
 const gap=dist8(tr.x,-tr.s,a.x,a.z)
 if(i&&gap<66&&!crossLevel29(a,tr)){
  const along=(tr.x-a.x)*dx+(-tr.s-a.z)*dz
  const opposing=-sin(tr.yaw)*dx-cos(tr.yaw)*dz<-.52
  if(along>0&&!opposing&&gap<34&&abs((tr.x-a.x)*dz-(-tr.s-a.z)*dx)<2.3){
 const margin=car().l*.5+4+wet()*2+abs(tr.v)*.51
 v=min(v,max(0,abs(tr.v)+(gap-margin)*.68))
 }
 if(tr.horn26>tr.clock&&gap<38&&along<0&&!opposing){a.lane=min(a.lane||0,-.49);v*=.81;a.flash17=tr.clock+.36}
 if(opposing&&along>0&&e.narrow){
   a.lane=min(a.lane||0,-.43)
   if((tr.horn26>tr.clock||heavy17())&&gap<21)v=min(v,max(0,(gap-12)*.41))
   a.flash17=max(a.flash17||0,tr.clock+.25)
   v=min(v,max(1.4,(gap-6)*.31))
  }
  if(tr.siren22&&along<0&&gap<43){a.lane=min(a.lane||0,-.69);v=min(v,3.4)}
 }
 if(i&&shuttles[0].active&&dist8(a.x,a.z,shuttles[0].x,shuttles[0].z)<21&&a.e===shuttles[0].e){
  a.lane=-.79;v=min(v,4.2)
 }
 if(rush9()&&dist<60&&i&&i%3===0)v*=.86
 return v
}

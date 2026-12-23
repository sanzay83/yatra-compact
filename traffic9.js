const signals9=[1,2,6,8,13,15,25,44,46,50,58],gates9=[5,8],lamps9=[],walk9=[],barriers9=[],ambulance9=[],flashes9=[]
let signalCount57=-1,signalSet57=new Set()
function signalHas57(id){if(signalCount57!==signals9.length){signalCount57=signals9.length;signalSet57=new Set(signals9)}return signalSet57.has(id)}

let crash9,closure9,luggage9,street9,station9,passenger9
function glow9(parent,col,w,h,d,x,y,z){
 const b=new T.Mesh(cube,new T.MeshBasicMaterial({color:col}));b.position.set(x,y,z);b.scale.set(w,h,d);parent.add(b);return b
}
const lens21=new T.CircleGeometry(.287,24)
function streetScene9(){
 const flush=()=>{let m=batch(town8);if(m){m.castShadow=true;m.receiveShadow=true}}
 for(let i=shuttles.length;i<58;i++){
 let k=i%3,m=vehicle(k,false);town8.add(m)
 shuttles.push({m,k,e:roads[(i*7+2)%roads.length],sign:i%2?1:-1,u:.45,v:8+i%4})
 }
 shuttles.forEach((a,i)=>{
 assign24(a,i,a.k)
 makeMotorcycle45(a,i)
 let d=a.spec24.l/2,w=a.spec24.w*.39
 a.led=[-1,1].map(j=>[glow9(a.m,0xf72715,a.bike45?.13:.33,a.bike45?.08:.18,.1,w*j,a.bike45?.76:.95,d+.11),glow9(a.m,0xffb224,a.bike45?.12:.25,a.bike45?.07:.15,.1,w*j,a.bike45?.91:1.17,d+.11)])
 if(i===0){
 box(0xf3eedb,0,2.04,.6,2.12,1.99,4.42)
 for(let j of [-1,1]){
 box(0xdb4629,j*1.076,1.74,.7,.04,.17,4.35)
 box(0x226b8a,j*1.076,2.49,.7,.04,.65,.23)
 box(0x226b8a,j*1.076,2.49,.7,.04,.23,.65)
 ambulance9.push(glow9(a.m,j<0?0xf42616:0x297aff,.49,.23,.39,j*.34,3.13,-.94))
 }
 label(a.m,'AMBULANCE',1.82,.53,0,2.21,2.84,'#fff','#953527');batch(a.m)
 }
 })
 for(let node of signals9){
 const [x,z]=junctions[node],y=ground8(x,z)
 for(let [n,e] of paths8[node]){
 let s=e.a===node?1:-1,dx=e.dx*s,dz=e.dz*s
 let u=x+dx*14-dz*8.45,v=z+dz*14+dx*8.45
 box(0x253136,u,y+2.87,v,.19,5.74,.19)
 const yaw=Math.atan2(dx,dz)
 box(0x101a1c,u,y+5.24,v,.883,2.294,.403,0,yaw)
 function light21(c,H){
  // Recessed sockets, three independent lenses and a visor over each one.
  part(cyl,0x384146,u+dx*.221,y+H,v+dz*.221,.691,.076,.691,0,yaw,pi/2)
  part(cyl,0x11191a,u+dx*.268,y+H,v+dz*.268,.596,.049,.596,0,yaw,pi/2)
  box(0x142027,u+dx*.326,y+H+.323,v+dz*.326,.706,.041,.356,0,yaw)
  const lens=new T.Mesh(lens21,new T.MeshBasicMaterial({color:c,toneMapped:false}))
  lens.position.set(u+dx*.313,y+H,v+dz*.313);lens.rotation.y=yaw
  town8.add(lens)
  return lens
 }
 const red=light21(0xff2e18,5.95),green=light21(0x35ff89,4.55),amber=light21(0xffbf00,5.25)
 lamps9.push({node,e,red,amber,green})
 for(let j=-5;j<=5;j++)box(0xeadfc9,x+dx*13-dz*j*1.28,y+.087,z+dz*13+dx*j*1.28,.65,.034,3.25,0,e.angle)
 }
 let p=walkers[node%5].g.clone();p.visible=false;town8.add(p);walk9.push({node,p,id:node,style:node%4,o:p})
 }
 flush()
 lots.forEach(({x,z,a},i)=>{
 const u=x-a*17,v=z+Math.sign(z||1)*12,y=ground8(u,v)
 for(let j of [-1,1]){
 solid8(u+j*4,v,1.42,1);box(0x144540,u+j*4,y+2.85,v,.34,5.7,.34)
 box(0xf2e4c5,u+j*4,y+.99,v,1.42,2,1)
 box(0x172936,u+j*4,y+1.43,v,1.29,.62,1.08)
 }
 box(0x197765,u,y+5.72,v,13,.69,8.8)
 box(0xffba32,u,y+5.34,v,13.14,.11,8.89)
 label(town8,'FUEL    /    EV',5,.93,u,y+5.67,v+4.49)
 label(town8,'चिया  •  REST',4.2,.89,x+16.86*a,y+3.67,z+9,'#934525','#ffe4bb',-a*pi/2)
 flush();const park=vehiclePark9(i,x+12*a,z-8)
 if(i%3===0){
 box(0x1f3448,x+12*a,y+1.38,z+18,3.4,2.84,3)
 label(town8,'TRAFFIC POLICE',4,.73,x+12*a,y+3.11,z+19.55,'#215580')
 }
 flush()
 })
 if(typeof renderToll49!=='function')for(let e of gates9.map(i=>roads[i])){
 let y=ground8(e.x,-302)
 box(0x1f5752,e.x,y+6,-302,17,.78,4)
 for(let a of [-1,1])box(0xe6b358,e.x+a*7.6,y+2.9,-302,.53,6,.53)
 box(0x175152,e.x,y+1.53,-302,1.8,3.14,3.5)
 for(let a of [-1,1])label(town8,'TOLL   •   रु ५०',5,1.04,e.x,y+6,-302+a*2.1,'#274654','#fff',a===1?0:pi)
 const g=new T.Group();g.position.set(e.x,y+.95,-302);town8.add(g)
 for(let j=-6;j<=6;j++)box(j%2?0xffead4:0xc73126,j,0,0,1,.19,.21)
 batch(g);barriers9.push(g)
 }
 closure9=new T.Group();town8.add(closure9)
 for(let j=-6;j<=6;j++){
 box(j%2?0xff9d2b:0x222933,j,1.14,0,1,.69,.28)
 if(j%3===0)box(0x333435,j,.58,0,.17,1.4,.2)
 }
 label(closure9,'DIVERSION ↶',5,1.04,0,2.04,.14,'#d47417','#202020')
 batch(closure9)
 makeRoadProps39(closure9)
 crash9=vehicle(0,false);town8.add(crash9);crash9.position.set(186,0,425);crash9.rotation.y=.6
 passenger9=walkers[2].g.clone();town8.add(passenger9)
 luggage9=new T.Group();town8.add(luggage9)
 box(0xb95b2d,0,.39,0,.73,.77,.47);box(0x362719,0,.83,0,.32,.13,.09);batch(luggage9)
 street9=new T.Group();town8.add(street9)
 for(let i=0;i<95;i++){
 let e=roads[i%roads.length],s=(i<roads.length?.26:.71)*e.l,x=e.x+e.dx*s+e.dz*9,z=e.z+e.dz*s-e.dx*9,y=ground8(x,z)
 box(0x374852,x,y+3,z,.176,6,.19)
 box(0xffde9a,x,y+6.11,z,.95,.3,.75)
 }
 flush()
 const halo=new T.MeshBasicMaterial({color:0xffdf9a})
 for(let i=0;i<95;i++){
 let e=roads[i%roads.length],s=(i<roads.length?.26:.71)*e.l,x=e.x+e.dx*s+e.dz*9,z=e.z+e.dz*s-e.dx*9
 box(0xffde91,x,ground8(x,z)+6.13,z,1,.37,.79)
 }
 batch(street9).material=halo
 for(let i=0;i<75;i++){
 const x=1124+rand()*50,z=-702+i*17.6,h=45+rand()*77
 part(rock,i%2?0x816859:0x635647,x,28,z,62,h,49)
 }
 flush()
}
function vehiclePark9(i,x,z){
 const m=vehicle(i%3,false);town8.add(m);m.position.set(x,ground8(x,z),z);solid8(x,z,specs[i%3].w,specs[i%3].l)
 return m
}
// Keep both 12-second movements and the 4-second pedestrian interval on one clock.
function phase21(id,e){
 const t=(tr.clock+id*3+(abs(e.dx)>abs(e.dz)?16:0))%28
 if(typeof hold32==='function'&&hold32(id)||typeof protected33==='function'&&protected33(id))return 2
 return t<9?0:t<12?1:2
}
function red9(id,e){return signalHas57(id)&&phase21(id,e)===2}
function rush9(){if(typeof rushHours39==='function')return rushHours39();const t=(tr?.clock||0)%360;return state.time===1||state.time===3&&(t>58&&t<107||t>269&&t<307)}
function school28(){if(typeof schoolHours39==='function')return schoolHours39();const t=(tr?.clock||0)%360;return state.time===1||state.time===3&&(t>34&&t<79||t>285&&t<326)}
function schoolZone28(x,z){return [109,198,312].some(j=>{const l=lots[first27+j];return dist8(l.x,l.z,x,z)<(balanced31?90:short30?67:210)})}
function count9(){return min(58,[0,21,39,53][(typeof modeDensity52==="function"?modeDensity52(state,tr,typeof lesson!=="undefined"&&lesson):state.density)]+((typeof modeDensity52==="function"?modeDensity52(state,tr,typeof lesson!=="undefined"&&lesson):state.density)&&isWorld()&&abs(tr.x)<210&&abs(tr.s+250)<168?3:0)+Math.round(pressure31(tr)*7*(typeof trafficFactor39==='function'?trafficFactor39():1))-(state.eco&&(typeof modeDensity52==="function"?modeDensity52(state,tr,typeof lesson!=="undefined"&&lesson):state.density)>1?6:0))}
function resetTraffic9(){
 crossingHolds33.clear();propStep39(tr,0,-1)
 shuttles.forEach((a,i)=>{
 a.active=i<count9()
 if(dist8(a.x||0,a.z||0,tr.x,-tr.s)<65||a.e.i===tr.closed){
 a.e=roads[(i+3)%roads.length];a.u=.36
 }
 if((typeof modeDensity52==="function"?modeDensity52(state,tr,typeof lesson!=="undefined"&&lesson):state.density)===3&&rush9()&&i>=21&&i<26){
 let e=roads[31],u=(e.l-26-(i-21)*15)/e.l
 if(tr.closed!==31&&dist8(e.x+u*e.l*e.dx,e.z+u*e.l*e.dz,tr.x,-tr.s)>55){a.e=e;a.u=u;a.sign=1}
 }
 a.flash17=0;a.junction11=null;a.park10=false;a.served10=false;a.wait=a.pass=a.lane=a.speed=0;a.path=null;a.next=null;a.want39=a.queue39=a.release39=a.hitUntil39=a.hitFlash39=0;resetFilter45(a)
 if(a.e.i===tr.closed)a.e=roads[12]
 position8(a)
 })
 queue19();populate23(true)
}
function plan9(a,id){
 let opts=paths8[id].filter(([n,e])=>e!==a.e&&e.i!==tr.closed&&n!==7)
 if(!opts.length)opts=paths8[id].filter(([n,e])=>e.i!==tr.closed)
 let edge=chooseEdge33(a,id,opts),sign=edge.a===id?1:-1
 a.next={edge,sign}
 a.blink=Math.sign((a.e.dx*edge.dz-a.e.dz*edge.dx)*a.sign*sign)
}
function junctionGap36(a,dx,dz){
 let result=Infinity
 for(const b of shuttles){
  if(a===b||!b.active||abs(a.m.position.y-b.m.position.y)>1.35)continue
  const x=b.x-a.x,z=b.z-a.z,along=x*dx+z*dz
  if(along<=0||along>22||abs(x*dz-z*dx)>(a.spec24.w+b.spec24.w)*.5+.45)continue
  const turn=(b.path?b.m.rotation.y:b.e.angle+(b.sign>0?pi:0))
  const parallel=abs(sin(turn)*dx+cos(turn)*dz)
  // Give one already-entered vehicle priority through an intersecting conflict.
  if(b.path&&parallel<.63&&along>2.8&&a.junction11===b.junction11&&(a.path.t>b.path.t+.13||abs(a.path.t-b.path.t)<=.13&&a.trafficOrder36<b.trafficOrder36))continue
  const projected=(b.spec24.l*parallel+b.spec24.w*(1-parallel))*.5
  result=min(result,max(0,along-a.spec24.l*.5-projected-.95))
 }
 return result
}
function cars9(dt){
 const r=tr,limit=count9(),rush31=pressure31(tr);populate23();priorities11();incident32(r,dt);propStep39(r,dt,r.closed)
 for(let [i,a] of shuttles.entries()){
 a.active=i<limit;a.trafficOrder36=i
 if(!a.active)continue
 if(a.hitUntil39>r.clock){
  a.speed=Math.max(0,a.speed-7.8*dt);a.brake=true;a.turn15=0;
  if(!a.path){a.u+=a.speed*dt*.22*a.sign/a.e.l;position8(a)}
  continue;
 }
 if(a.path){
 a.brake=false;let p=a.path,u=min(1,p.t+dt*(p.rate33??=arcRate33(a,p.x,p.z,a.junction11))),b=1-u,oldX=a.x,oldZ=a.z
 const nx=b*b*p.x+2*u*b*p.cx+u*u*p.tx,nz=b*b*p.z+2*u*b*p.cz+u*u*p.tz,step=Math.hypot(nx-oldX,nz-oldZ)
 if(step>0){
  const dx=(nx-oldX)/step,dz=(nz-oldZ)/step
  const clearance=min(actorGap37(a,dx,dz),playerGap34(a,r,dx,dz),junctionGap36(a,dx,dz))
  if(clearance<step){a.brake=true;a.speed=0;continue}
 }
 p.t=u
 a.x=b*b*p.x+2*u*b*p.cx+u*u*p.tx
 a.z=b*b*p.z+2*u*b*p.cz+u*u*p.tz
 a.speed=min(14,Math.hypot(a.x-oldX,a.z-oldZ)/dt)
 a.m.position.set(a.x,p.y+(p.ty-p.y)*u,a.z);a.m.rotation.y=Math.atan2(oldX-a.x,oldZ-a.z)
 if(u===1){a.path=null;a.blink=0}
 continue
 }
 const e=a.e,dx=e.dx*a.sign,dz=e.dz*a.sign,id=a.sign>0?e.b:e.a
 let dist=(a.sign>0?1-a.u:a.u)*e.l
 if(dist<56&&!a.next)plan9(a,id)
 let maxV=i===0?15:a.v*(1-.206*rush31)*(1-.076*wet()),front=null
 if(typeof trafficSpeed48==='function')maxV*=trafficSpeed48(e,r.clock,scheduleHour39(r));
 maxV=flow15(a,i,e,id,dist,maxV,dt);if(maxV<0)continue;maxV=limit11(a,i,id,dist,maxV);maxV=lanes19(a,e,id,dist,maxV);if(!a.bike45)stop10(a,e,dist,dt,i);if(a.wait>0){maxV=0;a.wait-=dt}
 if(id<base27&&signalHas57(id)&&dist<45&&dist>13&&((r.clock+id*3)%28)>=24)maxV=min(maxV,max(0,dist-19))
 if(signalHas57(id)&&dist<48&&dist>13.3&&(phase21(id,e)===2||phase21(id,e)===1&&dist>19+a.speed*a.speed/12))maxV=min(maxV,max(0,(dist-20)*.86))
 for(let b of shuttles){
 if(!b.active||a===b||separate29(a,b))continue
 if(b.e!==e){
 const gap=(b.x-a.x)*dx+(b.z-a.z)*dz
 if(gap>0&&gap<19&&abs((b.x-a.x)*dz-(b.z-a.z)*dx)<2.9)maxV=min(maxV,max(0,gap-9))
 continue
 }
 let delta=(b.u-a.u)*a.sign*e.l
 if(b.sign===a.sign&&delta>0&&delta<max(50,a.speed*2.6+28)&&abs(b.lane-a.lane)<(a.spec24.w+b.spec24.w)*.5+.60&&(!front||delta<front.delta))front={delta,b}
 }
 const wide31=e.w>=7.5,wetRoad=wet(),peopleLine=actorGap37(a,dx,dz)
 const exitLine=downstreamLine45(a,id,dist);
 const controls=min(peopleLine,playerGap34(a,r,dx,dz),lamps24(a,id,dist,e),gate33(a,id,dist),exitLine)
 const filter=a.bike45?filterIntent45(a,front,dist,dt,dx,dz,wetRoad,controls):null;
 const passing=!a.bike45&&passIntent39(a,front,dist,dt,dx,dz,wetRoad,controls)
 if(filter)maxV=min(maxV,filter.cap)
 if(passing)maxV*=1.14
 if(front)maxV=min(maxV,safeFollowing39(a,front.b,front.delta,wetRoad,rush31))
 const margin31=wide31?.39:1
 let lane=a.yield11?-1.85*margin31:a.park10?-2.7*margin31:passing?e.w*.49:filter?filter.lane:a.edge19||0
 if(typeof mergeIntent54!=="function"&&!a.bike45&&wide31&&a.lane>1.75&&lane<1&&!returnClear31(a)){
  lane=e.w*.49;maxV=min(maxV,dist<58?5:8)
 }
 if(e.rank!=null){
  if(!a.bike45&&e.i%23===1&&e.l>119&&!e.narrow&&!e.deck29&&!e.bridge&&Math.abs(a.u-.5)*e.l<25&&a.sign===(e.i%2?1:-1)){lane=max(1.48,lane);maxV=min(maxV,5)}
  if(a.clear32){lane=-min(1.06,max(.23,e.w-4.56));maxV=min(maxV,2.25)}
  if(a.scene32)maxV=0
 }
 const merge54=typeof mergeIntent54==="function"?mergeIntent54(a,lane,dist,dx,dz):null;
 if(merge54){lane=merge54.lane;maxV=min(maxV,merge54.cap)}
 a.turn15=a.want39>0||a.filterWait45>0&&!a.filter45?1:abs(lane-a.lane)>.35?Math.sign(lane-a.lane):0
 a.lane+=clamp((lane-a.lane)*1.9,-2.5,2.5)*dt
 const px=r.x-a.x,pz=-r.s-a.z,playerAlong=px*dx+pz*dz
 if(!crossLevel29(a,r)&&playerAlong>0&&playerAlong<max(42,a.speed*2.6+25)&&abs(px*dz-pz*dx)<(a.spec24.w+car().w)*.5+.48){
  const projected=max(0,-r.v*(sin(r.yaw)*dx+cos(r.yaw)*dz))
  maxV=min(maxV,spacing33(a,{spec24:car(),speed:projected},playerAlong))
 }
 maxV=driver28(a,i,e,id,dist,maxV);maxV=approach33(a,dist,maxV);const leadLine=front?max(0,front.delta-(a.spec24.l+front.b.spec24.l)*.5-1.1):Infinity,line24=min(lamps24(a,id,dist,e),gate33(a,id,dist),playerGap34(a,r,dx,dz),peopleLine,leadLine,exitLine,filter?.stop??Infinity,merge54?.stop??Infinity)
 maxV=min(approach24(line24),traffic22(a,i,e,dist,maxV,dx,dz))
 maxV=trafficQueue39(a,maxV,dt,rush31)
 const profile=trafficProfile36(a)
 if(peopleLine<14){a.pass=0;maxV=min(maxV,4.3)}
 a.brake=maxV<a.speed-.2||maxV<1
 a.speed+=clamp(maxV-a.speed,-7*dt,dt*profile.accel*(1-.15*wet()))
 a.u+=min(line24,dt*a.speed)*a.sign/e.l;if(line24<.02)a.speed=0
 position8(a)
 if(dist<13.3&&a.next&&line24>0&&!a.block11&&(a.lane<1.35||(!a.bike45&&typeof mergeIntent54!=="function"))&&(!signalHas57(id)||phase21(id,e)===0||dist<14.95+a.spec24.l*.5-1.1)){a.junction11=id;
 let x=a.x,z=a.z,y=a.m.position.y,yaw=a.m.rotation.y
 a.served10=false;a.e=a.next.edge;a.sign=a.next.sign;a.next=null;a.u=a.sign===1?13/a.e.l:1-13/a.e.l;a.pass=a.lane=0
 position8(a)
 a.path={x,z,y,cx:junctions[id][0],cz:junctions[id][1],tx:a.x,tz:a.z,ty:a.m.position.y,t:0};a.x=x;a.z=z;a.m.position.set(x,y,z);a.m.rotation.y=yaw
 }
 }
}
function trafficRules9(dt,road){
 const r=tr,e=road.e,forward=-sin(r.yaw)*e.dx-cos(r.yaw)*e.dz>=0,id=forward?e.b:e.a,d=forward?e.l-road.s:road.s
 const speed=Math.round(abs(r.v)*3.6),cap=e.ridge?30:signalHas57(id)&&d<94?35:60
 let msg=''
 function fine(key,cost){
 if(!r.contract||r[key])return
 r[key]=true;r.fines+=cost;notice(L('Fine · ','जरिवाना · ')+money(cost))
 }
 if(signalHas57(id)&&d<87&&road.d<10){
 let colour=phase21(id,e),stop=colour===2
 msg=countdown15(id,e)+"s · "+['🟢 ','🟡 ','🔴 '][colour]+Math.round(d)+' m · '+cap+' km/h'
 if(stop&&r.lastApproach===id&&r.lastDist>=14&&d<14)fine('red'+id,350)
 }
 r.lastApproach=id;r.lastDist=d
 if(e.i%(e.rank==null?3:71)===0&&abs(road.s-e.l*.51)<32){
 msg=L('Speed camera · ','गति जाँच · ')+cap+' km/h'
 if(speed>cap+2)fine('speed'+e.i,250)
 }
 if(typeof tollCross49!=='function'){
 const toll=gates9.includes(e.i)&&abs(-r.s+302)<22&&road.d<9&&!r.paidToll
 r.toll=toll?e.i:null
 if(toll&&abs(-r.s+302)<7&&!r.rev)r.v=0
 }
 if(e.i===r.closed&&road.d<10){
 msg=L('Closed · Turn back','बन्द · फर्कनुहोस्')
 if(abs(road.s-e.l*.5)<6&&!r.rev&&(road.s-e.l*.5)*(forward?1:-1)<=0)r.v=0
 }
 
 if(!r.failed&&(r.damage>=85||r.fuel<=0)){r.failed=true;r.engine=false;cruise=false}
 if(r.failed){r.engine=false;r.v*=.94}
 if(shuttles[0].active&&dist8(r.x,-r.s,shuttles[0].x,shuttles[0].z)<65&&r.clock>(r.siren||0)){
 r.siren=r.clock+.68;tone(490,.3,.08);setTimeout(()=>{if(mode==='drive'&&isWorld())tone(740,.29,.07)},330)
 }
 r.trafficMsg=police11(road)||msg
}
function showTraffic9(t){
 for(let {red,amber,green,node,e} of lamps9){const p=phase21(node,e);green.visible=p===0;amber.visible=p===1;red.visible=p===2}
 for(const a of walk9){
 const [x,z]=junctions[a.node]
 a.p.visible=dist8(x,z,tr.x,-tr.s)<128
 if(a.p.visible)walking45(a,t);else if(a.companion45)a.companion45.visible=false
 }
 for(let a of shuttles){
 traffic13(a)
 if(a.m.visible)a.led.forEach(([br,bl],j)=>{br.visible=!!a.brake;bl.visible=(a.hitFlash39>tr.clock||(a.turn15||a.blink)===(j?1:-1))&&t%800<400})
 }
 ambulance9.forEach((o,i)=>o.visible=(t%460<230)===!!i);reflect32(t)
 for(let g of barriers9)g.visible=!tr.paidToll&&dist8(tr.x,-tr.s,g.position.x,g.position.z)<80
 crash9.visible=closure9.visible=tr.closed>=0
 if(closure9.visible){
 let e=roads[tr.closed],x=e.x+e.dx*e.l*.5,z=e.z+e.dz*e.l*.5
 closure9.position.set(x,ground8(x,z),z);closure9.rotation.y=e.angle
 }
 street9.visible=sky.material.uniforms.darkness.value>.32
 let m=fleet[state.k]
 passenger9.visible=luggage9.visible=!!tr.handling&&!freight9()
 if(passenger9.visible){
 let step=clamp(tr.handling/2.6,0,1);if(tr.contract?.index===tr.contract?.order.length-1)step=1-step;let p=new V(-car().w*.5+.25-3.2*step,.42*(1-step)+.08*abs(sin(step*16)),-car().l*.34+step).applyAxisAngle(new V(0,1,0),tr.yaw)
 passenger9.position.copy(m.position).add(p);luggage9.position.copy(passenger9.position);luggage9.position.z+=.64
 }
}
// Keep distant buildings out of mirror and main passes on small screens.
let static9=[],pools9,lights9=[],asphalt9,lit9
function chunk9(){
 static9=town8.children.filter(m=>m.isMesh&&(m.material===mat||m.material.userData.shared18)&&m.geometry!==cube)
 for(let m of static9){m.updateMatrix();m.matrixAutoUpdate=false;pack13(m);if(!m.geometry.boundingSphere)m.geometry.computeBoundingSphere()}
 pools9=new T.Group();town8.add(pools9)
 const tex=document.createElement('canvas');tex.width=tex.height=64
 const c=tex.getContext('2d'),gradient=c.createRadialGradient(32,32,1,32,32,32)
 gradient.addColorStop(0,'#ffdf90a0');gradient.addColorStop(1,'#ffc06600');c.fillStyle=gradient;c.fillRect(0,0,64,64)
 const halo=new T.MeshBasicMaterial({map:new T.CanvasTexture(tex),transparent:true,depthWrite:false,blending:T.AdditiveBlending})
 for(let j=0;j<12;j++){
 const disk=new T.Mesh(new T.PlaneGeometry(14,19),halo)
 disk.rotation.x=-pi/2;pools9.add(disk)
 }
 for(let i=0;i<95;i++){
 let e=roads[i%roads.length],s=(i<roads.length?.26:.71)*e.l,x=e.x+e.dx*s+e.dz*6,z=e.z+e.dz*s-e.dx*6
 lights9.push({x,z,e})
 }
 for(const e of roads){
 for(let j=29;j<e.l-25;j+=31){
 const k=rand()*8-4
 ribbon8(e,j,j+2.3,k-1.05,k+1.3,0x688291,.046)
 ribbon8(e,j+2.3,j+3.5,k-.43,k+1.67,0x688291,.046)
 }
 }
 asphalt9=batch(town8)
 asphalt9.material=new T.MeshPhongMaterial({color:0x809dae,transparent:true,opacity:.36,depthWrite:false,side:T.DoubleSide,envMap:env,reflectivity:.56})
 for(let [i,l] of lots.entries()){
 const a=l.a,x=l.x+a*22,z=l.z,y=ground8(x,z)
 for(let j=-3;j<=3;j++){
 box(0xffc888,x+j*1.17,y+3.68,z+16.15,.82,1.39,.09)
 box(0xffc888,x+j*1.17,y+3.68,z-16.15,.82,1.39,.09)
 }
 }
 lit9=batch(town8);lit9.material=new T.MeshBasicMaterial({vertexColors:true})
}
function renderTown9(t){
 const night=sky.material.uniforms.darkness.value>.35
 pools9.visible=lit9.visible=night
 asphalt9.visible=wet()>.45
 let pos=fleet[state.k].position
 if(t-(town8.last9||-500)<166&&town8.lod19===state.quality+4*state.eco)return
 town8.lod19=state.quality+4*state.eco
 town8.last9=t
 for(let m of static9){
 const b=m.geometry.boundingSphere
 m.visible=pos.distanceTo(b.center)<b.radius+(state.eco?150:[175,250,340,445][state.quality])
 }
 if(night){
 for(let l of lights9)l.distance=dist8(l.x,l.z,tr.x,-tr.s)
 lights9.sort((a,b)=>a.distance-b.distance)
 pools9.children.forEach((p,i)=>{
 const l=lights9[i]
 p.position.set(l.x,ground8(l.x,l.z)+.135,l.z);p.rotation.z=l.e.angle
 })
 }
}

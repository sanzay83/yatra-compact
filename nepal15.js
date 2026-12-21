// Nepal 1.4.0. Compressed fictional corridors, metres in the shared driving graph.
const bay15=[],police15=[],queues15=[],sites15=[{edge:82,name:'Documents',s:78},{edge:68,name:'Weighbridge',s:173},{edge:75,name:'Weighbridge',s:162}]
let rubble15,loading15,crane15
function tunnel15(r){return r.deck29===1&&clearRoof29(r)||abs(r.s-630)<9&&r.x>60&&r.x<255||abs(r.s)<9&&r.x>731&&r.x<951}
function coords15(e,s,side=0){
 const x=e.x+e.dx*s+side*e.dz,z=e.z+e.dz*s-side*e.dx
 return [x,ground8(x,z),z]
}
function build15(){
 const flush=()=>{const o=batch(town8);if(o)o.castShadow=o.receiveShadow=true}
 const paint=[0x047768,0xe9b034,0x166488,0xc84732,0xf0ebd0]
 function gantry(i,s,title,back){
 const e=roads[i],[x,y,z]=coords15(e,s)
 for(let side of [-1,1]){
 let [u,b,v]=coords15(e,s,side*(e.narrow?6.3:8.9))
 box(0x415865,u,y+3.63,v,.24,7.38,.24)
 }
 box(0x34494d,x,y+7.11,z,e.narrow?13:18,.39,.42,0,e.angle)
 for(let d of [-1,1])label(town8,d<0?title:back,11,1.62,x+d*.27*e.dx,y+7.17,z+d*.27*e.dz,'#075b49','#fff4c6',e.angle+(d<0?pi:0))
 }
 for(let row of [[31,141,'कलंकी  •  KALANKI','काठमाडौं  •  RING ROAD'],[64,37,'धरान  •  TUNNEL  220 m','EAST MARKET'],[68,53,'NARAYANGHAT  ↑','चितवन  •  FOREST'],[75,98,'बुटवल  •  BUTWAL','WEST BYPASS'],[79,35,'त्रिशूली  •  BRIDGE','RIVERSIDE'],[82,69,'THANKOT  •  CHECK','थानकोट'],[11,47,'पोखरा  ↑','मुग्लिन  ↑'],[87,173,'काठमाडौं  •  CITY','BUS PARK  ↑'],[89,70,'कलंकी  ↗','WEST LINK'],[69,183,'नारायणगढ  ↑','CHITWAN']])gantry(...row)
 flush()
 // Dharan ridge. Open centre, continuous arch ribs, lit centre and shoulder markers.
 for(let x=731;x<=951;x+=5){
 const y=ground8(x,0)
 for(let a of [-1,1]){
 box(0x44454a,x,y+3.05,a*9,5.08,6.7,.83)
 box(0x737d7f,x,y+7.15,a*7.9,5.1,.56,3.68,0,0,a*.65)
 box(0xc4b77c,x,y+.85,a*8.54,5,.24,.13)
 if((x-731)%15===0)box(0xffd788,x,y+4.7,a*8.48,2.15,.24,.16)
 if((x-731)%10===0)part(rock,0x56654e,x,y+7,a*22,24,29,24)
 }
 box(0x343e44,x,y+8.04,0,5.13,.91,13.62)
 box(0xf8edbb,x,y+7.52,0,2.7,.1,.6)
 if((x-731)%10===0)part(rock,0x47674d,x,y+16,0,23,14,36)
 }
 flush()
 for(let x of [730,952]){
 for(let a of [-1,1]){
 box(0xc2b8a2,x,ground8(x,0)+3.0,a*9.23,1.31,6.4,1.51)
 for(let k=0;k<10;k++)box(k%2?0x111c24:0xf5ae36,x,ground8(x,0)+.29+k*.55,a*9.23,1.38,.55,1.03)
 box(0xb2a692,x,ground8(x,0)+7.11,a*7.75,1.41,1.03,4,0,0,a*.65)
 for(let j=0;j<6;j++){
 let y=ground8(x,0),z=a*(15+4*j)
 part(rock,j%2?0x555c49:0x6a7159,x+cos(j*1.2)*2,y+3,z,10,15+j*1.8,8)
 tree(x,y+9+j*.86,z,1.21)
 }
 }
 box(0xe5d7bd,x,ground8(x,0)+8.4,0,1.51,1.24,13.7)
 }
 flush()
 // Forest reserve and the western valley.
 for(let i of [67,68,71,73,79,81,83,84,85]){
 const e=roads[i]
 for(let s=21;s<e.l-18;s+=i===67||i===68?7:13){
 for(let d of [-1,1]){
 let [x,y,z]=coords15(e,s,d*(17+3*cos(s)))
 if(locate(x,z).d<12||lots.some(l=>dist8(x,z,l.x,l.z)<51))continue
 if(i>=81){
 if(d===1&&i!==82&&i!==83||d===-1&&(i===82||i===83))part(rock,0x86735a,x,y+3,z,14,19,14)
 const [u,b,v]=coords15(e,s,d*5.4)
 box(0xf5ecce,u,b+.57,v,.31,1.1,.31);box(0x293538,u,b+.58,v,.34,.36,.34)
 }else if(!lake8(x,z))tree(x,y,z,1.14+.37*sin(s))
 }
 }
 flush()
 }
 // Lake, promenade, moored boats and tea terraces.
 part(cyl,0x308991,-213,.25,-378,138,.22,90)
 for(let j=0;j<22;j++)box(0xb58e65,-215+j*1.07,.59,-426,1.03,.17,4)
 for(let j=0;j<4;j++){
 let x=-211+j*8,z=-412+j%2*7
 box(paint[j],x,.75,z,2.1,.66,6.6,0,.27)
 box(0xffedd0,x,1.05,z,1.7,.22,4.5,0,.27)
 }
 label(town8,'फेवा ताल   •   LAKESIDE',9,1.54,-218,3.72,-455,'#16516a','#fff',pi)
 flush()
 for(let [x,z,name] of [[-491,44,'मुग्लिन  •  थकाली खाना'],[354,496,'नारायणगढ  •  खाजा घर'],[-458,707,'पहाडी भान्सा'],[962,113,'धरान  •  चिया पसल'],[-913,-81,'त्रिशूली  •  माछा']]){
 if(!place10(x,z,10,8))continue
 let y=ground8(x,z)
 box(0xb65c36,x,y+3.22,z,17,6.44,13);box(0x174953,x,y+6.55,z,19,.36,14)
 shopWalls18(x,y,z,17,13,6.44,1);shop13(x,y,z,1);solid8(x,z,17,13);label(town8,name,13,1.35,x,y+3.62,z-6.69,'#903929','#fff3aa',pi)
 flush()
 }
 for(let site of sites15){
 const e=roads[site.edge],[x,y,z]=coords15(e,site.s)
 if(site.name!=='Documents'){
 gantry(e.i,site.s-22,'TRUCKS  •  SCALE','TRUCKS  •  SCALE')
 box(0x757f80,x,y+.076,z,14,.064,14,0,e.angle)
 for(let k of [-6,6])box(0xf7bc35,x+k*e.dx,y+.13,z+k*e.dz,14,.04,.26,0,e.angle)
 }
 let [u,h,v]=coords15(e,site.s,-11.9)
 box(0x22658d,u,h+1.59,v,3.4,3.18,3.4)
 box(0xafdbde,u,h+2,v,3.51,1.14,3.51)
 box(0xf2d5a8,u,h+3.27,v,4.23,.27,4.23)
 }
 flush()
 for(let [i,l] of lots.entries()){
 let {x,z,a}=l,y=ground8(x,z),sign=Math.sign(z||1)
 let u=x-a*17,v=z+sign*12
 for(let j of [-1,1]){
 box(0x1b3034,u+4*j,y+.9,v+.66,.12,1.7,.1)
 box(0x3a454c,u+4*j+.31,y+1.55,v+.63,.52,.095,.09)
 box(0x282c28,u+4*j+.5,y+1.21,v+.65,.08,.73,.11)
 }
 if(i>=21||i===0){
 label(town8,'LODGE   •   खाना',7.2,1.06,x+16.85*a,y+4.22,z-9,'#713025','#fff6d4',-a*pi/2)
 if(i===26){
 for(let j=-2;j<=2;j++){
 box(0x17475f,x+j*7,y+5,z-19,6.94,.48,7)
 box(0xffbd43,x+j*7,y+2.45,z-22,.24,4.9,.24)
 label(town8,'BAY 0'+(j+3),3,.89,x+j*7,y+4.37,z-15.46)
 }
 }
 }
 flush()
 }
 // Reusable passengers, patrol beacons and terminal loading equipment.
 for(let j=0;j<5;j++){let p=walkers[j%4].g.clone();town8.add(p);queues15.push(p)}
 for(let [i,a] of shuttles.entries()){
 if(i===3||i===12){
 box(0x154368,0,2.23,0,2.16,.23,4.36)
 label(a.m,'नेपाल प्रहरी',1.86,.41,0,1.77,specs[a.k].l/2+.17,'#123060','#fff')
 batch(a.m)
 for(let d of [-1,1])police15.push(glow9(a.m,d<0?0xe93425:0x2189ff,.49,.23,.32,d*.31,2.99,-.22))
 }
 if(a.k!==2&&i!==0){
 let p=walkers[i%4].g.clone();town8.add(p);bay15.push({a,p})
 }
 }
 rubble15=new T.Group();town8.add(rubble15)
 for(let j=0;j<13;j++)part(rock,j%2?0x827261:0x5f5246,j-6,.74,1.4*sin(j*11),2.37,2+1.6*cos(j*3),2.75)
 batch(rubble15)
 loading15=new T.Group();town8.add(loading15)
 box(0xe6a01a,0,.66,0,1.37,1.11,1.94)
 box(0x2b3e47,0,1.4,-.93,1.21,2.8,.19)
 for(let a of [-1,1])for(let z of [-.62,.62])part(cyl,0x192432,a*.65,.39,z,.78,.24,.78,pi/2)
 batch(loading15)
 crane15=new T.Group();loading15.add(crane15)
 for(let d of [-1,1])box(0x474b4b,d*.43,0,-1.73,.16,.12,1.83)
 batch(crane15)
}
function init15(r){
 r.hunger15??=0;r.nights15??=0;r.cleared15??={};r.check15=null
 r.cycle15??=0;r.event15??=r.contract?.tour===5?'Landslide':'Roadworks'
 r.next15??=r.clock+83
 if(r.loaded&&!freight9()&&r.contract&&!r.seats15)board15(r)
 for(let a of shuttles){a.fuel15=null;a.turn15=0;a.lift15=0}
}
function board15(r){
 if(freight9())return
 r.seats15=Array.from({length:r.contract?.count||car().load},(_,j)=>({score:100,limit:2.6+(j*17%23)/10,stop:r.contract?.line28?r.contract.order[r.pass28?.[j]]??r.goal:r.goal}))
 r.request15=false
}
function arrive15(r){
 if(!r.seats15?.length)return
 let avg=r.seats15.reduce((n,p)=>n+p.score,0)/r.seats15.length
 r.comfort=min(r.comfort,Math.round(avg));r.seats15=[];r.request15=false
}
function ratings15(){
 show('cabTools',false);pause()
 let seats=tr.seats15||[]
 grid('Passenger feedback',seats.length?seats.map((p,i)=>line('Seat '+(i+1)+' · '+stopName(p.stop),Math.round(p.score)+'%')).join(''):'No passengers aboard', [['Resume','resume()']])
}
function rest15(night){
 if(mode!=='pause'||terminal9()<0)return
 const cost=night?350:80
 if(state.cash<cost){grid('Station','Insufficient cash · '+money(cost),[['Resume','resume()']]);return}
 state.cash-=cost;tr.hunger15=0;tr.tired11=night?0:max(0,tr.tired11-18)
 tr.clock+=night?240:15
 if(night){tr.nights15++;state.time=0;tr.fatigue=0;tr.heat11=35}
 save();resume();notice(night?'Morning · rested and fed':'Dal bhat · hunger restored')
}
function incident15(r){
 if(!state.incidents||r.contract?.tour===5||r.clock<r.next15)return
 if(r.closed>=0){
 r.closed=-1;r.next15=r.clock+71;notice('Road reopened · GPS updated')
 }else{
 const type=r.cycle15++%3
 const ids=[[28,66,70,12],[84,53,81,35],[89,75,47,18]][type]
 const i=ids.find(i=>{let [x,,z]=coords15(roads[i],roads[i].l/2);return dist8(x,z,r.x,-r.s)>95&&!shuttles.some(a=>a.active&&a.e.i===i)})
 if(i==null){r.next15+=10;return}
 r.closed=i;r.event15=['Accident','Landslide','Roadworks'][type];r.next15=r.clock+54
 for(let a of shuttles)if(a.next?.edge.i===i)a.next=null
 notice(r.event15+' · follow GPS diversion')
 }
}
function tick15(r,dt,road){
 incident15(r)
 const speed=abs(r.v)
 if(r.x< -710&&ravine15(r.x,-r.s)>.005)r.trafficMsg='Cliff edge · steer back'
 if(speed>1)r.hunger15=min(100,r.hunger15+dt*(.15+speed*.004))
 if(r.hunger15>=85)r.tired11=min(100,r.tired11+dt*.16)
 if(r.seats15?.length&&r.loaded){
 const force=max(abs(r.acc13||0),abs(r.v*(r.yawRate||0)))
 if(force>2.6)for(let p of r.seats15)p.score=max(0,p.score-dt*max(0,force-p.limit)*1.75)
 if(!r.request15&&dist8(r.x,-r.s,lots[next9()].x,lots[next9()].z)<105){
 r.request15=true;notice('Stop requested · '+stopName(next9()));tone(835,.19,.08)
 }
 }
 r.check15=null
 for(let p of sites15){
 if(road.e.i!==p.edge||road.d>8||r.cleared15[p.edge]||p.name==='Weighbridge'&&!freight9())continue
 let delta=road.s-p.s
 if(abs(delta)>38)continue
 r.trafficMsg=p.name+' · stop within 12 m · '+Math.round(abs(delta))+' m'
 if(abs(delta)<12)r.check15=p.edge
 if(abs(delta)<2&&delta*r.v*(-sin(r.yaw)*road.e.dx-cos(r.yaw)*road.e.dz)<=0){
 r.v=0;cruise=false
 }
 }
 if(r.closed>=0&&r.event15==='Accident'&&paths8[road.e.a].some(n=>n[1].i===r.closed)&&road.s<82)r.trafficMsg='Accident queue · use GPS diversion'
 if(r.closed===road.e.i)r.trafficMsg=r.event15+' · detour ↶'
 if(r.clock<(r.yield15||0))r.trafficMsg='Ambulance · keep left'
}
function inspect15(){
 let p=sites15.find(a=>a.edge===tr.check15)
 if(!p||mode!=='drive'||walking)return
 tr.cleared15[p.edge]=true;tr.check15=null;tr.v=0;pause()
 let details=p.name==='Documents'?line('Route',tr.contract?'Commercial':'Free drive')+line('Vehicle',modelName(modelID()))+line('Plate',String(state.wraps[modelID()].plate||'Temporary').replace(/[^a-zA-Z0-9 \u0900-\u097F-]/g,''))+line('Road permit','Verified'):line('Gross mass',Math.round(tr.mass13)+' kg')+line('Cargo',tr.loaded?payload9():'Empty')
 grid(p.name,details+line('Inspection','Cleared'),[['Continue','resume()']])
}
function hud15(){
 if(walking)return
 if(tr.check15&&abs(tr.v)<.25&&!tr.handling){
 show('action',true);$('action').textContent=tr.check15===82?'Show documents':'Weigh vehicle'
 }
 if(tr.hunger15>69)$('condition').innerHTML+='<br>Hunger '+Math.floor(tr.hunger15)+'% · Station'
 if(tr.request15&&tr.loaded&&!tr.handling&&!tr.trafficMsg){show('routeHint',true);$('routeHint').textContent='Stop requested · '+stopName(next9())}
}
function countdown15(id,e){
 const t=(tr.clock+id*3+(abs(e.dx)>abs(e.dz)?16:0))%28
 return Math.ceil((t<9?9:t<12?12:28)-t)
}
function reply15(){
 if(!state.audio||tr.clock<(tr.reply15||0))return
 let a=shuttles.find(a=>a.active&&dist8(a.x,a.z,tr.x,-tr.s)<37)
 if(a){tr.reply15=tr.clock+5;setTimeout(()=>{if(isWorld()&&mode==='drive')tone(a.k===2?158:418,.29,.07,'triangle')},400)}
}
function flow15(a,i,e,id,dist,v,dt){
 if(a.path)return v
 if(a.fuel15){
 const f=a.fuel15;f.elapsed+=dt
 let p=clamp(f.elapsed/6,0,1)-clamp((f.elapsed-10)/6,0,1)
 p=p*p*(3-2*p)
 const nx=f.x+(f.tx-f.x)*p,nz=f.z+(f.tz-f.z)*p
 if(dist8(nx,nz,tr.x,-tr.s)<10){f.elapsed-=dt;a.brake=true;return -1}
 a.x=nx;a.z=nz
 a.m.position.set(a.x,ground8(a.x,a.z),a.z)
 a.speed=0;a.brake=true;a.blink=f.elapsed<8?-1:1
 if(f.elapsed>=16){a.fuel15=null;a.blink=0;a.served10=true}
 return -1
 }
 if(i>0&&i%4===2&&!a.served10&&dist<49&&dist>26&&!e.narrow){
 let l=lots.find(l=>l.id===id)
 if(l&&dist8(l.x,l.z,tr.x,-tr.s)>62){
 let tx=l.x-l.a*17,tz=l.z+Math.sign(l.z||1)*12
 if(!shuttles.some(b=>b.fuel15?.tx===tx&&b.fuel15?.tz===tz)){
 a.fuel15={tx,tz,x:a.x,z:a.z,elapsed:0};a.wait=0;return 0
 }
 }
 }
 if(i===0&&dist8(tr.x,-tr.s,a.x,a.z)<42)tr.yield15=tr.clock+.45
 if(signals9.includes(id)&&dist<35&&dist>12&&(tr.clock+id*3)%28>=24)v=min(v,max(0,dist-19))
 if(tr.closed>=0&&tr.event15==='Accident'){
 let b=roads[tr.closed], [x,,z]=coords15(b,b.l*.5)
 if(dist8(x,z,a.x,a.z)<115)v*=.28
 if(paths8[id].some(q=>q[1]===b)&&dist<75)v*=.51
 }
 if(rush9()&&signals9.includes(id)&&dist<82)v*=.78
 if(e.narrow)v=min(v,6)
 if(i===3||i===12)v=min(9,v)
 return v
}
function frame15(t,m){
 const r=tr,l=lots[r.goal],loading=r.handling>0
 police15.forEach((p,i)=>p.visible=(t%660<330)===!!(i%2))
 let near=lots.find(v=>dist8(v.x,v.z,r.x,-r.s)<102)
 queues15.forEach((p,i)=>{
 p.visible=!!near&&(!loading||near!==l||i/5<r.handling/2.6)
 if(!p.visible)return
 let x=near.x+near.a*7,z=near.z-4+i*1.42
 p.position.set(x,ground8(x,z),z);p.rotation.y=-near.a*pi/2+.12*sin(i+t*.002)
 })
 for(let {a,p} of bay15){
 p.visible=a.active&&a.park10&&a.wait>.55&&!a.fuel15&&dist8(a.x,a.z,r.x,-r.s)<98
 if(p.visible){
 const f=clamp((a.wait-.55)/4,0,1)
 p.position.copy(a.m.position).add(new V(-1.02-f*2,.43*(1-f),-specs[a.k].l*.31).applyAxisAngle(new V(0,1,0),a.m.rotation.y))
 p.rotation.y=a.m.rotation.y-pi/2;stride10(p,t*.012)
 }
 }
 if(loading&&!freight9())for(let [i,p] of riders10.entries()){
 const f=clamp((r.handling-.35*i)/1.96,0,1)
 p.position.y+=.13*sin(f*pi)
 }
 loading15.visible=loading&&freight9()
 if(loading15.visible){
 let f=clamp(1-r.handling/2.6,0,1);if(r.loaded)f=1-f
 loading15.position.copy(m.position).add(new V(0,0,car().l/2+5.1-2.67*f).applyAxisAngle(new V(0,1,0),r.yaw))
 loading15.rotation.y=r.yaw;crane15.position.y=.35+1.03*min(1,2*f)
 box11.position.set(0,crane15.position.y+.05,car().l/2+3.37-2.67*f)
 }
 rubble15.visible=r.closed>=0&&r.event15==='Landslide'
 crash9.visible=truck11.visible=r.closed>=0&&r.event15==='Accident'
 if(r.closed>=0){
 let e=roads[r.closed], [x,y,z]=coords15(e,e.l/2)
 rubble15.position.set(x,y,z);rubble15.rotation.y=e.angle
 crash9.position.set(x,y,z);crash9.rotation.y=e.angle+.65
 truck11.position.set(x+9*e.dx,y,z+9*e.dz);truck11.rotation.y=e.angle-.34
 }
}

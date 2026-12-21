// Small groups of shared geometry keep the road scene within mobile draw budgets.
let decor10,rail10,boom10,goat10,crew10,falls10,guard10,tail10
const arms10=[],gates10=[],riders10=[]
function dress10(){
 if(decor10){
 decor10.removeFromParent()
 decor10.traverse(m=>{if(m.isMesh){m.geometry.dispose();if(m.material.map&&m.material!==mat){m.material.map.dispose();m.material.dispose()}}})
 }
 const q=car(),d=q.l/2,w=q.w/2,h=q.h,k=state.k
 decor10=new T.Group();fleet[k].add(decor10)
 const logo=Array.from(state.firm.trim()||'YT').slice(0,3).join('').toUpperCase()
 for(let a of [-1,1]){
 let x=a*(w+.026)
 for(let j=0;j<3;j++)box(0xc6d2d3,x,.53+j*.06,-d+1.15,.046,.024,.73)
 box(0x17262d,x,1.46,-d+1.54,.041,.048,.25)
 for(let j=0;j<3;j++)box(j===1?0xffc43e:0xd54b30,x,.48,d-.35-.24*j,.035,.08,.19)
 const bg=['#105752','#a63c21','#122c4a'][state.badge10]
 let tag=label(decor10,['▲ ','☀ ',''][state.badge10]+logo,.92,.33,x+a*.042,1.18,-d+.89,bg,'#ffe4a4',a*pi/2)
 tag.renderOrder=1
 if(state.kit10===2){box(0x374451,x*.78,h+.14,-d+1.2,.045,.11,1.95)}
 }
 for(let j=-2;j<=2;j++){
 box(0x26323b,0,.65+j*.07,-d-.165,w*.85,.036,.04)
 if(state.kit10===1)box(0xffb22a,j*w*.34,h+.057,-d+.35,.17,.112,.19)
 if(state.kit10===2)box(0x242b34,0,h+.1,-d+1.2+j*.42,w*1.65,.06,.07)
 }
 let mesh=batch(decor10);mesh.castShadow=true
}
function cabin10(){
 for(let s of [-1,1]){
 for(let j=0;j<6;j++)box(0x101a21,s*.394,-.264+j*.009,-.854,.134,.005,.016)
 let g=new T.Group();cab.add(g);arms10.push(g);g.position.set(s*.39,-.32,-1.16)
 box(0x202833,0,.163,0,.011,.34,.009);box(0x12171b,.028,.39,0,.022,.33,.014,0,0,-.14)
 batch(g)
 }
 box(0x283b40,.687,.385,-1.13,.024,.196,.02)
 part(rock,0xf5a845,.687,.26,-1.13,.062,.073,.044)
 for(let j=0;j<4;j++)box(j===0?0xf34c31:0x6fc2ac,-.35+j*.033,-.29,-.812,.02,.016,.024)
 batch(cab)
}
cabin10()
function place10(x,z,w,d){
 return !blockers.some(b=>abs(b.x-x)<b.w+w&&abs(b.z-z)<b.d+d)&&locate(x,z).d>Math.hypot(w,d)+9&&!lots.some(l=>dist8(x,z,l.x,l.z)<65)
}
function build10(){
 const flush=parent=>{let m=batch(parent||town8);if(m)m.castShadow=m.receiveShadow=true}
 // Suspension cables on the western and Lakeside bridges.
 for(let x of [-650,-315]){
 for(let a of [-1,1]){
 for(let z of [-279,-165])box(0xb14932,x+a*8.5,8,z,.8,16,.9)
 for(let j=0;j<57;j++){
 let u=j/57,v=(j+1)/57,y=11+18*(u-.5)**2,h=11+18*(v-.5)**2
 box(0x412e2d,x+a*8.5,(y+h)*.5,-278+j*2,.205,.22,2.16,-atan((h-y)*.5))
 if(!(j%3))box(0x516573,x+a*8.5,y/2,-279+j*2,.064,y,.064)
 }
 }
 flush()
 }
 falls10=new T.Group();town8.add(falls10)
 for(let j=-4;j<=4;j++){
 part(rock,0x606357,-749+j*5,6,-300,13,31+8*cos(j),23)
 box(0x90d2db,-749+j*1.32,8,-287,1.62,21,2.2,-.11)
 for(let n=0;n<6;n++)box(0xecffff,-749+j*1.32,3*n+sin(j),-284.1,.32,1.51,.47)
 }
 flush(falls10)
 for(let j=0;j<24;j++)part(rock,0xcaedf4,-750+sin(j*4)*9,-2,-283+5*cos(j),3,2.3,4)
 flush()
 let ads=['हिमाल चिया','यात्रा होटल','खाजा घर','हाम्रो पसल','ताजा फलफूल','सफा यात्रा']
 for(let e of roads){
 if(e.l>122&&!e.narrow)for(let [id,sign] of [[e.b,1],[e.a,-1]]){
 if(!lots.some(l=>l.id===id))continue
 let ds=sign===1?e.l-43:43,dx=e.dx*sign,dz=e.dz*sign,x=e.x+ds*e.dx-dz*9.4,z=e.z+ds*e.dz+dx*9.4,y=ground8(x,z)
 if(z<-155&&z>-285||locate(x,z).d<9.25)continue
 solid8(x,z,.12,.12)
 box(0x2c4542,x,y+1.6,z,.12,3.2,.12)
 label(town8,'BUS STOP',1.56,.65,x,y+3,z,'#124450','#fff',e.angle+(sign>0?pi:0))
 flush()
 }
 if(e.l<115||abs(e.dz)>.1)continue
 const x=e.x+e.dx*e.l*.55,z=e.z-19,y=ground8(x,z)
 if(!place10(x,z,6,5))continue
 box(0xf2d195,x,y+3,z,11,6.5,8)
 box(0x8a482e,x,y+6.25,z,11.8,.57,9)
 for(let a=-1;a<=1;a++){
 box(0x234552,x+a*3.45,y+4.8,z+4.1,2.13,1.51,.17)
 box(0x7a4131,x+a*3.45,y+1.36,z+4.1,2.77,2.8,.25)
 }
 for(let a=-5;a<=5;a++)box(a%2?0xb63124:0xffd795,x+a,y+2.85,z+4.72,1,.16,1.6,.17)
 label(town8,ads[e.i%6],8,1.04,x,y+3.54,z+4.18,e.i%2?'#106255':'#a52721','#fff1b7')
 solid8(x,z,11,8);flush()
 }
 goat10=new T.Group();town8.add(goat10)
 box(0xe8d6ae,0,.61,0,.46,.54,.97);box(0x784b37,0,.94,-.5,.41,.39,.4)
 for(let s of [-1,1]){box(0xe4c17f,s*.15,1.17,-.47,.07,.29,.08,-.39);for(let a of [-1,1])box(0x473c31,s*.15,.25,a*.31,.09,.5,.09)}
 flush(goat10)
 for(let i=0;i<18;i++)part(rock,i%2?0x805a40:0x86745a,sin(i*37)*6.3,0,-2+2*cos(i),1+i%3,1+i%4,3)
 flush(closure9)
 crew10=walkers[2].g.clone();closure9.add(crew10);crew10.position.set(-5,0,3.8)
 box(0xf88726,0,1,0,.49,.53,.32);part(cyl,0xffc21b,0,1.75,0,.53,.17,.46);flush(crew10)
 guard10=walkers[1].g.clone();town8.add(guard10)
 box(0x183852,0,1.69,0,.42,.12,.52);box(0xeedfb7,.09,1.13,.15,.17,.094,.035);flush(guard10)
 for(let a of [0,1]){let p=walkers[a].g.clone();town8.add(p);riders10.push(p)}
}
function stop10(a,e,dist,dt,i){
 a.park10=false
 if(i&&a.k!==2&&!e.narrow&&lotAt28.has(a.sign>0?e.b:e.a)&&dist<52&&dist>24){
 if(!a.served10){a.served10=true;a.wait=(a.k===1?6.3+min(3,(seats24[a.model24]||0)/12):4.8)+(i%3)*.65}
 a.park10=a.wait>.45
 }
}
function rules10(road,dt){
 const r=tr,z=-r.s
 if(road.e.mud){
 r.v*=1-dt*(.126+wet()*.14)
 if(abs(r.x)<63&&r.clock%24<10){r.trafficMsg=L('Livestock · slow down','चौपाया · बिस्तारै');if(abs(r.x)<6&&abs(z-539+2.4*(r.clock%24))<3)r.v=0}
 }
 if(r.skid10)r.trafficMsg=L('Skidding · ease steering','चिप्लिँदै · बिस्तारै मोड्नुहोस्')
 if(r.risk10>.34)r.trafficMsg=L('Rollover risk · slow down','पल्टिने जोखिम · गति घटाउनुहोस्')
}
function stride10(person,t){
 person.children.forEach((o,i)=>{if(o.isGroup)o.rotation.x=(i%2?1:-1)*sin(t)*(i>2?-.32:.48)})
}
function animate10(t,m){
 if(mode==='menu')return
 const r=tr
 for(let a of arms10)a.rotation.z=-1.43+(wipe===2||wipe===1&&wet()>.08?1.25*(1-cos(t*(wipe===2?.009:.005))):0)
 if(!isWorld())return
 const u=r.clock%24
 goat10.visible=u<10;goat10.position.set(0,.04*abs(sin(u*8)),539-u*2.4)
 falls10.position.y=-((t*.007)%3)
 crew10.rotation.y=.54*sin(t*.003);stride10(crew10,t*.005)
 guard10.visible=!!r.handling&&!freight9()
 if(guard10.visible){
 guard10.position.copy(m.position).add(new V(-car().w*.5-.94,0,-car().l*.34-.84).applyAxisAngle(new V(0,1,0),r.yaw))
 guard10.rotation.y=r.yaw+.46*sin(t*.004);passenger9.rotation.y=r.yaw+(r.contract?.index===r.contract?.order.length-1?-pi/2:pi/2)
 stride10(passenger9,t*.012)
 }
 riders10.forEach((o,j)=>{
 o.visible=guard10.visible
 if(!o.visible)return
 let f=clamp((r.handling-.38*j)/1.75,0,1)
 if(r.contract?.index===r.contract?.order.length-1)f=1-f
 o.position.copy(m.position).add(new V(-car().w*.5+.33-(4.1+j*.83)*f,.55*(1-f),-car().l*.34+f*(1.4+j)).applyAxisAngle(new V(0,1,0),r.yaw))
 o.rotation.y=r.yaw+(r.contract?.index===r.contract?.order.length-1?-pi/2:pi/2);stride10(o,t*.011+j)
 })
 if(r.over10){show('routeHint',true);$('routeHint').textContent=L('Rolled over · Pause → Recover or Tow','पल्टियो · पज गरी उद्धार गर्नुहोस्');show('action',false)}
}

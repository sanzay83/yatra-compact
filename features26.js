// Bodywork, controls and dispatch additions for 2.5
let step26=null,fan26,blade26,flowers26
const smooth26=x=>{x=clamp(x,0,1);return x*x*(3-2*x)}
function quarry26(r,start,L,w){
 if(generating24)return
 r.heap26=group16(r.deck26,0,1.3,start+L/2)
 box(0x756b5c,0,.45,0,2*w-.31,.9,L-.21)
 for(let i=0;i<9;i++)for(let j=0;j<16;j++){
 const x=(i-4)*(w-.28)/4
 part(rock,[0x928b80,0x887f6e,0x595755,0xa29889][(j*5+i*3)%4],x,1.16-.21*x*x+.083*sin(i*7+j*13),(j-7.5)*(L-.52)/15,.4,.46,.48,i,j)
 }
 mesh16(r.heap26)
 r.ram26=group16(r.body,0,.82,start+.48)
 part(cyl,0xc6ced2,0,.5,0,.158,1,.158);mesh16(r.ram26,'chrome12')
 r.socket26=group16(r.body,0,.82,start+.48)
 part(cyl,0x343f4a,0,.165,0,.255,.33,.255);mesh16(r.socket26)
}
function startTip26(final){
 if(!final||modelID()!==3)return false
 if(!tr.dump26){
 tr.dump26=.001;tr.v=0;keys={};cruise=false;tr.rear11=false
 talk20('tip26',4);noise17(2.8,.094,870)
 }
 return true
}
function service26(dt){
 if(!tr.dump26)return false
 const last=tr.dump26;tr.dump26+=dt
 if(last<2.4&&tr.dump26>=2.4)noise17(1.7,.13,310)
 if(last<4&&tr.dump26>=4)noise17(1.9,.083,630)
 if(tr.dump26>=6){tr.dump26=0;isWorld()?complete9():interact()}
 return true
}
function addons26(r,{bus,van,truck,w,d,h,top,belt,f}){
 const id=modelID(),g=r.parts
 if(truck||bus){
 for(let {wheel,a,R} of r.rollers){
 for(let j=0;j<10;j++){
 const t=pi*j/5
 part(cyl,j===0?0xe1b447:0xabb3b7,a*.143,R*.325*sin(t),R*.325*cos(t),.031,.064,.031,pi/2)
 }
 part(cyl,0x424853,a*.145,0,0,.142,.065,.142,pi/2)
 mesh16(wheel,'chrome12')
 }
 }
 if(id===23){
 for(let a of [-1,1]){
 box(0x087a78,a*(w+.014),belt-.21,.07,.035,.194,2*d-.62)
 box(0x65e2cf,a*(w+.016),belt-.35,.07,.036,.046,2*d-.62)
 label(g,'बागमती  •  ELECTRIC',1.87,.197,a*(w+.04),belt-.205,.51,'#087a78','#edfff6',a*pi/2)
 }
 loft16(0xeaf1eb,[[top-.036,.72,-.72,.91],[top+.16,.63,-.53,.75]],.12)
 for(let j=0;j<9;j++)box(0x263f46,0,top+.165,-.37+j*.107,1.04,.015,.046)
 label(g,'रत्नपार्क  •  भक्तपुर',1.48,.184,0,top-.15,f+.015,'#123534','#8bffc3',pi)
 mesh16(g,'paint12')
 }
 if(![0,1,7,14,15,18].includes(id))return
 const len=min(3,d*.93),z=d-len*.5-.42
 box(0x2b3439,0,top+.046,z,1.55,.075,len)
 for(let a of [-1,1]){
 box(0x929fa5,a*.76,top+.252,z,.039,.046,len)
 for(let j=0;j<5;j++)box(0x606e73,a*.76,top+.153,z+len*(j/4-.5),.031,.21,.031)
 }
 mesh16(g,'chrome12')
 for(let j=0;j<6;j++){
 const x=j%2?.36:-.36,Z=z+(Math.floor(j/2)-1)*len/3,H=.24+.11*(j%3)
 bead12([0x833421,0x204162,0xa9844d,0x595850,0x21473d,0x40354d][j],x,top+.083+H/2,Z,.67,H,len*.303)
 for(let a of [-1,1])box(0x241e1b,x+a*.168,top+.09+H/2,Z,.039,H+.024,len*.311)
 }
 mesh16(g)
 if(!bus)return
 r.drapes26=group16(g,0,top-.18,0)
 for(let a of [-1,1])for(let j=0;j<7;j++){
 const Z=-d+2.36+j*(2*d-2.93)/7
 for(let k=0;k<4;k++){
 const c=id===18?[0x713257,0x9a5673]:id===7?[0xa06a30,0xd29b56]:[0x254659,0x42828b]
 box(c[k%2],a*(w-.018+k%2*.016),-.46,Z+k*.053,.034,.89,.056,0,0,(1.5-k)*.036)
 }
 box(0xe4b366,a*(w+.008),-.51,Z+.079,.04,.066,.175)
 }
 mesh16(r.drapes26)
}
function motion26(r,a){
 const t=performance.now()*.001,v=abs(a?.v||0)
 if(r.drapes26)r.drapes26.rotation.x=clamp((a?.roll||0)*.05,-.008,.008)+.002*sin(t*3)*min(1,v/8)
 if(r.cloth26&&!state.eco&&t-(r.time26||0)>.06){
 const p=r.cloth26,b=r.rest26,s=min(v/19,1)*.034
 for(let j=0;j<b.length;j+=3)if(b[j+1]>2.55)p.array[j+1]=b[j+1]+s*sin(5*b[j+2]+t*7)*cos(4*b[j])
 p.needsUpdate=true;r.time26=t
 }
 if(!r.heap26)return
 if(running9?.cargo)running9.cargo.visible=false
 const u=a?.dump26||0,angle=.78*(smooth26(u/2.8)-smooth26((u-4)/2)),D=car().l/2-.066,H=1.15
 r.deck26.rotation.x=angle
 r.deck26.position.set(0,H-H*cos(angle)+D*sin(angle),D-H*sin(angle)-D*cos(angle))
 if(u)r.flap.rotation.x=-angle*1.67
 r.heap26.visible=!!a?.loaded&&u<3.94;r.heap26.scale.y=max(.01,1-smooth26((u-1.84)/2.1))
 const reach=D-r.ram26.position.z,dy=.33+reach*sin(angle),dz=reach*(1-cos(angle))
 r.ram26.scale.y=Math.hypot(dy,dz);r.socket26.rotation.x=r.ram26.rotation.x=Math.atan2(dz,dy)
}
function cycle26(n){
 const k=n?'tune26':'depth26';state[k]=((state[k]||0)+1)%(n?6:3);save();console22()
}
function cockpit26(wide,bus,top){
 if(!fan26){
 const geo=new T.PlaneGeometry(1,1,36,8)
 dash21.geometry=geo
 fan26=group16(panel21);blade26=group16(fan26)
 const make=(p,g,c,x,y,z)=>{let o=new T.Mesh(g,new T.MeshBasicMaterial({color:c}));p.add(o);o.position.set(x,y,z);return o}
 for(let j=0;j<5;j++){
 const a=j*pi*.4
 make(blade26,new T.SphereGeometry(.04,10,6),0x517179,.057*cos(a),.057*sin(a),0).scale.set(1,.42,.18)
 blade26.children[j].rotation.z=a+.26
 }
 for(let j=1;j<=4;j++)make(fan26,new T.TorusGeometry(.026*j,.003,5,32),0x303439,0,0,.013)
 for(let j=0;j<6;j++)make(fan26,new T.BoxGeometry(.207,.004,.006),0x45474b,0,0,.016).rotation.z=j*pi/6
 make(fan26,new T.BoxGeometry(.024,.137,.04),0x242a2c,0,-.143,-.011)
 make(fan26,new T.SphereGeometry(.026,12,6),0xd09850,0,0,.02)
 flowers26=group16(panel21)
 for(let j=0;j<23;j++)make(flowers26,new T.SphereGeometry(.023,8,6),[0xb33618,0xee9017,0xffc738][j%3],(j-11)*.031,.0031*(j-11)**2,0)
 make(wheel,new T.TorusGeometry(.454,.014,8,64),0x252225,0,0,.001)
 }
 if(dash21.userData.w!==wide||dash21.userData.id!==modelID()){
 const p=dash21.geometry.attributes.position,uv=dash21.geometry.attributes.uv
 for(let i=0;i<p.count;i++){
 let x=uv.getX(i)-.5,y=uv.getY(i)-.5,d=.016*cos(x*pi)*sin((.5+y)*pi)*(bus?1:.74)
 p.setXYZ(i,x-d*(x+dash21.position.x/dash21.scale.x),y-d*(y+dash21.position.y/dash21.scale.y),d)
 }
 p.needsUpdate=true;dash21.userData.w=wide;dash21.userData.id=modelID()
 }
 fan26.visible=bus&&state.fan26!==false;fan26.scale.setScalar(.73);fan26.position.set(.73*(.85*wide),.73*(top+.102),-.73)
 blade26.rotation.z=tr.engine?performance.now()*.019:0
 flowers26.visible=bus&&state.decor22!==false;flowers26.position.set(-.32,.666,-.75);flowers26.scale.setScalar(.75);flowers26.rotation.z=(tr.roll||0)*.8
}
const stalls26=new Map()
function street26(s,n,x,y,z,d,floors){
 stalls26.delete(s)
 if([1,7,11].includes(n)){
 stalls26.set(s,[x+1.64,z,roadKind])
 const X=x+1.44,Z=z+d*.24
 part(cyl,0x68402b,X,y+.95,Z,.064,1.9,.064)
 for(let j=0;j<8;j++){
 const a=j*pi/4,b=a+pi/4
 line16(0x663512,[X,y+2.4,Z],[X+1.26*cos(a),y+2.03,Z+1.26*sin(a)],.024)
 box(j%2?0xc92f25:0xf5bd42,X+.57*cos(a),y+2.21,Z+.57*sin(a),1.28,.07,.8,-.29,-a)
 }
 part(cyl,0x965635,X,y+.78,Z,1.24,.08,1.24)
 for(let a of [-1,1]){
 box(0x593826,X,y+.38,Z+a*.85,1.28,.096,.36)
 for(let b of [-1,1])box(0x332820,X+b*.48,y+.18,Z+a*.85,.094,.39,.22)
 part(cyl,0xf5e4c8,X+.22*a,y+.89,Z,.106,.14,.106)
 }
 }else if(floors>1){
 const H=y+3.25
 box(0x512e20,x+.34,H,z,.98,.16,d*.82)
 for(let j=-8;j<=8;j++)box(0x663b24,x+.77,H+.49,z+j*d*.048,.085,.94,.074)
 box(0x352719,x+.77,H+.99,z,.137,.116,d*.82)
 for(let j=-2;j<=2;j++)box(0x8a482d,x+.43,H-.32,z+j*d*.17,.11,.94,.12,-.89)
 }
 if(n%2){
 for(let j=0;j<13;j++){
 const k=j/12
 box([0x2056ad,0xf9eddd,0xcb4138,0x17805b,0xffbd36][j%5],x+.59,y+2.49-.32*sin(k*pi),z+d*.83*(k-.5),.027,.294,.246,0,.15*sin(j),-.21*cos(k*pi))
 }
 }
}
function tea26(){
 if(isWorld())return false
 const x=tr.x+walkX*cos(tr.yaw)+walkZ*sin(tr.yaw),z=-tr.s+walkZ*cos(tr.yaw)-walkX*sin(tr.yaw)
 for(const [X,Z,k] of stalls26.values())if(roadKind===k&&Math.hypot(x-X,z-Z)<6.4)return true
 return false
}
function climb26(dt){
 const a=step26;a.t=min(1,a.t+dt/1.04)
 const p=smooth26(a.enter?1-a.t:a.t),x=car().w*.5,z=-car().l*.28
 walkX=x-.14+((a.x??x+.65)-x+.14)*p;walkZ=z+((a.z??z)-z)*p
 a.lift=(heavy17()?.86:.36)*(1-p)
 walker21.pace=.54*sin(pi*p);walker21.stride=p*8
 if(a.t>=1){step26=null;if(a.enter)leaveCab(true)}
}
function diner26(){
 panel('खाजा घर · Khaja ghar',line('Cash',money(state.cash))+line('Fatigue',Math.round(tr.tired11||0)+'%'),[['Milk tea · NPR 20','break26(1)'],['Dal bhat · NPR 95','break26(2)'],['Back','life22()']])
}
function break26(i){
 const cost=[0,20,95][i]
 if(!walking||state.cash<cost)return panel('Khaja ghar','Insufficient balance',[['Back','life22()']])
 state.cash-=cost;tr.tired11=max(0,(tr.tired11||0)-[80,12,35][i])
 if(!i){tr.fatigue=0;tr.heat11=35;tr.clock+=120;leaveCab(true);cam=1}
 else tr.hunger15=i===1?max(0,(tr.hunger15||0)-18):0
 resume();save();if(i&&state.voice&&state.audio)talk20('tea26',3,true);notice(['Cab rest complete','Milk tea','Dal bhat'][i])
}
const load26=r=>clamp(1-mass13[modelID()][0]/(r.mass13||mass13[modelID()][0]),0,.8)
function pull26(r,accel,v,th){
 const ev=[8,13,23].includes(modelID()),load=load26(r),g=r.gear||1
 const slip=(r.loose11?.13:.021)*wet()*(1+load)
 const drag=!th&&r.engine&&!r.rev?min(1,v/5)*(ev?.56:(retarder?.93:.34)/Math.sqrt(g))/(1+load):0
 return accel*(1-slip)*(ev||r.rev?1:1+load*(g===1?.16:-.035*(min(g,6)-1)))-drag
}
function roadSound26(r,v){
 if(r.loose11&&v>3&&cam===1){noise17(.081,.024+load26(r)*.031,330);noise17(.052,.022,1470)}
 const throttle=r.engine&&v>7&&(keys.gas||padGas)
 if(heavy17()&&r.power26&&!throttle&&![8,13,23].includes(modelID()))noise17(.38,.056,1880)
 r.power26=!!throttle
}
const day26=()=>new Date(Date.now()+345*60000).toISOString().slice(0,10)
function book26(row){
 const d=row.detail,days=state.days26??={},key=d.date26
 const rec=days[key]??={jobs:0,gross:0,tickets:0,staff:0,wages:0,daily:0,fuel:0,repair:0,net:0}
 rec.jobs++
 for(const [k,x] of Object.entries({gross:row.gross,tickets:d.tickets,staff:d.staff,wages:d.wages26,daily:d.overhead26,fuel:row.fuel,repair:row.repair,net:row.net}))rec[k]+=x||0
 for(const k of Object.keys(days).sort().reverse().slice(30))delete days[k]
}
function ledger26(i=0){
 const days=state.days26||{},keys=Object.keys(days).sort().reverse(),d=days[keys[i]],rows=[]
 if(i>0)rows.push(['Newer','ledger26('+(i-1)+')'])
 if(i+1<keys.length)rows.push(['Older','ledger26('+(i+1)+')'])
 rows.push(['Back','hub10()'])
 panel('Daily accounts',d?line(keys[i]+' · Nepal',d.jobs+' shifts')+[['Gross',d.gross],['Tickets issued',d.tickets],['Driver net',d.staff],['Wages included',d.wages],['Fleet overhead',d.daily],['Fuel / charge',d.fuel],['Repairs',d.repair],['Net after all adjustments',d.net]].map(([k,v])=>line(k,money(v))).join(''):'Complete a shift to open the ledger. Daily cost is NPR 55 per owned vehicle on the first settlement of each working day.',rows)
}

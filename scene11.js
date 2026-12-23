// Player-only details share one opaque batch, with separate glass and moving pieces.
const lever11=new T.Group(),band11=new T.Group()
cab.add(lever11,band11);lever11.position.set(.28,-.37,-.64)
box(0x232f36,0,.069,0,.02,.138,.02);box(0xd75126,0,.134,0,.077,.039,.036);batch(lever11)
for(let i=0;i<3;i++){
 const col=[0x33494b,0xf7ac39,0x08b49c][i]
 box(col,0,-.31,-.706,1.47,.009,.013)
 for(let a of [-1,1])box(col,a*.853,.13,-.96,.018,.55,.022,-a*.16)
 batch(band11)
}
for(let a of [-1,1]){
 box(0x96a2a4,a*.098,0,.01,.083,.027,.006)
 for(let j=-1;j<=1;j++)box(0x132632,a*(.091+j*.014),0,.016,.011,.015,.007)
}
for(let j=0;j<34;j++)box(0x74817c,.165*sin(j*.185),.165*cos(j*.185),.016,.005,.002,.003,-j*.185)
batch(wheel)
let details11,riders11,driver11,pane11,right11,back11,box11,smoke11,truck11,policeGuy11,flow11,trail11=[]
function trim11(){
 apply11()
 if(details11){
 details11.removeFromParent()
 details11.traverse(o=>{if(!o.isMesh)return;o.geometry.dispose();if(o.userData.base12?.isMeshPhongMaterial)o.userData.base12.dispose();if(o.material!==mat&&!o.material.userData.shared12){o.material.map?.dispose();o.material.dispose()}})
 }
 const g=details11=new T.Group(),q=car(),w=q.w*.5,h=q.h,d=q.l*.5,id=modelID(),b=freight9()?([6,10].includes(id)?2.89:2.45):q.l
 fleet[state.k].add(g)
 for(let [i,c] of band11.children.entries())c.visible=i===state.trim11
 const lean=id<3?[.64,.33,.19][id]:0,skin=0xbc805b
 box(0x263139,0,h*.509,-d+b/2,q.w-.19,.061,b-.24)
 box(0x24313a,0,h*.562,-d+.42+lean*.4,q.w-.26,h*.095,.54)
 if(freight9())box(0x293842,0,h*.69,-d+b-.09,q.w-.11,h*.39,.1)
 for(let a of [-1,1]){
 box(0x1d3037,a*w,h*.875,-d+b*.5,.068,.063,b-.23)
 for(let j=0;j<4;j++)box(j%2?0xfce398:0xf4921d,a*w*.82,h*.904,-d+.25+j*(b-.49)/3,.11,.053,.11)
 }
 batch(g)
 box(0x17415b,0,h*.691,-d+lean*.5-.047,q.w-.21,Math.hypot(.39*h,lean),.022,0,0,atan(lean/(.39*h)))
 pane11=batch(g)
 const glass=new T.MeshPhongMaterial({color:0x487688,transparent:true,opacity:.32,depthWrite:false,side:T.DoubleSide,shininess:42})
 pane11.material=glass
 for(let a of [-1,1])box(0x325164,a*w,h*.69,-d+b/2+lean*.5,.018,h*.37,b-lean-.21)
 batch(g).material=glass
 const person=(x,z,i)=>{
 const y=h*.53,up=h*.207
 box(0x283640,x,y+.165,z+.21,.47,.57,.16)
 box([0x20568b,0xc25536,0xd8a048,0x23847e,0x713945][i%5],x,y+up*.46,z,.42,up*.84,.245)
 part(rock,skin,x,y+up,z-.02,.3,.35,.3)
 part(rock,0x231e21,x,y+up+.12,z,.31,.189,.309)
 for(let a of [-1,1]){
 box(skin,x+.21*a,y+up*.5,z-.18,.095,.104,.34)
 if(i){
 const fabric=[0x182e44,0x272730,0x493832][i%3]
 box(fabric,x+.107*a,y+.02,z-.13,.165,.18,.39)
 box(fabric,x+.107*a,y-.142,z-.27,.137,.33,.16)
 box(0x231f1e,x+.107*a,y-.326,z-.32,.143,.108,.236)
 if(i%3===2)part(rock,0x291f1c,x+.086*a,y+up,z+.074,.155,.37,.19)
 }
 box(0x21222a,x+.062*a,y+up+.012,z-.159,.032,.024,.024)
 }
 }
 person(w*.51,-d+1.01+lean*.31,0);driver11=batch(g)
 if(!freight9()){
 riders11=riders24(g,person,w,d,id)
 }else riders11=null
 right11=new T.Group();g.add(right11);right11.position.set(w+.09,h*.5,-d+.36)
 box(q.c,0,-.29,.54,.075,.63,1.09)
 box(0x17242c,0,.21,1.04,.059,.43,.058)
 box(0xbcc8c4,.053,-.16,.83,.033,.047,.22)
 batch(right11)
 back11=new T.Group();g.add(back11)
 back11.position.set(-w+.06,1,d+.135)
 box(0x183440,w-.06,0,0,q.w-.14,.3,.075)
 for(let a of [-1,1])box(0xf6aa2b,w-.06+a*.71,0,.04,.32,.066,.031)
 batch(back11)
 const name=state.wraps[id].sign11
 if(name){
 label(g,name,q.w*.83,.32,0,h*.908,-d+lean-.21,'#092937','#ffdd79',pi)
 label(g,name,q.w*.85,.31,0,h*.733,d+.26,'#092937','#ffdd79')
 }
 if(state.art11){
 let tag=label(g,state.art11===1?'हिमाल  •  यात्रा':'शुभ यात्रा',q.w*.76,.42,0,freight9()?1.83:1.42,d+.21,state.art11===1?'#077476':'#962b23','#fff4b2')
 for(let a of [-1,1])for(let i=0;i<5;i++)box(i%2?0xffad2b:0x119da4,a*(w-.14),1.35+i*.12,d+.19,.14,.12,.046,a*.55)
 }
 if(state.roof11){
 for(let j=0;j<3;j++)box(0x343c44,0,h+.099,-d+.55+j*.64,q.w*.87,.16,.086)
 if(state.roof11===2)box(0x254d5f,0,h+.42,-d+1.2,q.w*.78,.5,1.52)
 else for(let a of [-1,1])for(let j=0;j<2;j++)box(j?0x93513d:0x375567,.413*a,h+.36,-d+.92+j*.69,.8,.42,.63)
 for(let a of [-1,1])box(0xd19342,a*.46,h+.683,-d+1.21,.066,.034,1.54)
 }
 for(let a of [-1,1])box(0x90989d,a*.84,.58,d+.19,.21,.08,.057)
 batch(g)
 smoke11=new T.Group();g.add(smoke11)
 for(let j=0;j<6;j++)part(rock,0x66666a,.26*sin(j*12),.14*j,.23*j,.28+j*.13,.26+j*.1,.29+j*.115)
 batch(smoke11).material=new T.MeshBasicMaterial({transparent:true,opacity:.175,color:0x687578,depthWrite:false})
 box11=new T.Group();g.add(box11)
 box(0xba8050,0,.45,0,1.22,.94,1.05)
 for(let a of [-1,1])box(0x422a23,.41*a,.45,0,.062,.99,1.1)
 batch(box11);box11.visible=smoke11.visible=false;surfaces12();rebuild16()
}
function frame11(t,m){
 const r=mode==='menu'?null:tr
 const lift=(state.lift11-1)*.083
 m.position.y+=lift
 if(running9)for(let o of running9.wheels)o.position.y-=lift
 else for(let a of m.userData.axles)a.pivot.position.y-=lift
 driver11.visible=!!r&&!walking
 if(riders11){renderSeated39(r,riders11,t);if(typeof boardingSeats48==='function')boardingSeats48(r,riders11)}
 right11.rotation.y+=((r?.right11?1.22:0)-right11.rotation.y)*.14
 right11.visible=right11.rotation.y>.025
 back11.rotation.x+=((r?.rear11||r?.handling&&freight9()?-1.42:0)-back11.rotation.x)*.17
 lever11.rotation.x=r?.hand ? .18 : -1.12
 smoke11.visible=!!r?.engine&&![8,13,23].includes(modelID())&&cam!==1&&!state.eco&&(keys.gas||cruise||padGas)
 if(smoke11.visible)smoke11.position.set(.78,.46+.14*sin(t*.007),car().l*.5+.23+(t%520)*.002)
 box11.visible=!!r&&freight9()&&!!(r.handling||boarding)
 if(box11.visible){
 let p=clamp(1-(r.handling||boarding)/2.6,0,1)
 if(r.loaded)p=1-p
 box11.position.set(-3.35*(1-p),1.12*p+.5*sin(pi*p),car().l*.5+1.6-2.1*p)
 }
 if(!isWorld())return
 if(r.pump11>0&&terminal9()<0)r.pump11=0
 if(truck11){
 truck11.visible=r.closed>=0
 truck11.position.x=200+clamp(28-r.clock,0,28)*4
 truck11.rotation.y=pi/2
 }
 for(let a of trail11)a.position.x=sin(t*.00065+a.userData.phase)*32
 if(policeGuy11)policeGuy11.rotation.y=.8*sin(t*.002)
}
function district11(){
 const flush=()=>{const m=batch(town8);if(m)m.receiveShadow=m.castShadow=true}
 // Retail and bus shelters around the south side of Kathmandu.
 for(let j=0;j<5;j++){
 let x=-76-j*23,z=341
 if(!place10(x,z,10,7))continue
 let h=7+j%3*3;shopWalls18(x,0,z,18,13,h,j);shop13(x,0,z,j)
 box([0xb65e38,0xd0b479,0x468582][j%3],x,h*.5,z,18,h,13)
 for(let k=0;k<h-1;k+=3)for(let a=-2;a<=2;a++)box(0x1a3641,x+3.32*a,k+1.38,z-6.53,2.34,1.93,.13)
 box(0x314346,x,h,z,19,.36,14);solid8(x,z,18,13)
 label(town8,['नेपाली खाना','काठमाडौं होटल','लस्सी पसल','यात्रा खाजा','पहाडी चिया'][j],13,1.41,x,3.45,z-6.79,'#912d24','#fff1a6',pi)
 }
 flush()
 for(let i of [0,1,2,8,20]){
 let l=lots[i],x=l.x,z=[21,-21,25,-25].map(k=>l.z+k).find(v=>locate(x,v).d>15&&!blockers.some(b=>abs(b.x-x)<b.w+6&&abs(b.z-v)<b.d+2));if(z===undefined)continue;let y=ground8(x,z)
 for(let a of [-1,1])solid8(x+a*5,z,.19,.19)
 for(let a of [-1,1])box(0x28414e,x+a*5,y+1.78,z,.19,3.56,.19)
 box(0x296558,x,y+3.57,z,11,.21,3)
 box(0xf2a130,x,y+.46,z,8,.115,.61)
 label(town8,'बस बिसौनी  •  '+l.np,8,1.21,x,y+2.71,z-.16,'#10545d','#ffefae',pi)
 for(let j=0;j<4;j++)box(0xf7dfb4,x+5*j-7.5,y+.143,z-6,.106,.034,7)
 flush()
 }
 // A low mountain tunnel on the north ridge road.
 for(let x=79;x<=241;x+=6){
 let y=ground8(x,-630)
 for(let a of [-1,1]){
 box(0x464342,x,y+3.38,-630+a*8.6,6.1,7,.72)
 part(rock,x%3?0x716357:0x53554e,x,y+5,-630+a*16,14,21,15)
 }
 box(0x3a3838,x,y+7,-630,6.2,.58,18)
 part(rock,0x606256,x,y+12,-630,15,9.6,25)
 if(x%18===7)box(0xffe3a2,x,y+6.64,-630,2,.17,1.25)
 }
 flush()
 for(let [x,z] of [[-242,183],[249,115]]){
 if(!place10(x,z,12,13))continue
 for(let j=0;j<3;j++){
 box(0xa44927,x,1.5+3*j,z,10-2*j,3,10-2*j)
 part(cone,0x463837,x,3.45+3*j,z,20-3*j,3.1,20-3*j)
 for(let n of [-1,1])box(0xffd566,x+n*(4-j),1.5+3*j,z+5-j,.31,3,.35)
 }
 part(cone,0xffc447,x,11.5,z,1.5,3,1.5);solid8(x,z,10,10);flush()
 }
 for(let j=0;j<8;j++){
 let x=205,z=-440+j*15
 box(j%2?0x9eb143:0x749331,x,5-j*.72,z,139,11-j*1.46,16)
 for(let a=0;a<12;a++)tree(x-66+a*12,ground8(x,z)-.6,-130+j*11,1+rand())
 }
 flush()
 for(let k=0;k<4;k++){
 const g=new T.Group();town8.add(g);g.userData.phase=k*1.6;trail11.push(g)
 for(let j=0;j<34;j++){
 let x=rand()*1380-690,z=-271+rand()*105
 if(locate(x,z).d>32)box(0x91cfcb,x,-2.01,z,4+rand()*6,.026,.27)
 }
 batch(g)
 }
 let x=-170,z=11
 box(0x174660,x,1.52,z,4,3.2,3)
 label(town8,'प्रहरी  •  STOP',5,1.15,x,3.6,z-1.8,'#162f58','#ffe8ab',pi)
 solid8(x,z,4,3)
 policeGuy11=walkers[1].g.clone();town8.add(policeGuy11);policeGuy11.position.set(x,0,8.2)
 for(let a of [-1,1])for(let j=0;j<6;j++)box(0xefe4c2,x+19*a,.096,(j-2.5)*2.2,.55,.04,1.26)
 flush()
 truck11=vehicle(2,false);town8.add(truck11);truck11.position.set(200,0,419);truck11.rotation.y=pi/2
 label(truck11,'RECOVERY',2.2,.55,0,2.19,4.3,'#f2aa21','#182333')
 box(0xffaa29,0,3.57,-2.8,1.34,.23,.48);batch(truck11)
}

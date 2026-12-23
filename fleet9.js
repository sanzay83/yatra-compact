// Vehicle model is independent of the legacy driving class (microbus, coach, freight).
const catalogue=[
 ['River microbus','माइक्रोबस',0,12,42,0xefe6cc],
 ['Deluxe coach','डिलक्स बस',1,34,34,0x13767b],
 ['Shubha Yatra • Cargo','शुभ यात्रा • मालवाहक',2,4,30,0xc6492e],
 ['Quarry 1616 • Tipper','सेतो टिपर',2,10,27,0xe0e8e9,2.43,6.94,3.52,1.93,16],
 ['Valley tanker','ट्याङ्कर',2,14,25,0x37789b,2.48,9.4,3.23,1.72,17],
 ['Container hauler','कन्टेनर ट्रक',2,20,23,0xcc4325,2.55,5.75,3.57,1.64,17],
 ['Trail pickup','पिकअप',2,1,53,0x377c67,1.97,5.44,1.89,4.1,26],
 ['Tourist sleeper','पर्यटक बस',1,40,32,0x234e73,2.56,11.65,3.78,2.42,22],
 ['Electric city bus','विद्युतीय बस',1,52,67,0x1b9585,2.51,10.5,3.13,3.18,18],
 ['School 30','विद्यालय बस',1,30,39,0xe9a121,2.42,8.6,2.97,2.74,16],
 ['Express cargo van','कार्गो भ्यान',2,2,48,0xe6dcc4,2.06,6.02,2.66,3.55,24],
 ['Valley taxi','उपत्यका ट्याक्सी',0,4,54,0xf4f5ec,1.735,4.24,1.51,4.48,29]
]
stickers.push(81000,99000,135000,41000,132000,149000,70000,46500,31500)
const modelID=()=>state.variant>=3?state.variant:state.k
const modelName=i=>L(catalogue[i][0],catalogue[i][1])
const variantSpecs=catalogue.map(([en,np,k,load,hz,c,w,l,h,acc,top],i)=>i<3?specs[k]:{...specs[k],load,c,w,l,h,acc,top,stop:[5,5,5,4.9,4.8,4.6,6.7,5.2,5.8,5.5,6.4,7.2][i]})
let showroom=false,zoom9=1,elevation9=0,defaultChildren=fleet.map(g=>g.children.slice()),running9=null
const custom9=[]
function choose9(i){
 if(!canDrive41(i)&&state.career35)return vehicle35(i)
 if(state.trip)return choose(0)
 state.variant=i>2?i:0;state.k=catalogue[i][2];zoom9=1;refresh();save()
}
function wheel9(g,a,z,w,r){
 const p=new T.Group();g.add(p);p.position.set(a*(w-.09),r,z)
 part(cyl,0x151e25,0,0,0,r*2,.31,r*2,pi/2)
 part(cyl,0x424953,a*.16,0,0,r*1.62,.042,r*1.62,pi/2)
 part(cyl,0xc5cbd1,a*.19,0,0,r*1.25,.05,r*1.25,pi/2)
 for(let j=0;j<8;j++)part(cyl,0x333c44,a*.222,r*.46*cos(j*pi/4),r*.46*sin(j*pi/4),r*.18,.033,r*.18,pi/2)
 part(cyl,0x888e94,a*.23,0,0,r*.46,.06,r*.46,pi/2)
 for(let j=0;j<16;j++){let t=j*pi/8;box(0x26323b,a*.11,r*.99*cos(t),r*.99*sin(t),.08,.024,.052,0,0,t)}batch(p);return p
}
function make9(id22){
 const i=shape22(id22),q=variantSpecs[id22],g=new T.Group(),d=q.l/2,h=q.h,w=q.w/2,c=q.c,bus=catalogue[i][2]===1,small=i===6||i===10||i===0,r=i===11?.309:small?.365:bus?.492:.515
 const cabLen=bus?q.l:small?2.89:2.44,glass=0x183545,trim=0x18232b
 const wheels=[],body=new T.Group(),cargo=new T.Group(),dash=new T.Group()
 fleet[catalogue[i][2]].add(g);g.add(body,cargo)
 box(trim,0,r+.11,0,q.w-.3,.32,q.l-.16)
 box(c,0,h*.25+.245,-d+cabLen/2,q.w,h*.5-.49,cabLen-.08);for(let a of [-1,1])for(let b of [-1,1])box(c,a*(w-.06),h*.7,-d+cabLen/2+b*(cabLen/2-.11),.13,h*.42,.16)
 box(i===9?c:0xe1e6e4,0,h*.95,-d+cabLen/2,q.w-.12,.1*h,cabLen-.15)
 box(trim,0,h*.493,-d+.16,q.w-.18,.05,.31)
 box(0x537588,0,h*.81,-d-.033,q.w-.23,.065,.02)
 box(trim,0,h*.48,-d-.03,q.w*.85,.068,.062)
 if(i===6){box(c,0,1.09,-d+.36,q.w+.016,.4,.96);box(0x162531,0,1.19,-d+.02,1.25,.19,.35)}
 box(trim,0,.51,-d-.05,q.w+.06,.22,.17)
 for(let j=0;j<5;j++)box(j%2?0x263842:0x9ba8ae,0,.68+j*.066,-d-.052,q.w*.55,.055,.069)
 for(let a of [-1,1]){
 const x=a*w
 box(0xfff3cb,a*w*.77,.82,-d-.064,.36,.19,.089)
 box(0xffa617,a*w*.77,.989,-d-.067,.36,.072,.081)
 box(trim,x*1.08,h*.65,-d+.46,.19,.38,.19)
 box(trim,x,h*.506,-d+cabLen*.5,.05,.044,cabLen-.33)
 for(let j=.54;j<cabLen-.15;j+=bus?1.17:1.63)box(trim,x*1.025,h*.695,-d+j,.08,h*.389,.095)
 box(i===9?0x191f23:0xffbd56,a*(w+.019),h*.445,-d+cabLen/2,.044,.146,cabLen-.1)
 box(0xffe7b8,a*(w+.022),h*.41,-d+cabLen/2,.048,.037,cabLen-.15)
 box(0xd33125,x*.81,.84,d+.019,.31,.21,.091)
 if(bus){
 box(i===7?0xca7657:0x182a37,x*1.015,1.01,0,.047,.136,q.l-.18)
 if(i===8)for(let z of [-d+1.44,1.87])box(0x193439,-w-.047,h*.485,z,.061,h*.82,1.31)
 if(i===7)for(let z=1;z<q.l-.3;z+=1.17)box(0xa86450,a*(w+.033),h*.689,-d+z,.04,1.18,.127)
 }
 }
 if(bus){
 box(glass,0,h*.686,d,q.w-.19,h*.379,.1)
 box(i===8?0x223745:0xdfe5e5,0,h+.17,0,1.58,.36,i===8?6:2.94)
 for(let j=0;j<10;j++)box(0x596369,0,h+.365,j*.222-1,1.3,.023,.105)
 if(i===9)for(let a of [-1,1])for(let j=0;j<2;j++)part(cyl,j?0xf95122:0xffc039,a*(w-.21-j*.2),h*.935,-d-.011,.15,.096,.15,0,0,pi/2)
 label(body,i===8?'EV   •   CITY':i===9?'SCHOOL BUS':'TOURIST EXPRESS',1.7,.32,0,h*.74,d+.09,'#15282d','#ffe38c')
 }
 if(i===10){
 box(c,0,1.58,1.392,q.w,2.15,3.25)
 box(0x21505a,0,1.55,d+.035,.055,2.09,.06)
 for(let a of [-1,1]){
 box(0xb76b39,a*(w+.03),1.65,1.37,.04,.4,3.19)
 label(body,'YATRA   /   EXPRESS',2.65,.44,a*(w+.081),1.7,1.42,'#c56b30','#fff',a*pi/2)
 }
 }
 if(i===3||i===6){
 const start=-d+cabLen+.08,len=q.l-cabLen-.1,mid=start+len/2,wall=i===3?1.53:.61,base=r+.37
 box(trim,0,base,mid,q.w,.24,len)
 for(let a of [-1,1]){
 box(c,a*(w-.066),base+wall*.53,mid,.14,wall,len)
 for(let j=0;j<6;j++)box(i===3?0x874229:trim,a*(w+.013),base+wall*.52,start+len*j/5,.093,wall+.09,.081)
 }
 box(c,0,base+wall*.53,d-.04,q.w,wall,.13)
 box(c,0,base+wall*.53,start,q.w,wall,.11)
 }
 if(i===4){
 let z=1.14
 part(cyl,0xc5cbca,0,2.12,z,2.39,6.47,2.39,0,0,pi/2)
 for(let j=0;j<=5;j++)part(cyl,j===2?0xd36a31:0x385763,0,2.12,z-3.18+1.272*j,2.43,.085,2.43,0,0,pi/2)
 for(let a of [-1,1])box(0xe96125,a*1.206,2.08,z,.055,.27,6.51)
 for(let j=0;j<3;j++)part(cyl,0x253741,0,3.35,z+1.8*j-1.8,.56,.15,.56)
 for(let a of [-.84,-.45])box(0x374c57,a,1.99,4.47,.05,2.86,.08)
 for(let j=0;j<10;j++)box(0x374c57,-.65,.74+j*.28,4.47,.4,.044,.05)
 label(body,'ENERGY',1.28,.4,0,2.23,4.49,'#be462a','#fff')
 }
 box(0x1f2730,0,.535,d,q.w,.24,.23)
 for(let side of [-1,1]){
 const x=side*(w+.041)
 for(let j=.32;j<cabLen-.25;j+=.81)box(0xffcc72,x,h*.91,-d+j,.035,.044,.125)
 for(let j=.8;j<cabLen-1;j+=1.17){
 box(0x79949d,x,h*.81,-d+j,.018,.038,.78)
 box(0x4b6776,x,h*.702,-d+j-.16,.022,h*.257,.096,0,0,-.38)
 if(bus&&i===7)box(0x3e5172,x,h*.60,-d+j+.24,.014,.12,.29)
 }
 if(!bus){
 box(0x333e40,x,.47,-d+1.51,.19,.14,1.04)
 box(0x707f84,x*.94,.69,-d+cabLen+.3,.29,.34,.58)
 }
 for(let j=0;j<4;j++)box(0xebc96b,side*(.29+j*.145),.534,d+.137,.112,.045,.048)
 for(let j=0;j<2;j++)box(0xeb7b34,side*(w-.2),1.03+j*.076,d+.072,.25,.047,.047)
 box(0x23323c,side*.42,h*.55,-d-.069,.78,.03,.024,side*.09)
 }
 if(i===3){
 for(let j=0;j<5;j++)box(0x874229,0,1.11+j*.28,d+.042,2.38,.041,.07)
 box(0x523b24,0,2.48,d+.04,q.w,.083,.11)
 }
 if(i===6){
 box(0x162e32,0,1.45,-d+2.88,1.57,.49,.12)
 for(let j of [-1,1])box(0x393e3a,j*.8,1.38,1.37,.084,.053,2.47)
 }
 if(bus){
 for(let j=0;j<6;j++)box(0x162d3a,0,.9+j*.082,d+.068,1.54,.038,.075)
 box(0xefce71,0,h*.953,d+.043,1.78,.049,.053)
 }
 const mesh=batch(body)
 const attrs=mesh.geometry.attributes.color,tint=new T.Color(c),panels=[]
 for(let j=0;j<attrs.count;j++)if(abs(attrs.getX(j)-tint.r)+abs(attrs.getY(j)-tint.g)+abs(attrs.getZ(j)-tint.b)<.0001)panels.push(j)
 let door=null
 if(bus){
 door=new T.Group();g.add(door)
 box(0x132733,0,1.44,0,.08,2.45,1.2)
 box(0x52717a,-.047,1.69,0,.02,1.67,1.04)
 box(0x899898,-.08,1.49,0,.026,2.31,.056)
 batch(door)
 }
 const decals=[-1,1].map(a=>label(g,'',1.78,.27,a*(w+.128),bus?.74:1.24,-d+1.4,'#12232c','#fff',a*pi/2))
 if(i===3||i===6)for(let j=0;j<15;j++){
 const z=(j%5)/5*(q.l-cabLen-.6)+.33-d+cabLen
 if(i===3)part(rock,0x807164,(Math.floor(j/5)-1)*.65,2.25,z,.92,.98,.98)
 else box(0xc08a58,(Math.floor(j/5)-1)*.54,1.24,z,.49,.65,.38)
 }
 batch(cargo)
 const axles=i===11?[-1.29,1.28]:[-d+(bus?2.27:small?1.04:1.36),d-(bus?2.4:small?1.02:1.22)]
 if(id22===3)axles[0]=-d+1.145
 if(id22===22||id22!==3&&[3,4,5,7].includes(i))axles.push(axles[1]-1.07)
 if(id22===19)axles.push(axles[0]+1.36)
 for(let a of [-1,1])for(let z of axles)wheels.push(wheel9(g,a,z,w,r))
 let pivot=null
 if(i===5){
 pivot=new T.Group();g.add(pivot);pivot.position.z=1.39
 box(0x292f35,0,.84,4.21,2.4,.27,10.62)
 box(0x206571,0,2.42,4.21,2.46,2.92,10.48)
 for(let a of [-1,1]){
 for(let j=0;j<40;j++)box(0x287e85,a*1.244,2.4,-.93+j*.261,.07,2.76,.11)
 label(pivot,'YATRA  •  FREIGHT',4.72,.9,a*1.31,2.5,4.4,'#155763','#f9ead3',a*pi/2)
 for(let j=0;j<2;j++)box(0xb8c1bf,a*(.36+.58*j),2.41,9.50,.05,2.72,.075)
 box(0xe74a20,a*.94,.88,9.57,.38,.16,.1)
 }
 batch(pivot)
 for(let a of [-1,1])for(let j=0;j<3;j++)wheels.push(wheel9(pivot,a,6.3+1.06*j,1.24,.47))
 }
 const plate=label(body,'बा ९ ख ०'+i,.67,.16,0,.58,d+.136,'#9c1926','#fff')
 const shade=new T.Mesh(new T.PlaneGeometry(q.w*1.24,q.l*1.1),new T.MeshBasicMaterial({color:0x08191b,map:softShadow,opacity:.7,transparent:true,depthWrite:false}))
 shade.rotation.x=-pi/2;shade.position.y=.09;g.add(shade)
 for(let j=0;j<(i%4)+3;j++)box(j===0?c:0x2d3e43,.26+j*.032,-.239,-.69,.025,.032,.018)
 box(c,.012,-.301,-.676,1.28,.019,.032)
 label(dash,catalogue[i][0].toUpperCase(),.33,.069,-.357,-.234,-.703,'#1a2a30','#ffe5ac')
 batch(dash)
 g.traverse(o=>{if(o.isMesh&&!o.material.transparent&&!o.material.isMeshBasicMaterial){o.castShadow=true;o.receiveShadow=true}})
 return {g,door,plate,decals,panels,pivot,cargo,wheels,mesh,dash,original:mesh.geometry.attributes.position.array.slice(),r}
}
function present9(){
 const i=modelID()
 if(running9){running9.g.visible=false;running9.dash.visible=false}
 running9=i>=3?(custom9[i]??=make9(i)):null
 defaultChildren.forEach((children,k)=>children.forEach(o=>{
 if(o.hidden9!==undefined){o.visible=o.hidden9;delete o.hidden9}
 if(running9&&k===state.k){o.hidden9=o.visible;o.visible=false}
 }))
 if(running9){running9.g.visible=true;running9.dash.visible=true;paint9()}
}
function pose9(t){
 if(!running9)return
 const {g,pivot,cargo,wheels,mesh,original,r}=running9
 const x=mode==='menu'?null:tr
 for(let o of wheels){o.rotation.x=-(x?.wheelDist||0)/r;o.base10??=o.position.y
 let p=o.position;o.position.y=o.base10+(x&&o.parent===g?spring13(o,tyreDip12(x,Math.sign(p.x),p.z)):0)+(x?.v?(.024*sin(x.wheelDist*1.8+p.x+p.z)-x.roll*p.x+(x.pitch||0)*p.z):0)}
 if(pivot)pivot.rotation.y=x?.hitch||0
 if(running9.door){
 const f=x?.door?1:clamp(min(2.6-(x?.handling||boarding),x?.handling||boarding)/.48,0,1)
 running9.door.position.set(-car().w*.5-.12,0,-car().l*.5+1.05+f*1.16)
 }
 cargo.visible=!x||x.loaded;cargo.position.x=x?.shiftLoad||0
 const amount=x?.damage||0
 if(amount!==running9.dmg){
 running9.dmg=amount
 let pos=mesh.geometry.attributes.position
 pos.array.set(original)
 for(let j=0;j<pos.count&&amount;j++){
 let z=pos.getZ(j),a=x.dent||1
 if(z*a< -car().l/2+.4){
 let fold=min(.48,amount*.009)*clamp((.4-car().l/2-z*a)/.4,0,1),x0=pos.getX(j),y0=pos.getY(j)
 pos.setXYZ(j,x0*(1-.18*fold),y0+fold*.27*sin(7*x0+5*y0),z+a*fold*(.81+.19*cos(x0*10)))
 }
 }
 pos.needsUpdate=true
 }
}
function paint9(){
 if(!running9)return
 let custom=state.wraps[modelID()],c=new T.Color(custom.color!=null?paints[custom.color]:owned()?.active?paints[owned().paint]:car().c)
 const a=running9.mesh.geometry.attributes.color
 for(let j of running9.panels)a.setXYZ(j,c.r,c.g,c.b)
 a.needsUpdate=true
 for(let m of [running9.plate,...running9.decals]){
 const plate=m===running9.plate,txt=plate?custom.plate||'बा ९ ख '+modelID():custom.sticker
 m.visible=!!txt;if(!txt)continue
 let tx=m.material.map,g=tx.image.getContext('2d');g.fillStyle=plate?'#8c2330':'#112733';g.fillRect(0,0,512,128);g.fillStyle='#fff3cd';g.fillText(txt,256,88,479);tx.needsUpdate=true
 }
}

// Summit. Cabin controls, journey log and vehicle systems.
function paint17(){
 const a=state.wraps[modelID()]
 const field=(name,n)=>'<label>'+name+' <input style="width:84px;height:40px" type="color" id="'+name+'17" value="#'+n.toString(16).padStart(6,'0')+'"></label> '
 grid('Custom paint',field('Body',a.rgb17??paints[a.color]??car().c)+field('Stripe',a.stripe17??0xf8ad28),[['Apply paint','color17(true)'],['Restore preset','color17(false)'],['Back','studio11()']])
}
function color17(apply){
 const a=state.wraps[modelID()]
 if(apply){a.rgb17=parseInt($('Body17').value.slice(1),16);a.stripe17=parseInt($('Stripe17').value.slice(1),16)}
 else{delete a.rgb17;delete a.stripe17}
 refresh();save();studio11()
}
function log17(){
 show('cabTools',false);pause()
 const found=lots.filter((l,i)=>state.stamps17?.[i])
 grid('Road log',line('Terminal stamps',found.length+' / '+lots.length)+line('Dirt',Math.round(100*(tr.mud13||0))+'%')+line('Brake heat',Math.round(tr.heat11)+' °C')+line('Air reservoir',heavy17()?Math.round(100*(tr.air??100)/100)+'%':'Hydraulic')+line('Mass',Math.round(tr.mass13||mass13[modelID()][0])+' kg')+'<br>'+found.map(l=>l.en).join(' · ')+'<br>Stop at any terminal in free drive for a stamp and a free wash.',[['Resume','resume()'],...(isWorld()?[['Tow to nearest terminal','tow9()']]:[])])
}
function wash17(){
 show('cabTools',false)
 if(!atPump()||abs(tr.v)>.16||tr.handling)return notice('Stop inside a terminal or fuel bay')
 tr.mud13=0;tr.rinse17=3;cruise=false;tr.v=0;save();notice('Wash started · 3 seconds')
}
const heavy17=()=>![0,6,10,11].includes(shape22(modelID()))
const reverse17=()=>heavy17()?3.45:4.65
function force17(r){return r.fade17?0:heavy17()?clamp(((r.air??100)/100)*2,.09,1)*clamp((r.line17??1)*1.45,.16,1):1}
function airSystem17(r,dt){
 let p=keys.brake?pedals9.brake:padBrake?padLevel9[1]:0
 if(heavy17()){
 let old=r.line17||0
 if(typeof d48active==='function'&&d48active())reservoir48(r,dt,p)
 else{
 r.line17=old+(p-old)*min(1,dt*(p>old?(lesson?9:10.5):16))
 r.air=100*clamp(((r.air??100)/100)-max(0,r.line17-old)*.154+dt*((r.engine?.061:0)-p*.058),0,1)
 }
 if(old>.24&&!p&&!r.burst17){noise17(.18+old*.32,.059+old*.085,2200);noise17(.14+old*.17,.043,810);r.burst17=true}
 if(p)r.burst17=false
 }
 }
function simulate17(dt){
 const r=tr
 if(r.heat11>=580&&!r.fade17){r.fade17=true;cruise=false;retarder=true;notice('Brake failure · use Park and engine brake')}
 if(r.fade17&&r.heat11<320){r.fade17=false;notice('Brakes cooled')}
 if(isWorld()&&r.free&&abs(r.v)<.25){
 let i=terminal9()
 if(i>=0){state.stamps17??={};if(!state.stamps17[i]){state.stamps17[i]=true;notice('Road log +1 · '+stopName(i));save()}}
 }
 sound17(r)
}
function noise17(duration,volume,hz){
 if(!state.audio||!ctx||ctx.state!=='running')return
 const n=ctx.createBufferSource(),b=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*duration),ctx.sampleRate),d=b.getChannelData(0)
 for(let j=0;j<d.length;j++)d[j]=(Math.random()*2-1)*(1-j/d.length)**2
 const f=ctx.createBiquadFilter(),g=ctx.createGain()
 n.buffer=b;f.type='bandpass';f.frequency.value=hz;g.gain.value=volume
 n.connect(f);f.connect(g);g.connect(ctx.destination);n.start()
}
function sound17(r){
 if(!state.audio||!ctx)return
 let t=r.clock,v=abs(r.v),tunnel=isWorld()?tunnel15(r):inTunnel(r.s)
 if(t>=(r.sound17||0)){
 r.sound17=t+.24;roadSound26(r,v)
 if(cam===1){
 noise17(.45,.009+v*.0018,windowDown?950:255)
 if(wet()>.05&&!tunnel)noise17(.5,.076*wet(),2100+Math.random()*1500)
 }
 if(tunnel&&r.engine){tone(1.01*osc.frequency.value,.48,.022,'triangle');noise17(.45,.042,320)}
 if(r.rev&&heavy17()&&Math.floor(t*4)%4===0)tone(940,.4,.052)
 if(heavy17()&&r.engine&&![8,13,23].includes(modelID())&&(keys.gas||padGas)&&v>4)tone(540+rpm10()*.41,.38,.013)
 }
 chatter20(r)
}
function flash17(){
 const a=shuttles.filter(a=>a.active&&dist8(a.x,a.z,tr.x,-tr.s)<45).sort((a,b)=>dist8(a.x,a.z,tr.x,-tr.s)-dist8(b.x,b.z,tr.x,-tr.s))[0]
 if(a)a.flash17=tr.clock+1.2
}
// World additions use the same metre grid as navigation.
let spray17,fall17,probe17,nextProbe17=0
function build17(){
 for(const [i,a] of shuttles.entries()){
 if(a.bike45){a.bulbs17=[glow9(a.m,0xfff3bc,.22,.17,.08,0,.96,-.92)];continue}
 const {w,l,h}=specs[a.k],b=l/2
 for(let side of [-1,1]){
 box(0x303638,side*(w*.5+.12),h*.68,-b+.18,.21,.41,.15)
 box(0xa9bac0,side*(w*.5+.12),h*.68,-b+.27,.17,.33,.03)
 box(0x272529,side*w*.38,.35,b-.22,.3,.49,.06)
 box([0xe4b655,0x118895,0xd03924][i%3],side*(w*.5+.018),h*.45,0,.043,.09,l-.24)
 for(let j=.4;j<(a.k===2?2:l-.22);j+=1.23)box(0x1f252b,side*(w*.5+.033),h*.7,j-b,.065,h*.32,.055)
 }
 for(let j=0;j<5;j++)box(j%2?0x343e41:0xc1c5bb,0,.68+j*.08,-b-.052,w*.48,.072,.062)
 batch(a.m)
 a.bulbs17=[-1,1].map(d=>glow9(a.m,0xfff3bc,.48,.23,.1,d*w*.36,.85,-b-.1))
 }
 // West bank terraces, fir stands and a small hill village.
 for(let j=0;j<8;j++){
 let x=-845+j*11,z=-372,y=j*.73
 box(0x836c4e,x,y/2,z,11,y+.6,103-j*5)
 box(j%2?0xaabe55:0x879a3f,x,y+.38,z,10.8,.23,102-j*5)
 for(let k=0;k<6;k++)box(0x6b913a,x+k*1.72-4,y+.59,z,.3,.24,99-j*5)
 }
 for(let j=0;j<74;j++){
 let x=-934+(j*77%212),z=-457+j*31%29,h=4+j%8
 plant18(x,-.23,z,h/8,3)
 }
 for(let j=0;j<5;j++){
 let x=-929,z=-408+j*22
 box(j%2?0xe7b46c:0xe3d4b7,x,3,z,16,6,13)
 box(0x79352b,x,6.19,z,17,.41,14)
 for(let k of [-1,1])for(let h of [1.45,4.55])box(0x324450,x-8.05,h,z+k*3.8,.18,1.63,2.27)
 box(0x4f3327,x-8.1,1.3,z,.22,2.6,1.58)
 shopWalls18(x,0,z,16,13,6,j);shop13(x,0,z,j%2);solid8(x,z,17,13)
 label(town8,['चिया घर','ताजा फलफूल','होटल हिमाल','खाजा घर','किराना पसल'][j],9,1.32,x-8.65,3.24,z,'#8c3928','#ffefb2',-pi/2)
 }
 for(let j=0;j<3;j++){
 box(0xe5a276,-744,1.6+j*3,-350,8-j*2,3,8-j*2)
 part(cone,0x923427,-744,3.5+j*3,-350,14-j*3,3.3,14-j*3)
 }
 part(cone,0xffc645,-744,11,-350,1.7,4,1.7)
 batch(town8)
 // Footbridge and falls over the eastern river beside the road bridge.
 for(let d of [-1,1]){
 for(let z of [-288,-152])box(0x994832,738+d*2,6,z,.48,13,.48)
 for(let j=0;j<68;j++){
 const z=-288+j*2,y=4+8*((j-34)/34)**2
 box(0x565d65,738+d*2,y,z,.14,.18,2.2)
 box(0x475963,738+d*2,y*.5+.64,z,.062,y-1.2,.062)
 box(0xad794e,738+d,1.18,z,2,.27,1.96)
 }
 }
 for(let j=0;j<22;j++)part(rock,0x627073,803+sin(j)*4,4,-270+4*j,14,14+sin(j*.41)*5,9)
 batch(town8)
 fall17=new T.Group();town8.add(fall17)
 for(let j=0;j<14;j++){
 box(j%3?0x9ddbdc:0xe6f5f3,786+sin(j),9,-251+j*2,1.7,23,2.14)
 part(rock,0xe2fcff,785,-1.9,-251+j*2,3,.95,2)
 }
 batch(fall17)
 for(let j=0;j<56;j++)box(0xd8ffff,784.8,Math.random()*18,-251+Math.random()*26,.21,1.24,.31)
 fall17.streak=batch(fall17)
 for(let l of lots){
 const x=l.x+l.a*10,z=l.z+6,y=ground8(x,z)
 box(0x167676,x,y+1.4,z,.14,3,.14)
 label(town8,'WASH  •  धुलाई',3.5,.83,x,y+3,z,'#07556f','#efffff',-l.a*pi/2)
 }
 batch(town8)
}
function particles17(t,m){
 if(!spray17){
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(new Float32Array(54*3),3))
 spray17=new T.Points(g,new T.PointsMaterial({size:.22,transparent:true,opacity:.41,depthWrite:false}))
 scene.add(spray17);spray17.frustumCulled=false
 }
 const r=tr,washing=r.rinse17>0,dust=wet()<.06&&abs(r.v)>4&&(isWorld()?locate(r.x,-r.s).e.mud:dirt(r.s))
 spray17.visible=!!(washing||!state.eco&&cam!==1&&(dust||r.engine&&![8,13,23].includes(modelID())))
 if(!spray17.visible)return
 const p=spray17.geometry.attributes.position,q=car()
 spray17.position.copy(m.position);spray17.rotation.y=r.yaw
 spray17.material.color.set(washing?0xb0edff:dust?0xcbaa79:0x58616b)
 spray17.material.opacity=washing?.78:dust?.35:.15
 spray17.geometry.setDrawRange(0,washing||dust?54:15)
 for(let i=0;i<54;i++){
 let u=(t*.0013+i*.618)%1,a=i%2?-1:1
 if(washing)p.setXYZ(i,a*(q.w/2+.16),q.h*(1-u),q.l*(i/54-.5))
 else p.setXYZ(i,(dust?a:.78)*q.w*.4+u*sin(i),.32+u*(dust?1.45:.76),q.l*.5+u*(dust?4:1.3))
 }
 p.needsUpdate=true
}
function frame17(t,m){
 if(spray17)spray17.visible=false
 const live=mode!=='menu'&&state.quality===3&&!state.eco&&cam!==1
 if(custom12.car&&!live&&custom12.car.envMap!==custom12.probe){
 custom12.car.envMap=custom12.probe;custom12.car.needsUpdate=true
 }
 if(mode==='menu')return
 particles17(t,m)
 if(isWorld()){
 fall17.streak.position.y=1.5-t*.008%3
 for(let a of shuttles)for(let b of a.bulbs17)b.visible=!!(a.flash17>tr.clock&&t%400<220||sky.material.uniforms.darkness.value>.4)
 if(tr.handling&&!freight9()){
 let u=clamp(1-tr.handling/2.6,0,1)
 if(tr.contract?.index===tr.contract?.order.length-1)u=1-u
 luggage9.position.copy(m.position).add(new V(-car().w*.5-2.6+3*u,.54*u+.58*sin(pi*u),car().l*.23).applyAxisAngle(new V(0,1,0),tr.yaw))
 luggage9.rotation.z=.21*sin(pi*u)
 }
 }
 if(live&&custom12.car&&t>nextProbe17){
 nextProbe17=t+1250
 if(!probe17)probe17=new T.CubeCamera(.45,300,new T.WebGLCubeRenderTarget(64))
 probe17.position.copy(m.position);probe17.position.y+=car().h*.67
 let visible=m.visible;m.visible=false
 try{probe17.update(renderer,scene)}finally{m.visible=visible}
 if(custom12.car.envMap!==probe17.renderTarget.texture){custom12.car.envMap=probe17.renderTarget.texture;custom12.car.needsUpdate=true}
 }
}

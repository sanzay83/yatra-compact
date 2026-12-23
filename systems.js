let look=0,tiltInput=0,padTurn=0,padGas=false,padBrake=false,adaptive=0,lastTune=0
const hudGroups=['steer','drive','dial','shifts','tools','info','nav','aux','utility','routeHint','action','service','notice']
function initSystems(){
 const r=tr
 setWorld();resetCars()
 r.brakeWear??=0;r.temp??=68;r.tyre??=r.owner&&owned()?.used?70:100;r.flat??=false;r.paths??={};r.hand=false;r.hold=0;r.roll=0;r.tickets??=0;r.manifest??=[];r.fines??=0;r.comfort??=100;r.free=!r.contract&&(!!state.free||!!r.network)&&!lesson
 if(!r.network&&!lesson&&state.special&&!r.daily&&state.claimed!==dayKey())r.daily=dayKey()
 look=0;padTurn=0;padGas=padBrake=false
 if(r.free){r.loaded=!r.network;if(!r.network)r.owner=false;r.gross=0;zone.visible=false}
 show('utility',true);$('utility').onclick=handbrake
 $('layoutDone').textContent=L('Done','ठीक छ');$('resetLayout').textContent=L('Reset','रिसेट')
 $('mapBack').textContent=L('Resume','जारी राख्नुहोस्')
 $('atlas').querySelector('span').textContent=L('● You · Stop · F Fuel · ! Detour · Tap to zoom','● तपाईं · बिसौनी · F इन्धन · ! घुमाउरो · थिचेर हेर्नुहोस्')
}
function handbrake(){
 if(mode!=='drive'||walking)return
 tr.hand=!tr.hand;cruise=false
}
function systems(dt){
 const r=tr,v=abs(r.v),grade=isWorld()?grade8():roadGrade(r.s)
 if(lesson)return
 if(!isWorld())cars(dt)
 const gas=(keys.gas||cruise||padGas)&&r.engine&&!keys.brake&&!padBrake
 r.temp=clamp(r.temp+dt*((gas?.39+(r.loaded?.12:0)+max(0,grade)*1.4+(r.flat?.46:0)+r.damage*.004+(r.loaded&&heavy17()?.055:0):0)-(r.temp-(r.engine?68:34))*(.015+v*.00044)),32,120)
 if(r.temp>=116&&r.engine){r.engine=false;cruise=false;notice(L('Overheated · cool below 100°C','तात्यो · १००°C मुनि चिस्याउनुहोस्'))}
 if(keys.brake||padBrake)r.brakeWear=min(100,r.brakeWear+dt*v*.009)
 const harsh=dirt(r.s)&&v>13
 r.tyre=max(0,r.tyre-dt*v*(.00063+(harsh?.003:0)+(r.hand?.014:0)))
 if(!r.flat&&(r.tyre<=0||r.tyre<32&&surface(r.s,r.x-X(r.s))<0&&v>14)){
 r.flat=true;cruise=false;notice(L('Puncture · stop to fit spare','टायर पन्चर · रोकेर फेर्नुहोस्'))
 }
 if((keys.brake||padBrake)&&v<.55)r.hold=(r.loaded?3.1:2.6)+(typeof d48active==='function'&&d48active()&&state.hill&&grade>.055?.65:0)
 else r.hold=max(0,r.hold-dt)
 if(state.gears===2&&r.engine&&!keys.clutch&&!r.rev&&r.gear>1&&(r.bite13??1)>.8&&v<.64*(r.gear-1)&&(gas||r.wasRolling)){
 r.engine=false;cruise=false;r.gear=1;notice(L('Stalled · Cab → Ignition','इन्जिन बन्द · फेरि सुरु गर्नुहोस्'))
 }
 r.wasRolling=v>1.4
 if(isWorld())return
 const turnForce=(ang(r.s+1)-ang(r.s-1))*.5*v*v+r.steer*v*.68
 r.roll+=(clamp(-turnForce*.006,-.108,.108)*(1-.36*mod(2))-r.roll)*dt*4
 if(r.loaded&&state.k!==2&&(harsh||abs(r.roll)>.092||r.hand&&v>5)){
 let prev=r.comfort;r.comfort=max(0,r.comfort-dt*1.15)
 if(Math.floor(prev/15)!==Math.floor(r.comfort/15))notice(L('Passenger · Please drive gently!','यात्रु · बिस्तारै चलाउनुहोस्!'))
 }
}
function movement(u,dt,gas){
 const r=tr
 if(r.hand)return max(0,abs(r.v)-dt*7)
 if(!gas&&r.hold>0&&state.hill&&abs(r.v)<.55)return 0
 if(lesson)return u
 if(isWorld()&&!gas&&!r.rev&&!keys.brake&&!padBrake&&abs(r.v)<1.15&&grade8()>.042&&(!state.hill||!r.hold)&&r.v<.14)return -min(1.12,abs(r.v)+dt*grade8()*6)
 if(isWorld())return r.flat?min(u,max(4,abs(r.v)-dt*6)):u
 if(!gas&&!keys.brake&&!padBrake&&!r.rev&&state.gears===2&&keys.clutch&&height(r.s+1)-height(r.s)>.04&&r.s>1&&r.v<.15)return -min(1.3,abs(r.v)+dt*.4)
 let cap=r.flat?4:dirt(r.s)===2?10:dirt(r.s)?15:99
 if(roadKind&&!r.rev){
 for(let a of followers){
 let gap=a.s-r.s
 if(gap>0&&gap<45&&abs(r.x-X(r.s)-a.offset)<2.22)cap=min(cap,max(0,a.v+(gap-13)*.68))
 }
 }
 return min(u,max(cap,abs(r.v)-dt*6))
}
function tickets(){
 const r=tr
 if(lesson||r.free||state.k===2)return
 const finish=r.loaded&&target()===endpoint();
 arriveSeats39(r,finish);
 if(finish){delete r.serviceQueue39;return}
 const count=r.onboard24=r.serviceQueue39?.board||demand24(target(),(r.stage||0)+1,r)
 const next=remainingStops()[r.loaded?(r.stage||0)+1:0]
 boardSeats39(r,next);delete r.serviceQueue39;
 const price=15+Math.ceil((next-target())*.004)
 for(let i=0;i<count;i++){
 let fare=i%6===0?Math.round(price*.6):price
 r.manifest.push([target(),next,fare]);r.tickets+=fare
 }
}
function fareList(){
 let d=line(L('Tickets','टिकट'),tr.manifest.length)+line(L('Total','जम्मा'),money(tr.tickets))
 d+=tr.manifest.map(([a,b,f],i)=>line('#'+(i+1)+' · '+a/1000+' → '+b/1000+' km',money(f))).join('')
 panel(L('Passenger ledger','यात्रु विवरण'),d,[[L('Resume','जारी राख्नुहोस्'),'resume()']])
}
function spare(){
 if(abs(tr.v)>.2)return
 tr.tyre=85;notice(L("Spare fitted","जगेडा टायर जडान भयो"));tr.flat=false;tr.fixed+=8;save();cabPanel()
}
function newHUD(){
 let r=tr,s=r.s,c=crossing(s),f=forkBase(s),p=checkpoint(s)
 show('utility',!walking);$('utility').textContent=r.hand?L('Ⓟ Release','Ⓟ खोल्नुहोस्'):L('Ⓟ Park','Ⓟ रोक्नुहोस्')
 $('utility').classList.toggle('on',r.hand)
 if(!lesson){
 $('condition').innerHTML+='<br>'+Math.round(r.temp)+'°C · '+L('Tyre ','टायर ')+Math.round(r.tyre)+'%'
 if(state.k!==2&&r.loaded&&!r.free)$('condition').innerHTML+='<br>'+L('Comfort ','आराम ')+Math.floor(r.comfort)+'%'
 }
 if(r.free){show('action',false);$('dest').textContent=L('Free roam','स्वतन्त्र यात्रा')+' · '+(s/1000).toFixed(1)+' km'}
 if(r.hand&&!precision)$('dest').textContent=L('Release parking brake','हाते ब्रेक खोल्नुहोस्')
 if(r.flat)$('dest').textContent=L('Stop → Cab → Spare','रोक्नुहोस् → क्याबिन → जगेडा')
 if(r.temp>107)$('dest').textContent=L('Ease off · hot engine','ग्यास घटाउनुहोस्')
 let msg=''
 if(roadKind&&!boarding){
 if(f-s<180&&f>s+3)msg='<button onclick="pickRoad(false)">'+(!r.paths[f]?'✓ ':'')+L('↑ Highway','↑ राजमार्ग')+'</button> <button onclick="pickRoad(true)">'+(r.paths[f]?'✓ ':'')+L('↗ Village','↗ गाउँ')+'</button>'
 else if(c>s&&c-s<104)msg=(red(c)?L('🔴 Stop','🔴 रोक्नुहोस्'):L('🟢 Go','🟢 जानुहोस्'))+' · '+Math.round(c-s)+' m'
 else if(p>s&&p-s<155)msg=L('Police · 30 km/h','प्रहरी · ३० किमि/घण्टा')
 else if(works(s+35))msg=L('Roadworks · 20 km/h','मर्मत · २० किमि/घण्टा')
 else if(dirt(s))msg=dirt(s)===2?L('Mud','हिलो'):L('Gravel','ग्राभेल')
 }
 show('routeHint',!!msg&&!walking)
 if($('routeHint').innerHTML!==msg)$('routeHint').innerHTML=msg
}
function tune(fps,t){
 adapt19(fps,t);if(saver31||state.flag19||scale19>.701&&fps<45)return
 if(state.eco||!state.adapt||mode!=='drive'||document.hidden||t-lastTune<(lastTune?7500:3200))return
 let goal=min(60,[30,45,60,90,120][state.fps])
 adaptive=clamp(adaptive+(fps<goal*.52?-3:fps<goal*.72?-1:fps>goal*.94?1:0),-4,12)
 if(adaptive<=-3&&state.quality>0||adaptive>=8&&state.quality<3){
 state.quality+=adaptive<0?-1:1;adaptive=0;lastTune=t;quality()
 }
}
let photo=false,azimuth=0,elev=.25,radius=12,pan=0
function photoStart(){
 closePanel();photo=true;$('photoTools').classList.remove('invisible');show('hud',false);show('photoTools',true);azimuth=.64;elev=.23;radius=car().l+6;pan=0
}
function photoEnd(){photo=false;show('photoTools',false);show('hud',true)}
function lens(){
 if(photo){
 let c=fleet[state.k].position.clone();c.y+=car().h*.5+pan;fleet[state.k].visible=true
 camera.position.copy(c).add(new V(radius*cos(elev)*sin(azimuth),radius*sin(elev),radius*cos(elev)*cos(azimuth)))
 camera.lookAt(c);zone.visible=false
 }else if(mode!=='menu'&&!walking){camera.rotation.y+=look;zone.visible=!tr.free}
}
let anchor
addEventListener('pointerdown',e=>{
 if(photo&&$('photoTools').classList.contains('invisible')){$('photoTools').classList.remove('invisible');return}
 if(e.target.closest('button,#nav,#dialog,#dial,input,#atlas'))return
 if(photo||mode==='drive'&&!walking)anchor=[e.clientX,e.clientY,photo?azimuth:look,elev,e.pointerId]
})
addEventListener('pointermove',e=>{
 if(!anchor||anchor[4]!==e.pointerId)return
 let a=anchor[2]+(anchor[0]-e.clientX)*.007
 if(photo){azimuth=a;elev=clamp(anchor[3]+(e.clientY-anchor[1])*.006,-.06,1.48)}
 else look=clamp(a,-1.51,1.51)
})
for(let key of ['pointerup','pointercancel'])addEventListener(key,e=>{if(anchor?.[4]===e.pointerId){anchor=null;look=0}})
function gamepadInput(x,g,b){
 if(mode!=='drive')return
 padLevel9=[clamp(g,0,1),clamp(b,0,1)];padTurn=abs(x)>.13?-x:0;padGas=g>.18;padBrake=b>.18
}
function padKey(k,down){
 if(k===108&&down){if(mode==='pause')resume();else pause();return}
 if(mode!=='drive')return
 if(k===96)keys.gas=down
 if(k===97)keys.brake=down
 if(down)({99:board,100:view,102:reverse,103:honk,106:handbrake})[k]?.()
}

addEventListener('deviceorientation',e=>{if(typeof state!=="undefined"&&state.gyro&&!window.androidMotion)browserTilt13(e.beta,screen.orientation?.angle??window.orientation??90)})
function diesel(){
 const turbo=ctx.createOscillator(),vol=ctx.createGain()
 turbo.type='sine';turbo.connect(vol);vol.connect(gain);vol.gain.value=0;turbo.start()
 const buffer=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate),a=buffer.getChannelData(0)
 for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(.24+.76*Math.exp(-i%1200/190))
 const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter()
 source.buffer=buffer;source.loop=true;filter.frequency.value=390;source.connect(filter);filter.connect(gain);source.start()
 boost=(u,th)=>{turbo.frequency.setTargetAtTime(380+catalogue[modelID()][4]*2.1+u*49,ctx.currentTime,.26);vol.gain.setTargetAtTime(th?.065:0,ctx.currentTime,.16);source.playbackRate.value=.65+u*.067}
}
let boost=()=>{},thunderAt=0
function storm(t){
 sky.material.uniforms.wind.value=t*.000021
 if(mode==='drive'&&state.weather===4&&!inTunnel(tr.s)&&t>=thunderAt){
 thunderAt=t+12000+rand()*13000
 $('bolt').animate([{opacity:.56},{opacity:0}],{duration:420})
 setTimeout(()=>{if(mode==='drive'&&state.weather===4){tone(44,1.75,.21,'sawtooth');tone(61,1.34,.18,'triangle')}},660)
 }
}
// Timed precision practice runs in a separate copy of the profile.
let precision=false
function schoolMenu(){
 grid(L('Driving school','ड्राइभिङ अभ्यास'),L('In precision mode, stop within 65 cm of each mark. Reverse into the last bay and set the handbrake.','सटीक अभ्यासमा प्रत्येक चिन्हको ६५ सेमिभित्र रोक्नुहोस्। अन्तिम ठाउँमा पछाडि लगेर हाते ब्रेक लगाउनुहोस्।'),[[L('Basic course','सामान्य अभ्यास'),'training()'],[L('Precision parking','सटीक पार्किङ'),'training(true)'],[L('Back','फर्कनुहोस्'),'closePanel()']])
}
function precisionStop(){
 return abs(tr.s-target())<.65&&abs(tr.x-X(tr.s)+2.5)<.38&&abs(tr.yaw-ang(tr.s))<.14&&abs(tr.v)<.09&&(stepNo!==2||tr.rev&&tr.hand)
}
function polish(){
 fleet.forEach((g,k)=>{
 let {w,l,h}=specs[k],d=l/2
 for(let side of [-1,1]){
 for(let j=0;j<5;j++)box(0xffd77e,side*(.09+.18*j),h-.046,-d+[.58,.22,.06][k],.11,.046,.06)
 for(let j=0;j<3;j++)box([0xe74832,0xffa129,0xe6dfbd][j],side*(w/2-.2),1.02+.105*j,d+.092,.29,.085,.064)
 if(k===2){
 box(0x383f41,side*(w/2-.15),.64,0,.35,.39,1.65)
 part(cyl,0x89939a,side*.96,2.18,-d+2.65,.112,3.07,.112)
 for(let j=0;j<5;j++)box(0x252a2c,side*(w/2+.03),2.22,-d+2.67+j*1.14,.065,2.28,.07)
 }else{
 for(let z=-d+.8;z<d-.7;z+=1.4)box(0xffdf89,side*(w/2+.05),h-.14,z,.04,.076,.14)
 box(0x28383c,side*.76,h+.29,0,.06,.065,l*.73)
 }
 }
 if(k===0){
 for(let j=0;j<3;j++)box([0xa8482f,0x315478,0xcba37b][j],.06,h+.31,-.8+j*.85,1.22,.44,.76)
 for(let side of [-1,1])box(0x25353c,side*.39,h+.54,0,.045,.024,2.66)
 }
 if(k===1){
 for(let a of [.64,1.02])box(0xa2afb1,a,h*.59,d+.19,.05,h*.83,.054)
 for(let i=0;i<9;i++)box(0x97aaaf,.83,.82+i*.33,d+.19,.42,.047,.064)
 }
 batch(g)
 const p=interiors[k]
 if(k===2){
 for(let j=0;j<3;j++){
 part(cyl,0x172026,-.41+j*.079,-.23,-.707,.074,.022,.074,0,0,pi/2)
 box(0xf29842,-.41+j*.079,-.229,-.689,.004,.05,.005,j-.8)
 }
 }else if(k===0){
 box(0x122536,.36,-.20,-.72,.11,.186,.02)
 box(0x50797e,.36,-.198,-.707,.091,.149,.01)
 for(let j=-1;j<=1;j++)box(0xffce76,.36+j*.014,-.20+j*.044,-.70,.009,.055,.005,-j*.39)
 }else{
 box(0x543121,-.365,-.265,-.704,.249,.114,.03)
 for(let j=0;j<5;j++)box(j===3?0xe99541:0xdec299,-.45+j*.041,-.25,-.682,.026,.054,.012)
 }
 batch(p)
 })
}
polish()
function hudName(id){return L(id,({steer:'दिशा',drive:'ग्यास',dial:'पाङ्ग्रा',shifts:'गियर',tools:'साधन',info:'सूचना',nav:'मार्ग',aux:'हर्न',utility:'हाते ब्रेक',routeHint:'बाटो',action:'कार्य',service:'सेवा',notice:'सन्देश'})[id])}

function roadGrade(s){return (height(s+1)-height(s-1))*.5*(roadKind===4?cos(ang(s)):1)}

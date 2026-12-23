// Independent coupling exercise. Never edits state.trip, wallet, ownership or career.
const TRAILER49={plate:1.35,axle:7.05,clearance:.38,angle:.14,jackknife:1.05};
const limit49=(x,a,b)=>Math.max(a,Math.min(b,x)),angle49=x=>Math.atan2(Math.sin(x),Math.cos(x));
let trailerYard49=null;
function couplingNew49(offset=0){
 return {tractor:{x:offset,z:-2.25,yaw:0,v:0,park:false},trailer:{x:0,z:4,yaw:0,attached:false,park:true,legs:true},stage:0,travel:0,hits:0,clock:0,held:{},msg:'Reverse toward the stationary trailer.',last:0,view:0};
}
function couplingPoint49(o,long=TRAILER49.plate){return {x:o.x+Math.sin(o.yaw)*long,z:o.z+Math.cos(o.yaw)*long}}
function couplingMetrics49(s){const a=couplingPoint49(s.tractor),b=s.trailer,dx=b.x-a.x,dz=b.z-a.z;return {gap:Math.hypot(dx,dz),angle:Math.abs(angle49(s.tractor.yaw-b.yaw)),lateral:dx*Math.cos(b.yaw)-dz*Math.sin(b.yaw),long:dx*Math.sin(b.yaw)+dz*Math.cos(b.yaw)}}
function couplingRect49(o,w,d,localZ=0){const p=couplingPoint49(o,localZ);return {...p,yaw:o.yaw,w,d}}
function couplingCorners49(a){let c=Math.cos(a.yaw),s=Math.sin(a.yaw);return [[-a.w,-a.d],[-a.w,a.d],[a.w,-a.d],[a.w,a.d]].map(([x,z])=>[a.x+c*x+s*z,a.z-s*x+c*z])}
function couplingOverlap49(a,b){
 const A=couplingCorners49(a),B=couplingCorners49(b);
 for(const q of [a,b])for(const k of [0,Math.PI/2]){
  const x=Math.cos(q.yaw+k),z=-Math.sin(q.yaw+k),p=A.map(v=>v[0]*x+v[1]*z),r=B.map(v=>v[0]*x+v[1]*z);
  if(Math.max(...p)<=Math.min(...r)+.002||Math.max(...r)<=Math.min(...p)+.002)return false
 }
 return true
}
function couplingClear49(tractor,trailer){
 const cab=couplingRect49(tractor,1.13,1.25,-1.38),tractorBody=couplingRect49(tractor,1.16,2.63),load=couplingRect49(trailer,1.23,5,4.4);
 // A tractor's rear fifth wheel is allowed beneath the forward overhang.
 // Cab and trailer wheels/landing supports are solid geometric obstacles.
 const parts=[cab,tractorBody,load];if(parts.some(a=>couplingCorners49(a).some(([x,z])=>Math.abs(x)>10.8||z< -18.8||z>19.8)))return false;
 if(couplingOverlap49(cab,load))return false;
 if(!trailer.attached){
  for(const offset of [7.0,8.15])if(couplingOverlap49(tractorBody,couplingRect49(trailer,1.20,.48,offset)))return false;
  if(trailer.legs&&couplingOverlap49(tractorBody,couplingRect49(trailer,.91,.15,2.35)))return false
 }else if(Math.abs(angle49(tractor.yaw-trailer.yaw))>TRAILER49.jackknife)return false;
 return true
}
function couplingAllowed49(s){const m=couplingMetrics49(s);return s.stage===0&&!s.trailer.attached&&s.trailer.park&&s.trailer.legs&&s.tractor.park&&Math.abs(s.tractor.v)<.12&&m.gap<=TRAILER49.clearance&&m.angle<=TRAILER49.angle}
function couplingAction49(s,action){
 const t=s.tractor,u=s.trailer,stopped=t.park&&Math.abs(t.v)<.12;
 if(action==='park'){t.park=!t.park;if(t.park)t.v=0;return true}
 if(action==='couple'){
  if(couplingAllowed49(s)){const p=couplingPoint49(t);const next={...u,x:p.x,z:p.z,attached:true};if(!couplingClear49(t,next)){s.msg='Not enough clearance to lock.';return false}Object.assign(u,next);s.stage=1;s.travel=0;s.msg='Kingpin locked. Raise landing legs and release trailer parking brake.';return true}
  s.msg='Stop and set tractor brake. Align kingpin within 0.38 m and 8°.';return false
 }
 if(action==='uncouple'){
  if(s.stage!==2||!u.attached||!stopped||!u.park||!u.legs){s.msg='Stop in the yard, set both parking brakes and lower landing legs.';return false}
  u.attached=false;s.stage=3;s.msg='Trailer supported. Release tractor parking brake and drive forward clear.';return true
 }
 if(action==='legs'||action==='trailerpark'){
  if(!stopped||!u.attached){s.msg='Secure the attached rig at a complete stop first.';return false}
  if(action==='legs'){if(!u.park){s.msg='Apply trailer parking brake before operating landing legs.';return false}u.legs=!u.legs}
  else {if(u.legs&&!u.park){u.park=true}else if(u.legs){s.msg='Raise landing legs before releasing trailer parking brake.';return false}else u.park=!u.park}
  return true
 }
 return false
}
function couplingTick49(s,dt,throttle,steer){
 if(!Number.isFinite(dt)||dt<=0||!Number.isFinite(throttle)||!Number.isFinite(steer))return false;
 dt=limit49(dt,0,.067);throttle=limit49(throttle,-1,1);steer=limit49(steer,-1,1);
 const t=s.tractor,u=s.trailer;
 if(![t.x,t.z,t.yaw,t.v,u.x,u.z,u.yaw].every(Number.isFinite)){t.v=0;return false}
 s.clock+=dt;
 if(s.stage===4||t.park||u.attached&&(u.legs||u.park)){t.v=0;if(throttle&&!t.park&&u.attached)s.msg='Raise landing legs and release trailer brake before driving.';return true}
 const v=throttle?limit49(t.v+throttle*dt*2.7,-1.5,3):t.v*Math.exp(-5*dt),nt={...t,v};
 nt.yaw=angle49(t.yaw+steer*v*Math.tan(.46)*dt/3.12);
 nt.x-=v*Math.sin(nt.yaw)*dt;nt.z-=v*Math.cos(nt.yaw)*dt;
 let nu={...u};
 if(u.attached){
  const p=couplingPoint49(nt),dx=p.x-u.x,dz=p.z-u.z;
  nu.yaw=angle49(u.yaw-(dx*Math.cos(u.yaw)-dz*Math.sin(u.yaw))/TRAILER49.axle);
  nu.x=p.x;nu.z=p.z
 }
 if(!couplingClear49(nt,nu)){if(Math.abs(v)>.02&&!(s.collisionHold>0)){s.hits++;s.msg='Contact or excessive hitch angle. Steer clear.';s.collisionHold=.6}t.v=0;return false}
 s.collisionHold=Math.max(0,(s.collisionHold||0)-dt);
 if(u.attached&&s.stage===1){s.travel+=Math.hypot(nt.x-t.x,nt.z-t.z);if(s.travel>=5){s.stage=2;s.msg='Stop with tractor brake, set trailer brake, lower legs, then uncouple.'}}
 Object.assign(t,nt);Object.assign(u,nu)
 if(s.stage===3&&couplingMetrics49(s).gap>3.5&&v>.05){s.stage=4;t.v=0;t.park=true;s.msg='Coupling exercise complete! Reset to practise again.'}
 return true
}
// Distinct mesh assemblies: one independent tractor, one semi-trailer.
// Dimensions and kingpin/landing-leg locations correspond to the physics above.
function couplingMesh49(parent,color,x,y,z,w,h,d){
 const g=new T.BoxGeometry(w,h,d),m=new T.MeshStandardMaterial({color,roughness:.72,metalness:.08}),o=new T.Mesh(g,m);o.position.set(x,y,z);parent.add(o);return o
}
function couplingWheel49(parent,x,z,r=.47){const m=new T.Mesh(new T.CylinderGeometry(r,r,.32,16),new T.MeshStandardMaterial({color:0x191f20,roughness:.85}));m.rotation.z=Math.PI/2;m.position.set(x,r,z);parent.add(m);return m}
function couplingRing49(parent,x,y,z,r,c){const m=new T.Mesh(new T.TorusGeometry(r,.055,8,32),new T.MeshBasicMaterial({color:c}));m.rotation.x=Math.PI/2;m.position.set(x,y,z);parent.add(m);return m}
function couplingScene49(s){
 const g=s.scene=new T.Scene();g.background=new T.Color(0x9eb1b8);
 g.add(new T.HemisphereLight(0xfffaf0,0x879ba1,1.8));let light=new T.DirectionalLight(0xffefd0,2);light.position.set(-5,14,-1);g.add(light)
 couplingMesh49(g,0x5a6566,0,-.12,.5,22,.22,39)
 for(let z=-18;z<19;z+=2)couplingMesh49(g,0xe8c76a,0,.005,z,.08,.015,1.05);
 for(const x of [-10.9,10.9]){couplingMesh49(g,0x7d9093,x,.23,.5,.2,.48,39);for(let z=-17;z<20;z+=4)couplingMesh49(g,0xf8c34f,x*.98,.43,z,.32,.86,.3)}
 for(const z of [-18.9,19.9])couplingMesh49(g,0x7d9093,0,.23,z,22,.48,.2);
 const tractor=s.tractorModel=new T.Group();g.add(tractor);
 couplingMesh49(tractor,0x18242a,0,.73,.1,2.06,.28,5.1);couplingMesh49(tractor,0x328989,0,1.42,-1.38,2.24,1.56,2.5);
 couplingMesh49(tractor,0x9dc8d4,0,2.12,-2.66,1.94,.65,.035);couplingMesh49(tractor,0x2b3a3d,0,.77,-2.65,2.28,.25,.15);
 for(const x of [-.94,.94]){couplingMesh49(tractor,0xb9d9e1,x,2.11,-1.75,.10,.62,1.03);for(const z of [-1.85,1.08,2.04])couplingWheel49(tractor,x,z)}
 couplingMesh49(tractor,0x64767e,0,.98,TRAILER49.plate,1.3,.15,1.15);couplingRing49(tractor,0,1.07,TRAILER49.plate,.38,0x4affaa);
 const trailer=s.trailerModel=new T.Group();g.add(trailer);
 couplingMesh49(trailer,0x323b3e,0,1.12,4.4,2.40,.25,10);
 couplingMesh49(trailer,0xa95034,0,2.35,4.4,2.46,2.28,10);
 for(let z=-.38;z<9.4;z+=.58)for(const x of [-1.25,1.25])couplingMesh49(trailer,0xba6a4d,x,2.35,z,.035,2.20,.055)
 couplingMesh49(trailer,0xffd568,0,.92,0,.22,.28,.22);couplingRing49(trailer,0,.88,0,.39,0xffc85a)
 for(const x of [-1,1])for(const z of [7,8.15])couplingWheel49(trailer,x,z)
 s.legs=[];s.pins=[];
 for(const x of [-.75,.75]){const leg=couplingMesh49(trailer,0x66a7aa,x,.48,2.35,.18,.96,.18),foot=couplingMesh49(trailer,0x282e2f,x,.07,2.35,.35,.14,.37);s.legs.push(leg);s.pins.push(foot)}
 for(const x of [-.86,.86])couplingMesh49(trailer,0xf34c37,x,1.18,9.48,.30,.16,.03)
 s.camera=new T.PerspectiveCamera(51,innerWidth/innerHeight,.1,110)
}
function couplingUI49(){
 if(document.getElementById('trailerPractice49'))return;
 const style=document.createElement('style');style.textContent=`
 #trailerPractice49{position:fixed;z-index:70;inset:0;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:auto auto 1fr auto;pointer-events:none;padding:clamp(.35rem,1vw,.8rem);gap:.4rem;color:#fff}
 #trailerPractice49[hidden]{display:none}
 #trailerPractice49 button,#trailerPractice49 header,#trailerPractice49 .tr49panel{pointer-events:auto}
 #trailerPractice49 header{grid-column:1/3;display:flex;align-items:center;justify-content:space-between;gap:.4rem;background:#143338ec;border:1px solid #638f8f;padding:.35rem;border-radius:.55rem}
 #trailerPractice49 .tr49panel{grid-column:1/3;background:#102c30d9;border-radius:.55rem;padding:.45rem;font-size:clamp(12px,2.4vh,18px);line-height:1.25;max-width:100%}
 #trailerPractice49 .tr49actions{grid-column:1/3;align-self:start;display:flex;justify-content:center;gap:.25rem;flex-wrap:wrap;pointer-events:none}
 #trailerPractice49 button{white-space:normal;border-radius:.5rem;border:1px solid #82b9ae;background:#183d40e8;color:white;font-weight:700;padding:.45em .70em;min-height:35px;font-size:clamp(13px,2.8vh,19px);touch-action:none}
 #trailerPractice49 button:active{background:#527b72}
 #trailerPractice49 .tr49drive{display:flex;gap:.4rem;align-self:end;justify-content:flex-start;pointer-events:none}
 #trailerPractice49 .tr49drive:last-child{justify-content:flex-end}
 #trailerPractice49 .tr49drive button{min-width:clamp(52px,10vw,110px);min-height:clamp(53px,12vh,88px);font-size:clamp(18px,4vh,28px)}
 @media(orientation:portrait){#trailerPractice49 .tr49actions button{padding:.4em}.tr49drive{align-self:end}}
 `;document.head.append(style);
 const ui=document.createElement('section');ui.id='trailerPractice49';ui.hidden=true;
 ui.innerHTML='<header><button id="tr49exit">‹ Garage</button><b>Trailer coupling practice</b><span><button id="tr49cam">View</button> <button id="tr49reset">Reset</button></span></header><div class="tr49panel"><div id="tr49info"></div><div id="tr49message" role="status"></div></div><div class="tr49actions"><button id="tr49park">Tractor brake</button><button id="tr49legs">Landing legs</button><button id="tr49tp">Trailer brake</button><button id="tr49hitch" class="gold">Lock kingpin</button></div><div class="tr49drive"><button data-tr49="left" aria-label="Steer left">◀</button><button data-tr49="right" aria-label="Steer right">▶</button></div><div class="tr49drive"><button data-tr49="back" aria-label="Reverse">R</button><button data-tr49="forward" aria-label="Drive forward">D</button></div>';document.body.append(ui)
 ui.querySelector('#tr49exit').onclick=exitTrailer49;ui.querySelector('#tr49cam').onclick=()=>{if(trailerYard49)trailerYard49.view=(trailerYard49.view+1)%2};
 ui.querySelector('#tr49reset').onclick=()=>{if(mode==='trailer49')resetTrailer49()};ui.querySelector('#tr49park').onclick=()=>couplingAction49(trailerYard49,'park');ui.querySelector('#tr49legs').onclick=()=>couplingAction49(trailerYard49,'legs');ui.querySelector('#tr49tp').onclick=()=>couplingAction49(trailerYard49,'trailerpark');ui.querySelector('#tr49hitch').onclick=()=>couplingAction49(trailerYard49,trailerYard49.trailer.attached?'uncouple':'couple')
 for(const b of ui.querySelectorAll('[data-tr49]')){b.onpointerdown=e=>{if(!trailerYard49)return;e.preventDefault();b.setPointerCapture(e.pointerId);trailerYard49.held[b.dataset.tr49]=1};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>{if(trailerYard49)trailerYard49.held[b.dataset.tr49]=0}}
}
function startTrailer49(){
 if(mode!=='menu'||state.trip)return busy32();
 couplingUI49();closePanel();showroom9(false);for(const id of ['menu','opts','pager','shade','hud','extras','dash32'])show(id,false)
 mode='trailer49';mute();show('trailerPractice49',true);$('tr49exit').textContent='‹ Garage';$('tr49reset').textContent='Reset';$('tr49exit').parentNode.querySelector('b').textContent='Trailer coupling practice';resetTrailer49()
}
function resetTrailer49(){
 if(trailerYard49?.rig52&&typeof resetRig52==='function')return resetRig52();
 if(trailerYard49){trailerYard49.scene.traverse(o=>{o.geometry?.dispose();o.material?.dispose()})}
 trailerYard49=couplingNew49();trailerYard49.last=performance.now();couplingScene49(trailerYard49)
}
function exitTrailer49(){
 if(mode!=='trailer49')return;
 if(trailerYard49?.rig52&&typeof exitRig52==='function'&&exitRig52())return;
 if(trailerYard49){trailerYard49.scene.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});trailerYard49=null}
 show('trailerPractice49',false);mode='menu';menu();now=performance.now()
}
function drawTrailer49(t){
 const s=trailerYard49;if(!s)return;
 const dt=limit49((t-s.last)/1000,0,.067);s.last=t;if(document.hidden){s.held={};s.tractor.v=0;return}
 const th=(s.held.forward||0)-(s.held.back||0),steer=(s.held.left||0)-(s.held.right||0);couplingTick49(s,dt,th,steer);if(s.rig52&&typeof rigProgress52==='function')rigProgress52(s);
 const a=s.tractor,b=s.trailer,cam=s.camera;
 s.tractorModel.position.set(a.x,0,a.z);s.tractorModel.rotation.y=a.yaw;
 s.trailerModel.position.set(b.x,0,b.z);s.trailerModel.rotation.y=b.yaw;
 for(let i=0;i<s.legs.length;i++){s.legs[i].scale.y=b.legs?1:.28;s.legs[i].position.y=b.legs?.48:.96;s.pins[i].position.y=b.legs?.07:.83}
 if(cam.aspect!==innerWidth/innerHeight){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
 if(s.view){cam.position.set(a.x+8,13,a.z-8);cam.lookAt(a.x,.8,a.z+3)}else{cam.position.set(a.x,22,a.z-8);cam.lookAt(a.x,.2,a.z+4)}
 const m=couplingMetrics49(s),step=['1 · REVERSE & ALIGN','2 · MOVE COUPLED','3 · SECURE & UNCOUPLE','4 · DRIVE AWAY','✓ COMPLETE'][s.stage];
 $('tr49info').textContent=step+'  |  '+Math.abs(a.v*3.6).toFixed(1)+' km/h  ·  '+(b.attached?'Hitch '+(m.angle*180/Math.PI).toFixed(0)+'°':'Pin '+m.gap.toFixed(2)+'m · angle '+(m.angle*180/Math.PI).toFixed(0)+'°')+'  ·  Contacts '+s.hits;
 $('tr49message').textContent=s.msg;
 $('tr49park').textContent='Tractor brake '+(a.park?'ON':'OFF');$('tr49legs').textContent='Legs '+(b.legs?'DOWN':'UP');$('tr49tp').textContent='Trailer brake '+(b.park?'ON':'OFF');$('tr49hitch').textContent=b.attached?'Unlock kingpin':'Lock kingpin';
 renderer.render(s.scene,cam)
}
window.addEventListener('keydown',e=>{if(typeof mode==='undefined'||mode!=='trailer49'||!trailerYard49)return;const k={ArrowUp:'forward',w:'forward',ArrowDown:'back',s:'back',ArrowLeft:'left',a:'left',ArrowRight:'right',d:'right'}[e.key];if(k){e.preventDefault();trailerYard49.held[k]=1}if(!e.repeat&&e.code==='Space'){e.preventDefault();couplingAction49(trailerYard49,'park')}if(e.key==='Escape'&&!e.repeat){e.preventDefault();exitTrailer49()}});
window.addEventListener('keyup',e=>{if(typeof mode==='undefined'||mode!=='trailer49'||!trailerYard49)return;const k={ArrowUp:'forward',w:'forward',ArrowDown:'back',s:'back',ArrowLeft:'left',a:'left',ArrowRight:'right',d:'right'}[e.key];if(k)trailerYard49.held[k]=0});
window.addEventListener('blur',()=>{if(trailerYard49){trailerYard49.held={};trailerYard49.tractor.v=0}});

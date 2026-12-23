// Parked service-centre interiors. A self-contained first-person scene; no
// driving ticks, money or service eligibility are altered by walking here.
const roomDesks52=[
 {key:'canteen',label:'Canteen / restaurant',np:'खाजा घर',x:-4.3,z:3.2,act:'life'},
 {key:'rest',label:'Rest / lodging',np:'विश्राम गृह',x:-4.3,z:-2.8,act:'life'},
 {key:'workshop',label:'Workshop',np:'कार्यशाला',x:4.3,z:3.2,act:'work'},
 {key:'dispatch',label:'Dispatch office',np:'डिस्प्याच',x:4.3,z:-2.8,act:'dispatch'}
];
const roomWall52=[
 [-6,0,.2,14],[6,0,.2,14],[0,-7,12,.2],[0,7,12,.2],
 [-4,0,4,.16],[4,0,4,.16],[-4,-6,4,.15],[4,-6,4,.15],
 // Side partition walls retain wide door openings onto 4-metre corridor.
 [-2,5.7,.16,2.4],[-2,.2,.16,1.0],[-2,-5,.16,2.0],
 [2,5.7,.16,2.4],[2,.2,.16,1.0],[2,-5,.16,2.0]
];
const roomFurniture52=[
 [-5.2,3.2,1.2,2.2],[-5.2,-2.8,1.2,2.2],[5.2,3.2,1.2,2.2],[5.2,-2.8,1.2,2.2],
 [-3.9,5.4,1.4,.65],[-3.8,-5.15,1.5,1.0],[3.9,5.35,1.4,.65],[4.1,-5.1,1.7,.7],
 [-.95,-5.7,1.0,.9],[.95,-5.7,1.0,.9]
];
const roomBlocks52=[...roomWall52,...roomFurniture52];
function clearRoom52(x,z){
 if(!Number.isFinite(x)||!Number.isFinite(z)||Math.abs(x)>5.72||Math.abs(z)>6.72)return false;
 const r=.24;
 return roomBlocks52.every(([cx,cz,w,d])=>Math.abs(x-cx)>w/2+r||Math.abs(z-cz)>d/2+r);
}
function walkRoom52(p,dt,forward,strafe,rotate){
 dt=Math.max(0,Math.min(.067,Number(dt)||0));
 const lim=v=>Math.max(-1,Math.min(1,Number(v)||0));
 p.yaw=(p.yaw+lim(rotate)*dt*1.8+Math.PI*2)%(Math.PI*2);
 const f=lim(forward),s=lim(strafe),speed=1.9*dt/Math.max(1,Math.hypot(f,s));
 const dx=(-Math.sin(p.yaw)*f+Math.cos(p.yaw)*s)*speed,dz=(-Math.cos(p.yaw)*f-Math.sin(p.yaw)*s)*speed;
 const clear=(x,z)=>p.layout56&&typeof clearFacility56==='function'?clearFacility56(p.layout56,x,z):clearRoom52(x,z);
 if(clear(p.x+dx,p.z))p.x+=dx;
 if(clear(p.x,p.z+dz))p.z+=dz;
}
function nearbyRoomDesk52(p,kind){
 const list=(p.layout56?.desks||roomDesks52).filter(d=>kind==='terminal'||d.act!=='dispatch');
 let target=null,dist=1.55;
 for(const d of list){const n=Math.hypot(d.x-p.x,d.z-p.z);if(n<dist){target=d;dist=n}}
 return target;
}
let room52=null;
function roomBox52(g,c,x,y,z,w,h,d,rough=.74,metal=0){
 const o=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color:c,roughness:rough,metalness:metal}));
 o.position.set(x,y,z);g.add(o);return o
}
function roomSign52(g,label,np,x,y,z,rotation){
 const cv=document.createElement('canvas');cv.width=512;cv.height=128;const c=cv.getContext('2d');
 c.fillStyle='#193d42';c.fillRect(0,0,512,128);c.strokeStyle='#d4b760';c.lineWidth=4;c.strokeRect(3,3,506,122);
 c.fillStyle='#faf0cd';c.textAlign='center';c.font='bold 33px sans-serif';c.fillText(label,256,45,480);c.font='29px sans-serif';c.fillText(np,256,94,480);
 const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;
 const o=new T.Mesh(new T.PlaneGeometry(2.5,.64),new T.MeshBasicMaterial({map:t,side:T.DoubleSide}));
 o.position.set(x,y,z);o.rotation.y=rotation;g.add(o)
}
function buildRoom52(s){
 const g=s.scene=new T.Scene();g.background=new T.Color(0xa6b6b7);
 g.add(new T.HemisphereLight(0xfdf4df,0x899aa0,2.2));
 const sun=new T.DirectionalLight(0xfff4d3,1.4);sun.position.set(1,6,-3);g.add(sun);
 roomBox52(g,0x898d7e,0,-.1,0,12,.2,14);
 // One shared floor texture replaces 168 tile meshes on mobile.
 const floorCV=document.createElement('canvas');floorCV.width=768;floorCV.height=896;
 const f=floorCV.getContext('2d');f.fillStyle='#817e75';f.fillRect(0,0,768,896);
 for(let x=0;x<12;x++)for(let z=0;z<14;z++){
  f.fillStyle=(x+z)%2?'#bcb8ab':'#cfccbf';f.fillRect(x*64+1,z*64+1,62,62);
  for(let k=0;k<22;k++){let a=(x*71+z*73+k*19)%61,b=(x*19+z*37+k*31)%61;f.fillStyle=k%2?'#827e7013':'#faf6e717';f.fillRect(x*64+1+a,z*64+1+b,2,2)}
 }
 f.fillStyle='#bca151';for(let z=1;z<13;z++)f.fillRect(381,z*64,6,32);
 const floorTex=new T.CanvasTexture(floorCV);floorTex.colorSpace=T.SRGBColorSpace;
 const floor=new T.Mesh(new T.PlaneGeometry(12,14),new T.MeshStandardMaterial({map:floorTex,roughness:.82}));
 floor.rotation.x=-Math.PI/2;floor.position.y=.012;g.add(floor);
 for(const [x,z,w,d] of roomWall52){
  roomBox52(g,0xc4baa3,x,1.5,z,w,3,d);
  roomBox52(g,0x536d68,x,.32,z,w+.025,.64,d+.025);
 }
 roomBox52(g,0xd9d9d2,0,3.07,0,12,.12,14);
 for(const z of [-4,0,4])roomBox52(g,0xfffbd8,0,2.97,z,1.3,.045,.37);
 for(const d of roomDesks52){
  const k=d.x<0?-1:1;
  const locked=d.act==='dispatch'&&s.kind!=='terminal';
  roomBox52(g,0x80705d,k*5.2,.54,d.z,1.2,1.08,2.2);
  roomBox52(g,0xc6b99c,k*5.2,1.13,d.z,1.22,.1,2.23);
  roomBox52(g,0x27373b,k*5.25,1.28,d.z,.21,.22,.42);
  roomBox52(g,0x496a75,k*5.36,1.48,d.z,.16,.32,.55);
  roomSign52(g,locked?'Office closed':d.label,locked?'बन्द':d.np,k*5.87,2.22,d.z,k<0?Math.PI/2:-Math.PI/2);
  // Back room display shelves, workshop tools, bottles, or terminal paperwork.
  for(let j=0;j<4;j++)roomBox52(g,d.act==='work'?0x65787b:j%2?0xc68139:0x59827a,k*5.7,1.36,d.z-.69+j*.43,.2,.32,.23);
 }
 for(const [x,z,w,d] of roomFurniture52.slice(4)){
  roomBox52(g,0x6d7870,x,.27,z,w,.54,d);
  roomBox52(g,0xa08d72,x,.62,z,w,.17,d);
  roomBox52(g,0x736c5f,x,.88,z-d*.4,w,.44,.13)
 }
 roomSign52(g,'YATRA SERVICE CENTRE','यात्रा सेवा केन्द्र',0,2.25,-6.86,0);
 roomSign52(g,'EXIT TO VEHICLE','गाडीमा फर्कनुहोस्',0,2.25,6.86,Math.PI);
 s.camera=new T.PerspectiveCamera(66,innerWidth/innerHeight,.08,30)
}
function roomUI52(){
 if(document.getElementById('roomUI52'))return;
 const st=document.createElement('style');st.textContent='#roomUI52[hidden]{display:none}#roomUI52{position:fixed;inset:0;z-index:75;pointer-events:none;color:white;display:flex;flex-direction:column;justify-content:space-between;padding:12px;gap:5px}#roomUI52 button,#roomUI52 header{pointer-events:auto;background:#183d40ed;color:white;border:1px solid #9eb7ac;border-radius:7px;padding:8px;touch-action:none;font-size:clamp(13px,2.6vh,20px)}#roomUI52 header{display:flex;justify-content:space-between;align-items:center;gap:8px}#roomUI52 .room52controls{display:flex;justify-content:space-between;align-items:end;gap:7px}#roomUI52 .room52controls button{min-width:clamp(42px,8vw,90px);min-height:clamp(45px,10vh,76px)}#room52info{padding:8px;border-radius:6px;background:#142c31d9;text-align:center;font-size:clamp(12px,2.4vh,18px)}';document.head.append(st);
 const ui=document.createElement('section');ui.id='roomUI52';ui.hidden=true;ui.innerHTML='<header><button id="room52exit">Exit centre</button><b>Service centre interior</b><button id="room52use" disabled>Use desk</button></header><div id="room52info" role="status">Walk to a service counter.</div><div class="room52controls"><span><button data-room52="left" aria-label="Turn left">↶</button><button data-room52="right" aria-label="Turn right">↷</button></span><span><button data-room52="strafeL" aria-label="Step left">←</button><button data-room52="forward" aria-label="Walk forward">↑</button><button data-room52="back" aria-label="Walk backward">↓</button><button data-room52="strafeR" aria-label="Step right">→</button></span></div>';document.body.append(ui);
 $('room52exit').onclick=()=>exitRoom52();$('room52use').onclick=useRoom52;
 for(const b of ui.querySelectorAll('[data-room52]')){
  b.onpointerdown=e=>{if(!room52)return;e.preventDefault();b.setPointerCapture(e.pointerId);room52.held[b.dataset.room52]=1};
  b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>{if(room52)room52.held[b.dataset.room52]=0}
 }
}
function startRoom52(kind=null){
 if(mode!=='pause'||walking||!facilityIdle49())return notice('Park and set the handbrake before entering.');
 const loc=facilityLocation49();if(!loc)return notice('Park inside a service-stop bay before entering.');
 const layout=kind&&typeof facilityLayouts56!=='undefined'?facilityLayouts56[kind]:null;
 if(kind&&(!layout||!facilityEligible56(kind,loc,typeof stationReady45==='function'&&stationReady45())))return notice('This facility is not available at your current parking bay.');
 roomUI52();closePanel();
 const hidden={};for(const id of ['hud','dash32','tuner13','cabTools','atlas','foot22']){const el=$(id);if(el){hidden[id]=el.hidden;show(id,false)}}
 room52={trip:tr,kind:loc.kind,label:loc.label,x:0,z:5.8,yaw:0,held:{},hidden,last:performance.now()};
 if(layout){room52.layout56=layout;room52.facility56=kind;}
 mode='room52';mute();if(layout)buildFacility56(room52);else buildRoom52(room52);
 const head=$('roomUI52')?.querySelector?.('header b');if(head)head.textContent=layout?.title||'Service centre interior';show('roomUI52',true)
}
function exitRoom52(action='centre'){
 if(mode!=='room52'||!room52)return;
 const s=room52;room52=null;show('roomUI52',false);
 const geometries=new Set(),materials=new Set(),textures=new Set();
 s.scene.traverse(o=>{if(o.geometry)geometries.add(o.geometry);if(o.material){materials.add(o.material);if(o.material.map)textures.add(o.material.map)}});
 for(const x of [...geometries,...materials,...textures])x.dispose();
 for(const [id,hidden] of Object.entries(s.hidden))show(id,!hidden);
 mode='pause';now=performance.now();
 if(s.trip!==tr||!facilityIdle49()||!facilityLocation49())return main35();
 if(action==='fuel'&&typeof stationReady45==='function'&&stationReady45())return stationOpen45();
 if(action==='body'&&typeof cabinRepair48==='function')return cabinRepair48();
 if(action==='life')return driverLifeMenu46();if(action==='dispatch'&&s.kind==='terminal')return facilityOffice49();
 // Workshop/exit retain the existing eligibility, pricing and repair menus.
 facilityMenu49()
}
function useRoom52(){
 if(mode!=='room52'||!room52)return;
 const d=nearbyRoomDesk52(room52,room52.kind);if(d)exitRoom52(d.act)
}
function drawRoom52(t){
 const s=room52;if(!s)return;
 const dt=Math.max(0,Math.min(.067,(t-s.last)/1000));s.last=t;
 if(document.hidden){s.held={};return}
 walkRoom52(s,dt,(s.held.forward||0)-(s.held.back||0),(s.held.strafeR||0)-(s.held.strafeL||0),(s.held.left||0)-(s.held.right||0));
 const cam=s.camera;cam.position.set(s.x,1.63,s.z);cam.rotation.set(0,s.yaw,0);
 if(cam.aspect!==innerWidth/innerHeight){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
 const target=nearbyRoomDesk52(s,s.kind);
 $('room52info').textContent=s.label+' · '+(target?'Nearby: '+target.label+' · Use desk':'Walk to a marked counter · service costs apply only when confirmed.');
 $('room52use').disabled=!target;$('room52use').textContent=target?'Use '+target.label:'Use desk';
 renderer.render(s.scene,cam)
}
const roomKeys52={ArrowUp:'forward',ArrowDown:'back',ArrowLeft:'left',ArrowRight:'right',w:'forward',s:'back',a:'strafeL',d:'strafeR'};
window.addEventListener('keydown',e=>{if(typeof mode==='undefined'||mode!=='room52'||!room52)return;const k=roomKeys52[e.key];if(k){e.preventDefault();room52.held[k]=1}if(e.key==='Enter'&&!e.repeat){e.preventDefault();useRoom52()}if(e.key==='Escape'&&!e.repeat){e.preventDefault();exitRoom52()}});
window.addEventListener('keyup',e=>{if(room52&&roomKeys52[e.key])room52.held[roomKeys52[e.key]]=0});
window.addEventListener('blur',()=>{if(room52)room52.held={}});

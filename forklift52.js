// Warehouse work cell: separate 3D scene, tied to the current stationary
// supply-chain receipt. Exit never changes road position or grants partial cargo.
let forkYard52=null;
const forkClamp52=(n,a,b)=>Math.max(a,Math.min(b,n));
function forkNew52(moved=0){
 return {x:0,z:-6,yaw:0,v:0,carry:false,waiting:false,lift:0,moved:forkClamp52(moved,0,4),hits:0,held:{},view:0,msg:'Drive to the marked pallet; stop with forks aligned.'}
}
function forkPoint52(s){return {x:s.x+Math.sin(s.yaw)*1.53,z:s.z+Math.cos(s.yaw)*1.53}}
function forkNear52(s,z){
 const p=forkPoint52(s);
 return Math.hypot(p.x,p.z-z)<.56&&Math.cos(s.yaw)>.91&&Math.abs(s.v)<.14
}
// Yards have a clear central aisle, shelf racks at both sides and a stationary
// truck dock. Bounding radii conservative for the machine and raised fork load.
function forkClear52(s){
 const p=forkPoint52(s);
 if(Math.abs(s.x)>4.35||s.z< -8.2||s.z>6.1||Math.abs(p.x)>4.75||p.z< -8.6||p.z>6.0)return false;
 if(Math.abs(p.x)>3.10&&Math.abs(p.z)<6.5)return false;
 if(Math.abs(s.x)>3.15&&Math.abs(s.z)<6.5)return false;
 // A resting source pallet cannot be driven through. Forks may enter the slots.
 if(!s.carry&&!s.waiting&&s.moved<4&&Math.hypot(s.x,s.z+3)<1.25)return false;
 return true
}
function forkTick52(s,dt,th,steer){
 if(!s||s.moved>=4)return;
 dt=forkClamp52(Number.isFinite(dt)?dt:0,0,.067);th=forkClamp52(th||0,-1,1);steer=forkClamp52(steer||0,-1,1);
 const target=th*(s.carry?1.55:2.35),acc=th?2.4:5.5;
 let v=s.v+forkClamp52(target-s.v,-acc*dt,acc*dt);
 let n={...s,v,yaw:s.yaw+steer*v*dt*.51};
 n.x+=Math.sin(n.yaw)*v*dt;n.z+=Math.cos(n.yaw)*v*dt;
 if(!forkClear52(n)){
  if(Math.abs(v)>.08&&!s.hitHold){s.hits++;s.msg='Contact — reverse clear of the pallet, shelf or dock.';s.hitHold=.65}
  s.v=0
 }else{Object.assign(s,n)}
 s.hitHold=Math.max(0,(s.hitHold||0)-dt)
 if(s.waiting&&s.z<-5.3&&Math.abs(s.x)<1.2){s.waiting=false;s.msg="Next pallet staged safely. Drive forward to pick it up."}
 s.lift+=(+(s.carry)-s.lift)*Math.min(1,dt*5)
}
function forkAction52(s,commit){
 if(!s||s.moved>=4)return false;
 if(!s.carry){
  if(s.waiting){s.msg='Reverse behind the green staging line for the next pallet.';return false}
  if(!forkNear52(s,-3)){s.msg='Stop and align your forks with the pickup pallet.';return false}
  s.carry=true;s.msg='Pallet raised. Drive slowly to the gold delivery bay.';return true
 }
 if(!forkNear52(s,4.8)){s.msg='Stop with raised pallet aligned inside the delivery bay.';return false}
 if(!commit(s.moved)){s.msg='Warehouse receipt changed; return to the truck.';return false}
 s.carry=false;s.moved++;s.waiting=s.moved<4;s.msg=s.moved===4?'Warehouse complete. Return to truck and confirm service.':'Pallet transferred. Reverse behind green staging line to stage next pallet.';
 return true
}
function forkStation52(r){
 return !!(r&&r===state.trip&&r===tr&&(mode==='pause'||mode==='forklift52')&&supplyTask50(r.contract)&&!r.free&&!r.failed&&!r.pump11&&!r.handling&&r.hand&&Math.abs(r.v)<.25&&r.goal===r.contract.order[r.contract.index]&&guide8().near)
}
function forkCommit52(s,expected){
 if(mode!=='forklift52'||s!==forkYard52||!forkStation52(s.trip)||s.trip.contract.index!==s.stage)return false;
 const f=supplyState50(s.trip);
 if(!f||f.moved!==expected||!palletMove50(s.trip))return false;
 save();return true
}
function forkBox52(g,c,x,y,z,w,h,d){
 const o=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color:c,roughness:.65,metalness:c===0x28373c?.24:.05}));o.position.set(x,y,z);g.add(o);return o
}
function forkScene52(s){
 const g=s.scene=new T.Scene();g.background=new T.Color(0x9baab4);g.add(new T.HemisphereLight(0xe5f4ff,0x7a7b75,1.4));
 const light=new T.DirectionalLight(0xffeed6,2.15);light.position.set(-6,10,-5);g.add(light);
 forkBox52(g,0x929ca0,0,-.14,0,12,.25,20);
 for(const x of [-5.7,5.7]){forkBox52(g,0xb7b8b4,x,1.6,0,.16,3.2,20);for(let z=-7;z<=7;z+=3.5){
   // industrial rack frames and cargo stacked off the aisle
   forkBox52(g,0x2f4854,x*.77,1.3,z,1.65,.16,2.65);
   forkBox52(g,0x374b57,x*.77,.78,z,1.65,.16,2.65);
   for(const zz of [z-1.22,z+1.22])forkBox52(g,0x1a4f73,x*.77,1.4,zz,.13,2.8,.13);
   for(const y of [1.17,1.72])forkBox52(g,0xb9986a,x*.77,y,z,1.48,.5,1.2)
 }}
 for(let z=-8;z<6;z+=1.5)forkBox52(g,0xf4c453,0,.002,z,.065,.013,.85);
 forkBox52(g,0x67d0ac,0,.02,-5.3,2.6,.025,.09);
 for(const z of [-3,4.8]){for(const x of [-.89,.89])forkBox52(g,z<0?0x67d0ac:0xffbf49,x,.01,z,.07,.024,1.9);for(const d of [-.95,.95])forkBox52(g,z<0?0x67d0ac:0xffbf49,0,.01,z+d,1.8,.024,.07)}
 // A stationary docked cargo truck, visually outside the work-cell limits.
 forkBox52(g,0x3b4b54,0,.71,7.8,2.6,.29,3.4);forkBox52(g,0x8dacae,0,2.0,9,2.65,2.5,1.6);
 for(const x of [-1.13,1.13])for(const z of [7.3,8.65]){const wheel=new T.Mesh(new T.CylinderGeometry(.43,.43,.29,16),new T.MeshStandardMaterial({color:0x1e2529}));wheel.rotation.z=Math.PI/2;wheel.position.set(x,.45,z);g.add(wheel)}
 // Forklift: chassis, detailed counterweight, cage/mast, independently raised forks.
 const m=s.model=new T.Group();g.add(m);
 forkBox52(m,0xf0a724,0,.54,-.15,1.25,.68,1.9);forkBox52(m,0x28373c,0,.88,-.38,1.16,.21,1.0);
 forkBox52(m,0x343f42,0,1.10,-.26,.38,.36,.35);
 for(const x of [-.55,.55]){
  for(const z of [-.68,.64]){const wheel=new T.Mesh(new T.CylinderGeometry(.31,.31,.21,16),new T.MeshStandardMaterial({color:0x23282b,roughness:.91}));wheel.rotation.z=Math.PI/2;wheel.position.set(x,.31,z);m.add(wheel)}
  for(const z of [-.75,.38])forkBox52(m,0x28373c,x,1.62,z,.075,1.45,.08);
  forkBox52(m,0x354347,x,.98,.82,.11,1.91,.12);
 }
 forkBox52(m,0xe5a324,0,2.34,-.18,1.24,.09,1.30);
 s.forks=new T.Group();m.add(s.forks);for(const x of [-.37,.37]){forkBox52(s.forks,0x28373c,x,.10,1.18,.13,.09,.96);forkBox52(s.forks,0x28373c,x,.34,.79,.13,.5,.12)}
 const pallet=s.pallet=new T.Group();g.add(pallet);
 for(const x of [-.44,0,.44])forkBox52(pallet,0x765a35,x,.08,0,.14,.16,.83);
 for(const z of [-.33,0,.33])forkBox52(pallet,0xb39264,0,.15,z,1.06,.085,.22);
 for(const x of [-.25,.25])for(const z of [-.19,.19]){forkBox52(pallet,0xc3a174,x,.42,z,.48,.46,.36);forkBox52(pallet,0xe7c58b,x,.655,z,.07,.014,.37)}
 s.camera=new T.PerspectiveCamera(55,innerWidth/innerHeight,.1,70)
}
function forkUI52(){
 if(document.getElementById('forkUI52'))return;
 const st=document.createElement('style');st.textContent=`#forkUI52{position:fixed;inset:0;z-index:75;pointer-events:none;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:auto auto 1fr auto;gap:.5rem;padding:.5rem;color:white}#forkUI52[hidden]{display:none}#forkUI52 header,#forkUI52 p{grid-column:1/3;background:#132f36ee;margin:0;padding:.5rem;border-radius:.6rem;pointer-events:auto}#forkUI52 header{display:flex;align-items:center;justify-content:space-between}#forkUI52 button{pointer-events:auto;touch-action:none;border:1px solid #88b4a6;background:#1c414ce8;border-radius:.55rem;color:#fff;padding:.7em;font-weight:700;font-size:clamp(15px,2.5vh,22px)}#forkUI52 .forkAct{grid-column:1/3;text-align:center;align-self:start}#forkUI52 .forkDrive{display:flex;gap:.3rem;align-self:end}#forkUI52 .forkDrive:last-child{justify-content:end}#forkUI52 .forkDrive button{min-height:54px;min-width:56px}`;document.head.append(st)
 const ui=document.createElement('section');ui.id='forkUI52';ui.hidden=true;ui.innerHTML='<header><button id="forkExit52">‹ Truck</button><b>Warehouse forklift</b><button id="forkView52">View</button></header><p><b id="forkInfo52"></b><br><span id="forkMsg52"></span></p><div class="forkAct"><button id="forkAction52" class="gold">Lift pallet</button></div><div class="forkDrive"><button data-fork52="left">◀</button><button data-fork52="right">▶</button></div><div class="forkDrive"><button data-fork52="back">R</button><button data-fork52="forward">D</button></div>';document.body.append(ui);
 $('forkExit52').onclick=exitForklift52;$('forkView52').onclick=()=>{if(forkYard52)forkYard52.view^=1};$('forkAction52').onclick=()=>{if(forkYard52)forkAction52(forkYard52,n=>forkCommit52(forkYard52,n))};
 for(const b of ui.querySelectorAll('[data-fork52]')){b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);if(forkYard52)forkYard52.held[b.dataset.fork52]=1};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>{if(forkYard52)forkYard52.held[b.dataset.fork52]=0}}
}
function startForklift52(){
 const r=state.trip;if(mode!=='pause'||!forkStation52(r))return warehouseMenu50();
 const f=supplyState50(r);if(f.moved>=4)return warehouseMenu50();
 forkUI52();closePanel();mode='forklift52';mute();show('hud',false);show('forkUI52',true);
 const s=forkYard52=forkNew52(f.moved);s.trip=r;s.stage=r.contract.index;s.last=performance.now();forkScene52(s)
}
function exitForklift52(){
 if(mode!=='forklift52')return;
 if(forkYard52){forkYard52.scene.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});forkYard52=null}
 show('forkUI52',false);show('hud',true);mode='pause';now=performance.now();warehouseMenu50()
}
function drawForklift52(t){
 const s=forkYard52;if(!s)return;
 const dt=forkClamp52((t-s.last)/1000,0,.067);s.last=t;
 if(document.hidden){s.held={};s.v=0;return}
 forkTick52(s,dt,(s.held.forward||0)-(s.held.back||0),(s.held.right||0)-(s.held.left||0));
 s.model.position.set(s.x,0,s.z);s.model.rotation.y=s.yaw;s.forks.position.y=s.lift*.49;
 const p=forkPoint52(s);s.pallet.visible=s.moved<4&&!s.waiting;s.pallet.position.set(s.carry?p.x:0,s.carry?s.lift*.49:0,s.carry?p.z:-3);s.pallet.rotation.y=s.carry?s.yaw:0;
 const cam=s.camera;if(cam.aspect!==innerWidth/innerHeight){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
 if(s.view){cam.position.set(s.x+6,8,s.z-5);cam.lookAt(s.x,0,s.z+2)}else{cam.position.set(s.x-3.3*Math.sin(s.yaw),4.4,s.z-3.3*Math.cos(s.yaw));cam.lookAt(p.x,.4,p.z+2)}
 $('forkInfo52').textContent='Pallet groups '+s.moved+'/4  •  '+Math.abs(s.v*3.6).toFixed(1)+' km/h  •  Contacts '+s.hits;
 $('forkMsg52').textContent=s.msg;$('forkAction52').textContent=s.carry?'Lower & transfer':'Lift pallet';$('forkAction52').disabled=s.moved>=4;
 renderer.render(s.scene,cam)
}
if(typeof window!=='undefined'){
 window.addEventListener('keydown',e=>{if(typeof mode==='undefined'||mode!=='forklift52'||!forkYard52)return;const k={ArrowUp:'forward',w:'forward',ArrowDown:'back',s:'back',ArrowLeft:'left',a:'left',ArrowRight:'right',d:'right'}[e.key];if(k){e.preventDefault();forkYard52.held[k]=1}if(!e.repeat&&e.code==='Space'){e.preventDefault();forkAction52(forkYard52,n=>forkCommit52(forkYard52,n))}if(!e.repeat&&e.key==='Escape'){e.preventDefault();exitForklift52()}});
 window.addEventListener('keyup',e=>{if(typeof mode==='undefined'||mode!=='forklift52'||!forkYard52)return;const k={ArrowUp:'forward',w:'forward',ArrowDown:'back',s:'back',ArrowLeft:'left',a:'left',ArrowRight:'right',d:'right'}[e.key];if(k)forkYard52.held[k]=0});
 window.addEventListener('blur',()=>{if(forkYard52){forkYard52.held={};forkYard52.v=0}})
}

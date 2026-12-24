// 3.9: small two-wheel traffic shares the real traffic pool and collision system.
// All lane forecasts are conservative; filtering is a slow same-direction maneuver.
const motorcycleSpec45=Object.freeze({w:.86,l:2.08,h:1.73});
function makeMotorcycle45(a,i){
 if(i===0||i%4!==3)return false;
 a.bike45=true;a.model24=null;a.spec24=motorcycleSpec45;a.v=10.7+i%4*.66;
 a.drawn24=true;a.turners24=[];a.slides26=[];
 for(const o of [...a.m.children])a.m.remove(o);
 const root=new T.Group();a.m.add(root);
 const materials={rubber:0x25262b,metal:0x7f8f9b,dark:0x272b32,body:[0x1e4e7e,0xb04d37,0x294f3f,0x7b8b9a][Math.floor(i/4)%4],seat:0x201f20,jacket:[0x445361,0x715848,0x324643][Math.floor(i/4)%3],helmet:0x23313c,trouser:0x2c3541};
 const mesh=(g,mat,x,y,z)=>{const o=new T.Mesh(g,new T.MeshStandardMaterial({color:materials[mat],roughness:mat==='metal'?.44:.83}));o.position.set(x,y,z);root.add(o);return o};
 const box=(mat,w,h,d,x,y,z)=>mesh(new T.BoxGeometry(w,h,d),mat,x,y,z);
 const ell=(mat,w,h,d,x,y,z)=>{const o=mesh(new T.SphereGeometry(.5,8,6),mat,x,y,z);o.scale.set(w,h,d);return o};
 for(const z of [-.73,.73]){
  const wheel=new T.Group();wheel.position.set(0,.32,z);wheel.userData.radius=.32;root.add(wheel);
  const tire=new T.Mesh(new T.CylinderGeometry(.32,.32,.115,16),new T.MeshStandardMaterial({color:materials.rubber,roughness:.92}));tire.rotation.z=Math.PI/2;wheel.add(tire);
  const rim=new T.Mesh(new T.CylinderGeometry(.21,.21,.122,12),new T.MeshStandardMaterial({color:materials.metal,roughness:.55}));rim.rotation.z=Math.PI/2;wheel.add(rim);
  a.turners24.push(wheel);
 }
 box('metal',.24,.26,.98,0,.52,.04);box('dark',.32,.33,.48,0,.61,.09);
 ell('body',.45,.38,.59,0,.86,-.19);
 box('seat',.32,.12,.67,0,.86,.43);
 ell('body',.36,.21,.38,0,.73,.77);
 for(const side of [-1,1]){
  const fork=box('metal',.07,.62,.07,side*.095,.59,-.71);fork.rotation.x=-.22;
  box('dark',.09,.17,.44,side*.21,.42,.11);
  const leg=ell('trouser',.18,.58,.25,side*.20,.65,.29);leg.rotation.x=-.40;
  const arm=ell('jacket',.13,.46,.16,side*.23,1.13,-.20);arm.rotation.x=-1.10;
 }
 box('metal',.75,.055,.07,0,1.10,-.53);
 ell('jacket',.43,.57,.29,0,1.16,.13).rotation.x=-.22;
 ell('helmet',.34,.35,.35,0,1.57,.01);
 const visor=ell('dark',.26,.12,.12,0,1.57,-.13);visor.rotation.x=-.16;
 root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});
 return true;
}
function resetFilter45(a){a.filterEdge45=null;a.filter45=false;a.filterWait45=0;}
function filterIntent45(a,front,dist,dt,dx,dz,water,controls){
 const e=a.e;
 if(a.filterEdge45!==e){resetFilter45(a);a.filterEdge45=e;}
 const lane=a.lane||0,side=e.w*.45;
 const wide=e.w>=7.5&&!e.narrow&&!e.bridge&&!e.deck29&&!e.ridge&&!e.mud;
 const invalid=!wide||water>.36||dist<43||a.path||a.wait>0||a.yield11||a.fuel15||a.block11||controls<20||a.clear32||a.scene32;
 const clear=(target,front,rear)=>passingLaneClear39(a,dx,dz,target-lane,front,rear);
 if(a.filter45||lane>1.35&&wide){
  // Once beside a queue, do not merge across an occupied vehicle.
  if(invalid||!front&&lane<.75||!clear(side,8,5)){
   if(clear(0,7,5)){resetFilter45(a);a.filterEdge45=e;return {lane:0,cap:4.2,stop:Infinity};}
   a.filter45=true;return {lane:Math.max(0,lane),cap:0,stop:0};
  }
  // An opening back into the ordinary lane is preferred near the queue head.
  if(!front&&clear(0,12,7)){resetFilter45(a);a.filterEdge45=e;return {lane:0,cap:5.4,stop:Infinity};}
  a.filter45=true;return {lane:side,cap:5.8,stop:Math.max(0,dist-36)};
 }
 const queue=front?.b;
 if(invalid||!queue||queue.bike45||queue.pass||queue.turn15||front.delta<4||front.delta>33||queue.speed>3.8||a.speed>5.5||!clear(side,10,7)){
  a.filterWait45=0;return {lane:0,cap:Infinity,stop:Infinity};
 }
 a.filterWait45+=dt;
 if(a.filterWait45<.65)return {lane:0,cap:3.8,stop:Infinity};
 a.filter45=true;return {lane:side,cap:5.4,stop:Math.max(0,dist-36)};
}
function exitClear58(a,b,e,dir,dist){
 const s=e.l*(dir>0?b.u:1-b.u);
 const projected=b.path?0:Math.min(Math.max(0,b.speed||0),8)*Math.min(1.15,Math.max(0,(dist-13.3)/18));
 // The entrant's centre starts 13 m inside the outgoing edge.
 return s>0&&s+projected<13+(a.spec24.l+b.spec24.l)*.5+2.9;
}
function downstreamLine45(a,id,dist){
 if(!a.next||dist>48)return Infinity;
 const e=a.next.edge,dir=a.next.sign;
 if(e.l<28)return Infinity;
 // Require an actual vehicle-length opening beyond the junction before entering.
 // Moving vehicles do not reserve a blocked exit forever.
 for(const b of shuttles){
  if(a===b||!b.active||b.e!==e||b.sign!==dir)continue;
  if(b.lane>1.45&&b.bike45)continue;
  if(exitClear58(a,b,e,dir,dist))return Math.max(0,dist-15-a.spec24.l*.5);
 }
 return Infinity;
}
// Group behavior at existing mapped crossings: wait, look toward approaching
// traffic, step back at the kerb if necessary, walk abreast with extra room.
function walking45(a,t){
 walking33(a,t);
 const o=a.o;
 if(!o?.visible)return;
 const link=paths8[a.id]?.find(([,e])=>!e.deck29&&e.l>26);
 if(!link)return;
 const e=link[1],at=e.a===a.id?11.5:e.l-11.5,clock=tr.clock,[X,Y,Z]=lineSide28(e,at,0);
 const active=a.begin33!=null;
 if(a.waitTrip45!==tr){a.waitTrip45=tr;a.lookBack45=0;a.stepBack45=0;a.waitClock45=clock;}
 const dt=Math.max(0,Math.min(.12,clock-a.waitClock45));a.waitClock45=clock;
 const close=!active&&crossingHazard36(e,X,Y,Z);
 a.stepBack45+=Math.max(-dt*.9,Math.min(dt*.9,(close?.57:0)-a.stepBack45));
 if(!active){
  const paced=typeof sidewalkWalk52==='function'?sidewalkWalk52(a,e,at,(clock+a.id*3)%28,clock,a.side33,close):null;
  const offset=typeof sidewalkOffset50==='function'&&e.rank!=null&&!e.narrow&&e.l>42?sidewalkOffset50((clock+a.id*3)%28,close,a.group45):0;
  const [x,y,z]=lineSide28(e,at+(paced?paced.offset:(e.a===a.id?offset:-offset)),a.side33*(crossingWidth47(e)+(paced?paced.kerb:.67)+a.stepBack45),paced?paced.height:.074);
  o.position.set(x,y,z);
  // Watch the near traffic direction. The authored walk resumes once safe.
  const phase=clock*1.9+a.id;
  o.rotation.y=paced?.walking?e.angle+((clock+a.id*3)%28<10.9?0:Math.PI)+(e.a===a.id?0:Math.PI):e.angle-a.side33*Math.PI/2+(close?.75*a.side33:.45*Math.sin(phase));
  stride10(o,paced?.walking||offset>.08||close&&a.stepBack45<.56?clock*7:0);
 }
 const wantCompanion=!state.eco&&(typeof modeDensity52==="function"?modeDensity52(state,tr,typeof lesson!=="undefined"&&lesson):state.density)>=2&&Math.hypot(X-tr.x,Z+tr.s)<84&&((a.id%3===0)||rush9());
 if(wantCompanion&&!a.companion45&&o.parent){
  const p=o.clone();p.visible=false;p.position.copy(o.position);p.rotation.copy(o.rotation);o.parent.add(p);a.companion45=p;
 }
 const p=a.companion45;
 if(!p)return;
 // Never materialize/disappear midway across the roadway because of distance.
 // A companion starts from the bank with the main walker, or waits until next cycle.
 if(!active){a.group45=wantCompanion;p.visible=wantCompanion;}
 else p.visible=!!a.group45;
 if(!p.visible)return;
 p.position.copy(o.position);
 const along=e.a===a.id?1:-1;
 p.position.x+=along*e.dx*1.04;p.position.z+=along*e.dz*1.04;
 p.position.y+=ground8(p.position.x,p.position.z)-ground8(o.position.x,o.position.z);
 p.rotation.copy(o.rotation);if(!active)p.rotation.y+=.20*Math.sin(clock*1.77);
 stride10(p,active?(clock-a.begin33)*9.36+.9:close&&a.stepBack45<.56?clock*7+.9:0);
}

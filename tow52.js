// An in-game recovery loading sequence in an isolated service scene.
// The actual terminal transfer and existing charge happen once on explicit completion.
// It is not a road-driving tow physics simulation and does not advance shift time.
let towScene52=null;
function towPlan52(length,width){
 const L=Number.isFinite(length)?Math.max(2.5,Math.min(23,length)):5;
 const W=Number.isFinite(width)?Math.max(1.4,Math.min(3.2,width)):2;
 const bed=L+1.4,ramp=3.2,park=-(bed+.2+ramp+L/2+.2);
 return {L,W,bed,ramp,park,loadedZ:park+bed*.5+.2};
}
const clampTow52=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),easeTow52=t=>{t=clampTow52(t);return t*t*(3-2*t)};
function towPose52(p,t){
 t=clampTow52(t,0,14);
 const approach=easeTow52(t/4.0),move=easeTow52((t-6)/5),z=p.loadedZ*move;
 // When front wheels traverse the lowered bed ramp, body rises progressively.
 const lift=easeTow52(move/.54)*.92;
 return {truckZ:p.park-12*(1-approach),z,lift,pitch:-.14*Math.sin(Math.PI*clampTow52(move/.54)),ramp:t<11?1:1-easeTow52((t-11)/1.7),phase:t<4?0:t<6?1:t<11?2:t<13?3:4,done:t>=13};
}
function towEligible52(){
 return mode==='pause'&&typeof tr!=='undefined'&&tr&&tr===state.trip&&!lesson&&!boarding&&!tr.handling&&isWorld()&&Math.abs(tr.v)<.25;
}
function towMenu52(){
 if(!towEligible52())return notice('Stop safely before requesting recovery.');
 grid('Recovery truck','In-game flatbed loading and terminal transfer. '+(tr.contract?'NPR 240 is deducted from your shift.':'Free-drive recovery is included.')+' No real service is called.',[
 ['Dispatch recovery truck','startTow52()'],['Back','reports32()']
 ]);
}
function towMesh52(s,parent,col,x,y,z,w,h,d,rough=.76){
 const g=new T.BoxGeometry(w,h,d),m=new T.MeshStandardMaterial({color:col,roughness:rough,metalness:rough<.45 ? .24 : 0});
 const o=new T.Mesh(g,m);o.position.set(x,y,z);parent.add(o);s.owned.push(o);return o;
}
function towWheel52(s,group,x,z,r=.46){
 const g=new T.CylinderGeometry(r,r,.30,18),m=new T.MeshStandardMaterial({color:0x25292a,roughness:.92});const o=new T.Mesh(g,m);
 o.rotation.z=Math.PI/2;o.position.set(x,r,z);group.add(o);s.owned.push(o);
 const hub=new T.Mesh(new T.CylinderGeometry(r*.52,r*.52,.315,14),new T.MeshStandardMaterial({color:0xa4aaac,roughness:.45,metalness:.45}));hub.rotation.z=Math.PI/2;hub.position.copy(o.position);group.add(hub);s.owned.push(hub);
}
function towClone52(s){
 // Do not clone game userdata or dispose shared player geometry/materials.
 const root=fleet[state.k];root.updateWorldMatrix(true,true);const inv=new T.Matrix4().copy(root.matrixWorld).invert(),g=new T.Group();
 root.traverseVisible(o=>{if(!o.isMesh||!o.geometry||!o.material)return;const m=new T.Mesh(o.geometry,o.material);const a=new T.Matrix4().multiplyMatrices(inv,o.matrixWorld);a.decompose(m.position,m.quaternion,m.scale);g.add(m)});
 s.scene.add(g);return g;
}
function towBuild52(s){
 const g=s.scene=new T.Scene();g.background=new T.Color(0xb3c6d0);g.fog=new T.Fog(0xb3c6d0,62,120);
 g.add(new T.HemisphereLight(0xeef5ff,0x958d79,1.65));let light=new T.DirectionalLight(0xffecce,2.2);light.position.set(-7,16,5);g.add(light);
 const B=s.plan.bed,W=s.plan.W+.30;
 const ground=towMesh52(s,g,0x656563,0,-.14,-B*.65,25,.25,Math.max(67,B*3.4));
 if(typeof pavement28!=='undefined'&&pavement28.image){const tx=graphics62.sharedCopy(pavement28);tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(8,20);tx.needsUpdate=true;ground.material.map=tx;s.texture=tx}
 for(let z=-Math.max(32,B*2.5);z<15;z+=3){towMesh52(s,g,0xe8dfba,-4,.008,z,.11,.017,1.6);towMesh52(s,g,0xf4d15d,4,.008,z,.10,.017,1.6)}
 for(const x of [-9,9]){towMesh52(s,g,0x848c8a,x,.21,-B*.65,.28,.45,65);for(let i=0;i<6;i++)towMesh52(s,g,0xf0b63d,x,.62,-B*1.8+i*6,.18,.8,.18)}
 const truck=s.truck=new T.Group();g.add(truck);
 towMesh52(s,truck,0x343b3e,0,.67,B*.45,W*.93,.30,B+5.3);
 towMesh52(s,truck,0xe69a28,0,1.65,-1.66,2.61,1.79,3.1,.37);
 towMesh52(s,truck,0x334b57,0,2.10,-3.24,2.36,.68,.05,.22);
 towMesh52(s,truck,0x151d21,0,.67,-3.26,2.68,.35,.16);
 towMesh52(s,truck,0x545a5b,0,1.03,-3.25,1.26,.34,.09,.46);
 for(const side of [-1,1]){
  towMesh52(s,truck,0xd9e7e8,side*.94,1.01,-3.31,.50,.28,.08,.19);
  towMesh52(s,truck,0x526570,side*1.322,2.07,-2.04,.045,.63,1.25,.19);
  towMesh52(s,truck,0x1d292d,side*1.35,1.46,-1.10,.07,.04,.24);
  towMesh52(s,truck,0x242729,side*1.48,1.98,-2.72,.24,.36,.14);
  towWheel52(s,truck,side*1.10,-2.02,.49);towWheel52(s,truck,side*(W*.45),B-.93,.46);if(B>6)towWheel52(s,truck,side*(W*.45),B-2.0,.46);
  towMesh52(s,truck,0xf8bb43,side*1.04,2.67,-1.45,.39,.16,.34,.25);
 }
 const deck=towMesh52(s,truck,0x757b78,0,.83,B*.5+.2,W,.21,B,.57);
 for(let z=.47;z<B;z+=.48)towMesh52(s,truck,0x636b69,0,.951,z,W*.95,.025,.044);
 for(const side of [-1,1]){towMesh52(s,truck,0xd7af44,side*W*.49,1.004,B*.5+.2,.08,.13,B);
 for(let z=.36;z<B;z+=1.25)towMesh52(s,truck,0xd4ad50,side*W*.49,.79,z,.08,.08,.54)}
 s.rampPivot=new T.Group();s.rampPivot.position.set(0,.94,B+.2);truck.add(s.rampPivot);
 towMesh52(s,s.rampPivot,0x555e5e,0,-.04,s.plan.ramp*.5,W,.125,s.plan.ramp,.73);
 for(let z=.11;z<s.plan.ramp;z+=.26)towMesh52(s,s.rampPivot,0x858c8a,0,.036,z,W*.94,.02,.06);
 // A winch line attached to the actual selected vehicle's nose during loading.
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute([0,0,0,0,0,0],3));
 s.cable=new T.Line(geo,new T.LineBasicMaterial({color:0x413f38}));g.add(s.cable);s.owned.push(s.cable);
 s.vehicle=towClone52(s);
 s.camera=new T.PerspectiveCamera(48,innerWidth/innerHeight,.1,180);
}
function towUI52(){
 if($('towScene52'))return;
 const style=document.createElement('style');style.textContent='#towScene52{position:fixed;inset:0;z-index:70;pointer-events:none;color:white;display:flex;flex-direction:column;justify-content:space-between;padding:clamp(6px,2vw,20px)}#towScene52[hidden]{display:none}#towScene52 header,#towScene52 footer{background:#10292dea;border:1px solid #6d8889;border-radius:9px;padding:.6rem;display:flex;align-items:center;justify-content:space-between;gap:.5rem;pointer-events:auto}#towScene52 button{pointer-events:auto;padding:.55em .9em;border:1px solid #80959a;border-radius:.45em;background:#1b4145;color:white}#towScene52 button:disabled{opacity:.45}';document.head.append(style);
 const el=document.createElement('section');el.id='towScene52';el.hidden=true;el.innerHTML='<header><b>YATRA · Recovery truck</b><span id="towPhase52"></span></header><footer><button id="towCancel52">Cancel recovery</button><span>Simulated loading · terminal transfer only</span><button id="towFinish52" disabled>Transfer to terminal</button></footer>';document.body.append(el);
 $('towCancel52').onclick=()=>exitTow52(false);$('towFinish52').onclick=()=>exitTow52(true);
}
function startTow52(quote=null){
 if(!towEligible52())return;
 const q=car(),s={plan:towPlan52(q.l,q.w),trip:tr,quote,elapsed:0,last:performance.now(),owned:[]};
 towUI52();try{towBuild52(s)}catch(e){disposeTow52(s);notice('Recovery scene unavailable');return}
 towScene52=s;save();closePanel();show('hud',false);mode='tow52';mute();show('towScene52',true);$('towFinish52').disabled=true;
}
function disposeTow52(s){for(const o of s.owned){o.geometry?.dispose();o.material?.dispose()}s.texture?.dispose();}
function drawTow52(t){
 const s=towScene52;if(!s)return;
 const dt=clampTow52((t-s.last)/1000,0,.1);s.last=t;if(!document.hidden)s.elapsed=Math.min(s.elapsed+dt,14);
 const f=towPose52(s.plan,s.elapsed);s.truck.position.z=f.truckZ;s.rampPivot.rotation.x=f.ramp*.29-(1-f.ramp)*Math.PI*.46;
 s.vehicle.position.set(0,f.lift,f.z);s.vehicle.rotation.x=f.pitch;s.cable.visible=f.phase===1||f.phase===2;
 if(s.cable.visible){const a=s.cable.geometry.attributes.position;a.setXYZ(0,0,1.05,f.truckZ+.2);a.setXYZ(1,0,f.lift+.5,f.z-s.plan.L/2+.16);a.needsUpdate=true;s.cable.geometry.computeBoundingSphere()}
 $('towPhase52').textContent=['Dispatch truck · reversing safely','Connect winch','Load vehicle onto flatbed','Raise ramp & secure vehicle','Ready for recovery transfer'][f.phase];$('towFinish52').disabled=!f.done;
 const c=s.camera; c.aspect=innerWidth/innerHeight;c.updateProjectionMatrix();c.position.set(12+s.plan.bed*.47,9+s.plan.bed*.19,-s.plan.bed*.6-1);c.lookAt(0,.9,-s.plan.bed*.5);renderer.render(s.scene,c);
}
function exitTow52(commit=false){
 const s=towScene52;if(mode!=='tow52'||!s||commit&&s.elapsed<13)return;
 towScene52=null;disposeTow52(s);show('towScene52',false);show('hud',true);mode='pause';now=performance.now();
 if(!commit||!towEligible52()||s.trip!==tr){if(s.quote)facilityMenu49();else reports32();return}
 const before=tr.tows32||0;tow9();
 if(s.quote&&tr.tows32>before){facilityReceipt49(state,tr,s.quote.loc,'tow',0,0,s.quote.deferred);save()}
}
if(typeof window!=='undefined')window.addEventListener('keydown',e=>{if(typeof mode!=='undefined'&&mode==='tow52'&&e.key==='Escape'){e.preventDefault();exitTow52(false)}})

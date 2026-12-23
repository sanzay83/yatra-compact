// Additional original Kathmandu-inspired street details. These are procedural
// designs, not surveyed shop locations or utility infrastructure.
const streetKinds45=[
 ['चिया तथा खाजा','#775039',0xb98a5c,0x91413a],
 ['फलफूल पसल','#345d46',0x859c59,0xe6b75c],
 ['मोमो पसल','#85433a',0xc78d6b,0x315b68],
 ['किराना पसल','#305766',0x8babab,0x9e4934]
];
const streetMaterial45=new T.MeshLambertMaterial({flatShading:true});
const streetMatrix45=new T.Object3D(),streetColor45=new T.Color();
function streetParts45(c,color,p,w,h,d,yaw=0){
 const arr=c.streetPieces45??=[];
 if(arr.length<112)arr.push([color,...p,w,h,d,yaw]);
}
function streetClear45(c,x,z,r){
 if(x<c.i*200+r||x>=(c.i+1)*200-r||z<c.j*200+r||z>=(c.j+1)*200-r)return false;
 if(!open31(c,[x,ground8(x,z),z],r))return false;
 // Don't occlude other landmarks, parking candidates, trees, or lamps.
 if(c.pending.some(q=>Math.hypot(q[1]-x,q[3]-z)<r+(q[0]>7?4.5:1.3)))return false;
 if(c.trees.some(q=>Math.hypot(q[0]-x,q[2]-z)<r+1.35))return false;
 if(c.light.some(q=>Math.hypot(q.x-x,q.z-z)<r+.42))return false;
 if(c.people.some(q=>Math.hypot(q.x-x,q.z-z)<r+.6))return false;
 for(const p of poi28.values())if(Math.hypot(p[0]-x,p[1]-z)<r+16)return false;
 for(const [a,b,u,v,w] of c.rivers){
  const U=u-a,V=v-b,t=Math.max(0,Math.min(1,((x-a)*U+(z-b)*V)/(U*U+V*V||1)));
  if(Math.hypot(x-a-U*t,z-b-V*t)<r+w+1.2)return false;
 }
 return true;
}
function streetSolid45(c,x,z,yaw,w,d,kind){
 const C=Math.cos(yaw),S=Math.sin(yaw);
 const q=[[-w,-d],[w,-d],[w,d],[-w,d]].map(([u,v])=>[x+C*u+S*v,z-S*u+C*v]);
 c.blocks.push({x,z,w:Math.abs(w*C)+Math.abs(d*S),d:Math.abs(w*S)+Math.abs(d*C),poly29:q,special29:true,street45:kind});
 (c.streetObjects45??=[]).push({x,z,w,d,yaw,kind,poly:q});
}
function streetKiosk45(c,e,t,side,style){
 const [x,,z]=lineSide28(e,t,side*(e.w+5.35),0),yaw=e.angle;
 if(!streetClear45(c,x,z,2.68))return false;
 const y=ground8(x,z),C=Math.cos(yaw),S=Math.sin(yaw);
 const P=(u,h,v)=>[x+u*C+v*S,y+h,z-u*S+v*C];
 const K=(col,u,h,v,W,H,D,ang=yaw)=>box(col,...P(u,h,v),W,H,D,0,ang);
 const D=(col,u,h,v,W,H,dep,ang=yaw)=>streetParts45(c,col,P(u,h,v),W,H,dep,ang);
 const [title,bg,paint,accent]=streetKinds45[style];
 // Core shop silhouette is batched into permanent terrain geometry. Its
 // footprint and foundation stay present even when near detail is omitted.
 K(0x89867e,0,.10,0,2.03,.20,3.72);
 K(paint,side*.35,1.26,0,1.19,2.35,3.43);
 K(0x493e38,-side*.39,.66,0,.62,1.24,3.35);
 K(0x303839,0,2.58,0,2.14,.17,3.81);
 K(accent,-side*.98,2.37,0,.091,.24,3.56);
 for(const v of [-1.61,1.61])K(0x463b36,-side*.78,1.77,v,.11,1.25,.13);
 streetSolid45(c,x,z,yaw,1.03,1.88,'shop');
 const shop=c.streetObjects45.at(-1);shop.style46=style;
 if(!state.eco&&typeof T.Mesh==='function'&&typeof shopOpen46==='function'){
  const shutter=new T.Mesh(new T.BoxGeometry(.075,1.55,3.4),new T.MeshLambertMaterial({color:0x647078}));
  shutter.position.set(...P(-side*.756,1.45,0));shutter.rotation.y=yaw;shutter.userData.disposable33=true;shutter.visible=!shopOpen46(style,scheduleHour39(tr));c.g.add(shutter);shop.shutter46=shutter;
 }
 if(!state.eco){
  const toward=yaw-side*Math.PI/2;
  tag28(c.g,title,2.90,.37,...P(-side*1.08,2.38,0),bg,toward);
  // Display crates, containers and the awning fascia share an instanced mesh.
  for(let j=-2;j<=2;j++){
   D(0x6d5436,-side*.76,1.30,j*.43,.27,.15,.40);
   D([0xaa6341,0xd5a74b,0x638d48][(j+2+style)%3],-side*.78,1.43,j*.43,.23,.12,.30);
  }
  for(let j=-3;j<=3;j++)D(j%2?accent:0xdfd0ad,-side*.99,2.56,j*.51,.27,.08,.50);
 }
 return true;
}
function streetPole45(c,e,t,side){
 const [x,,z]=lineSide28(e,t,side*(e.w+3.72),0);
 if(!streetClear45(c,x,z,.62))return false;
 const y=ground8(x,z),a=e.angle;
 const P=(u,h,v)=>[x+Math.cos(a)*u+Math.sin(a)*v,y+h,z-Math.sin(a)*u+Math.cos(a)*v];
 box(0x868981,...P(0,3.15,0),.24,6.3,.24,0,a);
 box(0x535a57,...P(0,.43,0),.29,.86,.29,0,a);
 box(0x444a48,...P(0,5.85,0),1.42,.11,.13,0,a);
 streetSolid45(c,x,z,a,.15,.15,'pole');
 if(!state.eco){
  for(let j=-1;j<=1;j++){
   streetParts45(c,0x3f4240,P(j*.5,5.96,0),.12,.19,.12,a);
   streetParts45(c,0xc5c3aa,P(j*.5,6.10,0),.16,.127,.16,a);
  }
  streetParts45(c,0x665d4f,P(side*.19,2.37,0),.12,.30,.25,a);
 }
 return true;
}
function tactile45(c,e,t,side){
 // Existing concrete footpath height from roadSkin30. This painted tile
 // texture never intrudes on the lane; only use an intact verge.
 for(const k of [-1.7,0,1.7]){
  const [x,,z]=lineSide28(e,t+k,side*(e.w+.92),0);
  if(!streetClear45(c,x,z,.34))return false;
 }
 const q=side*(e.w+.92),a=t-1.7,b=t+1.7;
 ribbon28(e,a,b,q-.25,q+.25,0xbb9c53,.239);
 for(let j=0;j<7;j++){const at=a+.13+j*.47;ribbon28(e,at,at+.078,q-.205,q+.205,0x8c7646,.243)}
 c.streetTactile45=(c.streetTactile45||0)+1;
 return true;
}
function streetLayout45(c){
 let shops=0,poles=0,paths=0,drains=0;
 for(const e of c.data.es){
  if(e.bridge||e.deck29||e.rank<2||e.l<41||e.narrow)continue;
  if(shops>=2&&poles>=3&&paths>=3)break;
  if(drains<2&&typeof roadsideDetail48==='function'&&roadsideDetail48(c,e))drains++;
  const firstSide=e.i%2?1:-1;
  for(const side of [firstSide,-firstSide]){
   if(shops<2&&e.l>=50&&e.i%3!==1&&streetKiosk45(c,e,e.l*(.40+e.i%4*.053),side,e.i%streetKinds45.length))shops++;
   if(poles<3&&streetPole45(c,e,e.l*.73,side))poles++;
   if(paths<3&&!state.eco&&tactile45(c,e,Math.min(23,e.l*.5),side))paths++;
   if(shops>=2&&poles>=3&&paths>=3)break;
  }
 }
}
function finishStreet45(c){
 const arr=c.streetPieces45;if(!arr?.length)return;
 const m=new T.InstancedMesh(new T.BoxGeometry(),streetMaterial45,arr.length);
 for(let i=0;i<arr.length;i++){
  const [col,x,y,z,w,h,d,yaw]=arr[i],q=streetMatrix45;
  q.position.set(x,y,z);q.rotation.set(0,yaw,0);q.scale.set(w,h,d);q.updateMatrix();
  m.setMatrixAt(i,q.matrix);m.setColorAt(i,streetColor45.set(col));
 }
 m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true;m.computeBoundingSphere();
 c.g.add(m);c.streetDecor45=m;c.streetPieces45=null;
 m.updateMatrix();m.matrixAutoUpdate=false;
}
function disposeStreet45(c){c.streetDecor45?.dispose()}
function drawStreet45(c,x,z){
 if(c.streetObjects45){const h=scheduleHour39(tr);for(const a of c.streetObjects45)if(a.shutter46)a.shutter46.visible=!shopOpen46(a.style46,h)}
 if(!c.streetDecor45)return;
 const dx=Math.max(0,Math.abs(c.i*200+100-x)-100),dz=Math.max(0,Math.abs(c.j*200+100-z)-100);
 const dist=[130,98,64][perfTier42()];
 c.streetDecor45.visible=dx*dx+dz*dz<dist*dist;
}

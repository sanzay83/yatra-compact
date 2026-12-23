// Yatra 4.4 bounded world details. Simulated scenes, not live closures or measured sidewalk data.
// A walking span exists only where the game's pavement mesh was actually emitted.
function sidewalkSpan52(c,e,side,a,b){
 if(!c||!e||!Number.isFinite(a)||!Number.isFinite(b)||b-a<1.3)return;
 (c.walkSpans52??=[]).push({e,side,a,b});
}
function sidewalkLength52(spans,e,side,at,dir,maxLength=8.4){
 const rows=spans.filter(v=>v.e===e&&v.side===side).sort((a,b)=>a.a-b.a);
 const p=rows.find(v=>at>=v.a+.18&&at<=v.b-.18);
 if(!p)return 0;
 let edge=dir>0?p.b:p.a;
 for(const q of dir>0?rows:[...rows].reverse()){
  if(dir>0&&q.a<=edge+.055&&q.b>edge)edge=q.b;
  if(dir<0&&q.b>=edge-.055&&q.a<edge)edge=q.a;
 }
 return Math.max(0,Math.min(maxLength,(edge-at)*dir-.25));
}
function sidewalkPace52(phase,length){
 if(!Number.isFinite(phase)||phase<0||phase>=21.8||length<=0)return 0;
 return length*Math.pow(Math.sin(Math.PI*phase/21.8),2);
}
function sidewalkSafe52(c,x,z){
 if(!c||!c.blocks)return false;
 // Footpath decorations have collision blocks; never pace onto one.
 return !c.blocks.some(b=>Math.abs(b.x-x)<(b.w||0)+.42&&Math.abs(b.z-z)<(b.d||0)+.42)&&
  !c.light?.some(p=>Number.isFinite(p.x)&&Number.isFinite(p.z)&&Math.hypot(p.x-x,p.z-z)<.72)&&
  !c.people?.some(p=>Number.isFinite(p.x)&&Number.isFinite(p.z)&&Math.hypot(p.x-x,p.z-z)<.82);
}
function sidewalkWalk52(a,e,at,phase,clock,side,blocked){
 if(!e||e.rank<2||e.narrow||e.bridge||e.deck29||a.group45||(!state.eco&&state.density>=2&&(a.id%3===0||rush9()))||typeof active28==='undefined'||typeof lineSide28!=='function')return null;
 const dir=e.a===a.id?1:-1;
 const [x,,z]=lineSide28(e,at,side*(e.w+.82));
 const cycle=Math.floor((clock+a.id*3)/28);
 // Don't change the plan during one walking cycle, and never start halfway through it.
 if(!a.walk52||a.walk52.e!==e||a.walk52.side!==side||a.walk52.cycle!==cycle||a.walk52.trip!==tr){
  const spanCells=[...active28.values()].filter(c=>c.walkSpans52?.some(v=>v.e===e&&v.side===side));
  let length=phase<=2.1&&!blocked?sidewalkLength52(spanCells.flatMap(c=>c.walkSpans52),e,side,at,dir):0;
  // Check all proposed points, including the wider shoulder step-back envelope.
  for(let k=0;k<=length+.05;k+=.35){
   const p=lineSide28(e,at+dir*k,side*(e.w+.82));
   const local=active28.get(key28(stamp28(p[0]),stamp28(p[2])));
   if(!sidewalkSafe52(local,p[0],p[2])){length=Math.max(0,k-.6);break}
  }
  a.walk52={e,side,cycle,trip:tr,length};
 }
 // During the existing protected crossing window, always restore the original kerb.
 const length=a.walk52.length,offset=sidewalkPace52(phase,length);
 if(length<.8)return null;
 const rise=Math.max(0,Math.min(1,phase/2,(21.8-phase)/2));
 return {offset:dir*offset,height:.074+.144*rise,kerb:.67+.15*rise,sidewalk:true,walking:offset>.13&&phase>0&&phase<21.8};
}
// Local seasonal scene styling remains independent of closure rules, collisions,
// and the existing wait-to-reopen gate. Participants stay BEYOND the barrier.
function festivalPose52(i,clock){
 const sign=i%2?1:-1,phase=((clock*.14+i*.19)%1+1)%1;
 const wave=-Math.cos(phase*2*Math.PI);
 return {x:sign*3.24*wave,z:-5.2-Math.floor(i/2)*.95,step:Math.sin(clock*6+i*1.8),direction:phase<.5?sign:-sign};
}
function worldEventScene52(asset,kind){
 if(kind!=='festival'&&!['construction','maintenance','diversion'].includes(kind))return null;
 const group=new T.Group();asset.add(group);const actors=[];
 const count=kind==='festival'?8:2;
 const colors=[0xa0363f,0xe0ae4b,0x284f63,0x557650];
 for(let i=0;i<count;i++){
  const actor=new T.Group();group.add(actor);
  const c=kind==='festival'?colors[i%4]:0xe98d27;
  const body=roadMesh39(actor,c,.37,.56,.23,0,1.05,0);
  const head=new T.Mesh(new T.SphereGeometry(.13,10,7),new T.MeshLambertMaterial({color:0xb37d54}));head.scale.y=1.18;head.position.y=1.48;actor.add(head);
  roadMesh39(actor,kind==='festival'?0x513a31:0xf3c644,.26,.095,.25,0,1.61,0);
  const legs=[],arms=[];
  for(let d of [-1,1]){
   const pivot=new T.Group();actor.add(pivot);pivot.position.set(d*.099,.73,0);roadMesh39(pivot,0x33353a,.14,.58,.17,0,-.29,0);roadMesh39(pivot,0x28292a,.16,.11,.27,0,-.58,.035);legs.push(pivot);
   const arm=new T.Group();actor.add(arm);arm.position.set(d*.24,1.28,0);roadMesh39(arm,c,.12,.38,.14,0,-.16,0);roadMesh39(arm,0xa97653,.085,.22,.1,0,-.40,0);arms.push(arm);
  }
  if(kind==='festival'){
   if(i%3===0){roadMesh39(actor,0x765138,.07,1.09,.07,.31,1.49,0);roadMesh39(actor,colors[(i+1)%4],.53,.34,.03,.55,1.92,0)}
   else {roadMesh39(actor,0xb37b47,.37,.27,.22,0,.99,.26);roadMesh39(actor,0xdac29c,.39,.035,.23,0,1.14,.26)}
  }else{
   roadMesh39(actor,0xf4ead2,.39,.075,.24,0,1.05,0);roadMesh39(arms[1],0x694c30,.05,.71,.05,0,-.64,.07);roadMesh39(arms[1],0x6d777b,.17,.25,.04,0,-.94,.07);
  }
  actors.push({actor,legs,arms});
 }
 return {actors,kind,group};
}
function worldEventAnimate52(scene,clock){
 if(!scene)return;
 scene.group.visible=!state.eco;
 if(!scene.group.visible)return;
 for(let i=0;i<scene.actors.length;i++){
  const {actor,legs,arms}=scene.actors[i];
  if(scene.kind==='festival'){
   const p=festivalPose52(i,clock);actor.position.set(p.x,0,p.z);actor.rotation.y=p.direction*Math.PI/2;legs[0].rotation.x=p.step*.38;legs[1].rotation.x=-p.step*.38;arms[0].rotation.x=-.27-.19*p.step;arms[1].rotation.x=-.3+.19*p.step;
  }else{
   // Existing work-zone asset is on shoulder/outer lane, never extend into the open lane.
   actor.position.set(i?-.28:.28,0,-1.25-i*1.55);actor.rotation.y=i?.25:-.28;arms[1].rotation.x=-.64+.45*Math.sin(clock*2.4+i);arms[0].rotation.x=-.28;
  }
 }
}
// Small façade-mounted hardware and roofline wire details, strictly inside the
// pre-existing awning / balcony envelope. No collision geometry changes.
function facadeExtra52(frontPart,length,base,step,floors,shop,seed,heritage){
 if(length<4.2||step<2.45||!shop)return;
 const metal=heritage?0x634536:0x454a4a,w=Math.min(1.16,length*.23);
 const side=seed%2?1:-1,u=side*length*.36;
 frontPart(0xa49a80,u,base+step-.34,.13,.31,.38,.09);
 frontPart(metal,u,base+step-.34,.185,.20,.23,.027);
 frontPart(0x403e37,u,base+step-.11,.11,.035,.45,.04);
 // Two shutter headers and hanging shop lanterns, contained under original awning.
 for(const s of [-1,1]){
  frontPart(metal,s*length*.235,base+step-.63,.18,w,.07,.09);
  frontPart(0x594a34,s*length*.39,base+step-.44,.19,.045,.22,.04);
  frontPart(0xe4c58a,s*length*.39,base+step-.55,.21,.16,.15,.11);
 }
}

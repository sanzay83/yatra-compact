// Small animated hand luggage attached to the existing boarding passenger,
// not an additional physics actor. Reuse geometry/materials across all bags.
let luggageAssets53=null;
function luggagePose53(index,progress,leaving,clock){
 if(index%3===2||!Number.isFinite(progress)||progress<0||progress>1)return null;
 const swing=Math.sin((Number.isFinite(clock)?clock:0)*.012+index*.9);
 // The real doorway approach ends when the actor disappears into the cabin.
 // Lift the bag above the step during that portion of the existing animation.
 const lift=Math.max(0,Math.min(1,(progress-.58)/.30));
 return {x:index%2?-.33:.33,y:.47+.19*lift,z:.08+.055*swing,
  pitch:(1-.65*lift)*swing*.16*(leaving?-1:1),tilt:(index%2?-1:1)*(.08+.14*lift)};
}
function initLuggage53(){
 if(luggageAssets53)return luggageAssets53;
 const make=(color)=>new T.MeshStandardMaterial({color,roughness:.81,metalness:.04});
 return luggageAssets53={shell:new T.BoxGeometry(.28,.31,.16),trim:new T.BoxGeometry(.29,.035,.17),
  handle:new T.TorusGeometry(.071,.013,5,12,Math.PI),colors:[make(0x484640),make(0x6c3d31),make(0x254b54)],hardware:make(0x242628)};
}
function boardingLuggage53(o,j,a,t){
 if(!o)return;
 const pose=a&&luggagePose53(j,a.a,a.leaving,t),enabled=!!pose&&!state.eco&&perfTier42()<2;
 let g=o.userData.luggage53;
 if(!enabled){if(g)g.visible=false;return}
 if(!g){
  const A=initLuggage53();g=new T.Group();g.userData.luggage53=true;o.userData.luggage53=g;o.add(g);
  const bag=new T.Mesh(A.shell,A.colors[j%3]);g.add(bag);
  for(const y of [-.12,.12]){const trim=new T.Mesh(A.trim,A.hardware);trim.position.y=y;g.add(trim)}
  const handle=new T.Mesh(A.handle,A.hardware);handle.position.y=.164;g.add(handle);
 }
 g.visible=true;g.position.set(pose.x,pose.y,pose.z);g.rotation.set(pose.pitch,0,pose.tilt);
}
function clearLegacyLuggage53(){
 if(boarding&&mode==='drive'&&!isWorld())return;
 for(const {g} of walkers)if(g.userData.luggage53)g.userData.luggage53.visible=false;
}

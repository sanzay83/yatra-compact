// Localised standing water on simulated flat road stretches. Not measured
// real flood locations, depths or a closure engine. No new collision boxes.
function floodPlan54(edge,pool,slope){
 if(!edge||edge.bridge||edge.deck29||edge.ridge||edge.narrow||edge.l<35||
    !Number.isFinite(pool)||pool<.60||!Number.isFinite(slope)||Math.abs(slope)>.026)return null;
 const phase=((edge.i||0)*.61803398875)%1;
 const center=edge.l*(.33+.28*phase);
 const half=Math.min(7.6,edge.l*.14);
 const depth=Math.min(.92,Math.max(0,(pool-.60)*2.25));
 return {center,half,depth,width:Math.min(edge.w*.82,4.2)};
}
function floodAt54(plan,along,lat){
 if(!plan||![along,lat].every(Number.isFinite))return 0;
 const a=Math.abs(along-plan.center)/plan.half,b=Math.abs(lat)/plan.width;
 if(a>=1||b>=1)return 0;
 return plan.depth*Math.min(1,(1-a)*3,(1-b)*3);
}
let floodRoad54=new WeakMap(),floodVisual54=null;
function localFlood54(r){
 if(!r||!r.network||!isWorld()||state.weather!==4||lesson||state.assist33||
    Math.max(0,r.pool28||0)<.60)return null;
 const cached=typeof roadCache49!=='undefined'?roadCache49.get(r):null;
 const e=cached?.edge;if(!e)return null;
 let rec=floodRoad54.get(e);
 if(!rec){
  const mid=e.l*.5,span=Math.min(10,e.l*.25);
  const P=lineSide28(e,mid-span,0,0),Q=lineSide28(e,mid+span,0,0);
  rec={slope:(Q[1]-P[1])/(span*2)};floodRoad54.set(e,rec);
 }
 const plan=floodPlan54(e,r.pool28,rec.slope);if(!plan)return null;
 const along=(r.x-e.x)*e.dx+(-r.s-e.z)*e.dz,lat=(r.x-e.x)*e.dz-(-r.s-e.z)*e.dx;
 return {e,plan,depth:floodAt54(plan,along,lat)};
}
function floodFrame54(r){
 const data=localFlood54(r);
 if(!data||state.eco||perfTier42()>=2){if(floodVisual54)floodVisual54.visible=false;return;}
 const {e,plan}=data;
 if(!floodVisual54){
  const geom=new T.PlaneGeometry(1,1);
  const mat=new T.MeshBasicMaterial({color:0x647d86,opacity:.33,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});
  floodVisual54=new T.Mesh(geom,mat);scene.add(floodVisual54);
 }
 const p=lineSide28(e,plan.center,0,.128);
 floodVisual54.position.set(...p);floodVisual54.rotation.order='YXZ';floodVisual54.rotation.set(-Math.PI/2,e.angle,0);
 floodVisual54.scale.set(plan.width*2,plan.half*2,1);floodVisual54.material.opacity=Math.min(.38,plan.depth*.47);floodVisual54.visible=true;
}

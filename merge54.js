// A returning driver needs enough longitudinal space for both vehicles now
// and after a bounded reaction interval. Every quantity is in metres or m/s.
function mergeGap54(a,b,dx,dz,target){
 if(!a?.spec24||![a.x,a.z,dx,dz,target,b.x,b.z,a.spec24.w,a.spec24.l,b.w,b.l].every(Number.isFinite))return false;
 const X=b.x-a.x,Z=b.z-a.z,along=X*dx+Z*dz,lat=-(X*dz-Z*dx);
 const half=(a.spec24.w+b.w)*.5+.34;
 if(Math.abs(lat-target)>half)return true;
 const length=(a.spec24.l+b.l)*.5;
 const self=Math.max(0,Number.isFinite(a.speed)?a.speed:0),other=Number.isFinite(b.speed)?b.speed:0;
 const ahead=length+3.5+Math.max(self*.68,(self-other)*2.25);
 const rear=length+3.5+Math.max(Math.max(0,other)*.64,(other-self)*2.0);
 return along>ahead||along< -rear;
}
function mergeClear54(a,dx,dz,lane){
 const target=lane-(a.lane||0);
 const check=(x,z,w,l,speed)=>mergeGap54(a,{x,z,w,l,speed},dx,dz,target);
 const spec=car(),h=bodyHeading39(tr.yaw);
 if(!crossLevel29(a,tr)&&!check(tr.x,-tr.s,spec.w,spec.l,finite39(tr.v)*(h.x*dx+h.z*dz)))return false;
 for(const b of shuttles){
  if(b===a||!b.active||b.e!==a.e||separate29(a,b))continue;
  if(!check(b.x,b.z,b.spec24.w,b.spec24.l,(b.sign===a.sign?1:-1)*finite39(b.speed)))return false;
 }
 return true;
}
function mergeIntent54(a,lane,dist,dx,dz){
 // Only address the positive, outer passing lane of wide roads, not parking,
 // emergency yielding, motorcycle filtering or narrow-road geometry.
 if(a.bike45||a.e.w<7.5||a.lane<.55||lane>=a.lane-.18)return {lane,cap:Infinity,stop:Infinity};
 if(mergeClear54(a,dx,dz,lane))return {lane,cap:Infinity,stop:Infinity};
 // Stay at the current lateral position instead of steering through the car
 // in the target lane. Never enter a junction while a return gap is blocked.
 return {lane:a.lane,cap:dist<44?3.2:5.8,stop:Math.max(0,dist-17-a.spec24.l*.5)};
}

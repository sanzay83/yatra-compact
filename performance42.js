// Adaptive CPU budget works independently of the user-selected quality. Sample actual
// rendered frames, apply hysteresis, never lower simulation frequency or collision checks.
function budgetLevel42(prior,fps,target,lowCount,goodCount){
 const ratio=fps/Math.max(15,target)
 const low=ratio<.76,good=ratio>.94
 let down=low?lowCount+1:0,up=good?goodCount+1:0,level=prior
 if(down>=2){level=Math.min(2,prior+1);down=0;up=0}
 if(up>=5){level=Math.max(0,prior-1);down=0;up=0}
 return {level,down,up}
}
let frameBudget42={level:0,down:0,up:0}
function perfSample42(fps){
 if(mode!=='drive'||document.hidden||!state.adapt||photo||lesson){frameBudget42={level:0,down:0,up:0};return}
 const target=saver31||state.eco?30:Math.min(60,[30,45,60,90,120][state.fps]||60)
 frameBudget42=budgetLevel42(frameBudget42.level,fps,target,frameBudget42.down,frameBudget42.up)
}
function perfTier42(){return state.adapt&&!photo&&!lesson?Math.max(saver31||state.eco?1:0,frameBudget42.level):0}
function hudPeriod42(){return [70,95,125][perfTier42()]}
function streamRadius42(range){return range===2?3:range===0&&perfTier42()>0?1:2}
function streamBudget42(){return [3.55,1.7,.85][perfTier42()]}
let clusterTime42=-1000,clusterCritical42=''
function clusterDue42(t,r){
 const critical=[r.engine,r.hand,r.flat,r.abs33,r.hazard42,signal,beams,r.temp>100,r.fuel<15].join('|')
 if(critical!==clusterCritical42||t-clusterTime42>=[33,50,83][perfTier42()]){clusterTime42=t;clusterCritical42=critical;return true}
 return false
}
let shadowTime42=-1000
function shadowDue42(t){const gap=[0,45,80][perfTier42()];if(t-shadowTime42>=gap){shadowTime42=t;return true}return false}

// Incremental city occupancy. Bin geometry and object order match the previous
// full rebuild. Full-list callers still see every collider in insertion order.
const cityPerf42={addedBlocks:0,retiredBlocks:0,actorChecks:0,actorGroupsSkipped:0,decorTicks45:0,decorSkipped45:0}
function forBlockBin42(b,x,z,pad,visit){
 if(!Number.isFinite(x+z+b.w+b.d)||b.w<0||b.d<0)return
 const l=Math.floor((x-b.w-pad)/32),r=Math.floor((x+b.w+pad)/32)
 const t=Math.floor((z-b.d-pad)/32),v=Math.floor((z+b.d+pad)/32)
 for(let i=l;i<=r;i++)for(let j=t;j<=v;j++)visit(i*4096+j)
}
function addCityCell42(c,blocks,bins,lights){
 for(const b of c.blocks){
  blocks.push(b);cityPerf42.addedBlocks++
  forBlockBin42(b,b.x,b.z,2,k=>{
   const a=bins.get(k);if(a)a.push(b);else bins.set(k,[b])
  })
 }
 for(const l of c.light)lights.push(l)
}
function compactCityArray42(array,drop){
 let j=0
 for(let i=0;i<array.length;i++){const x=array[i];if(!drop.has(x))array[j++]=x}
 array.length=j
}
function removeCityCells42(retired,blocks,bins,lights){
 if(!retired.length)return
 const dropBlocks=new Set(),dropLights=new Set(),keys=new Set()
 for(const c of retired){
  for(const b of c.blocks){
   dropBlocks.add(b);cityPerf42.retiredBlocks++
   // Parked objects can acquire historic bin aliases during a push. Cover
   // their full legal movement around the original centre when retiring them.
   if(b.park39){
    const reach=typeof parkedRadius39==='number'?parkedRadius39:1.25
    forBlockBin42(b,b.park39.originX,b.park39.originZ,2+reach,k=>keys.add(k))
   }
   forBlockBin42(b,b.x,b.z,2,k=>keys.add(k))
  }
  for(const l of c.light)dropLights.add(l)
 }
 if(dropBlocks.size)compactCityArray42(blocks,dropBlocks)
 if(dropLights.size)compactCityArray42(lights,dropLights)
 for(const k of keys){
  const bin=bins.get(k);if(!bin)continue
  compactCityArray42(bin,dropBlocks);if(!bin.length)bins.delete(k)
 }
}
function peopleBounds42(people){
 let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity
 for(const a of people){
  if(!Number.isFinite(a.x+a.z))continue
  left=Math.min(left,a.x);right=Math.max(right,a.x);top=Math.min(top,a.z);bottom=Math.max(bottom,a.z)
 }
 return [left,right,top,bottom]
}
function peopleNear42(bounds,x,z){
 if(!bounds||!Number.isFinite(bounds[0]))return false
 if(!Number.isFinite(x+z))return true
 const dx=Math.max(bounds[0]-x,0,x-bounds[1]),dz=Math.max(bounds[2]-z,0,z-bounds[3])
 // 147 m is the existing parked-object draw threshold. The extra 2 m exceeds
 // legal parked-object displacement; pedestrians use the smaller 108 m test.
 return dx*dx+dz*dz<149*149
}
function freezeCityMatrices42(c){
 const freeze=o=>{if(o){o.updateMatrix();o.matrixAutoUpdate=false}}
 freeze(c.g)
 for(const o of [c.main31,c.night,c.houses29,c.far31,c.cityDecor38,c.citySigns38])freeze(o)
 for(const o of c.g.children)if(o.userData.label28)freeze(o)
 if(c.citySigns38)for(const o of c.citySigns38.children)if(o.userData.label28)freeze(o)
}

// Shops' shutters and purely visual pedestrians outside the nearby tile band
// can refresh at a lower rate under pressure. Road users/collision/signals
// still receive exactly their existing updates; entering the band immediately
// refreshes cosmetic visibility, as does any change in display state.
function cosmeticCityDue45(c,x,z,t,tier){
 const dx=Math.max(0,Math.abs(c.i*200+100-x)-100),dz=Math.max(0,Math.abs(c.j*200+100-z)-100);
 // Some long roads owned by a cell span its nominal edge. Include the
 // actual authored actors and shutters, with their animation travel margin.
 c.decorActorBounds45??=peopleBounds42([...(c.cast32||[]),...(c.gates32||[]),...(c.shop32||[])]);
 const b=c.decorActorBounds45;
 const bx=Math.max(0,b[0]-x,x-b[1]),bz=Math.max(0,b[2]-z,z-b[3]);
 const key=[tier,!!state.city28,!!state.eco,!!saver31].join('|');
 const gap=tier>=2?167:100;
 if(!tier||dx*dx+dz*dz<=130*130||bx*bx+bz*bz<=170*170||c.decorKey45!==key||!Number.isFinite(c.decorTime45)||t<c.decorTime45||t-c.decorTime45>=gap){
  c.decorTime45=t;c.decorKey45=key;return true;
 }
 return false;
}

// Yatra 4.6.1. Keep simulation and rendering budgets separate.
// Three r159's renderer traverses every Object3D even in hidden city tiles,
// parked fleet models and inactive interior branches. Only prune that internal
// render pass; normal updateWorldMatrix/getWorldPosition remain untouched.
const renderMatrix57={passes:0,visited:0,hiddenRoots:0,updates:0}
function visibleMatrix57(o,force,stats,base,root=false){
 if(!root&&!o.visible){if(force)o.matrixWorldNeedsUpdate=true;stats.hiddenRoots++;return}
 stats.visited++
 if(!root&&o.updateMatrixWorld!==base){o.updateMatrixWorld(force);return}
 if(o.matrixAutoUpdate)o.updateMatrix()
 if(o.matrixWorldNeedsUpdate||force){
  if(o.parent===null)o.matrixWorld.copy(o.matrix)
  else o.matrixWorld.multiplyMatrices(o.parent.matrixWorld,o.matrix)
  o.matrixWorldNeedsUpdate=false;force=true;stats.updates++
 }
 const children=o.children
 for(let i=0,n=children.length;i<n;i++){
  const c=children[i]
  if(c.matrixWorldAutoUpdate===true||force===true)visibleMatrix57(c,force,stats,base)
 }
}
function visibleSceneMatrices57(force){
 renderMatrix57.passes++
 visibleMatrix57(this,force,renderMatrix57,T.Object3D.prototype.updateMatrixWorld,true)
}
function installRenderBudget57(){
 const original=renderer.render
 renderer.render=function(world,eye){
  // Camera-attached objects, explicit matrix calls, separate facility scenes
  // and all physics paths keep Three's original behavior.
  if(world!==scene||world.updateMatrixWorld!==T.Object3D.prototype.updateMatrixWorld)return original.call(this,world,eye)
  const prior=world.updateMatrixWorld
  world.updateMatrixWorld=visibleSceneMatrices57
  try{return original.call(this,world,eye)}finally{world.updateMatrixWorld=prior}
 }
}
// Scaled resolution even when the battery preset is selected. Pixel width is
// never raised above the physical device's DPR by this function.
function renderWidth57(s,scale,power){
 const bounded=Math.max(.68,Math.min(1,Number.isFinite(scale)?scale:1))
 const maxMode=s.maxPerf57===true&&s.eco&&s.quality===0
 const base=maxMode?640:s.eco?760:power?925:s.flag19&&s.quality===3?2380:[840,1120,1440,1920][s.quality]||1120
 return Math.max(432,Math.round(base*bounded))
}
function applyMaxPerf57(){
 Object.assign(state,{maxPerf57:true,quality:0,fps:0,eco:1,adapt:1,flag19:false,range31:0,texture31:0,preset31:3,realism51:0})
 // Keep traffic density, saves, voice, controls, map scale and driving physics.
 quality();textureQuality31()
 if(isWorld())clearCells28()
 save();renderMenu31()
}
installRenderBudget57()

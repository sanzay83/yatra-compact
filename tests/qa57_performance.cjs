const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),T=require('./assets/three.min.js');
function context(){
 const scene=new T.Scene(),renderer={render(world){world.updateMatrixWorld(true);return 'ok'}},ctx={T,renderer,scene};vm.createContext(ctx);
 vm.runInContext(fs.readFileSync('assets/performance57.js','utf8'),ctx);return ctx;
}
test('pruned matrix updates equal full updates on every visible object including reappearing branches',()=>{
 const ctx=context(),{T,scene,renderer}=ctx,hidden=new T.Group(),parent=new T.Group(),child=new T.Group();
 scene.add(parent,hidden);parent.add(child);hidden.visible=false;
 parent.position.set(5,3,2);child.position.set(7,3,5);parent.rotation.y=1.1;
 const secret=new T.Group();secret.position.set(1,2,3);hidden.add(secret);hidden.position.x=15;
 renderer.render(scene);const now=Array.from(child.matrixWorld.elements);scene.updateMatrixWorld(true);
 assert.deepEqual(now,Array.from(child.matrixWorld.elements));hidden.visible=true;hidden.position.x=29;
 renderer.render(scene);assert.equal(secret.getWorldPosition(new T.Vector3()).x,30);
 assert.equal(scene.updateMatrixWorld,T.Object3D.prototype.updateMatrixWorld);
 const stats=vm.runInContext('renderMatrix57',ctx);assert.equal(stats.passes,2);assert.ok(stats.hiddenRoots>=1);
});
test('renderer keeps ordinary explicit updates and secondary scenes unchanged',()=>{
 const ctx=context(),{T,scene,renderer}=ctx,other=new T.Scene(),g=new T.Group();g.visible=false;g.position.x=12;other.add(g);
 renderer.render(other);assert.equal(g.matrixWorld.elements[12],12);
 let hidden=new T.Group();hidden.position.x=17;hidden.visible=false;scene.add(hidden);scene.updateMatrixWorld(true);assert.equal(hidden.matrixWorld.elements[12],17);
});
test('maximum performance and battery adaptive widths are bounded; balanced and ultra unchanged at full scale',()=>{
 const ctx=context(),f=ctx.renderWidth57;assert.equal(f({quality:0,eco:1,maxPerf57:true},1,false),640);assert.equal(f({quality:0,eco:1,maxPerf57:true},.68,false),435);
 assert.equal(f({quality:1,eco:1},.68,false),517);assert.equal(f({quality:2,eco:0},1,false),1440);
 assert.equal(f({quality:3,flag19:true},1,false),2380);assert.equal(f({quality:1},.74,true),685);
});

const fs=require('node:fs'),vm=require('node:vm'),test=require('node:test'),assert=require('node:assert/strict');
test('synth master including all connected vehicle layers is exactly half previous amplitude, while audio off is zero',()=>{
 const s=fs.readFileSync('assets/valley.js','utf8'),motor=s.slice(s.indexOf('function motor(u,th)'),s.indexOf('// Predict distance along the route'));
 const c={state:{audio:true,pipe11:0,gears:0},ctx:{currentTime:2},osc:{frequency:{setTargetAtTime(){}}},gain:{gain:{value:1}},cylinders19(){},boost(){},harmonics:[],catalogue:Array.from({length:24},()=>[0,0,0,0,45]),modelID:()=>c.id,min:Math.min,windowDown:false,cam:0};
 vm.createContext(c);vm.runInContext(motor,c)
 for(const id of [0,1,2,8,13,23])for(const th of [true,false])for(const windowDown of [false,true]){
  c.id=id;c.windowDown=windowDown;c.cam=1;c.motor(12,th)
  const old=([8,13,23].includes(id)?(th?.03:.005):th?.094:.037)*(windowDown?1.38:1)
  assert.equal(c.gain.gain.value,old*.5)
 }
 c.state.audio=false;c.motor(12,true);assert.equal(c.gain.gain.value,0)
})
test('passing traffic never creates a background sound oscillator',()=>{
 const c={ctx:{currentTime:0,createOscillator(){throw Error('background emitter created')}},state:{audio:true}};
 vm.createContext(c);vm.runInContext(fs.readFileSync('assets/sound53.js','utf8'),c);
 assert.doesNotThrow(()=>c.passingTraffic53());assert.equal(vm.runInContext('passing53',c),null)
})
test('continuous cabin/weather/tunnel beds and synthetic diesel noise removed; radio and voice paths not routed through vehicle gain',()=>{
 const sound=fs.readFileSync('assets/summit17.js','utf8').split('function sound17(r)')[1].split('function flash17')[0]
 assert(!sound.includes('noise17('));assert(sound.includes('chatter20(r)'))
 const diesel=fs.readFileSync('assets/systems.js','utf8').split('function diesel(){')[1].split('let boost=')[0];
 assert(!diesel.includes('createBufferSource'))
 assert(!fs.readFileSync('assets/systems.js','utf8').split('function storm(t)')[1].split('let precision')[0].includes('tone('))
})

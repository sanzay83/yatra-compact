// Configurable nonstandard browser steering wheel axis mapping. UI requires a real connected device.
let wheelNeutral50=true,wheelActive50=false,wheelAt50=-Infinity,wheelPrevious50=false,wheelGear50=[];
function wheelAxis50(p,i,fallback){const n=p?.axes?.[i];return Number.isFinite(n)?Math.max(-1,Math.min(1,n)):fallback}
function wheelConfig50(s){
 const x=s.wheel50||{};return {enabled:x.enabled===true,steer:[0,1,2,3,4,5,6,7].includes(x.steer)?x.steer:0,gas:[0,1,2,3,4,5,6,7].includes(x.gas)?x.gas:1,brake:[0,1,2,3,4,5,6,7].includes(x.brake)?x.brake:2,invert:x.invert===true,shiftUp:Number.isInteger(x.shiftUp)&&x.shiftUp>=0&&x.shiftUp<32?x.shiftUp:4,shiftDown:Number.isInteger(x.shiftDown)&&x.shiftDown>=0&&x.shiftDown<32?x.shiftDown:5}
}
function wheelSample50(p,c){
 if(!p||p.axes?.length<=Math.max(c.steer,c.gas,c.brake)||new Set([c.steer,c.gas,c.brake]).size!==3)return null;
 const pedal=i=>{const v=wheelAxis50(p,i,c.invert?-1:1);return Math.max(0,Math.min(1,(c.invert?v+1:1-v)/2))};
 const turn=-wheelAxis50(p,c.steer,0);return {turn:Math.abs(turn)<.07?0:turn,gas:pedal(c.gas),brake:pedal(c.brake),up:!!p.buttons?.[c.shiftUp]?.pressed,down:!!p.buttons?.[c.shiftDown]?.pressed}
}
function wheelRelease50(){if(wheelActive50){padTurn=0;padGas=padBrake=false;padLevel9=[1,1]}wheelActive50=false;wheelNeutral50=true;wheelGear50=[]}
function wheelFrame50(t){
 const c=wheelConfig50(state);if(!c.enabled||window.YatraFiles||!navigator.getGamepads||document.hidden||mode!=='drive'||lesson){wheelRelease50();return false}
 if(t-wheelAt50<25)return wheelActive50;
 wheelAt50=t;let p;try{p=Array.from(navigator.getGamepads()).find(p=>p?.connected&&p.mapping!=='standard')}catch{wheelRelease50();return false}
 const v=wheelSample50(p,c);if(!v){wheelRelease50();return false}
 wheelActive50=true;
 if(wheelNeutral50){padTurn=0;padGas=padBrake=false;padLevel9=[1,1];if(Math.abs(v.turn)<.1&&v.gas<.08&&v.brake<.08&&!v.up&&!v.down)wheelNeutral50=false;return true}
 padTurn=v.turn;padGas=v.gas>.08;padBrake=v.brake>.08;padLevel9=[v.gas,v.brake];
 // Gear changes use the existing verified keyboard input, retaining clutch restrictions.
 if(v.up&&!wheelGear50[0])shiftGear(1);
 if(v.down&&!wheelGear50[1])shiftGear(-1);
 wheelGear50=[v.up,v.down];return true
}
function wheelMenu50(){
 const c=wheelConfig50(state);
 let device='No nonstandard wheel detected';try{const p=Array.from(navigator.getGamepads()).find(p=>p?.connected&&p.mapping!=='standard');if(p)device=p.axes.length+' axes / '+p.buttons.length+' buttons available'}catch{}
 grid('Steering wheel / pedals','Browser only. Connect the wheel, select separate axis numbers and pedal polarity. Release pedals and centre steering before driving. Uses existing Q/E gear rules. Physical hardware not yet certified. '+device,[
  ['Wheel input · '+(c.enabled?'On':'Off'),'wheelSet50("enabled")'],['Steering axis · '+c.steer,'wheelSet50("steer")'],['Throttle axis · '+c.gas,'wheelSet50("gas")'],['Brake axis · '+c.brake,'wheelSet50("brake")'],['Pedal polarity · '+(c.invert?'Rest −1':'Rest +1'),'wheelSet50("invert")'],['Upshift button · '+c.shiftUp,'wheelSet50("shiftUp")'],['Downshift button · '+c.shiftDown,'wheelSet50("shiftDown")'],['Back','controlSetup48()']
 ])
}
function wheelSet50(k){const c=wheelConfig50(state);if(!(k in c))return;c[k]=typeof c[k]==='boolean'?!c[k]:(c[k]+1)%(k.startsWith('shift')?32:8);state.wheel50=c;wheelRelease50();save();wheelMenu50()}
if(typeof addEventListener==='function'){addEventListener('blur',wheelRelease50);addEventListener('gamepaddisconnected',wheelRelease50)}

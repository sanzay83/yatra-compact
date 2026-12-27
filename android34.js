// Android controls, road recovery and driver roadbook.
const tiltSamples34 = [];
let lastTilt34 = -Infinity;

function recordTilt34(value) {
 const now = performance.now();
 if (now - lastTilt34 > 650) tiltSamples34.length = 0;
 lastTilt34 = now;
 tiltSamples34.push(value);
 if (tiltSamples34.length > 21) tiltSamples34.shift();
}

function steeringTilt34(value, centre, dead, gain) {
 const delta = value - centre;
 return -Math.sign(delta) * Math.min(1, Math.max(0, Math.abs(delta) - dead) * gain);
}

let calibration34;
function tiltMenu34(message = '') {
 grid(L('Tilt calibration','टिल्ट मिलाउनुहोस्'),
  (message || L('Hold the phone level in landscape. After calibration, tilt each way to check steering.','फोन तेर्सो र समतल समात्नुहोस्। केन्द्र मिलाएपछि दुवैतिर ढल्काएर जाँच्नुहोस्।')) +
  '<output id="tilt34" class="readout34" aria-live="off">—</output>', [
  [L('Measure centre','केन्द्र नाप्नुहोस्'),'calibrate34()'],
  [L('Button steering','बटनबाट चलाउनुहोस्'),'state.gyro=0;tiltInput=0;inputMode();save();tiltMenu34()'],
  [L('Sensitivity & dead zone','संवेदनशीलता'),'controlMenu31()'],
  [L('Back','फर्कनुहोस्'),'return32()']
 ]);
 updateTiltReadout34(tiltInput);
}

function updateTiltReadout34(value) {
 if ($('dialog').hidden) return;
 const output = $('tilt34');
 if (!output) return;
 const label = Math.abs(value) < .025 ? L('Centre','केन्द्र') :
  (value > 0 ? L('Left','बायाँ') : L('Right','दायाँ')) + ' ' + Math.round(Math.abs(value) * 100) + '%';
 if (output.textContent !== label) output.textContent = label;
}

function calibrate34() {
 clearTimeout(calibration34);
 tiltSamples34.length = 0;
 tiltMenu34(L('Hold still for one second…','एक सेकेन्ड स्थिर राख्नुहोस्…'));
 calibration34 = setTimeout(() => {
  if ($('dialog').hidden || !$('tilt34')) return;
  const samples = tiltSamples34.slice().sort((a,b) => a-b);
  if (samples.length < 3 || samples.at(-1) - samples[0] > .065) {
   return tiltMenu34(L('No steady motion sample. Hold level and try again.','फोन स्थिर राखेर फेरि प्रयास गर्नुहोस्।'));
  }
  state.zero22 = samples[Math.floor(samples.length / 2)];
  state.gyro = 1;
  tiltInput = 0;
  inputMode();
  save();
  tiltMenu34(L('Centre saved. Tilt left and right to check.','केन्द्र मिल्यो। दुवैतर्फ ढल्काएर जाँच्नुहोस्।'));
 }, 1100);
}

function clearControls34() {
 keys = {};
 cruise = false;
 turn = tiltInput = padTurn = 0;
 padGas = padBrake = false;
 release9('gas');
 release9('brake');
 for (const id of ['gas','brake','clutch','left','right']) $(id).classList.remove('on');
 if (mode === 'yard' && yard32) yard32.keys = {};
}

function finiteDrive34(r) {
 return [r.x,r.s,r.yaw,r.v].every(Number.isFinite);
}

function safeRoad34(r, dt) {
 if (!r.network || !finiteDrive34(r)) return;
 r.safeTimer34 = (r.safeTimer34 || 0) - dt;
 if (r.safeTimer34 > 0) return;
 r.safeTimer34 = .85;
 const road = locate(r.x, -r.s);
 const edge = road.e;
 if (road.d > (edge.w || 6) * .65 || (edge.deck29 || 0) !== (r.deck29 || 0)) return;
 if (road.s < Math.min(9, edge.l*.24) || edge.l-road.s < Math.min(9, edge.l*.24)) return;
 if (!Number.isFinite(roadY28(edge,r.x,-r.s))) return;
 r.safe34 = [r.x,r.s,r.yaw,r.deck29 || 0,mapScale31];
}

function restoreRoad34(r, preferCheckpoint = false) {
 const saved = r.safe34;
 if (preferCheckpoint && Array.isArray(saved) && saved.length === 5 &&
     saved.every(Number.isFinite) && Math.abs(saved[0]) < 40000 && Math.abs(saved[1]) < 40000 &&
     [0,1,2].includes(saved[3]) && saved[4] === mapScale31) {
  const road = nearest28(saved[0], -saved[1], saved[3]);
  if ((typeof localRoad61!=="function"||localRoad61(r,road.e)) && road.d <= (road.e.w || 6) * .7 && (road.e.deck29 || 0) === saved[3]) {
   [r.x,r.s,r.yaw,r.deck29] = saved;
   return true;
  }
 }
 const lot = lots[r.goal] || lots[0];
 if (!Number.isFinite(r.x) || !Number.isFinite(r.s)) {
  r.x = lot.x;
  r.s = -lot.z;
  r.deck29 = 0;
 }
 const {e,s} = locate(r.x,-r.s);
 const t = clamp(s,Math.min(18,e.l*.43),Math.max(e.l*.57,e.l-18));
 const forward = Number.isFinite(r.yaw) && -sin(r.yaw)*e.dx-cos(r.yaw)*e.dz < 0 ? -1 : 1;
 const lane = forward * Math.min(3.5,(e.w || 6)*.43);
 r.x = e.x+t*e.dx+e.dz*lane;
 r.s = -(e.z+t*e.dz-e.dx*lane);
 r.deck29 = e.deck29 || 0;
 r.yaw = e.angle+(forward === 1 ? pi : 0);
 return false;
}

function recoverInvalid34(r) {
 if (finiteDrive34(r)) return false;
 if (r.network) restoreRoad34(r,true);
 else {
  r.s = clamp(Number.isFinite(r.s) ? r.s : 0,0,endpoint());
  r.x = X(r.s)-2.5;
  r.yaw = ang(r.s);
 }
 r.v = r.steer = r.yawRate = r.bounce = r.bounceSpeed = 0;
 r.rev = false;
 clearControls34();
 notice(L('Returned to a safe road position','सुरक्षित सडकमा फर्काइयो'));
 save();
 return true;
}

function hillClutch34(r, grade, speed, throttle, drive, dt) {
 if (lesson || state.assist33 || state.gears !== 2 || !r.engine || r.rev ||
     r.gear !== 1 || keys.clutch || keys.brake || padBrake || r.hand || grade < .04 ||
     speed > .62 || r.bite13 < .6 || !throttle) {
  r.lug34 = 0;
  return;
 }
 const load = grade * (7 + 1.5*load26(r));
 r.lug34 = drive < load*.84 ? (r.lug34 || 0) + dt : 0;
 if (r.lug34 < .75) return;
 r.engine = false;
 r.lug34 = 0;
 cruise = false;
 notice(L('Stalled on the hill. Brake, hold clutch, then restart.','उकालोमा इन्जिन बन्द भयो। ब्रेक र क्लच थिचेर फेरि सुरु गर्नुहोस्।'));
}

function playerGap34(a,r,dx,dz) {
 if (crossLevel29(a,r)) return Infinity;
 const x = r.x-a.x, z = -r.s-a.z;
 const along = x*dx+z*dz;
 const lane = Math.abs(x*dz-z*dx);
 const spec = car();
 if (along <= 0 || along > 60 || lane > (spec.w + (a.spec24.w || 2.2))*.5+.48) return Infinity;
 const projected = Math.max(0,-r.v*(sin(r.yaw)*dx+cos(r.yaw)*dz));
 return Math.max(0,along-(spec.l+a.spec24.l)*.5-2.4+projected*.65);
}

function roadbook34() {
 const active = mode === 'pause' && !!state.trip;
 const rows = active ? [
  [L('Trip report','यात्रा विवरण'),'report34()'],
  [L('Vehicle papers','सवारी कागजात'),'papers34()'],
  [L('Roadside support','बाटोमा सहायता'),'emergency31()'],
  [L('Tilt calibration','टिल्ट मिलाउनुहोस्'),'tiltMenu34()']
 ] : [
  [L('Departures & contracts','प्रस्थान र सम्झौता'),'schedule32()'],
  [L('Vehicle papers','सवारी कागजात'),'papers34()'],
  [L('Vehicle inspection','सवारी निरीक्षण'),'inspection34()'],
  [L('Valley journeys','उपत्यका यात्रा'),'journeys34()'],
  [L('Reverse parking','पछाडि पार्किङ'),'parking34()'],
  [L('Tilt calibration','टिल्ट मिलाउनुहोस्'),'tiltMenu34()'],
  [L('Horn & weather','हर्न र मौसम'),'conditions34()']
 ];
 grid(L('Roadbook','यात्रा पुस्तिका'),modelName(modelID())+' · '+scaleName31(),
  [...rows,[L('Back','फर्कनुहोस्'),'return32()']]);
}

function papers34() {
 const q = car(), id = modelID();
 grid(L('Vehicle papers','सवारी कागजात'),
  line(L('Vehicle','सवारी'),modelName(id))+
  line(L('Service','सेवा'),L(role24[id],serviceNames33[id]))+
  line(L('Length','लम्बाइ'),q.l+' m')+
  line(L('Ownership','स्वामित्व'),rentalFor41(state,id)?L('Rented','भाडामा'):owned()?L('Driver owned','चालकको'):L('Not owned','आफ्नो होइन'))+
  line(L('Licence','अनुमतिपत्र'),['Learner','Commercial','Mountain'][rank10()])+
  line(L('Completed shifts','सम्पन्न यात्रा'),state.done),
  [[L('Back','फर्कनुहोस्'),'return32()']]);
}

function inspection34() {
 const r = state.trip;
 const read = (v,suffix) => Number.isFinite(v) ? Math.round(v)+suffix : '—';
 grid(L('Vehicle inspection','सवारी निरीक्षण'),
  line(L('Fuel / charge','इन्धन / चार्ज'),read(r?.fuel,'%'))+
  line(L('Tyres','टायर'),read(r?.tyre,'%'))+
  line(L('Damage','क्षति'),read(r?.damage,'%'))+
  line(L('Temperature','तापक्रम'),read(r?.temp,'°C'))+
  line(L('Service history','मर्मत इतिहास'),state.serviceLog.length),
  [[L('Workshop','कार्यशाला'),'workshop()'],[L('Back','फर्कनुहोस्'),'return32()']]);
}

function report34() {
 const r = state.trip;
 if (!r) return return32();
 grid(L('Trip report','यात्रा विवरण'),
  line(L('Distance driven','चलाएको दूरी'),((r.distance34 || 0)/1000).toFixed(2)+' km')+
  line(L('Peak speed','अधिकतम गति'),Math.round(3.6*(r.peak34 || 0))+' km/h')+
  economyReport42(r)+line(L('Fines','जरिवाना'),money(r.fines || 0))+
  line(L('Destination','गन्तव्य'),r.network && lots[r.goal] ? stopName(r.goal) : routeName(endpoint())),
  [[L('Back','फर्कनुहोस्'),'return32()']]);
}

const tours34 = [[27,200],[7,15],[3,85],[36,120],[201,27],[0,20],[155,158]];
function journeys34() {
 if (state.trip) return busy32();
 const rows = tours34.map(([a,b]) =>
  [stopName(first27+a)+' → '+stopName(first27+b),'go27('+a+','+b+')']);
 grid(L('Valley journeys','उपत्यका यात्रा'),L('Choose a free drive through Kathmandu Valley.','काठमाडौं उपत्यकामा मार्ग छान्नुहोस्।'),
  [...rows,[L('Back','फर्कनुहोस्'),'return32()']]);
}

function parking34() {
 if (state.trip) return busy32();
 grid(L('Reverse parking','पछाडि पार्किङ'),L('Reverse the vehicle into the marked warehouse bay.','गोदामको चिन्हित ठाउँमा पछाडि सार्नुहोस्।'),[
  [L('Left approach','बायाँबाट'),'startYard32(1,0)'],
  [L('Right approach','दायाँबाट'),'startYard32(1,1)'],
  [L('Back','फर्कनुहोस्'),'return32()']
 ]);
}

function conditions34() {
 const weather = [L('Clear','सफा'),L('Rain','वर्षा'),L('Fog','कुहिरो'),L('Changeable','बदलिँदो'),L('Monsoon','मनसुन')];
 grid(L('Horn & weather','हर्न र मौसम'),L('The extra musical horn is an original melody for trucks.','ट्रकको थप धुन मौलिक हो।'),[
  [L('Season','ऋतु')+' · '+seasonName46(),'seasonMenu46()'],
  [L('Weather','मौसम')+' · '+weather[state.weather], 'state.weather=(state.weather+1)%5;save();conditions34()'],
  [L('Time','समय')+' · '+[L('Day','दिन'),L('Dusk','साँझ'),L('Night','रात'),L('Cycle','चक्र')][state.time], 'state.time=(state.time+1)%4;save();conditions34()'],
  ...(!state.trip&&mode==='menu'?[[L('Set next departure time','अर्को प्रस्थान समय')+' · '+formatTime39(scheduleHour39()),'chooseClock42()']]:[]),
  [L('Festival horn','सांगीतिक हर्न')+' · '+(state.horn34?L('On','चालु'):L('Off','बन्द')),
   'state.horn34=!state.horn34;save();conditions34()'],
  [L('Preview horn','हर्न सुन्नुहोस्'),'honk()'],
  [L('Back','फर्कनुहोस्'),'return32()']
 ]);
}

function festivalHorn34() {
 if (!state.horn34 || ![2,3,4,5,19,22].includes(modelID())) return false;
 if (ctx && state.audio && ctx.currentTime >= (ctx.horn23 || 0)) {
  ctx.horn23 = ctx.currentTime + 1.8;
  const notes = [0,5,9,7,2,7,10,9,5,0];
  notes.forEach((step,i) => setTimeout(() => {
   if (!state.audio || document.hidden || !['drive','menu'].includes(mode)) return;
   const hz = 190*2**(step/12);
   tone(hz,i===notes.length-1?.3:.135,.036,'sawtooth');
   tone(hz*1.5,.135,.02,'triangle');
  },i*147));
 }
 return true;
}

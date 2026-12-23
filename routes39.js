// Compressed, stylized intercity corridors. Legacy region IDs and distances
// remain unchanged so a saved route keeps its progress and destinations.
const newCorridors39=[
 {id:5,en:'Sauraha via Bharatpur',ne:'भरतपुर हुँदै सौराहा',route:[[36,'Kathmandu','काठमाडौं'],[3650,'Naubise','नौबिसे'],[8300,'Malekhu','मलेखु'],[15000,'Mugling','मुग्लिन'],[19000,'Dasdhunga','दासढुंगा'],[22400,'Narayanghat','नारायणगढ'],[27000,'Bharatpur','भरतपुर'],[31400,'Tandi','टाँडी'],[35000,'Sauraha','सौराहा']],stations:[23200,27800,31900],plain:22100},
 {id:6,en:'Gorkha Bazaar',ne:'गोरखा बजार',route:[[36,'Kathmandu','काठमाडौं'],[3650,'Naubise','नौबिसे'],[8300,'Malekhu','मलेखु'],[15000,'Mugling','मुग्लिन'],[18200,'Anbu Khaireni','आँबुखैरेनी'],[24800,'Chhepetar','छेपेटार'],[30000,'Gorkha Bazaar','गोरखा बजार']],stations:[19200,25200],hill:18200},
 {id:7,en:'Hetauda via Chitwan',ne:'चितवन हुँदै हेटौंडा',route:[[36,'Kathmandu','काठमाडौं'],[3650,'Naubise','नौबिसे'],[8300,'Malekhu','मलेखु'],[15000,'Mugling','मुग्लिन'],[22400,'Narayanghat','नारायणगढ'],[27000,'Bharatpur','भरतपुर'],[33600,'Ratnanagar','रत्ननगर'],[39300,'Bhandara','भण्डारा'],[45300,'Manahari','मनहरी'],[54000,'Hetauda','हेटौंडा']],stations:[23300,28400,35400,40900,47400,51000],plain:22100},
 // JICA Sindhuli project map and Nepal DoR NH42 project. Distances in
 // compressed game metres, not surveyed geometry or current restrictions.
 {id:8,en:'BP Highway · Bardibas',ne:'बीपी राजमार्ग · बर्दिबास',route:[[36,'Kathmandu','काठमाडौं'],[6000,'Dhulikhel','धुलिखेल'],[10800,'Bhakundebesi','भकुण्डेबेँसी'],[16500,'Nepalthok','नेपालथोक'],[24400,'Khurkot','खुर्कोट'],[30400,'Sindhuligadhi','सिन्धुलीगढी'],[36300,'Sindhuli Bazaar','सिन्धुली बजार'],[44000,'Bardibas','बर्दिबास']],stations:[6600,13200,18400,25600,34200,39900],bridges:[[11600,11760],[20300,20480],[24200,24360],[39000,39120]],landscape:'bp'},
 {id:9,en:'Trishuli Valley · Syabrubesi',ne:'त्रिशूली उपत्यका · स्याफ्रुबेँसी',route:[[36,'Kathmandu','काठमाडौं'],[3650,'Naubise','नौबिसे'],[6500,'Galchhi','गल्छी'],[13000,'Trishuli','त्रिशूली'],[17400,'Betrawati','बेत्रावती'],[23200,'Mailung','मैलुङ'],[33000,'Syabrubesi','स्याफ्रुबेँसी']],stations:[7000,13700,18100,24800,30600],bridges:[[8400,8560],[16700,16880],[22500,22700],[28600,28740]],landscape:'trishuli'}
]
function corridorInfo39(id){return newCorridors39.find(r=>r.id===id)}
function routeId39(distance){return newCorridors39.find(r=>r.route.at(-1)[0]===distance)?.id||0}
function corridorRows39(){return Array.from({length:corridors.length-1},(_,i)=>i+1)}
function intercityCurve39(kind,s){
 const r=corridorInfo39(kind)
 if(!r)return 0
 if(r.landscape)return curve45(r.landscape,s)
 if(r.plain)return -11*Math.sin(s/79)*blendRoute39(s,r.plain,1200)-5*Math.sin(s/40)*blendRoute39(s,r.plain,1200)
 return 7*Math.sin((s-r.hill)/117)*blendRoute39(s,r.hill,1050)
}
function intercityHeight39(kind,s){
 const r=corridorInfo39(kind)
 if(!r)return 0
 if(r.landscape)return height45(r.landscape,s)
 if(r.plain)return -7.8*Math.sin((s-6000)/186)*blendRoute39(s,r.plain,1300)
 const a=blendRoute39(s,r.hill,1100)
 return a*(4*Math.sin((s-r.hill)/171)+.0008*Math.max(0,s-r.hill))
}
function blendRoute39(s,after,width){const t=Math.max(0,Math.min(1,(s-after)/width));return t*t*(3-2*t)}
// Route profiles modify the legacy sinuous hill geometry smoothly. The BP
// road rises across the Mahabharat range then descends gradually to Terai;
// Trishuli follows an increasingly deep valley. Grades are game estimates.
function curve45(kind,s){
 if(kind==='bp'){
  const foothill=blendRoute39(s,6000,1600),gorge=blendRoute39(s,12000,1700)*(1-blendRoute39(s,24500,1400)),ridge=blendRoute39(s,24500,1700)*(1-blendRoute39(s,34500,2000)),plain=blendRoute39(s,36500,2200);
  return -10*Math.sin(s/79)*foothill-4*Math.sin(s/40)*foothill+14*Math.sin(s/111)*gorge+19*Math.sin(s/87)*ridge+plain*(-11*Math.sin(s/79)-5*Math.sin(s/40)-3*Math.sin(s/23)+5*Math.sin(s/150));
 }
 const upper=blendRoute39(s,6500,1400),gorge=blendRoute39(s,17000,1600);
 return upper*(9*Math.sin(s/136)-3*Math.sin(s/40))+gorge*(14*Math.sin(s/100)+5*Math.sin(s/64));
}
function height45(kind,s){
 if(kind==='bp'){
  const descent=blendRoute39(s,6100,4200),ridge=blendRoute39(s,24400,5000)*(1-blendRoute39(s,31500,6200)),plain=blendRoute39(s,36500,2200);
  return -24*descent+69*ridge-22*plain-9*Math.sin((s-6000)/186)*plain;
 }
 const lower=blendRoute39(s,6500,8000),upper=blendRoute39(s,17500,14500);
 return -22*lower+68*upper+6*Math.sin(s/247)*upper;
}
const bridgeSpans45=[[19100,19300],[26200,26400],[6630,6840],[9640,9870],[12360,12600],[780,940],[2450,2680],[4550,4770]];
function routeBridge45(kind,s){
 return kind!==3&&(corridorInfo39(kind)?.bridges||bridgeSpans45).some(([a,b])=>s>=a&&s<b);
}
function routeTunnel45(kind,legacy){
 return corridorInfo39(kind)?.landscape||kind===10?[]:legacy;
}
function bpPlain45(kind,s){return kind===8||kind===11?blendRoute39(s,36500,2200):kind===10?blendRoute39(s,22100,2200):0;}
function village45(kind,s){
 const r=corridorInfo39(kind);
 if(!r?.landscape)return null;
 if(r.route.some(([p])=>Math.abs(s-p)<310))return true;
 if(routeBridge45(kind,s))return false;
 return r.landscape==='bp'?(s+200)%1050<150:(s+250)%1500<138;
}
function scenicRoute45(kind,s,x,y){
 const r=corridorInfo39(kind);
 if((!r?.landscape&&kind!==10)||s<0||s%100!==0||routeBridge45(kind,s)||clean(s)||inTunnel(s)||forkWave(s))return;
 // A few low-cost landscape objects placed well behind the existing road
 // shoulders. Distinct roofs, colours and terraces; no exact reconstruction.
 const side=-1,z=-s,b=verge23(s,7,side)-19;
 if((kind===10&&s>22100||r.landscape==='bp'&&s>37000)){
  if(s%200===0){
   for(let i=0;i<4;i++)box(i%2?0x9cb155:0x8a9d44,x+65+i*7,y-5.8,z,6.6,.32,12);
   box(0xcab982,b,y+1.18,z,5.4,2.4,5.1);
   box(0x8e5f47,b,y+2.51,z,6.3,.22,5.8);
   if(kind===10||kind===11){for(const q of [-1.6,0,1.6]){box(0x6e4834,b+2.75,y+1.22,z+q,.09,1.8,.95);box(0xc39a6a,b+2.83,y+1.18,z+q,.07,1.43,.74)}box(0xbfa480,b+3.15,y+2.2,z,.92,.16,5.7);}
  }
 }else if(r.landscape==='trishuli'&&s>17500&&s%200===0){
  box(0x938d83,b,y+1.28,z,5.6,2.9,4.8);
  for(let a of [-1,1])box(0x5c6570,b+a*1.43,y+3.1,z,3.3,.19,5.7,-a*.4);
  for(let a of [-1,1])box(0x443d36,b+a*1.5,y+1.46,z+2.43,.79,1.12,.095);
 }else if(s%200===0){
  box(0xcabf9d,b,y+1.28,z,5.5,2.9,4.8);
  for(let a of [-1,1])box(0x965f45,b+a*1.43,y+3.1,z,3.3,.19,5.7,-a*.33);
 }
}
function rollRoad39(seed,salt){
 let x=Math.imul((seed|0)^Math.imul(salt|0,0x45d9f3b),0x27d4eb2d);x^=x>>>15
 return (x>>>0)/4294967296
}
function planRoad39(seed,end,avoid=()=>false,id=0){
 const rows=[],stride=Math.max(850,Math.floor(end/13))
 for(let slot=1;slot*stride<end-450&&rows.length<12;slot++){
  const home=slot*stride+Math.round((rollRoad39(seed,slot)-.5)*stride*.45)
  const kinds=typeof hazardPool48==='function'&&id?hazardPool48(id,home):['breakdown','construction','diversion'];
  const kind=kinds[(slot+Math.floor(rollRoad39(seed,99)*kinds.length))%kinds.length]
  let at=null
  for(const delta of [0,-65,65,-130,130,-195,195]){
   const x=home+delta
   if(x<420||x+230>end||rows.some(e=>Math.abs(e.s-x)<420)||avoid(x,kind))continue
   at=x;break
  }
  if(at!==null)rows.push({s:at,kind,phaseSeed:Math.floor(rollRoad39(seed,slot+77)*240)})
 }
 return rows
}
function initRoadEvents39(r,fresh,id=roadKind){
 if(!r||!fresh||lesson||r.network||!id||!state.incidents)return
 const max=endpoint(),seed=typeof persistentSeed49==="function"?persistentSeed49(state,r,id):(Date.now()^Math.floor(Math.random()*2147483647)^Math.imul(id,251))|0
 const safe=x=>[x-125,x-85,x-40,x,x+35].some(inTunnel)||[...places,...stations.map(s=>[s])].some(([s])=>Math.abs(s-x)<145)||Math.abs(crossing(x)-x)<105||Math.abs(checkpoint(x)-x)<80||[x-40,x,x+18].some(works)
 r.roadEvents39={seed,rows:planRoad39(seed,max,safe,id)}
}
function eventPhase39(e,clock){
 // Independent release cycles: a truck may be towed away and work lanes
 // periodically reopen. There is always sufficient time to wait to get through.
 const t=((Math.floor(clock||0)+(e.phaseSeed||0))%240+240)%240
 const open=(typeof hazardPeriod48==='function'&&hazardPeriod48(e.kind))||(e.kind==='breakdown'?145:e.kind==='construction'?178:152)
 return t<open
}
function roadEvent39(r,range=220){
 if(!r?.roadEvents39||!Array.isArray(r.roadEvents39.rows)||!Number.isFinite(r.s))return null
 let best=null,dist=range
 for(const e of r.roadEvents39.rows){
  const delta=e.s-r.s
  if(delta< -43||delta>range||!eventPhase39(e,r.clock)||typeof clearedEvent49==="function"&&clearedEvent49(state,r,roadKind,e.s)||r.roadClear39?.s===e.s&&r.clock<r.roadClear39.until)continue
  const d=Math.abs(delta);if(d<dist){dist=d;best=e}
 }
 return best
}
function eventWidth39(kind){return kind==='construction'?.77:.9}
function eventGate39(e,previous,current,offset,width){
 if(!e||e.kind==='breakdown'||current<=previous)return false
 const gate=e.s-1.8
 if(previous>gate+.02||current<gate)return false
 // cones occupy the outside of the left lane; neither right lane nor shoulder
 // is required. Wide coaches can pass just left of the center stripe.
 if(typeof hazardClosed48==='function'&&hazardClosed48(e.kind))return Math.abs(offset)<5.5+width*.47
 const innerEdge=-3.7+eventWidth39(e.kind)/2
 return offset-width*.47<innerEdge&&offset+width*.47> -5.4
}
function eventCopy39(kind){
 const h=typeof hazardText48==='function'?hazardText48(kind):null;if(h)return L(...h)
 if(kind==='breakdown')return L('Vehicle breakdown ahead · Keep clear of the shoulder','अगाडि गाडी बिग्रिएको छ · सडक किनार खाली राख्नुहोस्')
 if(kind==='construction')return L('Roadwork ahead · Slow down and follow the cones','अगाडि सडक मर्मत · बिस्तारै जानुहोस् र कोन पछ्याउनुहोस्')
 return L('Temporary diversion · Follow the marked lane','अस्थायी डाइभर्सन · चिन्ह लगाएको लेनमा जानुहोस्')
}
function roadConePose39(e,i){
 return {s:e.s+(i-4)*4.3,x:e.kind==='breakdown'?-4.12:-4.48+Math.min(i,4)*.18}
}
function sweepRoadCones39(r,e,previous,oldX,q){
 const delta=r.s-previous,speed=Math.abs(r.v)
 if(!Number.isFinite(delta)||!Number.isFinite(speed)||speed<.65||Math.abs(delta)<1e-5)return
 const halfL=Math.max(.6,(Number(q.l)||3)*.49),halfW=Math.max(.4,(Number(q.w)||1.8)*.48)
 // A collision is local to this encounter, never a cash fine and never a second
 // hit from a cone already touched. Another event resets the visible props.
 if(r.roadCones39?.s!==e.s||!r.roadCones39.moved||typeof r.roadCones39.moved!=='object')r.roadCones39={s:e.s,moved:{}}
 const hits=r.roadCones39.moved
 const start=Number.isFinite(oldX)?oldX-X(previous):r.x-X(r.s)
 const end=r.x-X(r.s)
 const front=Math.sign(delta)*halfL
 for(let i=0;i<6;i++){
  if(hits[i])continue
  const p=roadConePose39(e,i)
  if(p.s<Math.min(previous+front,r.s+front)-.32||p.s>Math.max(previous+front,r.s+front)+.32)continue
  const f=Math.min(1,Math.max(0,(p.s-previous-front)/delta))
  const offset=start+(end-start)*f
  if(Math.abs(p.x-offset)>halfW+.19)continue
  const away=Math.sign(p.x-offset)||-1,strength=Math.min(1,speed/12)
  hits[i]={shift:away*(.18+.58*strength),along:Math.sign(delta)*(.08+.48*strength),tilt:-away*(.27+1.04*strength)}
 }
}
function updateRoadEvents39(r,previous,q,oldX){
 if(!r||mode!=='drive'||lesson||isWorld()||!state.incidents)return
 const e=roadEvent39(r,180)
 if(!e){r.roadCones39=null;return}
 if(r.roadCones39&&r.roadCones39.s!==e.s)r.roadCones39=null
 sweepRoadCones39(r,e,previous,oldX,q)
 const gap=e.s-r.s
 if(gap>=0&&gap<145&&r.roadEventNotice39!==e.s&&r.v>=0){
  r.roadEventNotice39=e.s
  notice(eventCopy39(e.kind))
 }
 // A driver waiting just back from the closure gets a short green window,
 // even on the widest city bus. This is not a reverse/recovery requirement.
 if(e.kind!=='breakdown'&&gap>=0&&gap<19&&Math.abs(r.v)<.45&&Number.isFinite(r.clock)){
  if(r.roadHold39?.s!==e.s)r.roadHold39={s:e.s,from:r.clock}
  if(r.clock-r.roadHold39.from>=(typeof hazardWait48==='function'?hazardWait48(e.kind):10)){
   r.roadClear39={s:e.s,until:r.clock+22};r.roadHold39=null
   if(typeof persistRepair49==="function"&&persistRepair49(state,r,roadKind,e))save()
   notice(L('Traffic marshals opened the lane · Proceed slowly','ट्राफिक सहायकले लेन खोले · बिस्तारै जानुहोस्'));return
  }
 }else r.roadHold39=null
 const offset=r.x-X(r.s)
 if(eventGate39(e,previous,r.s,offset,q.w)){
  const closing=Math.abs(r.v)
  const hits=Array.isArray(r.roadBarrierHits39)?r.roadBarrierHits39:(r.roadBarrierHits39=[])
  if(closing>=3.6&&typeof damage8==='function'&&typeof tr!=='undefined'&&r===tr&&!(r.cool>0)&&!hits.includes(e.s)){
   hits.push(e.s);if(hits.length>12)hits.shift();r.contact32=e.kind==='construction'?'Construction barrier':e.kind==='diversion'?'Diversion barrier':'Road closure barrier'
   const heading=ang(e.s);damage8(closing,Math.sin(heading),Math.cos(heading))
  }
  r.s=Math.min(previous,e.s-1.82);r.x=X(r.s)+offset;r.v=0;r.acc13=0;cruise=false
  if((r.roadGateNotice39||0)<r.clock){
   r.roadGateNotice39=(r.clock||0)+3
   notice(typeof hazardClosed48==='function'&&hazardClosed48(e.kind)?L('Road closed · Wait behind barrier','सडक बन्द · अवरोध पछाडि पर्खनुहोस्'):L('Lane closed at cones · Shift gently toward the centre or wait','कोनमा लेन बन्द छ · मध्यतिर बिस्तारै सार्नुहोस् वा पर्खनुहोस्'))
  }
 }
}
let renderedRoad39=null
function roadMesh39(g,color,w,h,d,x,y,z){
 const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshLambertMaterial({color}));mesh.position.set(x,y,z);g.add(mesh);return mesh
}
function coneRoad39(g){
 const b=new T.Mesh(new T.ConeGeometry(.22,.56,8),new T.MeshLambertMaterial({color:0xed6e19}));b.position.y=.34;g.add(b)
 roadMesh39(g,0x3c4249,.45,.062,.44,0,.031,0)
 const stripe=new T.Mesh(new T.CylinderGeometry(.097,.128,.083,8),new T.MeshLambertMaterial({color:0xfff3d7}));stripe.position.y=.39;g.add(stripe)
}
function roadScene39(){
 const all=new T.Group(),zones={};all.visible=false;scene.add(all)
 for(const key of typeof hazardKinds48==='undefined'?['breakdown','construction','diversion']:hazardKinds48){
  const page=new T.Group(),sign=new T.Group(),asset=new T.Group(),cones=[]
  all.add(page);page.add(sign,asset)
  roadMesh39(sign,0x686457,.075,1.27,.08,0,.58,0)
  const captions={breakdown:['BREAKDOWN','गाडी बिग्रियो'],construction:['ROADWORK','सडक मर्मत'],diversion:['DETOUR →','डाइभर्सन →']}
  const [en,ne]=captions[key]||(typeof hazardLabel48==='function'?hazardLabel48(key):null)||['ROAD CLOSED','सडक बन्द']
  label(sign,en,2.22,.56,0,1.33,0,'#ed9c27','#231a08')
  label(sign,ne,2.22,.56,0,.76,0,'#ed9c27','#231a08')
  if(key==='breakdown'){
   roadMesh39(asset,0x9c6942,1.56,1.25,2.8,0,1.13,.18)
   roadMesh39(asset,0xb5c6c8,1.5,.48,.68,0,1.46,-1.5)
   roadMesh39(asset,0x524339,1.59,.52,3.65,0,.66,0)
   for(const x of [-.72,.72])for(const z of [-1.03,1.05])roadMesh39(asset,0x272924,.29,.55,.59,x,.34,z)
   roadMesh39(asset,0xffa622,.25,.13,.15,-.63,.74,1.86)
   roadMesh39(asset,0xffa622,.25,.13,.15,.63,.74,1.86)
  }else if(typeof hazardClosed48==='function'&&hazardClosed48(key)){
   roadMesh39(asset,0xe3b94e,10.1,.29,.22,0,.96,-1.8)
   for(let i=-4;i<=4;i++)roadMesh39(asset,i%2?0x283237:0xe9c45e,.95,.29,.23,i*1.06,.96,-1.8)
   for(const x of [-4.8,4.8])roadMesh39(asset,0x484a45,.22,1.6,.28,x,.74,-1.8)
   if(key==='landslide')for(let i=-3;i<=3;i++)roadMesh39(asset,i%2?0x80634d:0x68645b,1.37,.4+Math.abs(i)*.19,2.1,i*1.2,.3,3+Math.abs(i%2))
   if(key==='flood')roadMesh39(asset,0x4d858d,9.9,.035,11,0,.045,6)
   if(key==='rail')for(const z of [2.1,3.5])roadMesh39(asset,0x555b60,10.3,.055,.15,0,.08,z)
   if(key==='festival')for(let i=-4;i<=4;i++)roadMesh39(asset,[0x982f35,0xeac04e,0x275d6b][Math.abs(i)%3],.13,.55,.1,i,.82,3)
  }else{
   roadMesh39(asset,0xda711e,.63,.57,1.8,0,.38,0)
   roadMesh39(asset,0xfce8c3,.66,.09,1.8,0,.50,0)
   roadMesh39(asset,0x695942,.85,.16,2.06,0,.11,0)
  }
  for(let k=0;k<6;k++){const g=new T.Group();page.add(g);coneRoad39(g);cones.push(g)}
  zones[key]={page,sign,asset,cones,people52:typeof worldEventScene52==='function'?worldEventScene52(asset,key):null,marshal:typeof marshal50==='function'?marshal50(asset,key):null}
 }
 return {all,zones}
}
function drawRoadEvents39(r,t){
 if(!r||mode==='menu'||lesson||isWorld()||!state.incidents){
  if(renderedRoad39)renderedRoad39.all.visible=false
  return
 }
 const e=roadEvent39(r,230)
 if(!e){if(renderedRoad39)renderedRoad39.all.visible=false;return}
 const gfx=renderedRoad39??=roadScene39();gfx.all.visible=true
 for(const [key,z] of Object.entries(gfx.zones))z.page.visible=key===e.kind
 const z=gfx.zones[e.kind]
 if(typeof worldEventAnimate52==='function')worldEventAnimate52(z.people52,r.clock);
 if(z.marshal)z.marshal.rotation.z=.32+.65*Math.sin(r.clock*3.4);
 place(z.sign,e.s-100,-5.22);place(z.asset,e.s,e.kind==='breakdown'?-4.85:typeof hazardClosed48==='function'&&hazardClosed48(e.kind)?0:-3.72)
 z.cones.forEach((g,i)=>{
  const p=roadConePose39(e,i),hit=r.roadCones39?.s===e.s?r.roadCones39.moved?.[i]:null
  place(g,p.s+(hit?.along||0),p.x+(hit?.shift||0));g.rotation.z=hit?.tilt||0
 })
}
if(typeof corridors!=='undefined')for(const route of newCorridors39)corridors[route.id]=route.route
// Imported/rolling saves may be older and have no schedule at all.
function validRoadEvents39(r){
 const p=r?.roadEvents39
 if(p==null)return true
 if(r.network||typeof p!=='object'||!Number.isSafeInteger(p.seed)||!Array.isArray(p.rows)||p.rows.length>12)return false
 let previous=-420
 for(const e of p.rows){
  if(!e||!Number.isInteger(e.s)||e.s<420||e.s>150000||e.s-previous<420||!(typeof hazardKinds48==='undefined'?['breakdown','construction','diversion']:hazardKinds48).includes(e.kind)||!Number.isInteger(e.phaseSeed)||e.phaseSeed<0||e.phaseSeed>=240)return false
  previous=e.s
 }
 return true
}

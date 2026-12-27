// Fictional toll and weigh facilities. The old schematic-map gates retain
// their existing locations. Additional facilities are simulation landmarks,
// NOT asserted real toll roads, official weigh limits or survey locations.
const legacyTolls49=[
 ['L5T',5,'toll',168],['L8T',8,'toll',168],
 ['L26W',26,'weigh',157.5],['L66W',66,'weigh',160]
];
const tollRegions49=[1,2,3,5,6,7,8,9,10,11];
const tollFee49=50, tollMaxRows49=24;
const validTollId49=id=>typeof id==='string'&&(/^(L5T|L8T|L26W|L66W)$/.test(id)||tollRegions49.some(n=>id==='C'+n+'T'));
const tollClamp49=(v,a,b)=>Math.min(b,Math.max(a,Number.isFinite(v)?v:0));
function tollReceipts49(r){
 if(!Array.isArray(r.tolls49))r.tolls49=[];
 // A pre-4.2 save's single old toll latch covered both old booths. Respect
 // this exactly; an already-paid old charge cannot be issued again.
 if(r.paidToll===true&&!r.tollMigration49){
  r.tollMigration49=true;
  for(const id of ['L5T','L8T'])if(!r.tolls49.some(a=>a?.id===id))r.tolls49.push({id,kind:'toll',fee:0,payment:'legacy'});
 }
 const a=r.tolls49;
 const valid=v=>v&&validTollId49(v.id)&&v.kind===(v.id.endsWith('W')?'weigh':'toll')&&
 (v.kind==='weigh'?v.fee===0&&[v.tare,v.cargo,v.kg,v.cap].every(n=>Number.isFinite(n)&&n>=0&&n<=100000)&&v.tare+v.cargo===v.kg:
 ['cash','contract','practice','legacy'].includes(v.payment)&&v.fee===(['cash','contract'].includes(v.payment)?tollFee49:0));
 if(a.some((v,i)=>!valid(v)||a.findIndex(w=>w?.id===v.id)!==i)||a.length>tollMaxRows49)
  r.tolls49=a.filter((v,i)=>valid(v)&&a.findIndex(w=>w?.id===v.id)===i).slice(0,tollMaxRows49);
 return r.tolls49
}
function tollSitePassed49(r,id){return tollReceipts49(r).some(a=>a.id===id)}
function tollReceiptName49(id){
 const type=id.endsWith('W')?'Weight station':'Toll booth';
 return type+' '+id.slice(0,-1);
}
function tollAccount49(r){
 return tollReceipts49(r).reduce((total,a)=>total+(a.kind==='toll'&&a.payment==='contract'?tollClamp49(a.fee,0,tollFee49):0),0)
}
function settleTolls49(r,detail){
 const total=tollAccount49(r);
 detail.tolls49=total;detail.weigh49=tollReceipts49(r).filter(a=>a.kind==='weigh').length;detail.tollReceipts49=tollReceipts49(r).map(a=>({...a}));
 if(r.tollsSettled49)return 0;
 r.tollsSettled49=true;return -total;
}
function closeTolls49(s,r){
 if(!r||r.tollsSettled49)return 0;
 const n=tollAccount49(r);r.tollsSettled49=true;
 if(n)s.cash-=n;
 return n
}
function tollReceiptCopy49(a){
 if(a.kind==='weigh')return Number.isFinite(a.kg)?L('Tare','खाली')+' '+a.tare+' kg · '+L('Cargo','भार')+' '+a.cargo+' kg · '+L('Gross','कुल')+' '+a.kg+' kg / '+a.cap+' kg · '+(a.advice?L('Over rating · advisory','सीमा माथि · सुझाव'):L('Within rating','सीमा भित्र')):'—';
 return a.payment==='legacy'?L('Already paid in old save','पुरानो भुक्तानी'):a.payment==='practice'?L('Practice pass','अभ्यास अनुमति'):money(a.fee)+' · '+(a.payment==='contract'?L('Shift account','यात्रा हिसाब'):L('Paid','तिरियो'));
}
function tollStatement49(d){
 const entries=Array.isArray(d?.tollReceipts49)?d.tollReceipts49.slice(0,tollMaxRows49).filter(a=>validTollId49(a?.id)):[];
 return (d?.tolls49?line(L('Simulation tolls','खेलको टोल'),'− '+money(d.tolls49)):'')+
 (d?.weigh49?line(L('Weigh checks','तौल जाँच'),String(d.weigh49)):'')+
 entries.filter(a=>a.kind==='weigh').map(a=>line(tollReceiptName49(a.id),tollReceiptCopy49(a))).join('');
}
function grossWeigh49(r,model,masses){
 const m=masses[model]||[2000,1000],tare=Math.max(1,Math.round(m[0])),cap=Math.max(tare,Math.round(m[0]+m[1]));
 const fallback=tare+(r.loaded?m[1]:0);
 const kg=Math.round(tollClamp49(Number.isFinite(r.mass13)&&r.mass13>0?r.mass13:fallback,tare,100000));
 return {tare,cargo:kg-tare,kg,cap,advice:kg>cap};
}
function acceptToll49(s,r,site,model,masses,paid=!r.free){
 if(!site||!validTollId49(site.id)||site.kind!==(site.id.endsWith('W')?'weigh':'toll')||tollSitePassed49(r,site.id)||r.tolls49.length>=tollMaxRows49)return null;
 let row;
 if(site.kind==='weigh'){row={id:site.id,kind:'weigh',fee:0,...grossWeigh49(r,model,masses)}}
 else{
  let payment=paid?'contract':Number.isFinite(s.cash)&&s.cash>=tollFee49?'cash':'practice';
  const fee=payment==='practice'?0:tollFee49;
  if(payment==='cash')s.cash-=fee;
  row={id:site.id,kind:'toll',fee,payment}
 }
 r.tolls49.push(row);return row
}
// Coordinates relative to the station's road tangent. All shapes and the stop
// test use the same world metres and the same perpendicular projection.
function tollCoord49(site,x,z){
 const a=x-site.x,b=z-site.z;
 return {along:a*site.dx+b*site.dz,lateral:a*site.dz-b*site.dx}
}
function tollGate49(site,p,c,q){
 if(!site||![p.x,p.z,c.x,c.z,site.x,site.z,site.dx,site.dz,site.half,q.l,q.w].every(Number.isFinite))return null;
 const a=tollCoord49(site,p.x,p.z),b=tollCoord49(site,c.x,c.z);
 const delta=b.along-a.along;if(Math.abs(delta)<1e-7)return null;
 const dir=Math.sign(delta),front=tollClamp49(q.l*.5,1.25,10)+.8;
 // Stop the centre far enough away that the nose cannot cross the boom.
 const target=-dir*front;
 if((a.along-target)*dir>.0001||(b.along-target)*dir<=.0001)return null;
 const f=tollClamp49((target-a.along)/delta,0,1),lane=a.lateral+(b.lateral-a.lateral)*f;
 if(Math.abs(lane)>site.half+q.w*.35)return null;
 return {x:p.x+(c.x-p.x)*f,z:p.z+(c.z-p.z)*f,dir}
}
let legacySitesCache49=null;
function clearScalePad49(b,side){
 // Entire marked pad, shoulder access and booth area must be clear of
 // pre-existing legacy collision solids. The rectangular check is deliberately
 // conservative, in game metres. No fictional site is forced onto a building.
 const w=4.9,l=18,access=6;
 const x=b.x-side*b.dz*access*.5,z=b.z+side*b.dx*access*.5;
 const hw=Math.abs(b.dz)*(w+access*.5)+Math.abs(b.dx)*l,
 hd=Math.abs(b.dx)*(w+access*.5)+Math.abs(b.dz)*l;
 const blocks=typeof blockers==='undefined'?[]:blockers;
 return !blocks.some(a=>Math.abs(a.x-x)<a.w+hw&&Math.abs(a.z-z)<a.d+hd)
}
function chooseScalePad49(e,id,s){
 for(const offset of [0,24,-24,48,-48,72,-72,96,-96]){
 const t=s+offset;if(t<45||t>e.l-45)continue;
 for(const side of [-1,1]){
 const lateral=12.7*side;
 const b={id,kind:'weigh',x:e.x+e.dx*t+e.dz*lateral,z:e.z+e.dz*t-e.dx*lateral,dx:e.dx,dz:e.dz,half:2.38,legacy:true,edge:e.i,side};
 if(clearScalePad49(b,side)&&[t-14,t,t+14].every(a=>!lake8(e.x+e.dx*a+e.dz*lateral,e.z+e.dz*a-e.dx*lateral)))return b
 }
 }
 return null
}
function legacySites49(){
 // Cache after build8 has created the complete schematic scene's blockers.
 const n=typeof blockers==='undefined'?0:blockers.length;
 if(legacySitesCache49?.count===n)return legacySitesCache49.sites;
 const sites=legacyTolls49.map(([id,i,kind,s])=>{
  const e=roads[i];if(!e||e.rank!=null||e.l<=s+24)return null;
  if(kind==='weigh')return chooseScalePad49(e,id,s);
  return {id,kind,x:e.x+e.dx*s,z:e.z+e.dz*s,dx:e.dx,dz:e.dz,half:7.8,legacy:true,edge:i}
 }).filter(Boolean);
 legacySitesCache49={count:n,sites};return sites
}
let corridorSitesCache49=null;
function corridorSites49(){
 const map=typeof roadKind==='undefined'?0:roadKind;
 if(corridorSitesCache49?.region===map)return corridorSitesCache49.sites;
 // A single toll on a comparatively straight/flat compressed route. The
 // corridor shoulder cap and hillside solids make a dedicated weigh pad
 // unsafe there, so weight stations are restricted to cleared legacy pads.
 const candidates=(corridors[map]||[]).slice(1,-1).map(p=>p[0]);
 let sites=[];
 if(tollRegions49.includes(map)&&candidates.length>=2)for(const [kind,range] of [['toll',candidates]]){
  let best=null;
  for(const p of range){
   if(sites.some(a=>Math.abs(a.s-p)<150))continue;
   const s=p-24;
   if([s-20,s,s+20].some(n=>inTunnel(n)||routeBridge45(map,n)))continue;
   const grade=Math.abs(roadGrade(s)),curve=Math.abs(ang(s+14)-ang(s-14));
   if(grade>.095||curve>.25)continue;
   if(typeof works==='function'&&[s-20,s,s+20].some(works))continue;
   const a=ang(s);
   best={id:'C'+map+(kind==='toll'?'T':'W'),kind,s,x:X(s),z:-s,dx:-Math.sin(a),dz:-Math.cos(a),half:4.95,legacy:false};break
  }
  if(best)sites.push(best)
 }
 corridorSitesCache49={region:map,sites};return sites
}
function tollSites49(r){
 if(!r||lesson||(!r.network&&!roadKind))return [];
 return r.network?legacySites49():corridorSites49()
}
function tollNear49(r,all=false){
 const sites=tollSites49(r);let best=null,d=Infinity;
 for(const site of sites){
  if(!all&&(site.kind==='weigh'&&!freight9()||tollSitePassed49(r,site.id)))continue;
  const c=tollCoord49(site,r.x,-r.s),g=Math.abs(c.along);
  if(g<d&&g<(all?150:44)&&Math.abs(c.lateral)<(all?44:site.kind==='weigh'?21:site.half+1.25)){best=site;d=g}
 }
 return best
}
function tollCross49(r,prev,q){
 if(globalThis.yatraBasic63)return false
 if(!r||lesson||walking||r.handling||r.failed||r.pump11){if(r)r.toll=null;return false}
 const site=tollNear49(r);
 r.toll=site?.kind==='toll'?site.id:null;
 if(!site||site.kind==='weigh')return false;
 if(r.network&&r.deck29){r.toll=null;return false}
 const cross=tollGate49(site,prev,{x:r.x,z:-r.s},q);
 if(!cross)return false;
 r.x=cross.x;r.s=-cross.z;r.v=0;r.acc13=0;cruise=false;
 if(r.tollNotice49!==site.id){r.tollNotice49=site.id;notice(site.kind==='toll'?L('Toll stop · use the Pay toll action','टोलमा रोक्नुहोस् · टोल तिर्नुहोस्'):L('Weighbridge · use the Weigh vehicle action','तौल पुल · सवारी तौल्नुहोस्'))}
 return true
}
function tollReady49(r,site){
 if(!site||mode!=='drive'||lesson||walking||r.handling||r.failed||r.pump11||!Number.isFinite(r.v)||Math.abs(r.v)>.27||r.network&&r.deck29)return false;
 const p=tollCoord49(site,r.x,-r.s),front=tollClamp49(car().l*.5,1.25,10)+.8;
 if(site.kind==='weigh'){
  // Entire vehicle footprint must be on the marked pad, not merely the cab.
  // The lane beside it remains open to normal traffic.
  const q=car(),a=-Math.sin(r.yaw),b=-Math.cos(r.yaw);
  const longitudinal=Math.abs(a*site.dx+b*site.dz),lateral=Math.abs(a*site.dz-b*site.dx);
  return freight9()&&[q.l,q.w,longitudinal,lateral].every(Number.isFinite)&&
   Math.abs(p.along)+longitudinal*q.l*.5+lateral*q.w*.5<12.6&&
   Math.abs(p.lateral)+lateral*q.l*.5+longitudinal*q.w*.5<site.half
 }
 return Math.abs(p.along)<front+3&&Math.abs(p.lateral)<=site.half+.35
}
function tollHUD49(r){
 if(globalThis.yatraBasic63)return
 if(!r||lesson||r.failed||r.pump11||walking)return;
 const site=tollNear49(r);
 if(!site)return;
 show('routeHint',true);
 const el=$('routeHint');el.textContent=site.kind==='toll'?L('Simulation toll ahead · stop to pay','खेलको टोल · तिर्न रोक्नुहोस्'):L('Freight scale bay · pull off road and stop on plate','मालवाहक तौल केन्द्र · सडकको छेउमा पातामा रोक्नुहोस्');
 if(tollReady49(r,site)){
 show('action',true);
 $('action').textContent=site.kind==='toll'?(r.free&&state.cash<tollFee49?L('Free practice pass','अभ्यास अनुमति निःशुल्क'):L('Pay toll · NPR 50','टोल तिर्नुहोस् · रु ५०')):L('Weigh vehicle','सवारी तौल्नुहोस्')
 }
}
function tollAction49(r){
 if(!r)return false;
 const site=tollNear49(r);if(!tollReady49(r,site))return false;
 const row=acceptToll49(state,r,site,modelID(),mass13,!r.free);if(!row)return false;
 r.toll=null;r.v=0;cruise=false;
 const caption=row.kind==='weigh'?L('Scale receipt · ','तौल रसिद · ')+row.kg+' kg · '+(row.advice?L('Over rated load · advisory','भार बढी · सुझाव'):L('Within simulated rating','खेल सीमा भित्र')):row.payment==='contract'?L('Toll receipt · NPR 50 deducted at settlement','टोल रसिद · यात्रा पछि रु ५०'):row.payment==='cash'?L('Toll receipt · NPR 50 paid','टोल रसिद · रु ५० तिरियो'):L('Complimentary practice pass','अभ्यास अनुमति निःशुल्क');
 notice(caption);save();tone(670,.15,.08);updateHUD();return true
}
function tollLedger49(){
 const r=state.trip;if(!r)return main35();
 const receipts=tollReceipts49(r);
 grid(L('Toll & weight receipts','टोल र तौल रसिद'),(receipts.length?receipts.map(a=>line(tollReceiptName49(a.id),tollReceiptCopy49(a))).join(''):L('No receipts yet. Stop at a marked booth or freight scale during a journey.','रसिद छैन। टोल वा तौल केन्द्रमा रोक्नुहोस्।'))+'<p>'+L('Fictional gameplay locations, fees and vehicle ratings; not real regulations.','खेलका काल्पनिक स्थान, शुल्क र सवारी सीमा।')+'</p>',[[L('Continue shift','यात्रा जारी राख्नुहोस्'),'resume()'],[L('Back','फर्कनुहोस्'),'main35()']])
}
function tollPauseRows49(){return mode==='pause'&&state.trip&&tollReceipts49(state.trip).length?[[L('Toll and weight receipts','टोल र तौल रसिद'),'tollLedger49()']]:[]}
// A small reusable visual rig, no streaming-cell collision insertion. The
// painted plate sits flush and the marked boom uses the stop test above.
// AI traffic retains its original simulation; the gates enforce player access.
const tollArt49=new Map();
function tollBox49(g,color,x,y,z,w,h,d){
 const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshLambertMaterial({color}));
 mesh.position.set(x,y,z);g.add(mesh);return mesh
}
function tollArtBuild49(kind,wide,side=0){
 const k=kind+'-'+wide+'-'+side;if(tollArt49.has(k))return tollArt49.get(k);
 const g=new T.Group();scene.add(g);g.visible=false;
 const half=kind==='weigh'?2.38:wide?7.8:4.95,span=half*2,off=half+1.6;
 for(const s of [-1,1]){
 const x=s*off;
 tollBox49(g,0xced2c4,x,.12,0,2.75,.23,4.6);
 tollBox49(g,0x235a61,x,1.28,0,2.45,2.3,3.5);
 tollBox49(g,0xe9a940,x,2.52,0,2.75,.24,3.8);
 tollBox49(g,0x88bcc8,x-s*1.24,1.54,0,.09,.68,2.05);
 tollBox49(g,0x3c4542,s*(half+.27),2.8,0,.23,5.55,.23);
 }
 tollBox49(g,0x1f5752,0,5.6,0,span+1.1,.4,.8);
 const en=kind==='weigh'?'WEIGHBRIDGE · FREIGHT':'TOLL · SIM NPR 50',ne=kind==='weigh'?'मालवाहक तौल':'टोल · खेल';
 for(const s of [-1,1]){
 label(g,en,5.6,1.08,0,5.25,s*.48,'#234d54','#fff',s===1?0:Math.PI);
 label(g,ne,3.2,.65,0,4.46,s*.48,'#234d54','#ffdc8c',s===1?0:Math.PI)
 }
 const bars=[];
 if(kind==='weigh'){
  // Flush paved shoulder turnout links the scale to the adjacent road.
  tollBox49(g,0x687371,-side*3.5,.025,0,5.0,.055,31);
  tollBox49(g,0x454c51,0,.075,0,span-.3,.08,25.5);
  for(const s of [-1,1]){
  tollBox49(g,0xf7bc54,s*(half-.23),.13,0,.16,.06,25.8);
  tollBox49(g,0xdce2cf,0,.14,s*12.8,span-.35,.045,.23);
  }
  for(let i=-5;i<=5;i++)tollBox49(g,0x788289,0,.125,i*2.15,span-.46,.026,.052)
 }
 for(const z of kind==='weigh'?[]:[0]){
 const arm=new T.Group();g.add(arm);arm.position.set(0,1.02,z);
 for(let i=0;i<14;i++)tollBox49(arm,i%2?0xfff1da:0xb6312c,-half+(i+.5)*span/14,0,0,span/14-.012,.16,.17);
 bars.push(arm)
 }
 const o={g,bars};tollArt49.set(k,o);return o
}
function renderToll49(r){
 for(const o of tollArt49.values())o.g.visible=false;
 if(!r||lesson||mode==='menu')return;
 const site=tollNear49(r,true);if(!site)return;
 const item=tollArtBuild49(site.kind,site.legacy,site.side||0),g=item.g;
 const y=site.legacy?ground8(site.x,site.z):height(site.s);
 if(!Number.isFinite(y))return;
 g.position.set(site.x,y,site.z);g.rotation.y=Math.atan2(site.dx,site.dz);
 g.visible=true;
 const pass=tollSitePassed49(r,site.id)||site.kind==='weigh'&&!freight9();
 // Raise the visible booms after issuance; no new terrain collider can trap
 // a player or interfere with the existing road/collision systems.
 for(const b of item.bars){b.visible=!pass}
}

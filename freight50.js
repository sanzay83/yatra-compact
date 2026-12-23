// Fictional freight supply chains; all weights conserved within each contract.
// Stationary warehouse transfer: optional 3D forklift and accessible menu controls.
const supply50=[
 {name:['Medical cold chain','औषधि शीत श्रृंखला'],kind:'cold',type:2,a:7,b:121,mid:27,load:.45,pay:1.30},
 {name:['Farm to market','कृषि बजार'],kind:'cold',type:2,a:155,b:27,mid:121,load:.72,pay:1.22},
 {name:['Factory to retail','कारखाना देखि पसल'],kind:'freight',type:2,a:38,b:155,mid:27,load:.83,pay:1.26}
];
const supplyStart50=tasks48.length;tasks48.push(...supply50);
function supplyTask50(c){return Number.isInteger(c?.special48)?supply50[c.special48-supplyStart50]||null:null}
function supplyPlan50(c,j){
 const t=supply50[j-supplyStart50];if(!t)return c;
 const mid=first27+t.mid;if(!lots[mid]||mid===c.origin||mid===c.goal)return null;
 const a=quote9(c.origin,mid),b=quote9(mid,c.goal);
 if(!Number.isFinite(a.distance)||!Number.isFinite(b.distance)||a.distance<=0||b.distance<=0)return null;
 c.order=[c.origin,mid,c.goal];c.distance=a.distance+b.distance; c.gross=Math.round((a.gross+b.gross)*t.pay*.80);
 c.deadline48=Math.round(c.distance/5+160);return c;
}
function supplyState50(r){
 if(!supplyTask50(r?.contract))return null;
 let c=r.contract,f=r.freight50;
 if(!f||!Number.isInteger(f.stage)||f.stage!==c.index)f=r.freight50={stage:c.index,moved:0,front:0};
 f.moved=Math.max(0,Math.min(4,Number.isInteger(f.moved)?f.moved:0));
 return f;
}
function supplyStation50(r){return !!(r&&mode==='drive'&&!walking&&!r.handling&&!r.failed&&!r.pump11&&!r.free&&Math.abs(r.v)<.25&&r.goal===r.contract?.order[r.contract.index]&&guide8().near)}
function warehouseReady50(r){const f=supplyState50(r);return !f||f.moved===4}
function warehouseAction50(r){if(!supplyTask50(r?.contract)||warehouseReady50(r))return false;if(!supplyStation50(r))return true;
 r.hand=true;pause();warehouseMenu50();return true}
function palletMove50(r){const f=supplyState50(r);if(!f||f.moved>=4)return false;f.moved++;return true}
function warehouseMenu50(){
 const r=state.trip,f=supplyState50(r);if(mode!=='pause'||!f)return main35();
 const c=r.contract,t=supplyTask50(c),n=c.index===0?'Load pallets':c.index===c.order.length-1?'Unload pallets':'Cross-dock transfer';
 const kg=Math.round(mass13[modelID()][1]*c.payload48);
 grid(L(...t.name),line(L('Warehouse operation','गोदाम काम'),n)+line(L('Cargo weight','माल भार'),kg+' kg')+line(L('Pallet groups handled','प्यालेट समूह'),f.moved+'/4')+'<p>'+L('Use the stationary warehouse handling control. Midpoint transfer exchanges equal weight; the contracted mass does not disappear.','गोदाममा रोकिएर समान भारको सामान साट्नुहोस्।')+'</p>',
 [...(f.moved<4?[...(typeof forkStation52==='function'&&forkStation52(r)?[[L('Drive 3D forklift','फोर्कलिफ्ट चलाउनुहोस्'),'startForklift52()']]:[]),[L('Accessible pallet transfer (menu)','अर्को प्यालेट सार्नुहोस्'),'warehouseMoveUI50()']]:[]),
 [L('Resume and confirm service','यात्रामा फर्केर सेवा पक्का गर्नुहोस्'),'resume()'],[L('Back','फर्कनुहोस्'),'main35()']]);
}
function warehouseMoveUI50(){
 const r=state.trip,f=supplyState50(r);if(mode!=='pause'||!f||!r.hand||Math.abs(r.v)>.25||r.goal!==r.contract.order[r.contract.index]||tr!==r||!guide8().near)return main35();
 if(palletMove50(r))save();warehouseMenu50();
}
// Redistribution preserves gross mass and adjusts longitudinal load transfer.
function freightBias50(r){return Number.isFinite(r?.freightBias50)?Math.max(-.11,Math.min(.11,r.freightBias50)):0}
function freightMassBias50(r,dt){
 if(!r?.loaded||!freight9()||lesson||state.assist33||!Number.isFinite(r.front13)||!Number.isFinite(dt))return;
 const desired=freightBias50(r),f=Math.max(0,Math.min(1,dt*7)),prior=Number.isFinite(r.biasApplied50)?r.biasApplied50:0;
 r.biasApplied50=prior+(desired-prior)*f;
 // chassis13 computes its baseline using prior front13; blend only the
 // correction not yet reflected in its damped response.
 r.front13=Math.max(.23,Math.min(.77,r.front13+r.biasApplied50*(1-Math.exp(-9*dt))));
}
function freightScale50(r){
 if(!r?.loaded||!freight9()||r.free||r.failed||r.pump11||!r.hand||!Number.isFinite(r.v)||Math.abs(r.v)>.25||r.handling)return null;
 const site=tollNear49(r,true);
 if(!site||site.kind!=='weigh')return null;
 const receipts=tollReceipts49(r);if(!receipts.some(a=>a.id===site.id))return null;
 // Same complete-vehicle footprint test as the weighbridge, without its
 // driving-mode guard (menu is entered only after stopping on the pad).
 const p=tollCoord49(site,r.x,-r.s),q=car(),a=-Math.sin(r.yaw),b=-Math.cos(r.yaw),along=Math.abs(a*site.dx+b*site.dz),across=Math.abs(a*site.dz-b*site.dx);
 return !r.deck29&&[q.l,q.w,along,across].every(Number.isFinite)&&Math.abs(p.along)+along*q.l*.5+across*q.w*.5<12.6&&Math.abs(p.lateral)+across*q.l*.5+along*q.w*.5<site.half?site:null
}
function freightRedistribute50(r,n){if(![-.08,0,.08].includes(n))return false;r.freightBias50=n;return true}
function freightScaleMenu50(){
 const r=state.trip;if(mode!=='pause'||!freightScale50(r))return main35();
 const g=grossWeigh49(r,modelID(),mass13),b=freightBias50(r),front=Math.round((.52-.29*g.cargo/g.kg+b)*100);
 grid(L('Cargo redistribution','माल वितरण'),line(L('Gross mass (unchanged)','कुल भार'),g.kg+' kg')+line(L('Estimated front / rear share on level road','अगाडि / पछाडि भार'),front+'% / '+(100-front)+'%')+'<p>'+L('Redistribute the same load across the axles. This adjusts load balance but does not change gross mass or the existing scale receipt.','उही भारलाई धुरीमा बाँड्नुहोस्। कुल तौल बदलिँदैन।')+'</p>',[
 [L('Move load forward','माल अगाडि'),'freightRedistributeUI50(.08)'],[L('Balance load','भार मिलाउनुहोस्'),'freightRedistributeUI50(0)'],[L('Move load rearward','माल पछाडि'),'freightRedistributeUI50(-.08)'],[L('Resume','जारी राख्नुहोस्'),'resume()'],[L('Back','फर्कनुहोस्'),'main35()']]);
}
function freightRedistributeUI50(n){const r=state.trip;if(mode==='pause'&&freightScale50(r)&&freightRedistribute50(r,n))save();freightScaleMenu50()}
function freightPauseRows50(){
 const r=state.trip,rows=[];
 if(mode==='pause'){
 if(supplyTask50(r?.contract))rows.push([L('Warehouse manifest','गोदाम विवरण'),'warehouseMenu50()']);
 if(freightScale50(r))rows.push([L('Redistribute cargo at scale','तौल केन्द्रमा भार मिलाउनुहोस्'),'freightScaleMenu50()']);
 }
 return rows;
}
const baseSpecialQuote50=specialQuote48;
specialQuote48=function(j){const c=baseSpecialQuote50(j);return c?supplyPlan50(c,j):c}

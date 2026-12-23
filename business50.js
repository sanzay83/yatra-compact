// Offline transport-market simulation. Permits, companies, staff and money are fictional.
const markets50=[['Kathmandu Valley',0,0,1],['Pokhara',1,900,1.25],['Chitwan',2,650,1.18],['Bardibas',8,800,1.22]];
const rivals50=['Himalaya Transit','Valley Express','Terai Logistics'];
const roles50=[['Mechanic',1300,45],['Conductor',950,35],['Dispatcher',1500,55]];
const finite50=(x,d=0)=>Number.isFinite(x)?x:d;
const bound50=(x,a,b)=>Math.max(a,Math.min(b,finite50(x,a)));
const integer50=(x,a,b)=>Number.isSafeInteger(x)&&x>=a&&x<=b;
const day50=(s,r)=>Math.max(0,Math.floor(typeof businessAge46==='function'?businessAge46(s,r)/24:finite50(s.businessAge46)/24));
function validBusiness50(s){
 const b=s.business50;if(b==null)return true;
 if(!b||typeof b!=='object'||Array.isArray(b))return false;
 const arrays=[['permits',4,x=>integer50(x,0,10000000)],['crew',3,x=>typeof x==='boolean'],['rivals',3,x=>x&&integer50(x.fleet,1,24)&&integer50(x.rep,0,100)&&integer50(x.jobs,0,10000000)],['months',12,x=>x&&integer50(x.month,0,1000000)&&['income','fuel','wages','reserve','charges','net','jobs'].every(k=>Number.isSafeInteger(x[k])&&Math.abs(x[k])<1e12)]];
 for(const [k,n,check] of arrays)if(!Array.isArray(b[k])||b[k].length>n||!b[k].every(check)||(k!=='months'&&b[k].length!==n))return false;
 if(!integer50(b.last,0,10000000)||!integer50(b.hiring,0,1e10)||!integer50(b.permitSpend,0,1e10)||!integer50(b.serviceSpend,0,1e10))return false;
 return (s.owned||[]).every(v=>!v||((v.market50==null||integer50(v.market50,0,3))&&(v.service50==null||integer50(v.service50,0,1000000000))));
}
function book50(s){
 if(!s.business50||!validBusiness50(s)){
  s.business50={permits:[0,0,0,0],crew:[false,false,false],rivals:[{fleet:3,rep:65,jobs:0},{fleet:4,rep:58,jobs:0},{fleet:2,rep:70,jobs:0}],months:[],last:0,hiring:0,permitSpend:0,serviceSpend:0};
  for(const v of s.owned||[])if(v){delete v.market50;delete v.service50;}
 }
 return s.business50;
}
function monthly50(s,r){
 const b=book50(s),month=Math.floor(day50(s,r)/30);
 let row=b.months.find(x=>x.month===month);
 if(!row){row={month,income:0,fuel:0,wages:0,reserve:0,charges:0,net:0,jobs:0};b.months.unshift(row);b.months.sort((a,b)=>b.month-a.month);b.months.length=Math.min(12,b.months.length);}
 return row;
}
function validPermit50(s,i,r){return i===0||((s.business50?.permits?.[i]||0)>day50(s,r))}
function permit50(s,i){if(!s.firm||s.trip||!integer50(i,1,markets50.length-1)||validPermit50(s,i)||finite50(s.cash)<markets50[i][2])return false;
 const b=book50(s),fee=markets50[i][2];b.permits[i]=day50(s)+30;s.cash-=fee;b.permitSpend+=fee;const m=monthly50(s);m.charges+=fee;m.net-=fee;return true}
function crew50(s,i){if(!s.firm||s.trip||!integer50(i,0,roles50.length-1))return false;
 const b=book50(s),fee=roles50[i][1];if(b.crew[i]||finite50(s.cash)<fee)return false;
 b.crew[i]=true;s.cash-=fee;b.hiring+=fee;const m=monthly50(s);m.charges+=fee;m.net-=fee;return true}
function assignMarket50(s,id,i){const v=s.owned?.[id];if(!s.firm||s.trip||!v?.driver||!integer50(i,0,3)||!validPermit50(s,i))return false;v.market50=i;return true}
function serviceDue50(v){return v.service50!=null&&finite50(v.meters)>=v.service50}
function scheduleService50(s,id){const v=s.owned?.[id];if(!s.firm||s.trip||!v)return false;v.service50=Math.min(1000000000,Math.round(finite50(v.meters))+15000);return true}
function inspection50(s,id){const v=s.owned?.[id];if(!s.firm||s.trip||!v||!serviceDue50(v))return false;const b=book50(s),fee=(b.crew[0]?130:210)+Math.round(Math.max(0,100-finite50(v.condition32,100))*9);
 if(s.cash<fee)return false;s.cash-=fee;v.condition32=100;v.service50=Math.round(finite50(v.meters))+15000;b.serviceSpend+=fee;const m=monthly50(s);m.charges+=fee;m.net-=fee;return true}
function staffReady50(s,v,r){return validPermit50(s,v.market50||0,r)&&!serviceDue50(v)}
function staffMarket50(s,id,v,type,quote){
 const b=s.business50;if(!b||!validBusiness50(s))return quote;
 const market=markets50[v.market50||0]||markets50[0],rival=b.rivals[(v.market50||0)%3],ratings=bound50(s.companyRep45??50,0,100);
 const share=bound50(1+(ratings-rival.rep)*.002-rival.fleet*.005,.82,1.15);
 const crew=b.crew;const gross=Math.round(quote.gross*market[3]*share*(1+(crew[2]?.045:0)+(crew[1]&&type!==2?.045:0)));
 const fuel=Math.round(quote.fuel*(market[0]===markets50[0][0]?1:1.12));
 const reserve=Math.max(0,quote.reserve-(crew[0]?Math.min(quote.reserve,15):0));
 const wages=quote.wages+(crew[0]?45:0)+(crew[1]&&type!==2?35:0)+(crew[2]?55:0);
 const margin=gross-fuel-wages-reserve,loan=Math.min(Math.max(0,finite50(v.due)),Math.max(0,Math.floor(margin*.25)));
 return {...quote,gross,fuel,wages,reserve,loan,net:margin-loan,wear:quote.wear*(crew[0]?.85:1),market:market[0]};
}
function settleBusiness50(s,r,d){
 if(!s.firm||!r||r.free||!(r.gross>0))return 0;
 const b=book50(s),seq=Math.floor(finite50(s.done))+1;if(b.last>=seq)return 0;b.last=seq;
 for(let j=0;j<3;j++){const x=b.rivals[j];x.jobs+=x.fleet;const pulse=(seq+j*3)%7;x.rep=bound50(x.rep+(pulse===0?-3:pulse===3?2:0),0,100);if(seq%(7+j*2)===0)x.fleet=Math.min(24,x.fleet+1);}
 const f=d.fleet38||{},m=monthly50(s,r);m.income+=finite50(f.gross);m.fuel+=finite50(f.fuel);m.wages+=finite50(f.wages);m.reserve+=finite50(f.reserve);m.charges+=finite50(f.loan);m.net+=finite50(f.net);m.jobs+=finite50(f.jobs);
 // Existing fleet wages already included. Only fixed dispatcher payroll when active and no dispatched vehicles.
 const fee=b.crew[2]&&!f.jobs?roles50[2][2]:0;
 m.wages+=fee;m.net-=fee;if(fee){d.extra=finite50(d.extra)-fee;d.businessFee50=fee}
 return -fee;
}
function businessMenu50(){
 const b=book50(state),summary=line('Market reputation',Math.round(state.companyRep45??50)+'/100')+b.rivals.map((x,i)=>line(rivals50[i],x.fleet+' vehicles · '+x.rep+'/100 · '+x.jobs+' jobs')).join('')+'<p>Offline rival companies grow as paid shifts finish. Their reputation and fleets compete with your dispatched services.</p>';
 grid('Transport empire',summary,[[L('Dispatch map','सवारी नक्सा'),'dispatchMap50()'],[L('Regional permits','क्षेत्र अनुमति'),'permitMenu50()'],[L('Recruit staff','कर्मचारी भर्ती'),'crewMenu50()'],[L('Monthly fleet accounts','मासिक हिसाब'),'report50()'],[L('Vehicle inspections','सवारी निरीक्षण'),'inspectionMenu50()'],[L('Back','फर्कनुहोस्'),'company38()']]);
}
function permitMenu50(){const b=book50(state);grid('Regional permits','<p>Optional regional dispatch is available for 30 simulated days. Local work remains available. Existing player routes are unrestricted.</p>'+markets50.map((x,i)=>line(x[0],i===0?'Included':validPermit50(state,i)?(b.permits[i]-day50(state))+' days left':'Not active')).join(''),[...markets50.flatMap((x,i)=>state.firm&&!state.trip&&i&&!validPermit50(state,i)?[[x[0]+' · '+money(x[2]),'buyPermit50('+i+')']]:[]),['Back','businessMenu50()']]);}
function buyPermit50(i){if(mode==='menu'&&permit50(state,i))save();permitMenu50()}
function crewMenu50(){const b=book50(state);grid('Recruit staff','<p>One-time hire fees. Wages included in simulated staff jobs; mechanic cuts wear, conductor improves passenger fares, dispatcher improves gross and is paid standby on a shift with no staff jobs.</p>'+roles50.map((x,i)=>line(x[0],(b.crew[i]?'Employed':money(x[1]))+' · '+money(x[2])+'/shift')).join(''),[...roles50.flatMap((r,i)=>state.firm&&!state.trip&&!b.crew[i]?[[r[0]+' · '+money(r[1]),'hireCrew50('+i+')']]:[]),['Back','businessMenu50()']]);}
function hireCrew50(i){if(mode==='menu'&&crew50(state,i))save();crewMenu50()}
function dispatchMap50(){const b=book50(state),fleet=state.owned.flatMap((v,i)=>v?.driver?[i]:[]);grid('Fleet dispatch map','<div style="background:#17252a;border:1px solid #4b727d;padding:12px"><svg viewBox="0 0 300 120" style="width:100%;color:#e2dfc9"><path d="M135 63L36 28M135 63L80 100M135 63L244 89" fill="none" stroke="#70c9ae" stroke-width="3"/>'+[[135,63],[36,28],[80,100],[244,89]].map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="8" fill="#f8b951"/><text x="'+x+'" y="'+(y-12)+'" fill="currentColor" text-anchor="middle" font-size="10">'+markets50[i][0]+'</text><text x="'+x+'" y="'+(y+4)+'" fill="#000" text-anchor="middle" font-size="10">'+fleet.filter(j=>(state.owned[j].market50||0)===i).length+'</text>').join('')+'</svg></div><p>Strategic map, not live GPS. Drivers complete one simulated job per eligible paid shift.</p>'+fleet.map(i=>line(modelName(i),markets50[state.owned[i].market50||0][0]+(staffReady50(state,state.owned[i])?'':' · held'))).join(''),[...fleet.map(i=>[modelName(i),'chooseMarket50('+i+')']),['Back','businessMenu50()']]);}
function chooseMarket50(i){if(!state.owned[i]?.driver)return dispatchMap50();grid(modelName(i),'Assign regional contract',[...markets50.flatMap((r,j)=>validPermit50(state,j)?[[r[0],'setMarket50('+i+','+j+')']]:[]),['Back','dispatchMap50()']]);}
function setMarket50(i,j){if(mode==='menu'&&assignMarket50(state,i,j))save();dispatchMap50()}
function inspectionMenu50(){grid('Vehicle inspections','<p>Schedule optional service every 15 simulated km. Overdue staff vehicles wait until inspected. Inspecting restores mechanical condition.</p>'+state.owned.flatMap((v,i)=>v?[line(modelName(i),v.service50==null?'Not scheduled':serviceDue50(v)?'Due':((v.service50-v.meters)/1000).toFixed(1)+' km remaining')]:[]).join(''),[...state.owned.flatMap((v,i)=>v&&!state.trip&&state.firm&&(v.service50==null||serviceDue50(v))?[[modelName(i)+(v.service50==null?' · Schedule':' · Inspect'),'serviceAction50('+i+')']]:[]),['Back','businessMenu50()']]);}
function serviceAction50(i){if(mode==='menu'&&(state.owned[i]?.service50==null?scheduleService50(state,i):inspection50(state,i)))save();inspectionMenu50()}
function report50(){const b=book50(state);grid('Monthly fleet accounts','<p>30 simulated days per month. Fleet jobs and the new empire expenses are included; personal driving income remains in the existing ledger.</p>'+b.months.map(m=>'<h3>Month '+(m.month+1)+'</h3>'+line('Jobs',m.jobs)+line('Gross',money(m.income))+line('Fuel',money(-m.fuel))+line('Wages',money(-m.wages))+line('Maintenance reserves',money(-m.reserve))+line('Loans & new costs',money(-m.charges))+line('Fleet net',money(m.net))).join(''),[['Back','businessMenu50()']]);}

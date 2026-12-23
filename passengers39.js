// Stable seat numbers and per-rider reactions. Persisted using the existing
// trip save; legacy seats/manifest data is migrated only when needed.
function seatCapacity39(){return Math.max(0,Math.min(64,Math.floor(car().load||0)))}
function passengerCount39(r){
 if(!r||freight9())return 0;
 const n=r.contract?.line28?r.pass28?.length??r.onboard28:r.contract?.count??r.onboard24;
 return Math.min(seatCapacity39(),Math.max(0,Math.floor(n??car().load)));
}
function pickSeat39(cap,used,seed,coach){
 const cols=coach?4:3,wantsWindow=seed%5!==0;
 let best=-1,value=Infinity;
 for(let i=0;i<cap;i++){
  if(used.has(i))continue;
  const c=i%cols,window=c===0||c===cols-1;
  const rank=(window===wantsWindow?0:1)*5+Math.floor(i/cols)*.85+((seed*19+i*17)%23)*.09;
  if(rank<value){best=i;value=rank;}
 }
 return best;
}
function nextSeat39(r,used,to,stop,previous=null){
 const seq=r.seatSerial39=(r.seatSerial39||0)+1;
 const seed=seq+Math.abs((state.done||0)*11+(modelID()||0)*3);
 const profile=typeof riderProfile48==='function'?riderProfile48(seed):null;
 return {...(profile?{mood48:previous?.mood48??profile.mood48,bag48:previous?.bag48??profile.bag48}:{}),seat39:pickSeat39(seatCapacity39(),used,seed,state.k===1),seq39:seq,to39:to,stop,
  score:Number.isFinite(previous?.score)?Math.max(0,Math.min(100,previous.score)):100,
  limit:Number.isFinite(previous?.limit)?Math.max(2.35,Math.min(5.2,previous.limit)):profile?profile.limit48:2.6+(seed*17%23)/10};
}
function boardSeats39(r,localStop){
 if(!r||freight9()||r.free)return;
 const c=r.contract,old=Array.isArray(r.seats15)?r.seats15:[],cap=seatCapacity39();
 const n=passengerCount39(r),wanted=c?.line28?(Array.isArray(r.pass28)?r.pass28.slice(0,n):Array(n).fill(c.index+1)):c?.dynamic48&&Array.isArray(r.riderLegs48)?r.riderLegs48.slice(0,n):Array(n).fill(c?.index??null);
 const available=old.filter(p=>p&&typeof p==='object').slice(0,cap),used=new Set();
 const seats=[];let newCount45=0;
 for(let i=0;i<wanted.length;i++){
  const to=wanted[i],dest=c?.line28||c?.dynamic48?c.order[to]??r.goal:localStop??r.goal;
  const j=available.findIndex(p=>p.to39===to);
  const p=j<0?null:available.splice(j,1)[0];
  const keep=p&&Number.isInteger(p.seat39)&&p.seat39>=0&&p.seat39<cap&&!used.has(p.seat39);
  const row=keep?p:nextSeat39(r,used,to,dest,p??(old[i]?.seat39==null?old[i]:null));
  if(!keep)newCount45++;used.add(row.seat39);seats.push(row);
 }
 r.seats15=seats;
 if(typeof passengerBoardFlow45==='function')passengerBoardFlow45(r,newCount45);
 r.request15=false;
}
function arriveSeats39(r,finish=false){
 if(!r?.seats15?.length)return;
 const c=r.contract;
 const keep=!finish&&(c?.line28||c?.dynamic48)?r.seats15.filter(p=>Number.isInteger(p.to39)&&p.to39>c.index):[];
 const leaving=r.seats15.filter(p=>!keep.includes(p));
 if(leaving.length){
  if(typeof passengerLeaveFlow45==='function')passengerLeaveFlow45(r,leaving);
  const avg=leaving.reduce((sum,p)=>sum+(Number.isFinite(p.score)?p.score:100),0)/leaving.length;
  r.comfort=Math.min(r.comfort??100,Math.round(avg));
 }
 r.seats15=keep;r.request15=false;
}
function servicePlan39(r,c=r.contract){
 if(!r||freight9()||r.free||lesson)return {board:0,leave:0};
 const occupied=r.loaded?passengerCount39(r):0;
 if(!c){
  const here=target(),finish=here>=endpoint();
  return {index:r.stage||0,leave:occupied,board:finish?0:demand24(here,(r.stage||0)+1,r)};
 }
 const end=c.index===c.order.length-1;
 const leave=end?occupied:c.dynamic48?(r.seats15||[]).filter(p=>p.to39===c.index).length:c.line28?(r.pass28||[]).filter(j=>j===c.index).length:occupied;
 return {index:c.index,leave,board:end?0:c.dynamic48?c.dynamic48[c.index]?.length||0:c.line28?lineBoardForecast39(r,c):passengerCount39(r)};
}
function beginBoarding39(r){r.serviceQueue39=servicePlan39(r)}
function queueCount39(r,index){
 if(freight9()||lesson)return 0;
 if(r?.contract&&index===r.goal){
  const p=r.handling&&r.serviceQueue39?r.serviceQueue39:servicePlan39(r);
  return p.board;
 }
 return phaseSchedule39(scheduleHour39(r)).queue;
}
function boardActor39(j,size,h,duration){
 // A bounded foreground sample walks through one doorway. Alighting completes
 // before anyone boards at mixed stops; no overlapping actors, no added delay.
 const f=Math.max(0,Math.min(1,1-h/duration)),out=Math.min(4,size.leave),inN=Math.min(4,size.board);
 const split=out&&inN?.43:out?1:0;
 const leaving=split>0&&f<split,slots=leaving?out:inN;
 if(j>=slots||h<=0)return null;
 const t=leaving?f/split:(f-split)/Math.max(.01,1-split);
 const p=Math.max(0,Math.min(1,(t-j*.12)/.62));
 if(p>=1||leaving&&p<=0)return null;
 return {leaving,a:leaving?1-p:p};
}
const visibleSeats39=new WeakMap();
function renderSeated39(r,group,t){
 if(!group)return;
 if(r?.loaded&&!freight9()&&!r.free&&(!Array.isArray(r.seats15)||r.seats15.length&&r.seats15[0]?.seat39==null))boardSeats39(r);
 group.visible=!!r?.loaded&&!freight9();
 if(!group.visible)return;
 const a=Array.isArray(r.seats15)?r.seats15:null;
 let occupied=a&&visibleSeats39.get(a);
 if(a&&!occupied){occupied=new Set(a.map(s=>s.seat39));visibleSeats39.set(a,occupied)}
 const count=a?.length?0:passengerCount39(r);
 const sway=Math.max(-1,Math.min(1,(r.yawRate||0)*Math.abs(r.v||0)*.18));
 const brace=r.reactUntil39>(r.clock||0)?Math.min(1,(r.reactUntil39-r.clock)*.9):0;
 for(let j=0;j<group.children.length;j++){
  const p=group.children[j];
  p.visible=a?.length?occupied.has(j):j<count;
  if(p.visible){
   p.position.x=.036*sway;
   p.position.z=.052*brace;
   p.position.y=-.038*brace+Math.sin(t*.002+j)*.005;
  }
 }
}
function passengerTick39(r,dt){
 if(!r?.loaded||r.free||freight9()||lesson||!(dt>0))return;
 const speed=Math.abs(r.v||0),brake=Math.max(0,-(r.acc13||0)),turn=Math.abs((r.yawRate||(r.steer||0)*speed*.044)*speed),hit=(r.cool||0)>.2;
 if((r.clock||0)<(r.reactNext39||0)||!hit&&speed<2.5||!hit&&brake<4.7&&turn<4.45)return;
 r.reactUntil39=(r.clock||0)+1.3;r.reactNext39=(r.clock||0)+12;
 if(warning>0)return;
 notice(hit?L('Passengers startled','यात्रुहरू झस्किए'):brake>=turn?L('Passengers braced · brake gently','यात्रु सम्हालिँदै छन् · बिस्तारै ब्रेक गर्नुहोस्'):L('Passengers are swaying · slow for bends','यात्रु हल्लिँदै छन् · मोडमा गति घटाउनुहोस्'));
}

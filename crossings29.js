// Free-drive entry points on the approach lanes, far enough back to see the whole ramp.
function crossings29(){
 if(state.trip&&(!state.trip.network||state.trip.contract))return launch8()
 grid(L('Ring Road crossings','चक्रपथका मार्ग'),L('Free drive starts on the approach. Stay on the main lanes to go through. Side roads lead to the surface junction.','मुख्य लेनबाट सिधा जानुहोस्। छेउको बाटो चोकतिर जान्छ।'),[
 [L('Kalanki underpass → Balkhu','कलंकी अन्डरपास → बल्खु'),'approach29(1,1)'],
 [L('Kalanki underpass → Bafal','कलंकी अन्डरपास → बाफल'),'approach29(1,-1)'],
 [L('Gwarko flyover → Satdobato','ग्वार्को फ्लाइओभर → सातदोबाटो'),'approach29(2,1)'],
 [L('Gwarko flyover → Balkumari','ग्वार्को फ्लाइओभर → बालकुमारी'),'approach29(2,-1)'],
 [L('Kalanki surface → Kalanki Mandir','कलंकी चोक → कलंकी मन्दिर'),'approach29(1,0)'],
 [L('Gwarko surface → Lamatar','ग्वार्को चोक → लामाटार'),'approach29(2,0)'],
 [L('Back','फर्कनुहोस्'),'valleyMenu27()']])
}
function approach29(id,dir){
 let prev=state.trip
 if(prev&&(!prev.network||prev.contract))return launch8()
 const d=decks29[id],stop=dir>0?(id===1?25:21):dir<0?(id===1?1:19):id===1?181:141
 let e=dir<0?d.edges[d.edges.length-1]:d.edges[0],sign=dir,goal=first27+stop
 if(!dir){
 const center=lots[first27+(id===1?0:20)].id
 const [nbr,inbound]=paths8[center].filter(([j,r])=>r.rank>=3&&!r.deck29).sort((a,b)=>junctions[a[0]][0]-junctions[b[0]][0])[0]
 e=inbound;sign=e.a===nbr?1:-1
 goal=lots.findIndex(v=>v.en===(id===1?'Kalanki Mandir':'Lamatar'))
 if(goal<0)goal=first27+(id===1?181:141)
 }
 const inset=Math.min(16,e.l*.38),s=sign===1?inset:e.l-inset,k=sign*(e.narrow?1.9:2.32)
 if(!state.trip&&!canDrive41())return vehicle35(modelID());
 state.trip={network:true,osm28:true,layers29:true,deck29:dir?id:0,free:true,owner:!!owned()?.active,loaded:false,x:e.x+s*e.dx+k*e.dz,s:-(e.z+s*e.dz-k*e.dx),yaw:e.angle+(sign>0?pi:0),goal,visited:{...prev?.visited},fuel:prev?.fuel??100,slides:[],gross:0,ring27:0,closed:-1}
 start();notice((id===1?'Kalanki':'Gwarko')+' → '+stopName(goal))
}
function migrate29(r){
 if(!r.prior29||r.x<1070)return
 delete r.prior29
 const x=r.x,z=-r.s,b=atDeck29(x,z)
 if(b){
 const p=project29(b,x,z),s=-(p.e.dx*sin(r.yaw)+p.e.dz*cos(r.yaw))
 if(p.d<18&&abs(s)>.84&&abs(p.s)<(b.n===1?120:305)){
  const side=s>0?2.75:-2.75
  r.x=p.e.x+p.e.dx*p.t+p.e.dz*side;r.s=-(p.e.z+p.e.dz*p.t-p.e.dx*side)
  r.yaw=p.e.angle+(s>0?pi:0);r.v=0;r.deck29=b.n;return
 }
 }
 const near=lots.find(l=>l.area&&dist8(x,z,l.x,l.z)<16)
 if(near){r.x=near.x;r.s=-near.z;r.yaw=near.yaw27;r.v=0;return}
 const p=nearest28(x,z,0)
 if(p.d>p.e.w+.8){
 const s=-sin(r.yaw)*p.e.dx-cos(r.yaw)*p.e.dz>0?1:-1
 r.x=p.u+s*2*p.e.dz;r.s=-(p.v-s*2*p.e.dx);r.yaw=p.e.angle+(s>0?pi:0);r.v=0
 }
}

const legacy28=[[2800, 500], [2700, 300], [2700, 100], [2700, -200], [2800, -500], [2900, -700], [3100, -900], [3300, -1000], [3500, -1000], [3700, -1000], [3900, -1000], [4100, -900], [4300, -800], [4500, -600], [4600, -400], [4700, -200], [4700, 0], [4700, 200], [4700, 400], [4600, 600], [4500, 800], [4300, 1000], [4100, 1000], [3900, 1000], [3700, 900], [3400, 800], [3100, 700], [3700, 0], [3700, 200], [3700, 400], [3500, 400], [3300, 400], [3100, 500], [2900, 100], [3100, 100], [3300, 100], [3500, 100], [3500, -100], [3500, -300], [3300, -400], [3300, -600], [3100, -300], [3300, -100], [3700, -200], [3700, -400], [3800, -600], [3900, -800], [4000, -600], [4100, -400], [3900, -200], [3900, 0], [4100, 0], [4100, -200], [4300, -200], [4300, -400], [4400, 0], [4500, 200], [4300, 200], [4100, 200], [3900, 200], [3900, 400], [4100, 400], [4300, 400], [4500, 400], [4300, -600], [3500, -700], [3200, -1200], [3000, -1400], [3200, -1700], [2700, -1200], [2600, -900], [2400, -700], [2300, -200], [2300, 100], [3400, -1300], [3500, -1700], [3700, -1400], [3900, -1200], [4000, -1400], [4100, -1700], [4100, -2000], [4300, -1300], [4400, -1100], [4600, -900], [4700, -700], [4900, -700], [5100, -700], [5200, -1000], [5300, -1300], [5600, -1600], [5400, -700], [5700, -800], [6000, -900], [6300, -1000], [6700, -1100], [7100, -1400], [5100, -400], [5500, -300], [5200, 0], [4900, 100], [4800, -400], [2500, 500], [2200, 500], [1900, 500], [1600, 500], [1300, 400], [1700, 800], [2300, 800], [2800, 900], [3100, 900], [2700, 1200], [2400, 1200], [3100, 1300], [3100, 1600], [3000, 2000], [3000, 2300], [3900, 600], [3900, 800], [3700, 700], [4100, 800], [4200, 600], [4300, 800], [4400, 600], [4100, 1200], [3800, 1200], [3700, 1500], [3500, 1700], [3700, 1900], [3900, 2200], [4300, 1300], [4300, 1600], [4300, 1900], [4300, 2300], [4600, 1300], [4600, 1100], [4800, 1400], [5000, 1700], [5200, 2000], [4800, 800], [5100, 900], [5400, 1100], [5700, 1300], [5000, 400], [5200, 400], [5400, 400], [5600, 400], [5800, 400], [6000, 400], [6300, 500], [6600, 500], [6900, 500], [5300, 700], [5600, 100], [5900, 0], [6100, 200], [6300, 200], [6500, 200], [6700, 100], [6300, -400], [6700, -300], [7100, -500], [7600, -700], [7000, 100], [6300, 800], [6600, 900], [6000, 900], [5700, 800], [4900, 400], [3800, 100], [3800, 200], [3600, 200], [3600, -300], [3800, -400], [4000, -300], [4200, -300], [4400, -400], [4500, -300], [4600, -100], [3300, -800], [3500, -500], [3200, 300], [2900, 300], [3000, -100], [2600, 600], [2600, 1500], [3100, 1800], [3300, -2000], [3900, -1600], [4800, -800], [5300, -100], [4000, 700], [4200, 700], [4500, 700], [4200, 900], [3600, 1200], [4400, 2200], [5100, 1500], [5700, 200], [6100, 400], [6800, 700]]
const norm27=s=>s.toLowerCase().replace(/[\s.\-_]/g,'')
function match27(l,s){
 return norm27([l.en,l.np,l.alias||'',...(districts27[l.area]||[]),l.num<27?'Ring Road चक्रपथ':'',heritage27.includes(l.num)?'Heritage सम्पदा':''].join(' ')).includes(norm27(s))
}
function valleyMenu27(){
 if(globalThis.yatraBasic63)return mapBasic63()
 const active=state.trip
 if(active){if(!worldEligible46(active))return busy32();return openWorldMenu46()}
 const rows=[[L('Choose start & destination','सुरु र गन्तव्य छान्नुहोस्'),'pick27()'],[L('Ring Road · 27 stops','चक्रपथ · २७ बिसौनी'),'go27(0,1,true)']]
 for(const [a,b] of [[27,155],[7,15],[121,137],[85,94],[108,115],[155,161],[38,79],[36,120]])rows.push([stopName(first27+a)+' → '+stopName(first27+b),'go27('+a+','+b+')'])
 rows.push([L('Back','फर्कनुहोस्'),'hub10()'])
 rows.splice(1,0,[L('Ring Road crossings','चक्रपथका मार्ग'),'crossings29()'],[L('Airport transfers','विमानस्थल ट्याक्सी'),'airport28()'],[L('Valley bus lines','उपत्यका बस सेवा'),'busMenu28()'],[L('Landmark drives','सम्पदा यात्रा'),'sights28()'],[L('Map credits','नक्सा स्रोत'),'credits28()'])
 rows.unshift([L('Valley itineraries','उपत्यका भ्रमण'),'openWorldMenu46()'])
 rows.splice(1,0,[L('Map length','नक्साको दूरी')+' · '+scaleName31(),'scaleMenu30()'])
 if(typeof corridorMenu44==='function')rows.splice(2,0,[L('Named road corridors','मुख्य सडक मार्ग'),'corridorMenu44()'])
 grid(L('Kathmandu Valley','काठमाडौं उपत्यका'),(scaleName31()+' · ')+L('620 destinations · © OpenStreetMap contributors<br>Choose a drive. Starting here moves your free drive and keeps check-ins.','६२० गन्तव्य · © OpenStreetMap contributors<br>स्थान बदल्दा पुरानो दर्ता सुरक्षित रहन्छ।'),rows)
}
function pick27(origin=-1,area=''){
 if(state.trip)return worldEligible46(state.trip)?pickWorld46(false,area):busy32()
 const choices=lots.slice(first27).map((l,i)=>[l,i]).filter(([l,i])=>i!==origin&&(!area||l.area===area)).sort(([a],[b])=>a.en.localeCompare(b.en))
 const sel='<select style="max-width:45%;padding:7px" id="area27">'+['','K','L','B','V'].map(k=>'<option value="'+k+'" '+(area===k?'selected':'')+'>'+(k?L(...districts27[k]):L('All districts','सबै जिल्ला'))+'</option>').join('')+'</select>'
 grid(origin<0?L('Start from','सुरु'):stopName(origin+first27)+' →',sel+' <input id="look27" style="max-width:50%;padding:7px" placeholder="Search / खोज" autocomplete="off">'+pickerBar43('stop43'),[[L('Back','फर्कनुहोस्'),origin<0?'valleyMenu27()':'pick27()']])
 $('area27').onchange=e=>pick27(origin,e.target.value)
 bindPicker43('stop43',$('look27'),choices,([l],q)=>match27(l,q),([,i])=>stopName(first27+i),([,i])=>origin<0?pick27(i):plan27(origin,i))
}
function plan27(a,b){
 const A=a+first27,B=b+first27,p=path27(...junctions[lots[A].id],lots[B].id)
 const rows=[[L('Free drive','स्वतन्त्र यात्रा'),'go27('+a+','+b+')']]
 if(!state.trip&&!reserved24(modelID()))rows.push([L('Take job','काम लिनुहोस्')+' · '+money(quote9(A,B).gross),'accept9('+A+','+B+')'])
 if(!state.trip&&taxi22(modelID()))rows.push([L('Local ride requests','स्थानीय अनुरोध'),'rides21(false,'+A+')'])
 rows.push([L('Change destination','गन्तव्य बदल्नुहोस्'),'pick27('+a+')'])
 grid(stopName(A)+' → '+stopName(B),(p.distance/1000).toFixed(2)+' km · '+L('Game roads','खेलको दूरी')+'<canvas id="preview27" width="840" height="294" style="display:block;width:100%;max-height:27vh;object-fit:contain;margin:6px 0"></canvas>'+p.seq.filter(n=>lotAt28.has(n)).map(n=>stopName(lotAt28.get(n))).join(' › '),rows)
 preview27(p.seq)
}
function go27(a,b,ring=false,corridor=0,itinerary=null){
 if(!state.trip&&!canDrive41())return vehicle35(modelID());
 if(state.trip){
  if(!worldEligible46(state.trip))return busy32()
  const stops=itinerary||(ring?[...Array.from({length:27},(_,i)=>first27+i),first27]:[first27+b])
  if(!retargetWorld46(stops,ring?39:corridor))openWorldMenu46()
  return
 }
 let v=lots[a+first27],prev=state.trip
 state.trip={osm28:true,network:true,free:true,owner:!globalThis.yatraBasic63&&!!owned()?.active,loaded:false,s:-v.z,x:v.x,yaw:v.yaw27,goal:first27+b,visited:{...prev?.visited,[a+first27]:true},fuel:prev?.fuel??100,slides:[],gross:0,ring27:ring?1:0,closed:-1,...([34,39,41].includes(corridor)?{corridor44:corridor}:{})}
 if(itinerary)assignWorldPlan46(state.trip,itinerary,corridor)
 start();notice(v.en+' → '+stopName(tr.goal))
}
function check27(){
 if(!tr.ring27)return false
 if(tr.ring27===27){tr.ring27=0;tr.laps27=(tr.laps27||0)+1;save();notice(L('Ring Road complete','चक्रपथ पूरा'));return true}
 tr.ring27++;tr.goal=first27+tr.ring27%27;save()
 notice(tr.ring27+'/27 · '+stopName(tr.goal));return true
}
function preview27(path){
 const el=$('preview27'),c=el.getContext('2d'),ps=path.map(i=>junctions[i]),xs=ps.map(p=>p[0]),zs=ps.map(p=>p[1])
 const mid=v=>(Math.min(...v)+Math.max(...v))/2,span=v=>Math.max(...v)-Math.min(...v)
 const s=min(690/max(650,span(xs)),205/max(360,span(zs))),X=x=>420+(x-mid(xs))*s,Z=z=>147+(z-mid(zs))*s
 c.fillStyle='#102e36';c.fillRect(0,0,840,294);c.lineCap='round'
 function line(a,b,color,w){
 c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(X(a[0]),Z(a[1]));c.lineTo(X(b[0]),Z(b[1]));c.stroke()
 }
 const groups=[[],[],[]]
 for(let j=oldRoads27;j<roads.length;j++){
  const e=roads[j];if(e.retired61||s<=.08&&e.rank<2)continue
  const a=junctions[e.a],b=junctions[e.b],ax=X(a[0]),az=Z(a[1]),bx=X(b[0]),bz=Z(b[1])
  if(Math.max(ax,bx)<-8||Math.min(ax,bx)>848||Math.max(az,bz)<-8||Math.min(az,bz)>302)continue
  groups[e.ring27?2:e.rank>=3?1:0].push([ax,az,bx,bz])
 }
 groups.forEach((g,i)=>{if(!g.length)return;c.beginPath();c.lineWidth=[2,3,5][i];c.strokeStyle=['#46656b','#779396','#39a998'][i];for(const [ax,az,bx,bz]of g){c.moveTo(ax,az);c.lineTo(bx,bz)}c.stroke()})
 ps.slice(1).forEach((q,j)=>line(ps[j],q,'#ffd062',7))
 for(let j=0;j<ps.length;j++){
 let [x,z]=ps[j],end=j===ps.length-1;if(j&&!end&&!lotAt28.has(path[j]))continue
 c.fillStyle=end?'#ffd062':'#ecffff';c.beginPath();c.arc(X(x),Z(z),!j||end?10:4,0,2*pi);c.fill()
 }
 c.font='bold 22px sans-serif';c.fillStyle='#fff';c.fillText('↑ N',15,29)
 c.fillStyle='#ecffff';c.fillText('A',X(xs[0])-23,Z(zs[0])-9)
 c.fillStyle='#ffd062';c.fillText('B',X(xs[xs.length-1])+11,Z(zs[zs.length-1])-9)
}

// East is +x, south is +z. Coordinates in metres, shared by GPS and rendering.
const junctions=[
 [-650,-470],[-315,-470],[0,-470],[320,-470],[680,-470],
 [-650,0],[-315,0],[0,0],[320,0],[680,0],
 [-650,430],[-315,430],[0,430],[320,430],[680,430],
 [-315,250],[115,250],[115,430],[-495,-470],[-495,0],
 [530,-330],[430,-210],[565,-90],[470,0],[520,430],
 [0,250],[0,-630],[320,-630],[-650,250],[680,250],[-315,-630],[320,250],[-650,-585],[-490,-549],[-438,-575],[-475,-606],[-690,-650],[-707,-693],[-495,-696],[-160,527],[155,527],[-132,135],[-255,125],[-160,58],
 [1000,0],[1000,430],[680,750],[320,750],[-315,750],[-960,750],[-960,430],[-960,0],[-960,-470],[-960,-690],[-805,-583],[-875,-635],[-751,-690],[-960,-110],[0,750],[-423,143],[-207,352],[1000,-470]]
const links=[[0,18],[18,1],[1,2],[2,3],[3,4],[0,5],[1,6],[2,7],[3,8],[4,9],
 [5,19],[19,6],[6,7],[7,8],[8,23],[23,9],[5,28],[28,10],[6,15],[15,11],[7,25],[25,12],[8,13],[9,29],[29,14],
 [10,11],[11,12],[12,17],[17,13],[13,24],[24,14],[15,25],[25,16],[16,17],[3,20],[20,21],[21,22],[22,23],
 [2,26],[26,27],[27,3],[28,15],[16,8],[29,13],[1,30],[30,26],[16,31],[31,29],[0,32],[32,33],[33,34],[34,35],[35,36],[36,37],[37,38],[38,30],[11,39],[39,40],[40,17],[25,41],[41,42],[42,6],[42,43],[43,41],
 [9,44],[44,45],[45,14],[14,46],[46,47],[47,13],[47,58],[58,48],[48,11],[48,49],[49,50],[50,10],[50,51],[51,5],[51,57],[57,52],[52,0],[52,53],[32,54],[54,55],[55,56],[56,53],[53,36],[58,12],[28,59],[59,15],[15,60],[60,12],[4,61],[61,44]]
const stops8=[
 [25,'Kathmandu','काठमाडौं'],[15,'Kalanki Depot','कलंकी डिपो'],[6,'Pokhara','पोखरा'],[0,'Baglung','बागलुङ'],[2,'Riverside','नदी किनार'],[27,'High camp','उच्च शिविर'],[4,'Dhulikhel','धुलिखेल'],[9,'East market','पूर्वी बजार'],[14,'Chitwan','चितवन'],[13,'Narayanghat','नारायणगढ'],[10,'Butwal','बुटवल'],[17,'Freight yard','माल गोदाम'],[1,'Lakeside','लेकसाइड'],[8,'Temple square','मन्दिर चोक'],[30,'North bazaar','उत्तरी बजार'],[31,'Bus park','बसपार्क'],[32,'Thankot','थानकोट'],[38,'Naubise','नौबिसे'],[19,'Mugling','मुग्लिन'],[39,'Farm road','खेत मार्ग'],[41,'Kathmandu Market','काठमाडौं बजार'],
 [44,'Dharan','धरान'],[46,'Chitwan Forest','चितवन वन'],[50,'Butwal West','बुटवल पश्चिम'],[53,'Nagdhunga','नागढुङ्गा'],[57,'Trishuli','त्रिशूली'],[58,'Kathmandu Bus Park','काठमाडौं बसपार्क'],[45,'East Bazaar','पूर्व बजार'],[48,'Village Inn','गाउँ बास'],[61,'Dharan North','धरान उत्तर']]
const lots=stops8.map(([id,en,np],i)=>{
 const [x,z]=junctions[id],a=[0,1,2,5,8,10,11,12,16,17,18,19,23,24,25].includes(i)?-1:1
 return {id,en,np,x:x+a*37,z:z+(i===16||i===19?32:z<0?-32:32),a}
})
const roads=links.map(([a,b],i)=>{
 let [x,z]=junctions[a],[u,v]=junctions[b],l=Math.hypot(u-x,v-z)
 return {i,a,b,x,z,l,dx:(u-x)/l,dz:(v-z)/l,angle:Math.atan2(u-x,v-z),ridge:i>=81&&i<=86||i>=34&&i<=37||i>=48&&i<=58,narrow:i>=71&&i<=73||i>=82&&i<=85||i>=48&&i<=58,mud:i===73||i>=56&&i<=58}
})
const paths8=junctions.map(()=>[])
for(let e of roads){paths8[e.a].push([e.b,e]);paths8[e.b].push([e.a,e])}
const isWorld=()=>mode!=='menu'&&!!tr?.network&&!lesson
// Cut a ravine into the south side of the Nagdhunga climb.
const ravine15=(x,z)=>clamp((-x-708)/60,0,1)*clamp((x+944)/64,0,1)*clamp((z+571+max(0,-x-805)*.735)/23,0,1)*clamp((-z-485)/30,0,1)
const ground8=(x,z)=>x>=1160?elevation28(x,z):-31*ravine15(x,z)+.088*clamp(-x-678,0,265)*clamp((-z-470)/96,0,1)+.085*clamp(-z-585,0,105)*clamp((-x-320)/140,0,1)+.087*clamp(x-420,0,180)+.053*clamp(-z-540,0,60)
const lake8=(x,z)=>x<1160&&z< -173&&z> -273
const stopName=i=>L(lots[i].en,lots[i].np)
const dist8=(x,z,a,b)=>Math.hypot(x-a,z-b)
function locate(x,z){
 if(x>=1120&&typeof atDeck29==='function'){
 const player=isWorld()&&abs(x-tr.x)+abs(z+tr.s)<.03&&atDeck29(x,z)
 return nearest28(x,z,player?tr.deck29||0:null)
 }
 let best=Infinity,res
 for(const e of roads){
 if(e.rank!=null)break
 let s=clamp((x-e.x)*e.dx+(z-e.z)*e.dz,0,e.l),u=e.x+s*e.dx,v=e.z+s*e.dz,d=(u-x)**2+(v-z)**2
 if(d<best){best=d;res={e,s,u,v}}
 }
 res.d=sqrt(best);return res
}
lots23()
function route8(x,z,goal,corridor){return path27(x,z,goal,false,corridor,typeof routeStyle48==='function'?routeStyle48(tr):0)}
function guide8(){
 const r=tr,lot=lots[r.goal],z=-r.s
 let from=!r.deck29&&lots.find(l=>l!==lot&&dist8(r.x,z,l.x,l.z)<(short30&&l.area?11:21))
 let path=from?route8(...junctions[from.id],lot.id,r.corridor44):route8(r.x,z,lot.id,r.corridor44),points=path.seq.map(i=>junctions[i])
 if(from&&points[0]!==junctions[from.id])points.unshift(junctions[from.id])
 if(points.length>1&&dist8(r.x,z,...points[0])<15)points.shift()
 // Replace the centre of the circle with a clockwise series of travel points.
 const circle=points.findIndex(p=>p===junctions[7])
 if(circle>=0&&points[circle+1]){
 const [ax,az]=circle?points[circle-1]:[r.x,z],[bx,bz]=points[circle+1]
 const start=Math.atan2(az,ax),end=Math.atan2(bz,bx)
 const delta=(end-start+2*pi)%(2*pi),arc=[]
 for(let j=0;j<=Math.ceil(delta*5);j++){
 let a=start+min(j*.20,delta)
 let u=20*cos(a),v=20*sin(a)
 if(circle||dist8(r.x,z,u,v)>9)arc.push([u,v])
 }
 points.splice(circle,1,...arc)
 }
 if(!points.length)points.push([lot.x,lot.z])
 let [tx,tz]=points[0],direct=dist8(r.x,z,lot.x,lot.z)
 const approach=lot.area?short30?lot.reach30+3:39:73
 if(direct<approach){tx=lot.x;tz=lot.z;points.length=0}
 let f=Math.atan2(-(tx-r.x),-(tz-z))-r.yaw,angle=Math.atan2(sin(f),cos(f))
 let arrow=abs(angle)>2.22?'↶':angle>.47?'←':angle<-.47?'→':'↑'
 let text=arrow+' '+Math.round(dist8(r.x,z,tx,tz))+L(' m',' मि')
 if(points.length>1&&direct>=approach&&abs(angle)<.55){
 const [nx,nz]=points[1],dir=Math.atan2(-(nx-tx),-(nz-tz))-r.yaw
 text=(sin(dir)>.45?'↰':sin(dir)<-.45?'↱':'↑')+text.slice(1)
 }
 if(dist8(r.x,z,0,0)<55&&circle===0)text=L('↻ Keep left · Roundabout','↻ बायाँ रहनुहोस् · चोक')
 const near=direct<(short30&&lot.area?9:12)
 if(near)text=abs(r.v)>.25?L('Brake to stop','ब्रेक लगाउनुहोस्'):L('At the bay','बिसौनीमा')
 if(abs(angle)>2.22&&direct>60&&abs(r.v)>1)text=L('↶ U-turn · ','↶ फर्कनुहोस् · ')+Math.round(direct)+' m'
 if(typeof laneHint32==='function'&&!near&&points.length>1&&abs(angle)<.64)text=laneHint32(r,tx,tz,points[1],text)
 if(!Number.isFinite(path.distance)&&direct>=approach)return {text:L('Road closed','बाटो बन्द'),near:false,lot,points:[],dist:direct}
 return {text,near,lot,points,dist:direct<approach?direct:path.distance+(lot.reach30||49)+(short30&&from?dist8(r.x,z,...junctions[from.id]):0)}
}
let atlas8=false
function paint8(c,big,g){
 const W=c.canvas.width,H=c.canvas.height,r=tr,x=r.x,z=-r.s
 const trf=big?mapTransform19(W,H):null,scale=big?trf.s:.232,px=big?trf.x:W*.5-x*scale,py=big?trf.y:H*.5-z*scale
 const Xp=u=>px+u*scale,Zp=v=>py+v*scale
 c.fillStyle='#112e35';c.fillRect(0,0,W,H)
 if(regional61(r)){c.fillStyle='#186079';c.fillRect(Xp(-1160),Zp(-273),2320*scale,scale*100)}
 c.strokeStyle='#29434a';c.lineWidth=1
 const step=scale<.12?500:100,first=Math.max(-1120,Math.ceil((-px/scale+1120)/step)*step-1120),last=Math.min(36000,(W-px)/scale);c.beginPath();for(let i=first;i<last;i+=step){c.moveTo(Xp(i),0);c.lineTo(Xp(i),H)}c.stroke()
 c.lineCap='round';c.lineJoin='round'
 function path(p,col,width){
 c.beginPath();c.strokeStyle=col;c.lineWidth=width
 for(let [a,b] of p)c.lineTo(Xp(a),Zp(b));c.stroke()
 }
 cityMap28(c,Xp,Zp,scale,big)
 if(regional61(r)){c.strokeStyle='#b4bfb4';c.beginPath();c.arc(Xp(0),Zp(0),scale*23,0,2*pi);c.stroke()}
 path([[x,z],...g.points,[g.lot.x,g.lot.z]],'#ffc552',big?5:3)
 if(big){
 c.fillStyle='#83e5d3';c.font='bold 15px sans-serif';c.textAlign='left';c.fillText(mapTitle61(r)+'   •   '+localCount61(r)+' STOPS',20,23)
 c.textAlign='right';c.fillStyle='#ffc552';c.fillText('GPS   →   '+stopName(r.goal),940,23)
 if(regional61(r))for(let p of sites15){let [sx,,sz]=coords15(roads[p.edge],p.s);c.fillStyle='#f99552';c.fillRect(Xp(sx)-4,Zp(sz)-4,8,8)}
 c.fillStyle='#baefff';c.font='italic 13px sans-serif';if(regional61(r))c.fillText('TRISHULI',Xp(0),Zp(-207))
 }
 c.textAlign='center';c.font='bold 16px sans-serif'
 // Place the destination first, then fit other labels around markers and one another.
 const pins=[];for(let i=0;i<lots.length;i++){if(!localStop61(r,i))continue;const v=lots[i],x=Xp(v.x),y=Zp(v.z);if(x>=0&&y>=0&&x<=W&&y<=H)pins.push({i,x,y})}
 const occupied=big?pins.map(p=>[p.x-9,p.y-10,p.x+9,p.y+10]):[]
 if(big)occupied.push([Xp(x)-13,Zp(z)-13,Xp(x)+13,Zp(z)+13])
 for(const [kind,color] of [[0,'#c8eee0'],[1,'#f0a684'],[2,'#ffb737']]){c.fillStyle=color;c.beginPath();for(const p of pins){if((r.goal===p.i?2:heritage27.includes(p.i-first27)?1:0)!==kind)continue;const rad=big?(kind===2?9:scale<.2?3:6):3;c.moveTo(p.x+rad,p.y);c.arc(p.x,p.y,rad,0,pi*2)}c.fill()}
 if(big){
  for(const p of [pins.find(p=>p.i===r.goal),...pins.filter(p=>p.i!==r.goal)]){
   if(p&&p.i!==r.goal&&scale<.21&&p.i>=first27&&![0,7,15,18,21,27,79,85,94,105,115,120,137,155,161].includes(p.i-first27))continue
   if(!p||p.x<0||p.x>W||p.y<37||p.y>H)continue
   const name=stopName(p.i),wid=min(69,c.measureText(name).width/2+4)
   for(let [dx,dy] of [[0,-17],[0,28],[wid+14,5],[-wid-14,5],[wid*.68,-22],[-wid*.68,28],[0,47]]){
    const u=p.x+dx,w=p.y+dy,a=u-wid,b=w-16,d=u+wid,h=w+4
    if(a<1||d>W-1||b<46||h>H-1||occupied.some(q=>a<q[2]&&d>q[0]&&b<q[3]&&h>q[1]))continue
    occupied.push([a,b,d,h])
    c.lineWidth=6;c.strokeStyle='#102a31';c.strokeText(name,u,w,131)
    c.fillStyle=r.goal===p.i?'#ffcb66':'#c8eee0';c.fillText(name,u,w,131)
    break
   }
  }
 }
 c.save();c.translate(Xp(x),Zp(z));c.rotate(-r.yaw)
 c.fillStyle='#18ced0';c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.moveTo(0,-11);c.lineTo(8,8);c.lineTo(0,5);c.lineTo(-8,8);c.closePath();c.fill();c.stroke();c.restore()
}
function map8(){if(mode==="drive")mapPanel19()}
function closeAtlas8(){
 if(!atlas8)return
 atlas8=false;atlas19=null;$('atlas').classList.remove('large19');let e=$('chart');e.onpointerdown=e.onpointermove=e.onpointerup=e.onlostpointercapture=e.onpointercancel=null;e.height=450;e.width=1000;e.style.width='';$('zoom').hidden=false
}
function choose8(){destinations9()}
function arrive8(){
 if(mode!=='drive'||!guide8().near||abs(tr.v)>.25)return
 tr.v=0;cruise=false;tr.visited[tr.goal]=true;if(check27())return
 const step=advanceWorldPlan46(tr)
 if(step==='next'){save();notice(L('Next stop · ','अर्को बिसौनी · ')+stopName(tr.goal));return}
 save();pause();if(worldEligible46(tr))openWorldMenu46();else destinations9()
}
function hud8(){
 const r=tr,g=guide8();directions20(g)
 $('dest').innerHTML='<b class="to31">'+stopName(r.goal)+'</b><div class="route31"><span>'+g.text+'</span><strong>'+(g.dist<1000?Math.round(g.dist)+' m':(g.dist/1000).toFixed(2)+' km')+'</strong></div>'
 const road44=typeof currentRoad44==='function'?currentRoad44(r):''
 if(road44)$('dest').insertAdjacentHTML('beforeend','<small style="display:block;color:#c1d6d6">'+road44+'</small>')
 if(typeof routeStyle48==='function'&&routeStyle48(r))$('dest').insertAdjacentHTML('beforeend','<small>'+routeLabel48(r)+'</small>')
 if(typeof worldHud46==='function')worldHud46(r)
 paint8(map,false,g)
 $('action').textContent=L('Check in','दर्ता गर्नुहोस्')
 show('action',g.near&&abs(r.v)<=.25&&!walking)
 $('condition').innerHTML+='<br>'+L('Stops ','बिसौनी ')+Object.keys(r.visited).filter(i=>localStop61(r,+i)).length+'/'+localCount61(r)
 show('notice',warning>0);show('utility',!walking)
 $('utility').textContent=r.hand?L('Ⓟ Release','Ⓟ खोल्नुहोस्'):L('Ⓟ Park','Ⓟ रोक्नुहोस्')
 $('utility').classList.toggle('on',r.hand)
 if(r.rev)$('dest').textContent=L("Reverse · Watch mirrors","पछाडि · ऐना हेर्नुहोस्")
 if(r.hand)$('dest').textContent=L('Release parking brake','हाते ब्रेक खोल्नुहोस्')
 if(!r.engine)$('dest').textContent=L('Cab → Ignition','क्याबिन → सुरु')
 if(r.door)$('dest').textContent=L('Close door','ढोका बन्द गर्नुहोस्')
 show('service',abs(r.v)<.25&&lots.some(v=>dist8(v.x,v.z,r.x,-r.s)<22))
 $('service').textContent=L('Service','मर्मत');show('routeHint',false)
}
function launch8(){
 if(!state.trip&&!canDrive41())return vehicle35(modelID());
 if(state.trip){if(state.trip.network)return start()
 panel(L('Shift in progress','काम जारी छ'),L('Finish your current shift or use another driver profile to explore without losing progress.','यात्रा पूरा गर्नुहोस् वा अर्को प्रोफाइल छान्नुहोस्।'),[[L('Continue shift','जारी राख्नुहोस्'),'start()'],[L('Profiles','प्रोफाइल'),'profiles()'],[L('Back','फर्कनुहोस्'),'closePanel()']]);return}
 state.trip={network:true,free:true,owner:!!owned()?.active,loaded:false,s:-372,x:-3.35,yaw:0,goal:2,visited:{},fuel:100,slides:[],gross:0}
 start()
}
// Static town geometry is batched into short sections for frustum culling.
let town8=null,parkedScene=[],blockers=[],shuttles=[],river8,marker8
function solid8(x,z,w,d){blockers.push({x,z,w:w/2,d:d/2})}
function tower8(x,z,h,i){
 const y=ground8(x,z),w=11,d=10
 solid8(x,z,w,d);shopWalls18(x,y,z,w,d,h,i)
 if(i%3===0){
 part(cyl,0x20343c,x+2,y+h+1.76,z,1.61,1.78,1.61)
 for(let j=-3;j<=3;j++)box(0x704026,x+j*1.25,y+3.54,z+5.33,.116,1,.115)
 box(0xe0b280,x,y+4,z+5.33,8,.15,.18)
 }
 box([0xbf6146,0xddba82,0x76a29d,0xe6d8ba][i%4],x,y+h*.5-.5,z,w,h+1,d)
 for(let f=0;f<h;f+=3.25){
 box(0xe8d9bb,x,y+f+3,z,11.65,.24,10.5)
 for(let a of [-1,1])for(let j=-1;j<2;j++){
 box(0x284451,x+j*3,y+f+1.64,z+a*5.04,1.7,1.96,.12)
 box(0x3a221b,x+j*3,y+f+2.72,z+a*5.2,2.2,.14,.55)
 box(0x2a3b44,x+a*5.52,y+f+1.55,z+j*3,.15,1.86,1.76)
 box(0x783921,x+a*5.72,y+f+2.6,z+j*3,.51,.17,2.25)
 box(0xbd9e75,x+j*3,y+f+1.65,z+a*5.13,.08,1.96,.06)
 }}
 for(let a of [-1,1]){
 box(i%3?0x833e30:0x375354,x+a*3.05,y+h+.92,z,6.6,.22,11.6,-a*.29)
 box(0x472e23,x+a*3.15,y+h+.52,z,6.7,.23,11.75,-a*.25)
 for(let j=-3;j<=3;j++)box(j%2?0xfbdaa0:0xaa3d27,x+a*6.22,y+2.76,z+j*1.3,1.96,.13,1.31,-a*.26)
 }
}
function lodge8(x,z){
 const y=ground8(x,z)
 for(let i=0;i<3;i++){
 let r=9-i*2,b=y+i*3.5
 box(0x932f1c,x,b+1.38,z,r,2.8,r)
 for(let a of [-1,1])for(let j=-1;j<=1;j++){
 box(0x402320,x+j*(r/3),b+1.32,z+a*r/2,1.1,2,.16)
 box(0xe0af5e,x+a*r/2,b+1.32,z+j*(r/3),.2,2,.39)}
 for(let j=0;j<6;j++)box(j===0?0xbe914e:0x3a302e,x,b+2.55+j*.24,z,r+4-j*.87,.28,r+4-j*.87)
 }
 part(cone,0xf1b53e,x,y+12,z,1.8,3.8,1.8)
}
function surface8(x,z,side){return ground8(x,z)+side}
function ribbon8(e,s,t,l,r,col,h){
 color.set(col)
 for(let [d,k] of [[s,l],[s,r],[t,l],[t,l],[s,r],[t,r]]){
 const x=e.x+d*e.dx+k*e.dz,z=e.z+d*e.dz-k*e.dx
 point(x,surface8(x,z,h),z)
 }
 mark18(pts.length/3-6,stripCode18(col),l,r,e.narrow?4.7:7.8)
}
function build8(){
 if(town8)return
 town8=new T.Group();scene.add(town8);seed=13420
 const flush=()=>{let obj=batch(town8);if(obj){obj.receiveShadow=true;obj.castShadow=true}}
 for(let x=-1120;x<1160;x+=20)for(let z=-800;z<900;z+=20){
 if(x>=-960&&x< -700&&z>=-660&&z< -460){
 for(let a=x;a<x+20;a+=4)for(let b=z;b<z+20;b+=4){
 color.set(ravine15(a,b)>.03?0x71614e:0x6a8346)
 for(let [u,v] of [[0,0],[4,0],[0,4],[0,4],[4,0],[4,4]])point(a+u,ground8(a+u,b+v)-.27,b+v)
 }
 continue
 }
 let a=z>=-280&&z< -160
 color.set(a?0x30595a:0x719450).multiplyScalar(.85+rand()*.16)
 for(let [u,v] of [[0,0],[20,0],[0,20],[0,20],[20,0],[20,20]])point(x+u,a?-6.:(x>=380&&x<420&&z>=340&&z<520?-3.8:ground8(x+u,z+v)-.26),z+v)
 }
 mark18(0,3);flush()
 const waterMat=new T.MeshPhongMaterial({color:0x398c8e,shininess:86,specular:0x99f3f9,flatShading:true,side:T.DoubleSide})
 river8=new T.Mesh(new T.PlaneGeometry(2340,120,210,18),waterMat);river8.position.set(0,-2.1,-220);river8.rotation.x=-pi/2;town8.add(river8)
 for(let e of roads){
 for(let i=0;i<e.l;i+=4){
 let j=min(i+4,e.l)
 let width=e.narrow?4.7:7.8; ribbon8(e,i,j,-width-1,width+1,0x998875,-.09)
 ribbon8(e,i,j,-width,width,e.mud?0x79533a:0x454b50,.01+e.i*.0003)
 if(i>21&&i<e.l-21){
 if(e.mud){for(let a of [-3,-1,1,3])ribbon8(e,i,j,a-.21,a+.21,0x593c2a,.048)}else if(i%12===0)ribbon8(e,i,j,-.11,.11,0xf7ce78,.056)
 for(let a of [-1,1])ribbon8(e,i,j,a*(width-.5)-.075,a*(width-.5)+.075,0xf5efdf,.05)
 }
 const x=e.x+e.dx*i,z=e.z+e.dz*i,y=ground8(x,z)
 if(z< -155&&z> -286){
 for(let a of [-1,1]){
 const bx=x+a*8*e.dz,bz=z-a*8*e.dx
 box(i%8?0xf5e3b9:0x963827,bx,y+.57,bz,.54,1.3,4.12,0,e.angle)
 if(locate(bx,bz).d>6)solid8(bx,bz,.54*abs(e.dz)+4.12*abs(e.dx),4.12*abs(e.dz)+.54*abs(e.dx))
 if(i%20===0){
 box(0xb44026,bx,y+4.3,bz,.45,10.5,.55)
 box(0xa43b26,x,y+9.43,z,16.62,.52,.55,0,e.angle)
 }
 box(0x773325,bx,y+8.8,bz,.45,.4,4.2,0,e.angle)
 if(i%20===0&&z> -275&&z< -165&&e.dz>.99){
 for(let k=0;k<2;k++){
  let start=bz+k*10
  line16(0x763224,[bx,y+(k?8.8:1),start],[bx,y+(k?1:8.8),start+10],.185)
  for(let h of [1.24,8.55])box(0x593532,bx,y+h,start,.52,.61,.44)
 }
 }
 }
 }else if(i%32===0&&i>22&&i<e.l-24){
 let tx=x+9.4*e.dz,tz=z-9.4*e.dx
 box(0x364b54,tx,y+3.6,tz,.14,7.3,.14)
 box(0x354751,tx-1.4*e.dz,y+7.1,tz+1.4*e.dx,3.1,.16,.22,0,e.angle)
 box(0xffdd9d,tx-2.6*e.dz,y+6.96,tz+2.6*e.dx,1,.14,.46,0,e.angle)
 }
 }
 flush()
 }
 junctions.forEach(([x,z],i)=>{
 let y=ground8(x,z)
 part(cyl,0x444a50,x,y-.08,z,i===7?59:36,.19,i===7?59:36)
 if(i===7){
 apron31()
 part(cyl,0xfaead6,x,.27,z,24,.66,24);part(cyl,0x52814d,x,.61,z,23,.32,23)
 lodge8(x,z)
 for(let j=0;j<36;j++)box(0xf6e6bd,20*sin(j*pi/18),.09,20*cos(j*pi/18),2,.06,.16,0,j*pi/18)
 }
 if(i===25||i===7||i===2||i===6){
 for(let a of [-1,1]){
 box(0x5e3929,x+a*9,y+4.4,z+54,.24,9,.24)
 box(0x694331,x+a*9,y+4.4,z+47,.24,9,.24)
 }
 for(let b of [47,54])for(let j=0;j<32;j++){
 let s=(j-15.5)/16
 box([0x8c2d20,0xffcf43,0xf3eee5,0x247971,0x284c97][(j+b)%5],x+s*9,y+7.16+s*s*1.46,z+b,.53,.8,.046,.16*s)
 }
 }
 })
 flush()
 lots.forEach((v,i)=>{
 let {x,z,a}=v,y=ground8(x,z)
 const [xx,zz]=junctions[v.id]
 box(0x787974,(xx+x)/2,y-.2,(zz+z)/2,109,.32,95)
 box(0x203b49,x+22*a,y+2.7,z,10,5.9,32);solid8(x+22*a,z,10,32)
 box(0x2c5157,x+18*a,y+5.78,z,21,.58,37)
 for(let j=-2;j<3;j++){
 solid8(x+9*a,z+j*7,.36,.37);box(0xeba451,x+9*a,y+2.61,z+j*7,.36,5.32,.37)
 box(0x9ac6be,x+16.95*a,y+2.4,z+j*7,.22,3.4,5.21)
 box(0xf9edcb,x-a*2,y+.12,z+j*6,16,.05,.13)
 }
 label(town8,v.np,8,1.5,x+a*17,y+4.2,z+16.2,'#0f414b','#ffcf64')
 label(town8,v.en,8,1.35,x+a*8.36,y+4.8,z,'#18353a','#fffbeb',-a*pi/2)
 for(let a of [-1,1])if(!lake8(xx,zz+a*32)){
 box(0x193832,xx-8.4,ground8(xx,zz+a*32)+2,zz+a*32,.25,4,.25)
 label(town8,v.en+(v.a<0?'  ↖':'  ↗'),6.1,1.05,xx-8.42,ground8(xx,zz+a*32)+4.15,zz+a*32,'#0d5955','#f6f0da',a>0?0:pi)
 }
 flush()
 })
 for(let n=0;n<junctions.length;n++){
 const [x,z]=junctions[n]
 for(let j=-5;j<=5;j++)for(let a of [-1,1]){
 let tx=x+a*23,tz=z+17*j
 if(water19(tx,tz)||abs(j)<2||locate(tx,tz).d<17||tz< -142&&tz> -302||lots.some(l=>abs(l.x-tx)<58&&abs(l.z-tz)<57))continue
 if(n>=52&&n<=56)continue; if(n%3===1||j%3===0)tower8(tx,tz,3.25*(1+Math.floor(rand()*3)),n+j+8)
 else tree(tx,ground8(tx,tz),tz,1.4+rand())
 }
 flush()
 }
 for(let e of roads){
 for(let j=27;j<e.l-25;j+=14){
 const x=e.x+j*e.dx,z=e.z+j*e.dz
 if(z< -140&&z> -310)continue
 for(let a of [-1,1]){
 let u=x+13*a*e.dz,v=z-13*a*e.dx
 if(water19(u,v)||locate(u,v).d<11||lots.some(l=>abs(l.x-u)<55&&abs(l.z-v)<49))continue
 let y=ground8(u,v)
 if(e.i===64||e.i>=82&&e.i<=86)continue; if(rand()<.28){
 tree(u,y,v,.74+rand()*.66)
 solid8(u,v,.42,.42)
 }else if(rand()<.54)for(let n=0;n<4;n++)if(n%2===0)plant18(u+n*.77,y-.42,v+.32*n,.27+n*.052,3,true)
 }
 }
 flush()
 }
 for(let i=0;i<85;i++){
 let x=rand()*1800-900,z=rand()*1450-800
 if(locate(x,z).d<65||z> -340&&z< -113)continue
 for(let j=0;j<16;j++){
 let tx=x+rand()*50-25,tz=z+rand()*50-25
 if(lots.some(l=>dist8(l.x,l.z,tx,tz)<45))continue
 tree(tx,ground8(tx,tz),tz,.83+rand()*1.67)
 }
 flush()
 }
 for(let i=0;i<170;i++)rand()
 for(let i=0;i<145;i++){
 let x=rand()*1510-768,z=rand()<.5?-280:-160
 if(locate(x,z).d>14)part(rock,i%2?0x5b6454:0x838878,x,-1.8,z,6+rand()*12,3+rand()*4,7)
 }
 flush()
 for(let j=0;j<42;j++){
 let x=1124+rand()*35,z=j*21-520
 part(rock,j%2?0x746458:0x857467,x,38,z,83,63+rand()*80,65)
 }
 flush()
 marker8=new T.Group();town8.add(marker8)
 for(let i=0;i<32;i++)box(0xffbc39,11*sin(i*pi/16),.14,11*cos(i*pi/16),1.8,.1,.32,0,i*pi/16)
 part(cone,0xffb126,0,5.1,0,1.85,1.98,1.85,pi)
 batch(marker8)
 for(let i=0;i<10;i++){
 let m=vehicle(i%3,false);m.traverse(o=>{if(o.isMesh&&!o.material.transparent)o.castShadow=true});town8.add(m)
 shuttles.push({m,e:roads[[2,5,8,11,15,14,22,26,28,30][i]],u:.19+.055*i,sign:i%2?1:-1,v:7+i%5,k:i%3})
 }
 streetScene9();build10();district11();potholes12();build15();build17();valley18();residents19();landslip19();finishPlants18(town8);build22();chunk9()
}
function enter8(){
 build27()
 const keep=[town8,camera,sky,himalaya,sun,sun.target,head,head.target,hemi,streetLight19,fill31,fill31?.target,...fleet]
 parkedScene=scene.children.filter(m=>!keep.includes(m)).map(m=>[m,m.visible])
 for(let [o] of parkedScene)o.visible=false
 town8.visible=true;stream28(true);town8.last9=-9999
 zone.visible=false
 $('nav').onclick=map8
 show('exitCab',true);if(!tr.contract)notice(L('Steer freely · Tap map for stops','आफैँ मोड्नुहोस् · नक्सामा गन्तव्य रोज्नुहोस्'))
 tr.visited??={};tr.free=true;tr.hand=false
 for(let o of shuttles)position8(o)
}
function exit8(){
 clearLocals61()
 clearCells28()
 closeAtlas8()
 if(town8)town8.visible=false
 for(let [m,v] of parkedScene)m.visible=v
 parkedScene=[];show('exitCab',true)
}
function position8(a){
 let e=a.e,k=-a.sign*((e.narrow?2.15:e.w>=7.5?e.w*.735:3.45)-(a.lane||0))
 a.x=e.x+e.dx*a.u*e.l-e.dz*k;a.z=e.z+e.dz*a.u*e.l+e.dx*k
 a.m.position.set(a.x,roadY28(e,a.x,a.z),a.z)
 a.m.rotation.y=e.angle+(a.sign>0?pi:0)
 a.m.rotation.x=atan((roadY28(e,a.x+e.dx,a.z+e.dz)-roadY28(e,a.x-e.dx,a.z-e.dz))*.5*a.sign)
}
function damage8(v,nx,nz){
 let r=tr
 if(r.cool>0||v<1.3)return
 let before=r.damage,severity=min(42,Math.round((v-1)*1.55+v*v*.032))
 r.side32=clamp(nz*sin(r.yaw)-nx*cos(r.yaw),-1,1)
 r.dent=(nx*sin(r.yaw)+nz*cos(r.yaw))>0?1:-1
 r.damage=min(100,r.damage+severity);r.cool=.72;r.shock=min(.19,v*.012)
 if(typeof reportHit32==='function')reportHit32(r);if(typeof vehicleImpact38==='function')vehicleImpact38(r,v,nx,nz,before,/vehicle|traffic/i.test(r.contact32||'')?'vehicle':'obstacle');cruise=false;buzz9(100);tone(64,.41,.18,'sawtooth');notice(L('Impact · Damage ','ठक्कर · क्षति ')+r.damage+'%')
}
function touches8(){
 const r=tr,q=car(),radius=q.w*.49,dx=-sin(r.yaw),dz=-cos(r.yaw)
 const n=Math.ceil((q.l-2*radius)/(radius*1.27))
 for(let j=0;j<=n;j++){
 let along=(q.l/2-radius)*(1-2*j/n),x=r.x+dx*along,z=-r.s+dz*along
 let contact32='Median'
 function push(a,b,p,relative=0,solid=true,other=null){
 if(p<=0||!Number.isFinite(p))return
 const normal=dx*a+dz*b,closing=max(0,-normal*r.v+relative)
 r.x+=a*(p+.004);r.s-=b*(p+.004)
 if(closing>.02){
 if(solid&&!lesson){resolvePlayerContact39(r,q,a,b,along,other,contact32);return}
 if(solid){r.contact32=contact32;damage8(closing,a,b)}
 const turnImpulse=clamp((dx*b-dz*a)*along*closing/(q.l*q.l)*.42,-.1,.1)
 r.yaw-=turnImpulse
 r.v*=1-min(1.09,.07+1.1*normal*normal)
 if(abs(r.v)<.3)r.v=0
 }
 }
 function circle(cx,cz,rad,rel=0){
 let a=x-cx,b=z-cz,d=Math.hypot(a,b)
 if(d>0&&d<radius+rad)push(a/d,b/d,radius+rad-d,rel)
 }
 circle(0,0,12)
 if(r.x>1000){
 contact32="Ramp rail";rampBarrier29(x,z,r.deck29||0,radius,push)
 for(const b of (typeof blocks32==="function"?blocks32(x,z,radius):cityBlocks28)){
 if(abs(b.x-x)>b.w+radius||abs(b.z-z)>b.d+radius||!blockVisible29(b))continue
 if(b.park39&&Math.abs(b.actor29.position.y-rideY28(r.x,-r.s,r.yaw))>1.35)continue;
 contact32=b.actor29?"Parked vehicle":b.special29?"Landmark":b.poly29?"Wall":"Roadside structure";hitShape29(b,x,z,radius,b.park39?(nx,nz,penetration)=>push(nx,nz,penetration,0,true,b):push)
 }
 }else for(let b of blockers){
 contact32="Roadside structure"
 if(abs(b.x-x)>b.w+radius||abs(b.z-z)>b.d+radius)continue
 circle(clamp(x,b.x-b.w,b.x+b.w),clamp(z,b.z-b.d,b.z+b.d),0)
 }
 for(let a of shuttles){
 if(!a.active||!a.m.visible||abs(a.x-x)>10||abs(a.z-z)>10||crossLevel29(a,r))continue
 // Use the actual heading during curved junction turns, with the same dimensions as the model.
 const ca=cos(a.m.rotation.y),sa=sin(a.m.rotation.y),X=x-a.x,Z=z-a.z
 const W=a.spec24.w*.48,D=a.spec24.l*.49
 const u=clamp(X*ca-Z*sa,-W,W),v=clamp(X*sa+Z*ca,-D,D)
 const nx=X-u*ca-v*sa,nz=Z+u*sa-v*ca,L=Math.hypot(nx,nz)
 if(L>.00001&&L<radius){
 const relative=a.wait?0:-(a.speed||0)*(sa*nx+ca*nz)/L
 contact32="Traffic";push(nx/L,nz/L,radius-L,relative,true,a)
 }
 }
 contact32="Barrier";if(x>380&&x<420&&z>340&&z<520&&abs(z-430)>9&&abs(z-430+(x-320)*.5)>9.82){
 const d=[x-380,420-x,z-340,520-z,abs(z-430)-9],j=d.indexOf(min(...d))
 push([-1,1,0,0,0][j],[0,0,-1,1,Math.sign(430-z)][j],min(1,d[j]))
 }
 if(x>730&&x<952&&abs(z)<11&&abs(z)>8.5-radius)push(0,-Math.sign(z),abs(z)+radius-8.5)
 if(x< -700&&ravine15(x,z)>.018)push(0,-1,min(1.8,ravine15(x,z)*23))
 if(regional61(r)&&x>1084-radius)push(-1,0,x+radius-1084,0,false)
 if(!regional61(r)&&x<1160+radius)push(1,0,1160+radius-x,0,false)
 const eastLimit30=balanced31?12700:short30?8400:34900
 if(x>eastLimit30-radius)push(-1,0,x+radius-eastLimit30,0,false)
 if(x<1160&&(z>839||z< -777)&&x>1090)push(1,0,1160-x,0,false)
 if(x< -1060+radius)push(1,0,-1060+radius-x,0,false)
 const hi=x>=1160?balanced31?5460:short30?3400:15900:839,lo=x>=1160?balanced31?-4020:short30?-2500:-11500:-777
 if(z>hi-radius)push(0,-1,z+radius-hi,0,false)
 if(z<lo+radius)push(0,1,lo+radius-z,0,false)
 if(x<1160&&z> -282&&z< -158&&locate(x,z).d>8.23)push(0,z< -220?-1:1,min(z+282,-158-z),0,false)
 }
}
function worldMotion(dt,th,u,spd){
 let r=tr,q=car(),z=-r.s,road=locate(r.x,z)
 cars9(dt);trafficRules9(dt,road);rules10(road,dt);tick15(r,dt,road);danger19(r,road)
 const rough=road.d>(road.e.w?road.e.w+1.6:9)&&dist8(r.x,z,0,0)>31&&!lots.some(v=>dist8(v.x,v.z,r.x,z)<(v.area&&short30?v.reach30+4:55))
 r.loose11=rough||road.e.mud;const mu=(r.lock11&&spd<6&&r.loose11?.79:road.e.mud?.54:rough?.52:1)*(1-.33*wet())*(r.flat?.55:1)
 if(r.flat&&abs(r.v)>4)r.v*=1-dt*1.8
 if(rough&&(keys.brake||padBrake)&&!r.hand)r.v=Math.sign(r.v)*min(spd,abs(r.v)+stopping()*dt*.27)
 const lock=[.67,.69,.64][state.k]/(1+.0026*spd*spd)
 const base=q.l*[.58,.56,.6][state.k]
 const steerRate=r.v*Math.tan(r.steer*lock*r.grip13)/base
 const limit=9.5*mu*r.grip13*(r.vector33??1)/max(spd,1)
 r.yawRate=abs(r.v)<.04?0:(r.yawRate||0)+(clamp(steerRate,-limit,limit)-(r.yawRate||0))*dt*(state.k?7:10)
 r.yaw+=r.yawRate*dt
 const slip=clamp((steerRate-r.yawRate)*.32,-.24,.24)
 r.skid10=abs(slip)>.09;const yaw=r.yaw+clamp(r.steer*lock*.45,-.32,.32)-slip
 r.v*=1-dt*(abs(slip)*.71+(rough?.26:0))
 r.x-=sin(yaw)*r.v*dt;r.s+=cos(yaw)*r.v*dt
 r.roll+=(clamp(-r.v*r.yawRate*(r.loaded?.0103:.009),-.107,.107)*(1-mod(2)*.34)-r.roll)*dt*4.5
 r.shock=max(0,(r.shock||0)-dt*.44)
 levelMove32(r);touches8()
}
function recover8(){
 const r=tr
 restoreRoad34(r,!finiteDrive34(r))
 r.baggage32=false;r.right11=r.rear11=false;r.pump11=0;r.v=r.steer=r.yawRate=0;r.hand=r.rev=false;r.fuel=max(10,r.fuel)
 resume();save()
}
function grade8(){
 let r=tr,x=r.x,z=-r.s,a=sin(r.yaw),b=cos(r.yaw)
 return (rideY28(x-a,z-b,r.yaw)-rideY28(x+a,z+b,r.yaw))*.5
}
function animate8(t){
 const r=tr,lot=lots[r.goal]
 marker8.position.set(lot.x,ground8(lot.x,lot.z),lot.z)
 marker8.visible=!photo
 for(let a of shuttles)a.m.visible=dist8(a.x,a.z,r.x,-r.s)<240
 beginStreet61();showTraffic9(t);renderTown9(t);draw28(t);walkStreets61()
 if(regional61(r)&&t-(river8.last||0)>(state.eco?175:68)&&abs(r.s-220)<480){
 const v=river8.geometry.attributes.position
 for(let i=0;i<v.count;i++)v.setZ(i,.18*sin(v.getX(i)*.22+v.getY(i)*.44-t*.0025)+.086*cos(v.getY(i)*.81+t*.003)+.047*sin(v.getX(i)+t*.004))
 v.needsUpdate=true;river8.geometry.computeVertexNormals();river8.last=t
 }
}

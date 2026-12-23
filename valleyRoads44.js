// © OpenStreetMap contributors (ODbL 1.0). Road geometry and named edges
// come from the game's bundled Geofabrik Nepal extract; no raster tiles.
// Route reference numbers and the Tinkune–Koteshwor overlap were checked
// against Government of Nepal DoR and JICA/DoR public project documents.
const valleyRoad44={
 39:{en:'Kathmandu Ring Road',ne:'काठमाडौं चक्रपथ',color:'#58d6b4',via:[0,6,13,17,18,20,21,0]},
 34:{en:'Araniko Highway',ne:'अरनिको राजमार्ग',color:'#f19ba8',via:[59,57,17,18,167,147,148]},
 41:{en:'Tribhuvan Rajpath',ne:'त्रिभुवन राजपथ',color:'#a9b7ff',via:[0,104]},
}
const wayfinding44=[
 [0,41,'Thankot · Naubise','थानकोट · नौबिसे'],
 [6,39,'Banasthali · Gongabu','बनस्थली · गोंगबु'],
 [13,39,'Gaushala · Maharajgunj','गौशाला · महाराजगञ्ज'],
 [14,39,'Airport · Chabahil','विमानस्थल · चाबहिल'],
 [17,34,'Ring Road / Araniko Highway','चक्रपथ / अरनिको राजमार्ग'],
 [18,34,'Jadibuti · Bhaktapur','जडीबुटी · भक्तपुर'],
 [20,39,'Koteshwor · Satdobato','कोटेश्वर · सातदोबाटो'],
 [21,39,'Gwarko · Ekantakuna','ग्वार्को · एकान्तकुना'],
 [57,34,'Maitighar · Tinkune','माइतीघर · तीनकुने'],
 [59,34,'New Baneshwor · Bhaktapur','नयाँ बानेश्वर · भक्तपुर'],
 [104,41,'Kalanki · Naubise','कलंकी · नौबिसे'],
 [147,34,'Thimi · Suryabinayak','ठिमी · सूर्यविनायक'],
 [148,34,'Sallaghari · Dhulikhel','सल्लाघारी · धुलिखेल'],
 [167,34,'Koteshwor · Lokanthali','कोटेश्वर · लोकन्थली'],
]
const roadMeta44=new Map(),sharedEast44=new Set()
function namedRoad44(name){
 // Exact aliases from this snapshot, not every local lane named “Ring Road”.
 const k=String(name||'').toLowerCase().replace(/[^a-z]/g,'')
 if(['aranikohighway','arnikohighway','arnikorajmarga','aranikorajmarga'].includes(k))return 34
 if(['tribhuvanrajpath','tribhuvanhighway'].includes(k))return 41
 if(k==='kathmanduringroad')return 39
 return 0
}
function edgeRoad44(e){return roadMeta44.get(e?.i)||0}
function roadHas44(e,num){return edgeRoad44(e)===num||num===34&&sharedEast44.has(e?.i)}
function roadLabel44(e){
 const id=edgeRoad44(e)
 if(!id)return ''
 const nominal='NH'+id+' '+L(valleyRoad44[id].en,valleyRoad44[id].ne)
 return sharedEast44.has(e.i)?'NH39 / NH34 '+L('Ring Road · Araniko Highway','चक्रपथ · अरनिको राजमार्ग'):nominal
}
function currentRoad44(r){
 if(!r||r.x<1160||r.legacy27||r.prior29)return ''
 const p=nearest28(r.x,-r.s,r.deck29||0)
 return p&&p.d<=18?roadLabel44(p.e):''
}
function nearestNamed44(x,z,num){
 let row=null,d=Infinity
 for(const e of local28(x,z,1)){
  if(e.rank<2||e.deck29||!roadHas44(e,num))continue
  const s=Math.min(e.l,Math.max(0,(x-e.x)*e.dx+(z-e.z)*e.dz))
  const distance=Math.hypot(x-e.x-e.dx*s,z-e.z-e.dz*s)
  if(distance<d){d=distance;row={e,s,d}}
 }
 return row
}
function sharedConnector44(a,b,limit){
 // Recover the short NH39/NH34 overlap along the mapped Ring Road only,
 // not a hand-drawn straight line or a route through nearby side streets.
 const pending=[[a,0]],dist=new Map([[a,0]]),parent=new Map()
 while(pending.length){
  pending.sort((x,y)=>y[1]-x[1])
  const [u,d]=pending.pop()
  if(d!==dist.get(u)||d>limit)continue
  if(u===b){
   const result=[]
   for(let v=u;v!==a;){const [p,e]=parent.get(v);result.push(e);v=p}
   return result
  }
  for(const [n,e] of paths8[u]){
   if(!e.ring27||e.deck29)continue
   const w=d+e.l
   if(w>limit||w>=(dist.get(n)??Infinity))continue
   dist.set(n,w);parent.set(n,[u,e]);pending.push([n,w])
  }
 }
 return []
}
function classifyValleyRoads44(){
 for(const e of roads){
  if(e.a<base27||e.b<base27||e.rank<2)continue
  const name=streets28[e.street]?.[0]||''
  const x=((e.x+e.dx*e.l*.5)-east28)*mapScale31,z=(e.z+e.dz*e.l*.5)*mapScale31
  // JICA's present-alignment overview names this western approach Madan
  // Bhandari Path. Limit alias promotion to the actual Maitighar–Tinkune arc.
  const westernApproach=name.toLowerCase()==='madan bhandari path'&&x>=-160&&x<=2750&&z>=950&&z<=2320
  const code=e.ring27?39:westernApproach?34:namedRoad44(name)
  if(code)roadMeta44.set(e.i,code)
 }
 const anchors=[17,18].map(i=>{
  const [x,z]=junctions[lots[first27+i].id],snap=nearestNamed44(x,z,39)
  if(!snap||snap.d>150/mapScale31+20)return null
  return snap.s<snap.e.l*.5?snap.e.a:snap.e.b
 })
 if(anchors.every(v=>v!==null)){
  for(const e of sharedConnector44(...anchors,1650/mapScale31+80))sharedEast44.add(e.i)
 }
}
classifyValleyRoads44()
function roadPreference44(e,id){
 if(!valleyRoad44[id])return 1
 if(roadHas44(e,id))return .82
 if(e.rank>=3)return 1
 return e.rank===2?1.11:1.22
}
function corridorMenu44(){
 if(state.trip&&!worldEligible46(state.trip))return busy32()
 grid(L('Valley road corridors','उपत्यकाका मुख्य सडक'),L('Three named routes on the existing OpenStreetMap-derived road network. Roads and junctions are simplified for driving practice.','विद्यमान OpenStreetMap सडक सञ्जालका तीन मुख्य मार्ग। खेलका लागि सडक र चोकलाई सरलीकृत गरिएको छ।'),
 [39,34,41].map(id=>['NH'+id+' · '+L(valleyRoad44[id].en,valleyRoad44[id].ne),'corridorGuide44('+id+')']).concat([[L('Back','फर्कनुहोस्'),'valleyMenu27()']]))
}
function corridorGuide44(id){
 const route=valleyRoad44[id]
 if(!route)return corridorMenu44()
 const stops=route.via
 const legs=stops.slice(1).map((end,i)=>{
  const start=stops[i];return [start,end,stopName(first27+start)+' → '+stopName(first27+end)]
 })
 grid('NH'+id+' · '+L(route.en,route.ne),L('Choose a stage. GPS prefers the marked corridor where mapped without blocking connecting streets.','खण्ड रोज्नुहोस्। जहाँ नक्सामा छ, GPS ले मुख्य मार्गलाई प्राथमिकता दिन्छ।'),
 [...legs.map(([a,b,title])=>[title,'go27('+a+','+b+',false,'+id+')']),...(id!==39?[[L('Drive the full mapped corridor','नक्सामा देखिएको पूरा मार्ग चलाउनुहोस्'),'go27('+stops[0]+','+stops[1]+',false,'+id+','+JSON.stringify((state.trip?stops:stops.slice(1)).map(i=>first27+i))+')']]:[]),[L('Back','फर्कनुहोस्'),'corridorMenu44()']])
}
function corridorAtlas44(c,X,Z,scale,list){
 // Draw in small batches; no spatial tree or unbounded work per frame.
 const keys=[39,34,41],groups=Object.fromEntries(keys.map(k=>[k,[]]))
 for(const e of list){
  const id=edgeRoad44(e)
  if(id)groups[id].push(e)

 }
 c.save()
 for(const id of keys){
  c.beginPath();c.strokeStyle=valleyRoad44[id].color;c.lineWidth=scale<.07?2.8:4
  for(const e of groups[id]){
   const x=X(e.x),z=Z(e.z),u=X(e.x+e.dx*e.l),v=Z(e.z+e.dz*e.l)
   if(Math.max(x,u)<-5||Math.min(x,u)>c.canvas.width+5||Math.max(z,v)<-5||Math.min(z,v)>c.canvas.height+5)continue
   c.moveTo(x,z);c.lineTo(u,v)
  }
  c.stroke()
 }
 c.beginPath();c.strokeStyle=valleyRoad44[34].color;c.lineWidth=scale<.07?2.1:2.8;c.setLineDash([3,4])
 for(const e of groups[39])if(sharedEast44.has(e.i)){c.moveTo(X(e.x),Z(e.z));c.lineTo(X(e.x+e.dx*e.l),Z(e.z+e.dz*e.l))}
 c.stroke();c.setLineDash([])
 // Put the legend in the lower left so the existing heading and GPS remain intact.
 c.font='bold 11px sans-serif';c.textAlign='left';c.textBaseline='middle'
 for(let i=0;i<keys.length;i++){
  const id=keys[i],y=c.canvas.height-54+i*16
  c.fillStyle='#15353a';c.fillRect(12,y-6,58,13)
  c.fillStyle=valleyRoad44[id].color;c.fillRect(16,y-2,11,4);c.fillText('NH'+id,32,y)
 }
 c.restore()
}
let signs44=null
function drawWayfinding44(r,t){
 if(!r||!isWorld()||r.legacy27||r.prior29){
  if(signs44)signs44.visible=false
  return
 }
 if(!signs44){
  signs44=new T.Group();scene.add(signs44)
  for(const [i,code,nextEn,nextNe] of wayfinding44){
   const lot=lots[first27+i],[x,z]=junctions[lot.id],p=nearestNamed44(x,z,code)
   if(!p||p.d>125/mapScale31+30)continue
   const {e}=p,t=Math.max(2,Math.min(e.l-2,p.s+(p.s<e.l*.5?1:-1)*Math.min(18,e.l*.22)))
   const lateral=e.w+1.5,sx=e.x+e.dx*t+e.dz*lateral,sz=e.z+e.dz*t-e.dx*lateral
   const sign=new T.Group();sign.position.set(sx,Math.max(ground8(sx,sz),roadY28(e,sx,sz)),sz)
   sign.rotation.y=e.angle;signs44.add(sign)
   for(const a of [-1,1]){
    const pole=new T.Mesh(new T.BoxGeometry(.08,3.51,.08),new T.MeshLambertMaterial({color:0x7d8586}))
    pole.position.set(a*1.12,1.75,0);sign.add(pole)
   }
   const top='NH'+code+' · '+L(lot.en,lot.np)
   const lower=L(nextEn,nextNe)
   for(const dir of [0,Math.PI]){
    const dz=dir===0?.023:-.023
    label(sign,top,3.68,.76,0,3.92,dz,'#145848','#fff2cc',dir)
    label(sign,lower,3.68,.63,0,3.25,dz,'#145848','#fff2cc',dir)
   }
  }
 }
 signs44.visible=true
 for(const g of signs44.children)g.visible=Math.hypot(g.position.x-r.x,g.position.z+r.s)<245
}

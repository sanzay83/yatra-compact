// Player vehicle detail package: authored profiles, cosmetics and family-specific cabin badges.
// No changes to advertised load capacity, collision shape, or the basic 3.9 braking system.
const family46Of=id=>id>=24?"sport":[11,12,13,16].includes(id)?'taxi':[8].includes(id)?'citybus':[1,7,9,15,18].includes(id)?'coach':[6,10,17].includes(id)?'lighttruck':[2,3,4,5,19,22].includes(id)?'heavytruck':'microbus';
const fleetProfiles46={
 sport:{wheelbase:.59,steer:1.23,spring:1.22,damping:.08,badge:"SPORT / GT",accent:0xe4d7c5},
 taxi:{wheelbase:.60,steer:1.12,spring:1.16,damping:.04,badge:'CITY / TAXI',accent:0xe4bd55},
 microbus:{wheelbase:.59,steer:1.03,spring:1.03,damping:.015,badge:'LOCAL / SHUTTLE',accent:0x91c3d3},
 citybus:{wheelbase:.61,steer:.88,spring:1.01,damping:.04,badge:'CITY / ELECTRIC',accent:0x63dac4},
 coach:{wheelbase:.61,steer:.91,spring:.95,damping:.02,badge:'TOUR / INTERCITY',accent:0xe8c286},
 lighttruck:{wheelbase:.60,steer:1.05,spring:1.08,damping:0,badge:'UTILITY / LIGHT',accent:0xd6aa68},
 heavytruck:{wheelbase:.64,steer:.88,spring:.91,damping:-.015,badge:'CARGO / HEAVY',accent:0xe49863}
};
function vehicleDynamics46(id){return fleetProfiles46[family46Of(id)]}
const styleCatalog46={
 paint:{en:'Premium body paint',np:'विशेष बाहिरी रङ',items:[['Existing paint','अहिलेको रङ',0],['Champagne bronze','काँसे रङ',1250,0x9b7457,0xf2d6a4],['Himalayan pearl','मोती सेतो',1400,0xebdfcc,0x306f84],['Deep garnet','गाढा रातो',1500,0x7c283f,0xd3b579],['Electric teal','हरियो नीलो',1650,0x125b62,0x9ce6d4]]},
 rim:{en:'Wheel finish',np:'पाङ्ग्रा सजावट',items:[['Stock hubs','मूल पाङ्ग्रा',0],['Satin silver','चाँदी रङ',700,0xc0c3c2,0x6e7781],['Graphite sport','गाढा खैरो',950,0x343e43,0x78919d],['Bronze machined','काँसे धातु',1200,0xa77b4e,0xebca99]]},
 kit:{en:'Exterior accessories',np:'बाहिरी सामान',items:[['Stock body','मूल ढाँचा',0],['Amber side markers','सुनौलो बत्ती',850,0xf6ac53],['Reflective safety bars','सुरक्षा धर्का',980,0xf8ddaa],['Touring side trim','पार्श्व सजावट',1150,0x8baab0]]},
 textile:{en:'Cabin textile & ornament',np:'क्याबिनको कपडा',items:[['Stock cabin','मूल क्याबिन',0],['Dhaka weave','ढाका बुट्टा',520,0x8d304a,0xecc46e],['Warm charcoal','गाढा खैरो',620,0x26333b,0x9ab0b2],['Indigo mountain','नीलो पहाड',750,0x293b75,0xdde4d9]]}
};
function styleEntry46(v){
 const src=v?.style46,equipped={},bought={};
 for(const [key,c] of Object.entries(styleCatalog46)){
  const a=Array.isArray(src?.bought?.[key])?src.bought[key]:[];
  bought[key]=[...new Set(a.filter(i=>Number.isInteger(i)&&i>0&&i<c.items.length))];
  const e=src?.equipped?.[key];equipped[key]=bought[key].includes(e)?e:0;
 }
 return {equipped,bought};
}
function buyStyle46(s,v,key,i){
 if(!v||!Object.hasOwn(styleCatalog46,key)||!Number.isInteger(i)||!styleCatalog46[key].items[i])return false;
 const row=styleEntry46(v),price=styleCatalog46[key].items[i][2];
 if(i&&!row.bought[key].includes(i)){
  if(!Number.isFinite(s.cash)||s.cash<price)return false;
  s.cash-=price;row.bought[key].push(i);
 }
 row.equipped[key]=i;v.style46=row;return true;
}
function equippedStyle46(v,key){return styleCatalog46[key].items[styleEntry46(v).equipped[key]]}
function palette46(v){const p=equippedStyle46(v,'paint');return p[2]?[p[3],p[4]]:null}
function workshopStyle46(){
 if(!canCustom38())return;
 remember32(workshopStyle46);
 grid(L('Premium vehicle styling','विशेष सवारी सजावट'),modelName(modelID())+' · '+money(state.cash)+'<br>'+L('Styles are unlocked per owned vehicle. Existing paint is restored by selecting Stock.','सजावट प्रत्येक आफ्नै सवारीका लागि हो। मूल विकल्पले पुरानो रङ फर्काउँछ।'),[
 ...Object.keys(styleCatalog46).map(k=>[L(styleCatalog46[k].en,styleCatalog46[k].np)+' · '+L(...equippedStyle46(owned(),k).slice(0,2)),"stylePicker46('"+k+"')"]),
 [L('Back','फर्कनुहोस्'),'return32()']]);
}
function stylePicker46(key){
 if(!canCustom38()||!Object.hasOwn(styleCatalog46,key))return;
 remember32(stylePicker46,[key]);
 const cat=styleCatalog46[key],r=styleEntry46(owned());
 grid(L(cat.en,cat.np),modelName(modelID())+' · '+money(state.cash),[
 ...cat.items.map(([en,np,price],i)=>[L(en,np)+' · '+(i===r.equipped[key]?L('Fitted','जडान'):!i||r.bought[key].includes(i)?L('Fit','जडान गर्नुहोस्'):money(price)),"fitStyle46('"+key+"',"+i+")"]),
 [L('View vehicle','सवारी हेर्नुहोस्'),'closePanel()'],[L('Back','फर्कनुहोस्'),'return32()']]);
}
function fitStyle46(key,i){
 if(!canCustom38())return;
 if(!buyStyle46(state,owned(),key,i))notice(L('Insufficient balance or invalid option','रकम पुगेन वा अमान्य विकल्प'));
 else{
  trim11();applyCustom38();save();
  $('wallet').textContent=money(state.cash);
 }
 stylePicker46(key);
}
// Exterior geometry is attached only to the player detail rig; no added
// traffic entities, collider extent, lighting or material per frame.
function buildFleet46(r,s){
 const family=family46Of(modelID()),v=owned(),style=styleEntry46(v).equipped;
 const {w,h,d,f,b,bus,truck,pick,van}=s,g=r.parts,ink=0x1c2629,silver=0xaeb6b6,accent=vehicleDynamics46(modelID()).accent;
 // Disciplined trim at low body levels; stays inside existing silhouette.
 if(family==='coach'||family==='citybus'){
  for(const a of [-1,1]){
   for(let j=0;j<3;j++){
    const z=(j-1)*d*.42;
    box(ink,a*(w+.021),h*.23,z,.035,.22,Math.min(1.12,d*.26));
    box(silver,a*(w+.047),h*.275,z,.045,.032,.19);
   }
   for(let j=0;j<3;j++)box(family==='citybus'?accent:0x8d9f9f,a*(w+.028),h*.33,d*.68+j*.118,.034,.031,.08);
  }
 }else if(family==='heavytruck'||family==='lighttruck'){
  for(const a of [-1,1]){
   const y=Math.max(.43,h*.20),z=f+(pick||van?2.27:1.80);
   box(ink,a*(w-.11),y,z,.21,.12,.54);
   for(let j=0;j<5;j++)box(silver,a*(w-.012),y+.068,z+(j-2)*.092,.032,.025,.065);
   box(accent,a*(w+.021),h*.36,f+.60,.025,.056,.22);
  }
 }else if(family==='taxi'){
  for(const a of [-1,1]){
   box(ink,a*(w+.018),h*.33,-d*.15,.022,.054,d*.70);
   for(let j=0;j<3;j++)box(accent,a*(w+.036),h*.405,d*.38+j*.105,.026,.052,.095);
  }
 }else{
  for(const a of [-1,1]){
   box(ink,a*(w+.012),h*.29,f+1.2,.03,.13,.48);
   for(let j=0;j<3;j++)box(silver,a*(w+.035),h*.31,f+1.03+j*.125,.021,.023,.081);
   box(accent,a*(w+.035),h*.41,d*.42,.019,.042,.31);
  }
 }
 if(style.kit){
  const color=styleCatalog46.kit.items[style.kit][3],length=truck||pick?Math.min(1.55,d*.8):Math.min(d*1.42,6.6),z=truck||pick?f+1.1:0;
  for(const a of [-1,1]){
   if(style.kit===1)for(let j=0;j<4;j++)box(color,a*(w+.054),h*.28,z+length*(j/3-.5),.034,.063,.15);
   if(style.kit===2)for(let j=0;j<6;j++)box(j%2?0xbc4138:color,a*(w+.056),h*.265,z+length*(j/5-.5),.028,.061,length/8);
   if(style.kit===3){box(color,a*(w+.032),h*.285,z,.052,.06,length);box(ink,a*(w+.035),h*.252,z,.056,.025,length*.94)}
  }
 }
 mesh16(g,'chrome12');
 if(style.rim){
  const [, , ,face,bolt]=styleCatalog46.rim.items[style.rim];
  for(const {wheel,a,R} of r.rollers){
   const rad=R*(truck||bus?.36:.43);
   part(cyl,face,a*(truck||bus?.225:.20),0,0,rad*2,.024,rad*2,pi/2);
   for(let i=0;i<6;i++){
    const ang=i*pi/3;
    part(cyl,bolt,a*(truck||bus?.24:.215),rad*.62*cos(ang),rad*.62*sin(ang),rad*.22,.02,rad*.22,pi/2);
   }
   part(cyl,bolt,a*(truck||bus?.248:.223),0,0,rad*.43,.038,rad*.43,pi/2);mesh16(wheel,'chrome12');
  }
 }
}
let cabBadge46=null,cabBadgeKey46='';
function layoutCab46(id,wide,top){
 const profile=vehicleDynamics46(id),style=equippedStyle46(owned(),'textile'),active=style[2]>0,theme=active?style[3]:0x1b2d35;
 if(!cabBadge46){
  const cv=document.createElement('canvas');cv.width=512;cv.height=96;
  const texture=new T.CanvasTexture(cv);texture.colorSpace=T.SRGBColorSpace;
  cabBadge46=plate21(panel21,new T.MeshBasicMaterial({map:texture,toneMapped:false}));
 }
 const k=[id,theme,active?style[4]:profile.accent,state.ne].join('/');
 if(k!==cabBadgeKey46){
  cabBadgeKey46=k;const tx=cabBadge46.material.map,c=tx.image.getContext('2d');
  const css=h=>'#'+h.toString(16).padStart(6,'0');
  c.fillStyle='#0b1117';c.fillRect(0,0,512,96);
  c.fillStyle=css(theme);c.fillRect(5,5,502,86);
  c.fillStyle=css(active?style[4]:profile.accent);
  if(active)for(let i=0;i<7;i++){
   let x=10+i*17;c.beginPath();c.moveTo(x,48);c.lineTo(x+8,30);c.lineTo(x+16,48);c.lineTo(x+8,66);c.closePath();c.fill();
  }
  c.fillRect(5,8,502,4);c.fillRect(5,84,502,4);
  c.font='bold 29px sans-serif';c.textAlign='center';c.textBaseline='middle';
  c.fillText(profile.badge,active?319:256,49,active?340:465);tx.needsUpdate=true;
 }
 // Low centre fascia, separate from mirrors, navigation, meter and windscreens.
 project21(cabBadge46,-wide*.06,Math.min(-.72,top-.53),wide*.32,.075,.925);
}

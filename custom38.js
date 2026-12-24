// Optional per-vehicle workshop upgrades. No migration is needed for legacy saves.
const catalogCustom38=Object.freeze({
 livery:{en:'Livery',np:'बाहिरी रङ ढाँचा',items:[
  ['Factory','मूल ढाँचा',0],['Himalayan ribbon','हिमाली धर्का',1100,0xea9670,0xf6e5bd],
  ['Valley sunrise','उपत्यकाको सूर्योदय',1450,0xb5373a,0xffc056],['Midnight coachline','गाढा नीलो धर्का',1850,0x303e71,0x91dbce]]},
 decor:{en:'Exterior decor',np:'बाहिरी सजावट',items:[
  ['Factory','मूल सजावट',0],['Amber badge bar','सुनौलो ब्याज बार',580,0xf6b14f],
  ['Brushed bumper fittings','म्याट धातुको बम्पर',830,0x99b1c0]]},
 interior:{en:'Cab interior',np:'क्याबिन सजावट',items:[
  ['Factory','मूल क्याबिन',0],['Walnut fascia','काठको ड्यासबोर्ड',690,0x6a4636,0xe9b075],
  ['Jade dash trim','हरियो ड्यासबोर्ड',820,0x145b55,0xa1dbba],['Indigo dash trim','नीलो ड्यासबोर्ड',1020,0x3e4977,0xb5c3f6]]},
 horn:{en:'Horn',np:'हर्न',items:[
  ['Factory','मूल हर्न',0],['Classic twin-tone','दुई स्वरको हर्न',350,[360,470]],
  ['Deep air chord','गहिरो हावाको हर्न',620,[158,210,315]],['Valley triple chime','तीन स्वरको घण्टी',790,[392,494,587]]]}
});
const customKeys38=Object.keys(catalogCustom38);
function customEntry38(v){
 const raw=v?.custom38, equipped={}, bought={};
 for(const key of customKeys38){
  const n=catalogCustom38[key].items.length;
  const ids=Array.isArray(raw?.bought?.[key])?raw.bought[key]:[];
  bought[key]=[...new Set(ids.filter(i=>Number.isInteger(i)&&i>0&&i<n))];
  const active=raw?.equipped?.[key];
  equipped[key]=bought[key].includes(active)?active:0;
 }
 return {equipped,bought};
}
function canCustom38(){
 return mode==='menu'&&!state.trip&&!lesson&&!!owned();
}
// Validate mode, ownership, option and available balance again at the point of purchase.
function setCustom38(key,id){
 if(!canCustom38()||!customKeys38.includes(key)||!Number.isInteger(id))return false;
 const opt=catalogCustom38[key].items[id];
 if(!opt)return false;
 const v=owned(),row=customEntry38(v);
 if(row.equipped[key]===id)return true;
 if(id&&!row.bought[key].includes(id)){
  if(!Number.isFinite(state.cash)||state.cash<opt[2])return false;
  state.cash-=opt[2];row.bought[key].push(id);
 }
 row.equipped[key]=id;v.custom38=row;save();applyCustom38();
 if($('wallet'))$('wallet').textContent=money(state.cash);
 return true;
}
function customization38(){
 if(!canCustom38())return;
 remember32(customization38);
 const summary=customEntry38(owned()).equipped;
 grid(L('Vehicle style','सवारी सजावट'),modelName(modelID())+' · '+money(state.cash),
  [...customKeys38.map(key=>{
   const c=catalogCustom38[key],o=c.items[summary[key]];
   return [L(c.en,c.np)+' · '+L(o[0],o[1]),"customizationPicker38('"+key+"')"];
  }),...(typeof identity48==='function'?[[L('Fleet name and number plate','सवारीको नाम र नम्बर'),'identity48()']]:[]),...(typeof workshopStyle46==='function'?[[L('Premium paint, wheels & textiles','विशेष रङ, पाङ्ग्रा र कपडा'),'workshopStyle46()']]:[]),[L('Back','फर्कनुहोस्'),'return32()']]);
}
function customizationPicker38(key){
 if(!canCustom38()||!customKeys38.includes(key))return;
 remember32(customizationPicker38,[key]);
 const c=catalogCustom38[key],data=customEntry38(owned());
 const rows=c.items.map(([en,np,price],id)=>{
  const isActive=data.equipped[key]===id, purchased=!id||data.bought[key].includes(id);
  const verb=isActive?L('Fitted','जडान भएको'):purchased?L('Fit','जडान गर्नुहोस्'):
   state.cash>=price?L('Buy & fit','किनेर जडान गर्नुहोस्'):L('Need more money','रकम पुगेन');
  return [L(en,np)+' · '+verb+(purchased?'':' · '+money(price)),
   isActive?'':"fitCustom38('"+key+"',"+id+")"];
 });
 if(key==='horn')rows.push([L('Preview fitted horn','जडान भएको हर्न सुन्नुहोस्'),'previewCustomHorn38()']);
 rows.push([L('Back','फर्कनुहोस्'),'return32()']);
 grid(L(c.en,c.np),modelName(modelID())+' · '+money(state.cash)+'<br>'+
  L('Bought styles can be fitted again free on this vehicle.','किनेको सजावट यही सवारीमा फेरि निःशुल्क जडान गर्न सकिन्छ।'),rows);
}
function fitCustom38(key,id){
 if(!canCustom38())return;
 if(!setCustom38(key,id))notice(L('Unable to fit this option','यो विकल्प जडान हुन सकेन'));
 customizationPicker38(key);
}
let customGear38=null,customCab38=null,customStamp38='',customParent38=null;
function clearCustomGear38(g){
 if(!g)return;
 g.removeFromParent();
 for(const mesh of g.children){mesh.geometry.dispose();mesh.material.dispose()}
}
function applyCustom38(){
 const a=customEntry38(owned()).equipped,q=car(),id=modelID();
 const parent=running9?.g??fleet[state.k],mark=[id,a.livery,a.decor,a.interior].join(':');
 if(customStamp38===mark&&customParent38===parent&&(!customGear38||customGear38.parent===parent)&&(!customCab38||customCab38.parent===cab))return;
 clearCustomGear38(customGear38);clearCustomGear38(customCab38);
 customGear38=customCab38=null;customStamp38=mark;customParent38=parent;
 const w=q.w/2,d=q.l/2,h=q.h, coach=state.k===1;
 const mesh=(g,color,x,y,z,sx,sy,sz,angle=0)=>{
  const m=new T.Mesh(new T.BoxGeometry(sx,sy,sz),new T.MeshPhongMaterial({color,shininess:32}));
  m.position.set(x,y,z);m.rotation.x=angle;g.add(m);
 };
 if(a.livery||a.decor){customGear38=new T.Group();parent.add(customGear38);}
 if(a.livery){
  const [, , ,main,edge]=catalogCustom38.livery.items[a.livery];
  // Freight stripes remain on the cab, not a removable cargo body or trailer.
  const length=coach?q.l-.45:Math.min(1.72,q.l*.42),z=coach?0:-d+.17+length/2,y=h*.365+.12;
  for(const side of [-1,1]){
   mesh(customGear38,main,side*(w+.061),y,z,.026,.105,length);
   mesh(customGear38,edge,side*(w+.064),y-.078,z+.045,.027,.037,length*.92);
   if(a.livery!==3)mesh(customGear38,edge,side*(w+.064),y+.095,z-length*.33,.027,.041,length*.29,side*.14);
  }
 }
 if(a.decor){
  const color=catalogCustom38.decor.items[a.decor][3];
  for(const side of [-1,1]){
   if(a.decor===1){
    mesh(customGear38,0x302a23,side*w*.53,.54,-d-.168,.30,.089,.10);
    for(let n=-1;n<=1;n++)mesh(customGear38,color,side*w*.53+n*.071,.54,-d-.225,.045,.043,.015);
   }else{
    mesh(customGear38,color,side*w*.72,.51,-d-.162,.38,.075,.094);
    mesh(customGear38,color,side*w*.73,.54,d+.157,.28,.052,.068);
   }
  }
 }
 if(a.interior){
  const [, , ,main,edge]=catalogCustom38.interior.items[a.interior];
  customCab38=new T.Group();cab.add(customCab38);
  mesh(customCab38,main,0,-.325,-.685,1.40,.068,.023);
  mesh(customCab38,edge,0,-.309,-.668,1.35,.016,.014);
  for(const side of [-1,1])mesh(customCab38,edge,side*.55,-.310,-.655,.025,.034,.015);
 }
}
function customHorn38(){
 const id=customEntry38(owned()).equipped.horn;
 const notes=catalogCustom38.horn.items[id]?.[3];
 if(!notes)return false;
 if(id===3)notes.forEach((hz,i)=>setTimeout(()=>tone(hz,.22,.0475,'triangle'),i*110));
 else notes.forEach(hz=>tone(hz,id===2?.49:.33,.039,id===2?'sawtooth':'triangle'));
 return true;
}
function previewCustomHorn38(){
 if(!canCustom38())return;
 initSound();
 // Do not invoke the traffic-response horn while previewing in the garage.
 if(!customHorn38())airHorn19();
}

function showCustom38(){if(typeof applyIdentity48==='function')applyIdentity48(fleet[state.k]);if(typeof bodyScuffs48==='function')bodyScuffs48(fleet[state.k],mode==='menu'?null:tr);if((customGear38&&!customGear38.parent)||(customCab38&&!customCab38.parent))applyCustom38();if(customGear38)customGear38.visible=true;if(customCab38)customCab38.visible=true;}

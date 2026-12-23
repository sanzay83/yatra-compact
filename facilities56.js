// Dedicated first-person facility interiors. These are separate parked
// service scenes, not continuously connected buildings or real floor plans.
const facilityLayouts56={
 terminal:{title:'Bus terminal',np:'बस टर्मिनल',colors:[0xc4c3b5,0x526d7c,0x9c9c8c],desks:[
  {key:'tickets',label:'Ticket & dispatch office',np:'टिकट र डिस्प्याच',x:-3.8,z:-3.6,act:'dispatch'},
  {key:'food',label:'Snack counter',np:'खाजा पसल',x:3.8,z:-3.6,act:'life'}],
  furniture:[[-4.9,-3.6,1.2,2.4,'desk'],[4.9,-3.6,1.2,2.4,'desk'],[-3.9,1.1,2.5,.7,'bench'],[3.9,1.1,2.5,.7,'bench'],[-3.9,3.3,2.5,.7,'bench'],[3.9,3.3,2.5,.7,'bench']]},
 garage:{title:'Vehicle garage',np:'सवारी कार्यशाला',colors:[0xb9b4a1,0x606e65,0x777d79],desks:[
  {key:'parts',label:'Parts and mechanic',np:'मर्मत काउन्टर',x:-3.8,z:-3.7,act:'work'},
  {key:'repair',label:'Body & lamp repair',np:'बडी र बत्ती',x:3.8,z:-3.7,act:'body'}],
  furniture:[[-4.9,-3.7,1.2,2.4,'desk'],[4.9,-3.7,1.2,2.4,'desk'],[-3.85,1.4,2.55,3.55,'rig'],[3.85,1.4,2.4,3.7,'tools']]},
 fuel:{title:'Fuel station shop',np:'इन्धन केन्द्र पसल',colors:[0xe5ded0,0x357f73,0xb8b5aa],desks:[
  {key:'cashier',label:'Fuel / charging cashier',np:'इन्धन र चार्ज',x:-3.8,z:-3.7,act:'fuel'},
  {key:'snacks',label:'Food & rest counter',np:'खाजा र आराम',x:3.8,z:-3.7,act:'life'}],
  furniture:[[-4.9,-3.7,1.2,2.4,'desk'],[4.9,-3.7,1.2,2.4,'desk'],[-3.8,.9,2.1,2.2,'shelves'],[3.8,.9,2.1,2.2,'shelves'],[-4.2,3.7,1.3,.7,'bench'],[4.2,3.7,1.3,.7,'bench']]}
};
const facilityWalls56=[[-6,0,.2,14],[6,0,.2,14],[0,-7,12,.2],[0,7,12,.2]];
function facilityEligible56(kind,loc,pump=false){
 return !!loc&&!!facilityLayouts56[kind]&&(kind==='terminal'?loc.kind==='terminal':kind==='fuel'?!!pump:loc.kind==='road'||!!loc.marked||!!loc.ownedBase);
}
function facilityRows56(loc){
 const pump=typeof stationReady45==='function'&&stationReady45();
 return Object.keys(facilityLayouts56).filter(k=>facilityEligible56(k,loc,pump)).map(k=>[L('Enter '+facilityLayouts56[k].title,facilityLayouts56[k].np),"startRoom52('"+k+"')"]);
}
function clearFacility56(layout,x,z){
 if(!layout||!Number.isFinite(x)||!Number.isFinite(z)||Math.abs(x)>5.72||Math.abs(z)>6.72)return false;
 return [...facilityWalls56,...layout.furniture].every(([a,b,w,d])=>Math.abs(x-a)>w*.5+.24||Math.abs(z-b)>d*.5+.24);
}
function buildFacility56(s){
 const p=s.layout56,g=s.scene=new T.Scene();g.background=new T.Color(0x8ba1a6);
 g.add(new T.HemisphereLight(0xfff8e6,0x809899,2.05));const sun=new T.DirectionalLight(0xfff2d4,1.45);sun.position.set(2,6,-4);g.add(sun);
 const [wall,trim,floor]=p.colors,B=(c,x,y,z,w,h,d)=>roomBox52(g,c,x,y,z,w,h,d);
 B(floor,0,-.12,0,12,.24,14);
 for(const [x,z,w,d] of facilityWalls56){B(wall,x,1.6,z,w,3.2,d);B(trim,x,.37,z,w+.023,.74,d+.023)}
 B(0xd2d4cb,0,3.27,0,12,.14,14);
 for(const z of [-4,0,4])for(const x of [-3,3])B(0xfff5d2,x,3.16,z,1.7,.06,.24);
 // Painted guidance is coplanar with the floor; no collider.
 for(let z=-5.7;z<5.7;z+=.8)B(0xe2c266,0,.009,z,.06,.018,.38);
 for(const [x,z,w,d,type] of p.furniture){
  if(type==='desk'){
   B(0x526164,x,.53,z,w,1.06,d);B(0xadb3ab,x,1.09,z,w+.04,.09,d+.03);
   B(0x1b3339,x,1.27,z,w*.4,.28,.36);B(0x93b7bb,x,1.43,z,w*.38,.25,.018)
  }else if(type==='bench'){
   B(0x5b6f74,x,.26,z,w,.52,d);B(0xb38f5d,x,.56,z,w,.1,d);B(0x3e5e69,x,.8,z-d*.38,w,.46,.14)
  }else if(type==='rig'){
   // Original non-drivable demonstration microbus shape on a mechanic lift.
   B(0x586064,x,.13,z,w,.26,d);
   B(0x62747c,x,.58,z,w*.77,.62,d*.9);
   B(0xddd7c5,x,1.27,z,w*.75,1.03,d*.86);
   B(0x385363,x,1.68,z-d*.452,w*.68,.38,.04);
   for(const a of [-1,1])for(const q of [-.24,.24]){
    B(0x252b2c,x+a*w*.41,.53,z+q*d,.19,.53,.55);
    B(0x5e8992,x+a*w*.384,1.51,z+q*d,.05,.4,d*.36)
   }
  }else{
   B(0x465b5b,x,.68,z,w,1.36,d);B(0x8d8e80,x,1.37,z,w+.04,.11,d+.04);
   for(let j=0;j<4;j++)B(type==='tools'?0x878e96:[0xdeb45a,0x62968b,0xb55a43,0x527ea0][j],x-w*.29+j*w*.19,1.55,z,.22,.24,.25)
  }
 }
 for(const desk of p.desks){const sign=desk.x<0?-1:1;roomSign52(g,desk.label,desk.np,sign*5.86,2.18,desk.z,sign<0?Math.PI/2:-Math.PI/2)}
 roomSign52(g,p.title,p.np,0,2.47,-6.86,0);
 roomSign52(g,'Exit to vehicle','गाडीमा फर्कनुहोस्',0,2.47,6.86,Math.PI);
 if(s.facility56==='terminal'){
  roomSign52(g,'DEPARTURES · CHECK DISPATCH','प्रस्थान',0,1.85,-6.85,0);
 }else if(s.facility56==='garage'){
  roomSign52(g,'WORKSHOP · PARKING BRAKE','सुरक्षित मर्मत',0,1.85,-6.85,0);
 }else roomSign52(g,'FUEL · CHARGE · SHOP','इन्धन · चार्ज',0,1.85,-6.85,0);
 s.camera=new T.PerspectiveCamera(66,innerWidth/innerHeight,.08,30);
}

// Close-range vehicle refinements. Nothing here changes dimensions, wheel pivots,
// collision geometry or ownership. All meshes are bounded, shared or batched.
function paint52(){
 const p=new T.MeshPhysicalMaterial({vertexColors:true,side:T.DoubleSide,metalness:.32,roughness:.23,clearcoat:.96,clearcoatRoughness:.125,envMap:custom12.probe??=maps21.reflect,envMapIntensity:1.08});
 p.userData.shared12=true;
 return finish33(p,false);
}
let optical52=null;
function lens52(){
 if(!optical52){
  optical52=new T.MeshPhysicalMaterial({map:maps21.optics,side:T.DoubleSide,metalness:.12,roughness:.19,clearcoat:1,clearcoatRoughness:.065,envMap:maps21.reflect,envMapIntensity:.65});
  optical52.userData.shared12=true;
 }
 return optical52;
}
let tireMaterial52=null;
function tyreDecal52(){
 if(tireMaterial52)return tireMaterial52;
 const c=document.createElement('canvas');c.width=c.height=256;
 const a=c.getContext('2d');a.clearRect(0,0,256,256);a.translate(128,128);
 a.strokeStyle='#666663';a.lineWidth=1.2;
 for(const radius of [111,115,98]){a.beginPath();a.arc(0,0,radius,0,Math.PI*2);a.stroke()}
 a.font='bold 10px Arial';a.textAlign='center';a.textBaseline='middle';a.fillStyle='#898985';
 for(const [words,start] of [['RADIAL',-.35],['ALL SEASON',Math.PI-.55]]){
  for(let j=0;j<words.length;j++){const v=start+j*.095;a.save();a.rotate(v);a.translate(0,-105);a.fillText(words[j],0,0);a.restore()}
 }
 a.strokeStyle='#777772';
 for(let j=0;j<24;j++){a.save();a.rotate(j*Math.PI/12);a.beginPath();a.moveTo(0,-111);a.lineTo(0,-114);a.stroke();a.restore()}
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 tireMaterial52=new T.MeshStandardMaterial({map,transparent:true,depthWrite:false,roughness:.93,metalness:0,side:T.DoubleSide});
 tireMaterial52.userData.shared12=true;
 return tireMaterial52;
}
function hardware52(s,rollers){
 // A conservative free interval, strictly away from the wheel arch and rear hitch.
 if(!s.truck||s.i===5||s.i===6||s.i===11||s.i===10)return null;
 const lo=s.f+2.73,hi=s.d-.67;
 for(let z=lo+.5;z+.5<=hi;z+=.24){
  if(Math.abs(z-.21)>1.19&&rollers.every(o=>Math.abs(o.z-z)>o.R+.61))return {z,len:Math.min(1.05,hi-z+.5)};
 }
 return null;
}
function detailsVehicle52(r,s,traffic){
 if(traffic||!r?.body||!r?.rollers?.length)return;
 const {w,d,f,belt,van,bus,truck,i}=s;
 // Decals follow each independently rotating wheel, never the fixed body.
 for(const {a,R,wheel} of r.rollers){
  if(!wheel||!(R>0))continue;
  const m=new T.Mesh(new T.PlaneGeometry(2*R,2*R),tyreDecal52());
  m.rotation.y=a*Math.PI/2;m.position.x=a*.135;
  m.userData.detail52=true;wheel.add(m);
 }
 // New trim is deliberately applied only to procedurally shaped vehicles.
 // Imported reference bodies may have different silhouettes and fitment.
 if(typeof ref25==='function'&&ref25(modelID())||i===11||i===5)return;
 const parts=group16(r.parts);parts.userData.detail52=true;
 for(const a of [-1,1]){
  // Recessed marker lens housing, twin nickel fasteners and tiny reflector ribs.
  // Coordinates are aligned to the existing sill, not the glazing or doorway.
  const y=van?.70:bus?.71:.66,z=van?d-.74:bus?d-.84:f+1.66;
  box(0x171b1c,a*(w+.016),y,z,.032,.115,.205);
  box(0x98621e,a*(w+.037),y,z,.018,.083,.168);
  for(let j=-2;j<=2;j++)box(0xd5a448,a*(w+.049),y,z+j*.026,.008,.059,.011);
  for(const k of [-1,1])box(0xa2a8ab,a*(w+.045),y,z+k*.090,.012,.015,.013);
  if(van){
   // Pressed rubber step, with raised anti-slip tread inset beneath the door.
   const z=f+1.18,Y=.335;
   box(0x262b2c,a*(w-.078),Y,z,.133,.036,.49);
   for(let j=0;j<5;j++)box(0x777d7b,a*(w-.078),Y+.021,z-.17+j*.085,.105,.009,.018);
  }
  const tank=hardware52(s,r.rollers);
  if(tank){
   // Rounded diesel reservoir, strap buckles and filler neck, inside wheel envelope.
   const x=a*(w-.37),y=.69,z=tank.z,l=tank.len;
   part(cyl,0x89918e,x,y,z,.386,l,.386,0,0,Math.PI/2);
   for(const k of [-1,1]){
    part(cyl,0x333b3c,x,y,z+k*l*.31,.414,.055,.414,0,0,Math.PI/2);
    box(0xb1b7b2,x+a*.204,y+.061,z+k*l*.31,.032,.106,.076);
   }
   line16(0x727c7d,[x,y+.17,z-.22],[x+a*.11,y+.27,z-.22],.055);
   box(0x232929,x+a*.11,y+.275,z-.22,.086,.036,.082);
  }
 }
 const mesh=mesh16(parts);if(mesh){mesh.userData.detail52=true;mesh.receiveShadow=true;mesh.castShadow=false;}
}

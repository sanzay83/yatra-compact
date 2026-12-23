// Original microbus-specific close-up geometry, built from existing body
// dimensions and confined to the authored paint/collision envelope.
let microExterior54=null;
function microbusExterior54(r,s,traffic){
 if(traffic||!r?.parts||modelID()!==0||s.i!==0)return;
 const {w,d,f,belt,top}=s,trim=group16(r.parts);trim.userData.detail52=true;microExterior54=trim;
 // Recessed lower air intake, finite louvres and fasteners; follows nose crown.
 for(let j=-6;j<=6;j++){
  const x=j*w*.058,z=f-.125+.095*(x/w)**2+.072*(x/w)**8;
  box(0x20282a,x,.562,z-.009,w*.053,.106,.017);
  box(0x686f70,x,.606,z-.021,w*.052,.014,.013);
 }
 // Rear washer nozzle and wiper mechanism below the glass.
 const z=d+.09,y=belt+.122,x=-w*.27;
 bead12(0x262e31,x,y,z,.075,.07,.04);
 line16(0x141b1f,[x,y,z+.013],[x+w*.38,y+.24,z+.023],.023);
 line16(0x343b3b,[x+w*.17,y+.10,z+.027],[x+w*.67,y+.42,z+.027],.032);
 for(const sign of [-1,1]){
  // Small independent fixing points near hatch perimeter; clear of tail lamps.
  box(0xaeb7b7,sign*w*.49,top-.145,d+.054,.045,.034,.022);
  box(0x333e40,sign*w*.49,top-.145,d+.069,.018,.014,.011);
 }
 const m=mesh16(trim);if(m){m.userData.detail52=true;m.castShadow=false}
}
let microCab54=null;
// The fascia already holds physical mirrors and animated wheel. Add an original
// moulded console and vent controls on the passenger side of its right-hand-drive
// layout. The group is small, instanced, and never intercepts touch input.
function microCabDesign54(){
 const rows=[];
 const box=(color,x,y,z,w,h,d)=>rows.push({color,p:[x,y,z],s:[w,h,d]});
 box(0x1e2428,0,0,0,.55,.205,.052);
 box(0x566065,0,.076,.025,.53,.035,.027);
 for(const x of [-.145,.145]){
  box(0x111619,x,.026,.037,.238,.074,.026);
  for(let j=-2;j<=2;j++)box(0x545c5d,x,.025+j*.012,.056,.215,.006,.009);
  box(0x959c9d,x,.027,.063,.025,.033,.008);
 }
 for(let j=0;j<5;j++){
  const x=(j-2)*.102;
  box(j===2?0x7b2824:0x333d42,x,-.052,.032,.078,.047,.026);
  box(j===2?0xca6d56:0x88999e,x,-.066,.048,.051,.005,.005);
 }
 return rows;
}
function fitMicroCab54(){
 if(microExterior54)microExterior54.visible=!state.eco&&state.quality>0&&perfTier42()<2&&!window.safe11;
 const show=!!cab.visible&&modelID()===0&&!state.eco&&state.quality>0&&!window.safe11&&perfTier42()<2;
 if(!show){if(microCab54)microCab54.visible=false;return}
 if(!microCab54){
  const rows=microCabDesign54(),geo=new T.BoxGeometry(1,1,1),mat=new T.MeshBasicMaterial({color:0xffffff,toneMapped:false});
  microCab54=new T.InstancedMesh(geo,mat,rows.length);const o=new T.Object3D();
  for(const [i,v] of rows.entries()){o.position.set(...v.p);o.scale.set(...v.s);o.updateMatrix();microCab54.setMatrixAt(i,o.matrix);microCab54.setColorAt(i,new T.Color(v.color))}
  microCab54.instanceMatrix.needsUpdate=true;microCab54.instanceColor.needsUpdate=true;panel21.add(microCab54);
 }
 const d=.91;microCab54.position.set(-camera.aspect*.43*d,-.65*d,-d);microCab54.scale.setScalar(d*.81);microCab54.visible=true;
}

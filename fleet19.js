// Yatra 1.8. Dimensions in local vehicle space. Fixed details merge into the existing finish batches.
const damage19={value:0},profiles19=[
 ['RIVER   •   12',0x13898c,0x193441],['SAGARMATHA   •   34',0xd9a550,0x202730],
 ['CARRIER   •   4T',0xf49d36,0x432f29],['QUARRY   •   10T',0xf79828,0x343235],
 ['TRANSIT   •   14T',0x9bcccf,0x234355],['TRACTOR   •   20T',0xc8cdd1,0x282934],
 ['TRAIL   •   4×4',0xc68550,0x332d2b],['LUXE   •   32',0xd7a25e,0x301e28],
 ['CITY   •   EV',0x3de2c2,0x133c43],['SCHOOL   •   30',0xffc947,0x24282c],['EXPRESS   •   2T',0xd89249,0x313944],['VALLEY   •   TAXI',0xfbb825,0x222427]
]
function vehicle19(r,s){
 const {i,w,h,f,b,d,belt,top,low,rake,c,accent,bus,truck,van}=s,g=r.parts
 const ink=0x111c23,al=0xc5cdd4,gold=0xe6ac48,bone=0xf4eeda
 structure20(r,s)
 // Paired sidewall ribs, directional wear bars, flexible shocks on each axle.
 for(let v of r.rollers){
  let {a,z,hub,wheel,R}=v
  for(let j=0;j<24;j++){
   const t=j*pi/12
   box(0x363639,a*.128,R*.799*cos(t),R*.799*sin(t),.009,.031,.011,0,0,t)
   if(j%3===0)box(0x616162,a*.127,R*.739*cos(t),R*.739*sin(t),.009,.015,.055,0,0,t)
  }
  mesh16(wheel)
  const damper=v.damper=group16(hub,-a*.286,0,0)
  part(cyl,al,0,.257,0,.035,.29,.035)
  for(let j=0;j<6;j++)part(cyl,j%2?0x394044:0x946133,0,j*.034,0,.098,.031,.098)
  mesh16(damper,'chrome12')
 }
 r.blink19=[];r.running19=[]
 for(let a of [-1,1]){
  const y=truck?.862:bus?.953:.895
  box(0xff8819,a*(w-.103),y,f-.115,.037,.117,.024)
  box(0xffb91e,a*(w+.054),belt-.191,f+.36,.023,.066,.142)
  const indicator=batch(r.body)
  indicator.material=new T.MeshBasicMaterial({color:0xffa60f})
  r.blink19.push(indicator)
  for(let n=0;n<9;n++)box(bone,a*(w-.432+n*.037),y+.088+(bus?.145:.029)*(n/8)**2,f-.129+.042*(n/8),.036,.014,.012)
  for(let z=f+1.34;z<d-.15;z+=1.69)box(gold,a*(w+.04),bus?.499:.728,z,.025,.046,.092)
  const running=batch(r.body)
  running.material=new T.MeshBasicMaterial({vertexColors:true})
  r.running19.push(running)
 }
 if(bus||i===0){
  const door=r.devices[0],z=door.start
  r.step19=group16(r.body,-w,.254,z+.52)
  box(ink,0,0,0,.483,.076,.963)
  for(let j=-2;j<=2;j++)box(0xbab7b0,j*.087,.048,0,.052,.015,.921)
  box(gold,-.242,.013,0,.018,.075,.965)
  mesh16(r.step19)
  box(ink,-w-.027,belt*.56,z+.53,.034,belt-.37,1.038)
  for(let j=0;j<3;j++)box(j===0?gold:0x56676b,-w-.047,.405+j*.211,z+.53,.036,.046,.94)
  box(0xc2c4bc,-w-.052,belt*.68,z+.114,.027,belt*.6,.05)
  r.well19=mesh16(r.body)
 }
}
function fittings19(r,active){
 for(let v of r.rollers){
  if(!v.damper)continue
  v.damper.scale.y=clamp(1+(v.R-v.hub.position.y)*2.2,.64,1.52)
  v.wheel.scale.y=v.wheel.scale.z=active?.flat&&v.a<0&&v.z<0?.88:1
 }
 const open=r.devices[0].panel.position.z-r.devices[0].start
 if(r.step19){
  r.well19.visible=r.step19.visible=open>.035
  r.step19.position.x=-car().w*.5-.17*min(1,open*1.5)
 }
 r.blink19.forEach((o,i)=>o.visible=!!active&&fleet[state.k].userData.lights[i?'R':'L'].visible)
 r.running19.forEach(o=>o.visible=!!active&&!!active.engine&&([8,13,23].includes(modelID())||head.intensity>0))
 damage19.value=(active?.damage||0)/100
}
// RHD dashboard inserts. Reuse the same switch banks across vehicle selections.
const cabs19=[]
function cabin19(){
 for(const [i,[name,trim,base]] of profiles19.entries()){
  let panel=group16(cab)
  cabs19.push(panel)
  box(base,0,-.262,-.673,1.33,.041,.037)
  box(trim,0,-.241,-.649,1.30,.004,.009)
  box(base,.415,-.199,-.68,.217,.087,.014)
  if([2,3,4,5].includes(i)){
   for(let j=0;j<3;j++){
    let x=.345+.067*j
    part(cyl,0x959ca2,x,-.193,-.664,.058,.009,.058,0,0,pi/2)
    part(cyl,0x111c25,x,-.193,-.658,.052,.008,.052,0,0,pi/2)
    box(trim,x,-.188,-.651,.003,.027,.005,.45*j-.6)
   }
  }else if([0,6,10].includes(i)){
   for(let x of [.366,.469]){
    part(cyl,trim,x,-.194,-.665,.078,.009,.078,0,0,pi/2)
    part(cyl,0x1b232e,x,-.194,-.659,.069,.009,.069,0,0,pi/2)
    for(let j=-2;j<=2;j++)box(0x6e7c85,x,-.194+j*.01,-.649,.049,.003,.004)
   }
  }else{
   for(let j=0;j<9;j++)box(j%3?trim:0x5e737b,.333+j*.021,-.187,-.658,.012,.032,.014)
   for(let a of [-1,1])for(let j=0;j<5;j++)box(j%2?base:trim,a*(.565+.016*j),.1,-.839,.019,.435,.018)
  }
  batch(panel)
  label(panel,name,.166,.032,.397,-.226,-.65,'#0d1921','#ffe0a4')
  panel.visible=false
 }
 hands12.forEach(({a,hand})=>{
  for(let j=-2;j<=2;j++)box(0x917451,a*.004+j*.009,-.03,.042,.004,.002,.003)
  box(0x121921,0,-.059,.022,.071,.029,.057)
  if(a<0){
   part(cyl,0xc7974f,0,-.059,.054,.036,.009,.036,0,0,pi/2)
   part(cyl,0x182638,0,-.059,.06,.03,.006,.03,0,0,pi/2)
   box(bone19,0,-.054,.065,.002,.012,.001,.26)
   box(bone19,.004,-.059,.065,.009,.002,.001)
  }
  batch(hand)
 })
}
const bone19=0xe6e7dc
cabin19()


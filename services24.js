// Seats exclude the driver. Freight capacities remain tonnes.
const role24=['Local microbus','Intercity coach','Market freight','Aggregate tipper','Fuel delivery','Container freight','Produce pickup','Sleeper coach','Urban electric bus','School service','Parcel delivery','Taxi hire','Compact taxi','Electric taxi','Commuter shuttle','Regional minibus','4WD hire','Farm delivery','Night coach','Construction haul','Medical transfer','School shuttle','Long-haul freight','Electric microbus']
if(globalThis.yatraBasic63)role24.push("GT sports coupe","Sport road car","RS track car");
const seats24=[12,34,0,0,0,0,0,32,36,30,0,4,3,4,15,23,4,0,32,0,2,10,0,15]
for(let i=0;i<catalogue.length;i++)if(seats24[i])catalogue[i][3]=variantSpecs[i].load=seats24[i]
const reserved24=i=>taxi22(i)||[9,20,21].includes(i)
function passengers24(r){
 if(!r?.loaded||freight9())return 0
 return min(car().load,r.contract?.line28?r.onboard28||0:r.contract?.count??r.onboard24??car().load)
}
function demand24(a,b,r=scheduleTrip39()){
 let maxSeats=car().load
 if(modelID()===20||modelID()===9||modelID()===21)return maxSeats
 return max(1,min(maxSeats,Math.round(maxSeats*(.6+.4*((a*53+b*13+modelID()*11)%23)/22)*demandScale39(r))))
}
function work24(){
 if(state.trip)return busy32()
 const id=modelID()
 if(taxi22(id))return rides21()
 if(reserved24(id))return duty22()
 return board9()
}
function routeOK24(id,n){
 if(reserved24(id))return false
 if(id===8)return n===3
 if([1,7,18,5,4].includes(id))return [1,2,5,6,7,8,9,10,11].includes(n)
 return true
}
function dispatch24(){
 let id=modelID(),list=[]
 if(taxi22(id))list.push(['Ride requests · airport / hotel / city','rides21()'])
 else if(reserved24(id))list.push([role24[id],'duty22()'])
 else{
  list.push(['Terminal assignments','board9()'])
  for(const n of corridorRows39())if(routeOK24(id,n))list.push([corridorName(n)+' · '+corridors[n].at(-1)[0]/1000+L(' km',' किमि'),'routeSelect('+n+')'])
  if(routeOK24(id,0))list.push(['Original routes','routeSelect(0)'])
  if([14,15,17,18,19].includes(id))list.push(['Special work','duty22()'])
 }
 list.push([L('Kathmandu Valley','काठमाडौं उपत्यका'),'valleyMenu27()'],[L('Open World','खुला संसार'),'regionalMenu61()'],['Free drive · '+corridorName(state.region||3),'routeSelect('+(state.region||3)+',true)'],['Change vehicle','fleetMenu22()'],['Close','closePanel()'])
 grid(modelName(id),role24[id]+' · '+payload9(),list)
}
function riders24(g,person,w,d,id){
 const total=seats24[id],bus=state.k===1,cols=bus?4:3
 const rows=Math.ceil(total/cols),first=-d+(bus?2.1:1.83),end=d-.55
 const group=group16(g)
 for(let j=0;j<total;j++){
  const row=Math.floor(j/cols),x=(bus?[-.77,-.37,.37,.77]:[-.64,0,.64])[j%cols]*w
  person(x,first+(end-first)*row/max(1,rows-1),j+1)
  const p=batch(group)
  p.scale.x=bus?.89:.95
 }
 return group
}

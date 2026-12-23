// A non-graphic, offline incident response workflow. All responders are simulated.
// The legacy collision report, repair prices, and insurance settlement remain authoritative.
const responseTimes38=Object.freeze({police:10,ambulance:8,assistance:6})
const cap38=(value,lo=0,hi=100)=>Math.min(hi,Math.max(lo,Number(value)||0))
function damageProfile38(r){
 if(!r)return null
 const total=cap38(r.damage)
 const d=r.damage38??={front:0,rear:0,left:0,right:0,headL:0,headR:0,tyreL:0,tyreR:0,total}
 // Existing repair/service/tow methods update the total; keep components in step with them.
 if(total<d.total){const ratio=d.total?total/d.total:0
  for(const key of ['front','rear','left','right','headL','headR','tyreL','tyreR'])d[key]=cap38(d[key]*ratio)
 }
 d.total=total
 return d
}
function impactDamage38(r,added,speed,face,side){
 const d=damageProfile38(r)
 if(!d||!(added>0))return
 added=cap38(added);speed=cap38(speed);side=cap38(side,-1,1)
 const end=face<0?'rear':'front',edge=side<0?'left':'right',wheel=side<0?'tyreL':'tyreR'
 d[end]=cap38(d[end]+added)
 if(Math.abs(side)>=.32)d[edge]=cap38(d[edge]+added*Math.abs(side))
 if(end==='front'){
  d.headL=cap38(d.headL+added*(.72-.50*side))
  d.headR=cap38(d.headR+added*(.72+.50*side))
 }
 if(Math.abs(side)>=.35||speed>=12)d[wheel]=cap38(d[wheel]+added*(.44+.66*Math.abs(side)))
 d.total=cap38(r.damage)
}
function tyreGrip38(r){
 if(!r?.damage38||r.flat)return 1 // legacy flat tyre already applies its own penalty
 const d=damageProfile38(r)
 return 1-.24*Math.max(d.tyreL,d.tyreR)/100
}
function responseIncident38(r,kind,speed){
 if(!r||!['pedestrian','animal','vehicle','obstacle'].includes(kind))return null
 const previous=r.incident38
 if(previous&&previous.stage!=='closed')return previous // never replace an outstanding response
 const required=kind==='pedestrian'?['police','ambulance']:
  kind==='animal'?['police']:['assistance']
 const incident={kind,speed:cap38(speed),stage:'stop',required,requests:{},hazards:false}
 r.incident38=incident
 return incident
}
function parkedResponse38(r){return !!r?.hand&&Number.isFinite(r.v)&&Math.abs(r.v)<.32}
function responseAction38(r,action){
 const i=r?.incident38
 if(!i||i.stage==='closed'||!parkedResponse38(r))return false
 if(action==='secure'){if(i.stage!=='stop')return false;i.stage='check';i.hazards=true;return true}
 if(action==='check'){if(i.stage!=='check')return false;i.stage='call';return true}
 if(i.stage!=='call')return false
 if(action==='close'){
  if(!i.required.every(s=>i.requests[s]?.status==='arrived'))return false
  if(Object.values(i.requests).some(s=>s.status==='enroute'))return false
  i.stage='closed';i.hazards=false;return true
 }
 if(!Object.prototype.hasOwnProperty.call(responseTimes38,action)||i.requests[action])return false
 i.requests[action]={status:'enroute',left:responseTimes38[action]}
 return true
}
function responseTick38(r,dt){
 const i=r?.incident38
 if(i?.stage!=='call'||!parkedResponse38(r)||!(dt>0))return false
 let changed=false
 for(const s of Object.values(i.requests))if(s.status==='enroute'){
  s.left=Math.max(0,s.left-Math.min(dt,1))
  if(s.left===0){s.status='arrived';changed=true}
 }
 return changed
}
function vehicleImpact38(r,speed,nx,nz,before,kind){
 if(!r||lesson)return
 const added=Math.max(0,cap38(r.damage)-cap38(before))
 if(added<=0&&!(speed>=6&&!r.incident38))return
 const x=Number(nx)||0,z=Number(nz)||0,yaw=Number(r.yaw)||0
 const f=(x*Math.sin(yaw)+z*Math.cos(yaw))>=0?1:-1
 const side=z*Math.sin(yaw)-x*Math.cos(yaw)
 impactDamage38(r,added,speed,f,side)
 if(speed>=6)responseIncident38(r,kind==='vehicle'?'vehicle':'obstacle',speed)
}
function roadUserImpact38(r,kind,speed,before){
 if(!r||lesson)return
 impactDamage38(r,Math.max(0,cap38(r.damage)-cap38(before)),speed,1,0)
 responseIncident38(r,kind,speed)
}
function incidentTick38(dt){
 if(!lesson&&responseTick38(tr,dt)){
  notice(L('Simulated responder arrived · Pause → Incident response','अभ्यास सेवा आइपुग्यो · रोक्नुहोस् → घटना व्यवस्थापन'))
  save()
 }
}
function incidentMenuRow38(){
 return mode==='pause'&&tr&&!lesson?[[L('Incident response','घटना व्यवस्थापन'),'incidentMenu38()']]:[]
}
function incidentMenu38(){
 if(mode!=='pause'||!tr||lesson)return
 const i=tr.incident38,rows=[],parts=[L('Simulation only. No real emergency calls are placed.','यो खेलको अभ्यास हो। वास्तविक आपतकालीन फोन हुँदैन।')]
 const labels={police:L('Police','प्रहरी'),ambulance:L('Ambulance','एम्बुलेन्स'),assistance:L('Roadside assistance','सडक सहायता')}
 if(!i||i.stage==='closed')parts.push(i?L('Response completed.','घटना व्यवस्थापन पूरा भयो।'):L('No active incident.','सक्रिय घटना छैन।'))
 else{
  if(!parkedResponse38(tr))parts.push(L('Stop in a safe place and apply the parking brake.','सुरक्षित ठाउँमा रोकेर पार्किङ ब्रेक लगाउनुहोस्।'))
  else if(i.stage==='stop')rows.push([L('Secure scene · switch on hazards','सुरक्षित बनाउनुहोस् · हाजार्ड बत्ती'),'incidentChoose38("secure")'])
  else if(i.stage==='check')rows.push([L('Check the scene and occupants','घटना स्थल र यात्रु जाँच्नुहोस्'),'incidentChoose38("check")'])
  else {
   for(const key of Object.keys(labels)){
    const s=i.requests[key]
    if(s)parts.push(labels[key]+' · '+(s.status==='arrived'?L('Arrived','आइपुग्यो'):L('On the way','बाटोमा')+' '+Math.ceil(s.left)+' s'))
    if(!s)rows.push([labels[key]+(i.required.includes(key)?' *':'')+' · '+L('Request','बोलाउनुहोस्'),'incidentChoose38("'+key+'")'])
   }
   if(Object.values(i.requests).some(s=>s.status==='enroute'))rows.push([L('Wait in cab with parking brake set','पार्किङ ब्रेक लगाएर क्याबमा पर्खनुहोस्'),'resume()'])
   if(i.required.every(key=>i.requests[key]?.status==='arrived')&&!Object.values(i.requests).some(s=>s.status==='enroute'))
    rows.push([L('Complete response','घटना व्यवस्थापन सक्नुहोस्'),'incidentChoose38("close")'])
  }
 }
 const d=tr.damage38&&damageProfile38(tr)
 if(d)parts.push(incidentDamageText38(tr))
 grid(L('Incident response','घटना व्यवस्थापन'),parts.filter(Boolean).join('<br>'),rows.concat([
  [L('Reports, insurance and tow','प्रतिवेदन, बीमा र टो'),'reports32()'],
  [L('Repair and roadside support','मर्मत र सडक सहायता'),'emergency31()'],
  [L('Back','फर्कनुहोस्'),'return32()']]))
}
function incidentChoose38(action){
 if(mode!=='pause'||!tr||lesson)return
 if(responseAction38(tr,action))save()
 incidentMenu38()
}
function incidentDamageText38(r){
 if(!r?.damage38)return ''
 const d=damageProfile38(r),out=[]
 if(Math.max(d.front,d.rear,d.left,d.right)>=12)out.push(L('Bodywork','बडी')+' '+Math.round(Math.max(d.front,d.rear,d.left,d.right))+'%')
 if(Math.max(d.headL,d.headR)>=12)out.push(L('Headlight','हेडलाइट')+' '+Math.round(Math.max(d.headL,d.headR))+'%')
 if(Math.max(d.tyreL,d.tyreR)>=10)out.push(L('Tyre','टायर')+' '+Math.round(Math.max(d.tyreL,d.tyreR))+'%')
 return out.join(' · ')
}
function incidentHud38(r){
 if(!r||lesson)return
 const el=$('condition'),detail=incidentDamageText38(r)
 if(detail)el.textContent+=' • '+detail
 if(r.incident38&&r.incident38.stage!=='closed')el.textContent+=' • '+L('Pause → Incident response','रोक्नुहोस् → घटना व्यवस्थापन')
}
function incidentLights38(m,r,t,light){
 const groups=m?.userData?.lights
 if(!groups)return
 const d=r?.damage38&&damageProfile38(r),active=!!r&&!lesson
 if(active&&d&&light.intensity>0){
  light.intensity*=1-(d.headL+d.headR)*.0043
  light.distance*=1-Math.max(d.headL,d.headR)*.004
 }
 for(const o of groups.beam?.children||[]){
  const severity=active&&d?(o.position.x<0?d.headL:d.headR):0
  // Always restore on a repaired/fresh trip as the same rig is reused from the fleet.
  o.visible=severity<84&&(severity<48||(Math.floor(t/125)%5)!==0)
 }
 if(active&&r.incident38?.hazards)for(const key of ['L','R'])if(groups[key])groups[key].visible=t%880<440
}
function incidentWheels38(rollers,r){
 const active=!!r&&!lesson,d=active&&r.damage38&&damageProfile38(r)
 for(const item of rollers||[]){
  if(!item?.hub?.scale)continue
  const severity=d?(item.a<0?d.tyreL:d.tyreR):0
  item.hub.scale.y=1-.14*severity/100 // flatten in chassis space, not rotating wheel space
 }
}
// Feed this offset into the existing pose16 shell deformation pass. It is relative
// to the already-reset original geometry, so nothing accumulates frame over frame.
function incidentPanelDent38(d,x,y,z,w,len,h){
 if(!d||!(w>0&&len>0&&h>0))return 0
 const damage=x<0?d.left:d.right
 if(!(damage>0))return 0
 const edge=cap38((Math.abs(x)-w*.65)/(w*.35),0,1)
 const centre=cap38(1-Math.abs(z)/(len*.43),0,1)
 const belt=cap38(1-Math.abs(y-h*.44)/(h*.36),0,1)
 return Math.sign(x)*Math.min(.23,w*.17)*damage/100*edge*centre*belt
}

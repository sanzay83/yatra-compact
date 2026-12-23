// Local dispatch. A trip stores the agreed quote and both stops, independent of the board.
let offers21=[],page21=0
const names21=[['Asha','आशा'],['Nabin','नवीन'],['Pema','पेमा'],['Suman','सुमन'],['Rita','रीता'],['Amrit','अमृत'],['Tara','तारा'],['Milan','मिलन'],['Binita','बिनिता'],['Sujan','सुजन']]
const guest21=c=>L(...names21[c.guest])
function rides21(next=false,base=null){
 if(!state.trip&&(!taxi22(modelID())&&!canDrive41(11)||taxi22(modelID())&&!canDrive41()))return vehicle35(taxi22(modelID())?modelID():11);
 if(state.trip&&!remote22)return busy32()
 if(next)page21++
 const home=remote22?lots.reduce((a,b,i)=>dist8(tr.x,-tr.s,b.x,b.z)<dist8(tr.x,-tr.s,lots[a].x,lots[a].z)?i:a,0):base??(next?offers21[0]?.home:null)??state.drop21??0,serial=page21+(state.rides21||0)
 const near=lots.map((l,i)=>[i,dist8(l.x,l.z,lots[home].x,lots[home].z)]).filter(([i])=>i!==home&&(i>=first27)===(home>=first27)).sort((a,b)=>a[1]-b[1])
 offers21=Array.from({length:4},(_,j)=>{
  const k=serial*3+j,origin=j?near[(k*3+j)%6][0]:home
  const choices=lots.map((l,i)=>[i,dist8(l.x,l.z,lots[origin].x,lots[origin].z)]).filter(([i])=>i!==origin&&i!==home&&(i>=first27)===(home>=first27)).sort((a,b)=>a[1]-b[1])
  const goal=choices[(serial*2+j*5)%choices.length][0]
  let distance=Math.round(route8(...junctions[lots[origin].id],lots[goal].id).distance+(short30&&lots[origin].area&&lots[goal].area?lots[origin].reach30+lots[goal].reach30:125))
  let gross=Math.round((149+distance*.46)*(1+(k%5)*.021)/10)*10
  return offersDecor22({taxi21:true,guest:k%names21.length,count:1+(k*7)%seats24[taxi22(modelID())?modelID():11],origin,goal,distance,order:[origin,goal],index:0,gross,limit:gross+10*(1+(k%4)),home},j,k)
 })
 list21()
}
function list21(){
 let n=state.rides21||0
 let note=n?n+L(' rides',' यात्रा')+'   ·   ★ '+(state.stars21/n).toFixed(1):L('Offline rides','अफलाइन यात्रा')
 grid(L('Yatra Taxi','यात्रा ट्याक्सी'),(offers21[0]?.air28?L('Airport transfers','विमानस्थल ट्याक्सी'):L('Starting at ','सुरु ')+stopName(offers21[0]?.home??state.drop21??0))+'   ·   '+note,
 offers21.map((c,i)=>['<span class="pair21">'+portrait22(c)+'<b>'+guest21(c)+'  ·  '+c.count+' '+L(c.count===1?'rider':'riders','यात्रु')+' · ★ '+(4.5+c.guest%6*.1).toFixed(1)+'</b><strong>'+money(c.gross)+'</strong></span><span class="journey21">'+stopName(c.origin)+' → '+stopName(c.goal)+'</span><span class="journey21">'+(c.transfer22||'City')+' · '+c.period22+' · '+c.pay22+' · ×'+(c.surge31||1).toFixed(2)+'</span>','bid21('+i+')'])
 .concat([[L('Choose pickup & drop-off','चढ्ने र ओर्लिने ठाउँ'),'custom32()'],offers21[0]?.air28?[L('Local rides','स्थानीय अनुरोध'),'rides21(false,first27+15)']:[L('New requests','नयाँ अनुरोधहरू'),'rides21(true)'],[remote22?'Resume drive':L('Back to garage','ग्यारेजमा फर्कने'),'back22()']]))
 $('panel').classList.add('taxi21')
}
function bid21(i,add=0,send=false){
 const c=offers21[i];if(!c||state.trip&&!remote22)return
 if(stale31(c))return
 personality32(c);remember32(bidBack32,[i])
 const fare=c.gross+add,offered=send?min(fare,c.limit):c.gross
 let msg=send?(fare>c.limit?L('Passenger counteroffer','यात्रुको प्रतिप्रस्ताव'):L('Passenger accepted','यात्रुले स्वीकार गर्नुभयो')):L('Passenger offer','यात्रुको प्रस्ताव')
 let d=line('Rider',moods32[c.mood32][0])+'<span class="bubble22">'+guest21(c)+' · '+(send?(fare>c.limit?'Could we settle on '+money(offered)+'?':'That works. See you there!'):'Please pick us up at '+stopName(c.origin)+'.')+'</span>'+line(L('Pick up','चढाउने'),stopName(c.origin))+line(L('Drop off','ओराल्ने'),stopName(c.goal))+line(msg,money(offered))+line(L('Estimated running cost','अनुमानित खर्च'),money(estimated35(c.distance)))+line('Offer valid for',Math.max(0,Math.ceil((c.expires31-Date.now())/1000))+' s')
 let choices=[[L('Drive · ','चलाउनुहोस् · ')+money(offered),'take21('+i+','+offered+')'],[L('Other requests','अन्य अनुरोधहरू'),'list21()']]
 if(!send){
  d+=line(L('Your fare','तपाईंको भाडा'),money(fare))
  choices.push(['−  NPR 10','bid21('+i+','+max(0,add-10)+')'],['＋  NPR 10','bid21('+i+','+min(200,add+10)+')'],[L('Send offer','प्रस्ताव पठाउनुहोस्'),'bid21('+i+','+add+',true)'],[L('Decline','अस्वीकार'),'offers21.splice('+i+',1);offers21.length?list21():rides21(true)'])
 }else choices.push([L('Change fare','भाडा बदल्ने'),'bid21('+i+','+add+')'],[L('Decline','अस्वीकार'),'offers21.splice('+i+',1);offers21.length?list21():rides21(true)'])
 grid(guest21(c)+'   ·   '+(c.distance/1000).toFixed(2)+' km',d,choices)
 $('panel').classList.add('fare21')
}
function take21(i,fare){
 const o=offers21[i];if(!o||state.trip&&!remote22||!Number.isInteger(fare)||fare<o.gross||fare>o.limit)return
 if(stale31(o))return
 const c={...o,gross:fare},v=lots[c.home]
 if(remote22){
  if(!unpaid22()||abs(tr.v)>.21)return
  remote22=false;offers21=[];tr.care31=100;tr.start31=tr.clock;tr.issue31=0;tr.contract=c;tr.gross=c.gross;tr.goal=c.origin;tr.free=false;tr.loaded=false;tr.waypoint=null;tr.fines=tr.tickets=0;tr.replenished=tr.fixed=0;tr.closed=-1;tr.daily=null
  resume();save();updateHUD();return
 }
 if(!taxi22(modelID())&&!canDrive41(11))return vehicle35(11)
 if(taxi22(modelID())&&!canDrive41())return vehicle35(modelID());
 if(!taxi22(modelID()))choose9(11)
 state.trip={...quoteTrip(),network:true,free:false,owner:!!owned()?.active,s:-v.z,x:v.x,yaw:v.yaw27??v.a*pi/2,contract:c,loaded:false,goal:c.origin,visited:{},fuel:100,slides:[],gross:c.gross,closed:-1}
 offers21=[];start();save()
 notice(L('Pick up ','चढाउनुहोस् · ')+guest21(c)+'  ·  '+stopName(c.origin))
}
function taxiHud21(){
 const c=tr.contract
 if(!c?.taxi21||walking||tr.handling||tr.check15||tr.pump11||tr.toll!=null||tr.waypoint!=null||tr.failed)return
 const name=guest21(c)
 $('action').textContent=(tr.loaded?L('Drop off ','ओराल्नुहोस् · '):L('Pick up ','चढाउनुहोस् · '))+name
 if(!tr.trafficMsg&&$('routeHint').hidden){
  $('routeHint').textContent=(tr.loaded?L('To ','गन्तव्य · '):L('Pickup · ','चढाउने · '))+stopName(tr.goal)+' · '+name+' × '+c.count
  show('routeHint',true)
 }
}

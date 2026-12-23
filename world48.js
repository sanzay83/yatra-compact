// Yatra 4.1 road realism. All stations, restrictions and hazard times below
// are fictionalized gameplay. New regional routes are compressed, separate maps.
const regionalRoutes48=[
 {id:10,en:'Birgunj · via Hetauda',ne:'हेटौंडा हुँदै वीरगञ्ज',route:[[36,'Kathmandu','काठमाडौं'],[3650,'Naubise','नौबिसे'],[8300,'Malekhu','मलेखु'],[15000,'Mugling','मुग्लिन'],[22400,'Narayanghat','नारायणगढ'],[35000,'Ratnanagar','रत्ननगर'],[45000,'Manahari','मनहरी'],[54000,'Hetauda','हेटौंडा'],[58800,'Pathlaiya','पथलैया'],[60800,'Jitpur','जीतपुर'],[64000,'Birgunj','वीरगञ्ज']],stations:[22800,28400,36500,47000,55600,59600,63000],plain:22100,bridges:[[19100,19300],[26200,26400],[42800,42980],[57000,57140]]},
 {id:11,en:'Janakpur · via Bardibas',ne:'बर्दिबास हुँदै जनकपुर',route:[[36,'Kathmandu','काठमाडौं'],[6000,'Dhulikhel','धुलिखेल'],[10800,'Bhakundebesi','भकुण्डेबेँसी'],[16500,'Nepalthok','नेपालथोक'],[24400,'Khurkot','खुर्कोट'],[30400,'Sindhuligadhi','सिन्धुलीगढी'],[36300,'Sindhuli Bazaar','सिन्धुली बजार'],[44000,'Bardibas','बर्दिबास'],[49000,'Dhalkebar','ढल्केबर'],[53000,'Janakpur','जनकपुर']],stations:[6600,13200,18400,25600,34200,39900,45800,51000],landscape:'bp',bridges:[[11600,11760],[20300,20480],[24200,24360],[39000,39120],[47600,47740]]}
];
for(const r of regionalRoutes48){newCorridors39.push(r);corridors[r.id]=r.route}
const hazardKinds48=['breakdown','construction','diversion','festival','landslide','flood','maintenance','rail'];
function hazardPool48(id,s){
 if(id===3)return ['breakdown','construction','festival','maintenance','diversion'];
 const flat=id===10&&s>22100||id===11&&s>36600||id===5&&s>22100||id===7&&s>22100||id===8&&s>36500;
 return flat?['breakdown','maintenance','festival','flood','rail','construction','diversion']:['breakdown','construction','diversion','landslide','maintenance','festival'];
}
function hazardClosed48(kind){return ['festival','landslide','flood','rail'].includes(kind)}
function hazardWait48(kind){const local=typeof festivalWait50==='function'&&typeof tr!=='undefined'&&tr&&typeof scheduleHour39==='function'&&typeof activeSeason46==='function'&&activeSeason46()!==0?festivalWait50(kind,activeSeason46(),scheduleHour39(tr)):null;if(local!=null)return local;return ({festival:14,landslide:22,flood:20,rail:9,maintenance:13})[kind]||10}
function hazardPeriod48(kind){return ({festival:162,landslide:198,flood:181,rail:102,maintenance:181})[kind]||0}
function hazardText48(kind){
 const m={festival:['Festival procession ahead · Wait behind the closure','जात्रा अगाडि · बन्द स्थानमा पर्खनुहोस्'],landslide:['Landslide clearance ahead · Wait for marshals','पहिरो हटाउने काम · सहायकलाई पर्खनुहोस्'],flood:['Flooded section ahead · Wait for safety clearance','डुबान क्षेत्र · सुरक्षित भएपछि मात्र जानुहोस्'],rail:['Rail crossing · Wait until gate opens','रेल फाटक खुल्दासम्म पर्खनुहोस्'],maintenance:['Road maintenance · Pass slowly or wait','सडक मर्मत · बिस्तारै जानुहोस् वा पर्खनुहोस्']};
 return m[kind]||null
}
function hazardLabel48(kind){return ({festival:['PROCESSION','जात्रा'],landslide:['LANDSLIDE','पहिरो'],flood:['FLOOD','डुबान'],rail:['RAIL CROSSING','रेल फाटक'],maintenance:['MAINTENANCE','मर्मत']})[kind]||null}
// Traffic at mapped local links varies by road class and simulated travel time.
// A single calculation serves all vehicles; queue/collision rules still win.
function trafficSpeed48(e,clock,hour){
 if(!e||!Number.isFinite(e.l)||e.l<=0)return 1;
 const rural=e.ridge||e.mud,minor=e.narrow||e.rank===0,
   business=hour>=8&&hour<11||hour>=16&&hour<19;
 const local=typeof streetSpeed50==='function'?streetSpeed50(e,hour):1;
 if(rural)return (business?.86:.94)*local;
 if(minor)return (business?.75:.87)*local;
 if(e.rank>=3)return (business?.92:1)*local;
 return (business?.9:1)*local
}
function yieldFactor48(a,e,dt){
 // The current road class sets desired headway, not a new collision rule.
 const base=e.narrow||e.ridge?.85:e.rank===0?.88:1;
 return a?.yield11?base*.76:base
}
// Road alternatives choose a lower narrow/local-road penalty or favor arterials.
// This always leaves every connected edge eligible (apart from real closures).
function routeStyle48(r){return r?.wideRoute48===true?1:0}
function pathCost48(edge,style){
 if(style!==1)return 1;
 if(edge.narrow||edge.rank===0)return 2.4;
 if(edge.rank===1)return 1.7;
 if(edge.rank===2)return 1.16;
 return 1
}
function toggleRoute48(){
 if(!state.trip||!state.trip.network)return;
 state.trip.wideRoute48=!routeStyle48(state.trip);
 save();
 if(typeof atlas8!=='undefined'&&atlas8&&atlas19?.redraw)atlas19.redraw();
 else if(worldEligible46(state.trip))openWorldMenu46()
}
function routeLabel48(r){return routeStyle48(r)?L('GPS · Main roads preferred','जीपीएस · मुख्य सडक प्राथमिकता'):L('GPS · Standard route','जीपीएस · सामान्य मार्ग')}
// Pothole / drainage decoration is a small fixed mesh on mapped verges.
// It is cosmetic, not a second collision surface.
function roadsideDetail48(c,e){
 if(e.bridge||e.deck29||e.narrow||e.l<66||e.i%5!==0||!Number.isFinite(e.w))return false;
 const side=e.i%2?1:-1,t=e.l*.56,[x,,z]=lineSide28(e,t,side*(e.w+4.1),0);
 if(!streetClear45(c,x,z,1.6))return false;
 const y=ground8(x,z),a=e.angle,C=Math.cos(a),S=Math.sin(a),P=(u,h,v)=>[x+u*C+v*S,y+h,z-u*S+v*C];
 // Roadside stone masonry, drainage grates and a small Nepali bus-stop bench.
 box(0x746d62,...P(0,.13,0),.85,.26,2.45,0,a);
 for(let i=-4;i<=4;i++)box(0x3a4340,...P(0,.277,i*.25),.73,.045,.13,0,a);
 if(!state.eco){box(0x866a43,...P(side*.8,.55,0),.52,.13,1.83,0,a);for(const v of [-.73,.73])box(0x59544b,...P(side*.8,.27,v),.16,.53,.14,0,a);const [u,,v]=P(side*.8,0,0);streetSolid45(c,u,v,a,.26,.92,'bench48');}
 streetSolid45(c,x,z,a,.43,1.23,'drain48');
 // Bilingual locality-style sign attached to existing bench footprint, no independent collider.
 if(!state.eco&&typeof tag28==='function'&&c.g){
  tag28(c.g,'पैदलमार्ग · FOOTPATH',1.5,.25,...P(side*.80,.94,0),'#35514d',a-side*Math.PI/2);
 }
 return true;
}

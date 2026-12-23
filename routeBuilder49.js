// In-game data-only route editor. No code, uploaded assets, or road geometry.
let routeDraft49=null
const routeEsc49=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function draftRoute49(name='',via=[],original=null){
 return {name:String(name).slice(0,40),via:via.filter(Number.isInteger).slice(0,16),original}
}
function routeDraftChange49(d,op,i,value,limit){
 if(!d||!Array.isArray(d.via)||!Number.isInteger(limit)||limit<2)return false
 const a=d.via.slice();
 if(op==='add'){
  if(a.length>=16||!Number.isInteger(value)||value<0||value>=limit||a.at(-1)===value)return false
  a.push(value)
 }else if(op==='remove'){
  if(!Number.isInteger(i)||i<0||i>=a.length)return false
  a.splice(i,1)
 }else if(op==='swap'){
  if(!Number.isInteger(i)||![1,-1].includes(value)||i<0||i>=a.length||i+value<0||i+value>=a.length)return false
  ;[a[i],a[i+value]]=[a[i+value],a[i]]
 }else return false
 // Editing cannot introduce duplicate consecutive stops.
 if(a.some((v,j)=>j>0&&v===a[j-1]))return false
 d.via=a;return true
}
function routeDraftValidate49(d){
 if(!d)return null
 return routeMod48(JSON.stringify({application:'Yatra Route Mod',schema:1,name:d.name,via:d.via}),lots.length-first27)
}
function routeKm49(m){
 if(!m||!Array.isArray(m.via)||m.via.length<2)return null
 let km=0;
 for(let v=1;v<m.via.length;v++){
  const a=lots[first27+m.via[v-1]],b=lots[first27+m.via[v]];
  if(!a||!b||!junctions[a.id]||a.id===b.id)return null;
  const p=path27(...junctions[a.id],b.id)
  if(!p.seq?.length||p.seq.at(-1)!==b.id||!Number.isFinite(p.distance)||p.distance<0)return null
  km+=p.distance/1000
 }
 return km
}
function beginRouteBuilder49(i=-1){
 if(mode!=='menu')return modMenu48('Return to the garage to edit routes.')
 const m=routeMods48()[i];routeDraft49=m?draftRoute49(m.name,m.via,m.name):draftRoute49()
 routeBuilder49()
}
function routeBuilder49(note=''){
 if(mode!=='menu'||!routeDraft49)return modMenu48()
 const d=routeDraft49,list='<div><b>'+L('Stops in driving order','यात्राको क्रम')+'</b><br>'+d.via.map((n,i)=>(i+1)+'. '+routeEsc49(stopName(first27+n))).join('<br>')+'</div>'
 grid(L('Build a route','मार्ग निर्माण'),(note?routeEsc49(note)+'<br>':'')+L('Name your itinerary and select two to sixteen stops. No job or money is changed.','यात्राको नाम र दुईदेखि सोह्र बिसौनी छान्नुहोस्।')+
 '<br><label>'+L('Route name','मार्ग नाम')+' <input id="routeName49" maxlength="40" autocomplete="off" placeholder="City tour"></label>'+list,[
  ...(d.via.length<16?[[L('Add mapped stop','बिसौनी थप्नुहोस्'),'pickBuilderStop49()']]:[]),
  ...d.via.map((n,i)=>[L('Edit stop ','बिसौनी सम्पादन ')+(i+1)+' · '+routeEsc49(stopName(first27+n)),'routeStopEdit49('+i+')']),
  ...(d.via.length>=2?[[L('Check route and save','मार्ग जाँच र सेभ'),'saveRouteDraft49()']]:[]),
  [L('Discard draft','मस्यौदा हटाउनुहोस्'),'cancelRouteBuilder49()']
 ])
 $('routeName49').value=d.name;$('routeName49').oninput=e=>d.name=e.target.value.slice(0,40)
}
function pickBuilderStop49(){
 if(mode!=='menu'||!routeDraft49||routeDraft49.via.length>=16)return routeBuilder49()
 const d=routeDraft49,choices=lots.slice(first27).map((l,i)=>[l,i]).filter(([,i])=>i!==d.via.at(-1))
 grid(L('Add mapped stop','बिसौनी थप्नुहोस्'),'<input id="routeFind49" maxlength="40" placeholder="Search / खोज" autocomplete="off">'+pickerBar43('routePick49'),[[L('Back','फर्कनुहोस्'),'routeBuilder49()']])
 bindPicker43('routePick49',$('routeFind49'),choices,([l],q)=>match27(l,q),([,i])=>stopName(first27+i),([,i])=>{
  if(routeDraftChange49(d,'add',0,i,lots.length-first27))routeBuilder49()
  else routeBuilder49('Stop could not be added.')
 })
}
function routeStopEdit49(i){
 if(!routeDraft49?.via[i]&&routeDraft49?.via[i]!==0)return routeBuilder49()
 const name=stopName(first27+routeDraft49.via[i]),n=routeDraft49.via.length
 grid(L('Edit stop','बिसौनी सम्पादन'),routeEsc49(name),[
  ...(i>0?[[L('Move earlier','अघि सार्नुहोस्'),'editRouteDraft49("swap",'+i+',-1)']]:[]),
  ...(i<n-1?[[L('Move later','पछि सार्नुहोस्'),'editRouteDraft49("swap",'+i+',1)']]:[]),
  [L('Remove stop','बिसौनी हटाउनुहोस्'),'editRouteDraft49("remove",'+i+',0)'],
  [L('Back','फर्कनुहोस्'),'routeBuilder49()']
 ])
}
function editRouteDraft49(op,i,value){
 const ok=routeDraftChange49(routeDraft49,op,i,value,lots.length-first27)
 routeBuilder49(ok?'':'Two consecutive stops cannot be identical.')
}
function cancelRouteBuilder49(){routeDraft49=null;modMenu48()}
function saveRouteDraft49(){
 if(mode!=='menu')return
 const d=routeDraft49,m=routeDraftValidate49(d);
 if(!m)return routeBuilder49('Use 1–40 letters, digits, spaces or hyphens and 2–16 stops.')
 const mods=routeMods48();
 if(mods.some(x=>x.name===m.name&&x.name!==d.original))return routeBuilder49('That name already exists. Choose a different name or edit the existing route.')
 if(mods.length>=12&&!d.original)return routeBuilder49('Remove a preset first; the limit is 12.')
 const km=routeKm49(m)
 if(km==null)return routeBuilder49('At least one leg is not connected on this map.')
 state.routeMods48=mods.filter(x=>x.name!==d.original).concat(m);save();routeDraft49=null;modMenu48('Saved · '+km.toFixed(1)+' mapped game km.')
}
function exportMod49(i){
 if(mode!=='menu')return
 const m=routeMods48()[i];if(!m)return
 const raw=JSON.stringify({application:'Yatra Route Mod',schema:1,name:m.name,via:m.via},null,2)
 if(window.YatraFiles){YatraFiles.write(raw);return}
 const url=URL.createObjectURL(new Blob([raw],{type:'application/json'})),a=document.createElement('a')
 a.href=url;a.download='Yatra-route-'+m.name.replaceAll(' ','-')+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)
}

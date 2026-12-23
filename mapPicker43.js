// Bounded DOM destination chooser: all stops remain searchable and accessible.
// Only one small page of buttons is created, including when a user types.
const pageSize43=36;
function pageStops43(items,query,page,match,size=pageSize43){
 const q=String(query??'').trim(),filtered=q?items.filter(row=>match(row,q)):items;
 const pages=Math.max(1,Math.ceil(filtered.length/size)),current=Math.max(0,Math.min(pages-1,Number.isInteger(page)?page:0));
 return {rows:filtered.slice(current*size,(current+1)*size),count:filtered.length,page:current,pages};
}
const pickerBar43=id=>'<div class="picker43"><output id="'+id+'Count" aria-live="polite"></output><div class="picker43nav"><button type="button" id="'+id+'Prev" aria-label="Previous results">‹</button><button type="button" id="'+id+'Next" aria-label="Next results">›</button></div><div id="'+id+'Rows"></div></div>';
function bindPicker43(id,input,items,match,label,select){
 const out=$(id+'Count'),prev=$(id+'Prev'),next=$(id+'Next'),rows=$(id+'Rows');
 let page=0,currentQuery='';
 function render(){
  if(!rows.isConnected)return;
  const data=pageStops43(items,currentQuery,page,match);page=data.page;
  out.textContent=data.count+' '+L('matches','नतिजा')+' · '+(data.page+1)+' / '+data.pages;
  prev.disabled=page===0;next.disabled=page===data.pages-1;
  const fragment=document.createDocumentFragment();
  for(const row of data.rows){
   const b=document.createElement('button');b.type='button';b.textContent=label(row);b.onclick=()=>select(row);fragment.append(b);
  }
  rows.replaceChildren(fragment);
 }
 function setQuery(value){currentQuery=String(value??'');page=0;render()}
 prev.onclick=()=>{page--;render()};next.onclick=()=>{page++;render()};
 input.oninput=()=>setQuery(input.value);
 input.onchange=()=>setQuery(input.value);
 render();return {setQuery};
}

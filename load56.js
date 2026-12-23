// Bounded game approximation of dynamic corner loads. Normalized corner
// forces sum to four; no new dimensional claims or physical safety advice.
function cornerLoads56(front,side){
 const f=Math.max(.28,Math.min(.72,Number.isFinite(front)?front:.5));
 const s=Math.max(-.20,Math.min(.20,(Number.isFinite(side)?side:0)*.022));
 return [4*f*(.5+s),4*f*(.5-s),4*(1-f)*(.5+s),4*(1-f)*(.5-s)];
}
function tyreEffort56(effort,load,pressure){
 const p=Number.isFinite(pressure)?pressure:100;
 return Math.max(0,Math.min(1.8,effort*load*(1+Math.max(0,100-p)*.003)));
}
function asymmetry56(t){
 if(!Array.isArray(t)||t.length!==4||!t.every(Number.isFinite))return 1;
 const spread=Math.max(...t)-Math.min(...t);
 // only high temperature imbalance, no benefit beyond baseline grip
 return Math.max(.95,1-Math.max(0,spread-9)*.0015);
}
function patchLoad56(travel,load){
 if(!Number.isFinite(load))return travel;
 return Math.max(-.15,Math.min(.09,travel-(load-1)*.014));
}

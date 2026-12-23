// Original interpretation-scale landmarks on previously mapped stop approaches.
// Source references in GARDENS-4.5-SOURCES.md; no copied meshes or imagery.
const gardenSites53={171:{name:'Garden of Dreams',np:'स्वप्न बगैँचा',style:'formal'},137:{name:'National Botanical Garden',np:'राष्ट्रिय वनस्पति उद्यान',style:'botanical'}};
function gardenSite53(c,l,x,z){
 const site=gardenSites53[l.num];if(!site)return false;
 const y=ground8(x,z),yaw=Number.isFinite(l.yaw27)?l.yaw27:0,C=Math.cos(yaw),S=Math.sin(yaw);
 const xyz=(u,h,v)=>[x+C*u+S*v,y+h,z-S*u+C*v];
 const B=(col,u,h,v,w,H,d)=>box(col,...xyz(u,h,v),w,H,d,0,yaw);
 const D=(col,u,h,v,w,H)=>part(cyl,col,...xyz(u,h,v),w,H,w,0,yaw);
 const detail=!state.eco&&state.quality>0,cream=0xe4dac0,green=0x536d36,stone=0x969c8e;
 B(0xc1b99b,0,.12,0,21,.24,21);
 if(site.style==='formal'){
  B(0x769155,0,.28,0,18,.22,18);
  for(const u of [-7,7])B(cream,u,.42,0,2.5,.18,18);
  for(const v of [-7,7])B(cream,0,.42,v,18,.18,2.5);
  D(cream,0,.54,0,7.2,.25);D(0x4a9796,0,.68,0,6.54,.06);
  D(stone,0,1.09,0,1.30,.88);D(cream,0,1.57,0,2.48,.18);
  for(const u of [-6.2,6.2]){
   B(cream,u,2.36,-6.6,5.2,4.0,3.7);
   B(0x69675d,u,4.48,-6.6,5.6,.24,4.0);
   for(const dx of [-1.69,0,1.69])D(cream,u+dx,2.31,-4.52,.34,3.78);
   B(0x44483a,u,2.6,-4.73,2.72,2.52,.07);
   B(cream,u,4.65,-4.59,5.4,.34,.31);
  }
  if(detail)for(const u of [-8.8,8.8])for(let j=-4;j<=4;j++){
   D(0xa79880,u,.72,j*1.8,.34,.75);
   B(cream,u,1.1,j*1.8,.65,.17,.65);
  }
 }else{
  B(green,0,.29,0,19,.22,19);B(0xd3c4a5,0,.42,0,2.45,.14,18);
  for(const u of [-5.4,5.4]){
   B(stone,u,.54,1.5,5.4,.3,6.5);
   // Original greenhouse silhouette with opaque teal glazing so it remains
   // compatible with the shared city mesh, not an inaccurate transparent model.
   B(0x517d76,u,2.05,-5.3,5.25,3.35,5.6);
   for(const side of [-1,1])B(0x374d49,u+side*1.35,3.93,-5.3,2.95,.14,5.75);
   for(let j=-2;j<=2;j++)B(0xb0c2b5,u+j*1.0,2.1,-2.45,.096,3.42,.13);
   for(let j=0;j<4;j++){
    const v=-.1+j*1.08;
    B([0xc57371,0xbab051,0x849b45,0x805875][j],u,.84,v,4.5,.56,.62);
   }
  }
  for(const u of [-7,7])for(const v of [5,8])part(ball12,green,...xyz(u,1.45,v),1.7,2.2,1.7);
 }
 // One bounded collider keeps vehicles out of off-lane protected scenery.
 c.blocks.push({x,z,w:15,d:15,special29:true,poly29:[[-10.5,-10.5],[10.5,-10.5],[10.5,10.5],[-10.5,10.5]].map(([u,v])=>{const a=xyz(u,0,v);return [a[0],a[2]]})});
 tag28(c.g,site.name,12,1.30,...xyz(0,2.15,10.45),'#285743',yaw);
 c.garden53??=[];c.garden53.push(l.num);return true;
}

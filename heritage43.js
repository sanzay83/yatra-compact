// Purpose-built, approximate Newar city silhouettes. See HERITAGE-3.8-SOURCES.md.
// All architecture uses the existing streamed-cell batch. No extra asset downloads.
const heritagePlans43=Object.freeze({
 36:{label:'Hanuman Dhoka · Basantapur',style:'palace',radius:15.5,color:'#743a2a'},
 120:{label:'Patan · Krishna Mandir',style:'shikhara',radius:15.5,color:'#653d33'},
 155:{label:'Bhaktapur · Nyatapola & Golden Gate',style:'pagoda',radius:15.5,color:'#88472e'}
});
const palette43=Object.freeze({
 brick:0x9a4b35,paleBrick:0xa75a40,timber:0x432a22,frame:0x714c36,opening:0x221d1c,stone:0xa49c8b,
 paleStone:0xbdb39c,redTile:0x713e30,darkTile:0x47332b,gold:0xb98a39,mortar:0x7e4738
});
function heritageSite43(c,l,x,z){
 const p=heritagePlans43[l.num];if(!p)return false;
 const yaw=Number.isFinite(l.yaw27)?l.yaw27+Math.PI:0,C=Math.cos(yaw),S=Math.sin(yaw);
 const base=ground8(x,z),a=palette43,detail=!state.eco&&state.quality>0;
 const xy=(u,h,v)=>[x+u*C+v*S,base+h,z-u*S+v*C];
 const B=(col,u,h,v,w,H,D,rz=0)=>box(col,...xy(u,h,v),w,H,D,0,yaw,rz);
 const high=(col,u,h,v,w,H,D)=>part(cone,col,...xy(u,h,v),w,H,D,0,yaw);
 const Q=(col,A,B,C,D)=>quad28(col,xy(...A),xy(...C),xy(...B),xy(...D));
 const line=(col,A,B,width)=>line16(col,xy(...A),xy(...B),width);
 const roof=(u,v,h,halfW,halfD,rise,red=true)=>{
  const outer=[[-halfW,-halfD],[halfW,-halfD],[halfW,halfD],[-halfW,halfD]];
  const ridge=[[-halfW*.28,-halfD*.18],[halfW*.28,-halfD*.18],[halfW*.28,halfD*.18],[-halfW*.28,halfD*.18]];
  const point=(q,y)=>[u+q[0],h+y,v+q[1]];
  for(let j=0;j<4;j++){
   const k=(j+1)%4;
   Q(j%2||!red?a.darkTile:a.redTile,point(outer[j],0),point(outer[k],0),point(ridge[j],rise),point(ridge[k],rise));
   line(a.timber,point(outer[j],0),point(outer[k],0),.16);
  }
  Q(a.redTile,point(ridge[0],rise),point(ridge[1],rise),point(ridge[3],rise),point(ridge[2],rise));
 };
 const opening=(u,h,v,w,H,c=a.frame)=>{
  B(a.opening,u,h,v,w,H,.09);B(c,u,h+H*.53,v+.067,w*1.22,.139,.20);
  B(c,u,h-H*.51,v+.067,w*1.18,.112,.22);
  if(detail)for(const d of [-.32,.32])B(c,u+w*d,h,v+.072,.078,H,.12);
 };
 const temple=(u,v,tiers,span,tall,open=false)=>{
  const firstY=tall?2.6:.66,step=tall?.48:.22,steps=tall?5:2;
  for(let j=0;j<steps;j++){
   const r=span+1.1-j*.42;
   B(j%2?a.paleStone:a.stone,u,.26+step*j,v,r*2,step+.16,r*2);
  }
  for(let t=0;t<tiers;t++){
   const r=span*(1-t*(tall?.133:.175))-.5,h=firstY+t*(tall?2.9:2.38);
   if(t>0||!open)B(t%2?a.paleBrick:a.brick,u,h+1.08,v,r*1.49,2.25,r*1.49);
   else{
    for(const s of [-1,1])for(const j of [-1,0,1]){
     B(a.timber,u+s*r*.67,h+1.05,v+j*r*.65,.29,2.18,.30);
     if(j===0)B(a.timber,u,h+1.05,v+s*r*.67,.29,2.18,.30);
    }
    B(a.frame,u,h+2.05,v,r*1.56,.26,r*1.53);
   }
   if(t>0||!open)opening(u,h+1.05,v+r*.755,Math.max(.44,r*.38),1.18,a.timber);
   if(detail&&t<3)for(let face=0;face<4;face++)for(const s of [-1,1]){
    const b=face*Math.PI*.5,cs=Math.cos(b),sn=Math.sin(b);
    const bP=(h,d)=>[u+s*r*.43*cs+d*sn,h,v-s*r*.43*sn+d*cs];
    line(a.frame,bP(h+.75,r*.76),bP(h+2.17,r+span*.08),.123);
   }
   roof(u,v,h+2.20,r+span*.13,r+span*.13,tall?1.33:1.02,true);
  }
  const peak=firstY+(tiers-1)*(tall?2.9:2.38)+(tall?3.55:3.24);
  high(a.gold,u,peak+.36,v,.34,1.1,.34);
 };
 const palace=(u,v,w,H,windows=7,golden=false)=>{
  const W=w/2,D=2.35;
  B(a.paleStone,u,.22,v,w+.5,.43,2*D+.48);
  B(a.brick,u,H/2+.4,v,w,H,2*D);
  B(a.timber,u,H+.24,v,w+.28,.25,2*D+.18);
  roof(u,v,H+.51,W+.39,D+.42,1.35,true);
  if(golden){
   B(a.timber,u,H*.74,v+D+.09,w*.9,.93,.14);
   // Eleven groups of five lights evoke the palace's famous carved window gallery.
   for(let j=0;j<11;j++){
    const gx=u+(j-5)*w*.081;
    B(a.frame,gx,H*.74,v+D+.18,w*.067,.79,.09);
    if(detail)for(let k=-2;k<=2;k++)B(a.opening,gx+k*w*.0118,H*.74,v+D+.235,w*.0082,.62,.04);
   }
  }else for(let row=0;row<2;row++)for(let j=0;j<windows;j++){
   if(row===0&&j===Math.floor(windows/2))continue;
   opening(u+((j+.5)/windows-.5)*w*.94,1.6+row*H*.49,v+D+.054,w/windows*.57,row?.99:1.33);
  }
  const gate=golden?u+w*.34:u;
  opening(gate,1.55,v+D+.116,Math.min(1.45,w*.14),2.47,golden?a.gold:a.frame);
  if(golden)B(a.gold,gate,3.13,v+D+.23,2.06,.21,.31);
  B(a.stone,u,.48,v-D-.149,w,.26,.12);
 };
 // Dusty brick terraces and stone edge bands, not drivable graph surfaces.
 const plaza=(w,d)=>{
  const tile=(a,b)=>{const [X,,Z]=xy(a,0,b);return [X,ground8(X,Z)+.071,Z]};
  const pave=(col,w,lo,hi)=>quad28(col,tile(-w/2,lo),tile(-w/2,hi),tile(w/2,lo),tile(w/2,hi));
  for(let j=0;j<(detail?10:4);j++){
   const n=detail?10:4,lo=-d/2+j*d/n,hi=lo+d/n-.035;
   pave(j%3===1?a.paleBrick:j%3===2?a.mortar:a.brick,w,lo,hi);
  }
  for(const k of [-1,1]){
   pave(a.paleStone,w,k*d/2-.21,k*d/2+.21);
   if(detail)for(let j=-2;j<=2;j++)B(a.stone,j*w*.177,.27,k*d*.44,.48,.54,.48);
  }
 };
 const blocks=[];
 if(p.style==='palace'){
  plaza(29,27);palace(3,-8,22,7.0,9,false);temple(-7.05,2.2,3,3.75,false,true);
  // Brick walls and a light-through timber pavilion distinguish this from a solid pagoda tower.
  B(a.brick,12.25,1.45,2.2,.57,2.90,11.1);B(a.darkTile,12.25,3.03,2.2,.74,.22,11.3);
  blocks.push([3,-8,11,2.35],[-7.05,2.2,4.7,4.7],[12.25,2.2,.29,5.55]);
 }else if(p.style==='shikhara'){
  plaza(28,25);palace(3,-7.7,21,6.5,7,false);
  const u=-5.45,v=1.63;
  for(let j=0;j<4;j++)B(j%2?a.stone:a.paleStone,u,.22+.42*j,v,9.1-j*.66,.4,8.65-j*.66);
  B(a.stone,u,3.08,v,5.9,2.7,5.9);
  if(detail)for(const s of [-1,1])for(const j of [-2,-1,0,1,2]){
   B(a.paleStone,u+j*.93,3.28,v+s*2.98,.23,2.28,.31);
   B(a.paleStone,u+s*2.98,3.28,v+j*.93,.31,2.28,.23);
  }
  for(let j=0;j<8;j++){
   const shrink=5.50*(1-j*.111);
   B(j%2?a.paleStone:a.stone,u,4.52+j*.66,v,shrink,.665,shrink);
   if(j<5)for(const [dx,dz] of [[-1,-1],[1,-1],[-1,1],[1,1]])
    B(a.paleStone,u+dx*shrink*.417,4.76+j*.66,v+dz*shrink*.417,.51,.46,.51);
  }
  high(a.gold,u,10.03,v,.32,.86,.32);
  blocks.push([3,-7.7,10.5,2.35],[u,v,4.55,4.33]);
 }else{
  plaza(29,28);palace(2,-8.8,23.2,6.7,11,true);
  temple(-4.25,3.05,5,4.2,true);
  blocks.push([2,-8.8,11.6,2.35],[-4.25,3.05,5.3,5.3]);
 }
 // Supply contact polygons only where each actual solid volume stands. The open
 // paved court and any nearby roads remain unobstructed by a large precinct box.
 for(const [U,V,w,d] of blocks){
  const [X,,Z]=xy(U,0,V);
  const poly29=[[-w,-d],[w,-d],[w,d],[-w,d]].map(([u,v])=>{const q=xy(U+u,0,V+v);return [q[0],q[2]]});
  c.blocks.push({x:X,z:Z,w:Math.abs(w*C)+Math.abs(d*S),d:Math.abs(d*C)+Math.abs(w*S),poly29,special29:true});
 }
 (c.heritageModels43??=[]).push(l.num);
 if(!state.eco){
  const [X,Y,Z]=xy(3,1.23,11.4);
  tag28(c.g,p.label,8.4,.77,X,Y,Z,p.color,yaw);
 }
 return true;
}
function heritageRoof43(near,role,seed,n,h,w,d){
 // Preserve mapped footprints; in the named historic buffers infer only
 // small residential / retail roofs, never offices, industry or high-rises.
 return near&&[0,4,5].includes(role)&&n===4&&h>=5.2&&h<=18&&w>=2.5&&d>=2.5&&seed%5<3;
}
function heritageFront43(c,F,len,y,step,floors,storefront,seed){
 if(state.eco||state.quality===0||len<4||floors<2||(c.carved43||0)>=5)return;
 c.carved43=(c.carved43||0)+1;
 const a=palette43,span=Math.min(len*.74,4.62);
 // Jhyā-inspired lattice opening, lintel, deep wooden sill, and stepped cornice.
 const h=y+step*(floors>=3?1.58:1.48);
 F(a.opening,0,h,.067,span,step*.57,.083);
 F(a.frame,0,h-step*.283,.11,span*1.07,.14,.21);
 F(a.timber,0,h+step*.302,.123,span*1.10,.175,.25);
 for(let j=-3;j<=3;j++)F(j%3===0?a.timber:a.frame,j*span*.122,h,.142,j%3===0?.12:.074,step*.55,.095);
 for(const f of [-.283,.05,.28])F(a.frame,0,h+step*f,.15,span,.051,.11);
 F(a.redTile,0,y+step*floors-.16,.175,len*.99,.16,.39);
 if(storefront&&seed%2===0){
  for(const s of [-1,1])F(a.timber,s*len*.415,y+step*.40,.18,.17,step*.63,.29);
 }
}
const transitStops43={7:['Gongabu','गोङ्गबु'],27:['Ratna Park','रत्नपार्क'],121:['Lagankhel','लगनखेल']};
function transitArchitecture43(c){
 const l=c.data.st.find(a=>Object.prototype.hasOwnProperty.call(transitStops43,a.num));
 if(!l)return false;
 // Compact covered waiting frontage outside the existing lane and service bay.
 // Try multiple offsets, never move or replace the actual stop.
 const a=l.yaw27||0,s=Math.sin(a),C=Math.cos(a);
 let placed=null;
 const candidates=[[9,0],[-9,0],[12.5,0],[-12.5,0],[17,0],[-17,0]];
 for(const along of [-6,6,-12,12,-19,19])for(const u of [9,-9,13,-13,17,-17,22,-22])candidates.push([u,along]);
 for(const [u,v] of candidates){
  const x=l.x+C*u+s*v,z=l.z-s*u+C*v;
  // Do not cross into a neighbour's tile: its mapped collision volumes may not
  // have streamed in yet. Precise footprint checks are for this active tile.
  if(x<c.i*200+4.1||x>=(c.i+1)*200-4.1||z<c.j*200+4.1||z>=(c.j+1)*200-4.1)continue;
  const y=ground8(x,z);
  if(open31(c,[x,y,z],4.1)){placed=[x,y,z];break}
 }
 if(!placed)return false;
 const [x,y,z]=placed,clr=l.num===121?0x855444:0x315f60;
 const P=(u,h,v)=>[x+u*C+v*s,y+h,z-u*s+v*C];
 const B=(col,u,h,v,w,H,D)=>box(col,...P(u,h,v),w,H,D,0,a);
 B(0x9d9692,0,.095,0,6.35,.19,2.52);
 B(clr,0,2.55,0,6.55,.18,2.62);
 B(0xc79a56,0,2.49,1.22,6.52,.06,.094);
 for(const u of [-2.94,0,2.94])B(0x484e4b,u,1.34,-.89,.11,2.47,.13);
 B(0x576e6b,0,1.69,-.96,5.69,1.02,.056);
 B(0x754e37,0,.64,-.62,5.00,.14,.51);
 if(!state.eco){
  const [X,Y,Z]=P(0,2.27,1.21);
  tag28(c.g,transitStops43[l.num][1]+' · DISPATCH / P1–P4',5.44,.34,X,Y,Z,'#29434a',a);
  // Virtual stand assignments are posted at the existing shelter rather than
  // inventing surveyed slots or taking away carriageway space.
  for(let i=1;i<=4;i++){const [A,F,G]=P(-2.25+(i-1)*1.5,1.74,-.63);tag28(c.g,'P'+i,.73,.33,A,F,G,'#315f60',a)}
  const spot=(j,d)=>{const [X,,Z]=P(j,0,d);return [X,ground8(X,Z)+.098,Z]};
  quad28(0xd8ad64,spot(-2.87,.89),spot(-2.87,1.17),spot(2.87,.89),spot(2.87,1.17));
 }
 c.transitModel43=l.num;
 c.blocks.push({x,z,w:Math.abs(3.2*C)+Math.abs(1.28*s),d:Math.abs(3.2*s)+Math.abs(1.28*C),
  poly29:[[-3.2,-1.28],[3.2,-1.28],[3.2,1.28],[-3.2,1.28]].map(([u,v])=>{const [x,,z]=P(u,0,v);return [x,z]}),special29:true});
 return true;
}

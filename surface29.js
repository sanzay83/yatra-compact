// Elevation-conforming intersection fans, clipped terrain and separated Ring Road decks.
function soil29(x,z){
 const h=(u,v)=>[u,ground8(u,v)-.34,v]
 const triangles=short30?trench29[x+'/'+z]:x>=10140&&x<=10320&&z>=1120&&z<=1440?trench29[x+'/'+z]:null
 if(triangles){
  for(const t of triangles){
   const begin=pts.length/3
   color.set(0x70904f);for(let k=0;k<6;k+=2)point(...h(t[k],t[k+1]))
   mark18(begin,3)
  }
 }else quad28(0x70904f,h(x,z),h(x,z+20),h(x+20,z),h(x+20,z+20),3)
}
function joint29(x,z,w){
 const P=(u,v)=>[u,ground8(u,v)+.069,v],a=P(x,z),steps=14,b=pts.length/3
 color.set(0x454b50)
 let p=P(x,z+w)
 for(let i=1;i<=steps;i++){
  const t=i*2*pi/steps,q=P(x+w*sin(t),z+w*cos(t))
  point(...a);point(...p);point(...q);p=q
 }
 mark18(b,1)
}
function railClear29(e,P,Q,s,t){
 if(s<10||t>e.l-10||e.l<36)return false
 for(let p of [P,Q,[(P[0]+Q[0])/2,0,(P[2]+Q[2])/2]]){
 const x=p[0],z=p[2]
 for(const r of local28(x,z)){
  if(r===e)continue
  const k=clamp((x-r.x)*r.dx+(z-r.z)*r.dz,0,r.l)
  if(Math.hypot(x-r.x-k*r.dx,z-r.z-k*r.dz)<(r.w||7)+.64)return false
 }
 }
 return true
}
function span29(c,e){
 const q=section29.get(e),d=q.road,low=d.n===1,edges=q.walls
 portals31(c,e)
 const pos=(s,h,k=0,upper=false)=>{
  const t=s/e.l
  const x=e.x+e.dx*s+h*(q.n[0]+(q.m[0]-q.n[0])*t)
  const z=e.z+e.dz*s+h*(q.n[1]+(q.m[1]-q.n[1])*t)
  const a=upper?0:offset29(d,project29(d,x,z).s)
  return [x,ground8(x,z)+a+k,z]
 }
 if(!state.eco)deckDetail32(c,e,pos,low)
 const N=Math.ceil(e.l/3.5)
 for(let j=0;j<N;j++){
 const a=e.l*j/N,b=e.l*(j+1)/N,mid=q.s+(a+b)*.5
 const band=(l,r,h,col,kind=0,upper=false)=>quad28(col,pos(a,l,h,upper),pos(a,r,h,upper),pos(b,l,h,upper),pos(b,r,h,upper),kind,l,r,8.4)
 band(-9.42,9.42,.028,0x928e7d)
 band(-8.57,8.57,.064,0x444b50,1)
 for(let f of [-1,1]){
 band(f*.05,f*.19,.102,0xf6bf36,5)
 if(j%2===0)band(f*4.01,f*4.15,.102,0xf0eee0,5)
 band(f*7.96,f*8.13,.111,0xe9e6c8,5)
 if(!edges)continue
 if(j%2===1){
 const r=pos(a,f*8.43,low?.78:.95)
 box(low?0xfbe3a5:0xe9bc46,...r,.075,.23,.63,0,e.angle)
 c.glow.push([low?0xfad484:0xff6a29,...r,.083,.155,.57,0,e.angle])
 if(low&&abs(offset29(d,mid))>3.1){
 line16(0xbac2c2,pos(a,f*8.715,2.44),pos(b,f*8.715,2.44),.087)
 c.glow.push([0xfff3cf,...pos(a,f*8.66,2.44),.128,.19,1.35,0,e.angle])
 }
 }
 const k=f*8.8
 if(low){
  const at=(s,n,h=0,up=false)=>pos(s,f*n,h,up)
  // Cast concrete walls stand just outside the drivable width.
  quad28(j%5===2?0x98948a:0xbcb9af,at(a,8.87,-.26),at(b,8.87,-.26),at(a,8.87,.04,true),at(b,8.87,.04,true))
  band(f*8.46,f*8.98,.23,0xb3aca0)
  if(abs(mid)>13){
   line16(0x9b9d98,at(a,9.03,.43,true),at(b,9.03,.43,true),.56,.92)
   if(j%2===0)line16(0x383d42,at(a,8.72,.42,true),at(b,8.72,.42,true),.08,.54)
  }
  if(abs(offset29(d,mid))>1.1){
   line16(0x868682,at(a,8.84,.15),at(a,8.84,-.37,true),.19,.21)
   line16(0x72716a,at(a,8.74,.95),at(b,8.74,.95),.09,.15)
  }
 }else{
  band(-9.23,9.23,-.76,0x8e8882)
  quad28(0x878a87,pos(a,k,-.76),pos(b,k,-.76),pos(a,k,.22),pos(b,k,.22))
  line16(0xb7b5aa,pos(a,k,.57),pos(b,k,.57),.46,1.11)
  line16(0x4a4f59,pos(a,k,1.24),pos(b,k,1.24),.15,.13)
  if(j%8===2&&abs(mid)>29&&abs(offset29(d,mid))>1.6){
   const p=pos(a,f*6.18,-.65),y=ground8(p[0],p[2])
   const check=nearest28(p[0],p[2],0)
   if(check.d>check.e.w+2.14)box(0x9b9992,p[0],(y+p[1])/2-.3,p[2],1.78,p[1]-y+.66,2.02,0,e.angle)
  }
 }
 line16(j%2?0x3c4141:0xf2bf3e,pos(a,f*8.56,.24),pos(b,f*8.56,.24),.13,.36)
 if(j%4===0)box(0xf7f5ca,...pos(a,f*8.55,.57),.16,.22,.23)
 }
 }
 if(low&&e===d.edges[4]){
 // Upper carriageway is an independent road spanning the opening.
 const [x,z]=d.center,y=ground8(x,z),rot=.22
 box(0x8a8c87,x,y-.57,z-.6,25.5,.71,21.2,0,rot)
 for(const f of [-1,1]){
  const x0=x+f*2.34,z0=z+f*10.22-.6
  box(0xb8b9b3,x0,y-.32,z0,23.6,.94,.55,0,rot)
  box(0x5b6667,x0,y+.91,z0,23.45,.115,.142,0,rot)
  for(let i=-5;i<=5;i++)box(0x636869,x0+i*2.2,y+.52,z0-i*.493,.12,.95,.12)
  tag28(c.g,'कलंकी  •  KALANKI',9.43,1.12,x0+f*.12,y+.31,z0+f*.45,'#12694b',rot+(f<0?pi:0))
 }
 }
}
const strip30=new Map()
for(const e of roads.slice(oldRoads27)){
 if(e.retired61)continue
 for(let i=Math.floor((min(e.x,e.x+e.dx*e.l)-16)/32);i<=Math.floor((max(e.x,e.x+e.dx*e.l)+16)/32);i++)
 for(let j=Math.floor((min(e.z,e.z+e.dz*e.l)-16)/32);j<=Math.floor((max(e.z,e.z+e.dz*e.l)+16)/32);j++){
 const k=key28(i,j);if(!strip30.has(k))strip30.set(k,[]);strip30.get(k).push(e)
 }
}
function vergeFree29(x,z,clearance){
 const roads30=clearance<=7?strip30.get(key28(Math.floor(x/32),Math.floor(z/32)))||[]:local28(x,z)
 for(let e of roads30){
 const s=clamp((x-e.x)*e.dx+(z-e.z)*e.dz,0,e.l)
 if(Math.hypot(x-e.x-s*e.dx,z-e.z-s*e.dz)<(e.w||7)+clearance)return false
 }
 return true
}

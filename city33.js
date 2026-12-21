// Detail is attached to a streamed plot or an existing lane. Decorations have no hit boxes.
function landmark33(c,l,x,z){
 if(state.eco)return
 const n=l.num,y=ground8(x,z)
 const timber=0x512819,cream=0xf8e8c8,gold=0xe4ac46,iron=0x344145
 const B=(col,u,h,v,w,H,d)=>box(col,x+u,y+h,z+v,w,H,d)
 if(n===201){
  // The four dial faces share one simulated local clock.
  c.dials33=[]
  for(let j=0;j<4;j++){
   const a=j*pi/2,X=x+sin(a)*3.57,Z=z+cos(a)*3.57
   for(let k=0;k<12;k++){
    const b=k*pi/6
    const p=r=>[X+cos(a)*r*sin(b),y+20.5+cos(b)*r,Z-sin(a)*r*sin(b)]
    line16(iron,p(k%3?2.03:1.82),p(2.29),.097)
   }
   const axis=group16(c.g,X+.05*sin(a),y+20.5,Z+.05*cos(a))
   axis.rotation.y=a
   for(const k of [0,1]){
    const hand=group16(axis),len=k?1.83:1.32
    // Independent mesh here because city geometry is still being batched.
    const o=new T.Mesh(new T.BoxGeometry(k?.096:.155,len,.083),new T.MeshBasicMaterial({color:k?0x42291d:0x18232d}))
    o.position.set(0,len*.45,k*.086);o.userData.disposable33=true;hand.add(o)
    c.dials33.push({hand,k})
   }
   if(!j)for(const h of [4.8,11.8,17.7,24.7])B(cream,0,h,0,7.63,.22,7.63)
  }
 }else if(n===200){
  for(let j=0;j<32;j++){
   const a=j*pi/16
   line16(iron,[x+5.67*sin(a),y+54.55,z+5.67*cos(a)],[x+5.67*sin(a),y+55.9,z+5.67*cos(a)],.087)
   const b=a+pi/16
   line16(cream,[x+5.67*sin(a),y+55.92,z+5.67*cos(a)],[x+5.67*sin(b),y+55.92,z+5.67*cos(b)],.138)
   if(j%2===0)c.glow.push([0xffdfa3,x+4.1*sin(a),y+50.8,z+4.1*cos(a),.13,4.5,.13])
  }
  for(let j=0;j<4;j++)part(cyl,j%2?gold:cream,x,y+59.62+j*.58,z,6-j*1.24,.51,6-j*1.24)
 }else if([36,120,155,158,100].includes(n)){
  const N=n===155?5:n===100?2:3
  // Deep lattice openings and carved roof braces on all four elevations.
  for(let t=0;t<N;t++){
   const size=13.6-t*2.15,h=3.6+t*4.42
   for(let j=0;j<4;j++){
    const a=j*pi/2
    const p=(u,H,v)=>[x+u*cos(a)+v*sin(a),y+h+H,z-u*sin(a)+v*cos(a)]
    const f=(color,u,H,v,w,height,d)=>box(color,...p(u,H,v),w,height,d,0,a)
    const wall=size*.51
    f(timber,0,.21,wall+.12,size*1.08,.26,.33)
    for(let s of [-1,0,1]){
     const mid=s*size*.331
     f(0x1f1c19,mid,1.48,wall+.133,size*.202,1.68,.12)
     f(n===100?gold:0x935630,mid,2.45,wall+.24,size*.265,.187,.46)
     for(let v of [-1,0,1])f(0x865131,mid+v*size*.063,1.43,wall+.223,.083,1.77,.067)
     f(0x996337,mid,1.53,wall+.247,size*.215,.09,.075)
     if(s)line16(timber,p(mid,.43,wall+.31),p(mid,3.01,wall+1.93),.21)
    }
    f(n===120?gold:0xb96237,0,3.06,wall+2.41,size+5,.102,.119)
    for(const s of [-1,1])line16(gold,p(s*(size*.5+1.81),3.22,wall+2.34),p(s*(size*.5+2.62),3.56,wall+2.34),.095)
   }
  }
 }else if(n===85||n===3){
  const radius=n===85?2.81:2.26
  // Fabric bunting draped from the spire to the prayer-wheel wall.
  for(let j=0;j<8;j++){
   let a=j*pi/4
   const p=t=>[x+sin(a)*t*radius*4.44,y+radius*(7.42-6.03*t-.64*sin(t*pi)),z+cos(a)*t*radius*4.44]
   for(let k=1;k<14;k++){
    const A=p(k/14),D=p((k+1)/14)
    line16(0x5b574a,A,D,.028)
    quad28([0x295e98,cream,0xc73332,0x248858,0xebb948][(j+k)%5],A,D,[A[0]+.12,A[1]-.86,A[2]+.08],[D[0]+.12,D[1]-.83,D[2]+.08])
   }
  }
 }else if(n===15||n===7){
  const air=n===15
  tag28(c.g,air?'TRIBHUVAN   •   अन्तर्राष्ट्रिय विमानस्थल':'गोंगबु  •  नयाँ बसपार्क',air?23:19,1.38,x,y+(air?9.32:5.87),z+9.24,air?'#71352d':'#234651')
  if(air){
   for(let j=0;j<16;j++){
    const a=j*pi/8
    box(cream,x-11+4.48*sin(a),y+23,z+4.48*cos(a),.16,4,.18,0,a)
   }
   B(0xa13a28,-11,27.51,0,.19,4.89,.19)
   c.glow.push([0xff473a,x-11,y+30,z,.34,.36,.34])
  }
 }
 c.landmark33=n
}
function clock33(c){
 if(!c.dials33)return
 const hour=hour32()+((tr.clock/60)%1)*(state.time===3?0:1)
 for(const {hand,k} of c.dials33)hand.rotation.z=-2*pi*(k?hour%1:hour/12)
}
// Street-level variations on the existing mapped footprints.
function households33(c,F,x,z,ex,ez,angle,L,y,step,shop,heritage,seed,H){
 if(H<5.88||L<4.12||saver31||state.quality<1||(c.trim33||0)>=12)return
 c.trim33=(c.trim33||0)+1
 const timber=0x5a3426,metal=0x374146,base=y+H
 const motif=seed%6
 if(heritage){
  const width=min(1.89,L*.31),u=L*.21
  F(timber,0,base-step*.49,.34,width*1.69,step*.67,.46)
  F(0x1a1716,0,base-step*.49,.589,width*1.49,step*.54,.057)
  for(let k=-4;k<=4;k++)F(0x945039,k*width*.169,base-step*.49,.64,.071,step*.59,.097)
  for(let k of [-1,0,1])F(timber,0,base-step*(.49+k*.215),.693,width*1.72,.092,.13)
  F(0x7b3a24,0,base-.31,.45,width*1.96,.16,1.2,.18)
 }else if(motif===0||motif===2){
  F(metal,-L*.23,base+.27,-1.54,.154,.73,.16)
  F(0x234963,-L*.23,base+.94,-1.54,2.16,.12,1.91,-.48)
  for(let j=-2;j<=2;j++)F(0xb8c8ce,-L*.23+.52*j,base+1.01,-1.54,.035,.027,1.89,-.48)
  F(0xbeb7ae,-L*.23,base+1.41,-2.46,2.27,.47,.53)
 }else if(motif===1||motif===3){
  F(0x282f34,.28*L,base+1.27,-.5,.052,2.73,.05)
  for(let j=-1;j<=2;j++)F(0x858784,.28*L,base+2.37+j*.119,-.5,1.07-abs(j)*.136,.036,.038)
  for(let j=-1;j<=1;j++){
   F(0x984f33,j*.68,base+.27,-.35,.5,.41,.53)
   F(j%2?0x466737:0x627639,j*.68,base+.55,-.35,.48,.32,.46)
  }
 }else{
  F(0xe1d8c2,.26*L,base-.76,.31,1.1,.69,.54)
  for(let j=0;j<6;j++)F(metal,.26*L,base-.54-j*.083,.59,.84,.04,.022)
  F(0x756952,.26*L+.51,y+H*.5,.197,.071,H,.072)
 }
 if(shop||motif!==0||H<8.7)return
 for(let k=0;k<5;k++){
  F([0xd58246,0xa9332c,0xf4f4e4,0x2e6084,0x208470][k],L*(k-2)*.121,base-1.57+.049*(k-2)**2,.83,L*.098,.67+.16*(k%3),.05)
 }
 F(0x454444,0,base-1.2,.83,L*.68,.028,.03)
}
function roadFinish33(c,e){
 if(e.deck29||e.bridge||e.l<33||e.narrow||state.eco||saver31)return
 const {w,l,i}=e,wide=w>=7.5
 // Flush drainage covers, inset grates and amber road studs. No new road colliders.
 if(i%4===1){
  const s=l*.48,a=i%2?1:-1,k=a*w*.63
  for(const [sz,col,h] of [[.895,0x232932,.078],[.764,0x5a5a57,.084]])part(cyl,col,...lineSide28(e,s,k,h),sz,.008,sz)
  for(let j=-2;j<=2;j++)ribbon28(e,s-.198,s+.198,k+j*.11-.014,k+j*.11+.014,0x292d30,.091)
 }
 if(wide||e.ring27){
  for(let s=17;s<l-15;s+=12.35){
   const u=wide?.25:0
   ribbon28(e,s,s+.161,u-.064,u+.064,0xffcb52,.108)
   if(i%3===0)for(const v of [-1,1]){
    const k=v*(w-.69)
    ribbon28(e,s,s+.19,k-.066,k+.066,0xfff6dd,.103)
   }
  }
 }
 if(!wide&&i%3===0)return
 for(let v of [-1,1]){
  const s=18+(l-35)*((i*7+v+8)%13)/13,k=v*(w-.24)
  ribbon28(e,s,s+1.02,k-.17,k+.17,0x41403b,.09)
  for(let p=0;p<7;p++)ribbon28(e,s+.08+p*.136,s+.145+p*.136,k-.148,k+.148,0x161918,.095)
 }
}
// Compute distances to the next named stop in each direction on the selected
// Ring Road polyline. Avoid nearby service roads and the separated deck layers.
let ringIndex33
function ringStops33(){
 if(ringIndex33)return ringIndex33
 const index=new Map(),N=ring28.length
 const node=k=>base27+ring28[(k+N)%N]
 const destinations=new Map()
 for(let i=0;i<27;i++)destinations.set(lots[first27+i].id,i)
 for(const direction of [-1,1]){
  // Walk back once from each named node, covering only the segment behind it.
  for(let end=0;end<N;end++){
   const target=destinations.get(node(end))
   if(target==null)continue
   let total=0
   for(let j=1;j<=N;j++){
    const A=node(end-direction*j),B=node(end-direction*(j-1))
    const edge=paths8[A].find(([b,e])=>b===B&&!e.deck29)?.[1]
    if(!edge)break
    const sign=edge.a===A?1:-1
    if(!index.has(edge))index.set(edge,{})
    // The full-size Tinkune approach doubles back on five segments.
    // Record both exit candidates. Never guess a branch without a matching goal.
    const previous=index.get(edge)[sign]
    if(previous&&previous.target!==target)previous.alternative={target,remain:total}
    else index.get(edge)[sign]={target,remain:total}
    total+=edge.l
    if(destinations.has(A))break
   }
  }
 }
 ringIndex33=index;return index
}
function nextRing33(e,s,sign,goal=-1){
 let step=ringStops33().get(e)?.[sign]
 if(step?.alternative){
  if(step.alternative.target===goal)step=step.alternative
  else if(step.target!==goal)return null
 }
 if(!step)return null
 return {n:step.target,d:step.remain+(sign>0?e.l-s:s)}
}
function ringName33(e,s,r){
 const title=L('Ring Road','चक्रपथ')
 const along=-sin(r.yaw)*e.dx-cos(r.yaw)*e.dz
 if(abs(along)<.62||r.deck29||e.deck29)return title
 const step=nextRing33(e,s,along>0?1:-1,r.goal-first27)
 if(!step)return title
 const m=step.d<995?Math.round(step.d/5)*5+L(' m',' मि'):(step.d/1000).toFixed(1)+L(' km',' किमि')
 return title+' · '+stopName(first27+step.n)+'  '+m
}
function marker33(c,e){
 if(!e.ring27||e.deck29||e.bridge||e.l<44||state.eco)return
 for(const sign of [-1,1]){
  const mid=e.l*.5,step=nextRing33(e,mid,sign)
  if(!step)continue
  const threshold=mapScale31===5?75:150
  const s=mid+sign*(step.d-threshold)
  if(s<15||s>e.l-15)continue
  const k=sign*(e.w+1.85)
  if(!open31(c,lineSide28(e,s,k),.7))continue
  const [x,y,z]=lineSide28(e,s,k),yaw=e.angle+(sign>0?pi:0)
  const U=(u,h)=>lineSide28(e,s,sign*u,h)
  line16(0x656f70,[x,y,z],[x,y+5.83,z],.152)
  line16(0x68767a,U(e.w+1.85,5.63),U(e.w-2.34,5.63),.139)
  const l=lots[first27+step.n]
  const caption=L(l.en,l.np)+'  ·  '+threshold+L(' m',' मि')
  tag28(c.g,caption,5.21,1.021,...U(e.w-.16,5.86),l.area==='L'?'#863f2a':'#18564d',yaw)
  c.markers33=(c.markers33||0)+1
 }
}

// Shortened landmark approaches use local road bearings and full-size lanes.
function open31(c,p,r){
 const [x,,z]=p
 return vergeFree29(x,z,r)&&!inBay30(c,x,z,r)&&!c.blocks.some(b=>abs(b.x-x)<b.w+r&&abs(b.z-z)<b.d+r)
}
function corner31(id,near,x,z){
 if(near.length!==2||near.some(([,e])=>e.deck29||e.l<12))return
 const arms=near.map(([,e])=>{let f=id===e.a?1:-1;return [e.dx*f,e.dz*f,e.w]})
 const [[a,b,w],[u,v,h]]=arms,turn=a*v-b*u
 if(abs(turn)<.06||a*u+b*v>.22)return
 // Join the two edge stripes with quadratic curves. No curb or obstacle at the apex.
 for(const side of [-1,1]){
  let Q=(t,k)=>{
   const r=1-t,d=side*(w-.45+k),e=-side*(h-.45+k)
   const X=x+r*r*(a*1.62+b*d)+t*t*(u*1.62+v*e)+t*r*(b*d+v*e)*1.1
   const Z=z+r*r*(b*1.62-a*d)+t*t*(v*1.62-u*e)-t*r*(a*d+u*e)*1.1
   return [X,ground8(X,Z)+.099,Z]
  }
  if(min(w,h)>5)for(let j=0;j<6;j++)quad28(0xe2dfd2,Q(j/6,-.055),Q(j/6,.055),Q((j+1)/6,-.055),Q((j+1)/6,.055),5)
 }
}
function arrow31(e,s,dir,k,turn){
 const a=(t,u)=>lineSide28(e,s+dir*t,dir*(k+u),.113)
 const color=0xf2eee0
 const paint=(p,q,r,t)=>quad28(color,a(...p),a(...q),a(...r),a(...t),5)
 paint([-2,-.12],[-2,.12],[.95,-.12],[.95,.12])
 paint([.83,-.63],[.83,.63],[2.08,0],[2.08,0])
 if(turn){
 paint([-.89,0],[-.63,0],[-.22,turn*.81],[.04,turn*.81])
 paint([-.66,turn*.64],[.32,turn*.64],[.38,turn*1.24],[.38,turn*1.24])
 }
}
function apron31(){
 for(let j=0;j<48;j++){
  const f=j*pi/24
  box(j%2?0x36393a:0xf5c643,12.06*sin(f),.32,12.06*cos(f),1.56,.47,.29,0,f)
  if(j%6===3){
   for(let a of [-1,1])box(0xf4eac7,16*sin(f)+cos(f)*.42,.071,16*cos(f)-sin(f)*.42,1.89,.04,.21,0,f+a*.56)
   box(0x27373b,11*sin(f),1.21,11*cos(f),.09,2.34,.09)
   part(cyl,0x194d9a,11*sin(f),2.34,11*cos(f),1.36,.13,1.36,0,f,pi/2)
   box(0xfffbee,11.09*sin(f),2.34,11.09*cos(f),.87,.17,.04,0,f)
   for(let a of [-1,1])box(0xfffbee,11.1*sin(f)-cos(f)*.31,2.34+a*.129,11.1*cos(f)+sin(f)*.31,.49,.13,.04,a*.76,f)
  }
 }
}
function crossing31(c,l){
 // Ratna Park. Reserve both stair runs before placing the overhead walkway.
 const arms=paths8[l.id].map(p=>p[1]).filter(e=>e.w>=5&&!e.bridge&&!e.deck29).sort((a,b)=>b.l-a.l)
 for(const e of arms)for(const f of [.5,.39,.61,.29,.71]){
  const t=e.l*f,d=e.w+2
  if(min(t,e.l-t)<18)continue
  const P=(u,k,h)=>lineSide28(e,t+u,k,h)
  if(![-1,1].every(b=>[0,3,6,9,12].every(u=>open31(c,P(b*u,b*d,0),1.19))))continue
  const steel=0x30424b,red=0xb72d26
  const B=(color,u,v,h,w,H,D)=>box(color,...P(u,v,h),w,H,D,0,e.angle)
  B(steel,0,0,6.14,d*2+2.1,.46,2.62)
  for(const b of [-1,1]){
   B(steel,0,d*b,2.91,.61,6.45,.63)
   B(steel,b*1.27,0,7.49,d*2+2.1,.09,.1)
   B(red,b*1.29,0,6.93,d*2+2.1,1.09,.09)
   tag28(c.g,'रत्नपार्क     •     RATNA PARK',min(12,d*1.7),.95,...P(b*1.35,0,6.94),'#b11e27',e.angle+(b<0?pi:0))
   for(let j=0;j<29;j++){
    const u=(1.31+j*.366)*b,H=6.27-j*.216
    B(0x9a9488,u,b*d,H,2,.22,.38)
    if(j%4===0)for(const s of [-1,1])B(steel,u,b*d+s,.55+H,.065,1.13,.07)
   }
   for(const s of [-1,1]){
    line16(steel,P(1.31*b,d*b+s,7.4),P(11.64*b,d*b+s,1.28),.09)
    line16(steel,P(1.31*b,d*b+s,6.01),P(11.64*b,d*b+s,-.1),.22)
   }
   c.glow.push([0xffdda1,...P(0,4*b,5.89),2,.08,.27,0,e.angle])
  }
  c.cross31=true;return
 }
}
function roadDetails31(c,e){
 if(e.deck29||e.l<22)return
 for(const f of [-1,1]){
  const id=f===1?e.b:e.a,n=lotAt28.get(id)-first27
  if(e.w>=6.5&&paths8[id].length>2&&e.l>36){
   const t=f===1?e.l-20:20
   if(e.w>=7.5){
    arrow31(e,t,f,e.w*.74,1);arrow31(e,t,f,e.w*.246,-1)
    if(e.l>54)for(let s=0;s<4;s++){
     const q=t-f*(3.25+s*2.84),k=e.w*.49*f
     ribbon28(e,q-1.31,q+1.31,k-.068,k+.068,0xf4edcc,.112,5)
    }
   }else arrow31(e,t,f,e.w*.49,0)
  }
  const name=({0:'कलंकी   •   KALANKI',20:'ग्वार्को   •   GWARKO',17:'तीनकुने  /  विमानस्थल',18:'कोटेश्वर  /  भक्तपुर',15:'त्रिभुवन विमानस्थल',7:'नयाँ बसपार्क',38:'ठमेल  •  THAMEL'})[n]
  if(e.l>32&&(name||e.ring27&&paths8[id].length>2&&e.i%3===0)){
   const t=f>0?e.l-min(32,e.l*.53):min(32,e.l*.53)
   const A=(u,h)=>lineSide28(e,t,f*u,h)
   if(!open31(c,A(e.w+1.37,0),.68))continue
   const k=e.w+1.37
   line16(0x5b6261,A(k,0),A(k,7.47),.27)
   line16(0x5b6261,A(k,6.72),A(.16,6.72),.21)
   tag28(c.g,name||'चक्रपथ  •  RING ROAD',e.w+.35,1.64,...A(e.w*.51,6.75),n===20||n===15?'#204679':'#105c49',e.angle+(f>0?pi:0))
   if([17,18].includes(n)){
    // Tapered median refuge and transverse warning bars on the arterial approaches.
    for(let j=0;j<6;j++){
     const s=t-f*(j-1)*1.1
     ribbon28(e,s,s+.18,-.16-j*.074,.16+j*.074,0xffcb4a,.116,5)
    }
   }
  }
 }
 if(state.eco)return
 if(e.bridge){
  for(let s=14;s<e.l-12;s+=6)for(const side of [-1,1]){
   const P=h=>lineSide28(e,s,side*(e.w+.62),h)
   if(!railClear29(e,P(0),P(.5),s,s+.2))continue
   box(0xd9b953,...P(1.24),.24,.23,.3,0,e.angle)
   c.glow.push([0xfbb055,...P(1.36),.23,.059,.14,0,e.angle])
  }
 }else if(e.l>49){
  const b=e.i%2?1:-1,s=19,at=(u,h,k=0)=>lineSide28(e,s+u,b*(e.w+2.36+k),h)
  if(e.i%4===1&&open31(c,at(0,0),.85)){
   box(0x545f61,...at(0,4.2),1.28,1.36,1.05,0,e.angle)
   for(let j=-3;j<=3;j++)box(0x84918b,...at(j*.14,4.23,.61),.184,1.11,.06,0,e.angle)
   for(let j of [-1,0,1])line16(0x363937,at(j*.35,4.89),at(j*.35,7.06),.048)
   box(0xe3b456,...at(0,2.4),.32,.58,.27)
  }
  for(let u=0;u<min(4,e.l/15);u++){
   const p=at(10+u*1.47,-.14,-8.7-e.w*2)
   if(!open31(c,p,1.01))continue
   part(rock,[0x4d6736,0x899548,0x3f5429,0x627d43][u],...p,1.82,1.42+.18*u,1.83)
   if(!u)tree28(c,p[0],p[2],e.i+3)
  }
 }
}
function river31(c,e,len){
 for(const b of [-1,1])for(let t=0;t<len;t+=6){
  const u=min(len,t+6),d=e.w+.27
  const A=(s,k,h)=>lineSide28(e,s,b*(d+k),h)
  if(![t,u].every(s=>{const [x,,z]=A(s,1.36,0);return vergeFree29(x,z,1.75)&&!inBay30(c,x,z,1.82)}))continue
  quad28(0x8b8175,A(t,0,-.38),A(t,1.35,.025),A(u,0,-.38),A(u,1.35,.025),10)
  ribbon28(e,t,u,b*(d+1.35),b*(d+3.38),0xb2a591,.021,9)
  line16(0x787a73,A(t,1.31,.09),A(u,1.31,.09),.22)
  if(!state.eco&&t%24===0){
   const [x,y,z]=A(t,3.46,0)
   if(open31(c,[x,y,z],2))tree28(c,x,z,abs(~~x))
  }
 }
}
function site31(c,l,x,z){
 const y=ground8(x,z),i=l.num
 const B=(col,u,h,v,w,H,D)=>box(col,x+u,y+h,z+v,w,H,D)
 for(const side of [-1,1]){
  if(i===7||i===15){
   const airport=i===15
   if(airport)for(let j=-7;j<=7;j++){
    B(j%2?0x465e62:0x365465,j*2.13,5.9,7.57*side,2.02,3.11,.14)
    B(0xd2cabb,j*2.13,5.6,7.69*side,.086,3.56,.22)
    if(j%4===0)c.glow.push([0xffebb7,x+j*2.13,y+5.38,z+side*7.69,1.81,.85,.078])
   }
   for(let j=-2;j<=2;j++){
    B(0xbebeb5,j*6+2.51,2.46,side*8.47,.24,5.18,.24)
    c.glow.push([0xffdf90,x+j*6,y+4.38,z+side*8.13,2.94,.11,.18])
    if(side>0&&!airport){
     tag28(c.g,'प्लेटफर्म  0'+(j+3),3.9,.88,x+j*6,y+4.91,z+side*9.12,'#254679')
     for(let k=0;k<3;k++)B(0xf4d678,j*6+2.86,.055,11.3+k*3,.11,.05,2)
    }
   }
   if(airport){
    B(0xcac7bb,0,4.17,side*9.75,32,.39,4.8)
    for(let j=-4;j<=4;j++)B(j%2?0xcc3535:0xf5ecde,-11+j*.97,25.63,side*2.45,.97,1.15,.28)
    tag28(c.g,'आगमन   •   ARRIVALS',9,1.3,x,y+4.81,z+side*9.74,'#143f63',side<0?pi:0)
   }
  }else if(i===120||i===155){
   const wood=i===120?0x45291e:0x5b3326
   for(let k=0;k<(i===155?5:3);k++){
    const h=3.6+4.42*k,w=13.6-k*2.15
    B(0xd49f43,0,h+3.29,side*(w/2+2.51),w+5,.105,.155)
    for(let j=-3;j<=3;j++){
     const U=x+w*j*.146
     line16(wood,[U,y+h+1.4,z+side*w*.51],[U,y+h+3,z+side*(w*.5+1.94)],.165,.185)
     line16(wood,[x+side*w*.51,y+h+1.4,z+w*j*.146],[x+side*(w*.5+1.94),y+h+3,z+w*j*.146],.165,.185)
    }
    for(let j=-1;j<=1;j++)for(let a=-2;a<=2;a++)B(0xaa7350,w*(j/3+a*.04),h+1.26,side*(w*.51+.131),.053,2.31,.06)
   }
  }
 }
}
function facade31(c,frontPart,x,z,ex,ez,angle,length,y,step,storefront,heritage,seed,H){
 const shop=lots[first27+38],thamel=dist8(x,z,shop.x,shop.z)<(short30?135:348)
 households33(c,frontPart,x,z,ex,ez,angle,length,y,step,storefront,heritage,seed,H)
 const localSigns=frontage32(c,frontPart,x,z,ex,ez,angle,length,y,step,storefront,seed,H)
 const poster=localSigns|| (thamel?['TREK  •  GEAR','PASHMINA','ठमेल खाजा घर','MOUNTAIN BOOKS','COFFEE  •  चिया','मुद्रा सटही']:heritage?['हस्तकला','जुजु धौ','नेवारी खाजा','धातुकला']:['मिठाई पसल','ढुवानी सेवा','न्यू फार्मेसी','दूध डेरी','ताजा फलफूल','सेवा केन्द्र','मोटर पार्ट्स','चिया चौतारी','दर्जी पसल','फेन्सी स्टोर'])
 if((storefront||thamel)&&step>2.4){
  if((c.sign31||0)<(thamel||localSigns?6:2)){
   tag28(c.g,poster[seed%poster.length],min(5.18,length*.89),.81,x+.23*ex,y+step-.32,z+.23*ez,shopColors28[(seed>>3)%4],angle+pi)
   c.sign31=(c.sign31||0)+1
  }
  if(seed%2)for(let j=0;j<6;j++)frontPart(0xeee1bf,length*(j-2.5)/6,y+step-.883,.59,length*.062,.087,1.231,.14)
  c.glow.push([0xffda8b,x+.37*ex,y+step-1.02,z+.37*ez,length*.67,.111,.17,0,angle])
  if(thamel)for(let j=0;j<10;j++)frontPart([0x206594,0xeee0cb,0xb94028,0x268053,0xdca43a][j%5],length*(j-4.5)/10,y+step-.2+.017*(j-5)**2,1.3,.4,.61,.023)
  if(seed%3===0){
   for(let j=0;j<3;j++){
    frontPart(0x9c6837,(j-1)*.83,y+.29,.9,.76,.37,.63)
    for(let q=-1;q<=1;q++)frontPart([0xaa4029,0xe9ba49,0x6e863d][j],(j-1)*.83+.187*q,y+.57,.88,.16,.19,.43)
   }
  }
 }else if(H>7&&length>4){
  if(heritage){
   for(let j=-4;j<=4;j++)frontPart(0x583629,j*length*.11,y+step*.54,.12,.14,step,.21)
   frontPart(0x77412e,0,y+step,.45,length,.15,1.01,.26)
  }else if(seed%3===0){
   frontPart(0x384e57,0,y+H*.5,.11,length*.41,H-.53,.174)
   for(let j=-2;j<=2;j++)frontPart(0xafb2a8,j*length*.102,y+H*.5,.22,.092,H-.51,.104)
   for(let h=step;h<H-.1;h+=step)frontPart(0x928c7d,0,y+h,.235,length*.41,.16,.155)
  }else if(seed%4===1){
   frontPart(0xa98162,0,y+.88,.37,length*.95,1.85,.21)
   frontPart(0xdcc6a3,0,y+1.89,.37,length*.98,.16,.28)
  }
 }
}
// Reuse the near facade vertex buffer with a much smaller, independent index buffer at distance.
function far31(c,mesh,far){
 const g=new T.BufferGeometry()
 for(const k of ['position','uv','normal','color'])g.setAttribute(k,mesh.geometry.attributes[k])
 g.setIndex(far);g.boundingSphere=mesh.geometry.boundingSphere
 const o=new T.Mesh(g,mesh.material)
 o.visible=false;c.g.add(o);c.far31=o
}
function gardens31(c,e){
 const l=lots[first27+27],near=dist8(e.x+e.l*.5*e.dx,e.z+e.l*.5*e.dz,l.x,l.z)<(short30?99:244)
 if(!near||e.l<39||e.bridge||e.deck29||e.w<5)return
 for(const side of [-1,1]){
  const p=(t,k,h)=>lineSide28(e,t,side*(e.w+k),h)
  for(let s=12;s<e.l-19;s+=8.6){
   const points=[p(s,3,0),p(s+4,3,0),p(s+8.5,3,0),p(s+4,7,0)]
   if(!points.every(q=>open31(c,q,2.05)))continue
   for(let j=0;j<2;j++){
    const a=s+j*4.28,b=a+4.27
    quad28(0x657734,p(a,2,-.19),p(a,7.96,-.19),p(b,2,-.19),p(b,7.96,-.19))
    line16(0x9a5c40,p(a,2.48,.134),p(b,2.48,.134),.51,.568)
    line16(0xc4b39b,p(a,2.48,.47),p(b,2.48,.47),.6,.12)
    for(let k=0;k<9;k++)box(0x304842,...p(a+.47*k,2.48,1.06),.047,1.14,.054,0,e.angle)
    line16(0x273d37,p(a,2.48,1.57),p(b,2.48,1.57),.08)
    box(0xa66047,...p(a,2.48,.77),.58,1.97,.58,0,e.angle)
    box(0xd7c597,...p(a,2.48,1.787),.67,.111,.67,0,e.angle)
    for(let k=0;k<4;k++)part(rock,k%2?0x647e39:0x4c632b,...p(a+k*1.1,3.71,.424),1.49,1.48,1.42)
    const [X,,Z]=p(a+1,5.78,0)
    tree28(c,X,Z,(e.i+~~s+j*2)%26*2)
   }
   c.garden31=(c.garden31||0)+1
  }
 }
}
function portals31(c,e){
 const q=section29.get(e),d=q.road
 if(q.walls)return
 const f=q.s<0?1:-1,k=f===1?.42:.58,s=e.l*k
 const P=(u,h)=>lineSide28(e,s,u,h)
 const angle=e.angle+(f===1?pi:0)
 let support=9.53*f
 if(!open31(c,P(support,0),.44))support=-support
 if(!open31(c,P(support,0),.44))return
 if(d.n===2&&f===1)tag28(c.g,'ग्वार्को  •  GWARKO',9.1,1.36,...P(f*4,6.91),'#195977',angle)
 else tag28(c.g,d.n===1?'कलंकी   ↓   UNDERPASS':'ग्वार्को   ↑   FLYOVER',9.1,1.36,...P(f*4,6.91),'#165447',angle)
 line16(0x424e50,P(support*f<0?8.84*f:-.91*f,7.65),P(support,7.65),.19)
 line16(0x424e50,P(support,0),P(support,7.65),.29)
 for(let j=-3;j<=3;j++)c.glow.push([0xffedbe,...P(f*4+j,7.73),.31,.12,.13,0,angle])
}

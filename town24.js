// Grade a bench below the plot. The hill starts beyond the back wall
// across the full depth of the plot, including on hairpins and fork roads.
function cut24(s){
 let center=Math.round(s/12)*12,depth=5,edge=29
 for(const t of [36,650,1320,2000,...places.map(p=>p[0]),...stations]){
  if(abs(t-s)<17){center=t;depth=15;edge=34;break}
 }
 if(roadKind===3&&depth===5){center=Math.round(s/16)*16;depth=7}
 const y=height(center)-.18
 let wall=min(X(s)-27,verge23(center,depth)-edge)
 return {y,wall}
}
function shelf24(s,t){
 const A=cut24(s),B=cut24(t)
 function surface(c,u,v){
  color.set(c)
  for(let p of [u[0],v[0],u[1],u[1],v[0],v[1]])point(...p)
  // Exposed soil, terrace risers and crops share the route material atlas.
  mark18(pts.length/3-6,c===0x948364?2:c===0x71583c?4:3)
 }
 const line=(x,h)=>[s,t].map((p,j)=>[x(p,j?B:A),h(p,j?B:A),-p])
 const hillHeight=p=>(24+8*sin(p/30))*(1-bpPlain45(roadKind,p));
 const far=line((p,b)=>b.wall-47,(p,b)=>height(p)+hillHeight(p))
 const wall=line((p,b)=>b.wall,(p,b)=>b.y)
 const lot=line(p=>X(p)-7.4,(p,b)=>b.y)
 surface(0x406847,line(p=>X(p)-230,p=>height(p)-25*(1-bpPlain45(roadKind,p))-.2*bpPlain45(roadKind,p)),far)
 if(roadKind===4||roadKind===3||bpPlain45(roadKind,s)>.85)surface(0x547341,far,wall)
 else{
 let edge=wall
 for(let i=0;i<6;i++){
 const level=(p,b,j)=>b.y+(height(p)+hillHeight(p)-b.y)*j/6
 const lip=line((p,b)=>b.wall-7.84*i-1.9,(p,b)=>level(p,b,i+1))
 const bed=i===5?far:line((p,b)=>b.wall-7.84*(i+1),(p,b)=>level(p,b,i+1))
 surface(0x71583c,lip,edge);surface([0x849940,0x9da44b,0x627f36][i%3],bed,lip);edge=bed
 }
 }
 surface(0x82944b,wall,lot)
 surface(0x948364,lot,line(p=>X(p)-6,p=>height(p)-.14))
}
const facades24=['औषधि पसल','खाजा घर','यात्रु निवास','काठ उद्योग','नेपाली कपडा','हिमाल बैंक','किराना पसल','चिया बगान','कृषि केन्द्र','मोटर वर्कशप','हुलाक','मोमो घर']
function shop24(s,i){
 let n=(i*37+Math.floor(i/7)*5+roadKind*11)%facades24.length
 const x=verge23(s,5)-13.3,z=-s,y=height(s),w=5.7+n%3*.76,d=5.9+(i%4)*.65
 const floor=[1,2,3,1,2,3,1,1,2,1,2,2][n],h=3.2*floor
 const paint=[0xe2eadf,0xb4623e,0xf8db97,0x9a8170,0x96bcc1,0xe9e6da,0xe2a893,0xb9cba1,0xdda051,0x80898b,0xe9cdab,0xa14933][n],ink=0x342d2b,trim=[0x1c7465,0xa43721,0x28465c,0x48342b][n%4]
 const front=x+w*.5,flat=n%3===2||n===0||n===4
 box(0x726d66,x,y-.82,z,w+.62,1.63,d+.65)
 function facade(kind,...args){
  const first=pts.length/3
  box(...args)
  mark18(first,kind)
 }
 facade(11,paint,x,y+h*.5,z,w,h,d)
 for(let f=0;f<floor;f++){
  let H=y+f*3.2
  box(0xede1cb,x,H+3.13,z,w+.28,.18,d+.25)
  for(let a of [-1,1]){
   for(let b of [-1,1]){
    box(ink,x+a*1.51,H+1.68,z+b*(d/2+.036),1.37,1.67,.13)
    facade(12,0x385467,x+a*1.51,H+1.68,z+b*(d/2+.113),1.193,1.42,.04)
    box(0xc7bbb0,x+a*1.51,H+1.68,z+b*(d/2+.14),.064,1.45,.036)
   }
   box(ink,front+.012,H+1.39,z+a*d*.29,.095,1.86,1.36)
   facade(12,0x476475,front+.08,H+1.43,z+a*d*.29,.056,1.65,1.19)
  }
  if(f){
   box(0xbfaf96,front+.54,H,z,1.14,.17,d-.25)
   for(let j=-5;j<=5;j++)box(ink,front+1.03,H+.47,z+j*.52,.048,.96,.046)
   box(ink,front+1.03,H+.98,z,.075,.077,5.47)
  }
 }
 if(flat){
  part(cyl,0x20282e,x-.8,y+h+.81,z+.51,1.35,1.61,1.35)
  for(let j=0;j<3;j++)part(cyl,0x394047,x-.8,y+h+.31+j*.48,z+.51,1.41,.06,1.41)
  if(n===2||n===5)box(0x345572,x+1.1,y+h+.44,z-1.48,2.25,.085,2.15,-.28)
 }else for(let a of [-1,1])box(trim,x+a*w*.26,y+h+.48,z,w*.59,.185,d+.74,-a*.31)
 box(ink,front+.075,y+1.19,z,.15,2.38,n===9?4.98:1.67)
 if(n===9||n===3)for(let j=0;j<8;j++)box(0x778684,front+.17,y+2.27-j*.15,z,.06,.132,n===9?4.91:1.6)
 if(n===0){for(let j of [-1,1])box(0x0c9661,front+.19,y+1.8,z+2,.12,j<0?1:.24,j<0?.24:1)}
 if(n%2)for(let j=-5;j<=5;j++)box(j%2?trim:0xf5e1c2,front+.71,y+2.46,z+j*.5,1.51,.084,.494,-.17)
 street26(s,n,front,y,z,d,floor);label(scene,facades24[n],4.96,.69,front+.21,y+2.87,z,'#'+trim.toString(16),'#fff1ce',pi/2)
}

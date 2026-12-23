// CC0 surface materials. Vehicles and road geometry use a common height sampler.
const aggregate30=photos28('worn_asphalt'),slabs30=photos28('concrete_pavement_02')
const walls30=['red_bricks_04','worn_plaster_wall'].map(key=>{
 const img=new Image()
 img.onload=()=>{if(faces29)facadeBook29(true)}
 img.src=sources28[key]
 return img
})
function inBay30(c,x,z,r){
 return c.bays.some(l=>{
  const [u,v]=junctions[l.id],a=x-u,b=z-v,dx=(l.x-u)/l.reach30,dz=(l.z-v)/l.reach30
  const t=clamp(a*dx+b*dz,0,l.reach30+(short30?7.2:18))
  return (a-dx*t)**2+(b-dz*t)**2<((short30?5.9:12)+r)**2
 })
}
function bay30(c,l,e){
 const d=l.reach30,w=5.75
 e.w=w
 for(let a=1;a<d+6;a+=4)ribbon28(e,a,min(d+6,a+4),-w,w,0x575957,.026,1)
 for(let k of [-1,1]){
 ribbon28(e,d-7,d+5.8,k*4.73-.082,k*4.73+.082,0xf8c541,.104,5)
 ribbon28(e,d+5.6,d+5.81,k*.56,k*4.73,0xffdd86,.104,5)
 }
 const [x,y,z]=lineSide28(e,d+7.1,0,0)
 if(!vergeFree29(x,z,3.6))return
 for(let j of [-1,1]){
  const [X,Y,Z]=lineSide28(e,d+7.1,j*2.7,0)
  box(0x415152,X,Y+1.89,Z,.1,4.08,.1)
  box(0xd7d7d2,X,Y+1.29,Z,.117,.47,.117)
 }
 box(0xc1c4b7,x,y+3.7,z,6.7,1.43,.128,0,l.yaw27)
 tag28(c.g,L(l.en,l.np),6.49,1.24,x-e.dx*.076,y+3.7,z-e.dz*.076,l.area==='K'?'#155e55':l.area==='L'?'#873b31':'#1a5068',l.yaw27+pi)
 if(typeof bayBadge38==='function')bayBadge38(c,l,x,y,z,e.dx,e.dz)
}
function roadSkin30(c,e){
 const {l,w,i,rank}=e,h=.057+.001*(i%4),wide=w>=7.5
 const at=(s,k,r=0)=>lineSide28(e,s,k,r)
 const marking=(s,t,k,b,col=0xede8d8)=>ribbon28(e,s,t,k-b/2,k+b/2,col,.096,5)
 const trim=id=>paths8[id].length===2&&!lotAt28.has(id)?1.6:signal28.has(id)?14:9
 const first=trim(e.a),last=l-trim(e.b)
 const count=Math.ceil(l/(short30?5.7:8.25))
 for(let j=0;j<count;j++){
  const a=l*j/count,b=l*(j+1)/count
  ribbon28(e,a,b,-w-1.45,w+1.45,0x998875,-.022,2)
  ribbon28(e,a,b,-w,w,0x454b50,h,1)
  const s=max(a,first),t=min(b,last)
  if(t<=s+.03)continue
  if(wide){marking(s,t,-.115,.094,0xeeb243);marking(s,t,.115,.094,0xeeb243)}
  for(const sign of [-1,1]){
   if(!e.narrow)marking(s,t,sign*(w-.45),.116)
   if(!e.bridge||s<9||t>l-9)continue
   const k=sign*(w+.6),P=at(s,k,.65),Q=at(t,k,.65)
   if(!railClear29(e,P,Q,s,t))continue
   line16(0x9b9d97,P,Q,.39,.93)
   line16(0x4b5150,at(s,k,1.23),at(t,k,1.23),.113)
   box(0x565959,...P,.25,1.32,.25)
  }
 }
 if(!e.narrow)for(let s=first+1;s<last-.7;s+=7.6){
  const t=min(last,s+3.42)
  if(wide)for(const f of [-1,1])marking(s,t,f*w*.49,.137)
  else marking(s,t,0,.143,rank===2?0xe8e2d2:0xf4c361)
 }
 if(e.bridge)return
 if(rank>=2){
  const n=Math.ceil(l/8)
  for(const k of [-1,1])for(let j=0;j<n;j++){
   const a=max(l*j/n,first),b=min(l*(j+1)/n,last)
   if(b-a<1.3)continue
   const f=w+.03,s=(a+b)/2
   const clean=[a+.1,s,b-.1].every(t=>{
    const [x,,z]=at(t,k*(f+.85))
    return !inBay30(c,x,z,1.1)&&vergeFree29(x,z,.34)
   })
   if(!clean)continue
   if(typeof sidewalkSpan52==='function')sidewalkSpan52(c,e,k,a,b);
   const left=k*f,right=k*(f+1.72),lo=at(a,left,.012),hi=at(b,left,.012)
   const A=at(a,left,.218),B=at(b,left,.218),C=at(a,right,.191),D=at(b,right,.191)
   quad28(0xafa28f,A,C,B,D,9)
   quad28(0x9e9589,at(a,right,-.4),C,at(b,right,-.4),D)
   quad28(0x81796f,lo,A,hi,B)
   for(let u=a;u<b;u+=2.2){
    const v=min(b,u+2.19),col=rank>2?(Math.floor(u/2.2)%2?0x393a38:0xddd7c6):0xb7ac9a
    ribbon28(e,u,v,left,k*(f+.21),col,.224)
    quad28(col,at(u,left-k*.012,.061),at(v,left-k*.012,.061),at(u,left-k*.012,.218),at(v,left-k*.012,.218))
   }
   if(!state.eco&&(i+j)%5===2&&b-a>2){
    const side=k*(w-.2)
    ribbon28(e,s-.46,s+.46,side-.16,side+.16,0x242a29,.085)
    for(let t=-.41;t<.46;t+=.115)ribbon28(e,s+t,s+t+.033,side-.16,side+.16,0x81817b,.093)
   }
   if(j===0||a===first)quad28(0x897e74,lo,A,at(a,right,-.16),C)
   if(j===n-1||b===last)quad28(0x897e74,hi,B,at(b,right,-.16),D)
  }
 }
 if(state.eco)return
 if(l>=49&&i%3===1){
  const s=l*.54,d=(i%2?1:-1)*(w*.6)
  const p=(u,v)=>at(s+u,d+v,.079)
  quad28(0x403f3d,p(-2.9,-.63),p(-2.76,.76),p(2.28,-.67),p(2.43,.66),10)
  const q=(u,v)=>at(s+u,d+v,.082)
  quad28(0x313338,q(-2.8,-.58),q(-2.66,.68),q(2.2,-.61),q(2.33,.59),10)
 }
 if(i%5===0&&l>47){
  const s=l*.42,k=(i%2?-1:1)*w*.67
  const [x,y,z]=at(s,k,0)
  part(cyl,0x373b3a,x,y+.068,z,.73,.052,.73)
  part(cyl,0x595952,x,y+.098,z,.63,.021,.63)
  for(let m=-2;m<=2;m++)box(0x2e3433,x,y+.115,z+m*.089,.34,.013,.025)
 }
}
function streetLife30(c){
 for(const l of c.data.st){
  const f=l.yaw27
  for(const side of [-1,1]){
   const p=short30?9.3:16.8,x=l.x+side*cos(f)*p,z=l.z-side*sin(f)*p
   if(!vergeFree29(x,z,3.5)||inBay30(c,x,z,2.2)||c.blocks.some(o=>abs(o.x-x)<o.w+2.4&&abs(o.z-z)<o.d+2.4))continue
   const y=ground8(x,z)
   if((l.num+side+1)%3===0){tree28(c,x,z,l.num+side+9);continue}
   if(l.num%2&&side<0)continue
   const at=(s,d,h)=>[x+sin(f)*s+d*cos(f),y+h,z+cos(f)*s-d*sin(f)]
   const metal=0x344c52
   for(const s of [-2.27,2.27]){
    box(metal,...at(s,.79*side,1.16),.074,2.93,.088,0,f)
    box(metal,...at(s,0,2.52),1.9,.09,.083,0,f)
   }
   box(l.area==='L'?0x82372d:0x396776,...at(0,0,2.63),2.38,.135,5.32,0,f)
   box(0x82847c,...at(0,.42*side,.46),.49,.09,4.09,0,f)
   for(const s of [-1.8,0,1.8])box(metal,...at(s,.46*side,.22),.41,.5,.12,0,f)
   if(c.people.length<9&&state.city28!==false){
    const [u,,v]=at(.88,-.49*side,0)
    queue32(c,l,at,side,f)
   }
  }
 }
}
function plinth30(ps){
 for(let i=0;i<ps.length;i++){
  const a=ps[i],b=ps[(i+1)%ps.length],l=dist8(...a,...b)
  if(l<.1)continue
  const ex=(b[1]-a[1])/l,ez=(a[0]-b[0])/l
  const point=(p,d,h)=>[p[0]+ex*d,ground8(p[0]+ex*d,p[1]+ez*d)+h,p[1]+ez*d]
  quad28(0x92867b,point(a,0,-.308),point(b,0,-.308),point(a,1.5,-.309),point(b,1.5,-.309),9)
  quad28(0x504943,point(a,0,-.264),point(b,0,-.264),point(a,.34,-.266),point(b,.34,-.266))
 }
}

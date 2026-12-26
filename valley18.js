// Sky and terrain
const dusk18=sky.material.uniforms.darkness,time18={value:0},wind18={value:0},strength18={value:1}
sky.material.uniforms.peaks18={value:range18}
sky.material.uniforms.bend18={value:0}
sky.material.uniforms.travel22={value:0}
sky.material.fragmentShader=`
uniform float travel22;
uniform float darkness,cloud,wind,east10,bend18;
uniform sampler2D peaks18;
varying vec3 v;
void main(){
 vec3 d=normalize(v);
 float angle=atan(d.x,-d.z)/6.2831853;
 float across=1.-abs(fract(angle*2.+0.216+bend18)*2.-1.);
 float h=asin(clamp(d.y,-1.,1.));
 float north=smoothstep(-.70,.98,-d.z);
 float rise=.228+.212*north+.024*sin(angle*18.8496+1.);
 float y=.083+h/rise;
 vec3 peaks=texture2D(peaks18,vec2(.003+.994*across,clamp(y,.004,.999))).rgb;
 vec3 zenith=mix(vec3(.133,.338,.685),vec3(.029,.136,.36),smoothstep(.24,1.43,h));
 vec3 day=mix(peaks,zenith,smoothstep(.85,1.03,y));
 day=mix(day,vec3(.104,.169,.202),.76*(1.-smoothstep(.0,.014,h-.053-.017*sin(angle*81.)-.011*cos(angle*147.)-.007*sin(angle*264.))));
 vec2 sheet=d.xz/max(.083,d.y)*.98+vec2(.005*travel22,.002*travel22);
 float wisps=.37*sin(sheet.x+1.41*sin(sheet.y))+.32*cos(sheet.y*2.3+sheet.x*.28)+.21*sin(sheet.x*4.1+sheet.y*2.)+.10*sin(sheet.y*8.4+sheet.x*5.);
 day=mix(day,vec3(.83,.87,.90),smoothstep(.25,.84,wisps)*smoothstep(.147,.61,h)*.68);
 // Distant foothill silhouettes with haze between the snowline and the valley.
 float fold32=sin(angle*125.66)*.009+sin(angle*483.8)*.0035+sin(angle*1300.6)*.0009;
 float rim32=.072+north*.043+fold32+.018*sin(angle*37.6991)+.008*sin(angle*87.965);
 float mist32=1.-smoothstep(.019,.097,abs(h-rim32));
 day=mix(day,vec3(.56,.644,.714),.165*mist32);
 day=mix(day,vec3(.206,.304,.366)+fold32*2.,.60*(1.-smoothstep(rim32,rim32+.002,h)));
 day=mix(day,vec3(.104,.192,.222),.65*(1.-smoothstep(.060,.062,h-fold32*.7-.014*sin(angle*62.83))));
 float valley=1.-smoothstep(.04,.236,y);
 day=mix(day,vec3(.135,.241,.316),.81*valley+.045);
 float glow=sin(3.14159*darkness);
 float air=smoothstep(.42,.85,y);
 vec3 sun=normalize(vec3(.42*east10,.5-.41*darkness,-1.));
 float gap=distance(d,sun);
 day=mix(day,day*vec3(1.54,.78,.49)+vec3(.13,.014,.001),glow*(1.-.81*air));
 day+=glow*(vec3(.5,.16,.06)*exp(-abs(h)*4.)+vec3(1.,.44,.15)*exp(-gap*5.));
 day+=air*vec3(1.,.82,.55)*(2.1*(1.-smoothstep(.011,.014,gap))+.27*exp(-gap*6.));
 day=mix(day,vec3(.34,.422,.47)*(.96-.31*smoothstep(-.1,.48,h)),cloud*(.98-.41*smoothstep(.025,.26,h)));
 vec3 night=mix(peaks*vec3(.022,.032,.063),vec3(.003,.008,.024),smoothstep(.3,.98,y));
 gl_FragColor=vec4(mix(day,night,smoothstep(.14,1.,darkness)),1.);
 #include <colorspace_fragment>
}`
const terrainCodes18=new Map()
;[[1,0x454b50,0x42494f,0x363d40,0x3c4248,0x2e363a,0x495259],
[2,0xb2946a,0x75533c,0x9a876d,0x795e42,0x79533a,0x593c2a,0x998875,0x776652,0xa07c51],
[3,0x82944b,0x406847,0x547341,0x46694c,0x5b824b,0x487653],
[4,0x887862],[5,0xffefd0,0xffd58a,0xf7ce78,0xf5efdf,0xffd679,0xe3e3d0],
[6,0x369e9e,0x379e9e,0x82ccc0]].forEach(([code,...values])=>values.forEach(n=>terrainCodes18.set(n,code)))
function stripCode18(c){return terrainCodes18.get(c)||0}
land18=mat.clone();land18.userData={shared18:true,shadow18:true}
land18.onBeforeCompile=s=>{
 Object.assign(s.uniforms,{aggregate30:{value:aggregate30},slabs30:{value:slabs30},tar28:{value:pavement28},wall28:{value:brick28},albedo18:{value:groundTex18},rain18:roadWet,grain18:{value:grainMap},sun18:sunBlend,clock18:time18,quality18:strength18,mist18:mist12,ao18:{value:shadeMap18},inTown18:groundShade18})
 s.vertexShader='attribute vec3 surface18;varying vec3 zone18,place18;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nzone18=vec3(surface18.x,surface18.yz/64.);place18=(modelMatrix*vec4(position,1.)).xyz;')
 s.fragmentShader=`
 varying vec3 zone18,place18;
 uniform sampler2D albedo18,grain18,ao18,tar28,wall28,aggregate30,slabs30;uniform float inTown18;
 uniform float rain18,sun18,clock18,quality18,mist18;
 // Mirror tiling inside an atlas cell avoids discontinuities across repeats.
 vec3 tile18(vec2 cell,vec2 p){
  vec2 f=abs(fract(p*.5)*2.-1.);
  return texture2D(albedo18,cell+.012+.476*f).rgb;
 }
 `+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 float layer=zone18.x;
 vec2 p=place18.xz;
 vec2 lateral=zone18.yz;
 float a=abs(lateral.x);
 float dist=length(vViewPosition);
 float fine=1.-smoothstep(12.,88.,dist);
 float macro=texture2D(grain18,p*.00083).r;
 float grain=texture2D(grain18,p*.064).r;
 if(layer>.5&&layer<1.5){
   vec2 u=p+vec2(.18,-.32)*macro;
   vec3 tar=tile18(vec2(0.,.5),u*.168);
   tar=mix(vec3(.112,.122,.131),tar,.25+fine*.72)*vec3(.94,1.,1.045);
   if(quality18>.5)tar=mix(tar,texture2D(tar28,p*.173).rgb*.91+vec3(.018),.78*fine);
   float roadWidth=lateral.y;
   float wheelCenter=roadWidth>7.48?(a<roadWidth*.5?roadWidth*.242:roadWidth*.733):max(1.85,roadWidth*.48);
   float track=abs(abs(a-wheelCenter)-.86);
   if(fine>.01&&quality18>.4){
    vec3 grit30=texture2D(aggregate30,mat2(.76,-.65,.65,.76)*p*.287).rgb;
    float stones30=dot(grit30,vec3(.27,.62,.11));
    tar=mix(tar,vec3(stones30*1.72+.009)*vec3(1.035,1.,.97),.43*fine);
    float patch30=texture2D(grain18,p*.0088).r;
    tar*=.84+.33*patch30;
    // Multi-scale patched tar, road-edge dust and hairline aggregate cracks.
    float coarse33=texture2D(grain18,p*.019+grain*.012).r;
    float seam33=1.-smoothstep(.0016,.009+fwidth(coarse33),abs(coarse33-.43));
    float chip33=smoothstep(.2,.83,stones30*3.+grain*.37);
    float dirt33=smoothstep(.61,.93,grain*.39+macro*.77);
    tar*=1.-.34*seam33*fine*(.22+.78*dirt33);
    tar+=vec3(.014,.012,.009)*fine*chip33;
    tar*=.89+.21*coarse33;
    if(roadWidth>.01){
     float grit33=smoothstep(.65,1.,a/roadWidth)*(.21+.79*chip33)*fine;
     tar=mix(tar,vec3(.275,.224,.162),grit33*.37);
    }
    tar*=mix(1.,.84,fine*(1.-smoothstep(.014,.066,abs(patch30-.445))));
   }
   float darken=roadWidth>.1?1.-.195*(1.-smoothstep(.08,.52,track+.087*macro)):1.;
   float wear=smoothstep(lateral.y-1.58,lateral.y+.03,a+grain*.18);
   if(lateral.y==0.)wear=.0;
   diffuseColor.rgb=mix(tar,vec3(.25,.204,.161),wear*.46)*(.69+.31*macro+.1*grain)*darken;
   diffuseColor.rgb*=1.-.49*rain18;
 }else if(layer>1.5&&layer<2.5){
   diffuseColor.rgb=tile18(vec2(.5),p*.226)*(.82+.32*macro)*(.96-.45*rain18);
 }else if(layer>2.5&&layer<3.5){
   vec2 u=p+place18.y*.3;
   vec3 field=tile18(vec2(0.),u*.155);
   vec3 soilPatch=tile18(vec2(0.),u.yx*.032+macro*.04);
   diffuseColor.rgb=mix(field,soilPatch,.46)*(vec3(.49,.72,.69)+vec3(.61,.52,.35)*macro)*(.94-.29*rain18);
   if(p.x>1160.){
    vec2 city30=p-vec2(${balanced31?'5600.':short30?'4000.':'14000.'},0.);
    city30*=${mapScale31+'.'};
    float range30=min(length(city30*vec2(.92,.88)),length(city30-vec2(10500.,3400.))*2.35);
    float urban30=(1.-smoothstep(3800.,7200.,range30))*smoothstep(.16,.57,macro+grain*.3);
    vec3 soil30=texture2D(slabs30,p*.125).rgb*vec3(.82,.73,.65);
    diffuseColor.rgb=mix(diffuseColor.rgb,soil30*(.58+.69*grain)*(.92-.45*rain18),urban30*.89);
   }
 }else if(layer>3.5&&layer<4.5){
   vec3 n=abs(normalize(cross(dFdx(place18),dFdy(place18))));
   vec2 uv=n.y>.68?p:vec2(n.x>n.z?p.y:p.x,place18.y);
   diffuseColor.rgb=tile18(vec2(.5,0.),uv*.122)*(.68+.42*macro)*vec3(.85,.94,.98);
 }else if(layer>4.5&&layer<5.5){
   float flake33=texture2D(grain18,p*.86).r;
   float paint33=clamp(.61+grain*.46-.32*macro,.24,.98);
   diffuseColor.rgb=mix(vec3(.091,.095,.101),diffuseColor.rgb,paint33*(1.-fine*.58*smoothstep(.65,.83,flake33)));
 }else if(layer>5.5&&layer<6.5){
   float wave=texture2D(grain18,p*vec2(.004,.057)+clock18*vec2(.002,.032)).r;
   diffuseColor.rgb=vec3(.041,.212,.213)*(.77+wave*.52);
  }else if(layer>10.5){
   // Retain original paint and glazing colours for the detailed material pass.
  }else if(layer>9.5){
   vec3 surface30=texture2D(aggregate30,p*.37).rgb;
   diffuseColor.rgb=(diffuseColor.rgb*.72+vec3(dot(surface30,vec3(.26,.64,.1)))*.5)*(.87+.25*grain)*(.99-.39*rain18);
 }else if(layer>8.5){
   diffuseColor.rgb=texture2D(slabs30,p*.36).rgb*vec3(1.16,1.14,1.1)*(.82+.19*macro+.18*grain)*(.97-.44*rain18);
 }else if(layer>7.5){
   vec3 n28=abs(normalize(cross(dFdx(place18),dFdy(place18))));
   vec2 b28=vec2(n28.x>n28.z?p.y:p.x,-place18.y);
   diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(wall28,b28*.23).rgb*1.23,.48+.39*fine);
 }else if(layer>6.5){
   diffuseColor.rgb=vec3(.226,.213,.193)*(.62+tile18(vec2(0.,.5),p*.13)*2.68+macro*.24);
 }else{
   diffuseColor.rgb*=.82+.18*grain+.12*macro;
 }
 `).replace('#include <opaque_fragment>',`
 if(layer>.5&&layer<1.5){
  float glint=pow(1.-abs(dot(normalize(vViewPosition),normalize(normal))),3.);
  float pool=smoothstep(.25,.87,macro+grain*.16);
  float ripple=sin(41.*p.x+52.*p.y+clock18*4.)*.052*grain;
  if(rain18>.27&&quality18>.5&&fine>.05){
   vec2 cell=p*4.2;
   float phase=fract(clock18*2.24+dot(floor(cell),vec2(.385,.761)));
   vec2 center=fract(cell)-.5;
   float ring=1.-smoothstep(.013,.064,abs(length(center)-.41*phase));
   ripple+=ring*pool*(1.-phase)*.39*fine;
  }
  vec3 sky18=mix(vec3(.025,.045,.09),vec3(.37,.52,.64),sun18);
  if(quality18>.5&&rain18>.13){
   vec2 view33=normalize(vViewPosition.xz+vec2(.0001));
   float gloss33=pow(max(0.,dot(view33,vec2(.854,.52))),16.);
   sky18+=vec3(.52,.353,.214)*gloss33*pool*sun18;
   sky18*=.89+.19*grain+.11*ripple;
  }
  outgoingLight=mix(outgoingLight,sky18,clamp(rain18*(.07+glint*(pool*.54+.16+ripple)),.0,.76));
 }
 if(inTown18>.5&&layer>.5&&layer<7.5){
   outgoingLight*=mix(.38,1.,texture2D(ao18,p/2400.+.5).r);
 }
 #include <opaque_fragment>`).replace('#include <fog_fragment>',`#include <fog_fragment>
 #ifdef USE_FOG
 if(mist18>.12&&quality18>.5&&vFogDepth>6.){
  vec3 path=place18-cameraPosition;
  float od=0.;
  for(int k=0;k<5;k++){
   vec3 samplePoint=cameraPosition+path*(float(k)+.5)*.2;
   float haze=texture2D(grain18,samplePoint.xz*.00032+vec2(clock18*.00016,.0)).r;
   od+=haze*exp(-max(.0,samplePoint.y)*.083);
  }
  gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,1.-exp(-od*mist18*min(dist,165.)*.00095));
 }
 #endif`)
}
// Collect vegetation and facades by cell for frustum culling and streamed route disposal.
const cells18=new Map()
function cell18(x,z){
 const key=building?0:Math.floor(x/124)*100+Math.floor(z/124)
 if(!cells18.has(key))cells18.set(key,{trees:[],faces:[]})
 return cells18.get(key)
}
const noise18=(x,z)=>abs(sin(x*12.32+z*7.415)*43758.7)%1
function plant18(x,y,z,k,index,shrub=false){
 const v=noise18(x,z),height=k*(index%2?8.45:7.35),w=height*[.86,.48,1.05,.51][index]
 cell18(x,z).trees.push([x,y,z,height,w,index,v,shrub])
}
function facade18(x,y,z,w,h,ang,index,level=0){
 cell18(x,z).faces.push([x,y,z,w,h,ang,index,level])
}
function shopWalls18(x,y,z,w,d,h,i){
 const index=Math.abs(i)%4,levels=Math.max(1,Math.round(h/3.2)),floor=h/levels
 for(let j=0;j<4;j++){
  let angle=j*pi/2,width=j%2?d:w,offset=(j%2?w:d)/2+.157
  let a=x+sin(angle)*offset,b=z+cos(angle)*offset
  for(let r=0;r<levels;r++){
   const business=r===0
   facade18(a,y+floor*r,b,width,floor,angle,index,business?1:2)
  }
 }
}
const leaves18=new T.MeshBasicMaterial({map:trees18,alphaTest:.39,vertexColors:true,side:T.DoubleSide})
const walls18=new T.MeshLambertMaterial({map:shops18,vertexColors:true,side:T.DoubleSide})
const treeDepth18=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:trees18,alphaTest:.45,side:T.DoubleSide})
leaves18.userData=walls18.userData={shared18:true,shadow18:true}
const eye18={value:new V()}
function foliageShader18(s){
 Object.assign(s.uniforms,{origin18:eye18,t18:time18})
 s.vertexShader='attribute vec2 offset18;uniform vec3 origin18;uniform float t18;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 vec2 delta=origin18.xz-position.xz;
 vec2 right18=normalize(vec2(delta.y+.0001,-delta.x));
 float gust32=.56+.44*sin(position.z*.054+t18*.83+position.x*.047);
 float sway32=.052*offset18.y*sin(.41*position.x+.49*position.z+t18*1.8);
 transformed.xz+=right18*(offset18.x+sway32+gust32*offset18.y*.054*sin(t18*3.2+position.x*.43+offset18.x*.35));
 transformed.y+=abs(offset18.x)*.021*gust32*sin(t18*3.9+position.z+offset18.x);
 `)
}
leaves18.onBeforeCompile=treeDepth18.onBeforeCompile=foliageShader18
function finishPlants18(parent,n,local=null){
 for(let {trees,faces} of local?[local]:cells18.values()){
 for(const leafy of [true,false]){
 const list=leafy?trees:faces
 if(!list.length)continue
 const pos=[],uv=[],off=[],tint=[],inds=[]
 const corners=[[0,0],[1,0],[1,1],[0,1]]
 for(let row of list){
  let [x,y,z,h,w,index,v,shrub]=row
  let base=pos.length/3
  if(leafy){
   const [u0,u1,mid]=[[.004,.295,.154],[.301,.485,.38],[.493,.775,.589],[.785,.998,.887]][index]
   for(const [a,b] of corners){
    const edge=v>.5?a:1-a,U=u0+(u1-u0)*edge
    pos.push(x,y+h*b,z);off.push((U-mid)/(u1-u0)*w*(v>.5?-1:1),b)
    uv.push(U,shrub?.24+.745*b:.007+b*(index===2?.837:.99))
    const tone=(.58+v*.46)*(.48+.68*b)
    tint.push(tone*.93,tone,tone*(.96+.25*v))
   }
  }else{
   let [x,y,z,width,height,angle,i,level]=row
   for(let [a,b] of corners){
    pos.push(x+width*(a-.5)*cos(angle),y+b*height,z-width*(a-.5)*sin(angle))
    uv.push((i%2)*.5+.004+a*.492,.5-Math.floor(i/2)*.5+(level===2?.257:.005)+b*(level?.237:.49))
    let f=.88+noise18(x,z)*.17
    tint.push(f,f,f)
   }
  }
  for(let k of [0,1,2,0,2,3])inds.push(base+k)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.setAttribute('color',new T.Float32BufferAttribute(tint,3))
 if(leafy)geo.setAttribute('offset18',new T.Float32BufferAttribute(off,2))
 geo.setIndex(inds);if(!leafy)geo.computeVertexNormals()
 if(leafy)geo.setAttribute('uv',new T.Uint16BufferAttribute(uv.map(n=>Math.round(n*65535)),2,true))
 geo.computeBoundingSphere();geo.boundingSphere.radius+=14
 const m=new T.Mesh(geo,leafy?leaves18:walls18)
 if(leafy){m.customDepthMaterial=treeDepth18;m.userData.trees19=list}
 m.castShadow=true;m.receiveShadow=!leafy;parent.add(m)
 if(!local&&building){m.chunk=(n+1)*100;building.push(m)}
 }
 }
 if(!local)cells18.clear()
}

function frame18(t,m){
 const home=mode==='menu',dark=dusk18.value,cloud=sky.material.uniforms.cloud.value
 garageDay18.value=home?1:0
 if(home){bayView18.value.copy(camera.position).sub(m.position);depot.scale.z=modelID()===5?1.48:1}
 time18.value=.001*t;strength18.value=state.eco?0:state.quality
 eye18.value.copy(camera.position)
 sky.material.uniforms.bend18.value=home?0:clamp(tr.x*.000037,-.064,.064)
 let twilight=sin(dark*pi)
 leaves18.color.setRGB(1-.976*dark,.95-.925*dark,.90-.84*dark).multiplyScalar(1-.4*cloud)
 leaves18.color.r+=.25*twilight
 if(!home&&state.weather!==2)scene.fog.density=.00241+.0057*cloud
 if(!home&&state.weather!==2){
  const dawn=sin(dark*pi)
  scene.fog.color.setRGB(.103+.155*dawn,.187+.035*dawn,.246-.049*dawn)
  scene.fog.color.lerp(new T.Color(0x9aafbc),cloud).lerp(new T.Color(0x13223d),dark*dark)
 }
 groundShade18.value=!!isWorld()?1:0
 if(!home)sky.material.uniforms.bend18.value+=.08
 if(!home&&cam===0&&!photo&&!walking&&!(isWorld()&&terminal9()>=0&&abs(tr.v)<.45)&&!boarding){
  camera.position.y-=clamp(m.rotation.x,-.12,.12)*(7.2+car().l/2)*state.view11
 }

}
// Low-frequency, baked contact shade under roadside homes and trees.
const groundShade18={value:0},shadeCanvas18=document.createElement('canvas')
shadeCanvas18.width=shadeCanvas18.height=1536
const shadeMap18=new T.CanvasTexture(shadeCanvas18);shadeMap18.flipY=false
function bake18(){
 const c=shadeCanvas18.getContext('2d')
 c.fillStyle='#fff';c.fillRect(0,0,1536,1536)
 c.setTransform(.64,0,0,.64,768,768)
 function disc(x,z,r,d){
 const a=c.createRadialGradient(x,z,0,x,z,r)
 a.addColorStop(0,'rgba(0,0,0,'+d+')');a.addColorStop(.47,'rgba(0,0,0,'+d*.55+')');a.addColorStop(1,'rgba(0,0,0,0)')
 c.fillStyle=a;c.fillRect(x-r,z-r,2*r,2*r)
 }
 for(const cell of cells18.values())for(let [x,y,z,h,w,i,t,low] of cell.trees){
  disc(x,z,low?1.7:4+h*.31,.67)
  if(!low)disc(x-h*.27,z-h*.22,w*.66,.59)
 }
 for(const b of blockers)if(b.d>1.2)disc(b.x,b.z,Math.max(b.d,b.w)+6,.92)
 shadeMap18.needsUpdate=true
}
// A roadside Buddhist shrine, including stepped plinth, white dome, gilded spire and bunting.
function chaitya18(x,z,size){
 const y=ground8(x,z),white=0xeee4cc,gold=0xd49834
 const post=(c,dy,r,h)=>part(cyl,c,x,y+dy*size,z,r*size,h*size,r*size)
 for(let n=0;n<4;n++)post(n===1?0x99503a:white,.22+.44*n,12-n*1.11,.48)
 part(ball12,white,x,y+1.63*size,z,8.05*size,7*size,8.05*size)
 for(let j of [-1,1])box(0xf0bf4b,x,y+(5.6+.72*j)*size,z,3.1*size,.19*size,3.1*size)
 box(white,x,y+5.6*size,z,2.75*size,1.4*size,2.75*size)
 for(let n=0;n<13;n++)post(n%2?0xe5ab45:gold,6.5+.246*n,2.97-n*.181,.26)
 post(0x5b3726,10.03,.13,1.26);post(gold,9.82,1.36,.19)
 part(ball12,gold,x,y+10.76*size,z,.52*size,.73*size,.52*size)
 for(let j=0;j<8;j++){
  let a=pi*j/4
  const p=f=>[x+6.6*f*sin(a)*size,y+(9.84-7.96*f-.51*sin(pi*f))*size,z+6.6*f*cos(a)*size]
  for(let k=0;k<18;k++){
   const q=p(k/18),r=p((k+1)/18)
   line16(0x48382c,q,r,.018)
   if(k%3!==2)quad16([0xa62f28,0xf0e9c8,0x195d86,0xfccb3f,0x26835f][(j+k)%5],q,r,[r[0],r[1]-.39,r[2]],[q[0],q[1]-.35,q[2]])
  }
 }
 for(let j=0;j<4;j++){
  let a=j*pi/2
  for(let d of [-1,1]){
   const p=(u,v)=>[x+(1.39*sin(a)+d*u*cos(a))*size,y+v*size,z+(1.39*cos(a)-d*u*sin(a))*size]
   line16(0x132433,p(.12,5.69),p(.53,5.88),.065)
   line16(0x132433,p(.53,5.88),p(1.01,5.83),.065)
   part(ball12,0x172b3a,...p(.56,5.59),.24*size,.24*size,.24*size)
   line16(0x172b3a,p(.25,5.6),p(.95,5.6),.048)
  }
 }
 solid8(x,z,11*size,11*size)
}
function bazaar18(x,z,a){
 const y=ground8(x,z)
 for(let k of [-1,0,1]){
 const t=z+k*1.04
 box(0x92613b,x,y+.37,t,1.11,.77,.98)
 for(let r=0;r<4;r++)box(0xba8750,x+.56*a,y+r*.18+.12,t,.044,.135,1)
 for(let n=0;n<10;n++)part(rock,[0xe09322,0xc3391d,0x92a53f][k+1],x+.26*sin(n),y+.83,t+n*.084-.4,.23,.21,.23)
 }
 box(0x765032,x,y+1.28,z,.08,2.62,.08)
 for(let n=0;n<12;n++){
 let p=k=>[x+1.84*sin(k*pi/6),y+2.15,z+1.84*cos(k*pi/6)]
 let q=p(n),r=p(n+1)
 quad16(n%2?0xf1cc5f:0xa6271b,[x,y+2.84,z],q,r,[x,y+2.84,z])
 }
}
function valley18(){
 const flush=()=>{let m=batch(town8);if(m)m.castShadow=m.receiveShadow=true}
 // Water-height corrections at the raised east bank and graded ends.
 river8.material=new T.MeshPhongMaterial({specular:0xaccfdb,shininess:63,color:0x398880,side:T.DoubleSide})
 river8.material.onBeforeCompile=s=>{
  s.uniforms.clock18=time18;s.uniforms.grain18={value:grainMap}
  s.vertexShader='varying vec2 water18;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nwater18=position.xy;')
  s.fragmentShader='uniform float clock18;uniform sampler2D grain18;varying vec2 water18;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float a=texture2D(grain18,water18*vec2(.005,.028)+vec2(-.004,.012)*clock18).r;
   float b=texture2D(grain18,water18*vec2(.012,.074)+vec2(-.022,-.017)*clock18).r;
   diffuseColor.rgb=mix(vec3(.026,.154,.162),vec3(.29,.53,.55),pow(a*.56+b*.44,3.2));
   float seam19=sin(.93*water18.y+3.41*a-.416*water18.x+3.52*clock18);
   float foam19=smoothstep(.925,.995,seam19)*smoothstep(.39,.76,b);
   diffuseColor.rgb+=vec3(.22,.29,.31)*foam19;
   diffuseColor.rgb*=.91+.145*sin(.162*water18.y+2.*a+.6*clock18);
   `).replace('#include <opaque_fragment>',`#include <opaque_fragment>
    if(reflectPass60)gl_FragColor.a=.22;`)
  s.uniforms.reflectPass60=daylight60.reflections
  s.fragmentShader='uniform bool reflectPass60;\n'+s.fragmentShader
 }
 for(const z of [-280,-160]){
 const sign=z===-280?1:-1
 for(let j=-1120;j<1160;j+=5){
  let depth=p=>9+sin(.044*p)*2.3+cos(.09*p)*1.5
  let at=(x,v)=>[x,v?-3:ground8(x,z)-.17,z+sign*(v?depth(x):-.35)]
  quad16(0x86887a,at(j,0),at(j+5,0),at(j+5,1),at(j,1))
  mark18(pts.length/3-6,4)
  if(locate(j,z).d>14&&noise18(j,z)>.15)plant18(j,ground8(j,z)-.28,z-sign*(1.5+noise18(z,j)*6),.55+.85*noise18(j,z),j%3?1:2)
  if(j%100===0)flush()
 }
 }
 flush()
 // Tree-covered rolling hills at the outer edges of the map.
 for(let k=0;k<4;k++){
 const east=k%2,side=k<2?1:-1
 const pointAt=(s,t)=>{
  let w=east?(side>0?1156:1116):(side>0?896:796)
  const p=(w+t)*side,x=east?p:s,z=east?s:p
  return [x,ground8(x,z)-.52+t*(.46+.15*sin(.023*s)+.075*cos(.065*s+.012*t)+.11*sin(.049*t+.016*s)),z]
 }
 for(let u=-1260;u<1260;u+=12){
  for(let t=0;t<288;t+=16){
   const p=pointAt(u,t)
   quad16(0x285328,p,pointAt(u+12,t),pointAt(u+12,t+16),pointAt(u,t+16));mark18(pts.length/3-6,t>76?4:3)
   if(t<100&&(t<40||noise18(u,t)>.59))plant18(p[0],p[1]-.96,p[2],1.4+.9*noise18(u,t),u%7?3:1)
  }
  if(u%120===0)flush()
 }
 flush()
 }
 for(let [x,z,size] of [[39,197,1.35],[-341,-98,1.23],[-894,-342,1.37],[519,345,1.2],[-562,-434,1.42],[744,93,1.2]]){
  if(!place10(x,z,10,10))continue
  chaitya18(x,z,size);flush()
 }
 for(let [x,z] of [[-947,-366],[-947,-409],[13,310],[13,371]]){
  if(locate(x,z).d>10){bazaar18(x,z,-1);solid8(x,z,1.2,3.1);flush()}
 }
 // Interrupted banks of service poles, with slack cables, insulators and fuse boxes.
 for(const e of roads){
  if(e.narrow||e.l<134||e.i===64||e.ridge)continue
  let last=null
  for(let s=29;s<e.l-19;s+=38){
   let [x,y,z]=coords15(e,s,-9.56)
   if(locate(x,z).d<9.2||z< -148&&z> -292||lots.some(l=>dist8(x,z,l.x,l.z)<41)){last=null;continue}
   box(0x787469,x,y+4.2,z,.205,8.91,.204)
   box(0x413939,x,y+8.08,z,2.9,.13,.16,0,e.angle)
   box(0xe0d5bd,x,y+1.22,z,.225,1.94,.223)
   for(let k of [-1,0,1]){
    let q=[x+k*e.dz,y+8.3,z-k*e.dx]
    box(0x332d21,...q,.129,.37,.125)
    if(!last)continue
    let p=last[k+1]
    const at=f=>[p[0]+f*(q[0]-p[0]),p[1]+f*(q[1]-p[1])-.82*sin(pi*f),p[2]+f*(q[2]-p[2])]
    for(let j=0;j<4;j++)line16(0x2e2825,at(j/4),at((j+1)/4),.031)
   }
   last=[-1,0,1].map(k=>[x+k*e.dz,y+8.3,z-k*e.dx])
  }
  flush()
 }
 // Soft clumps on the verge soften the road cut without putting obstacles on the lane.
 for(const e of roads){
  for(let s=23;s<e.l-23;s+=6.37){
   for(let a of [-1,1]){
    let w=noise18(e.i+s,a)
    if(w<.26)continue
    let [x,y,z]=coords15(e,s,a*((e.narrow?6.06:9.16)+3*w))
    if(locate(x,z).d<8||lake8(x,z)||lots.some(l=>dist8(x,z,l.x,l.z)<45))continue
    plant18(x,y-.36,z,.099+.18*w,3,true)
    if(w>.72&&e.ridge)plant18(x+a*e.dz*2.6,y-.69,z-a*e.dx*2.6,1+w*.34,1)
   }
  }
 }
 valleyTown19()
 for(const cell of cells18.values())cell.trees=cell.trees.filter(([x,y,z])=>!water19(x,z)&&!(abs(x)<22&&z>301&&z<401||x> -340&&x< -286&&z< -319&&z> -413))
 bake18()
}

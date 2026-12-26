// Three-dimensional close vegetation over the distant leaf silhouettes.
// Instance two small meshes, keeping just the nearby branches in the depth pass.
const woods19=[],bark19=new T.CylinderGeometry(.24,.42,1,7),crowns19=new T.IcosahedronGeometry(.5,0)
function grove19(fir){
 const stem=0x5a4731
 part(bark19,stem,0,.318,0,.058,.651,.057)
 for(let j=0;j<(fir?18:14);j++){
  let a=2.4*j,t=j/(fir?18:14),y=.244+t*.584
  let reach=(fir?.46*(1-t*.96):.353*sin(.186+t*2.93))*(.7+.29*noise18(j,51))
  let x=reach*sin(a),z=reach*cos(a),h=y+(fir?.019:.139)
  line16(j%2?stem:0x42392a,[0,y,0],[x*.85,h,z*.85],.018*(1-t*.68))
  line16(stem,[x*.51,y+.05,z*.51],[x*.74,h+.065,z*.556],.009)
  for(let k=0;k<2;k++){
   const tone=(fir?[0x233c27,0x355336,0x3b5333]:[0x516329,0x637636,0x8a9541])[j%3]
   let r=fir?.213*(1.22-t*.88):.135+.078*noise18(j,k)
   part(crowns19,tone,x*(k?.92:.51),h+.035*k,z*(k?.92:.51),r,fir?.059:.118,r*1.08,-.23,a,.187)
  }
 }
 let seedMesh=batch(new T.Group())
 let material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 let m=new T.InstancedMesh(seedMesh.geometry,material,60)
 m.castShadow=m.receiveShadow=true;m.frustumCulled=false;m.visible=false
 m.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking})
 material.onBeforeCompile=m.customDepthMaterial.onBeforeCompile=shader=>{
  shader.uniforms.clock19=time18
  shader.uniforms.bark19={value:grainMap}
  shader.vertexShader='varying vec3 g19;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ng19=position;')
  shader.fragmentShader='uniform sampler2D bark19;varying vec3 g19;\n'+shader.fragmentShader.replace('#include <alphatest_fragment>',`#include <alphatest_fragment>
   vec2 forest19=vec2(g19.x+g19.z*.71,g19.y+.39*g19.z);
   float scatter19=texture2D(bark19,forest19*1.36).r;
   float gap19=texture2D(bark19,forest19*.434).r;
   if(length(g19.xz)>.035&&scatter19*.61+gap19*.39<.471)discard;
   #ifdef USE_COLOR
    diffuseColor.rgb*=.37+scatter19*.84+gap19*.61;
   #endif`)
  shader.vertexShader='uniform float clock19;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
  transformed.x+=position.y*position.y*.021*sin(2.06*clock19+instanceMatrix[3].z+4.*position.z);`)
 }
 leafLight60(material,false)
 scene.add(m);return m
}
let lastWood19=-1,region19='',woodCam19=new V(),near19=new T.Object3D()
function trees19(m,t){
 const high=state.quality>0&&!state.eco,world=isWorld()
 if(!high||mode==='menu'){for(let tree of woods19)tree.visible=false;region19='';return}
 if(!woods19.length)woods19.push(grove19(false),grove19(true))
 const key=state.quality+':'+world+':'+perfTier42()
 if(region19===key&&t-lastWood19<[300,450,650][perfTier42()]&&woodCam19.distanceToSquared(m.position)<64)return
 region19=key;woodCam19.copy(m.position);lastWood19=t
 let scatter=[],r=state.flag19?71:state.quality===3?57:state.quality===2?44:31
 for(let tree of woods19){tree.visible=true;tree.count=0}
 const consider=o=>{
  if(!o.userData.trees19||woodCam19.distanceToSquared(o.geometry.boundingSphere.center)>(r+o.geometry.boundingSphere.radius)**2)return
  for(let row of o.userData.trees19){
   if(row[7])continue
   let d=(row[0]-woodCam19.x)**2+(row[2]-woodCam19.z)**2
   if(d<r*r)scatter.push([d,row])
  }
 }
 if(world){for(let o of static9)consider(o)}
 else for(let group of sections.values())for(let o of group)consider(o)
 scatter.sort((a,b)=>a[0]-b[0])
 for(let [d,[x,y,z,h,w,i,v]] of scatter){
  let tree=woods19[i%2]
  if(tree.count>=treeBudget46(state.flag19?60:[0,12,24,42][state.quality],perfTier42()))continue
  near19.position.set(x,y,z);near19.scale.set(w,h,w);near19.rotation.y=v*6.28
  near19.updateMatrix()
  tree.setMatrixAt(tree.count++,near19.matrix)
 }
 for(let tree of woods19)tree.instanceMatrix.needsUpdate=true
}
// Atmospheric perspective and two slow cloud layers. Shadow depth shares the foliage sway clock.
const skyPos19={value:new V()},moonPos48={value:new V(.31,.37,-1)},moonPhase48={value:1},moonSide48={value:1},reflect19={value:range18}
Object.assign(sky.material.uniforms,{solar19:skyPos19,moonPos48,moonPhase48,moonSide48,dust19:{value:grainMap},time19:time18})
sky.material.fragmentShader=sky.material.fragmentShader.replace('varying vec3 v;',`
uniform sampler2D dust19;
uniform vec3 solar19;
uniform vec3 moonPos48;
uniform float moonPhase48,moonSide48;
uniform float time19;
varying vec3 v;
float cloud19(vec2 p){
 vec2 d=vec2(time19*.00022,time19*.00004);
 return .53*texture2D(dust19,p+d).x+.28*texture2D(dust19,p*2.21+d*1.84).x+.13*texture2D(dust19,p*5.71+d*2.79).x+.06*texture2D(dust19,p*12.41+d*6.12).x;
}`).replace('vec3 sun=normalize(vec3(.42*east10,.5-.41*darkness,-1.));',`
 vec3 sun=normalize(solar19);
 vec2 plane19=d.xz*.010/max(.12,d.y);
 float shape19=cloud19(plane19);
 float bank19=smoothstep(.584-.164*cloud,.807-.101*cloud,shape19)*smoothstep(.72,1.15,y);
 vec3 wool19=mix(vec3(.93,.95,.99),vec3(.39,.495,.59),smoothstep(.58,.72,shape19)*(.39+.55*cloud));
 day=mix(day,wool19,bank19*.77);
 `).replace('1.-smoothstep(.011,.014,gap)','(1.-bank19*.73)*(1.-smoothstep(.011,.014,gap))').replace('gl_FragColor=vec4(mix(day,night',`
 float stars19=step(.998,texture2D(dust19,d.xy*.76).r)*smoothstep(.48,.95,y);
 night+=vec3(.26,.31,.44)*(.045*bank19+stars19*.54*(1.-cloud));
 vec3 moonNorm48=normalize(moonPos48);
 float moon19=length(d-moonNorm48);
 vec3 moonRight48=normalize(cross(vec3(0.,1.,0.),moonNorm48));
 vec2 moonUV48=vec2(dot(d-moonNorm48,moonRight48),dot(d-moonNorm48,cross(moonNorm48,moonRight48)))/.019;
 float limb48=sqrt(max(0.,1.-moonUV48.y*moonUV48.y));
 float lit48=smoothstep(-.06,.06,moonSide48*moonUV48.x-(1.-2.*moonPhase48)*limb48);
 float disc48=(1.-smoothstep(.018,.020,moon19))*lit48;
 night+=vec3(.61,.72,.92)*(1.-cloud)*(.092*moonPhase48*exp(-moon19*13.)+disc48)*smoothstep(0.,.075,moonNorm48.y);
 gl_FragColor=vec4(mix(day,night`)
const oldLand19=land18.onBeforeCompile
land18.onBeforeCompile=s=>{
 oldLand19(s)
 s.uniforms.fieldTint46=fieldTint46
 s.fragmentShader='uniform vec3 fieldTint46;\n'+s.fragmentShader.replace('float fine=1.-smoothstep(12.,88.,dist);','float fine=1.-smoothstep(12.,88.,dist);').replace('}else if(layer>3.5&&layer<4.5){','diffuseColor.rgb*=fieldTint46;}else if(layer>3.5&&layer<4.5){')
 s.uniforms.glints32={value:glints32}
 Object.assign(s.uniforms,{range19:reflect19,solar19:skyPos19,cloud19:sky.material.uniforms.cloud,bend19:sky.material.uniforms.bend18})
 s.fragmentShader='uniform vec4 glints32[5];uniform sampler2D range19;uniform vec3 solar19;uniform float cloud19,bend19;\n'+s.fragmentShader.replace('float pool=smoothstep(.25,.87,macro+grain*.16);',`
  float patch19=texture2D(grain18,p*.00184).r;
  float pool=smoothstep(.59-.127*rain18,.704-.088*rain18,patch19*.71+macro*.22+grain*.07);
  vec3 ray19=normalize(place18-cameraPosition);
  vec3 reflection19=reflect(ray19,vec3(0.,1.,0.));
  float shine19=pow(max(0.,dot(normalize(solar19),reflection19)),95.);
  outgoingLight+=vec3(.97,.64,.32)*shine19*sun18*(.05+.34*rain18);
  if(rain18>.05&&quality18>.5){
   vec2 drop26=p*.82;
   float rings26=sin(length(fract(drop26)-.5)*38.-clock18*11.)*(1.-smoothstep(.09,.49,length(fract(drop26)-.5)));
   float up19=reflection19.y+.012*rain18*pool*rings26+.011*sin(36.*p.y+clock18*5.)+.016*(grain-.5);
   float u19=1.-abs(fract(atan(ray19.x,-ray19.z)/3.14159+.216+bend19)*2.-1.);
   vec3 mirror19=texture2D(range19,vec2(u19,clamp(.084+up19*2.6,.025,.97))).rgb;
   mirror19=mix(mirror19,vec3(.36,.449,.51),cloud19*.49);
   outgoingLight=mix(outgoingLight,mirror19*(.034+.74*sun18),rain18*(.045+.62*pool)*(.27+.73*glint));
   vec2 axis32=normalize(ray19.xz+vec2(.00001));
   for(int b32=0;b32<5;b32++){
    vec4 lamp32=glints32[b32];
    vec2 v32=lamp32.xy-place18.xz;
    float ax32=dot(v32,axis32);
    float side32=abs(dot(v32,vec2(axis32.y,-axis32.x))+.19*rings26);
    float len32=lamp32.z>1.5?14.:6.;
    float fall32=max(0.,1.-abs(ax32-len32*.36)/len32);
    float shape32=max(0.,1.-side32/(.58+.067*max(0.,ax32)));
    vec3 colour32=lamp32.z>1.5?vec3(1.,.66,.29):lamp32.z>.5?vec3(1.,.041,.012):vec3(.87,.91,1.);
    outgoingLight+=colour32*(fall32*shape32*shape32*lamp32.w*rain18*(.22+.7*pool)*(.33+grain));
   }
  }
  `).replace('pool*.54+.16','pool*.18+.065').replace('if(mist18>.12&&quality18>.5',`
  if(quality18>1.5&&vFogDepth>30.){
   float plume19=texture2D(grain18,place18.xz*.000085+clock18*.00016).r;
   float haze19=smoothstep(30.,290.,vFogDepth)*exp(-abs(place18.y-12.)*.039);
   gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,haze19*(.085+.32*cloud19)*plume19);
  }
  if(mist18>.12&&quality18>.5`)
}
// Pooled tyre jets, with outward velocity and a short ballistic return.
const dropGeo19=new T.BufferGeometry()
dropGeo19.setAttribute('position',new T.BufferAttribute(new Float32Array(96*3),3))
const jet19=new T.Points(dropGeo19,new T.PointsMaterial({size:.076,opacity:.63,transparent:true,color:0xd8e7f2,depthWrite:false}))
jet19.frustumCulled=false;jet19.visible=false;scene.add(jet19)
function waterSpray19(m,t){
 const rain=wet(),speed=abs(tr.v),a=jet19.geometry.attributes.position
 jet19.visible=rain>.28&&speed>2.2&&cam!==1&&!walking&&!state.eco
 if(!jet19.visible)return
 jet19.position.copy(m.position);jet19.quaternion.copy(m.quaternion)
 const splash=.36+.66*(.5+.5*sin(tr.s*1.29+tr.x*.774))**4
 const draws48=Math.floor(a.count*[1,.75,.5][perfTier42()]);jet19.geometry.setDrawRange(0,draws48);
 for(let j=0;j<draws48;j++){
  let u=(t*.00235+j*.618)%1,d=j%2?1:-1,v=.01*(j*71%100)
  let x=car().w*.49+u*(.42+.93*v)*splash
  a.setXYZ(j,d*x,.12+u*(1-u)*min(3.6,.3*speed)*splash,v*.42+(j%4<2?.31:-.29)*car().l+u*speed*.31)
 }
 a.needsUpdate=true
}
const streetLight19=new T.PointLight(0xffcc82,0,24,1.67)
scene.add(streetLight19)
function climate19(t,m){
 const dark=dusk18.value,night=dark>.39,home=mode==='menu'
 const hour=home?13:scheduleHour39(tr),season=activeSeason46(),day=home?14:Math.floor(businessAge46(state,tr)/24);
 const sky48=celestial48(hour,season,day);
 skyPos19.value.set(...sky48.sun).normalize();
 moonPos48.value.set(...sky48.moon).normalize();moonPhase48.value=sky48.phase;moonSide48.value=sky48.side;
 if(!home){
  sun.position.copy(m.position).addScaledVector(skyPos19.value,90)
  sun.intensity*=1-.17*sky.material.uniforms.cloud.value
  if(night)hemi.intensity+=.08*dark
 }
 trees19(m,t);seasonFrame46()
 streetLight19.intensity=0;jet19.visible=false
 if(home)return
 if(isWorld()){
  const env=district19
  for(let [i,b] of env.boats.entries()){
   b.position.y=.493+.038*sin(t*.0024+i)
   b.rotation.set(sin(t*.0014+i)*.047,.21*cos(i*41),.056*cos(t*.002+i))
  }
  env.mist.position.y=.62-(t*.006%1.4)
  env.mist.position.x=env.mist.position.y*.385
  if(env.lamps)env.lamps.visible=night
  if(night&&lights9.length&&!state.eco){
   const l=lights9[0],dist=dist8(l.x,l.z,tr.x,-tr.s)
   streetLight19.position.set(l.x,ground8(l.x,l.z)+6.7,l.z)
   streetLight19.intensity=max(0,1-dist/36)*49
  }
 }
 waterSpray19(m,t)
}


// Realism refresh: photographed CC0 surface maps, bounded material sampling,
// micro-normal lighting and separate battery / balanced / cinematic tiers.
// Main physics, collision geometry and game clock are never modified.
const realism51Color={value:null},realism51Normals={value:null},realism51Level={value:0},realism51Sun={value:new V(0,1,0)},realism51Dark={value:0};
let realism51Mode=-1,realism51Pending=0,realism51Ready=false,realism51Sky=null,realism51Tex=[],realism51Env=null;
function realisticTier51(s,compat=false){return compat||s.eco||s.quality===0?0:[0,1,2].includes(s.realism51)?s.realism51:1}
function realismReady51(){const t=realisticTier51(state,window.safe11);return !t||!!(realism51Tex[t===2?1:0]?.color.image&&realism51Tex[t===2?1:0]?.normal.image)}
function tex51(path,srgb=true,optional=false){
 const tx=new T.TextureLoader().load(realismAtlas51[path],()=>{if(!optional){realism51Pending--;if(realism51Pending===0)realism51Ready=true}},undefined,()=>{if(!optional){realism51Pending--;realism51Ready=false;realism51Level.value=0}});
 if(srgb)tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return tx
}
function realismTier51(){
 const level=realisticTier51(state,window.safe11);
 if(level===realism51Mode)return;
 realism51Mode=level;realism51Level.value=0;
 renderer.toneMapping=level?T.ACESFilmicToneMapping:T.NoToneMapping;renderer.toneMappingExposure=level===2?1.10:level===1?1.09:1;
 if(!level){if(realism51Env)restoreVehicleReflection51();for(const m of realism51Tex){m?.color.dispose();m?.normal.dispose()}realism51Tex=[];realism51Color.value=realism51Normals.value=null;if(realism51Sky){realism51Sky.dispose();realism51Sky=null}skyPhoto51.value=null;return}
 const idx=level===2?1:0;
 for(let i=0;i<realism51Tex.length;i++)if(i!==idx&&realism51Tex[i]){realism51Tex[i].color.dispose();realism51Tex[i].normal.dispose();realism51Tex[i]=null}
 if(!realism51Tex[idx]){
  realism51Pending=2;realism51Ready=false;
  realism51Tex[idx]={color:tex51(level===2?'color-ultra.jpg':'color-balanced.jpg'),normal:tex51('normal.jpg',false)}
 }else if(realism51Tex[idx].color.image&&realism51Tex[idx].normal.image){realism51Ready=true;realism51Pending=0}
 realism51Color.value=realism51Tex[idx].color;realism51Normals.value=realism51Tex[idx].normal;
 if(!realism51Sky){realism51Sky=tex51('sky.jpg',true,true);realism51Sky.mapping=T.EquirectangularReflectionMapping}
}
function restoreVehicleReflection51(){if(!realism51Env)return;for(const [m,power,env] of realism51Env){m.envMap=env;m.envMapIntensity=power;m.needsUpdate=true}realism51Env=null}
function setVehicleReflection51(){
 if(realism51Env||!realism51Sky?.image||!custom12.car)return;
 const mats=[custom12.car,custom12.trim,custom12.glass].filter(Boolean);realism51Env=mats.map(m=>[m,m.envMapIntensity,m.envMap]);
 for(const m of mats){m.envMap=realism51Sky;m.envMapIntensity=(m===custom12.glass ? .56 : .86);m.needsUpdate=true}
}
function realismFrame51(){
 realismTier51();
 if(realism51Mode&&realismReady51()){realism51Level.value=realism51Mode;realism51Sun.value.copy(skyPos19.value).normalize();realism51Dark.value=dusk18.value;setVehicleReflection51();if(realism51Env)for(const [m] of realism51Env)m.envMapIntensity=(m===custom12.glass ? .56 : .86)*Math.max(.12,1-.88*dusk18.value)}
 else realism51Level.value=0;
}
function setRealism51(index,showMenu=true){
 if(window.safe11&&index>0)return notice('Switch off Compatibility first');
 state.realism51=[0,1,2].includes(index)?index:1;
 if(index===2){state.quality=3;state.eco=0;state.texture31=2;state.adapt=1}
 if(index===1){state.quality=Math.max(1,state.quality);state.eco=0;state.texture31=Math.max(1,state.texture31||1)}
 if(index===0){state.quality=0;state.eco=1;state.texture31=0;state.adapt=1;state.fps=0}
 quality();realismTier51();if(showMenu){save();realismMenu51()}
}
function realismMenu51(){
 const active=realisticTier51(state,window.safe11);
 grid('Visual realism','Photographed road, masonry, concrete and earth surfaces, micro-relief lighting and optional cinematic color. Ultra adds texture resolution; use Balanced or Battery if your device struggles.',[
 ['Battery / classic'+(active===0?' ✓':''),'setRealism51(0)'],['Realistic · balanced'+(active===1?' ✓':''),'setRealism51(1)'],['Cinematic · ultra'+(active===2?' ✓':''),'setRealism51(2)'],['Back','display33()']
 ])
}
const oldRealLand51=land18.onBeforeCompile;
land18.onBeforeCompile=s=>{
 oldRealLand51(s);
 Object.assign(s.uniforms,{realColor51:realism51Color,realNormal51:realism51Normals,realLevel51:realism51Level,realSun51:realism51Sun,realDark51:realism51Dark});
 s.fragmentShader=`uniform sampler2D realColor51,realNormal51;uniform float realLevel51,realDark51;uniform vec3 realSun51;
 vec2 cellUV51(vec2 cell,vec2 p){
  // Mirror repeat for continuous sampling; leave half a percent margin at atlas boundaries.
  vec2 f=abs(fract(p*.5)*2.-1.);
  return (vec2(cell.x,1.-cell.y)+.006+.988*f)/vec2(3.,2.);
 }
 vec3 samplePhoto51(vec2 cell,vec2 uv){return texture2D(realColor51,cellUV51(cell,uv)).rgb;}
 float normalShade51(vec2 cell,vec2 uv,vec3 direction,float strength){
  vec3 n=normalize(texture2D(realNormal51,cellUV51(cell,uv)).rgb*2.-1.);
  // Normal texture relieves small aggregate and mortar details, not collisions.
  float signedShade=dot(n.xy,direction.xy);
  return clamp(1.+signedShade*strength*(1.-realDark51),.72,1.24);
 }
 `+s.fragmentShader.replace('#include <alphamap_fragment>',`
 // All surface classification uses existing batched geometry, preserving road markings.
 if(realLevel51>.5&&dist<180.){
  vec3 n=normalize(cross(dFdx(place18),dFdy(place18)));
  vec3 nn=abs(n);float fade51=1.-smoothstep(32.,165.,dist);
  float detail51=realLevel51>1.5?.91:.74;
  if(layer>.5&&layer<1.5){
   vec2 uv51=p/3.;
   vec3 photo51=samplePhoto51(vec2(0.,0.),uv51);
   float multi51=texture2D(grain18,p*.013).r;
   photo51*= (.87+.24*multi51)*(1.-.49*rain18);
   float shade51=normalShade51(vec2(0.,0.),uv51,realSun51.xzy,(.38+.15*realLevel51)*(1.-rain18*.68));
   diffuseColor.rgb=mix(diffuseColor.rgb,photo51*shade51,fade51*detail51);
  }else if(layer>1.5&&layer<2.5){
   vec3 soil51=samplePhoto51(vec2(1.,1.),p*.29)*(1.-.38*rain18);
   diffuseColor.rgb=mix(diffuseColor.rgb,soil51,fade51*detail51*.8);
  }else if(layer>2.5&&layer<3.5){
   vec3 field51=samplePhoto51(vec2(0.,1.),p*.24)*vec3(.72,.91,.61);
   field51=mix(field51,samplePhoto51(vec2(1.,1.),p*.075),smoothstep(.60,.9,macro)*.43);
   diffuseColor.rgb=mix(diffuseColor.rgb,field51*(1.-.24*rain18),fade51*detail51*.83);
  }else if(layer>7.5&&layer<8.5){
   vec2 uv51=vec2(nn.x>nn.z?p.y:p.x,place18.y)/2.;
   vec3 brick51=samplePhoto51(vec2(1.,0.),uv51);
   float shade51=normalShade51(vec2(1.,0.),uv51,vec3(nn.x>nn.z?realSun51.z:realSun51.x,realSun51.y,0.),.42);
   diffuseColor.rgb=mix(diffuseColor.rgb,brick51*shade51,fade51*detail51*.8);
  }else if(layer>8.5&&layer<10.5){
   vec2 uv51=p*.67;
   vec3 cement51=samplePhoto51(vec2(2.,0.),uv51);
   float shade51=normalShade51(vec2(2.,0.),uv51,realSun51.xzy,.35);
   diffuseColor.rgb=mix(diffuseColor.rgb,cement51*shade51*(1.-.38*rain18),fade51*detail51*.71);
  }
 }
 #include <alphamap_fragment>`);
};
land18.customProgramCacheKey=()=> 'land-realism51-v1';
land18.needsUpdate=true;
// Keep the local mountain panorama; photo skies are sampled above its silhouettes only.
const skyPhoto51={value:null},skyPhotoReady51={value:0};
sky.material.uniforms.photoCloud51=skyPhoto51;sky.material.uniforms.photoReady51=skyPhotoReady51;sky.material.uniforms.realLevel51=realism51Level;
sky.material.fragmentShader='uniform sampler2D photoCloud51; uniform float realLevel51,photoReady51;\n'+sky.material.fragmentShader.replace('float glow=sin(3.14159*darkness);',`
 if(realLevel51>.5&&photoReady51>.5&&h>.36){
  vec2 uv51=vec2(fract(angle+.5),clamp(.5+asin(clamp(d.y,-1.,1.))/3.14159265,.0,1.));
  vec3 cloud51=texture2D(photoCloud51,uv51).rgb;
  float blend51=smoothstep(.36,.76,h)*.66*(1.-cloud*.39);
  day=mix(day,cloud51,blend51);
 }
 float glow=sin(3.14159*darkness);`);
sky.material.needsUpdate=true;
function realismSkyFrame51(){skyPhotoReady51.value=realism51Sky?.image?1:0;if(skyPhotoReady51.value)skyPhoto51.value=realism51Sky}
// Preserve existing facade photographs/signboards. Detail is added from the
// new real masonry photographs with a separate subtle glazing reflection.
function realismFacade51(mat){
 if(!mat||mat.userData.realism51)return;mat.userData.realism51=true;
 const prev=mat.onBeforeCompile;
 mat.onBeforeCompile=s=>{
  prev(s);
  Object.assign(s.uniforms,{realFacadeColor51:realism51Color,realFacadeLevel51:realism51Level,realFacadeSky51:skyPhoto51,realFacadeSkyReady51:skyPhotoReady51,realFacadeDark51:realism51Dark});
  s.vertexShader='varying vec3 facadeWorld51;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfacadeWorld51=(modelMatrix*vec4(position,1.)).xyz;');
  s.fragmentShader=`varying vec3 facadeWorld51;uniform sampler2D realFacadeColor51,realFacadeSky51;uniform float realFacadeLevel51,realFacadeSkyReady51,realFacadeDark51;
 vec2 facadeUV51(vec2 cell,vec2 p){return (vec2(cell.x,1.-cell.y)+.006+.988*abs(fract(p*.5)*2.-1.))/vec2(3.,2.);}
 `+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
  if(realFacadeLevel51>.5){
   float d51=length(vViewPosition);
   if(d51<105.){
    vec3 N51=normalize(cross(dFdx(facadeWorld51),dFdy(facadeWorld51)));
    vec3 absN51=abs(N51);vec2 u51=vec2(absN51.x>absN51.z?facadeWorld51.z:facadeWorld51.x,facadeWorld51.y);
    float detailFade51=(1.-smoothstep(15.,100.,d51))*(realFacadeLevel51>1.5?1.:.7);
    float warmth51=diffuseColor.r-diffuseColor.b;
    vec3 material51=texture2D(realFacadeColor51,facadeUV51(warmth51>.035?vec2(1.,0.):vec2(2.,0.),u51*.5)).rgb;
    float tone51=dot(material51,vec3(.2126,.7152,.0722));
    float luma51=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
    float glass51=smoothstep(.0,.035,diffuseColor.b-diffuseColor.r)*smoothstep(.015,.047,luma51)*(1.-smoothstep(.15,.26,luma51));
    diffuseColor.rgb*=mix(1.,clamp(.79+.8*tone51,.72,1.18),detailFade51*(1.-glass51));
    if(realFacadeSkyReady51>.5&&glass51>.04&&absN51.y<.4){
     vec3 ray51=reflect(normalize(facadeWorld51-cameraPosition),N51);
     vec2 ref51=vec2(fract(atan(ray51.x,-ray51.z)/6.2831853+.5),clamp(.5+asin(clamp(ray51.y,-1.,1.))/3.14159265,0.,1.));
     vec3 reflection51=texture2D(realFacadeSky51,ref51).rgb;
     diffuseColor.rgb=mix(diffuseColor.rgb,reflection51*.40,glass51*detailFade51*.37*(1.-realFacadeDark51));
    }
   }
  }`);
 };
 mat.customProgramCacheKey=()=> 'facade-realism51-v1';mat.needsUpdate=true;
}

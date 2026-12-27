// Realism refresh: photographed CC0 surface maps, bounded material sampling,
// micro-normal lighting and separate battery / balanced / cinematic tiers.
// Main physics, collision geometry and game clock are never modified.
const realism51Color={value:null},realism51Normals={value:null},realism51Level={value:0},realism51Sun={value:new V(0,1,0)},realism51Dark={value:0};
let realism51Mode=-1,realism51Pending=0,realism51Ready=false,realism51Sky=null,realism51Tex=[],realism51Env=null;
function realisticTier51(s,compat=false){return compat||s.eco||s.quality===0?0:[0,1,2].includes(s.realism51)?s.realism51:1}
function realismReady51(){const t=realisticTier51(state,window.safe11);return !t||!!(realism51Tex[t===2?1:0]?.color.image&&realism51Tex[t===2?1:0]?.normal.image)}
function tex51(path,srgb=true,optional=false){
 const tx=graphics62.texture(path,()=>{if(!optional){realism51Pending--;if(realism51Pending===0)realism51Ready=true}},()=>{if(!optional){realism51Pending--;realism51Ready=false;realism51Level.value=0}});
 if(srgb)tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return tx
}
function realismTier51(){
 const level=realisticTier51(state,window.safe11);
 if(level===realism51Mode)return;
 realism51Mode=level;realism51Level.value=0;
 finishMaterials60(level);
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
 state.visual33=state.realism51;state.maxPerf57=false;
 if(index===2){state.quality=3;state.eco=0;state.texture31=2;state.adapt=1}
 if(index===1){state.quality=Math.max(1,state.quality);state.eco=0;state.texture31=Math.max(1,state.texture31||1)}
 if(index===0){state.quality=0;state.eco=1;state.texture31=0;state.adapt=1;state.fps=0}
 quality();realismTier51();if(showMenu){save();realismMenu51()}
}
function realismMenu51(){
 const active=realisticTier51(state,window.safe11);
 const mark = i => active===i?' ✓':'';
 const blur = blurLevel60(state);
 const desc = !cinema60.supported && active
   ? L('This device uses surface lighting and shadows.','यो उपकरणमा सतहको प्रकाश र छाया उपलब्ध छ।')
   : L('Choose Cinematic for full lighting. Try Dusk in Sound & weather for golden hour.','पूरा प्रकाशका लागि सिनेमाटिक र सुनौलो घामका लागि ध्वनि र मौसममा साँझ रोज्नुहोस्।');
 grid(L('Visual realism','यथार्थ दृश्य'),desc,[
  [L('Battery saver','ब्याट्री बचत')+mark(0),'setRealism51(0)'],
  [L('Balanced','सन्तुलित')+mark(1),'setRealism51(1)'],
  [L('Cinematic','सिनेमाटिक')+mark(2),'setRealism51(2)'],
  ...(active && cinema60.supported ? [
   [L('Motion blur','गतिको धमिलोपन')+' · '+[L('Off','बन्द'),L('Light','हल्का'),L('Strong','धेरै')][blur],
    'state.blur60='+(blur+1)%3+';save();realismMenu51()'],
   [L('Bloom','प्रकाशको चमक')+' · '+(state.bloom60===false?L('Off','बन्द'):L('On','चालु')),
    'state.bloom60=state.bloom60===false;save();realismMenu51()']
  ] : []),
  [L('Back','फर्कनुहोस्'),'display33()']
 ])
}
const oldRealLand51=land18.onBeforeCompile;
land18.onBeforeCompile=s=>{
 oldRealLand51(s);
 Object.assign(s.uniforms,{realColor51:realism51Color,realNormal51:realism51Normals,realLevel51:realism51Level,realSun51:realism51Sun,realDark51:realism51Dark,detail60:daylight60.grain,direct60:daylight60.light,tint60:daylight60.lightColor,gold60:daylight60.gold,reflectPass60:daylight60.reflections});
 s.fragmentShader=`uniform bool reflectPass60;uniform sampler2D realColor51,realNormal51,detail60;uniform float direct60,gold60;uniform vec3 tint60;uniform float realLevel51,realDark51;uniform vec3 realSun51;
 vec2 cellUV51(vec2 cell,vec2 p){
  // Mirror repeat for continuous sampling; leave half a percent margin at atlas boundaries.
  vec2 f=abs(fract(p*.5)*2.-1.);
  return (vec2(cell.x,1.-cell.y)+.006+.988*f)/vec2(3.,2.);
 }
 vec3 samplePhoto51(vec2 cell,vec2 uv){return texture2D(realColor51,cellUV51(cell,uv)).rgb;}
 // Correct the tangent directions whenever the atlas UV mirrors.
 vec2 atlasSlope60(vec2 cell,vec2 uv){
  vec2 gradient=texture2D(realNormal51,cellUV51(cell,uv)).rg*2.-1.;
  return gradient*sign(fract(uv*.5)-.5);
 }
 vec3 environment60(vec3 ray,sampler2D range19,float bend19,float cloud19){
  float u=1.-abs(fract(atan(ray.x,-ray.z)/3.14159+.216+bend19)*2.-1.);
  vec3 ridge=texture2D(range19,vec2(u,clamp(.083+ray.y*2.9,.004,.995))).rgb;
  vec3 sky=mix(vec3(.48,.66,.81),vec3(.09,.28,.58),smoothstep(.02,.75,ray.y));
  sky+=gold60*vec3(.6,.18,.022)*exp(-max(0.,ray.y)*4.);
  vec3 environment=mix(ridge,sky,smoothstep(.27,.36,ray.y));
  environment=mix(environment,vec3(.45,.5,.53),cloud19*.74);
  environment=mix(environment,environment*vec3(1.19,.69,.47)+vec3(.16,.047,.013),gold60*.9);
  return mix(environment,vec3(.009,.016,.034),realDark51);
 }
 `+s.fragmentShader.replace('#include <alphamap_fragment>',`
 vec2 relief60=vec2(0.);
 vec2 axes60=vec2(0.,0.);
 float rough60=1.;
 float spec60=0.;
 bool water60=layer>5.5&&layer<6.5;
 bool glass60=layer>11.5&&layer<12.5;
 // All surface classification uses existing batched geometry, preserving road markings.
 if(realLevel51>.5&&dist<180.){
  vec3 n=normalize(cross(dFdx(place18),dFdy(place18)));
  vec3 nn=abs(n);float fade51=1.-smoothstep(32.,165.,dist);
  float detail51=realLevel51>1.5?.88:.73;
  vec2 plane60=nn.y>.68?p:vec2(nn.x>nn.z?p.y:p.x,place18.y);
  axes60=vec2(nn.y>.68?0.:1.,nn.x>nn.z?1.:0.);
  vec4 grit60=texture2D(detail60,plane60*.72);
  float weather60=texture2D(detail60,plane60*.057).a;
  vec2 micro60=(grit60.rg*2.-1.)*fade51;
  float grain60=(grit60.a-.5)*.49+(weather60-.5)*.56;
  if(layer>.5&&layer<1.5){
   vec2 uv51=mat2(.934,.357,-.357,.934)*p*.291;
   vec3 photo51=samplePhoto51(vec2(0.,0.),uv51);
   float multi51=texture2D(grain18,p*.013).r;
   // Break up repeated aggregate with long patches and dry mineral flecks.
   float patch62=smoothstep(.24,.81,weather60*.68+multi51*.32);
   photo51*=mix(vec3(.86,.89,.92),vec3(1.15,1.085,1.),patch62)*(1.-.49*rain18);
   photo51*=1.+(multi51-.5)*.21+(grit60.b-.5)*.18*fade51;
   float film60=rain18*smoothstep(.22,.68,weather60+.14*(1.-grit60.b));
   rough60=mix(clamp(.53+.48*grit60.b,.45,.94),.13,film60);
   spec60=.17+.68*film60;
   vec2 relief62=mat2(.934,-.357,.357,.934)*atlasSlope60(vec2(0.,0.),uv51);
   relief60=(.46*relief62*fade51+.13*micro60)*(1.-.85*film60);
   diffuseColor.rgb=mix(diffuseColor.rgb,photo51*(1.+grain60*mix(.44,1.,fade51))*vec3(.95,.99,1.025),fade51*detail51);
  }else if(layer>1.5&&layer<2.5){
   relief60=.29*micro60;
   rough60=.52+.44*grit60.b;
   spec60=.12;
   vec3 soil51=samplePhoto51(vec2(1.,1.),p*.29)*(1.-.38*rain18);
   diffuseColor.rgb=mix(diffuseColor.rgb,soil51,fade51*detail51*.8);
  }else if(layer>2.5&&layer<3.5){
   relief60=.27*micro60;
   vec3 field51=samplePhoto51(vec2(0.,1.),p*.24)*vec3(.72,.91,.61);
   field51=mix(field51,samplePhoto51(vec2(1.,1.),p*.075),smoothstep(.60,.9,macro)*.43);
   diffuseColor.rgb=mix(diffuseColor.rgb,field51*(1.-.24*rain18),fade51*detail51*.83);
  }else if(layer>3.5&&layer<4.5){
   relief60=.36*micro60;
   diffuseColor.rgb*=1.+grain60*fade51;
  }else if(water60){
   // Sheared, counter-moving wave normals. The reflected horizon moves with the camera.
   vec2 flow=p*vec2(.033,.091);
   float drift60=texture2D(detail60,p*.025+vec2(0.,clock18*.003)).a;
   flow+=vec2(.23,-.15)*drift60;
   vec2 chop=texture2D(detail60,flow+clock18*vec2(.007,.023)).rg-.5;
   vec2 swell=texture2D(detail60,flow.yx*.49-clock18*vec2(.014,.009)).rg-.5;
   relief60=chop*.12+swell*.145;
   relief60+=vec2(.018*sin(p.x*1.9+clock18+drift60*9.),.015*sin(p.y*2.3-clock18+drift60*13.));
   rough60=.115+.14*grit60.b;
   spec60=.86;
   diffuseColor.rgb*=vec3(.55,.73,.76);
  }else if(glass60){
   spec60=fade51;
   rough60=.14;
  }else if(layer>10.5&&layer<11.5){
   vec2 wallUV60=plane60*.42;
   vec3 plaster60=samplePhoto51(vec2(2.,0.),wallUV60);
   float mottling60=dot(plaster60,vec3(.23,.64,.13));
   diffuseColor.rgb*=mix(1.,clamp(.72+.81*mottling60+grain60*.36,.57,1.18),fade51);
   relief60=atlasSlope60(vec2(2.,0.),wallUV60)*fade51*.23+.065*micro60;
  }else if(layer>7.5&&layer<8.5){
   vec2 uv51=vec2(nn.x>nn.z?p.y:p.x,place18.y)/2.;
   vec3 brick51=samplePhoto51(vec2(1.,0.),uv51);
   relief60=atlasSlope60(vec2(1.,0.),uv51)*.51*fade51+micro60*.09;
   float shade51=1.+grain60*.44;
   diffuseColor.rgb=mix(diffuseColor.rgb,brick51*shade51,fade51*detail51*.8);
  }else if(layer>8.5&&layer<10.5){
   vec2 uv51=plane60*.67;
   vec3 cement51=samplePhoto51(vec2(2.,0.),uv51);
   relief60=atlasSlope60(vec2(2.,0.),uv51)*.38*fade51+.105*micro60;
   rough60=.51+.41*grit60.b-.24*rain18;
   spec60=.15+.24*rain18;
   float shade51=1.+grain60*.68;
   diffuseColor.rgb=mix(diffuseColor.rgb,cement51*shade51*(1.-.38*rain18),fade51*detail51*.71);
  }
 }
 #include <alphamap_fragment>`)
 .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
  if(realLevel51>.5 && dist<180.){
   vec3 u60=axes60.x<.5||axes60.y<.5?vec3(1.,0.,0.):vec3(0.,0.,1.);
   vec3 v60=axes60.x<.5?vec3(0.,0.,1.):vec3(0.,1.,0.);
   vec3 slope60=mat3(viewMatrix)*(u60*relief60.x+v60*relief60.y);
   normal=normalize(normal+slope60-normal*dot(slope60,normal));
  }`)
 .replace('#include <opaque_fragment>',`
  if(spec60>0.){
   vec3 view60=normalize(vViewPosition);
   vec3 ray60=inverseTransformDirection(reflect(-view60,normal),viewMatrix);
   float grazing60=pow(1.-clamp(dot(view60,normal),0.,1.),5.);
   float fresnel60=.035+.965*grazing60;
   float gloss60=1.-rough60;
   float coverage60=1.-smoothstep(100.,180.,dist);
   float shine60=pow(max(0.,dot(ray60,realSun51)),mix(9.,410.,gloss60*gloss60));
   float sunMask60=smoothstep(.001,.038,dot(reflectedLight.directDiffuse,vec3(.333)));
   outgoingLight+=direct60*tint60*spec60*shine60*(.19+2.2*gloss60)*sunMask60*coverage60;
   if(water60||glass60||rain18>.04){
    float reflect60=spec60*(.04+fresnel60*.55)*gloss60;
    if(water60)reflect60=.12+.47*fresnel60;
    if(glass60)reflect60=.13+.37*fresnel60;
    outgoingLight=mix(outgoingLight,environment60(ray60,range19,bend19,cloud19),reflect60*coverage60);
   }
  }
  #include <opaque_fragment>
  // Encode reflection strength in the opaque offscreen alpha channel only.
  if(reflectPass60&&spec60>0.){
   if(water60)gl_FragColor.a=.22;
   else if(layer>.5&&layer<1.5&&rain18>.15)gl_FragColor.a=1.-.45*spec60*rain18;
  }`);
};
land18.customProgramCacheKey=()=> 'land-relief60';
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
    // Subtle floor overhang shade, fading before it can shimmer in the distance.
    float floor62=fract(vMapUv.y*12.);
    float lintel62=smoothstep(.85,.985,floor62)*(1.-absN51.y);
    diffuseColor.rgb*=1.-.17*lintel62*detailFade51;
    if(realFacadeSkyReady51>.5&&glass51>.04&&absN51.y<.4){
     vec3 ray51=reflect(normalize(facadeWorld51-cameraPosition),N51);
     vec2 ref51=vec2(fract(atan(ray51.x,-ray51.z)/6.2831853+.5),clamp(.5+asin(clamp(ray51.y,-1.,1.))/3.14159265,0.,1.));
     vec3 reflection51=texture2D(realFacadeSky51,ref51).rgb;
     float edge62=1.-abs(dot(normalize(cameraPosition-facadeWorld51),N51));
     float fresnel62=.25+.54*edge62*edge62;
     diffuseColor.rgb=mix(diffuseColor.rgb,reflection51*.47,glass51*detailFade51*fresnel62*(1.-realFacadeDark51));
    }
   }
  }`);
 };
 mat.customProgramCacheKey=()=> 'facade-realism51-v1';mat.needsUpdate=true;
}

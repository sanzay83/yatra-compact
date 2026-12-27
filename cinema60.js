// Driving-only post processing. The scene is rendered once, in linear colour.
// The HUD, mirrors, garage and facility scenes keep their own render paths.
function blurLevel60(settings) {
  return [0,1,2].includes(settings.blur60) ? settings.blur60 : 1;
}

function motionScale60(settings, speed, dt, continuous) {
  if (!continuous || dt <= 0 || dt > 125 || !Number.isFinite(speed)) return 0;
  const motion = clamp((Math.abs(speed)-3)/10,0,1);
  // Limit exposure to 1/100 s at low frame rates to prevent long streaks.
  return [0,.55,1][blurLevel60(settings)] * motion * Math.min(1,10/dt);
}

const cinema60 = (() => {
  const supported = renderer.capabilities.isWebGL2;
  let buffers = null, failed = false;
  let previousTime = 0, previousCam = -1, previousTrip = null;
  const previousEye = new V(), previousRotation = new T.Quaternion();
  const lastVP = new T.Matrix4();
  const fullscreen = new T.Scene();
  const flatCamera = new T.OrthographicCamera(-1,1,1,-1,0,1);
  const vertex = `
    varying vec2 coord;
    void main(){
      coord=position.xy*.5+.5;
      gl_Position=vec4(position.xy,0.,1.);
    }`;
  const uniforms = {
    image60:{value:null}, depth60:{value:null}, haze60:{value:null}, bloom60:{value:null},
    noise60:daylight60.grain, shadow60:{value:null}, lightFromView:{value:new T.Matrix4()},
    viewToWorld:{value:new T.Matrix4()}, viewToPrevious:{value:new T.Matrix4()},
    viewToBody:{value:new T.Matrix4()}, invProject:{value:new T.Matrix4()},
    bodyHalfSize:{value:new V()}, pixel:{value:new T.Vector2()}, axis:{value:new T.Vector2()},
    sunVector:skyPos19, sunlight:daylight60.light, sunTint:daylight60.lightColor,
    mist:daylight60.mist, gold:daylight60.gold, fogTint:{value:daylight60.skyTint},
    clock:time18, night:realism51Dark, useShadow:{value:false}, detailed:{value:false},
    motion:{value:0}, glow:{value:0}, hdr:{value:false}, multisampled:{value:false}
  };
  function shader(name, fragmentShader, toneMapped = false) {
    return new T.ShaderMaterial({name,uniforms,vertexShader:vertex,fragmentShader,
      depthTest:false,depthWrite:false,toneMapped});
  }
  const depthCode = `
    varying vec2 coord;
    uniform sampler2D depth60;
    uniform mat4 invProject;
    uniform vec2 pixel;
    uniform bool detailed;
    vec3 eyePoint(vec2 uv){
      float z=texture2D(depth60,uv).x;
      vec4 view=invProject*vec4(uv*2.-1.,z*2.-1.,1.);
      return view.xyz/view.w;
    }
    float encodeDistance(float z){return z/(z+16.);}
  `;

  // R is occlusion, G is optical density, B is sunlit density. The final
  // component preserves depth for the edge-aware upsample in the resolve pass.
  const atmosphere = shader('Valley atmosphere',depthCode+`
    #include <packing>
    uniform sampler2D noise60,shadow60;
    uniform mat4 lightFromView,viewToWorld;
    uniform float mist,gold,clock,sunlight;
    uniform bool useShadow;
    uniform vec3 sunVector;

    float ambient(vec3 p,vec3 normal,float jitter){
      float z=-p.z;
      if(z>82. || z<.18)return 0.;
      float radius=clamp(.085*z,.24,1.65);
      vec2 size=.5*radius/(z*vec2(invProject[0][0],invProject[1][1]));
      float angle=jitter*6.2831853;
      vec2 axis=vec2(cos(angle),sin(angle));
      float count=detailed?10.:6.;
      float obscured=0.;
      for(int i=0;i<10;i++){
        if(float(i)>=count)break;
        float r=(float(i)+.65)/count;
        vec2 location=coord+axis*size*(.085+.915*r*r);
        vec3 delta=eyePoint(location)-p;
        float distance=length(delta);
        float weight=1.-smoothstep(.28*radius,radius,distance);
        float horizon=max(0.,dot(normal,delta)-.009-.075*distance);
        obscured+=weight*horizon/max(.012,distance);
        axis=mat2(-.73737,.67549,-.67549,-.73737)*axis;
      }
      return min(.49,obscured*2.05/count)*(1.-smoothstep(34.,82.,z));
    }
    float visibility(vec3 point){
      if(!useShadow)return 1.;
      vec3 uv=(lightFromView*vec4(point,1.)).xyz;
      float edge=max(max(abs(uv.x-.5),abs(uv.y-.5)),abs(uv.z-.5));
      if(edge>=.5)return 1.;
      float z=unpackRGBAToDepth(texture2D(shadow60,uv.xy));
      return mix(smoothstep(uv.z-.002,uv.z+.001,z),1.,smoothstep(.44,.50,edge));
    }
    vec2 integrate(vec3 p,float jitter){
      float reach=min(230.,length(p));
      if(reach<2.)return vec2(0.);
      vec3 ray=normalize(p);
      vec3 direction=mat3(viewToWorld)*ray;
      float density=.00051+.00082*gold+.0051*mist;
      float phase=pow(max(0.,dot(direction,sunVector)),8.);
      // For a clear midday sky the integral is smooth. Preserve full sampling
      // in thick fog, at golden hour and when cinematic light shafts are active.
      if(!detailed && mist<.04 && gold<.08){
        float falloff=exp(-max(0.,reach*direction.y*.5+1.8)*.058);
        float air=1.-exp(-reach*density*(.18+.82*falloff));
        return vec2(air,air*sunlight*(.22+gold*.7+phase*2.35));
      }
      float samples=detailed?8.:4.;
      float stride=reach/samples;
      float depth=0.,illuminated=0.;
      // Sample a moving layer of valley mist up to the visible surface.
      for(int i=0;i<8;i++){
        if(float(i)>=samples)break;
        float d=(float(i)+.18+.64*jitter)*stride;
        vec3 local=ray*d;
        vec3 world=(viewToWorld*vec4(local,1.)).xyz;
        vec2 wind=vec2(clock*.00058,clock*.00013);
        float eddy=texture2D(noise60,world.xz*.004+wind+world.y*.0015).a;
        float falloff=exp(-max(0.,d*direction.y+1.8)*.058);
        float fog=max(.2,eddy*2.)*(.18+.82*falloff)*stride*density;
        depth+=fog;
        if(sunlight>.01)illuminated+=fog*visibility(local);
      }
      float opacity=1.-exp(-depth);
      float beam=sunlight*(.22+gold*.7+phase*2.35);
      return vec2(opacity,opacity*beam*illuminated/max(.0001,depth));
    }
    void main(){
      vec3 p=eyePoint(coord);
      vec3 n=cross(dFdx(p),dFdy(p));
      n*=inversesqrt(max(dot(n,n),1.e-14));
      float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
      vec2 fog=integrate(p,jitter);
      gl_FragColor=vec4(ambient(p,n,jitter),fog,encodeDistance(-p.z));
    }`);

  const bright = shader('Bloom threshold',`
    varying vec2 coord;
    uniform sampler2D image60;
    uniform vec2 pixel;
    uniform float night;
    uniform bool hdr;
    vec3 selectLight(vec2 at){
      vec3 rgb=texture2D(image60,at).rgb;
      float peak=max(max(rgb.r,rgb.g),rgb.b);
      float threshold=mix(hdr?1.08:.85,.43,night);
      float knee=smoothstep(threshold-.19,threshold+.26,peak);
      return min(rgb,vec3(4.))*knee;
    }
    void main(){
      vec2 dx=vec2(pixel.x,-pixel.y);
      vec3 light=selectLight(coord+pixel)+selectLight(coord-pixel);
      light+=selectLight(coord+dx)+selectLight(coord-dx);
      gl_FragColor=vec4(light*.25,1.);
    }`);
  const diffuse = shader('Bloom falloff',`
    varying vec2 coord;
    uniform sampler2D bloom60;
    uniform vec2 axis;
    void main(){
      vec3 halo=texture2D(bloom60,coord).rgb*.227027;
      halo+=.316216*(texture2D(bloom60,coord+axis*1.384615).rgb+texture2D(bloom60,coord-axis*1.384615).rgb);
      halo+=.070270*(texture2D(bloom60,coord+axis*3.230769).rgb+texture2D(bloom60,coord-axis*3.230769).rgb);
      gl_FragColor=vec4(halo,1.);
    }`);
  const resolve = shader('Yatra filmic output',depthCode+`
    uniform sampler2D image60,haze60,bloom60;
    uniform mat4 viewToPrevious,viewToBody,viewToWorld;
    uniform sampler2D noise60;
    uniform float clock;
    uniform vec3 sunTint,fogTint,bodyHalfSize;
    uniform float glow,motion,night;
    uniform bool multisampled;
    vec3 edges(vec3 base){
      // Subpixel antialiasing for single-sample render targets.
      if(multisampled)return base;
      vec2 stepUV=pixel*.55;
      vec2 flip=vec2(stepUV.x,-stepUV.y);
      vec3 a=texture2D(image60,coord+stepUV).rgb;
      vec3 b=texture2D(image60,coord-stepUV).rgb;
      vec3 c=texture2D(image60,coord+flip).rgb;
      vec3 d=texture2D(image60,coord-flip).rgb;
      vec3 lum=vec3(.2126,.7152,.0722);
      vec2 slope=vec2(dot(a+c-b-d,lum),dot(a+d-b-c,lum));
      float contrast=length(slope);
      // Retain fine paint and lettering with a bounded local contrast adjustment.
      // Reuse all four AA taps and keep the correction out of hard silhouettes.
      vec3 local=.25*(a+b+c+d);
      float luma=dot(base,lum);
      float threshold=.032+.175*luma;
      if(contrast<threshold){
        float strength=(1.-smoothstep(.0,threshold,contrast))*(detailed?.27:.21);
        vec3 bound=vec3(.008+.08*luma);
        return base+clamp((base-local)*strength,-bound,bound);
      }
      vec2 along=vec2(slope.y,-slope.x)*pixel/max(contrast,.001)*.69;
      vec3 line=.5*(texture2D(image60,coord+along).rgb+texture2D(image60,coord-along).rgb);
      float weight=smoothstep(threshold,threshold*3.4,contrast);
      return mix(mix(base,local,.16),line,mix(.28,.64,weight));
    }
    // Trace reflections only on water and wet road pixels. Off-screen
    // rays fall back to the terrain shader's mountain and sky environment.
    vec2 projectPoint(vec3 p){
      return .5-.5*p.xy/(p.z*vec2(invProject[0][0],invProject[1][1]));
    }
    vec3 localReflection(vec4 base,vec3 p){
      if(!detailed || base.a>.97 || p.z< -110.)return base.rgb;
      bool river=base.a<.48;
      vec3 world=(viewToWorld*vec4(p,1.)).xyz;
      vec2 uv=world.xz*vec2(.062,.173);
      if(river)uv+=vec2(.006,-.018)*clock;
      vec2 distortion=(texture2D(noise60,uv).rg-.5)*(river?.17:.035);
      vec3 normal=normalize(vec3(distortion.x,1.,distortion.y)*mat3(viewToWorld));
      vec3 ray=reflect(normalize(p),normal);
      if(dot(normal,ray)<.012)return base.rgb;
      float travel=.57;
      float start=0.;
      float confidence=0.;
      vec2 at=coord;
      for(int i=0;i<13;i++){
        vec3 probe=p+ray*travel;
        if(probe.z>-.1)break;
        vec2 candidate=projectPoint(probe);
        vec2 edge=min(candidate,1.-candidate);
        if(min(edge.x,edge.y)<=.0)break;
        float crossed=eyePoint(candidate).z-probe.z;
        if(crossed>.0){
          if(crossed>max(.38,.48*travel))break;
          // Refine the surface intersection without fetching a second scene.
          for(int j=0;j<3;j++){
            float mid=.5*(start+travel);
            vec3 samplePoint=p+ray*mid;
            vec2 hit=projectPoint(samplePoint);
            if(eyePoint(hit).z>samplePoint.z)travel=mid;
            else start=mid;
          }
          at=projectPoint(p+ray*travel);
          confidence=smoothstep(.0,.075,min(edge.x,edge.y))*(1.-smoothstep(44.,95.,travel));
          break;
        }
        start=travel;
        travel=travel*1.43+.19;
      }
      float grazing=1.-clamp(dot(normal,ray),0.,1.);
      float weight=confidence*(1.-base.a)*(.33+.58*grazing);
      return mix(base.rgb,min(texture2D(image60,at).rgb,vec3(2.)),weight);
    }
    vec3 inMotion(vec3 base,vec3 p){
      if(motion<=0. || -p.z<1.8 || -p.z>320.)return base;
      vec3 body=(viewToBody*vec4(p,1.)).xyz;
      body.y-=bodyHalfSize.y;
      if(all(lessThan(abs(body),bodyHalfSize)))return base;
      vec4 old=viewToPrevious*vec4(p,1.);
      if(old.w<=0.)return base;
      vec2 span=(old.xy/old.w*.5+.5-coord)*motion;
      float pixels=length(span/pixel);
      if(pixels<.46)return base;
      span*=min(1.,11./pixels);
      float total=1.;
      vec3 sum=base;
      for(int i=1;i<=4;i++){
        vec2 location=coord+span*(float(i)*.25);
        float delta=abs(eyePoint(location).z-p.z);
        float weight=(1.-smoothstep(.03,.14,delta/max(.01,-p.z)))*(1.-float(i)*.125);
        sum+=texture2D(image60,location).rgb*weight;
        total+=weight;
      }
      return sum/total;
    }
    void main(){
      vec3 p=eyePoint(coord);
      vec4 scenePixel=texture2D(image60,coord);
      vec3 rgb=inMotion(edges(localReflection(scenePixel,p)),p);
      vec4 air=texture2D(haze60,coord);
      float matchDepth=1.-smoothstep(.012,.075,abs(air.a-encodeDistance(-p.z)));
      rgb*=1.-air.r*matchDepth;
      float veil=air.g*mix(.32,1.,matchDepth);
      rgb=mix(rgb,fogTint,veil)+sunTint*air.b*mix(.25,1.,matchDepth);
      if(glow>0.)rgb+=glow*texture2D(bloom60,coord).rgb;
      // Lift the darkest night details before the single display transform.
      rgb+=vec3(.0015,.0023,.0038)*night;
      gl_FragColor=vec4(max(rgb,vec3(0.)),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,true);

  // One full-screen triangle avoids a seam along the centre of the frame.
  const triangle = new T.BufferGeometry();
  triangle.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));
  const quad = new T.Mesh(triangle,resolve);
  quad.frustumCulled = false;
  fullscreen.add(quad);
  function release() {
    previousTime = 0;
    previousTrip = null;
    if (!buffers) return;
    for (const target of Object.values(buffers)) target.dispose();
    buffers = null;
    for (const name of ['depth60','image60','shadow60','haze60','bloom60']) uniforms[name].value=null;
  }
  // Keep the extra multisample storage below 48 MiB. Larger viewports
  // use the edge filter alone. Depth and colour must support the same count.
  function sampleCount(gl,hdr) {
    const counts = format => gl.getInternalformatParameter(gl.RENDERBUFFER,format,gl.SAMPLES);
    const depth = counts(gl.DEPTH_COMPONENT24);
    const color = counts(hdr ? gl.RGBA16F : gl.RGBA8);
    return [4,2].find(n => depth?.includes(n) && color?.includes(n)) || 0;
  }
  function setup(width,height,tier) {
    const allowMSAA=realism51Mode===2 && tier===0 && width*height<=1048576;
    const airScale=tier===1?3:2;
    const bloom=state.bloom60!==false && tier===0;
    if (buffers && buffers.scene.width===width && buffers.scene.height===height &&
        buffers.scene.userDataMSAA===allowMSAA && !!buffers.lights===bloom &&
        buffers.air.width===Math.ceil(width/airScale)) return true;
    release();
    const gl = renderer.getContext();
    const hdr = renderer.extensions.has('EXT_color_buffer_float') || renderer.extensions.has('EXT_color_buffer_half_float');
    const type = hdr ? T.HalfFloatType : T.UnsignedByteType;
    const target = (divisor,format) => new T.WebGLRenderTarget(
      Math.ceil(width/divisor),Math.ceil(height/divisor),{type:format,depthBuffer:false});
    buffers = {
      scene: new T.WebGLRenderTarget(width,height,{
        type, samples:allowMSAA ? sampleCount(gl,hdr) : 0,
        depthBuffer:true,depthTexture:new T.DepthTexture(width,height,T.UnsignedIntType)
      }),
      air: target(airScale,T.UnsignedByteType),
      ...(bloom?{lights:target(4,type),soft:target(4,type)}:{})
    };
    buffers.scene.userDataMSAA=allowMSAA;
    for (const rt of Object.values(buffers)) {
      renderer.setRenderTarget(rt);
      if (gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE) {
        renderer.setRenderTarget(null);
        release();
        failed = true;
        return false;
      }
    }
    renderer.setRenderTarget(null);
    uniforms.hdr.value = hdr;
    uniforms.multisampled.value = buffers.scene.samples>0;
    uniforms.pixel.value.set(1/width,1/height);
    uniforms.image60.value = buffers.scene.texture;
    uniforms.depth60.value = buffers.scene.depthTexture;
    uniforms.haze60.value = buffers.air.texture;
    return true;
  }
  function pass(shader, output) {
    quad.material=shader;
    renderer.setRenderTarget(output);
    renderer.render(fullscreen,flatCamera);
  }
  function updateMotion(t,vehicle) {
    const continuous = mode==='drive' && !photo && !walking && !boarding &&
      previousTime>0 && previousTrip===tr && previousCam===cam &&
      previousEye.distanceToSquared(camera.position)<36 &&
      Math.abs(previousRotation.dot(camera.quaternion))>.995;
    uniforms.motion.value=motionScale60(state,tr.v,t-previousTime,continuous);
    uniforms.viewToPrevious.value.multiplyMatrices(lastVP,camera.matrixWorld);
    lastVP.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    previousEye.copy(camera.position);
    previousRotation.copy(camera.quaternion);
    previousCam=cam;
    previousTrip=tr;
    previousTime=mode==='drive' && !photo && !walking && !boarding ? t : 0;
    const q=car();
    uniforms.bodyHalfSize.value.set(q.w*.57,q.h*.55,q.l*.55);
    // The cab camera hides the exterior, which skips its matrix update.
    if (!vehicle.visible) vehicle.updateWorldMatrix(true,false);
    uniforms.viewToBody.value.copy(vehicle.matrixWorld).invert().multiply(camera.matrixWorld);
  }
  function render(t,vehicle) {
    const tier = perfTier42();
    if (!supported || failed || !realism51Mode || saver31 || tier>=2) {
      release();
      renderer.render(scene,camera);
      return;
    }
    const {width,height} = renderer.domElement;
    if (!width || !height || !setup(width,height,tier)) {
      renderer.render(scene,camera);
      return;
    }
    // Three.js writes linear light into an offscreen target. ACES is applied
    // only by the final screen pass. Preserve the draw counts in diagnostics.
    const autoReset = renderer.info.autoReset;
    try {
      uniforms.detailed.value=realism51Mode===2 && tier===0;
      daylight60.reflections.value=uniforms.detailed.value;
      renderer.setRenderTarget(buffers.scene);
      renderer.render(scene,camera);
      renderer.info.autoReset=false;
      daylight60.reflections.value=false;
      uniforms.invProject.value.copy(camera.projectionMatrixInverse);
      uniforms.viewToWorld.value.copy(camera.matrixWorld);
      uniforms.shadow60.value=sun.shadow.map?.texture || null;
      uniforms.useShadow.value=!!sun.shadow.map && sun.castShadow && uniforms.detailed.value;
      uniforms.lightFromView.value.multiplyMatrices(sun.shadow.matrix,camera.matrixWorld);
      updateMotion(t,vehicle);
      pass(atmosphere,buffers.air);
      const bloom=state.bloom60!==false && tier===0;
      uniforms.glow.value=bloom ? .155+.15*dusk18.value : 0;
      if (bloom) {
        pass(bright,buffers.lights);
        uniforms.bloom60.value=buffers.lights.texture;
        uniforms.axis.value.set(1/buffers.lights.width,0);
        pass(diffuse,buffers.soft);
        uniforms.bloom60.value=buffers.soft.texture;
        uniforms.axis.value.set(0,1/buffers.soft.height);
        pass(diffuse,buffers.lights);
        uniforms.bloom60.value=buffers.lights.texture;
      }
      pass(resolve,null);
    } finally {
      daylight60.reflections.value=false;
      renderer.info.autoReset=autoReset;
      renderer.setRenderTarget(null);
    }
  }
  // On GPUs with parallel compilation, link the filmic resolve while the
  // garage is idle. No extra frames or screen-size targets are allocated.
  let prepared=false;
  function prepare(){
    if(prepared||!supported||failed||!realism51Mode||saver31||state.eco||
       mode!=='menu'||document.hidden||renderer.getRenderTarget()||
       !renderer.extensions.has('KHR_parallel_shader_compile'))return;
    const previous=quad.material;
    try{
      quad.material=resolve;
      renderer.compile(fullscreen,flatCamera);
      prepared=true;
    }finally{quad.material=previous;}
  }
  renderer.domElement.addEventListener('webglcontextrestored',()=>{release();failed=false;prepared=false;});
  return {
    render,release,prepare,
    get supported(){return supported && !failed;},
    get status(){
      return buffers ? {width:buffers.scene.width, height:buffers.scene.height,
        airWidth:buffers.air.width,targets:Object.keys(buffers).length,samples:buffers.scene.samples, hdr:uniforms.hdr.value, detailed:uniforms.detailed.value,
        bloom:uniforms.glow.value, motion:uniforms.motion.value} : null;
    }
  };
})();


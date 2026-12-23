// Moving sun shadow volume and asphalt highlights. Keep mobile Low on contact shadows.
renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.PCFSoftShadowMap
sun.shadow.mapSize.set(1024,1024)
Object.assign(sun.shadow.camera,{left:-38,right:38,top:38,bottom:-38,near:1,far:200})
sun.shadow.camera.updateProjectionMatrix()
sun.shadow.normalBias=.045;sun.shadow.bias=-.00028
scene.add(sun.target)
const roadWet={value:0},sunBlend={value:1}
const base8=mat.onBeforeCompile
mat.onBeforeCompile=shader=>{
 base8(shader)
 shader.uniforms.surfaceWater=roadWet
 shader.uniforms.daylight8=sunBlend
 shader.fragmentShader='uniform float surfaceWater;uniform float daylight8;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
 // Use the asphalt material's original vertex colour, before the grain pass.
 if(vColor.r>.047 && vColor.r<.068 && vColor.b-vColor.r>.012 && vColor.b-vColor.r<.037 && abs(normal.y)>.015){
  vec2 p=terrainPos.xz;
  float patch8=texture2D(grain,p*.0019).r;
  float stone8=texture2D(grain,p*.081).r;
  float glint8=pow(1.-abs(dot(normalize(vViewPosition),normalize(normal))),3.);
  float basin45=texture2D(grain,p*vec2(.019,.047)).r;
  float pool8=smoothstep(.33,.80,patch8*.63+basin45*.37)*surfaceWater;
  float spread45=smoothstep(.28,.67,surfaceWater)*smoothstep(.51,.74,basin45);
  pool8=clamp(pool8+spread45*.48,0.,1.);
  float ripple13=sin(p.x*19.+sin(p.y*31.)+time12*2.2)*stone8;
  glint8=clamp(glint8*(1.+.25*ripple13)+pool8*.13,0.,1.);
  vec3 sheen8=mix(vec3(.035,.068,.124),vec3(.42,.58,.64),daylight8);
  float rut=abs(fract((abs(normal.x)>abs(normal.z)?p.y:p.x)*.25)-.5); outgoingLight*=1.-.075*smoothstep(.35,.49,rut)*patch8;outgoingLight*=.87+.24*stone8+.12*patch8-.36*surfaceWater;
  sheen8+=vec3(.5,.34,.16)*smoothstep(.65,.94,patch8)*surfaceWater*(1.-daylight8);outgoingLight=mix(outgoingLight,sheen8,glint8*(.08+pool8*.77));
 }
 #include <opaque_fragment>`)
}
function coachwork8(m,k){
 const q=specs[k],d=q.l/2,w=q.w/2,h=q.h,b=k===2?2.45:q.l
 // Front fascia, air intake, headlamp reflectors and luggage lockers.
 for(let a of [-1,1]){
 for(let j=0;j<4;j++)box(0x162430,a*(w-.34),.48+j*.047,-d-.188,.43,.023,.05)
 for(let j=0;j<2;j++){
 const x=a*(w-.205-j*.206)
 part(cyl,0x16212c,x,.899,-d-.121,.219,.072,.219,0,0,pi/2)
 part(cyl,0xc2d7db,x,.899,-d-.167,.177,.036,.177,0,0,pi/2)
 part(cyl,0xffffe8,x,.899,-d-.196,.107,.033,.107,0,0,pi/2)
 }
 for(let j=0;j<6;j++)box(0xffb655,a*(w-.117),.81+.034*j,-d-.159,.06,.017,.024)
 box(0x243441,a*(w+.12),h*.72,-d+.26,.066,.076,.79)
 box(0x151f28,a*(w+.295),h*.67,-d+.6,.195,.506,.161)
 box(0x87aeb7,a*(w+.296),h*.67,-d+.697,.154,.446,.03)
 for(let z=-d+1.3;z<b-d-.44;z+=1.32){
 box(0x658997,a*(w+.041),h*.805,z,.017,.032,1.16)
 box(0x54737e,a*(w+.044),h*.685,z-.47,.014,h*.229,.056,0,0,-.28)
 }
 if(k===1)for(let j=-2;j<=2;j++){
 box(0x113839,a*(w+.081),.835,j*1.01,.04,.49,.025)
 box(0xd5dbcb,a*(w+.084),.862,j*1.01+.3,.048,.054,.19)
 }
 if(k===2){
 for(let j=0;j<11;j++)box(0x21465a,a*(w+.051),2.07,-1.31+.473*j,.034,1.58,.052)
 for(let j=0;j<5;j++)box(j%2?0xad301c:0xf6e8ce,a*(w+.093),.79,-.84+.49*j,.062,.086,.49)
 box(0x263642,a*(w-.2),.35,d-.24,.51,.58,.095)
 }
 for(let j=0;j<5;j++)box(j%2?0xffefcb:0xbe2818,a*(.31+j*.162),.49,d+.12,.158,.07,.05)
 for(let j=0;j<3;j++)box(0x182c32,a*(w-.22),1.46+.069*j,d+.112,.34,.038,.044)
 }
 for(let j=0;j<9;j++)box(0x232e32,-.453+j*.114,.959,-d-.115,.025,.39,.021)
 box(0xe1b049,0,1.03,-d-.157,.158,.158,.035,.785)
 box(0x142b33,0,1.03,-d-.18,.08,.08,.029,.785)
 if(k===2){
 // Faceted canvas roof with tie-down ropes.
 for(let j=0;j<11;j++){
 let x=(j-5)*.223,dy=.24*(1-(x/1.3)**2)
 box(j%2?0x426459:0x3f5b4e,x,3.35+dy,1.22,.239,.084,5.47,-.28*x)
 }
 for(let j=0;j<6;j++)for(let a of [-1,1]){
 const z=-1.43+j*1.059
 box(0xc2a179,a*1.23,2.975,z,.047,.92,.056,a*.08)
 box(0x342f27,a*.608,3.535,z,1.26,.037,.05,-.17*a)
 }
 }else{
 box(0x1b2933,0,h*.5,d+.132,q.w*.89,.076,.054)
 box(0x151d27,0,h*.567,d+.104,1.18,.03,.049,.09)
 }
 batch(m)
 const body=m.children.find(x=>x.userData.coachwork)
 m.userData.undamaged=body.geometry.attributes.position.array.slice()
 m.userData.sheet=body
 m.traverse(o=>{if(o.isMesh&&!o.material.transparent&&!o.material.isMeshBasicMaterial){o.castShadow=true;o.receiveShadow=true}})
}
fleet.forEach(coachwork8)
function updateDamage8(m,amount,side){
 let data=m.userData,body=data.sheet
 const key=amount+'-'+side
 if(key===data.repairKey)return
 data.repairKey=key
 const v=body.geometry.attributes.position,p=data.undamaged,d=car().l*.5
 v.array.set(p)
 if(amount>0)for(let i=0;i<v.count;i++){
 const x=p[i*3],y=p[i*3+1],z=p[i*3+2]
 const f=clamp((-side*z-d+1.12)/1.12,0,1)*clamp(2.4-y,0,1)*min(1,amount/55)
 if(f>0)v.setXYZ(i,x*(1-.12*f),y+f*.154*cos(6*x+2*y),z+side*f*(.28+.15*sin(7*x+4*y)))
 }
 v.needsUpdate=true;body.geometry.computeVertexNormals()
}
function finish8(m,t){
 const driving=mode!=='menu'
 let r=driving?tr:null
 updateDamage8(m,r?.damage||0,r?.dent||1)
 const active=state.quality>0&&!state.eco
 sun.castShadow=active
 const p=m.position
 sun.target.position.copy(p)
 let arc=driving?(autoSchedule39(r)?(scheduleHour39(r)-12)*pi/12:state.time===1?1.18:sin(r.clock*.004)*.22):0;sun.position.set(p.x+47*cos(arc),p.y+64-40*abs(sin(arc)),p.z+32+22*sin(arc))
 sun.target.updateMatrixWorld()
 renderer.shadowMap.autoUpdate=false
 if(active&&shadowDue42(t))renderer.shadowMap.needsUpdate=true
 if(!isWorld())for(let objects of sections.values())for(let mesh of objects){
 mesh.receiveShadow=true
 mesh.castShadow=state.quality>=2&&(mesh.material===mat||mesh.material.userData.shadow18)&&abs(mesh.chunk+p.z-50)<120
 }
 if(driving){
 const rain=wet()
 // New pools advance in physics ticks. Render reads the same accumulated state
 // as tyre physics, including standing water during a pause between showers.
 roadWet.value=clamp(.29*rain+.71*(r.pool28??0),0,1)
 }else roadWet.value=0
 sunBlend.value=1-sky.material.uniforms.darkness.value
 if(driving){
 const shake=r.shock||0
 camera.position.y+=sin(t*.088)*shake
 if(!isWorld())r.shock=max(0,shake-.013)
 if(cam===1&&!walking)camera.rotation.z=r.roll*.6
 }
}
// Fine aggregate, worn road edges and varied masonry across the shared terrain shader.
const roadShader9=mat.onBeforeCompile
mat.onBeforeCompile=p=>{
 roadShader9(p)
 p.fragmentShader=p.fragmentShader.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>').replace('#include <alphamap_fragment>',`
 if(vColor.r>.047&&vColor.r<.068&&vColor.b-vColor.r>.012&&vColor.b-vColor.r<.037){
   vec2 stoneUV=terrainPos.xz;
   float chips=texture2D(grain,stoneUV*.31).r;
   float seal=texture2D(grain,stoneUV*.0075).r;
   diffuseColor.rgb*=.78+.30*chips+.15*seal;
 }else if(vColor.r>.085&&vColor.r<.29&&abs(vColor.r-vColor.g)<.085&&terrainPos.y>4.){
   vec2 cliffUV=vec2(terrainPos.x+terrainPos.z,terrainPos.y*2.4);
   float rockNoise=texture2D(grain,cliffUV*.025).r;
   diffuseColor.rgb*=.73+.38*rockNoise+.1*sin(terrainPos.y*2.6+rockNoise*4.);
 }else if(vColor.r>.33&&vColor.r>vColor.b*1.4&&terrainPos.y>.25){
   float row=floor(terrainPos.y*5.);
   vec2 brick=fract(vec2((terrainPos.x+terrainPos.z)*2.25+.5*mod(row,2.),terrainPos.y*5.));
   diffuseColor.rgb*=.91+.09*smoothstep(.01,.09,min(brick.x,brick.y));
 }
 #include <alphamap_fragment>`)
}

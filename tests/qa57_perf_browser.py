import json,os,time,statistics
from pathlib import Path
from playwright.sync_api import sync_playwright
BASE=os.environ.get('YATRA_ASSETS','assets')
def summarize(a):
 return {'median':round(statistics.median(a),3),'mean':round(statistics.mean(a),3),'p90':round(sorted(a)[int(.9*(len(a)-1))],3)}
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROME','/tmp/chromium'),headless=True,args=['--no-sandbox','--single-process','--no-zygote','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':1060,'height':510},has_touch=True,device_scale_factor=1)
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.add_init_script('window.requestAnimationFrame=()=>42')
 page.goto((Path(BASE)/'index.html').resolve().as_uri(),wait_until='domcontentloaded',timeout=120000)
 page.wait_for_function("typeof draw==='function'&&typeof state!=='undefined'",polling=100,timeout=120000)
 ev=page.evaluate
 ev("()=>{state.ne=false;state.audio=false;state.adapt=0;state.quality=1;state.eco=0;quality();openWorldMenu46()}")
 page.locator('#panel button').filter(has_text='NH34 east · Sanga to Banepa').first.evaluate('(el)=>el.click()')
 setup="""()=>{state.adapt=0;state.quality=1;state.eco=0;state.range31=1;quality();const e=roads[eastRoadStart56+3],p=lineSide28(e,e.l*.45,-e.w*.38);Object.assign(tr,{x:p[0],s:-p[2],yaw:e.angle+Math.PI,v:0,hand:false,deck29:0,goal:first27+619,waypoint:null});
 tr.journey46.index=tr.journey46.stops.length-1;state.weather=0;state.time=0;state.audio=false;keys={};window.benchT=performance.now()+1000;
 for(let i=0;i<25;i++){benchT+=100;draw(benchT)};renderer.getContext().finish();}"""
 ev(setup)
 result=ev("""()=>{let d=[],gpu=[],calls=[],tri=[],nodes=[];const a=typeof renderMatrix57==='undefined'?null:{...renderMatrix57},near=typeof nearestStats57==='undefined'?null:{...nearestStats57};const x=tr.x,s=tr.s;
 keys.gas=true;pedals9.gas=1;
 for(let i=0;i<48;i++){benchT+=34;const t=performance.now();draw(benchT);d.push(performance.now()-t);calls.push(renderer.info.render.calls);tri.push(renderer.info.render.triangles)}
 keys={};renderer.getContext().finish();
 for(let i=0;i<10;i++){benchT+=34;let t=performance.now();draw(benchT);renderer.getContext().finish();gpu.push(performance.now()-t)}
 let all=0,visible=0;scene.traverse(()=>all++);scene.traverseVisible(()=>visible++);
 return {d,gpu,calls,tri,all,visible,active:active28.size,geometry:renderer.info.memory.geometries,textures:renderer.info.memory.textures,renderWidth:renderer.domElement.width,renderHeight:renderer.domElement.height,meters:Math.hypot(tr.x-x,tr.s-s),speed:tr.v,
 matrix:a?Object.fromEntries(Object.entries(renderMatrix57).map(([k,v])=>[k,v-a[k]])):null,nearest:near?Object.fromEntries(Object.entries(nearestStats57).map(([k,v])=>[k,v-near[k]])):null}}""")
 print(BASE,json.dumps({k:summarize(v) if isinstance(v,list) else v for k,v in result.items()}),flush=True)
 if BASE!='baseline-assets':
  check=ev("""()=>{const measure=(f)=>{let a=[];for(let r=0;r<5;r++){const t=performance.now();for(let j=0;j<80;j++)f();a.push((performance.now()-t)/80)}return a};
  scene.updateMatrixWorld(true);let exact=[];scene.traverseVisible(o=>exact.push([o,[...o.matrixWorld.elements]]));
  const full=measure(()=>scene.updateMatrixWorld(true)),pruned=measure(()=>visibleSceneMatrices57.call(scene,true));
  const diff=exact.reduce((m,[o,a])=>Math.max(m,...a.map((x,i)=>Math.abs(x-o.matrixWorld.elements[i]))),0);
  const hidden=new T.Group(),child=new T.Group();hidden.add(child);scene.add(hidden);hidden.visible=false;hidden.position.x=12;child.position.z=3;
  visibleSceneMatrices57.call(scene,true);hidden.position.x=21;hidden.visible=true;visibleSceneMatrices57.call(scene,true);
  let m=child.matrixWorld.elements;const restored=m[12]===21&&m[14]===3;scene.remove(hidden);
  const ref=(x,z,l)=>{let best=Infinity,r=null;const scan=list=>{for(let e of list){if(l!=null&&(e.deck29||0)!==l)continue;const s=clamp((x-e.x)*e.dx+(z-e.z)*e.dz,0,e.l),u=e.x+s*e.dx,v=e.z+s*e.dz,d=(u-x)**2+(v-z)**2;if(d<best){best=d;r={e,s,u,v}}}};scan(local28(x,z));if(best>40000&&l)return ref(x,z,null);if(best>40000)scan(roads);r.d=Math.sqrt(best);return r};
  let queries=0,bad=0;for(let j=0;j<150;j++){let e=roads[(j*97)%roads.length],x=e.x+e.dx*.27*e.l+Math.sin(j)*20,z=e.z+e.dz*.27*e.l+Math.cos(j)*20,l=[null,0,1,2][j%4],r=ref(x,z,l),n=nearest28(x,z,l),cache=nearest28(x,z,l);queries+=2;if(r.e!==n.e||r.s!==n.s||r.d!==n.d||cache.e!==n.e||cache.d!==n.d)bad++;n.d=-100;if(nearest28(x,z,l).d!==r.d)bad++}
  return {full,pruned,diff,restored,queries,bad}
  }""")
  print('matrix and exact nearest',json.dumps({k:summarize(v) if isinstance(v,list) else v for k,v in check.items()}),flush=True)
  assert check['diff']<1e-9 and check['restored'] and check['bad']==0
  ev("()=>{pause();renderMenu31()}")
  before=ev("()=>({density:state.density,owned:state.owned.slice(),voices:state.voice20})")
  page.get_by_role('button',name='Maximum performance · 30 FPS',exact=True).evaluate('(el)=>el.click()')
  result=ev("""()=>{const width=renderer.domElement.width,settings={quality:state.quality,eco:state.eco,density:state.density,owned:state.owned,voice:state.voice20,preset:state.maxPerf57};const computed=renderWidth57(state,.68,false);
  scale19=.68;resize19();return {width,lowWidth:renderer.domElement.width,computed,settings,scale:scale19,stored:valid10(localStorage[slotKey(profile)]).maxPerf57}}""")
  assert result['width']==640 and result['computed']==435 and result['lowWidth']==435 and result['stored'] is True and result['settings']['density']==before['density'] and result['settings']['owned']==before['owned'] and result['settings']['voice']==before['voices'],result
  print('maximum performance actual UI',json.dumps(result),flush=True)
  page.get_by_role('button',name='Balanced · 60 FPS',exact=True).evaluate('(el)=>el.click()')
  assert ev("()=>state.maxPerf57===false&&state.quality===2&&!state.eco")
 assert not errors,errors
 b.close()

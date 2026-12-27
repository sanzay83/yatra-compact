"""Exercise real in-game buttons, 3D batches, road-user contacts and persistence."""
import os, json
from pathlib import Path
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parent
assets=base/'assets' if (base/'assets').is_dir() else base.parent
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROME','/tmp/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--single-process','--no-zygote','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 page=b.new_page(viewport={'width':915,'height':412},has_touch=True)
 page.set_default_timeout(40000)
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('console',lambda m:errors.append(m.text[:240]) if m.type=='error' or 'GL_INVALID' in m.text else None)
 page.add_init_script('window.requestAnimationFrame=()=>42')
 page.goto(os.environ.get('YATRA_URL',(assets/'index.html').as_uri()),wait_until='domcontentloaded')
 ev=page.evaluate
 def click(locator):locator.first.evaluate('(e)=>e.click()')
 def btn(name):click(page.locator('#panel').get_by_role('button',name=name,exact=True))
 def snap(name):
  if os.environ.get('TEST_FRAMES'):page.screenshot(path='/tmp/check49-'+name+'.png')
 def init():
  page.wait_for_function("typeof draw==='function'&&typeof state!=='undefined'",polling=100)
  ev("""()=>{state.audio=false;state.adapt=0;state.incidents=0;state.quality=2;state.eco=0;state.density=2;state.ne=false;refresh();
   window.time61=performance.now()+1900;window.step61=()=>draw(time61+=66)}""")
 init()
 assert ev("""()=>['find33','open8'].every(id=>$(id).offsetHeight>22&&!$(id).disabled)&&
    $('find33').innerText==='Kathmandu Valley'&&$('open8').innerText==='Open World'""")
 def check(name,regional):
  assert ev("()=>mode==='drive'&&isWorld()&&tr.map61") == name
  info=ev("""()=>{for(let i=0;i<12&&waiting28.length;i++)stream28()
   step61()
   const arr=[...locals61.values()]
   const cars=shuttles.filter(a=>a.active)
   window.oldActors=arr.map(a=>[a,a.o.position.clone(),a.phase])
   window.oldTraffic=cars.map(a=>[a,a.x,a.z])
   return {...streetStats61,draws:renderer.info.render.calls,triangles:renderer.info.render.triangles,
    illegal:cars.filter(a=>!localRoad61(tr,a.e)).length,
    moving:cars.filter(a=>a.speed>0&&a.m.visible).length,
    bodies:[...batches61.entries()].filter(([n,g])=>n.startsWith('traffic')&&g.isInstancedMesh&&g.count>1).length,
    walkersBatched:batches61.get('thigh')?.count,roadUsers:roadUsers37.length,
    sides:arr.every(a=>a.k0>crossingWidth47(a.e)&&!a.e.bridge&&!a.e.deck29&&localRoad61(tr,a.e)),
    ids:new Set(arr.map(a=>a.key)).size,types:[...new Set(arr.map(a=>a.o.name))],
    contacts:roadUsers37.filter(a=>a.key.parent===streetRoot61).length,
    finite:[...batches61.values()].every(g=>g.count<=g.instanceMatrix.count&&g.instanceMatrix.array.every(Number.isFinite))}}""")
  print(name,json.dumps(info),flush=True)
  assert info['traffic']>=19 and info['moving']>10 and info['illegal']==0 and info['bodies']
  assert info['walkers']>=12 and info['animals']>0 and info['walkersBatched']==2*info['walkers']
  assert info['contacts'] and info['sides'] and info['finite']
  snap(name)
  res=ev("""()=>{for(let i=0;i<45;i++)tick(1/60);step61()
   const moved=oldActors.filter(([a,p,phase])=>locals61.has(a.key)&&a.o.position.distanceTo(p)>.04&&phase!==a.phase)
   return {movingPeople:moved.filter(([a])=>!a.animal).length,movingAnimals:moved.filter(([a])=>a.animal).length,
    driving:oldTraffic.filter(([car,x,z])=>Math.hypot(car.x-x,car.z-z)>.5).length,
    valid:roadUsers37.every(v=>[v.x,v.y,v.z].every(Number.isFinite)),
    gl:renderer.getContext().getError()}}""")
  print('Movement',json.dumps(res),flush=True)
  assert res['movingPeople']>4 and res['driving']>=8 and res['valid'] and res['gl']==0
  assert ev("()=>{const old=tr.goal;setPin9(regional61(tr)?first27:0);return old===tr.goal&&!appendWorldPlan46(tr,regional61(tr)?first27:0)}")
  ev("()=>{mapPanel19();for(let i=0;i<3;i++)$('zoom19').click()}")
  assert ev("()=>atlas19.zoom===.05&&Number.isFinite(mapTransform19(800,350).s)")
  snap(name+'-atlas')
  click(page.locator('#zoom'))
  assert ev("()=>parseInt($('nav43Count').innerText)")==(30 if regional else 620)
  ev("()=>{resume();pause()}")
  btn('Open World navigator' if regional else 'Valley navigator')
  btn('Add stop to itinerary')
  assert ev("()=>parseInt($('world46Count').innerText)")==(30 if regional else 620)
  assert ev("()=>!!$('worldArea46')")== (not regional)
  dest='Baglung' if regional else 'Banepa'
  page.locator('#worldLook46').fill(dest)
  click(page.locator('#world46Rows button').filter(has_text=dest))
  assert ev("()=>stopName(tr.journey46.stops.at(-1))")==dest
  ev("()=>{resume();save();pause();menu()}")
  assert ev("()=>locals61.size===0&&![...batches61.values()].some(g=>g.visible)&&state.trip.map61") == name
 def end():
  click(page.locator('#endShift45'));btn('End shift')
  assert ev("()=>state.trip===null&&!$('open8').disabled")
 click(page.locator('#find33'));snap('valley-panel')
 btn('Ratna Park → Bhaktapur')
 check('valley',False)
 end()
 click(page.locator('#open8'));snap('open-panel')
 btn('Start at Lakeside')
 check('open',True)
 page.reload(wait_until='domcontentloaded');init()
 assert ev("()=>state.trip.map61==='open'&&state.trip.journey46.stops.at(-1)===3")
 click(page.locator('#go'))
 assert ev("()=>regional61(tr)&&tr.goal===12&&mode==='drive'")
 checks=ev("""()=>{state.density=3;resetTraffic9();step61();const busy={...streetStats61}
  state.eco=1;state.density=1;resetTraffic9();step61();const saver={...streetStats61}
  state.density=0;state.city28=false;resetTraffic9();step61()
  return {busy,saver,empty:streetStats61.traffic===0&&streetStats61.walkers===0&&streetStats61.animals===0}}""")
 print('Density',checks,flush=True)
 assert checks['empty'] and checks['busy']['traffic']>checks['saver']['traffic'] and checks['busy']['walkers']>checks['saver']['walkers']
 ev("()=>{pause();menu()}");end()
 click(page.locator('#open8'));btn('Choose start & destination')
 assert ev("()=>parseInt($('regional61Count').innerText)===30")
 for name in ['Pokhara','Chitwan']:
  page.locator('#regionalSearch61').fill(name)
  click(page.locator('#regional61Rows').get_by_role('button',name=name,exact=True))
 assert ev("()=>mode==='drive'&&tr.map61==='open'&&tr.goal===8&&tr.visited[2]&&guide8().dist>0")
 assert not errors,errors
 print('PASS map separation, scoped navigation, populated streets, movement, GPU instancing, density settings and save reload',flush=True)
 b.close()

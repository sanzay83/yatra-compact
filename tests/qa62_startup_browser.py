"""Cold and progressive texture checks in a real landscape browser. Pass YATRA_URL for HTTP."""
import os,json
from pathlib import Path
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parent
assets=base/'assets' if (base/'assets').is_dir() else base.parent
url=os.environ.get('YATRA_URL',(assets/'index.html').as_uri())
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROME','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 for name,tier in [('balanced',3),('short',5),('full',1)]:
  page=b.new_page(viewport={'width':854,'height':400},has_touch=True)
  page.set_default_timeout(70000)
  errors=[]
  page.on('pageerror',lambda e:errors.append(str(e.stack)[:430]))
  page.on('console',lambda m:errors.append(m.text[:280]) if m.type=='error' or 'GL_INVALID' in m.text else None)
  page.add_init_script("localStorage.setItem('yatra.scale30','"+name+"');"+"""
  window.requestAnimationFrame=()=>1
  window.bootScripts=[]
  document.addEventListener('load',e=>{
   if(e.target.tagName==='SCRIPT'&&!performance.getEntriesByName('yatra-garage-ready').length)bootScripts.push(e.target.src.split('/').pop())
  },true)""")
  page.goto(url,wait_until='domcontentloaded')
  ev=page.evaluate
  assert not errors,errors
  stats=ev("""()=>({stops:lots.length,scale:mapScale31,blocks:structures29.size,
    active:['go','open8','find33'].every(id=>$(id).offsetWidth>85)&&!$('contracts9').offsetWidth,
    title:$('menu').querySelector('small').textContent,boot:Math.round(performance.getEntriesByName('yatra-garage-ready')[0].startTime),
    scripts:bootScripts.concat('drive.js')})""")
  assert stats['active'] and '4.10.0' in stats['title'] and stats['scale']==tier and stats['stops']==650 and stats['blocks']>0,stats
  assert len(stats['scripts'])<=11 and [x for x in stats['scripts'] if x in ['compactLots30.js','balancedLots31.js','footprints29.js']]==[{1:'footprints29.js',3:'balancedLots31.js',5:'compactLots30.js'}[tier]]
  if tier==3:
   ev("""()=>{state.ne=false;state.audio=false;state.adapt=0;window.now62=performance.now()+2000;window.frame62=()=>draw(now62+=75);frame62()}""")
   page.wait_for_function("""()=>realismReady51() && ready21.length===4 && loaded18.length===5 &&
      fronts62.image?.width===2048 && windows62.image?.height===1536 &&
      skyline33.image?.width===3072 && pavement28.image?.width===1024 &&
      typeof samples32!=='undefined' && art25.every(v=>v.mat.map.image?.width>96)""",polling=120)
   assert ev('()=>failed18.length===0 && !graphics62.ready("color-ultra.jpg") && terrace33.patches.count>=4 && terrace33.world.background.image.width===3072')
   ev("""()=>{go27(27,155);state.adapt=0;frame62()}""")
   visual=ev("()=>[faces29.map===fronts62,faces29.emissiveMap===windows62,river8.visible,renderer.getContext().getError(),mode,regional61(tr)]")
   print('Loaded fronts and inactive map',visual,errors,flush=True)
   assert visual==[True,True,False,0,'drive',False],visual
   for bloom,targets in [(False,2),(True,4)]:
    st=ev("bloom=>{state.bloom60=bloom;frame62();return cinema60.status}",bloom)
    assert st['targets']==targets and st['airWidth']==427,st
   ev("()=>{setRealism51(2,false);state.adapt=0;state.time=1}")
   page.wait_for_function("realismReady51()",polling=100)
   st=ev("()=>{frame62();return cinema60.status}")
   assert st['detailed'] and st['targets']==4 and ev("()=>graphics62.ready('color-ultra.jpg')")
   st=ev("()=>{state.adapt=1;frameBudget42.level=1;frame62();return cinema60.status}")
   assert st['targets']==2 and not st['detailed'] and st['airWidth']*3>=st['width'],st
   assert ev("""()=>{setRealism51(0,false);frame62();return cinema60.status===null && renderer.getContext().getError()===0}""")
  assert not errors,errors
  print(name,stats,flush=True)
  page.close()
 b.close()

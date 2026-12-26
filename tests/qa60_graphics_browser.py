"""Exercise all graphics tiers in a real WebGL canvas with a controlled game clock."""
import json
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent
assets = root/'assets' if (root/'assets').is_dir() else root.parent
with sync_playwright() as p:
    browser = p.chromium.launch(
        executable_path=os.environ.get('CHROME','/tmp/chromium'),
        args=['--no-sandbox','--disable-dev-shm-usage','--single-process','--no-zygote',
              '--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
    page = browser.new_page(viewport={'width':760,'height':380},has_touch=True)
    page.set_default_timeout(90000)
    errors = []
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('console',lambda m:errors.append(m.text) if m.type=='error' or 'GL_INVALID' in m.text else None)
    page.add_init_script('window.requestAnimationFrame=()=>42')
    page.goto(os.environ.get('YATRA_URL',(assets/'index.html').as_uri()),wait_until='domcontentloaded')
    page.wait_for_function("typeof draw==='function' && typeof state!=='undefined'",polling=100)
    ev = page.evaluate
    def pick(name):
        page.locator('#panel button').filter(has_text=name).first.evaluate('(el)=>el.click()')
    ev("()=>{state.ne=false;state.audio=false;refresh();$('settings').click()}")
    pick('Display & performance')
    pick('Visual realism')
    pick('Cinematic')
    pick('Motion blur')
    pick('Bloom')
    assert ev("()=>state.blur60===2 && !state.bloom60 && state.realism51===2")
    pick('Bloom')
    assert ev("()=>{const stored=valid10(localStorage[slotKey(profile)]);return stored.blur60===2 && stored.bloom60}")
    ev("""()=>{
      Object.assign(state,{adapt:0,weather:0,time:1,free:true,region:0});
      start();
      Object.assign(tr,{s:70,x:X(70)-2.5,yaw:ang(70),v:0,hand:false});
      window.testTime=performance.now()+2000;
      window.frame60=(interval=40)=>{
        testTime+=interval;
        draw(testTime);
        return cinema60.status;
      }
    }""")
    page.wait_for_function('realismReady51()',polling=100)
    first = ev('()=>frame60()')
    assert first['detailed'] and first['motion']==0 and first['bloom']>0
    assert ev("""()=>skyPos19.value.x<0 && daylight60.gold.value>.45 &&
       renderer.toneMapping===T.ACESFilmicToneMapping && sun.shadow.radius>2 &&
       renderer.getRenderTarget()===null && renderer.info.render.calls>10""")
    moving=ev('()=>{tr.v=14;return frame60()}')
    assert 0<moving['motion']<=1, moving
    assert ev('()=>{cam=1;return frame60().motion}')==0
    assert ev('()=>{photo=true;return frame60().motion}')==0
    ev("""()=>{photo=false;cam=0;state.time=2;state.weather=1;tr.pool28=1;state.blur60=0;state.bloom60=false}""")
    night=ev('()=>frame60()')
    assert night['motion']==night['bloom']==0
    assert ev('()=>daylight60.gold.value===0 && renderer.getContext().getError()===0')
    page.set_viewport_size({'width':688,'height':360})
    ev("()=>{setRealism51(1,false);state.adapt=0;state.weather=2;state.time=0;size()}")
    page.wait_for_function('realismReady51()',polling=100)
    balanced=ev("()=>frame60()")
    assert not balanced['detailed'] and balanced['width']==688 and balanced['height']==360
    assert ev("()=>{state.adapt=1;frameBudget42.level=2;return frame60()===null}")
    assert ev("""()=>{setRealism51(0,false);return frame60()===null && !daylight60.grain.value &&
      renderer.getRenderTarget()===null && renderer.toneMapping===T.NoToneMapping}""")
    assert ev("""()=>{setRealism51(2,false);state.adapt=0;state.time=0;state.weather=0;
      const resumed=frame60();menu();return resumed.motion===0 && cinema60.status===null &&
      renderer.getContext().getError()===0 && renderer.info.autoReset}""")
    assert not errors,errors
    print(json.dumps({'cinematic':first,'moving':moving,'balanced':balanced,'battery':True,
                      'resize':True,'cameraCut':True,'resume':True,'shaderErrors':errors}),flush=True)
    browser.close()

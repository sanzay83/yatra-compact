from pathlib import Path
from playwright.sync_api import sync_playwright
import os
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROME','/tmp/chromium'),headless=True,args=['--no-sandbox','--enable-unsafe-swiftshader','--single-process','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required'])
 page=b.new_page(viewport={'width':1000,'height':500},has_touch=True);page.set_default_timeout(120000)
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.add_init_script('window.requestAnimationFrame=()=>42')
 page.goto(Path('assets/index.html').resolve().as_uri(),wait_until='domcontentloaded');page.wait_for_function("typeof draw==='function'&&typeof soundTransmission56==='function'",polling=100)
 ev=page.evaluate
 ev("()=>{state.audio=true;state.assist33=false;state.gears=1;go27(0,27);initSound();tr.engine=true;tr.v=6;tr.gear=1;tr.clock=10;}")
 data=ev("""()=>{const make=()=>({rate:1.35,clip:'microbus',engine:.3});
 const a=make();soundTransmission56(a,tr,modelID(),state.k);tr.gear=2;tr.clock+=.1;const shift=make();soundTransmission56(shift,tr,modelID(),state.k);
 tr.clock+=.35;const after=make();soundTransmission56(after,tr,modelID(),state.k);
 tr.front13=.65;tr.side33=7;tr.gripUse33=1;tr.tyreHeat50=[40,40,40,40];tyreFactor50(tr,12,.1,.067);
 return {base:a.rate,shift:shift.rate,after:after.rate,heats:tr.tyreHeat50,context:ctx?.state};}""")
 print(data,flush=True);assert data['shift']<data['base'] and data['after']>data['shift'];assert max(data['heats'])>min(data['heats']);assert not errors,errors
 b.close()

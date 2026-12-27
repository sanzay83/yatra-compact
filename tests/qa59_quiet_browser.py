import os,json
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROME','/tmp/chromium'),headless=True,args=['--no-sandbox','--single-process','--no-zygote','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required'])
 page=b.new_page(viewport={'width':1060,'height':510},has_touch=True)
 page.set_default_timeout(120000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.add_init_script('window.requestAnimationFrame=()=>42')
 page.route('http**://**/*',lambda route:route.abort()) # no internet, radio not played
 root=Path(__file__).resolve().parent
 assets=root/'assets' if (root/'assets').is_dir() else root.parent
 page.goto((assets/'index.html').as_uri(),wait_until='domcontentloaded')
 page.wait_for_function("typeof state!=='undefined'&&typeof draw==='function'",polling=100)
 ev=page.evaluate
 ev("()=>{state.ne=false;state.audio=true;state.voice=false;state.gps20=false;state.chat20=false;state.staff20=false;state.streetLevel46=100;state.engineLevel46=70;state.eco=1;state.quality=0;quality();openWorldMenu46()}")
 page.locator('#panel button').filter(has_text='NH34 east · Sanga to Banepa').first.evaluate('(el)=>el.click()')
 ev("()=>{initSound();tr.engine=true;cam=1;windowDown=false;lastAudio46=-1;motor(10,true);audioFrame46(10,true)}")
 page.wait_for_function("!!loops46.engine && loops46.engine.clip.readyState>=2",polling=100)
 r=ev("""()=>{lastAudio46=-1;motor(10,true);audioFrame46(10,true);let e=loops46.engine.clip;
 const data={version:$('menu').querySelector('small').textContent,level:e.volume,playing:!e.paused,street:!!loops46.street,passing:!!passing53,master:gain.gain.value,deck:deck13.volume,radio:channel13};
 state.recordedSound46=false;motor(10,true);audioFrame46(10,true);data.fallback=gain.gain.value;data.recordingStopped=e.paused;
 pause(); data.paused=!!loops46.engine.clip.paused;return data}""")
 assert '4.10.0' in r['version']
 assert 0<r['level']<=.7*.38*.52*.5+1e-6 and not r['street'] and not r['passing'] and r['radio']==0 and abs(r['fallback']-.094*.5)<1e-8 and r['recordingStopped'] and r['paused'],r
 assert not errors,errors
 print(json.dumps(r),flush=True);b.close()

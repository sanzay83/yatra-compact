import base64, hashlib, os, threading, functools
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent
if root.name in ('tests','web-addons'):root=root.parent
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=root))
threading.Thread(target=server.serve_forever,daemon=True).start()
URL=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROME','/tmp/chromium'),headless=True,args=['--no-sandbox','--enable-unsafe-swiftshader','--single-process','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':1060,'height':510},has_touch=True)
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.add_init_script('window.requestAnimationFrame=()=>42')
 page.goto(URL,wait_until='domcontentloaded',timeout=120000)
 page.wait_for_function("typeof state!=='undefined'&&typeof draw==='function'",polling=100,timeout=120000)
 page.wait_for_function("!!navigator.serviceWorker.controller",polling=100,timeout=120000)
 ev=page.evaluate
 assert ev("()=>!!$('webFullMenu') && $('menu').querySelector('small').textContent.includes('4.10.0')")
 # Service worker delivers both full and ranged responses exactly as in Android.
 clip='neural40/hf_alpha/hello.mp3'
 data=ev("async p=>{let r=await fetch(p);let b=new Uint8Array(await r.arrayBuffer());return {status:r.status,bytes:Array.from(b)}}",clip)
 import json
 mf=json.loads((root/'web-media/manifest.json').read_text())
 expected=base64.b64decode(json.loads((root/'web-media'/mf[clip]).read_text())[clip])
 assert data['status']==200 and bytes(data['bytes'])==expected
 x=ev("async p=>{let r=await fetch(p,{headers:{Range:'bytes=25-55'}});return {status:r.status,range:r.headers.get('Content-Range'),bytes:Array.from(new Uint8Array(await r.arrayBuffer()))}}",clip)
 assert x['status']==206 and x['range']==f'bytes 25-55/{len(expected)}' and bytes(x['bytes'])==expected[25:56]
 for src in ['neural40/bf_emma/left.mp3','voices36/hi/hello.mp3','voices36/en/hello.mp3','nepali/0/hello.mp3','audio46/street.wav']:
  assert ev("async p=>{let r=await fetch(p);return r.ok&&(await r.arrayBuffer()).byteLength>1000}",src),src
 print('HTTP 4.10 browser startup + six audio sources + byte-exact range passed',flush=True)
 # Actual paid shift accelerator on touch, not merely synthetic vehicle speed.
 def click(loc):loc.evaluate('(el)=>el.click()')
 def btn(name):return page.get_by_role('button',name=name,exact=True)
 click(page.locator('#go'));click(btn('Find paid work'));click(page.locator('#panel button').first);click(btn('Accept shift'))
 ev("()=>{state.audio=false;draw(Math.max(2000,performance.now()+1000))}")
 before=ev("()=>({x:tr.x,s:tr.s,f:tr.fines||0})")
 cdp=page.context.new_cdp_session(page);r=page.locator('#gas').bounding_box()
 cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':r['x']+r['width']/2,'y':r['y']+r['height']*.17,'id':1}]})
 ev("()=>{for(let i=0;i<120;i++)tick(1/60);updateHUD()}")
 cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
 after=ev("()=>({x:tr.x,s:tr.s,v:tr.v,f:tr.fines||0})")
 assert ((after['x']-before['x'])**2+(after['s']-before['s'])**2)**.5>1 and after['v']>1 and after['f']==before['f'],(before,after)
 assert not errors,errors
 print('HTTP browser actual touch movement passed',after,flush=True)
 # Full offline reload, including previously cached voice pack and saved trip.
 page.context.set_offline(True)
 page.reload(wait_until='domcontentloaded',timeout=120000)
 page.wait_for_function("typeof state!=='undefined'&&typeof draw==='function'",polling=100,timeout=120000)
 assert ev("()=>state.trip&&typeof convoyMenu50==='function'")
 assert ev("async()=>{let r=await fetch('neural40/hf_alpha/hello.mp3');return r.ok&&(await r.arrayBuffer()).byteLength>1000}")
 assert not errors,errors
 print('PWA offline reload preserved saved trip and cached speech',flush=True)
 b.close()
server.shutdown()

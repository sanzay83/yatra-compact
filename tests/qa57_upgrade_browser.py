import json,threading,os,urllib.parse,time
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
new=Path(os.environ.get('YATRA_WEB','../../web461')).resolve()
old=Path(os.environ.get('YATRA_OLD','../../web460-overrides')).resolve()
current=[False];traffic=[{},{}]
names=set(json.loads((new/'pwa-assets.json').read_text()))
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
 def do_GET(self):
  name=urllib.parse.unquote(urllib.parse.urlparse(self.path).path).lstrip('/') or 'index.html'
  root=new if current[0] or not (old/name).is_file() else old
  self.directory=str(root)
  if name in names and (root/name).is_file():
   t=traffic[int(current[0])];t[name]=t.get(name,0)+(root/name).stat().st_size
  super().do_GET()
 def end_headers(self):
  self.send_header('Cache-Control','no-store')
  super().end_headers()
server=ThreadingHTTPServer(('127.0.0.1',0),Handler);threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROME','/tmp/chromium'),headless=True,args=['--no-sandbox','--single-process','--no-zygote','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':1060,'height':510},has_touch=True);page.set_default_timeout(120000)
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.add_init_script('window.requestAnimationFrame=()=>42')
 print("starting old",flush=True);page.goto(url,wait_until='domcontentloaded');page.wait_for_function("typeof state!=='undefined'&&!!navigator.serviceWorker.controller",polling=100)
 print("old worker controlled",len(traffic[0]),flush=True);ev=page.evaluate
 assert ev("async()=>{const keys=await caches.keys();return keys.includes('yatra-shell-4.6.0')&&$('menu').querySelector('small').textContent.includes('4.6.0')}")
 ev("()=>{state.cash+=1234;save()}");cash=ev('()=>state.cash')
 before=traffic[0].copy();current[0]=True;print("switch to new",flush=True)
 ev("""async()=>{window.upgradeSeen57=false;navigator.serviceWorker.addEventListener('controllerchange',()=>window.upgradeSeen57=true);let r=await navigator.serviceWorker.getRegistration();await r.update()}""")
 print("update requested",ev("async()=>{let r=await navigator.serviceWorker.getRegistration();return {installing:r.installing?.state,waiting:r.waiting?.state,active:r.active?.state,keys:await caches.keys()}}"),flush=True)
 deadline=time.monotonic()+90
 while time.monotonic()<deadline:
  status=ev("""async()=>{let r=await navigator.serviceWorker.getRegistration(),k=await caches.keys(),c=await caches.open('yatra-shell-4.6.1');return {seen:window.upgradeSeen57,keys:k,ready:!!await c.match(new URL('performance57.js',location.href)),installing:r.installing?.state,waiting:r.waiting?.state,active:r.active?.state}}""")
  if status['seen'] and status['ready'] and 'yatra-shell-4.6.0' not in status['keys']:break
  page.wait_for_timeout(250)
 else:raise AssertionError((status,traffic[1]))
 print("new controlled",flush=True);after=traffic[1].copy(); print("network reuse",len(after),sum(after.values()),list(after),flush=True)
 page.context.set_offline(True);print('offline reload start',flush=True);page.reload(wait_until='domcontentloaded',timeout=30000);print('offline DOM',ev("()=>({state:typeof state,menu:document.querySelector('#menu small')?.textContent,controller:!!navigator.serviceWorker.controller})"),errors,flush=True)
 page.wait_for_function("typeof state!=='undefined'&&$('menu').querySelector('small').textContent.includes('4.6.1')",polling=100,timeout=30000)
 assert ev('()=>state.cash')==cash
 assert ev("async()=>{let r=await fetch('voices36/te/hello.mp3');return r.ok&&(await r.arrayBuffer()).byteLength>500}")
 print(json.dumps({'oldRequests':len(before),'oldBytes':sum(before.values()),'upgradeRequests':len(after),'upgradeBytes':sum(after.values()),'newFiles':list(after),'savedCash':cash,'offline':True}),flush=True)
 assert len(after)<len(names)*.4,after
 assert not errors,errors
 b.close()
server.shutdown()

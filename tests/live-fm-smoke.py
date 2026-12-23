import os,threading,functools
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=root))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROME','/tmp/chromium'),headless=True,proxy={'server':os.environ['HTTPS_PROXY'],'bypass':'localhost,127.0.0.1'} if os.environ.get('HTTPS_PROXY') else None,args=['--no-sandbox','--enable-unsafe-swiftshader','--single-process','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':1060,'height':510},has_touch=True,ignore_https_errors=True)
 page.set_default_timeout(120000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('requestfailed',lambda r:print('FM network failure:',r.url,r.failure,flush=True) if any(x in r.url for x in ['ekantipur','fastcast4u']) else None)
 page.add_init_script('window.requestAnimationFrame=()=>42')
 page.goto(url,wait_until='domcontentloaded',timeout=120000)
 page.wait_for_function("typeof state!=='undefined'&&typeof draw==='function'",polling=100)
 ev=page.evaluate
 def click(loc):loc.evaluate('(el)=>el.click()')
 def btn(name):return page.get_by_role('button',name=name,exact=True)
 click(page.locator('#go'));click(btn('Find paid work'));click(page.locator('#panel button').first);click(btn('Accept shift'))
 # Browser user gesture to open radio and select a stream. All choices remain visible.
 click(page.locator('#radio13'));assert ev("()=>[...$('tabs14').children].some(x=>x.dataset.page==='fm'&&!x.hidden)")
 assert ev("()=>tab14==='fm'&&[...$('tracks14').querySelectorAll('button')].filter(b=>b.textContent.includes('Radio')||b.textContent.includes('FM')||b.textContent.includes('ACORAB')).length===12")
 print('Live FM tab visible; all 12 stations listed',flush=True)
 # First real stream. Using a genuine click provides user activation.
 button=btn('Radio Kantipur 96.1');button.click()
 try:
  page.wait_for_function("channel13===4&&deck13.currentTime>.35&&!deck13.paused&&status14==='LIVE FM'",polling=100,timeout=30000)
  print('Live Kantipur browser playback clock advanced',ev("()=>({time:deck13.currentTime,ready:deck13.readyState,audio:deck13.currentSrc})"),flush=True)
 except Exception:
  print('Kantipur browser state',ev("()=>({channel:channel13,status:status14,error:deck13.error?.code,time:deck13.currentTime,ready:deck13.readyState})"),flush=True);raise
 # Pause / resume player, then switch to another tested live endpoint.
 click(page.locator('#power13'));assert ev("()=>channel13===0&&deck13.paused")
 btn('Hits FM 91.2').click()
 page.wait_for_function("channel13===5&&deck13.currentTime>.35&&!deck13.paused&&status14==='LIVE FM'",polling=100,timeout=30000)
 print('Hits FM browser playback clock advanced',ev("()=>deck13.currentTime"),flush=True)
 ev("()=>{pause();}");assert ev("()=>deck13.paused&&mode==='pause'")
 print('Pause stops live playback; no game JS errors',errors,flush=True);assert not errors,errors
 b.close()
server.shutdown()

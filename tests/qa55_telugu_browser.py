import os,threading,functools,hashlib
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=Path(os.environ.get('YATRA_WEB','../web452')).resolve()
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=root))
threading.Thread(target=server.serve_forever,daemon=True).start()
URL=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROME','/tmp/chromium'),headless=True,args=['--no-sandbox','--single-process','--no-zygote','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required'])
 page=b.new_page(viewport={'width':1060,'height':510});page.set_default_timeout(120000)
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.add_init_script('window.requestAnimationFrame=()=>42')
 page.goto(URL,wait_until='domcontentloaded');page.wait_for_function("typeof state!=='undefined'&&!!navigator.serviceWorker.controller",polling=100)
 ev=page.evaluate
 def sample(cue,path):
  ev("cue=>{quiet20();demo20(cue)}",cue)
  page.wait_for_function("()=>voiceClip&&voiceClip.readyState>=2&&!voiceClip.paused&&voiceClip.currentTime>.12",timeout=12000,polling=100)
  result=ev("()=>({src:voiceClip.currentSrc,duration:voiceClip.duration})")
  assert result['src'].endswith(path+cue+'.mp3') and result['duration']>.2,result
  print(cue,path,result['duration'],flush=True)
 ev('()=>voiceMenu20(false)')
 print('Voice menu:',page.locator('#panel').inner_text()[:260],flush=True)
 page.locator('#panel button').filter(has_text='Telugu').first.evaluate('(el)=>el.click()')
 assert ev("()=>voiceLang36()")== 'te'
 print('Telugu asset fetch:',ev("async()=>{const r=await fetch('voices36/te/hello.mp3');return [r.status,(await r.arrayBuffer()).byteLength]} H".replace(' H','')),flush=True)
 for cue in ['hello','left','line28_0','board0','chat2','med22']:
  sample(cue,'voices36/te/')
 for lang,path in [('hi','neural40/hf_alpha/'),('en','neural40/bf_emma/'),('ne','nepali/0/')]:
  ev('lang=>chooseVoice36(lang)',lang);sample('left',path)
 ev("()=>{chooseVoice36('te');quiet20();save()}")
 page.context.set_offline(True);page.reload(wait_until='domcontentloaded');page.wait_for_function("()=>voiceLang36()==='te'",polling=100)
 ev("()=>voiceMenu20(false)");sample('board1','voices36/te/');sample('stop2','voices36/te/')
 assert not errors,errors
 print('Four languages played, Telugu selected persisted, offline Telugu clips not previously played work.',flush=True)
 b.close()
server.shutdown()

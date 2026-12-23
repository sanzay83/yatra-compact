from pathlib import Path
from playwright.sync_api import sync_playwright
import os
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROME','/tmp/chromium'),headless=True,args=['--no-sandbox','--enable-unsafe-swiftshader','--single-process','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':1060,'height':510},has_touch=True);page.set_default_timeout(120000)
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.add_init_script('window.requestAnimationFrame=()=>42')
 page.goto(Path('assets/index.html').resolve().as_uri(),wait_until='domcontentloaded');page.wait_for_function("typeof draw==='function'&&typeof eastRoadStart56==='number'",polling=100)
 ev=page.evaluate
 ev("()=>{state.ne=false;state.audio=false;openWorldMenu46()}")
 page.locator('#panel button').filter(has_text='NH34 east · Sanga to Banepa').first.evaluate('(el)=>el.click()')
 assert ev("()=>mode==='drive'&&tr.journey46.stops.at(-1)===first27+619")
 # Set test vehicle on an actual NEW map road, not a fabricated position.
 info=ev("""()=>{const e=roads[eastRoadStart56+3],p=lineSide28(e,e.l*.45,-e.w*.38);
 Object.assign(tr,{x:p[0],s:-p[2],yaw:e.angle+Math.PI,v:0,hand:false,deck29:0,goal:first27+619,waypoint:null});
 tr.journey46.index=tr.journey46.stops.length-1;draw(performance.now()+1000);updateHUD();
 return {road:nearest28(tr.x,-tr.s).e.i,start:eastRoadStart56,goal:stopName(tr.goal),pos:[tr.x,tr.s],f:tr.fines||0};}""")
 assert info['road']>=info['start'] and info['goal']=='Banepa',info
 cdp=page.context.new_cdp_session(page)
 def hold(id,n):
  box=page.locator('#'+id).bounding_box();cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':box['x']+box['width']*.5,'y':box['y']+box['height']*.17,'id':1}]})
  ev("(n)=>{for(let i=0;i<n;i++)tick(1/60);updateHUD()}",n);cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
 hold('gas',120)
 after=ev("()=>({x:tr.x,s:tr.s,v:tr.v,fines:tr.fines||0,road:nearest28(tr.x,-tr.s).e.i})")
 assert after['road']>=info['start'] and after['v']>1 and after['fines']==info['f'],after
 hold('brake',45);assert ev("()=>Math.abs(tr.v)")<after['v']
 ev("()=>{save();pause()}")
 page.reload(wait_until='domcontentloaded')
 page.wait_for_function("typeof state!=='undefined'&&state.trip?.goal===first27+619",polling=100)
 assert ev("()=>state.trip.journey46.stops.at(-1)===first27+619")
 assert not errors,errors
 print('New OSM NH34 actual browser route, touch driving, braking and save reload verified',info,after,flush=True)
 b.close()

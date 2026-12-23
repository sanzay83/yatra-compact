import json,os
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROME','/tmp/chromium'),headless=True,args=['--no-sandbox','--single-process','--no-zygote','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':1060,'height':510},has_touch=True,device_scale_factor=1)
 page.set_default_timeout(120000)
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.add_init_script('window.requestAnimationFrame=()=>42')
 page.goto(Path('assets/index.html').resolve().as_uri(),wait_until='domcontentloaded')
 page.wait_for_function("typeof draw==='function'&&typeof state!=='undefined'",polling=100)
 ev=page.evaluate
 ev("()=>{state.audio=false;state.ne=false;openWorldMenu46()}")
 page.locator('#panel button').filter(has_text='NH34 east · Sanga to Banepa').first.evaluate('(el)=>el.click()')
 ev("()=>{pause();renderMenu31()}")
 page.get_by_role('button',name='Maximum performance · 30 FPS',exact=True).evaluate('(el)=>el.click()')
 info=ev("""()=>{resume();const e=roads[eastRoadStart56+3],p=lineSide28(e,e.l*.45,-e.w*.38);
 Object.assign(tr,{x:p[0],s:-p[2],yaw:e.angle+Math.PI,v:0,hand:false,deck29:0,goal:first27+619,waypoint:null});tr.journey46.index=tr.journey46.stops.length-1;
 window.testT57=performance.now()+1000;for(let i=0;i<12;i++){testT57+=100;draw(testT57)}
 updateHUD();return {width:renderer.domElement.width,height:renderer.domElement.height,active:active28.size,x:tr.x,s:tr.s,f:tr.fines||0,density:state.density}}""")
 assert 435<=info['width']<=640 and info['active']<=9,info
 cdp=page.context.new_cdp_session(page)
 def hold(id,n):
  box=page.locator('#'+id).bounding_box();cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':box['x']+box['width']*.5,'y':box['y']+box['height']*.17,'id':1}]})
  ev("(n)=>{for(let i=0;i<n;i++)tick(1/60);updateHUD()}",n)
  cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
 hold('gas',120);after=ev("()=>({x:tr.x,s:tr.s,v:tr.v,f:tr.fines||0})");assert after['v']>1 and after['f']==info['f']
 hold('brake',45);assert ev("()=>Math.abs(tr.v)")<after['v']
 cockpit=ev("""()=>{cam=1;mirrorTick=rearTime=-1000;const prior=renderMatrix57.passes;
  for(let i=0;i<8;i++){testT57+=200;draw(testT57)}
  return {cab:cab.visible,side:mirrorTick,rear:rearTime,passes:renderMatrix57.passes-prior,target:renderer.getRenderTarget()===null,shadow:sun.castShadow}
 }""")
 assert cockpit['cab'] and cockpit['side']>0 and cockpit['rear']>0 and cockpit['passes']>=9 and cockpit['target'] and not cockpit['shadow'],cockpit
 ev("()=>{save();pause()}")
 page.reload(wait_until='domcontentloaded')
 page.wait_for_function("typeof state!=='undefined'&&state.maxPerf57===true&&state.trip?.goal===first27+619",polling=100)
 assert ev("()=>state.quality===0&&state.eco===1&&state.density===2&&renderer.domElement.width===640")
 assert not errors,errors
 print(json.dumps({'maxMode':info,'touch':after,'cockpit':cockpit,'saveReload':True}),flush=True)
 b.close()

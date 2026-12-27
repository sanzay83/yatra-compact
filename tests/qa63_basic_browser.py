from pathlib import Path
from playwright.sync_api import sync_playwright
import os,json
root=Path(__file__).parent/'assets'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/tmp/chromium',headless=True,args=['--no-sandbox','--enable-unsafe-swiftshader','--single-process','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':950,'height':470},has_touch=True)
 errors=[];page.on('pageerror',lambda e:(errors.append(str(e)),print('PAGE ERROR',e,flush=True)))
 page.add_init_script("window.requestAnimationFrame=()=>42;localStorage.setItem('yatra','career backup sentinel');localStorage.setItem('driverSlot','0');")
 page.goto((root/'index.html').resolve().as_uri(),wait_until='domcontentloaded',timeout=120000)
 ev=page.evaluate
 print(ev("()=>({profile,scale:mapScale31,n:catalogue.length,mode,go:$('go').textContent,care:$('career').hidden,open:$('open8').hidden,backup:localStorage.yatra})"),flush=True)
 assert ev("()=>profile===71&&mapScale31===1&&catalogue.length===27&&$('career').hidden&&$('open8').hidden&&localStorage.yatra==='career backup sentinel'")
 for i in [24,25,26]:
  print('select',i,flush=True)
  ev("i=>choose9(i)",i)
  print(ev("()=>({id:modelID(),top:car().top,acc:car().acc,stop:car().stop,name:modelName(modelID())})"),flush=True)
  assert ev("()=>!!rig16&&Number.isFinite(car().stop)&&car().stop>=10&&state.owned.every(Boolean)")
 ev("()=>{state.audio=false;state.voice=false;state.eco=1;state.adapt=0;$('go').click()}")
 print(ev("()=>({mode,regional:regional61(tr),scale:tr.scale31,free:tr.free,owner:tr.owner,goal:tr.goal})"),flush=True)
 assert ev("()=>mode==='drive'&&!regional61(tr)&&tr.scale31===1&&tr.free&&!tr.owner")
 ev("()=>{state.auto=0;state.gears=0;state.audio=false;state.voice=false;draw(Math.max(2000,performance.now()+1000))}")
 before=ev("()=>({x:tr.x,s:tr.s,v:tr.v})")
 cdp=page.context.new_cdp_session(page)
 def hold(id,n):
  r=page.locator('#'+id).bounding_box()
  cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':r['x']+r['width']/2,'y':r['y']+r['height']*.17,'id':1}]})
  try:
   assert ev("(id)=>keys[id]===true",id)
   ev("(n)=>{for(let i=0;i<n;i++)tick(1/60);updateHUD()}",n)
  finally:cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
 hold('gas',120)
 after=ev("()=>({x:tr.x,s:tr.s,v:tr.v,fines:tr.fines})")
 print('actual touch launch',before,after,flush=True)
 assert ((after['x']-before['x'])**2+(after['s']-before['s'])**2)**.5>1 and after['v']>1 and after['fines']==0
 hold('brake',45)
 assert ev("()=>Math.abs(tr.v)")<after['v']
 print('actual touch brake passed',flush=True)
 ev("()=>{let before=tr.damage;roadUserResult37(tr,'pedestrian',5);if(tr.fines!==0||tr.damage<=before)throw Error('collision result')}")
 print('no fine and retains damage',flush=True)
 ev("()=>{pause();menu();state.trip=null;menu()}")
 assert not errors,errors

 print('BASIC 4.11 browser smoke passed',flush=True)
 b.close()

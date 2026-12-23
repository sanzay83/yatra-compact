from pathlib import Path
from playwright.sync_api import sync_playwright
import os
root=Path('assets').resolve()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROME','/tmp/chromium'),headless=True,args=['--no-sandbox','--enable-unsafe-swiftshader','--single-process','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':1000,'height':500},has_touch=True);page.set_default_timeout(120000)
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.add_init_script('window.requestAnimationFrame=()=>42')
 page.goto((root/'index.html').as_uri(),wait_until='domcontentloaded');page.wait_for_function("typeof state!=='undefined'&&typeof facilityRows56==='function'",polling=100)
 ev=page.evaluate
 ev("()=>{state.audio=false;state.cash=5000;go27(27,155);const l=lots[first27+27];Object.assign(tr,{x:l.x,s:-l.z,v:0,hand:true,damage:0,fuel:40});draw(performance.now()+1000);pause();facilityMenu49()}")
 before=ev("()=>({cash:state.cash,fuel:tr.fuel,clock:tr.clock})")
 print(ev("()=>({loc:facilityLocation49(),rows:facilityRows56(facilityLocation49())})"),before,flush=True)
 assert ev("()=>facilityIdle49()&&facilityRows56(facilityLocation49()).length===3")
 def enter(name,kind,key):
  page.locator('#panel button').filter(has_text=name).first.evaluate('(el)=>el.click()')
  assert ev("(kind)=>mode==='room52'&&room52.facility56===kind&&room52.trip===tr",kind)
  ev("()=>draw(performance.now()+800)")
  ev("""key=>{const d=room52.layout56.desks.find(x=>x.key===key);for(let i=0;i<180&&room52.z>d.z+.1;i++)walkRoom52(room52,.067,1,0,0);for(let i=0;i<120&&Math.abs(room52.x-d.x)>.13;i++)walkRoom52(room52,.067,0,Math.sign(d.x),0);draw(performance.now()+1000)}""",key)
  assert ev("()=>!$('room52use').disabled")
  page.screenshot(path=f'../460-{kind}.png')
  page.locator('#room52use').evaluate('(el)=>el.click()')
  assert ev("()=>mode==='pause'&&room52===null&&state.trip===tr");assert ev("()=>({cash:state.cash,fuel:tr.fuel,clock:tr.clock})")==before,ev("()=>({cash:state.cash,fuel:tr.fuel,clock:tr.clock})")
  print(kind,'desk opened:',page.locator('#panel').inner_text()[:140],flush=True)
 enter('Enter Bus terminal','terminal','tickets');assert 'Dispatch desk' in page.locator('#panel').inner_text()
 ev("()=>facilityMenu49()");enter('Enter Vehicle garage','garage','parts');assert 'Service centre' in page.locator('#panel').inner_text()
 ev("()=>facilityMenu49()");enter('Enter Fuel station shop','fuel','cashier');assert 'Fuel station' in page.locator('#panel').inner_text()
 assert not errors,errors
 print('Actual three distinct interiors, walk controls and real service menus, no unexpected cash or fuel change.',flush=True)
 b.close()

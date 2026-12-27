"""Build reusable texture mip levels and the day/night facade pages using Yatra's own WebGL assets."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,os,re
root=Path(__file__).resolve().parent
out=root/'fast62'
out.mkdir(exist_ok=True)
def read(n):return (root/n).read_text()
def emit(n,data):
 (out/n).write_text(data+'\n')
 print(n,len(data))
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROME','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 page=b.new_page()
 for name in ['three.min','maps18','maps21','maps25','maps28','maps30','walls32','view33']:
  page.add_script_tag(path=root/(name+'.js'))
 page.add_script_tag(content="""const T=THREE,min=Math.min,max=Math.max,shops18={image:new Image()},walls30=[new Image(),new Image()]
 shops18.image.src=atlas18.shops
 walls30[0].src=sources28.red_bricks_04
 walls30[1].src=sources28.worn_plaster_wall
 """)
 source=read('bake-facades62.js').split('function buildLots29(')[0]
 page.add_script_tag(content=source)
 result=page.evaluate("""async()=>{
 await Promise.all([...walls30,...walls32,shops18.image].map(img=>img.decode()))
 const faces=facadeBook29(false)
 const baked={'facades':faces.map.image.toDataURL('image/webp',.95),'windows':faces.emissiveMap.image.toDataURL('image/png')}
 const images={...atlas18,...art21,...sources28,skyline:view33,...baked}
 sources25.forEach((v,i)=>images['truck'+i]=v)
 const preview={}
 for(const [key,src] of Object.entries(images)){
   if(['red_bricks_04','worn_plaster_wall'].includes(key))continue
   const img=new Image();img.src=src;await img.decode()
   const canvas=document.createElement('canvas')
   const w=({skyline:1280,reflect:512,asphalt_02:256,optics:256,facades:384,trees:256,windows:128})[key]||96
   canvas.width=w;canvas.height=Math.max(1,Math.round(w*img.height/img.width))
   const ctx=canvas.getContext('2d')
   ctx.imageSmoothingQuality='high';ctx.drawImage(img,0,0,canvas.width,canvas.height)
   preview[key]=canvas.toDataURL('image/webp',key==='skyline'?.83:.75)
 }
 return {baked,preview}
}""")
 b.close()
def compact(d):return json.dumps(d,separators=(',',':'))
emit('previews.js','const preview62='+compact(result['preview']))
emit('fronts.js','const elevations62='+compact(result['baked']))
surfaces=json.loads(read('realismAtlas51.js').split('=',1)[1].strip().rstrip(';'))
emit('ultra.js','const ultra62='+compact(surfaces.pop('color-ultra.jpg')))
emit('surfaces.js','const finish62='+compact(surfaces))
# The two wall photographs are already baked into the storefronts.
extra=json.loads(read('maps30.js').split('sources28,',1)[1].strip().rstrip(');'))
emit('street.js','const street62='+compact({k:extra[k] for k in ('worn_asphalt','concrete_pavement_02')}))

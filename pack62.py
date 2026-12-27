"""Build the parser-ordered runtime, offline manifest and Android inclusion list from the editable modules."""
import re,hashlib,json,subprocess
from pathlib import Path
root=Path(__file__).resolve().parent
a=web=root; fast=a/'fast62'
src=(root/'browser62.template').read_text()
modules=re.findall(r'<script src="([^"]+)"',src)
def get(n):return (a/n).read_text()
def emit(n,s):
 (fast/n).write_text(s+'\n')
 subprocess.run(['node','--check',fast/n],check=True)
# Fixed bay placement is independent of the driver and selected Valley scale.
lots="""const {abs,min,max,sin,cos,sqrt,PI:pi}=Math,clamp=(v,a,b)=>min(b,max(a,v));
"""+get('network.js').split('lots23()')[0]+get('terrain23.js').split('function lots23(){')[1].split('\n}')[0]+"""
console.log(JSON.stringify(lots.map(l=>[l.x,l.z,l.a])))
"""
xyz=json.loads(subprocess.check_output(['node','-'],input=lots,text=True))
assert len(xyz)==30
def pack(name,contents):
 files=[]
 for n in contents:
  if n in excluded:continue
  text=get(n)
  if n=='network.js':
   text=text.replace('\nlots23()\n','\n'+json.dumps(xyz,separators=(',',':'))+'.forEach(([x,z,a],i)=>Object.assign(lots[i],{x,z,a}))\n')
   text=text.replace('\n[['+str(xyz[0][0]),'\n;[['+str(xyz[0][0]))
  files.append('// '+n+'\n'+text)
 emit(name,'\n;\n'.join(files))
large=['maps18.js','maps21.js','maps25.js','maps28.js','view33.js','engine32.js']
data=['balanced31.js','balancedLots31.js','compact30.js','compactLots30.js','osm28.js','footprints29.js']
excluded=set(large+data+['walls32.js','maps30.js','realismAtlas51.js','three.min.js','elevation28.js'])
modules=[n for n in modules if n not in ('browser.js','web-media.js')]
split=modules.index('mapChoice30.js')+1
first=modules.index('corridor.js')
pack('base.js',['quick62.js']+modules[:first])
mid=modules.index('coach18.js')
pack('town.js',modules[first:mid])
pack('core.js',modules[mid:split])
split2=modules.index('career35.js')
pack('world.js',modules[split:split2])
pack('drive.js',modules[split2:])
# Both compact graphs share the street names but use different vertex indices.
parts=['const localMap62=balanced31?valleyData31:compactData30']
for l in get('osm28.js').splitlines():
 if not l.startswith('const '):continue
 if l.startswith('const streets28='):parts.append(l)
 else:
  key=l.split('=')[0].split()[1]
  assert 'short30?compactData30.'+key+':' in l
  parts.append('const '+key+'=localMap62.'+key)
parts.append('const structures29=balanced31?valleyHouses31:compactHouses30')
emit('local.js','// © OpenStreetMap contributors, ODbL 1.0. See MAP-LICENSE.txt\n'+';\n'.join(parts))
def script(n):return '<script src="'+n+'"></script>'
# Use ordered classic scripts for Android file URLs, including offline WebViews.
prefetch=['fast62/base.js','fast62/town.js','fast62/core.js','fast62/previews.js','fast62/world.js','fast62/drive.js','elevation28.js']
loader=''.join(map(script,['three.min.js','fast62/previews.js','fast62/base.js','fast62/town.js','fast62/core.js']))
loader+="""<script>
if(typeof mapScale31!=='undefined'){
 const chosen62=mapScale31===1?['osm28.js','footprints29.js']:mapScale31===5?['compact30.js','compactLots30.js','fast62/local.js']:['balanced31.js','balancedLots31.js','fast62/local.js']
 document.getElementById('step10').textContent='Loading your roads…'
 for(const localScript62 of chosen62)document.write('<script src="'+localScript62+'"><\\/script>')
}
</script>"""
loader+=script('elevation28.js')+script('fast62/world.js')+script('fast62/drive.js')
for orig,dest in [('browser62.template',web/'index.html')]:
 s=(root/orig).read_text()
 s=s.replace('<link rel="preload" as="script" href="maps18.js">',''.join('<link rel="preload" as="script" href="'+f+'">' for f in prefetch))
 i=s.index(script('three.min.js'));j=s.index(script('game.js'))+len(script('game.js'))
 styles=re.sub('<script src="[^"]*"></script>','',s[i:j])
 assert styles.count('rel="stylesheet"')==6,styles[:120]
 s=s[:i]+styles+loader+s[j:]
 s=s.replace('</style><div id="boot10">',"""#boot10{background:radial-gradient(ellipse at 60% 90%,#1c4e55,transparent 70%),linear-gradient(112deg,#07131d,#0e303d)}
#boot10 b{letter-spacing:-.04em;font-weight:900;color:#fff}
#boot10 b span{color:#ffbf58}
#boot10 p{letter-spacing:.045em;color:#bbd9de;font-size:clamp(12px,3.25vh,17px)}
#boot10 i{width:min(260px,48vw);justify-self:center;height:3px;background:#85babc38;overflow:hidden;border-radius:4px}
#boot10 i:before{content:'';display:block;width:46%;height:100%;background:linear-gradient(90deg,#f6b85600,#ffbf58);animation:pace62 1.4s ease-in-out infinite}
@keyframes pace62{from{transform:translateX(-105%)}to{transform:translateX(226%)}}
@media(prefers-reduced-motion:reduce){#boot10 i:before{animation:none;width:100%}}
</style><div id="boot10" role="status">""").replace('<b>Yatra यात्रा</b>','<b>YATRA <span>यात्रा</span></b><i></i>')
 dest.write_text(s)
keep=set(large+data+['three.min.js','elevation28.js'])
keep.update('fast62/'+n+'.js' for n in ('base','town','core','previews','world','drive','local','surfaces','ultra','fronts','street'))

base=json.loads((web/'pwa-assets.json').read_text())
files=sorted((set(base)-set(modules))|keep)
hashes={}
for n in files:
 path=web/n if n=='index.html' or not (a/n).exists() else a/n
 hashes[n]=hashlib.sha256(path.read_bytes()).hexdigest()
(web/'pwa-assets.json').write_text(json.dumps(files,indent=2)+'\n')
(web/'pwa-hashes57.json').write_text(json.dumps(hashes,separators=(',',':'))+'\n')
before=sum((a/n).stat().st_size for n in modules)
for key,sel in [('3:1',data[:2]+['fast62/local.js']),('5:1',data[2:4]+['fast62/local.js']),('1:1',data[4:])]:
 files=['three.min.js']+prefetch+sel
 print(key,len(files),'initial scripts',sum((a/n).stat().st_size for n in files),'bytes vs',before)

// Dependency-free checks for browser fullscreen states. The native browser
// still decides whether fullscreen and orientation lock are available.
const {test}=require('node:test')
const assert=require('node:assert/strict')
const {readFileSync,existsSync}=require('node:fs')
const {runInNewContext}=require('node:vm')
const {join}=require('node:path')
const root=join(__dirname,'..')
const src=readFileSync(existsSync(join(root,'dist/browser.js'))?join(root,'dist/browser.js'):join(root,'browser.js'),'utf8')
function harness({webkit=false,fail=false,portrait=false}={}){
 const elements=new Map(),windowEvents={},documentEvents={}
 function make(id){
  const el={children:[],dataset:{},listeners:{},attributes:{},hidden:false,textContent:'',
   set id(v){elements.set(v,this)},set innerHTML(v){
    // The script creates only a guide dialog and the inner content of the
    // three buttons. Preserve the parts needed for the tests.
    for(const match of v.matchAll(/id="([^"]+)"/g))make(match[1])
    if(v.includes('webFullIcon')){this.icon=make();this.label=make()}
   },append(...children){this.children.push(...children)},setAttribute(k,v){this.attributes[k]=v},
   querySelector(s){return s==='.webFullIcon'?this.icon:this.label},
   addEventListener(k,f){this.listeners[k]=f},
   click(){return (this.onclick||this.listeners.click)?.({})},
   showModal(){this.open=true},close(){this.open=false}}
  if(id)el.id=id;return el
 }
 for(const id of ['menu','opts','tools','tabs14','dialog'])make(id)
 elements.get('menu').firstElementChild=make()
 const get=id=>elements.get(id)
 const doc={body:make(),documentElement:make(),fullscreenElement:null,webkitFullscreenElement:null,createElement:()=>make(),addEventListener:(k,f)=>documentEvents[k]=f}
 const key=webkit?'webkitFullscreenElement':'fullscreenElement',event=webkit?'webkitfullscreenchange':'fullscreenchange'
 let requests=0,exits=0,locks=0,unlocks=0
 doc.documentElement[webkit?'webkitRequestFullscreen':'requestFullscreen']=async()=>{
  requests++;if(fail)throw Error('blocked')
  doc[key]=doc.documentElement;documentEvents[event]?.()
 }
 doc[webkit?'webkitExitFullscreen':'exitFullscreen']=async()=>{exits++;doc[key]=null;documentEvents[event]?.()}
 const ctx={$:get,document:doc,window:{},screen:{orientation:{lock:async()=>{locks++},unlock:()=>{unlocks++}}},
  matchMedia:()=>({matches:portrait}),addEventListener:(k,f,c)=>windowEvents[k]=f,
  setTimeout:()=>1,clearTimeout:()=>{},mode:'menu'}
 runInNewContext(src,ctx)
 return {get,doc,windowEvents,click:async id=>get(id).click(),counts:()=>({requests,exits,locks,unlocks}),simulateExit(){doc[key]=null;documentEvents[event]()}}
}
const ids=['webFullMenu','webFullDrive','webPortraitFull']
test('Garage enters, driving toolbar exits, all controls and guide synchronized',async()=>{
 const h=harness()
 for(const id of ids)assert.equal(h.get(id).attributes['aria-label'],'Fullscreen')
 await h.click(ids[0])
 assert.equal(h.counts().requests,1)
 for(const id of ids)assert.equal(h.get(id).attributes['aria-pressed'],'true')
 assert.equal(h.get('expandWeb').textContent,'Exit fullscreen')
 await h.click(ids[1])
 assert.equal(h.counts().exits,1)
 for(const id of ids)assert.equal(h.get(id).attributes['aria-pressed'],'false')
})
test('Portrait fullscreen requests landscape, external exit unlocks',async()=>{
 const h=harness({portrait:true})
 await h.click(ids[2]);assert.equal(h.counts().locks,1)
 h.simulateExit()
 assert.equal(h.counts().unlocks,1)
 assert.equal(h.get(ids[0]).dataset.full,'0')
})
test('WebKit prefixed API and keyboard shortcut',async()=>{
 const h=harness({webkit:true})
 let prevented=0
 h.windowEvents.keydown({key:'F',target:{matches:()=>false},preventDefault(){prevented++},stopImmediatePropagation(){}})
 await Promise.resolve();await Promise.resolve()
 assert.equal(prevented,1)
 assert.equal(h.counts().requests,1)
 assert.equal(h.get(ids[0]).dataset.full,'1')
 h.windowEvents.keydown({key:'F',target:{matches:()=>true}})
 assert.equal(h.counts().requests,1)
})
test('Fullscreen rejection gives an accessible hint and allows retry',async()=>{
 const h=harness({fail:true})
 await h.click(ids[0]);assert.equal(h.get('webFullNotice').hidden,false)
 assert.match(h.get('webFullNotice').textContent,/Fullscreen is unavailable/)
 assert.equal(h.get(ids[0]).dataset.full,'0')
 await h.click(ids[0]);assert.equal(h.counts().requests,2)
})

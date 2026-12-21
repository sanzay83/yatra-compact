// Mesh construction, called while assembling each vehicle.
function shell(w,h,b,d,k,c){
 const r=w*.5,lean=[.64,.33,.19][k],nose=-d
 let layers=[[.44,.08,.05],[.55,0,0],[h*.48,0,0],[h*.88,lean,.045],[h-.09,lean+.06,.095],[h,lean+.15,.18]]
 function ring([y,z,shrink]){
 let x=r-shrink,f=nose+z,e=nose+b-shrink
 return [[-x+.16,y,f],[x-.16,y,f],[x,y,f+.19],[x,y,e-.16],[x-.15,y,e],[-x+.15,y,e],[-x,y,e-.16],[-x,y,f+.19]]
 }
 for(let j=0;j<layers.length-1;j++){
 let a=ring(layers[j]),t=ring(layers[j+1])
 for(let i=0;i<8;i++){
 if(j===2&&[0,2,6].includes(i))continue;let v=(i+1)%8
 color.set(j===2&&i<2?0x183440:j===4?0xe3e5df:c)
 for(let p of [a[i],a[v],t[i],a[v],t[v],t[i]])point(...p)
 }}
 let theta=-atan(lean/(.4*h))
 
 for(let a of [-1,1]){
 box(0xb9d6db,a*(r-.15),.68*h,nose+lean*.5-.05,.052,Math.hypot(.4*h,lean),.055,0,0,-theta)
 box(0x141d25,a*w*.185,h*.525,nose+lean*.09-.09,w*.34,.036,.035,a*.084)
 }
 box(0x14212c,0,h*.895,nose+lean-.034,w-.27,.135,.13)
 box(0xf7bb51,0,h-.045,nose+lean-.06,w-.08,.09,.27)
 box(0xeff0e8,0,h-.024,nose+b*.5+lean*.5,w-.32,.055,b-lean-.25)
 for(let a of [-1,1]){
 for(let i=0;i<4;i++)box(0xffb142,a*(r-.17),.73,-d-.04,.06,.025,.025)
 box(0x22333a,a*(r-.1),.59,-d+.3,.135,.11,.66)
 }
}
function runningGear(g,k){
 const {w,h,l}=specs[k],r=w/2,d=l/2,R=k?.48:.365
 g.userData.axles=[]
 for(let z of (k===2?[-2.55,1.87,2.99]:[-l*.31,l*.31])){
 for(let a of [-1,1]){
 let pivot=new T.Group(),hub=new T.Group()
 pivot.position.set(a*(r-.043),R,z);g.add(pivot);pivot.add(hub)
 part(cyl,0x11181c,0,0,0,2*R,.327,2*R,pi/2)
 part(cyl,0x38434b,.169*a,0,0,1.63*R,.024,1.63*R,pi/2)
 part(cyl,0xd7ddd8,.185*a,0,0,1.37*R,.032,1.37*R,pi/2)
 part(cyl,0x394851,.21*a,0,0,.58*R,.057,.58*R,pi/2)
 for(let j=0;j<8;j++){
 let t=j*pi/4
 part(cyl,0x19252a,.209*a,R*.49*cos(t),R*.49*sin(t),R*.192,.025,R*.192,pi/2)
 }
 batch(hub)
 g.userData.axles.push({a,z,pivot,hub,R})
 }}
 if(k===2)return
 const panel=new T.Group(),z=k?-d+1.1:-.5,span=k?1.12:1.28
 panel.position.set(-r-.09,0,z);g.add(panel)
 box(0x101d23,0,1.32,0,.057,1.96,span)
 box(0x3b5e6e,-.04,1.75,0,.036,.91,span-.15)
 box(0x6d909a,-.06,2.04,0,.025,.14,span-.18)
 box(k?0x15767a:0xe1dfcf,-.046,.85,0,.04,.71,span-.1)
 box(0xe5b355,-.07,.98,0,.046,.075,span-.1)
 box(0xd8dccd,-.1,1.16,.38,.09,.066,.25)
 batch(panel)
 box(0x10171a,-r-.068,1.35,z,.02,2.01,span)
 for(let j=0;j<3;j++)box(0xacb8b4,-r-.077,.41+j*.159,z,.035,.056,.95)
 batch(g);g.userData.door={panel,z}
}

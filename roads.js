// A fork rejoins the main road after 270 metres. Select the branch before the split.
function forkBase(s){return Math.floor((s-470)/2450)*2450+650}
function forkWave(s){let d=s-forkBase(s);return d>0&&d<270?28*sin(pi*d/270)**2:0}
function branch(s){return roadKind&&tr?.paths?.[forkBase(s)]?forkWave(s):0}
function pickRoad(alt){
 const f=forkBase(tr.s)
 if(!roadKind||f<tr.s||f-tr.s>180)return
 tr.paths[f]=alt;resetTerrain();save()
}
function dirt(s){
 if(isWorld())return 0
 if(!roadKind||lesson)return 0
 if(branch(s)>3)return 1
 if(roadKind===4&&s%1600>820)return s%1600>1270?2:1
 if(roadKind!==3&&s%3900>3590)return 1
 return 0
}
function grip(s){return [1,.81,wet(s)>.5?.54:.67][dirt(s)]}
function crossing(s){let period=roadKind===3?440:1700;return Math.round((s-320)/period)*period+320}
function red(s){return ((tr.clock+Math.floor(s/127))%22)<9}
function checkpoint(s){return Math.round((s-1070)/3300)*3300+1070}
function works(s){return roadKind&&s%3100>=1820&&s%3100<1910}
function scenery(s,x,y){
 if(lesson)return
 let z=-s,city=roadKind===3
 if(roadKind===4&&!inTunnel(s)&&s%1000>150&&s%1000<460){
 for(let side of [-1,1]){
 let edge=side*3.99
 strip(s,s+2,edge-.105,edge+.105,0xffd679,.04)
 strip(s,s+2,side*4.18,side*5.04,0x776652,.044)
 if(s%10===0){
 box(0xf8e9bd,x+side*4.36,y+.36,z,.21,.73,.25)
 box(0xd25122,x+side*4.36,y+.59,z,.22,.2,.26)
 }
 }
 if(s%1000===160)label(scene,'साँघुरो मोड ↱',3.6,.94,x-5.7,y+2.44,z,'#f7b646','#342219')
 }
 if(city&&s%16===0&&!clean(s)&&!inTunnel(s)){
 for(let side of [-1,1]){
 box(0xb1a79a,x+side*6.36,y+.058,z,2.21,.14,16)
 box(0xd7c7ad,x+side*5.31,y+.14,z,.23,.18,16)
 }
 }
 if(roadKind){
 let wave=forkWave(s),next=forkWave(s+2),dir=branch(s)>0?-1:1
 if(wave||next){
 color.set(dir===1?0xa07c51:0x495259)
 const a=x+dir*wave,b=X(s+2)+dir*next
 for(let [dx,j] of [[-5,0],[5,0],[-5,2],[-5,2],[5,0],[5,2]])point((j?b:a)+dx,height(s+j)-.015,z-j)
 }
 if(s===forkBase(s)-64)label(scene,'सिधा ↑   /   गाउँ ↗',5,1.2,x-6,y+3,z)
 if(s===crossing(s)){
 for(let i=-4;i<=4;i++)strip(s,s+3,i-.29,i+.29,0xe3e3d0,.038)
 box(0x293941,x-5.6,y+2.55,z,.18,5.1,.18)
 box(0x142232,x-5.6,y+4.38,z,.83,1.46,.46)
 for(let a of [-1,1])box(0x434749,x+11*a,y-.13,z,12,.21,7)
 }
 if(s===checkpoint(s)){
 box(0xdee7eb,verge23(s,2)-8.4,y+1.32,z,3.4,2.65,3.2);box(0x1a4766,verge23(s,2)-8.4,y+1.86,z+1.62,2.76,.98,.08)
 label(scene,'ट्राफिक प्रहरी · ३०',4,.86,verge23(s,2)-8.4,y+3,z+1.72,'#1e4674')
 }
 if(works(s)&&s%6===0){
 part(cone,0xe76a21,x-4.6,y+.53,z,.69,1.1,.69);box(0xffeacf,x-4.6,y+.47,z,.42,.13,.42)
 if(s%3100===1860){
 box(0xe19c35,verge23(s,4)-9,y+1,z,3,2,4);box(0x272e37,verge23(s,4)-9,y+2.4,z-1,2.1,1.65,2)
 box(0xf3ac38,verge23(s,4)-9,y+3,z+2,.7,.68,6,0,0,-.6)
 label(scene,'मर्मत · २०',3,.88,x-6,y+2.5,z+37,'#feb53d','#172632')
 }
 }
 }
 if(inTunnel(s))return
 if(s%80===0){
 box(0x394451,x-5.32,y+3.2,z,.14,6.5,.14);box(0x414e54,x-4.07,y+6.43,z,2.69,.13,.2)
 box(0xffe98d,x-3.1,y+6.32,z,.8,.12,.37)
 }
 if(city&&s%16===0&&!clean(s)){
 if((s/16)%3!==0)shop24(s,abs(s/16))
 for(let sign of ((s/16)%3===0?[-1,1]:[1])){
 let h=3+Math.floor(rand()*5),b=verge23(s,6,sign)+sign*12
 box(0x898174,b,y-2.18,z,8.43,4.35,11.3)
 shopWalls18(b,y,z,8,11,h*3,h+sign)
 let kind=abs(s/16+sign*5)%12
 label(scene,facades24[kind],5,.91,b-sign*4.19,y+2.64,z,['#984229','#1a5b50','#243e60'][kind%3],'#ffebc9',-sign*pi/2)
 box([0xb7b1a4,0xcf8262,0xaecac8,0xe6c393][h%4],b,y+h*1.5-1,z,8,h*3+2,11)
 box(0x364754,b,y+h*3+.14,z,8.4,.28,11.45)
 for(let f=0;f<h;f++){
 for(let j=-2;j<=2;j++){
 box((j+f+h)%4===0?0xa8845a:0x25445a,b-sign*4.03,y+f*3+1.55,z+j*1.92,.1,1.64,1.35)
 box(0xe3daca,b-sign*4.15,y+f*3+.71,z+j*1.92,.36,.11,1.65)
 }
 if(f===0)box(0x23665c,b-sign*4.4,y+2.72,z,.98,.24,10,-sign*.12)
 for(let j=-1;j<=1;j++)box(0x294254,b+2.45*j,y+f*3+1.6,z+5.53,1.61,1.54,.11)
 }
 }
 }else if(s%144===0&&s>0&&!clean(s)&&!city&&!((s<6000?(s+300)%300<82:(s+105)%730<136))){
 let b=verge23(s,5)-18
 shopWalls18(b,y,z,7,5.99,5.3,0)
 box(0x994433,b,y+2.6,z,7,5.5,6)
 for(let h of [2.42,5.25])for(let a of [-1,1])box(0x3e2921,b+a*2.1,y+h+.65,z,4.58,.21,7.6,-a*.34)
 for(let j=-1;j<=1;j++){
 box(0x44261e,b+j*2,y+3.9,z+3.11,1.34,1.61,.22)
 for(let i=-1;i<=1;i++)box(0xbc8352,b+j*2+i*.29,y+3.9,z+3.24,.065,1.55,.09)
 }
 }
}
const followers=[0,1,2,0,1].map(k=>({k,m:vehicle(k,false)}))
const bulbs=new T.Group();scene.add(bulbs)
const trafficLight=new T.Mesh(new T.SphereGeometry(.29,10,8),new T.MeshBasicMaterial());scene.add(trafficLight)
const litRoad=new T.PointLight(0xffcd83,0,23);scene.add(litRoad)
const lightBlocks=Array.from({length:7},()=>{
 let g=new T.Group();bulbs.add(g)
 box(0xffefb6,-3.1,6.22,0,.91,.14,.41)
 for(let j=0;j<3;j++)box(0xffc780,-11+2.45*(j-1),4.6,5.61,1.32,1.26,.11)
 let m=batch(g);m.material=new T.MeshBasicMaterial({vertexColors:true});return g
})
const conductor=walkers[2].g.clone(),pedestrian=walkers[1].g.clone();scene.add(conductor,pedestrian)
const hand=new T.Group();conductor.add(hand);hand.position.set(.27,1.28,0)
box(0xb87753,0,-.27,0,.12,.55,.14);box(0xf6d079,0,-.6,0,.26,.16,.03);batch(hand)
function resetCars(){
 followers.forEach((a,i)=>Object.assign(a,{s:tr.s+80+i*33,offset:-2.45,v:7,wait:0,passing:null,stop:tr.s+190+rand()*100}))
}
function cars(dt){
 if(!roadKind||lesson)return
 for(let a of followers){
 if(a.s<tr.s-58||a.s>tr.s+420){a.s=tr.s+244+rand()*90;a.wait=0;a.stop=a.s+100+rand()*165;a.passing=null}
 let limit=[15,11,8][a.k],junction=crossing(a.s),gap=junction-a.s
 const line24=gate24(a,1);limit=min(limit,approach24(line24))
 if(a.k===1&&a.s>=a.stop){a.wait=3+rand()*6;a.stop=a.s+240+rand()*360}
 a.wait=max(0,a.wait-dt)
 let front=followers.find(b=>b!==a&&b.s>a.s&&b.s-a.s<32&&abs(b.offset-a.offset)<2.2)
 if(front&&!a.passing&&a.v>front.v+1&&gap>75&&!traffic.some(b=>b.s>a.s-15&&b.s<a.s+165)&&!followers.some(b=>b.passing))a.passing=front
 if(a.passing&&(a.s>a.passing.s+13||a.passing.s-a.s>56))a.passing=null
 a.offset+=((a.passing?1.45:a.wait?-3.9:-2.5)-a.offset)*dt*2.4
 if(front&&abs(a.offset-front.offset)<2)limit=min(limit,max(0,front.s-a.s-12))
 if(tr.s>a.s&&abs(tr.x-X(tr.s)-a.offset)<2)limit=min(limit,max(0,tr.s-a.s-11))
 a.v+=clamp((a.wait?0:limit)-a.v,-6*dt,2*dt);a.s+=min(line24,a.v*dt);if(line24<.02)a.v=0
 }
}
function rules(old){
 if(!roadKind||lesson)return
 const r=tr,c=crossing(old),p=checkpoint(old)
 if((r.s>=c&&old<c&&red(c))||(r.s>=p&&old<p&&abs(r.v)>8.35)){
 let marker=old<c&&r.s>=c?c:p
 if(!r.free&&r.lastFine!==marker){r.fines+=350;r.lastFine=marker;notice(L('Traffic fine • NPR 350','जरिवाना • रु ३५०'))}
 }
}
function drawRoad(t){
 const active=mode!=='menu'&&!lesson
 const s=active?tr.s:0,c=crossing(s),night=sky.material.uniforms.darkness.value>.35
 bulbs.visible=active&&night;litRoad.intensity=bulbs.visible?100:0
 if(bulbs.visible){
 const n=Math.round(s/80)*80
 litRoad.position.set(X(n)-3,height(n)+6,-n)
 lightBlocks.forEach((g,i)=>{let d=n+(i-2)*80;g.visible=!inTunnel(d);g.position.set(X(d),height(d),-d);g.children[0].geometry.setDrawRange(0,roadKind===3&&!clean(d)?144:36)})
 }
 for(let a of followers){a.m.visible=!!(active&&roadKind&&abs(a.s-s)<215);if(a.m.visible){show24(a);place(a.m,a.s,a.offset)}}
 trafficLight.visible=!!(active&&roadKind&&abs(s-c)<210)
 pedestrian.visible=trafficLight.visible&&red(c)
 if(trafficLight.visible){
 const amber24=(tr.clock+Math.floor(c/127))%22>=19;trafficLight.position.set(X(c)-5.6,height(c)+(red(c)?4.7:amber24?4.38:4.05),-c+.29);trafficLight.material.color.set(red(c)?0xff2815:amber24?0xffbf13:0x35ff80)
 place(pedestrian,c+1,((tr.clock+Math.floor(c/127))%22)*1.34-6)
 for(let j=1;j<=2;j++)pedestrian.children[j].rotation.x=sin(tr.clock*8+j*pi)*.54
 }
 conductor.visible=active&&state.k!==2&&boarding>0
 if(conductor.visible){
 let m=fleet[state.k];conductor.position.copy(m.position).add(new V(-car().w/2-.84,0,m.userData.door.z+.91).applyAxisAngle(new V(0,1,0),tr.yaw))
 conductor.rotation.y=tr.yaw+pi;hand.rotation.x=-1.18+sin(t*.013)*.56
 }
}

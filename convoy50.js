// Optional direct two-player practice convoy. No server, real GPS, chat or career rewards.
let convoyPeer50=null, convoyChannel50=null, convoyGhost50=null, convoyRemote50=null, convoyLast50=0, convoyEpoch50=0;
function convoyScope50(r){
 if(!r||!r.free||!r.network)return null;
 const ids=[r.contract?.origin??r.start19,r.contract?.goal??r.goal].map(v=>Number.isInteger(v)?v:-1);
 return [r.osm28?1:0,r.compact30?1:0,r.scale31??-1,ids.join(':')].join('/');
}
function convoyPacket50(r,t){
 const map=convoyScope50(r);
 if(!map||![r.x,r.s,r.yaw,r.v].every(Number.isFinite))return null;
 return {v:1,map,x:r.x,s:r.s,y:r.yaw,speed:r.v,t};
}
function validConvoy50(p){
 return !!p&&p.v===1&&typeof p.map==='string'&&/^[01]\/[01]\/-?\d{1,2}\/-?\d{1,8}:-?\d{1,8}$/.test(p.map)&&[p.x,p.s,p.y,p.speed,p.t].every(Number.isFinite)&&Math.abs(p.x)<1e6&&Math.abs(p.s)<1e6&&Math.abs(p.y)<100&&Math.abs(p.speed)<100&&p.t>=0;
}
function convoyConnect50(ch){
 convoyChannel50=ch;ch.onopen=()=>convoyStatus50('Connected · same free-drive route required');
 ch.onclose=()=>{convoyRemote50=null;convoyStatus50('Disconnected')};
 ch.onerror=()=>convoyStatus50('Connection interrupted');
 ch.onmessage=e=>{try{if(typeof e.data!=='string'||e.data.length>512)return;const p=JSON.parse(e.data);if(validConvoy50(p))convoyRemote50={...p,received:performance.now()}}catch{}};
}
function convoyStatus50(t){const el=document.getElementById('convoyStatus50');if(el)el.textContent=t}
function convoyClose50(){++convoyEpoch50;try{convoyChannel50?.close();convoyPeer50?.close()}catch{}convoyChannel50=convoyPeer50=convoyRemote50=null;if(convoyGhost50)convoyGhost50.visible=false;convoyStatus50('Not connected')}
function convoyCreate50(){
 convoyClose50();const pc=new RTCPeerConnection({iceServers:[]});convoyPeer50=pc;
 pc.ondatachannel=e=>{if(e.channel.label==='yatra50')convoyConnect50(e.channel);else e.channel.close()};
 pc.onconnectionstatechange=()=>{if(['failed','closed','disconnected'].includes(pc.connectionState))convoyStatus50(pc.connectionState)};
 return pc;
}
function convoyICE50(pc){return new Promise(resolve=>{if(pc.iceGatheringState==='complete')return resolve();const fn=()=>{if(pc.iceGatheringState==='complete'){clearTimeout(timer);pc.removeEventListener('icegatheringstatechange',fn);resolve()}};const timer=setTimeout(()=>{pc.removeEventListener('icegatheringstatechange',fn);resolve()},7000);pc.addEventListener('icegatheringstatechange',fn)})}
async function convoyOffer50(answer=false){
 try{
  const input=document.getElementById('peerText50');if(!input)return;
  let offer;if(answer){offer=JSON.parse(input.value);if(offer.type!=='offer'||typeof offer.sdp!=='string'||offer.sdp.length>65536)throw Error('Invalid offer')}
  const pc=convoyCreate50();const epoch=convoyEpoch50;convoyStatus50('Preparing connection…');
  if(answer){await pc.setRemoteDescription(offer);await pc.setLocalDescription(await pc.createAnswer())}
  else {convoyConnect50(pc.createDataChannel('yatra50',{ordered:false,maxRetransmits:0}));await pc.setLocalDescription(await pc.createOffer())}
  await convoyICE50(pc);if(epoch!==convoyEpoch50)return;
  input.value=JSON.stringify(pc.localDescription);convoyStatus50(answer?'Copy your answer to the host':'Copy your offer to the other player')
 }catch{convoyStatus50('Unable to prepare connection. Check the code and try again.')}
}
async function convoyJoin50(){
 try{const pc=convoyPeer50;const a=JSON.parse(document.getElementById('peerText50').value);if(!pc||a.type!=='answer'||typeof a.sdp!=='string'||a.sdp.length>65536)throw Error();await pc.setRemoteDescription(a);convoyStatus50('Connecting…')}catch{convoyStatus50('Invalid answer or missing host offer')}
}
function convoyMenu50(){
 if(typeof RTCPeerConnection==='undefined')return grid('Live convoy prototype','WebRTC is unavailable in this browser. Offline convoy exchange still works.',[['Back','expansionMenu48()']]);
 grid('Live convoy prototype','Direct two-player experimental connection on the same local network. Both players must use the same mapped free drive. Exchange codes privately; no public server or matchmaking. Codes may contain local-network addressing details. Remote marker does not collide or affect earnings.',[['Create host offer','convoyOffer50()'],['Answer pasted host offer','convoyOffer50(true)'],['Accept pasted answer','convoyJoin50()'],['Disconnect','convoyClose50()'],['Back','expansionMenu48()']]);
 const el=document.createElement('textarea');el.id='peerText50';el.maxLength=70000;el.rows=4;el.placeholder='Paste offer or answer, or copy generated code';el.style.cssText='width:100%;box-sizing:border-box;color:#eee;background:#17232d;resize:vertical';$('panel').insertBefore(el,$('panel').querySelector('button'));
 const status=document.createElement('p');status.id='convoyStatus50';status.textContent=convoyChannel50?.readyState==='open'?'Connected':'Not connected';el.after(status);
}
function convoyFrame50(t){
 if(convoyGhost50)convoyGhost50.visible=false;
 if(mode!=='drive'||typeof tr==='undefined'||!tr?.free||!tr.network||convoyChannel50?.readyState!=='open')return;
 if(t-convoyLast50>150&&convoyChannel50.bufferedAmount<4096){convoyLast50=t;const p=convoyPacket50(tr,t);if(p)try{convoyChannel50.send(JSON.stringify(p))}catch{}}
 const p=convoyRemote50;if(!p||performance.now()-p.received>3000||p.map!==convoyScope50(tr)||Math.hypot(p.x-tr.x,p.s-tr.s)>180)return;
 if(typeof THREE==='undefined'||typeof scene==='undefined')return;
 // Low-cost translucent remote van. Marker not a collision object.
 if(!convoyGhost50){convoyGhost50=new THREE.Mesh(new THREE.BoxGeometry(2.1,2.5,5.1),new THREE.MeshBasicMaterial({color:0x4ddaff,transparent:true,opacity:.5,depthWrite:false}));scene.add(convoyGhost50)}
 const y=rideY28(p.x,-p.s,p.y);if(!Number.isFinite(y))return;
 convoyGhost50.position.set(p.x,y+1.25,-p.s);convoyGhost50.rotation.y=p.y;convoyGhost50.visible=true;
}

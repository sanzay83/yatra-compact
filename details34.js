// Batched fittings use the same body mesh path for drivable and traffic vehicles.
function fittings34(r,s,traffic) {
 const {w,d,f,belt,top,truck,bus,van,accent} = s;
 const rubber = 0x242a2b, steel = 0x737a79, red = 0xaa3228, amber = 0xcf852e;
 for (const side of [-1,1]) {
  const edge = side*(w+.025);
  if (truck) {
   const boxZ = f+2.27;
   box(rubber,side*(w-.23),.64,boxZ,.43,.38,.58);
   box(steel,side*(w-.22),.69,boxZ+.054,.45,.025,.41);
   box(red,side*(w-.13),.41,d+.18,.146,.085,.039);
   if (!traffic) {
    for (const h of [.33,.45,.57]) box(steel,edge,h,boxZ,.055,.035,.38);
    box(rubber,side*(w-.16),.53,d-.15,.34,.42,.039);
   }
  } else if (bus) {
   for (let j=0;j<4;j++) box(j%2?accent:amber,edge,.71,f+1.1+j*(d-f-2.2)/3,.04,.076,.134);
   if (!traffic) for (let j=0;j<5;j++) box(rubber,side*(w*.46),top+.014,.8+j*.118,.37,.022,.035);
  } else if (van) {
   box(steel,edge,belt-.176,.49,.028,.034,1.11);
   box(rubber,edge+side*.016,belt-.152,.49,.028,.022,1.11);
  } else {
   box(amber,side*(w-.152),.63,d+.057,.132,.041,.027);
  }
 }
 mesh16(r.parts,'chrome12');
}

function streetWear34(e) {
 if (state.eco || state.quality<2 || saver31 || e.l<38 || !e.w || e.deck29 || e.bridge) return;
 const factor = (e.i*23%41)/41;
 const side = (e.i%2===0?1:-1);
 const start = 13+(e.l-28)*factor, offset = side*e.w*.59;
 const tones = [0x373838,0x363736,0x393a39,0x3b3b39];
 // Tapered repair bands avoid raised geometry and are purely visual.
 for (let row=0;row<9;row++) {
  const a=start+row*.26,b=a+.24;
  const width=.13+.34*Math.sin((row+1)*Math.PI/10);
  const shift=.07*Math.sin((row+e.i)*1.3);
  ribbon28(e,a,b,offset+shift-width,offset+shift+width,tones[(row+e.i)%tones.length],.082);
 }
}

function fasciaMarks34(c,id,accent,drawPanel) {
 const truck = state.k===2 && heavy17(), bus = state.k===1;
 const ev = [8,13,23].includes(id);
 const labels = truck ? ['AIR','PTO','RET'] : bus ? ['DOOR','AIR','FAN'] : ev ? ['ECO','CHG','FAN'] : ['HAZ','VENT','FOG'];
 // Each starter cab has a different instrument housing below the windscreen.
 if(id===0){
  drawPanel(62,163,408,45,12,'#434847');
  drawPanel(72,171,386,8,3,'#222a2a');
  drawPanel(224,188,88,6,2,'#8b9390');
 }else if(id===1){
  drawPanel(72,164,448,75,8,'#343e40');
  for(let n=0;n<4;n++){
   drawPanel(92+103*n,180,82,36,5,'#192528');
   drawPanel(102+103*n,186,57,4,2,n%2?'#e9b266':'#81c6a8');
  }
 }else if(id===2){
  drawPanel(82,157,412,104,13,'#394046');
  c.save();
  for(let n=0;n<2;n++){
   const x=191+184*n,y=205;
   c.fillStyle='#171f21';c.beginPath();c.arc(x,y,38,0,2*Math.PI);c.fill();
   c.strokeStyle='#dbd4ae';c.lineWidth=2;
   for(let t=0;t<9;t++){const a=(.8+t*.173)*Math.PI;c.beginPath();c.moveTo(x+26*Math.cos(a),y+26*Math.sin(a));c.lineTo(x+32*Math.cos(a),y+32*Math.sin(a));c.stroke()}
   c.fillStyle='#d9d6bd';c.font='bold 10px sans-serif';c.textAlign='center';c.fillText(n?'SECONDARY':'PRIMARY',x,y+14);
   c.strokeStyle='#db8649';c.beginPath();c.moveTo(x,y);c.lineTo(x+19,y-15);c.stroke();
  }
  c.restore();
 }
 const x0=truck?762:bus?698:733,y=truck?230:bus?168:197;
 c.save();
 for(let i=0;i<labels.length;i++){
  const x=x0+i*57;
  drawPanel(x,y,49,25,4,'#1c2325');
  drawPanel(x+3,y+3,43,3,2,accent);
  c.font='600 10px sans-serif';
  c.fillStyle='#e2e9e2';
  c.textAlign='center';
  c.fillText(labels[i],x+24,y+18);
 }
 c.restore();
}

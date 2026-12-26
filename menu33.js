// Primary actions stay tied to the matching contract and vehicle.
const serviceNames33=['स्थानीय माइक्रोबस','लामो दूरीको बस','बजार ढुवानी','टिपर','इन्धन ढुवानी','कन्टेनर ढुवानी','कृषि पिकअप','स्लीपर बस','विद्युतीय नगर बस','विद्यालय सेवा','पार्सल सेवा','ट्याक्सी सेवा','सानो ट्याक्सी','विद्युतीय ट्याक्सी','यात्रु शटल','क्षेत्रीय मिनिबस','जीप सेवा','कृषि ढुवानी','रात्रि बस','निर्माण ढुवानी','बिरामी सेवा','विद्यालय शटल','लामो दूरी ढुवानी','विद्युतीय माइक्रोबस']
function home33(){
 const i=modelID()
 $('menu').querySelector('small').textContent=L('KATHMANDU VALLEY   /   4.8.0','काठमाडौं उपत्यका   /   ४.८.०')
 $('menu').querySelector('h1').innerHTML='YATRA <span>यात्रा</span>'
 $('find33').textContent=L('Valley map','उपत्यका')
 $('transfer33').textContent=L('Import driver','चालक सार्नुहोस्')
 $('roadbook34').textContent=L('Roadbook','यात्रा पुस्तिका')
 $('quick33').textContent=L('Display','डिस्प्ले')
 $('open8').textContent=L('Explore','घुम्नुहोस्')
 $('contracts9').textContent=L('Terminal jobs','डिपोमा काम')
 $('rides21').textContent=L('Taxi','ट्याक्सी')
 $('school').textContent=L('Driving school','तालिम')
 $('job').querySelector('small').textContent=(state.trip?L('IN TRANSIT','यात्रा जारी'):L(role24[i].toUpperCase(),serviceNames33[i]))+'  /  '+car().l+L(' m',' मि')
 if(state.ne&&!state.trip&&!state.free&&!routeOK24(i,state.region||0))$('job').querySelector('p').textContent=serviceNames33[i]+' · '+payload9()
 $('pager').querySelector('button').setAttribute('aria-label',L('Previous vehicle','अघिल्लो सवारी'))
 $('pager').lastElementChild.setAttribute('aria-label',L('Next vehicle','अर्को सवारी'))
}
function map33(){
 if(state.trip)return worldEligible46(state.trip)?openWorldMenu46():busy32()
 grid(L('Valley map','काठमाडौं उपत्यका'),scaleName31()+' · '+(lots.length-first27)+L(' destinations',' गन्तव्य')+' · © OpenStreetMap contributors',[
  [L('Explore Open World Nepal','खुला नेपाल यात्रा'),'openWorldMenu46()'],
  [L('Intercity routes','अन्तरशहरी मार्गहरू'),'dispatch()'],
  [L('Named highway routes','मुख्य राजमार्गहरू'),'corridorMenu44()'],[L('Find a stop','बिसौनी खोज्नुहोस्'),'pick27()'],[L('All Valley routes','उपत्यकाका मार्गहरू'),'valleyMenu27()'],
  [L('Ratna Park → Bhaktapur','रत्नपार्क → भक्तपुर'),'go27(27,155)'],[L('Kalanki → Gwarko','कलंकी → ग्वार्को'),'go27(0,20)'],
  [L('Gongabu → Airport','गोंगबु → विमानस्थल'),'go27(7,15)'],[L('Heritage drives','सम्पदा यात्रा'),'sights28()'],
  [L('Ring Road · 27 stops','चक्रपथ · २७ बिसौनी'),'go27(0,1,true)'],[L('Road crossings','सडक क्रसिङ'),'crossings29()'],[L('Map length','नक्साको दूरी'),'scaleMenu30()'],[L('Map sources & authenticity','नक्सा स्रोत र विवरण'),'credits28()'],
  [L('Back','फर्कनुहोस्'),'return32()']])
}
function display33(){
 const rows=[[L('Battery saver','ब्याट्री बचत'),0,0,0,0],[L('Balanced','सन्तुलित'),1,1,2,1],[L('Detail','उच्च विवरण'),2,2,3,2]]
 grid(L('Display','डिस्प्ले'),L('Choose a preset or adjust individual settings. Frame rates are targets.','विवरण र फ्रेम दर मिलाउनुहोस्।'),[
 ...rows.map(([n,f,d,q,k],i)=>[n+' · '+[30,45,60][f]+' FPS'+(state.visual33===i?' ✓':''),'preset33('+i+')']),
 [L('Graphics & mirrors','ग्राफिक्स र ऐना'),'renderMenu31()'],
  ...(typeof realismMenu51==='function'?[[L('Visual realism','यथार्थ दृश्य'),'realismMenu51()']]:[]),
 [L('Driving feel','सवारीको चाल'),'handling33()'],
 [L('Detailed frame diagnostics','विस्तृत गति सूचक')+' · '+(state.diag58?'ON':'OFF'),"toggleDiag58()"],
 [L('Performance monitor','गति सूचक')+' · '+(state.monitor?'ON':'OFF'),"state.monitor=state.monitor?0:1;save();display33()"],
 [L('Back','फर्कनुहोस्'),'return32()']])
}
function preset33(n){
 if(window.safe11&&n>0)return notice(L('Switch off Compatibility first','पहिले अनुकूलता बन्द गर्नुहोस्'))
 state.visual33=n;state.realism51=n;state.flag19=false;state.eco=+(n===0);state.fps=n;state.range31=n;state.quality=[0,2,3][n];state.texture31=n;state.adapt=1
 quality();save();display33()
}
function handling33(){
 grid(L('Driving feel','सवारीको चाल'),L('Realistic handling shares grip between steering and braking. The driving school keeps its original handling.','मोड र ब्रेक दुवैले टायरको पकड प्रयोग गर्छन्।'),[
  [state.assist33?L('Handling · Classic','चाल · पुरानो'):L('Handling · Realistic','चाल · यथार्थ'),"state.assist33=!state.assist33;save();handling33()"],
  [L('Grip indicator','टायरको पकड')+' · '+(state.meter33?'ON':'OFF'),"state.meter33=!state.meter33;save();handling33()"],
  [L('Steering & tilt','स्टेयरिङ र टिल्ट'),'controlMenu31()'],[L('Back','फर्कनुहोस्'),'return32()']])
}

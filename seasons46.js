// Optional environment seasons inspired by Nepal's seasonal contrasts. Not live weather.
const seasons46=[
 {en:'Classic',ne:'सामान्य',weather:null,leaf:[1,1,1],field:[1,1,1]},
 {en:'Spring',ne:'वसन्त',weather:3,leaf:[1.05,1.15,.88],field:[1.03,1.13,.91]},
 {en:'Monsoon',ne:'मनसुन',weather:4,leaf:[.78,1.08,.83],field:[.82,1.08,.84]},
 {en:'Autumn',ne:'शरद',weather:0,leaf:[1.21,.91,.66],field:[1.18,.93,.72]},
 {en:'Winter',ne:'जाडो',weather:2,leaf:[.94,.86,.79],field:[1.05,.91,.86]}
]
function seasonIndex46(i){return Number.isInteger(i)&&i>=0&&i<seasons46.length?i:0}
function activeSeason46(){return lesson?0:seasonIndex46(state.season46)}
function seasonName46(){const a=seasons46[seasonIndex46(state.season46)];return L(a.en,a.ne)}
function seasonMenu46(){
 grid(L('Seasonal environments','ऋतु अनुसार दृश्य'),L('Season changes foliage, fields and the default weather. You can override precipitation separately. Select Classic for the original visuals.','ऋतुले रुख बिरुवा, खेत र मौसम बदल्छ। मौसम छुट्टै मिलाउन सकिन्छ।'),[
  ...seasons46.map((a,i)=>[L(a.en,a.ne)+(i===seasonIndex46(state.season46)?' ✓':''),'setSeason46('+i+')']),
  [L('Back','फर्कनुहोस्'),'conditions34()']])
}
function setSeason46(i){
 if(!Number.isInteger(i)||i!==seasonIndex46(i))return
 state.season46=i
 if(seasons46[i].weather!=null)state.weather=seasons46[i].weather
 save();seasonMenu46()
}
function winterFog46(i,h,weather){
 if(i!==4||weather!==2)return null
 const hour=((Number.isFinite(h)?h:12)%24+24)%24
 // Valley mist is heavier overnight/dawn and lifts during daylight.
 return .0045+.0095*(.5+.5*Math.cos((hour-6)*Math.PI/12))**2
}
const fieldTint46={value:new T.Vector3(1,1,1)}
let appliedSeason46=-1,appliedWoods46=-1
function seasonFrame46(){
 const i=activeSeason46()
 if(i!==appliedSeason46){
  fieldTint46.value.set(...seasons46[i].field)
  leaves18.color.setRGB(...seasons46[i].leaf)
  appliedSeason46=i
  appliedWoods46=-1
 }
 if(woods19.length!==appliedWoods46){
  for(const tree of woods19)tree.material.color.setRGB(...seasons46[i].leaf)
  appliedWoods46=woods19.length
 }
}

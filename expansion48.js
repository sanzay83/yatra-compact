// Compact entry point for newly added feature groups. Existing menus retained.
function expansionMenu48(){
 const active=mode==='pause'||mode==='drive', rows=[];
 const add=(label,fn)=>{if(typeof window[fn]==='function')rows.push([label,fn+'()'])}
 if(!state.trip&&!active){add(L('Parking academy','पार्किङ अभ्यास'),'parkingMenu48');add(L('Trailer coupling practice','ट्रेलर अभ्यास'),'startTrailer49')}
 add(L('Road conditions & maintenance','सडकको अवस्था'),'roadConditionMenu49')
 add(L('Vehicle dynamics & setup','सवारीको चाल र सेटिङ'),'driveSetup48')
 add('Mode-specific difficulty and traffic','driveModes52')
 if(active){add(L('Cabin comfort and vehicle controls','क्याबिन नियन्त्रण'),'cabinMenu48');add(L('On-site services & assistance','सडक सेवा'),'facilityMenu49')}
 if(!state.trip&&mode==='menu')add(L('Transport business and driver tools','यातायात व्यवसाय'),'businessMenu48')
 add(L('Traffic challans','ट्राफिक जरिवाना'),'challanMenu48')
 add(L('Fuel and charge receipts','इन्धन रसिद'),'stationLedger48')
 if(active&&state.trip?.cargo48)add(L('Cargo manifest','माल विवरण'),'cargoMenu48')
 add(L('Recorded voice and audio options','रेकर्ड गरिएको आवाज'),'voiceMenu20')
 add(L('Convoy exchange · offline','अफलाइन कन्भोय'),'convoyMenu48')
 if(!window.YatraFiles)add('Live convoy · local network prototype','convoyMenu50')
 if(typeof serviceHomeRows50==='function')rows.push(...serviceHomeRows50())
 if(typeof freightPauseRows50==='function')rows.push(...freightPauseRows50())
 if(typeof controlsRows48==='function')rows.push(...controlsRows48())
 rows.push([L('Back','फर्कनुहोस्'),'main35()'])
 grid(L('Yatra 4.4 · Transport Empire','यात्रा ४.४ · व्यवसाय'),L('Extra driving, training, vehicle and career tools. Existing shifts and saves are preserved.','नयाँ सवारी, अभ्यास, करियर र ड्राइभिङ सुविधा।'),rows)
}
function businessMenu48(){
 if(mode!=='menu'||state.trip)return busy32()
 const options=[['Special contracts','specialBoard48'],['Driver statistics','statsMenu48'],['Class assessments','assessment48'],['Used vehicle auctions','auctionList48'],['Vehicle resale','resaleList48'],['Company facilities','facilities48'],['Registration and finance','docsMenu48']]
 grid(L('Career expansion','करियर विस्तार'),L('In-game business, contracts and driver progress.','खेलभित्रको व्यवसाय र चालक प्रगति।'),[...options.filter(([,f])=>typeof window[f]==='function').map(([t,f])=>[t,f+'()']),[L('Back','फर्कनुहोस्'),'expansionMenu48()']])
}

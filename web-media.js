// GitHub Pages has static assets only. The service worker reads small,
 // losslessly bundled voice packs on demand and returns ordinary audio responses.
(function(){
 if(!('serviceWorker' in navigator))return;
 // On first load let the garage finish before the offline installation competes for bandwidth.
 const install=()=>navigator.serviceWorker.register('./media-sw.js',{scope:'./'}).catch(err=>console.warn('Offline voice pack setup unavailable',err));
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});
 else install();
})();

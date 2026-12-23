// GitHub Pages has static assets only. The service worker reads small,
 // losslessly bundled voice packs on demand and returns ordinary audio responses.
(function(){
 if(!('serviceWorker' in navigator))return;
 navigator.serviceWorker.register('./media-sw.js',{scope:'./'}).catch(err=>console.warn('Offline voice pack setup unavailable',err));
})();

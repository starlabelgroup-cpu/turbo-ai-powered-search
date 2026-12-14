// PWA: register service worker + install prompt affordance.
(function(){
  if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').catch(function(){});});}
  var deferred=null;
  window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferred=e;
    if(document.getElementById('pwa-install-btn'))return;
    var b=document.createElement('button');b.id='pwa-install-btn';b.type='button';b.textContent='Install app';
    b.setAttribute('style','position:fixed;right:16px;bottom:16px;z-index:9999;padding:12px 18px;border:0;border-radius:999px;background:#111;color:#fff;font:600 14px system-ui;box-shadow:0 8px 24px rgba(0,0,0,.35);cursor:pointer');
    b.addEventListener('click',function(){if(!deferred)return;deferred.prompt();deferred.userChoice.then(function(){deferred=null;b.remove();});});
    document.body.appendChild(b);
  });
  window.addEventListener('appinstalled',function(){var b=document.getElementById('pwa-install-btn');if(b)b.remove();});
})();

// ARLEA ABADI — GTM loader (tertunda) + base pixel TikTok (langsung).
// Dua bagian:
// 1. Base pixel TikTok — jalan langsung saat file ini dieksekusi (defer,
//    jadi sesudah parse). Template GTM TikTok (resmi, v0.2.03) tidak bisa
//    mengirim PageView dan tidak memuat library TikTok sendiri: template
//    itu butuh objek ttq sudah ada di halaman. Karena itu base pixel
//    dipasang di sini; ttq.page() mengirim PageView TikTok, dan tag GTM
//    "TikTok Pixel - Contact (Klik WA)" memakai ttq yang sama untuk event
//    Contact. Tag GTM "TikTok Pixel - PageView" dihapus karena tidak bisa
//    berfungsi.
// 2. Bootstrap GTM (GTM-NNLCS2ZS) — dimuat tertunda setelah interaksi
//    pertama (pointerdown/keydown/scroll) atau saat browser idle, agar
//    tidak menghambat render awal. Tag GA4, Google Ads, dan Meta diatur
//    di dalam GTM.
try {
  !function (w, d, t) {
    w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};var s=document.createElement("script");s.type="text/javascript",s.async=!0,s.src=r+"?sdkid="+e+"&lib="+t;var f=document.getElementsByTagName("script")[0];f.parentNode.insertBefore(s,f)};
    ttq.load('DB8PACRC77U2O9K0P1G0');
    ttq.page();
  }(window, document, 'ttq');
} catch (_) {}
(function () {
  window.dataLayer = window.dataLayer || [];
  var loaded = false;
  function loadGtm() {
    if (loaded) return;
    loaded = true;
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-NNLCS2ZS';
    var f = document.getElementsByTagName('script')[0];
    f.parentNode.insertBefore(s, f);
  }
  ['pointerdown', 'keydown', 'scroll'].forEach(function (ev) {
    window.addEventListener(ev, loadGtm, { once: true, passive: true });
  });
  if ('requestIdleCallback' in window) {
    requestIdleCallback(loadGtm, { timeout: 2500 });
  } else {
    setTimeout(loadGtm, 1800);
  }
})();

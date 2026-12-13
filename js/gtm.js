// ARLEA ABADI — Google Tag Manager loader (tertunda).
// Memuat container GTM-NNLCS2ZS setelah interaksi pertama pengguna
// (pointerdown/keydown/scroll) atau saat browser idle, agar tidak
// menghambat render awal. Semua tag (Meta, TikTok, Google Ads, GA4)
// diatur di dalam GTM; file ini hanya memuat container-nya.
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

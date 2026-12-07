// ARLEA ABADI — telemetri klik WhatsApp.
// Mengirim Contact (TikTok/Meta) + conversion Google Ads di setiap klik wa.me.
// Pixel dimuat tertunda (pixels.js) dan gtag async, jadi kanal yang belum siap
// diantre dan dicoba ulang sampai 10 detik. Halaman tetap terbuka sesudah klik
// (semua tautan wa.me memakai target="_blank"), jadi antrean sempat terkirim.
document.addEventListener('click', function (e) {
  var a = e.target.closest ? e.target.closest('a[href*="wa.me"]') : null;
  if (!a) return;
  var pending = { ttq: false, fbq: false, gtag: false };
  function fireTtq() { try { if (window.ttq) { ttq.track('Contact'); return true; } } catch (_) {} return false; }
  function fireFbq() { try { if (window.fbq) { fbq('track', 'Contact'); return true; } } catch (_) {} return false; }
  function fireGtag() { try { if (typeof gtag === 'function') { gtag('event', 'conversion', { 'send_to': 'AW-18510197602/Fj_iCPOcqZsdEOLmrPpE', 'value': 1.0, 'currency': 'IDR' }); return true; } } catch (_) {} return false; }
  if (!fireTtq()) pending.ttq = true;
  if (!fireFbq()) pending.fbq = true;
  if (!fireGtag()) pending.gtag = true;
  if (!pending.ttq && !pending.fbq && !pending.gtag) return;
  var tries = 0;
  var timer = setInterval(function () {
    tries++;
    if (pending.ttq && fireTtq()) pending.ttq = false;
    if (pending.fbq && fireFbq()) pending.fbq = false;
    if (pending.gtag && fireGtag()) pending.gtag = false;
    if ((!pending.ttq && !pending.fbq && !pending.gtag) || tries >= 40) clearInterval(timer);
  }, 250);
});

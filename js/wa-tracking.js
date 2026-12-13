// ARLEA ABADI — telemetri klik WhatsApp via Google Tag Manager.
// Setiap klik tautan wa.me hanya push event ke dataLayer; tag
// (Meta Contact, TikTok Contact, konversi Google Ads, event GA4)
// dipicu di GTM oleh pemicu Custom Event "whatsapp_click".
// dataLayer mengantre event sampai container GTM dimuat, jadi tidak
// perlu logika retry. Halaman tetap terbuka sesudah klik (semua
// tautan wa.me memakai target="_blank"), jadi event sempat terkirim.
window.dataLayer = window.dataLayer || [];
document.addEventListener('click', function (e) {
  var a = e.target.closest ? e.target.closest('a[href*="wa.me"]') : null;
  if (!a) return;
  window.dataLayer.push({ event: 'whatsapp_click' });
});

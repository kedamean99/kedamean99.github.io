document.addEventListener('click', function (e) {
        var a = e.target.closest ? e.target.closest('a[href*="wa.me"]') : null;
        if (a) { try { if (window.ttq) ttq.track('Contact'); } catch (_) {} try { if (window.fbq) fbq('track','Contact'); } catch (_) {} try { if (typeof gtag === 'function') gtag('event', 'conversion', { 'send_to': 'AW-18510197602/Fj_iCPOcqZsdEOLmrPpE', 'value': 1.0, 'currency': 'IDR' }); } catch (_) {} }
      });

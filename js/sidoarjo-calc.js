        (function() {
          const tipeEl = document.getElementById('calc-tipe');
          const aksesEl = document.getElementById('calc-akses');
          const titleEl = document.getElementById('calc-est-title');
          const descEl = document.getElementById('calc-est-desc');
          if (!tipeEl || !aksesEl || !titleEl || !descEl) return;

          function update() {
            const tipe = tipeEl.value;
            const akses = aksesEl.value;
            let title = 'Rekomendasi: Tangki Vakum Standar (3.000 Liter)';
            let selangText = 'Standar (&lt;20m)';

            if (tipe === 'rumah_besar') {
              title = 'Rekomendasi: Tangki Vakum Kapasitas Penuh (3.000–4.000L)';
            } else if (tipe === 'ruko') {
              title = 'Rekomendasi: Layanan Kombinasi Kuras Tinja & Grease Trap (3.000L)';
            } else if (tipe === 'industri') {
              title = 'Rekomendasi: Armada Truk Tangki Besar (4.000–5.000L)';
            }

            if (akses === 'gang') {
              selangText = 'Panjang 25–50 meter (Truk parkir rapi di mulut gang)';
            } else if (akses === 'dalam') {
              selangText = 'Ekstra Panjang s.d 100 meter (Tanpa biaya bongkar)';
            }

            titleEl.textContent = title;
            descEl.innerHTML = 'Kebutuhan Selang: <strong class="text-navy">' + selangText + '</strong> • Skema: <strong class="text-[#087A48]">Tarif Borongan Bersih Tuntas</strong>';
          }

          tipeEl.addEventListener('change', update);
          aksesEl.addEventListener('change', update);
        })();

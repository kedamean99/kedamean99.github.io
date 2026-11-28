        (function() {
          var zonaEl = document.getElementById("calc-zona");
          var propEl = document.getElementById("calc-properti");
          var posText = document.getElementById("calc-pos-text");
          var detailText = document.getElementById("calc-detail-text");
          var waBtn = document.getElementById("calc-wa-btn");

          var zonaData = {
            metropolitan: {
              name: "Pos Siaga Surabaya, Sidoarjo, Gresik & Mojokerto",
              hub: "Zona Metropolitan & Industri",
              waText: "Halo ARLEA ABADI, saya butuh layanan sedot WC di Zona Metropolitan & Industri Jawa Timur."
            },
            malang: {
              name: "Pos Siaga Malang Raya, Pasuruan & Tapal Kuda",
              hub: "Zona Malang Raya & Tapal Kuda",
              waText: "Halo ARLEA ABADI, saya butuh layanan sedot WC di Zona Malang Raya & Tapal Kuda Jawa Timur."
            },
            mataraman: {
              name: "Pos Siaga Koridor Mataraman & Perbatasan Barat",
              hub: "Zona Mataraman & Barat",
              waText: "Halo ARLEA ABADI, saya butuh layanan sedot WC di Zona Mataraman & Barat Jawa Timur."
            },
            madura: {
              name: "Pos Siaga Pulau Madura (Bangkalan s.d. Sumenep)",
              hub: "Zona Pulau Madura",
              waText: "Halo ARLEA ABADI, saya butuh layanan sedot WC di Zona Pulau Madura Jawa Timur."
            }
          };

          function updateCalc() {
            if (!zonaEl || !propEl || !posText || !detailText || !waBtn) return;
            var z = zonaData[zonaEl.value] || zonaData.metropolitan;
            var p = propEl.value;

            posText.textContent = "Pos Terdekat: " + z.name;
            var selang = "50–100 Meter";
            if (p === "gang") {
              selang = "Hingga 100 Meter (Truk parkir aman di jalan utama, selang masuk gang)";
            } else if (p === "industri") {
              selang = "Standar Kawasan Industri (Dilengkapi Manifes & Surat Jalan IPLT)";
            } else if (p === "komunal") {
              selang = "Kapasitas Ekstra (Pengurasan tuntas tangki komunal sampai dasar)";
            }

            detailText.innerHTML = "Estimasi Tiba: <strong class=\"text-navy\">30–60 Menit</strong> • Selang: <strong class=\"text-navy\">" + selang + "</strong>";
            var customWa = "https://wa.me/6282338345489?text=" + encodeURIComponent(z.waText + " (Lokasi: " + propEl.options[propEl.selectedIndex].text + ")");
            waBtn.setAttribute("href", customWa);
          }

          if (zonaEl && propEl) {
            zonaEl.addEventListener("change", updateCalc);
            propEl.addEventListener("change", updateCalc);
          }
        })();

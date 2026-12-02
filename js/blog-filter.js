
document.addEventListener('DOMContentLoaded', function () {
  var input = document.getElementById('cari-artikel');
  var kosong = document.getElementById('cari-kosong');
  var cards = document.querySelectorAll('article');
  var kategori = 'semua';
  function terapkan() {
    var q = input ? input.value.trim().toLowerCase() : '';
    var visible = 0;
    cards.forEach(function (c) {
      var cocokKategori = kategori === 'semua' || c.getAttribute('data-kategori') === kategori;
      var cocokTeks = !q || c.textContent.toLowerCase().indexOf(q) !== -1;
      var tampil = cocokKategori && cocokTeks;
      c.style.display = tampil ? '' : 'none';
      if (tampil) visible++;
    });
    if (kosong) kosong.style.display = visible === 0 ? 'block' : 'none';
  }
  if (input) input.addEventListener('input', terapkan);
  function segarkanTombol() {
    document.querySelectorAll('[data-filter-kategori]').forEach(function (b) {
      var aktif = b.getAttribute('data-filter-kategori') === kategori;
      b.style.background = aktif ? '#0B4F8A' : '#ffffff';
      b.style.color = aktif ? '#ffffff' : '#0B4F8A';
      b.style.borderColor = aktif ? '#0B4F8A' : '#D7E0EA';
      b.setAttribute('aria-pressed', aktif ? 'true' : 'false');
    });
  }
  document.querySelectorAll('[data-filter-kategori]').forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.getAttribute('data-filter-kategori');
      kategori = kategori === k ? 'semua' : k;
      segarkanTombol();
      terapkan();
    });
  });
  segarkanTombol();
});

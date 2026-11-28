function setupCompareCarousel() {
    const carousel = document.getElementById('perbandingan-carousel');
    const dotButtons = document.querySelectorAll('#perbandingan-dots button');
    if (!carousel) return;

    dotButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const index = Number(btn.getAttribute('data-index'));
        const cards = carousel.querySelectorAll('.perbandingan-card');
        if (cards[index]) {
          cards[index].scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
        }
      });
    });

    const updateActiveDot = () => {
      const cards = carousel.querySelectorAll('.perbandingan-card');
      const containerLeft = carousel.getBoundingClientRect().left;

      let closestIdx = 0;
      let minDistance = Infinity;

      cards.forEach((card, idx) => {
        const cardLeft = card.getBoundingClientRect().left;
        const dist = Math.abs(cardLeft - containerLeft);
        if (dist < minDistance) {
          minDistance = dist;
          closestIdx = idx;
        }
      });

      dotButtons.forEach((btn, idx) => {
        const dot = btn.querySelector('.compare-dot');
        if (!dot) return;
        if (idx === closestIdx) {
          dot.classList.add('w-6', 'bg-cyan');
          dot.classList.remove('w-2', 'bg-slate-300');
        } else {
          dot.classList.remove('w-6', 'bg-cyan');
          dot.classList.add('w-2', 'bg-slate-300');
        }
      });
    };

    carousel.addEventListener('scroll', updateActiveDot, { passive: true });
    updateActiveDot();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupCompareCarousel);
  } else {
    setupCompareCarousel();
  }
  document.addEventListener('astro:page-load', setupCompareCarousel);

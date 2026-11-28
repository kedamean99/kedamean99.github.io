function setupGlobalFaq() {
        document.querySelectorAll('.faq-item').forEach(function(item) {
          var button = item.querySelector('.faq-question');
          var answer = item.querySelector('.faq-answer');
          var icon = item.querySelector('.faq-icon');
          if (!button || !answer || !icon) return;
          if (button.dataset.faqInitialized) return;
          button.dataset.faqInitialized = 'true';

          button.addEventListener('click', function() {
            var isExpanded = button.getAttribute('aria-expanded') === 'true';
            if (isExpanded) {
              button.setAttribute('aria-expanded', 'false');
              answer.classList.add('hidden');
              answer.classList.remove('block');
              icon.classList.remove('rotate-45', 'bg-amber-100', 'text-amber-700');
              icon.classList.add('bg-navy-light', 'text-navy');
              item.classList.remove('active');
            } else {
              button.setAttribute('aria-expanded', 'true');
              answer.classList.remove('hidden');
              answer.classList.add('block');
              icon.classList.add('rotate-45', 'bg-amber-100', 'text-amber-700');
              icon.classList.remove('bg-navy-light', 'text-navy');
              item.classList.add('active');
            }
          });
        });
      }

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', setupGlobalFaq);
      } else {
        setupGlobalFaq();
      }

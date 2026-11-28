function setupRegionCarousel() {
    var buttons = document.querySelectorAll("#region-filter-buttons .region-btn");
    var container = document.getElementById("regions-container");
    if (!buttons.length || !container) return;

    var cards = container.querySelectorAll(".region-card");
    var dots = document.querySelectorAll("#region-dots-indicator .region-dot");

    function setActiveButton(targetId) {
      var activeIndex = 0;
      buttons.forEach(function(b, idx) {
        var isTarget = b.getAttribute("data-target") === targetId;
        if (isTarget) {
          b.classList.add("active");
          b.setAttribute("aria-selected", "true");
          activeIndex = idx;
        } else {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        }
      });

      if (dots.length) {
        dots.forEach(function(dot, idx) {
          if (idx === activeIndex) {
            dot.className = "region-dot inline-block w-2.5 h-2.5 rounded-full bg-cyan transition-all duration-200";
          } else {
            dot.className = "region-dot inline-block w-1.5 h-1.5 rounded-full bg-gray-300 transition-all duration-200";
          }
        });
      }
    }

    buttons.forEach(function(btn) {
      btn.addEventListener("click", function() {
        var target = btn.getAttribute("data-target");
        var targetCard = container.querySelector('[data-region="' + target + '"]');
        if (targetCard) {
          var scrollTarget = targetCard.getBoundingClientRect().left - container.getBoundingClientRect().left + container.scrollLeft;
          container.scrollTo({
            left: scrollTarget,
            behavior: "smooth"
          });
          setActiveButton(target);
        }
      });
    });

    var updateActiveTabOnScroll = function() {
      var containerLeft = container.getBoundingClientRect().left;
      var closestTarget = "jatim";
      var minDistance = Infinity;

      cards.forEach(function(card) {
        var cardLeft = card.getBoundingClientRect().left;
        var dist = Math.abs(cardLeft - containerLeft);
        if (dist < minDistance) {
          minDistance = dist;
          closestTarget = card.getAttribute("data-region");
        }
      });

      if (closestTarget) {
        setActiveButton(closestTarget);
      }
    };

    container.addEventListener("scroll", updateActiveTabOnScroll, { passive: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupRegionCarousel);
  } else {
    setupRegionCarousel();
  }
  document.addEventListener("astro:page-load", setupRegionCarousel);

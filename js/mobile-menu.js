function setupMobileMenu() {
    const toggleBtn = document.getElementById("mobile-nav-toggle");
    const menu = document.getElementById("mobile-nav-menu");
    const hamburgerIcon = document.getElementById("hamburger-icon");
    const closeIcon = document.getElementById("close-icon");
    const links = document.querySelectorAll(".mobile-nav-link");

    if (!toggleBtn || !menu || !hamburgerIcon || !closeIcon) return;

    function closeMenu(restoreFocus = false) {
      menu.classList.add("hidden");
      toggleBtn.setAttribute("aria-expanded", "false");
      toggleBtn.setAttribute("aria-label", "Buka menu navigasi");
      hamburgerIcon.classList.remove("hidden");
      closeIcon.classList.add("hidden");
      if (restoreFocus) toggleBtn.focus();
    }

    function toggleMenu() {
      const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
      if (isExpanded) {
        closeMenu(false);
      } else {
        menu.classList.remove("hidden");
        toggleBtn.setAttribute("aria-expanded", "true");
        toggleBtn.setAttribute("aria-label", "Tutup menu navigasi");
        hamburgerIcon.classList.add("hidden");
        closeIcon.classList.remove("hidden");
      }
    }

    toggleBtn.addEventListener("click", toggleMenu);

    links.forEach((link) => {
      link.addEventListener("click", () => closeMenu(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && toggleBtn.getAttribute("aria-expanded") === "true") {
        closeMenu(true);
      }
    });
  }

  setupMobileMenu();

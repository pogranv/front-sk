(function () {
  const TABLET_BREAKPOINT = 1023;
  const OVERLAP_GAP = 8;

  const header = document.querySelector(".header");
  const headerInner = document.querySelector(".header__inner");
  const burger = document.querySelector(".header__burger");
  const nav = document.querySelector(".header__nav");
  const overlay = document.querySelector(".header__overlay");
  const button = document.querySelector(".header__button");
  const list = document.querySelector(".header__list");
  const faqLink = document.querySelector(".header__list li:last-child .header__link");

  if (!header || !burger || !nav || !overlay || !button || !list) {
    return;
  }

  function setMenuOpen(isOpen) {
    burger.setAttribute("aria-expanded", String(isOpen));
    nav.classList.toggle("header__nav_open", isOpen);
    overlay.classList.toggle("header__overlay_visible", isOpen);
    document.body.style.overflow = isOpen ? "hidden" : "";
  }

  function toggleMenu() {
    const isOpen = burger.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen);
  }

  function navFits() {
    return list.scrollWidth <= nav.clientWidth + 1;
  }

  function buttonOverlapsFaq() {
    if (!faqLink || button.classList.contains("header__button_hidden")) {
      return false;
    }

    const buttonRect = button.getBoundingClientRect();
    const faqRect = faqLink.getBoundingClientRect();

    return buttonRect.left < faqRect.right + OVERLAP_GAP;
  }

  function updateHeaderLayout() {
    if (window.innerWidth <= TABLET_BREAKPOINT) {
      header.classList.remove("header_compact");
      button.classList.remove("header__button_hidden");
      return;
    }

    const wasCompact = header.classList.contains("header_compact");

    header.classList.remove("header_compact");
    button.classList.remove("header__button_hidden");

    if (headerInner) {
      void headerInner.offsetHeight;
    }

    if (!navFits() || buttonOverlapsFaq()) {
      button.classList.add("header__button_hidden");

      if (headerInner) {
        void headerInner.offsetHeight;
      }

      if (!navFits()) {
        button.classList.remove("header__button_hidden");
        header.classList.add("header_compact");
      }
    }

    if (!header.classList.contains("header_compact")) {
      setMenuOpen(false);
    } else if (wasCompact !== header.classList.contains("header_compact")) {
      setMenuOpen(false);
    }
  }

  function debounce(fn, delay) {
    let timeoutId;

    return function debounced(...args) {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => fn.apply(this, args), delay);
    };
  }

  const debouncedUpdateHeaderLayout = debounce(updateHeaderLayout, 100);

  burger.addEventListener("click", toggleMenu);
  overlay.addEventListener("click", () => setMenuOpen(false));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenuOpen(false);
    }
  });

  window.addEventListener("resize", () => {
    debouncedUpdateHeaderLayout();

    if (window.innerWidth > TABLET_BREAKPOINT && !header.classList.contains("header_compact")) {
      setMenuOpen(false);
    }
  });

  if (headerInner && "ResizeObserver" in window) {
    const resizeObserver = new ResizeObserver(() => {
      debouncedUpdateHeaderLayout();
    });

    resizeObserver.observe(headerInner);
  }

  updateHeaderLayout();
})();

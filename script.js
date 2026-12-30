document.addEventListener("DOMContentLoaded", () => {
  // Set current year in footer
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Dark / Light mode toggle with localStorage + system preference fallback
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const savedTheme = localStorage.getItem("roba-theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;

  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    themeIcon.innerHTML = theme === "dark" ? "&#9728;" : "&#9790;";
    themeToggle.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  };

  applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

  themeToggle.addEventListener("click", () => {
    const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    localStorage.setItem("roba-theme", nextTheme);
    applyTheme(nextTheme);
  });

  // Mobile navigation toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const links = document.querySelectorAll(".nav-link");

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  links.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Active nav link highlight on scroll
  const sections = document.querySelectorAll("main section[id]");
  const updateActiveNav = () => {
    const scrollY = window.scrollY + 120;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute("id");
      const matchingLink = document.querySelector(`.nav-link[href="#${id}"]`);
      if (matchingLink) {
        if (scrollY >= top && scrollY < top + height) {
          links.forEach((l) => l.classList.remove("active"));
          matchingLink.classList.add("active");
        }
      }
    });
  };
  window.addEventListener("scroll", updateActiveNav);

  // Portfolio category filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const portfolioItems = Array.from(document.querySelectorAll(".portfolio-item"));
  const portfolioCategories = ["logos", "posters"];
  const initialVisibleCount = 10;
  const pageSize = 8;
  const visibleCounts = { logos: initialVisibleCount, posters: initialVisibleCount };
  const categorySections = Object.fromEntries(
    portfolioCategories.map((category) => [
      category,
      document.getElementById(category)
    ])
  );
  const categoryItems = Object.fromEntries(
    portfolioCategories.map((category) => [
      category,
      portfolioItems.filter((item) => item.dataset.category === category)
    ])
  );

  const updateCategory = (category) => {
    const items = categoryItems[category];
    items.forEach((item, index) => {
      item.classList.toggle("hidden", index >= visibleCounts[category]);
    });

    document.querySelectorAll(`.portfolio-page-btn[data-category="${category}"]`).forEach((button) => {
      const shouldHide = button.dataset.action === "less"
        ? visibleCounts[category] <= initialVisibleCount
        : visibleCounts[category] >= items.length;
      button.hidden = shouldHide;
    });
  };

  const setPortfolioFilter = (filter) => {
    filterButtons.forEach((button) => {
      const isActive = button.dataset.filter === filter;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-selected", String(isActive));
    });

    portfolioCategories.forEach((category) => {
      categorySections[category].classList.toggle("hidden", filter !== "all" && filter !== category);
    });
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setPortfolioFilter(btn.dataset.filter);
    });
  });

  links.forEach((link) => {
    if (link.dataset.filter) {
      link.addEventListener("click", () => setPortfolioFilter(link.dataset.filter));
    }
  });

  document.querySelectorAll(".portfolio-page-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const category = button.dataset.category;
      const direction = button.dataset.action === "more" ? 1 : -1;
      visibleCounts[category] = Math.max(
        initialVisibleCount,
        Math.min(categoryItems[category].length, visibleCounts[category] + direction * pageSize)
      );
      updateCategory(category);
    });
  });

  portfolioCategories.forEach(updateCategory);

  // Lightbox viewer
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  let visibleItems = [];
  let currentIndex = 0;

  const openLightbox = (item) => {
    visibleItems = portfolioItems.filter((el) =>
      !el.classList.contains("hidden") && !el.closest(".portfolio-category").classList.contains("hidden")
    );
    currentIndex = visibleItems.indexOf(item);
    const img = item.querySelector("img");
    lightboxImg.src = img.src;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  const showImage = (step) => {
    if (!visibleItems.length) return;
    currentIndex = (currentIndex + step + visibleItems.length) % visibleItems.length;
    lightboxImg.src = visibleItems[currentIndex].querySelector("img").src;
  };

  portfolioItems.forEach((item) => {
    item.addEventListener("click", () => openLightbox(item));
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", () => showImage(-1));
  lightboxNext.addEventListener("click", () => showImage(1));

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showImage(-1);
    if (e.key === "ArrowRight") showImage(1);
  });
});

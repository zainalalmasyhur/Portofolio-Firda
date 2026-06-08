export const bindNavigation = () => {
  const navLinks = document.querySelectorAll(".site-nav a");
  const header = document.querySelector(".site-header");
  const themeToggle = document.querySelector(".theme-toggle");
  const navToggle = document.querySelector(".nav-toggle");
  const revealItems = document.querySelectorAll(".reveal");
  const sections = [...navLinks]
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const setActiveLink = () => {
    const current = sections.findLast((section) => section.getBoundingClientRect().top <= 150);

    navLinks.forEach((link) => {
      link.classList.toggle("active", current && link.getAttribute("href") === `#${current.id}`);
    });

    header?.classList.toggle("scrolled", window.scrollY > 28);
    document.body.classList.toggle("show-floating", window.scrollY > 420);
  };

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  revealItems.forEach((item) => revealObserver.observe(item));

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      document.querySelector(link.getAttribute("href"))?.scrollIntoView({ behavior: "smooth" });
      header?.classList.remove("nav-open");
      navToggle?.setAttribute("aria-expanded", "false");
      navToggle?.setAttribute("aria-label", "Open navigation menu");
    });
  });

  navToggle?.addEventListener("click", () => {
    const isOpen = header?.classList.toggle("nav-open") ?? false;
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });

  themeToggle?.addEventListener("click", () => {
    const isRegulatory = document.body.classList.toggle("theme-regulatory");
    themeToggle.setAttribute("aria-pressed", String(isRegulatory));
    themeToggle.setAttribute(
      "aria-label",
      isRegulatory ? "Switch to botanical clinical theme" : "Switch to dark pharmacist theme"
    );
  });

  window.addEventListener("scroll", setActiveLink, { passive: true });
  setActiveLink();
};

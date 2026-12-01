(function () {
  "use strict";

  const header = document.getElementById("header");
  const burger = document.getElementById("burger");
  const navMenu = document.getElementById("navMenu");
  const themeToggle = document.getElementById("themeToggle");

  window.addEventListener("scroll", function () {
    header.classList.toggle("scrolled", window.scrollY > 20);
  }, { passive: true });

  burger.addEventListener("click", function () {
    burger.classList.toggle("open");
    navMenu.classList.toggle("open");
  });

  navMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      burger.classList.remove("open");
      navMenu.classList.remove("open");
    });
  });

  themeToggle.addEventListener("click", function () {
    const root = document.documentElement;
    const isLight = root.getAttribute("data-theme") === "light";
    root.setAttribute("data-theme", isLight ? "dark" : "light");
    themeToggle.textContent = isLight ? "🌙" : "☀️";
    try {
      localStorage.setItem("theme", isLight ? "dark" : "light");
    } catch (e) {
      /* stockage indisponible : on ignore */
    }
  });

  try {
    if (localStorage.getItem("theme") === "light") {
      document.documentElement.setAttribute("data-theme", "light");
      themeToggle.textContent = "☀️";
    }
  } catch (e) {
    /* stockage indisponible : on ignore */
  }

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll(".reveal").forEach(function (el) {
    observer.observe(el);
  });
})();

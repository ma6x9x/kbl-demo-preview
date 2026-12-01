(function () {
  const header = document.querySelector(".header");
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;

  const firstLink = nav.querySelector("a");

  function setOpen(open) {
    document.body.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.textContent = open ? "Close" : "Menu";
    if (open) {
      firstLink && firstLink.focus();
    } else {
      toggle.focus();
    }
  }

  toggle.addEventListener("click", function () {
    setOpen(!document.body.classList.contains("nav-open"));
  });

  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) setOpen(false);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && document.body.classList.contains("nav-open")) {
      setOpen(false);
    }
  });

  // Highlight service picker on scroll
  const picks = document.querySelectorAll(".picker a[href^='#']");
  const blocks = [];
  picks.forEach(function (a) {
    const id = a.getAttribute("href").slice(1);
    const el = document.getElementById(id);
    if (el) blocks.push({ a: a, el: el });
  });
  if (blocks.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          blocks.forEach(function (b) {
            b.a.classList.toggle("is-active", b.el === entry.target);
          });
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    blocks.forEach(function (b) { io.observe(b.el); });
  }
})();

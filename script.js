(function () {
  var body = document.body;
  var toggle = document.querySelector(".menu-open");
  var menu = document.getElementById("menu");
  var closeBtn = document.querySelector(".menu-close");

  function setOpen(open) {
    body.classList.toggle("nav-open", open);
    if (!menu) return;
    menu.setAttribute("aria-hidden", open ? "false" : "true");
    if (toggle) toggle.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) { closeBtn && closeBtn.focus(); }
    else if (toggle) { toggle.focus(); }
  }
  if (menu) {
    menu.setAttribute("aria-hidden", "true");
    toggle && toggle.addEventListener("click", function () { setOpen(true); });
    closeBtn && closeBtn.addEventListener("click", function () { setOpen(false); });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && body.classList.contains("nav-open")) setOpen(false);
      if (e.key === "Tab" && body.classList.contains("nav-open")) {
        var f = menu.querySelectorAll("a,button");
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    window.matchMedia("(min-width: 960px)").addEventListener("change", function (m) {
      if (m.matches && body.classList.contains("nav-open")) setOpen(false);
    });
  }

  // Lounge slider: swipe/scroll-snap track, < 1/5 > controls, optional autoplay (off by default)
  var slider = document.querySelector(".slider");
  if (slider) {
    var track = slider.querySelector(".slider-track");
    var slides = track.children;
    var count = slider.querySelector(".slider-count");
    var play = slider.querySelector(".slider-play");
    var idx = 0, timer = null;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function update() {
      idx = Math.round(track.scrollLeft / track.clientWidth);
      count.textContent = (idx + 1) + " / " + slides.length;
    }
    function go(n) {
      n = (n + slides.length) % slides.length;
      track.scrollTo({ left: n * track.clientWidth, behavior: reduce ? "auto" : "smooth" });
    }
    track.addEventListener("scroll", function () { window.requestAnimationFrame(update); }, { passive: true });
    slider.querySelector(".slider-prev").addEventListener("click", function () { go(idx - 1); });
    slider.querySelector(".slider-next").addEventListener("click", function () { go(idx + 1); });
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { e.preventDefault(); go(idx - 1); }
      if (e.key === "ArrowRight") { e.preventDefault(); go(idx + 1); }
    });
    function stop() { clearInterval(timer); timer = null; play.setAttribute("aria-pressed", "false"); play.setAttribute("aria-label", "Start slideshow"); }
    function start() { timer = setInterval(function () { go(idx + 1); }, 5000); play.setAttribute("aria-pressed", "true"); play.setAttribute("aria-label", "Pause slideshow"); }
    if (reduce) { play.hidden = true; }
    else {
      play.addEventListener("click", function () { timer ? stop() : start(); });
      slider.addEventListener("pointerdown", function () { if (timer) stop(); });
    }
    update();
  }

  // Services page: highlight picker on scroll
  var picks = document.querySelectorAll(".picker a[href^='#']");
  var blocks = [];
  picks.forEach(function (a) {
    var el = document.getElementById(a.getAttribute("href").slice(1));
    if (el) blocks.push({ a: a, el: el });
  });
  if (blocks.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        blocks.forEach(function (b) { b.a.classList.toggle("is-active", b.el === entry.target); });
      });
    }, { rootMargin: "-40% 0px -50% 0px", threshold: 0 });
    blocks.forEach(function (b) { io.observe(b.el); });
  }
})();

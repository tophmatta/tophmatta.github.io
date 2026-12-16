// Loops play only while on screen, and stay on their poster under reduced motion.
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var loops = document.querySelectorAll("video[data-loop]");

  if (reduce || !("IntersectionObserver" in window)) {
    loops.forEach(function (v) { v.setAttribute("controls", ""); });
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) {
        var p = v.play();
        if (p && p.catch) p.catch(function () {});
      } else {
        v.pause();
      }
    });
  }, { threshold: 0.35 });

  loops.forEach(function (v) { io.observe(v); });
})();

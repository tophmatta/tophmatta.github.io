// The walkthrough gets a big play button. Without JS the native controls stay.
(function () {
  var cta = document.querySelector(".play-cta");
  if (!cta) return;
  var video = cta.parentElement.querySelector("video");

  function showControls() {
    video.controls = true;
    cta.hidden = true;
  }

  video.controls = false;
  cta.hidden = false;
  video.addEventListener("play", showControls, { once: true });
  cta.addEventListener("click", function () {
    showControls();
    video.focus();
    var p = video.play();
    if (p && p.catch) p.catch(function () {});
  });
})();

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

  // Everything below runs only with motion allowed, so html.anim is the one switch for hidden states.
  document.documentElement.classList.add("anim");

  function showOnce(elements, options) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        observer.unobserve(e.target);
      });
    }, options);
    elements.forEach(function (el) { observer.observe(el); });
  }

  var blocks = [];
  document.querySelectorAll(".sec-head, .card, .row, .phone, .walk, .media-fig").forEach(function (el) {
    // A figure inside a card moves with its card.
    if (el.parentElement.closest(".reveal")) return;
    el.classList.add("reveal");
    blocks.push(el);
  });
  showOnce(blocks, { rootMargin: "0px 0px -10% 0px" });
  showOnce(document.querySelectorAll(".diagram"), { threshold: 0.5 });

  // Count the hero numbers up to the value written in the HTML.
  document.querySelectorAll("[data-count]").forEach(function (el) {
    var end = el.textContent;
    var places = (end.split(".")[1] || "").length;
    var start;
    el.textContent = (0).toFixed(places);
    requestAnimationFrame(function tick(now) {
      start = start || now;
      var t = Math.min((now - start) / 1400, 1);
      el.textContent = t < 1 ? (end * (1 - Math.pow(1 - t, 3))).toFixed(places) : end;
      if (t < 1) requestAnimationFrame(tick);
    });
  });
})();

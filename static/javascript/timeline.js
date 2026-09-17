(function () {
  var RANGE_START = 150; // px into the viewport where the reveal begins
  var RANGE_END = 350; // px into the viewport where the reveal completes

  function init() {
    var cards = Array.prototype.slice.call(document.querySelectorAll(".tl-card"));
    var toggleButtons = document.querySelectorAll(".tl-anim-toggle-btn");

    var reduceMotion = false;
    try {
      reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (e) {
      reduceMotion = false;
    }

    var disabled;
    var ticking = false;

    function progressFor(card) {
      var rect = card.getBoundingClientRect();
      var viewportHeight = window.innerHeight || document.documentElement.clientHeight;
      var start = viewportHeight - RANGE_START;
      var end = viewportHeight - RANGE_END;
      var raw = (start - rect.top) / (start - end);
      return Math.max(0, Math.min(1, raw));
    }

    function paint() {
      cards.forEach(function (card) {
        var progress = progressFor(card);
        card.style.opacity = String(progress);
        card.style.scale = String(progress);
      });
      ticking = false;
    }

    function requestPaint() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(paint);
      }
    }

    function revealAll() {
      cards.forEach(function (card) {
        card.style.opacity = "1";
        card.style.scale = "1";
      });
    }

    function applyState(nextDisabled) {
      disabled = nextDisabled;
      document.body.classList.toggle("tl-animations-disabled", disabled);

      toggleButtons.forEach(function (btn) {
        btn.setAttribute("aria-pressed", String(disabled));
        var label = btn.querySelector(".tl-anim-toggle-label");
        if (label) {
          label.textContent = disabled ? "Enable animation" : "Disable animation";
        }
      });

      window.removeEventListener("scroll", requestPaint);
      window.removeEventListener("resize", requestPaint);

      if (disabled) {
        revealAll();
      } else {
        window.addEventListener("scroll", requestPaint, { passive: true });
        window.addEventListener("resize", requestPaint);
        requestPaint();
      }
    }

    applyState(reduceMotion);

    toggleButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyState(!disabled);
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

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

    // Keyboard focus can land in a card that hasn't been scrolled far enough to
    // fade in yet, leaving the focused control invisible. Nudge the page just
    // far enough for the normal scroll reveal to show the card fully.
    document.addEventListener("focusin", function (event) {
      if (disabled) return;
      var card = event.target.closest && event.target.closest(".tl-card");
      if (!card || progressFor(card) >= 1) return;
      // Only keyboard focus: a mouse click shouldn't move the page.
      try {
        if (!event.target.matches(":focus-visible")) return;
      } catch (e) {}
      var viewportHeight = window.innerHeight || document.documentElement.clientHeight;
      // Measure at full size (no paint happens before the scale is restored).
      var currentScale = card.style.scale;
      card.style.scale = "1";
      var top = card.getBoundingClientRect().top;
      card.style.scale = currentScale;
      // A few px past the threshold absorbs sub-pixel rounding.
      window.scrollBy({ top: top - (viewportHeight - RANGE_END) + 4, behavior: "instant" });
      paint();
    });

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

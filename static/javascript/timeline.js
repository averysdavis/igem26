(function () {
  function applyState(disabled) {
    document.body.classList.toggle("tl-animations-disabled", disabled);

    document.querySelectorAll(".tl-anim-toggle-btn").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(disabled));
      var label = btn.querySelector(".tl-anim-toggle-label");
      if (label) {
        label.textContent = disabled ? "Enable animation" : "Disable animation";
      }
    });
  }

  function init() {
    var disabled = false;
    applyState(disabled);

    document.querySelectorAll(".tl-anim-toggle-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        disabled = !disabled;
        applyState(disabled);
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

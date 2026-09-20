// Load each PDF only when its accordion panel is first opened.
document.querySelectorAll('.accordion-collapse').forEach(function (panel) {
    panel.addEventListener('show.bs.collapse', function () {
        panel.querySelectorAll('object[data-src]').forEach(function (obj) {
            obj.data = obj.dataset.src;
            obj.removeAttribute('data-src');
        });
    }, { once: true });
});
/* Shared behaviour: dark mode and fitting each page to the visitor's screen */
(function () {
  var root = document.documentElement;
  var SA = window.SA = { scale: 1, width: 1440 };
  SA.isDark = function () { return root.getAttribute('data-theme') === 'dark'; };

  function label() {
    var text = SA.isDark() ? 'Switch to light mode' : 'Switch to dark mode';
    document.querySelectorAll('[data-theme-toggle]').forEach(function (b) {
      b.setAttribute('aria-label', text);
      b.setAttribute('title', text);
    });
  }
  function apply(dark) {
    if (dark) root.setAttribute('data-theme', 'dark'); else root.removeAttribute('data-theme');
    label();
    window.dispatchEvent(new Event('sa-theme'));
  }
  document.addEventListener('click', function (e) {
    if (!e.target.closest('[data-theme-toggle]')) return;
    var next = !SA.isDark();
    try { localStorage.setItem('sa-theme', next ? 'dark' : 'light'); } catch (err) {}
    apply(next);
  });
  window.addEventListener('storage', function (e) { if (e.key === 'sa-theme') apply(e.newValue === 'dark'); });

  /* Every page is designed as one 900px-tall screen. Scale it to the window
     height, let the width grow between 1320px and 1760px, and centre it. */
  function fit() {
    var wrap = document.getElementById('fit'), frame = document.getElementById('frame');
    if (!wrap || !frame) return;
    var W = wrap.clientWidth, H = wrap.clientHeight;
    if (!W || !H) return;
    var s = H / 900, fw = W / s;
    if (fw < 1320) { fw = 1320; s = Math.min(H / 900, W / 1320); }
    else if (fw > 1760) { fw = 1760; s = Math.min(H / 900, W / 1760); }
    fw = Math.round(fw);
    frame.style.width = fw + 'px';
    frame.style.transform = 'scale(' + s + ')';
    if (s !== SA.scale || fw !== SA.width) {
      SA.scale = s; SA.width = fw;
      window.dispatchEvent(new Event('sa-fit'));
    }
  }
  window.addEventListener('resize', fit);
  label();
  fit();
})();

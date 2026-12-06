// Light / dark theme toggle. The saved choice is applied before paint by a
// one-line script in each page's <head>; this file only wires the button.
// Default is light; the choice is remembered per visitor in localStorage.
(function () {
  var root = document.documentElement;
  var btn = document.getElementById('theme-toggle');
  var meta = document.querySelector('meta[name="theme-color"]');
  if (!btn) return;

  function apply(dark) {
    if (dark) root.setAttribute('data-theme', 'dark');
    else root.removeAttribute('data-theme');
    var next = dark ? 'Switch to light theme' : 'Switch to dark theme';
    btn.setAttribute('aria-label', next);
    btn.title = next;
    btn.setAttribute('aria-pressed', String(dark));
    if (meta) meta.setAttribute('content', dark ? '#121110' : '#ffffff');
  }

  apply(root.getAttribute('data-theme') === 'dark');

  btn.addEventListener('click', function () {
    var dark = root.getAttribute('data-theme') !== 'dark';
    apply(dark);
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
  });
})();

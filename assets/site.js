/* Menu mobile, sélecteur de style, année du pied de page, filtres de chronologie. */
(function () {
  var THEMES = [
    { id: 'marine',    name: 'Marine',     desc: 'Bleu nuit & papier, sobre et institutionnel', a: '#101c2c', b: '#d36e4b' },
    { id: 'nuit',      name: 'Nuit',       desc: 'Sombre, contrasté, accent ambré',             a: '#0d1117', b: '#f0a35e' },
    { id: 'editorial', name: 'Éditorial',  desc: 'Typographie à empattements, esprit revue',    a: '#f1eadb', b: '#9b2c2c' },
    { id: 'epure',     name: 'Épure',      desc: 'Blanc, noir, bleu électrique, très graphique', a: '#ffffff', b: '#2f47ff' }
  ];
  var KEY = 'pl-theme';
  var root = document.documentElement;

  function current() { return root.getAttribute('data-theme') || 'marine'; }
  function apply(id) {
    root.setAttribute('data-theme', id);
    try { localStorage.setItem(KEY, id); } catch (e) {}
    document.querySelectorAll('.theme-opt').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.theme === id ? 'true' : 'false');
    });
  }

  // Menu mobile
  var menu = document.querySelector('.menu');
  var nav = document.querySelector('nav.main');
  if (menu && nav) menu.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // Sélecteur de style
  var btn = document.querySelector('.theme-btn');
  var panel = document.querySelector('.theme-panel');
  if (btn && panel) {
    var html = '<p>Choisir le style du site</p>';
    THEMES.forEach(function (t) {
      html += '<button type="button" class="theme-opt" data-theme="' + t.id + '" aria-pressed="false">' +
        '<span class="sw" style="--a:' + t.a + ';--b:' + t.b + '"><i></i><i></i></span>' +
        '<span><strong>' + t.name + '</strong><small>' + t.desc + '</small></span></button>';
    });
    panel.innerHTML = html;
    panel.addEventListener('click', function (e) {
      var o = e.target.closest('.theme-opt');
      if (o) apply(o.dataset.theme);
    });
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = panel.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', function (e) {
      if (!panel.contains(e.target) && e.target !== btn) { panel.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') panel.classList.remove('open'); });
    apply(current());
  }

  // Année
  document.querySelectorAll('.js-year').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // Filtres de chronologie (page Mission IA)
  document.querySelectorAll('.filters').forEach(function (bar) {
    var target = document.querySelector(bar.dataset.target);
    if (!target) return;
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      bar.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      var f = b.dataset.filter;
      target.querySelectorAll('.event').forEach(function (ev) {
        ev.style.display = (f === 'all' || (ev.dataset.cat || '').split(' ').indexOf(f) >= 0) ? '' : 'none';
      });
      target.querySelectorAll('.year-sep').forEach(function (y) {
        var n = y.nextElementSibling, any = false;
        while (n && !n.classList.contains('year-sep')) { if (n.style.display !== 'none') any = true; n = n.nextElementSibling; }
        y.style.display = any ? '' : 'none';
      });
    });
  });
})();

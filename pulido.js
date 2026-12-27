(function () {
  var raiz = document.documentElement;
  var top = document.querySelector('header.top');
  var quieto = matchMedia('(prefers-reduced-motion: reduce)');
  function el(tag, clase, padre) {
    var e = document.createElement(tag);
    if (clase) e.className = clase;
    e.setAttribute('aria-hidden', 'true');
    padre.appendChild(e);
    return e;
  }

  var cielo = el('div', 'cielo', top);
  for (var i = 0; i < 34; i++) {
    var s = el('i', '', cielo), d = 1 + (i % 3) * 0.6;
    s.style.cssText = 'left:' + (i * 61.8034 % 100) + '%;top:' + (6 + i * 37 % 58) + '%;width:' + d + 'px;height:' + d + 'px;animation-delay:' + (-(i * 0.73) % 4).toFixed(2) + 's;animation-duration:' + (3 + i % 4) + 's';
  }
  el('b', '', cielo);

  var hilo = el('div', 'hilo-avance', document.body), pendiente = false;
  function avanzar() {
    pendiente = false;
    var max = raiz.scrollHeight - innerHeight;
    hilo.style.transform = 'scaleX(' + (max > 0 ? scrollY / max : 0).toFixed(4) + ')';
    var arbol = document.querySelector('.nav-arbol');
    if (arbol) arbol.classList.toggle('compacto', scrollY > 260);
  }
  addEventListener('scroll', function () {
    if (!pendiente) { pendiente = true; requestAnimationFrame(avanzar); }
  }, { passive: true });
  avanzar();

  document.querySelectorAll('.card').forEach(function (c) {
    el('i', 'foco', c);
    el('i', 'filo', c);
    c.addEventListener('pointermove', function (ev) {
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (ev.clientX - r.left) + 'px');
      c.style.setProperty('--my', (ev.clientY - r.top) + 'px');
    });
  });

  function reflejar() {
    document.querySelectorAll('.c-mant .vl li a, .acc > a').forEach(function (a) {
      if (!a.querySelector('.reflejo')) el('i', 'reflejo', a);
    });
  }
  new MutationObserver(reflejar).observe(document.querySelector('.layout') || document.body, { childList: true, subtree: true });
  reflejar();
})();

document.addEventListener('click', function (ev) {
  var li = ev.target.closest && ev.target.closest('#maintenanceList li');
  if (!li || ev.target.closest('a')) return;
  var a = li.querySelector('a');
  if (a) a.click();
});

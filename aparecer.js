(function () {
  if (!('IntersectionObserver' in window) || !document.body.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var grupos = [
    ['.layout .card', 'sube', 850],
    ['.layout .portada', 'sube', 950],
    ['.layout .acc > a', 'lado', 800],
    ['.layout .c-mant .vl li', 'salta', 750],
    ['.layout .tw tbody tr', 'fila', 520],
    ['.layout .card li:not(.c-mant li)', 'fila', 600]
  ];
  var datos = new WeakMap(), turno = 0, reloj = 0;

  function salida(tipo, arriba) {
    var s = arriba ? -1 : 1;
    if (tipo === 'lado') return { opacity: 0, translate: '70px ' + 14 * s + 'px', scale: 0.93 };
    if (tipo === 'salta') return { opacity: 0, translate: '0 ' + 46 * s + 'px', scale: 0.8 };
    if (tipo === 'fila') return { opacity: 0, translate: '-30px ' + 8 * s + 'px', scale: 1 };
    return { opacity: 0, translate: '0 ' + 54 * s + 'px', scale: 0.96 };
  }

  var entra = new IntersectionObserver(function (lista) {
    lista.forEach(function (x) {
      var e = x.target, d = datos.get(e);
      if (!x.isIntersecting || !e.classList.contains('por-aparecer')) return;
      var arriba = x.boundingClientRect.top < 0;
      var espera = Math.min(turno++, 9) * 65;
      clearTimeout(reloj);
      reloj = setTimeout(function () { turno = 0; }, 90);
      d.anima = true;
      var a = e.animate([salida(d.tipo, arriba), { opacity: 1, translate: '0 0', scale: 1 }],
        { duration: d.ms, delay: espera, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
      e.classList.remove('por-aparecer');
      a.finished.then(function () {
        d.anima = false;
        if (!e.matches('.card, .portada')) return;
        e.classList.add('recien');
        setTimeout(function () { e.classList.remove('recien'); }, 1300);
      }, function () { d.anima = false; });
    });
  }, { threshold: 0, rootMargin: '0px 0px -5% 0px' });

  var sale = new IntersectionObserver(function (lista) {
    lista.forEach(function (x) {
      var e = x.target, d = datos.get(e);
      if (x.isIntersecting || d.anima || e.contains(document.activeElement)) return;
      if (!e.classList.contains('por-aparecer')) {
        e.classList.add('por-aparecer');
        entra.unobserve(e);
        entra.observe(e);
      }
    });
  }, { threshold: 0 });

  var todos = [];
  function preparar() {
    grupos.forEach(function (g) {
      document.querySelectorAll(g[0]).forEach(function (e) {
        if (datos.has(e)) return;
        datos.set(e, { tipo: g[1], ms: g[2], anima: false });
        todos.push(e);
        e.classList.add('por-aparecer');
        entra.observe(e);
        sale.observe(e);
      });
    });
  }
  preparar();
  var cuerpo = document.querySelector('#extensionsTable tbody');
  if (cuerpo) new MutationObserver(preparar).observe(cuerpo, { childList: true });
  addEventListener('beforeprint', function () {
    todos.forEach(function (e) { e.classList.remove('por-aparecer'); });
  });
})();

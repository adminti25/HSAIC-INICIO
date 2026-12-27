(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  function luces() {
    var n = 0;
    document.querySelectorAll('.top .luces i').forEach(function (i) {
      i.style.setProperty('--n', n++);
    });
  }
  luces();
  var top = document.querySelector('header.top');
  if (top) new MutationObserver(luces).observe(top, { childList: true, subtree: true });

  var saludo = document.querySelector('.top__saludo');
  if (saludo && !saludo.children.length) {
    var texto = saludo.textContent.trim();
    saludo.textContent = '';
    texto.split(' ').forEach(function (p, k) {
      var s = document.createElement('span');
      s.className = 'palabra';
      s.style.setProperty('--k', k);
      s.textContent = p;
      if (k) saludo.appendChild(document.createTextNode(' '));
      saludo.appendChild(s);
    });
  }

  var vivos = '.layout .c-mant .vl li, .layout .acc > a';
  document.addEventListener('pointerdown', function (ev) {
    var e = ev.target.closest && ev.target.closest(vivos + ', .news-arrow, .news-dot, .ti-tab, .controlesSemana button, .mdl__caja button, .ct[data-mdl], .news-title[data-mdl], #benToggle, #tituloEfemerides');
    if (!e || !document.body.animate) return;
    var o = document.createElement('i');
    o.className = 'onda';
    o.setAttribute('aria-hidden', 'true');
    o.style.left = ev.clientX + 'px';
    o.style.top = ev.clientY + 'px';
    document.body.appendChild(o);
    o.animate([{ scale: 0.2, opacity: 0.95 }, { scale: 1, opacity: 0 }], { duration: 650, easing: 'cubic-bezier(.2,.8,.3,1)' }).onfinish = function () { o.remove(); };
  }, { passive: true });
})();

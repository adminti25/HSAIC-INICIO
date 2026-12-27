(function () {
  var cuenta = 0;
  var telas = {
    vino: ['#e0566b', '#a3172f', '#5c0a1a'],
    oro: ['#fff0b8', '#d5aa45', '#8a6318'],
    azul: ['#5f8fd6', '#1c4a8f', '#0a2247'],
    morado: ['#a479d1', '#5e2d91', '#32124f']
  };

  function mono(nombre) {
    var c = telas[nombre], id = 'mono' + (cuenta++), borde = nombre === 'oro' ? '#7a5512' : '#e8c66a';
    var lazo = 'M46 28C34 10 14 1 7 9C0 18 4 36 15 39C25 42 39 34 46 30Z';
    var cola = 'M45 31C40 45 31 54 20 66L30 63L33 73C40 60 48 46 52 33Z';
    var t = 'fill="url(#' + id + ')" stroke="' + borde + '" stroke-width="1.1" stroke-linejoin="round"';
    return '<svg viewBox="0 0 100 76" aria-hidden="true"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c[1] + '"/><stop offset=".32" stop-color="' + c[0] + '"/><stop offset=".6" stop-color="' + c[1] + '"/><stop offset="1" stop-color="' + c[2] + '"/></linearGradient></defs>' +
      '<path d="' + cola + '" ' + t + '/><path d="' + cola + '" transform="translate(100 0) scale(-1 1)" ' + t + '/>' +
      '<path d="' + lazo + '" ' + t + '/><path d="' + lazo + '" transform="translate(100 0) scale(-1 1)" ' + t + '/>' +
      '<path d="M43 28C33 18 19 12 14 17C12 25 20 30 43 29Z" fill="' + c[2] + '" opacity=".75"/><path d="M57 28C67 18 81 12 86 17C88 25 80 30 57 29Z" fill="' + c[2] + '" opacity=".75"/>' +
      '<rect x="41" y="21" width="18" height="17" rx="6" ' + t + '/><path d="M46 24C45 28 45 31 46 35" fill="none" stroke="' + c[0] + '" stroke-width="2" stroke-linecap="round"/></svg>';
  }

  function poner(padre, clase, color) {
    var e = document.createElement('i');
    e.className = 'regalo ' + clase + ' tela-' + color;
    e.setAttribute('aria-hidden', 'true');
    e.innerHTML = '<b></b>' + mono(color);
    padre.appendChild(e);
  }

  function oro(id) {
    return '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3bd"/><stop offset=".45" stop-color="#e3b64a"/><stop offset="1" stop-color="#9a6d17"/></linearGradient>';
  }

  function corona(joya) {
    var id = 'corona' + (cuenta++), p = '';
    [[7, 14], [21, 22], [36, 6], [51, 22], [65, 14]].forEach(function (q) { p += '<circle cx="' + q[0] + '" cy="' + (q[1] - 2) + '" r="3" fill="url(#' + id + ')" stroke="#7a5512" stroke-width=".8"/>'; });
    return '<svg viewBox="0 0 72 46" aria-hidden="true"><defs>' + oro(id) + '</defs>' +
      '<path d="M11 36L7 15L19 26L21 23L26 27L36 7L46 27L51 23L53 26L65 15L61 36Z" fill="url(#' + id + ')" stroke="#7a5512" stroke-width="1.2" stroke-linejoin="round"/>' + p +
      '<rect x="10" y="34" width="52" height="9" rx="2.5" fill="url(#' + id + ')" stroke="#7a5512" stroke-width="1.2"/>' +
      '<ellipse cx="36" cy="38.5" rx="4.2" ry="3.2" fill="' + joya + '" stroke="#fff3bd" stroke-width=".8"/><circle cx="21" cy="38.5" r="2.2" fill="' + joya + '"/><circle cx="51" cy="38.5" r="2.2" fill="' + joya + '"/></svg>';
  }

  function estrella() {
    var id = 'belen' + (cuenta++);
    return '<svg viewBox="0 0 72 46" aria-hidden="true"><defs>' + oro(id) + '<linearGradient id="' + id + 'c" x1="0" x2="1"><stop offset="0" stop-color="#e3b64a" stop-opacity="0"/><stop offset="1" stop-color="#f7dc8c"/></linearGradient></defs>' +
      '<path d="M2 40Q24 38 46 24M10 44Q30 40 48 28M6 32Q24 30 44 19" fill="none" stroke="url(#' + id + 'c)" stroke-width="1.6" stroke-linecap="round"/>' +
      '<path d="M51 1L55 18L71 23L55 28L51 45L47 28L31 23L47 18Z" fill="url(#' + id + ')" stroke="#7a5512" stroke-width=".9" stroke-linejoin="round"/>' +
      '<path d="M51 11L53 21L63 13L55 23L63 33L53 25L51 35L49 25L39 33L47 23L39 13L49 21Z" fill="#fff6cf" opacity=".85"/></svg>';
  }

  function adornar(c, n) {
    var e = document.createElement('i');
    e.className = 'regalo regalo--cuadro';
    e.setAttribute('aria-hidden', 'true');
    e.innerHTML = n % 2 ? estrella() : corona(['#b01c38', '#5e2d91', '#1c4a8f'][Math.floor(n / 2) % 3]);
    c.appendChild(e);
  }

  function decorar() {
    document.querySelectorAll('.layout .card').forEach(function (c, n) {
      if (c.querySelector(':scope > .regalo')) return;
      c.classList.add('envuelto');
      adornar(c, n + 1);
    });
    document.querySelectorAll('.layout .c-mant .vl li').forEach(function (li, n) {
      if (li.querySelector(':scope > .regalo')) return;
      poner(li, 'regalo--caja', ['vino', 'oro', 'oro', 'vino'][n % 4]);
    });
    document.querySelectorAll('.layout .acc > a').forEach(function (a, n) {
      if (a.querySelector(':scope > .regalo')) return;
      poner(a, 'regalo--carpeta', ['vino', 'oro', 'oro', 'vino'][n % 4]);
    });
  }
  decorar();
  new MutationObserver(decorar).observe(document.querySelector('.layout') || document.body, { childList: true, subtree: true });
})();

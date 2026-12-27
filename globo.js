(function () {
  var raiz = document.documentElement;
  var top = document.querySelector('header.top');
  if (!top) return;
  var quieto = matchMedia('(prefers-reduced-motion: reduce)');
  var colores = [['#ff6b6b', '#c01f3c', '#7d0f26'], ['#9a6bd6', '#6a35a8', '#3f1b6e'], ['#ffe08a', '#e8a92a', '#9a6410'], ['#5fc99a', '#1d8a62', '#0d5139']];
  var cuenta = 0;

  var cuerpo = 'M30 2C46 2 57 15 57 31C57 50 41 67 30 68C19 67 3 50 3 31C3 15 14 2 30 2Z';

  function dibujo(c, id) {
    return '<svg viewBox="0 0 60 120" aria-hidden="true"><defs><radialGradient id="' + id + '" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="' + c[0] + '"/><stop offset=".5" stop-color="' + c[1] + '"/><stop offset=".92" stop-color="' + c[2] + '"/><stop offset="1" stop-color="' + c[1] + '"/></radialGradient>' +
      '<linearGradient id="' + id + 'o" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7e7b0"/><stop offset="1" stop-color="#a8822f"/></linearGradient></defs>' +
      '<path d="M30 74C22 86 40 94 30 106S28 116 30 120" fill="none" stroke="url(#' + id + 'o)" stroke-width="1.1" stroke-linecap="round"/>' +
      '<path d="' + cuerpo + '" fill="url(#' + id + ')"/>' +
      '<path d="M30 67L25.5 74Q30 72 34.5 74Z" fill="' + c[2] + '"/>' +
      '<ellipse cx="30" cy="68" rx="4" ry="1.6" fill="url(#' + id + 'o)"/>' +
      '<path d="M9 33C9 19 17 9 28 7" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".38"/>' +
      '<ellipse cx="17" cy="19" rx="3.6" ry="6.5" transform="rotate(38 17 19)" fill="#fff" opacity=".8"/>' +
      '<path d="M52 40C49 52 41 60 34 63" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".28"/>' +
      '<path class="luna" d="M36 24a13 13 0 1 0 7 20a11 11 0 0 1-7-20Z" fill="#f7e2a4"/>' +
      '<g class="sol" fill="#f7e2a4" stroke="#f7e2a4" stroke-width="2" stroke-linecap="round"><circle cx="31" cy="34" r="7"/><path d="M31 21v3M31 44v3M18 34h3M41 34h3M22 25l2 2M38 41l2 2M40 25l-2 2M24 41l-2 2" fill="none"/></g></svg>';
  }

  var globo = null;

  function ingeniero() {
    var i = document.getElementById('webmeji-ingeniero');
    return i ? i.parentNode : null;
  }

  function mano() {
    var e = ingeniero();
    if (!e) return { x: innerWidth / 2, y: innerHeight - 20 };
    var r = e.getBoundingClientRect();
    var derecha = e.firstChild.style.transform.indexOf('-1') > -1;
    return { x: r.left + r.width * (derecha ? 0.27 : 0.73), y: r.top + r.height * 0.7, l: r.left };
  }

  function tam() {
    return top.clientWidth < 700 ? { w: 34, h: 68 } : { w: 52, h: 104 };
  }

  function destino() {
    var t = tam(), r = top.getBoundingClientRect(), m = top.clientWidth < 700 ? 14 : 56;
    return { x: r.left + top.clientWidth - m - t.w, y: r.top + (top.clientHeight - t.h) / 2 - 2 };
  }

  function colocar(g, x, y, giro, escala) {
    g.x = x;
    g.y = y;
    g.el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) rotate(' + giro.toFixed(2) + 'deg) scale(' + escala.toFixed(3) + ')';
  }

  function crear(espera) {
    var b = document.createElement('button'), c = colores[cuenta % colores.length];
    b.type = 'button';
    b.className = 'globo';
    b.innerHTML = dibujo(c, 'globo-' + (cuenta++));
    document.body.appendChild(b);
    var g = globo = { el: b, color: c, estado: 'mano', nace: performance.now(), espera: espera, inicio: null, andado: 0, x: null, y: null };
    var t = tam(), m = mano();
    b.style.width = t.w + 'px';
    b.style.height = t.h + 'px';
    colocar(g, m.x - t.w / 2, m.y - t.h, 0, 0.2);
    rotular();
    b.addEventListener('click', function () { explotar(g); });
  }

  function rotular() {
    if (!globo) return;
    var t = raiz.dataset.theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';
    globo.el.title = t;
    globo.el.setAttribute('aria-label', t);
  }
  new MutationObserver(rotular).observe(raiz, { attributes: true, attributeFilter: ['data-theme'] });

  function soltar(g, ahora) {
    g.estado = 'vuelo';
    g.salida = ahora;
    g.desde = { x: g.x, y: g.y };
  }

  function anclar(g) {
    g.estado = 'arriba';
    g.el.classList.add('arriba');
    top.appendChild(g.el);
    acomodar();
  }

  function acomodar() {
    if (!globo || globo.estado !== 'arriba') return;
    var t = tam(), d = destino(), r = top.getBoundingClientRect();
    globo.el.style.width = t.w + 'px';
    globo.el.style.height = t.h + 'px';
    globo.el.style.transform = '';
    globo.el.style.left = (d.x - r.left) + 'px';
    globo.el.style.top = (d.y - r.top) + 'px';
  }
  addEventListener('resize', acomodar);
  if ('ResizeObserver' in window) new ResizeObserver(acomodar).observe(top);

  function paso(ahora) {
    requestAnimationFrame(paso);
    var g = globo;
    if (!g) return;
    var t = tam();
    if (g.estado === 'mano') {
      var m = mano(), edad = ahora - g.nace;
      var crece = quieto.matches ? 1 : Math.min(1, edad / 350);
      var x = m.x - t.w / 2, y = m.y - t.h;
      colocar(g, g.x + (x - g.x) * 0.35, g.y + (y - g.y) * 0.35, Math.sin(ahora / 420) * 4, 0.2 + 0.8 * crece);
      var e = ingeniero(), pisa = e && /shime(8|2|9m)\.png$/.test(e.firstChild.getAttribute('src'));
      if (pisa && edad > 500 && g.inicio !== null && Math.abs(m.l - g.inicio) < 8) g.andado += Math.abs(m.l - g.inicio);
      g.inicio = m.l === undefined ? null : m.l;
      var camina = g.andado > 12;
      if (g.espera ? edad > g.espera : (camina || edad > 20000 || (!ingeniero() && edad > 3000))) soltar(g, ahora);
    } else if (g.estado === 'vuelo') {
      var d = destino();
      var u = quieto.matches ? 1 : Math.min(1, (ahora - g.salida) / 2200);
      var s = u * u * (3 - 2 * u);
      var salto = Math.sin(Math.min(1, u / 0.22) * Math.PI) * 38;
      var vaiven = Math.sin(u * Math.PI * 3) * 26 * (1 - u);
      colocar(g, g.desde.x + (d.x - g.desde.x) * s + vaiven, g.desde.y + (d.y - g.desde.y) * s - salto, Math.cos(u * Math.PI * 3) * 9 * (1 - u), 1);
      if (u >= 1) anclar(g);
    }
  }

  function azar(a, b) { return a + Math.random() * (b - a); }

  function estallido(x, y, ancho, color) {
    var caja = document.createElement('div');
    caja.className = 'estallido';
    caja.setAttribute('aria-hidden', 'true');
    caja.style.left = x + 'px';
    caja.style.top = y + 'px';
    document.body.appendChild(caja);
    var R = ancho * 0.5;
    function pieza(clase, fondo, ang, desde, hasta, caida, giro, ms) {
      var i = document.createElement('i');
      i.className = clase;
      if (fondo) i.style.background = fondo;
      caja.appendChild(i);
      var cx = Math.cos(ang), cy = Math.sin(ang);
      i.animate([
        { transform: 'translate(' + cx * desde + 'px,' + cy * desde + 'px) rotate(' + ang + 'rad) scale(1)', opacity: 1 },
        { transform: 'translate(' + cx * hasta + 'px,' + (cy * hasta + caida * 0.25) + 'px) rotate(' + (ang + giro * 0.6) + 'rad) scale(.9)', opacity: 1, offset: 0.4 },
        { transform: 'translate(' + cx * hasta * 1.2 + 'px,' + (cy * hasta * 1.2 + caida) + 'px) rotate(' + (ang + giro) + 'rad) scale(.5)', opacity: 0 }
      ], { duration: ms, easing: 'cubic-bezier(.15,.65,.45,1)', fill: 'forwards' });
    }
    var n;
    for (n = 0; n < 14; n++) pieza('trozo', n % 3 ? color[1] : color[2], n / 14 * 6.283 + azar(-0.2, 0.2), R * 0.7, azar(55, 120), azar(50, 110), azar(-5, 5), azar(1200, 1700));
    for (n = 0; n < 16; n++) pieza('chispa', '', azar(0, 6.283), 0, azar(35, 130), azar(20, 70), azar(-3, 3), azar(900, 1500));
    var luz = document.createElement('b');
    caja.appendChild(luz);
    luz.animate([{ transform: 'scale(.3)', opacity: 1 }, { transform: 'scale(2.6)', opacity: 0 }], { duration: 520, easing: 'ease-out', fill: 'forwards' });
    setTimeout(function () { caja.remove(); }, 1800);
  }

  function cambiar(tema) {
    if (window.applyTheme) window.applyTheme(tema, true);
    else raiz.dataset.theme = tema;
    try { localStorage.setItem('theme', tema); } catch (e) {}
    document.querySelectorAll('[data-theme-set]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.themeSet === tema));
    });
  }

  function explotar(g) {
    if (globo !== g) return;
    globo = null;
    var svg = g.el.firstChild;
    g.el.disabled = true;
    function romper() {
      var r = g.el.getBoundingClientRect();
      var x = r.left + r.width / 2, y = r.top + r.height * 0.29;
      g.el.remove();
      var otro = raiz.dataset.theme === 'dark' ? 'light' : 'dark';
      if (quieto.matches || !document.body.animate) {
        cambiar(otro);
        setTimeout(function () { crear(1100); }, 800);
        return;
      }
      raiz.classList.add('pausa');
      estallido(x, y, r.width, g.color);
      cambiar(otro);
      setTimeout(function () {
        raiz.classList.remove('pausa');
        crear(1100);
      }, 750);
    }
    if (quieto.matches || !svg.animate) return romper();
    svg.style.animation = 'none';
    svg.style.transformOrigin = '50% 30%';
    svg.animate([
      { transform: 'scale(1,1)', filter: 'brightness(1)' },
      { transform: 'scale(.9,1.07)', filter: 'brightness(1)', offset: 0.28 },
      { transform: 'scale(1.16,1.04)', filter: 'brightness(1.15)', offset: 0.7 },
      { transform: 'scale(1.3,1.22)', filter: 'brightness(1.45)' }
    ], { duration: 170, easing: 'ease-in', fill: 'forwards' }).onfinish = romper;
  }

  crear(0);
  requestAnimationFrame(paso);
})();

(function () {
  var top = document.querySelector('header.top');
  function nuevo(padre, clase) {
    var i = document.createElement('i');
    i.className = clase;
    i.setAttribute('aria-hidden', 'true');
    padre.appendChild(i);
    return i;
  }
  var acc = document.querySelector('.acc');
  function nevar() {
    acc.querySelectorAll(':scope > a').forEach(function (a) {
      if (a.querySelector('.monton')) return;
      nuevo(a, 'monton monton--boton');
    });
  }
  new MutationObserver(nevar).observe(acc, { childList: true });
  nevar();
})();

(function () {
  var top = document.querySelector('header.top');
  var logo = top.querySelector('img'), tema = top.querySelector('.theme');
  [logo, tema].forEach(function (el) {
    if (el && getComputedStyle(el).position === 'static') el.style.position = 'relative';
  });
  function crear(tag, clase, padre) {
    var e = document.createElement(tag);
    e.className = clase;
    e.setAttribute('aria-hidden', 'true');
    padre.appendChild(e);
    return e;
  }
  var lienzo = crear('canvas', 'nieve-barra', top);
  var g = lienzo.getContext('2d');
  var quieto = matchMedia('(prefers-reduced-motion: reduce)');
  var W = 0, H = 0, dpr = 1, previo = null, copos = [];

  function medir() {
    W = top.clientWidth;
    H = top.clientHeight;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    lienzo.width = Math.round(W * dpr);
    lienzo.height = Math.round(H * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    var total = Math.round(W / 5);
    copos = [];
    for (var n = 0; n < total; n++) {
      var z = n % 19 === 0 ? 3 : n % 7 === 0 ? 2 : n % 2;
      copos.push({ x: (n * 0.6180339 % 1) * W, y: (n * 0.7548776 % 1) * H, z: z, r: [0.8, 1.3, 2.9, 3.4][z] + (n % 3) * 0.2, v: [8, 15, 20, 26][z] + (n % 5) * 2, f: n * 1.7, ox: 0, oy: 0 });
    }
  }

  top.addEventListener('agitar', function () {
    if (quieto.matches) return;
    copos.forEach(function (c) {
      c.ox = (Math.random() - 0.5) * 150;
      c.oy = -20 - Math.random() * 90;
    });
  });

  function nevar(dt, t) {
    g.clearRect(0, 0, W, H);
    var freno = Math.pow(0.18, dt);
    copos.forEach(function (c) {
      c.ox *= freno;
      c.oy *= freno;
      c.x += c.ox * dt;
      c.y += (c.v + c.oy) * dt;
      var x = c.x + Math.sin(t / 1100 + c.f) * (4 + c.z * 3);
      if (c.y > H - 3) { c.y = -5; c.oy = 0; }
      if (c.y < -8) c.y = H - 4;
      if (c.x < -10) c.x = W + 8;
      if (c.x > W + 10) c.x = -8;
      if (c.z === 3) {
        g.globalAlpha = 0.75;
        g.strokeStyle = '#fff';
        g.lineWidth = 0.8;
        g.beginPath();
        for (var k = 0; k < 3; k++) {
          var a = t / 1800 + c.f + k * 1.047, dx = Math.cos(a) * c.r, dy = Math.sin(a) * c.r;
          g.moveTo(x - dx, c.y - dy);
          g.lineTo(x + dx, c.y + dy);
        }
        g.stroke();
        return;
      }
      g.fillStyle = '#fff';
      g.globalAlpha = [0.5, 0.85, 0.22][c.z];
      g.beginPath();
      g.arc(x, c.y, c.r, 0, 6.29);
      g.fill();
    });
    g.globalAlpha = 1;
  }

  function paso(t) {
    if (document.documentElement.classList.contains('pausa')) { requestAnimationFrame(paso); return; }
    requestAnimationFrame(paso);
    var dt = previo === null || quieto.matches ? 0 : Math.min(0.08, (t - previo) / 1000);
    previo = t;
    nevar(dt, t);
  }

  addEventListener('resize', medir);
  if ('ResizeObserver' in window) new ResizeObserver(function () { if (top.clientHeight !== H || top.clientWidth !== W) medir(); }).observe(top);
  medir();
  requestAnimationFrame(paso);
})();

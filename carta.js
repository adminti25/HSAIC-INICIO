(function () {
  var quieto = matchMedia('(prefers-reduced-motion: reduce)');
  var cartas = /mdl--(ef|imp|ti|ben)(\s|$)/;

  var mensajes = {
    ef: {
      sobre: 'Para ti, que haces historia',
      titulo: 'Querido compañero(a):',
      texto: 'Cada día guarda una historia, y tú formas parte de la nuestra. Los Reyes Magos te traen las de esta semana.',
      firma: 'Con cariño, los Reyes Magos'
    },
    imp: {
      sobre: 'Para quien imprime con cuidado',
      titulo: 'Querido compañero(a):',
      texto: 'Los Reyes notaron que tu impresora trabaja mucho por ti. Cuídala, y estará lista cuando un paciente la necesite.',
      firma: 'Con cariño, el área de TI'
    },
    ti: {
      sobre: 'Para el guardián de la información',
      titulo: 'Querido guardián:',
      texto: 'El tesoro más valioso que cuidamos son los datos de nuestros pacientes. Tu atención es el mejor regalo para protegerlos.',
      firma: 'Con cariño, el área de TI'
    },
    ben: {
      sobre: 'Esto es para ti, colaborador(a)',
      titulo: 'Para ti, que cuidas a todos:',
      texto: 'Los Reyes Magos también pensaron en ti y en tu familia. Abre tus regalos: son los beneficios que tenemos para ti.',
      firma: 'Con cariño, tu hospital'
    }
  };

  function el(tag, clase, padre, texto) {
    var e = document.createElement(tag);
    e.className = clase;
    if (texto) e.textContent = texto;
    padre.appendChild(e);
    return e;
  }

  function quitar(m) {
    clearTimeout(m.reloj);
    m.classList.remove('abriendo');
    var s = m.querySelector(':scope > .sobre');
    if (s) s.remove();
  }

  function abrir(m) {
    var caja = m.querySelector('.mdl__caja');
    if (!caja.querySelector(':scope > .carta__firma')) {
      var f = el('p', 'carta__firma', caja, ' ');
      var s = el('img', 'carta__sello', f);
      s.src = './reyes/sello.webp';
      s.alt = '';
    }
    var t = m.querySelector('.mdl__tit');
    [].slice.call(t.childNodes).concat([].slice.call(t.querySelectorAll('span'))).forEach(function (n) {
      var x = n.nodeType === 3 ? n : n.childNodes.length === 1 && n.firstChild.nodeType === 3 ? n.firstChild : null;
      if (x && x.data.trim() && x.data === x.data.toUpperCase()) x.data = x.data.charAt(0) + x.data.slice(1).toLowerCase();
    });
    var msg = mensajes[m.className.match(cartas)[1]];
    caja.querySelector(':scope > .carta__firma').firstChild.data = msg.firma;
    var cuerpo = caja.querySelector('.mdl__cuerpo');
    var viejo = cuerpo.querySelector(':scope > .carta__saludo');
    if (viejo) viejo.remove();
    var saludo = document.createElement('div');
    saludo.className = 'carta__saludo';
    el('strong', '', saludo, msg.titulo);
    el('span', '', saludo, msg.texto);
    cuerpo.insertBefore(saludo, cuerpo.firstChild);
    cuerpo.scrollTop = 0;
    quitar(m);
    if (quieto.matches) return;
    var sobre = el('div', 'sobre', m);
    sobre.setAttribute('aria-hidden', 'true');
    var c = el('div', 'sobre__cuerpo', sobre);
    el('i', 'sobre__fondo', c);
    el('i', 'sobre__hoja', c);
    el('i', 'sobre__frente', c);
    el('i', 'sobre__solapa', c);
    var lacre = el('img', 'sobre__lacre', c);
    lacre.src = './reyes/sello.webp';
    lacre.alt = '';
    el('span', 'sobre__texto', c, msg.sobre);
    for (var n = 0; n < 18; n++) {
      var d = el('b', 'sobre__chispa', c), a = n / 18 * 6.283;
      d.style.setProperty('--x', (Math.cos(a) * (120 + n % 3 * 40)).toFixed(0) + 'px');
      d.style.setProperty('--y', (Math.sin(a) * (90 + n % 4 * 25)).toFixed(0) + 'px');
    }
    sobre.addEventListener('click', function (e) { e.stopPropagation(); quitar(m); });
    m.classList.add('abriendo');
    m.reloj = setTimeout(function () { quitar(m); }, 2100);
  }

  function revisar(m) {
    var abierta = m.classList.contains('is-open') && cartas.test(m.className);
    var es = cartas.test(m.className);
    m.classList.contains('mdl--carta') !== es && m.classList.toggle('mdl--carta', es);
    if (!es) {
      m.querySelectorAll('.carta__firma, .carta__saludo').forEach(function (x) { x.remove(); });
    }
    if (abierta && !m.vista) { m.vista = true; abrir(m); }
    else if (!m.classList.contains('is-open') && m.vista) { m.vista = false; quitar(m); }
  }

  function vigilar(m) {
    new MutationObserver(function () { revisar(m); }).observe(m, { attributes: true, attributeFilter: ['class'] });
    revisar(m);
  }

  new MutationObserver(function (cambios) {
    cambios.forEach(function (c) {
      c.addedNodes.forEach(function (n) { if (n.classList && n.classList.contains('mdl')) vigilar(n); });
    });
  }).observe(document.body, { childList: true });
  document.querySelectorAll('body > .mdl').forEach(vigilar);
})();

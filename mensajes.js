(function () {
  var MENSAJES = [
    'Les escribo de parte del área de TI para pedirles un feliz Día de Reyes y un excelente inicio de año para todos.',
    'Este año quiero contraseñas seguras y cero “se me olvidó mi clave”.',
    'Tráiganme usuarios que levanten su ticket antes de llamar, por favor.',
    'Que nadie se levante de su lugar sin bloquear su equipo.',
    'Por favor, cables ordenados y todo el hospital en línea.',
    'Que a nadie le lleguen correos sospechosos; y si llegan, que nos avisen.',
    'Prometo no pedirle a nadie su contraseña. ¡Que nadie la comparta!',
    'Que en este año nuevo todos estrenen contraseña nueva.',
    'Tráigannos respaldos completos desde el primer día del año.',
    'Y para todo el personal de enfermería, el mejor regalo: ¡felicidades y gracias!'
  ];

  var INTERVALO = 10000;
  var DURACION = 8000;
  var INICIO = 800;

  var TOPES = {
    1: 19, 2: 24, 3: 21, 4: 19, 5: 24, 6: 21, 7: 24, 8: 30, 9: 31, 10: 25, 11: 28, 12: 28,
    13: 32, 14: 31, 15: 32, 16: 41, 17: 42, 18: 47, 19: 57, 20: 63, 21: 73, 22: 28, 23: 28,
    24: 28, 25: 29, 26: 49, 27: 50, 28: 49, 29: 53, 30: 26, 31: 29, 32: 31, 33: 30, 34: 29,
    35: 34, 36: 40
  };

  var css = [
    '@font-face{font-family:"RrCarta";src:url(./fonts/caveat-latin-500-normal.woff2) format("woff2");font-weight:500;font-display:swap}',
    '@font-face{font-family:"RrCarta";src:url(./fonts/caveat-latin-700-normal.woff2) format("woff2");font-weight:700;font-display:swap}',
    '@font-face{font-family:"RrFirma";src:url(./fonts/great-vibes-latin-400-normal.woff2) format("woff2");font-display:swap}',
    '.ti-msg{position:fixed;left:0;top:0;z-index:10000;width:min(272px,calc(100vw - 16px));padding-bottom:10px;pointer-events:none;font-family:"RrCarta","Segoe Print","Bradley Hand",cursive;color-scheme:only light}',
    '.ti-msg.ti-abajo{padding-bottom:0;padding-top:10px}',
    '.ti-card{position:relative;opacity:0;transform:translateY(10px) rotate(-5deg) scale(.86);transform-origin:50% 100%;transition:opacity .28s ease,transform .4s cubic-bezier(.2,.9,.3,1.25)}',
    '.ti-abajo .ti-card{transform-origin:50% 0;transform:translateY(-10px) rotate(5deg) scale(.86)}',
    '.ti-msg.ti-on .ti-card{opacity:1;transform:rotate(-1.2deg)}',
    '.ti-papel{position:relative;z-index:0;padding:17px 26px 17px 25px;color:#43260e}',
    '.ti-papel::before{content:"";position:absolute;inset:0;z-index:-1;background:url(./reyes/pergamino.webp) center/100% 100% no-repeat;filter:drop-shadow(0 2px 2px rgba(40,20,0,.45)) drop-shadow(0 10px 14px rgba(0,0,0,.38))}',
    '.ti-head{font-family:"RrFirma","RrCarta",cursive;font-size:22px;line-height:1.25;color:#7c1d22;white-space:nowrap}',
    '.ti-body{margin-top:3px;font-size:17px;font-weight:500;line-height:1.16;overflow-wrap:anywhere}',
    '.ti-firma{margin-top:9px;padding-right:40px;font-size:14.5px;font-weight:700;line-height:1.1;color:#6b4320}',
    '.ti-sello{position:absolute;right:11px;bottom:2px;width:37px;height:37px;background:url(./reyes/sello.webp) center/contain no-repeat;filter:drop-shadow(0 2px 2px rgba(0,0,0,.4))}',
    '.ti-tail{position:absolute;bottom:-8px;left:var(--ti-tx,50%);width:18px;height:11px;margin-left:-9px;background:linear-gradient(#e6cd97,#c9a566);clip-path:polygon(0 0,100% 0,46% 100%)}',
    '.ti-abajo .ti-tail{bottom:auto;top:-8px;transform:rotate(180deg)}',
    '@media (max-width:768px){.ti-msg{width:min(236px,calc(100vw - 16px))}.ti-papel{padding:14px 22px 14px 21px}.ti-head{font-size:18.5px}.ti-body{font-size:15px}.ti-firma{margin-top:8px;font-size:13px;padding-right:34px}.ti-sello{width:30px;height:30px;right:9px}}'
  ].join('');

  var estilo = document.createElement('style');
  estilo.textContent = css;
  document.head.appendChild(estilo);

  var caja = document.createElement('div');
  caja.className = 'ti-msg';
  caja.innerHTML =
    '<div class="ti-card"><div class="ti-papel">' +
    '<div class="ti-head">Queridos Reyes Magos:</div>' +
    '<div class="ti-body"></div>' +
    '<div class="ti-firma">Con cariño, el área de TI</div>' +
    '<span class="ti-sello"></span>' +
    '</div><div class="ti-tail"></div></div>';
  document.body.appendChild(caja);

  var cuerpo = caja.querySelector('.ti-body');
  var indice = 0;
  var ocultador = null;
  var abajo = false;
  var yActual = null;

  function mostrar() {
    cuerpo.textContent = MENSAJES[indice % MENSAJES.length];
    indice++;
    clearTimeout(ocultador);
    caja.classList.add('ti-on');
    ocultador = setTimeout(function () {
      caja.classList.remove('ti-on');
    }, DURACION);
  }

  function posicionar() {
    var cont = document.querySelector('.webmeji-container');
    if (cont) {
      var r = cont.getBoundingClientRect();
      var img = cont.querySelector('img');
      var m = img && /shime(\d+)/.exec(img.getAttribute('src') || '');
      var escala = r.width / ((img && img.naturalWidth) || 280);
      var tope = r.top + (m && TOPES[m[1]] ? TOPES[m[1]] : 20) * escala;
      var w = caja.offsetWidth;
      var h = caja.offsetHeight;
      var cx = r.left + r.width / 2;
      var x = Math.max(8, Math.min(cx - w / 2, window.innerWidth - w - 8));
      var y = tope - h - 2;
      var flip = y < 4;
      if (flip) y = Math.min(r.bottom + 2, window.innerHeight - h - 4);
      if (flip !== abajo) {
        abajo = flip;
        caja.classList.toggle('ti-abajo', flip);
        yActual = null;
      }
      yActual = yActual === null ? y : yActual + (y - yActual) * 0.35;
      var tx = Math.max(18, Math.min(cx - x, w - 18));
      caja.style.setProperty('--ti-tx', tx + 'px');
      caja.style.transform = 'translate(' + Math.round(x) + 'px,' + Math.round(yActual) + 'px)';
    }
    requestAnimationFrame(posicionar);
  }

  requestAnimationFrame(posicionar);
  var iniciado = false;

  function iniciar() {
    if (iniciado) return;
    iniciado = true;
    setTimeout(function () {
      mostrar();
      setInterval(mostrar, INTERVALO);
    }, INICIO);
  }

  window.addEventListener('ingeniero-listo', iniciar);
  setTimeout(iniciar, window.NAVIDAD_INTRO ? 12000 : 0);
})();

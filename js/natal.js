/* ============================================================
   EDIÇÃO ESPECIAL DE NATAL — São Francisco Barbearia
   Script ADITIVO: só injeta duas camadas decorativas (luzes e
   brilhos) no <body>. Não lê nem altera nada do site existente
   (menus, agendamento, carrinho, textos).

   Para desligar: apagar a linha <script src="js/natal.js"> dos .html.
   ============================================================ */
(function () {
  'use strict';
  if (window.__sfNatal) return;
  window.__sfNatal = true;

  function init() {
    var body = document.body;
    if (!body) return;

    /* ---- Luzes de Natal (fio por baixo do cabeçalho) ---- */
    var lights = document.createElement('div');
    lights.className = 'nt-lights';
    lights.setAttribute('aria-hidden', 'true');
    lights.innerHTML = '<i></i><i></i><i></i>';
    body.appendChild(lights);

    /* ---- Brilhos dourados (desligados com "reduzir movimento") ---- */
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    var w = window.innerWidth || 1024;
    var count = w < 640 ? 12 : (w < 1024 ? 18 : 26);
    var layer = document.createElement('div');
    layer.className = 'nt-sparkles';
    layer.setAttribute('aria-hidden', 'true');

    for (var i = 0; i < count; i++) {
      var s = document.createElement('span');
      var size = 7 + Math.random() * 9;                 /* 7–16px */
      var dur = 12 + Math.random() * 14;                /* 12–26s: muito lento */
      s.style.setProperty('--x', (Math.random() * 100).toFixed(1) + '%');
      s.style.setProperty('--s', size.toFixed(1) + 'px');
      s.style.setProperty('--d', dur.toFixed(1) + 's');
      s.style.setProperty('--w', (-Math.random() * dur).toFixed(1) + 's'); /* já em movimento ao carregar */
      s.style.setProperty('--dx', ((Math.random() - 0.5) * 80).toFixed(0) + 'px');
      layer.appendChild(s);
    }
    body.appendChild(layer);

    /* separador fechado/escondido: pausa as animações (poupa bateria) */
    document.addEventListener('visibilitychange', function () {
      layer.style.display = document.hidden ? 'none' : '';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

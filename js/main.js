(function () {
  'use strict';

  /* Cabeçalho: sombra ao rolar */
  var topo = document.getElementById('topo');
  function aoRolar() { topo.classList.toggle('scrolled', window.scrollY > 10); }
  window.addEventListener('scroll', aoRolar, { passive: true });
  aoRolar();

  /* Menu hambúrguer */
  var hamb = document.getElementById('hamb');
  var menu = document.getElementById('menu');
  hamb.addEventListener('click', function () {
    var aberto = menu.classList.toggle('aberto');
    hamb.setAttribute('aria-expanded', aberto);
  });
  menu.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { menu.classList.remove('aberto'); hamb.setAttribute('aria-expanded', 'false'); }
  });

  /* Link ativo no menu conforme a seção visível */
  var links = Array.prototype.slice.call(menu.querySelectorAll('a'));
  var secoes = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  if ('IntersectionObserver' in window) {
    var obsMenu = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (a) { a.classList.toggle('ativo', a.getAttribute('href') === '#' + en.target.id); });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secoes.forEach(function (s) { if (s) obsMenu.observe(s); });
  }

  /* Carrossel do banner */
  var slides = document.querySelectorAll('.banner__slide');
  var dotsBox = document.querySelector('.banner__dots');
  var atual = 0, timer;
  slides.forEach(function (_, i) {
    var b = document.createElement('button');
    b.setAttribute('aria-label', 'Imagem ' + (i + 1));
    b.addEventListener('click', function () { ir(i); });
    dotsBox.appendChild(b);
  });
  var dots = dotsBox.querySelectorAll('button');
  function ir(n) {
    slides[atual].classList.remove('ativo'); dots[atual].classList.remove('ativo');
    atual = (n + slides.length) % slides.length;
    slides[atual].classList.add('ativo'); dots[atual].classList.add('ativo');
    clearInterval(timer); timer = setInterval(function () { ir(atual + 1); }, 5000);
  }
  document.querySelectorAll('.banner > .seta').forEach(function (b) {
    b.addEventListener('click', function () { ir(atual + Number(b.dataset.dir)); });
  });
  ir(0);

  /* Faixa de logos: duplica o grupo para rolar sem emenda */
  var trilho = document.querySelector('.logos__trilho');
  if (trilho) {
    var copia = trilho.firstElementChild.cloneNode(true);
    copia.setAttribute('aria-hidden', 'true');
    trilho.appendChild(copia);
  }

  /* Galerias do portfólio + lightbox */
  var lb = document.getElementById('lb');
  var lbImg = lb.querySelector('img');
  var lbFotos = [], lbI = 0;
  function lbMostra(i) { lbI = (i + lbFotos.length) % lbFotos.length; lbImg.src = lbFotos[lbI]; }
  function lbAbre(fotos, i) { lbFotos = fotos; lbMostra(i); lb.hidden = false; document.body.style.overflow = 'hidden'; }
  function lbFecha() { lb.hidden = true; document.body.style.overflow = ''; }
  lb.querySelector('.lb__fechar').addEventListener('click', lbFecha);
  lb.querySelector('.lb__ant').addEventListener('click', function () { lbMostra(lbI - 1); });
  lb.querySelector('.lb__prox').addEventListener('click', function () { lbMostra(lbI + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) lbFecha(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') lbFecha();
    if (e.key === 'ArrowLeft') lbMostra(lbI - 1);
    if (e.key === 'ArrowRight') lbMostra(lbI + 1);
  });

  document.querySelectorAll('.galeria').forEach(function (g) {
    var fotos = g.dataset.fotos.split(',').map(function (n) { return 'img/' + n.trim() + '.jpg'; });
    var i = 0;
    var imgs = fotos.map(function (src, k) {
      var im = document.createElement('img');
      im.src = src; im.alt = ''; im.loading = 'lazy';
      if (k === 0) im.classList.add('ativo');
      g.appendChild(im); return im;
    });
    var dots = document.createElement('div'); dots.className = 'galeria__dots';
    fotos.forEach(function (_, k) { var s = document.createElement('span'); if (!k) s.className = 'ativo'; dots.appendChild(s); });
    g.appendChild(dots);
    function mostra(n) {
      imgs[i].classList.remove('ativo'); dots.children[i].classList.remove('ativo');
      i = (n + imgs.length) % imgs.length;
      imgs[i].classList.add('ativo'); dots.children[i].classList.add('ativo');
    }
    [['seta seta--esq', '‹', -1], ['seta seta--dir', '›', 1]].forEach(function (c) {
      var b = document.createElement('button');
      b.className = c[0]; b.textContent = c[1]; b.setAttribute('aria-label', c[2] < 0 ? 'Anterior' : 'Próxima');
      b.addEventListener('click', function (e) { e.stopPropagation(); mostra(i + c[2]); });
      g.appendChild(b);
    });
    g.addEventListener('click', function () { lbAbre(fotos, i); });
    /* deslizar no celular */
    var x0 = null;
    g.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    g.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) { mostra(i + (dx < 0 ? 1 : -1)); e.preventDefault(); }
      x0 = null;
    });
  });

  /* Contadores de "Nossos números" e animação de entrada */
  function conta(el) {
    var alvo = Number(el.dataset.target), t0 = null, dur = 2000;
    function passo(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / dur, 1);
      el.textContent = '+' + Math.round(alvo * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
  }
  var contadores = document.querySelectorAll('.contador');
  var revelar = document.querySelectorAll('.cartao, .servico, .como__item, .etapa, .pessoa, .projeto, .dif__grade > div, .zap');
  if (/[?&]estatico\b/.test(location.search)) {
    /* modo para prints: sem animações */
    contadores.forEach(function (c) { c.textContent = '+' + c.dataset.target; });
  } else if ('IntersectionObserver' in window) {
    var obs =new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (!en.isIntersecting) return;
        if (en.target.classList.contains('contador')) conta(en.target);
        else en.target.classList.add('visivel');
        obs.unobserve(en.target);
      });
    }, { threshold: 0.15 });
    contadores.forEach(function (c) { obs.observe(c); });
    revelar.forEach(function (r) { r.classList.add('revela'); obs.observe(r); });
  } else {
    contadores.forEach(function (c) { c.textContent = '+' + c.dataset.target; });
  }
})();

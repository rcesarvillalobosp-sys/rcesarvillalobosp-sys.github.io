(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const NOMBRES = { rf: 'RF y propagación', movil: 'Redes móviles', redes: 'Redes de datos', campo: 'Operación de campo', software: 'Software' };

  function tarjeta(p, i) {
    const links = [`<a href="${p.repo}" target="_blank" rel="noopener">Código</a>`,
      `<a href="${p.pdf}" target="_blank" rel="noopener">PDF</a>`,
      p.demo ? `<a class="demo" href="${p.demo}" target="_blank" rel="noopener">${esc(p.demoTxt || 'Demo en vivo')}</a>` : ''].join('');
    return `<article class="tarjeta" data-f="${p.f.join(' ')}" style="--i:${i}">
      <div class="area mono">${p.f.map(f => NOMBRES[f]).join(' · ')}</div>
      <h3>${esc(p.t)}</h3><p>${esc(p.d)}</p>
      <div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>
      <div class="acciones">${links}</div></article>`;
  }
  $('#rejilla').innerHTML = window.PROYECTOS.map(tarjeta).join('');
  $('#privados').innerHTML = window.PRIVADOS.map(([t, d]) => `<div><b>${esc(t)}</b><span>${esc(d)}</span></div>`).join('');

  document.querySelectorAll('.filtros button').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.filtros button').forEach(x => x.classList.toggle('activo', x === b));
    const f = b.dataset.f;
    document.querySelectorAll('.tarjeta').forEach(t => { t.hidden = f !== 'todos' && !t.dataset.f.split(' ').includes(f); });
  }));

  // contadores
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, n = +el.dataset.n, t0 = performance.now();
    const paso = t => { const k = Math.min(1, (t - t0) / 900); el.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(paso); };
    requestAnimationFrame(paso); io.unobserve(el);
  }), { threshold: .6 });
  document.querySelectorAll('[data-n]').forEach(el => io.observe(el));

  // aparición progresiva
  const io2 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io2.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll('.tarjeta, .linea li, .comp > div').forEach(el => io2.observe(el));

  // fondo: frentes de onda emitidos por "antenas"
  const cv = $('#ondas'), cx = cv.getContext('2d');
  const reducir = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W, H, antenas = [];
  function tam() {
    W = cv.width = innerWidth * devicePixelRatio; H = cv.height = innerHeight * devicePixelRatio;
    cv.style.width = innerWidth + 'px'; cv.style.height = innerHeight + 'px';
    antenas = [[.82, .18], [.12, .62], [.6, .88]].map(([x, y], k) => ({ x: x * W, y: y * H, fase: k * 1.7 }));
  }
  function dibujar(t) {
    cx.clearRect(0, 0, W, H);
    const s = devicePixelRatio, max = Math.hypot(W, H) * .45;
    for (const a of antenas) {
      for (let k = 0; k < 7; k++) {
        const r = ((t / 38 + a.fase * 60 + k * max / 7) % max);
        cx.beginPath(); cx.arc(a.x, a.y, r, 0, Math.PI * 2);
        cx.strokeStyle = `rgba(150, 204, 62, ${0.16 * (1 - r / max)})`; cx.lineWidth = 1.2 * s; cx.stroke();
      }
      cx.beginPath(); cx.arc(a.x, a.y, 3 * s, 0, Math.PI * 2); cx.fillStyle = 'rgba(190, 240, 90, .55)'; cx.fill();
    }
    if (!reducir) requestAnimationFrame(dibujar);
  }
  addEventListener('resize', tam); tam(); requestAnimationFrame(dibujar);
})();

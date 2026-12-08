(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const WA = 'https://wa.me/5586995934227?text=';
const brl = n => 'R$ ' + n.toLocaleString('pt-BR');
const state = { rent: 600, quiz: {} };

/* ---------- fundo: seda verde fluida (WebGL), reage ao toque ---------- */
(function silk() {
  const c = $('#silk'); if (RM) return;
  const gl = c.getContext('webgl', { antialias: false, alpha: false }); if (!gl) return;
  const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const fs = `precision mediump float;uniform vec2 r;uniform float t;uniform vec2 m;uniform float s;
  void main(){vec2 u=gl_FragCoord.xy/r;vec2 q=u*vec2(r.x/r.y,1.)*1.6;q.y+=s*.35;
  float d=distance(u,m);q+=.10*vec2(sin(d*9.-t*1.6),cos(d*9.-t*1.6))*smoothstep(.5,0.,d);
  for(float i=1.;i<5.;i++){q.x+=.45/i*sin(i*2.1*q.y+t*.33+i*1.7);q.y+=.42/i*cos(i*1.8*q.x+t*.27+i*.6);}
  float v=.5+.5*sin(q.x*1.5+q.y*1.2);float w=.5+.5*sin(q.y*2.3-q.x*.7+t*.2);
  vec3 a=vec3(.004,.18,.03),b=vec3(.004,.325,.043),c=vec3(0.,.54,.012),e=vec3(.39,.83,.46);
  vec3 col=mix(a,b,smoothstep(0.,.55,v));col=mix(col,c,smoothstep(.45,.95,v)*.85);col=mix(col,e,pow(w*v,5.)*.45);
  gl_FragColor=vec4(col,1.);}`;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = n => gl.getUniformLocation(pr, n), ur = U('r'), ut = U('t'), um = U('m'), us = U('s');
  let mx = .5, my = .5, tx = .5, ty = .5;
  const size = () => { const k = Math.min(devicePixelRatio || 1, 1.5) * .5; c.width = innerWidth * k | 0; c.height = innerHeight * k | 0; gl.viewport(0, 0, c.width, c.height); };
  size(); addEventListener('resize', size);
  addEventListener('pointermove', e => { tx = e.clientX / innerWidth; ty = 1 - e.clientY / innerHeight; }, { passive: true });
  addEventListener('pointerdown', e => { tx = e.clientX / innerWidth; ty = 1 - e.clientY / innerHeight; }, { passive: true });
  let on = true; document.addEventListener('visibilitychange', () => { on = !document.hidden; if (on) requestAnimationFrame(loop); });
  function loop(now) { if (!on) return; mx += (tx - mx) * .06; my += (ty - my) * .06;
    gl.uniform2f(ur, c.width, c.height); gl.uniform1f(ut, now / 1000); gl.uniform2f(um, mx, my); gl.uniform1f(us, scrollY / Math.max(1, innerHeight));
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); requestAnimationFrame(loop); }
  requestAnimationFrame(loop);
})();

/* ---------- abertura: a senha é 480 ---------- */
const gate = $('#gate');
function enter(fast) {
  if (gate.classList.contains('open')) return;
  const go = () => { gate.classList.add('open'); document.body.classList.add('ready'); rollStart($('#roll480')); setTimeout(mascLoop, 2600); };
  if (fast) return go();
  $('#d3').textContent = '0'; $('#d3').classList.remove('wait'); $('#k0').classList.remove('pulse');
  gate.classList.add('ok'); $('.gate-h').textContent = 'Destravou. Pode entrar.';
  setTimeout(() => gate.classList.add('unl'), 420); setTimeout(go, 1250);
}
$('#k0').addEventListener('click', () => enter(false));
$('#skip').addEventListener('click', () => enter(true));

/* ---------- títulos palavra a palavra + entradas ---------- */
$$('.t2').forEach(h => { let i = 0; $$('span,b', h).forEach(el => { el.innerHTML = el.textContent.split(' ').map(w => `<span class="w" style="transition-delay:${(i++) * 90}ms">${w}</span>`).join(' '); }); });
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .18 });
$$('.rv,.rv-s,.t2,.map').forEach((el, i) => { if (el.classList.contains('rv')) el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });

/* ---------- menu: acende sozinho + barra de progresso ---------- */
const links = $$('.menu a'), secs = $$('main .sec');
const owner = { inicio: 'inicio', casa: 'casa', smart: 'casa', aluguel: 'aluguel', passos: 'aluguel', consigo: 'consigo', onde: 'onde', entregues: 'onde', duvidas: 'contato', contato: 'contato' };
let curSec = 'inicio';
function onScroll() {
  const mid = innerHeight * .42; let cur = secs[0];
  for (const s of secs) if (s.getBoundingClientRect().top <= mid) cur = s;
  curSec = cur.id; links.forEach(a => a.classList.toggle('on', a.dataset.s === owner[cur.id]));
  const max = document.documentElement.scrollHeight - innerHeight;
  $('#menuBar').style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  trackUpdate();
}
addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll);

/* ---------- número que rola dígito a dígito ---------- */
$$('.roll i').forEach(i => { i.textContent = '0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n0\n1\n2\n3\n4\n5\n6\n7\n8\n9'; });
function rollStart(el) { $$('i', el).forEach(i => { i.style.transform = `translateY(-${(10 + +i.dataset.d) / 20 * 100}%)`; }); }
new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { rollStart(e.target); o.disconnect(); } }), { threshold: .6 }).observe($('#roll500'));

/* ---------- fotos passando (capa e sala) ---------- */
function slides(box, ms) { const im = $$('img', box), dots = $('.dots', box); let k = 0;
  if (dots) im.forEach((_, i) => { const b = document.createElement('b'); if (!i) b.className = 'on'; dots.appendChild(b); });
  if (RM || im.length < 2) return;
  setInterval(() => { im[k].classList.remove('on'); if (dots) dots.children[k].classList.remove('on'); k = (k + 1) % im.length; im[k].classList.add('on'); if (dots) dots.children[k].classList.add('on'); }, ms); }
slides($('#heroSlides'), 3200); slides($('#roomSlides'), 3600);

/* ---------- aviso de Natal: some sozinho depois de 15/12/2026 ---------- */
if (Date.now() > new Date('2026-12-15T23:59:59-03:00').getTime()) $('#xmas').remove();
else $('#xmasX').addEventListener('click', () => $('#xmas').remove());

/* ---------- balões de vidro: derivam e desviam do dedo ---------- */
const BAL = [
  ['bed', '2 quartos', 'img/int-quarto.webp', 'Dois quartos com janela.', ''],
  ['shower', '1 banheiro', '', 'Banheiro social.', ''],
  ['cooking-pot', 'Cozinha americana', 'img/int-cozinha.webp', 'Bancada, pia e parede revestida em cerâmica.', ''],
  ['armchair', 'Sala de estar e jantar', 'img/int-sala.webp', 'Sala e jantar integrados com a cozinha.', ''],
  ['house-line', 'Varanda', 'img/casa-frente.webp', 'Varanda coberta na frente da casa.', ''],
  ['t-shirt', 'Área de serviço', '', 'Área de serviço coberta.', ''],
  ['ruler', '52,72 m²', 'img/int-balcao.webp', 'De área construída.', 'Medida das casas do Mirante dos Altos II.'],
  ['lock-key', 'Fechadura eletrônica', 'img/int-porta.webp', 'Você digita a senha e a porta destrava.', 'Padrão nas casas do Mirante dos Altos.'],
  ['toggle-right', 'Interruptores inteligentes', '', 'A luz obedece à sua voz.', 'Padrão nas casas do Mirante dos Altos.'],
  ['speaker-hifi', 'Alexa de brinde', '', 'Presente da Moreira para a sua casa.', 'Nas casas do Mirante dos Altos.']
];
(function balloons() {
  const sky = $('#sky'), card = $('#bcard'); let W = sky.clientWidth, H = sky.clientHeight;
  const bs = BAL.map((b, i) => {
    const el = document.createElement('button'); el.className = 'bal'; el.innerHTML = `<span><i class="ph ph-${b[0]}"></i>${b[1]}</span>`;
    const r = 46 + (b[1].length > 14 ? 12 : 0) + (i % 3) * 4; el.style.width = el.style.height = r * 2 + 'px'; sky.appendChild(el);
    const o = { el, r, x: r + Math.random() * (W - 2 * r), y: r + (i / BAL.length) * (H - 2 * r), vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4, ph: Math.random() * 6 };
    el.addEventListener('click', () => open(b, o)); o.hx = (i % 3 + .5) / 3 * W + (i % 2 ? 14 : -14); o.hy = (Math.floor(i / 3) + .5) / 4 * H; o.x = o.hx; o.y = o.hy; return o;
  });
  let px = -999, py = -999;
  const pt = e => { const q = sky.getBoundingClientRect(); px = e.clientX - q.left; py = e.clientY - q.top; };
  sky.addEventListener('pointermove', pt, { passive: true }); sky.addEventListener('pointerdown', pt, { passive: true });
  sky.addEventListener('pointerleave', () => { px = py = -999; });
  addEventListener('resize', () => { W = sky.clientWidth; H = sky.clientHeight; });
  let vis = false; new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis) requestAnimationFrame(step); }).observe(sky);
  function step(t) {
    if (!vis) return;
    for (const a of bs) {
      a.vx += Math.sin(t / 1500 + a.ph) * .014 + Math.sin(t / 4300 + a.ph * 2) * .008; a.vy += Math.cos(t / 1800 + a.ph) * .014 + Math.cos(t / 3700 + a.ph * 3) * .008;
      a.vx += (a.hx - a.x) * .0007; a.vy += (a.hy - a.y) * .0007;
      for (const b of bs) if (a !== b) { const ex = a.x - b.x, ey = a.y - b.y, e = Math.hypot(ex, ey), m = a.r + b.r + 4; if (e < m && e > .1) { const f = (m - e) / m * .16; a.vx += ex / e * f; a.vy += ey / e * f; } }
      a.vx *= .975; a.vy *= .975; const sp = Math.hypot(a.vx, a.vy); if (sp > .95) { a.vx *= .95 / sp; a.vy *= .95 / sp; }
      a.x += a.vx; a.y += a.vy;
      if (a.x < a.r) { a.x = a.r; a.vx = Math.abs(a.vx) * .7; } if (a.x > W - a.r) { a.x = W - a.r; a.vx = -Math.abs(a.vx) * .7; }
      if (a.y < a.r) { a.y = a.r; a.vy = Math.abs(a.vy) * .7; } if (a.y > H - a.r) { a.y = H - a.r; a.vy = -Math.abs(a.vy) * .7; }
      a.el.style.transform = `translate(${a.x - a.r}px,${a.y - a.r}px)`;
    }
    if (!RM) requestAnimationFrame(step);
  }
  if (RM) { vis = true; step(0); vis = false; }
  function open(b, o) {
    o.el.classList.remove('pop'); void o.el.offsetWidth; o.el.classList.add('pop');
    const img = $('#bcardImg'); if (b[2]) { img.src = b[2]; img.alt = b[1] + ', casa da Moreira & Sousa'; img.hidden = false; } else img.hidden = true;
    $('#bcardH').textContent = b[1]; $('#bcardP').textContent = b[3]; $('#bcardS').textContent = b[4];
    const sr = sky.getBoundingClientRect(), pr = sky.parentElement.getBoundingClientRect();
    card.style.top = Math.max(sr.top - pr.top + 8, Math.min(o.y + (sr.top - pr.top) - 160, pr.height - 420)) + 'px';
    card.style.setProperty('--ox', (o.x / W * 100) + '%'); card.style.setProperty('--oy', '40%');
    card.hidden = true; void card.offsetWidth; card.hidden = false;
  }
  $('#bcardX').addEventListener('click', () => { card.hidden = true; });
})();

/* ---------- casa inteligente: segura e pede a luz ---------- */
(function voice() {
  const mic = $('#mic'), wave = $('#wave'), room = $('#room'), txt = $('#voiceT'), tag = $('#roomTag');
  for (let i = 0; i < 26; i++) wave.appendChild(document.createElement('b'));
  const bars = $$('b', wave); let held = false, t0 = 0, raf = 0, lit = false;
  function tick(t) {
    const k = held ? 1 : .12;
    bars.forEach((b, i) => { b.style.height = (8 + k * (30 + 55 * Math.abs(Math.sin(t / 130 + i * .7) * Math.cos(t / 210 + i * .3)))) + '%'; });
    if (held && t - t0 > 1100) { held = false; mic.classList.remove('hold'); lit = !lit; room.classList.toggle('lit', lit);
      tag.textContent = lit ? 'Luz acesa' : 'Luz apagada'; txt.textContent = lit ? '"Alexa, acende a luz da sala." Pronto. Segure de novo para apagar.' : 'Apagou. Segure de novo para acender.'; }
    raf = requestAnimationFrame(tick);
  }
  const down = e => { e.preventDefault(); held = true; t0 = performance.now(); mic.classList.add('hold'); txt.textContent = 'Ouvindo... continue segurando'; };
  const up = () => { if (held) { held = false; mic.classList.remove('hold'); txt.textContent = 'Segure um pouco mais para pedir a luz'; } };
  mic.addEventListener('pointerdown', down); addEventListener('pointerup', up); mic.addEventListener('pointercancel', up);
  mic.addEventListener('contextmenu', e => e.preventDefault());
  mic.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !held) down(e); }); mic.addEventListener('keyup', up);
  new IntersectionObserver(es => { cancelAnimationFrame(raf); if (es[0].isIntersecting && !RM) raf = requestAnimationFrame(tick); }).observe(wave);
  const ml = $('#minilock');
  ml.addEventListener('click', () => { const on = !ml.classList.contains('on'); ml.classList.toggle('on', on); ml.setAttribute('aria-pressed', on);
    $$('.ml-dots b', ml).forEach((d, i) => { d.style.transitionDelay = (on ? i * 110 : 0) + 'ms'; });
    $('.ml-t', ml).textContent = on ? 'Senha certa. Porta destravada.' : 'Digite a senha e a porta destrava. Toque para testar.'; });
})();

/* ---------- aluguel: recibo que a impressora solta ---------- */
(function rent() {
  const inp = $('#rent'), out = $('#rentOut'), paper = $('#paper'), stamp = $('#stamp'); let tm;
  function upd(print) {
    const v = +inp.value; state.rent = v; out.textContent = brl(v);
    inp.style.setProperty('--p', ((v - inp.min) / (inp.max - inp.min) * 100) + '%');
    $('#r1').textContent = brl(v * 12); $('#r5').textContent = brl(v * 60); $('#r10').textContent = brl(v * 120);
    if (print) { stamp.classList.remove('hit'); paper.style.animation = 'none'; void paper.offsetWidth; paper.style.animation = ''; clearTimeout(tm); tm = setTimeout(() => stamp.classList.add('hit'), 950); }
  }
  inp.addEventListener('input', () => upd(false)); inp.addEventListener('change', () => upd(true));
  upd(false);
  new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { upd(true); o.disconnect(); } }, { threshold: .5 }).observe(paper);
})();

/* ---------- passos: a chave anda no trilho conforme a rolagem ---------- */
const track = $('#track'), lis = $$('#track li'), keyico = $('#keyico'), railFill = $('#railFill');
function trackUpdate() {
  const r = track.getBoundingClientRect(); if (r.bottom < -50 || r.top > innerHeight + 50) return;
  const p = Math.max(0, Math.min(1, (innerHeight * .62 - r.top) / r.height));
  railFill.style.height = p * 100 + '%'; keyico.style.top = p * 100 + '%';
  const y = r.top + p * r.height; let last = false;
  lis.forEach((li, i) => { const on = li.getBoundingClientRect().top + 20 < y || (i === 0 && p > .02); li.classList.toggle('on', on); if (i === lis.length - 1) last = on; });
  keyico.classList.toggle('turn', last);
}

/* ---------- triagem: um toque por pergunta, nada rola sozinho ---------- */
const qs = $$('.q');
qs.forEach(q => $$('button', q).forEach(b => b.addEventListener('click', () => {
  $$('button', q).forEach(x => x.classList.toggle('on', x === b)); state.quiz[q.dataset.k] = b.textContent;
  const left = qs.length - Object.keys(state.quiz).length;
  $('#vdCount').textContent = left > 1 ? `Faltam ${left} respostas` : left === 1 ? 'Falta 1 resposta' : '';
  $('#verdict').classList.toggle('ok', left === 0);
})));

/* ---------- onde: alfinetes, cidades, galerias e régua ---------- */
const pins = $$('.pin'), cps = $$('.cp');
function city(c) { pins.forEach(p => p.classList.toggle('on', p.dataset.c === c)); cps.forEach(p => p.classList.toggle('on', p.dataset.c === c)); }
pins.forEach(p => p.addEventListener('click', () => city(p.dataset.c))); city('Altos');
$$('.peek').forEach(b => b.addEventListener('click', () => { const w = b.closest('.emp').querySelector('.gal-w'); const o = !w.classList.contains('open'); w.classList.toggle('open', o); b.setAttribute('aria-expanded', o); }));
$('#tapeIn').addEventListener('input', e => { const p = +e.target.value; $('#tapeFill').style.width = p + '%'; $('#tapeV').textContent = (52.72 * p / 100).toFixed(2).replace('.', ',') + ' m²'; });

/* ---------- chaves entregues: painéis pendurados que balançam ao arrastar ---------- */
$$('.hp').forEach(h => { let sx = null, moved = false;
  h.addEventListener('pointerdown', e => { sx = e.clientX; moved = false; });
  h.addEventListener('pointermove', e => { if (sx === null) return; const d = e.clientX - sx; if (Math.abs(d) > 6) moved = true; h.style.setProperty('--rot', Math.max(-16, Math.min(16, d / 5)) + 'deg'); });
  const end = () => { sx = null; h.style.transition = 'rotate 1.2s cubic-bezier(.3,2.2,.4,1)'; h.style.setProperty('--rot', '0deg'); setTimeout(() => { h.style.transition = ''; }, 1250); };
  h.addEventListener('pointerup', end); h.addEventListener('pointerleave', end); h.addEventListener('pointercancel', end);
  h.addEventListener('click', e => { if (moved) e.preventDefault(); });
});

/* ---------- dúvidas ---------- */
$$('.qa button').forEach(b => b.addEventListener('click', () => { const q = b.parentElement, o = !q.classList.contains('open'); q.classList.toggle('open', o); b.setAttribute('aria-expanded', o); }));
new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { setTimeout(() => $('.qa button').click(), 700); o.disconnect(); } }, { threshold: .4 }).observe($('.qa'));

/* ---------- WhatsApp: sempre em linhas separadas ---------- */
function msg(a) {
  const L = ['Olá, equipe Moreira & Sousa!', 'Vim pelo link do Instagram.'], k = a.dataset.wa;
  if (k === 'quiz') { for (const [q, v] of Object.entries(state.quiz)) L.push(`${q}: ${v}`); L.push(`Aluguel hoje: ${brl(state.rent)}`, 'Quero fazer minha simulação.'); }
  else if (k === 'rent') L.push(`Aluguel hoje: ${brl(state.rent)}`, 'Quero fazer minha simulação.');
  else if (k === 'visita') L.push(`Empreendimento: ${a.dataset.emp}`, 'Quero agendar uma visita.');
  else if (k === 'cidade') L.push(`Cidade: ${a.dataset.emp}`, 'Quero ver as casas disponíveis.');
  else if (k === 'equipe') L.push('Quero falar com a equipe.');
  else L.push('Quero fazer minha simulação.');
  return WA + encodeURIComponent(L.join('\n'));
}
const refreshWA = () => $$('a.wa').forEach(a => { a.href = msg(a); });
document.addEventListener('input', refreshWA); document.addEventListener('click', () => setTimeout(refreshWA, 0));
$$('a.wa').forEach(a => { a.target = '_blank'; a.rel = 'noopener'; a.href = msg(a); a.addEventListener('pointerdown', () => { a.href = msg(a); }); a.addEventListener('click', () => { a.href = msg(a); }); });

/* ---------- mascote MS: só nos cantos, sai pelo mesmo lado, reaparece no lado oposto ---------- */
const masc = $('#masc'), corners = ['bl', 'tr', 'br', 'tl']; let mi = 0;
function mascLoop() {
  if (RM) return;
  let c = corners[mi++ % 4]; if (curSec === 'inicio' && c[0] === 'b') c = 't' + c[1]; masc.className = 'masc ' + c;
  $('#mascT').textContent = ($('#' + curSec) || secs[0]).dataset.say || '';
  requestAnimationFrame(() => requestAnimationFrame(() => masc.classList.add('show')));
  setTimeout(() => masc.classList.remove('show'), 4200); setTimeout(mascLoop, 6400);
}
onScroll();
})();

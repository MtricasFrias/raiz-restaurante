/* Lo que está vivo en la página: raíces que crecen, platos que se sirven, luces que se prenden. */
const ahorra = !!navigator.connection?.saveData, SALE = 'cubic-bezier(.16,1,.3,1)', movil = () => innerWidth < 900;
const espera = ms => new Promise(r => setTimeout(r, ms));
const alVer = (el, hace, umbral) => new IntersectionObserver((e, o) => { if (e.some(x => x.isIntersecting)) { o.disconnect(); hace(); } }, {threshold: umbral}).observe(el);

/* ---------- raíces: siempre la misma semilla, así crecen igual en cada visita ---------- */
const azar = s => () => (s = s * 16807 % 2147483647) / 2147483647;
function curva(K) {   // pasa por todos los puntos, un punto cada 6 px
  const P = [];
  for (let i = 0; i < K.length - 1; i++) {
    const a = K[i - 1] || K[i], b = K[i], c = K[i + 1], d = K[i + 2] || c, m = Math.max(2, Math.round(Math.hypot(c[0] - b[0], c[1] - b[1]) / 6));
    for (let j = 0; j < m; j++) { const t = j / m, t2 = t * t, t3 = t2 * t; P.push([0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t3))); }
  }
  return P.concat([K.at(-1)]);
}
function camino(A, B, onda, r) {   // de A a B con vaivén; llega exacto
  const L = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, n = Math.max(2, Math.round(L / 80)), nx = (A[1] - B[1]) / L, ny = (B[0] - A[0]) / L, K = [];
  for (let i = 0; i <= n; i++) { const u = i / n, d = i && i < n ? (r() - .5) * onda : 0; K.push([A[0] + (B[0] - A[0]) * u + nx * d, A[1] + (B[1] - A[1]) * u + ny * d]); }
  return curva(K);
}
function raiz(S, P, w0, w1, r, t = 0, nivel = 2, cada = 70, largo = 120, v = 1) {   // S: trozos [x0, y0, x1, y1, grosor, cuándo]. v: qué tan lento crece
  const N = P.length - 1; let falta = cada * (.3 + r() * .5);
  for (let i = 0; i < N; i++) {
    const [x0, y0] = P[i], [x1, y1] = P[i + 1], d = Math.hypot(x1 - x0, y1 - y0), u = i / N, w = w1 + (w0 - w1) * (1 - u) ** 1.7;
    S.push([x0, y0, x1, y1, w, t]); t += d * v; falta -= d;
    if (nivel && falta < 0 && u < .9) {
      falta = cada * (.55 + r() * .9); const g = Math.atan2(y1 - y0, x1 - x0) + (r() < .5 ? -1 : 1) * (.45 + r() * .55), l = largo * (.45 + r() * .75) * (1 - u * .5);
      raiz(S, camino([x1, y1], [x1 + Math.cos(g) * l, y1 + Math.sin(g) * l], l * .55, r), Math.max(w * .55, 1.2), .5, r, t, nivel - 1, cada * .5, l * .5, v);
    }
  }
  return t;
}
function lienzo(cv, W, H) {
  const k = Math.min(devicePixelRatio || 1, movil() ? 2 : 1.5), c = cv.getContext('2d'); cv.width = Math.round(W * k); cv.height = Math.round(H * k);
  c.scale(k, k); c.lineCap = 'round'; c.strokeStyle = getComputedStyle(cv).color; return c;
}
function pinta(c, S, a, b) { for (let i = a; i < b; i++) { const s = S[i]; c.lineWidth = s[4]; c.beginPath(); c.moveTo(s[0], s[1]); c.lineTo(s[2], s[3]); c.stroke(); } }
const baja = W => W < 900 ? 11 : W * .5;   // por aquí pasa la raíz principal de la portada a la historia

/* ---------- portada: la mesa redonda, las raíces y el plato que se está sirviendo ---------- */
const H0 = $('#portada'), RED = $('#redonda');
function raicesPortada(ms) {
  const W = H0.clientWidth, H = H0.clientHeight, m = W < 900, R = RED.offsetWidth / 2, cx = RED.offsetLeft, cy = RED.offsetTop, r = azar(41), S = [], c = lienzo($('#r-hero'), W, H), X = baja(W);
  const orilla = g => [cx + Math.cos(g * Math.PI / 180) * R * .97, cy + Math.sin(g * Math.PI / 180) * R * .97];
  const A = m ? [[24, .42], [44, .5], [66, .3], [112, .26], [128, .3], [154, .4], [205, .3], [228, .34], [312, .34], [338, .3]]   // grados y largo de cada raíz
    : [[6, .36], [30, .44], [55, .4], [82, .3], [104, .34], [146, .42], [170, .3], [196, .3], [222, .44], [246, .4], [270, .3], [296, .36], [320, .42], [344, .34]];
  const z = m ? 14 : 62, TX = $$('.hero h1 span, .hero-t p, .hero-t .bt').map(e => [e.offsetLeft - z, e.offsetTop - z, e.offsetLeft + e.offsetWidth + z, e.offsetTop + e.offsetHeight + z]), tapa = (x, y) => y > H - 12 || TX.some(t => x > t[0] && y > t[1] && x < t[2] && y < t[3]);
  for (const [g, l] of A) {   // cada raíz se acorta hasta que no toque las letras ni se corte abajo
    const b = g * Math.PI / 180 + (r() - .5) * .5, p = orilla(g); let L = R * 2 * l; while (L > R * .12 && [1, .7, .45].some(k => tapa(p[0] + Math.cos(b) * L * k, p[1] + Math.sin(b) * L * k))) L *= .86;
    if (L < R * .24) continue;   // muy corta parece una espina
    raiz(S, camino(p, [p[0] + Math.cos(b) * L, p[1] + Math.sin(b) * L], L * .3, r), R * .075, .8, r, 0, 2, 64, L * .5);
  }
  const p = orilla(m ? 140 : 122), K = m ? [p, [X + 14, p[1] + 40], [X - 6, p[1] + 128], [X - 4, (p[1] + H) / 2 + 60], [X, H]] : [p, [p[0] - 60, p[1] + 34], [(p[0] + X) / 2 - 26, H - 46], [X, H]];
  raiz(S, curva(K), R * .085, m ? 6 : 13, r, 0, 2, 74, m ? 36 : 90);
  S.sort((a, b) => a[5] - b[5]); if (!ms) return pinta(c, S, 0, S.length);
  const T = S.at(-1)[5]; let i = 0, t0;
  const paso = t => { t0 ??= t; const u = Math.min(1, (t - t0) / ms), hasta = u < 1 ? T * (1 - (1 - u) ** 2.2) : Infinity; let j = i; while (j < S.length && S[j][5] <= hasta) j++; pinta(c, S, i, j); i = j; if (u < 1) requestAnimationFrame(paso); };
  requestAnimationFrame(paso);
}

const MESA = [{id: 'pasta-casa', n: 'Pasta de la casa'}, {id: 'salmon'}, {id: 'punta-anca'}].map(x => ({...x, n: x.n || P[x.id].n})), VID = {};
let en = 0, parado = quieto || ahorra, seve = true, reloj = 0, sinVideo = false;
$('#orilla').innerHTML = MESA.map((x, i) => `<button type="button" style="--i:${i}" data-i="${i}" aria-label="Servir: ${x.n}"><img src="img/portada/${x.id}-mini.webp" width="168" height="168" alt=""><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48" pathLength="1"/></svg></button>`).join('')
  + '<button type="button" class="pausa"><i></i></button><button type="button" class="ahora"></button>';
const PL = $$('#orilla [data-i]'), PAU = $('#orilla .pausa'), AHO = $('#orilla .ahora'), hojas = Array.from({length: 14}, () => H0.appendChild(Object.assign(document.createElement('i'), {className: 'vuela', ariaHidden: 'true'})));
const avance = v => PL.forEach((b, i) => { b.querySelector('circle').style.strokeDashoffset = i === en ? 1 - v : 1; });
function marca() {
  PL.forEach((b, i) => b.setAttribute('aria-pressed', i === en)); AHO.textContent = MESA[en].n; AHO.setAttribute('aria-label', `${MESA[en].n}. Ver en la carta`); avance(0);
  PAU.classList.toggle('parado', parado); H0.classList.toggle('quieta', parado); PAU.setAttribute('aria-label', parado ? 'Seguir sirviendo' : 'Pausar');
}
function trae(i) {   // el video de cada plato se pide una sola vez, cuando le toca
  const {id} = MESA[i]; if (VID[id]) return VID[id];
  const v = VID[id] = Object.assign(document.createElement('video'), {muted: true, playsInline: true, preload: 'auto', src: `clips/portada-${id}.mp4`}); v.tabIndex = -1;
  v.onplaying = () => v.parentNode?.classList.add('va'); v.onended = () => MESA[en].id === id && turno();
  v.ontimeupdate = () => { if (v.parentNode && MESA[en].id === id && v.duration) { avance(v.currentTime / v.duration); if (v.currentTime > 3) trae((en + 1) % 3); } };
  return v;
}
const ORI = $('#orilla'), mirando = () => ORI.querySelector(':focus-visible') || (matchMedia('(hover: hover)').matches && ORI.matches(':hover'));
const turno = () => { if (parado) return; if (mirando()) reloj = setTimeout(turno, 900); else sirve((en + 1) % 3); };   // con el puntero o el foco en la orilla, espera
function anda() {   // pone a andar el plato que está servido
  clearTimeout(reloj); if (parado || !seve) return VID[MESA[en].id]?.pause();
  const pl = RED.lastElementChild, v = trae(en); if (v.parentNode !== pl) { v.currentTime = 0; pl.append(v); }
  if (sinVideo) reloj = setTimeout(turno, 5200); else v.play().catch(e => { if (e.name === 'NotAllowedError') { sinVideo = true; anda(); } });
}
function soplo(x, y) {   // las hojas de la mesa se levantan cuando cambia el plato
  const R = RED.offsetWidth / 2, a = Math.atan2(y, x) * 180 / Math.PI, r = Math.random;
  hojas.forEach((el, k) => {
    const g = a + (r() - .5) * 50, v = (k % 2 ? 1 : -1) * (90 + r() * 110), z = .5 + r() * .8;
    el.animate([{opacity: 0, transform: `rotate(${g}deg) translateX(${R * (.75 + r() * .3)}px) rotate(${r() * 360}deg) scale(${z * .4})`}, {opacity: 1, offset: .22}, {opacity: 1, offset: .6},
      {opacity: 0, transform: `rotate(${g + v}deg) translateX(${R * (1.05 + r() * .45)}px) rotate(${r() * 720 - 360}deg) scale(${z})`}], {duration: 1300 + r() * 900, delay: k * 28, easing: 'cubic-bezier(.3,.2,.3,1)'});
  });
}
function sirve(i) {   // el plato nuevo sale de su puesto en la orilla y se posa en la mesa
  if (i === en) return;
  const viejos = [...RED.children], pl = document.createElement('div'), r = RED.getBoundingClientRect(), q = PL[i].getBoundingClientRect(), x = (q.left + q.width / 2 - r.left) / r.width * 100, y = (q.top + q.height / 2 - r.top) / r.height * 100;
  pl.className = 'plano'; pl.innerHTML = `<img src="img/portada/${MESA[i].id}.webp" width="720" height="720" alt="">`; VID[MESA[en].id]?.pause(); en = i; marca(); RED.append(pl);
  if (!quieto) { pl.firstChild.animate([{transform: 'rotate(-42deg) scale(1.3)'}, {transform: 'none'}], {duration: 1150, easing: SALE}); soplo(x - 50, y - 50); }
  const abre = pl.animate([{clipPath: `circle(0% at ${x}% ${y}%)`}, {clipPath: `circle(118% at ${x}% ${y}%)`}], {duration: quieto ? 1 : 950, easing: 'cubic-bezier(.6,0,.2,1)'});
  abre.finished.then(() => { viejos.forEach(e => { e.classList.remove('va'); e.remove(); }); if (RED.lastElementChild === pl) anda(); });
}
$('#orilla').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b === PAU) { parado = !parado; if (!parado) sinVideo = false; marca(); anda(); }
  else if (b === AHO) { const {id} = MESA[en]; if (P[id]) abre(id); else { ve(5, false); $('#carta').scrollIntoView(); } }
  else sirve(+b.dataset.i);
};
new IntersectionObserver(e => { seve = e.at(-1).isIntersecting; if (H0.classList.contains('viva')) anda(); }, {threshold: .15}).observe(RED);
document.addEventListener('visibilitychange', () => { if (document.hidden) VID[MESA[en].id]?.pause(); else if (seve) anda(); });
if (!quieto && matchMedia('(hover: hover) and (pointer: fine)').matches) H0.addEventListener('pointermove', e => { const l = $('.suelo img').style; l.setProperty('--lx', (e.clientX / innerWidth - .7) * 70 + 'px'); l.setProperty('--ly', (e.clientY / innerHeight - .5) * 60 + 'px'); });
marca(); raicesPortada(quieto ? 0 : 2800);
(document.readyState === 'complete' ? Promise.resolve() : new Promise(r => addEventListener('load', r, {once: true}))).then(async () => {
  H0.classList.add('viva'); if (parado) return; MESA.slice(1).forEach(x => { new Image().src = `img/portada/${x.id}.webp`; }); await espera(900); anda();
});

/* ---------- por qué Raíz: la raíz de la mesa baja con la página y en cada rama abre una hoja ---------- */
const HI = $('#historia'), HO = $$('#historia .hoja'); let hist = null, cuadro = 0;
function raicesHistoria() {
  const W = HI.clientWidth, H = HI.clientHeight, m = W < 900, r = azar(73), S = [], X = baja(W), fin = H - (m ? 104 : 150), K = [[X, -4]], T = [0];
  for (let y = m ? 150 : 200, k = 0; y < fin - 90; y += m ? 165 : 220, k++) K.push([X + (k % 2 ? -1 : 1) * (m ? 2 + r() * 4 : 12 + r() * 26), y]);
  K.push([X + (m ? 14 : 0), fin]);
  const M = curva(K), g0 = m ? 6 : 13, g1 = m ? 4.4 : 9; for (let i = 1; i < M.length; i++) T[i] = T[i - 1] + Math.hypot(M[i][0] - M[i - 1][0], M[i][1] - M[i - 1][1]);
  raiz(S, M, g0, g1, r, 0, 2, m ? 80 : 74, m ? 26 : 140);
  const brotes = HO.map(el => {   // una rama hasta la punta de cada hoja
    const x1 = el.offsetLeft + el.offsetWidth * .52, y1 = el.offsetTop + 6, i = Math.max(0, M.findIndex(p => p[1] > y1 - (m ? 58 : 118))), [x, y] = M[i], d = x1 - x;
    return {el, t: raiz(S, curva([[x, y], [x + d * .3, y + (m ? 9 : 24)], [x + d * .8, y1 - (m ? 30 : 56)], [x1, y1]]), m ? 4 : 7.5, 2.6, r, T[i], 1, 74, m ? 30 : 76, .5)};
  });
  const [px, py] = M.at(-1), tf = T.at(-1), A = m ? [[-.02, .97], [.22, .9], [.46, .98], [.7, .86], [1.02, .95]] : [[.02, .7], [.14, .93], [.27, .8], [.39, .98], [.5, 1.02], [.6, .97], [.72, .8], [.85, .94], [.99, .72]];
  for (const [a, b] of A) raiz(S, camino([px, py], [a * W, py + (H - py) * b], m ? 40 : 90, r), g1 * (m ? .95 : .8), .8, r, tf, 2, m ? 46 : 70, m ? 44 : 110, .55);   // al final se abre en la tierra
  S.sort((a, b) => a[5] - b[5]); hist = {S, M, T, brotes, tf, c: lienzo($('#r-his'), W, H), i: 0, k: 0, va: hist ? hist.va / hist.S.at(-1)[5] * S.at(-1)[5] : 0}; crece();
}
function crece() {   // dibuja lo que falta hasta donde va la lectura; nunca se devuelve
  cuadro = 0; const h = hist; if (!h) return; const y = innerHeight * .78 - HI.getBoundingClientRect().top, tope = h.S.at(-1)[5], N = h.M.length - 1; while (h.k < N && h.M[h.k + 1][1] <= y) h.k++;
  const meta = quieto ? tope : y < 0 ? 0 : h.k < N ? h.T[h.k] : Math.min(tope, h.tf + Math.max(0, y - h.M[N][1]) * 3);
  if (meta > h.va) h.va = quieto ? meta : Math.min(meta, h.va + Math.max((meta - h.va) * .1, 2.4));
  let j = h.i; while (j < h.S.length && h.S[j][5] <= h.va) j++; pinta(h.c, h.S, h.i, j); h.i = j;
  h.brotes.forEach(b => { if (b.t <= h.va && b.el.classList.contains('cerrada')) { b.el.classList.remove('cerrada'); b.el.dispatchEvent(new Event('abre')); } }); if (h.va < meta - .4) cuadro = requestAnimationFrame(crece);
}
if (!quieto) HO.forEach(e => e.classList.add('cerrada'));
addEventListener('scroll', () => { cuadro ||= requestAnimationFrame(crece); }, {passive: true});
{
  let w = 0, a = 0, t; const mide = () => { if (w && w !== HI.clientWidth) raicesPortada(0); w = HI.clientWidth; a = HI.clientHeight; raicesHistoria(); };
  new ResizeObserver(() => { if (HI.clientWidth === w && Math.abs(HI.clientHeight - a) < 3) return; clearTimeout(t); t = setTimeout(mide, w ? 180 : 0); }).observe(HI);
}
if (!quieto && !ahorra) $$('.hoja[data-clip]').forEach(e => {   // la foto se mueve una vez al abrir la hoja, y otra cuando se vuelve a pasar
  const v = Object.assign(document.createElement('video'), {muted: true, playsInline: true, preload: 'none', src: `clips/portada-${e.dataset.clip}.mp4`}), anda = () => v.play().catch(() => {});
  v.tabIndex = -1; v.setAttribute('aria-hidden', 'true'); v.style.opacity = 0; v.onplaying = () => { v.style.opacity = 1; }; e.append(v); e.addEventListener('abre', anda);
  new IntersectionObserver(x => { if (!x.at(-1).isIntersecting) v.pause(); else if (!e.classList.contains('cerrada')) anda(); }).observe(e);
});

/* ---------- la copa del tronco se sirve con lo que esté abierto ---------- */
const COPA = $('#copa'), NIV = COPA.querySelector('.nivel'), VACIA = 930; let sirviendo = 0, nivel = VACIA, copaVista = false;
const SIRVE = [['--vino', 'none', 690], ['--blanco', 'none', 700], ['--cerveza', 'var(--espuma)', 588], ['--soda', 'none', 566], ['--cafe', 'var(--crema)', 672]];   // color, espuma y hasta dónde
const lleva = (a, b, ms, e) => NIV.animate([{transform: `translateY(${a}px)`}, {transform: `translateY(${b}px)`}], {duration: quieto ? 1 : ms, easing: e, fill: 'forwards'}).finished;
async function llena(i) {
  const [color, espuma, hasta] = SIRVE[i], yo = ++sirviendo; COPA.classList.remove('va');
  if (nivel < VACIA) { await lleva(nivel, VACIA, 420, 'cubic-bezier(.5,0,.9,.5)'); nivel = VACIA; } if (yo !== sirviendo) return;
  COPA.style.setProperty('--liq', `var(${color})`); COPA.style.setProperty('--esp', espuma); COPA.getBoundingClientRect(); COPA.classList.add('va'); nivel = hasta; lleva(VACIA, hasta, 1900, 'cubic-bezier(.2,.6,.2,1)');
}
$$('#cava details').forEach((d, i) => d.addEventListener('toggle', () => { if (d.open && copaVista) llena(i); }));
alVer(COPA, () => { copaVista = true; llena(Math.max(0, $$('#cava details').findIndex(d => d.open))); }, .45);

/* ---------- los rincones del local se van prendiendo ---------- */
if (!quieto) $$('.rincon').forEach((e, i) => { e.classList.add('apagado'); alVer(e, () => setTimeout(() => { e.classList.remove('apagado'); e.classList.add('prendido'); }, movil() ? 160 : 260 + 520 * i), .55); });
$('#rincones').onclick = e => { const b = e.target.closest('[data-rincon]'); if (!b) return; if (F.modo.value !== 'reserva') F.modo[0].click(); [...F.rincon].find(x => x.value === b.dataset.rincon).checked = true; $('#reserva').scrollIntoView(); };

/* ---------- el árbol del letrero sale de la raíz ---------- */
if (!quieto) { $('#letrero').classList.add('semilla'); alVer($('#letrero'), () => $('#letrero').classList.remove('semilla'), .4); }

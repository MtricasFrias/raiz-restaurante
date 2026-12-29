const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const plata = n => '$' + n.toLocaleString('es-CO').replace(/,/g, '.'), quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const abreWa = t => `https://wa.me/${RAIZ.whatsapp}?text=${encodeURIComponent(t)}`;
const P = Object.fromEntries(PLATOS.map(p => [p.id, p])), CATS = [...new Set(PLATOS.map(p => p.c))];
const foto = id => `img/platos/${id}.webp`;
const FLE = {a: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8"/></svg>', s: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 4 8 8-8 8"/></svg>'};

/* ---------- tu mesa (lo elegido se guarda en el celular de cada quien) ---------- */
let mesa = [], personas = 2;
try { mesa = JSON.parse(localStorage.raizMesa || '[]').filter(x => x.q > 0); } catch {}
function pon(it, cuantos = 1) {
  const k = [it.id, it.d || ''].join('|'), ya = mesa.find(x => x.k === k);
  if (ya) ya.q += cuantos; else mesa.push({...it, k, q: cuantos});
  mesa = mesa.filter(x => x.q > 0); try { localStorage.raizMesa = JSON.stringify(mesa); } catch {} pintaMesa();
}
function listo(b) { if (b.dataset.t) return; b.dataset.t = b.innerHTML; b.style.minWidth = b.offsetWidth + 'px'; b.textContent = 'En tu mesa'; setTimeout(() => { b.innerHTML = b.dataset.t; delete b.dataset.t; b.style.minWidth = ''; }, 1300); }
const total = () => mesa.reduce((a, x) => a + x.p * x.q, 0), cuenta = () => mesa.reduce((a, x) => a + x.q, 0);
function pintaMesa() {
  const n = cuenta(), f = $('#flota'); f.hidden = !n; f.textContent = `Tu mesa: ${n}`;
  $('#res-p').textContent = n ? 'Así va quedando. Escoge el día y mándala por WhatsApp.' : 'Pon platos desde la carta o reserva sin escoger nada todavía.';
  const pl = mesa.filter(x => P[x.id]).flatMap(x => Array(Math.min(x.q, 9)).fill(x.id)).slice(0, 9), m = pl.length, T = [0, 66, 50, 45, 42, 38, 35, 33, 31, 30][m];
  const lugar = i => m === 1 ? [50, 50] : m === 5 && !i ? [50, 50] : m > 6 && !i ? [50, 50] : (() => { const c = m === 5 || m > 6 ? m - 1 : m, a = (m === 5 || m > 6 ? i - 1 : i) / c * 6.2832 - (c === 2 ? 0 : 1.5708) + (c === 4 ? .7854 : 0), r = [0, 0, 24, 25, 30, 32, 31, 33, 33][c]; return [50 + Math.cos(a) * r, 50 + Math.sin(a) * r]; })();
  const lados = {b: 0, t: 0, l: 0, r: 0}; for (let i = 0; i < personas; i++) lados['btlrbtlrbtbt'[i % 12]]++;
  const cumple = $('#form').ocasion.value === 'Cumpleaños'; let s = '';
  for (const [l, c] of Object.entries(lados)) for (let i = 0; i < c; i++) { const v = (i + 1) / (c + 1) * 100, [x, y, g] = {b: [v, 100, 180], t: [v, 0, 0], l: [0, v, -90], r: [100, v, 90]}[l], fx = {l: -22, r: 22}[l] || 0, fy = {t: -22, b: 22}[l] || 0; s += `<i class="silla${cumple && l === 'b' && !i ? ' roja' : ''}" style="left:calc(${x}% + ${fx}px);top:calc(${y}% + ${fy}px);transform:rotate(${g}deg)"></i>`; }
  $('#tablero').innerHTML = s + '<div class="piso"><img src="img/raices.svg" alt=""><img src="img/raices.svg" alt=""></div>' + (m ? pl.map((id, i) => { const [x, y] = lugar(i); return `<img class="s" src="${foto(id)}" alt="" style="left:${x}%;top:${y}%;width:${T}%;animation-delay:${i * 40}ms">`; }).join('') : '<svg class="marca" viewBox="112 10 1270 486"><use href="#nombre"/></svg>');
  $('#tablero').setAttribute('aria-label', `Tu mesa vista desde arriba, para ${personas}${m ? ': ' + mesa.filter(x => P[x.id]).map(x => x.n).join(', ') : ', sin platos todavía'}`);
  $('#pedido').innerHTML = mesa.map(x => `<li><div>${x.n}<small>${[x.d, plata(x.p)].filter(Boolean).join(' · ')}</small></div><div class="paso"><button type="button" data-k="${x.k}" data-m="-1" aria-label="Quitar uno: ${x.n}">−</button><output>${x.q}</output><button type="button" data-k="${x.k}" data-m="1" aria-label="Poner otro: ${x.n}">+</button></div></li>`).join('');
  $('#total').innerHTML = n ? `<span>Valor estimado</span><b>${plata(total())}</b>` : '';
}
$('#pedido').onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; const x = mesa.find(y => y.k === b.dataset.k), k = b.dataset.k, m = b.dataset.m; pon(x, +m); document.querySelector(`[data-k="${CSS.escape(k)}"][data-m="${m}"]`)?.focus(); };

/* ---------- carta giratoria ---------- */
const rueda = $('#rueda'); let activo = -1, pid = 0;
rueda.innerHTML = PLATOS.map((p, i) => `<button class="plato" data-i="${i}" aria-label="${p.n}, ${plata(p.p)}. Ver plato"><img src="${foto(p.id)}" width="760" height="760" alt="" ${i > 2 ? 'loading="lazy"' : ''}></button>`).join('');
const platos = [...rueda.children];
$('#tabs').innerHTML = CATS.map(c => `<button type="button" data-c="${c}">${c}</button>`).join('');
$('#lista').innerHTML = CATS.map(c => `<section><h3>${c}</h3>${PLATOS.filter(p => p.c === c).map(p => `<button type="button" data-ver="${p.id}"><span>${p.n}</span><b>${plata(p.p)}</b></button>`).join('')}</section>`).join('');
function gira() {
  const tira = innerWidth < 900 ? .19 : .04; pid = 0; const w = platos[0].offsetWidth, c = rueda.scrollLeft + rueda.clientWidth / 2; let cerca = 0, dm = 1e9;
  platos.forEach((b, i) => { const p = (b.offsetLeft + w / 2 - c) / w, a = Math.abs(p); if (a < dm) { dm = a; cerca = i; } if (a > 4) return; const q = Math.min(a, 1.6); b.style.transform = `translate3d(${-Math.sign(p) * Math.min(a, 1) * w * tira - (a > 1 ? Math.sign(p) * (a - 1) * w * .16 : 0)}px,${q * q * w * .10}px,0) rotate(${p * 34}deg) scale(${1 - Math.min(a, 1) * .27})`; b.style.opacity = a > 1.3 ? Math.max(.25, 1.9 - a * .7) : 1; b.tabIndex = i === cerca ? 0 : -1; });
  if (cerca !== activo) { activo = cerca; pintaPie(); }
}
rueda.addEventListener('scroll', () => { pid ||= requestAnimationFrame(gira); }, {passive: true}); addEventListener('resize', () => { pid ||= requestAnimationFrame(gira); });
const ve = (i, suave = true) => { i = Math.max(0, Math.min(PLATOS.length - 1, i)); const b = platos[i]; rueda.scrollTo({left: b.offsetLeft + b.offsetWidth / 2 - rueda.clientWidth / 2, behavior: suave && !quieto ? 'smooth' : 'auto'}); };
let tp; function pintaPie() {
  const p = PLATOS[activo]; platos.forEach((b, i) => b.tabIndex = i === activo ? 0 : -1);
  $('#pie').innerHTML = `<h3>${p.n}</h3><p class="precio">${plata(p.p)}${p.extra ? ` <small>${p.extra}</small>` : ''}</p><p>${p.l}</p><div class="bts"><button class="bt" type="button" data-ver="${p.id}">Ver plato</button><button class="bt linea" type="button" data-pon="${p.id}">A mi mesa</button></div>`;
  if (!quieto) $('#pie').animate([{opacity: 0, transform: 'translateY(8px)'}, {opacity: 1, transform: 'none'}], {duration: 280, easing: 'cubic-bezier(.16,1,.3,1)'});
  $$('#tabs button').forEach(b => { const s = b.dataset.c === p.c; if (s && b.getAttribute('aria-current') !== 'true') $('#tabs').scrollTo({left: b.offsetLeft - 24, behavior: quieto ? 'auto' : 'smooth'}); b.setAttribute('aria-current', s); });
  clearTimeout(tp); tp = setTimeout(() => { if (!navigator.connection?.saveData && !quieto && enVista) previo.src = `clips/${p.id}.mp4`; }, 700);   // adelanta la descarga del plato que está mirando
}
const previo = document.createElement('video'); previo.preload = 'auto'; previo.muted = true; let enVista = false;
new IntersectionObserver(e => { enVista = e[0].isIntersecting; }).observe(rueda);
$('#tabs').onclick = e => { const c = e.target.dataset.c; if (c) ve(PLATOS.findIndex(p => p.c === c)); };
$('#atras').onclick = () => ve(activo - 1); $('#sigue').onclick = () => ve(activo + 1);
rueda.onkeydown = e => { const d = {ArrowRight: 1, ArrowLeft: -1}[e.key]; if (d) { e.preventDefault(); ve(activo + d); if (document.activeElement !== rueda) setTimeout(() => platos[activo].focus({preventScroll: true}), 380); } };
rueda.onclick = e => { const b = e.target.closest('.plato'); if (!b) return; +b.dataset.i === activo ? abre(PLATOS[activo].id, b.firstChild) : ve(+b.dataset.i); };
document.addEventListener('click', e => {
  const v = e.target.closest('[data-ver]'), a = e.target.closest('[data-pon]'), t = e.target.closest('[data-trago]');
  if (v) abre(v.dataset.ver, v.closest('#pie') ? platos[activo].firstChild : null);
  if (a) { const p = P[a.dataset.pon]; pon({id: p.id, n: p.n, p: p.p, d: p.ac ? 'acompañamiento por elegir' : ''}); listo(a); }
  if (t) { const [g, i, o] = t.dataset.trago.split('.').map(Number), x = BEBIDAS[g].x[i]; pon(x.copa ? {id: x.id, n: x.n, p: o ? x.bot : x.copa, d: o ? 'botella' : 'copa'} : {id: x.id, n: x.n, p: x.p, d: x.op?.[o] || ''}); listo(t); }
});

/* ---------- plato en pantalla completa ---------- */
const D = $('#ver'), clip = $('#v-clip'), vi = $('#v-img'), esc = $('#escena'); let cual = null;
function encaja() { const W = esc.clientWidth, H = esc.clientHeight, s = Math.max(W / 720, H / 1280), t = .786 * 720 * s / .8424; Object.assign(vi.style, {width: t + 'px', height: t + 'px', left: W / 2 - t / 2 + 'px', top: .435 * 1280 * s - (1280 * s - H) * .4 - t / 2 + 'px'}); return t; }   // el plato queda igual al primer cuadro del clip
function abre(id, desde, historia = true) {
  const p = P[id]; if (!p) return; const r0 = desde?.getBoundingClientRect(); cual = id; pintaFicha(p); $('#otra').hidden = true; esc.classList.remove('va'); clip.pause(); vi.src = foto(id); vi.alt = p.n; vi.hidden = false;
  if (!D.open) { D.showModal(); document.documentElement.classList.add('sin-scroll'); if (historia) history.pushState({plato: id}, '', '#' + id); } else if (historia) history.replaceState({plato: id}, '', '#' + id);
  D.scrollTop = 0; $('#ficha').scrollTop = 0; encaja();
  if (quieto) { clip.removeAttribute('src'); vi.src = `clips/${id}.jpg`; Object.assign(vi.style, {left: 0, top: 0, width: '100%', height: '100%', objectFit: 'cover'}); return; }
  vi.style.objectFit = ''; clip.src = `clips/${id}.mp4`; clip.currentTime = 0; let an;
  if (r0?.width) { const r = vi.getBoundingClientRect(), e = r0.width / r.width; an = vi.animate([{transform: `translate(${r0.left + r0.width / 2 - r.left - r.width / 2}px,${r0.top + r0.height / 2 - r.top - r.height / 2}px) scale(${e})`}, {transform: 'none'}], {duration: 460, easing: 'cubic-bezier(.16,1,.3,1)'}); }
  else an = vi.animate([{opacity: 0, transform: 'scale(1.1) rotate(-12deg)'}, {opacity: 1, transform: 'none'}], {duration: 460, easing: 'cubic-bezier(.16,1,.3,1)'});
  an.finished.then(() => { if (cual === id) return clip.play(); }).catch(() => {});
}
clip.onplaying = () => { esc.classList.add('va'); $('#otra').hidden = true; }; clip.onended = () => { $('#otra').hidden = false; };
$('#otra').onclick = () => { clip.currentTime = 0; clip.play(); };
function pintaFicha(p) {
  const vino = p.cerveza ? 'cerveza' : 'copa de vino', i = PLATOS.indexOf(p);
  $('#ficha').innerHTML = `<h2 id="v-n">${p.n}</h2><p class="precio"><span id="v-p">${plata(p.p)}</span>${p.extra ? ` <small>${p.extra}</small>` : ''}</p><p class="l">${p.l}</p><p class="lleva">Lleva ${new Intl.ListFormat('es').format(p.i.map(x => /^Nutella/.test(x) ? x : x[0].toLowerCase() + x.slice(1)))}.</p>`
    + (p.ac ? `<fieldset><legend>Con qué lo quieres</legend><div class="chips">${ACOMP.map((a, k) => `<label><input type="radio" name="ac" value="${a}" ${k ? '' : 'checked'}><span>${a}</span></label>`).join('')}</div></fieldset>` : '')
    + (p.con ? `<label class="mar"><input type="checkbox" id="v-con"><span>Con ${vino}: ${plata(p.con)}</span><small>${p.v}</small></label>` : p.v ? `<p>Va bien con: ${p.v}.</p>`.replace('Va bien con: Viene', 'Viene') : '')
    + `<div class="barra"><button class="ico" type="button" data-otro="${i - 1}" aria-label="Plato anterior" ${i ? '' : 'disabled'}>${FLE.a}</button><button class="bt" type="button" id="v-pon">Poner en mi mesa</button><button class="ico" type="button" data-otro="${i + 1}" aria-label="Plato siguiente" ${i < PLATOS.length - 1 ? '' : 'disabled'}>${FLE.s}</button></div>`;
}
$('#ficha').addEventListener('change', e => { if (e.target.id === 'v-con') $('#v-p').textContent = plata(e.target.checked ? P[cual].con : P[cual].p); });
$('#ficha').addEventListener('click', e => {
  const o = e.target.closest('[data-otro]'), b = e.target.closest('#v-pon'); if (o) { ve(+o.dataset.otro, false); abre(PLATOS[+o.dataset.otro].id); }
  if (b) { const p = P[cual], con = $('#v-con')?.checked, ac = $('#ficha [name=ac]:checked')?.value; pon({id: p.id, n: p.n, p: con ? p.con : p.p, d: [ac && 'con ' + ac.toLowerCase(), con && (p.cerveza ? 'y cerveza' : 'y copa de vino')].filter(Boolean).join(' ')}); listo(b); }
});
D.addEventListener('keydown', e => { if (e.target.matches('input')) return; const d = {ArrowRight: 1, ArrowLeft: -1}[e.key]; if (d) $(`#ficha [data-otro="${PLATOS.indexOf(P[cual]) + d}"]`)?.click(); });
const cierra = () => history.state?.plato ? history.back() : fuera();
function fuera() { if (D.open) D.close(); clip.pause(); clip.removeAttribute('src'); clip.load(); cual = null; document.documentElement.classList.remove('sin-scroll'); if (P[location.hash.slice(1)]) history.replaceState(null, '', location.pathname + location.search); }
$('#cierra').onclick = cierra; D.addEventListener('cancel', e => { e.preventDefault(); cierra(); }); addEventListener('popstate', () => { const id = location.hash.slice(1); P[id] ? abre(id, null, false) : fuera(); }); addEventListener('resize', () => { if (D.open && !quieto) encaja(); });

/* ---------- bebidas ---------- */
$('#cava').innerHTML = BEBIDAS.map((g, a) => `<details name="cava" ${a ? '' : 'open'}><summary>${g.g}</summary>${g.x.map((x, i) => `<div class="trago"><h4>${x.n}</h4>${x.d ? `<p>${x.d}</p>` : ''}<div class="pon">${(x.copa ? [['Copa', x.copa], ['Botella', x.bot]] : (x.op || ['Agregar']).map((o, k) => [o, k ? 0 : x.p])).map(([t, v], k) => `<button type="button" data-trago="${a}.${i}.${k}" aria-label="Poner en mi mesa: ${x.n}, ${t}">${t}${v ? ` <b>&nbsp;${plata(v)}</b>` : ''}</button>`).join('')}</div></div>`).join('')}</details>`).join('');

/* ---------- reserva ---------- */
const F = $('#form'), hoy = new Date(), dias = [];
for (let i = 0; dias.length < 8 && i < 60; i++) { const d = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() + i, 12); if (RAIZ.dias.includes(d.getDay())) dias.push(d); }
const corto = d => d.toDateString() === hoy.toDateString() ? 'Hoy' : new Intl.DateTimeFormat('es-CO', {weekday: 'short', day: 'numeric', month: 'short'}).format(d).replace(/[.,]/g, ''), largo = d => new Intl.DateTimeFormat('es-CO', {weekday: 'long', day: 'numeric', month: 'long'}).format(d);
$('#dias').innerHTML = dias.map((d, i) => `<label><input type="radio" name="dia" value="${i}" required><span>${corto(d)}</span></label>`).join('');
F.addEventListener('click', e => { const b = e.target.closest('[data-per]'); if (b) { personas = Math.max(1, Math.min(12, personas + +b.dataset.per)); $('#per').textContent = personas; pintaMesa(); } });
F.addEventListener('change', e => { if (e.target.name === 'modo') { const d = F.modo.value === 'domicilio'; $('.solo-reserva').hidden = d; $('.solo-domicilio').hidden = !d; $$('.solo-reserva input').forEach(x => x.disabled = d); F.direccion.required = d; } if (e.target.name === 'ocasion') pintaMesa(); });
function mensaje() {
  const d = F.modo.value === 'domicilio', v = k => F[k].value.trim(), L = [d ? 'Hola, Raíz. Quiero pedir a domicilio.' : 'Hola, Raíz. Quiero reservar una mesa.', ''];
  if (d) L.push('Dirección: ' + v('direccion')); else L.push('Día: ' + largo(dias[+F.dia.value]), 'Hora: ' + new Date('2000-01-01T' + F.hora.value).toLocaleTimeString('es-CO', {hour: 'numeric', minute: '2-digit', hour12: true}), 'Personas: ' + personas);
  L.push('Nombre: ' + v('nombre')); if (!d && v('ocasion')) L.push('Ocasión: ' + v('ocasion')); if (v('nota')) L.push('Nota: ' + v('nota'));
  if (mesa.length) L.push('', d ? 'Pedido:' : 'Nos gustaría probar:', ...mesa.map(x => `${x.q} × ${x.n}${x.d ? ' (' + x.d + ')' : ''}, ${plata(x.p * x.q)}`), 'Valor estimado: ' + plata(total()));
  L.push('', d ? '¿Me confirman el valor y el tiempo?' : '¿Me confirman si hay disponibilidad?'); return L.join('\n');
}
F.onsubmit = e => { e.preventDefault(); open(abreWa(mensaje()), '_blank', 'noopener'); };
$$('[data-wa]').forEach(a => { a.href = abreWa(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });
$('#datos').textContent = [RAIZ.direccion || 'Líbano, Tolima', RAIZ.horario].filter(Boolean).join('. ');
$('#creditos').innerHTML = typeof CREDITOS === 'undefined' ? '' : CREDITOS;

/* ---------- la portada gira apenas al bajar ---------- */
if (!quieto) { const h = $$('.hero-p img'); let r = 0; addEventListener('scroll', () => { if (!r && scrollY < innerHeight * 1.2) r = requestAnimationFrame(() => { r = 0; h.forEach(i => i.style.setProperty('--r', scrollY)); }); }, {passive: true}); }

new IntersectionObserver(e => { $('#flota').classList.toggle('ida', e[0].isIntersecting); }).observe($('#reserva'));
pintaMesa(); ve(0, false); gira(); { const id = location.hash.slice(1); if (P[id]) { history.replaceState(null, '', location.pathname + location.search); ve(PLATOS.indexOf(P[id]), false); abre(id); } }

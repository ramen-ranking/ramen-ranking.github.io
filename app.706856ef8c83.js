/* You're reading the code. Good start. Everything here is public on purpose:
   the locked parts are AES-256-GCM and the keys were never in this file. */
(() => {
'use strict';
const $ = i => document.getElementById(i);
const make = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };

/* ---------- reviews: sort, filter, search ---------- */
const cards = $('cards');
if (cards) {
  const all = [...cards.children], score = c => +c.dataset.score;
  const newest = (a, b) => b.dataset.date.localeCompare(a.dataset.date) || b.dataset.at - a.dataset.at;
  const by = new Map([
    ['new', newest],
    ['hi', (a, b) => score(b) - score(a) || newest(a, b)],
    ['lo', (a, b) => score(a) - score(b) || newest(a, b)],
    ['az', (a, b) => a.dataset.name.localeCompare(b.dataset.name)],
  ]);
  const filter = () => {
    const q = $('q').value.trim().toLowerCase(), b = $('fb').value;
    let n = 0;
    for (const c of all) { const ok = (!b || c.dataset.brand === b) && (!q || c.textContent.toLowerCase().includes(q)); c.hidden = !ok; n += ok; }
    $('no').hidden = n > 0;
  };
  $('tools').hidden = false;
  $('q').addEventListener('input', filter);
  $('fb').addEventListener('change', filter);
  $('so').addEventListener('click', e => {
    const f = by.get(e.target.dataset.s);
    if (!f) return;
    for (const b of $('so').children) b.setAttribute('aria-pressed', String(b === e.target));
    cards.append(...all.sort(f));
  });
}

/* ---------- the locked things ---------- */
const SEALED = {"salt":"NvYSMgEcD/5cp9fksHJqvg==","iter":600000,"jokes":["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"],"pieces":15,"vault":"2UaMM1VaPilcLhJtQA+kT4I2VWnOpcE6njYxZY3GH1aLOMQkiXS1Ncg2C+RGf6PjPkKbjOAdamYT0rujAEJJjlW75ATdwDL2p4GxmnAzDAm7vGyQOFUsZ4A8mZ29zGzlvxJCk4gC5nwzvpqY7oBXIUMYX4uTw7bmrkaM9TM8AY2DciQdw8ud/Aes8gqQy+imXBzMQqGSVd6CQLLhSR2uNyOPfYNTDUmS8PI7+4n4VV9mAHNWih4i5in/R1w7xWS7ujPIek6IL0bdyT0J1qkiUjb4ktvH7CXTEoaT3LX9fAkQoCigkWbUWff6V9/1mUBEGiqrtWYwBZLXmYqIpQobDK5OTglQxYtAOr84SFNqSQkGgGHDPyS9enNN78qz87+Exmm3OUJfs9ZvGJG7XhT7YJuLaDdMYVL2KfAMarsW3U3vQ5aPNlsUKmO/EpIoJdBkz4QQxDFdFBQYyje/VGPnmYdeuLkQbU+3LT2pYwasA3eGP8JMHdsJXgc51o2rV2LykgfTCNQ2BafsPdDGe1hzB7ypt9vTU8q0FuehSwrOZX3x9/e/vaT8Tk8W7K6D2GIm3+NmjeQ20BlpycsQAx/BlI/3WaSaF+gv1qqPmWxsjLdydl7TgbsK+6jtfD5xz0L1dMyF37prsCPo/KDNVUuklT5pf/eFVhGxBd7faahB1BIAWXaU01Wq2txqqsYv9EH2wbYTF2y1tYAUyIjr","asks":[{"q":"sum slight","piece":2},{"q":"musu grupe","piece":6},{"q":"variants of mice","piece":8}],"photos":["01-pack","01-bowl","02-pack","02-bowl","03-pack","04-pack","04-bowl","05-pack","05-bowl","06-pack","06-bowl","07-pack","07-bowl","08-pack","08-bowl","09-pack","09-bowl","10-pack","10-bowl","11-pack","11-bowl","12-pack","12-bowl","13-pack","13-bowl","14-pack","14-bowl","15-pack","15-bowl","16-pack","16-bowl","17-pack","17-bowl","18-pack","18-bowl","19-pack","19-bowl","20-pack","20-bowl","21-pack","21-bowl","22-pack","22-bowl","23-pack","23-bowl","24-pack","24-bowl","25-pack","25-bowl","26-pack","26-bowl","27-pack","27-bowl","28-pack","28-bowl","29-pack","29-bowl","30-pack","30-bowl","31-pack","31-bowl","32-pack","32-bowl","33-pack","33-bowl","34-pack","34-bowl","35-pack","35-bowl","36-pack","36-bowl","37-pack","37-bowl","38-pack","38-bowl","39-pack","39-bowl","40-pack","40-bowl"]};
const STORE = 'ramen-eggs', HEX = /^[0-9a-f]{64}$/;
const bytes = b64 => Uint8Array.from(atob(b64), c => c.charCodeAt(0));
const hex = a => [...a].map(b => b.toString(16).padStart(2, '0')).join('');
const unhex = h => Uint8Array.from(h.match(/../g), x => parseInt(x, 16));
const utf = new TextEncoder();
const norm = s => s.normalize('NFKC').toLowerCase().trim().replace(/\s+/g, ' ');

async function open(key, box) {
  const d = bytes(box);
  try {
    const k = await crypto.subtle.importKey('raw', key, 'AES-GCM', false, ['decrypt']);
    const t = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: d.subarray(0, 12) }, k, d.subarray(12));
    return JSON.parse(new TextDecoder().decode(t));
  } catch { return null; }
}
async function stretch(word) {
  const k = await crypto.subtle.importKey('raw', utf.encode(norm(word).slice(0, 200)), 'PBKDF2', false, ['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: bytes(SEALED.salt), iterations: SEALED.iter }, k, 256));
}
/* Only the opened keys are saved, and each one is checked again on every visit. Editing this list gets you nothing. */
function saved() {
  try { const v = JSON.parse(localStorage.getItem(STORE)); return Array.isArray(v) ? [...new Set(v.filter(x => typeof x === 'string' && HEX.test(x)))].slice(0, 40) : []; }
  catch { return []; }
}
function save(h) { try { localStorage.setItem(STORE, JSON.stringify([...new Set([...saved(), h])].slice(-40))); } catch { /* private mode: fine */ } }

const sha = async b => new Uint8Array(await crypto.subtle.digest('SHA-256', b));
const blobUrl = m => URL.createObjectURL(new Blob([bytes(m.data)], { type: m.type }));

/* ---------- inside jokes. Reading this won't help, you had to be there. ---------- */
const jokes = new Map();
const loose = s => s.normalize('NFKD').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
async function openJoke(key) {
  for (const b of SEALED.jokes) { const r = await open(key, b); if (r) return r; }
  return null;
}
function keep(key, j) {
  save(hex(key)); jokes.set(j.piece, j.bit);
  if ($('bar')) { $('bar').value = jokes.size; $('bar').textContent = `${jokes.size} of ${SEALED.pieces}`; }
}

/* ---------- forms: nothing you type here is sent anywhere ---------- */
function form(id, run) {
  const f = $(id);
  if (!f) return;
  let busy = false;
  f.addEventListener('submit', async e => {
    e.preventDefault();
    if (busy) return;
    busy = true; const say = f.querySelector('.say'); say.textContent = 'Checking…';
    try { say.textContent = await run(f); } catch { say.textContent = 'Your browser can’t do the maths for this. Try a newer one.'; }
    busy = false;
  });
}
/* ---------- the vault: every piece at once, then the photos ---------- */
let isOpen = false;
async function vault() {
  if (isOpen || jokes.size < SEALED.pieces || !$('inside')) return;
  const v = await open(await sha(utf.encode([...jokes].sort((a, b) => a[0] - b[0]).map(j => j[1]).join(''))), SEALED.vault);
  if (!v || isOpen) return;
  isOpen = true;
  $('inside-title').textContent = v.title; $('inside-text').textContent = v.text; $('inside').hidden = false;
  photos(v.sign); $('inside').scrollIntoView();
}
const MAX = 150000;
async function shrink(file) {
  const b = await createImageBitmap(file), k = Math.min(1, 800 / Math.max(b.width, b.height)), c = make('canvas');
  c.width = Math.max(1, Math.round(b.width * k)); c.height = Math.max(1, Math.round(b.height * k));
  c.getContext('2d').drawImage(b, 0, 0, c.width, c.height);
  for (const q of [.82, .65, .45, .25]) {
    const w = await new Promise(r => c.toBlob(r, 'image/webp', q));
    if (w?.type !== 'image/webp') throw RangeError('This browser can’t save WebP pictures. Use Chrome, Edge or Firefox for this part.');
    if (w.size <= MAX) return w;
  }
  throw RangeError('That picture is too heavy. Try a simpler one.');
}
const b64 = a => { let s = ''; for (let i = 0; i < a.length; i += 8192) s += String.fromCharCode(...a.subarray(i, i + 8192)); return btoa(s); };
function photos(sign) {
  const change = new Map(), box = $('pics'), pick = $('pick'), say = $('pics-say'), tiles = new Map();
  let target = '';
  const stale = () => { $('post').hidden = true; const d = [...change.values()].filter(v => v === 'gone').length; $('tally').textContent = `${d} to delete, ${change.size - d} to replace.`; };
  const draw = name => {
    const t = tiles.get(name), v = change.get(name);
    if (t.url) { URL.revokeObjectURL(t.url); t.url = ''; }
    if (v instanceof Blob) t.url = URL.createObjectURL(v);
    t.img.src = t.url || `/photos/${name}.webp`; t.fig.classList.toggle('gone', v === 'gone'); t.del.textContent = v ? 'Undo' : 'Delete'; stale();
  };
  for (const name of SEALED.photos) {
    const fig = make('figure'), img = new Image(), del = make('button', 'Delete'), rep = make('button', 'Replace');
    img.loading = 'lazy'; img.alt = `Photo ${name}`; del.type = rep.type = 'button';
    del.setAttribute('aria-label', `Delete or undo ${name}`); rep.setAttribute('aria-label', `Replace ${name}`);
    del.addEventListener('click', () => { if (change.has(name)) change.delete(name); else change.set(name, 'gone'); draw(name); });
    rep.addEventListener('click', () => { target = name; pick.value = ''; pick.click(); });
    fig.append(img, del, rep); box.append(fig); tiles.set(name, { fig, img, del, url: '' }); draw(name);
  }
  pick.addEventListener('change', async () => {
    const f = pick.files[0], name = target;
    if (!f) return;
    say.textContent = 'Shrinking it…';
    try { change.set(name, await shrink(f)); draw(name); say.textContent = ''; } catch (e) { say.textContent = e instanceof RangeError ? e.message : 'That file isn’t a picture this browser can read.'; }
  });
  $('all').addEventListener('click', () => { for (const n of SEALED.photos) if (!change.has(n)) { change.set(n, 'gone'); draw(n); } });
  $('none').addEventListener('click', () => { for (const n of [...change.keys()]) { change.delete(n); draw(n); } });
  form('claim', async () => {
    const who = $('who').value.trim().replace(/^@/, '');
    if (!/^[a-z\d][a-z\d_-]{0,38}$/i.test(who)) return 'Type your GitHub username first.';
    const out = { gone: [], new: {} };
    for (const [n, v] of change) if (v === 'gone') out.gone.push(n); else out.new[n] = b64(new Uint8Array(await v.arrayBuffer()));
    const text = JSON.stringify(out), k = await crypto.subtle.importKey('pkcs8', bytes(sign), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
    const s = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, k, utf.encode(`ramen-vault\n${who.toLowerCase()}\n${text}`));
    const a = $('file'); if (a.href) URL.revokeObjectURL(a.href);
    a.href = URL.createObjectURL(new Blob([b64(new Uint8Array(s)) + '\n' + text], { type: 'text/plain' })); a.download = 'ramen-pictures.txt';
    $('post').hidden = false; $('post').scrollIntoView({ block: 'nearest' });
    return `Ready. This file only works when ${who} posts it.`;
  });
  $('who').addEventListener('input', stale);
}
// every press of Enter gives the next hint, skipping the ones you already solved
let turn = 0;
function hint() {
  const left = SEALED.asks.filter(a => !jokes.has(a.piece));
  return left.length ? '\nHint: ' + left[turn++ % left.length].q : '';
}
async function start() {
  const label = () => { $('pw').querySelector('button').textContent = $('guess').value ? 'Enter' : 'Hint'; };
  $('guess').addEventListener('input', label); label();
  form('pw', async () => {
    const w = loose($('guess').value);
    if (!w) return hint().trim() || 'No hints left.';
    const key = await stretch(w), j = await openJoke(key);
    if (!j) return 'Wrong password.' + hint();
    $('guess').value = ''; label();
    if (j.piece) { keep(key, j); await vault(); }
    return j.say + hint();
  });
  for (const h of saved()) { const key = unhex(h), j = await openJoke(key); if (j?.piece) keep(key, j); }
  await vault();
}
if ($('pw')) start();

/* ---------- moving light on top of a picture. If a device can't keep up, it gets smaller and then holds still. ---------- */
function moving(code) {
  const c = make('canvas'), gl = c.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
  if (!gl) return;
  const prog = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'], [gl.FRAGMENT_SHADER, code]]) {
    const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(prog, s);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(prog, 0, 'a'); gl.linkProgram(prog); gl.useProgram(prog); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const r = gl.getUniformLocation(prog, 'r'), t = gl.getUniformLocation(prog, 't');
  c.className = 'fx'; c.setAttribute('aria-hidden', 'true'); document.body.append(c);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let size = Math.min(1, 1100 / Math.max(innerWidth, innerHeight)), last = 0, slow = 0, seen = 0;
  const draw = now => {
    const gap = now - last;
    if (gap > 30) {
      if (seen++ > 5 && gap < 1000) slow = gap > 70 ? slow + 1 : Math.max(0, slow - 1);
      last = now;
      if (slow > 12) { size *= .6; slow = 0; }
      const w = Math.max(1, Math.round(innerWidth * size)), h = Math.max(1, Math.round(innerHeight * size));
      if (c.width !== w || c.height !== h) { c.width = w; c.height = h; gl.viewport(0, 0, w, h); }
      gl.uniform2f(r, w, h); gl.uniform1f(t, 20 + now / 1000 % 3600); gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    if (!still && size > .12) requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
}

/* ---------- a picture you can tap: it takes off, comes back around and only then says its line ---------- */
function tappable(pic, line, bands) {
  let busy = false;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  line.classList.add('wait'); line.setAttribute('aria-live', 'polite');
  pic.classList.add('tap'); pic.tabIndex = 0; pic.setAttribute('role', 'button'); pic.draggable = false;
  const speak = () => { line.classList.remove('wait'); line.classList.add('pop'); };
  const go = () => {
    if (busy) return;
    if (calm.matches) return speak();
    busy = true; line.classList.add('wait'); line.classList.remove('pop'); pic.classList.add('away');
    const c = make('canvas'), g = c.getContext('2d'), W = innerWidth, H = innerHeight, box = pic.getBoundingClientRect(), size = box.width;
    const home = { x: box.left + box.width / 2, y: box.top + box.height / 2 }, dpr = Math.min(devicePixelRatio || 1, 1.5);
    c.className = 'trail'; c.width = W * dpr; c.height = H * dpr; c.setAttribute('aria-hidden', 'true'); document.body.append(c);
    // it looks down and to the left, so that is the way it flies
    const dx = -.78, dy = .626, nx = -.626, ny = -.78, far = Math.hypot(W, H) * .5 + size, r = Math.min(W, H) * .27;
    const trail = [], bits = [], ease = x => x * x * x, out = x => 1 - (1 - x) ** 3, lerp = (a, b, x) => a + (b - a) * x;
    const at = t => {
      if (t < .42) { const k = Math.sin(t / .42 * Math.PI / 2); return { d: -size * .16 * k, spin: -.14 * k, sx: 1 + .1 * k, sy: 1 - .12 * k }; }
      if (t < 1.05) { const k = (t - .42) / .63; return { d: lerp(-size * .16, far, ease(k)), spin: -.14 * (1 - k), sx: 1.1, sy: .92, on: true }; }
      if (t < 1.2) return { gone: true };
      if (t < 2.05) { const k = (t - 1.2) / .85; return { d: lerp(-far, 0, 1 - (1 - k) ** 1.35), spin: 0, sx: 1.06, sy: .95, on: true }; }
      if (t < 3.15) { const k = (t - 2.05) / 1.1, a = Math.PI * 2 * (k + Math.sin(k * Math.PI * 2) * -.045); return { d: r * Math.sin(a), n: r * (1 - Math.cos(a)), spin: a, sx: 1.03, sy: .97, on: true }; }
      const k = Math.min(1, (t - 3.15) / .75), b = Math.exp(-5 * k) * Math.cos(k * 17); return { d: size * .07 * Math.sin(k * 9) * Math.exp(-5 * k), spin: 0, sx: 1 + .16 * b * (1 - k), sy: 1 - .2 * b * (1 - k), landed: true, end: k === 1 };
    };
    const burst = (x, y, many, fast) => { for (let i = 0; i < many; i++) { const a = Math.random() * 6.283, v = fast * (.3 + Math.random()); bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - fast * .25, s: size * (.018 + Math.random() * .045), a: Math.random() * 3, w: (Math.random() - .5) * 7, life: 0, max: .7 + Math.random() * 1.1, c: Math.random() < .3 ? '#fff' : bands[Math.random() * bands.length | 0] }); } };
    let begun = 0, last = 0, hit = false, broke = false;
    const step = now => {
      begun ||= now; const t = (now - begun) / 1000, dt = Math.min(.05, (now - (last || now)) / 1000), p = at(t); last = now;
      if (p.gone) { pic.style.visibility = 'hidden'; if (!broke) { broke = true; trail.push(null); } }
      else {
        const ox = dx * p.d + nx * (p.n || 0), oy = dy * p.d + ny * (p.n || 0);
        pic.style.visibility = ''; pic.style.transform = `translate(${ox}px,${oy}px) rotate(${p.spin}rad) scale(${p.sx},${p.sy})`;
        if (p.on) { const a = p.spin + Math.atan2(dy, dx); trail.push({ x: home.x + ox, y: home.y + oy, nx: -Math.sin(a), ny: Math.cos(a), t }); if (Math.random() < .5) burst(home.x + ox, home.y + oy, 1, size * .25); }
        if (p.landed && !hit) { hit = true; burst(home.x, home.y, 90, size * 1.5); speak(); }
      }
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
      // the ribbon starts thin behind the tail and thins out again as it gets old, so it never needs to be see-through
      const width = q => { const age = t - q.t, tail = Math.min(1, age / .16), old = Math.max(0, 1 - age / 1.3); return size * .46 * (.35 + .65 * tail * (2 - tail)) * Math.min(1, old * 2.2) ** .7; };
      g.globalAlpha = 1;
      for (let k = 0; k < bands.length; k++) {
        g.fillStyle = g.strokeStyle = bands[k]; g.lineWidth = .8;
        for (let i = 1; i < trail.length; i++) {
          const a = trail[i - 1], b = trail[i]; if (!a || !b) continue;
          const wa = width(a), wb = width(b); if (wb <= 0) continue;
          const u = .5 - k / bands.length, v = u - 1 / bands.length;
          g.beginPath(); g.moveTo(a.x + a.nx * u * wa, a.y + a.ny * u * wa); g.lineTo(b.x + b.nx * u * wb, b.y + b.ny * u * wb); g.lineTo(b.x + b.nx * v * wb, b.y + b.ny * v * wb); g.lineTo(a.x + a.nx * v * wa, a.y + a.ny * v * wa); g.closePath(); g.fill(); g.stroke();
        }
      }
      for (const s of bits) {
        s.life += dt; const k = s.life / s.max; if (k >= 1) continue;
        s.x += s.vx * dt; s.y += s.vy * dt; s.vx *= 1 - 1.6 * dt; s.vy = s.vy * (1 - 1.6 * dt) + size * .7 * dt; s.a += s.w * dt;
        g.globalAlpha = 1 - k * k; g.fillStyle = s.c; g.beginPath();
        for (let i = 0; i < 10; i++) { const q = s.a + i * Math.PI / 5, e = i % 2 ? s.s * .42 : s.s; g.lineTo(s.x + Math.cos(q) * e, s.y + Math.sin(q) * e); }
        g.fill();
      }
      if (!p.end || bits.some(s => s.life < s.max)) return requestAnimationFrame(step);
      c.remove(); pic.style.transform = ''; pic.classList.remove('away'); busy = false;
    };
    requestAnimationFrame(step);
  };
  pic.addEventListener('click', go);
  pic.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
}

/* ---------- addresses that aren't on the menu, except for some people ---------- */
async function secret() {
  let name = '';
  try { name = loose(decodeURIComponent(/^\/([^/]{1,180})\/?$/.exec(location.pathname)?.[1] ?? '')); } catch { return; }
  if (!name) return;
  const key = await stretch('page/' + name);
  let p = null;
  for (const b of PAGES) if (p = await open(key, b)) break;
  if (!p) return;
  const j = await openJoke(key);
  if (j?.piece) keep(key, j);
  document.title = '\u200b'; document.body.className = 'void'; document.body.replaceChildren();
  if (p.bg) {
    const m = new Image(), tall = p.tall && matchMedia('(orientation: portrait)'), set = () => { m.src = blobUrl(tall?.matches ? p.tall : p.bg); };
    set(); tall?.addEventListener('change', set);
    m.alt = ''; m.className = 'bg'; document.body.classList.add('scene'); document.body.classList.toggle('dark', !!p.dark); document.body.append(m);
  }
  const line = p.text && make('p', p.text);
  if (line) document.body.append(line);
  if (p.img) { const m = new Image(); m.src = blobUrl(p.img); m.alt = p.alt; document.body.append(m); if (p.tap && line) tappable(m, line, p.tap); }
  if (p.fx) moving(p.fx);
  if (p.audio) { const m = make('audio'); m.controls = true; m.src = blobUrl(p.audio); document.body.append(m); }
}
if (typeof PAGES !== 'undefined' && $('nope')) secret().catch(() => {});
})();

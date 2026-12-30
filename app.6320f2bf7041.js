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
const SEALED = {"salt":"OGB//eYfDX6N3/RPsjvCpA==","iter":600000,"jokes":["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"],"pieces":14,"vault":"Rj4FDLjI49IjxRPLZ1NFs2zwf4s9vaUlPgZVHoHE4gSlPaqwyZ9vrmcrH4WilZu1kvKZsr9UTHBUnxg3TYEopY35EKVuKJYk/njyb/HXPWejkBv1YeKUel1HO6Guu3fh5z52Vre8dSuVrCBCb6EB/u27zxQhgeEC4ETYztKRvMPO5NlIVSmC6LsZUWiHpT+ePU52sRo0K0PF7UM3T8GIMDiWdyc8+B9ubj0T5TzjdxnVnmwaTKbVdxrZtjvxpyj7aHm0VVMvEZioZ0ckd3aGCeR8r9k8JLpe/BfbcMhQOCwPv25GDmIBkhDRZdZvI3r9ZaQsYXANoE+N5w11rRBMJ0QwfMyDYALQ11xN7kerEa8sr7V9RdVQc1fEFkeWyyR1wxPXYy74sJzlW2weJ+IZYhX6aSHOHwtsManWqiYTdel2wttgpge60e+YzEw5KphVS4gUKEZtA8LR2iJqdG7PPKcSUEU+jNcb1dai6bof8nEEf2SultfXHdVdqPpp6ZtdCM5s0jd3MilOPnJXHDQqCajrMP7NS5mYjI/NcV3i3BsCulPc/kZNljKWFgSohBVhXIkqp1WJk0R/wdw+ECEPARNlKyfiAt1/Cnz4lFCaFvtOitZ0c4lMaMNt44QSqxzkdDUS6E9dMBm/wlecUywJfkK4eTzJj9435vp7pnSHCYcCMLdG4aQnJMRdmr2xV2iDNeCUmrRC0Og7thYO","asks":[{"q":"sum slight","piece":2},{"q":"musu grupe","piece":6},{"q":"variants of mice","piece":8}],"photos":["01-pack","01-bowl","02-pack","02-bowl","03-pack","04-pack","04-bowl","05-pack","05-bowl","06-pack","06-bowl","07-pack","07-bowl","08-pack","08-bowl","09-pack","09-bowl","10-pack","10-bowl","11-pack","11-bowl","12-pack","12-bowl","13-pack","13-bowl","14-pack","14-bowl","15-pack","15-bowl","16-pack","16-bowl","17-pack","17-bowl","18-pack","18-bowl","19-pack","19-bowl","20-pack","20-bowl","21-pack","21-bowl","22-pack","22-bowl","23-pack","23-bowl","24-pack","24-bowl","25-pack","25-bowl","26-pack","26-bowl","27-pack","27-bowl","28-pack","28-bowl","29-pack","29-bowl","30-pack","30-bowl","31-pack","31-bowl","32-pack","32-bowl","33-pack","33-bowl","34-pack","34-bowl","35-pack","35-bowl","36-pack","36-bowl","37-pack","37-bowl","38-pack","38-bowl","39-pack","39-bowl","40-pack","40-bowl"]};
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
  if (p.text) document.body.append(make('p', p.text));
  if (p.img) { const m = new Image(); m.src = blobUrl(p.img); m.alt = p.alt; document.body.append(m); }
  if (p.audio) { const m = make('audio'); m.controls = true; m.src = blobUrl(p.audio); document.body.append(m); }
}
if (typeof PAGES !== 'undefined' && $('nope')) secret().catch(() => {});
})();

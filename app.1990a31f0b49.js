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
const SEALED = {"salt":"zCugmJH2KG2IVsmuc6vYQA==","iter":600000,"jokes":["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"],"pieces":11,"vault":"D8x1Pu4w9eAavDgrvd9/aD4A4SgeG7qto6l7BL9FbsgeezgWrlLWzehyXks3RXI061TJebJYky01zsNXIjxdwbdpX0amnAwiIzqbRilaTqzJl7TdUqsDVfS/Q2ANXESoeRmtAtIUwO47PFAg9ThYrMd8jOCNjEAI1nBMrR4CaRiuiAnzq9n6EjY5oZXAOoD3E1kWEhusekVksGlR0KKiHILqkb7aQ2ZN+4NNCV10RhU789zmcBvNUgRFa3jsJIt23GtC1BuxnTtrRV44gXb0wFcZawtiLjcw9zB5E25+4+uPQmOlXZ8pKBkNkNfmofyXZnvh4yWh5oCPhfuXsySCAtSbxbMWmzHSDmrI2hK5BfNassw79TVMttp8xX7ayTL5x1m7td2qAYjOTKpUBj6mk110q1kP3B+2/m9srW3fIlFgIZe5ygPSz0s9IYBBtzIphMyEBILCZF8Z0v8iQm0YRkMQWg/YuxIXtZfTnLjqgVRp0GlnzNsRnv557nUEvnmNH5XrkGo0D8KmGHWZQNysai+B5lx9hQQ5LDkAMOzwvFaTFaICetSh8GAyQLN2Ptu3BYgHFNuTKjffmbGIJYHH7lZh1GeMVoiM5nHIoINJNCzQMjIBezNmVZqvP6DWQhHSrMwnr7RFVGtWbRQ2UnsmOBKS10bXCMTk4xhKJpEF5H0RZl4dP1heLT5auZeidCj1hCgy6u18fyJSwCmA","photos":["01-pack","01-bowl","02-pack","02-bowl","03-pack","04-pack","04-bowl","05-pack","05-bowl","06-pack","06-bowl","07-pack","07-bowl","08-pack","08-bowl","09-pack","09-bowl","10-pack","10-bowl","11-pack","11-bowl","12-pack","12-bowl","13-pack","13-bowl","14-pack","14-bowl","15-pack","15-bowl","16-pack","16-bowl","17-pack","17-bowl","18-pack","18-bowl","19-pack","19-bowl","20-pack","20-bowl","21-pack","21-bowl","22-pack","22-bowl","23-pack","23-bowl","24-pack","24-bowl","25-pack","25-bowl","26-pack","26-bowl","27-pack","27-bowl","28-pack","28-bowl","29-pack","29-bowl","30-pack","30-bowl","31-pack","31-bowl","32-pack","32-bowl","33-pack","33-bowl","34-pack","34-bowl","35-pack","35-bowl","36-pack","36-bowl","37-pack","37-bowl","38-pack","38-bowl","39-pack","39-bowl","40-pack","40-bowl"]};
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
async function start() {
  form('pw', async () => {
    const w = loose($('guess').value);
    if (!w) return 'Type something first.';
    const key = await stretch(w), j = await openJoke(key);
    if (!j) return 'Wrong password.';
    $('guess').value = '';
    if (j.piece) { keep(key, j); await vault(); }
    return j.say;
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
  if (p.img) { const a = make('a'), m = new Image(); m.src = a.href = blobUrl(p.img); m.alt = p.alt; a.download = p.download; a.append(m); document.body.append(a); }
  if (p.audio) { const m = make('audio'); m.controls = true; m.src = blobUrl(p.audio); document.body.append(m); }
}
if (typeof PAGES !== 'undefined' && $('nope')) secret().catch(() => {});
})();

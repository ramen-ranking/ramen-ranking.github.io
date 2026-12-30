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
const SEALED = {"salt":"+rrIxrL7dlIMoaNVPuINDw==","iter":600000,"jokes":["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"],"pieces":12,"vault":"jcm31SEoJmhwX1pKG2JA38vAHyxuP3oNexUGSrIH8IYya93CS++FTX3HqFHZhzVhe+/uhBLzUFgAcOZhRXabCtwY3WHn+MfLe7GtIGfgLdcODl3VZBBnx28QzLabf4kuxjITsf9ygHTp7y2klNRuu+1otKHQzL3OX8d0ApaipD/TjRy8FPsrVGfaS1y7svUeqnv7pAee/izxMmrIui/V+r9ScEtcbd8A3O4YONKchManKZeKB/1g2IYnh8eFpO07OwUu+/ZksNB+iGs3r4omI9IVUikhyLOFvT4IHC5JT164FndjAbyte/+8+7vIksMCuTyfnyhNrYrBEfdkBUlkIlIyIdOnkmxWAasg8C4SuHKOaPSBkqiFjMHKSV0rWuyUf3jVDDoNU7KvrnF4TRK3Nw6KQaDWPHf3nSvMW5KFqGEN5Yw9BkkT4nVhKw3cienksT39gb4ixjdbAmucGXJWvYxHSwdLadEzXWVQNkLDIsDJV5Ib3G7O3lXB40IrD8HF9DfazNMxjS7ozijE9lMVaCg/ai5CeNLiPZMdoe/s5FL0agLwP+Y67F1c3J+99eB1+lZoXayNRUfpINykQ3dPNCQ1QOQ5nqNiaQg9075XTaW0wopOIcUsSNukZRONJh1b+7alnSWtthHMYgd8p5N7nWMdwM7VqzGnnWyuHws/Qvd478JcZYPepknnCwz4GddQN+kUDjF0vGByT5Ew","asks":[{"q":"sum slight","piece":2},{"q":"musu grupe","piece":6}],"photos":["01-pack","01-bowl","02-pack","02-bowl","03-pack","04-pack","04-bowl","05-pack","05-bowl","06-pack","06-bowl","07-pack","07-bowl","08-pack","08-bowl","09-pack","09-bowl","10-pack","10-bowl","11-pack","11-bowl","12-pack","12-bowl","13-pack","13-bowl","14-pack","14-bowl","15-pack","15-bowl","16-pack","16-bowl","17-pack","17-bowl","18-pack","18-bowl","19-pack","19-bowl","20-pack","20-bowl","21-pack","21-bowl","22-pack","22-bowl","23-pack","23-bowl","24-pack","24-bowl","25-pack","25-bowl","26-pack","26-bowl","27-pack","27-bowl","28-pack","28-bowl","29-pack","29-bowl","30-pack","30-bowl","31-pack","31-bowl","32-pack","32-bowl","33-pack","33-bowl","34-pack","34-bowl","35-pack","35-bowl","36-pack","36-bowl","37-pack","37-bowl","38-pack","38-bowl","39-pack","39-bowl","40-pack","40-bowl"]};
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
  form('pw', async () => {
    const w = loose($('guess').value);
    if (!w) return 'Type something first.' + hint();
    const key = await stretch(w), j = await openJoke(key);
    if (!j) return 'Wrong password.' + hint();
    $('guess').value = '';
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

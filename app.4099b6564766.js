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
const SEALED = {"salt":"r/7PSDe/Ix8z7sp7vH7L+w==","iter":600000,"jokes":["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"],"pieces":10,"vault":"bFezlnYCMR9VgS64ae/NY2ezV9VZfOEDBkC6INXY6HussSZ8jvlbDjjm4grNXX4NztVnHPIidHnBTjM093WVEgoLdLAJ1Ts2S2MGObVWXgmerZ1COdwRcmMTSNxBM9qg+0G1VMo0peJ1ZJ6CQKjoXY7M9SZqIp36vReKdUWOh9NRDzzvUrY+wpqIHD58lYviDbpmHqlOyBwwqEajWWaDHdWGiRenHO903VfJ+10UPJwI8Z3+1ocL1fHZL9gSfEAK6xTSkUKOkuXsYt9AHH5Q+v5/qVKso7YLsUfsr2t3AnGHaTMOsBM/xqUYZUiqLb6pKzu+KcU9X+QuDCoI+tqSwu08tDSFiE8MbMmjXhqDI4w0Mk6d+DD8iw22+gjXBHqAHJICA5qZRV4rkhcpDl26PDUgw3UXrzWFMKGrAOlfI8CB3jm7RPK/KkGOl1BDi74f4wtbE2sTp8uPCl3mTNl2YLDPNexwNTrDw10QOlq0eWf2FSGDGScHJ/NLfT6BjkI/a5cScUuwln+KcIo2w7gbp7cJKMeXxdZcGWKJoM+Tql14IWSldWHDSKcKz/0Qe7bxcp5xZh5tgjT87wcASSfqJs33F+94F+Lzcyw1qGKT4ygBNUPVa/5/uFcdILgt7dTpgXQNBVpXGpUzmr17BTottJqwl1CnwxJ9+hiEjp+tySH9InhbxXPCcLVHuSTt96wdio26Hr4pSSjTYvR6","photos":["01-pack","01-bowl","02-pack","02-bowl","03-pack","04-pack","04-bowl","05-pack","05-bowl","06-pack","06-bowl","07-pack","07-bowl","08-pack","08-bowl","09-pack","09-bowl","10-pack","10-bowl","11-pack","11-bowl","12-pack","12-bowl","13-pack","13-bowl","14-pack","14-bowl","15-pack","15-bowl","16-pack","16-bowl","17-pack","17-bowl","18-pack","18-bowl","19-pack","19-bowl","20-pack","20-bowl","21-pack","21-bowl","22-pack","22-bowl","23-pack","23-bowl","24-pack","24-bowl","25-pack","25-bowl","26-pack","26-bowl","27-pack","27-bowl","28-pack","28-bowl","29-pack","29-bowl","30-pack","30-bowl","31-pack","31-bowl","32-pack","32-bowl","33-pack","33-bowl","34-pack","34-bowl","35-pack","35-bowl","36-pack","36-bowl","37-pack","37-bowl","38-pack","38-bowl","39-pack","39-bowl","40-pack","40-bowl"]};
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
  document.title = p.title; $('nope').textContent = p.title; $('nope-text').textContent = p.text;
  const box = $('secret'); box.replaceChildren();
  if (p.img) { const m = new Image(); m.src = blobUrl(p.img); m.alt = p.alt; box.append(m); }
  if (p.audio) { const m = make('audio'); m.controls = true; m.src = blobUrl(p.audio); box.append(m); }
  const j = await openJoke(key), a = make('a', 'Back to the password box'); a.href = '/';
  if (j?.piece) { keep(key, j); box.append(make('p', j.say, 'solved')); }
  box.append(a);
}
if (typeof PAGES !== 'undefined' && $('nope')) secret().catch(() => {});
})();

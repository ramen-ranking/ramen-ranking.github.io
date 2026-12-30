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
const SEALED = {"salt":"2SFgKv83kgjF2SLvDuHqYQ==","iter":600000,"blobs":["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"],"final":"O3pzIj+xClUFeiI8iehenpFc24pW4xri6K77h9zCoXGPXzDIJA5pAPqPR+n3EgXQVdEIoDORRjN6jVXQkBNRp+1vBDVel06xxTdL5zzwD7eU/kgdZ3+1TZD90/b/psSnUp8AoInt0WSsYlXNroWBTKyLjS0yHCrRdAz6S/s3KVlQJ5C8kOMh9Rjn84XyK/5piw5WTN/TsbMMoWk2HAM4e+P/jfgNOxPEgQHjEakXkhOn1qsmi6DvmNIB8BedpNBYPK9BWGi2el78AS82pJJIfiZu3jdqQWe0jGdsS+N+qZxdLveT/EM8PTf/nauULvDUUviJEikMIy5sq92C1S74gwb+nwey7ryAHbuLIRHYBDTcgwEe39cdDItrOLCSBkeLksjukik0ylhO4802+k0wNg+KLcABk8on/U58siqie8F+42QVBMTsuZIQSMdtYwxZXFOhoM5xKRZPT7p5g4Nl7WgufbAeGZBn/rUKMNUBaNUcFoJX7uPeWpw7uY5YLbsvh15GNQDZYrbHkanPkVuzEKMbrNDdQFoDis61vtjLGPcWhvpASskvFMNg5jXBiQ/cfi+GUfSMuUjlezItRMwIGOCe4uKbQWDiXQGnMV1oAMXHTQsXYSGLDpDfo5M7CoCvXn/46k8Yp3m5w+n4YZh8/mYYub0iiWoHy6YKFaXav43I0GrEo1jNXxliu1x4/wQbW6daf/3tN5eOie0y+XOEk1B9KGdrw0MfNdEaoNAkV3TU5jgx+f/tAnVunWFF7Gmunm7HpWoGEOtwWgmFMvF5lC3SoYWXM8pQ31V2CKD9VYdD4DZsGVPROynAADfw617/u64jnpyhJBGaPU0+SXEu40wzFzbeSDrtjnyyyTLbijA3KpX4PMV4s87l0og=","vault":"tGL7n1PNRUEGtwR1KZv3kR7kHHwp2YoQsT2L+xe+CULDHLi+n5G/q5jZHQm4DWAyUYav/Hhw1dRJRRE2smI9+o6y9tFLPOh+G0sGTmThViwBxRKJAV98AKzYV64bU1UoYE7xubD6ZomDUkEHdvFRXQMbRRFHKSnuWmmhciR4PJzdgnMVoUp7TGnXdrd7f/ZDQOF+oBfMaajMLIzk1ZpA/BzdMhHa66txnveuZv/u0YO6W+86n3kefU584QsyI3tk9xSJG4NFLLYvs4Kk3hE+4RbwhqTVFS/LG8BDpwV99+UUdByIMtUJPOPpxMTQ5z/2ZW5/4wpdYXGGsia1OnK8P1z2hBVzaKGzKGu8Uqdhgo3iLHBwzOP7aqO2SKbUqVXIXxibtXewEUMNE6eHWMYzx/7+vRNnxJLxZ9On1C46ZYt1BYGyPuYmr+umVrd6VUPBxwdCSn1WC3KcEvWaq0sjcNXBYuXis737DwRrWJamVNJIPx4PqeeMIw6AByIubTKssYfzJNdQbEJulIOBCgdJ/6g75HQ1A0tVHNtZQFhS0KMdTLtuPST/DRNT6WJSHYqORQtmq5Sln6n9sNtkqpv4zNnnP+/Z1eXvyfSTEcAxYj7KkqYTHNOsdqBASys8mvF0CWKZiadOlYsMdumKEbrHYIpTBC25csMZIWhD4ZI6tc+ElDcmfP+xj+k7rlrgGlig7rBnFUCSzMPow9nFI2unNJkLQrWNqRVmwF6NuvSwbt0KGsDbQp/LCqHvRiUReeTJ0jpU0k3meGHxG1Zwx3R0W32mif7EM+fjxiCUEcOZP9vgeDs4sX8syhhYK1UCvvawl5b1ASp7eI7u+JEDNQfIYOWaATN4t6kAK/ZiRIyLM2csZHRJBcBqCAIwv0YUa7k/SKK1Hl1EhGn+7N16aZHXJJjB7b07LMftV1GLPwCim7SLC4OWJRffg8AzsamkXnXo5ofYaDfdOf7Ui3E0","jokes":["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"],"asks":["sum slight"],"pieces":10};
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
async function openAny(key) {
  for (const b of SEALED.blobs) { const r = await open(key, b); if (r) return r; }
  return null;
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
const found = new Map();
let keyTwo = null;
async function tryWord(word) {
  if (!norm(word)) return null;
  const key = await stretch(word), egg = await openAny(key);
  if (!egg) return null;
  const fresh = !saved().includes(hex(key));
  save(hex(key)); found.set(egg.id, egg);
  effect(egg.fx); note(egg, fresh); await shelf();
  return egg;
}

/* ---------- showing them ---------- */
let timer;
function note(egg, fresh) {
  $('egg')?.remove();
  const box = make('div'); box.id = 'egg'; box.setAttribute('role', 'status');
  box.append(make('b', (fresh ? 'Egg found: ' : 'Found again: ') + egg.title), make('span', egg.text + ' '));
  if (!$('eggs')) { const a = make('a', 'See your eggs'); a.href = '/'; box.append(a); }
  document.body.append(box);
  clearTimeout(timer); timer = setTimeout(() => box.remove(), 9000);
}
function effect(fx) {
  if (fx === 'spicy') document.body.classList.add('spicy');
  if (fx !== 'rain' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (let i = 0; i < 26; i++) {
    const p = new Image(); p.src = `/photos/${String(1 + i).padStart(2, '0')}-pack.webp`; p.alt = ''; p.className = 'fall';
    p.style.left = Math.random() * 94 + 'vw'; document.body.append(p);
    p.animate([{ transform: 'none' }, { transform: `translateY(${innerHeight + 260}px) rotate(${Math.random() * 720 - 360}deg)` }],
      { duration: 2200 + Math.random() * 2200, delay: Math.random() * 1500, easing: 'ease-in', fill: 'both' }).onfinish = () => p.remove();
  }
}
async function shelf() {
  const list = $('eggs');
  if (!list) return;
  for (const [id, egg] of found) {
    const li = list.children[id - 1];
    if (!li || li.classList.contains('got')) continue;
    li.classList.add('got'); li.querySelector('h3').textContent = egg.title; li.querySelector('p').textContent = egg.text;
  }
  const n = found.size, all = list.children.length;
  $('k2').textContent = `Key two: ${n} of ${all} hidden words`; $('k2').classList.toggle('got', n === all);
  if (n !== all || $('final')) return;
  const pieces = [...found].sort((a, b) => a[0] - b[0]).map(e => e[1].piece).join('');
  const two = await sha(utf.encode(pieces)), last = await open(two, SEALED.final);
  if (!last || $('final')) return;
  keyTwo = two;
  const box = make('div'); box.id = 'final'; box.append(make('h2', last.title), make('p', last.text)); list.after(box);
  await vault();
}
/* Inside jokes. Reading this won't help, you had to be there. */
const jokes = new Map();
const loose = s => s.normalize('NFKD').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
async function openJoke(key) {
  for (const b of SEALED.jokes) { const r = await open(key, b); if (r) return r; }
  return null;
}
function keep(j) {
  jokes.set(j.piece, j.bit);
  if ($('k3')) { $('k3').textContent = `Key three: ${jokes.size} of ${SEALED.pieces} pieces`; $('k3').classList.toggle('got', jokes.size === SEALED.pieces); }
}
async function tryJoke(word) {
  if (!loose(word)) return null;
  const key = await stretch(loose(word)), j = await openJoke(key);
  if (j?.piece) { save(hex(key)); keep(j); }
  return j;
}
async function restore() {
  for (const h of saved()) { const e = await openAny(unhex(h)); if (e) found.set(e.id, e); else { const j = await openJoke(unhex(h)); if (j?.piece) keep(j); } }
  await shelf();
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
let fails = 0;
form('login', async () => {
  const typed = [$('user').value, $('pass').value];
  if (typed.some(t => /['"]\s*(or|union|;|--|and)\b/i.test(t) || /['"]\s*(;|--)/.test(t))) { await tryWord(["'", 'or', '1=1', '--'].join(' ')); return 'Nice try. There is no database to inject into.'; }
  if (typed.some(t => t.includes('<'))) return 'Shown as plain text, like everything else here: ' + typed.join(' ').slice(0, 80);
  if (await tryWord(typed[1])) return 'Welcome, admin. There’s nothing to manage. The site is a folder of files.';
  return ['Wrong password.', 'Still wrong.', 'It isn’t “password” either.', 'Have you looked around the page?'][Math.min(fails++, 3)];
});

/* ---------- the levels ---------- */
const LSTORE = 'ramen-levels', solved = [];   // solved[i] = { key, page }, page is what the key opened
const tight = s => s.normalize('NFKC').toLowerCase().replace(/[^a-z0-9]/g, '');
let at = 0, urls = [];
const blobUrl = m => { const u = URL.createObjectURL(new Blob([bytes(m.data)], { type: m.type })); urls.push(u); return u; };
async function levelKey(word) {
  const before = solved.at(-1)?.key;
  const k = await crypto.subtle.importKey('raw', utf.encode(tight(word).slice(0, 200)), 'PBKDF2', false, ['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: before ? await sha(before) : bytes(LEVELS.salt), iterations: LEVELS.iter }, k, 256));
}
async function climb(key) {
  const page = solved.length < LEVELS.locked.length && await open(key, LEVELS.locked[solved.length]);
  if (page) solved.push({ key, page });
  return !!page;
}
function show(i) {
  at = i;
  const all = LEVELS.locked.length, p = i ? solved[i - 1].page : LEVELS.first, box = $('level');
  urls.forEach(u => URL.revokeObjectURL(u)); urls = []; box.replaceChildren();
  const h = make('h3', p.title); h.tabIndex = -1;
  if (i < all) box.append(make('p', `Level ${i + 1}`, 'soft'));
  box.append(h, make('p', p.text));
  if (p.code) box.append(make('pre', p.code));
  if (p.img) { const m = new Image(); m.src = blobUrl(p.img); m.alt = p.alt || ''; box.append(m); if (p.file) { const a = make('a', 'Take it home'); a.href = m.src; a.download = p.file; box.append(a); } }
  if (p.audio) { const m = make('audio'); m.controls = true; m.src = blobUrl(p.audio); const a = make('a', 'Download the sound'); a.href = m.src; a.download = 'sound.wav'; box.append(m, a); }
  if (i < solved.length) box.append(make('p', `Solved: ${solved[i].page.was}`, 'solved'));
  [...$('steps').children].forEach((li, n) => { const b = li.firstChild; b.disabled = n > solved.length; b.classList.toggle('done', n < solved.length); if (n === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
  $('k1').textContent = `Key one: ${solved.length} of ${all} levels`; $('k1').classList.toggle('got', solved.length === all);
  return h;
}
async function game() {
  let old = [];
  try { const v = JSON.parse(localStorage.getItem(LSTORE)); if (Array.isArray(v)) old = v.slice(0, 40); } catch { /* start over */ }
  for (const h of old) if (typeof h !== 'string' || !HEX.test(h) || !await climb(unhex(h))) break;
  LEVELS.locked.forEach((_, n) => { const li = make('li'), b = make('button', String(n + 1)); b.type = 'button'; b.disabled = n > 0; b.setAttribute('aria-label', `Level ${n + 1}`); b.addEventListener('click', () => show(n).focus()); li.append(b); $('steps').append(li); });
  form('pw', async () => {
    const w = $('guess').value;
    if (!norm(w)) return 'Type something first.';
    const [key, egg, joke] = await Promise.all([tight(w) && solved.length < LEVELS.locked.length ? levelKey(w) : null, tryWord(w), tryJoke(w)]);
    if (joke && !joke.piece) return joke.say;
    const up = key && await climb(key);
    if (!up && !egg && !joke) return 'Wrong password.';
    $('guess').value = ''; begin();
    if (joke) { await vault(); return joke.say; }
    if (!up) return egg.title + '.';
    try { localStorage.setItem(LSTORE, JSON.stringify(solved.map(s => hex(s.key)))); } catch { /* fine */ }
    show(solved.length).focus(); await vault();
    return 'Right.';
  });
  await restore();
  if (solved.length || found.size || jokes.size) begin();
  await vault();
}
/* The front page looks normal until something opens. Then the puzzle takes over the big photo's spot. */
function begin() {
  if (!$('run').hidden) return;
  $('run').hidden = $('level').hidden = false; $('best').hidden = $('clue').hidden = true;
  document.querySelector('header').classList.add('on'); show(solved.length);
}

/* ---------- the vault: both keys, then the photos ---------- */
let isOpen = false;
async function vault() {
  if (isOpen || !keyTwo || jokes.size < SEALED.pieces || solved.length < LEVELS.locked.length) return;
  const both = new Uint8Array(96); both.set(solved.at(-1).key); both.set(keyTwo, 32);
  both.set(await sha(utf.encode([...jokes].sort((a, b) => a[0] - b[0]).map(j => j[1]).join(''))), 64);
  const v = await open(await sha(both), SEALED.vault);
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
  for (const name of LEVELS.photos) {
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
  $('all').addEventListener('click', () => { for (const n of LEVELS.photos) if (!change.has(n)) { change.set(n, 'gone'); draw(n); } });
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
if (typeof LEVELS !== 'undefined' && $('level')) game();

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
  if (j?.piece) { save(hex(key)); keep(j); box.append(make('p', j.say, 'solved')); }
  box.append(a);
}
if (typeof PAGES !== 'undefined' && $('nope')) secret().catch(() => {});

/* ---------- keys ---------- */
const last = [], arrows = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' };
addEventListener('keydown', e => {
  if (e.target instanceof HTMLInputElement) return;
  last.push(arrows[e.key] || String(e.key).toLowerCase()); if (last.length > 10) last.shift();
  if (last.length === 10 && last[0] === 'up' && last[9] === 'a') { const w = last.join(' '); last.length = 0; tryWord(w).catch(() => {}); }
});

console.log('%cRamen ranking', 'font:700 28px sans-serif;color:#f2a600');
console.log('Welcome to the kitchen. The word here is "menma". Nothing you paste in this console can hurt anyone but you.');
})();

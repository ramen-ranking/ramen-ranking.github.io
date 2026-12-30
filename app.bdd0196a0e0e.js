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
const SEALED = {"salt":"LPajTysfUR0iqSyrysN0mQ==","iter":600000,"blobs":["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"],"final":"AGk6X0bnnamH7/LDLoasqj9OgyyTDk8IBRIjWvypQPpBRpxFwZrcUsh4QWYyCURhdebr815iUayK9+3w+gfSESL34qxT5ODGbS1xFvhAbgiTuuaNWRc1atyjhKmVJwYuOpfXRjuXYp8LHf4AGQ944GM1ncwD/0WPFuinN08jva+GI6tYFuuIIIO48D24vrvH9V5akw5z/W6rKvm+z9rvlceyk6PLqt+SJXe9loFOxNGrDvNMloICxyhizi4fOtoeWs5VVY1IAmz+piNSF1wuz7hPb8K4veW7GuE24Lq0D7WMitDjfUrljBYdapXq4JXONuaWawzrjqhvlKHZ9Q9J0/zv/ahuJe29ooC2ty+wJyQiQKjcBy7mIm3f+v3q1E6Z8qR50BDpYUVAa4lCbyxDpARzyIzsL4cCcC3ASzVQTrIo7lows9LTxVF6ZBMOGDnooCDtn1sQhu6NIaS2I+K1hejqDSnLgeo244ZghswMAiEAe9DjoEvj2kcyS55Ccn7QQ1oOttBNhch2vMXmsHTynSzCvZfZTxmwj1XtSLoBbSHEgxFgptJWB6Fg4S0uROlAR6xDrwBhBjDtarvmtYjwgIpuJK3q3Sv046zPdEFCpb4jFDNdUCASODvw2XfPECzufLv4h4xhCXklRBijz5ct6YP2cW+fUDPhH9rBzWafC/cinlM4bgoT7tiCI0wi6Qz5LNo68Rxh+Nxkw11cxdAZSawmeJXE0CtO0YWLrj4cc5XCSc5Lo7c303jZKgZbeNylqCiIeZx5niIpt5ZrBdkTSpM5AUlh818epGIiEwZFtq8ihUEvWUPwWDEIHcikaKgChQPpIcioA4PbOdN49XVQpAqRTIiLztLatCt7hlx4n4s4zDbcd361nNTPVGU=","vault":"smPqeGGNSi58I4Yh9x9z+j8p9XKZY8miD0Pnpv/gVEGmGRR74yIDlnPrk5EzM3j2Nni50ZmL6p5izsvgMZp9KBUsaOCkeWJXkiLpn7MCNl86resWPXRMNRkEqpFC5sXEFSewrGGy2BHWFY9OPqGWw9Zi33d9xcI1LL48h+U9IIeXA3zocD6NZFGQv0VS2/E48LgMmefHFwcxs4UqrxHEIZ14lS5jEynVRUC6X/cF7wgkO8VVak7y9tL8o5wGqf3BJcyxMdj9AoQsVHbrQnq2oxoiZ6c3ml6mDkXexlld6OXIuvqqDd2YCxdTIRVgqOXyGOLkaGCR2yoxtS6PuYEAbStD3/EYJF0NcIjvmO8snK0mrr2G4ANacrHdsM5cAfMWaV01z5ASg64W2JVzYFChtILN19dJf+EWGBv70sosf6cwcmgQZaKfcGy1GfvF5d9optyAeOeziL8+uRbOTZgrfWyJ+UCmU8HWJr+IBZUPjeLIsEG3oL2bi2ylBSIgAfhl23ugGjgK/mToxkYiWo6SsAqEsXg+HvpqJcQwpUiddQ+5dK9bxjaUqAK2KXfN4RqSKYNmmSkPE9eFgoYDXnyYCrsZ4J3bSdkogiTty1SVpCtEZHiWyWhK/UMe2vKnlvNsr3SaQFx2d1WUk70S5U1AH7Fb+Juds3ni7YNGp+RRibOKgnOlOydZdWfSEXv7TXzohh9ANh7OEoIEsbicAGo/j2QTPAghbXpbDcE1cKoPHu6ORCCzadWIX5nzafa3t1NAX78KlbNNG/a2aWMUZyBaEFLVY5xWYpX1JyW8kSat2kBRBtNNLI6ruIh6XUXLdLPps0VlLUgEeixag7jv2wAn8LMWUTrI5kWI8hsf4ZwzAd68F7eqHJxNiOt8lTGoss/pR2WOK4FH8FFBh+nnzZyzLmwoOSBRNjzXC7IHE5u5m+YNOGm6iBqHVMw6HEXbtt4gdJ+WuGS7ulgsWUec","jokes":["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"],"asks":["sum slight"],"pieces":3};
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

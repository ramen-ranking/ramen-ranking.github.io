// Runs on GitHub when somebody opens an issue called "Cracked".
// The attached file has to be signed with the key from inside the vault, for the account that posted it.
import { createPublicKey, verify } from 'node:crypto';
import { readFileSync as read, writeFileSync as write, existsSync, copyFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const PUB = 'MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAElKoIICpE9QZK1IAayBWzZi8wHo1BUbN1r325dJ/erwmfhvZT2JdToN7y1FMx2FvjoiPbVbrr9cSEF9fQPnG6Kw==', LIMIT = 24e6, MAX = 150000;
const NAME = /^\d{2,4}-(pack|bowl)$/, SECRET = '03-bowl';

/* Rebuilds a still WebP from its picture data only. Colour profiles are dropped, anything else unexpected means no. */
export function webp(b) {
  if (b.length < 30 || b.length > MAX || b.toString('latin1', 0, 4) !== 'RIFF' || b.toString('latin1', 8, 12) !== 'WEBP' || b.readUInt32LE(4) + 8 !== b.length) return null;
  const keep = []; let i = 12, pictures = 0;
  while (i + 8 <= b.length) {
    const id = b.toString('latin1', i, i + 4), n = b.readUInt32LE(i + 4), end = i + 8 + n + (n & 1);
    if (!['VP8 ', 'VP8L', 'VP8X', 'ALPH', 'ICCP'].includes(id) || end > b.length) return null;
    const part = Buffer.from(b.subarray(i, end));
    if (id === 'VP8X') { if (n !== 10) return null; part[8] &= 0x10; }
    if (id === 'VP8 ' || id === 'VP8L') pictures++;
    if (id !== 'ICCP') keep.push(part);
    i = end;
  }
  if (i !== b.length || pictures !== 1) return null;
  const body = Buffer.concat(keep), head = Buffer.from('RIFF\0\0\0\0WEBP', 'latin1');
  head.writeUInt32LE(body.length + 4, 4);
  return Buffer.concat([head, body]);
}

/* Returns { login, id, gone, fresh } or null. The signature is checked before the contents are looked at. */
export function check(user, text) {
  const login = String(user?.login ?? ''), cut = text.indexOf('\n'), sig = text.slice(0, cut), body = text.slice(cut + 1).trimEnd();
  if (!/^[a-z\d][a-z\d_-]{0,38}$/i.test(login) || !Number.isSafeInteger(user.id) || !/^[A-Za-z0-9+/]{86}==$/.test(sig)) return null;
  const key = createPublicKey({ key: Buffer.from(PUB, 'base64'), format: 'der', type: 'spki' });
  if (!verify('sha256', Buffer.from(`ramen-vault\n${login.toLowerCase()}\n${body}`), { key, dsaEncoding: 'ieee-p1363' }, Buffer.from(sig, 'base64'))) return null;
  let d; try { d = JSON.parse(body); } catch { return null; }
  const ok = n => typeof n === 'string' && NAME.test(n) && n !== SECRET && existsSync(`photos/${n}.webp`);
  const gone = [...new Set(Array.isArray(d?.gone) ? d.gone : [])].filter(ok), fresh = [];
  for (const [n, v] of Object.entries(d?.new ?? {})) {
    if (!ok(n) || gone.includes(n) || typeof v !== 'string') continue;
    const b = webp(Buffer.from(v, 'base64'));
    if (b) fresh.push([n, b]);
  }
  return { login, id: user.id, gone, fresh };
}

async function attachment(body) {
  const url = /https:\/\/github\.com\/user-attachments\/files\/\d{1,20}\/[\w.-]{1,80}\.txt/.exec(String(body ?? '').slice(0, 5000))?.[0];
  if (!url) return null;
  let r = await fetch(url);
  for (let i = 0; i < 3 && !r.ok; i++) { await new Promise(y => setTimeout(y, 5000)); r = await fetch(url); }
  if (!r.ok) return null;
  const parts = []; let size = 0;
  for await (const p of r.body) { size += p.length; if (size > LIMIT) return null; parts.push(p); }
  return Buffer.concat(parts).toString('utf8');
}

const run = (c, ...a) => execFileSync(c, a, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
const commit = m => { run('git', 'add', '-A'); run('git', '-c', 'user.name=ramen-vault', '-c', 'user.email=ramen-vault@users.noreply.github.com', 'commit', '-q', '--allow-empty', '-m', m); };

async function main() {
  const { issue } = JSON.parse(read(process.env.GITHUB_EVENT_PATH, 'utf8')), repo = process.env.GITHUB_REPOSITORY, no = String(Number(issue.number));
  const close = t => { run('gh', 'issue', 'comment', no, '--repo', repo, '--body', t); run('gh', 'issue', 'close', no, '--repo', repo); };
  const text = await attachment(issue.body);
  const win = text && check(issue.user, text);
  if (!win) return close('That file isn’t signed by the vault for this account. If you did open the vault, check that the username you typed is the one you posted from.');
  for (let go = 0; ; go++) {
    run('git', 'fetch', '-q', '--depth', '1', 'origin', 'main'); run('git', 'reset', '-q', '--hard', 'FETCH_HEAD');
    const was = existsSync('winner.json') ? JSON.parse(read('winner.json', 'utf8')) : null;
    if (was && was.id !== win.id) return close(`You really did open the vault. ${was.login} got here first though, so the photos and the prize are theirs.`);
    if (!was) {
      const date = new Date().toISOString().slice(0, 10), line = `<!--prize-->Cracked by <a href="https://github.com/${win.login}" rel="noopener noreferrer">${win.login}</a> on ${date}. The photos are theirs now.<!--/prize-->`;
      write('winner.json', JSON.stringify({ login: win.login, id: win.id, date, issue: Number(no) }) + '\n');
      for (const f of ['index.html', 'break-in/index.html']) write(f, read(f, 'utf8').replace(/<!--prize-->[\s\S]*?<!--\/prize-->/, () => line));
    }
    for (const n of win.gone) copyFileSync('.github/gone.webp', `photos/${n}.webp`);
    commit(`Vault opened, ${win.gone.length} photos deleted`);
    try { run('git', 'push', '-q', 'origin', 'HEAD:main'); break; } catch (e) { if (go > 3) throw e; }
  }
  try { run('gh', 'api', '-X', 'POST', `repos/${repo}/pages/builds`); } catch { console.log('Pages build not requested'); }
  if (win.fresh.length) {
    const branch = `photos-${no}`;
    run('git', 'checkout', '-q', '-b', branch);
    for (const [n, b] of win.fresh) write(`photos/${n}.webp`, b);
    commit(`New photos from the vault, ${win.fresh.length} of them`);
    run('git', 'push', '-q', 'origin', `HEAD:${branch}`);
  }
  close(`The vault opened for you. Photos deleted: ${win.gone.length}. Photos waiting for the owner to look at: ${win.fresh.length}.${win.fresh.length ? `\n\nOwner: [look at every photo here](https://github.com/${repo}/compare/main...photos-${no}), then create the pull request and merge it to put them on the site.` : ''}`);
}
if (process.env.GITHUB_EVENT_PATH && process.argv[1]?.endsWith('claim.mjs')) await main();

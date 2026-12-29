/* IEN Mate 알림 서버 (Cloudflare Worker).
   앱이 알릴 시각만 보내 두면 그 시각에 기기로 빈 신호를 보낸다. 무엇을 알릴지는 기기 안의 sw.js가 정하므로
   여기에는 이름, 과목, 공부 기록이 저장되지 않는다. 저장하는 것: 기기의 알림 주소(ep)와 알릴 시각(분 단위)
   같은 계정의 기기들은 한 묶음(g)으로 알림을 함께 받는다. 묶음 이름은 앱이 만든 무작위 글자이고 계정과 이어지는 정보가 없다.
   알림 글(b)은 그 계정의 기기만 아는 열쇠로 잠겨 있어 서버는 읽을 수 없다. v는 기록의 나이라서, 옛 기록을 가진 기기가 새 알림을 덮지 못한다
   GET /key   공개 키
   POST /sub  { ep, t: [분, ...], g, v, b }  등록하거나 시각을 바꾼다. g가 있으면 묶음의 모든 기기에 적용한다
   POST /plan { g, t, v, b }  알림을 안 받는 기기가 묶음의 알림을 바꾼다. 답의 d는 묶음에서 알림을 받는 기기 수
   POST /list { g }    묶음의 잠긴 알림 글을 준다. sw.js가 신호를 받았을 때 읽는다
   POST /unsub { ep }   지운다
   POST /test { ep }    지금 한 번 보낸다 (1분에 한 번)
   POST /away { ep, k, t: [밀리초, ...] }  강제 모드 중에 앱을 떠났다. 등록된 기기만, 몇 초 단위로 부른다
   POST /back { ep, k } 돌아왔다. k는 보낸 때라서 늦게 도착한 옛 소식은 버린다. 답: { known 등록돼 있나, got 떠난 신호를 받았나, s: [보낸 결과 코드] }
                        o가 1이면 같은 계정의 다른 기기가 대신 보낸 것. 부르기만 멈춘다 */
import { DurableObject } from 'cloudflare:workers';

const HOSTS = [/^fcm\.googleapis\.com$/, /^([a-z0-9-]+\.)*push\.apple\.com$/, /^([a-z0-9-]+\.)*push\.services\.mozilla\.com$/, /^([a-z0-9-]+\.)*notify\.windows\.com$/];
const MAX = 5000, LATE = 60, BATCH = 22; // 기기 수, 이만큼(분) 늦은 알림은 버린다, 한 번에 보낼 수
const b64 = u => btoa(String.fromCharCode(...new Uint8Array(u))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const now = () => Math.floor(Date.now() / 6e4);

export default {
  async fetch(q, env) {
    const O = env.ORIGIN, H = { 'access-control-allow-origin': O, 'access-control-allow-headers': 'content-type', 'access-control-allow-methods': 'GET,POST', 'access-control-max-age': '86400', vary: 'origin' };
    const say = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...H, 'content-type': 'application/json' } });
    if (q.method === 'OPTIONS') return new Response(null, { status: 204, headers: H });
    const p = new URL(q.url).pathname, C = env.CLOCK.get(env.CLOCK.idFromName('main'));
    if (q.method === 'GET') return p === '/key' ? say({ key: await C.key() }) : p === '/' ? say({ ok: 1, name: 'IEN Mate 알림 서버' }) : say({ error: 'not_found' }, 404);
    if (q.method !== 'POST' || !['/sub', '/plan', '/list', '/unsub', '/test', '/away', '/back'].includes(p)) return say({ error: 'not_found' }, 404);
    if (q.headers.get('origin') !== O) return say({ error: 'origin' }, 403);
    let b; try { const t = await q.text(); if (t.length > (p === '/sub' || p === '/plan' ? 16e4 : 8000)) return say({ error: 'too_big' }, 413); b = JSON.parse(t); } catch (e) { return say({ error: 'bad' }, 400); }
    const G = typeof b.g === 'string' && /^[\w-]{20,48}$/.test(b.g), T = Array.isArray(b.t) && b.t.length <= 400, B = G && Number.isSafeInteger(b.v) && b.v > 0 && typeof b.b === 'string' && b.b.length < 15e4;
    if (p === '/list') return G ? say(await C.list(b.g)) : say({ error: 'bad' }, 400);
    if (p === '/plan') return T && B ? say(await C.plan(b.g, b.t, b.v, b.b)) : say({ error: 'bad' }, 400);
    let u; try { u = new URL(b.ep); } catch (e) { return say({ error: 'bad' }, 400); }
    const ok = b.ep.length < 1200 && (u.protocol === 'https:' && HOSTS.some(r => r.test(u.hostname)) || env.TEST_HOST && u.host === env.TEST_HOST);
    if (!ok) return say({ error: 'endpoint' }, 400);
    if (p === '/unsub') return say(await C.del(b.ep));
    if (p === '/away' || p === '/back') { const T = p === '/back' ? [] : b.t; if (!Number.isSafeInteger(b.k) || Math.abs(b.k - Date.now()) > 3e5 || !Array.isArray(T) || T.length > 16) return say({ error: 'bad' }, 400); if (p === '/back') return say(await C.back(b.ep, b.k, b.o)); const r = await C.away(b.ep, b.k, T); return say(r, r.error ? r.status : 200); }
    if (p === '/test') { const r = await C.test(b.ep); return say(r, r.error ? r.status : 200); }
    if (!T || b.g && !B) return say({ error: 'bad' }, 400);
    const r = await C.put(b.ep, b.t, b.g || '', b.v, b.b); return say(r, r.error ? r.status : 200);
  }
};

export class Clock extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env); this.q = (s, ...a) => ctx.storage.sql.exec(s, ...a).toArray();
    this.q('CREATE TABLE IF NOT EXISTS subs (ep TEXT PRIMARY KEY, t TEXT NOT NULL, nx INTEGER NOT NULL, ts INTEGER NOT NULL DEFAULT 0, bad INTEGER NOT NULL DEFAULT 0)');
    this.q('CREATE INDEX IF NOT EXISTS subs_nx ON subs (nx)');
    if (!this.q('PRAGMA table_info(subs)').some(c => c.name === 'g')) this.q("ALTER TABLE subs ADD COLUMN g TEXT NOT NULL DEFAULT ''");
    this.q('CREATE INDEX IF NOT EXISTS subs_g ON subs (g)');
    this.q('CREATE TABLE IF NOT EXISTS grp (g TEXT PRIMARY KEY, v INTEGER NOT NULL, t TEXT NOT NULL, b TEXT NOT NULL)');
    this.q('CREATE TABLE IF NOT EXISTS aw (ep TEXT PRIMARY KEY, t TEXT NOT NULL, nx INTEGER NOT NULL, k INTEGER NOT NULL)');
    this.q('CREATE INDEX IF NOT EXISTS aw_nx ON aw (nx)');
    if (!this.q('PRAGMA table_info(aw)').some(c => c.name === 'r')) this.q("ALTER TABLE aw ADD COLUMN r TEXT NOT NULL DEFAULT '-'"); // 이번에 떠난 뒤 보낸 결과. '-'는 떠난 적 없음
  }
  // 열쇠는 처음 쓸 때 스스로 만들어 여기에만 둔다
  async keys() {
    if (this.K) return this.K; let k = await this.ctx.storage.get('vapid');
    if (!k) { const g = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']); k = { pub: b64(await crypto.subtle.exportKey('raw', g.publicKey)), prv: await crypto.subtle.exportKey('jwk', g.privateKey) }; const old = await this.ctx.storage.get('vapid'); if (old) k = old; else await this.ctx.storage.put('vapid', k); }
    return this.K = { pub: k.pub, prv: await crypto.subtle.importKey('jwk', k.prv, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']) };
  }
  async key() { return (await this.keys()).pub; }
  clean(t) { const n = now(); return [...new Set(t.filter(x => Number.isInteger(x) && x > n && x < n + 60 * 24 * 40))].sort((a, b) => a - b); }
  count(g) { return g ? this.q('SELECT count(*) c FROM subs WHERE g = ?', g)[0].c : 0; }
  // 묶음의 알림을 바꾼다. 더 새 기록으로 정한 것이 이미 있으면 그대로 둔다. 답: 이제 쓸 시각들
  group(g, L, v, b) {
    const o = this.q('SELECT v, t FROM grp WHERE g = ?', g)[0]; v = Math.min(v, Date.now() + 864e5); if (o && o.v > v) return { L: this.clean(o.t.split(',').map(Number)), old: 1 };
    this.q('INSERT INTO grp (g, v, t, b) VALUES (?, ?, ?, ?) ON CONFLICT(g) DO UPDATE SET v = excluded.v, t = excluded.t, b = excluded.b', g, v, L.join(), b);
    this.q('UPDATE subs SET t = ?, nx = ? WHERE g = ?', L.join(), L[0] ?? 0, g); return { L };
  }
  prune() { this.q('DELETE FROM grp WHERE g NOT IN (SELECT g FROM subs)'); } // 받는 기기가 없는 묶음은 지운다
  async put(ep, t, g, v, b) {
    let L = this.clean(t), old; const had = this.q('SELECT g FROM subs WHERE ep = ?', ep)[0];
    if (!had && this.q('SELECT count(*) c FROM subs')[0].c >= MAX) return { error: 'full', status: 503 };
    if (g) ({ L, old } = this.group(g, L, v, b));
    this.q('INSERT INTO subs (ep, t, nx, g) VALUES (?, ?, ?, ?) ON CONFLICT(ep) DO UPDATE SET t = excluded.t, nx = excluded.nx, g = excluded.g, bad = 0', ep, L.join(), L[0] ?? 0, g); if (had && had.g !== g) this.prune(); await this.wind(); return { ok: 1, n: L.length, d: this.count(g), old };
  }
  async plan(g, t, v, b) { const d = this.count(g); if (!d) return { ok: 1, d }; const { L, old } = this.group(g, this.clean(t), v, b); await this.wind(); return { ok: 1, n: L.length, d, old }; }
  async list(g) { const o = this.q('SELECT v, b FROM grp WHERE g = ?', g)[0]; return o ? { v: o.v, b: o.b } : {}; }
  async away(ep, k, t) {
    if (!this.q('SELECT 1 FROM subs WHERE ep = ?', ep).length) return { error: 'unknown', status: 404 }; const o = this.q('SELECT k FROM aw WHERE ep = ?', ep)[0]; if (o && o.k >= k) return { ok: 1, old: 1 };
    const n = Date.now(), L = [...new Set(t.filter(x => Number.isSafeInteger(x) && x > n - 5000 && x < n + 4 * 36e5))].sort((a, b) => a - b);
    this.q('INSERT INTO aw (ep, t, nx, k, r) VALUES (?, ?, ?, ?, \'\') ON CONFLICT(ep) DO UPDATE SET t = excluded.t, nx = excluded.nx, k = excluded.k, r = excluded.r', ep, L.join(), L[0] ?? 0, k); await this.wind(); return { ok: 1, n: L.length };
  }
  async back(ep, k, other) {
    const known = this.q('SELECT 1 FROM subs WHERE ep = ?', ep).length, o = this.q('SELECT k, r FROM aw WHERE ep = ?', ep)[0]; if (!o || o.k >= k && !other) return { ok: 1, known, got: 0 };
    if (other) this.q("UPDATE aw SET t = '', nx = 0 WHERE ep = ?", ep); else this.q("UPDATE aw SET t = '', nx = 0, k = ?, r = '-' WHERE ep = ?", k, ep); await this.wind();
    return other ? { ok: 1 } : { ok: 1, known, got: o.r === '-' ? 0 : 1, s: o.r === '-' ? [] : o.r.split(',').filter(Boolean).map(Number) };
  }
  async del(ep) { this.q('DELETE FROM subs WHERE ep = ?', ep); this.q('DELETE FROM aw WHERE ep = ?', ep); this.prune(); await this.wind(); return { ok: 1 }; }
  async test(ep) {
    const r = this.q('SELECT ts FROM subs WHERE ep = ?', ep)[0]; if (!r) return { error: 'unknown', status: 404 }; if (now() - r.ts < 1) return { error: 'wait', status: 429 };
    this.q('UPDATE subs SET ts = ? WHERE ep = ?', now(), ep); const s = await this.send(ep, {}); if (s === 404 || s === 410) { await this.del(ep); return { error: 'gone', status: 410 }; } return s >= 200 && s < 300 ? { ok: 1 } : { error: 'push_' + s, status: 502 };
  }
  async wind() { // 가장 가까운 시각에 깨어나게 맞춘다. 알릴 것이 없으면 자고 있는다
    const r = this.q('SELECT min(nx) m FROM subs WHERE nx > 0')[0].m, a = this.q('SELECT min(nx) m FROM aw WHERE nx > 0')[0].m, m = Math.min(r ? r * 6e4 : Infinity, a || Infinity); if (m < Infinity) await this.ctx.storage.setAlarm(Math.max(Date.now() + 100, m)); else await this.ctx.storage.deleteAlarm();
  }
  async alarm() {
    const t0 = Date.now(), A = this.q('SELECT ep, t, nx FROM aw WHERE nx > 0 AND nx <= ? ORDER BY nx LIMIT ?', t0 + 100, BATCH);
    for (const r of A) { const L = r.t.split(',').map(Number).filter(x => x > t0 + 100); this.q('UPDATE aw SET t = ?, nx = ? WHERE ep = ?', L.join(), L[0] ?? 0, r.ep); }
    const n = now(), jw = {}, R = this.q('SELECT ep, t, nx, bad FROM subs WHERE nx > 0 AND nx <= ? ORDER BY nx LIMIT ?', n, BATCH);
    for (const r of R) { const L = r.t.split(',').map(Number).filter(x => x > n); this.q('UPDATE subs SET t = ?, nx = ? WHERE ep = ?', L.join(), L[0] ?? 0, r.ep); } // 먼저 다음 시각으로 넘겨 두 번 가지 않게 한다
    await Promise.all(A.filter(r => r.nx > t0 - 3e4).map(async r => { const s = await this.send(r.ep, jw, 60); this.q("UPDATE aw SET r = r || ? || ',' WHERE ep = ? AND r <> '-'", String(s), r.ep); if (s === 404 || s === 410) { this.q('DELETE FROM subs WHERE ep = ?', r.ep); this.q("UPDATE aw SET t = '', nx = 0 WHERE ep = ?", r.ep); } }));
    await Promise.all(R.filter(r => r.nx > n - LATE).map(async r => { const s = await this.send(r.ep, jw); if (s === 404 || s === 410 || s >= 400 && s !== 429 && s < 500 && r.bad >= 4) this.q('DELETE FROM subs WHERE ep = ?', r.ep); else if (s >= 400 && s < 500 && s !== 429) this.q('UPDATE subs SET bad = bad + 1 WHERE ep = ?', r.ep); }));
    this.prune(); await this.wind();
  }
  async send(ep, jw, ttl = 3600) {
    try {
      const K = await this.keys(), a = new URL(ep).origin; jw[a] = jw[a] || (async () => { const e = o => b64(new TextEncoder().encode(JSON.stringify(o))), h = e({ typ: 'JWT', alg: 'ES256' }) + '.' + e({ aud: a, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: this.env.ORIGIN + '/ien-mate/' }); return h + '.' + b64(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, K.prv, new TextEncoder().encode(h))); })();
      const r = await fetch(ep, { method: 'POST', headers: { authorization: `vapid t=${await jw[a]}, k=${K.pub}`, ttl: String(ttl), urgency: 'high' }, signal: AbortSignal.timeout(15000) }); if (!r.ok) console.log('push', a, r.status, (await r.text()).slice(0, 200)); return r.status;
    } catch (e) { console.log('push', String(e)); return 0; }
  }
}

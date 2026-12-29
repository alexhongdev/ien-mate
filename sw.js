/* 알림을 화면에 띄우는 일만 한다. 서버는 빈 신호만 보내고, 무엇을 알릴지는 앱이 이 기기에 적어 둔 목록(nt)에서 고른다
   nt: [{a 알릴 시각(분), k 종류, t 제목, b 내용, u 열 화면}], ntt: 시험 알림을 누른 때
   arm: 강제 모드로 잠근 동안 미리 적어 둔 부를 말 {id 적은 때, abs, l: [{d 떠난 뒤 밀리초(abs면 정해진 때), t, b}]}, bk 돌아온 때, st 이번에 떠난 때 {id, t0, nt}, awv 마지막으로 부른 때 */
const db = (k, m, v, n = 'oreumak-n') => Promise.race([new Promise(f => { try { const q = indexedDB.open(n, 1); q.onupgradeneeded = () => q.result.createObjectStore('k'); q.onerror = q.onblocked = () => f(null); q.onsuccess = () => { const d = q.result, x = d.transaction('k', m), r = m === 'readonly' ? x.objectStore('k').get(k) : x.objectStore('k').put(v, k); x.oncomplete = () => { d.close(); f(r.result); }; x.onerror = x.onabort = () => { d.close(); f(null); }; }; } catch (e) { f(null); } }), new Promise(f => setTimeout(f, 1500, null))]);
const get = (k, n) => db(k, 'readonly', 0, n), put = (k, v) => db(k, 'readwrite', v);
const show = x => self.registration.showNotification(x.t, { body: x.b, tag: x.k, icon: 'icon-512.png', badge: 'icon-180.png', lang: 'ko', data: { u: x.u || 'today' }, renotify: true });
/* 다른 기기에서 알림을 바꿨으면 이 기기의 목록은 옛것이다. 신호를 받으면 묶음(ng {g 묶음, k 열쇠, u 서버})의 최신 목록을 받아 열쇠로 푼다. 못 받으면 이 기기의 목록을 쓴다 */
const un64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const far = async l => { try { const g = await get('ng'); if (!g?.g) return l; const r = await fetch(g.u + '/list', { method: 'POST', body: JSON.stringify({ g: g.g }), signal: AbortSignal.timeout(6000) }), d = await r.json(); if (!d.b) return l;
  const x = un64(d.b), k = await crypto.subtle.importKey('raw', un64(g.k), 'AES-GCM', false, ['decrypt']), L = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: x.slice(0, 12) }, k, x.slice(12)))); if (!Array.isArray(L)) return l; await put('nt', L); return L; } catch (e) { return l; } };
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => e.waitUntil((async () => {
  const [l1, tt, arm, bk, st, brk] = await Promise.all(['nt', 'ntt', 'arm', 'bk', 'st', 'brk'].map(k => get(k))), T = Date.now(), n = Math.floor(T / 6e4), l0 = l1 || await get('nt', 'oreumak');
  if (tt && T - tt < 6e4) { await put('ntt', 0); return show({ k: 'test', t: 'IEN Mate', b: '알림이 잘 와요. 정한 시각에 이렇게 알려 줄게요.' }); }
  const brkDue = !!(brk && brk.at && T >= brk.at - 15000 && T < brk.at + 6e5);
  const l = arm && T - arm.id < 4 * 36e5 || brkDue ? l0 : await far(l0); // 잠근 동안이나 쉬는 시간 종료에는 이 기기의 목록을 바로 쓴다
  const L = (Array.isArray(l) ? l : []).filter(x => x.a <= n + 1 && x.a > n - 60), m = Math.max(...L.map(x => x.a)), D = L.filter(x => x.a === m), due = D.length && m >= n - 1 && st?.nt !== m; // due: 방금 때가 된 정해진 알림
  if (arm && T - arm.id < 4 * 36e5) {
    const vis = (await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).some(c => c.visibilityState === 'visible');
    if (due) { await Promise.all(D.map(show)); await put('st', { ...st, nt: m }); if (vis) return; }
    if (bk > T - 4000) { await show({ k: 'lock', t: '다시 왔네요', b: '이어서 해요.', u: '-' }); for (const x of await self.registration.getNotifications({ tag: 'lock' })) x.close(); return; } // 막 돌아왔는데 늦게 온 신호
    const t0 = st?.id === arm.id ? st.t0 : T - arm.id > 36e3 ? arm.id + 15e3 : T - Math.max(2500, arm.abs ? 0 : arm.l[0]?.d || 0), w = arm.l.filter(x => (arm.abs ? x.d : t0 + x.d) <= T + 3000).pop() || arm.l[0];
    if (w) { await show({ k: 'lock', t: w.t, b: w.b, u: '-' }); await Promise.all([put('awv', T), put('st', { ...st, id: arm.id, t0, ...(due ? { nt: m } : {}) })]); return; }
  }
  if (brkDue) {
    const vis = (await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).some(c => c.visibilityState === 'visible');
    await put('brk', null);
    if (due) { await Promise.all(D.map(show)); await put('st', { ...st, nt: m }); }
    if (vis || bk > T - 4000) { if (!due) { await show({ k: 'rest', t: brk.t, b: brk.b, u: '-' }); for (const x of await self.registration.getNotifications({ tag: 'rest' })) x.close(); } return; }
    await show({ k: 'rest', t: brk.t, b: brk.b, u: '-' }); return;
  }
  await Promise.all((D.length ? D : [{ k: 'study', t: 'IEN Mate', b: '오늘 공부를 확인하세요.' }]).map(show)); if (D.length) await put('st', { ...st, nt: m });
})()));
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil((async () => {
  const to = e.notification.data?.u || 'today', u = new URL('./#' + (to === '-' ? 'today' : to), self.registration.scope).href, c = (await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).find(x => x.url.startsWith(self.registration.scope));
  if (!c) return self.clients.openWindow(u); await c.focus().catch(() => {}); if (to !== '-') c.postMessage({ go: to });
})()); });
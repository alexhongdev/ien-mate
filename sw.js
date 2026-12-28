/* 알림을 화면에 띄우는 일만 한다. 서버는 빈 신호만 보내고, 무엇을 알릴지는 앱이 이 기기에 적어 둔 목록(nt)에서 고른다
   nt: [{a 알릴 시각(분), k 종류, t 제목, b 내용, u 열 화면}], ntt: 시험 알림을 누른 때
   aw: 강제 모드 중에 앱을 떠났을 때 부르는 말 {l: [{a 밀리초, t, b}], bk 돌아온 때} */
const get = k => new Promise(f => { try { const q = indexedDB.open('oreumak', 1); q.onupgradeneeded = () => q.result.createObjectStore('k'); q.onerror = () => f(null); q.onsuccess = () => { const d = q.result, r = d.transaction('k').objectStore('k').get(k); r.onsuccess = () => { d.close(); f(r.result); }; r.onerror = () => { d.close(); f(null); }; }; } catch (e) { f(null); } });
const show = x => self.registration.showNotification(x.t, { body: x.b, tag: x.k, icon: 'icon-512.png', badge: 'icon-180.png', lang: 'ko', data: { u: x.u || 'today' }, renotify: true });
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => e.waitUntil((async () => {
  const [l, tt, aw] = await Promise.all([get('nt'), get('ntt'), get('aw')]), n = Math.floor(Date.now() / 6e4);
  if (tt && Date.now() - tt < 6e4) return show({ k: 'test', t: 'IEN Mate', b: '알림이 잘 와요. 정한 시각에 이렇게 알려 줄게요.' });
  const T = Date.now(), W = (aw?.l || []).filter(x => x.a <= T + 2000 && x.a > T - 6e4).pop(); if (W) return show({ k: 'lock', t: W.t, b: W.b, u: '-' });
  const L = (Array.isArray(l) ? l : []).filter(x => x.a <= n + 1 && x.a > n - 60), m = Math.max(...L.map(x => x.a)), D = L.filter(x => x.a === m);
  if (!D.length && aw?.bk > T - 6e4) { await show({ k: 'lock', t: '다시 왔네요', b: '이어서 해요.', u: '-' }); for (const x of await self.registration.getNotifications({ tag: 'lock' })) x.close(); return; } // 막 돌아왔는데 늦게 온 신호
  await Promise.all((D.length ? D : [{ k: 'study', t: 'IEN Mate', b: '오늘 공부를 확인하세요.' }]).map(show));
})()));
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil((async () => {
  const u = new URL('./#' + (e.notification.data?.u || 'today'), self.registration.scope).href, c = (await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).find(x => x.url.startsWith(self.registration.scope));
  if (!c) return self.clients.openWindow(u); await c.focus().catch(() => {}); c.postMessage({ go: e.notification.data?.u || 'today' });
})()); });

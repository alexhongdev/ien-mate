if (window.IEN_OK && !window.IEN_OK('1030cf3c')) throw new Error('IEN_MIX');
{
if (typeof window.drawGraph === 'function') { const _dg0 = window.drawGraph; window.drawGraph = function(g, i) { if (!g || !Array.isArray(g.s) || !g.s.length) return ''; const idx = Math.max(0, Math.min(g.s.length - 1, +i || 0)), sc = g.s[idx]; if (!sc) return ''; const sg = Array.isArray(sc.p) ? g : { ...g, s: g.s.map((x, k) => k === idx ? { ...(x || {}), p: Array.isArray(x?.p) ? x.p : [] } : x) }; try { return _dg0(sg, idx); } catch (e) { console.error('drawGraph:', e); return ''; } }; }
const app = document.getElementById('app'), ALLU = UNITS.slice(), BY = Object.fromEntries(ALLU.map(u => [u.id, u]));
{ const q = k => { const [u, a, b] = k.split(':'); return a === 'e' ? EASY[u] && EASY[u].q[b] : BY[u] && BY[u].q[a]; }; for (const k in OPTFIX) { const x = q(k); if (x) for (const i in OPTFIX[k]) x[2][i] = OPTFIX[k][i]; } for (const k in QNEW) { const x = q(k); if (x) QNEW[k].forEach((v, i) => x[i] = v); } } // optfix.js
const GR = ['U', 'E', 'D', 'C', 'B', 'A', 'A*'], PT = { U: 0, E: 16, D: 24, C: 32, B: 40, A: 48, 'A*': 56 }, PC = { U: '35% 미만', E: '35–39%', D: '40–49%', C: '50–59%', B: '60–69%', A: '70–79%', 'A*': '80% 이상' };
const EXAM = { math: [['1학기말 시험(1학기 전체)', 40], ['Paper 1(심화 미적분, 수치해석)', 30], ['Paper 2(확률분포, 통계)', 30]], econ: [['사례 보고서(15주차)', 40], ['기말 시험', 60]], biz: [['창업 프로젝트와 성찰 일지', 60], ['기말 시험(전 범위)', 40]],
  tech: [['1학기말 시험(1학기 전체)', 50], ['기말 시험(2학기 전체)', 50]], fm: [['1학기말 시험(1학기 전체)', 50], ['기말 시험(2학기 전체)', 50]], chem: [['1학기 시험(15주차)', 20], ['실습과 보고서(20주차)', 20], ['기말 시험(30주차)', 60]], bio: [['1학기 시험(15주차)', 30], ['탐구 실험 보고서(25주차)', 20], ['기말 시험(30주차)', 50]] };
const COURSE = { econ: ['사례 보고서', 40], biz: ['창업 프로젝트와 성찰 일지', 60], chem: ['실습과 보고서', 20], bio: ['탐구 실험 보고서', 20] }; // 시험이 아닌 점수
/* 과목은 일곱 개 중 세 개를 고른다(S.cfg.subs). UNITS에는 고른 과목의 단원만 남고, 안 고른 과목의 기록은 S.off에 보관했다가 다시 고르면 돌아온다.
   Integrated와 Technical은 함께 들을 수 없어서, 겹치는 단원은 하나를 같이 쓰고 고른 쪽의 이름을 단다. TS: Technical에도 있는 수학 단원의 순서와 학기 */
const ADV = !!window.IEN_ADV?.on, AX = ADV ? '-adv' : '', NSB = ADV ? 2 : 3, NSW = ADV ? '두' : '세'; if (ADV) window.ENG_MOD = null; // 심화 수학 모드(advmode.js): 기록을 따로 쌓고 영어와 알림은 쓰지 않는다
const DSUB = ADV ? ['tech', 'fm'] : ['math', 'econ', 'biz'], ALLS = Object.keys(SUBJECTS), U0 = ALLU.map(u => [u, u.s, u.sem, u.paper]), HK = Object.keys(HQ);
const TS = [['m1', 'm2', 'm4', 'm18', 'm13', 'm5', 'm15', 't14', 'm3', 't15', 't1', 't2', 'm9', 'm14', 't3', 'm10', 'm16', 't16', 'm11', 'm12', 'm17'], ['t4', 't5', 'n1', 'n5', 't6', 'n2', 't7', 't8', 'n3', 'n4', 't9', 't10', 't11', 'm6', 'm7', 't12', 't17', 't13']];
let SK = DSUB, MS = 'math', GSUB = [], FB = [], FE = [], ACTU = new Set(), pick3 = null;
const subsOk = a => Array.isArray(a) && a.length === NSB && new Set(a).size === NSB && (!ADV || a.includes('tech') && a.includes('fm')) && a.every(x => SUBJECTS[x]) && !(a.includes('math') && a.includes('tech'));
const HQK = () => HK.filter(id => (!HQ[id].s || SK.includes(HQ[id].s)) && HQ[id].p.every(p => ACTU.has(p.u) && (!HQ[id].s || BY[p.u]?.s === HQ[id].s))), ES = () => ESSAYS.filter(x => SK.includes(x.s));
const BKS = { ebase: 'econ', zbase: 'biz', fbase: 'fm', cbase: 'chem', bbase: 'bio' }, bkey = s => s === MS ? 'base' : Object.keys(BKS).find(k => BKS[k] === s) || 'base'; // 기초 묶음의 이름과 과목
// 목표는 지금 예상 성적보다 낮을 수 없다. 예상을 올리면 목표도 따라 올라간다
const tarOf = (c, t) => GR.indexOf(t) < GR.indexOf(c) ? c : t, tarG = c => GR.slice(GR.indexOf(c)).map(x => [x, `${x} ${PC[x]}`]);
const tarFit = s => { const c = document.getElementById('cur-' + s).value, t = document.getElementById('tar-' + s), v = tarOf(c, t.value); t.innerHTML = tarG(c).map(([k, x]) => `<option value="${k}"${k === v ? ' selected' : ''}>${x}</option>`).join(''); };
const TARN = '<p class="sm mu">목표는 지금 예상 성적과 같거나 높게만 고를 수 있어요. 예상 성적을 더 높게 바꾸면 목표도 함께 올라가요.</p>';
function useSubs() {
  const c = S.cfg, a = c && subsOk(c.subs) ? c.subs : !c && subsOk(pick3) ? pick3 : DSUB, t = a.includes('tech'); SK = ALLS.filter(x => a.includes(x));
  for (const [u, s, m, p] of U0) { const i = s === 'math' && t ? (m ? TS.findIndex(L => L.includes(u.id)) + 1 : 0) : -1, on = i > 0 || i === 0 && !m; u.s = on ? 'tech' : s; u.sem = on ? i : m; u.paper = on ? 0 : p; }
  const L = ALLU.filter(u => SK.includes(u.s)), T = TS.flat(), at = u => u.s === 'tech' && u.sem ? T.indexOf(u.id) : -1; if (t) { const ix = L.flatMap((u, i) => u.s === 'tech' && u.sem ? [i] : []), so = ix.map(i => L[i]).sort((x, y) => at(x) - at(y)); ix.forEach((i, k) => { L[i] = so[k]; }); }
  UNITS.length = 0; UNITS.push(...L); ACTU = new Set(L.map(u => u.id)); /* CROSS_SUBJ_SHIELD_V1 IEN_SAFE5_V1 */
  // HQK filters invalid units. Never move a question to an unrelated unit.
  for (const id of HK) {
    const h = HQ[id];
    if (!h.s && BY[h.p[0]?.u]) h.s = BY[h.p[0].u].s;
  }
  MS = t ? 'tech' : a.includes('math') ? 'math' : ''; FB = L.filter(u => u.s === MS && !u.sem); FE = L.filter(u => u.s === 'econ' && !u.sem);
  GSUB = SK.flatMap(k => [[k, SUBJECTS[k].ko, k]].concat(k === MS || Object.values(BKS).includes(k) ? [[bkey(k), k === MS ? '수학 기초' : SUBJECTS[k].ko + ' 기초', k]] : [])); // 고른 과목 순서대로, 과목 바로 뒤에 그 과목의 기초
  if (c) for (const s of SK) { c.cur[s] = c.cur[s] || 'C'; c.tar[s] = c.tar[s] || 'A'; c.adj[s] = c.adj[s] || 1; c.tar[s] = tarOf(c.cur[s], c.tar[s]); }
  // 기록 옮기기: 안 고른 과목은 보관함으로, 다시 고른 과목은 제자리로
  const O = S.off = S.off || {}, one = k => k, col = k => k.split(':')[0], hq = id => HQ[id] && HQ[id].p.every(p => ACTU.has(p.u)), on = x => ACTU.has(x);
  const W = { units: on, stat: on, wrong: k => on(col(k)), seen: k => on(col(k)), cards: k => k[0] === 'g' ? UNITS.some(u => ug(u).includes(k.split(':')[1])) : on(k.split(':')[1]), hq, hl: k => hq(k.split('.')[0]), cq: k => on(k.split('~')[0]) };
  for (const m in W) { const A = S[m], B = O[m] = O[m] || {}; for (const k in A) if (!W[m](k) && (m !== 'units' && m !== 'stat' || BY[k])) { B[k] = A[k]; delete A[k]; } for (const k in B) if (W[m](k)) { if (!A[k]) A[k] = B[k]; delete B[k]; } }
  if (S.hv && !hq(S.hv.id)) S.hv = null;
  if (S.plan) S.plan.items = S.plan.items.filter(i => i.done && i.k !== 'learn' || !i.u || on(i.u));
  if (!GSUB.some(g => g[0] === gsub(gsel))) gsel = (GSUB.map(g => glist(g[0])[0]).find(Boolean)) || 'market';
  if (wd.s !== 'all' && !GSUB.some(g => g[0] === wd.s)) wd.s = 'all'; wd.u = wU(wd).filter(on);
  for (const [v, set] of [[tsub, () => tsub = 'all'], [hs, () => hs = ''], [hws, () => hws = SK[0]], [sm.s, () => sm.s = '']]) if (v && v !== 'all' && !SK.includes(v)) set(); if (!SK.includes(hws)) hws = SK[0];
  if (wr.s !== 'all' && !SK.includes(wr.s)) wr.s = 'all'; pz = pz && clOf(pz.id) && on(clOf(pz.id).u) ? pz : null;
  if (S.cfg && S.cfg.solo && !SK.includes(S.cfg.solo)) S.cfg.solo = '';
}
const nmW = s => (s === 'etc' ? '영어' : SUBJECTS[s].ko).replace('(', '<wbr>('); // 좁은 칸에서는 괄호 앞에서 줄을 바꾼다
const DEG = Object.fromEntries(MAJORS.flatMap(([, a]) => a).map(x => [x.id, x])), deg = (c = S.cfg) => DEG[c && c.deg] || DEG.none; // 학과
const degSel = (id, v) => `<select id="${id}">${MAJORS.map(([g, a]) => { const o = a.map(x => `<option value="${x.id}"${x.id === v ? ' selected' : ''}>${x.t}</option>`).join(''); return g && g !== '기타' ? `<optgroup label="${g}">${o}</optgroup>` : o; }).join('')}</select>`;
/* 학과 찾기. 한글이나 영어 이름으로 찾아서 누르면 아래 목록에서 골라진다. 띄어쓰기와 가운뎃점은 무시한다 */
const dgK = s => s.toLowerCase().replace(/[\s·,–()-]/g, ''), dgN = MAJORS.flatMap(([, a]) => a).filter(x => !/^(none|other)$/.test(x.id)).length;
const degBox = (id, v, t) => `<div class="gap" style="gap:10px"><label class="f">${t}<input type="search" data-dgq="${id}" autocomplete="off" enterkeyhint="search" placeholder="예: 간호, 디자인, Law"></label><div class="dgr" data-dgr="${id}" role="group" aria-label="찾은 학과"></div><p class="sm mu" data-dgs="${id}" role="status">${dgN}개 학과가 있어요. 이름을 적어서 찾거나 아래 목록에서 고르세요.</p>${degSel(id, v).replace('<select', `<select aria-label="학과 목록"`)}</div>`;
function dgFind(el) {
  const id = el.dataset.dgq, q = dgK(el.value), R = document.querySelector(`[data-dgr=${id}]`), P = document.querySelector(`[data-dgs=${id}]`), cur = document.getElementById(id).value; if (!q) { R.innerHTML = ''; P.textContent = `${dgN}개 학과가 있어요. 이름을 적어서 찾거나 아래 목록에서 고르세요.`; return; }
  const at = x => { const a = dgK(x.t), b = dgK(x.en || ''), w = (x.en || '').toLowerCase().split(/\s+/).some(y => y.startsWith(q)); return a.startsWith(q) ? 0 : a.includes(q) ? 1 : w || b.startsWith(q) ? 2 : q.length > 3 && b.includes(q) ? 3 : 9; };
  const L = MAJORS.flatMap(([, a]) => a).filter(x => !/^(none|other)$/.test(x.id)).map(x => [x, at(x)]).filter(x => x[1] < 9).sort((a, b) => a[1] - b[1]).map(x => x[0]);
  R.innerHTML = L.slice(0, 30).map(x => `<button type="button" class="chip" data-dgp="${id}|${x.id}" aria-pressed="${x.id === cur}">${x.t}</button>`).join('');
  P.textContent = L.length ? `${L.length}개를 찾았어요.${L.length > 30 ? ' 서른 개만 보여요. 더 자세히 적어 보세요.' : ' 누르면 골라져요.'}` : '찾는 학과가 없어요. 짧게 적어 보거나 비슷한 학과를 고르세요. 그래도 없으면 목록 맨 끝의 ‘선택지에 없어요’를 고르세요.';
}
addEventListener('input', e => { if (e.target.dataset && e.target.dataset.dgq) { e.stopPropagation(); dgFind(e.target); } }, true);
for (const k of ['change', 'keydown']) addEventListener(k, e => { if (e.target.dataset && e.target.dataset.dgq && (k === 'change' || e.key === 'Enter')) { e.stopPropagation(); if (k === 'keydown') e.preventDefault(); } }, true); // 엔터를 쳐도 설정이 저장되지 않게
addEventListener('click', e => {
  const b = e.target.closest?.('[data-dgp]'); if (!b) return; const [id, v] = b.dataset.dgp.split('|'), s = document.getElementById(id); s.value = v; s.dispatchEvent(new Event('change', { bubbles: true }));
  const q = document.querySelector(`[data-dgq=${id}]`); q.value = ''; dgFind(q); document.querySelector(`[data-dgs=${id}]`).innerHTML = `<b>${DEG[v].t}</b>${JO(DEG[v].t) === '가' ? '를' : '을'} 골랐어요.`; document.getElementById(id).focus({ preventScroll: true });
}, true);
const needNote = n => { const has = (pkd().length < NSB ? [] : n.match(/수학|물리|화학|생물/g) || []).filter((x, i, a) => a.indexOf(x) === i), ok = x => x === '수학' ? !!MS || SK.includes('fm') : SK.includes({ 화학: 'chem', 생물: 'bio' }[x]), y = has.filter(ok), z = has.filter(x => !ok(x)); return `<p class="sm">${y.length ? `지금 고른 과목에 있어요: <b>${y.join(', ')}</b>. ` : ''}${z.length ? `지금 고른 과목에 없어요: <b>${z.join(', ')}</b>. ` : ''}IFY는 과목을 세 개만 고르니까, 과목을 정하기 전에 센터와 먼저 상담하세요.${n.includes('물리') ? ' 물리는 아직 이 앱에 없어요.' : ''}</p>`; };
// 과목마다 전공 가중치. 이과 과목은 학과가 그 과목을 원하면 더 준다
const degW = s => { const m = deg(), f = m.f; return s === 'econ' ? f[1] : s === 'biz' ? f[2] : s === 'chem' ? (/화학/.test(m.need || '') ? 1.4 : 1) : s === 'bio' ? (/생물/.test(m.need || '') ? 1.4 : 1) : f[0]; };
const degNote = m => `<p>${m.d}</p>${m.need ? `<p><b>보통 필요한 과목: ${m.need}</b></p>` : ''}${m.need ? needNote(m.need) : ''}<p class="sm">${m.k === 'math' ? '<b>수학 성적이 중요해요.</b> ' : m.k === 'more' ? '<b>다른 조건이 있을 수 있어요.</b> ' : ''}${m.n}</p>`;
const GAPS = [1, 3, 7, 14], BLOCK = 25, PASS = .8;
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const day = (n = 0) => { const d = new Date(); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fresh = () => ({ v: 1, rev: 0, cfg: null, units: {}, wrong: {}, log: {}, cards: {}, stat: {}, seen: {}, tests: [], why: [], pp: [], hq: {}, hl: {}, hv: null, how: [], cq: {}, cl: [], off: {}, st: null, lk: null, lh: [], po: null, rq: [], dr: '', rvd: {}, wk: {}, tm: null, wr: {}, lp: {}, sp: 1, born: '', plan: null, level: 3, levelDay: day(), snaps: [], got: {} });
let lkRdy = 0, S = fresh(), view = 'today', ses = null, gsel = 'hpow', gi = {}, ask = 0, said = '', wd = { q: '', s: 'all', u: '', o: 'unit', h: '' }, tsub = 'all', dbRef = null, canCloud = false;

/* ---------- 저장 ---------- */
const note = t => { const e = document.getElementById('save'); if (e) e.textContent = t; };
/* 저장은 세 겹이다. 1) localStorage 2) IndexedDB 거울 (localStorage가 지워지거나 꽉 찼을 때) 3) 온라인.
   sy: 온라인과 마지막으로 같았던 rev {id 사용자, r}. S.rev가 이보다 크면 아직 안 올린 것이 있다. 그 사이 다른 기기의 기록이 올라왔으면 덮어쓰지 않고 합친다(mg)
   sv: st 지금 상태(cloud 온라인, wait 다시 시도 중, local 이 기기만), at 마지막으로 온라인에 저장한 때. noW: 이 사람은 온라인에 쓸 수 없다 */
const FBK = !window.claude && window.IEN_FB || null; // 자기 주소에서만 쓰는 구글 로그인 설정(config.js). 없으면 로그인 단추가 안 보인다
let saving = false, again = false, noW = 0, pushT = 0, pushN = 0, pushed = 0, myId = ''; const sv = { st: 'local', at: 0, bad: 0 };
const LS = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); return 1; } catch (e) { return null; } };
/* === DEV_SESSION_ONLY === */
const devOn = (() => {
  let on = false;
  try { on = sessionStorage.getItem('oreumak-dev-on') === '1'; } catch (e) {}
  try { localStorage.removeItem('oreumak-dev-on'); } catch (e) {}
  // DEV data is cleared on explicit exit/reset only. Another tab may be using it.
  return on;
})();
const DEV_S = devOn ? 'oreumak-dev' : 'oreumak', DEV_WR = devOn ? 'oreumak-wr-dev' : 'oreumak-wr', DEV_PO = devOn ? 'ienpo-dev' : 'ienpo', DEV_LK = devOn ? 'ienlock-dev' : 'ienlock';
const sy = () => { const x = LS('oreumak-sy'); return x && x.id === myId ? x.r : null; }, sySet = (r, p) => LS('oreumak-sy', { id: myId, r, p: p || (sy() !== null && (LS('oreumak-sy') || {}).p) || 0 });
const DV = () => { let d = LS('oreumak-dv'); if (!d) LS('oreumak-dv', d = Math.random().toString(36).slice(2, 10)); return d; }; // 이 기기의 이름
const idb = (m, f, db = 'oreumak' + AX) => new Promise(res => { try { const q = indexedDB.open(db, 1); q.onupgradeneeded = () => q.result.createObjectStore('k'); q.onerror = q.onblocked = () => res(null); q.onsuccess = () => { const d = q.result; try { const x = d.transaction('k', m), a = f(x.objectStore('k')); x.oncomplete = () => { d.close(); res(a && a.result !== undefined ? a.result : 1); }; x.onerror = x.onabort = () => { d.close(); res(null); }; } catch (e) { d.close(); res(null); } }; } catch (e) { res(null); } });
const idGet = k => Promise.race([idb('readonly', s => s.get(k)), new Promise(f => setTimeout(f, 1500, null))]).then(x => x === 1 ? null : x), idPut = (k, v) => idb('readwrite', s => s.put(v, k));
// 알림에 쓰는 것은 다른 곳에 둔다. 휴대폰이 앱을 멈출 때 기록 저장이 걸려 있어도 알림은 읽을 수 있게
const NDB = 'oreumak-n', inGet = k => Promise.race([idb('readonly', s => s.get(k), NDB), new Promise(f => setTimeout(f, 1500, null))]).then(x => x === 1 ? null : x), inPut = (k, v) => ADV ? Promise.resolve(1) : idb('readwrite', s => s.put(v, k), NDB);
let gone = 0, mirT = 0; // gone: 로그아웃하면서 이 기기의 기록을 지우는 중
 const mirror = now => { if (gone || devOn) return; clearTimeout(mirT); const go = () => { idPut('S', JSON.stringify(S)).then(x => { if (!x && sv.bad) svNote(); }); idPut('txt', JSON.stringify(txt)); }; now ? go() : mirT = setTimeout(go, 600); };
const svAt = () => sv.at ? `마지막으로 맞춘 때 ${new Date(sv.at).toLocaleTimeString('ko-KR', { hour: 'numeric', minute: '2-digit' })}` : '';
function svNote() {
  if (devOn) return note('개발자 모드(테스트용) · 내 공부 기록과 온라인 저장은 보호되고 있어요.');
  const hm = d => d.toLocaleTimeString('ko-KR', { hour: 'numeric', minute: '2-digit' });
  note(sv.st === 'cloud' ? `기록이 온라인에 저장돼 있어요${sv.at ? ` (${hm(new Date(sv.at))})` : ''}.${FBK ? ' 같은 구글 계정이면 다른 기기에서도 이어서 할 수 있어요.' : ''}` : sv.st === 'wait' ? '이 기기에는 저장했어요. 온라인에는 연결되는 대로 저절로 저장할게요.' : sv.bad ? '이 브라우저가 저장을 막고 있어요. 시크릿 창이면 일반 창에서 열어 주세요.' : WEB ? '기록은 이 기기에 저절로 저장돼요.' : '기록은 이 기기의 브라우저에만 저장돼요. 기록을 남기려면 새 주소(alexhongdev.github.io/ien-mate)에서 공부하세요.');
  const e = document.getElementById('svs'); if (e) e.innerHTML = svSt(); const q = document.getElementById('sva'); if (q) q.textContent = svAt();
}
const tabMark = () => { try { if (S.mx) sessionStorage.setItem('oreumak-mx-live', '1'); else sessionStorage.removeItem('oreumak-mx-live'); if (S.hv) sessionStorage.setItem('oreumak-hv-live', '1'); else sessionStorage.removeItem('oreumak-hv-live'); } catch (e) {} };
function save() {
  if (gone) return;
  tabMark();
  if (devOn) { S.rev = Math.max(Date.now(), S.rev + 1); sv.bad = LS(DEV_S, S) ? 0 : 1; return; }
  if (S._devDemo) return;
  try { own(S); stamp(); } catch (e) { console.error('save42:', e); } // IEN_SAFE42_V1: a failed side task must not stop the screen
  S.rev = Math.max(Date.now(), S.rev + 1); sv.bad = LS('oreumak', S) ? 0 : 1; try { mirror(); bakAuto(); ntSoon(); } catch (e) { console.error('save42:', e); }
  if (canCloud && !noW) { clearTimeout(pushT); pushT = setTimeout(push, 500); } else if (!canCloud && !noW && FBK && LS('oreumak-in') && navigator.onLine !== false) { reCloud(); } else if (sv.bad) svNote();
}
const svFit = o => { const n = x => new Blob([JSON.stringify(x)]).size, M = FBK ? 55e4 : 235e3; if (n(o) < M) return o; for (const f of [x => x.rq = (x.rq || []).slice(-300), x => { x.pv = {}; x.pvl = {}; }, x => x.mx = null, x => { for (const d in x.log) if (d < day(-400)) delete x.log[d]; }]) { f(o); if (n(o) < M) break; } return o; }; // 문서 하나는 256KB까지
/* 올릴 때는 온라인에 지금 있는 것을 먼저 읽고, 내가 아직 못 본 것이면 합쳐서 쓴다(dbRef.swap은 읽고 쓰는 사이에 다른 기기가 끼어들지 못하게 한다). 그냥 덮어쓰면 다른 기기에서 공부한 것이 사라진다.
   S.vv {기기: 그 기기가 마지막으로 올린 rev}: 받은 기록에 내가 올린 것이 들어 있는지 본다.
   S.dl {기기: {v 언제 것, c {'날|과목': 분, '날|w.과목': 직접 넣은 분, '날|#': 칸 수}}}: 공부 시간을 기기마다 따로 적은 것. 합칠 때 기기마다 새것을 고르고, S.log와 S.cd는 그 합이다. 그래서 몇 번을 합쳐도 두 번 세지 않는다. 'old'는 이 방식 전의 기록 */
const cp = o => JSON.parse(JSON.stringify(o)), hasMine = d => { const p = (LS('oreumak-sy') || {}).p; return !p || (d.vv || {})[DV()] >= p; }, isO = x => x && typeof x === 'object' && !Array.isArray(x), r3 = x => Math.round(x * 1000) / 1000;
const flat = o => { const r = {}; for (const d in o.log || {}) for (const k in o.log[d]) { const x = o.log[d][k]; if (typeof x === 'number') r[d + '|' + k] = x; else if (isO(x)) for (const j in x) if (typeof x[j] === 'number') r[d + '|' + k + '.' + j] = x[j]; } for (const d in o.cd || {}) if (typeof o.cd[d] === 'number') r[d + '|#'] = o.cd[d]; return r; };
const sumDl = dl => { const r = {}; for (const i in dl) for (const k in dl[i].c) r[k] = r3((r[k] || 0) + dl[i].c[k]); return r; };
// 적힌 합과 실제 기록이 다르면 그 차이는 id 기기에서 공부한 것이다
const own = (o, id = DV()) => { if (!isO(o.dl)) { o.dl = {}; if (id !== 'old' && LS('oreumak-sy')) own(o, 'old'); } const F = flat(o), T = sumDl(o.dl), e = o.dl[id] || { v: 0, c: {} }; let ch = 0; for (const k of new Set([...Object.keys(F), ...Object.keys(T)])) { const x = r3((F[k] || 0) - (T[k] || 0)); if (Math.abs(x) > .002) { e.c[k] = r3((e.c[k] || 0) + x); ch = 1; } } if (ch) { e.v = Math.max(e.v + 1, id === 'old' ? 1 : Date.now()); o.dl[id] = e; } return o; };
const unDl = o => { const T = sumDl(o.dl); o.log = {}; o.cd = {}; for (const q in T) { const [d, k] = q.split('|'), x = T[q]; if (!x) continue; if (k === '#') o.cd[d] = x; else { const L = o.log[d] = o.log[d] || {}, [a, b] = k.split('.'); if (b) (L[a] = L[a] || {})[b] = x; else L[a] = x; } } return o; };
/* 무엇을 언제 바꿨는지 적는다. S.mt {항목: 바꾼 때}, S.tb {항목: 지운 때}. 저장할 때마다 지난번(SEEN)과 견주어 저절로 적으므로 고치는 쪽 코드는 신경 쓰지 않아도 된다.
   항목 이름: 설정은 'cfg.ex', 맨 위 값은 'rd', 묶음 안의 것은 'wk|id', 목록은 'cl|id'. 합칠 때 나중에 바꾼 쪽을 쓰고, 지운 뒤에 다시 고치지 않은 것은 되살리지 않는다 */
const MK = ['wk', 'hq', 'hl', 'wr', 'rvd', 'cards', 'wrong', 'cq'], MA = ['cl', 'pp', 'tests', 'why'], MX = new Set(['v', 'rev', 'rz', 'cfg', 'units', 'stat', 'seen', 'log', 'cd', 'dl', 'vv', 'mt', 'tb', 'lp', 'off', 'tqm', 'rp', 'lh', 'mxh', 'ms', 'how', 'rq', 'pv', 'pvl', 'mxu', 'sp', 'born', 'lk', 'st', 'unk', 'got', ...MK, ...MA]), aid = x => isO(x) && x.id ? x.id : hsh(JSON.stringify(x));
const parts = o => { const r = {}, J = x => JSON.stringify(x) ?? ''; r.lk = o.lk ? J([o.lk.id, o.lk.bu, o.lk.al, o.lk.p]) : ''; r.st = o.st ? J([o.st.on, o.st.off, o.st.c, o.st.p]) : ''; for (const k in o) if (!MX.has(k)) r[k] = J(o[k]); for (const k in o.cfg || {}) if (k === 'cur' || k === 'tar' || k === 'ex' || k === 'adj') for (const s in o.cfg[k]) r[`cfg.${k}.${s}`] = J(o.cfg[k][s]); else r['cfg.' + k] = J(o.cfg[k]); for (const k of MK) for (const i in o[k] || {}) r[k + '|' + i] = J(o[k][i]); for (const k of MA) for (const x of o[k] || []) r[k + '|' + aid(x)] = J(x); for (const s in isO(o.got) ? o.got : {}) for (const i in isO(o.got[s]) ? o.got[s] : {}) r[`got|${s}.${i}`] = J(o.got[s][i]); return r; };
let SEEN = null; const seenNow = () => { SEEN = parts(S); };
const stamp = () => { const N = parts(S), T = Math.max(Date.now(), (S.rev || 0) + 1), O = SEEN; SEEN = N; if (!O) return; S.mt = S.mt || {}; S.tb = S.tb || {}; for (const k in N) if (N[k] !== O[k]) { S.mt[k] = Math.max(T, (S.mt[k] || 0) + 1); delete S.tb[k]; } for (const k in O) if (!(k in N) && k.includes('|')) { S.tb[k] = Math.max(T, (S.tb[k] || 0) + 1); delete S.mt[k]; } const L = Object.keys(S.tb); if (L.length > 1500) for (const k of L.sort((x, y) => S.tb[x] - S.tb[y]).slice(0, L.length - 1200)) delete S.tb[k]; };
const joinUp = (d, o) => sy() === null && !(d.vv || {})[DV()] ? mgFirst(o, d) : mg(o, d);
async function push() {
  if (devOn || S._devDemo || !canCloud || noW || !dbRef) return;
  if (saving) { again = true; return; }
  /* === ENG_CLOUD_BACKUP_V1 === */
  clearTimeout(pushT); saving = true; const r = S.rev, me = svFit(cp(own(S))); if (!devOn && window.ENG_MOD?.exportCloud) { const _ec = window.ENG_MOD.exportCloud(); if (_ec) me._eng = _ec; } let x = '', got = 0, v = null;
  const f = d => { got = d && d.v && d.rev !== sy() && d.rev !== pushed ? 1 : 0; v = got ? joinUp(d, me) : cp(me); if (got) v.rev = Math.max(d.rev, r) + 1; v.vv = { ...(d && d.vv || {}), ...(me.vv || {}), ...(d && d.vv || {}), [DV()]: r }; if (!devOn && (me._eng || (d && d._eng))) v._eng = window.ENG_MOD?.mergeCloud ? window.ENG_MOD.mergeCloud(d && d._eng, me._eng) : (me._eng || d._eng); return svFit(v); };
  try { await Promise.race([dbRef.swap ? dbRef.swap(f) : dbRef.get().then(s => dbRef.set(f(s.exists ? s.data() : null))), new Promise((_, f) => setTimeout(f, 25000, { code: 'timeout' }))]); } catch (e) { x = e && e.code || 'unavailable'; }
  saving = false;
  if (!x) {
    pushN = 0; pushed = v.rev; if (got) { bakPut(S, '합치기 전'); const more = S.rev > r; const n = more ? mg(own(S), v) : v; n.rev = more ? Math.max(S.rev, v.rev) + 1 : v.rev; n.vv = v.vv; if (v._eng) n._eng = v._eng; adopt(n); LS('oreumak', S); mirror(); svDraw(); } else S.vv = v.vv;
    sySet(v.rev, r); sv.st = 'cloud'; sv.at = Date.now(); svNote(); if (again || S.rev > v.rev) { again = false; push(); } return;
  }
  again = false;
  if (/^(invalid_argument|not_granted|revoked|capability|quota)/.test(x)) { noW = 1; sv.st = 'local'; } else { sv.st = 'wait'; clearTimeout(pushT); pushT = setTimeout(push, Math.min(12e4, 4000 * 2 ** pushN++)); }
  svNote();
}
// IEN_SAFE6_V1. English-only edits need a revision even while offline.
window.ENG_SYNC_PUSH = () => {
  if (devOn || S._devDemo || gone) return;
  S.rev = Math.max(Date.now(), (S.rev || 0) + 1);
  sv.bad = LS('oreumak', S) ? 0 : 1;
  try { ntSoon(); } catch (e) {} // IEN_SAFE44_V1
  if (canCloud && !noW && dbRef) {
    clearTimeout(pushT);
    pushT = setTimeout(push, 1500);
  }
};
// 공부한 양. 기록이 줄어드는지 볼 때 쓴다
const wt = o => o ? Object.keys(o.seen || {}).length + 5 * Object.values(o.units || {}).filter(u => u && u.ok).length + Object.keys(o.cards || {}).length + Object.values(o.log || {}).reduce((t, d) => t + Object.keys(d).reduce((q, k) => q + (typeof d[k] === 'number' ? d[k] : 0), 0), 0) : 0;
/* 안전장치. 기록을 통째로 바꾸거나 합치기 전에 이 기기의 것을 따로 남긴다(IndexedDB의 bak, 많아야 여섯 개). 목표 탭의 '이전 기록 되살리기'에서 지금 기록에 더할 수 있다 */
let BAK = [], bakQ = Promise.resolve(), bakRef = null, bakPushT = 0;
const bakClean = x => { if (!x || typeof x.s !== 'string' || !x.at) return false; try { const o = JSON.parse(x.s); return !!(o && o.v && !o._devDemo && !(o.pp || []).some(p => p && /^devpp-/.test(p.id))); } catch (e) { return false; } };
const bakFit = L => { const a = L.slice(-6); while (a.length > 1 && JSON.stringify(a).length > 680000) a.shift(); return a; };
const bakMerge = (a, b) => { const m = new Map(); for (const x of [...(a || []), ...(b || [])]) if (x && x.at && typeof x.s === 'string') m.set(x.at, x); return [...m.values()].sort((x, y) => x.at - y.at).slice(-6); };
const bakPush = () => { if (devOn || noW || !bakRef) return; clearTimeout(bakPushT); bakPushT = setTimeout(() => { if (devOn || noW || !bakRef) return; const clean = bakFit(BAK.filter(bakClean)); if (!clean.length) return; bakRef.set({ v: 1, list: clean }).catch(() => {}); }, 800); };
const bakCloud = ref => { if (devOn || !ref) return; bakRef = ref; const apply = s => { const d = s && s.exists ? s.data() : null, cl = Array.isArray(d?.list) ? d.list : []; const prev = BAK.map(x => x.at).join(); BAK = bakMerge(BAK, cl); const L = BAK; bakQ = bakQ.then(() => idPut('bak', L)); if (BAK.filter(bakClean).length > cl.length) bakPush(); if (BAK.map(x => x.at).join() !== prev && !ses && (view === 'goal' || hasDevLeak() && view === 'today')) render(); }; ref.onSnapshot(s => { if (s.metadata && (s.metadata.fromCache || s.metadata.hasPendingWrites)) return; apply(s); }, () => {}); ref.get().then(apply, () => {}); };
const bakPut = (o, w, force) => { if (devOn || !o || !o.cfg || o._devDemo || wt(o) < 1) return 0; const x = { at: Date.now(), w, n: Math.round(wt(o)), s: JSON.stringify(svFit(cp(o))) }; if (!force && BAK.length && BAK[BAK.length - 1].n === x.n && x.at - BAK[BAK.length - 1].at < 6e5) return 0; BAK = bakFit(BAK.concat(x)); const L = BAK; bakQ = bakQ.then(() => idPut('bak', L)); bakPush(); return 1; };
const bakAuto = () => { if (devOn || !S.cfg || S._devDemo || wt(S) < 1) return; const clean = BAK.filter(bakClean), last = clean[clean.length - 1], wNow = Math.round(wt(S)); if (!last || dstr(last.at) !== day() || (Date.now() - last.at >= 108e5 && Math.abs(wNow - (last.n || 0)) >= 25)) bakPut(S, '자동 백업'); };
// 이 기기의 기록과 온라인 기록이 처음 만날 때. 서로 따로 쌓은 것이므로 초기화한 적이 있어도 양쪽을 다 남기고, 공부 시간은 더한다. 설정은 더 많이 공부한 쪽을 따른다.
// 로그인하기 전에 이 기기에서 한 초기화(rz)는 버린다. 남기면 같은 계정의 다른 기기들이 초기화하라는 뜻으로 받아들인다
const mgFirst = (o, d) => { const z = d.rz || 0; if (!o.cfg) return cp(d); if (!d.cfg) return { ...cp(o), rz: z }; const [a, b] = wt(o) > wt(d) ? [o, d] : [d, o], n = mg({ ...a, rz: z }, { ...b, rz: z }, 1); n.rz = z; return n; };
/* 두 기록을 합친다. a가 더 나중 것. 설정은 a를 따르고, 배운 것은 둘 중 더 나아간 쪽을 남긴다. 초기화한 기록(rz)이 있으면 그 전의 기록은 섞지 않는다.
   이 기기의 기록은 부르기 전에 own()을 거쳐야 한다 */
// 같은 잠금의 두 기록. x가 나중에 바꾼 쪽. 공부한 시간과 나간 것은 줄어들지 않는다. 두 기기가 같은 약속으로 함께 잠갔으면 한쪽을 잠근 기기로 정한다
const lkMg = (x, y) => { const r = { ...(x.dv !== y.dv && ((y.ds || 0) > (x.ds || 0) || (y.ds || 0) === (x.ds || 0) && (y.dv || '') < (x.dv || '')) ? y : x), bu: x.bu, al: x.al, p: x.p }; for (const k of ['g', 'x', 'o', 'an']) r[k] = Math.max(x[k] || 0, y[k] || 0); if (x.dv === y.dv) r.a = Math.max(x.a, y.a); r.um = { ...y.um, ...x.um }; r.pg = { ...y.pg }; for (const k in x.pg) r.pg[k] = Math.max(x.pg[k], r.pg[k] || 0); return r; };
// 약속 기록. 칸은 기기마다 센 것(kb)의 합이고, 뒤늦게 온 칸으로 약속을 지킨 날은 지킨 날로 고친다
const kSum = x => Object.values(x || {}).reduce((t, n) => t + n, 0);
function stMg(o, x, y) {
  o.kb = {}; o.k = {}; o.h = {}; o.q = { ...y.q, ...x.q }; o.w = { ...y.w, ...x.w }; o.by = [...new Set([...(x.by || []), ...(y.by || [])])].sort().slice(-40); if ((y.sent || '') > (o.sent || '')) o.sent = y.sent; if ((x.sent || '') > (o.sent || '')) o.sent = x.sent; o.e = (x.e || '') > (y.e || '') ? x.e : y.e;
  for (const s of [x, y]) for (const d in s.kb || {}) for (const i in s.kb[d]) { const m = o.kb[d] = o.kb[d] || {}; m[i] = Math.max(m[i] || 0, s.kb[d][i]); }
  for (const s of [x, y]) for (const d in s.k || {}) o.k[d] = Math.max(o.k[d] || 0, s.k[d], kSum(o.kb[d]));
  for (const s of [x, y]) for (const d in s.h || {}) o.h[d] = o.h[d] === 'y' || s.h[d] === 'y' ? 'y' : o.h[d] || s.h[d];
  for (const d in o.h) if (o.h[d] === 'n' && (o.k[d] || 0) >= (o.q[d] || o.c.n)) o.h[d] = 'y';
}
function mg(a, b, first) { // first: 처음 만난 두 기록. 방금 만든 기본 설정이 오래 쓴 설정을 이기지 않게, 바꾼 때를 보지 않고 a를 따른다
  if ((a.rz || 0) !== (b.rz || 0)) return JSON.parse(JSON.stringify((a.rz || 0) > (b.rz || 0) ? a : b));
  const o = JSON.parse(JSON.stringify(a)), B = JSON.parse(JSON.stringify(b)), obj = x => x && typeof x === 'object' && !Array.isArray(x);
  const each = (k, f) => { if (!obj(B[k])) return; o[k] = obj(o[k]) ? o[k] : {}; for (const i in B[k]) o[k][i] = i in o[k] ? f(o[k][i], B[k][i], i) : B[k][i]; }, sa = a.seen || {}, sb = b.seen || {};
  for (const k in { ...(a.wrong || {}), ...(b.wrong || {}) }) if ((sb[k] || 0) > (sa[k] || 0)) { if (b.wrong[k]) o.wrong[k] = B.wrong[k]; else delete o.wrong[k]; } else if (!(k in (o.wrong || {})) && (sb[k] || 0) === (sa[k] || 0) && !(a.tb || {})['wrong|' + k]) (o.wrong = o.wrong || {})[k] = B.wrong[k]; // 더 많이 푼 쪽의 결과를 따른다. 지운 표시 없이 빠진 것은 남긴다
  const max = (x, y) => typeof x === 'number' && typeof y === 'number' ? Math.max(x, y) : x;
  each('seen', max); each('mxu', max); each('pv', max);
  each('units', (x, y) => !!x.ok !== !!y.ok ? (x.ok ? x : y) : (y.at || '') > (x.at || '') || (y.at || '') === (x.at || '') && (y.n || 0) > (x.n || 0) ? y : x);
  each('cards', (x, y) => (y[2] || 0) > (x[2] || 0) || (y[2] || 0) === (x[2] || 0) && y[0] > x[0] ? y : x);
  each('stat', (x, y) => y[0] > x[0] ? y : x);
  for (const x of [o, B]) own(x, 'old'); each('dl', (x, y, id) => id === 'old' ? { v: Math.max(x.v, y.v), c: Object.fromEntries([...new Set([...Object.keys(x.c), ...Object.keys(y.c)])].map(k => [k, Math.max(x.c[k] || 0, y.c[k] || 0)])) } : y.v > x.v ? y : x); unDl(o);
  each('cq', (x, y) => y.due > x.due ? y : x); each('lp', (x, y) => { if (x.n !== y.n) return x.n > y.n ? x : y; const z = { ...x, u: { ...y.u, ...x.u }, f: { ...y.f, ...x.f }, q: { ...y.q, ...x.q } }; if ((y.H || []).length > (x.H || []).length) z.H = y.H; return z; });
  const ma = a.mt || {}, mb = b.mt || {}, newer = k => !first && (mb[k] || 0) > (ma[k] || 0);
  for (const k of ['off', 'tqm', 'rp', 'padStars', 'padErrors']) each(k, x => x);
  for (const k of ['hq', 'hl', 'wr', 'wk', 'rvd']) each(k, (x, y, i) => newer(k + '|' + i) ? y : x);
  for (const i in o.wk || {}) { const x = o.wk[i], y = (newer('wk|' + i) ? a : b).wk?.[i]; if (y && Array.isArray(x.st) && Array.isArray(y.st)) for (const s of x.st) if (!s[2] && y.st.some(q => q[2] && q[0] === s[0]) && !first && Math.abs((ma['wk|' + i] || 0) - (mb['wk|' + i] || 0)) < 864e5) s[2] = 1; } // 서로 다른 단계를 끝냈으면 둘 다 끝낸 것
  for (const i in o.wk || {}) { const x = a.wk?.[i], y = b.wk?.[i]; if (x && y && (x.ck || y.ck)) { const c = { ...ckO(x) }, d = ckO(y); for (const t in d) if (Math.abs(d[t]) > Math.abs(c[t] || 0)) c[t] = d[t]; o.wk[i].ck = c; } } // 확인표는 줄마다 나중에 누른 쪽
  for (const k of ['tests', 'why', 'pp', 'cl', 'lh', 'mxh', 'ms', 'how', 'rq', 'snaps']) if (Array.isArray(B[k])) { const A = o[k] || [], id = x => obj(x) && x.id ? x.id : JSON.stringify(x), h = new Set(A.map(id)), Y = Object.fromEntries(B[k].filter(x => obj(x) && x.id && newer(k + '|' + x.id)).map(x => [x.id, x])); o[k] = B[k].filter(x => !h.has(id(x))).concat(A.map(x => obj(x) && Y[x.id] || x)); }
  if (!first) { for (const k in B) if (!MX.has(k) && newer(k)) o[k] = B[k]; if (obj(o.cfg) && obj(B.cfg)) for (const k in B.cfg) if (obj(B.cfg[k]) && ['cur', 'tar', 'ex', 'adj'].includes(k)) { o.cfg[k] = o.cfg[k] || {}; for (const s in B.cfg[k]) if (newer(`cfg.${k}.${s}`)) o.cfg[k][s] = B.cfg[k][s]; } else if (newer('cfg.' + k)) o.cfg[k] = B.cfg[k]; }
  { const P = o.plan, Q = [a.plan, b.plan].find(x => x && P && x.date === P.date && JSON.stringify(x) !== JSON.stringify(P)), eq = (x, y) => x.k === y.k && x.u === y.u && x.w === y.w; if (Q) for (const x of Q.items) if (x.done) { const i = P.items.find(y => eq(x, y)); if (i) i.done = i.done || x.done; else { const j = P.items.map((y, n) => y.k === x.k && !y.done ? n : -1).filter(n => n >= 0), n = j.filter(n => P.items[n].s === x.s).pop() ?? j.pop(); P.items.splice(n ?? P.items.length, n === undefined ? 0 : 1, cp(x)); } } } // 다른 기기에서 끝낸 칸은 이 기기의 계획에도 끝낸 것으로 넣는다
  if (obj(a.did) && obj(b.did) && a.did.d === b.did.d) { o.did = { ...o.did }; for (const k in b.did) if (typeof b.did[k] === 'number') o.did[k] = Math.max(a.did[k] || 0, b.did[k]); }
  if (!first && newer('st') && B.st !== undefined) o.st = B.st;
  if (obj(a.st) && obj(b.st) && a.st.on === b.st.on) stMg(o.st, cp(a.st), cp(b.st));
  { const m = {}; for (const x of o.lh || []) if (x.id) { const y = m[x.id]; if (!y || x.ok > y.ok || x.ok === y.ok && x.g > y.g) m[x.id] = x; } if (Array.isArray(o.lh)) o.lh = o.lh.filter(x => !x.id || m[x.id] === x).sort((x, y) => (x.t || 0) - (y.t || 0)); // 끝난 잠금은 되살리지 않는다
    const L = [a.lk, b.lk].filter(x => obj(x) && !(x.id in m)).map(cp); o.lk = L.length < 2 ? L[0] || null : L[0].id !== L[1].id ? ((L[1].s || 0) > (L[0].s || 0) ? L[1] : L[0]) : newer('lk') ? lkMg(L[1], L[0]) : lkMg(L[0], L[1]); }
  if ((B.fd || '') > (o.fd || '')) o.fd = B.fd;
  { const U = {}; for (const x of [b.unk, a.unk]) if (obj(x)) for (const k in x) U[k] = { ...(U[k] || {}), ...x[k] }; o.unk = JSON.parse(JSON.stringify(U)); } // 맡겨 둔 것은 양쪽 다 남긴다
  // 받은 점수는 시험마다 따로 합친다. 전에는 통째로 적었으므로(mt.got) 시험마다 적은 때가 없으면 그것을 쓴다 (IEN_SAFE65_V1)
  if (obj(B.got)) { const t = (m, q) => m[q] || m.got || 0; o.got = obj(o.got) ? o.got : {}; for (const s in B.got) if (obj(B.got[s])) { o.got[s] = obj(o.got[s]) ? o.got[s] : {}; for (const i in B.got[s]) { const q = `got|${s}.${i}`; if (!(i in o.got[s]) || !first && t(mb, q) > t(ma, q)) o.got[s][i] = B.got[s][i]; } } }
  for (const k in B) if (o[k] === undefined || o[k] === null && !['mx', 'lk', 'hv', 'fc', 'tm', 'fo'].includes(k)) o[k] = B[k];
  o.mt = { ...ma }; for (const k in mb) if (mb[k] > (o.mt[k] || 0)) o.mt[k] = mb[k];
  o.tb = { ...(a.tb || {}) }; for (const k in b.tb || {}) if (b.tb[k] > (o.tb[k] || 0)) o.tb[k] = b.tb[k];
  for (const q in o.tb) { const i = q.indexOf('|'), k = q.slice(0, i), id = q.slice(i + 1); if ((o.mt[q] || 0) > o.tb[q]) { delete o.tb[q]; continue; } if (k === 'wrong') { const x = a.tb?.[q] ? b : a, y = x === a ? b : a; if ((x.seen?.[id] || 0) > (y.seen?.[id] || 0)) continue; } // 지운 뒤에 다른 기기에서 또 틀렸으면 남긴다
    if (k === 'got') { const [s, n] = id.split('.'); if (obj(o.got?.[s])) delete o.got[s][n]; } else if (MA.includes(k)) { if (Array.isArray(o[k])) o[k] = o[k].filter(x => aid(x) !== id); } else if (o[k]) delete o[k][id]; }
  return o;
}
// 밖에서 온 기록을 받는다. how: 'first' 처음 만남, 'join' 이 기기에만 있는 것과 합쳐서 다시 올린다, '' 그대로 받는다
const svDraw = () => { if (ses || document.activeElement?.closest?.('form,#rpp') || document.querySelector('#lvp,#lkp,#ptp,#fop')) return; const y = scrollY; render(); scrollTo(0, y); };
// 지운 표시(tb) 없이 빠진 기록은 지운 것이 아니라, 옛 버전이 몰라서 버린 것이다. 내 것을 남긴다
const keepMine = d => { let n = 0; if ((d.rz || 0) !== (S.rz || 0)) return 0; for (const k of MK) for (const i in S[k] || {}) if (!(i in (d[k] || {})) && !(d.tb || {})[k + '|' + i] && !d.unk?.[k]?.[i] && (k !== 'wrong' || (d.seen?.[i] || 0) <= (S.seen[i] || 0))) { (d[k] = d[k] || {})[i] = S[k][i]; n++; } for (const s in isO(S.got) ? S.got : {}) for (const i in isO(S.got[s]) ? S.got[s] : {}) if (!(i in (d.got?.[s] || {})) && !(d.tb || {})[`got|${s}.${i}`]) { d.got = isO(d.got) ? d.got : {}; (d.got[s] = d.got[s] || {})[i] = S.got[s][i]; n++; } return n; };
function svTake(d, how) {
  if (devOn) return;
  own(S); const no = !S.cfg;
  if (how || wt(d) < wt(S)) bakPut(S, how === 'first' ? '로그인하기 전' : '다른 기기의 기록을 받기 전');
  if (how) { const n = how === 'first' ? mgFirst(S, d) : d.rev > S.rev ? mg(d, S) : mg(S, d); n.rev = Math.max(d.rev, S.rev); n.vv = d.vv || {}; if (d._eng) n._eng = d._eng; if (how === 'first') window.ENG_MOD?.firstMeet?.(d._eng); adopt(n); save(); } else { const back = keepMine(d); adopt(d); if (back) save(); else { LS('oreumak', S); mirror(); } }
  ntSoon(); if (no && S.cfg && lkRdy && view === 'setup' && !ses) { fbM = ''; view = 'today'; try { history.replaceState(null, '', '#today'); } catch (e) {} render(); scrollTo(0, 0); return; } // 첫 화면을 보는 동안 기록이 왔다
  svDraw();
}
// 시험 날짜가 하나뿐이던 때의 설정: 세 과목에 똑같이 넣는다
const exMig = () => { const c = S.cfg; if (!c || c.ex) return; c.ex = {}; if (isD(c.exam || '')) for (const s of ALLS) c.ex[s] = c.exam; delete c.exam; };
// 단원을 나누기 전(sp 없음)의 기록을 새 단원으로 옮긴다. 통과한 단원을 나눈 것은 둘 다 통과로 둔다
function spMig() {
  const o = S.off || {}; SPLIT.mig(S, S.lp); SPLIT.mig(o); const kid = u => Object.keys(SPLIT.u).filter(c => SPLIT.u[c] === u), more = a => a && a.flatMap(u => [u, ...kid(u)]);
  for (const k in S.lp || {}) { const L = S.lp[k]; if (L.fa) L.fa = more(L.fa); if (L.wk) L.wk = more(L.wk); }
  if (S.fc) S.fc.ks = S.fc.ks.map(k => SPLIT.v[k] || k); if (S.mx && S.mx.Q.mc) for (const x of S.mx.Q.mc) x[0] = SPLIT.q[x[0]] || SPLIT.g[x[0]] || x[0];
}
const adopt = d => { const o = S.lk; if (!devOn && d && d._eng && window.ENG_MOD?.importCloud) window.ENG_MOD.importCloud(d._eng); S = Object.assign(fresh(), JSON.parse(JSON.stringify(d))); delete S._eng; { const F = fresh(); for (const k in F) if (F[k] && typeof F[k] === 'object' && (!S[k] || typeof S[k] !== 'object' || Array.isArray(F[k]) !== Array.isArray(S[k]))) S[k] = F[k]; } /* 모양이 망가진 칸은 빈 칸으로 바꿔서 앱이 열리게 */ if (!d.sp) spMig(); exMig(); useSubs(); tidy(); if (lkRdy) lkSync(o); seenNow(); };
/* 이 버전이 모르는 기록은 지우지 않고 S.unk에 맡겨 둔다. 같은 계정의 다른 기기가 더 새 버전이면, 여기서 모르는 문제도 거기서는 진짜 기록이다.
   S.unk {종류: {열쇠: {v 기록, n 그때까지 푼 수, d 맡긴 날}}}. 아는 버전이 되면 돌려놓고, 90일이 지나면 버린다 */
const UKN = { units: k => !!BY[k], stat: k => !!BY[k], wrong: k => !!make(k), seen: k => !!BY[k.split(':')[0]], cards: k => { try { return !!card(k); } catch (e) { return false; } }, hq: k => !!HQ[k], cq: k => !!cqOf(k), wr: k => !!WR[k] };
function park() {
  const U = S.unk = isO(S.unk) ? S.unk : {}, old = day(-90);
  for (const k in UKN) {
    S[k] = isO(S[k]) ? S[k] : {};
    for (const i in U[k] || {}) { const x = U[k][i]; if (UKN[k](i)) { if (!(i in S[k]) && (k !== 'wrong' || (S.seen[i] || 0) <= (x.n || 0))) S[k][i] = x.v; delete U[k][i]; } else if ((x.d || '') < old) delete U[k][i]; }
    for (const i in S[k]) if (!UKN[k](i)) { (U[k] = U[k] || {})[i] = { v: S[k][i], n: S.seen?.[i] || 0, d: day() }; delete S[k][i]; }
    if (U[k] && !Object.keys(U[k]).length) delete U[k];
  }
}
function tidy() { // 단원 구성이 바뀌면 없어진 단원과 문제의 기록을 화면에서 뺀다
  if (S.cfg && S.cfg.deg === 'both') S.cfg.deg = 'ba'; // 없어진 '지리학 고민 중'
  park();
  if (S.wx) { for (const u of ALLU) u.terms.forEach((x, i) => { if (S.wx[wX(x[0], x[1])]) delete S.cards['v:' + u.id + ':' + i]; }); delete S.wx; } // 예전의 ‘목록에서 빼기’. 처음 상태로 되돌리려던 것이라 기록만 지우고 목록에 돌려놓는다
  if (S.fc) { const L = wAll(), n = S.fc.ks.length; if (S.fc.ks.some(k => !wOf(k, L)) || !n) S.fc = null; }
  for (const k in S.wr) if (!WR[k]) delete S.wr[k];
  for (const k in S.wk) if (!WORK[k] && !S.wk[k].custom || !Array.isArray(S.wk[k].st)) delete S.wk[k];
  { const o = S.wk.biorep; if (o && o.name === '생물 연구 보고서') { o.name = WORK.biorep.t; if (/^1,550~1,900단어 보고서예요/.test(o.memo || '')) o.memo = WORK.biorep.d; if (!o.done && isD(o.due) && o.st.length === 8 && !o.st.some(x => x[2]) && /^질문을 좁혀서/.test(o.st[1][0])) { o.st = WORK.biorep.st.map(x => [x[0], '', 0]); wkSplit('biorep'); } } } // 처음에 과제의 성격을 잘못 안내했던 것
  for (const p of S.pp) for (const q of p.qs) if (q.u && !BY[q.u]) q.u = '';
  for (const k in S.hq) if (!HQ[k]) delete S.hq[k];
  for (const k in S.hl) { const L = hpart(k); if (!L || !S.hl[k].l.every(i => L.c[i])) delete S.hl[k]; }
  if (S.hv && !HQ[S.hv.id]) S.hv = null;
  if (S.mx && (!SK.includes(S.mx.s) || (S.mx.Q.mc || []).some(x => x[2] ? !BY[x[0].split(':')[0]] : !BY[x[0].split(':')[0]]?.q[+x[0].split(':')[1]]) || (S.mx.Q.hq || []).some(x => !HQ[x[0]]) || ['sw', 'd', 'p', 'e'].some(k => (S.mx.Q[k] || []).some(id => !WR[id] && !DG[id.split('|')[0]])))) S.mx = null;
  for (const k in S.cq) if (!cqOf(k)) delete S.cq[k];
  S.cl = S.cl.filter(x => BY[x.u]);
  if (S.plan) for (const i of S.plan.items) if (i.o && !BY[i.o]) delete i.o;
  if (S.plan && S.plan.items.some(i => i.u && !BY[i.u])) { S.plan.items = S.plan.items.filter(i => !i.u || BY[i.u]); if (S.cfg && S.plan.date === day()) replan(); }
}
async function load() {
  if (devOn) { let d = LS(DEV_S); if (!d || !d.v) { const r = LS('oreumak'); d = r && r.v ? cp(r) : fresh(); LS(DEV_S, d); } adopt(d); noW = 1; sv.st = 'local'; svNote(); return; }
  idGet('bak').then(L => { if (Array.isArray(L)) { BAK = bakMerge(L, BAK); if (bakRef) bakPush(); if (!ses && (view === 'goal' || hasDevLeak() && view === 'today')) render(); } });
  let local = LS('oreumak'); const m = await idGet('S').then(x => { try { return JSON.parse(x); } catch (e) { return null; } });
  if (m && m.v && !(local && local.rev >= m.rev)) local = m;
  if (local && local.v) { adopt(local); own(S); if (!LS('oreumak-wr')) { const w = await idGet('txt'); try { if (w) { txt = JSON.parse(w) || {}; wrLocal(); } } catch (e) {} } }
  if (S.cfg) try { navigator.storage?.persist?.().catch(() => {}); } catch (e) {} // 브라우저가 자리가 모자랄 때 지우지 않게 부탁한다
  const only = () => { noW = 1; sv.st = 'local'; svNote(); };
  if (FBK ? !LS('oreumak-in') : !window.claude || !claude.use) return only();
  await cloudOn(FBK ? async n => (await fbLoad()).use(n) : n => claude.use(n), only);
}
// 온라인 저장에 연결한다. use: 'db'와 'user'를 주는 함수. 클로드의 것이거나 구글 로그인(login.js)의 것
let syT = 0; const syHold = () => { if (syT && Date.now() < syT) return true; syT = 0; return false; }; // 다른 기기의 새 기록을 받는 중. 그동안은 나간 것과 약속을 따지지 않는다
let onSnap = null, clT = 0, clN = 0, clBusy = 0, pullAt = 0;
async function cloudOn(use, only) {
  if (devOn) return only();
  const cloud = (async () => {
    const [db, user] = await Promise.all([use('db'), use('user')]);
    if (!db || !user) { if (FBK && LS('oreumak-in')) { try { localStorage.removeItem('oreumak-in'); localStorage.removeItem('oreumak-gx'); } catch (e) {} fbM = S.cfg ? '로그인이 풀렸어요. 다시 로그인하면 이어서 맞춰요. 기록은 이 기기에 그대로 있어요.' : '로그인이 풀렸어요. 다시 로그인하면 이어서 할 수 있어요.'; if (lkRdy && !S.cfg && !ses) render(); } return only(); }
    const id = await user.id(); if (!id) return only(); myId = id;
    dbRef = db.collection('data/users/' + id).doc('oreumak' + AX); if (!ADV) wrCloud(db.collection('data/users/' + id + '/lists/writing')); bakCloud(db.collection('data/users/' + id).doc('bak' + AX));
    dbRef.onSnapshot(onSnap = s => {
      if (s.metadata && (s.metadata.fromCache || s.metadata.hasPendingWrites)) return;
      const d = s.exists ? s.data() : null, first = !canCloud, b = sy(); canCloud = true; ntSoon();
      if (first) { sv.st = d ? 'cloud' : sv.st; svNote(); user.can?.('data.write').then(x => { if (x === false) { noW = 1; sv.st = 'local'; svNote(); } }).catch(() => {}); }
      if (!d) { if (first && S.rev) push(); return; }
      if (saving || (pushed && d.rev === pushed)) return; // 방금 내가 올린 것. 올리는 중에 온 것은 올리면서 합친다
      if (d.rev === b) { if (!devOn && d._eng && window.ENG_MOD?.importCloud) window.ENG_MOD.importCloud(d._eng); if (S.rev > b) push(); return; }
      if (b === null) { if (d.rev === S.rev) { if (d._eng) window.ENG_MOD?.importCloud?.(d._eng); sySet(d.rev); return; } svTake(d, !S.rev ? '' : (d.vv || {})[DV()] ? 'join' : 'first'); sySet(d.rev); return; } // 이 기기에서 처음 만난 기록
      const mine = hasMine(d), up = d.rev > b; // 내가 올린 것이 안 들어 있거나 더 옛것이면 다른 기기가 덮어쓴 것이다. 합쳐서 되살린다
      if (S.rev > b || !mine || !up) svTake(d, 'join'); else svTake(d, '');
      sySet(d.rev);
    }, e => { if (/^(revoked|not_granted|capability)/.test(e && e.code || '')) only(); else { sv.st = 'wait'; svNote(); } });
  })().catch(e => { if (!FBK || !LS('oreumak-in')) return only(); sv.st = 'wait'; svNote(); clearTimeout(clT); clT = setTimeout(reCloud, Math.min(12e4, 5000 * 2 ** clN++)); }); // 인터넷 없이 열었으면 연결될 때까지 다시 해 본다
  // 온라인에 저장한 적이 없고 이 기기에 기록이 있으면 오래 기다리지 않는다. 계정 없이 여는 사람은 온라인이 없다는 답이 늦게 온다. 늦게 온 기록은 svTake가 합친다
  await Promise.race([cloud, new Promise(r => setTimeout(r, S.cfg && !LS('oreumak-sy') ? 700 : 6000))]);
  if (!S.cfg && dbRef && !canCloud) await new Promise(r => { let n = 0; const t = setInterval(() => { if (canCloud || ++n > 20) { clearInterval(t); r(); } }, 200); });
}

const reCloud = async () => { if (devOn || !FBK || !LS('oreumak-in') || canCloud || clBusy) return; clBusy = 1; clearTimeout(clT); try { noW = 0; await cloudOn(async n => (await fbLoad()).use(n), () => { noW = 1; sv.st = 'local'; svNote(); if (!ses) render(); }); } finally { clBusy = 0; } };
/* 지금 바로 맞춘다. 휴대폰은 앱을 뒤로 보내면 연결이 끊기고 돌아와도 한참 뒤에야 새 기록이 오므로, 화면을 다시 볼 때마다 직접 읽어 온다 */
const pull = async hard => {
  if (devOn) return;
  if (!canCloud) return reCloud(); if (noW || !dbRef || !onSnap || clBusy || !hard && Date.now() - pullAt < 1500) return; clBusy = 1; pullAt = Date.now();
  try { if (S.rev > (sy() || 0)) { pushN = 0; await push(); } const g = () => Promise.race([dbRef.get(), new Promise((_, f) => setTimeout(f, 7000, { code: 'timeout' }))]); let s; try { s = await g(); } catch (e) { if (!FBK || !IENFB.kick) throw e; await IENFB.kick(); s = await g(); } onSnap(s); if (wrCol) await wrCloud(wrCol); if (bakRef) bakRef.get().then(s => { const cl = Array.isArray(s?.exists && s.data()?.list) ? s.data().list : []; if (cl.length) { BAK = bakMerge(BAK, cl); idPut('bak', BAK); } }, () => {}); if (sv.st !== 'local') { sv.st = 'cloud'; sv.at = Date.now(); svNote(); } return 1; } catch (e) { if (sv.st === 'cloud') { sv.st = 'wait'; svNote(); } return 0; } finally { clBusy = 0; }
};

/* ---------- 비율과 계획 ---------- */
const gap = s => Math.max(0, GR.indexOf(S.cfg.tar[s]) - GR.indexOf(S.cfg.cur[s]));
/* 과목마다 가장 가까운 시험 날짜 S.cfg.ex{과목: 날짜}. exL 남은 날(없으면 null), exF 가중치: 8주(56일) 앞부터 하루하루 커져서 시험 날 2.2배, 끝난 뒤 2주는 0.7배 */
const exD = s => (S.cfg.ex || {})[s] || '', exL = s => isD(exD(s)) ? wgap(exD(s)) : null, exF = s => { const n = exL(s); return n === null || n < -14 || n > 56 ? 1 : n < 0 ? .7 : 1 + 1.2 * (56 - n) / 56; };
const exS = () => SK.filter(s => exL(s) !== null && exL(s) >= 0).sort((a, b) => exL(a) - exL(b)), exV = () => Math.max(...SK.map(exF)) - Math.min(...SK.map(exF)) > .05; // 남은 시험(가까운 순), 과목마다 시험 가중치가 다른가
const exTop = (P, s) => Math.max(...P.filter(x => exF(x.s) <= exF(s) + .05).map(x => x.p)); // 따라잡기의 기준. 시험이 더 가까워서 앞서간 과목은 견주지 않는다
function shares() {
  const w = {}; let sum = 0;
  for (const s of SK) sum += w[s] = (1 + .5 * gap(s)) * degW(s) * (S.cfg.adj[s] || 1) * exF(s);
  for (const s of SK) w[s] /= sum;
  const low = SK.filter(s => w[s] < .2), rest = SK.filter(s => w[s] >= .2), t = rest.reduce((a, s) => a + w[s], 0);
  if (low.length) { for (const s of low) w[s] = .2; for (const s of rest) w[s] *= (1 - .2 * low.length) / t; }
  return w;
}
function pcts() { const w = shares(), o = {}; let left = 100; SK.forEach((s, i) => { o[s] = i === SK.length - 1 ? left : Math.round(w[s] * 100); left -= o[s]; }); return o; }
const mins = (s, days) => { let t = 0; for (let i = 0; i < days; i++) t += (S.log[day(-i)] || {})[s] || 0; return t; };
const okd = u => S.units[u.id] && S.units[u.id].ok;
/* ---------- 회독 ----------
   고른 범위의 단원을 모두 통과하고 최종 테스트까지 통과하면 끝. 1회독은 처음 통과한 것으로 세고, 2회독부터는 새 문제로 다시 통과해야 센다.
   S.lp[범위]: n 몇 회독째, d0 시작한 날, u{단원: 이번 회독에 통과한 날}, q{과목: [맞음, 푼 수]}, rdy 다 돈 과목들, f{과목: [점수, 만점]} 최종 테스트, H 끝낸 회독.
   wk 지난 최종 테스트에서 점수를 잃은 단원(먼저 나온다), fa 확실히 아는 단원(두 문제로 확인하고 넘긴다), ms 이번 최종 테스트에서 잃은 점수 */
const lpO = (k = rng()) => { const L = S.lp = S.lp || {}; return L[k] = L[k] || { n: 1, d0: S.born || day(), u: {}, q: {}, rdy: '', f: {}, H: [] }; };
const ld = u => !!okd(u) && (!u.sem || !inR(u) || lpO().n < 2 || !!lpO().u[u.id]); // 이번 회독에 끝낸 단원인가
const lpU = s => UNITS.filter(u => u.sem && inR(u) && (!s || u.s === s));
const lpP = () => SK.map(s => { const a = lpU(s), n = a.filter(ld).length; return { s, n, m: a.length, p: a.length ? n / a.length : 1 }; });
const lpK = u => ['all', String(u.sem)], lpMk = u => { if (u.sem) for (const k of lpK(u)) { const L = lpO(k); if (!L.u[u.id]) L.u[u.id] = day(); for (const s in L.rt || {}) L.rt[s] = L.rt[s].filter(x => x !== u.id); } };
/* 최종 테스트 통과 점수. 과목마다 따로 넘어야 그 회독이 끝난다. 못 넘은 과목은 점수를 많이 잃은 단원(rt, 네 개까지)을 다시 통과해야 새 시험지가 열린다. tr{과목: [[점수, 만점, 날]]} 본 것 모두 */
const fnP = (n = lpO().n) => n < 2 ? 60 : n < 3 ? 70 : 80, pc1 = f => Math.floor(f[0] / f[1] * 100 + 1e-9), rtO = s => ((lpO().rt || {})[s] || []).filter(u => BY[u]), FNR = '1회독은 60%, 2회독은 70%, 3회독부터는 80%';
const lpR = () => lpO().rdy === SK.join(); // 단원을 다 돌아서 최종 테스트가 열렸나
const lpChk = () => { const L = lpO(); if (L.rdy !== SK.join() && lpP().every(x => x.n >= x.m)) { L.rdy = SK.join(); L.f = {}; L.tr = {}; L.rt = {}; save(); } };
const lpFa = () => (lpO().fa || []).filter(u => BY[u] && !ld(BY[u])), lpWk = () => (lpO().wk || []).filter(u => BY[u] && !ld(BY[u])), lpNm = (n = lpO().n) => `${rng() === 'all' ? '' : RNM[rng()] + ' '}${n}회독`;
/* 따라잡기: 가장 앞선 과목보다 15%와 두 단원 넘게 처진 과목. 하루걸러 ‘오늘 집중할 과목’으로 켜고, 나머지 날에는 그 과목을 더 넣는다 */
// cuP: 따라잡기에서 견주는 진도. IEN_SAFE26_V1: 기초 단원은 세지 않고 학기 단원만 견준다. add: 더 센 것으로 칠 단원
const cuP = (add = []) => lpP().map(x => { const n = x.n + lpU(x.s).filter(u => !ld(u) && add.includes(u.id)).length; return { ...x, p: x.m ? n / x.m : 1 }; });
const cuOn = () => S.cfg.cu !== 0, cuL = () => { const P = cuP(); return P.map(x => ({ ...x, g: exTop(P, x.s) - x.p })).filter(x => x.n < x.m && x.g >= .15 && x.g * x.m >= 2).sort((a, b) => b.g - a.g).slice(0, 2); };
const autoFo = () => { const L = cuOn() ? cuL() : []; if (soloOn() || !L.length || S.cuD === day(-1) || S.fo && S.fo.d === day()) return; S.fo = { d: day(), s: L.map(x => x.s), a: 1 }; S.cuD = day(); };
// 수학이 아닌 과목은 낮은 계단부터. easy: 단원마다 쉬운 단계 먼저, ebase: 경제 기초 단원 먼저 (정한 적이 없으면 켬)
const ez = () => S.cfg.easy !== 0, eb = () => S.cfg.ebase ?? (UNITS.filter(u => u.s === 'econ' && u.sem && okd(u)).length < 5 ? 1 : 0);
const low = u => !!(ez() && EASY[u.id] && !okd(u) && !(S.units[u.id] && (S.units[u.id].ez || S.units[u.id].n))); // 아직 쉬운 단계인 단원
// 기초부터 할 과목. 수학과 경제는 예전 설정을 그대로 쓰고, 나머지는 정한 적이 없으면 본 과정을 세 단원 통과하기 전까지 켠다. Further만 처음에 꺼 둔다
const B0 = s => UNITS.filter(u => u.s === s && !u.sem), bOn = s => s === MS ? !!S.cfg.base : s === 'econ' ? !!eb() : (S.cfg.gb || {})[s] !== undefined ? !!S.cfg.gb[s] : s !== 'fm' && B0(s).length > 0 && UNITS.filter(u => u.s === s && u.sem && okd(u)).length < 3;
const bName = s => /^(math|tech)$/.test(s) ? '수학' : s === 'fm' ? 'Further' : SUBJECTS[s].ko;
/* 공부 범위. S.cfg.rng: all 전체, 1 1학기만, 2 2학기만. 오늘 계획, 단원 목록, 회독 계산, 예습 추천, 시험형 문제와 쓰기 목록이 이 범위를 따른다.
   범위 안의 단원을 다 통과하면 다음 학기로 넘어가지 않고 오래된 단원부터 다시 나온다 */
const rng = () => S.cfg && S.cfg.rng || 'all', RNM = { all: '1·2학기 전체', 1: '1학기', 2: '2학기' }, inR = u => !u || rng() === 'all' || !u.sem && rng() === 1 || u.sem === rng();
const rngB = () => `<div class="row" role="group" aria-label="공부 범위">${[['all', '전체'], [1, '1학기만'], [2, '2학기만']].map(([k, t]) => `<button class="chip" data-a="rng" data-v="${k}" aria-pressed="${rng() === k}">${t}</button>`).join('')}</div>`;
const rngN = () => rng() === 'all' ? '' : `<p class="sm mu"><b>${RNM[rng()]}</b> 것만 보여 주고 있어요. <button class="b s" data-a="go" data-v="units">범위 바꾸기</button></p>`;
function nextUnit(s, used) {
  const rt = rtO(s).find(u => !used.includes(u)); if (rt) return BY[rt]; // 최종 테스트를 못 넘은 과목은 잃은 단원부터
  if (bOn(s) && rng() !== 2) { const b = UNITS.find(u => u.s === s && u.sem === 0 && !okd(u) && !used.includes(u.id)); if (b) return b; }
  const all = UNITS.filter(u => u.s === s && u.sem && inR(u) && !used.includes(u.id)), n = k => UNITS.filter(u => u.s === s && u.sem === k && ((lpO().n < 2 ? S.units[u.id] : ld(u)) || used.includes(u.id))).length;
  const sem = S.cfg.sem === 'mix' ? (n(1) <= n(2) ? 1 : 2) : S.cfg.sem === 2 ? 2 : 1;
  const wk = lpWk(), fa = lpFa(), lf = all.filter(u => !ld(u)), md = lf.filter(u => !fa.includes(u.id)); // 점수를 잃은 단원 먼저, 확실히 아는 단원은 맨 뒤
  return lf.find(u => wk.includes(u.id)) || md.find(u => u.sem === sem) || md[0] || lf[0] || all.sort((a, b) => (S.units[a.id]?.at || '').localeCompare(S.units[b.id]?.at || ''))[0];
}
const due = () => Object.entries(S.wrong).filter(([, w]) => w.due <= day()).sort((a, b) => a[1].due.localeCompare(b[1].due)).map(([k]) => k);
// 한 과목 집중 모드(S.cfg.solo): 날이 바뀌어도 유지되며, 해당 과목 단원을 다 끝내면 다음 과목으로 자동 이동한다
const soloRem = s => (bOn(s) && rng() !== 2 ? B0(s).filter(u => !okd(u)).length : 0) + UNITS.filter(u => u.s === s && u.sem && inR(u) && !ld(u)).length;
const soloOn = () => S.cfg && S.cfg.solo && SK.includes(S.cfg.solo) ? S.cfg.solo : '';
let soloMsg = '';
function soloChk() {
  const so = soloOn(); if (!so || soloRem(so) > 0) return;
  const nx = SK.find(s => s !== so && soloRem(s) > 0);
  if (nx) { S.cfg.solo = nx; soloMsg = `${SUBJECTS[so].ko} 단원을 모두 끝내서 자동으로 ${SUBJECTS[nx].ko} 집중 모드로 넘어갔어요.`; }
  else { S.cfg.solo = ''; soloMsg = '이번 범위의 모든 과목 단원을 끝내서 한 과목 집중 모드를 해제했어요.'; }
}
// 오늘만 집중할 과목. S.fo: {d 날, s 과목 한두 개, x 두 과목인데 칸이 홀수일 때 한 칸 더 할 과목}. 날이 바뀌면 저절로 풀린다
const foc = () => { const so = soloOn(); if (so) return [so]; const L = S.fo && S.fo.d === day() ? S.fo.s.filter(s => SK.includes(s)) : []; return L.length < SK.length ? L : []; };
// 한 칸 더 할 과목. 고르지 않았으면 비율이 큰 쪽
const foX = () => { const F = foc(), w = shares(); return S.fo && F.includes(S.fo.x) ? S.fo.x : F.slice().sort((a, b) => w[b] - w[a])[0]; };
/* 오늘 순서. 먼저 하는 과목과 그다음 차례를 날마다 무작위로 정한다. 날짜와 S.rs(사람마다 다른 수)로 섞어서, 새로고침하거나 다른 기기에서 열어도 그날 순서는 그대로다.
   같은 과목이 이어지지 않게 번갈아 놓고, 한 과목이 절반을 넘으면 그 과목을 띄엄띄엄 먼저 놓는다. 끝낸 것은 그대로 두고, 과목 안의 단원 차례도 그대로다 */
const dayQ = (L, d) => L.map(x => { let h = S.rs ^ 2166136261; for (const c of d + x) h = Math.imul(h ^ c.charCodeAt(0), 16777619); h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; return [h >>> 0, x]; }).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const dayR = (L, d) => { // 이틀 내리 같은 과목이 먼저였으면 셋째 날은 다음 과목부터
  if (!S.rs) S.rs = 1 + Math.floor(Math.random() * 1e9); const b = k => new Date(Date.parse(d + 'T00:00Z') - k * 864e5).toISOString().slice(0, 10), q = dayQ(L, d);
  return L.length > 2 && [1, 2].every(k => dayQ(L, b(k))[0] === q[0]) ? q.slice(1).concat(q[0]) : q; };
function ordP(items) {
  const F = foc(), O = dayR(F.length ? F : SK, day()), Q = {}, L = items.filter(i => i.k === 'learn' && !i.done), out = items.filter(i => !L.includes(i)); let last = (out.filter(i => i.k === 'learn').pop() || {}).s, left = L.length;
  for (const i of L) (Q[i.s] = Q[i.s] || []).push(i);
  while (left) {
    const has = s => Q[s] && Q[s].length, big = O.find(s => has(s) && Q[s].length * 2 > left), a = O.indexOf(last), turn = O.slice(a + 1).concat(O.slice(0, a + 1)).find(has), s = big && big !== last && (last || F.length) ? big : turn || Object.keys(Q).find(has);
    out.push(Q[s].shift()); last = s; left--;
  }
  return out;
}
function fill(items, n) {
  const w = shares(), cr = {}, F = foc(); let T = 0;
  if (soloOn()) { // 한 과목 집중 모드: 고른 과목의 남은 단원을 먼저 채우고, 다 끝내면 남은 칸은 다음 미완료 과목으로 이어서 채운다
    const so = soloOn(), used = items.map(i => i.u).filter(Boolean), order = [so].concat(SK.filter(s => s !== so));
    for (const s of order) {
      while (items.filter(i => i.k === 'learn').length < n) {
        const u = nextUnit(s, used); if (!u || (u.sem ? ld(u) : okd(u))) break;
        items.push({ k: 'learn', s, u: u.id }); used.push(u.id);
      }
    }
    while (items.filter(i => i.k === 'learn').length < n) {
      const u = nextUnit(so, used); if (!u) break;
      items.push({ k: 'learn', s: so, u: u.id }); used.push(u.id);
    }
    return items;
  }
  if (F.length) { // 고른 과목끼리만 오늘 칸을 나눈다. 두 과목이면 반씩, 홀수면 고른 과목이 한 칸 더
    const used = items.map(i => i.u).filter(Boolean), c = s => items.filter(i => i.k === 'learn' && i.s === s).length, N = n - items.filter(i => i.k === 'learn' && !F.includes(i.s)).length, x = foX(), tg = s => F.length < 2 ? N : Math.floor(N / 2) + (N % 2 && s === x ? 1 : 0);
    while (items.filter(i => i.k === 'learn').length < n) { let u = null, s; for (s of F.slice().sort((a, b) => (tg(b) - c(b)) - (tg(a) - c(a)))) if (u = nextUnit(s, used)) break; if (!u) break; items.push({ k: 'learn', s, u: u.id }); used.push(u.id); }
    return items;
  }
  for (const s of SK) { cr[s] = mins(s, 14) + BLOCK * items.filter(i => i.s === s && !i.done).length; T += cr[s]; }
  const used = items.map(i => i.u).filter(Boolean), P0 = cuP(); // 지금까지 끝낸 진도로만 견준다. 오늘 넣은 칸 때문에 앞서간 것으로 치면 칸을 늘릴수록 한쪽으로 쏠린다
  while (items.filter(i => i.k === 'learn').length < n) {
    T += BLOCK;
    // 이번 회독을 끝낸 과목은 다른 과목을 기다린다. 처진 과목은 처진 만큼 앞에 놓는다
    const O = SK.filter(s => { const u = nextUnit(s, used); return u && (!ld(u) || rtO(s).includes(u.id)); }), A = O.length ? O : SK, P = cuP(used), gp = s => exTop(P0, s) - P.find(x => x.s === s).p, v = s => w[s] - cr[s] / T + (cuOn() && gp(s) >= .08 ? 1.5 * gp(s) : 0);
    const s = A.slice().sort((a, b) => v(b) - v(a))[0], u = nextUnit(s, used);
    if (!u) break;
    items.push({ k: 'learn', s, u: u.id }); used.push(u.id); cr[s] += BLOCK;
  }
  return items;
}
const goal = () => Math.max(1, S.level - (S.plan && S.plan.date === day() && S.plan.less || 0));
function plan() {
  if (!S.cfg) return;
  seed(); lpChk(); delete S.rw; delete S.th; delete S.rwN; // 없앤 보상
  if (!S.plan || !Array.isArray(S.plan.items) || S.plan.date !== day()) {
    soloChk();
    autoFo();
    // 최근 7일 중 5일을 채웠으면 하루 한 칸 늘린다
    let full = 0; for (let i = 1; i <= 7; i++) if ((S.log[day(-i)] || {}).full) full++;
    if (!S.cfg.fix && full >= upD() && S.levelDay <= day(-7) && S.level < S.cfg.max) { S.level++; S.levelDay = day(); }
    const t = todo(); S.plan = { date: day(), less: S.cfg.fix || !total(t) || mint(t) < 20 ? 0 : mint(t) < 45 ? 1 : mint(t) < 70 ? 2 : 3, items: [] };
    S.plan.items = fill((total(t) ? [{ k: 'review' }] : []).concat(testDue() ? [{ k: 'test' }] : []), goal()); S.plan.items = ordP(S.plan.items); S.plan.ord = 2;
    save();
  } else if (!ses) {
    const r = S.plan.items.find(i => i.k === 'review'), dueToday = total(todo()) > 0;
    if (!r && dueToday) { S.plan.items.unshift({ k: 'review' }); save(); }
    else if (r && !!r.done === dueToday) { r.done = dueToday ? 0 : 1; save(); }
  }
  if (!ses && S.plan.ord !== 2) { S.plan.items = ordP(S.plan.items); S.plan.ord = 2; save(); }
  if (!ses) wkPlan();
}
function replan() {
  const keep = S.plan && S.plan.date === day() && Array.isArray(S.plan.items) ? S.plan.items.filter(i => i.done) : [];
  seed(); soloChk();
  const less = S.plan && S.plan.date === day() ? S.plan.less : 0;
  if (total(todo()) && !keep.some(i => i.k === 'review')) keep.push({ k: 'review' });
  if (testDue() && !foc().length && !keep.some(i => i.k === 'test')) keep.push({ k: 'test' });
  S.plan = { date: day(), less, items: [] };
  S.plan = { date: day(), less, ord: 2, items: ordP(fill(keep, Math.max(goal(), keep.filter(i => i.k === 'learn').length))) };
}

/* ---------- 문제 ----------
   만들어 내는 문제(g)는 최근에 본 것과 똑같으면 다시 만든다. S.rq: 본 문제의 지문 400개, made: 이번에 만들어 둔 것 */
const hsh = t => { let h = 5381; for (let i = 0; i < t.length; i++) h = (h * 33 ^ t.charCodeAt(i)) >>> 0; return h.toString(36); };
const sigQ = q => hsh(q.q + '|' + (q.opts ? q.opts.map(o => o.t).sort().join('|') : q.parts ? q.parts.map(p => p.a).join('|') : q.a)); let made = [];
const sawQ = q => { if (!/:g:/.test(q.key)) return; const k = sigQ(q); S.rq = (S.rq || []).filter(x => x !== k).concat(k).slice(-1500); };
// Round only the tolerance. Keep the original key and full precision for later parts.
function ifyPrecision17(g) {
  for (const p of g.parts || [g]) {
    if (!Number.isFinite(p.a)) continue;
    const match = /\b([1-6]|one|two|three)\s+decimal places?\b/i.exec(p.q || '');
    if (!match) { // IEN_SAFE61_V1: 유효숫자대로 쓴 답과 셋째 자리까지 쓴 소수를 받아 주고, 0.2가 답일 때 0.21은 받지 않는다
      const sf = /\b([1-6]|one|two|three)\s+significant figures?\b/i.exec(p.q || ''), at = k => p.a ? 0.5001 * 10 ** (Math.floor(Math.log10(Math.abs(p.a))) + 1 - k) : 0;
      if (sf && !/estimate/i.test(p.q)) p.tol = Math.max(p.tol ?? .011, at(Number(sf[1]) || ({one:1,two:2,three:3})[sf[1].toLowerCase()]));
      else if (/\b(or|a) decimal\b/i.test(p.q || '')) p.tol = Math.max(p.tol ?? .011, at(3));
      else if (p.tol == null && Math.abs(p.a) <= .5 && Math.abs(Math.round(p.a * 100) / 100 - p.a) < 1e-9) p.tol = .0051;
      continue;
    }
    const places = Number(match[1]) || ({one:1,two:2,three:3})[match[1].toLowerCase()];
    const half = 0.5 * 10 ** -places;
    const eps = Math.min(half * 1e-6, Number.EPSILON * Math.max(1, Math.abs(p.a)) * 8);
    p.tol = Math.min(p.tol ?? .011, half + eps);
  }
  return g;
}
// IEN_SAFE18_V1
const roll18 = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
const pick18 = xs => xs[roll18(0,xs.length-1)];
const extra18 = {
  e27() {
    const p = roll18(8,45), c = roll18(2,p-1), n = roll18(12,95)*10;
    return {q:`A monopolistically competitive firm sells ${n} units at £${p} each. Average total cost, including opportunity cost, is £${c}. Calculate total economic profit in pounds.`,
      ko:`독점적 경쟁 기업의 판매량은 ${n}개, 가격은 £${p}, 기회비용을 포함한 평균총비용은 £${c}예요. 경제적 이윤은 몇 파운드일까요?`,
      a:(p-c)*n, how:`단위당 이윤 × 판매량 = (${p} − ${c}) × ${n} = £${(p-c)*n}.`};
  },
  c41() {
    const n = roll18(6,260);
    return {q:`A single linear polyester chain forms from ${n} molecules of a hydroxy acid. One water molecule is lost per ester link. How many water molecules are lost?`,
      ko:`하이드록시산 분자 ${n}개가 한 줄의 폴리에스터 사슬을 만들어요. 에스터 결합마다 물 한 분자가 빠지면 모두 몇 개가 빠질까요?`,
      a:n-1, how:`고리 없이 ${n}개를 잇는 결합은 ${n} − 1 = ${n-1}개예요. 물도 ${n-1}분자예요.`};
  },
  c42() {
    const n = roll18(3,180), b = roll18(1,2), m = 6 - 2*b;
    return {q:`Each of ${n} octahedral complexes contains ${b} bidentate ligand(s). Monodentate ligands occupy the remaining sites. How many monodentate ligands are there in total?`,
      ko:`팔면체 착물 ${n}개에 각각 두 자리 리간드가 ${b}개씩 있어요. 나머지 자리를 채우는 한 자리 리간드는 총 몇 개일까요?`,
      a:m*n, how:`착물 한 개당 6 − 2 × ${b} = ${m}개가 필요해요. 전체는 ${n} × ${m} = ${m*n}개예요.`};
  },
  c43() {
    const t = roll18(2,50)*10, y = roll18(30,99), a = (t*y/100).toFixed(1);
    return {q:`The theoretical yield is ${t} g and the actual yield is ${a} g. Calculate the percentage yield.`,
      ko:`이론 수득량은 ${t} g, 실제 수득량은 ${a} g이에요. 수득률은 몇 %일까요?`,
      a:y, how:`실제 수득량 ÷ 이론 수득량 × 100 = ${a} ÷ ${t} × 100 = ${y}%.`};
  }
};
for (const [id,f] of Object.entries(extra18)) {
  const k = 'flow18_' + id;
  if (BY[id]) {
    GEN[k] = f;
    BY[id].gen = [...new Set([...(BY[id].gen || []), k])];
  }
}
// IEN_SAFE24_V1: more question types for every subject, and more real situations for Economics, Business and Maths.
// Keys are saved in review records. Add new names, never rename these.
{
  const CASE24 = `e1|A country moves from a point inside its PPF to a point on it, making more food and more machines. What is the opportunity cost of this move?|한 나라가 PPF 안쪽의 점에서 곡선 위로 옮겨 식량과 기계를 모두 더 만들었어요. 이 이동의 기회비용은 무엇일까요?|Zero, because unemployed resources were brought into use|The food that could have been made|The machines that could have been made|The whole of last year's output|놀던 자원을 쓴 것이라 포기한 것이 없어요.
e1|A student gives up a £12-an-hour shift to revise for three hours. What does the £36 represent?|학생이 시급 £12인 근무를 포기하고 3시간 복습했어요. £36은 무엇을 뜻할까요?|The opportunity cost of revising|The price of education|A sunk cost of the job|Normal profit|포기한 것 가운데 가장 좋은 선택의 가치예요.
e1|An earthquake destroys factories that make both goods. What happens to the PPF?|지진으로 두 재화를 만드는 공장이 모두 부서졌어요. PPF는 어떻게 될까요?|It shifts inwards|It shifts outwards|There is a movement along it only|It becomes a vertical line|만들 수 있는 양 자체가 줄어서 안쪽으로 이동해요.
e15|Bread prices rise after a poor harvest, so some farmers plant more wheat. Which function of price is shown by the farmers' reaction?|흉작으로 빵값이 오르자 농부들이 밀을 더 심었어요. 농부의 반응은 가격의 어떤 기능일까요?|The incentive function|The planning function|The taxation function|The money supply function|가격이 올라 더 만들 까닭이 생긴 것이 유인 기능이에요.
e15|In one country, the state decides how many shoes each factory makes. Shops run out of large sizes for months. What is missing?|나라가 공장마다 신발 수를 정해요. 큰 신발이 몇 달째 부족해요. 무엇이 없어서일까요?|A price signal that shows excess demand|A central plan|Government ownership|A production target|가격이 움직이지 않으니 모자란다는 신호가 전해지지 않아요.
e15|A country lets firms set most prices but provides schools and hospitals through taxes. Which system is this?|대부분의 가격은 기업이 정하지만 학교와 병원은 세금으로 제공해요. 어떤 체제일까요?|A mixed economy|A pure free market|A command economy|A barter economy|시장과 정부가 함께 자원을 나누면 혼합 경제예요.
e2|A new machine halves the cost of making umbrellas in the same month that a very dry season begins. What is certain in the umbrella market?|우산 만드는 비용이 절반이 된 달에 아주 건조한 계절이 시작됐어요. 우산 시장에서 확실한 것은?|The equilibrium price falls|The equilibrium price rises|The equilibrium quantity rises|The equilibrium quantity falls|공급은 늘고 수요는 줄어요. 둘 다 가격을 내리지만 거래량은 알 수 없어요.
e2|Tickets for a concert sell out in one minute and are resold at three times the price. What does this suggest about the original price?|공연 표가 1분 만에 다 팔리고 세 배 가격에 다시 팔려요. 처음 가격은 어땠을까요?|It was below equilibrium|It was above equilibrium|It was at equilibrium|It was equal to average cost|처음 가격에서 사려는 사람이 표보다 많았으니 균형보다 낮았어요.
e2|The price of printers falls sharply. What is the most likely effect in the market for ink cartridges?|프린터 값이 크게 내렸어요. 잉크 시장에는 어떤 일이 생길까요?|Demand shifts right|Demand shifts left|Supply shifts left|There is a movement down the demand curve only|함께 쓰는 보완재라서 잉크 수요가 늘어요.
e3|A train company raises peak fares by 10% and loses only 2% of its passengers. What happens to its revenue?|철도 회사가 요금을 10% 올렸는데 승객은 2%만 줄었어요. 수입은 어떻게 될까요?|It rises, because demand is inelastic|It rises, because demand is elastic|It falls, because demand is inelastic|It does not change|수량이 덜 줄었으니 비탄력적이고, 가격을 올리면 수입이 늘어요.
e3|Which change would make demand for one brand of bottled water more elastic?|한 상표의 생수 수요를 더 탄력적으로 만드는 변화는?|Several similar brands enter the market|The brand becomes a daily habit|All rival brands leave the market|The time period being studied becomes shorter|비슷한 대체재가 많을수록 쉽게 갈아타요.
e3|A museum has PED of −1 at its current ticket price. What is true of its ticket revenue?|박물관 입장권의 PED가 지금 가격에서 −1이에요. 표 판매 수입은 어떤 상태일까요?|It is at its maximum|It is zero|A price rise would increase it|A price cut would increase it|PED가 −1인 점에서 총수입이 가장 커요.
e18|During a recession, sales of second-hand clothes rise while incomes fall. What does this suggest about their YED?|불황으로 소득이 줄었는데 중고 옷은 더 팔려요. YED는 어떨까요?|It is negative|It is positive and above 1|It is exactly 1|It is infinite|소득과 반대로 움직이면 열등재이고 YED는 음수예요.
e18|When the price of tea rises, sales of coffee rise. What is the sign of the XED, and what are the goods?|차 가격이 오르자 커피가 더 팔렸어요. XED 부호와 두 재화의 관계는?|Positive; substitutes|Negative; substitutes|Positive; complements|Negative; complements|한쪽이 비싸질 때 다른 쪽이 더 팔리면 양수이고 대체재예요.
e18|Fresh strawberries cannot be stored, and the harvest is already picked. What is supply like today?|딸기는 저장할 수 없고 이미 다 땄어요. 오늘의 공급은 어떨까요?|Very price inelastic|Perfectly price elastic|Income elastic|Unit elastic at every price|가격이 올라도 오늘 당장 더 내놓을 수 없어요.
e4|A beekeeper's bees pollinate a neighbour's fruit trees for free. What type of effect is this?|양봉가의 벌이 이웃의 과일나무를 공짜로 수분시켜요. 어떤 효과일까요?|A positive production externality|A negative consumption externality|A private benefit only|A public good|생산하다가 거래 밖의 사람에게 이익을 준 것이에요.
e4|A factory ignores the cost of the smoke it produces. Compared with the social optimum, its output is ___.|공장이 매연의 비용을 무시해요. 사회적 최적과 비교하면 생산량은?|too high|too low|exactly right|zero|외부비용을 셈에 넣지 않아서 너무 많이 만들어요.
e4|Fewer people get a flu vaccination than is best for society. What explains this?|독감 예방접종이 사회에 좋은 수준보다 적어요. 까닭은 무엇일까요?|People ignore the benefit to others|Private cost is always zero|Social benefit is below private benefit|Vaccination has a negative externality|다른 사람이 얻는 이익을 생각하지 않아서 덜 맞아요.
e19|A village fireworks show can be watched from every garden, so few people buy tickets. What is the problem?|마을 불꽃놀이를 집 마당에서도 볼 수 있어서 표를 사는 사람이 적어요. 어떤 문제일까요?|The free-rider problem|Diminishing returns|A price ceiling|Moral hazard in insurance|돈을 안 내도 막을 수 없으니 무임승차가 생겨요.
e19|A used-car seller knows about engine damage but the buyer does not. What type of market failure is this?|중고차 판매자는 엔진 고장을 알지만 구매자는 몰라요. 어떤 시장 실패일까요?|Asymmetric information|A public good|A positive externality|Excess capacity|한쪽만 더 많이 아는 정보 비대칭이에요.
e19|After buying phone insurance, some owners stop using a case. What is this called?|휴대폰 보험을 든 뒤 케이스를 안 쓰는 사람이 생겼어요. 이것을 무엇이라고 할까요?|Moral hazard|Adverse selection|Non-rivalry|Price discrimination|손해를 남이 책임지니 덜 조심하는 도덕적 해이예요.
e5|A tax is placed on a good with very price inelastic demand. Who pays most of the tax?|수요가 아주 비탄력적인 재화에 세금을 매겼어요. 세금을 주로 누가 부담할까요?|Consumers|Producers|The government|Foreign firms only|가격이 올라도 계속 사니까 소비자에게 많이 넘어가요.
e5|A government wants a tax on sugary drinks to cut consumption a lot. When will it work best?|설탕 음료 소비를 크게 줄이려고 세금을 매겨요. 언제 효과가 클까요?|When demand is price elastic|When demand is price inelastic|When supply is zero|When the drinks have no substitutes|가격에 민감해야 소비가 많이 줄어요.
e5|A subsidy is given to makers of electric bicycles. Which curve moves, and how?|전기 자전거 제조사에 보조금을 줬어요. 어느 곡선이 어떻게 움직일까요?|Supply shifts right|Supply shifts left|Demand shifts left|Both curves stay where they are|생산 비용이 줄어든 것과 같아서 공급이 늘어요.
e20|Rent is capped below equilibrium. Five years later, what is the most likely result?|집세를 균형보다 낮게 묶었어요. 5년 뒤 가장 그럴듯한 결과는?|A larger shortage, as landlords supply fewer homes|A growing surplus of empty homes|No effect at all on the quantity supplied|Demand for homes falls to zero|시간이 지나면 공급이 더 줄어서 부족이 커져요.
e20|A minimum price for wheat is set above equilibrium. What must the government do to keep it there?|밀의 최저가격을 균형보다 높게 정했어요. 유지하려면 정부가 무엇을 해야 할까요?|Buy the unsold wheat|Sell wheat from its stores|Ban farmers from growing wheat|Cut the price each month|남는 밀을 사 줘야 가격이 유지돼요.
e20|A city sells a fixed number of pollution permits that firms can trade. Which firms will sell their permits?|도시가 거래할 수 있는 오염 허가증을 정해진 수만큼 팔았어요. 어떤 기업이 허가증을 팔까요?|Firms that can cut pollution cheaply|Firms with the highest clean-up costs|Firms that want to pollute more|Firms with no permits|싸게 줄일 수 있으면 줄이고 남는 허가증을 파는 편이 이익이에요.
e6|A bakery adds a fourth worker to the same small kitchen, and total output rises by less than before. What is this?|같은 작은 주방에 네 번째 직원을 넣었더니 생산이 전보다 덜 늘었어요. 무엇일까요?|Diminishing marginal returns|Diseconomies of scale|Increasing returns to scale|A fall in total product|고정된 주방에 사람만 더 넣어서 생기는 단기 현상이에요.
e6|A firm doubles all its inputs and output more than doubles. What happens to long-run average cost?|모든 투입을 두 배로 늘렸더니 생산이 두 배보다 더 늘었어요. 장기 평균비용은?|It falls|It rises|It stays the same|It equals fixed cost|규모에 대한 수익 체증이라 평균비용이 내려가요.
e6|A firm finds that MR is £8 and MC is £5 at its current output. What should it do to raise profit?|현재 생산량에서 MR은 £8, MC는 £5예요. 이윤을 늘리려면?|Increase output|Reduce output|Keep output the same|Shut down at once|하나 더 팔면 £3이 남으니 더 만들어야 해요.
e7|In a perfectly competitive market, firms earn supernormal profit this year. What happens in the long run?|완전경쟁시장의 기업들이 올해 초과이윤을 얻었어요. 장기에는?|New firms enter and price falls|Firms leave and price rises|Each firm raises its own price|Demand becomes zero|들어오는 기업이 생겨서 공급이 늘고 가격이 내려요.
e7|A wheat farmer tries to charge 5% more than the market price. What is the likely result?|밀 농부가 시장가격보다 5% 비싸게 팔려고 해요. 결과는?|The farmer sells nothing|The farmer earns 5% more|Other farmers must copy the price|The market price rises by 5%|똑같은 밀을 파는 사람이 많아서 아무도 사지 않아요.
e7|A competitive firm's price covers AVC but not AC. What should it do in the short run?|가격이 AVC보다 높지만 AC보다는 낮아요. 단기에는 어떻게 해야 할까요?|Keep producing, because part of fixed cost is covered|Shut down immediately|Raise its price above AC|Double its fixed cost|멈추면 고정비를 전부 잃으니 계속하는 편이 손실이 적어요.
e8|A cinema charges students less than adults for the same film. What must be true for this to raise profit?|영화관이 같은 영화에 학생 요금을 더 싸게 받아요. 이윤이 늘려면 무엇이 필요할까요?|The groups have different price elasticities|Students can resell their tickets to adults|The cinema has no market power|Both groups have the same PED|탄력성이 다르고 되팔 수 없어야 나눠 받는 효과가 있어요.
e8|One company owns the only water pipes in a region, and a second network would waste resources. What is this?|한 회사가 지역의 유일한 수도관을 가졌고 두 번째 망은 낭비예요. 무엇일까요?|A natural monopoly|A cartel|Perfect competition|Monopolistic competition|한 기업이 맡을 때 평균비용이 가장 낮은 자연독점이에요.
e8|A monopolist lowers output below the competitive level. What does society lose?|독점기업이 경쟁시장보다 적게 생산해요. 사회는 무엇을 잃을까요?|Deadweight welfare|Fixed cost|Normal profit|All consumer surplus|이루어지지 않은 거래만큼 후생이 사라져요.
e27|Many cafés on one street sell slightly different drinks and entry is easy. What profit do they earn in the long run?|거리에 조금씩 다른 음료를 파는 카페가 많고 진입이 쉬워요. 장기 이윤은?|Normal profit|Large supernormal profit|Permanent losses|Monopoly profit protected by patents|진입이 쉬워서 장기에는 정상 이윤만 남아요.
e27|Only one airline flies a route, but a rival could start tomorrow with rented planes. Why might the airline keep fares low?|한 항공사만 운항하지만 경쟁사가 빌린 비행기로 내일이라도 시작할 수 있어요. 왜 요금을 낮게 둘까요?|To avoid hit-and-run entry|Because it is a price taker|Because demand is zero|To increase its sunk costs|이윤이 보이면 들어왔다 나갈 수 있어서 가격을 낮춰요.
e27|Which fact would make a market less contestable?|시장의 경합성을 낮추는 사실은?|High sunk costs|Free access to technology|No brand loyalty|Low entry costs|돌려받지 못할 비용이 크면 들어오기 어려워요.
e21|Two petrol stations keep the same price for a year, each afraid of starting a price war. What does this show?|두 주유소가 가격 전쟁이 두려워 1년째 같은 가격을 지켜요. 무엇을 보여 줄까요?|Interdependence|Perfect competition|A natural monopoly|Diseconomies of scale|상대의 반응을 생각하며 결정하는 상호의존성이에요.
e21|Three cement firms secretly agree to limit output. Why might one of them cheat?|시멘트 회사 셋이 몰래 생산을 줄이기로 했어요. 왜 한 곳이 어길까요?|It can sell more at the high price|Cheating lowers its own sales|The agreement sets price at marginal cost|It has no costs|다른 회사가 지킬 때 혼자 더 팔면 이익이 커요.
e21|In a kinked demand curve model, why is a price rise risky for a firm?|굴절수요곡선 모형에서 가격 인상이 왜 위험할까요?|Rivals do not follow, so many customers leave|Rivals follow at once, so sales do not change|Its costs fall automatically|Demand is perfectly inelastic above the kink|혼자만 비싸져서 손님을 많이 잃어요.
e17|A student writes, "Inflation is a sustained rise in the general price level." Which skill is this?|학생이 인플레이션의 뜻을 정확히 썼어요. 어떤 능력일까요?|Knowledge|Evaluation|Application|Analysis|용어의 뜻을 아는 것은 지식 점수예요.
e17|Which sentence is evaluation?|다음 중 평가에 해당하는 문장은?|The policy is likely to work only if demand is elastic.|A subsidy is a payment to producers.|The price rose from £2 to £3.|A tax shifts supply to the left.|언제 맞고 언제 틀린지 조건을 달아 판단했어요.
e17|A case says that bus fares rose 8% and journeys fell 12%. What is the best way to apply this evidence?|버스 요금이 8% 오르고 이용이 12% 줄었다는 사례가 있어요. 가장 좋은 활용은?|Use it to show that demand is elastic|Copy the sentence without comment|Ignore the numbers|Say that all fares should be free|−12 ÷ 8 = −1.5라는 뜻을 끌어내야 적용이에요.
e9|House prices jump and families feel richer, so they spend more. What happens to AD?|집값이 뛰어 가계가 부유해졌다고 느끼고 더 써요. AD는?|It shifts right|It shifts left|There is a movement along it only|It becomes vertical|소비가 늘어 물가가 같아도 총수요가 커져요.
e9|Energy costs double in an economy. What is the likely short-run result?|에너지 비용이 두 배가 됐어요. 단기에 어떤 결과가 생길까요?|Higher prices and lower real output|Lower prices and higher real output|Higher prices and higher real output|No change in prices|SRAS가 왼쪽으로 가서 물가는 오르고 생산은 줄어요.
e9|An economy is already at full capacity when the government raises spending. In the long run, what mainly rises?|이미 완전가동 중인데 정부가 지출을 늘렸어요. 장기에 주로 오르는 것은?|The price level|Real output|Productive capacity|The natural resources available|더 만들 능력이 없어서 물가만 올라요.
e10|Households in country A save much more of each extra pound than those in country B. Where is the multiplier larger?|A 나라 가계는 B 나라보다 추가 소득을 훨씬 많이 저축해요. 승수가 더 큰 곳은?|Country B|Country A|It is equal in both|It is zero in both|덜 새어 나갈수록 다음 사람의 소득이 커져요.
e10|Interest rates stay low, but firms still refuse to invest. What could explain this?|금리가 낮은데도 기업이 투자를 안 해요. 까닭은?|Low business confidence|Strong expected demand|A fall in the price of machines|New profitable technology|돈을 빌리기 쉬워도 팔릴 것 같지 않으면 투자하지 않아요.
e10|Which of these is an injection into the circular flow of income?|소득 순환에 들어오는 주입은?|Spending on exports by foreign buyers|Household saving|Income tax payments|Spending on imported cars|수출은 밖에서 돈이 들어오는 주입이에요.
e11|A coal mine closes, and its workers lack the skills needed by local software firms. What type of unemployment is this?|탄광이 문을 닫았고 광부에게는 근처 소프트웨어 회사가 원하는 기술이 없어요. 어떤 실업일까요?|Structural|Frictional|Seasonal|Voluntary|산업이 바뀌어 기술이 맞지 않는 구조적 실업이에요.
e11|A graduate leaves one job and starts another three weeks later. How is this unemployment described?|졸업생이 직장을 옮기며 3주 쉬었어요. 어떤 실업일까요?|Frictional|Cyclical|Structural|Classical|일자리를 옮기는 사이에 생기는 마찰적 실업이에요.
e11|A man stops looking for work because he thinks no job exists. How does this affect the measured unemployment rate?|한 사람이 일자리가 없다고 생각해 구직을 그만뒀어요. 실업률 통계는?|It falls, because he is no longer counted|It rises, because he has no job|It stays the same in every case|It becomes negative|구직하지 않으면 경제활동인구에서 빠져요.
e22|Workers win big pay rises, firms raise prices, and workers then ask for more pay. What is this?|임금이 오르고, 가격이 오르고, 다시 임금 인상을 요구해요. 무엇일까요?|A wage–price spiral|Deflation|A liquidity trap|A price floor|임금과 물가가 서로 밀어 올리는 악순환이에요.
e22|Inflation falls from 9% to 4%. What is happening to the price level?|인플레이션이 9%에서 4%로 내렸어요. 물가수준은?|It is still rising, but more slowly|It is falling by 5%|It is constant|It has returned to last year's level|상승 속도만 느려진 것이고 물가는 계속 올라요.
e22|Prices rise by more than borrowers and lenders expected. Who gains?|물가가 예상보다 많이 올랐어요. 이익을 보는 쪽은?|Borrowers with fixed-rate loans|Savers with fixed interest|Pensioners on fixed incomes|Lenders with fixed-rate loans|갚을 돈의 실제 가치가 줄어서 빌린 쪽이 이익이에요.
e12|A country builds faster rail links and trains more engineers. What type of growth does this support?|철도를 빠르게 하고 기술자를 길러요. 어떤 성장에 도움이 될까요?|Long-run growth, as LRAS shifts right|Short-run growth only, as SRAS shifts left|No growth, as AD falls|A fall in potential output|생산 능력 자체가 커져요.
e12|Real GDP grows by 2% and the population grows by 3%. What happens to real GDP per person?|실질 GDP가 2%, 인구가 3% 늘었어요. 1인당 실질 GDP는?|It falls|It rises|It stays the same|It doubles|사람이 더 빨리 늘어서 한 사람 몫은 줄어요.
e12|Fast growth is based on cutting down forests. Which cost of growth is this?|숲을 베어서 빠르게 성장해요. 성장의 어떤 비용일까요?|It is not sustainable|It lowers current GDP to zero|It always causes deflation|It ends all inequality|미래 세대가 쓸 자원이 줄어서 지속 가능하지 않아요.
e23|Two countries have the same GDP per head, but one has much longer life expectancy. What does this show?|1인당 GDP는 같은데 한 나라의 기대수명이 훨씬 길어요. 무엇을 보여 줄까요?|GDP alone does not measure living standards|GDP per head is always wrong|The countries have equal HDI|Health has no link to welfare|소득만으로는 건강이나 교육을 알 수 없어요.
e23|A country's Gini coefficient falls from 0.45 to 0.32. What has happened?|지니계수가 0.45에서 0.32로 내렸어요. 무슨 일이 생겼을까요?|Income has become more equal|Income has become less equal|Average income has fallen|Everyone has the same income|0에 가까울수록 평등해요.
e23|Which policy would most directly narrow the gap in disposable income?|처분가능소득 격차를 가장 직접 줄이는 정책은?|Progressive income tax with benefits for low earners|A higher flat charge paid by every household|A cut in unemployment benefits|A lower top rate of income tax|많이 버는 쪽에서 걷어 적게 버는 쪽을 도와요.
e13|The central bank raises interest rates. What is a likely effect on households with variable-rate mortgages?|중앙은행이 금리를 올렸어요. 변동금리 주택대출이 있는 가계는?|They have less money to spend|Their monthly payments fall|They save less because saving pays less|Their loans disappear|이자를 더 내야 해서 다른 소비를 줄여요.
e13|Interest rates are close to zero but spending is still weak. Which tool might the central bank use next?|금리가 0에 가까운데 소비가 약해요. 중앙은행이 다음에 쓸 만한 수단은?|Quantitative easing|A higher interest rate|A new income tax|A tariff on imports|자산을 사들여 돈을 더 푸는 양적완화예요.
e13|Higher interest rates attract foreign savings. What is the likely effect on the currency?|금리가 올라 외국 자금이 들어와요. 통화 가치는?|It appreciates|It depreciates|It is abolished|It becomes fixed|그 통화를 사려는 수요가 늘어요.
e24|In a recession, tax revenue falls and benefit spending rises without any new law. What are these called?|불황에 새 법 없이도 세금은 줄고 복지 지출은 늘어요. 무엇이라고 할까요?|Automatic stabilisers|Supply-side reforms|Discretionary cuts|Open market operations|저절로 충격을 줄이는 자동 안정화 장치예요.
e24|A sales tax takes 8% of a poor household's income but 2% of a rich household's. How is this tax described?|판매세가 가난한 집 소득의 8%, 부유한 집 소득의 2%예요. 어떤 세금일까요?|Regressive|Progressive|Proportional|Direct|소득이 적을수록 비율이 높으면 역진세예요.
e24|Government borrowing pushes up interest rates and private firms invest less. What is this?|정부 차입으로 금리가 올라 민간 투자가 줄었어요. 무엇일까요?|Crowding out|The multiplier effect|Fiscal drag|A budget surplus|정부가 민간을 밀어내는 구축효과예요.
e25|A government cuts the time needed to start a business from 40 days to 3. What type of policy is this?|창업에 걸리는 시간을 40일에서 3일로 줄였어요. 어떤 정책일까요?|A supply-side policy|A contractionary monetary policy|A price ceiling|A protectionist policy|규제를 줄여 생산 능력을 키우는 공급 측 정책이에요.
e25|A policy lowers unemployment but raises inflation. What does this show?|정책으로 실업은 줄었지만 인플레이션이 올랐어요. 무엇을 보여 줄까요?|A conflict between objectives|A perfect policy mix|A failure of measurement|A fall in aggregate demand|한 목표를 이루면 다른 목표가 나빠질 수 있어요.
e25|Why might money spent on schools today not raise productivity this year?|올해 학교에 쓴 돈이 왜 올해 생산성을 올리지 못할까요?|There is a long time lag|Education lowers human capital|Schools are never productive|Aggregate demand cannot change|배운 학생이 일할 때까지 시간이 걸려요.
e14|A country can make both cars and rice with fewer workers than its neighbour. Can both still gain from trade?|한 나라가 자동차와 쌀 모두 이웃보다 적은 인원으로 만들어요. 그래도 둘 다 무역으로 이익을 볼까요?|Yes, if their opportunity costs differ|No, because one is better at both|Only if tariffs are high|Only if their opportunity costs are the same|비교우위는 기회비용의 차이에서 나와요.
e14|A tariff is placed on imported steel. Who is most likely to lose?|수입 철강에 관세를 매겼어요. 손해 볼 가능성이 가장 큰 쪽은?|Domestic car makers that buy steel|Domestic steel producers|The government collecting the tariff|Workers in domestic steel plants|철강을 사서 쓰는 기업은 비용이 올라요.
e14|A new factory asks for protection until it learns to compete with larger foreign firms. Which argument is this?|새 공장이 큰 외국 기업과 겨룰 때까지 보호해 달라고 해요. 어떤 주장일까요?|The infant industry argument|The anti-dumping argument|The comparative advantage argument|The exchange rate argument|막 자라는 산업을 보호하자는 유치산업론이에요.
e26|The pound becomes weaker against the dollar. What happens to the price of American phones in the UK?|파운드가 달러에 대해 약해졌어요. 영국에서 미국 휴대폰의 가격은?|It rises|It falls|It does not change|It becomes zero|같은 달러 가격에 파운드를 더 내야 해요.
e26|A currency depreciates, but the trade balance worsens at first and improves later. What is this pattern called?|통화 가치가 내린 뒤 무역수지가 먼저 나빠졌다가 좋아져요. 이 모양은?|The J-curve effect|The Laffer curve|The Phillips curve|The Lorenz curve|처음에는 수량이 늦게 반응해서 J 모양이 돼요.
e26|Many foreign tourists visit a country this summer. Which side of its current account improves?|올여름 외국 관광객이 많이 왔어요. 경상수지의 어느 쪽이 좋아질까요?|Exports of services|Imports of goods|Imports of services|The capital used by firms abroad|관광객이 쓴 돈은 서비스 수출이에요.
e16|A phone maker buys screens from only one country, and a port there closes. What risk does this show?|휴대폰 회사가 한 나라에서만 화면을 사는데 그 항구가 닫혔어요. 어떤 위험일까요?|Supply chain dependence|Inflation targeting|Excess competition at home|Falling fixed costs|한 곳에만 기대면 그곳의 충격이 바로 와요.
e16|A government taxes each tonne of carbon. How might a steel firm respond in the long run?|정부가 탄소 1톤마다 세금을 매겨요. 철강 회사는 장기에 어떻게 할까요?|Invest in cleaner production|Increase emissions to gain revenue|Stop measuring its emissions|Move along its demand curve only|덜 내보내면 세금이 줄어서 깨끗한 기술에 투자할 까닭이 생겨요.
e16|A population is ageing quickly. What is the most likely pressure on the government budget?|인구가 빠르게 늙고 있어요. 정부 예산에 생길 압력은?|Higher spending on pensions and health|Lower spending on health care|Higher income tax receipts per child|No need for public services|은퇴자는 늘고 일하는 사람의 비율은 줄어요.
b11|A company buys flour for £0.40 and sells the finished loaf for £1.90. What does the £1.50 difference show?|밀가루를 £0.40에 사서 빵을 £1.90에 팔아요. 차이 £1.50은 무엇일까요?|Value added|Net profit|Market share|Working capital|재료에 더해진 가치예요. 여기서 임금과 임대료를 또 내야 해요.
b11|A robot factory has high sales but only 40 staff. Which measure would make it look small?|로봇 공장이 매출은 크지만 직원은 40명이에요. 작아 보이게 하는 척도는?|Number of employees|Annual revenue|Market share|Capital employed|사람이 적은 기업은 직원 수로 재면 작아 보여요.
b12|A sole trader's shop fails with debts of £30,000. What may happen to her house?|개인 사업자의 가게가 빚 £30,000을 남기고 망했어요. 집은 어떻게 될 수 있을까요?|It may be sold to pay the debts|It is always protected by limited liability|It belongs to the shareholders|It must be given to employees|무한책임이라 개인 재산으로도 갚아야 해요.
b12|A family firm wants to raise £50 million from the public. Which structure allows this?|가족 회사가 일반 대중에게서 £5천만을 모으려고 해요. 어떤 형태여야 할까요?|A public limited company|A sole trader|An ordinary partnership|A private limited company|주식을 일반에 팔 수 있는 것은 plc예요.
b13|A new café aims only to pay its bills for the first year. What is its main objective?|새 카페의 첫해 목표는 비용을 감당하는 것뿐이에요. 주된 목표는?|Survival|Market leadership|Profit maximisation|Diversification|새 기업은 먼저 살아남는 것이 목표예요.
b13|A charity shop wants to open more branches to fund clean water projects. Which objective comes first?|자선 가게가 깨끗한 물 사업을 도우려고 지점을 늘려요. 먼저인 목표는?|A social objective|Maximum dividends|A higher share price|Avoiding all costs|돈은 수단이고 사회적 목적이 먼저예요.
b14|A bakery has loyal customers, but a law will soon limit sugar in food. Where does the law go in a SWOT?|빵집에 단골이 많지만 곧 설탕 제한법이 생겨요. SWOT에서 법은 어디일까요?|Threat|Strength|Weakness|Opportunity|밖에서 오고 불리하니 위협이에요.
b14|An ageing population buys more home-delivered meals. Which PESTEL factor is this?|인구가 늙어 배달 음식을 더 사요. PESTEL의 어느 요인일까요?|Social|Legal|Political|Technological|인구 구조의 변화는 사회적 요인이에요.
b15|A mine creates jobs but pollutes the river. Which two stakeholder groups are most clearly in conflict?|광산이 일자리를 만들지만 강을 더럽혀요. 가장 분명히 부딪치는 두 집단은?|Employees and local residents|Shareholders and managers|Customers and suppliers|Lenders and tax officers|직원은 일자리를, 주민은 깨끗한 환경을 원해요.
b15|A clothing brand pays suppliers more so that workers earn a living wage. What is one likely business benefit?|옷 회사가 노동자의 생활임금을 위해 공급업체에 더 줘요. 사업에 좋은 점은?|A stronger reputation with ethical buyers|Lower material costs at once|No need for quality checks|A guaranteed monopoly|윤리적 소비자의 신뢰를 얻을 수 있어요.
b16|A firm designs a product first and then looks for people who might buy it. What is this approach?|제품을 먼저 만들고 나서 살 사람을 찾아요. 어떤 방식일까요?|Product orientation|Market orientation|Niche research|Relationship marketing|고객보다 제품에서 출발하는 제품 지향이에요.
b16|On a positioning map of price and quality, no brand offers high quality at a medium price. What is this space?|가격과 품질 지도에서 품질은 높고 가격은 중간인 상표가 없어요. 이 빈 곳은?|A possible market gap|A cash cow|A break-even point|A sales forecast|비어 있어도 살 사람이 있는지 더 확인해야 해요.
b17|A gym offers cheap morning membership to retired people. Which segmentation is mainly used?|체육관이 은퇴자에게 싼 아침 회원권을 팔아요. 주로 어떤 세분화일까요?|Demographic|Geographic|Random|Psychographic only|나이와 생애 단계는 인구통계 기준이에요.
b17|A café asks 12 friends of the owner whether they like the menu. What is the main weakness of this research?|카페가 주인의 친구 12명에게 메뉴가 좋은지 물었어요. 가장 큰 약점은?|The sample is small and biased|It is secondary research|It uses too many people|It measures market share|친구는 솔직하지 않을 수 있고 수도 적어요.
b18|Sales of a games console are still high but have stopped growing, and rivals cut prices. Which life-cycle stage is this?|게임기 판매가 높지만 더 늘지 않고 경쟁사가 가격을 내려요. 어느 단계일까요?|Maturity|Introduction|Growth|Development|판매가 높고 평평하면 성숙기예요.
b18|A product has a small share of a fast-growing market. What is it in the Boston Matrix?|빠르게 크는 시장에서 점유율이 낮은 제품이에요. BCG에서는?|A question mark|A cash cow|A dog|A star|키울지 그만둘지 정해야 하는 물음표예요.
b19|A new phone is launched at a very high price, which falls six months later. Which pricing strategy is this?|새 휴대폰을 아주 비싸게 냈다가 여섯 달 뒤 내려요. 어떤 가격 전략일까요?|Price skimming|Penetration pricing|Cost-plus pricing|Loss leading|먼저 비싸게 살 사람에게서 이익을 얻는 스키밍이에요.
b19|A supermarket sells milk below cost to bring shoppers in. What is this called?|슈퍼마켓이 손님을 부르려고 우유를 원가보다 싸게 팔아요. 무엇일까요?|A loss leader|Price skimming|Premium pricing|Dynamic pricing|온 김에 다른 물건도 사게 하는 미끼 상품이에요.
b20|A watch maker allows only a few luxury shops to sell its products. Why?|시계 회사가 고급 매장 몇 곳에서만 팔게 해요. 왜일까요?|To protect an exclusive image|To reach every possible buyer|To lower quality|To avoid all retail margins|아무 데서나 팔면 고급스러움이 줄어요.
b20|A farm starts selling vegetable boxes from its own website. What is the main gain compared with selling to a supermarket?|농장이 자기 웹사이트에서 채소 상자를 팔아요. 슈퍼마켓에 팔 때보다 좋은 점은?|It keeps more of the final price|It has no delivery work|It loses contact with buyers|It needs no promotion|중간 단계가 줄어 남는 몫이 커져요.
b21|A factory's rent is £4,000 a month whether it makes 10 or 10,000 toys. What type of cost is this?|장난감을 10개 만들든 10,000개 만들든 월세가 £4,000이에요. 어떤 비용일까요?|A fixed cost|A variable cost|A marginal cost|A direct material cost|생산량이 변해도 그대로인 고정비예요.
b21|A profitable firm needs cash for two weeks until a customer pays. Which source of finance fits best?|이익이 나는 회사가 고객이 돈을 낼 때까지 2주만 현금이 필요해요. 알맞은 자금은?|An overdraft|A 20-year mortgage|A share issue|Venture capital|짧은 기간에는 마이너스 통장 같은 당좌대월이 맞아요.
b5|A café's rent rises but its prices and unit costs do not change. What happens to its break-even output?|카페 임대료만 올랐어요. 손익분기 판매량은?|It rises|It falls|It stays the same|It becomes zero|갚아야 할 고정비가 커져서 더 팔아야 해요.
b5|A firm sells 900 units and breaks even at 850. What does this suggest?|900개를 팔고 손익분기점은 850개예요. 무엇을 뜻할까요?|A small fall in sales could cause a loss|It is certain to make a loss now|It has no fixed costs|Its margin of safety is 850 units|안전한계가 50개뿐이라 조금만 줄어도 손해예요.
b22|A shop's gross margin is steady but its operating margin is falling. What is the likely cause?|총이익률은 그대로인데 영업이익률이 떨어져요. 까닭은?|Overheads such as rent are rising|The cost of goods sold is rising|Selling prices have been cut|Inventory has been sold|매출원가가 아니라 임대료 같은 간접비가 늘었어요.
b22|A firm has a current ratio of 0.6. What should worry its managers most?|유동비율이 0.6이에요. 무엇이 가장 걱정일까요?|It may struggle to pay short-term debts|It holds too much cash|Its shareholders own too much|Its sales are too high|유동부채가 유동자산보다 많아요.
b6|A toy maker earns most of its cash in December but buys materials in August. What should it prepare?|장난감 회사가 현금은 12월에 벌고 재료는 8월에 사요. 무엇을 준비해야 할까요?|A cash flow forecast|A new mission statement|A positioning map|An organisation chart|언제 현금이 모자랄지 미리 봐야 해요.
b6|Sales are rising fast, but customers pay after 90 days. What problem may occur?|판매가 빨리 느는데 고객이 90일 뒤에 돈을 내요. 어떤 문제가 생길 수 있을까요?|The firm runs out of cash despite making a profit|The firm has too little inventory to value|Fixed costs disappear|Revenue is not recorded at all|이익이 나도 현금이 늦게 들어오면 멈출 수 있어요.
b35|Which sentence is the best example of reflection?|성찰을 가장 잘 보여 주는 문장은?|I spoke too fast, so next time I will practise with a timer.|We had a meeting on Tuesday.|Our group had five members.|The presentation lasted ten minutes.|무엇이 문제였고 다음에 어떻게 할지까지 썼어요.
b35|A journal entry says, "The task went badly." What would improve it most?|일지에 "과제가 잘 안 됐다"라고만 썼어요. 무엇을 더하면 좋을까요?|Explaining why, with an example and a next step|Adding more adjectives|Listing every member's name|Removing the word "badly"|까닭과 예, 다음 행동이 있어야 깊은 성찰이에요.
b24|A firm removes two layers of managers. What happens to the span of control of those who remain?|관리자 두 층을 없앴어요. 남은 관리자의 통제 범위는?|It becomes wider|It becomes narrower|It does not exist|It becomes the chain of command|한 사람이 맡는 직원이 늘어요.
b24|An engineer reports to both a project manager and the head of engineering. Which structure is this?|엔지니어가 프로젝트 관리자와 기술 부서장 모두에게 보고해요. 어떤 구조일까요?|A matrix structure|A flat family structure|A centralised structure|An entrepreneurial structure|상사가 둘인 매트릭스 구조예요.
b25|In one company, all decisions wait for the founder's approval. Which of Handy's cultures is this closest to?|모든 결정이 창업자의 허락을 기다려요. Handy의 어떤 문화일까요?|Power culture|Task culture|Person culture|Role culture|가운데 한 사람에게 힘이 모인 권력 문화예요.
b25|Two merged firms keep arguing because one values speed and the other values careful rules. What is this?|합병한 두 회사가 하나는 속도, 하나는 규칙을 중시해서 계속 다퉈요. 무엇일까요?|A culture clash|A price war|A skills surplus|A liquidity problem|서로 다른 조직문화가 부딪친 것이에요.
b26|Before introducing new software, managers show staff the errors caused by the old system. Which Lewin stage is this?|새 소프트웨어 전에 옛 시스템의 오류를 직원에게 보여 줘요. Lewin의 어느 단계일까요?|Unfreeze|Change|Refreeze|Evaluate|왜 바꿔야 하는지 느끼게 하는 해빙 단계예요.
b26|Staff fear that robots will take their jobs. Which action deals with this most directly?|직원들이 로봇 때문에 일자리를 잃을까 걱정해요. 가장 직접적인 대처는?|Explain the plan and offer retraining|Hide the plan until launch day|Buy the robots more quickly|Ask staff not to discuss it|두려움의 까닭을 말하고 새 일을 배울 기회를 줘요.
b4|A hospital kitchen makes the same meal for 400 patients, then switches to another meal. Which production method is this?|병원 주방이 400명분의 같은 음식을 만들고 다른 음식으로 바꿔요. 어떤 생산 방식일까요?|Batch production|Job production|Flow production|Mass customisation|한 묶음을 끝내고 다음 묶음으로 가요.
b4|A factory runs at 98% of capacity all year. What is a likely problem?|공장이 1년 내내 98%로 돌아가요. 어떤 문제가 생기기 쉬울까요?|There is little time for repairs|Fixed cost per unit is very high|Too many machines are idle|There is no demand|여유가 없어서 정비나 급한 주문이 어려워요.
b27|Every worker can stop the production line when they see a fault. Which idea does this reflect?|문제를 보면 누구나 생산 라인을 멈출 수 있어요. 어떤 생각일까요?|Total quality management|Inspection by managers only|Price skimming|Centralisation|품질을 모두가 책임지는 TQM이에요.
b27|Half-finished parts wait for days between two machines. Which kind of waste is this?|반쯤 만든 부품이 기계 사이에서 며칠 기다려요. 어떤 낭비일까요?|Waiting|Over-processing|Value added|Kaizen|아무 가치도 더하지 않는 대기 시간이에요.
b28|A car maker keeps almost no stock and a supplier's lorry is delayed. What happens?|자동차 회사가 재고를 거의 안 두는데 납품 트럭이 늦었어요. 어떻게 될까요?|Production may stop|Storage costs rise sharply|Buffer stock increases|Quality improves at once|JIT는 재고 비용이 적지만 지연에 약해요.
b28|A shop orders very large amounts to get a discount. What is the main disadvantage?|할인을 받으려고 아주 많이 주문해요. 가장 큰 단점은?|More cash is tied up in inventory|Unit cost rises|It runs out of stock sooner|Suppliers earn nothing|창고 비용이 늘고 현금이 물건에 묶여요.
b29|A firm fills a manager's job with someone from its own sales team. What is one advantage?|영업팀 직원을 관리자로 뽑았어요. 장점은?|The person already knows the business|It always brings new ideas from outside|It leaves no vacancy anywhere|It removes the need for training|내부 채용은 적응이 빠르지만 새 생각은 적을 수 있어요.
b29|Labour turnover jumps from 8% to 30% in a year. What should HR check first?|이직률이 1년 새 8%에서 30%로 뛰었어요. 인사팀이 먼저 볼 것은?|Why people are leaving|How to raise product prices|The colour of the logo|The current ratio|퇴사 면담 등으로 까닭을 알아야 고칠 수 있어요.
b7|Staff have good pay and safe conditions but find the work boring. What would Herzberg suggest?|급여와 환경은 좋은데 일이 지루해요. Herzberg라면?|Job enrichment|A cleaner canteen|A stricter supervisor|More rules|위생 요인은 됐으니 일 자체를 보람 있게 바꿔야 해요.
b7|A factory pays £2 for every shirt sewn. Which theorist's ideas does this match?|셔츠 한 장마다 £2를 줘요. 누구의 생각과 맞을까요?|Taylor|Mayo|Maslow|McGregor's Theory Y|일한 만큼 돈을 주면 열심히 한다는 테일러예요.
b30|A fire breaks out and the manager gives short, firm orders. Which leadership style fits this moment?|불이 나서 관리자가 짧고 단호하게 지시해요. 이 순간에 맞는 리더십은?|Autocratic|Laissez-faire|Democratic|Delegative|급할 때는 빠른 결정이 필요해요.
b30|A manager believes workers dislike work and must be watched. What is this belief?|관리자가 직원은 일을 싫어하니 감시해야 한다고 믿어요. 어떤 생각일까요?|Theory X|Theory Y|Self-actualisation|Emotional intelligence|McGregor의 X이론이에요.
b33|A firm finds a faster way to pack the same product. What kind of innovation is this?|같은 제품을 더 빨리 포장하는 방법을 찾았어요. 어떤 혁신일까요?|Process innovation|Product innovation|Market segmentation|Franchising|무엇을 만드는지가 아니라 어떻게 만드는지가 바뀌었어요.
b33|An inventor wants to stop rivals from copying a new pump for some years. What should she apply for?|발명가가 새 펌프를 한동안 못 베끼게 하고 싶어요. 무엇을 신청해야 할까요?|A patent|A trademark|A dividend|A franchise|발명을 보호하는 것은 특허예요. 상표는 이름과 로고를 보호해요.
b32|A restaurant chain adds local dishes to its menu in each country. What is this called?|식당 체인이 나라마다 지역 음식을 메뉴에 넣어요. 무엇이라고 할까요?|Localisation|Standardisation|Dumping|Outsourcing|현지 입맛에 맞춰 바꾸는 현지화예요.
b32|A firm wants to enter a new country with a local partner and share the risk. Which method fits?|현지 회사와 함께 위험을 나누며 들어가려고 해요. 알맞은 방법은?|A joint venture|Direct exporting only|A wholly owned subsidiary|A price promotion|두 회사가 자본과 지식을 함께 내는 합작이에요.
b8|A pen company starts selling its usual pens in Brazil for the first time. Which Ansoff strategy is this?|펜 회사가 늘 팔던 펜을 처음으로 브라질에서 팔아요. Ansoff의 어떤 전략일까요?|Market development|Product development|Market penetration|Diversification|제품은 그대로이고 시장이 새로워요.
b8|A chocolate maker buys a cocoa farm. What type of growth is this?|초콜릿 회사가 카카오 농장을 샀어요. 어떤 성장일까요?|Backward vertical integration|Forward vertical integration|Horizontal integration|Organic growth|재료를 만드는 앞 단계로 간 후방 통합이에요.
b34|A question worth 12 marks asks you to "evaluate". What must your answer include?|12점짜리 문제가 evaluate라고 해요. 무엇이 꼭 있어야 할까요?|A supported judgement|Only definitions|Only calculations|A list of facts without links|양쪽을 견준 뒤 근거 있는 판단을 내려야 해요.
b34|A case gives a firm's sales for three years. What is the best use of this data?|사례에 3년 매출이 있어요. 가장 좋은 활용은?|Calculate the trend and explain what it means|Copy all the numbers|Leave it out to save time|Write that sales are important|계산하고 그 뜻을 답과 이어야 적용 점수를 받아요.`;
  const CHAIN24 = `e2|A frost destroys coffee plants > The supply of coffee falls > The price of coffee rises > Some drinkers switch to tea|공급이 줄어 가격이 오르고, 그다음에 소비자가 대체재로 옮겨요.
e2|Incomes rise > Demand for restaurant meals increases > A shortage appears at the old price > Restaurants raise their prices|수요가 늘면 먼저 모자라고, 그래서 가격이 올라요.
e4|A firm pollutes a river > The government taxes each unit of output > The firm's costs rise > The firm produces less|세금이 비용을 올려서 생산이 줄어요.
e5|A subsidy is paid to bus firms > Their costs fall > Fares are cut > More people travel by bus|보조금이 비용을 낮추고, 요금이 내려 이용이 늘어요.
e20|Rent is capped below equilibrium > Landlords earn less > Some homes are sold instead of rented > The shortage of rented homes grows|수익이 줄어야 집주인이 시장을 떠나고 부족이 커져요.
e7|Firms earn supernormal profit > New firms enter the market > Market supply increases > Price falls until only normal profit remains|이윤이 신호가 되어 진입이 생기고 가격이 내려요.
e6|A firm grows larger > It buys materials in bulk > Its unit cost of materials falls > Its long-run average cost falls|대량 구매가 단위 비용을 낮추는 규모의 경제예요.
e21|One airline cuts its fares > Its rivals lose passengers > The rivals cut their fares too > Profits fall for all the airlines|상대가 따라 내리면서 모두 이윤이 줄어요.
e9|Consumer confidence falls > Households spend less > Aggregate demand shifts left > Real output falls|자신감이 소비를, 소비가 AD를 움직여요.
e10|The government builds a new railway > Construction workers earn more > They spend more in local shops > Shop owners' incomes rise|한 사람의 지출이 다음 사람의 소득이 되는 승수 과정이에요.
e13|The central bank raises interest rates > Loans become more expensive > Households and firms borrow less > Aggregate demand grows more slowly|금리가 차입을 줄이고, 그 결과 AD가 약해져요.
e13|The central bank cuts interest rates > Foreign savers move money abroad > The currency depreciates > Exports become cheaper for foreign buyers|금리가 내리면 자금이 나가고 환율을 거쳐 수출에 영향이 가요.
e22|Oil prices rise > Transport costs increase > Shops raise their prices > Workers ask for higher wages|비용이 먼저 오르고 물가와 임금이 뒤따라요.
e12|A country invests in training > Workers gain skills > Labour productivity rises > Potential output increases|교육이 생산성을 거쳐 잠재 산출량을 키워요.
e24|The economy enters a recession > Incomes and profits fall > Tax receipts drop > The budget deficit widens|소득이 줄어야 세수가 줄고 적자가 커져요.
e11|Demand for a firm's goods falls > The firm cuts production > It needs fewer workers > Unemployment rises|노동 수요는 물건 수요에서 나오는 파생수요예요.
e14|A tariff is placed on imported shoes > Imported shoes cost more in shops > Buyers switch to home-made shoes > Domestic shoe firms hire more workers|가격이 바뀌고 나서 소비자와 기업이 움직여요.
e26|A currency appreciates > Imports become cheaper > People buy more foreign goods > The current account tends to worsen|수입이 싸져서 늘고 경상수지가 나빠지기 쉬워요.
b17|Set the research objective > Choose a sample > Collect the data > Analyse the results|무엇을 알고 싶은지가 먼저 정해져야 해요.
b18|Sales grow slowly after the launch > Sales rise quickly as more people hear of it > Sales level off as rivals copy it > Sales fall as new products replace it|도입, 성장, 성숙, 쇠퇴 순서예요.
b19|A firm launches at a low price > Many customers try the product > The firm gains market share > It gradually raises the price|침투 가격은 점유율을 얻은 뒤 가격을 올려요.
b6|A firm forecasts its cash flow > It sees a shortage in June > It arranges an overdraft in May > It pays its suppliers on time|미리 예측해야 모자라기 전에 준비할 수 있어요.
b5|Fixed costs rise > Each unit still gives the same contribution > More units are needed to cover fixed costs > The margin of safety shrinks|기여이익이 같으니 손익분기점이 올라가고 여유가 줄어요.
b26|Managers explain why change is needed > Staff are trained in the new system > The new system replaces the old one > New habits become normal practice|해빙, 변화, 재동결의 흐름이에요.
b27|A team records every fault > It finds the most common cause > It changes the process > The number of faults falls|원인을 찾은 뒤 고치고 결과를 확인해요.
b28|Stock falls to the reorder level > A new order is placed > Stock keeps falling during the lead time > The delivery arrives|주문한 뒤에도 배달 전까지 재고가 줄어요.
b29|A vacancy is identified > A job description is written > Candidates are interviewed > The new employee has induction training|무슨 일인지 정한 뒤 뽑고, 뽑은 뒤 적응을 도와요.
b7|A firm lets staff make more decisions > Staff feel trusted > Motivation rises > Productivity improves|권한이 신뢰와 동기를 거쳐 생산성으로 이어져요.
b8|A firm sees that its home market is full > It studies foreign markets > It chooses one country to enter > It sells its existing products there|포화를 깨닫고 조사한 뒤 시장을 골라요.
b33|An entrepreneur spots a problem > A prototype is built > The prototype is tested with users > The product is launched|문제, 시제품, 시험, 출시 순서예요.
b16|A firm studies its customers > It chooses a target segment > It positions its brand for that segment > It designs a suitable marketing mix|세분화, 표적, 포지셔닝 뒤에 믹스를 짜요.
b24|A small firm grows quickly > The owner cannot supervise everyone > Managers are appointed > The chain of command becomes longer|혼자 다 볼 수 없어서 관리 단계가 생겨요.`;
  const R = roll18, P = pick18, sup = n => `<sup>${n}</sup>`, neg = n => String(n).replace('-', '−'), r2 = (n, d = 2) => +(+n).toFixed(d), gbp = n => '£' + n.toLocaleString('en-GB');
  const put = (id, k, f) => { if (!BY[id] || GEN[k]) return; GEN[k] = () => { const g = f(); g.ko = nJ(g.ko); g.how = nJ(g.how); return g; }; BY[id].gen = [...new Set([...(BY[id].gen || []), k])]; };
  const mcq = (q, ko, right, wrong, how) => ({ q, ko, how, opts: mix([{ t: right, r: true }, ...wrong.map(t => ({ t, r: false }))]) });
  const J2 = ['Both statements are correct', 'Only Statement 1 is correct', 'Only Statement 2 is correct', 'Neither statement is correct'];
  // 1. two statements, 2. three statements: every unit that has checked true/false pairs (all seven subjects)
  for (const [id, B] of Object.entries(typeof BANK === 'object' && BANK || {})) {
    if (!BY[id] || !Array.isArray(B) || B.length < 4 || B.some(x => !Array.isArray(x) || x.length < 3)) continue;
    const show = (x, ok, n) => `<br>${n} ${ok ? '맞아요' : '틀려요'}. ${ok ? '' : `맞는 문장: <span lang="en">${x[0]}</span> `}${x[2]}`;
    put(id, 'sP' + id, () => {
      const [a, b] = mix(B), x = R(0, 1), y = R(0, 1), k = x ? (y ? 0 : 1) : (y ? 2 : 3);
      return mcq(`Consider these two statements.<br>Statement 1: ${x ? a[0] : a[1]}<br>Statement 2: ${y ? b[0] : b[1]}<br>Which option is right?`, '두 문장이 각각 맞는지 따로 판단하세요.', J2[k], J2.filter((_, i) => i !== k), (show(a, x, 'Statement 1') + show(b, y, 'Statement 2')).slice(4));
    });
    put(id, 'sR' + id, () => {
      const T = mix(B).slice(0, 3), c = P([[1, 1, 0], [1, 0, 1], [0, 1, 1], [1, 1, 1], [1, 0, 0], [0, 1, 0], [0, 0, 1]]), N = ['1', '2', '3'];
      const nm = v => { const L = N.filter((_, i) => v[i]); return L.length === 3 ? '1, 2 and 3' : L.length === 2 ? L.join(' and ') + ' only' : L[0] + ' only'; };
      const all = [[1, 1, 0], [1, 0, 1], [0, 1, 1], [1, 1, 1], [1, 0, 0], [0, 1, 0], [0, 0, 1]].map(nm), right = nm(c);
      return mcq(`Which of these statements are correct?<br>${T.map((x, i) => `${N[i]}. ${c[i] ? x[0] : x[1]}`).join('<br>')}`, '맞는 문장의 번호를 모두 묶은 보기를 고르세요.', right, mix(all.filter(t => t !== right)).slice(0, 3), T.map((x, i) => show(x, c[i], N[i] + '번')).join('').slice(4));
    });
  }
  // 3. real situations
  const byU = {};
  for (const l of CASE24.trim().split('\n')) { const x = l.split('|'); (byU[x[0]] = byU[x[0]] || []).push(x); }
  for (const [id, L] of Object.entries(byU)) { let last; put(id, 'evN' + id, () => { const x = last = P(L.length > 1 ? L.filter(y => y !== last) : L); return mcq(x[1], x[2], x[3], x.slice(4, 7), x[7]); }); }
  // 4. cause and effect in order
  const byC = {};
  for (const l of CHAIN24.trim().split('\n')) { const x = l.split('|'); (byC[x[0]] = byC[x[0]] || []).push([x[1].split(' > '), x[2]]); }
  for (const [id, L] of Object.entries(byC)) put(id, 'chN' + id, () => {
    const [S, how] = P(L), at = mix([0, 1, 2, 3]), K = '①②③④', name = o => o.map(i => K[at.indexOf(i)]).join(' → '), right = name([0, 1, 2, 3]);
    return mcq(`Put these events in the most logical order.<br>${at.map((i, j) => `${K[j]} ${S[i]}`).join('<br>')}`, '가장 자연스러운 순서를 고르세요.', right, mix([[0, 2, 1, 3], [1, 0, 2, 3], [0, 1, 3, 2], [2, 0, 1, 3], [3, 1, 2, 0], [1, 2, 0, 3]].map(name)).slice(0, 3), `${right}. ${how}`);
  });
  // 5. calculations
  const C = {
    e1: { ocN() { const a = R(3, 9) * 10, b = R(2, 6), d = R(2, 9) * 5; return { q: `A country can move along a straight-line PPF. Making ${d} more tractors means making ${d * b} fewer tonnes of rice. What is the opportunity cost of ${a} tractors, in tonnes of rice?`, ko: `트랙터 ${a}대의 기회비용은 쌀 몇 톤일까요?`, a: a * b, how: `트랙터 한 대에 쌀 ${d * b} ÷ ${d} = ${b}톤을 포기해요. ${a} × ${b} = ${a * b}톤이에요.` }; } },
    e2: { xsN() { const b = R(2, 6), d = R(2, 6), p = R(5, 12), k = R(1, 4), qe = R(4, 12) * 10, A = qe + b * p, C0 = qe - d * p, g = P([1, -1]) * k, x = p + g, D = A - b * x, S = C0 + d * x; return { q: `In a market, Qd = ${A} − ${b}P and Qs = ${C0 < 0 ? '−' + -C0 : C0} + ${d}P. The price is fixed at £${x}. How large is the ${g > 0 ? 'surplus' : 'shortage'}, in units?`, ko: `가격이 £${x}일 때 ${g > 0 ? '남는' : '모자라는'} 양을 구하세요.`, a: Math.abs(S - D), how: `Qd = ${D}, Qs = ${S}. 차이는 ${Math.abs(S - D)}개예요.` }; } },
    e3: { pqN() { const e = P([.2, .4, .5, 1.5, 2, 2.5]), p = P([4, 6, 8, 10]), n = R(2, 9) * 500, q = e * p, a = r2(n * (1 - q / 100)); return { q: `A café sells ${n} coffees a week. PED is −${e}. The café raises its price by ${p}%. How many coffees will it sell a week?`, ko: 'PED를 써서 새 판매량을 구하세요.', a, how: `판매 변화 = −${e} × ${p}% = −${r2(q)}%. ${n} × ${r2(1 - q / 100, 4)} = ${a}잔이에요.` }; } },
    e18: { xqN() { const x = P([.5, .8, 1.2, 1.5, -.5, -.8, -1.5]), p = P([5, 10, 20]), n = R(2, 9) * 200, a = r2(n * (1 + x * p / 100)); return { q: `Good A sells ${n} units a day. The cross elasticity of demand for A with respect to the price of B is ${neg(x)}. The price of B rises by ${p}%. What are the new daily sales of A?`, ko: 'XED를 써서 A의 새 판매량을 구하세요.', a, how: `A의 변화 = ${neg(x)} × ${p}% = ${neg(r2(x * p))}%. 그래서 ${a}개예요. ${x > 0 ? '양수라 대체재예요.' : '음수라 보완재예요.'}` }; } },
    e4: { exN() { const m = R(6, 20), e = R(2, 9), q = R(3, 20) * 10; return { q: `Each unit of cement has a marginal private cost of £${m} and causes £${e} of pollution damage. The market makes ${q} units. What is the total external cost, in pounds?`, ko: '총 외부비용을 구하세요.', a: e * q, how: `외부비용만 세요. £${e} × ${q} = £${e * q}. 사적 비용 £${m}는 넣지 않아요.` }; } },
    e5: { inN() { const t = P([4, 5, 8, 10]), c = R(1, t - 1), p = R(10, 30), a = r2(c / t * 100, 1); return { q: `A tax of £${t} per unit raises the price paid by consumers from £${p} to £${p + c}. What percentage of the tax do consumers pay? (1 decimal place)`, ko: '소비자가 세금의 몇 %를 부담할까요?', a, tol: .06, how: `소비자 부담은 £${c}예요. ${c} ÷ ${t} × 100 = ${a}%이고 나머지는 생산자가 부담해요.` }; } },
    e19: { pgN() { const h = R(20, 90) * 10, b = R(4, 15), c = h * b - R(-6, 9) * 100, n = h * b - c; return { q: `A street light benefits each of ${h} residents by £${b} a year. It costs ${gbp(c)} a year. What is its net social benefit, in pounds? Use a negative number for a net loss.`, ko: '순사회적 편익을 구하세요. 손해면 음수로 쓰세요.', a: n, how: `모두가 함께 쓰니 편익을 더해요. ${h} × £${b} = ${gbp(h * b)}. 비용을 빼면 ${neg(n)}이에요.` }; } },
    e20: { mwN() { const w = R(8, 11), k = R(1, 4), d = R(2, 6), s = R(1, 5), L = R(6, 15) * 10, a = k * (d + s); return { q: `At a wage of £${w}, labour demand and supply are both ${L} thousand workers. Each £1 rise in the wage cuts demand by ${d} thousand and raises supply by ${s} thousand. A minimum wage of £${w + k} is set. How many thousand workers are unemployed as a result?`, ko: '최저임금 때문에 생기는 실업은 몇천 명일까요?', a, how: `수요는 ${k * d},000명 줄고 공급은 ${k * s},000명 늘어요. 합치면 ${a},000명이라 답은 ${a}예요.` }; } },
    e6: { trN() { const q = R(5, 20), p = R(10, 30), d = R(1, 3), a = (q + 1) * (p - d) - q * p; return { q: `A firm sells ${q} units at £${p}. To sell ${q + 1} units it must cut the price of every unit to £${p - d}. What is the marginal revenue of the extra unit, in pounds?`, ko: '추가 한 개의 한계수입을 구하세요. 음수일 수도 있어요.', a, how: `총수입이 £${q * p}에서 £${(q + 1) * (p - d)}로 변해요. 차이는 ${neg(a)}이에요. 모든 단위의 가격이 내려서 MR이 가격보다 작아요.` }; } },
    e7: { sdN() { const v = R(6, 15), f = R(3, 8), k = R(0, 2), p = k === 0 ? v - R(1, 3) : k === 1 ? v + R(1, f - 1) : v + f + R(1, 4), o = ['Shut down now', 'Keep producing in the short run, but at a loss', 'Keep producing and earn supernormal profit', 'Keep producing and earn exactly normal profit']; return mcq(`A price-taking firm produces where P = MC. At this output, price is £${p}, AVC is £${v} and AC is £${v + f}. What should it do?`, '단기에 무엇을 해야 할까요?', o[k], o.filter((_, i) => i !== k), k === 0 ? `가격 £${p}가 AVC £${v}보다도 낮아서 만들수록 더 잃어요.` : k === 1 ? `AVC £${v}보다 높아서 고정비 일부를 갚을 수 있어요. AC £${v + f}보다는 낮아 손실이에요.` : `가격이 AC £${v + f}보다 높아서 초과이윤이 남아요.`); } },
    e8: { dwN() { const pc = R(8, 20), up = R(2, 8), dq = R(3, 20) * 2, qc = dq + R(10, 40); return { q: `Under perfect competition, price is £${pc} and output is ${qc}. A monopoly charges £${pc + up} and sells ${qc - dq}. Demand is a straight line and marginal cost is constant at £${pc}. What is the deadweight loss, in pounds?`, ko: '독점으로 사라지는 후생을 구하세요.', a: up * dq / 2, how: `삼각형이에요. ½ × £${up} × ${dq} = £${up * dq / 2}.` }; } },
    e27: { skN() { const c = R(20, 90) * 1000, s = P([.1, .2, .3, .5, .7]), a = Math.round(c * (1 - s)); return { q: `A firm enters a market by buying equipment for ${gbp(c)}. If it leaves, it can resell the equipment for ${r2(s * 100)}% of that price. What is its sunk cost, in pounds?`, ko: '돌려받지 못하는 매몰비용을 구하세요.', a, how: `되팔아 £${Math.round(c * s)}를 돌려받아요. ${gbp(c)} − ${gbp(Math.round(c * s))} = ${gbp(a)}. 작을수록 들어오고 나가기 쉬워요.` }; } },
    e21: { gmN() { const b = R(4, 8), hi = b + R(2, 4), lo = b - R(2, 3), m = R(lo + 1, b - 1), c = (x, y) => `<td>Nova ${x}, Orbit ${y}</td>`, T = `<div style="overflow-x:auto"><table class="tt dt"><tr><th></th><th>Orbit: high price</th><th>Orbit: low price</th></tr><tr><th>Nova: high price</th>${c(b, b)}${c(lo, hi)}</tr><tr><th>Nova: low price</th>${c(hi, lo)}${c(m, m)}</tr></table></div>`; return mcq(`Two firms, Nova and Orbit, choose a price at the same time. The table shows their profits in £ million.${T}What is the likely outcome if they do not cooperate?`, '두 기업이 협력하지 않을 때의 결과를 고르세요.', `Both choose a low price and earn £${m} million each`, [`Both choose a high price and earn £${b} million each`, `Nova chooses high and Orbit chooses low, so Nova earns £${lo} million`, `Nova chooses low and Orbit chooses high, so Nova earns £${hi} million`], `상대가 무엇을 하든 낮은 가격이 더 이익이에요(${hi} > ${b}, ${m} > ${lo}). 둘 다 그렇게 해서 협력할 때보다 덜 벌어요.`); } },
    e9: { ogN() { const y = R(4, 20) * 100, k = P([-5, -4, -3, -2, 2, 3, 4, 5]); return { q: `Potential GDP is £${y} billion and actual GDP is £${r2(y * (1 + k / 100))} billion. Calculate the output gap as a percentage of potential GDP. Use a negative number for a negative gap.`, ko: '산출량 갭을 %로 구하세요. 잠재보다 작으면 음수예요.', a: k, how: `(실제 − 잠재) ÷ 잠재 × 100 = ${neg(k)}%. ${k < 0 ? '놀고 있는 자원이 있어요.' : '경기가 과열된 상태예요.'}` }; } },
    e10: { mwN2() { const [s, t, m] = P([[.1, .2, .1], [.05, .25, .2], [.1, .15, .15], [.05, .1, .1], [.1, .3, .1], [.2, .2, .1]]), w = r2(s + t + m), g = R(2, 15) * 2, a = r2(g / w); return { q: `The marginal propensities to save, tax and import are ${s}, ${t} and ${m}. The government raises spending by £${g} billion. What is the total rise in GDP, in £ billion?`, ko: '승수를 구해서 GDP가 모두 얼마나 늘지 계산하세요.', a, how: `새는 비율은 ${s} + ${t} + ${m} = ${w}. 승수는 1 ÷ ${w} = ${r2(1 / w)}. ${g} × ${r2(1 / w)} = £${a} billion이에요.` }; } },
    e11: { prN() { const e = R(20, 45), u = R(1, 5), w = e + u + R(8, 25), a = r2((e + u) / w * 100, 1); return { q: `A country has ${w} million people of working age. ${e} million are employed and ${u} million are unemployed and looking for work. What is the labour force participation rate? (1 decimal place)`, ko: '경제활동참가율을 구하세요.', a, tol: .06, how: `경제활동인구 = ${e} + ${u} = ${e + u} million. ${e + u} ÷ ${w} × 100 = ${a}%예요.` }; } },
    e22: { riN() { const n = R(1, 9), i = R(1, 12), a = n - i; return { q: `A savings account pays ${n}% interest. Inflation is ${i}%. What is the approximate real interest rate, in per cent?`, ko: '실질금리를 구하세요. 음수일 수도 있어요.', a, how: `실질금리 ≈ 명목금리 − 인플레이션 = ${n} − ${i} = ${neg(a)}%. ${a < 0 ? '돈의 구매력이 줄어요.' : a ? '구매력이 늘어요.' : '구매력이 그대로예요.'}` }; } },
    e12: { gpN() { const g = R(10, 60) / 10, p = R(2, 30) / 10, a = r2(g - p, 1); return { q: `Real GDP grows by ${g}% and the population grows by ${p}%. Approximately how much does real GDP per person grow, in per cent?`, ko: '1인당 실질 GDP는 약 몇 % 늘까요?', a, tol: .06, how: `${g} − ${p} = ${neg(a)}%. 인구가 는 만큼 한 사람 몫에서 빼요.` }; } },
    e23: { qrN() { const b = R(3, 10), k = R(3, 12), t = b * k; return t > 65 ? C.e23.qrN() : { q: `The richest 20% of households receive ${t}% of all income. The poorest 20% receive ${b}%. How many times larger is the share of the richest group?`, ko: '상위 20%의 몫은 하위 20%의 몇 배일까요?', a: k, how: `${t} ÷ ${b} = ${k}배예요. 클수록 불평등해요.` }; } },
    e24: { txN() { const al = 10, b1 = R(2, 4) * 10, inc = al + b1 + R(1, 4) * 10, t = (b1 * .2 + (inc - al - b1) * .4) * 1000; return { q: `The first £${al},000 of income is tax-free. The next £${b1},000 is taxed at 20%, and income above that is taxed at 40%. How much tax is paid on an income of £${inc},000, in pounds?`, ko: '구간마다 나눠서 세금을 계산하세요.', a: Math.round(t), how: `£${b1},000 × 20% = ${gbp(b1 * 200)}. 남은 £${inc - al - b1},000 × 40% = ${gbp((inc - al - b1) * 400)}. 합은 ${gbp(Math.round(t))}예요.` }; } },
    e13: { moN() { const L = R(8, 35) * 10000, d = P([.25, .5, .75, 1, 1.5, 2]); return { q: `A family has an interest-only mortgage of ${gbp(L)}. The bank raises its interest rate by ${d} percentage point${d === 1 ? '' : 's'}. How much more interest does the family pay each year, in pounds?`, ko: '1년 이자가 얼마나 늘까요?', a: r2(L * d / 100), how: `${gbp(L)} × ${d}% = £${r2(L * d / 100)}. 그만큼 다른 소비가 줄어요.` }; } },
    e14: { trN2() { const p = R(10, 30), t = R(2, 8), q1 = R(20, 60) * 10, d = R(3, 15) * 10; return { q: `A country imports ${q1} thousand bags at £${p} each. A tariff of £${t} per bag cuts imports to ${q1 - d} thousand. How much tariff revenue does the government collect, in £ thousand?`, ko: '관세 수입은 몇천 파운드일까요?', a: t * (q1 - d), how: `관세 뒤의 수입량에 곱해요. £${t} × ${q1 - d} = ${t * (q1 - d)}이고 단위는 £ thousand예요.` }; } },
    k2: { eqN() { const e = R(4, 9), d = R(3, 8), s = R(3, 8), q = R(5, 9) * 10, ps = [-2, -1, 0, 1, 2].map(i => e + i); return { q: `Look at the table. What is the equilibrium price, in pounds?<div style="overflow-x:auto"><table class="tt dt"><tr><th>Price (£)</th><th>Demand</th><th>Supply</th></tr>${ps.map((p, i) => `<tr><td>${p}</td><td>${q - (i - 2) * d}</td><td>${q + (i - 2) * s}</td></tr>`).join('')}</table></div>`, ko: '표에서 균형가격을 찾으세요.', a: e, how: `£${e}에서 수요와 공급이 ${q}개로 같아요.` }; } },
    // Business
    b17: { rsN() { const s = R(2, 15) * 100, r = R(6, 45); return { q: `A firm emails a survey to ${s} customers and ${r2(s * r / 100)} reply. What is the response rate, in per cent?`, ko: '응답률을 구하세요.', a: r2(r2(s * r / 100) / s * 100), how: `${r2(s * r / 100)} ÷ ${s} × 100 = ${r}%예요.` }; } },
    b18: { pfN() { const v = [R(10, 60), R(10, 60), R(10, 60)], n = sum24(v), a = r2(Math.max(...v) / n * 100, 1); return { q: `A firm sells three products. Their revenues are £${v[0]}m, £${v[1]}m and £${v[2]}m. What percentage of total revenue comes from the largest product? (1 decimal place)`, ko: '가장 큰 제품이 전체 매출의 몇 %일까요?', a, tol: .06, how: `${Math.max(...v)} ÷ ${n} × 100 = ${a}%. 한 제품에 너무 기대면 위험해요.` }; } },
    b19: { pvN() { const p = R(2, 10) * 10, q = R(2, 9) * 100, c = P([10, 20]), k = P([5, 15, 25, 30, 40]), a = r2(p * (1 - c / 100) * q * (1 + k / 100)); return { q: `A shop sells ${q} jackets at £${p}. It cuts the price by ${c}% and sales volume rises by ${k}%. What is its new revenue, in pounds?`, ko: '새 매출을 구하세요.', a, how: `새 가격 £${r2(p * (1 - c / 100))} × 새 판매량 ${r2(q * (1 + k / 100))} = £${a}. 처음 매출은 £${p * q}예요.` }; } },
    b20: { chN2() { const c = R(4, 20), w = P([20, 25, 50]), r = P([40, 60, 100]), a = r2(c * (1 + w / 100) * (1 + r / 100)); return { q: `A producer sells a lamp to a wholesaler for £${c}. The wholesaler adds a ${w}% mark-up and the retailer then adds ${r}%. What price does the customer pay, in pounds?`, ko: '소비자가 내는 가격을 구하세요.', a, how: `£${c} × ${r2(1 + w / 100)} = £${r2(c * (1 + w / 100))}. 여기에 ${r2(1 + r / 100)}를 곱하면 £${a}예요. 두 비율을 더하면 안 돼요.` }; } },
    b21: { acN() { const f = R(2, 12) * 1000, v = R(3, 18), q = P([200, 400, 500, 1000]), a = r2(f / q + v); return { q: `A firm has fixed costs of ${gbp(f)} and variable costs of £${v} per unit. What is its average cost per unit when it makes ${q} units, in pounds?`, ko: '한 개당 평균비용을 구하세요.', a, how: `${f} ÷ ${q} = £${r2(f / q)}에 변동비 £${v}를 더해 £${a}예요.` }; } },
    b5: { bpN() { const c = R(4, 12), up = R(1, 5), v = R(3, 15), k = R(3, 12) * 10, f = c * (c + up) * k; return { q: `Fixed costs are ${gbp(f)}. A product sells for £${v + c} and has a variable cost of £${v}. The firm raises the price by £${up}. By how many units does the break-even output fall?`, ko: '손익분기 판매량이 몇 개 줄까요?', a: up * k, how: `전: ${f} ÷ ${c} = ${f / c}개. 후: ${f} ÷ ${c + up} = ${f / (c + up)}개. ${up * k}개 줄어요.` }; } },
    b22: { mgN() { const s = R(4, 20) * 50, g = R(35, 70), o = R(10, g - 5), c = r2(s * (100 - g) / 100), h = r2(s * (g - o) / 100); return { q: `Revenue is £${s}k, cost of goods sold is £${c}k and overheads are £${h}k. What is the operating profit margin, in per cent?`, ko: '영업이익률을 구하세요.', a: o, how: `영업이익 = ${s} − ${c} − ${h} = ${r2(s - c - h)}. ${r2(s - c - h)} ÷ ${s} × 100 = ${o}%예요.` }; } },
    b6: { cfN() { const o = R(1, 9) * 1000, a1 = R(6, 20) * 1000, b1 = R(6, 20) * 1000, a2 = R(6, 20) * 1000, b2 = R(6, 20) * 1000, z = o + a1 - b1 + a2 - b2; return { q: `The opening balance in May is ${gbp(o)}. In May, inflows are ${gbp(a1)} and outflows are ${gbp(b1)}. In June, inflows are ${gbp(a2)} and outflows are ${gbp(b2)}. What is the closing balance in June, in pounds? Use a negative number if the account is overdrawn.`, ko: '6월 말 잔액을 구하세요. 모자라면 음수예요.', a: z, how: `5월 말 ${neg(o + a1 - b1)}이 6월의 시작 잔액이에요. 6월에 ${neg(a2 - b2)}을 더하면 ${neg(z)}이에요.` }; } },
    b4: { cpN() { const c = P([500, 800, 1000, 1200, 2000]), u = P([50, 55, 60, 65, 70]), t = P([80, 85, 90, 95]); return { q: `A factory can make ${c} chairs a week and now runs at ${u}% of capacity. How many more chairs a week must it make to reach ${t}%?`, ko: '목표 가동률까지 몇 개를 더 만들어야 할까요?', a: r2(c * (t - u) / 100), how: `${c} × (${t}% − ${u}%) = ${r2(c * (t - u) / 100)}개예요.` }; } },
    b27: { rfN() { const n = R(2, 10) * 200, d = P([2, 3, 4, 5, 6, 8]), k = P([1, 1.5]), c = R(3, 20); return { q: `A firm makes ${n} units a day and ${d}% are faulty. Better training cuts this to ${k}%. Each faulty unit costs £${c}. How much does the firm save each day, in pounds?`, ko: '하루에 얼마를 아낄까요?', a: r2(n * (d - k) / 100 * c), how: `불량이 ${r2(n * (d - k) / 100)}개 줄어요. × £${c} = £${r2(n * (d - k) / 100 * c)}. 교육비와도 견줘 봐야 해요.` }; } },
    b28: { dyN() { const u = R(5, 40), d = R(4, 20), b = R(1, 5) * u; return { q: `A shop has ${u * d + b} units in stock and wants to keep ${b} units as buffer stock. It sells ${u} a day. After how many days will it reach the buffer level?`, ko: '며칠 뒤 안전재고 수준이 될까요?', a: d, how: `쓸 수 있는 재고는 ${u * d}개예요. ${u * d} ÷ ${u} = ${d}일이에요.` }; } },
    b29: { rcN() { const n = R(4, 25) * 10, t = P([10, 20, 30, 40]), c = R(10, 40) * 100; return { q: `A firm has ${n} staff on average and labour turnover of ${t}% a year. Replacing one person costs ${gbp(c)}. What is the yearly cost of replacing staff, in pounds?`, ko: '직원을 다시 뽑는 데 드는 1년 비용은?', a: n * t / 100 * c, how: `나가는 사람 ${n * t / 100}명 × ${gbp(c)} = ${gbp(n * t / 100 * c)}예요.` }; } },
    b7: { bnN() { const s = R(18, 40) * 1000, p = R(2, 9), t = R(20, 90) * 1000; return { q: `A salesperson earns a salary of ${gbp(s)} plus ${p}% commission on sales. This year she sells goods worth ${gbp(t)}. What are her total earnings, in pounds?`, ko: '올해 모두 얼마를 벌었을까요?', a: r2(s + t * p / 100), how: `수수료 ${gbp(r2(t * p / 100))}에 급여를 더하면 ${gbp(r2(s + t * p / 100))}예요.` }; } },
    b8: { evN2() { const p = P([.3, .4, .5, .6, .7]), a = R(20, 60) * 10, b = R(2, 15) * 10, c = R(4, 15) * 10, s = r2(p * a - (1 - p) * b - c); return { q: `A project costs £${c}k. It has a ${r2(p * 100)}% chance of earning £${a}k and a ${r2((1 - p) * 100)}% chance of losing a further £${b}k. What is its expected net gain, in £k?`, ko: '기대 순이익을 구하세요. 음수일 수도 있어요.', a: s, how: `${p} × ${a} − ${r2(1 - p)} × ${b} = ${neg(r2(p * a - (1 - p) * b))}. 비용 ${c}를 빼면 ${neg(s)}예요.` }; } },
    b32: { fxN() { const u = R(10, 60), q = R(2, 9) * 100, r = P([1.1, 1.2, 1.25, 1.4, 1.5]), a = r2(u * q / r); return { q: `A UK firm sells ${q} coats in the USA for $${u} each. The exchange rate is £1 = $${r}. What is its revenue in pounds? (2 decimal places)`, ko: '매출을 파운드로 바꾸세요.', a, how: `$${u * q} ÷ ${r} = £${a}. 파운드가 $${r}보다 비싸지면 같은 달러가 더 적은 파운드가 돼요.` }; } },
    // Integrated Maths in everyday settings
    f1: { tmN() { const a = R(-9, 4), d = R(3, 14), e = R(2, 9); return { q: `The temperature at noon is ${neg(a)}°C. It falls by ${d}°C in the evening and then rises by ${e}°C by the next morning. What is the temperature in the morning?`, ko: '아침 기온은 몇 도일까요?', a: a - d + e, how: `${neg(a)} − ${d} + ${e} = ${neg(a - d + e)}°C예요.` }; } },
    f2: { rcN2() { const [n, d] = P([[3, 4], [2, 3], [3, 8], [5, 6], [2, 5]]), s = P([2, 4, 5]), k = P([2, 3, 4]); return { q: `A recipe for ${s} people uses ${n}/${d} of a cup of sugar. How many cups are needed for ${s * k} people? (fraction or decimal)`, ko: `${s * k}명분에는 설탕이 몇 컵 필요할까요?`, a: n * k / d, how: `사람이 ${k}배예요. ${n}/${d} × ${k} = ${n * k}/${d}컵이에요.` }; } },
    f3: { saN() { const p = R(3, 15) * 10, d = P([10, 20, 25, 30, 40]), v = P([10, 20]), a = r2(p * (1 - d / 100) * (1 + v / 100)); return { q: `A coat costs £${p}. The shop takes ${d}% off, and then adds ${v}% tax to the sale price. What is the final price, in pounds?`, ko: '마지막 가격을 구하세요.', a, how: `${p} × ${r2(1 - d / 100)} = ${r2(p * (1 - d / 100))}, 여기에 ${r2(1 + v / 100)}를 곱해 £${a}예요.` }; } },
    f8: { txN2() { const b = R(2, 6), k = R(5, 20) / 10, n = R(3, 18); return { q: `A taxi charges £${b} plus £${k.toFixed(2)} per mile. A journey costs £${(b + k * n).toFixed(2)}. How many miles long is it?`, ko: '몇 마일을 갔을까요?', a: n, how: `기본요금을 빼면 £${(k * n).toFixed(2)}. ÷ ${k} = ${n}마일이에요.` }; } },
    f11: { mpN() { const [a, b, c] = P([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15]]), k = R(1, 5); return { q: `A walker goes ${a * k} km north and then ${b * k} km east. How far is she from the start in a straight line, in km?`, ko: '출발점에서 직선거리는 몇 km일까요?', a: c * k, how: `직각삼각형이에요. √(${a * k}² + ${b * k}²) = ${c * k}km예요.` }; } },
    f12: { avN() { const v = [R(40, 60), R(60, 80)], t = [R(1, 4), R(1, 4)], D = v[0] * t[0] + v[1] * t[1], a = r2(D / (t[0] + t[1]), 1); return { q: `A car travels for ${t[0]} ${t[0] > 1 ? 'hours' : 'hour'} at ${v[0]} mph and then for ${t[1]} ${t[1] > 1 ? 'hours' : 'hour'} at ${v[1]} mph. What is its average speed for the whole journey, in mph? (1 decimal place)`, ko: '전체 평균 속력을 구하세요.', a, tol: .06, how: `전체 거리 ${D} ÷ 전체 시간 ${t[0] + t[1]} = ${a}mph. 두 속력의 평균이 아니라 거리 ÷ 시간이에요.` }; } },
    m1: { tkN() { const a = R(7, 15), c = R(3, a - 1), n = R(2, 5), m = R(1, 5), n2 = R(1, 4), m2 = R(2, 6); return n * m2 === m * n2 ? C.m1.tkN() : { q: `${n} adult and ${m} child tickets cost £${n * a + m * c}. ${n2} adult and ${m2} child tickets cost £${n2 * a + m2 * c}. What is the price of one adult ticket, in pounds?`, ko: '연립방정식을 세워 어른 표 한 장의 값을 구하세요.', a, how: `${n}a + ${m}c = ${n * a + m * c}, ${n2}a + ${m2}c = ${n2 * a + m2 * c}. c를 없애면 a = ${a}이고 c = ${c}예요.` }; } },
    m2: { plN() { const f = R(10, 40), a = R(8, 20), d = R(2, 6), b = a - d, a0 = Math.floor(f / d) + 1; return { q: `Gym A charges £${a} a visit. Gym B charges a £${f} joining fee and £${b} a visit. What is the smallest number of visits for which Gym B is cheaper?`, ko: 'B가 더 싸지는 가장 작은 방문 횟수를 구하세요.', a: a0, how: `${a}n > ${f} + ${b}n이면 n > ${f} ÷ ${d}예요. 그래서 가장 작은 정수는 ${a0}이에요.` }; } },
    m3: { dcN() { const p = P([.5, .6, .7, .75, .8, .9]), c = P([200, 400, 500]), t = R(2, 6) * 10, a = r2(Math.log(t / c) / Math.log(p)); return { q: `The amount of a medicine in the blood is ${c} × ${p}ᵗ mg after t hours. After how many hours does it reach ${t} mg? (2 decimal places)`, ko: '로그를 써서 시간을 구하세요.', a, how: `${p}ᵗ = ${t} ÷ ${c} = ${r2(t / c, 4)}. t = ln ${r2(t / c, 4)} ÷ ln ${p} = ${a}시간이에요.` }; } },
    m4: { rsN2() { const a = nzN(-4, 4), b = nzN(-5, 5), c = nzN(-5, 5), B = -(a + b + c), Cc = a * b + a * c + b * c, D = -a * b * c, t = (n, s) => n ? (n > 0 ? ' + ' : ' − ') + (Math.abs(n) === 1 && s ? '' : Math.abs(n)) + s : ''; return { q: `One root of x³${t(B, 'x²')}${t(Cc, 'x')}${t(D, '')} = 0 is x = ${neg(a)}. What is the sum of the other two roots?`, ko: '한 근으로 나눈 뒤 나머지 두 근의 합을 구하세요.', a: b + c, how: `나누면 x²${t(-(b + c), 'x')}${t(b * c, '')} = 0이에요. 두 근의 합은 ${neg(b + c)}이에요.` }; } },
    m18: { pfN2() { const a = R(1, 5), b = a + R(1, 5), A = R(1, 7), B = nzN(-6, 7), p = A + B, q = A * b + B * a, T = `${p === 0 ? '' : (p === 1 ? '' : p === -1 ? '−' : neg(p)) + 'x'}${q === 0 ? '' : p === 0 ? neg(q) : (q > 0 ? ' + ' : ' − ') + Math.abs(q)}` || '0'; return { q: `(${T}) / ((x + ${a})(x + ${b})) = A/(x + ${a}) + B/(x + ${b}). Find A.`, ko: '부분분수로 나눌 때 A를 구하세요.', a: A, how: `양변에 (x + ${a})(x + ${b})를 곱하고 x = −${a}를 넣어요. A × ${b - a} = ${neg(A * (b - a))}이라 A = ${A}예요.` }; } },
    m13: { tnN() { const [a, b, c] = P([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]]), x = R(-6, 6), y = R(-6, 6), k = P([2, 5, 10]), s = P([1, -1]), z = P([1, -1]); return { q: `On a map, two towns are at (${neg(x)}, ${neg(y)}) and (${neg(x + s * a)}, ${neg(y + z * b)}). One unit is ${k} km. How far apart are the towns, in km?`, ko: '두 마을의 실제 거리를 구하세요.', a: c * k, how: `좌표 거리 = √(${a}² + ${b}²) = ${c}. × ${k} = ${c * k}km예요.` }; } },
    m5: { cvN() { const r = P([1.1, 1.2, 1.25, 1.5]), f = R(2, 9), x = R(5, 30) * 10, a = r2(r * (x - f)); return { q: `A bank takes a £${f} fee, f(x) = x − ${f}, and then changes pounds to euros, g(x) = ${r}x. Find gf(${x}).`, ko: 'gf의 순서에 맞게 계산하세요.', a, how: `f를 먼저 해요. f(${x}) = ${x - f}, g(${x - f}) = ${a}유로예요.` }; } },
    m9: { ldN() { const L = R(3, 9), g = R(55, 78), a = r2(L * Math.sin(g * Math.PI / 180)); return { q: `A ladder ${L} m long leans against a wall at ${g}° to the ground. How high up the wall does it reach, in metres? (2 decimal places)`, ko: '사다리가 벽의 몇 m 높이에 닿을까요?', a, how: `높이는 각의 맞은편이에요. ${L} sin ${g}° = ${a}m예요.` }; } },
    m14: { tdN() { const m = R(5, 12), A = R(2, 4), k = P([15, 20, 30, 45, 60]); return { q: `The depth of water in a harbour is d = ${m} + ${A} sin(${k}t)° metres, t hours after midnight. How many hours after midnight is the first high tide?`, ko: '첫 만조는 자정에서 몇 시간 뒤일까요?', a: 90 / k, how: `sin이 가장 클 때는 ${k}t = 90이에요. t = ${90 / k}시간이고 깊이는 ${m + A}m예요.` }; } },
    m6: { nwN() { const n = R(4, 19), m = R(40, 70), d = P([-3, -2, -1, 1, 2, 3]), x = (m + d) * (n + 1) - m * n; return { q: `The mean mark of ${n} students is ${m}. One more student joins and the mean becomes ${m + d}. What mark did the new student get?`, ko: '새 학생의 점수를 구하세요.', a: x, how: `새 합 ${(m + d) * (n + 1)} − 전 합 ${m * n} = ${x}점이에요.` }; } },
    m7: { bkN() { const a = P([.6, .7, .8, .9]), b = P([.5, .75, .85, .95]), z = r2(1 - (1 - a) * (1 - b), 4); return { q: `A hospital has two independent generators. They work with probabilities ${a} and ${b}. What is the probability that at least one works? (4 decimal places)`, ko: '적어도 하나가 돌아갈 확률을 구하세요.', a: z, how: `둘 다 멈출 확률은 ${r2(1 - a)} × ${r2(1 - b)} = ${r2((1 - a) * (1 - b), 4)}. 1에서 빼면 ${z}예요.` }; } },
    m10: { hvN() { const u = R(3, 8) * 5, t = R(1, Math.floor(u / 10) + 1); return { q: `A ball is thrown up. Its height is h = ${u}t − 5t² metres. Find its velocity at t = ${t}, in m/s. Use a negative number if it is falling.`, ko: '미분해서 속도를 구하세요. 내려오는 중이면 음수예요.', a: u - 10 * t, how: `h′ = ${u} − 10t이라 t = ${t}에서 ${neg(u - 10 * t)}m/s예요.` }; } },
    m16: { prN2() { const x = nzN(-5, 5), b = nzN(-6, 6), c = R(-5, 5), g = 2 * x + b; return { q: `At which x-value is the tangent to y = x² ${b < 0 ? '− ' + (b === -1 ? '' : -b) : '+ ' + (b === 1 ? '' : b)}x ${c === 0 ? '' : c < 0 ? '− ' + -c : '+ ' + c} parallel to y = ${g === 0 ? '' : g === 1 ? 'x + ' : g === -1 ? '−x + ' : neg(g) + 'x + '}1?`, ko: '접선이 주어진 직선과 평행한 점의 x좌표를 구하세요.', a: x, how: `평행하면 기울기가 같아요. 2x ${b < 0 ? '− ' + -b : '+ ' + b} = ${neg(g)}이라 x = ${neg(x)}예요.` }; } },
    m11: { fnN() { const k = R(3, 20), L = 4 * k; return { q: `A farmer has ${L} m of fence and uses a long wall as one side of a rectangular field. What is the largest possible area, in m²?`, ko: '벽을 한 변으로 쓸 때 가장 큰 넓이를 구하세요.', a: 2 * k * k, how: `벽과 수직인 변이 x면 넓이는 x(${L} − 2x). 미분하면 x = ${k}이고 넓이는 ${k} × ${2 * k} = ${2 * k * k}m²예요.` }; } },
    m12: { tkN2() { const a = R(1, 6), b = R(2, 20), T = R(2, 9); return { q: `Water enters a tank at ${2 * a}t + ${b} litres per minute. How many litres enter in the first ${T} minutes?`, ko: `처음 ${T}분 동안 들어온 물의 양을 적분으로 구하세요.`, a: a * T * T + b * T, how: `[${a === 1 ? '' : a}t² + ${b}t]를 0부터 ${T}까지 계산하면 ${a * T * T} + ${b * T} = ${a * T * T + b * T}리터예요.` }; } },
    m19: { brN() { const a = R(2, 8), t = R(2, 9), u = a * t; return { q: `A car moving at ${u} m/s brakes, so that v = ${u} − ${a}t. How far does it travel before it stops, in metres?`, ko: '멈출 때까지 간 거리를 구하세요.', a: a * t * t / 2, how: `v = 0은 t = ${t}이에요. [${u}t − ${a / 2}t²]를 0부터 ${t}까지 계산하면 ${a * t * t / 2}m예요.` }; } },
    m17: { arN() { const d = R(2, 8), m = R(1, 5), k = d + m, a = r2(d ** 3 / 6); return { q: `Find the area between the curve y = ${k}x − x² and the line y = ${m === 1 ? '' : m}x. (2 decimal places)`, ko: '곡선과 직선 사이의 넓이를 구하세요.', a, how: `만나는 점은 x = 0과 ${d}예요. ∫(${d}x − x²) dx = ${d}³ ÷ 6 = ${a}예요.` }; } },
    m8: { peN() { const y = R(40, 200), e = nzN(-15, 15), a = r2(Math.abs(e) / y * 100, 1); return { q: `A model predicts ${y + e} visitors, but ${y} actually came. What is the percentage error of the model compared with the actual value? Give a positive number. (1 decimal place)`, ko: '실제 값을 기준으로 오차가 몇 %인지 구하세요.', a, tol: .06, how: `차이 ${Math.abs(e)} ÷ 실제 ${y} × 100 = ${a}%예요. 예측값으로 나누지 않아요.` }; } },
    n1: { ciN() { const v = R(2, 9), r = R(2, 9); return { q: `The radius of a circular oil slick grows at ${v} m per hour. How fast is its area growing when the radius is ${r} m? Give the value of k if the answer is kπ m² per hour.`, ko: '연쇄법칙을 써서 k를 구하세요.', a: 2 * r * v, how: `dA/dt = 2πr × dr/dt = 2π × ${r} × ${v} = ${2 * r * v}π예요.` }; } },
    n7: { tbN() { const a = R(10, 40), b = R(10, 40), c = R(10, 40), d = R(10, 40), z = r2(a / (a + c), 3); return { q: `In a survey, ${a} students cycle and own a car, ${b} cycle and do not own a car, ${c} do not cycle and own a car, and ${d} do neither. A student who owns a car is chosen at random. What is the probability that this student cycles? (3 decimal places)`, ko: '차가 있는 학생만 놓고 자전거를 타는 확률을 구하세요.', a: z, how: `차가 있는 학생은 ${a} + ${c} = ${a + c}명. ${a} ÷ ${a + c} = ${z}예요.` }; } },
    n2: { dbN() { const T = R(2, 20), a = r2(Math.log(2) / T, 3); return { q: `A population is P = P₀e^(kt) and doubles every ${T} years. Find k. (3 decimal places)`, ko: '두 배가 되는 시간으로 k를 구하세요.', a, how: `2 = e^(${T}k)이라 k = ln 2 ÷ ${T} = ${a}예요.` }; } },
    n8: { gmN2() { const w = R(5, 20), c = R(1, 4), a = r2(w / 6 - c); return { q: `A game costs £${c}. You roll a fair die and win £${w} if it shows 6. What is your expected profit per game, in pounds? (2 decimal places)`, ko: '한 번 할 때의 기대 이익을 구하세요. 음수일 수도 있어요.', a, how: `${w} × 1/6 − ${c} = ${neg(a)}예요. ${a < 0 ? '오래 하면 손해예요.' : a ? '오래 하면 이익이에요.' : '공정한 게임이에요.'}` }; } },
    n9: { zcN() { const m1 = R(50, 65), s1 = P([4, 5, 8, 10]), z = R(-15, 20) / 10; return { q: `Test marks have mean ${m1} and standard deviation ${s1}. A student has a z-score of ${neg(z)}. What mark did the student get?`, ko: 'z값을 점수로 바꾸세요.', a: r2(m1 + z * s1), how: `x = 평균 + z × 표준편차 = ${m1} + (${neg(z)}) × ${s1} = ${r2(m1 + z * s1)}점이에요.` }; } },
    n10: { slN() { const a = R(5, 40), b = R(11, 30) / 10, k = R(2, 12); return { q: `A regression line for sales y and advertising x (both in £000) is y = ${a} + ${b}x. Advertising rises by £${k},000. By how much does the line predict that sales rise, in £000?`, ko: '예측 매출은 몇천 파운드 늘까요?', a: r2(b * k), how: `기울기 × 늘어난 양 = ${b} × ${k} = ${r2(b * k)}. 절편 ${a}는 차이에 들어가지 않아요.` }; } },
    n11: { wdN() { const n = P([25, 36, 64, 100, 144, 225]), s = R(4, 30), a = r2(2 * 1.96 * s / Math.sqrt(n)); return { q: `A sample of ${n} has a known population standard deviation of ${s}. How wide is the 95% confidence interval for the mean? Use z = 1.96. (2 decimal places)`, ko: '신뢰구간의 전체 너비를 구하세요.', a, how: `2 × 1.96 × ${s} ÷ √${n} = ${a}. 위아래 두 쪽이라 2를 곱해요.` }; } },
    n12: { evP() { const p = R(1, 120) / 1000, al = P([.01, .05, .1]), o = ['Reject H₀, because the p-value is below the significance level', 'Do not reject H₀, because the p-value is not below the significance level', 'Accept H₀ as proved true', 'Reject H₀ in every case, because the p-value is not zero'], k = p < al ? 0 : 1; return p === al ? C.n12.evP() : mcq(`A test at the ${al * 100}% significance level gives a p-value of ${p}. What is the correct conclusion?`, '검정의 결론을 고르세요.', o[k], o.filter((_, i) => i !== k), `${p} ${k ? '>' : '<'} ${al}이에요. ${k ? '증거가 부족할 뿐, H₀가 맞다고 증명된 것은 아니에요.' : '유의수준보다 작아서 H₀를 버려요.'}`); } }
  };
  function sum24(v) { return v.reduce((x, y) => x + y, 0); }
  function nzN(a, b) { let n; do n = R(a, b); while (!n); return n; }
  for (const [id, L] of Object.entries(C)) for (const [k, f] of Object.entries(L)) put(id, k + '24', f);
  if (typeof more55 === 'function') more55(s => nJ(s)); // 세 학생의 답 검산하기 (newq55.js). 숫자 문제가 다 만들어진 다음에
}
/* IEN_SAFE41_V1: a question type comes once before it can come again.
   typ41 also treats the shared formats as one type each: true sentence, false sentence, two statements, numbered statements, wrong line, order, reading a graph. */
const nam41 = k => { const p = String(k).split(':'); return p[1] === 'g' ? p[2] : k; };
const typ41 = k => { const n = nam41(k), p = String(k).split(':'), m = p[1] === 'g' && /^(s[TFPR](?=[a-z]+\d+$)|l[nw]_|ck_|ca_|chN|gr(?=[A-Z])|gq_)/.exec(n), t = m && m[1]; return !m ? n : t[0] === 's' && /^(math|tech|fm)$/.test(BY[p[0]]?.s) ? '~s' : '~' + ({ lw_: 'ln_', gq_: 'gr' }[t] || t); }; // 수학은 문장 판단을 한 종류로 세서 계산이 줄지 않게 한다
// Make n questions from keys in the given order. First all types differ, then all templates, and only then may a template return with new numbers.
function pick41(keys, n, used = { t: new Set(), n: new Set(), q: new Set() }) {
  const out = [], tx = q => String(q.q).replace(/\s+/g, ' ').trim();
  for (let pass = 0; pass < 3; pass++) for (const k of keys) {
    if (out.length >= n) return out;
    if (pass < 2 && used.n.has(nam41(k)) || !pass && used.t.has(typ41(k))) continue;
    const q = make(k); if (!q) continue;
    const a = q.key || k; // make may switch to another template of the unit
    if (pass < 2 && used.n.has(nam41(a)) || !pass && used.t.has(typ41(a)) || used.q.has(tx(q))) continue;
    used.t.add(typ41(a)); used.n.add(nam41(a)); used.q.add(tx(q)); out.push(q);
  }
  return out;
}
const SEM41 = ['기초', '1학기', '2학기'];
let flow41 = 'all';
function flowBox18() {
  const on = v => `value="${v}"${flow41 === v ? ' selected' : ''}`;
  return `<div class="mock gap" style="gap:12px"><h2>무제한 연습</h2>
    <p class="sm mu">한 문제씩 새로 뽑아요. 고른 범위의 유형이 한 번씩 다 나온 다음에야 같은 유형이 새 숫자로 다시 나와요. 채점한 답은 정답률과 오답 복습에 반영되고, 단원 진도는 그대로예요.</p>
    <div class="row"><select aria-label="연습 범위" id="flow-unit" style="font:inherit;max-width:100%;min-width:0;padding:10px;border-radius:10px;color:inherit;background:inherit">
    <option ${on('all')}>선택 과목 전체</option>${SK.map(s => { const nm = SUBJECTS[s].ko, L = [0, 1, 2].map(m => [m, UNITS.filter(u => u.s === s && (u.sem || 0) === m && inR(u))]).filter(x => x[1].length);
      return `<optgroup label="${nm}"><option ${on('s:' + s)}>${nm} 전체</option>${L.map(([m, us]) => `<option ${on('s:' + s + ':' + m)}>${nm} ${SEM41[m]} 전체 (${us.length}단원)</option>`).join('')}</optgroup>${L.map(([m, us]) => `<optgroup label="${nm} · ${SEM41[m]}">${us.map(u => `<option ${on(u.id)}>[${SEM41[m]}] ${esc(u.t)}</option>`).join('')}</optgroup>`).join('')}`; }).join('')}</select>
    <button class="b p" data-a="flow18">연습 시작</button></div></div>`;
}
// Every type of the chosen units once: units take turns, and the least seen types of each unit come first.
function deck41(pool) {
  const seen = new Set(), L = mix(pool.slice()).map(id => newer((BY[id].gen || []).filter(g => typeof GEN[g] === 'function').map(g => id + ':g:' + g).concat(BY[id].q.map((_, i) => id + ':' + i)))), out = [];
  for (let i = 0; L.some(a => i < a.length); i++) for (const a of L) if (i < a.length && !seen.has(nam41(a[i]))) { seen.add(nam41(a[i])); out.push(a[i]); }
  return out;
}
function flowNext41(f) {
  for (let turn = 0; turn < 2; turn++) {
    while (f.deck.length) {
      const fm = f.last.slice(-8).map(typ41), u0 = f.last.length ? f.last[f.last.length - 1].split(':')[0] : '', ok = k => !fm.includes(typ41(k));
      let i = f.deck.findIndex(k => ok(k) && (f.pool.length < 2 || k.split(':')[0] !== u0));
      if (i < 0) i = f.deck.findIndex(ok); if (i < 0) i = f.deck.reduce((b, k, j) => fm.lastIndexOf(typ41(k)) < fm.lastIndexOf(typ41(f.deck[b])) ? j : b, 0);
      const k = f.deck.splice(i, 1)[0], [id, kind, name] = k.split(':'); let q = null;
      if (kind === 'g') { try { const g = genNew(GEN[name]); delete g.fresh; q = Object.assign({ key: k, u: id, num: g.opts || g.parts ? 0 : 1 }, g, g.parts ? { pr: [] } : {}); for (const o of [q, ...(q.parts || [])]) for (const x of ['ko', 'how', 'pr']) if (typeof o[x] === 'string') o[x] = nJ(o[x]); } catch (e) { q = null; } }
      else try { q = make(k); } catch (e) { q = null; } // IEN_SAFE42_V1: one broken question must not stop the practice
      if (!q?.q || (q.opts && (new Set(q.opts.map(o => String(o.t).trim())).size !== q.opts.length || q.opts.filter(o => o.r).length !== 1)) || (!q.opts && !(q.parts || [q]).every(p => Number.isFinite(p.a)))) continue;
      f.last = f.last.concat(k).slice(-12); f.at++; return q;
    }
    f.deck = deck41(f.pool); f.all = f.deck.length; f.at = 0; f.lap++;
  }
  return null;
}
function startFlow18() {
  const v = flow41 = document.getElementById('flow-unit')?.value || 'all', [, s, m] = v.split(':');
  const candidates = UNITS.filter(u => inR(u) && (v === 'all' || v === u.id || v.startsWith('s:') && u.s === s && (m == null || (u.sem || 0) === +m)));
  if (!candidates.length) return alert('지금 학기의 단원을 골라 주세요.');
  const pool = candidates.filter(u=>!needsReview(u)).map(u=>u.id);
  if (!pool.length) return reviewFirst(candidates[0].id);
  const flow = { pool, deck: [], last: [], all: 0, at: 0, lap: 0 }, q = flowNext41(flow);
  if (!q) return alert('문제를 만들 수 없어요. 다른 범위를 골라 주세요.');
  ses = {k:'flow18',pool,flow,step:'quiz',t0:Date.now(),qs:[q],i:0,n:0,idx:-1,count18:1};
  render(); scrollTo(0,0);
}
function continue18() {
  if (!ses.done) return;
  // IEN_SAFE42_V1: move on even if one question cannot be made or drawn
  const n = ses.count18 + 1;
  for (let i = 0; i < 6; i++) {
    let q = null; const f = ses.flow = ses.flow && Array.isArray(ses.flow.deck) ? ses.flow : { pool: ses.pool, deck: [], last: [], all: 0, at: 0, lap: 0 };
    try { q = flowNext41(f); } catch (e) { console.error('flow42:', e); ses.flow = null; continue; }
    if (!q) break;
    Object.assign(ses,{ko:0,open:0,done:null,qs:[q],i:0,count18:n});
    render(); scrollTo(0,0);
    if (app.querySelector('.qq') && app.querySelector('[data-a=pick],#ans')) return;
  }
  alert('문제를 만들 수 없어요. 다른 범위를 골라 주세요.'); go('units');
}
// IEN_SAFE55_V1: 만든 문제의 표기를 다듬는다. 1x는 x로, 숫자 앞의 짧은 빼기(-)는 −로
const neat55 = (() => { const t = s => typeof s !== 'string' || s.includes('<svg') ? s : s.replace(/(^|[\s(=])-(?=\d)/g, '$1−').replace(/− −(\d+(?:\.\d+)?)/g, '− (−$1)').replace(/(^|[\s(=+−±[>])1(?=(?:x|y|z|t|e<sup>)(?![a-zA-Z]))/g, '$1'); return g => { if (g) for (const o of [g, ...(g.parts || [])]) { for (const k of ['q', 'ko', 'how', 'pr']) if (k in o) o[k] = t(o[k]); if (o.opts) o.opts.forEach(x => { x.t = t(x.t); }); } return g; }; })();
function genNew(f) { let g, k; for (let i = 0; i < 20; i++) { g = neat55(f()); k = sigQ(g); g.fresh = !(S.rq || []).includes(k) && !made.includes(k) && !(g.opts && new Set(g.opts.map(o => o.t)).size < g.opts.length); if (g.fresh) break; } if (g.fresh) made = made.concat(k).slice(-60); return ifyPrecision17(g); }
// 숫자를 읽는 소리에 맞춰 바로 뒤의 조사를 고친다 (4은 → 4는, 2이에요 → 2예요). 분수나 지수처럼 태그가 낀 것은 건드리지 않는다
const nJ = (() => { const B = { 0: 1, 1: 2, 2: 0, 3: 1, 4: 0, 5: 0, 6: 1, 7: 2, 8: 2, 9: 0 }, J = [['은', '는'], ['을', '를'], ['과', '와'], ['이', '가'], ['이에요', '예요'], ['이라서', '라서']], P = {}; J.forEach(x => { P[x[0]] = P[x[1]] = x; });
  return t => typeof t !== 'string' ? t : t.replace(/(^|[^\w.,^/⁄⁰-₉])(\d[\d,]*(?:\.\d+)?)(이에요|예요|이라서|라서|으로|로|은|는|을|를|과|와|이|가)(?=[\s,.)?!]|$)/g, (m, a, n, j) => { const e = B[n.slice(-1)]; return a + n + (j === '로' || j === '으로' ? (e === 1 ? '으로' : '로') : P[j][e ? 0 : 1]); }); })();
const make = key => { const q = make0(key); if (q) for (const o of [q, ...(q.parts || [])]) for (const k of ['ko', 'how', 'pr']) if (typeof o[k] === 'string') o[k] = nJ(o[k]); return q; };
function make0(key) {
  const [uid, kind, name] = key.split(':'), u = BY[uid]; if (!u) return null;
  if (kind === 'g') { if (!GEN[name]) return null; let g = genNew(GEN[name]); if (!g.fresh) for (const o of mix((u.gen || []).filter(x => x !== name && !/^f\d/.test(uid)))) { const h = genNew(GEN[o]); if (h.fresh) { g = h; key = uid + ':g:' + o; break; } } delete g.fresh; return Object.assign({ key, u: uid, num: g.opts || g.parts ? 0 : 1 }, g, g.parts ? { pr: [] } : {}); }
  const q = kind === 'e' ? EASY[uid] && EASY[uid].q[+name] : u.q[+kind]; if (!q) return null;
  return { key, u: uid, q: q[0], ko: q[1], how: q[3], opts: mix(q[2].map((t, i) => ({ t, r: !i }))) };
}
// 덜 본 문제부터. 같은 횟수면 무작위
const newer = ks => ks.map(k => [k, (S.seen[k] || 0) + Math.random() * .9 - (msFav()?.test(k) ? .6 : 0)]).sort((a, b) => a[1] - b[1]).map(x => x[0]); // 자주 놓치는 유형은 조금 먼저
function quiz(u, lv) {
  const E = EASY[u.id], ek = E ? newer(E.q.map((_, i) => u.id + ':e:' + i)) : [];
  // IEN_SAFE61_V1: 이미 본 고정 문제 대신 그때그때 만드는 문제를 넣는다
  const un61 = L => L.filter(k => !S.seen[k]), K61 = newer((u.gen || []).map(g => u.id + ':g:' + g)), say61 = K61.filter(k => /:g:(s[TF](?=[a-z]+\d)|ca_)/.test(k)), ek1 = un61(ek);
  if (lv === 1) return ek1.slice(0, 5).map(make).concat(pick41(say61.concat(K61.filter(k => !(u.hard || []).includes(k.split(':')[2]) && !/:g:(lw_|ck_)/.test(k)), ek), 5 - Math.min(5, ek1.length)));
  if (E && ez() && !okd(u)) { // 처음 만나는 시험 수준: 쉬운 문제 → 객관식 → 상황과 그래프 → 계산 순서
    const g = newer((u.gen || []).map(k => u.id + ':g:' + k)), soft = g.filter(k => /:((ev|gr)[A-Z]|ca_|gq_)/.test(k)).slice(0, 1), calc = g.filter(k => !/:((ev|gr)[A-Z]|ca_|gq_)/.test(k)).slice(0, 1);
    const used = { t: new Set(), n: new Set(), q: new Set() }, one = (L, n) => pick41(L, n, used), fx = newer(u.q.map((_, i) => u.id + ':' + i)), m = 4 - soft.length - calc.length;
    const A = one(ek1.length ? ek1 : say61.concat(ek), 1), D = one(soft, soft.length), C = one(calc, calc.length), B = one(un61(fx).slice(0, m).concat(g.filter(k => !(u.hard || []).includes(k.split(':')[2])), fx), 5 - A.length - C.length - D.length);
    return A.concat(B, D, C);
  }
  // 수학은 쉬운 것부터 풀고 마지막에 여러 단계 문제나 틀린 줄 찾기. 한 번 통과한 단원은 두 개
  const H = u.hard || [], K = g => u.id + ':g:' + g, st0 = newer(u.q.map((_, i) => u.id + ':' + i)), gn = (u.gen || []).length, st = gn > 1 ? st0.filter(k => !S.seen[k]) : st0, gs = newer((u.gen || []).filter(g => !H.includes(g)).map(K)), hd = newer(H.map(K)).slice(0, S.units[u.id]?.ok ? (lpO().n > 2 ? 3 : 2) : 1), n = 5 - hd.length;
  const a = /^(math|tech|fm)$/.test(u.s) ? n - 1 : 3, used = { t: new Set(), n: new Set(), q: new Set() }, last = pick41(hd, hd.length, used);
  return mix(pick41(gs.slice(0, a).concat(st, gs.slice(a), st0.filter(k => !st.includes(k)), hd), 5 - last.length, used)).concat(last);
}
// IEN_SAFE17_V1
const num = t => {
  const s = String(t).replace(/[−–]/g, '-').replace(/[£$%,\s]/g, '');
  const m = /^([+-]?(?:\d+\.?\d*|\.\d+))(?:\/(\d*\.?\d+))?$/.exec(s);
  if (!m) return NaN;
  const a = Number(m[1]), b = Number(m[2] ?? 1);
  return Number.isFinite(a) && Number.isFinite(b) && b > 0 && Number.isFinite(a/b) ? a/b : NaN;
};
// IEN_SAFE61_V1: 학생이 친 답을 읽는다. x = 3, 12.5 cm³, 2×10^-3, 2e-3도 받는다. 뜻이 달라지는 것(3π, 2√5, 3 and 5)은 숫자로 보지 않는다
const numA61 = t => {
  let s = String(t ?? '').trim().replace(/[⁻⁺⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => '^' + [...m].map(c => '⁻⁺⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).map(i => i === 0 ? '-' : i === 1 ? '' : i - 2).join('')).replace(/[−–]/g, '-').replace(/^[A-Za-zθλμσ]{1,3}\s*[=≈]\s*/, '');
  const mx = /^([+-]?)(\d+)\s+(\d+)\/(\d+)$/.exec(s); if (mx) return +mx[4] ? (mx[1] === '-' ? -1 : 1) * (+mx[2] + mx[3] / mx[4]) : NaN; // 대분수 1 1/2
  const v = num(s); if (!isNaN(v)) return v;
  const U = '(?:\\s*(?:%|°\\s*C?|degrees?|rad(?:ians?)?|(?:[kcmdnµμM]?(?:m|g|s|J|V|A|W|N|Pa|mol|L|l|C|Hz)|min|hours?|h|days?|years?|units?|K)(?:\\^?-?[1-3])?)(?:\\s+|/|$))*$', p = new RegExp('^([+-]?[£$]?[\\d.,]+(?:/[\\d.]+)?)(?:\\s*[×x*]\\s*10\\s*\\^?\\s*\\(?([+-]?\\d+)\\)?|[eE]([+-]?\\d+))?' + U).exec(s);
  if (!p) return NaN; const e = p[2] ?? p[3]; return num(p[1]) * (e === undefined ? 1 : 10 ** +e);
};
function begin(item, idx) {
  if (item.k === 'review') return startReview('all', idx);
  if (item.k === 'test') return startTest('all', 10, idx);
  if (item.k === 'work') return KACT.wkopen(item.w);
  if (needsReview(BY[item.u])) return reviewFirst(item.u);
  const lv = low(BY[item.u]) ? 1 : 2;
  ses = { k: 'learn', u: item.u, idx, lv, step: 'read', qs: quiz(BY[item.u], lv), i: 0, n: 0, t0: Date.now() };
  render(); scrollTo(0, 0);
}
function answer(right, got) {
  const q = ses.qs[ses.i]; if (ses.done) return;
  const w = S.wrong[q.key], rev = ses.k === 'review';
  if (q.again) { ses.done = { right, got }; return render(); }
  if (right) ses.n++;
  S.seen[q.key] = (S.seen[q.key] || 0) + 1; sawQ(q);
  const st = S.stat[q.u] = S.stat[q.u] || [0, 0]; st[0]++; if (right) st[1]++; else msQ(q, got);
  if (!right) S.wrong[q.key] = { due: day(1), step: 0, n: (w ? w.n : 0) + 1 };
  else if (w && w.due <= day() && ses.k !== 'learn') { if (w.step + 1 >= GAPS.length) delete S.wrong[q.key]; else S.wrong[q.key] = { due: later(GAPS[w.step + 1], q.key), step: w.step + 1, n: w.n }; }
  if (ses.k === 'test') { ses.ans.push({ right, got }); save(); return step1(); }
  ses.done = { right, got };
  if (rev) {
    if (q.ru) { const t = ses.tl[q.ru] = ses.tl[q.ru] || [0, 0]; t[0]++; if (right) t[1]++; if (t[0] === q.of) unitDone(q.ru, t[1], t[0]); }
    else { if (!ses.cls && !ses.ms) did().wrong++; ses.res.wrong[1]++; if (right) ses.res.wrong[0]++; }
    if (!right) { const a = make(q.key); if (a) ses.qs.push(Object.assign(a, { again: 1 })); }
  }
  save(); render();
}
function finish() {
  const L = S.log[day()] = S.log[day()] || {}, m = Math.min(60, Math.max(1, Math.round((Date.now() - ses.t0) / 60000)));
  if (ses.k === 'learn') {
    const s = BY[ses.u].s, p = ses.n / ses.qs.length, o = S.units[ses.u] || { best: 0, n: 0 };
    if (ses.lv === 1) S.units[ses.u] = Object.assign({}, o, { at: day(), ez: o.ez || p >= PASS ? 1 : 0 });
    else S.units[ses.u] = Object.assign({}, o, { best: Math.max(o.best, p), n: o.n + 1, at: day(), ok: o.ok || p >= PASS ? 1 : 0 });
    if (ses.lv !== 1 && BY[ses.u].sem) {
      for (const k of lpK(BY[ses.u])) { const q = lpO(k).q, x = q[s] = q[s] || [0, 0]; x[0] += ses.n; x[1] += ses.qs.length; }
      if (p >= PASS) { lpMk(BY[ses.u]); const x = S.units[ses.u]; if (o.ok && x.rd && x.rd <= day()) { x.rs = Math.min((x.rs || 0) + 1, 5); x.rd = later(STEP[x.rs], ses.u); x.rf = 0; did().unit++; } } // 다시 통과한 것은 오늘 복습으로도 센다
      lpChk();
    }
    delete S.units[ses.u].skip; if (S.units[ses.u].ok && !o.ok) S.units[ses.u].pd = day();
    seed();
    if (!S.tm) L[s] = (L[s] || 0) + m;
  } else {
    if (ses.kn) knFin();
    else if (ses.lq) { const L = lpO(); ses.lok = ses.lq.filter(u => ses.qs.every((q, i) => q.u !== u || ses.ans[i].right)); L.fa = (L.fa || []).filter(u => !ses.lq.includes(u)); for (const u of ses.lok) { lpMk(BY[u]); S.units[u].at = day(); } lpChk(); replan(); }
    else if (ses.k === 'test') { S.tests = S.tests.concat({ d: day(), s: ses.s, n: ses.qs.length, r: ses.n }).slice(-30); (ses.s === 'all' ? SK : [ses.s]).forEach(s => snapRec(s, '짧은 모의시험')); }
    if (ses.k === 'review') { S.rvd[day()] = 1; for (const d in S.rvd) if (d < day(-60)) delete S.rvd[d]; if (ses.day) S.dr = day(); }
    const c = {}; ses.qs.slice(0, ses.i + 1).forEach(q => { const s = BY[q.u].s; c[s] = (c[s] || 0) + 1; });
    if (!S.tm) for (const s in c) L[s] = Math.round(((L[s] || 0) + m * c[s] / (ses.i + 1)) * 10) / 10;
  }
  const it = S.plan && S.plan.date === day() ? S.plan.items : [];
  const x = ses.kn || ses.lq ? null : it[ses.idx] && (it[ses.idx].u === ses.u) ? it[ses.idx] : it.find(i => !i.done && i.k === ses.k && i.u === ses.u);
  if (x && x.k === ses.k && (ses.k !== 'review' || !total(todo()))) x.done = 1;
  if (it.length && it.every(i => i.done)) L.full = 1;
  if (!ses.kn && (ses.k !== 'review' || m >= 15)) fmCell(ses.k === 'learn' ? BY[ses.u].s : ses.s);
  ses.step = 'end'; ses.m = m; save(); if(ses.k==='learn')poBreak(true); render(); scrollTo(0, 0);
}

/* ---------- 그림 ---------- */
// 과목마다 한 줄. 눈금 하나가 단원 하나
/* === ENG_FIRST_UX_V1: English-first default toggle, Today/Lap/Mock priority, Words favorites-only === */
const engFirst = () => S.cfg?.studyFirst !== 'ify';
// IEN_SAFE29_V1: 순서를 고르면 먼저 할 쪽의 오늘 몫을 끝내야 다른 쪽이 열린다. 고른 적이 없거나 '순서 없이'면 잠그지 않는다. DEV에서는 잠그지 않는다
const ordOf = () => /^(eng|ify)$/.test(S.cfg?.studyFirst || '') ? S.cfg.studyFirst : '';
const engLeft = () => window.ENG_MOD?.kanSummary?.().left || 0;
const ifyLeft = () => (S.log[day()] || {}).full || !S.plan || S.plan.date !== day() ? 0 : S.plan.items.filter(i => !i.done).length; // full: 오늘 몫을 다 한 날. 한 칸 더 해도 다시 잠기지 않는다
const ordLock = k => devOn || !S.cfg ? '' : k === 'ify' && ordOf() === 'eng' && engLeft() ? `영어 ${engLeft()}칸을 끝내면 IFY가 열려요.` : k === 'eng' && ordOf() === 'ify' && ifyLeft() ? `IFY ${ifyLeft()}칸을 끝내면 영어가 열려요.` : '';
const ordStop = k => { const t = ordLock(k); if (t) window.toast(t + ' 순서는 오늘 탭에서 바꿀 수 있어요.'); return !!t; };
window.ORDER29 = { lock: ordLock, stop: ordStop };
// 새 공부를 시작하는 단추만 막는다. 하던 문제, 채점, 과제, 자료 보기는 그대로 된다
const ordGuard = A => { for (const k of ['start', 'unit', 'more', 'rev', 'test', 'voc', 'flow18', 'fcgo', 'fcdeck', 'tfgo', 'czgo', 'tqgo', 'geo', 'hopen', 'hrev', 'padrand', 'padnewv', 'mxnew', 'ms60go', 'fngo', 'lpq', 'kngo', 'kn1', 'knnx', 'pgo', 'pnow', 'wgo']) { const f = A[k]; if (typeof f !== 'function') continue; A[k] = function (v, b) {
  if (k === 'start' && S.plan?.items[+v]?.k === 'work' || k === 'hopen' && S.hv && S.hv.st !== 'end' && S.hv.id === v) return f.call(this, v, b);
  if (ordStop('ify')) return; if (k === 'more') { const L = S.log[day()] = S.log[day()] || {}; L.full = 1; } return f.call(this, v, b); }; } };
const studyOrderBar = () => { if (ADV) return ''; const o = ordOf(), t = ordLock('ify') || ordLock('eng'); return `<div class="row" role="group" aria-label="공부 순서 선택" style="gap:6px;align-items:center"><span class="sm mu">먼저 공부할 순서:</span>${[['', '순서 없이'], ['eng', '영어 먼저'], ['ify', 'IFY 과목 먼저']].map(([v, x]) => `<button type="button" class="chip" data-a="studyfirst" data-v="${v}" aria-pressed="${o === v}">${x}</button>`).join('')}</div>${t ? `<p class="sm" id="ord29">🔒 ${t}</p>` : ''}`; };
function track() {
  const row = s => {
    const us = UNITS.filter(u => u.s === s && u.sem), n = us.filter(ld).length, by = [1, 2].map(k => us.filter(u => u.sem === k)), T = by.map(x => `style="flex:${x.length}"`);
    return `<div class="${s}" role="img" aria-label="${SUBJECTS[s].ko} ${us.length}단원 중 ${n}단원 통과"><div class="hd"><b class="nm">${nmW(s)}</b><span>${n} / ${us.length}단원 · 목표 ${esc(S.cfg.tar[s])}</span></div><div class="se">${by.map((x, k) => `<div ${T[k]}>${x.map(u => `<i class="${ld(u) ? 'f' : S.units[u.id] ? 'h' : ''}"></i>`).join('')}</div>`).join('')}</div>${s === SK[SK.length - 1] ? `<small aria-hidden="true">${by.map((x, k) => `<span ${T[k]}>${k + 1}학기</span>`).join('')}</small>` : ''}</div>`;
  };
  const engR = window.ENG_MOD?.trackRow ? window.ENG_MOD.trackRow() : '', ifyR = SK.map(row).join('');
  return `<div class="trk"><p class="lpt"><b>${lpNm()}</b> <button class="b s" data-a="go" data-v="lap">${lpR() ? '최종 테스트' : '자세히'}</button></p>${engFirst() ? engR + ifyR : ifyR + engR}</div>`;
}
// 그래프를 과목별로 나눈다. 단원 순서대로 보여 준다
const ug = u => (u.graph ? [u.graph] : []).concat(u.gx || []), gun = k => UNITS.filter(u => ug(u).includes(k)); // 단원의 그래프, 그래프의 단원
/* IEN_SAFE39_V1: the monopolistic competition graph (unit e27) was stored in another format, which stopped the review plan.
   AC = 625/Q + 20 + Q/4 and MC = 20 + Q/2. Short run: AR = 90 - 0.75Q, so MC = MR at Q = 35. Long run: AR = 70 - 0.75Q touches AC at Q = 25. */
if (!Array.isArray(GRAPHS.monoComp?.s)) GRAPHS.monoComp = (() => {
  const l = (f, a, b, c, name) => ({ k: 'l', pts: Array.from({ length: 41 }, (_, i) => { const x = a + (b - a) * i / 40; return [x, f(x)]; }), c, name }), d = (x, y, X, Y, old) => ({ k: 'd', x, y, X, Y, old });
  const AC = q => 625 / q + 20 + q / 4, MC = q => 20 + q / 2, AR = a => q => a - .75 * q, MR = a => q => a - 1.5 * q;
  return { t: '독점적 경쟁의 단기 → 장기 균형', x: 'Output', y: 'Cost / revenue', s: [
    { b: '단기: 초과이윤', p: [{ k: 'a', pts: [[0, AR(90)(35)], [35, AR(90)(35)], [35, AC(35)], [0, AC(35)]], c: 'good', name: 'profit' }, l(AR(90), 0, 96, 'dem', 'AR = D'), l(MR(90), 0, 58, 'third', 'MR'), l(MC, 4, 88, 'sup', 'MC'), l(AC, 8.6, 94, 'ink', 'AC'), d(35, MR(90)(35), 'Q₁', '', 1), d(35, AR(90)(35), 'Q₁', 'P₁')], ko: 'MC = MR인 Q₁에서 만들고, 가격은 AR에서 읽어요. P₁이 AC보다 높아서 색칠한 만큼 초과이윤이 생겨요.', en: 'In the short run, price is above average cost, so the firm makes abnormal profit.' },
    { b: '장기: 정상이윤', p: [l(AR(90), 0, 96, 'old', 'AR₁'), l(AR(70), 0, 92, 'dem', 'AR₂ = D₂'), l(MR(70), 0, 45, 'third', 'MR₂'), l(MC, 4, 88, 'sup', 'MC'), l(AC, 8.6, 94, 'ink', 'AC'), d(25, MR(70)(25), 'Q₂', '', 1), d(25, AC(25), 'Q₂', 'P₂')], ko: '새 기업이 들어와 AR과 MR이 왼쪽으로 가요. Q₂에서 AR이 AC에 닿아 정상이윤만 남아요. P₂가 MC보다 높고, AC의 가장 낮은 점보다 왼쪽이라 잉여 생산능력이 남아요.', en: 'Entry shifts AR to the left until it touches AC, so only normal profit remains.' }] };
})();
/* IEN_SAFE49_V1: four units (e27, c41, c42, c43) had their lesson text in another format, so the lesson and its recall questions stopped. Same text, usual format.
   q: the section each old question belongs to. Questions keep their places, and the first one, which never appeared, comes last. */
for (const [id, F] of Object.entries({"e27":{"g":"조금씩 다른 물건을 파는 기업이 많고 들어오기도 쉬운 시장이에요. 그래서 단기에는 초과이윤이 나도 장기에는 정상이윤만 남아요.","h":["독점적 경쟁의 조건 네 가지","단기: 초과이윤","장기: 정상이윤만 남아요","효율적일까","경합시장"],"q":[3,4,0,2],"x":[["A hairdresser in monopolistic competition sells 200 haircuts a week at £12. Average cost is £9. Calculate the supernormal profit and explain what happens in the long run. (4 marks)","초과이윤 계산과 장기 변화",[["Supernormal profit = (£12 − £9) × 200 = £600 a week.","(AR − AC) × Q예요."],["The profit attracts new firms because barriers to entry are low.","진입이 쉬워요."],["Each existing firm loses some customers, so its AR and MR shift to the left.","수요가 나뉘어요."],["Entry stops when AR = AC, so only normal profit remains.","장기 균형이에요."]]],["Evaluate the view that monopolistic competition is inefficient. (essay plan)","에세이 뼈대",[["In the long run P > MC, so the market is not allocatively efficient.","① 배분적 비효율."],["Output is below the level where AC is lowest, so there is excess capacity.","② 생산적 비효율."],["However, consumers gain variety and firms have a reason to improve their products.","③ 반대쪽. 다양성과 혁신."],["The welfare loss may be small if there are many close substitutes.","④ 정도를 따져요."],["Overall, it depends on how much consumers value choice over lower prices.","⑤ 조건을 붙인 결론."]]]]},"c41":{"g":"벤젠은 전자가 고리 전체에 퍼져 있어서 아주 안정해요. 그래서 첨가 반응보다 치환 반응을 해요.","h":["벤젠은 왜 안정할까","친전자성 치환의 세 단계","첨가 중합과 축합 중합","아미노산의 세 모습"],"q":[1,2,3,0],"x":[["Explain why benzene undergoes substitution rather than addition. (3 marks)","치환 반응을 하는 까닭",[["The π electrons are delocalised over the whole ring.","비편재화."],["This makes benzene about 152 kJ mol⁻¹ more stable than the Kekulé structure.","안정한 정도를 숫자로."],["Addition would break the delocalised system, but substitution keeps it.","결론."]]],["Write equations to show how the electrophile forms in the nitration of benzene and how it reacts. (3 marks)","나이트로화 반응식",[["HNO₃ + 2H₂SO₄ → NO₂⁺ + 2HSO₄⁻ + H₃O⁺","친전자체 NO₂⁺를 만들어요."],["C₆H₆ + NO₂⁺ → C₆H₅NO₂ + H⁺","고리의 H가 바뀌어요."],["H⁺ + HSO₄⁻ → H₂SO₄","황산이 다시 생기니까 촉매예요."]]]]},"c42":{"g":"전이금속 이온은 d 오비탈이 덜 차 있어요. 그래서 색이 있고, 산화수가 여러 가지고, 촉매로도 잘 쓰여요.","h":["전자배치: 4s부터 빼요","전이금속인지 가려내기","착이온 읽는 법","왜 색이 보일까"],"q":[3,2,4,1],"more":[["촉매로도 써요",["산화수를 여러 가지로 바꿀 수 있고 표면에 기체를 붙잡을 수 있어서 촉매로 좋아요.","<b>불균일 촉매</b>는 반응물과 상태가 달라요. 하버 공정의 철(Fe), 접촉 공정의 산화바나듐(V)(V₂O₅)이 예예요. 기체가 표면에 붙고, 결합이 약해지고, 반응한 다음 떨어져요.","<b>균일 촉매</b>는 반응물과 상태가 같아요. Fe²⁺와 Fe³⁺처럼 산화수가 바뀌면서 활성화 에너지가 낮은 길을 만들어요."]]],"x":[["Deduce the oxidation state and the coordination number of cobalt in [Co(NH₃)₄Cl₂]⁺. (2 marks)","산화수와 배위수",[["NH₃ has no charge and each Cl⁻ has a charge of −1.","리간드의 전하부터 봐요."],["x + 4(0) + 2(−1) = +1, so x = +3.","산화수는 +3이에요."],["4 + 2 = 6 coordinate bonds, so the coordination number is 6.","모양은 팔면체예요."]]],["Explain why [Cu(H₂O)₆]²⁺ is coloured but [Zn(H₂O)₆]²⁺ is colourless. (4 marks)","색이 있고 없는 까닭",[["Cu²⁺ is [Ar]3d⁹, so its d sub-shell is only partly filled.","빈자리가 있어요."],["The ligands split the d orbitals into two energy levels.","ΔE가 생겨요."],["An electron absorbs visible light and moves to the higher level. The remaining light is transmitted.","흡수하지 않은 색이 보여요."],["Zn²⁺ is [Ar]3d¹⁰. Its d sub-shell is full, so no d–d transition is possible.","그래서 색이 없어요."]]]]},"c43":{"g":"녹색 화학은 버리는 원자를 처음부터 줄이는 화학이에요. 원자 경제성으로 얼마나 아끼는지 재요.","h":["원자 경제성 계산","원자 경제성과 수득률은 달라요","온실효과의 원리","에너지 기술 견주기"],"q":[2,3,1,0],"x":[["Iron is made by Fe₂O₃ + 3CO → 2Fe + 3CO₂. Calculate the atom economy for iron. (Ar: Fe 55.8, O 16.0, C 12.0) (2 marks)","원자 경제성",[["Mass of desired product = 2 × 55.8 = 111.6","계수 2를 꼭 곱해요."],["Total mass of reactants = 159.6 + 3 × 28.0 = 243.6","Fe₂O₃는 159.6, CO는 28.0이에요."],["Atom economy = 111.6 ÷ 243.6 × 100 = 45.8%",""]]],["Explain how carbon dioxide causes the greenhouse effect. (3 marks)","온실효과",[["The Earth's surface absorbs sunlight and emits infrared radiation.","지표면이 적외선을 내보내요."],["The bonds in CO₂ absorb some of this infrared radiation and vibrate more.","CO₂가 흡수해요."],["Energy is given out again in all directions, including back towards the surface.","그래서 아래쪽 공기가 따뜻해져요."]]]]}})) {
  const L = LESSONS[id], Q = CORE[id]; if (!L) continue;
  if (!L.secs) { L.secs = (L.steps || []).map((t, i) => [F.h[i] || (i + 1) + '단계', (i ? [] : L.why ? [L.why] : []).concat(t.replace(/^[^:：]{2,24}:\s*/, '')).map(t => t.replace(/\([ec]\d+\)/g, ''))]).concat(F.more || []); L.ex = F.x; L.miss = L.miss || []; if (typeof L.essay === 'string') L.essay = [L.essay]; }
  if (Array.isArray(Q?.[0])) CORE[id] = [F.g].concat(Q.slice(1).concat([Q[0]]).map((c, i) => [F.q[i] || 0, c[0], c[1]]));
}
/* IEN_SAFE56_V1: 단원마다 견주는 표와 확인 질문을 뒤에 더한다 (lesson55.js) */
if (typeof addLes55 === 'function') addLes55(LESSONS, CORE);
const gsub = k => GRAPHS[k].base ? (GRAPHS[k].base === 1 ? 'base' : GRAPHS[k].base) : (gun(k)[0] || { s: ALLU.some(u => ug(u).includes(k)) ? '' : 'econ' }).s;
const glist = g => [...new Set(UNITS.flatMap(ug).concat(Object.keys(GRAPHS)))].filter(k => gsub(k) === g);
const gbox = id => { const g = GRAPHS[id]; if (!g || !g.s?.length) return ''; const i = Math.min(gi[id] || 0, g.s.length - 1), s = g.s[i]; return `<div class="gap" data-gbox="${id}">${drawGraph(g, i)}<div class="row">${g.s.map((x, j) => `<button type="button" class="chip" data-a="scene" data-v="${id}:${j}" aria-pressed="${j === i}">${esc(x.b)}</button>`).join('')}</div><p>${esc(s.ko)}</p><p class="en" lang="en">${esc(s.en)}</p></div>`; };

const why1 = (id, en) => (WMEAN[id + '|' + whyK(en)] || '').replace(/\^\(([^)]*)\)/g, '<sup>$1</sup>'), whyX = x => x.us.map(u => why1(u.id, x.en)).find(Boolean) || ''; // 단어 풀이
const wordsDl = (a, id) => `<dl class="terms">${a.map(([x, y]) => { const w = why1(id, x); return `<div><dt lang="en" style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap"><span>${x}</span>${sayB(x, '듣기')}</dt><dd>${y}${w ? `<p class="mu sm">${w}</p>` : ''}</dd></div>`; }).join('')}</dl>`;
// 쉬운 단계의 설명: 이야기, 이것만, 단어 다섯 개
const easyRead = u => { const E = EASY[u.id], pre = (PRE[u.id] || []).filter(i => !okd(BY[i])); return `<section class="w"><div class="study ${u.s}"><div><p class="nm">${SUBJECTS[u.s].ko} · 쉬운 단계</p><h1>${u.t}</h1></div>${okd(u) ? '' : `<div>${knB(u)}</div>`}${pre.length ? `<p class="mu">먼저 알면 좋은 단원: ${pre.map(i => `<button class="b s" data-a="unit" data-v="${i}">${BY[i].t}</button>`).join(' ')}</p>` : ''}
  <div class="sec"><h2>이야기로 시작해요</h2>${E.st.map(p => `<p>${p}</p>`).join('')}</div><div class="sum sec"><h2>오늘은 이것만 알면 돼요</h2><ul>${E.know.map(x => `<li>${x}</li>`).join('')}</ul></div>
  ${E.g && GRAPHS[E.g[0]]?.s?.[E.g[1]] ? `<div class="sec"><h2>그림 한 장</h2>${drawGraph(GRAPHS[E.g[0]], E.g[1])}<p>${GRAPHS[E.g[0]].s[E.g[1]].ko}</p></div>` : ''}<div class="gap"><h2>먼저 외울 단어 다섯 개</h2>${wordsDl(E.w.map(i => u.terms[i]), u.id)}</div>
  <div class="row"><button class="b p" data-a="quiz">쉬운 문제 풀기</button><button class="b" data-a="lv" data-v="2">시험 수준 설명 보기</button></div></div></section>`; };
// 수학이 아닌 과목은 처음 만날 때 심화 설명을 접어 둔다
const fold = u => EASY[u.id] && ez() && !okd(u);
const more = (t, h) => h ? `<details class="more"><summary>${t}</summary><div class="gap">${h}</div></details>` : '';
const secs = a => a.map(([t, ps]) => `<div class="sec"><h2>${t}</h2>${ps.map(p => /^<(span class="mx"|table)/.test(p) ? `<div>${p}</div>` : `<p>${p}</p>`).join('')}</div>`).join('');
/* 설명을 한 부분씩 보여 준다. ses.rd: 펼친 부분 수, ses.xs: 예제마다 펼친 줄 수. S.cfg.all이면 한꺼번에 */
const chk = (u, i) => ((CORE[u.id] || []).slice(1)).filter(c => c[0] === i).map(c => `<div class="chk"><p><b>멈춰서 답해 보기</b></p><p>${c[1]}</p><details><summary>말로 답했으면 확인하기</summary><p>${c[2]}</p></details></div>`).join('');
function steps(u) { // [제목, 내용]
  const L = LESSONS[u.id], li = a => a.map(x => `<li>${x}</li>`).join(''), one = i => secs([L.secs[i]]) + chk(u, i), n = fold(u) ? L.core || 3 : L.secs.length, o = L.secs.slice(0, n).map((x, i) => [x[0], one(i)]);
  if (n < L.secs.length) o.push(['더 깊이', more(`더 깊이: ${L.secs.slice(n).map(x => x[0]).join(', ')}`, L.secs.slice(n).map((_, i) => one(n + i)).join(''))]);
  if (u.graph) o.push([u.sem ? '그래프로 보기' : '그림으로 보기', `<div class="sec"><h2>${u.sem ? '그래프로' : '그림으로'} 보기</h2><p class="mu">버튼을 누르기 전에 어디로 움직일지 먼저 말해 보세요.</p>${(L => fold(u) && L.length > 1 ? L[0] + more(`그래프 ${L.length - 1}개 더 보기`, L.slice(1).join('')) : L.join(''))(ug(u).map((k, i, L) => `${L.length > 1 ? `<h3 style="margin-top:${i ? 22 : 0}px">${GRAPHS[k].t}</h3>` : ''}${gbox(k)}`))}</div>`]);
  const m = /^(math|tech|fm)$/.test(u.s) || !u.sem, xs = ses.xs || {};
  o.push([m ? '예제 따라 풀기' : '답안 쓰기', `<div class="sec"><h2>${m ? '예제 따라 풀기' : '답안은 이렇게 써요'}</h2><p class="mu">먼저 종이에 직접 해 보고, 막히면 한 줄씩 열어 보세요.</p>${L.ex.map(([q, ko, st], k) => { const v = S.cfg.all ? st.length : xs[k] || 0; return `<div class="ex" data-x="${k}"><p class="qq" style="font-size:18px" lang="en">${q}</p><p class="mu sm">${ko}</p><ol>${st.map(([a, w], i) => `<li${i < v ? '' : ' hidden'}><b>${a}</b>${w ? `<span class="mu">${w}</span>` : ''}</li>`).join('')}</ol>${v < st.length ? `<div class="row"><button class="b s" data-a="exn" data-v="${k}">${v ? '다음 줄 보기' : '첫 줄 보기'}</button><button class="b s" data-a="exn" data-v="${k}:all">전부 보기</button></div>` : ''}</div>`; }).join('')}</div>`]);
  o.push(['자주 하는 실수', `<div class="mis sec"><h2>자주 하는 실수</h2><ul>${li(L.miss)}</ul></div>${L.essay ? `<div class="sec"><h2>${/^(chem|bio)$/.test(u.s) ? '긴 답안' : /^(econ|biz)$/.test(u.s) ? '에세이' : '풀이'}에서 점수를 더 받으려면</h2><ul>${li(L.essay)}</ul></div>` : ''}${L.jour ? `<div class="sum sec"><h2>성찰 일지 생각거리</h2><p>있었던 일 → 배운 이론으로 설명 → 내가 깨달은 것 → 다음에 할 일 순서로 쓰면 짜임새가 생겨요. 350~400단어가 기준이고, 내용은 꼭 내 경험이어야 해요.</p><ul>${li(L.jour)}</ul></div>` : ''}`]);
  return o;
}
/* IEN_SAFE61_V1: 개념 목차. n은 지금 보는 단계다. 앞 단계를 누르면 뒤 단계는 다시 접힌다 */
const roadM = (T, n) => { const N = T.length, pct = Math.round((n / Math.max(1, N)) * 100); return N > 1 ? `<div class="cmap gap"><div class="hd2"><span class="sm"><b>개념 목차</b> · ${n} / ${N}단계</span><span class="sm mu tn">${pct}%</span></div><div class="qbar" aria-hidden="true"><i style="width:${pct}%"></i></div><div class="row" style="gap:6px">${T.map(([ti], i) => `<button type="button" class="chip sm${i < n ? ' on' : ''}${i === n - 1 && !S.cfg.all ? ' cur' : ''}" data-a="rjump" data-v="${i}">${i + 1}. ${esc(ti)}</button>`).join('')}</div></div>` : ''; };
/* === STUDY_OVERHAUL_V2 === */
function lesson(u, rest) {
  const T = steps(u), N = T.length, n = S.cfg.all ? N : Math.min(N, ses.rd = ses.rd || 1), C = CORE[u.id];
  const roadmap = roadM(T, n);
  const blueprint = u.body && u.body.length ? `<div class="cblue gap"><div class="hd2"><h3>이 단원 핵심 개념 ${u.body.length}가지</h3>${FML[u.id] ? `<button type="button" class="b s" data-a="fopen" data-v="${u.id}">공식표 보기</button>` : ''}</div><ol class="cbl">${u.body.map(b => `<li>${b}</li>`).join('')}</ol></div>` : '';
  return `<div class="row"><button class="b s" data-a="quiz">설명 건너뛰고 문제 풀기</button>${knB(u)}</div>${C ? `<div class="gist"><p class="sm mu">한마디로</p><p>${C[0]}</p></div>` : ''}${roadmap}${blueprint}<div class="row" role="group" aria-label="읽는 방법"><button class="chip" data-a="rall" data-v="0" aria-pressed="${!S.cfg.all}">하나씩</button><button class="chip" data-a="rall" data-v="1" aria-pressed="${!!S.cfg.all}">한꺼번에</button></div>
  ${T.map(([, h], i) => `<div class="stp" data-st="${i}" tabindex="-1"${i < n ? '' : ' hidden'}>${h}</div>`).join('')}
  <div id="rn">${rnav(u, T, n)}</div><div class="study" id="rest" style="padding:0"${n < N ? ' hidden' : ''}>${rest}</div>`;
}
const askB = v => `<button class="b s" data-a="askc" data-v="${v}">어려워요, 물어볼 글 복사</button>`;
const rnav = (u, T, n) => n < T.length ? `<div class="rnv"><p class="sm mu">${n} / ${T.length} · 다음: ${T[n][0]}</p><div class="row"><button class="b p" data-a="rnext">이해했어요, 다음</button>${askB(n - 1)}</div><div id="askm"></div></div>` : `<div class="rnv"><div class="row">${askB(S.cfg.all ? -1 : n - 1)}</div><div id="askm"></div></div>`;


/* ---------- 이미 아는 단원 ----------
   먼저 배우고 온 사람은 아는 단원을 고르고, 단원마다 확인 시험 KNN문제를 본다. KNP개를 맞히면 배우지 않고 통과한다(S.units[id].skip). 일주일 뒤 복습에 한 번 나와서 다시 확인한다.
   S.kn: 확인할 단원들. S.knt: {d 날, c{단원: 오늘 본 횟수}} 하루 KNT번까지. knS: 고르는 중인 단원들(Set) */
const KNN = 6, KNP = 5, KNT = 2; let knS = null;
const knT = id => S.knt && S.knt.d === day() ? S.knt.c[id] || 0 : 0, knOk = id => !!BY[id] && ACTU.has(id) && !ld(BY[id]), knQ = () => (S.kn || []).filter(id => knOk(id) && knT(id) < KNT);
// 시험 수준에서만 고른다. 덜 본 것부터, 어려운 것 하나는 꼭 넣고 마지막에 묻는다
function knQs(u) {
  const H = u.hard || [], K = g => u.id + ':g:' + g, hx = u.hx || 1e9, st = u.q.map((_, i) => i), hd = newer(H.map(K).concat(st.filter(i => i >= hx).map(i => u.id + ':' + i))).slice(0, 1), gs = newer((u.gen || []).filter(g => !H.includes(g)).map(K)), sq = newer(st.map(i => u.id + ':' + i).filter(k => !hd.includes(k))), n = KNN - hd.length;
  const a = /^(econ|biz|bio)$/.test(u.s) ? 2 : 3, used = { t: new Set(), n: new Set(), q: new Set() }, last = pick41(hd, 1, used), ez0 = EASY[u.id] ? newer(EASY[u.id].q.map((_, i) => u.id + ':e:' + i)) : [];
  return mix(pick41(gs.slice(0, a).concat(sq.filter(k => !S.seen[k]), gs.slice(a), ez0.filter(k => !S.seen[k]), sq, ez0), KNN - last.length, used)).concat(last);
}
function knStart(id) {
  if (needsReview(BY[id])) return reviewFirst(id, 'kn1');
  const u = BY[id], qs = knQs(u); if (!qs.length) return; const c = S.knt && S.knt.d === day() ? S.knt.c : {}; S.knt = { d: day(), c: { ...c, [id]: (c[id] || 0) + 1 } }; save();
  ses = { k: 'test', kn: id, s: u.s, idx: -1, from: 'units', qs, i: 0, n: 0, step: 'quiz', t0: Date.now(), ans: [], lim: /^(econ|biz|bio)$/.test(u.s) ? 8 : 12, w0: Object.keys(S.wrong) }; render(); scrollTo(0, 0);
}
function knFin() { // finish에서 부른다
  const id = ses.kn, o = S.units[id] || { best: 0, n: 0 }; ses.pass = ses.n >= Math.min(KNP, ses.qs.length); S.kn = (S.kn || []).filter(x => x !== id);
  if (ses.pass) { S.units[id] = { ...o, best: Math.max(o.best || 0, ses.n / ses.qs.length), at: day(), ok: 1, ...(o.ok ? {} : { skip: 1 }) }; lpMk(BY[id]); seed(); lpChk(); replan(); }
  else if (!o.n) for (const q of ses.qs) if (!ses.w0.includes(q.key)) delete S.wrong[q.key]; // 아직 안 배운 단원이면 틀린 문제를 복습에 쌓지 않는다. 단원에서 배운다
}
const knB = u => okd(u) ? '' : `<button class="b s" data-a="kn1" data-v="${u.id}"${knT(u.id) >= KNT ? ' disabled' : ''}>${knT(u.id) >= KNT ? '확인 시험은 내일 또' : '이미 알아요, 확인 시험'}</button>`;
const knBar = () => { const n = knS.size; return `<span><b>${n}단원</b> 골랐어요${n ? ` <span class="sm">· 약 ${n * 4}분, 나눠서 봐도 돼요</span>` : ''}</span><div class="row" style="gap:8px"><button class="b p" data-a="kngo"${n ? '' : ' disabled'}>확인 시험 보기</button><button class="b s" data-a="knno">취소</button></div>`; };
const knBox = () => { const Q = knQ(); return knS ? `<div class="start gap" id="knb"><h3>아는 단원을 모두 체크하세요</h3><p>단원마다 <b>${KNN}문제 확인 시험</b>을 보고, <b>${KNP}개</b>를 맞히면 안 배우고 넘어가요. 문제는 볼 때마다 바뀌어요. 헷갈리는 단원도 체크해 보세요. 시험에서 걸러 줘요.</p></div>` : Q.length ? `<div class="start gap" id="knb"><p>확인할 단원이 <b>${Q.length}개</b> 남아 있어요: ${Q.slice(0, 4).map(i => BY[i].t).join(', ')}${Q.length > 4 ? ' …' : ''}</p><div class="row"><button class="b s" data-a="knsel">다시 고르기</button><button class="b s q" data-a="kncl">목록 비우기</button></div></div>` : ''; };
const badL = () => ses.qs.map((q, i) => [q, ses.ans[i]]).filter(x => x[1] && !x[1].right).map(([q, a]) => `<div class="ex ${BY[q.u].s}"><div class="qq" style="font-size:18px" lang="en">${q.q}</div>${q.parts ? partsView(q, 1) : `<p><b>정답: ${q.num ? mA61(q) : q.opts.find(o => o.r).t}</b>${a.got != null ? `<span class="mu"> · 내 답: ${q.num ? esc(a.got) : q.opts[a.got].t}</span>` : ''}</p><p class="mu">${q.how}</p>`}${rpB('q|' + q.key)}</div>`).join('');
function knEnd() {
  const u = BY[ses.kn], N = ses.qs.length, Q = knQ().filter(i => i !== u.id), nx = Q[0], bad = badL(), left = KNT - knT(u.id);
  return `<div class="top"><div class="w"><button class="b s" data-a="quit">닫기</button></div></div><section class="w"><div class="study ${u.s}"><div><p class="nm">확인 시험 · ${u.t}</p><h1>${ses.pass ? '아는 단원이에요. 넘어갈게요' : '이 단원은 한 번 배우고 가요'}</h1></div><p><b>${N}문제 중 ${ses.n}개</b>를 맞혔어요. ${ses.pass ? '통과한 단원으로 표시했고, 오늘 계획에서도 뺐어요. 일주일 뒤 복습에 한 번 나와서 잊지 않았는지 확인해요.' : `${KNP}개부터 넘어갈 수 있어요. 틀린 문제를 보고 어디가 비었는지 확인하세요. ${left > 0 ? '오늘 한 번 더 볼 수 있고, 새 문제가 나와요.' : '내일 새 문제로 다시 볼 수 있어요.'}`}</p>
  <div class="row">${nx ? `<button class="b p" data-a="knnx">다음: ${BY[nx].t}</button>` : ''}${ses.pass ? '' : `<button class="b ${nx ? '' : 'p'}" data-a="unit" data-v="${u.id}">이 단원 배우기</button>${left > 0 ? `<button class="b" data-a="kn1" data-v="${u.id}">새 문제로 다시 보기</button>` : ''}`}<button class="b s" data-a="quit">단원 목록으로</button></div>${nx ? `<p class="sm mu">확인할 단원이 ${Q.length}개 남았어요. 지금 닫아도 단원 탭에서 이어서 할 수 있어요.</p>` : ''}${bad ? `<div class="sec"><h2>틀린 문제</h2>${bad}</div>` : '<p>전부 맞혔어요.</p>'}</div></section>`;
}
const KNI = '<svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10" cy="10" r="7.8"/><path d="M6.6 10.3l2.4 2.4 4.5-5"/></svg>';
const KNACT = {
  knsel() { if (view !== 'units') go('units'); knS = new Set(knQ()); render(); document.getElementById('knb')?.scrollIntoView({ block: 'start' }); },
  knno() { knS = null; const y = scrollY; render(); scrollTo(0, y); }, kncl() { S.kn = []; save(); const y = scrollY; render(); scrollTo(0, y); },
  knall(v) { const [s, k] = v.split('|'), us = UNITS.filter(u => u.s === s && inR(u) && u.sem === +k && knOk(u.id) && knT(u.id) < KNT), on = !us.every(u => knS.has(u.id)); us.forEach(u => on ? knS.add(u.id) : knS.delete(u.id)); const y = scrollY; render(); scrollTo(0, y); app.querySelector(`[data-a=knall][data-v="${v}"]`)?.focus({ preventScroll: true }); },
  kngo() { if (!knS || !knS.size) return; S.kn = UNITS.filter(u => knS.has(u.id)).map(u => u.id); knS = null; save(); KNACT.knnx(); },
  knnx() { const q = knQ(); q.length ? knStart(q[0]) : go('units'); }, kn1(v) { if (knOk(v) && knT(v) < KNT) knStart(v); }
};
/* ---------- 수학 시작 위치 찾기 (PLACE_V2_ADAPTIVE_AUDITED) ---------- */
// 적응형 이진 탐색 + 영역별 구멍 진단 + 무제한 파라미터 생성기(PL_GEN_V2)
const PLG = {
  f11: [['bAngle', 'zAng', 'zIso', 'plLine', 'bTri', 'plTriH', 'zsCub.0'], ['bPyth', 'bPyth2', 'zPyt', 'zSim', 'zSemi', 'plCirc', 'zsCub.1', 'zsCone.0', 'zsCyl.0']],
  f13: [['uLen', 'plTime', 'plEst'], ['uArea', 'uSf', 'plKmh']], f14: [['uFn', 'plFh', 'plFpt'], ['uFnx', 'plFc', 'plFd']], f15: [['uTab', 'plTop', 'plPart'], ['uRate', 'plTank', 'plPred']], f16: [['uIneq', 'plInt'], ['uIneqN', 'plCount']],
  tb1: [['uAlgF', 'plOver'], ['uAlgE', 'plOver2']], tb2: [['uCsq', 'uMinv', 'plVx'], ['plMin', 'plLead']], tb3: [['uTrE', 'plTr30'], ['uTrS', 'plTh']], tb4: [['uIdx', 'plNeg'], ['uLogv', 'plFi']], tb5: [['uDif', 'plDk', 'plVel'], ['uInt', 'plFlat', 'plArea']]
};
const _plR = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const _plP = a => a[Math.floor(Math.random() * a.length)];
const _plNz = (a, b) => { let v = 0; while (!v) v = _plR(a, b); return v; };
const _plSgn = (n, x) => (n === 1 ? '+' + x : n === -1 ? '−' + x : n > 0 ? '+' + n + x : '−' + Math.abs(n) + x);
const _plCst = n => (n === 0 ? '' : n > 0 ? ' + ' + n : ' − ' + Math.abs(n));
const _plSub = { 2: '₂', 3: '₃', 5: '₅', 10: '₁₀' };
const PL_GEN_V2 = {
  plv_neg() {
    const a = _plR(-9, 9), b = _plR(2, 6), c = _plR(-7, -2), d = _plNz(-8, 8);
    const ans = a - b * c + d;
    return { q: `Calculate ${a} − ${b} × (${c})${_plCst(d)}`, ko: `${a} − ${b} × (${c})${_plCst(d)}의 값을 구하세요.`, a: ans, how: `곱셈부터 계산하면 −${b} × (${c}) = ${-b * c}이고, ${a} + ${-b * c}${_plCst(d)} = ${ans}이에요.`, num: 1 };
  },
  plv_frac() {
    const d = _plP([2, 3, 4, 5, 6, 8]), k = _plR(2, 6), n1 = _plR(1, d - 1), n2 = _plR(1, 9);
    const ans = k * n1 + n2;
    return { q: `Calculate ${k * d} × (${n1}/${d}) + ${n2}`, ko: `${k * d} × (${n1}/${d}) + ${n2}의 값을 구하세요.`, a: ans, how: `${k * d} ÷ ${d} = ${k}이므로 ${k} × ${n1} + ${n2} = ${ans}이에요.`, num: 1 };
  },
  plv_pct() {
    const p = _plP([5, 10, 15, 20, 25, 30, 40, 50]), base = _plR(4, 25) * 20, up = _plP([1, -1]);
    const ans = Math.round(base * (100 + up * p) / 100);
    return { q: `${up > 0 ? 'Increase' : 'Decrease'} ${base} by ${p}%.`, ko: `${base}를 ${p}% ${up > 0 ? '늘린' : '줄인'} 값을 구하세요.`, a: ans, how: `${base} × ${(100 + up * p) / 100} = ${ans}이에요.`, num: 1 };
  },
  plv_ratio() {
    let a = _plR(2, 7), b = _plR(2, 7); while (a === b) b = _plR(2, 7);
    const k = _plR(3, 14), tot = (a + b) * k, ans = Math.max(a, b) * k;
    return { q: `Divide ${tot} in the ratio ${a} : ${b}. Find the larger share.`, ko: `${tot}을 ${a} : ${b}로 나눌 때 큰 쪽의 값을 구하세요.`, a: ans, how: `전체 ${a + b}칸 중 1칸은 ${tot} ÷ ${a + b} = ${k}이고, 큰 쪽은 ${Math.max(a, b)} × ${k} = ${ans}이에요.`, num: 1 };
  },
  plv_idx() {
    const m = _plR(3, 9), n = _plR(2, 7), k = _plR(1, m + n - 1), ans = m + n - k;
    return { q: `Write x<sup>${m}</sup> × x<sup>${n}</sup> ÷ x<sup>${k}</sup> as x<sup>p</sup>. Find p.`, ko: `x<sup>${m}</sup> × x<sup>${n}</sup> ÷ x<sup>${k}</sup>를 x<sup>p</sup> 꼴로 쓸 때 p의 값을 구하세요.`, a: ans, how: `곱셈은 지수를 더하고 나눗셈은 빼므로 ${m} + ${n} − ${k} = ${ans}이에요.`, num: 1 };
  },
  plv_sub() {
    const a = _plR(2, 5), b = _plNz(-6, 6), c = _plNz(-9, 9), x = _plNz(-4, 4), y = _plNz(-5, 5);
    const ans = a * x * x + b * y + c;
    return { q: `Given x = ${x} and y = ${y}, find ${a}x² ${b > 0 ? '+ ' + b : '− ' + Math.abs(b)}y${_plCst(c)}.`, ko: `x = ${x}, y = ${y}일 때 ${a}x² ${b > 0 ? '+ ' + b : '− ' + Math.abs(b)}y${_plCst(c)}의 값을 구하세요.`, a: ans, how: `x² = ${x * x}이므로 ${a}(${x * x}) + (${b})(${y}) + (${c}) = ${ans}이에요.`, num: 1 };
  },
  plv_exp() {
    const a = _plR(2, 6), b = _plR(1, 5), c = _plNz(-6, 6), d = _plNz(-5, 5), e = _plR(1, 5), f = _plNz(-6, 6);
    const ans = a * b + d * e;
    const t2 = d > 0 ? `+ ${d}` : `− ${Math.abs(d)}`;
    return { q: `Expand and simplify ${a}(${b === 1 ? '' : b}x${_plCst(c)}) ${t2}(${e === 1 ? '' : e}x${_plCst(f)}). What is the coefficient of x?`, ko: `${a}(${b === 1 ? '' : b}x${_plCst(c)}) ${t2}(${e === 1 ? '' : e}x${_plCst(f)})를 전개해 정리할 때 x의 계수를 구하세요.`, a: ans, how: `x항만 모으면 ${a * b}x + (${d * e}x) = ${ans ? ans + 'x' : 0}이므로 계수는 ${ans}이에요.`, num: 1 };
  },
  plv_lin() {
    const x = _plNz(-7, 8), a = _plR(2, 6); let c = _plR(1, 5); while (c === a) c = _plR(1, 5);
    const b = _plNz(-5, 5), d = a * (x + b) - c * x;
    return { q: `Solve ${a}(x${_plCst(b)}) = ${c === 1 ? '' : c}x${_plCst(d)}`, ko: `방정식 ${a}(x${_plCst(b)}) = ${c === 1 ? '' : c}x${_plCst(d)}에서 x를 구하세요.`, a: x, how: `${a}x${_plCst(a * b)} = ${c}x${_plCst(d)}를 정리하면 ${a - c}x = ${d - a * b}이므로 x = ${x}이에요.`, num: 1 };
  },
  plv_sim() {
    const x = _plNz(-4, 7), y = _plNz(-4, 7), a = _plR(2, 5), s = x + y, t = a * x + y;
    return { q: `Solve simultaneously: x + y = ${s} and ${a}x + y = ${t}. Find x.`, ko: `연립방정식 x + y = ${s}, ${a}x + y = ${t}에서 x의 값을 구하세요.`, a: x, how: `둘째 식에서 첫째 식을 빼면 ${a - 1}x = ${t - s}이므로 x = ${x}이에요.`, num: 1 };
  },
  plv_quad() {
    const r1 = _plR(1, 9), r2 = -_plR(1, 8), b = -(r1 + r2), c = r1 * r2;
    const bx = b === 0 ? '' : ' ' + _plSgn(b, 'x');
    return { q: `Find the positive solution of x²${bx}${_plCst(c)} = 0.`, ko: `이차방정식 x²${bx}${_plCst(c)} = 0의 양수 해를 구하세요.`, a: r1, how: `(x − ${r1})(x + ${-r2}) = 0으로 인수분해되므로 양수 해는 ${r1}이에요.`, num: 1 };
  },
  plv_grad() {
    const m = _plP([-4, -3, -2, -1, 1, 2, 3, 4, 5]), dx = _plR(2, 6), x1 = _plR(-4, 4), y1 = _plR(-6, 6);
    const x2 = x1 + dx, y2 = y1 + m * dx;
    return { q: `Find the gradient of the straight line through (${x1}, ${y1}) and (${x2}, ${y2}).`, ko: `두 점 (${x1}, ${y1})과 (${x2}, ${y2})를 지나는 직선의 기울기를 구하세요.`, a: m, how: `기울기는 (${y2} − (${y1})) ÷ (${x2} − (${x1})) = ${m * dx} ÷ ${dx} = ${m}이에요.`, num: 1 };
  },
  plv_geo() {
    if (Math.random() < 0.5) {
      const [p, q, r] = _plP([[3, 4, 5], [5, 12, 13], [8, 15, 17]]), k = _plR(1, 4);
      const a = p * k, b = q * k, c = r * k;
      return { q: `A right-angled triangle has shorter sides ${a} cm and ${b} cm. Find the hypotenuse in cm.`, ko: `직각삼각형의 두 짧은 변이 ${a} cm, ${b} cm일 때 빗변의 길이(cm)를 구하세요.`, a: c, how: `√(${a}² + ${b}²) = √(${a * a + b * b}) = ${c} cm이에요.`, num: 1 };
    }
    const A = _plR(25, 85), B = _plR(25, 145 - A), C = 180 - A - B;
    return { q: `Two interior angles of a triangle are ${A}° and ${B}°. Find the third angle in degrees.`, ko: `삼각형의 두 내각이 ${A}°와 ${B}°일 때 나머지 한 각(°)을 구하세요.`, a: C, how: `삼각형 내각의 합은 180°이므로 180 − ${A} − ${B} = ${C}°이에요.`, num: 1 };
  },
  plv_unit() {
    if (Math.random() < 0.5) {
      const k = _plR(2, 12), kmh = k * 18, ans = k * 5;
      return { q: `Convert ${kmh} km/h to m/s.`, ko: `${kmh} km/h를 m/s로 바꾸세요.`, a: ans, how: `km/h를 3.6으로 나누면 ${kmh} ÷ 3.6 = ${ans} m/s이에요.`, num: 1 };
    }
    const v = _plR(4, 15) * 5, t = _plR(2, 6), ans = v * t;
    return { q: `A train travels at ${v} km/h for ${t} hours. Find the distance in km.`, ko: `기차가 시속 ${v} km로 ${t}시간 달릴 때 이동 거리(km)를 구하세요.`, a: ans, how: `거리 = 속력 × 시간 = ${v} × ${t} = ${ans} km이에요.`, num: 1 };
  },
  plv_fn() {
    const a = _plR(2, 6), b = _plNz(-9, 9), x = _plNz(-5, 7), y = a * x + b;
    if (Math.random() < 0.5) return { q: `Given f(x) = ${a}x${_plCst(b)}, find f(${x}).`, ko: `f(x) = ${a}x${_plCst(b)}일 때 f(${x})의 값을 구하세요.`, a: y, how: `x에 ${x}를 대입하면 ${a}(${x})${_plCst(b)} = ${y}이에요.`, num: 1 };
    return { q: `Given f(x) = ${a}x${_plCst(b)}, find f<sup>−1</sup>(${y}).`, ko: `f(x) = ${a}x${_plCst(b)}일 때 역함수 f<sup>−1</sup>(${y})의 값을 구하세요.`, a: x, how: `${a}x${_plCst(b)} = ${y}를 풀면 ${a}x = ${y - b}이므로 x = ${x}이에요.`, num: 1 };
  },
  plv_stat() {
    const mu = _plR(10, 40), d1 = _plR(-6, 6), d2 = _plR(-6, 6), d3 = _plR(-6, 6), d4 = _plR(-6, 6), d5 = -(d1 + d2 + d3 + d4);
    const arr = [mu + d1, mu + d2, mu + d3, mu + d4, mu + d5];
    return { q: `Find the mean of: ${arr.join(', ')}.`, ko: `다음 다섯 수의 평균을 구하세요: ${arr.join(', ')}`, a: mu, how: `다섯 수의 합은 ${mu * 5}이고 5로 나누면 평균은 ${mu}이에요.`, num: 1 };
  },
  plv_ineq() {
    const a = _plR(2, 6), x0 = _plR(-4, 9), b = _plNz(-8, 8), r = _plR(1, a), c = a * x0 + b + r;
    return { q: `Find the largest integer x satisfying ${a}x${_plCst(b)} < ${c}.`, ko: `부등식 ${a}x${_plCst(b)} < ${c}를 만족하는 가장 큰 정수 x를 구하세요.`, a: x0, how: `${a}x < ${c - b}에서 x < ${c - b}/${a}예요. ${x0}은 조건을 만족하고 ${x0 + 1}은 만족하지 않아요.`, num: 1 };
  },
  plv_tb1() {
    const b = _plR(2, 7), c = _plNz(-5, 8), a = _plNz(-9, 9), ans = b * c - a;
    return { q: `Solve (x${_plCst(a)}) / ${b} = ${c} for x.`, ko: `(x${_plCst(a)}) / ${b} = ${c}에서 x를 구하세요.`, a: ans, how: `양변에 ${b}를 곱하면 x${_plCst(a)} = ${b * c}이므로 x = ${ans}이에요.`, num: 1 };
  },
  plv_tb2() {
    const h = _plNz(-6, 6), k = _plR(-10, 12), b = -2 * h, c = h * h + k;
    return { q: `Find the minimum value of y = x² ${_plSgn(b, 'x')}${_plCst(c)}.`, ko: `이차함수 y = x² ${_plSgn(b, 'x')}${_plCst(c)}의 최솟값을 구하세요.`, a: k, how: `완전제곱식으로 바꾸면 (x${_plCst(-h)})²${_plCst(k)}이므로 최솟값은 ${k}이에요.`, num: 1 };
  },
  plv_tb3() {
    const a = _plR(2, 10) * 2, b = _plR(2, 10) * 2, ans = (a + b) / 2;
    return { q: `Evaluate ${a} sin(30°) + ${b} cos(60°).`, ko: `${a} sin(30°) + ${b} cos(60°)의 값을 구하세요.`, a: ans, how: `sin(30°) = 0.5, cos(60°) = 0.5이므로 ${a / 2} + ${b / 2} = ${ans}이에요.`, num: 1 };
  },
  plv_tb4() {
    const base = _plP([2, 3, 5, 10]), k = _plR(2, 4), m = _plR(1, 3), ans = k + m, sb = _plSub[base] || base;
    return { q: `Evaluate log${sb}(${Math.pow(base, k)}) + log${sb}(${Math.pow(base, m)}).`, ko: `log${sb}(${Math.pow(base, k)}) + log${sb}(${Math.pow(base, m)})의 값을 구하세요.`, a: ans, how: `log${sb}(${Math.pow(base, k)}) = ${k}, log${sb}(${Math.pow(base, m)}) = ${m}이므로 합은 ${ans}이에요.`, num: 1 };
  },
  plv_tb5() {
    if (Math.random() < 0.5) {
      const a = _plR(1, 5), b = _plNz(-6, 6), c = _plNz(-9, 9), x0 = _plR(-3, 5), ans = 2 * a * x0 + b;
      return { q: `Find the gradient of y = ${a === 1 ? '' : a}x² ${_plSgn(b, 'x')}${_plCst(c)} at x = ${x0}.`, ko: `곡선 y = ${a === 1 ? '' : a}x² ${_plSgn(b, 'x')}${_plCst(c)} 위의 x = ${x0}에서의 기울기를 구하세요.`, a: ans, how: `dy/dx = ${2 * a}x${_plCst(b)}에 x = ${x0}을 대입하면 ${ans}이에요.`, num: 1 };
    }
    const a = _plR(1, 6), u = _plR(2, 6), ans = a * u * u;
    return { q: `Evaluate ∫<sub>0</sub><sup>${u}</sup> ${2 * a}x dx.`, ko: `정적분 ∫<sub>0</sub><sup>${u}</sup> ${2 * a}x dx의 값을 구하세요.`, a: ans, how: `[${a === 1 ? '' : a}x²]<sub>0</sub><sup>${u}</sup> = ${a} × ${u}² = ${ans}이에요.`, num: 1 };
  }
};
if (typeof GEN === 'object' && GEN) Object.assign(GEN, PL_GEN_V2);

const PL_DOMS = [
  { id: 'num', t: '연산·수', desc: '음수·분수·비율·지수' },
  { id: 'alg', t: '대수·식', desc: '문자식·전개·인수분해' },
  { id: 'eq', t: '방정식·부등식', desc: '일차·연립·이차·부등식' },
  { id: 'geo', t: '기하·측정', desc: '도형·피타고라스·단위' },
  { id: 'fn', t: '함수·자료', desc: '좌표·직선·함수·통계' },
  { id: 'tm', t: 'TM 브리지', desc: 'Technical Maths 핵심 연결' }
];
const plDom = u => {
  if (!u) return 'num';
  if (/^tb\d/.test(u.id)) return 'tm';
  const s = (u.t || '') + ' ' + (u.en || '');
  if (/부등식|방정식|연립|이차|inequal|equation|simultaneous|quadratic/i.test(s) || /^f(8|9|10|16)$/.test(u.id)) return 'eq';
  if (/도형|각|삼각|피타고라스|원|넓이|부피|단위|속력|측정|기하|geom|pythag|unit|measure/i.test(s) || /^f(11|13)$/.test(u.id)) return 'geo';
  if (/좌표|직선|그래프|함수|표|통계|평균|자료|확률|graph|function|stat|data|prob|line/i.test(s) || /^f(12|14|15)$/.test(u.id)) return 'fn';
  if (/문자|대입|전개|인수분해|유리식|식|algebra|expand|factor|substit/i.test(s) || /^f(5|6|7)$/.test(u.id)) return 'alg';
  return 'num';
};
const plDomName = id => (PL_DOMS.find(d => d.id === id) || PL_DOMS[0]).t;
const plExtraFor = u => {
  if (!u) return [];
  if (/^tb[1-5]$/.test(u.id)) return ['plv_' + u.id];
  const s = (u.t || '') + ' ' + (u.en || ''), out = [];
  if (/음수|계산 순서|negative|bodmas|integer/i.test(s)) out.push('plv_neg');
  if (/분수|fraction/i.test(s)) out.push('plv_frac');
  if (/백분율|퍼센트|percent/i.test(s)) out.push('plv_pct');
  if (/비율|비례|ratio/i.test(s)) out.push('plv_ratio');
  if (/지수|거듭제곱|근호|ind(ex|ices)|power/i.test(s)) out.push('plv_idx');
  if (/문자|대입|식|algebra|substit/i.test(s)) out.push('plv_sub');
  if (/전개|인수분해|expand|factor/i.test(s)) out.push('plv_exp');
  if (/일차|방정식|linear/i.test(s)) out.push('plv_lin');
  if (/연립|simultaneous/i.test(s)) out.push('plv_sim');
  if (/이차|quadratic/i.test(s)) out.push('plv_quad');
  if (/기울기|직선|좌표|gradient|line/i.test(s)) out.push('plv_grad');
  if (/도형|각|삼각|피타고라스|geom|pythag/i.test(s)) out.push('plv_geo');
  if (/단위|속력|넓이|부피|측정|unit|speed|measure/i.test(s)) out.push('plv_unit');
  if (/함수|function/i.test(s)) out.push('plv_fn');
  if (/표|통계|평균|자료|확률|stat|data|prob/i.test(s)) out.push('plv_stat');
  if (/부등식|inequal/i.test(s)) out.push('plv_ineq');
  return out;
};
const plMk = (id, n) => {
  const [g, i] = n.split('.'), q = make(id + ':g:' + g);
  if (!q) return null;
  if (i != null && q.parts && q.parts[i]) {
    const p = q.parts[i], { parts, pr, ...o } = q;
    return { ...o, q: q.q + ' ' + p.q, ko: p.ko, a: p.a, how: p.how, num: 1, ...(p.tol ? { tol: p.tol } : {}) };
  }
  if (q.parts && q.parts.length) {
    const p = q.parts[0], { parts, pr, ...o } = q;
    return { ...o, q: q.q + ' ' + p.q, ko: p.ko, a: p.a, how: p.how, num: 1, ...(p.tol ? { tol: p.tol } : {}) };
  }
  return q;
};
const plPool = u => {
  const seen = new Set(), pool = [];
  const add = n => { const g = n.split('.')[0]; if (!seen.has(n) && GEN[g]) { seen.add(n); pool.push(n); } };
  if (PLG[u.id]) PLG[u.id].flat().forEach(add);
  (u.gen || []).forEach(add);
  plExtraFor(u).forEach(add);
  return pool;
};
const ask1 = (idx, used) => {
  const u = FB[idx], pool = plPool(u), plKey = devOn ? 'oreumak-pl-dev' : 'oreumak-pl', old = LS(plKey) || {}, was = old[u.id] || [];
  const usedSet = used || new Set();
  const fresh = pool.filter(x => !usedSet.has(u.id + ':' + x) && !was.includes(x));
  const cand = fresh.length ? fresh : pool.filter(x => !usedSet.has(u.id + ':' + x));
  const pick = mix(cand.length ? cand : pool)[0];
  if (pick) {
    LS(plKey, { ...old, [u.id]: [...was.slice(-4), pick] });
    usedSet.add(u.id + ':' + pick);
    const q = plMk(u.id, pick);
    if (q) return q;
  }
  if (u.q && u.q.length) return make(u.id + ':' + Math.floor(Math.random() * u.q.length));
  return plMk(u.id, 'plv_neg');
};
const ask2 = i => [ask1(i), ask1(i)];
const startE = () => `<div class="start gap"><h3>경제가 처음이거나 어렵게 느껴진다면</h3><p>계산과 어려운 말 없이 시작하는 6단원이에요. 보기까지 한국어가 같이 나와요. 다 끝내면 본 과정도 단원마다 쉬운 단계부터 나와요.</p>${eb() ? '' : '<div><button class="b" data-a="ebase">기초부터 할래요</button></div>'}</div>`;
const startB = s => { const L = B0(s), n = L.filter(okd).length; return L.length ? `<div class="start gap"><h3>${s === 'fm' ? '앞의 수학이 헷갈린다면' : bName(s) + ' 공부가 처음이라면'}</h3><p>${{ fm: 'Further를 시작하기 전에 다져 둘 것만 모은 6단원이에요. 판별식에서 i가 나오는 까닭, 연립방정식과 행렬, 벡터, e, 미분과 적분, Σ를 봐요.', chem: '계산이 어렵지 않은 6단원이에요. 입자, 원자, 결합, 반응식, 몰, 산과 염기 순서로 가요. 보기까지 한국어가 같이 나와요.', bio: '외울 것이 적은 6단원이에요. 세포, 효소, 몸, 유전, 식물, 실험 읽는 법을 봐요. 보기까지 한국어가 같이 나와요.', biz: '가게 이야기로 시작하는 6단원이에요. 회사의 주인, 손님, 돈, 사람을 보고 마지막에 답 쓰는 법을 배워요. 보기까지 한국어가 같이 나와요.' }[s] || ''}${n ? ` <b>${n}/${L.length}단원을 통과했어요.</b>` : ''}</p><div><button class="b" data-a="gbase" data-v="${s}">${bOn(s) ? '본 과정부터 할래요' : '기초부터 할래요'}</button></div></div>` : ''; };
const start = () => `<div class="start gap"><h3>수학이 오랜만이거나 처음이라면</h3><p>음수 계산부터 부등식까지 ${FB.length}단원으로 다시 쌓을 수 있어요.${MS === 'tech' ? ' 마지막 다섯 단원은 Technical로 넘어가는 다리예요.' : ''} 적응형 진단으로 6~10문제 만에 정확한 시작점과 영역별 구멍을 찾아 드릴게요. 매번 새 숫자로 문제가 바뀌어요.</p><div class="row"><button class="b p" data-a="place">적응형 시작점 찾기</button>${S.cfg.base ? '' : '<button class="b" data-a="base">처음부터 할래요</button>'}</div></div>`;

function plStart(tier) {
  const N = FB.length; if (!N) return go('today');
  const tmIdx = FB.findIndex(u => /^tb1$/.test(u.id));
  const cur = tier === 'low' ? Math.min(N - 1, Math.max(0, Math.floor(N * 0.18)))
    : tier === 'high' ? (MS === 'tech' && tmIdx >= 0 ? tmIdx : Math.min(N - 1, Math.floor(N * 0.78)))
    : Math.floor((N - 1) / 2);
  const used = new Set();
  const q = ask1(cur, used);
  ses = {
    k: 'place', step: 'quiz', tier, phase: 'search',
    lo: 0, hi: N - 1, cur, retry: -1, res: {}, sweepQueue: [],
    qCount: 0, rightQ: 0, idkQ: 0, estQ: Math.min(10, Math.max(6, Math.ceil(Math.log2(N)) + 3)),
    maxQ: Math.min(13, Math.max(9, Math.ceil(N * 0.6))),
    used, notice: '', f: cur, i: 0, yes: [], no: [], qs: [q], t0: Date.now()
  };
  render(); scrollTo(0, 0);
}
function plFinish() {
  const N = FB.length, cut = Math.max(0, Math.min(N, ses.lo));
  const skipped = [], gaps = [], holeList = [];
  for (let i = 0; i < N; i++) {
    const u = FB[i], r = ses.res[i];
    if (r === 'fail' || r === 'idk') {
      gaps.push(u.id);
      if (i < cut) holeList.push(u.id);
    } else if (i < cut) {
      skipped.push(u.id);
    }
  }
  const mainStart = cut < N ? FB[cut].id : (holeList[0] || null);
  const domains = PL_DOMS.map(d => {
    const us = FB.map((u, i) => ({ u, i })).filter(x => plDom(x.u) === d.id);
    if (!us.length) return null;
    const testedPass = us.filter(x => ses.res[x.i] === 'pass');
    const failed = us.filter(x => ses.res[x.i] === 'fail' || ses.res[x.i] === 'idk');
    const estPass = us.filter(x => !ses.res[x.i] && x.i < cut);
    const future = us.filter(x => !ses.res[x.i] && x.i >= cut);
    const okCount = testedPass.length + estPass.length;
    const status = failed.length ? 'gap' : (testedPass.length && okCount === us.length ? 'pass' : (okCount === us.length ? 'est' : (okCount > 0 ? 'part' : 'todo')));
    return { ...d, total: us.length, okCount, failed: failed.map(x => x.u), future: future.map(x => x.u), status };
  }).filter(Boolean);
  ses.yes = skipped;
  ses.no = mainStart ? [mainStart, ...gaps.filter(id => id !== mainStart)] : gaps;
  ses.summary = { cut, skipped, gaps, holeList, mainStart, domains, totalQ: ses.qCount, rightQ: ses.rightQ, idkQ: ses.idkQ };
  for (const id of gaps) if (S.units[id] && S.units[id].skip && !S.units[id].n) delete S.units[id];
  for (const id of skipped) if (!okd(BY[id])) S.units[id] = { best: 0, n: 0, at: day(), ok: 1, skip: 1 };
  S.cfg.base = (mainStart || gaps.length) ? 1 : 0;
  replan(); ses.step = 'end'; save();
}
function placeNext(right, kind) {
  if (!ses || ses.k !== 'place' || ses.step !== 'quiz') return;
  const cur = ses.cur, isIdk = kind === 'idk';
  ses.qCount++;
  if (right) ses.rightQ++;
  if (isIdk) ses.idkQ++;
  if (ses.qs[0]) sawQ(ses.qs[0]);

  if (ses.phase === 'search') {
    if (right) {
      ses.res[cur] = 'pass';
      ses.retry = -1;
      ses.lo = Math.max(ses.lo, cur + 1);
      ses.notice = cur < ses.hi ? '잘 풀었어요! 더 높은 단원으로 점프해요.' : '';
    } else if (isIdk) {
      ses.res[cur] = 'idk';
      ses.retry = -1;
      ses.hi = Math.min(ses.hi, cur - 1);
      ses.notice = '안 배운 내용은 건너뛰고 아래 단계를 확인해요.';
    } else if (ses.retry !== cur && ses.qCount < ses.maxQ) {
      ses.retry = cur;
      ses.notice = '실수일 수 있어요 — 같은 단원의 다른 문제로 한 번 더 확인할게요.';
      ses.qs = [ask1(cur, ses.used)];
      ses.f = cur; ses.i = 0;
      render(); scrollTo(0, 0); return;
    } else {
      ses.res[cur] = 'fail';
      ses.retry = -1;
      ses.hi = Math.min(ses.hi, cur - 1);
      ses.notice = '이 단원은 보강이 필요해요. 조금 더 기초 단계를 확인해요.';
    }

    if (ses.lo <= ses.hi && ses.qCount < ses.maxQ) {
      const next = Math.floor((ses.lo + ses.hi) / 2);
      ses.cur = next; ses.f = next; ses.i = 0;
      ses.qs = [ask1(next, ses.used)];
      render(); scrollTo(0, 0); return;
    }

    // 이진 탐색 수렴 → 통과 구간(< cut) 중 아직 미측정 영역의 대표 단원 최대 2개 구멍 점검
    const cut = ses.lo, testedDoms = new Set(Object.keys(ses.res).map(i => plDom(FB[+i])));
    const unprobed = [];
    for (let i = cut - 1; i >= 0; i--) {
      const d = plDom(FB[i]);
      if (!testedDoms.has(d)) { testedDoms.add(d); unprobed.push(i); }
      if (unprobed.length >= 2) break;
    }
    if (unprobed.length && ses.qCount < ses.maxQ) {
      ses.phase = 'sweep';
      ses.sweepQueue = unprobed;
      const next = ses.sweepQueue.shift();
      ses.cur = next; ses.f = next; ses.i = 0;
      ses.notice = '거의 끝났어요! 건너뛴 영역에 숨은 구멍이 없는지 1~2문제만 확인할게요.';
      ses.qs = [ask1(next, ses.used)];
      render(); scrollTo(0, 0); return;
    }
    plFinish(); render(); scrollTo(0, 0); return;
  }

  // sweep 단계: 영역 구멍 확인
  ses.res[cur] = right ? 'pass' : (isIdk ? 'idk' : 'fail');
  if (ses.sweepQueue.length && ses.qCount < ses.maxQ) {
    const next = ses.sweepQueue.shift();
    ses.cur = next; ses.f = next; ses.i = 0;
    ses.notice = right ? '이 영역도 탄탄하네요! 마지막 영역을 확인해요.' : '보강할 구멍을 하나 찾았어요. 남은 영역을 확인해요.';
    ses.qs = [ask1(next, ses.used)];
    render(); scrollTo(0, 0); return;
  }
  plFinish(); render(); scrollTo(0, 0);
}

function placeIntro() {
  const isTM = MS === 'tech', N = FB.length;
  return `<div class="top"><div class="w"><button class="b s" data-a="quit">닫기</button><span class="sm">${isTM ? 'Technical Maths (TM)' : 'Integrated Maths (IM)'}</span></div></div><section class="w"><div class="study ${MS} pl-wrap">
    <div class="pl-head"><span class="pl-badge">${isTM ? 'TM 맞춤 진단' : 'IM 맞춤 진단'} · 기초 ${N}단원</span><h1>적응형 시작점 찾기</h1><p class="mu">모든 단원을 다 풀지 않아도 돼요. 맞히면 위로 점프하고 막히면 아래로 내려가 <b>6~10문제</b> 만에 정확한 시작점과 영역별 구멍을 찾아 드려요. 매번 숫자가 새로 바뀌어요.</p></div>
    <div class="pl-tiers">
      <button type="button" class="pl-tier" data-a="plgo" data-v="low"><b>기초부터 차근차근</b><span>수학이 오랜만이거나 기초 연산·대수부터 안전하게 점검하고 싶어요</span></button>
      <button type="button" class="pl-tier hot" data-a="plgo" data-v="mid"><b>중간부터 빠르게 점프 <em>추천</em></b><span>중간 난이도에서 시작해 내 실력에 맞춰 위아래로 빠르게 찾아요</span></button>
      <button type="button" class="pl-tier" data-a="plgo" data-v="high"><b>${isTM ? 'TM 브리지 · 본 과정 직전 확인' : '본 과정 직전 실력 확인'}</b><span>기초는 대부분 아는데 바로 본 과정${isTM ? ' 또는 TM 브리지' : ''}로 가도 될지 확인해요</span></button>
    </div>
    <p class="sm mu">모르는 문제는 찍지 말고 <b>‘아직 안 배웠어요’</b>를 눌러 주세요. 실수로 한 번 틀려도 같은 단원의 다른 문제로 한 번 더 확인해요.</p>
  </div></section>`;
}

const place = q => {
  const u = BY[q.u], dom = plDomName(plDom(u)), pct = Math.min(96, Math.max(8, Math.round((ses.qCount / Math.max(6, ses.estQ)) * 100)));
  const isTmU = /^tb\d/.test(u.id);
  const tierLbl = isTmU ? 'TM 브리지' : (ses.cur < FB.length * 0.35 ? '기초 초반' : ses.cur < FB.length * 0.7 ? '기초 중반' : '기초 후반');
  const ansUi = q.opts
    ? `<div class="opt">${q.opts.map((o, i) => `<button data-a="pick" data-v="${i}" lang="en">${o.t}</button>`).join('')}</div>`
    : `<form id="num" class="row"><input id="ans" inputmode="text" autocomplete="off" aria-label="답" placeholder="답" style="width:9em;font-size:20px"><button class="b p">다음</button></form><p class="sm mu" id="hint">음수는 -3, 분수는 3/4처럼 써요. ${/decimal place/.test(q.q) ? '계산기를 써도 돼요.' : '계산기 없이 해 보세요.'}${piH(q)}</p>`;
  return `<div class="top"><div class="w"><button class="b s" data-a="quit">그만하기</button><span class="sm">${ses.phase === 'sweep' ? '영역 구멍 점검' : '적응형 탐색'} · ${ses.qCount + 1}번</span></div></div><section class="w"><div class="study ${MS} pl-wrap">
    <div class="gap" style="gap:8px"><div class="hd2"><p class="sm mu"><span class="pl-pill">${dom}</span> <span class="nm">${u.t}</span></p><span class="sm mu">${tierLbl}</span></div><div class="qbar" aria-hidden="true"><i style="width:${pct}%"></i></div></div>
    ${ses.notice ? `<div class="pl-note" role="status">${ses.notice}</div>` : ''}
    <div class="qq" lang="en">${q.q}</div>
    <p class="mu">${q.ko}</p>
    ${ansUi}
    <div class="row" style="gap:8px"><button class="b s" data-a="idk">아직 안 배웠어요 / 몰라요</button></div>
  </div></section>`;
};

function placed() {
  const sm = ses.summary || { skipped: ses.yes || [], gaps: ses.no || [], holeList: [], mainStart: ses.no?.[0] || null, domains: [], totalQ: 0, rightQ: 0, idkQ: 0 };
  const f = sm.mainStart ? BY[sm.mainStart] : null;
  const stLbl = { pass: '탄탄함', est: '통과 추정', gap: '보강 필요', part: '일부 완료', todo: '앞으로 학습' };
  const domCards = sm.domains.map(d => {
    const p = Math.round((d.okCount / Math.max(1, d.total)) * 100);
    const chips = d.failed.map(u => `<button type="button" class="b s pl-jump" data-a="unit" data-v="${u.id}">보강: ${u.t}</button>`).join('');
    return `<div class="pl-dom ${d.status}"><div class="hd2"><b>${d.t}</b><span class="pl-st ${d.status}">${stLbl[d.status]}</span></div><p class="sm mu">${d.desc} · ${d.okCount}/${d.total}단원</p><div class="qbar" aria-hidden="true"><i style="width:${p}%"></i></div>${chips ? `<div class="row" style="gap:6px;margin-top:6px">${chips}</div>` : ''}</div>`;
  }).join('');
  return `<div class="top"><div class="w"><button class="b s" data-a="quit">닫기</button><span class="sm">${MS === 'tech' ? 'TM' : 'IM'} 진단 리포트</span></div></div><section class="w"><div class="study ${MS} pl-wrap">
    <div class="pl-head"><span class="pl-badge">${MS === 'tech' ? 'Technical Maths' : 'Integrated Maths'} · ${sm.totalQ}문제 진단 완료</span><h1>${f ? `‘${f.t}’부터 시작하면 딱 맞아요` : '기초는 충분해요! 본 과정으로 가도 돼요'}</h1><p>${f ? `${sm.skipped.length ? `이미 아는 ${sm.skipped.length}단원은 건너뛰고 ` : ''}딱 필요한 지점부터 계획을 맞췄어요.${sm.holeList.length ? ` 중간에 발견된 구멍 단원(${sm.holeList.map(i => BY[i].t).join(', ')})을 먼저 메우면 훨씬 수월해요.` : ''}` : `바로 ${SUBJECTS[MS].en} 본 과정으로 들어가도 괜찮아요. 오늘 계획도 본 과정으로 맞췄어요.`}</p></div>
    <div class="pl-stats"><div><b>${sm.totalQ}문제</b><span>푼 진단 문제</span></div><div><b>${sm.skipped.length}단원</b><span>건너뛴 기초</span></div><div><b>${sm.gaps.length}단원</b><span>보강 필요</span></div></div>
    ${domCards ? `<div class="gap"><h2>영역별 기초 진단</h2><div class="pl-doms">${domCards}</div></div>` : ''}
    ${sm.skipped.length ? `<div class="sum sec"><h2>이미 아는 단원 (${sm.skipped.length})</h2><p class="sm">${sm.skipped.map(i => BY[i].t).join(', ')}</p></div>` : ''}
    <div class="row">${f ? `<button class="b p" data-a="unit" data-v="${f.id}">‘${f.t}’ 바로 시작하기</button>` : ''}<button class="b" data-a="plretry">새 문제로 다시 진단하기</button><button class="b" data-a="quit">오늘 화면으로</button></div>
  </div></section>`;
}

/* ---------- 복습 ----------
   배운 것은 모두 세 갈래로 다시 나온다.
   단원: 설명을 안 보고 떠올린 뒤 3문제. 카드: 단어, 시험 문장, 그래프. 오답: 틀린 문제.
   간격은 1, 3, 7, 14, 30, 60일. 기억하면 늘어나고 잊으면 1일로 돌아간다. */
const STEP = [1, 3, 7, 14, 30, 60], MIN = { unit: 6, card: .25, wrong: 1.5, core: .7 };
// 하루 몫. 공부량이 늘거나 단원을 다 끝내면 복습의 몫도 커진다
const cap = () => { const k = UNITS.every(u => !u.sem || okd(u)) ? 2 : S.level >= 5 ? 1.5 : 1; return { unit: Math.round(3 * k), card: 30 * k, wrong: 10 * k, core: 6 * k }; };
const studied = () => UNITS.filter(u => S.units[u.id] && !S.units[u.id].skip && (okd(u) || S.units[u.id].n));
const whenT = d => { const n = Math.round((new Date(d + 'T00:00') - new Date(day() + 'T00:00')) / 864e5); return n <= 0 ? '오늘' : n === 1 ? '내일' : n + '일 뒤'; };
// 시험 날짜를 넘기는 복습은 시험 전 며칠로 당긴다
function later(n, key) {
  const d = day(n), u0 = BY[String(key).replace(/^v:/, '').split(/[:~]/)[0]], ex = S.cfg && u0 && exD(u0.s); // 그 과목의 시험
  if (!ex || !/^\d{4}-\d\d-\d\d$/.test(ex) || d < ex || ex <= day(1)) return d;
  let h = 0; for (const c of key) h = (h + c.charCodeAt(0)) % 5;
  const e = new Date(ex + 'T00:00'); e.setDate(e.getDate() - 1 - h);
  const t = e.getFullYear() + '-' + String(e.getMonth() + 1).padStart(2, '0') + '-' + String(e.getDate()).padStart(2, '0');
  return t > day() ? t : day(1);
}
function cardKeys(u) {
  const k = u.terms.map((t, i) => u.terms.findIndex(x => x[0].toLowerCase() === t[0].toLowerCase() && x[1] === t[1]) === i ? 'v:' + u.id + ':' + i : '').filter(Boolean).concat('s:' + u.id); // 한 단원에 두 번 든 단어는 카드 하나
  ug(u).filter(g => Array.isArray(GRAPHS[g]?.s) && !GRAPHS[g].base).forEach(g => GRAPHS[g].s.forEach((x, i) => { if (x.b !== '처음 균형' && x.c !== 0) k.push('g:' + g + ':' + i); })); // c: 0인 장면은 카드로 묻지 않는다
  return k;
}
function seed() { // 공부한 단원의 카드와 단원 복습 날짜를 만든다
  if (!S.born) S.born = day();
  for (const u of UNITS) {
    const o = S.units[u.id]; if (!o) continue;
    const first = o.at < day() ? day() : day(1);
    const all = o.ok || o.n || !EASY[u.id]; // 쉬운 단계만 했으면 핵심 단어 다섯 장만
    if (!o.skip && o.c !== (all ? 7 : 1)) { for (const k of all ? cardKeys(u) : EASY[u.id].w.map(i => 'v:' + u.id + ':' + i)) if (!S.cards[k]) S.cards[k] = [first, 0, 0]; o.c = all ? 7 : 1; }
    if (o.ok && !o.rd) { o.rd = o.skip ? day(7) : first; o.rs = o.skip ? 2 : 0; }
  }
}
function card(key) { // 카드 앞뒤. 익숙해진 단어는 한국어에서 영어로 뒤집어 묻는다
  const [k, a, b] = key.split(':'), c = S.cards[key], st = c ? c[1] : 0;
  if (k === 'v') { const u = BY[a], t = u && u.terms[+b]; return t && { u: a, kind: '단어', ask: st < 2 ? '무슨 뜻일까요?' : '영어로 뭐라고 할까요?', front: `<p class="big"${st < 2 ? ' lang="en"' : ''}>${st < 2 ? t[0] : t[1]}</p>${st < 2 && canSay ? `<div style="margin-top:10px">${sayB(t[0], '🔊 발음 듣기')}</div>` : ''}`, back: `<p class="big"${st < 2 ? '' : ' lang="en"'}>${st < 2 ? t[1] : t[0]}</p>${st >= 2 && canSay ? `<div style="margin-top:10px">${sayB(t[0], '🔊 발음 듣기')}</div>` : ''}${why1(a, t[0]) ? `<p>${why1(a, t[0])}</p>` : ''}` }; }
  if (k === 's') {
    const u = BY[a]; if (!u) return null;
    const w = u.sent.split(' '), key2 = u.terms.map(t => t[0]).join(' ').toLowerCase(), cl = x => x.replace(/[^A-Za-z-]/g, '');
    let n = -1; w.forEach((x, i) => { const v = cl(x), sc = v.length + (v.length > 3 && key2.includes(v.toLowerCase()) ? 10 : 0), o = n < 0 ? 0 : cl(w[n]).length + (cl(w[n]).length > 3 && key2.includes(cl(w[n]).toLowerCase()) ? 10 : 0); if (i && sc > o) n = i; });
    const v = cl(w[n]), sh = f => w.map((x, i) => i === n ? esc(x).replace(v, f) : esc(x)).join(' ');
    return { u: a, kind: '시험 문장', ask: '빈칸을 채워 문장 전체를 소리 내어 말해 보세요.', front: `<p class="qq" lang="en">${sh(`<u>${v[0]}${'&nbsp;'.repeat(10)}</u>`)}</p>`, back: `<p class="qq" lang="en">${sh(`<b>${v}</b>`)}</p>${canSay ? `<div style="margin-top:10px">${sayB(u.sent, '🔊 영어 듣기')}</div>` : ''}` };
  }
  const g = GRAPHS[a], s = g && g.s[+b], u = g && (gun(a).find(x => S.units[x.id]) || gun(a)[0]);
  return s && u ? { u: u.id, kind: '그래프', ask: '종이에 그려 보세요. 어느 선이 어디로 가는지, 결과가 무엇인지 말한 다음에 확인하세요.', front: `<p class="big">${g.t}<br>${esc(s.b)}</p>`, back: `${drawGraph(g, +b)}<p>${esc(s.ko)}</p><p class="en" lang="en">${esc(s.en)}</p>${s.en && canSay ? `<div style="margin-top:10px">${sayB(s.en, '🔊 영어 듣기')}</div>` : ''}` } : null;
}
// 본 적 있는 카드 두 장마다 새 카드 한 장. 밀린 카드가 하루 몫보다 많으면 새 카드는 잠시 멈춘다
const unseen = c => c[1] === 0 && c[2] === 0;
const dueC = () => {
  const L = Object.keys(S.cards).filter(k => S.cards[k][0] <= day()).map(k => [k, (1 + Math.round((new Date(day()) - new Date(S.cards[k][0])) / 864e5)) / STEP[S.cards[k][1]]]).sort((a, b) => b[1] - a[1]).map(x => x[0]);
  const A = L.filter(k => !unseen(S.cards[k])), B = L.filter(k => unseen(S.cards[k])), o = [], rest = A.length > cap().card; let a = 0, b = 0;
  while (a < A.length || b < B.length) { if (a < A.length) o.push(A[a++]); if (a < A.length) o.push(A[a++]); if (b < B.length && (!rest || a >= A.length)) o.push(B[b++]); }
  return o;
};
const newC = n => dueC().slice(n).filter(k => unseen(S.cards[k])).length; // 오늘 몫 n장 뒤에 남는 새 카드
const dueU = () => UNITS.filter(u => okd(u) && S.units[u.id].rd <= day()).sort((a, b) => acc(a.id) - acc(b.id)).map(u => u.id);
const acc = u => { const s = S.stat[u]; return s ? (s[1] + 1) / (s[0] + 2) : .5; };
// 오늘 이미 한 만큼 빼고 남은 몫. more면 하루 몫을 넘겨 밀린 것까지
const did = () => (S.did && S.did.d === day() ? S.did : (S.did = { d: day(), unit: 0, card: 0, wrong: 0, core: 0 }));
const todo = more => { const c = cap(), x = more ? {} : did(), n = (k, a) => Math.max(0, Math.min(c[k] - (x[k] || 0), a.length)); return { unit: n('unit', dueU()), card: n('card', dueC()), wrong: n('wrong', due()), core: n('core', dueQ()) }; };
const total = t => t.unit + t.card + t.wrong + t.core, tmin = t => t.unit * MIN.unit + t.card * MIN.card + t.wrong * MIN.wrong + t.core * MIN.core, mint = t => Math.max(1, Math.round(tmin(t)));
/* 핵심 질문. 키는 '단원~번호'. 막히면 S.cq에 남아 1, 3, 7일 뒤에 돌아오고, 세 번 답하면 끝난다 */
const QG = [1, 3, 7], cqOf = k => { const [u, i] = k.split('~'); return BY[u] && CORE[u] && CORE[u][+i + 1]; };
const cqs = u => (CORE[u] || []).slice(1).map((_, i) => ({ cq: 1, key: u + '~' + i, u })), dueQ = () => Object.keys(S.cq).filter(k => S.cq[k].due <= day());
const today1 = () => UNITS.filter(u => S.units[u.id] && S.units[u.id].at === day() && !S.units[u.id].skip && (okd(u) || S.units[u.id].n) && CORE[u.id]);
const weak3 = () => studied().filter(okd).sort((a, b) => acc(a.id) - acc(b.id) || (S.units[a.id].rs || 0) - (S.units[b.id].rs || 0)).slice(0, 3);
function cqrate(ok) {
  const q = ses.qs[ses.i], c = S.cq[q.key], late = c && c.due <= day();
  if (!q.again) { if (late) did().core = (did().core || 0) + 1; ses.res.core[1]++; if (ok) ses.res.core[0]++; }
  if (!ok) { S.cq[q.key] = { due: day(1), s: 0 }; if (!q.again) ses.qs.splice(Math.min(ses.i + 4, ses.qs.length), 0, { ...q, again: 1 }); }
  else if (late && !q.again) { if (c.s + 1 >= QG.length) delete S.cq[q.key]; else S.cq[q.key] = { due: later(QG[c.s + 1], q.key), s: c.s + 1 }; }
  save(); step1();
}
function cqView(q) {
  const u = BY[q.u], c = cqOf(q.key), x = LESSONS[u.id].secs[c[0]];
  return bar1() + `<section class="w"><div class="study ${u.s}"><div class="row" style="justify-content:space-between"><p class="sm mu"><span class="nm">핵심 질문</span> · ${u.t}${q.again ? ' · 다시' : ''}</p>${prog()}</div><p class="qq">${c[1]}</p>${ses.open ? `<div class="ans r"><p>${c[2]}</p></div>${x ? `<details><summary>설명 다시 읽기: ${x[0]}</summary><div class="gap">${secs([x])}</div></details>` : ''}<p class="mu">내 답에 <b>이유까지</b> 들어 있었나요? 고개만 끄덕였다면 막힌 거예요.</p><div class="row"><button class="b p" data-a="cqr" data-v="1" id="nx">제대로 답했어요</button><button class="b" data-a="cqr" data-v="0">막혔어요</button></div>${rpB('q|' + q.key)}` : '<p class="mu">소리 내어 말하거나 노트에 한 줄로 쓴 다음 확인하세요.</p><div><button class="b p" data-a="flip" id="nx">답했어요, 확인하기</button></div>'}</div></section>`;
}
const keysOf = u => u.q.map((_, i) => u.id + ':' + i).filter(k => (u.gen || []).length < 3 || !S.seen[k]).concat((u.gen || []).map(g => u.id + ':g:' + g));
function recall(u, n = 3) {
  const H = BY[u].hard || [], hard = k => H.includes(k.split(':')[2]), a = newer(keysOf(BY[u])), ks = a.filter(k => !hard(k)).slice(0, H.length ? n - 1 : n).concat(a.filter(hard).slice(0, 1)).slice(0, n), qs = ks.map(make).filter(Boolean);
  return [{ rc: 1, u }].concat(mix(cqs(u)).slice(0, 2), qs.map(q => Object.assign(q, { ru: u, of: qs.length })));
}
function startReview(what, idx = -1) {
  const more = what === 'more', T = todo(more); if (more) what = 'all';
  let qs = [];
  if (what === 'all' || what === 'card') qs = mix(dueC().slice(0, T.card)).filter(k => card(k)).map(k => ({ c: 1, key: k, u: card(k).u }));
  if (what === 'all' || what === 'unit') for (const u of dueU().slice(0, T.unit)) qs = qs.concat(recall(u));
  if (what === 'all' || what === 'core') qs = qs.concat(mix(dueQ()).slice(0, T.core).map(k => ({ cq: 1, key: k, u: k.split('~')[0] })));
  if (BY[what]) qs = recall(what, 4);
  if (what === 'day') qs = mix(today1().flatMap(u => cqs(u.id)));
  if (what === 'weak') for (const u of weak3()) qs = qs.concat(recall(u.id));
  const cls = /^cls:/.test(what) ? what.slice(4) : ''; if (cls) qs = cqs(cls).concat(newer(keysOf(BY[cls]).filter(k => !(BY[cls].hard || []).includes(k.split(':')[2]))).slice(0, 3).map(make).filter(Boolean));
  if (what === 'all' || what === 'wrong') { const has = qs.map(q => q.key); qs = qs.concat(mix(due().filter(k => !has.includes(k)).slice(0, T.wrong)).map(make).filter(Boolean)); }
  if (!qs.length) return go('review');
  ses = { k: 'review', all: what === 'all', day: what === 'day', cls, idx, qs, i: 0, n: 0, step: 'quiz', t0: Date.now(), tl: {}, res: { card: [0, 0], wrong: [0, 0], core: [0, 0], unit: [] }, lim: what === 'all' ? mint(T) : Math.max(2, Math.round(qs.reduce((t, q) => t + (q.c ? .25 : q.cq ? .7 : 1.3), 0))) };
  render(); scrollTo(0, 0);
}
function rate(v) { // 0 몰랐어요, 1 애매해요, 2 알아요
  const q = ses.qs[ses.i], c = S.cards[q.key];
  if (!q.again) {
    did().card++; ses.res.card[1]++; if (v === 2) ses.res.card[0]++;
    if (c && q.key[0] === 'v') { wRate([q.key], v); S.fd = day(); } else if (c) S.cards[q.key] = v === 2 ? [later(STEP[Math.min(c[1] + 1, 5)], q.key), Math.min(c[1] + 1, 5), c[2]] : v === 1 ? [later(Math.max(1, Math.round(STEP[c[1]] / 2)), q.key), c[1], c[2]] : [day(1), 0, c[2] + 1];
    save();
  }
  if (!v) ses.qs.splice(Math.min(ses.i + 5, ses.qs.length), 0, { c: 1, key: q.key, u: q.u, again: 1 });
  step1();
}
function unitDone(u, r, a) {
  const o = S.units[u]; if (!o) return; let out = 'keep'; if (o.rd <= day()) did().unit++;
  if (r / a >= .6) { o.rs = Math.min((o.rs || 0) + (o.rd <= day() ? 1 : 0), 5); if (o.rd <= day()) o.rd = later(STEP[o.rs], u); o.rf = 0; out = 'up'; }
  else { o.rf = (o.rf || 0) + 1; o.rs = 0; o.rd = day(1); out = 'down'; if (o.rf >= 2) { o.ok = 0; o.rf = 0; delete o.rd; delete o.skip; out = 'again'; } }
  ses.res.unit.push({ u, r, a, out });
}
function step1() { if (ses?.k === 'flow18') return continue18(); ses.ko = 0; ses.open = 0; ses.done = null; if (ses.i + 1 < ses.qs.length) { ses.i++; render(); scrollTo(0, 0); } else finish(); }

/* === IFY_PREP60_V1: 시험 시작 전 60초(1분) 준비 · 긴장 완화 카운트다운 (건너뛰기 가능) === */
let p5T = null, cancelPrep = null, prep42 = null;
function prep5(title, sub, goFn, sec = 60) {
  cancelPrep?.();
  document.getElementById('p5p')?.remove();
  let prepEnd = Date.now() + sec*1000; prep42 = d => { prepEnd += d; };
  let left = sec, closed = false;
  const fmtP = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const el = document.createElement('div');
  el.id = 'p5p'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', title + ' 준비 시간');
  el.style.cssText = 'position:fixed;inset:0;z-index:1005;background:rgba(15,23,42,.82);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:20px';
  el.innerHTML = `<div style="background:var(--land);color:var(--ink);border:1px solid var(--line);border-radius:18px;max-width:400px;width:100%;padding:28px 24px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.45)"><p class="sm mu" style="margin:0 0 6px">${esc(title)}</p><h2 style="margin:0 0 10px;font-size:22px;color:var(--ink)">시험 전 1분 준비 시간</h2><p class="sm mu" style="margin:0 0 18px">${esc(sub || '노트, 펜, 계산기를 준비하고 심호흡하세요. 바로 시작 버튼을 누르면 건너뛸 수 있어요.')}</p><div id="p5n" class="tn" style="font-size:56px;font-weight:800;line-height:1;margin:8px 0 14px;color:var(--pri)">${fmtP(left)}</div><div style="height:6px;background:var(--line);border-radius:99px;overflow:hidden;margin:0 0 22px"><div id="p5b" style="height:100%;width:100%;background:var(--pri);transition:width .95s linear"></div></div><div class="row" style="justify-content:center;gap:10px"><button type="button" class="b p" id="p5go">건너뛰고 바로 시작</button><button type="button" class="b s" id="p5no">취소</button></div></div>`;
  document.body.appendChild(el);
  const bar = el.querySelector('#p5b'), num = el.querySelector('#p5n');
  const close = () => { if (closed) return; closed = true; cancelPrep = null; document.removeEventListener('visibilitychange', tickPrep); if (p5T) { clearInterval(p5T); p5T = null; } document.removeEventListener('keydown', onK); el.remove(); };
  const fire = () => { if (!closed) { close(); goFn(); } };
  const onK = e => { if (e.key === 'Escape') { e.preventDefault(); close(); } };
  document.addEventListener('keydown', onK);
  el.querySelector('#p5go').onclick = fire;
  el.querySelector('#p5no').onclick = close;
  el.querySelector('#p5go').focus({ preventScroll: true });
  requestAnimationFrame(() => { if (bar) bar.style.width = `${Math.max(0, Math.round(((left - 1) / sec) * 100))}%`; });
  const tickPrep = () => {
    left = Math.min(sec, Math.ceil((prepEnd-Date.now())/1000));
    if (left <= 0) return fire();
    if (num) num.textContent = fmtP(left);
    if (bar) bar.style.width = `${Math.max(0, Math.round(((left - 1) / sec) * 100))}%`;
  };
  cancelPrep = close;
  document.addEventListener('visibilitychange',tickPrep);
  p5T = setInterval(tickPrep,1000);
}
function startTest(s, n, idx = -1) { // 여러 단원을 섞어 푸는 점검. 채점은 끝에 한 번에
  const us = studied().filter(u => s === 'all' || u.s === s).map(u => [acc(u.id) + Math.random() * .5, newer(keysOf(u)).reverse()]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const ks = []; while (us.some(k => k.length)) for (const k of us) if (k.length) ks.push(k.pop());
  const old = newer(studied().filter(u => s === 'all' || u.s === s).flatMap(u => u.q.map((_, i) => u.id + ':' + i)).filter(k => !ks.includes(k)));
  const qs = mix(pick41(ks.concat(old), n)); if (!qs.length) return go('review');
  const lim = Math.round(qs.length * 1.5), from = view;
  prep5('짧은 모의시험', `${qs.length}문제 · ${lim}분 · 노트와 펜을 준비하세요.`, () => {
    ses = { k: 'test', s, idx, from, qs, i: 0, n: 0, step: 'quiz', t0: Date.now(), ans: [], lim };
    render(); scrollTo(0, 0);
  });
}
// 도형과 그래프 문제만 모아서 8개. 고른 수학 과목과 기초에서 덜 푼 단원부터 섞는다
/* === GEO_GRAPH_V2_FIXED (+12 dynamic SVG geometry & graph generators) === */
(function () {
  if (typeof GEN === 'undefined' || typeof GEO === 'undefined' || typeof GKD === 'undefined') return;
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pk = a => a[Math.floor(Math.random() * a.length)];
  const mkO = (ans, ds) => {
    const uniq = [String(ans)];
    for (const d of ds) { const s = String(d); if (!uniq.includes(s)) uniq.push(s); }
    let k = 1; while (uniq.length < 4) { const s = String(ans) + ' (' + k++ + ')'; if (!uniq.includes(s)) uniq.push(s); }
    return mix(uniq.slice(0, 4).map((t, i) => ({ t, r: !i })));
  };
  const svgWrap = (inner, w = 300, h = 190) => `<svg class="graph geo" viewBox="0 0 ${w} ${h}" role="img" aria-label="도형 및 그래프 그림">${inner}</svg>`;
  const axes = (ox = 150, oy = 110, w = 300, h = 190) =>
    `<line class="gg ax" x1="16" y1="${oy}" x2="${w - 14}" y2="${oy}"/><line class="gg ax" x1="${ox}" y1="14" x2="${ox}" y2="${h - 14}"/><text x="${w - 20}" y="${oy - 6}" class="sy it">x</text><text x="${ox + 7}" y="22" class="sy it">y</text><text x="${ox - 12}" y="${oy + 14}" class="sm">O</text>`;

  const NEW_GEO = {
    /* ===== 평면도형 (plane) +5, 입체도형 (solid) +1 ===== */
    g_sector: () => {
      const r = ri(4, 10), th = pk([0.5, 0.8, 1.2, 1.5, 2.0]);
      const askArea = Math.random() < 0.5;
      const ans = askArea ? +(0.5 * r * r * th).toFixed(2) : +(r * th).toFixed(2);
      const unit = askArea ? ' cm²' : ' cm';
      const cx = 110, cy = 150, R = 95, x2 = (cx + R * Math.cos(-th)).toFixed(1), y2 = (cy + R * Math.sin(-th)).toFixed(1);
      const svg = svgWrap(`<path class="gs sh" d="M${cx},${cy} L${cx + R},${cy} A${R},${R} 0 0,0 ${x2},${y2} Z"/><text x="${cx + 42}" y="${cy + 16}" class="gv">r = ${r} cm</text><text x="${cx + 26}" y="${cy - 18}" class="gv">${th} rad</text>`);
      const ds = askArea
        ? [`${+(r * r * th).toFixed(2)}${unit}`, `${+(r * th).toFixed(2)}${unit}`, `${+(0.5 * r * th).toFixed(2)}${unit}`, `${+(ans + r).toFixed(2)}${unit}`, `${+(ans + 2).toFixed(2)}${unit}`]
        : [`${+(0.5 * r * r * th).toFixed(2)}${unit}`, `${+(2 * r * th).toFixed(2)}${unit}`, `${+(r + th).toFixed(2)}${unit}`, `${+(ans + 2).toFixed(2)}${unit}`, `${+(ans + r).toFixed(2)}${unit}`];
      return {
        q: `A sector of a circle has radius ${r} cm and angle ${th} rad. Find the ${askArea ? 'area (cm²)' : 'arc length (cm)'}.${svg}`,
        ko: `반지름 ${r} cm, 중심각 ${th} rad인 부채꼴의 ${askArea ? '넓이(cm²)' : '호의 길이(cm)'}를 구하세요.`,
        how: askArea ? `A = ½ r²θ = ½ × ${r}² × ${th} = ${ans} cm²` : `s = rθ = ${r} × ${th} = ${ans} cm`,
        opts: mkO(`${ans}${unit}`, ds)
      };
    },
    g_sine: () => {
      const a = pk([6, 8, 10, 12]), b = pk([4, 6, 8, 10]);
      const [deg, sinV, txtS] = pk([[30, 0.5, '½'], [90, 1, '1']]);
      const area = +(0.5 * a * b * sinV).toFixed(1);
      const svg = svgWrap(`<polygon class="gs sh" points="45,155 245,155 125,45"/><text x="135" y="173" class="gv">${a} cm</text><text x="58" y="96" class="gv">${b} cm</text><text x="72" y="144" class="gv">${deg}°</text>`);
      return {
        q: `Find the exact area of the triangle shown (sides ${a} cm and ${b} cm, included angle ${deg}°).${svg}`,
        ko: `두 변이 ${a} cm, ${b} cm이고 끼인각이 ${deg}°인 삼각형의 넓이를 구하세요.`,
        how: `Area = ½ ab sin C = ½ × ${a} × ${b} × ${txtS} = ${area} cm²`,
        opts: mkO(`${area} cm²`, [`${a * b} cm²`, `${+(a * b * sinV).toFixed(1)} cm²`, `${+(0.5 * a * b).toFixed(1)} cm²`, `${area + 4} cm²`, `${area + 6} cm²`])
      };
    },
    g_circle: () => {
      const [r, t, d] = pk([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15]]);
      const svg = svgWrap(`<circle class="gs no" cx="105" cy="95" r="56"/><line class="gl2" x1="105" y1="95" x2="105" y2="39"/><line class="gl2" x1="105" y1="39" x2="255" y2="95"/><line class="gl2 ds" x1="105" y1="95" x2="255" y2="95"/><rect class="gs no" x="105" y="39" width="10" height="10"/><text x="82" y="72" class="gv">${r}</text><text x="172" y="114" class="gv">${d}</text><text x="182" y="58" class="gv">t = ?</text>`);
      return {
        q: `A tangent from an external point P touches a circle of radius ${r} cm. The distance from P to the centre is ${d} cm. Find tangent length t.${svg}`,
        ko: `반지름 ${r} cm인 원의 중심에서 거리 ${d} cm 떨어진 외부 점 P에서 그은 접선 길이 t를 구하세요.`,
        how: `접선과 반지름은 수직(90°) ⇒ t = √(${d}² − ${r}²) = √${d * d - r * r} = ${t} cm`,
        opts: mkO(`${t} cm`, [`${d - r} cm`, `${d + r} cm`, `${t + 2} cm`, `${t + 3} cm`])
      };
    },
    g_trap: () => {
      const a = ri(4, 9), b = a + ri(4, 8), h = pk([4, 6, 8, 10]);
      const area = ((a + b) * h) / 2;
      const svg = svgWrap(`<polygon class="gs sh" points="90,45 210,45 255,145 45,145"/><line class="gl2 ds" x1="90" y1="45" x2="90" y2="145"/><text x="142" y="37" class="gv">${a} cm</text><text x="140" y="165" class="gv">${b} cm</text><text x="97" y="102" class="gv">h = ${h}</text>`);
      return {
        q: `Calculate the area of the trapezium with parallel sides ${a} cm and ${b} cm and height ${h} cm.${svg}`,
        ko: `윗변 ${a} cm, 아랫변 ${b} cm, 높이 ${h} cm인 사다리꼴의 넓이를 구하세요.`,
        how: `Area = ½(a + b)h = ½(${a} + ${b}) × ${h} = ${area} cm²`,
        opts: mkO(`${area} cm²`, [`${(a + b) * h} cm²`, `${a * h} cm²`, `${b * h} cm²`, `${area + h} cm²`])
      };
    },
    g_prism: () => {
      const r = ri(2, 6), h = ri(4, 10);
      const vol = r * r * h;
      const svg = svgWrap(`<ellipse class="gs sh" cx="150" cy="48" rx="58" ry="18"/><path class="gs sh" d="M92,48 L92,140 A58,18 0 0,0 208,140 L208,48"/><ellipse class="gs no ds" cx="150" cy="140" rx="58" ry="18"/><line class="gl2" x1="150" y1="48" x2="208" y2="48"/><text x="168" y="42" class="gv">r = ${r}</text><text x="218" y="100" class="gv">h = ${h}</text>`);
      return {
        q: `Find the exact volume (in terms of π) of the cylinder with radius ${r} cm and height ${h} cm.${svg}`,
        ko: `반지름 ${r} cm, 높이 ${h} cm인 원기둥의 부피를 π로 나타내세요.`,
        how: `V = πr²h = π × ${r}² × ${h} = ${vol}π cm³`,
        opts: mkO(`${vol}π cm³`, [`${2 * r * h}π cm³`, `${r * h}π cm³`, `${2 * vol}π cm³`, `${(r + 1) * (r + 1) * h}π cm³`])
      };
    },
    g_chord: () => {
      const [d, half, r] = pk([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]]);
      const chord = 2 * half;
      const svg = svgWrap(`<circle class="gs no" cx="150" cy="95" r="68"/><line class="gl2" x1="94" y1="133" x2="206" y2="133"/><line class="gl2 ds" x1="150" y1="95" x2="150" y2="133"/><line class="gl2" x1="150" y1="95" x2="206" y2="133"/><text x="155" y="120" class="gv">${d}</text><text x="184" y="110" class="gv">r=${r}</text><text x="136" y="152" class="gv">AB = ?</text>`);
      return {
        q: `A chord AB lies at perpendicular distance ${d} cm from the centre of a circle of radius ${r} cm. Find the full length of chord AB.${svg}`,
        ko: `반지름 ${r} cm인 원에서 중심과 수직거리가 ${d} cm인 현 AB의 전체 길이를 구하세요.`,
        how: `현의 절반 = √(${r}² − ${d}²) = ${half} cm ⇒ 전체 현 길이 AB = 2 × ${half} = ${chord} cm`,
        opts: mkO(`${chord} cm`, [`${half} cm`, `${r - d} cm`, `${chord + 2} cm`, `${chord + 4} cm`])
      };
    },

    /* ===== 그래프 (graph) +6 ===== */
    g_quad: () => {
      const p = pk([-3, -2, 2, 3]), q = pk([-3, -2, 1, 2, 3]);
      const ox = 150, oy = 110, sc = 18;
      let pts = [];
      for (let x = p - 3.2; x <= p + 3.2; x += 0.2) {
        const y = 0.5 * (x - p) * (x - p) + q;
        const sx = ox + x * sc, sy = oy - y * sc;
        if (sy >= 12 && sy <= 182 && sx >= 14 && sx <= 286) pts.push(`${sx.toFixed(1)},${sy.toFixed(1)}`);
      }
      const vx = ox + p * sc, vy = oy - q * sc;
      const svg = svgWrap(`${axes(ox, oy)}<polyline class="ln dem" points="${pts.join(' ')}"/><circle class="pt" cx="${vx}" cy="${vy}" r="4"/><text x="${vx + 7}" y="${vy + 14}" class="gv">(${p}, ${q})</text>`);
      const pStr = p > 0 ? `(x − ${p})²` : `(x + ${Math.abs(p)})²`;
      const qStr = q > 0 ? ` + ${q}` : ` − ${Math.abs(q)}`;
      const wP = p > 0 ? `(x + ${p})²` : `(x − ${Math.abs(p)})²`;
      const wQ = q > 0 ? ` − ${q}` : ` + ${Math.abs(q)}`;
      return {
        q: `The parabola shown has vertex (${p}, ${q}) and opens upwards with leading coefficient ½. Which equation matches the graph?${svg}`,
        ko: `꼭짓점이 (${p}, ${q})이고 아래로 볼록(최고차항 계수 ½)인 포물선의 식을 고르세요.`,
        how: `꼭짓점 형태 y = a(x − p)² + q에 (${p}, ${q}) 대입 ⇒ y = ½${pStr}${qStr}`,
        opts: mkO(`y = ½${pStr}${qStr}`, [`y = ½${wP}${qStr}`, `y = ½${pStr}${wQ}`, `y = −½${pStr}${qStr}`])
      };
    },
    g_grad: () => {
      const m = pk([-2, -1, 1, 2, 3]), c = pk([-2, -1, 1, 2, 3]);
      const ox = 150, oy = 105, sc = 20;
      const x1 = -4, y1 = m * x1 + c, x2 = 4, y2 = m * x2 + c;
      const svg = svgWrap(`${axes(ox, oy)}<line class="ln dem" x1="${ox + x1 * sc}" y1="${oy - y1 * sc}" x2="${ox + x2 * sc}" y2="${oy - y2 * sc}"/><circle class="pt" cx="${ox}" cy="${oy - c * sc}" r="4"/><circle class="pt" cx="${ox + sc}" cy="${oy - (m + c) * sc}" r="4"/><text x="${ox + 7}" y="${oy - c * sc + 4}" class="gv">(0, ${c})</text><text x="${ox + sc + 6}" y="${oy - (m + c) * sc + 4}" class="gv">(1, ${m + c})</text>`);
      const mTxt = m === 1 ? 'x' : m === -1 ? '−x' : `${m}x`;
      const cTxt = c > 0 ? ` + ${c}` : ` − ${Math.abs(c)}`;
      const cSw = c === 1 ? 'x' : c === -1 ? '−x' : `${c}x`;
      return {
        q: `A straight line passes through (0, ${c}) and (1, ${m + c}) as shown. Find its equation.${svg}`,
        ko: `두 점 (0, ${c})와 (1, ${m + c})를 지나는 직선의 방정식을 구하세요.`,
        how: `기울기 m = (${m + c} − ${c}) / (1 − 0) = ${m}, y절편 c = ${c} ⇒ y = ${mTxt}${cTxt}`,
        opts: mkO(`y = ${mTxt}${cTxt}`, [
          `y = ${-m === 1 ? 'x' : -m === -1 ? '−x' : (-m) + 'x'}${cTxt}`,
          `y = ${mTxt}${c > 0 ? ' − ' + c : ' + ' + Math.abs(c)}`,
          `y = ${cSw} ${m >= 0 ? '+ ' + m : '− ' + Math.abs(m)}`,
          `y = ${mTxt}${c > 0 ? ' + ' + (c + 2) : ' − ' + (Math.abs(c) + 2)}`
        ])
      };
    },
    g_area: () => {
      const a = pk([1, 2]), b = pk([2, 4]), u = pk([2, 4]);
      const y0 = b, yu = a * u + b, area = ((y0 + yu) * u) / 2;
      const ox = 55, oy = 155, sx = 42, sy = 10;
      const svg = svgWrap(`${axes(ox, oy)}<polygon class="gs sh" points="${ox},${oy} ${ox},${oy - y0 * sy} ${ox + u * sx},${oy - yu * sy} ${ox + u * sx},${oy}"/><line class="ln dem" x1="${ox - 20}" y1="${oy - (b - a * 0.5) * sy}" x2="${ox + (u + 0.8) * sx}" y2="${oy - (a * (u + 0.8) + b) * sy}"/><text x="${ox + u * sx - 6}" y="${oy + 16}" class="gv">${u}</text><text x="${ox - 24}" y="${oy - y0 * sy + 4}" class="gv">${y0}</text><text x="${ox + u * sx + 6}" y="${oy - yu * sy + 4}" class="gv">(${u}, ${yu})</text>`);
      return {
        q: `Find the shaded area under y = ${a === 1 ? '' : a}x + ${b} between x = 0 and x = ${u}.${svg}`,
        ko: `x = 0부터 x = ${u}까지 직선 y = ${a === 1 ? '' : a}x + ${b} 아래 색칠된 넓이를 구하세요.`,
        how: `∫₀^${u} (${a === 1 ? '' : a}x + ${b}) dx = ½(${y0} + ${yu}) × ${u} = ${area}`,
        opts: mkO(`${area}`, [`${yu * u}`, `${y0 * u}`, `${area + u}`, `${area + 4}`, `${Math.max(1, area - 2)}`])
      };
    },
    g_trig: () => {
      const A = pk([2, 3, 4]), B = pk([1, 2, 3]);
      const period = B === 1 ? '360°' : B === 2 ? '180°' : '120°';
      const altA = A === B ? A + 1 : B;
      const altP = B === 1 ? '180°' : `${360 * B}°`;
      const ox = 40, oy = 100;
      let pts = [];
      for (let x = 0; x <= 230; x += 4) {
        const rad = (x / 230) * 2 * Math.PI * B;
        pts.push(`${ox + x},${(oy - 45 * Math.sin(rad)).toFixed(1)}`);
      }
      const svg = svgWrap(`${axes(ox, oy)}<polyline class="ln dem" points="${pts.join(' ')}"/><text x="${ox - 22}" y="${oy - 42}" class="gv">${A}</text><text x="${ox - 28}" y="${oy + 50}" class="gv">−${A}</text><text x="${ox + 206}" y="${oy + 16}" class="gv">360°</text>`);
      return {
        q: `The graph shows y = ${A} sin(${B === 1 ? '' : B}x) for 0° ≤ x ≤ 360°. State its amplitude and period.${svg}`,
        ko: `그래프 y = ${A} sin(${B === 1 ? '' : B}x)의 진폭과 주기를 고르세요.`,
        how: `진폭 = |${A}| = ${A}, 주기 = 360° / ${B} = ${period}`,
        opts: mkO(`진폭 ${A}, 주기 ${period}`, [`진폭 ${altA}, 주기 ${period}`, `진폭 ${A}, 주기 ${altP}`, `진폭 ${2 * A}, 주기 ${period}`, `진폭 ${A + 1}, 주기 ${altP}`])
      };
    },
    g_exp: () => {
      const a = pk([2, 3, 5]), b = pk([2, 3]);
      const ox = 95, oy = 155;
      let pts = [];
      for (let x = -1.5; x <= 2.1; x += 0.15) {
        const sx = ox + x * 48, sy = oy - a * Math.pow(b, x) * 4.5;
        if (sy >= 14 && sy <= 178) pts.push(`${sx.toFixed(1)},${sy.toFixed(1)}`);
      }
      const svg = svgWrap(`${axes(ox, oy)}<polyline class="ln dem" points="${pts.join(' ')}"/><circle class="pt" cx="${ox}" cy="${(oy - a * 4.5).toFixed(1)}" r="4"/><text x="${ox + 7}" y="${(oy - a * 4.5 + 4).toFixed(1)}" class="gv">(0, ${a})</text><text x="${ox + 52}" y="${(oy - a * b * 4.5 + 4).toFixed(1)}" class="gv">(1, ${a * b})</text>`);
      return {
        q: `An exponential curve y = a · bˣ passes through (0, ${a}) and (1, ${a * b}). Find a and b.${svg}`,
        ko: `지수곡선 y = a · bˣ가 (0, ${a})와 (1, ${a * b})를 지날 때 a와 b를 구하세요.`,
        how: `x = 0에서 y = a = ${a}; x = 1에서 ${a}b = ${a * b} ⇒ b = ${b}`,
        opts: mkO(`a = ${a}, b = ${b}`, [a === b ? `a = ${a + 1}, b = ${b}` : `a = ${b}, b = ${a}`, `a = ${a}, b = ${a * b}`, `a = 1, b = ${a * b}`, `a = ${a}, b = ${b + 1}`])
      };
    },
    g_trans: () => {
      const h = pk([-3, -2, 2, 3]), k = pk([-2, 2, 3]);
      const ox = 150, oy = 115, sc = 16;
      const curve = (dx, dy) => {
        const pts = [];
        for (let t = -2.6; t <= 2.6; t += 0.2) {
          const sx = ox + (t + dx) * sc, sy = oy - (0.6 * t * t + dy) * sc;
          if (sy >= 12 && sy <= 182 && sx >= 14 && sx <= 286) pts.push(`${sx.toFixed(1)},${sy.toFixed(1)}`);
        }
        return pts.join(' ');
      };
      const svg = svgWrap(`${axes(ox, oy)}<polyline class="ln old" points="${curve(0, 0)}"/><polyline class="ln dem" points="${curve(h, k)}"/><text x="${ox + h * sc + 6}" y="${oy - k * sc + 14}" class="gv">(${h}, ${k})</text>`);
      const hIn = h > 0 ? `x − ${h}` : `x + ${Math.abs(h)}`;
      const hWr = h > 0 ? `x + ${h}` : `x − ${Math.abs(h)}`;
      const kOut = k > 0 ? ` + ${k}` : ` − ${Math.abs(k)}`;
      const kWr = k > 0 ? ` − ${k}` : ` + ${Math.abs(k)}`;
      return {
        q: `The dashed curve y = f(x) with vertex (0, 0) is translated to the solid curve with vertex (${h}, ${k}). Write the transformed function.${svg}`,
        ko: `점선 y = f(x)를 실선(꼭짓점 (${h}, ${k}))으로 평행이동한 식을 고르세요.`,
        how: `x축으로 ${h}, y축으로 ${k} 평행이동 ⇒ y = f(${hIn})${kOut}`,
        opts: mkO(`y = f(${hIn})${kOut}`, [`y = f(${hWr})${kOut}`, `y = f(${hIn})${kWr}`, `y = f(${hWr})${kWr}`])
      };
    }
  };

  Object.assign(GEN, NEW_GEO);
  // 기초 단원(sem === 0, 예: f1 음수와 계산 순서)에는 절대 넣지 않고, 주제에 맞는 정규 수학 단원 + GKD(plane/solid/graph)에만 등록한다.
  const mathUnits = (typeof ALLU !== 'undefined' ? ALLU : Object.values(BY)).filter(u => u && u.sem > 0 && /^(math|tech|fm)$/.test(u.s));
  const findU = (re, kind) => {
    const hit = mathUnits.find(u => re.test((u.en || '') + ' ' + (u.t || '')));
    if (hit) return hit.id;
    const pool = Object.keys(GKD[kind] || {}).filter(id => BY[id] && BY[id].sem > 0);
    return pool[0] || (mathUnits[0] && mathUnits[0].id) || '';
  };
  const reg = (u, kind, name) => {
    if (!u || !BY[u] || !BY[u].sem) return;
    GEO[u] = [...new Set([...(GEO[u] || []), name])];
    GKD[kind] = GKD[kind] || {};
    GKD[kind][u] = [...new Set([...(GKD[kind][u] || []), name])];
    BY[u].gen = [...new Set([...(BY[u].gen || []), name])];
  };
  const mapList = [
    ['g_sector', 'plane', /radian|sector|circle|호도|부채꼴|원/i],
    ['g_sine',   'plane', /trig|sine|triangle|삼각/i],
    ['g_circle', 'plane', /circle|tangent|원/i],
    ['g_trap',   'plane', /area|trapez|integr|넓이|적분/i],
    ['g_chord',  'plane', /circle|chord|원/i],
    ['g_prism',  'solid', /volume|solid|mensur|부피|입체|기둥/i],
    ['g_quad',   'graph', /quadrat|parabol|이차/i],
    ['g_grad',   'graph', /straight|line|coord|직선|좌표/i],
    ['g_area',   'graph', /integr|area|적분/i],
    ['g_trig',   'graph', /trig|삼각/i],
    ['g_exp',    'graph', /expon|log|지수|로그/i],
    ['g_trans',  'graph', /transform|curve|graph|변환|그래프/i],
  ];
  for (const [name, kind, re] of mapList) reg(findU(re, kind), kind, name);
})();
const geoU = () => Object.keys(GEO).filter(u => ACTU.has(u) && inR({ sem: BY[u].sem || 1 })).sort((a, b) => BY[a].sem - BY[b].sem || UNITS.indexOf(BY[a]) - UNITS.indexOf(BY[b])); // 배우는 순서대로. 기초가 먼저
const geoK = k => GKD[k] ? Object.keys(GKD[k]).filter(u => ACTU.has(u) && inR({ sem: BY[u].sem || 1 })) : [];
function startGeo(k) {
  const M = GKD[k] || GEO, by = mix(GKD[k] ? geoK(k) : geoU()).map(u => mix(M[u]).map(g => u + ':g:' + g)), ks = []; while (by.some(k => k.length)) for (const k of by) if (k.length) ks.push(k.pop());
  const qs = mix(pick41(ks, Math.min(8, ks.length))); if (!qs.length) return; const from = view;
  prep5('도형·그래프 문제 모아 풀기', `${qs.length}문제 · 30분 · 노트와 펜을 준비하세요.`, () => { ses = { k: 'test', s: MS || 'fm', idx: -1, from, geo: 1, qs, i: 0, n: 0, step: 'quiz', t0: Date.now(), ans: [], lim: 30 }; render(); scrollTo(0, 0); });
}
const geoBox = () => { const L = [['plane', '평면도형'], ['solid', '입체도형'], ['graph', '그래프']].filter(([k]) => geoK(k).length); return L.length ? `<div class="mock gap"><h2>도형과 그래프 문제 모아 풀기</h2><p>그림을 보고 푸는 수학 문제예요. 숫자와 그림이 매번 바뀌어요.</p><p class="sm mu">${geoU().map(u => BY[u].t).join(', ')} 단원에서 나와요.</p><div class="row"><button class="b" data-a="geo">섞어서 8문제</button>${L.map(([k, n]) => `<button class="b s" data-a="geo" data-v="${k}">${n}만</button>`).join('')}</div></div>` : ''; };
/* 용어 시험: 반 시험의 '용어를 영어로 쓰기'와 '정의 쓰기'를 닮았다. tq = {w 용어 열, d 정의 넷, a 쓴 답, st do|mark, ck 정의에서 맞은 것} */
let tq = null;
const tqS = x => String(x || '').toLowerCase().replace(/[-–]/g, ' ').replace(/\b(a|an|the)\b/g, '').replace(/\s+/g, ' ').trim(), tqOk = (w, a) => w[1].some(e => tqS(e) === tqS(a));
const tqNew = () => { const m = S.tqm = S.tqm || {}, w = L => mix(L).sort((a, b) => (m[b[0]] || 0) - (m[a[0]] || 0)); tq = { w: mix([...w(TQW).slice(0, 5), ...mix(TQW)].filter((x, i, a) => a.indexOf(x) === i).slice(0, 10)), d: w(TQD).slice(0, 4), a: {}, st: 'do', ck: {} }; };
const tqBox = () => MS ? `<div class="mock gap"><h2>수학 용어 시험</h2><p>용어 10개를 영어로 쓰고, 정의 4개를 영어로 써요. 반에서 보는 시험의 용어 문제와 같은 방식이에요. 틀린 용어는 다음에 먼저 나와요.</p><div><button class="b" data-a="tqgo">용어 시험 보기</button></div></div>` : '';
function tqView() {
  const mk = tq.st === 'mark', n = tq.w.filter((w, i) => tqOk(w, tq.a[i])).length;
  return `<section class="w"><div class="study math"><div class="row mxh"><button class="b s q bk" data-a="tqx">뒤로</button>${mk ? `<b class="tn">용어 ${n} / ${tq.w.length}</b>` : ''}</div><h1 style="font-size:30px">수학 용어 시험</h1>
  <div class="gap"><h2>Translate the following into English.</h2>${tq.w.map((w, i) => { const v = tq.a[i] || '', ok = mk && tqOk(w, v); return mk ? `<div class="ans ${ok ? 'r' : 'x'}"><p><b>${w[0]}</b> <span lang="en">${esc(w[1][0])}</span></p>${ok ? '' : `<p class="sm">${v ? `내가 쓴 답: ${esc(v)}` : '비워 뒀어요'}</p>`}</div>` : `<label class="f">${i + 1}. ${w[0]}<input data-tq="${i}" lang="en" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(v)}" style="max-width:340px"></label>`; }).join('')}</div>
  <div class="gap"><h2>Give a definition of the following terms in English.</h2>${tq.d.map((d, i) => { const v = tq.a['d' + i] || ''; return mk ? `<div class="gap" style="gap:8px"><p lang="en"><b>${d[0]}</b></p><p class="sm" lang="en">${v ? esc(v) : '<span lang="ko">비워 뒀어요</span>'}</p><div class="ans r"><p lang="en">${d[1]}</p><p class="sm">꼭 있어야 할 내용: ${d[2]}</p></div><div class="row" role="group" aria-label="${esc(d[0])} 스스로 채점"><button class="b s" data-a="tqck" data-v="${i}|1" aria-pressed="${tq.ck[i] === 1}">뜻이 맞아요</button><button class="b s" data-a="tqck" data-v="${i}|0" aria-pressed="${tq.ck[i] === 0}">다시 외울래요</button></div></div>` : `<label class="f"><span lang="en">${d[0]}</span><textarea data-tq="d${i}" lang="en" rows="2" spellcheck="false">${esc(v)}</textarea></label>`; }).join('')}</div>
  <div>${mk ? '<button class="b p" data-a="tqgo">새 용어로 한 번 더</button>' : '<button class="b p" data-a="tqend">채점하기</button>'}</div></div></section>`;
}
app.addEventListener('input', e => { const k = e.target.dataset && e.target.dataset.tq; if (k && tq) tq.a[k] = e.target.value; });
const testDue = () => studied().length >= 4 && ((S.tests.length ? S.tests[S.tests.length - 1].d : S.born) <= day(-7));

/* 짧은 모의시험 칸. 모의고사 탭에서 쓴다 */
function mock() {
  const U = studied(), has = k => k === 'all' || U.some(u => u.s === k); if (!has(tsub)) tsub = 'all';
  return `<div class="mock gap" id="mock" tabindex="-1"><h2>짧은 모의시험</h2>${U.length >= 2 ? `<p>배운 단원을 섞어서 시간을 재고 풀어요. 정답은 다 풀고 한 번에 보여 줘요.</p><div class="row" role="group" aria-label="시험 볼 과목">${[['all', '전체']].concat(SK.map(s => [s, SUBJECTS[s].ko])).filter(([k]) => has(k)).map(([k, x]) => `<button class="chip" data-a="tsub" data-v="${k}" aria-pressed="${tsub === k}">${x}</button>`).join('')}</div><div class="row"><button class="b" data-a="test" data-v="10">10문제 · 15분</button><button class="b" data-a="test" data-v="20">20문제 · 30분</button></div>` : `<p class="mu">단원 두 개를 공부하면 열려요. 지금은 ${U.length}개 했어요.</p>`}${S.tests.length ? `<div>${S.tests.slice(-3).reverse().map(x => `<div class="tr" style="--c:var(--ink);padding:5px 0;grid-template-columns:7em minmax(0,1fr) auto"><span class="sm">${esc(x.d.slice(5).replace('-', '/'))} ${x.s === 'all' ? '전체' : SUBJECTS[x.s]?.ko || ''}</span><span class="tk"><i style="width:${x.r / x.n * 100}%"></i></span><span class="sm">${+x.r}/${+x.n}</span></div>`).join('')}</div>` : ''}</div>`;
}

/* ---------- 공부 시간 ----------
   S.log[날]: 과목마다 분, etc 영어, w 예전에 스톱워치로 잰 분.
   스톱워치는 없앴다. 켜 둔 채로 남은 것(S.tm)이 있으면 그 시간만 기록에 넣고 끈다 */
const TK = ALLS.concat('etc'), TC = () => ADV ? SK.slice() : SK.concat('etc'), tn = s => s === 'etc' ? '영어' : SUBJECTS[s].ko, r2 = x => Math.round(x * 100) / 100;
const dayMin = d => TK.reduce((t, s) => t + ((S.log[d] || {})[s] || 0), 0);
const hm = m => { m = Math.round(m); return m >= 60 ? `${Math.floor(m / 60)}시간${m % 60 ? ' ' + m % 60 + '분' : ''}` : m + '분'; };
const hms = s => `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
const dstr = t => { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
let rv = { m: '', d: '', said: '' };
function swPut(d, s, m, w) { const L = S.log[d] = S.log[d] || {}; L[s] = Math.max(0, r2((L[s] || 0) + m)); if (w) { L.w = L.w || {}; L.w[s] = Math.max(0, r2((L.w[s] || 0) + m)); } }
function swStop() { // 자정을 넘기면 날마다 나누어 넣는다. 12시간이 넘으면 거기서 자른다
  if (!S.tm) return; const { s, t0 } = S.tm, end = Math.min(Date.now(), t0 + 12 * 36e5); let a = t0; const ps = []; S.tm = null;
  if (end - t0 >= 1e4) while (a < end) { const n = new Date(a); n.setHours(24, 0, 0, 0); const b = Math.min(end, +n); ps.push([dstr(a), r2((b - a) / 6e4)]); a = b; }
  for (const [d, m] of ps) swPut(d, s, m, 1); save();
}
// 오늘 한 칸. S.cd[날]: 그날 끝낸 칸을 모두 센 것. 계획에 없던 단원이나 시험형 문제도 들어간다
function doneBox() {
  const it = S.plan.items.filter(i => i.k === 'learn' || i.k === 'work'), n = it.length, dn = it.filter(i => i.done).length, ex = Math.max(0, ((S.cd || {})[day()] || 0) - dn), by = SK.map(s => [s, it.filter(i => i.s === s && i.done).length, it.filter(i => i.s === s).length]).filter(x => x[2]);
  return `<div class="mock gap" id="dnb"><div class="row" style="justify-content:space-between"><h2>오늘 끝낸 칸</h2><button class="b s q mr" data-a="go" data-v="rec">기록 보기</button></div><p class="tn" style="font-size:44px;font-weight:600;line-height:1.1">${dn}<span style="font-size:24px"> / ${n}칸</span></p><div class="pip" aria-hidden="true">${it.map(i => `<i class="${i.s}${i.done ? ' on' : ''}"></i>`).join('')}</div><p class="sm">${by.map(([s, a, b]) => `<span class="${s}"><b class="nm">${nmW(s)}</b> ${a}/${b}</span>`).join(' · ')}</p><p class="sm mu">${!n ? '오늘은 정해진 칸이 없어요.' : dn >= n ? '오늘 칸을 모두 끝냈어요.' : dn ? `${n - dn}칸 남았어요.` : '첫 칸을 끝내면 여기가 채워져요.'}${ex ? ` 계획 말고도 <b>${ex}칸</b>을 더 했어요.` : ''}</p></div>`;
}
// 경제는 1학기가 미시, 2학기가 거시
const semN = (s, k, en) => !k ? '기초' : k + '학기' + (s === 'econ' ? (k === 1 ? ' · 미시경제학' : ' · 거시경제학') + (en ? ` <span class="sm" style="font-weight:500" lang="en">${k === 1 ? 'Microeconomics' : 'Macroeconomics'}</span>` : '') : '');
const cell0 = () => S.cfg.lv0 || 3; let cmsg = ''; // 처음 설정에서 고른 칸 수. 기록이 없으면 추천값 3
// 뒤로: 칸을 바꾸기 전 상태. 그 뒤에 계획이 달라졌으면(칸을 끝냈거나 단원을 바꿈) 되돌리지 않는다
let cun = []; const cmark = a => { const b = cst(); if (a === b) return; if (!cun.length || cun[cun.length - 1][1] !== a) cun = []; cun.push([a, b]); cun = cun.slice(-30); }, cst = () => JSON.stringify([S.plan, S.level, S.levelDay, S.cfg.fix]), cback = () => cun.length > 0 && cun[cun.length - 1][1] === cst();
// 칸 수를 바꾸면 위아래 글과 목록의 높이가 달라진다. 누른 칸이 화면에서 움직이지 않게 자리를 맞춘다
const cellAt = f => { const q = () => app.querySelector('#clb')?.getBoundingClientRect().top, a = q(); f(); const b = q(); if (a !== undefined && b !== undefined && Math.abs(b - a) > .5) scrollBy({ top: b - a, behavior: 'instant' }); };
// 오늘 계획은 끝난 칸과 바꾼 단원을 그대로 두고 끝에서 한 칸 더하거나 뺀다. 끝이면 false
const cellN = () => S.plan.items.filter(i => i.k === 'learn' || i.k === 'work').length;
function cellDo(d) {
  const it = S.plan.items, n = cellN(); if (d > 0) { if (n >= 30) return false; fill(it, it.filter(i => i.k === 'learn').length + 1); if (cellN() === n) return false; } else { const j = it.map((i, k) => i.k === 'learn' && !i.done ? k : -1).filter(k => k >= 0).pop(); if (j === undefined || n < 2) return false; it.splice(j, 1); }
  S.level = Math.max(1, cellN()); S.levelDay = day(); S.cfg.fix = 1; S.plan.less = 0; cmsg = ''; return true;
}
const cellEnd = (was, v) => { cmark(was); save(); cellAt(render); const b = app.querySelector(`[data-a=cell][data-v="${v}"]`); if (b) (b.disabled ? app.querySelector('[data-a=cell]:not([disabled])') : b)?.focus({ preventScroll: true }); };
/* 꾹 누르면 계속 바뀐다. 누르는 동안 화면을 새로 그리면 손가락 밑의 단추가 사라지므로 숫자만 바꾸고, 뗄 때 한 번 그린다. 한 번 누른 것은 '뒤로'도 한 번이다 */
const clH = { t: 0, on: 0, held: 0 };
const clEnd = () => { if (!clH.on) return; clH.on = 0; clearTimeout(clH.t); if (!clH.held) return; const { was, v } = clH; setTimeout(() => { cellEnd(was, v); }, 40); setTimeout(() => { if (!clH.on) clH.held = 0; }, 400); };
app.addEventListener('pointerdown', e => {
  const b = e.target.closest('[data-a=cell]'); if (!b || b.disabled || e.button || clH.on) return; clH.held = 0; clH.on = 1; clH.v = b.dataset.v; clH.was = cst(); const d = +b.dataset.v, t0 = Date.now() + 400;
  const go = () => { if (!clH.on || !b.isConnected) return clEnd(); if (!cellDo(d)) return clearTimeout(clH.t); clH.held = 1; const n = cellN(), N = document.getElementById('cln'), M = document.getElementById('clm'); if (N) N.textContent = n + '칸'; if (M) M.textContent = hm(n * BLOCK); clH.t = setTimeout(go, Math.max(60, 190 - (Date.now() - t0) / 12)); };
  clearTimeout(clH.t); clH.t = setTimeout(go, 400);
});
for (const k of ['pointerup', 'pointercancel', 'blur']) addEventListener(k, clEnd); document.addEventListener('visibilitychange', () => { if (document.hidden) clEnd(); });
app.addEventListener('pointerout', e => { if (clH.on && e.pointerType === 'mouse' && e.target.closest('[data-a=cell]') && !e.relatedTarget?.closest?.('[data-a=cell]')) clEnd(); });
app.addEventListener('contextmenu', e => { if (e.target.closest('[data-a=cell],[data-a=fcn]')) e.preventDefault(); });
function cellBox() {
  const it = S.plan.items, n = it.filter(i => i.k === 'learn' || i.k === 'work').length, dn = it.filter(i => (i.k === 'learn' || i.k === 'work') && i.done).length;
  return `<div class="cel"><span><b>하루 공부 칸</b> <span class="sm mu">한 칸 25분</span></span><div class="row" style="gap:8px;flex-wrap:nowrap"><button class="b s" data-a="cell" data-v="-1" aria-label="한 칸 줄이기"${n <= Math.max(1, dn) ? ' disabled' : ''}>−</button><b class="tn" id="cln" style="min-width:3.4em;text-align:center" aria-live="polite">${n}칸</b><button class="b s" data-a="cell" data-v="1" aria-label="한 칸 늘리기"${n >= 30 ? ' disabled' : ''}>＋</button></div><span class="sm mu">약 <span id="clm">${hm(n * BLOCK)}</span> · ${S.cfg.fix ? '직접 정한 칸 수예요. 앱이 바꾸지 않아요.' : `앱이 맞춰요. 일주일에 ${upD()}일을 다 채우면 한 칸씩, 8칸까지 늘어나요.`}${n > 8 ? '<br>많이 하는 날도 복습부터 하고, 두 칸마다 쉬어 주세요.' : ''}</span>${S.cfg.fix || n !== cell0() || cback() ? `<div class="row" style="gap:8px">${cback() ? '<button class="b s" data-a="cellundo">뒤로</button>' : ''}${S.cfg.fix ? '<button class="b s" data-a="cellauto">앱에 맡기기</button>' : ''}${S.cfg.fix || n !== cell0() ? `<button class="b s" data-a="cellreset">${cell0()}칸으로 초기화</button>` : ''}</div>` : ''}<span class="sm" role="status">${cmsg}</span></div>${lapLine()}`;
}
// 1회독: 고른 범위의 단원을 모두 한 번 통과하는 데 드는 칸과 날짜. 과목 비율대로 나눠서 센다
let lapN = 0, lapOp = 0, lapMsg = ''; // 0이면 지금 하루 칸 수
const lapO = () => ({ d: 5, mb: S.cfg.base ? 1 : 0, eb: eb() ? 1 : 0, gb: SK.some(s => s !== MS && s !== 'econ' && bOn(s)) ? 1 : 0, ...(S.cfg.lap || {}), r: String(rng()), w: rdR(), d: 7 - rdR().length }); // w: 쉬는 요일들. 알림의 요일을 그대로 쓴다
const lapSet = x => { S.cfg.lap = { ...S.cfg.lap, ...x }; }, lapB = k => { if (S.cfg.lap) delete S.cfg.lap[k]; }; // 기초를 켜고 끄면 날짜 계산도 그대로 따라간다
// 공부 날 q일치를 끝내는 날이 오늘부터 며칠째인지. 쉬는 요일 w는 건너뛰고, 오늘은 f만큼만 쓸 수 있다
function lapDays(q, w, f) {
  if (q <= 1e-9) return 0; const sz = 7 - w.length; let d = new Date().getDay(), n = 1; if (!w.includes(d)) q -= f;
  const k = Math.max(0, Math.floor(q / sz) - 1); q -= k * sz; n += k * 7; while (q > 1e-9) { d = (d + 1) % 7; n++; if (!w.includes(d)) q--; } return n;
}
const lapSd = (n, w) => { const d = new Date().getDay(); let c = Math.floor(n / 7) * (7 - w.length); for (let i = 0; i < n % 7; i++) if (!w.includes((d + i) % 7)) c++; return c; }; // 오늘부터 n일 가운데 공부하는 날 수
const lapUs = o => UNITS.filter(u => u.sem ? o.r === 'all' || u.sem === +o.r : lpO().n < 2 && o.r !== '2' && (u.s === 'econ' ? o.eb : u.s === MS ? o.mb : o.gb));
function lapCalc(o, n) {
  const w = shares(), us = lapUs(o), f = Math.max(0, n - SK.reduce((t, s) => t + cdn(s), 0)) / n; // f: 오늘 남은 몫
  const by = SK.map(s => { const a = us.filter(u => u.s === s), l = a.filter(u => !ld(u)), c = l.reduce((t, u) => t + (low(u) ? 2 : 1), 0); return { s, all: a.length, left: l.length, c, days: lapDays(c / (w[s] * n), o.w, f) }; });
  const c = by.reduce((t, x) => t + x.c, 0); return { by, c, left: by.reduce((t, x) => t + x.left, 0), all: us.length, days: Math.max(...by.map(x => x.days)), even: lapDays(c / n, o.w, f) };
}
const lapD = n => { const d = day(Math.max(0, n - 1)); return d.slice(0, 4) + '년 ' + md(d); }, lapT = n => n < 14 ? n + '일' : n < 70 ? `약 ${Math.round(n / 7)}주` : `약 ${Math.round(n / 30.4)}개월`;
const lapLine = () => { const L = lapCalc(lapO(), S.level); return `<div class="row" style="justify-content:space-between"><span class="sm">${L.c ? `${dSay(S.level)} 하면 <b>${lapD(L.days)}쯤</b> ${lpNm()}을 끝내요.${fp().k === 'lap' ? (V => V.left ? ` 단어도 하루 <b>${V.g}개</b>씩 보면 그때 함께 끝나요.` : '')(vLap()) : ''}` : `${lpNm()}의 단원을 다 돌았어요.`}</span><button class="b s q mr" data-a="lapgo">자세히</button></div>`; };
// 고른 범위의 끝나는 날. 전체를 골랐으면 1학기가 끝나는 날도 함께 보여 준다
function lapSay(n) {
  const o = lapO(), L = lapCalc(o, n), one = r => lapCalc({ ...o, r }, n), F = one('1');
  if (!L.c) return `<p><b>${lpNm()}의 단원을 다 돌았어요.</b> ${NSW} 과목 최종 테스트를 모두 통과하면 ${lpNm()}이 끝나고 다음 회독이 시작돼요.</p><div class="row"><button class="b p" data-a="go" data-v="lap">최종 테스트 보러 가기</button>${rng() === 'all' ? '' : `<button class="b" data-a="rng" data-v="${rng() === 1 ? 2 : 'all'}">${rng() === 1 ? '2학기로 넘어가기' : '전체로 바꾸기'}</button>`}</div>`;
  return `<p>${dSay(n)} 하면 <b style="font-size:21px">${lapD(L.days)}쯤</b> ${lpNm()}을 끝내요.</p>${rng() === 'all' && S.cfg.sem !== 'mix' && S.cfg.sem !== 2 ? `<p class="sm">${F.c ? `그 가운데 1학기는 <b>${lapD(F.days)}쯤</b> 끝나요.` : '1학기는 이미 다 돌았어요.'}</p>` : ''}`;
}
function lapBox() {
  if (!lapOp) return `<div class="mock gap" id="lap" style="gap:14px"><div class="gap" style="gap:8px"><h2 style="font-size:21px">어디까지 공부할까요?</h2>${rngB()}<p class="sm mu">${rng() === 'all' ? '한 학기만 먼저 완벽하게 하고 싶으면 골라 보세요.' : `오늘 계획도 <b>${RNM[rng()]}</b> 단원에서만 나와요. 다른 학기의 기록은 그대로 있어요.`}</p></div><div class="gap" style="gap:4px" aria-live="polite">${lapSay(S.level)}</div><div class="gap" style="gap:8px"><p class="sm">공부하는 날</p>${rdChips()}<p class="sm mu">매일 공부 알림도 이 요일에 와요.</p></div><div><button class="b s q" data-a="lapop">자세히 계산하기</button></div></div>`;
  const o = lapO(), n = lapN || S.level, L = lapCalc(o, n), chip = (k, v, t, on) => `<button class="chip" data-a="lap" data-v="${k}:${v}" aria-pressed="${on}">${t}</button>`;
  const by = isD(o.by) && o.by > day() ? o.by : '', ex = by || (L => L.length ? exD(L[L.length - 1]) : '')(exS()), left = isD(ex) ? Math.round((new Date(ex + 'T00:00') - new Date(day() + 'T00:00')) / 864e5) : 0;
  let need = 0; if (left > 0 && L.c) for (need = 1; need <= 30 && lapCalc(o, need).days > left; need++);
  const mx = Math.max(1, ...L.by.map(x => x.c));
  return `<div class="mock gap" id="lap" style="gap:18px"><div class="row" style="justify-content:space-between"><h2>1회독에 걸리는 시간</h2><button class="b s" data-a="lapop">접기</button></div><p class="sm mu">고른 범위에 남은 단원을 모두 한 번씩 통과할 때까지예요. 범위를 고르면 오늘 계획도 거기서만 나와요.</p>
  <div class="gap" style="gap:10px">${rngB()}
  ${o.r === '2' ? '' : `<div class="row" role="group" aria-label="기초 단원">${MS ? chip('mb', o.mb ? 0 : 1, '수학 기초 넣기', !!o.mb) : ''}${FE.length ? chip('eb', o.eb ? 0 : 1, '경제 기초 넣기', !!o.eb) : ''}${(L => L.length ? chip('gb', o.gb ? 0 : 1, `${L.map(bName).join(', ')} 기초 넣기`, !!o.gb) : '')(SK.filter(s => s !== MS && s !== 'econ'))}</div>`}
  <div class="row"><span class="row" style="gap:8px;flex-wrap:nowrap"><span class="sm">하루</span><button class="b s" data-a="lapn" data-v="-1" aria-label="하루 한 칸 줄여 보기"${n <= 1 ? ' disabled' : ''}>−</button><b class="tn" style="min-width:2.6em;text-align:center">${n}칸</b><button class="b s" data-a="lapn" data-v="1" aria-label="하루 한 칸 늘려 보기"${n >= 30 ? ' disabled' : ''}>＋</button></span></div><div class="gap" style="gap:8px"><p class="sm">공부하는 날</p>${rdChips()}<p class="sm mu">매일 공부 알림도 이 요일에 와요.</p></div></div>
  ${L.c ? `<div class="gap" style="gap:4px" aria-live="polite"><p style="font-size:26px;font-weight:600;line-height:1.3">${lapD(L.days)}쯤<br>${lpNm()}을 끝내요</p><p>${lapT(L.days)} 걸려요. 남은 공부는 <b>${L.left}단원, ${L.c}칸, ${hm(L.c * BLOCK)}</b>이에요.</p></div>
  <div>${L.by.filter(x => x.all).map(x => `<div class="tr ${x.s}" style="padding:6px 0;grid-template-columns:${SK.some(s => SUBJECTS[s].ko.length > 3) ? 6 : 3}em minmax(0,1fr) auto"><span class="nm">${nmW(x.s)}</span><span class="tk"><i style="width:${x.c / mx * 100}%"></i></span><span class="sm">${x.c ? `${x.left}단원 ${x.c}칸<br>${lapD(x.days)}` : '다 했어요'}</span></div>`).join('')}</div>
  ${L.days > L.even * 1.15 && L.days - L.even >= 7 ? `<p class="sm">과목 비율 때문에 끝나는 날이 서로 달라요. 남은 양에 맞춰 나누면 ${lapD(L.even)}쯤까지 당길 수 있어요. <button class="b s" data-a="go" data-v="goal">비율 보기</button></p>` : ''}
  <div class="gap" style="gap:10px;border-top:1px solid var(--line);padding-top:16px"><label class="f">언제까지 끝내고 싶어요?<input type="date" id="lby" value="${ex && left > 0 ? ex : ''}" min="${day(1)}" style="max-width:220px"></label>
  ${need ? `<p>${ex.slice(0, 4)}년 ${md(ex)}까지 <b>${left}일</b> 남았어요${by ? '' : '(' + NSW + ' 과목 가운데 가장 늦은 시험 날짜)'}. ${need > 30 ? '하루 30칸으로도 다 돌기 어려워요. 범위를 한 학기로 줄이거나 날짜를 늦춰 보세요.' : L.days <= left ? `하루 ${n}칸이면 <b>${left - L.days}일 일찍</b> 끝나요.${need < n ? ` 하루 ${need}칸만 해도 맞출 수 있어요.` : ''}` : `하루 <b>${need}칸</b>(${hm(need * BLOCK)})이면 맞출 수 있어요.${need > 10 ? ' 매일 하기에는 많은 양이에요. 날짜나 범위를 바꾸는 편이 나아요.' : ''}`}</p>${need <= 30 && need !== S.level ? `<div><button class="b" data-a="lapset" data-v="${need}">하루 ${need}칸으로 바꾸기</button></div>` : ''}` : '<p class="sm mu">날짜를 넣으면 하루 몇 칸이 필요한지 알려 줘요.</p>'}${lapMsg ? `<p class="sm" role="status">${lapMsg}</p>` : ''}</div>` : lapSay(n)}
  <p class="sm mu">한 칸 25분으로 센 어림이에요. ${ez() && SK.some(k => !/^(math|tech|fm)$/.test(k)) ? '쉬운 단계가 남은 단원은 두 칸으로 세요. ' : ''}매일 하는 복습, 과제, 다시 푸는 단원은 안 들어 있어서 실제로는 더 걸려요. −와 ＋로 칸을 바꿔 봐도 오늘 계획은 그대로예요.</p></div>`;
}
/* 목표 등급까지 드는 시간. 한 과목 일주일 시간 [꾸준히, 권장]. 수업과 영어는 빼고 과제는 넣는다.
   근거: NCUK 안내(30주에 자율 학습 660시간, 수업 18시간 중 과목 12시간 → 과목마다 약 5시간), 영국 고등학교 안내(과목마다 5시간, 가장 높은 성적은 세 과목 20–25시간). B 아래는 거기서 낮춰 잡은 어림 */
const AIMH = { 'A*': [20 / 3, 25 / 3], A: [5, 20 / 3], B: [4, 5], C: [3, 4], D: [2.5, 3], E: [2, 2.5], U: [2, 2.5] }, r5 = m => Math.round(m / 5) * 5;
const khf = m => Math.max(.5, Math.round(m / BLOCK * 2) / 2), kn1 = n => +n.toFixed(1) + '칸', cdn = s => Math.max((S.cs && S.cs.d === day() && S.cs[s]) || 0, S.plan ? S.plan.items.filter(i => i.s === s && i.done && /^(learn|work)$/.test(i.k)).length : 0); // 공부량은 반 칸까지 센다
const AIMW = { 'A*': [30, 45, 25], A: [40, 35, 25], B: [45, 30, 25] }, aimD = () => 7 - rdR().length; // 공부하는 날은 알림의 요일 하나로 정한다
// 과목마다 그 과목의 목표로 센다. 두 등급 이상 올려야 하거나 시험이 8주 안이면 권장, 아니면 평균에 맞춘다
/* 시험 날짜 칸과, 날짜로 정한 집중할 과목. 기준은 실제로 오늘 계획을 짜는 비율이다 */
const exIn = (id, ex, L) => `<div class="exi">${L.map(s => `<label class="${s}"><b class="nm">${nmW(s)}</b><input type="date" id="${id}-${s}" value="${esc(ex[s] || '')}" aria-label="${SUBJECTS[s].ko} 시험 날짜"></label>`).join('')}</div>`;
const rtBar = () => { const p = pcts(); return `<div class="bar" role="img" aria-label="${SK.map(s => SUBJECTS[s].ko + ' ' + p[s] + '%').join(', ')}">${SK.map(s => `<div class="${s}" style="width:${p[s]}%${SK.some(x => SUBJECTS[x].ko.length > 3) ? ';font-size:12px;line-height:1.35;text-align:center;align-content:center' : ';grid-auto-flow:column;justify-content:center;gap:5px'}"><span>${nmW(s)}</span> <span>${p[s]}%</span></div>`).join('')}</div>`; };
const exLv = s => { const p = shares()[s] * 100; return p >= 37 ? 2 : p < 30 ? 0 : 1; }, EXN = ['덜 집중해도 돼요', '평소대로', '더 집중하세요'];
const exDn = s => { const n = exL(s); return n === null ? '시험 날짜 없음' : n < 0 ? '시험 끝남' : n ? `시험까지 ${n}일` : '시험이 오늘이에요'; };
function exWhy(s) { // 왜 그 정도인지와, 지금 속도로 시험 전에 단원을 다 도는지
  const n = exL(s), g = SK.map(gap), o = [], mn = Math.min(...g), F = SK.map(exF), x = lapCalc(lapO(), S.level).by.find(y => y.s === s);
  if (n !== null && n < 0 && n >= -14) o.push('막 끝나서 다른 과목에 시간을 넘겨요. 다음 시험 날짜를 넣어 주세요.');
  else if (exF(s) > 1.05 && exF(s) >= Math.max(...F) - .001 && exV()) o.push('시험이 가장 가까워요.');
  else if (exF(s) > 1.05) o.push('시험이 8주 안이에요.');
  else if (exV()) o.push(n === null ? '날짜가 없어서 시험 몫을 안 더했어요.' : '시험이 아직 멀어요.');
  if (gap(s) > mn) o.push(`목표까지 ${gap(s)}등급 남았어요.`);
  if ((+S.cfg.adj[s] || 1) !== 1) o.push(`공부 비중을 ${S.cfg.adj[s] > 1 ? '높여' : '낮춰'} 두었어요.`);
  if (n > 0 && x.c) o.push(x.days <= n ? `남은 ${x.left}단원은 시험 ${n - x.days ? `${n - x.days}일 전에` : '날에 맞춰'} 다 돌아요.` : `<b>남은 ${x.left}단원을 시험 전에 다 못 돌아요.</b> 지금 속도면 ${x.days - n}일 늦어요.`);
  return o.join(' ');
}
const exRows = () => { const p = pcts(); return [2, 1, 0].map(k => [k, SK.filter(s => exLv(s) === k)]).filter(x => x[1].length).map(([k, L]) => `<div class="exg l${k}"><h3>${EXN[k]}</h3>${L.map(s => `<div class="${s}"><p><b class="nm">${nmW(s)}</b> ${p[s]}% · ${exDn(s)}</p>${(w => w ? `<p class="sm mu">${w}</p>` : '')(exWhy(s))}</div>`).join('')}</div>`).join(''); };
const exBox = () => `<div class="gap" id="exb"><h2>시험 날짜와 집중할 과목</h2><p>과목마다 가장 가까운 시험 날짜를 넣으세요. <b>8주 앞부터</b> 시험이 가까운 과목에 시간을 점점 더 주고, 시험이 끝나면 다른 과목으로 넘겨요.</p>${exIn('gex', S.cfg.ex || {}, SK)}<div class="mock gap" id="exr" aria-live="polite">${exRows()}</div><p class="sm mu">시험 날짜만이 아니라 목표까지 남은 등급, 학과, 공부 비중까지 합친 결과예요. 오늘 계획도 이 비율로 나와요. 남은 단원이 끝나는 날은 ${dSay(S.level)} 하는 것으로 센 어림이에요.${rng() === 'all' ? ' 시험 범위가 한 학기면 단원 탭의 ‘어디까지 공부할까요?’를 그 학기로 바꿔야 맞게 계산돼요.' : ''}</p></div>`;
const exCard = () => SK.some(s => exL(s) !== null && exL(s) >= -14) ? `<div class="mock gap"><div class="row" style="justify-content:space-between"><h2>시험 날짜로 본 집중할 과목</h2><button class="b s" data-a="exgo">날짜 바꾸기</button></div>${exRows()}</div>` : `<div class="mock gap"><h2>과목마다 시험 날짜를 넣어 보세요</h2><p>어느 과목에 더 집중하고 어느 과목은 덜 해도 되는지 보여 주고, 오늘 계획도 거기에 맞춰요.</p><div><button class="b" data-a="exgo">시험 날짜 넣기</button></div></div>`;
function aimOf() {
  const c = S.cfg, d = aimD(), nr = exS().filter(s => exL(s) <= 56), left = exS().length ? exL(exS()[0]) : -1, near = nr.length === SK.length;
  const P = SK.map(s => { const H = AIMH[c.tar[s]], rec = nr.includes(s) || GR.indexOf(c.tar[s]) - GR.indexOf(c.cur[s]) >= 2, lo = khf(H[0] * 60 / d), hi = khf(H[1] * 60 / d); return { s, lo, hi, rec, m: rec ? hi : lo, t: rec ? hi : lo, h: H[rec ? 1 : 0], n: cdn(s) }; }), sum = k => P.reduce((t, x) => t + x[k], 0), wk = SK.reduce((t, s) => t + mins(s, 7), 0), R = P.filter(x => x.rec), F = foc();
  if (F.length) { const T = P.reduce((t, x) => t + x.m, 0), W = shares(), q = F.reduce((t, s) => t + W[s], 0); let l = T; P.forEach(x => { x.t = 0; }); F.forEach((s, i) => { const x = P.find(y => y.s === s); x.t = i === F.length - 1 ? l : Math.round(T * W[s] / q * 2) / 2; l -= x.t; }); } // 집중하는 날에는 하루치를 고른 과목에 몰아 준다
  return { d, P, left, near, nr, wk, a: wk / d / BLOCK, lo: sum('lo'), hi: sum('hi'), m: sum('m'), hw: sum('h'), now: sum('n'), miss: P.reduce((t, x) => t + Math.max(0, x.t - x.n), 0), F, R, rec: R.length === P.length, avg: !R.length, top: SK.reduce((t, s) => GR.indexOf(c.tar[s]) > GR.indexOf(t) ? c.tar[s] : t, 'U') };
}
const aimRows = a => `<div class="aimr">${a.P.map(x => `<div class="${x.s}"><div class="row" style="justify-content:space-between"><span><b class="nm">${nmW(x.s)}</b> <span class="sm mu">목표 ${S.cfg.tar[x.s]}</span></span><span class="sm">${a.F.length && !x.t ? '오늘은 쉬어요' : x.n >= x.t ? '<b>오늘 몫 끝</b>' : `오늘 <b>${kn1(x.n)}</b>${a.F.length ? ` / ${kn1(x.t)}` : ''}`}</span></div><div class="aimn"><span${x.rec ? '' : ' class="on"'}><span class="sm">하루 평균</span> <span>${kn1(x.lo)}</span></span><span${x.rec ? ' class="on"' : ''}><span class="sm">권장</span> <span>${kn1(x.hi)}</span></span></div><div class="tk" role="img" aria-label="${SUBJECTS[x.s].ko} 오늘 ${kn1(x.n)}, ${a.F.length ? '오늘 몫' : x.rec ? '권장' : '평균'} ${kn1(x.t)}"><i style="width:${x.t ? Math.min(100, x.n / x.t * 100) : 0}%"></i></div></div>`).join('')}</div>`;
function aimCard() {
  const a = aimOf();
  return `<div class="mock gap aimc"><div class="row" style="justify-content:space-between"><h2>목표까지 하루 공부량</h2><button class="b s q mr" data-a="go" data-v="aim">자세히</button></div>${aimRows(a)}
  <p>${NSW} 과목을 합치면 하루 평균 <b>${kn1(a.lo)}</b>, 권장 <b>${kn1(a.hi)}</b>이에요. ${a.miss < .5 ? '오늘 몫을 모두 채웠어요.' : `오늘은 <b>${kn1(a.miss)}</b> 남았어요.`}</p><p class="sm mu">${a.F.length ? '오늘은 하루치를 집중하는 과목에 몰았어요. ' : ''}한 칸은 25분이고, 굵은 숫자가 ${a.F.length ? '평소에' : '지금'} 맞출 양이에요. 일주일에 ${a.d}일 기준이고, 수업과 영어는 뺐어요.</p></div>`;
}
function aimView() {
  const a = aimOf(), c = S.cfg, day1 = h => kn1(khf(h * 60 / a.d) * 3), hq2 = n => `<span class="sm mu">${hm(r5(n * BLOCK))}</span>`, av = Math.round(a.a * 2) / 2, m = a.m, nx = Math.min(m, Math.max(1, av + 1)), wks = Math.ceil(m - Math.max(1, av)), all = SK.every(s => c.tar[s] === c.tar[SK[0]]) ? c.tar[SK[0]] : '';
  const mix = a.near ? [15, 60, 25] : AIMW[a.top] || AIMW.B, hw = a.hw, us = UNITS.filter(u => u.sem), ok = us.filter(okd).length;
  const row = (t, x) => `<li><b>${t}</b> ${x}</li>`;
  const need = { 'A*': ['80% 이상', '열 문제에서 둘까지만 틀릴 수 있어요.', '85%'], A: ['70% 이상', '열 문제에서 셋까지 틀려도 돼요.', '75%'], B: ['60% 이상', '열 문제에서 넷까지 틀려도 돼요.', '65%'] }[a.top];
  return `<section class="w gap" style="gap:36px">${backB()}<div class="gap" style="gap:6px"><h1>목표까지 공부량</h1><p class="mu">수업 말고 혼자 공부하는 양이에요. 한 칸은 25분이에요. 과제와 이 앱에서 하는 공부는 들어가고, 수업과 영어 과목은 빠져요.</p></div>
  <div class="mock gap" style="gap:18px"><h2>내 목표로 계산하면</h2><p>${SK.map(s => `<span class="${s}"><span class="nm">${nmW(s)}</span> ${c.cur[s]} → <b>${c.tar[s]}</b></span>`).join(' · ')}${window.ENG_MOD?.goalInline ? ' · ' + window.ENG_MOD.goalInline() : ''}</p><div class="gap" style="gap:8px"><p class="sm">공부하는 날</p>${rdChips()}</div>
  <div class="aim2"><div${a.avg ? ' class="on"' : ''}><span class="sm">하루 평균</span><b>${kn1(a.lo)}</b>${hq2(a.lo)}<span class="sm mu">학기 내내 꾸준히 지킬 양</span></div><div${a.rec ? ' class="on"' : ''}><span class="sm">권장</span><b>${kn1(a.hi)}</b>${hq2(a.hi)}<span class="sm mu">올릴 등급이 많거나 시험이 가까울 때</span></div></div>
  <p>${a.near ? '<b>' + NSW + ' 과목 시험이 모두 8주 안이라 권장 쪽에 맞추세요.</b>' : a.rec && !a.nr.length ? '<b>' + NSW + ' 과목 모두 두 등급 이상 올려야 해서 권장 쪽에 맞추세요.</b>' : a.avg ? '<b>지금은 하루 평균만 지켜도 돼요.</b> 시험이 8주 안으로 들어오면 권장으로 올리세요.' : `<b>${a.R.map(x => SUBJECTS[x.s].ko).join(', ')}${a.rec ? '은 모두 권장 쪽에 맞추세요.' : '만 권장, 나머지는 평균에 맞추세요.'}</b> ${a.nr.length ? '시험이 8주 안이거나 ' : ''}두 등급 이상 올려야 하는 과목이라 그래요. 합치면 하루 <b>${kn1(m)}</b>이에요.`}${a.left > 0 ? ` 가장 가까운 시험까지 ${a.left}일 동안 모두 약 ${Math.round(m * a.left * a.d / 7)}칸이 돼요.` : ''}</p>
  <div class="gap"><h3>과목별 하루 공부량</h3>${aimRows(a)}<p class="sm mu">과목마다 그 과목의 목표 등급으로 계산했어요. 굵은 숫자가 지금 맞출 양이고, 막대는 오늘 끝낸 칸이에요. 목표 탭의 과목 비율은 오늘 순서를 짤 때 쓰는 것이라 이 양과 조금 다를 수 있어요.</p></div><div class="row"><button class="b s" data-a="go" data-v="goal">목표 등급 바꾸기</button></div></div>
  <div class="gap"><h2>등급마다 이만큼</h2><p class="mu">${NSW} 과목이 모두 그 등급일 때, 일주일에 ${a.d}일 공부하는 기준이에요.</p><div style="overflow-x:auto"><table class="tt aimt"><thead><tr><th>목표</th><th>하루 평균</th><th>권장</th><th>일주일</th></tr></thead><tbody>${['A*', 'A', 'B'].map(g => `<tr${g === all ? ' class="me"' : ''}><th scope="row">${g}${g === all ? '<br><span class="tag">내 목표</span>' : ''}</th><td>${day1(AIMH[g][0])}</td><td><b>${day1(AIMH[g][1])}</b></td><td>${+(khf(AIMH[g][0] * 60 / a.d) * 3 * a.d).toFixed(0)}–${+(khf(AIMH[g][1] * 60 / a.d) * 3 * a.d).toFixed(0)}칸</td></tr>`).join('')}</tbody></table></div><p class="sm mu">B는 자료가 없어서 A보다 낮춰 잡은 어림이에요.</p></div>
  <div class="mock gap"><h2>지금 나와의 차이</h2>${av >= m ? `<p>최근 7일을 ${a.d}일로 나누면 하루 <b>약 ${kn1(av)}</b>이에요. 목표한 양을 채우고 있어요. 이제 칸을 더 늘리기보다 틀린 문제를 줄이는 데 쓰세요.</p>` : `<p>${a.wk < 1 ? '최근 7일 기록이 아직 없어요.' : `최근 7일을 ${a.d}일로 나누면 하루 <b>약 ${kn1(av)}</b>이에요. 목표보다 ${kn1(m - av)} 적어요.`}</p><p>한 번에 다 늘리면 며칠 못 가요. <b>이번 주는 하루 ${kn1(nx)}</b>만 채우고, 매주 하루 한 칸씩 늘리세요.${wks > 1 ? ` 그러면 약 ${wks}주 뒤에 목표한 양이 돼요.` : ''}</p>`}<div class="row"><button class="b s" data-a="go" data-v="today">오늘 공부 칸 조절하기</button><button class="b s" data-a="go" data-v="rec">공부 기록 보기</button></div></div>
  <div class="gap"><h2>그 칸을 이렇게 쓰세요</h2><p class="mu">${a.near ? '시험이 모두 8주 안이라 Past Papers를 가장 많이 해요.' : `목표 ${a.top}에 맞춘 나눔이에요.`} 일주일 ${Math.round(m * a.d)}칸 기준이에요.</p><div>${[['개념 배우기', '단원 읽고 핵심 문제 풀기'], ['문제와 Past Papers', '시간을 재고 풀고, 놓친 점수의 까닭 적기'], ['복습과 단어', '복습 탭과 영어 용어']].map(([t, x], i) => `<div style="padding:9px 0"><div class="row" style="justify-content:space-between"><b>${t}</b><span>${Math.round(m * a.d * mix[i] / 100)}칸</span></div><div class="tk" style="margin:6px 0"><i style="width:${mix[i]}%;background:var(--pri)"></i></div><p class="sm mu">${x}</p></div>`).join('')}</div></div>
  <div class="gap"><h2>시간보다 중요한 확인</h2><p>같은 시간을 써도 결과는 달라요. 아래가 채워지는지로 판단하세요.</p><ul class="lines">${need ? row('점수', `${a.top}는 ${need[0]}예요. ${need[1]}`) : ''}${row('단원', `모두 통과하기. 지금 ${us.length}개 가운데 ${ok}개를 통과했어요.`)}${need ? row('Past Papers', `시험 전에 새 문제로 두 번 이어서 ${need[2]} 넘기기. 긴장해서 깎일 몫을 조금 남긴 거예요.`) : ''}${row('오답', '틀린 문제는 하루나 이틀 뒤에 답을 안 보고 다시 풀기')}</ul></div>
  <div class="sum sec"><h2>이 숫자는 어디서 왔나요</h2><ul><li>NCUK 2025년 안내는 30주 동안 혼자 공부할 시간을 660시간으로 잡아요. 일주일에 22시간이고, 수업 시간 비율로 영어 몫을 빼면 한 과목에 약 5시간이에요.</li><li>영국 고등학교 여러 곳도 A-Level 한 과목에 일주일 5시간 이상을 권해요. 그 가운데 Beckfoot 학교의 안내는 가장 높은 성적을 받는 학생이 마지막 학년 끝 무렵 세 과목에 20–25시간을 한다고 적었어요.</li><li><b>NCUK 학생이 등급마다 실제로 몇 시간 공부했는지 조사한 자료는 찾지 못했어요.</b> 그래서 등급별 숫자는 위 자료에 맞춘 어림이고, 시간을 채운다고 그 등급이 보장되지는 않아요.</li></ul></div></section>`;
}
function recView() {
  const M = rv.m || day().slice(0, 7), [y, mo] = M.split('-').map(Number), n = new Date(y, mo, 0).getDate(), f = new Date(y, mo - 1, 1).getDay(), ds = Array.from({ length: n }, (_, i) => `${M}-${String(i + 1).padStart(2, '0')}`), sum = ds.reduce((t, d) => t + dayMin(d), 0), on = ds.filter(d => dayMin(d) >= 1).length, sel = rv.d && rv.d.startsWith(M) ? rv.d : M === day().slice(0, 7) ? day() : ds[0], L = S.log[sel] || {};
  let wk = 0, pw = 0, st = 0; for (let i = 0; i < 7; i++) { wk += dayMin(day(-i)); pw += dayMin(day(-i - 7)); } for (let i = dayMin(day()) >= 10 ? 0 : 1; dayMin(day(-i)) >= 10; i++) st++;
  const lv = m => m < 1 ? 0 : m < 30 ? 1 : m < 90 ? 2 : m < 180 ? 3 : 4, by = TK.map(s => [s, ds.reduce((t, d) => t + ((S.log[d] || {})[s] || 0), 0)]).filter(x => x[1] >= 1), mx = Math.max(1, ...by.map(x => x[1])), step = k => { const d = new Date(y, mo - 1 + k, 1); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); };
  return `<section class="w gap" style="gap:30px">${backB()}<h1>공부 기록</h1>
  <div class="stt"><div><span class="sm mu">오늘</span><b>${Math.max((S.cd || {})[day()] || 0, S.plan.items.filter(i => i.done && (i.k === 'learn' || i.k === 'work')).length)}칸</b><span class="sm mu">공부 시간 ${hm(dayMin(day()))}</span></div><div><span class="sm mu">최근 7일</span><b>${hm(wk)}</b><span class="sm mu">${pw >= 1 ? `그 전 7일보다 ${Math.abs(wk - pw) < 1 ? '같아요' : hm(Math.abs(wk - pw)) + (wk > pw ? ' 많아요' : ' 적어요')}` : '7일을 더한 시간'}</span></div><div><span class="sm mu">연속</span><b>${st}일</b><span class="sm mu">하루 10분 이상</span></div></div>
  <div class="gap" style="max-width:520px"><div class="row" style="gap:10px 18px"><h2>${y}년 ${mo}월</h2><div class="row" style="gap:8px"><button class="b s" data-a="recm" data-v="${step(-1)}">이전 달</button><button class="b s" data-a="recm" data-v="${step(1)}"${M >= day().slice(0, 7) ? ' disabled' : ''}>다음 달</button></div></div><p class="mu">${on ? `${on}일 동안 ${hm(sum)}, 공부한 날 평균 ${hm(sum / on)}` : '이 달에는 기록이 없어요.'}</p>
  <div class="cal">${[...'일월화수목금토'].map(x => `<span class="sm mu" aria-hidden="true">${x}</span>`).join('')}${'<span></span>'.repeat(f)}${ds.map(d => { const m = dayMin(d); return `<button class="l${lv(m)}" data-a="recd" data-v="${d}" aria-pressed="${d === sel}" aria-label="${md(d)}, ${hm(m)}"${d > day() ? ' disabled' : ''}><b>${+d.slice(8)}</b><small>${m >= 1 ? (m >= 60 ? r2(Math.floor(m / 6) / 10) + 'h' : Math.round(m) + 'm') : ''}</small></button>`; }).join('')}</div><p class="sm mu">진할수록 오래 공부한 날이에요. 30분, 1시간 30분, 3시간에서 색이 바뀌어요.</p></div>
  <div class="mock gap"><h2>${md(sel)}</h2><p>${TK.filter(s => L[s] >= .5).map(s => `<span class="${s}"><b class="nm">${nmW(s)}</b> ${hm(L[s])}</span>`).join(' · ') || '기록이 없어요.'}</p><form id="rf" class="gap" style="gap:12px"><input type="hidden" id="rd" value="${sel}"><p class="sm mu">종이로 푼 시간이나 빠뜨린 시간을 직접 넣을 수 있어요.</p><div class="row" style="align-items:end"><label class="f sm">과목<select id="rs">${TK.map(s => `<option value="${s}">${tn(s)}</option>`).join('')}</select></label><label class="f sm">몇 분<input id="rn" type="number" inputmode="numeric" min="1" max="720" required style="width:6em"></label><button class="b" value="1">더하기</button><button class="b s" value="-1">빼기</button></div></form><p class="sm" role="status">${rv.said}</p></div>
  ${by.length ? `<div class="gap" style="max-width:640px"><h2>${mo}월 과목별 시간</h2><div>${by.map(([s, m]) => `<div class="tr ${s}" style="${s === 'etc' ? '--c:var(--soft);' : ''}padding:5px 0;grid-template-columns:6em minmax(0,1fr) auto"><span class="nm">${nmW(s)}</span><span class="tk"><i style="width:${m / mx * 100}%"></i></span><span class="sm">${hm(m)}</span></div>`).join('')}</div></div>` : ''}
  <p class="sm mu">앱에서 단원, 복습, 단어를 끝내면 걸린 시간이 저절로 들어가요.</p></section>`;
}
const soloChips = () => { const so = soloOn(); return `<div class="row" role="group" aria-label="한 과목 집중 모드"><button class="chip" data-a="solo" data-v="" aria-pressed="${!so}">꺼짐</button>${SK.map(s => `<button class="chip" data-a="solo" data-v="${s}" aria-pressed="${so === s}">${SUBJECTS[s].ko} <span class="sm" style="opacity:.82;margin-left:3px;font-weight:600">${soloRem(s)}</span></button>`).join('')}</div>`; };
function foBox() {
  const so = soloOn(), F = foc(), chip = (v, t, on) => `<button class="chip" data-a="focus" data-v="${v}" aria-pressed="${on}">${t}</button>`, N = s => SUBJECTS[s].ko;
  const L = (S.plan ? S.plan.items : []).filter(i => i.k === 'learn' && F.includes(i.s)), dn = s => L.filter(i => i.done && i.s === s).length, n = L.length, hi = Math.ceil(n / 2), odd = !so && F.length === 2 && n % 2 && F.every(s => dn(s) < hi), x = odd && foX();
  const pick = odd ? `<p><b>${n}칸이라 한 칸이 남아요.</b> 어느 과목을 더 할까요?</p><div class="row" role="group" aria-label="한 칸 더 할 과목">${F.map(s => `<button class="chip" data-a="focx" data-v="${s}" aria-pressed="${s === x}">${N(s)} ${hi}칸, ${N(F.find(t => t !== s))} ${hi - 1}칸</button>`).join('')}</div>` : '';
  const tm = ((S.plan ? S.plan.items : []).find(i => i.k === 'learn') || {}).s || SK[0], ln = S.plan ? S.plan.items.filter(i => i.k === 'learn').length : 0;
  const soloPart = `<p><b>한 과목 집중 모드</b> <span class="sm mu">다 끝낼 때까지 유지</span></p>${soloChips()}<p class="sm mu" role="status">${soloMsg || (so ? `지금은 <b class="${so}"><span class="nm">${N(so)}</span></b>만 집중해서 끝내는 중이에요 (남은 단원 ${soloRem(so)}개). 내일이 돼도 유지되고, 다 끝내면 다음 과목으로 자동 넘어가요. 복습과 마감이 가까운 과제는 다른 과목도 나와요.` : '한 과목을 고르면 그 과목 단원을 다 끝낼 때까지 매일 그 과목만 나와요.')}</p>`;
  if (so) return `<div class="fob gap" id="fob">${soloPart}</div>`;
  return `<div class="fob gap" id="fob">${soloPart}<p class="sm mu">먼저 하는 과목은 매일 무작위로 정해져요.${!F.length && ln >= SK.length ? ` 오늘은 <b class="${tm}"><span class="nm">${nmW(tm)}</span></b>부터예요.` : ''}</p>${F.length && S.fo && S.fo.a ? `<p><b>따라잡는 날이에요.</b> ${F.map(s => { const x = lpP().find(y => y.s === s); return `${N(s)} 진도가 ${x.m}단원 중 ${x.n}단원`; }).join(', ')}이라 다른 과목보다 처져 있어요. 그래서 오늘은 앱이 알아서 골랐어요. 싫으면 ‘골고루’를 누르세요.</p>` : ''}<p><b>오늘만 집중할 과목</b> <span class="sm mu">두 개까지 · 내일 자동 해제</span></p><div class="row" role="group" aria-label="오늘 집중할 과목">${chip('', '골고루', !F.length)}${SK.map(s => chip(s, SUBJECTS[s].ko, F.includes(s))).join('')}</div>${pick}<p class="sm mu" role="status">${foSaid || (F.length ? `오늘 새 공부는 ${F.map(N).join(', ')}만 ${F.length > 1 && !odd ? '반씩 번갈아 ' : ''}나와요. 끝낸 칸은 그대로이고, 내일은 저절로 골고루로 돌아와요. 복습과 마감이 가까운 과제는 다른 과목도 나와요.` : '오늘 하루만 특정 과목을 몰아서 하고 싶을 때 골라요.')}</p></div>`;
}
let foSaid = '';
const RACT = {
  exgo() { go('goal'); document.getElementById('exb')?.scrollIntoView(); document.getElementById('gex-' + SK[0])?.focus({ preventScroll: true }); },
  solo(v) {
    soloMsg = '';
    if (!v || S.cfg.solo === v) { S.cfg.solo = ''; }
    else if (SK.includes(v)) { S.cfg.solo = v; S.fo = null; }
    soloChk(); replan(); save(); const y = scrollY; render(); scrollTo(0, y);
    app.querySelector(`[data-a=solo][data-v="${S.cfg.solo || ''}"]`)?.focus({ preventScroll: true });
  },
  focus(v) {
    let F = v ? foc() : []; foSaid = ''; if (v) F = F.includes(v) ? F.filter(x => x !== v) : F.concat(v);
    if (F.length >= SK.length) { F = []; foSaid = '' + NSW + ' 과목을 다 골라서 골고루로 돌아왔어요.'; }
    S.fo = F.length ? { d: day(), s: F } : null; replan(); save(); const y = scrollY; render(); scrollTo(0, y); foSaid = ''; app.querySelector(`[data-a=focus][data-v="${v}"]`)?.focus({ preventScroll: true }); },
  focx(v) { S.fo.x = v; replan(); save(); const y = scrollY; render(); scrollTo(0, y); app.querySelector(`[data-a=focx][data-v="${v}"]`)?.focus({ preventScroll: true }); },
  rng(v) { S.cfg.rng = v === 'all' ? v : +v; replan(); save(); const y = scrollY; render(); scrollTo(0, y); app.querySelector(`[data-a=rng][data-v="${v}"]`)?.focus({ preventScroll: true }); },
  lapset(v) { // 끝낸 칸은 그대로 두고 하루 칸 수를 바꾼다
    const was = cst(), it = S.plan.items, c = i => i.k === 'learn' || i.k === 'work', N = +v;
    while (it.filter(c).length > N) { const j = it.map((i, k) => i.k === 'learn' && !i.done ? k : -1).filter(k => k >= 0).pop(); if (j === undefined) break; it.splice(j, 1); }
    if (it.filter(c).length < N) fill(it, it.filter(i => i.k === 'learn').length + N - it.filter(c).length);
    S.level = N; S.levelDay = day(); S.cfg.fix = 1; S.plan.less = 0; lapN = 0; lapMsg = `하루 ${N}칸으로 바꿨어요. 오늘 계획에도 넣었어요.`; cmark(was); save(); const y = scrollY; render(); scrollTo(0, y); lapMsg = ''; document.getElementById('lby')?.focus({ preventScroll: true }); },
  lapgo() { lapN = 0; lapOp = 1; go('units'); document.getElementById('lap')?.scrollIntoView(); },
  lap(v) { const [k, x] = v.split(':'); lapSet({ [k]: +x }); save(); render(); app.querySelector(/^[meg]b$/.test(k) ? `[data-a=lap][data-v^="${k}:"]` : `[data-a=lap][data-v="${v}"]`)?.focus({ preventScroll: true }); },
  lapop() { lapOp = lapOp ? 0 : 1; lapN = 0; render(); app.querySelector('[data-a=lapop]')?.focus({ preventScroll: true }); }, ujump(v) { document.getElementById('u-' + v)?.scrollIntoView(); },
  lapn(v) { lapN = Math.min(30, Math.max(1, (lapN || S.level) + +v)); render(); const b = app.querySelector(`[data-a=lapn][data-v="${v}"]`); (b.disabled ? app.querySelector('[data-a=lapn]:not([disabled])') : b)?.focus({ preventScroll: true }); },
  recm(v) { rv = { m: v, d: '', said: '' }; render(); app.querySelector(`[data-a=recm]:not([disabled])`)?.focus({ preventScroll: true }); }, recd(v) { rv.d = v; rv.said = ''; render(); app.querySelector(`[data-a=recd][data-v="${v}"]`)?.focus({ preventScroll: true }); },
  cell(v) { if (clH.held) { clH.held = 0; return; } const was = cst(); if (!cellDo(+v)) return; cellEnd(was, v); },
  cellundo() {
    if (!cback()) return render();
    const [p, l, d, f] = JSON.parse(cun.pop()[0]); S.plan = p; S.level = l; S.levelDay = d; S.cfg.fix = f; cmsg = '바꾸기 전으로 돌아갔어요.'; save(); cellAt(render); cmsg = '';
    (app.querySelector('[data-a=cellundo]') || app.querySelector('[data-a=cell][data-v="1"]'))?.focus({ preventScroll: true }); },
  cellauto() { const was = cst(); S.cfg.fix = 0; S.levelDay = day(); cmsg = '지금 칸 수에서 시작해서 앱이 맞춰 갈게요.'; cmark(was); save(); cellAt(render); cmsg = ''; },
  cellreset() { // 끝낸 칸은 지우지 않는다
    const was = cst(), it = S.plan.items, c = i => i.k === 'learn' || i.k === 'work', N = cell0();
    while (it.filter(c).length > N) { const j = it.map((i, k) => i.k === 'learn' && !i.done ? k : -1).filter(k => k >= 0).pop(); if (j === undefined) break; it.splice(j, 1); }
    if (it.filter(c).length < N) fill(it, it.filter(i => i.k === 'learn').length + N - it.filter(c).length);
    S.level = N; S.levelDay = day(); S.cfg.fix = 0; S.plan.less = 0; cmsg = it.filter(c).length > N ? `이미 끝낸 칸과 과제는 남겨 뒀어요. 내일부터 ${N}칸이에요.` : `${N}칸으로 되돌렸어요.`; cmark(was); save(); cellAt(render); cmsg = ''; app.querySelector('[data-a=cell][data-v="1"]')?.focus({ preventScroll: true }); }
};

/* ---------- 과제 ----------
   S.wk[id]: {due 마감일, st: [[할 일, 이 날까지, 끝냄]], done 낸 날, rm 며칠 전에 알릴지, seen 확인한 알림, name·s·memo 직접 적은 것}. WORK는 자주 있는 과제의 본보기다. 날짜는 남은 기간을 비율로 나눈 것이라 고칠 수 있다 */
const WORK = {
  report: { s: 'econ', t: '경제 사례 보고서', en: 'Case report', w: '경제 성적의 40%', d: '경제 상황 하나를 이론으로 분석하고 추천까지 하는 개인 보고서예요. 1,350~1,650단어, 15주차 제출(2025년 9월 NCUK 안내 기준).', go: ['wkln', 'e17', '보고서 쓰는 법 배우기'],
    st: [['과제 안내와 채점 기준 읽고 모르는 것 적기', .05], ['주제 하나 고르고 쓸 이론 두세 개 정하기', .15], ['자료와 통계 찾고 출처 적어 두기', .32], ['한 줄씩 개요 쓰기: 문단마다 이론과 증거', .42], ['초안 끝까지 쓰기: 마지막에 추천 넣기', .65], ['선생님께 보여 주고 고칠 것 적기', .75], ['채점 기준에 맞춰 고치기', .92], ['단어 수와 참고문헌 확인하고 내기', 1]] },
  project: { s: 'biz', t: '경영 창업 프로젝트', en: 'Start-up project', w: '성찰 일지와 합쳐서 경영 성적의 60%', d: '세 명이 한 조로 새롭고 지속 가능한 제품이나 서비스를 정하고, PowerPoint를 만들어 15분 동안 발표해요(2025년 9월 NCUK 안내 기준).', go: ['wkgd', 'project', '창업 프로젝트 하는 법'],
    st: [['과제 안내 읽고 조원과 역할 나누기', .06], ['아이디어 하나 고르기: 무엇이 새롭고 왜 오래갈 수 있나', .16], ['손님에게 물어보고 경쟁사 살펴보기', .34], ['가격, 비용, 손익분기점 계산하기', .5], ['PowerPoint 초안 만들기', .68], ['15분에 맞춰 함께 연습하기', .8], ['피드백 받아 고치기', .92], ['마지막 확인하고 발표하기', 1]] },
  journal: { s: 'biz', t: '경영 성찰 일지', en: 'Reflective journal', w: '창업 프로젝트와 합쳐서 경영 성적의 60%', d: '성찰 아홉 개를 하나에 350~400단어로 써요. 성찰마다 정해진 학습 성과(LO)에 맞춰요(2025년 9월 NCUK 안내 기준). 있었던 일을 그때그때 적어 두면 훨씬 쉬워요.', go: ['wkln', 'b35', '일지 쓰는 법 배우기'],
    st: [['과제 안내와 학습 성과(LO) 읽기', .04], ['LO마다 떠오르는 경험 한 줄씩 적기', .12], ['성찰 1~3번 쓰기', .32], ['성찰 4~6번 쓰기', .52], ['성찰 7~9번 쓰기', .72], ['선생님께 보여 주고 고칠 것 적기', .8], ['설명은 줄이고 배운 점과 다음 행동 늘리기', .94], ['하나하나 단어 수 확인하고 내기', 1]] },
  chemlab: { s: 'chem', t: '화학 실습 보고서', en: 'Practical report', w: '화학 성적의 20%', d: '4시간 실습을 하고 800~1,000단어로 쓰는 보고서예요. 20주차 제출, 50점(IEN 신입생 실라버스 기준). 참고문헌은 하버드 방식으로 써요.', go: ['wkln', 'c13', '보고서 쓰는 법 배우기'],
    st: [['과제 안내와 채점 기준 읽기', .05], ['배경 화학 정리하고 출처 적기', .2], ['실험 순서와 위험성 평가 미리 써 보기', .35], ['결과 표와 그래프, 계산 끝내기', .55], ['논의 쓰기: 뜻, 비교, 오차, 개선', .75], ['서론과 결론 쓰기', .85], ['참고문헌과 단어 수 확인하고 내기', 1]] },
  biorep: { s: 'bio', t: '생물 탐구 실험 보고서', en: 'Practical investigation report', w: '생물 성적의 20%', d: '실험을 직접 계획하고 해 본 뒤 1,550~1,900단어로 쓰는 보고서예요. 25주차 제출, 20점(IEN 신입생 실라버스 기준). 표 제목, 그래프 이름, 계산, 참고문헌은 단어 수에 안 들어가요(2025년 9월 NCUK 안내).', go: ['wkln', 'bi21', '실험 설계와 보고서 배우기'],
    st: [['과제 안내와 채점 기준 읽기', .05], ['탐구 질문과 가설을 한 문장씩 쓰기', .12], ['변인, 방법, 안전을 계획하고 선생님께 확인받기', .25], ['실험하고 결과를 바로 표에 적기', .4], ['그래프 그리고 통계 계산하기', .52], ['방법과 결과 쓰기', .64], ['서론, 논의, 결론 쓰기', .84], ['고치고 참고문헌과 단어 수 확인해서 내기', 1]] },
  eapess: { s: 'etc', t: '영어 읽고 쓰기 에세이', en: 'Reading-into-Writing', w: '영어(EAP) 성적의 25%', d: '정해진 글을 읽고 그 내용을 인용해서 쓰는 에세이예요. 다른 NCUK 센터는 2학기에 1,000~1,200단어로 써요. IEN의 분량과 날짜는 영어 선생님께 확인하세요.', go: ['wkgd', 'eapess', '에세이 쓰는 법'],
    st: [['과제 안내와 채점 기준 읽기', .07], ['글을 한 편씩 읽고 핵심을 내 말로 세 줄씩 적기', .3], ['글끼리 같은 점과 다른 점을 표로 만들기', .42], ['개요 쓰기: 문단마다 어느 글을 쓸지 정하기', .52], ['초안 끝까지 쓰기', .72], ['인용과 참고문헌 짝 맞추기', .84], ['문법과 이어 주는 말 고치기', .94], ['단어 수 확인하고 내기', 1]] },
  eaptalk: { s: 'etc', t: '영어 발표', en: 'Listening-into-Speaking', w: '영어(EAP) 성적의 25%', d: '듣고 말하기 과제예요. 다른 NCUK 센터는 2학기에 10분 동안 발표해요. IEN의 주제와 시간, 날짜는 영어 선생님께 확인하세요.', go: ['wkgd', 'eaptalk', '발표하는 법'],
    st: [['과제 안내와 채점 기준 읽기', .07], ['자료를 듣고 핵심과 출처 적기', .25], ['발표 순서 정하기: 시작, 요점 세 개, 마무리', .4], ['슬라이드 만들기: 한 장에 몇 단어만', .58], ['대본 대신 핵심 단어 카드 만들기', .7], ['시간 재고 녹음해서 들어 보기', .85], ['친구 앞에서 연습하고 질문 받아 보기', .95], ['발표하기', 1]] }
};
// 과제의 이름과 과목. 직접 적은 것이 먼저고, 없으면 본보기에서 가져온다
const wW = id => { const o = S.wk[id] || {}, W = WORK[id] || {}; return { s: o.s || W.s || 'etc', t: o.name || W.t || '지운 과제', w: W.w || '', d: o.memo !== undefined ? o.memo : W.d || '', go: W.go, st: W.st }; };
const STD = ['안내 읽고 할 일 적기', '절반까지 하기', '나머지 끝내기', '다시 확인하고 내기'], RMS = [[7, '일주일 전'], [3, '3일 전'], [1, '하루 전'], [0, '당일']];
const isD = d => /^\d{4}-\d\d-\d\d$/.test(d || '') && !isNaN(new Date(d + 'T00:00')), wgap = d => Math.round((new Date(d + 'T00:00') - new Date(day() + 'T00:00')) / 864e5), md = d => `${+d.slice(5, 7)}월 ${+d.slice(8)}일`;
const wkOn = id => { const o = S.wk[id]; return o && isD(o.due) && !o.done ? o : null; }, wkStep = o => o.st.findIndex(x => !x[2]);
let wv = { id: '', ed: 0, said: '' };
// 안 끝난 단계를 오늘부터 마감 전날까지 다시 나눈다. 마지막 단계도 하루 여유를 둔다
function wkSplit(id) {
  const o = S.wk[id], T = wW(id).st, W = T && T.length === o.st.length ? T : o.st.map((x, i) => [x[0], (i + 1) / o.st.length]), L = Math.max(0, wgap(o.due) - (wgap(o.due) > 2 ? 1 : 0)), f = wkStep(o); if (f < 0) return; const b = f ? W[f - 1][1] : 0;
  o.st.forEach((x, i) => { if (!x[2]) x[1] = day(Math.round((W[i][1] - b) / (1 - b) * L)); });
}
// 마감이 가까운 과제부터 하루 두 개까지. 단계 날짜가 일주일 안이거나 지났으면 오늘 계획에 한 칸 넣는다
function wkPlan() {
  if (!S.plan || !Array.isArray(S.plan.items)) return;
  const it = S.plan.items, n = it.length; let ch = 0;
  for (let i = n - 1; i >= 0; i--) if (it[i].k === 'work' && !it[i].done && !wkOn(it[i].w)) { it.splice(i, 1); ch = 1; }
  const L = Object.keys(S.wk).filter(wkOn).map(w => [w, S.wk[w], wkStep(S.wk[w])]).filter(([, o, k]) => k >= 0 && wgap(o.st[k][1]) <= 7).sort((a, b) => a[1].st[a[2]][1].localeCompare(b[1].st[b[2]][1])).slice(0, 2);
  // 더 급한 과제가 생기면 덜 급한 과제의 자리와 바꾼다
  const want = L.map(x => x[0]).filter(w => !it.some(i => i.k === 'work' && i.w === w)); for (const i of it) if (i.k === 'work' && !i.done && !L.some(x => x[0] === i.w) && want.length) { i.w = want.shift(); i.s = wW(i.w).s; ch = 1; }
  for (const [w] of L) if (!it.some(i => i.k === 'work' && i.w === w) && it.filter(i => i.k === 'work').length < 2) {
    const at = it.findIndex(i => !i.done && i.k === 'learn'), ls = it.map((i, j) => [i, j]).filter(([i]) => i.k === 'learn' && !i.done);
    if (ls.length > 1 && it.filter(i => i.k === 'learn').length > 2) it.splice(ls[ls.length - 1][1], 1); // 하루 양이 늘지 않게 새 공부 한 칸을 뺀다
    it.splice(at < 0 ? it.length : at, 0, { k: 'work', s: wW(w).s, w }); ch = 1;
  }
  if (ch) save();
}
function wkLog(id) { // 오늘 몫 한 칸을 채운다
  const L = S.log[day()] = S.log[day()] || {}, s = wW(id).s, i = S.plan.items.find(i => i.k === 'work' && i.w === id); if (i && i.done) return; fmCell(s);
  if (!S.tm && !(L.w && L.w[s] >= 1)) L[s] = (L[s] || 0) + BLOCK; if (i) i.done = 1; if (S.plan.items.length && S.plan.items.every(i => i.done)) L.full = 1;
}
const wkLine = id => { const o = S.wk[id], k = wkStep(o); return k < 0 ? '' : o.st[k][0]; };
const wdd = d => { const n = wgap(d); return n > 1 ? n + '일 남음' : n === 1 ? '내일' : n === 0 ? '오늘' : -n + '일 지남'; };
// 알릴 때가 된 과제. 앱을 며칠 안 열었어도 놓친 알림 가운데 가장 가까운 것 하나를 보여 준다
const wkTrig = o => { const n = wgap(o.due); return n < 0 ? -1 : (o.rm || [7, 3, 1, 0]).filter(r => r >= n).sort((x, y) => x - y)[0]; };
const wkRem = () => Object.keys(S.wk).filter(id => { const o = wkOn(id), r = o && wkTrig(o); return o && r !== undefined && (o.seen === undefined || o.seen === null || o.seen > r); }).sort((x, y) => S.wk[x].due.localeCompare(S.wk[y].due));
function remBox() {
  const R = wkRem(); return R.length ? `<div class="rem gap" role="region" aria-label="과제 알림"><h2>과제 알림</h2>${R.map(id => { const o = S.wk[id], n = wgap(o.due), W = wW(id); return `<div class="rmi"><p><b>${esc(W.t)}</b> ${n < 0 ? `마감이 ${-n}일 지났어요. 냈으면 열어서 표시해 주세요.` : n === 0 ? '오늘이 마감이에요.' : n === 1 ? '내일이 마감이에요.' : `마감까지 ${n}일 남았어요.`}${n >= 0 && wkLine(id) ? `<br><span class="sm">다음 할 일: ${esc(wkLine(id))}</span>` : ''}</p><div class="row"><button class="b s" data-a="wkopen" data-v="${id}">열기</button><button class="b s" data-a="wkseen" data-v="${id}">확인했어요</button></div></div>`; }).join('')}</div>` : '';
}
const wkNt = () => `<div class="gap" style="gap:8px"><h2>마감 알림 받기</h2>${ntCan || ntAdd ? '<p class="mu">알림을 켜 두면 고른 날 오전 7시에 알려 줘요.</p>' : ''}${ntBox('work')}</div>`;
/* 매일 공부 알림과 공부하는 날. S.rd: {t 시각, r 쉬는 요일들, v 요일을 직접 골랐거나 이 요일로 알림을 받는 중, in 오늘 탭의 안내를 안 봄}
   쉬는 요일은 여기 한 곳에만 둔다. 1회독이 끝나는 날, 하루 단어 수, 단어 알림이 모두 이 요일을 따른다
   아직 안 골랐으면 전에 1회독 계산에서 고른 일수(기본 5일)에 맞춰 짐작하고, 알림을 이미 받는 사람은 받던 대로 매일로 본다 */
const rdR = () => { const o = S.rd || {}, r = Array.isArray(o.r) ? o.r : []; return o.v || r.length || ntOn() ? r : { 3: [0, 2, 4, 6], 6: [0], 7: [] }[S.cfg?.lap?.d] || [0, 6]; };
const rdO = () => ({ t: '20:00', ...(S.rd || {}), r: rdR() }), vrO = () => { const o = S.vr || {}; return { t: '21:00', ...o, r: o.v || o.r?.length ? o.r : rdR() }; };
const upD = () => Math.min(5, 7 - rdR().length); // 일주일에 이만큼 채우면 칸이 하나 는다. 공부하는 날이 적으면 그날들을 다 채우면 된다
const dRest = () => rdR().includes(new Date().getDay());
const dSay = (n = '') => { const r = rdR(), c = n ? ` 하루 ${n}칸씩` : ''; return !r.length ? n ? `쉬는 날 없이 매일 ${n}칸씩` : '매일' : r.length === 1 ? `${rsSay(r)}만 쉬고${c}` : r.length === 2 ? `${rsSay(r)}은 쉬고${c}` : `${WDO.filter(i => !r.includes(i)).map(i => WD[i]).join('·')}요일에만${c}`; };
const rdChips = () => `<div class="row" role="group" aria-label="공부하는 날" style="gap:8px">${WDO.map(i => `<button type="button" class="chip" data-a="rdd" data-v="${i}" aria-pressed="${!rdR().includes(i)}">${WD[i]}</button>`).join('')}</div>`;
const ntMate = () => { if (!PU || !ntHas) return ''; const d = ntD(), on = ntOn(), n = d - (on ? 1 : 0); if (!fbMe()) return FBK && on ? '<p class="sm mu">구글로 로그인하면 휴대폰과 패드의 알림이 이어져서, 한쪽에서 바꿔도 둘 다 바뀌어요.</p>' : ''; if (n > 0) return `<p class="sm">${on ? `같은 계정의 다른 기기 <b>${n}대</b>에도 똑같이 와요.` : `다른 기기 <b>${n}대</b>가 알림을 받고 있어요.`} 시각이나 요일을 어느 기기에서 바꿔도 모두 바뀌어요.</p>`; return on ? '<p class="sm mu">휴대폰이나 패드에서도 받으려면, 그 기기에서 앱을 열고 한 번만 알림을 켜세요. 그다음부터는 어디서 바꿔도 같이 바뀌어요.</p>' : ''; };
const rdNote = () => !qt && PU && !ntOn() && (ntCan || ntAdd) && ntD() && !LS('oreumak-nx') ? `<div class="ppn" id="rdn"><div><p><b>이 기기에서도 알림을 받을까요?</b></p><p>다른 기기에서 알림을 받고 있어요. 이 기기에서 한 번만 켜면, 그다음부터는 어느 기기에서 바꿔도 똑같이 와요.</p></div><div class="row"><button class="b p" data-a="rdgo">알림 켜기</button><button class="b s q" data-a="rdnx">이 기기는 안 받을래요</button></div></div>` : rdO().in || PU && ntOn() ? '' : PU && (ntCan || ntAdd) ? `<div class="ppn" id="rdn"><div><p><b>공부할 시간에 알림을 받으세요.</b></p><p>한 번만 켜면 앱을 닫아 두어도 정한 시각에 알려 줘요.</p></div><div class="row"><button class="b p" data-a="rdgo">알림 켜기</button><button class="b s q" data-a="rdin">안 받을래요</button></div></div>` : '';
// IEN_SAFE64_V1: 다음 공부 알림이 언제 오는지, 오늘 안 오면 왜 안 오는지 적는다. 단어 알림만 와서 고장으로 보이지 않게
const rdNext = () => { if (!ntOn()) return ''; const x = ntList().find(x => x.k === 'study' || x.k === 'promise'), T = day(); if (!x) return ''; const D = new Date(x.a * 6e4), d = `${D.getFullYear()}-${String(D.getMonth() + 1).padStart(2, '0')}-${String(D.getDate()).padStart(2, '0')}`, tm = D.toTimeString().slice(0, 5);
  const why = d === T ? '' : dRest() ? '오늘은 쉬는 날이라 안 와요. 받으려면 위에서 오늘 요일을 누르세요.' : S.plan?.date === T && S.plan.items.length && S.plan.items.every(i => i.done) ? '오늘 IFY 공부를 다 해서 오늘은 안 와요.' : new Date().toTimeString().slice(0, 5) >= rdO().t ? '오늘 알림 시각은 지났어요.' : '';
  return `<p class="sm" id="rdx">다음 IFY 공부 알림: <b>${d === T ? '오늘' : d === day(1) ? '내일' : `${D.getMonth() + 1}월 ${D.getDate()}일(${WD[D.getDay()]})`} ${tm}</b>${why ? `<br>${why}` : ''}</p>`; };
function rdBox() {
  const o = rdO();
  return `<div class="mock gap" id="rdb" style="scroll-margin-top:150px"><h2>매일 공부 알림</h2><p>정한 시각에 알려 줘요. 그날 공부를 다 했으면 보내지 않아요. 과제 마감도 고른 날 오전 7시에 알려 줘요.</p><label class="f">알릴 시각<input id="rdt" type="time" value="${o.t}" style="max-width:180px"></label><div class="gap" style="gap:8px"><p class="sm">공부하는 날</p>${rdChips()}<p class="sm mu">고른 요일에만 알려 줘요. ${lpNm()}이 끝나는 날도 이 요일로 계산해요.</p>${(L => L.c ? `<p>${dSay(S.level)} 하면 <b>${lapD(L.days)}쯤</b> ${lpNm()}을 끝내요.</p>` : '')(lapCalc(lapO(), S.level))}</div>
  ${rdNext()}${ntBox('study')}${ntOn() ? `<div class="gap" style="gap:8px;border-top:1px solid var(--line);padding-top:14px"><div class="row" style="justify-content:space-between;flex-wrap:nowrap"><b>영어 단어 복습 알림</b><button type="button" class="b s sw" style="flex:none" data-a="ntw" data-v="${vrO().p === 0 ? 1 : 0}" aria-pressed="${vrO().p !== 0}" aria-label="영어 단어 복습 알림">${vrO().p === 0 ? '꺼짐' : '켜짐'}</button></div><p class="sm">${vrO().p === 0 ? '꺼 두었어요.' : `${vrO().r.length ? `일주일에 ${7 - vrO().r.length}일` : '매일'} ${vrO().t}에 와요. 그날 영어 단어를 다 외웠으면 안 와요.`} <button type="button" class="b s" data-a="vrset">시각 바꾸기</button></p></div>` : ADV ? '' : '<p class="sm mu">영어 단어 복습 알림도 같이 와요. 시각은 아래 ‘영어 단어 복습 알림’에서 바꿀 수 있어요.</p>'}</div>`;
}
/* ---------- 과제 탭. IEN_SAFE36_V1 ----------
   S.wk의 모양은 그대로다. hw: 화면에만 쓰는 상태 {add 추가 칸 열림, big 여러 날 과제, day 고른 날, und 되돌릴 일, said 알림 글, done 낸 과제 펼침} */
let hw = { add: 0, big: 0, day: '', und: null, said: '', done: 0, tab: 0 }; // tab: 1이면 '과제 하는 법' (IEN_SAFE61_V1)
const hwIds = () => Object.keys(S.wk).filter(id => isD(S.wk[id].due) || S.wk[id].custom), hwN = o => o.st.filter(x => x[2]).length;
const hwLive = () => hwIds().filter(wkOn).sort((x, y) => S.wk[x].due.localeCompare(S.wk[y].due)), hwHot = () => hwLive().some(id => wgap(S.wk[id].due) <= 1);
// 먼저 할 것: 마감이 지났거나 내일까지인 과제가 먼저고, 그다음은 할 일 날짜가 빠른 순서다
const hwNext = () => { const key = id => { const o = S.wk[id], k = wkStep(o), g = wgap(o.due); return (g <= 1 ? '0' + o.due : '1' + (k < 0 ? o.due : o.st[k][1] || o.due)) + o.due; }; return hwLive().sort((x, y) => key(x).localeCompare(key(y)))[0]; };
const hwDd = o => { const n = wgap(o.due); return `<span class="hk6-d ${n < 0 ? 'late' : n <= 1 ? 'hot' : n <= 7 ? 'soon' : ''}">${n < 0 ? `${-n}일 지남` : n === 0 ? '오늘까지' : n === 1 ? '내일까지' : `${n}일 남음`}</span>`; };
const hwBar = o => { const n = hwN(o), m = o.st.length; return m < 2 ? '' : `<div class="hk6-b"><div class="hk6-p" role="progressbar" aria-valuemin="0" aria-valuemax="${m}" aria-valuenow="${n}" aria-label="끝낸 단계"><i style="width:${n / m * 100}%"></i></div><span class="sm mu">${n}/${m}</span></div>`; };
const hwDay = d => `${md(d)} (${WD[new Date(d + 'T00:00').getDay()]})`;
const hwTick = (id, k, ok, t, d) => `<button type="button" class="hk6-t" role="checkbox" aria-checked="${!!ok}" data-a="hwtick" data-v="${id}:${k}"><i aria-hidden="true">${ok ? '✓' : ''}</i><span><b>${esc(t)}</b>${d ? `<span class="sm mu">${d}</span>` : ''}</span></button>`;
function hwCard(id) {
  const o = S.wk[id], W = wW(id), on = wkOn(id), k = wkStep(o), late = on ? wkBeh(o) : 0;
  return `<article class="hk6-k ${W.s === 'etc' ? '' : W.s}"><div class="hk6-h"><span class="sm nm">${nmW(W.s)}</span>${on ? hwDd(o) : o.done ? '<span class="hk6-d ok">냈어요</span>' : ''}</div><button type="button" class="hk6-n" data-a="wkopen" data-v="${id}">${esc(W.t)}</button><p class="sm mu">${isD(o.due) ? `마감 ${hwDay(o.due)}${o.done ? ` · ${md(o.done)}에 냈어요` : ''}` : '마감일이 없어요'}</p>${on ? `${hwBar(o)}${k >= 0 ? hwTick(id, k, 0, o.st[k][0], o.st.length > 1 && isD(o.st[k][1]) ? `${wgap(o.st[k][1]) === 0 ? '오늘' : md(o.st[k][1])}까지${wgap(o.st[k][1]) < 0 ? ' · 밀렸어요' : ''}` : '') : ''}${k < 0 || late > 1 ? `<div class="row">${k < 0 ? `<button class="b s p" data-a="hwsend" data-v="${id}">냈어요</button>` : ''}${late > 1 ? `<button class="b s" data-a="hwre" data-v="${id}">밀린 ${late}개 다시 나누기</button>` : ''}</div>` : ''}` : o.done ? '' : `<div><button class="b s" data-a="wkopen" data-v="${id}">마감일 넣기</button></div>`}</article>`;
}
function hwCal() { // 오늘부터 2주. ● 마감, ○ 할 일
  const L = hwLive(), at = d => ({ m: L.filter(id => S.wk[id].due === d), t: L.flatMap(id => S.wk[id].st.map((x, i) => [id, i, x]).filter(([, , x]) => !x[2] && x[1] === d && S.wk[id].due !== d)) });
  const P = hw.day && at(hw.day), row = (id, t) => `<button type="button" class="hk6-q ${wW(id).s === 'etc' ? '' : wW(id).s}" data-a="wkopen" data-v="${id}"><b>${esc(wW(id).t)}</b><span class="sm mu">${esc(t)}</span></button>`;
  return `<div class="mock gap" id="hwcal"><div class="hd2"><h2>앞으로 2주</h2><span class="sm mu">● 마감 ○ 할 일</span></div><div class="hk6-c" role="group" aria-label="앞으로 2주">${Array.from({ length: 14 }, (_, i) => { const d = day(i), x = at(d), w = new Date(d + 'T00:00').getDay(); return `<button type="button" data-a="hwday" data-v="${d}" aria-pressed="${hw.day === d}" aria-label="${md(d)} ${WD[w]}요일, 마감 ${x.m.length}개, 할 일 ${x.t.length}개"><span class="sm">${i ? WD[w] : '오늘'}</span><b>${+d.slice(8)}</b><span class="hk6-m" aria-hidden="true">${'●'.repeat(Math.min(3, x.m.length))}<i>${'○'.repeat(Math.min(3 - Math.min(3, x.m.length), x.t.length))}</i></span></button>`; }).join('')}</div>${P ? `<div class="gap" style="gap:8px" role="status"><p><b>${hwDay(hw.day)}</b></p>${P.m.map(id => row(id, '마감')).join('')}${P.t.map(([id, , x]) => row(id, x[0])).join('') || (P.m.length ? '' : '<p class="sm mu">이날은 과제가 없어요.</p>')}</div>` : '<p class="sm mu">날짜를 누르면 그날 할 일이 나와요.</p>'}</div>`;
}
const DUES = () => { const w = new Date().getDay(), f = (5 - w + 7) % 7; return [[1, '내일'], ...(f > 1 ? [[f, '금요일']] : []), [7, '일주일 뒤'], [14, '2주 뒤'], [28, '4주 뒤']]; };
const dueChips = id => `<div class="row" role="group" aria-label="마감일 빨리 고르기" style="gap:8px">${DUES().map(([n, t]) => `<button type="button" class="chip" data-a="hwdue" data-v="${id}:${n}">${t}</button>`).join('')}</div>`;
function hwAdd() {
  const rest = Object.keys(WORK).filter(id => !hwIds().includes(id) && TC().includes(WORK[id].s));
  return `<form id="hqf" class="mock gap" style="gap:16px"><div class="hd2"><h2>과제 추가</h2>${hwIds().length ? '<button type="button" class="b s q" data-a="hwadd">닫기</button>' : ''}</div><label class="f">과제 이름<input id="hn" required maxlength="80" placeholder="예: 통계 연습 문제 3장" autocomplete="off"></label>
  <div class="hk6-g"><label class="f">과목<select id="hs">${TC().map(s => `<option value="${s}">${tn(s)}</option>`).join('')}</select></label><label class="f">마감일<input id="hd" type="date" required></label></div>${dueChips('hd')}
  <fieldset class="rmf"><legend>어떤 과제인가요?</legend><div class="hk6-o">${[[0, '한 번에 끝내요', '문제 풀이, 워크시트'], [1, '여러 날 걸려요', '할 일을 나눠서 오늘 계획에 넣어요']].map(([v, t, d]) => `<label><input type="radio" name="hk" value="${v}"${hw.big === v ? ' checked' : ''}><span><b>${t}</b><span class="sm mu">${d}</span></span></label>`).join('')}</div></fieldset>
  <div class="row"><button class="b p">추가하기</button><button type="button" class="b s" data-a="hwmore">할 일과 메모까지 적기</button></div>
  ${rest.length ? `<div class="gap" style="gap:8px;border-top:1px solid var(--line);padding-top:14px"><p class="sm mu">큰 과제는 할 일이 미리 나뉘어 있어요. 마감일만 넣으면 돼요.</p><div class="row" style="gap:8px">${rest.map(id => `<button type="button" class="chip" data-a="wknew" data-v="${id}">${WORK[id].t}</button>`).join('')}</div></div>` : ''}</form>`;
}
function hwMk(nm, s, due, big) { // 간단히 적은 과제. 한 번에 끝내는 것은 할 일이 하나다
  const id = 'c' + Date.now().toString(36), rm = big ? [7, 3, 1, 0] : [1, 0]; S.wk[id] = { custom: 1, name: nm.slice(0, 80), s, memo: '', due, st: big ? STD.map(t => [t, '', 0]) : [['끝내고 내기', '', 0]], rm, done: '' };
  wkSplit(id); if (!big) S.wk[id].st[0][1] = due; const r = wkTrig(S.wk[id]); S.wk[id].seen = r === undefined || wgap(due) <= 1 ? null : r; return id;
}
function hwSave() {
  const g = k => document.getElementById(k).value.trim(), nm = g('hn'), due = g('hd'); if (!nm || !isD(due)) return;
  hw.big = +(document.querySelector('[name=hk]:checked')?.value || 0); hwMk(nm, g('hs'), due, hw.big); hw = { ...hw, add: 0, und: null, said: wgap(due) < 0 ? `‘${esc(nm)}’ 과제를 넣었어요. 그런데 이미 지난 날짜예요. 마감일을 확인해 주세요.` : `‘${esc(nm)}’ 과제를 넣었어요. ${hwDay(due)}까지예요.` }; save(); render(); scrollTo(0, 0);
}
const hwSaid = () => hw.said ? `<div class="hk6-s" role="status"><p>${hw.said}</p>${hw.und ? '<button class="b s" data-a="hwundo">되돌리기</button>' : ''}</div>` : '';
const hwGuide = () => { const L = [['project', 'biz'], ['eapess', 'etc'], ['eaptalk', 'etc'], ['cite', '']].filter(([k, s]) => WGD[k] && (!s || TC().includes(s))), U = [['e17', 'econ'], ['b35', 'biz'], ['c13', 'chem'], ['bi21', 'bio']].filter(([u, s]) => BY[u] && SK.includes(s)), it = (a, v, s, t, d) => `<button type="button" class="hk6-h ${s === 'etc' ? '' : s}" data-a="${a}" data-v="${v}"><b>${t}</b><span class="sm mu">${d}</span></button>`; return `<div class="hk6-g" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr))">${L.map(([k]) => it('wkgd', k, WGD[k].s, k === 'cite' ? '출처 쓰는 법' : WGD[k].t, WGD[k].i)).join('')}${U.map(([u, s]) => { const w = Object.values(WORK).find(x => x.go[1] === u); return it('wkln', u, s, w ? w.t : BY[u].t, `${tn(s)} · 구성과 쓰는 순서, 예문을 단원 설명으로 봐요.`); }).join('')}</div>`; };
const hwTabs = () => `<div class="row" role="group" aria-label="과제 화면">${[[0, '내 과제'], [1, '과제 하는 법']].map(([v, t]) => `<button class="chip" data-a="hwtab" data-v="${v}" aria-pressed="${(hw.tab || 0) === v}">${t}</button>`).join('')}</div>`;
function hwView() {
  if (hw.tab) return `<section class="w gap" style="gap:26px"><div class="gap" style="gap:4px"><h1>과제</h1><p class="mu">과제마다 무엇을 어떤 순서로 하면 되는지 볼 수 있어요.</p></div>${hwTabs()}${hwGuide()}</section>`;
  const A = hwIds(), L = hwLive(), late = L.filter(id => wgap(S.wk[id].due) < 0), wk = L.filter(id => { const n = wgap(S.wk[id].due); return n >= 0 && n <= 7; }), far = L.filter(id => wgap(S.wk[id].due) > 7), no = A.filter(id => !S.wk[id].done && !isD(S.wk[id].due)), dn = A.filter(id => S.wk[id].done).sort((x, y) => S.wk[y].done.localeCompare(S.wk[x].done));
  const n = hwNext(), nf = X => X.filter(id => id !== n), add = hw.add || !A.length, sec = (h, X) => X.length ? `<div class="gap" style="gap:10px"><h2>${h}</h2><div class="hk6-l">${X.map(hwCard).join('')}</div></div>` : '';
  const foc = n ? (o => { const k = wkStep(o), W = wW(n), did = S.plan?.items?.some(i => i.k === 'work' && i.w === n && i.done); return `<div class="hk6-f ${W.s === 'etc' ? '' : W.s}"><p class="sm"><b>지금 이것부터</b></p><p class="hk6-x">${k < 0 ? '이제 내기만 하면 돼요' : o.st.length > 1 ? esc(o.st[k][0]) : esc(W.t)}</p><p><span class="nm">${nmW(W.s)}</span> · ${o.st.length > 1 || k < 0 ? esc(W.t) + ' · ' : ''}마감 ${hwDay(o.due)} ${hwDd(o)}</p>${hwBar(o)}<div class="row">${k < 0 ? `<button class="b p" data-a="hwsend" data-v="${n}">냈어요</button>` : `<button class="b p" data-a="hwtick" data-v="${n}:${k}">${o.st.length > 1 ? '이 단계 끝냈어요' : '끝냈어요'}</button><button class="b" data-a="hwday25" data-v="${n}"${did ? ' disabled' : ''}>${did ? '오늘 몫은 했어요' : '오늘 25분 했어요'}</button>`}<button class="b s" data-a="wkopen" data-v="${n}">자세히</button></div></div>`; })(S.wk[n]) : '';
  return `<section class="w gap" style="gap:26px"><div class="hd2"><div class="gap" style="gap:4px"><h1>과제</h1><p class="mu">${!A.length ? '받은 과제를 적어 두면 마감 전에 알려 주고, 할 일을 오늘 계획에 넣어 줘요.' : L.length ? `남은 과제 ${L.length}개${late.length ? ` · <b class="hk6-r">마감 지남 ${late.length}개</b>` : ''}${wk.length ? ` · 이번 주 마감 ${wk.length}개` : ''}` : '남은 과제가 없어요. 잘했어요!'}</p></div>${add ? '' : '<button class="b p" data-a="hwadd">과제 추가</button>'}</div>${hwTabs()}${hwSaid()}${add ? hwAdd() : ''}${foc}
  ${(left => !L.length ? left && `<div class="gap" style="gap:26px">${left}</div>` : left ? `<div class="hk6-z"><div class="gap" style="gap:26px">${left}</div><div class="gap" style="gap:26px">${hwCal()}${wkNt()}</div></div>` : `<div class="duo" style="align-items:start">${hwCal()}<div class="gap">${wkNt()}</div></div>`)(`${sec('마감이 지났어요', nf(late))}${sec('일주일 안에 내기', nf(wk))}${sec('그 뒤에 내기', nf(far))}${sec('마감일이 없어요', no)}${A.length && !L.length && !no.length ? '<div class="sum"><p>지금은 낼 과제가 없어요. 새 과제를 받으면 바로 적어 두세요.</p></div>' : ''}${dn.length ? `<div class="gap" style="gap:10px"><div><button class="b s" data-a="hwdone" aria-expanded="${!!hw.done}">낸 과제 ${dn.length}개 ${hw.done ? '접기' : '보기'}</button></div>${hw.done ? `<div class="hk6-l">${dn.map(hwCard).join('')}</div>` : ''}</div>` : ''}`)}</section>`;
}
// 오늘 탭에는 일주일 안에 낼 과제만 짧게 보여 준다
const hwMini = () => { const L = hwLive().filter(id => wgap(S.wk[id].due) <= 7), n = hwLive().length; return `<div class="mock gap" id="hwt" style="gap:10px"><div class="hd2"><h2>과제</h2><button class="b s q mr" data-a="go" data-v="hw">${n ? '모두 보기' : '과제 적기'}</button></div>${L.length ? L.slice(0, 3).map(id => `<button type="button" class="hk6-q ${wW(id).s === 'etc' ? '' : wW(id).s}" data-a="wkopen" data-v="${id}"><b>${esc(wW(id).t)}</b><span class="sm mu">${wkStep(S.wk[id]) < 0 ? '내기만 하면 돼요' : S.wk[id].st.length > 1 ? `다음: ${esc(wkLine(id))}` : hwDay(S.wk[id].due)}</span>${hwDd(S.wk[id])}</button>`).join('') + (L.length > 3 ? `<p class="sm mu">일주일 안에 낼 과제가 ${L.length - 3}개 더 있어요.</p>` : '') : `<p class="sm mu">${n ? `일주일 안에 낼 과제는 없어요. 남은 과제 ${n}개` : '받은 과제를 적어 두면 마감 전에 알려 줘요.'}</p>`}</div>`; };
{ const st = document.createElement('style'); st.textContent = `
.hk6-z{display:grid;gap:26px}@media(min-width:900px){.hk6-z{grid-template-columns:minmax(0,1.5fr) minmax(300px,1fr);align-items:start;gap:34px}}
button.hk6-h{display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-start;gap:4px;text-align:left;font:inherit;color:var(--ink);cursor:pointer;padding:14px 16px;border:1px solid var(--line);border-left:5px solid var(--c,var(--soft));border-radius:14px;background:var(--card)}.hk6-h:hover{background:var(--tint)}.hk6-l{display:grid;gap:10px}.hk6-k{display:grid;gap:8px;padding:14px 16px;border:1px solid var(--line);border-left:5px solid var(--c,var(--soft));border-radius:14px;background:var(--card)}
.hk6-h{display:flex;justify-content:space-between;align-items:center;gap:10px}.hk6-k .nm{color:var(--c,var(--soft))}
.hk6-d{display:inline-block;padding:2px 11px;border-radius:999px;font-size:14.5px;font-weight:700;white-space:nowrap;background:var(--tint);color:var(--ink)}.hk6-d.late{background:light-dark(#b3261e,#f2b8b5);color:light-dark(#fff,#601410)}.hk6-d.hot{background:light-dark(#fde2e0,#5c2420);color:light-dark(#8c1d18,#ffdad6)}.hk6-d.soon{background:light-dark(#fdf0cf,#4a3d15);color:light-dark(#6b4e00,#ffe4a0)}.hk6-d.ok{background:light-dark(#dcefe3,#1d3f2d);color:light-dark(#17603a,#b6ecca)}.hk6-r{color:light-dark(#b3261e,#f2b8b5)}
.hk6-n{min-height:32px;padding:0;border:0;background:none;color:var(--ink);font:inherit;font-size:19px;font-weight:700;line-height:1.4;text-align:left;overflow-wrap:anywhere;cursor:pointer;text-decoration:underline;text-decoration-color:var(--line);text-underline-offset:4px}
.hk6-b{display:flex;align-items:center;gap:10px}.hk6-p{flex:1;height:8px;border-radius:99px;background:var(--line);overflow:hidden}.hk6-p i{display:block;height:100%;border-radius:99px;background:var(--c,var(--pri))}
.hk6-t{display:flex;align-items:flex-start;gap:12px;width:100%;min-height:48px;padding:10px 12px;border:0;border-radius:11px;background:var(--tint);color:var(--ink);font:inherit;text-align:left;cursor:pointer}.hk6-t i{flex:none;display:grid;place-items:center;width:24px;height:24px;margin-top:1px;border:2px solid var(--soft);border-radius:7px;font-style:normal;font-size:15px;font-weight:800;line-height:1}.hk6-t[aria-checked=true] i{background:light-dark(#22754a,#3f9a6c);border-color:transparent;color:#fff}.hk6-t>span{display:grid;gap:1px;min-width:0;overflow-wrap:anywhere}.hk6-t b{font-weight:600;line-height:1.45}.hk6-t[aria-checked=true] b{font-weight:500;text-decoration:line-through;color:var(--soft)}.hk6-t.now{box-shadow:inset 0 0 0 2px var(--pri)}
.hk6-f{display:grid;gap:8px;padding:20px 22px;border-radius:16px;border:2px solid var(--pri);background:var(--card)}.hk6-x{font-size:22px;font-weight:750;line-height:1.35;overflow-wrap:anywhere}.hk6-f .row{margin-top:6px}
.hk6-s{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 16px;padding:12px 16px;border-radius:12px;background:light-dark(#dcefe3,#1d3f2d)}
.hk6-c{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}.hk6-c button{display:grid;justify-items:center;align-content:center;gap:1px;min-height:66px;padding:4px 0;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink);font:inherit;cursor:pointer}.hk6-c button[aria-pressed=true]{border:2px solid var(--pri);background:var(--tint)}.hk6-c .sm{font-size:13px;color:var(--soft)}.hk6-c b{font-size:17px}.hk6-m{height:14px;font-size:11px;line-height:14px;letter-spacing:1px;color:light-dark(#b3261e,#f2b8b5)}.hk6-m i{font-style:normal;color:var(--soft)}
.hk6-q{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:1px 10px;width:100%;min-height:52px;padding:9px 14px;border:1px solid var(--line);border-left:5px solid var(--c,var(--soft));border-radius:11px;background:var(--card);color:var(--ink);font:inherit;text-align:left;cursor:pointer}.hk6-q>b,.hk6-q>.mu{grid-column:1;overflow-wrap:anywhere}.hk6-q>.hk6-d{grid-column:2;grid-row:1/span 2}
.hk6-g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.hk6-g select,.hk6-g input{width:100%}#hqf{max-width:640px}#hqf input:not([type=radio]){width:100%}
.hk6-o{display:grid;gap:8px}@media(min-width:520px){.hk6-o{grid-template-columns:1fr 1fr}}.hk6-o label{display:flex;align-items:center;gap:12px;min-height:56px;padding:9px 14px;border:1.5px solid var(--line);border-radius:12px;cursor:pointer}.hk6-o label:has(:checked){border-color:var(--pri);background:var(--tint)}.hk6-o input{flex:none;width:20px;height:20px;margin:0}.hk6-o label>span{display:grid}
.hk6-m2>summary{display:flex;align-items:center;min-height:48px;cursor:pointer;font-weight:650}.hk6-m2>summary::before{content:'›';margin-right:10px;font-size:22px;transition:transform .15s}.hk6-m2[open]>summary::before{transform:rotate(90deg)}.hk6-m2{border-top:1px solid var(--line)}.hk6-m2:last-of-type{border-bottom:1px solid var(--line)}.hk6-m2>:not(summary){margin-bottom:16px}`; document.head.appendChild(st); }
function wkForm() { // 추가와 고치기가 같은 칸을 쓴다
  const id = wv.id, o = S.wk[id], W = o ? wW(id) : WORK[wv.tpl] ? { ...WORK[wv.tpl] } : { s: wv.pre?.s || SK[0], t: wv.pre?.t || '', d: '' }, rm = o ? o.rm || [7, 3, 1, 0] : [7, 3, 1, 0], st = o ? o.st.map(x => x[0]) : W.st ? W.st.map(x => x[0]) : [];
  return `<section class="w gap" style="gap:24px"><div><button class="b s" data-a="${o ? 'wkcancel' : 'go'}" data-v="hw">취소</button></div><h1>${o ? '과제 고치기' : '과제 추가'}</h1><form id="af" class="gap" style="gap:18px;max-width:620px">
  <label class="f">과제 이름<input id="an" required maxlength="80" value="${esc(W.t)}" placeholder="예: 통계 연습 문제 3장"></label>
  <div class="row" style="align-items:end;gap:14px"><label class="f">과목<select id="as">${TK.filter(s => s === W.s || TC().includes(s)).map(s => `<option value="${s}"${s === W.s ? ' selected' : ''}>${tn(s)}</option>`).join('')}</select></label><label class="f">마감일<input id="ad" type="date" required value="${o && isD(o.due) ? o.due : wv.pre?.due || ''}"></label></div>${dueChips('ad')}
  <label class="f">할 일 <span class="sm mu" style="font-weight:400">한 줄에 하나씩 적어요. 비워 두면 네 단계로 나눠 줘요.</span><textarea id="at" rows="${Math.max(4, Math.min(10, st.length + 1))}" placeholder="${STD.join('\n')}">${esc(st.join('\n'))}</textarea></label>
  <label class="f">메모 <span class="sm mu" style="font-weight:400">안 적어도 돼요. 분량, 제출 방법, 선생님이 한 말 등</span><textarea id="am" rows="3" maxlength="1000">${esc(W.d)}</textarea></label>
  <fieldset class="rmf"><legend>언제 알려 줄까요?</legend><div class="row">${RMS.map(([n, t]) => `<label class="ck"><input type="checkbox" name="rm" value="${n}"${rm.includes(n) ? ' checked' : ''}> ${t}</label>`).join('')}</div><p class="sm mu">앱을 열었을 때 오늘 탭 맨 위에 보여 줘요.${ntCan ? ' 알림을 켜 두면 그날 오전 7시에도 알려 주고, 밀린 할 일은 오후 6시에 알려 줘요. 마감 알림이 있는 날은 제외해요.' : ''}</p></fieldset>
  <div class="row"><button class="b p">저장하기</button></div></form></section>`;
}
function wkSave() {
  const g = k => document.getElementById(k).value.trim(), nm = g('an'), due = g('ad'); if (!nm || !isD(due)) return;
  const L = g('at').split('\n').map(x => x.trim().slice(0, 120)).filter(Boolean).slice(0, 20), T = L.length ? L : STD, rm = [...document.querySelectorAll('[name=rm]:checked')].map(e => +e.value), old = S.wk[wv.id], id = old ? wv.id : WORK[wv.tpl] ? wv.tpl : 'c' + Date.now().toString(36);
  const keep = old ? old.st.slice() : [], st = T.map(t => { const k = keep.findIndex(x => x[0] === t); return k < 0 ? [t, '', 0] : keep.splice(k, 1)[0]; }).map((x, i) => !x[1] && old && T.length === old.st.length && !T.includes(old.st[i][0]) ? [x[0], old.st[i][1], old.st[i][2]] : x), same = old && old.due === due && st.every(x => x[1]);
  S.wk[id] = { ...(old || {}), custom: 1, name: nm, s: g('as'), memo: g('am'), due, st, rm, done: old && same ? old.done || '' : '' };
  if (!same) { wkSplit(id); const o = S.wk[id], r = wkTrig(o); o.seen = r === undefined || wgap(due) <= 1 ? null : r; } // 방금 적은 과제는 곧바로 다시 알리지 않는다
  for (const i of S.plan.items) if (i.k === 'work' && i.w === id) i.s = S.wk[id].s;
  wv = { id, ed: 0, form: 0, tpl: '', del: 0, said: wgap(due) < 0 ? '저장했어요. 그런데 이미 지난 날짜예요. 마감일을 확인해 주세요.' : '저장했어요. 할 일을 마감일까지 나눴어요.' }; save(); render(); scrollTo(0, 0);
}
// 내기 전 확인표. S.wk[id].ck {줄: 누른 때}, 푼 것은 음수. 두 기기에서 따로 눌러도 합칠 수 있게 줄마다 때를 적는다
const ckO = o => Array.isArray(o.ck) ? Object.fromEntries(o.ck.map(t => [t, 1])) : o.ck || {}, wkCL = id => WCK[id] || WCK.etc, wkCn = id => { const c = ckO(S.wk[id]); return wkCL(id).filter(t => c[t] > 0).length; };
const wkCk = id => { const L = wkCL(id), c = ckO(S.wk[id]), n = wkCn(id); return `<div class="gap" id="wkc" style="gap:8px"><h2>내기 전 확인표 <span class="sm mu" style="font-weight:500">${n}/${L.length}</span></h2><p class="mu">다 쓴 다음 하나씩 보면서 누르세요.${WORK[id] ? ' 선생님의 채점 기준표가 있으면 그것이 먼저예요.' : ''}</p><div class="ckl">${L.map((t, i) => `<label class="ck"><input type="checkbox" data-ck="${i}"${c[t] > 0 ? ' checked' : ''}> <span>${t}</span></label>`).join('')}</div></div>`; };
const wkBeh = o => o.st.filter(x => !x[2] && isD(x[1]) && wgap(x[1]) < 0).length; // 날짜가 지난 단계의 수
let wg = '';
function wgView() {
  const G = WGD[wg]; if (!G) return V.today(); const id = wv.id && S.wk[wv.id] ? wv.id : '';
  return `<section class="w"><div class="study ${G.s === 'etc' ? '' : G.s}"><div class="mxh">${id ? `<button class="b s q bk" data-a="wkopen" data-v="${id}">과제로</button>` : '<button class="b s q bk" data-a="go" data-v="hw">과제 탭으로</button>'}</div><div><p class="nm">과제 하는 법 · <span lang="en">${G.en}</span></p><h1>${G.t}</h1><p class="mu">${G.i}</p></div>${G.L.map(x => `<div class="gap" style="gap:12px"><h2>${x.h}</h2>${(x.p || []).map(t => `<p>${t}</p>`).join('')}${x.r ? `<dl class="wgr">${x.r.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>` : ''}${x.e ? `<div class="wge">${x.e.map(([a, b]) => `<div><p lang="en">${a}</p><p class="sm mu">${b}</p></div>`).join('')}</div>` : ''}${x.u && x.u.some(u => BY[u] && SK.includes(BY[u].s)) ? `<div class="row"><span class="sm mu">이어서 볼 단원</span>${x.u.filter(u => BY[u]).map(u => `<button class="b s" data-a="unit" data-v="${u}">${BY[u].t}</button>`).join('')}</div>` : ''}${x.no ? `<div class="mis"><h2>이렇게 하지 마세요</h2><ul>${x.no.map(t => `<li>${t}</li>`).join('')}</ul></div>` : ''}</div>`).join('')}
  <div class="row">${id ? `<button class="b p" data-a="wkopen" data-v="${id}">과제로 돌아가기</button>` : '<button class="b p" data-a="go" data-v="hw">과제 탭으로</button>'}${wg === 'cite' ? '' : '<button class="b" data-a="wkgd" data-v="cite">출처 쓰는 법</button>'}</div></div></section>`;
}
function wkView() {
  const id = wv.id, o = S.wk[id]; if (wv.form || !o) return wkForm();
  const W = wW(id), on = isD(o.due), k = on ? wkStep(o) : -1, late = on && !o.done && o.st.some(x => !x[2] && wgap(x[1]) < 0), did = S.plan.items.some(i => i.k === 'work' && i.w === id && i.done), rm = (o.rm || [7, 3, 1, 0]).slice().sort((x, y) => y - x);
  const M = (h, x, op) => `<details class="hk6-m2"${op ? ' open' : ''}><summary>${h}</summary>${x}</details>`, ck = wkCL(id).length - wkCn(id), end = on && !o.done && (k < 0 || o.st.length > 1 && o.st.length - hwN(o) < 3);
  return `<section class="w gap ${W.s === 'etc' ? '' : W.s}" style="gap:24px;max-width:820px"><div class="row mxh" style="gap:10px 18px">${backB(1)}<button class="b s" data-a="wkedit">과제 고치기</button></div><div class="gap" style="gap:8px"><p class="nm">${nmW(W.s)}</p><h1 style="overflow-wrap:anywhere">${esc(W.t)}</h1><p>${on ? `마감 <b>${hwDay(o.due)}</b> ${o.done ? '<span class="hk6-d ok">냈어요</span>' : hwDd(o)}` : '마감일이 없어요.'}</p>${on ? hwBar(o) : ''}${W.d ? `<p style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(W.d)}</p>` : ''}${W.w ? `<p class="sm mu">${W.w}</p>` : ''}${wv.said ? `<p class="hk6-s" role="status">${wv.said}</p>` : ''}</div>
  ${!on ? '<div><button class="b p" data-a="wkedit">마감일 넣기</button></div>' : `${o.done ? `<div class="sum gap"><div><h2>냈어요</h2><p>${md(o.done)}에 끝냈어요. 수고했어요.</p></div><div><button class="b s" data-a="wkback">아직 안 냈어요</button></div></div>` : `<div class="mock gap">${k < 0 ? '<h2>모든 단계를 끝냈어요</h2><p>내고 나서 눌러 주세요.</p>' + (ck ? `<p class="sm">확인표가 ${ck}개 남았어요. 내기 전에 아래에서 한 번 보세요.</p>` : '') + '<div><button class="b p" data-a="wkend">냈어요</button></div>' : `<h2>지금 할 일</h2><p class="hk6-x">${esc(o.st[k][0])}</p><p class="sm mu">${hwDay(o.st[k][1])}까지${wgap(o.st[k][1]) < 0 ? ' · 밀렸어요' : ''}</p><div class="row"><button class="b p" data-a="wktick" data-v="${k}">${o.st.length > 1 ? '이 단계 끝냈어요' : '끝냈어요'}</button><button class="b" data-a="wkday"${did ? ' disabled' : ''}>${did ? '오늘 몫은 했어요' : '오늘 25분 했어요'}</button></div>`}</div>`}
  ${late && o.st.length > 1 && !o.done ? '<div class="start gap"><p><b>밀린 단계가 있어요.</b> 괜찮아요. 남은 날에 맞춰 다시 나누면 돼요.</p><div><button class="b" data-a="wkre">남은 일정 다시 나누기</button></div></div>' : ''}
  <div class="gap" style="gap:10px"><div class="hd2"><h2>할 일</h2>${o.done ? '' : `<button class="b s" data-a="wked">${wv.ed ? '다 고쳤어요' : '날짜 고치기'}</button>`}</div><div class="hk6-l" style="gap:8px">${o.st.map(([t, d, ok], i) => wv.ed && !ok ? `<div class="hk6-t" style="cursor:default;flex-wrap:wrap;align-items:center"><span style="flex:1 1 180px"><b>${esc(t)}</b></span><input type="date" data-wk="${i}" value="${d}" max="${o.due}" aria-label="${esc(t)} 날짜"></div>` : `<button type="button" class="hk6-t${i === k ? ' now' : ''}" role="checkbox" aria-checked="${!!ok}" data-a="wktick" data-v="${i}"><i aria-hidden="true">${ok ? '✓' : ''}</i><span><b>${esc(t)}</b>${ok || !isD(d) ? '' : `<span class="sm mu">${hwDay(d)}까지${wgap(d) < 0 ? ` · <b>${wdd(d)}</b>` : ''}</span>`}</span></button>`).join('')}</div>${o.done || k < 0 || o.st.length < 2 ? '' : '<p><button class="b s q" data-a="wkend">벌써 다 하고 냈어요</button></p>'}</div>`}
  <div>${on ? M(`내기 전 확인표${o.done || !ck ? '' : ` <span class="sm mu" style="margin-left:8px">${ck}개 남음</span>`}`, wkCk(id), end) : ''}${M('하는 법과 출처', `<div class="row">${W.go ? `<button class="b" data-a="${W.go[0]}" data-v="${W.go[1]}">${W.go[2]}</button>` : ''}<button class="b" data-a="wkgd" data-v="cite">출처 쓰는 법</button></div>${WORK[id] ? `<div class="sum sec"><h3>꼭 지킬 것</h3><p><b>센터 안내가 먼저예요.</b> 처음에 들어 있던 단계는 일반적인 순서예요. 안내와 다르면 ‘과제 고치기’에서 바꾸세요.</p><p><b>글은 직접 써야 해요.</b> 쓰기 탭의 본보기나 AI가 쓴 문장을 그대로 넣으면 표절이 될 수 있어요.</p></div>` : ''}`)}${on && !o.done ? M('마감 알림', `<p class="sm">이 과제는 ${rm.length ? rm.map(n => RMS.find(x => x[0] === n)?.[1] || n + '일 전').join(', ') + '에 알려 줘요.' : '알림이 없어요.'} ‘과제 고치기’에서 바꿀 수 있어요.</p>${wkNt()}`) : ''}</div>
  <div class="row">${wv.del ? '<span class="sm">이 과제를 지울까요? 되돌릴 수 없어요.</span><button class="b s" data-a="wkdel" data-v="1">지우기</button><button class="b s" data-a="wkdel" data-v="0">취소</button>' : '<button class="b s q" data-a="wkdel">이 과제 지우기</button>'}</div></section>`;
}
const wkGo = o => { wv = { id: '', ed: 0, form: 0, tpl: '', del: 0, said: '', ...o }; go('work'); };
const KACT = {
  wkgd(v) { const k = view === 'today' ? { ...wv, id: '' } : wv; wg = v; wv = k; go('wguide'); }, wkln(v) { ACT.unit(v); if (ses && EASY[v]) ACT.lv(2); }, // 보고서 쓰는 법은 시험 수준 설명에 있다
  wknew(v) { wkGo({ form: 1, tpl: v || '' }); document.getElementById(v ? 'ad' : 'an')?.focus({ preventScroll: true }); },
  hwtab(v) { hw.tab = +v; if (view !== 'hw') return go('hw'); render(); app.querySelector(`[data-a=hwtab][data-v="${v}"]`)?.focus({ preventScroll: true }); },
  hwadd() { hw.add = hw.add ? 0 : 1; hw.said = ''; hw.und = null; render(); if (hw.add) { scrollTo(0, 0); document.getElementById('hn')?.focus({ preventScroll: true }); } },
  hwmore() { const g = k => document.getElementById(k)?.value.trim() || ''; wkGo({ form: 1, pre: { t: g('hn'), s: g('hs'), due: g('hd') } }); document.getElementById('an')?.focus({ preventScroll: true }); },
  hwdue(v) { const [id, n] = v.split(':'), e = document.getElementById(id); if (e) e.value = day(+n); },
  hwday(v) { hw.day = hw.day === v ? '' : v; const y = scrollY; render(); scrollTo(0, y); app.querySelector(`[data-a=hwday][data-v="${v}"]`)?.focus({ preventScroll: true }); },
  hwtick(v) { const i = v.lastIndexOf(':'), id = v.slice(0, i), k = +v.slice(i + 1), o = S.wk[id], x = o?.st[k]; if (!x || x[2]) return; x[2] = 1; const one = o.st.length === 1; if (one) o.done = day(); wkLog(id); hw.und = { id, k, d: one }; hw.said = one ? `‘${esc(wW(id).t)}’ 끝! 낸 과제로 옮겼어요.` : `‘${esc(x[0])}’ 끝냈어요.${wkStep(o) < 0 ? ' 이제 내기만 하면 돼요.' : ''}`; save(); render(); scrollTo(0, 0); app.querySelector('[data-a=hwundo]')?.focus({ preventScroll: true }); },
  hwsend(v) { const o = S.wk[v]; if (!o) return; o.done = day(); hw.und = { id: v, k: -1, d: 1 }; hw.said = `‘${esc(wW(v).t)}’ 냈어요. 수고했어요!`; save(); render(); scrollTo(0, 0); app.querySelector('[data-a=hwundo]')?.focus({ preventScroll: true }); },
  hwundo() { const u = hw.und, o = u && S.wk[u.id]; if (o) { if (u.k >= 0 && o.st[u.k]) o.st[u.k][2] = 0; if (u.d) o.done = ''; save(); } hw.und = null; hw.said = o ? '되돌렸어요.' : ''; render(); app.querySelector('[data-a=hwadd]')?.focus({ preventScroll: true }); },
  hwre(v) { if (!S.wk[v]) return; wkSplit(v); hw.und = null; hw.said = `‘${esc(wW(v).t)}’의 남은 할 일을 마감일까지 다시 나눴어요.`; save(); render(); scrollTo(0, 0); },
  hwday25(v) { if (!S.wk[v]) return; wkLog(v); hw.und = null; hw.said = '오늘 몫 25분을 기록했어요.'; save(); render(); scrollTo(0, 0); },
  hwdone() { hw.done = hw.done ? 0 : 1; const y = scrollY; render(); scrollTo(0, y); app.querySelector('[data-a=hwdone]')?.focus({ preventScroll: true }); },
  wkback() { const o = S.wk[wv.id]; o.done = ''; if (o.st.length === 1) o.st[0][2] = 0; wv.said = '아직 안 낸 과제로 되돌렸어요.'; save(); render(); }, wkopen(v) { wkGo({ id: v }); }, wkedit() { wkGo({ id: wv.id, form: 1 }); }, wkcancel() { wkGo({ id: wv.id }); },
  rdgo() { go('settings'); document.getElementById('rdb')?.scrollIntoView(); }, rdnx() { if (devOn) return; LS('oreumak-nx', 1); const y = scrollY; render(); scrollTo(0, y); }, rdin() { S.rd = { ...S.rd, in: 1 }; save(); const y = scrollY; render(); scrollTo(0, y); },
  rdd(v) { const o = rdO(), i = +v, r = o.r.includes(i) ? o.r.filter(x => x !== i) : o.r.concat(i); if (r.length < 7) S.rd = { ...S.rd, r, v: 1 }; save(); const y = scrollY; render(); scrollTo(0, y); app.querySelector(`[data-a=rdd][data-v="${v}"]`)?.focus({ preventScroll: true }); },
  wkseen(v) { S.wk[v].seen = wkTrig(S.wk[v]); save(); render(); app.querySelector('[data-a=wkseen],[data-a=start]')?.focus({ preventScroll: true }); },
  wktick(v) { const o = S.wk[wv.id], x = o.st[+v]; x[2] = x[2] ? 0 : 1; if (x[2]) { wkLog(wv.id); if (o.st.length === 1) o.done = day(); } else o.done = ''; wv.said = x[2] ? '끝낸 단계로 표시했어요. 잘못 눌렀으면 아래에서 한 번 더 누르세요.' : '되돌렸어요.'; const y = scrollY; save(); render(); scrollTo(0, y); app.querySelector(`.hk6-t[data-v="${+v}"]`)?.focus({ preventScroll: true }); },
  wkday() { wkLog(wv.id); wv.said = '오늘 몫을 기록했어요. 이 단계는 내일 또 나와요.'; save(); render(); },
  wkre() { wkSplit(wv.id); wv.said = '오늘부터 마감일까지 다시 나눴어요.'; save(); render(); }, wked() { wv.ed = wv.ed ? 0 : 1; render(); app.querySelector('[data-a=wked]').focus({ preventScroll: true }); },
  wkend() { S.wk[wv.id].done = day(); wv.said = ''; save(); render(); },
  wkdel(v) { if (v === '1') { delete S.wk[wv.id]; save(); hw.und = null; hw.said = '과제를 지웠어요.'; return go('hw'); } wv.del = v === '0' ? 0 : 1; render(); app.querySelector('[data-a=wkdel]').focus({ preventScroll: true }); }
};
function ckInput(e) { const o = S.wk[wv.id], t = o && wkCL(wv.id)[+e.dataset.ck]; if (!t) return; o.ck = { ...ckO(o), [t]: e.checked ? Date.now() : -Date.now() }; save(); const h = document.querySelector('#wkc h2 span'); if (h) h.textContent = wkCn(wv.id) + '/' + wkCL(wv.id).length; }
function wkInput(e) { if (isD(e.value)) { S.wk[wv.id].st[+e.dataset.wk][1] = e.value; save(); } }

/* ---------- 기출 ----------
   S.pp[]: 시험지 한 부. s 과목, n 이름, d 푼 날, done 단원에 반영한 날, qs[] {n 번호, m 배점, g 받은 점수, u 단원, c 이유, ok 다시 맞힘, r 다음에 다시 볼 날} */
const band = p => p >= 80 ? 'A*' : p >= 70 ? 'A' : p >= 60 ? 'B' : p >= 50 ? 'C' : p >= 40 ? 'D' : p >= 35 ? 'E' : 'U';
const full = q => q.m > 0 && q.g !== '' && q.g != null, lost = q => full(q) ? q.m - q.g : 0;
let pv = { id: '', del: 0, said: '' };
const ppOf = () => S.pp.find(p => p.id === pv.id), ppSum = p => p.qs.filter(full).reduce((t, q) => [t[0] + q.g, t[1] + q.m], [0, 0]);
const ppUnits = qs => { const o = {}; for (const q of qs) if (q.u && BY[q.u] && full(q)) { const x = o[q.u] = o[q.u] || [0, 0]; x[0] += q.g; x[1] += q.m; } return Object.entries(o).sort((x, y) => (y[1][1] - y[1][0]) - (x[1][1] - x[1][0])); };
const ppRedo = () => S.pp.filter(p => p.done).flatMap(p => p.qs.map((q, i) => ({ p, q, i })).filter(x => lost(x.q) > 0 && !x.q.ok && x.q.r && x.q.r <= day()));
const ppBars = a => a.map(([u, [g, m]]) => `<div class="tr ${BY[u].s}" style="padding:5px 0;grid-template-columns:minmax(0,10em) minmax(0,1fr) auto"><span class="sm">${BY[u].t}</span><span class="tk"><i style="width:${g / m * 100}%"></i></span><span class="sm">${g}/${m}점</span></div>`).join('');
function ppSummary(p) {
  const [g, m] = ppSum(p), U = ppUnits(p.qs), pc = m ? Math.round(g / m * 100) : 0, half = p.qs.filter(q => !full(q) || !q.u).length;
  if (!m) return '<p class="mu">배점과 받은 점수를 넣으면 여기에 결과가 나와요.</p>';
  return `<h2>${m}점 중 ${g}점, ${pc}%</h2><p>NCUK 등급 구간으로는 <b>${band(pc)}</b>, 목표는 <b>${esc(S.cfg.tar[p.s])}</b>예요. 시험지 한 부의 결과라 참고로만 보세요.</p>${U.length ? `<div><h3>단원별로 받은 점수</h3>${ppBars(U)}</div>` : ''}${half ? `<p class="sm mu">점수나 단원이 빈 문제가 ${half}개 있어요. 빈 문제는 계산에서 빠져요.</p>` : ''}`;
}
const ppWhy = (q, i) => lost(q) > 0 ? `<p class="sm" style="font-weight:600">왜 점수를 잃었나요?</p><div class="row" style="gap:8px">${WHY.map(([k, t]) => `<button type="button" class="chip" data-a="ppc" data-v="${i}|${k}" aria-pressed="${q.c === k}">${t}</button>`).join('')}</div>` : '';
function ppEdit(p) {
  const us = UNITS.filter(u => u.s === p.s && u.sem), op = v => `<option value="">단원 고르기</option>${[1, 2].map(k => `<optgroup label="${semN(p.s, k)}">${us.filter(u => u.sem === k).map(u => `<option value="${u.id}"${v === u.id ? ' selected' : ''}>${u.t}</option>`).join('')}</optgroup>`).join('')}`;
  return `<section class="w gap ${p.s}" style="gap:26px"><div class="mxh"><button class="b s q bk" data-a="ppback">뒤로</button></div><div class="gap" style="gap:8px"><p class="nm">${SUBJECTS[p.s].ko} · 기출</p><label class="f">시험지 이름<input id="pn" value="${esc(p.n)}" maxlength="60" placeholder="예: 2024 Paper 1"></label><h1 class="vh0">${esc(p.n)}</h1><p>채점 기준(mark scheme)으로 채점한 점수를 문제마다 넣으세요. (a), (b)로 나뉘면 따로 넣는 게 좋아요. 쓰는 동안 저절로 저장돼요.</p></div>
  <div class="gap">${p.qs.map((q, i) => `<div class="ex gap" style="gap:10px"><div class="pq"><label class="f sm">번호<input data-p="${i}|n" value="${esc(q.n)}" maxlength="8"></label><label class="f sm">배점<input data-p="${i}|m" type="number" inputmode="decimal" min="0" max="200" step="any" value="${q.m || ''}"></label><label class="f sm">내 점수<input data-p="${i}|g" type="number" inputmode="decimal" min="0" max="200" step="any" value="${q.g ?? ''}"></label><label class="f sm pu">단원<select data-p="${i}|u">${op(q.u)}</select></label></div><div class="gap" style="gap:8px" id="pw${i}">${ppWhy(q, i)}</div></div>`).join('')}<div class="row"><button class="b" data-a="ppadd">문제 추가</button>${p.qs.length > 1 ? '<button class="b s" data-a="pppop">마지막 문제 지우기</button>' : ''}</div></div>
  <div class="mock gap" id="ps">${ppSummary(p)}</div>
  <div class="gap" style="gap:10px"><div class="row"><button class="b p" data-a="ppdone">약한 단원을 공부 계획에 넣기</button></div><p class="sm mu" id="pd" role="status">${pv.said || (p.done ? '이미 한 번 넣었어요. 점수를 고쳤으면 다시 눌러도 돼요.' : '목표 등급의 기준보다 적게 받은 단원을 복습과 오늘 계획에 넣고, 잃은 문제는 일주일 뒤에 다시 풀라고 알려 줘요.')}</p></div>
  <div class="row">${pv.del ? '<span class="sm">이 기록을 지울까요?</span><button class="b s" data-a="ppdel" data-v="1">지우기</button><button class="b s" data-a="ppdel" data-v="0">취소</button>' : '<button class="b s" data-a="ppdel">이 시험지 기록 지우기</button>'}</div></section>`;
}
function ppStage(s) { // 단원을 얼마나 했는지에 따라 기출을 쓰는 방법이 다르다
  const us = UNITS.filter(u => u.s === s && u.sem), n = us.filter(okd).length, r = n / us.length, P = S.pp.filter(p => p.s === s && p.k !== 'u' && ppSum(p)[1]).sort((x, y) => x.d.localeCompare(y.d)), l = P.length ? ppSum(P[P.length - 1]) : null, pc = l && Math.round(l[0] / l[1] * 100);
  const t = n < 3 ? '아직 단원부터 해요. 세 단원을 통과하면 그 단원 문제만 골라 풀기 시작해요.' : r < .6 ? '배운 단원의 문제만 골라 풀어요. 책을 봐도 되고 시간은 재지 않아요.' : P.length < 2 ? '이제 한 부를 통째로, 진짜 시험 시간에 맞춰 풀어 봐요.' : '일주일에 한 부씩 시간을 재고 풀고, 잃은 문제를 다시 풀어요.';
  return `<div class="un ${s}"><span class="dot ${r >= .6 ? 'full' : n ? 'half' : ''}"></span><div><h3 class="nm">${nmW(s)}</h3><p class="sm mu">단원 ${n}/${us.length} · 기출 ${P.length}부${l ? ` · 최근 ${pc}% (${band(pc)})` : ''} · 목표 ${esc(S.cfg.tar[s])}</p><p class="sm">${t}</p></div><button class="b s" data-a="ppnew" data-v="${s}">점수 넣기</button></div>`;
}
function ppView() {
  const p = ppOf(); if (p) return ppEdit(p);
  const CW = SK.filter(s => COURSE[s]).map(s => [s, ...COURSE[s]]), R = ppRedo(), all = S.pp.flatMap(p => p.qs), U = ppUnits(all).filter(([, [g, m]]) => g < m).slice(0, 6);
  return `<section class="w gap" style="gap:34px"><div class="gap" style="gap:8px"><h1>기출</h1><p>기출(Past Papers)은 많이 푸는 것보다 <b>잃은 점수를 되찾는 것</b>이 중요해요. 채점한 점수를 넣으면 약한 단원을 찾아서 공부 계획에 넣어 줘요.</p><p><b>시험지는 이 앱에 없어요.</b> IEN 센터에서 과목별 Past Papers와 채점 기준(mark scheme)을 함께 받아 오세요.</p></div>
  ${handBox()}
  ${ckTab()}
  <div><h2>지금 할 일</h2>${SK.map(ppStage).join('')}</div>
  ${R.length ? `<div><h2>다시 풀 문제 <span class="sm mu" style="font-weight:500">${R.length}개</span></h2><p class="mu">풀이를 보지 말고 처음부터 다시 풀어 보세요.</p>${R.map(({ p, q, i }) => `<div class="un re ${p.s}"><span class="dot"></span><div><h3>${esc(p.n)} · ${esc(q.n)}번</h3><p class="sm mu"><span class="nm">${nmW(p.s)}</span>${q.u && BY[q.u] ? ' · ' + BY[q.u].t : ''} · 지난번 ${q.g}/${q.m}점</p></div><div class="row"><button class="b s" data-a="ppre" data-v="${p.id}|${i}|1">다 맞혔어요</button><button class="b s" data-a="ppre" data-v="${p.id}|${i}|0">아직이에요</button></div></div>`).join('')}</div>` : ''}
  ${U.length ? `<div class="gap"><h2>점수를 가장 많이 잃은 단원</h2><div>${ppBars(U)}</div><div><button class="b" data-a="unit" data-v="${U[0][0]}">${BY[U[0][0]].t} 다시 배우기</button></div></div>` : ''}
  ${S.pp.length ? `<div><h2>푼 시험지</h2>${S.pp.slice().sort((x, y) => y.d.localeCompare(x.d)).map(p => { const [g, m] = ppSum(p); return `<div class="un ${p.s}"><span class="dot ${p.done ? 'full' : 'half'}" role="img" aria-label="${p.done ? '계획에 넣음' : '넣는 중'}"></span><div><h3>${esc(p.n)}</h3><p class="sm mu"><span class="nm">${nmW(p.s)}</span> · ${esc(p.d.slice(5).replace('-', '/'))}${m ? ` · ${g}/${m}점, ${Math.round(g / m * 100)}%` : ' · 점수 없음'}</p></div><button class="b s" data-a="ppopen" data-v="${p.id}">열기</button></div>`; }).join('')}</div>` : ''}
  <div class="sum sec"><h2>한 부를 끝까지 쓰는 법</h2><ol style="margin:0;padding-left:1.3em;display:grid;gap:8px"><li><b>시간을 재고</b> 종이에 풀어요. 시간이 끝나면 줄을 긋고, 못 푼 문제는 다른 색으로 이어서 풀어요.</li><li><b>채점 기준으로 직접 채점해요.</b> 수학은 답이 틀려도 풀이 점수가 있는지 보고, 에세이는 기준의 어느 단계인지 찾아요.</li><li>문제마다 점수와 단원을 <b>여기에 넣어요.</b></li><li>약한 단원을 앱에서 <b>다시 배워요.</b></li><li>일주일 뒤 잃은 문제만 <b>다시 풀어요.</b></li></ol><p class="sm mu">가장 최근 시험지 한두 부는 아껴 두었다가 시험 2주 전에 푸세요.</p></div>
  ${CW.length ? `<div class="gap"><h2>기출로 준비할 수 없는 점수</h2><p>시험이 아닌 과제도 점수에 들어가요. 이 부분은 센터의 과제 안내와 선생님의 피드백이 꼭 필요해요. 마감일은 ‘오늘’ 탭의 과제에서 관리하세요.</p><div>${CW.map(([s, t, n]) => `<div class="tr ${s}" style="padding:5px 0;grid-template-columns:minmax(0,13em) minmax(0,1fr) auto"><span class="sm"><span class="nm">${nmW(s)}</span> ${t}</span><span class="tk"><i style="width:${n}%"></i></span><span class="sm">${n}%</span></div>`).join('')}</div></div>` : ''}</section>`;
}
const PACT = {
  ppnew(v) { const n = S.pp.filter(p => p.s === v && p.k !== 'u').length + 1, id = 'p' + Date.now().toString(36); S.pp = S.pp.concat({ id, s: v, n: `${SUBJECTS[v].ko} 기출 ${n}`, d: day(), done: '', qs: [{ n: '1', m: 0, g: '', u: '', c: '' }] }).slice(-200); pv = { id, del: 0, said: '' }; save(); render(); scrollTo(0, 0); document.querySelector('[data-p="0|m"]')?.focus({ preventScroll: true }); },
  ppopen(v) { pv = { id: v, del: 0, said: '' }; render(); scrollTo(0, 0); }, ppback() { pv.id = ''; render(); scrollTo(0, 0); },
  ppadd() { const p = ppOf(), l = p.qs[p.qs.length - 1], k = /^\d+$/.test(l.n) ? String(+l.n + 1) : ''; if (p.qs.length >= 80) return; p.qs.push({ n: k, m: 0, g: '', u: l.u, c: '' }); save(); render(); const e = document.querySelector(`[data-p="${p.qs.length - 1}|${k ? 'm' : 'n'}"]`); e.focus({ preventScroll: true }); e.scrollIntoView({ block: 'center' }); },
  pppop() { ppOf().qs.pop(); save(); render(); app.querySelector('[data-a=ppadd]').focus({ preventScroll: true }); },
  ppc(v) { const [i, c] = v.split('|'), q = ppOf().qs[+i]; q.c = q.c === c ? '' : c; save(); document.getElementById('pw' + i).innerHTML = ppWhy(q, i); app.querySelector(`[data-a=ppc][data-v="${v}"]`).focus({ preventScroll: true }); },
  ppdel(v) { if (v === '1') { S.pp = S.pp.filter(p => p.id !== pv.id); pv = { id: '', del: 0, said: '' }; save(); } else pv.del = v === '0' ? 0 : 1; render(); if (!pv.id) scrollTo(0, 0); else app.querySelector('[data-a=ppdel]').focus({ preventScroll: true }); },
  ppre(v) { const [id, i, ok] = v.split('|'), q = S.pp.find(p => p.id === id).qs[+i]; if (ok === '1') q.ok = 1; else q.r = day(7); save(); render(); },
  ppdone() {
    const p = ppOf(), U = ppUnits(p.qs); if (!U.length) { pv.said = '먼저 배점, 내 점수, 단원을 넣어 주세요.'; render(); return; }
    const weak = U.filter(([u, [g, m]]) => g / m * 100 < goalP(BY[u].s)).map(x => x[0]);
    for (const u of weak) if (okd(BY[u])) { S.units[u].rd = day(); S.units[u].rs = 0; }
    const w = weak[0], it = S.plan.items; let add = 0; if (w && !it.some(i => i.u === w && !i.done)) { it.push({ k: 'learn', s: p.s, u: w }); add = 1; }
    for (const q of p.qs) if (lost(q) > 0 && !q.ok && !q.r) q.r = day(7);
    p.done = day(); save(); const rv = weak.filter(u => okd(BY[u])).length;
    pv.said = weak.length ? `${w ? `오늘 계획에 ‘${BY[w].t}’${add ? ' 단원을 넣었어요.' : '이 이미 있어요.'}` : ''}${rv ? ` 통과했던 약한 단원 ${rv}개는 오늘 복습에 나와요.` : ''} 잃은 문제는 일주일 뒤 기출 탭에 다시 나와요.` : '목표 등급의 기준보다 적게 받은 단원이 없어요. 잃은 문제만 일주일 뒤에 다시 풀어요.';
    render(); document.getElementById('pd')?.scrollIntoView({ block: 'center' });
  }
};
function ppInput(e) { // 칸을 벗어날 때 저장하고, 다른 칸의 초점은 건드리지 않는다
  const [i, f] = e.dataset.p.split('|'), p = ppOf(), q = p && p.qs[+i]; if (!q) return;
  if (f === 'm' || f === 'g') { let v = e.value === '' ? '' : Math.max(0, Math.min(200, +e.value || 0)); if (f === 'g' && v !== '' && q.m && v > q.m) v = q.m; if (f === 'm') { v = v || 0; if (q.g !== '' && v && q.g > v) { q.g = v; document.querySelector(`[data-p="${i}|g"]`).value = v; } } q[f] = v; e.value = f === 'm' && !v ? '' : v; } else q[f] = f === 'n' ? e.value.trim().slice(0, 8) : e.value;
  save(); document.getElementById('ps').innerHTML = ppSummary(p); if (f === 'm' || f === 'g') document.getElementById('pw' + i).innerHTML = ppWhy(q, i);
}

/* 틀린 이유. 하루에 한 문제당 하나만 남기고, 최근 30일만 센다 */
const WHY = [['en', '영어를 몰라서'], ['idea', '개념이 헷갈려서'], ['slip', '계산 실수'], ['read', '문제를 잘못 읽어서']];
const whys = () => (S.why || []).concat((S.pp || []).filter(p => p.done).flatMap(p => p.qs.filter(q => q.u && q.c && lost(q) > 0).map(q => ({ d: p.done, k: q.u + ':p', c: q.c })))).filter(x => x.d > day(-30) && ACTU.has(x.k.split(':')[0]) && WHY.some(w => w[0] === x.c));
const whyIn = q => { const c = (whys().find(x => x.k === q.key && x.d === day()) || {}).c; return `<p class="sm" style="font-weight:600">왜 틀렸을까요? <span class="mu" style="font-weight:400">안 골라도 돼요.</span></p><div class="row" style="gap:8px">${WHY.filter(w => w[0] !== 'slip' || q.num || q.parts).map(([k, t]) => `<button class="chip" data-a="why" data-v="${q.key}|${k}" aria-pressed="${c === k}">${t}</button>`).join('')}</div>${c ? '<p class="sm mu" role="status">기록했어요. 복습 탭에 모여요.</p>' : ''}`; };
const whyBox = q => `<div class="gap" style="gap:8px" data-why="${q.key}">${whyIn(q)}</div>`;
const most = a => { const n = {}; a.forEach(x => { n[x] = (n[x] || 0) + 1; }); return Object.keys(n).sort((x, y) => n[y] - n[x])[0]; };
function whyView() {
  const a = whys(), n = a.length, by = WHY.map(([k, t]) => [k, t, a.filter(x => x.c === k)]).sort((x, y) => y[2].length - x[2].length), h = '<div class="gap"><h2>내가 틀리는 이유</h2>';
  if (!n) return h + '<p class="mu">문제를 틀리면 답 아래에서 이유를 하나 눌러 두세요. 다섯 번 모이면 무엇부터 고치면 좋은지 알려 줄게요.</p></div>';
  const [k, , l] = by[0], u = BY[most(l.map(x => x.k.split(':')[0]))], sub = most(l.map(x => (v => v.sem ? v.s : bkey(v.s))(BY[x.k.split(':')[0]]))), G = GSUB.find(g => g[0] === sub), nm = `<b class="nm ${G[2]}">${G[1]}</b>`;
  const tip = { en: `<p><b>먼저 단어예요.</b> ${nm}에서 가장 많이 막혔어요. 내용을 다시 읽기 전에 그 과목 단어부터 하루 열 개씩 가려 보세요.</p><div><button class="b" data-a="whyw" data-v="${sub}">${G[1]} 단어 보기</button></div>`,
    idea: `<p><b>문제를 더 풀기 전에 설명으로 돌아가요.</b> <span class="nm ${u.s}">${u.t}</span>에서 가장 많이 헷갈렸어요.</p><div><button class="b" data-a="unit" data-v="${u.id}">이 단원 다시 배우기</button></div>`,
    slip: '<p><b>아는데 놓치는 점수예요.</b> 풀이를 한 줄에 하나씩 쓰고, 끝나면 답을 처음 식에 넣어 맞는지 확인하세요. 부호와 단위를 가장 먼저 보세요.</p>',
    read: '<p><b>읽는 습관을 바꿔요.</b> 풀기 전에 calculate, explain, not 같은 지시어와 단위에 밑줄을 긋고, 답을 쓴 다음 질문을 한 번 더 읽으세요.</p>' }[k];
  return h + `<p class="mu">최근 30일 동안 기록한 ${n}번이에요.</p><div>${by.map(([, t, x]) => `<div class="tr" style="--c:var(--ink);padding:5px 0;grid-template-columns:9.5em minmax(0,1fr) auto"><span class="sm">${t}</span><span class="tk"><i style="width:${x.length / n * 100}%"></i></span><span class="sm">${x.length}번</span></div>`).join('')}</div>${n < 5 ? `<p class="sm mu">${5 - n}번 더 모이면 무엇부터 고치면 좋은지 알려 줄게요.</p>` : by[1][2].length === l.length ? '<p class="sm mu">두 이유가 똑같이 많아요. 조금 더 모이면 무엇이 먼저인지 보일 거예요.</p>' : `<div class="sum gap" style="gap:12px">${tip}</div>`}</div>`;
}

/* === IEN_SAFE60_V1: 자꾸 놓치는 것 ===
   S.ms: [{d 날, k 문제 열쇠(긴 문제는 번호.부분.줄), u 단원, c 종류}]. 종류는 miss60.js의 K. 하루에 같은 것은 한 번만, 60일이 지나면 지운다 */
const msPut = (k, u, c) => { if (!BY[u] || !MISS60.N[c]) return; const d = day(), lo = day(-60); S.ms = (S.ms || []).filter(x => x.d > lo && !(x.d === d && x.k === k && x.c === c)).concat({ d, k, u, c }).sort((a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : 0).slice(-400); };
const msQ = (q, got) => {
  if (q.parts) { const w = q.parts.map((p, i) => [p, q.pr[i]]).filter(([, a]) => a && !a.right); if (!w.length) return msPut(q.key, q.u, 'idk'); for (const [p, a] of w) msPut(q.key, q.u, MISS60.num(numA61(a.got), p.a, p.tol)); return; }
  if (got == null) return msPut(q.key, q.u, 'idk');
  msPut(q.key, q.u, q.num ? MISS60.num(numA61(got), q.a, q.tol) : MISS60.pick(q.key, BY[q.u].s, q.q, q.opts[got]?.t, q.opts.find(o => o.r)?.t));
};
// 긴 문제 한 부분(k)에서 놓친 줄 l. 두 줄 넘게 있는데 하나도 못 썼으면 계산 실수가 아니라 시작을 못 한 것 하나로 센다
const msPart = (s, k, p, l) => l.length > 1 && l.length === p.c.length ? [[k + '.0', p.u, 'idk']] : l.filter(j => p.c[j]).map(j => [k + '.' + j, p.u, MISS60.row(s, p.c[j][1], p.c[j][2])]);
const msSay = (g, w) => g == null || g === '' || typeof w.a !== 'number' ? '' : (t => t ? `<b>${t}</b> ` : '')(MISS60.SAY[MISS60.num(numA61(g), w.a, w.tol)]);
// 최근 30일. 스스로 고른 이유가 있으면 그것을 먼저 믿고, 이 기능이 생기기 전에 놓친 채점 줄도 넣는다
const msAll = () => {
  const lo = day(-30), R = (S.ms || []).filter(x => x.d > lo && ACTU.has(x.u) && MISS60.N[x.c]).map(x => ({ ...x })), has = new Set((S.ms || []).map(x => x.k.split('.').slice(0, 2).join('.')));
  for (const w of whys()) { const c = { en: 'en', read: 'read', idea: 'fact' }[w.c], L = R.filter(x => x.k === w.k && x.d === w.d); if (!L.length) R.push({ d: w.d, k: w.k, u: w.k.split(':')[0], c: c || 'calc' }); else if (c) { L[0].c = c; for (const x of L.slice(1)) R.splice(R.indexOf(x), 1); } }
  for (const k in S.hl) { const p = hpart(k); if (p && ACTU.has(p.u) && !has.has(k)) for (const [kk, u, c] of msPart(BY[p.u].s, k, p, S.hl[k].l)) R.push({ d: '', k: kk, u, c }); }
  return R;
};
const msBy = L => MISS60.K.map(x => [x, L.filter(y => y.c === x[0])]).filter(x => x[1].length).sort((a, b) => b[1].length - a[1].length);
const msTop = (L, n) => { const o = {}; for (const x of L) o[x.u] = (o[x.u] || 0) + 1; return Object.keys(o).sort((a, b) => o[b] - o[a]).slice(0, n); };
const MSK = { graph: /:g:(gq_|gr[A-Z])/, check: /:g:(lw_|ck_)/, apply: /:g:(ca_|ev[A-Z])/, order: /:g:chN/, fact: /:g:s[TFPR]/ };
let msF = ['', null]; const msFav = () => { const n = S.ms || [], id = n.length + '|' + (n[n.length - 1]?.k || ''); if (msF[0] !== id) { const t = msBy(n.filter(x => x.d > day(-30)))[0]; msF = [id, t && t[1].length >= 4 && MSK[t[0][0]] || null]; } return msF[1]; };
const msSum = o => { const L = Object.entries(o).filter(([c]) => MISS60.N[c]).sort((a, b) => b[1] - a[1]); return L.length ? `<div class="sec"><h2>이번에 놓친 것</h2><p>${L.slice(0, 5).map(([c, n]) => `<b>${MISS60.N[c][1]}</b> ${n}번`).join(' · ')}</p><p>${MISS60.N[L[0][0]][2]}</p><p class="sm mu">복습 탭의 ‘자꾸 놓치는 것’에 모여요.</p></div>` : ''; };
const msLong = (us, s) => HQK().filter(id => hun(HQ[id]).some(u => us.includes(u)) && hready(HQ[id]) && (!s || s === 'all' || HQ[id].s === s)).sort((a, b) => (S.hq[a]?.n || 0) - (S.hq[b]?.n || 0))[0];
let msS = 'all';
function msGo(v) { // 놓친 종류만 모아 여섯 문제. 바로 답을 보여 주고, 오늘 복습 몫에는 넣지 않는다
  const [c, s] = v.split('|'), L = msAll().filter(x => x.c === c && (s === 'all' || BY[x.u].s === s)), us = msTop(L, 8);
  for (const u of mix(studied().filter(u => s === 'all' ? !us.length || us.some(k => BY[k].s === u.s) : u.s === s))) if (us.length < 6 && !us.includes(u.id)) us.push(u.id);
  const ks = L => L.flatMap(u => keysOf(BY[u]).concat(BY[u].q.map((_, i) => u + ':' + i))), uq = a => [...new Set(a)], all = ks(us), calc = /^(sign|unit|round|half|inv|calc|setup|cond|idk)$/.test(c);
  const ft = MSK[c] ? k => MSK[c].test(k) : calc ? k => k.includes(':g:') && !Object.values(MSK).some(r => r.test(k)) : c === 'read' ? k => !k.includes(':g:') && MISS60.pick(k, '', BY[k.split(':')[0]].q[+k.split(':')[1]][0]) === 'read' : () => false;
  const mine = mix(uq(L.map(x => x.k).filter(k => k.includes(':') && !k.endsWith(':p')))).slice(0, 2); let fit = all.filter(ft); if (fit.length < 9) fit = fit.concat(mix(ks(studied().filter(u => (s === 'all' || u.s === s) && !us.includes(u.id)).map(u => u.id)).filter(ft))); // 놓친 단원에 모자라면 배운 다른 단원에서
  let qs = pick41(uq(mine.concat(mix(fit.slice(0, 40)))), calc ? 14 : 6); if (calc) qs = qs.filter(q => q.num || q.parts).concat(qs.filter(q => !q.num && !q.parts)).slice(0, 6);
  if (qs.length < 6) { const h = new Set(qs.map(q => q.key)); qs = qs.concat(pick41(mix(uq(all)).filter(k => !h.has(k)), 6 - qs.length)); }
  if (!qs.length) return window.toast?.('단원을 하나 배우고 나면 연습할 수 있어요.');
  ses = { k: 'review', ms: v, idx: -1, qs: mix(qs), i: 0, n: 0, step: 'quiz', t0: Date.now(), tl: {}, res: { card: [0, 0], wrong: [0, 0], core: [0, 0], unit: [] }, lim: 10 };
  render(); scrollTo(0, 0);
}
const msNm = k => { try { if (k.endsWith(':p')) return '기출문제'; if (k.includes(':')) return wrNm(k); const [id, a, b] = k.split('.'); if (HQ[id]) return `<span lang="ko">${esc(hTag(HQ[id].t)[1])}${HQ[id].p[+a]?.c[+b] ? ' · ' + HQ[id].p[+a].c[+b][1] : ''}</span>`; return WR[id] ? '모의고사 쓰기' : '모의고사 자료 해석'; } catch (e) { return ''; } };
function missView() {
  const A = msAll(), W = whys().length, E = window.ENG_MOD?.miss60?.() || [], sb = [...new Set(A.map(x => BY[x.u].s))]; if (msS !== 'all' && !sb.includes(msS)) msS = 'all';
  const L = A.filter(x => msS === 'all' || BY[x.u].s === msS), by = msBy(L), n = L.length, mx = by[0]?.[1].length || 1;
  const wk = (c, a, b) => L.filter(x => x.c === c && x.d && x.d > day(-b) && x.d <= day(-a)).length;
  const one = ([[c, t, tip, pr], l], i) => { const us = msTop(l, 3), ex = [...new Set(l.slice().sort((a, b) => a.d < b.d ? 1 : -1).map(x => msNm(x.k)).filter(Boolean))].slice(0, 4), lg = pr ? '' : msLong(us, msS), now = wk(c, 0, 7), was = wk(c, 7, 14);
    return `<div class="sum gap" style="gap:10px"><h3>${i + 1}. ${t}</h3><p>${tip}</p><p class="sm mu">많이 나온 단원: ${us.map(u => `<span class="nm ${BY[u].s}">${BY[u].t}</span>`).join(', ')}${now || was ? ` · 이번 주 ${now}번, 지난주 ${was}번` : ''}</p>${ex.length ? `<details><summary class="sm">어디에서 놓쳤는지 보기</summary><ul>${ex.map(x => `<li lang="en">${x}</li>`).join('')}</ul></details>` : ''}<div class="row">${pr ? `<button class="b" data-a="ms60go" data-v="${c}|${msS}">${pr} 문제 6개 풀기</button>` : lg ? `<button class="b" data-a="hopen" data-v="${lg}">긴 문제로 연습하기</button>` : ''}<button class="b s" data-a="unit" data-v="${us[0]}">${BY[us[0]].t} 다시 보기</button></div></div>`; };
  return `<div class="gap" id="miss60"><h2>자꾸 놓치는 것</h2>${n || E.length ? '' : '<p class="mu">단원 문제, 긴 문제, 모의고사에서 틀리면 무엇을 놓쳤는지 저절로 모아요. 아직 모인 것이 없어요.</p>'}${n ? `<p class="mu">최근 30일 동안 틀린 문제와 못 받은 점수 ${n}개를 저절로 나눴어요.</p>${sb.length > 1 ? `<div class="row" role="group" aria-label="과목">${[['all', '전체']].concat(SK.filter(k => sb.includes(k)).concat(sb.filter(k => !SK.includes(k))).map(k => [k, nmW(k)])).map(([k, t]) => `<button class="chip" data-a="ms60s" data-v="${k}" aria-pressed="${msS === k}">${t}</button>`).join('')}</div>` : ''}<div>${by.slice(0, 7).map(([[, t], l]) => `<div class="tr" style="--c:var(--ink);padding:5px 0;grid-template-columns:9.5em minmax(0,1fr) auto"><span class="sm">${t}</span><span class="tk"><i style="width:${l.length / mx * 100}%"></i></span><span class="sm">${l.length}번</span></div>`).join('')}</div>${n < 5 ? '<p class="sm mu">조금 더 모이면 무엇부터 고치면 좋은지 알려 줄게요.</p>' : by.slice(0, 3).filter(([, l], i) => !i || l.length > 1).map(one).join('')}` : ''}${E.length ? `<div class="sum gap" style="gap:10px"><h3>영어에서 놓치는 것</h3><p class="sm mu">지금 영어 오답 노트에 있는 문제예요.</p>${E.map(([t, k, tip]) => `<div><p><span style="font-weight:600">${esc(t)} ${k}개</span></p>${tip ? `<p class="sm mu">${esc(tip)}</p>` : ''}</div>`).join('')}<div><button class="b s" data-a="go" data-v="eng">영어 탭으로</button></div></div>` : ''}${W ? `<details><summary class="sm">내가 고른 틀린 이유 ${W}번 보기</summary><div style="padding-top:10px">${whyView().replace('<h2>', '<h3>').replace('</h2>', '</h3>')}</div></details>` : ''}</div>`;
}
const msNote = () => { const L = msAll().filter(x => x.d > day(-14)), t = msBy(L)[0]; if (!t || t[1].length < 5) return ''; const [[c, nm, , pr], l] = t; return `<div class="start gap" id="ms60n" style="gap:8px"><p>요즘 자주 놓치는 것: <b>${nm}</b> <span class="sm mu">2주 동안 ${l.length}번</span></p><div class="row">${pr ? `<button class="b" data-a="ms60go" data-v="${c}|all">${pr} 문제 6개로 고치기</button>` : ''}<button class="b s" data-a="go" data-v="review">복습 탭에서 보기</button></div></div>`; };

/* 복습 화면 조각 */
const bar1 = (t, r) => `<div class="top"><div class="w"><button class="b s" data-a="quit">그만하기</button>${r || '<span class="clock" id="clock" aria-label="남은 시간"></span>'}</div></div>`;
const prog = () => `<p class="sm mu">${ses.i + 1} / ${ses.qs.length}</p>`;
function cardView(q) {
  const f = card(q.key); if (!f) { setTimeout(step1); return ''; }
  const c = S.cards[q.key] || ['', 0, 0], nx = [q.again ? '한 번 더' : '내일', (n => n === 1 ? '내일' : n + '일 뒤')(Math.max(1, Math.round(STEP[c[1]] / 2))), STEP[Math.min(c[1] + 1, 5)] + '일 뒤'];
  if (q.key[0] === 'v' && !q.again) { const x = { us: [BY[f.u]], en: BY[f.u].terms[+q.key.split(':')[2]][0], ko: BY[f.u].terms[+q.key.split(':')[2]][1] }; [0, 1, 2].forEach(v => { nx[v] = fcWhen(x, v); }); }
  return bar1() + `<section class="w"><div class="study ${BY[f.u].s}"><div class="row" style="justify-content:space-between"><p class="sm mu"><span class="nm">${f.kind}</span> · ${BY[f.u].t}${q.again ? ' · 다시' : ''}</p>${prog()}</div><div class="flip">${f.front}${ses.open ? `<hr>${f.back}` : ''}</div>${ses.open ? `<p class="mu sm">얼마나 잘 떠올랐나요?</p><div class="rates">${[[2, '알고 있음', 'k'], [1, '애매함', 'm'], [0, '잘 모르겠음', 'x']].map(([i, t, k]) => `<button class="b f${k}" data-a="rate" data-v="${i}"${i === 2 ? ' id="nx"' : ''}>${t}<small>${q.again && i ? '계속' : nx[i]}</small></button>`).join('')}</div>${rpB('cd|' + q.key)}` : `<p class="mu">${f.ask}</p><div><button class="b p" data-a="flip" id="nx">답 보기</button></div>`}</div></section>`;
}
function recallView(q) {
  const u = BY[q.u], L = LESSONS[u.id];
  return bar1() + `<section class="w"><div class="study ${u.s}"><div class="row" style="justify-content:space-between"><p class="sm mu"><span class="nm">단원 떠올리기</span> · ${nmW(u.s)}</p>${prog()}</div><h1>${u.t}</h1>${ses.open ? `<div class="sum sec"><h2>핵심 확인</h2>${u.body.map(b => `<p>${b}</p>`).join('')}</div><div class="mis sec"><h2>자주 하는 실수</h2><ul>${L.miss.map(x => `<li>${x}</li>`).join('')}</ul></div><p>빠뜨린 게 있으면 지금 종이에 다른 색으로 덧붙이세요. 이어서 핵심 질문과 문제로 확인해요.</p><div class="row"><button class="b p" data-a="next" id="nx">질문으로 확인하기</button></div>` : `<p>설명을 보지 말고, 아래 질문에 답하듯 종이에 적거나 소리 내어 말해 보세요. 잘 안 떠올라도 괜찮아요. 떠올리려고 애쓰는 게 복습이에요.</p><ol class="rc">${L.secs.map(([t]) => `<li>${t}</li>`).join('')}</ol><div><button class="b p" data-a="flip" id="nx">다 떠올렸어요, 확인하기</button></div>`}</div></section>`;
}
function reviewEnd() {
  const R = ses.res, T = { up: '기억하고 있어요', down: '내일 다시 볼게요', again: '두 번 연속 막혀서 다시 배우는 단원으로 돌렸어요', keep: '' }, left = total(todo()), over = dueU().length + dueC().length + due().length + dueQ().length - newC(0), t1 = Object.keys(S.cards).filter(k => S.cards[k][0] === day(1)).length + UNITS.filter(u => okd(u) && S.units[u.id].rd === day(1)).length + Object.values(S.wrong).filter(w => w.due === day(1)).length + Object.values(S.cq).filter(w => w.due === day(1)).length, nx = S.plan.items.findIndex(i => !i.done);
  return `<div class="top"><div class="w"><button class="b s" data-a="quit">닫기</button></div></div><section class="w"><div class="study"><h1>${ses.ms ? '연습 끝' : ses.day ? '되짚기 끝' : ses.cls ? '수업 뒤 복습 끝' : '복습 끝'}</h1><p>${ses.m}분 동안 했어요.</p>${ses.cls && !okd(BY[ses.cls]) ? `<div class="sum gap"><p><b>수업 내용이 생생할 때 단원을 통과해 두세요.</b> 오늘이나 내일 하면 훨씬 쉬워요.</p><div><button class="b p" data-a="unit" data-v="${ses.cls}">‘${BY[ses.cls].t}’ 배우기</button></div></div>` : ''}<div>${R.card[1] ? `<div class="un"><span class="dot full"></span><p>카드 ${R.card[1]}장 중 <b>${R.card[0]}장</b>을 바로 떠올렸어요.</p></div>` : ''}${R.core[1] ? `<div class="un"><span class="dot full"></span><p>핵심 질문 ${R.core[1]}개 중 <b>${R.core[0]}개</b>에 제대로 답했어요.${R.core[0] < R.core[1] ? ' 막힌 질문은 내일 다시 나와요.' : ''}</p></div>` : ''}${R.unit.map(x => `<div class="un ${BY[x.u].s}"><span class="dot ${x.out === 'up' ? 'full' : 'half'}"></span><p><b>${BY[x.u].t}</b> ${x.r}/${x.a}. ${T[x.out]}</p></div>`).join('')}${R.wrong[1] ? `<div class="un"><span class="dot full"></span><p>${ses.cls || ses.ms ? `확인 문제 ${R.wrong[1]}개 중 <b>${R.wrong[0]}개</b>를 맞혔어요.${R.wrong[0] < R.wrong[1] ? ' 틀린 문제는 내일 다시 나와요.' : ''}` : `틀렸던 문제 ${R.wrong[1]}개 중 <b>${R.wrong[0]}개</b>를 이번엔 맞혔어요.`}</p></div>` : ''}</div>${left ? `<p>오늘 몫이 아직 ${left}개 남았어요.</p>` : over ? '<p><b>오늘 몫은 다 했어요.</b> 밀린 것이 조금 있지만 며칠에 나눠 나오니까 여기서 멈춰도 돼요.</p>' : `<p><b>오늘 복습은 다 했어요.</b> 내일은 ${t1}개가 돌아와요.</p>`}<div class="row">${ses.ms ? `<button class="b" data-a="ms60go" data-v="${ses.ms}">한 번 더 (새 문제)</button>` : ''}${!left && view === 'lock' && lk ? resumeReviewTarget() : nx >= 0 ? `<button class="b p" data-a="start" data-v="${nx}">다음: ${itemT(S.plan.items[nx])}</button>` : ''}${!left && over ? '<button class="b" data-a="rev" data-v="more">밀린 것 더 하기</button>' : left && (nx < 0 || S.plan.items[nx].k !== 'review') ? '<button class="b" data-a="rev" data-v="all">남은 복습 하기</button>' : ''}<button class="b" data-a="quit">닫기</button></div></div></section>`;
}
function testEnd() {
  const by = {}; ses.qs.forEach((q, i) => { const b = by[q.u] = by[q.u] || [0, 0]; b[0]++; if (ses.ans[i].right) b[1]++; });
  const p = Math.round(ses.n / ses.qs.length * 100), g = band(p), bad = ses.qs.map((q, i) => [q, ses.ans[i]]).filter(x => !x[1].right);
  return `<div class="top"><div class="w"><button class="b s" data-a="quit">닫기</button></div></div><section class="w"><div class="study"><h1>${ses.lq ? `${ses.lq.length}단원 중 ${ses.lok.length}단원을 넘겼어요` : `${ses.qs.length}문제 중 ${ses.n}개, ${p}%`}</h1>${ses.lq ? `<p>${ses.lok.length === ses.lq.length ? '모두 두 문제씩 맞혔어요. 이번 회독에서 이 단원들은 끝났어요.' : '하나라도 틀린 단원은 이번 회독에서 25분 공부로 다시 나와요.'}${lpFa().length ? ` 확인할 단원이 ${lpFa().length}개 더 있어요.` : ''}</p>` : `<p>NCUK 등급 구간으로는 <b>${g}</b>에 해당하는 비율이에요. 실제 시험에는 에세이와 긴 풀이가 있어서 참고로만 보세요.</p>`}<div class="sec"><h2>단원별 결과</h2>${Object.entries(by).sort((a, b) => a[1][1] / a[1][0] - b[1][1] / b[1][0]).map(([u, [n, r]]) => `<div class="tr ${BY[u].s}" style="grid-template-columns:minmax(0,9em) minmax(0,1fr) auto"><span>${BY[u].t}</span><span class="tk"><i style="width:${r / n * 100}%"></i></span><span class="sm">${r}/${n}</span></div>`).join('')}</div>
  ${bad.length ? `<div class="sec"><h2>틀린 문제</h2>${bad.map(([q, a]) => `<div class="ex ${BY[q.u].s}"><p class="sm nm">${BY[q.u].t}</p><div class="qq" style="font-size:18px" lang="en">${q.q}</div>${q.parts ? partsView(q, 1) : `<p><b>정답: ${q.num ? mA61(q) : q.opts.find(o => o.r).t}</b>${a.got != null ? `<span class="mu"> · 내 답: ${q.num ? esc(a.got) : q.opts[a.got].t}</span>` : ''}</p><p class="mu">${q.how}</p>`}${whyBox(q)}${rpB('q|' + q.key)}</div>`).join('')}<p>틀린 문제는 내일부터 복습에 다시 나와요.</p></div>` : '<p>전부 맞혔어요.</p>'}<div><button class="b p" data-a="quit">닫기</button></div></div></section>`;
}
// 여러 단계 문제. 연습 중에는 한 단계씩 바로 확인하고, 점검에서는 끝난 뒤에 보여 준다
const piH = q => { const w = q.parts ? q.parts[q.pr.length] : q, x = w && /([a-z])π/.exec(w.q.replace(/<[^>]+>/g, '')); return x && w.q.replace(/<[^>]+>/g, '').includes('Find ' + x[1]) ? ' π는 빼고 그 앞의 수만 쓰세요.' : ''; }; // 답이 kπ 꼴일 때
const partsView = (q, end, quiet) => q.parts.slice(0, end ? q.parts.length : q.pr.length + 1).map((w, i) => { const a = q.pr[i], L = `<p lang="en"><b>(${'abcd'[i]})</b> ${w.q}</p>`;
  return `<div class="pt">${L}${end || a && !quiet ? `<div class="ans ${a && a.right ? 'r' : 'x'}"><p><b>${a && a.right ? '맞았어요.' : `정답은 ${mA61(w)}`}</b>${a && !a.right ? ` (내 답 ${esc(a.got)})` : ''}</p><p>${a && !a.right ? msSay(a.got, w) : ''}${w.how}</p></div>` : a ? `<p class="mu">내 답: ${esc(a.got)}</p>` : ses.ko || !BY[q.u].sem ? `<p class="mu">${w.ko}</p>` : ''}</div>`; }).join('');
/* ---------- 오답 목록 ---------- */
// 틀린 문제를 보고, 하나씩 또는 한꺼번에 지운다. 방금 지운 것은 화면을 떠나기 전까지 되돌릴 수 있다
let wrO = 0, wrA = 0, wrU = null;
const wrNm = k => { const [u, t, g] = k.split(':'); return t === 'e' ? EASY[u]?.q[+g]?.[0] || '' : t === 'g' ? (/^(gr[EB]|gq_)/.test(g) ? '그래프 읽기 문제' : /^s[TFPR](?=[a-z]+\d+$)/.test(g) ? '문장 판단 문제' : /^ck_/.test(g) ? '세 학생의 답 검산하기 문제' : /^ca_/.test(g) ? '상황 보고 고르기 문제' : /^chN/.test(g) ? '순서 맞추기 문제' : /^ev[A-Z]/.test(g) ? '사건 보고 판단하기 문제' : GEN[g]().parts ? '여러 단계 문제' : GEN[g]().opts ? '틀린 줄 찾기 문제' : '숫자가 바뀌는 계산 문제') : BY[u].q[+t]?.[0] || ''; };
const wrAns = k => { const [u, t, g] = k.split(':'), q = t === 'e' ? EASY[u]?.q[+g] : t === 'g' ? null : BY[u].q[+t]; return q && Array.isArray(q[2]) ? `<details><summary class="sm">정답 보기</summary><p><b lang="en">${q[2][0].replace(/([^\s>])(<(?:span|small|i)[^>]*>)(?=[가-힣])/, '$1 $2')}</b></p><p class="mu">${q[3] || ''}</p></details>` : t === 'g' ? '<p class="sm mu">숫자가 바뀌는 문제라 복습할 때 새로 나와요.</p>' : ''; };
const odBox = ks => `<details id="wrb" tabindex="-1"${wrO ? ' open' : ''}><summary><b>오답 목록 (${ks.length})</b></summary><div class="gap" style="padding-top:12px">${ks.length ? '<p class="mu sm">틀린 문제는 1일, 3일, 7일, 14일 뒤에 다시 나와요. 끝까지 맞히면 여기서 저절로 사라져요.</p>' : '<p class="mu">지금은 틀린 문제가 없어요.</p>'}
  ${wrU ? `<div class="row" role="status"><span>${Object.keys(wrU).length}개를 지웠어요.</span><button class="b s" data-a="wrun">되돌리기</button></div>` : ''}
  ${!ks.length ? '' : wrA ? `<div class="mis gap" id="wra" role="alertdialog" aria-label="오답 지우기 확인" tabindex="-1"><p>오답 ${ks.length}개를 모두 지울까요? 이 문제들은 틀렸던 문제 복습에 더 나오지 않아요. 통과한 단원과 정답률은 그대로예요.</p><div class="row"><button class="b p" data-a="wrall">모두 지우기</button><button class="b" data-a="wrask" data-v="0">취소</button></div></div>` : '<div><button class="b s" data-a="wrask" data-v="1">모두 지우기</button></div>'}
  <div>${ks.map(k => { const u = BY[k.split(':')[0]], w = S.wrong[k]; return `<div class="un ${u.s}"><span class="dot ${w.step ? 'half' : ''}"></span><div><p lang="en">${wrNm(k)}</p><p class="sm mu"><span class="nm">${nmW(u.s)}</span> · ${u.t} · ${+w.n}번 틀림 · 다음 복습 ${whenT(w.due)}</p>${wrAns(k)}</div><button class="b s" data-a="wrx" data-v="${esc(k)}" aria-label="이 오답 지우기">지우기</button></div>`; }).join('')}</div></div></details>`;
const wrDel = L => { wrU = {}; for (const k of L) { wrU[k] = S.wrong[k]; delete S.wrong[k]; } wrO = 1; wrA = 0; save(); render(); document.getElementById('wrb')?.focus({ preventScroll: true }); };
const svSt = () => sv.st === 'cloud' ? `<b>온라인에 저장되고 있어요.</b>${FBK ? ' 같은 구글 계정으로 로그인하면 다른 기기에서도 이어져요.' : ''}` : sv.st === 'wait' ? '<b>이 기기에는 저장했어요.</b> 온라인에는 연결되는 대로 저절로 저장할게요.' : WEB ? '<b>이 기기에 저절로 저장돼요.</b> 브라우저 기록을 지우거나 휴대폰을 바꾸면 사라져요.' : '<b>이 기기의 브라우저에만 저장돼요.</b> 브라우저를 닫으면 사라질 수도 있어요. 기록을 남기려면 <a href="https://alexhongdev.github.io/ien-mate/" target="_blank" rel="noopener">새 주소</a>에서 공부하세요.';
const bakBox = () => { const L = BAK.map((x, i) => [x, i]).filter(([x]) => x.n > 0).reverse(), mLeft = FB.filter(u => !okd(u)).length; return `<details${bakO ? ' open' : ''} id="bkd"><summary>이전 기록 되살리기${L.length ? ` (${L.length})` : ''}</summary><div class="gap" style="gap:8px;padding-top:8px">${L.length ? `<p class="sm mu">${fbMe() ? '매일 자동으로 백업되고, 같은 구글 계정으로 로그인한 컴퓨터·패드·폰에 똑같이 동기화돼요.' : '매일 이 기기에 자동으로 백업돼요. 구글 로그인을 하면 다른 기기에도 똑같이 동기화돼요.'} 되살리면 지금 기록에 더해지고, 지금 것은 안 없어져요.</p><div class="row" style="padding-bottom:4px"><button type="button" class="b s" data-a="bknow">지금 백업 만들기</button></div>${L.map(([x, i]) => { let o; try { o = JSON.parse(x.s); } catch (e) { return ''; } if (!o || typeof o !== 'object') return ''; const dev = !!(o._devDemo || (o.pp || []).some(p => p && /^devpp-/.test(p.id))), bn = Object.keys(o.units || {}).filter(id => o.units[id]?.ok && BY[id] && !BY[id].sem).length; return `<div class="un re" style="grid-template-columns:minmax(0,1fr) auto"><div><h3>${new Date(x.at).toLocaleString('ko-KR', { month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' })}${dev ? ' <span class="tag">DEV 예시 포함</span>' : ''}</h3><p class="sm mu">${x.w} · 통과한 단원 ${Object.values(o.units || {}).filter(u => u && u.ok).length}개${bn ? ` (기초 ${bn}개)` : ''}, 푼 문제 ${Object.keys(o.seen || {}).length}개</p></div><div class="row" style="gap:6px">${bn ? `<button type="button" class="b s" data-a="bkbase" data-v="${i}">기초만 되살리기</button>` : ''}${dev ? '' : `<button type="button" class="b s" data-a="bkup" data-v="${i}">되살리기</button>`}</div></div>`; }).join('')}` : `<p class="sm mu">${fbMe() ? '아직 저장된 자동 백업이 없어요. 공부를 시작하거나 아래 버튼을 누르면 구글 계정으로 모든 기기에 자동 동기화돼요.' : '이 기기에는 아직 자동 백업이 없어요. 아래 버튼으로 지금 바로 백업을 만들 수 있어요.'}</p><div class="row"><button type="button" class="b s" data-a="bknow">지금 백업 만들기</button></div>`}${mLeft ? `<div class="row" style="padding-top:4px"><button type="button" class="b s" data-a="bkmathbase">수학 기초 ${FB.length}단원 완료로 복구</button></div>` : ''}</div></details>${bakM ? `<p class="sm" role="status">${bakM}</p>` : ''}`; };
let bakO = 0, bakM = '';
const svBox = () => `<div class="sec gap" id="svbox" style="max-width:640px"><h2>기록 저장</h2><p id="svs">${svSt()}</p>${fbBox()}${bakBox()}</div>`;
// WEB: 클로드 밖의 자기 주소에서 열었을 때. 기록이 브라우저를 닫아도 남는다. 사파리는 오래 안 열면 지울 수 있어 IOS에게는 홈 화면에 추가하라고 한다
const WEB = !window.claude, IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || /Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1, HOME = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
// 초기화. 무엇을 지울지 고르면 한 번 더 확인한다
const resetBox = only => {
  const all = ask === 'all', n = `통과한 단원 ${UNITS.filter(okd).length}개, 복습 카드 ${Object.keys(S.cards).length}장, 틀린 문제 ${Object.keys(S.wrong).length}개, 쓴 글 ${Object.values(txt).filter(wrAny).length}개, 기출 기록 ${S.pp.length}부, ${window.ENG_MOD?.resetInfo ? window.ENG_MOD.resetInfo() + ', ' : ''}과제 일정, 공부 시간 기록`;
  return `<div class="sec gap" id="rb" tabindex="-1" style="max-width:640px;outline-offset:6px"><h2>${only ? '처음부터 다시 시작' : '초기화'}</h2>${ask ? `<div class="mis gap" id="ask" role="alertdialog" aria-label="초기화 확인" tabindex="-1"><h3>${all ? '정말 완전히 초기화할까요?' : '공부 기록만 지울까요?'}</h3><p>${n}이 지워져요. ${all ? '<b>성적과 목표, 과목 비율, 학과, 시험 날짜도 모두 지우고</b> 목표 등급을 정하는 첫 화면으로 돌아가요.' + (ntOn() ? ' 이 기기의 알림도 꺼지고 알릴 시각도 처음으로 돌아가요.' : '') : '성적과 목표, 설정, 직접 저장한 영어 단어는 그대로 남아요.' + (ntOn() ? ' 알림도 정한 시각에 계속 와요.' : '')} 지운 기록은 되돌릴 수 없어요.</p><div class="row"><button type="button" class="b p" data-a="reset" data-v="${all ? 'all' : 'log'}">${all ? '모두 지우고 처음으로' : '공부 기록만 지우기'}</button><button type="button" class="b" data-a="ask" data-v="0">취소</button></div></div>`
    : `<p class="mu">${only ? '' : '공부 기록만 지우거나, '}모두 지우고 목표 등급을 정하는 첫 화면부터 다시 할 수 있어요.</p><div class="row">${only ? '' : '<button type="button" class="b" data-a="ask" data-v="log">공부 기록만 지우기</button>'}<button type="button" class="b" data-a="ask" data-v="all">완전 초기화</button></div>`}</div>`;
};
const m1 = a => String(Math.round(a * 1000) / 1000).replace('-', '−');
// IEN_SAFE61_V1: 정답을 보여 줄 때. 반올림한 값을 그대로 써도 맞게 채점되는 자리까지 적는다
const mA61 = p => { const a = p.a, t = (p.tol || .011) * .999; if (!Number.isFinite(a) || Math.abs(Math.round(a * 1000) / 1000 - a) <= t) return m1(a); for (let d = 4; d < 11; d++) if (Math.abs(+a.toFixed(d) - a) <= t) return String(+a.toFixed(d)).includes('e') ? a.toFixed(d).replace('-', '−') : String(+a.toFixed(d)).replace('-', '−'); return m1(a); };
const itemT = i => i.u ? BY[i.u].t + (!i.done && low(BY[i.u]) ? ' <span class="tag">쉬운 단계</span>' : '') : i.k === 'work' ? esc(wW(i.w).t) : i.k === 'test' ? '이번 주 모의시험' : '복습';

/* ---------- 단어장 ---------- */
const inSub = (u, k) => k === 'all' || (k === 'base' ? u.s === MS && u.sem === 0 : BKS[k] ? u.s === BKS[k] && u.sem === 0 : u.s === k && u.sem !== 0);
const wU = w => [].concat(w.u || []), wX = (en, ko) => en.toLowerCase() + '|' + ko; // 고른 단원들(비면 전체), 단어의 이름표.
function wordList(w) { // 같은 용어가 여러 단원에 나오면 하나로 합친다
  const by = new Map(), q = w.q.trim().toLowerCase(), us = wU(w);
  for (const u of UNITS) {
    if (!inSub(u, w.s) || us.length && !us.includes(u.id)) continue;
    for (const [en, ko] of u.terms) { const k = wX(en, ko), x = by.get(k); if (x) x.us.push(u); else by.set(k, { en, ko, us: [u] }); }
  }
  const a = [...by.values()].filter(x => !q || (x.en + ' ' + x.ko).toLowerCase().includes(q));
  return w.o === 'abc' ? a.sort((x, y) => x.en.localeCompare(y.en, 'en', { sensitivity: 'base' })) : a;
}
// 아는 정도: k 알고 있음(2단계부터), m 애매함(1), x 잘 모르겠음(0), n 아직 안 봄. 복습 카드의 단계에서 바로 읽는다
const wSt = x => { const b = wBox(x); return b >= 2 ? 'k' : b === 1 ? 'm' : b === 0 ? 'x' : 'n'; }, WT = { k: '알고 있음', m: '애매함', x: '잘 모르겠음', n: '아직 안 봄' }, wF = [['', '전체'], ...Object.entries(WT)];
const wNote = x => { const b = wBox(x); if (b < 0) return ''; const c = wKeys(x).map(k => S.cards[k]).filter(y => y && !unseen(y)).sort((p, q) => q[1] - p[1])[0]; return `<span class="sm mu wn"><span class="mem" role="img" aria-label="기억 단계 ${b + 1} / 6">${STEP.map((_, i) => `<i class="${i <= b ? 'on' : ''}"></i>`).join('')}</span> <b class="w${wSt(x)}">${WT[wSt(x)]}</b> · 다음 복습 ${whenT(c[0])}</span>`; };
let wxA = 0, wxSaid = '', wxB = null; // 모두 되돌릴지 물어보는 중인지, 방금 한 일, 취소할 때 쓸 앞의 기록
function wordsHtml() {
  const A = wordList(wd), favs = S.wfav || {};
  const isFav = x => !!favs[x.en];
  const a = wd.f === 'fav' ? A.filter(isFav) : A;
  const row = x => `<li class="${x.us[0].s}"><div class="row" style="justify-content:space-between;align-items:flex-start;gap:8px"><button class="wr${wd.h ? ' h' + wd.h : ''}" data-a="${wd.h ? 'peek' : 'wopen'}" data-v="${esc(x.en)}" aria-expanded="false" style="cursor:pointer;flex:1"><span class="we" lang="en">${x.en}</span><span class="wk">${x.ko}</span></button><button type="button" class="chip" data-a="wfav" data-v="${esc(x.en)}" aria-pressed="${isFav(x)}" aria-label="${esc(x.en)} 즐겨찾기">${isFav(x) ? '★' : '☆'}</button></div>${wNote(x)}${!wd.h && whyX(x) ? `<p class="sm mu wy">${whyX(x)}</p>` : ''}${wd.o === 'abc' ? `<span class="sm mu ${x.us[0].s}"><span class="nm">${nmW(x.us[0].s)}</span> ${x.us[0].t}</span>` : ''}</li>`;
  const favCnt = A.filter(isFav).length;
  const F = `<div class="row" role="group" aria-label="즐겨찾기 필터" style="margin-bottom:14px"><button class="chip" data-a="wf" data-v="" aria-pressed="${wd.f !== 'fav'}">전체 ${A.length}</button><button class="chip" data-a="wf" data-v="fav" aria-pressed="${wd.f === 'fav'}">★ 즐겨찾기 ${favCnt}</button></div>`;
  if (!A.length) return '<p>찾는 용어가 없어요. 철자를 줄이거나 단원과 과목을 바꿔 보세요.</p>';
  if (!a.length) return F + '<p>아직 ★ 즐겨찾기한 용어가 없어요. 자주 찾는 용어 옆의 ☆ 버튼을 눌러 모아 보세요.</p>';
  if (wd.o === 'abc') return F + `<ul class="wl">${a.map(row).join('')}</ul>`;
  const G = new Map(); a.forEach(x => { const u = x.us[0], k = u.id; if (!G.has(k)) G.set(k, { u, L: [] }); G.get(k).L.push(x); });
  return F + [...G.values()].map(({ u, L }) => `<div class="wg ${u.s}"><h3><span class="nm">${nmW(u.s)}</span> ${u.t}</h3><ul class="wl">${L.map(row).join('')}</ul></div>`).join('');
}

/* ---------- 직접 써 보기 ----------
   카드에서 애매하거나 모른다고 한 단어만 다섯 개씩.
   보기 → 뜻 고르기 → 영어 고르기 → 직접 쓰기. 틀리면 세 문제 뒤에 다시 나온다. 끝내면 복습 카드로 넘어간다 */
const wKeys = x => x.us.map(u => 'v:' + u.id + ':' + u.terms.findIndex(t => t[0].toLowerCase() === x.en.toLowerCase() && t[1] === x.ko));
const wBox = x => { const c = wKeys(x).map(k => S.cards[k]).filter(Boolean); return !c.length || c.every(unseen) ? -1 : Math.max(...c.filter(y => !unseen(y)).map(y => y[1])); };
// 둘을 묶은 용어는 앞의 것을 쓰게 한다. unlimited / limited liability처럼 뜻의 개수가 다르면 뜻은 그대로 둔다
const wOne = x => { const e = x.en.replace(/\s*\([^)]*\)/g, '').replace(/[μσ]/g, '').trim().split(' / '), k = x.ko.split(' / '); return { en: e[0].trim(), ko: k.length === e.length ? k[0] : x.ko, all: e.concat(e.join(' / ')) }; };
const wEx = (() => { let L; return en => { L = L || ESSAYS.filter(x => x.kind === 'e').flatMap(x => x.A.concat(x.B)).sort((p, q) => p[0].length - q[0].length).concat(Object.values(BANK).flat().map(x => [x[0].replace(/<[^>]+>/g, ''), '']).sort((p, q) => p[0].length - q[0].length)); const r = new RegExp('(^|[^a-z-])(' + en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(s?)(?![a-z-])', 'i'), s = L.find(p => r.test(p[0])); return s && [esc(s[0]).replace(r, '$1<b>$2$3</b>'), s[1]]; }; })();
const wParts = en => PARTS.filter(p => p[2].test(en));
/* ---------- 발음 ----------
   용어마다 미리 녹음한 영국식 발음(say/열쇠.mp3)을 튼다. 파일이 없거나 인터넷이 끊기면 기기에 있는 목소리로 읽는다. A / B로 묶은 용어는 둘 다 읽는다 */
const canTTS = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window, canSay = canTTS || WEB;
const sayF = en => { let x = 2166136261; for (let i = 0; i < en.length; i++) x = Math.imul(x ^ en.charCodeAt(i), 16777619) >>> 0; return 'say/' + x.toString(36) + '.mp3'; };
const sayT = en => en.replace(/<sup>([^<]*)<\/sup>/g, ' to the $1').replace(/<[^>]+>/g, '').replace(/\s+\([^)]*\)/g, '').replace(/\((\w)\)/g, ' of $1').replace(/₁₀/, ' ten').replace(/²/g, ' squared').replace(/[ⁿˣ]/g, c => c === 'ⁿ' ? ' to the n' : ' to the x').replace(/π/g, ' pi').replace(/θ/g, ' theta').replace(/[μσ]/g, '').replace(/=/g, ' equals ').replace(/\+/g, ' plus ').replace(/–/g, ' ').replace(/ ?\/ ?/g, ', ').replace(/\s+/g, ' ').trim();
// 기기 목소리 가운데 가장 자연스러운 것. 영국식이 먼저고, 장난스러운 목소리와 기계음은 피한다
const sayV = () => { let b = null, m = -1; for (const v of speechSynthesis.getVoices()) { const l = v.lang.replace('_', '-'), n = v.name; if (!/^en/i.test(l) || /Eddy|Flo\b|Grandm|Grandp|Reed|Rocko|Sandy|Shelley|Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Good News|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Fred|Junior|Kathy|Ralph|eSpeak/i.test(n)) continue; const p = (/^en-GB/i.test(l) ? 4 : /^en-(US|AU|IE)/i.test(l) ? 1 : 0) + (/natural|neural|premium|프리미엄/i.test(n) ? 6 : /enhanced|고품질|향상/i.test(n) ? 5 : /Google|Siri|Online/i.test(n) ? 3 : /Daniel|Kate|Serena|Martha|Samantha/.test(n) ? 2 : 0); if (p > m) { m = p; b = v; } } return b; };
const sayD = en => { if (!canTTS) return; try { const u = new SpeechSynthesisUtterance(sayT(en)), v = sayV(); if (v) u.voice = v; u.lang = v ? v.lang : 'en-GB'; u.rate = .9; speechSynthesis.speak(u); } catch (e) {} };
let sayA = null, sayN = 0; if (canTTS) try { speechSynthesis.getVoices(); } catch (e) {} // 처음 부르면 목록이 비어 있는 기기가 있어 미리 부른다
const sayGo = en => { // 새로 누르면 앞 소리는 멈춘다
  const n = ++sayN; try { if (canTTS) speechSynthesis.cancel(); } catch (e) {} if (!WEB || en.length > 55 || /[.?!]\s*$/.test(sayT(en))) return sayD(en);
  let f = 0; const no = e => { if (f || n !== sayN || e?.name === 'AbortError') return; f = 1; clearTimeout(t); sayA.pause(); sayD(en); }, a = sayA = sayA || new Audio(), t = setTimeout(no, 4000);
  a.pause(); a.onerror = no; a.onplaying = () => clearTimeout(t); a.src = sayF(en); a.play().catch(no);
};
const sayB = (en, t = '발음 듣기') => canSay ? `<button class="b s" data-a="say" data-v="${esc(en)}">${t}</button>` : '';
const vocPool = () => { const a = wordList({ ...wd, q: '', o: 'unit' }); return a.filter(x => wBox(x) === 0).concat(a.filter(x => wBox(x) === 1)); };
/* ---------- 단어 카드 ----------
   앞을 보고 뜻을 떠올린 다음 알고 있음, 애매함, 잘 모르겠음 가운데 하나를 누른다. 끝까지 보면 1회독이고, 2회독부터는 애매하거나 모른 것만 돈다.
   누를 때마다 S.cards에 저장되니 언제 나가도 된다. S.fc: 돌던 카드 {ks 단어의 열쇠, i 자리, rd 회독, r 이번 회독에 누른 것, b 되돌리기용 앞 카드}, S.fp: 고른 설정 {k 종류, n 개수, d 방향} */
const FK = [['lap', '1회독에 맞추기'], ['auto', '추천'], ['n', '아직 안 본 단어'], ['w', '애매함과 잘 모르겠음'], ['all', '전체']], fp = () => { const o = S.fp = Object.assign(S.fp || {}, { k: 'lap', n: 20, d: 'en', ...S.fp }); if (!(o.n >= 1)) o.n = 20; if (!o.v) { if (o.k === 'auto' && o.n === 20) o.k = 'lap'; o.v = 1; } return o; }; // v: 1회독에 맞추기가 생긴 뒤의 설정. 전에 기본값 그대로 쓰던 사람은 여기로 옮긴다
const wAll = () => wordList({ s: 'all', u: '', q: '', o: 'unit' }), wOf = (k, L) => (L || wAll()).find(x => wKeys(x).includes(k)), wDue = x => wBox(x) >= 0 && wKeys(x).some(k => S.cards[k] && !unseen(S.cards[k]) && S.cards[k][0] <= day());
/* 1회독에 맞추기. 고른 범위에서 아직 안 본 단어를, 단원 1회독이 끝나는 날까지 남은 공부 날로 나눈다. 못 한 날이 있으면 다음 날 다시 나누므로 저절로 맞는다
   S.wn: {d 날짜, n 그날 처음 본 단어 수, g 그날 볼 새 단어 수, k g를 정한 조건}. 하루 안에서는 g가 안 바뀌고, 칸 수나 범위를 바꾸면 다시 정한다 */
const wRv = g => Math.max(40, Math.min(80, g * 2)); // 하루에 섞는 다시 볼 단어의 끝. 넘는 것은 다음 날 먼저 나온다
function vLap() {
  const o = lapO(), us = new Set(lapUs(o)), W = wAll().filter(x => x.us.some(u => us.has(u))), nw = W.filter(x => wBox(x) < 0), L = lapCalc(o, S.level), T = S.wn && S.wn.d === day() ? S.wn : S.wn = { d: day(), n: 0 }, k = [o.r, o.w, S.level, o.mb, o.eb, o.gb, SK, lpO().n].join();
  const sd = Math.max(1, lapSd(L.c ? L.days : 14, o.w)); if (T.k !== k) { T.k = k; T.g = Math.max(Math.ceil((nw.length + T.n) / sd), Math.min(L.c ? 5 : 20, nw.length + T.n)); }
  return { W, nw, L, o, g: T.g, n: T.n, left: nw.length, now: dRest() ? 0 : Math.max(0, Math.min(nw.length, T.g - T.n)) }; // 쉬는 날에는 새 단어 몫이 없다
}
function vLapNew(V) { // 새 단어 순서: 배운 단원, 오늘 계획에 있는 단원, 나머지. 나머지는 과목마다 같은 때 끝나게 섞는다
  const td = new Set(S.plan ? S.plan.items.map(i => i.u) : []), by = {}, sm = x => Math.min(...x.us.filter(u => SK.includes(u.s)).map(u => u.sem), 9);
  for (const x of V.nw) { const s = (x.us.find(u => SK.includes(u.s)) || x.us[0]).s; (by[s] = by[s] || []).push(x); }
  const rk = x => x.us.some(u => S.units[u.id]) ? 0 : x.us.some(u => td.has(u.id)) ? 1 : 2;
  return Object.values(by).flatMap(a => a.sort((x, y) => sm(x) - sm(y)).map((x, i) => [rk(x), (i + .5) / a.length, x])).sort((p, q) => p[0] - q[0] || p[1] - q[1]).map(p => p[2]);
}
const wDt = x => wKeys(x).map(k => S.cards[k]).filter(c => c && !unseen(c)).map(c => c[0]).sort()[0];
function vLapPick(V = vLap()) { // 단어 탭에서 과목이나 단원을 골랐으면 그 안에서 고른다. 오늘 몫을 다 했으면 다음 몫을 미리 준다
  const on = new Set(wordList({ ...wd, q: '', o: 'unit' }).map(x => wKeys(x)[0])), f = x => on.has(wKeys(x)[0]), all = V.W.filter(x => wDue(x) && f(x)).sort((x, y) => wDt(x).localeCompare(wDt(y))), due = all.slice(0, wRv(V.g)), nw = vLapNew(V).filter(f).slice(0, V.now || (due.length ? 0 : V.g));
  return { due, nw, more: !V.now && !due.length, over: all.length - due.length };
}
function fcPool() { // 추천: 오늘 다시 볼 것, 배운 단원의 새 단어, 나머지 새 단어, 애매하거나 모르는 것
  if (fp().k === 'lap') { const P = vLapPick(); return P.due.concat(P.nw); }
  const a = wordList({ ...wd, q: '', o: 'unit' }), k = fp().k; if (k === 'all') return mix(a); if (k === 'n') return a.filter(x => wBox(x) < 0); const weak = a.filter(x => wBox(x) === 0).concat(a.filter(x => wBox(x) === 1)); if (k === 'w') return weak;
  const due = a.filter(wDue), nw = a.filter(x => wBox(x) < 0), st = nw.filter(x => x.us.some(u => S.units[u.id])); return [...new Set(due.concat(st, nw, weak))];
}
function wRate(ks, v, again) { // v: 3 쉬움(Easy), 2 알맞음(Good), 1 어려움(Hard), 0 다시(Again)
  const w = wOf(ks[0]); if (w && wBox(w) < 0) { vLap(); S.wn.n++; }
  for (const k of ks) {
    const c = S.cards[k], nw = !c || unseen(c), n = c ? c[2] : 0, due = !nw && c[0] <= day();
    const sGood = nw ? 2 : Math.max(2, Math.min(c[1] + 1, 5));
    const sEasy = nw ? 3 : Math.max(3, Math.min(c[1] + 2, 5));
    if (v === 3) { S.cards[k] = [later(STEP[sEasy], k), sEasy, n]; }
    else if (v === 2) { if (again) S.cards[k] = [day(1), 2, n]; else if (nw || due || c[1] < 2) S.cards[k] = [later(STEP[sGood], k), sGood, n]; }
    else if (v === 1) S.cards[k] = [later(again ? 1 : 2, k), 1, Math.max(n, 1)];
    else S.cards[k] = [day(1), 0, n + (again ? 0 : 1) || 1];
  }
}
const fcWhen = (x, v, again, canRe) => {
  if (v === 0) return canRe ? '< 1분 (다시)' : '내일';
  if (v === 1) return again ? '내일' : '2일 뒤';
  const c = wKeys(x).map(k => S.cards[k]).filter(y => y && !unseen(y)).sort((p, q) => q[1] - p[1])[0];
  if (v === 3) return STEP[c ? Math.max(3, Math.min(c[1] + 2, 5)) : 3] + '일 뒤';
  if (again) return '내일';
  if (c && c[0] > day() && c[1] >= 2) return '예정대로';
  return STEP[c ? Math.max(2, Math.min(c[1] + 1, 5)) : 2] + '일 뒤';
};
function ankiDecks() {
  const rows = [['all', '전체 과목']].concat(SK.map(s => [s, SUBJECTS[s].ko]));
  const stat = k => {
    const a = wordList({ s: k, u: [], q: '', o: 'unit' });
    let nw = 0, lrn = 0, rev = 0;
    for (const x of a) {
      const b = wBox(x);
      if (b < 0) nw++;
      else if (b <= 1) lrn++;
      else if (wDue(x)) rev++;
    }
    return { total: a.length, nw, lrn, rev };
  };
  const F = S.fc;
  return `<div class="ank-decks">
  ${F && F.i < F.ks.length ? `<div class="start gap" style="margin-bottom:4px"><p><b>외우던 덱이 남아 있어요</b> (${F.i} / ${F.ks.length}장 진행 중)</p><div class="row"><button class="b p" data-a="fcgo">이어서 외우기</button><button class="b s" data-a="fcend">그만두기</button></div></div>` : ''}
  <div class="row" style="justify-content:space-between;align-items:baseline"><h2 style="margin:0">Anki 단어 덱</h2><span class="ank-cnt"><span class="ank-n">새 카드</span><span class="ank-l">학습·헷갈림</span><span class="ank-r">복습 대기</span></span></div>
  ${rows.map(([k, t]) => {
    const st = stat(k), cls = k === 'all' ? '' : k;
    return `<div class="ank-row ${cls}"><div><b class="${cls ? 'nm' : ''}">${t}</b> <span class="sm mu">총 ${st.total}개</span></div><div class="ank-cnt" aria-label="새 카드 ${st.nw}, 학습 ${st.lrn}, 복습 ${st.rev}"><span class="ank-n">${st.nw}</span><span class="ank-l">${st.lrn}</span><span class="ank-r">${st.rev}</span></div><button class="b p ank-go" data-a="fcdeck" data-v="${k}"${st.total ? '' : ' disabled'}>바로 외우기</button></div>`;
  }).join('')}
  <div class="row" style="gap:8px;margin-top:4px"><button class="chip" data-a="fcd" data-v="en" aria-pressed="${fp().d === 'en'}">영어 → 뜻</button><button class="chip" data-a="fcd" data-v="ko" aria-pressed="${fp().d === 'ko'}">뜻 → 영어</button>${canSay ? `<button class="chip" data-a="fcau" aria-pressed="${fp().au !== 0}">🔊 자동 발음 ${fp().au !== 0 ? '켜짐' : '꺼짐'}</button>` : ''}</div>
  </div>`;
}
const wUt = () => { const a = wU(wd), g = wd.s === 'all' ? '전체' : GSUB.find(g => g[0] === wd.s)[1] + ' 전체'; return !a.length ? g : a.length < 4 ? a.map(i => `‘${BY[i].t}’`).join(', ') : `‘${BY[a[0]].t}’ 외 ${a.length - 1}단원`; };
const wuG = () => GSUB.flatMap(([k, t]) => (/base/.test(k) ? [0] : [1, 2]).map(m => [k + ':' + m, /base/.test(k) ? t : `${t} ${semN(k, m)}`, UNITS.filter(u => u.sem === m && inSub(u, k) && inSub(u, wd.s))])).filter(x => x[2].length);
function wuBox() { // 단원을 여러 개 고르는 칸. wd.uo: 펼쳤는지
  const a = wU(wd);
  return `<div class="gap" style="gap:12px" id="wub"><div class="row" style="gap:10px"><button class="b s" data-a="wuo" aria-expanded="${!!wd.uo}">${wd.uo ? '단원 접기' : '단원 고르기'}</button>${a.length ? `<span><b>${a.length}단원</b>을 골랐어요.</span><button class="b s" data-a="wuc">고른 단원 비우기</button>` : '<span class="sm mu">여러 개를 함께 고를 수 있어요. 안 고르면 전체예요.</span>'}</div>
  ${wd.uo ? wuG().map(([k, t, us]) => { const m = us.filter(u => a.includes(u.id)).length; return `<div class="gap ${us[0].s}" style="gap:8px"><div class="row" style="gap:10px"><h3>${t}</h3><button class="b s" data-a="wug" data-v="${k}"${m === us.length ? ' disabled' : ''} aria-label="${t} 모두 고르기">모두 고르기</button><button class="b s" data-a="wur" data-v="${k}"${m ? '' : ' disabled'} aria-label="${t} 전체 제거">전체 제거</button></div><div class="row" role="group" aria-label="${t} 단원" style="gap:8px">${us.map(u => `<button class="chip" data-a="wu" data-v="${u.id}" aria-pressed="${a.includes(u.id)}">${u.t}</button>`).join('')}</div></div>`; }).join('') : ''}</div>`;
}
/* 단어 알림. 오늘 탭에 띄우는 것과, 정한 시각에 앱이 알리는 것 두 가지.
   S.vr: {t 시각, r 쉬는 요일들, off 오늘 탭에 안 띄움, x 오늘은 그만 보기를 누른 날}, S.fd: 마지막으로 단어를 외운 날 */
const vrDue = () => wAll().filter(wDue).length, vrOn = () => { const o = vrO(); if (o.off || o.x === day() || o.r.includes(new Date().getDay())) return false; if (fp().k !== 'lap') return S.fd !== day(); const V = vLap(); return S.fd === day() ? V.now > 0 : V.now > 0 || vrDue() > 0; };
const vrNote = () => {
  if (S.vr?.off || S.vr?.skip === day()) return '';
  return window.ENG_MOD?.awlBanner ? window.ENG_MOD.awlBanner() : '';
};
function vrBox() {
  if (ADV) return '';
  const o = vrO();
  return `<div class="mock gap" id="vrb" style="scroll-margin-top:150px"><h2>영어 단어 복습 알림</h2><p>복습할 영어 단어나 오늘 외울 새 단어가 남아 있으면 오늘 탭에 알려 줘요. 알림을 켜면 정한 시각에 앱이 알려 주고, 다 외운 날에는 안 보내요.</p>${window.ENG_MOD?.wordPlan?.().on ? '' : '<p class="sm">아직 영어 단어를 시작하지 않아서 알림이 안 와요.</p><div><button type="button" class="b s" data-a="engawlgo">영어 단어 시작하기</button></div>'}<div class="row" role="group" aria-label="오늘 탭 알림"><button class="chip" data-a="vroff" data-v="0" aria-pressed="${!o.off}">오늘 탭에 띄우기</button><button class="chip" data-a="vroff" data-v="1" aria-pressed="${!!o.off}">안 띄우기</button></div>
  <label class="f">알릴 시각<input id="vrt" type="time" value="${o.t}" style="max-width:180px"></label><div class="gap" style="gap:8px"><p class="sm">알릴 요일</p><div class="row" role="group" aria-label="단어를 알릴 요일" style="gap:8px">${WDO.map(i => `<button type="button" class="chip" data-a="vrd" data-v="${i}" aria-pressed="${!o.r.includes(i)}">${WD[i]}</button>`).join('')}</div></div>
  ${ntBox('words')}</div>`;
}
function vLapSay(V, P) {
  const e = V.L.c ? `${lapD(V.L.days)}쯤` : '2주 안에';
  if (!V.left) return `<div class="vlp"><p><b>고른 범위의 단어를 한 번씩 다 봤어요.</b> ${P.due.length ? `오늘은 다시 볼 단어 <b>${P.due.length}개</b>만 보면 돼요.` : '이제 잊을 때쯤 다시 나와요.'}</p></div>`;
  return `<div class="vlp"><p class="tn">${P.more ? `<b>${dRest() ? '오늘은 쉬는 날이에요.' : '오늘 몫을 다 했어요.'}</b> 힘이 남으면 ${P.nw.length}개를 미리 볼 수 있어요.` : dRest() && P.due.length ? `오늘은 쉬는 날이에요. <b>다시 볼 단어 ${P.due.length}개</b>만 있어요.` : `오늘 <b>새 단어 ${P.nw.length}개</b>${P.due.length ? `, <b>다시 볼 단어 ${P.due.length}개</b>` : ''}`}${V.n && !P.more ? ` <span class="sm">(새 단어 ${V.n}개는 이미 봤어요)</span>` : ''}</p>
  <p class="sm">${V.L.c ? `${dSay(S.level)} 하면 단원 ${lpNm()}이 <b>${e}</b> 끝나요. 거기에 드는 단원의 안 본 단어 ${V.left}개도 그날까지 끝나게, 공부하는 날마다 <b>${V.g}개</b>로 나눴어요.` : `단원은 다 돌았고 아직 안 본 단어가 ${V.left}개 있어요. <b>${e}</b> 끝나게 하루 ${V.g}개로 나눴어요.`}</p>
  <p class="sm mu">${V.g > 60 ? '하루에 외우기에는 많은 양이에요. 오늘 탭에서 하루 칸 수를 줄이면 단어도 줄어요.' : '못 한 날이 있으면 남은 날에 저절로 다시 나눠요. 하루 칸 수나 학기, 공부하는 날을 바꿔도 따라서 바뀌어요.'}${P.over ? ` 다시 볼 단어 ${P.over}개는 다음 날로 넘겼어요.` : ''}</p></div>`;
}
function vocBox() {
  const a = wordList({ ...wd, q: '' }), N = { k: 0, m: 0, x: 0, n: 0 }; a.forEach(x => N[wSt(x)]++); const o = fp(), lp = o.k === 'lap', V = lp ? vLap() : null, P = lp ? vLapPick(V) : null, p = lp ? P.due.concat(P.nw) : fcPool(), n = lp ? p.length : Math.min(o.n, p.length), w = N.m + N.x, chip = (k, v, t, on) => `<button class="chip" data-a="${k}" data-v="${v}" aria-pressed="${on}">${t}</button>`, F = S.fc;
  return `<div class="mock gap" id="vb"><h2>단어 카드로 외우기</h2><p>고른 범위: <b>${wUt()}</b></p>
  <div class="gap" style="gap:8px"><div class="fbar" role="img" aria-label="${Object.keys(WT).map(k => `${WT[k]} ${N[k]}개`).join(', ')}">${Object.keys(WT).map(k => N[k] ? `<i class="f${k}" style="flex:${N[k]}"></i>` : '').join('')}</div><p class="sm fleg">${Object.keys(WT).map(k => `<span><i class="f${k}"></i>${WT[k]} <b>${N[k]}</b></span>`).join('')}</p></div>
  ${F ? `<div class="start gap"><p><b>${F.rd}회독을 하던 중이에요.</b> ${F.i >= F.ks.length ? '이번 회독을 끝냈어요.' : `${F.ks.length}장 중 ${F.i}장을 봤어요.`}</p><div class="row"><button class="b p" data-a="fcgo">이어서 하기</button><button class="b s" data-a="fcend">그만두기</button></div></div>` : ''}
  <div class="row" role="group" aria-label="볼 단어">${FK.map(([k, t]) => chip('fck', k, t, o.k === k)).join('')}</div>
  ${lp ? vLapSay(V, P) : ''}${p.length && !lp ? `<div class="row fcc"><label for="fcq">카드 수</label><div class="fst"><button class="b s" data-a="fcn" data-v="-5" aria-label="다섯 장 줄이기"${n <= 1 ? ' disabled' : ''}>−</button><input id="fcq" type="number" inputmode="numeric" min="1" max="${p.length}" value="${n}"><button class="b s" data-a="fcn" data-v="5" aria-label="다섯 장 늘리기"${n >= p.length ? ' disabled' : ''}>+</button></div><span class="sm mu">−와 +를 누르고 있으면 빨리 바뀌어요. 숫자를 직접 써도 되고, ${p.length}장까지 고를 수 있어요.</span></div>` : ''}
  <div class="row" role="group" aria-label="방향">${chip('fcd', 'en', '영어 보고 뜻', o.d === 'en')}${chip('fcd', 'ko', '뜻 보고 영어', o.d === 'ko')}</div>
  ${o.k === 'auto' ? '<p class="sm mu">추천은 오늘 다시 볼 단어, 새 단어, 헷갈리는 단어 순서로 골라요.</p>' : ''}
  <div class="row">${n ? `<button class="b${F ? '' : ' p'}" data-a="fcnew"><span class="fcx"><span>카드 <span id="fcm">${n}</span>장 ${F ? '새로 ' : ''}시작하기</span><span aria-hidden="true">카드 ${'0'.repeat(String(p.length).length)}장 ${F ? '새로 ' : ''}시작하기</span></span></button>` : `<p>${{ lap: V && V.left ? '고른 범위에는 오늘 볼 단어가 없어요. 위에서 전체를 고르면 나와요.' : '오늘은 다시 볼 단어가 없어요.', n: '이 범위의 단어를 한 번씩 다 봤어요.', w: '이 범위에는 애매하거나 모르는 단어가 없어요.' }[o.k] || '이 범위에는 단어가 없어요.'}</p>`}${w ? `<button class="b s" data-a="voc">헷갈리는 단어 ${Math.min(5, w)}개 써 보기</button>` : ''}</div></div>`;
}
const fcAutoSay = () => {
  if (!canSay || fp().au === 0 || !ses || ses.k !== 'fc' || !S.fc || S.fc.i >= S.fc.ks.length) return;
  const x = wOf(S.fc.ks[S.fc.i]); if (!x) return;
  if (S.fc.d === 'en' && !ses.open || S.fc.d === 'ko' && ses.open) sayGo(x.en);
};
const fcOpen = () => { ses = { k: 'fc', qs: [], i: 0, t0: Date.now(), step: 'fc', open: 0, hint: 0 }; render(); scrollTo(0, 0); fcAutoSay(); };
function fcRate(v) {
  const F = S.fc, L = wAll(), k0 = F.ks[F.i], x = wOf(k0, L); if (!x || !ses.open) return; const ks = wKeys(x), s = x.us[0].s;
  F.ag = F.ag || {};
  const canRe = v === 0 && (F.ag[k0] || 0) < 2;
  let insAt = -1;
  if (canRe) { F.ag[k0] = (F.ag[k0] || 0) + 1; insAt = Math.min(F.i + 4, F.ks.length); F.ks.splice(insAt, 0, k0); }
  F.b = [ks.map(k => [k, S.cards[k] || null]), insAt, k0];
  wRate(ks, v, F.rd > 1 || (F.ag[k0] || 0) > 0); F.r[F.i] = v; F.i++; S.fd = day(); ses.open = 0; ses.hint = 0;
  if (!S.tm) { const G = S.log[day()] = S.log[day()] || {}; G[s] = Math.round(((G[s] || 0) + .15) * 100) / 100; }
  if (F.i >= F.ks.length) ses.step = 'end'; save(); render(); scrollTo(0, 0); fcAutoSay();
}
function fcView() {
  const F = S.fc, L = wAll();
  const rem = F.ks.slice(F.i), cN = rem.filter(k => { const x = wOf(k, L); return x && wBox(x) < 0; }).length, cL = rem.filter(k => { const x = wOf(k, L); return x && (wBox(x) === 0 || wBox(x) === 1); }).length, cR = Math.max(0, rem.length - cN - cL);
  const top = `<div class="top"><div class="w"><button class="b s q bk" data-a="quit">뒤로</button><div class="row" style="gap:10px;align-items:center"><span class="ank-cnt" aria-label="남은 카드"><span class="ank-n">${cN}</span><span class="ank-l">${cL}</span><span class="ank-r">${cR}</span></span><span class="sm">${Math.min(F.i + 1, F.ks.length)} / ${F.ks.length}</span>${canSay ? `<button class="b s" style="min-height:34px;padding:4px 10px;font-size:13px" data-a="fcau">${fp().au !== 0 ? '🔊 자동' : '🔇 끔'}</button>` : ''}</div></div></div>`;
  if (F.i >= F.ks.length) {
    const uniq = [...new Set(F.ks)], lastOf = k => { let lv = 2; F.ks.forEach((id, i) => { if (id === k && F.r[i] !== undefined) lv = F.r[i]; }); return lv; };
    const G = [uniq.filter(k => lastOf(k) >= 2), uniq.filter(k => lastOf(k) === 1), uniq.filter(k => lastOf(k) === 0)], left = G[2].concat(G[1]);
    return top + `<section class="w"><div class="study"><h1>${F.rd}회독 완료!</h1><div class="fcs">${[['k', 0], ['m', 1], ['x', 2]].map(([k, i]) => `<div class="f${k}"><b>${G[i].length}</b><span>${WT[k]}</span></div>`).join('')}</div>${left.length ? `<p>헷갈린 ${left.length}개만 한 번 더 돌리면 기억이 확 잡혀요.</p>` : `<p><b>이번 덱을 모두 마쳤어요!</b> 망각곡선에 맞춰 잊을 때쯤 다시 나와요.</p>`}
    <div class="row">${left.length ? `<button class="b p" data-a="fcmore" id="nx">${left.length}개 한 번 더 복습</button>` : ''}<button class="b${left.length ? '' : ' p'}" data-a="fcend">${left.length ? '여기까지 하기' : '단어 덱으로'}</button></div>
    ${left.length ? `<div>${left.map(k => { const x = wOf(k, L); return x ? `<div class="un ${x.us[0].s}"><span class="dot ${wSt(x) === 'm' ? 'half' : ''}"></span><div><h3 lang="en">${x.en}</h3><p class="sm mu">${x.ko} · ${WT[wSt(x)]}</p></div><button class="b s" data-a="wxnew" data-v="${esc(wKeys(x)[0])}" aria-label="${esc(x.en)} 처음 상태로">처음 상태로</button></div>` : ''; }).join('')}</div>` : ''}</div></section>`;
  }
  const k0 = F.ks[F.i], x = wOf(k0, L); if (!x) { F.ks.splice(F.i, 1); return fcView(); }
  const u = x.us[0], en = `<p class="big" lang="en" style="margin:0">${x.en}</p>`, ko = `<p class="big" style="margin:0">${x.ko}</p>`, d = F.d === 'en', o = ses.open, one = wOne(x), ex = o && wEx(one.en), Q = wParts(x.en), canRe = ((F.ag || {})[k0] || 0) < 2;
  return top + `<section class="w"><div class="study ${u.s}"><div class="row" style="justify-content:space-between;align-items:center"><p class="sm mu" style="margin:0"><span class="nm">${nmW(u.s)}</span> · ${u.t}${(F.ag || {})[k0] ? ' · <b class="ank-l">다시 나온 카드</b>' : ''}</p>${!o && (Q.length || whyX(x)) ? `<button class="b s" style="min-height:34px;padding:4px 10px;font-size:13px" data-a="fchint">${ses.hint ? '힌트 숨기기' : '💡 힌트'}</button>` : ''}</div>
  <div class="fbar thin" aria-hidden="true"><i class="fk" style="flex:${F.i}"></i><i class="fn" style="flex:${F.ks.length - F.i}"></i></div>
  <div class="ank-card" data-a="${o ? 'say' : 'fcopen'}" data-v="${esc(x.en)}" role="button" tabindex="0" aria-label="${o ? '발음 듣기' : '정답 보기'}">${d ? en : ko}${!o && ses.hint ? `<p class="sm mu" style="margin:12px 0 0">${Q.length ? Q.map(p => `<b lang="en">${p[0]}</b>(${p[1]})`).join(' + ') : whyX(x)}</p>` : ''}${o ? `<hr>${d ? ko : en}` : `<span class="sm mu" style="margin-top:16px">카드를 눌러 정답 보기</span>`}</div>
  ${o ? `<div class="ank-rates">${[[0, '다시', 'ank-b0'], [1, '어려움', 'ank-b1'], [2, '알맞음', 'ank-b2'], [3, '쉬움', 'ank-b3']].map(([v, t, cl]) => `<button class="b ${cl}" data-a="fcr" data-v="${v}"><span>${t}</span><small>${fcWhen(x, v, F.rd > 1 || ((F.ag || {})[k0] || 0) > 0, canRe)}</small></button>`).join('')}</div>` : `<button class="b p fcb" data-a="fcopen" id="nx">${d ? '뜻 보기' : '영어 보기'}</button>`}
  <div class="row" style="justify-content:space-between;align-items:center"><div class="row" style="gap:8px">${o || d ? sayB(x.en, '🔊 발음') : ''}${F.b && F.i ? '<button class="b s" data-a="fcundo">↩ 되돌리기</button>' : ''}</div><span class="sm mu ank-kbd">${o ? '1 다시 · 2 어려움 · 3/Space 알맞음 · 4 쉬움 · R 발음 · Z 되돌리기' : 'Space 정답 보기 · R 발음 · Z 되돌리기'}</span></div>
  ${o && whyX(x) ? `<div class="sec"><h2>무슨 뜻일까</h2><p>${whyX(x)}</p></div>` : ''}${o && Q.length ? `<div class="sec"><h2>쪼개 보기</h2><p>${Q.map(p => `<b lang="en">${p[0]}</b> ${p[1]}`).join(' + ')}</p></div>` : ''}${ex ? `<div class="sec"><h2>문장으로 보기</h2><p lang="en">${ex[0]}</p>${ex[1] ? `<p class="mu">${ex[1]}</p>` : ''}</div>` : ''}</div></section>`;
}
function fcLeave(yes, no) { // 외우던 중에 나갈 때: 계속하기, 저장하고 나가기, 그만두기
  const F = S.fc; if (!F || !F.i && F.rd === 1 && !ses.open) { S.fc = null; save(); return yes(); }
  const left = F.ks.length - F.i, was = document.activeElement;
  document.body.insertAdjacentHTML('beforeend', `<div id="lvp" class="lvp" role="alertdialog" aria-modal="true" aria-labelledby="lvh" aria-describedby="lvt"><div><h2 id="lvh">단어를 외우던 중이에요</h2><p id="lvt">${F.rd}회독 ${F.ks.length}장 중 ${F.i}장을 봤고, ${left}장 남았어요.</p><div class="lv3"><button class="b p" id="lvn">계속 외우기</button><button class="b" id="lvs">여기까지 저장하고 나가기<small>다음에 ${F.i + 1}번째 카드부터 이어서 해요</small></button><button class="b" id="lvy">그만두기<small>남은 ${left}장은 버려요. ${F.i ? `이미 누른 ${F.i}장의 기록은 남아요` : '다음에는 새로 골라요'}</small></button></div></div></div>`);
  app.inert = true; const e = document.getElementById('lvp'), end = f => { e.remove(); app.inert = !!document.getElementById('lkp'); f(); }, stay = () => end(() => { no && no(); if (was && was.isConnected) was.focus({ preventScroll: true }); });
  document.getElementById('lvn').onclick = stay; document.getElementById('lvs').onclick = () => end(() => { save(); yes(); }); document.getElementById('lvy').onclick = () => end(() => { S.fc = null; save(); yes(); });
  e.onkeydown = k => { if (k.key === 'Escape') { k.preventDefault(); stay(); } }; document.getElementById('lvn').focus({ preventScroll: true });
}
const wuDraw = (a, v) => { wxA = 0; wxSaid = ''; wxB = null; const y = scrollY; render(); scrollTo(0, y); app.querySelector(`[data-a=${a}]${v === undefined ? '' : `[data-v="${v}"]`}`)?.focus({ preventScroll: true }); };
// 누른 기록을 지워 한 번도 안 본 단어로 만든다. 통과한 단원의 단어는 새 카드로 다시 기다린다. 돌던 회독에서 이미 본 카드였으면 거기서도 뺀다
function wxReset(xs) {
  const ks = new Set(xs.flatMap(wKeys)), F = S.fc; wxB = { c: {}, fc: F && JSON.stringify(F) };
  for (const k of ks) if (S.cards[k]) { wxB.c[k] = S.cards[k]; if (S.units[k.split(':')[1]]?.c === 7) S.cards[k] = [day(), 0, 0]; else delete S.cards[k]; }
  if (F) { const o = F.ks.map((k, i) => [k, F.r[i], i < F.i]).filter(([k, , seen]) => !seen || !ks.has(k)); F.ks = o.map(x => x[0]); F.r = Object.fromEntries(o.flatMap((x, i) => x[1] === undefined ? [] : [[i, x[1]]])); F.i = o.filter(x => x[2]).length; F.b = null; }
}
const wxDraw = t => { wxA = 0; wxSaid = t; save(); const y = scrollY; render(); scrollTo(0, y); (app.querySelector('[data-a=wxnew]') || app.querySelector(`[data-a=wf][data-v="${wd.f}"]`))?.focus({ preventScroll: true }); };
const vrSet = (x, a, v) => { S.vr = { ...S.vr, ...x }; save(); const y = scrollY; render(); scrollTo(0, y); a && app.querySelector(`[data-a=${a}][data-v="${v}"]`)?.focus({ preventScroll: true }); };
/* 카드 수의 −와 +. 한 번 누르면 다섯 장, 누르고 있으면 계속 바뀌고 오래 누를수록 빨라진다. 누르는 동안 화면을 다시 그리면 손가락 밑의 단추가 바뀌므로 숫자만 고친다 */
const fcH = { t: 0, held: 0, on: 0 };
function fcStep(d, k) { // k의 배수로 맞춰 한 칸. 끝이면 false
  const q = document.getElementById('fcq'); if (!q) return false; const m = +q.max, n = Math.min(fp().n, m), x = Math.max(1, Math.min(m, d < 0 ? Math.ceil(n / k) * k - k : Math.floor(n / k) * k + k));
  fp().n = x; q.value = x; const s = document.getElementById('fcm'); if (s) s.textContent = x; return d < 0 ? x > 1 : x < m;
}
function fcSet() { const q = document.getElementById('fcq'); if (!q) return; for (const b of app.querySelectorAll('[data-a=fcn]')) { const off = +b.dataset.v < 0 ? +q.value <= 1 : +q.value >= +q.max, f = document.activeElement === b; b.disabled = off; if (off && f) app.querySelector(`[data-a=fcn][data-v="${-b.dataset.v}"]`).focus({ preventScroll: true }); } }
function fcStop() { if (!fcH.on) return; fcH.on = 0; clearTimeout(fcH.t); if (fcH.held) { fcSet(); save(); } }
app.addEventListener('pointerdown', e => {
  const b = e.target.closest('[data-a=fcn]'); fcH.held = 0; if (!b || b.disabled || e.button) return; const d = Math.sign(+b.dataset.v), t0 = Date.now() + 400; fcH.on = 1;
  const go = () => { if (!fcH.on || !b.isConnected) return fcStop(); fcH.held = 1; const s = (Date.now() - t0) / 1000; if (!fcStep(d, s < 2.5 ? 5 : s < 4.5 ? 10 : 50)) { clearTimeout(fcH.t); return; } fcH.t = setTimeout(go, Math.max(50, 220 - s * 80)); }; // 처음엔 1초에 네다섯 번, 2초쯤부터 스무 번
  clearTimeout(fcH.t); fcH.t = setTimeout(go, 400);
});
for (const k of ['pointerup', 'pointercancel', 'blur']) addEventListener(k, fcStop);
app.addEventListener('pointerout', e => { if (fcH.on && e.target.closest('[data-a=fcn]') && !e.relatedTarget?.closest?.('[data-a=fcn]')) fcStop(); });
app.addEventListener('contextmenu', e => { if (e.target.closest('[data-a=fcn]')) e.preventDefault(); }); // 휴대폰에서 길게 누를 때 뜨는 메뉴
const FCACT = {
  wuo() { wd.uo = !wd.uo; wuDraw('wuo'); }, wuc() { wd.u = []; wuDraw('wuo'); }, wu(v) { const a = wU(wd); wd.u = a.includes(v) ? a.filter(x => x !== v) : a.concat(v); wuDraw('wu', v); },
  wug(v) { const us = wuG().find(x => x[0] === v)[2].map(u => u.id), a = wU(wd); wd.u = [...new Set(a.concat(us))]; wuDraw('wur', v); },
  wur(v) { const us = wuG().find(x => x[0] === v)[2].map(u => u.id); wd.u = wU(wd).filter(i => !us.includes(i)); wuDraw('wug', v); },
  wxnew(v) { const x = wOf(v); if (!x) return; wxReset([x]); if (S.fc && !S.fc.ks.length) { S.fc = null; if (ses && ses.k === 'fc') go('words'); } wxDraw(`<b lang="en">${x.en}</b> 단어를 처음 상태로 되돌렸어요.`); },
  wxundo() { if (!wxB) return; for (const k in wxB.c) S.cards[k] = wxB.c[k]; S.fc = wxB.fc && JSON.parse(wxB.fc); wxB = null; wxDraw('기록을 다시 살렸어요.'); },
  wxall(v) { if (v === undefined || v === '0') { wxA = v === undefined ? 1 : 0; wxSaid = ''; wxB = null; const y = scrollY; render(); scrollTo(0, y); app.querySelector('[data-a=wxall]')?.focus({ preventScroll: true }); return; } const a = wordList(wd).filter(x => wSt(x) === wd.f); wxReset(a); if (S.fc && !S.fc.ks.length) S.fc = null; wxDraw(`${a.length}개를 처음 상태로 되돌렸어요.`); },
  vrgo() { if (S.fc && S.fc.i < S.fc.ks.length) return ACT.fcgo(); go('words'); document.getElementById('vb')?.scrollIntoView(); }, vrx() { vrSet({ x: day() }); }, vroff(v) { vrSet({ off: +v }, 'vroff', v); },
  vrd(v) { const o = vrO(), i = +v, r = o.r.includes(i) ? o.r.filter(x => x !== i) : o.r.concat(i); vrSet(r.length < 7 ? { r, v: 1 } : {}, 'vrd', v); },
  fck(v) { fp().k = v; save(); wdraw('fck', v); }, fcn(v) { if (fcH.held) { fcH.held = 0; return; } fcStep(Math.sign(+v), 5); fcSet(); save(); }, fcd(v) { fp().d = v; save(); wdraw('fcd', v); },
  fcdeck(v) {
    wd.s = v; wd.u = [];
    const a = wordList({ s: v, u: [], q: '', o: 'unit' }), o = fp();
    const due = a.filter(wDue), lrn = a.filter(x => wBox(x) === 0 || wBox(x) === 1), nw = a.filter(x => wBox(x) < 0);
    let p = [...new Set(lrn.concat(due, nw))];
    if (!p.length) p = mix(a);
    const ks = p.slice(0, Math.max(10, o.n || 20)).map(x => wKeys(x)[0]);
    if (!ks.length) return;
    S.fc = { ks, i: 0, rd: 1, r: {}, ag: {}, d: o.d }; save(); fcOpen();
  },
  fcau() { fp().au = fp().au === 0 ? 1 : 0; save(); render(); },
  fchint() { if (!ses || ses.k !== 'fc') return; ses.hint = ses.hint ? 0 : 1; render(); },
  fcnew() { const o = fp(), p = fcPool(), ks = (o.k === 'lap' ? p : p.slice(0, o.n)).map(x => wKeys(x)[0]); if (!ks.length) return; S.fc = { ks, i: 0, rd: 1, r: {}, ag: {}, d: o.d }; save(); fcOpen(); }, fcgo() { fcOpen(); if (S.fc.i >= S.fc.ks.length) { ses.step = 'end'; render(); } },
  fcopen() { ses.open = 1; render(); fcAutoSay(); }, fcr(v) { fcRate(+v); }, fcmore() { const F = S.fc, uniq = [...new Set(F.ks)], lastOf = k => { let lv = 2; F.ks.forEach((id, i) => { if (id === k && F.r[i] !== undefined) lv = F.r[i]; }); return lv; }, L = uniq.filter(k => lastOf(k) <= 1); S.fc = { ks: mix(L), i: 0, rd: F.rd + 1, r: {}, ag: {}, d: F.d }; save(); fcOpen(); },
  fcend() { S.fc = null; save(); go('words'); },
  fcundo() {
    const F = S.fc; if (!F.b || !F.i) return;
    const [prev, insAt, k0] = F.b;
    if (insAt >= 0 && F.ks[insAt] === k0) { F.ks.splice(insAt, 1); if (F.ag && F.ag[k0]) F.ag[k0]--; }
    for (const [k, c] of prev) if (c) S.cards[k] = c; else delete S.cards[k];
    { const w = wOf(prev[0][0]); if (w && wBox(w) < 0 && S.wn && S.wn.d === day() && S.wn.n) S.wn.n--; }
    F.i--; delete F.r[F.i]; F.b = null; ses.step = 'fc'; ses.open = 1; save(); render();
  }
};
const vocT = (ws, t) => mix(ws.map((_, w) => ({ t, w })));
function vocStart() {
  const p = vocPool(), ws = p.slice(0, 5).map(x => ({ ...wOne(x), full: x.en, mean: x.ko, keys: wKeys(x), s: x.us[0].s, u: x.us[0].id, bad: 0 })); if (!ws.length) return;
  ses = { k: 'voc', qs: [], i: 0, t0: Date.now(), step: 'voc', ws, rest: p.slice(5, 25).map(x => ({ ...wOne(x), full: x.en, mean: x.ko, keys: wKeys(x), s: x.us[0].s, u: x.us[0].id, bad: 0 })), L: ws.map((_, w) => ({ t: 0, w })), n: 0, d: null }; vocPrep(); render(); scrollTo(0, 0);
}
function vocPrep() { // 고르기 문제의 보기. 같은 단원에서 먼저 뽑는다
  const q = ses.L[ses.n]; if (!q || q.t !== 1 && q.t !== 2) return;
  const w = ses.ws[q.w], f = q.t === 1 ? 'mean' : 'full', near = mix(BY[w.u].terms).concat(mix(UNITS.filter(u => u.s === w.s && u.id !== w.u).flatMap(u => u.terms))).map(t => ({ full: t[0], mean: t[1] })), o = [w[f]];
  for (const x of near) { if (o.length === 4) break; if (!o.includes(x[f]) && x.full.toLowerCase() !== w.full.toLowerCase() && x.mean !== w.mean) o.push(x[f]); }
  q.o = mix(o);
}
function vocNext() {
  ses.d = null; ses.hint = 0; ses.n++;
  if (ses.n >= ses.L.length) { const t = ses.L[ses.n - 1].st || ses.L[ses.n - 1].t; if (t < 3) ses.L = ses.L.concat(vocT(ses.ws, t + 1)); else return vocDone(); }
  vocPrep(); render(); scrollTo(0, 0);
}
function vocMark(ok, got) {
  if (ses.d) return; const q = ses.L[ses.n]; ses.d = { ok, got };
  if (!ok) { ses.ws[q.w].bad++; ses.L.splice(Math.min(ses.n + 4, ses.L.length), 0, { t: q.t, w: q.w }); }
  render();
}
function vocDone() {
  S.fd = day(); for (const w of ses.ws) for (const k of w.keys) { const c = S.cards[k]; if (!c || unseen(c) || c[1] === 0) S.cards[k] = w.bad < 2 ? [day(1), 1, c ? c[2] : 0] : [day(1), 0, (c ? c[2] : 0) + 1]; }
  const L = S.log[day()] = S.log[day()] || {}, m = Math.min(30, Math.max(1, Math.round((Date.now() - ses.t0) / 60000))); if (!S.tm) for (const w of ses.ws) L[w.s] = Math.round(((L[w.s] || 0) + m / ses.ws.length) * 10) / 10;
  ses.step = 'end'; save(); render(); scrollTo(0, 0);
}
function vocView() {
  const top = `<div class="top"><div class="w"><button class="b s" data-a="quit">${ses.step === 'end' ? '닫기' : '그만하기'}</button></div></div>`;
  if (ses.step === 'end') return top + `<section class="w"><div class="study"><h1>단어 ${ses.ws.length}개 끝</h1><p>내일 다시 나와요. 내일 한 번 더 떠올려야 오래 남아요.</p><div>${ses.ws.map(w => `<div class="un ${w.s}"><span class="dot ${w.bad < 2 ? 'full' : 'half'}"></span><div><h3 lang="en">${w.full}</h3><p class="sm mu">${w.mean}${w.bad ? ` · ${w.bad}번 틀림` : ''}</p></div><span></span></div>`).join('')}</div><div class="row"><button class="b p" data-a="voc" id="nx">다섯 개 더</button><button class="b" data-a="quit">오늘은 여기까지</button></div></div></section>`;
  const q = ses.L[ses.n], w = ses.ws[q.w], d = ses.d, T = ['보기', '뜻 고르기', '영어 고르기', '직접 쓰기'], ex = wEx(w.en), P = wParts(w.full);
  const info = `${P.length ? `<div class="sec"><h2>쪼개 보기</h2><p>${P.map(p => `<b lang="en">${p[0]}</b> ${p[1]}`).join(' + ')}</p></div>` : ''}${ex ? `<div class="sec"><h2>문장으로 보기</h2><p lang="en">${ex[0]}</p>${ex[1] ? `<p class="mu">${ex[1]}</p>` : ''}</div>` : ''}`;
  const bar = `<ol class="vst" aria-label="단계">${T.map((t, i) => `<li${i === q.t ? ' aria-current="step"' : ''}>${t}</li>`).join('')}</ol>`, head = `<p class="sm mu"><span class="nm">${nmW(w.s)}</span> · ${BY[w.u].t}</p>`;
  const after = d ? `<div class="ans ${d.ok ? 'r' : 'x'}" role="status"><p><b>${d.ok ? '맞았어요.' : '아직이에요. 조금 뒤에 다시 나와요.'}</b></p><p><span lang="en">${w.full}</span> = ${w.mean}</p></div>${d.ok ? '' : info}<div class="row"><button class="b p" data-a="vnext" id="nx">다음</button>${sayB(w.full)}</div>` : '';
  let b;
  if (q.t === 0) b = `<div><p class="big" lang="en">${w.full}</p><p style="font-size:20px">${w.mean}</p></div>${info}<p class="mu">소리 내어 두 번 읽고, 뜻을 말한 다음 넘어가세요.</p><div class="row"><button class="b p" data-a="vnext" id="nx">읽었어요</button>${sayB(w.full)}<button class="b" data-a="vknow">이미 알아요</button></div>`;
  else if (q.t < 3) b = `<p class="big"${q.t === 1 ? ' lang="en"' : ''}>${q.t === 1 ? w.full : w.mean}</p><div class="opt">${q.o.map((o, i) => { const r = o === (q.t === 1 ? w.mean : w.full); return `<button data-a="vpick" data-v="${i}"${q.t === 2 ? ' lang="en"' : ''}${d ? ' disabled' : ''} class="${d ? (r ? 'r' : d.got === i ? 'x' : '') : ''}">${o}</button>`; }).join('')}</div>${after}`;
  else b = `<p class="big">${w.ko}</p><p class="vh" lang="en" aria-label="첫 글자 힌트">${esc(ses.hint ? w.en.replace(/[A-Za-z]+/g, m => m.slice(0, Math.ceil(m.length / 2)) + '_'.repeat(Math.floor(m.length / 2))) : w.en.replace(/[A-Za-z]+/g, m => m[0] + '_'.repeat(m.length - 1)))}</p>${d ? (d.ok ? '' : `<p>내 답: <span lang="en">${esc(d.got) || '없음'}</span></p>`) + after : `<form id="vf" class="row"><input id="ans" lang="en" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="영어로 쓰기" placeholder="영어로 쓰기" style="flex:1;min-width:0;max-width:22em;font-size:20px"><button class="b p">확인</button></form><div class="row">${ses.hint ? '' : '<button class="b s" data-a="vhint">글자 더 보기</button>'}<button class="b s" data-a="vidk">모르겠어요</button></div>`}`;
  return top + `<section class="w"><div class="study ${w.s}">${bar}${head}${b}</div></section>`;
}

/* ---------- 화면 ---------- */
/* ---------- 글쓰기 연습 ----------
   글은 S와 따로 저장한다. 이 기기의 oreumak-wr, 온라인은 글마다 문서 하나.
   S.wr[id]: a·b 순서 맞추기를 끝낸 문단, p·e 다 쓴 문단과 글, ck 스스로 점검, d 마지막 날 */
// dg_로 시작하는 글감(IEN_SAFE53_V1)은 이름에 씨앗이 들어 있어서, 찾을 때 그 자리에서 다시 만든다
const WR = new Proxy(Object.fromEntries(ESSAYS.map(x => [x.id, x])), { get(o, k) { if (!(k in o) && typeof k === 'string') { const m = /^dg_(econ|biz|chem|bio)_([a-z]+)_([0-9a-z]{1,7})$/.exec(k), x = m && DGEN.make(m[1], m[2], parseInt(m[3], 36)); if (x && x.u.every(u => BY[u])) { x.ko = nJ(x.ko); x.k = [...new Set((x.k || BY[x.u[0]].terms.slice(0, 7).map(t => t[0])).flatMap(t => t.replace(/\s*\([^)]*\)/g, '').split(' / ')))]; o[k] = x; } } return o[k]; } }), KIND = { ...DGK, e: '에세이', t: '10점 설명', d: '자료 해석', j: '성찰 일지', x: '6점 설명', p: '실험 설계', v: '결과 평가' }, wSci = x => !!x.pt, wN = x => wSci(x) ? x.pt.length : 4, wM = x => x.kind === 'e' ? 20 : x.kind === 'd' ? x.qs.reduce((t, q) => t + +(q[0].match(/\((\d+)\)/) || [0, 0])[1], 0) : wSci(x) ? x.pt.length * (x.mk || 1) : 0, wQ = x => x.kind === 'e' ? x.q + ' (20)' : x.q, wMin = x => x.kind === 't' ? 15 : 8;
let txt = {}, wrCol = null, wrDirty = 0, wr = { id: '', step: 'order', k: 'e', s: 'all', side: 'A', pool: [], pick: [], show: {}, t1: 0, t0: 0, out: '' };
try { txt = JSON.parse(localStorage.getItem(DEV_WR)) || {}; } catch (e) {}
const wrAny = x => x && [x.p, x.e, ...(x.q || [])].some(t => (t || '').trim()), wc = t => (String(t || '').match(/[A-Za-z0-9£%$][A-Za-z0-9£%$.,’'-]*/g) || []).length;
const wrT = {}, wrBusy = {};
const wrLocal = () => { LS(DEV_WR, txt); mirror(); };
async function wrPush(id) {
  if (devOn || !wrCol || !txt[id]) return;
  if (wrBusy[id]) { wrBusy[id] = 2; return; }
  wrBusy[id] = 1;
  try { await wrCol.doc(id).set(JSON.parse(JSON.stringify(txt[id]))); sv.at = Date.now(); if (sv.st === 'cloud') svNote(); } catch (e) { if (!/^(invalid_argument|not_granted|revoked|capability|quota)/.test(e && e.code || '')) setTimeout(wrPush, 15000, id); }
  const again = wrBusy[id] === 2; wrBusy[id] = 0; if (again) wrPush(id);
}
async function wrCloud(col) { // 기기마다 더 나중에 쓴 글을 남긴다
  if (devOn) return;
  try {
    wrCol = col; const s = await col.get(); // 먼저 적어 둔다. 인터넷 없이 열었다가 나중에 연결돼도 글이 올라가게
    for (const d of s.docs) { const v = d.data(); if (WR[d.id] && v && (v.at || 0) > ((txt[d.id] || {}).at || 0)) txt[d.id] = JSON.parse(JSON.stringify(v)); }
    for (const id in txt) if (!s.docs.some(d => d.id === id && (d.data().at || 0) >= (txt[id].at || 0))) wrPush(id);
    wrLocal(); if (view === 'write' && !ses && !document.activeElement?.closest?.('form')) render();
  } catch (e) {}
}
function wrClear() { const ids = Object.keys(txt); txt = {}; wrDirty = 0; wrLocal(); wr = { ...wr, id: '', show: {}, t1: 0, out: '' }; if (!devOn && wrCol) ids.forEach(id => wrCol.doc(id).delete().catch(() => {})); }
window.addEventListener('pagehide',()=>{ if(wr.id&&txt[wr.id])wrLocal(); });
window.addEventListener('beforeunload', e => { if (typeof wrOn === 'function' && wrOn()) { wrLocal(); e.preventDefault(); e.returnValue = ''; } });
function wrType(el) {
  wrDirty = 1; penStart(); // 칸에 쓰는 동안에는 화면을 다시 그리지 않는다
  const id = wr.id, t = txt[id] = txt[id] || {}, [f, i] = el.dataset.w.split(':');
  if (i !== undefined) (t[f] = t[f] || [])[+i] = el.value; else t[f] = el.value;
  for (const k of ['q', 'pl']) if (t[k]) t[k] = Array.from(t[k], x => x || '');
  t.at = Date.now(); const c = document.getElementById('wn-' + el.id); if (c) c.textContent = wc(el.value) + '단어';
  if(!f.startsWith('pl')){
    const diff=document.getElementById('labdiff');
    if(diff&&diff.querySelector('.ex'))diff.textContent='글이 바뀌었어요. 다시 비교를 눌러 주세요.';
    if(wr.out){wr.out='';const out=document.getElementById('wout');if(out)out.textContent='';}
  }
  clearTimeout(wrT[id]); wrT[id] = setTimeout(() => { wrLocal(); wrPush(id); }, 900);
}
const wrFor = u => ES().filter(x => x.u.includes(u) && x.kind !== 'j');
const wrDone = x => { const o = S.wr[x.id] || {}; return x.kind === 'e' ? [o.a && o.b, o.p, o.e] : wSci(x) ? [o.a, o.e] : [o.e]; };
const wrOpen = (id, step) => { wrDirty = 0; const x = WR[id], o = S.wr[id] || {}; wr = { ...wr, id, step: step || (wSci(x) && !o.a && !o.e && !wc((txt[id] || {}).e) ? 'order' : x.kind !== 'e' || o.e || wc((txt[id] || {}).e) ? 'essay' : !(o.a && o.b) ? 'order' : !o.p ? 'para' : 'essay'), side: o.a && !o.b ? 'B' : 'A', pick: [], show: {}, t1: 0, t0: Date.now(), bad: -1, out: '' }; wr.pool = mix([...Array(wN(x)).keys()]); };
/* IEN_SAFE53_V1: 하루 하나 에세이. 수학 과목을 뺀 과목(경제·경영·화학·생물)과 영어에서 날마다 글감 하나를 고른다
   S.de {d 날, id 글감, h 지금까지 나온 글감(오래된 것부터)}. 영어 글감의 id는 영어 쓰기에서 쓰는 이름(dyn_종류_v3_숫자_씨앗) 그대로라 쓰던 글이 이어진다. S.dn {t 알릴 시각, p 0이면 알림 끔}
   어제와 다른 과목, 오래 안 나온 유형, 배운 단원 순서로 고른다. 원래 있던 글감이 다 나오면 과목은 DGEN(essays.js), 영어는 write53(engextra.js)이 상황과 숫자를 섞어 새로 만든다 */
const DEK = { eeva: '주장 평가', opin: '찬반 의견', ecmp: '비교와 대조', disc: '양쪽 의견 토론', ecau: '원인과 영향', adv: '장점과 단점', eext: '어느 정도인가', prob: '원인과 해결책', esta: '집단별 영향 분석', two: '두 가지 질문', epri: '우선순위 추천' }, deQ = new Map();
const deEng = id => { const m = /^dyn_(opin|disc|adv|prob|two|eeva|ecmp|ecau|eext|esta|epri)_v4_\d+_(\d+)$/.exec(id || ''); if (!m || !window.ENG_MOD?.genDynamicWriting) return null; if (!deQ.has(id)) { const q = window.ENG_MOD.genDynamicWriting('dyn_' + m[1], +m[2], 4); deQ.set(id, { s: 'eng', k: m[1], kn: DEK[m[1]], t: '영어 · ' + DEK[m[1]], q: q.prompt, b: q.prompt.split(' Write a structured')[0], ko: q.ko, m: q.mins, tr: q.track }); } return deQ.get(id); };
const deX = id => { const x = WR[id]; return x ? SK.includes(x.s) ? { s: x.s, k: x.kind, kn: KIND[x.kind], t: x.t, q: (x.sit ? x.sit + ' ' : '') + wQ(x), ko: x.ko, m: x.kind === 'e' || DGK[x.kind] ? 30 : x.kind === 'd' ? Math.round(wM(x) * 1.5) : wMin(x) } : null : deEng(id); };
const deS = id => WR[id] ? WR[id].s : 'eng', deK = id => WR[id] ? WR[id].kind : id.split('_')[1];
const deSig = id => { const x = WR[id]; return x ? `${x.sit || ''}|${x.q}` : deEng(id)?.b; }, deSeed = (...a) => parseInt(hsh(a.join(':')), 36) >>> 0;
function dePick() {
  const H = S.de?.h || [], io = window.ENG_MOD?.ieltsOn?.() !== false, last = f => { for (let i = H.length - 1; i >= 0; i--) if (f(H[i])) return i; return -1; }, by = (L, f) => L.map((x, i) => [f(x), i, x]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => x[2]), seenK = q => last(id => deK(id) === q);
  const P = ES().filter(x => x.kind !== 'j' && inR(BY[x.u[0]])), y = H[H.length - 1], subs = by([...SK.filter(s => DGEN.k[s]), ...(window.ENG_MOD?.genDynamicWriting ? ['eng'] : [])], q => last(id => deS(id) === q)), T = Date.parse(day()), old = new Set(H.map(deSig));
  const one = s => { // 그 과목에서 가장 오래 안 나온 유형. 원래 있던 글감은 한 번씩만 나오고, 그다음은 DGEN이 만든다
    if (s === 'eng') return by(Object.keys(DEK).filter(k => io || /^e/.test(k)), seenK)[0];
    return by([...new Set(P.filter(x => x.s === s && !H.includes(x.id) && !S.wr[x.id]?.e).map(x => x.kind)), ...DGEN.k[s]], seenK)[0];
  };
  const O = subs.map(s => [s, one(s)]), o = O.find(x => !y || x[0] !== deS(y) && x[1] !== deK(y)) || O[0]; if (!o) return ''; const [s, k] = o; // 어제와 과목도 유형도 다른 것부터
  const C = P.filter(x => x.s === s && x.kind === k && !H.includes(x.id) && !S.wr[x.id]?.e); if (C.length) { const ok = C.filter(x => x.u.some(u => okd(BY[u]))); return (ok.length ? ok : C).sort((a, b) => hsh('de' + a.id) < hsh('de' + b.id) ? -1 : 1)[0].id; }
  let id = '', best = -1;
  for (let i = 0; i < 60 && best < 3; i++) { // 나온 적 없는 것, 배운 단원인 것부터
    const sd = deSeed(T, s, k, H.length, i), c = s === 'eng' ? `dyn_${k}_v4_${T}_${sd}` : `dg_${s}_${k}_${sd.toString(36)}`, x = s === 'eng' ? null : WR[c], n = (old.has(deSig(c)) ? 0 : 2) + (!x || x.u.some(u => okd(BY[u])) ? 1 : x.u.some(u => inR(BY[u])) ? .5 : 0);
    if (n > best) { best = n; id = c; }
  }
  return id;
}
const deNew = () => { const id = dePick(); if (id) { S.de = { d: day(), id, h: (S.de?.h || []).filter(x => x !== id).concat(id).slice(-400) }; save(); } return id; };
const deNow = () => S.de?.d === day() && deX(S.de.id) ? S.de.id : deNew();
const deTxt = id => WR[id] ? '' : window.ENG_MOD?.draftOf?.(id) || '', deDone = id => WR[id] ? !!S.wr[id]?.e && S.wr[id].d === day() : wc(deTxt(id)) >= 100, deBusy = id => WR[id] ? wrAny(txt[id]) : wc(deTxt(id)) > 0;
const dnO = () => ({ t: '19:00', p: 1, ...(S.dn || {}) });
function deCard() {
  const id = deNow(), x = id && deX(id); if (!x) return ''; const ok = deDone(id), n = dnO();
  return `<div class="mock gap ${x.s === 'eng' ? '' : x.s}" id="deb" style="scroll-margin-top:150px"><div><h2>오늘의 에세이</h2><p class="sm mu">날마다 과목과 유형, 주제를 바꿔서 하나씩 나와요.</p></div>
    <div class="gap" style="gap:6px"><p class="sm"><b>${x.s === 'eng' ? '영어' : SUBJECTS[x.s].ko}</b> · ${x.kn} · 약 ${x.s === 'eng' && window.ENG_MOD?.ieltsOn?.() === false ? 30 : x.m}분</p>${x.s === 'eng' ? '' : `<h3>${x.t}</h3>`}<p lang="en">${x.s === 'eng' ? esc(x.q) : x.q}</p><p class="sm mu">${x.ko}</p></div>
    ${ok ? '<p role="status"><b>오늘 글을 썼어요.</b> 내일은 다른 과목의 새 글감이 나와요.</p>' : ''}<div class="row"><button type="button" class="b${ok ? '' : ' p'}" data-a="dego">${ok ? '다시 보기' : deBusy(id) ? '이어서 쓰기' : '쓰러 가기'}</button><button type="button" class="b s" data-a="denew">${ok ? '하나 더 쓰기' : '다른 글감으로 바꾸기'}</button></div>
    ${(L => L.length ? `<details class="more"><summary>전에 쓴 새 글감 ${L.length}개</summary><div class="gap" style="gap:8px">${L.map(k => `<button type="button" class="b s" data-a="wgo" data-v="${k}" style="text-align:left;white-space:normal">${SUBJECTS[WR[k].s].ko} · ${KIND[WR[k].kind]} · ${WR[k].t}</button>`).join('')}</div></details>` : '')(Object.keys(txt).filter(k => k !== id && /^dg_/.test(k) && WR[k] && SK.includes(WR[k].s) && wrAny(txt[k])).sort((a, b) => (txt[b].at || 0) - (txt[a].at || 0)))}
    <details class="more"${ntM ? ' open' : ''}><summary>에세이 알림 ${ntOn() && n.p ? `${n.t}에 와요` : '정하기'}</summary><div class="gap" style="gap:10px">${ntBox('write')}<div class="row" role="group" aria-label="에세이 알림"><button type="button" class="chip" data-a="dnp" data-v="1" aria-pressed="${!!n.p}">알림 받기</button><button type="button" class="chip" data-a="dnp" data-v="0" aria-pressed="${!n.p}">안 받기</button></div><label class="f">알릴 시각<input id="dnt" type="time" value="${n.t}" style="max-width:180px"></label><p class="sm mu">그날 글을 다 쓰면 안 보내요. 공부 알림에서 쉬는 날로 정한 요일에도 안 보내요.</p></div></details></div>`;
}
const dnSet = (x, sel) => { S.dn = { ...dnO(), ...x }; save(); ntSoon(); const y = scrollY; render(); const d = document.querySelector('#deb details'); if (d) d.open = true; scrollTo(0, y); sel && document.querySelector(sel)?.focus({ preventScroll: true }); };
function wrWeek() { // 일주일 동안 글을 안 썼으면 배운 단원에서 하나 권한다
  if (Object.values(S.wr).some(o => o.d > day(-7))) return '';
  const x = ES().find(x => (x.kind === 'e' ? !wrDone(x)[2] : wSci(x) && !wrDone(x)[1]) && x.u.some(u => okd(BY[u]))) || ES().find(x => x.kind === 'd' && !wrDone(x)[0] && x.u.some(u => okd(BY[u])));
  return x ? `<div class="start gap ${x.s}"><h3>이번 주에 글 하나 써 볼까요?</h3><p>배운 단원으로 쓸 수 있는 ${KIND[x.kind]}예요. <b>${x.t}</b>. 문장 맞추기부터라 5분이면 시작할 수 있어요.</p><div><button class="b" data-a="wgo" data-v="${x.id}">글쓰기 열기</button></div></div>` : '';
}
/* 쓴 글에서 프로그램이 셀 수 있는 것만 알려 준다. 내용이 맞는지는 판단하지 못한다 */
function wrLook(x, t) {
  const L = t.toLowerCase().replace(/’/g, "'"), n = wc(t), O = [], add = (ok, s) => O.push([ok, s]), uses = k => k.toLowerCase().split(' ').every(w => L.includes(w.length > 5 ? w.slice(0, -2) : w));
  const sents = t.split(/[.!?]+(?:\s|$)/).map(wc).filter(Boolean), long = sents.filter(k => k > 28).length, ps = t.split(/\n+/).filter(p => wc(p) > 5).length;
  const why = (L.match(/\b(because|therefore|as a result|this means|leads? to|consequently)\b|, which (reduces|increases|means|lowers|raises)/g) || []).length, but = /\b(however|on the other hand|nevertheless|although)\b/.test(L), end = /\b(overall|in conclusion|to conclude|recommend)\b/.test(L), cond = /\b(depends? on|as long as|if|especially|provided that)\b/.test(L);
  if (x.kind === 'j') {
    add(n >= 350 && n <= 400, `${n}단어예요. ${n < 350 ? `350단어까지 ${350 - n}단어 남았어요.` : n > 400 ? `400단어보다 ${n - 400}단어 많아요. 있었던 일을 설명한 부분부터 줄여 보세요.` : '350~400단어 안에 들어왔어요.'}`);
    add(/\b(i|my|we|our)\b/.test(L), /\b(i|my|we|our)\b/.test(L) ? '내 이야기로 썼어요.' : 'I나 we가 없어요. 내 경험으로 써야 성찰이 돼요.');
    add(/\b(learn|learned|learnt|reali[sz]ed?|understood|surprised)\b/.test(L), /\b(learn|learned|learnt|reali[sz]ed?|understood|surprised)\b/.test(L) ? '배우거나 깨달은 것을 말하는 표현이 있어요.' : 'learned, realised 같은 표현이 없어요. 무엇을 깨달았는지 써 보세요.');
    const th = x.u.flatMap(u => BY[u].terms.map(q => q[0])).filter(k => k.length < 40 && !k.includes('/') && uses(k));
    add(th.length > 0, th.length ? `수업에서 배운 용어를 썼어요: ${th.slice(0, 4).map(esc).join(', ')}` : '이 단원의 용어를 못 찾았어요. 이론 이름을 하나 넣어 보세요.');
    add(/\b(next time|in the future|i will|next project|i would)\b/.test(L), /\b(next time|in the future|i will|next project|i would)\b/.test(L) ? '다음 행동이 있어요.' : '다음에 무엇을 다르게 할지(I will …)가 없어요.');
  } else {
    add(n >= (x.min || 40), `${n}단어, 문장 ${sents.length}개예요.${n < (x.min || 40) ? ` ${x.min || 40}단어를 넘겨 보세요.` : ''}`);
    if (x.kind === 'v') { const m = (t.match(/\d+(?:\.\d+)?/g) || []).length; add(m >= 2, m >= 2 ? `자료의 숫자를 ${m}번 썼어요.` : '표의 숫자가 거의 없어요. 어디에서 어디로 변했는지 숫자 두 개를 넣어 보세요.'); }
    if (x.full) add(ps >= 3, ps >= 3 ? `문단이 ${ps}개예요.` : `문단이 ${ps}개뿐이에요. 엔터로 서론, 본문, 결론을 나눠 보세요.`);
    add(why >= (x.full ? 3 : 1), why ? `이유와 결과를 잇는 말을 ${why}번 썼어요.${why < (x.full ? 3 : 1) ? ' because, therefore, as a result를 더 써 보세요.' : ''}` : 'because, therefore, as a result가 하나도 없어요. "그래서"를 이어 보세요.');
    if (x.full) { add(but, but ? '반대쪽을 꺼내는 말이 있어요.' : 'However나 On the other hand가 없어요. 반대쪽 문단이 빠졌을 수 있어요.'); add(end, end ? '결론을 알리는 말이 있어요.' : 'Overall이나 In conclusion이 없어요. 결론을 꼭 쓰세요.'); add(cond, cond ? '조건을 다는 말이 있어요.' : 'depends on, if 같은 조건이 없어요. 언제 맞고 언제 안 맞는지 써 보세요.'); }
    const yes = x.k.filter(uses), no = x.k.filter(k => !uses(k));
    if (x.k.length) add(yes.length >= x.k.length / 2, `핵심 용어 ${x.k.length}개 중 ${yes.length}개를 썼어요.${no.length ? ` 안 쓴 것: <span lang="en">${no.map(esc).join(', ')}</span>` : ''}`);
  }
  if (long) add(false, `28단어가 넘는 긴 문장이 ${long}개 있어요. 둘로 나누면 읽기 쉽고 문법도 덜 틀려요.`);
  const sh = (t.match(/\b\w+(?:n['’]t|['’]ll|['’]re|['’]ve)\b/g) || []); if (sh.length && x.kind !== 'j') add(false, `줄임말(${[...new Set(sh)].slice(0, 3).map(esc).join(', ')})은 풀어서 써요. don’t → do not`);
  if (/[가-힣]/.test(t)) add(false, '한국어가 남아 있어요. 영어로 바꾸거나 지워 주세요.');
  return O;
}
const SCK = x => x.pt.map(p => p[1]);
const CK = { e: ['묻는 것에 답했다 (Evaluate와 Discuss는 양쪽과 판단)', '서론에서 핵심 용어의 뜻을 썼다', '문단마다 주장 한 문장으로 시작했다', '"그래서"로 두 번 이상 이어 갔다', '문제의 상황, 회사, 숫자를 근거로 썼다', '반대쪽도 이유까지 설명했다', '결론에서 한쪽을 고르고 조건을 달았다', '다 쓰고 소리 내어 한 번 읽었다'], j: ['있었던 일은 짧게, 배운 것은 길게 썼다', '이론의 이름을 하나 이상 썼다', '생각이 바뀐 순간이 있다', '다음 행동이 구체적이다', '모두 내가 실제로 겪은 일이다'] };
const wrBox = (x, f, v, rows, ph, label) => `<label class="f">${label}<textarea id="w-${f.replace(':', '-')}" data-w="${f}" rows="${rows}" lang="en" spellcheck="true" maxlength="8000" placeholder="${ph}">${esc(v || '')}</textarea></label><p class="sm mu"><span id="wn-w-${f.replace(':', '-')}">${wc(v)}단어</span> · 쓰는 동안 저절로 저장돼요.</p>`;
const wrPara = (L, lab) => `<ol class="wp">${L.map(([a, b], i) => `<li><span class="tag">${lab[i]}</span> <span lang="en">${esc(a)}</span><small>${esc(b)}</small></li>`).join('')}</ol>`;
const LAB = ['주장', '이유', '그래서', '뜻'], LABB = ['반대', '이유', '그래서', '뜻'];
const ideas = L => `<ul>${L.map(s => { const [a, b] = s.split('|'); return `<li><span lang="en">${esc(a)}</span><br><span class="sm mu">${esc(b)}</span></li>`; }).join('')}</ul>`;
const table = tb => `<div style="overflow-x:auto"><table class="tt dt"><thead><tr>${tb[0].map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${tb.slice(1).map(r => `<tr>${r.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const phrases = s => phr(s === undefined ? [...(wrSubs().some(k => /econ|biz/.test(k)) ? PHRASES : []), ...(wrSubs().some(k => /chem|bio/.test(k)) ? PHRASES2 : [])] : /chem|bio/.test(s) ? PHRASES2 : PHRASES);
const phr = P => `<details class="more"><summary>바로 쓰는 표현</summary><div class="gap">${P.map(([t, L]) => `<div><h3>${t}</h3>${`<dl class="terms">${L.map(([a, b]) => `<div><dt lang="en">${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`}</div>`).join('')}</div></details>`;
// 글감과 작성 단계별로 누적 시간만 보관한다. 페이지를 닫아 둔 시간은 더하지 않는다.
let penRun=null;
const penFmt=ms=>{
  const n=Math.max(0,Math.floor(ms/1000));
  return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
};
function penStop(){
  if(!penRun)return;
  const {id,field,start}=penRun;
  penRun=null; wr.t1=0;
  const t=txt[id];
  if(!t)return;
  const a=t.writeMs||(t.writeMs={});
  a[field]=(a[field]||0)+Math.max(0,Date.now()-start);
  wrLocal();
}
function penMs(){
  const e=document.getElementById('wclk');
  return e?((txt[wr.id]?.writeMs?.[e.dataset.field]||0)+(penRun?Math.max(0,Date.now()-penRun.start):0)):0;
}
function penStart(){
  const e=document.getElementById('wclk');
  if(!e||penRun||!wr.id||document.hidden)return;
  const t=txt[wr.id]||(txt[wr.id]={}),field=e.dataset.field;
  if(t.lastWrite?.[field]!=null)delete t.lastWrite[field];
  penRun={id:wr.id,field,start:Date.now()};
  const limit=+e.dataset.limit;
  wr.t1=limit?Date.now()+limit-penMs():0;
  clock2();
}
function showTime(el,label,over){
  if(!el)return;
  const late=over>=0;
  const text=late?'+'+penFmt(over):label;
  if(el.textContent!==text)el.textContent=text;
  if(el.dataset.late!==String(late)){
    el.dataset.late=String(late);
    el.style.color=late?(CSS.supports('color','light-dark(red, pink)')?'light-dark(#c21827, #ff7777)':'#ef3340'):'';
    if(late)el.setAttribute('aria-label','초과 시간');else el.removeAttribute('aria-label');
  }
}
function clock2(){
  const e=document.getElementById('wclk');
  if(!e)return;
  const field=e.dataset.field, last=txt[wr.id]?.lastWrite?.[field];
  const ms=penMs(),limit=+e.dataset.limit;
  const spent=last??ms;
  const detail=document.getElementById('wdetail');
  if(detail)detail.textContent=(last!=null?'완료 ':'쓴 시간 ')+penFmt(spent)+' · 목표 '+(limit/60000)+'분';
  showTime(e,last!=null?'완료 '+penFmt(last):penFmt(Math.ceil((limit-ms)/1000)*1000)+' 남음',spent-limit);
  const b=document.getElementById('penButton'),label=penRun?'일시정지':ms?'이어서 재기':'시작';
  if(b&&b.textContent!==label)b.textContent=label;
}
function penMount(){
  const form=app.querySelector('#wf'),x=WR[wr.id];
  const field=form?.querySelector('[data-a=wdone]')?.dataset.v;
  if(penRun&&(!form||penRun.id!==wr.id||penRun.field!==field))penStop();
  if(!form||!x||!field)return;
  const minutes=field==='p'?10:DGK[x.kind]?30:x.kind==='j'?40:x.kind==='e'?30:wSci(x)?wMin(x):x.kind==='d'?Math.round(wM(x)*1.5):0;
  const panel=form.closest('.study');
  panel.firstElementChild.insertAdjacentHTML('afterend',`<div class="row mxh" style="gap:6px;border-bottom:1px solid currentColor"><div><b class="clock" id="wclk" role="timer" data-field="${field}" data-limit="${minutes*60000}"></b><div class="sm mu" id="wdetail"></div></div><div class="row" style="gap:6px"><button class="b s" type="button" data-a="wtime" id="penButton">시작</button><button class="b s" type="button" data-a="penReset">시간 초기화</button></div></div>`);
  form.insertAdjacentHTML('afterbegin','<p class="sm mu">입력하면 시간이 자동으로 시작돼요. 목표 시간이 지나도 계속 쓸 수 있어요.</p>');
  clock2();
}
function penFinish(f){
  penStop();
  const t=txt[wr.id],a=t.writeMs||(t.writeMs={}),ms=a[f]||0;
  if(ms>0){
    (t.lastWrite||(t.lastWrite={}))[f]=ms;
    delete a[f];t.at=Date.now();
  }
  clock2();return ms;
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){penStop();clock2();}});
window.addEventListener('pagehide',penStop);
window.addEventListener('pageshow',clock2);
const lookBox = (x, f) => `${labTools(x,f)}<div class="row"><button type="button" class="b" data-a="wlook" data-v="${f}">글 살펴보기</button><button type="button" class="b p" data-a="wdone" data-v="${f}">다 썼어요</button><button type="button" class="b" data-a="wrcopy" data-v="${f}">첨삭용으로 복사하기</button></div><div id="wout" class="gap" tabindex="-1" aria-live="polite">${wr.out}</div>`;
// 에세이의 사례. cv: 몇 번째 사례인지(글과 함께 저장)
const wCase = x => caseAt(x.id, +((txt[x.id] || {}).cv || 0)), csBox = c => c ? `<div class="gap" style="gap:8px"><div class="en" lang="en"><p>${esc(c.t)}</p></div>${hko(c.ko)}</div>` : '', csUse = c => c ? `<div class="sum sec"><h3>사례는 이렇게 써요</h3><ul>${c.u.map(u => `<li>${u}</li>`).join('')}</ul></div>` : '';
function wrView() {
  const x = WR[wr.id]; if (!x) return wrList();
  const o = S.wr[x.id] || {}, t = txt[x.id] || {}, head = `<section class="w"><div class="study ${x.s}"><div class="row mxh"><button class="b s q bk" data-a="wback">뒤로</button></div><div><p class="nm">${SUBJECTS[x.s].ko} · ${KIND[x.kind]}${/^[tx]$/.test(x.kind) ? ` · 약 ${wMin(x)}분` : wM(x) ? ` · <b>${wM(x)}점</b>${x.kind === 'e' ? ', 30분' : wSci(x) ? `, 약 ${wMin(x)}분` : ''}` : ''}</p><h1>${x.t}</h1></div>${labHelp(x)}`, foot = `<p class="sm mu">바탕이 되는 단원: ${x.u.map(u => `<button class="b s" data-a="unit" data-v="${u}">${BY[u].t}</button>`).join(' ')}</p>${phrases(x.s)}${rpB('wr|' + x.id)}<p class="sm mu">시험 연습용이에요. 성적에 들어가는 보고서나 일지에 이 문장을 그대로 옮기면 안 돼요.</p></div></section>`;
  if (x.kind === 'd') return head + `<div class="qq" lang="en">${x.q}</div><p>${x.ko}</p>${wM(x) === 20 ? '<p class="sm mu">NCUK 경영 기말시험의 2부처럼 한 문제가 20점이에요. 30분을 목표로 하세요.</p>' : ''}${table(x.tb)}<form id="wf" class="gap" style="gap:30px">${x.qs.map(([q, ko, a, tip], i) => `<div class="ex"><p class="qq" style="font-size:19px" lang="en">${i + 1}. ${q}</p><p class="mu sm">${ko}</p>${wrBox(x, 'q:' + i, (t.q || [])[i], i >= 2 ? 8 : 3, i >= 2 ? 'Use the numbers in the table…' : 'Show your workings…', '내 답')}${wr.show[i] ? `<div class="ans r"><p><b>본보기</b></p><p lang="en">${a}</p>${tip ? `<p>${tip}</p>` : ''}</div>${i === 2 && ESF[x.id] ? wrC(ESF[x.id].C, 1) : ''}` : `<div><button type="button" class="b" data-a="wshow" data-v="${i}">답과 비교하기</button></div>`}</div>`).join('')}${labData(x)}${lookBox(x, 'data')}</form>` + foot;
  if (wSci(x)) return wrSci(x, o, t, head, foot);
  if (DGK[x.kind]) return head + `${x.sit ? `<div class="sum sec"><h2>상황</h2><p lang="en">${x.sit}</p></div>` : ''}<div class="qq" lang="en">${x.q}</div><p class="mu">${x.ko}</p><div class="sum sec"><h2>이 순서로 써 보세요</h2><ol>${DGEN.plan[x.kind].map(a => `<li>${a}</li>`).join('')}</ol><h3>쓰면 좋은 용어</h3><p lang="en">${x.k.map(esc).join(', ')}</p></div><p class="sm mu">앱이 만든 새 글감이라 정해진 본보기 답안은 없어요. 다 쓰고 나서 <b>글 살펴보기</b>로 빠진 것을 확인하세요.${x.sit ? ' 나라와 회사, 숫자는 지어낸 거예요.' : ''}</p><form id="wf" class="gap">${wrBox(x, 'e', t.e, 16, 'Write your answer here…', '내 글')}${lookBox(x, 'e')}</form>` + foot;
  if (x.kind === 'j') return head + `<div class="qq" lang="en">${x.q}</div><p class="mu">${x.ko}</p><div class="sum sec"><h2>먼저 한국어로 떠올려 보세요</h2><ul>${x.ask.map(a => `<li>${a}</li>`).join('')}</ul></div><p>순서는 <b>What?</b> 무슨 일 (약 80단어) → <b>So what?</b> 왜 중요하고 어떤 이론인지 (약 200단어) → <b>Now what?</b> 다음에는 (약 100단어)예요. 본보기는 없어요. 저마다 겪은 일이 달라서 정답이 하나가 아니거든요. 쓰는 법은 ‘성찰 일지 쓰기’ 단원에 있어요.</p><form id="wf" class="gap">${wrBox(x, 'e', t.e, 16, 'At first, I thought that…', '내 성찰')}${lookBox(x, 'e')}</form>` + foot;
  const step = wr.step, tabs = [['order', '1. 순서 맞추기', o.a && o.b], ['para', '2. 한 문단', o.p], ['essay', '3. 한 편', o.e], ['model', '시험 길이 본보기'], ['cmp', 'C와 A 비교']];
  const cs = wCase(x), top = head + `${csBox(cs)}<div class="qq" lang="en">${wQ(x)}</div><p class="mu">${x.ko}${cs ? ' 위의 사례를 근거로 쓰세요.' : ''}</p>${cs ? '<div class="row"><button type="button" class="b s" data-a="wcase">다른 사례로 바꾸기</button><span class="sm mu">회사와 나라는 지어낸 거예요. 쓴 글은 지워지지 않아요.</span></div>' : ''}${x.a10 && WR[x.a10] ? `<p class="sm mu">예전 NCUK 경제 기출(2017–18)은 한 문제가 (a) 10점 설명과 (b) 20점 평가로 나뉘었어요. 이 글이 (b)예요. <button class="b s" data-a="wgo" data-v="${x.a10}">(a) 10점도 풀기</button></p>` : ''}<div class="row" role="group" aria-label="연습 단계">${tabs.map(([k, n, d]) => `<button class="chip" data-a="wstep" data-v="${k}" aria-pressed="${step === k}">${n}${d ? ' ✓' : ''}</button>`).join('')}</div>`;
  if (step === 'order') {
    const P = x[wr.side], full = wr.pick.length === 4, ok = full && wr.pick.every((v, i) => v === i), first = wr.pick.findIndex((v, i) => v !== i);
    return top + `<div class="gap"><h2>${wr.side === 'A' ? '찬성 문단' : '반대 문단'} (${wr.side === 'A' ? 1 : 2} / 2)</h2><p>흩어진 네 문장을 순서대로 누르세요. <b>주장 → 이유 → 그래서 → 뜻</b>의 순서예요. This, As a result, therefore 같은 말이 단서예요.</p>
    ${wr.pick.length ? `<ol class="wp">${wr.pick.map((v, i) => `<li><span class="tag">${(wr.side === 'A' ? LAB : LABB)[i]}</span> <span lang="en">${esc(P[v][0])}</span>${ok ? `<small>${esc(P[v][1])}</small>` : ''}</li>`).join('')}</ol>` : ''}
    ${full ? `<div class="ans ${ok ? 'r' : 'x'}" role="status"><p><b>${ok ? '맞았어요. 문단이 자연스럽게 이어져요.' : `${first + 1}번째 문장부터 다시 볼까요?`}</b></p><p>${ok ? '소리 내어 한 번 읽어 보세요. 다음 단계에서 이런 문단을 직접 써요.' : ['첫 문장은 이 문단의 주장이에요. 앞에 다른 문장이 없어도 뜻이 통해야 해요.', '두 번째는 왜 그런지 설명을 시작하는 문장이에요.', '세 번째는 앞 문장 때문에 생기는 결과예요.', '마지막은 그래서 누구에게 어떤 뜻인지예요.'][first]}</p></div><div class="row">${ok ? (wr.side === 'A' ? '<button class="b p" data-a="wside" data-v="B" id="nx">반대 문단 하기</button>' : '<button class="b p" data-a="wstep" data-v="para" id="nx">한 문단 써 보기</button>') : `<button class="b p" data-a="wundo" data-v="${first}" id="nx">${first + 1}번째부터 다시</button>`}</div>` : `<div class="opt">${wr.pool.filter(v => !wr.pick.includes(v)).map(v => `<button data-a="wpick" data-v="${v}" lang="en">${esc(P[v][0])}</button>`).join('')}</div>${wr.pick.length ? '<div><button class="b s" data-a="wundo" data-v="-1">하나 되돌리기</button></div>' : ''}`}</div>` + foot;
  }
  if (step === 'para') return top + `<div class="gap"><h2>한 문단 쓰기</h2><p>찬성이든 반대든 <b>한쪽을 골라 네 문장</b>으로 써 보세요. 완벽하지 않아도 돼요. 막히면 아래 시작말을 이어서 쓰세요.</p><div class="sum sec"><h3>시작말</h3><p lang="en">1. One argument is that …<br>2. This is because …<br>3. As a result, …<br>4. Therefore, …</p><h3>쓰면 좋은 용어</h3><p lang="en">${x.k.join(', ')}</p></div>${more('무엇을 쓸지 모르겠으면', `${csUse(cs)}<h3>찬성 쪽</h3>${ideas(x.f)}<h3>반대 쪽</h3>${ideas(x.g)}`)}<form id="wf" class="gap">${wrBox(x, 'p', t.p, 7, 'One argument is that…', '내 문단 (40~80단어)')}${lookBox(x, 'p')}</form></div>` + foot;
  if (step === 'essay') return top + `<div class="gap"><h2>한 편 쓰기</h2><p>계획 4분, 쓰기 22분, 다시 읽기 4분이에요. 처음에는 시간에 얽매이지 않고 <b>150단어</b>부터, 익숙해지면 시간 안에 <b>250단어 이상</b>을 목표로 하세요.</p>
    <form id="wf" class="gap"><div class="gap" style="gap:10px"><h3>계획 (한국어로 써도 돼요)</h3>${['찬성 1', '찬성 2', '반대 1', '반대 2', '결론'].map((n, i) => `<label class="f pl"><span class="sm">${n}</span><input data-w="pl:${i}" id="w-pl-${i}" value="${esc((t.pl || [])[i] || '')}" autocomplete="off"></label>`).join('')}</div>${more('생각이 안 나면', `${csUse(cs)}<h3>찬성 쪽</h3>${ideas(x.f)}<h3>반대 쪽</h3>${ideas(x.g)}`)}${wrBox(x, 'e', t.e, 18, 'Introduction: define the key term…', '내 에세이')}${lookBox(x, 'e')}</form>${wrCk(x, 'e')}${wrBand(x)}</div>` + foot;
  const wrote = wc(t.p) + wc(t.e) >= 30;
  if (!wrote && !wr.show.m) return top + `<div class="start gap"><h3>먼저 써 보고 비교하면 훨씬 많이 남아요</h3><p>한 문단만 써도 괜찮아요. 급하게 확인해야 하면 바로 봐도 돼요.</p><div class="row"><button class="b p" data-a="wstep" data-v="para">한 문단 써 보기</button><button class="b" data-a="wshow" data-v="m">그래도 볼래요</button></div></div>` + foot;
  const F = ESF[x.id], pr = (h, L) => `<div class="sec"><h3>${h}</h3><p lang="en" style="line-height:1.75">${esc(Array.isArray(L) ? L.map(a => Array.isArray(a) ? a[0] : a).join(' ') : L)}</p></div>`, mine = wrote ? `<div class="ex"><h3>내가 쓴 글</h3><p lang="en" style="white-space:pre-wrap">${esc(t.e || t.p)}</p><p class="sm mu">본보기와 견주어 빠진 것 하나만 골라 고쳐 보세요.</p></div>` : '';
  if (step === 'cmp') return top + `<div class="gap" style="gap:26px"><div class="gap" style="gap:8px"><h2>같은 문제, 다른 점수</h2><p>C 수준의 답안은 틀린 말보다 <b>덜 이어진 말</b>이 많아요. 문장마다 왜 점수를 잃는지 먼저 생각해 보고 열어 보세요.</p></div>${wrC(F.C)}
    <div class="gap"><h2>A 답안은 이렇게 달라요</h2><p class="mu">첫 주장 하나를 네 문장으로 끝까지 이어 가요.</p>${wrPara(x.A, LAB)}</div><div class="sum sec"><h3>A 답안의 결론</h3><p lang="en">${esc(x.c)}</p><p class="sm mu">한쪽을 고르고, 언제 그런지 조건을 달았어요.</p></div>
    <div class="gap"><h2>C에서 A로 가는 네 가지</h2><div style="overflow-x:auto"><table class="tt dt"><thead><tr><th scope="col">보는 것</th><th scope="col">C 답안</th><th scope="col">A 답안</th></tr></thead><tbody>${[['개념', '이름만 쓰거나 뜻이 헐거워요', '용어를 정확히 쓰고 바로 써먹어요'], ['적용', '어느 회사, 어느 나라에나 맞는 말', '문제의 상황에만 맞는 예와 숫자'], ['분석', '원인 다음에 바로 결론', '그래서를 두세 번 이어요'], ['평가', '장단점이 있다로 끝나요', '한쪽을 고르고 조건을 달아요']].map(r => `<tr><th scope="row">${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table></div></div>
    <div class="row"><button class="b p" data-a="wstep" data-v="model">A 답안 전체 보기</button><button class="b" data-a="wstep" data-v="essay">내 글 고치러 가기</button></div>${mine}${GNOTE}</div>` + foot;
  const all = [x.i, ...x.A.map(a => a[0]), ...F.A2, ...x.B.map(a => a[0]), ...F.B2, x.c].join(' ');
  return top + `<div class="gap" style="gap:22px"><div class="gap" style="gap:8px"><h2>시험 길이 본보기</h2><p>${wc(all)}단어예요. 서론, 찬성 두 문단, 반대 두 문단, 결론으로 30분 안에 쓸 수 있는 길이예요. 외우지 말고 <b>문단마다 무엇을 하는지</b> 보세요.</p>${cs ? '<p><b>이 본보기는 사례를 넣기 전의 뼈대예요.</b> 시험에서는 아래처럼 사례의 이름과 숫자를 넣어야 점수가 더 올라요.</p>' : ''}</div>${csUse(cs)}${LV20(x)}${pr('서론: 뜻부터', x.i)}${pr('찬성 1', x.A)}${pr('찬성 2', F.A2)}${pr('반대 1', x.B)}${pr('반대 2', F.B2)}<div class="sum sec"><h3>결론: 고르고 조건 달기</h3><p lang="en" style="line-height:1.75">${esc(x.c)}</p></div>${more('문장마다 한국어 뜻과 역할 보기', `<h3>찬성 1</h3>${wrPara(x.A, LAB)}<h3>반대 1</h3>${wrPara(x.B, LABB)}`)}<div class="row"><button class="b p" data-a="wstep" data-v="cmp">C와 A 비교하기</button></div>${mine}${GNOTE}</div>` + foot;
}
// 20점의 세 단계. 예전 NCUK 경제 기출(2017-18)의 (b) 채점표를 우리말로 간추렸다
const BAND = [['15~20점', '짜임새가 있고, 근거로 받친 판단이 있어요. 주장의 한계까지 따져요.'], ['8~14점', '대체로 맞게 분석했어요. 결론은 있지만 근거가 약해요.'], ['1~7점', '맞는 말이 있지만 이어지지 않아요. 평가가 거의 없어요.']];
const LV20 = x => `<div class="ex"><h3>20점은 이렇게 나뉘어요</h3><div style="overflow-x:auto"><table class="tt"><tbody>${BAND.map(([a, b]) => `<tr><th scope="row" style="white-space:nowrap">${a}</th><td style="text-align:left">${b}</td></tr>`).join('')}</tbody></table></div><p class="sm mu">2017–18년 NCUK 경제 기출의 채점표를 간추린 거예요. ${x.s === 'biz' ? '경영의 채점표는 다를 수 있어요. ' : ''}지금 쓰는 채점표는 센터에서 꼭 확인하세요.</p></div>`;
const wrBand = x => { const v = (S.wr[x.id] || {}).bd; return `<div class="ex"><h3>몇 점쯤일까?</h3><p class="sm mu">20점 가운데 내 글이 어디에 있는지 골라 보세요. 다음에 쓸 때 견줄 수 있게 남겨 둬요.</p>${BAND.map(([a, b], i) => `<button type="button" class="ckb" data-a="wband" data-v="${i}" aria-pressed="${v === i}"><span aria-hidden="true">${v === i ? '☑' : '☐'}</span> <b>${a}</b> ${b}</button>`).join('')}</div>`; };
const GNOTE = '<p class="sm mu">C와 A는 이 앱이 흔한 채점 기준에 맞춰 잡은 어림이에요. 센터의 공식 등급이 아니니, 받은 채점 기준과 꼭 견주어 보세요.</p>';
// C 답안: 문장마다 까닭을 열어 본다. all이면 바로 보여 준다
const wrC = (C, all) => `<div class="ex"><h3>C 수준의 답안</h3><p class="sm mu">중요한 문장만 줄여 놓은 거예요.</p><ol class="wp">${C.map(([a, b]) => `<li><span lang="en">${esc(a)}</span>${all ? `<p class="sm" style="margin-top:4px">${b}</p>` : `<details><summary class="sm">왜 점수를 잃을까?</summary><p>${b}</p></details>`}</li>`).join('')}</ol></div>`;
/* 과학 쓰기: 1 한국어 요점에 맞는 영어 문장 고르기 → 2 직접 쓰고 6점 기준으로 채점 → 본보기, C와 A 비교 */
function wrSci(x, o, t, head, foot) {
  const step = wr.step, N = x.pt.length, tabs = [['order', '1. 문장 맞추기', o.a], ['essay', '2. 직접 쓰기', o.e], ['model', '본보기'], ['cmp', 'C와 A 비교']];
  const top = head + `<div class="qq" lang="en">${x.q}</div><p class="mu">${x.ko}</p>${x.tb ? table(x.tb) : ''}${x.b20 ? `<p class="sm mu">이 글이 (a)예요. <button class="b s" data-a="wgo" data-v="${x.b20}">이어지는 (b) 20점 에세이</button></p>` : ''}<div class="row" role="group" aria-label="연습 단계">${tabs.map(([k, n, d]) => `<button class="chip" data-a="wstep" data-v="${k}" aria-pressed="${step === k}">${n}${d ? ' ✓' : ''}</button>`).join('')}</div>`;
  if (step === 'order') {
    const n = wr.pick.length;
    return top + `<div class="gap"><h2>${n < N ? `${n + 1} / ${N}` : '문장 완성'}</h2><p>한국어 요점에 맞는 영어 문장을 고르세요. 다 이으면 ${wM(x)}점짜리 답안이 돼요.</p>${n ? `<ol class="wp">${wr.pick.map(v => `<li><span lang="en">${esc(x.pt[v][0])}</span><small>${x.pt[v][1]}</small></li>`).join('')}</ol>` : ''}
    ${n < N ? `<div class="start"><p><b>${x.pt[n][1]}</b></p></div>${wr.bad >= 0 ? '<div class="ans x" role="status"><p><b>그 문장은 다른 자리예요.</b> 요점의 단어가 영어 문장에 있는지 찾아보세요.</p></div>' : ''}<div class="opt">${wr.pool.filter(v => !wr.pick.includes(v)).map(v => `<button data-a="wpick" data-v="${v}" lang="en">${esc(x.pt[v][0])}</button>`).join('')}</div>` : '<div class="ans r" role="status"><p><b>다 이었어요.</b></p><p>처음부터 소리 내어 한 번 읽고, 이제 안 보고 써 보세요.</p></div><div class="row"><button class="b p" data-a="wstep" data-v="essay" id="nx">직접 써 보기</button></div>'}</div>` + foot;
  }
  if (step === 'essay') return top + `<div class="gap"><h2>직접 쓰기</h2><p>${{ t: '10점이면 <b>내용 다섯 개를 까닭까지</b> 써야 해요. 뜻 → 그래프의 움직임 → 까닭 → 결과 순서예요. 판단은 (b)에서 하니까 여기서는 안 써도 돼요. 그래프가 필요한 문제는 노트에 먼저 그리세요.', x: '6점이면 <b>내용 여섯 개</b>가 필요해요. 순서대로, because와 so로 이어 쓰세요.', p: '다른 사람이 <b>그대로 따라 할 수 있게</b> 쓰세요. 바꾸는 것, 재는 것, 똑같이 둘 것, 절차, 되풀이, 안전 순서예요.', v: '표의 <b>숫자</b>를 넣어 흐름을 쓰고, 까닭을 설명하고, 한계나 개선점까지 가세요.' }[x.kind]}</p>${more('쓰면 좋은 용어 보기', `<p lang="en">${x.k.join(', ')}</p>`)}<form id="wf" class="gap">${wrBox(x, 'e', t.e, 11, 'Write in full sentences…', x.kind === 't' ? '내 답안 (80~150단어)' : '내 답안 (80~130단어)')}${lookBox(x, 'e')}</form>${wr.show.k ? wrCk(x, 'e') : '<div><button type="button" class="b" data-a="wshow" data-v="k">채점 기준으로 점수 매기기</button></div>'}</div>` + foot;
  const wrote = wc(t.e) >= 20, mine = wrote ? `<div class="ex"><h3>내가 쓴 글</h3><p lang="en" style="white-space:pre-wrap">${esc(t.e)}</p></div>` : '';
  if (!wrote && !wr.show.m) return top + `<div class="start gap"><h3>먼저 써 보고 비교하면 훨씬 많이 남아요</h3><p>세 문장만 써도 괜찮아요. 급하면 바로 봐도 돼요.</p><div class="row"><button class="b p" data-a="wstep" data-v="essay">직접 써 보기</button><button class="b" data-a="wshow" data-v="m">그래도 볼래요</button></div></div>` + foot;
  if (step === 'cmp') return top + `<div class="gap" style="gap:26px"><div class="gap" style="gap:8px"><h2>같은 문제, 다른 점수</h2><p>문장마다 왜 점수를 잃는지 먼저 생각해 보고 열어 보세요.</p></div>${wrC(x.C)}<div class="gap"><h2>A 답안은 이렇게 달라요</h2><p class="mu">줄마다 ${x.mk || 1}점이 되는 내용이 하나씩 있고, 앞뒤가 까닭으로 이어져요.</p><ol class="wp">${x.pt.map(p => `<li><span lang="en">${esc(p[0])}</span><small>${p[1]}</small></li>`).join('')}</ol></div>${mine}${GNOTE}</div>` + foot;
  const all = x.pt.map(p => p[0]).join(' ');
  return top + `<div class="gap" style="gap:22px"><h2>본보기 <span class="sm mu" style="font-weight:500">${wc(all)}단어</span></h2><div class="sec"><p lang="en" style="line-height:1.75">${esc(all)}</p></div>${more('문장마다 요점 보기', `<ol class="wp">${x.pt.map(p => `<li><span lang="en">${esc(p[0])}</span><small>${p[1]}</small></li>`).join('')}</ol>`)}<div class="row"><button class="b p" data-a="wstep" data-v="cmp">C와 A 비교하기</button></div>${mine}${GNOTE}</div>` + foot;
}
const wrCk = (x, k) => { const c = (S.wr[x.id] || {}).ck || []; if (wSci(x)) return `<div class="ex"><h3>채점 기준 <span class="tn">${c.length * (x.mk || 1)} / ${wM(x)}점</span></h3>${x.mk ? `<p class="sm mu">한 줄에 ${x.mk}점이에요. 까닭까지 이어 썼을 때만 누르세요.</p>` : ''}<p class="sm mu">내 글에 <b>실제로 쓴 것만</b> 누르세요. 표현이 달라도 뜻이 같으면 점수를 줘요.</p>${x.pt.map((p, i) => `<button type="button" class="ckb" data-a="wck" data-v="${i}" aria-pressed="${c.includes(i)}"><span aria-hidden="true">${c.includes(i) ? '☑' : '☐'}</span> ${p[1]}</button>`).join('')}</div>`; return `<div class="ex"><h3>스스로 점검하기 <span class="sm mu">${c.length} / ${CK[k].length}</span></h3>${CK[k].map((s, i) => `<button type="button" class="ckb" data-a="wck" data-v="${i}" aria-pressed="${c.includes(i)}"><span aria-hidden="true">${c.includes(i) ? '☑' : '☐'}</span> ${s}</button>`).join('')}</div>`; };
const wrSubs = () => SK.filter(s => ESSAYS.some(x => x.s === s));
function wrList() {
  if (wr.s !== 'all' && !wrSubs().includes(wr.s)) wr.s = 'all'; const E = ES().concat(extraWriting.filter(x=>SK.includes(x.s))).filter(x => wr.s === 'all' || x.s === wr.s); if (!E.some(x => x.kind === wr.k)) wr.k = (E[0] || { kind: 'e' }).kind;
  const L = E.filter(x => (labFilter!=='all'||x.kind === wr.k) && inR(BY[x.u[0]]) && (labFilter==='all'||(labFilter==='plus'?x.id.startsWith('lab'):labState(x)===labFilter))), ready = x => x.u.some(u => okd(BY[u])), at = x => UNITS.indexOf(BY[x.u[0]]), grp = labFilter!=='all' ? Object.entries(KIND).map(([kind,label])=>[label,L.filter(x=>x.kind===kind)]).filter(x=>x[1].length) : wr.k === 'j' ? [['', L]] : [['배운 단원', L.filter(ready)]].concat(wrSubs().flatMap(s => [1, 2].map(m => [`${SUBJECTS[s].ko} ${semN(s, m)}`, L.filter(x => !ready(x) && x.s === s && BY[x.u[0]].sem === m)]))).filter(g => g[1].length).map(([t, g]) => [t, g.slice().sort((a, b) => at(a) - at(b))]), n = Object.values(S.wr).filter(o => o.e || o.p).length;
  return `<section class="w gap" style="gap:26px"><div class="gap" style="gap:8px"><h1>글쓰기 연습</h1><p>${wrSubs().map(s => SUBJECTS[s].ko).join(', ')}에서는 아는 것을 <b>영어로 써야</b> 점수가 돼요. 문장 맞추기부터 시작해서 직접 쓰고, C 답안과 A 답안을 견주어 봐요.</p><p class="sm mu">프로그램은 단어 수나 연결어처럼 셀 수 있는 것만 봐 줘요. 내용이 맞는지는 본보기와 비교하거나 선생님께 보여 주세요.${n ? ` 지금까지 ${n}편을 썼어요.` : ''}</p></div>
  ${deCard()}
  <div class="gap" style="gap:10px">${wrSubs().length > 1 ? `<div class="row" role="group" aria-label="과목">${[['all', '전체']].concat(wrSubs().map(s => [s, SUBJECTS[s].ko])).map(([k, t]) => `<button class="chip" data-a="wsub" data-v="${k}" aria-pressed="${wr.s === k}">${t}</button>`).join('')}</div>` : ''}<div class="row" role="group" aria-label="종류">${Object.entries(KIND).filter(([k]) => E.some(x => x.kind === k)).map(([k, t]) => `<button class="chip" data-a="wkind" data-v="${k}" aria-pressed="${labFilter==="all" && wr.k === k}">${t} ${E.filter(x => x.kind === k && inR(BY[x.u[0]])).length}</button>`).join('')}</div>${wr.k === 'j' ? '<p class="sm mu">경영 성찰 일지의 학습 성과(LO)마다 하나씩이에요. 실제 과제는 센터의 안내를 따르세요.</p>' : ''}${rngN()}</div>
  ${labKinds(L)}${grp.map(([t, g]) => `<div>${t ? `<h2>${t} <span class="sm mu" style="font-weight:500">${g.length}개</span></h2>` : ''}${g.map(x => { const d = wrDone(x), c = d.filter(Boolean).length; return `<div class="un ${x.s}"><span class="dot ${c === d.length ? 'full' : c || wrAny(txt[x.id]) ? 'half' : ''}" role="img" aria-label="${c === d.length ? '끝냄' : c || wrAny(txt[x.id]) ? '쓰는 중' : '아직 안 함'}"></span><div><h3>${x.id.startsWith('lab')?'새 연습 · ':''}${x.t}</h3><p class="sm mu"><span class="nm">${nmW(x.s)}</span>${x.kind === 'j' ? '' : ` · ${BY[x.u[0]].t}`} · ${wM(x) ? `<b>${wM(x)}점</b> · ` : ''}<span lang="en">${x.q}</span>${d.length > 1 && c ? ` · ${c}/${d.length}단계` : ''}</p></div><button class="b s" data-a="wgo" data-v="${x.id}">${labState(x)==='draft'?'이어 쓰기':labState(x)==='done'?'다시 보기':'열기'}</button></div>`; }).join('')}</div>`).join('')}${phrases()}</section>`;
}
const wrMeta = o => { S.wr[wr.id] = Object.assign({}, S.wr[wr.id], o, { d: day() }); save(); };
const wrVal = f => { const t = txt[wr.id] || {}, [a, i] = f.split(':'); return (i !== undefined ? (t[a] || [])[+i] : t[a]) || ''; };
const wrOut = h => { wr.out = h; const e = document.getElementById('wout'); if (e) { e.innerHTML = h; e.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } };
let labFilter='all';
const labState=x=>S.wr[x.id]?.e?'done':wrAny(txt[x.id])||wrDone(x).some(Boolean)||txt[x.id]?.pl?.some(Boolean)?'draft':'new';
function labKinds(L){
  if(labFilter==='plus')labFilter='all';
  const cols=[['all','종류별 보기'],['draft','쓰는 중'],['new','시작 전'],['done','작성 완료']];
  const d=L.filter(x=>labState(x)==='draft').sort((a,b)=>(txt[b.id]?.at||0)-(txt[a.id]?.at||0))[0];
  return `<div class="mock gap"><h2>내 글 연습</h2><p class="sm mu">진행 상태를 고르면 위에서 선택한 과목의 모든 글쓰기 종류를 모아 보여 줘요.</p><div class="row">${cols.map(([k,t])=>`<button class="chip" data-a="labfilter" data-v="${k}" aria-pressed="${labFilter===k}">${t}</button>`).join('')}</div>
    ${L.length?`<p class="sm mu">현재 목록 ${L.length}개 · 작성 완료 ${L.filter(x=>labState(x)==='done').length}개</p>${d?`<div><button class="b p" data-a="wgo" data-v="${d.id}">이어서 쓰기 · ${d.t}</button></div>`:''}`:'<p>해당 글감이 없어요. 종류를 바꾸거나 전체를 선택하세요.</p>'}</div>`;
}
const labText=(x,f)=>x.kind==='d'?x.qs.map((_,i)=>wrVal('q:'+i)).join('\n\n'):wrVal(f);
function labHelp(x){
  const a=x.kind==='j'?['경험','What happened?','I noticed that …','해석','What did you learn?','This changed how I …','행동','What will you do differently?','Next time, I will …']:
    x.kind==='d'||x.tb?['수치','Compare two figures.','The figure rose from … to …','해석','Explain the difference.','One reason may be …','한계','What is missing?','The figures do not tell us …']:
    x.kind==='e'||/^g(ev|ds|cm|an|rc)$/.test(x.kind)?['주장','Give one clear point.','One possible benefit is …','반론','What could change the result?','However, this depends on …','판단','Weigh up both sides.','Overall, I would argue that …']:
    ['핵심','Name the key idea.','The main factor is …','이유','Explain why it matters.','This happens because …','결과','Link back to the question.','As a result, …'];
  return `<details class="more"><summary>막힐 때 보는 영어 문장 시작법</summary><div class="gap">${[0,3,6].map(i=>`<div><b>${a[i]}</b><p class="sm mu" lang="en">${a[i+1]}</p><p lang="en">${a[i+2]}</p></div>`).join('')}</div></details>`;
}
function labCompare(f){
  const x=WR[wr.id],old=txt[wr.id]?.drafts?.[f], now=labText(x,f);
  if(!old)return '<p class="sm mu">수정하기 전에 초안을 한 번 보관하세요. 지금 쓰는 답과 따로 남아요.</p>';
  const block=(label,t)=>`<div class="ex" style="min-width:0"><b>${label} · ${wc(t)}단어</b><p style="white-space:pre-wrap;overflow-wrap:anywhere" lang="en">${esc(t)}</p></div>`;
  return `<div class="gap" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr))">${block('보관한 초안',old)}${block('지금 글',now)}</div>
    <p class="sm">${old===now?'아직 바뀐 문장이 없어요.':`단어 수 변화 ${wc(now)-wc(old)>0?'+':''}${wc(now)-wc(old)}개 · 근거가 더 구체적이 됐는지 읽어 보세요.`}</p>`;
}
function labTools(x,f){
  const has=txt[x.id]?.drafts?.[f];
  return `<div class="gap"><div class="row">${has?'':`<button type="button" class="b s" data-a="labkeep" data-v="${f}">초안 보관</button>`}<button type="button" class="b s" data-a="labcompare" data-v="${f}">초안과 비교</button></div>
    <div id="labdiff" class="gap" role="status">${has?'<p class="sm mu">초안이 남아 있어요. 고친 뒤 비교를 눌러 보세요.</p>':'<p class="sm mu">첫 초안 하나를 따로 보관하고, 입력 칸에서 계속 고칠 수 있어요.</p>'}</div></div>`;
}
function labData(x){
  const scores=S.wr[x.id]?.marks||{}, keys=x.qs.map((row,i)=>i).filter(i=>wr.show[i]||scores[i]!=null);
  const sum=keys.reduce((n,i)=>n+(scores[i]||0),0);
  return `<div class="ex"><h3>자료 해석 자가 채점 · ${sum} / ${wM(x)}점</h3><p class="sm mu">답과 비교하기를 누른 뒤 직접 점수를 골라요. 채점한 문항 ${keys.filter(i=>scores[i]!=null).length}/${x.qs.length}</p>
    ${keys.map(i=>{const n=+(x.qs[i][0].match(/\((\d+)\)/)||[0,0])[1];return `<div class="row"><b>${i+1}번</b>${Array.from({length:n+1},(_,v)=>`<button type="button" class="chip" data-a="labscore" data-v="${i}|${v}" aria-pressed="${scores[i]===v}">${v}점</button>`).join('')}</div>`}).join('')}</div>`;
}
const labActs={
  labfilter(k){labFilter=k;render();},
  labscore(v){
    const [i,n]=v.split('|').map(Number),marks={...S.wr[wr.id]?.marks};
    if(marks[i]===n)delete marks[i];else marks[i]=n;
    wrMeta({marks});const y=scrollY;render();scrollTo(0,y);
  },
  labkeep(f){
    const t=txt[wr.id],value=labText(WR[wr.id],f),box=document.getElementById('labdiff');
    if(!value.trim()){box.textContent='먼저 답을 입력하세요.';return;}
    const a=t.drafts||(t.drafts={});if(!a[f]){a[f]=value;t.at=Date.now();wrLocal();wrPush(wr.id);}
    app.querySelector('[data-a=labkeep]')?.remove();
    box.textContent='첫 초안을 보관했어요. 입력 칸에서 고친 다음 비교를 눌러 보세요.';
  },
  labcompare(f){document.getElementById('labdiff').innerHTML=labCompare(f);}
};
function labFeedback(x){
  const rows=x.qs.map(([q],i)=>{
    const a=wrVal('q:'+i).trim();
    const calc=/calculate|compute|work out|find the|recalculate/i.test(q);
    const tip=!a?'빈칸이에요. 묻는 내용을 한 줄로 적어 보세요.':calc&&!/\d/.test(a)?'숫자가 안 보여요. 식과 단위를 확인하세요.':calc?'계산식, 반올림, 단위를 본보기와 비교하세요.':!/\d/.test(a)?'표에서 주장에 맞는 숫자를 찾아 보세요.':/evaluate|assess|recommend|discuss/i.test(q)?'수치에 근거한 판단과 그 판단이 달라질 조건을 확인하세요.':'표의 변화와 그 이유를 한 문장으로 이어 보세요.';
    return `<li><b>${i+1}번 · ${wc(a)}단어</b> ${tip}</li>`;
  });
  return `<div class="ex"><h3>문항별 점검</h3><ul>${rows.join('')}</ul><p class="sm mu">답의 정확성은 본보기와 비교해 주세요.</p></div>`;
}
const WACT = {
  ...labActs,
  penReset(){
    const id=wr.id;
    if(!WR[id]||!document.getElementById('wclk'))return;
    lvAsk(()=>{
      if(wr.id!==id)return;
      clearTimeout(wrT[id]);delete wrT[id];
      penRun=null;
      const old=txt[id]||{};
      txt[id]={at:Math.max(Date.now(),(Number(old.at)||0)+1),cv:old.cv||0};
      delete S.wr[id];
      wrOpen(id,wr.step);wrLocal();save();wrPush(id);
      render();document.getElementById('penButton')?.focus({preventScroll:true});
    },null,'penReset');
  },
  dego() { const id = deNow(); if (!id) return; if (WR[id]) return ACT.wgo(id); if (ordStop('eng')) return; go('eng'); window.ENG_MOD.act('write:' + id, render); }, denew() { const y = scrollY; deNew(); render(); scrollTo(0, y); app.querySelector('[data-a=dego]')?.focus({ preventScroll: true }); }, dnp(v) { dnSet({ p: +v }, `[data-a=dnp][data-v="${+v}"]`); },
  wgo(v) { ses = null; wrOpen(v); go('write'); scrollTo(0, 0); }, wback() { wrDirty = 0; wr.id = ''; render(); scrollTo(0, 0); }, wkind(v) { labFilter='all'; wr.k = v; render(); }, wsub(v) { wr.s = v; render(); },
  wstep(v) { wr.step = v; wr.out = ''; if (v === 'order') { wr.side = 'A'; wr.pick = []; wr.bad = -1; wr.pool = mix([...Array(wN(WR[wr.id])).keys()]); } render(); const c = app.querySelector(`.chip[data-a=wstep][data-v=${v}]`); c?.focus({ preventScroll: true }); if (c && c.getBoundingClientRect().top < 0) c.scrollIntoView({ block: 'start' }); },
  wside(v) { wr.side = v; wr.pick = []; wr.pool = mix([0, 1, 2, 3]); render(); },
  wpick(v) {
    if (wSci(WR[wr.id])) { if (+v === wr.pick.length) { wr.pick.push(+v); wr.bad = -1; if (wr.pick.length === wN(WR[wr.id])) wrMeta({ a: 1 }); } else wr.bad = +v; const y = scrollY; render(); scrollTo(0, y); (document.getElementById('nx') || app.querySelector('[data-a=wpick]'))?.focus({ preventScroll: true }); return; }
    wr.pick.push(+v); if (wr.pick.length === 4 && wr.pick.every((x, i) => x === i)) wrMeta({ [wr.side.toLowerCase()]: 1 }); render(); (document.getElementById('nx') || app.querySelector('[data-a=wpick]'))?.focus({ preventScroll: true }); },
  wundo(v) { wr.pick = wr.pick.slice(0, +v < 0 ? -1 : +v); render(); app.querySelector('[data-a=wpick]')?.focus({ preventScroll: true }); },
  wshow(v) { wr.show[v] = 1; render(); }, wtime() { if(penRun)penStop();else penStart(); clock2(); },
  wck(v) { const c = ((S.wr[wr.id] || {}).ck || []).slice(), i = c.indexOf(+v); i < 0 ? c.push(+v) : c.splice(i, 1); wrMeta({ ck: c }); render(); app.querySelector(`[data-a=wck][data-v="${v}"]`)?.focus({ preventScroll: true }); },
  wcase() { const t = txt[wr.id] = txt[wr.id] || {}; t.cv = +(t.cv || 0) + 1; t.at = Date.now(); wrLocal(); wrPush(wr.id); const y = scrollY; render(); scrollTo(0, y); app.querySelector('[data-a=wcase]')?.focus({ preventScroll: true }); },
  wband(v) { wrMeta({ bd: (S.wr[wr.id] || {}).bd === +v ? null : +v }); const y = scrollY; render(); scrollTo(0, y); app.querySelector(`[data-a=wband][data-v="${v}"]`)?.focus({ preventScroll: true }); },
  wlook(f) {
    const x = WR[wr.id], t = labText(x,f); if(x.kind==="d") return wrOut(labFeedback(x)); if (wc(t) < 10) return wrOut('<p class="mu">아직 살펴볼 글이 짧아요. 두 문장만 더 써 보세요.</p>');
    const L = wrLook({ ...x, full: f === 'e' && x.kind === 'e', min: f === 'e' ? x.kind==='e'?150:80 : 40 }, t);
    wrOut(`<div class="ex"><h3>셀 수 있는 것 살펴보기</h3><ul class="lk">${L.map(([ok, s]) => `<li class="${ok ? 'y' : 'n'}"><b>${ok ? '좋아요' : '고쳐요'}</b> ${s}</li>`).join('')}</ul><p class="sm mu">점수가 아니에요. 단어를 넣었는지만 세니까, 뜻이 맞는지는 본보기와 비교해 보세요.</p></div>`);
  },
  wdone(f) {
    const x = WR[wr.id], t = labText(x,f);
    if(x.kind==='d'){
      const missing=x.qs.map((q,i)=>wrVal('q:'+i).trim()?0:i+1).filter(Boolean);
      if(missing.length)return wrOut(`<p>아직 비어 있는 답이 있어요. ${missing.join(', ')}번을 작성해 주세요.</p>`);
    } else if (wc(t) < 20) return wrOut('<p class="mu">20단어 이상 쓰면 끝낸 것으로 표시할게요. 조금만 더 써 보세요.</p>');
    const spent=penFinish(f),m=spent?Math.min(60,Math.max(1,Math.round(spent/60000))):0;
    if(m&&!S.tm){const L=S.log[day()]||(S.log[day()]={});L[x.s]=(L[x.s]||0)+m;}
    wrDirty = 0; wrLocal(); wrPush(x.id); wrMeta({ [f === 'p' ? 'p' : 'e']: 1 });
    wrOut(`<div class="ans r"><p><b>${spent?penFmt(spent)+' 동안 ':''}${wc(t)}단어를 썼어요.</b></p><p>${x.kind === 'j' ? '하루 뒤에 다시 읽고 한 문장만 고쳐 보세요.' : x.kind === 'd' ? '본보기와 비교해서 빠뜨린 숫자가 있는지 보세요.' : wSci(x) ? '이제 채점 기준을 열고 한 줄씩 점수를 매겨 보세요.' : f === 'p' ? '이제 본보기와 비교해 보고, 다음에는 반대쪽 문단도 써 보세요.' : '본보기와 비교해서 빠진 것 하나만 골라 고쳐 보세요.'}</p>${x.kind === 'e' ? `<div class="row"><button type="button" class="b" data-a="wstep" data-v="model">본보기와 비교하기</button>${f === 'p' ? '<button type="button" class="b" data-a="wstep" data-v="essay">한 편 쓰러 가기</button>' : ''}</div>` : ''}</div>`);
    document.querySelectorAll('[data-a=wstep]').forEach(b => { if (b.dataset.v === (f === 'p' ? 'para' : 'essay') && b.classList.contains('chip') && !b.textContent.includes('✓')) b.textContent += ' ✓'; });
  },
  async wrcopy(f) {
    const x = WR[wr.id], t = x.kind === 'd' ? x.qs.map((q, i) => `${i + 1}. ${q[0]}\n${wrVal('q:' + i)}`).join('\n\n') : wrVal(f); if (wc(labText(x,f)) < 10) return wrOut('<p class="mu">복사할 글이 아직 짧아요.</p>');
    const m = `NCUK IFY ${SUBJECTS[x.s].en} ${KIND[x.kind]} 연습으로 내가 직접 쓴 글이야. 한국어로 첨삭해 줘.\n1. 잘한 점 두 가지\n2. ${x.kind === 'j' ? '성찰의 깊이(경험, 이론 연결, 다음 행동)' : /chem|bio/.test(x.s) ? '과학 개념, 설명의 순서, 정확한 용어, 자료 사용' : '지식, 적용, 분석, 평가'}에서 고칠 점\n3. 문법이 틀린 문장(최대 다섯 개)과 이유\n4. 다음에 연습할 것 하나\n글을 대신 다시 써 주지는 말고, 내가 고칠 수 있게 힌트를 줘.\n\n[문제]\n${x.kind === 'e' && wCase(x) ? '사례: ' + wCase(x).t + '\n' : ''}${x.q}\n${x.tb ? x.tb.map(r => r.join(' | ')).join('\n') + '\n' : ''}\n[내 글]\n${t}`;
    let ok = 0; try { ok = await Promise.race([navigator.clipboard.writeText(m).then(() => 1), new Promise(r => setTimeout(r, 1500, 0))]); } catch (e) {}
    wrOut(ok ? '<div class="ans r"><p><b>복사했어요.</b></p><p>Claude나 ChatGPT 같은 AI와의 대화, 또는 선생님께 보내는 메일에 붙여 넣으세요.</p></div>' : '<div class="ex"><p><b>자동으로 복사하지 못했어요.</b> 아래 글을 직접 복사하세요.</p><textarea id="wm" rows="8" readonly aria-label="복사할 글"></textarea></div>');
    if (!ok) { const e = document.getElementById('wm'); e.value = m; e.focus(); e.select(); }
  }
};
/* ---------- 공부법 ---------- S.how: 첫 일주일에서 끝낸 날 번호 */
let hws = 'math';
const howB = b => b ? `<button class="b s" data-a="${b[1]}" data-v="${b[2]}">${b[0]}</button>` : '';
const howBox = () => studied().length < 3 ? `<div class="mock row" style="justify-content:space-between;max-width:none"><div style="flex:1 1 260px"><h2 style="font-size:21px">어떻게 공부해야 할지 모르겠다면</h2><p>공부가 처음인 사람을 위한 첫 일주일과 과목별 방법을 정리했어요.</p></div><button class="b" data-a="go" data-v="how">공부법 보기</button></div>` : '';
function howView() {
  const H = HOW, n = S.how.length, nx = H.week.findIndex((_, i) => !S.how.includes(i)), [t, L, b] = H.sub[hws], card = ([h, p]) => `<div class="hwc"><h3>${h}</h3><p>${p}</p></div>`;
  return `<section class="w gap" style="gap:44px">${backB()}<div class="gap" style="gap:8px"><h1>공부법</h1><p>공부를 못하는 게 아니라 방법을 배운 적이 없는 걸 수 있어요. 다 지키려고 하지 말고, <b>오늘 하나만</b> 골라서 해 보세요.</p></div>
  <div class="gap"><h2>이 세 가지가 가장 중요해요</h2><div class="hw3">${H.core.map(([h, p, b], i) => `<div class="mock gap"><span class="hwn" aria-hidden="true">${i + 1}</span><h3 style="font-size:20px">${h}</h3><p>${p}</p><div>${howB(b)}</div></div>`).join('')}</div></div>
  <div class="gap"><div><h2>첫 일주일</h2><p class="mu">공부를 해 본 적이 없다면 이대로만 하세요. 하루를 건너뛰었으면 그다음 날 이어서 하면 돼요.</p></div><div>${H.week.map(([h, p, b], i) => { const ok = S.how.includes(i); return `<div class="un re${i === nx ? ' hwx' : ''}"><span class="dot ${ok ? 'full' : ''}" role="img" aria-label="${ok ? '했어요' : '아직'}"></span><div><h3>${i + 1}일째. ${h}</h3><p class="sm mu">${p}</p></div><div class="row">${ok ? '' : howB(b)}<button class="b s" data-a="howd" data-v="${i}">${ok ? '되돌리기' : '했어요'}</button></div></div>`; }).join('')}</div>${n >= 7 ? '<div class="ans r"><p><b>첫 일주일을 끝냈어요.</b> 이제 오늘 탭의 순서대로 하면 돼요. 가장 어려운 고비를 넘겼어요.</p></div>' : ''}</div>
  <div class="gap"><div><h2>25분 한 칸을 쓰는 법</h2><p class="mu">시간이 정확하지 않아도 돼요. 마지막 3분만은 꼭 남기세요.</p></div><ol class="hwt">${H.block.map(([a, h, p]) => `<li><b class="tn">${a}</b><div><h3>${h}</h3><p>${p}</p></div></li>`).join('')}</ol></div>
  <div class="gap"><h2>과목마다 방법이 달라요</h2><div class="row" role="group" aria-label="과목">${SK.map(s => `<button class="chip" data-a="hows" data-v="${s}" aria-pressed="${hws === s}">${nmW(s)}</button>`).join('')}</div><div class="${hws} gap"><p style="font-size:21px"><b class="nm">${t}</b></p>${L.map(card).join('')}<div>${howB(b)}</div></div></div>
  <div class="gap"><h2>언제 무엇을 할까</h2><div class="hw3">${H.time.map(([h, l]) => `<div class="hwc"><h3>${h}</h3><ul>${l.map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div></div>
  <div class="gap" style="gap:4px"><h2>이럴 때는 이렇게</h2>${H.stuck.map(([h, p]) => `<details class="hwd"><summary><b>${h}</b></summary><p>${p}</p></details>`).join('')}</div>
  <div class="mis sec"><h2>열심히 한 것 같지만 효과가 적은 것</h2>${H.no.map(([h, p]) => `<p><b>${h}</b><br>${p}</p>`).join('')}</div>
  <p class="sm mu">떠올리기와 나눠서 복습하기는 여러 연구에서 효과가 확인된 방법이에요. 시간과 횟수는 이 앱이 정한 제안이니 나에게 맞게 바꿔도 돼요.</p></section>`;
}
/* ---------- 예습 ----------
   S.cl[]: 수업 {id, u 단원, d 날짜, pre 예습한 날, post 수업 뒤 복습한 날, q 물어볼 것, a 들은 답}. pz: 지금 하는 예습 {id, st 단계, got, t0} */
let pz = null, pform = 0, sm = { s: '', f: 'done', h: 0, o: {} };
const clOf = id => S.cl.find(x => x.id === id), clNext = () => S.cl.filter(x => ACTU.has(x.u) && !x.post && (x.d >= day(-7) || !x.d)).sort((a, b) => (a.d || '9').localeCompare(b.d || '9'));
const clNew = (u, d) => { const id = 'k' + Date.now().toString(36); S.cl = S.cl.concat({ id, u, d: d || '', pre: '', post: '', q: '', a: '' }).slice(-80); save(); return id; };
const clDay = d => { const n = wgap(d); return n === 0 ? '오늘 수업' : n === 1 ? '내일 수업' : n > 1 ? `${md(d)} 수업, ${n}일 뒤` : `${md(d)} 수업`; };
const unitOp = v => SK.map(s => [1, 2].map(k => `<optgroup label="${SUBJECTS[s].ko} ${semN(s, k)}">${UNITS.filter(u => u.s === s && u.sem === k).map(u => `<option value="${u.id}"${u.id === v ? ' selected' : ''}>${u.t}</option>`).join('')}</optgroup>`).join('')).join('');
const PS = ['찍어 보기', '큰 그림', '첫 설명', '답 확인', '물어볼 것'];
/* 예습 문제 세 개. 할 때마다 바뀐다. S.pv: 예습에서 나온 횟수 {문제 key: n}
   쉬운 문제와 어렵지 않은 객관식은 안 나온 것부터 두 개, 나머지는 숫자나 상황을 새로 만드는 문제. 다 나온 다음에는 덜 나온 것부터 */
const pvOp = (f, q) => { // 숫자를 쓰는 문제를 고르는 문제로. 틀린 답은 같은 유형의 다른 답에서 가져온다
  const v = num(String(q.a)); if (isNaN(v)) return null;
  const dp = /(\d|one|two|three) decimal place/.exec(q.q), D = dp ? +dp[1] || { one: 1, two: 2, three: 3 }[dp[1]] : -1, sh = x => D < 0 ? m1(x) : num(String(x)).toFixed(D).replace('-', '−'), o = [], far0 = x => !isNaN(x) && [v, ...o.map(y => y[1])].every(y => Math.abs(x - y) > Math.max(1e-9, (q.tol || 0) * 4, Number.isInteger(v) && Number.isInteger(x) ? 0 : Math.abs(v) * .04));
  const far = x => far0(x) && ![v, ...o.map(y => y[1])].some(y => sh(y) === sh(x));
  for (let i = 0; i < 60 && o.length < 7; i++) { const a = String(f().a), x = num(a); if (far(x)) o.push([a, x]); }
  const d = (/\.(\d+)$/.exec(String(q.a)) || [0, ''])[1].length; for (const k of [2, .5, 3, 1.5, 4]) if (o.length < 3) { const a = (v ? v * k : k * 2).toFixed(Math.max(d, 0)), x = +a; if (far(x)) o.push([a, x]); }
  if (o.length < 3) return null;
  const w = mix(o.sort((a, b) => Math.abs(a[1] - v) - Math.abs(b[1] - v)).slice(0, 5)).slice(0, 3);
  return { q: q.q, ko: q.ko, how: q.how, opts: w.concat([[String(q.a), v, 1]]).sort((a, b) => a[1] - b[1]).map(x => ({ t: sh(x[1]), r: !!x[2] })) };
};
function pvQ(id) {
  const u = BY[id], P = S.pv = S.pv || {}, by = a => a.map(k => [k, (P[k] || 0) + Math.random() * .5 + (/:e:/.test(k) ? 0 : .4)]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
  const st = by((EASY[id] ? EASY[id].q.map((_, i) => id + ':e:' + i) : []).concat(u.q.map((_, i) => id + ':' + i).filter((_, i) => i < (u.hx || 1e9)))), gs = by((u.gen || []).filter(g => GEN[g] && !(u.hard || []).includes(g)).map(g => id + ':g:' + g));
  const G = (k, any) => { const f = GEN[k.split(':')[2]], g = genNew(f); if (g.parts || (!g.fresh && !any)) return null; const q = g.opts ? { q: g.q, ko: g.ko, how: g.how, opts: g.opts } : pvOp(f, g); if (!q) return null; sawQ({ key: k, ...g }); return { key: k, u: id, ...q }; };
  const V = S.pvl = S.pvl || {}, old = V[id] || []; let lax = 0; // S.pvl: 단원마다 바로 전 예습에 나온 문제
  const out = [], put = q => { if (q && !out.some(x => x.q === q.q) && (lax || !old.includes(hsh(q.q)))) out.push(q); };
  st.filter(k => !P[k]).slice(0, 2).forEach(k => put(make(k)));
  for (const any of [0, 1]) for (const k of gs) if (out.length < 3 && (!any || !st.length)) put(G(k, any));
  for (lax = 0; lax < 2; lax++) for (const k of st) if (out.length < 3) put(make(k));
  V[id] = out.map(q => hsh(q.q));
  out.forEach(q => P[q.key] = (P[q.key] || 0) + 1); save(); return out;
}
function prepBox() { // 오늘 탭: 예습할 수업, 수업 뒤 복습, 오늘 배운 것 되짚기
  const T = today1(), L = clNext().filter(x => x.d && wgap(x.d) <= 2), row = (c, h, p, b) => `<div class="un re ${c}"><span class="dot half"></span><div><h3>${h}</h3><p class="sm mu">${p}</p></div><div class="row">${b}</div></div>`;
  const rows = L.map(x => { const u = BY[x.u], pre = !x.pre && wgap(x.d) >= 0; return pre ? row(u.s, `예습: ${u.t}`, `${clDay(x.d)} · 약 10분`, `<div class="row"><button class="b s" data-a="pgo" data-v="${x.id}">예습하기</button>${wgap(x.d) === 0 ? `<button class="b s" data-a="ppost" data-v="${x.id}">수업 들었어요</button>` : ''}</div>`) : wgap(x.d) <= 0 ? row(u.s, `수업 뒤 복습: ${u.t}`, `${clDay(x.d)} · 약 7분`, `<button class="b s" data-a="ppost" data-v="${x.id}">복습하기</button>`) : ''; }).join('') + (T.length && S.dr !== day() ? row('', '오늘 배운 것 되짚기', `${T.map(u => u.t).join(', ')} · 약 ${Math.max(1, Math.round(T.reduce((n, u) => n + cqs(u.id).length, 0) * .7))}분. 자기 전에 하면 좋아요.`, '<button class="b s" data-a="rev" data-v="day">되짚기</button>') : '');
  return `<div class="gap" style="gap:8px"><div class="row" style="gap:10px 18px"><h2>예습과 되짚기</h2><button class="b s q mr" data-a="prep">예습 화면 열기</button></div>${rows ? `<div>${rows}</div>` : '<p class="mu">다음 수업에서 배울 단원을 적어 두면 전날 예습을, 수업 뒤에는 복습을 알려 줘요.</p>'}</div>`;
}
function prepView() {
  if (pz) return pz.post ? postView() : pzView();
  const L = clNext(), old = S.cl.filter(x => x.post && ACTU.has(x.u)).slice(-6).reverse(), nu = SK.map(s => nextUnit(s, [])).filter(u => u && u.sem && !okd(u) && !S.cl.some(x => x.u === u.id && !x.post));
  return `<section class="w gap" style="gap:34px">${backB()}<div class="gap" style="gap:8px"><h1>예습</h1><p>예습은 다 이해하는 게 아니에요. 수업에서 <b>무엇을 들어야 하는지</b> 미리 알고 가는 거예요. 한 단원에 10분이면 돼요.</p></div>
  <form id="clf" class="mock gap"><h2>다음 수업 넣기</h2><div class="row" style="align-items:end;gap:14px"><label class="f" style="flex:1 1 240px">배울 단원<select id="cu" style="width:100%">${unitOp(nu[0] && nu[0].id)}</select></label><label class="f">수업 날짜<input type="date" id="cd" value="${day(1)}" required></label><button class="b p">넣기</button></div><p class="sm mu">전날과 당일에 예습을, 수업 뒤에는 복습을 오늘 탭에서 알려 줘요. 단원 이름은 센터의 이번 주 수업 제목과 비교해서 고르세요.</p></form>
  ${L.length ? `<div><h2>다가오는 수업</h2>${L.map(x => { const u = BY[x.u], g = x.d ? wgap(x.d) : 1; return `<div class="un re ${u.s}"><span class="dot ${x.pre ? 'half' : ''}" role="img" aria-label="${x.pre ? '예습함' : '예습 전'}"></span><div><h3>${u.t}</h3><p class="sm mu"><span class="nm">${nmW(u.s)}</span> · ${x.d ? clDay(x.d) : '날짜 없음'} · ${x.pre ? '예습했어요' : '예습 전'}</p>${x.q ? `<p class="sm" style="overflow-wrap:anywhere">물어볼 것: ${esc(x.q)}</p>` : ''}</div><div class="row">${!x.pre || g > 0 ? `<button class="b s" data-a="pgo" data-v="${x.id}">${x.pre ? '다시 예습' : '예습하기'}</button>` : ''}${g <= 0 || !x.d ? `<button class="b s" data-a="ppost" data-v="${x.id}">수업 뒤 복습</button>` : ''}<button class="b s" data-a="pdel" data-v="${x.id}">지우기</button></div></div>`; }).join('')}</div>` : ''}
  ${nu.length ? `<div><h2>바로 예습하기</h2><p class="mu">과목마다 아직 안 배운 다음 단원이에요.</p>${nu.map(u => `<div class="un ${u.s}"><span class="dot"></span><div><h3>${u.t}</h3><p class="sm mu"><span class="nm">${nmW(u.s)}</span> · ${semN(u.s, u.sem)} · <span lang="en">${u.en}</span></p></div><button class="b s" data-a="pnow" data-v="${u.id}">예습하기</button></div>`).join('')}</div>` : ''}
  ${old.length ? `<div><h2>끝낸 수업</h2>${old.map(x => `<div class="un ${BY[x.u].s}"><span class="dot full"></span><div><h3>${BY[x.u].t}</h3>${x.q ? `<p class="sm mu" style="overflow-wrap:anywhere">질문: ${esc(x.q)}${x.a ? `<br>답: ${esc(x.a)}` : ''}</p>` : ''}</div></div>`).join('')}</div>` : ''}
  <div class="sum sec"><h2>예습부터 복습까지 이렇게 이어져요</h2><ol style="margin:0;padding-left:1.3em;display:grid;gap:8px"><li><b>수업 전날</b> 10분 예습. 문제를 먼저 찍어 보고 큰 그림만 봐요.</li><li><b>수업</b>에서 적어 둔 질문의 답을 들어요.</li><li><b>수업 당일</b> 7분 복습. 핵심 질문과 문제로 확인해요.</li><li><b>하루나 이틀 안에</b> 단원을 통과해요. 그다음부터는 복습이 알아서 돌아와요.</li></ol></div></section>`;
}
function pzView() {
  const x = clOf(pz.id), u = BY[x.u], L = LESSONS[u.id], C = CORE[u.id], E = EASY[u.id], st = pz.st, qs = pz.qs, W = (E ? E.w.map(i => u.terms[i]) : u.terms.slice(0, 5)), pre = (PRE[u.id] || []).filter(i => !okd(BY[i]));
  const head = `<div class="row" style="justify-content:space-between"><button class="b s" data-a="pquit">나가기</button><span class="sm mu">${st + 1} / ${PS.length}</span></div><ol class="vst">${PS.map((t, i) => `<li${i === st ? ' aria-current="step"' : ''}>${t}</li>`).join('')}</ol><div><p class="nm">${SUBJECTS[u.s].ko} · 예습</p><h1 style="font-size:30px">${u.t}</h1></div>`, nx = (t, d) => `<div class="row"><button class="b p" data-a="pnext"${d ? ' disabled' : ''}>${t}</button></div>`;
  const quiz = show => qs.map((q, i) => { const g = pz.got[i]; return `<div class="gap" style="gap:10px"><div class="qq" style="font-size:19px" lang="en">${i + 1}. ${q.q}</div><p class="mu">${q.ko}</p><div class="opt">${q.opts.map((o, j) => `<button data-a="ppick" data-v="${i}|${j}" lang="en"${show ? ' disabled' : ` aria-pressed="${g === j}"`} class="${show ? (o.r ? 'r' : g === j ? 'x' : '') : g === j ? 'sel' : ''}">${o.t}</button>`).join('')}</div>${show && q.how ? `<div class="ans ${g !== undefined && q.opts[g].r ? 'r' : 'x'}"><p>${q.how}</p></div>` : ''}</div>`; }).join('');
  const body = [
    () => `<p>아직 안 배웠으니 <b>몰라도 정상이에요.</b> 느낌대로 찍어 보세요. 먼저 틀려 보면 수업에서 답이 훨씬 잘 들려요. 맞고 틀린 것은 기록에 남지 않고, 문제는 예습할 때마다 바뀌어요.</p>${quiz(0)}${nx('다 찍었어요', Object.keys(pz.got).length < qs.length)}`,
    () => `${C ? `<div class="gist"><p class="sm mu">한마디로</p><p>${C[0]}</p></div>` : ''}<div class="gap"><h2>수업에서 나올 이야기</h2><ol class="rc" style="font-size:18px">${L.secs.map(([t]) => `<li>${t}</li>`).join('')}</ol></div><div class="gap"><h2>귀에 익혀 둘 단어 ${W.length}개</h2><p class="mu">외우지 않아도 돼요. 소리만 들어 두면 수업에서 놓치지 않아요.</p><div>${W.map(t => `<div class="un" style="grid-template-columns:minmax(0,1fr) auto"><p><b lang="en">${t[0]}</b><br><span class="mu">${t[1]}</span></p>${sayB(t[0], '듣기')}</div>`).join('')}</div></div>${pre.length ? `<div class="sum gap"><p><b>이 단원 전에 알면 좋은 것</b></p><div class="row">${pre.map(i => `<button class="b s" data-a="unit" data-v="${i}">${BY[i].t}</button>`).join('')}</div></div>` : ''}${nx('다음')}`,
    () => `<p>첫 부분만 가볍게 읽어요. 이해가 안 되는 곳은 멈추지 말고 <b>표시만</b> 해 두세요. 그게 수업에서 물어볼 것이에요.</p>${secs([L.secs[0]])}${u.graph && ug(u)[0] ? `<div class="gap"><h2>${u.sem ? '그래프' : '그림'} 하나 미리 보기</h2>${drawGraph(GRAPHS[ug(u)[0]], 0)}<p class="mu">${GRAPHS[ug(u)[0]].s[0].ko}</p></div>` : ''}${nx('읽었어요')}`,
    () => `<p><b>처음에 찍은 답과 비교해 보세요.</b> ${qs.length}개 중 ${qs.filter((q, i) => pz.got[i] !== undefined && q.opts[pz.got[i]].r).length}개를 맞혔어요. 틀린 문제의 이유는 수업에서 귀 기울여 들으세요.</p>${quiz(1)}${nx('다음')}`,
    () => `<p>수업에서 알아 올 것을 <b>하나만</b> 적으세요. 질문이 있으면 수업이 훨씬 잘 들려요.</p><label class="f">물어볼 것<textarea id="pq" rows="3" maxlength="300" placeholder="예: ${esc((C && C[1] ? C[1][1] : '이건 왜 그럴까?').replace(/<[^>]+>/g, ''))}">${esc(x.q)}</textarea></label>${C ? `<div class="gap" style="gap:8px"><p class="sm mu">떠오르지 않으면 이 중에서 골라도 돼요.</p>${C.slice(1).map((c, i) => `<button class="chip" style="text-align:start;height:auto;border-radius:8px;padding:10px 14px" data-a="psug" data-v="${i}">${c[1]}</button>`).join('')}</div>` : ''}${nx('예습 끝내기')}`][st]();
  return `<section class="w"><div class="study ${u.s}">${head}${body}</div></section>`;
}
function postView() {
  const x = clOf(pz.id), u = BY[x.u];
  return `<section class="w"><div class="study ${u.s}"><div class="row mxh"><button class="b s" data-a="pquit">나가기</button></div><div><p class="nm">${SUBJECTS[u.s].ko} · 수업 뒤 복습</p><h1 style="font-size:30px">${u.t}</h1></div>${x.q ? `<div class="sum gap"><p class="sm mu">수업 전에 적은 질문</p><p style="font-size:19px;overflow-wrap:anywhere"><b>${esc(x.q)}</b></p></div><label class="f">수업에서 들은 답을 내 말로<textarea id="pa" rows="3" maxlength="500" placeholder="못 들었으면 비워 두세요. 아래에서 확인할 수 있어요.">${esc(x.a)}</textarea></label>` : `<label class="f">오늘 수업에서 가장 중요했던 것 한 가지<textarea id="pa" rows="3" maxlength="500">${esc(x.a)}</textarea></label>`}<p>필기를 덮고 핵심 질문에 답한 다음, 문제 세 개로 확인해요. 막힌 것은 내일 다시 나와요.</p><div class="row"><button class="b p" data-a="pcheck">필기 덮고 확인하기</button></div></div></section>`;
}
/* ---------- 자료실 ----------
   그래프, 공식, 시험 지시어를 한 탭에 둔다. 주기율표는 화학을 고른 사람에게만 보인다. refT: g 그래프, f 공식, c 지시어, s 기호와 단위(library55.js) */
let refT = 'g', refS = '', refQ = '', refH = 0;
const fmU = s => UNITS.filter(u => u.s === s && FML[u.id]), fmN = s => fmU(s).reduce((t, u) => t + FML[u.id].length, 0);
const fmRow = ([n, f, w], hide) => `<div class="fmr"><b>${n}</b>${hide ? `<details><summary>공식 보기</summary><div class="mx fmx">${f}</div></details>` : `<div class="mx fmx">${f}</div>`}<p class="sm mu">${w}</p></div>`;
const refHead = () => `<section class="w gap" style="gap:22px"><h1>자료실</h1><div class="row" role="group" aria-label="자료 종류">${[['g', '그래프'], ['f', '공식'], ['c', '시험 지시어'], ['s', '기호와 단위']].map(([k, t]) => `<button class="chip" data-a="reft" data-v="${k}" aria-pressed="${refT === k}">${t}</button>`).join('')}${SK.includes('chem') ? '<button class="chip" data-a="ptab">주기율표</button>' : ''}</div>`;
const refHb = t => `<div><button class="b s" data-a="refh" aria-pressed="${!!refH}">${refH ? `${t} 모두 보기` : '가리고 떠올리기'}</button></div>`;
const fmTx = t => t.replace(/<[^>]+>/g, ' ').toLowerCase();
function refFl() { // 과목이나 검색어로 고른 공식
  const q = refQ.trim().toLowerCase(), L = SK.filter(s => q || s === refS).flatMap(s => fmU(s).map(u => [u, FML[u.id].filter(r => !q || fmTx(r.join(' ')).includes(q) || (u.t + ' ' + u.en).toLowerCase().includes(q))])).filter(([, r]) => r.length);
  return L.map(([u, r]) => `<div class="${u.s} gap" style="gap:4px"><h2 style="font-size:21px">${u.t}${q ? ` <span class="sm nm">${nmW(u.s)}</span>` : ''}</h2><div>${r.map(x => fmRow(x, refH)).join('')}</div>${S.lk ? '' : `<div><button class="b s" data-a="hub" data-v="${u.id}">이 단원 보기</button></div>`}</div>`).join('') || '<p class="mu">찾는 공식이 없어요. 다른 말로 찾아보세요.</p>';
}
function refFm() {
  if (!SK.includes(refS)) refS = SK[0];
  return `<p>이름을 보고 공식을 먼저 말한 다음 확인하세요. 시험에서 공식표를 주는지는 센터에 꼭 물어보세요.</p><div class="gtab" role="group" aria-label="과목">${SK.map(s => `<button class="${s}" data-a="refs" data-v="${s}" aria-pressed="${s === refS}">${nmW(s)}<small>${fmN(s)}개</small></button>`).join('')}</div>
  <label class="f" style="max-width:420px">${NSW} 과목에서 찾기<input id="rq" type="search" autocomplete="off" placeholder="예: 탄력성, 부분적분, pH" value="${esc(refQ)}"></label>${refHb('공식')}<div id="rfl" class="gap" style="gap:34px;max-width:720px">${refFl()}</div>`;
}
const CMG = [['짧게 쓰기', '1~2점. 한두 문장이면 충분해요. 길게 써도 점수가 안 늘어요.'], ['설명하기', '2~6점. 1점마다 새로운 내용 하나씩이라고 생각하세요.'], ['계산하고 그리기', '식과 과정을 남기면 답이 틀려도 방법 점수를 받을 수 있어요.'], ['판단하기', '점수가 큰 문제예요. 고리를 두세 번 잇고, 양쪽을 견주고, 판단으로 끝내요.']];
const CMP = [['h s', 'Describe와 Explain', 'Describe는 <b>무엇이</b> 일어났는지, Explain은 <b>왜</b> 일어났는지예요. 그래프를 describe하라는데 까닭만 쓰면 점수가 없어요.'], ['h s', 'Analyse와 Evaluate', 'Analyse는 원인에서 결과까지 잇기, Evaluate는 거기에 <b>견주기와 판단</b>을 더하기예요.'], ['h', 'Discuss와 To what extent', 'Discuss는 양쪽을 고루 다루기, To what extent는 <b>어느 정도인지</b> 답을 정하기예요.'], ['m', 'Hence와 Hence, or otherwise', 'Hence는 앞의 결과를 <b>꼭</b> 써야 하고, or otherwise가 붙으면 다른 방법도 돼요.'], ['m s', 'Show that과 Calculate', 'Show that은 답이 나와 있으니 <b>과정이 전부</b>예요. Calculate는 답과 단위까지 써요.'], ['m s', 'Sketch와 Plot', 'Sketch는 모양과 중요한 점만, Plot은 눈금에 맞춰 정확히 그려요.']];
function refSym() { // 고른 과목에 맞는 것만
  const g = new Set(SK.map(s => /^(math|tech|fm)$/.test(s) ? 'm' : /^(chem|bio)$/.test(s) ? 's' : 'h')), ok = t => [...g].some(x => t.includes(x)), row = (h, a, b) => `<div class="fmr"><h3>${h}</h3>${refH ? `<details><summary>뜻 보기</summary>${a}${b}</details>` : a + b}</div>`;
  return `<p>문제에 나오는 기호를 영어로 어떻게 읽고 무슨 뜻인지 모았어요. 단위 바꾸기는 계산에서 가장 자주 놓치는 것이에요.</p>${refHb('뜻')}
  <div style="max-width:720px"><h2>기호</h2>${SYM55.filter(x => ok(x[3])).map(x => row(`<span class="mx" style="display:inline">${esc(x[0])}</span>`, `<p>${esc(x[2])}</p>`, `<p class="sm mu" lang="en">${esc(x[1])}</p>`)).join('')}</div>
  <div style="max-width:720px"><h2>단위와 수 바꾸기</h2>${UNIT55.filter(x => ok(x[3])).map(x => row(esc(x[0]), `<p><b>${esc(x[1])}</b></p>`, `<p class="sm mu">${esc(x[2])}</p>`)).join('')}</div>`;
}
function refCmd() {
  const g = new Set(SK.map(s => /^(math|tech|fm)$/.test(s) ? 'm' : /^(chem|bio)$/.test(s) ? 's' : 'h')), ok = t => [...g].some(x => t.includes(x)), nm = { m: '수학', s: '과학', h: '경제·경영' };
  return `<p>문제의 지시어가 답의 모양을 정해요. 풀기 전에 지시어에 동그라미를 치고 점수를 보세요.</p>
  <div class="mock gap" style="max-width:720px"><h2 style="font-size:21px">헷갈리는 짝</h2>${CMP.filter(c => ok(c[0])).map(c => `<div><h3>${c[1]}</h3><p>${c[2]}</p></div>`).join('')}</div>${refHb('뜻')}
  ${CMG.map(([t, d], i) => { const L = CMD.filter(c => c[2] === i && ok(c[3])); return L.length ? `<div style="max-width:720px"><h2>${t}</h2><p class="mu">${d}</p>${L.map(([en, ko, , tg, how, eg, no]) => { const b = `<p>${how}</p><p lang="en" class="cmx">${eg}</p><p class="sm"><b>점수를 잃는 곳</b> ${no}</p>`; return `<div class="fmr"><h3><span lang="en">${en}</span>${refH ? '' : ` <span class="mu" style="font-weight:500">${ko}</span>`}</h3>${g.size > 1 ? `<p class="sm mu">${[...tg].filter(x => g.has(x)).map(x => nm[x]).join(', ')}</p>` : ''}${refH ? `<details><summary>뜻 보기</summary><p><b>${ko}</b></p>${b}</details>` : b}</div>`; }).join('')}</div>` : ''; }).join('')}
  <p class="sm mu" style="max-width:720px">영국식 시험에서 널리 쓰는 뜻을 모은 거예요. 센터에서 받은 안내나 채점 기준이 다르면 그쪽을 따르세요.</p>`;
}
// 배우는 중에 여는 공식 창. 읽던 자리가 그대로 남는다
// lim_{h→0}, ∑_{r=1}^{n} 처럼 아래/위 한계가 기호 바로 밑·위에 오도록 정리한다
function mtStack(root) {
  if (!root || !root.querySelectorAll) return;
  const mk = (op, subH, supH) => {
    const s = document.createElement('span');
    s.className = 'mop' + (op === '∑' || op === '∏' ? ' mop-sum' : '');
    s.innerHTML = (supH ? `<span class="mop-sup">${supH}</span>` : '') + `<span class="mop-op">${op}</span>` + (subH ? `<span class="mop-sub">${subH}</span>` : '');
    return s;
  };
  const prevNonEmpty = n => { let p = n.previousSibling; while (p && p.nodeType === 3 && !p.nodeValue.trim()) p = p.previousSibling; return p; };
  const nextNonEmpty = n => { let p = n.nextSibling; while (p && p.nodeType === 3 && !p.nodeValue.trim()) p = p.nextSibling; return p; };

  // 1) lim<sub>...</sub>, ∑<sub>...</sub><sup>...</sup>, ∑<sup>...</sup><sub>...</sub>
  for (const sub of [...root.querySelectorAll('sub')]) {
    if (!sub.isConnected || sub.closest('.mop')) continue;
    let p = prevNonEmpty(sub), sup = null;
    if (p && p.nodeType === 1 && p.tagName === 'SUP') { sup = p; p = prevNonEmpty(sup); }
    let op = '', opEl = null, m = null;
    if (p && p.nodeType === 1 && /^(lim|∑|∏)$/.test(p.textContent.trim())) { op = p.textContent.trim(); opEl = p; }
    else if (p && p.nodeType === 3 && (m = p.nodeValue.match(/(^|[^A-Za-z])(lim|∑|∏)\s*$/))) { op = m[2]; }
    if (!op) continue;
    if (!sup) { const nx = nextNonEmpty(sub); if (nx && nx.nodeType === 1 && nx.tagName === 'SUP') sup = nx; }
    const box = mk(op, sub.innerHTML, sup ? sup.innerHTML : '');
    if (opEl) { opEl.replaceWith(box); }
    else { p.nodeValue = p.nodeValue.slice(0, p.nodeValue.length - m[0].length) + m[1]; sub.before(box); }
    sub.remove();
    if (sup) sup.remove();
  }

  // 2) mathtype.js가 <span class="fn">lim</span> 뒤에 <var>h</var> → 0 또는 (<var>h</var> → 0) 으로 쪼개 놓은 경우
  for (const fn of [...root.querySelectorAll('.fn')]) {
    if (!fn.isConnected || fn.closest('.mop') || fn.textContent.trim() !== 'lim') continue;
    const take = [];
    let cur = fn.nextSibling, txt = '', foundArrow = false, inParen = false;
    while (cur && take.length < 10) {
      if (cur.nodeType === 1 && cur.classList && (cur.classList.contains('fr') || cur.classList.contains('mop') || cur.classList.contains('int'))) break;
      const t = cur.nodeType === 3 ? cur.nodeValue : cur.textContent;
      if (!take.length && /^\s*\(/.test(t)) inParen = true;
      take.push(cur);
      txt += t;
      if (/[→]/.test(t) || /->/.test(t)) foundArrow = true;
      if (inParen && /\)/.test(t)) break;
      if (!inParen && foundArrow && /[\d∞]/.test(t)) break;
      cur = cur.nextSibling;
    }
    if (!foundArrow) continue;
    const clean = txt.trim().replace(/^\(/, '').replace(/\)$/, '').trim();
    if (!clean || clean.length > 20) continue;
    // 마지막 텍스트 노드에 뒤에 이어지는 식이 붙어 있으면 거기까지만 자른다
    const last = take[take.length - 1];
    let tail = '';
    if (last.nodeType === 3) {
      const m2 = inParen ? last.nodeValue.match(/^([^)]*\))([\s\S]*)$/) : last.nodeValue.match(/^(\s*(?:→|->)?\s*[−\-]?\s*(?:\d+|∞|[a-zA-Z]))([\s\S]*)$/);
      if (m2) { tail = m2[2]; }
    }
    const subTxt = (tail ? txt.slice(0, txt.length - tail.length) : txt).trim().replace(/^\(/, '').replace(/\)$/, '').trim();
    if (!subTxt) continue;
    const box = mk('lim', subTxt.replace(/->/g, '→'), '');
    fn.replaceWith(box);
    take.forEach(n => n.remove());
    if (tail) box.after(document.createTextNode(tail));
  }

  // 3) 일반 텍스트 노드 안에 lim (h→0) 또는 lim h→0 이 그대로 남아 있는 경우
  for (const el of root.querySelectorAll('.mx, .fmx, .mt, .ex, .sec')) {
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const nodes = [];
    for (let t; (t = w.nextNode()); ) {
      if (!t.parentElement?.closest('.mop') && /\blim\s*(?:\([^()]*(?:→|->)[^()]*\)|[A-Za-z]\s*(?:→|->)\s*[−\-]?(?:\d+|∞|[A-Za-z]))/.test(t.nodeValue)) nodes.push(t);
    }
    for (const t of nodes) {
      const frag = document.createDocumentFragment();
      let last = 0;
      t.nodeValue.replace(/(^|[^A-Za-z])lim\s*(?:\(([^()]*(?:→|->)[^()]*)\)|([A-Za-z]\s*(?:→|->)\s*[−\-]?(?:\d+|∞|[A-Za-z])))/g, (full, pre, g1, g2, idx) => {
        if (idx > last) frag.append(t.nodeValue.slice(last, idx));
        if (pre) frag.append(pre);
        frag.append(mk('lim', (g1 || g2).replace(/->/g, '→').trim(), ''));
        last = idx + full.length;
      });
      if (last < t.nodeValue.length) frag.append(t.nodeValue.slice(last));
      t.replaceWith(frag);
    }
  }
}
function fmOpen(id) {
  if (document.getElementById('fop')) return; const u = BY[id], back = document.activeElement;
  document.body.insertAdjacentHTML('beforeend', `<div id="fop" class="ptp" role="dialog" aria-modal="true" aria-labelledby="foh"><div class="ptt"><div class="w2"><h2 id="foh">공식</h2><button class="b s" id="fox">닫기</button></div></div><div class="w ${u.s}" style="padding-block:16px 40px"><h3>${u.t}</h3>${FML[id].map(x => fmRow(x)).join('')}</div></div>`);
  try { window.mtRun(document.getElementById('fop')); } catch (e) {}
  mtStack(document.getElementById('fop'));
  app.inert = true; const e = document.getElementById('fop'), off = () => { e.remove(); app.inert = !!document.querySelector('#lkp,#lvp,#ptp'); back?.focus?.({ preventScroll: true }); };
  document.getElementById('fox').onclick = off; e.addEventListener('keydown', k => { if (k.key === 'Escape') { k.preventDefault(); off(); } }); document.getElementById('fox').focus({ preventScroll: true });
}
const reR = q => { const y = scrollY; render(); scrollTo(0, y); app.querySelector(q)?.focus({ preventScroll: true }); };
const REFACT = {
  reft(v) { refT = v; reR(`[data-a=reft][data-v=${v}]`); }, refs(v) { refS = v; refQ = ''; reR(`[data-a=refs][data-v=${v}]`); }, refh() { refH = refH ? 0 : 1; reR('[data-a=refh]'); }, fopen(v) { fmOpen(v); }
};
/* 한 장 총정리: 배운 단원의 핵심만. 가리면 제목을 보고 떠올린 다음 연다 */
function sumView() {
  const U = UNITS.filter(u => (!sm.s || u.s === sm.s) && (sm.f === 'all' ? u.sem : sm.f === 'weak' ? okd(u) && acc(u.id) < .75 : okd(u) && !S.units[u.id].skip || S.units[u.id] && S.units[u.id].n)), chip = (a, v, t, on) => `<button class="chip" data-a="${a}" data-v="${v}" aria-pressed="${on}">${t}</button>`;
  return `<section class="w gap" style="gap:24px">${backB()}<div class="gap" style="gap:8px"><h1>한 장 총정리</h1><p>‘가리고 떠올리기’를 켜고, 제목만 보고 핵심을 말한 다음 확인하세요. 그냥 읽기만 하면 아는 것처럼 느껴질 뿐이에요.</p></div>
  <div class="gap" style="gap:10px"><div class="row" role="group" aria-label="과목">${chip('sms', '', '전체', !sm.s)}${SK.map(s => chip('sms', s, SUBJECTS[s].ko, sm.s === s)).join('')}</div><div class="row" role="group" aria-label="범위">${chip('smf', 'done', '배운 단원', sm.f === 'done')}${chip('smf', 'weak', '약한 단원만', sm.f === 'weak')}${chip('smf', 'all', '모든 단원', sm.f === 'all')}</div><div class="row">${chip('smh', '', '가리고 떠올리기', !!sm.h)}</div></div>
  ${U.length ? U.map(u => `<article class="ex ${u.s}"><p class="sm"><span class="nm">${nmW(u.s)}</span> <span class="mu">· ${semN(u.s, u.sem)}</span></p><h2 style="font-size:21px">${u.t}</h2>${sm.h && !sm.o[u.id] ? `<p class="mu">${LESSONS[u.id].secs.map(x => x[0]).join(' · ')}</p><div><button class="b s" data-a="smo" data-v="${u.id}">떠올렸어요, 보기</button></div>` : `${CORE[u.id] ? `<p><b>${CORE[u.id][0]}</b></p>` : ''}<ul style="margin:0;padding-left:1.2em;display:grid;gap:6px">${u.body.map(b => `<li>${b}</li>`).join('')}</ul><details><summary>자주 하는 실수</summary><ul style="margin:0;padding-left:1.2em;display:grid;gap:6px">${LESSONS[u.id].miss.map(b => `<li>${b}</li>`).join('')}</ul></details><div class="row">${okd(u) ? `<button class="b s" data-a="rev" data-v="${u.id}">문제로 확인</button>` : `<button class="b s" data-a="unit" data-v="${u.id}">단원 열기</button>`}</div>`}</article>`).join('') : `<p class="mu">${sm.f === 'weak' ? '지금은 정답률이 75%보다 낮은 단원이 없어요.' : '아직 배운 단원이 없어요. ‘모든 단원’을 누르면 미리 볼 수 있어요.'}</p>`}</section>`;
}
const pzNote = () => { const x = pz && clOf(pz.id), q = document.getElementById('pq'), a = document.getElementById('pa'); if (x && q) x.q = q.value.trim(); if (x && a) x.a = a.value.trim(); if (x && (q || a)) save(); };
const pzLog = s => { if (!S.tm) { const L = S.log[day()] = S.log[day()] || {}; L[s] = (L[s] || 0) + Math.min(30, Math.max(1, Math.round((Date.now() - pz.t0) / 6e4))); } };
const YACT = {
  hows(v) { hws = v; wdraw('hows', v); }, howd(v) { const i = +v; S.how = S.how.includes(i) ? S.how.filter(x => x !== i) : S.how.concat(i); save(); wdraw('howd', v); }, howu(v) { go('units'); document.getElementById('u-' + v)?.scrollIntoView(); },
  prep() { pz = null; go('prep'); }, pgo(id) { const u = clOf(id).u; pz = { id, st: 0, got: {}, qs: pvQ(u), t0: Date.now() }; go('prep'); }, pnow(u) { const x = S.cl.find(y => y.u === u && !y.post); YACT.pgo(x ? x.id : clNew(u)); },
  ppick(v) { const [i, j] = v.split('|'); pz.got[i] = +j; app.querySelectorAll(`[data-a=ppick][data-v^="${i}|"]`).forEach(b => { const on = b.dataset.v === v; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on); }); app.querySelector('[data-a=pnext]').disabled = Object.keys(pz.got).length < pz.qs.length; },
  pnext() { pzNote(); if (pz.st < PS.length - 1) { pz.st++; render(); scrollTo(0, 0); return; } const x = clOf(pz.id); x.pre = day(); pzLog(BY[x.u].s); pz = null; save(); go('prep'); },
  psug(i) { const t = CORE[BY[clOf(pz.id).u].id][+i + 1][1]; document.getElementById('pq').value = t.replace(/<[^>]+>/g, ''); pzNote(); document.getElementById('pq').focus(); },
  pquit() { pzNote(); pz = null; go('prep'); }, pdel(id) { S.cl = S.cl.filter(x => x.id !== id); save(); render(); },
  ppost(id) { pz = { id, post: 1, t0: Date.now() }; go('prep'); }, pcheck() { pzNote(); const x = clOf(pz.id); x.post = day(); pzLog(BY[x.u].s); pz = null; save(); startReview('cls:' + x.u); },
  cqr: v => cqrate(v === '1'), sms(v) { sm.s = v; sm.o = {}; wdraw('sms', v); }, smf(v) { sm.f = v; sm.o = {}; wdraw('smf', v); }, smh() { sm.h = sm.h ? 0 : 1; sm.o = {}; wdraw('smh', ''); }, smo(v) { sm.o[v] = 1; const e = app.querySelector(`[data-a=smo][data-v="${v}"]`).closest('article'), i = [...app.querySelectorAll('article')].indexOf(e); render(); app.querySelectorAll('article')[i].scrollIntoView({ block: 'nearest' }); }
};
/* ---------- 손으로 푸는 시험형 문제 ----------
   S.hq[id]: 푼 기록 {n 횟수, d 마지막 날, h [[날, 점수]…]}. S.hv: 푸는 중 {id, v 숫자 씨앗, t0, st do|mark|end, used 분, ck {'부분.줄': 받은 점수}}
   S.hl['id.부분']: 놓친 채점 줄 {l 줄 번호들, due, s 단계}. 3일, 7일, 14일 뒤에 다시 묻고 끝난다 */
function hpart(k) { const [id, i] = k.split('.'); return HQ[id] && HQ[id].p[+i]; }
const hqA = (id, v) => Object.assign(hqAt(id, v), { s: HQ[id].s }), hnow = () => hqA(S.hv.id, S.hv.v), hseed = () => 1 + Math.floor(Math.random() * 1e6);
const HG = [3, 7, 14], hsum = h => h.p.reduce((t, p) => t + p.c.reduce((a, x) => a + x[0], 0), 0), hmin = h => Math.ceil(hsum(h) * 1.25);
const hun = h => [...new Set(h.p.map(p => p.u))], hready = h => hun(h).every(u => okd(BY[u])), hgot = () => Object.values(S.hv.ck).reduce((a, b) => a + b, 0);
const hdue = () => Object.keys(S.hl).filter(k => S.hl[k].due <= day()).sort((a, b) => S.hl[a].due.localeCompare(S.hl[b].due));
let hs = '', hr = null; // 목록에서 고른 과목, 놓친 줄 복습 {ks, i, open, ok}
// 추천: 다 배운 단원의 문제 가운데 안 푼 것, 그다음 점수가 낮았던 것. 오늘 푼 것은 뺀다
const hrate = id => { const o = S.hq[id]; return o ? o.h[o.h.length - 1][1] / hsum(HQ[id]) : -1; };
const hnext = s => { const w = shares(), c = HQK().filter(id => (!s || HQ[id].s === s) && hready(HQ[id]) && inR({ sem: Math.max(...hun(HQ[id]).map(u => BY[u].sem)) }) && (S.hq[id]?.d || '') < day() && (hrate(id) < 1 || lpO().n > 1 && S.hq[id].d < lpO().d0)), n = k => Object.keys(S.hq).filter(id => HQ[id].s === k).length; return c.sort((a, b) => (hrate(a) >= 0) - (hrate(b) >= 0) || n(HQ[a].s) / w[HQ[a].s] - n(HQ[b].s) / w[HQ[b].s] || hrate(a) - hrate(b))[0]; };
// 이 앱만으로는 부족하다는 안내. 오늘 탭과 첫 설정 화면에 보인다
const ppNote = go => `<div class="ppn"><div><p><b>이 앱만으로는 시험 준비가 부족할 수 있어요.</b></p><p>앱으로 예습, 개념, 문제, 복습을 한 다음, 마지막 점검은 IEN 센터에서 뽑은 Past Papers(기출)로 꼭 하세요.</p></div>${go ? '<button class="b" data-a="go" data-v="paper">기출 푸는 법 보기</button>' : ''}</div>`;
function handBox() {
  const d = hdue().length, v = S.hv && S.hv.st !== 'end' ? S.hv : null, nx = v ? null : hnext();
  return `<div class="mock gap"><h2>손으로 푸는 시험형 문제</h2><p>${v ? `‘${HQ[v.id].t}’ 문제를 풀고 있었어요.` : nx ? `<span class="nm ${HQ[nx].s}">${nmW(HQ[nx].s)}</span> ${HQ[nx].t}, ${hsum(HQ[nx])}점, 약 ${hmin(HQ[nx])}분` : '노트에 직접 풀고, 채점 기준을 보며 점수를 매겨요.'}</p>${d ? `<p class="sm"><b>지난번에 놓친 부분 ${d}개</b>를 다시 써 볼 때예요.</p>` : ''}<div class="row">${v ? '<button class="b p" data-a="hback">이어서 풀기</button>' : nx ? `<button class="b" data-a="hopen" data-v="${nx}">이 문제 풀기</button>` : ''}${d ? '<button class="b" data-a="hrev">놓친 부분 다시 쓰기</button>' : ''}<button class="b s" data-a="hlist">문제 ${HQK().length}개 보기</button></div></div>`;
}
if (typeof document !== 'undefined' && !document.getElementById('hand-css')) {
  const st = document.createElement('style');
  st.id = 'hand-css';
  st.textContent = `
    .hd-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px}
    .hd-stat{padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--tint);display:grid;gap:2px}
    .hd-stat b{font-size:22px;color:var(--ink)}
    .hd-stat span{font-size:13px;color:var(--soft)}
    .hd-tag{display:inline-block;padding:2px 8px;border-radius:999px;font-size:12px;font-weight:650;background:color-mix(in srgb,var(--pri) 16%,var(--land));color:var(--pri);margin-right:6px;vertical-align:middle}
    .hd-memo{width:100%;min-height:84px;padding:10px 12px;border-radius:10px;border:1.5px solid var(--line);background:var(--land);color:var(--ink);font:inherit;font-size:15px;resize:vertical}
    .hd-hint{padding:8px 12px;border-radius:10px;background:var(--tint);border:1px solid var(--line);margin-top:6px}
  `;
  document.head.appendChild(st);
}
const hTag = t => { const m = /^\[([^\]]+)\]\s*(.*)$/.exec(t || ''); return m ? [`<span class="hd-tag">${esc(m[1])}</span>`, m[2]] : ['', t || '']; };
const hq1 = (h, p, i) => `<div class="row" style="justify-content:space-between;align-items:baseline;flex-wrap:nowrap"><div class="qq" style="font-size:18px" lang="en">${h.p.length > 1 ? `(${'abcdef'[i]}) ` : ''}${p.q}</div><b class="hm" aria-label="${p.c.reduce((a, x) => a + x[0], 0)}점">[${p.c.reduce((a, x) => a + x[0], 0)}]</b></div>`;
const hko = t => t ? `<details class="sm"><summary>한국어 뜻 보기</summary><p style="padding-top:6px">${t}</p></details>` : '';
const hSumTxt = (M) => { const g = hgot(), pc = Math.round(g / Math.max(1, M) * 100); return `${g} / ${M}점 · ${pc}% (${band(pc)})`; };
function handView() {
  if (hr) return hrView(); const v = S.hv; if (!v || v.off) return hlView();
  const h = hnow(), M = hsum(h), [tg, ttl] = hTag(h.t);
  const top = `<div class="row mxh" style="justify-content:space-between"><button class="b s q bk" data-a="hlist">뒤로</button>${v.st === 'do' ? `<div class="row" style="gap:8px"><span class="tn"><b class="clock" data-hc role="timer">${hclk()}</b> <span class="sm mu">/ ${hmin(h)}분</span></span><button class="b s" data-a="hpause">${v.pAt ? '▶ 계속' : '⏸ 일시정지'}</button></div>` : v.st === 'mark' ? `<b class="tn" id="hsum" role="status">${hSumTxt(M)}</b>` : ''}</div>`;
  const wrap = x => `<section class="w"><div class="study ${h.s}">${top}${x}</div></section>`;
  const head = `<div class="gap" style="gap:6px"><p class="sm"><span class="nm">${nmW(h.s)}</span> · ${M}점 · 권장 ${hmin(h)}분${v.group?` · 집중 연습 ${v.st==="end"?v.group.scores.length:v.group.scores.length+1}/${v.group.ids.length}`:""}</p><h1 style="font-size:28px">${tg}${esc(ttl)}</h1></div>`, sit = h.q ? `<div class="gap" style="gap:8px"><div class="en" lang="en">${h.q}</div>${hko(h.ko)}</div>` : '';
  if (v.st === 'do') return wrap(`${head}<div class="row" style="gap:8px">${HV[v.id] ? '<button class="chip" data-a="hregen">🎲 숫자 새로 바꾸기</button>' : ''}${padStar(v.id)}</div><p class="mu">노트를 펴고 풀이와 그림을 모두 손으로 쓰세요. 막히면 💡 첫 줄 힌트만 살짝 보고 이어가도 돼요.</p>${padSteps(h,v)}${S.padErrors?.[v.id]!=null&&hrate(v.id)<1?`<p class="sm mu">지난번 주의할 점 · ${padReasons[S.padErrors[v.id]]}</p>`:''}${sit}${h.p.map((p, i) => `<div class="hq">${hq1(h, p, i)}${hko(p.ko)}${p.c?.[0]?.[1] ? `<details class="sm hd-hint"><summary>💡 첫 줄 풀이 힌트</summary><p style="padding-top:6px">${p.c[0][1]}</p></details>` : ''}<div class="row">${[['done','풀이 완료'],['later','다시 보기']].map(([k,t])=>`<button class="chip" data-a="padstep" data-v="${i}|${k}" aria-pressed="${v.steps?.[i]===k}">${t}</button>`).join('')}</div></div>`).join('')}<details class="more"><summary>📝 내 핵심 답·키워드 메모 (선택)</summary><div style="padding-top:8px"><textarea class="hd-memo" data-hmemo placeholder="채점할 때 비교할 최종 숫자나 핵심 키워드를 적어 둘 수 있어요.">${esc(v.memo || '')}</textarea></div></details><div><button class="b p" data-a="hmark">다 풀었어요, 채점하기</button></div>`);
  if (v.st === 'mark') return wrap(`${head}<div class="sum sec"><h2>이렇게 채점해요</h2><ul><li><b>노트에 실제로 쓴 것만</b> 점수를 줘요. 머릿속에 있던 것은 안 돼요.</li><li>영어 문장은 예시예요. 표현이 달라도 뜻이 같으면 점수를 줘요.</li><li>앞에서 계산을 틀렸어도, 그 숫자로 방법을 바르게 썼으면 방법 점수는 줘요.</li></ul><div class="row" style="margin-top:8px"><button class="b s" data-a="hall" data-v="all">✓ 전체 만점 체크</button><button class="b s" data-a="hall" data-v="clr">체크 모두 지우기</button></div></div>${v.memo ? `<div class="ex"><p class="sm mu"><b>내가 적어 둔 메모</b></p><p style="white-space:pre-wrap">${esc(v.memo)}</p></div>` : ''}${sit}${h.p.map((p, i) => `<div class="hq"><div class="row" style="justify-content:space-between">${v.steps?.[i]==='later'?'<b class="sm">★ 다시 보기로 표시한 부분</b>':'<span></span>'}<button class="b s" data-a="hall" data-v="${i}">✓ (${'abcdef'[i]}) 부분 만점</button></div>${hq1(h, p, i)}${p.g ? `<details open><summary class="sm">그림 비교하기</summary><div style="padding-top:8px">${drawGraph(GRAPHS[p.g[0]], p.g[1])}<p class="sm mu" style="padding-top:6px">모양과 이동 방향을 비교하세요. 이름이나 숫자는 문제와 다를 수 있어요.</p></div></details>` : ''}<div>${p.c.map(([m, ko, en], j) => { const k = i + '.' + j, g = v.ck[k] || 0; return `<div class="hl"><div class="row" role="group" aria-label="${m}점짜리 채점 줄">${Array.from({ length: m }, (_, x) => `<button class="b s" data-a="hck" data-v="${k}|${x + 1}" aria-pressed="${g === x + 1}">+${x + 1}</button>`).join('')}</div><div><p>${ko}</p>${en ? `<p class="mu" lang="en">${en}</p>` : ''}</div></div>`; }).join('')}</div></div>`).join('')}<p class="sm mu">안 누른 줄은 0점이에요.</p><div class="row"><button class="b p" data-a="hend">채점 끝내기</button><button class="b s" data-a="hcopy">채점이 헷갈려요, 물어볼 글 복사</button></div><div id="hout" role="status"></div>${rpB('hq|' + v.id + '|' + v.v)}`);
  const g = hgot(), pc = Math.round(g / Math.max(1, M) * 100), bd = band(pc), miss = h.p.flatMap((p, i) => p.c.map((c, j) => [p, i, j, c, v.ck[i + '.' + j] || 0]).filter(x => x[4] < x[3][0])), us = [...new Set(miss.map(x => x[0].u))], old = S.hq[v.id].h.slice(0, -1).pop();
  const bands = [['U', '<35%'], ['E', '35%+'], ['D', '40%+'], ['C', '50%+'], ['B', '60%+'], ['A', '70%+'], ['A*', '80%+']];
  return wrap(`${head}<div class="gap" style="gap:6px"><p style="font-size:40px;font-weight:700;line-height:1.1" class="tn">${g} / ${M}점</p><p>${pc}% · NCUK 등급 구간 <b>${bd}</b>${v.used <= 180 ? ` · ${v.used}분 걸림 (기준 ${hmin(h)}분)` : ''}${old ? ` · 직전 ${old[1]}점` : ''}</p><div class="mx-bands" aria-label="NCUK 등급 구간">${bands.map(([gr, cut]) => `<div class="mx-bd${bd === gr ? ' on' : ''}">${gr}<small>${cut}</small></div>`).join('')}</div></div>${padSummary(v)}${msSum(h.p.flatMap((p, i) => msPart(h.s, v.id + '.' + i, p, miss.filter(x => x[1] === i).map(x => x[2]))).reduce((o, [, , c]) => { o[c] = (o[c] || 0) + 1; return o; }, {}))}${miss.length?padAdvice(v):''}${miss.length ? `<div><h2>놓친 점수</h2>${miss.map(([p, i, , [m, ko, en], x]) => `<div class="hl"><span class="hm">(${'abcdef'[i]}) ${m - x}점</span><div><p>${ko}</p>${en ? `<p class="mu" lang="en">${en}</p>` : ''}</div></div>`).join('')}</div><div class="sum sec"><h2>이제 할 일</h2><p>놓친 부분을 <b>지금 노트에 다른 색으로</b> 써 넣으세요. 3일 뒤에 그 부분만 다시 물어볼게요.</p><div class="row">${us.map(u => `<button class="b s" data-a="unit" data-v="${u}">${BY[u].t} 다시 보기</button>`).join('')}</div></div>` : '<div class="ans r"><p><b>모든 점수를 받았어요!</b></p><p>시간이 오래 걸렸다면 며칠 뒤에 새 숫자로 기준 시간 안에 다시 풀어 보세요.</p></div>'}<div class="row">${!v.group||v.group.scores.length===v.group.ids.length?`${HV[v.id] ? '<button class="b s" data-a="padnewv">🎲 새 숫자로 다시 풀기</button>' : ''}<button class="b s" data-a="padagain">같은 수치로 다시 풀기</button>`:''}${padStar(v.id)}<button class="b p" data-a="hlist">문제 목록으로</button><button class="b" data-a="go" data-v="today">오늘로</button></div>`);
}
// 시험형 문제의 자리: 필요한 단원 가운데 가장 나중에 배우는 단원. 그 단원까지 배우면 풀 수 있다
const hSide = ['m8', 'x16', 'c6', 'c13', 'bi21', 'bi14', 'e17', 'b34', 'b35']; // 곁들여 쓰는 단원: 다른 단원이 있으면 그쪽에 둔다
const hAt = id => { const a = hun(HQ[id]), m = a.filter(u => !hSide.includes(u)); return Math.max(...(m.length ? m : a).map(u => BY[u].sem ? UNITS.indexOf(BY[u]) : -1)); }, hOrd = L => L.map(id => [id, hAt(id), hun(HQ[id]).length, hsum(HQ[id])]).sort((a, b) => SK.indexOf(HQ[a[0]].s) - SK.indexOf(HQ[b[0]].s) || a[1] - b[1] || a[2] - b[2] || a[3] - b[3]).map(x => x[0]);
let hrO = false; // 배운 단원의 문제만 보기
function hlView() {
  const ids = hOrd(HQK().filter(id => (!hs || HQ[id].s === hs) && inR({ sem: Math.max(...hun(HQ[id]).map(u => BY[u].sem)) }))), a = ids.filter(id => hready(HQ[id])), rO = hrO && a.length > 0, L = padList(rO ? a : ids), d = hdue().length, nx = hnext(hs), v = S.hv && S.hv.st !== 'end' ? S.hv : null;
  const allDone = ids.filter(id => S.hq[id]), avgPc = allDone.length ? Math.round(allDone.reduce((s, id) => s + Math.max(0, hrate(id)), 0) / allDone.length * 100) : null;
  const hdDash = `<div class="hd-stats"><div class="hd-stat"><span>완료한 문제</span><b>${allDone.length} / ${ids.length}</b></div><div class="hd-stat"><span>평균 득점률</span><b>${avgPc === null ? '–' : `${avgPc}% (${band(avgPc)})`}</b></div><div class="hd-stat"><span>3일 뒤 다시 쓰기</span><b>${d}개</b></div></div>`;
  const row = (id, at) => { const h = HQ[id], o = S.hq[id], M = hsum(h), g = o && o.h[o.h.length - 1][1], no = hun(h).filter(u => BY[u] !== at && !okd(BY[u])), [tg, ttl] = hTag(h.t); return `<div class="un ${h.s}"><span class="dot ${o ? (g / M >= .8 ? 'full' : 'half') : ''}" role="img" aria-label="${o ? '풀어 봄' : '아직 안 풂'}"></span><div><h4>${tg}${esc(ttl)}</h4>${padStar(id)}<p class="sm mu">${M}점 · 약 ${hmin(h)}분${HV[id] ? ' · <b>숫자 바뀜</b>' : ''}${o ? ` · 지난번 ${g}/${M}점` : ''}${no.length ? ` · 이 단원도 필요해요: ${no.map(u => BY[u].t).join(', ')}` : ''}</p></div><button class="b s" data-pad-id="${id}" data-a="hopen" data-v="${id}">${o ? '다시 풀기' : '풀기'}</button></div>`; };
  // 단원을 하나도 빼지 않고 차례로 보여 준다. 제자리 문제가 없는 단원에는 그 단원을 함께 쓰는 문제를 한 번 더 놓는다
  const at = {}; for (const id of L) { const u = UNITS[hAt(id)] || BY[hun(HQ[id])[0]]; (at[u.id] = at[u.id] || []).push(id); }
  const G = []; for (const s of SK) if (!hs || s === hs) for (const m of [0, 1, 2]) { const U = UNITS.filter(u => u.s === s && u.sem === m && (m || at[u.id]) && inR(u)).map(u => [u, at[u.id] || L.filter(id => hun(HQ[id]).includes(u.id)), !at[u.id]]).filter(x => x[1].length || (!rO && padFilter==='all')); if (U.length) G.push({ u: U[0][0], U }); }
  return `<section class="w gap" style="gap:28px">${backB()}<div class="gap" style="gap:8px"><h1>손으로 푸는 시험형 문제</h1><p>시험처럼 풀이와 설명을 노트에 직접 쓰고, 채점 기준을 한 줄씩 보며 점수를 매겨요. 놓친 부분은 3일 뒤에 다시 물어봐요. <b>‘숫자 바뀜’</b>이 붙은 문제는 열 때마다 숫자나 상황이 달라져요.</p><p class="sm mu">문제와 배점은 이 앱이 만든 연습용이에요. 실제 NCUK 시험과 형식이 다를 수 있으니, 기출을 구하면 꼭 비교하세요.</p>${rngN()}</div>
  ${hdDash}
  ${v || d ? `<div class="mock gap">${v ? `<p>‘${HQ[v.id].t}’ 문제를 풀고 있었어요.</p><div class="row"><button class="b p" data-a="hback">이어서 풀기</button><button class="b s" data-a="hquit">그만두기</button></div>` : ''}${d ? `<p><b>놓친 부분 ${d}개</b>를 다시 써 볼 때예요.</p><div><button class="b${v ? '' : ' p'}" data-a="hrev">다시 쓰기</button></div>` : ''}</div>` : ''}
  <div class="row" role="group" aria-label="과목">${[['', '전체']].concat(SK.map(s => [s, SUBJECTS[s].ko])).map(([k, t]) => `<button class="chip" data-a="hsub" data-v="${k}" aria-pressed="${hs === k}">${t}</button>`).join('')}</div>
  ${nx && L.includes(nx) && !v ? `<div><button class="b p" data-a="hopen" data-v="${nx}">추천 문제 풀기: ${HQ[nx].t}</button></div>` : ''}
  ${a.length ? `<div class="row" role="group" aria-label="볼 문제">${[['', `모두 ${ids.length}`], ['1', `배운 단원만 ${a.length}`]].map(([k, t]) => `<button class="chip" data-a="hrdy" data-v="${k}" aria-pressed="${rO === !!k}">${t}</button>`).join('')}</div>` : ''}
  ${padStart(L,v)}<p class="sm mu">모든 단원을 배우는 순서대로 놓았어요. 여러 단원을 쓰는 문제는 그중 가장 나중에 배우는 단원에 있어요. 앱에서 아직 안 한 단원도 학교에서 배웠다면 풀어도 돼요.</p>
  ${G.map(g => `<div class="${g.u.s}"><h2>${SUBJECTS[g.u.s].ko} · ${semN(g.u.s, g.u.sem)} <span class="sm mu" style="font-weight:500">${g.U.reduce((n, x) => n + (x[2] ? 0 : x[1].length), 0)}개</span></h2>${g.U.map(([u, I, X], i) => `<h3 class="hlu nm">${g.u.sem ? i + 1 + '. ' : ''}${u.t}${okd(u) ? ' <span class="sm">✓ 배움</span>' : ''}</h3>${!I.length ? `<div class="row" style="padding:8px 0"><span class="sm mu">${/쓰기$/.test(u.t) || ES().some(x => x.u.includes(u.id)) ? '이 단원은 글로 답하는 곳이라 쓰기 탭에서 연습해요.' : '이 단원만 쓰는 시험형 문제는 아직 없어요.'}</span>${/쓰기$/.test(u.t) || ES().some(x => x.u.includes(u.id)) ? '<button class="b s" data-a="go" data-v="write">쓰기 열기</button>' : ''}</div>` : (X ? '<p class="sm mu">뒤 단원까지 배워야 풀 수 있는 문제예요. 뒤 단원에도 똑같이 나와요.</p>' : '') + I.map(x => row(x, u)).join('')}`).join('')}</div>`).join('')}</section>`;
}
function hrView() {
  while (hr.i < hr.ks.length && !S.hl[hr.ks[hr.i]]) hr.ks.splice(hr.i, 1);
  const n = hr.ks.length, back = '<div class="mxh"><button class="b s q bk" data-a="hlist">뒤로</button></div>';
  if (hr.i >= n) return `<section class="w"><div class="study">${back}<h1>다시 쓰기 끝</h1><p>${n}개 중 ${hr.ok}개를 이번에는 썼어요. ${hr.ok < n ? '또 놓친 부분은 3일 뒤에 다시 물어볼게요.' : '시간이 더 지난 뒤에도 쓸 수 있는지 다시 확인할게요.'}</p><div><button class="b p" data-a="go" data-v="today">오늘로</button></div></div></section>`;
  const k = hr.ks[hr.i], [id, i] = k.split('.'), h = hqA(id, hr.v), p = h.p[+i], L = S.hl[k].l.map(j => p.c[j]);
  return `<section class="w"><div class="study ${h.s}"><div class="row mxh" style="justify-content:space-between"><button class="b s q bk" data-a="hlist">뒤로</button><span class="sm mu">${hr.i + 1} / ${n}</span></div><div class="gap" style="gap:6px"><p class="sm nm">${nmW(h.s)}</p><h1 style="font-size:28px">${h.t}</h1></div>${h.q ? `<div class="gap" style="gap:8px"><div class="en" lang="en">${h.q}</div>${hko(h.ko)}</div>` : ''}<div class="hq">${hq1(h, p, +i)}${hko(p.ko)}</div>
  ${hr.open ? `<div><h2>지난번에 놓친 줄</h2>${L.map(([m, ko, en]) => `<div class="hl"><span class="hm">${m}점</span><div><p>${ko}</p>${en ? `<p class="mu" lang="en">${en}</p>` : ''}</div></div>`).join('')}</div>${p.g ? drawGraph(GRAPHS[p.g[0]], p.g[1]) : ''}<div class="row"><button class="b p" data-a="hrate" data-v="1">이번에는 썼어요</button><button class="b" data-a="hrate" data-v="0">또 놓쳤어요</button></div>` : `<p>이 부분에서 점수를 놓쳤어요. 노트에 답을 처음부터 다시 쓴 다음 확인하세요.</p><div><button class="b p" data-a="hflip">다 썼어요, 확인하기</button></div>`}</div></section>`;
}
const hElap = () => !S.hv ? 0 : Math.max(0, (S.hv.pAt || Date.now()) - S.hv.t0 - (S.hv.pMs || 0));
const hclk = () => penFmt(hElap());
function updateExamClock(){
  const h=document.querySelector('[data-hc]'),m=document.querySelector('[data-mc]');
  if(h&&S.hv)showTime(h,hclk(),hElap()-hmin(HQ[S.hv.id])*60000);
  if(m&&S.mx)showTime(m,mxClk(),Date.now()-S.mx.t0-S.mx.lim*60000);
}
let padFilter='all';
/* === NO_NEWTYPE_V1 === */ const padOptions=[['all','전체'],['new','안 푼 문제'],['retry','점수 놓친 문제'],['quick','10분 이내'],['high','고배점 10점+'],['star','★ 저장한 문제']];
function padList(ids){
  return ids.filter(id=>padFilter==='all'||(padFilter==='plus'?(id.startsWith('pad')||/^mx[vw]/.test(id)):padFilter==='new'?!S.hq[id]:padFilter==='retry'?hrate(id)>=0&&hrate(id)<1:padFilter==='quick'?hmin(HQ[id])<=10:padFilter==='high'?hsum(HQ[id])>=10:S.padStars?.[id]));
}
function padStart(ids,v){
  const done=ids.filter(id=>S.hq[id]), weak=done.filter(id=>hrate(id)<1);
  return `<div class="mock gap"><div class="row"><h2>집중 연습 & 필터</h2><span class="sm mu">${ids.length}문제 · 풀어 봄 ${done.length} · 다시 도전 ${weak.length}</span></div>
    <div class="row">${padOptions.map(([k,t])=>`<button class="chip" data-a="padfilter" data-v="${k}" aria-pressed="${padFilter===k}">${t}</button>`).join('')}</div>
    ${!ids.length?'<p>이 조건에 맞는 문제가 없어요. 다른 과목이나 전체를 골라 보세요.</p>':v?'<p>풀던 문제를 마치거나 그만두면 묶음 연습을 시작할 수 있어요.</p>':`<p class="sm">점수를 놓친 문제와 안 푼 문제를 우선으로 골라요. 한 문제씩 손으로 풀고 바로 채점해요.</p><div class="row"><button class="b p" data-a="padset" data-v="3">집중 연습 · ${Math.min(3,ids.length)}문제</button>${ids.length>=5?'<button class="b s" data-a="padset" data-v="5">긴 집중 연습 · 5문제</button>':''}<button class="b s" data-a="padrand">🎲 랜덤 1문제</button></div>`}</div>`;
}
function padOpen(id,group){
  hr=null;S.hv={id,v:hseed(),t0:Date.now(),st:'do',used:0,ck:{},...(group?{group}:{})};save();go('hand');
}
function padSummary(v){
  const g=v.group;
  if(!g) return '';
  const next=g.scores.length<g.ids.length && HQK().includes(g.ids[g.scores.length]);
  const sum=i=>g.scores.reduce((n,p)=>n+p[i],0);
  return `<div class="mock gap"><h2>${next?'집중 연습 중간 결과':'집중 연습 결과'} · ${sum(1)} / ${sum(2)}점</h2>
    ${g.scores.map(([id,n,m],i)=>`<p>${i+1}. ${HQ[id].t} · ${n}/${m}점</p>`).join('')}
    ${next?'<div><button class="b p" data-a="padnext">다음 문제 풀기</button></div>':''}</div>`;
}
function padStar(id){
  const on=!!S.padStars?.[id];
  return `<button class="chip" data-a="padstar" data-v="${id}" aria-pressed="${on}">${on?'★ 저장됨':'☆ 저장'}</button>`;
}
function padSteps(h,v){
  const marked=v.steps||{}, n=h.p.length;
  return `<div class="ex"><div class="row"><b>풀이 진도 · ${Object.values(marked).filter(x=>x==='done').length}/${n}</b><span class="sm mu">다시 볼 부분 ${Object.values(marked).filter(x=>x==='later').length}개</span></div><p class="sm">표시는 점수에 들어가지 않아요. 채점할 때 노트와 비교해요.</p></div>`;
}
const padReasons=['개념','풀이 순서','계산·단위','근거 부족','시간 부족'];
function padAdvice(v){
  const n=S.padErrors?.[v.id];
  return `<div class="ex"><h3>가장 아쉬웠던 부분</h3><div class="row">${padReasons.map((t,i)=>`<button class="chip" data-a="padwhy" data-v="${i}" aria-pressed="${n===i}">${t}</button>`).join('')}</div>
    <p class="sm mu">${['공식이나 정의를 노트 첫 줄에 적은 다음, 어떤 조건에서 쓰는지 덧붙이세요.','답을 가리고 첫 단계와 마지막 단계 사이에 필요한 식이나 설명을 채워 보세요.','단위를 먼저 통일하고 마지막 값이 예상 범위 안에 있는지 확인하세요.','주장 옆에 문제에서 가져온 수치나 근거를 하나 더 적어 보세요.','배점이 작은 부분부터 끝내고 오래 걸리는 부분은 표시한 뒤 마지막에 돌아오세요.'][n]||'하나를 고르면 다음에 풀 때 확인할 방법을 보여 줘요.'}</p></div>`;
}
const padActions={
  padwhy(v){const id=S.hv.id,o=S.padErrors||(S.padErrors={});if(o[id]===+v)delete o[id];else o[id]=+v;save();const y=scrollY;render();scrollTo(0,y);},
  padfilter(k){padFilter=k;render();app.querySelector('[data-a=padfilter][aria-pressed=true]')?.focus({preventScroll:true});},
  padset(v){
    if(S.hv && S.hv.st!=='end')return;
    const n=+v||3, ids=Array.from(new Set([...app.querySelectorAll('[data-pad-id]')].map(b=>b.dataset.padId)));
    const rank=id=>!S.hq[id]?1:hrate(id)<1?hrate(id):2;
    const picks=mix(ids).sort((a,b)=>rank(a)-rank(b)).slice(0,n);
    if(picks.length)padOpen(picks[0],{ids:picks,scores:[]});
  },
  padrand(){
    if(S.hv && S.hv.st!=='end')return;
    const ids=Array.from(new Set([...app.querySelectorAll('[data-pad-id]')].map(b=>b.dataset.padId)));
    if(ids.length)padOpen(mix(ids)[0]);
  },
  padnext(){
    const g=S.hv?.group;
    if(!g||S.hv.st!=='end')return;
    const id=g.ids[g.scores.length]; if(HQK().includes(id))padOpen(id,g);
  },
  padstar(id){
    const fav=S.padStars||(S.padStars={});
    if(fav[id]) delete fav[id];else fav[id]=1;
    const sel=`[data-a=padstar][data-v="${id}"]`, b0=app.querySelector(sel), r0=b0?b0.getBoundingClientRect().top:null, y=scrollY;
    save(); render();
    const b1=app.querySelector(sel), dy=(r0!=null&&b1)?Math.round(b1.getBoundingClientRect().top-r0):0;
    scrollTo(0, Math.max(0, y + dy));
  },
  padstep(v){
    const [i,k]=v.split('|'),o=S.hv.steps||(S.hv.steps={});
    if(o[i]===k)delete o[i];else o[i]=k;
    save();const y=scrollY;render();scrollTo(0,y);
  },
  padagain(){const v=S.hv;if(v?.st!=='end')return;
    S.hv={id:v.id,v:v.v,t0:Date.now(),st:'do',used:0,ck:{}};save();render();scrollTo(0,0);},
  padnewv(){const v=S.hv;if(v?.st!=='end')return;
    const seed = newHand18(v); if (!seed) return;
    S.hv={id:v.id,v:seed,t0:Date.now(),st:'do',used:0,ck:{}};save();render();scrollTo(0,0);}
};
function newHand18(v) {
  const key = h => JSON.stringify([h.q,h.p.map(p=>p.q)]);
  const old = key(hqA(v.id,v.v));
  for (let i=0;i<24;i++) {
    const seed = hseed(), next = hqA(v.id,seed);
    if (key(next)!==old && hsum(next)===hsum(HQ[v.id])) return seed;
  }
  alert('이번에는 다른 변형을 찾지 못했어요. 현재 문제와 기록은 그대로예요.');
  return null;
}
const HACT = {
  ...padActions,
  hopen(id) { if(S.hv && S.hv.st!=='end'){ if(S.hv.id===id)return HACT.hback(); if(!confirm('새 문제를 열면 진행 중인 풀이가 종료돼요. 이미 채점한 점수는 남아요. 새 문제를 열까요?'))return; } padOpen(id); },
  hback() { hr = null; delete S.hv.off; save(); go('hand'); },
  hlist() { hr = null; if (S.hv) { if (S.hv.st === 'end') S.hv = null; else S.hv.off = 1; save(); } go('hand'); },
  hquit() { S.hv = null; save(); go('hand'); }, hsub(v) { hs = v; render(); app.querySelector(`[data-a=hsub][data-v="${v}"]`)?.focus({ preventScroll: true }); }, hrdy(v) { hrO = !!v; render(); app.querySelector(`[data-a=hrdy][data-v="${v}"]`)?.focus({ preventScroll: true }); },
  hpause() { const v = S.hv; if (!v || v.st !== 'do') return; if (v.pAt) { v.pMs = (v.pMs || 0) + (Date.now() - v.pAt); delete v.pAt; } else v.pAt = Date.now(); save(); const y = scrollY; render(); scrollTo(0, y); },
  hregen() {
    const v=S.hv;
    if (!v || v.st!=='do' || !HV[v.id]) return;
    const seed = newHand18(v); if (!seed) return;
    if (!confirm('다른 변형으로 바꿀까요? 지금 문제의 메모, 풀이 체크와 시간이 초기화돼요.')) return;
    Object.assign(v,{v:seed,t0:Date.now(),pMs:0,steps:{},memo:'',ck:{},used:0});
    delete v.pAt; save(); render(); scrollTo(0,0);
  },
  hall(mode) { const v = S.hv, h = hnow(); if (!v || v.st !== 'mark') return; if (mode === 'clr') v.ck = {}; else if (mode === 'all') h.p.forEach((p, i) => p.c.forEach((c, j) => { v.ck[i + '.' + j] = c[0]; })); else { const i = +mode, p = h.p[i]; if (p) { const full = p.c.every((c, j) => (v.ck[i + '.' + j] || 0) === c[0]); p.c.forEach((c, j) => { if (full) delete v.ck[i + '.' + j]; else v.ck[i + '.' + j] = c[0]; }); } } save(); const y = scrollY; render(); scrollTo(0, y); },
  hmark() { if (S.hv?.st !== "do") return; const m = app.querySelector('[data-hmemo]'); if (m) S.hv.memo = m.value; S.hv.used = Math.max(1, Math.round(hElap() / 6e4)); delete S.hv.pAt; S.hv.st = 'mark'; save(); render(); scrollTo(0, 0); },
  hck(v) { const [k, n] = v.split('|'), c = S.hv.ck; if (c[k] === +n) delete c[k]; else c[k] = +n; save(); app.querySelectorAll(`[data-a=hck][data-v^="${k}|"]`).forEach(b => b.setAttribute('aria-pressed', c[k] === +b.dataset.v.split('|')[1])); const e = document.getElementById('hsum'); if (e) e.textContent = hSumTxt(hsum(HQ[S.hv.id])); },
  hend() {
    if (S.hv?.st !== 'mark') return; const v = S.hv, h = hnow(), o = S.hq[v.id] || { n: 0, h: [] };
    if(v.group)v.group.scores.push([v.id,hgot(),hsum(h)]); fmCell(h.s); S.hq[v.id] = { n: o.n + 1, d: day(), h: o.h.concat([[day(), hgot()]]).slice(-6) }; snapRec(h.s, '손풀이 완료');
    h.p.forEach((p, i) => { const k = v.id + '.' + i, l = p.c.map((c, j) => (v.ck[i + '.' + j] || 0) < c[0] ? j : -1).filter(j => j >= 0); for (const x of msPart(h.s, k, p, l)) msPut(...x); if (l.length) S.hl[k] = { l, due: day(HG[0]), s: 0 }; else delete S.hl[k]; });
    if (!S.tm) { const L = S.log[day()] = S.log[day()] || {}; L[h.s] = (L[h.s] || 0) + Math.min(60, Math.max(1, Math.round((Date.now() - v.t0) / 6e4))); }
    v.st = 'end'; save(); render(); scrollTo(0, 0);
  },
  hrev() { hr = { ks: hdue(), i: 0, open: 0, ok: 0, t0: Date.now(), v: hseed() }; go('hand'); }, hflip() { hr.open = 1; render(); },
  hrate(v) {
    const k = hr.ks[hr.i], o = S.hl[k], s = HQ[k.split('.')[0]].s; if (v === '1') { hr.ok++; if (o.s + 1 >= HG.length) delete S.hl[k]; else { o.s++; o.due = day(HG[o.s]); } } else { o.s = 0; o.due = day(HG[0]); }
    if (!S.tm) { const L = S.log[day()] = S.log[day()] || {}; L[s] = (L[s] || 0) + Math.min(15, Math.max(1, Math.round((Date.now() - hr.t0) / 6e4))); } hr.t0 = Date.now();
    hr.i++; hr.open = 0; save(); render(); scrollTo(0, 0);
  },
  async hcopy() {
    const h = hnow(), tx = t => { const e = document.createElement('div'); e.innerHTML = t.replace(/<svg[\s\S]*?<\/svg>/g, ' [그림은 사진 참고] ').replace(/<\/(th|td|tr|thead)>/g, ' $&').replace(/<\/i><i>/g, ' / ').replace(/<sup>/g, '^(').replace(/<\/sup>/g, ')'); return e.textContent.replace(/\s+/g, ' ').trim(); };
    const m = `NCUK IFY ${SUBJECTS[h.s].en} 연습 문제를 손으로 풀었어. 내 풀이 사진을 같이 올릴 테니, 아래 채점 기준으로 한 줄씩 채점해 줘. 후하게 주지 말고, 놓친 점수마다 노트에 무엇을 더 써야 했는지 한국어로 짧게 알려 줘.\n\n${h.q ? tx(h.q) + '\n\n' : ''}${h.p.map((p, i) => `(${'abcdef'[i]}) ${tx(p.q)}\n${p.c.map(c => `- ${c[0]}점: ${tx(c[1])}${c[2] ? ` (예: ${tx(c[2])})` : ''}`).join('\n')}`).join('\n\n')}`;
    let ok = 0; try { ok = await Promise.race([navigator.clipboard.writeText(m).then(() => 1), new Promise(r => setTimeout(r, 1500, 0))]); } catch (e) {}
    const O = document.getElementById('hout'); if (!O) return; O.innerHTML = ok ? '<div class="ans r"><p><b>복사했어요.</b> Claude나 ChatGPT 같은 AI와의 대화에 붙여 넣고 풀이 사진을 함께 올리세요. AI도 틀릴 수 있으니 정답과 견주어 보세요.</p></div>' : '<div class="ex"><p><b>자동으로 복사하지 못했어요.</b> 아래 글을 직접 복사하세요.</p><textarea id="hm" rows="8" readonly aria-label="복사할 글"></textarea></div>';
    if (!ok) { const e = document.getElementById('hm'); e.value = m; e.focus(); e.select(); }
  }
};
/* ---------- 가상 모의고사 ----------
   S.mx: 보는 중 {s 과목, r 범위, h 절반, t0, lim 분, st do|mark|end, tab 보는 부분, used, off 채점을 미룸, Q 문제, a {객관식 번호: 고른 답}, pk 고른 에세이, ck {채점 줄: 점수}, res 결과}
   Q.mc [[문제 열쇠, 보기 순서]], Q.hq [[시험형 문제, 숫자 씨앗]], Q.sw 과학 쓰기, Q.d 자료 해석, Q.p (a)와 (b), Q.e 에세이. S.mxh: 지난 결과 */
const MXP = { // 과목마다 [객관식, 손으로 푸는 문제 점수, 과학 쓰기, 자료, (a)(b) 고를 문제, 에세이 고를 문제, 시간, 짧은 풀이 점수] 전체와 절반
  math: [[0, 52, 0, 0, 0, 0, 120, 28], [0, 26, 0, 0, 0, 0, 60, 14]], chem: [[20, 46, 3, 0, 0, 0, 160, 16], [10, 24, 1, 0, 0, 0, 80, 10]], bio: [[20, 40, 3, 0, 0, 0, 155, 12], [10, 21, 1, 0, 0, 0, 80, 8]], econ: [[20, 20, 0, 1, 2, 0, 150], [10, 0, 0, 0, 2, 0, 75]], biz: [[20, 0, 0, 2, 0, 4, 160], [10, 0, 0, 1, 0, 2, 80]] };
MXP.tech = MXP.fm = MXP.math;
const mxNote = (s, r) => { const o = MXO[s] && MXO[s][r]; return `<div class="ppn"><div><p><b>가상 모의고사예요. 실제 시험과 다를 수 있어요.</b></p>${o ? `<p>${o[3]}</p><p>앱에 저장된 범위와 배점을 사용해요.</p>` : ''}<p>마지막 점검은 꼭 Past Papers로 하세요.</p></div></div>`; };
let mxo = { s: '', r: '1', h: 0, m: 'std' }, mxT = '', mxD = {}; // mxD: 목록에 보여 준 시험지. 시작하면 바로 그것을 쓴다
const MXM = [['std', '공식 실전형'], ['speed', '스피드 객관식 15분'], ['weak', '취약 단원 집중'], ['new', '서술·응용 집중']];
const mxMN = m => (MXM.find(x => x[0] === m) || MXM[0])[1];
if (typeof document !== 'undefined' && !document.getElementById('mx-css')) {
  const st = document.createElement('style');
  st.id = 'mx-css';
  st.textContent = `
    .mx-nav{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:10px 12px;border:1px solid var(--line);border-radius:12px;background:var(--tint)}
    .mx-nb{min-width:34px;height:32px;padding:0 8px;border-radius:8px;border:1px solid var(--line);background:var(--land);color:var(--ink);font-size:13px;font-weight:600;cursor:pointer;font-family:inherit}
    .mx-nb.done{background:var(--pri);color:var(--prt);border-color:var(--pri)}
    .mx-nb.flg{box-shadow:0 0 0 2px #d97706}
    .mx-bands{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-top:8px}
    .mx-bd{text-align:center;padding:8px 4px;border-radius:10px;border:1px solid var(--line);background:var(--tint);color:var(--soft);font-size:13px;font-weight:600}
    .mx-bd small{display:block;font-size:11px;font-weight:400;opacity:.85;margin-top:2px}
    .mx-bd.on{background:var(--pri);color:var(--prt);border-color:var(--pri);transform:translateY(-1px)}
    .tf-row{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}
    .tf-btn{padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--land);color:var(--ink);font-size:15px;font-weight:600;cursor:pointer;font-family:inherit;text-align:center}
    .tf-btn[aria-pressed="true"]{background:var(--pri);color:var(--prt);border-color:var(--pri)}
    .tf-btn.r{background:color-mix(in srgb,#16a34a 18%,var(--land));border-color:#16a34a;color:var(--ink)}
    .tf-btn.x{background:color-mix(in srgb,#dc2626 16%,var(--land));border-color:#dc2626;color:var(--ink)}
    .tf-claim{padding:10px 14px;border-radius:10px;border-left:3px solid var(--pri);background:var(--tint);color:var(--ink);margin-top:8px;font-size:16px}
    .mx-nb:hover:not(.done),.tf-btn:hover:not(:disabled):not([aria-pressed="true"]){background:var(--b2h);border-color:var(--pri)}
  `;
  document.head.appendChild(st);
}
// 범위마다 공식 안내의 총점과 시간, 문제 구성 (official.js). 절반 길이는 모두 반으로 줄인다
const mxSet = (s, r, h) => { const [, m, L] = MXO[s][r], a = (L || MXP[s][0]).slice(); if (!L) { const x = MXP[s][h ? 1 : 0].slice(); x[6] = h ? m / 2 : m; return x; } if (h) for (const i of [0, 1, 2, 7]) a[i] = i === 2 ? (r === '1' ? 0 : a[i] && 1) : Math.round(a[i] / 2); a[6] = h ? m / 2 : m; return a; };
function mxBuild(s, r, h, m = 'std') {
  if (m === 'speed') {
    const mu = S.mxu || {}, poolU = UNITS.filter(u => u.s === s && mxIn(u, r)), allU = poolU;
    const pick = us => {
      const L = [], seenQ = new Set(), norm = t => String(t).trim().replace(/\s+/g, ' ');
      const cands = mix(us.flatMap(u => (u.q || []).map((_, i) => u.id + ':' + i))).sort((a, b) => (mu[a] || 0) - (mu[b] || 0));
      // IEN_SAFE59_V1: 절반쯤은 그때그때 만드는 문제. 안 나온 고정 문제가 떨어지면 만드는 문제로 채운다
      const gens = mix(us.flatMap(u => (u.gen || []).filter(k => !/^gr/.test(k)).map(k => u.id + ':g:' + k))).sort((a, b) => (mu['g:' + a.split(':')[2]] || 0) - (mu['g:' + b.split(':')[2]] || 0)), ty = {};
      const made = n => { while (L.length < n && gens.length) { const k = gens.shift(), t = typ41(k); if (ty[t] >= 2) continue; const e = mxGen(k); if (!e) continue; const v = mxQ(e); if (v.r < 0 || new Set(v.o.map(norm)).size !== 4 || seenQ.has(norm(v.q))) continue; seenQ.add(norm(v.q)); ty[t] = (ty[t] || 0) + 1; L.push(e); } };
      made(7);
      for (const k of cands) {
        if (L.length >= 15) break;
        if (mu[k] && gens.length) { made(15); if (L.length >= 15) break; }
        const [u, i] = k.split(':'), q = BY[u].q[+i];
        if (!q || !q[2] || q[2].length < 4) continue;
        const e = [k, mix(q[2].map((_, j) => j))], v = mxQ(e);
        if (v.r >= 0 && v.r < 4 && v.o.length === 4 && new Set(v.o.map(norm)).size === 4 && !seenQ.has(norm(v.q))) { seenQ.add(norm(v.q)); L.push(e); }
      }
      return L;
    };
    let L = pick(allU);
    if (L.length < 15) {
      const more = pick(poolU);
      const keyOf = e => String(mxQ(e).q).trim().replace(/\s+/g,' ');
      const has = new Set(L.map(keyOf));
      for (const e of more) if (L.length < 15 && !has.has(keyOf(e))) { L.push(e); has.add(keyOf(e)); }
    }
    return { s, r, h: 0, m: 'speed', t0: Date.now(), st: 'do', tab: 0, used: 0, Q: { mc: mix(L) }, a: {}, sa: {}, pk: [], ck: {}, lim: Math.max(10, L.length) };
  }
  if (m === 'new') {
    const mu = S.mxu || {}, hsk = id => 12 * (1 + Math.floor(Math.random() * 8e4)) + (mu[id] || 0) % 12;
    // IEN_SAFE7_V1. Apply the same scope to both question pools.
    const allHQ = HQK().filter(id => !id.startsWith('pad') && HQ[id].s === s &&
      hun(HQ[id]).some(u => mxIn(BY[u],r)) && hun(HQ[id]).every(u => mxOk(BY[u],r)));
    const mxvAll = mix(allHQ.filter(id => /^mx[vw]/.test(id))).sort((a, b) => (mu[a] || 0) - (mu[b] || 0));
    const inR = mix(allHQ.filter(id => !/^mx[vw]/.test(id) && hun(HQ[id]).some(u => mxIn(BY[u], r)))).sort((a, b) => (mu[a] || 0) - (mu[b] || 0));
    const chosen = [];
    let pts = 0;
    for (const id of mxvAll) {
      if (chosen.length >= Math.max(1, Math.min(4, Math.ceil(mxvAll.length / 2))) || pts >= 34) break; // leave the others for the next paper
      chosen.push(id); pts += hsum(HQ[id]);
    }
    for (const id of inR) {
      if (chosen.length >= 5 || pts >= 36) break;
      if (!chosen.includes(id) && pts + hsum(HQ[id]) <= 45) { chosen.push(id); pts += hsum(HQ[id]); }
    }
    const Q = {};
    if (chosen.length) Q.hq = chosen.map(id => [id, hsk(id)]);
    if (s === 'biz' || s === 'econ') {
      const D = Object.entries(DG).filter(([, [k, u]]) => k === s && mxIn(BY[u[0]], r)).map(([id]) => id + '|' + hsk(id));
      if (D.length) Q.d = [mix(D).sort((a, b) => (mu[a.split('|')[0]] || 0) - (mu[b.split('|')[0]] || 0))[0]];
    }
    return { s, r, h: 0, m: 'new', t0: Date.now(), st: 'do', tab: 0, used: 0, Q, a: {}, sa: {}, pk: [], ck: {}, lim: 40 };
  }
  if (m === 'weak') {
    const M = mxMake(s, r, 1, null, 0, { weak: 1 });
    M.m = 'weak';
    return M;
  }
  const M = mxFresh(s, r, h);
  M.m = 'std';
  return M;
}
const mxDr = () => { const k = [mxo.s, mxo.r, mxo.h, mxo.m || 'std', day()].join(); if (mxD.k !== k) mxD = { k, M: mxBuild(mxo.s, mxo.r, mxo.h, mxo.m || 'std') }; return mxD.M; };
const mxR = s => s === 'math' ? [['1', '1학기 전체'], ['p1', 'Paper 1'], ['p2', 'Paper 2'], ['all', '전체 섞기']] : [['1', '1학기'], ['2', '2학기'], ['all', '전체']], mxIn = (u, r) => u.sem > 0 && (r === 'all' || (r[0] === 'p' ? u.paper === +r[1] : u.sem === +r)), mxOk = (u, r) => mxIn(u, r) || u.sem < (r === '1' ? 1 : r === 'all' ? 3 : 2);
const mxOn = () => view === 'mx' && !ses && !!S.mx && S.mx.st === 'do';
// 각 줄은 문항, 한국어 채점 요소와 영문 예시의 쌍. 같은 시험은 같은 수치로 복원한다.
function mxExtra() {
  function add(s,u,t,f) {
    const id='mxv'+u, make=r=>{
      const [q,...parts]=f(r);
      return {id,s,t,q,ko:t,rl:1,p:parts.map(([q,...rows])=>({u,q,ko:t,c:rows.map(row=>[1,...row.split('|')])}))};
    };
    HV[id]=make; HQ[id]=make(hvR(1)); HK.push(id);
  }
  // IEN_SAFE59_V1: 시험형 긴 문제 틀 (exam55.js). 파트마다 단원이 다를 수 있다
  if (typeof EX55 !== 'undefined') for (const [id,s,us,t,f] of EX55.L) {
    const U=us.split(' ').filter(u=>BY[u]), make=r=>{ const [q,...parts]=f(r); return {id,s,t,q,ko:t,rl:1,p:parts.map(([q,...rows],i)=>({u:U[i]||U.at(-1),q,ko:t,c:rows.map(x=>{const k=x.indexOf('|'); return [1,x.slice(0,k),x.slice(k+1)];})}))}; };
    if (!U.length || HQ[id]) continue;
    HV[id]=make; HQ[id]=make(hvR(1)); HK.push(id);
  }
  add('math','m2','부등식 오류 찾기',r=>{
    const a=r(2,8);
    return [`A student solves −${a}x + 3 ≥ ${3+a*2} and writes x ≥ −2.`,
      ['Identify the error and solve correctly.',`양변에서 3 빼기|−${a}x ≥ ${a*2}`,'음수로 나누면 부등호가 뒤집힘|Division by a negative reverses the inequality.','해의 범위|x ≤ −2'],
      ['Give a counterexample to the student’s answer.',`반례 대입|x = 0 satisfies the proposed answer but 3 is less than ${3+a*2}.`]];
  });
  add('math','m6','평균과 이상치',r=>{
    const a=r(8,24);
    return [`Five waiting times in minutes are ${a-2}, ${a-1}, ${a}, ${a+1}, ${a+2}. The longest was actually ${a+22}.`,
      ['Find the corrected mean and median.',`총합 수정|New sum = 5 × ${a} + 20`,`평균|Mean = ${a+4} min`,`중앙값|Median = ${a} min`],
      ['Which better represents a typical wait? Explain.','근거 있는 선택|The median is unaffected by the single extreme wait.']];
  });
  add('math','n1','곱의 미분과 접선',r=>{
    const a=r(2,8);
    return [`For y = (x + ${a})eˣ a student writes y′ = eˣ.`,
      ['Explain the error and differentiate.','빠진 항 설명|Both factors vary, so use the product rule.',`미분|y′ = (x + ${a+1})eˣ`],
      ['Find the tangent at x = 0.',`접점|The point is (0, ${a}).`,`접선|y = ${a+1}x + ${a}`]];
  });
  add('math','n6','사다리꼴 근사와 오차',r=>{
    const a=r(2,9);
    return [`The speed of a cyclist is v(t) = ${a} + t² m/s for 0 ≤ t ≤ 2 seconds.`,
      ['Estimate the distance using two equal trapezia.',`함숫값|Speeds are ${a}, ${a+1}, ${a+4}.`,`공식 적용|½(${a} + 2 × ${a+1} + ${a+4})`,`거리|${2*a+3} m`],
      ['Without integrating, explain the direction of the error.','볼록성과 현|The curve is convex so the chords lie above it and the estimate is high.']];
  });
  add('math','n7','조건부확률과 독립성',r=>{
    const a=r(2,7);
    return [`Of 100 students, 40 cycle and 50 swim. Exactly ${a*4} do both.`,
      ['Calculate P(swim | cycle).', '조건에 맞는 분모|Use the 40 cyclists.',`조건부확률|${a*4}/40 = 0.${a}`],
      ['Are cycling and swimming independent in this group?', '전체 확률|P(swim) = 0.5',a===5?'일치|Yes, the probabilities are equal.':'불일치|No, the probabilities differ.']];
  });
  add('math','n10','회귀식의 한계',r=>{
    const a=r(2,6);
    return [`For 2 to 8 hours of revision, a fitted line predicts a mark out of 100 of y = 40 + ${a}x, where x is hours.`,
      ['Predict the marks at 5 and 32 hours.',`범위 안 예측|y(5) = ${40+5*a}`,`범위 밖 예측|y(32) = ${40+32*a}`],
      ['Give two reasons to reject the second prediction.','외삽|32 is outside the observed range.','점수 상한|The prediction exceeds 100.']];
  });
  add('tech','t1','등비수열로 모델 검증',r=>{
    const a=r(3,9);
    return [`The first rebound of a ball reaches ${a} m. Each subsequent rebound reaches half the previous height.`,
      ['Model the nth rebound and find the fourth height.',`일반항|hₙ = ${a}(½)ⁿ⁻¹`,`네 번째|${a}/8 m`],
      ['A coach expects the sum of all rebound heights to exceed twice the first. Assess this.',`무한합|S = ${a}/(1 − ½) = ${2*a} m`,'비교|It approaches twice the first height but never exceeds it.']];
  });
  add('tech','t3','호와 현 구별',r=>{
    const a=r(3,9);
    return [`A wiper of length ${a} cm turns through 60°. A student says its tip travels ${a} cm.`,
      ['Calculate the arc length exactly.','라디안 변환|60° = π/3 radians',`호의 길이|${a}π/3 cm`],
      ['Explain what the student measured and why it is shorter.',`현 계산|The chord measures 2 × ${a} sin 30° = ${a} cm.`,'직선거리|The chord is the direct path between the endpoints.']];
  });
  add('tech','t12','변위와 이동 거리',r=>{
    const a=r(2,7);
    return [`A trolley has velocity v = 2t − ${2*a} m/s from t = 0 to t = ${2*a} s.`,
      ['When does it reverse and what is the total displacement?',`방향 전환|v changes sign at ${a} s.`,'부호 있는 넓이|The two signed areas cancel, giving 0 m.'],
      ['Determine the total distance travelled.',`삼각형 하나|Each triangle has area ½ × ${a} × ${2*a} = ${a*a}.`,`절댓값 합|Distance = ${2*a*a} m.`]];
  });
  add('tech','t5','지수 감소와 임계점',r=>{
    const a=r(2,8);
    return [`A signal starts at 80 units and halves every ${a} minutes at a constant proportional decay rate.`,
      ['Model the strength at time t in minutes.', '지수 모형|Use exponential decay with initial value 80.',`반감기 적용|S = 80(½)^(t/${a})`],
      ['At which whole minute is the signal first strictly below 10?',`경계값|S = 10 at ${3*a} min.`,`엄격한 부등식|First below at ${3*a+1} min.`]];
  });
  add('fm','x1','반례와 증명',r=>{
    const a=2*r(1,6);
    return [`Claim: n² + ${a}n is even for every integer n.`,
      ['Disprove the claim.', '홀수 대입|Take n = 1.',`반례 확인|The result is ${a+1}, which is odd.`],
      ['Prove a corrected statement about parity.',`인수분해|n(n + ${a}) has factors of the same parity.`,'두 경우 증명|Even times even is even and odd times odd is odd, so the result has the parity of n.']];
  });
  add('fm','x3','특이행렬과 해의 개수',r=>{
    const a=r(2,8);
    return [`Consider x + 2y = ${a} and 3x + 6y = k.`,
      ['Explain why there is no unique solution.', '행렬식|det = 6 − 6 = 0','종속성|The coefficient rows are proportional.'],
      ['Classify the solutions for all k.',`일치|Infinitely many when k = ${3*a}.`,`모순|No solution when k ≠ ${3*a}.`]];
  });
  add('fm','x20','직선과 평면의 위치',r=>{
    const a=r(2,8);
    return [`A line has position vector (1, ${a}, k) + t(1, −1, 0). A plane has equation x + y + z = ${a+4}.`,
      ['Show that the line cannot meet the plane at exactly one point.', '법선|A normal is (1, 1, 1).','내적|Its dot product with the direction is zero.'],
      ['Classify the line for every k.',`대입|The sum of coordinates is ${a+1} + k.`,'분류|The line lies in the plane for k = 3 and is disjoint otherwise.']];
  });
  add('fm','x12','적분인자와 장기 거동',r=>{
    const a=r(2,9);
    return [`Solve y′ + y = ${a}, with y(0) = ${a+3}.`,
      ['Use an integrating factor.', `적분인자|(eˣy)′ = ${a}eˣ`,`적분|y = ${a} + Ce⁻ˣ`,'초기값|C = 3'],
      ['Describe the approach to equilibrium.',`극한|y decreases towards ${a} from above as the exponential vanishes.`]];
  });
  add('chem','c1','동위원소 비율 역산',r=>{
    const a=r(1,4);
    return [`An element has isotopes of masses 35 and 37 u only. Its mean atomic mass is 35.${2*a} u.`,
      ['Find the percentage of the heavier isotope.',`가중평균|35(1 − x) + 37x = 35.${2*a}`,`백분율|x = ${10*a}%`],
      ['A classmate reports the heavier isotope as the majority. Check this without solving again.', '중점|The equal mixture would average 36 u.','평균의 위치|The mean is below 36 u, so the lighter isotope dominates.']];
  });
  add('chem','c6','측정 불확도 비교',r=>{
    const a=r(2,6);
    return [`A volume is found by subtracting two readings, each with a maximum error of ±0.05 mL. The difference is ${a*5} mL.`,
      ['Find the maximum absolute and percentage uncertainty.', '최대 오차 합|0.05 + 0.05 = 0.10 mL',`상대 오차|100 × 0.10 / ${a*5} = ${+(2/a).toFixed(3)}% approximately`],
      ['What changes if the volume doubles with the same reading errors?', '절대 오차|The absolute bound stays at 0.10 mL.','비율|The percentage uncertainty halves.']];
  });
  add('chem','c7','에너지 도표 해석',r=>{
    const a=r(2,8)*10;
    return [`Energy levels in kJ mol⁻¹ are 0 for reactants, ${a+60} for the peak and −${a} for products.`,
      ['Find ΔH and the reverse activation energy.',`엔탈피 변화|ΔH = −${a} kJ mol⁻¹`,`역반응 장벽|${a+60} − (−${a}) = ${2*a+60} kJ mol⁻¹`],
      ['A catalyst lowers the peak by 20 kJ mol⁻¹. What changes?', '장벽 비교|Both barriers fall by 20 kJ mol⁻¹.','상태함수|ΔH is unchanged because the endpoints are unchanged.']];
  });
  add('chem','c9','평형과 반응 속도 구분',r=>{
    const a=r(2,5);
    return [`For the ideal gas equilibrium A ⇌ 2B the volume is suddenly divided by ${a} at constant temperature.`,
      ['How does the concentration quotient change immediately?', '반응 지수|Q = [B]²/[A]',`농도 변화|Both concentrations increase by a factor of ${a}, so Q becomes ${a}Kc.`],
      ['Predict the net direction and explain whether Kc changes.', '이동|Q exceeds Kc, so the reverse reaction is favoured.','온도|Kc stays constant at fixed temperature.']];
  });
  add('bio','bi16','배율과 단위 검증',r=>{
    const a=r(2,8);
    return [`A printed image of a leaf cell is ${a*10} mm long at ×500.`,
      ['Calculate actual length in µm.',`단위 변환|Image length = ${a*10000} µm.`,`배율 적용|Actual length = ${a*20} µm.`],
      ['The image is reprinted twice as long. Evaluate the old label.', '배율|It should now read ×1000.','실제 크기|The cell itself is unchanged.']];
  });
  add('bio','bi22','그래프와 제한 요인',r=>{
    const a=r(3,9);
    return [`Relative photosynthesis rates at light levels 1, 2, 3 and 4 are ${a}, ${2*a}, ${3*a} and ${3*a}.`,
      ['Sketch a line graph and identify the plateau.', '축과 눈금|Label light level horizontally and relative rate vertically with linear scales.',`좌표와 구간|Join all four points with a plateau at ${3*a} from 3 to 4.`],
      ['Can these data identify carbon dioxide as the limiting factor?', '빛의 영향|More light produced no measured increase at the last step.','대안|No, temperature or another factor could also limit the rate.']];
  });
  add('bio','bi17','심박출량 비교',r=>{
    const a=r(5,9)*10;
    return [`At rest the heart rate is 60 beats/min and stroke volume is ${a} mL. During activity the values are 120 beats/min and ${a+10} mL.`,
      ['Find both cardiac outputs in L/min.',`안정 시|60 × ${a} / 1000 = ${(a*.06).toFixed(1)} L/min`,`활동 시|120 × ${a+10} / 1000 = ${((a+10)*.12).toFixed(1)} L/min`],
      ['Evaluate the claim that output simply doubled.', '비교|Output more than doubled.','이유|Stroke volume also increased and output is the product of the two variables.']];
  });
  add('bio','bi21','통계와 인과관계',r=>{
    const a=r(1,4);
    return [`A survey of trees finds a positive association between height and distance from a road, with p = 0.0${a}.`,
      ['State a null hypothesis and apply a 5% significance level.', '귀무가설|There is no association in the population.','판단|Reject the null as p is below 0.05.'],
      ['Does moving a tree away from the road guarantee greater growth?', '한계|No, observational association does not establish causation.','교란변수|Age or soil quality may vary with distance.']];
  });
  function data(s,u,title,f){
    DG['mxD'+u]=[s,[u],r=>{
      const [q,tb,...rows]=f(r);
      return {q,ko:title,tb,qs:rows.map(([p,a,t],i)=>[p+' ('+(s==='econ'?[2,4,4]:[4,4,6,6])[i]+')',title,a,t])};
    }];
  }
  data('econ','e3','요금과 수입',r=>{
    const n=r(2,8)*100;
    return ['A ferry operator changes its fare. Use original values for percentage changes.',[['Month','Fare','Trips'],['May','£10',n+''],['June','£11',n*.8+'']],
    ['Calculate observed price elasticity of demand.','−20% / 10% = −2.','변화율과 대입 각 1점'],
    ['Explain the change in monthly revenue.',`Revenue falls from £${n*10} to £${n*88/10}. The proportionate fall in trips exceeds the fare increase, reducing revenue by 12%.`,'두 달 수입 각 1점, 방향과 이유 각 1점'],
    ['Should the operator reverse the rise? Assess the evidence.','After a 12% revenue fall, a reversal could restore sales if demand is stable. Seasonal travel may explain the decline. Compare like months and check extra costs before cutting fares.','권고, 수치 근거, 다른 원인, 추가 자료 각 1점']];
  });
  data('econ','e20','가격 상한의 효과',r=>{
    const n=r(4,9)*10;
    return ['A town sets a maximum rent of £600. The table covers comparable rooms.',[['Rent','Demand','Supply'],['£600',n+20+'',n-10+''],['£700',n+'',n+'']],
    ['Calculate the shortage under the cap.',`${n+20} − ${n-10} = 30 rooms.`,'계산식과 단위 포함 답 각 1점'],
    ['Explain two effects on tenants.',`Successful tenants save £100 each month. Only ${n-10} rooms are supplied, so others may face queues and search costs.`,'효과별 표 근거와 결과 각 1점'],
    ['Assess a subsidy for building extra rooms alongside the cap.','Lower costs could raise supply and narrow the 30-room gap. If land is scarce the response may be small, so fund only where extra supply is feasible.','작동 원리, 부족량 연결, 제약, 조건부 결론 각 1점']];
  });
  data('econ','e22','물가와 실질 임금',r=>{
    const n=r(2,6)*100;
    return ['A household has one wage and no other income.',[['Year','CPI','Weekly wage'],['1','100','£'+n],['2','110','£'+(n*11/10)]],
    ['Calculate inflation.','(110 − 100) / 100 × 100 = 10%.','식과 결과 각 1점'],
    ['Assess the change in real wages.',`The wage rises by 10%. Dividing £${n*11/10} by 1.10 gives £${n} at base prices. Average purchasing power is unchanged.`,'명목 변화, 물가 조정, 계산, 해석 각 1점'],
    ['Does this prove the household is equally well off?','No. Its own food share may exceed the CPI weight. If food prices rose faster than 10%, its purchasing power could fall. Check household spending weights.','판단, 가중치, 구체적 예, 필요한 자료 각 1점']];
  });
  data('econ','e26','환율과 수입 비용',r=>{
    const n=r(2,8)*100;
    return ['A UK retailer pays a fixed dollar price per item.',[['Period','USD per GBP','Invoice'],['A','1.50','$'+3*n],['B','1.20','$'+3*n]],
    ['Calculate the sterling cost in B.',`$${3*n} / 1.20 = £${2.5*n}.`,'나눗셈과 답 각 1점'],
    ['Explain the effect on profit per item at a fixed selling price.',`Sterling depreciates. Cost rises from £${2*n} to £${2.5*n}, cutting profit by £${n/2} if other costs are unchanged.`,'방향, 이전 비용, 차액, 이익 연결 각 1점'],
    ['Evaluate whether UK consumer prices must rise immediately.','The 25% cost rise creates pressure, but retailers may absorb costs to retain customers. Existing stock delays pass-through, so an immediate rise is uncertain.','비용 근거, 경쟁, 시차, 결론 각 1점']];
  });
  data('biz','b5','손익분기와 생산 한도',r=>{
    const n=r(5,9)*100;
    return ['A bakery chooses a monthly plan. Both charge £8 per unit and have capacity for '+(n+80)+' units. Expected demand is '+n+'.',[['Plan','Fixed cost','Variable per unit'],['A','£'+3*n,'£5'],['B','£'+(4*n+80),'£4']],
    ['Calculate both break-even outputs.',`A = ${3*n}/3 = ${n}. B = ${4*n+80}/4 = ${n+20} units.`,'각 공헌이익과 손익분기량 각 1점'],
    ['Compare profits at expected demand.',`A earns £0. B earns 4 × ${n} − ${4*n+80} = −£80. A leads by £80.`,'계획별 식과 계산 각 1점'],
    ['Can B outperform A within capacity? Justify.',`The extra £1 contribution must recover £${n+80} additional fixed cost. Equality occurs at ${n+80} units, the capacity limit, so B cannot win.`,'차이 분석, 교차점, 한도와 판단 각 2점'],
    ['Recommend a plan if demand is uncertain.','Choose A. Lower fixed costs limit losses below forecast and B can only tie at capacity. Reconsider if capacity expands and orders exceed the crossover.','계산 근거, 위험 분석, 재검토 조건 각 2점']];
  });
  data('biz','b6','현금흐름과 외상 매출',r=>{
    const n=r(2,7)*100;
    return ['Opening cash is £'+n+'. A customer may delay £'+2*n+' of May receipts until June.',[['Month','Receipts','Payments'],['May','£'+3*n,'£'+3*n],['June','£'+4*n,'£'+3*n]],
    ['Calculate both baseline closing balances.',`May £${n} + £${3*n} − £${3*n} = £${n}. June closes at £${2*n} after £${n} net inflow.`,'각 달 순유입과 잔액 각 1점'],
    ['Recalculate both balances with the delay.',`May falls to −£${n}. June adds £${3*n}, restoring £${2*n}.`,'각 달 조정과 잔액 각 1점'],
    ['Explain why profitable firms may still miss payments.',`Sales can precede collection. A £${n} May gap can block wages before June receipts arrive, risking disruption. Cash receipts alone cannot show profit.`,'발생 시점, 사례 수치, 운영 영향 각 2점'],
    ['Evaluate an overdraft against an early payment discount.',`An overdraft of at least £${n} covers the month-end gap but incurs interest. A discount cuts margins and may fail. Secure the facility if its cost is lower and review daily cash needs.`,'두 대안 각 2점, 조건부 판단 2점']];
  });
  data('biz','b4','생산성과 품질',r=>{
    const n=r(3,9)*100;
    return ['A factory compares two shifts of 100 labour hours each. Defects cannot be sold.',[['Shift','Output','Defects'],['A',n+'','0'],['B',n+40+'','60']],
    ['Calculate gross output per hour.',`A = ${n}/100 = ${n/100}. B = ${n+40}/100 = ${(n+40)/100} units per hour.`,'각 식과 단위 포함 답 각 1점'],
    ['Calculate saleable output per hour.',`A remains ${n/100}. B = (${n+40} − 60)/100 = ${(n-20)/100}.`,'판매 가능 수량과 시간당 수량 각 1점씩'],
    ['Evaluate a bonus based on gross output.', 'B leads by 0.4 units per hour but produces 0.2 fewer saleable units per hour. A volume bonus might reward rushing, waste and higher unit cost.','수치 비교, 행동 유인, 비용 영향 각 2점'],
    ['Recommend a fairer measure and explain one limitation.','Reward saleable units per hour subject to safety checks. This favours A and discourages waste, but adjust for product complexity before comparing shifts.','지표, 사례 연결, 한계와 보완 각 2점']];
  });
  data('biz','b28','재주문과 공급 지연',r=>{
    const n=r(2,9)*10;
    return ['A shop orders when stock reaches expected lead-time demand plus a buffer. Demand is constant.',[['Daily sales','Lead time','Buffer'],[n+'','4 days',n+'']],
    ['Calculate the reorder level.',`4 × ${n} + ${n} = ${5*n} units, including one day of safety stock.`,'수요 계산 2점, 완충 재고 반영 2점'],
    ['Calculate the shortage if delivery takes six days after ordering.',`Demand = 6 × ${n} = ${6*n}. Available = ${5*n}. Shortage = ${n} units or one day.`,'수요, 재고, 부족 수량, 일수 각 1점'],
    ['Assess doubling the buffer.',`${2*n} units of buffer cover two extra days. This protects sales in a six-day wait but ties up cash and risks spoilage.`,'변경량, 서비스 효과, 비용 각 2점'],
    ['Recommend a response if delays are rare.','Compare expected lost margin with annual holding cost. Retain the smaller buffer if storage is costly and arrange emergency supply, unless a stockout would lose key customers.','비용 비교, 대안, 조건부 판단 각 2점']];
  });
}
mxExtra();
// 손풀이 전용 문제. 각 채점 요소는 1점이고, 풀이 중에는 공개하지 않는다.
function handPlus(){
  const add=(s,u,t,q,ko,parts)=>{
    const id='pad'+u;
    HQ[id]={id,s,t,q,ko,p:parts.map(([q,ko,...a])=>({u,q,ko,c:a.map(x=>[1,...x.split('|')])}))};
    HK.push(id);
  };
  add('math','m5','역함수와 정의역','Let f(x) = (x − 3)² for x ≥ 3.','함수의 정의역은 3 이상이에요.',[
    ['Find the inverse and its domain.','역함수와 그 정의역을 구하세요.','양의 제곱근 선택|x − 3 = √y since x ≥ 3.','식 정리|f⁻¹(x) = 3 + √x.','정의역|x ≥ 0.'],
    ['Would the inverse still be a function if the restriction were removed? Justify.','정의역 제한이 없다면 역함수가 존재할까요?','반례|f(2) = f(4) = 1.','일대일 조건|No, the same output would have two inverse images.']]);
  add('math','n8','보증 비용과 확률','Each of four independent orders has a 0.1 probability of a refund. A refund costs £20.','독립인 주문 네 건의 환불 확률은 각각 0.1이고 건당 비용은 20파운드예요.',[
    ['Calculate the probability of at least one refund.','한 건 이상 환불될 확률을 구하세요.','여사건|P(no refund) = 0.9⁴.','차감|1 − 0.9⁴ = 0.3439.'],
    ['Find the expected cost and explain why this budget may be insufficient.','기대 비용을 구하고 위험을 설명하세요.','기대 건수|E(X) = 4 × 0.1 = 0.4.','비용|£20 × 0.4 = £8.','위험|Even a single refund costs £20, more than £8.']]);
  add('tech','t2','근사의 오차 방향','A sensor reports a ratio (1 + x)⁴, where x = 0.02.','센서의 비율 식에서 x는 0.02예요.',[
    ['Expand up to and including the x² term.','이차항까지 전개하세요.','이항계수|The first coefficients are 1, 4 and 6.','전개|1 + 4x + 6x².'],
    ['Estimate the ratio. Bound the absolute error by 0.00004.','비율을 근사하고 절대 오차가 0.00004보다 작음을 보이세요.','근사|1.0824.','남은 항|4x³ + x⁴.','상한 확인|0.00003216 is below 0.00004.']]);
  add('tech','t11','벡터로 최단거리 찾기','A drone follows r = (3, 4) + t(1, −2) metres for t ≥ 0.','드론의 위치가 주어지고 시간은 0 이상이에요.',[
    ['Express squared distance from the origin in completed square form.','원점까지 거리의 제곱을 완전제곱식으로 정리하세요.','성분 제곱합|(3+t)² + (4−2t)².','전개|5t² − 10t + 25.','완전제곱|5(t−1)² + 20.'],
    ['Find the closest position and distance.','가장 가까운 위치와 거리를 구하세요.','최소 시점과 위치|At t = 1 the position is (4, 2).','거리|√20 = 2√5 m.']]);
  add('fm','x2','복소수 주장 검증','A student claims that |z + w| = |z| + |w| for any complex numbers.','두 복소수의 합의 절댓값에 관한 주장이에요.',[
    ['Test the claim with z = 3 and w = 4i.','제시된 값으로 주장을 판단하세요.','좌변|√(9+16) = 5.','우변|3 + 4 = 7.','결론|The claim fails because 5 ≠ 7.'],
    ['Give a non-zero pair for which equality holds and describe its geometry.','등식이 성립하는 영이 아닌 두 수와 기하적 이유를 쓰세요.','사례|z = i and w = 2i give 3 on each side.','방향|Both point along the same ray.']]);
  add('fm','x26','중근과 초기 조건','Consider y″ − 4y′ + 4y = 0, with y(0) = 1 and y′(0) = 0.','두 초기 조건을 만족하는 해를 구해 보세요.',[
    ['Explain why a single exponential term is insufficient.','지수함수 한 항만으로 부족한 이유를 설명하세요.','특성방정식|(m − 2)² = 0.','초기 조건 모순|Ce²ˣ would require C = 1 but then y′(0) = 2.'],
    ['Solve and find the zero of the solution.','해와 그 영점을 찾으세요.','일반해|y = (A + Bx)e²ˣ.','초기값|A = 1 and B + 2A = 0, so B = −2.','영점|The exponential never vanishes, so x = ½.']]);
  add('econ','e4','외부 비용과 효율','At the market output of 100 units, marginal private cost and marginal social benefit are both £12. Marginal external cost is £3.','시장 거래량 100에서 사적 한계비용과 사회적 한계편익은 12파운드, 외부 한계비용은 3파운드예요.',[
    ['Calculate marginal social cost and assess the last unit.','사회적 한계비용과 마지막 단위의 효과를 구하세요.','비용 합|MSC = £12 + £3 = £15.','순편익|The last unit reduces welfare by £3.'],
    ['Sketch the standard negative production externality diagram.','생산의 부정적 외부효과를 그리세요.','축과 곡선|Label quantity and cost/benefit, with MSC above MPC.','균형|Show the market at MPC = MSB and the optimum at MSC = MSB, assuming no consumption externality.','후생 손실|Shade between MSC and MSB from the optimum to 100.']]);
  add('econ','e12','성장률과 생활 수준','Real GDP rises by 5% and population rises by 2%.','실질 GDP는 5%, 인구는 2% 증가했어요.',[
    ['Calculate growth in real GDP per head to two decimal places.','1인당 실질 GDP 증가율을 소수 둘째 자리까지 구하세요.','비율|1.05 / 1.02.','백분율 변환|(1.05 / 1.02 − 1) × 100 = 2.94%.'],
    ['Evaluate the claim that everyone is better off.','모두의 생활 수준이 올랐다는 주장을 평가하세요.','평균의 한계|Per capita GDP is an average.','분배 사례|The gains may accrue mainly to the richest households.','판단 근거|Check real incomes by income group before accepting the claim.']]);
  add('biz','b22','매출 성장의 착시','Revenue rises from £100,000 to £120,000 and gross profit rises from £40,000 to £42,000.','매출은 10만에서 12만 파운드로, 매출총이익은 4만에서 4만 2천 파운드로 늘었어요.',[
    ['Calculate both gross profit margins and their change.','두 기간 매출총이익률과 차이를 계산하세요.','이전|40,000 / 100,000 = 40%.','이후|42,000 / 120,000 = 35%.','단위|A fall of 5 percentage points.'],
    ['Explain why the results can coexist and suggest one check.','두 결과가 공존하는 이유와 확인할 자료를 쓰세요.','규모 효과|More sales can offset less gross profit per pound.','확인|Compare unit input costs or discounts between periods.']]);
  add('biz','b27','품질 개선 투자','A £600 monthly inspection cuts monthly returns from 70 to 30. Each avoided return saves £18.','매달 600파운드인 검사로 반품이 70건에서 30건으로 감소했어요. 건당 절감액은 18파운드예요.',[
    ['Calculate the monthly net benefit.','월 순편익을 구하세요.','절감액|40 × £18 = £720.','순편익|£720 − £600 = £120.'],
    ['Find the minimum whole number of avoided returns needed to cover costs. Advise the manager.','비용 회수에 필요한 최소 건수와 판단을 쓰세요.','기준|600 / 18 = 33.33…','올림|At least 34 avoided returns.','조건부 판단|Keep inspection if reductions persist and are attributable to inspection.']]);
  add('chem','c3','몰수와 입자 수','Compare 9.0 g of H₂O and 22.0 g of CO₂. Their molar masses are 18.0 and 44.0 g mol⁻¹.','물과 이산화탄소 시료의 질량과 몰 질량이 주어졌어요.',[
    ['Compare the numbers of molecules.','분자 수를 비교하세요.','물|9/18 = 0.50 mol.','이산화탄소|22/44 = 0.50 mol.','분자 수|Both contain 0.50 times the Avogadro constant in molecules.'],
    ['Compare the amounts of oxygen atoms.','산소 원자의 몰수를 비교하세요.','원자 수 반영|H₂O contains 0.50 mol of O atoms.','비교|CO₂ contains 1.00 mol of O atoms, twice as many.']]);
  add('chem','c23','헤스 법칙과 부호','For three states of the same system, ΔH(A → B) = −90 kJ mol⁻¹ and ΔH(A → C) = −35 kJ mol⁻¹.','같은 계의 세 상태 사이의 엔탈피 변화가 주어졌어요.',[
    ['Draw a cycle and find ΔH(B → C).','순환도를 그리고 B에서 C로의 변화를 구하세요.','경로|Draw B → A → C and B → C.','역방향|B → A contributes +90.','합|+90 − 35 = +55 kJ mol⁻¹.'],
    ['Explain the sign and why the path is irrelevant.','부호와 경로가 무관한 이유를 설명하세요.','상태 비교|C has higher enthalpy than B.','상태함수|Enthalpy change depends only on the endpoints.']]);
  add('bio','bi9','기체 교환과 모형','Two model exchange surfaces have equal concentration differences. Surface B has twice the area and three times the thickness of A.','농도 차는 같고 B는 A보다 면적이 2배, 두께가 3배예요.',[
    ['Using a simple diffusion model, compare the rates.','단순 확산 모형으로 속도를 비교하세요.','모형|Rate is proportional to area divided by thickness at a fixed concentration difference and diffusivity.','비율|B/A = 2/3 for equal diffusivity.','해석|B is about one third slower.'],
    ['Explain why area alone cannot predict the rate in a lung.','폐의 표면적만으로 속도를 판단하기 어려운 이유를 쓰세요.','거리|Thickness affects diffusion distance.','농도 차|Ventilation and blood flow help maintain the concentration difference.']]);
  add('bio','bi8','호흡과 순기체 교환','A leaf takes up a net 7 units of CO₂ per hour in light and releases 3 units per hour in darkness.','잎이 빛에서 시간당 이산화탄소 7단위를 순흡수하고 어둠에서 3단위를 방출해요.',[
    ['Estimate gross photosynthetic uptake and state your assumption.','총흡수량과 필요한 가정을 쓰세요.','관계|Net uptake = gross uptake − respiration.','가정|Assume equal respiration rates in light and darkness.','추정|7 + 3 = 10 units per hour.'],
    ['Explain why net uptake of zero need not mean photosynthesis has stopped.','순흡수가 0일 때 광합성이 멈췄다고 단정할 수 없는 이유를 쓰세요.','상쇄|Respiration can release as much CO₂ as photosynthesis removes.','예시|Both fluxes could be 3 units per hour.']]);
}
handPlus();
if (typeof HAND61 === 'function') HAND61(); // IEN_SAFE61_V1: 늘 똑같던 손풀이 42개를 바뀌게 한다 (hand61.js)
// 연습 전용 글감. 기존 모의고사의 출제 목록은 유지한다.
const extraWriting=[];
function addWriting(){
  const put=x=>{WR[x.id]=x;extraWriting.push(x);};
  for(const [key,[s,u,make]] of Object.entries(DG)){
    if(!key.startsWith('mxD')) continue;
    const x=make(hvR(641));
    put({...x,s,u,id:'lab'+key,kind:'d',k:[],t:x.ko,ko:'표에 있는 수치를 근거로 각 문항에 답하세요.',
      qs:x.qs.map(([q,,a,tip])=>[q,/calculate|find|recalculate/i.test(q)?'계산 과정과 단위를 쓰세요.':'표의 근거를 들어 결론까지 설명하세요.',a,tip])});
  }
  function drill(s,u,t,q,ko,weak,why,lines){
    const social=s==='econ', id='lab'+u;
    put({id,s,u:[BY[u]?u:'b6'],t,q,ko,kind:social?'t':'x',mk:social?2:1,k:[],C:[[weak,why]],pt:lines.map(x=>x.split('|'))});
  }
  drill('econ','e5','간접세 부담은 누가 질까','Explain why consumers may bear most of a specific tax on a good.','특정 재화에 부과한 종량세의 대부분을 소비자가 부담할 수 있는 이유를 설명하세요.','Shops raise prices because the tax is high.','세금 크기만으로 부담 비율을 알 수 없어요. 수요와 공급의 반응을 비교하세요.',[
    'A specific tax is a fixed charge per unit traded.|종량세를 단위당 금액으로 정의',
    'It creates a gap between the buyer’s price and the seller’s net receipt.|세금이 두 가격 사이에 만드는 차이',
    'Demand may be relatively inelastic if close substitutes are scarce.|대체재 부족과 수요 반응 연결',
    'If supply is more elastic, sellers can reduce supply more easily than buyers can reduce purchases.|공급과 수요의 상대적 탄력성 비교',
    'The price paid then rises by more than the net price received falls, leaving buyers with most of the burden.|두 가격의 변화 폭과 귀착 연결']);
  drill('econ','e11','실업률 하락의 두 가지 이유','Explain how measured unemployment can fall without a rise in employment.','취업자가 늘지 않아도 실업률이 하락할 수 있는 이유를 설명하세요.','Unemployment fell because people gave up.','누가 경제활동인구에서 빠졌는지와 분모의 변화를 보여 주세요.',[
    'The unemployment rate measures unemployed people as a share of the labour force.|실업률의 분자와 분모 정의',
    'Suppose 90 people work and ten are unemployed, giving a rate of 10%.|시작 수치를 이용한 계산',
    'If five stop actively seeking work, they may become economically inactive.|구직 중단과 비경제활동인구의 관계',
    'There are now five unemployed people in a labour force of 95, so the rate is about 5.26%.|분모까지 바꿔 계산',
    'Employment remains at 90, so the lower rate reflects withdrawal rather than job creation.|취업자 수 비교와 해석']);
  /* === EXTRA_WRITING_V2 (+12 NCUK structured writing prompts) === */
  drill('econ','e14','최저임금 인상의 고용 효과','Explain why raising the national minimum wage may not always cause unemployment.','최저임금 인상이 항상 실업을 늘리지 않을 수 있는 이유를 설명하세요.','Workers get more money so they work harder.','수요·공급 탄력성과 수요 독점(monopsony) 등 시장 구조를 근거로 들어야 해요.',[
    'A minimum wage is a legally enforced price floor set above the free-market wage.|최저임금을 법적 가격하한으로 정의',
    'If the labour market is a monopsony, a minimum wage can raise both wages and employment simultaneously.|수요독점 노동시장에서 임금·고용 동시 상승',
    'If demand for labour is wage-inelastic (e.g. labour is a small share of total cost), job losses are minimal.|노동수요가 비탄력적일 때 고용 감소 미미',
    'Higher wages can boost worker morale, retention, and productivity, offsetting higher wage costs.|생산성·이직률 개선으로 비용 상쇄',
    'Higher disposable income for low-paid workers increases consumption and aggregate demand.|저소득층 소비 증가 → 총수요(AD) 확대']);
  drill('econ','e18','금리 인상이 인플레이션을 잡는 경로','Explain how an increase in interest rates can reduce demand-pull inflation.','기준금리 인상이 수요견인 인플레이션을 낮추는 전달 경로를 설명하세요.','High interest rates make prices go down.','소비·투자·환율 경로와 AD 곡선 이동을 단계별로 연결하세요.',[
    'Demand-pull inflation occurs when aggregate demand grows faster than aggregate supply near full capacity.|수요견인 인플레이션 정의',
    'Higher interest rates raise borrowing costs and reward saving, reducing household consumption (C).|대출비용 증가·저축 유인 → 소비(C) 감소',
    'Firms face higher financing costs, delaying capital projects and reducing investment (I).|기업 차입비용 상승 → 투자(I) 감소',
    'Hot money inflows appreciate the currency, making exports dearer and imports cheaper, lowering net exports (X − M).|환율 상승 → 순수출(X−M) 감소',
    'Aggregate demand shifts left, easing upward pressure on the general price level.|AD 좌측 이동 → 물가 상승 압력 완화']);
  drill('econ','e21','관세 부과의 국내 후생 영향','Explain how imposing a tariff on imported goods affects domestic consumers and producers.','수입 관세 부과가 국내 소비자와 생산자에게 미치는 영향을 설명하세요.','Tariffs protect local firms and make imports expensive.','가격 상승, 국내 생산량 증가, 소비자 잉여 감소, 사중손실을 연결하세요.',[
    'A tariff is a tax placed on imported goods, raising the domestic price above the world price.|관세 정의와 국내 가격 상승',
    'Domestic producers expand output along their supply curve, gaining higher producer surplus and revenue.|국내 생산량 확대 및 생산자 잉여 증가',
    'Domestic consumers pay a higher price and buy less overall, reducing consumer surplus.|소비자 가격 상승·소비량 축소 → 소비자 잉여 감소',
    'The government collects tariff revenue equal to the tariff per unit times remaining imports.|정부 관세 수입 발생',
    'Production and consumption inefficiencies create a net deadweight welfare loss for society.|생산·소비 왜곡으로 순후생손실(DWL) 발생']);
  drill('biz','b10','현금흐름과 이익의 차이','Explain why a profitable business can still fail due to cash flow problems.','흑자 기업이 현금흐름 문제로 도산할 수 있는 이유를 설명하세요.','They spent too much money on equipment.','발생주의 이익과 실제 현금 유입 시점(외상매출·재고·과잉거래)의 차이를 설명하세요.',[
    'Profit records revenue when sales are made, whereas cash flow tracks actual money entering and leaving the bank.|이익(발생주의)과 현금흐름의 차이 정의',
    'Offering long trade credit (e.g. 60–90 days) to customers delays cash inflows while bills fall due immediately.|외상매출 기간이 길어 현금 유입 지연',
    'Holding excessive inventory ties up working capital that cannot be used to pay wages or suppliers.|과다 재고에 운전자본이 묶임',
    'Rapid expansion (overtrading) forces upfront spending on stock and staff before sales cash arrives.|과잉거래(overtrading)로 선지출 급증',
    'Without sufficient liquidity or overdraft facilities, the firm becomes insolvent despite reporting an accounting profit.|유동성 부족 → 흑자 도산(insolvency)']);
  drill('biz','b14','가격 스키밍 vs 침투 가격 전략','Explain when a firm should use price skimming rather than penetration pricing for a new product.','신제품 출시 시 침투가격 대신 스키밍 가격을 써야 하는 조건을 설명하세요.','Skimming makes more money quickly.','제품 혁신성, 브랜드 충성도, PED, R&D 회수 필요성을 연결하세요.',[
    'Price skimming sets a high initial price to target early adopters before lowering it over time.|스키밍 가격 정의',
    'It works best when the product has strong USP, patent protection, and few close substitutes (inelastic demand).|독보적 USP·특허·비탄력적 수요 조건',
    'High initial margins help recover heavy R&D and launch marketing costs rapidly.|막대한 R&D·출시 비용 조기 회수',
    'High price signals premium quality and prestige, reinforcing brand positioning.|고가격 → 프리미엄 브랜드 이미지 강화',
    'By contrast, penetration pricing suits mass markets with strong rivals where rapid market share is vital.|경쟁 치열한 대중시장(침투가격)과 대조']);
  drill('biz','b19','린 생산(JIT)의 장단점','Explain the benefits and risks of adopting Just-in-Time (JIT) inventory management.','적시생산(JIT) 재고관리 도입의 장점과 리스크를 설명하세요.','JIT saves storage space but can run out of stock.','재고유지비·현금흐름 개선과 공급망 차질·대량구매 할인 상실을 균형 있게 쓰세요.',[
    'JIT orders raw materials only as needed for production, minimising buffer stock.|JIT 정의와 안전재고 최소화',
    'It cuts warehousing, insurance, and obsolescence costs while freeing up working capital.|보관·폐기 비용 절감 및 현금흐름 개선',
    'However, any supplier delay or transport strike can halt the entire production line.|공급망 지연 시 생산 전면 중단 위험',
    'Frequent small deliveries forfeit bulk-buying discounts and raise administration/delivery costs.|소량 빈번 발주로 대량구매 할인 상실',
    'Success depends on reliable local suppliers, accurate demand forecasting, and flexible staff.|성공 조건(신뢰 공급처·정확한 예측)']);
  drill('chem','c12','촉매가 반응속도를 높이는 원리','Explain, using the Maxwell-Boltzmann distribution, how a catalyst increases the rate of a reaction.','맥스웰-볼츠만 분포를 이용해 촉매가 반응속도를 높이는 원리를 설명하세요.','A catalyst makes particles move faster.','입자 에너지는 그대로이고 활성화에너지(Ea)가 낮아진다는 점을 정확히 쓰세요.',[
    'A catalyst provides an alternative reaction pathway with a lower activation energy (Ea).|대체 반응 경로와 낮은 활성화에너지(Ea)',
    'The shape and peak of the Maxwell-Boltzmann energy distribution curve remain unchanged at constant temperature.|일정 온도에서 분포 곡선 모양은 불변',
    'Lowering Ea shifts the activation energy line to the left on the distribution graph.|Ea 기준선이 그래프 왼쪽으로 이동',
    'A much larger proportion (area under curve) of colliding molecules now have energy ≥ Ea.|E ≥ Ea인 입자 비율(곡선 아래 면적) 대폭 증가',
    'Therefore, the frequency of successful collisions per unit time increases, speeding up the reaction.|단위시간당 유효충돌 빈도 증가 → 속도 상승']);
  drill('chem','c19','이온결합 vs 공유결합 녹는점 차이','Explain why sodium chloride has a much higher melting point than simple molecular iodine.','염화나트륨(NaCl)의 녹는점이 분자성 아이오딘(I₂)보다 훨씬 높은 이유를 설명하세요.','Ionic bonds are stronger than covalent bonds.','공유결합을 끊는 게 아니라 약한 분자간 힘(London forces)을 끊는다는 핵심을 쓰세요.',[
    'Sodium chloride has a giant ionic lattice held together by strong electrostatic attractions between oppositely charged ions (Na⁺ and Cl⁻).|NaCl의 거대 이온격자와 강한 정전기적 인력',
    'Melting NaCl requires a large amount of thermal energy to overcome these strong ionic bonds throughout the lattice.|격자 전체 이온결합 극복에 막대한 에너지 필요',
    'Iodine (I₂) consists of simple covalent molecules with strong intramolecular covalent bonds but weak intermolecular London dispersion forces.|I₂의 단순 분자 구조와 약한 런던 분산력',
    'Melting iodine only breaks the weak intermolecular forces between I₂ molecules, not the strong I–I covalent bonds.|녹일 때 공유결합이 아닌 약한 분자간 힘만 끊음',
    'Much less energy is needed to overcome London forces, giving iodine a far lower melting point.|에너지 소요량 차이 → 녹는점 큰 차이']);
  drill('bio','bi6','능동수송과 촉진확산의 비교','Compare and contrast facilitated diffusion and active transport across a cell surface membrane.','세포막을 통한 촉진확산과 능동수송의 공통점과 차이점을 비교하세요.','Active transport uses energy and diffusion does not.','농도 기울기 방향, ATP 사용, 운반체 단백질 특이성을 모두 포함하세요.',[
    'Both mechanisms use specific transmembrane carrier proteins (and facilitated diffusion also uses channel proteins) to move polar or charged solutes.|특이적 막단백질 사용(공통점)',
    'Facilitated diffusion is passive: solutes move down their concentration gradient (high to low) without ATP.|촉진확산: 농도 기울기 순행, ATP 불필요',
    'Active transport moves solutes against their concentration gradient (low to high), requiring ATP hydrolysis.|능동수송: 농도 기울기 역행, ATP 가수분해 필요',
    'ATP phosphorylation changes the tertiary shape of the carrier protein to release the solute on the opposite side.|ATP가 운반체 3차 구조 변형 유도',
    'Therefore, respiratory inhibitors (e.g. cyanide) stop active transport but do not directly halt facilitated diffusion.|호흡 저해제 영향 차이로 결론']);
  drill('bio','bi11','DNA 반보존적 복제 과정','Describe the mechanism of semi-conservative DNA replication, naming the key enzymes involved.','DNA 반보존적 복제 과정을 핵심 효소 이름과 함께 설명하세요.','DNA splits and copies itself into two strands.','헬리케이스, 상보적 염기쌍, DNA 중합효소(5′→3′), 인산다이에스터 결합을 순서대로 쓰세요.',[
    'DNA helicase unwinds the double helix by breaking hydrogen bonds between complementary bases.|DNA helicase: 수소결합 절단 및 이중나선 풀기',
    'Both original strands act as templates for the synthesis of new complementary strands.|양쪽 원본 가닥이 주형(template) 역할',
    'Free activated DNA nucleotides align via complementary base pairing (A–T, C–G) forming hydrogen bonds.|상보적 염기쌍(A-T, C-G) 수소결합 정렬',
    'DNA polymerase catalyses condensation reactions forming phosphodiester bonds along the sugar-phosphate backbone.|DNA polymerase: 인산다이에스터 결합 형성',
    'Each resulting DNA molecule contains one original parental strand and one newly synthesised strand (semi-conservative).|원본 1가닥 + 새 1가닥 = 반보존적 복제']);
  drill('biz','b17','표본의 편향','Explain why a survey of loyal customers may overestimate demand for a new product.','단골 대상 조사가 신제품 수요를 과대평가할 수 있는 이유를 설명하세요.','The survey is bad.','표본과 전체 시장의 차이가 실제 결정에 어떻게 영향을 주는지 빠졌어요.',[
    'The target market includes occasional buyers.|목표 시장의 범위',
    'A loyalty list excludes many of these buyers.|누락된 집단',
    'Members may have stronger brand preferences.|선호 차이',
    'Their stated willingness to buy may therefore be unusually high.|구매 의향의 편향',
    'Applying this proportion to everyone could lead to excess stock.|재고에 미치는 영향',
    'Compare responses across customer groups using a sample that reflects their market shares.|표본 보완 방법']);
  drill('biz','b29','이직률과 교육','Explain how training could reduce staff turnover and why the effect may be limited.','교육이 이직률을 낮추는 과정과 한계를 설명하세요.','Training makes people stay.','원인과 결과 사이에 직원의 동기와 외부 기회를 연결하세요.',[
    'Training can help new employees master difficult tasks.|직무 능력 향상',
    'This can reduce stressful errors.|실수 감소',
    'Greater confidence may improve job satisfaction.|만족도 변화',
    'Fewer employees may then choose to leave.|자발적 퇴사 감소',
    'However, transferable skills can also attract outside offers.|외부 취업 기회',
    'Retention may therefore depend on pay and promotion prospects inside the firm.|결론을 결정할 조건']);
  drill('chem','c1','원자량이 정수가 아닌 이유','Explain why the relative atomic mass of chlorine is close to 35.5. Use approximate isotope masses.','염소의 상대 원자량이 35.5에 가까운 이유를 근삿값으로 설명하세요.','There are two isotopes so the answer is 36.','존재 비율이 같다는 잘못된 가정을 확인하세요.',[
    'Chlorine atoms have the same proton number.|양성자 수',
    'Its isotopes differ in neutron number.|중성자 수',
    'The main isotopes have approximate masses of 35 and 37 u.|두 동위원소 질량',
    'Their approximate abundances are 75% and 25% respectively.|존재 비율',
    'The weighted calculation is 35 × 0.75 + 37 × 0.25.|가중평균 식',
    'This gives about 35.5 because the lighter isotope is more common.|결과와 해석']);
  drill('chem','c9','평형에서의 변화','Explain why constant concentrations at equilibrium do not mean that reactions have stopped.','평형에서 농도가 일정해도 반응이 멈췄다고 볼 수 없는 이유를 설명하세요.','Both sides have the same concentration.','농도와 반응 속도를 구분하세요.',[
    'Consider a reversible reaction in a closed system at fixed temperature.|계의 조건',
    'Reactants continue to form products.|정반응 지속',
    'Products also form reactants.|역반응 지속',
    'At equilibrium the two reaction rates are equal.|속도 비교',
    'Each species is formed as fast as it is consumed, so its concentration is constant.|생성과 소모의 관계',
    'The concentrations of different species need not be equal.|농도와 속도 구분']);
  drill('bio','bi7','나무의 질량은 어디서 올까','Explain why a tree can gain dry mass while the soil loses little mass.','흙의 질량 변화가 작아도 나무의 건조 질량이 증가하는 이유를 설명하세요.','Trees get their food from soil.','탄소의 출처와 광합성을 연결하세요.',[
    'Leaves take in carbon dioxide from the air.|탄소 공급원',
    'Light provides energy for photosynthesis.|에너지원',
    'Carbon from carbon dioxide enters organic molecules.|탄소 고정',
    'Sugars can be converted into cellulose.|물질 전환',
    'Cellulose remains in cell walls after water is removed.|건조 질량 연결',
    'Soil supplies minerals but is not the main source of this carbon.|무기질과 탄소 구분']);
  drill('bio','bi17','같은 심박수, 다른 심박출량','Explain how two people with the same heart rate can have different cardiac outputs.','심박수가 같아도 심박출량이 다른 이유를 설명하세요.','One heart works harder.','한 번에 내보내는 혈액량과 분당 혈액량을 구분하세요.',[
    'Heart rate is the number of beats per minute.|심박수 정의',
    'Stroke volume is the volume pumped by one ventricle per beat.|일회박출량 정의',
    'Cardiac output is the product of these quantities.|계산 관계',
    'At 60 beats per minute and 70 mL per beat, output is 4.2 L per minute.|첫 번째 계산',
    'At the same rate and 90 mL per beat, it is 5.4 L per minute.|두 번째 계산',
    'The extra 20 mL per beat accounts for the 1.2 L per minute difference.|차이 해석']);
}
addWriting();

function mxMake(s, r, h, X, attempt=0, opt=null) { // X: 최종 테스트의 틀
  const [nm, nh, ns, nd, np, ne, t, nq = 0] = X || mxSet(s, r, h), us = UNITS.filter(u => u.s === s && mxIn(u, r) && !/^(e17|b34|b35|c13)$/.test(u.id)), Q = {}, mu = S.mxu || {}, on41 = { n: new Set(), t: new Set() }, tm = t, tried = id => (mu[id] || 0) * 4 + (S.wr[id] ? 1 : 0);
  if (nm) { // 셋 중 둘은 쓰인 문제, 나머지는 그때그때 만들어지는 문제. 안 나온 어려운 문제, 안 나온 다른 문제 순서로 담는다
    const w = k => (opt?.weak ? (acc(k.split(':')[0]) * 10 - (S.wrong[k] ? 6 : 0)) : (mu[k] || 0) * 2 + (+k.split(':')[1] >= BY[k.split(':')[0]].hx ? 0 : 1)), by = (opt?.weak ? us.slice().sort((x, y) => acc(x.id) - acc(y.id)) : mix(us)).map(u => ({ a: newer(u.q.map((_, i) => u.id + ':' + i).filter(k => +k.split(':')[1] >= u.hx || mxFit(u.q[+k.split(':')[1]]))).sort((x, y) => w(x) - w(y)), g: mix((u.gen || []).filter(k => !/^gr/.test(k))).sort((x, y) => (mu['g:' + x] || 0) - (mu['g:' + y] || 0)).map(k => u.id + ':g:' + k) })), L = []; let a = 0, tf = 0, gr = 0; // gr: 그래프 읽기는 일곱에 하나쯤까지. tf: 맞는 문장·틀린 문장 고르기는 셋에 하나까지
    for (let k = 0; L.length < nm && k < 60; k++) for (const b of by) { if (L.length >= nm) break; let e = null; const gok = b.g.length && (a >= Math.max(1, L.length * .55) || !b.a.length || mu[b.a[0]]); if (k < 30 && !(b.a.length && !mu[b.a[0]]) && !gok) continue; // 앞의 서른 번은 한 번도 안 나온 문제와 그때그때 만드는 문제만 (IEN_SAFE59_V1)
      while (!e && gok && b.g.length) { const gi = b.g.findIndex(x => !on41.n.has(nam41(x)) && (k >= 45 || !on41.t.has(typ41(x)))); if (gi < 0) break; const g = b.g.splice(gi, 1)[0], y = /:s[TF][^:]*$/.test(g); if (y && tf >= nm * .3 || /:gq_/.test(g) && gr >= Math.max(1, nm * .15)) continue; e = mxGen(g); if (e && /:gq_/.test(g)) gr++; if (e) { on41.n.add(nam41(g)); on41.t.add(typ41(g)); } if (e && y) tf++; } if (!e && b.a.length && (k >= 30 || !mu[b.a[0]])) { const x = b.a.shift(), [u, i] = x.split(':'); e = [x, mix(BY[u].q[+i][2].map((_, j) => j))]; a++; } if (e) {
        const v=mxQ(e), norm=t=>String(t).trim().replace(/\s+/g,' ');
        if(v.r>=0 && v.r<4 && v.o.length===4 && v.o.every(t=>norm(t)) && new Set(v.o.map(norm)).size===4 && !L.some(z=>norm(mxQ(z).q)===norm(v.q))) L.push(e);
      } }
    Q.mc = mix(L);
  }
  if (nq && (X || !(s === 'math' && r === '1'))) { // 숫자가 바뀌는 짧은 풀이. 여러 단계 문제 두 개(절반이면 하나)와 한 줄짜리
    const G = mix(us).flatMap(u => mix(u.gen || []).sort((x, y) => (mu['g:' + x] || 0) - (mu['g:' + y] || 0)).map((g, i) => [i, u.id + ':g:' + g])).sort((a, b) => a[0] - b[0]).map(x => x[1]), L = [], on = {}; { const i = G.findIndex(k => /:g:sg/.test(k)); if (i > 0) G.unshift(...G.splice(i, 1)); } // 과학은 그래프 문제 하나가 꼭 나온다
    let left = nq, big = h ? 1 : 2;
    for (const two of [1, 0]) for (const k of G) { const u = k.split(':')[0]; if (left < 2 || two && !big || on[u] >= (two ? 1 : 2) || on41.n.has(nam41(k)) || L.some(x => nam41(x.k) === nam41(k))) continue; const g = genNew(GEN[k.split(':')[2]]), n = g.parts ? g.parts.length * 2 : 2; if ((Q.mc||[]).some(x=>x[0]===k||mxQ(x).q===g.q) || !(g.parts||[g]).every(p=>Number.isFinite(p.a)) || g.opts || !!g.parts !== !!two || n > left) continue; L.push({ k, q: g.q, g: sigQ(g), p: (g.parts || [{ q: '', a: g.a, tol: g.tol, how: g.how }]).map(p => ({ q: p.q, a: p.a, tol: p.tol ?? .011, how: p.how })) }); on[u] = (on[u] || 0) + 1; left -= n; if (two) big--; }
    if(L.length) Q.sh = L.sort((a, b) => a.p.length - b.p.length);
  }
  // 실생활 문제에는 상황이 여러 개라, 다시 낼 때는 다음 상황이 나오는 씨앗을 준다 (r.k)
  const hsk = id => 12 * (1 + Math.floor(Math.random() * 8e4)) + (mu[id] || 0) % 12, APP = id => HQ[id].rl || /^(hm(4|6|9|15|18|19|21|24|25|27|28|3[1-9]|4[0-3]|69|7[0358])|ht(2|3|8|1[0567]|2[13478])|hx(10|24|26|27)|hc(1|3|4|6|9|1[678]|2[4589]|3[039]|4[0-3])|hi(1|2|4|6|7|8|9|1[5-9]|2[0-2]|3[19]|4[0-46])|he\d+)$/.test(id), use = id => (mu[id] || 0) * (HQ[id].rl ? .7 : 1);
  const E = mix(ESSAYS.filter(x => x.s === s && x.u.every(u => mxOk(BY[u], r)) && mxIn(BY[x.u[0]], r))).sort((a, b) => tried(a.id) - tried(b.id)), take = (L, n) => { const o = [], sn = {}; for (const ok of [x => !mu[x.id] && !sn[x.u[0]], x => !mu[x.id], x => !sn[x.u[0]], () => 1]) for (const x of L) if (o.length < n && !o.includes(x.id) && ok(x)) { o.push(x.id); sn[x.u[0]] = 1; } return o; };
  if (ns) { let c = E.filter(wSci); Q.sw = []; const kd = {}, un = {}, sc = x => tried(x.id) * 10 + (un[x.u[0]] || 0) * 3 + (kd[x.kind] || 0) * 2; while (c.length && Q.sw.length < ns) { const x = c.slice().sort((a, b) => sc(a) - sc(b))[0]; Q.sw.push(x.id); kd[x.kind] = (kd[x.kind] || 0) + 1; un[x.u[0]] = (un[x.u[0]] || 0) + 1; c = c.filter(y => y !== x); } } // 안 나온 것이 먼저, 그다음 종류와 단원이 덜 겹치게
  if (nd) { const D = E.filter(x => x.kind === 'd').map(x => [x.id, x.u[0]]).concat(Object.entries(DG).filter(([, [k, u]]) => k === s && mxIn(BY[u[0]], r) && u.every(v => mxOk(BY[v], r))).map(([id, [, u]]) => [id + '|' + hsk(id), u[0]])), at = x => (mu[x[0].split('|')[0]] || 0), L = []; for (const x of mix(D).filter(x => s !== 'econ' || wM({ kind: 'd', qs: mxD1(x[0]).qs }) <= 12).sort((a, b) => at(a) - at(b) || Number(b[0].startsWith("mxD")) - Number(a[0].startsWith("mxD")))) if (L.length < nd && !L.some(y => y[1] === x[1])) L.push(x); Q.d = L.map(x => x[0]); } if (np) Q.p = take(E.filter(x => x.kind === 'e' && WR[x.a10]), np); if (ne) Q.e = take(E.filter(x => x.kind === 'e'), ne);
  for (const id of [...(Q.p || []), ...(Q.e || [])]) if (CASES[id]) (Q.cs = Q.cs || {})[id] = 2 * Math.floor(Math.random() * 1e5) + (mu[id] || 0) % 2; // 다시 나온 에세이는 다른 사례로
  if (np && r === 'all') { const o = [1, 2].map(m => E.find(x => x.kind === 'e' && WR[x.a10] && BY[x.u[0]].sem === m)).filter(Boolean); if (o.length === np) { Q.p = o.map(x => x.id); Q.cs = {}; for (const id of Q.p) if (CASES[id]) Q.cs[id] = 2 * Math.floor(Math.random() * 1e5) + (mu[id] || 0) % 2; } } // 미시 하나, 거시 하나
  const M = {s,r,h:+!!h,t0:Date.now(),st:'do',tab:0,used:0,Q,a:{},sa:{},pk:[],ck:{},lim:Math.round(tm)};
  const target=X?50:Math.round(MXO[s][r][0]/(h?2:1)), gap=target-mxTot(M);
  if(gap>0){
    const pool=mix(HQK().filter(id=>!id.startsWith("pad") && HQ[id].s===s && hun(HQ[id]).some(u=>mxIn(BY[u],r)) && hun(HQ[id]).every(u=>mxOk(BY[u],r))));
    const must=[], first=!X && s==='math' && r==='1';
    if(first) for(const i of h?[mix([8,9,10])[0],...mix([11,12,13]).slice(0,2),mix([14,15])[0]]:NS1L) must.push(NS1[i]);
    if(!X && r==='p1'){
      const a=mix(P1C); if(h) must.push(a); else must.push(a.slice(0,3),a.slice(3),['hm71','hm72','hm88','hm89','hm90','hm10','hm33']);
    }
    if(!X && r==='p2' && !h) for(const i of [12,13]) must.push(NS1[i].filter(id=>!/^hm7[67]$/.test(id)));
    if(!X && s==='math' && r==='all') for(const i of [11,12]) must.push(NS1[i]);
    const fresh=pool.filter(id=>/^mx[vw]/.test(id)&&!mu[id]);
    const short=NS1.slice(0,8).flat();
    // 그룹마다 최대 한 문제를 고른다. 각 점수에서 가장 적게 반복되는 조합을 남긴다.
    function solve(groups,strict){
      const taken=new Set(groups.flat()), opts=pool.filter(id=>!taken.has(id)&&(!strict||!first||short.includes(id)||/^mx[vw]/.test(id)));
      let dp=[{cost:0,ids:[]}];
      for(const [i,row] of groups.concat(opts.map(id=>[id])).entries()){
        const next=i<groups.length?[]:dp.slice();
        for(const id of row){
          if(!pool.includes(id)) continue;
          const points=hsum(HQ[id]), unit=HQ[id].p[0].u;
          const cost=4*use(id)+(S.hq[id]?1:0)+Math.random()*2+(APP(id)?0:.6)+(opt?.weak?acc(unit)*8:0);
          for(let j=0;j+points<=gap;j++){
            const old=dp[j]; if(!old||old.ids.includes(id)) continue;
            const k=j+points, value=old.cost+cost+(old.ids.some(x=>HQ[x].p[0].u===unit)?3:0);
            if(!next[k]||value<next[k].cost) next[k]={cost:value,ids:old.ids.concat(id)};
          }
        }
        dp=next;
      }
      return dp[gap]?.ids;
    }
    const chosen=(fresh.length && solve([...must,fresh],true))||solve(must,true)||solve(must,false)||solve([],false);
    if(chosen) Q.hq=chosen.sort((a,b)=>hsum(HQ[a])-hsum(HQ[b])).map(id=>[id,hsk(id)]);
  }
  if(mxTot(M)!==target){
    if(attempt<4) return mxMake(s,r,h,X,attempt+1,opt);
    // 문제은행 변경으로 조합이 불가능해져도 실제 점수 기준으로만 채점한다.
    M.shortfall=target-mxTot(M);
  }
  return M;
}
// 시험에 쓸 만한 객관식인지. 정답만 눈에 띄게 길거나, always·only 같은 말로 틀린 보기가 티 나면 뺀다
const mxFit = q => { const T = q[2].map(t => t.replace(/<[^>]+>/g, '')), ab = /\b(always|never|all|only|nothing|none|no|cannot|any|every|zero)\b/i, l = Math.max(...T.slice(1).map(t => t.length)); return T.length === 4 && !(T[0].length > 14 && T[0].length > l * 1.25) && !(T.slice(1).filter(t => ab.test(t)).length > 1 && !ab.test(T[0])); };
// 답을 쓰는 그래프 문제는 시험 객관식에서 보기 넷으로 바꾼다 (IEN_SAFE59_V1)
const gOpt59 = g => { if (g.opts || g.parts || !Number.isFinite(g.a)) return g; const a = g.a, d = (String(a).split('.')[1] || '').length, st = Number.isInteger(a) ? Math.max(1, Math.round(Math.abs(a) * .2)) : Math.abs(a) * .25, f = v => String(+v.toFixed(Math.max(d, 0))).replace('-', '−'), O = [f(a)]; for (const v of mix([a * 2, a / 2, a + st, a - st, a * 1.5, a + 2 * st])) if (O.length < 4 && (v >= 0 || a < 0) && !O.includes(f(v)) && Math.abs(v - a) > (g.tol || .011) * 1.5) O.push(f(v)); return { ...g, opts: mix(O.map((t, i) => ({ t, r: !i }))) }; };
const mxGen = k => { const n59 = k.split(':')[2], g59 = genNew(GEN[n59]), g = /^gq_/.test(n59) ? gOpt59(g59) : g59; return g.opts && g.opts.length === 4 && !/[가-힣]/.test(g.q + g.opts.map(o => o.t).join('')) ? [k, null, { q: g.q, ko: g.ko, how: g.how, o: g.opts.map(o => o.t), r: g.opts.findIndex(o => o.r), g: sigQ(g) }] : null; };
const mxD1 = x => { const [id, v] = x.split('|'); return v ? { id, ...DG[id][2](hvR(+v)) } : WR[id]; };
const mxSh = (M, i, j) => { const p = M.Q.sh[i].p[j], x = numA61((M.sa || {})[i + '.' + j] || ''); return !isNaN(x) && Math.abs(x - p.a) <= p.tol; }, mxShP = (M, i, j) => mxSh(M, i, j) ? 2 : M.ck[`n${i}.${j}`] || 0;
const mxPN = M => M.Q.p ? 1 : M.Q.e ? M.Q.e.length / 2 : 0; // 골라 쓸 문제 수
function mxSec(M) {
  const Q = M.Q, L = []; if (Q.mc) L.push({ k: 'mc', t: '객관식', m: Q.mc.length, d: `${Q.mc.length}문제 모두` });
  if (Q.sh) L.push({ k: 'sh', t: /chem|bio/.test(M.s) ? '계산' : '짧은 풀이', m: Q.sh.reduce((n, x) => n + x.p.length * 2, 0), d: `${Q.sh.length}문제 모두` });
  if (Q.hq) L.push({ k: 'hq', t: !Q.sh && !Q.mc ? '문제' : /math|tech|fm/.test(M.s) ? '긴 풀이' : '서술형', m: Q.hq.reduce((n, x) => n + hsum(HQ[x[0]]), 0), d: `${Q.hq.length}문제 모두` });
  if (Q.sw) L.push({ k: 'sw', t: '쓰기', m: Q.sw.reduce((n, id) => n + wM(WR[id]), 0), d: `${Q.sw.length}문제 모두` });
  if (Q.d) L.push({ k: 'd', t: '자료 해석', m: Q.d.reduce((n, id) => n + wM({ kind: 'd', qs: mxD1(id).qs }), 0), d: `${Q.d.length}문제 모두` });
  if (Q.p) L.push({ k: 'p', t: '에세이', m: 30, d: `${Q.p.length}문제 중 하나 골라 (a) 10점, (b) 20점` });
  if (Q.e) L.push({ k: 'e', t: '에세이', m: Q.e.length * 10, d: `${Q.e.length}문제 중 ${mxPN(M)}개 골라 20점씩` });
  return L;
}
const mxQ = ([key, o, G]) => { if (G) return { u: key.split(':')[0], ...G }; const [u, i] = key.split(':'), q = BY[u].q[+i]; return { u, q: q[0], ko: q[1], how: q[3], o: o.map(j => q[2][j]), r: o.indexOf(0) }; };
const mxGot = (M, k) => k === 'mc' ? M.Q.mc.filter((x, i) => M.a[i] === mxQ(x).r).length : k === 'sh' ? M.Q.sh.reduce((n, x, i) => n + x.p.reduce((a, _, j) => a + mxShP(M, i, j), 0), 0) : Object.entries(M.ck).reduce((n, [c, v]) => n + (c[0] === { hq: 'h', sw: 's', d: 'd', p: 'p', e: 'e' }[k] && (!/[pe]/.test(c[0]) || M.pk.includes(+c.slice(1).split('.')[0])) ? v : 0), 0);
const mxAll = M => mxSec(M).reduce((n, x) => n + mxGot(M, x.k), 0), mxTot = M => mxSec(M).reduce((n, x) => n + x.m, 0);
const mxClk = () => { const l = S.mx.lim * 60 - Math.floor((Date.now() - S.mx.t0) / 1000), a = Math.abs(l), t = (a >= 3600 ? Math.floor(a / 3600) + ':' + String(Math.floor(a / 60) % 60).padStart(2, '0') : Math.floor(a / 60)) + ':' + String(a % 60).padStart(2, '0'); return l >= 0 ? t + ' left' : '+' + penFmt(-l*1000); }; // 시험 중에는 영어만
const mxPts = (k, m, v) => `<label class="f mxp">받은 점수<span class="row" style="gap:8px"><select data-mk="${k}">${Array.from({ length: m + 1 }, (_, i) => `<option${(v || 0) === i ? ' selected' : ''}>${i}</option>`).join('')}</select><span>/ ${m}점</span></span></label>`;
const mxBtn = (k, m, v) => `<div class="row" role="group" aria-label="${m}점짜리 채점 줄">${Array.from({ length: m }, (_, x) => `<button class="b s" data-a="mxck" data-v="${k}|${x + 1}" aria-pressed="${v === x + 1}">+${x + 1}</button>`).join('')}</div>`;
const mxLn = (M, k, m, ko, en) => `<div class="hl">${mxBtn(k, m, M.ck[k])}<div><p>${ko}</p>${en ? `<p class="mu" lang="en">${en}</p>` : ''}</div></div>`;
function mxPace(M,i) {
  const L=mxSec(M), end=n=>Math.round(M.lim*L.slice(0,n).reduce((a,b)=>a+b.m,0)/mxTot(M));
  return hm(end(i+1)-end(i));
}
const _mxEnT = (k, s) => ({ mc: 'Multiple Choice', sh: /chem|bio/.test(s) ? 'Calculations' : 'Short Answer', hq: /math|tech|fm/.test(s) ? 'Long Questions' : 'Structured Questions', sw: 'Short Writing', d: 'Data Response', p: 'Essay', e: 'Essay' }[k] || 'Section');
const _mxEnSub = s => ({ math: 'Mathematics', fm: 'Further Mathematics', phys: 'Physics', chem: 'Chemistry', bio: 'Biology', econ: 'Economics', biz: 'Business', bus: 'Business', tech: 'Technical Mathematics', eng: 'English' }[s] || String(s || '').toUpperCase());
const _hmEn = m => m >= 60 ? `${Math.floor(m / 60)} hr${m % 60 ? ' ' + (m % 60) + ' min' : ''}` : `${m} min`;
function mxFlags(M) {
  const L=mxSec(M), a=Object.keys(M.flags||{}), mk=M.st==='mark';
  return a.length?`<div class="row"><b class="sm">${mk?'다시 볼 문제':'Flagged'}</b>${a.map(key=>{
    const [k,n]=key.split('.'), x=L.find(v=>v.k===k);
    return x && Number.isInteger(+n)?`<button class="chip" data-a="mxjump" data-v="${x.k}.${+n}">${mk ? `${x.t} ${+n}번` : `${_mxEnT(x.k, M.s)} Q${+n}`}</button>`:'';
  }).join('')}</div>`:'';
}
/* === IFY_ENG_ONLY_EXAM_V1: English-only instructions during active IFY exams === */
function mxPart(M, k) { // 시험지 한 부분. 시험 중(!mk)은 영어 전용, 채점할 때(mk)는 한국어 해설/기준 제공
  const Q = M.Q, mk = M.st === 'mark', C = M.ck, flag = n => {
    const key=k+'.'+n, on=!!M.flags?.[key];
    return mk?'':`<button style="scroll-margin-top:120px" type="button" class="chip" data-a="mxflag" data-v="${key}" aria-pressed="${on}">${on?'★ Flagged':'☆ Flag'}</button>`;
  }, no = (n,m)=>`<div class="row"><p class="sm mu">${mk ? `${n}번 · ${m}점` : `Q${n} · [${m} marks]`}</p>${flag(n)}</div>`, nc = M.s === 'math';
  if (k === 'mc') return `<p class="mu"${mk ? '' : ' lang="en"'}>${mk ? '저절로 채점했어요. 틀린 문제는 까닭을 읽고 넘어가세요.' : 'Choose one option for each question. Do not leave any question blank.'}</p>` + Q.mc.map((x, i) => { const q = mxQ(x), g = M.a[i]; return `<div class="ex ${M.s}" id="mxq-mc-${i+1}" style="scroll-margin-top:96px">${flag(i+1)}<div class="qq" style="font-size:19px" lang="en">${i + 1}. ${q.q}</div><div class="opt">${q.o.map((t, j) => `<button data-a="mxa" data-v="${i}|${j}" lang="en"${mk ? ' disabled' : ` aria-pressed="${g === j}"`} class="${mk ? (j === q.r ? 'r' : g === j ? 'x' : '') : ''}">${t}</button>`).join('')}</div>${mk ? `<p><b>${g === q.r ? '맞았어요.' : g == null ? '비워 뒀어요.' : '틀렸어요.'}</b> <span class="mu">${q.how}</span></p>${rpB('mx|' + x[0])}` : ''}</div>`; }).join('');
  if (k === 'sh') return `<p class="mu"${mk ? '' : ' lang="en"'}>${mk ? '저절로 채점했어요. 답은 틀렸지만 노트의 방법이 맞으면 1점을 주세요.' : 'Show full working on paper and enter the final answer below (2 marks each; e.g., -3 or 3/4).'}</p>` + Q.sh.map((x, i) => `<div class="gap mxq" id="mxq-sh-${i+1}" style="scroll-margin-top:96px">${no(i + 1, x.p.length * 2)}<div class="qq" style="font-size:19px" lang="en">${x.q}</div>${x.p.map((p, j) => { const c = i + '.' + j, v = (M.sa || {})[c] || '', ok = mk && mxSh(M, i, j); return `<div class="gap" style="gap:8px">${p.q ? `<p lang="en"><b>(${'abcdef'[j]})</b> ${p.q}</p>` : ''}${mk ? `<div class="ans ${ok ? 'r' : 'x'}"><p><b>${ok ? '맞았어요. 2점' : `정답은 ${mA61(p)}`}</b> ${v ? `(내 답 ${esc(v)})` : '(비워 뒀어요)'}</p><p>${ok ? '' : msSay(v, p)}${p.how}</p></div>${ok ? '' : `<div class="row">${mxBtn('n' + c, 1, C['n' + c])}<span class="sm">방법은 맞았어요</span></div>`}` : `<label class="f">Answer<input data-ms="${c}" value="${esc(v)}" autocomplete="off" style="max-width:200px"></label>`}</div>`; }).join('')}${mk ? rpB('mx|' + x.k) : ''}</div>`).join('');
  if (k === 'hq') return `${nc && !mk ? `<div class="en" lang="en"><p><b>Answer ALL questions.</b> ${M.r === 'p1' ? 'Where a part says EITHER … OR …, answer only one of the two. ' : ''}The marks for each part are shown in square brackets. You must show all your working. Give exact answers unless the question tells you to round.</p></div>` : ''}<p class="mu"${mk ? '' : ' lang="en"'}>${mk ? '노트에 <b>실제로 쓴 것만</b> 점수를 주세요. 표현이 달라도 뜻이 같으면 줘요. 안 누른 줄은 0점이에요.' : 'Write all working and diagrams clearly on paper.'}</p>` + Q.hq.map(([id, sd], i) => { const h = hqA(id, sd); return `<div class="gap mxq" id="mxq-hq-${i+1}" style="scroll-margin-top:96px">${no(i + 1, hsum(h))}${h.q ? `<div class="en" lang="en">${h.q}</div>` : ''}${h.p.map((p, a) => `<div class="hq">${hq1(h, p, a)}${mk ? `${p.g ? `<details><summary class="sm">그림 비교하기</summary><div style="padding-top:8px">${drawGraph(GRAPHS[p.g[0]], p.g[1])}<p class="sm mu" style="padding-top:6px">이름이나 숫자는 문제와 다를 수 있어요.</p></div></details>` : ''}<div>${p.c.map(([m, ko, en], j) => mxLn(M, `h${i}.${a}.${j}`, m, ko, en)).join('')}</div>` : ''}</div>`).join('')}${mk ? rpB('hq|' + id + '|' + sd) : ''}</div>`; }).join('');
  const pt = (x, c, i) => `<div>${x.pt.map((p, j) => mxLn(M, `${c}${i}.${j}`, x.mk || 1, p[1], esc(p[0]))).join('')}</div>`;
  if (k === 'sw') return `<p class="mu"${mk ? '' : ' lang="en"'}>${mk ? '한 줄에 1점이에요. 실제로 쓴 내용만 누르세요.' : 'Write your answers in clear English sentences on paper.'}</p>` + Q.sw.map((id, i) => { const x = WR[id]; return `<div class="gap mxq" id="mxq-sw-${i+1}" style="scroll-margin-top:96px">${no(i + 1, wM(x))}<div class="qq" style="font-size:19px" lang="en">${x.q}</div>${x.tb ? table(x.tb) : ''}${mk ? pt(x, 's', i) + rpB('wr|' + id) : ''}</div>`; }).join('');
  if (k === 'd') return `<p class="mu"${mk ? '' : ' lang="en"'}>${mk ? '본보기와 견주어 점수를 고르세요. 계산은 식까지 써야 점수를 다 줘요.' : 'Show full working for calculations and cite data from the table in your explanations.'}</p>` + Q.d.map((id, i) => { const x = { kind: 'd', ...mxD1(id) }; return `<div class="gap mxq" id="mxq-d-${i+1}" style="scroll-margin-top:96px">${no(i + 1, wM(x))}<div class="qq" style="font-size:19px" lang="en">${x.q}</div>${table(x.tb)}${x.qs.map(([q, ko, a, tip], j) => `<div class="hq"><p lang="en" style="font-size:18px">(${'abcdef'[j]}) ${q}</p>${mk ? `<div class="ans r"><p><b>본보기</b></p><p lang="en">${a}</p>${tip ? `<p>${tip}</p>` : ''}</div>${id.startsWith('mxD')?'':mxDg(q, +(q.match(/\((\d+)\)/) || [0, 0])[1])}${mxPts(`d${i}.${j}`, +(q.match(/\((\d+)\)/) || [0, 0])[1], C[`d${i}.${j}`])}` : ''}</div>`).join('')}${mk ? rpB('wr|' + id) : ''}</div>`; }).join('');
  const N = mxPN(M), L = Q[k], full = x => { const F = ESF[x.id]; return [x.i, x.A.map(a => a[0]).join(' '), F.A2 && F.A2.map(a => Array.isArray(a) ? a[0] : a).join(' '), x.B.map(a => a[0]).join(' '), F.B2 && F.B2.map(a => Array.isArray(a) ? a[0] : a).join(' '), x.c].filter(Boolean).map(t => `<p lang="en" style="line-height:1.75">${esc(t)}</p>`).join(''); };
  return `<p class="mu"${mk ? '' : ' lang="en"'}>${mk ? '채점표를 읽고 내 글이 어디쯤인지 정하세요. 헷갈리면 낮은 쪽으로 매기세요.' : `Select <b>${N} out of ${L.length}</b> questions and write your essay on paper.`}</p><p class="sm" id="mxn" role="status">${mxPk(M)}</p>` + L.map((id, i) => { const x = WR[id], on = M.pk.includes(i), a = k === 'p' ? WR[x.a10] : null, cs = Q.cs && Q.cs[id] !== undefined ? caseAt(id, Q.cs[id]) : null; return `<div class="gap mxq" id="mxq-${k}-${i+1}" style="scroll-margin-top:96px">${no(i + 1, a ? 30 : 20)}${cs ? `<div class="en" lang="en"><p>${esc(cs.t)}</p><p><b>${a ? 'Use the information in part (b).' : 'Refer to this information in your answer.'}</b></p></div>` : ''}${a ? `<div class="qq" style="font-size:19px" lang="en">(a) ${a.q}</div>` : ''}<div class="qq" style="font-size:19px" lang="en">${a ? '(b) ' : ''}${wQ(x)}</div><div><button class="chip" data-a="mxpk" data-v="${i}" aria-pressed="${on}">${mk ? (on ? '이 문제를 골랐어요' : '이 문제 고르기') : (on ? 'Selected ✓' : 'Select Question')}</button></div>${mk && on ? `${a ? `<h3>(a) 채점하기</h3><p class="sm mu">한 줄에 2점이에요. 까닭까지 썼으면 2점, 말만 꺼냈으면 1점이에요.</p>${pt(a, 'p', i)}<h3>(b) 채점하기</h3>` : ''}${csUse(cs)}${LV20(x)}${more('본보기 답안 보기', `${cs ? '<p>사례를 넣기 전의 뼈대예요. 위의 세 가지를 넣었는지도 확인하세요.</p>' : ''}${full(x)}`)}${mxPts(a ? `p${i}.b` : `e${i}`, 20, C[a ? `p${i}.b` : `e${i}`])}${rpB('wr|' + id)}` : ''}</div>`; }).join('');
}
// 부분마다 점수를 어떻게 주는지. 목록 화면과 채점 첫 화면에서 같이 쓴다
const MXG = {
  mc: ['앱이 채점', '맞으면 1점이에요. 틀려도 점수를 깎지 않으니 비워 두지 마세요.'],
  sh: ['앱이 채점, 방법 점수는 내가', '답이 맞으면 2점이에요. 답은 틀렸지만 노트의 방법이 맞으면 1점을 직접 눌러요.'],
  hq: ['내가 채점', '채점 기준이 한 줄에 1점씩 나와요. 노트에 그 줄의 내용을 실제로 썼으면 눌러요. 앞에서 계산을 틀렸어도, 그 숫자로 방법을 바르게 이어 갔으면 뒤의 방법 점수는 줘요.'],
  sw: ['내가 채점', '한 문제가 6점이고, 필요한 내용 여섯 개에 1점씩이에요. 영어 표현이 달라도 뜻이 같으면 줘요.'],
  d: ['내가 채점', '물음마다 본보기와 점수 기준이 나와요. 계산은 식과 답에 나눠 주고, 설명은 표의 숫자와 까닭을 얼마나 이었는지로 정해요.'],
  p: ['내가 채점', '(a) 10점은 내용 다섯 개에 2점씩이에요. 까닭까지 쓰면 2점, 말만 꺼내면 1점이에요. (b) 20점은 아래 에세이 기준표에서 골라요.'],
  e: ['내가 채점', '한 편이 20점이에요. 기준표에서 내 글이 속한 단계를 고르고, 그 안에서 점수를 정해요.']
};
const mxHow = (M, open) => { const L = mxSec(M), es = L.some(x => /^[pe]$/.test(x.k)); return `<details class="more"${open ? ' open' : ''}><summary>채점은 이렇게 해요</summary><div class="gap">${L.map((x, i) => `<div><h3>${L.length > 1 ? `${i + 1}부 ` : ''}${x.t} ${x.m}점 <span class="tag">${MXG[x.k][0]}</span></h3><p>${MXG[x.k][1]}</p></div>`).join('')}
  ${es ? `<div><h3>에세이 20점 기준표</h3><ul class="lines">${BAND.map(([a, b]) => `<li><b>${a}</b> ${b}</li>`).join('')}</ul></div>` : ''}<div><h3>등급</h3><p>전체 점수의 80% 이상이면 A*, 70% A, 60% B, 50% C, 40% D, 35% E예요.</p></div>
  <p class="sm mu">${es ? '에세이 기준표는 2017–18년 NCUK 경제 기출의 채점표를 간추린 거예요. ' : ''}나머지 점수 기준은 이 앱이 정했어요. 공식 채점표가 아니니 센터에서 받은 채점표가 있으면 그것을 따르세요. 스스로 매기면 후해지기 쉬워요. 헷갈리면 낮은 점수를 주세요.</p></div></details>`; };
// 자료 해석: 물음의 종류와 점수에 맞춘 기준
function mxDg(q, m) {
  const c = /calculate/i.test(q), t = c && !/explain|state/i.test(q), li = L => `<ul class="lines sm">${L.map(([a, b]) => `<li><b>${a}</b> ${b}</li>`).join('')}</ul>`;
  if (m === 1 || /^State/.test(q)) return li([[m + '점', m > 1 ? '묻는 것을 모두 맞게 썼어요. 하나만 맞으면 그만큼만 줘요.' : '답이 맞아요.'], ['0점', '답이 틀렸어요.']]);
  if (t) return li([[m + '점', '식과 답이 모두 맞아요. 단위도 있어요.'], [m > 2 ? `1~${m - 1}점` : '1점', m > 3 ? '맞은 식과 답마다 나눠 줘요. 식만 맞고 답이 틀리면 그 계산은 절반이에요.' : '식은 맞는데 답이 틀렸거나, 일부만 맞았어요.'], ['0점', '식 없이 틀린 답만 썼어요.']]);
  if (m <= 5) return li([[m + '점', `${c ? '계산이 맞고, ' : ''}내용마다 까닭을 설명하고 표의 숫자나 상황과 이었어요.`], [`${Math.ceil(m / 2)}점쯤`, `${c ? '계산만 맞았거나, ' : ''}맞는 내용을 썼지만 까닭이 없어요.`], ['0~1점', '내용의 이름만 댔거나 표와 상관없는 말이에요.']]);
  const a = Math.ceil(m / 3), b = Math.ceil(m * 2 / 3), j = /recommend|discuss|evaluate/i.test(q);
  return li([[`${b + 1}~${m}점`, j ? '판단을 분명히 하고, 표의 숫자로 까닭을 대고, 다른 쪽이나 조건까지 따졌어요.' : '표의 숫자를 써서 원인 → 결과 → 회사나 나라에 주는 뜻까지 이었어요.'], [`${a + 1}~${b}점`, j ? '판단한 까닭은 있지만 숫자나 반대쪽이 빠졌어요.' : '숫자를 썼지만 왜 그런지, 그래서 어떤지가 짧아요.'], [`1~${a}점`, '표를 그대로 옮겨 쓰거나 일반적인 말만 했어요.']]);
}
const mxPk = M => M.st === 'mark' ? `고른 문제 <b>${M.pk.length} / ${mxPN(M)}</b>` : `Selected: <b>${M.pk.length} / ${mxPN(M)}</b>`;
const mxRN = (s, r) => r === 'fin' ? '최종 테스트' : (mxR(s).find(x => x[0] === r) || ['', ''])[1];
let tf = null, cz = null;
const shown41 = new Set(); // questions shown since the app was opened
function tfNew(s) {
  const us = UNITS.filter(u => u.s === s && u.q && u.q.length), items = [];
  const all = mix(us.flatMap(u => u.q.map((q, i) => ({ u: u.id, t: u.t, q, k: 'tf' + u.id + i })))), on = {}, pool = all.sort((a, b) => shown41.has(a.k) - shown41.has(b.k)).map(x => [on[x.u] = (on[x.u] || 0) + 1, x]).sort((a, b) => shown41.has(a[1].k) - shown41.has(b[1].k) || a[0] - b[0]).map(x => x[1]);
  for (const x of pool) {
    if (items.length >= 10) break;
    const opts = x.q[2]; if (!opts || opts.length < 4) continue;
    const isT = Math.random() < 0.5;
    const stmt = isT ? opts[0] : opts[1 + Math.floor(Math.random() * (opts.length - 1))];
    if (!stmt || !x.q[0]) continue;
    shown41.add(x.k); items.push({ u: x.u, ut: x.t, q: x.q[0], stmt, ok: opts[0], ans: isT, how: x.q[3] || '' });
  }
  tf = { s, items, a: {}, st: 'do', t0: Date.now() };
}
const tfBox = () => {
  const s = SK.includes(mxo.s) ? mxo.s : SK[0];
  return `<div class="mock gap"><h2>참·거짓 함정 판별</h2><p><b>${SUBJECTS[s].ko}</b> 시험에 자주 나오는 오답 함정 10문항을 O/X로 빠르게 걸러내요. 7과목 모두 지원하고 바로 자동 채점돼요.</p><div><button class="b" data-a="tfgo" data-v="${s}">함정 판별 시작</button></div></div>`;
};
function tfView() {
  const T = tf, mk = T.st === 'mark', done = Object.keys(T.a).length;
  const got = mk ? T.items.filter((x, i) => T.a[i] === x.ans).length : 0;
  return `<section class="w"><div class="study ${T.s}"><div class="row mxh"><button class="b s q bk" data-a="tfx">${mk ? '뒤로' : 'Exit'}</button><b class="tn">${mk ? `${got} / ${T.items.length}점` : `${done} / ${T.items.length}`}</b></div><div class="gap" style="gap:6px"><p class="sm">${mk ? `<span class="nm">${nmW(T.s)}</span> · 참·거짓 함정 판별` : `<span class="nm" lang="en">${_mxEnSub(T.s)}</span> · True / False Check`}</p><h1 style="font-size:28px"${mk ? '' : ' lang="en"'}>${mk ? `결과: ${got} / ${T.items.length} (${Math.round(got / Math.max(1, T.items.length) * 100)}%)` : 'True / False Trap Check'}</h1><p class="mu"${mk ? '' : ' lang="en"'}>${mk ? '틀린 함정의 해설을 읽고 헷갈린 개념을 바로 잡으세요.' : 'Select True if the statement (→) is accurate, or False if it is a common exam trap.'}</p></div>${T.items.map((x, i) => {
    const g = T.a[i], ok = mk && g === x.ans;
    const cls = v => !mk ? '' : (v === x.ans ? ' r' : g === v ? ' x' : '');
    return `<div class="ex ${T.s}"><p class="sm mu">${mk ? `${i + 1}번 · ${esc(x.ut)}` : `Q${i + 1}`}</p><div class="qq" style="font-size:18px" lang="en">${x.q}</div><div class="tf-claim" lang="en">→ ${x.stmt}</div><div class="tf-row"><button type="button" class="tf-btn${cls(true)}" data-a="tfa" data-v="${i}|1"${mk ? ' disabled' : ` aria-pressed="${g === true}"`}>⭕ True</button><button type="button" class="tf-btn${cls(false)}" data-a="tfa" data-v="${i}|0"${mk ? ' disabled' : ` aria-pressed="${g === false}"`}>❌ False</button></div>${mk ? `<p style="margin-top:10px"><b>${ok ? '맞았어요!' : g === undefined ? '비워 뒀어요.' : '함정에 걸렸어요.'}</b> ${!x.ans ? `실제 정답: <b lang="en">${x.ok}</b> · ` : ''}<span class="mu">${x.how}</span></p>` : ''}</div>`;
  }).join('')}<div class="row">${mk ? `<button class="b p" data-a="tfgo" data-v="${T.s}">새 문제 10개 풀기</button><button class="b s" data-a="tfx">모의고사 목록으로</button>` : `<button class="b p" data-a="tfend">Submit &amp; Grade</button>`}</div></div></section>`;
}
function czNew(s) {
  // IEN_SAFE61_V1: 단원마다 문장 하나였다. 문장 은행의 맞는 문장도 섞어 매번 다르게 나온다
  const pl61 = t => String(t).replace(/<[^>]+>/g, ''), us = mix(UNITS.filter(u => u.s === s && u.sent && u.terms && u.terms.length)).map(u => { const L = [u.sent, ...(BANK[u.id] || []).map(x => x[0]).filter(t => typeof t === 'string' && !/[<>{}=²³⁻√∫]/.test(t) && t.split(' ').length >= 6 && t.length < 170)], k = t => 'cz' + u.id + hsh(t), x = mix(L).sort((a, c) => shown41.has(k(a)) - shown41.has(k(c)))[0]; return { id: u.id, t: u.t, terms: u.terms, sent: pl61(x), k: k(x) }; }).sort((a, c) => shown41.has(a.k) - shown41.has(c.k));
  const cl = x => x.replace(/[^A-Za-z-]/g, '');
  const wordBank = [...new Set(UNITS.filter(u => u.s === s).flatMap(u => (u.terms || []).map(t => t[0]).concat((u.sent || '').split(' ').map(cl))).map(w => w.trim()).filter(w => /^[A-Za-z][A-Za-z-]{3,22}$/.test(w)))];
  const items = [];
  for (const u of us) {
    if (items.length >= 10) break;
    const w = u.sent.split(' '), key2 = u.terms.map(t => t[0]).join(' ').toLowerCase();
    let n = -1;
    w.forEach((x, i) => {
      const v = cl(x), sc = v.length + (v.length > 3 && key2.includes(v.toLowerCase()) ? 10 : 0);
      const o = n < 0 ? 0 : cl(w[n]).length + (cl(w[n]).length > 3 && key2.includes(cl(w[n]).toLowerCase()) ? 10 : 0);
      if (i && v.length >= 4 && sc > o) n = i;
    });
    if (n < 0) continue; shown41.add(u.k);
    const ans = cl(w[n]);
    const blanked = w.map((x, i) => i === n ? esc(x).replace(ans, '<u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</u>') : esc(x)).join(' ');
    const full = w.map((x, i) => i === n ? esc(x).replace(ans, `<b>${ans}</b>`) : esc(x)).join(' ');
    const dist = mix(wordBank.filter(x => x.toLowerCase() !== ans.toLowerCase())).slice(0, 3);
    if (dist.length < 3) continue;
    const opts = mix([ans, ...dist]);
    items.push({ u: u.id, ut: u.t, blanked, full, ans, opts, r: opts.indexOf(ans) });
  }
  cz = { s, items, a: {}, st: 'do', t0: Date.now() };
}
const czBox = () => {
  const s = SK.includes(mxo.s) ? mxo.s : SK[0];
  return `<div class="mock gap"><h2>시험 문장 빈칸 채우기</h2><p><b>${SUBJECTS[s].ko}</b> 서술형·에세이 핵심 문장에서 채점 키워드 10개를 고르는 실전 연습이에요. 7과목 모두 지원해요.</p><div><button class="b" data-a="czgo" data-v="${s}">빈칸 연습 시작</button></div></div>`;
};
function czView() {
  const C = cz, mk = C.st === 'mark', done = Object.keys(C.a).length;
  const got = mk ? C.items.filter((x, i) => C.a[i] === x.r).length : 0;
  return `<section class="w"><div class="study ${C.s}"><div class="row mxh"><button class="b s q bk" data-a="czx">${mk ? '뒤로' : 'Exit'}</button><b class="tn">${mk ? `${got} / ${C.items.length}점` : `${done} / ${C.items.length}`}</b></div><div class="gap" style="gap:6px"><p class="sm">${mk ? `<span class="nm">${nmW(C.s)}</span> · 시험 문장 빈칸 채우기` : `<span class="nm" lang="en">${_mxEnSub(C.s)}</span> · Exam Sentence Cloze`}</p><h1 style="font-size:28px"${mk ? '' : ' lang="en"'}>${mk ? `결과: ${got} / ${C.items.length} (${Math.round(got / Math.max(1, C.items.length) * 100)}%)` : 'Exam Sentence Cloze'}</h1><p class="mu"${mk ? '' : ' lang="en"'}>${mk ? '완성된 시험 문장을 소리 내어 한 번 읽어 보세요.' : 'Choose the most accurate academic term to complete each exam sentence.'}</p></div>${C.items.map((x, i) => {
    const g = C.a[i], ok = mk && g === x.r;
    return `<div class="ex ${C.s}"><p class="sm mu">${mk ? `${i + 1}번 · ${esc(x.ut)}` : `Q${i + 1}`}</p><div class="qq" style="font-size:18px" lang="en">${mk ? x.full : x.blanked}</div><div class="opt">${x.opts.map((t, j) => `<button data-a="cza" data-v="${i}|${j}" lang="en"${mk ? ' disabled' : ` aria-pressed="${g === j}"`} class="${mk ? (j === x.r ? 'r' : g === j ? 'x' : '') : ''}">${esc(t)}</button>`).join('')}</div>${mk ? `<p><b>${ok ? '정확해요!' : g === undefined ? '비워 뒀어요.' : '아쉬워요.'}</b> <button class="b s" style="margin-left:8px" data-a="unit" data-v="${x.u}">단원 복습</button></p>` : ''}</div>`;
  }).join('')}<div class="row">${mk ? `<button class="b p" data-a="czgo" data-v="${C.s}">새 문장 10개 풀기</button><button class="b s" data-a="czx">모의고사 목록으로</button>` : `<button class="b p" data-a="czend">Submit &amp; Grade</button>`}</div></div></section>`;
}
function mxNav(M, k) {
  const L = M.Q[k]; if (!L || !L.length) return '';
  const isDone = i => k === 'mc' ? M.a[i] != null : k === 'sh' ? L[i].p.every((_, j) => !!(M.sa?.[i + '.' + j] || '').trim()) : k === 'p' || k === 'e' ? M.pk.includes(i) : false;
  const doneN = L.filter((_, i) => isDone(i)).length;
  const showDone = k === 'mc' || k === 'sh' || k === 'p' || k === 'e';
  return `<div class="mx-nav" aria-label="Question navigator"><span class="sm mu" id="mx-prog" style="margin-right:4px">${showDone ? `Answered ${doneN}/${L.length}` : `Total ${L.length} Qs`}</span>${L.map((_, i) => `<button type="button" class="mx-nb${isDone(i) ? ' done' : ''}${M.flags?.[k + '.' + (i + 1)] ? ' flg' : ''}" data-a="mxqgo" data-v="${k}|${i + 1}">${i + 1}</button>`).join('')}</div>`;
}
function mxView() {
  if (window.ENG_MOD?.isMockActive?.()) return window.ENG_MOD.mockView();
  if (tq) return tqView(); if (tf) return tfView(); if (cz) return czView(); const M = S.mx; if (!M || M.off) return mxList(); if (M.st === 'end') return mxEnd();
  const L = mxSec(M), i = Math.min(M.tab, L.length - 1), mk = M.st === 'mark', nx = i < L.length - 1;
  const tabs = id => L.length < 2 ? '' : `<div class="row" role="group" aria-label="${mk ? '시험지 부분' : 'Exam sections'}"${id ? '' : ' style="margin-top:6px"'}>${L.map((x, j) => `<button class="chip" data-a="mxtab" data-v="${j}" aria-pressed="${i === j}">${mk ? `${j + 1}부 ${x.t} ${x.m}점` : `Section ${j + 1}: ${_mxEnT(x.k, M.s)} (${x.m} marks)`}</button>`).join('')}</div>`;
  const mTag = M.m && M.m !== 'std' ? ` · ${mxMN(M.m)}` : '';
  const paceEn = (() => { const end = n => Math.round(M.lim * L.slice(0, n).reduce((a, b) => a + b.m, 0) / mxTot(M)); return _hmEn(end(i + 1) - end(i)); })();
  return `<section class="w"><div class="study ${M.s}"><div class="row mxh"><button class="b s q bk" data-a="mxback">${mk ? '뒤로' : 'Exit'}</button>${mk ? `<b class="tn" id="mxg" role="status">${mxAll(M)} / ${mxTot(M)}점</b>` : `<b class="tn" data-mc role="timer">${mxClk()}</b>`}</div><div class="gap" style="gap:6px"><p class="sm">${mk ? `<span class="nm">${nmW(M.s)}</span> · ${mxRN(M.s, M.r)}${mTag} · ${mxTot(M)}점 · ${hm(M.lim)}` : `<span class="nm" lang="en">${_mxEnSub(M.s)}</span> · ${mxTot(M)} marks · ${_hmEn(M.lim)}`}</p><h1 style="font-size:30px"${mk ? '' : ' lang="en"'}>${mk ? (M.fin ? `${M.fin.n}회독 최종 테스트 채점` : '모의고사 채점') : (M.fin ? `Round ${M.fin.n} Final Exam` : 'Mock Exam')}</h1></div>${mk && !i ? `<p>${M.used}분 걸렸어요. 부분마다 채점하고 마지막에 결과를 봐요. 중간에 나가도 매긴 점수는 남아 있어요.</p>${mxHow(M, 1)}` : ''}${tabs(1)}${mk?'':mxNav(M, L[i].k)}${mk?'':mxFlags(M)}<div><h2${mk ? '' : ' lang="en"'}>${mk ? `${L.length > 1 ? `${i + 1}부 ` : ''}${L[i].t} <span class="sm mu" style="font-weight:500">${L[i].m}점 · ${L[i].d}</span>` : `${L.length > 1 ? `Section ${i + 1}: ` : ''}${_mxEnT(L[i].k, M.s)} <span class="sm mu" style="font-weight:500">${L[i].m} marks · Rec. ${paceEn}</span>`}</h2></div>${mxPart(M, L[i].k)}${mk?'':mxFlags(M)}<div class="row">${nx ? `<button class="b p" data-a="mxtab" data-v="${i + 1}">${mk ? `${i + 2}부로 넘어가기` : `Next Section (${i + 2}) →`}</button>` : ''}${mk ? `<button class="b${nx ? '' : ' p'}" data-a="mxend">채점 끝내고 결과 보기</button>` : `<button class="b${nx ? '' : ' p'}" data-a="mxsub">Submit Exam</button>`}</div></div></section>`;
}
function mxEnd() {
  const M = S.mx, R = M.res, p = pc1([R.g, R.m]), bd = band(p), old = (S.mxh || []).slice(0, -1).filter(x => x.s === M.s && x.r===M.r && x.h===M.h && x.m===R.m).pop(), bad = (M.Q.mc || []).map((x, i) => [mxQ(x), M.a[i]]).filter(([q, g]) => g !== q.r);
  const bands = [['U', '<35%'], ['E', '35%+'], ['D', '40%+'], ['C', '50%+'], ['B', '60%+'], ['A', '70%+'], ['A*', '80%+']];
  const paceMsg = M.used > M.lim ? `기준보다 ${M.used - M.lim}분 넘겼어요. 다음엔 어려운 문제를 표시하고 먼저 넘어가 보세요.` : M.used <= M.lim * 0.75 ? `기준 ${M.lim}분 중 ${M.used}분 만에 여유 있게 마쳤어요.` : `기준 ${M.lim}분 중 ${M.used}분으로 시간 배분이 딱 좋아요.`;
  return `<section class="w"><div class="study ${M.s}"><div class="mxh"><button class="b s q bk" data-a="mxback">뒤로</button></div><div class="gap" style="gap:6px"><p class="sm"><span class="nm">${nmW(M.s)}</span> · ${mxRN(M.s, M.r)}${M.m && M.m !== 'std' ? ` · ${mxMN(M.m)}` : ''}</p><h1 class="tn" style="font-size:40px">${R.g} / ${R.m}점</h1><p>${p}%, NCUK 등급 구간으로는 <b>${bd}</b>에 해당해요. ${paceMsg}${old ? ` 같은 범위와 길이의 지난 시험은 ${Math.round(old.g / old.m * 100)}%였어요.` : ''}</p><div class="mx-bands" aria-label="NCUK 등급 구간">${bands.map(([g, cut]) => `<div class="mx-bd${bd === g ? ' on' : ''}">${g}<small>${cut}</small></div>`).join('')}</div></div>${M.fin ? finNx() : ''}
  <div class="sec"><h2>부분별 점수</h2>${mxSec(M).map((x, i) => `<div class="tr ${M.s}" style="grid-template-columns:6em minmax(0,1fr) auto"><span>${x.t}</span><span class="tk"><i style="width:${R.p[i] / x.m * 100}%"></i></span><span class="sm">${R.p[i]}/${x.m}</span></div>`).join('')}</div>
  ${M.pk.length<mxPN(M)?'<p class="ans x">선택하지 않은 에세이는 0점이에요. 단원별 분석에서는 제외했어요.</p>':''}
  ${R.ms ? msSum(R.ms) : ''}
  ${R.w.length ? `<div class="sum sec"><h2>다시 볼 단원</h2><p>놓친 점수가 많은 순서예요. 자료 해석과 쓰기, 에세이는 첫 번째 관련 단원에 합산했어요.</p><div class="row">${R.w.slice(0, 6).map(([u, n]) => `<button class="b s" data-a="unit" data-v="${u}">${BY[u].t} −${n}점</button>`).join('')}</div><p class="sm mu">틀린 객관식과 답만 적는 문제는 내일부터 복습에, 놓친 풀이는 3일 뒤에 다시 나와요.</p></div>` : R.g===R.m?'<div class="ans r"><p><b>만점이에요.</b></p></div>':''}
  ${(M.Q.sh||[]).some((x,i)=>x.p.some((p,j)=>!mxSh(M,i,j)))?`<details class="more"><summary>계산·짧은 풀이 오답 보기</summary><div class="gap">${M.Q.sh.map((x,i)=>x.p.map((p,j)=>mxSh(M,i,j)?'':`<div class="ex"><p>${i+1}번 · ${mxShP(M,i,j)}/2점</p><p lang="en">${x.q} ${p.q||''}</p><p>내 답 ${esc(M.sa?.[i+'.'+j]||'미응답')} · 정답 <b>${mA61(p)}</b></p><p class="mu">${p.how||''}</p></div>`).join('')).join('')}</div></details>`:''}
  ${bad.length ? `<details class="more"><summary>틀린 객관식 ${bad.length}개 보기</summary><div class="gap">${bad.map(([q, g]) => `<div class="ex"><p class="sm nm">${BY[q.u].t}</p><p lang="en"><b>${q.q}</b></p><p>정답: <b>${q.o[q.r]}</b>${g === undefined ? '' : `<span class="mu"> · 내 답: ${q.o[g]}</span>`}</p><p class="mu">${q.how}</p></div>`).join('')}</div></details>` : ''}${mxNote(M.s, M.r)}<div class="row"><button class="b p" data-a="mxback">모의고사 목록으로</button></div></div></section>`;
}
function mxList() {
  if (!SK.includes(mxo.s)) mxo = { s: SK[0], r: '1', h: 0, m: 'std' }; if (!mxR(mxo.s).some(x => x[0] === mxo.r)) mxo.r = '1'; /* IEN_SAFE50_V1 */ const { s, r, h, m = 'std' } = mxo, chip = (a, v, t, on) => `<button class="chip" data-a="${a}" data-v="${v}" aria-pressed="${on}">${t}</button>`;
  const us = UNITS.filter(u => u.s === s && mxIn(u, r)), ok = us.filter(okd).length, P = mxDr(), L = mxSec(P), H = (S.mxh || []).filter(x => SK.includes(x.s)).slice(-8).reverse();
  const modeDesc = { std: '공식 배점과 시간에 맞춘 실전 모의고사예요.', speed: '선택 범위에서 객관식 최대 15문제를 풀고 자동 채점해요.', weak: '정답률이 낮은 취약 단원을 우선으로 절반 길이 시험을 짜요.', new: '오류 찾기·자료 해석·복합 서술 문제만 모아 40분 집중 연습해요.' }[m] || '';
  return `<section class="w gap" style="gap:30px"><div class="gap" style="gap:6px"><h1>모의고사</h1><p class="mu">${ADV ? 'Technical과 Further' : `영어(${window.ENG_MOD?.engLbl?.() || 'EAP'}) 실전 모의시험과 IFY 전 과목`} 모의고사를 모두 한곳에서 풀 수 있어요. 시작할 때마다 새 시험지가 생성돼요.</p></div>
  ${window.ENG_MOD?.mockSection ? window.ENG_MOD.mockSection() : ''}
  <div class="gap" style="gap:6px"><h2>IFY 전공 과목 모의고사</h2></div>
  ${S.mx ? `<div class="start gap"><p><b>${SUBJECTS[S.mx.s].ko} 모의고사를 채점하던 중이에요.</b> 새로 시작하면 이 기록은 사라져요.</p><div><button class="b p" data-a="mxgo">이어서 채점하기</button></div></div>` : ''}
  <div class="mock gap" style="gap:16px"><h2>가상 모의고사</h2><div class="row" role="group" aria-label="과목">${SK.map(k => chip('mxs', k, SUBJECTS[k].ko, k === s)).join('')}</div><div class="row" role="group" aria-label="시험 모드">${MXM.map(([k, t]) => chip('mxm', k, t, k === m)).join('')}</div><p class="sm mu">${modeDesc}</p><div class="row" role="group" aria-label="범위">${mxR(s).map(([k, t]) => chip('mxr', k, t, k === r)).join('')}</div>${m === 'std' ? `<div class="row" role="group" aria-label="길이">${chip('mxl', 0, '전체 길이', !h)}${chip('mxl', 1, '절반 길이', !!h)}</div>` : ''}
  <div><p style="font-size:22px;font-weight:600">${mxTot(P)}점 · ${hm(P.lim)}</p>${P.shortfall?'<p>기준 배점 조합이 없어 표시된 실제 총점으로 채점해요.</p>':''}<ul class="lines">${L.map((x, i) => `<li><b>${L.length > 1 ? `${i + 1}부 ` : ''}${x.t} ${x.m}점</b> ${x.d} · 권장 ${mxPace(P,i)}</li>`).join('')}</ul></div>
  ${ok < us.length / 2 ? `<p class="sm">이 범위 ${us.length}단원 가운데 ${ok}단원을 통과했어요. 절반은 넘긴 다음에 보면 결과가 더 쓸모 있어요. 지금 봐도 돼요.</p>` : ''}<p class="sm mu">노트, 펜, 계산기를 준비하세요. 시험 중에도 시간은 계속 흘러요. 다른 메뉴로 나갈 때 종료를 확인하면 답안은 저장되지 않아요.</p>${mxHow(P)}<div><button class="b p" data-a="mxnew">시험 시작하기</button></div></div>${mxNote(s, r)}
  ${H.length ? `<div><h2>지난 결과</h2>${H.map(x => `<div class="tr ${x.s}" style="padding:7px 0;grid-template-columns:9em minmax(0,1fr) auto"><span class="sm">${String(x.d || day()).slice(5).replace('-', '/')} <span class="nm">${nmW(x.s)}</span><br><span class="mu">${mxRN(x.s, x.r)}${x.m2 && x.m2 !== 'std' ? ', ' + mxMN(x.m2).split(' ')[0] : x.h ? ', 절반' : ''}</span></span><span class="tk"><i style="width:${x.g / x.m * 100}%"></i></span><span class="sm">${+x.g}/${+x.m} · ${band(Math.round(x.g / x.m * 100))}</span></div>`).join('')}</div>` : ''}
  <div class="gap"><h2>유형별 실전 연습</h2><div class="duo">${tfBox()}${czBox()}${mock()}${handBox()}${geoBox()}${tqBox()}</div></div></section>`;
}
/* ---------- 회독 화면, 최종 테스트, 다음 회독 줄이기 ----------
   IEN_SAFE26_V1: 최종 테스트는 과목마다 모의고사 전체 길이와 같은 점수, 시간, 유형으로 낸다. 과목마다 다른 날에 봐도 된다. */
if (typeof MXO === 'object' && MXO.math && !MXO.math[2]) MXO.math[2] = MXO.math.all; // 2학기 범위의 최종 테스트에만 쓴다. 모의고사 목록은 그대로다
// 이미 나온 문제가 가장 적은 시험지를 고른다
const mxOld = M => { const Q = M.Q, U = S.mxu || {}, R = S.rq || []; return [...(Q.mc || []).map(x => x[2] ? R.includes(x[2].g) : U[x[0]]), ...(Q.sh || []).map(x => R.includes(x.g)), ...[...(Q.hq || []).map(x => x[0]), ...(Q.sw || []), ...(Q.d || []).map(x => x.split('|')[0]), ...(Q.p || []), ...(Q.e || [])].map(id => U[id])].filter(Boolean).length + (M.shortfall ? 100 : 0); };
const mxFresh = (...a) => { let M = null, n = 1e9; for (let i = 0; i < 8 && n; i++) { const x = mxMake(...a), k = mxOld(x); if (k < n) { M = x; n = k; } } return M; };
const finInfo = s => { const [m, t] = MXO[s][String(rng())]; return `${m}점 · ${hm(t)}`; };
const FIND = { math: '짧은 풀이와 긴 풀이', tech: '객관식, 짧은 풀이, 긴 풀이', fm: '짧은 풀이와 긴 풀이', chem: '객관식, 계산, 서술형, 쓰기', bio: '객관식, 계산, 서술형, 쓰기', econ: '객관식, 서술형, 자료 해석, 에세이', biz: '객관식, 자료 해석, 에세이' };
const lpBar = P => `<div class="lpp">${P.map(x => `<div class="tr ${x.s}"><span class="nm">${nmW(x.s)}</span><span class="tk"><i style="width:${x.p * 100}%"></i></span><span class="sm">${x.n}/${x.m}단원</span></div>`).join('')}</div>`;
const cuSay = () => { const t = cuSay0(); const p = cuP().map(x => x.p); return cuOn() && exV() && !cuL().length && Math.max(...p) - Math.min(...p) >= .15 ? '시험이 가까운 과목을 더 하느라 진도가 벌어졌어요. 시험 때문에 생긴 차이라 그대로 둘게요.' : t; }, cuSay0 = () => { const L = cuL(); return !cuOn() ? '따라잡기를 꺼 두었어요. 과목 비율대로만 나눠요.' : L.length ? `<b>${L.map(x => SUBJECTS[x.s].ko).join(', ')}</b> 진도가 처져 있어요. 하루걸러 하루는 그 과목에 집중하고, 다른 날에도 더 자주 넣을게요.` : lpP().some(x => x.n) ? '' + NSW + ' 과목이 비슷하게 가고 있어요. 한 과목이 처지면 앱이 알아서 그 과목을 더 넣어요.' : '한 과목이 처지면 앱이 알아서 그 과목을 더 넣어요.'; };
function lapCard() { // 진도는 맨 위에 있으니, 처진 과목이 있거나 한꺼번에 확인할 단원이 있을 때만 보인다
  if (lpR() || !cuL().length && !lpFa().length) return ''; const P = lpP(), n = P.reduce((t, x) => t + x.n, 0), m = P.reduce((t, x) => t + x.m, 0);
  return `<div class="mock gap"><div class="row" style="justify-content:space-between"><h2>지금 ${lpNm()}</h2><button class="b s q mr" data-a="go" data-v="lap">자세히</button></div><p>${m}단원 중 <b>${n}단원</b>을 돌았어요. ${m - n}단원을 더 통과하면 최종 테스트가 열려요.</p><p class="sm">${cuSay()}</p>${lpFa().length ? `<div class="gap" style="gap:8px"><p>확실히 아는 <b>${lpFa().length}단원</b>은 두 문제씩만 풀고 넘길 수 있어요.</p><div><button class="b p" data-a="lpq">한꺼번에 확인하기</button></div></div>` : ''}</div>`;
}
const lpSay = u => { const x = lpP().find(y => y.s === u.s), nm = SUBJECTS[u.s].ko; return lpR() ? `<div class="ans r"><p><b>${lpNm()}의 단원을 다 돌았어요!</b> 이제 ${NSW} 과목 최종 테스트가 열렸어요.</p><div><button class="b p" data-a="go" data-v="lap">최종 테스트 보러 가기</button></div></div>` : x.n >= x.m ? `<div class="ans r"><p><b>${nm} ${lpNm()}을 다 돌았어요!</b> 남은 과목이 끝날 때까지 새 공부는 그 과목들로 나와요.</p></div>` : `<p class="sm mu">${nm} ${lpNm()}, ${x.m}단원 중 ${x.n}단원을 돌았어요.</p>`; };
function finBox() {
  const L = lpO(), M = S.mx && S.mx.fin ? S.mx : null, nx = SK.find(s => !L.f[s] && !rtO(s).length);
  return `<div class="mock gap" id="fin"><div><h2>${lpNm()} 최종 테스트</h2><p>${lpU().length}단원을 다 돌았어요. ${rng() === 'all' ? '' + NSW + ' 과목 전 범위' : `${NSW} 과목 ${RNM[rng()]} 범위`}에서 나와요.</p></div><p><b>모의고사 전체 길이와 같은 점수, 시간, 유형</b>이에요. 한 과목이 두 시간 넘게 걸릴 수 있으니 한 과목씩 다른 날에 봐도 돼요. 볼 때마다 새 시험지를 만들고, 안 나온 문제부터 담아요.</p><p>과목마다 <b>${fnP()}% 이상</b>이면 통과고, ${NSW} 과목을 모두 통과해야 ${lpNm()}이 끝나요. 못 넘은 과목은 점수를 많이 잃은 단원을 다시 통과한 다음, 새 시험지로 그 과목만 다시 봐요. <span class="sm mu">통과 점수는 ${FNR}예요.</span></p>
  <div>${SK.map(s => { const f = L.f[s], on = M && M.s === s, T = (L.tr || {})[s] || [], y = f || T[T.length - 1], rt = f ? [] : rtO(s), no = !f && y; return `<div class="un ${s}"><span class="dot ${f ? 'full' : on || no ? 'half' : ''}" role="img" aria-label="${f ? '통과' : on ? '채점하던 중' : no ? '아직 못 넘음' : '아직 안 봄'}"></span><div><h3 class="nm">${nmW(s)}</h3><p class="sm mu">${y ? `${y[0]} / ${y[1]}점, ${pc1(y)}%${no ? ` · 통과까지 ${fnP() - pc1(y)}%포인트` : T.length > 1 ? ` · ${T.length}번 만에` : ''}` : `${finInfo(s)} · ${FIND[s]}`}</p></div>${f ? '<b class="sm">통과</b>' : on ? '<button class="b p" data-a="go" data-v="mx">이어서 채점</button>' : rt.length ? `<span class="sm">${rt.length}단원 남음</span>` : `<button class="b ${s === nx && !M ? 'p' : 's'}" data-a="fngo" data-v="${s}">${no ? '새 시험지로 다시 보기' : '시작'}</button>`}</div>${rt.length ? `<div class="gap ${s}" style="gap:8px;padding:12px 0 16px 36px;border-bottom:1px solid var(--line)"><p class="sm">아래 단원을 다시 통과하면 새 시험지가 열려요. 오늘 계획에도 먼저 나와요.</p><div class="row">${rt.map(u => `<button class="b s" data-a="unit" data-v="${u}">${BY[u].t}</button>`).join('')}</div></div>` : ''}`; }).join('')}</div>
  ${S.mx && !S.mx.fin ? '<p class="sm">채점하던 모의고사가 있어요. 최종 테스트를 시작하면 그 기록은 사라져요.</p>' : ''}<p class="sm mu">노트, 펜, 계산기를 준비하세요. 시작하면 시계가 멈추지 않아요. 점수와 시간은 이 앱이 정한 연습용이고, 실제 NCUK 시험에는 세 과목을 합친 시험이 없어요.</p></div>`;
}
function lpEnd(k) { // 1회독을 끝내고, 최종 테스트 결과로 다음 회독에서 줄일 단원과 먼저 볼 단원을 정한다
  const L = lpO(k); let t = 0; for (const d in S.log) if (d >= L.d0) t += dayMin(d);
  const ms = L.ms || {}, wr = u => Object.keys(S.wrong).some(k => k.split(':')[0] === u.id), us = UNITS.filter(u => u.sem && (k === 'all' || u.sem === +k));
  const wk = us.filter(u => ms[u.id] >= 2).sort((a, b) => ms[b.id] - ms[a.id]).map(u => u.id), fa = us.filter(u => okd(u) && !ms[u.id] && !wr(u) && (S.stat[u.id] || [0])[0] >= 5 && acc(u.id) >= .85).map(u => u.id); // 다섯 문제 넘게 풀어 거의 다 맞혔고, 최종 테스트에서도 안 틀린 단원
  L.H.push({ n: L.n, d0: L.d0, d1: day(), t: Math.round(t), f: { ...L.f }, tr: Object.fromEntries(Object.entries(L.tr || {}).map(([s, a]) => [s, a.length])), q: L.q });
  Object.assign(L, { n: L.n + 1, d0: day(), u: {}, q: {}, rdy: '', f: {}, tr: {}, rt: {}, ms: {}, wk, fa }); replan();
}
const finPut = M => {
  const k = M.fin.k === 'all' ? 'all' : +M.fin.k, L = lpO(k), x = [M.res.g, M.res.m], wa = M.res.wa || {}; if (L.n !== M.fin.n || L.f[M.s]) return;
  M.fin.p = fnP(L.n); M.fin.ok = pc1(x) >= M.fin.p; L.tr = L.tr || {}; (L.tr[M.s] = L.tr[M.s] || []).push([...x, day()]);
  L.ms = L.ms || {}; for (const u in wa) L.ms[u] = (L.ms[u] || 0) + wa[u];
  if (!M.fin.ok) { L.rt = L.rt || {}; L.rt[M.s] = Object.keys(wa).filter(u => BY[u] && BY[u].s === M.s && BY[u].sem).sort((a, b) => wa[b] - wa[a]).slice(0, 4); return replan(); }
  L.f[M.s] = x; if (SK.every(s => L.f[s])) lpEnd(k);
};
const finNx = () => {
  const M = S.mx, L = lpO(M.fin.k === 'all' ? 'all' : +M.fin.k), p = pc1([M.res.g, M.res.m]), b = t => `<div><button class="b p" data-a="mxback">${t}</button></div></div>`;
  if (!M.fin.ok) return `<div class="ans x"><p><b>${M.fin.p}%까지 ${M.fin.p - p}%포인트 남았어요.</b> 점수를 많이 잃은 단원을 다시 통과하면 새 시험지로 이 과목만 다시 볼 수 있어요.</p>${b('다시 볼 단원 보기')}`;
  if (L.n > M.fin.n) return `<div class="ans r"><p><b>통과! ${M.fin.n}회독을 끝냈어요.</b> ${NSW} 과목 모두 ${M.fin.p}%를 넘었어요.</p>${b('결과 보기')}`;
  return `<div class="ans r"><p><b>${M.fin.p}%를 넘어서 통과했어요.</b> ${NSW} 과목 가운데 ${SK.filter(s => L.f[s]).length}과목을 통과했어요.</p>${b('다음 과목 고르기')}`;
};
const pcOf = f => Math.round(Object.values(f).reduce((t, x) => t + x[0], 0) / Object.values(f).reduce((t, x) => t + x[1], 0) * 100);
function lapView() {
  const L = lpO(), H = L.H, z = H[H.length - 1], nw = z && !Object.keys(L.u).length, fa = lpFa(), wk = lpWk(), P = lpP(), left = P.reduce((t, x) => t + x.m - x.n, 0), pv = H[H.length - 2], nmL = a => SK.map(s => [s, a.filter(u => BY[u].s === s)]).filter(x => x[1].length).map(([s, a]) => `<p class="${s}"><b class="nm">${nmW(s)}</b> ${a.map(u => BY[u].t).join(', ')}</p>`).join('');
  const cmp = nw && z.f && pv && pv.f ? pcOf(z.f) - pcOf(pv.f) : null;
  const engLapCard = window.ENG_MOD?.todayCard ? `<div class="gap" style="gap:10px">${studyOrderBar()}${engFirst() ? window.ENG_MOD.todayCard() : ''}</div>` : studyOrderBar();
  return `<section class="w gap" style="gap:36px">${backB()}<div class="gap" style="gap:6px"><h1>${lpNm()}</h1><p class="mu">고른 범위의 단원과 ${NSW} 과목 최종 테스트를 모두 통과하면 1회독이 끝나요. 회독마다 문제가 달라져요.</p></div>${engLapCard}
  ${nw ? `<div class="mock gap" role="status"><div><h2>${lpNm(z.n)}을 끝냈어요</h2><p>${md(z.d0)}부터 ${md(z.d1)}까지${z.t ? `, 모두 ${hm(z.t)}` : ''}</p></div>${z.f ? `<p>최종 테스트 <b>${pcOf(z.f)}%</b>${cmp === null ? '' : cmp > 0 ? `, 지난 회독보다 <b>${cmp}%포인트 올랐어요.</b>` : cmp < 0 ? `, 지난 회독보다 ${-cmp}%포인트 내려갔어요. 아래에서 어느 과목인지 확인하세요.` : ', 지난 회독과 같아요.'}</p><div>${SK.filter(s => z.f[s]).map(s => { const p = pc1(z.f[s]); return `<div class="tr ${s}" style="padding:6px 0"><span class="nm">${nmW(s)}</span><span class="tk"><i style="width:${p}%"></i></span><span class="sm">${z.f[s][0]}/${z.f[s][1]} · ${band(p)}</span></div>`; }).join('')}</div>` : ''}<p class="sm mu">${z.n + 1}회독이 시작됐어요. 단원마다 새 문제가 나오고, ${z.n + 1 > 2 ? '어려운 문제가 더 많아져요.' : '여러 단계 문제가 늘어나요.'}</p></div>` : ''}
  ${fa.length || wk.length ? `<div class="mock gap" id="lpf"><h2>${fa.length ? '이번 회독은 이만큼 줄어요' : '먼저 다시 볼 단원'}</h2>${fa.length ? `<p><b>확실히 아는 ${fa.length}단원</b>은 25분씩 다시 하지 않고 <b>두 문제씩</b>만 풀어서 넘겨요. 다 맞으면 ${hm(fa.length * BLOCK)}치를 ${hm(fa.length * 3)}쯤에 끝내는 거예요.</p>${nmL(fa)}<div><button class="b p" data-a="lpq">${fa.length > 8 ? '8단원씩 확인하기' : '한꺼번에 확인하기'}</button></div><p class="sm mu">지난 회독의 문제를 거의 다 맞혔고 최종 테스트에서도 안 틀린 단원이에요. 하나라도 틀리면 그 단원은 원래대로 25분 공부로 돌아가요.</p>` : ''}${wk.length ? `<div class="gap" style="gap:8px">${fa.length ? '<h3>먼저 다시 볼 단원</h3>' : ''}<p>최종 테스트에서 점수를 잃은 단원이에요. 오늘 계획의 앞쪽에 나와요.</p>${nmL(wk)}</div>` : ''}</div>` : ''}
  ${lpR() ? finBox() : `<div class="mock gap"><h2>이번 회독</h2>${lpBar(P)}<p>${left}단원을 더 통과하면 <b>${NSW} 과목 최종 테스트</b>가 열려요. 과목마다 <b>${fnP()}% 이상</b>이면 통과예요.</p><p class="sm mu">통과 점수는 ${FNR}예요.</p>${L.n < 2 ? '<p>테스트에서 안 틀린 단원은 다음 회독에서 두 문제로 넘길 수 있어요. 잘할수록 다음 회독이 짧아져요.</p>' : ''}${lapLine()}</div>`}
  <div class="gap" style="max-width:760px"><h2>처진 과목 따라잡기</h2><p>${cuSay()}</p><div class="row" role="group" aria-label="따라잡기">${[[1, '알아서 맞추기'], [0, '끄기']].map(([v, x]) => `<button class="chip" data-a="cu" data-v="${v}" aria-pressed="${+cuOn() === v}">${x}</button>`).join('')}</div><p class="sm mu">가장 앞선 과목보다 15% 넘게 처지면 켜져요. 기초 단원은 세지 않고 1·2학기 단원만 견줘요. 이번 회독을 먼저 끝낸 과목은 복습만 하면서 기다려요.</p></div>
  ${H.length ? `<div class="gap"><h2>지난 회독 견주기</h2><div class="lpx"><table class="tt" style="min-width:560px"><thead><tr><th>회독</th><th>기간</th><th>시간</th><th>단원 문제</th>${SK.map(s => `<th>${nmW(s)}</th>`).join('')}</tr></thead><tbody>${H.map(x => { const a = Object.values(x.q).reduce((t, y) => [t[0] + y[0], t[1] + y[1]], [0, 0]); return `<tr><th scope="row">${x.n}</th><td>${md(x.d0)}–${md(x.d1)}</td><td>${hm(x.t)}</td><td>${a[1] ? Math.round(a[0] / a[1] * 100) + '%' : '–'}</td>${SK.map(s => `<td>${x.f && x.f[s] ? pc1(x.f[s]) + '%' + (x.tr && x.tr[s] > 1 ? `<br><span class="sm mu">${x.tr[s]}번 만에</span>` : '') : '–'}</td>`).join('')}</tr>`; }).join('')}</tbody></table></div><p class="sm mu">‘단원 문제’는 단원 끝에서 푼 문제의 정답률이고, 과목 칸은 최종 테스트를 통과한 점수예요.</p></div>` : ''}</section>`;
}
const LPACT = {
  fngo(v) { const r = String(rng()), L = lpO(); if (!lpR() || L.f[v] || rtO(v).length) return; prep5(`${SUBJECTS[v].ko} ${L.n}회독 최종 테스트`, `${finInfo(v)} · 노트, 펜, 계산기를 준비하세요. 카운트다운이 끝나면 타이머가 바로 시작돼요.`, () => { S.mx = { ...mxFresh(v, r, 0), r: 'fin', fin: { k: r, n: L.n }, t0: Date.now() }; mxUse(); save(); go('mx'); }); },
  cu(v) { S.cfg.cu = +v; if (!+v && S.fo && S.fo.a) S.fo = null; replan(); save(); mxY(`[data-a=cu][data-v="${v}"]`); },
  lpq() { // 확실히 아는 단원 확인: 단원마다 안 본 문제 두 개, 하나는 되도록 어려운 것
    const us = lpFa().slice(0, 8), blocked = us.find(id => needsReview(BY[id]));
    if (blocked) return reviewFirst(blocked, 'lpq');
    const used = { t: new Set(), n: new Set(), q: new Set() }, qs = us.flatMap(id => { const u = BY[id], H = u.hard || [], h = k => H.includes(k.split(':')[2]), a = newer(keysOf(u)), x = a.filter(h).slice(0, 1); return pick41(x.concat(a.filter(k => !x.includes(k)), newer(u.q.map((_, i) => id + ':' + i))), 2, used); });
    if (!qs.length) return; const lim = Math.max(5, Math.round(qs.length * 1.5)); prep5('확실히 아는 단원 확인', `${qs.length}문제 · ${lim}분 · 카운트다운이 끝나면 타이머가 시작돼요.`, () => { ses = { k: 'test', s: 'all', lq: us, idx: -1, from: 'lap', qs, i: 0, n: 0, step: 'quiz', t0: Date.now(), ans: [], lim }; render(); scrollTo(0, 0); });
  }
};
const mxY = (q) => { const y = scrollY; render(); scrollTo(0, y); app.querySelector(q)?.focus({ preventScroll: true }); };
const mxUse = () => { const Q = S.mx.Q, U = S.mxu = S.mxu || {}, G = [...(Q.mc || []).filter(x => x[2]).map(x => x[2].g), ...(Q.sh || []).map(x => x.g)]; for (const id of [...(Q.mc || []).filter(x => !x[2]).map(x => x[0]), ...(Q.hq || []).map(x => x[0]), ...(Q.sw || []), ...(Q.d || []).map(x => x.split('|')[0]), ...(Q.p || []), ...(Q.e || [])]) U[id] = (U[id] || 0) + 1; for (const n of new Set([...(Q.mc || []).filter(x => x[2]).map(x => x[0]), ...(Q.sh || []).map(x => x.k)].map(k => 'g:' + nam41(k)))) U[n] = (U[n] || 0) + 1; S.rq = (S.rq || []).filter(x => !G.includes(x)).concat(G).slice(-1500); }; // 나온 문제를 적어 둔다. 다음에는 안 나온 것부터 나온다
const MACT = {
  mxs(v) { mxo = { s: v, r: '1', h: mxo.h, m: mxo.m || 'std' }; mxY(`[data-a=mxs][data-v=${v}]`); }, mxr(v) { mxo.r = v; mxY(`[data-a=mxr][data-v="${v}"]`); }, mxl(v) { mxo.h = +v; mxY(`[data-a=mxl][data-v="${v}"]`); }, mxm(v) { mxo.m = v; mxY(`[data-a=mxm][data-v="${v}"]`); },
  mxnew() { const d = mxDr(); if (!(mxTot(d)>0)) return window.alert('이 범위에는 출제할 문제가 없어요. 범위를 바꿔 주세요.'); prep5(`${SUBJECTS[d.s].ko} ${mxMN(d.m)}`, `${mxTot(d)}점 · ${hm(d.lim)} · 노트, 펜, 계산기를 준비하세요.`, () => { S.mx = { ...d, t0: Date.now() }; mxD = {}; mxUse(); save(); render(); scrollTo(0, 0); }); }, geo: v => startGeo(v), mxgo() { delete S.mx.off; save(); render(); scrollTo(0, 0); },
  mxqgo(v) { const [k, n] = v.split('|'); document.getElementById(`mxq-${k}-${n}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); },
  tfgo(v) { const s = v || (SK.includes(mxo.s) ? mxo.s : SK[0]); prep5(`${SUBJECTS[s].ko} 참·거짓 함정 판별`, '10문항 · 오답 함정을 O/X로 빠르게 걸러내요.', () => { tfNew(s); render(); scrollTo(0, 0); }); },
  tfa(v) { if (!tf || tf.st !== 'do') return; const [i, b] = v.split('|').map(Number), val = !!b; if (tf.a[i] === val) delete tf.a[i]; else tf.a[i] = val; app.querySelectorAll(`[data-a=tfa][data-v^="${i}|"]`).forEach(el => el.setAttribute('aria-pressed', tf.a[i] === !!+el.dataset.v.split('|')[1])); const h = app.querySelector('.mxh .tn'); if (h) h.textContent = `${Object.keys(tf.a).length} / ${tf.items.length}`; },
  tfend() { if (!tf) return; tf.st = 'mark'; render(); scrollTo(0, 0); },
  tfx() { tf = null; render(); scrollTo(0, 0); },
  czgo(v) { const s = v || (SK.includes(mxo.s) ? mxo.s : SK[0]); prep5(`${SUBJECTS[s].ko} 시험 문장 빈칸 채우기`, '10문항 · 서술형 핵심 문장의 빈칸을 채워요.', () => { czNew(s); render(); scrollTo(0, 0); }); },
  cza(v) { if (!cz || cz.st !== 'do') return; const [i, j] = v.split('|').map(Number); if (cz.a[i] === j) delete cz.a[i]; else cz.a[i] = j; app.querySelectorAll(`[data-a=cza][data-v^="${i}|"]`).forEach(el => el.setAttribute('aria-pressed', cz.a[i] === +el.dataset.v.split('|')[1])); const h = app.querySelector('.mxh .tn'); if (h) h.textContent = `${Object.keys(cz.a).length} / ${cz.items.length}`; },
  czend() { if (!cz) return; cz.st = 'mark'; render(); scrollTo(0, 0); },
  czx() { cz = null; render(); scrollTo(0, 0); },
  tqgo() { tqNew(); render(); scrollTo(0, 0); },
  tqx() { tq = null; render(); scrollTo(0, 0); },
  tqend() { tq.st = 'mark'; const m = S.tqm = S.tqm || {}; tq.w.forEach((w, i) => { if (tqOk(w, tq.a[i])) delete m[w[0]]; else m[w[0]] = (m[w[0]] || 0) + 1; }); save(); render(); scrollTo(0, 0); },
  tqck(v) { const [i, x] = v.split('|').map(Number), m = S.tqm = S.tqm || {}, k = tq.d[i][0]; tq.ck[i] = x; if (x) delete m[k]; else m[k] = 1; save(); mxY(`[data-a="tqck"][data-v="${v}"]`); },
  mxback() { const M = S.mx, f = M && M.fin; if (M && M.st === 'mark') M.off = 1; else S.mx = null; save(); if (f) return go('lap'); render(); scrollTo(0, 0); },
  mxflag(v) {
    const M=S.mx; if(!M||M.st!=='do') return;
    const a=M.flags||(M.flags={});
    if(a[v]) delete a[v]; else a[v]=true;
    const sel=`[data-a=mxflag][data-v="${v}"]`, b0=app.querySelector(sel), r0=b0?b0.getBoundingClientRect().top:null, y=scrollY;
    save(); render();
    const b1=app.querySelector(sel), dy=(r0!=null&&b1)?Math.round(b1.getBoundingClientRect().top-r0):0;
    scrollTo(0, Math.max(0, y + dy));
  },
  mxjump(v) {
    const M=S.mx; if(!M||M.st!=='do') return;
    M.tab=Math.max(0,mxSec(M).findIndex(x=>x.k===v.split('.')[0]));
    save(); render(); app.querySelector(`[data-a=mxflag][data-v="${v}"]`)?.scrollIntoView({block:'start'});
  },
  mxtab(v) { S.mx.tab = +v; save(); render(); scrollTo(0, 0); },
  mxa(v) { if (!S.mx || S.mx.st !== 'do') return; const [i, j] = v.split('|').map(Number), A = S.mx.a; if (A[i] === j) delete A[i]; else A[i] = j; save(); app.querySelectorAll(`[data-a=mxa][data-v^="${i}|"]`).forEach(b => b.setAttribute('aria-pressed', A[i] === +b.dataset.v.split('|')[1])); const nb = app.querySelector(`.mx-nb[data-v="mc|${i + 1}"]`); if (nb) nb.classList.toggle('done', A[i] !== undefined); const pr = document.getElementById('mx-prog'); if (pr && S.mx.Q.mc) pr.textContent = `Answered ${Object.keys(A).length}/${S.mx.Q.mc.length}`; },
  mxpk(v) { const M = S.mx, i = +v; if (M.pk.includes(i)) M.pk = M.pk.filter(x => x !== i); else M.pk = M.pk.concat(i).slice(-mxPN(M)); save(); mxY(`[data-a=mxpk][data-v="${v}"]`); },
  mxck(v) { const [k, n] = v.split('|'), c = S.mx.ck; if (c[k] === +n) delete c[k]; else c[k] = +n; save(); app.querySelectorAll(`[data-a=mxck][data-v^="${k}|"]`).forEach(b => b.setAttribute('aria-pressed', c[k] === +b.dataset.v.split('|')[1])); mxSum(); },
  mxsub() { // 제출 전에 비운 것을 한 번 알려 준다
    const M = S.mx, e = M.Q.mc ? M.Q.mc.filter((_, i) => M.a[i] == null).length : 0, p = mxPN(M) - M.pk.length, f = () => { M.used = Math.max(1, Math.round((Date.now() - M.t0) / 6e4)); M.st = 'mark'; M.tab = 0; save(); render(); scrollTo(0, 0); navFit(); };
    mxT = [Object.keys(M.flags||{}).length ? `다시 보려고 표시한 문제가 ${Object.keys(M.flags).length}개 있어요.` : '', e ? `객관식 ${e}문제가 비어 있어요.` : '', (n => n ? `답을 적는 칸이 ${n}개 비어 있어요.` : '')((M.Q.sh || []).reduce((n, x, i) => n + x.p.filter((_, j) => !(M.sa[i + '.' + j] || '').trim()).length, 0)), (n => n ? `숫자로 읽을 수 없는 답이 ${n}개 있어요. 음수는 -3, 분수는 3/4처럼 써요.` : '')((M.Q.sh || []).reduce((n, x, i) => n + x.p.filter((_, j) => { const t = (M.sa[i + '.' + j] || '').trim(); return t && isNaN(numA61(t)); }).length, 0)), p > 0 ? `에세이를 ${p}개 더 골라야 해요.` : ''].filter(Boolean).join(' '); lvAsk(f, 0, 'mxsub');
  },
  mxend() {
    const M = S.mx; if (M.st !== 'mark') return; const w = {}, mz = {}, ms = (k, u, c) => { mz[c] = (mz[c] || 0) + 1; msPut(k, u, c); }, add = (u, n) => { if (n > 0) w[u] = (w[u] || 0) + n; };
    (M.Q.mc || []).forEach((x, i) => { const q = mxQ(x), k = x[0], ok = M.a[i] === q.r, st = S.stat[q.u] = S.stat[q.u] || [0, 0]; st[0]++; if (ok) st[1]++; S.seen[k] = (S.seen[k] || 0) + 1; if (!ok) { S.wrong[k] = { due: day(1), step: 0, n: (S.wrong[k]?.n || 0) + 1 }; add(q.u, 1); ms(k, q.u, M.a[i] == null ? 'idk' : MISS60.pick(k, BY[q.u].s, q.q, q.o[M.a[i]], q.o[q.r])); } });
    (M.Q.sh || []).forEach((x, i) => { const u = x.k.split(':')[0], st = S.stat[u] = S.stat[u] || [0, 0], ls = x.p.reduce((n, _, j) => n + 2 - mxShP(M, i, j), 0), ok = x.p.every((_, j) => mxSh(M, i, j)); x.p.forEach((p, j) => { if (mxSh(M, i, j)) return; const t = (M.sa || {})[i + '.' + j] || ''; ms(x.k, u, t.trim() ? MISS60.num(numA61(t), p.a, p.tol) : 'idk'); }); st[0]++; if (ok) st[1]++; else S.wrong[x.k] = { due: day(1), step: 0, n: (S.wrong[x.k]?.n || 0) + 1 }; add(u, ls); });
    (M.Q.hq || []).forEach(([id, sd], i) => { const h = hqA(id, sd), o = S.hq[id] || { n: 0, h: [] }; let g = 0; h.p.forEach((p, a) => { const l = []; p.c.forEach((c, j) => { const v = M.ck[`h${i}.${a}.${j}`] || 0; g += v; add(p.u, c[0] - v); if (v < c[0]) l.push(j); }); const k = id + '.' + a; for (const x of msPart(h.s, k, p, l)) ms(...x); if (l.length) S.hl[k] = { l, due: day(HG[0]), s: 0 }; else delete S.hl[k]; }); S.hq[id] = { n: o.n + 1, d: day(), h: o.h.concat([[day(), g]]).slice(-6) }; });
    const coreLoss={...w};
    const earned=(c,i)=>Object.entries(M.ck).reduce((n,[k,v])=>n+(k.startsWith(c+i+'.')||k===c+i?v:0),0);
    (M.Q.sw||[]).forEach((id,i)=>add(WR[id].u[0],wM(WR[id])-earned('s',i)));
    (M.Q.d||[]).forEach((x,i)=>{
      const id=x.split('|')[0], us=DG[id]?DG[id][1]:WR[id].u;
      add(us[0],wM({kind:'d',qs:mxD1(x).qs})-earned('d',i));
    });
    (M.Q.sw || []).forEach((id, i) => WR[id].pt.forEach((p, j) => { if (!M.ck[`s${i}.${j}`]) ms(id + '.' + j, WR[id].u[0], MISS60.row(M.s, p[1], p[0])); }));
    (M.Q.d || []).forEach((x, i) => { const id = x.split('|')[0], u = (DG[id] ? DG[id][1] : WR[id].u)[0]; mxD1(x).qs.forEach((q, j) => { if ((M.ck[`d${i}.${j}`] || 0) < +(q[0].match(/\((\d+)\)/) || [0, 0])[1]) ms(id + '.' + j, u, MISS60.ask(q[0])); }); });
    for(const i of M.pk) add(WR[(M.Q.e||M.Q.p)[i]].u[0],(M.Q.e?20:30)-earned(M.Q.e?'e':'p',i));
    M.res = { ms: mz, g: mxAll(M), m: mxTot(M), p: mxSec(M).map(x => mxGot(M, x.k)), w: Object.entries(w).sort((a, b) => b[1] - a[1]).slice(0, 8) }; M.st = 'end';
    if (M.fin) { // 에세이, 자료 해석, 쓰기에서 60%를 못 받은 단원도 잃은 것으로 센다
      const wa = { ...coreLoss }, got = (c, i) => Object.entries(M.ck).reduce((n, [k, v]) => n + (k[0] === c && +k.slice(1).split('.')[0] === i ? v : 0), 0), lose = (us, g, m) => { if (g < m * .6) for (const u of us) wa[u] = (wa[u] || 0) + Math.max(2, m - g); };
      (M.Q.d || []).forEach((x, i) => { const id = x.split('|')[0]; lose(DG[id] ? DG[id][1] : WR[id].u, got('d', i), wM({ kind: 'd', qs: mxD1(x).qs })); });
      (M.Q.sw || []).forEach((id, i) => lose(WR[id].u, got('s', i), wM(WR[id]))); for (const i of M.pk) lose(WR[(M.Q.e || M.Q.p)[i]].u, got(M.Q.e ? 'e' : 'p', i), M.Q.e ? 20 : 30);
      M.res.wa = wa;
    }
    S.mxh = (S.mxh || []).concat({ d: day(), s: M.s, r: M.r, h: M.h, m2: M.m || 'std', g: M.res.g, m: M.res.m }).slice(-30); snapRec(M.s, '모의고사 완료'); if (M.fin) finPut(M);
    const L = S.log[day()] = S.log[day()] || {}, u = Math.min(M.used, M.lim + 30); L[M.s] = (L[M.s] || 0) + u; for (let i = 0; i < Math.min(8, Math.round(u / BLOCK)); i++) fmCell(M.s);
    save(); render(); scrollTo(0, 0);
  }
};
const mxSum = () => { const e = document.getElementById('mxg'); if (e) e.textContent = `${mxAll(S.mx)} / ${mxTot(S.mx)}점`; };
/* ---------- 구글 로그인 ----------
   자기 주소에서만 쓴다. login.js(login-src.js를 묶은 것)가 window.IENFB { ready, in, out, use, wipe, user }를 만든다.
   oreumak-in: 이 기기에서 로그인했다는 표시. 있으면 열 때 바로 연결하고, 없으면 로그인 단추가 보이는 화면에서 미리 불러 둔다(누른 순간 창을 띄워야 막히지 않는다) */
let fbP = null; const fbLoad = () => fbP = fbP || new Promise((ok, no) => { const e = document.createElement('script'); e.src = 'login.js?v=2'; e.onload = () => ok(IENFB); e.onerror = () => { fbP = null; e.remove(); no(Object.assign(new Error('load'), { code: 'network' })); }; document.head.append(e); });
const INAPP = !window.claude && /KAKAOTALK|Instagram|FBAN|FBAV|NAVER\(|Line\//.test(navigator.userAgent), fbMe = () => FBK && LS('oreumak-in'); let fbA = 0, fbM = '';
const appNote = () => !INAPP ? '' : `<div class="ppn" id="ian"><div><p><b>사파리나 크롬에서 여세요.</b></p><p>지금은 다른 앱 안에서 열렸어요. 여기서 공부하면 기록이 이어지지 않고 구글 로그인도 안 돼요.</p></div><div class="row">${/KAKAOTALK/.test(navigator.userAgent) ? `<a class="b p" href="kakaotalk://web/openExternal?url=${encodeURIComponent(location.href)}">브라우저로 열기</a>` : '<button type="button" class="b p" data-a="gcp">주소 복사하기</button>'}</div><p class="sm" id="iam" role="status"></p></div>`;
const fbBtn = t => { if (!FBK || INAPP || fbMe()) return ''; fbLoad().catch(() => {}); return `<button type="button" class="b" data-a="gin">${t}</button>`; };
const fbBox = () => { const m = fbMe(); if (!FBK) return ''; if (ADV && m) return `<div class="gap" style="gap:8px"><p>심화 수학 기록은 일반 기록과 <b>따로</b> 저장돼요. <span class="sm mu" id="sva">${svAt()}</span></p><div class="row"><button type="button" class="b s" data-a="gsync">지금 맞추기</button></div><p class="sm mu">로그아웃과 계정 바꾸기는 일반 모드에서 할 수 있어요.</p><p class="sm" id="gm" role="status">${esc(fbM)}</p></div>`; if (!m) return INAPP ? '' : `<div class="gap" style="gap:8px"><p>구글로 로그인하면 휴대폰과 컴퓨터에서 <b>같은 기록으로 이어서</b> 공부할 수 있어요. 안 해도 앱은 그대로 쓸 수 있어요.</p><div class="row">${fbBtn('구글로 로그인하기')}</div><p class="sm mu">이메일은 로그인에만 쓰고, 온라인에는 공부 기록과 앱에 쓴 글이 저장돼요. 언제든 지울 수 있어요.</p><p class="sm" id="gm" role="status">${esc(fbM)}</p></div>`;
  return `<div class="gap" style="gap:8px"><p><b>${esc(m.e || '구글 계정')}</b>로 로그인했어요. <span class="sm mu" id="sva">${svAt()}</span></p>${fbA ? `<div class="mis gap" role="alertdialog" aria-label="확인" tabindex="-1" id="gask"><p>${fbA === 'sw' ? '다른 구글 계정으로 바꿀까요? 지금 계정의 기록은 온라인에 안전하게 올린 뒤, 다른 계정으로 로그인할 수 있게 이동해요.' : fbA === 'out' ? '로그아웃하면 <b>이 기기의 기록은 지워지고</b> 온라인에는 남아요. 다시 로그인하면 돌아와요.' : '<b>온라인에 저장한 기록을 모두 지우고</b> 로그아웃해요.' + (window.IEN_ADV?.me() ? ' 온라인의 심화 수학 기록도 함께 지워져요.' : '') + ' 이 기기의 기록은 남아요. 지운 온라인 기록은 되돌릴 수 없어요.'}</p><div class="row"><button type="button" class="b p" data-a="${fbA === 'wipe' ? 'gwipe' : 'gout'}">${fbA === 'sw' ? '계정 바꾸기' : fbA === 'out' ? '로그아웃하기' : '온라인 기록 지우기'}</button><button type="button" class="b" data-a="gask" data-v="">취소</button></div></div>` : '<div class="row"><button type="button" class="b s" data-a="gsync">지금 맞추기</button><button type="button" class="b s" data-a="gask" data-v="sw">계정 바꾸기</button><button type="button" class="b s" data-a="gask" data-v="out">로그아웃</button><button type="button" class="b s" data-a="gask" data-v="wipe">온라인 기록 지우기</button></div>'}<p class="sm" id="gm" role="status">${esc(fbM)}</p></div>`; };
// 오늘 탭: 로그인 단추가 목표 탭 맨 아래에만 있으면 못 찾는다. 로그인하거나 '안 할래요'를 누를 때까지 보인다(oreumak-gx, 기기마다)
const fbNote = () => { if (!FBK || INAPP || fbMe() || LS('oreumak-gx')) return ''; return `<div class="ppn" id="gnt"><div><p><b>휴대폰과 컴퓨터에서 이어서 공부하세요.</b></p><p>같은 구글 계정으로 로그인하면 기록이 똑같이 보여요. 안 해도 쓸 수 있어요.</p><p class="sm" id="gm" role="status">${esc(fbM)}</p></div><div class="row">${fbBtn('구글로 로그인하기')}<button type="button" class="b s q" data-a="gno">안 할래요</button></div></div>`; };
const fbSay = t => { fbM = t; for (const i of ['gm', 'gfm']) { const e = document.getElementById(i); if (e) e.textContent = t; } };
// 모든 화면의 맨 아래에 로그인 단추를 둔다. 오늘 탭의 안내를 닫아도 언제든 로그인할 수 있게. 공부 중과 잠금 중에는 숨긴다
const fbFoot = () => { const e = document.getElementById('gf'); if (!e) return; const on = FBK && !INAPP && !fbMe() && !!S.cfg && !ses && !S.lk && !document.getElementById('gm'); if (on === !!e.firstChild) return; e.innerHTML = on ? `${fbBtn('구글로 로그인하기').replace('"b"', '"b s"')}<span id="gfm" role="status">${esc(fbM)}</span>` : ''; const b = e.querySelector('button'); if (b) b.onclick = () => ACT.gin('', b); };
// 첫 화면의 로그인 칸. 이미 로그인된 기기(초기화했거나 기록이 아직 안 온 때)에서도 비워 두지 않는다
const fbStart = () => {
  if (ADV) return '';
  if (INAPP) return ''; if (!FBK) return WEB ? '' : '<p class="sm">구글로 로그인해서 이어 하려면 <a href="https://alexhongdev.github.io/ien-mate/" target="_blank" rel="noopener">alexhongdev.github.io/ien-mate</a>에서 여세요.</p>';
  const m = fbMe(), t = `<p class="sm" id="gm" role="status">${esc(fbM)}</p>`; if (!m) return `<div class="row">${fbBtn('구글로 로그인해서 이어 하기')}</div>${t}`;
  return `<div class="gap" style="gap:10px"><p><b>${esc(m.e || '구글 계정')}</b>로 로그인돼 있어요.</p><div class="row"><button type="button" class="b" data-a="gload">저장된 기록 불러오기</button><button type="button" class="b s" data-a="gout">다른 계정으로 로그인하기</button></div>${t}</div>`;
};
let ginN = 0;
const GACT = {
  svgo() { document.getElementById('svbox')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); },
  bknow() { if (devOn) return; const ok = bakPut(S, '수동 백업', 1); bakO = 1; bakM = ok ? (fbMe() ? '지금 기록을 백업했어요. 같은 계정의 다른 기기에도 자동으로 동기화돼요.' : '지금 기록을 이 기기에 백업했어요.') : '먼저 공부 기록이 1개 이상 있어야 백업할 수 있어요.'; const y = scrollY; render(); scrollTo(0, y); bakM = ''; },
  bkmathbase() { if (devOn) return; let n = 0; for (const u of FB) { if (!okd(u)) { S.units[u.id] = { ok: 1, best: 1, n: 1, rs: 1, rd: day(7), at: day() }; n++; } } bakO = 1; bakM = n ? `수학 기초 ${n}단원을 완료로 복구했어요.` : '수학 기초가 이미 모두 완료돼 있어요.'; replan(); save(); const y = scrollY; render(); scrollTo(0, y); bakM = ''; },
  bkbase(v) { if (devOn) return; const x = BAK[+v]; if (!x) return; let o; try { o = JSON.parse(x.s); } catch (e) { return; } let n = 0; for (const id in o.units || {}) { if (BY[id] && !BY[id].sem && o.units[id]?.ok) { S.units[id] = cp(o.units[id]); n++; if (o.stat?.[id]) S.stat[id] = cp(o.stat[id]); } } for (const k in o.seen || {}) { const uid = k.split(':')[0]; if (BY[uid] && !BY[uid].sem) S.seen[k] = Math.max(S.seen[k] || 0, o.seen[k] || 0); } for (const k in o.cards || {}) { const uid = k.split(':')[1]; if (BY[uid] && !BY[uid].sem && !S.cards[k]) S.cards[k] = cp(o.cards[k]); } bakO = 1; bakM = n ? `기초 단원 ${n}개 기록을 되살렸어요.` : '이 백업에는 기초 단원 기록이 없어요.'; replan(); save(); const y = scrollY; render(); scrollTo(0, y); bakM = ''; },
  bkup(v) { if (devOn) return; const x = BAK[+v]; if (!x) return; let o; try { o = JSON.parse(x.s); } catch (e) { return; } const z = S.rz || 0, r = S.rev, vv = S.vv; bakPut(S, '되살리기 전'); const n = mg({ ...cp(own(S)), rz: 0 }, { ...cp(o), rz: 0 }), A = flat(S), Q = flat(o); for (const k in Q) if (Q[k] > (A[k] || 0)) A[k] = Q[k]; const L = unDl({ dl: { x: { v: 0, c: A } } }); n.log = L.log; n.cd = L.cd; n.rz = z; n.tb = {}; for (const k of [...MK, ...MA]) for (const x of MA.includes(k) ? (o[k] || []).map(aid) : Object.keys(o[k] || {})) if (S.tb?.[k + '|' + x]) { n.mt[k + '|' + x] = Date.now(); if (MA.includes(k)) { if (!n[k].some(y => aid(y) === x)) n[k].push(o[k].find(y => aid(y) === x)); } else n[k][x] = n[k][x] ?? cp(o[k][x]); } n.rev = r; n.vv = vv; adopt(n); bakO = 1; bakM = '되살렸어요. 지금 기록에 더했어요.'; save(); const y = scrollY; render(); scrollTo(0, y); bakM = ''; },
  async gcp() { let c = 0; try { await navigator.clipboard.writeText(location.href); c = 1; } catch (e) {} const e = document.getElementById('iam'); if (e) e.textContent = c ? '복사했어요. 사파리나 크롬 주소창에 붙여 넣으세요.' : location.href; },
  async gin(v, b) {
    if (devOn) return fbSay('DEV 모드에서는 로그인할 수 없어요.');
    const id = ++ginN, free = () => { if (b.isConnected) b.disabled = false; }; b.disabled = true; fbSay('구글 로그인 창을 확인하세요.'); setTimeout(() => { if (id === ginN && !fbMe()) { free(); fbSay('구글 로그인 창을 확인하세요. 창을 닫았거나 안 보이면 다시 눌러 주세요.'); } }, 3000); // 휴대폰에서는 창을 닫아도 늦게 알거나 모른다
    try { const F = await fbLoad(), u = await F.in(); if (fbMe()) return; LS('oreumak-in', { e: u.email }); b.disabled = true; }
    catch (e) { const c = String(e && e.code || ''); if (id !== ginN || fbMe()) return; free(); return fbSay(/closed|cancelled/.test(c) ? '로그인을 취소했어요.' : /blocked/.test(c) ? '브라우저가 로그인 창을 막았어요. 팝업을 허용하고 다시 눌러 주세요.' : /unauthorized-domain/.test(c) ? '이 주소에서는 아직 로그인할 수 없어요. 제작자에게 알려 주세요.' : /network|load/.test(c) ? '인터넷 연결을 확인하고 다시 눌러 주세요.' : '로그인하지 못했어요. 잠시 뒤에 다시 해 보세요.'); }
    noW = 0; sv.st = 'wait'; fbSay('기록을 맞추는 중이에요.'); let bad = 0; await cloudOn(async n => IENFB.use(n), () => { bad = noW = 1; sv.st = 'local'; svNote(); });
    for (let i = 0; i < 50 && !canCloud && !bad; i++) await new Promise(f => setTimeout(f, 200));
    fbSay(bad || !canCloud ? '로그인은 했지만 온라인에 연결하지 못했어요. 기록은 이 기기에 저장돼 있어요.' : '이제 다른 기기에서도 같은 계정으로 로그인하면 이어져요.'); if (S.cfg && view === 'setup' && !ses) go('today'); else if (!ses) { const y = scrollY; render(); scrollTo(0, y); }
  },
  async gload(v, b) {
    if (devOn) return fbSay('DEV 모드에서는 실제 온라인 기록을 불러오지 않아요.');
    b.disabled = true; fbSay('기록을 찾는 중이에요.'); const w = p => Promise.race([p, new Promise(r => setTimeout(r, 12000))]); try { if (canCloud) await w(pull(1)); else { await w(reCloud()); for (let i = 0; i < 25 && !canCloud && fbMe(); i++) await new Promise(f => setTimeout(f, 200)); } } catch (e) {}
    if (S.cfg) { fbM = ''; return view === 'setup' && !ses ? go('today') : undefined; } if (!fbMe()) return render();
    if (b.isConnected) b.disabled = false; fbSay(canCloud && sv.st !== 'wait' ? '이 계정에는 저장된 기록이 없어요. 아래에서 과목을 고르고 새로 시작하세요.' : '지금은 연결이 안 돼요. 인터넷을 확인하고 다시 눌러 주세요.');
  },
  async gsync(v, b) { if (devOn) return fbSay('DEV 모드에서는 실제 온라인과 맞추지 않아요.'); b.disabled = true; fbSay('맞추는 중이에요.'); const ok = canCloud ? await pull(1) : (await reCloud(), canCloud); fbSay(ok ? '맞췄어요. 다른 기기에서도 앱을 열면 똑같이 보여요.' : '지금은 연결이 안 돼요. 기록은 이 기기에 있고, 연결되면 저절로 맞춰요.'); if (view === 'goal' && !ses) { const y = scrollY; render(); scrollTo(0, y); app.querySelector('[data-a=gsync]')?.focus({ preventScroll: true }); } },
  gno() { LS('oreumak-gx', 1); const y = scrollY; render(); scrollTo(0, y); },
  gask(v) { fbA = v || 0; const y = scrollY; render(); scrollTo(0, y); document.getElementById('gask')?.focus({ preventScroll: true }); },
  async gout() { // 아직 못 올린 기록이 있으면 먼저 올린다. 못 올리면 지우지 않는다
    if (ADV) return; { const a = LS('oreumak-adv'), y = LS('oreumak-sy-adv'); if (a && a.cfg && a.rev > (y && y.r || 0)) return fbSay('심화 수학 모드에 아직 온라인에 못 올린 기록이 있어요. 인터넷에 연결된 채로 심화 수학 모드를 한 번 열었다가 나온 다음 다시 눌러 주세요.'); }
    if (devOn) return fbSay('DEV 모드에서는 로그아웃할 수 없어요.');
    fbSay('기록을 올리는 중이에요.'); clearTimeout(pushT); if (S.rev > (sy() || 0)) await push(); for (let i = 0; i < 50 && S.rev > (sy() || 0); i++) await new Promise(f => setTimeout(f, 200));
    if (S.rev > (sy() || 0) || Object.values(wrBusy).some(Boolean)) return fbSay('아직 온라인에 못 올린 기록이 있어요. 인터넷에 연결된 다음 다시 눌러 주세요.');
    try { await (await fbLoad()).out(); } catch (e) { return fbSay('로그아웃하지 못했어요. 다시 눌러 주세요.'); }
    /* IEN_SAFE9_V1 */ gone = 1; window.ENG_MOD?.resetActive?.(); /* 보던 영어 시험을 닫아야 새로고침할 때 다시 저장되지 않는다 */ for (const k of ['oreumak', 'oreumak-wr', 'oreumak-sy', 'oreumak-in', 'oreumak-ob', 'oreumak-dv', 'oreumak-nx', 'oreumak-eng', 'oreumak-eng-mock', ...['', '-wr', '-sy', '-pl', '-left'].map(x => 'oreumak' + x + '-adv'), 'ienpo-adv', 'ienlock-adv']) try { localStorage.removeItem(k); } catch (e) {} if (ntOn()) await ntStop().catch(() => {}); BAK = []; for (const k of ['S', 'txt', 'prev', 'bak']) { await idb('readwrite', o => o.delete(k)); if (LS('oreumak-in') === null && window.IEN_ADV) await idb('readwrite', o => o.delete(k), 'oreumak-adv'); } location.hash = ''; location.reload();
  },
  async gwipe() {
    if (ADV) return;
    if (devOn) return fbSay('DEV 모드에서는 실제 온라인 기록을 지울 수 없어요.');
    fbSay('온라인 기록을 지우는 중이에요.'); clearTimeout(pushT); noW = 1; try { const F = await fbLoad(); await F.wipe(); await F.out(); } catch (e) { noW = 0; return fbSay('지우지 못했어요. 인터넷 연결을 확인하고 다시 눌러 주세요.'); }
    for (const k of ['oreumak-sy', 'oreumak-in', 'oreumak-dv', 'oreumak-sy-adv']) try { localStorage.removeItem(k); } catch (e) {} delete S.vv; LS('oreumak', S); mirror(1); setTimeout(() => location.reload(), 300);
  }
};
/* ---------- 앱 알림 ----------
   자기 주소에서만 쓴다. PU: 정한 시각에 신호를 보내는 서버(push/worker.js, config.js의 IEN_PUSH). 서버가 있으면 앱을 닫아도 오고, 없으면 컴퓨터에서 창을 열어 둔 동안만 온다.
   이 기기에서 켰는지는 oreumak-nt {on, ep 알림 주소, sig 서버에 마지막으로 알린 시각들}에 둔다. 무엇을 알릴지는 IndexedDB의 nt에 적고 sw.js가 읽는다. 서버로는 시각과, 잠가서 읽을 수 없는 알림 글만 간다.
   30일치만 넣으므로 한 달 넘게 앱을 안 열면 알림도 멈춘다. S.vr.p: 단어 알림. 0이면 끔, 알림을 켜면 저절로 같이 온다 */
const qt = devOn || ADV; const PU = WEB && window.IEN_PUSH || '', ntHas = WEB && !INAPP && 'serviceWorker' in navigator && 'indexedDB' in window, ntAdd = ntHas && PU && IOS && !HOME, ntCan = ntHas && !ntAdd && 'Notification' in window && (PU ? 'PushManager' in window : matchMedia('(hover: hover) and (pointer: fine)').matches);
const ntL = () => LS('oreumak-nt') || {}, ntOn = () => !qt && ntCan && Notification.permission === 'granted' && !!ntL().on; let ntM = '', ntT = 0, ntB = 0;
function ntList() {
  if (!S.cfg) return []; let ntW = null; try { ntW = window.ENG_MOD?.wordPlan?.() || null; if (ntW && !ntW.on) ntW = null; } catch (e) {}
  const L = [], n = Date.now(), T = day(), w = d => new Date(d + 'T00:00').getDay(), add = (d, t, k, h, b, u) => { const a = +new Date(d + 'T' + t); if (a > n) L.push({ a: Math.round(a / 6e4), k, t: h, b, u: u === 'today' ? u : 'nt-' + u }); }, // nt-: 꺼진 앱을 알림으로 열었다는 표시 
    R = rdO(), W = vrO(), did = S.plan?.date === T && S.plan.items.length && S.plan.items.every(i => i.done);
  for (let i = 0; i < 30; i++) {
    const d = day(i), f = fmOn() && !(S.st.off && i) && (i && S.st.p ? S.st.p : S.st.c), F = f && !isRest(d, f) && d >= (S.st.e || '') && (i || (S.st.k[T] || 0) < f.n);
    if (F && !(!i && (S.lk && (S.lk.au || new Date().toTimeString().slice(0, 5) >= f.t) || lkDid(T, f.t)))) { const [h0, m0] = f.t.split(':').map(Number), at = q => { const z = h0 * 60 + m0 + q; return z < 1435 ? String(Math.floor(z / 60)).padStart(2, '0') + ':' + String(z % 60).padStart(2, '0') : ''; }, P = [['약속한 공부 시간이에요', `오늘 ${f.n}칸을 채울 시간이에요.`], ['지금이 그 시간이에요', `스스로 정한 ${f.n}칸, 시작해요.`], ['약속 시각이 됐어요', '앱을 열면 공부 화면만 열려요.'], [`${f.n}칸 할 시간이에요`, '첫 칸만 시작하면 반은 한 거예요.']], X = [['약속 시각에서 30분이 지났어요', '지금 시작해도 오늘 약속은 지킬 수 있어요.'], ['아직 기다리고 있어요', `30분 늦었어요. ${f.n}칸, 지금 시작해요.`]], c = wdOf(d) + i;
      add(d, f.t, 'promise', ...P[(c + +d.slice(8)) % P.length], 'today'); if (at(30)) add(d, at(30), 'promise', ...X[+d.slice(8) % X.length], 'today'); if (at(90)) add(d, at(90), 'promise', '오늘 약속이 아직 남았어요', `${f.n}칸을 못 채우면 내일 이유를 적어야 해요.`, 'today'); }
    if (!R.r.includes(w(d)) && !(!i && did) && !(F && f.t === R.t)) add(d, R.t, 'study', 'IFY 공부할 시간이에요', '오늘 첫 칸부터 시작해요.', 'today');
    if (W.p !== 0 && !W.r.includes(w(d)) && ntW) { // IEN_SAFE45_V1: 영어 단어만 알린다. 개수는 어림수라서 카드를 넘길 때마다 서버에 알리지 않는다
      const ed = ntW.due[i], en = i ? ntW.more : ntW.nw > 0, about = n => n <= 10 ? `${n < 5 ? '몇 ' : '10'}개${n < 5 ? '' : ' 안쪽'}` : `약 ${Math.round(n / 10) * 10}개`;
      if (ed) add(d, W.t, 'words', '영어 단어 복습할 시간이에요', i ? '잊을 때가 된 단어가 기다려요. 지금 보면 오래 기억해요.' : `오늘 복습할 단어가 ${about(ed)} 있어요. 지금 보면 오래 기억해요.`, 'eng');
      else if (en) add(d, W.t, 'words', '새 영어 단어 외울 시간이에요', '오늘 정한 새 단어를 외워 봐요. 5분이면 돼요.', 'eng');
    }
  }
  const E = dnO(), eId = S.de?.d === T ? S.de.id : '', eX = eId && deX(eId); // IEN_SAFE53_V1: 하루 하나 에세이
  if (E.p && ES().length) for (let i = 0; i < 30; i++) { const d = day(i); if (R.r.includes(w(d)) || !i && eId && deDone(eId)) continue; const B = ['새 주제가 나왔어요. 한 문단만 써도 괜찮아요.', '오늘은 어떤 주제일까요? 열어서 확인해 보세요.', '어제와 다른 과목, 다른 유형이에요. 첫 문장부터 써 봐요.', '짧게 써도 좋아요. 오늘 글감만 읽어 봐요.'];
    add(d, E.t, 'essay', '오늘의 에세이 쓸 시간이에요', !i && eX ? (eX.s === 'eng' ? `영어, ${eX.kn}` : `${SUBJECTS[eX.s].ko}, ${eX.t}`) + '. 한 문단만 써도 괜찮아요.' : B[+d.slice(8) % B.length], 'write'); }
  for (const id in S.wk) { const o = wkOn(id); if (o) for (const r of o.rm || [7, 3, 1, 0]) add(addD(o.due, -r), '07:00', 'work-' + id, wW(id).t, r ? `마감까지 ${r}일 남았어요.` : '오늘이 마감이에요.', 'hw');
    const k = o ? wkStep(o) : -1; if (k >= 0 && (o.rm || [1]).length && isD(o.st[k][1])) for (const r of [1, 4, 8, 15]) { const d = addD(o.st[k][1], r); if (d < o.due && !(o.rm || [7, 3, 1, 0]).some(m => addD(o.due, -m) === d)) add(d, '18:00', 'step-' + id, `${wW(id).t}, 할 일이 밀렸어요`, r === 1 ? `어제까지 하기로 한 일이에요. ‘${o.st[k][0]}’, 오늘 25분만 해 봐요.` : `아직 남은 일: ‘${o.st[k][0]}’. 앱에서 남은 날에 맞춰 다시 나눌 수 있어요.`, 'today'); } }
  return L.sort((x, y) => x.a - y.a).filter(x => x.a < n / 6e4 + 60 * 24 * 39).slice(0, 380);
}
const ntPost = (p, b) => fetch(PU + p, { method: 'POST', body: JSON.stringify(b), keepalive: JSON.stringify(b).length < 6e4, signal: AbortSignal.timeout(15000) }); // 큰 것은 keepalive로 못 보낸다
// 휴대폰의 알림 연결을 새로 만든다. fresh: 있던 연결을 버리고
const ntSub = async fresh => { const g = await navigator.serviceWorker.ready, k = (await (await fetch(PU + '/key', { signal: AbortSignal.timeout(10000) })).json()).key, mk = () => g.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: k }), o = await g.pushManager.getSubscription(); if (fresh && o) await o.unsubscribe().catch(() => {}); let s; try { s = await mk(); } catch (e) { const q = await g.pushManager.getSubscription(); if (!q) throw e; await q.unsubscribe(); s = await mk(); } LS('oreumak-nt', { on: 1, ep: s.endpoint }); return s; };
/* 같은 계정의 기기들은 한 묶음으로 알림을 받는다. S.ng {g 묶음 이름, k 알림 글을 잠그는 열쇠}: 기록과 함께 그 계정의 기기에만 간다.
   어느 기기에서 바꾸든 이 묶음의 알림을 새로 정하고(알림을 안 켠 기기에서도), 받는 기기는 신호를 받을 때 sw.js가 최신 글을 받아 푼다. oreumak-ng {g, sig, d 받는 기기 수} */
const b6 = u => { let r = ''; for (const c of u) r += String.fromCharCode(c); return btoa(r).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }, ntD = () => { const o = LS('oreumak-ng'); return o && S.ng && o.g === S.ng.g && fbMe() ? o.d || 0 : 0; };
const ntG = () => { if (!PU || !ntHas || !fbMe()) return null; if (!S.ng) { if (!canCloud || noW || !S.cfg) return null; const r = n => b6(crypto.getRandomValues(new Uint8Array(n))); S.ng = { g: r(18), k: r(16) }; save(); } return S.ng; };
const ntEnc = async (k, o) => { const iv = crypto.getRandomValues(new Uint8Array(12)), q = await crypto.subtle.importKey('raw', Uint8Array.from(atob(k.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)), 'AES-GCM', false, ['encrypt']), x = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, q, new TextEncoder().encode(JSON.stringify(o)))), r = new Uint8Array(12 + x.length); r.set(iv); r.set(x, 12); return b6(r); };
async function ntSync() { // 시각이 바뀌었을 때만 서버에 알린다. 실패하면 다음에 다시 한다
  if (qt) return;
  clearTimeout(ntT); const on = ntOn(); if (gone || ntB || !on && !ntG()) return; ntB = 1;
  try {
    if (on && S.cfg && !S.rd?.v) { S.rd = { ...S.rd, r: rdR(), v: 1 }; save(); } // 받던 요일을 다른 기기도 알게 적어 둔다
    const L = ntList(), G = ntG(), v = S.rev, t = L.map(x => x.a), b = JSON.stringify(L.map(x => [x.k, x.t, x.b])); if (on) { await inPut('nt', L); await inPut('ng', G ? { ...G, u: PU } : null); } if (!PU) return;
    let ep = ''; if (on) { let s = await (await navigator.serviceWorker.ready).pushManager.getSubscription(); if (!s) { if (navigator.onLine === false) return; try { s = await ntSub(); } catch (e) { LS('oreumak-nt', { on: 0 }); return; } } ep = s.endpoint; } // 휴대폰이 연결을 지웠으면 새로 만든다
    const sig = ep.slice(-12) + (G ? G.g + hsh(b) : '') /* 단어 개수는 어림수라 가끔만 바뀐다 */ + t.join(); if ((on ? ntL() : LS('oreumak-ng') || {}).sig === sig) return;
    const r = await ntPost(on ? '/sub' : '/plan', { ...(on ? { ep } : {}), t, ...(G ? { g: G.g, v, b: await ntEnc(G.k, L) } : {}) }); if (!r.ok) return; if (on) LS('oreumak-nt', { on: 1, ep, sig });
    if (G) { const d = (await r.json()).d || 0, was = ntD(); LS('oreumak-ng', { g: G.g, d, sig: on ? '' : sig }); if (d !== was && !ses && /^(today|goal|words|work|fm)$/.test(view)) svDraw(); }
  } catch (e) {} finally { ntB = 0; }
}
// 이 기기의 알림을 끈다. 서버에서도 지운다
const ntStop = async () => { if (qt) return; clearTimeout(ntT); const ep = ntL().ep; LS('oreumak-nt', { on: 0 }); await inPut('nt', []); await inPut('ng', null); try { localStorage.removeItem('oreumak-ng'); } catch (e) {} try { if (PU) { const s = await (await navigator.serviceWorker.ready).pushManager.getSubscription(); await ntPost('/unsub', { ep: s?.endpoint || ep }); await s?.unsubscribe(); } } catch (e) {} };
const ntSoon = () => { if (qt) return; if (ntOn() || PU && ntHas && fbMe()) { clearTimeout(ntT); ntT = setTimeout(ntSync, 2500); } };
const ntTick = () => { // 서버가 없을 때: 창이 열려 있는 동안 직접 띄운다. 공부 화면을 보고 있으면 방해하지 않는다
  if (PU || !ntOn()) return; const n = Date.now() / 6e4, l = LS('oreumak-nf') || 0;
  inGet('nt').then(async L => { const D = (L || []).filter(x => x.a <= n && x.a > n - 10 && x.a > (LS('oreumak-nf') || 0)); if (!D.length) return; LS('oreumak-nf', Math.max(...D.map(x => x.a))); if (ses && !document.hidden) return; const g = await navigator.serviceWorker.ready; for (const x of D) g.showNotification(x.t, { body: x.b, tag: x.k, icon: 'icon-512.png', lang: 'ko', data: { u: x.u } }); });
};
const ntDraw = (m, a) => { if (ses) return; ntM = m; const y = scrollY; render(); scrollTo(0, y); ntM = ''; a && app.querySelector(`[data-a=${a}]`)?.focus({ preventScroll: true }); };
const NTACT = {
  async nton(v, b) { if (devOn) return;
    let m = ''; const R0 = rdR(), say = x => { const e = b.closest('.mock,.gap')?.querySelector('.nts'); if (e) e.textContent = x; };
    try {
      say('휴대폰이나 브라우저가 물어보면 ‘허용’을 누르세요.'); const q = await Notification.requestPermission(); if (q !== 'granted') return ntDraw(q === 'denied' ? '이 기기에서 알림이 막혀 있어요. 휴대폰이나 브라우저 설정에서 IEN Mate의 알림을 허용한 다음 다시 눌러 주세요.' : '알림을 허용해야 받을 수 있어요. 다시 눌러 주세요.', 'nton');
      b.disabled = true; say('알림을 켜는 중이에요.'); await navigator.serviceWorker.register('sw.js'); const g = await navigator.serviceWorker.ready;
      if (PU) await ntSub();
      else LS('oreumak-nt', { on: 1 });
      S.rd = { ...S.rd, r: R0, v: 1 }; save(); // 켤 때 보이던 요일 그대로 받는다
      if (v === 'words') { S.vr = { ...S.vr, p: 1 }; save(); }
      for (let i = 0; ntB && i < 80; i++) await new Promise(f => setTimeout(f, 200)); await ntSync(); if (PU && !ntL().sig) throw new Error('sync');
    } catch (e) { LS('oreumak-nt', { on: 0 }); m = '알림을 켜지 못했어요. 인터넷 연결을 확인하고 다시 눌러 주세요.'; }
    ntDraw(m, m ? 'nton' : 'nttest');
  },
  async ntoff() { if (devOn) return; await ntStop(); ntSoon(); ntDraw('이 기기의 알림을 껐어요.', 'nton'); },
  async nttest(v, b) { if (devOn) return;
    b.disabled = true; let m = '보냈어요. 곧 알림이 떠요. 1분이 지나도 안 오면 휴대폰의 방해 금지와 알림 설정을 확인하세요.';
    try { if (!PU) (await navigator.serviceWorker.ready).showNotification('IEN Mate', { body: '알림이 잘 와요. 정한 시각에 이렇게 알려 줄게요.', tag: 'test', icon: 'icon-512.png', lang: 'ko' }); else { await inPut('ntt', Date.now()); const r = await ntPost('/test', { ep: ntL().ep }); if (r.status === 429) m = '방금 보냈어요. 1분 뒤에 다시 눌러 주세요.'; else if (!r.ok) { m = '보내지 못했어요. 알림을 껐다가 다시 켜 보세요.'; if (r.status === 404 || r.status === 410) { await ntSub(r.status === 410); await ntSync(); m = '끊어진 알림 연결을 새로 만들었어요. 한 번 더 눌러 보세요.'; } } } } catch (e) { m = '보내지 못했어요. 인터넷 연결을 확인하세요.'; }
    ntDraw(m, 'nttest');
  },
  awt() { S.aw = S.aw === 0 ? 1 : 0; save(); ntDraw('', 'awt'); },
  vrset() { if (view !== 'settings') go('settings'); document.getElementById('vrb')?.scrollIntoView(); }, // IEN_SAFE45_V1: 설정 칸이 어느 화면에도 없어서 눌러도 바꿀 수 없었다
  ntw(v) { S.vr = { ...S.vr, p: +v }; save(); ntDraw('', 'ntw'); }
};
/* ---------- 강제 모드에서 나갔을 때 부르기 ----------
   잠근 동안 앱을 떠나면 lkSeen의 규칙(10초까지 봐줌, 3분에서 10분, 다 합쳐 30분, 3시간이 넘으면 포기)에 맞춰 부를 말과 때를 정한다. 말은 이 기기(aw)에 적고, 서버에는 때만 보낸다. 돌아오면 지운다. S.aw가 0이면 끔 */
const awOn = () => ntOn() && PU && S.aw !== 0;
const AWT = { // m 남은 분, a 그때까지 늘어난 분, s 과목
  go: [['어디 가요?', '10초 안에 돌아오면 시간이 안 늘어나요.'], ['잠깐만요!', '10초 안에 돌아오면 없던 일로 해 줄게요.'], ['실수로 눌렀죠?', '10초 안에 돌아오면 괜찮아요.'], ['아직 잠금 중이에요', '10초가 지나면 공부 시간이 {a}분 늘어나요.'], ['{m}분만 더 하면 되는데요?', '10초 안에 돌아오면 그대로예요.'], ['{s}, 하다 말았어요', '10초 안에 돌아오면 봐줄게요.']],
  up: [['공부 시간이 {a}분 늘었어요', '지금 돌아오면 여기서 멈춰요.'], ['방금 그거, {a}분짜리였어요', '오래 볼수록 비싸져요. 지금이 제일 싸요.'], ['+{a}분', '더 늘기 전에 돌아오세요.'], ['{s}{j} 기다리고 있어요', '{a}분 늘었어요. 아직 늦지 않았어요.'], ['지금 이거 볼 시간이 아닌데요', '공부 시간이 {a}분 늘었어요.']],
  last: [['30초 뒤부터 더 늘어나요', '지금 돌아오면 {a}분에서 멈춰요.'], ['{a}분으로 막을 마지막 기회예요', '조금 뒤부터는 1분마다 1분씩 늘어나요.'], ['슬슬 돌아올 때예요', '30초만 더 있으면 {a}분보다 더 늘어나요.']],
  more: [['벌써 {a}분 늘었어요', '1분 지날 때마다 1분씩 늘고 있어요.'], ['지금도 늘고 있어요', '{a}분째예요. 돌아오면 바로 멈춰요.'], ['쉬고 싶으면 이렇게 해요', '25분을 채우면 5분 쉴 수 있어요. 그때 편하게 보세요. 지금은 {a}분 늘었어요.']],
  max: [['{a}분 늘었어요', '이번에는 여기까지만 늘어요. 지금부터 다시 하면 돼요.'], ['딱 한 문제만 풀까요?', '시작하면 생각보다 금방이에요. 지금까지 {a}분 늘었어요.'], ['돌아오기 좋은 때예요', '{a}분에서 멈췄어요. 이제 줄어들 일만 남았어요.']],
  long: [['잠금은 아직 그대로예요', '{m}분 남았어요. 첫 문제만 열어 봐요.'], ['{s}, 아직 그 자리에 있어요', '{m}분만 채우면 풀려요.'], ['오늘 하기로 한 거잖아요', '{m}분 남았어요. 짧게 5분부터 해도 돼요.']],
  end: [['10분 뒤에 잠금이 끝나요', '안 돌아오면 ‘중간에 포기’로 남아요. 급한 일이면 괜찮아요.']],
  cap: [['시간이 멈춰 있어요', '더 늘지는 않아요. 그래도 {m}분은 그대로 남아 있어요.'], ['여기 말고 저기요', '{m}분 남았어요. 돌아오면 다시 줄어들어요.'], ['이미 30분을 다 채워서 늘었어요', '이제 할 일은 하나예요. {m}분만 해요.']],
  soon: [['쉬는 시간이 1분 남았어요', '슬슬 돌아올 준비를 해요.'], ['곧 다시 시작이에요', '1분 뒤에 쉬는 시간이 끝나요.']],
  alw: [['허용 시간이 30초 남았어요', '찾던 것만 보고 돌아오세요.'], ['다 찾았나요?', '30초 뒤에 허용 시간이 끝나요.']],
  ale: [['허용 시간이 끝났어요', '10초 안에 돌아오면 시간이 안 늘어나요.'], ['이제 돌아올 시간이에요', '허용 시간이 끝났어요. 10초까지는 봐줄게요.']],
  brk: [['쉬는 시간이 끝났어요', '1분 안에 돌아오면 시간이 안 늘어나요.'], ['다시 시작할 시간이에요', '1분 안에 돌아오세요. 늦으면 나간 것으로 세요.']]
};
const awSay = (k, o) => { const N = LS('oreumak-aw') || {}, L = AWT[k], i = N[k] === undefined ? Math.floor(Math.random() * L.length) : (N[k] + 1) % L.length; N[k] = i; LS('oreumak-aw', N); const f = x => nJ(x.replace(/\{(\w)\}/g, (_, c) => c === 'j' ? (o.s.charCodeAt(o.s.length - 1) - 44032) % 28 ? '이' : '가' : o[c])); return { t: f(L[i][0]), b: f(L[i][1]) }; };
function awList(T) { // 떠난 때 T부터 부를 때와 말
  const L = S.lk, R = [], left = 30 - L.x, u = ses && ses.u && BY[ses.u] || null, s = u ? SUBJECTS[u.s].ko.replace(/\(.*/, '') : view === 'lkpaper' ? SUBJECTS[L.p].ko.replace(/\(.*/, '') : '공부', m0 = Math.max(1, Math.ceil(lkRest() / 60));
  const add = d => Math.min(left, Math.max(3, Math.min(10, Math.round(d / 60)))), put = (at, k, a = 0) => R.push({ a: at, ...awSay(k, { m: m0 + (k === 'go' ? 0 : a), a, s }) }); let b = T;
  if (L.bu > T) { if (L.bu - T > 9e4) put(L.bu - 6e4, 'soon'); put(L.bu, 'brk'); b = L.bu + 5e4; } else if (L.al > T) { if (L.al - T > 4e4) put(L.al - 3e4, 'alw'); put(L.al, 'ale'); b = L.al; } else if (left > 0) put(T + 2500, 'go', add(11)); else put(T + 15e3, 'cap');
  const at = d => b + d * 1000;
  if (left > 0) { put(at(40), 'up', add(40)); if (left > 3) put(at(180), 'last', add(180)); if (left > 6) { put(at(360), 'more', add(360)); put(at(600), 'max', add(600)); } else put(at(360), 'max', add(360)); } else put(at(300), 'cap');
  put(at(1800), 'long', add(1800)); put(at(5400), 'long', add(5400)); put(at(10200), 'end', add(10200));
  const M = new Date(T); M.setHours(24, 0, 0, 0); return R.filter(x => x.a < Math.max(+M, T + 6e5) - 1); // 자정이 지나면 잠금이 끝난다
}
const awPost = (p, o) => { if (devOn) return; const b = JSON.stringify({ ep: ntL().ep, k: Date.now(), ...o }); try { if (navigator.sendBeacon(PU + p, b)) return; } catch (e) {} fetch(PU + p, { method: 'POST', body: b, keepalive: true }).catch(() => {}); };
/* 나갈 때는 서버에 신호만 보낸다. 아이폰은 나가자마자 앱을 멈춰서 그때 적으면 늦으므로, 부를 말은 잠근 동안 미리 적어 둔다(arm: 떠난 때부터 몇 밀리초 뒤에 할 말. 쉬는 시간이나 허용 시간에는 정해진 때).
   awD: 나가 있는 동안 알림이 왜 안 왔는지 돌아왔을 때 보여 줄 말 */
let awK = '', awAt = 0, awD = '';
const awKey = () => { const L = S.lk; return [L.id, L.x, L.bu, L.al, view, ses && ses.u].join(); };
const awArm = () => { if (qt) return; if (!lkMine() || !awOn() || !ntL().ep) return awOff(); const T = Date.now(), L = S.lk, abs = L.bu > T || L.al > T ? 1 : 0; awK = awKey(); awAt = T; L.ep = ntL().ep; return inPut('arm', { id: T, abs, l: awList(T).map(x => ({ d: abs ? x.a : x.a - T, t: x.t, b: x.b })) }); };
const awOff = () => { if (qt) return; if (!awK) return; awK = ''; return inPut('arm', null); };
const awTick = () => { if (PU && (S.lk ? awKey() !== awK || Date.now() - awAt > 3e4 : awK)) S.lk ? awArm() : awOff(); };
const awGo = () => { if (qt) return; if (!lkMine() || !awOn() || !ntL().ep) return; const T = Date.now(), t = awList(T).map(x => x.a), o = { ep: ntL().ep, k: T, t }; awD = ''; LS('oreumak-out', T); awPost('/away', { k: T, t }); try { fetch(PU + '/away', { method: 'POST', body: JSON.stringify(o), keepalive: true }).catch(() => {}); } catch (e) {} if (awKey() !== awK) awArm(); };
async function awBack() { if (devOn) return;
  const T = LS('oreumak-out'); if (!T) return; try { localStorage.removeItem('oreumak-out'); } catch (e) {} if (!PU || !ntL().ep) return; const now = Date.now(); awK = ''; inPut('bk', now);
  navigator.serviceWorker.ready.then(g => g.getNotifications({ tag: 'lock' })).then(L => L.forEach(x => x.close())).catch(() => {});
  let r = null; try { r = await (await fetch(PU + '/back', { method: 'POST', body: JSON.stringify({ ep: ntL().ep, k: now }) })).json(); } catch (e) {}
  if (!r || r.got === undefined || now - T < 9000 || now - T > 36e5) return; const v = await inGet('awv'), seen = v > T, s = r.s || [], ok = s.filter(x => x >= 200 && x < 300).length, bad = s.find(x => !(x >= 200 && x < 300)), n = LS('oreumak-awn') || 0;
  const gone4 = bad === 404 || bad === 410; if (gone4) try { await ntSub(1); await ntSync(); awK = ''; } catch (e) { LS('oreumak-nt', { on: 0 }); } else if (!r.known) { LS('oreumak-nt', { ...ntL(), sig: '' }); ntSync(); }
  awD = gone4 ? (ntL().on ? '휴대폰의 알림 연결이 끊어져 있어서 방금 새로 만들었어요. 한 번 더 나가 보면 알림이 와요.' : '휴대폰의 알림 연결이 끊어졌어요. 알림을 다시 켜 주세요.') : !r.known ? '이 기기가 알림 서버에 없어서 방금 다시 등록했어요. 한 번 더 나가 보면 알림이 와요.' : !r.got ? '나갔다는 신호가 서버에 닿지 않아서 알림을 못 보냈어요. 인터넷 연결을 확인하세요.' : ok ? (!seen ? `알림을 ${ok}번 보냈는데 휴대폰이 띄우지 않았어요. 휴대폰 설정에서 IEN Mate의 알림이 허용돼 있는지 확인하세요.` : n < 3 ? `나가 있는 동안 알림을 ${ok}번 보냈어요. 못 봤다면 집중 모드나 방해 금지가 켜져 있는지 확인하세요.` : '') : bad !== undefined ? `알림을 보내지 못했어요. (코드 ${bad}) 이 화면을 캡처해 두세요.` : '서버가 알림을 아직 못 보냈어요. 한 번 더 해 보세요.';
  if (ok && seen) LS('oreumak-awn', n + 1); const e = document.getElementById('awd'); if (e) e.textContent = awD;
}
const awRow = () => qt || !(PU && (ntCan || ntAdd)) ? '' : ntAdd ? '<p class="sm">홈 화면에 추가한 앱으로 열면, 다른 앱으로 나갔을 때 알림으로 불러 줘요.</p>' : `<div class="row" style="justify-content:space-between;flex-wrap:nowrap"><b>나가면 알림으로 부르기</b>${ntOn() ? `<button type="button" class="b s sw" style="flex:none" data-a="awt" aria-pressed="${S.aw !== 0}" aria-label="나가면 알림으로 부르기">${S.aw !== 0 ? '켜짐' : '꺼짐'}</button>` : '<button type="button" class="b s" style="flex:none" data-a="nton" data-v="lock">알림 켜기</button>'}</div><p class="sm nts" role="status">${ntM || '다른 앱으로 나가면 바로 부르고, 시간이 얼마나 늘었는지 알려 줘요.'}</p>`;
// 알림 칸. k 어디에 넣는지. 알림을 못 보내는 화면이면 어디에서 열어야 하는지 알려 준다
const ntNo = () => !WEB ? '알림은 앱의 웹 주소에서 받을 수 있어요. <a href="https://alexhongdev.github.io/ien-mate/" target="_blank" rel="noopener">alexhongdev.github.io/ien-mate</a>에서 여세요.' : INAPP ? '지금은 다른 앱 안에서 열려서 알림을 받을 수 없어요. 사파리나 크롬에서 여세요.' : IOS ? '이 기기에서는 알림을 받을 수 없어요. 설정에서 iOS를 최신으로 업데이트한 다음 다시 여세요.' : '이 브라우저에서는 알림을 받을 수 없어요. 크롬에서 여세요.';
const ntBox = k => {
  if (ADV) return '<p class="sm">알림은 일반 모드에서 정해요. 여기서는 바뀌지 않아요.</p>';
  if (devOn) return '<p class="sm">DEV 모드에서는 기기 알림을 변경하지 않아요.</p>';
  const say = ntM ? `<p class="sm nts" role="status">${ntM}</p>` : '<p class="sm nts" role="status"></p>';
  if (ntAdd) return `<p><b>아이폰과 아이패드에서는 홈 화면에 추가해야 알림을 받을 수 있어요.</b> 사파리의 공유 버튼에서 ‘홈 화면에 추가’를 고르고, 그 아이콘으로 열어서 알림을 켜세요.</p>${ntMate()}`;
  if (!ntCan) return `<p class="sm">${ntNo()}</p>`;
  const on = ntOn(), W = k === 'words' && on && vrO().p === 0;
  return `<div class="row">${!on ? `<button type="button" class="b p" data-a="nton" data-v="${k}">알림 켜기</button>` : W ? '<button type="button" class="b p" data-a="ntw" data-v="1">단어 알림 켜기</button>' : `<b>${PU ? '알림이 켜져 있어요. 앱을 닫아도 와요.' : '알림이 켜져 있어요. 이 창을 열어 두면 와요.'}</b>`}</div>${on && k === 'study' ? '<div class="row"><button type="button" class="b s" data-a="nttest">시험 알림 보내기</button><button type="button" class="b s" data-a="ntoff">알림 끄기</button></div>' : on && k === 'words' && !W ? '<div class="row"><button type="button" class="b s" data-a="ntw" data-v="0">단어 알림 끄기</button></div>' : ''}${say}${/study|words/.test(k) ? ntMate() : ''}`;
};
/* ---------- 이 문제 이상해요 ----------
   보이는 문제 글과 까닭을 복사하고 제작자의 구글 폼을 연다. 폼의 '내용' 칸에 붙여 넣어 제출한다 */
const RPW = ['정답이 틀린 것 같아요', '해설이 이해가 안 되거나 틀렸어요', '문제가 말이 안 되거나 답이 여러 개예요', '글자, 식, 그림이 깨져 보여요', '배운 범위가 아니에요', '다른 문제예요'];
const rpT = r => /^(ls|cd|rc)/.test(r) ? '이 설명 이상해요' : '이 문제 이상해요', rpB = r => `<div class="rpb"><button class="b s" data-a="rp" data-v="${esc(r)}">${rpT(r)}</button></div>`;
const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSdzmGWp6oPtYl3FHkjwQIO2HagcDUtghIUiRJ2IpdCWq4xDmQ/viewform'; // 제작자의 구글 폼. index.html 맨 아래 단추와 같은 주소
const rpU = k => { const u = BY[(String(k).split('|')[1] || '').replace(/^v:/, '').split(/[:~]/)[0]]; return u ? `${SUBJECTS[u.s].ko} · ${u.t}` : ''; };
const rpTx = o => [`[IEN Mate 문제 신고]`, rpU(o.k) && `단원: ${rpU(o.k)}`, `번호: ${o.k}`, `까닭: ${o.why}`, o.memo && `내용: ${o.memo}`, o.got && `고른 답: ${o.got}`, `문제: ${String(o.q || '').slice(0, 500)}`].filter(Boolean).join('\n');
const cpy = async (x, el) => { try { await navigator.clipboard.writeText(x); return 1; } catch (e) {} try { el.focus(); el.select(); return document.execCommand('copy') ? 1 : 0; } catch (e) { return 0; } };
function rpOpen(r, el) {
  if (document.getElementById('rpp')) return; const box = el.closest('.mxq,.ex,.study') || app, cl = box.cloneNode(true); cl.querySelectorAll('.rpb,.row,textarea,select,[data-why],svg').forEach(e => e.remove()); cl.querySelectorAll('.opt button').forEach(e => e.prepend(' [보기] ')); const q = cl.textContent.replace(/\s+/g, ' ').trim().slice(0, 1500), d = ses && ses.done, pg = ses ? ses.k : view; let w = -1;
  document.body.insertAdjacentHTML('beforeend', `<div id="rpp" class="lvp" role="dialog" aria-modal="true" aria-labelledby="rph"><div><h2 id="rph">무엇이 이상한가요?</h2><div class="gap" style="gap:8px" role="group" aria-label="까닭">${RPW.map((t, i) => `<button type="button" class="ckb" data-rw="${i}" aria-pressed="false">${t}</button>`).join('')}</div><label class="f">자세히 적기 (안 써도 돼요)<textarea id="rpm" rows="3" maxlength="600"></textarea></label><p class="sm mu">아래 단추를 누르면 문제 글과 적은 내용이 복사되고 구글 폼이 열려요. 폼의 <b>‘내용’ 칸에 붙여 넣고</b> 제출해 주세요.</p><p class="sm" id="rps" role="status"></p><div class="row"><a class="b p" id="rpy" href="${FORM}" target="_blank" rel="noopener">복사하고 구글 폼 열기</a><button class="b" id="rpn">닫기</button></div></div></div>`);
  app.inert = true; const e = document.getElementById('rpp'), $ = i => document.getElementById(i), end = () => { e.remove(); app.inert = !!document.getElementById('lkp'); if (el.isConnected) el.focus({ preventScroll: true }); };
  e.onclick = b => { const t = b.target.closest('[data-rw]'); if (!t) return; w = +t.dataset.rw; e.querySelectorAll('[data-rw]').forEach(x => x.setAttribute('aria-pressed', x === t)); $('rps').textContent = ''; };
  e.onkeydown = k => { if (k.key === 'Escape') { k.preventDefault(); end(); } }; $('rpn').onclick = end; e.querySelector('[data-rw]').focus({ preventScroll: true });
  $('rpy').onclick = k => { // 새 탭이 열리기 전에 바로 복사해야 한다. 링크는 다 눌린 뒤에 화면을 바꾼다
    if (w < 0) { k.preventDefault(); $('rps').textContent = '무엇이 이상한지 먼저 골라 주세요.'; return; }
    const x = rpTx({ k: r, why: RPW[w], memo: $('rpm').value.trim(), q, got: d && d.got != null ? String(d.got) : '' }), t = document.createElement('textarea'); t.value = x; t.readOnly = true; t.style.cssText = 'position:fixed;top:0;opacity:0'; e.append(t); const c = cpy(x, t); // cpy가 끝날 때까지 t를 남겨 둔다
    setTimeout(async () => {
      const ok = await c; t.remove(); if (!e.isConnected) return;
      e.firstElementChild.innerHTML = `<h2>구글 폼에 붙여 넣어 주세요</h2><p role="status" id="rps">${ok ? '문제 내용을 복사했어요. 폼의 ‘내용’ 칸에 붙여 넣고 제출하면 끝이에요.' : '저절로 복사하지 못했어요. 아래 글을 길게 눌러 복사한 다음 폼의 ‘내용’ 칸에 붙여 넣어 주세요.'}</p><textarea id="rpc" rows="6" readonly aria-label="붙여 넣을 글"></textarea><div class="row"><button class="b" id="rpx">다시 복사하기</button><a class="b" href="${FORM}" target="_blank" rel="noopener">구글 폼 다시 열기</a><button class="b" id="rpn">닫기</button></div>`;
      const T = $('rpc'); T.value = x; $('rpn').onclick = end; $('rpx').onclick = async () => { $('rps').textContent = await cpy(x, T) ? '복사했어요. 폼의 ‘내용’ 칸에 붙여 넣어 주세요.' : '글을 길게 눌러 복사하세요.'; };
    });
  };
}
MACT.rp = (v, b) => rpOpen(v, b);
/* ---------- 단원 한 장과 기출 점검 ----------
   앱에서 예습, 개념, 문제, 복습을 하고 마지막 점검은 Past Papers 점수로 한다.
   점검 결과는 S.pp에서 그 단원의 최근 점수를 6점 넘게 모아 목표 등급의 기준과 비교한다. k: 'u'는 단원 하나만 점검한 기록 */
const TG = { U: 35, E: 35, D: 40, C: 50, B: 60, A: 70, 'A*': 80 }, CKM = 6, goalP = s => TG[S.cfg.tar[s]] || 60;
function upk(u) {
  let g = 0, m = 0, d = ''; const L = S.pp.map((p, i) => [p, i]).sort((a, b) => b[0].d.localeCompare(a[0].d) || b[1] - a[1]);
  for (const [p] of L) { if (m >= CKM) break; const q = p.qs.filter(q => q.u === u && full(q)); if (q.length) { d = d || p.d; for (const x of q) { g += x.g; m += x.m; } } }
  const pc = m ? Math.round(g / m * 100) : 0; return { g, m, pc, d, st: !m ? 'none' : m < CKM ? 'few' : g / m * 100 >= goalP(BY[u].s) ? 'ok' : 'no' };
}
const STP = ['예습', '개념', '문제', '복습', '기출 점검'];
function uSteps(u) { // 끝낸 단계. 기초 단원은 기출에 따로 안 나와서 네 단계
  const o = S.units[u.id] || {}, a = [S.cl.some(x => x.u === u.id && x.pre) || !!(o.n || o.ez || o.ok), !!(o.n || o.ez || o.ok), !!o.ok, !!(o.ok && (o.rs || 0) >= 2)];
  return u.sem ? a.concat(upk(u.id).st === 'ok') : a;
}
// 다음 할 단계. 문제를 통과했으면 복습을 기다리지 않고 기출로 점검해도 된다
const stepN = u => { const a = uSteps(u), c = u.sem ? upk(u.id).st : 'ok', o = S.units[u.id]; if (!a[2]) return a.indexOf(false); if (c === 'no') return 1; if (o.rd && o.rd <= day()) return 3; if (c !== 'ok') return 4; return a[3] ? -1 : 3; };
const strip = u => { const a = uSteps(u), n = stepN(u); return `<span class="st5" role="img" aria-label="${a.map((x, i) => STP[i] + (x ? ' 끝냄' : ' 아직')).join(', ')}">${a.map(x => `<i class="${x ? 'on' : ''}"></i>`).join('')}</span> <span class="sm">${n < 0 ? (u.sem ? '<b>기출로 확인했어요</b>' : '다 했어요') : '다음: ' + (upk(u.id).st === 'no' && n === 1 ? '개념 다시' : STP[n])}</span>`; };
let hb = '', hbs = '';
function hubView() {
  const u = BY[hb]; if (!u || !ACTU.has(hb)) return V.units();
  const o = S.units[u.id] || {}, a = uSteps(u), n = stepN(u), c = u.sem ? upk(u.id) : null, G = goalP(u.s), H = hOrd(HQK().filter(id => HQ[id].p.some(p => p.u === u.id))), bt = (i, x, v, t) => `<button class="b ${i === n ? 'p' : 's'}" data-a="${x}" data-v="${v}">${t}</button>`;
  const st = (i, t, x) => `<li class="${a[i] ? 'ok' : ''}${i === n ? ' now' : ''}"><span class="n" aria-hidden="true">${a[i] ? '✓' : i + 1}</span><div class="gap" style="gap:8px"><h2 style="font-size:20px">${STP[i]}${a[i] ? ' <span class="vh0">끝냄</span>' : ''}</h2><p class="mu">${t}</p>${x}</div></li>`;
  const res = !c ? '' : c.st === 'none' ? '' : `<div class="ans ${c.st === 'ok' ? 'r' : c.st === 'no' ? 'x' : ''}"${c.st === 'few' ? ' style="background:var(--tint)"' : ''}><p><b>${c.g} / ${c.m}점, ${c.pc}%.</b> ${c.st === 'ok' ? `목표 ${esc(S.cfg.tar[u.s])}의 기준(${G}%)을 넘었어요. 이 단원은 기출로 확인했어요.` : c.st === 'no' ? `목표 ${esc(S.cfg.tar[u.s])}의 기준(${G}%)보다 낮아요. 개념을 다시 보고, 일주일 뒤 다른 문제로 다시 점검하세요.` : `아직 ${CKM - c.m}점어치를 더 풀어야 판단할 수 있어요.`}</p></div>`;
  return `<section class="w gap ${u.s}" style="gap:26px">${backB()}<div><p class="nm">${SUBJECTS[u.s].ko} · ${semN(u.s, u.sem)}</p><h1>${u.t}</h1><p class="mu" lang="en">${u.en}</p>${okd(u) ? '' : `<div style="margin-top:12px">${knB(u)}<p class="sm mu" style="margin-top:6px">새 문제 ${KNN}개 중 ${KNP}개를 맞히면 이 단원은 넘어가요.</p></div>`}</div>
  <ol class="hub">${st(0, '수업 전에 단어와 첫 부분만 훑어봐요. 약 10분.', `<div>${bt(0, 'pnow', u.id, '예습하기')}</div>`)}
  ${st(1, '설명을 한 부분씩 읽고 예제를 따라 풀어요.', `<div>${bt(1, 'hlearn', u.id, a[1] ? '개념 다시 보기' : '개념 배우기')}</div>`)}
  ${st(2, `확인 문제 5개 중 4개를 맞히면 통과예요.${o.n ? ` 지금까지 최고 ${Math.round(o.best * 100)}%.` : ''}${H.length ? ' 그다음 시험형 문제를 손으로 풀어요.' : ''}`, `<div>${bt(2, 'hquiz', u.id, o.ok ? '확인 문제 더 풀기' : '확인 문제 풀기')}</div>${H.map(id => { const h = S.hq[id], M = hsum(HQ[id]); return `<div class="row" style="justify-content:space-between;border-top:1px solid var(--line);padding-top:8px"><span class="sm">시험형: ${HQ[id].t} · ${h ? `지난번 ${h.h[h.h.length - 1][1]}/${M}점` : `${M}점`}</span><button class="b s" data-a="hopen" data-v="${id}">손으로 풀기</button></div>`; }).join('')}`)}
  ${st(3, o.ok ? `안 보고 떠올려요. 다음 복습은 <b>${whenT(o.rd || day())}</b>, 기억 단계 ${(o.rs || 0) + 1} / 6.` : '문제를 통과하면 1일, 3일, 7일, 14일 간격으로 다시 나와요.', o.ok ? `<div>${bt(3, 'hrecall', u.id, '지금 떠올리기')}</div>` : '')}
  ${c ? st(4, `센터에서 받은 Past Papers에서 <b>이 단원 문제만</b> 골라 풀고, 채점 기준(mark scheme)으로 채점해요. 받은 점수를 넣으면 진짜로 아는지 알려 줘요.`, `${res}<form id="ckf" class="gap" style="gap:10px"><div class="row" style="align-items:end;gap:10px"><label class="f sm">받은 점수<input id="cg" type="number" inputmode="decimal" min="0" max="200" step="any" required style="width:6.5em"></label><label class="f sm">배점 합계<input id="cm" type="number" inputmode="decimal" min="0.5" max="200" step="any" required style="width:6.5em"></label><label class="f sm" style="flex:1 1 150px">시험지 이름 (안 써도 돼요)<input id="cn" maxlength="60" placeholder="예: 2024 Paper 1, 3번"></label></div><div><button class="b ${n === 4 ? 'p' : 's'}">점검 결과 넣기</button></div><p class="sm" id="cks" role="status">${hbs}</p></form>`) : ''}</ol></section>`;
}
function ckSave() {
  const u = BY[hb], g = +document.getElementById('cg').value, m = +document.getElementById('cm').value, nm = document.getElementById('cn').value.trim();
  if (!(m > 0) || !(g >= 0) || g > m) { document.getElementById('cks').textContent = '받은 점수가 배점보다 클 수 없어요. 숫자를 확인해 주세요.'; return; }
  S.pp = S.pp.concat({ id: 'p' + Date.now().toString(36), s: u.s, k: 'u', n: nm || u.t + ' 점검', d: day(), done: day(), qs: [{ n: '1', m, g, u: u.id, c: '', ...(g < m ? { r: day(7) } : {}) }] }).slice(-200);
  const c = upk(u.id), it = S.plan.items; hbs = '점검 결과를 넣었어요. 잘못 넣었으면 기출 탭의 ‘푼 시험지’에서 고치거나 지울 수 있어요.';
  if (c.st === 'no') { if (okd(u)) { S.units[u.id].rd = day(); S.units[u.id].rs = 0; } if (!it.some(i => i.u === u.id && !i.done)) it.push({ k: 'learn', s: u.s, u: u.id }); hbs = '점검 결과를 넣었어요. 이 단원을 오늘 계획에 넣었고, 잃은 문제는 일주일 뒤에 다시 풀어요.'; }
  save(); const y = scrollY; render(); scrollTo(0, y); document.getElementById('cks')?.scrollIntoView({ block: 'center' });
}
// 과목별 점검표: 확인한 단원, 점검할 단원, 다시 볼 단원
const ckOf = s => { const A = UNITS.filter(u => u.s === s && u.sem), o = { all: A.length, ok: [], no: [], wait: [] }; for (const u of A) { const c = upk(u.id).st; if (c === 'ok') o.ok.push(u); else if (c === 'no') o.no.push(u); else if (okd(u)) o.wait.push(u); } return o; };
const ckTab = () => `<div class="gap" id="ckt"><div><h2>기출 점검표</h2><p class="mu">앱에서 통과한 단원을 Past Papers로 확인해요. 목표 등급의 기준을 넘어야 확인된 것으로 세요.</p></div>${SK.map(s => { const c = ckOf(s), L = (h, a) => a.length ? `<div class="gap" style="gap:6px"><p class="sm">${h} ${a.length}개</p><div class="row" style="gap:8px">${a.map(u => `<button class="b s" data-a="hub" data-v="${u.id}">${u.t}</button>`).join('')}</div></div>` : ''; return `<div class="ex gap ${s}" style="gap:12px"><div class="tr" style="grid-template-columns:minmax(4em,auto) minmax(0,1fr) auto"><b class="nm">${nmW(s)}</b><span class="tk"><i style="width:${c.ok.length / c.all * 100}%"></i></span><span class="sm">${c.ok.length} / ${c.all} 확인 · 기준 ${goalP(s)}%</span></div>${L('점검할 단원', c.wait)}${L('기준에 못 미친 단원', c.no)}${c.wait.length || c.no.length ? '' : `<p class="sm mu">${c.ok.length ? '통과한 단원은 모두 확인했어요.' : '아직 점검할 단원이 없어요. 앱에서 단원을 통과하면 여기에 떠요.'}</p>`}</div>`; }).join('')}${SK.some(s => ckOf(s).wait.length + ckOf(s).no.length) ? '<div class="row"><button class="b" data-a="ckcopy">센터에 가져갈 목록 복사</button><span class="sm" id="ckm" role="status"></span></div>' : ''}</div>`;
// 오늘 탭: 점검 안 한 단원이 세 개 넘게 쌓이면 알려 준다. 일주일 안에 점검한 과목은 뺀다
const ckNow = () => { const L = SK.map(s => [s, ckOf(s).wait.length]).filter(([s, n]) => n >= 3 && !S.pp.some(p => p.s === s && ppSum(p)[1] && p.d > day(-7))); return L.length ? `<div class="mock row" id="ckn" style="justify-content:space-between;max-width:none"><div style="flex:1 1 260px"><h2 style="font-size:21px">기출로 점검할 때예요</h2><p>${L.map(([s, n]) => `<span class="${s}"><b class="nm">${nmW(s)}</b></span> ${n}단원`).join(', ')}을 통과했지만 아직 Past Papers로 확인하지 않았어요.</p></div><button class="b" data-a="cktab">점검표 보기</button></div>` : ''; };
const UACT = {
  hub(v) { hb = v; hbs = ''; go('hub'); }, hlearn(v) { ACT.unit(v); if (ses) ses.hub = 1; }, hquiz(v) { ACT.unit(v); if (ses) { ses.hub = 1; ACT.quiz(); } }, hrecall(v) { startReview(v); if (ses) ses.hub = 1; },
  cktab() { pv = { id: '', del: 0, said: '' }; go('paper'); document.getElementById('ckt')?.scrollIntoView({ block: 'start' }); },
  async ckcopy() {
    const t = 'Past Papers에서 찾을 단원\n' + SK.map(s => { const c = ckOf(s), L = c.no.concat(c.wait); return L.length ? `\n[${SUBJECTS[s].en}]\n` + L.map(u => `- ${u.en} (${u.t})`).join('\n') : ''; }).filter(Boolean).join('\n') + '\n\n채점 기준(mark scheme)도 함께 받기'; let ok = 1;
    try { await navigator.clipboard.writeText(t); } catch (e) { ok = 0; const x = document.createElement('textarea'); x.value = t; document.body.append(x); x.select(); try { ok = document.execCommand('copy') ? 1 : 0; } catch (e) {} x.remove(); }
    const m = document.getElementById('ckm'); if (m) m.textContent = ok ? '복사했어요. 메모에 붙여 넣으세요.' : '복사하지 못했어요. 위의 단원 이름을 적어 가세요.';
  }
};
/* ---------- 강제 모드 ----------
   S.st: on 켠 날, off 꺼지는 날, c 지금 약속 {t 시각, n 최소 칸, r 쉬는 요일들}, p 내일부터 바뀔 약속 {…, from},
   k[날] 끝낸 칸, h[날] y 지킴 n 못 지킴 r 쉬는 날, e 어디까지 따졌나, w[날] 못 지킨 이유, by[] 잠금을 푼 날, sent 보고를 보낸 주.
   켜는 것은 바로, 끄거나 바꾸는 것은 다음 날부터 */
const WD = '일월화수목금토', FC = () => ({ t: '20:00', n: 1, r: [0] }), rsOf = c => Array.isArray(c.r) ? c.r : c.r >= 0 ? [c.r] : [], isRest = (d, c) => rsOf(c).includes(wdOf(d)), WDO = [1, 2, 3, 4, 5, 6, 0]; // r: 쉬는 요일들. 예전 기록은 숫자 하나(-1은 없음)
const addD = (d, n) => { const x = new Date(d + 'T00:00'); x.setDate(x.getDate() + n); return dstr(x); }, wdOf = d => new Date(d + 'T00:00').getDay();
const monOf = d => addD(d, -((wdOf(d) + 6) % 7)); // 그 주의 월요일
const fmOn = () => !!(S.st && S.st.on);
function fmSync() { // 날이 바뀌면 지난날을 하나씩 따지고, 예약한 변경과 끄기를 적용한다
  const f = S.st; if (!f || !f.on) return; const T = day(); let d = f.e || f.on, ch = 0;
  while (d <= T) {
    if (f.off && f.off <= d) { f.on = ''; f.off = ''; f.p = null; ch = 1; break; }
    if (f.p && f.p.from <= d) { f.c = { t: f.p.t, n: f.p.n, r: f.p.r }; f.p = null; ch = 1; }
    if (d === T) break;
    f.h[d] = isRest(d, f.c) ? 'r' : (f.k[d] || 0) >= f.c.n ? 'y' : 'n'; (f.q = f.q || {})[d] = f.c.n; d = addD(d, 1); ch = 1;
  }
  if (f.on && f.e !== d) { f.e = d; ch = 1; } for (const m of ['h', 'k', 'w', 'kb', 'q']) for (const x in f[m]) if (x < day(-120)) delete f[m][x];
  if (ch) save();
}
const fmCell = s => { if (SK.includes(s)) { const D = S.cs && S.cs.d === day() ? S.cs : { d: day() }; D[s] = (D[s] || 0) + 1; S.cs = D; } S.cd = S.cd || {}; S.cd[day()] = (S.cd[day()] || 0) + 1; for (const d in S.cd) if (d < day(-60)) delete S.cd[d]; if (fmOn()) fmAdd(day(), 1); };
const fmAdd = (d, n) => { const f = S.st, B = f.kb = f.kb || {}, m = B[d] = B[d] || {}, z = (f.k[d] || 0) - kSum(m); if (z > 0) m.old = (m.old || 0) + z; m[DV()] = (m[DV()] || 0) + n; f.k[d] = kSum(m); };
const fmMiss = () => fmOn() ? Object.keys(S.st.h).filter(d => S.st.h[d] === 'n' && !S.st.w[d]).sort() : [];
/* === DEV_NO_FORCED_REVIEW === */
// 예습과 이미 통과한 단원은 열어 두고 오늘 배정량만 확인한다. (DEV 모드에서는 강제 복습 해제)
const needsReview = u => !devOn && !!u && !okd(u) && total(todo()) > 0;
function reviewFirst(u, action = 'unit') {
  lk = { u, action };
  go('lock');
}
function resumeReviewTarget() {
  const { u, action } = lk;
  const label = { place: '시작점 찾기', kn1: '아는 단원 확인 시험', lpq: '회독 확인 시험' }[action] || BY[u].t + ' 공부하기';
  return `<button class="b p" data-a="${action}" data-v="${u}">${label}</button>`;
}
const fmT = t => { const [h, m] = t.split(':').map(Number); return `${h < 12 ? '오전' : '오후'} ${h % 12 || 12}시${m ? ' ' + m + '분' : ''}`; };
const rsSay = r => WDO.filter(i => r.includes(i)).map(i => WD[i]).join('·') + '요일', fmSay = c => `${(r => !r.length ? '매일' : r.length === 1 ? rsSay(r) + '만 쉬고 매일' : rsSay(r) + '은 쉬고 나머지 날')(rsOf(c))} ${fmT(c.t)}, ${c.n}칸 이상`;
const fmKept = () => { let n = 0, d = addD(day(), -1); while (S.st.h[d] && S.st.h[d] !== 'n') { if (S.st.h[d] === 'y') n++; d = addD(d, -1); } return n + ((S.st.k[day()] || 0) >= S.st.c.n ? 1 : 0); };
let fv = { said: '', rs: '' }, lk = null;
function fmBar() { // 오늘 탭 맨 위
  if (!fmOn()) return ''; const c = S.st.c, n = S.st.k[day()] || 0, nxt = S.st.e > day(), rest = isRest(day(), c) && !nxt, ok = n >= c.n, late = !ok && !nxt && new Date().toTimeString().slice(0, 5) >= c.t, w = fmDue();
  return `<div class="fmb gap" id="fmb"><div class="row" style="justify-content:space-between"><div style="flex:1 1 240px"><h2 style="font-size:21px">${rest ? '오늘은 쉬는 날이에요' : ok ? '오늘 약속을 지켰어요' : late ? '약속한 시간이 지났어요' : nxt ? '약속은 내일부터 시작이에요' : `오늘 약속: ${fmT(c.t)}, ${c.n}칸`}</h2><p>${rest ? '쉬어도 약속을 지킨 거예요. 하고 싶으면 해도 돼요.' : ok ? `${fmKept()}일째 지키고 있어요.` : late ? `지금 ${c.n - n}칸만 해도 오늘 약속을 지킨 거예요.` : `${n ? `${n}칸 했어요. ` : ''}${total(todo()) && !devOn ? '복습을 끝내야 새 단원이 열려요.' : '새 단원이 열려 있어요.'}`}</p></div><button class="b s" data-a="go" data-v="fm">지금 잠그기</button></div>${w ? `<div class="row" style="justify-content:space-between;border-top:1px solid var(--line);padding-top:12px"><p style="flex:1 1 240px"><b>지난주 보고를 보낼 때예요.</b></p><button class="b" data-a="go" data-v="fm">보고 보기</button></div>` : ''}</div>`;
}
const fmCard = () => fmOn() ? '' : `<div class="mock gap"><h2 style="font-size:19px">강제 모드</h2><p>혼자서는 자꾸 미루게 된다면 켜 보세요. 정한 시간을 채울 때까지 공부 화면만 열리고, 나가면 시간이 늘어나요.</p><div><button class="b" data-a="go" data-v="fm">잠그러 가기</button></div></div>`;
// 못 지킨 날이 있으면 다른 화면보다 먼저 묻는다
function fmGate() {
  const L = fmMiss(), a = md(L[0]), z = md(L[L.length - 1]);
  return `<section class="w"><div class="study"><h1>${L.length > 1 ? `${a}부터 ${z}까지, ${L.length}일을 못 지켰어요` : `${a}, 약속을 못 지켰어요`}</h1><p>벌은 없고 밀린 공부도 쌓이지 않아요. 왜 못 했는지 한 줄만 적으면 오늘 공부로 넘어가요.</p><form id="fgf" class="gap"><div class="row" role="group" aria-label="자주 있는 이유" style="gap:8px">${['깜빡했어요', '바빴어요', '하기 싫었어요', '너무 어려웠어요', '아팠어요'].map(x => `<button type="button" class="chip" data-a="fmr" data-v="${x}">${x}</button>`).join('')}</div><label class="f">이유 한 줄<input id="fgr" maxlength="120" required autocomplete="off" placeholder="예: 학원이 늦게 끝나서 잠들었어요"></label><p class="sm" id="fgs" role="status"></p><div><button class="b p">적었어요, 오늘 공부로</button></div></form></div></section>`;
}
const fmTip = r => /깜빡|까먹|잊/.test(r) ? '약속 시각 알림을 켜 두면 덜 잊어요. 강제 모드 화면에 버튼이 있어요.' : /바빴|바빠|시간/.test(r) ? '자주 바쁜 시간이라면 약속 시각을 옮기는 게 나아요.' : /싫|귀찮/.test(r) ? '하기 싫은 날은 5분만 한다고 생각하고 시작해 보세요. 시작하는 게 제일 어려워요.' : /어려/.test(r) ? '어려워서 미뤘다면 그 단원 앞의 단원부터 다시 봐도 돼요.' : /아팠|아파|아프/.test(r) ? '아플 때는 쉬는 게 맞아요. 몸이 나을 때까지 칸을 줄이거나 강제 모드를 꺼도 괜찮아요.' : '';
function lockView() {
  const u = lk && BY[lk.u];
  if (!u) return S.lk ? LKVIEW.lkhome() : V.today();
  const t = todo(), n = total(t), back = S.lk ? 'lkhome' : 'today';
  const parts = [t.card && '카드 ' + t.card + '장', t.unit && '단원 ' + t.unit + '개', t.core && '핵심 질문 ' + t.core + '개', t.wrong && '오답 ' + t.wrong + '개'].filter(Boolean).join(' · ');
  const title = { place: '시작점 찾기', kn1: '아는 단원 확인 시험', lpq: '회독 확인 시험' }[lk.action] || u.t;
  return `<section class="w"><div class="study ${u.s}">
    <div><p class="nm">${title}</p><h1>${n ? '오늘 복습부터 해요' : '오늘 복습을 마쳤어요'}</h1></div>
    ${n ? `<div class="sum gap" role="status"><h2>${revTxt(t)} · 약 ${mint(t)}분</h2><p>${parts}</p></div>
    <p>오늘 몫을 끝내면 새 단원이 열려요. 예습과 이미 통과한 단원은 지금도 볼 수 있어요.</p>` : ''}
    <div class="row">${n ? '<button class="b p" data-a="rev" data-v="all">복습 시작하기</button>' : resumeReviewTarget()}
    <button class="b" data-a="go" data-v="${back}">${S.lk ? '공부 목록으로' : '오늘로'}</button></div>
  </div></section>`;
}
const JO = t => { const c = t.replace(/\([^)]*\)$/, '').trim().slice(-1).charCodeAt(0); return c >= 0xac00 && c <= 0xd7a3 && (c - 0xac00) % 28 ? '이' : '가'; };
/* 주간 보고. 월요일부터 일요일까지. 지난주 것이 없으면 이번 주를 보여 준다 */
const fmDue = () => { if (!fmOn()) return ''; const m = addD(monOf(day()), -7); return Object.keys(S.st.h).some(d => d >= m && d < addD(m, 7)) && (S.st.sent || '') < m ? m : ''; };
function fmRep(m) {
  const lh = (S.lh || []).filter(x => x.d >= m && x.d < addD(m, 7));
  const D = Array.from({ length: 7 }, (_, i) => addD(m, i)), h = S.st.h, hv = d => d === day() ? ((S.st.k[d] || 0) >= S.st.c.n ? 'y' : isRest(d, S.st.c) ? 'r' : '') : h[d], y = D.filter(d => hv(d) === 'y').length, r = D.filter(d => hv(d) === 'r').length, n = D.filter(d => hv(d) === 'n').length, inW = d => d && d >= m && d < addD(m, 7);
  const min = D.reduce((t, d) => t + dayMin(d), 0), by = TK.map(s => [s, D.reduce((t, d) => t + ((S.log[d] || {})[s] || 0), 0)]).filter(x => x[1] >= 1).map(([s, x]) => `${tn(s)} ${hm(x)}`), P = UNITS.filter(u => inW((S.units[u.id] || {}).pd)).map(u => u.t), C = UNITS.filter(u => u.sem && inW(upk(u.id).d) && upk(u.id).st === 'ok').map(u => u.t);
  return [`[IEN Mate 주간 보고] ${md(m)} ~ ${md(D[6])}${D[6] >= day() ? ' (아직 진행 중)' : ''}`, `약속 지킨 날: ${y}일 / ${y + n}일${r ? ` (쉬는 날 ${r}일)` : ''}`, `공부한 시간: ${min >= 1 ? hm(min) : '없음'}${by.length ? ` (${by.join(', ')})` : ''}`, ...(lh.length ? [`집중 잠금: ${lh.length}번 가운데 ${lh.filter(x => x.ok).length}번 끝까지, 중간에 포기 ${lh.filter(x => !x.ok).length}번, 나간 횟수 ${lh.reduce((a, x) => a + x.o, 0)}번`] : []), `새로 통과한 단원: ${P.length ? `${P.length}개 (${P.join(', ')})` : '없음'}`, ...(C.length ? [`기출로 확인한 단원: ${C.length}개 (${C.join(', ')})`] : []), ...(fv.why && n ? ['못 지킨 날: ' + D.filter(d => hv(d) === 'n').map(d => `${md(d)} ${S.st.w[d] || ''}`.trim()).join(' / ')] : []), `앞으로의 약속: ${fmSay(S.st.p || S.st.c)}`].join('\n');
}
/* 시각 고르는 바퀴. 값은 숨은 칸 #ft에 'HH:MM'으로 들어간다. 줄 높이 TPR은 index.html의 .tw와 같아야 한다 */
const TPR = 44, t2 = n => String(n).padStart(2, '0'), tpSay = t => { const [h, m] = t.split(':').map(Number); return `${h < 12 ? '오전' : '오후'} ${h % 12 || 12}:${t2(m)}`; };
const tpM = m => [...new Set([...Array.from({ length: 12 }, (_, i) => i * 5), m])].sort((a, b) => a - b); // 예전에 5분 단위가 아닌 시각을 골랐으면 그 분도 보여 준다
const tpNote = (t, n) => { const [h, m] = t.split(':').map(Number), e = h * 60 + m + n * BLOCK; return e > 1440 ? `<b>${n}칸을 하면 자정을 넘어요.</b> 그날 약속을 못 지킨 것으로 남을 수 있으니 조금 일찍 잡으세요.` : `<b>${tpSay(t)}</b>에 잠기고, ${n}칸을 하면 <b>${e === 1440 ? '자정' : tpSay(t2(Math.floor(e / 60)) + ':' + t2(e % 60))}</b>쯤 끝나요.`; };
function tpHtml(t, n) {
  const [h, m] = t.split(':').map(Number), M = tpM(m), col = (k, lab, L, i) => `<div class="tw" data-tw="${k}" role="spinbutton" tabindex="0" aria-label="${lab}" aria-valuemin="0" aria-valuemax="${L.length - 1}" aria-valuenow="${i}" aria-valuetext="${L[i]}">${L.map((x, j) => `<div data-i="${j}"${j === i ? ' class="on"' : ''}>${x}</div>`).join('')}</div>`;
  return `<div class="gap" style="gap:12px" role="group" aria-labelledby="tpl"><p id="tpl">공부를 시작할 시각</p><input type="hidden" id="ft" value="${esc(t)}"><div class="tpb" data-m="${M.join()}">${col('a', '오전, 오후', ['오전', '오후'], h < 12 ? 0 : 1)}${col('h', '시', [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], h % 12)}<span aria-hidden="true">:</span>${col('m', '분', M.map(t2), M.indexOf(m))}</div><p class="mu" id="tpn" role="status">${tpNote(t, n)}</p></div>`;
}
const tpIx = e => e._t ?? Math.max(0, Math.min(e.children.length - 1, Math.round(e.scrollTop / TPR)));
function tpRead() { // 바퀴 세 개를 읽어 칸과 안내를 고친다
  const b = app.querySelector('.tpb'), f = document.getElementById('ft'); if (!b || !f) return;
  const [a, h, m] = [...b.querySelectorAll('.tw')].map(e => { const i = tpIx(e); if (+e.getAttribute('aria-valuenow') !== i) { e.querySelector('.on')?.classList.remove('on'); e.children[i].classList.add('on'); e.setAttribute('aria-valuenow', i); e.setAttribute('aria-valuetext', e.children[i].textContent); } return i; });
  const t = t2(a * 12 + h) + ':' + t2(+b.dataset.m.split(',')[m]); if (f.value === t) return; f.value = fv.tt = t; tpDraw();
}
function tpDraw() { const t = document.getElementById('ft').value; document.getElementById('tpn').innerHTML = tpNote(t, +document.getElementById('fn').value); }
function tpTo(e, i, now) { i = Math.max(0, Math.min(e.children.length - 1, i)); e._t = i; e.scrollTo({ top: i * TPR, behavior: now || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); tpRead(); }
const tpInit = () => { const L = [...app.querySelectorAll('.tw')]; L.forEach(e => { e._t = +e.getAttribute('aria-valuenow'); }); L.forEach(e => tpTo(e, e._t, 1)); }; // 셋을 먼저 정해 두어야 0에서 읽지 않는다
app.addEventListener('scroll', e => { const w = e.target; if (!w.dataset?.tw) return; if (w._t != null && Math.abs(w.scrollTop - w._t * TPR) < 2) w._t = null; tpRead(); }, true);
for (const k of ['touchstart', 'wheel']) app.addEventListener(k, e => { const w = e.target.closest?.('.tw'); if (w) w._t = null; }, { passive: true }); // 손으로 돌리기 시작하면 저절로 가던 곳은 잊는다
app.addEventListener('keydown', e => { const w = e.target.closest?.('.tw'), d = { ArrowUp: -1, ArrowDown: 1, Home: -99, End: 99 }[e.key]; if (!w || !d) return; e.preventDefault(); tpTo(w, tpIx(w) + d); });
app.addEventListener('click', e => { const r = e.target.closest('.tw [data-i]'); if (r) tpTo(r.parentElement, +r.dataset.i); });
const rsNote = r => r.length ? `${rsSay(r)}에 쉬고, 일주일에 ${7 - r.length}일 공부해요.` : '쉬는 날 없이 매일 공부해요. 하루쯤은 쉬는 편이 오래 가요.';
function fmView() {
  const f = S.st, on = fmOn(), c = on ? f.p || f.c : fv.d || (f && f.c) || FC(), opt = (id, v, L) => sel(id, String(v), L.map(([k, t]) => [String(k), t]));
  const form = `<form id="fmf" class="gap" style="gap:16px;max-width:560px">${tpHtml(fv.tt || c.t, c.n)}<label class="f">하루에 적어도${opt('fn', c.n, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => [n, `${n}칸 (약 ${hm(n * BLOCK)})${n === 1 ? ' · 처음이면 추천' : ''}`]))}</label><div class="gap" style="gap:8px"><p id="frl">쉬는 날 <span class="sm mu">여러 날을 골라도 돼요</span></p><input type="hidden" id="fr" value="${rsOf(c).join()}"><div class="wdp" role="group" aria-labelledby="frl">${WDO.map(i => `<button type="button" class="chip" data-a="fmrd" data-v="${i}" aria-pressed="${rsOf(c).includes(i)}" aria-label="${WD[i]}요일">${WD[i]}</button>`).join('')}</div><p class="sm mu" id="frn" role="status">${rsNote(rsOf(c))}</p></div><div><button class="b p">${on ? '내일부터 이렇게 바꾸기' : '강제 모드 켜기'}</button></div><p class="sm" role="status">${fv.said}</p></form>`;
  const rules = `<div class="sum sec"><h2>켜면 이렇게 돼요</h2><ul><li><b>약속 시각에 저절로 잠겨요.</b> 그때까지 칸을 못 채웠으면, 앱을 연 순간부터 남은 칸만큼 공부 화면만 열려요. ${lfOn() ? '약속한 칸을 다 끝내면 시간이 남아도 풀려요.' : ''}</li><li><b>매일 약속.</b> 정한 칸을 못 채운 날은 다음에 열 때 이유를 한 줄 적어야 해요. 밀린 공부가 쌓이거나 기록이 깎이지는 않아요.</li><li><b>주간 보고.</b> 일주일 결과를 짧은 글로 만들어 줘요. 믿을 만한 사람에게 보내세요.</li><li><b>끄거나 바꾸는 것은 다음 날부터예요.</b> 하기 싫은 순간에 꺼 버리지 못하게요.</li></ul><p class="sm mu">단원 공부, 시험형 문제, 모의시험, 과제 한 칸이 각각 한 칸이에요. 15분 넘게 한 복습도 한 칸으로 세요. 앱을 아예 안 여는 날은 막지 못하고, 못 지킨 날로 남아요.</p></div>`;
  if (!on) return `<section class="w gap" style="gap:28px">${backB()}<div class="gap" style="gap:6px"><h1>강제 모드</h1><p>지금 바로 잠그거나, 매일 정한 시각에 저절로 잠기게 할 수 있어요.</p></div>${lkBox()}<div class="gap"><h2>매일 저절로 잠기게 하기</h2><p class="mu">처음에는 꼭 지킬 수 있는 만큼만 약속하세요.</p>${rules}${form}</div></section>`;
  const due = fmDue(), m = due || monOf(day()), D = Array.from({ length: 28 }, (_, i) => addD(day(), i - 27)).filter(d => d >= addD(monOf(day()), -21)), txt = fmRep(m);
  return `<section class="w gap" style="gap:34px">${backB()}<div class="gap" style="gap:6px"><h1>강제 모드</h1><p>지금 약속: <b>${fmSay(f.c)}</b></p>${f.p ? `<p>내일부터: <b>${fmSay(f.p)}</b></p>` : ''}${f.off ? '<p><b>내일부터 꺼져요.</b> 오늘까지는 그대로예요.</p>' : ''}</div>${lkBox()}
  <div class="gap" id="rep"><div><h2>주간 보고${due ? ' <span class="sm" style="font-weight:500">지난주</span>' : ' <span class="sm" style="font-weight:500">이번 주, 진행 중</span>'}</h2><p class="mu">친구나 부모님처럼 기다려 줄 사람을 한 명 정해서 매주 보내세요. 저절로 보내지지는 않아요.</p></div><pre class="rep" id="rpt">${esc(txt)}</pre><div class="row"><button class="b p" data-a="fmsend" data-v="${due}">복사해서 보내기</button><button class="chip" data-a="fmwhy" aria-pressed="${!!fv.why}">못 지킨 이유도 넣기</button></div><p class="sm" role="status">${fv.rs}</p></div>
  <div class="gap"><h2>약속을 지킨 날</h2><div class="fmd">${D.map(d => { const x = d === day() ? ((f.k[d] || 0) >= f.c.n ? 'y' : 't') : f.h[d] || ''; return `<span class="x${x}" title="${md(d)}"><b>${+d.slice(8)}</b><i role="img" aria-label="${md(d)} ${{ y: '지킴', n: '못 지킴', r: '쉬는 날', t: '오늘' }[x] || '기록 없음'}">${{ y: '✓', n: '×', r: '쉼', t: '오늘' }[x] || ''}</i></span>`; }).join('')}</div></div>
  <div class="gap"><h2>약속 시각 알림 받기</h2>${ntCan || ntAdd ? '<p class="mu">알림을 켜 두면 약속 시각에 알려 줘요. 그날 약속을 이미 지켰으면 보내지 않아요.</p>' : ''}${ntBox('promise')}</div>
  <div class="gap"><h2>약속 바꾸기</h2>${form}</div>${rules}
  <div class="gap"><h2>강제 모드 끄기</h2><p class="mu">지금 꺼도 오늘까지는 그대로이고 내일부터 꺼져요.</p><div><button class="b s" data-a="fmoff">${f.off ? '끄지 않고 계속하기' : '내일부터 끄기'}</button></div></div></section>`;
}
function fmSave() {
  const g = id => document.getElementById(id).value, c = { t: g('ft'), n: +g('fn'), r: g('fr') ? g('fr').split(',').map(Number).sort() : [] }; if (!/^\d\d:\d\d$/.test(c.t)) return; fv.tt = '';
  if (!fmOn()) {
    const T = day(), n = S.plan ? S.plan.items.filter(i => i.done && (i.k === 'learn' || i.k === 'work')).length : 0, o = S.st || {};
    S.st = { on: T, off: '', c, p: null, k: { ...(o.k || {}), [T]: n }, h: o.h || {}, e: new Date().toTimeString().slice(0, 5) >= c.t ? day(1) : T, w: o.w || {}, by: o.by || [], kb: o.kb || {}, q: o.q || {}, sent: o.sent || '' }; fv = { said: new Date().toTimeString().slice(0, 5) >= c.t ? '켰어요. 오늘은 약속 시각이 이미 지나서, 약속은 내일부터 세요.' : '켰어요. 오늘부터 시작이에요.', cal: '', rs: '' };
  } else { const a = S.st.c; if (a.t === c.t && a.n === c.n && rsOf(a).slice().sort().join() === c.r.join()) { S.st.p = null; fv.said = '지금 약속과 같아요.'; } else { S.st.p = { ...c, from: day(1) }; fv.said = '내일부터 바뀌어요. 오늘은 지금 약속 그대로예요.'; } }
  save(); render(); scrollTo(0, 0);
}
function fmWhy() {
  const r = document.getElementById('fgr').value.trim(); if (r.length < 3) { document.getElementById('fgs').textContent = '조금만 더 적어 주세요.'; return; }
  for (const d of fmMiss()) S.st.w[d] = r; fv.tip = fmTip(r); save(); go('today');
}
const FACT = {
  fmr(v) { const e = document.getElementById('fgr'); e.value = v; e.focus({ preventScroll: true }); },
  // 오늘 복습은 강제 모드와 관계없이 적용하며 건너뛸 수 없다.
  fmwhy() { fv.why = fv.why ? 0 : 1; const y = scrollY; render(); scrollTo(0, y); app.querySelector('[data-a=fmwhy]').focus({ preventScroll: true }); },
  async fmsend(v) {
    const t = document.getElementById('rpt').textContent; let ok = 0; try { ok = await Promise.race([navigator.clipboard.writeText(t).then(() => 1), new Promise(r => setTimeout(r, 1500, 0))]); } catch (e) {}
    if (!ok) { const x = document.createElement('textarea'); x.value = t; document.body.append(x); x.select(); try { ok = document.execCommand('copy') ? 1 : 0; } catch (e) {} x.remove(); }
    if (ok && v) { S.st.sent = v; save(); } fv.rs = ok ? '복사했어요. 카카오톡이나 문자에 붙여 넣어 보내세요.' : '복사하지 못했어요. 위의 글을 길게 눌러 직접 복사해 주세요.';
    if (view !== 'fm') return; const p = app.querySelector('#rep [role=status]'); if (p) p.textContent = fv.rs;
  },
  fmoff() { S.st.off = S.st.off ? '' : day(1); save(); const y = scrollY; render(); scrollTo(0, y); app.querySelector('[data-a=fmoff]').focus({ preventScroll: true }); }
};
/* ---------- 집중 잠금 ----------
   S.lk: {id, d 날, n 약속한 분, x 나가서 늘어난 분, g 공부한 초, o 나간 횟수, a 마지막으로 화면을 본 때, k 시작할 때 칸 수, au 약속 시각에 저절로, b 안 씀(예전 기록), bu 쉬는 시간이 끝나는 때, al 허용 앱을 써도 되는 시간이 끝나는 때, an 허용 앱을 쓴 횟수, dv 잠근 기기(ds 그 기기가 된 때. 다른 기기에서 20초 넘게 공부하면 그리로 바뀌고, 거기서 나가는 것을 센다), p 종이로 공부하는 과목, pg 종이 공부 초}
   s 시작한 때, ep 잠근 기기의 알림 주소, um{분: 1} 다른 기기에서 공부한 때
   S.lh: 지난 잠금 {id, t 끝난 때, d, n, x, g, o, ok}. 진행은 1초마다 이 기기에, 1분마다 S에 저장한다.
   공부하는 화면이 앞에 있고 손을 움직일 때만 시간이 간다. 웹 화면이라 다른 앱은 못 막는다 */
const LKV = { hub: 1, prep: 1, hand: 1, mx: 1, eng: 1, hw: 1, work: 1, wguide: 1, write: 1, words: 1, graphs: 1, paper: 1, sum: 1, units: 0, lock: 0, lkhome: 0, lkpaper: 1, lkquit: 0 }; // 잠근 동안 열 수 있는 화면. 1이면 시간이 간다
const LKS = '오늘 공부를 여기서 포기합니다', LKG = 10, LKW = 60, ALM = 3, ALN = 3; // ALM 허용 앱을 한 번에 쓰는 분, ALN 잠금마다 쓸 수 있는 횟수
let lkPh = 0, lkn = 25, act = Date.now(), lkm = null, lkq = 0, lke = null, wl = null;
/* 오늘 분량을 끝내면 시간이 남아도 풀린다(S.lf가 0이면 끔). 저절로 잠긴 것은 약속한 칸, 직접 잠근 것은 오늘 순서가 기준이다.
   대충 눌러서 풀지 못하게 잠근 동안 끝낸 것마다 최소 시간이 있다: 한 칸 10분, 복습 3분. 나가서 늘어난 시간은 그대로 더한다.
   S.lk.dn: 잠글 때 끝나 있던 최소 시간 합, q: 잠글 때 오늘 순서의 수 */
const lfOn = () => S.lf !== 0, lkMinOf = L => L.reduce((t, i) => t + (i.done ? i.k === 'review' ? 3 : 10 : 0), 0), lkPlan = () => S.plan && S.plan.date === day() ? S.plan.items : [];
function lkFin() { // 끝냈으면 채워야 할 최소 분, 아니면 0
  const L = S.lk; if (!L || !lfOn() || L.d !== day()) return 0;
  if (L.au) { const k = fmOn() ? S.st.k[L.d] || 0 : 0; return fmOn() && k > L.k && k >= S.st.c.n ? (k - L.k) * 10 : 0; }
  const it = lkPlan(), m = lkMinOf(it) - L.dn; return L.dn !== undefined && it.length && it.length >= L.q && m > 0 && it.every(i => i.done) ? m : 0;
}
const lkLeftM = () => lkPlan().reduce((t, i) => t + (i.done ? 0 : i.k === 'review' ? mint(todo()) : i.k === 'test' ? 15 : BLOCK), 0), lkMin = () => lkn === 'all' ? lkLeftM() || 25 : lkn;
const lkNeed = () => { const f = lkFin(); return ((f ? Math.min(f, S.lk.n) : S.lk.n) + S.lk.x) * 60; }, lkRest = () => Math.max(0, lkNeed() - S.lk.g), mss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
// 나간 것은 잠근 기기에서만 센다. 로그인해서 같이 열린 다른 기기에는 잠금이 보이기만 한다
const lkMine = () => !!S.lk && (!S.lk.dv || S.lk.dv === DV());
const lkBrk = () => S.lk && S.lk.bu > Date.now();
const lkIdle = () => (view === 'lkpaper' || /^(hand|mx)$/.test(view) && !ses ? 15 : view === 'write' && !ses ? 8 : 5) * 6e4;
const lkOnStudy = () => ses ? ses.step !== 'end' : !!LKV[view];
const lkKeep = () => { try { S.lk ? localStorage.setItem(DEV_LK, JSON.stringify({ id: S.lk.id, g: S.lk.g, a: S.lk.a, pg: S.lk.pg })) : localStorage.removeItem(DEV_LK); } catch (e) {} };
const lkWake = async () => { try { if (S.lk && !document.hidden && (!wl || wl.released)) wl = await navigator.wakeLock.request('screen'); } catch (e) {} };
function lkBegin(n, au) {
  const T = Date.now(); act = T; lkm = null; lke = null; S.lk = { id: au ? 'au' + day() : T.toString(36), s: T, dv: DV(), ...(awOn() && ntL().ep ? { ep: ntL().ep } : {}), um: {}, d: day(), n, x: 0, g: 0, o: 0, a: T, k: fmOn() ? S.st.k[day()] || 0 : 0, au: au ? 1 : 0, b: 0, bu: 0, p: SK[0], pg: {}, dn: lkMinOf(lkPlan()), q: lkPlan().length }; if (pm.bs) poRest(); pm.g = 0; pm.t = T; poKeep(); save(); lkKeep(); lkWake(); if (PU && ntOn()) { LS('oreumak-nt', { ...ntL(), sig: '' }); ntSync(); awArm(); }
}
let lkT = 0, lkA = Date.now(); // 잠그지 않은 기기에서 마지막으로 화면을 본 때
// 다른 기기의 기록을 받은 뒤. o: 받기 전의 잠금
function lkSync(o) {
  const L = S.lk, T = Date.now(); if (!o && !L) return;
  if (!L) { lke = (S.lh || []).find(x => x.id === o.id) || null; lkm = null; lkKeep(); if (pm.bs) poRest(); pm.t = T; if (!ses && /^lk/.test(view)) view = lke ? 'lkend' : 'today'; try { wl && wl.release(); wl = null; if (document.fullscreenElement) document.exitFullscreen(); } catch (e) {} lkPop(); if (ses) lkBarDraw(); return; }
  if (o && o.id === L.id) { const a = o.a; S.lk = lkMg(L, o); if (lkMine()) S.lk.a = a; if (o.bu && !S.lk.bu && pm.bs) poRest(); if (lkm && lkm.k === 'al' && !S.lk.al) lkm = null; if (o.bu !== S.lk.bu || o.al !== S.lk.al) lkPop(); }
  else { lkA = T; if (lkMine()) L.a = T; lkm = null; lkPop(); if (ses) lkBarDraw(); lkWake(); }
  lkKeep();
}
// 나가 있던 시간에서 다른 기기로 공부한 시간을 뺀다. 기기를 바꾸는 데 걸린 두 분 반까지는 봐준다
const lkOut = (L, a, b) => { let c = 0; for (const m in L.um || {}) c += Math.max(0, Math.min(b, (+m + 1) * 6e4) - Math.max(a, m * 6e4)); const g = (b - a - c) / 1000; return c && g <= 150 ? 0 : g; };
const lkLast = L => Math.max(L.a, ...Object.keys(L.um || {}).map(m => m * 6e4)); // 어느 기기에서든 마지막으로 공부한 때
function lkEnd(ok) {
  const L = S.lk; if (!L) return; const fin = ok && lkFin() && L.g < (L.n + L.x) * 60 ? 1 : 0; for (const s in L.pg) if (L.pg[s] >= 30 && !S.tm) swPut(L.d, s, Math.round(L.pg[s] / 60));
  if (ok && fmOn()) { const n = L.k + Math.floor((fin ? Math.min(L.n, L.g / 60) : L.n) / BLOCK) - (S.st.k[L.d] || 0); if (n > 0) fmAdd(L.d, n); }
  lke = { id: L.id, t: Date.now(), d: L.d, n: L.n, x: L.x, g: Math.round(L.g), o: L.o, ok: ok ? 1 : 0, au: L.au, ...(fin ? { fin } : {}) }; S.lh = (S.lh || []).concat(lke).slice(-80); S.lk = null; lkm = null; save(); lkKeep();
  try { wl && wl.release(); wl = null; if (document.fullscreenElement) document.exitFullscreen(); } catch (e) {}
  if (pm.bs) poRest(); pm.t = Date.now(); if (ok && pm.g > 1200) { poDone(); poKeep(); }
  lkPop(); if (ses) lkBarDraw(); else go('lkend');
}
// 오늘 저절로 잠근 적이 있거나, 약속 시각이 지난 뒤에 잠금을 그만뒀나
const lkDid = (T, t) => (S.lh || []).some(x => x.d === T && (x.au || !x.ok && (!x.t || new Date(x.t).toTimeString().slice(0, 5) >= t)));
// 약속 시각이 지났는데 칸을 못 채웠으면 저절로 잠근다. 하루에 한 번
function lkAuto() {
  if (S.lk || !S.cfg || !fmOn() || fmMiss().length || view === 'setup') return false; const c = S.st.c, T = day(), n = S.st.k[T] || 0;
  if (S.st.e > T || isRest(T, c) || n >= c.n || new Date().toTimeString().slice(0, 5) < c.t || lkDid(T, c.t) || syHold()) return false;
  lkBegin((c.n - n) * BLOCK, 1); lkm = { k: 'auto' }; return true;
}
// 화면을 떠났다 온 것을 따진다. 휴대폰 화면을 끈 것과 앱을 닫은 것도 같다
function lkSeen() {
  const L = S.lk, T = Date.now(); if (!L || document.hidden || syHold()) return;
  if (!lkMine()) { if (T - lkA > LKG * 1000) act = T; lkA = T; if (T - lkLast(L) > 108e5) lkEnd(0); return; }
  let from = L.a; if (L.bu) from = Math.max(from, Math.min(L.bu + 5e4, T)); if (L.al) from = Math.max(from, Math.min(L.al, T)); L.a = T;
  if (T - from > LKG * 1000) try { const o = JSON.parse(localStorage.getItem(DEV_LK)); if (o && o.id === L.id && o.a > from) { from = Math.min(o.a, T); L.g = Math.max(L.g, o.g); } } catch (e) {} // 같은 브라우저의 다른 탭에서 공부했다
  if (T - from <= LKG * 1000) return; act = T; const gap = lkOut(L, from, T); if (gap <= LKG) return;
  if (gap > 10800 || L.d !== day() && gap > 600) return lkEnd(0);
  const add = Math.min(30 - L.x, Math.max(3, Math.min(10, Math.round(gap / 60)))); L.o++; L.x += add; L.al = 0; lkm = { k: 'out', gap, add }; save(); lkKeep(); lkPop(); lkBarDraw();
}
function lkTick() {
  if (!S.lk) { awTick(); poTick(); if (pm.bs || lkm) return; if (!document.hidden && !ses && !document.activeElement?.closest?.('form') && lkAuto()) go('lkhome'); return; }
  if (document.hidden || syHold()) return; const L0 = lkMine() ? S.lk.a : lkA; lkSeen(); const L = S.lk; if (!L) return; const T = Date.now(), dt = Math.max(0, Math.min(LKG, (T - L0) / 1000));
  if (L.bu && L.bu <= T) { L.bu = 0; act = T; poRest(); lkm = lkm || { k: 'back' }; poBeep(2); save(); lkPop(); }
  if (!L.bu && !lkm && lkFin() && L.g >= lkNeed()) return lkEnd(1); // 결과 화면에서도 바로 푼다
  const run = !L.bu && !lkm && lkOnStudy() && !exHold19();
  if (run && T - act > lkIdle()) { lkm = { k: 'idle' }; lkPop(); }
  else if (run && (document.hasFocus() || view === 'lkpaper')) { const m = Math.floor(L.g / 60), um = Math.floor(T / 6e4); L.g += dt; if (lkMine()) lkT = 0; else { if (!lkT && PU && L.ep) awPost('/back', { ep: L.ep, o: 1 }); lkT += dt; if (!(L.um = L.um || {})[um]) { L.um[um] = 1; save(); } if (lkT > 20) { if (PU && L.ep) awPost('/back', { ep: L.ep, o: 1 }); L.dv = DV(); L.ds = T; L.a = T; L.ep = ''; lkT = 0; save(); awArm(); } } if (view === 'lkpaper' && !ses) L.pg[L.p] = (L.pg[L.p] || 0) + dt; if (L.g >= lkNeed()) return lkEnd(1); if (Math.floor(L.g / 60) !== m) save(); poTick(dt); }
  lkKeep(); lkTxt(); awTick();
}
const lkWhy = () => !S.lk ? '' : S.lk.bu ? `쉬는 시간 ${mss((S.lk.bu - Date.now()) / 1000)}` : lkFin() ? '분량 끝! 조금만 더' : !lkOnStudy() ? '공부를 고르세요' : exHold19() ? '시험을 시작하면 이어져요' : !document.hasFocus() && view !== 'lkpaper' ? '화면을 누르면 다시 가요' : S.lk.o ? `${S.lk.o}번 나갔어요` : '잠금이 풀릴 때까지';
const lkTxt = () => { document.querySelectorAll('[data-lk=t]').forEach(e => { e.textContent = mss(lkRest()); }); document.querySelectorAll('[data-lk=w]').forEach(e => { const w = lkWhy(); if (e.textContent !== w) e.textContent = w; }); };
const alN = () => S.lk ? Math.max(0, ALN - (S.lk.an || 0)) : 0;
const lkBar = () => S.lk ? `<div class="lkb" id="lkb"><div class="w"><span><b class="tn" data-lk="t">${mss(lkRest())}</b> <span class="sm" data-lk="w">${lkWhy()}</span></span>${!ses && view !== 'lkhome' ? `<button class="b s" data-a="go" data-v="lkhome">공부 고르기</button>` : ses && alN() ? `<button class="b s" data-a="lkal">허용 앱 ${alN()}</button>` : '<b class="sm">잠금 중</b>'}</div></div>` : ses && lke && lke.ok ? `<div class="lkb ok" id="lkb" role="status"><div class="w"><span><b>${lke.fin ? '오늘 분량을 끝냈어요.' : `${lke.n + lke.x}분을 다 채웠어요.`}</b> <span class="sm">잠금이 풀렸어요.</span></span></div></div>` : '';
function lkBarDraw() { document.getElementById('lkb')?.remove(); app.insertAdjacentHTML('afterbegin', lkBar()); document.body.classList.toggle('lkd', !!document.getElementById('lkb')); }
// 화면을 덮는 안내. 누르기 전까지 시간이 안 간다
function lkPop() {
  document.getElementById('lkp')?.remove(); const L = S.lk, bu = buOf(); app.inert = !!document.querySelector('#lvp,#ptp,#fop'); if (!lkm && (!bu||inlineRest())) return;
  const bk = Math.round((pm.bu - pm.bs) / 6e4) || 5, mu = S.po && S.po.mute, m = bu ? { h: pm.unit?`단원을 마쳤어요. ${bk}분 쉬어요`:`25분 했어요. ${bk}분 쉬어요`, p: `${bk > 5 ? '네 번을 이어서 했어요. 이번에는 길게 쉬세요. ' : pm.unit ? '' : `오늘 ${pm.n}번째예요. `}` + (L ? '이 동안에는 나가도 괜찮아요. 쉬는 시간이 끝나면 1분 안에 돌아오세요. 늦으면 나간 것으로 세요.' : '물을 마시거나 잠깐 걸으세요. 풀던 문제는 그대로 있어요. ' + (ntOn() && PU ? '다른 앱으로 나가 있어도 끝나면 알림으로 알려 줄게요.' : '다른 앱을 열어 두면 끝나는 소리가 안 날 수 있어요.')), t: 1, b: '그만 쉬고 공부하기' } : lkm.k === 'al' ? { h: '허용 앱을 써도 돼요', p: `사전이나 계산기만 쓰고 <b>${ALM}분 안에</b> 돌아오세요. 그동안 공부 시간은 멈춰 있어요. ${ALN - L.an ? `이번 잠금에서 ${ALN - L.an}번 더 쓸 수 있어요.` : '이번 잠금에서는 이게 마지막이에요.'}`, t: 2, b: '다 썼어요, 공부하기' } : lkm.k === 'back' ? { h: '쉬는 시간이 끝났어요', p: '다음 25분을 시작해요.', b: '공부 시작하기' } : lkm.k === 'idle' ? { h: '아직 공부하고 있나요?', p: '한동안 움직임이 없어서 시간을 멈췄어요. 종이로 풀고 있다면 ‘종이로 공부하기’를 쓰세요. 거기서는 15분까지 기다려요.', b: '네, 계속할게요' } : lkm.k === 'auto' ? { h: '약속한 시간이 지나서 잠갔어요', p: `${L.n}분을 채우${lfOn() ? '거나 약속한 칸을 다 끝내' : ''}면 풀려요. 그동안은 공부 화면만 열려요. 다른 앱으로 나가면 시간이 멈추고 더 늘어나요.`, b: '공부 시작하기' } : { h: `${lkm.gap < 90 ? Math.round(lkm.gap) + '초' : Math.round(lkm.gap / 60) + '분'} 동안 나가 있었어요`, p: `${lkm.add > 0 ? `그래서 <b>${lkm.add}분이 늘었어요.</b> ` : '늘어나는 시간은 30분까지라 더 늘리지는 않았어요. '}이번에 ${L.o}번째예요. 이제 ${mss(lkRest())} 남았어요.`, b: '돌아왔어요' };
  document.body.insertAdjacentHTML('beforeend', `<div id="lkp" class="lkp" style="align-items:${bu?"start":"center"}" role="dialog" aria-modal="true" aria-labelledby="lkh"><div>${bu?`<p style="position:sticky;top:0;background:#1d2b4f;padding:10px 0">남은 쉬는 시간 <b class="clock" id="restTop" role="timer">${restText()}</b></p>`:''}<h1 id="lkh">${m.h}</h1><p>${m.p}</p>${m.t===2 ? `<p class="num" style="font-size:44px" id="lkbt">${mss(Math.max(0, ((m.t === 2 ? L.al : bu) - Date.now()) / 1000))}</p>` : ''}${!bu && lkm.k === 'out' && PU ? `<p class="sm" id="awd" role="status">${awOn() ? awD : ntOn() ? '‘나가면 알림으로 부르기’가 꺼져 있어서 알림을 안 보냈어요.' : ntAdd ? '사파리에서는 알림이 안 와요. 홈 화면에 추가한 앱으로 열어야 와요.' : ntCan ? '이 기기는 알림이 꺼져 있어서 부르지 못했어요. 아래 ‘나가면 알림으로 부르기’에서 켜세요.' : ''}</p>` : ''}<button class="b p" id="lkok">${m.b}</button>${m.t === 1 ? `<p style="margin-top:12px"><button class="b s" id="posn" aria-pressed="${!mu}">알림 소리 ${mu ? '꺼짐' : '켜짐'}</button></p>` : ''}</div></div>`); app.inert = true;
  const sn = document.getElementById('posn'); if (sn) sn.onclick = () => { ACT.posnd(); const x = S.po.mute; sn.textContent = `알림 소리 ${x ? '꺼짐' : '켜짐'}`; sn.setAttribute('aria-pressed', !x); poBeep(1); };
  const b = document.getElementById('lkok'); const at = Date.now(); b.onclick = e => { if (!e.detail && Date.now() - at < 1200) return; if (S.lk) { syT = 0; const o = S.lk.o; lkSeen(); if (!S.lk || S.lk.o !== o) return; } act = Date.now(); if (pm.bs) poRest(); if (S.lk) { S.lk.bu = S.lk.al = 0; if (lkMine()) S.lk.a = act; else lkA = act; save(); lkKeep(); } lkm = null; pm.t = act; lkPop(); if (ses) clock(); lkTxt(); lkWake(); }; b.focus({ preventScroll: true });
}
const lkPhone = () => {
  const ol = L => `<ol class="lines" style="font-size:17px">${L.map(x => `<li>${x}</li>`).join('')}</ol>`, AND = /Android/.test(navigator.userAgent);
  const ip = `<div><h3>아이폰, 아이패드: 이 앱만 열리게 하기</h3>${ol(['설정, 손쉬운 사용, 사용법 유도에서 켜요.', '같은 화면에서 암호를 정해요. <b>친구나 가족에게 정해 달라고 하고 나는 모르는 게 제일 강해요.</b> Face ID로 끝내기도 꺼 두세요.', '이 앱을 연 채로 측면 버튼을 세 번 누르고 시작을 눌러요. 홈 버튼이 있으면 홈 버튼을 세 번 눌러요.'])}<p class="sm mu">다른 앱은 하나도 안 열려요. 사전이 꼭 필요하면 쓰지 마세요.</p><p class="mis sm" style="padding:14px 16px;margin-top:10px">사용법 유도 중에는 긴급 구조 요청과 충돌 감지가 안 돼요. 혼자 밖에 있을 때는 쓰지 말고, 집에서 급할 때 풀어 줄 사람이 있을 때만 암호를 맡기세요.</p></div>`;
  const gx = `<div><h3>갤럭시: 허용한 앱만 열리게 하기</h3>${ol(['크롬 메뉴에서 이 앱을 홈 화면에 추가해요.', '설정, 모드 및 루틴, 모드에서 ‘모드 추가’를 누르고 이름을 ‘공부’로 정해요.', '<b>앱 사용 제한</b>에서 쓸 앱만 골라요. IEN Mate, 사전, 계산기처럼요. 목록에 IEN Mate가 없으면 크롬을 고르세요.', '공부할 때 ‘공부’ 모드를 켜고, 이 앱에서 잠그기를 눌러요.'])}<p class="sm mu">고르지 않은 앱은 안 열려요. 메뉴 이름은 기종마다 조금 달라요. 다른 안드로이드 휴대폰은 디지털 웰빙의 집중 모드에서 막을 앱을 고르세요.</p></div>`;
  return `<details class="more"${lkPh ? ' open' : ''}><summary>다른 앱을 진짜로 막기</summary><div class="gap"><p>이 앱은 웹 화면이라 유튜브나 인스타그램이 열리는 것 자체는 못 막아요. <b>휴대폰에 있는 기능을 같이 켜면 진짜로 안 열려요.</b> 한 번만 설정해 두면 돼요.</p>${IOS ? ip : AND ? gx : gx + ip}</div></details>`;
};

const lkBox = () => (lkn === 'all' && !lkLeftM() && (lkn = 25), 0) || `<div class="fmb gap" id="lkx"><div><h2>지금 잠그고 공부하기</h2><p>정한 시간을 채${lfOn() ? '우거나 오늘 순서를 다 끝낼' : '울'} 때까지 공부 화면만 열려요.</p></div><div class="row" role="group" aria-label="잠글 시간">${[25, 50, 75, 100].map(n => `<button class="chip" data-a="lkn" data-v="${n}" aria-pressed="${lkn === n}">${n}분</button>`).join('')}${lfOn() && lkLeftM() ? `<button class="chip" data-a="lkn" data-v="all" aria-pressed="${lkn === 'all'}">오늘 분량 다 할 때까지</button>` : ''}</div><div><button class="b p" data-a="lkgo">${lkn === 'all' ? '오늘 분량만큼 잠그기' : `${lkn}분 잠그기`}</button></div><div class="gap" style="gap:6px">${lkn === 'all' ? `<p>길어도 <b>${hm(lkMin())}</b>이 지나면 풀려요.</p>` : ''}<div class="row" style="justify-content:space-between;flex-wrap:nowrap"><b>분량을 끝내면 저절로 풀기</b><button class="b s sw" style="flex:none" data-a="lkf" aria-pressed="${lfOn()}" aria-label="분량을 끝내면 저절로 풀기">${lfOn() ? '켜짐' : '꺼짐'}</button></div><p class="sm">${lfOn() ? '직접 잠그면 오늘 순서를, 약속 시각에 저절로 잠기면 약속한 칸을 다 끝냈을 때 풀려요. 대충 넘기지 못하게 한 칸에 적어도 10분은 해야 해요.' : '분량을 끝내도 정한 시간을 채워야 풀려요.'}</p>${awRow()}</div><ul style="margin:0;padding-left:1.2em;display:grid;gap:6px"><li>공부 화면에 있을 때만 시간이 가요. 가만히 있으면 멈춰요.</li><li>다른 앱으로 10초 넘게 나가면 3분에서 10분씩 늘어나요. 다 합쳐 30분까지예요.</li><li>사전이나 계산기가 필요하면 <b>허용 앱</b>을 누르고 나가세요. 한 번에 ${ALM}분, 잠금마다 ${ALN}번까지는 시간이 안 늘어나요.</li><li>앱을 껐다 켜도 잠금이 그대로예요.</li><li>뽀모도로가 저절로 켜져요. 25분마다 5분, 네 번째에는 15분 쉬고, 그동안은 나가도 돼요.</li></ul>${lkPhone()}</div>`;
const LKVIEW = {
  lkhome() {
    const it = S.plan.items, t = todo(), n = total(t), row = (h, p, b) => `<div class="un re" style="grid-template-columns:minmax(0,1fr) auto"><div><h3>${h}</h3><p class="sm mu">${p}</p></div>${b}</div>`, L = S.lk, P = it.map((i, k) => [i, k]).filter(([i]) => !i.done);
    return `<section class="w gap" style="gap:28px"><div class="gap" style="gap:6px"><p class="sm mu">집중 잠금 ${L.n}분${L.x ? ` + 나가서 늘어난 ${L.x}분` : ''}</p><h1>지금은 공부만 할 수 있어요</h1><p>하나를 고르면 시간이 가기 시작해요.${lfOn() && !lkFin() ? (L.au && fmOn() ? ` 약속한 ${S.st.c.n}칸 가운데 <b>${Math.max(0, S.st.c.n - (S.st.k[L.d] || 0))}칸</b>을 더 끝내면 시간이 남아도 풀려요.` : P.length ? ` <b>오늘 순서 ${P.length}개</b>를 다 끝내면 시간이 남아도 풀려요.` : '') : ''}</p></div>
    ${P.length ? `<div><h2>오늘 순서</h2>${P.map(([i, k], j) => row(itemT(i), i.u ? `<span class="${BY[i.u].s}"><span class="nm">${nmW(BY[i.u].s)}</span></span> · 25분` : i.k === 'review' ? `${n}개 · 약 ${mint(t)}분` : i.k === 'test' ? '섞어서 10문제' : '과제', `<button class="b ${j ? 's' : 'p'}" data-a="start" data-v="${k}">시작</button>`)).join('')}</div>` : `<p class="start">${lkFin() ? `오늘 분량은 다 끝냈어요. 아주 빨리 끝내서 <b class="tn" data-lk="t">${mss(lkRest())}</b>만 더 채우면 풀려요. 틀린 문제를 다시 보세요.` : '오늘 순서는 다 끝냈어요. 남은 시간은 아래에서 골라 채우세요.'}</p>`}
    <div><h2>다른 공부</h2>${row(`영어 (${window.ENG_MOD?.engLbl?.() || 'EAP'})`, '독해·듣기·쓰기·말하기·단어·문법', '<button class="b s p" data-a="go" data-v="eng">열기</button>')}${row('모의고사', '시간을 재고 시험지 한 부를 풀어요', '<button class="b s" data-a="go" data-v="mx">열기</button>')}${row('종이로 공부하기', 'Past Papers, 노트, 교과서', '<button class="b s" data-a="go" data-v="lkpaper">열기</button>')}${row('손으로 푸는 시험형 문제', '채점 기준으로 직접 채점해요', '<button class="b s" data-a="go" data-v="hand">열기</button>')}${row('다른 단원', '원하는 단원을 골라요', '<button class="b s" data-a="go" data-v="units">열기</button>')}${ES().length ? row('쓰기', '영어로 답안 쓰기', '<button class="b s" data-a="go" data-v="write">열기</button>') : ''}${row('전공 용어 암기 (보조)', '여유 있을 때 IFY 전공 용어를 카드로 복습해요', '<button class="b s" data-a="go" data-v="words">열기</button>')}</div>
    <p class="sm mu">쉬는 시간까지 <b class="tn" data-po="t">${mss(poLeft())}</b>. 뽀모도로가 켜져 있어서 25분마다 저절로 5분, 네 번째에는 15분 쉬어요.</p>
    <div><h2>허용 앱</h2>${row('사전, 계산기 잠깐 쓰기', alN() ? `${ALM}분 안에 돌아오면 시간이 안 늘어나요 · ${alN()}번 남음` : '이번 잠금에서는 다 썼어요', `<button class="b s" data-a="lkal"${alN() ? '' : ' disabled'}>쓰고 오기</button>`)}</div>
    ${PU && lkMine() ? `<div>${awRow()}</div>` : ''}${lkPhone()}<div><button class="b s" data-a="lkask">급한 일로 그만두기</button></div></section>`;
  },
  lkpaper() { const L = S.lk; if (!L) return V.today(); return `<section class="w"><div class="study ${L.p}"><h1>종이로 공부하는 중</h1><p>이 화면을 켜 두고 종이에 푸세요. 15분마다 한 번은 화면을 눌러 주세요. 화면을 끄거나 다른 앱을 열면 나간 것으로 세요.</p><div class="row" role="group" aria-label="과목">${SK.map(s => `<button class="chip" data-a="lkp" data-v="${s}" aria-pressed="${L.p === s}">${nmW(s)}</button>`).join('')}</div><p class="num" style="font-size:clamp(56px,20vw,104px);line-height:1.1" data-lk="t">${mss(lkRest())}</p><p class="mu">끝나면 여기서 보낸 시간이 고른 과목 기록에 저절로 들어가요.</p></div></section>`; },
  lkquit() { return S.lk ? `<section class="w"><div class="study"><h1>정말 그만둘까요?</h1><p>${mss(lkRest())} 남았어요. 하기 싫은 거라면 5분만 더 해 보세요. 그만두면 기록과 주간 보고에 ‘중간에 포기’로 남아요.</p><form id="lkf" class="gap"><label class="f">아래 문장을 그대로 쓰세요<b style="font-size:20px">${LKS}</b><input id="lki" autocomplete="off" required></label><p class="sm" id="lks" role="status">1분 뒤에 버튼이 눌러져요.</p><div class="row"><button type="button" class="b p" data-a="go" data-v="lkhome">계속 공부하기</button><button class="b s" id="lkq" disabled>그만두기</button></div></form><p class="sm mu">아프거나 위급하면 기다리지 말고 그냥 화면을 닫으세요.</p></div></section>` : V.today(); },
  lkend() { const e = lke; if (!e) return V.today(); return `<section class="w"><div class="study"><h1>${e.fin ? '오늘 분량 끝! 잠금이 풀렸어요' : e.ok ? '다 채웠어요. 잠금이 풀렸어요' : '잠금이 중간에 끝났어요'}</h1><p>${e.ok ? `공부한 시간 <b>${Math.round(e.g / 60)}분</b>. ${e.o ? `${e.o}번 나가서 ${e.x}분을 더 했어요.` : '한 번도 안 나갔어요.'}` : `${e.n + e.x}분 가운데 <b>${Math.floor(e.g / 60)}분</b>을 했어요. 그만큼은 한 거예요. 다음에는 더 짧게 잡아도 괜찮아요.`}</p><div class="row"><button class="b p" data-a="go" data-v="today">오늘로</button><button class="b" data-a="go" data-v="fm">한 번 더 잠그기</button></div></div></section>`; }
};
const LACT = {
  lkf() { S.lf = lfOn() ? 0 : 1; if (S.lf === 0 && lkn === 'all') lkn = 25; save(); const y = scrollY; render(); scrollTo(0, y); app.querySelector('[data-a=lkf]')?.focus({ preventScroll: true }); },
  lkn(v) { lkn = v === 'all' ? v : +v; lkPh = app.querySelector('#lkx details')?.open ? 1 : 0; const y = scrollY; render(); scrollTo(0, y); app.querySelector(`[data-a=lkn][data-v="${v}"]`)?.focus({ preventScroll: true }); },
  lkgo() { if (S.lk) return go('lkhome'); try { if (matchMedia('(min-width:900px)').matches) document.documentElement.requestFullscreen?.().catch(() => {}); } catch (e) {} lkBegin(lkMin()); lkPh = 0; go('lkhome'); },
  lkp(v) { S.lk.p = v; save(); render(); app.querySelector(`[data-a=lkp][data-v=${v}]`)?.focus({ preventScroll: true }); },
  lkal() { const L = S.lk; if (!L || L.bu || lkm || !alN()) return; L.an = (L.an || 0) + 1; L.al = Date.now() + ALM * 6e4; lkm = { k: 'al' }; save(); lkKeep(); if (ses) lkBarDraw(); else render(); lkPop(); },
  lkask() { lkq = Date.now(); go('lkquit'); }
};
const lkQuitT = () => { const b = document.getElementById('lkq'); if (!b) return; const l = Math.ceil(LKW - (Date.now() - lkq) / 1000); b.disabled = l > 0; const t = l > 0 ? `${l}초 뒤에 버튼이 눌러져요.` : '이제 누를 수 있어요.', s = document.getElementById('lks'); if (!s.dataset.e && s.textContent !== t) s.textContent = t; };
function lkGive() { const s = document.getElementById('lks'); if (Date.now() - lkq < LKW * 1000) return; if (document.getElementById('lki').value.trim().replace(/\s+/g, ' ') !== LKS) { s.dataset.e = 1; s.textContent = '문장이 달라요. 그대로 써 주세요.'; return; } lkEnd(0); }
function lkLoad() { // 껐다 켰을 때. 이 기기에 남은 진행이 더 새것이면 그것을 쓴다
  lkRdy = 1; if (!S.lk) return lkKeep(); try { const o = JSON.parse(localStorage.getItem(DEV_LK)); if (o && o.id === S.lk.id) { if (o.g > S.lk.g) { S.lk.g = o.g; S.lk.pg = o.pg || S.lk.pg; } S.lk.a = Math.max(S.lk.a, o.a); } } catch (e) {} lkA = Date.now(); lkSeen(); lkWake();
}
for (const e of ['pointerdown', 'keydown', 'input', 'wheel', 'touchmove']) addEventListener(e, () => { act = Date.now(); }, { passive: true, capture: true });
document.addEventListener('paste', e => { if (e.target.id === 'lki') e.preventDefault(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden) { awBack(); brkBack(); lkCome(); } else brkGo(); if (!S.lk) return; if (document.hidden) { awGo(); lkKeep(); save(); } else { lkSeen(); lkWake(); } });
addEventListener('pagehide', () => { brkGo(); });
// 돌아왔다. 같은 계정의 다른 기기가 있으면 그 기기에서 공부한 것을 먼저 받고(많아야 4초) 따진다
function lkCome() { if (!S.lk && !fmOn() || !canCloud || noW || !dbRef || navigator.onLine === false || Object.keys(S.vv || {}).length < 2) return; const t = syT = Date.now() + 4000; pull(1).finally(() => { if (syT === t) syT = 0; lkSeen(); if (!ses && fmMiss().length) svDraw(); }); }
// 화면의 시계는 모두 여기서 그린다. 손을 대고 있거나 스크롤하는 동안에는 브라우저가 타이머를 미루기도 해서, 그때는 화면을 그리는 순서(requestAnimationFrame)와 손의 움직임으로도 돌린다
let btT = 0, btH = 0, btA = 0, btR = 0;
const tx = (e, t) => { if (e && e.textContent !== t) e.textContent = t; };
function beat() {
  const T = Date.now(); if (T - btT < 200 && T >= btT) return; btT = T;
  lkTick(); lkQuitT(); tx(document.getElementById('lkbt'), mss(Math.max(0, ((lkm && lkm.k === 'al' && S.lk ? S.lk.al : buOf()) - Date.now()) / 1000))); if(buOf())tx(document.getElementById('unitRest')||document.getElementById('restTop'),restText()); poTxt(); clock(); clock2();
  updateExamClock();
}
setInterval(beat, 250);
const btGo = () => { if (Date.now() - btA > (btH ? 6e4 : 1500)) { btR = 0; return; } btR = requestAnimationFrame(btGo); beat(); };
for (const k of ['pointerdown', 'touchstart', 'touchmove', 'pointerup', 'pointercancel', 'touchend', 'touchcancel', 'scroll', 'wheel', 'click']) addEventListener(k, e => { btA = Date.now(); if (/down|start/.test(k)) btH = 1; else if (/^touch(end|cancel)|pointerup/.test(k) || k === 'pointercancel' && e.pointerType === 'mouse') btH = 0; if (!btR) btR = requestAnimationFrame(btGo); if (/move|scroll|wheel/.test(k)) beat(); }, { passive: true, capture: true });
document.addEventListener('visibilitychange', () => { btR = 0; btH = 0; });
/* ---------- 뽀모도로 ----------
   25분 공부하고 5분, 네 번째에는 15분 쉰다. 단원이나 복습에 들어가면 저절로 가고 나오면 멈춘다. 강제 모드에서는 잠근 때부터 저절로 간다. S.po: {mute 소리 끔}
   pm: 이 기기의 진행 {d 날, g 이번 25분에서 지난 초, n 오늘 끝낸 수, c 이어서 끝낸 수, k 지금 하는 공부, w 쉰 뒤로 공부한 초, t 마지막으로 센 때, bs bu 쉬는 시간의 시작과 끝}. 5분 넘게 떠났다 오면 이미 쉰 것이라 25분부터 다시 센다. 잠금 중에는 잠금이 센 시간만 가고 쉬는 시간은 S.lk.bu를 쓴다.
   새 공부(k가 바뀜)를 시작하면 25분부터 센다. 하던 것을 이어 하면 이어서 센다. 짧은 단원을 여러 개 이어 해도 쉴 수 있게, w가 25분을 넘은 채로 하나를 끝내면 그때 쉰다 */
const PMW = 1500, PMB = 300, PML = 900, PMI = 6e5; let pm = { d: '', g: 0, w: 0, k: '', n: 0, c: 0, t: 0, bs: 0, bu: 0 }, pmA = null;
try { pm = { ...pm, ...JSON.parse(localStorage.getItem(DEV_PO) || '{}') }; } catch (e) {}
if (devOn && pm.bs && pm.bu <= Date.now()) pm = { ...pm, bs: 0, bu: 0, unit: 0, shortUnit: 0, ntSent: 0 };
const poOn = () => !!S.lk || !!ses && ses.k !== 'place', poKeep = () => { try { localStorage.setItem(DEV_PO, JSON.stringify(pm)); } catch (e) {} };
const poDay = () => { if (pm.d !== day()) { pm.d = day(); pm.n = pm.c = 0; } };
const poSet = () => { const k = ses ? ses.step === 'end' ? 'end' : ses.k + ':' + (ses.u || ses.s || '') : S.lk && view !== 'lkhome' ? view : ''; if (k && k !== pm.k) { pm.k = k; pm.g = 0; } };
const poLeft = () => (poSet(), Math.max(0, PMW - (Date.now() - pm.t > PMB * 1000 && !pm.bs ? 0 : pm.g))), buOf = () => S.lk ? S.lk.bu : pm.bu;
const poHold = () => ses ? ses.k === 'test' && ses.step !== 'end' : mxOn() || view === 'hand' && !!S.hv && S.hv.st === 'do' && !S.hv.off || view === 'write' && wr.t1 > Date.now(); // 시간을 재는 시험 중에는 끊지 않고 끝나면 쉰다
// IEN_SAFE19_V1: 시험 시작 전 준비 시간과 영어 시험의 쉬는 시간에는 집중 시간을 세지 않는다
const exHold19 = () => !!cancelPrep || !ses && (view === 'eng' || view === 'mx') && !!window.ENG_MOD?.examHold?.();
const poDone = () => { poDay(); pm.n++; pm.c++; pm.g = pm.w = 0; };
// 브라우저가 소리를 허용할 수 있게 사용자 동작 중 오디오를 준비한다.
function prepareRestSound(){
  if(S.po?.mute)return;
  try{
    pmA=pmA||new (window.AudioContext||window.webkitAudioContext)();
    if(pmA.state==='suspended'||pmA.state==='interrupted')pmA.resume().catch(()=>{});
  }catch(e){}
}
function poBeep(n){
  if(S.po?.mute)return;
  prepareRestSound();
  if(!pmA)return;
  try{
    const t=pmA.currentTime, o=pmA.createOscillator(), g=pmA.createGain();
    o.type='sine';o.frequency.value=n===2?784:520;
    g.gain.setValueAtTime(.0001,t);
    g.gain.exponentialRampToValueAtTime(n===2?.075:.04,t+.025);
    g.gain.exponentialRampToValueAtTime(.0001,t+(n===2?.78:.25));
    o.connect(g).connect(pmA.destination);o.start(t);o.stop(t+.82);
    o.onended=()=>{o.disconnect();g.disconnect();};
  }catch(e){}
}
const brkArm = () => { if (qt) return; /* IEN_SAFE4_V1 */ if (S.lk || !pm.bs || pm.bu <= Date.now() || !ntOn()) return; return inPut('brk', { id: pm.bs, at: pm.bu, t: '쉬는 시간이 끝났어요', b: pm.unit ? '다음 공부를 시작할 시간이에요.' : '다시 공부할 시간이에요.' }); };
const brkGo = () => { if (qt) return; if (S.lk || !pm.bs || pm.bu <= Date.now() || !ntOn() || !PU || !ntL().ep || LS('oreumak-brk-out') === pm.bu) return; const T = Date.now(), t = [pm.bu], o = { ep: ntL().ep, k: T, t }; LS('oreumak-brk-out', pm.bu); awPost('/away', { k: T, t }); try { fetch(PU + '/away', { method: 'POST', body: JSON.stringify(o), keepalive: true }).catch(() => {}); } catch (e) {} brkArm(); };
const brkBack = () => { if (qt) return; const had = LS('oreumak-brk-out'); if (!had) return; try { localStorage.removeItem('oreumak-brk-out'); } catch (e) {} const now = Date.now(); inPut('bk', now); navigator.serviceWorker?.ready?.then(g => g.getNotifications({ tag: 'rest' })).then(L => L.forEach(x => x.close())).catch(() => {}); if (!S.lk && PU && ntL().ep) try { fetch(PU + '/back', { method: 'POST', body: JSON.stringify({ ep: ntL().ep, k: now }), keepalive: true }).catch(() => {}); } catch (e) {} };
const brkClear = () => { if (qt) return; inPut('brk', null); brkBack(); };
function poBreak(unit=false){
  if(pm.bs||buOf()||lkm)return;
  const T=Date.now(),cycle=!unit||pm.w>=PMW||pm.g>=PMW;
  if(cycle)poDone();else poDay();
  pm.unit=unit?1:0;pm.shortUnit=cycle?0:1;
  pm.bs=T;pm.bu=T+(cycle&&pm.c%4===0?PML:PMB)*1000;pm.ntSent=0;
  if(S.lk){S.lk.bu=pm.bu;save();lkKeep();}
  poKeep();
  if(!S.lk)brkArm();
  if(!unit)poBeep(1);
  if(!unit||S.lk)lkPop();
}
const inlineRest=()=>!!(pm.unit&&pm.bs&&!S.lk);
function restBar(){
  if(!inlineRest())return;
  const top=app.querySelector('.top .w');
  if(!top)return;
  top.style.flexWrap='wrap';
  const e=top.querySelector('#clock');
  if(e)e.remove();
  top.insertAdjacentHTML('beforeend',`<div class="row" style="gap:8px;padding:6px 0"><span class="sm">남은 쉬는 시간</span><b class="clock" role="timer" id="unitRest">${restText()}</b><button type="button" class="b s" data-a="restSkip">그만 쉬기</button><button type="button" class="b s" data-a="restSound" aria-pressed="${!S.po?.mute}">소리 ${S.po?.mute?'꺼짐':'켜짐'}</button></div>`);
}
const restText=()=>penFmt(1000*Math.ceil(Math.max(0,buOf()-Date.now())/1000));
// 쉬는 시간이 끝났다. 쉰 만큼 이번 공부의 시작을 뒤로 민다
function poRest() { const T = Date.now(), d = pm.bs ? Math.min(T, pm.bu || T) - pm.bs : 0; if (d > 0) { if (ses&&!pm.unit) ses.t0 += d; if (S.tm) { S.tm.t0 += d; save(); } } if(pm.shortUnit && d>=PMB*1000)pm.g=pm.w=0; pm.unit=pm.shortUnit=pm.ntSent=0; pm.bs = pm.bu = 0; pm.t = T; poKeep(); brkClear(); }
let poT = Date.now(); document.addEventListener('visibilitychange', () => { poT = Date.now(); }); // 마지막으로 본 시각. 화면을 떠나 있던 시간은 안 센다
function poTick(dt) { // dt: 잠금이 센 초. 잠금이 없으면 여기서 센다. 타이머가 밀렸어도 1분까지는 지난 만큼 다 센다
  const T = Date.now(), pt = Math.min(60, Math.max(0, (T - poT) / 1000)); poT = T; if (pm.bs && !S.lk) { if (pm.bu <= T) { if (document.hidden) { if (ntOn() && (!PU || navigator.onLine === false) && !pm.ntSent) { pm.ntSent = 1; poKeep(); navigator.serviceWorker?.ready?.then(g => g.showNotification('쉬는 시간이 끝났어요', { body: pm.unit ? '다음 공부를 시작할 시간이에요.' : '다시 공부할 시간이에요.', tag: 'rest', icon: 'icon-512.png', badge: 'icon-180.png', lang: 'ko', data: { u: '-' }, renotify: true })).catch(() => {}); } return; } const old = T - pm.bu > 6e5, unit=inlineRest(); poRest(); if(unit){ if(!old)poBeep(2); act=T; if(ses?.step==="end"){ses.restEnded=true;render();} return; } if (!old) { lkm = { k: 'back' }; poBeep(2); } act = T; lkPop(); } return; }
  if (document.hidden || lkm || S.lk && S.lk.bu) return; if (exHold19()) { if (T - pm.t <= PMB * 1000) pm.t = T; return; } const gap = (T - pm.t) / 1000;
  if (!poOn()) { if (pm.g >= PMW && gap < PMB && !poHold()) poBreak(); return; } // 시험을 보느라 미룬 쉬는 시간
  if (dt === undefined && T - act > PMI) return; // 10분 동안 손을 안 대면 멈춘다
  poDay(); poSet(); if (gap > PMB) { pm.g = pm.w = 0; if (gap > 1800) pm.c = 0; } const q = dt === undefined ? pt : dt; pm.t = T; pm.g = Math.min(PMW, pm.g + q); pm.w += q; if ((pm.g >= PMW || pm.w >= PMW && ses && ses.step === 'end' || pm.w >= PMW * 2) && !poHold()) return poBreak(); poKeep();
}
const poTxt = () => { const t = mss(poLeft()); document.querySelectorAll('[data-po=t]').forEach(e => { e.textContent = t; }); };
/* IEN_SAFE42_V1: 뒤로 가기, 다른 주소, 새로고침으로 이 페이지를 떠났다 오면 떠나 있던 시간은 시험과 풀이 시간에서 뺀다.
   화면을 끄거나 다른 앱을 잠깐 보는 것은 종이에 푸는 중일 수 있어서 시간이 그대로 간다.
   left42: 떠난 때. 페이지가 통째로 닫혔다 다시 열리면 LFK에 적어 둔 때로 센다(S.mx와 S.hv는 같은 탭에서 이어진다) */
let left42 = 0; const LFK = devOn ? 'oreumak-left-dev' : 'oreumak-left';
const leave42 = () => { try { S.mx?.st === 'do' || S.hv?.st === 'do' ? sessionStorage.setItem(LFK, Date.now()) : sessionStorage.removeItem(LFK); } catch (e) {} };
function shift42(d) { // 재던 시간이 하나라도 있었으면 1
  if (!(d > 0)) return 0; let n = 0;
  if (S.mx?.st === 'do') { S.mx.t0 += d; n = 1; }
  if (S.hv?.st === 'do') { S.hv.t0 += d; if (S.hv.pAt) S.hv.pAt += d; else n = 1; }
  if (n) save();
  if (ses && ses.step !== 'end') { ses.t0 += d; n = 1; }
  for (const x of [hr, pz, tf, cz]) if (x && x.t0) x.t0 += d;
  if (cancelPrep) { prep42?.(d); n = 1; }
  return n;
}
function back42() {
  if (!left42) return 0; const T = Date.now(), d = Math.max(0, T - left42); left42 = 0; hidT = 0; poT = act = T;
  try { sessionStorage.removeItem(LFK); } catch (e) {}
  return shift42(d);
}
function boot42() { // 페이지가 새로 열렸을 때
  let t = 0; try { t = +sessionStorage.getItem(LFK) || 0; sessionStorage.removeItem(LFK); } catch (e) {}
  if (t && shift42(Date.now() - t)) setTimeout(() => window.toast('나가 있던 시간은 빼고 이어서 재요.'), 600);
}
addEventListener('pagehide', () => { left42 = Date.now(); leave42(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) leave42(); else if (!left42) try { sessionStorage.removeItem(LFK); } catch (e) {} });
addEventListener('pageshow', e => {
  if (!e.persisted) { left42 = 0; return; }
  const n = back42(); app.inert = !!document.querySelector('#lvp,#lkp,#ptp,#fop,#rpp');
  if (!ses && !mxOn() && !hvOn() && !wrOn() && !lvMsg() && S.cfg && !document.querySelector('#lvp,#lkp,#ptp,#fop,#rpp,#p5p') && !rfDirty()) { const y = scrollY; render(); scrollTo(0, y); }
  arm42(); clock(); clock2(); updateExamClock(); if (n) window.toast('나가 있던 시간은 빼고 이어서 재요.');
});
let hidT = 0; document.addEventListener('visibilitychange', () => { if (!document.hidden) back42(); const T = Date.now(); if (document.hidden) { hidT = T; return; } const d = hidT ? T - hidT : 0; hidT = 0; if (d > PMB * 1000 && ses && ses.k !== 'test' && !pm.bs && !(S.lk && S.lk.bu)) ses.t0 += d; }); // 공부 화면을 켠 채 5분 넘게 떠났다 오면 그 시간은 공부한 시간에서 뺀다
const PACT2 = {
  restSkip(){if(inlineRest()){poRest();act=Date.now();render();}},
  restSound(){ACT.posnd();if(!S.po.mute)poBeep(2);render();},
  setgo() { go('settings'); }, thtog() { thApply(thIsDark() ? 'light' : 'dark'); const y = scrollY; render(); scrollTo(0, y); }, thset(v) { thApply(v); const y = scrollY; render(); scrollTo(0, y); app.querySelector(`[data-a=thset][data-v="${v}"]`)?.focus({ preventScroll: true }); },
  posnd() { S.po = { ...S.po, mute: S.po && S.po.mute ? 0 : 1 }; save(); }
};
// 만든 사람: 첫 설정 화면과 오늘 화면의 맨 위, 모든 화면의 아래(index.html)에 보인다
const BYL = '<p class="byl"><img src="icon.svg" alt="" width="46" height="46"><span>IEN 32기 학생들을 위한 비공식 공부 어플입니다.<br><b>제작자: IEN 32기 홍준영</b></span></p>';
// IEN_SAFE21_V1: 새 DEV는 지난 DEV의 쉬는 시간, 25분 타이머, 잠금을 이어받지 않는다
function devClock21() {
  for (const k of ['ienpo-dev', 'ienlock-dev']) localStorage.removeItem(k);
  const e = LS('oreumak-eng-dev'); if (e) LS('oreumak-eng-dev', { ...e, kanSec: 1500, kanPhase: 'study', kanSprint5: false });
}
/* 심화 수학 모드: 정해진 계정으로 로그인했을 때만 들어가는 칸이 보인다. 기록은 저장 칸과 온라인 문서를 모두 따로 쓴다 */
const advHas = () => !ADV && !devOn && !!FBK && !!fbMe() && !!window.IEN_ADV?.me();
const advNote = () => !advHas() || S.lk || S.mx ? '' : `<div class="ppn" id="advn"><div><p><b>심화 수학 모드</b></p><p>Technical Maths와 Further Maths를 따로 공부해요. 기록도 따로 쌓여요.</p></div><div class="row"><button type="button" class="b p" data-a="advon">들어가기</button></div></div>`;
const advBar = () => !ADV ? '' : `<div id="advbar" style="background:#3b2a78;color:#fff;padding:calc(8px + var(--nt)) 12px 8px;font-size:14px"><div class="w" style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap"><b>심화 수학 모드</b><button type="button" class="b s" style="padding:6px 12px;font-size:13px;background:#fff;color:#3b2a78;border-color:#fff;font-weight:700" data-a="advoff">일반 모드로 돌아가기</button></div></div>`;
const advMove = async (on, to = 'today') => { // 올릴 것이 있으면 먼저 올리고(길어야 4초) 화면을 새로 연다
  if (S.lk || ses || on && S.mx) return; window.ENG_MOD?.pauseKan?.(); save(); wrLocal(); mirror(1); clearTimeout(pushT);
  if (canCloud && !noW && S.rev > (sy() || 0)) await Promise.race([push(), new Promise(r => setTimeout(r, 4000))]);
  try { if (on) sessionStorage.setItem(IEN_ADV.KEY, '1'); else sessionStorage.removeItem(IEN_ADV.KEY); sessionStorage.removeItem('oreumak-re'); sessionStorage.setItem('oreumak-top', '1'); history.scrollRestoration = 'manual'; history.replaceState(null, '', location.pathname + location.search + (to === 'today' ? '#today' : '#nt-' + to)); } catch (e) { return; }
  document.body.classList.remove('rdy'); location.reload();
};
let devTap = 0, devTapT = 0, devOpen = 0;
/* === DEV_POLISH_CHICKEN === */
document.addEventListener('click', e => {
  if (!e.target.closest?.('footer .w>p:first-child')) return;
  if (ADV) return; const T = Date.now(); if (T - devTapT > 3500) devTap = 0; devTapT = T;
  if (++devTap < 7) return; devTap = 0;
  if (devOn) { devOpen = devOpen ? 0 : 1; render(); if (devOpen) scrollTo({ top: 0, behavior: 'smooth' }); return; }
  const pw = prompt('DEV 비밀번호를 입력하세요.');
  if (pw === null || hsh(pw.trim().toLowerCase()) !== '1991mg6') return;
  window.ENG_MOD?.pauseKan?.(); try { const r = LS('oreumak'); const d = r && r.v ? cp(r) : cp(S); d.lk = null; LS('oreumak-dev', d); devClock21(); sessionStorage.setItem('oreumak-dev-on', '1'); sessionStorage.setItem('oreumak-top', '1'); localStorage.removeItem('oreumak-dev-on'); history.scrollRestoration = 'manual'; } catch (e) {}
  document.body.classList.remove('rdy');
  scrollTo(0, 0);
  location.reload();
});
const DEV_PRE = [['IM·경제·경영', ['math', 'econ', 'biz']], ['TM·FM·화학', ['tech', 'fm', 'chem']], ['TM·화학·생물', ['tech', 'chem', 'bio']], ['IM·화학·생물', ['math', 'chem', 'bio']]];
const devNm = s => ({ math: 'IM', tech: 'TM', fm: 'FM' }[s] || SUBJECTS[s].ko.replace(/\(.*/, ''));
/* === DEV_AUDIT_FIX_V2 === *//* === DEV_STICKY_BAR === */
const devBar = () => !devOn ? '' : `<div id="devbar" style="background:#1d2b4f;color:#fff;padding:calc(8px + var(--nt)) 12px 8px;font-size:13px;position:sticky;top:0;z-index:11;border-bottom:2px solid #f59e0b;box-shadow:0 4px 14px rgba(0,0,0,.22);touch-action:manipulation"><div class="w" style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap"><b>DEV 모드 · 내 공부 기록 보호 중</b><div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="b s" style="padding:4px 10px;font-size:12px;background:#ffd93b;color:#1d2b4f;border-color:#ffd93b;font-weight:700" data-a="devrep">성장 리포트 예시</button><button type="button" class="b s" style="padding:4px 10px;font-size:12px" data-a="devtog">${devOpen ? '도구 닫기' : '도구 열기'}</button><button type="button" class="b s" style="padding:4px 10px;font-size:12px;background:#ef4444;color:#fff;border:0" data-a="devoff">내 공부로 돌아가기</button></div></div>${!devOpen ? '' : `<div class="w" style="margin-top:8px;padding-top:8px;border-top:1px solid rgba(255,255,255,.2);display:grid;gap:8px"><div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center"><span style="opacity:.8">과목 프리셋:</span>${DEV_PRE.map(([t, a]) => `<button type="button" class="b s" style="padding:4px 8px;font-size:12px" data-a="devsub" data-v="${a.join(',')}">${t}</button>`).join('')}</div><div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center"><span style="opacity:.8">개별 과목(3개):</span>${ALLS.map(s => `<button type="button" class="b s" style="padding:4px 8px;font-size:12px;${SK.includes(s) ? 'background:#f59e0b;color:#111;border-color:#f59e0b' : ''}" data-a="devpick" data-v="${s}">${devNm(s)}</button>`).join('')}</div><div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center"><span style="opacity:.8">빠른 테스트:</span><button type="button" class="b s" style="padding:4px 8px;font-size:12px" data-a="devbrk" data-v="0">쉬는 시간 10초(팝업)</button><button type="button" class="b s" style="padding:4px 8px;font-size:12px" data-a="devbrk" data-v="1">단원 휴식 10초</button><button type="button" class="b s" style="padding:4px 8px;font-size:12px" data-a="devbrk" data-v="off">쉬는 시간 끄기</button><button type="button" class="b s" style="padding:4px 8px;font-size:12px" data-a="devrst">테스트 기록 초기화</button></div><div style="font-size:12px;opacity:.85">화면: ${esc(view)} · 과목: ${SK.join(', ')} · 알림: ${ntOn() ? '켜짐' : '꺼짐'} · 푸시서버: ${PU ? '연결됨' : '없음'}</div></div>`}</div>`;
const DEVACT = {
  advon(v, b) { if (!advHas()) return; if (b) b.disabled = true; advMove(1); }, advoff(v, b) { if (!ADV) return; if (b) b.disabled = true; advMove(0); },
  devtog() { devOpen = devOpen ? 0 : 1; render(); },
  devoff() { window.ENG_MOD?.pauseKan?.(); for (const k of ['oreumak-dev-on', 'oreumak-dev', 'oreumak-wr-dev', 'ienpo-dev', 'ienlock-dev', 'oreumak-pl-dev', 'oreumak-eng-dev', 'oreumak-eng-dev-mock']) try { localStorage.removeItem(k); } catch (e) {} try { sessionStorage.removeItem('oreumak-dev-on'); sessionStorage.removeItem('oreumak-re'); sessionStorage.setItem('oreumak-top', '1'); history.scrollRestoration = 'manual'; history.replaceState(null, '', location.pathname + location.search + '#today'); } catch (e) {} document.body.classList.remove('rdy'); scrollTo(0, 0); location.reload(); },
  devsub(v) { const a = v.split(','); if (!subsOk(a)) return; if (!S.cfg) S.cfg = { subs: a, cur: {}, tar: {}, adj: {}, ex: {}, deg: 'none', sem: 1 }; else S.cfg.subs = a; S.mx = null; S.hv = null; useSubs(); replan(); save(); ses = null; render(); },
  devpick(v) {
    if (!SUBJECTS[v]) return;
    let a = (S.cfg && subsOk(S.cfg.subs) ? S.cfg.subs : SK).slice();
    if (a.includes(v)) return;
    if (v === 'math' && a.includes('tech')) a[a.indexOf('tech')] = 'math';
    else if (v === 'tech' && a.includes('math')) a[a.indexOf('math')] = 'tech';
    else a = [v, a[0], a[1]];
    if (!subsOk(a)) return;
    if (!S.cfg) S.cfg = { subs: a, cur: {}, tar: {}, adj: {}, ex: {}, deg: 'none', sem: 1 }; else S.cfg.subs = a;
    S.mx = null; S.hv = null; useSubs(); replan(); save(); ses = null; render();
  },
  devbrk(v) {
    if (v === 'off') {
      if (pm.bs) poRest();
      if (S.lk && S.lk.bu) { S.lk.bu = 0; save(); lkKeep(); }
      if (ses && ses._devRest) ses = null;
      lkm = null; lkPop(); render(); return;
    }
    const T = Date.now(), unit = v === '1';
    if (pm.bs) poRest();
    pm.unit = unit ? 1 : 0; pm.shortUnit = 0; pm.bs = T; pm.bu = T + 10000; pm.ntSent = 0;
    if (S.lk) { S.lk.bu = pm.bu; save(); lkKeep(); }
    poKeep(); if (!S.lk) brkArm();
    if (!unit || S.lk) lkPop();
    else {
      const uid = (ses && ses.u && BY[ses.u]) ? ses.u : (UNITS[0] && UNITS[0].id);
      if (uid) ses = { k: 'learn', u: uid, idx: -1, lv: 2, step: 'end', qs: [1, 2, 3, 4, 5], i: 5, n: 5, m: 5, t0: T, _devRest: 1 };
      render(); scrollTo(0, 0);
    }
  },
  devrep() {
    if (!S.cfg) { S.cfg = { subs: SK.slice(), cur: {}, tar: {}, adj: {}, ex: {}, deg: 'none', sem: 1, max: 8, lv0: 3, fix: 0, base: 0, ebase: 1, easy: 1, rng: 'all', gb: {} }; try { useSubs(); } catch (e) { console.error('devrep useSubs0:', e); } }
    S.cfg.cur = S.cfg.cur || {}; S.cfg.tar = S.cfg.tar || {}; S.cfg.adj = S.cfg.adj || {}; S.cfg.ex = S.cfg.ex || {}; S.cfg.gb = S.cfg.gb || {};
    if (!S.cfg.max) S.cfg.max = 8; if (!S.cfg.rng) S.cfg.rng = 'all'; if (!S.cfg.deg) S.cfg.deg = 'none';
    S.lk = null; lkm = null; S.mx = null; S.hv = null; ses = null; devOpen = 0;
    S._devDemo = 1;
    S.born = day(-35);
    S.units = {}; S.stat = {}; S.cards = {}; S.hq = {}; S.wr = {};
    S.mxh = []; S.tests = []; S.snaps = []; S.wrong = {}; S.hl = {}; S.pp = [];
    const profiles = [
      { cur: 'C', tar: 'A*', curve: [53, 58, 63, 68, 72], mock: [54, 64, 73], hand: [58, 70] },
      { cur: 'D', tar: 'A',  curve: [45, 51, 56, 61, 65], mock: [48, 59, 66], hand: [52, 65] },
      { cur: 'C', tar: 'A',  curve: [55, 60, 66, 71, 76], mock: [58, 69, 77], hand: [62, 75] }
    ];
    const snapDays = [-28, -21, -14, -7, -2];
    const snapWhys = ['주간 자동 기록', '모의고사 1회차', '손풀이 채점 완료', '모의고사 2회차', '주간 자동 기록'];
    SK.forEach((s, idx) => {
      const pf = profiles[idx % profiles.length];
      S.cfg.cur[s] = pf.cur; S.cfg.tar[s] = pf.tar;
      const U = UNITS.filter(u => u.s === s && u.sem);
      const doneN = Math.max(3, Math.round(U.length * 0.58));
      U.forEach((u, i) => {
        if (i < doneN) {
          const accV = i < 2 ? 0.62 : 0.84;
          S.units[u.id] = { ok: 1, best: accV, n: 2, rs: i % 3 + 1, rd: day(5 + (i % 7)), at: day(-20 + (i % 15)) };
          const tot = 8 + (i % 5), right = Math.round(tot * accV);
          S.stat[u.id] = [tot, right];
        } else if (i < doneN + 2) {
          S.units[u.id] = { ok: 0, best: 0.55, n: 1, rs: 0, rd: day(1), at: day(-2) };
          S.stat[u.id] = [6, 3];
        }
        // Wrong traps on first 2 units + 1 in-progress unit
        if ((i === 0 || i === 1 || i === doneN) && u.q && u.q.length) {
          const wn = Math.min(u.q.length, i === 0 ? 3 : 2);
          for (let q = 0; q < wn; q++) S.wrong[u.id + ':' + q] = { due: day(0), step: 0, n: 2 };
        }
        // Vocab SRS cards
        if (i < Math.min(U.length, 6) && u.terms && u.terms.length) {
          u.terms.slice(0, 4).forEach((_, ti) => {
            const strong = !(i < 2 && ti === 0);
            S.cards['v:' + u.id + ':' + ti] = [day(strong ? 7 : 0), strong ? 3 : 0, strong ? 3 : 1];
          });
        }
        // Graph SRS cards (real key format: g:<graphKey>:<sceneIdx>)
        const gs = typeof ug === 'function' ? ug(u) : [];
        gs.slice(0, 2).forEach((gk, gi) => {
          const gObj = GRAPHS[gk]; if (!gObj || !gObj.s?.length) return;
          const scIdx = gObj.s.length > 1 ? 1 : 0;
          const strong = !(i < 2 && gi === 0);
          S.cards['g:' + gk + ':' + scIdx] = [day(strong ? 7 : 0), strong ? 3 : 0, strong ? 3 : 1];
        });
      });
      // Mocks
      pf.mock.forEach((pc, mi) => {
        S.mxh.push({ d: day(-22 + mi * 9), s, r: '1', h: 0, m2: 'std', g: pc, m: 100 });
      });
      S.tests.push({ d: day(-16), s, n: 10, r: Math.round(pf.mock[0] / 10) });
      S.tests.push({ d: day(-5), s, n: 10, r: Math.round(pf.mock[2] / 10) });
      // Sample Past Paper (실제 기출 1회)
      S.pp.push({ id: 'devpp-' + s, s, n: '2025 Past Paper 1 (예시)', d: day(-4), done: day(-4), qs: [{ n: '1', m: 20, g: Math.round(20 * pf.mock[2] / 100), u: U[0]?.id || '', c: '', ok: 1 }, { n: '2', m: 20, g: Math.round(20 * (pf.mock[2] - 4) / 100), u: U[1]?.id || '', c: '', ok: 0 }] });
      // Hand-written exams (safe guard)
      try {
        const hids = HQK().filter(id => HQ[id] && HQ[id].s === s).slice(0, 2);
        hids.forEach((id, hi) => {
          const M = Math.max(1, hsum(HQ[id])), sc = Math.round(M * pf.hand[hi % pf.hand.length] / 100);
          S.hq[id] = { n: 1, d: day(-15 + hi * 10), h: [[day(-15 + hi * 10), sc]] };
          if (hi === 0 && HQ[id].p?.[0]?.c?.length) S.hl[id + '.0'] = { l: [0], due: day(1), s: 0 };
        });
      } catch (e) { console.error('devrep hq:', e); }
      // Writing checklists (safe guard)
      try {
        const ess = (typeof ESSAYS !== 'undefined' ? ESSAYS : []).filter(x => x && x.s === s).slice(0, 2);
        ess.forEach((x, ei) => {
          S.wr[x.id] = { d: day(-10 + ei * 5), p: 1, ck: ei ? [0, 1, 2, 3] : [0, 1, 2] };
        });
      } catch (e) { console.error('devrep wr:', e); }
      // 5-week timeline snapshots
      snapDays.forEach((dd, si) => {
        const p = pf.curve[si];
        S.snaps.push({ d: day(dd), s, p, g: band(p), w: snapWhys[si] });
      });
    });
    try { useSubs(); } catch (e) { console.error('devrep useSubs:', e); }
    try { replan(); } catch (e) { console.error('devrep replan:', e); }
    try { save(); } catch (e) { console.error('devrep save:', e); }
    repSub = 'all'; repPt = -1; go('report');
  },
  devrst() { window.ENG_MOD?.pauseKan?.(); for (const k of ['oreumak-dev', 'oreumak-wr-dev', 'ienpo-dev', 'ienlock-dev', 'oreumak-pl-dev', 'oreumak-eng-dev', 'oreumak-eng-dev-mock']) try { localStorage.removeItem(k); } catch (e) {} try { sessionStorage.removeItem('oreumak-re'); sessionStorage.setItem('oreumak-top', '1'); history.scrollRestoration = 'manual'; } catch (e) {} document.body.classList.remove('rdy'); scrollTo(0, 0); location.reload(); },
  devfix(v) {
    if (devOn) return;
    if (v === 'bak') {
      const bi = cleanBakIdx(); if (bi < 0) return;
      let o; try { o = JSON.parse(BAK[bi].s); } catch (e) { return; }
      const r = S.rev, vv = S.vv; delete o._devDemo; o.rz = Date.now(); o.rev = Math.max(Date.now(), r + 1); o.vv = vv;
      adopt(o); save(); if (canCloud && !noW) { pushN = 0; push(); } render(); scrollTo(0, 0); return;
    }
    if (v === 'rst') {
      bakPut(S, '예시 진도 지우기 전');
      const o = S; S = fresh(); S.rev = Math.max(Date.now(), (o.rev || 0) + 1); S.rz = Date.now();
      if (o.ng) S.ng = o.ng; if (o.cfg) S.cfg = cp(o.cfg); S.level = o.level || 3;
      if (o.rd) S.rd = cp(o.rd); if (o.vr) S.vr = cp(o.vr); if (o.dn) S.dn = cp(o.dn); if (o.st) S.st = cp(o.st); if (o.aw !== undefined) S.aw = o.aw;
      for (const id in o.units || {}) if (BY[id] && !BY[id].sem) { S.units[id] = cp(o.units[id]); if (o.stat?.[id]) S.stat[id] = cp(o.stat[id]); }
      for (const k in o.seen || {}) { const uid = k.split(':')[0]; if (BY[uid] && !BY[uid].sem) S.seen[k] = o.seen[k]; }
      for (const k in o.cards || {}) { const uid = k.split(':')[1]; if (BY[uid] && !BY[uid].sem) S.cards[k] = cp(o.cards[k]); }
      SEEN = null; adopt(S); save(); if (canCloud && !noW) { pushN = 0; push(); } render(); scrollTo(0, 0);
    }
  }
};
const hasDevLeak = () => !devOn && (S._devDemo || (S.pp || []).some(p => p && /^devpp-/.test(p.id)));
const cleanBakIdx = () => { for (let i = BAK.length - 1; i >= 0; i--) { try { const o = JSON.parse(BAK[i].s); if (o && o.v && !o._devDemo && !(o.pp || []).some(p => p && /^devpp-/.test(p.id))) return i; } catch (e) {} } return -1; };
const devLeakNote = () => { if (!hasDevLeak()) return ''; const bi = cleanBakIdx(); return `<div class="ppn" id="devfixn" style="border:2px solid #f59e0b"><div><p><b>DEV 모드 예시 기록이 내 기록에 섞여 들어왔어요.</b></p><p class="sm">이전 버전에서 DEV 모드 예시를 본 뒤 자동 동기화되면서 예시 진도(18/31 등)가 섞인 거예요. 이제는 다시 안 섞이게 막아 두었고, 아래 버튼으로 바로 되돌릴 수 있어요.</p></div><div class="row">${bi >= 0 ? '<button type="button" class="b p" data-a="devfix" data-v="bak">섞이기 전 내 기록으로 복구</button>' : ''}<button type="button" class="b${bi >= 0 ? ' s' : ' p'}" data-a="devfix" data-v="rst">예시 진도 지우고 초기화 (과목 유지)</button></div></div>`; };
const thGet = () => { try { const t = localStorage.getItem('oreumak-th'); return t === 'light' || t === 'dark' ? t : 'auto'; } catch (e) { return 'auto'; } };
const thIsDark = () => { const t = thGet(); return t === 'dark' || (t === 'auto' && typeof matchMedia === 'function' && matchMedia('(prefers-color-scheme: dark)').matches); };
const thFoot = () => {
  const b = document.getElementById('thf');
  if (!b) return;
  const dk = thIsDark();
  b.textContent = dk ? '☀️ 라이트 모드로 전환' : '🌙 다크 모드로 전환';
  b.onclick = () => { thApply(thIsDark() ? 'light' : 'dark'); const y = scrollY; render(); scrollTo(0, y); };
};
const thApply = t => {
  const v = t === 'light' || t === 'dark' ? t : 'auto';
  try { if (v === 'auto') localStorage.removeItem('oreumak-th'); else localStorage.setItem('oreumak-th', v); } catch (e) {}
  if (v === 'auto') delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = v;
  const mt = document.querySelector('meta[name="theme-color"]'); if (mt) mt.setAttribute('content', thIsDark() ? '#18223f' : '#1d2b4f');
  thFoot();
};
thApply(thGet());
const thChips = () => { const t = thGet(); return `<div class="row" role="group" aria-label="화면 테마">${[['auto', '기기 설정'], ['light', '☀️ 라이트 모드'], ['dark', '🌙 다크 모드']].map(([k, l]) => `<button class="chip" data-a="thset" data-v="${k}" aria-pressed="${t === k}">${l}</button>`).join('')}</div>`; };
const setBox = () => `<div class="mock gap"><h2 style="font-size:19px">화면·단원 설정</h2><div class="gap" style="gap:8px"><p class="sm mu">화면 테마 (다크 모드 켜기·끄기)</p>${thChips()}<p class="sm mu">한 과목 집중 모드 (다 끝낼 때까지 유지)</p>${soloChips()}<p class="sm mu">공부 범위</p>${rngB()}${rng() === 'all' ? `<p class="sm mu">단원 순서</p><div class="row" role="group" aria-label="단원 순서">${[[1, '1학기 먼저'], ['mix', '1·2학기 번갈아'], [2, '2학기 먼저']].map(([k, t]) => `<button class="chip" data-a="sem" data-v="${k}" aria-pressed="${(S.cfg.sem || 1) === k}">${t}</button>`).join('')}</div>` : ''}<div class="row">${MS ? `<button class="chip" data-a="base" aria-pressed="${!!S.cfg.base}">수학은 기초부터</button>` : ''}${FE.length ? `<button class="chip" data-a="ebase" aria-pressed="${!!eb()}">경제는 기초부터</button>` : ''}${SK.filter(s => s !== MS && s !== 'econ' && B0(s).length).map(s => `<button class="chip" data-a="gbase" data-v="${s}" aria-pressed="${bOn(s)}">${bName(s)}${/^fm$/.test(s) ? '는' : '은'} 기초부터</button>`).join('')}${SK.some(k => !/^(math|tech|fm)$/.test(k)) ? `<button class="chip" data-a="easy" aria-pressed="${ez()}">단원마다 쉬운 단계 먼저${SK.some(k => /^(math|tech|fm)$/.test(k)) ? ' (수학 과목들 제외)' : ''}</button>` : ''}</div>${MS && S.cfg.base ? `<p class="sm mu">${FB.some(u => !okd(u)) ? `수학 기초 ${FB.filter(okd).length}/${FB.length}. 다 끝내면 본 과정이 이어서 나와요.` : '수학 기초를 모두 끝냈어요. 이제 본 과정이 나와요.'}</p>` : ''}${eb() && FE.some(u => !okd(u)) ? `<p class="sm mu">경제 기초 ${FE.filter(okd).length}/${FE.length}. 다 끝내면 본 과정이 이어서 나와요.</p>` : ''}${SK.filter(s => s !== MS && s !== 'econ' && bOn(s) && B0(s).some(u => !okd(u))).map(s => `<p class="sm mu">${bName(s)} 기초 ${B0(s).filter(okd).length}/${B0(s).length}. 다 끝내면 본 과정이 이어서 나와요.</p>`).join('')}${S.cfg.sem === 2 ? '<p class="sm mu">1학기말 시험이 남아 있다면 시험 전에는 ‘1학기 먼저’로 돌려 두세요.</p>' : ''}</div></div>`;
const revSplit = (t = todo()) => { const c = t.card || 0, e = (t.unit || 0) + (t.wrong || 0) + (t.core || 0); return { c, e, n: c + e, txt: c && e ? `카드 복습 ${c}개, 그 외 ${e}개` : c ? `카드 복습 ${c}개` : e ? `그 외 복습 ${e}개` : '', s: c && e ? `${e}+${c}` : String(e || c || '') }; };
const revTxt = (t = todo()) => revSplit(t).txt;
if (!document.getElementById('rv-nav-css')) { const st = document.createElement('style'); st.id = 'rv-nav-css'; st.textContent = '.rv-pc{display:inline}.rv-mo{display:none}@media(max-width:900px){.rv-pc{display:none}.rv-mo{display:inline-block}}'; document.head.appendChild(st); }
if (!document.getElementById('anki-css')) {
  const st = document.createElement('style'); st.id = 'anki-css';
  st.textContent = `
.ank-decks{display:grid;gap:8px;max-width:760px}
.ank-row{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:10px 14px;align-items:center;padding:13px 16px;border-radius:12px;background:var(--tint);border:1px solid var(--line)}
.ank-cnt{display:flex;gap:10px;font-size:14px;font-weight:700;font-variant-numeric:tabular-nums}
.ank-n{color:light-dark(#2563eb,#60a5fa)}.ank-l{color:light-dark(#dc2626,#f87171)}.ank-r{color:light-dark(#16a34a,#4ade80)}
.ank-card{min-height:210px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:28px 22px;border-radius:16px;background:var(--tint);border:1.5px solid var(--line);cursor:pointer;user-select:none;transition:transform .12s,border-color .15s}
.ank-card:active{transform:scale(.99)}
.ank-card hr{width:100%;border:0;border-top:1px dashed var(--line);margin:18px 0}
.ank-rates{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.ank-rates .b{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:10px 6px;min-height:58px;line-height:1.25}
.ank-rates .b small{font-size:12px;font-weight:500;opacity:.82}
.ank-b0{background:light-dark(#fee2e2,#3f181c);border-color:light-dark(#dc2626,#f87171);color:light-dark(#991b1b,#fecaca)}
.ank-b1{background:light-dark(#fef3c7,#3d2e0f);border-color:light-dark(#d97706,#fbbf24);color:light-dark(#92400e,#fde68a)}
.ank-b2{background:light-dark(#dcfce7,#153724);border-color:light-dark(#16a34a,#4ade80);color:light-dark(#166534,#bbf7d0)}
.ank-b3{background:light-dark(#dbeafe,#172d4d);border-color:light-dark(#2563eb,#60a5fa);color:light-dark(#1e40af,#bfdbfe)}
.ank-rates .ank-b0:hover:not(:disabled){background:light-dark(#fecaca,#522026);border-color:light-dark(#dc2626,#f87171)}
.ank-rates .ank-b1:hover:not(:disabled){background:light-dark(#fde68a,#543f14);border-color:light-dark(#d97706,#fbbf24)}
.ank-rates .ank-b2:hover:not(:disabled){background:light-dark(#bbf7d0,#1c4a30);border-color:light-dark(#16a34a,#4ade80)}
.ank-rates .ank-b3:hover:not(:disabled){background:light-dark(#bfdbfe,#1e3c66);border-color:light-dark(#2563eb,#60a5fa)}
.ank-kbd{display:none}@media(min-width:760px) and (hover:hover) and (pointer:fine){.ank-kbd{display:block}}
@media(max-width:520px){.ank-row{grid-template-columns:minmax(0,1fr) auto}.ank-row .ank-go{grid-column:1/-1;width:100%}.ank-rates{grid-template-columns:repeat(2,minmax(0,1fr))}}
`;
  document.head.appendChild(st);
}
/* === TAB_TERMS_RENAME_V1 === */
/* === NAV_PRIORITY_V1: 1순위 영어(EAP/IELTS) -> 2순위 IFY 과목 -> 3순위 전공 용어 === */
const TABS = { today: '오늘', eng: '영어', hw: '과제', review: '복습', units: '단원', mx: '모의고사', paper: '기출', write: '쓰기', graphs: '자료실', words: '용어', goal: '목표', settings: '설정' }; // IEN_SAFE23_V1: the terms tab is back
if (ADV) { delete TABS.eng; document.title = 'IEN Mate · 심화 수학'; }
// 휴대폰에서 아래로 내리면 위 메뉴를 숨기고, 위로 올리면 다시 보인다(index.html의 body.nvh)
let nvY = 0; addEventListener('scroll', () => { const y = Math.max(0, scrollY), d = y - nvY; if (Math.abs(d) < 8) return; nvY = y; document.body.classList.toggle('nvh', d > 0 && y > 200); }, { passive: true });
let tdmO = 0, fodO = 0; // 오늘 탭에서 접어 둔 칸을 펼쳤나
app.addEventListener('toggle', e => { if (e.target.id === 'tdm') tdmO = e.target.open ? 1 : 0; if (e.target.id === 'fod') fodO = e.target.open ? 1 : 0; }, true);
const nav = () => { const rv = revSplit(); return `<nav aria-label="메뉴"><div class="w"><b class="brand" data-a="home" role="button" tabindex="0" aria-label="오늘 탭 맨 위로"><img src="icon.svg" alt="" width="26" height="26">IEN Mate</b><div class="nav-tabs">${Object.entries(TABS).filter(([k]) => k !== 'write' || ES().length).map(([k, t]) => `<button data-a="go" data-v="${k}"${(view === k || k === 'today' && /^(rec|fm|lock|lap)$/.test(view) || k === 'hw' && /^(work|wguide)$/.test(view) || k === 'paper' && view === 'hand' || k === 'today' && /^(prep|how)$/.test(view) || k === 'review' && view === 'sum' || k === 'units' && view === 'hub' || k === 'goal' && view === 'report') ? ' aria-current="page"' : ''}${k === 'review' && rv.n ? ` aria-label="복습 ${esc(rv.txt)}" title="${esc(rv.txt)}"` : ''}>${t}${k === 'review' && rv.n ? `<span class="rv-pc"> ${rv.s}</span><span class="rdot rv-mo" aria-hidden="true"></span>` : k === 'today' && wkRem().length ? '<span class="rdot" role="img" aria-label="과제 알림 있음"></span>' : k === 'hw' && hwHot() ? '<span class="rdot" role="img" aria-label="급한 과제 있음"></span>' : ''}</button>`).join('')}</div><button class="rfb" data-a="refr" aria-label="새로고침" title="새로고침">${RFI}<span>새로고침</span></button></div></nav>`; };
const RFI = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11.5A8 8 0 1 0 18 17.3"/><path d="M20.5 5.5v6h-6"/></svg>';
const sel = (id, v, a) => `<select id="${id}" name="${id}">${a.map(([k, t]) => `<option value="${esc(k)}"${k === v ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select>`;
// 과목 세 개 고르기. sdr: 고르는 중인 목록. 세 개가 되면 바로 바뀐다
// 처음에는 아무것도 안 골라진 채로 시작한다
let sdr = null, smsg = '';
const pkd = () => ADV ? SK : sdr || (S.cfg || pick3 ? SK : []);
function subBox() {
  if (ADV) return '<div class="gap" id="sb3"><div><h2>심화 수학 두 과목</h2><p class="mu">Technical Maths와 Further Maths예요. 일반 모드의 과목과 기록은 그대로 있어요.</p></div></div>';
  const a = pkd(), row = (h, L) => `<div class="gap" style="gap:8px"><p class="sm mu">${h}</p><div class="row" role="group" aria-label="${h}">${L.map(s => `<button type="button" class="chip" data-a="sub3" data-v="${s}" aria-pressed="${a.includes(s)}">${/^(math|tech|fm)$/.test(s) ? SUBJECTS[s].en : `${SUBJECTS[s].ko} <span class="sm" lang="en">${SUBJECTS[s].en}</span>`}</button>`).join('')}</div></div>`;
  return `<div class="gap" id="sb3"><div><h2>공부할 과목 세 개</h2><p class="mu">IFY에서 듣는 과목을 고르세요. ${a.length === 3 ? '바꾸려면 하나를 눌러서 빼고 다른 과목을 고르세요.' : `<b>${3 - a.length}개를 더 고르세요.</b>`}</p></div>${row('수학', ['math', 'tech', 'fm'])}${row('과학', ['chem', 'bio'])}${row('사회와 경영', ['econ', 'biz'])}<p class="sm" role="status">${smsg}</p>${a.includes('fm') ? '<p class="sm mu">Further Maths는 보통 Technical Maths와 이어져 있어요. 이 조합으로 들을 수 있는지 센터에 확인하세요.</p>' : ''}${a.includes('chem') ? '<p class="sm mu">화학은 센터 실라버스에 주제 목록이 없어서, 보통의 대학 예비 과정에 맞춰 만들었어요. 수업에서 받은 범위와 꼭 비교하세요.</p>' : ''}${S.cfg ? '<p class="sm mu">과목을 바꿔도 공부 기록은 지워지지 않아요. 다시 고르면 그대로 돌아와요.</p>' : ''}</div>`;
}
function sub3(v) {
  if (ADV) return;
  const keep = [...document.querySelectorAll('#setup select,#setup input')].map(e => [e.id, e.value]); let a = pkd().slice(); smsg = '';
  const sw = { math: 'tech', tech: 'math' }[v];
  if (a.includes(v)) a = a.filter(x => x !== v); else if (sw && a.includes(sw)) { a[a.indexOf(sw)] = v; smsg = 'Integrated Maths와 Technical Maths는 함께 들을 수 없어서 바꿨어요.'; } else if (a.length >= 3) smsg = '세 개까지예요. 먼저 하나를 눌러서 빼세요.'; else a.push(v);
  if (a.length === 3 && subsOk(a)) { sdr = null; const same = a.every(x => SK.includes(x)); if (S.cfg) { S.cfg.subs = a; } else pick3 = a; useSubs(); if (S.cfg && !same) { tidy(); replan(); save(); smsg = smsg || '과목을 바꿨어요.'; } } else sdr = a;
  const y = scrollY; render(); for (const [i, x] of keep) { const e = document.getElementById(i); if (e && e.tagName === 'SELECT' ? [...e.options].some(o => o.value === x) : e) { e.value = x; if (/^cur-/.test(i)) tarFit(i.slice(4)); } } const dn = document.getElementById('degn'); if (dn) dn.innerHTML = degNote(DEG[document.getElementById('deg').value] || DEG.none); scrollTo(0, y);
  document.querySelector(`[data-a=sub3][data-v=${v}]`).focus({ preventScroll: true });
}

/* ---------- 과목별 성장 리포트 & 예상 성적 ---------- */
let repSub = 'all', repPt = -1;
const GR_MID = { U: 24, E: 37, D: 45, C: 55, B: 65, A: 75, 'A*': 85 };
const GR_CUT = { U: 0, E: 35, D: 40, C: 50, B: 60, A: 70, 'A*': 80 };
const repFam = s => /^(math|tech|fm)$/.test(s) ? 'math' : /^(chem|bio)$/.test(s) ? 'sci' : 'soc';
const repFamNm = s => repFam(s) === 'math' ? '수학' : repFam(s) === 'sci' ? '과학' : '사회';

/* ---------- 예상 등급 ----------
   시험처럼 푼 점수(기출, 모의고사, 손풀이)만 쓴다. 단원 문제, 카드, 진도는 쓰지 않는다. 첫날 단원을 다 맞혀도 등급이 떨어지거나, 시험을 한 번도 안 봤는데 A*가 나오지 않게.
   EXAM의 항목마다 따로 계산해서 실제 성적 비율로 더한다. 과제는 받은 점수를 넣기 전에는 빼고 계산한다.
   S.got {과목: {EXAM 순번: 받은 점수}}: 선생님께 받은 진짜 점수. 넣으면 예상 대신 그 점수를 쓴다 */
const GE_T = { pp: 3, std: 2, fin: 2, hand: 1.2, new: 1, weak: .6, speed: .4, test: .4 }; // 기록마다 믿을 만한 정도
const GE_R = { math: ['1', 'p1', 'p2'], tech: ['1', '2'], fm: ['1', '2'], econ: ['', 'all'], biz: ['', 'all'], chem: ['1', '', 'all'], bio: ['1', '', 'all'] }; // EXAM의 항목이 보는 범위. ''는 과제
const GE_MIN = 30; // 믿을 만한 정도 × 배점의 합이 이만큼 쌓이기 전에는 예상하지 않는다
function gradeEst(s) {
  const start = GR_MID[S.cfg?.cur?.[s]] ?? 55, T = new Date(day() + 'T00:00').getTime(), pc = (g, m) => Math.max(0, Math.min(100, g / m * 100)), E = [];
  const dec = d => { const a = (T - new Date((d || day()) + 'T00:00').getTime()) / 864e5; return !(a > 14) ? 1 : a <= 42 ? .7 : .4; }; // 오래된 기록은 덜 본다
  const ov = (a, b) => a === b ? 1 : a === 'all' || a === 'fin' || b === 'all' ? .6 : 0, of = L => r => { const k = L.filter(u => BY[u]); return k.length ? k.filter(u => mxIn(BY[u], r)).length / k.length : .6; }; // 그 기록이 이 범위를 얼마나 담고 있나
  for (const x of S.mxh || []) if (x.s === s && x.m > 0) E.push({ p: pc(x.g, x.m), m: x.m, w: (GE_T[x.m2 || 'std'] || 1) * dec(x.d), in: r => ov(x.r, r) });
  for (const x of S.tests || []) if (x.s === s && x.n > 0) E.push({ p: pc(x.r, x.n), m: x.n, w: GE_T.test * dec(x.d), in: () => .6 });
  for (const id in S.hq || {}) { const h = HQ[id]; if (!h || h.s !== s) continue; const M = Math.max(1, hsum(h)), f = of(h.p.map(p => p.u)); for (const r of S.hq[id].h || []) if (Array.isArray(r)) E.push({ p: pc(+r[1] || 0, M), m: M, w: GE_T.hand * dec(r[0]), in: f }); }
  for (const x of S.pp || []) if (x.s === s) for (const q of (x.qs || []).filter(full)) E.push({ p: pc(+q.g || 0, q.m), m: q.m, w: GE_T.pp * dec(x.d), in: of(q.u ? [q.u] : []) });
  const sum = r => { let n = 0, t = 0; for (const e of E) { const k = e.w * e.m * (r === null ? 1 : e.in(r)); n += k; t += k * e.p; } return { n, p: n ? t / n : 0 }; };
  const mid = x => (GE_MIN * start + x.n * x.p) / (GE_MIN + x.n), half = n => Math.max(5, Math.round(32 / Math.sqrt(n / 10 + 4))), all = sum(null), got = (S.got || {})[s] || {};
  // got 받은 점수, est 이 범위의 시험 기록으로 예상, far 다른 범위의 기록으로 짐작, work 과제, none 기록 부족
  const C = EXAM[s].map(([t, w], i) => {
    const r = GE_R[s][i]; if (Number.isFinite(got[i])) return { i, t, w, k: 'got', p: got[i], h: 0 }; if (!r) return { i, t, w, k: 'work' };
    const x = sum(r); return x.n >= GE_MIN ? { i, t, w, k: 'est', p: mid(x), h: half(x.n) } : all.n >= GE_MIN ? { i, t, w, k: 'far', p: mid({ n: all.n * .5, p: all.p }), h: half(all.n * .5) + 3 } : { i, t, w, k: 'none' };
  });
  const K = C.filter(c => c.p !== undefined), W = K.reduce((a, c) => a + c.w, 0), known = C.some(c => c.k === 'est' || c.k === 'far') || C.every(c => c.k === 'got');
  const p = W ? Math.round(K.reduce((a, c) => a + c.w * c.p, 0) / W) : start, h = W ? Math.round(K.reduce((a, c) => a + c.w * c.h, 0) / W) : 0;
  const have = C.reduce((a, c) => a + (c.k === 'got' ? c.w * c.p : 0), 0), left = C.reduce((a, c) => a + (c.k === 'got' ? 0 : c.w), 0);
  return { known, p, lo: Math.max(0, p - h), hi: Math.min(100, p + h), n: Math.round(all.n), comps: C, work: C.reduce((a, c) => a + (c.k === 'work' ? c.w : 0), 0), need: left ? Math.ceil((GR_CUT[S.cfg?.tar?.[s] || 'A'] * 100 - have) / left) : null, max: Math.round((have + left * 100) / 100) };
}
const geGr = r => !r.ge.known ? '아직 몰라요' : r.lowGr === r.highGr ? r.lowGr : `${r.lowGr}~${r.highGr}`, geOn = (r, g) => r.ge.known && GR.indexOf(g) >= GR.indexOf(r.lowGr) && GR.indexOf(g) <= GR.indexOf(r.highGr);
// 남은 시험과 과제에서 평균 몇 점을 받으면 목표 등급인가
const geNeed = r => { const g = r.ge; return g.need === null ? '점수를 모두 넣었어요' : g.need <= 0 ? `이미 ${r.tar}를 채웠어요` : g.need > 100 ? `남은 것을 다 맞아도 최고 ${band(g.max)}(${g.max}점)예요` : `남은 시험과 과제에서 평균 ${g.need}점이면 ${r.tar}`; };
const geTable = r => `<div class="ge">${r.ge.comps.map(c => `<div><div><b>${esc(c.t)}</b> <span class="sm mu">성적의 ${c.w}%</span><p class="sm mu">${{ got: '받은 점수로 계산했어요', est: `예상 ${Math.round(c.p)}점`, far: `예상 ${Math.round(c.p)}점 (다른 범위의 시험으로 짐작)`, work: '받은 점수를 넣으면 계산에 들어가요', none: '시험 기록이 모자라요' }[c.k]}</p></div><label>받은 점수<input type="number" inputmode="decimal" min="0" max="100" data-got="${r.s}|${c.i}" value="${c.k === 'got' ? c.p : ''}" placeholder="—" aria-label="${esc(c.t)} 받은 점수(100점 만점)"></label></div>`).join('')}</div>`;
const gotIn = e => { if (!e.dataset.got) return false; const [s, i] = e.dataset.got.split('|'), v = e.value.trim(); S.got = isO(S.got) ? S.got : {}; const g = S.got[s] = { ...(S.got[s] || {}) }; if (v === '' || !Number.isFinite(+v)) delete g[i]; else g[i] = Math.max(0, Math.min(100, +v)); save(); return true; }; // 치는 즉시 저장하고, 화면은 칸을 벗어날 때 다시 그린다
app.addEventListener('change', e => { if (!gotIn(e.target)) return; const y = scrollY; render(); scrollTo(0, y); });
app.addEventListener('input', e => { gotIn(e.target); });
function repCalc(s) {
  const c = S.cfg || { cur: {}, tar: {} };
  const cur = (c.cur && c.cur[s]) || 'C', tar = (c.tar && c.tar[s]) || 'A', startPct = GR_MID[cur] ?? 55;
  const fam = repFam(s);
  const U = UNITS.filter(u => u.s === s && u.sem);
  const doneU = U.filter(okd), progU = U.filter(u => !okd(u) && S.units[u.id]);
  const unitComp = U.length ? Math.round((doneU.length + progU.length * 0.45) / U.length * 100) : 0;
  const covPct = U.length ? Math.round((doneU.length + progU.length) / U.length * 100) : 0;
  const todayMs = new Date(day() + 'T00:00').getTime();
  const ageDays = d => { if (!d || typeof d !== 'string') return 30; const ms = new Date(d + 'T00:00').getTime(); return isNaN(ms) ? 30 : Math.max(0, Math.round((todayMs - ms) / 864e5)); };
  const decay = d => { const a = ageDays(d); return a <= 14 ? 1 : a <= 30 ? 0.75 : 0.5; };

  // Accuracy & wrong traps
  let qTot = 0, qRight = 0;
  const unitStats = U.map(u => {
    const st = S.stat[u.id] || [0, 0];
    qTot += st[0]; qRight += st[1];
    const wc = Object.keys(S.wrong || {}).filter(k => k.split(':')[0] === u.id).length;
    const o = S.units[u.id];
    const stCode = wc >= 2 ? 'trap' : okd(u) ? 'ok' : o ? 'ing' : 'new';
    return { u, tot: st[0], right: st[1], acc: st[0] ? Math.round(st[1] / st[0] * 100) : null, wc, stCode };
  });
  const accPct = qTot ? Math.round(qRight / qTot * 100) : null;
  const traps = unitStats.filter(x => x.wc > 0 || (x.tot >= 2 && x.acc < 70))
    .sort((a, b) => (b.wc - a.wc) || ((a.acc ?? 100) - (b.acc ?? 100))).slice(0, 3);

  // Mock exams (S.mxh + S.tests) with time-decay
  const mocks = [];
  for (const x of (S.mxh || [])) if (x.s === s && x.m > 0) mocks.push({ d: x.d || day(), p: Math.round(x.g / x.m * 100), w: 2.2, label: '모의고사' });
  for (const x of (S.tests || [])) if (x.s === s && x.n > 0) mocks.push({ d: x.d || day(), p: Math.round(x.r / x.n * 100), w: 1, label: '짧은 모의시험' });
  mocks.sort((a, b) => a.d.localeCompare(b.d));
  let mockPct = null;
  if (mocks.length) {
    let ws = 0, wt = 0;
    mocks.forEach((m, i) => { const w = m.w * decay(m.d) * (1 + i * 0.2); ws += m.p * w; wt += w; });
    mockPct = Math.round(ws / wt);
  }

  // Hand-written exams (S.hq) & Real Past Papers (S.pp, higher weight!) with time-decay
  const hands = [];
  let ppN = 0;
  for (const id of HQK()) {
    if (HQ[id].s !== s || !S.hq[id] || !S.hq[id].h?.length) continue;
    const M = Math.max(1, hsum(HQ[id]));
    for (const row of S.hq[id].h) { if (!Array.isArray(row)) continue; const [d, sc] = row; hands.push({ id, t: HQ[id].t, d: d || day(), p: Math.round((+sc || 0) / M * 100), sc: +sc || 0, M, w: 1.2, isPP: 0 }); }
  }
  for (const pp of (S.pp || [])) {
    if (pp.s !== s || !pp.qs?.length) continue;
    const fm = pp.qs.filter(q => q && full(q));
    const M = fm.reduce((a, q) => a + q.m, 0), G = fm.reduce((a, q) => a + (+q.g || 0), 0);
    if (M > 0) { ppN++; hands.push({ id: '', t: pp.n || '실제 기출', d: pp.d || day(), p: Math.round(G / M * 100), sc: G, M, w: 2.0, isPP: 1 }); }
  }
  hands.sort((a, b) => a.d.localeCompare(b.d));
  let handPct = null;
  if (hands.length) {
    let ws = 0, wt = 0;
    hands.forEach((h, i) => { const w = h.w * decay(h.d) * (1 + i * 0.15); ws += h.p * w; wt += w; });
    handPct = Math.round(ws / wt);
  }
  const handMissN = Object.keys(S.hl || {}).filter(k => { const id = k.split('.')[0]; return HQ[id] && HQ[id].s === s; }).length;

  // SRS Cards (vocab + graphs + sentences)
  const uSet = new Set(U.map(u => u.id));
  let cTot = 0, cOk = 0, vTot = 0, vOk = 0, gTot = 0, gOk = 0;
  const weakVocab = [], weakGraphs = [];
  for (const [k, v] of Object.entries(S.cards || {})) {
    const step = Array.isArray(v) ? (v[1] || 0) : 0;
    if (k.startsWith('v:')) {
      const [, uid, idx] = k.split(':');
      if (!uSet.has(uid)) continue;
      cTot++; vTot++;
      if (step >= 2) { cOk++; vOk++; }
      else if (BY[uid]?.terms?.[+idx]) weakVocab.push({ en: BY[uid].terms[+idx][0], ko: BY[uid].terms[+idx][1], u: uid, step });
    } else if (k.startsWith('g:')) {
      const gk = k.split(':')[1];
      if (!gk) continue;
      const gus = gun(gk);
      if (!gus.some(u => u.s === s)) continue;
      cTot++; gTot++;
      if (step >= 2) { cOk++; gOk++; }
      else if (GRAPHS[gk] && !weakGraphs.some(x => x.k === gk)) weakGraphs.push({ k: gk, t: GRAPHS[gk].t, step });
    } else if (k.startsWith('s:')) {
      const uid = k.slice(2);
      if (!uSet.has(uid)) continue;
      cTot++; if (step >= 2) cOk++;
    }
  }
  const srsPct = cTot ? Math.round(cOk / cTot * 100) : null;
  const vocabPct = vTot ? Math.round(vOk / vTot * 100) : null;
  const graphPct = gTot ? Math.round(gOk / gTot * 100) : null;

  // Writing / Essay progress (S.wr)
  const ess = ESSAYS.filter(x => x.s === s);
  let wrDone = 0, wrCkSum = 0, wrCkN = 0;
  for (const x of ess) {
    const w = S.wr?.[x.id];
    if (!w) continue;
    if (w.e || w.p || w.d) wrDone++;
    if (Array.isArray(w.ck)) {
      const totCk = (typeof wSci === 'function' && wSci(x) && x.pt?.length) ? x.pt.length : ((typeof CK !== 'undefined' && (CK[x.kind] || CK.e)?.length) || 4);
      if (w.ck.length) { wrCkSum += Math.min(100, w.ck.length / Math.max(1, totCk) * 100); wrCkN++; }
    } else if (w.ck && typeof w.ck === 'object') {
      const vals = Object.values(w.ck);
      if (vals.length) { wrCkSum += vals.filter(Boolean).length / vals.length * 100; wrCkN++; }
    }
  }
  const wrPct = wrCkN ? Math.round(wrCkSum / wrCkN) : (ess.length && wrDone ? Math.round(wrDone / ess.length * 100) : null);

  // 예상 등급은 시험처럼 푼 점수로만 계산한다(gradeEst). 단원, 정답률, 카드는 아래의 분석에서만 보여 준다
  const ge = gradeEst(s), predPct = ge.known ? ge.p : startPct, predGr = ge.known ? band(predPct) : cur, examN = mocks.length + hands.length;

  // Recency check (most recent mock/hand/pp date)
  const allExams = mocks.map(x => ({ d: x.d, p: x.p })).concat(hands.map(x => ({ d: x.d, p: x.p }))).sort((a, b) => a.d.localeCompare(b.d));
  const lastExamAge = allExams.length ? ageDays(allExams[allExams.length - 1].d) : 999;
  const freshExam = lastExamAge <= 14;

  // Score consistency (volatility / std dev across recent exams)
  let vol = null;
  if (allExams.length >= 2) {
    const rec = allExams.slice(-6).map(x => x.p);
    const avg = rec.reduce((a, b) => a + b, 0) / rec.length;
    vol = Math.round(Math.sqrt(rec.reduce((a, b) => a + (b - avg) ** 2, 0) / rec.length));
  }
  const volTxt = vol == null ? '측정 전' : vol <= 5 ? `안정적 (±${vol}%p)` : vol <= 10 ? `보통 (±${vol}%p)` : `기복 큼 (±${vol}%p)`;

  const rel = !ge.known ? 0 : ge.n >= 240 ? 2 : 1, relTxt = ['시험 기록 부족', '참고용', '믿을 만해요'][rel], lowPct = ge.lo, highPct = ge.hi, lowGr = band(lowPct), highGr = band(highPct);
  const warns = [];
  if (ge.known && !freshExam && allExams.length) warns.push(`가장 최근 시험 기록이 ${lastExamAge}일 전이에요. 모의고사를 한 번 더 보면 정확해져요.`);
  if (vol != null && vol > 10) warns.push(`최근 점수가 들쭉날쭉해요(±${vol}점). 약한 단원을 먼저 잡으세요.`);

  const giCur = GR.indexOf(cur), giPred = GR.indexOf(predGr);
  const deltaGr = giPred - giCur, deltaPct = predPct - startPct;
  const nextGr = giPred < GR.length - 1 ? GR[giPred + 1] : null;
  const gapPct = nextGr ? Math.max(1, GR_CUT[nextGr] - predPct) : 0;

  return {
    ge, s, cur, tar, startPct, predPct, predGr, rel, relTxt, lowPct, highPct, lowGr, highGr,
    vol, volTxt, covPct, ppN, freshExam, lastExamAge, warns,
    deltaGr, deltaPct, nextGr, gapPct,
    U, doneU, progU, unitComp, unitStats, traps, qTot, qRight, accPct,
    mocks, mockPct, hands, handPct, handMissN,
    cTot, cOk, srsPct, vTot, vOk, vocabPct, weakVocab: weakVocab.slice(0, 5),
    gTot, gOk, graphPct, weakGraphs: weakGraphs.slice(0, 4),
    ess, wrDone, wrPct, examN
  };
}
function snapRec(s, why) {
  if (!S.cfg || !SK.includes(s)) return;
  const r = repCalc(s), d = day(); if (!r.ge.known) return; // 시험 기록이 모자라면 남기지 않는다
  S.snaps = Array.isArray(S.snaps) ? S.snaps : [];
  const idx = S.snaps.findIndex(x => x.d === d && x.s === s);
  const item = { d, s, p: r.predPct, g: r.predGr, w: why || '주간 기록' };
  if (idx >= 0) S.snaps[idx] = item; else S.snaps.push(item);
  S.snaps = S.snaps.sort((a, b) => a.d.localeCompare(b.d)).slice(-120);
}

function snapWeekly() {
  if (!S.cfg) return;
  S.snaps = Array.isArray(S.snaps) ? S.snaps : [];
  const d = day();
  let changed = 0;
  for (const s of SK) {
    const mine = S.snaps.filter(x => x.s === s);
    const last = mine[mine.length - 1];
    if (!last || last.d <= day(-7)) {
      const r = repCalc(s);
      if (r.examN > 0 || r.doneU.length > 0 || r.qTot > 0) { snapRec(s, '주간 자동 기록'); changed = 1; }
    }
  }
  if (changed) save();
}

function repSeries(s, r) {
  const map = new Map();
  const born = S.born || day();
  const put = (d, p, w) => { if (!d) return; const ds = String(d); map.set(ds, { d: ds, p: Math.max(10, Math.min(98, Math.round(+p || 0))), g: band(+p || 0), w: w || '' }); };
  // 1. Historical mocks & hand-written scores (reconstructs past timeline automatically)
  for (const m of r.mocks) put(m.d, m.p, m.label);
  for (const h of r.hands) put(h.d, h.p, '손풀이 ' + h.t);
  // 2. 예전 방식으로 적힌 S.snaps는 그리지 않는다. 실제 시험 점수만 점으로 찍는다
  // 3. Ensure Day 1 baseline exists at the start
  const firstD = [...map.keys()].sort()[0];
  const baseD = firstD && firstD < born ? firstD : born;
  const pts = [];
  if (!map.has(baseD) || map.size === 0) pts.push({ d: baseD, p: r.startPct, g: r.cur, w: '시작 성적 (' + r.cur + ')' });
  for (const d of [...map.keys()].sort()) pts.push(map.get(d));
  // If Day 1 had a test on the same day, prepend baseline right before it
  if (pts.length && pts[0].w !== '시작 성적 (' + r.cur + ')') {
    pts.unshift({ d: baseD, p: r.startPct, g: r.cur, w: '시작 성적 (' + r.cur + ')' });
  }
  // 4. Append today's live prediction if different from last point
  const last = pts[pts.length - 1];
  if (r.ge.known && (!last || last.d !== day() || Math.abs(last.p - r.predPct) >= 1)) {
    pts.push({ d: day(), p: r.predPct, g: r.predGr, w: '오늘 현재 예상' });
  }
  return pts.slice(-14);
}

function repSvg(pts, s, tarGr) {
  const W = 560, H = 210, L = 44, R = 18, T = 18, B = 32;
  const pw = W - L - R, ph = H - T - B;
  const yOf = p => T + ph - (Math.max(15, Math.min(95, p)) - 15) / 80 * ph;
  const xOf = i => pts.length <= 1 ? L + pw / 2 : L + (i / (pts.length - 1)) * pw;
  const cuts = [['A*', 80], ['A', 70], ['B', 60], ['C', 50], ['D', 40]];
  const tarY = yOf(GR_CUT[tarGr] || 70);
  const coords = pts.map((pt, i) => [xOf(i), yOf(pt.p), pt, i]);
  const line = coords.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const area = `${coords[0][0].toFixed(1)},${(T + ph).toFixed(1)} ${line} ${coords[coords.length - 1][0].toFixed(1)},${(T + ph).toFixed(1)}`;
  const sel = repPt >= 0 && repPt < pts.length ? repPt : pts.length - 1;
  const sp = pts[sel];
  return `<svg class="rp-svg ${s}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${SUBJECTS[s].ko} 예상 성적 변화 그래프">
    ${cuts.map(([gr, v]) => { const y = yOf(v).toFixed(1); return `<line class="rp-gl" x1="${L}" y1="${y}" x2="${W - R}" y2="${y}"/><text x="${L - 8}" y="${(+y + 4).toFixed(1)}" text-anchor="end">${gr}</text>`; }).join('')}
    <line class="rp-tl" x1="${L}" y1="${tarY.toFixed(1)}" x2="${W - R}" y2="${tarY.toFixed(1)}"/>
    <text x="${W - R}" y="${(tarY - 5).toFixed(1)}" text-anchor="end" style="fill:var(--c);font-weight:700">목표 ${tarGr}</text>
    ${coords.length > 1 ? `<polygon points="${area}" fill="var(--c)" opacity=".11"/><polyline class="rp-ln" points="${line}"/>` : ''}
    ${coords.map(([x, y, pt, i]) => {
      const showLbl = i === 0 || i === coords.length - 1 || (coords.length <= 6) || (i % Math.ceil(coords.length / 5) === 0);
      return `<g data-a="rep_pt" data-v="${i}" style="cursor:pointer">
        <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="13" fill="transparent"/>
        <circle class="rp-pt${i === sel ? ' on' : ''}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${i === sel ? 6.5 : 4.5}"/>
        ${showLbl ? `<text x="${x.toFixed(1)}" y="${H - 10}" text-anchor="middle">${pt.d.slice(5).replace('-', '/')}</text>` : ''}
      </g>`;
    }).join('')}
  </svg>
  <div class="rp-tip"><b>${sp.d.slice(5).replace('-', '/')}</b> · 예상 <b>${sp.g} (${sp.p}%)</b> · <span class="mu">${esc(sp.w)}</span></div>`;
}

function repAnalysis(s, r) {
  const fam = repFam(s);
  if (fam === 'math') {
    return `<div class="rp-card">
      <div><h2>수학 맞춤 분석</h2><p class="sm mu">단원 숙달도, 자주 틀리는 함정 단원, 정답률 변화를 모아 봤어요.</p></div>
      <div class="rp-kpis">
        <div class="rp-kpi"><span class="sm mu">단원 통과</span><b class="tn">${r.doneU.length} / ${r.U.length}</b><span class="sm mu">진행 중 ${r.progU.length}개</span></div>
        <div class="rp-kpi"><span class="sm mu">누적 정답률</span><b class="tn">${r.accPct != null ? r.accPct + '%' : '—'}</b><span class="sm mu">${r.qTot ? `${r.qRight}/${r.qTot}문제` : '풀이 기록 없음'}</span></div>
        <div class="rp-kpi"><span class="sm mu">시작 대비 변화</span><b class="tn">${r.ge.known ? `${r.deltaPct >= 0 ? '+' : ''}${r.deltaPct}점` : '—'}</b><span class="sm mu">${r.ge.known ? `시작 ${r.cur} (${r.startPct}%) 기준` : '모의고사를 보면 나와요'}</span></div>
      </div>
      <div><h3>자주 틀리는 함정 단원 TOP 3</h3>${r.traps.length ? `<div class="gap" style="gap:8px;margin-top:8px">${r.traps.map((x, i) => `<div class="rp-ai"><div><b>${i + 1}. ${x.u.t}</b><p class="sm mu">오답 노트 ${x.wc}개${x.acc != null ? ` · 정답률 ${x.acc}%` : ''}</p></div><button class="b s" data-a="hub" data-v="${x.u.id}">단원 복습</button></div>`).join('')}</div>` : '<p class="sm mu" style="margin-top:6px">아직 반복해서 틀린 단원이 없어요. 문제를 풀면 자동으로 잡혀요.</p>'}</div>
      <div><h3>단원별 숙달도</h3><p class="sm mu" style="margin-bottom:8px">단원을 누르면 바로 열려요. 빨간 테두리는 오답이 쌓인 단원이에요.</p><div class="rp-ugrid">${r.unitStats.map(x => `<button type="button" class="rp-u ${x.stCode}" data-a="hub" data-v="${x.u.id}"><span>${x.u.t}</span><b class="sm tn">${x.stCode === 'trap' ? '오답 ' + x.wc : x.stCode === 'ok' ? '✓' : x.acc != null ? x.acc + '%' : '—'}</b></button>`).join('')}</div></div>
    </div>`;
  }
  if (fam === 'sci') {
    const theoryPct = r.unitComp, pracPct = r.U.length ? Math.min(100, Math.round((r.examN / Math.max(3, r.U.length * 0.4)) * 100)) : 0;
    return `<div class="rp-card">
      <div><h2>과학 맞춤 분석</h2><p class="sm mu">핵심 영어 용어 암기율, 손풀이 서술형 점수, 이론·실전 밸런스를 확인해요.</p></div>
      <div class="rp-kpis">
        <div class="rp-kpi"><span class="sm mu">핵심 용어 암기율</span><b class="tn">${r.vocabPct != null ? r.vocabPct + '%' : '—'}</b><span class="sm mu">${r.vTot ? `${r.vOk}/${r.vTot}개 장기 기억` : '복습 전'}</span></div>
        <div class="rp-kpi"><span class="sm mu">손풀이 평균</span><b class="tn">${r.handPct != null ? r.handPct + '%' : '—'}</b><span class="sm mu">${r.hands.length ? `${r.hands.length}회 · 놓친 기준 ${r.handMissN}개` : '풀이 전'}</span></div>
        <div class="rp-kpi"><span class="sm mu">단원 통과</span><b class="tn">${r.doneU.length} / ${r.U.length}</b><span class="sm mu">${r.accPct != null ? '정답률 ' + r.accPct + '%' : '진행 중 ' + r.progU.length + '개'}</span></div>
      </div>
      <div class="rp-sigs">
        <h3>이론 vs 실전 밸런스</h3>
        <div class="rp-sig"><span>이론·단원</span><span class="tk"><i style="width:${theoryPct}%"></i></span><b class="tn">${theoryPct}%</b></div>
        <div class="rp-sig"><span>시험형·손풀이</span><span class="tk"><i style="width:${pracPct}%"></i></span><b class="tn">${pracPct}%</b></div>
      </div>
      ${r.weakVocab.length ? `<div><h3>헷갈리는 핵심 용어</h3><div class="row" style="margin-top:8px">${r.weakVocab.map(v => `<span class="tag"><b lang="en">${esc(v.en)}</b> · ${esc(v.ko)}</span>`).join('')}</div></div>` : ''}
      <div><h3>최근 서술형(손풀이) 점수</h3>${r.hands.length ? `<div class="gap" style="gap:6px;margin-top:8px">${r.hands.slice(-4).reverse().map(x => `<div class="rp-ai"><div><b>${esc(x.t)}</b><p class="sm mu">${x.d.slice(5).replace('-', '/')} · ${x.sc}/${x.M}점 (${x.p}%)</p></div><span class="tag">${band(x.p)}</span></div>`).join('')}</div>` : '<p class="sm mu" style="margin-top:6px">아직 손풀이 기록이 없어요. 서술형 1문제를 풀면 채점 추이가 여기 쌓여요.</p>'}</div>
    </div>`;
  }
  // Social sciences (econ, biz)
  return `<div class="rp-card">
    <div><h2>사회 맞춤 분석</h2><p class="sm mu">그래프 해석 숙달도, 핵심 영문 용어 암기율, 서술형·쓰기 체크 추이를 모아 봤어요.</p></div>
    <div class="rp-kpis">
      <div class="rp-kpi"><span class="sm mu">그래프 숙달도</span><b class="tn">${r.graphPct != null ? r.graphPct + '%' : '—'}</b><span class="sm mu">${r.gTot ? `${r.gOk}/${r.gTot}개 안정` : '복습 전'}</span></div>
      <div class="rp-kpi"><span class="sm mu">핵심 용어 암기율</span><b class="tn">${r.vocabPct != null ? r.vocabPct + '%' : '—'}</b><span class="sm mu">${r.vTot ? `${r.vOk}/${r.vTot}개 장기 기억` : '복습 전'}</span></div>
      <div class="rp-kpi"><span class="sm mu">쓰기·서술형</span><b class="tn">${r.wrPct != null ? r.wrPct + '%' : (r.handPct != null ? r.handPct + '%' : '—')}</b><span class="sm mu">쓰기 ${r.wrDone}/${r.ess.length} · 손풀이 ${r.hands.length}회</span></div>
    </div>
    ${r.weakGraphs.length ? `<div><h3>다시 볼 그래프</h3><div class="gap" style="gap:8px;margin-top:8px">${r.weakGraphs.map(g => `<div class="rp-ai"><div><b>${esc(g.t)}</b><p class="sm mu">아직 기억 단계가 낮아요</p></div><button class="b s" data-a="rep_graph" data-v="${g.k}">그래프 열기</button></div>`).join('')}</div></div>` : ''}
    ${r.weakVocab.length ? `<div><h3>헷갈리는 핵심 용어</h3><div class="row" style="margin-top:8px">${r.weakVocab.map(v => `<span class="tag"><b lang="en">${esc(v.en)}</b> · ${esc(v.ko)}</span>`).join('')}</div></div>` : ''}
    <div><h3>단원별 숙달도</h3><div class="rp-ugrid" style="margin-top:8px">${r.unitStats.map(x => `<button type="button" class="rp-u ${x.stCode}" data-a="hub" data-v="${x.u.id}"><span>${x.u.t}</span><b class="sm tn">${x.stCode === 'trap' ? '오답 ' + x.wc : x.stCode === 'ok' ? '✓' : x.acc != null ? x.acc + '%' : '—'}</b></button>`).join('')}</div></div>
  </div>`;
}

function repActions(s, r) {
  const acts = [];
  const weakU = r.traps[0]?.u || r.progU[0] || r.U.find(u => !okd(u));
  if (weakU) {
    acts.push({
      t: r.traps[0] ? `오답이 쌓인 ‘${weakU.t}’ 보강하기` : `다음 핵심 단원 ‘${weakU.t}’ 끝내기`,
      d: r.traps[0] ? `오답 노트 ${r.traps[0].wc}개만 잡아도 정확도가 확 올라가요.` : '안 배운 단원이 줄면 시험에서 통째로 놓치는 문제가 줄어요.',
      btn: '단원 열기', a: 'hub', v: weakU.id
    });
  }
  acts.push({
    t: `${SUBJECTS[s].ko} ${r.ge.known ? '취약 단원' : '공식 실전형'} 모의고사 1회 보기`,
    d: r.ge.known ? `지금까지 모의고사 평균은 ${r.mockPct ?? '—'}%예요.` : '한 번만 봐도 예상 등급이 나와요.',
    btn: '모의고사 시작', a: 'rep_mock', v: s
  });
  const fam = repFam(s);
  if (fam === 'soc' && r.weakGraphs.length) {
    acts.push({
      t: `헷갈리는 그래프 ‘${r.weakGraphs[0].t}’ 점검하기`,
      d: '그래프 이동과 라벨만 정확히 잡아도 서술형 감점을 크게 줄여요.',
      btn: '그래프 보기', a: 'rep_graph', v: r.weakGraphs[0].k
    });
  } else if (fam === 'sci' && r.weakVocab.length) {
    acts.push({
      t: `${SUBJECTS[s].ko} 핵심 영어 단어 5분 복습`,
      d: `헷갈리는 용어 ${r.weakVocab.length}개를 장기 기억으로 옮겨요.`,
      btn: '단어 외우기', a: 'rep_vocab', v: s
    });
  } else {
    acts.push({
      t: `${SUBJECTS[s].ko} 손풀이(시험형) 1문제 풀어 보기`,
      d: r.hands.length ? `현재 손풀이 평균 ${r.handPct}%. 채점 기준 줄을 채우면 등급이 안정돼요.` : '손으로 직접 써 보고 채점하면 실전 점수가 가장 빨리 올라요.',
      btn: '손풀이 열기', a: 'rep_hand', v: s
    });
  }
  const head = r.ge.known ? geNeed(r) : '먼저 지금 위치를 알아야 해요';
  return `<div class="rp-card hi ${s}">
    <div><h2>목표 ${r.tar}까지 딱 이것만</h2><p style="margin-top:4px">${head}</p></div>
    <div class="rp-act">${acts.slice(0, 3).map(x => `<div class="rp-ai"><div><b>${x.t}</b><p class="sm mu">${x.d}</p></div><button class="b p" data-a="${x.a}" data-v="${x.v}">${x.btn}</button></div>`).join('')}</div>
  </div>`;
}

function repCard() {
  if (!S.cfg) return '';
  let rs; try { rs = SK.map(repCalc); } catch (e) { return ''; }
  return `<div class="rp-ban">
    <div class="row" style="justify-content:space-between;gap:8px 12px">
      <div><h2>내 성장 리포트</h2><p class="sm mu">예상 등급은 모의고사, 손풀이, 기출 점수로만 계산해요. 단원을 푼 것만으로는 바뀌지 않아요.</p></div>
      <button class="b p" data-a="go" data-v="report">리포트 열기</button>
    </div>
    <div class="rp-mini">${rs.map(r => `<div class="rp-mi ${r.s}">
      <div class="row" style="justify-content:space-between;gap:6px"><span class="nm sm">${nmW(r.s)}</span>${r.ge.known ? `<span class="rp-rel r${r.rel}">${r.relTxt}</span>` : ''}</div>
      <b class="tn">${geGr(r)}</b>
      <span class="sm mu">${r.ge.known ? `목표 ${r.tar} · ${geNeed(r)}` : '모의고사를 한 번 보면 나와요'}</span>
    </div>`).join('')}</div>
  </div>`;
}

function repView() {
  snapWeekly();
  if (repSub !== 'all' && !SK.includes(repSub)) repSub = 'all';
  const rs = SK.map(repCalc);
  const tabs = `<div class="row" role="group" aria-label="과목 선택">
    <button class="chip" data-a="rep_sub" data-v="all" aria-pressed="${repSub === 'all'}">전체 요약</button>
    ${SK.map(s => `<button class="chip" data-a="rep_sub" data-v="${s}" aria-pressed="${repSub === s}">${SUBJECTS[s].ko} · ${repFamNm(s)}</button>`).join('')}
  </div>`;

  if (repSub === 'all') {
    const startPt = rs.reduce((a, r) => a + PT[r.cur], 0);
    const allK = rs.every(r => r.ge.known), predPt = rs.reduce((a, r) => a + PT[r.predGr], 0);
    const tarPt = rs.reduce((a, r) => a + PT[r.tar], 0);
    const dPt = predPt - startPt;
    return `<section class="w gap" style="gap:24px">
      ${backB()}
      <div class="gap" style="gap:6px"><h1>성장 리포트</h1><p class="mu">시험처럼 푼 점수(모의고사, 손풀이, 기출)로 예상 등급을 계산하고, 단원과 복습은 따로 보여 줘요.</p></div>
      ${tabs}
      <div class="rp-card">
        <div class="row" style="justify-content:space-between;gap:8px">
          <div><h2>NCUK ${NSB}과목 예상 합산</h2><p class="sm mu">${allK ? `처음 ${startPt}점 → 현재 예상 <b>${predPt}점</b> · 목표 ${tarPt}점` : `목표 ${tarPt}점 · 아직 예상할 수 없는 과목: ${rs.filter(r => !r.ge.known).map(r => nmW(r.s)).join(', ')}`}</p></div>
          ${!allK ? '' : dPt !== 0 ? `<span class="${dPt > 0 ? 'rp-up' : 'rp-dn'}">${dPt > 0 ? '+' : ''}${dPt}점 변화</span>` : '<span class="rp-rel r0">시작 단계</span>'}
        </div>
        <div class="rp-kpis">
          ${rs.map(r => `<div class="rp-kpi ${r.s}">
            <div class="row" style="justify-content:space-between"><span class="nm sm">${nmW(r.s)}</span>${r.ge.known ? `<span class="rp-rel r${r.rel}">${r.relTxt}</span>` : ''}</div>
            <b class="tn">${geGr(r)}</b>
            <span class="sm mu">시작 ${r.cur} → 목표 ${r.tar}</span>
          </div>`).join('')}
        </div>
      </div>
      <div class="gap" style="gap:16px">${rs.map(r => {
        const pts = repSeries(r.s, r);
        return `<div class="rp-card ${r.s}">
          <div class="row" style="justify-content:space-between;gap:8px">
            <div><h2 class="nm">${SUBJECTS[r.s].ko}</h2><p class="sm mu">${repFamNm(r.s)} 계열 · 시작 ${r.cur} → ${r.ge.known ? `현재 예상 <b>${geGr(r)}</b>` : '<b>지금은 아직 몰라요</b>'} → 목표 ${r.tar}</p></div>
            <button class="b s" data-a="rep_sub" data-v="${r.s}">자세히 보기</button>
          </div>
          <div class="mx-bands" aria-label="NCUK 등급 구간">${[['U', '<35%'], ['E', '35%+'], ['D', '40%+'], ['C', '50%+'], ['B', '60%+'], ['A', '70%+'], ['A*', '80%+']].map(([gr, cut]) => `<div class="mx-bd${geOn(r, gr) ? ' on' : ''}">${gr}<small>${cut}</small></div>`).join('')}</div>
          <p class="sm mu">${r.ge.known ? geNeed(r) : '모의고사를 한 번 보면 예상 등급이 나와요'} · 단원 ${r.doneU.length}/${r.U.length} · 시험·손풀이 ${r.examN}회</p>
        </div>`;
      }).join('')}</div>
    </section>`;
  }

  const r = repCalc(repSub);
  const pts = repSeries(repSub, r);
  const bands = [['U', '<35%'], ['E', '35%+'], ['D', '40%+'], ['C', '50%+'], ['B', '60%+'], ['A', '70%+'], ['A*', '80%+']];
  return `<section class="w gap ${r.s}" style="gap:24px">
    ${backB()}
    <div class="gap" style="gap:6px">
      <div class="row" style="justify-content:space-between;gap:8px"><h1><span class="nm">${SUBJECTS[r.s].ko}</span> 리뷰</h1><span class="rp-rel r${r.rel}">${r.relTxt}</span></div>
      <p class="mu">실제 성적과 같은 비율로 계산해요. 받은 점수를 넣으면 그만큼 정확해져요.</p>
    </div>
    ${tabs}
    <div class="rp-card">
      <div class="row" style="justify-content:space-between;align-items:flex-end;gap:10px">
        <div>
          <p class="sm mu">현재 예상 NCUK 등급</p>
          <p style="font-size:40px;font-weight:750;line-height:1.1" class="tn">${geGr(r)}${r.ge.known ? ` <span style="font-size:20px;font-weight:500" class="mu">${r.lowPct === r.highPct ? r.lowPct : `${r.lowPct}~${r.highPct}`}점</span>` : ''}</p>
          <p class="sm mu" style="margin-top:6px">${r.ge.known ? `${r.ge.work ? `아직 점수를 넣지 않은 과제(${r.ge.work}%)는 빼고 계산했어요. ` : ''}${geNeed(r)}` : '시험처럼 푼 기록이 아직 모자라요. 공식 실전형 모의고사를 한 번 보면 나와요.' + (r.ge.comps.some(c => c.k === 'got') ? ` ${geNeed(r)}.` : '')}</p>
        </div>
        <div class="row" style="gap:6px">
          ${!r.ge.known ? '' : r.deltaGr > 0 ? `<span class="rp-up">시작보다 +${r.deltaGr}등급</span>` : r.deltaPct > 0 ? `<span class="rp-up">+${r.deltaPct}%p 성장</span>` : r.deltaPct < 0 ? `<span class="rp-dn">${r.deltaPct}%p</span>` : '<span class="rp-rel r0">시작과 동일</span>'}
          <span class="tag">목표 ${r.tar}</span>
        </div>
      </div>
      <div class="mx-bands" aria-label="NCUK 등급 구간">${bands.map(([gr, cut]) => `<div class="mx-bd${geOn(r, gr) ? ' on' : ''}">${gr}<small>${cut}</small></div>`).join('')}</div>
      ${geTable(r)}
      ${r.warns.map(w => `<div class="rp-warn">⚠️ ${w}</div>`).join('')}
    </div>
    <div class="rp-card">
      <div><h2>성장 타임라인</h2><p class="sm mu">처음 성적에서 시작해서, 모의고사와 손풀이, 기출 점수가 하나씩 찍혀요. 점을 누르면 자세한 기록이 나와요.</p></div>
      ${repSvg(pts, r.s, r.tar)}
    </div>
    ${repAnalysis(r.s, r)}
    ${repActions(r.s, r)}
  </section>`;
}

const V = {
  settings() {
    return `<section class="w gap" id="sets"><h1>설정</h1>${advNote()}
      <div class="mock gap"><h2>학습 목표</h2><div class="row">
      ${ADV ? '' : '<button class="b" data-a="enggoal">영어 목표와 시험일</button>'}
      <button class="b" data-a="go" data-v="goal">IFY 목표와 학습 계획</button></div></div>
      <div class="duo">${setBox()}${rdBox()}</div>${vrBox()}${fmCard()}
    </section>`;
  },
  setup() {
    const dd = v => Object.fromEntries(ALLS.map(s => [s, v])), c = S.cfg || { cur: dd('C'), tar: dd('A'), base: 0, deg: 'none', max: 8, ex: {} }, g = GR.map(x => [x, `${x} ${PC[x]}`]), P = S.cfg ? SK : ALLS.filter(x => pkd().includes(x)), ok3 = P.length === NSB;
    return `<div class="hero"><div class="w" style="grid-template-columns:minmax(0,1fr)"><div class="gap">${S.cfg ? backB() : ''}${BYL}<h1>${S.cfg ? '설정 바꾸기' : '지금 위치부터 정해요'}</h1><p>예상 성적은 출발점일 뿐이에요. 여기에 맞춰 과목 비율과 오늘 할 공부를 정해 줄게요.</p></div></div></div>
    <section class="w">${S.cfg ? '' : appNote()}${ppNote(0)}${WEB && !INAPP && IOS && !HOME && !S.cfg ? '<div class="ppn" id="hmn"><div><p><b>먼저 홈 화면에 추가하세요.</b></p><p>사파리의 공유 버튼을 누르고 ‘홈 화면에 추가’를 고른 다음, 홈 화면의 아이콘으로 열어서 시작하세요. 사파리에서만 쓰면 오래 안 열었을 때 기록이 지워질 수 있어요.</p></div></div>' : ''}<form id="setup" class="gap" style="max-width:640px;gap:26px">${S.cfg ? '' : fbStart()}${subBox()}<div class="gap"><h2>예상 성적과 목표</h2>${S.cfg || !P.length ? '' : '<p class="mu sm">C와 A는 예시예요. 받은 예상 성적으로 바꿔 주세요.</p>'}
    ${P.length ? '<div class="set sm mu"><span></span><span>지금 예상</span><span>목표</span></div>' : '<p>위에서 과목을 고르면 여기에 하나씩 나와요.</p>'}${P.map(s => `<div class="set ${s}"><span class="nm">${nmW(s)}</span>${sel('cur-' + s, c.cur[s], g).replace('<select', '<select aria-label="' + SUBJECTS[s].ko + ' 지금 예상 성적"')}${sel('tar-' + s, c.tar[s], tarG(c.cur[s])).replace('<select', '<select aria-label="' + SUBJECTS[s].ko + ' 목표 성적"')}</div>`).join('')}${window.ENG_MOD?.setupRows ? window.ENG_MOD.setupRows(!S.cfg) : ''}${P.length ? TARN : ''}</div>
    <div class="gap" style="gap:10px">${degBox('deg', c.deg, '대학에서 전공할 학과')}<div class="maj" id="degn" aria-live="polite">${degNote(DEG[c.deg] || DEG.none)}</div><p class="sm mu">학과마다 원하는 과목이 달라요. 위에서 고른 과목과 맞는지 확인하세요.</p></div>
    ${(ok3 ? SK : []).map(s => s === MS ? `<label class="f">수학은 어디서부터 할까요?${sel('base', String(+!!c.base), [['0', `바로 ${SUBJECTS[MS].en}부터`], ['1', '기초부터 차근차근 (오랜만이거나 처음이면)']])}</label>` : s === 'econ' ? `<label class="f">경제는 어디서부터 할까요?${sel('eb', S.cfg ? (eb() ? '2' : '1') : '2', [['2', '경제 기초부터 (처음이거나 어려우면)'], ['1', S.cfg && !ez() ? '바로 본 과정부터' : '본 과정부터, 단원마다 쉬운 단계 먼저']])}</label>` : B0(s).length ? `<label class="f">${s === 'fm' ? 'Further Maths는' : bName(s) + '은'} 어디서부터 할까요?${sel('gb-' + s, S.cfg ? String(+bOn(s)) : s === 'fm' ? '0' : '1', s === 'fm' ? [['0', '바로 Further Maths부터'], ['1', '앞의 수학 다지기부터 (행렬, 벡터, 미분이 헷갈리면)']] : [['1', `${bName(s)} 기초부터 (처음이거나 어려우면)`], ['0', S.cfg && !ez() ? '바로 본 과정부터' : '본 과정부터, 단원마다 쉬운 단계 먼저']])}</label>` : '').join('\n    ')}
    <label class="f">하루에 할 25분 공부${sel('level', String(S.level), Array.from({ length: Math.max(30, S.level) }, (_, i) => i + 1).map(n => [String(n), `${n}칸 (약 ${Math.floor(n * 25 / 60) ? Math.floor(n * 25 / 60) + '시간' + (n * 25 % 60 ? ' ' : '') : ''}${n * 25 % 60 ? n * 25 % 60 + '분' : ''})${n === 3 ? ' · 처음이면 추천' : ''}`]))}<span class="sm mu" style="font-weight:400">1칸부터 30칸까지 고를 수 있어요. 8칸보다 적게 고르면 일주일에 ${S.cfg ? upD() : 5}일을 채울 때마다 한 칸씩, 8칸까지 자동으로 늘어요. 9칸부터는 고른 그대로 있어요.</span></label>
    ${P.length ? `<div class="gap" style="gap:10px"><h2>가장 가까운 시험 날짜</h2><p class="sm mu">몰라도 돼요. 넣으면 시험이 가까운 과목에 시간을 더 줘요. 나중에 목표 탭에서 바꿀 수 있어요.</p>${exIn('ex', c.ex || {}, P)}</div>` : ''}
    <div class="row"><button class="b p"${pkd().length !== NSB ? ' disabled' : ''}>${S.cfg ? '다 했어요' : '오늘 할 공부 받기'}</button>${S.cfg || ok3 ? '' : `<span class="sm mu">과목을 ${3 - P.length}개 더 고르면 시작할 수 있어요.</span>`}${S.cfg ? '<span class="sm mu" id="sok" role="status">고르면 바로 저장돼요.</span>' : ''}</div></form>${S.cfg ? resetBox(1) : ''}</section>`;
  },
  today() {
    const it = S.plan.items, left = it.filter(i => !i.done), nx = it.findIndex(i => !i.done), m = left.reduce((t, i) => t + (i.k === 'review' ? mint(todo()) : i.k === 'test' ? 15 : BLOCK), 0);
    const dd = exS().length ? `<p>시험까지 ${exS().map(s => `<b class="${s}"><span class="nm">${nmW(s)}</span></b> <b>${exL(s) ? exL(s) + '일' : '오늘'}</b>`).join(', ')}</p>` : '';
    const nu = nx >= 0 && it[nx].u ? BY[it[nx].u] : null;
    // 필수 복습은 기존 하루 한도와 완료 기록을 그대로 사용한다.
    const dueToday = todo(), remaining = total(dueToday), counts = did(), limits = cap();
    const reviewed = Object.keys(dueToday).reduce((n, k) => n + Math.min(limits[k], Math.max(0, counts[k] || 0)), 0);
    const assigned = reviewed + remaining, pct = assigned ? Math.round(100 * reviewed / assigned) : 0;
    const reviewFirstToday = !devOn && remaining > 0 && it[nx]?.k === 'review';
    const reviewBanner = `<section id="daily-review" aria-label="필수 복습" style="padding:14px 16px;border-radius:14px;background:#ffffff0d;border:1px solid #ffffff40">
      <div class="row" style="justify-content:space-between;gap:6px 12px">
        <div class="row" style="gap:8px">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="${remaining ? '#ffdc57' : reviewed ? '#a5ecba' : '#c9d1e6'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            ${remaining ? '<path d="M3 11a9 9 0 1 1 2.5 7.3M3 5v6h6M12 7v5l3 2"/>' : reviewed ? '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>' : '<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>'}
          </svg>
          <h2 style="font-size:19px">필수 복습</h2>
        </div>
        <b class="sm" style="color:${remaining ? '#ffdf65' : reviewed ? '#a5ecba' : '#e1e7f5'}">${remaining ? `${revTxt(dueToday)} · 약 ${mint(dueToday)}분` : reviewed ? '오늘 완료' : '오늘 0개'}</b>
      </div>
      ${assigned ? `<div class="row sm" style="justify-content:space-between;margin-top:9px"><span>${reviewed} / ${assigned}개 완료</span><b>${pct}%</b></div>
      <div class="tk" role="progressbar" aria-label="오늘 필수 복습 진행률" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" style="height:8px;margin-top:5px;background:#ffffff36"><i style="width:${pct}%;background:${remaining ? '#ffd93b' : '#a5ecba'}"></i></div>` : '<p class="sm mu" style="margin-top:4px">오늘은 복습할 게 없어요. 새 단원을 시작해도 돼요.</p>'}
      ${remaining ? `<button class="b p" style="width:100%;margin-top:14px;background:#ffd93b;border-color:#ffd93b;color:#1d2b4f" data-a="rev" data-v="all">${reviewed ? '복습 이어하기' : '복습 시작하기'}</button>` : ''}
    </section>`;
    return `${(h => h && `<div class="w" style="padding-block:14px">${h}</div>`)(appNote())}<div class="hero"><div class="w"><div class="gap">${BYL}${(() => {
      const ek = window.ENG_MOD?.kanSummary ? window.ENG_MOD.kanSummary() : { goal: 0, done: 0, left: 0 };
      const totLeft = left.length + ek.left, totAll = it.length + ek.goal, totMin = m + ek.left * 25;
      const engNext = engFirst() && ek.left > 0;
      // IEN_SAFE37_V1: 9+2칸처럼 먼저 하는 공부의 칸 수를 앞에 쓴다. 한쪽이 없으면 숫자 하나만 쓴다
      const cn = (ify, eng) => (engFirst() ? [eng, ify] : [ify, eng]).filter(Boolean).join('+') + '칸';
      const subLine = totLeft
        ? (!ordOf() && ek.left > 0 && left.length
          ? `약 ${totMin}분. 어느 쪽부터 해도 돼요. (영어 ${ek.left}칸 + IFY ${left.length}칸)`
          : engNext
          ? `약 ${totMin}분. 먼저 <b>영어 (${window.ENG_MOD?.engLbl?.() || 'EAP'})</b>부터 해요.${left.length ? ` (영어 ${ek.left}칸 + IFY ${left.length}칸)` : ''}`
          : `약 ${totMin}분. ${nu ? `먼저 <span class="nm ${nu.s}">${nmW(nu.s)}</span>, ${nu.t}부터 해요.` : (left.length && it[nx]?.k === 'work' ? `먼저 <span class="nm ${it[nx].s}">${esc(wW(it[nx].w).t)}</span>부터 해요.` : left.length && it[nx]?.k === 'test' ? '먼저 이번 주 모의시험부터 봐요.' : ek.left > 0 ? `먼저 <b>영어 (${window.ENG_MOD?.engLbl?.() || 'EAP'})</b>부터 해요.` : devOn ? 'DEV 모드에서는 복습 없이도 모든 단원을 바로 볼 수 있어요.' : '오늘 복습을 끝내면 새 단원이 열려요.')}${left.length && ek.left ? ` (IFY ${left.length}칸 + 영어 ${ek.left}칸)` : ''}`)
        : '계획한 만큼 다 했어요. 쉬어도 되고, 힘이 남으면 한 칸 더 해도 돼요.';
      return `<h1>${totLeft ? (totLeft === totAll ? '오늘은 ' + cn(it.length, ek.goal) : cn(left.length, ek.left) + ' 남았어요') : '오늘 공부 끝!'}</h1>${studyOrderBar()}<p>${subLine}</p>`;
    })()}${(F => F.length ? `<p>오늘은 ${F.map(s => `<b class="${s}"><span class="nm">${nmW(s)}</span></b>`).join(', ')}에 집중하는 날이에요.</p>` : '')(foc())}${dd}${reviewBanner}<div class="hgo">${reviewFirstToday ? '' : ordLock('ify') ? '<button class="b p" data-a="go" data-v="eng">영어 공부 시작하기</button>' : left.length ? `<button class="b p" data-a="start" data-v="${nx}">시작하기</button>` : '<button class="b p" data-a="more">한 칸 더 하기</button>'}<button class="b" data-a="prep">예습</button><button class="b" data-a="go" data-v="how">공부법</button><button class="b" data-a="mock">${S.mx ? '모의고사 이어서' : '모의고사'}</button><button class="b" data-a="go" data-v="paper">기출${ppRedo().length ? ' ' + ppRedo().length : ''}</button></div><div class="ntb"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 3.5H6.5A1.5 1.5 0 0 0 5 5v14a1.5 1.5 0 0 0 1.5 1.5h10A1.5 1.5 0 0 0 18 19v-6.5M3 8h3.5M3 12h3.5M3 16h3.5"/><path d="m11 13.5.6-2.8 7-7a1.55 1.55 0 0 1 2.2 2.2l-7 7z"/></svg><p><b>가능하면 노트를 옆에 펴 두고 공부하세요.</b><br>눈으로만 본 내용은 금방 사라져요. 손으로 쓴 것이 오래 남아요.</p></div></div>${track()}</div></div>
    <section class="w gap" style="gap:36px">${fmBar()}${fv.tip ? `<p class="start" role="status">${fv.tip}</p>` : ''}${(x => x && `<div class="nt2">${x}</div>`)(advNote() + devLeakNote() + fbNote() + rdNote())}${remBox()}${vrNote()}${S.hv && S.hv.st !== 'end' ? handBox() : ''}${lpR() ? finBox() : ''}<div class="home day"><div class="tdl"><div class="hd2" id="knt"><h2>오늘 순서</h2>${UNITS.some(u => knOk(u.id)) ? `<button class="b s kn" data-a="${knQ().length ? 'knnx' : 'knsel'}">${KNI}${knQ().length ? `아는 단원 이어서 확인 ${knQ().length}` : '아는 단원 고르기'}</button>` : ''}</div><details class="more" id="fod"${fodO || S.cfg.solo || S.fo ? ' open' : ''}><summary>오늘 집중할 과목 고르기</summary>${foBox()}</details><ol class="plan">${(() => {
      const ek = window.ENG_MOD?.kanSummary ? window.ENG_MOD.kanSummary() : null;
      const engLi = ek ? `<li class="eng ${ek.left === 0 ? 'ok' : engFirst() ? 'now' : ''}" data-a="go" data-v="eng" style="cursor:pointer"><span class="n">${ek.left === 0 ? '✓' : 'E'}</span><div><h3>영어 집중 공부 (${window.ENG_MOD?.engLbl?.() || 'EAP'})</h3><p class="sm mu">오늘 ${ek.done}/${ek.goal}칸 (${ek.left > 0 ? ek.left + '칸 남음 · 25분 자동 타이머' : '목표 완료'}) · CEFR ${esc(ek.cefr)}</p></div></li>` : '';
      return engFirst() ? engLi : '';
    })()}${it.map((i, n) => { const u = BY[i.u]; return `<li class="${i.s || ''} ${i.done ? 'ok' : n === nx ? 'now' : ''}"><span class="n">${i.done ? '✓' : n + 1}</span><div><h3>${itemT(i)}</h3><p class="sm mu">${u ? `<span class="nm">${nmW(u.s)}</span> · ${semN(u.s, u.sem)}${u.paper ? ' Paper ' + u.paper : u.wk ? ' ' + u.wk : ''} · <span lang="en">${u.en}</span> · 25분` : i.k === 'work' ? `<span class="nm">${nmW(i.s)}</span> · ${S.wk[i.w] && esc(wkLine(i.w)) || '내기'} · 마감 ${isD(S.wk[i.w]?.due) ? wdd(S.wk[i.w].due) : ''} · 25분` : i.k === 'test' ? '배운 단원을 섞어서 10문제 · 15분' : i.done ? '오늘 몫 완료' : (t => `단원 ${t.unit}개, 카드 ${t.card}장, 틀린 문제 ${t.wrong}개${t.core ? `, 핵심 질문 ${t.core}개` : ''} · 약 ${mint(t)}분`)(todo())}</p></div>${i.done ? '<span class="sm mu">완료</span>' : `<div class="row">${u ? `<button class="b s q" data-a="swap" data-v="${n}">다른 단원</button>${i.o ? `<button class="b s" data-a="unswap" data-v="${n}">원래대로</button>` : ''}` : ''}<button class="b ${n === nx ? 'p' : 's'}" data-a="start" data-v="${n}">시작</button></div>`}</li>`; }).join('')}${(() => { const ek = window.ENG_MOD?.kanSummary ? window.ENG_MOD.kanSummary() : null; return ek && !engFirst() ? `<li class="eng ${ek.left === 0 ? 'ok' : ''}" data-a="go" data-v="eng" style="cursor:pointer"><span class="n">${ek.left === 0 ? '✓' : 'E'}</span><div><h3>영어 집중 공부 (${window.ENG_MOD?.engLbl?.() || 'EAP'})</h3><p class="sm mu">오늘 ${ek.done}/${ek.goal}칸 (${ek.left > 0 ? ek.left + '칸 남음 · 25분 자동 타이머' : '목표 완료'}) · CEFR ${esc(ek.cefr)}</p></div></li>` : ''; })()}</ol>${left.some(i => i.u) ? `<div class="row"><button class="b s q" data-a="unswap">오늘 순서 초기화</button><span class="sm mu" role="status">${said || '바꾼 단원을 처음 추천한 순서로 되돌려요. 공부 기록은 지워지지 않아요.'}</span></div>` : ''}${S.plan.less ? '<p class="sm mu">오늘은 복습이 많아서 새 공부를 ' + +S.plan.less + '칸 줄였어요.</p>' : ''}<p class="sm mu">수업에서 배운 단원을 먼저 하고 싶으면 ‘단원’에서 골라 바로 시작해도 돼요.</p>${prepBox()}</div>
    <div class="side"><div class="mock gap" id="clb">${cellBox()}</div>${hwMini()}${doneBox()}<p class="sm mu">단원 순서, 강제 모드, 공부 알림은 설정 탭에 있어요. <button class="b s q mr" data-a="setgo">설정 열기</button></p></div></div>
    ${msNote()}${ckNow()}${howBox()}<details class="more" id="tdm"${tdmO ? ' open' : ''}><summary>더 보기 <span class="sm mu">회독, ${ADV ? '' : '영어, '}성장 리포트, 시험 날짜, 하루 공부량</span></summary><div class="gap" style="gap:36px;padding-top:18px"><div class="trm">${track()}</div>${window.ENG_MOD?.todayCard ? window.ENG_MOD.todayCard() : ''}${repCard()}${exCard()}${lapCard()}${aimCard()}${wrWeek()}</div></details>${ppNote(1)}</section>`;
  },
  units() {
    return `<section class="w gap" style="gap:34px"><div class="gap" style="gap:6px"><div class="hd2"><h1>단원</h1>${knS || !UNITS.some(u => knOk(u.id)) ? '' : `<button class="b kn" data-a="${knQ().length ? 'knnx' : 'knsel'}">${KNI}${knQ().length ? `이어서 확인 ${knQ().length}` : '아는 단원 고르기'}</button>`}</div><p class="mu">단원마다 <b>예습 → 개념 → 문제 → 복습</b>을 앱에서 하고, 마지막 <b>기출 점검</b>은 Past Papers로 해요. 센터 진도에 맞춰 아무 단원이나 먼저 해도 돼요.</p></div>${flowBox18()}<div class="row">${SK.map(s => { const a = UNITS.filter(u => u.s === s && u.sem && inR(u)); return `<button class="b s ${s}" data-a="ujump" data-v="${s}"><span class="nm">${nmW(s)}</span> ${a.filter(ld).length}/${a.length}</button>`; }).join('')}${SK.includes('chem') ? '<button class="b s" data-a="ptab">주기율표</button>' : ''}<button class="b s" data-a="subgo">과목 바꾸기</button></div>${knBox()}${knS ? '' : lapBox()}${SK.map(s => { const us = UNITS.filter(u => u.s === s && inR(u)); return `<div class="${s}" id="u-${s}"><h2 class="nm" style="font-size:28px">${/^(math|tech|fm)$/.test(s) ? SUBJECTS[s].ko : `${SUBJECTS[s].ko} <span class="sm" style="font-weight:500" lang="en">${SUBJECTS[s].en}</span>`}</h2>${[0, 1, 2].filter(k => us.some(u => u.sem === k)).map(k => `${k || knS ? '' : s === 'econ' ? startE() : s === MS ? start() : startB(s)}<h3 class="semh">${semN(s, k, 1)}</h3>${knS && us.some(u => u.sem === k && knOk(u.id) && knT(u.id) < KNT) ? `<div style="margin:0 0 6px"><button class="b s" data-a="knall" data-v="${s}|${k}">${us.filter(u => u.sem === k && knOk(u.id) && knT(u.id) < KNT).every(u => knS.has(u.id)) ? '모두 빼기' : '모두 고르기'}</button></div>` : ''}<div class="units">${us.filter(u => u.sem === k).map(u => { const o = S.units[u.id]; return `<div class="un tap"><span class="dot ${o ? (ld(u) ? 'full' : 'half') : ''}" role="img" aria-label="${o ? (ld(u) ? '통과' : o.ok ? '이번 회독에는 아직' : '공부 중') : '아직 안 함'}"></span><div><h3>${u.t}${deg().u[u.id] ? ' <span class="tag">전공</span>' : ''}</h3><p class="sm mu">${u.paper ? `Paper ${u.paper} · ` : u.wk ? u.wk + ' · ' : ''}<span lang="en">${u.en}</span>${o ? (o.skip ? ' · 이미 아는 내용' : o.ok || o.n ? ` · 최고 ${Math.round(o.best * 100)}%` : o.ez ? ' · 쉬운 단계 통과' : ' · 쉬운 단계 공부 중') : ''}</p><p style="margin-top:4px">${strip(u)}</p></div>${knS ? (!knOk(u.id) ? '<span class="sm mu">통과</span>' : knT(u.id) >= KNT ? '<span class="sm mu">내일 또</span>' : `<label class="knl"><input type="checkbox" data-kn="${u.id}"${knS.has(u.id) ? ' checked' : ''}> 알아요</label>`) : `<button class="b s q nx" data-a="hub" data-v="${u.id}" aria-label="${u.t} 열기"></button>`}</div>`; }).join('')}</div>`).join('')}</div>`; }).join('')}${knS ? `<div class="knq" id="knq" role="status">${knBar()}</div>` : ''}</section>`;
  },
  graphs() {
    const g = gsub(gsel), us = gun(gsel), L = glist(g), at = L.indexOf(gsel), by = new Map(); L.forEach(k => { const u = gun(k)[0], n = u ? u.t : ''; by.set(n, (by.get(n) || []).concat(k)); });
    if (refT !== 'g') return refHead() + (refT === 'f' ? refFm() : refT === 's' ? refSym() : refCmd()) + '</section>';
    return `${refHead()}<p class="mu">버튼을 누르기 전에 결과를 먼저 말하거나 종이에 그려 보세요. 회색 점선이 원래 위치나 기준선이에요.</p>
    <div class="gtab" role="group" aria-label="과목">${GSUB.filter(([k]) => glist(k).length).map(([k, t, c]) => `<button class="${c}${/base/.test(k) ? '' : ' gm'}" data-a="gsub" data-v="${k}" aria-pressed="${k === g}">${t}<small>${glist(k).length}개</small></button>`).join('')}</div>
    <div class="gpick"><label class="f">그래프 고르기<select id="gs">${[...by].map(([n, ks]) => `<optgroup label="${n}">${ks.map(k => `<option value="${k}"${k === gsel ? ' selected' : ''}>${GRAPHS[k].t}</option>`).join('')}</optgroup>`).join('')}</select></label><div class="row"><button class="b s" data-a="graph" data-v="${L[at - 1] || ''}"${at ? '' : ' disabled'}>이전</button><button class="b s" data-a="graph" data-v="${L[at + 1] || ''}"${at < L.length - 1 ? '' : ' disabled'}>다음</button><span class="sm mu">${at + 1} / ${L.length}</span></div></div>
    <div class="${GSUB.find(x => x[0] === g)[2]}"><h2>${GRAPHS[gsel].t}</h2>${us.length ? `<p class="sm mu"><span class="nm">${GSUB.find(x => x[0] === g)[1]}</span> · 배우는 단원: ${us.map(u => u.t).join(', ')}</p>` : ''}</div><div style="max-width:620px">${gbox(gsel)}</div></section>`;
  },
  review() {
    const t = todo(), n = total(t), U = studied(), all = { unit: dueU().length, card: dueC().length, wrong: due().length, core: dueQ().length }, nw = newC(t.card), over = all.unit + all.card + all.wrong + all.core - n - nw, hd = hdue().length, pd = ppRedo().length, w7 = Array.from({ length: 7 }, (_, i) => day(i - 6)), wk = weak3();
    const ks = Object.keys(S.wrong).filter(k => BY[k.split(':')[0]]).sort((a, b) => S.wrong[a].due.localeCompare(S.wrong[b].due));
    if (!U.length && !ks.length && !n && !wrU) return `<section class="w gap"><h1>복습</h1><p>아직 복습할 것이 없어요. 단원 하나를 끝내면 다음 날부터 그 단원의 핵심, 영어 용어, 시험 문장, 그래프, 틀린 문제가 여기로 돌아와요.</p><div><button class="b p" data-a="go" data-v="today">오늘 공부하러 가기</button></div>${msAll().length || window.ENG_MOD?.miss60?.().length ? missView() : ''}</section>`;
    const raw = Array.from({ length: 7 }, (_, i) => { const d = day(i), hit = x => i ? x === d : x <= d; return Object.values(S.cards).filter(c => hit(c[0])).length * MIN.card + UNITS.filter(u => okd(u) && hit(S.units[u.id].rd || '9')).length * MIN.unit + Object.values(S.wrong).filter(w => hit(w.due)).length * MIN.wrong + Object.values(S.cq).filter(w => hit(w.due)).length * MIN.core; }), top = tmin; let carry = 0;
    const F7 = raw.map((v, i) => { const x = v + carry, lim = i ? top(cap()) : n ? mint(t) : 0, y = Math.min(x, lim); carry = x - y; return y; }), mx = Math.max(10, ...F7), wd = i => i === 0 ? '오늘' : i === 1 ? '내일' : '일월화수목금토'[new Date(day(i) + 'T00:00').getDay()];
    const row = (k, a, b) => `<div class="un"><span class="num">${t[k]}</span><div><h3>${a}</h3><p class="sm mu">${b}</p></div>${t[k] ? `<button class="b s" data-a="rev" data-v="${k}">이것만</button>` : '<span class="sm mu">없음</span>'}</div>`;
    const mem = U.filter(okd).concat(U.filter(u => !okd(u))).sort((a, b) => ((S.units[a.id].ok ? S.units[a.id].rs || 0 : -1) - (S.units[b.id].ok ? S.units[b.id].rs || 0 : -1)) || acc(a.id) - acc(b.id));
    return `<div class="hero"><div class="w"><div class="gap"><h1>${n ? revTxt(t) : U.length ? '오늘 복습 끝' : '복습'}</h1><p>${n ? (devOn ? `약 ${mint(t)}분이에요. DEV 모드에서는 복습을 건너뛰고 바로 단원을 볼 수 있어요.` : `약 ${mint(t)}분이에요. 강제 모드를 꺼도 오늘 몫을 마쳐야 새 단원이 열려요.`) : `내일은 약 ${Math.round(F7[1]) || 0}분이 기다리고 있어요.`}</p>${over > 0 ? `<p class="sm">밀린 ${over}개는 며칠에 나눠서 나와요. 한꺼번에 하지 않아도 돼요.</p>` : ''}${nw > 0 ? `<p class="sm">아직 안 본 새 카드 ${nw}장은 매일 조금씩 섞여 나와요.</p>` : ''}${n ? '<div><button class="b p" data-a="rev" data-v="all">복습 시작하기</button></div>' : over > 0 || nw > 0 ? `<div><button class="b" data-a="rev" data-v="more">${over > 0 ? '밀린 것' : '새 카드'} 더 하기</button></div>` : ''}</div>
    <div class="week" role="img" aria-label="앞으로 7일 복습 시간: ${F7.map((v, i) => wd(i) + ' ' + Math.round(v) + '분').join(', ')}">${F7.map((v, i) => `<div><span class="sm">${Math.round(v)}분</span><i style="height:${Math.max(3, v / mx * 100)}px"></i><span class="sm">${wd(i)}</span></div>`).join('')}</div></div></div>
    <section class="w gap" style="gap:36px"><div><h2>오늘 다시 볼 것</h2>${row('card', '카드', '영어 단어, 시험 문장 빈칸, 그래프 그려 보기')}${row('core', '막혔던 핵심 질문', '왜 그런지 말로 답하기')}${row('unit', '단원 떠올리기', '안 보고 쓰기, 핵심 질문, 3문제')}${row('wrong', '틀렸던 문제', '숫자를 바꿔서 다시 풀기')}${hd ? `<div class="un"><span class="num">${hd}</span><div><h3>시험형 문제에서 놓친 부분</h3><p class="sm mu">노트에 다시 쓰고 채점 기준과 비교하기</p></div><button class="b s" data-a="hrev">이것만</button></div>` : ''}${pd ? `<div class="un"><span class="num">${pd}</span><div><h3>기출에서 잃은 문제</h3><p class="sm mu">시험지에서 그 문제만 다시 풀기</p></div><button class="b s" data-a="go" data-v="paper">보기</button></div>` : ''}</div>
    ${(() => {
      /* === TMR_REVIEW_PREVIEW_V3 === */
      const d1 = day(1), C = cap();
      const tUnits = UNITS.filter(u => okd(u) && S.units[u.id]?.rd === d1);
      // 실제로 한 번 이상 본 카드(!unseen)만 내일 복습으로 집계 (단원 완료 시 자동 생성된 미학습 새 카드 제외)
      const tCards = Object.entries(S.cards).filter(([, c]) => c && c[0] === d1 && !unseen(c));
      const tWrong = Object.entries(S.wrong).filter(([k, w]) => w && w.due === d1 && BY[k.split(':')[0]]);
      const tCore = Object.entries(S.cq).filter(([k, c]) => c && c.due === d1 && BY[k.split('~')[0]]);
      const capU = Math.min(C.unit, tUnits.length), capC = Math.min(C.card, tCards.length), capW = Math.min(C.wrong, tWrong.length), capQ = Math.min(C.core, tCore.length);
      const totalTmr = capU + capC + capW + capQ;
      const tmrMin = totalTmr ? Math.max(1, Math.round(capU * MIN.unit + capC * MIN.card + capW * MIN.wrong + capQ * MIN.core)) : 0;
      const uNames = arr => {
        const ids = [...new Set(arr.filter(Boolean))];
        if (!ids.length) return '';
        const shown = ids.slice(0, 5).map(id => BY[id] ? `<span class="nm ${BY[id].s}">${BY[id].t}</span>` : '').filter(Boolean);
        return shown.join(', ') + (ids.length > 5 ? ` 외 ${ids.length - 5}단원` : '');
      };
      const shownCards = tCards.slice(0, capC);
      const cVoc = shownCards.filter(([k]) => k[0] === 'v').length;
      const cSen = shownCards.filter(([k]) => k[0] === 's').length;
      const cGrp = shownCards.filter(([k]) => k[0] === 'g').length;
      const cardUids = shownCards.flatMap(([k]) => {
        const p = k.split(':');
        if (p[0] === 'g') return gun(p[1]).map(u => u.id);
        return BY[p[1]] ? [p[1]] : [];
      });
      const wrongUids = tWrong.slice(0, capW).map(([k]) => k.split(':')[0]);
      const coreUids = tCore.slice(0, capQ).map(([k]) => k.split('~')[0]);
      const rows = [];
      if (capU) rows.push(`<div class="tmr-row"><span class="tmr-cnt">${capU}</span><div><b>단원 떠올리기</b>${tUnits.length > capU ? ` <span class="sm mu">(예정 ${tUnits.length}단원 중 내일 몫)</span>` : ''}<p class="sm mu">${uNames(tUnits.slice(0, capU).map(u => u.id))}</p></div></div>`);
      if (capC) {
        const parts = [cVoc && `단어 ${cVoc}`, cSen && `문장 ${cSen}`, cGrp && `그래프 ${cGrp}`].filter(Boolean).join(' · ');
        rows.push(`<div class="tmr-row"><span class="tmr-cnt">${capC}</span><div><b>카드 복습</b> <span class="sm mu">(${parts})</span>${cardUids.length ? `<p class="sm mu">${uNames(cardUids)}</p>` : ''}</div></div>`);
      }
      if (capQ) rows.push(`<div class="tmr-row"><span class="tmr-cnt">${capQ}</span><div><b>막혔던 핵심 질문</b><p class="sm mu">${uNames(coreUids)}</p></div></div>`);
      if (capW) rows.push(`<div class="tmr-row"><span class="tmr-cnt">${capW}</span><div><b>틀렸던 문제</b><p class="sm mu">${uNames(wrongUids)}</p></div></div>`);
      let nextMsg = '';
      if (!totalTmr) {
        const futureDates = [
          ...UNITS.filter(u => okd(u) && S.units[u.id]?.rd > d1).map(u => S.units[u.id].rd),
          ...Object.values(S.cards).filter(c => c && c[0] > d1 && !unseen(c)).map(c => c[0]),
          ...Object.values(S.wrong).filter(w => w && w.due > d1).map(w => w.due),
          ...Object.values(S.cq).filter(c => c && c.due > d1).map(c => c.due)
        ].sort();
        nextMsg = futureDates.length ? ` 가장 가까운 다음 복습은 <b>${whenT(futureDates[0])}</b>(${md(futureDates[0])})에 예정돼 있어요.` : '';
      }
      return `<div class="tmr-box gap"><div class="hd2"><h2>내일 기다리는 복습</h2><span class="sm mu">${md(d1)} · 약 ${tmrMin}분</span></div>${totalTmr ? `<div class="tmr-list">${rows.join('')}</div>${over > 0 ? `<p class="sm mu">밀린 복습 일부(${over}개 중 하루 몫)도 함께 나눠서 나올 수 있어요.</p>` : ''}` : `<p class="sm mu">내일 새로 돌아오는 복습은 없어요.${over > 0 ? ` 대신 밀린 복습 일부가 나눠서 나와요.` : nextMsg}</p>`}</div>`;
    })()}
    ${odBox(ks)}
    <div class="duo"><div class="mock gap"><h2>약한 단원 집중 복습</h2>${wk.length ? `<p>${wk.map(u => `<span class="nm ${u.s}">${u.t}</span>`).join(', ')}</p><p class="sm mu">정답률이 가장 낮은 단원이에요. 복습 날짜가 아니어도 할 수 있어요.</p><div><button class="b" data-a="rev" data-v="weak">${wk.length}단원 복습하기</button></div>` : '<p class="mu">단원을 통과하면 약한 단원을 골라 줘요.</p>'}</div>
    <div class="mock gap"><h2>한 장 총정리</h2><p>배운 단원의 핵심, 공식, 실수만 모았어요. 시험 전에는 내용을 가리고 떠올려 보세요.</p><div><button class="b" data-a="go" data-v="sum">총정리 보기</button></div></div></div>
    <div class="gap" style="gap:10px"><h2>최근 7일 복습</h2><div class="rv7">${w7.map(d => `<div class="${S.rvd[d] ? 'on' : ''}"><i role="img" aria-label="${md(d)} ${S.rvd[d] ? '복습함' : '안 함'}">${S.rvd[d] ? '✓' : ''}</i><span class="sm">${d === day() ? '오늘' : '일월화수목금토'[new Date(d + 'T00:00').getDay()]}</span></div>`).join('')}</div><p class="sm mu">${(k => k >= 6 ? '아주 좋아요. 이 흐름이면 배운 것이 거의 안 사라져요.' : k >= 3 ? `7일 중 ${k}일 했어요. 짧게라도 매일 하는 쪽이 몰아서 하는 것보다 오래 남아요.` : '하루 10분이라도 매일 하는 게 가장 중요해요.')(w7.filter(d => S.rvd[d]).length)}</p></div>
    ${handBox()}
    ${missView()}
    <div class="gap"><h2>기억 상태</h2><p class="mu">칸이 찰수록 오래 기억하는 단원이에요. 약한 단원이 위에 있어요.</p><div>${mem.map(u => { const o = S.units[u.id], st = S.stat[u.id]; return `<div class="un ${u.s}" style="grid-template-columns:minmax(0,1fr) auto"><div><h3>${u.t}</h3><p class="sm mu"><span class="nm">${nmW(u.s)}</span> · ${o.ok ? '다음 복습 ' + whenT(o.rd || day()) : '아직 통과 전'}${st ? ` · 정답률 ${Math.round(st[1] / st[0] * 100)}%` : ''}</p><span class="mem" role="img" aria-label="기억 단계 ${o.ok ? (o.rs || 0) + 1 : 0} / 6">${STEP.map((_, i) => `<i class="${o.ok && i <= (o.rs || 0) ? 'on' : ''}"></i>`).join('')}</span></div><button class="b s" data-a="${o.ok ? 'rev' : 'unit'}" data-v="${u.id}">${o.ok ? '지금 떠올리기' : '다시 배우기'}</button></div>`; }).join('')}</div></div>
    <div class="sum sec"><h2>복습이 돌아오는 규칙</h2><p>기억하면 간격이 1일, 3일, 7일, 14일, 30일, 60일로 늘어나고, 잊으면 내일 다시 나와요. 막힌 핵심 질문은 1일, 3일, 7일 뒤에 다시 물어봐요. 단원 복습에서 두 번 연속 막히면 통과가 풀려서 처음부터 다시 배워요. 목표 탭에 시험 날짜를 넣으면 그 과목의 시험 뒤로 넘어갈 복습을 시험 전 며칠로 당겨 와요.</p></div></section>`;
  },
  ...LKVIEW, hw: () => hwView(), eng: () => window.ENG_MOD ? window.ENG_MOD.view() : '<section class="w gap"><h1>EAP &amp; IELTS</h1><p class="mu">영어 모듈을 불러오지 못했어요. 새로고침해 주세요.</p></section>', lap: () => lapView(), aim: () => aimView(), hub: () => hubView(), fm: () => fmView(), lock: () => lockView(), write: () => wrView(), wguide: () => wgView(), paper: () => ppView(), work: () => wkView(), hand: () => handView(), mx: () => mxView(), prep: () => prepView(), how: () => howView(), sum: () => sumView(), rec: () => recView(), report: () => { try { return repView(); } catch (e) { console.error('repView:', e); return `<section class="w gap" style="gap:16px">${backB()}<h1>성장 리포트</h1><p class="mu">리포트를 그리는 중 오류가 났어요: ${esc(e?.message || String(e))}</p></section>`; } },
  words() {
    const n = k => wordList(Object.assign({}, wd, { s: k, u: '', q: '' })).length, chip = (a, k, t, on) => `<button class="chip" data-a="${a}" data-v="${k}" aria-pressed="${on}">${t}</button>`;
    return `<section class="w gap" style="gap:24px"><div class="gap" style="gap:6px"><h1>전공 용어 사전</h1><p class="mu">IFY 전공 과목 영단어를 언제든 검색하고 ★ 즐겨찾기로 모아둘 수 있어요.</p></div>
    <div class="row" role="group" aria-label="과목">${[['all', '전체']].concat(GSUB).map(([k, t]) => chip('ws', k, `${t} ${n(k)}`, wd.s === k)).join('')}</div>
    ${wuBox()}
    <label class="f">찾기<input id="wq" type="search" autocomplete="off" placeholder="영어나 한국어로 검색" value="${esc(wd.q)}"></label>
    <div class="row" style="gap:10px 24px"><div class="row" role="group" aria-label="가리기">${[['', '다 보기'], ['ko', '뜻 가리기'], ['en', '영어 가리기']].map(([k, t]) => chip('wh', k, t, wd.h === k)).join('')}</div><div class="row" role="group" aria-label="순서">${[['unit', '단원 순서'], ['abc', 'ABC 순서']].map(([k, t]) => chip('wo', k, t, wd.o === k)).join('')}</div></div>
    <div id="wl">${wordsHtml()}</div></section>`;
  },
  goal() {
    const p = pcts(), c = S.cfg, now = SK.reduce((t, s) => t + PT[c.cur[s]], 0), tar = SK.reduce((t, s) => t + PT[c.tar[s]], 0), T = SK.reduce((t, s) => t + mins(s, 7), 0);
    return `<section class="w gap" style="gap:34px"><div class="gap"><h1>목표</h1><p>${SK.map(s => `<span class="${s}"><span class="nm">${nmW(s)}</span> ${c.cur[s]} → <b>${c.tar[s]}</b></span>`).join(' · ')}${window.ENG_MOD?.goalInline ? ' · ' + window.ENG_MOD.goalInline() : ''}</p><h2>과목 비율</h2><div id="rtb">${rtBar()}</div>
    <p>${NSW} 과목은 대학에 낼 점수에서 <b>무게가 똑같아요.</b> 그래서 목표까지 많이 남은 과목과 시험이 가까운 과목에 시간을 많이 주고, 전공 관련성은 조금만 더했어요. 어느 과목도 20% 아래로는 안 내려가요.</p><div class="row"><button class="b p" data-a="go" data-v="report">내 성장 리포트</button><button class="b" data-a="go" data-v="aim">목표까지 하루 공부량</button><button class="b" data-a="subgo">과목 바꾸기</button><button class="b" data-a="svgo">기록 저장·백업</button></div></div>
    ${window.ENG_MOD?.goalCard ? window.ENG_MOD.goalCard() : ''}
    ${exBox()}
    <div class="two"><div class="gap"><h2>직접 조절하기</h2>${TARN}${degBox('dg', deg().id, '학과')}${SK.map(s => { const g = GR.map(x => [x, `${x} ${PC[x]}`]), n = SUBJECTS[s].ko; return `<div class="gset ${s}"><b class="nm">${n}</b><div class="g2"><label class="sm">지금 예상${sel('gcur-' + s, c.cur[s], g)}</label><label class="sm">목표${sel('gtar-' + s, c.tar[s], tarG(c.cur[s]))}</label></div><label class="sm">공부 비중<input type="range" id="adj-${s}" min="0.5" max="1.5" step="0.1" value="${+c.adj[s] || 1}" aria-label="${n} 비중"><span class="row mu" style="justify-content:space-between" aria-hidden="true"><span>적게</span><span>많이</span></span></label></div>`; }).join('')}${window.ENG_MOD?.goalControls ? window.ENG_MOD.goalControls() : ''}<p class="sm mu">성적과 비중은 바꾸는 즉시 저장되고, 위의 비율과 오늘 계획에 반영돼요.</p><p class="sm mu">${(([a, b]) => /^(none|other)$/.test(deg().id) ? '학과를 고르면 그 학과에서 많이 쓰는 과목에 조금 더 줘요.' : a[1] - b[1] < .06 ? '이 학과는 ' + NSW + ' 과목을 고르게 써서 가중치가 거의 같아요.' : `${SUBJECTS[a[0]].ko}에 가장 많은 가중치를 줬어요.`)(SK.map(s => [s, degW(s)]).sort((x, y) => y[1] - x[1]))} 전공 가중치는 대학 기준이 아니라 이 앱이 정한 값이에요.</p></div>
    <div class="gap"><h2>최근 7일 실제 공부</h2>${SK.map(s => { const m = Math.round(mins(s, 7)); return `<div class="tr ${s}"><span class="nm">${nmW(s)}</span><span class="tk"><i style="width:${T ? m / T * 100 : 0}%"></i></span><span class="sm">${m}분${T ? ` · ${Math.round(mins(s, 7) / T * 100)}%` : ''}</span></div>`; }).join('')}<p class="sm mu">비율보다 덜 한 과목이 다음 계획에 먼저 들어가요.</p>
    <h2>NCUK 점수</h2><p>지금 <b>${now}점</b>, 목표는 <b>${tar}점</b>이에요. 등급이 하나 오를 때마다 8점이 올라요(U에서 E만 16점). 96점과 영어 조건을 채우면 NCUK 협력 대학 입학이 보장되지만, 학교와 학과를 고를 수 있다는 뜻은 아니에요.</p></div></div>
    ${/^(none|other)$/.test(deg().id) ? '' : `<div class="gap"><h2>${deg().t.split(' (')[0]}에서 이렇게 써요</h2><div class="maj">${degNote(deg())}</div><div>${Object.entries(deg().u).filter(([k]) => ACTU.has(k)).map(([k, x]) => `<div class="un ${BY[k].s}"><span class="dot ${okd(BY[k]) ? 'full' : S.units[k] ? 'half' : ''}" role="img" aria-label="${okd(BY[k]) ? '통과' : '아직 통과 전'}"></span><div><h3>${BY[k].t}</h3><p class="sm mu">${x}</p></div><button class="b s" data-a="unit" data-v="${k}">열기</button></div>`).join('') || '<p>이 학과와 바로 이어지는 단원은 지금 고른 ' + NSW + ' 과목에 없어요. 위에 적힌 확인할 것을 먼저 보세요.</p>'}</div><p class="sm mu">입학 조건은 영국 고등학교 과목 안내를 바탕으로 한 일반적인 설명이에요. 해마다, 대학마다 다르니 지원할 학과의 홈페이지와 센터에 꼭 확인하세요.</p></div>`}
    <div class="gap"><h2>점수가 나오는 곳</h2><p class="sm mu">${SK.some(s => /econ|biz/.test(s)) ? '경제와 경영은 2025년 9월 NCUK 안내 기준이에요. ' : ''}${SK.includes('biz') ? '경영의 프로젝트와 일지가 각각 몇 %인지는 안내에 없어서 합쳐서 표시했어요. ' : ''}${SK.some(s => /tech|fm|chem|bio/.test(s)) ? 'Technical, Further, 화학, 생물은 IEN 신입생 실라버스 기준이에요.' : ''}</p><div class="gap">${SK.map(s => `<div class="${s}"><p class="nm">${nmW(s)}</p><div class="bar" style="gap:2px;height:34px" aria-hidden="true">${EXAM[s].map(([, n]) => `<div class="sm" style="width:${n}%">${n}%</div>`).join('')}</div><p class="sm mu">${EXAM[s].map(([t, n]) => t + ' ' + n + '%').join(', ')}</p></div>`).join('')}</div></div>
    <div class="row" id="sets"><button class="b" data-a="setgo">공부 설정 열기</button></div>
    <div class="row"><button class="b" data-a="go" data-v="setup">과목, 성적, 공부량 바꾸기</button></div>
    ${svBox()}${resetBox()}</section>`;
  },
  session() {
    if (ses.k === 'fc') return fcView(); if (ses.k === 'voc') return vocView();
    const u = ses.u ? BY[ses.u] : null, cls = u ? u.s : '', top = `<div class="top"><div class="w"><button class="b s" data-a="quit">${ses.step === 'end' ? '닫기' : '그만하기'}</button><span class="clock" id="clock" aria-label="남은 시간"></span></div></div>`;
    if (ses.step === 'read' && ses.lv === 1) return top + easyRead(u);
    if (ses.step === 'read') return top + `<section class="w"><div class="study ${cls}"><div><p class="nm">${SUBJECTS[u.s].ko} · <span lang="en">${u.en}</span></p><h1>${u.t}</h1></div>${EASY[u.id] ? '<div><button class="b s" data-a="lv" data-v="1">쉬운 설명 보기</button></div>' : ''}${PRE[u.id] && PRE[u.id].some(i => !okd(BY[i])) ? `<p class="mu">먼저 알면 좋은 단원: ${PRE[u.id].filter(i => !okd(BY[i])).map(i => `<button class="b s" data-a="unit" data-v="${i}">${BY[i].t}</button>`).join(' ')}</p>` : ''}${deg().u[u.id] ? `<div class="maj"><p><b>${deg().t.split(' (')[0]}에서는</b> ${deg().u[u.id]}</p></div>` : ''}${u.sem && okd(u) && lpO().n > 1 ? `<div class="start gap"><p><b>지금은 ${lpNm()}이에요.</b> 설명을 다시 읽기 전에 문제부터 풀어 보세요. 지난 회독과 다른 문제가 나와요. 막히면 그때 아래 설명에서 그 부분만 읽으세요.</p><div><button class="b p" data-a="quiz">문제부터 풀기</button></div></div>` : ''}${lesson(u, `<div class="gap${ses.tmask ? ' tmasked' : ''}"><div class="hd2"><h2>시험지에 나오는 단어</h2><button type="button" class="chip" data-a="tmask" aria-pressed="${!!ses.tmask}">${ses.tmask ? '뜻 다시 보기' : '뜻 가리고 테스트'}</button></div>${fold(u) ? wordsDl(u.terms.slice(0, 6), u.id) + more(`단어 ${u.terms.length - 6}개 더 보기`, wordsDl(u.terms.slice(6), u.id)) : wordsDl(u.terms, u.id)}</div><div class="gap"><h2>이 문장은 손으로 써 보세요</h2><p class="en" lang="en">${esc(u.sent)}</p></div><div class="sum sec"><h2>한눈에 다시 보기</h2>${u.body.map(b => `<p>${b}</p>`).join('')}</div><div class="mchk gap"><h3>문제 풀기 전 개념 점검</h3><label class="ck"><input type="checkbox"> 핵심 개념과 원리를 내 말로 설명할 수 있어요</label><label class="ck"><input type="checkbox"> 시험 영어 용어${FML[u.id] ? '와 공식' : ''}을 확인했어요</label><label class="ck"><input type="checkbox"> 대표 예제와 자주 틀리는 포인트를 확인했어요</label></div><div class="row"><button class="b p" data-a="quiz">이해했어요, 문제 풀기</button>${wrFor(u.id).slice(0, 1).map(x => `<button class="b" data-a="wgo" data-v="${x.id}">이 단원으로 글쓰기</button>`).join('')}</div>${rpB('ls|' + u.id)}`)}</div></section>`;
    if (ses.k === 'place' && ses.step === 'intro') return placeIntro();
    if (ses.k === 'place' && ses.step === 'end') return placed();
    if (ses.k === 'review' && ses.step === 'end') return reviewEnd();
    if (ses.k === 'test' && ses.step === 'end') return ses.kn ? knEnd() : testEnd();
    if (ses.step === 'end') {
      const p = Math.round(ses.n / ses.qs.length * 100), nx = S.plan.items.findIndex(i => !i.done);
      return top + `<section class="w"><div class="study ${cls}"><h1>${ses.qs.length}문제 중 ${ses.n}개</h1><p>${u ? (ses.lv === 1 ? (p >= PASS * 100 ? `‘${u.t}’의 쉬운 단계를 통과했어요. 다음에 이 단원이 나오면 시험 수준으로 이어서 해요. ` : `‘${u.t}’의 쉬운 단계를 한 번 더 해요. 다음 계획에 다시 나와요. `) : p >= PASS * 100 ? `‘${u.t}’ 통과예요. ` : `‘${u.t}’ 단원은 아직이에요. 다음 계획에 다시 나와요. `) : ''}${ses.n < ses.qs.length ? `틀린 문제는 내일 다시 보여 줄게요. ${ses.lv === 1 ? '핵심 단어 다섯 개도' : '이 단원의 단어와 그래프도'} 내일부터 복습에 나와요.` : '전부 맞혔어요.'} ${ses.m}분 공부했어요.</p>${u && u.sem && ses.lv !== 1 && p >= PASS * 100 ? lpSay(u) : ''}${p < PASS * 100 && u && PRE[u.id] ? `<div class="start gap"><p><b>앞 단원이 비어 있어서 막혔을 수도 있어요.</b> 이 단원에 쓰이는 내용을 먼저 보면 훨씬 쉬워져요.</p><div class="row">${PRE[u.id].map(i => `<button class="b s" style="border-color:currentColor" data-a="unit" data-v="${i}">${BY[i].sem ? '' : '기초: '}${BY[i].t}</button>`).join('')}</div></div>` : ''}${nx >= 0 ? `<p>5분 쉬고 다음으로 넘어가요. 다음 차례: <b>${itemT(S.plan.items[nx])}</b></p>` : '<p><b>오늘 계획을 다 끝냈어요.</b></p>'}<div class="row">${nx >= 0 ? `<button class="b p" data-a="start" data-v="${nx}">다음 시작하기</button>` : ''}${u && ses.n < ses.qs.length ? `<button class="b" data-a="reread">틀린 개념 다시 보기</button>` : ''}<button class="b" data-a="quit">${ses.hub ? '단원으로 돌아가기' : '오늘 화면으로'}</button>${u && !ses.hub ? `<button class="b" data-a="hub" data-v="${u.id}">이 단원 다음 단계 보기</button>` : ''}</div></div></section>`;
    }
    const q = ses.qs[ses.i], d = ses.done;
    if (ses.k === 'place') return place(q);
    if (q.c) return cardView(q);
    if (q.rc) return recallView(q);
    if (q.cq) return cqView(q);
    return top + `<section class="w"><div class="study ${BY[q.u].s}"><div class="gap" style="gap:8px"><div class="hd2"><p class="sm mu"><span class="nm">${ses.kn ? '확인 시험: ' + BY[ses.kn].t : ses.lq ? '아는 단원 확인' : ses.k === 'test' ? '모의시험' : BY[q.u].t}</span>${q.again ? ' · 다시 한 번' : ''} · <b class="tn">${ses.k === 'flow18' ? '연습 ' + ses.count18 + '번' + (ses.flow ? ` · 유형 ${ses.flow.at} / ${ses.flow.all}${ses.flow.lap > 1 ? ` (${ses.flow.lap}바퀴째)` : ''}` : '') : (ses.i+1)+' / '+ses.qs.length}</b></p>${ses.k !== 'test' ? `<span class="sm mu tn">맞힘 ${ses.n}</span>` : ''}</div><div class="qbar" aria-hidden="true"><i style="width:${Math.round(((ses.i + (d ? 1 : 0)) / Math.max(1, ses.qs.length)) * 100)}%"></i></div></div><div class="qq" lang="en">${q.q}</div>${ses.k === 'test' ? '' : (ses.k === 'review' && canSay && /[A-Za-z]{2,}/.test(sayT(q.q)) ? `<div class="row" style="gap:8px">${sayB(sayT(q.q), '🔊 영어 듣기')}${!(ses.ko || d || !BY[q.u].sem || /:e:/.test(q.key)) ? '<button class="b s" data-a="ko">한국어로 보기</button>' : ''}</div>${ses.ko || d || !BY[q.u].sem || /:e:/.test(q.key) ? `<p class="mu">${q.ko}</p>` : ''}` : (ses.ko || d || !BY[q.u].sem || /:e:/.test(q.key) ? `<p class="mu">${q.ko}</p>` : '<div><button class="b s" data-a="ko">한국어로 보기</button></div>'))}
    ${q.parts ? partsView(q, d, ses.k === 'test') : ''}${q.num || q.parts ? (d ? '' : `<form id="num" class="row"><input id="ans" inputmode="text" autocomplete="off" aria-label="답" placeholder="답" style="width:9em;font-size:20px"><button class="b p">확인</button></form><p class="sm mu" id="hint">음수는 -3, 분수는 3/4처럼 써요. 계산기를 써도 돼요.${piH(q)}</p>`) : `<div class="opt">${q.opts.map((o, i) => `<button data-a="pick" data-v="${i}" lang="en"${d ? ' disabled' : ''} class="${d ? (o.r ? 'r' : d.got === i ? 'x' : '') : ''}">${o.t}</button>`).join('')}</div>`}
    ${d ? `<div class="ans ${d.right ? 'r' : 'x'}" role="status"><p><b>${q.parts ? (d.right ? '모든 단계를 맞혔어요.' : `${q.parts.length}단계 중 ${q.pr.filter(r => r.right).length}단계를 맞혔어요. 모두 맞혀야 맞은 문제로 세요.`) : d.right ? '맞았어요.' : q.num ? `정답은 ${String(+q.a.toFixed(Math.abs(q.a) < .1 ? 5 : 3)).replace('-', '−')}${d.got != null ? ` (내 답 ${esc(d.got)})` : ''}` : '틀렸어요. 색이 칠해진 답을 확인하세요.'}</b></p>${q.num && !d.right ? (t => t && `<p>${t}</p>`)(msSay(d.got, q)) : ''}${q.how ? `<p>${q.how}</p>` : ''}</div>${d.right || q.again ? '' : whyBox(q)}<div><button class="b p" data-a="next" id="nx">${ses.k === 'flow18' || ses.i + 1 < ses.qs.length ? '다음 문제' : '결과 보기'}</button></div>${rpB('q|' + q.key)}` : '<div><button class="b s" data-a="idk">아직 모르겠어요</button></div>'}</div></section>`;
  }
};
const clkP = (e, h) => { if (e._h !== h) { e._h = h; e.innerHTML = h; } }; // 글자가 바뀔 때만 다시 그린다
function clock() { const e = document.getElementById('clock'); if (ses) poSet(); if (!e || !ses || ses.k === 'place') return; if (poOn() && ses.k !== 'test') { const t = ses.step === 'end' ? '' : mss(poLeft()); e.title = '쉬는 시간까지'; e.setAttribute('aria-label', '쉬는 시간까지 남은 시간'); clkP(e, t && `<small>쉬는 시간까지</small> ${t}`); return; } if (ses.k !== 'test') { const t = ses.step === 'end' ? '' : mss(Math.max(0, (Date.now() - ses.t0) / 1000)); e.title = '지난 시간'; e.setAttribute('aria-label', '지난 시간'); clkP(e, t && `<small>지난 시간</small> ${t}`); return; } const l = (ses.lim || BLOCK) * 60 - Math.floor((Date.now() - ses.t0) / 1000); if (ses.step === 'end') { e.textContent=''; return; } showTime(e, mss(l), -l*1000); }
const navFit = () => { const nt = app.querySelector('.nav-tabs'), ac = nt?.querySelector('button[aria-current="page"]'); if (!nt || !ac) return; let t = nt.scrollLeft; if (!ac.nextElementSibling) t = nt.scrollWidth; else if (!ac.previousElementSibling) t = 0; else { const tr = nt.getBoundingClientRect(), ar = ac.getBoundingClientRect(); if (ar.right > tr.right - 2) t = nt.scrollLeft + Math.ceil(ar.right - tr.right) + 24; else if (ar.left < tr.left + 2) t = Math.max(0, nt.scrollLeft - Math.ceil(tr.left - ar.left) - 24); } nt.scrollLeft = t; try { nt.scrollTo({ left: t, behavior: 'instant' }); } catch (e) {} };
// IEN_SAFE21_V1: 다음으로 넘어가는 단추는 모든 풀이 화면에서 맨 아래 같은 자리에 둔다
let nxT = 0;
const NXQ = '#nx[data-a=next],#nx[data-a=vnext],[data-a=rnext],' + ['more18', 'dnext', 'vgnext', 'aqnext', 'wrnext', 'mwnext', 'w43next'].map(x => `[data-v="${x}"]`).join();
const NXW = '.opt button[data-a=pick]:not(:disabled),#num,#eng-in20:not(:disabled),' + ['pick18', 'dpick', 'vgpick', 'aqpick', 'wrpick', 'mwpick', 'w43pick'].map(x => `[data-v^="${x}:"]:not(:disabled)`).join();
function nxBar() {
  const e = app.querySelector(NXQ), wait = !e && !(ses && /^(test|place|fc)$/.test(ses.k)) && !document.getElementById('eng-vgtmr') && app.querySelector(NXW);
  document.body.classList.toggle('nxon', !!(e || wait)); if (!e && !wait) return;
  const bar = document.createElement('div'), row = document.createElement('div'); bar.className = 'nxb'; bar.append(row);
  ((e || wait).closest('section') || app).append(bar);
  if (e) { const p = e.parentElement, all = [...p.children]; if (all.every(x => x.matches('button,a'))) { row.append(...all); p.remove(); } else row.append(e); }
  else if (wait.id === 'num') row.innerHTML = '<button type="submit" form="num" class="b p">정답 확인</button>'; // IEN_SAFE42_V1: a typed answer can be checked here too
  else if (wait.id === 'eng-in20') { row.innerHTML = '<button type="button" class="b p">정답 확인</button>'; row.firstChild.onclick = () => app.querySelector('[data-v="check20"]')?.click(); }
  else row.innerHTML = '<button type="button" class="b p" disabled>답하면 넘어갈 수 있어요</button>';
  nxT = performance.now();
  if (e) { const a = [...app.querySelectorAll('[role=status]')].filter(x => x.closest('.study,.eng-card')).pop(); if (a && a.getBoundingClientRect().top > innerHeight - 130) a.scrollIntoView({ block: 'end' }); }
}
// 두 번 눌러서 다음 화면의 단추까지 눌리지 않게 한다
app.addEventListener('click', e => { if (e.detail > 1 && e.target.closest?.('.nxb') && performance.now() - nxT < 300) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
// 짧은 알림. 잠깐 보였다가 저절로 사라진다
window.toast = t => {
  let e = document.getElementById('toast21'); if (!e) { e = document.createElement('div'); e.id = 'toast21'; e.setAttribute('role', 'status'); document.body.append(e); }
  e.textContent = t; e.className = 'on'; clearTimeout(window.toast.t); window.toast.t = setTimeout(() => { e.className = ''; }, 3600);
};
function render() {
  const _nsl = app.querySelector('.nav-tabs')?.scrollLeft || 0;
  if (!S.cfg) view = 'setup'; if (S.tm) swStop();
  if (S.cfg) {
    try { fmSync(); } catch (e) { console.error('fmSync:', e); }
    try { plan(); } catch (e) { console.error('plan:', e); }
    if (!S.plan || !Array.isArray(S.plan.items)) S.plan = { date: day(), less: 0, ord: 2, items: [] };
    try { if (!ses && !S.lk && lkAuto()) view = 'lkhome'; } catch (e) { console.error('lkAuto:', e); }
  }
  if (S.lk && !ses && !(view in LKV)) view = 'lkhome'; if (!S.lk && /^lk(home|paper|quit)$/.test(view)) view = 'today'; if (!S.lk && !ses && view !== 'lkend') lke = null;
  let _gate = false;
  try { _gate = !ses && S.cfg && view !== 'setup' && !(devOn && view === 'report') && fmMiss().length && !syHold(); } catch (e) { console.error('fmMiss:', e); }
  if (_gate || ses || (view !== 'eng' && !(view === 'mx' && window.ENG_MOD?.isMockActive?.()))) window.ENG_MOD?.pauseKan?.();
  if (_gate) app.innerHTML = devBar() + advBar() + '<main>' + fmGate() + '</main>';
  else { let _bh = ''; try { _bh = ses ? lkBar() + (S.lk ? V.session().replace('>그만하기<', '>다른 공부로<') : V.session()) : (S.lk ? lkBar() : S.cfg ? nav() : '') + '<main>' + (typeof V[view] === 'function' ? V[view]() : V.today()) + '</main>'; } catch (e) { console.error('render:', view, e); _bh = (S.cfg ? nav() : '') + `<main><section class="w gap" style="gap:16px"><h1>화면을 불러오지 못했어요</h1><p class="mu">${esc(e?.message || String(e))}</p><pre class="sm mu" style="white-space:pre-wrap;font-size:11px;opacity:.75">${esc((e?.stack || '').split('\n').slice(0, 4).join('\n'))}</pre><div class="row"><button class="b p" data-a="go" data-v="today">오늘 화면으로</button></div></section></main>`; } app.innerHTML = devBar() + advBar() + _bh; }
  if(inlineRest()){
    if(ses?.k==='learn'&&ses.step==='end')restBar();
    else poRest();
  }
  if(ses?.restEnded){
    const e=app.querySelector('#clock');
    if(e){e.removeAttribute('id');e.className='sm';e.setAttribute('role','status');e.removeAttribute('aria-label');e.textContent='쉬는 시간이 끝났어요';}
  }
  document.body.classList.toggle('lkd', !!document.getElementById('lkb')); document.body.classList.toggle('is-goal', !ses && !_gate && view === 'goal'); if ((lkm || buOf()) && !document.getElementById('lkp')) lkPop();
  { // 화학을 공부하는 화면에는 주기율표 단추를 붙인다
    const c = app.querySelector('.study.chem'); if (c && !app.querySelector('[data-a=ptab]')) { const h = `<button class="b s" data-a="ptab">${mxOn() ? 'Periodic Table' : '주기율표'}</button>`, k = c.querySelector(':scope > .row > [data-a=wback], :scope > .row > [data-a=hlist], :scope > .row > [data-a=pquit], :scope > .row > [data-a=mxback]'); // 뒤로 단추가 언제나 왼쪽 위
      if (k) k.insertAdjacentHTML('afterend', h); else c.insertAdjacentHTML('afterbegin', `<div>${h}</div>`); } }
  if (ses && ses.step === 'read' && FML[ses.u]) { // 배우는 화면에는 공식 단추를 붙인다. 문제를 풀 때는 스스로 떠올려야 해서 안 붙인다
    const h = `<button class="b s" data-a="fopen" data-v="${ses.u}">공식</button>`, b = app.querySelector('.study [data-a=ptab]'); if (b) { b.parentElement.classList.add('row'); b.insertAdjacentHTML('afterend', h); } else app.querySelector('.study')?.insertAdjacentHTML('afterbegin', `<div>${h}</div>`); }
  { const _nt = app.querySelector('.nav-tabs'); if (_nt && _nsl) _nt.scrollLeft = _nsl; navFit(); }
  fbFoot(); tpInit(); penMount(); clock(); updateExamClock(); mtStack(app); queueMicrotask(() => { mtStack(app); navFit(); }); requestAnimationFrame(() => { mtStack(app); navFit(); }); setTimeout(navFit, 60); setTimeout(navFit, 200);
  nxBar(); gate42 = _gate; arm42();
  const a = document.getElementById('ans') || (ses && document.getElementById('nx')); if (a) a.focus({ preventScroll: true });
}
// 탭에 없는 화면은 어느 탭에서 왔는지 기억했다가 왼쪽 위의 뒤로 단추로 돌아간다
const BKD = { hub: 'units', setup: 'goal', sum: 'review', report: 'goal' }, bkv = {}, backB = x => { const b = `<button class="b s q bk" data-a="go" data-v="${bkv[view] || BKD[view] || 'today'}">뒤로</button>`; return x ? b : `<div class="mxh">${b}</div>`; };
/* IEN_SAFE42_V1: 브라우저의 뒤로 가기(휴대폰의 뒤로 단추와 옆으로 밀기 포함)를 앱 안의 뒤로로 쓴다.
   오늘 화면이 아니거나 문제를 푸는 중이면 방문 기록에 칸을 하나 더 두고(ien: 1), 뒤로 가기로 그 칸이 빠지면 앱 안에서 한 단계만 돌아간다. 오늘 화면에서는 그대로 나간다 */
let trail42 = [], gate42 = 0;
const need42 = () => !!S.cfg && !gate42 && (!!ses || view !== 'today');
// IEN_SAFE52_V1: 용어 화면의 주소는 #terms. 안에서 쓰는 이름은 words 그대로이고, 예전 주소 #words도 열린다. 자료실은 #library이고 안에서는 graphs, 예전 주소 #graphs도 열린다
const adr52 = v => v === 'words' ? 'terms' : v === 'graphs' ? 'library' : v, scr52 = h => h === 'terms' ? 'words' : h === 'library' ? 'graphs' : h === 'ratio' ? 'goal' : h;
const tag42 = (n, h) => { try { history.replaceState({ ien: n }, '', '#' + adr52(h || view)); } catch (e) {} };
function arm42() { try { if (!need42() || history.state?.ien === 1) return; if (history.state?.ien !== 0) tag42(0); history.pushState({ ien: 1 }, '', '#' + adr52(view)); } catch (e) {} }
function step42() {
  const m = document.querySelector('#lvp,#p5p,#fop,#ptp,#rpp'); if (m) { m.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true })); return; }
  if (document.getElementById('lkp')) return;
  const b = app.querySelector('.top [data-a=quit]') || app.querySelector('.b.bk') || app.querySelector('[data-a=pquit]') || app.querySelector('[data-a=engmxback]') || app.querySelector('[data-a=enghome]') || app.querySelector('[data-a=eng][data-v=home]');
  if (b && !b.disabled) return b.click();
  if (S.lk) { if (view === 'lkhome') window.toast('잠금 중이에요. 잠금이 끝나면 나갈 수 있어요.'); else lvAsk(() => go('lkhome'), 0, 'go'); return; }
  const v = trail42.pop() || 'today'; lvAsk(() => { const t = trail42; go(v); trail42 = v === 'today' ? [] : t; }, () => { trail42.push(v); }, 'go');
}
addEventListener('popstate', () => {
  if (history.state?.ien !== 0 || !S.cfg) return; // 앞으로 가기나 직접 친 주소
  if (!need42()) { history.back(); return; }
  try { history.pushState({ ien: 1 }, '', '#' + adr52(view)); } catch (e) {} step42();
});
const go = v => { if (v !== 'hw' && v !== 'wguide') hw.tab = 0; if (v === 'ratio') v = 'goal'; if (v === 'today') trail42 = []; else if (v !== view && TABS[v] && TABS[view]) trail42 = trail42.filter(x => x !== v && x !== view).concat(view).slice(-10); if (v !== 'eng' && v !== 'mx' && window.ENG_MOD) window.ENG_MOD.resetActive(); else if (v !== 'eng' && window.ENG_MOD && !window.ENG_MOD.isMockActive?.()) { window.ENG_MOD.stopTimer(); window.ENG_MOD.pauseKan?.(); } /* === KAN_LEAVE_PAUSE_V1 === */ knS = null; if (!TABS[v] && TABS[view] && !ses) bkv[v] = view; if (v !== 'today') fv.tip = ''; if (view === 'hw' && v !== 'hw') hw = { ...hw, add: 0, und: null, said: '' }; if (v !== 'mx') { tf = cz = null; } if (v !== 'fm') { fv.said = fv.rs = fv.tt = ''; } if (v === 'write' && !ES().length) v = 'today'; sdr = null; wxA = 0; wxSaid = ''; wxB = null; smsg = ''; view = v; ses = null; ask = wrO = wrA = 0; wrU = null; if (location.hash !== '#' + adr52(v)) try { history.replaceState(history.state, '', '#' + adr52(v)); } catch (e) {} render(); scrollTo(0, 0); };
const ACT = {
  flow18: startFlow18,
  ptab() { ptOpen(); }, refr() { refr(); },
  rep_sub(v) { repSub = v; repPt = -1; render(); scrollTo(0, 0); },
  rep_pt(v) { repPt = +v; render(); },
  rep_mock(v) { if (SK.includes(v)) mxo = { s: v, r: mxR(v).some(x => x[0] === mxo.r) ? mxo.r : '1', h: mxo.h, m: repCalc(v).ge.known ? 'weak' : 'std' }; go('mx'); },
  rep_hand(v) { if (SK.includes(v)) hs = v; go('hand'); },
  rep_vocab(v) { wd.s = SK.includes(v) ? v : 'all'; wd.u = ''; go('words'); },
  rep_graph(v) { if (GRAPHS[v]) gsel = v; refT = 'g'; go('graphs'); },
  fmrd(v) { // 쉬는 요일을 켜고 끈다. 다 쉬면 약속이 없으니 하루는 남긴다
    const f = document.getElementById('fr'), i = +v; let r = f.value ? f.value.split(',').map(Number) : []; const n = document.getElementById('frn');
    if (r.includes(i)) r = r.filter(x => x !== i); else if (r.length > 5) { n.innerHTML = '<b>일주일에 하루는 공부하는 날이어야 해요.</b> 다른 요일을 먼저 빼세요.'; return; } else r.push(i);
    f.value = r.join(); n.textContent = rsNote(r); app.querySelectorAll('[data-a=fmrd]').forEach(b => b.setAttribute('aria-pressed', r.includes(+b.dataset.v))); },
  home() { if (S.lk) return go('lkhome'); if (view === 'today') { scrollTo({ top: 0, behavior: 'smooth' }); return; } go('today'); scrollTo(0, 0); },
  sub3, subgo() { if (S.lk) return go('lkhome'); go('setup'); document.getElementById('sb3')?.scrollIntoView({ block: 'start' }); },
  ...WACT, ...PACT, ...KACT, ...RACT, ...HACT, ...YACT, ...UACT, ...FACT, ...LACT, ...PACT2, ...REFACT, ...MACT, ...KNACT, ...GACT, ...NTACT, ...LPACT, ...FCACT, ...DEVACT,
  go: v => { if (v === 'paper') pv = { id: '', del: 0, said: '' }; go(v); }, start: v => begin(S.plan.items[+v], +v), quit() {
    if (ses && ses.kn && ses.step !== 'end' && !ses.i && knT(ses.kn)) { S.knt.c[ses.kn]--; save(); } // 한 문제도 안 풀고 나가면 본 것으로 세지 않는다
    if (ses && ses.k === 'review' && ses.step !== 'end' && ses.i && !S.tm) { const L = S.log[day()] = S.log[day()] || {}, s = BY[ses.qs[ses.i].u].s; L[s] = (L[s] || 0) + Math.min(60, Math.max(1, Math.round((Date.now() - ses.t0) / 60000))); save(); }
    if (ses && ses.k === 'learn' && ses.step !== 'end' && !S.tm) { const m = Math.min(60, Math.floor((Date.now() - ses.t0) / 6e4)), s = BY[ses.u].s, L = S.log[day()] = S.log[day()] || {}; if (m) { L[s] = (L[s] || 0) + m; save(); } } // 단원을 하다가 나와도 공부한 시간은 남긴다
    if (ses && ses.k === 'fc' && S.fc && S.fc.i >= S.fc.ks.length && !Object.values(S.fc.r).some(v => v < 2)) { S.fc = null; save(); } if (ses && /^(voc|fc)$/.test(ses.k)) return go('words');
    if (ses && ses.hub && ses.k !== 'test') return go('hub');
    if (ses?.k === 'flow18') return go('units');
    go(ses && ses.k === 'test' ? (/^(review|mx|lap|units)$/.test(ses.from) ? ses.from : 'today') : ses && ses.idx < 0 && ses.k === 'review' ? 'review' : 'today');
  },
  rev: v => startReview(v, v === 'all' ? S.plan.items.findIndex(i => i.k === 'review' && !i.done) : -1), rate: v => rate(+v), flip() { ses.open = 1; render(); },
  test: v => startTest(tsub, +v, S.plan.items.findIndex(i => i.k === 'test' && !i.done)), tsub(v) { tsub = v; render(); app.querySelector(`[data-a=tsub][data-v=${v}]`)?.focus({ preventScroll: true }); }, mock: () => go('mx'),
  quiz() { ses.step = 'quiz'; render(); scrollTo(0, 0); }, ko() { const v = document.getElementById('ans')?.value; ses.ko = 1; render(); if (v) document.getElementById('ans').value = v; }, idk: () => ses.k === 'place' ? placeNext(false, 'idk') : answer(false, null),
  place() {
    if (!FB.length) return go('today');
    const blocked = FB.find(needsReview);
    if (blocked) return reviewFirst(blocked.id, 'place');
    ses = { k: 'place', step: 'intro', qs: [], i: 0, t0: Date.now() }; render(); scrollTo(0, 0);
  },
  plgo: v => plStart(v || 'mid'),
  plretry() { ses = { k: 'place', step: 'intro', qs: [], i: 0, t0: Date.now() }; render(); scrollTo(0, 0); },
  eng: v => window.ENG_MOD && window.ENG_MOD.act(v, render),
  enghome: () => { if (window.ENG_MOD) { const y = window.ENG_MOD.goHome47(); render(); scrollTo(0, y); } }, // IEN_SAFE47_V1
  enggoal: () => { view = 'eng'; if (window.ENG_MOD) window.ENG_MOD.act('goal', render); else render(); },
  engmxback: () => { if (window.ENG_MOD) window.ENG_MOD.resetActive(); view = 'mx'; render(); scrollTo(0, 0); },
  base() { S.cfg.base = S.cfg.base ? 0 : 1; lapB('mb'); replan(); save(); if (view === 'units') go('today'); else render(); },
  ebase() { S.cfg.ebase = eb() ? 0 : 1; lapB('eb'); replan(); save(); if (view === 'units') go('today'); else { render(); app.querySelector('[data-a=ebase]')?.focus({ preventScroll: true }); } },
  gbase(v) { S.cfg.gb = { ...S.cfg.gb, [v]: bOn(v) ? 0 : 1 }; lapB('gb'); replan(); save(); if (view === 'units') go('today'); else { render(); app.querySelector(`[data-a=gbase][data-v=${v}]`)?.focus({ preventScroll: true }); } },
  easy() { S.cfg.easy = ez() ? 0 : 1; replan(); save(); render(); app.querySelector('[data-a=easy]')?.focus({ preventScroll: true }); },
  lv(v) { ses.lv = +v; ses.qs = quiz(BY[ses.u], ses.lv); ses.step = 'read'; render(); scrollTo(0, 0); },
  pick: v => ses.k === 'place' ? placeNext(ses.qs[ses.i].opts[+v].r, 'ans') : answer(ses.qs[ses.i].opts[+v].r, +v),
  next: () => step1(),
  /* === BOK_EASTER_EGG === */
  bok(v, el) {
    const now = Date.now();
    if (!window._bokS || now - window._bokS.t > 1500) window._bokS = { n: 0, t: now };
    window._bokS.n++; window._bokS.t = now;
    if (el) { el.classList.remove('wiggle'); void el.offsetWidth; el.classList.add('wiggle'); }
    if (window._bokS.n < 3) return;
    window._bokS.n = 0;
    document.getElementById('bok-fx')?.remove();
    const wrap = document.createElement('div');
    wrap.id = 'bok-fx'; wrap.className = 'bok-fx'; wrap.setAttribute('aria-live', 'polite');
    const words = ['福', '복', 'Fortune'];
    const colors = ['#ffd84d', '#ff5a6e', '#ffbe3b', '#ff8594', '#ffe98a'];
    let h = '<div class="bok-msg"><b>🧧 복이 쏟아졌어요!</b><span>2027년에는 계획한 일도, 목표 성적도 다 잘 될 거예요. 끝까지 파이팅!</span></div>';
    for (let i = 0; i < 42; i++) {
      const w = words[i % 3], left = (Math.random() * 94 + 2).toFixed(1);
      const dur = (2.3 + Math.random() * 1.7).toFixed(2), del = (Math.random() * 1.3).toFixed(2);
      const sz = w === 'Fortune' ? (17 + Math.floor(Math.random() * 10)) : (22 + Math.floor(Math.random() * 16));
      const c = colors[i % colors.length], rot = (170 + Math.floor(Math.random() * 21));
      h += `<span class="bok-drop" style="left:${left}vw;font-size:${sz}px;color:${c};--dur:${dur}s;--del:${del}s;--rot:${rot}deg">${w}</span>`;
    }
    wrap.innerHTML = h;
    document.body.appendChild(wrap);
    clearTimeout(window._bokT);
    window._bokT = setTimeout(() => wrap.remove(), 4800);
  },
  rjump(v) { if (!ses || ses.step !== 'read') return; const i = +v; ses.rd = i + 1; render(); const el = app.querySelector(`.stp[data-st="${i}"]`); if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); el.focus({ preventScroll: true }); } },
  tmask() { if (!ses) return; ses.tmask = !ses.tmask; render(); },
  reread() { if (!ses || !ses.u) return; ses.step = 'read'; ses.rd = 99; render(); scrollTo(0, 0); },
  rnext() { // 다시 그리지 않고 다음 부분만 연다
    const u = BY[ses.u], T = steps(u); ses.rd = Math.min(T.length, (ses.rd || 1) + 1); const e = app.querySelector(`.stp[data-st="${ses.rd - 1}"]`); e.hidden = false; document.getElementById('rn').innerHTML = rnav(u, T, ses.rd); const mp = app.querySelector('.cmap'); if (mp) mp.outerHTML = roadM(T, ses.rd); if (ses.rd >= T.length) document.getElementById('rest').hidden = false; e.focus({ preventScroll: true }); e.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); },
  rall(v) { S.cfg.all = +v; save(); render(); app.querySelector(`[data-a=rall][data-v="${v}"]`)?.focus({ preventScroll: true }); },
  exn(v) { const [k, all] = v.split(':'), b = app.querySelector(`.ex[data-x="${k}"]`), L = [...b.querySelectorAll('ol > li')], x = ses.xs = ses.xs || {}; x[k] = all ? L.length : Math.min(L.length, (x[k] || 0) + 1); L.forEach((e, i) => { e.hidden = i >= x[k]; }); const r = b.querySelector('.row'); if (x[k] >= L.length) r.remove(); else r.firstElementChild.textContent = '다음 줄 보기'; const q = L[x[k] - 1]; q.tabIndex = -1; if (x[k] >= L.length) q.focus({ preventScroll: true }); },
  async askc(v) {
    const u = BY[ses.u], T = steps(u), d = document.createElement('div'); d.innerHTML = +v < 0 ? '' : T[+v][1]; d.querySelectorAll('svg,button,.chk,[hidden]').forEach(e => e.remove());
    const m = `NCUK 파운데이션 ${SUBJECTS[u.s].ko}의 "${u.t}" (${u.en})를 공부하다가 이해가 안 되는 데가 있어.${+v < 0 ? '' : `\n\n내가 읽은 부분: ${T[+v][0]}\n---\n${[...d.querySelectorAll('h2,h3,p,li,td,th')].map(e => e.textContent.trim()).filter(Boolean).join('\n').slice(0, 2500)}\n---`}\n\n내가 막힌 곳: (여기에 적기)\n\n1. 어려운 말 없이 일상의 예로 다시 설명해 줘.\n2. 숫자나 상황을 하나 넣어서 한 단계씩 보여 줘.\n3. 끝에 내가 이해했는지 확인할 질문을 하나만 하고, 내 답을 기다려 줘.`;
    let ok = 0; try { ok = await Promise.race([navigator.clipboard.writeText(m).then(() => 1), new Promise(r => setTimeout(r, 1500, 0))]); } catch (e) {}
    const o = document.getElementById('askm'); if (o) o.innerHTML = ok ? '<p class="sm" role="status">복사했어요. Claude나 ChatGPT 같은 AI 대화창에 붙여 넣고 막힌 곳을 한 줄 적어 보내세요. AI도 틀릴 수 있어요.</p>' : `<p class="sm" role="status">자동 복사가 안 돼요. 아래 글을 직접 복사하세요.</p><textarea rows="6" readonly style="width:100%" aria-label="물어볼 글">${esc(m)}</textarea>`; },
  voc: () => vocStart(), vnext: () => vocNext(), vidk: () => vocMark(false, ''), vhint() { const v = document.getElementById('ans').value; ses.hint = 1; render(); document.getElementById('ans').value = v; },
  vpick(v) { const q = ses.L[ses.n], w = ses.ws[q.w]; vocMark(q.o[+v] === (q.t === 1 ? w.mean : w.full), +v); },
  vknow() { // 아는 단어는 빼고 다음 단어로 채운다. 일주일 뒤에 한 번만 확인한다
    const w = ses.ws[ses.L[ses.n].w]; for (const k of w.keys) { const c = S.cards[k]; if (!c || c[1] < 2) S.cards[k] = [later(7, k), 2, c ? c[2] : 0]; } save();
    const x = ses.rest.shift(), i = ses.L[ses.n].w; if (x) ses.ws[i] = x; else { ses.ws.splice(i, 1); ses.L.splice(ses.n, 1); ses.L.forEach((q, j) => { if (j >= ses.n) q.w--; }); if (!ses.ws.length) return go('words'); if (ses.n >= ses.L.length) { ses.n--; return vocNext(); } }
    render(); scrollTo(0, 0); },
  say(v) { sayGo(v); },
  wopen(v, b) {
    const li = b && b.closest('li'); if (!li) return;
    const old = li.querySelector('.wdet');
    if (old) { old.remove(); b.setAttribute('aria-expanded', 'false'); return; }
    if (canSay) sayGo(v);
    const x = wAll().find(w => w.en === v); if (!x) return;
    const pts = wParts(x.en), ex = wEx(x.en);
    const d = document.createElement('div');
    d.className = 'wdet';
    d.style.cssText = 'margin:8px 0 6px;padding:12px 14px;border-radius:10px;background:var(--tint);border:1px solid var(--line);display:grid;gap:8px;font-size:15px';
    d.innerHTML = `${pts.length ? `<p class="sm" style="margin:0"><b>어원 쪼개기:</b> ${pts.map(p => `<span lang="en"><b>${p[0]}</b></span>(${p[1]})`).join(' · ')}</p>` : ''}${ex ? `<p class="sm" style="margin:0" lang="en">${ex[0]}${ex[1] ? `<br><span class="mu" lang="ko">${esc(ex[1])}</span>` : ''}</p>` : ''}<div class="row" style="gap:8px">${sayB(x.en, '발음 다시 듣기')}${x.us.map(u => `<button type="button" class="b s" data-a="hub" data-v="${u.id}">단원 보기 · ${u.t}</button>`).join('')}</div>`;
    b.insertAdjacentElement('afterend', d);
    b.setAttribute('aria-expanded', 'true');
  },
  ms60go: v => msGo(v), ms60s(v) { msS = v; const y = scrollY; render(); scrollTo(0, y); app.querySelector(`[data-a=ms60s][data-v="${v}"]`)?.focus({ preventScroll: true }); },
  why(v) { const [k, c] = v.split('|'), i = S.why.findIndex(x => x.k === k && x.d === day()), o = i < 0 ? null : S.why.splice(i, 1)[0]; if (!o || o.c !== c) S.why = S.why.concat({ d: day(), k, c }).slice(-300); save(); const q = ses && ses.qs.find(x => x.key === k); if (!q) return; app.querySelectorAll('[data-why]').forEach(e => { if (e.dataset.why === k) e.innerHTML = whyIn(q); }); [...app.querySelectorAll('[data-a=why]')].find(e => e.dataset.v === v)?.focus({ preventScroll: true }); },
  whyw(v) { wd = { q: '', s: v, u: '', o: 'unit', h: 'ko' }; go('words'); },
  /* === GRAPH_NO_SCROLL_JUMP === */
  scene(v, el) {
    const [g, i] = v.split(':'); gi[g] = +i;
    const box = (el && el.closest('[data-gbox]')) || app.querySelector(`[data-gbox="${g}"]`);
    if (box) {
      const y = window.scrollY, oldTop = el ? el.getBoundingClientRect().top : null;
      box.outerHTML = gbox(g);
      const nb = [...app.querySelectorAll('[data-a=scene]')].find(b => b.dataset.v === v);
      if (nb) {
        if (oldTop != null) {
          const dy = nb.getBoundingClientRect().top - oldTop;
          if (Math.abs(dy) > 1) window.scrollTo({ top: y + dy, behavior: 'instant' });
        }
        nb.focus({ preventScroll: true });
      }
      return;
    }
    const o = [...app.querySelectorAll('details')].map(d => d.open); render(); app.querySelectorAll('details').forEach((d, n) => { d.open = !!o[n]; }); [...app.querySelectorAll('[data-a=scene]')].find(b => b.dataset.v === v)?.focus({ preventScroll: true });
  },
  graph(v) { const d = glist(gsub(v)).indexOf(v) > glist(gsub(gsel)).indexOf(gsel) ? '다음' : '이전'; gsel = v; render(); [...app.querySelectorAll('.gpick button:not([disabled])')].sort((a, b) => (b.textContent === d) - (a.textContent === d))[0]?.focus({ preventScroll: true }); },
  ws(v) { wd.s = v; wd.u = []; wxA = 0; wxSaid = ''; wxB = null; wdraw('ws', v); }, wh(v) { wd.h = v; wdraw('wh', v); }, wo(v) { wd.o = v; wdraw('wo', v); }, wf(v) { wd.f = v; wxA = 0; wxSaid = ''; wxB = null; wdraw('wf', v); },
  wfav(v) { S.wfav = S.wfav || {}; if (S.wfav[v]) delete S.wfav[v]; else S.wfav[v] = 1; save(); wdraw(); },
  studyfirst(v) { // IEN_SAFE32_V1: 다시 그린 뒤에도 누른 단추가 화면의 같은 자리에 있게 한다
    const at = () => app.querySelector(`[data-a=studyfirst][data-v="${v}"]`), y = at()?.getBoundingClientRect().top;
    S.cfg.studyFirst = /^(eng|ify)$/.test(v) ? v : 'free'; save(); render();
    const b = at(); if (!b) return; const d = b.getBoundingClientRect().top - y; if (Math.abs(d) >= 1) scrollBy({ top: d, behavior: 'instant' }); b.focus({ preventScroll: true });
  },
  engawlgo() { go('eng'); if (window.ENG_MOD?.act) window.ENG_MOD.act('w43', render); }, none() {}, // IEN_SAFE43_V1
  gsub(v) { gsel = glist(v)[0]; render(); app.querySelector(`[data-a=gsub][data-v=${v}]`)?.focus({ preventScroll: true }); },
  unit(v) { const n = S.plan.items.findIndex(i => i.u === v && !i.done); begin({ k: 'learn', u: v }, n); },
  swap(v) { const it = S.plan.items, i = it[+v]; if (!i || !BY[i.u]) return; const us = UNITS.filter(u => u.s === i.s && !u.sem === !BY[i.u].sem), at = us.findIndex(u => u.id === i.u); for (let k = 1; k <= us.length; k++) { const u = us[(at + k) % us.length]; if (!it.some(x => x.u === u.id || (x !== i && x.o === u.id)) && (!ld(u) || us.every(ld))) { i.o = i.o || i.u; i.u = u.id; if (i.u === i.o) delete i.o; break; } } save(); render(); },
  unswap(v) { // 한 줄만 원래 단원으로, 번호가 없으면 오늘 순서 전체를 추천 순서로
    const it = S.plan.items.filter(i => !i.done), back = i => { if (i.o) { i.u = i.o; delete i.o; } };
    if (v !== undefined) back(S.plan.items[+v]); else { it.some(i => i.o) ? it.forEach(back) : replan(); said = '처음 추천한 순서로 되돌렸어요.'; }
    save(); render(); said = '';
    if (v === undefined) app.querySelector('[data-a=unswap]:not([data-v])')?.focus({ preventScroll: true });
  },
  more() { const n = S.plan.items.filter(i => i.k === 'learn').length; fill(S.plan.items, n + 1); save(); begin(S.plan.items[S.plan.items.length - 1], S.plan.items.length - 1); },
  sem(v) { S.cfg.sem = v === 'mix' ? v : +v; replan(); save(); render(); },
  wrx(v) { if (S.wrong[v]) wrDel([v]); }, wrall() { wrDel(Object.keys(S.wrong).filter(k => BY[k.split(':')[0]])); },
  wrask(v) { wrA = +v; wrO = 1; render(); document.getElementById(wrA ? 'wra' : 'wrb')?.focus({ preventScroll: true }); },
  wrun() { for (const k in wrU) if (!S.wrong[k]) S.wrong[k] = wrU[k]; wrU = null; wrO = 1; save(); render(); document.getElementById('wrb')?.focus({ preventScroll: true }); },
  ask(v) { ask = v === '0' ? 0 : v; document.getElementById('rb').outerHTML = resetBox(view === 'setup'); const e = document.getElementById(ask ? 'ask' : 'rb'); e.focus({ preventScroll: !ask }); if (ask) e.scrollIntoView({ block: 'center' }); }, // 고치던 성적이 안 날아가게 이 칸만 다시 그린다
  reset(v) { bakPut(S, '초기화하기 전'); const o = S; S = fresh(); S.rev = o.rev; S.rz = Date.now(); if (o.ng) S.ng = o.ng; SEEN = null; wrClear(); if (v === 'log') { S.cfg = o.cfg; S.level = o.level; if (o.rd) S.rd = o.rd; if (o.vr) S.vr = { ...o.vr, x: '' }; if (o.dn) S.dn = o.dn; if (o.st && o.st.on) S.st = { ...o.st, on: day(), e: day(), h: {}, k: {}, kb: {}, q: {}, w: {}, by: [], sent: '' }; } else { pick3 = null; if (ntOn()) ntStop(); } window.ENG_MOD?.resetStudy?.(v === 'all'); try { localStorage.removeItem(devOn ? 'oreumak-pl-dev' : 'oreumak-pl'); } catch (e) {} useSubs(); save(); if (v === 'all') { gsel = 'hpow'; gi = {}; tsub = 'all'; wd = { q: '', s: 'all', u: '', o: 'unit', h: '' }; } ask = 0; go(v === 'all' ? 'setup' : 'today'); window.toast?.(v === 'all' ? '모두 지웠어요.' : 'IFY와 영어 공부 기록을 지웠어요.'); },
  deg(v) { S.cfg.deg = v; replan(); save(); const y = scrollY; render(); scrollTo(0, y); if (!matchMedia?.('(pointer:coarse)').matches) document.getElementById('dg')?.focus({ preventScroll: true }); }
};
ordGuard(ACT);
// 풀던 문제를 두고 나갈 때 한 번 물어본다. 답한 것이 하나도 없으면 잃을 것이 없으니 묻지 않는다
const LVA = { quit: 1, go: 1, home: 1, subgo: 1, wgo: 1, wback: 1, unit: 1, lkask: 1, pquit: 1, hlist: 1, hquit: 1, mxback: 1, enghome: 1, engmxback: 1 };
// 손으로 푸는 문제: 풀기, 채점, 놓친 부분 다시 쓰기 중에는 늘 묻고, 나가면 정말 그만둔다
const hvOn = () => view === 'hand' && !ses && (hr ? hr.i < hr.ks.length : !!S.hv && !S.hv.off && S.hv.st !== 'end');
const wrOn = () => view === 'write' && !ses && !!wr.id && (!!penRun || !!wrDirty);
const hvEnd = () => { if (view === 'mx') { S.mx = null; save(); } else if (hr) hr = null; else { S.hv = null; save(); } };
function lvMsg(act) {
  if(act==='penReset')return ['시간과 작성 내용을 초기화할까요?', '지금 연 글감의 모든 답안과 계획, 보관한 초안, 채점 기록이 지워지고 타이머가 0으로 돌아가요. 다른 글감은 그대로 남아요.', '한 번 지우면 되돌릴 수 없어요.', '초기화할게요'];
  if (act === 'mxsub') return ['시험지를 제출할까요?', `${mxT ? mxT + ' ' : ''}제출하면 답을 더 고칠 수 없고, 바로 채점으로 넘어가요.`, '', '제출할게요'];
  if (mxOn()) return act === 'lkask' ? null : ['지금 나가면 시험이 끝나요', '이번 시험의 답안과 점수는 저장되지 않아요. 나중에 이어서 풀 수 없어요.', '그래도 나갈까요?', '나갈게요'];
  if (hvOn()) return act === 'lkask' ? null : hr ? ['놓친 부분을 다시 쓰던 중이에요', `${hr.ks.length}개 중 ${hr.i}개를 확인했고, 거기까지는 저장돼 있어요. 남은 것은 다음에 다시 나와요.`, '그래도 그만둘까요?', '그만둘게요']
    : S.hv.st === 'mark' ? ['채점하던 중이에요', '지금 그만두면 매긴 점수가 남지 않고, 이어서 채점할 수도 없어요.', '그래도 그만둘까요?', '그만둘게요']
    : ['시험형 문제를 풀던 중이에요', '지금 그만두면 이어서 풀 수 없고, 잰 시간도 사라져요. 다음에는 처음부터 다시 풀어요.', '그래도 그만둘까요?', '그만둘게요'];
  if (wrOn()) return act === 'lkask' ? null : ['글을 쓰던 중이에요', '지금 나가면 작성 흐름과 타이머가 멈춰요. 여기까지 쓴 글은 기기에 자동 저장돼요.', '그래도 나갈까요?', '나갈게요'];
  /* === ENG_MX_AUDIT_V1 === */
  if ((view === 'eng' || view === 'mx') && !ses && window.ENG_MOD?.leaveMsg) { const em = window.ENG_MOD.leaveMsg(act); if (em) return em; }
  if (!ses) return pz && !pz.post && view === 'prep' && Object.keys(pz.got).length ? ['예습을 여기서 멈출까요?', '찍어 둔 답은 사라지고 다음에는 처음부터 다시 해요. 적어 둔 질문은 남아 있어요.'] : null;
  if (ses.step === 'end' || ses.step === 'read') return null;
  if (ses.k === 'flow18') return !ses.done && (document.getElementById('ans')?.value.trim() || ses.qs[0].pr?.length) ? ['연습을 끝낼까요?', '지금 문제의 미완성 답은 사라져요. 채점한 문제는 저장됐어요.'] : null;
  const typed = !!document.getElementById('ans')?.value.trim(), n = ses.i + (ses.done ? 1 : 0);
  if (ses.k === 'fc') return null; // 누를 때마다 저장된다
  if (ses.k === 'voc') return ses.n || ses.d || typed ? ['단어를 외우던 중이에요', `지금 나가면 이번에 고른 단어 ${ses.ws.length}개는 외운 것으로 남지 않아요. 다음에 처음부터 다시 해요.`] : null;
  if (ses.k === 'place') return ses.step === 'intro' ? null : (ses.qCount || typed ? ['시작점을 찾던 중이에요', '지금 나가면 여기까지 답한 것이 사라져서 처음부터 다시 해야 해요.'] : null);
  if (ses.kn) return !n && !typed ? null : ['확인 시험을 보던 중이에요', `${ses.qs.length}문제 중 ${n}문제를 풀었어요. 지금 나가면 이 단원은 넘어가지 않아요. 다음에는 새 문제로 처음부터 봐요.`];
  if (ses.k === 'test') return ['시험을 보던 중이에요', `${ses.qs.length}문제 중 ${n}문제를 풀었어요. 지금 나가면 이번 점수는 남지 않고, 이어서 볼 수도 없어요.`];
  if (!n && !typed && !(ses.qs[ses.i]?.pr || []).length && !ses.open) return null;
  if (ses.k === 'review') return ['복습하던 중이에요', '답한 것까지는 저장돼 있어요. 지금 나가면 남은 것은 다음 복습 때 다시 나와요.'];
  return ['문제를 풀던 중이에요', `${n ? `${ses.qs.length}문제 중 ${n}문제를 풀었어요. ` : ''}지금 나가면 이어서 풀 수 없고, 다음에는 1번부터 새로 시작해요.${n > ses.n ? ' 틀린 문제는 오답 목록에 남아 있어요.' : ''}`];
}
function lvAsk(yes, no, act) { // 물어볼 것이 없으면 바로 나간다
  if (document.getElementById('lvp')) return; if (ses && ses.k === 'fc' && ses.step === 'fc' && act !== 'lkask') return fcLeave(yes, no); const m = lvMsg(act); if (!m) return yes(); if (hvOn() || mxOn() && act !== 'mxsub' && act !== 'lkask' && act !== 'mxback') { const f = yes; yes = () => { hvEnd(); f(); }; }
  if (wrOn() && act !== 'lkask' && act !== 'penReset') { const f = yes; yes = () => { penStop(); if (wr.id && txt[wr.id]) { wrLocal(); wrPush(wr.id); } wrDirty = 0; f(); }; }
  if ((view === 'eng' || view === 'mx') && !ses && window.ENG_MOD?.leaveMsg?.(act)) { const f = yes; yes = () => { window.ENG_MOD.resetActive(); f(); }; }
  const was = document.activeElement;
  document.body.insertAdjacentHTML('beforeend', `<div id="lvp" class="lvp" role="alertdialog" aria-modal="true" aria-labelledby="lvh" aria-describedby="lvt"><div><h2 id="lvh">${m[0]}</h2><p id="lvt">${m[1]}</p>${m[2] === '' ? '' : `<p><b>${m[2] || '그래도 나갈까요?'}</b></p>`}<div class="row"><button class="b p" id="lvn">아니요, 계속할게요</button><button class="b" id="lvy">네, ${m[3] || '나갈게요'}</button></div></div></div>`);
  app.inert = true; const e = document.getElementById('lvp'), end = f => { e.remove(); app.inert = !!document.getElementById('lkp'); f && f(); };
  const stay = () => end(() => { no && no(); const t = document.getElementById('ans') || (was && was.isConnected ? was : null); if (t) t.focus({ preventScroll: true }); });
  document.getElementById('lvn').onclick = stay; document.getElementById('lvy').onclick = () => end(yes); e.onkeydown = k => { if (k.key === 'Escape') { k.preventDefault(); stay(); } };
  document.getElementById('lvn').focus({ preventScroll: true });
}
const wdraw = (a, v) => { render(); app.querySelector(`[data-a=${a}][data-v="${v}"]`)?.focus({ preventScroll: true }); };
let mxI = 0;
app.addEventListener('focusout', e => { if (e.target.id === 'fcq') e.target.value = document.getElementById('fcm').textContent; });
// 기출 점수는 치는 즉시 넣는다. 칸의 값은 다시 쓰지 않고, 범위 맞추기는 칸을 벗어날 때 ppInput이 한다
const ppLive = e => { const p = ppOf(); if (!p) return false; if (e.id === 'pn') { p.n = e.value.trim() || p.n; save(); return true; } if (!e.dataset.p) return false; const [i, f] = e.dataset.p.split('|'), q = p.qs[+i], v = e.value; if (!q) return false; if (f === 'm') q.m = v === '' ? 0 : Math.max(0, Math.min(200, +v || 0)); else if (f === 'g') q.g = v === '' ? '' : Math.max(0, Math.min(q.m || 200, +v || 0)); else if (f === 'n') q.n = v.trim().slice(0, 8); else return false; save(); return true; };
app.addEventListener('input', e => { if (ppLive(e.target)) return; if (/^eng-(ta$|smemo$|pta$|c-|ol-|dict-|fm-|pres-)/.test(e.target.id) && window.ENG_MOD) { window.ENG_MOD.onInput(e.target); return; } if (e.target.id === 'fcq') { const n = Math.min(Math.floor(+e.target.value), +e.target.max); if (n >= 1) { fp().n = n; document.getElementById('fcm').textContent = n; fcSet(); clearTimeout(mxI); mxI = setTimeout(save, 500); } return; } if (e.target.hasAttribute('data-hmemo') && S.hv) { S.hv.memo = e.target.value.slice(0, 1500); clearTimeout(mxI); mxI = setTimeout(save, 600); return; } if (e.target.dataset.ms && S.mx) { (S.mx.sa = S.mx.sa || {})[e.target.dataset.ms] = e.target.value.slice(0, 40); clearTimeout(mxI); mxI = setTimeout(save, 700); return; } if (e.target.dataset.w) return wrType(e.target); if (e.target.id === 'rq') { refQ = e.target.value; document.getElementById('rfl').innerHTML = refFl(); return; } if (e.target.id === 'wq') { wd.q = e.target.value; document.getElementById('wl').innerHTML = wordsHtml(); } });
app.addEventListener('click', e => {
  if((ses||S.lk||buOf())&&pmA?.state!=='running')prepareRestSound();
  const lb = e.target.closest('label.f'); if (lb && !e.target.closest('input,select,textarea,button')) { e.preventDefault(); return; } // 이름이나 옆의 빈 곳을 누르면 칸이 열리지 않게
  // 가린 칸을 정확히 눌렀을 때만 보여 준다. 키보드로 누르면 detail이 0이다
  const pk = e.target.closest('[data-a=peek]'); if (pk) { const on = pk.classList.toggle('on'); pk.setAttribute('aria-expanded', on); if (on && canSay && pk.dataset.v) sayGo(pk.dataset.v); return; }
  if (!e.target.closest('button,a,input,label')) { const r = e.target.closest('.un.tap'), t = r && r.querySelector('button,input'); if (t) return t.click(); } // 단원은 줄 어디를 눌러도 열린다
  const b = e.target.closest('[data-a]'); if (b && !b.disabled) { if (mxOn() && b.dataset.a === 'go' && b.dataset.v === 'mx') return; if (wrOn() && b.dataset.a === 'go' && b.dataset.v === 'write') return; if (typeof ACT[b.dataset.a] !== 'function') return; const f = () => { try { ACT[b.dataset.a](b.dataset.v, b); } catch (x) { console.error('act42:', b.dataset.a, x); window.toast('오류가 났어요. 한 번 더 눌러 보고, 계속되면 이 글을 캡처해 주세요. [' + b.dataset.a + '] ' + String(x?.message || x).slice(0, 90)); } }; LVA[b.dataset.a] ? lvAsk(f, 0, b.dataset.a) : f(); } });
/* === BOK_EASTER_EGG_FOOTER === */
document.addEventListener('click', e => { const b = e.target.closest?.('footer [data-a=bok]'); if (b) ACT.bok('', b); });
app.addEventListener('change', e => {
  if (e.target.id === 'dnt') { if (/^\d\d:\d\d$/.test(e.target.value)) { e.target.blur?.(); dnSet({ t: e.target.value }); } return; }
  if (e.target.id === 'vrt') { if (/^\d\d:\d\d$/.test(e.target.value)) { e.target.blur?.(); vrSet({ t: e.target.value }); if (!matchMedia?.('(pointer:coarse)').matches) document.getElementById('vrt')?.focus({ preventScroll: true }); } return; }
  if (e.target.id === 'rdt') { if (/^\d\d:\d\d$/.test(e.target.value)) { e.target.blur?.(); S.rd = { ...S.rd, t: e.target.value }; save(); const y = scrollY; render(); scrollTo(0, y); if (!matchMedia?.('(pointer:coarse)').matches) document.getElementById('rdt')?.focus({ preventScroll: true }); } return; }
  if (e.target.dataset.kn) { if (!knS) return; e.target.checked ? knS.add(e.target.dataset.kn) : knS.delete(e.target.dataset.kn); document.getElementById('knq').innerHTML = knBar(); return; }
  if (e.target.dataset.mk) { S.mx.ck[e.target.dataset.mk] = +e.target.value; save(); mxSum(); return; }
  if (e.target.id === 'lby') { e.target.blur?.(); lapSet({ by: e.target.value }); save(); const y = scrollY; render(); scrollTo(0, y); if (!matchMedia?.('(pointer:coarse)').matches) document.getElementById('lby')?.focus({ preventScroll: true }); return; }
  /* === ENG_GOAL_SYNC_V1 === */
  const eg = /^eng-(g?)(cur|tar)-(eap|ielts)$/.exec(e.target.id);
  if (eg && window.ENG_MOD?.setGoal) {
    const key = (eg[3] === 'eap' ? 'eap' : 'ielts') + (eg[2] === 'cur' ? 'Cur' : 'Tar');
    window.ENG_MOD.setGoal(key, e.target.value);
    if (eg[1] === 'g') { const y = scrollY; render(); scrollTo(0, y); }
    else if (S.cfg && document.getElementById('sok')) document.getElementById('sok').textContent = '저장했어요.';
    return;
  }
  if (/^eng-g?ielts$/.test(e.target.id) && window.ENG_MOD?.setIelts) {
    window.ENG_MOD.setIelts(e.target.value);
    if (e.target.id === 'eng-gielts') { const y = scrollY; render(); scrollTo(0, y); }
    else { document.getElementById('eng-irow').hidden = e.target.value !== 'on'; if (S.cfg && document.getElementById('sok')) document.getElementById('sok').textContent = '저장했어요.'; }
    return;
  }
  if (/^eng-dday-(eap|ielts)$/.test(e.target.id) && window.ENG_MOD?.act) { window.ENG_MOD.act('dday:' + e.target.id.slice(9) + ':' + e.target.value, render); return; }
  const ec = /^eng-calc-([lrws])$/.exec(e.target.id);
  if (ec && window.ENG_MOD?.act) { window.ENG_MOD.act('calcset:' + ec[1] + ':' + e.target.value, render); return; }
  const cr = /^cur-(\w+)$/.exec(e.target.id); if (cr) tarFit(cr[1]);
  if (S.cfg && e.target.closest('#setup')) { setCfg(); if (e.target.id === 'deg') document.getElementById('degn').innerHTML = degNote(DEG[e.target.value]); document.getElementById('sok').textContent = '저장했어요.'; return; }
  const xg = /^gex-(\w+)$/.exec(e.target.id); if (xg) { (S.cfg.ex = S.cfg.ex || {})[xg[1]] = e.target.value; replan(); save(); document.getElementById('exr').innerHTML = exRows(); document.getElementById('rtb').innerHTML = rtBar(); return; } // 날짜를 치는 도중에 칸이 다시 그려지지 않게 결과만 고친다
  const gr = /^g(cur|tar)-(\w+)$/.exec(e.target.id); if (gr) { const id = e.target.id, y = scrollY; e.target.blur?.(); S.cfg[gr[1]][gr[2]] = e.target.value; S.cfg.tar[gr[2]] = tarOf(S.cfg.cur[gr[2]], S.cfg.tar[gr[2]]); replan(); save(); render(); scrollTo(0, y); if (!matchMedia?.('(pointer:coarse)').matches) document.getElementById(id)?.focus({ preventScroll: true }); return; }
  if (e.target.id === 'fn') return tpDraw();
  if (e.target.dataset.p) return ppInput(e.target); if (e.target.dataset.wk) return wkInput(e.target); if (e.target.dataset.ck) return ckInput(e.target); if (e.target.id === 'pn') { const p = ppOf(); if (!p) return; p.n = e.target.value.trim() || p.n; e.target.value = p.n; save(); return; } if (e.target.id === 'deg') { document.getElementById('degn').innerHTML = degNote(DEG[e.target.value]); return; } if (e.target.id === 'dg') return ACT.deg(e.target.value); if (e.target.id === 'gs') { e.target.blur?.(); gsel = e.target.value; render(); if (!matchMedia?.('(pointer:coarse)').matches) document.getElementById('gs')?.focus({ preventScroll: true }); return; } const m = /^adj-(\w+)$/.exec(e.target.id); if (m) { S.cfg.adj[m[1]] = +e.target.value; replan(); save(); const y = scrollY; render(); scrollTo(0, y); if (!matchMedia?.('(pointer:coarse)').matches) document.getElementById(e.target.id)?.focus({ preventScroll: true }); } });
// 설정 화면의 값을 읽어 저장한다. 처음이 아니면 고를 때마다 바로 저장한다
function setCfg() {
    const g = id => { const e = document.getElementById(id); return e ? e.value : null; }, o = S.cfg || {};
    const first = !S.cfg, cur = { ...o.cur }, tar = { ...o.tar }; for (const s of SK) { cur[s] = g('cur-' + s); tar[s] = g('tar-' + s); }
    const ex = { ...o.ex }; for (const s of SK) if (g('ex-' + s) !== null) ex[s] = g('ex-' + s);
    S.cfg = { ...o, subs: SK.slice(), cur, tar, deg: g('deg'), ex, max: 8, lv0: S.cfg && +g('level') === S.level ? S.cfg.lv0 : +g('level'), fix: +g('level') > 8 || (S.cfg || {}).fix ? 1 : 0, sem: (S.cfg || {}).sem || 1, base: g('base') === null ? o.base || 0 : +g('base'), ebase: g('eb') === null ? o.ebase ?? 1 : g('eb') === '2' ? 1 : 0, easy: g('eb') === '2' && !(S.cfg && eb()) ? 1 : o.easy ?? 1, adj: o.adj || Object.fromEntries(ALLS.map(s => [s, 1])), ...(o.aimd ? { aimd: o.aimd } : {}), ...(o.lap ? { lap: o.lap } : {}), rng: o.rng || 'all', gb: { ...o.gb, ...Object.fromEntries(SK.filter(k => g('gb-' + k) !== null).map(k => [k, +g('gb-' + k)])) } };
    if (+g('level') !== S.level || first) { S.level = +g('level'); S.levelDay = day(); }
    if (g('eng-ielts') !== null) window.ENG_MOD?.setIelts?.(g('eng-ielts'));
    if (window.ENG_MOD?.setGoal) { const eMap = [['eng-cur-eap','eapCur'],['eng-tar-eap','eapTar'],['eng-cur-ielts','ieltsCur'],['eng-tar-ielts','ieltsTar']]; for (const [id, k] of eMap) { const v = g(id); if (v !== null) window.ENG_MOD.setGoal(k, v); } }
    useSubs(); replan(); save();
}
app.addEventListener('submit', e => {
  e.preventDefault(); const g = id => document.getElementById(id).value;
  if (e.target.id === 'wf') return;
  if (e.target.id === 'lkf') return lkGive(); if (e.target.id === 'fmf') return fmSave(); if (e.target.id === 'fgf') return fmWhy(); if (e.target.id === 'af') return wkSave(); if (e.target.id === 'hqf') return hwSave(); if (e.target.id === 'ckf') return ckSave();
  if (e.target.id === 'clf') { clNew(document.getElementById('cu').value, document.getElementById('cd').value); render(); return; }
  if (e.target.id === 'rf') { const m = Math.min(720, Math.max(0, Math.round(+g('rn')) || 0)), s = g('rs'), d = g('rd'), k = e.submitter && e.submitter.value === '-1' ? -1 : 1; if (!m) return; if (k > 0 && dayMin(d) + m > 1440) { rv.said = '하루는 24시간이에요. 숫자를 확인해 주세요.'; } else { const was = (S.log[d] || {})[s] || 0, n = k > 0 ? m : Math.min(m, was); if (n >= .5) swPut(d, s, n * k); rv.said = n >= .5 ? `${tn(s)} ${hm(n)}을 ${k > 0 ? '더했어요' : '뺐어요'}.` : `이날 ${tn(s)} 기록이 없어서 뺄 것이 없어요.`; } rv.d = d; rv.m = d.slice(0, 7); save(); return render(); }
  if (e.target.id === 'vf') { const t = document.getElementById('ans').value, n = s => s.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z']+/g, ' ').trim(), w = ses.ws[ses.L[ses.n].w]; if (n(t)) vocMark(w.all.some(x => n(x) === n(t)), t.trim()); return; }
  if (e.target.id === 'num') {
    const t = g('ans').trim(), x = numA61(t), q = ses.qs[ses.i], w = q.parts ? q.parts[q.pr.length] : q;
    if (isNaN(x)) { document.getElementById('hint').textContent = '숫자로 써 주세요. 음수는 -3, 분수는 3/4처럼 써요.'; return; }
    const ok = Math.abs(x - w.a) <= (w.tol || .011);
    if (q.parts) { q.pr.push({ right: ok, got: t }); return q.pr.length < q.parts.length ? render() : answer(q.pr.every(r => r.right), null); }
    ses.k === 'place' ? placeNext(ok, 'ans') : answer(ok, t);
  } else {
    if (sdr) return; const first = !S.cfg; setCfg(); go(first ? 'today' : 'goal');
  }
});
document.addEventListener('keydown', e => {
  if (ses && ses.k === 'fc' && ses.step === 'fc' && !document.querySelector('#lvp,#p5p')) {
    if ((e.key === 'z' || e.key === 'Z') && !e.altKey) { e.preventDefault(); ACT.fcundo(); return; }
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'r' || e.key === 'R') { const x = S.fc && wOf(S.fc.ks[S.fc.i]); if (x && canSay) { e.preventDefault(); sayGo(x.en); } return; }
    if (!ses.open && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); ACT.fcopen(); return; }
    if (ses.open && /^[1234]$/.test(e.key)) { e.preventDefault(); fcRate(+e.key - 1); return; }
    if (ses.open && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); fcRate(2); return; }
  }
  if (!ses || document.querySelector('#lvp,#ptp,#fop') || ses.step === 'end' || !(ses.qs && ses.qs[ses.i]?.c) || e.metaKey || e.ctrlKey || !ses.open || !/^[123]$/.test(e.key)) return;
  e.preventDefault(); rate(3 - e.key); // 1 알고 있음, 2 애매함, 3 잘 모르겠음
});
const nt44 = v => { // IEN_SAFE44_V1: 알림에 적힌 화면을 연다. 영어 단어는 단어 화면까지 바로 간다. 시험을 보는 중이면 그대로 둔다
  const h = scr52(String(v || '').replace(/^#?nt-/, '')); if (ADV) return void lvAsk(() => advMove(0, h), () => {}); if (!S.cfg || S.lk || !TABS[h] || exHold19()) return;
  if (h !== 'eng') { if (h !== view) lvAsk(() => { if (h === 'write') wr.id = ''; go(h); }, () => {}); return; }
  const f = () => { if (view !== 'eng') go('eng'); window.ENG_MOD?.act?.('w43', render); }; if (view === 'eng') f(); else lvAsk(f, () => {});
};
addEventListener('hashchange', () => { if (history.state && history.state.ien != null) return; const h = scr52(location.hash.slice(1)); if ((TABS[h] || h === 'report') && S.cfg && h !== view) { tag42(0, h); lvAsk(() => go(h), () => { tag42(0); arm42(); }); } });
document.addEventListener('visibilitychange', () => { if (!document.hidden && !ses && S.cfg && S.plan?.date !== day()) render(); });

// 연결이 돌아오거나 화면을 다시 열면 못 올린 기록을 올리고, 화면을 떠날 때는 기다리지 않고 바로 저장한다
const svBack = () => { if (devOn) return; if (FBK) return void pull(); if (canCloud && !noW && S.rev > (sy() || 0)) { pushN = 0; push(); } };
addEventListener('online', svBack); addEventListener('online', ntSoon); document.addEventListener('visibilitychange', () => { if (document.hidden) ntSync(); else ntSoon(); });
if (ntHas) navigator.serviceWorker.addEventListener('message', e => { const v = e.data?.go; if (/^nt-/.test(v || '')) return void nt44(v); if (S.cfg && !S.lk && TABS[v] && v !== view) lvAsk(() => go(v), () => {}); }); addEventListener('pagehide', () => { mirror(1); if (!devOn && canCloud && !noW && S.rev > (sy() || 0)) { pushN = 0; push(); } });
document.addEventListener('visibilitychange', () => { if (devOn) return; if (document.hidden) { mirror(1); if (canCloud && !noW && S.rev > (sy() || 0)) push(); } else svBack(); });
addEventListener('storage', e => { // 같은 브라우저의 다른 탭에서 저장했을 때
  if (devOn || !e.newValue) return; const K = ADV ? /-adv$/.test(e.key) ? e.key.slice(0, -4) : '' : e.key; // 다른 모드의 탭에서 저장한 것은 받지 않는다
  if (K === 'oreumak-eng') { window.ENG_MOD?.reloadLocal?.(); if (!ses && !document.activeElement?.closest?.('form,#rpp')) render(); return; }
  if (K !== 'oreumak') return; let d; try { d = JSON.parse(e.newValue); } catch (x) { return; }
  if (d && d.v && d.rev > S.rev) { adopt(mg(d, own(S))); S.rev = d.rev; if (!ses && !document.activeElement?.closest?.('form,#rpp')) render(); }
});

/* ---------- 새로고침 ----------
   휴대폰과 패드에서는 맨 위에서 화면을 아래로 당기고, 컴퓨터에서는 메뉴 오른쪽 끝의 단추를 누른다. 다른 기기의 기록을 받은 뒤 앱을 다시 연다(새 버전도 이때 온다).
   문제를 풀거나 창이 떠 있으면 당겨도 아무 일이 없고, 저장하지 않은 입력이 있으면 기록만 받는다 */
const RFT = 64, rfE = () => { let e = document.getElementById('ptr'); if (!e) { document.body.insertAdjacentHTML('beforeend', `<div id="ptr" role="status"><i>${RFI}</i><span></span></div>`); e = document.getElementById('ptr'); } return e; };
let rfB = 0, rfT = 0, rfG = null;
const rfSay = (t, ms) => { const e = rfE(); clearTimeout(rfT); e.className = ms ? 'on msg' : 'on go'; e.style.transform = ''; e.querySelector('i').style.transform = ''; e.querySelector('span').textContent = t; if (ms) rfT = setTimeout(() => { e.className = ''; }, ms); };
const rfNo = () => !!ses || app.inert || !!lkm || hvOn() || mxOn() || view === 'write' && wr.t1 > Date.now() || !!lvMsg() || !!document.querySelector('#lvp,#lkp,#ptp,#fop,#rpp,#p5p');
const rfDirty = () => [...app.querySelectorAll('input,textarea,select')].some(e => !e.dataset.w && !e.dataset.ms && !/^(rq|wq|fcq|gs)$/.test(e.id) && e.type !== 'hidden' && e.offsetParent && (e.tagName === 'SELECT' ? [...e.options].some(o => o.defaultSelected) && !e.selectedOptions[0]?.defaultSelected : /^(checkbox|radio)$/.test(e.type) ? e.checked !== e.defaultChecked : e.value !== e.defaultValue));
// IEN_SAFE67_V1: 공개판(meta ien-ver가 있는 곳)은 알림을 안 켠 사람도 sw.js를 둔다(안 바뀐 파일을 다시 받지 않게). 지금 쓰는 파일 목록을 알려 주면 처음 연 때에도 보관한다.
// 사파리·아이폰(Apple)은 sw.js가 받으면 같은 파일을 한 번 더 받아서 목록을 안 보낸다. 다음에 열 때 sw.js가 보관한다
if (WEB && 'serviceWorker' in navigator && window.caches && document.querySelector('meta[name=ien-ver]')) { const L = [...document.scripts].map(s => s.src).filter(Boolean); navigator.serviceWorker.register('sw.js').then(() => /Apple/.test(navigator.vendor) || navigator.serviceWorker.ready.then(g => g.active?.postMessage({ keep: L }))).catch(() => {}); }
/* IEN_SAFE53_V1: 앱을 켜 둔 채로 새 버전이 나오면 스스로 바꾼다. 홈 화면에 넣은 앱은 며칠씩 옛 버전으로 떠 있을 수 있다.
   앱으로 돌아올 때(5분에 한 번까지)와 30분마다 공개 주소의 파일 번호를 본다. 하던 것이 없으면 바로 바꾸고, 있으면 단추만 보여 준다. 같은 버전으로 두 번은 스스로 다시 열지 않는다 */
const upK = h => (h.match(/(?:data|app)\.js\?v=\w+/g) || []).join(), upMe = upK([document.querySelector('meta[name=ien-ver]')?.content || '', ...[...document.scripts].map(s => s.src)].join(' ')); // ien-ver: 나눈 묶음들의 번호 (build-web.py)
 let upT = 0, upN = '';
const upFree = () => !rfB && !rfNo() && !rfDirty() && (view !== 'eng' || !!window.ENG_MOD?.idle53?.()) && !(view === 'write' && wr.id) && !/^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName || '');
const upGo = () => { wrLocal(); lkKeep(); mirror(1); try { sessionStorage.setItem('oreumak-up', upN); sessionStorage.setItem('oreumak-re', JSON.stringify({ t: Date.now(), view: /^lk/.test(view) ? '' : view, wv, wr, gsel, gi, wd })); } catch (e) {} location.reload(); };
const upBar = () => { let b = document.getElementById('upb'); const on = upN && !rfNo(); if (!on) return b?.remove(); if (b) return; b = document.createElement('button'); b.id = 'upb'; b.type = 'button'; b.className = 'b p'; b.textContent = '새 버전이 나왔어요 · 눌러서 받기'; b.onclick = () => rfNo() ? upBar() : rfDirty() ? toast('쓰던 내용을 저장한 뒤에 다시 눌러 주세요.') : upGo(); document.body.append(b); };
async function upChk(auto) {
  if (!WEB || !upMe || document.hidden || navigator.onLine === false || Date.now() - upT < (auto ? 3e5 : 18e5)) return; upT = Date.now();
  let k = ''; try { const r = await fetch(location.href.split('#')[0].split('?')[0], { cache: 'no-store', signal: AbortSignal.timeout(8000) }); k = r.ok ? upK(await r.text()) : ''; } catch (e) { return; }
  if (!k || k === upMe || k.split(',').length !== upMe.split(',').length) return; upN = k; let tried = ''; try { tried = sessionStorage.getItem('oreumak-up') || ''; } catch (e) {}
  if (auto && tried !== k && upFree()) return upGo(); upBar();
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) setTimeout(upChk, 300, 1); }); setTimeout(upChk, 4000, 1); setInterval(() => { upChk(0); if (upN) upBar(); }, 60000);
async function refr() {
  if (rfB || rfNo()) return; rfB = 1; rfSay('새로고침하는 중'); const w = (p, ms) => Promise.race([p, new Promise(r => setTimeout(r, ms))]), t0 = Date.now();
  try {
    if (navigator.onLine === false) return rfSay('인터넷이 끊겨 있어요. 기록은 이 기기에 있어요.', 2600);
    if (!devOn && (canCloud || FBK && LS('oreumak-in'))) await w(pull(1).catch(() => {}), 5000);
    if (rfNo()) return rfSay('', 1); // 기다리는 동안 문제를 풀기 시작했다
    if (rfDirty()) return rfSay('쓰던 내용은 그대로 두고 기록만 새로 받았어요.', 2600);
    const ok = WEB && await w(fetch(location.href.split('#')[0], { cache: 'no-store' }).then(r => r.ok, () => false), 5000); if (rfNo() || rfDirty()) return rfSay('', 1);
    if (WEB && !ok) return rfSay('지금은 연결이 안 돼요. 잠시 뒤에 다시 해 보세요.', 2600);
    if (!WEB) { await new Promise(r => setTimeout(r, Math.max(0, 500 - (Date.now() - t0)))); render(); scrollTo(0, 0); return rfSay('새로 받았어요', 1400); }
    wrLocal(); lkKeep(); mirror(1); try { sessionStorage.setItem('oreumak-re', JSON.stringify({ t: Date.now(), view: /^lk/.test(view) ? '' : view, wv, wr, gsel, gi, wd })); } catch (e) {}
    location.reload();
  } catch (e) { rfSay('지금은 새로고침하지 못했어요.', 2600); } finally { rfB = 0; }
}
document.addEventListener('touchstart', e => { rfG = null; if (rfB || e.touches.length !== 1 || scrollY > 0 || !S.cfg || rfNo() || e.target.closest?.('input,textarea,select,[contenteditable],.tw,#ptr')) return; rfG = { x: e.touches[0].clientX, y: e.touches[0].clientY, on: 0, d: 0 }; }, { passive: true });
document.addEventListener('touchmove', e => {
  const g = rfG; if (!g) return; if (e.touches.length !== 1) return rfEnd(1); const x = e.touches[0].clientX - g.x, y = e.touches[0].clientY - g.y;
  if (!g.on) { if (Math.abs(x) < 10 && Math.abs(y) < 10) return; if (y < 10 || Math.abs(x) > y * .7 || scrollY > 0 || clH.on || fcH.on) { rfG = null; return; } g.on = 1; }
  if (e.cancelable) e.preventDefault(); const d = g.d = Math.max(0, Math.min(96, (y - 10) * .5)), el = rfE(); clearTimeout(rfT); el.className = 'pull' + (d >= RFT ? ' ok' : '');
  el.style.transform = `translate(-50%,${d - 60}px)`; el.querySelector('i').style.transform = `rotate(${d * 3.6}deg)`; const t = d >= RFT ? '놓으면 새로고침' : '당겨서 새로고침', q = el.querySelector('span'); if (q.textContent !== t) q.textContent = t;
}, { passive: false });
const rfEnd = no => { const g = rfG; rfG = null; if (!g || !g.on) return; if (!no && g.d >= RFT) return refr(); const el = rfE(); el.className = ''; el.style.transform = ''; };
document.addEventListener('touchend', () => rfEnd()); document.addEventListener('touchcancel', () => rfEnd(1));

const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ wv, wr, view, ses, gsel, gi, wd, form: ses && document.getElementById('ans')?.value || '', set: document.getElementById('setup') ? [...document.querySelectorAll('#setup select,#setup input')].map(e => [e.id, e.value]) : null }));
const boot = async d => {
  try {
    try { const r = JSON.parse(sessionStorage.getItem('oreumak-re')); sessionStorage.removeItem('oreumak-re'); if (r && !d && Date.now() - r.t < 6e4) d = r; } catch (e) {} // 새로고침하기 전에 보던 화면으로
    useSubs(); await load(); { let tr = 0; try { if (S.mx && !sessionStorage.getItem('oreumak-mx-live')) { S.mx = null; tr = 1; } if (S.hv && !sessionStorage.getItem('oreumak-hv-live')) { S.hv = null; tr = 1; } } catch (e) {} if (tr) save(); } d = d || {};
    const _nt = /^#nt-\w+$/.test(location.hash) ? location.hash : ''; if (_nt) try { history.replaceState(null, '', '#today'); } catch (e) {} // IEN_SAFE44_V1
    /* === BOOT_ALWAYS_TODAY_TOP === */
    const _freshBoot = !d.view;
    if (S.cfg && d.view && V[d.view]) view = d.view;
    else if (S.cfg) { view = 'today'; try { history.replaceState(null, '', '#today'); } catch (e) {} }
    if (GRAPHS[d.gsel]) gsel = d.gsel; if (d.gi) gi = d.gi; if (d.wd) wd = Object.assign(wd, d.wd); if (S.cfg && d.ses) ses = d.ses; if (d.wr && (!d.wr.id || WR[d.wr.id])) wr = Object.assign(wr, d.wr);
    if (d.wv) wv = Object.assign(wv, d.wv);
    boot42(); if (history.state?.ien == null) tag42(0, location.hash.slice(1) || view); // IEN_SAFE42_V1
    if (S.cfg) lkLoad(); lkRdy = 1; render(); if (_nt) nt44(_nt);
    try { if (_freshBoot || sessionStorage.getItem('oreumak-top')) { sessionStorage.removeItem('oreumak-top'); history.scrollRestoration = 'manual'; scrollTo(0, 0); } } catch (e) {}
  } catch (e) {
    console.error('boot error:', e);
    app.innerHTML = `<section class="w gap" style="padding:32px 16px;gap:14px"><h1>화면을 여는 중 오류가 났어요</h1><p class="mu">${esc(e?.message || String(e))}</p><div class="row">${devOn ? '<button type="button" class="b p" onclick="try{sessionStorage.removeItem(&#39;oreumak-dev-on&#39;);}catch(e){}localStorage.removeItem(&#39;oreumak-dev-on&#39;);localStorage.removeItem(&#39;oreumak-dev&#39;);location.reload()">DEV 모드 끄고 다시 열기</button>' : ''}<button type="button" class="b" onclick="try{sessionStorage.removeItem('oreumak-re');history.replaceState(null,'',location.pathname+location.search);}catch(e){}location.reload()">다시 열기</button></div></section>`;
  } finally {
    document.body.classList.add('rdy'); setTimeout(() => document.getElementById('ld')?.remove(), 400);
  }
  if (!qt && LS('oreumak-ng')) LS('oreumak-ng', { ...LS('oreumak-ng'), sig: '' }); if (!qt && ntHas && !ntOn()) ntSoon();
  if (ntHas && ntOn()) { if (!devOn) LS('oreumak-nt', { ...ntL(), sig: '' }); navigator.serviceWorker.register('sw.js').then(devOn ? () => {} : ntSync, () => {}); if (!devOn) ntTick(); if (!devOn && !document.hidden) { awBack(); brkBack(); } if (!S.lk && pm.bs && pm.bu > Date.now()) brkArm(); } setInterval(() => { if (!qt) ntTick(); }, 20000);
  if (d.form && document.getElementById('ans')) document.getElementById('ans').value = d.form;
  if (d.set) for (const [i, v] of d.set) { const e = document.getElementById(i); if (e) e.value = v; }
};
if (hot?.ready) hot.ready(boot); else boot(hot?.data);
}
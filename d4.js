// IEN_SAFE17_V1
/* Technical, Further, 화학, 생물의 바뀌는 문제를 Integrated만큼 늘린다.
   A 숫자 답, Y 여러 단계, K 짝 맞추기(보기 넷). 숫자는 볼 때마다 바뀐다 */
{
const { R, m, F, pick } = NG, U = x => `<sup>${x}</sup>`, c1 = k => k === 1 ? '' : k === -1 ? '−' : m(k), sg = (a, v = '') => a === 0 ? '' : (a < 0 ? ' − ' : ' + ') + (v && Math.abs(a) === 1 ? '' : m(Math.abs(a))) + v;
const mixd = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]), vec = v => `(${v.map(x => m(x)).join(', ')})`, mat = (...v) => `<span class="mtx">${v.map(x => `<i>${m(x)}</i>`).join('')}</span>`;
const dp = a => +a.toFixed(2) === +a.toFixed(9), say = a => dp(a) ? '' : ' Give your answer to 2 decimal places.';
const A = (q, ko, a, how, tol) => ({ q: q + (tol ? '' : say(a)), ko, a, how, ...(tol ? { tol } : {}) });
const Y = (q, ko, ...p) => ({ q, ko, parts: p.map(([q, ko, a, how, tol]) => ({ q: q + (tol ? '' : say(a)), ko, a, how, ...(tol ? { tol } : {}) })) });
/* 짝 맞추기: 줄 = [이름, 설명]. 설명을 보고 이름을, 이름을 보고 설명을 묻는다 */
const K = (rows, qa, qb, ko) => () => { const x = pick(rows), k = qb && Math.random() < .5 ? 1 : 0, t = x[k], w = [...new Set(rows.map(r => r[k]))].filter(y => y !== t); return { q: (k ? qb : qa).replace('#', x[1 - k]), ko, opts: mixd([{ t, r: true }].concat(mixd(w).slice(0, 3).map(y => ({ t: y, r: false })))), how: `${x[0]}: ${x[1]}` }; };
const G = (id, o) => { const u = UNITS.find(u => u.id === id); for (const k in o) { const n = 'n' + id + k; if (GEN[n]) throw new Error('gen ' + n); GEN[n] = o[k]; u.gen = (u.gen || []).concat(n); } };
const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI, tr3 = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15], [20, 21, 29]];

/* ---------- Technical ---------- */
G('t1', {
  a() { const a = R(2, 6), r = R(2, 3), n = R(4, 7); return A(`Find the sum of the first ${n} terms of the geometric series ${a} + ${a * r} + ${a * r * r} + …`, '등비수열의 합을 구하세요.', a * (r ** n - 1) / (r - 1), `${F(`${a}(${r}${U(n)} − 1)`, r - 1)} = ${m(a * (r ** n - 1) / (r - 1))}`); },
  b() { const a = R(1, 9), d = R(2, 6), p = R(3, 5), q = p + R(2, 5); return A(`The ${p}th term of an arithmetic sequence is ${a + (p - 1) * d} and the ${q}th term is ${a + (q - 1) * d}. Find the common difference.`.replace('3th', '3rd'), '공차를 구하세요.', d, `(${a + (q - 1) * d} − ${a + (p - 1) * d}) ÷ ${q - p} = ${d}`); },
  y() { const s = R(18, 40) * 1000, i = pick([2, 3, 4, 5]), g = 1 + i / 100, n = R(4, 8), v = s * g ** (n - 1), S = s * (g ** n - 1) / (g - 1); return Y(`A salary is £${s} in year 1 and rises by ${i}% each year.`, '해마다 같은 비율로 오르는 월급이에요.', ['Write down the common ratio.', '공비를 쓰세요.', g, `1 + ${i / 100} = ${g}`], [`Find the salary in year ${n}, to the nearest pound.`, `${n}해째의 월급을 구하세요.`, v, `${s} × ${g}${U(n - 1)} = ${m(v, 0)}`, 1], [`Find the total earned in the first ${n} years, to the nearest pound.`, '모두 더한 돈을 구하세요.', S, `${F(`${s}(${g}${U(n)} − 1)`, m(g - 1))} = ${m(S, 0)}`, 5]); } });
G('t2', {
  a() { const k = pick([2, 3, 4, 6, 8]), n = pick([.5, -1, -2, 1 / 3]), t = { 0.5: '½', '-1': '−1', '-2': '−2' }[n] || '⅓', c = n * (n - 1) / 2 * k * k; return A(`Find the coefficient of x² in the expansion of (1 + ${k}x)${U(t)}.`, '분수나 음수 지수일 때 x²의 계수예요.', c, `${F(`${t}(${t} − 1)`, 2)} × ${k}² = ${m(c)}`); },
  b() { const a = R(2, 9), b = R(2, 9); return A(`The expansion of (${a} + ${b}x)${U('½')} is valid for |x| &lt; k. Find k.`, '전개가 맞는 범위를 구하세요.', a / b, `|${F(b + 'x', a)}| &lt; 1이라 k = ${F(a, b)}`); },
  y() { const p = R(1, 4), n = R(5, 9), c = n * (n - 1) / 2; return Y(`Consider (1 + ${c1(p)}x)${U(n)}.`, '차례로 계수를 구해요.', ['Find the coefficient of x.', 'x의 계수예요.', n * p, `${n} × ${p}`], ['Find the coefficient of x².', 'x²의 계수예요.', c * p * p, `${c} × ${p * p}`], [`Use the first three terms with x = 0.01 to estimate (${m(1 + .01 * p)})${U(n)}. Give your answer to 4 decimal places.`, '셋째 항까지 써서 어림하세요.', 1 + n * p * .01 + c * p * p * .0001, `1 + ${m(n * p * .01, 4)} + ${m(c * p * p * .0001, 4)}`, .00012]); } });
G('t3', {
  a() { const r = R(5, 14), t = pick([.8, 1.1, 1.4, 1.8, 2.2]); return A(`A chord cuts off a segment in a circle of radius ${r} cm. The angle at the centre is ${t} radians. Find the area of the segment.`, '활꼴의 넓이를 구하세요.', r * r * (t - Math.sin(t)) / 2, `½ × ${r}² × (${t} − sin ${t}) = ${m(r * r * (t - Math.sin(t)) / 2, 2)}`, .06); },
  b() { const d = pick([15, 40, 70, 100, 135, 160, 210, 225, 250, 300, 330]), k = R(0, 1); return k ? A(`Convert ${d}° to radians.`, '라디안으로 바꾸세요.', rad(d), `${d} × ${F('π', 180)} = ${m(rad(d), 2)}`) : A(`Convert ${m(d / 100)} radians to degrees, to 1 decimal place.`, '도로 바꾸세요.', deg(d / 100), `${m(d / 100)} × ${F(180, 'π')} = ${m(deg(d / 100), 1)}`, .06); },
  c() { const [a, b, h] = pick(tr3), q = R(0, 1); return A(q ? `θ is obtuse and sin θ = ${F(a, h)}. Find cos θ.` : `θ is acute and cos θ = ${F(a, h)}. Find tan θ.`, '항등식을 써서 구하세요.', q ? -b / h : b / a, q ? `cos²θ = 1 − ${F(a * a, h * h)}. 둔각이라 음수 −${F(b, h)}` : `sin θ = ${F(b, h)}, tan θ = ${F(b, a)}`); },
  y() { const p = R(2, 5), t = deg(Math.acos(1 / p)); return Y(`Solve ${p} sin²θ + ${p + 1} cos θ = ${p + 1} for 0° &lt; θ &lt; 360°.`.replace(/$/, ''), 'cos만 있는 식으로 바꿔 풀어요.', ['Replace sin²θ and write the equation as a quadratic in cos θ. It factorises with roots 1 and k. Find k.', '1이 아닌 cos θ의 값이에요.', 1 / p, `${p}cos²θ − ${p + 1}cos θ + 1 = 0, (${p}cos θ − 1)(cos θ − 1) = 0`], ['Find the smallest solution in degrees, to 1 decimal place.', '가장 작은 해예요.', t, `cos⁻¹(${F(1, p)}) = ${m(t, 1)}`, .06], ['Find the largest solution in degrees, to 1 decimal place.', '가장 큰 해예요.', 360 - t, `360 − ${m(t, 1)}`, .06]); } });
G('t4', {
  a() { const a = R(1, 9), k = R(2, 8); return A(`How many integers satisfy |x − ${a}| ≤ ${k}?`, '만족하는 정수의 개수를 구하세요.', 2 * k + 1, `${m(a - k)} ≤ x ≤ ${a + k}. 모두 ${2 * k + 1}개`); },
  b() { const p = R(1, 5), A0 = R(1, 6), B = R(1, 8); return A(`${F(L2(A0, A0 * p + B), `(x + ${p})²`)} = ${F('A', `x + ${p}`)} + ${F('B', `(x + ${p})²`)}. Find B.`, '중복된 인수예요. B를 구하세요.', B, `분모를 없애고 x = −${p}를 넣으면 B = ${B}`); },
  y() { const p = R(1, 3), q = p + R(1, 4), s = R(1, 5), t = R(1, 5), a = q + 1, b = q + R(3, 6), v = s * Math.log((b - p) / (a - p)) + t * Math.log((b - q) / (a - q)); return Y(`f(x) = ${F(L2(s + t, -(s * q + t * p)), `(x − ${p})(x − ${q})`)} = ${F('A', `x − ${p}`)} + ${F('B', `x − ${q}`)}`, '나눈 다음 적분까지 해요.', ['Find A.', 'A를 구하세요.', s, `x = ${p}일 때를 봐요. A = ${s}`], ['Find B.', 'B를 구하세요.', t, `x = ${q}일 때를 봐요. B = ${t}`], [`Hence find ∫ f(x) dx from x = ${a} to x = ${b}.`, '정적분을 구하세요.', v, `[${c1(s)} ln|x − ${p}| + ${c1(t)} ln|x − ${q}|] = ${m(v, 2)}`]); } });
function L2(a, b) { return `${c1(a)}x${sg(b)}`; }
G('t5', {
  a() { const T = R(3, 20); return A(`A quantity doubles every ${T} hours and N = N₀e${U('kt')}. Find k to 3 decimal places.`, 'k를 구하세요.', Math.log(2) / T, `k = ${F('ln 2', T)} = ${m(Math.log(2) / T, 3)}`, .0006); },
  b() { const k = pick([.02, .05, .1, .2]), f = pick([.1, .2, .25, .4]); return A(`m = m₀e${U(`−${k}t`)}. Find the time for the mass to fall to ${f * 100}% of its initial value, to 1 decimal place.`, '남은 비율이 이만큼 되는 때를 구하세요.', -Math.log(f) / k, `${f} = e${U(`−${k}t`)}, t = ${F(`−ln ${f}`, k)} = ${m(-Math.log(f) / k, 1)}`, .06); },
  y() { const Ta = R(15, 24), d = R(40, 70), k = pick([.04, .05, .08, .1]), t = R(5, 15), v = d * Math.exp(-k * t); return Y(`T = ${Ta} + ${d}e${U(`−${k}t`)} models the temperature (°C) of tea after t minutes.`, '식어 가는 차예요.', ['Find the initial temperature.', '처음 온도예요.', Ta + d, `t = 0이면 e⁰ = 1`], [`Find T when t = ${t}, to 1 decimal place.`, `${t}분 뒤의 온도예요.`, Ta + v, `${Ta} + ${m(v, 1)}`, .06], ['Find the rate of cooling at that time in °C per minute (a positive number).', '그때 식는 빠르기예요.', k * v, `${k} × ${m(v, 2)}`]); } });
G('t6', {
  a() { const y = Array.from({ length: 5 }, () => R(10, 60) / 10), h = pick([.5, 1, 2, 5]); const s = h / 3 * (y[0] + y[4] + 4 * (y[1] + y[3]) + 2 * y[2]); return A(`Measurements ${h} m apart are ${y.map(v => m(v)).join(', ')} m. Use Simpson's rule to estimate the area.`, '잰 값으로 넓이를 어림하세요.', s, `${F(h, 3)}[${m(y[0] + y[4])} + 4 × ${m(y[1] + y[3])} + 2 × ${m(y[2])}] = ${m(s, 2)}`); },
  b() { const a = R(0, 3), n = pick([4, 6, 8]), h = pick([.25, .5, 1]); return A(`Simpson's rule is used from x = ${a} to x = ${m(a + n * h)} with ${n} strips. Find h.`, '한 조각의 폭을 구하세요.', h, `(${m(a + n * h)} − ${a}) ÷ ${n} = ${h}`); },
  c() { const t = R(20, 90) / 10, e = pick([-.12, -.05, .04, .09, .15]), v = +(t + e).toFixed(2); return A(`An estimate is ${m(v)} and the exact value is ${m(t)}. Find the percentage error (a positive number).`, '오차의 비율을 %로 구하세요.', Math.abs(v - t) / t * 100, `${F(`|${m(v)} − ${m(t)}|`, m(t))} × 100`); },
  y() { const k = R(1, 4), f = x => 1 / (x + k), y = [0, 1, 2, 3, 4].map(f), S = (y[0] + 4 * (y[1] + y[3]) + 2 * y[2] + y[4]) / 3, T = Math.log((4 + k) / k); return Y(`Estimate I = ∫<sub>0</sub><sup>4</sup> ${F(1, `x + ${k}`)} dx using Simpson's rule with 4 strips.`, '어림값과 정확한 값을 견줘요.', ['Find y₁ (the value at x = 1) to 4 decimal places.', 'x = 1에서의 값이에요.', y[1], F(1, 1 + k), .00011], ['Find the estimate of I to 3 decimal places.', '심프슨의 어림값이에요.', S, `${F(1, 3)}[y₀ + 4(y₁ + y₃) + 2y₂ + y₄] = ${m(S, 3)}`, .0012], ['Find the exact value of I to 3 decimal places.', '정확한 값이에요.', T, `ln ${F(4 + k, k)} = ${m(T, 3)}`, .0012]); } });
G('t7', {
  a() { const [a, b, h] = pick(tr3), k = R(0, 1); return A(`A is acute and sin A = ${F(a, h)}. Find ${k ? 'sin 2A' : 'cos 2A'}.`, '배각공식으로 구하세요.', k ? 2 * a * b / h / h : 1 - 2 * a * a / h / h, k ? `2 × ${F(a, h)} × ${F(b, h)}` : `1 − 2 × ${F(a * a, h * h)}`); },
  b() { let [a, b, h] = pick(tr3); if (R(0, 1)) [a, b] = [b, a]; return A(`${a} cos θ + ${b} sin θ = R cos(θ − α) with 0° &lt; α &lt; 90°. Find α in degrees, to 1 decimal place.`, 'α를 구하세요.', deg(Math.atan(b / a)), `tan α = ${F(b, a)}`, .06); },
  c() { const p = R(1, 4), q = p + R(1, 3), r = R(1, 2), s = R(4, 7), x = p / q, y = r / s, v = (x + y) / (1 - x * y); return A(`tan A = ${F(p, q)} and tan B = ${F(r, s)}. Find tan(A + B).`, '덧셈정리로 구하세요.', v, `${F('tan A + tan B', '1 − tan A tan B')} = ${m(v, 2)}`); },
  y() { const [a, b, h] = pick(tr3), c = R(1, 5), al = deg(Math.atan(b / a)); return Y(`f(θ) = ${a} cos θ + ${b} sin θ + ${c}`, 'R cos(θ − α)로 바꿔 최댓값을 찾아요.', [`${a} cos θ + ${b} sin θ = R cos(θ − α). Find R.`, 'R을 구하세요.', h, `√(${a}² + ${b}²)`], ['Find the maximum value of f(θ).', '최댓값이에요.', h + c, `${h} + ${c}`], ['Find the smallest positive θ, in degrees to 1 decimal place, at which the maximum occurs.', '최대가 되는 각이에요.', al, 'cos이 1일 때, θ = α예요', .06]); } });
G('t8', {
  a() { const a = R(1, 5), b = R(1, 5), t = R(1, 4), v = 3 * b * t / (2 * a); return A(`x = ${c1(a)}t² and y = ${c1(b)}t³. Find ${F('dy', 'dx')} when t = ${t}.`, '매개변수로 미분하세요.', v, `${F(`${3 * b}t²`, `${2 * a}t`)} = ${m(v, 2)}`); },
  b() { const r = R(2, 12), k = R(1, 9) / 10; return A(`The radius of a circle increases at ${k} cm/s. Find the rate of increase of its area, in cm²/s, when r = ${r} cm.`, '이어진 변화율이에요.', 2 * Math.PI * r * k, `2πr × ${F('dr', 'dt')} = 2π × ${r} × ${k}`); },
  c() { const x = R(1, 4), y = R(1, 4), k = x * y + y * y; return A(`The curve xy + y² = ${k} passes through (${x}, ${y}). Find ${F('dy', 'dx')} at this point.`, '음함수를 미분하세요.', -y / (x + 2 * y), `y + (x + 2y)${F('dy', 'dx')} = 0, 그래서 −${F(y, x + 2 * y)}`); },
  y() { const r = R(3, 9), q = R(2, 9) * 10, v = q / (4 * Math.PI * r * r); return Y(`Air is pumped into a spherical balloon at ${q} cm³/s. V = ${F(4, 3)}πr³ and S = 4πr².`, '풍선이 커지는 빠르기예요.', [`Find ${F('dV', 'dr')} when r = ${r}.`, 'dV/dr의 값이에요.', 4 * Math.PI * r * r, `4πr² = 4π × ${r * r}`, .06], [`Find ${F('dr', 'dt')} at this moment, to 3 decimal places.`, '반지름이 느는 빠르기예요.', v, `${q} ÷ ${m(4 * Math.PI * r * r, 1)}`, .0012], ['Find the rate of increase of the surface area, in cm²/s.', '겉넓이가 느는 빠르기예요.', 2 * q / r, `8πr × ${F('dr', 'dt')} = ${F(2 * q, r)}`, .06]); } });
G('t9', {
  a() { const k = R(1, 5), h = R(1, 6); return A(`The region between y = ${c1(k)}x², the y-axis and y = ${h} (x ≥ 0) is rotated 360° about the y-axis. The volume is cπ. Find c.`, 'y축 둘레로 돌려요.', h * h / 2 / k, `π∫x² dy = π∫${k === 1 ? 'y' : F('y', k)} dy = ${m(h * h / 2 / k)}π`); },
  b() { const a = R(1, 4), k = R(1, 2); return A(`The region under y = e${U(c1(k) + 'x')} from x = 0 to x = ${a} is rotated 360° about the x-axis. Find the volume to 3 significant figures.`, '지수함수를 돌려요.', Math.PI * (Math.exp(2 * k * a) - 1) / 2 / k, `π∫e${U(2 * k + 'x')} dx = ${F('π', 2 * k)}(e${U(2 * k * a)} − 1)`, Math.max(.01, Math.PI * Math.exp(2 * k * a) / 2 / k * .006)); },
  y() { const a = R(2, 6); return Y(`The region between y = ${a}x − x² and the x-axis is rotated 360° about the x-axis.`, '두 끝을 찾고 돌려요.', ['Find the larger x-value where the curve meets the x-axis.', '축과 만나는 곳이에요.', a, `x(${a} − x) = 0`], ['The expansion of y² has an x³ term. Find its coefficient.', 'y²을 펼친 x³의 계수예요.', -2 * a, `${a * a}x² − ${2 * a}x³ + x⁴`], ['The volume is cπ. Find c.', '부피를 cπ로 쓸 때 c예요.', a ** 5 / 30, `${F(a * a + 'x³', 3)} − ${F(2 * a + 'x⁴', 4)} + ${F('x⁵', 5)} = ${m(a ** 5 / 30, 2)}`]); } });
G('t10', {
  a() { const y0 = R(1, 6), a = R(1, 3), x = R(1, 2); return A(`${F('dy', 'dx')} = ${2 * a}xy and y = ${y0} when x = 0. Find y when x = ${x}, to 3 significant figures.`, '변수를 갈라 푸세요.', y0 * Math.exp(a * x * x), `ln y = ${c1(a)}x² + ln ${y0}, y = ${y0}e${U(a * x * x)}`, Math.max(.01, y0 * Math.exp(a * x * x) * .006)); },
  b() { const y0 = R(1, 6), k = R(1, 5), x = R(1, 4), v = Math.sqrt(y0 * y0 + k * x * x); return A(`${F('dy', 'dx')} = ${F(c1(k) + 'x', 'y')} and y = ${y0} when x = 0. Find y when x = ${x} (y &gt; 0).`, '분모의 y를 옮겨 푸세요.', v, `y² = ${c1(k)}x² + ${y0 * y0}, y = √${y0 * y0 + k * x * x}`); },
  c() { const P = R(2, 9) * 100, f = pick([1.2, 1.5, 2, 3]), t = R(2, 6), T = t * R(2, 3); return A(`${F('dP', 'dt')} = kP. P = ${P} at t = 0 and P = ${m(P * f)} at t = ${t}. Find P at t = ${T}.`, '같은 시간마다 같은 배수예요.', P * f ** (T / t), `${T / t}번 ${f}배: ${P} × ${f}${U(T / t)}`, .6); },
  y() { const Ta = R(16, 24), d = R(5, 8) * 10, f = pick([.5, .6, .7, .8]), t = pick([5, 10]), k = -Math.log(f) / t; return Y(`${F('dT', 'dt')} = −k(T − ${Ta}). T = ${Ta + d} at t = 0 and T = ${m(Ta + d * f)} at t = ${t} minutes.`, '온도의 미분방정식이에요.', [`T = ${Ta} + Be${U('−kt')}. Find B.`, 'B를 구하세요.', d, `t = 0이면 ${Ta + d} = ${Ta} + B`], ['Find k to 3 decimal places.', 'k를 구하세요.', k, `e${U(`−${t}k`)} = ${f}`, .0006], [`Find T when t = ${2 * t}, to 1 decimal place.`, `${2 * t}분 뒤의 온도예요.`, Ta + d * f * f, `${Ta} + ${d} × ${f}²`, .06]); } });
G('t11', {
  a() { const p = R(1, 6), a = [R(1, 4), R(-3, 3), p], b1 = R(-4, 4), b2 = R(1, 4); return A(`The vectors ${vec(a)} and (${m(b1)}, ${b2}, k) are perpendicular. Find k.`, '내적이 0이에요.', -(a[0] * b1 + a[1] * b2) / p, `${m(a[0] * b1 + a[1] * b2)} + ${c1(p)}k = 0`); },
  b() { const a = [R(1, 3), R(1, 3), R(1, 3)]; let b; do b = [R(1, 4), R(-3, 3), R(1, 4)]; while (a[0] * b[1] === a[1] * b[0] && a[1] * b[2] === a[2] * b[1] && a[0] * b[2] === a[2] * b[0]); const d = a.reduce((s, x, i) => s + x * b[i], 0), c = d / Math.hypot(...a) / Math.hypot(...b); return A(`Find the angle between ${vec(a)} and ${vec(b)} in degrees, to 1 decimal place.`, '두 벡터의 각을 구하세요.', deg(Math.acos(Math.min(1, c))), `cos θ = ${F(m(d), m(Math.hypot(...a) * Math.hypot(...b), 2))}`, .11); },
  y() { const A0 = [R(0, 4), R(0, 4), R(0, 4)], d = pick([[1, 2, 2], [2, 3, 6], [2, 1, 2], [4, 4, 7]]), k = R(2, 3), B = A0.map((x, i) => x + k * d[i]), n = Math.hypot(...d); return Y(`A${vec(A0)} and B${vec(B)}. M is the midpoint of AB.`, '두 점을 잇는 벡터예요.', ['Find the x-component of AB.', 'AB의 x성분이에요.', k * d[0], `${B[0]} − ${A0[0]}`], ['Find the distance AB.', 'AB의 길이예요.', k * n, `√(${d.map(x => (k * x) ** 2).join(' + ')})`], ['Find the z-coordinate of M.', 'M의 z좌표예요.', (A0[2] + B[2]) / 2, `(${A0[2]} + ${B[2]}) ÷ 2`]); } });
G('t12', {
  a() { const u = R(8, 30); return A(`A car travelling at ${u} m/s stops in ${2 * u} m with constant deceleration. Find the deceleration in m/s² (positive).`, 'v² = u² + 2as를 쓰세요.', u / 4, `0 = ${u}² − 2a × ${2 * u}`); },
  b() { const h = R(5, 60); return A(`A stone is dropped from ${h} m. Find the time to reach the ground (g = 9.8 m/s²).`, '떨어지는 시간을 구하세요.', Math.sqrt(2 * h / 9.8), `${h} = ½ × 9.8t²`); },
  c() { const a = R(4, 10), b = R(5, 20), c = R(3, 8), v = R(6, 20); return A(`A train accelerates uniformly from rest to ${v} m/s in ${a} s, travels at this speed for ${b} s, then stops uniformly in ${c} s. Find the total distance in metres.`, '속도–시간 그래프의 넓이예요.', v * (a + c) / 2 + v * b, `½(${b} + ${a + b + c}) × ${v}`); },
  y() { const u = R(10, 30), g = 10; return Y(`A ball is thrown vertically upwards at ${u} m/s. Use g = 10 m/s².`, '위로 던진 공이에요.', ['Find the time to reach the highest point.', '꼭대기까지의 시간이에요.', u / g, `0 = ${u} − 10t`], ['Find the greatest height.', '가장 높은 높이예요.', u * u / 20, `${F(u + '²', '2 × 10')}`], ['Find the speed when it is at half of the greatest height.', '절반 높이에서의 속력이에요.', u / Math.SQRT2, `v² = ${u}² − 20 × ${m(u * u / 40, 2)}`]); } });
G('t13', {
  a() { const p = R(1, 4), q = p + R(1, 4), T = q; return A(`v = 3t² − ${3 * (p + q)}t + ${3 * p * q}. Find the later time at which the particle is at rest.`, '멈추는 늦은 때를 구하세요.', T, `3(t − ${p})(t − ${q}) = 0`); },
  b() { const a = R(1, 5), b = R(1, 8), t = R(2, 5); return A(`v = ${3 * a}t² + ${2 * b}t and s = 0 when t = 0. Find s when t = ${t}.`, '적분해서 위치를 구하세요.', a * t ** 3 + b * t * t, `s = ${c1(a)}t³ + ${c1(b)}t²`); },
  c() { const a = R(2, 8), u = R(1, 9), t = R(2, 4); return A(`a = ${2 * a}t and v = ${u} when t = 0. Find v when t = ${t}.`, '가속도를 적분하세요.', a * t * t + u, `v = ${a}t² + ${u}`); },
  y() { const T = R(2, 6); return Y(`A particle moves with v = ${6 * T}t − 6t² from the origin, for 0 ≤ t ≤ ${T}.`, '출발해서 다시 멈출 때까지예요.', ['Find the time (t &gt; 0) when it comes to rest.', '다시 멈추는 때예요.', T, `6t(${T} − t) = 0`], ['Find its maximum velocity.', '가장 빠른 속도예요.', 1.5 * T * T, `a = 0일 때 t = ${m(T / 2)}`], ['Find the distance travelled in this time.', '그동안 간 거리예요.', T ** 3, `[${3 * T}t² − 2t³] = ${T ** 3}`]); } });
G('t14', {
  a() { const x = R(1, 9), y = R(1, 9), k = R(2, 5), t = R(0, 3), Q = [[`y = ${k}f(x)`, 'y', k * y, `y좌표만 ${k}배`], [`y = f(${k}x)`, 'x', x / k, `x좌표를 ${k}로 나눠요`], ['y = −f(x)', 'y', -y, 'x축에 비춰요'], ['y = f(−x)', 'x', -x, 'y축에 비춰요']][t]; return A(`(${x}, ${y}) lies on y = f(x). Find the ${Q[1]}-coordinate of its image on ${Q[0]}.`, '옮겨진 점의 좌표를 구하세요.', Q[2], Q[3]); },
  b: K([['y = f(x) + 3', 'translation 3 units up'], ['y = f(x + 3)', 'translation 3 units left'], ['y = f(x − 3)', 'translation 3 units right'], ['y = 3f(x)', 'stretch, scale factor 3, parallel to the y-axis'], ['y = f(3x)', 'stretch, scale factor ⅓, parallel to the x-axis'], ['y = f(x/3)', 'stretch, scale factor 3, parallel to the x-axis'], ['y = −f(x)', 'reflection in the x-axis'], ['y = f(−x)', 'reflection in the y-axis']], 'Which equation represents this transformation of y = f(x)? #', 'Describe the transformation from y = f(x) to #.', '변환과 식을 짝지으세요.'),
  y() { const p = R(1, 6), q = R(1, 6), a = R(2, 4), c = R(1, 5); return Y(`y = f(x) has a minimum at (${p}, ${m(-q)}). Consider y = ${a}f(x − ${c}) + ${c}.`, '차례로 옮겨요.', ['Find the x-coordinate of the new minimum.', '새 최소점의 x예요.', p + c, `오른쪽으로 ${c}`], ['Find the y-coordinate of the new minimum.', '새 최소점의 y예요.', -a * q + c, `${a} × (−${q}) + ${c}`], [`Now consider y = −f(x). Find its maximum value.`, '뒤집은 그래프의 최댓값이에요.', q, '최소가 최대로 바뀌어요']); } });
G('t15', {
  a() { const n = pick([-2, -1, .5, 1.5, 2, 3]), a = R(2, 9); return A(`y = axⁿ. The graph of log y against log x has gradient ${m(n)} and intercept log ${a}. Find y when x = 4.`, '직선에서 원래 식으로 돌아가세요.', a * 4 ** n, `y = ${a}x${U(m(n))}`); },
  b() { const x1 = R(1, 3), x2 = x1 + R(2, 4), g = pick([.1, .2, .3, .4]), c = R(3, 12) / 10; return A(`The line of log₁₀ y against x passes through (${x1}, ${m(c + g * x1)}) and (${x2}, ${m(c + g * x2)}). y = kb${U('x')}. Find b.`, 'b를 구하세요.', 10 ** g, `기울기 ${g} = log₁₀ b, b = 10${U(g)}`); },
  y() { const a = R(2, 6), n = pick([2, 3]), y2 = a * 2 ** n; return Y(`T = aLⁿ. When L = 1, T = ${a}. When L = 2, T = ${y2}.`, '두 점으로 식을 찾아요.', ['Find a.', 'a예요.', a, 'L = 1이면 T = a'], ['Find n.', 'n이에요.', n, `2ⁿ = ${y2 / a}`], [`Find the vertical intercept of the graph of log₁₀ T against log₁₀ L.`, '세로 절편이에요.', Math.log10(a), `log₁₀ ${a}`]); } });
G('t16', {
  a() { const a = R(1, 6), p = R(1, 5); return A(`y = x³ − ${3 * p}x² + ${a}. Find the x-coordinate of the point of inflection.`, '변곡점의 x좌표를 구하세요.', p, `y″ = 6x − ${6 * p} = 0`); },
  b() { const p = R(1, 6); return A(`f(x) = x³ − ${3 * p * p}x is decreasing for −k &lt; x &lt; k. Find k.`, '줄어드는 구간을 구하세요.', p, `3x² − ${3 * p * p} &lt; 0`); },
  y() { const p = R(1, 4), c = R(0, 9); return Y(`f(x) = x³ − ${3 * p * p}x + ${c}`.replace(' + 0', ''), '삼차함수를 그리기 위한 정보예요.', ['Find the x-coordinate of the maximum point.', '극대점의 x예요.', -p, `3x² = ${3 * p * p}, x = ±${p}. 왼쪽이 최대예요`], ['Find the maximum value.', '극댓값이에요.', 2 * p ** 3 + c, `f(−${p})`], ['Find the y-coordinate of the point of inflection.', '변곡점의 y예요.', c, 'x = 0에서 y″ = 0']); } });
G('t17', {
  a() { const v = R(8, 30), h = R(5, 45); return A(`A ball is thrown horizontally at ${v} m/s from a height of ${h} m. Find the horizontal distance to the point where it lands (g = 9.8).`, '수평으로 간 거리를 구하세요.', v * Math.sqrt(2 * h / 9.8), `t = √${F(2 * h, 9.8)}, x = ${v}t`, .06); },
  b() { const u = R(12, 40), a = pick([20, 30, 40, 50, 60]); return A(`A ball is projected at ${u} m/s at ${a}° to the horizontal. Find the horizontal component of its velocity.`, '수평 성분을 구하세요.', u * Math.cos(rad(a)), `${u} cos ${a}°. 끝까지 안 변해요`); },
  y() { const u = R(12, 30), a = pick([30, 35, 40, 50, 55]), s = u * Math.sin(rad(a)), c = u * Math.cos(rad(a)), T = 2 * s / 9.8; return Y(`A ball is kicked from level ground at ${u} m/s at ${a}° above the horizontal (g = 9.8).`, '땅에서 찬 공이에요.', ['Find the vertical component of the initial velocity.', '처음 속도의 세로 성분이에요.', s, `${u} sin ${a}°`], ['Find the time of flight.', '떠 있는 시간이에요.', T, `2 × ${m(s, 2)} ÷ 9.8`], ['Find the range to 1 decimal place.', '수평으로 간 거리예요.', c * T, `${m(c, 2)} × ${m(T, 3)}`, .11]); } });

/* ---------- Further ---------- */
G('x1', {
  a: K([['Proof by induction', 'show a formula is true for every positive integer n'], ['Proof by contradiction', 'show that √5 is irrational'], ['Counterexample', 'show that “n² + n + 41 is always prime” is false'], ['Proof by exhaustion', 'check every one of a small number of cases']], 'Which method is most suitable to do this: #?', 'What is this method best used for? #', '알맞은 증명 방법을 고르세요.'),
  b() { const a = R(3, 9), n = R(2, 4), d = a - 1; return A(`${a}ⁿ − 1 = ${d}m for every n. Find m when n = ${n}.`, '몇 배인지 구하세요.', (a ** n - 1) / d, `${F(`${a}${U(n)} − 1`, d)} = ${(a ** n - 1) / d}`); },
  c() { const a = R(2, 5), b = R(1, 6), k = R(3, 8); return A(`Σ (${a}r + ${b}) from r = 1 to k is written S(k). Find S(${k + 1}) − S(${k}).`, '한 항이 늘 때 더하는 것이에요.', a * (k + 1) + b, `(k + 1)번째 항: ${a} × ${k + 1} + ${b}`); },
  y() { const a = R(4, 9), d = a - 1, m1 = R(2, 9); return Y(`To prove ${a}ⁿ − 1 is divisible by ${d}, assume ${a}ᵏ = ${d}M + 1.`, '귀납법의 가운데 단계예요.', [`${a}ᵏ⁺¹ = ${a}(${d}M + 1). Find the constant term after expanding.`, '펼친 상수항이에요.', a, `${a} × 1`], [`${a}ᵏ⁺¹ − 1 = ${d}(pM + q). Find p.`, 'p를 구하세요.', a, `${a * d} ÷ ${d}`], ['Find q.', 'q를 구하세요.', 1, `${a - 1} ÷ ${d}`]); } });
G('x2', {
  a() { const a = R(1, 6), b = R(1, 6), c = R(1, 4), d = R(1, 4), n = c * c + d * d, k = R(0, 1); return A(`Find the ${k ? 'imaginary' : 'real'} part of ${F(`${a} + ${c1(b)}i`, `${c} + ${c1(d)}i`)}.`, '켤레를 곱해 나누세요.', k ? (b * c - a * d) / n : (a * c + b * d) / n, `위아래에 ${c} − ${c1(d)}i를 곱해요. 분모는 ${n}`); },
  b() { const p = R(1, 6), q = R(1, 6); return A(`x² − ${2 * p}x + ${p * p + q * q} = 0 has roots p ± qi with q &gt; 0. Find q.`, '허근의 허수부를 구하세요.', q, `(x − ${p})² = −${q * q}`); },
  y() { const p = R(1, 4), q = R(1, 4), c = R(1, 5), M = p * p + q * q; return Y(`${p} + ${c1(q)}i is a root of z³ + az² + bz − ${M * c} = 0, where a and b are real.`, '켤레근을 써요.', ['Find the product of the two complex roots.', '두 허근의 곱이에요.', M, `${p}² + ${q}²`], ['Find the real root.', '실근이에요.', c, `세 근의 곱이 ${M * c}`], ['Find a.', 'a를 구하세요.', -(2 * p + c), `−(${2 * p} + ${c})`]); } });
G('x18', {
  a() { const [a, b, h] = pick(tr3), r = R(1, h - 1), k = R(0, 1); return A(`z satisfies |z − ${a} − ${b}i| = ${r}. Find the ${k ? 'greatest' : 'least'} value of |z|.`, '원점까지의 거리예요.', k ? h + r : h - r, `중심까지 ${h}, 반지름 ${r}`); },
  b: K([['|z − 3| = 2', 'a circle with centre 3 and radius 2'], ['|z + 3| = 2', 'a circle with centre −3 and radius 2'], ['|z − 3i| = 2', 'a circle with centre 3i and radius 2'], ['|z − 3| = |z + 3|', 'the imaginary axis'], ['|z − 3i| = |z + 3i|', 'the real axis'], ['arg z = π/4', 'a half-line from 0 at 45° to the real axis'], ['arg(z − 3) = π/2', 'a half-line going up from 3'], ['|z| = 2|z − 3|', 'a circle whose centre is not 3']], 'Which equation describes #?', 'What is the locus of #?', '자취와 식을 짝지으세요.'),
  c() { const a = R(1, 5), k = R(1, 4), y = a + k; return A(`The locus |z − ${2 * a}i| = |z − ${2 * y}i| is the line Im z = k. Find k.`, '두 점에서 같은 거리예요.', a + y, `(${2 * a} + ${2 * y}) ÷ 2`); },
  y() { const a = R(1, 5), k = 2; return Y(`|z − ${3 * a}| = 2|z| is a circle.`, '배수가 붙은 자취예요.', ['Find the centre (a real number).', '중심이에요.', -a, `x² + y² + ${2 * a}x − ${3 * a * a} = 0`], ['Find the radius.', '반지름이에요.', 2 * a, `√(${a * a} + ${3 * a * a})`], ['Find the greatest value of |z| on the circle.', '|z|의 최댓값이에요.', 3 * a, `${a} + ${2 * a}`]); } });
G('x3', {
  a() { const a = R(1, 5), b = R(1, 5), c = R(1, 5); return A(`The matrix ${mat(a, b, c, 'k').replace('NaN', 'k')} is singular. Find k.`, '역행렬이 없는 k예요.', b * c / a, `${c1(a)}k − ${b * c} = 0`); },
  b() { const x = R(-3, 5), y = R(-3, 5), a = R(2, 5), b = R(1, 3), c = R(1, 3), d = a + R(3, 5), k = R(0, 1); return A(`${mat(a, b, c, d)} X = (${m(a * x + b * y)}, ${m(c * x + d * y)}) as a column. Find the ${k ? 'second' : 'first'} entry of X.`, '역행렬을 왼쪽에 곱하세요.', k ? y : x, `det = ${a * d - b * c}. X = (${m(x)}, ${m(y)})`); },
  y() { const a = R(3, 5), b = R(1, 3), c = R(1, 3), d = R(4, 7), D = a * d - b * c; return Y(`M = ${mat(a, b, c, d)}`, '식으로 역행렬을 찾아요.', ['Find det M.', '행렬식이에요.', D, `${a * d} − ${b * c}`], ['M² = pM − qI. Find p.', 'p예요.', a + d, `대각선의 합 ${a} + ${d}`], ['Find the top-left entry of M⁻¹.', '역행렬의 왼쪽 위예요.', d / D, F(d, D)]); } });
G('x4', {
  a() { const t = pick([20, 30, 40, 60, 110, 130]), k = R(0, 1); return A(`Find the ${k ? 'bottom-left' : 'top-right'} entry of the matrix for a rotation of ${t}° anticlockwise about the origin.`, '회전행렬의 칸이에요.', k ? Math.sin(rad(t)) : -Math.sin(rad(t)), k ? `sin ${t}°` : `−sin ${t}°`); },
  b: K([[mat(-1, 0, 0, 1), 'reflection in the y-axis'], [mat(1, 0, 0, -1), 'reflection in the x-axis'], [mat(0, 1, 1, 0), 'reflection in y = x'], [mat(0, -1, -1, 0), 'reflection in y = −x'], [mat(0, -1, 1, 0), 'rotation 90° anticlockwise about the origin'], [mat(0, 1, -1, 0), 'rotation 90° clockwise about the origin'], [mat(-1, 0, 0, -1), 'rotation 180° about the origin'], [mat(2, 0, 0, 2), 'enlargement, scale factor 2, centre the origin']], 'Which matrix represents this? #', 'Describe the transformation represented by #.', '행렬과 변환을 짝지으세요.'),
  y() { const a = R(2, 4), b = R(1, 3), c = R(1, 3), d = R(5, 7), x = R(1, 4), y = R(1, 4), S = R(2, 6), D = Math.abs(a * d - b * c); return Y(`M = ${mat(a, b, c, d)} maps triangle T to T′.`, '점과 넓이를 옮겨요.', [`Find the x-coordinate of the image of (${x}, ${y}).`, '옮겨진 점의 x예요.', a * x + b * y, `${a} × ${x} + ${b} × ${y}`], [`T has area ${S}. Find the area of T′.`, 'T′의 넓이예요.', S * D, `${S} × |${a * d - b * c}|`], ['Find det(M²).', 'M²의 행렬식이에요.', D * D, `(det M)² = ${D}²`]); } });
G('x17', {
  a() { const a = R(1, 4), b = R(1, 5), c = R(1, 5), d = R(-3, 4), e = R(-3, 4), f = R(-3, 4); return A(`A 3 × 3 matrix has rows (${a}, ${m(d)}, ${m(e)}), (0, ${b}, ${m(f)}) and (0, 0, ${c}). Find its determinant.`, '삼각형 모양 행렬이에요.', a * b * c, `대각선만 곱해요. ${a} × ${b} × ${c}`); },
  b() { const d = R(2, 6), k = R(2, 3), t = R(0, 2); return [A(`det A = ${d} for a 3 × 3 matrix A. Find det(${k}A).`, '모두 몇 배 하면?', d * k ** 3, `${k}³ × ${d}`), A(`det A = ${d}. Find det(A⁻¹).`, '역행렬의 행렬식이에요.', 1 / d, F(1, d)), A(`det A = ${d} and det B = ${k}. Find det(A²B).`, '곱의 행렬식이에요.', d * d * k, `${d}² × ${k}`)][t]; },
  y() { const [x, y, z] = [R(1, 5), R(1, 5), R(1, 5)]; return Y(`Solve x + y + z = ${x + y + z}, x − y + z = ${m(x - y + z)}, x + y − z = ${m(x + y - z)}.`, '두 식씩 견줘 없애요.', ['Find y.', 'y예요.', y, `첫째 − 둘째: 2y = ${2 * y}`], ['Find z.', 'z예요.', z, `첫째 − 셋째: 2z = ${2 * z}`], ['Find x.', 'x예요.', x, `${x + y + z} − ${y} − ${z}`]); } });
G('x5', {
  a() { const p = R(2, 6), q = R(1, 6), r = R(1, 6), t = R(0, 2); return [A(`x³ − ${p}x² + ${c1(q)}x − ${r} = 0 has roots α, β, γ. Find α² + β² + γ².`, '제곱의 합이에요.', p * p - 2 * q, `${p}² − 2 × ${q}`), A(`x³ − ${p}x² + ${c1(q)}x − ${r} = 0 has roots α, β, γ. Find ${F(1, 'α')} + ${F(1, 'β')} + ${F(1, 'γ')}.`, '역수의 합이에요.', q / r, F(q, r)), A(`The roots of ${2 * r}x³ − ${2 * p}x² + ${q}x + ${4 * r} = 0 are α, β, γ. Find αβγ.`, '세 근의 곱이에요.', -2, `−${F(4 * r, 2 * r)}`)][t]; },
  b() { const s = R(2, 7), p = R(1, 5); return A(`α and β are the roots of x² − ${s}x + ${p} = 0. Find α³ + β³.`, '세제곱의 합이에요.', s ** 3 - 3 * p * s, `${s}³ − 3 × ${p} × ${s}`); },
  y() { const a = R(2, 6), d = R(1, a - 1); return Y(`The roots of x³ − ${3 * a}x² + qx − r = 0 are ${'a − d, a, a + d'}, with middle root a, and the largest root is ${a + d}.`, '등차를 이루는 근이에요.', ['Find a.', '가운데 근이에요.', a, `3a = ${3 * a}`], ['Find r.', 'r은 세 근의 곱이에요.', a * (a * a - d * d), `${a - d} × ${a} × ${a + d}`], ['Find q.', 'q는 둘씩 곱한 합이에요.', 3 * a * a - d * d, `${(a - d) * a} + ${a * (a + d)} + ${(a - d) * (a + d)}`]); } });
G('x6', {
  a() { const n = R(4, 40); return A(`Find Σ ${F(1, 'r(r + 1)')} from r = 1 to ${n}, to 3 decimal places.`, '차례로 지워지는 합이에요.', n / (n + 1), `1 − ${F(1, n + 1)}`, .0006); },
  b() { const a = R(2, 6), t = R(0, 2); return [A(`Find the coefficient of x² in the Maclaurin series of e${U(a + 'x')}.`, 'x²의 계수예요.', a * a / 2, F(a * a, 2)), A(`Find the coefficient of x² in the Maclaurin series of cos ${a}x.`, 'x²의 계수예요.', -a * a / 2, `−${F(a * a, 2)}`), A(`Find the coefficient of x² in the Maclaurin series of ln(1 + ${a}x).`, 'x²의 계수예요.', -a * a / 2, `−${F(a * a, 2)}`)][t]; },
  y() { const n = R(5, 12), k = n + R(3, 8), s = n => n * (n + 1) * (2 * n + 1) / 6; return Y(`Use Σr² = ${F(1, 6)}n(n + 1)(2n + 1).`, '가운데부터 더하는 합이에요.', [`Find Σr² from r = 1 to ${k}.`, `${k}까지의 합이에요.`, s(k), `${F(1, 6)} × ${k} × ${k + 1} × ${2 * k + 1}`], [`Find Σr² from r = 1 to ${n - 1}.`, `${n - 1}까지의 합이에요.`, s(n - 1), `${F(1, 6)} × ${n - 1} × ${n} × ${2 * n - 1}`], [`Find Σr² from r = ${n} to ${k}.`, `${n}부터 ${k}까지예요.`, s(k) - s(n - 1), '빼요']); } });
G('x7', {
  a() { const [a, b, h] = pick(tr3), k = R(0, 1); return A(k ? `sinh x = ${F(a, b)}. Find cosh x.` : `cosh x = ${F(h, b)} and x &gt; 0. Find sinh x.`, 'cosh² − sinh² = 1을 쓰세요.', k ? h / b : a / b, k ? `√(1 + ${F(a * a, b * b)})` : `√(${F(h * h, b * b)} − 1)`); },
  b() { const k = R(2, 5), t = R(0, 1), v = t ? k * Math.cosh(0) : k * k; return A(t ? `y = sinh ${k}x. Find ${F('dy', 'dx')} at x = 0.` : `y = cosh ${k}x. Find ${F('d²y', 'dx²')} at x = 0.`, '미분하고 0을 넣으세요.', v, t ? `${k} cosh 0` : `${k * k} cosh 0`); },
  y() { const c = R(2, 6), v = Math.log(c + Math.sqrt(c * c - 1)); return Y(`Solve cosh x = ${c}.`, '정의에서 이차방정식으로 풀어요.', [`With u = eˣ the equation is u² − pu + 1 = 0. Find p.`, 'p를 구하세요.', 2 * c, `u + ${F(1, 'u')} = ${2 * c}`], ['Find the positive solution x.', '양수인 해예요.', v, `ln(${c} + √${c * c - 1})`], ['Find the other solution.', '다른 해예요.', -v, 'cosh는 좌우 대칭이에요']); } });
G('x8', {
  a() { const x = R(-6, -1), y = R(1, 6), k = R(0, 1); return A(`Find the polar coordinate ${k ? 'θ in radians (0 ≤ θ ≤ π)' : 'r'} of the point (${m(x)}, ${y}).`, '극좌표로 바꾸세요.', k ? Math.atan2(y, x) : Math.hypot(x, y), k ? `왼쪽 위라 π − tan⁻¹(${F(y, -x)})` : `√(${x * x} + ${y * y})`); },
  b() { const a = R(1, 6); return A(`The area enclosed by r = ${c1(a)}(1 + cos θ) is cπ. Find c.`.replace('(1 + cos θ) is', a === 1 ? '1 + cos θ is' : '(1 + cos θ) is').replace(/r = \(?1/, 'r = 1'), '심장형의 넓이예요.', 1.5 * a * a, `${F(1, 2)}∫r² dθ = ${F('3π' + (a === 1 ? '' : ' × ' + a * a), 2)}`); },
  y() { const a = 2 * R(1, 5); return Y(`C is the curve r = ${a} cos θ.`, '극방정식의 원이에요.', ['C is a circle. Find its radius.', '반지름이에요.', a / 2, `x² + y² = ${a}x`], ['Find the x-coordinate of its centre.', '중심의 x예요.', a / 2, `(x − ${a / 2})² + y² = ${a * a / 4}`], ['Find the area inside C for 0 ≤ θ ≤ π/4.', '이 구간의 넓이예요.', a * a / 4 * (Math.PI / 4 + .5), `${F(1, 2)}∫${a * a}cos²θ dθ`]); } });
G('x9', {
  a() { const a = R(2, 6), t = R(0, 1); return t ? A(`∫<sub>0</sub><sup>${a}</sup> ${F(1, `x² + ${a * a}`)} dx = ${F('π', 'k')}. Find k.`, 'arctan 꼴이에요.', 4 * a, `${F(1, a)} arctan 1`) : A(`Find the mean value of x² over 0 ≤ x ≤ ${a}.`, '평균값이에요.', a * a / 3, `${F(1, a)}∫x² dx`); },
  b: K([['x = a sin θ', '√(a² − x²)'], ['x = a tan θ', 'a² + x² (no square root)'], ['x = a sinh u', '√(x² + a²)'], ['x = a cosh u', '√(x² − a²)']], 'Which substitution is most suitable for an integral containing #?', 'Which expression does # simplify?', '알맞은 치환을 고르세요.'),
  y() { const p = R(1, 6), a = R(2, 6), c = a * a - p * p; return Y(`∫ ${F(1, `√(${m(c)} ${p ? '+ ' + 2 * p + 'x' : ''} − x²)`)} dx = arcsin${F(`x − p`, 'a')} + c`, '완전제곱으로 고쳐요.', ['Find p.', 'p예요.', p, `−(x − ${p})² + ${a * a}`], ['Find a.', 'a예요.', a, `√${a * a}`], [`Evaluate the integral from x = ${p} to x = ${p + a}.`, '정적분이에요.', Math.PI / 2, 'arcsin 1 − arcsin 0']); } });
G('x10', {
  a() { const [a, b, h] = pick(tr3); return A(`θ is acute and tan θ = ${F(b, a)}. Find tan ${F('θ', 2)}.`, '반각을 구하세요.', b / (h + a), `t = ${F('sin θ', '1 + cos θ')} = ${F(b, h + a)}`); },
  b: K([['sin θ', F('2t', '1 + t²')], ['cos θ', F('1 − t²', '1 + t²')], ['tan θ', F('2t', '1 − t²')], [F('dθ', 'dt'), F(2, '1 + t²')], ['1 − cos θ', F('2t²', '1 + t²')]], 'With t = tan(θ/2), which expression equals #?', 'With t = tan(θ/2), # equals…', 'T-공식을 짝지으세요.'),
  y() { const b = R(1, 4), a = b + R(1, 4), P = a + b, Q = a - b, v = 2 / Math.sqrt(P * Q) * Math.atan(Math.sqrt(Q / P)); return Y(`I = ∫<sub>0</sub><sup>π/2</sup> ${F(1, `${a} + ${c1(b)} cos θ`)} dθ, with t = tan(θ/2).`, 'T-공식으로 적분해요.', ['Find the upper limit for t.', 't의 위끝이에요.', 1, 'tan 45°'], ['The integrand becomes 2/(p + qt²). Find p.', 'p예요.', P, `${a} + ${b}`], ['Find I to 3 decimal places.', 'I의 값이에요.', v, `${F(2, `√${P * Q}`)} arctan √${F(Q, P)}`, .0012]); } });
G('x11', {
  a() { const a = R(2, 9), t = R(0, 1); return t ? A(`Evaluate ∫<sub>0</sub><sup>∞</sup> xe${U(`−${a}x`)} dx.`, '이상적분이에요.', 1 / a / a, F(1, a * a), .0012) : A(`Evaluate ∫<sub>${a}</sub><sup>∞</sup> ${F(1, 'x³')} dx to 4 decimal places.`, '이상적분이에요.', 1 / 2 / a / a, F(1, 2 * a * a), .00011); },
  b() { const n = R(4, 8), v = (() => { let r = n % 2 ? 1 : Math.PI / 2; for (let k = n % 2 ? 3 : 2; k <= n; k += 2) r *= (k - 1) / k; return r; })(); return A(`I<sub>n</sub> = ∫<sub>0</sub><sup>π/2</sup> sinⁿx dx = ${F('n − 1', 'n')}I<sub>n−2</sub>. Find I<sub>${n}</sub> to 3 decimal places.`, '점화식으로 내려가세요.', v, n % 2 ? 'I₁ = 1에서 시작해요' : `I₀ = ${F('π', 2)}에서 시작해요`, .0006); },
  y() { const a = R(2, 5); return Y(`I<sub>n</sub> = ∫<sub>0</sub><sup>∞</sup> xⁿe${U(`−${a}x`)} dx and I<sub>n</sub> = ${F('n', a)}I<sub>n−1</sub>.`, '계단처럼 구해요.', ['Find I₀ to 3 decimal places.', 'I₀예요.', 1 / a, F(1, a), .0006], ['Find I₁ to 3 decimal places.', 'I₁이에요.', 1 / a / a, F(1, a * a), .0006], ['Find I₂ to 3 decimal places.', 'I₂예요.', 2 / a ** 3, F(2, a ** 3), .0006]); } });
G('x12', {
  a() { const b = R(1, 5), c = R(1, 6), k = R(2, 9) * c; return A(`Find the constant particular integral of ${F('d²y', 'dx²')} + ${c1(b)}${F('dy', 'dx')} + ${c1(c)}y = ${k}.`, '상수인 특수적분이에요.', k / c, `${c1(c)}y = ${k}`); },
  b() { const n = R(1, 4), x = R(2, 3); return A(`The integrating factor of ${F('dy', 'dx')} + ${F(n, 'x')}y = x is I(x). Find I(${x}).`, '적분인자의 값이에요.', x ** n, `e${U(n + ' ln x')} = x${n === 1 ? '' : U(n)}`); },
  y() { const p = R(1, 3), q = p + R(1, 3), A0 = R(1, 4), B = R(1, 4); return Y(`${F('d²y', 'dx²')} − ${p + q}${F('dy', 'dx')} + ${p * q}y = 0, with y = ${A0 + B} and ${F('dy', 'dx')} = ${p * A0 + q * B} at x = 0.`, `y = Ae^(px) + Be^(qx) 꼴이에요 (p가 작은 근).`.replace('^(px)', U('px')).replace('^(qx)', U('qx')), ['Find the smaller root of the auxiliary equation.', '작은 근이에요.', p, `(m − ${p})(m − ${q})`], ['Find the coefficient A of the term with the smaller root.', 'A예요.', A0, `A + B = ${A0 + B}, ${c1(p)}A + ${q}B = ${p * A0 + q * B}`], ['Find B.', 'B예요.', B, `${A0 + B} − ${A0}`]); } });
G('x19', {
  a() { const w = R(2, 6), a = R(2, 9), k = R(0, 2); return [A(`${F('d²x', 'dt²')} = −${w * w}x. Find the period.`, '주기예요.', 2 * Math.PI / w, `${F('2π', w)}`), A(`SHM has ω = ${w} and amplitude ${a} m. Find the maximum speed.`, '가장 빠른 속력이에요.', w * a, 'aω'), A(`SHM has ω = ${w} and amplitude ${a} m. Find the maximum acceleration.`, '가장 큰 가속도예요.', w * w * a, 'aω²')][k]; },
  b() { const [x, y, h] = pick(tr3), w = R(2, 5); return A(`A particle in SHM has amplitude ${h} m and ω = ${w}. Find its speed when x = ${x} m.`, '이 자리에서의 속력이에요.', w * y, `${w}√(${h}² − ${x}²)`); },
  y() { const l = R(2, 4), b = R(1, 3), a = l - R(1, l - 1 || 1), k = R(1, 5); return Y(`A mass of ${k} kg hangs on a spring with constant ${k * l * l} N/m. It is released from rest ${b} m from equilibrium.`, '용수철의 단진동이에요.', ['Find ω.', 'ω예요.', l, `√(${k * l * l} ÷ ${k})`], ['Find the period.', '주기예요.', 2 * Math.PI / l, F('2π', l)], ['Find the maximum speed.', '가장 빠른 속력이에요.', l * b, `${b} × ${l}`]); } });
G('x13', {
  a() { const n = R(3, 8), k = R(0, 1); return k ? A(`Find the angle in degrees between neighbouring ${n}th roots of a complex number.`.replace('3th', 'cube').replace('neighbouring cube', 'neighbouring cube'), '이웃한 근 사이의 각이에요.', 360 / n, `360 ÷ ${n}`) : A(`Find the sum of all the ${n}th roots of 1.`.replace('3th', 'cube'), '근을 모두 더하면?', 0, '고르게 놓여 서로 지워져요'); },
  b() { const r = R(2, 3), n = R(3, 5), t = pick([90, 120, 150, 180, 270]); return A(`z${U(n)} = ${r ** n}(cos ${t}° + i sin ${t}°). Find the smallest positive argument of z in degrees.`, '가장 작은 각이에요.', t / n, `${t} ÷ ${n}`); },
  y() { const [a, b, th] = pick([[1, 1, 45], [-1, 1, 135], [1, -1, -45]]), n = pick([4, 8, 12]), M = 2 ** (n / 2); return Y(`z = ${m(a)}${b > 0 ? ' + ' : ' − '}i`, '드무아브르로 거듭제곱해요.', ['Find |z|².', '크기의 제곱이에요.', 2, '1 + 1'], ['Find arg z in degrees (−180 &lt; arg z ≤ 180).', '편각이에요.', th, '그림을 그려요'], [`Find z${U(n)} (it is a real number).`, '실수가 돼요.', M * Math.round(Math.cos(rad(n * th))), `크기 ${M}, 각 ${m(n * th)}°`]); } });
G('x14', {
  a() { const a = R(2, 8), b = R(1, 8); return A(`Find the positive gradient of an asymptote of ${F('x²', a * a)} − ${F('y²', b * b)} = 1.`, '점근선의 기울기예요.', b / a, F(b, a)); },
  b: K([['Ellipse', 'eccentricity between 0 and 1'], ['Parabola', 'eccentricity equal to 1'], ['Hyperbola', 'eccentricity greater than 1'], ['Circle', 'eccentricity equal to 0']], 'Which conic has #?', 'What is the eccentricity of this conic? #', '이심률과 곡선을 짝지으세요.'),
  y() { const [b, c, a] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10]]); return Y(`E: ${F('x²', a * a)} + ${F('y²', b * b)} = 1`, '타원의 숫자를 읽어요.', ['Find the eccentricity.', '이심률이에요.', c / a, `√(1 − ${F(b * b, a * a)})`], ['Find the x-coordinate of the focus with x &gt; 0.', '초점의 x예요.', c, 'ae'], ['Find the sum of the distances from a point on E to the two foci.', '두 초점까지의 합이에요.', 2 * a, '2a']); } });
const cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
G('x15', {
  a() { const u = [R(1, 3), R(0, 3), R(1, 3)], v = [R(0, 3), R(1, 3), R(-3, -1)], n = cr(u, v); return A(`AB = ${vec(u)} and AC = ${vec(v)}. Find the area of triangle ABC.`, '외적의 크기의 절반이에요.', Math.hypot(...n) / 2, `AB × AC = ${vec(n)}`); },
  b() { const u = [R(1, 4), R(0, 3), 0], v = [0, R(1, 4), R(0, 3)], w = [R(0, 3), 0, R(1, 4)], d = u.reduce((s, x, i) => s + x * cr(v, w)[i], 0); return A(`Find the volume of the tetrahedron with edges ${vec(u)}, ${vec(v)} and ${vec(w)} from one vertex.`, '삼중곱의 6분의 1이에요.', Math.abs(d) / 6, `${F(1, 6)} × |${m(d)}|`); },
  y() { const p = [R(0, 3), R(0, 3), R(0, 3)], n = pick([[1, 2, 2], [2, 1, 2], [2, 2, 1], [2, 3, 6]]), d = p.reduce((s, x, i) => s + x * n[i], 0), z = R(1, 3); return Y(`A plane has normal ${vec(n)} and passes through ${vec(p)}. Its equation is ${c1(n[0])}x + ${c1(n[1])}y + ${c1(n[2])}z = d.`, '평면의 식을 만들어요.', ['Find d.', 'd예요.', d, '점을 넣어요'], ['Find the distance from the origin to the plane.', '원점까지의 거리예요.', d / Math.hypot(...n), `${d} ÷ ${Math.hypot(...n)}`], ['Find the angle in degrees, to 1 decimal place, between the normal and the z-axis.', '법선과 z축의 각이에요.', deg(Math.acos(n[2] / Math.hypot(...n))), `cos θ = ${F(n[2], Math.hypot(...n))}`, .06]); } });
G('x20', {
  a() { const n = pick([[1, 2, 2], [2, 3, 6], [2, 1, 2]]), d = R(1, 6), g = R(1, 4), N = Math.hypot(...n); return A(`Find the distance between the parallel planes ${n[0] === 1 ? '' : n[0]}x + ${c1(n[1])}y + ${c1(n[2])}z = ${d} and ${n[0] === 1 ? '' : n[0]}x + ${c1(n[1])}y + ${c1(n[2])}z = ${d + g * N}.`, '나란한 두 평면의 거리예요.', g, `${g * N} ÷ ${N}`); },
  b() { const p = [R(0, 3), R(0, 3), R(0, 3)], v = [1, R(1, 3), R(1, 3)], t = R(1, 4), D = p.reduce((a, b) => a + b, 0) + t * (1 + v[1] + v[2]); return A(`The line r = ${vec(p)} + t${vec(v)} meets the plane x + y + z = ${D}. Find t.`, '직선을 평면에 넣으세요.', t, `${p[0] + p[1] + p[2]} + ${1 + v[1] + v[2]}t = ${D}`); },
  y() { const f = [R(0, 3), R(0, 3), R(0, 3)], n = pick([[1, 2, 2], [2, 1, 2], [2, 2, 1]]), t = R(1, 2), P0 = f.map((x, i) => x + t * n[i]), d = f.reduce((s, x, i) => s + x * n[i], 0); return Y(`P is ${vec(P0)} and the plane is ${c1(n[0])}x + ${c1(n[1])}y + ${c1(n[2])}z = ${d}.`, '수선의 발과 반사예요.', ['Find the distance from P to the plane.', '평면까지의 거리예요.', 3 * t, `|${d + 9 * t} − ${d}| ÷ 3`], ['Find the x-coordinate of the foot of the perpendicular.', '수선의 발의 x예요.', f[0], `${P0[0]} − ${t} × ${n[0]}`], ['Find the x-coordinate of the reflection of P.', '반사한 점의 x예요.', f[0] - t * n[0], '같은 거리를 한 번 더 가요']); } });
G('x16', {
  a() { const L = R(2, 9) * 100, k = pick([.1, .2, .4]); return A(`${F('dP', 'dt')} = ${k}P(1 − ${F('P', L)}). Find the population at which it grows fastest.`, '가장 빨리 느는 때의 수예요.', L / 2, `한계 ${L}의 절반이에요`); },
  b: K([['particle', 'ignore size and rotation'], ['light string', 'ignore the mass of the string'], ['inextensible string', 'connected objects have the same acceleration'], ['smooth surface', 'ignore friction'], ['no air resistance', 'gravity is the only force in flight'], ['uniform rod', 'the weight acts at the centre']], 'Which modelling word means: #?', 'What does this modelling word allow us to assume? “#”', '모델링에 쓰는 말이에요.'),
  c() { const o = R(20, 60), p = o + pick([-4, -3, -2, 2, 3, 4]); return A(`A model predicts ${p} but the observed value is ${o}. Find the residual (observed − predicted).`, '잔차예요.', o - p, `${o} − ${p}`); },
  y() { const r = R(2, 8), k = pick([.02, .04, .05, .1]), t = R(5, 20), S = r / k; return Y(`${F('dV', 'dt')} = ${r} − ${k}V models the volume (litres) in a tank, V = 0 at t = 0.`, '들어오고 새는 물통이에요.', ['Find the long-term volume.', '오래 지난 뒤의 양이에요.', S, `${r} ÷ ${k}`], ['Find the initial rate of increase.', '처음 느는 빠르기예요.', r, 'V = 0을 넣어요'], [`Find V when t = ${t}, to 1 decimal place.`, `t = ${t}일 때의 양이에요.`, S * (1 - Math.exp(-k * t)), `${m(S)}(1 − e${U(m(-k * t))})`, .06]); } });

/* ---------- 화학 ---------- */
G('c1', {
  a() { const x = pick([['Na', 11, 23], ['Mg', 12, 24], ['Al', 13, 27], ['Cl', 17, 35], ['K', 19, 39], ['Ca', 20, 40], ['Fe', 26, 56], ['Cu', 29, 63], ['Br', 35, 79]]), k = R(0, 1); return A(`How many ${k ? 'neutrons' : 'protons'} are in an atom of ${U(x[2])}${x[0]}? (atomic number ${x[1]})`, '입자의 수를 구하세요.', k ? x[2] - x[1] : x[1], k ? `${x[2]} − ${x[1]}` : '원자 번호와 같아요'); },
  b: K([['1s² 2s² 2p⁶', 'Na⁺'], ['1s² 2s² 2p⁶ 3s² 3p⁶', 'Cl⁻'], ['1s² 2s² 2p⁶ 3s²', 'Mg'], ['1s² 2s² 2p³', 'N'], ['1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁶', 'Fe'], ['1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁵', 'Fe³⁺'], ['1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹ 3d¹⁰', 'Cu']], 'What is the electron configuration of #?', 'Which species has the configuration #?', '전자 배치를 짝지으세요.') });
G('c2', { a: K([['trigonal planar', '3 bonding pairs, 0 lone pairs'], ['tetrahedral', '4 bonding pairs, 0 lone pairs'], ['trigonal pyramidal', '3 bonding pairs, 1 lone pair'], ['bent (V-shaped)', '2 bonding pairs, 2 lone pairs'], ['octahedral', '6 bonding pairs, 0 lone pairs'], ['trigonal bipyramidal', '5 bonding pairs, 0 lone pairs'], ['linear', '2 bonding pairs, 0 lone pairs']], 'What is the shape of a molecule with #?', 'How many electron pairs surround the central atom in a molecule that is #?', '전자쌍과 모양을 짝지으세요.') });
G('c3', { y() { const n = R(1, 8) / 20, x = pick([['CaCO₃', 100.1, 'CO₂', 44, 1, 'CaCO₃ → CaO + CO₂'], ['Mg', 24.3, 'MgO', 40.3, 1, '2Mg + O₂ → 2MgO'], ['CH₄', 16, 'H₂O', 18, 2, 'CH₄ + 2O₂ → CO₂ + 2H₂O']]), pc = pick([60, 75, 80, 90]), M = n * x[4] * x[3]; return Y(`${x[5]}. ${m(n * x[1])} g of ${x[0]} reacts completely. (Mᵣ: ${x[0]} ${x[1]}, ${x[2]} ${x[3]})`, '질량에서 질량까지 세 걸음이에요.', [`Find the moles of ${x[0]}.`, '몰로 바꿔요.', n, `${m(n * x[1])} ÷ ${x[1]}`, .0011], [`Find the theoretical mass of ${x[2]} in grams.`, '이론적인 질량이에요.', M, `${m(n)} × ${x[4]} × ${x[3]}`, .02], [`The yield is ${pc}%. Find the actual mass in grams.`, '실제로 얻은 질량이에요.', M * pc / 100, `× ${pc / 100}`, .02]); } });
G('c14', { a() { const V = R(4, 20) * 50, T = pick([280, 290, 300, 320]), f = pick([1.25, 1.5, 1.6, 2]); return A(`A gas occupies ${V} cm³ at ${T} K. Find its volume in cm³ at ${m(T * f)} K and the same pressure.`, '샤를의 법칙이에요.', V * f, `${V} × ${F(m(T * f), T)}`, .6); },
  y() { const P = pick([100, 110, 120]), V = R(5, 30) * 10, T = pick([298, 300, 350, 373]), M = pick([32, 44, 58, 72, 86]), n = P * 1000 * V * 1e-6 / 8.31 / T; return Y(`${(n * M).toFixed(3)} g of a vapour occupies ${V} cm³ at ${T} K and ${P} kPa. (R = 8.31)`, '기체로 분자량을 구해요.', ['Convert the pressure to pascals.', '압력을 Pa로요.', P * 1000, `${P} × 1000`], ['Find the number of moles, to 5 decimal places.', '몰수예요.', n, `${F('PV', 'RT')}`, .00002], ['Find Mᵣ to the nearest whole number.', '분자량이에요.', M, '질량 ÷ 몰', .7]); } });
G('c4', { a() { const c = pick([.1, .2, .25, .5, 1]), V = pick([100, 250, 500]), M = pick([['NaOH', 40], ['NaCl', 58.5], ['Na₂CO₃', 106]]); return A(`Find the mass of ${M[0]} (Mᵣ = ${M[1]}) needed to make ${V} cm³ of ${c} mol dm⁻³ solution.`, '녹일 질량을 구하세요.', c * V / 1000 * M[1], `${c} × ${V / 1000} × ${M[1]}`, .02); },
  y() { const v = R(16, 28) + R(0, 19) / 20, c = pick([.1, .12, .15]), M = pick([90, 126, 60]), n = v / 1000 * c; return Y(`25.0 cm³ of an acid HA (Mᵣ = ${M}) needs ${v.toFixed(2)} cm³ of ${c} mol dm⁻³ NaOH. The original solution was 250 cm³.`, '적정 계산의 네 줄이에요.', ['Find the moles of NaOH in millimoles (mol × 1000).', 'NaOH의 밀리몰이에요.', n * 1000, `${v.toFixed(2)} × ${c}`, .006], ['Find the moles of HA in 250 cm³, in millimoles.', '전체의 밀리몰이에요.', n * 10000, '1 : 1이고 열 배', .06], ['Find the mass of HA in the original solution, in grams.', '녹인 산의 질량이에요.', n * 10 * M, `${m(n * 10, 4)} × ${M}`, .012]); } });
G('c5', { a: K([['Na', 'giant metallic with 1 outer electron per atom'], ['Al', 'giant metallic with 3 outer electrons per atom'], ['Si', 'giant covalent'], ['P₄', 'simple molecular, 4 atoms per molecule'], ['S₈', 'simple molecular, 8 atoms per molecule'], ['Ar', 'single atoms with very weak forces']], 'Which Period 3 element has this structure: #?', 'Describe the structure of #.', '3주기 원소의 구조예요.'),
  b: K([['oxidation', 'loss of electrons'], ['reduction', 'gain of electrons'], ['oxidising agent', 'a species that gains electrons and is reduced'], ['reducing agent', 'a species that loses electrons and is oxidised'], ['disproportionation', 'the same element is both oxidised and reduced'], ['spectator ion', 'an ion that does not change in the reaction']], 'Which term means #?', 'What does # mean?', '산화환원 용어예요.'),
  c() { const x = pick([['MnO₄⁻ → Mn²⁺', 5], ['Cr₂O₇²⁻ → 2Cr³⁺', 6], ['ClO₃⁻ → Cl⁻', 6], ['NO₃⁻ → NO', 3], ['H₂O₂ → 2H₂O', 2], ['SO₄²⁻ → SO₂', 2], ['MnO₂ → Mn²⁺', 2]]); return A(`How many electrons are needed to balance the half-equation ${x[0]}?`, '필요한 전자의 수예요.', x[1], '산화수가 줄어든 만큼 × 원자의 수'); } });
G('c15', { a: K([['F₂', 'pale yellow gas'], ['Cl₂', 'pale green gas'], ['Br₂', 'red-brown liquid'], ['I₂', 'grey-black solid'], ['At₂', 'predicted to be a dark solid']], 'Which halogen is a # at room temperature?', 'Describe # at room temperature.', '할로젠의 상태와 색이에요.') });
G('c6', { a() { const v = R(20, 90) / 2, u = pick([.05, .1, .5]), d = R(0, 1); return A(`A ${d ? 'volume found from two readings' : 'single reading'} is ${m(v)} cm³ with an uncertainty of ±${u} cm³ ${d ? 'in each reading' : ''}. Find the percentage uncertainty.`.replace(' .', '.'), '불확도의 비율이에요.', (d ? 2 : 1) * u / v * 100, `${F(m((d ? 2 : 1) * u), m(v))} × 100`); },
  b: K([['random error', 'results scatter above and below the true value'], ['systematic error', 'every result is too high or too low by a similar amount'], ['precise', 'repeated results are close to each other'], ['accurate', 'close to the true value'], ['reproducible', 'another person obtains the same result'], ['anomalous', 'does not fit the pattern of the other results'], ['independent variable', 'the variable that is changed on purpose'], ['dependent variable', 'the variable that is measured']], 'Which term means #?', 'What does “#” mean?', '실험 용어예요.'),
  y() { const V = R(40, 90), t = R(20, 60), t2 = t + R(10, 30), V2 = V + R(5, 30); return Y(`On a straight-line graph of gas volume (cm³) against time (s), two points are (${t}, ${V}) and (${t2}, ${V2}).`, '그래프에서 빠르기를 읽어요.', ['Find the change in volume.', '부피의 변화예요.', V2 - V, `${V2} − ${V}`], ['Find the change in time.', '시간의 변화예요.', t2 - t, `${t2} − ${t}`], ['Find the gradient (the rate).', '기울기예요.', (V2 - V) / (t2 - t), F(V2 - V, t2 - t)]); } });
G('c7', { a() { const a = -R(10, 40) * 10, b = -R(10, 40) * 10; return A(`A → B has ΔH = ${m(a)} kJ mol⁻¹ and C → B has ΔH = ${m(b)} kJ mol⁻¹. Find ΔH for A → C.`, '헤스의 법칙이에요.', a - b, `${m(a)} − (${m(b)})`); },
  y() { const g = pick([50, 100, 150, 200]), dT = R(8, 30), n = pick([.01, .02, .025, .05]), q = g * 4.18 * dT / 1000; return Y(`Burning ${n} mol of a fuel heats ${g} g of water by ${dT} °C. (c = 4.18 J g⁻¹ °C⁻¹)`, '연소 엔탈피를 재요.', ['Find the heat gained by the water in kJ.', '물이 얻은 열이에요.', q, `${g} × 4.18 × ${dT} ÷ 1000`], ['Find ΔH in kJ mol⁻¹ to the nearest whole number. Include the sign.', '부호까지 쓰세요.', -q / n, `−${m(q, 2)} ÷ ${n}`, Math.max(1, q / n * .006)]); } });
G('c8', { a() { const k = R(2, 40) / 100, a = R(1, 5) / 10, b = R(1, 5) / 10; return A(`rate = k[A][B]² with k = ${k}. Find the rate in units of 10⁻³ mol dm⁻³ s⁻¹ when [A] = ${a} and [B] = ${b}.`, '속도식에 넣으세요.', k * a * b * b * 1000, `${k} × ${a} × ${b}² × 1000 = ${+(k * a * b * b * 1000).toFixed(2)}`, 1e-8); },
  b: K([['higher temperature', 'more particles have energy above Ea'], ['a catalyst', 'an alternative route with a lower activation energy'], ['higher concentration', 'more particles in the same volume, so more frequent collisions'], ['larger surface area', 'more particles are exposed to collisions'], ['a stronger covalent bond in the reactant', 'the activation energy is higher, so the rate is lower']], 'What causes this? “#”', 'How does # affect a reaction?', '속도가 변하는 까닭이에요.') });
G('c9', { a: K([['shifts to the side with fewer gas moles', 'the pressure is increased'], ['shifts to the side with more gas moles', 'the pressure is decreased'], ['shifts in the endothermic direction', 'the temperature is increased'], ['shifts in the exothermic direction', 'the temperature is decreased'], ['shifts to the right', 'more reactant is added'], ['does not shift', 'a catalyst is added']], 'What happens to a gas equilibrium when #?', 'Which change has this effect: the equilibrium #?', '르샤틀리에의 원리예요.'),
  y() { const a = R(2, 6) / 2, x = R(1, a * 2 - 1) / 2; return Y(`${m(a)} mol of A and ${m(a)} mol of B are mixed in 1 dm³: A + B ⇌ C + D. At equilibrium there is ${m(x)} mol of C.`, 'ICE 표를 채워요.', ['Find the moles of A at equilibrium.', '평형에서 A의 몰이에요.', a - x, `${m(a)} − ${m(x)}`], ['Find the moles of D at equilibrium.', '평형에서 D의 몰이에요.', x, 'C와 같이 생겨요'], ['Find Kc.', 'Kc예요.', (x / (a - x)) ** 2, F(`${m(x)}²`, `${m(a - x)}²`)]); },
  b() { const k = R(2, 9) * pick([1, 10]), t = R(0, 1); return A(t ? `Kc for A ⇌ B is ${k}. Find Kc for B ⇌ A to 3 decimal places.` : `Kc for A ⇌ B is ${k}. Find Kc for 2A ⇌ 2B.`, '식을 바꾸면 Kc도 바뀌어요.', t ? 1 / k : k * k, t ? F(1, k) : `${k}²`, t ? .0006 : .011); } });
G('c10', { a() { const c = pick([.05, .1, .2, .5]), K0 = pick([[1.7, 5], [6.3, 5], [1.3, 5], [4.9, 10]]), K1 = K0[0] * 10 ** -K0[1]; return A(`Find the pH of ${c} mol dm⁻³ of a weak acid with Ka = ${K0[0]} × 10${U('−' + K0[1])} mol dm⁻³.`, '약산의 pH예요.', -Math.log10(Math.sqrt(K1 * c)), '[H⁺] = √(Ka × c)'); },
  y() { const va = R(20, 40), vb = R(5, va - 5), c = .1, h = c * (va - vb) / (va + vb); return Y(`${va} cm³ of 0.100 mol dm⁻³ HCl is mixed with ${vb} cm³ of 0.100 mol dm⁻³ NaOH.`, '섞은 뒤 남은 것을 봐요.', ['Find the millimoles of H⁺ left over.', '남은 H⁺의 밀리몰이에요.', (va - vb) * c, `(${va} − ${vb}) × 0.1`], ['Find the total volume in cm³.', '합친 부피예요.', va + vb, `${va} + ${vb}`], ['Find the pH.', 'pH예요.', -Math.log10(h), `[H⁺] = ${m((va - vb) * c, 2)} ÷ ${va + vb}`]); },
  b: K([['strong acid', 'fully dissociates in water'], ['weak acid', 'partially dissociates in water'], ['conjugate base', 'what remains after an acid loses a proton'], ['buffer', 'resists changes in pH when small amounts of acid or base are added'], ['equivalence point', 'acid and base have reacted in exact proportions'], ['end point', 'the indicator changes colour'], ['pKa', '−log Ka']], 'Which term means #?', 'What is meant by “#”?', '산과 염기의 용어예요.') });
G('c16', { a: K([['oxygen', 'electrolysis of dilute sulfuric acid, at the anode'], ['hydrogen', 'electrolysis of concentrated NaCl solution, at the cathode'], ['chlorine', 'electrolysis of concentrated NaCl solution, at the anode'], ['copper', 'electrolysis of CuSO₄ solution, at the cathode'], ['sodium', 'electrolysis of molten NaCl, at the cathode'], ['lead', 'electrolysis of molten PbBr₂, at the cathode'], ['bromine', 'electrolysis of molten PbBr₂, at the anode']], 'What is produced: #?', 'Which process produces #?', '전기분해의 생성물이에요.'),
  y() { const I = R(2, 20) / 4, t = R(2, 12) * 5, Q = I * t * 60, x = pick([['Cu', 2, 63.5], ['Ag', 1, 107.9], ['Al', 3, 27]]), n = Q / 96500; return Y(`A current of ${m(I)} A flows for ${t} minutes and deposits ${x[0]} from ${x[0]}${U((x[1] === 1 ? '' : x[1]) + '+')}. (F = 96 500, Aᵣ = ${x[2]})`, '전하에서 질량까지예요.', ['Find the charge in coulombs.', '전하량이에요.', Q, `${m(I)} × ${t * 60}`], ['Find the moles of electrons, to 4 decimal places.', '전자의 몰이에요.', n, `${m(Q)} ÷ 96 500`, .00011], ['Find the mass deposited in grams.', '붙은 질량이에요.', n / x[1] * x[2], `÷ ${x[1]} × ${x[2]}`, .012]); } });
G('c11', { a() { const n = R(2, 12), t = R(0, 2); return [A(`How many hydrogen atoms are in the alkane with ${n} carbon atoms?`, '알케인의 수소예요.', 2 * n + 2, `2 × ${n} + 2`), A(`How many hydrogen atoms are in the alkene with ${n} carbon atoms and one C=C bond?`, '알켄의 수소예요.', 2 * n, `2 × ${n}`), A(`Find the Mᵣ of the alkane with ${n} carbon atoms. (C = 12, H = 1)`, '알케인의 분자량이에요.', 14 * n + 2, `12 × ${n} + ${2 * n + 2}`)][t]; },
  b: K([['–OH', 'alcohol'], ['–CHO', 'aldehyde'], ['C=O between two carbons', 'ketone'], ['–COOH', 'carboxylic acid'], ['–COO–', 'ester'], ['C=C', 'alkene'], ['–NH₂', 'amine'], ['–C≡N', 'nitrile'], ['–Br', 'halogenoalkane']], 'Which functional group is found in a(n) #?', 'Name the homologous series with the group #.', '작용기와 이름이에요.'),
  c() { const n = R(8, 14), k = R(2, 4), a = R(5, n - k); return A(`C${sub(n)}H${sub(2 * n + 2)} is cracked to give C${sub(a)}H${sub(2 * a + 2)} and one alkene. How many carbon atoms does the alkene have?`, '크래킹의 다른 생성물이에요.', n - a, `${n} − ${a}`); } });
function sub(n) { return `<sub>${n}</sub>`; }
G('c17', { a: K([['aqueous NaOH, warm', 'an alcohol (substitution)'], ['ethanolic NaOH, hot', 'an alkene (elimination)'], ['KCN in ethanol, heat', 'a nitrile, with one more carbon'], ['excess NH₃ in ethanol, heat under pressure', 'an amine']], 'Which reagent and conditions convert a halogenoalkane into #?', 'What does a halogenoalkane form with #?', '조건과 생성물이에요.'),
  b: K([['nucleophile', 'an electron pair donor'], ['electrophile', 'an electron pair acceptor'], ['free radical', 'a species with an unpaired electron'], ['carbocation', 'a positively charged carbon intermediate'], ['leaving group', 'the part that breaks away with the bonding electrons'], ['homolytic fission', 'each atom keeps one electron of the bond'], ['heterolytic fission', 'one atom takes both electrons of the bond']], 'Which term means #?', 'What is a(n) “#”?', '메커니즘의 용어예요.') });
G('c12', { a: K([['aldehyde', 'primary alcohol + acidified dichromate, distil'], ['carboxylic acid', 'primary alcohol + acidified dichromate, reflux'], ['ketone', 'secondary alcohol + acidified dichromate, reflux'], ['no reaction', 'tertiary alcohol + acidified dichromate'], ['alkene', 'alcohol + concentrated sulfuric acid, heat'], ['ester', 'alcohol + carboxylic acid, acid catalyst, heat']], 'What is the organic product? #', 'Which reaction gives this result: #?', '알코올의 반응이에요.'),
  b() { const A0 = [['methanol', 'methyl'], ['ethanol', 'ethyl'], ['propan-1-ol', 'propyl'], ['butan-1-ol', 'butyl']], B = [['methanoic acid', 'methanoate'], ['ethanoic acid', 'ethanoate'], ['propanoic acid', 'propanoate'], ['butanoic acid', 'butanoate']], a = pick(A0), b = pick(B), t = `${a[1]} ${b[1]}`, w = [...new Set([A0[(A0.indexOf(a) + 1) % 4][1] + ' ' + b[1], a[1] + ' ' + B[(B.indexOf(b) + 1) % 4][1], A0[(A0.indexOf(a) + 2) % 4][1] + ' ' + B[(B.indexOf(b) + 2) % 4][1]])]; return { q: `Name the ester made from ${a[0]} and ${b[0]}.`, ko: '에스터의 이름을 고르세요.', opts: mixd([{ t, r: true }].concat(w.map(t => ({ t, r: false })))), how: `알코올이 앞(${a[1]}), 산이 뒤(${b[1]})예요.` }; },
  c: K([['Tollens’ reagent', 'silver mirror with an aldehyde'], ['Fehling’s solution', 'brick-red precipitate with an aldehyde'], ['acidified dichromate(VI)', 'orange to green with a primary alcohol'], ['sodium carbonate', 'effervescence with a carboxylic acid'], ['bromine water', 'orange to colourless with an alkene'], ['silver nitrate after hydrolysis', 'precipitate with a halogenoalkane']], 'Which reagent gives this observation: #?', 'What is observed with #?', '구별하는 시험이에요.') });
G('c18', { a: K([['3200–3600 cm⁻¹, broad', 'O–H in an alcohol'], ['1680–1750 cm⁻¹, strong', 'C=O'], ['2500–3300 cm⁻¹, very broad', 'O–H in a carboxylic acid'], ['2850–3100 cm⁻¹', 'C–H'], ['1620–1680 cm⁻¹', 'C=C']], 'Where is the infrared absorption of #?', 'Which bond absorbs at #?', '적외선 흡수의 자리예요.'),
  b() { const n = R(0, 4); const T = ['singlet', 'doublet', 'triplet', 'quartet', 'quintet']; return { q: `A ¹H signal comes from hydrogens with ${n === 0 ? 'no hydrogens' : n + ' hydrogen' + (n > 1 ? 's' : '')} on the neighbouring carbon${n > 3 ? 's' : ''}. What is its splitting pattern?`, ko: 'n + 1 규칙이에요.', opts: mixd([{ t: T[n], r: true }].concat(mixd(T.filter((_, i) => i !== n)).slice(0, 3).map(t => ({ t, r: false })))), how: `${n} + 1 = ${n + 1}개로 갈라져요.` }; },
  c: K([['15', 'CH₃⁺'], ['29', 'C₂H₅⁺'], ['43', 'C₃H₇⁺'], ['31', 'CH₂OH⁺'], ['45', 'COOH⁺'], ['77', 'C₆H₅⁺']], 'What is the m/z value of the fragment #?', 'Which fragment gives a peak at m/z = #?', '질량 스펙트럼의 조각이에요.') });
G('c13', { a: K([['corrosive', 'wear gloves and eye protection'], ['flammable', 'keep away from naked flames and use a water bath'], ['toxic gas', 'use a fume cupboard'], ['harmful to the environment', 'collect in a waste container, not the sink'], ['hot apparatus', 'allow to cool or use tongs']], 'Which hazard needs this control: #?', 'What is the best control measure for this hazard: #?', '위험과 대책이에요.'),
  b: K([['introduction', 'the aim, background theory and hypothesis'], ['method', 'what was done, in enough detail to repeat it'], ['results', 'tables and graphs without explanation'], ['discussion', 'explanation, errors and comparison with literature values'], ['conclusion', 'a short answer to the aim'], ['references', 'full details of every source used']], 'In which section of a report does this belong: #?', 'What belongs in the # section?', '보고서의 칸이에요.'),
  c() { const v = R(30, 90), e = pick([-12, -8, -5, 4, 7, 10]), x = v + e; return A(`The literature value is ${v} kJ mol⁻¹ and the experimental value is ${x} kJ mol⁻¹. Find the percentage error (positive).`, '오차의 비율이에요.', Math.abs(e) / v * 100, `${F(Math.abs(e), v)} × 100`); } });

/* ---------- 생물 ---------- */
G('bi1', { a: K([['starch', 'iodine solution turns blue-black'], ['reducing sugar', 'Benedict’s solution turns brick-red on heating'], ['protein', 'biuret reagent turns purple'], ['lipid', 'a white emulsion forms with ethanol and water']], 'Which molecule is present if #?', 'What is the positive result for #?', '식품 검사예요.'),
  b: K([['α-glucose + α-glucose', 'maltose'], ['glucose + fructose', 'sucrose'], ['glucose + galactose', 'lactose'], ['glycerol + 3 fatty acids', 'triglyceride'], ['many β-glucose', 'cellulose'], ['many amino acids', 'polypeptide']], 'Which monomers form #?', 'What is formed from #?', '구슬과 목걸이예요.'),
  c: K([['primary structure', 'the sequence of amino acids'], ['secondary structure', 'α-helix or β-pleated sheet held by hydrogen bonds'], ['tertiary structure', 'the 3D folding of one polypeptide'], ['quaternary structure', 'more than one polypeptide chain together']], 'Which level of protein structure is #?', 'What is the # of a protein?', '단백질의 구조예요.') });
G('bi15', { a() { const a = R(12, 38), t = R(0, 1); return A(`A DNA molecule contains ${a}% adenine. Find the percentage of ${t ? 'cytosine' : 'thymine'}.`, '샤가프의 규칙이에요.', t ? 50 - a : a, t ? `(100 − ${2 * a}) ÷ 2` : 'A와 T는 같아요'); },
  b: K([['high specific heat capacity', 'temperature of water changes slowly'], ['high latent heat of vaporisation', 'sweating cools the body effectively'], ['cohesion', 'water forms unbroken columns in xylem'], ['good solvent', 'ions and glucose are transported in blood plasma'], ['ice is less dense than water', 'ponds freeze from the top and protect life below']], 'Which property of water explains this: #?', 'Why is this property useful to living things: #?', '물의 성질이에요.'),
  c: K([['deoxyribose', 'the sugar in DNA'], ['ribose', 'the sugar in RNA and ATP'], ['uracil', 'a base found in RNA but not in DNA'], ['thymine', 'a base that pairs with adenine in DNA'], ['guanine', 'pairs with cytosine by three hydrogen bonds']], 'Which component matches: #?', 'Which statement describes #?', '핵산의 부품이에요.') });
G('bi2', { a: K([['competitive inhibitor', 'binds to the active site; effect is reduced by more substrate'], ['non-competitive inhibitor', 'binds away from the active site and changes its shape'], ['coenzyme', 'an organic molecule that helps an enzyme, such as NAD'], ['end product inhibitor', 'the last product slows the first enzyme of a pathway'], ['denaturation', 'the tertiary structure is permanently changed']], 'Which term matches: #?', 'Which statement describes: #?', '효소의 용어예요.'),
  y() { const v = R(20, 60), t = pick([20, 30, 40]), v2 = v * 2; return Y(`An enzyme makes ${v} cm³ of gas in ${t} s at 20 °C. At 30 °C it makes ${v2} cm³ in ${t} s.`, '속도와 Q10이에요.', ['Find the rate at 20 °C in cm³ s⁻¹.', '20 °C의 속도예요.', v / t, `${v} ÷ ${t}`], ['Find the rate at 30 °C in cm³ s⁻¹.', '30 °C의 속도예요.', v2 / t, `${v2} ÷ ${t}`], ['Find Q₁₀.', '10도 오를 때 몇 배인가요?', 2, '두 속도를 나눠요']); },
  c() { const c0 = R(2, 9) * 10, d = pick([2, 4, 5, 10]), n = R(1, 2); return A(`An enzyme solution of ${c0} mg cm⁻³ is diluted 1 in ${d}${n > 1 ? ', twice in succession' : ''}. Find the new concentration in mg cm⁻³.`, '묽힌 농도예요.', c0 / d ** n, `${c0} ÷ ${d ** n}`); } });
G('bi3', { a: K([['70S ribosomes, circular DNA, no nucleus', 'prokaryotic cell'], ['80S ribosomes and a nucleus, but no cell wall', 'animal cell'], ['nucleic acid inside a protein coat, no cytoplasm', 'virus']].concat([['cellulose cell wall, chloroplasts, large vacuole', 'plant cell'], ['chitin cell wall, no chloroplasts', 'fungal cell']]), 'Which features describe a #?', 'What has #?', '세포의 종류예요.'),
  b() { const a = R(2, 90), t = R(0, 2); return [A(`Convert ${a} µm to nm.`, '단위를 바꾸세요.', a * 1000, '× 1000'), A(`Convert ${a * 100} nm to µm.`, '단위를 바꾸세요.', a / 10, '÷ 1000'), A(`Convert ${a / 10} mm to µm.`, '단위를 바꾸세요.', a * 100, '× 1000')][t]; } });
G('bi16', { a: K([['light microscope', 'can show living cells in colour, resolution about 200 nm'], ['transmission electron microscope', 'highest resolution, thin dead sections, 2D image'], ['scanning electron microscope', '3D image of a surface, dead specimen']].concat([['laser scanning confocal microscope', 'builds images of fluorescent layers in thick specimens']]), 'Which microscope matches: #?', 'Which statement describes the #?', '현미경의 특징이에요.') });
G('bi4', { a() { const s = -R(3, 12) * 100, p = R(1, 6) * 50; return A(`A plant cell has solute potential ${m(s)} kPa and pressure potential ${p} kPa. Find its water potential in kPa.`, '수분 퍼텐셜이에요.', s + p, `${m(s)} + ${p}`); },
  b: K([['simple diffusion', 'O₂ passes through the phospholipid bilayer'], ['facilitated diffusion', 'ions pass down their gradient through a channel protein'], ['osmosis', 'water moves to a lower water potential'], ['active transport', 'a carrier protein uses ATP to move ions up a gradient'], ['endocytosis', 'a membrane folds in to take up a large particle'], ['exocytosis', 'vesicles fuse with the membrane to release a protein'], ['co-transport', 'glucose enters with Na⁺ through one protein']], 'Which process is this: #?', 'Which example shows #?', '막을 지나는 방법이에요.'),
  y() { const a = R(20, 40) / 10, d = pick([-.6, -.4, .3, .5, .8]), b = +(a + d).toFixed(1); return Y(`A potato cylinder has mass ${m(a)} g before and ${m(b)} g after 1 hour in a sucrose solution.`, '감자의 질량 변화예요.', ['Find the change in mass in grams (include the sign).', '질량의 변화예요.', d, `${m(b)} − ${m(a)}`], ['Find the percentage change (include the sign).', '퍼센트 변화예요.', d / a * 100, `${F(m(d), m(a))} × 100`, .06]); } });
G('bi5', { a: K([['prophase', 'chromosomes condense and the nuclear envelope breaks down'], ['metaphase', 'chromosomes line up at the equator'], ['anaphase', 'chromatids are pulled to opposite poles'], ['telophase', 'nuclear envelopes re-form'], ['S phase', 'DNA is replicated'], ['cytokinesis', 'the cytoplasm divides']], 'In which stage does this happen: #?', 'What happens in #?', '세포 주기의 단계예요.'),
  b() { const g = R(2, 5), t = R(0, 1), n = 2 ** g; return A(t ? `¹⁵N-DNA replicates in ¹⁴N for ${g} generations. What percentage of the DNA molecules contain ¹⁵N?` : `One cell divides by mitosis ${g + 3} times. How many cells are there?`, '몇 번 나뉘었는지 세세요.', t ? 200 / n : 2 ** (g + 3), t ? `2 ÷ ${n} × 100` : `2${U(g + 3)}`); },
  y() { const n = 2 * R(3, 20); return Y(`A diploid cell has 2n = ${n}.`, '염색체와 염색분체를 세요.', ['How many chromatids are there at metaphase of mitosis?', '중기의 염색분체예요.', 2 * n, `${n} × 2`], ['How many chromosomes are in the cell at anaphase of mitosis?', '후기의 염색체예요.', 2 * n, '동원체가 갈라져요'], ['How many chromosomes are in each daughter cell?', '딸세포의 염색체예요.', n, '처음과 같아요']); } });
G('bi6', { a() { const B = 'ACGT', t = Array.from({ length: 3 }, () => B[R(0, 3)]).join(''), M = { A: 'U', T: 'A', G: 'C', C: 'G' }, r = [...t].map(x => M[x]).join(''), w = [...new Set([[...t].map(x => x === 'T' ? 'U' : x).join(''), [...r].reverse().join(''), r.replace(/U/g, 'T'), [...r].map(x => ({ A: 'C', C: 'A', G: 'U', U: 'G' })[x]).join(''), [...r].map(x => ({ A: 'G', G: 'A', C: 'U', U: 'C' })[x]).join('')])].filter(x => x !== r).slice(0, 3); return { q: `The template strand of DNA has the triplet ${t}. What is the mRNA codon?`, ko: '전사된 코돈을 고르세요.', opts: mixd([{ t: r, r: true }].concat(w.map(t => ({ t, r: false })))), how: `A–U, T–A, G–C, C–G로 짝지어 ${r}` }; },
  b: K([['mRNA', 'carries the code from the nucleus to the ribosome'], ['tRNA', 'brings a specific amino acid to the ribosome'], ['rRNA', 'forms part of the ribosome'], ['RNA polymerase', 'joins RNA nucleotides during transcription'], ['intron', 'a non-coding section removed by splicing'], ['exon', 'a coding section that is kept']], 'Which term matches: #?', 'What is the role of #?', '단백질 합성의 등장인물이에요.'),
  c() { const n = R(40, 300), t = R(0, 1); return A(t ? `A polypeptide has ${n} amino acids. Find the minimum number of nucleotides in the coding part of its mRNA, not counting the stop codon.` : `An mRNA has ${3 * n} coding bases, not counting the stop codon. How many amino acids does it code for?`, '세 글자에 하나예요.', t ? 3 * n : n, t ? `${n} × 3` : `${3 * n} ÷ 3`); } });
G('bi7', { a: K([['light-dependent reaction', 'thylakoid membranes: makes ATP, NADPH and O₂'], ['Calvin cycle', 'stroma: CO₂ is fixed by rubisco'], ['photolysis', 'water is split to give electrons, H⁺ and O₂'], ['photorespiration', 'rubisco combines with O₂ instead of CO₂'], ['cyclic photophosphorylation', 'only photosystem I: makes ATP but no NADPH']], 'Which process matches: #?', 'Which statement describes #?', '광합성의 과정이에요.'),
  b() { const t = R(5, 9), s = R(30, t * 10 - 5) / 10; return A(`On a chromatogram a pigment moves ${m(s)} cm and the solvent front moves ${t} cm. Find Rf.`, 'Rf 값이에요.', s / t, `${m(s)} ÷ ${t}`); },
  y() { const n = R(1, 6); return Y(`${6 * n} molecules of CO₂ enter the Calvin cycle.`, '캘빈 회로를 숫자로 따라가요.', ['How many molecules of GP are formed?', 'GP의 수예요.', 12 * n, 'CO₂ 하나에 둘이에요'], ['How many molecules of glucose can be formed?', '포도당의 수예요.', n, 'CO₂ 여섯에 하나예요'], ['How many turns of the cycle are needed?', '회로가 도는 수예요.', 6 * n, 'CO₂ 하나에 한 바퀴예요']); } });
G('bi8', { a: K([['glycolysis', 'cytoplasm: glucose is split into two pyruvate'], ['link reaction', 'matrix: pyruvate becomes acetyl CoA and CO₂'], ['Krebs cycle', 'matrix: acetyl CoA is oxidised, giving CO₂ and reduced coenzymes'], ['electron transport chain', 'cristae: electrons pass to oxygen and most ATP is made'], ['fermentation in yeast', 'pyruvate becomes ethanol and CO₂'], ['fermentation in muscle', 'pyruvate becomes lactate']], 'Which stage matches: #?', 'Where and what is #?', '호흡의 단계예요.'),
  b() { const n = R(2, 12), t = R(0, 2); return [A(`How many CO₂ molecules are released when ${n} glucose molecules are fully respired aerobically?`, 'CO₂의 수예요.', 6 * n, `6 × ${n}`), A(`What is the net gain of ATP in glycolysis from ${n} glucose molecules?`, '해당과정에서 남는 ATP예요.', 2 * n, `2 × ${n}`), A(`How many turns of the Krebs cycle do ${n} glucose molecules need?`, '크렙스 회로가 도는 수예요.', 2 * n, `2 × ${n}`)][t]; },
  y() { const d = R(10, 40), a = pick([.5, 1, 2]), t = pick([5, 10, 20]), g = pick([2, 4, 5]); return Y(`In a respirometer with a tube of cross-section ${a} mm², the droplet moves ${d} mm in ${t} minutes. The seeds have mass ${g} g.`, '호흡 속도를 재요.', ['Find the volume of O₂ used in mm³.', '쓴 산소의 부피예요.', a * d, `${a} × ${d}`], ['Find the rate in mm³ min⁻¹.', '1분마다의 양이에요.', a * d / t, `÷ ${t}`], ['Find the rate per gram, in mm³ min⁻¹ g⁻¹.', '1 g마다의 양이에요.', a * d / t / g, `÷ ${g}`]); } });
G('bi9', { a: K([['alveoli', 'many tiny sacs with thin walls and a rich blood supply'], ['fish gills', 'counter-current flow of water and blood'], ['insect tracheae', 'tubes carry air directly to the cells'], ['leaf mesophyll', 'air spaces and stomata allow gases to diffuse']], 'Which exchange surface has: #?', 'What is the main adaptation of #?', '기체 교환 기관이에요.'),
  b() { const l = R(1, 9), t = R(0, 1); return A(`A cube-shaped organism has sides of ${l} mm. Find its ${t ? 'surface area to volume ratio (as n : 1, give n)' : 'surface area in mm²'}.`, '커질수록 비율이 줄어요.', t ? 6 / l : 6 * l * l, t ? F(6 * l * l, l ** 3) : `6 × ${l}²`); },
  y() { const v = R(8, 14) / 20, r = R(12, 18), v2 = v * 3, r2 = r + R(8, 14); return Y(`At rest a person breathes ${m(v)} dm³ per breath, ${r} times a minute. During exercise this becomes ${m(v2)} dm³ and ${r2} times.`, '환기량이에요.', ['Find the ventilation rate at rest in dm³ min⁻¹.', '쉴 때의 환기량이에요.', v * r, `${m(v)} × ${r}`], ['Find it during exercise.', '운동할 때예요.', v2 * r2, `${m(v2)} × ${r2}`], ['How many times greater is it?', '몇 배인가요?', v2 * r2 / v / r, '나눠요']); } });
G('bi17', { a: K([['SAN', 'starts the wave of electrical activity'], ['AVN', 'delays the impulse so the atria empty first'], ['bundle of His and Purkyne tissue', 'carry the impulse to the base of the ventricles'], ['atrioventricular valve', 'stops blood flowing back into the atria'], ['semilunar valve', 'stops blood flowing back into the ventricles'], ['coronary artery', 'supplies the heart muscle with oxygen']], 'Which part of the heart matches: #?', 'What is the function of the #?', '심장의 부분이에요.'),
  b: K([['P wave', 'depolarisation of the atria'], ['QRS complex', 'depolarisation of the ventricles'], ['T wave', 'repolarisation of the ventricles'], ['R–R interval', 'the time for one complete heartbeat']], 'Which part of an ECG shows #?', 'What does the # show on an ECG?', '심전도예요.') });
G('bi18', { a: K([['xylem', 'dead, hollow, lignified tubes carrying water upwards'], ['phloem sieve tube', 'living cells with little cytoplasm carrying sugars'], ['companion cell', 'many mitochondria to load sucrose'], ['endodermis', 'its Casparian strip blocks the apoplast pathway'], ['root hair cell', 'a large surface area for uptake'], ['guard cell', 'opens and closes a stoma']], 'Which structure is described: #?', 'Which statement describes #?', '식물의 조직이에요.'),
  b: K([['higher temperature', 'faster: molecules have more kinetic energy'], ['higher humidity', 'slower: a smaller water potential gradient'], ['more wind', 'faster: moist air is removed from the leaf'], ['darkness', 'slower: the stomata close']], 'Which change makes transpiration #?', 'How does # affect transpiration?', '증산의 속도예요.'),
  y() { const d = R(20, 90), r = .5, t = pick([5, 10, 15]), v = Math.PI * r * r * d; return Y(`In a potometer (radius of tube 0.5 mm) the bubble moves ${d} mm in ${t} minutes. Use π = 3.142.`, '증산계로 재요.', ['Find the volume of water in mm³, to 1 decimal place.', '물의 부피예요.', v, `3.142 × 0.5² × ${d}`, .11], ['Find the rate in mm³ min⁻¹.', '1분마다의 양이에요.', v / t, `÷ ${t}`, .02]); } });
G('bi10', { a: K([['resting potential', 'about −70 mV, maintained by the sodium–potassium pump'], ['depolarisation', 'Na⁺ channels open and Na⁺ enters'], ['repolarisation', 'K⁺ channels open and K⁺ leaves'], ['refractory period', 'Na⁺ channels cannot open, so impulses are separate'], ['saltatory conduction', 'the impulse jumps between nodes of Ranvier']], 'Which term matches: #?', 'What happens during #?', '신경 신호예요.'),
  b: K([['auxin (IAA)', 'elongates cells on the shaded side of a shoot'], ['gibberellin', 'starts seed germination'], ['ethene', 'ripens fruit'], ['abscisic acid', 'closes stomata in dry conditions'], ['cytokinin', 'promotes cell division']], 'Which plant growth substance #?', 'What does # do?', '식물 호르몬이에요.'),
  c() { const d = R(5, 20) / 10, v = R(20, 100); return A(`A nerve impulse travels ${m(d)} m at ${v} m s⁻¹. Find the time in milliseconds.`, '걸린 시간이에요.', d / v * 1000, `${m(d)} ÷ ${v} × 1000`); } });
G('bi11', { a: K([['meiosis I', 'homologous chromosomes separate'], ['meiosis II', 'sister chromatids separate, giving four cells'], ['crossing over', 'non-sister chromatids exchange alleles'], ['independent assortment', 'homologous pairs line up randomly'], ['mitosis', 'two genetically identical diploid cells form']], 'Which process matches: #?', 'What happens in #?', '세포 분열이에요.'),
  b() { const n = R(2, 9); return A(`An organism has 2n = ${2 * n}. How many combinations of chromosomes are possible in its gametes, ignoring crossing over?`, '경우의 수예요.', 2 ** n, `2${U(n)}`); } });
G('bi19', { a: K([['anther', 'produces pollen'], ['stigma', 'receives pollen'], ['ovule', 'contains the egg cell and becomes a seed'], ['ovary', 'becomes the fruit'], ['endosperm', 'triploid food store'], ['pollen tube', 'carries the male nuclei to the embryo sac']], 'Which structure #?', 'What is the role of the #?', '꽃의 부분이에요.'),
b: K([['wind', 'feathery stigmas hanging outside the flower'], ['insects', 'sticky pollen, scent and bright petals with nectar'], ['birds', 'strong red tubular flowers with a lot of nectar'], ['water', 'pollen that floats on the surface']], 'Which pollinates a plant with #?', 'Which feature suits pollination by #?', '수분 방법이에요.') });
G('bi12', { a: K([['Bowman’s capsule', 'collects the filtrate'], ['glomerulus', 'filters the blood under high pressure'], ['proximal tubule', 'reabsorbs all the glucose and most of the water'], ['loop of Henle', 'makes the medulla salty'], ['collecting duct', 'reabsorbs water under the control of ADH']], 'Which part of the nephron #?', 'What does the # do?', '콩팥 단위의 부분이에요.'),
  b() { const p = R(2, 5) / 100, f = R(20, 80); return A(`Urea is ${p} g per 100 cm³ in the filtrate and ${m(p * f)} g per 100 cm³ in the urine. How many times more concentrated is it?`, '몇 배로 진해졌나요?', f, `${m(p * f)} ÷ ${p}`); } });
G('bi13', { a: K([['3 : 1', 'Aa × Aa'], ['1 : 1', 'Aa × aa'], ['all dominant', 'AA × aa'], ['9 : 3 : 3 : 1', 'AaBb × AaBb'], ['1 : 1 : 1 : 1', 'AaBb × aabb'], ['1 : 2 : 1', 'codominant: CᴿCᵂ × CᴿCᵂ']], 'Which phenotype ratio is expected from #?', 'Which cross gives the phenotype ratio “#”?', '교배와 비율이에요.'),
  y() { const q = pick([.1, .2, .3, .4, .5]), N0 = R(2, 9) * 100; return Y(`${m(q * q * 100)}% of a population of ${N0} show a recessive condition.`, '하디–바인베르크예요.', ['Find q.', 'q예요.', q, `√${m(q * q)}`], ['Find the frequency of carriers, 2pq.', '보인자의 빈도예요.', 2 * q * (1 - q), `2 × ${q} × ${m(1 - q)}`], ['Find the expected number of carriers, to the nearest whole number.', '보인자의 수예요.', 2 * q * (1 - q) * N0, `× ${N0}`, .6]); } });
G('bi20', { a: K([['allopatric speciation', 'a physical barrier separates two populations'], ['sympatric speciation', 'new species form in the same place'], ['genetic drift', 'allele frequencies change by chance in a small population'], ['gene flow', 'alleles move between populations by migration'], ['adaptive radiation', 'one ancestor gives many species in different niches']], 'Which term matches: #?', 'What is #?', '종 분화의 용어예요.') });
G('bi21', { a() { const x = Array.from({ length: 5 }, () => R(10, 30)); return A(`Find the mean of ${x.join(', ')}.`, '평균이에요.', x.reduce((a, b) => a + b) / 5, '더해서 5로 나눠요'); },
  b() { const c = pick([3.84, 5.99, 7.82]), d = { 3.84: 1, 5.99: 2, 7.82: 3 }[c], v = +(c + pick([-2.1, -1.2, -.4, .5, 1.3, 2.4])).toFixed(2), s = v > c, T = ['Reject the null hypothesis: the difference is significant', 'Do not reject the null hypothesis: the difference may be due to chance', 'The hypothesis is proved with certainty', 'The test cannot be used with these data']; return { q: `χ² = ${v} with ${d} degree${d > 1 ? 's' : ''} of freedom. The critical value at p = 0.05 is ${c}. What do you conclude?`, ko: '결론을 고르세요.', opts: mixd(T.map((t, i) => ({ t, r: i === (s ? 0 : 1) }))), how: `${v}이 ${c}보다 ${s ? '커서 버려요' : '작아서 버리지 않아요'}.` }; } });
G('bi14', { a: K([['restriction enzyme', 'cuts DNA at a specific base sequence'], ['DNA ligase', 'joins sugar–phosphate backbones'], ['reverse transcriptase', 'makes cDNA from mRNA'], ['Taq polymerase', 'heat-stable enzyme used in PCR'], ['plasmid', 'a vector that carries a gene into bacteria'], ['marker gene', 'shows which cells took up the plasmid']], 'Which tool of genetic engineering #?', 'What is the function of #?', '유전자 기술의 도구예요.'),
  b: K([['95 °C', 'strands separate'], ['55 °C', 'primers anneal'], ['72 °C', 'DNA polymerase adds nucleotides'], ['4 °C', 'the finished product is stored']], 'At which temperature in PCR: #?', 'What happens at # in PCR?', 'PCR의 온도예요.'),
  c() { const c = R(1, 4), l = R(0, 1); return A(`A ${l ? 'linear' : 'circular'} DNA molecule is cut at ${c} site${c > 1 ? 's' : ''}. How many fragments form?`, '조각의 수예요.', l ? c + 1 : c, l ? '곧은 것은 하나 더 많아요' : '원은 자른 수와 같아요'); } });
}

;
/* 예제를 Integrated 수준으로 늘린다. 형식은 deeptech.js의 DM */
DM('t1', `
E Express 0.363636… as a fraction. :: 순환소수를 분수로 :: 0.36 + 0.0036 + …, so a = 0.36, r = 0.01 ~ 두 자리씩 되풀이돼요. ;; S = {0.36//1 − 0.01} = {36//99} ~ |r| &lt; 1이라 수렴해요. ;; = {4//11} ~ 약분해요.
E Evaluate Σ (3r + 2) from r = 1 to 20. :: 시그마를 등차로 읽기 :: first term 5, last term 62, 20 terms ~ 처음과 끝을 넣어 봐요. ;; {20//2}(5 + 62) = 670 ~ (첫 항 + 끝 항) × 개수 ÷ 2예요.
`);
DM('t2', `
E Expand {1//(1 − 2x)²} up to the term in x². :: 음수 지수 :: (1 − 2x)⁻² = 1 + (−2)(−2x) + {(−2)(−3)//2}(−2x)² ~ n = −2, x 자리에 −2x예요. ;; = 1 + 4x + 12x² ~ 부호를 조심해요. ;; valid for |x| &lt; ½ ~ |2x| &lt; 1이에요.
E Find the term independent of x in (x² + {2//x})⁶. :: 상수항 찾기 :: general term: ⁶C_(r) x^(12 − 2r) × 2^(r) x^(−r) ~ 지수를 한데 모아요. ;; 12 − 3r = 0, r = 4 ~ x가 사라지는 r이에요. ;; 15 × 16 = 240 ~ ⁶C₄ × 2⁴이에요.
`);
DM('t3', `
E Solve sin 2θ = 0.5 for 0 ≤ θ ≤ π. :: 라디안으로 답하기 :: 0 ≤ 2θ ≤ 2π ~ 구간부터 바꿔요. ;; 2θ = {π//6}, {5π//6} ~ 사인이 ½인 두 각이에요. ;; θ = {π//12}, {5π//12} ~ 2로 나눠요.
E Use small angle approximations to estimate {1 − cos 2θ//θ sin θ} for small θ. :: 작은 각 근사 :: 1 − cos 2θ ≈ {(2θ)²//2} = 2θ² ~ cos x ≈ 1 − x²/2예요. ;; θ sin θ ≈ θ² ~ sin θ ≈ θ예요. ;; the value is approximately 2 ~ θ²이 지워져요.
`);
DM('t4', `
E Solve |2x − 1| = |x + 4|. :: 양쪽이 절댓값일 때 :: 2x − 1 = x + 4 gives x = 5 ~ 부호가 같은 경우예요. ;; 2x − 1 = −(x + 4) gives x = −1 ~ 부호가 다른 경우예요. ;; both work: 9 = 9 and 3 = 3 ~ 넣어서 확인해요.
E Find ∫ {5x + 1//(x − 1)(x + 2)} dx. :: 나눠서 적분하기 :: x = 1: A = 2; x = −2: B = 3 ~ 한쪽을 0으로 만들어요. ;; ∫ ({2//x − 1} + {3//x + 2}) dx ~ 쉬운 두 개가 됐어요. ;; 2 ln|x − 1| + 3 ln|x + 2| + c ~ 절댓값과 c를 잊지 마세요.
`);
DM('t5', `
E A car worth £24 000 is worth £15 000 after 3 years. Using V = Ae^(−kt), find k and when it is worth £8 000. :: 두 값으로 모델 만들기 :: A = 24 000; e^(−3k) = 0.625 ~ 처음 값이 A예요. ;; k = −{ln 0.625//3} = 0.157 ~ 로그를 씌워요. ;; t = {ln 3//0.157} = 7.0 years ~ 24 000 ÷ 8 000 = 3이에요.
E Two investments are worth 2000 × 1.05^(t) and 3000 × 1.02^(t) after t years. When are they equal? :: 두 모델이 만나는 때 :: ({1.05//1.02})^(t) = 1.5 ~ t가 있는 것을 한쪽으로 모아요. ;; t = {ln 1.5//ln(1.05 ÷ 1.02)} ~ 로그로 내려요. ;; = 14.0 years ~ 더 빨리 자라는 쪽이 따라잡아요.
`);
DM('t6', `
E Use Simpson’s rule with 4 strips to estimate ∫₀¹ e^(−x²) dx to 3 decimal places. :: 적분할 수 없는 함수 :: h = 0.25; y: 1, 0.9394, 0.7788, 0.5698, 0.3679 ~ 다섯 개예요. ;; {0.25//3}[1.3679 + 4(1.5092) + 2(0.7788)] ~ 양 끝, 홀수, 짝수예요. ;; = 0.747 ~ 진짜 값 0.7468과 거의 같아요.
E Explain why Simpson’s rule gives the exact value of ∫₀² x³ dx with 2 strips. :: 삼차까지 정확한 까닭 :: h = 1; y: 0, 1, 8; {1//3}(0 + 4 + 8) = 4 ~ 공식의 값이에요. ;; exact: [{x⁴//4}]₀² = 4 ~ 똑같아요. ;; the errors in the two halves cancel for a cubic ~ 포물선보다 하나 높은 차수까지 맞아요.
`);
DM('t7', `
E Prove that {sin 2θ//1 + cos 2θ} = tan θ. :: 배각으로 증명 :: LHS = {2 sin θ cos θ//2 cos²θ} ~ 1 + cos 2θ = 2cos²θ를 골라요. ;; = {sin θ//cos θ} = tan θ ~ 1이 지워지는 꼴을 고르는 것이 요령이에요.
E Solve cos 2θ = sin θ for 0° ≤ θ ≤ 360°. :: 배각이 든 방정식 :: 1 − 2 sin²θ = sin θ ~ 오른쪽에 맞춰 sin만 쓰는 꼴로요. ;; (2 sin θ − 1)(sin θ + 1) = 0 ~ 인수분해해요. ;; θ = 30°, 150°, 270° ~ 세 개예요.
`);
DM('t8', `
E A curve is x = t² + 1, y = 2t − 1. Find the equation of the tangent at t = 2. :: 매개변수의 접선 :: point (5, 3); {dy//dx} = {2//2t} = ½ ~ 점과 기울기예요. ;; y − 3 = ½(x − 5) ~ 직선에 넣어요. ;; x − 2y + 1 = 0 ~ 정리해요.
E A 5 m ladder leans on a wall. Its foot slides away at 0.4 m/s. How fast is the top falling when the foot is 3 m from the wall? :: 미끄러지는 사다리 :: x² + y² = 25, so 2x{dx//dt} + 2y{dy//dt} = 0 ~ t로 미분해요. ;; x = 3, y = 4: 3(0.4) + 4{dy//dt} = 0 ~ 그 순간의 값을 넣어요. ;; {dy//dt} = −0.3, so it falls at 0.3 m/s ~ 음수는 내려간다는 뜻이에요.
`);
DM('t9', `
E The region between y = 2x and y = x² is rotated about the y-axis. Find the volume. :: y축 둘레의 빈 회전체 :: they meet at (0, 0) and (2, 4) ~ y는 0부터 4까지예요. ;; π∫₀⁴ (y − {y²//4}) dy ~ x² = y와 x² = {y²//4}를 빼요. 이 구간에서는 y = x²이 바깥쪽이에요. ;; = π[{y²//2} − {y³//12}]₀⁴ = π(8 − {16//3}) = {8π//3} ~ y로 적분하니 끝 값도 y예요.
E A vase is modelled by rotating y = 2 + sin x, 0 ≤ x ≤ 2π, about the x-axis. Find its volume. :: 삼각함수의 제곱 :: V = π∫(4 + 4 sin x + sin²x) dx ~ 먼저 펼쳐요. ;; sin²x = ½(1 − cos 2x); the sine and cosine terms give 0 over a full period ~ 한 바퀴면 지워져요. ;; V = π(8π + π) = 9π² = 88.8 ~ 4와 ½만 남아요.
`);
DM('t10', `
E Solve {dy//dx} = {x//y}, given y = 3 when x = 0. :: 갈라서 적분 :: ∫y dy = ∫x dx, {y²//2} = {x²//2} + c ~ y를 왼쪽으로 옮겨요. ;; c = {9//2} ~ 조건을 넣어요. ;; y = √(x² + 9) ~ y = 3이 양수라 양의 루트예요.
E Water leaks from a tank so that {dh//dt} = −0.2√h. h = 4 m at t = 0. When is the tank empty? :: 끝나는 시간이 있는 모델 :: ∫h^(−½) dh = −0.2t + c, so 2√h = −0.2t + c ~ 지수를 하나 올려요. ;; c = 4 ~ 2 × √4예요. ;; h = 0 when t = 20 ~ 지수 감소와 달리 정말로 비어요.
`);
DM('t11', `
E A(1, 2, 3), B(4, 5, 6) and C(6, 7, k) are collinear. Find k. :: 한 직선 위의 점 :: AB = (3, 3, 3), BC = (2, 2, k − 6) ~ 두 벡터를 구해요. ;; BC = {2//3}AB ~ 첫 성분에서 배수를 읽어요. ;; k − 6 = 2, k = 8 ~ 셋째 성분도 같은 배수예요.
E Find the shortest distance from P(3, 1, 2) to the line r = t(1, 1, 1). :: 점에서 직선까지 :: Q(t, t, t); PQ = (t − 3, t − 1, t − 2) ~ 직선 위의 아무 점이에요. ;; PQ · (1, 1, 1) = 3t − 6 = 0, t = 2 ~ 가장 가까울 때 수직이에요. ;; |(−1, 1, 0)| = √2 = 1.41 ~ 길이를 구해요.
`);
DM('t12', `
E A train slows uniformly from 30 m/s to 12 m/s while travelling 420 m. Find the time and the deceleration. :: 가속도 없이 시간부터 :: s = ½(u + v)t: 420 = 21t, t = 20 s ~ a를 몰라도 되는 식을 골라요. ;; a = {12 − 30//20} = −0.9 m/s² ~ 그다음 가속도예요. ;; the deceleration is 0.9 m/s² ~ 감속은 양수로 써요.
E A lift of mass 600 kg accelerates upwards at 1.5 m/s². Find the tension in the cable (g = 9.8). :: 힘과 가속도 :: T − 600 × 9.8 = 600 × 1.5 ~ 위쪽을 양수로 놓아요. ;; T = 5880 + 900 ~ 무게와 가속하는 데 드는 힘이에요. ;; = 6780 N ~ 멈춰 있을 때보다 커요.
`);
DM('t13', `
E A particle has a = 4 − 2t, v = 5 and s = 0 at t = 0. Find when it stops and its displacement then. :: 두 번 적분하기 :: v = 4t − t² + 5 ~ 5는 처음 속도예요. ;; (5 − t)(t + 1) = 0, t = 5 ~ 음수는 버려요. ;; s = 2t² − {t³//3} + 5t = 50 − 41.7 + 25 = 33.3 m ~ t = 5를 넣어요.
E The force on a 2 kg particle is F = (6t, 4) N. It starts from rest. Find its speed at t = 2. :: 벡터로 움직임 :: a = {F//m} = (3t, 2) ~ 질량으로 나눠요. ;; v = (1.5t², 2t) = (6, 4) ~ 성분마다 적분해요. ;; |v| = √52 = 7.21 m/s ~ 속력은 크기예요.
`);
DM('t14', `
E Sketch y = |x² − 4| and state the number of solutions of |x² − 4| = k for k = 2, 4 and 6. :: 접어 올린 그래프 :: the part between −2 and 2 is reflected upwards, with a peak at (0, 4) ~ 음수인 곳을 접어요. ;; k = 2: 4 solutions; k = 4: 3 solutions ~ 가로선을 그어 세요. ;; k = 6: 2 solutions ~ 봉우리보다 위예요.
E y = x² is stretched by factor 3 parallel to the y-axis, then moved 2 left and 5 down. Write the equation. :: 순서대로 쓰기 :: y = 3x² ~ 먼저 늘려요. ;; y = 3(x + 2)² ~ 왼쪽은 x + 2예요. ;; y = 3(x + 2)² − 5 ~ 마지막에 내려요. 순서를 바꾸면 5도 3배가 돼요.
`);
DM('t15', `
E Data for y = ax^(n): (x, y) = (2, 12) and (8, 96). Find a and n. :: 두 점에서 바로 :: divide: {96//12} = ({8//2})^(n), so 8 = 4^(n) ~ 나누면 a가 사라져요. ;; n = {log 8//log 4} = 1.5 ~ 로그로 구해요. ;; a = {12//2^(1.5)} = 4.24 ~ 한 점에 넣어요.
E Choose variables that give a straight line for y = {a//x} + b, and say how to find a and b. :: 로그 말고 다른 치환 :: plot y against {1//x} ~ Y = aX + b 꼴이에요. ;; the gradient is a ~ X의 계수예요. ;; the vertical intercept is b ~ X = 0일 때예요.
`);
DM('t16', `
E Find the coordinates and nature of the stationary points of y = x⁴ − 8x² + 3. :: 사차함수 :: 4x³ − 16x = 4x(x − 2)(x + 2) = 0 ~ 셋이 나와요. ;; y″ = 12x² − 16: at 0 it is −16, at ±2 it is 32 ~ 부호로 정해요. ;; maximum (0, 3); minima (±2, −13) ~ y를 구해 짝지어요.
E Show that y = x³ + 3x has no stationary points and describe its shape. :: 정류점이 없을 때 :: {dy//dx} = 3x² + 3 ≥ 3 ~ 0이 될 수 없어요. ;; always increasing ~ 계속 올라가요. ;; y″ = 6x, so there is a point of inflection at (0, 0) ~ 굽은 방향이 바뀌어요.
`);
DM('t17', `
E A ball is thrown from a 20 m cliff at 12 m/s at 30° above the horizontal. Find how far from the base it lands (g = 9.8). :: 높은 곳에서 비스듬히 :: vertical: −20 = 6t − 4.9t² ~ 12 sin 30° = 6이에요. ;; 4.9t² − 6t − 20 = 0, t = 2.72 s ~ 양수만 써요. ;; x = 12 cos 30° × 2.72 = 28.3 m ~ 수평은 일정해요.
E Derive the equation of the path for speed u and angle θ. :: 자취의 식 :: x = ut cos θ, so t = {x//u cos θ} ~ t를 x로 써요. ;; y = ut sin θ − ½gt² ~ 세로의 식이에요. ;; y = x tan θ − {gx²//2u²cos²θ}, a parabola ~ t를 넣어 없앴어요.
`);
DM('x1', `
E Prove by induction that 2^(n) &gt; n² for n ≥ 5. :: 부등식 귀납법 :: n = 5: 32 &gt; 25 ~ 시작이 5예요. ;; assume 2^(k) &gt; k²; then 2^(k + 1) &gt; 2k² ~ 양쪽에 2를 곱해요. ;; 2k² − (k + 1)² = k² − 2k − 1 = (k − 1)² − 2 &gt; 0 for k ≥ 5 ~ 목표보다 큰지 확인해요. So it is true for all n ≥ 5.
E Prove that if n² is divisible by 3, then n is divisible by 3. :: 대우로 증명 :: suppose n is not divisible by 3: n = 3k + 1 or 3k + 2 ~ 두 경우뿐이에요. ;; n² = 3(3k² + 2k) + 1 or 3(3k² + 4k + 1) + 1 ~ 제곱해 봐요. ;; neither is divisible by 3, so the statement is true ~ 대우가 맞으면 원래도 맞아요.
`);
DM('x2', `
E Show that z = 2 is a root of z² − (3 + i)z + 2 + 2i = 0, and find the other root. :: 계수가 허수일 때 :: 4 − 2(3 + i) + 2 + 2i = 0 ~ 넣어서 확인해요. ;; the sum of the roots is 3 + i, so the other root is 1 + i ~ 합에서 빼요. ;; it is not the conjugate of 2, because the coefficients are not all real ~ 켤레 규칙은 계수가 실수일 때만이에요.
E z = {5//2 − i}. Find z in the form a + bi, |z| and arg z. :: 한 번에 세 가지 :: {5(2 + i)//5} = 2 + i ~ 켤레를 곱해요. ;; |z| = √5 ~ 5 ÷ √5와 같아요. ;; arg z = tan⁻¹(½) = 0.464 ~ 오른쪽 위라 그대로예요.
`);
DM('x18', `
E Shade the region |z − 2i| ≤ 2 and Im z ≥ 2, and find its area. :: 영역의 넓이 :: disc with centre 2i, radius 2 ~ 원점에 닿는 원이에요. ;; Im z ≥ 2 is above the horizontal diameter ~ 중심을 지나는 선이에요. ;; area = ½ × π × 2² = 2π ~ 반원이에요.
E Find the complex number z on |z| = 5 that is closest to 6 + 8i. :: 가장 가까운 점 :: |6 + 8i| = 10 ~ 방향을 알면 돼요. ;; the closest point is in the same direction ~ 원점과 이은 선 위예요. ;; z = ½(6 + 8i) = 3 + 4i ~ 거리는 5예요.
`);
DM('x3', `
E For M = <span class="mtx"><i>1</i><i>1</i><i>0</i><i>1</i></span>, find M², M³ and write down M^(n). :: 거듭제곱의 무늬 :: M² = <span class="mtx"><i>1</i><i>2</i><i>0</i><i>1</i></span> ~ 곱해 봐요. ;; M³ = <span class="mtx"><i>1</i><i>3</i><i>0</i><i>1</i></span> ~ 오른쪽 위만 하나씩 늘어요. ;; M^(n) = <span class="mtx"><i>1</i><i>n</i><i>0</i><i>1</i></span> (provable by induction) ~ 증명까지 물으면 귀납법이에요.
E 2 adult and 3 child tickets cost £31; 1 adult and 4 child tickets cost £28. Use a matrix to find the prices. :: 이야기를 행렬로 :: det <span class="mtx"><i>2</i><i>3</i><i>1</i><i>4</i></span> = 5 ~ 계수를 넣어요. ;; X = {1//5}<span class="mtx"><i>4</i><i>−3</i><i>−1</i><i>2</i></span>(31, 28) ~ 왼쪽에 곱해요. ;; adult £8, child £5 ~ (124 − 84) ÷ 5, (−31 + 56) ÷ 5예요.
`);
DM('x4', `
E Find the image of the line y = 2x under <span class="mtx"><i>1</i><i>1</i><i>0</i><i>1</i></span>. :: 직선 옮기기 :: a point (t, 2t) goes to (3t, 2t) ~ 직선 위의 점을 문자로 써요. ;; X = 3t, Y = 2t ~ t를 없애요. ;; Y = {2//3}X ~ 여전히 원점을 지나는 직선이에요.
E Show that reflecting in the x-axis and then in the y-axis is the same as a rotation of 180°. :: 두 반사는 하나의 회전 :: <span class="mtx"><i>−1</i><i>0</i><i>0</i><i>1</i></span><span class="mtx"><i>1</i><i>0</i><i>0</i><i>−1</i></span> ~ 나중 것이 왼쪽이에요. ;; = <span class="mtx"><i>−1</i><i>0</i><i>0</i><i>−1</i></span> ~ 곱해요. ;; cos θ = −1, sin θ = 0, so θ = 180° ~ 회전행렬과 견줘요.
`);
DM('x17', `
E Find k so that the matrix with rows (1, 2, 3), (0, k, 4) and (2, 1, 1) is singular. :: 행렬식이 0 :: 1(k − 4) − 2(0 − 8) + 3(0 − 2k) ~ 첫 행으로 펼쳐요. ;; = −5k + 12 ~ 모아요. ;; k = 2.4 ~ 0으로 놓아요.
E Write down the matrix of a rotation of 90° about the z-axis and find the image of (1, 2, 5). :: 3차원 회전 :: rows (0, −1, 0), (1, 0, 0), (0, 0, 1) ~ z는 그대로예요. ;; x′ = −2, y′ = 1, z′ = 5 ~ 행마다 곱해요. ;; (−2, 1, 5) ~ 높이가 안 변해요.
`);
DM('x5', `
E The roots of x³ + px² + qx − 24 = 0 are α, 2α and 3α, all real. Find p and q. :: 비가 주어진 근 :: 6α³ = 24, so α³ = 4 ~ 곱에서 시작해요. ;; p = −6α = −6∛4 = −9.52 ~ 합의 부호를 바꿔요. ;; q = 11α² = 27.7 ~ 2α² + 6α² + 3α²이에요.
E α, β, γ are the roots of x³ − 2x + 5 = 0. Find α³ + β³ + γ³. :: 방정식을 써서 세제곱 :: α³ = 2α − 5 for each root ~ 근은 식을 만족해요. ;; sum = 2(α + β + γ) − 15 ~ 셋을 더해요. ;; = 0 − 15 = −15 ~ x²항이 없어 합이 0이에요.
`);
DM('x6', `
E Find the sum to n terms of {1//(2r − 1)(2r + 1)}. :: 망원 급수 :: = ½({1//2r − 1} − {1//2r + 1}) ~ ½을 잊지 마세요. ;; ½(1 − {1//3} + {1//3} − … − {1//2n + 1}) ~ 가운데가 지워져요. ;; = {n//2n + 1} ~ ½(1 − 1/(2n + 1))을 정리해요.
E Use a series to estimate ∫₀^(0.5) sin(x²) dx to 4 decimal places. :: 적분 못 하는 함수를 급수로 :: sin(x²) = x² − {x⁶//6} + … ~ x 자리에 x²을 넣어요. ;; [{x³//3} − {x⁷//42}] ~ 항마다 적분해요. ;; 0.04167 − 0.00019 = 0.0415 ~ 뒤의 항은 아주 작아요.
`);
DM('x7', `
E Solve 3 cosh x − sinh x = 3 exactly. :: 정의로 풀기 :: {3(eˣ + e⁻ˣ)//2} − {eˣ − e⁻ˣ//2} = 3 ~ eˣ로 바꿔요. ;; e^(2x) − 3eˣ + 2 = 0 ~ 정리하고 eˣ를 곱해요. ;; eˣ = 1 or 2: x = 0 or ln 2 ~ 둘 다 맞아요.
E Differentiate y = arsinh({x//3}) and hence find ∫₀⁴ {1//√(x² + 9)} dx. :: 미분에서 적분으로 :: {dy//dx} = {1//√(x² + 9)} ~ 연쇄법칙의 ⅓이 안으로 들어가요. ;; [arsinh({x//3})]₀⁴ = arsinh({4//3}) ~ 되감아요. ;; = ln({4//3} + {5//3}) = ln 3 ~ 깨끗한 값이에요.
`);
DM('x8', `
E Convert r = {6//2 cos θ + 3 sin θ} to Cartesian form. :: 극방정식의 정체 :: 2r cos θ + 3r sin θ = 6 ~ 분모를 곱해요. ;; 2x + 3y = 6 ~ x = r cos θ, y = r sin θ예요. ;; a straight line ~ 정체는 직선이에요.
E Find the points of intersection of r = 2 and r = 4 cos θ, and the area inside both. :: 두 원의 겹침 :: cos θ = ½, θ = ±{π//3}: (2, ±{π//3}) ~ 만나는 각이에요. ;; 2[½∫₀^(π/3) 4 dθ + ½∫_(π/3)^(π/2) 16cos²θ dθ] ~ 어느 곡선이 안쪽인지 구간마다 달라요. ;; = {8π//3} − 2√3 = 4.91 ~ 원의 넓이보다 작아요.
`);
DM('x9', `
E Find ∫₀³ √(9 − x²) dx using x = 3 sin θ, and check with geometry. :: 치환과 그림 :: dx = 3 cos θ dθ; limits 0 to {π//2} ~ 구간도 바꿔요. ;; ∫9cos²θ dθ = {9//2} × {π//2} = {9π//4} ~ cos²을 배각으로 바꿔요. ;; a quarter of a circle of radius 3: {1//4}π(9) ~ 그림과 똑같아요.
E Find the length of y = {2//3}x^(3/2) from x = 0 to x = 3. :: 곡선의 길이 :: {dy//dx} = √x, so 1 + (y′)² = 1 + x ~ 제곱하면 간단해져요. ;; ∫₀³ √(1 + x) dx = [{2//3}(1 + x)^(3/2)]₀³ ~ 되감아요. ;; {2//3}(8 − 1) = {14//3} ~ 4^(3/2) = 8이에요.
`);
DM('x10', `
E Solve sin θ + 2 cos θ = 1 for −180° &lt; θ ≤ 180° using t = tan({θ//2}). :: 방정식에 쓰기 :: 2t + 2(1 − t²) = 1 + t² ~ 분모를 곱해요. ;; 3t² − 2t − 1 = 0, t = 1 or −{1//3} ~ (3t + 1)(t − 1)이에요. ;; θ = 90° or −36.9° ~ 두 배 해서 되돌려요.
E Show that ∫ {1//sin θ} dθ = ln|tan({θ//2})| + c. :: cosec의 적분 :: ∫ {1 + t²//2t} × {2//1 + t²} dt ~ 모두 t로 바꿔요. ;; = ∫ {1//t} dt ~ 깨끗하게 지워져요. ;; = ln|t| + c = ln|tan({θ//2})| + c ~ 되돌려요.
`);
DM('x11', `
E Determine whether ∫₀¹ {1//x^(1/3)} dx converges and find its value. :: 0에서 문제가 되는 적분 :: ∫_(a)^(1) x^(−1/3) dx = [{3//2}x^(2/3)]_(a)^(1) ~ 아래끝을 a로요. ;; = {3//2} − {3//2}a^(2/3) ~ a → 0이면 뒤가 사라져요. ;; converges to {3//2} ~ 답이에요.
E Find lim (x → ∞) of {3x² + x//2x² − 5}. :: 무한대에서의 극한 :: divide by x²: {3 + 1/x//2 − 5/x²} ~ 가장 높은 차수로 나눠요. ;; the terms with 1/x tend to 0 ~ 작아져요. ;; {3//2} ~ 앞 계수의 비예요.
`);
DM('x12', `
E Solve {dy//dx} + y = e^(2x), given y = 2 when x = 0. :: 적분인자 한 번 더 :: I = eˣ: {d//dx}(yeˣ) = e^(3x) ~ 왼쪽이 곱의 미분이에요. ;; yeˣ = {1//3}e^(3x) + c, c = {5//3} ~ 조건을 넣어요. ;; y = {1//3}e^(2x) + {5//3}e⁻ˣ ~ eˣ로 나눠요.
E Find a particular integral of {d²y//dx²} + y = 6 sin 2x. :: 사인이 오른쪽일 때 :: try a sin 2x + b cos 2x ~ 둘 다 놓아요. ;; −4a + a = 6, −4b + b = 0 ~ 계수를 견줘요. ;; a = −2, b = 0: y = −2 sin 2x ~ 여함수와 겹치지 않아 그대로예요.
`);
DM('x19', `
E In SHM the speed is 6 m/s at x = 4 m and 8 m/s at x = 3 m. Find ω and the amplitude. :: 두 자리에서 거꾸로 :: 36 = ω²(a² − 16), 64 = ω²(a² − 9) ~ v² = ω²(a² − x²)이에요. ;; subtract: 28 = 7ω², ω = 2 ~ a가 사라져요. ;; a² = 9 + 16 = 25, a = 5 m ~ 되돌려 넣어요.
E Solve {dx//dt} = y, {dy//dt} = −4x with x = 1, y = 0 at t = 0. :: 연립식이 단진동일 때 :: x″ = y′ = −4x ~ 바로 단진동이에요. ;; x = cos 2t ~ 끝에서 시작했어요. ;; y = x′ = −2 sin 2t ~ 상수를 새로 두지 않아요.
`);
DM('x13', `
E Express cos⁴θ in terms of multiple angles. :: 거듭제곱을 배각으로 :: (z + {1//z})⁴ = 16cos⁴θ ~ z + 1/z = 2cos θ예요. ;; = 2cos 4θ + 8cos 2θ + 6 ~ 짝지어 모아요. ;; cos⁴θ = {1//8}(cos 4θ + 4cos 2θ + 3) ~ θ = 0을 넣으면 1이라 맞아요.
E Solve z⁴ = −16 and describe the roots on an Argand diagram. :: 네제곱근 :: −16 = 16e^(iπ), modulus of z is 2 ~ 크기부터요. ;; arguments {π//4}, {3π//4}, −{π//4}, −{3π//4} ~ (π + 2πk) ÷ 4예요. ;; the vertices of a square on the circle |z| = 2 ~ 90°씩 떨어져요.
`);
DM('x14', `
E Find the equation of the normal to y² = 8x at (2, 4), and where it meets the curve again. :: 법선이 다시 만나는 곳 :: 2yy′ = 8, y′ = 1 at (2, 4); normal: y = 6 − x ~ 접선의 기울기를 뒤집어요. ;; y² = 8(6 − y), y² + 8y − 48 = 0 ~ x를 없애요. ;; y = 4 or −12: (18, −12) ~ 4는 원래 점이에요.
E A point P moves so that its distance from (0, 2) equals its distance from y = −2. Find the locus. :: 정의에서 포물선으로 :: x² + (y − 2)² = (y + 2)² ~ 두 거리를 제곱해요. ;; x² = 8y ~ 펼치면 y²이 지워져요. ;; a parabola with focus (0, 2) ~ 정의 그대로예요.
`);
DM('x15', `
E Find the equation of the plane through (1, 0, 0), (0, 2, 0) and (0, 0, 3). :: 세 점의 평면 :: AB = (−1, 2, 0), AC = (−1, 0, 3) ~ 평면 안의 두 벡터예요. ;; AB × AC = (6, 3, 2) ~ 법선이에요. ;; 6x + 3y + 2z = 6 ~ 세 점을 넣어 모두 확인할 수 있어요.
E Show that (1, 1, 0), (0, 1, 1) and (1, 2, 1) are coplanar vectors. :: 한 평면 위의 벡터 :: (0, 1, 1) × (1, 2, 1) = (−1, 1, −1) ~ 둘의 외적이에요. ;; (1, 1, 0) · (−1, 1, −1) = 0 ~ 삼중곱이 0이에요. ;; the third is the sum of the first two ~ 더하면 바로 보여요.
`);
DM('x20', `
E Find the angle between the planes x + y + z = 1 and x − y + z = 3. :: 두 평면의 각 :: normals (1, 1, 1) and (1, −1, 1): dot product 1 ~ 법선끼리 견줘요. ;; cos θ = {1//√3 × √3} = {1//3} ~ 크기로 나눠요. ;; θ = 70.5° ~ 예각이에요.
E The line r = (1, 2, 0) + t(2, −1, k) is parallel to the plane x + 2y + 3z = 4. Find k, and the distance between them. :: 나란한 직선과 평면 :: (2, −1, k) · (1, 2, 3) = 3k = 0, k = 0 ~ 법선과 수직이에요. ;; distance from (1, 2, 0): {|1 + 4 − 4|//√14} ~ 직선의 아무 점이나 돼요. ;; = 0.267 ~ 0이 아니니 평면 밖에 있어요.
`);
DM('x16', `
E A population satisfies {dP//dt} = 0.2P(1 − {P//1000}). State the limiting population, and P when growth is fastest. :: 풀지 않고 읽기 :: {dP//dt} = 0 when P = 1000 ~ 오래 지나면 멈추는 곳이에요. ;; 0.2P(1 − P/1000) is a quadratic with roots 0 and 1000 ~ 아래로 굽은 포물선이에요. ;; fastest at P = 500 ~ 두 근의 가운데예요.
E A model h = 100 − 5t² gives the height of a dropped ball. Comment on the prediction for t = 6. :: 쓸 수 있는 범위 :: h = 100 − 180 = −80 ~ 넣어 봐요. ;; the ball reaches the ground when t = √20 = 4.47 s ~ 이때 끝나요. ;; the model is valid only for 0 ≤ t ≤ 4.47 ~ 범위로 답해요.
`);
DM('c1', `
E Explain why there is a general increase in first ionisation energy across Period 3. :: 전체 흐름 쓰기 :: the number of protons increases ~ 핵이 더 세게 당겨요. ;; the outer electrons are in the same shell, so shielding is similar ~ 가리는 것은 비슷해요. ;; the attraction is stronger, so more energy is needed ~ 결론까지 써요.
`);
DM('c2', `
E Explain why CO₂ is non-polar but SO₂ is polar. :: 모양이 정한다 :: both contain polar bonds ~ 결합은 둘 다 극성이에요. ;; CO₂ is linear, so the dipoles cancel ~ 반대로 당겨 비겨요. ;; SO₂ is bent (it has a lone pair), so they do not cancel ~ 굽어서 남아요.
`);
DM('c14', `
E A 2.0 dm³ flask of N₂ at 300 kPa is joined to an empty 4.0 dm³ flask at the same temperature. Find the final pressure. :: 이은 두 그릇 :: total volume = 6.0 dm³ ~ 기체가 모두에 퍼져요. ;; P₂ = {300 × 2.0//6.0} ~ PV가 일정해요. ;; = 100 kPa ~ 부피가 세 배라 3분의 1이에요.
`);
DM('c4', `
E 20.0 cm³ of Fe²⁺ solution needs 16.0 cm³ of 0.0200 mol dm⁻³ KMnO₄. MnO₄⁻ + 5Fe²⁺ + 8H⁺ → … Find [Fe²⁺]. :: 1 : 5의 적정 :: n(MnO₄⁻) = 0.0160 × 0.0200 = 3.20 × 10⁻⁴ ~ 아는 쪽부터요. ;; n(Fe²⁺) = 5 × 3.20 × 10⁻⁴ = 1.60 × 10⁻³ ~ 다섯 배예요. ;; {1.60 × 10⁻³//0.0200} = 0.0800 mol dm⁻³ ~ 부피로 나눠요.
`);
DM('c5', `
E Explain why the atomic radius decreases across Period 3 but increases down Group 1. :: 두 방향 비교 :: across: more protons, similar shielding, so the electrons are pulled closer ~ 껍질 수가 같아요. ;; down: an extra shell each time and more shielding ~ 층이 늘어요. ;; this outweighs the extra protons ~ 어느 쪽이 이기는지 써요.
`);
DM('c15', `
E Predict and explain what is seen when chlorine water is added to potassium iodide solution, then hexane. :: 관찰을 순서대로 :: the solution turns brown as I₂ forms ~ 염소가 아이오딘을 밀어내요. ;; Cl₂ + 2I⁻ → 2Cl⁻ + I₂ ~ 이온 반응식이에요. ;; the hexane layer turns purple ~ 유기층에서는 보라색이에요.
`);
DM('c6', `
E Rates of 0.12, 0.13, 0.21 and 0.12 cm³ s⁻¹ are recorded. Process the results. :: 튀는 값 다루기 :: 0.21 is anomalous ~ 다른 셋과 멀어요. ;; it is identified and left out of the mean ~ 지우지 말고 표시해요. ;; mean = {0.12 + 0.13 + 0.12//3} = 0.12 cm³ s⁻¹ ~ 자릿수를 맞춰요.
`);
DM('c7', `
E 50.0 cm³ of 1.00 mol dm⁻³ HCl and 50.0 cm³ of 1.00 mol dm⁻³ NaOH warm from 20.0 to 26.5 °C. Find ΔH of neutralisation. :: 중화 엔탈피 :: q = 100 × 4.18 × 6.5 = 2717 J ~ 합친 부피가 질량이에요. ;; moles of water formed = 0.0500 ~ 1 : 1이에요. ;; ΔH = −{2.717//0.0500} = −54.3 kJ mol⁻¹ ~ 발열이라 음수예요.
`);
DM('c8', `
E The rate constant is 0.010 s⁻¹ at 300 K and 0.045 s⁻¹ at 320 K. Find Ea. (R = 8.31) :: 아레니우스 두 점 :: ln{0.045//0.010} = 1.504 ~ 두 식을 빼면 A가 사라져요. ;; = {Eₐ//8.31}({1//300} − {1//320}) = {Eₐ//8.31}(2.083 × 10⁻⁴) ~ 온도의 역수예요. ;; Eₐ = 60 000 J mol⁻¹ = 60 kJ mol⁻¹ ~ 단위를 바꿔요.
`);
DM('c9', `
E N₂O₄ ⇌ 2NO₂. At equilibrium the partial pressures are N₂O₄ 40 kPa and NO₂ 60 kPa. Find Kp with units. :: 압력으로 구하기 :: Kp = {p(NO₂)²//p(N₂O₄)} ~ 계수는 지수로 가요. ;; = {60²//40} ~ 넣어요. ;; = 90 kPa ~ kPa² ÷ kPa예요.
`);
DM('c10', `
E 25.0 cm³ of 0.100 mol dm⁻³ ethanoic acid (pKa 4.76) is mixed with 10.0 cm³ of 0.100 mol dm⁻³ NaOH. Find the pH. :: 섞어서 생긴 완충 용액 :: HA left = 1.50 × 10⁻³, A⁻ formed = 1.00 × 10⁻³ mol ~ 몰부터 빼요. ;; pH = 4.76 + log({1.00//1.50}) ~ 부피는 지워져요. ;; = 4.58 ~ 산이 더 많아 pKa보다 낮아요.
`);
DM('c16', `
E Write the half-equations and overall equation for the electrolysis of concentrated NaCl solution. :: 전기분해의 식 :: cathode: 2H₂O + 2e⁻ → H₂ + 2OH⁻ ~ 나트륨은 물속에서 안 나와요. ;; anode: 2Cl⁻ → Cl₂ + 2e⁻ ~ 진하면 염소가 나와요. ;; 2NaCl + 2H₂O → 2NaOH + H₂ + Cl₂ ~ 전자를 지우고 더해요.
`);
DM('c11', `
E Give the mechanism steps for CH₄ + Cl₂ in UV light. :: 자유 라디칼 치환 :: initiation: Cl₂ → 2Cl• ~ 빛이 결합을 끊어요. ;; propagation: Cl• + CH₄ → HCl + •CH₃; •CH₃ + Cl₂ → CH₃Cl + Cl• ~ 라디칼이 다시 나와요. ;; termination: •CH₃ + •CH₃ → C₂H₆ ~ 라디칼 둘이 만나면 끝나요.
`);
DM('c17', `
E Describe an experiment to compare the rates of hydrolysis of 1-chloro-, 1-bromo- and 1-iodobutane. :: 비교 실험 설계 :: add equal volumes to ethanol and aqueous silver nitrate at 50 °C ~ 공정하게 맞춰요. ;; time how long each precipitate takes to appear ~ 재는 것이에요. ;; the iodide is fastest because C–I is the weakest bond ~ 결과와 까닭이에요.
`);
DM('c12', `
E 6.0 g of propan-1-ol (Mr 60) gives 4.1 g of propanal (Mr 58). Find the percentage yield. :: 유기 합성의 수율 :: n = {6.0//60} = 0.10 mol ~ 1 : 1 반응이에요. ;; theoretical mass = 0.10 × 58 = 5.8 g ~ 다 바뀌었을 때예요. ;; {4.1//5.8} × 100 = 71% ~ 증류할 때 잃어요.
`);
DM('c18', `
E A compound C₃H₆O has only one ¹H NMR signal. Is it propanal or propanone? Explain. :: 신호 수로 가리기 :: propanone, CH₃COCH₃: all six H are equivalent, so one singlet ~ 양쪽이 똑같아요. ;; propanal, CH₃CH₂CHO: three signals ~ 환경이 셋이에요. ;; it is propanone ~ 수만 세도 정해져요.
`);
DM('c13', `
E Rewrite this method: “Heat it for a while then weigh it again.” :: 되풀이할 수 있는 방법 :: “The crucible was heated strongly for 5 minutes, ~ 무엇을, 얼마나인지 써요. ;; cooled in a desiccator and weighed (±0.01 g). ~ 도구와 정밀도예요. ;; This was repeated until the mass was constant.” ~ 언제 멈추는지까지예요.
`);
DM('bi1', `
E Explain why a saturated fat is solid at room temperature but an oil is liquid. :: 꼬리의 모양 :: saturated fatty acids have straight chains that pack closely ~ 이중결합이 없어요. ;; C=C bonds put bends in unsaturated chains ~ 꺾여서 빽빽하지 못해요. ;; weaker intermolecular forces give a lower melting point ~ 힘과 녹는점으로 이어요.
`);
DM('bi15', `
E Explain why DNA replication and transcription depend on hydrogen bonds between bases. :: 약해서 좋은 결합 :: hydrogen bonds are individually weak, so strands separate easily ~ 열 수 있어요. ;; many together make the molecule stable ~ 평소에는 튼튼해요. ;; specific pairing means the sequence is copied accurately ~ 짝이 정해져 있어요.
`);
DM('bi2', `
E A student measures catalase activity at pH 3, 5, 7, 9 and 11. State the variables and two controls. :: 변수 정하기 :: independent: pH; dependent: volume of O₂ in 30 s ~ 바꾸는 것과 재는 것이에요. ;; control: temperature, enzyme and substrate concentration ~ 똑같이 둘 것이에요. ;; use buffers, and a boiled enzyme as a control experiment ~ 효소 때문인지 확인해요.
`);
DM('bi3', `
E Compare the structure of a mitochondrion and a chloroplast. :: 같은 점과 다른 점 :: both have a double membrane, 70S ribosomes and circular DNA ~ 같은 점부터요. ;; mitochondria have folded cristae; chloroplasts have thylakoids stacked in grana ~ 안쪽 막이 달라요. ;; chloroplasts contain chlorophyll and starch grains ~ 짝을 맞춰 써요.
`);
DM('bi16', `
E Under × 400 a cell fills one quarter of a field of view 0.45 mm wide. Estimate its width in µm. :: 시야로 어림하기 :: 0.45 mm = 450 µm ~ 단위부터요. ;; {450//4} ~ 4분의 1이에요. ;; = 113 µm ~ 어림이라 약이라고 써요.
`);
DM('bi4', `
E Explain how the structure of the cell-surface membrane controls what enters the cell. :: 막의 구조로 설명 :: the phospholipid bilayer lets small, non-polar molecules through ~ 기름막이에요. ;; ions and polar molecules need specific channel or carrier proteins ~ 문이 따로 있어요. ;; the number and type of proteins decide what can pass ~ 세포마다 달라요.
`);
DM('bi5', `
E Explain how a drug that prevents spindle formation can be used to treat cancer. :: 분열을 막는 약 :: without a spindle, chromatids cannot separate ~ 중기에서 멈춰요. ;; mitosis stops, so the tumour cannot grow ~ 암은 빨리 나뉘어요. ;; other rapidly dividing cells are also affected, causing side effects ~ 한계까지 써요.
`);
DM('bi6', `
E Describe the differences between transcription and translation. :: 짝지어 비교하기 :: transcription: in the nucleus, DNA to mRNA, RNA polymerase ~ 곳, 결과, 효소예요. ;; translation: at ribosomes, mRNA to polypeptide, uses tRNA ~ 같은 순서로 써요. ;; both use complementary base pairing ~ 같은 점도 하나요.
`);
DM('bi7', `
E Explain why the rate of photosynthesis falls above 40 °C in a C3 plant. :: 두 가지 까닭 :: enzymes such as rubisco begin to denature ~ 활성 부위가 바뀌어요. ;; stomata close to reduce water loss, so less CO₂ enters ~ 둘째 까닭이에요. ;; photorespiration increases as rubisco binds O₂ ~ C3 식물만의 까닭이에요.
`);
DM('bi8', `
E Compare aerobic and anaerobic respiration in a muscle cell. :: 표처럼 비교하기 :: both start with glycolysis and give 2 ATP in the cytoplasm ~ 같은 점이에요. ;; aerobic: CO₂ and water, about 30–32 ATP in total ~ 끝까지 분해해요. ;; anaerobic: lactate, no further ATP, but NAD is regenerated ~ 빠르지만 적어요.
`);
DM('bi9', `
E Explain how carbon dioxide is carried in the blood as hydrogencarbonate ions. :: CO₂의 길 :: CO₂ enters red cells and forms carbonic acid (carbonic anhydrase) ~ 효소 이름이 점수예요. ;; it dissociates into H⁺ and HCO₃⁻; H⁺ binds to haemoglobin ~ 산소를 놓게 해요. ;; HCO₃⁻ leaves and Cl⁻ enters (the chloride shift) ~ 전하를 맞춰요.
`);
DM('bi17', `
E Explain how heart rate increases during exercise. :: 되먹임으로 설명 :: CO₂ rises and blood pH falls, detected by chemoreceptors ~ 자극과 감지예요. ;; impulses go to the medulla, then along sympathetic nerves to the SAN ~ 길을 순서대로 써요. ;; the SAN fires more often, so heart rate increases ~ 결과예요.
`);
DM('bi18', `
E Describe two pathways by which water crosses the root cortex. :: 두 길 비교 :: apoplast: through cell walls and spaces, no membrane crossed ~ 빠른 길이에요. ;; symplast: through cytoplasm and plasmodesmata ~ 세포 속의 길이에요. ;; the Casparian strip stops the apoplast pathway at the endodermis ~ 여기서 하나로 모여요.
`);
DM('bi10', `
E Explain why myelinated neurones conduct impulses faster than unmyelinated ones. :: 건너뛰는 까닭 :: myelin insulates the axon, so ions cannot cross there ~ 전기가 새지 않아요. ;; depolarisation occurs only at the nodes of Ranvier ~ 틈에서만 일어나요. ;; the impulse jumps from node to node (saltatory conduction) ~ 이름까지 써요.
`);
DM('bi11', `
E Explain the roles of FSH, oestrogen, LH and progesterone in the menstrual cycle. :: 네 호르몬 차례로 :: FSH stimulates a follicle, which releases oestrogen ~ 시작이에요. ;; high oestrogen causes a surge of LH, which triggers ovulation ~ 14일쯤이에요. ;; the corpus luteum releases progesterone, which maintains the lining and inhibits FSH and LH ~ 되먹임으로 맺어요.
`);
DM('bi19', `
E Suggest why some plants have mechanisms to prevent self-pollination. :: 까닭 쓰기 :: self-pollination reduces genetic variation ~ 대립유전자가 비슷해요. ;; harmful recessive alleles are more likely to be homozygous ~ 약한 자손이 나와요. ;; variation helps the population survive change ~ 긴 눈으로 봐요.
`);
DM('bi12', `
E Explain how the loop of Henle produces concentrated urine. :: 짠 골짜기의 원리 :: the ascending limb pumps Na⁺ and Cl⁻ out and is impermeable to water ~ 소금만 나가요. ;; the medulla has a low water potential ~ 짜져요. ;; water leaves the collecting duct by osmosis into the medulla ~ ADH가 있을 때 더 많이요.
`);
DM('bi13', `
E Haemophilia is sex-linked recessive. A carrier woman and an unaffected man have children. Give the probabilities. :: 반성 유전 교배표 :: X^(H)X^(h) × X^(H)Y ~ 부모의 유전자형이에요. ;; offspring: X^(H)X^(H), X^(H)X^(h), X^(H)Y, X^(h)Y ~ 넷이 같은 비율이에요. ;; 25% affected overall; 50% of sons and no daughters ~ 무엇의 비율인지 써요.
`);
DM('bi20', `
E Three species have 12, 5 and 3 individuals. Calculate the index of diversity D = 1 − Σ(n/N)². :: 다양성 지수 :: N = 20: (0.6)² + (0.25)² + (0.15)² ~ 비율을 제곱해요. ;; = 0.36 + 0.0625 + 0.0225 = 0.445 ~ 더해요. ;; D = 0.555 ~ 1에 가까울수록 다양해요.
`);
DM('bi21', `
E Correlation between light intensity and leaf area gives r = −0.72; the critical value at p = 0.05 is 0.63. Interpret. :: 상관계수 읽기 :: |−0.72| &gt; 0.63, so the correlation is significant ~ 크기로 견줘요. ;; as light increases, leaf area tends to decrease ~ 음수의 뜻이에요. ;; this does not prove that light causes the change ~ 상관은 원인이 아니에요.
`);
DM('bi14', `
E Describe how a DNA profile is produced from a small sample of blood. :: 유전자 지문의 순서 :: extract the DNA and amplify it by PCR ~ 적은 양을 늘려요. ;; cut with restriction enzymes and separate by gel electrophoresis ~ 길이로 나눠요. ;; stain or add a probe, and compare the bands ~ 무늬를 견줘요.
`);
/* 이미 있는 그래프 가운데 같은 생각을 보여 주는 것을 더 잇는다 */
for (const [id, ...g] of [['t3', 'ucircle'], ['t4', 'asym'], ['t7', 'wmove'], ['t8', 'tan'], ['t9', 'area'], ['t13', 'gvt'], ['t14', 'wmove'], ['t15', 'explog'], ['t16', 'cubic'], ['t17', 'quad'],
  ['x5', 'cubic'], ['x6', 'gconv'], ['x9', 'area'], ['x10', 'ucircle'], ['x12', 'gfield'], ['x13', 'gargand'], ['x14', 'circle'], ['x15', 'gvec', 'hdot'], ['x16', 'hlogis'], ['x17', 'gmat'], ['x18', 'gargand'], ['x20', 'gcross'],
  ['c4', 'gtit'], ['c5', 'gion'], ['c15', 'gradius'], ['c13', 'gaim'], ['bi19', 'gdna'].slice(0, 1), ['bi3', 'hscale'], ['bi11', 'hmito'], ['bi1', 'hmemb']]) { const u = UNITS.find(x => x.id === id), has = [u.graph, ...(u.gx || [])]; for (const k of g) if (GRAPHS[k] && !has.includes(k)) u.gx = (u.gx || []).concat(k); }

;
/* 숫자가 그대로이던 시험형 문제를 열 때마다 바뀌게 하고, 시험형 문제가 없던 단원을 채운다.
   V: 원래 문제의 부분, 배점, 채점 줄은 그대로 두고 글자만 갈아 끼운다. null이면 그대로 */
{
const F = (a, b) => `<span class="fr"><i>${a}</i><i>${b}</i></span>`, P = (u, q, ko, c, g) => ({ u, q, ko, c, g }), H = (s, t, q, ko, ...p) => ({ s, t, q, ko, p }), U = x => `<sup>${x}</sup>`;
const n = (x, d = 2) => { const v = +(+x).toFixed(d); return String(v === 0 ? 0 : v).replace('-', '−'); }, fx = (x, d = 2) => (+x).toFixed(d).replace('-', '−'), k = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' '), c1 = a => a === 1 ? '' : n(a), sg = (a, v = '') => (a < 0 ? ' − ' : ' + ') + (v && Math.abs(a) === 1 ? '' : n(Math.abs(a))) + v;
const deg = r => r * 180 / Math.PI, mx = (...v) => `<span class="mtx">${v.map(x => `<i>${n(x)}</i>`).join('')}</span>`;
const V = (id, f) => { const o = JSON.parse(JSON.stringify(HQ[id])), sh = o.p.map(p => p.c.length).join();
  HV[id] = r => { const h = JSON.parse(JSON.stringify(o)), x = f(r); if (x.q != null) h.q = x.q; if (x.ko != null) h.ko = x.ko; x.p.forEach((y, i) => { if (!y) return; const [q, ko, ...c] = y; if (q) h.p[i].q = q; if (ko) h.p[i].ko = ko; c.forEach((t, j) => { if (t != null) h.p[i].c[j][2] = t; }); }); return h; };
  if (HV[id](hvR(1)).p.map(p => p.c.length).join() !== sh) throw new Error('shape ' + id); HQ[id] = hqAt(id, 1); };
V('ht1', r => { const a = r.p([16, 24, 32, 40]), b = r.p([3, 2, 4]), C = 10 * 4 * b ** 3; return { p: [
  [`The 2nd term of a geometric series is ${a / 2} and the 5th term is ${n(a / 16)}. Find the common ratio and the first term.`, `둘째 항이 ${a / 2}, 다섯째 항이 ${n(a / 16)}인 등비급수예요.`, `ar = ${a / 2}, ar⁴ = ${n(a / 16)}`, null, `a = ${a}`],
  [null, null, null, `S = ${F(a, '1 − 0.5')}`, String(2 * a)],
  [`Find the coefficient of x³ in the expansion of (2 + ${b}x)⁵.`, null, `<sup>5</sup>C<sub>3</sub> × 2² × (${b}x)³`, `10 × 4 × ${b ** 3}`, k(C)]] }; });
V('ht2', r => { const D = r.p([60, 70, 80]), f = r.p([.6, .7, .8]), E = r.p([15, 20, 25]), K = -Math.log(f) / 10; return { q: `The temperature difference D (°C) between coffee and the room decreases at a rate proportional to D. At t = 0 minutes, D = ${D}. At t = 10, D = ${n(D * f)}.`, p: [null,
  [`Solve the equation to show that D = ${D}e<sup>−kt</sup>.`, null, null, null, `c = ln ${D}, so D = ${D}e<sup>−kt</sup>`],
  [`Find the time when D = ${E}.`, `D = ${E}가 되는 때를 구하세요.`, `k = −${F(1, 10)} ln ${f} = ${fx(K, 4)}`, `t = ${F(`ln(${D} ÷ ${E})`, fx(K, 4))}`, `${fx(Math.log(D / E) / K, 1)} minutes (1 d.p.)`]] }; });
V('ht3', r => { const h = r.p([15, 20, 25, 30]), u = r.p([10, 12, 15, 18]), s = u * u / 19.6, t = (u + Math.sqrt(u * u + 19.6 * h)) / 9.8; return { q: `A ball is thrown vertically upwards from the top of a ${h} m building at ${u} m/s. Take g = 9.8 m/s².`, ko: `높이 ${h} m 건물 위에서 공을 위로 ${u} m/s로 던졌어요.`, p: [
  [null, null, `0 = ${u}² − 2 × 9.8 × s`, `s = ${fx(s, 1)} m`, `${fx(s + h, 1)} m`], [null, null, `−${h} = ${u}t − 4.9t²`, `4.9t² − ${u}t − ${h} = 0`, `t = ${fx(t, 2)} s`]] }; });
V('ht4', r => { const [a, b, R] = r.p([[8, 15, 17], [3, 4, 5], [5, 12, 13], [4, 3, 5]]), c = r.p({ 17: [10, 12], 5: [2, 3, 4], 13: [6, 8] }[R]), al = deg(Math.atan(b / a)), g = deg(Math.acos(c / R)), t = [al - g, al + g].map(x => x < 0 ? x + 360 : x).sort((x, y) => x - y); return { p: [
  [`Express ${a} cos θ + ${b} sin θ in the form R cos(θ − α), where R &gt; 0 and 0° &lt; α &lt; 90°.`, null, `R = √(${a * a} + ${b * b}) = ${R}`, `tan α = ${F(b, a)}`, `α = ${fx(al, 1)}°`],
  [`Solve ${a} cos θ + ${b} sin θ = ${c} for 0° ≤ θ ≤ 360°.`, null, `cos(θ − ${fx(al, 1)}°) = ${F(c, R)}`, `θ − ${fx(al, 1)}° = ±${fx(g, 1)}°`, `θ = ${fx(t[0], 1)}° or ${fx(t[1], 1)}°`]] }; });
V('hx1', r => { const a = r.p([8, 11, 13, 16]), b = r.p([20, 24, 30]), S = m => m * (m + 1) * (2 * m + 1) / 6; return { p: [null, [`Hence find the sum ${a}² + ${a + 1}² + … + ${b}².`, null, `S<sub>${b}</sub> − S<sub>${a - 1}</sub>`, `${k(S(b))} − ${k(S(a - 1))}`, k(S(b) - S(a - 1))]] }; });
V('hx2', r => { const p = r.p([1, 2, 3]), q = r.p([1, 2, 3]), g = r.p([2, 3, 4]), M = p * p + q * q, z = `${p} + ${c1(q)}i`, w = `${p} − ${c1(q)}i`; return { p: [
  [`z = ${z} is a root of z³ + az² + bz − ${M * g} = 0, where a and b are real. Write down another root.`, null, `${w}, because the coefficients are real.`],
  [null, null, `(${z})(${w}) = ${M}`, `${M} × γ = ${M * g}`, `γ = ${g}`],
  [null, null, `−a = ${z} + ${w} + ${g} = ${2 * p + g}, so a = −${2 * p + g}`, `b = ${M} + ${g}(${z}) + ${g}(${w}) = ${M + 2 * p * g}`]] }; });
V('hx3', r => { const [a, b, c, d] = r.p([[2, 1, 1, 3], [3, 1, 2, 4], [4, 1, 3, 2], [3, 2, 1, 4]]), x = r(1, 4), y = r(1, 4), D = a * d - b * c, A = r.p([4, 6, 8]); return { q: `M = ${mx(a, b, c, d)}`, p: [
  [null, null, `det M = ${a * d} − ${b * c} = ${D}`, `${F(1, D)}${mx(d, -b, -c, a)}`],
  [`Hence solve ${a}x${sg(b, 'y')} = ${a * x + b * y} and ${c1(c)}x${sg(d, 'y')} = ${c * x + d * y}.`, null, null, `x = ${x}, y = ${y}`],
  [`A triangle of area ${A} is transformed by M. Find the area of the image and state what the sign of the determinant tells you.`, null, `${A} × ${D} = ${A * D}`]] }; });
V('hx4', r => { const p = r.p([1, 2, 3]), q = r.p([1, 2, 3]), K = r.p([2, 3, 4]), c = p * p + q * q, e = `e<sup>−${c1(p)}x</sup>(A cos ${c1(q)}x + B sin ${c1(q)}x)`; return { q: `${F('d²y', 'dx²')} + ${2 * p}${F('dy', 'dx')} + ${c}y = ${c * K}`, p: [
  [null, null, `m² + ${2 * p}m + ${c} = 0`, `m = −${p} ± ${c1(q)}i`, e], [null, null, `y = ${K}`, `y = ${e} + ${K}`], [null, null, null, `It approaches ${K} because e<sup>−${c1(p)}x</sup> tends to 0.`]] }; });
V('hc1', r => { const a = r.p([21.35, 22.35, 23.15, 24.6]), c = r.p([.1, .12, .15]), m = (3 * a + .05) / 3, N = c * m / 1000; return { q: `25.0 cm³ of sulfuric acid is titrated with ${fx(c, 3)} mol dm⁻³ NaOH. The titres are ${fx(a + .45)}, ${fx(a)}, ${fx(a + .05)} and ${fx(a)} cm³. H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O`, p: [
  [null, null, `${fx(a + .45)} is ignored because it is not concordant.`, `${fx(m)} cm³`],
  [null, null, `${fx(c, 3)} × ${fx(m / 1000, 5)} = ${(N * 1000).toFixed(3)} × 10⁻³ mol`, `${(N * 500).toFixed(3)} × 10⁻³ mol of H₂SO₄`, null, `${fx(N / 2 / .025, 4)} mol dm⁻³`],
  [`Each burette reading has an uncertainty of ±0.05 cm³. Calculate the percentage uncertainty in the titre ${fx(a)} cm³.`, null, null, `0.10 ÷ ${fx(a)} × 100 = ${fx(10 / a)}%`]] }; });
V('hc3', r => { const N = r.p([.02, .025, .03]), g = r.p([150, 200, 250]), T = Math.round(N * r.p([900, 1000, 1080]) * 1000 / 4.18 / g * 2) / 2, q = g * 4.18 * T, m = N * 46; return { q: `A student burns ${n(m, 2)} g of ethanol (Mᵣ = 46) under ${g} g of water. The temperature rises by ${fx(T, 1)} °C. (c = 4.18 J g⁻¹ K⁻¹)`, ko: `에탄올 ${n(m, 2)} g을 태워 물 ${g} g을 데웠어요.`, p: [
  [null, null, `q = ${g} × 4.18 × ${fx(T, 1)} = ${k(q)} J`, `${n(m, 2)} ÷ 46 = ${n(N, 3)} mol`, `${n(q / 1000, 3)} ÷ ${n(N, 3)} = ${n(q / 1000 / N, 0)}`, `−${k(+(q / 1000 / N).toPrecision(3))} kJ mol⁻¹ (3 s.f.)`]] }; });
V('hi1', r => { const a = r.p([10, 12, 14, 16]), b = a * 2 + r.p([-1, 1, 3]), c = b + r.p([10, 13, 15]), d = r.p([2, 4, 6]); return { q: `The rate of an enzyme reaction was ${a} units at 20 °C, ${b} at 30 °C, ${c} at 40 °C and ${d} at 60 °C.`, p: [[null, null, `${b} ÷ ${a}`, `${(b / a).toPrecision(2)} (2 s.f.)`]] }; });
V('hi3', r => { const T = r.p([['TAC CGA TTT GGC', 'AUG GCU AAA CCG'], ['TAC GGT CTT AAC', 'AUG CCA GAA UUG'], ['TAC AAA GTC CGT', 'AUG UUU CAG GCA'], ['TAC TCG ACC TTA', 'AUG AGC UGG AAU']]); return { q: `Part of a template strand of DNA is ${T[0]}.`, p: [[null, null, T[1]], null, [`The first base of the third triplet, ${T[0][8]}, is deleted. Explain the likely effect.`, '셋째 묶음의 첫 염기가 빠졌어요. 어떤 영향이 있을까요?']] }; });
V('hi5', r => { const q = r.p([.1, .2, .3, .4]), N = r.p([2000, 5000, 8000]), z = Math.round(q * q * N), h = 2 * q * (1 - q); return { q: `In a population of ${N} people, ${z} have a recessive condition.`, ko: `${N}명 중 ${z}명에게 열성 형질이 나타나요.`, p: [[null, null, `q² = ${z} ÷ ${N} = ${n(q * q)}`, `q = ${q}, p = ${n(1 - q)}`, `2 × ${n(1 - q)} × ${q} = ${n(h)}`, `${n(h)} × ${N} = ${n(h * N)}`]] }; });

const N = {
  hc25: r => { const L = r.p([-57, -56, -58]), e = r.p([8, 10, 12, 15]), v = L + e, x = r.p([['ethanol', 'flammable', 'Use a water bath and keep it away from flames.'], ['concentrated hydrochloric acid', 'corrosive', 'Wear gloves and eye protection and use a fume cupboard.'], ['copper(II) sulfate', 'harmful to aquatic life', 'Collect the waste in a labelled container instead of the sink.']]);
    return H('chem', '실험 보고서 고치기', `A student writes: “I put acid and alkali in a glass beaker and measured the temperature. The result was ${n(v)} kJ mol⁻¹. The data book says ${n(L)} kJ mol⁻¹. My result was wrong because of human error.”`, '학생이 쓴 보고서를 고쳐요.',
      P('c13', 'Rewrite the first sentence in a suitable report style.', '첫 문장을 보고서 문체로 고치세요.', [[1, '수동태와 과거형', 'The acid and alkali were mixed in a beaker, and the temperature was measured'], [1, '되풀이할 수 있는 자세한 내용', 'using stated volumes, concentrations and time intervals.']]),
      P('c6', 'Calculate the percentage error.', '오차의 비율을 구하세요.', [[1, '차이', `|${n(v)} − (${n(L)})| = ${e}`], [1, '답', `${e} ÷ ${-L} × 100 = ${fx(e / -L * 100, 1)}%`]]),
      P('c13', 'Replace “human error” with a better explanation and suggest an improvement.', '“human error”를 더 나은 설명으로 바꾸세요.', [[1, '무엇이 일어났나', 'Heat was lost to the surroundings and the glass beaker.'], [1, '어느 쪽으로 틀렸나', 'So the temperature rise, and the size of ΔH, were too small.'], [1, '개선', 'Use a polystyrene cup with a lid and a cooling-curve correction.']]),
      P('c13', `The experiment is repeated with ${x[0]}. State the hazard and one control measure.`, '위험과 대책을 쓰세요.', [[1, '위험', `It is ${x[1]}.`], [1, '대책', x[2]]])); },
  hb25: r => { const p = r.p([6, 8, 9.5]), m = r.p([1.8, 2.2, 2.5]), o = r.p([2.4, 3, 3.3]), q = r.p([12000, 15000, 20000]), c = r.p([[90000, 30000, 4], [60000, 24000, 4], [80000, 32000, 5]]), av = p - m, pr = av - o, ar = (c[1] * c[2] - c[0]) / c[2] / c[0] * 100;
    return H('biz', '작은 케이크 회사의 도전', `Crumb makes vegan cakes. Each cake sells for £${fx(p)}, uses £${fx(m)} of ingredients and has other costs of £${fx(o)}. Crumb sells ${k(q)} cakes a year. Its founder approves every decision, and two bakers have left because their ideas were ignored. A new oven costs £${k(c[0])} and adds £${k(c[1])} a year for ${c[2]} years.`, '비건 케이크 회사의 이야기예요.',
      P('b11', 'Calculate the added value per cake and the total annual profit.', '하나당 부가가치와 한 해 이윤을 구하세요.', [[1, '부가가치', `${fx(p)} − ${fx(m)} = £${fx(av)}`], [1, '하나당 이윤', `${fx(av)} − ${fx(o)} = £${fx(pr)}`], [1, '한 해 이윤', `× ${k(q)} = £${k(pr * q)}`]]),
      P('b33', 'Calculate the payback period and the average rate of return (ARR) for the oven.', '회수 기간과 ARR을 구하세요.', [[1, '회수 기간', `${k(c[0])} ÷ ${k(c[1])} = ${fx(c[0] / c[1], 1)} years`], [1, '한 해 평균 이윤', `(${k(c[1] * c[2])} − ${k(c[0])}) ÷ ${c[2]} = £${k((c[1] * c[2] - c[0]) / c[2])}`], [1, 'ARR', `÷ ${k(c[0])} × 100 = ${fx(ar, 1)}%`]]),
      P('b25', 'Identify Crumb’s culture using Handy’s model and explain one problem it causes.', '문화를 정하고 문제 하나를 설명하세요.', [[1, '단서로 이름 붙임', 'The founder approves every decision, so it is a power culture.'], [1, '문제', 'Skilled bakers feel ignored and leave, which raises recruitment and training costs.']])); },
  he25: r => { const t = r.p([20, 30, 40]), a = r.p([200, 300]), b = r.p([50, 40]), x = r.p([['a cement producer', 'a software company'], ['an airline', 'an online bookshop'], ['a steel producer', 'a design studio']]);
    return H('econ', '탄소세와 두 기업', `A government introduces a carbon tax of £${t} per tonne of CO₂. Firm A, ${x[0]}, emits ${a} thousand tonnes a year. Firm B, ${x[1]}, emits ${b / 100} thousand tonnes.`, '배출량이 크게 다른 두 기업이에요.',
      P('e16', 'Calculate the annual tax paid by each firm.', '두 기업의 세금을 구하세요.', [[1, 'A', `${t} × ${k(a * 1000)} = £${k(t * a * 1000)}`], [1, 'B', `${t} × ${k(b * 10)} = £${k(t * b * 10)}`]]),
      P('e4', 'Explain why carbon emissions are a market failure.', '왜 시장 실패인지 설명하세요.', [[1, '외부비용', 'Emissions impose costs on third parties, such as flooding and lower crop yields.'], [1, '너무 많이 만듦', 'Firms ignore these costs, so MSC is above MPC and output is too high.']]),
      P('e16', 'Analyse the effect of the tax on Firm A.', 'A에 미치는 영향을 분석하세요.', [[1, '비용', 'Its costs rise, so its supply shifts to the left.'], [1, '가격과 양', 'Prices rise and output may fall, depending on PED.'], [1, '긴 눈', 'In the long run it has an incentive to invest in cleaner technology.']]),
      P('e16', 'Evaluate one possible weakness of the policy.', '약점 하나를 평가하세요.', [[1, '약점', 'Firm A may move production to a country without a carbon tax (carbon leakage).'], [1, '조건이 있는 판단', 'The policy works better if other countries adopt it or if imports face the same charge.']])); }
};
for (const id in N) { HV[id] = N[id]; HQ[id] = hqAt(id, 1); }
}

;
/* 경영의 쉬운 단계. 경제의 EASY와 같은 모양이고, 글로 적어 두면 easyAdd가 바꾼다.
   #단원 외울 단어 번호 다섯 / > 이야기 / * 이것만 / Q 영어 :: 한국어 :: 정답|뜻 ; 오답|뜻 ; 오답|뜻 :: 풀이 */
var easyAdd = t => {
  const T = s => { const [a, b] = s.trim().split('|'); return b ? `${a}<small lang="ko">${b}</small>` : a; }; let e;
  for (const l of t.trim().split('\n')) {
    const x = l.slice(2).trim();
    if (l[0] === '#') { const [id, w] = l.slice(1).trim().split(' '), u = UNITS.find(v => v.id === id); if (!u || EASY[id]) throw new Error('easy ' + id); e = EASY[id] = { w: w.split(',').map(Number), st: [], know: [], q: [] }; if (u.graph) e.g = [u.graph, 0]; }
    else if (l[0] === '>') e.st.push(x); else if (l[0] === '*') e.know.push(x);
    else if (l[0] === 'Q') { const p = x.split(' :: '), o = (p[2] || '').split(' ; '); if (p.length !== 4 || o.length !== 3) throw new Error('easy ' + l); e.q.push([p[0], p[1], o.map(T), p[3]]); }
  }
};
easyAdd(`
#b11 0,1,3,4,5
> 레몬 하나를 500원에 사서 레모네이드로 만들어 3,000원에 팔아요. 레몬에 내 손길이 더해져 2,500원만큼 값이 커졌어요. 이 커진 만큼이 <b>부가가치</b>예요.
> 레몬을 키우는 농장, 레모네이드를 만드는 공장, 그것을 파는 카페. 하는 일은 달라도 모두 무언가의 값을 키우는 기업이에요.
* 부가가치(added value) = 파는 값 − 재료값.
* 1차는 자연에서 얻기, 2차는 만들기, 3차는 서비스예요.
* 기업의 크기는 매출, 직원 수, 시장 점유율처럼 여러 가지로 재요.
Q A baker buys flour for £1 and sells the bread for £4. What is the added value? :: 밀가루를 £1에 사서 빵을 £4에 팔아요. 부가가치는? :: £3 ; £4 ; £5 :: 4 − 1 = 3이에요.
Q Which business is in the primary sector? :: 1차 산업은 어느 것일까요? :: A fishing boat|고기잡이배 ; A car factory|자동차 공장 ; A hair salon|미용실 :: 자연에서 바로 얻는 일이 1차예요.
Q Which business is in the tertiary sector? :: 3차 산업은 어느 것일까요? :: A bank|은행 ; A coal mine|탄광 ; A shoe factory|신발 공장 :: 은행은 서비스를 팔아요.
Q What does a furniture factory do? :: 가구 공장이 하는 일은? :: It makes goods|물건을 만들어요 ; It grows trees|나무를 키워요 ; It gives loans|돈을 빌려줘요 :: 만드는 일은 2차 산업이에요.
Q A firm sells 20 of the 100 phones sold in a town. What is its market share? :: 마을에서 팔린 휴대폰 100대 중 20대를 팔았어요. 점유율은? :: 20% ; 80% ; 100% :: 전체 가운데 내 몫이에요.
Q What is an SME? :: SME는 무엇일까요? :: A small or medium-sized firm|중소기업 ; A very large firm|대기업 ; A government office|정부 기관 :: S는 small, M은 medium이에요.
#b12 0,1,2,3,5
> 혼자 떡볶이 가게를 열었는데 망해서 빚이 남았어요. 내 집을 팔아서라도 갚아야 할까요? 혼자 하는 가게라면 그래요. 회사를 따로 세웠다면 넣은 돈까지만 잃어요.
> 앞의 것이 <b>무한책임</b>, 뒤의 것이 <b>유한책임</b>이에요. 기업의 형태를 가르는 가장 큰 차이가 바로 이 책임이에요.
* 개인사업자(sole trader)는 주인이 한 명이고 무한책임이에요.
* 주식회사(Ltd, plc)의 주주는 넣은 돈까지만 잃어요. 유한책임이에요.
* 프랜차이즈는 이미 유명한 이름을 돈을 내고 빌려 쓰는 거예요.
Q How many owners does a sole trader business have? :: 개인사업자의 주인은 몇 명일까요? :: One|한 명 ; Two to twenty|2~20명 ; Thousands|수천 명 :: sole은 하나뿐이라는 뜻이에요.
Q What does limited liability mean? :: 유한책임이란? :: Owners lose only what they invested|넣은 돈까지만 잃어요 ; Owners must pay every debt|빚을 다 갚아야 해요 ; Owners never lose money|절대 잃지 않아요 :: 집이나 개인 저축은 지켜져요.
Q Who owns a company? :: 주식회사의 주인은? :: Shareholders|주주 ; Customers|손님 ; Suppliers|납품업체 :: 주식을 가진 사람이 주인이에요.
Q Whose shares can the public buy on the stock exchange? :: 누구나 증권거래소에서 주식을 살 수 있는 곳은? :: A plc|공개 주식회사 ; A sole trader|개인사업자 ; A partnership|동업 :: plc의 p가 public이에요.
Q Mina pays to open a shop with a famous burger name. What is she? :: 미나는 돈을 내고 유명한 버거 이름으로 가게를 열었어요. 미나는? :: A franchisee|가맹점주 ; A franchisor|가맹본부 ; A supplier|납품업체 :: 이름을 빌려 쓰는 쪽이 -ee예요.
Q What is one good point of being a sole trader? :: 개인사업자의 좋은 점은? :: You make all decisions|모든 결정을 내가 해요 ; You share the debt|빚을 나눠요 ; You cannot fail|망할 수 없어요 :: 대신 빚도 모두 내 몫이에요.
#b13 0,1,2,3,4
> "영어를 잘하고 싶다"는 꿈이에요. "3월까지 단어 1,000개를 외운다"는 목표예요. 앞의 것은 방향을 알려 주고, 뒤의 것은 했는지 안 했는지 확인할 수 있어요.
> 기업도 똑같아요. 큰 방향이 <b>aim(목적)</b>, 확인할 수 있는 것이 <b>objective(목표)</b>예요.
* 목적(aim)은 큰 방향, 목표(objective)는 숫자와 기한이 있는 것이에요.
* 좋은 목표는 SMART: 구체적, 잴 수 있음, 이룰 수 있음, 관련 있음, 기한 있음.
* 전략은 목표로 가는 큰 계획, 전술은 오늘 할 작은 일이에요.
Q Which one is a SMART objective? :: SMART한 목표는? :: Raise sales by 10% in one year|1년 안에 매출 10% 올리기 ; Be the best|최고가 되기 ; Make people happy|사람들을 행복하게 하기 :: 숫자와 기한이 있어요.
Q What does the T in SMART mean? :: SMART의 T는? :: Time-bound|기한이 있음 ; Total|전체 ; Trade|거래 :: 언제까지인지 정해야 해요.
Q What is a mission statement? :: 사명 선언문이란? :: Why the business exists|회사가 있는 까닭 ; A list of prices|가격표 ; A bank document|은행 서류 :: 회사의 존재 이유를 짧게 쓴 글이에요.
Q A new café had a hard first year. What is its main objective likely to be? :: 힘든 첫해를 보낸 새 카페의 목표는? :: Survival|살아남기 ; World leadership|세계 1위 ; Buying rivals|경쟁사 사기 :: 처음에는 버티는 것이 먼저예요.
Q Which one is a tactic? :: 전술은 어느 것일까요? :: Post a coupon today|오늘 쿠폰 올리기 ; Become the market leader|시장 1위 되기 ; Exist to help people|사람을 돕기 위해 존재하기 :: 작고 바로 할 수 있는 일이에요.
Q In what order do we plan? :: 계획하는 순서는? :: Mission, objective, strategy, tactics|사명, 목표, 전략, 전술 ; Tactics, mission, strategy, objective|전술, 사명, 전략, 목표 ; Strategy, tactics, mission, objective|전략, 전술, 사명, 목표 :: 큰 것에서 작은 것으로 가요. 이름은 MOST예요.
#b14 0,1,2,5,6
> 축구 경기 전에 감독은 두 가지를 봐요. 우리 팀의 상태(빠른 공격수, 약한 수비)와 바깥 상황(비 오는 날씨, 상대 팀의 부상)이에요.
> 기업도 이렇게 해요. 안쪽의 강점과 약점, 바깥쪽의 기회와 위협을 네 칸에 적은 것이 <b>SWOT</b>이에요. 바깥쪽만 여섯 창문으로 꼼꼼히 보는 것이 <b>PESTEL</b>이에요.
* S와 W는 회사 <b>안</b>의 일, O와 T는 회사 <b>밖</b>의 일이에요.
* S와 O는 좋은 것, W와 T는 나쁜 것이에요.
* PESTEL: 정치, 경제, 사회, 기술, 환경, 법.
Q A firm has very skilled workers. What is this in SWOT? :: 회사에 솜씨 좋은 직원이 있어요. SWOT에서는? :: Strength|강점 ; Threat|위협 ; Opportunity|기회 :: 회사 안의 좋은 점이에요.
Q A big rival opens next door. What is this in SWOT? :: 옆에 큰 경쟁사가 문을 열었어요. :: Threat|위협 ; Weakness|약점 ; Strength|강점 :: 회사 밖에서 온 나쁜 일이에요.
Q More people want healthy food. What is this for a salad shop? :: 건강식을 찾는 사람이 늘었어요. 샐러드 가게에는? :: Opportunity|기회 ; Threat|위협 ; Weakness|약점 :: 밖에서 온 좋은 일이에요.
Q A shop has an old, slow website. What is this in SWOT? :: 가게의 홈페이지가 낡고 느려요. :: Weakness|약점 ; Opportunity|기회 ; Threat|위협 :: 회사 안의 나쁜 점이에요.
Q Which part of PESTEL is “interest rates rise”? :: 이자율이 올랐다는 PESTEL의 어디일까요? :: Economic|경제 ; Social|사회 ; Legal|법 :: 이자율, 소득, 환율은 경제예요.
Q Which part of PESTEL is “people are living longer”? :: 사람들이 더 오래 산다는 어디일까요? :: Social|사회 ; Technological|기술 ; Political|정치 :: 인구와 생활 방식은 사회예요.
#b15 0,1,3,2,4
> 옷을 아주 싸게 파는 가게가 있어요. 알고 보니 공장 직원이 하루 14시간씩 일해요. 법을 어기지 않았더라도 옳은 일일까요?
> 이런 물음이 <b>기업 윤리</b>예요. 직원, 손님, 동네, 환경까지 생각하며 스스로 지는 책임을 <b>CSR</b>이라고 해요. 이렇게 회사와 얽힌 모두를 <b>이해관계자</b>라고 불러요.
* 법을 지키는 것과 옳은 것은 다를 수 있어요.
* 주주(shareholder)는 주인이고, 이해관계자(stakeholder)는 회사의 영향을 받는 모두예요.
* 이해관계자끼리는 원하는 것이 달라서 자주 부딪혀요.
Q Which one is a stakeholder but not an owner? :: 이해관계자이지만 주인은 아닌 사람은? :: A customer|손님 ; A shareholder|주주 ; A sole trader|개인사업자 :: 손님은 회사의 영향을 받지만 주인은 아니에요.
Q What do employees usually want? :: 직원은 보통 무엇을 원할까요? :: Fair pay and safe work|공정한 임금과 안전한 일 ; Higher taxes|더 많은 세금 ; Lower quality|낮은 품질 :: 이해관계자마다 원하는 것이 달라요.
Q What do shareholders usually want? :: 주주는 보통 무엇을 원할까요? :: Profit and dividends|이윤과 배당금 ; Longer holidays for staff|직원의 긴 휴가 ; Lower prices|낮은 가격 :: 돈을 넣은 사람이니까요.
Q What does Fair Trade try to do? :: 공정무역이 하려는 일은? :: Pay farmers a fairer price|농부에게 더 공정한 값 주기 ; Make farmers work longer|더 오래 일하게 하기 ; Stop all trade|무역 멈추기 :: 농부의 생활을 지키려는 거예요.
Q A firm says it is “green”, but it still pollutes. What is this called? :: 친환경이라고 말하면서 계속 오염시켜요. 이것은? :: Greenwashing|친환경인 척하기 ; Fair Trade|공정무역 ; Delegation|위임 :: 겉만 초록색으로 칠한 거예요.
Q Why may CSR help a business? :: CSR이 기업에 도움이 되는 까닭은? :: It improves the reputation|평판이 좋아져요 ; It removes all costs|비용이 없어져요 ; It stops competition|경쟁이 사라져요 :: 손님과 좋은 직원이 모여요. 대신 돈은 들어요.
#b16 0,3,4,5,10
> 학교 앞에 카페가 다섯 곳 있어요. 모두 비싸고 조용해요. 그런데 학생들은 싸고 떠들 수 있는 곳을 원해요. 아무도 없는 그 자리를 찾아 카페를 여는 것, 그게 마케팅의 시작이에요.
> 마케팅은 광고가 아니라 <b>손님이 원하는 것을 먼저 알아내는 일</b>이에요.
* 마케팅 = 손님의 필요를 찾아서 이익이 나게 채워 주는 일.
* 대중 시장(mass)은 모두에게, 틈새시장(niche)은 특별한 몇몇에게 팔아요.
* USP는 "우리만 다른 한 가지"예요.
Q What comes first in good marketing? :: 좋은 마케팅에서 먼저 할 일은? :: Find what customers want|손님이 원하는 것 찾기 ; Print posters|포스터 찍기 ; Raise the price|값 올리기 :: 광고는 그다음이에요.
Q Which one is a niche market? :: 틈새시장은 어느 것일까요? :: Shoes for left-foot dancers only|특별한 댄서만의 신발 ; Bottled water|생수 ; White bread|식빵 :: 작고 특별한 손님 무리예요.
Q “Our pizza arrives in 10 minutes or it is free.” What is this? :: "10분 안에 안 오면 공짜"는 무엇일까요? :: A USP|차별점 ; A cost|비용 ; A loan|대출 :: 다른 가게에 없는 한 가지예요.
Q What does a positioning map show? :: 포지셔닝 맵이 보여 주는 것은? :: Where brands are compared with rivals|경쟁사와 견준 자리 ; Where shops are in the city|가게의 주소 ; How much profit was made|이윤 :: 값과 품질 같은 두 축 위에 놓아요.
Q Nobody sells cheap, healthy lunches here. What is this? :: 싸고 건강한 점심을 파는 곳이 없어요. 이것은? :: A gap in the market|시장의 빈틈 ; A market leader|시장 1위 ; A repeat purchase|재구매 :: 빈자리가 기회예요.
Q A market grows from £100m to £110m. How much did it grow? :: 시장이 £100m에서 £110m이 됐어요. 성장률은? :: 10% ; 110% ; 1% :: 늘어난 10을 처음의 100으로 나눠요.
#b17 0,1,2,5,6
> 신발 가게가 "모든 사람"에게 팔려고 하면 아무에게도 딱 맞지 않아요. 그래서 달리는 사람, 학생, 간호사처럼 비슷한 사람끼리 나눠요. 이게 <b>세분화</b>예요.
> 나눈 다음에는 직접 물어보거나(1차 조사), 이미 있는 자료를 찾아봐요(2차 조사). 모두에게 물을 수 없으니 몇 명만 뽑는데, 이 사람들이 <b>표본</b>이에요.
* 세분화 = 비슷한 손님끼리 나누기. 그중 고른 무리가 목표 시장이에요.
* 1차 조사는 내가 새로 모은 것, 2차 조사는 남이 이미 모은 것이에요.
* 표본이 치우치면 결과도 치우쳐요.
Q Dividing customers by age is an example of what? :: 손님을 나이로 나누는 것은? :: Demographic segmentation|인구통계 기준 세분화 ; Secondary research|2차 조사 ; A focus group|표적집단 토의 :: 나이, 성별, 소득은 인구통계예요.
Q Which one is primary research? :: 1차 조사는? :: Asking customers in your shop|가게에서 손님에게 묻기 ; Reading a government report|정부 보고서 읽기 ; Using an old article|옛 기사 보기 :: 내가 직접 새로 모아야 1차예요.
Q Which one is secondary research? :: 2차 조사는? :: Using data from the internet|인터넷의 자료 쓰기 ; Running your own survey|직접 설문하기 ; Watching your customers|손님 관찰하기 :: 남이 이미 모은 자료예요.
Q What is one good point of secondary research? :: 2차 조사의 좋은 점은? :: It is quick and cheap|빠르고 싸요 ; It is always exact|언제나 딱 맞아요 ; Rivals cannot see it|경쟁사가 못 봐요 :: 대신 내 물음에 꼭 맞지 않을 수 있어요.
Q You ask only your best friends about your café. What is the problem? :: 친한 친구에게만 카페가 어떤지 물었어요. 문제는? :: The sample is biased|표본이 치우쳤어요 ; The sample is too big|표본이 너무 커요 ; There is no problem|문제없어요 :: 친구는 좋은 말만 할 수 있어요.
Q “7 out of 10 people like it.” What type of data is this? :: "열 명 중 일곱 명이 좋아한다"는 어떤 자료일까요? :: Quantitative|양적 자료 ; Qualitative|질적 자료 ; Personal|개인 자료 :: 숫자면 양적, 느낌과 까닭이면 질적이에요.
#b18 0,1,2,5,4
> 유행한 장난감을 떠올려 보세요. 처음에는 아무도 모르다가, 갑자기 모두가 사고, 한동안 잘 팔리다가, 어느 날 아무도 안 찾아요.
> 이 흐름이 <b>제품 수명 주기</b>예요. 도입 → 성장 → 성숙 → 쇠퇴. 기업은 쇠퇴하기 전에 새 맛, 새 포장, 새 손님으로 수명을 늘리려고 해요.
* 네 단계: 도입 → 성장 → 성숙 → 쇠퇴.
* 수명 연장 전략 = 매출이 떨어지기 전에 다시 살리는 방법.
* 보스턴 매트릭스는 내 제품들을 점유율과 시장 성장으로 나눈 표예요.
Q What is the first stage of the product life cycle? :: 제품 수명 주기의 첫 단계는? :: Introduction|도입 ; Maturity|성숙 ; Decline|쇠퇴 :: 막 나온 때예요.
Q Sales are rising fast. Which stage is it? :: 매출이 빠르게 늘어요. 어느 단계일까요? :: Growth|성장 ; Decline|쇠퇴 ; Introduction|도입 :: 빠르게 늘면 성장이에요.
Q Sales are high but no longer growing. Which stage is it? :: 매출은 높지만 더 늘지 않아요. :: Maturity|성숙 ; Growth|성장 ; Introduction|도입 :: 꼭대기에서 평평해진 때예요.
Q Which one is an extension strategy? :: 수명 연장 전략은? :: Add a new flavour|새로운 맛 내기 ; Close the factory|공장 닫기 ; Stop advertising|광고 멈추기 :: 다시 관심을 끌어요.
Q Why is profit often low at the introduction stage? :: 도입 단계에 이윤이 적은 까닭은? :: Costs are high and sales are low|비용은 크고 매출은 적어서 ; The product is old|오래된 제품이라서 ; Everyone already has it|모두 가지고 있어서 :: 개발비와 광고비가 많이 들어요.
Q What is a cash cow? :: 현금 창출 제품(cash cow)이란? :: High share in a slow market|느린 시장에서 점유율이 높은 것 ; Low share in a slow market|느린 시장에서 점유율이 낮은 것 ; A product not yet sold|아직 안 나온 것 :: 돈이 덜 들고 꾸준히 벌어 줘요.
#b19 0,1,2,3,11
> 새 게임기는 처음에 아주 비싸요. 먼저 갖고 싶은 사람은 그래도 사니까요. 반대로 새 라면은 처음에 아주 싸요. 일단 먹어 보게 하려고요.
> 비싸게 시작하는 것이 <b>skimming</b>, 싸게 시작하는 것이 <b>penetration</b>이에요. 값은 4P 가운데 유일하게 돈을 <b>벌어 오는</b> P예요.
* Skimming은 높게 시작해서 내리기, penetration은 낮게 시작하기.
* Cost-plus는 비용에 이윤을 얹은 값이에요.
* 촉진(promotion)은 알리고, 사고 싶게 하고, 기억하게 하는 일이에요.
Q A new phone starts at a very high price. What is this called? :: 새 휴대폰이 아주 비싸게 나왔어요. 이 전략은? :: Price skimming|초기 고가 전략 ; Penetration pricing|침투 가격 ; Loss leader|미끼 상품 :: 먼저 사고 싶은 사람에게 비싸게 팔아요.
Q A new snack starts at a very low price to win customers. What is this called? :: 새 과자가 손님을 모으려고 아주 싸게 나왔어요. :: Penetration pricing|침투 가격 ; Price skimming|초기 고가 전략 ; Cost-plus pricing|원가 가산 :: 싸게 시장에 파고들어요.
Q A cake costs £5. The shop adds 40%. What is the price? :: 케이크 비용은 £5이고 40%를 더해요. 값은? :: £7 ; £5.40 ; £9 :: 5의 40%는 2, 그래서 7이에요.
Q Why do shops write £9.99 and not £10? :: £10 대신 £9.99라고 쓰는 까닭은? :: It feels cheaper|더 싸게 느껴져서 ; It is a law|법이라서 ; Coins are heavy|동전이 무거워서 :: 심리적 가격이에요.
Q “Buy one, get one free” is an example of what? :: "하나 사면 하나 더"는? :: Sales promotion|판매 촉진 ; Public relations|홍보 ; Price skimming|초기 고가 전략 :: 잠깐 사고 싶게 만드는 방법이에요.
Q Which one is above-the-line promotion? :: 대중 매체 광고는? :: A TV advert|TV 광고 ; A free sample|무료 시식 ; A coupon|쿠폰 :: 돈을 내고 많은 사람이 보는 매체를 써요.
#b20 0,1,2,3,6
> 농부가 딸기를 키웠어요. 직접 집 앞에서 팔 수도 있고, 마트에 넘길 수도 있고, 도매상에게 넘기면 도매상이 작은 가게들에 나눠 줄 수도 있어요.
> 물건이 손님에게 가는 이 길이 <b>유통 경로</b>예요. 거치는 사람이 많을수록 널리 팔리지만, 한 사람마다 자기 몫을 붙여서 값이 올라가요.
* Place = 물건이 손님에게 가는 길.
* 도매상(wholesaler)은 가게에, 소매상(retailer)은 손님에게 팔아요.
* 4P(제품, 가격, 유통, 촉진)는 서로 어울려야 해요.
Q Who sells directly to the final customer? :: 마지막 손님에게 직접 파는 쪽은? :: A retailer|소매상 ; A wholesaler|도매상 ; A miner|광부 :: 우리가 가는 가게가 소매상이에요.
Q What does a wholesaler do? :: 도매상이 하는 일은? :: Buys in bulk and sells to shops|많이 사서 가게에 팔아요 ; Makes the goods|물건을 만들어요 ; Cuts hair|머리를 잘라요 :: 큰 묶음을 작게 나눠 팔아요.
Q A farmer sells eggs from her own farm shop. What is this? :: 농부가 자기 농장에서 달걀을 팔아요. :: Direct selling|직접 판매 ; Wholesaling|도매 ; Sponsorship|후원 :: 가운데 아무도 없어요.
Q What happens when more intermediaries are used? :: 중간 상인이 늘면? :: The final price is usually higher|마지막 값이 대개 올라요 ; The product becomes free|공짜가 돼요 ; Nobody can buy it|아무도 못 사요 :: 저마다 자기 몫을 붙여요.
Q What is one good point of e-commerce for a small firm? :: 작은 회사에 온라인 판매의 좋은 점은? :: It can sell all day to many places|하루 종일 여러 곳에 팔아요 ; There is no delivery|배송이 없어요 ; There are no rivals|경쟁자가 없어요 :: 대신 배송과 반품 비용이 들어요.
Q A luxury watch is sold in a £1 shop. What is wrong? :: 고급 시계를 천 원 가게에서 팔아요. 무엇이 잘못일까요? :: The 4Ps do not fit together|4P가 서로 안 맞아요 ; The watch is too light|시계가 가벼워요 ; Nothing is wrong|괜찮아요 :: 비싼 제품에는 어울리는 장소가 필요해요.
#b21 0,1,4,5,7
> 카페를 열려면 돈이 필요해요. 모아 둔 돈을 쓰거나(내부 자금), 은행에서 빌리거나, 투자자를 찾아요(외부 자금).
> 문을 열면 월세는 커피를 한 잔도 못 팔아도 나가요. <b>고정비</b>예요. 원두값은 많이 팔수록 늘어요. <b>변동비</b>예요. 커피 한 잔 값에서 그 잔의 변동비를 빼면 월세를 갚을 돈이 남아요. 이게 <b>공헌이익</b>이에요.
* 고정비는 안 팔아도 나가는 돈, 변동비는 팔수록 늘어나는 돈.
* 하나당 공헌이익 = 가격 − 하나당 변동비.
* 짧게 필요한 돈은 짧게, 오래 쓸 것은 길게 빌려요.
Q Which one is a fixed cost? :: 고정비는? :: Monthly rent|월세 ; Coffee beans|원두 ; Paper cups|종이컵 :: 한 잔도 안 팔아도 내야 해요.
Q Which one is a variable cost for a pizza shop? :: 피자 가게의 변동비는? :: Cheese|치즈 ; Rent|월세 ; Insurance|보험료 :: 많이 만들수록 더 써요.
Q A shirt sells for £12. The variable cost is £7. What is the contribution per shirt? :: 셔츠 값은 £12, 변동비는 £7. 하나당 공헌이익은? :: £5 ; £19 ; £12 :: 12 − 7 = 5예요.
Q Which one is internal finance? :: 내부 자금은? :: Retained profit|남겨 둔 이윤 ; A bank loan|은행 대출 ; Crowdfunding|크라우드펀딩 :: 회사가 번 돈을 다시 쓰는 거예요.
Q A shop needs money for only one week. What is the best source? :: 딱 일주일만 돈이 필요해요. 알맞은 방법은? :: An overdraft|당좌대월 ; A 20-year mortgage|20년 담보대출 ; Selling the shop|가게 팔기 :: 짧은 필요에는 짧은 돈이에요.
Q Revenue is £500 and total costs are £420. What is the profit? :: 매출 £500, 총비용 £420. 이윤은? :: £80 ; £920 ; £420 :: 받은 돈에서 쓴 돈을 빼요.
#b5 0,1,2,3,10
> 축제에서 붕어빵을 팔아요. 자리값이 £60이에요. 하나를 팔면 재료비를 빼고 £2가 남아요. 몇 개를 팔아야 자리값을 다 갚을까요? 60 ÷ 2 = 30개예요.
> 30개보다 적게 팔면 손해, 많이 팔면 이익이에요. 이 30개가 <b>손익분기점</b>이에요.
* 손익분기점 = 이윤도 손실도 0인 판매량.
* 손익분기 수량 = 고정비 ÷ 하나당 공헌이익.
* 실제로 판 수에서 손익분기 수량을 빼면 안전 한계예요.
Q At the break-even point, what is the profit? :: 손익분기점에서 이윤은? :: £0 ; As high as possible|가장 큼 ; Always £100|언제나 £100 :: 받은 돈과 쓴 돈이 똑같아요.
Q Fixed costs are £100. The contribution is £5 each. How many units break even? :: 고정비 £100, 하나당 공헌이익 £5. 몇 개일까요? :: 20 ; 500 ; 105 :: 100 ÷ 5 = 20이에요.
Q A firm sells fewer units than the break-even output. What happens? :: 손익분기 수량보다 적게 팔았어요. :: It makes a loss|손실이 나요 ; It makes a profit|이윤이 나요 ; It breaks even|딱 본전이에요 :: 고정비를 다 못 갚았어요.
Q Break-even is 30 units and sales are 45 units. What is the margin of safety? :: 손익분기 30개, 판매 45개. 안전 한계는? :: 15 units|15개 ; 75 units|75개 ; 30 units|30개 :: 45 − 30 = 15예요.
Q The rent goes up. What happens to the break-even output? :: 월세가 올랐어요. 손익분기 수량은? :: It rises|늘어요 ; It falls|줄어요 ; It becomes zero|0이 돼요 :: 갚을 것이 많아져 더 팔아야 해요.
Q The selling price goes up and costs stay the same. What happens to the break-even output? :: 비용은 그대로인데 가격만 올렸어요. 손익분기 수량은? :: It falls|줄어요 ; It rises|늘어요 ; It does not change|그대로예요 :: 하나당 더 남으니 덜 팔아도 돼요.
#b22 0,1,2,4,5
> 한 해 동안 얼마를 벌고 썼는지는 <b>동영상</b> 같아요. 손익계산서예요. 오늘 이 순간 가진 것과 빚은 <b>사진</b> 같아요. 재무상태표예요.
> 매출이 커도 이익이 적을 수 있고, 이익이 나도 당장 낼 현금이 없을 수 있어요. 그래서 숫자 하나가 아니라 비율로 견줘 봐요.
* 손익계산서는 한 해의 벌이, 재무상태표는 하루의 가진 것과 빚.
* 매출총이익 = 매출 − 매출원가. 영업이익은 거기서 운영비까지 뺀 것.
* 유동성(liquidity) = 곧 갚을 돈을 낼 수 있는 힘.
Q Which statement shows profit for one year? :: 한 해의 이윤을 보여 주는 표는? :: The income statement|손익계산서 ; The statement of financial position|재무상태표 ; The menu|메뉴판 :: 벌고 쓴 것을 한 해 동안 모은 표예요.
Q Revenue is £100 and the cost of sales is £60. What is the gross profit? :: 매출 £100, 매출원가 £60. 매출총이익은? :: £40 ; £160 ; £60 :: 100 − 60 = 40이에요.
Q Gross profit is £40 and expenses are £25. What is the operating profit? :: 매출총이익 £40, 운영비 £25. 영업이익은? :: £15 ; £65 ; £25 :: 운영비까지 빼요.
Q Which one is a current asset? :: 유동자산은? :: Cash|현금 ; A factory building|공장 건물 ; A 10-year loan|10년 대출 :: 1년 안에 쓰거나 현금이 되는 것이에요.
Q Current assets are £30,000 and current liabilities are £15,000. What is the current ratio? :: 유동자산 £30,000, 유동부채 £15,000. 유동비율은? :: 2 ; 0.5 ; 15,000 :: 30,000 ÷ 15,000 = 2예요.
Q The current ratio is 0.4. What is the worry? :: 유동비율이 0.4예요. 걱정은? :: The firm may not pay its short-term debts|곧 갚을 돈이 모자랄 수 있어요 ; It has too much cash|현금이 너무 많아요 ; It has no customers|손님이 없어요 :: 갚을 돈이 가진 돈보다 많아요.
#b6 0,1,2,3,6
> 1월에 케이크 100개를 팔았는데 손님이 돈을 3월에 준대요. 장부에는 이윤이 나요. 그런데 2월에 월세를 낼 돈이 없어요.
> 그래서 이윤과 <b>현금</b>은 달라요. 돈이 언제 들어오고 언제 나가는지 미리 적어 보는 표가 <b>현금흐름 예측표</b>예요.
* 순현금흐름 = 들어온 돈 − 나간 돈.
* 이번 달의 기말 잔액이 다음 달의 기초 잔액이에요.
* 이윤이 나도 현금이 없으면 망할 수 있어요.
Q Which one is a cash inflow? :: 현금 유입은? :: Money from customers|손님이 낸 돈 ; Rent paid|낸 월세 ; Wages paid|준 월급 :: 들어오는 돈이에요.
Q Inflows are £800 and outflows are £500. What is the net cash flow? :: 유입 £800, 유출 £500. 순현금흐름은? :: £300 ; £1,300 ; −£300 :: 800 − 500 = 300이에요.
Q The opening balance is £200 and the net cash flow is −£50. What is the closing balance? :: 기초 잔액 £200, 순현금흐름 −£50. 기말 잔액은? :: £150 ; £250 ; −£50 :: 처음 돈에 순현금흐름을 더해요.
Q January closes with £90. What is the opening balance in February? :: 1월 기말 잔액이 £90이면 2월의 기초 잔액은? :: £90 ; £0 ; £180 :: 그대로 이어져요.
Q How can a firm get cash more quickly? :: 현금을 더 빨리 얻는 방법은? :: Ask customers to pay sooner|손님에게 더 빨리 내 달라고 해요 ; Give longer credit|외상 기간을 늘려요 ; Buy more stock|재고를 더 사요 :: 들어오는 때를 앞당겨요.
Q The budget for costs was £100, but £120 was spent. What is this variance? :: 비용 예산은 £100인데 £120을 썼어요. 이 차이는? :: Adverse|불리한 차이 ; Favourable|유리한 차이 ; Zero|차이 없음 :: 더 써서 이윤이 줄어요.
#b35 0,3,4,6,7
> 모둠 발표에서 내 자료가 늦어 모두가 급했어요. "발표를 했다. 힘들었다."라고만 쓰면 일기예요. "왜 늦었지? 다음에는 어떻게 하지?"까지 쓰면 <b>성찰</b>이에요.
> 성찰 일지는 잘한 일을 자랑하는 글이 아니에요. 겪은 일에서 무엇을 배웠고 무엇을 바꿀지 보여 주는 글이에요.
* 세 가지 물음: 무슨 일이? 그래서 무엇을 배웠나? 이제 어떻게 할까?
* 느낌만 쓰지 말고 근거와 다음 행동을 써요.
* 실패한 일도 좋은 재료예요.
Q What is a reflective journal mainly about? :: 성찰 일지의 중심은? :: What you learned from an experience|겪은 일에서 배운 것 ; The weather each day|날마다의 날씨 ; Other people’s mistakes|남의 실수 :: 배운 것과 바꿀 것을 써요.
Q Which sentence is reflective? :: 성찰하는 문장은? :: I learned to start earlier next time|다음에는 더 일찍 시작해야 한다고 배웠다 ; We had a meeting|회의를 했다 ; The room was big|방이 컸다 :: 배운 것과 다음이 있어요.
Q What is an action plan? :: 행동 계획이란? :: What you will do next|다음에 할 일 ; What your friend did|친구가 한 일 ; A list of books|책 목록 :: "이제 어떻게 할까?"의 답이에요.
Q Your teammate says your slides had too many words. What is this? :: 친구가 슬라이드에 글이 너무 많다고 했어요. 이것은? :: Feedback|피드백 ; A reference|참고문헌 ; A budget|예산 :: 고칠 점을 알려 주는 말이에요.
Q Which one is good evidence? :: 좋은 근거는? :: Our survey had 40 replies|설문 답을 40개 받았다 ; I am great|나는 대단하다 ; It was nice|좋았다 :: 확인할 수 있는 사실이 근거예요.
Q Is it a good idea to invent an experience? :: 없던 일을 지어내도 될까요? :: No, it is dishonest|아니요, 정직하지 않아요 ; Yes, always|네, 언제나 ; Only if it is short|짧으면 돼요 :: 실제로 겪은 일만 써야 해요.
#b24 0,1,2,3,7
> 다섯 명이 하는 가게에서는 사장님께 바로 물어보면 돼요. 직원이 500명이면 그럴 수 없어요. 그래서 누가 누구에게 보고하는지 정한 그림이 필요해요. 이게 <b>조직도</b>예요.
> 층이 많고 길쭉하면 <b>tall</b>, 층이 적고 넓으면 <b>flat</b>이에요.
* 관리 범위(span of control) = 한 관리자가 직접 맡는 사람 수.
* Tall은 층이 많고 범위가 좁아요. Flat은 층이 적고 범위가 넓어요.
* 위임(delegation) = 일과 권한을 아랫사람에게 맡기는 것.
Q A manager directly controls six people. What is her span of control? :: 관리자가 여섯 명을 직접 맡아요. 관리 범위는? :: 6 ; 1 ; 7 :: 직접 맡은 사람만 세요.
Q Which structure has many levels? :: 층이 많은 구조는? :: A tall structure|높은 구조 ; A flat structure|납작한 구조 ; A sole trader|개인사업자 :: 높은 건물을 떠올리세요.
Q What is one problem of a tall structure? :: 높은 구조의 문제는? :: Messages travel slowly|말이 천천히 전해져요 ; There are no managers|관리자가 없어요 ; Everyone is equal|모두 같아요 :: 여러 층을 지나야 해요.
Q A manager lets a worker decide the shop window. What is this? :: 관리자가 진열을 직원에게 맡겼어요. :: Delegation|위임 ; Delayering|단계 줄이기 ; Dismissal|해고 :: 권한을 넘긴 거예요. 책임은 관리자에게도 남아요.
Q Head office makes all the decisions. What is this? :: 본사가 모든 결정을 해요. :: Centralised|중앙집권 ; Decentralised|분권 ; Flat|납작함 :: 가운데로 모였어요.
Q A firm removes one level of managers. What is this called? :: 관리자 층 하나를 없앴어요. :: Delayering|단계 줄이기 ; Recruitment|모집 ; Delegation|위임 :: layer(층)를 빼는 거예요.
#b25 0,1,2,3,5
> 어떤 회사는 모두 이름을 부르고 반바지를 입어요. 어떤 회사는 양복을 입고 규칙대로 움직여요. 어디에도 안 적혀 있지만 모두 알고 있는 "우리는 원래 이렇게 해"가 <b>조직 문화</b>예요.
> Handy는 이것을 네 가지로 나눴어요. 한 사람 중심, 규칙 중심, 일 중심, 개인 중심이에요.
* 조직 문화 = 함께 가진 가치와 일하는 방식.
* 권력(한 사람), 역할(규칙), 과업(팀과 일), 개인(각자의 전문성).
* 문화는 눈에 안 보이는 부분이 더 커서 바꾸기 어려워요.
Q What is organisational culture? :: 조직 문화란? :: Shared values and ways of working|함께 가진 가치와 일하는 방식 ; The price of products|제품의 가격 ; The size of the office|사무실 크기 :: "우리는 원래 이렇게 해"예요.
Q One owner makes every decision. Which culture is it? :: 주인 한 사람이 모두 결정해요. :: Power culture|권력 문화 ; Role culture|역할 문화 ; Person culture|개인 문화 :: 거미줄 가운데의 거미예요.
Q Everyone follows clear rules and job titles. Which culture is it? :: 모두 규칙과 직책을 따라요. :: Role culture|역할 문화 ; Task culture|과업 문화 ; Power culture|권력 문화 :: 큰 은행이나 관공서에 많아요.
Q Teams are formed to finish projects. Which culture is it? :: 프로젝트마다 팀을 만들어요. :: Task culture|과업 문화 ; Role culture|역할 문화 ; Person culture|개인 문화 :: 일을 끝내는 것이 중심이에요.
Q Two merged firms have very different habits and people argue. What is this? :: 합친 두 회사의 습관이 달라 자주 다퉈요. :: A culture clash|문화 충돌 ; A budget|예산 ; A niche|틈새 :: 합병이 실패하는 흔한 까닭이에요.
Q In the iceberg model, what is under the water? :: 빙산 모형에서 물 아래에 있는 것은? :: Beliefs and values|믿음과 가치 ; The logo|로고 ; The uniform|유니폼 :: 겉으로 안 보이는 것이 더 커요.
#b26 1,0,3,4,2
> 학교가 갑자기 내일부터 수업을 한 시간 일찍 시작한대요. 왜인지 말도 안 해 줬어요. 싫다는 마음이 먼저 들죠. 회사의 직원도 똑같아요.
> 그런데 까닭을 미리 듣고 의견도 냈다면 어땠을까요? 변화를 잘 이끄는 일은 새 계획보다 <b>사람의 마음</b>을 다루는 일이에요.
* 사람은 모르는 것, 잃을 것이 두려워서 변화에 저항해요.
* 저항을 줄이려면 미리 알리고 함께 정해요.
* Lewin의 세 단계: 녹이기 → 바꾸기 → 다시 얼리기.
Q Why do workers often resist change? :: 직원이 변화에 저항하는 까닭은? :: They fear losing their jobs|일자리를 잃을까 두려워서 ; They want more change|더 바꾸고 싶어서 ; They never use computers|컴퓨터를 안 써서 :: 불안과 손해가 가장 흔한 까닭이에요.
Q What is the first step in Lewin’s model? :: Lewin 모형의 첫 단계는? :: Unfreeze|녹이기 ; Refreeze|다시 얼리기 ; Change|바꾸기 :: 먼저 왜 바꿔야 하는지 느끼게 해요.
Q What happens in the refreeze step? :: 다시 얼리기 단계에서 하는 일은? :: New habits become normal|새 습관이 굳어져요 ; Workers go home|집에 가요 ; Prices rise|값이 올라요 :: 옛날로 돌아가지 않게 해요.
Q Which one is a driving force for change? :: 변화를 추진하는 힘은? :: New technology|새로운 기술 ; Fear of failure|실패의 두려움 ; Lack of money|돈 부족 :: 앞으로 미는 힘이에요.
Q Which one is a restraining force? :: 변화를 막는 힘은? :: Worried staff|걱정하는 직원 ; A strong new rival|강한 새 경쟁자 ; A new law|새로운 법 :: 뒤로 당기는 힘이에요.
Q What is a good way to reduce resistance? :: 저항을 줄이는 좋은 방법은? :: Let staff take part in the plan|직원이 계획에 참여하게 하기 ; Keep the plan secret|계획을 숨기기 ; Change everything in one day|하루에 다 바꾸기 :: 함께 정하면 받아들이기 쉬워요.
#b4 0,1,2,3,5
> 생일 케이크를 만드는 방법은 셋이에요. 손님 한 명을 위해 하나씩(주문), 초코 30개 굽고 딸기 30개 굽기(묶음), 컨베이어 벨트에서 하루 종일 똑같은 것(흐름).
> 무엇을 고르든 할 일은 같아요. 재료와 사람(투입)을 넣어 케이크(산출)를 만들어요. 같은 투입으로 더 많이 만들면 생산성이 높은 거예요.
* 투입(input) → 바꾸는 과정 → 산출(output).
* 주문(job)은 하나씩, 묶음(batch)은 한 무리씩, 흐름(flow)은 끊임없이.
* 가동률 = 실제 생산량 ÷ 최대 생산량 × 100.
Q Which one is an input for a bakery? :: 빵집의 투입은? :: Flour|밀가루 ; Bread|빵 ; A happy customer|행복한 손님 :: 만들기 전에 넣는 것이에요.
Q A tailor makes one wedding dress for one customer. Which method is it? :: 재단사가 손님 한 명의 웨딩드레스를 만들어요. :: Job production|주문 생산 ; Batch production|묶음 생산 ; Flow production|흐름 생산 :: 하나씩 맞춤으로 만들어요.
Q A factory makes the same cola all day. Which method is it? :: 공장이 하루 종일 똑같은 콜라를 만들어요. :: Flow production|흐름 생산 ; Job production|주문 생산 ; Batch production|묶음 생산 :: 많이, 끊임없이, 똑같이예요.
Q 5 workers make 100 toys. What is the labour productivity? :: 직원 5명이 장난감 100개를 만들어요. 한 사람당? :: 20 toys|20개 ; 500 toys|500개 ; 95 toys|95개 :: 100 ÷ 5 = 20이에요.
Q A factory can make 200 chairs and makes 150. What is the capacity utilisation? :: 200개를 만들 수 있는데 150개를 만들어요. 가동률은? :: 75% ; 50% ; 150% :: 150 ÷ 200 × 100이에요.
Q What is automation? :: 자동화란? :: Machines do the work|기계가 일해요 ; Workers do more by hand|손으로 더 해요 ; The factory closes|공장이 닫아요 :: 처음에 돈이 들지만 하나당 비용이 줄 수 있어요.
#b27 1,2,3,4,10
> 만두를 다 만든 다음 맨 끝에서 터진 것을 골라내는 가게가 있고, 만드는 사람마다 자기 차례에 바로 확인하는 가게가 있어요. 앞의 것이 <b>품질 검사(QC)</b>, 뒤의 것이 <b>품질 보증(QA)</b>이에요.
> 처음부터 잘 만들면 버리는 게 줄어요. 낭비를 없애는 생각을 <b>린 생산</b>이라고 해요.
* QC는 끝에서 찾기, QA는 과정에서 막기.
* 린 생산 = 낭비(기다림, 불량, 남는 재고) 줄이기.
* Kaizen = 날마다 조금씩 좋게 고치기.
Q Checking products only at the end is called what? :: 맨 끝에서만 제품을 확인하는 것은? :: Quality control|품질 검사 ; Kaizen|지속적 개선 ; Benchmarking|비교하기 :: 끝에서 찾으면 이미 만든 것은 버려야 해요.
Q What does quality assurance try to do? :: 품질 보증이 하려는 일은? :: Prevent mistakes during the process|과정에서 실수를 막기 ; Find mistakes after the sale|판 다음 찾기 ; Raise the price|값 올리기 :: 미리 막는 것이 핵심이에요.
Q What does lean production reduce? :: 린 생산이 줄이는 것은? :: Waste|낭비 ; Customers|손님 ; Quality|품질 :: lean은 군살이 없다는 뜻이에요.
Q What is kaizen? :: Kaizen이란? :: Small improvements all the time|늘 조금씩 고치기 ; One big change every ten years|10년에 한 번 크게 바꾸기 ; Checking rivals’ prices|경쟁사 값 보기 :: 작은 개선을 계속해요.
Q Who is responsible for quality in TQM? :: TQM에서 품질을 책임지는 사람은? :: Everyone|모두 ; Only the inspector|검사원만 ; Only customers|손님만 :: T는 total, 모두예요.
Q 5 out of 100 cups are broken. What is the defect rate? :: 컵 100개 중 5개가 깨졌어요. 불량률은? :: 5% ; 95% ; 20% :: 5 ÷ 100 × 100이에요.
#b28 0,1,2,3,4
> 라면을 다 먹고 나서 주문하면 배송 이틀 동안 굶어요. 그래서 이틀치가 남았을 때 미리 주문하고, 혹시 늦을까 봐 두 봉지를 더 남겨 둬요.
> 주문하는 순간이 <b>재주문점</b>, 배송 이틀이 <b>lead time</b>, 비상용 두 봉지가 <b>안전 재고</b>예요. 가게의 창고도 이렇게 움직여요.
* Lead time = 주문하고 도착할 때까지의 시간.
* 재고가 너무 많으면 보관비, 너무 적으면 품절이 문제예요.
* JIT는 필요할 때 딱 맞춰 받기, JIC는 만약을 위해 쌓아 두기.
Q You order on Monday and it arrives on Thursday. What is the lead time? :: 월요일에 주문해 목요일에 왔어요. lead time은? :: 3 days|3일 ; 7 days|7일 ; 0 days|0일 :: 월요일에서 목요일까지 3일이에요.
Q Why do firms keep buffer stock? :: 안전 재고를 두는 까닭은? :: In case a delivery is late|배달이 늦을까 봐 ; To fill empty space|빈 곳을 채우려고 ; To pay more rent|월세를 더 내려고 :: 품절을 막는 비상용이에요.
Q What is a problem of too much stock? :: 재고가 너무 많을 때의 문제는? :: High storage costs|보관 비용이 커요 ; Shops run out of goods|물건이 없어요 ; Customers cannot buy|손님이 못 사요 :: 상하거나 유행이 지날 수도 있어요.
Q Materials arrive just when they are needed. What is this called? :: 재료가 필요할 때 딱 맞춰 와요. :: Just-in-time (JIT)|적시 생산 ; Just-in-case (JIC)|만약을 위한 재고 ; Overtrading|너무 빨리 커지기 :: 이름 그대로 딱 맞춰서예요.
Q What is one risk of JIT? :: JIT의 위험은? :: One late delivery stops production|배달 하나가 늦으면 생산이 멈춰요 ; The warehouse is too full|창고가 넘쳐요 ; There are too many workers|직원이 너무 많아요 :: 남겨 둔 것이 없으니까요.
Q A shop uses 10 bags a day. The lead time is 4 days and there is no buffer. When should it reorder? :: 하루 10봉지, 배송 4일, 안전 재고 없음. 몇 봉지일 때 주문할까요? :: At 40 bags|40봉지 ; At 10 bags|10봉지 ; At 4 bags|4봉지 :: 10 × 4 = 40이에요.
#b29 1,2,3,4,8
> 카페에 사람이 필요해요. 무슨 일인지 적고(직무 설명), 어떤 사람이면 좋은지 적고(자격 요건), 알리고, 면접해서 뽑아요. 첫날에는 커피 기계 쓰는 법을 가르쳐요.
> 그런데 두 달마다 그만둔다면 이 일을 계속 되풀이해야 해요. 그래서 뽑는 것만큼 <b>남게 하는 것</b>이 중요해요.
* 직무 설명은 <b>일</b>에 관한 것, 자격 요건은 <b>사람</b>에 관한 것.
* 일하면서 배우면 on-the-job, 밖에서 배우면 off-the-job.
* 이직률 = 한 해에 그만둔 사람 ÷ 평균 직원 수 × 100.
Q “Must have two years of experience.” Where does this go? :: "경력 2년 이상"은 어디에 쓸까요? :: Person specification|자격 요건 ; Job description|직무 설명 ; Income statement|손익계산서 :: 사람의 조건이에요.
Q “You will serve customers and clean tables.” Where does this go? :: "손님을 맞고 테이블을 닦는다"는? :: Job description|직무 설명 ; Person specification|자격 요건 ; Budget|예산 :: 할 일을 적은 거예요.
Q A new cook learns by working next to an old cook. What is this? :: 새 요리사가 선배 옆에서 일하며 배워요. :: On-the-job training|현장 교육 ; Off-the-job training|외부 교육 ; Dismissal|해고 :: 일하는 자리에서 배워요.
Q A firm fills a job with one of its own workers. What is this? :: 회사가 자기 직원으로 자리를 채웠어요. :: Internal recruitment|내부 모집 ; External recruitment|외부 모집 ; Outsourcing|외부 위탁 :: 이미 회사를 아는 사람이라 빨라요.
Q 4 people leave out of 40 in one year. What is the labour turnover? :: 40명 중 4명이 한 해에 그만뒀어요. 이직률은? :: 10% ; 4% ; 90% :: 4 ÷ 40 × 100이에요.
Q Why is high labour turnover a problem? :: 이직률이 높으면 왜 문제일까요? :: Hiring and training cost money|뽑고 가르치는 데 돈이 들어요 ; Workers know too much|직원이 너무 많이 알아요 ; There is no rent|월세가 없어요 :: 솜씨도 함께 떠나요.
#b7 0,1,2,3,5
> 알바를 고를 때 시급만 보나요? 처음에는 돈이 중요해요. 그런데 돈을 충분히 받아도 아무도 고맙다고 안 하고 배우는 것도 없으면 그만두고 싶어져요.
> 학자들은 사람을 움직이는 힘을 다르게 봤어요. Taylor는 <b>돈</b>, Mayo는 <b>관심</b>, Maslow는 <b>계단처럼 올라가는 욕구</b>, Herzberg는 <b>불만을 없애는 것과 신나게 하는 것은 다르다</b>고 했어요.
* Maslow: 아래의 욕구부터 채워야 위로 올라가요.
* Herzberg: 월급과 환경은 불만을 막고, 인정과 성취는 의욕을 만들어요.
* 돈이 아닌 방법: 더 의미 있는 일, 권한 주기, 팀으로 일하기.
Q According to Taylor, what motivates workers most? :: Taylor는 무엇이 가장 의욕을 준다고 했나요? :: Money|돈 ; Friends|친구 ; A nice office|좋은 사무실 :: 많이 만들수록 많이 주자고 했어요.
Q What is at the bottom of Maslow’s hierarchy? :: Maslow 계단의 맨 아래는? :: Basic needs, such as food|음식 같은 기본 욕구 ; Respect|존중 ; Self-actualisation|자아실현 :: 배고프면 다른 것이 안 보여요.
Q In Herzberg’s theory, pay is an example of what? :: Herzberg의 이론에서 월급은? :: A hygiene factor|위생 요인 ; A motivator|동기 요인 ; A leader|리더 :: 모자라면 불만이지만, 많다고 계속 신나지는 않아요.
Q In Herzberg’s theory, which one is a motivator? :: Herzberg의 동기 요인은? :: Recognition|인정받기 ; Clean toilets|깨끗한 화장실 ; Company rules|회사 규칙 :: 일 자체에서 오는 것이에요.
Q A worker gets £2 for each box. She packs 50 boxes. What is her pay? :: 상자 하나에 £2, 50상자를 쌌어요. 받는 돈은? :: £100 ; £52 ; £25 :: 2 × 50 = 100. 이것이 piece rate예요.
Q A boss lets workers make their own decisions. What is this? :: 직원이 스스로 결정하게 해요. :: Empowerment|권한 부여 ; Piece rate|성과급 ; Absenteeism|결근 :: 믿고 맡기는 거예요.
#b30 0,1,2,3,6
> 불이 났을 때 "어떻게 나갈지 투표합시다"라고 하는 리더는 곤란해요. 새 광고를 만들 때 "내 말대로만 해"라고 하는 리더도 곤란하죠.
> 혼자 정하는 <b>독재형</b>, 의견을 듣는 <b>민주형</b>, 맡겨 두는 <b>방임형</b>, 부모처럼 챙기는 <b>온정형</b>. 좋은 방식은 상황에 따라 달라요.
* Autocratic은 혼자, democratic은 함께, laissez-faire는 맡기기.
* Theory X는 "사람은 일을 싫어한다", Theory Y는 "사람은 일을 즐길 수 있다"는 생각이에요.
* 급하면 독재형, 창의적인 일이면 민주형이 어울릴 때가 많아요.
Q The boss decides alone and gives orders. Which style is it? :: 사장이 혼자 정하고 명령해요. :: Autocratic|독재적 ; Democratic|민주적 ; Laissez-faire|자유방임적 :: 빠르지만 의견이 묻혀요.
Q The boss asks everyone for ideas before deciding. Which style is it? :: 정하기 전에 모두의 의견을 물어요. :: Democratic|민주적 ; Autocratic|독재적 ; Paternalistic|온정주의적 :: 느리지만 의욕이 올라가요.
Q The boss gives a goal and leaves the team alone. Which style is it? :: 목표만 주고 팀에 맡겨요. :: Laissez-faire|자유방임적 ; Autocratic|독재적 ; Paternalistic|온정주의적 :: 솜씨 좋은 팀에 어울려요.
Q There is a fire in the building. Which style is best? :: 건물에 불이 났어요. 알맞은 방식은? :: Autocratic|독재적 ; Democratic|민주적 ; Laissez-faire|자유방임적 :: 빨리 정해야 해요.
Q “Workers are lazy and must be watched.” Which theory is it? :: "직원은 게을러서 지켜봐야 한다"는? :: Theory X|X이론 ; Theory Y|Y이론 ; Maslow’s theory|Maslow의 이론 :: X는 못 믿는 쪽이에요.
Q What does the contingency approach say? :: 상황에 맞추는 접근은 뭐라고 할까요? :: The best style depends on the situation|상황에 따라 좋은 방식이 다르다 ; One style is always best|언제나 하나가 최고다 ; Leaders are not needed|리더는 필요 없다 :: 시험에서 "it depends"를 쓰기 좋아요.
#b33 0,1,3,4,5
> 누군가 처음으로 접히는 화면을 만들었어요. <b>발명</b>이에요. 그 화면으로 사람들이 사는 휴대폰을 만들어 팔면 <b>혁신</b>이에요. 발명은 새로 만들기, 혁신은 쓰이게 만들기예요.
> 기업가는 이런 생각에 돈과 시간을 거는 사람이에요. 아무렇게나 거는 게 아니라, 잃을 것과 얻을 것을 따져 보고 걸어요.
* 기업가(entrepreneur) = 기회를 찾아 위험을 지고 사업을 시작하는 사람.
* 발명(invention)은 새로 만들기, 혁신(innovation)은 시장에서 쓰이게 하기.
* 특허(patent)는 발명을 남이 베끼지 못하게 지켜 줘요.
Q What does an entrepreneur do? :: 기업가가 하는 일은? :: Takes risks to start a business|위험을 지고 사업을 시작해요 ; Avoids every risk|모든 위험을 피해요 ; Only works for others|남의 일만 해요 :: 기회를 보고 스스로 시작해요.
Q Which one is process innovation? :: 공정 혁신은? :: A faster way to make cars|차를 더 빨리 만드는 방법 ; A new flying car|하늘을 나는 새 차 ; A new logo|새 로고 :: 만드는 방법이 새로워진 거예요.
Q Which one is product innovation? :: 제품 혁신은? :: A phone that folds|접히는 휴대폰 ; A new way to pack boxes|상자를 싸는 새 방법 ; A cheaper factory|더 싼 공장 :: 파는 물건이 새로워요.
Q What does a patent protect? :: 특허가 지키는 것은? :: An invention|발명 ; A song|노래 ; A shop’s rent|가게 월세 :: 노래와 글은 copyright가 지켜요.
Q A machine costs £1,000 and brings £500 a year. What is the payback period? :: 기계값 £1,000, 해마다 £500을 벌어요. 회수 기간은? :: 2 years|2년 ; 5 years|5년 ; 500 years|500년 :: 1,000 ÷ 500 = 2예요.
Q Why is innovation risky? :: 혁신이 위험한 까닭은? :: Customers may not buy it|손님이 안 살 수 있어서 ; It is always free|언제나 공짜라서 ; Rivals always help|경쟁자가 늘 도와서 :: 돈을 먼저 쓰고 결과는 나중에 알아요.
#b32 0,1,3,4,7
> 아침에 브라질 커피를 마시고, 베트남에서 만든 신발을 신고, 미국 회사의 앱을 켜요. 세상이 하나의 큰 시장처럼 이어진 것이 <b>세계화</b>예요.
> 기업은 물건을 보내거나(수출), 그 나라 회사와 손잡거나(합작), 직접 공장을 지어요. 깊이 들어갈수록 많이 벌 수 있지만 위험도 커져요. 그리고 지구와 사람까지 생각하는 것이 <b>지속 가능성</b>이에요.
* 다국적 기업(MNC) = 두 나라 이상에서 사업하는 회사.
* 해외로 가는 길: 수출 → 라이선스 → 합작 → 직접투자로 갈수록 돈과 위험이 커져요.
* 세 가지 성과(triple bottom line) = 사람, 지구, 이윤.
Q A firm has factories in five countries. What is it? :: 다섯 나라에 공장이 있는 회사는? :: A multinational company|다국적 기업 ; A sole trader|개인사업자 ; A charity shop|자선 가게 :: 여러 나라에서 사업해요.
Q What is the lowest-risk way to start selling abroad? :: 해외 판매를 시작하는 가장 덜 위험한 방법은? :: Exporting|수출 ; Building a factory|공장 짓기 ; Buying a foreign firm|외국 회사 사기 :: 우리나라에서 만들어 보내기만 해요.
Q Two firms from two countries create one new business together. What is this? :: 두 나라의 회사가 새 사업을 함께 만들었어요. :: A joint venture|합작 투자 ; A patent|특허 ; A tariff|관세 :: 비용과 위험, 지식을 나눠요.
Q A burger chain sells rice burgers in Korea. What is this? :: 버거 회사가 한국에서 라이스버거를 팔아요. :: Adaptation|현지화 ; Standardisation|표준화 ; Exporting|수출 :: 그 나라 입맛에 맞췄어요.
Q Which one is NOT in the triple bottom line? :: 세 가지 성과가 아닌 것은? :: Popularity|인기 ; People|사람 ; Planet|지구 :: 사람, 지구, 이윤이에요.
Q What does sustainability mean? :: 지속 가능성이란? :: Meeting needs without harming the future|미래를 해치지 않고 필요를 채우기 ; Making the most money now|지금 가장 많이 벌기 ; Never changing|절대 안 바꾸기 :: 다음 세대의 몫도 남겨요.
#b8 0,1,2,3,5
> 잘되는 떡볶이 가게가 더 커지고 싶어요. 같은 손님에게 더 팔기, 다른 동네에 가게 열기, 새 메뉴 만들기, 아예 옷 가게 열기. 뒤로 갈수록 모르는 일이 많아져 위험해요.
> 이 네 가지를 표로 만든 것이 <b>Ansoff 매트릭스</b>예요. 커지면 재료를 많이 사서 싸지는데, 이것을 <b>규모의 경제</b>라고 해요.
* 시장 침투가 가장 안전하고, 다각화가 가장 위험해요.
* 규모의 경제 = 많이 만들수록 하나당 비용이 내려가는 것.
* 스스로 크면 내부 성장, 다른 회사와 합치면 외부 성장이에요.
Q A café gives a loyalty card so old customers buy more coffee. What is this? :: 카페가 적립 카드로 단골에게 커피를 더 팔아요. :: Market penetration|시장 침투 ; Diversification|다각화 ; Market development|시장 개발 :: 같은 제품, 같은 시장이에요.
Q A firm sells its old product in a new country. What is this? :: 원래 제품을 새 나라에서 팔아요. :: Market development|시장 개발 ; Product development|제품 개발 ; Market penetration|시장 침투 :: 시장만 새로워요.
Q A phone company opens hotels. What is this? :: 휴대폰 회사가 호텔을 열어요. :: Diversification|다각화 ; Market penetration|시장 침투 ; Product development|제품 개발 :: 제품도 시장도 새로워서 가장 위험해요.
Q Two firms agree to become one. What is this? :: 두 회사가 하나가 되기로 했어요. :: A merger|합병 ; A takeover|인수 ; Organic growth|내부 성장 :: 서로 합의하면 merger, 한쪽이 사들이면 takeover예요.
Q A big firm buys sugar more cheaply because it buys a lot. What is this? :: 많이 사서 설탕을 싸게 사요. :: An economy of scale|규모의 경제 ; A diseconomy of scale|규모의 불경제 ; A loss leader|미끼 상품 :: 하나당 비용이 내려가요.
Q A plan has a 50% chance of £200 and a 50% chance of £0. What is the expected value? :: 50%는 £200, 50%는 £0. 기댓값은? :: £100 ; £200 ; £50 :: 0.5 × 200 + 0.5 × 0 = 100이에요.
#b34 0,1,2,4,6
> 문제가 "Define"이라고 했는데 반 쪽을 쓰면 시간을 잃어요. "Evaluate"라고 했는데 한 줄만 쓰면 점수를 잃어요. 문제의 <b>첫 단어</b>가 얼마나, 어떻게 쓸지 알려 줘요.
> 답은 네 층으로 쌓아요. 개념 쓰기 → 사례에 붙이기 → 까닭 잇기 → 판단하기. 점수가 큰 문제일수록 위층까지 올라가야 해요.
* 지시어를 먼저 읽고 점수를 봐요.
* Application = 사례의 이름과 숫자를 답에 넣는 것.
* Evaluate는 양쪽을 견준 다음 판단으로 끝내요.
Q What does “define” ask you to do? :: define은 무엇을 하라는 걸까요? :: Give the meaning|뜻을 써요 ; Give both sides|양쪽을 써요 ; Draw a graph|그래프를 그려요 :: 짧고 정확하게 뜻을 쓰면 돼요.
Q What does “explain” need? :: explain에 필요한 것은? :: Reasons|까닭 ; Only one word|한 단어 ; Only numbers|숫자만 :: because로 이어 보세요.
Q What must an “evaluate” answer have at the end? :: evaluate 답의 끝에 꼭 있어야 하는 것은? :: A judgement|판단 ; A joke|농담 ; A new topic|새로운 주제 :: 견준 다음 어느 쪽인지 정해요.
Q Which sentence uses the case? :: 사례를 쓴 문장은? :: Café Luna’s sales fell by 12%|카페 루나의 매출이 12% 줄었다 ; Sales can fall|매출은 줄 수 있다 ; Business is hard|사업은 어렵다 :: 이름과 숫자가 있어요.
Q A 2-mark question and a 12-mark question: which one needs more time? :: 2점 문제와 12점 문제, 시간이 더 필요한 것은? :: The 12-mark question|12점 문제 ; The 2-mark question|2점 문제 ; Both the same|똑같아요 :: 점수에 맞춰 시간을 나눠요.
Q In a calculation question, why should you show your workings? :: 계산 문제에서 풀이를 쓰는 까닭은? :: You can get marks even if the answer is wrong|답이 틀려도 점수를 받을 수 있어서 ; The examiner likes long answers|긴 답을 좋아해서 ; It is faster|더 빨라서 :: 과정에도 점수가 있어요.
`);

;
/* 화학의 쉬운 단계. 적는 법은 easybiz.js와 같다 */
easyAdd(`
#c1 0,1,2,3,8
> 원자를 운동장만큼 키우면 한가운데의 <b>핵</b>은 콩알만 해요. 그 콩알에 무게가 거의 다 들어 있고, 나머지 넓은 곳을 아주 가벼운 전자가 돌아다녀요.
> 콩알 안에는 양성자와 중성자가 있어요. <b>양성자의 수</b>가 원소의 이름표예요. 양성자가 6개면 무조건 탄소예요.
* 양성자는 +, 전자는 −, 중성자는 전하가 없어요.
* 원자 번호 = 양성자 수. 질량수 = 양성자 + 중성자.
* 동위원소 = 양성자 수는 같고 중성자 수가 다른 원자.
Q Which particle has a negative charge? :: 음전하를 가진 입자는? :: Electron|전자 ; Proton|양성자 ; Neutron|중성자 :: 양성자는 +, 중성자는 0이에요.
Q Where are the protons in an atom? :: 양성자는 원자의 어디에 있을까요? :: In the nucleus|핵 안 ; In the shells|껍질 ; Outside the atom|원자 바깥 :: 중성자와 함께 핵에 있어요.
Q An atom has 11 protons and 12 neutrons. What is its mass number? :: 양성자 11개, 중성자 12개. 질량수는? :: 23 ; 11 ; 12 :: 11 + 12 = 23이에요.
Q An atom has atomic number 8. How many protons does it have? :: 원자 번호가 8이면 양성자는? :: 8 ; 16 ; 4 :: 원자 번호가 곧 양성자 수예요.
Q What is different in two isotopes of carbon? :: 탄소의 두 동위원소에서 다른 것은? :: The number of neutrons|중성자 수 ; The number of protons|양성자 수 ; The name of the element|원소 이름 :: 양성자가 다르면 다른 원소예요.
Q A neutral atom has 6 protons. How many electrons does it have? :: 중성 원자의 양성자가 6개면 전자는? :: 6 ; 12 ; 0 :: +와 −의 수가 같아야 중성이에요.
#c2 0,1,2,6,5
> 원자들은 바깥 껍질을 채우고 싶어 해요. 방법은 셋이에요. 전자를 <b>주고받거나</b>(이온 결합), <b>나눠 갖거나</b>(공유 결합), 모두 내놓고 <b>함께 쓰거나</b>(금속 결합).
> 소금은 주고받은 것이고, 물은 나눠 가진 것이고, 숟가락은 함께 쓰는 것이에요.
* 금속 + 비금속 = 이온 결합. 비금속 + 비금속 = 공유 결합.
* 금속은 자유롭게 움직이는 전자 덕분에 전기가 통해요.
* 물이 끓을 때는 분자 <b>사이</b>의 힘만 끊어져요. 분자 자체는 안 부서져요.
Q Sodium gives an electron to chlorine. What type of bond forms? :: 나트륨이 염소에게 전자를 줘요. 어떤 결합일까요? :: Ionic|이온 결합 ; Covalent|공유 결합 ; Metallic|금속 결합 :: 주고받으면 이온 결합이에요.
Q In a covalent bond, what do atoms do with electrons? :: 공유 결합에서 전자는? :: Share them|나눠 가져요 ; Destroy them|없애요 ; Give all of them away|모두 줘요 :: 한 쌍을 함께 가져요.
Q Which substance has covalent bonds? :: 공유 결합이 있는 물질은? :: Water|물 ; Sodium chloride|염화나트륨 ; Copper|구리 :: H와 O는 둘 다 비금속이에요.
Q Why does copper conduct electricity? :: 구리에 전기가 통하는 까닭은? :: Its electrons can move freely|전자가 자유롭게 움직여서 ; Its atoms are very small|원자가 작아서 ; It is a liquid|액체라서 :: 자유 전자가 전하를 날라요.
Q What breaks when water boils? :: 물이 끓을 때 끊어지는 것은? :: Forces between molecules|분자 사이의 힘 ; O–H covalent bonds|O–H 공유 결합 ; The nucleus|핵 :: 수증기도 여전히 H₂O예요.
Q What is a lone pair? :: 비공유 전자쌍이란? :: Two electrons not used in a bond|결합에 안 쓴 전자 두 개 ; One proton|양성자 하나 ; Two atoms|원자 두 개 :: 혼자 남은 쌍이라 lone이에요.
#c3 0,1,4,5,9
> 달걀 12개를 한 다스라고 부르죠. 원자는 너무 작아서 훨씬 큰 묶음이 필요해요. 6.02 × 10²³개를 한 묶음으로 세고, <b>1몰</b>이라고 불러요.
> 탄소 1몰은 12 g, 물 1몰은 18 g이에요. 주기율표의 숫자에 g만 붙이면 한 묶음의 무게가 돼요. 그래서 저울로 개수를 셀 수 있어요.
* 몰 = 질량 ÷ 몰 질량.
* 반응식의 앞 숫자는 몇 묶음씩 만나는지 알려 줘요.
* 먼저 다 떨어지는 재료가 한계 반응물이에요.
Q What is a mole? :: 몰이란? :: A fixed number of particles|정해진 수의 입자 묶음 ; A type of atom|원자의 종류 ; A unit of heat|열의 단위 :: 다스처럼 묶음의 이름이에요.
Q The molar mass of water is 18 g/mol. How many moles are in 36 g? :: 물의 몰 질량은 18 g/mol. 36 g은 몇 몰일까요? :: 2 mol|2몰 ; 0.5 mol|0.5몰 ; 54 mol|54몰 :: 36 ÷ 18 = 2예요.
Q The molar mass of carbon is 12 g/mol. What is the mass of 3 mol? :: 탄소의 몰 질량은 12 g/mol. 3몰의 질량은? :: 36 g ; 4 g ; 15 g :: 12 × 3 = 36이에요.
Q 2H₂ + O₂ → 2H₂O. How many moles of H₂ react with 1 mol of O₂? :: O₂ 1몰과 반응하는 H₂는? :: 2 mol|2몰 ; 1 mol|1몰 ; 4 mol|4몰 :: 앞 숫자가 2 : 1이에요.
Q You have 10 slices of bread and 1 egg. Each sandwich needs 2 slices and 1 egg. What is limiting? :: 빵 10장과 달걀 1개. 샌드위치 하나에 빵 2장과 달걀 1개가 필요해요. 한계 재료는? :: The egg|달걀 ; The bread|빵 ; Nothing|없음 :: 달걀이 먼저 떨어져요.
Q You expect 10 g of product but get 8 g. What is the percentage yield? :: 10 g을 기대했는데 8 g을 얻었어요. 수득률은? :: 80% ; 18% ; 125% :: 8 ÷ 10 × 100이에요.
#c14 1,2,0,4,5
> 풍선을 손으로 누르면 작아져요. 뜨거운 차 안에 두면 커져요. 바람을 더 불어 넣어도 커져요. 기체의 법칙은 이 세 문장이 전부예요.
> 누르기는 <b>압력(P)</b>, 크기는 <b>부피(V)</b>, 뜨거움은 <b>온도(T)</b>, 바람의 양은 <b>몰(n)</b>이에요. 넷을 하나로 묶은 식이 PV = nRT예요.
* 압력이 커지면 부피는 작아져요(온도가 같을 때).
* 온도가 올라가면 부피는 커져요(압력이 같을 때).
* 온도는 꼭 켈빈(K): °C에 273을 더해요.
Q You press a gas at the same temperature. What happens to its volume? :: 온도는 그대로 두고 기체를 눌러요. 부피는? :: It decreases|줄어요 ; It increases|늘어요 ; It stays the same|그대로예요 :: 누르면 작아져요.
Q A balloon is heated at the same pressure. What happens? :: 압력은 그대로인데 풍선을 데워요. :: It gets bigger|커져요 ; It gets smaller|작아져요 ; It loses mass|가벼워져요 :: 입자가 빨라져 더 세게 밀어요.
Q What is 27 °C in kelvin? :: 27 °C는 몇 K일까요? :: 300 K ; 27 K ; 246 K :: 27 + 273 = 300이에요.
Q The pressure doubles at the same temperature. What happens to the volume? :: 온도는 같고 압력이 두 배예요. 부피는? :: It halves|절반이 돼요 ; It doubles|두 배가 돼요 ; It is unchanged|그대로예요 :: 압력과 부피는 반비례해요.
Q What causes gas pressure? :: 기체의 압력은 왜 생길까요? :: Particles hitting the walls|입자가 벽을 때려서 ; Particles sleeping|입자가 멈춰서 ; The colour of the gas|기체의 색 때문에 :: 수많은 입자가 쉬지 않고 두드려요.
Q In PV = nRT, what is n? :: PV = nRT에서 n은? :: Number of moles|몰의 수 ; Number of neutrons|중성자 수 ; Temperature|온도 :: n은 기체의 양이에요.
#c4 0,1,3,6,8
> 주스 가루를 물에 타요. 같은 물에 가루를 많이 넣으면 진하고, 같은 가루에 물을 많이 부으면 연해요. 이 진하기가 <b>농도</b>예요.
> 농도를 모르는 산이 있으면, 농도를 아는 염기를 조금씩 떨어뜨려 딱 중화되는 순간을 찾아요. 이게 <b>적정</b>이에요. 지시약의 색이 변하면 멈춰요.
* 농도 = 몰 ÷ 부피(dm³).
* 1 dm³ = 1000 cm³. cm³는 1000으로 나눠요.
* 물을 더 넣어도 녹아 있는 것의 몰은 그대로예요.
Q Salt dissolves in water. What is the solute? :: 소금이 물에 녹아요. 용질은? :: Salt|소금 ; Water|물 ; The glass|유리컵 :: 녹는 것이 용질, 녹이는 것이 용매예요.
Q 2 mol of a substance is in 4 dm³ of solution. What is the concentration? :: 4 dm³에 2몰이 녹아 있어요. 농도는? :: 0.5 mol/dm³ ; 8 mol/dm³ ; 2 mol/dm³ :: 2 ÷ 4 = 0.5예요.
Q What is 250 cm³ in dm³? :: 250 cm³는 몇 dm³일까요? :: 0.25 ; 2.5 ; 250,000 :: 1000으로 나눠요.
Q You add water to a solution. What happens to the concentration? :: 용액에 물을 더 넣으면 농도는? :: It decreases|낮아져요 ; It increases|높아져요 ; It stays the same|그대로예요 :: 같은 양이 더 넓게 퍼져요.
Q What does an indicator do in a titration? :: 적정에서 지시약이 하는 일은? :: Changes colour at the end point|종말점에서 색이 변해요 ; Makes the reaction faster|반응을 빠르게 해요 ; Heats the acid|산을 데워요 :: 멈출 때를 알려 줘요.
Q Which tool adds the solution drop by drop and shows the volume? :: 한 방울씩 넣으며 부피를 읽는 기구는? :: A burette|뷰렛 ; A beaker|비커 ; A thermometer|온도계 :: 꼭지가 달린 긴 눈금관이에요.
#c5 0,1,3,4,6
> 주기율표의 가로줄은 <b>주기</b>, 세로줄은 <b>족</b>이에요. 같은 세로줄의 원소는 바깥 전자 수가 같아서 가족처럼 비슷하게 행동해요.
> 원자들은 전자를 주고받기도 해요. 전자를 <b>잃으면 산화</b>, <b>얻으면 환원</b>. 한쪽이 주면 다른 쪽이 받으니까 둘은 늘 같이 일어나요.
* 오른쪽으로 가면 원자가 작아지고, 아래로 가면 커져요.
* OIL RIG: 산화는 잃기(Loss), 환원은 얻기(Gain).
* 산화수가 올라가면 산화, 내려가면 환원이에요.
Q What is a vertical column in the periodic table? :: 주기율표의 세로줄은? :: A group|족 ; A period|주기 ; A shell|껍질 :: 가로줄이 period예요.
Q An atom loses electrons. What is this? :: 원자가 전자를 잃었어요. :: Oxidation|산화 ; Reduction|환원 ; Neutralisation|중화 :: OIL: Oxidation Is Loss.
Q Na → Na⁺ + e⁻. What happens to sodium? :: 나트륨에 일어난 일은? :: It is oxidised|산화됐어요 ; It is reduced|환원됐어요 ; Nothing|아무 일 없음 :: 전자를 내놓았어요.
Q Which atom is bigger, sodium or potassium (below sodium)? :: 나트륨과 그 아래 칼륨 중 큰 것은? :: Potassium|칼륨 ; Sodium|나트륨 ; They are the same|같아요 :: 아래로 갈수록 껍질이 하나씩 늘어요.
Q What is the usual oxidation number of oxygen in compounds? :: 화합물에서 산소의 산화수는 보통? :: −2 ; +2 ; 0 :: 전자 두 개를 가져와요.
Q Chlorine is more reactive than bromine. What happens when Cl₂ meets Br⁻? :: 염소가 브로민보다 반응성이 커요. Cl₂가 Br⁻를 만나면? :: Chlorine pushes bromine out|염소가 브로민을 밀어내요 ; Nothing happens|아무 일 없어요 ; Both disappear|둘 다 사라져요 :: 힘센 쪽이 자리를 빼앗아요.
#c15 0,2,3,4,8
> 탐정이 하얀 가루의 정체를 알아내야 해요. 불꽃에 넣으니 벽돌색이면 칼슘이 있어요. 물에 녹여 질산은을 넣으니 하얀 앙금이 생기면 염화 이온이 있어요.
> 이렇게 색과 앙금으로 이온을 찾아요. 그리고 같은 족 안에서는 아래로 갈수록 성질이 차례로 변해요.
* 2족은 아래로 갈수록 더 잘 반응해요.
* 17족(할로젠)은 아래로 갈수록 <b>덜</b> 반응해요.
* 질산은 + 염화 이온 → 흰색, 브로민화 이온 → 크림색, 아이오딘화 이온 → 노란색.
Q What is a precipitate? :: 앙금이란? :: A solid formed in a solution|용액에서 생긴 고체 ; A gas|기체 ; A strong acid|강산 :: 녹지 않아 뿌옇게 가라앉아요.
Q Which halogen is the most reactive? :: 가장 반응성이 큰 할로젠은? :: Chlorine|염소 ; Bromine|브로민 ; Iodine|아이오딘 :: 셋 중 맨 위에 있어요.
Q Silver nitrate gives a white precipitate. Which ion is present? :: 질산은을 넣으니 흰 앙금이 생겨요. 어떤 이온일까요? :: Chloride|염화 이온 ; Iodide|아이오딘화 이온 ; Sodium|나트륨 이온 :: 흰색은 염화, 노란색은 아이오딘화예요.
Q An acid is added to a carbonate. What do you see? :: 탄산염에 산을 넣으면? :: Bubbles of CO₂|CO₂ 거품 ; A yellow solid|노란 고체 ; A flame|불꽃 :: 거품이 나는 것을 effervescence라고 해요.
Q Which group contains magnesium and calcium? :: 마그네슘과 칼슘은 몇 족일까요? :: Group 2|2족 ; Group 17|17족 ; Group 1|1족 :: 바깥 전자가 두 개예요.
Q What colour is the flame of sodium? :: 나트륨의 불꽃색은? :: Yellow|노란색 ; Green|초록색 ; Red|빨간색 :: 노란 가로등에도 나트륨을 썼어요.
#c6 0,1,2,3,6
> 과녁에 화살 다섯 발을 쐈어요. 모두 왼쪽 위 한곳에 모였다면 <b>정밀</b>하지만 <b>정확</b>하지는 않아요. 가운데를 둘러싸고 흩어졌다면 평균은 맞지만 정밀하지 않아요.
> 실험도 같아요. 몇 번 재서 서로 얼마나 가까운지(정밀)와 참값에 얼마나 가까운지(정확)를 따로 봐야 해요.
* 내가 바꾸는 것 = 독립 변인, 재는 것 = 종속 변인, 똑같이 두는 것 = 통제 변인.
* 우연 오차는 여러 번 재서 줄이고, 계통 오차는 기구나 방법을 고쳐야 해요.
* 튀는 값은 빼고 평균을 내요. 뺐다고 꼭 적어요.
Q You change the temperature and measure the time. What is the independent variable? :: 온도를 바꾸고 시간을 재요. 독립 변인은? :: Temperature|온도 ; Time|시간 ; The beaker|비커 :: 내가 일부러 바꾸는 것이에요.
Q In the same experiment, what is the dependent variable? :: 같은 실험에서 종속 변인은? :: Time|시간 ; Temperature|온도 ; The room|방 :: 재서 얻는 결과예요.
Q The results are 10.1, 10.2, 15.9, 10.0. Which one is anomalous? :: 튀는 값은? :: 15.9 ; 10.0 ; 10.2 :: 혼자만 멀리 있어요.
Q A balance always reads 0.5 g too high. What type of error is it? :: 저울이 늘 0.5 g 크게 나와요. 어떤 오차일까요? :: Systematic|계통 오차 ; Random|우연 오차 ; No error|오차 아님 :: 언제나 같은 쪽으로 틀려요.
Q How can you reduce random error? :: 우연 오차를 줄이려면? :: Repeat and take a mean|여러 번 재서 평균 내기 ; Measure only once|한 번만 재기 ; Guess the answer|답 짐작하기 :: 크고 작은 흔들림이 서로 지워져요.
Q Results are very close to the true value. What are they? :: 결과가 참값에 아주 가까워요. :: Accurate|정확한 ; Precise|정밀한 ; Anomalous|튀는 :: 참값에 가까우면 accurate예요.
#c7 1,0,7,3,4
> 손난로를 흔들면 뜨거워져요. 반응이 열을 밖으로 내보낸 거예요. <b>발열</b>이에요. 다친 곳에 대는 냉찜질 팩은 차가워져요. 열을 빨아들인 거예요. <b>흡열</b>이에요.
> 반응에서는 헌 결합을 끊고 새 결합을 만들어요. 끊을 때는 힘이 들고, 붙을 때는 에너지가 나와요. 어느 쪽이 큰지가 결과를 정해요.
* 발열은 ΔH가 음수, 흡열은 양수예요.
* 결합을 끊으면 흡열, 결합을 만들면 발열이에요.
* 활성화 에너지는 반응이 시작하려고 넘어야 할 언덕이에요.
Q A reaction makes the water hotter. What type is it? :: 반응이 물을 뜨겁게 해요. :: Exothermic|발열 ; Endothermic|흡열 ; Neutral|중성 :: ex-는 밖으로라는 뜻이에요.
Q What is the sign of ΔH for an exothermic reaction? :: 발열 반응의 ΔH 부호는? :: Negative|음수 ; Positive|양수 ; Always zero|언제나 0 :: 반응한 물질이 에너지를 잃었어요.
Q Breaking a bond is what type of process? :: 결합을 끊는 일은? :: Endothermic|흡열 ; Exothermic|발열 ; Free|에너지가 안 듦 :: 떼어 내려면 힘을 써야 해요.
Q Breaking bonds takes 500 kJ and making bonds gives 800 kJ. What is ΔH? :: 끊는 데 500 kJ가 들고 만들 때 800 kJ가 나와요. ΔH는? :: −300 kJ ; +300 kJ ; +1300 kJ :: 끊은 것 − 만든 것 = 500 − 800이에요.
Q What does Hess’s law say? :: 헤스의 법칙은? :: The route does not change the total ΔH|길이 달라도 전체 ΔH는 같다 ; Hot things are heavier|뜨거우면 무겁다 ; All reactions are fast|모든 반응은 빠르다 :: 산에 오르는 길이 달라도 높이는 같아요.
Q In q = mcΔT, what is ΔT? :: q = mcΔT에서 ΔT는? :: The change in temperature|온도 변화 ; The time|시간 ; The mass|질량 :: Δ는 변화를 뜻해요.
#c8 0,1,2,3,10
> 복잡한 복도에서 사람들이 부딪혀요. 사람이 많으면 더 자주, 빨리 걸으면 더 세게 부딪혀요. 살짝 스치면 아무 일도 없지만 세게 부딪히면 가방이 떨어져요.
> 반응도 그래요. 입자가 <b>충분히 세게</b> 부딪혀야 반응이 일어나요. 그 세기가 활성화 에너지예요.
* 반응하려면 부딪혀야 하고, 충분한 에너지와 맞는 방향이 필요해요.
* 농도, 온도, 표면적이 커지면 빨라져요.
* 촉매는 활성화 에너지가 낮은 다른 길을 열어 줘요. 자신은 없어지지 않아요.
Q Which one dissolves faster in acid? :: 산에서 더 빨리 반응하는 것은? :: Powder|가루 ; One big piece|큰 덩어리 ; They are the same|같아요 :: 닿는 넓이(표면적)가 커요.
Q What happens to the rate when the temperature rises? :: 온도가 올라가면 속도는? :: It increases|빨라져요 ; It decreases|느려져요 ; It becomes zero|0이 돼요 :: 더 많은 입자가 언덕을 넘어요.
Q What does a catalyst lower? :: 촉매가 낮추는 것은? :: Activation energy|활성화 에너지 ; Temperature|온도 ; The mass of product|생성물의 질량 :: 더 쉬운 길을 만들어요.
Q Is a catalyst used up in the reaction? :: 촉매는 반응에서 없어지나요? :: No|아니요 ; Yes, all of it|네, 모두 ; Yes, half of it|네, 절반 :: 끝나면 그대로 남아 있어요.
Q Why does a higher concentration give a faster rate? :: 농도가 크면 왜 빠를까요? :: Particles collide more often|더 자주 부딪혀서 ; Particles are lighter|입자가 가벼워서 ; Bonds disappear|결합이 사라져서 :: 같은 공간에 입자가 많아요.
Q 20 cm³ of gas is made in 10 s. What is the average rate? :: 10초에 기체 20 cm³가 나왔어요. 평균 속도는? :: 2 cm³/s ; 200 cm³/s ; 0.5 cm³/s :: 20 ÷ 10 = 2예요.
#c9 0,1,2,5,9
> 내려오는 에스컬레이터를 같은 속도로 거꾸로 올라가면 제자리에 있는 것처럼 보여요. 멈춘 게 아니라 <b>두 움직임이 똑같은</b> 거예요.
> 되돌아갈 수 있는 반응도 이래요. 앞으로 가는 속도와 뒤로 가는 속도가 같아지면 양이 더 안 변해요. 이게 <b>동적 평형</b>이에요. 방해를 받으면 그 방해를 줄이는 쪽으로 움직여요.
* 평형 = 앞뒤 속도가 같음. 양이 같다는 뜻은 아니에요.
* 르샤틀리에: 바꾼 것을 줄이는 쪽으로 옮겨 가요.
* 촉매는 평형에 빨리 가게 할 뿐, 위치는 안 바꿔요.
Q What does ⇌ mean? :: ⇌는 무슨 뜻일까요? :: The reaction can go both ways|양쪽으로 갈 수 있다 ; The reaction is very fast|아주 빠르다 ; The reaction is finished|끝났다 :: 가역 반응의 표시예요.
Q At equilibrium, how do the forward and reverse rates compare? :: 평형에서 앞뒤 속도는? :: They are equal|같아요 ; Forward is faster|앞이 빨라요 ; Both are zero|둘 다 0이에요 :: 멈춘 게 아니라 같은 거예요.
Q You add more reactant. Which way does the equilibrium shift? :: 반응물을 더 넣으면 평형은? :: To the right|오른쪽 ; To the left|왼쪽 ; It does not move|그대로 :: 늘어난 반응물을 줄이려고 해요.
Q The forward reaction is exothermic. You raise the temperature. Which way does it shift? :: 정반응이 발열이에요. 온도를 올리면? :: To the left|왼쪽 ; To the right|오른쪽 ; It does not move|그대로 :: 열을 쓰는 흡열 쪽으로 가요.
Q N₂ + 3H₂ ⇌ 2NH₃ (gases). High pressure favours which side? :: 압력을 높이면 어느 쪽이 유리할까요? :: The side with fewer gas moles (NH₃)|기체 몰이 적은 쪽 (NH₃) ; The side with more gas moles|기체 몰이 많은 쪽 ; Neither|둘 다 아님 :: 4몰에서 2몰로 줄어드는 쪽이에요.
Q What does a catalyst do to an equilibrium? :: 촉매는 평형에 무엇을 할까요? :: It is reached faster|더 빨리 도달해요 ; It gives more product|생성물이 늘어요 ; It stops the reaction|반응을 멈춰요 :: 양쪽을 똑같이 빠르게 해요.
#c10 0,1,2,6,5
> 레몬은 시고 비누는 미끌미끌해요. 레몬은 <b>산</b>, 비누는 <b>염기</b>예요. 화학에서는 H⁺(양성자)라는 공을 던지는 쪽이 산, 받는 쪽이 염기예요.
> pH는 0에서 14쯤까지의 자예요. 7이 가운데(중성)이고, 작을수록 산성이 세요. 한 칸이 <b>열 배</b> 차이예요.
* 산은 H⁺를 주고, 염기는 H⁺를 받아요.
* pH 7보다 작으면 산성, 크면 염기성(25 °C).
* 강산은 거의 다 갈라지고, 약산은 조금만 갈라져요.
Q A solution has pH 2. What is it? :: pH가 2인 용액은? :: Acidic|산성 ; Neutral|중성 ; Alkaline|염기성 :: 7보다 작아요.
Q What does an acid give? :: 산이 주는 것은? :: H⁺ ions|H⁺ 이온 ; Electrons only|전자만 ; Neutrons|중성자 :: 양성자를 주는 쪽이에요.
Q Acid + alkali → salt + ? :: 산 + 알칼리 → 염 + ? :: Water|물 ; Oxygen|산소 ; Hydrogen gas|수소 기체 :: 중화 반응이에요. H⁺ + OH⁻ → H₂O.
Q How much more H⁺ is in pH 3 than in pH 4? :: pH 3은 pH 4보다 H⁺가 몇 배일까요? :: 10 times|10배 ; 2 times|2배 ; The same|같음 :: pH 한 칸이 열 배예요.
Q What is a weak acid? :: 약산이란? :: Only a few molecules split into ions|분자 몇 개만 이온으로 갈라져요 ; An acid with a lot of water|물이 많은 산 ; An acid at low temperature|차가운 산 :: 묽은 것과 약한 것은 달라요.
Q What does a buffer solution do? :: 완충 용액이 하는 일은? :: Keeps the pH almost the same|pH를 거의 그대로 지켜요 ; Makes the pH zero|pH를 0으로 만들어요 ; Changes colour|색을 바꿔요 :: 산이나 염기를 조금 넣어도 잘 버텨요.
#c16 1,4,5,6,2
> 레몬에 구리 조각과 아연 조각을 꽂으면 작은 전구가 켜질 수 있어요. 아연이 전자를 더 쉽게 내놓아서, 전자가 전선을 따라 구리 쪽으로 달려가요. 이게 <b>전지</b>예요.
> 거꾸로 전기를 넣어서 물질을 떼어 낼 수도 있어요. 이것이 <b>전기분해</b>예요. 전지는 반응으로 전기를, 전기분해는 전기로 반응을 만들어요.
* 전자는 전선을 따라 산화되는 쪽에서 환원되는 쪽으로 가요.
* 산화 전극 = anode, 환원 전극 = cathode. (An Ox, Red Cat)
* 전기분해에서는 양이온이 음극으로 가요.
Q What does a battery turn chemical energy into? :: 전지는 화학 에너지를 무엇으로 바꿀까요? :: Electrical energy|전기 에너지 ; Sound|소리 ; Mass|질량 :: 반응에서 나온 전자가 흘러요.
Q What happens at the anode? :: 산화 전극(anode)에서 일어나는 일은? :: Oxidation|산화 ; Reduction|환원 ; Freezing|얼기 :: An Ox라고 외워요.
Q What happens at the cathode? :: 환원 전극(cathode)에서 일어나는 일은? :: Reduction|환원 ; Oxidation|산화 ; Boiling|끓기 :: Red Cat이라고 외워요.
Q In electrolysis, where do positive ions go? :: 전기분해에서 양이온은 어디로 갈까요? :: To the negative electrode|음극으로 ; To the positive electrode|양극으로 ; They do not move|안 움직여요 :: 반대 전하끼리 끌려요.
Q Why must an electrolyte be molten or in solution? :: 전해질은 왜 녹아 있어야 할까요? :: So the ions can move|이온이 움직일 수 있게 ; So it is pretty|예쁘라고 ; So electrons disappear|전자가 사라지게 :: 고체에서는 이온이 묶여 있어요.
Q What does the salt bridge do? :: 염다리가 하는 일은? :: Lets ions move to complete the circuit|이온이 지나가 회로를 이어요 ; Carries water only|물만 날라요 ; Stops the reaction|반응을 멈춰요 :: 양쪽의 전하 균형을 맞춰요.
#c11 0,1,3,5,8
> 탄소는 팔이 네 개인 레고예요. 서로 길게 이어지고, 가지도 치고, 고리도 만들어요. 남은 팔은 대개 수소가 잡아요. 이렇게 탄소와 수소로만 된 것이 <b>탄화수소</b>예요.
> 팔을 하나씩만 잡으면 알케인(얌전한 쪽), 탄소끼리 두 팔로 잡으면 알켄(반응을 잘하는 쪽)이에요.
* 탄소는 언제나 결합이 네 개예요.
* 알케인은 단일 결합만(포화), 알켄은 C=C가 있어요(불포화).
* 브로민수의 색이 없어지면 알켄이에요.
Q How many bonds does a carbon atom form? :: 탄소는 결합을 몇 개 만들까요? :: 4 ; 2 ; 6 :: 팔이 네 개예요.
Q Which elements are in a hydrocarbon? :: 탄화수소에 들어 있는 원소는? :: Carbon and hydrogen only|탄소와 수소만 ; Carbon and oxygen|탄소와 산소 ; Hydrogen and nitrogen|수소와 질소 :: 이름 그대로예요.
Q What does an alkene have that an alkane does not? :: 알켄에만 있는 것은? :: A C=C double bond|C=C 이중 결합 ; A hydrogen atom|수소 원자 ; A carbon atom|탄소 원자 :: 그래서 불포화라고 해요.
Q Bromine water is shaken with an alkene. What do you see? :: 브로민수를 알켄과 섞으면? :: The orange colour disappears|주황색이 사라져요 ; It turns blue|파래져요 ; Nothing happens|변화 없어요 :: 브로민이 이중 결합에 붙어요.
Q Two compounds have the same molecular formula but different structures. What are they? :: 분자식은 같고 구조가 달라요. :: Isomers|이성질체 ; Isotopes|동위원소 ; Polymers|고분자 :: iso는 같다는 뜻이에요.
Q Many small alkene molecules join together. What forms? :: 작은 알켄 분자가 많이 이어지면? :: A polymer|고분자 ; An acid|산 ; A metal|금속 :: poly는 많다는 뜻이에요. 비닐봉지가 이렇게 생겨요.
#c17 0,1,2,3,4
> 의자에 Br이 앉아 있어요. 전자가 많은 OH⁻가 와서 그 자리를 차지하고 Br을 밀어내요. 자리를 바꾸었으니 <b>치환</b>이에요. 때로는 앉지 않고 옆의 H를 떼어 가서 이중 결합이 생겨요. 이건 <b>제거</b>예요.
> 전자쌍이 어디서 어디로 가는지 그리는 굽은 화살표가 이 이야기를 보여 줘요.
* 친핵체 = 전자쌍을 주며 다가오는 것(OH⁻, CN⁻, NH₃).
* 굽은 화살표는 전자쌍에서 시작해 가는 곳을 가리켜요.
* 물에 녹인 NaOH면 치환, 에탄올에 녹인 뜨거운 NaOH면 제거가 주로 일어나요.
Q In substitution, what happens to the halogen? :: 치환에서 할로젠은? :: It is replaced|다른 것으로 바뀌어요 ; It becomes carbon|탄소가 돼요 ; It doubles|두 배가 돼요 :: 자리를 내줘요.
Q What does a curly arrow show? :: 굽은 화살표가 보여 주는 것은? :: The movement of an electron pair|전자쌍의 이동 ; The movement of the whole molecule|분자의 이동 ; The time|시간 :: 시작점은 전자가 있는 곳이에요.
Q Which one is a nucleophile? :: 친핵체는? :: OH⁻ ; H⁺ ; Na⁺ :: 줄 수 있는 전자쌍이 있어요.
Q What forms in an elimination reaction of a halogenoalkane? :: 할로젠화 알케인의 제거 반응에서 생기는 것은? :: An alkene|알켄 ; An alkane|알케인 ; A metal|금속 :: H와 할로젠이 빠지고 C=C가 생겨요.
Q Which bond is the weakest? :: 가장 약한 결합은? :: C–I ; C–F ; C–Cl :: 아이오딘이 커서 결합이 길고 약해요. 그래서 가장 빨리 반응해요.
Q What do CFCs damage? :: CFC가 해치는 것은? :: The ozone layer|오존층 ; The Moon|달 ; Iron bridges|철교 :: 염소 라디칼이 오존을 계속 부숴요.
#c12 0,1,2,3,9
> 와인 뚜껑을 오래 열어 두면 시큼한 식초가 돼요. 에탄올이 공기에 산화되어 에탄산이 된 거예요. 유기화학은 이렇게 한 역에서 다른 역으로 가는 <b>노선도</b>예요.
> 1차 알코올은 알데하이드역을 지나 카복실산역까지 가요. 2차는 케톤역이 종점이에요. 3차는 이 노선에 못 타요. 산과 알코올이 만나면 향기로운 에스터가 돼요.
* 1차 알코올 → 알데하이드 → 카복실산. 2차 알코올 → 케톤.
* 3차 알코올은 쉽게 산화되지 않아요.
* 카복실산 + 알코올 ⇌ 에스터 + 물.
Q What group do alcohols have? :: 알코올의 작용기는? :: –OH ; –COOH ; –Br :: 이름이 -ol로 끝나요.
Q A secondary alcohol is oxidised. What forms? :: 2차 알코올이 산화되면? :: A ketone|케톤 ; A carboxylic acid|카복실산 ; An alkane|알케인 :: 케톤이 종점이에요.
Q Which alcohol is not easily oxidised? :: 쉽게 산화되지 않는 알코올은? :: Tertiary|3차 ; Primary|1차 ; Secondary|2차 :: OH가 붙은 탄소에 떼어 낼 H가 없어요.
Q Which compounds often smell like fruit? :: 과일 향이 나는 것이 많은 물질은? :: Esters|에스터 ; Metals|금속 ; Salts|염 :: 바나나 향, 파인애플 향이 에스터예요.
Q Carboxylic acid + alcohol → ester + ? :: 카복실산 + 알코올 → 에스터 + ? :: Water|물 ; Oxygen|산소 ; Chlorine|염소 :: 두 분자가 붙으면서 물이 빠져요.
Q How do yeast cells make ethanol? :: 효모가 에탄올을 만드는 방법은? :: Fermentation|발효 ; Distillation|증류 ; Cracking|크래킹 :: 포도당을 에탄올과 CO₂로 바꿔요.
#c18 0,1,2,3,5
> 범인을 찾는 탐정이 셋이에요. 첫째는 <b>몸무게</b>를 재요(질량 분석). 둘째는 <b>옷차림</b>을 봐요(적외선, 작용기). 셋째는 <b>집의 구조</b>를 그려요(NMR, 수소의 자리).
> 한 명만으로는 확실하지 않아요. 세 사람의 말을 맞춰 봐야 분자의 정체가 드러나요.
* 질량 분석: 분자 이온 봉우리의 m/z가 분자량이에요.
* 적외선: 1700쯤의 뾰족한 봉우리는 C=O, 3200–3600의 넓은 봉우리는 알코올 O–H.
* ¹H NMR: 봉우리 무리의 수 = 서로 다른 수소의 종류 수.
Q Which technique tells you the molecular mass? :: 분자량을 알려 주는 방법은? :: Mass spectrometry|질량 분석법 ; Infrared spectroscopy|적외선 분광법 ; Titration|적정 :: 이름에 mass가 있어요.
Q The molecular ion peak is at m/z 46. What is the Mᵣ? :: 분자 이온 봉우리가 m/z 46에 있어요. Mᵣ은? :: 46 ; 23 ; 92 :: 그대로 읽으면 돼요.
Q What does infrared spectroscopy mainly show? :: 적외선 분광법이 주로 보여 주는 것은? :: Functional groups|작용기 ; The price|가격 ; The colour|색 :: 결합마다 흡수하는 자리가 달라요.
Q A strong peak is near 1700 cm⁻¹. Which bond is present? :: 1700 cm⁻¹ 근처에 센 봉우리가 있어요. :: C=O ; C–C ; O–H :: 가장 먼저 찾아볼 봉우리예요.
Q A ¹H NMR spectrum has three groups of peaks. What does it mean? :: ¹H NMR의 봉우리 무리가 셋이에요. :: Three types of hydrogen|수소가 세 종류 ; Three carbon atoms only|탄소가 딱 세 개 ; Three molecules|분자가 세 개 :: 환경이 다른 수소의 수예요.
Q What do pieces of a broken molecule make in a mass spectrum? :: 분자가 부서진 조각이 만드는 것은? :: Fragment peaks|조각 봉우리 ; Bubbles|거품 ; Heat|열 :: 조각의 질량으로 구조를 짐작해요.
#c13 0,1,2,3,4
> 라면을 끓이기 전에도 우리는 생각해요. 불은 뜨겁다(위험 요소), 데일 수 있다(위험), 장갑을 낀다(예방). 실험실에서는 이것을 표로 적어요. <b>위험성 평가</b>예요.
> 보고서는 요리책과 비슷해요. 무엇을 알고 싶었나, 어떻게 했나, 무엇이 나왔나, 왜 그런가, 다음에는 무엇을 고칠까. 이 순서만 지키면 뼈대가 서요.
* Hazard는 해로울 수 있는 것, risk는 그 일이 일어날 가능성이에요.
* 순서: 목적 → 방법 → 결과 → 논의 → 결론 → 참고문헌.
* 남의 글을 썼으면 출처를 꼭 적어요.
Q What does “flammable” mean? :: flammable의 뜻은? :: It catches fire easily|불이 잘 붙어요 ; It is safe to drink|마셔도 돼요 ; It is very cold|아주 차가워요 :: 불꽃 가까이 두면 안 돼요.
Q A chemical gives off toxic gas. Where should you use it? :: 독한 기체가 나오는 물질은 어디서 써야 할까요? :: In a fume cupboard|후드 안 ; In the corridor|복도 ; Near a flame|불꽃 옆 :: 기체를 밖으로 빼내요.
Q Which section says how the experiment was done? :: 실험을 어떻게 했는지 쓰는 부분은? :: Method|방법 ; Results|결과 ; References|참고문헌 :: 다른 사람이 똑같이 따라 할 수 있게 써요.
Q Which section explains what the results mean? :: 결과의 뜻을 풀이하는 부분은? :: Discussion|논의 ; Method|방법 ; Title|제목 :: "왜 이렇게 나왔을까"를 써요.
Q How can you make an impure solid purer? :: 불순한 고체를 깨끗하게 하는 방법은? :: Recrystallisation|재결정 ; Adding dirt|흙 넣기 ; Weighing it|무게 재기 :: 뜨거운 용매에 녹였다가 천천히 식혀요.
Q Why do we write a reference list? :: 참고문헌을 쓰는 까닭은? :: To show where the ideas came from|어디서 온 생각인지 보이려고 ; To make the report longer|길게 하려고 ; To hide the source|출처를 숨기려고 :: 안 쓰면 표절이 될 수 있어요.
`);

;
/* 생물의 쉬운 단계. 적는 법은 easybiz.js와 같다 */
easyAdd(`
#bi1 0,1,2,6,8
> 구슬을 실에 꿰면 목걸이가 돼요. 구슬 하나가 <b>단량체</b>, 목걸이가 <b>중합체</b>예요. 포도당 구슬을 꿰면 녹말, 아미노산 구슬을 꿰면 단백질이에요.
> 구슬을 이을 때는 물이 하나 빠져나와요(축합). 끊을 때는 물을 하나 넣어요(가수분해). 밥을 먹고 소화하는 것이 바로 물을 넣어 끊는 일이에요.
* 축합 = 물이 빠지며 붙기, 가수분해 = 물을 넣어 끊기.
* 녹말은 포도당, 단백질은 아미노산으로 만들어요.
* 단백질은 접힌 모양이 하는 일을 정해요.
Q What is the monomer of a protein? :: 단백질의 단량체는? :: Amino acid|아미노산 ; Glucose|포도당 ; Water|물 :: 아미노산 구슬을 꿴 목걸이예요.
Q What is the monomer of starch? :: 녹말의 단량체는? :: Glucose|포도당 ; Amino acid|아미노산 ; Fatty acid|지방산 :: 녹말은 포도당을 저장하는 방법이에요.
Q What is released when two monomers join by condensation? :: 축합으로 두 단량체가 붙을 때 나오는 것은? :: Water|물 ; Oxygen|산소 ; Light|빛 :: 반대로 가수분해는 물을 써요.
Q Iodine turns blue-black. What is present? :: 아이오딘이 청남색으로 변했어요. 무엇이 있을까요? :: Starch|녹말 ; Protein|단백질 ; Fat|지방 :: 녹말 검사예요.
Q Biuret solution turns purple. What is present? :: 뷰렛 용액이 보라색이 됐어요. :: Protein|단백질 ; Starch|녹말 ; Water|물 :: 단백질 검사예요.
Q What does a phospholipid help to build? :: 인지질이 만드는 것은? :: Cell membranes|세포막 ; Bones|뼈 ; Hair|머리카락 :: 머리는 물을 좋아하고 꼬리는 싫어해서 두 줄로 서요.
#bi15 0,1,3,4,2
> 물방울이 동글동글하게 뭉치는 까닭은 물 분자가 작은 자석처럼 서로 끌기 때문이에요. 이 끄는 힘 덕분에 나무 꼭대기까지 물이 올라가고, 바다의 온도가 천천히 변해요.
> DNA는 꼬인 사다리예요. 가로대는 늘 정해진 짝끼리만 만나요. A는 T와, G는 C와 짝이에요.
* 물 분자끼리는 수소 결합으로 서로 끌어요.
* DNA의 짝: A–T, G–C.
* 뉴클레오타이드 = 당 + 인산 + 염기.
Q In DNA, which base pairs with A? :: DNA에서 A의 짝은? :: T ; G ; C :: A–T, G–C예요.
Q In DNA, which base pairs with G? :: DNA에서 G의 짝은? :: C ; A ; T :: G와 C가 짝이에요.
Q Why is water a good solvent? :: 물이 좋은 용매인 까닭은? :: Its molecules are polar|분자가 극성이라서 ; It is blue|파래서 ; It is heavy|무거워서 :: 이온과 극성 물질을 둘러싸요.
Q Water molecules stick to each other. What is this called? :: 물 분자끼리 달라붙는 것은? :: Cohesion|응집력 ; Diffusion|확산 ; Digestion|소화 :: 나무 속의 물기둥이 안 끊기는 까닭이에요.
Q What does a nucleotide contain? :: 뉴클레오타이드에 들어 있는 것은? :: Sugar, phosphate and base|당, 인산, 염기 ; Only sugar|당만 ; Amino acids|아미노산 :: 셋이 한 벌이에요.
Q A DNA sample has 30% A. How much T does it have? :: DNA의 A가 30%예요. T는? :: 30% ; 20% ; 70% :: 짝이니까 양이 같아요.
#bi2 0,1,5,6,8
> 자물쇠에는 맞는 열쇠만 들어가요. <b>효소</b>에도 홈(활성 부위)이 있어서 모양이 맞는 물질(기질)만 들어가요. 들어오면 살짝 감싸 쥐고 반응을 빠르게 해 줘요.
> 달걀을 삶으면 하얗게 굳죠. 단백질의 모양이 망가진 거예요. 효소도 단백질이라 너무 뜨거우면 홈의 모양이 변해서 일을 못 해요. 이것이 <b>변성</b>이에요.
* 효소는 반응을 빠르게 하고, 자신은 없어지지 않아요.
* 활성 부위의 모양에 맞는 기질만 붙어요.
* 너무 뜨거우면 변성돼요. 차가우면 느려질 뿐이에요.
Q What is the job of an enzyme? :: 효소가 하는 일은? :: To speed up a reaction|반응을 빠르게 하기 ; To store fat|지방 저장하기 ; To carry oxygen|산소 나르기 :: 몸속의 촉매예요.
Q Where does the substrate bind? :: 기질이 붙는 곳은? :: The active site|활성 부위 ; The nucleus|핵 ; The cell wall|세포벽 :: 모양이 꼭 맞는 홈이에요.
Q What happens to an enzyme at a very high temperature? :: 아주 높은 온도에서 효소는? :: It is denatured|변성돼요 ; It works faster for ever|계속 더 빨라져요 ; It becomes a sugar|당이 돼요 :: 활성 부위의 모양이 변해요.
Q Why is an enzyme slow at 5 °C? :: 5 °C에서 효소가 느린 까닭은? :: Molecules move slowly|분자가 천천히 움직여서 ; It is denatured|변성돼서 ; It is used up|다 써서 :: 다시 데우면 빨라져요. 변성이 아니에요.
Q A competitive inhibitor blocks what? :: 경쟁적 저해제가 막는 것은? :: The active site|활성 부위 ; The blood|피 ; The membrane|막 :: 기질과 비슷하게 생겨서 자리를 먼저 차지해요.
Q Can one enzyme be used many times? :: 효소 하나를 여러 번 쓸 수 있나요? :: Yes|네 ; No, only once|아니요, 한 번만 ; Only at night|밤에만 :: 반응이 끝나면 그대로 나와요.
#bi3 1,2,3,4,9
> 세포는 작은 도시예요. 시청(핵)에 설계도가 있고, 발전소(미토콘드리아)가 에너지를 만들고, 공장(리보솜)이 단백질을 만들고, 우체국(골지체)이 포장해서 보내요.
> 세균은 방이 하나뿐인 원룸이에요. 핵이라는 방이 따로 없어요. 바이러스는 혼자서는 아무것도 못 하는 USB 같아요. 다른 세포에 꽂혀야 복사돼요.
* 진핵세포에는 핵이 있고, 원핵세포(세균)에는 없어요.
* 미토콘드리아 = 유산소 호흡으로 ATP, 리보솜 = 단백질.
* 식물 세포에는 세포벽, 엽록체, 큰 액포가 더 있어요.
Q Which organelle contains the DNA of an animal cell? :: 동물 세포의 DNA가 주로 있는 곳은? :: The nucleus|핵 ; The ribosome|리보솜 ; The Golgi apparatus|골지체 :: 설계도가 있는 시청이에요.
Q Where are proteins made? :: 단백질을 만드는 곳은? :: Ribosomes|리보솜 ; The cell wall|세포벽 ; Vacuoles|액포 :: 작은 공장이에요.
Q Which organelle makes most of the ATP in aerobic respiration? :: 유산소 호흡에서 ATP를 주로 만드는 곳은? :: The mitochondrion|미토콘드리아 ; The nucleus|핵 ; The cell wall|세포벽 :: 도시의 발전소예요.
Q Which cell has no nucleus? :: 핵이 없는 세포는? :: A bacterium|세균 ; A leaf cell|잎 세포 ; A liver cell|간세포 :: 원핵세포예요. DNA는 세포질에 있어요.
Q What does a plant cell have that an animal cell does not? :: 식물 세포에만 있는 것은? :: A cell wall|세포벽 ; A nucleus|핵 ; A membrane|막 :: 셀룰로스로 된 단단한 벽이에요.
Q What does a virus need to reproduce? :: 바이러스가 늘어나려면? :: A living host cell|살아 있는 숙주 세포 ; Sunlight|햇빛 ; Soil|흙 :: 혼자서는 복사하지 못해요.
#bi16 0,1,2,5,9
> 두꺼운 붓으로는 작은 글씨를 못 써요. 빛으로 보는 현미경도 그래요. 빛이라는 붓이 굵어서 아주 작은 것 둘은 하나로 뭉쳐 보여요. 전자는 훨씬 가는 붓이라 더 자세히 보여요.
> 크게 보이는 것(배율)과 또렷하게 나뉘어 보이는 것(해상도)은 달라요. 흐린 사진을 확대하면 큰 흐린 사진이 될 뿐이에요.
* 배율 = 그림의 크기 ÷ 실제 크기.
* 해상도 = 가까운 두 점을 둘로 볼 수 있는 힘.
* 전자 현미경은 더 자세하지만 살아 있는 것은 못 봐요.
Q What is resolution? :: 해상도란? :: Seeing two close points as separate|가까운 두 점을 따로 보는 힘 ; Making the image bigger|그림을 크게 하기 ; The colour of the image|그림의 색 :: 크게 하는 것은 magnification이에요.
Q An image is 50 mm long. The real object is 0.5 mm. What is the magnification? :: 그림은 50 mm, 실제는 0.5 mm. 배율은? :: ×100 ; ×25 ; ×10 :: 50 ÷ 0.5 = 100이에요.
Q How many micrometres are in 1 mm? :: 1 mm는 몇 µm일까요? :: 1000 ; 100 ; 10 :: 천 배씩이에요.
Q Which microscope has the best resolution? :: 해상도가 가장 좋은 것은? :: Transmission electron microscope|투과 전자 현미경 ; Light microscope|광학 현미경 ; Magnifying glass|돋보기 :: 전자의 파장이 훨씬 짧아요.
Q Can you see living cells with an electron microscope? :: 전자 현미경으로 살아 있는 세포를 볼 수 있나요? :: No|아니요 ; Yes|네 ; Only plants|식물만 :: 안이 진공이고 표본을 말려야 해요.
Q Why do we stain a specimen? :: 표본을 염색하는 까닭은? :: To see parts more clearly|부분을 더 잘 보려고 ; To keep it warm|따뜻하게 하려고 ; To make it alive|살리려고 :: 투명한 세포는 잘 안 보여요.
#bi4 2,3,5,1,8
> 교실 앞에서 향수를 뿌리면 뒤까지 퍼져요. 많은 곳에서 적은 곳으로 저절로 퍼지는 것이 <b>확산</b>이에요. 내리막길이라 힘이 안 들어요.
> 물이 막을 지나 퍼지는 것은 <b>삼투</b>예요. 반대로 적은 곳에서 많은 곳으로 끌어올리려면 오르막이라 에너지(ATP)가 필요해요. <b>능동 수송</b>이에요.
* 확산은 많은 곳 → 적은 곳, 에너지가 안 들어요.
* 삼투는 물이 수분 퍼텐셜이 높은 곳 → 낮은 곳으로 가는 것.
* 능동 수송은 거꾸로 올리니까 ATP가 필요해요.
Q In diffusion, which way do particles move? :: 확산에서 입자는 어느 쪽으로 갈까요? :: From high to low concentration|높은 농도에서 낮은 농도로 ; From low to high concentration|낮은 농도에서 높은 농도로 ; They do not move|안 움직여요 :: 내리막이에요.
Q Which process needs ATP? :: ATP가 필요한 것은? :: Active transport|능동 수송 ; Diffusion|확산 ; Osmosis|삼투 :: 오르막이니까요.
Q What moves in osmosis? :: 삼투에서 움직이는 것은? :: Water|물 ; Glucose|포도당 ; Protein|단백질 :: 물이 부분 투과성 막을 지나가요.
Q An animal cell is put in pure water. What happens? :: 동물 세포를 순수한 물에 넣으면? :: It swells and may burst|부풀어 터질 수 있어요 ; It shrinks|쪼그라들어요 ; Nothing happens|변화 없어요 :: 물이 안으로 들어와요. 세포벽이 없어서 터져요.
Q Why does a plant cell not burst in pure water? :: 식물 세포가 물에서 안 터지는 까닭은? :: It has a strong cell wall|튼튼한 세포벽이 있어서 ; It has no membrane|막이 없어서 ; It has no water|물이 없어서 :: 팽팽해질(turgid) 뿐이에요.
Q What is the water potential of pure water? :: 순수한 물의 수분 퍼텐셜은? :: 0 ; 100 ; −100 :: 가장 높은 값이에요. 뭔가 녹으면 음수가 돼요.
#bi5 0,1,2,3,8
> 친구에게 책을 나눠 주려면 먼저 똑같이 <b>복사</b>한 다음 한 권씩 나눠야 해요. 세포도 나뉘기 전에 DNA를 복사해요. 그래서 두 세포가 똑같은 설계도를 받아요.
> 나누는 순서는 PMAT예요. 뭉치고(전기), 가운데 줄 서고(중기), 양쪽으로 끌려가고(후기), 방이 둘 생겨요(말기).
* 간기(interphase)에 DNA를 복제해요.
* 유사분열은 똑같은 세포 두 개를 만들어요.
* PMAT: 뭉치기 → 가운데 → 양쪽으로 → 핵 두 개.
Q When is DNA copied? :: DNA는 언제 복사될까요? :: In interphase|간기 ; In metaphase|중기 ; In telophase|말기 :: 나누기 전에 미리 복사해요.
Q How many cells does mitosis make from one cell? :: 유사분열로 세포 하나가 몇 개가 될까요? :: 2 ; 4 ; 8 :: 넷이 되는 것은 감수분열이에요.
Q In which stage do chromosomes line up in the middle? :: 염색체가 가운데 줄을 서는 단계는? :: Metaphase|중기 ; Prophase|전기 ; Anaphase|후기 :: M은 middle로 외워요.
Q In which stage are chromatids pulled apart? :: 염색분체가 양쪽으로 끌려가는 단계는? :: Anaphase|후기 ; Metaphase|중기 ; Prophase|전기 :: A는 away로 외워요.
Q One strand of DNA is A–G–C. What is the new strand? :: DNA 한 가닥이 A–G–C예요. 새 가닥은? :: T–C–G ; A–G–C ; G–A–T :: 짝을 맞춰요.
Q What does “semi-conservative” mean? :: 반보존적이란? :: Each new DNA keeps one old strand|새 DNA마다 옛 가닥이 하나씩 있다 ; Both strands are new|둘 다 새것이다 ; DNA is destroyed|DNA가 없어진다 :: semi는 반이라는 뜻이에요.
#bi6 0,1,2,3,4
> 도서관에서 빌려 갈 수 없는 귀한 요리책(DNA)이 있어요. 필요한 쪽만 메모지(mRNA)에 베껴서 부엌(리보솜)으로 가져가 요리(단백질)를 만들어요.
> 베끼는 일이 <b>전사</b>, 메모를 보고 요리하는 일이 <b>번역</b>이에요. 글자 세 개가 재료 하나(아미노산)를 가리켜요.
* 전사: DNA → mRNA(핵 안). 번역: mRNA → 단백질(리보솜).
* 염기 세 개(코돈) = 아미노산 하나.
* RNA에는 T 대신 U가 있어요.
Q Where does transcription happen in an animal cell? :: 동물 세포에서 전사가 일어나는 곳은? :: In the nucleus|핵 ; At the ribosome|리보솜 ; In the membrane|막 :: DNA가 핵 밖으로 못 나가니까요.
Q What is made in translation? :: 번역에서 만들어지는 것은? :: A polypeptide|폴리펩타이드 ; DNA|DNA ; Starch|녹말 :: 접히면 단백질이 돼요.
Q How many bases make one codon? :: 코돈 하나는 염기 몇 개일까요? :: 3 ; 2 ; 4 :: 글자 세 개가 한 단어예요.
Q In RNA, which base replaces T? :: RNA에서 T 대신 있는 것은? :: U ; G ; X :: 우라실이에요. A의 짝이 U가 돼요.
Q An mRNA has 30 coding bases. How many amino acids is that? :: 암호 염기 30개면 아미노산은? :: 10 ; 30 ; 90 :: 30 ÷ 3 = 10이에요(종결 코돈을 빼고 셌을 때).
Q What does tRNA carry? :: tRNA가 나르는 것은? :: An amino acid|아미노산 ; Oxygen|산소 ; Fat|지방 :: 안티코돈으로 자리를 찾아요.
#bi7 0,2,6,9,4
> 식물은 태양광 요리사예요. 먼저 빛으로 배터리를 <b>충전</b>하고(명반응), 그 배터리로 공기 중의 CO₂를 <b>요리</b>해서 당을 만들어요(캘빈 회로).
> 재료가 셋이에요. 빛, CO₂, 알맞은 온도. 하나라도 모자라면 나머지가 아무리 많아도 빨라지지 않아요. 모자란 그 하나가 <b>제한 요인</b>이에요.
* 이산화탄소 + 물 → 포도당 + 산소 (빛 에너지로).
* 명반응은 틸라코이드, 캘빈 회로는 스트로마에서 일어나요.
* 제한 요인 = 지금 속도를 붙잡고 있는 가장 모자란 것.
Q What gas do plants take in for photosynthesis? :: 광합성에 쓰는 기체는? :: Carbon dioxide|이산화탄소 ; Oxygen|산소 ; Nitrogen|질소 :: 산소는 나오는 쪽이에요.
Q Where does photosynthesis happen? :: 광합성이 일어나는 곳은? :: In chloroplasts|엽록체 ; In mitochondria|미토콘드리아 ; In the nucleus|핵 :: 초록 색소가 있는 곳이에요.
Q Where does the oxygen come from? :: 나오는 산소는 어디서 왔을까요? :: Water|물 ; Carbon dioxide|이산화탄소 ; Glucose|포도당 :: 빛으로 물을 쪼개요(광분해).
Q It is very dark. What is the limiting factor? :: 아주 어두워요. 제한 요인은? :: Light|빛 ; CO₂|이산화탄소 ; Temperature|온도 :: 가장 모자란 것이에요.
Q Which colour of light do green leaves mostly reflect? :: 초록 잎이 주로 반사하는 빛은? :: Green|초록 ; Red|빨강 ; Blue|파랑 :: 그래서 초록으로 보여요.
Q What does the Calvin cycle make? :: 캘빈 회로가 만드는 것은? :: Sugars|당 ; Oxygen|산소 ; Light|빛 :: CO₂를 당으로 바꿔요.
#bi8 0,7,9,4,3
> 5만 원짜리 지폐로는 자판기를 못 써요. 잔돈으로 바꿔야 해요. 포도당이 큰 지폐, <b>ATP</b>가 잔돈이에요. 호흡은 숨쉬기가 아니라 이 환전이에요.
> 산소가 있으면 끝까지 바꿔서 잔돈을 많이 받아요. 산소가 없으면 아주 조금만 바꾸고, 사람의 근육에서는 젖산이 생겨요.
* 포도당 + 산소 → 이산화탄소 + 물 + ATP.
* 해당 과정은 세포질에서, 나머지는 미토콘드리아에서.
* 산소가 없으면 ATP를 훨씬 적게 얻어요.
Q What is the main purpose of respiration? :: 호흡의 목적은? :: To make ATP|ATP 만들기 ; To make glucose|포도당 만들기 ; To breathe in air|공기 마시기 :: 쓸 수 있는 에너지로 바꾸는 일이에요.
Q Which gas is used in aerobic respiration? :: 유산소 호흡에 쓰는 기체는? :: Oxygen|산소 ; Carbon dioxide|이산화탄소 ; Nitrogen|질소 :: aero는 공기라는 뜻이에요.
Q Where does glycolysis happen? :: 해당 과정이 일어나는 곳은? :: In the cytoplasm|세포질 ; In the nucleus|핵 ; In the chloroplast|엽록체 :: 산소가 없어도 돼요.
Q What do human muscles make without oxygen? :: 산소가 없을 때 사람의 근육에 생기는 것은? :: Lactate|젖산 ; Ethanol|에탄올 ; Starch|녹말 :: 효모는 에탄올을 만들어요.
Q Which gives more ATP from one glucose? :: 포도당 하나에서 ATP를 더 많이 얻는 것은? :: Aerobic respiration|유산소 호흡 ; Anaerobic respiration|무산소 호흡 ; Both the same|똑같음 :: 끝까지 분해하니까요.
Q Which cells respire? :: 호흡하는 세포는? :: Animal and plant cells|동물과 식물 세포 모두 ; Only animal cells|동물 세포만 ; Only leaves at night|밤의 잎만 :: 식물도 하루 종일 호흡해요.
#bi9 0,1,2,5,9
> 작은 벌레는 몸 겉으로 숨을 쉬어도 돼요. 사람은 몸이 커서 안쪽까지 산소가 닿지 않아요. 그래서 아주 얇고 넓은 <b>폐포</b>에서 산소를 받고, 피가 버스처럼 실어 날라요.
> 버스 이름은 <b>헤모글로빈</b>이에요. 산소가 많은 폐에서 태우고, 모자란 근육에서 내려 줘요.
* 좋은 교환 표면: 넓고, 얇고, 농도 차이가 계속 있어요.
* 동맥은 심장에서 나가는 피, 정맥은 들어오는 피.
* 물관은 물, 체관은 당을 날라요.
Q Where does oxygen enter the blood? :: 산소가 피로 들어가는 곳은? :: The alveoli|폐포 ; The stomach|위 ; The kidney|콩팥 :: 폐 끝의 작은 공기주머니예요.
Q Why are alveoli good for gas exchange? :: 폐포가 기체 교환에 좋은 까닭은? :: They have thin walls and a large surface|벽이 얇고 표면이 넓어서 ; They are thick and small|두껍고 작아서 ; They have no blood|피가 없어서 :: 빨리, 많이 지나갈 수 있어요.
Q What carries oxygen in red blood cells? :: 적혈구에서 산소를 나르는 것은? :: Haemoglobin|헤모글로빈 ; Insulin|인슐린 ; Starch|녹말 :: 한 분자가 산소 네 개를 태워요.
Q Which vessel carries blood away from the heart? :: 심장에서 나가는 피가 지나는 혈관은? :: An artery|동맥 ; A vein|정맥 ; A xylem vessel|물관 :: A는 away로 외워요.
Q What does xylem carry? :: 물관이 나르는 것은? :: Water|물 ; Sugar|당 ; Oxygen gas|산소 기체 :: 당은 체관이 날라요.
Q Through which holes does a leaf exchange gas? :: 잎이 기체를 주고받는 구멍은? :: Stomata|기공 ; Alveoli|폐포 ; Roots|뿌리 :: 공변세포가 열고 닫아요.
#bi17 0,1,2,3,5
> 심장은 방이 네 개인 펌프예요. 위의 두 방(심방)이 피를 받고, 아래의 두 방(심실)이 세게 내보내요. 오른쪽은 폐로, 왼쪽은 온몸으로 보내요.
> 방 사이의 문(판막)은 한쪽으로만 열려요. 밀면 열리고, 거꾸로 밀리면 저절로 닫혀요. 쿵, 쿵 소리가 이 문이 닫히는 소리예요.
* 심방이 받고 심실이 내보내요.
* 왼쪽 심실의 벽이 가장 두꺼워요. 온몸으로 보내니까요.
* 판막은 피가 거꾸로 흐르지 않게 해요.
Q How many chambers does the human heart have? :: 사람 심장의 방은 몇 개일까요? :: 4 ; 2 ; 3 :: 심방 둘, 심실 둘이에요.
Q Which side of the heart pumps blood to the lungs? :: 폐로 피를 보내는 쪽은? :: The right side|오른쪽 ; The left side|왼쪽 ; Both sides|양쪽 :: 왼쪽은 온몸으로 보내요.
Q Why is the wall of the left ventricle thick? :: 왼쪽 심실의 벽이 두꺼운 까닭은? :: It pumps blood to the whole body|온몸으로 피를 보내서 ; It stores food|음식을 저장해서 ; It is older|더 오래돼서 :: 멀리 보내려면 압력이 커야 해요.
Q What do valves do? :: 판막이 하는 일은? :: Stop blood flowing backwards|거꾸로 흐르지 않게 해요 ; Make blood cells|혈구를 만들어요 ; Cool the blood|피를 식혀요 :: 한쪽으로만 열리는 문이에요.
Q What does the sinoatrial node do? :: 동방결절이 하는 일은? :: Starts each heartbeat|박동을 시작해요 ; Digests food|소화해요 ; Filters blood|피를 걸러요 :: 심장의 지휘자예요.
Q The heart rate is 70 per minute and the stroke volume is 0.07 dm³. What is the cardiac output? :: 심박수 70, 한 번에 0.07 dm³. 1분 동안 나오는 양은? :: 4.9 dm³ ; 70.07 dm³ ; 1000 dm³ :: 70 × 0.07 = 4.9예요.
#bi18 0,4,5,3,6
> 빨대로 음료를 마실 때 위에서 빨면 아래의 음료가 따라 올라와요. 나무도 그래요. 잎에서 물이 날아가면(증산) 그 힘으로 뿌리의 물이 줄줄이 끌려 올라와요.
> 잎에서 만든 당은 다른 길(체관)로 가요. 만드는 곳(source)에서 쓰는 곳(sink)으로 가는 택배예요.
* 물은 물관에서 위로, 증산이 끌어 올려요.
* 당은 체관에서 source → sink로 가요.
* 덥고, 건조하고, 바람이 불면 증산이 빨라져요.
Q Through which cells does a plant take in water? :: 식물이 물을 빨아들이는 세포는? :: Root hair cells|뿌리털 세포 ; Guard cells|공변세포 ; Petal cells|꽃잎 세포 :: 가늘고 길어서 표면이 넓어요.
Q What pulls water up the xylem? :: 물관의 물을 끌어 올리는 것은? :: Transpiration from the leaves|잎의 증산 ; The heart|심장 ; Gravity|중력 :: 위에서 날아간 만큼 끌려와요.
Q When is transpiration fastest? :: 증산이 가장 빠른 날은? :: On a hot, windy day|덥고 바람 부는 날 ; On a cold, wet night|춥고 습한 밤 ; In a sealed bag|막힌 봉지 안 :: 빨래가 잘 마르는 날과 같아요.
Q What does phloem carry? :: 체관이 나르는 것은? :: Sucrose|설탕(수크로스) ; Water only|물만 ; Oxygen|산소 :: 잎에서 만든 당이에요.
Q Which one is a sink? :: 당을 쓰는 곳(sink)은? :: A growing root|자라는 뿌리 ; A sunny leaf|햇빛 받는 잎 ; The air|공기 :: 햇빛 받는 잎은 보내는 곳(source)이에요.
Q What does a cactus do to save water? :: 선인장이 물을 아끼는 방법은? :: It has spines instead of wide leaves|넓은 잎 대신 가시 ; It has very large leaves|아주 큰 잎 ; It opens all stomata at noon|한낮에 기공 열기 :: 물이 날아갈 넓이를 줄였어요.
#bi10 0,2,5,6,8
> 뜨거운 냄비에 손이 닿으면 생각하기 전에 손을 떼죠. 신호가 척수까지만 갔다가 바로 돌아오는 지름길, <b>반사</b>예요.
> 신경의 신호는 도미노 같아요. 첫 조각이 충분히 세게 밀려야(역치) 넘어지고, 한번 넘어지면 끝까지 똑같은 세기로 가요. 신경과 신경 사이의 틈(시냅스)은 화학 물질이 배처럼 건너요.
* 활동 전위는 넘어지거나 안 넘어지거나 둘 중 하나예요.
* 시냅스에서는 신경 전달 물질이 틈을 건너요.
* 식물은 옥신으로 빛 쪽으로 굽어요.
Q What carries signals in the nervous system? :: 신경계에서 신호를 나르는 세포는? :: Neurones|뉴런 ; Red blood cells|적혈구 ; Guard cells|공변세포 :: 길고 가는 세포예요.
Q What is a synapse? :: 시냅스란? :: A gap between two neurones|두 뉴런 사이의 틈 ; A type of bone|뼈의 종류 ; A muscle|근육 :: 화학 물질이 건너가요.
Q The stimulus is below the threshold. What happens? :: 자극이 역치보다 약해요. :: No action potential|활동 전위가 안 생겨요 ; A small action potential|작은 활동 전위 ; A huge action potential|아주 큰 활동 전위 :: 있거나 없거나예요.
Q Why is a reflex useful? :: 반사가 좋은 까닭은? :: It is fast and protects the body|빨라서 몸을 지켜요 ; It needs a lot of thinking|많이 생각해서 ; It is slow|느려서 :: 뇌의 결정을 기다리지 않아요.
Q What does the myelin sheath do? :: 말이집이 하는 일은? :: Makes the signal faster|신호를 빠르게 해요 ; Stops all signals|신호를 멈춰요 ; Stores sugar|당을 저장해요 :: 마디에서 마디로 건너뛰어요.
Q A plant shoot grows towards light. What is this called? :: 줄기가 빛 쪽으로 자라요. :: Phototropism|굴광성 ; A reflex|반사 ; Digestion|소화 :: 옥신이 그늘진 쪽을 더 길게 해요.
#bi11 0,1,2,5,6
> 아빠 카드 46장과 엄마 카드 46장을 합치면 92장이 돼요. 그래서 반씩 23장만 내요. 이렇게 카드를 반으로 줄이는 나누기가 <b>감수분열</b>이에요.
> 반을 낼 때마다 섞어서 뽑으니까 형제도 서로 달라요. 정자와 난자가 만나 다시 46개가 되는 것이 <b>수정</b>이에요.
* 생식세포는 반수체(n = 23), 몸의 세포는 이배체(2n = 46).
* 감수분열은 서로 다른 세포 네 개를 만들어요.
* 수정하면 다시 46개가 돼요.
Q How many chromosomes are in a human body cell? :: 사람 몸의 세포에 있는 염색체는? :: 46 ; 23 ; 92 :: 23쌍이에요.
Q How many chromosomes are in a human sperm cell? :: 사람의 정자에 있는 염색체는? :: 23 ; 46 ; 12 :: 반만 있어요.
Q How many cells does meiosis make from one cell? :: 감수분열로 세포 하나가 몇 개가 될까요? :: 4 ; 2 ; 1 :: 두 번 나뉘어요.
Q Are the cells made by meiosis identical? :: 감수분열로 만든 세포는 똑같을까요? :: No, they are different|아니요, 달라요 ; Yes, all the same|네, 모두 같아요 ; They have no DNA|DNA가 없어요 :: 교차와 독립적 배열로 섞여요.
Q What is fertilisation? :: 수정이란? :: A sperm and an egg join|정자와 난자가 만나는 것 ; A cell splits into two|세포가 둘로 나뉘는 것 ; Pollen lands on a flower|꽃가루가 꽃에 앉는 것 :: 꽃가루가 앉는 것은 수분(pollination)이에요.
Q What is ovulation? :: 배란이란? :: An egg is released from the ovary|난소에서 난자가 나오는 것 ; A baby is born|아기가 태어나는 것 ; Blood is filtered|피를 거르는 것 :: 보통 주기의 가운데쯤이에요.
#bi19 0,1,2,3,5
> 꽃은 택배를 보내야 해요. 꽃가루를 다른 꽃까지 배달해 줄 기사가 필요하죠. 벌을 부르는 꽃은 색이 화려하고 향기와 꿀이 있어요. 바람을 쓰는 꽃은 꾸밀 필요가 없어서 작고 수수해요.
> 꽃가루가 암술머리에 닿으면 가느다란 관이 자라 밑씨까지 내려가요. 그곳에서 만나면 밑씨는 <b>씨</b>가 되고 씨방은 <b>열매</b>가 돼요.
* 수술(꽃밥)은 꽃가루를 만들고, 암술(씨방)에 밑씨가 있어요.
* 수분은 꽃가루가 앉는 것, 수정은 그다음에 핵이 만나는 것.
* 밑씨 → 씨, 씨방 → 열매.
Q Which part makes pollen? :: 꽃가루를 만드는 곳은? :: The anther|꽃밥 ; The ovary|씨방 ; The petal|꽃잎 :: 수술 끝에 달려 있어요.
Q Where does pollen land in pollination? :: 수분에서 꽃가루가 앉는 곳은? :: On the stigma|암술머리 ; On the root|뿌리 ; On the leaf|잎 :: 끈적해서 잘 붙어요.
Q After fertilisation, what does the ovule become? :: 수정한 다음 밑씨는? :: A seed|씨 ; A fruit|열매 ; A leaf|잎 :: 열매가 되는 것은 씨방이에요.
Q A flower is small, green and has no smell. How is it probably pollinated? :: 작고 초록이고 향기가 없는 꽃은 무엇으로 수분할까요? :: By wind|바람 ; By bees|벌 ; By birds|새 :: 곤충을 부를 필요가 없어요.
Q What do most seeds need to germinate? :: 씨가 싹트는 데 대개 필요한 것은? :: Water, oxygen and warmth|물, 산소, 따뜻함 ; Only light|빛만 ; Soil and salt|흙과 소금 :: 빛은 꼭 필요하지 않은 씨가 많아요.
Q What is one good point of cross-pollination? :: 타가 수분의 좋은 점은? :: More variation|더 다양해져요 ; No pollen is needed|꽃가루가 필요 없어요 ; All plants are identical|모두 똑같아져요 :: 두 부모의 유전자가 섞여요.
#bi12 0,2,3,7,8
> 어질러진 서랍을 정리할 때 전부 쏟아 놓고 필요한 것만 다시 넣으면 빨라요. 콩팥도 그래요. 피에서 작은 것을 모두 쏟아 낸 다음(여과), 포도당과 물처럼 필요한 것을 다시 넣어요(재흡수). 남은 것이 오줌이에요.
> 땀을 많이 흘린 날 오줌이 진한 까닭은 <b>ADH</b>라는 호르몬이 "물을 더 되찾아!"라고 시켰기 때문이에요.
* 한외여과는 작은 것만 통과시켜요. 혈구와 큰 단백질은 못 나가요.
* 건강한 사람은 포도당을 모두 되찾아요.
* ADH가 많으면 물을 더 되찾아 오줌이 적고 진해요.
Q What does the kidney do? :: 콩팥이 하는 일은? :: Filters the blood|피를 걸러요 ; Pumps the blood|피를 내보내요 ; Digests food|소화해요 :: 요소를 버리고 물을 조절해요.
Q Which one is too big to be filtered? :: 너무 커서 걸러지지 않는 것은? :: Red blood cells|적혈구 ; Water|물 ; Glucose|포도당 :: 작은 분자만 지나가요.
Q What happens to glucose in a healthy kidney? :: 건강한 콩팥에서 포도당은? :: It is all reabsorbed|모두 재흡수돼요 ; It all goes into urine|모두 오줌으로 가요 ; It is not filtered|걸러지지 않아요 :: 오줌에 있으면 당뇨를 의심해요.
Q You drink very little water. What happens to ADH? :: 물을 거의 안 마셨어요. ADH는? :: It increases|늘어요 ; It decreases|줄어요 ; It disappears|사라져요 :: 물을 아끼라는 신호예요.
Q ADH increases. What happens to the urine? :: ADH가 늘면 오줌은? :: Less and more concentrated|적고 진해져요 ; More and dilute|많고 묽어져요 ; It stops for ever|영원히 멈춰요 :: 물을 더 되찾았으니까요.
Q What is homeostasis? :: 항상성이란? :: Keeping the inside of the body constant|몸속을 일정하게 지키기 ; Growing taller|키 크기 ; Running fast|빨리 달리기 :: 체온, 혈당, 물의 양이 예예요.
#bi13 0,1,2,3,7
> 엄마와 아빠에게서 카드를 한 장씩 받아요. 갈색 눈 카드(B)는 목소리가 커서 한 장만 있어도 갈색이 돼요. <b>우성</b>이에요. 파란 눈 카드(b)는 조용해서 두 장이 모두 b일 때만 보여요. <b>열성</b>이에요. (실제 눈 색은 유전자 여럿이 정해서 이보다 복잡해요.)
> 손에 든 카드(Bb)가 유전자형, 겉으로 보이는 것(갈색)이 표현형이에요. 환경에 맞는 카드를 가진 쪽이 더 많이 살아남아 물려주면 집단이 변해요. 이것이 자연 선택이에요.
* 유전자형은 글자, 표현형은 겉모습.
* 우성은 하나만 있어도, 열성은 둘이 있어야 나타나요.
* 자연 선택: 다름 → 살아남기 → 물려주기 → 집단이 변함.
Q Which genotype is heterozygous? :: 이형접합은? :: Bb ; BB ; bb :: 두 글자가 달라요.
Q B is dominant. What is the phenotype of Bb? :: B가 우성이면 Bb의 표현형은? :: The B phenotype|B의 모습 ; The b phenotype|b의 모습 ; Half and half|반반 :: 우성은 하나만 있어도 나타나요.
Q Bb × Bb. What fraction of children is expected to be bb? :: Bb × Bb에서 bb가 나올 비율은? :: 1/4 ; 1/2 ; 3/4 :: BB 1, Bb 2, bb 1이에요.
Q What is an allele? :: 대립유전자란? :: A different form of a gene|한 유전자의 다른 꼴 ; A type of cell|세포의 종류 ; A protein|단백질 :: B와 b처럼요.
Q Bacteria survive an antibiotic and pass on the gene. What is this? :: 항생제에서 살아남은 세균이 유전자를 물려줘요. :: Natural selection|자연 선택 ; Photosynthesis|광합성 ; Osmosis|삼투 :: 내성이 이렇게 퍼져요.
Q In natural selection, where does the first difference come from? :: 자연 선택에서 처음의 다름은 어디서 올까요? :: Random mutation|우연한 돌연변이 ; The animal’s wish|동물의 바람 ; Hard training|열심히 훈련해서 :: 필요해서 생기는 게 아니라 우연히 생겨요.
#bi20 0,2,4,6,8
> 항아리에 빨간 구슬과 파란 구슬이 많아요. 눈을 감고 다섯 개만 꺼냈더니 네 개가 빨강이에요. 이 다섯 개로 새 항아리를 채우면 파랑이 거의 사라져요. 우연이 집단을 바꾼 거예요. <b>유전적 부동</b>이에요.
> 강이 생겨 다람쥐가 둘로 갈렸어요. 오랫동안 따로 변하다가 다시 만났는데 서로 새끼를 낳지 못한다면 이제 <b>다른 종</b>이에요.
* 선택압 = 누가 살아남을지 가르는 환경의 힘.
* 종 분화: 나뉨 → 따로 변함 → 서로 번식하지 못함.
* 집단이 작을수록 우연의 힘이 커요.
Q When are two groups different species? :: 두 집단이 다른 종인 때는? :: When they cannot have fertile offspring together|함께 번식력 있는 자손을 못 낳을 때 ; When they live far apart|멀리 살 때 ; When their colours differ|색이 다를 때 :: 서로 번식할 수 있는지가 기준이에요.
Q A disease kills most animals and only a few survive. What is this? :: 병으로 대부분 죽고 몇 마리만 남았어요. :: A genetic bottleneck|유전적 병목 ; Cross-pollination|타가 수분 ; Mitosis|유사분열 :: 좁은 병목을 지난 것처럼 다양성이 줄어요.
Q In which population is genetic drift strongest? :: 유전적 부동이 가장 센 집단은? :: A small one|작은 집단 ; A very large one|아주 큰 집단 ; Both the same|똑같음 :: 적게 뽑으면 우연이 커요.
Q A mountain separates one population into two. What can this lead to? :: 산이 집단을 둘로 나눴어요. 무엇으로 이어질 수 있을까요? :: Allopatric speciation|이소적 종 분화 ; Osmosis|삼투 ; Respiration|호흡 :: 장소가 갈려서 생기는 종 분화예요.
Q What is biodiversity? :: 생물 다양성이란? :: The variety of living things|생물이 다양한 정도 ; The weight of one animal|동물 한 마리의 무게 ; The age of a tree|나무의 나이 :: 종의 수와 고르게 있는지를 함께 봐요.
Q Very big and very small birds both die more. Which selection is it? :: 아주 크거나 작은 새가 더 많이 죽어요. 어떤 선택일까요? :: Stabilising selection|안정화 선택 ; Directional selection|방향성 선택 ; Disruptive selection|분단성 선택 :: 가운데가 유리해요.
#bi21 9,1,2,8,10
> 새 비료가 좋은지 알고 싶어요. 비료를 준 화분은 창가에, 안 준 화분은 어두운 곳에 뒀다면 공정한 시합이 아니에요. 비료 때문인지 햇빛 때문인지 알 수 없으니까요.
> 그래서 비료 말고는 <b>모두 똑같게</b> 하고, 비료를 안 준 화분(대조군)을 두고, 한 개가 아니라 여러 개로 해요. 나온 차이가 우연인지는 통계 검정이 판단해요.
* 하나만 바꾸고 나머지는 똑같게 해요.
* 대조군은 견줄 기준이에요.
* p &lt; 0.05면 우연이라고 보기 어려워서 귀무가설을 버려요.
Q What is a control group for? :: 대조군은 왜 필요할까요? :: To compare with|견주려고 ; To make it longer|길게 하려고 ; To save money|돈을 아끼려고 :: 기준이 없으면 효과를 알 수 없어요.
Q Why do we repeat an experiment? :: 실험을 되풀이하는 까닭은? :: To make results more reliable|결과를 더 믿을 수 있게 ; To change the result|결과를 바꾸려고 ; To use more paper|종이를 더 쓰려고 :: 우연히 나온 값의 영향이 줄어요.
Q What does the null hypothesis usually say? :: 귀무가설은 보통 뭐라고 할까요? :: There is no difference|차이가 없다 ; There is a big difference|큰 차이가 있다 ; The test is wrong|검정이 틀렸다 :: null은 0이라는 뜻이에요.
Q p = 0.02 with a 5% level. What do you do? :: 유의수준 5%, p = 0.02예요. 어떻게 할까요? :: Reject the null hypothesis|귀무가설을 버려요 ; Accept it as true|참이라고 해요 ; Start again|처음부터 다시 해요 :: 0.02는 0.05보다 작아요.
Q What does a small standard deviation mean? :: 표준편차가 작다는 것은? :: The data are close to the mean|자료가 평균 가까이 모였다 ; The mean is small|평균이 작다 ; There are few data|자료가 적다 :: 퍼진 정도를 나타내요.
Q Ice cream sales and sunburn rise together. Does ice cream cause sunburn? :: 아이스크림 판매와 햇볕 화상이 함께 늘어요. 아이스크림이 원인일까요? :: No, hot sunny weather causes both|아니요, 더운 날씨가 둘의 원인이에요 ; Yes, always|네, 언제나 ; Yes, if you eat two|두 개 먹으면요 :: 상관은 원인이 아니에요.
#bi14 0,2,3,4,5
> 사건 현장에서 머리카락 한 올을 찾았어요. DNA가 너무 적어서 볼 수가 없어요. 그래서 <b>PCR</b>이라는 복사기로 두 배, 네 배, 여덟 배로 늘려요.
> 늘린 DNA를 젤리 위에서 달리기를 시키면 작은 조각이 더 멀리 가요. 이것이 <b>전기영동</b>이에요. 가위(제한 효소)로 자르고 풀(라이게이스)로 붙이면 유전자를 다른 생물에 넣을 수도 있어요.
* PCR은 한 번 돌 때마다 DNA가 두 배가 돼요.
* 전기영동: 작은 조각이 더 멀리, 양극 쪽으로 가요.
* 제한 효소는 가위, 라이게이스는 풀이에요.
Q What does PCR do? :: PCR이 하는 일은? :: Makes many copies of DNA|DNA를 많이 복사해요 ; Cuts DNA|DNA를 잘라요 ; Destroys DNA|DNA를 없애요 :: 분자 복사기예요.
Q One DNA molecule goes through 3 PCR cycles. How many are there? :: DNA 한 개를 PCR로 세 번 돌리면? :: 8 ; 3 ; 6 :: 1 → 2 → 4 → 8이에요.
Q In a gel, which DNA pieces move furthest? :: 젤에서 가장 멀리 가는 조각은? :: The smallest|가장 작은 것 ; The largest|가장 큰 것 ; All the same|모두 같음 :: 작은 것이 그물을 잘 빠져나가요.
Q Which enzyme cuts DNA at a specific place? :: DNA를 정해진 자리에서 자르는 효소는? :: Restriction enzyme|제한 효소 ; DNA ligase|라이게이스 ; Amylase|아밀레이스 :: 가위예요.
Q Which enzyme joins DNA pieces? :: DNA 조각을 붙이는 효소는? :: DNA ligase|라이게이스 ; Restriction enzyme|제한 효소 ; Lipase|라이페이스 :: 풀이에요.
Q What is a plasmid often used as? :: 플라스미드는 흔히 무엇으로 쓰일까요? :: A vector to carry a gene|유전자를 나르는 벡터 ; A food|음식 ; A microscope|현미경 :: 세균의 작은 고리 DNA예요.
`);

;
/* 시험 길이 본보기와 C·A 비교.
   ESF[글] = { A2 찬성 둘째 문단, B2 반대 둘째 문단, C: [[C 답안의 문장, 왜 점수를 못 받나]…] }
   A 답안 = 서론 i + A + A2 + B + B2 + 결론 c. 적는 법: #글 / + 찬성 / - 반대 / c 문장 ~ 설명 */
var ESF = {};
{
const add = t => { let e; for (const l of t.trim().split('\n')) { const x = l.slice(2).trim(); if (l[0] === '#') e = ESF[l.slice(1).trim()] = { C: [] }; else if (l[0] === '+') e.A2 = x.split(' | '); else if (l[0] === '-') e.B2 = x.split(' | '); else if (l[0] === 'c') { const p = x.split(' ~ '); if (p.length !== 2) throw new Error('esf ' + l); e.C.push(p); } } };
add(`
#we1
+ A second argument is that the tax changes the behaviour of producers. | If the tax depends on the amount of sugar, a firm can avoid it by changing its recipe. | Consumers may then drink less sugar even if they buy the same number of bottles. | In addition, the revenue can be spent on dental care or health education.
- Another problem is that consumers may switch to other unhealthy products. | For example, they may buy cheap sweets or biscuits, which are not taxed. | Total sugar consumption may therefore fall by less than the government expects. | It is also difficult to measure the external cost, so the tax may be set at the wrong level.
c An indirect tax is a tax on goods. ~ 뜻은 맞지만 짧아요. 비용을 올려 공급을 줄인다는 것까지 쓰면 뒤와 이어져요.
c If there is a tax, the price goes up and people buy less sugary drinks. ~ 결과만 있어요. 비용 ↑ → 공급 왼쪽 → 가격 ↑ 의 과정이 빠졌어요.
c This is good for health and the government gets money. ~ 장점 두 개를 늘어놓기만 했어요. 하나를 골라 외부비용과 이어야 분석 점수가 나와요.
c But some people will still buy the drinks. ~ 맞는 말인데 까닭이 없어요. PED가 비탄력적이라서라고 써야 해요.
c In conclusion, the tax has advantages and disadvantages. ~ 판단이 없는 결론이에요. 어느 쪽인지, 어떤 조건인지 정해야 해요.
#we2
+ Another benefit is that tenants are protected from sudden increases in rent. | In the short run, the supply of housing is inelastic because existing homes cannot disappear quickly. | The shortage may therefore be small at first, while many families gain immediately. | This gives the government time to build more social housing.
- In addition, the quality of rented homes may fall. | Landlords earn less, so they have less incentive to pay for repairs. | Because there is a shortage, tenants cannot easily move to a better home. | A subsidy for poor tenants may be a better policy, because it does not reduce the income of landlords.
c A maximum price is when the price cannot go higher. ~ 균형 가격보다 <b>낮게</b> 정해야 효과가 있다는 말이 빠졌어요.
c Rent becomes cheaper, so poor people are happy. ~ happy 대신 소득에서 월세가 차지하는 몫이 줄어든다고 써야 경제 답안이 돼요.
c However, there will be a shortage of houses. ~ 왜 부족한지가 없어요. 수요량은 늘고 공급량은 준다는 두 줄이 필요해요.
c Landlords do not like this policy. ~ 느낌이 아니라 행동을 써요. 집을 내놓지 않거나 고치지 않아요.
c I think the government should do it because it helps people. ~ 앞에서 말한 부족 문제를 무시한 결론이에요. 조건을 달아야 해요.
#we3
+ PED also allows a firm to charge different prices to different groups. | Students usually have lower incomes and more elastic demand than business customers. | A cinema can therefore offer a student discount and sell more tickets without cutting every price. | This raises total revenue and fills seats that would otherwise be empty.
- Furthermore, PED is only one of the factors that affect sales. | Income, fashion and the prices of competitors may change at the same time. | A firm may then find it hard to know which factor caused the change in sales. | Collecting accurate data is also expensive, so the benefit may be too small for a local shop.
c PED shows how demand changes when price changes. ~ 방향은 맞지만 <b>퍼센트 변화의 비율</b>이라는 말이 있어야 정확한 뜻이에요.
c If demand is inelastic, the firm should increase the price. ~ 결론은 맞아요. 왜 총수입이 느는지(양이 더 적게 줄어서)를 이어야 해요.
c If demand is elastic, the firm should decrease the price. ~ 앞 문장을 뒤집기만 했어요. 실제 회사의 예를 하나 드는 편이 나아요.
c PED is not always correct. ~ 무엇 때문에 틀릴 수 있는지 없어요. 옛 자료, 새 경쟁자처럼 까닭을 하나 쓰세요.
c So PED is very useful for all businesses. ~ 바로 앞 문장과 맞지 않아요. 어떤 회사에 얼마나 쓸모 있는지로 좁혀야 해요.
#we4
+ Consumers may also suffer because the monopolist has little pressure to improve. | If customers cannot move to another supplier, poor service does not reduce its sales. | Costs may rise because managers have no reason to control them. | Output is also below the socially efficient level, which creates a welfare loss.
- In some markets, one firm may also be cheaper than several. | Building two sets of water pipes under the same street would waste resources. | A single supplier can spread this large fixed cost over all households. | If a regulator limits its price, consumers can gain the low cost without paying a high price.
c A monopoly is a firm with no competition. ~ 진입 장벽과 시장 점유율을 말하면 뜻이 정확해져요.
c Monopolies charge high prices, so consumers lose money. ~ 왜 비싸게 받을 수 있는지가 없어요. 진입 장벽 → 생산량을 줄임 → 가격 ↑ 로 이으세요.
c Also they are too powerful. ~ 힘이 소비자에게 어떤 피해를 주는지로 바꿔야 해요.
c On the other hand, they can make good products. ~ 초과이윤 → 연구개발이라는 고리가 있어야 분석이에요.
c Monopolies are bad, so the government should ban them. ~ 규모의 경제가 큰 산업은 생각하지 않은 극단적인 결론이에요.
#we5
+ Competition also encourages firms to be efficient. | A firm that wastes resources has higher costs than its rivals and loses customers. | Firms therefore search for cheaper methods and new products. | This explains why consumers in market economies usually have a wide choice.
- A market economy may also create great inequality. | People with rare skills or property can earn very high incomes, while others earn little. | Markets respond to the ability to pay, not to need, so poor families may not receive healthcare. | However, governments can also fail because they lack information about what people want.
c In a market economy, there is no government. ~ 사실과 달라요. 자원 배분을 <b>주로 가격이</b> 정한다고 써야 해요.
c People can buy what they want. ~ 가격이 신호가 되어 자원이 옮겨 간다는 과정이 빠졌어요.
c Firms want profit so they work hard. ~ 방향은 좋아요. 비용 절감이나 새 제품으로 이어 보세요.
c But there is pollution and some people are poor. ~ 문제 두 개를 한 줄에 넣었어요. 외부비용 하나만 골라 끝까지 설명하세요.
c A mixed economy is the best. ~ 결론은 좋은데 까닭이 없어요. 무엇은 시장에, 무엇은 정부에 맡길지 쓰세요.
#we6
+ Inflation can also create conflict with employees. | Workers ask for higher wages because their real income has fallen. | If the firm agrees, its costs rise again, and if it refuses, workers may strike. | Exporters face a further problem when prices abroad rise more slowly, because their products become less competitive.
- In addition, the opposite situation may be worse. | When prices are falling, consumers delay spending because they expect lower prices later. | Firms then lose sales and may cut jobs. | Businesses that expect inflation can also prepare by using long-term contracts with suppliers.
c Inflation means prices are high. ~ 틀렸어요. 물가 수준이 <b>계속 오르는</b> 것이에요. 높은 상태와 달라요.
c It is a problem because costs go up. ~ 비용이 오른 다음이 중요해요. 가격을 못 올리면 이윤 폭이 줄어요.
c Customers also have less money. ~ 정확히는 <b>실질</b> 소득이 줄어요. 명목 소득은 그대로일 수 있어요.
c Sometimes inflation is not a problem. ~ 언제인지가 없어요. 낮고 안정적일 때, 수요가 늘어서 생겼을 때라고 쓰세요.
c So it depends on the situation. ~ 무엇에 달렸는지 말해야 점수예요. 정도, 원인, 가격을 올릴 힘을 고르세요.
#we7
+ Higher rates also work through the exchange rate and expectations. | Foreign savers may move money into the country, so the currency becomes stronger. | Imports then cost less, which reduces the costs of many firms. | If people trust the central bank, they also expect lower inflation and ask for smaller wage increases.
- The cost of this policy is also shared unequally. | Families with large mortgages face much higher monthly payments, while savers gain. | Young households may therefore suffer more than older ones. | If the inflation comes from weak productivity, supply-side policy may be a better answer in the long run.
c Interest rates are the price of borrowing money. ~ 좋은 시작이에요. 저축의 보상이기도 하다고 덧붙이면 다음 문장과 이어져요.
c When interest rates are high, people save money. ~ 소비와 투자 ↓ → AD 왼쪽 → 물가 압력 ↓ 까지 가야 해요. 여기서 멈추면 절반이에요.
c So inflation goes down. ~ 두 고리를 건너뛴 결론이에요.
c However, it is bad for people with loans. ~ 좋은 점이에요. 그 결과 소비가 더 줄고 실업이 늘 수 있다고 이으세요.
c The policy is good because inflation is bad. ~ 정책의 효과가 아니라 인플레이션을 평가했어요. 원인이 수요인지 비용인지로 나눠 판단하세요.
#we8
+ Tariffs may also be used for strategic reasons. | A country that imports almost all of its food is at risk if trade stops. | Protecting some farmers therefore works like insurance. | The government also gains tax revenue, which may be important in a poor country.
- Another disadvantage is the loss of specialisation. | Without trade barriers, each country can produce goods for which it has the lower opportunity cost. | Tariffs move workers and capital into industries that are less efficient. | Protected firms may never improve, because they do not need to compete.
c A tariff is a tax on imports. ~ 정확해요. 짧은 정의는 이 정도면 충분해요.
c Tariffs protect jobs in the country. ~ 수입품 가격 ↑ → 국내 제품으로 바꿈 → 국내 생산과 일자리 ↑ 를 이으세요.
c But things become expensive. ~ 누구에게 얼마나인지 없어요. 소비자, 그리고 수입 재료를 쓰는 회사로 나눠 보세요.
c Other countries will be angry. ~ 감정이 아니라 보복 관세로 수출이 준다고 써야 해요.
c Tariffs are both good and bad. ~ 고르지 않았어요. 새 산업에 잠깐 쓰는 것과 늘 쓰는 것을 나눠 판단하세요.
#we9
+ GDP per capita is also connected with other parts of life. | A larger economy gives the government more tax revenue for schools and hospitals. | Richer countries therefore often have longer life expectancy and better education. | Changes over time also show whether average incomes are improving.
- Comparisons between countries may also be misleading. | One dollar buys more food in a poor country than in a rich one. | Without adjusting for purchasing power parity, the figures exaggerate the difference. | In addition, much work in developing countries is informal and is not recorded.
c GDP per capita is the money of a country. ~ 틀렸어요. 한 해에 생산한 것의 값을 <b>인구로 나눈</b> 것이에요.
c If it is high, people have a good life. ~ 소득이 어떻게 삶을 좋게 하는지 한 고리를 더 쓰세요.
c However, not everyone is rich. ~ 좋은 생각이에요. 평균이라 분배를 못 보여 준다고 써야 개념 점수가 나와요.
c It also does not show happiness. ~ 재기 어려운 말이에요. 여가, 오염, 돈을 받지 않는 집안일처럼 구체적으로 바꾸세요.
c GDP per capita is not a good measure. ~ 너무 한쪽이에요. 첫 지표로는 쓸모 있고 HDI와 함께 봐야 한다고 정리하세요.
#we10
+ Healthcare spending may also be more urgent. | A patient with a serious illness cannot wait until next year, while a new school can sometimes be delayed. | If hospitals are already full, a small amount of extra money may save many lives. | The marginal benefit of healthcare is therefore very high in this situation.
- The choice may also not be necessary in every economy. | If there are unemployed doctors, teachers and builders, the economy is inside its PPF. | The government could then increase both services without reducing either. | The real cost is higher only when resources are already fully used.
c Healthcare and education are both important. ~ 문제를 되풀이했어요. 첫 문장부터 기회비용의 뜻을 쓰세요.
c If people are healthy, they can work. ~ 좋은 고리의 시작이에요. 생산량 ↑ → 나중의 세금 ↑ 까지 이어 보세요.
c If there is less education, children will not learn. ~ 배운 것이 줄면 생산성이 낮아지고 PPF가 천천히 나간다고 이어야 경제 답안이에요.
c The government must choose carefully. ~ 누구나 할 수 있는 말이라 점수가 없어요.
c I think healthcare is more important because life is important. ~ 의견만 있어요. 지금 수준에서 어느 쪽의 한계편익이 큰지로 판단하세요.
#we11
+ The effect of a poor harvest is also large because demand is inelastic. | Many people drink coffee every morning and do not see tea as a close substitute. | When supply falls, the price must rise a lot before consumers buy much less. | Farmers cannot react quickly either, because new trees need several years to grow.
- Higher costs may also reduce supply, even when the harvest is good. | Coffee is transported over long distances and roasted with a lot of energy. | If oil prices rise, each kilogram becomes more expensive to deliver. | In a café, rent and wages are also a much larger part of the price than the beans.
c When the harvest is bad, there is less coffee. ~ 공급 곡선이 왼쪽으로 움직인다고 그래프의 말로 바꾸세요.
c So demand goes up and the price rises. ~ 틀렸어요. 수요가 아니라 공급이 줄어 부족이 생긴 거예요. 두 곡선을 섞었어요.
c Everyone likes coffee. ~ 왜 비탄력적인지로 써야 쓸모가 있어요. 습관, 가까운 대체재 없음.
c Other reasons are transport and wages. ~ 이름만 나열했어요. 하나를 골라 어떻게 값을 올리는지 설명하세요.
c So the harvest is the main cause. ~ 다른 원인과 견주지 않았어요. 짧은 기간과 긴 기간을 나눠 보세요.
#we12
+ Free education can also reduce inequality. | Children from poor families may leave school early if their parents cannot pay. | With free schools, their future depends more on ability than on family income. | More skilled workers also increase the productive capacity of the whole economy.
- Government provision may also be inefficient. | Schools that do not compete may have less reason to improve. | The government may also not know which skills firms will need in ten years. | A loan that graduates repay from higher incomes could be a fairer system for universities.
c Education is a merit good. ~ 맞아요. 시장에 맡기면 왜 적게 소비되는지 한 문장을 더 쓰세요.
c If it is free, everyone can go to school. ~ 외부편익과 최적의 양을 말해야 시장 실패와 이어져요.
c Educated people get good jobs. ~ 이건 <b>개인</b>의 편익이에요. 사회 전체의 편익을 따로 쓰세요.
c But it costs a lot of money. ~ 기회비용으로 바꾸세요. 그 돈으로 못 하게 되는 것이 무엇인지요.
c Education should be free for everyone. ~ 초중등과 대학을 나눠 판단하면 훨씬 강한 결론이 돼요.
#we13
+ Some firms may also replace workers with machines. | A supermarket can install self-service checkouts when cashiers become more expensive. | This is more likely in the long run, when firms have time to change their methods. | Young workers with few skills may be the first to lose their jobs.
- A higher minimum wage may also increase demand in the economy. | Low-paid workers usually spend most of any extra income. | Local shops then sell more and may need more staff. | If one large employer had kept wages very low before, employment could even increase.
c A minimum wage is the lowest wage by law. ~ 정확해요. 균형 임금보다 높을 때 효과가 있다고 덧붙이세요.
c Firms have to pay more, so they fire people. ~ 노동 수요량 ↓, 공급량 ↑ → 초과 공급으로 써야 그래프와 맞아요.
c Workers are happy because they get more money. ~ 의욕 ↑ → 생산성 ↑ → 이직 비용 ↓ 로 바꾸면 분석이 돼요.
c Some people say it does not cause unemployment. ~ 누가, 왜 그런지 없어요. 까닭을 직접 쓰세요.
c It depends on the country. ~ 무엇에 따라 다른지 쓰세요. 인상 폭, 노동 수요의 탄력성, 경제 상황.
#we14
+ Large firms also have financial advantages. | Banks see them as safer borrowers, so they can borrow at a lower interest rate. | They can also use special machines and expert managers that a small firm could not afford. | These savings reduce the average cost of each unit even further.
- Size may also bring little advantage in some industries. | A hairdresser cannot cut hair with a large machine. | Most of the cost is the time of a skilled worker, so average cost changes little as the firm grows. | Small firms can also survive because customers pay for personal service.
c Big firms have economies of scale. ~ 이름만 썼어요. 많이 만들수록 <b>평균비용이 내려가는 것</b>이라는 뜻이 필요해요.
c They can buy many things and this is cheaper. ~ bulk buying이라는 말과 하나당 비용이 준다는 결과를 쓰세요.
c So their total cost is lower. ~ 틀렸어요. 총비용은 더 커요. 내려가는 것은 <b>평균</b>비용이에요.
c But sometimes big firms have problems. ~ 어떤 문제인지요. 의사소통이 느려져 규모의 불경제가 생긴다고 쓰세요.
c So bigger is better. ~ always를 묻는 문제예요. 어느 크기까지, 어떤 산업에서인지로 답하세요.
#we15
+ The model also explains how profit changes a market. | When firms earn supernormal profit, new firms enter because nothing stops them. | Supply increases, so the price falls until only normal profit remains. | Real markets with low barriers, such as street food, often show a similar pattern.
- The model may also give a wrong idea about what is best for consumers. | Firms that earn only normal profit may have little money for research. | A market with large firms could therefore produce more new products in the long run. | Consumers also value variety, which does not exist when all products are identical.
c In perfect competition there are many firms. ~ 조건이 하나뿐이에요. 같은 제품, 자유로운 진입, 완전한 정보도 필요해요.
c They sell the same product and have the same price. ~ 그래서 회사가 가격을 <b>받아들인다</b>(price taker)고 이으세요.
c This is good for consumers. ~ P = MC라 자원이 효율적으로 쓰인다는 까닭이 있어야 해요.
c But it does not exist in real life. ~ 가장 흔한 약점이에요. 실제 회사의 예를 들어 왜 안 맞는지 보이세요.
c So the model is not useful. ~ 비현실적이어도 비교의 기준으로 쓸 수 있어요. 둘을 구별해야 평가예요.
#we16
+ Price competition is also strong when products are almost the same. | Petrol from different stations is nearly identical, so drivers look mainly at the price. | Supermarkets also compare their prices with those of rivals in advertisements. | New discount stores can force the older firms to react.
- Some firms may even agree not to compete. | By fixing prices together, they can share a higher profit like a monopoly. | This is illegal in many countries, but it is difficult to prove. | Even without an agreement, prices may stay the same for long periods because nobody wants to move first.
c An oligopoly has a few big firms. ~ 좋아요. 서로의 행동을 살핀다(상호 의존)는 말이 꼭 있어야 해요.
c They cut prices to get customers. ~ 경쟁사도 따라 내린다는 다음 단계가 핵심인데 없어요.
c They also use advertising. ~ 왜 가격 대신 광고를 쓰는지가 이 문제의 답이에요.
c For example, Coca-Cola and Pepsi. ~ 이름만 있는 예예요. 두 회사가 무엇으로 경쟁하는지 쓰세요.
c They compete in many ways. ~ mainly on price인지에 답하지 않았어요. 가격이 중심인지 아닌지 고르세요.
#we17
+ Some increases in AD also help the economy in the long run. | When firms buy new machines, investment raises spending today. | The same machines also increase productive capacity in later years. | Growth can therefore continue without causing much inflation.
- Part of the extra demand may also leave the country. | If households spend their extra income on imported phones, foreign producers gain. | Domestic output then rises by less than the increase in spending. | Growth based on borrowing may also stop when households have to repay their debts.
c Aggregate demand is C + I + G + X − M. ~ 정확해요. 식만 쓰지 말고 경제 전체의 지출이라는 뜻을 붙이세요.
c If AD goes up, the economy grows. ~ 남는 자원이 있을 때만 맞아요. 조건이 이 문제의 핵심이에요.
c People have more jobs and more money. ~ 순서를 바로잡으세요. 주문 ↑ → 고용 ↑ → 소득 ↑ 이에요.
c But there can be inflation. ~ 언제 생기는지가 없어요. 완전고용에 가까울 때라고 쓰세요.
c So AD is good for growth. ~ always에 답하지 않았어요. 남는 자원이 얼마나 있는지로 판단하세요.
#we18
+ Government spending is also direct and quick to affect demand. | A tax cut may simply be saved, but a new road creates orders immediately. | Better roads also reduce the transport costs of firms. | The policy can therefore raise both aggregate demand and long-run aggregate supply.
- Government borrowing may also reduce private spending. | If the government borrows a large amount, interest rates may rise. | Some firms then cancel their own investment, which is known as crowding out. | Big projects also need years of planning, so the money may arrive after the recession has ended.
c The multiplier means income increases more than spending. ~ 좋은 정의예요. 쓴 돈이 남의 소득이 되어 다시 쓰인다는 까닭을 붙이세요.
c If the government spends £1m, income goes up a lot. ~ 얼마나인지는 MPC에 달렸어요. MPC 0.8이면 5배처럼 숫자를 쓰세요.
c This makes jobs for people. ~ 좋은 점인데 한 문장에서 끝나요. 그 사람들이 다시 쓰는 돈으로 이으세요.
c But the government has debt. ~ 빚이 왜 문제인지가 없어요. 이자율 ↑ → 민간 투자 ↓ 로 이어 보세요.
c Government spending is the best way. ~ best인지 물었는데 다른 방법과 견주지 않았어요.
#we19
+ A weaker currency can also support domestic industries. | Imported products become more expensive, so some consumers choose local ones. | Foreign tourists also find hotels and restaurants cheaper. | Areas that depend on tourism may therefore gain many jobs.
- The trade balance may also become worse at first. | Contracts are already signed, and buyers need time to find new suppliers. | Demand for exports and imports is therefore inelastic in the short run. | The country simply pays more for the same imports until people change their behaviour.
c A fall in the exchange rate means the money is weak. ~ 같은 외국 돈을 사는 데 더 많이 든다고 정확히 쓰세요.
c Exports become cheaper, so the country earns more. ~ 수출량이 충분히 늘 때만 맞아요. 탄력성 조건이 빠졌어요.
c Imports become expensive. ~ 여기서 끝내지 말고 비용 ↑ → 비용 인상 인플레이션으로 이으세요.
c This is bad for people who travel abroad. ~ 사실이지만 작은 점이에요. 가계의 실질 소득 전체로 넓히세요.
c It is good for exporters and bad for importers. ~ 정리는 했지만 경제 <b>전체</b>에 좋은지 판단하지 않았어요.
#we20
+ Supply-side policies may also make the country more competitive. | Better ports and roads reduce delivery times and transport costs. | Exporters can then sell at lower prices in foreign markets. | The improvement can last for decades, while a rise in demand may be temporary.
- Some supply-side policies may also increase inequality. | Lower taxes for companies help shareholders first. | If the extra profit is not invested, workers receive little benefit. | In a deep recession, firms also lack customers, so more capacity does not solve the main problem.
c Supply-side policies increase supply. ~ 이름을 풀어 썼을 뿐이에요. 경제의 <b>생산 능력</b>(LRAS)을 키운다고 쓰세요.
c For example, education and training. ~ 좋은 예예요. 기술 ↑ → 생산성 ↑ → LRAS 오른쪽으로 끝까지 이으세요.
c This makes economic growth. ~ 물가 압력이 작다는 것이 이 정책의 장점인데 빠졌어요.
c But it takes a long time. ~ 왜 오래 걸리는지 예를 하나 드세요. 학생이 일하기까지 10년이 넘어요.
c I agree with supply-side policies. ~ 언제 알맞은지로 답하세요. 침체 때는 수요 정책이 먼저일 수 있어요.
#we21
+ Trade also gives developing countries access to larger markets. | A factory that sells to the whole world can use economies of scale. | Consumers and firms can also buy modern machines and medicine from abroad. | Several Asian economies grew quickly after they started to export more.
- Local firms may also find it hard to compete. | A small shoe producer cannot match the prices of a global company. | If it closes, workers may lose jobs before new ones appear. | A country that depends on one export is also at risk when the world price falls.
c Globalisation means countries are connected. ~ 무엇으로 연결되는지 쓰세요. 무역, 투자, 사람, 기술이에요.
c Big companies come and give jobs. ~ 왜 오는지(낮은 노동 비용)와 그다음(임금 → 지역 소비)을 붙이세요.
c But the salary is low and work is hard. ~ 중요한 점이에요. 다른 일자리와 견주어야 공정한 평가가 돼요.
c The companies take the money home. ~ 이윤 송금 → 세금 ↓ → 공공서비스 ↓ 로 이으세요.
c So developing countries should stop globalisation. ~ 앞의 이득을 버린 결론이에요. 교육과 규제가 있으면 이득이 커진다처럼 조건을 다세요.
#we22
+ The tax also raises revenue that can support the change. | The government can use it to build public transport or give money back to poor families. | Consumers then have a real alternative to driving. | Firms also expect the tax to continue, so they invest in cleaner technology.
- The tax may also have a small effect on demand in the short run. | Many people cannot change their heating or their journey to work quickly. | They pay more but produce almost the same emissions. | Low-income families spend a larger share of their income on energy, so the policy may be unfair without support.
c A carbon tax is a tax on pollution. ~ 거의 맞아요. 배출한 탄소의 <b>양에 따라</b> 낸다고 쓰면 정확해요.
c Firms will pollute less because they do not want to pay. ~ 좋은 고리예요. 외부비용이 회사의 비용이 된다(내부화)는 말을 더하세요.
c This is good for the planet. ~ 배출량 ↓ → 외부비용 ↓ → 최적의 양에 가까워짐으로 바꾸세요.
c However, prices will go up. ~ 누구에게 가장 큰 부담인지, 왜 비탄력적인지 쓰세요.
c We must protect the environment, so the tax is good. ~ 목표가 옳다고 방법이 좋은 것은 아니에요. 효과와 조건을 평가하세요.
`);
add(`
#wb1
+ A company may also find it easier to raise capital. | The owner can sell shares to family members or business partners. | Unlike a loan, this money does not have to be repaid with interest. | Suppliers and large customers may also trust a registered company more.
- Limited liability may also protect the owner less than expected. | A bank often asks the owner of a small company for a personal guarantee. | If the company cannot repay the loan, the owner may still lose a house. | Some financial information also becomes public, so rivals can see how the business is performing.
c A sole trader is a business with one owner. ~ 정확해요. 무한책임이라는 말을 더하면 다음 주장과 바로 이어져요.
c If he becomes a company, he has limited liability. ~ 이름만 썼어요. 넣은 돈까지만 잃는다는 뜻과 그래서 무엇이 쉬워지는지 쓰세요.
c He can also get more money. ~ 어디서, 어떻게인지 없어요. 주식을 팔아서 이자 없이라고 쓰세요.
c But there is more paperwork. ~ 작은 가게에 왜 부담인지 이으세요. 회계 비용이 이윤에 비해 커요.
c So he should become a company because it is better. ~ 어떤 사업일 때 나은지가 없어요. 위험과 성장 계획을 조건으로 다세요.
#wb2
+ Responsible behaviour can also reduce some costs. | Using less packaging and energy lowers the bills of the firm. | It also prepares the business for stricter environmental laws in the future. | Rivals that wait may have to change quickly and at a higher price.
- The financial return is also difficult to measure. | If sales increase, managers cannot be sure that CSR was the reason. | Some customers may even think that the campaign is only greenwashing. | A small firm with little cash may therefore need to protect its survival first.
c CSR means a company does good things. ~ 법이 요구하는 것보다 더, 사회와 환경에 책임을 진다고 정확히 쓰세요.
c Customers like companies that are kind. ~ 평판 ↑ → 충성도 ↑ → 재구매 ↑ 로 이으면 분석이에요.
c For example, some companies plant trees. ~ 예는 있는데 회사에 무슨 이득인지 없어요.
c However, CSR is expensive. ~ 누구에게 왜 문제인지 쓰세요. 가격에 민감한 시장이면 손님을 잃을 수 있어요.
c All businesses should do CSR because it is right. ~ 문제는 회사가 <b>이득을 보는지</b>예요. 옳은지로 답하면 안 돼요.
#wb3
+ Secondary research can also help at low cost. | Government data shows how many people of a certain age live in the area. | The owner can then judge whether the market is large enough. | Research may also show a gap that existing firms have not noticed.
- Research also takes time, which can be a disadvantage. | While the owner is collecting data, a rival may open first. | People also do not always do what they say in a survey. | A customer may promise to buy a product but choose a cheaper one in the shop.
c Market research is asking people questions. ~ 1차 조사만 말했어요. 2차 자료까지 넣어 정보를 모으고 분석하는 일이라고 쓰세요.
c It is important because the business knows what people want. ~ 알고 나서 무엇을 바꾸는지가 있어야 해요. 제품, 가격, 위치요.
c If they do not do research, they will fail. ~ 너무 단정해요. 실패할 <b>위험이 커진다</b>고 쓰세요.
c But research costs money. ~ 새 회사라는 상황과 이으세요. 현금이 적어 표본도 작아져요.
c Market research is very important. ~ 문제를 되풀이했어요. 얼마나, 무엇과 견주어 중요한지 쓰세요.
#wb4
+ A low price can also discourage other firms from entering. | New rivals see that the profit margin is small, so the market looks less attractive. | Early customers may also recommend the product to their friends. | The business can then build brand awareness with less spending on advertising.
- Customers may also leave when the price rises. | They bought the product because it was cheap, not because they preferred the brand. | Large rivals could also react by cutting their own prices. | They have more cash, so they can survive a price war for longer than a new firm.
c Penetration pricing is a low price. ~ <b>처음에</b> 낮게 시작해 점유율을 얻은 다음 올린다는 것까지 써야 해요.
c Many customers will buy it because it is cheap. ~ 수요가 탄력적일 때라는 조건을 넣으면 개념 점수가 나와요.
c The business becomes famous. ~ 인지도 ↑ → 재구매나 단위비용 ↓ 로 이어 보세요.
c However, the profit is low. ~ 새 회사에 왜 위험한지로 가야 해요. 현금이 먼저 떨어질 수 있어요.
c It is a good strategy for a new business. ~ 어떤 시장, 어떤 자금일 때인지 조건이 없어요.
#wb5
+ Banks and suppliers also look closely at cash. | A bank usually asks for a cash flow forecast before it lends money. | New firms also receive less trade credit, because suppliers do not know them yet. | They must therefore pay for materials before customers pay them.
- Profit also attracts the money that a business needs to grow. | Investors buy shares because they expect dividends in the future. | Retained profit is also a source of finance without interest. | Too much unused cash may even show that the owner is missing good opportunities.
c Cash is money and profit is also money. ~ 둘의 차이가 이 문제의 핵심이에요. 이윤 = 매출 − 비용, 현금 = 지금 쓸 수 있는 돈.
c A business needs cash to pay for things. ~ 무엇을 언제 내야 하는지 쓰세요. 월세, 임금은 기다려 주지 않아요.
c If there is no cash, the business closes. ~ 이윤이 나도 닫을 수 있다는 점을 외상 판매로 설명하세요.
c Profit is important too because owners want money. ~ 오래 버티려면 왜 이윤이 필요한지로 바꾸세요.
c Both are important. ~ 견주라는 문제예요. 짧은 기간은 현금, 긴 기간은 이윤처럼 나누세요.
#wb6
+ A flat structure also costs less. | The firm pays fewer managers, so it can spend more on staff or equipment. | Managers are also closer to customers and hear about problems earlier. | This is valuable when a growing firm needs to change its products quickly.
- Managers may also suffer from stress. | With fifteen people to supervise, there is little time for training or feedback. | Important mistakes may then be noticed too late. | A growing firm could reduce this problem by creating small teams with experienced leaders.
c A flat structure has few levels. ~ 관리 범위가 넓다는 것까지 써야 장단점의 까닭이 나와요.
c Communication is faster. ~ 왜 빠른지와 그래서 무엇이 좋은지, 두 고리가 필요해요.
c A tall structure has many managers. ~ 설명일 뿐이에요. 성장하는 회사에 어떤 뜻인지 쓰세요.
c Workers can get a promotion in a tall structure. ~ 좋은 점이에요. 좋은 직원이 남는다는 결과로 이으세요.
c A flat structure is better because it is modern. ~ 까닭이 될 수 없어요. 직원의 솜씨, 회사 크기로 판단하세요.
#wb7
+ Training can also reduce resistance. | Some employees fear a new computer system because they think that they will fail. | Practice before the change gives them confidence. | Early success in one team can then persuade other teams to accept the new system.
- Communication alone may also not be enough. | If a worker loses income because of the change, an explanation will not solve the problem. | The firm may have to negotiate and offer money or a different job. | Some resistance is also useful, because employees may see real problems in the plan.
c Resistance to change means workers do not like change. ~ 뜻에 까닭(불안, 손해, 습관)을 붙이면 뒤에서 방법을 고를 수 있어요.
c The manager should talk to the workers. ~ 무엇을 말하고, 그래서 저항이 왜 주는지 쓰세요.
c They can also give them more money. ~ 어떤 저항에 돈이 통하는지 쓰세요. 소득을 잃는 경우예요.
c Sometimes the manager must be strict. ~ 언제인지가 빠졌어요. 회사가 곧 망할 만큼 급할 때예요.
c The best way is communication. ~ 고른 것은 좋아요. 다른 방법보다 왜 나은지를 한 문장 더 쓰세요.
#wb8
+ Money may also be the main need of some employees. | In Maslow’s hierarchy, people must satisfy basic needs before higher ones. | A low-paid worker who cannot pay the rent will value a pay rise more than praise. | Bonuses can also help a firm to keep good employees.
- Money may even have negative effects. | If each person receives an individual bonus, employees may stop helping each other. | Piece rate can also encourage workers to work too quickly and ignore quality. | Mayo showed that attention and good relationships at work can also raise output.
c Motivation is when people want to work. ~ 이론 이름을 서론에서 미리 꺼내면 글의 방향이 보여요.
c Money is important because everyone needs money. ~ Taylor나 Maslow의 이름과 내용을 붙여야 with reference to에 답한 거예요.
c Herzberg said money is not a motivator. ~ 정확히는 <b>위생 요인</b>이에요. 불만은 막지만 오래가는 의욕은 못 준다고 쓰세요.
c Workers also like holidays and nice bosses. ~ 이론과 이어지지 않은 예예요.
c So money is good but not the best. ~ 방향은 좋아요. 어떤 일, 어떤 직원인지로 나누면 A예요.
#wb9
+ JIT can also improve the quality of the products on the shelves. | Fruit that arrived this morning looks better than fruit from last week. | Computer systems can also order goods automatically when a product is sold. | Fewer mistakes are made, and managers have more time for customers.
- Frequent deliveries also have costs. | More lorries mean higher fuel costs and more pollution. | Small orders may also lose the discount for buying in bulk. | For tins and rice, which do not go out of date quickly, a larger stock may be cheaper.
c JIT means stock arrives just in time. ~ 이름을 풀어 썼어요. 필요할 때 받아 재고를 거의 두지 않는다고 쓰세요.
c The supermarket does not need a big warehouse. ~ 비용 ↓ → 현금 ↑ 로 이으세요.
c Food is fresh. ~ 슈퍼에 딱 맞는 점이에요. 버리는 음식 ↓ 까지 쓰면 적용과 분석이 함께 돼요.
c If the truck is late, there is a problem. ~ 빈 선반 → 손님이 경쟁사로 → 매출 ↓ 를 끝까지 쓰세요.
c JIT is useful for a supermarket. ~ 신선식품과 통조림을 나눠 판단하면 훨씬 좋은 결론이에요.
#wb10
+ This measure also shows how important a firm is to its community. | A hospital with 3,000 staff supports many families and local shops. | The government needs this information when it plans support for an area. | Other measures, such as profit, would not show this effect.
- The number itself may also be difficult to compare. | One firm may employ 100 full-time workers, while another employs 200 part-time workers. | The second firm looks larger, although both may use the same hours of work. | It is therefore better to use several measures together, such as revenue, capital employed and market share.
c The size of a business can be measured in many ways. ~ 어떤 방법들인지 두세 개를 적으면 견줄 준비가 돼요.
c If there are many workers, the business is big. ~ 왜 쓸모 있는지가 없어요. 모으기 쉽고 물가에 흔들리지 않아요.
c But some companies use robots. ~ 좋은 예예요. 직원은 적은데 매출은 크다는 결과를 꼭 쓰세요.
c Revenue is better. ~ 왜 나은지, 매출의 약점은 없는지 써야 해요.
c So the number of employees is not the best way. ~ 산업에 따라 다르다는 조건을 달면 판단이 깊어져요.
#wb11
+ Shareholders also expect a good return on their investment. | If profit is low for several years, they may sell their shares. | The share price then falls, and another company may take over the firm. | Managers of a public limited company therefore have a strong reason to focus on profit.
- Some organisations also exist for a different purpose. | A social enterprise uses its profit to help people, such as training homeless workers. | Even a large firm may accept lower profit now to increase its market share. | Trying to maximise profit in the short run could damage its reputation and long-term success.
c Profit maximisation means making a lot of profit. ~ 가능한 <b>가장 큰</b> 이윤을 말해요. 만족할 만한 이윤(satisficing)과 구별하세요.
c Every business wants money. ~ 이윤이 어디에 쓰이는지로 바꾸세요. 재투자, 위험의 보상.
c But a charity does not want profit. ~ 좋은 예예요. 그럼 목표가 무엇인지까지 쓰세요.
c New businesses want to survive. ~ 왜 생존이 먼저인지 현금과 이으세요.
c So profit is the main objective of most businesses. ~ should와 every를 물었어요. 회사의 단계와 종류로 나눠 답하세요.
#wb12
+ SWOT also brings people from different departments together. | A sales manager may see a threat that the finance manager has not noticed. | The discussion helps everyone to understand the plan. | Because it is cheap and simple, even a very small business can use it.
- The method also does not show which factor matters most. | A list may contain ten strengths, but only one of them may win customers. | Managers must still decide what to do, and the table does not tell them how. | Other tools, such as a cash flow forecast, are needed to check whether the plan is possible.
c SWOT is strengths, weaknesses, opportunities and threats. ~ 앞의 둘은 내부, 뒤의 둘은 외부라고 나눠야 이해한 게 보여요.
c It helps a business to know itself. ~ 알고 나서 무엇을 고르는지, 강점과 기회를 맞추는 예가 필요해요.
c For example, a strength is good workers. ~ 일반적인 예예요. 빵집, 카페처럼 상황을 정해 보세요.
c But SWOT can be wrong. ~ 왜 틀릴 수 있는지 쓰세요. 약점을 숨기거나 옛날 정보예요.
c SWOT is useful for a business. ~ 얼마나, 어떻게 쓸 때인지 조건이 없어요.
#wb13
+ Marketing can also be cheaper in a niche market. | The business knows exactly who its customers are, such as vegan runners. | It can advertise in one online group instead of on national television. | Satisfied customers often tell others with the same interest.
- Success may also attract larger competitors. | If the niche becomes profitable, a big firm can copy the product. | It has lower unit costs because of economies of scale. | The small firm may then lose its customers unless it has a strong brand or a patent.
c A niche market is a small market. ~ 작고 <b>특별한 필요</b>가 있는 시장이라고 써야 해요.
c There is less competition. ~ 왜 큰 회사가 안 들어오는지 쓰면 분석이 돼요.
c A mass market has more customers. ~ 작은 회사가 왜 거기서 이기기 어려운지로 이으세요. 단위비용이 높아요.
c The price can be higher in a niche market. ~ 까닭(대체재가 적음)을 붙이세요.
c A small business should choose a niche market. ~ 언제 위험한지가 결론에 없어요. 시장이 충분히 큰지가 조건이에요.
#wb14
+ The model also reminds firms to prepare for the future. | If the main product is already mature, sales will probably fall one day. | The firm should therefore use its cash to develop new products now. | This keeps total revenue more stable over many years.
- The model also describes sales but does not explain them. | Sales may fall because of bad weather, a recession or a new rival. | Each cause needs a different answer, and the curve cannot show which one is true. | Managers should therefore use it together with market research.
c The product life cycle has four stages. ~ 네 단계의 이름과 매출이 어떻게 변하는지 쓰세요.
c In introduction, sales are low. ~ 그래서 마케팅을 어떻게 하는지가 문제의 핵심이에요.
c In decline, the product is finished. ~ 수명 연장 전략으로 살릴 수 있어요. 끝이라고 단정하면 안 돼요.
c Not all products are the same. ~ 좋은 시작이에요. 짧은 유행 상품과 오래 팔리는 상품의 예를 드세요.
c It is a useful model for managers. ~ 무엇에는 쓸모 있고 무엇에는 못 쓰는지 나눠서 판단하세요.
#wb15
+ A website can also reach many more customers. | A shop serves people who live nearby, but a website is open all day in every city. | The retailer can also collect data about what customers look at. | It can then send offers that match their interests.
- Shops also work as advertising for the brand. | People see the window every day, even when they are not planning to buy. | Without shops, the firm may have to spend much more on online advertisements. | Older customers who prefer shops may also move to a competitor.
c Online shopping is very popular now. ~ 배경일 뿐 점수가 없어요. 바로 이 회사의 비용이나 매출로 들어가세요.
c The company can save rent. ~ 좋아요. 아낀 돈으로 무엇을 하는지까지 이으세요.
c But customers cannot try the clothes. ~ 옷 가게에 딱 맞는 점이에요. 반품 ↑ → 비용 ↑ 로 이으세요.
c Some people like shops. ~ 어떤 손님이고 매출의 얼마인지가 빠졌어요.
c So the company should sell online and also in shops. ~ 가운데 길은 좋아요. 어떤 매장을 남길지까지 쓰면 A예요.
#wb16
+ A loan can also be faster to arrange. | The bank may decide within weeks, while selling shares needs lawyers and new investors. | The interest is also a cost, so it reduces the tax that the company pays. | If sales grow as expected, the loan is the cheaper choice in the long run.
- More debt also makes the company look riskier. | If its gearing is already high, banks may refuse or ask for a higher interest rate. | New shareholders may also bring useful experience and contacts. | However, a private limited company must find them itself, because it cannot sell shares to the public.
c A bank loan is money from a bank. ~ 이자를 내고 정한 기간에 갚는다는 두 가지가 있어야 해요.
c The company must pay interest. ~ 매출이 나쁜 해에도 내야 한다는 위험으로 이으세요.
c Share capital is free money. ~ 틀렸어요. 갚지 않지만 <b>지분과 배당</b>을 내주는 거예요.
c The owners lose some control. ~ 좋은 점이에요. 누구에게 왜 중요한지(가족 회사) 쓰세요.
c The company should use both. ~ 비율이나 순서가 없어요. 지금의 기어링과 현금흐름으로 판단하세요.
#wb17
+ The analysis also helps the owner to test different ideas. | For example, the owner can see how the target changes if the rent is £300 higher. | The margin of safety shows how far sales can fall before the café makes a loss. | A bank may also ask for this information before it gives a loan.
- Costs may also change after the café opens. | The price of coffee beans can rise suddenly, and staff may need overtime pay. | Sales also differ between a rainy Monday and a sunny Saturday. | The owner should therefore repeat the calculation every few months.
c Break-even is when there is no profit and no loss. ~ 정확해요. 총수입 = 총비용이라고 덧붙이세요.
c It tells the café how many coffees to sell. ~ 그 숫자를 어디에 쓰는지로 이으세요. 예상 손님 수와 견줘요.
c The formula is fixed costs divided by contribution. ~ 식만 쓰지 말고 카페의 숫자를 넣어 보이세요.
c But it is not always true. ~ 어떤 가정이 카페에서 깨지는지 쓰세요. 여러 메뉴, 버리는 음식.
c It is a useful tool for a new café. ~ 무엇에 쓸모 있고 무엇과 함께 써야 하는지 조건이 없어요.
#wb18
+ Ratios also help managers to find problems early. | A current ratio that falls from 2 to 1.1 warns them that cash may soon be short. | They can then act before suppliers stop delivering. | Ratios can also be used as clear targets for each department.
- Comparisons may also be unfair. | Two companies may use different accounting methods for the value of their machines. | A supermarket also normally has a lower profit margin than a jewellery shop. | A ratio therefore has meaning only next to past figures or similar firms.
c Ratios are numbers from the accounts. ~ 두 숫자를 견주어 성과를 보인다고 쓰고 예를 하나 드세요.
c The profit margin shows the profit. ~ 매출의 <b>몇 퍼센트</b>인지를 보여 줘요. 이 차이가 핵심이에요.
c If the ratio is high, the business is good. ~ 언제나 그렇지는 않아요. 유동비율은 너무 높아도 현금이 놀고 있는 거예요.
c Ratios do not show everything. ~ 무엇을 못 보여 주는지 쓰세요. 직원의 사기, 평판, 앞으로의 일.
c So ratios are useful but not perfect. ~ 누구나 쓰는 결론이에요. 무엇과 함께 쓰면 되는지까지 가세요.
#wb19
+ A strong culture can also reduce labour turnover. | People who share the values of the firm feel that they belong there. | They are less likely to leave for slightly higher pay. | The business saves money on recruitment and keeps its experience.
- Problems may also appear during a merger. | Two strong cultures can clash when they have different ideas about work. | One firm may value quick decisions, while the other follows strict rules. | Good employees may leave, and the expected savings may never appear.
c Organisational culture is how people behave in a company. ~ 함께 가진 <b>가치와 믿음</b>에서 나온다는 말을 더하세요.
c A strong culture makes a good team. ~ 관리자에게 묻지 않고 결정한다 → 빠른 서비스처럼 결과를 쓰세요.
c For example, Google has a good culture. ~ 이름만 있는 예예요. 어떤 문화가 무엇을 낳았는지 필요해요.
c But sometimes it is hard to change. ~ 시장이 빨리 바뀔 때 왜 문제인지로 이으세요.
c A strong culture is an advantage. ~ always에 답하지 않았어요. 문화의 내용이 시장과 맞는지가 조건이에요.
#wb20
+ Flow production can also make the quality more consistent. | Each loaf has the same weight, shape and baking time. | Supermarkets want this, because their customers expect the same product every day. | A large contract could then give the bakery a stable income.
- The bakery may also become less flexible. | If one machine breaks, all production stops. | Workers who do the same simple task all day may feel bored and leave. | The bakery could instead use larger batches first and test whether supermarkets really want its bread.
c Flow production is when machines make things. ~ 끊임없이, 똑같은 것을, 많이 만든다는 세 가지가 있어야 해요.
c It is faster than batch production. ~ 그래서 단위비용이 왜 내려가는지 쓰세요.
c The bakery can make more bread and more money. ~ 팔 곳이 있을 때만 맞아요. 수요를 먼저 확인해야 해요.
c But machines are expensive. ~ 고정비 ↑ → 많이 팔아야 본전으로 이으세요.
c The bakery should change because it is growing. ~ 성장만으로는 부족해요. 주문량과 손님이 다양함을 원하는지로 판단하세요.
#wb21
+ TQM can also increase the motivation of workers. | They are trusted to check their own work and suggest improvements. | Herzberg described responsibility as a motivator. | Workers who feel responsible may stay longer and make fewer mistakes.
- Quality control may also be enough for some manufacturers. | A small number of trained inspectors can check simple products at low cost. | TQM needs years to change the culture of the firm, and the results are not immediate. | If a dangerous product must be perfect, the firm may need both systems.
c TQM is when everyone checks quality. ~ 좋아요. 만드는 <b>과정마다</b>라는 말을 넣으면 QC와의 차이가 보여요.
c Quality control checks at the end. ~ 그래서 어떤 낭비가 생기는지 쓰세요. 이미 다 만든 것을 버려요.
c TQM is better because the quality is high. ~ 불량 ↓ → 재료와 수리 비용 ↓ 로 까닭을 보이세요.
c But workers need training. ~ 비용과 시간이 어느 정도이고 누구에게 부담인지 이으세요.
c TQM is better than quality control. ~ 어떤 제조사일 때인지 조건이 없어요. 제품의 종류와 직원의 의욕이에요.
#wb22
+ An internal manager also needs less time to learn the job. | He or she already knows the products, the customers and the staff. | The business avoids the cost of advertising and long interviews. | This is useful when a manager leaves suddenly and must be replaced quickly.
- Internal recruitment also creates another empty job. | The business must still replace the person who was promoted. | Other candidates inside the firm may feel jealous and become less motivated. | If the business is performing badly, a person from outside may see the problems more clearly.
c Internal recruitment means choosing someone in the company. ~ 정확해요. 외부 모집의 뜻도 나란히 쓰세요.
c It is cheaper and faster. ~ 왜 그런지 쓰세요. 광고, 긴 면접, 적응 시간이 줄어요.
c Workers are happy if they get a promotion. ~ 다른 직원의 의욕까지 넓히세요. 승진의 기회가 보여요.
c External people have new ideas. ~ 언제 새 생각이 필요한지로 이으세요. 성과가 나쁠 때예요.
c Both ways are good. ~ 고르지 않았어요. 회사의 상황을 하나 정해서 판단하세요.
#wb23
+ Democratic leadership also develops future managers. | Employees who take part in decisions learn to compare options and take responsibility. | The firm can later promote its own people. | This is especially useful in creative firms, where good ideas come from many people.
- Some employees may also not be able to help. | New workers may not know enough to give useful opinions. | Others may prefer clear instructions and feel stressed by responsibility. | A leader may therefore need a different style for each team.
c A democratic leader asks people for ideas. ~ 마지막 결정은 리더가 할 수 있다는 점까지 쓰면 정확해요.
c Workers feel happy and work hard. ~ 존중받음 → 결정을 받아들임 → 의욕 ↑ 의 순서로 쓰세요.
c An autocratic leader is bad. ~ 급할 때는 효과적이에요. 나쁘다고 단정하면 평가를 못 해요.
c It takes a long time to decide. ~ 언제 큰 문제인지 예를 드세요. 화재, 마감 직전.
c Democratic leadership is the best. ~ 문제의 말을 그대로 받아들였어요. 상황에 맞추는 접근으로 답하세요.
#wb24
+ Family background may also play a part. | Children of business owners see how their parents deal with customers and risk. | They may also receive money and contacts when they start. | This makes it look as if they were born with a special talent.
- Good timing and support also affect success. | A person with an ordinary personality may succeed when a new market suddenly opens. | Training programmes and experienced advisers can reduce common mistakes. | If skills could not be learned, business education would have no effect.
c An entrepreneur is a person who starts a business. ~ <b>위험을 지고</b>라는 말이 빠지면 뜻이 반쪽이에요.
c Some people are born creative. ~ 그 성격이 사업에서 어떻게 도움이 되는지 쓰세요.
c For example, Steve Jobs was a genius. ~ 이름과 칭찬만 있어요. 어떤 능력을 어떻게 얻었는지로 써야 해요.
c But people can learn in school. ~ 무엇을 배우는지 쓰세요. 현금흐름, 시장 조사.
c I think they are both born and made. ~ 어느 쪽이 더 큰지와 까닭이 있어야 판단이에요.
#wb25
+ The manufacturer may also gain access to new markets. | A factory in Asia is closer to millions of new customers. | It can also avoid some tariffs by producing inside the region. | Lower costs and higher sales could then finance new designs.
- Long delivery times are also a serious problem in fashion. | A ship may need six weeks, but a trend can change in four. | The firm may then have too much of the wrong product. | Changes in the exchange rate could also remove part of the savings.
c In some countries, workers get low wages. ~ 옷은 사람 손이 많이 들어 임금이 비용의 큰 부분이라는 말로 이으세요.
c The company can make more profit. ~ 가격을 내리거나 마진을 늘리는 두 길 가운데 하나를 설명하세요.
c But the workers in our country lose their jobs. ~ 회사에 어떤 영향인지로 돌아오세요. 평판과 정리 해고 비용이에요.
c The quality may be bad. ~ 왜 관리가 어려운지(거리, 언어)와 결과(반품)를 쓰세요.
c It is not ethical, so the company should not move. ~ 한 가지 까닭만으로 끝냈어요. 비용, 품질, 속도와 견주세요.
#wb26
+ A takeover also removes a competitor from the market. | The chain gains its market share and its best locations at once. | Finding new sites and building each shop could take many years. | In a mature market with few free sites, this may be the only way to grow quickly.
- The price of a takeover may also be too high. | Other firms may offer more money, so the buyer pays more than the business is worth. | It may have to borrow a large amount, which increases its gearing. | The government may also stop a takeover that reduces competition.
c A takeover is when one company buys another company. ~ 정확해요. 내부 성장의 뜻도 나란히 써야 견줄 수 있어요.
c The supermarket becomes bigger very fast. ~ 커져서 무엇이 좋은지 이으세요. 납품업체와의 협상력 ↑.
c Organic growth is slow but safe. ~ 왜 안전한지 쓰세요. 자기 이윤으로, 같은 문화로 커져요.
c In a takeover, workers may lose jobs. ~ 회사에 어떤 문제가 되는지로 돌리세요. 불안 → 좋은 직원이 떠남.
c A takeover is better because it is faster. ~ 속도만으로 정했어요. 가격, 문화, 정부의 규제를 함께 저울질하세요.
#wb27
+ A budget also helps the owner to plan ahead. | It may show that cash will be short in January, when customers spend less. | The owner can then arrange an overdraft early. | A clear budget can also persuade a bank that the business is well managed.
- Preparing a budget also uses valuable time. | The owner of a small shop may also serve customers, order goods and do the cleaning. | A very detailed budget could therefore cost more than it saves. | A simple monthly budget that is updated often may be enough.
c A budget is a plan for money. ~ 앞으로의 <b>수입과 지출</b>을 정한 계획이라고 구체적으로 쓰세요.
c It helps the business to not spend too much. ~ 실제와 견주어 차이(variance)를 찾는다는 과정이 필요해요.
c Small businesses have little money. ~ 그래서 예산이 왜 더 중요한지로 이으세요. 실수 하나를 버티기 어려워요.
c But the budget can be wrong. ~ 왜 틀리는지 쓰세요. 새 회사는 지난 자료가 없어요.
c Budgeting is important for a small business. ~ 문제를 되풀이했어요. 얼마나 중요한지, 어떤 조건일 때인지 쓰세요.
`);
/* 자료 해석의 마지막 문제: C 답안만 더한다. A 답안은 qs[2]의 본보기 */
add(`
#wd1
c The price increased after the tax. ~ 얼마나 올랐는지 표의 숫자가 없어요. £0.20이에요.
c So consumers pay the tax. ~ 일부만 냈어요. £0.25 가운데 £0.20은 소비자, £0.05는 생산자예요.
c They still buy it because they like sugar. ~ 비탄력적 수요(PED = −0.5)라는 말로 바꿔야 해요.
#wd2
c The interest rate went up and inflation went down. ~ 방향은 맞지만 숫자가 없어요. 1% → 5%, 7% → 4%.
c So the decision was good. ~ 한쪽만 봤어요. 실업률이 4%에서 6%로 오른 것이 표에 있어요.
c High interest rates are bad for people. ~ 왜 그런지, 이 자료에서 무엇으로 보이는지 이으세요.
#wd3
c The best output is 5 because the bakery sells the most. ~ 많이 파는 것과 이윤이 큰 것은 달라요. MC = MR인 4상자예요.
c The profit is 5 × 20 = £100. ~ 이건 총수입이에요. 총비용을 빼야 이윤이에요.
c The bakery should make more bread. ~ 5번째 상자는 £28이 들고 £20을 벌어요. 더 만들면 손해예요.
#wd4
c Revenue increased, so the company did well. ~ 매출만 봤어요. 이윤율은 떨어졌어요.
c Cost of sales also increased from 300 to 390. ~ 숫자를 옮겨 적기만 했어요. 매출총이익률 40% → 35%로 계산해야 분석이에요.
c The current ratio is 1.2, which is bad. ~ 지난해의 2와 견주고 왜 걱정인지(곧 갚을 돈) 쓰세요.
#wd5
c The labour turnover is 45%, which is high. ~ 좋아요. 업계 평균 25%와 견주면 더 강해요.
c The company should pay more money. ~ 표의 £11.50과 £12.80을 근거로 쓰세요.
c Workers will be happy and stay. ~ Herzberg 같은 이론과, 임금을 올리는 비용도 말해야 추천이 돼요.
#wd6
c Option 2 is better because the price is higher. ~ 가격이 아니라 이윤으로 견줘야 해요. £1,500과 £1,320이에요.
c The company gets £18 for each T-shirt. ~ 변동비 £7을 빼야 하나당 남는 돈이에요.
c So choose Option 2. ~ 위험(안전 한계)과 예측의 한계를 살피지 않았어요.
#wd7
c Demand increases, so the price goes up. ~ 새 균형이 어디인지 표로 구해야 해요. £5, 70톤이에요.
c At £4 people want 90 tonnes. ~ 좋은 계산이에요. 공급 50톤과 견주어 40톤 부족이라고 이으세요.
c The farmers are happy. ~ 값이 오르면 공급량이 는다고 써야 해요.
#wd8
c The new company will have 60%. ~ 맞아요. C 회사의 세 배라는 뜻까지 읽어 주세요.
c This is a monopoly, so the price goes up. ~ 60%라고 바로 단정할 수 없어요. 진입 장벽과 남은 경쟁자를 봐야 해요.
c The government should stop it. ~ 규모의 경제라는 반대쪽이 빠졌고, 자료에 없는 것도 말하지 않았어요.
#wd9
c GDP increased from 200 to 212, so people are richer. ~ 명목 GDP예요. 물가 4%를 빼면 실질은 2%쯤만 늘었어요.
c The population also increased. ~ 그래서 1인당으로는 1%쯤이라고 이어야 해요.
c Living standards improved. ~ 분배, 여가, 건강은 자료에 없다는 한계를 쓰세요.
#wd10
c The policy is better in Country X because the MPC is higher. ~ 좋아요. 승수 5와 2를 계산해서 보이면 더 강해요.
c Country X has 9% unemployment, which is bad. ~ 나쁘다가 아니라 남는 자원이 있어 생산을 늘릴 수 있다는 뜻이에요.
c Country Y does not need the policy. ~ 까닭이 없어요. 일할 사람이 모자라 물가만 오를 수 있어요.
#wd11
c The pound is weaker now. ~ $1.50 → $1.20, 20% 떨어졌다고 숫자로 쓰세요.
c Exports are cheaper and imports are expensive. ~ 재킷 $120 → $96, 노트북 £400 → £500을 계산해 보이세요.
c This is good for the UK. ~ 수입 물가가 올라 인플레이션이 생길 수 있어요. 한쪽만 봤어요.
#wd12
c Sales went up from 4 to 4.5, so the brand is successful. ~ 시장은 25% 자랐는데 이 브랜드는 12.5%만 자랐어요.
c The market is also bigger. ~ 두 숫자를 이어 점유율 20% → 18%를 구해야 해요.
c The brand should advertise more. ~ 왜 뒤처졌는지 모른 채 처방했어요. 먼저 까닭을 조사해야 해요.
#wd13
c The shop has no money in February. ~ 정확히는 −£3,000이에요. 계산한 숫자를 쓰세요.
c It should get a loan from the bank. ~ 한 달짜리 문제에 긴 대출은 안 맞아요. 당좌대월이 알맞아요.
c Then it can pay everything. ~ 3월에 £10,000이 되어 갚을 수 있다는 근거를 표에서 가져오세요.
#wd14
c Output increased, so the factory is more efficient. ~ 생산량과 효율은 달라요. 직원 한 사람당은 150 → 120개로 줄었어요.
c There are five more workers. ~ 그래서 생산성이 어떻게 됐는지까지 계산하세요.
c Fixed costs did not change. ~ 하나당 고정비가 £24 → £20으로 줄었다는 뜻을 놓쳤어요.
#wd15
c The shop is better because £250,000 is a big number. ~ 가장 좋은 결과만 봤어요. 확률을 곱한 기대값으로 견줘야 해요.
c The website is cheaper. ~ 순이득 £70,000과 £50,000을 나란히 놓으세요.
c I recommend the shop. ~ 실패하면 £50,000을 잃어요. 어떤 회사라면 버틸 수 있는지 조건을 다세요.
`);
}

;
/* 과학 쓰기. ESSAYS에 더한다.
   kind x: 6점 설명(순서대로 까닭 잇기), p: 실험 설계, v: 결과 해석과 실험 평가
   #id 단원 제목 / Q 영어 문제 :: 한국어 / T 표(| 칸, ; 줄) / k 핵심 용어 / * 점수 받는 문장 :: 한국어 (여섯 개, 이어 읽으면 A 답안) / c C 답안의 문장 ~ 설명 */
{
let e;
const add = (kind, s, t) => { for (const l of t.trim().split('\n')) { const x = l.slice(2).trim();
  if (l[0] === '#') { const [id, u, ...r] = l.slice(1).trim().split(' '); e = { id, kind, s, u: u.split(','), t: r.join(' '), pt: [], C: [] }; ESSAYS.push(e); }
  else if (l[0] === 'Q') [e.q, e.ko] = x.split(' :: '); else if (l[0] === 'T') e.tb = x.split(' ; ').map(r => r.split(' | ')); else if (l[0] === 'k') e.k = x.split(', ');
  else if (l[0] === '*') e.pt.push(x.split(' :: ')); else if (l[0] === 'c') e.C.push(x.split(' ~ ')); } };
add('x', 'chem', `
#sx1 c1 이온화 에너지의 흐름
Q Explain why the first ionisation energy generally increases from sodium to argon. (6) :: 나트륨에서 아르곤으로 갈수록 제1 이온화 에너지가 대체로 커지는 까닭을 설명하세요.
k ionisation energy, nuclear charge, shielding, shell, attraction
* The first ionisation energy is the energy needed to remove one mole of electrons from one mole of gaseous atoms. :: 정의부터 써요.
* Across Period 3, the number of protons increases, so the nuclear charge increases. :: 양성자가 늘어 핵전하가 커져요.
* The outer electrons are added to the same shell, so shielding stays about the same. :: 같은 껍질이라 가림 효과는 비슷해요.
* The atomic radius therefore decreases. :: 그래서 원자가 작아져요.
* The attraction between the nucleus and the outer electron becomes stronger. :: 핵이 바깥 전자를 더 세게 끌어요.
* More energy is therefore needed to remove this electron. :: 떼어 내는 데 에너지가 더 들어요.
c Argon has more electrons than sodium, so it needs more energy. ~ 전자가 많아서가 아니에요. <b>양성자</b>가 많아 더 세게 끌어요.
c The atoms get smaller across the period. ~ 맞아요. 왜 작아지는지(핵전하 ↑, 같은 껍질)를 앞에 써야 점수가 이어져요.
c So it is harder to take an electron. ~ 핵과 바깥 전자 사이의 <b>인력</b>이라는 말이 필요해요.
#sx2 c2 다이아몬드와 흑연
Q Explain why diamond is hard and does not conduct electricity, but graphite is soft and conducts electricity. (6) :: 다이아몬드는 단단하고 전기가 안 통하는데, 흑연은 무르고 전기가 통하는 까닭을 설명하세요.
k covalent bonds, layers, delocalised electrons, giant structure, intermolecular forces
* Diamond and graphite are both giant covalent structures of carbon. :: 둘 다 탄소의 거대 공유 구조예요.
* In diamond, each carbon atom forms four strong covalent bonds in a tetrahedral structure. :: 다이아몬드는 탄소마다 결합이 네 개예요.
* This rigid structure is very hard to break, and there are no free electrons to carry charge. :: 그래서 단단하고, 전하를 나를 전자가 없어요.
* In graphite, each carbon atom forms only three covalent bonds, which makes flat layers. :: 흑연은 세 개만 묶여 층을 이뤄요.
* Only weak forces act between the layers, so they can slide over each other. :: 층 사이의 힘이 약해 미끄러져요.
* The fourth electron of each atom is delocalised and can move through the structure, so graphite conducts electricity. :: 남은 전자가 돌아다녀 전기가 통해요.
c Diamond is hard because it has strong bonds. ~ 흑연에도 센 공유 결합이 있어요. <b>네 개씩, 입체로</b> 묶였다는 구조를 써야 해요.
c Graphite has layers that move. ~ 층 사이의 힘이 <b>약해서</b>라는 까닭이 빠졌어요.
c Graphite conducts because it is like a metal. ~ 비유는 점수가 없어요. 비편재화된 전자가 움직인다고 쓰세요.
#sx3 c3 물의 양으로 식 구하기
Q Describe how you would use an experiment to find x in the formula of hydrated copper(II) sulfate, CuSO₄·xH₂O. (6) :: 수화된 황산구리(II) CuSO₄·xH₂O의 x를 실험으로 구하는 방법을 설명하세요.
k mass, constant mass, moles, ratio, anhydrous
* Weigh an empty crucible, then add the hydrated crystals and weigh it again. :: 빈 도가니와 결정을 넣은 도가니의 질량을 재요.
* Heat the crucible gently to remove the water, until the blue crystals become white. :: 파란 결정이 하얘질 때까지 약하게 가열해요.
* Let it cool and weigh it, then repeat heating and weighing until the mass is constant. :: 질량이 일정해질 때까지 되풀이해요.
* Subtract the masses to find the mass of anhydrous salt and the mass of water lost. :: 빼서 무수염과 물의 질량을 구해요.
* Divide each mass by its molar mass to find the moles of CuSO₄ and of H₂O. :: 각각 몰 질량으로 나눠요.
* Divide the moles of water by the moles of CuSO₄ to find x. :: 몰의 비가 x예요.
c Heat the crystals and the water goes away. ~ 언제까지 가열하는지가 없어요. <b>질량이 일정해질 때까지</b>가 핵심이에요.
c Then weigh it and find the difference. ~ 무엇과 무엇의 차이인지 쓰세요. 물의 질량이에요.
c The difference is x. ~ 질량을 그대로 쓰면 안 돼요. 몰로 바꿔 비를 구해야 해요.
#sx4 c14 진짜 기체와 이상 기체
Q Explain why real gases do not behave ideally at high pressure and low temperature. (6) :: 높은 압력과 낮은 온도에서 실제 기체가 이상 기체처럼 행동하지 않는 까닭을 설명하세요.
k volume of particles, intermolecular forces, collisions, ideal gas
* The ideal gas model assumes that particles have no volume and no forces between them. :: 이상 기체는 입자의 부피와 힘이 없다고 봐요.
* At high pressure, the particles are pushed close together. :: 압력이 높으면 입자가 가까워져요.
* The volume of the particles themselves is then no longer negligible compared with the volume of the container. :: 입자 자신의 부피를 무시할 수 없어요.
* At low temperature, the particles move slowly and have less kinetic energy. :: 온도가 낮으면 느려져요.
* The intermolecular forces between them therefore become important. :: 그래서 분자 사이의 힘이 중요해져요.
* These attractions reduce the force of collisions with the walls, so the pressure is lower than the ideal gas equation predicts. :: 벽을 덜 세게 때려 압력이 예측보다 낮아요.
c Real gases are different from ideal gases. ~ 문제를 되풀이했어요. 이상 기체의 두 가정을 쓰고 시작하세요.
c At high pressure the gas is squeezed. ~ 그래서 <b>입자 자신의 부피</b>를 무시할 수 없다고 이어야 해요.
c At low temperature the gas becomes a liquid. ~ 그럴 수 있지만 까닭이 아니에요. 분자 사이의 힘을 말해야 해요.
#sx5 c5 3주기의 녹는점
Q Explain the differences in melting point between sodium, silicon and sulfur (S₈). (6) :: 나트륨, 규소, 황(S₈)의 녹는점이 다른 까닭을 설명하세요.
k metallic bonding, giant covalent, simple molecular, London forces
* Sodium has metallic bonding between positive ions and delocalised electrons. :: 나트륨은 금속 결합이에요.
* It has only one outer electron per atom, so this attraction is fairly weak and the melting point is quite low. :: 바깥 전자가 하나라 비교적 약해요.
* Silicon has a giant covalent structure. :: 규소는 거대 공유 구조예요.
* Many strong covalent bonds must be broken, so its melting point is very high. :: 센 결합을 많이 끊어야 해서 아주 높아요.
* Sulfur consists of simple S₈ molecules with London forces between them. :: 황은 분자이고 사이에 런던 힘이 있어요.
* Only these weak forces are overcome when it melts, so its melting point is much lower than that of silicon. :: 약한 힘만 끊으면 돼서 규소보다 훨씬 낮아요.
c Silicon has strong bonds, so the melting point is high. ~ 결합의 이름과 구조(giant covalent)를 써야 해요.
c Sulfur has weak bonds. ~ 가장 흔한 실수예요. S–S 결합이 아니라 <b>분자 사이의 힘</b>이 약해요.
c Sodium is a metal, so it is in the middle. ~ 까닭이 아니에요. 비편재화된 전자와 이온 사이의 인력으로 설명하세요.
#sx6 c15 할로젠의 반응성
Q Explain why chlorine displaces bromine from a solution of potassium bromide, and describe what you would see. (6) :: 염소가 브로민화 칼륨 용액에서 브로민을 밀어내는 까닭과 관찰할 내용을 쓰세요.
k displacement, oxidising agent, shells, electron, orange
* Chlorine atoms have fewer electron shells than bromine atoms. :: 염소는 껍질이 더 적어요.
* The outer shell is therefore closer to the nucleus and less shielded. :: 바깥 껍질이 핵에 가깝고 덜 가려져요.
* Chlorine attracts an extra electron more strongly, so it is the stronger oxidising agent. :: 전자를 더 세게 끌어 더 센 산화제예요.
* It takes electrons from bromide ions, which are oxidised to bromine. :: 브로민화 이온에서 전자를 빼앗아요.
* The ionic equation is Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂. :: 이온 반응식이에요.
* The colourless solution turns orange because bromine is formed. :: 브로민이 생겨 주황색이 돼요.
c Chlorine is more reactive than bromine. ~ 맞지만 시작일 뿐이에요. 왜 반응성이 큰지 원자의 구조로 설명하세요.
c So it takes the place of bromine. ~ 전자를 누가 누구에게서 가져오는지 써야 해요.
c The colour changes. ~ 무슨 색에서 무슨 색으로인지 꼭 쓰세요. 무색 → 주황색.
#sx7 c7 결합과 엔탈피
Q Explain, in terms of bonds, why the combustion of methane is exothermic, and why a value from mean bond enthalpies may differ from the data book value. (6) :: 메테인의 연소가 발열인 까닭을 결합으로 설명하고, 평균 결합 엔탈피로 구한 값이 자료집과 다를 수 있는 까닭을 쓰세요.
k bond breaking, endothermic, exothermic, mean bond enthalpy, gaseous
* Energy is taken in to break the C–H bonds in methane and the O=O bonds in oxygen. :: 결합을 끊을 때 에너지가 들어가요.
* Energy is released when C=O bonds in carbon dioxide and O–H bonds in water form. :: 새 결합이 생길 때 에너지가 나와요.
* More energy is released than is taken in, so the enthalpy change is negative. :: 나온 것이 더 커서 ΔH가 음수예요.
* Mean bond enthalpies are average values from many different molecules. :: 여러 분자의 평균값이에요.
* The real bonds in methane or carbon dioxide may be slightly stronger or weaker than this average. :: 실제 결합의 세기는 평균과 달라요.
* They also apply only to gases, but water is a liquid under standard conditions. :: 기체에만 맞는데 표준 상태의 물은 액체예요.
c Burning gives out heat, so it is exothermic. ~ 뜻을 되풀이했어요. 결합을 끊고 만드는 에너지로 설명하세요.
c Breaking bonds releases energy. ~ 반대예요. 끊을 때 <b>들고</b> 만들 때 나와요. 가장 큰 실수예요.
c The values are different because of errors. ~ 실험 오차가 아니에요. 평균값이고 기체에만 맞기 때문이에요.
#sx8 c8 온도와 속도
Q Use the Maxwell–Boltzmann distribution to explain why a small increase in temperature causes a large increase in the rate of reaction. (6) :: 맥스웰–볼츠만 분포로, 온도를 조금만 올려도 반응 속도가 크게 빨라지는 까닭을 설명하세요.
k Maxwell–Boltzmann, activation energy, collisions, kinetic energy, distribution
* At any temperature, the particles have a range of kinetic energies. :: 입자의 에너지는 저마다 달라요.
* Only particles with energy equal to or greater than the activation energy can react when they collide. :: 활성화 에너지 이상이어야 반응해요.
* When the temperature rises, the peak of the curve becomes lower and moves to the right. :: 봉우리가 낮아지고 오른쪽으로 가요.
* A much larger proportion of particles now has energy above the activation energy. :: 넘는 입자의 비율이 크게 늘어요.
* The frequency of successful collisions therefore increases greatly. :: 성공한 충돌이 훨씬 잦아져요.
* Particles also move faster and collide more often, but this is only a small effect. :: 더 자주 부딪히기도 하지만 작은 효과예요.
c The particles move faster and collide more. ~ 맞지만 <b>작은</b> 까닭이에요. 크게 빨라지는 까닭은 에너지예요.
c They have more energy to react. ~ 활성화 에너지를 넘는 입자의 <b>비율</b>이 는다고 써야 해요.
c The activation energy goes down. ~ 틀렸어요. 온도는 활성화 에너지를 바꾸지 않아요. 촉매와 헷갈렸어요.
#sx9 c9 하버 공정의 조건
Q Explain the choice of temperature, pressure and catalyst in the Haber process. The forward reaction is exothermic. (6) :: 정반응이 발열인 하버 공정에서 온도, 압력, 촉매를 고른 까닭을 설명하세요.
k yield, rate, Le Chatelier, compromise, moles of gas
* A low temperature gives a higher yield, because the equilibrium shifts in the exothermic direction. :: 온도가 낮으면 발열 쪽으로 옮겨 가 수득률이 높아요.
* However, the rate would be too slow, so a compromise temperature of about 450 °C is used. :: 너무 느려서 약 450 °C로 절충해요.
* A high pressure shifts the equilibrium to the right, because there are fewer moles of gas on that side. :: 기체 몰이 적은 오른쪽으로 가요.
* It also increases the rate, because the molecules are closer together. :: 분자가 가까워 빨라지기도 해요.
* Very high pressure is expensive and dangerous, so about 200 atm is chosen. :: 비싸고 위험해서 약 200기압을 골라요.
* An iron catalyst increases the rate without changing the yield at equilibrium, so a lower temperature can be used. :: 철 촉매는 수득률은 안 바꾸고 빠르게 해요.
c A high temperature is used because it gives more ammonia. ~ 반대예요. 발열이라 온도가 높으면 수득률이 <b>낮아져요</b>. 속도 때문에 쓰는 거예요.
c High pressure is good for the reaction. ~ 왜인지 쓰세요. 기체 4몰 → 2몰이에요.
c The catalyst makes more ammonia. ~ 평형의 위치는 그대로예요. 더 <b>빨리</b> 도달하게 할 뿐이에요.
#sx10 c10 완충 용액
Q Explain how a buffer made from ethanoic acid and sodium ethanoate keeps its pH almost constant when small amounts of acid or alkali are added. (6) :: 에탄산과 에탄산 나트륨으로 만든 완충 용액이 pH를 거의 그대로 지키는 까닭을 설명하세요.
k buffer, equilibrium, conjugate base, large amounts, ratio
* The buffer contains large amounts of both CH₃COOH and CH₃COO⁻. :: 산과 짝염기가 모두 많아요.
* They are in equilibrium: CH₃COOH ⇌ CH₃COO⁻ + H⁺. :: 둘은 평형을 이뤄요.
* When acid is added, the extra H⁺ ions react with CH₃COO⁻ and the equilibrium shifts to the left. :: 산을 넣으면 짝염기가 H⁺를 잡아요.
* When alkali is added, OH⁻ ions react with H⁺ to form water. :: 염기를 넣으면 OH⁻가 H⁺와 물이 돼요.
* More CH₃COOH then dissociates to replace the H⁺ ions. :: 에탄산이 더 갈라져 채워요.
* The ratio of acid to conjugate base changes very little, so the pH stays almost constant. :: 비가 거의 안 변해 pH도 그대로예요.
c A buffer does not change its pH. ~ <b>거의</b> 안 변하는 거예요. 조금 넣었을 때만이라는 말도 필요해요.
c The acid is weak, so nothing happens. ~ 반응은 일어나요. H⁺와 OH⁻가 각각 무엇과 반응하는지 쓰세요.
c It neutralises the acid and the alkali. ~ 방향은 맞아요. 평형식을 쓰고 어느 쪽으로 가는지 보이세요.
#sx11 c16 전지가 전기를 만드는 방법
Q Explain how a cell made from zinc and copper half-cells produces a current. E°(Zn²⁺/Zn) = −0.76 V and E°(Cu²⁺/Cu) = +0.34 V. (6) :: 아연과 구리 반쪽 전지로 만든 전지에서 전류가 흐르는 까닭을 설명하세요.
k electrode potential, oxidised, reduced, salt bridge, electrons
* Zinc has the more negative electrode potential, so it loses electrons more easily. :: 아연이 전자를 더 쉽게 내놓아요.
* Zinc is oxidised at the anode: Zn → Zn²⁺ + 2e⁻. :: 아연이 산화돼요.
* The electrons flow through the wire from zinc to copper. :: 전자가 전선을 따라 구리로 가요.
* Copper ions gain these electrons at the cathode: Cu²⁺ + 2e⁻ → Cu. :: 구리 이온이 환원돼요.
* Ions move through the salt bridge to balance the charge and complete the circuit. :: 염다리로 이온이 움직여 전하를 맞춰요.
* The standard cell potential is 0.34 − (−0.76) = 1.10 V. :: 전압은 1.10 V예요.
c Electrons move from zinc to copper. ~ 왜 그 방향인지 전극 전위로 설명하세요.
c The electrons go through the salt bridge. ~ 틀렸어요. 전자는 <b>전선</b>, 염다리로는 <b>이온</b>이 가요.
c The voltage is 0.34 − 0.76 = −0.42 V. ~ 부호를 놓쳤어요. 음수를 빼면 더해져요. 1.10 V예요.
#sx12 c11 알켄과 브로민
Q Describe the mechanism of the reaction between ethene and bromine, and explain why ethene reacts but ethane does not at room temperature in the dark. (6) :: 에텐과 브로민의 반응 메커니즘을 설명하고, 어두운 실온에서 에테인은 반응하지 않는 까닭을 쓰세요.
k electrophilic addition, double bond, dipole, carbocation, curly arrow
* Ethene has a C=C double bond, which is an area of high electron density. :: 이중 결합에 전자가 몰려 있어요.
* As a bromine molecule approaches, the double bond repels its electrons and creates a dipole. :: 브로민 분자가 쏠림을 띠어요.
* A pair of electrons from the double bond attacks the δ+ bromine atom, and the Br–Br bond breaks. :: 이중 결합의 전자쌍이 δ+ 브로민을 공격해요.
* This forms a positive carbocation and a Br⁻ ion. :: 탄소 양이온과 Br⁻가 생겨요.
* The Br⁻ ion then uses its lone pair to bond with the carbocation, which gives 1,2-dibromoethane. :: Br⁻가 붙어 1,2-다이브로모에테인이 돼요.
* Ethane has only single bonds with low electron density, so it cannot attract the electrophile. :: 에테인은 단일 결합뿐이라 친전자체를 끌지 못해요.
c The double bond breaks and bromine joins. ~ 결과만 있어요. 전자쌍이 어디서 어디로 가는지 단계로 쓰세요.
c This is a substitution reaction. ~ 틀렸어요. 빠지는 것이 없으니 <b>첨가</b>예요.
c Ethane does not react because it is stable. ~ 왜 안정한지, 전자 밀도로 설명해야 해요.
#sx13 c17 가수분해 속도의 비교
Q Explain why 1-iodobutane is hydrolysed faster than 1-chlorobutane, and describe how this could be shown by experiment. (6) :: 1-아이오도뷰테인이 1-클로로뷰테인보다 빨리 가수분해되는 까닭과 확인하는 실험을 쓰세요.
k bond enthalpy, C–I, silver nitrate, precipitate, temperature
* During hydrolysis, the carbon–halogen bond must break. :: 탄소–할로젠 결합이 끊어져야 해요.
* The C–I bond is longer and has a lower bond enthalpy than the C–Cl bond. :: C–I가 더 길고 약해요.
* Less energy is needed to break it, so the reaction is faster. :: 에너지가 덜 들어 빨라요.
* To show this, add each halogenoalkane to ethanol and aqueous silver nitrate at the same temperature. :: 같은 온도에서 에탄올과 질산은 수용액에 넣어요.
* Measure the time until a precipitate appears in each tube. :: 앙금이 생길 때까지의 시간을 재요.
* The yellow precipitate of silver iodide appears before the white precipitate of silver chloride. :: 노란 AgI가 흰 AgCl보다 먼저 생겨요.
c Iodine is more reactive than chlorine. ~ 원소의 반응성은 반대예요. 여기서는 <b>C–I 결합이 약해서</b>예요.
c C–Cl is more polar, so it should be faster. ~ 극성보다 결합의 세기가 속도를 정해요.
c Add silver nitrate and look at the colour. ~ 무엇을 재는지, 무엇을 똑같이 두는지 빠졌어요.
#sx14 c12 알코올 구별하기
Q You are given propan-1-ol, propan-2-ol and 2-methylpropan-2-ol. Explain how chemical tests could identify each one. (6) :: 세 알코올을 화학 시험으로 가려내는 방법을 설명하세요.
k primary, secondary, tertiary, dichromate, aldehyde, ketone, Tollens
* Warm a sample of each alcohol with acidified potassium dichromate(VI). :: 산성 다이크로뮴산 칼륨과 데워요.
* 2-Methylpropan-2-ol is a tertiary alcohol, so it is not oxidised and the solution stays orange. :: 3차는 산화되지 않아 주황색 그대로예요.
* The primary and secondary alcohols are oxidised, and the solution turns green. :: 1차와 2차는 초록이 돼요.
* Distil the product from each of these two reactions and collect it. :: 두 반응의 생성물을 증류해 모아요.
* Warm each product with Tollens’ reagent. :: 톨렌스 시약과 데워요.
* The aldehyde from propan-1-ol gives a silver mirror, but the ketone from propan-2-ol does not react. :: 알데하이드만 은거울을 만들어요.
c Use potassium dichromate and see the colour. ~ 어떤 색에서 어떤 색으로인지, 어느 알코올인지 쓰세요.
c The tertiary alcohol does not change. ~ 좋아요. 산화되지 않는다는 까닭을 붙이세요.
c So we know all three alcohols. ~ 1차와 2차는 둘 다 초록이에요. 두 번째 시험이 필요해요.
#sx15 c18 세 스펙트럼으로 찾기
Q A compound C₃H₆O₂ has Mᵣ = 74. Explain how mass spectrometry, infrared spectroscopy and ¹H NMR could show that it is propanoic acid. (6) :: C₃H₆O₂가 프로판산인 것을 세 가지 분석법으로 보이는 방법을 설명하세요.
k molecular ion, C=O, O–H, triplet, quartet, singlet
* In the mass spectrum, the molecular ion peak at m/z = 74 confirms the molecular mass. :: 분자 이온 봉우리가 74예요.
* In the infrared spectrum, a strong peak near 1700 cm⁻¹ shows a C=O bond. :: 1700쯤에 C=O가 보여요.
* A very broad peak between 2500 and 3300 cm⁻¹ shows the O–H bond of a carboxylic acid. :: 아주 넓은 봉우리가 카복실산의 O–H예요.
* The ¹H NMR spectrum has three groups of peaks, because there are three hydrogen environments. :: 수소 환경이 셋이에요.
* The CH₃ signal is a triplet and the CH₂ signal is a quartet, which shows an ethyl group. :: 삼중선과 사중선이 에틸기를 보여요.
* The areas are in the ratio 3 : 2 : 1, and the single hydrogen of COOH gives a singlet at a high chemical shift. :: 넓이의 비는 3 : 2 : 1이에요.
c Mass spectrometry shows the mass is 74. ~ 어느 봉우리인지(분자 이온 봉우리) 쓰세요.
c Infrared shows C=O, so it is an acid. ~ 에스터에도 C=O가 있어요. 넓은 O–H까지 있어야 산이에요.
c NMR shows the hydrogens. ~ 몇 무리인지, 어떻게 갈라지는지, 비는 얼마인지 쓰세요.
`);
add('x', 'bio', `
#sy1 bi1 녹말과 셀룰로스
Q Compare the structures of starch and cellulose, and explain how each structure is suited to its function. (6) :: 녹말과 셀룰로스의 구조를 비교하고 하는 일에 어떻게 알맞은지 설명하세요.
k alpha glucose, beta glucose, glycosidic bonds, hydrogen bonds, microfibrils
* Both starch and cellulose are polymers of glucose joined by glycosidic bonds. :: 둘 다 포도당의 중합체예요.
* Starch is made of α-glucose, whereas cellulose is made of β-glucose. :: 녹말은 알파, 셀룰로스는 베타예요.
* Starch chains are coiled and compact, so a lot of glucose can be stored in a small space. :: 감겨 있어 좁은 곳에 많이 저장해요.
* Starch is also insoluble, so it does not affect the water potential of the cell. :: 안 녹아서 수분 퍼텐셜에 영향이 없어요.
* Cellulose chains are straight, because every second glucose molecule is turned upside down. :: 하나 걸러 뒤집혀 곧은 사슬이에요.
* Many hydrogen bonds between the chains form strong microfibrils, which support the cell wall. :: 수소 결합이 많아 튼튼한 섬유가 돼요.
c Starch stores energy and cellulose makes the cell wall. ~ 하는 일만 썼어요. <b>구조가 왜</b> 알맞은지 이으세요.
c Starch is made of glucose, but cellulose is not. ~ 틀렸어요. 둘 다 포도당이고, 알파와 베타가 달라요.
c Cellulose is strong because of its bonds. ~ 어떤 결합인지요. 곧은 사슬 사이의 많은 <b>수소 결합</b>이에요.
#sy2 bi15 물의 성질과 생명
Q Explain how the properties of water make it important for living organisms. (6) :: 물의 성질이 생물에게 중요한 까닭을 설명하세요.
k polar, hydrogen bonds, solvent, specific heat capacity, cohesion, latent heat
* Water molecules are polar, so they form hydrogen bonds with each other. :: 극성이라 서로 수소 결합을 해요.
* Because water is polar, it dissolves ions and other polar molecules, so they can be transported in blood. :: 이온과 극성 분자를 녹여 날라요.
* A lot of energy is needed to break the hydrogen bonds, so water has a high specific heat capacity. :: 비열이 커요.
* This keeps the temperature of cells and lakes stable. :: 온도가 잘 안 변해요.
* Water also has a high latent heat of vaporisation, so sweating cools the body with little loss of water. :: 증발열이 커서 땀으로 잘 식어요.
* Cohesion between water molecules allows long columns of water to be pulled up the xylem. :: 응집력으로 물기둥이 올라가요.
c Water is important because we need to drink it. ~ 성질에서 시작해야 해요. 극성과 수소 결합부터 쓰세요.
c Water is a good solvent. ~ 왜(극성), 그래서 무엇이 좋은지(물질 운반)가 둘 다 필요해요.
c Water has a high temperature capacity. ~ 정확한 말은 specific heat capacity예요. 용어가 틀리면 점수를 잃어요.
#sy3 bi2 온도와 효소
Q Explain the effect of increasing temperature on the rate of an enzyme-controlled reaction. (6) :: 온도를 올릴 때 효소 반응의 속도가 어떻게 변하는지 설명하세요.
k kinetic energy, collisions, enzyme–substrate complexes, optimum, denatured, active site
* As the temperature rises, the enzyme and substrate molecules gain kinetic energy and move faster. :: 분자가 빨라져요.
* They collide more often, so more enzyme–substrate complexes form each second. :: 복합체가 더 많이 생겨요.
* The rate therefore increases until the optimum temperature is reached. :: 최적 온도까지 빨라져요.
* Above the optimum, the atoms vibrate so much that hydrogen bonds in the enzyme break. :: 넘으면 수소 결합이 끊어져요.
* The tertiary structure changes, so the active site is no longer complementary to the substrate. :: 활성 부위의 모양이 안 맞게 돼요.
* The enzyme is denatured and the rate falls quickly to zero. :: 변성되어 속도가 0으로 떨어져요.
c The enzyme works faster when it is hot. ~ 왜 빨라지는지 충돌과 복합체로 설명하세요.
c If it is too hot, the enzyme dies. ~ 효소는 살아 있지 않아요. <b>변성</b>이라고 써야 해요.
c Then the substrate cannot fit. ~ 좋아요. 결합이 끊어져 활성 부위의 모양이 변했다는 앞 단계를 쓰세요.
#sy4 bi3 단백질을 만들어 내보내기
Q Describe how a cell makes an enzyme and secretes it. (6) :: 세포가 효소를 만들어 밖으로 내보내는 과정을 설명하세요.
k ribosome, rough endoplasmic reticulum, vesicle, Golgi apparatus, exocytosis
* The gene for the enzyme is transcribed into mRNA in the nucleus. :: 핵에서 mRNA로 베껴요.
* The mRNA leaves through a nuclear pore and attaches to a ribosome on the rough endoplasmic reticulum. :: 거친면 소포체의 리보솜에 붙어요.
* The ribosome joins amino acids to make the polypeptide, which folds inside the rough endoplasmic reticulum. :: 폴리펩타이드가 만들어져 접혀요.
* A vesicle then carries this protein to the Golgi apparatus. :: 소포가 골지체로 날라요.
* The Golgi apparatus modifies the protein and packs it into secretory vesicles. :: 골지체가 손질하고 포장해요.
* These vesicles move to the cell surface membrane, fuse with it and release the enzyme by exocytosis. :: 막과 합쳐져 밖으로 나가요.
c The nucleus makes the enzyme. ~ 핵은 설계도(mRNA)를 줄 뿐이고, 만드는 곳은 리보솜이에요.
c It goes to the Golgi apparatus. ~ 어디서, 무엇을 타고 가는지 쓰세요. 거친면 소포체에서 소포로요.
c Then it leaves the cell. ~ 막과 합쳐지는 과정과 exocytosis라는 말이 필요해요.
#sy5 bi4 포도당의 흡수
Q Explain how glucose is absorbed from the small intestine into the blood by co-transport. (6) :: 작은창자에서 포도당이 공동 수송으로 피에 흡수되는 과정을 설명하세요.
k sodium ions, active transport, concentration gradient, co-transport, facilitated diffusion
* Sodium ions are actively transported out of the epithelial cell into the blood, using ATP. :: 나트륨 이온을 ATP로 퍼내요.
* This makes the concentration of sodium ions inside the cell lower than in the intestine. :: 세포 안의 나트륨이 적어져요.
* Sodium ions then diffuse into the cell down this gradient through a co-transport protein. :: 나트륨이 내리막을 따라 들어와요.
* Each protein carries glucose into the cell together with sodium, against the glucose gradient. :: 포도당이 함께 끌려 들어와요.
* The concentration of glucose in the cell becomes higher than in the blood. :: 세포 안의 포도당이 피보다 많아져요.
* Glucose therefore moves into the blood by facilitated diffusion. :: 촉진 확산으로 피로 나가요.
c Glucose moves into the blood by diffusion. ~ 마지막 단계만 썼어요. 세포로 들어오는 길은 공동 수송이에요.
c It needs energy. ~ ATP는 <b>나트륨을 퍼내는 데</b> 쓰여요. 어디에 쓰이는지 밝히세요.
c Sodium helps the glucose. ~ 어떻게 돕는지, 농도 기울기로 설명하세요.
#sy6 bi5 유사분열의 단계
Q Describe what happens to the chromosomes during mitosis, and explain why the two new cells are genetically identical. (6) :: 유사분열에서 염색체에 일어나는 일과, 두 세포가 유전적으로 똑같은 까닭을 쓰세요.
k prophase, metaphase, anaphase, telophase, chromatids, spindle, replication
* Before mitosis, the DNA is replicated, so each chromosome has two identical sister chromatids. :: 먼저 복제되어 염색분체가 둘이에요.
* In prophase, the chromosomes condense and the nuclear envelope breaks down. :: 전기에 뭉치고 핵막이 사라져요.
* In metaphase, they line up at the equator, attached to spindle fibres by their centromeres. :: 중기에 가운데 줄을 서요.
* In anaphase, the centromeres divide and the sister chromatids are pulled to opposite poles. :: 후기에 양쪽으로 끌려가요.
* In telophase, new nuclear envelopes form around the two sets of chromosomes. :: 말기에 핵막이 둘 생겨요.
* Each new nucleus receives one copy of every chromatid, so the cells are genetically identical. :: 하나씩 똑같이 받아서 같아요.
c The chromosomes split and go to two cells. ~ 단계의 이름과 위치가 없어요. PMAT로 나누세요.
c In metaphase they are in the middle. ~ 좋아요. 방추사에 동원체로 붙는다는 말을 더하세요.
c The cells are the same because they come from one cell. ~ 까닭이 부족해요. <b>복제된 염색분체를 하나씩</b> 받아서예요.
#sy7 bi6 번역
Q Describe how the information in mRNA is used to make a polypeptide. (6) :: mRNA의 정보로 폴리펩타이드를 만드는 과정을 설명하세요.
k ribosome, codon, anticodon, tRNA, peptide bond, stop codon
* The mRNA attaches to a ribosome, which moves to the start codon. :: mRNA가 리보솜에 붙어 개시 코돈을 찾아요.
* A tRNA molecule with a complementary anticodon pairs with this codon. :: 맞는 안티코돈을 가진 tRNA가 짝지어요.
* Each tRNA carries a specific amino acid. :: tRNA마다 정해진 아미노산을 날라요.
* A second tRNA binds to the next codon, and a peptide bond forms between the two amino acids. :: 두 아미노산 사이에 펩타이드 결합이 생겨요.
* The ribosome moves along one codon, and the first tRNA leaves to collect another amino acid. :: 한 코돈씩 옮겨 가요.
* This continues until a stop codon is reached, and the polypeptide is released. :: 종결 코돈에서 끝나요.
c The ribosome reads the mRNA and makes protein. ~ 요약만 했어요. 코돈, 안티코돈, 펩타이드 결합의 순서로 풀어 쓰세요.
c tRNA brings amino acids. ~ 어떻게 맞는 것을 가져오는지가 핵심이에요. 안티코돈이 코돈과 짝지어요.
c It stops at the end. ~ <b>종결 코돈</b>에서 멈춰요.
#sy8 bi7 명반응
Q Describe how light energy is used to produce ATP and reduced NADP in the light-dependent reaction. (6) :: 명반응에서 빛 에너지로 ATP와 환원된 NADP를 만드는 과정을 설명하세요.
k photosystem, electrons, photolysis, electron transport chain, proton gradient, ATP synthase
* Chlorophyll in a photosystem absorbs light, and electrons are raised to a higher energy level. :: 엽록소가 빛을 받아 전자가 들떠요.
* The lost electrons are replaced by the photolysis of water, which also produces protons and oxygen. :: 물이 쪼개져 전자를 채워요.
* The excited electrons pass along an electron transport chain in the thylakoid membrane. :: 전자가 전달계를 지나가요.
* Their energy is used to pump protons into the thylakoid, which creates a proton gradient. :: 양성자를 퍼 넣어 기울기를 만들어요.
* Protons flow back through ATP synthase, which makes ATP from ADP and phosphate. :: ATP 합성효소를 지나며 ATP가 생겨요.
* At the end of the chain, NADP accepts electrons and protons to form reduced NADP. :: NADP가 받아 환원돼요.
c Light hits the leaf and makes ATP. ~ 가운데가 모두 빠졌어요. 전자 → 전달계 → 양성자 기울기 → ATP 합성효소.
c Water is broken to give oxygen. ~ 맞아요. 잃은 전자를 채우는 역할이 더 중요해요.
c NADP gives energy. ~ 여기서는 전자와 양성자를 <b>받아</b> 환원돼요.
#sy9 bi8 산화적 인산화
Q Explain why no oxidative phosphorylation takes place when there is no oxygen, and how a muscle cell can still make some ATP. (6) :: 산소가 없으면 산화적 인산화가 멈추는 까닭과, 근육 세포가 그래도 ATP를 조금 만드는 방법을 쓰세요.
k final electron acceptor, electron transport chain, reduced NAD, glycolysis, lactate
* Oxygen is the final electron acceptor at the end of the electron transport chain. :: 산소가 마지막에 전자를 받아요.
* Without oxygen, electrons cannot leave the chain, so it stops. :: 전자가 못 빠져나가 멈춰요.
* No proton gradient is made, so ATP synthase cannot produce ATP. :: 기울기가 없어 ATP를 못 만들어요.
* Reduced NAD is not oxidised, so the link reaction and the Krebs cycle also stop. :: NAD가 모자라 앞 단계도 멈춰요.
* In a muscle cell, pyruvate is reduced to lactate, which changes reduced NAD back to NAD. :: 젖산이 되면서 NAD를 되살려요.
* This NAD allows glycolysis to continue, which makes a small amount of ATP. :: 해당 과정이 이어져 조금 만들어요.
c Oxygen is needed to make energy. ~ 산소가 <b>어디서 무엇을</b> 하는지 써야 해요. 마지막 전자 받개예요.
c Without oxygen the cell makes lactic acid for energy. ~ 젖산이 에너지를 주는 게 아니에요. NAD를 되살려 해당 과정이 이어지게 해요.
c The muscle gets tired. ~ 사실이지만 물은 것이 아니에요.
#sy10 bi9 산소 해리 곡선
Q Explain how haemoglobin loads oxygen in the lungs and unloads more oxygen in active muscles. (6) :: 헤모글로빈이 폐에서 산소와 붙고 활동하는 근육에서 더 많이 내려놓는 까닭을 설명하세요.
k partial pressure, affinity, saturation, Bohr effect, carbon dioxide
* In the lungs, the partial pressure of oxygen is high. :: 폐는 산소 분압이 높아요.
* Haemoglobin therefore has a high affinity for oxygen and becomes almost fully saturated. :: 거의 다 채워져요.
* In active muscles, oxygen is used in respiration, so its partial pressure is low. :: 근육은 산소 분압이 낮아요.
* Haemoglobin has a lower affinity there, so oxygen dissociates from it. :: 친화력이 낮아 떨어져 나와요.
* Active muscles also produce more carbon dioxide, which makes the blood more acidic. :: CO₂가 많아 피가 산성 쪽으로 가요.
* This changes the shape of haemoglobin and shifts the curve to the right, so even more oxygen is released. :: 곡선이 오른쪽으로 가 더 내려놓아요. 보어 효과예요.
c Haemoglobin takes oxygen from the lungs to the muscles. ~ 일어나는 일만 썼어요. 분압과 친화력으로 까닭을 쓰세요.
c Muscles need more oxygen, so haemoglobin gives more. ~ 헤모글로빈은 필요를 몰라요. 낮은 분압과 CO₂ 때문이에요.
c This is the Bohr effect. ~ 이름은 맞아요. CO₂ ↑ → pH ↓ → 곡선이 오른쪽을 이어 쓰세요.
#sy11 bi17 심장 박동의 조절
Q Describe how the heartbeat is started and coordinated. (6) :: 심장 박동이 어떻게 시작되고 순서가 맞춰지는지 설명하세요.
k sinoatrial node, atrioventricular node, Purkyne, atria, ventricles, delay
* The sinoatrial node in the wall of the right atrium sends out a wave of electrical activity. :: 동방결절이 전기 신호를 보내요.
* The wave spreads across both atria, so they contract at the same time. :: 두 심방이 함께 수축해요.
* A layer of non-conducting tissue stops the wave from passing directly to the ventricles. :: 심실로 바로 못 가게 막혀 있어요.
* The atrioventricular node passes the wave on after a short delay, so the atria can empty first. :: 방실결절이 잠깐 늦춰요.
* The wave then travels down the bundle of His and along the Purkyne fibres. :: 히스 다발과 푸르키네 섬유로 내려가요.
* The ventricles contract from the bottom upwards, which pushes blood into the arteries. :: 심실이 아래부터 짜 올려요.
c The brain tells the heart to beat. ~ 박동은 심장 안의 동방결절이 <b>스스로</b> 시작해요. 뇌는 속도만 조절해요.
c The atria contract and then the ventricles contract. ~ 순서는 맞아요. 왜 시간 차이가 나는지(방실결절의 지연) 쓰세요.
c Blood goes out of the heart. ~ 아래에서 위로 짜 올린다는 점과 까닭이 필요해요.
#sy12 bi18 물이 잎까지 가는 길
Q Explain how water moves up the xylem from the roots to the leaves. (6) :: 물이 뿌리에서 잎까지 물관을 따라 올라가는 까닭을 설명하세요.
k transpiration, evaporation, tension, cohesion, adhesion, water potential
* Water evaporates from the mesophyll cells and diffuses out through the stomata. :: 잎에서 물이 날아가요.
* This lowers the water potential of the mesophyll cells, so water moves into them from the xylem. :: 물관의 물이 엽육 세포로 가요.
* The loss of water creates a tension that pulls on the water in the xylem. :: 물관의 물을 당기는 힘이 생겨요.
* Water molecules stick together by hydrogen bonds, which is called cohesion. :: 응집력으로 서로 붙어 있어요.
* The whole column of water is therefore pulled upwards without breaking. :: 물기둥이 끊기지 않고 올라가요.
* Adhesion to the walls of the xylem also helps to support the column. :: 벽에 붙는 힘도 받쳐 줘요.
c The roots push the water up. ~ 뿌리압은 작은 역할이에요. 주된 힘은 잎에서 <b>당기는</b> 장력이에요.
c Water goes up because the plant needs it. ~ 필요는 까닭이 아니에요. 증산 → 장력으로 설명하세요.
c Water sticks together. ~ 좋아요. 수소 결합과 cohesion이라는 말을 붙이고 결과까지 쓰세요.
#sy13 bi10 시냅스
Q Describe how a nerve impulse is transmitted across a cholinergic synapse. (6) :: 신경 신호가 콜린성 시냅스를 건너는 과정을 설명하세요.
k calcium ions, vesicles, acetylcholine, receptors, depolarisation, acetylcholinesterase
* The action potential arrives and opens calcium ion channels in the presynaptic membrane. :: 칼슘 통로가 열려요.
* Calcium ions diffuse in and cause vesicles to fuse with the membrane. :: 소포가 막과 합쳐져요.
* Acetylcholine is released and diffuses across the synaptic cleft. :: 아세틸콜린이 틈을 건너요.
* It binds to receptors on the postsynaptic membrane and opens sodium ion channels. :: 수용체에 붙어 나트륨 통로를 열어요.
* Sodium ions enter, and if the threshold is reached, a new action potential starts. :: 역치를 넘으면 새 신호가 생겨요.
* Acetylcholinesterase then breaks down acetylcholine, so the signal does not continue. :: 효소가 분해해 신호를 끝내요.
c The signal jumps across the gap. ~ 전기는 못 건너요. 화학 물질이 <b>확산</b>해서 가요.
c The neurotransmitter goes to the next neurone. ~ 무엇이 방출하게 하는지(칼슘 이온)와 어디에 붙는지(수용체) 쓰세요.
c Then there is a new signal. ~ 나트륨 유입과 역치가 필요하고, 어떻게 끝나는지도 점수예요.
#sy14 bi11 감수분열과 다양성
Q Explain how meiosis and fertilisation produce genetic variation. (6) :: 감수분열과 수정이 유전적 다양성을 만드는 까닭을 설명하세요.
k crossing over, independent assortment, homologous, alleles, random fertilisation
* In meiosis, homologous chromosomes pair up in prophase I. :: 상동 염색체가 짝을 지어요.
* Crossing over exchanges sections of chromatids, so new combinations of alleles are formed. :: 교차로 조각을 바꿔요.
* In metaphase I, the pairs line up in a random order at the equator. :: 짝들이 무작위로 줄을 서요.
* This independent assortment gives gametes different mixtures of maternal and paternal chromosomes. :: 엄마와 아빠의 것이 다르게 섞여요.
* Any sperm can then fuse with any egg at fertilisation. :: 아무 정자나 아무 난자와 만나요.
* Each zygote therefore has a unique combination of alleles. :: 그래서 저마다 달라요.
c Meiosis makes four different cells. ~ 왜 다른지가 문제예요. 교차와 독립적 배열을 설명하세요.
c Crossing over mixes the DNA. ~ 무엇과 무엇 사이에서, 무엇이 새로 생기는지 쓰세요. 상동 염색체, 대립유전자의 새 조합.
c Children get genes from both parents. ~ 맞지만 부족해요. 어떤 정자와 난자가 만날지 무작위라는 점이 핵심이에요.
#sy15 bi19 꽃가루에서 씨까지
Q Describe the events from the landing of a pollen grain on a stigma to the formation of a seed. (6) :: 꽃가루가 암술머리에 앉은 다음 씨가 되기까지의 과정을 쓰세요.
k pollen tube, male nuclei, double fertilisation, zygote, endosperm, ovule
* The pollen grain germinates on the stigma and a pollen tube grows down the style. :: 꽃가루관이 암술대를 따라 자라요.
* The tube carries two male nuclei to the ovule and enters the embryo sac. :: 정핵 두 개를 밑씨로 날라요.
* One male nucleus fuses with the egg cell to form a diploid zygote. :: 하나는 난세포와 합쳐져요.
* The other male nucleus fuses with the two polar nuclei to form the triploid endosperm. :: 다른 하나는 극핵과 합쳐져 배젖이 돼요.
* The zygote divides by mitosis to form the embryo, and the endosperm stores food for it. :: 배가 자라고 배젖은 양분이에요.
* The ovule becomes the seed, and the ovary becomes the fruit. :: 밑씨는 씨, 씨방은 열매가 돼요.
c Pollen goes to the flower and makes a seed. ~ 수분과 수정을 한 줄로 합쳤어요. 꽃가루관부터 단계로 쓰세요.
c The male nucleus joins the egg. ~ 정핵은 <b>두 개</b>예요. 다른 하나가 하는 일도 점수예요.
c The flower becomes a fruit. ~ 어느 부분인지 정확히 쓰세요. 씨방이 열매가 돼요.
#sy16 bi12 ADH와 물의 조절
Q Explain how the body responds when the water potential of the blood falls. (6) :: 피의 수분 퍼텐셜이 낮아졌을 때 몸이 하는 일을 설명하세요.
k osmoreceptors, hypothalamus, pituitary, ADH, collecting duct, aquaporins, negative feedback
* Osmoreceptors in the hypothalamus detect the fall in water potential. :: 시상하부가 알아차려요.
* The posterior pituitary gland releases more ADH into the blood. :: 뇌하수체 후엽이 ADH를 더 내보내요.
* ADH travels to the kidney and binds to receptors on the cells of the collecting duct. :: ADH가 집합관에 붙어요.
* More aquaporins are inserted into the membranes, so the walls become more permeable to water. :: 물 통로가 늘어요.
* More water is reabsorbed into the blood by osmosis, and a small volume of concentrated urine is produced. :: 물을 더 되찾아 오줌이 적고 진해져요.
* The water potential of the blood returns to normal, and less ADH is then released by negative feedback. :: 정상으로 돌아오면 ADH가 줄어요.
c The kidney saves water. ~ 결과만 썼어요. 감지 → 호르몬 → 집합관의 순서로 설명하세요.
c ADH makes less urine. ~ ADH가 물 통로를 늘려 재흡수가 는다는 까닭이 빠졌어요.
c The person feels thirsty. ~ 맞지만 콩팥의 응답을 써야 점수가 나와요.
#sy17 bi13 항생제 내성의 진화
Q Explain how a population of bacteria can become resistant to an antibiotic. (6) :: 세균 집단이 항생제에 내성을 갖게 되는 과정을 설명하세요.
k mutation, variation, selection pressure, survive, reproduce, allele frequency
* A random mutation produces an allele for resistance in one bacterium. :: 우연한 돌연변이로 내성 유전자가 생겨요.
* There is therefore genetic variation in the population before the antibiotic is used. :: 약을 쓰기 전부터 다양성이 있어요.
* The antibiotic acts as a selection pressure and kills the bacteria without this allele. :: 항생제가 선택압이 돼요.
* The resistant bacteria survive and reproduce. :: 내성 세균이 살아남아 늘어나요.
* They pass the resistance allele on to their offspring. :: 유전자를 물려줘요.
* Over many generations, the frequency of this allele increases, so most of the population is resistant. :: 빈도가 늘어 대부분이 내성을 가져요.
c Bacteria change because of the antibiotic. ~ 가장 흔한 실수예요. 돌연변이는 <b>먼저 우연히</b> 생기고, 약은 고르기만 해요.
c The strong ones survive. ~ strong 대신 내성 대립유전자를 가진 세균이라고 쓰세요.
c So all bacteria become immune. ~ 세균은 면역이 아니라 <b>내성(resistant)</b>을 가져요.
#sy18 bi20 새로운 종이 생기는 과정
Q Explain how a new species of lizard could form when a population is separated by a river. (6) :: 강으로 나뉜 도마뱀 집단에서 새로운 종이 생기는 과정을 설명하세요.
k geographical isolation, gene flow, selection pressures, mutation, reproductive isolation
* The river is a geographical barrier that separates the lizards into two populations. :: 강이 둘로 갈라요.
* There is no gene flow between them. :: 유전자가 오가지 못해요.
* The two environments have different selection pressures, such as food or predators. :: 환경이 달라 선택압이 달라요.
* Different mutations occur, and different alleles are selected in each population. :: 서로 다른 유전자가 골라져요.
* Over many generations, the gene pools of the two populations become very different. :: 유전자 풀이 많이 달라져요.
* If they can no longer interbreed to produce fertile offspring, they are separate species. :: 번식력 있는 자손을 못 낳으면 다른 종이에요.
c The lizards live in different places, so they become different species. ~ 사는 곳만으로는 부족해요. 유전자 흐름이 끊긴 다음 선택이 달라야 해요.
c They adapt to the new environment. ~ 돌연변이 → 선택 → 대립유전자 빈도 변화로 풀어 쓰세요.
c They look different, so they are different species. ~ 기준은 모습이 아니라 <b>번식력 있는 자손</b>이에요.
#sy19 bi14 세균으로 인슐린 만들기
Q Describe how bacteria can be genetically modified to produce human insulin. (6) :: 세균이 사람의 인슐린을 만들게 하는 과정을 쓰세요.
k gene, restriction enzyme, sticky ends, plasmid, DNA ligase, marker gene
* The gene for human insulin is obtained, for example from mRNA by using reverse transcriptase. :: 인슐린 유전자를 얻어요.
* A plasmid is cut with a restriction enzyme, which leaves sticky ends. :: 플라스미드를 제한 효소로 잘라요.
* The insulin gene is given complementary sticky ends. :: 유전자에도 맞는 점착 말단을 붙여요.
* DNA ligase joins the gene and the plasmid to make recombinant DNA. :: 라이게이스가 이어 붙여요.
* The plasmid is put into bacteria, and marker genes show which bacteria have taken it up. :: 세균에 넣고 표지 유전자로 가려내요.
* These bacteria are grown in a fermenter, where they produce insulin that can be purified. :: 발효조에서 길러 인슐린을 얻어요.
c Cut the gene and put it in bacteria. ~ 무엇으로 자르고, 무엇에 실어 넣는지 쓰세요. 제한 효소, 플라스미드.
c Ligase cuts the DNA. ~ 반대예요. 라이게이스는 <b>붙이고</b> 제한 효소가 잘라요.
c Then the bacteria make insulin. ~ 유전자가 들어간 세균을 어떻게 골라내는지가 빠졌어요.
`);
add('p', 'chem', `
#sp1 c8,c6 농도와 반응 속도
Q Plan an experiment to investigate how the concentration of hydrochloric acid affects the rate of its reaction with magnesium. (6) :: 염산의 농도가 마그네슘과의 반응 속도에 미치는 영향을 알아보는 실험을 설계하세요.
k independent variable, dependent variable, gas syringe, control, repeat, risk
* The independent variable is the concentration of the acid; I will use five values from 0.5 to 2.5 mol dm⁻³. :: 독립 변인과 값 다섯 개를 정해요.
* The dependent variable is the volume of hydrogen, which I will measure with a gas syringe every 10 seconds. :: 종속 변인과 재는 방법이에요.
* I will control the volume and temperature of the acid and the length and mass of the magnesium ribbon. :: 똑같이 둘 것이에요.
* I will add the magnesium, close the flask immediately and start the timer. :: 핵심 절차예요.
* I will repeat each concentration three times, remove anomalous results and calculate a mean initial rate. :: 되풀이하고 평균을 내요.
* The acid is an irritant and hydrogen is flammable, so I will wear goggles and keep flames away. :: 위험과 예방을 짝지어요.
c Put magnesium in different acids and see which is faster. ~ 무엇을 재는지, 무슨 기구인지 없어요. 다른 사람이 따라 할 수 없어요.
c Keep everything the same. ~ 무엇을요? 온도, 부피, 마그네슘의 질량처럼 이름을 대야 점수예요.
c Be careful with the acid. ~ 왜 위험하고 어떻게 막는지 쓰세요. 자극성, 보안경.
#sp2 c7,c6 연료의 연소 엔탈피
Q Plan an experiment to compare the energy released when ethanol and propan-1-ol burn. (6) :: 에탄올과 프로판-1-올이 탈 때 내는 에너지를 비교하는 실험을 설계하세요.
k spirit burner, mass, temperature change, heat loss, control
* The independent variable is the alcohol, and the dependent variable is the temperature rise of the water. :: 변인을 먼저 밝혀요.
* I will put 100 cm³ of water in a copper can and record its starting temperature. :: 물의 부피와 처음 온도를 재요.
* I will weigh the spirit burner, heat the water until it is 20 °C warmer, and weigh the burner again. :: 태우기 전과 후의 질량을 재요.
* I will use q = mcΔT and divide by the moles of alcohol burned to find the energy per mole. :: 몰당 에너지를 계산해요.
* I will keep the same can, volume of water and distance from the flame, and use a draught shield and lid to reduce heat loss. :: 통제하고 열 손실을 줄여요.
* I will repeat three times, and because alcohols are flammable, I will keep the bottles away from the flame. :: 되풀이와 안전이에요.
c Burn the alcohols and measure the heat. ~ 열은 바로 못 재요. 물의 온도 변화를 재서 계산해요.
c The one with the higher temperature is better. ~ 탄 <b>질량</b>이 다르면 비교할 수 없어요. 몰당으로 바꿔야 해요.
c Repeat the experiment. ~ 몇 번, 그다음 무엇을 하는지(평균, 튀는 값 빼기) 쓰세요.
#sp3 c4,c6 식초의 농도 재기
Q Plan a titration to find the concentration of ethanoic acid in vinegar. (6) :: 식초 속 에탄산의 농도를 구하는 적정을 설계하세요.
k pipette, burette, indicator, phenolphthalein, concordant, end point
* I will dilute the vinegar ten times in a volumetric flask, because it is too concentrated to titrate accurately. :: 먼저 열 배로 묽혀요.
* I will use a pipette to put 25.0 cm³ of the diluted vinegar into a conical flask. :: 피펫으로 정확히 옮겨요.
* I will add a few drops of phenolphthalein, because this is a weak acid and a strong base. :: 약산–강염기라 페놀프탈레인을 써요.
* I will add 0.100 mol dm⁻³ sodium hydroxide from a burette, drop by drop near the end point, until a pale pink colour remains. :: 종말점 가까이에서는 한 방울씩 넣어요.
* I will repeat until two titres agree within 0.10 cm³ and calculate the mean of these concordant results. :: 일치하는 결과로 평균을 내요.
* Sodium hydroxide is corrosive, so I will wear goggles and fill the burette below eye level. :: 부식성이라 보안경을 쓰고 눈보다 낮게 채워요.
c Add sodium hydroxide until the colour changes. ~ 지시약의 이름과 색의 변화를 쓰세요. 무색 → 옅은 분홍.
c Use a measuring cylinder for the vinegar. ~ 정확하지 않아요. <b>피펫</b>을 써야 해요.
c Do it three times and take the average. ~ 모두 평균 내면 안 돼요. 0.10 cm³ 안에서 일치하는 것만 써요.
#sp4 c13,c18 잉크의 색 나누기
Q Plan an experiment to find out whether two black inks contain the same dyes. (6) :: 검은 잉크 두 개에 같은 색소가 들어 있는지 알아보는 실험을 설계하세요.
k chromatography, pencil, solvent, solvent front, Rf
* I will draw a base line in pencil 2 cm from the bottom of the paper, because pencil does not dissolve. :: 연필로 기준선을 그려요.
* I will put a small, concentrated spot of each ink on the line. :: 작고 진하게 찍어요.
* I will stand the paper in a beaker with solvent below the line, and cover it with a lid. :: 용매가 선보다 낮아야 해요.
* When the solvent is near the top, I will remove the paper and mark the solvent front immediately. :: 용매가 간 곳을 바로 표시해요.
* I will calculate the Rf value of each spot by dividing the distance moved by the spot by the distance moved by the solvent. :: Rf를 구해요.
* If the spots have the same number, colours and Rf values in the same solvent, the inks probably contain the same dyes. :: 결론의 기준을 정해요.
c Draw a line with a pen and add the ink. ~ 펜의 잉크도 녹아 올라가요. <b>연필</b>을 써야 해요.
c Put the paper in water. ~ 선보다 물이 높으면 점이 녹아 나와요. 높이를 쓰세요.
c Look at the colours. ~ 색만으로는 부족해요. Rf 값으로 견주세요.
#sp5 c15,c13 모르는 소금 알아내기
Q Plan tests to show that a white solid is calcium chloride. (6) :: 흰 고체가 염화 칼슘인 것을 보이는 시험을 설계하세요.
k flame test, silver nitrate, nitric acid, precipitate, contamination
* First, I will clean a wire by dipping it in concentrated hydrochloric acid and holding it in a flame. :: 먼저 철사를 깨끗이 해요.
* I will put a little of the solid on the wire and hold it in a blue flame. :: 파란 불꽃에 넣어요.
* An orange-red flame shows calcium ions. :: 주황빛 빨강이면 칼슘이에요.
* Next, I will dissolve some solid in water and add dilute nitric acid to remove carbonate ions. :: 질산으로 방해하는 이온을 없애요.
* I will then add silver nitrate solution; a white precipitate that dissolves in dilute ammonia shows chloride ions. :: 흰 앙금이 묽은 암모니아에 녹으면 염화 이온이에요.
* I will wear gloves and goggles, because concentrated acid is corrosive and silver nitrate stains the skin. :: 안전도 까닭과 함께 써요.
c Do a flame test. ~ 무슨 색이 나와야 하는지 없으면 점수를 못 받아요.
c Add hydrochloric acid and silver nitrate. ~ 큰 실수예요. 염산의 염화 이온 때문에 언제나 흰 앙금이 생겨요. <b>질산</b>을 쓰세요.
c If it is white, it is chloride. ~ 묽은 암모니아로 확인하는 단계를 더하세요.
`);
add('p', 'bio', `
#sq1 bi2,bi21 pH와 효소
Q Plan an experiment to investigate the effect of pH on the activity of amylase. (6) :: pH가 아밀레이스의 활성에 미치는 영향을 알아보는 실험을 설계하세요.
k buffer, starch, iodine, water bath, control, repeat
* The independent variable is pH; I will use buffer solutions at pH 5, 6, 7, 8 and 9. :: 완충 용액으로 pH 다섯 개를 정해요.
* The dependent variable is the time until starch is no longer present. :: 녹말이 사라질 때까지의 시간을 재요.
* I will mix the amylase, buffer and starch, and test a drop with iodine every 30 seconds until it stays orange-brown. :: 30초마다 아이오딘으로 확인해요.
* I will keep the temperature at 35 °C in a water bath and use the same volumes and concentrations of enzyme and starch. :: 온도, 부피, 농도를 똑같이 해요.
* As a control, I will repeat the test with boiled amylase to show that the enzyme causes the change. :: 끓인 효소로 대조군을 둬요.
* I will repeat each pH three times, calculate a mean and wear goggles because iodine is an irritant. :: 되풀이와 안전이에요.
c Use different pH and see when the starch goes. ~ 어떤 pH를, 무엇으로 맞추고, 무엇으로 확인하는지 쓰세요.
c Control the temperature. ~ 몇 도로, 어떻게(항온 수조)까지 써야 점수예요.
c The control is pH 7. ~ 그건 값 중 하나예요. 대조군은 끓인 효소처럼 효과가 없어야 하는 것이에요.
#sq2 bi4,bi21 감자의 수분 퍼텐셜
Q Plan an experiment to estimate the water potential of potato tissue. (6) :: 감자 조직의 수분 퍼텐셜을 어림하는 실험을 설계하세요.
k sucrose solution, percentage change in mass, blot, graph, isotonic
* I will prepare sucrose solutions of 0.0, 0.2, 0.4, 0.6, 0.8 and 1.0 mol dm⁻³ by dilution. :: 농도 여섯 개를 만들어요.
* I will cut potato cylinders of the same diameter and length from the same potato, without skin. :: 같은 감자에서 같은 크기로 잘라요.
* I will blot each cylinder dry, weigh it and leave it in a solution for the same time. :: 물기를 닦고 재서 같은 시간 담가요.
* I will blot and weigh it again, and calculate the percentage change in mass. :: 다시 재서 퍼센트 변화를 구해요.
* I will use three cylinders for each solution, plot a graph and find the concentration at which the change is zero. :: 그래프가 0을 지나는 농도를 찾아요.
* At this point, the water potential of the solution equals that of the potato, and I can read its value from a table. :: 그때의 수분 퍼텐셜이 감자와 같아요.
c Put potatoes in sugar water and weigh them. ~ 물기를 닦지 않으면 겉의 물까지 재게 돼요. 그 단계가 빠졌어요.
c See which potato is the heaviest. ~ 처음 질량이 저마다 달라요. <b>퍼센트 변화</b>로 견줘야 해요.
c Then I know the water potential. ~ 어떻게요? 그래프가 가로축을 지나는 점을 찾아야 해요.
#sq3 bi7,bi21 빛의 세기와 광합성
Q Plan an experiment to investigate the effect of light intensity on the rate of photosynthesis in pondweed. (6) :: 빛의 세기가 물풀의 광합성 속도에 미치는 영향을 알아보는 실험을 설계하세요.
k light intensity, distance, oxygen, gas syringe, hydrogencarbonate, temperature
* I will change the light intensity by placing a lamp 10, 20, 30, 40 and 50 cm from the pondweed. :: 전등의 거리로 빛의 세기를 바꿔요.
* I will collect the oxygen in a gas syringe and measure its volume after five minutes. :: 산소의 부피를 재요.
* I will add sodium hydrogencarbonate to the water, so carbon dioxide is not a limiting factor. :: CO₂가 모자라지 않게 해요.
* A glass tank of water between the lamp and the plant will absorb heat and keep the temperature constant. :: 물통으로 열을 막아요.
* I will leave the plant for five minutes at each distance before I start to measure. :: 적응할 시간을 줘요.
* I will use the same piece of pondweed, repeat three times and work in a dark room to avoid other light. :: 같은 물풀, 세 번, 어두운 방이에요.
c Move the lamp and count the bubbles. ~ 거품의 크기가 달라 정확하지 않아요. 부피를 재는 편이 좋아요.
c Keep the temperature the same. ~ 전등이 열을 내요. <b>어떻게</b> 막는지 써야 점수예요.
c Do it with different plants. ~ 다른 물풀을 쓰면 크기가 달라져요. 같은 것을 써야 해요.
#sq4 bi20,bi21 풀밭의 식물 조사
Q Plan an investigation to compare the number of daisies in a mown field and an unmown field. (6) :: 풀을 깎은 밭과 깎지 않은 밭의 데이지 수를 비교하는 조사를 설계하세요.
k quadrat, random sampling, coordinates, mean, t-test, null hypothesis
* My null hypothesis is that there is no difference between the mean number of daisies in the two fields. :: 귀무가설을 먼저 써요.
* I will lay two tape measures at right angles in each field and use a random number table to choose coordinates. :: 난수로 자리를 골라요.
* At each point, I will place a quadrat of 0.25 m² and count the daisies inside it. :: 방형구 안을 세요.
* I will use at least 20 quadrats in each field, so the sample is representative. :: 스무 번 이상 해요.
* I will count at the same time of year and use the same rule for plants on the edge. :: 같은 때, 같은 규칙으로 세요.
* I will calculate the means and use a t-test at the 5% level to decide whether the difference is significant. :: t검정으로 판단해요.
c Throw the quadrat and count the daisies. ~ 던지기는 무작위가 아니에요. 난수로 좌표를 골라야 해요.
c Do this five times. ~ 표본이 너무 작아요. 20개쯤은 있어야 대표성이 있어요.
c The field with more daisies is the answer. ~ 우연일 수 있어요. 통계 검정으로 확인해야 해요.
#sq5 bi18,bi21 바람과 증산
Q Plan an experiment to investigate the effect of wind speed on transpiration, using a potometer. (6) :: 포토미터로 바람의 세기가 증산에 미치는 영향을 알아보는 실험을 설계하세요.
k potometer, air bubble, airtight, fan, water uptake, control
* I will cut the shoot under water and at an angle, so that no air enters the xylem. :: 물속에서 비스듬히 잘라요.
* I will fix it into the potometer and seal the joints with petroleum jelly to make it airtight. :: 공기가 새지 않게 막아요.
* I will change the wind speed by using a fan at three settings, and also test with no fan. :: 선풍기로 바람을 바꿔요.
* I will measure the distance moved by an air bubble in ten minutes and calculate the volume of water taken up. :: 공기 방울이 간 거리를 재요.
* I will keep the light, temperature and humidity constant and use the same shoot. :: 빛, 온도, 습도를 똑같이 해요.
* I will repeat three times, and I will note that a potometer measures water uptake, which is only an estimate of transpiration. :: 흡수량을 재는 것이라 어림이라고 밝혀요.
c Put a plant in the potometer and turn on a fan. ~ 물속에서 자르고 밀봉하는 준비가 없으면 실험이 안 돼요.
c Measure how much water the leaves lose. ~ 포토미터는 <b>빨아들인</b> 물을 재요. 잃은 물과 조금 달라요.
c Use big and small plants. ~ 바꾸는 것은 바람 하나뿐이어야 해요. 식물은 같은 것을 쓰세요.
`);
add('v', 'chem', `
#sv1 c8,c6 속도 자료 읽기
Q Use the data to describe and explain the effect of concentration on the rate, and suggest one improvement to the experiment. (6) :: 자료로 농도가 속도에 미치는 영향을 묘사하고 설명한 다음, 개선점 하나를 제안하세요.
T [HCl] (mol dm⁻³) | Trial 1 (cm³ s⁻¹) | Trial 2 | Trial 3 ; 0.5 | 0.40 | 0.42 | 0.41 ; 1.0 | 0.81 | 0.79 | 0.80 ; 1.5 | 1.21 | 0.75 | 1.19 ; 2.0 | 1.60 | 1.62 | 1.61
k increases, proportional, anomalous, mean, collisions, improvement
* The rate increases as the concentration increases, from 0.41 to 1.61 cm³ s⁻¹. :: 흐름을 숫자와 함께 써요.
* When the concentration doubles from 0.5 to 1.0 mol dm⁻³, the mean rate also doubles, so the rate is proportional to concentration. :: 두 배면 두 배예요.
* This suggests that the reaction is first order with respect to the acid. :: 1차라는 뜻이에요.
* At a higher concentration, there are more particles in the same volume, so successful collisions are more frequent. :: 충돌 이론으로 설명해요.
* The value of 0.75 at 1.5 mol dm⁻³ is anomalous, so it should be left out of the mean and repeated. :: 튀는 값을 짚어요.
* A gas syringe connected to a data logger would reduce the uncertainty in reading the volume at a certain time. :: 구체적인 개선점이에요.
c The rate goes up. ~ 숫자를 두 개 이상 쓰고 비례하는지까지 말하세요.
c The mean at 1.5 is 1.05. ~ 튀는 값 0.75를 넣고 평균 냈어요. 빼면 1.20이에요.
c To improve, be more careful. ~ 개선점은 기구나 방법을 바꾸는 것이어야 해요.
#sv2 c4,c6 적정 자료 평가하기
Q Use the titration results to calculate the best mean titre, comment on the precision and suggest how the uncertainty could be reduced. (6) :: 적정 결과로 알맞은 평균을 구하고, 정밀도를 평가하고, 불확도를 줄이는 방법을 제안하세요.
T Titration | Rough | 1 | 2 | 3 ; Final reading (cm³) | 24.50 | 23.95 | 47.85 | 24.60 ; Initial reading (cm³) | 0.00 | 0.05 | 24.00 | 0.10 ; Titre (cm³) | 24.50 | 23.90 | 23.85 | 24.50
k concordant, mean, percentage uncertainty, burette, precise
* Titres 1 and 2 are concordant, because they differ by only 0.05 cm³. :: 일치하는 결과를 골라요.
* The rough titre and titre 3 should not be used, because they are more than 0.10 cm³ away. :: 못 쓰는 값과 까닭이에요.
* The best mean titre is (23.90 + 23.85) ÷ 2 = 23.88 cm³. :: 평균을 구해요.
* The two results are precise, but this does not prove that they are accurate. :: 정밀해도 정확한지는 몰라요.
* Each burette reading has an uncertainty of ±0.05 cm³, so the percentage uncertainty is (2 × 0.05 ÷ 23.88) × 100 = 0.42%. :: 두 번 읽으니 2를 곱해요.
* A more dilute solution in the burette would give a larger titre and therefore a smaller percentage uncertainty. :: 적정 부피를 키우면 줄어요.
c The mean is (24.50 + 23.90 + 23.85 + 24.50) ÷ 4 = 24.19. ~ 모두 더하면 안 돼요. <b>일치하는</b> 두 개만 써요.
c The results are accurate because they are similar. ~ 비슷한 것은 <b>정밀</b>이에요. 정확은 참값과의 거리예요.
c Use better equipment. ~ 무엇을 어떻게 바꾸는지 쓰세요.
#sv3 c7,c6 연소 실험의 오차
Q The data book value for the enthalpy of combustion of ethanol is −1367 kJ mol⁻¹. Use the data to evaluate this experiment. (6) :: 에탄올의 문헌값은 −1367 kJ/mol이에요. 자료로 이 실험을 평가하세요.
T Measurement | Value ; Mass of water | 100 g ; Temperature rise | 20.0 °C ; Ethanol burned | 0.0100 mol ; Experimental ΔH | −836 kJ mol⁻¹
k heat loss, incomplete combustion, percentage error, systematic error, draught shield
* The heat gained by the water is 100 × 4.18 × 20.0 = 8360 J, which gives −836 kJ mol⁻¹. :: 계산을 확인해요.
* The percentage error is (1367 − 836) ÷ 1367 × 100 = 38.8%. :: 백분율 오차예요.
* This is a large systematic error, because the result is much less exothermic than the true value. :: 한쪽으로 크게 치우쳤어요.
* The main reason is heat loss to the surroundings and to the copper can. :: 가장 큰 까닭은 열 손실이에요.
* Incomplete combustion also releases less energy, and black soot on the can would be evidence for this. :: 그을음이 불완전 연소의 증거예요.
* A draught shield, a lid and a smaller distance between the flame and the can would reduce the heat loss. :: 구체적인 개선점이에요.
c The result is wrong because of human error. ~ human error는 점수가 없어요. 열 손실, 불완전 연소처럼 이름을 대세요.
c The error is 1367 − 836 = 531. ~ 차이일 뿐이에요. 문헌값으로 나눠 퍼센트로 쓰세요.
c Repeat it more times. ~ 계통 오차는 되풀이해도 안 줄어요. 방법을 고쳐야 해요.
#sv4 c9,c14 평형 자료 읽기
Q Use the data to deduce whether the forward reaction A + B ⇌ C is exothermic, and explain the effect of pressure. All substances are gases. (6) :: 자료로 정반응이 발열인지 추론하고 압력의 영향을 설명하세요. 모두 기체예요.
T Yield of C | 100 atm | 200 atm | 300 atm ; 300 °C | 42% | 58% | 67% ; 400 °C | 25% | 38% | 47% ; 500 °C | 12% | 21% | 29%
k yield, exothermic, equilibrium, moles of gas, Le Chatelier
* At constant pressure, the yield falls as the temperature rises; at 200 atm it falls from 58% to 21%. :: 흐름을 숫자로 묘사해요.
* When the temperature rises, the equilibrium shifts in the endothermic direction. :: 온도를 올리면 흡열 쪽으로 가요.
* The yield of C falls, so the reverse reaction is endothermic and the forward reaction is exothermic. :: 그래서 정반응은 발열이에요.
* At constant temperature, the yield rises with pressure; at 400 °C it rises from 25% to 47%. :: 압력의 흐름도 숫자로 써요.
* There are two moles of gas on the left and only one on the right. :: 기체 몰이 2 : 1이에요.
* A higher pressure therefore shifts the equilibrium to the right, where there are fewer moles of gas. :: 몰이 적은 오른쪽으로 가요.
c The yield is best at 300 °C and 300 atm. ~ 읽기는 맞지만 묻는 것은 까닭이에요. 발열인지 추론하세요.
c High temperature is bad for the reaction. ~ 속도는 빨라져요. <b>수득률</b>이 낮아진다고 정확히 쓰세요.
c It is exothermic because the yield changes. ~ 어느 쪽으로 변했는지와 르샤틀리에의 원리를 이으세요.
#sv5 c3,c13 수득률이 낮은 까닭
Q A student made aspirin and recorded these results. Evaluate the success of the preparation. (6) :: 학생이 아스피린을 만들고 적은 결과예요. 얼마나 잘됐는지 평가하세요.
T Measurement | Value ; Theoretical yield | 2.60 g ; Mass of dry product | 1.69 g ; Melting point of product | 128–133 °C ; Data book melting point | 136 °C
k percentage yield, melting point, impure, recrystallisation, transfer
* The percentage yield is 1.69 ÷ 2.60 × 100 = 65%. :: 수득률을 구해요.
* Some product was probably lost during filtration and transfer between containers. :: 옮기며 잃었을 거예요.
* The reaction may also not have gone to completion. :: 반응이 다 안 끝났을 수도 있어요.
* The product melts over a range of 5 °C and below the data book value, so it is impure. :: 낮고 넓은 녹는점은 불순하다는 뜻이에요.
* The real yield of pure aspirin is therefore lower than 65%. :: 그래서 진짜 수득률은 더 낮아요.
* Recrystallising the product from the minimum volume of hot solvent would increase its purity. :: 재결정으로 순도를 높여요.
c The yield is 65%, which is good. ~ 좋은지는 순도와 함께 봐야 해요. 녹는점 자료를 쓰지 않았어요.
c The melting point is different because the thermometer is bad. ~ 낮고 <b>범위가 넓은</b> 것은 불순물의 표시예요.
c Some was lost. ~ 어디서 잃었는지 쓰세요. 거름, 옮기기.
`);
add('v', 'bio', `
#sw1 bi2,bi21 효소 자료 읽기
Q Use the data to describe and explain the effect of substrate concentration on the rate of reaction. (6) :: 자료로 기질 농도가 반응 속도에 미치는 영향을 묘사하고 설명하세요.
T Substrate (mmol dm⁻³) | Rate without inhibitor | Rate with inhibitor X ; 5 | 20 | 8 ; 10 | 34 | 16 ; 20 | 46 | 29 ; 40 | 50 | 42 ; 80 | 50 | 49
k substrate concentration, active sites, saturated, competitive inhibitor, plateau
* Without the inhibitor, the rate rises from 20 to 50 units as the substrate increases from 5 to 40 mmol dm⁻³. :: 흐름을 숫자로 써요.
* This is because more substrate molecules collide with free active sites. :: 빈 활성 부위와 더 많이 만나요.
* Above 40 mmol dm⁻³, the rate stays at 50 units, because all the active sites are occupied. :: 자리가 다 차서 평평해져요.
* With inhibitor X, the rate is much lower at low substrate concentrations, for example 8 instead of 20 units. :: 저해제가 있으면 낮아요.
* At 80 mmol dm⁻³, however, it reaches 49 units, which is almost the same maximum. :: 농도가 크면 거의 같아져요.
* X is therefore probably a competitive inhibitor, because a high substrate concentration overcomes its effect. :: 그래서 경쟁적 저해제예요.
c The rate goes up and then stops. ~ 멈춘 게 아니라 <b>일정해진</b> 거예요. 속도 0과 달라요. 숫자도 쓰세요.
c The enzyme is tired at high concentration. ~ 활성 부위가 모두 찼다(saturated)고 써야 해요.
c The inhibitor makes it slower. ~ 농도가 크면 차이가 사라진다는 것이 종류를 알려 주는 단서예요.
#sw2 bi21,bi13 약의 효과 평가하기
Q A company says that its new drug lowers blood pressure. Use the data to evaluate this claim. (6) :: 회사는 새 약이 혈압을 낮춘다고 해요. 자료로 이 주장을 평가하세요.
T Group | Number of people | Mean fall in blood pressure (mmHg) | Standard deviation ; Drug | 12 | 8.0 | 6.5 ; Placebo | 12 | 5.0 | 6.0 ; t-test | p = 0.25 | – | –
k mean, standard deviation, overlap, significant, sample size, placebo
* The mean fall was larger with the drug, at 8.0 mmHg compared with 5.0 mmHg for the placebo. :: 평균은 약이 더 커요.
* This seems to support the claim. :: 주장을 받쳐 주는 듯해요.
* However, the standard deviations are large, so the results of the two groups overlap. :: 퍼진 정도가 커서 겹쳐요.
* The p-value of 0.25 is greater than 0.05, so the difference is not statistically significant. :: p가 커서 의미 있는 차이가 아니에요.
* The sample is small, with only 12 people in each group, and we do not know their age or diet. :: 표본이 작고 모르는 것이 많아요.
* The data therefore does not support the claim, and a larger randomised trial is needed. :: 결론과 다음 할 일이에요.
c The drug works because 8 is bigger than 5. ~ 평균만 봤어요. 표준편차와 p값을 꼭 써야 해요.
c The placebo also worked. ~ 가짜 약도 효과가 난 것처럼 보여서 <b>견줄 기준</b>으로 두는 거예요.
c p = 0.25, so there is a 25% chance that the drug works. ~ 틀린 풀이예요. 차이가 없을 때 이런 결과가 나올 확률이에요.
#sw3 bi7,bi21 제한 요인 자료 읽기
Q Use the data to identify the limiting factor in each part of the experiment, and suggest how a grower could use the results. (6) :: 자료로 제한 요인을 찾고 농부가 어떻게 쓸지 제안하세요.
T Light intensity (units) | Rate at 0.04% CO₂ | Rate at 0.10% CO₂ ; 1 | 10 | 10 ; 2 | 19 | 20 ; 4 | 28 | 38 ; 6 | 29 | 50 ; 8 | 29 | 51
k limiting factor, light intensity, carbon dioxide, plateau, cost
* At light intensities of 1 and 2 units, the rate is almost the same at both CO₂ concentrations. :: 어두울 때는 CO₂가 달라도 같아요.
* Light is therefore the limiting factor at low light intensity. :: 그래서 빛이 제한 요인이에요.
* At 0.04% CO₂, the rate stops rising above 4 units of light, at about 29. :: 0.04%에서는 평평해져요.
* Increasing CO₂ to 0.10% raises the rate to about 50, so carbon dioxide was limiting there. :: CO₂를 늘리니 올라가요.
* At 0.10% CO₂, the rate also levels off above 6 units, so another factor, such as temperature, may be limiting. :: 이제 다른 요인이 붙잡아요.
* A grower should increase CO₂ only when there is enough light, and compare the extra income with the cost. :: 빛이 충분할 때만, 비용과 견주어요.
c More light gives more photosynthesis. ~ 어디까지인지 쓰세요. 4단위를 넘으면 거의 안 늘어요.
c CO₂ is always the limiting factor. ~ 어두울 때는 두 줄이 같아요. 그때는 빛이에요.
c The farmer should use a lot of CO₂ and light. ~ 돈이 들어요. 6단위를 넘기면 효과가 거의 없다는 자료를 쓰세요.
#sw4 bi9,bi21 상관과 원인
Q A student says: “This data proves that drinking coffee causes heart disease.” Use the data to evaluate this statement. (6) :: 학생은 이 자료가 커피가 심장병의 원인이라는 증거라고 해요. 평가하세요.
T Cups of coffee per day | Heart disease per 1000 people | Smokers in the group ; 0 | 12 | 10% ; 1–2 | 14 | 14% ; 3–4 | 19 | 27% ; 5 or more | 26 | 41%
k correlation, causation, confounding variable, controlled, smoking
* There is a positive correlation: heart disease rises from 12 to 26 per 1000 as coffee drinking increases. :: 양의 상관이 있어요.
* However, a correlation does not prove that one factor causes the other. :: 상관은 원인의 증명이 아니에요.
* The percentage of smokers also rises, from 10% to 41%. :: 흡연자도 함께 늘어요.
* Smoking is a known risk factor for heart disease, so it is a confounding variable. :: 흡연이 끼어든 변수예요.
* The study should compare people with the same smoking habits, age and diet. :: 다른 것을 똑같이 해야 해요.
* The word “proves” is therefore too strong, and the data only suggests a link that needs more research. :: 증명한다는 말은 지나쳐요.
c Yes, because people who drink more coffee have more heart disease. ~ 상관을 원인으로 읽었어요. 표의 마지막 열을 보세요.
c The data may be wrong. ~ 자료가 틀렸다는 게 아니라 <b>결론이</b> 지나치다는 거예요.
c Smoking is also bad. ~ 좋은 발견이에요. 커피를 많이 마시는 무리에 흡연자가 많다고 숫자로 이으세요.
#sw5 bi14,bi13 전기영동 그림 읽기
Q The table shows DNA fragments from a crime scene and three suspects. Use it to evaluate the evidence and explain how the fragments were separated. (6) :: 현장과 용의자 셋의 DNA 조각이에요. 증거를 평가하고 조각을 나눈 방법을 설명하세요.
T Sample | Fragment sizes (kb) ; Crime scene | 2, 5, 7, 11 ; Suspect 1 | 2, 6, 7, 10 ; Suspect 2 | 2, 5, 7, 11 ; Suspect 3 | 3, 5, 8, 11
k gel electrophoresis, negative, positive electrode, smaller fragments, match, PCR
* DNA is negatively charged, so the fragments move through the gel towards the positive electrode. :: 음전하라 양극으로 가요.
* Smaller fragments move further, because they pass through the gel more easily. :: 작은 것이 더 멀리 가요.
* All four fragments of suspect 2 match the sample from the crime scene. :: 용의자 2가 모두 맞아요.
* Suspect 1 shares only the 2 and 7 kb fragments, and suspect 3 shares only the 5 and 11 kb fragments. :: 다른 둘은 일부만 같아요.
* This suggests that the DNA came from suspect 2, but four fragments are few, so another person could share this pattern. :: 네 개는 적어서 우연일 수도 있어요.
* It also shows only that the DNA was there, not when or how it arrived, so more evidence is needed. :: 언제, 어떻게 왔는지는 몰라요.
c Suspect 2 is the criminal. ~ DNA가 거기 있었다는 것과 범인이라는 것은 달라요.
c The DNA is the same. ~ 어떤 조각이 맞는지 크기를 쓰고 다른 용의자와도 견주세요.
c Big fragments move further because they are heavy. ~ 반대예요. <b>작은</b> 조각이 그물을 잘 빠져나가요.
`);
}
/* 과학 답안에서 바로 쓰는 표현 */
var PHRASES2 = [
  ['까닭을 이을 때', [['This is because …', '이것은 … 때문이에요'], ['…, so …', '그래서'], ['As a result, …', '그 결과'], ['This causes … to …', '이것이 …하게 해요']]],
  ['견줄 때', [['…, whereas …', '…인데 반해'], ['Both … and …', '둘 다'], ['compared with …', '…와 견주면']]],
  ['자료를 읽을 때', [['As … increases, … increases from … to …', '…가 늘면 …에서 …로 늘어요'], ['The rate levels off at …', '…에서 평평해져요'], ['The value of … is anomalous.', '…은 튀는 값이에요'], ['The data suggests that …', '자료는 …을 시사해요']]],
  ['실험을 설계할 때', [['The independent variable is …', '독립 변인은 …'], ['I will keep … constant.', '…을 똑같이 둘게요'], ['I will repeat this three times and calculate a mean.', '세 번 되풀이해 평균을 내요'], ['… is corrosive, so I will wear goggles.', '…은 부식성이라 보안경을 써요']]],
  ['한계와 개선', [['One limitation is that …', '한계 하나는'], ['This could be improved by using …', '…을 쓰면 나아져요'], ['This would reduce the uncertainty in …', '…의 불확도가 줄어요']]]
];

;
/* 20점 시험 형식 맞추기.
   1) 경제 (a) 10점 설명(kind t): 에세이 weN과 짝이다. 요점 다섯 개 × 2점(mk). 적는 법은 sciwrite.js와 같다
   2) 경영 자료 해석: 넷째 물음을 더해 한 문제를 20점으로 맞춘다 */
{
let e;
for (const l of `
#1 간접세와 공급 곡선
Q Explain, with the help of a diagram, how an indirect tax affects the market for sugary drinks. (10) :: 간접세가 단 음료 시장에 미치는 영향을 그래프와 함께 설명하세요.
k indirect tax, supply, equilibrium, consumers, producers
* An indirect tax is a tax on spending that is collected from producers, so it raises the cost of supplying each bottle. :: 뜻과 비용: 하나 공급하는 비용이 올라요.
* On the diagram, the supply curve shifts upwards by the amount of the tax, from S1 to S2. :: 그래프: 공급이 세금만큼 위로 옮겨 가요.
* At the original price there is now excess demand, so the price rises from P1 to P2 and the quantity falls from Q1 to Q2. :: 새 균형: 값은 오르고 양은 줄어요.
* The price rises by less than the tax, so consumers pay part of it and producers pay the rest. :: 부담: 소비자와 생산자가 나눠 내요.
* If demand is inelastic, consumers pay the larger share, because they do not reduce their purchases by much. :: 탄력성: 비탄력적이면 소비자가 더 내요.
c The tax makes the price go up, as the diagram shows. ~ 그래프를 말로 읽어야 해요. S1 → S2, P1 → P2, Q1 → Q2를 쓰세요.
c Demand falls because the drink is expensive. ~ 틀렸어요. 수요가 아니라 <b>수요량</b>이 줄어요. 움직인 것은 공급 곡선이에요.
c The consumer pays the tax. ~ 일부만이에요. 나눠 내는 비율과 탄력성까지 쓰면 2점이 더 붙어요.
#2 최고 가격과 부족
Q Explain, with the help of a diagram, why a maximum price for rented housing may cause a shortage. (10) :: 임대 주택의 최고 가격이 부족을 만들 수 있는 까닭을 그래프와 함께 설명하세요.
k maximum price, equilibrium, quantity demanded, quantity supplied, shortage
* A maximum price is a legal limit above which a landlord cannot charge. :: 뜻: 법으로 정한 가장 높은 값이에요.
* To have an effect, it must be set below the equilibrium price. :: 조건: 균형보다 낮아야 효과가 있어요.
* At this lower price, quantity demanded extends to Q2, because more people can afford to rent. :: 수요 쪽: 빌리려는 양이 늘어요.
* Quantity supplied contracts to Q1, because renting is now less profitable for landlords. :: 공급 쪽: 내놓는 양이 줄어요.
* The gap between Q2 and Q1 is the shortage, and the price cannot rise to remove it. :: 결과: 그 차이가 부족이고, 값이 올라 없앨 수 없어요.
c A maximum price is above the equilibrium. ~ 반대예요. 균형보다 <b>아래</b>에 있어야 부족이 생겨요.
c There are not enough houses in the city. ~ 원래 모자란 게 아니라 값 때문에 수요량과 공급량이 벌어진 거예요.
c The demand curve moves to the right. ~ 곡선은 그대로예요. 곡선을 따라 양이 변해요.
#3 탄력성을 정하는 것
Q Explain the main factors that determine the price elasticity of demand for a product. (10) :: 수요의 가격탄력성을 정하는 주된 요인을 설명하세요.
k price elasticity of demand, substitutes, necessity, income, time
* PED measures how much quantity demanded responds to a change in price, as a ratio of percentage changes. :: 뜻: 퍼센트 변화의 비율이에요.
* If a product has many close substitutes, demand is elastic, because consumers can easily switch when its price rises. :: 대체재: 많으면 탄력적이에요.
* Necessities such as bread have inelastic demand, whereas luxuries such as cruises have more elastic demand. :: 필수품인지: 필수품은 비탄력적이에요.
* When a product takes only a small share of income, such as salt, consumers hardly notice a price change. :: 소득에서 차지하는 몫: 작으면 비탄력적이에요.
* Demand also becomes more elastic over time, because people need time to change their habits or find alternatives. :: 시간: 길수록 탄력적이에요.
c If the price goes up, people buy less. ~ 수요 법칙이에요. 탄력성은 <b>얼마나</b> 줄어드는지예요.
c Substitutes are important. ~ 이름만 있어요. 대체재가 많으면 왜 탄력적인지 이어야 해요.
c Expensive things are elastic. ~ 값 자체가 아니라 <b>소득에서 차지하는 비율</b>이 중요해요.
#4 독점의 가격과 생산량
Q Explain, with the help of a diagram, how a monopoly decides its price and output. (10) :: 독점 기업이 가격과 생산량을 정하는 방법을 그래프와 함께 설명하세요.
k monopoly, marginal revenue, marginal cost, supernormal profit, barriers to entry
* A monopolist is the only seller, so it faces the market demand curve, which slopes downwards. :: 수요: 시장 수요 곡선을 그대로 만나요.
* It must lower its price to sell more, so marginal revenue is below average revenue. :: MR: 더 팔려면 값을 내려야 해서 AR보다 낮아요.
* It maximises profit at the output where marginal cost equals marginal revenue. :: 생산량: MC = MR에서 정해요.
* The price is then read from the demand curve above this output, so it is higher than marginal cost. :: 가격: 그 위의 수요 곡선에서 읽어요.
* If the price is above average cost, the firm earns supernormal profit, which can continue because of barriers to entry. :: 이윤: 진입 장벽 덕분에 초과이윤이 이어져요.
c A monopoly can choose any price and any quantity. ~ 하나만 정할 수 있어요. 값을 정하면 양은 수요 곡선이 정해요.
c The price is where MC and MR meet. ~ 그 점은 <b>생산량</b>이에요. 값은 위로 올라가 수요 곡선에서 읽어요.
c It makes a lot of profit. ~ AR과 AC의 차이로 보이고, 왜 사라지지 않는지(진입 장벽) 쓰세요.
#5 가격이 하는 일
Q Explain how the price mechanism allocates resources in a market economy. (10) :: 시장경제에서 가격이 자원을 배분하는 방법을 설명하세요.
k price mechanism, signal, incentive, rationing, resources
* In a market economy, resources are allocated by the decisions of buyers and sellers, not by the government. :: 뜻: 사고파는 사람들의 결정이 자원을 나눠요.
* Prices act as a signal: a rising price shows that a product has become more scarce or more popular. :: 신호: 값이 오르면 모자라다는 뜻이에요.
* They also give an incentive, because a higher price makes production more profitable. :: 유인: 더 만들면 더 벌어요.
* Firms therefore move workers and capital into this market and away from products with falling prices. :: 이동: 자원이 그쪽으로 옮겨 가요.
* Finally, prices ration limited goods, because only consumers who are willing and able to pay obtain them. :: 배급: 낼 뜻과 힘이 있는 사람이 가져가요.
c The price is decided by demand and supply. ~ 맞지만 물은 것은 가격이 <b>자원을 어떻게 옮기는지</b>예요.
c When the price is high, firms are happy. ~ incentive라는 말로 바꾸고, 자원이 옮겨 가는 것까지 쓰세요.
c The government checks the price. ~ 시장경제에서는 대개 그렇지 않아요. 계획경제와 섞였어요.
#6 인플레이션의 두 원인
Q Explain the difference between demand-pull and cost-push inflation. (10) :: 수요 견인 인플레이션과 비용 인상 인플레이션의 차이를 설명하세요.
k inflation, aggregate demand, aggregate supply, costs, price level
* Inflation is a sustained increase in the general price level. :: 뜻: 물가 수준이 계속 오르는 것이에요.
* Demand-pull inflation happens when aggregate demand grows faster than the economy can produce. :: 수요 견인: 총수요가 생산 능력보다 빨리 늘어요.
* On a diagram, AD shifts to the right, so both the price level and real GDP increase. :: 그래프: AD가 오른쪽, 물가와 GDP가 함께 올라요.
* Cost-push inflation happens when costs rise, for example because of higher oil prices or wages. :: 비용 인상: 기름값이나 임금이 올라요.
* In this case, short-run aggregate supply shifts to the left, so the price level rises while real GDP falls. :: 그래프: SRAS가 왼쪽, 물가는 오르고 GDP는 줄어요.
c Demand-pull is when demand is high. ~ 총수요가 <b>생산 능력보다</b> 많을 때라고 써야 해요.
c Cost-push is when things are expensive. ~ 비싼 결과가 아니라 <b>생산 비용</b>이 원인이에요.
c Both make prices go up. ~ 같은 점이에요. 차이는 GDP가 늘어나는지 줄어드는지예요.
#7 이자율이 전해지는 길
Q Explain how an increase in interest rates affects aggregate demand. (10) :: 이자율이 오르면 총수요가 어떻게 변하는지 설명하세요.
k interest rates, consumption, investment, exchange rate, aggregate demand
* The interest rate is the cost of borrowing and the reward for saving. :: 뜻: 빌리는 값이자 저축의 보상이에요.
* When it rises, loans and mortgages cost more and saving is more attractive, so consumption falls. :: C: 빌리기 비싸고 저축이 유리해 소비가 줄어요.
* Firms also delay projects, because fewer of them earn more than the cost of borrowing, so investment falls. :: I: 이자보다 더 벌 사업이 줄어 투자가 줄어요.
* Higher rates attract foreign savings, so the currency becomes stronger and net exports may fall. :: X − M: 통화가 강해져 순수출이 줄 수 있어요.
* As C, I and net exports are parts of AD, the AD curve shifts to the left. :: 결과: AD가 왼쪽으로 가요.
c People spend less money. ~ 왜인지 두 길(대출이 비싸짐, 저축이 유리해짐)을 쓰세요.
c Interest rates reduce inflation. ~ 묻는 것은 총수요까지예요. 가운데 과정을 채우세요.
c Businesses do not like high interest rates. ~ 느낌 대신 투자가 왜 줄어드는지 쓰세요.
#8 관세의 효과
Q Explain, with the help of a diagram, the effects of a tariff on an imported good. (10) :: 수입품에 매긴 관세의 효과를 그래프와 함께 설명하세요.
k tariff, world price, domestic producers, imports, government revenue
* A tariff is a tax on imports, which raises their price from the world price Pw to Pw + tariff. :: 뜻: 값이 세계 가격에서 관세만큼 올라요.
* Domestic consumers pay the higher price, so quantity demanded falls from Q4 to Q3. :: 소비자: 비싸져서 덜 사요.
* Domestic producers also receive the higher price, so they increase output from Q1 to Q2. :: 국내 생산자: 더 만들어요.
* Imports are the gap between demand and domestic supply, so they fall from Q4 − Q1 to Q3 − Q2. :: 수입: 양쪽에서 줄어요.
* The government gains revenue equal to the tariff multiplied by the remaining imports. :: 정부: 관세 × 남은 수입량만큼 벌어요.
c A tariff stops imports. ~ 완전히 막는 것이 아니에요. <b>줄이는</b> 거예요.
c Domestic firms sell more. ~ 맞아요. 값이 올라 국내 공급량이 는다고 그래프로 보이세요.
c The government gets a lot of money. ~ 그래프의 어느 넓이인지 쓰세요. 관세 × 수입량이에요.
#9 명목과 실질, 1인당
Q Explain the difference between nominal GDP, real GDP and real GDP per capita. (10) :: 명목 GDP, 실질 GDP, 1인당 실질 GDP의 차이를 설명하세요.
k nominal, real, inflation, population, per capita
* GDP is the total value of goods and services produced in a country in one year. :: 뜻: 한 나라가 한 해에 만든 것의 값이에요.
* Nominal GDP uses current prices, so it can rise only because prices have increased. :: 명목: 물가만 올라도 커져요.
* Real GDP removes the effect of inflation, so it shows whether actual output has changed. :: 실질: 물가를 빼고 생산량을 봐요.
* For example, if nominal GDP grows by 6% and inflation is 4%, real GDP grows by about 2%. :: 숫자: 6% − 4% = 약 2%예요.
* Real GDP per capita divides this by the population, so it is more useful for comparing average living standards. :: 1인당: 인구로 나눠 생활 수준을 견줘요.
c Nominal GDP is higher than real GDP. ~ 언제나 그렇지는 않아요. 기준 연도에 따라 달라요. 차이는 물가를 뺐는지예요.
c Real GDP is the true GDP. ~ 무엇을 뺐는지 말해야 점수예요.
c GDP per capita is the salary of people. ~ 임금이 아니에요. 생산을 인구로 나눈 평균이에요.
#10 PPF와 기회비용
Q Explain, with the help of a diagram, how a production possibility frontier shows scarcity, choice and opportunity cost. (10) :: PPF가 희소성, 선택, 기회비용을 어떻게 보여 주는지 그래프와 함께 설명하세요.
k production possibility frontier, scarcity, opportunity cost, resources, trade-off
* A PPF shows the maximum combinations of two goods that an economy can produce with its resources and technology. :: 뜻: 가진 자원으로 만들 수 있는 가장 많은 조합이에요.
* Points outside the curve cannot be reached now, which shows scarcity. :: 희소성: 바깥은 지금 갈 수 없어요.
* The economy must choose one point on the curve, such as A with more healthcare or B with more education. :: 선택: 선 위의 한 점을 골라야 해요.
* Moving from A to B gives more education, but some healthcare is given up, which is the opportunity cost. :: 기회비용: 옮기면 다른 하나를 포기해요.
* The curve is usually bowed outwards, because resources are not equally suitable for both goods, so the opportunity cost rises. :: 모양: 자원이 똑같이 알맞지 않아 기회비용이 점점 커져요.
c The PPF shows two goods. ~ 할 수 있는 <b>가장 많은</b> 조합이라는 말이 빠졌어요.
c Opportunity cost is the money you pay. ~ 돈이 아니라 포기한 다음으로 좋은 것이에요.
c Inside the curve is bad. ~ 자원이 놀고 있다(비효율)고 정확히 쓰세요.
#11 공급이 줄 때의 값
Q Explain, with the help of a diagram, how bad weather affects the price of coffee beans. (10) :: 나쁜 날씨가 커피콩의 값에 미치는 영향을 그래프와 함께 설명하세요.
k supply, shortage, equilibrium, inelastic, price
* Bad weather destroys part of the crop, so farmers can supply fewer beans at every price. :: 원인: 어느 값에서든 공급이 줄어요.
* The supply curve therefore shifts to the left, from S1 to S2. :: 그래프: 공급이 왼쪽으로 가요.
* At the original price P1, quantity demanded is now greater than quantity supplied, so there is a shortage. :: 부족: 원래 값에서 모자라게 돼요.
* Buyers compete for the beans and the price rises until a new equilibrium is reached at P2 and Q2. :: 새 균형: 값이 올라 다시 맞아요.
* Because demand for coffee is inelastic, the price rises by a larger percentage than the quantity falls. :: 탄력성: 비탄력적이라 값이 더 크게 움직여요.
c The weather is bad, so coffee is expensive. ~ 처음과 끝만 있어요. 공급 ↓ → 부족 → 값 ↑ 의 단계를 쓰세요.
c Demand and supply both fall. ~ 수요 곡선은 그대로예요. 수요<b>량</b>만 줄어요.
c The new price is P2. ~ 좋아요. 왜 P1에 머물 수 없는지(부족)를 먼저 쓰세요.
#12 외부편익
Q Explain, with the help of a diagram, why education may be under-consumed in a free market. (10) :: 자유 시장에서 교육이 적게 소비될 수 있는 까닭을 그래프와 함께 설명하세요.
k external benefit, marginal social benefit, marginal private benefit, welfare loss, under-consumed
* Education creates external benefits for other people, such as a more productive workforce and lower crime. :: 외부편익: 다른 사람도 이득을 봐요.
* The marginal social benefit is therefore greater than the marginal private benefit. :: 그래프: MSB가 MPB보다 위에 있어요.
* In a free market, families consider only their own private benefits, so they choose Q1, where MPB equals the marginal cost. :: 시장의 양: 개인의 편익만 봐서 Q1이에요.
* The socially optimal quantity is Q2, where MSB equals marginal social cost, and this is higher than Q1. :: 최적의 양: Q2가 더 많아요.
* The difference means that education is under-consumed, which creates a welfare loss for society. :: 결과: 적게 소비되어 사회의 손실이 생겨요.
c Education is expensive, so people do not buy it. ~ 값이 아니라 외부편익을 <b>생각하지 않아서</b>예요.
c Education is good for everyone. ~ 개인의 편익과 사회의 편익을 나눠야 해요.
c The government should pay for it. ~ 해결책이에요. 이 문제는 왜 적게 소비되는지만 물었어요.
#13 최저임금 그래프
Q Explain, with the help of a diagram, how a minimum wage above the equilibrium affects a labour market. (10) :: 균형보다 높은 최저임금이 노동시장에 미치는 영향을 그래프와 함께 설명하세요.
k minimum wage, demand for labour, supply of labour, excess supply, unemployment
* A minimum wage is the lowest wage that firms are legally allowed to pay. :: 뜻: 법으로 정한 가장 낮은 임금이에요.
* When it is set above the equilibrium wage W1, workers become more expensive, so firms demand fewer of them. :: 수요 쪽: 비싸져서 덜 뽑아요.
* At the same time, more people want to work, so the quantity of labour supplied increases. :: 공급 쪽: 일하려는 사람이 늘어요.
* The result is an excess supply of labour, which is shown by the gap between the two quantities at the new wage. :: 그래프: 두 양의 차이가 초과 공급이에요.
* These people are willing to work at this wage but cannot find a job, so they are unemployed. :: 뜻: 일하고 싶지만 못 찾은 실업이에요.
c Workers demand higher wages. ~ 노동의 수요자는 <b>회사</b>예요. 직원은 공급자예요.
c The wage is higher, so everyone is better off. ~ 일자리를 잃는 사람이 빠졌어요.
c There is unemployment. ~ 줄어든 수요량과 늘어난 공급량, 두 까닭을 나눠 쓰세요.
#14 규모의 경제
Q Explain how economies of scale and diseconomies of scale affect the shape of the long-run average cost curve. (10) :: 규모의 경제와 불경제가 장기 평균비용 곡선의 모양에 미치는 영향을 설명하세요.
k economies of scale, long-run average cost, bulk buying, diseconomies, communication
* The long-run average cost curve shows the lowest cost per unit when a firm can change all of its factors of production. :: 뜻: 모든 것을 바꿀 수 있을 때의 하나당 비용이에요.
* As a firm grows, it gains economies of scale, such as discounts from buying in bulk. :: 규모의 경제: 많이 사서 싸져요.
* It can also use larger machines and spread their cost over more units, so the curve slopes downwards. :: 앞부분: 비용이 나뉘어 내려가요.
* Beyond a certain size, communication and control become difficult, which causes diseconomies of scale. :: 규모의 불경제: 소통과 관리가 어려워져요.
* Average cost then rises, so the curve is usually drawn as a U shape. :: 뒷부분: 다시 올라가 U자가 돼요.
c Economies of scale mean that a big firm has low costs. ~ 총비용은 커요. <b>평균</b>비용이 내려간다고 쓰세요.
c The curve goes down and then up. ~ 모양만 말했어요. 구간마다 까닭을 붙이세요.
c In the short run, costs fall because of bulk buying. ~ 규모의 경제는 <b>장기</b>의 이야기예요. 단기의 U자는 수확 체감 때문이에요.
#15 완전경쟁의 장기 균형
Q Explain why firms in perfect competition earn only normal profit in the long run. (10) :: 완전경쟁 기업이 장기에 정상이윤만 얻는 까닭을 설명하세요.
k perfect competition, supernormal profit, entry, market supply, normal profit
* In perfect competition, there are many firms with identical products, and nothing stops new firms from entering. :: 조건: 회사가 많고 제품이 같고 진입이 자유로워요.
* If demand rises, the price is above average cost, so existing firms earn supernormal profit in the short run. :: 단기: 초과이윤이 생겨요.
* This profit attracts new firms, so market supply shifts to the right. :: 진입: 새 회사가 들어와 공급이 늘어요.
* The market price then falls, and each firm, as a price taker, must accept it. :: 가격: 내려가고, 회사는 받아들여요.
* Entry stops when price equals average cost, which means that only normal profit remains. :: 장기: 값 = 평균비용이면 멈춰요.
c Firms cannot make profit in perfect competition. ~ <b>정상이윤</b>은 있어요. 초과이윤이 없는 거예요.
c Because there is a lot of competition, the profit is low. ~ 진입 → 공급 ↑ → 가격 ↓ 의 과정이 빠졌어요.
c Firms cut their prices to win customers. ~ 완전경쟁의 회사는 값을 정하지 못해요. 시장 가격을 받아들여요.
#16 굴절 수요와 가격 안정
Q Explain why prices in an oligopoly may stay the same for a long time. (10) :: 과점에서 가격이 오래 그대로일 수 있는 까닭을 설명하세요.
k oligopoly, interdependent, rivals, elastic, inelastic
* An oligopoly is a market with a few large firms, which are interdependent. :: 뜻: 큰 회사 몇 개가 서로 영향을 줘요.
* If one firm raises its price, rivals may keep theirs unchanged, so it loses many customers. :: 올릴 때: 혼자 올리면 손님을 잃어요.
* Demand above the current price is therefore elastic, and total revenue would fall. :: 올릴 때의 수요: 탄력적이라 수입이 줄어요.
* If it cuts its price, rivals will probably do the same, so it gains few new customers. :: 내릴 때: 모두 따라 내려요.
* Demand below the current price is inelastic, so revenue would also fall, and the firm prefers not to change its price. :: 결론: 내려도 수입이 줄어 안 바꿔요.
c The firms agree to have the same price. ~ 담합일 수도 있지만, 약속 없이도 값이 안정되는 까닭을 물었어요.
c If it raises the price, customers go away. ~ 좋아요. 경쟁사가 따라 올리지 않기 때문이라고 까닭을 쓰세요.
c They use advertising. ~ 가격이 왜 안 변하는지를 먼저 설명한 다음 쓸 내용이에요.
#17 총수요의 증가
Q Explain, with the help of a diagram, how an increase in investment affects real GDP and the price level. (10) :: 투자가 늘 때 실질 GDP와 물가 수준이 어떻게 변하는지 그래프와 함께 설명하세요.
k investment, aggregate demand, real GDP, price level, spare capacity
* Investment is spending by firms on capital goods, and it is one part of aggregate demand. :: 뜻: 회사의 자본재 지출이고 AD의 일부예요.
* When it rises, AD increases at every price level, so the curve shifts to the right from AD1 to AD2. :: 그래프: AD가 오른쪽으로 가요.
* Firms receive more orders and employ more workers, so real GDP rises from Y1 to Y2. :: GDP: 주문과 고용이 늘어요.
* The price level also rises from P1 to P2, because firms face higher costs as they use more resources. :: 물가: 자원을 더 쓰며 비용이 올라요.
* If there is a lot of spare capacity, the effect on real GDP is larger and the effect on prices is smaller. :: 조건: 남는 자원이 많으면 물가는 조금만 올라요.
c Investment means buying shares. ~ 경제학에서는 기계와 건물처럼 <b>자본재</b>에 쓰는 돈이에요.
c Real GDP and prices go up. ~ 결과예요. 주문 → 고용 → 생산의 과정을 쓰세요.
c AD shifts up because prices rise. ~ 물가가 원인이 아니라 결과예요.
#18 승수 과정
Q Explain, with a numerical example, how the multiplier works. (10) :: 승수가 작동하는 방법을 숫자로 설명하세요.
k multiplier, marginal propensity to consume, injection, withdrawals, national income
* The multiplier shows how much national income finally changes after an initial injection of spending. :: 뜻: 처음 주입한 돈보다 소득이 얼마나 더 변하는지예요.
* Suppose the government spends £10m on a hospital, so builders receive £10m of income. :: 첫 단계: £10m이 누군가의 소득이 돼요.
* If the marginal propensity to consume is 0.8, they spend £8m of it, which becomes income for shops. :: 둘째 단계: 0.8을 곱한 £8m을 써요.
* The shop workers then spend £6.4m, and the process continues with smaller amounts, because some income is saved, taxed or spent on imports. :: 되풀이: 새는 돈이 있어 점점 작아져요.
* The multiplier is 1 ÷ (1 − 0.8) = 5, so national income can rise by up to £50m. :: 계산: 5배, 많게는 £50m이에요.
c The multiplier makes money bigger. ~ 돈이 불어나는 게 아니라 같은 돈이 <b>여러 사람의 소득</b>이 되는 거예요.
c The multiplier is 1 ÷ 0.8 = 1.25. ~ MPC가 아니라 <b>1 − MPC</b>로 나눠야 해요. 답은 5예요.
c If people save more, the multiplier is bigger. ~ 반대예요. 저축은 새는 돈이라 작아져요.
#19 환율이 움직이는 까닭
Q Explain, with the help of a diagram, two reasons why the value of a currency may fall. (10) :: 통화의 값이 떨어지는 까닭 두 가지를 그래프와 함께 설명하세요.
k exchange rate, demand for the currency, supply of the currency, imports, interest rates
* The exchange rate is the price of one currency in terms of another, and it depends on demand and supply. :: 뜻: 통화의 값이고 수요와 공급이 정해요.
* First, if domestic interest rates fall, foreign savers move their money to other countries. :: 첫째 원인: 이자율이 내리면 외국 돈이 나가요.
* Demand for the currency shifts to the left, so its value falls. :: 첫째 그래프: 수요가 왼쪽으로 가요.
* Second, if people buy more imports, they must sell their own currency to obtain foreign money. :: 둘째 원인: 수입하려면 우리 돈을 팔아요.
* Supply of the currency shifts to the right, which also reduces its value. :: 둘째 그래프: 공급이 오른쪽으로 가요.
c The currency falls because the economy is bad. ~ 너무 넓어요. 수요나 공급을 움직인 까닭을 하나 고르세요.
c More imports increase demand for our currency. ~ 반대예요. 수입하려면 우리 돈을 <b>팔아서</b> 공급이 늘어요.
c Exports become cheaper. ~ 이건 떨어진 다음의 결과예요. 원인을 물었어요.
#20 공급측 정책과 LRAS
Q Explain, with the help of a diagram, how two supply-side policies can increase long-run aggregate supply. (10) :: 공급측 정책 두 가지가 장기 총공급을 늘리는 방법을 그래프와 함께 설명하세요.
k supply-side policy, productivity, long-run aggregate supply, training, infrastructure
* Supply-side policies aim to increase the productive capacity of the economy. :: 뜻: 생산 능력을 키우는 정책이에요.
* First, government training gives workers better skills, so each worker can produce more per hour. :: 첫째: 교육으로 생산성이 올라요.
* Second, investment in infrastructure such as ports reduces transport costs and saves time for firms. :: 둘째: 항만이나 도로가 비용을 줄여요.
* Both policies improve the quantity or quality of the factors of production, so LRAS shifts to the right. :: 그래프: LRAS가 오른쪽으로 가요.
* Potential output rises from Y1 to Y2, and there is less pressure on the price level. :: 결과: 잠재 생산이 늘고 물가 압력이 줄어요.
c The government spends money, so AD goes up. ~ 그것도 맞지만 물은 것은 <b>LRAS</b>예요.
c Training is good for workers. ~ 기술 ↑ → 생산성 ↑ → LRAS 오른쪽으로 끝까지 이으세요.
c Taxes and roads are examples. ~ 예를 둘 들었지만 설명이 없어요. 하나씩 어떻게 작동하는지 쓰세요.
#21 비교우위
Q Explain, with a numerical example, how two countries can both gain from trade. (10) :: 두 나라가 무역으로 모두 이득을 보는 까닭을 숫자로 설명하세요.
k comparative advantage, opportunity cost, specialise, trade, output
* A country has a comparative advantage in a good if it can produce it at a lower opportunity cost. :: 뜻: 기회비용이 더 작은 쪽이에요.
* Suppose that with one day of work, country A can make 10 shirts or 5 phones, and country B can make 6 shirts or 1 phone. :: 숫자: 하루에 만들 수 있는 양을 정해요.
* One phone costs A 2 shirts but costs B 6 shirts, so A has the comparative advantage in phones and B in shirts. :: 계산: 휴대폰은 A, 셔츠는 B가 유리해요.
* Each country should therefore specialise in the good with the lower opportunity cost, which raises total output. :: 특화: 각자 유리한 것을 만들면 전체가 늘어요.
* If they trade one phone for four shirts, A receives more than 2 shirts and B pays fewer than 6, so both gain. :: 교환: 2와 6 사이의 비율이면 둘 다 이득이에요.
c Country A is better at both goods, so it should not trade. ~ 가장 흔한 실수예요. 절대우위가 있어도 <b>기회비용</b>이 다르면 무역이 이득이에요.
c Countries buy what they do not have. ~ 틀리지 않지만 비교우위의 설명이 아니에요.
c They specialise and become rich. ~ 어떤 비율로 바꿔야 둘 다 이득인지 숫자로 보이세요.
#22 외부비용
Q Explain, with the help of a diagram, why a free market produces too much of a good that causes pollution. (10) :: 오염을 일으키는 물건이 자유 시장에서 너무 많이 생산되는 까닭을 그래프와 함께 설명하세요.
k external cost, marginal social cost, marginal private cost, overproduction, welfare loss
* Pollution is an external cost, because it harms people who are not the buyer or the seller. :: 뜻: 사고파는 사람 밖에 있는 사람이 피해를 봐요.
* The marginal social cost is therefore higher than the marginal private cost of the firm. :: 그래프: MSC가 MPC보다 위에 있어요.
* Firms consider only their private costs, so the market produces Q1, where MPC equals marginal benefit. :: 시장의 양: 자기 비용만 봐서 Q1이에요.
* The socially optimal output is Q2, where MSC equals marginal social benefit, and it is lower than Q1. :: 최적의 양: Q2가 더 적어요.
* The units between Q2 and Q1 cost society more than they are worth, which creates a welfare loss. :: 결과: 그 사이만큼 사회의 손실이 생겨요.
c Firms pollute because they are greedy. ~ 태도가 아니라 외부비용을 <b>내지 않아도 되는</b> 구조로 설명하세요.
c The cost is high because of pollution. ~ 누구의 비용인지 나누세요. 회사의 비용(MPC)과 사회의 비용(MSC)이에요.
c The government needs a tax. ~ 해결책이에요. 왜 너무 많이 생산되는지까지만 쓰세요.`.trim().split('\n')) {
  const x = l.slice(2).trim();
  if (l[0] === '#') { const [n, ...r] = l.slice(1).trim().split(' '), w = ESSAYS.find(y => y.id === 'we' + n); e = { id: 'wt' + n, kind: 't', s: 'econ', u: w.u, t: r.join(' '), mk: 2, pt: [], C: [] }; ESSAYS.push(e); w.a10 = e.id; e.b20 = w.id; }
  else if (l[0] === 'Q') [e.q, e.ko] = x.split(' :: '); else if (l[0] === 'k') e.k = x.split(', '); else if (l[0] === '*') e.pt.push(x.split(' :: ')); else if (l[0] === 'c') e.C.push(x.split(' ~ '));
}
const D = {
  wd4: ['Explain two reasons why the gross profit margin may have fallen. (6)', '매출총이익률이 떨어졌을 수 있는 까닭 두 가지를 설명하세요.', 'First, the cost of wood may have increased. If the firm did not raise its prices, the cost of sales would take a larger share of revenue: it rose from 60% to 65%. Second, the firm may have offered discounts to attract customers. Revenue grew by 20%, but each item then earned less. The cost of sales rose by 30%, faster than revenue, which supports both explanations.', '까닭마다 하나씩, 표의 숫자로 받쳐요. 3점씩이에요.'],
  wd5: ['Analyse the effects of high labour turnover on the quality of service at the call centre. (8)', '높은 이직률이 콜센터의 서비스 품질에 미치는 영향을 분석하세요.', 'With a labour turnover of 45%, almost half of the workforce is replaced each year. Many employees are therefore new and know little about the products. They receive only one day of training, compared with an industry average of five, so they may answer slowly or incorrectly. Customers have to call again, which increases waiting times and reduces satisfaction. Experienced staff must also spend time helping new colleagues, so their own productivity falls. In the long run, a poor reputation could lead the centre to lose contracts with its clients.', '이직률 → 새 직원 → 실수 → 손님 → 평판으로 끝까지 이어요.'],
  wd6: ['Explain two limitations of using this data to make the decision. (4)', '이 자료로 결정할 때의 한계 두 가지를 설명하세요.', 'First, the expected sales are only forecasts. If fewer than 413 T-shirts are sold under Option 1, the business will make a loss. Second, the data assumes that the variable cost stays at £7, but a larger order of 600 units may bring a discount from the supplier.', '한계의 이름만 대지 말고, 결정이 어떻게 달라지는지 써요.'],
  wd12: ['Recommend one marketing strategy that could help the brand to regain market share. (6)', '점유율을 되찾을 마케팅 전략 하나를 추천하세요.', 'I recommend that the brand develops a new product range based on market research. The market grew by 25%, so there are many new customers, but the brand attracted few of them. A survey could show which features they want, such as recycled materials. The brand could then differentiate itself without cutting its price and margin. This strategy takes time and research costs money, but it deals with the cause of the problem. A discount would be faster, but rivals could easily copy it.', '하나를 고르고, 표의 숫자와 다른 방법보다 나은 까닭을 써요.'],
  wd13: ['Explain two ways in which the shop could improve its cash flow in future years. (6)', '앞으로 현금흐름을 좋게 할 방법 두 가지를 설명하세요.', 'First, the shop could order less stock in January and February. Its cash outflow is £28,000 and £30,000 in these months, while inflows are only £20,000 and £25,000. Smaller orders would reduce the outflow until sales rise in March. Second, it could negotiate longer trade credit with its suppliers. If it paid for February stock in March, the payment would fall in the month when the inflow is £40,000. However, suppliers may refuse if the shop is small.', '방법마다 표의 달과 숫자를 짚어요.'],
  wd14: ['Suggest one way to improve labour productivity and explain how it works. (4)', '노동 생산성을 높일 방법 하나를 제안하고 설명하세요.', 'The factory could train the five new workers. Better skills would help them to work faster and make fewer mistakes, so output per worker could return from 120 towards 150 units. Training costs money and time at first, but it would reduce the labour cost of each unit.', '방법 → 어떻게 → 표의 숫자로 결과.'],
  wd15: ['Explain two factors, other than the expected value, that the retailer should consider. (6)', '기대값 말고 생각해야 할 요소 두 가지를 설명하세요.', 'First, the retailer should consider its sources of finance. The shop costs £100,000, which is £60,000 more than the website. If it has to borrow, interest payments would reduce the net gain. Second, it should consider its target market. If its customers are young and already buy online, the website may suit them better. If they want to touch the products first, a shop would support the brand.', '숫자로 못 재는 것도 이 회사의 상황과 이어요.']
};
for (const id in D) ESSAYS.find(x => x.id === id).qs.push(D[id]);
}

;
/* 모의고사 자료 해석. DG[id] = [과목, 단원들, r => {q, ko, tb, qs}]. r은 씨앗이 있는 난수(hvR)라 같은 씨앗이면 같은 숫자다.
   qs는 [영어 물음 (점수), 한국어, 본보기, 도움말]. 어떤 숫자가 나와도 물음 수와 점수, 본보기의 결론이 맞아야 한다. 경영은 한 문제가 20점 */
var DG = (() => {
  const n = (x, d = 1) => String(+(+x).toFixed(d)).replace('-', '−'), k = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ','), m = x => '£' + k(x), pc = (a, b) => n((b - a) / a * 100);
  return {
    gd1: ['biz', ['b22'], r => {
      const R1 = r.p([400, 500, 600, 800]), g = r.p([110, 120]), R2 = R1 * g / 100, a = r.p([50, 55, 60]), b = a - r.p([4, 5, 6]), c = r.p([30, 32, 35]), d = c + r.p([1, 2, 3]), G1 = R1 * a / 100, G2 = R2 * b / 100, E1 = R1 * c / 100, E2 = R2 * d / 100, L1 = R1 * .1, L2 = R1 * .15, o1 = a - c, o2 = b - d, f = r.p(['a restaurant group', 'a furniture maker', 'a sportswear brand']);
      return { q: `Financial data for Harbour Ltd, ${f}`, ko: '두 해의 재무 자료예요(연습용).', tb: [['£000', 'Year 1', 'Year 2'], ['Revenue', n(R1), n(R2)], ['Cost of sales', n(R1 - G1), n(R2 - G2)], ['Expenses', n(E1), n(E2)], ['Current assets', n(L1 * 2), n(L2 * 1.2)], ['Current liabilities', n(L1), n(L2)]], qs: [
        ['Calculate the gross profit margin for both years. (4)', '두 해의 매출총이익률은?', `Year 1: (${n(R1)} − ${n(R1 - G1)}) ÷ ${n(R1)} × 100 = ${a}%. Year 2: (${n(R2)} − ${n(R2 - G2)}) ÷ ${n(R2)} × 100 = ${b}%.`, '한 해에 식 1점, 답 1점이에요.'],
        ['Calculate the operating profit margin for both years. (4)', '두 해의 영업이익률은?', `Year 1: operating profit is ${n(G1)} − ${n(E1)} = ${n(G1 - E1)}, so ${n(G1 - E1)} ÷ ${n(R1)} × 100 = ${o1}%. Year 2: ${n(G2)} − ${n(E2)} = ${n(G2 - E2)}, so ${n(G2 - E2, 2)} ÷ ${n(R2)} × 100 = ${o2}%.`, '매출총이익에서 비용(expenses)까지 빼요.'],
        ['Using the data, analyse the performance of Harbour Ltd. (8)', '이 회사의 성과를 분석하세요.', `Revenue rose by ${g - 100}%, from £${n(R1)},000 to £${n(R2)},000, so demand appears to be strong. However, the gross profit margin fell from ${a}% to ${b}%. The firm may have cut prices to win sales, or paid more to its suppliers. The operating margin fell even further, from ${o1}% to ${o2}%, because expenses also grew from ${c}% to ${d}% of revenue. The firm therefore keeps less profit from every pound it sells. Liquidity is weaker too: the current ratio fell from 2 to 1.2, so there is less cash to pay short-term debts. Overall, the growth has been expensive, and the firm should control its costs before it expands again.`, '매출 → 이익률 → 원인 → 유동성 → 판단 순서예요.'],
        ['Explain two limitations of using ratio analysis to judge this business. (4)', '비율 분석만으로 판단할 때의 한계 두 가지를 설명하세요.', 'First, there is no information about competitors. If margins fell across the whole industry, the firm may still be performing well. Second, ratios only show financial results. They do not explain the cause of the change or show factors such as staff morale and customer satisfaction.', '한계마다 이름 1점, 왜 문제인지 1점이에요.']] };
    }],
    gd2: ['biz', ['b5', 'b21'], r => {
      const [P, V] = r.p([[20, 8], [24, 10], [24, 12], [30, 12], [30, 15], [28, 14]]), ct = P - V, B = r.p([400, 500, 600]), F = B * ct, S = B + r.p([150, 200, 250]), B2 = Math.ceil(F / (ct - 2) - 1e-9), pr = S * ct - F, p2 = S * (ct - 2) - F, x = r.p(['candles', 'backpacks', 'lunch boxes']);
      return { q: `Monthly data for a small business that makes ${x}`, ko: '작은 회사의 한 달 자료예요(연습용).', tb: [['', 'Amount'], ['Selling price per unit', m(P)], ['Variable cost per unit', m(V)], ['Fixed costs per month', m(F)], ['Current sales (units)', k(S)]], qs: [
        ['Calculate the contribution per unit and the break-even output. (4)', '단위당 공헌이익과 손익분기점은?', `Contribution per unit = ${P} − ${V} = £${ct}. Break-even output = ${k(F)} ÷ ${ct} = ${k(B)} units.`, '공헌이익 2점, 손익분기점 2점이에요.'],
        ['Calculate the margin of safety and the monthly profit. (4)', '안전 한계와 한 달 이익은?', `Margin of safety = ${k(S)} − ${k(B)} = ${k(S - B)} units. Profit = ${k(S)} × ${ct} − ${k(F)} = ${m(pr)}.`, `이익은 안전 한계 × 공헌이익(${k(S - B)} × ${ct})으로 구해도 같아요.`],
        ['The variable cost rises by £2 per unit. Calculate the new break-even output and the new profit if sales do not change. (4)', '변동비가 2파운드 오르면 손익분기점과 이익은?', `New contribution = £${ct - 2}. New break-even output = ${k(F)} ÷ ${ct - 2} = ${k(B2)} units${(F / (ct - 2)) % 1 ? ' (rounded up)' : ''}. New profit = ${k(S)} × ${ct - 2} − ${k(F)} = ${m(p2)}.`, '소수가 나오면 올려요.'],
        ['The owner could respond by raising the price by £2 or by finding a cheaper supplier. Recommend one option. (8)', '가격을 2파운드 올리기와 더 싼 공급자 찾기 중 하나를 추천하세요.', `Raising the price by £2 would restore the contribution to £${ct}, so the break-even output would return to ${k(B)} units. It is quick and simple. However, customers may buy fewer ${x}, especially if rivals keep their prices low. Sales could fall by up to ${k(S - B)} units before the business makes a loss. A cheaper supplier would also restore the contribution, and customers would not face a higher price. The danger is that lower quality could damage the reputation of the business. I recommend finding a cheaper supplier first, as long as samples are tested, because a small business probably has little market power. If demand is inelastic, for example because the product is unusual, raising the price would be the better choice.`, '두 방법 모두 숫자로 견주고, 하나를 고른 다음 조건을 달아요.']] };
    }],
    gd3: ['biz', ['b16', 'b17'], r => {
      const M1 = r.p([40, 50, 80, 100]), g = r.p([20, 25]), M2 = M1 * (100 + g) / 100, s1 = r.p([20, 25, 30]), s2 = s1 - r.p([4, 5]), A = M1 * s1 / 100, B = M2 * s2 / 100, up = B > A, ch = Math.abs((B - A) / A * 100), x = r.p(['headphones', 'plant-based snacks', 'electric scooters']);
      return { q: `Market data for ${x}`, ko: '어느 시장과 한 회사(Nova)의 자료예요(연습용).', tb: [['£ million', 'Year 1', 'Year 3'], ['Total market sales', n(M1), n(M2)], ['Sales of Nova', n(A, 2), n(B, 2)], ['Nova’s spending on marketing', n(A * .1, 2), n(A * .06, 2)]], qs: [
        ['Calculate the percentage growth of the market. (3)', '시장은 몇 % 커졌나요?', `(${n(M2)} − ${n(M1)}) ÷ ${n(M1)} × 100 = ${g}%.`, '늘어난 양을 처음 값으로 나눠요.'],
        ['Calculate Nova’s market share in both years. (4)', '두 해의 시장 점유율은?', `Year 1: ${n(A, 2)} ÷ ${n(M1)} × 100 = ${s1}%. Year 3: ${n(B, 2)} ÷ ${n(M2)} × 100 = ${s2}%.`, '회사 매출 ÷ 시장 전체 × 100'],
        ['Analyse the position of Nova in this market. (7)', '이 시장에서 Nova의 위치를 분석하세요.', `The market grew by ${g}% in two years, which shows that demand for ${x} is rising. Nova’s sales ${up ? `increased by only ${n(ch)}%` : B === A ? 'did not change' : `fell by ${n(ch)}%`}, so it did not benefit fully from this growth. As a result, its market share fell from ${s1}% to ${s2}%. Most new customers chose rival brands. One likely reason is that Nova cut its marketing spending from £${n(A * .1, 2)} million to £${n(A * .06, 2)} million, so fewer new buyers knew the brand. If this continues, Nova may lose economies of scale and bargaining power with shops.`, '시장과 회사를 나란히 놓고 견주어요.'],
        ['Recommend one way in which Nova could regain market share. (6)', '점유율을 되찾을 방법 하나를 추천하세요.', `I recommend that Nova uses market research to find a segment that rivals do not serve well. The market is growing by about ${n(g / 2)}% a year, so there are many new customers whose loyalty is not yet fixed. Nova could then design and promote a product for this group instead of cutting its prices. Research takes time and costs money, but Nova has reduced its marketing budget, so it has room to spend more. A price cut would work faster, although rivals could copy it and all firms would earn less.`, '하나를 고르고, 다른 방법보다 나은 까닭까지 써요.']] };
    }],
    gd4: ['biz', ['b4', 'b27'], r => {
      const C = r.p([10000, 12000, 20000]), a = r.p([85, 90]), b = r.p([60, 65, 70]), O1 = C * a / 100, O2 = C * b / 100, W1 = r.p([40, 50]), W2 = W1 - 2, F = C * 6, p1 = O1 / W1, p2 = O2 / W2, x = r.p(['bicycle', 'chair', 'kettle']);
      return { q: `Production data for a ${x} factory`, ko: '공장의 두 해 생산 자료예요(연습용).', tb: [['', 'Year 1', 'Year 2'], ['Maximum output (units)', k(C), k(C)], ['Actual output (units)', k(O1), k(O2)], ['Number of workers', W1, W2], ['Fixed costs', m(F), m(F)]], qs: [
        ['Calculate the capacity utilisation for both years. (4)', '두 해의 가동률은?', `Year 1: ${k(O1)} ÷ ${k(C)} × 100 = ${a}%. Year 2: ${k(O2)} ÷ ${k(C)} × 100 = ${b}%.`, '실제 생산 ÷ 최대 생산 × 100'],
        ['Calculate labour productivity for both years. (4)', '두 해의 노동 생산성은?', `Year 1: ${k(O1)} ÷ ${W1} = ${n(p1)} units per worker. Year 2: ${k(O2)} ÷ ${W2} = ${n(p2)} units per worker.`, '단위(units per worker)를 꼭 써요.'],
        ['Analyse the effects of the change in capacity utilisation on the factory. (8)', '가동률 변화가 공장에 미치는 영향을 분석하세요.', `Capacity utilisation fell from ${a}% to ${b}%, so more machines and space are not being used. Fixed costs are still ${m(F)}, but they are now spread over fewer units. The fixed cost per unit therefore rose from £${(F / O1).toFixed(2)} to £${(F / O2).toFixed(2)}. If the price does not change, the profit on each unit is lower. Labour productivity also fell from ${n(p1)} to ${n(p2)} units per worker, which raises the labour cost per unit. Employees may worry about losing their jobs, so motivation could fall as well. On the other hand, the spare capacity gives the factory time for maintenance and training, and it could accept a large new order quickly.`, '가동률 → 단위당 고정비(숫자로) → 이익 → 사람 → 좋은 점까지.'],
        ['Suggest one way to increase capacity utilisation and explain how it works. (4)', '가동률을 높일 방법 하나를 제안하고 설명하세요.', 'The factory could make products for another company under contract. Output would rise without buying new machines, so the fixed cost per unit would fall. The managers must make sure that they can still meet a rise in their own orders.', '방법 → 어떻게 → 결과 → 조심할 점.']] };
    }],
    gd5: ['biz', ['b29', 'b7'], r => {
      const N = r.p([80, 120, 200, 160]), a = r.p([10, 15]), b = r.p([25, 30, 35]), l1 = N * a / 100, l2 = N * b / 100, c = r.p([1500, 2000, 3000]), x = r.p(['hotel', 'supermarket', 'call centre']), w = r.p([10.5, 11, 11.5]);
      return { q: `Staff data for a ${x}`, ko: '직원 자료예요. 그 지역 평균 시급이 두 해 사이에 올랐어요(연습용).', tb: [['', 'Year 1', 'Year 2'], ['Average number of employees', N, N], ['Employees who left', l1, l2], ['Cost of replacing one employee', m(c), m(c)], [`Hourly pay at the ${x}`, '£' + w.toFixed(2), '£' + w.toFixed(2)], ['Average hourly pay in the area', '£' + w.toFixed(2), '£' + (w + 1.2).toFixed(2)]], qs: [
        ['Calculate labour turnover for both years. (4)', '두 해의 이직률은?', `Year 1: ${l1} ÷ ${N} × 100 = ${a}%. Year 2: ${l2} ÷ ${N} × 100 = ${b}%.`, '떠난 사람 ÷ 평균 직원 수 × 100'],
        ['Calculate the increase in the total cost of replacing employees. (4)', '직원을 새로 뽑는 데 드는 총비용은 얼마나 늘었나요?', `Year 1: ${l1} × ${m(c)} = ${m(l1 * c)}. Year 2: ${l2} × ${m(c)} = ${m(l2 * c)}. The increase is ${m((l2 - l1) * c)}.`, '해마다 1점씩, 차이 2점이에요.'],
        ['Explain two likely effects of the change in labour turnover on the business. (6)', '이직률 변화가 회사에 줄 영향 두 가지를 설명하세요.', `First, costs increase. Replacing staff cost ${m((l2 - l1) * c)} more in Year 2, and this money cannot be spent on training or lower prices. Second, customer service may become worse. With ${b}% of staff leaving in one year, many employees are new and still learning the job. They work more slowly and make mistakes, so customers may go to a competitor.`, '영향마다 3점: 무엇 → 표의 숫자 → 결과.'],
        [`Recommend one way in which the ${x} could reduce labour turnover. (6)`, '이직률을 낮출 방법 하나를 추천하세요.', `I recommend raising pay closer to the local average. The ${x} still pays £${w.toFixed(2)} an hour, while the average in the area has risen to £${(w + 1.2).toFixed(2)}. Low pay is probably an important reason for leaving. Herzberg would call pay a hygiene factor: it may not motivate people on its own, but low pay causes dissatisfaction. Higher wages increase costs, although the business would save part of the ${m(l2 * c)} that it spends on replacing staff. If it cannot afford this, flexible hours or clear chances of promotion would be cheaper alternatives.`, '표에서 까닭을 찾고, 동기부여 이론을 하나 이어요.']] };
    }],
    gd6: ['econ', ['e3', 'e5'], r => {
      const P = r.p([5, 10, 20]), u = r.p([10, 20]), P2 = P * (100 + u) / 100, Q = r.p([1000, 2000, 5000]), a = r.p([2, 4, 5]), b = u + r.p([10, 15, 20]), A = Q * (100 - a) / 100, B = Q * (100 - b) / 100, t = x => k(x);
      return { q: 'The effect of a price rise on two goods', ko: '두 상품의 값이 똑같이 올랐을 때의 자료예요(연습용).', tb: [['', 'Good A', 'Good B'], ['Original price', m(P), m(P)], ['New price', '£' + P2.toFixed(2), '£' + P2.toFixed(2)], ['Original quantity', t(Q), t(Q)], ['New quantity', t(A), t(B)]], qs: [
        ['Calculate the price elasticity of demand for each good. (4)', '두 상품의 가격탄력성은?', `The price rises by ${u}%. Good A: −${a} ÷ ${u} = −${n(a / u, 2)}. Good B: −${b} ÷ ${u} = −${n(b / u, 2)}.`, '수량 변화율 ÷ 가격 변화율. 음수를 빠뜨리지 마세요.'],
        ['Calculate the change in total revenue for each good. (4)', '두 상품의 총수입은 얼마나 변했나요?', `Good A: ${m(P * Q)} to ${m(P2 * A)}, an increase of ${m(P2 * A - P * Q)}. Good B: ${m(P * Q)} to ${m(P2 * B)}, a decrease of ${m(P * Q - P2 * B)}.`, '총수입 = 가격 × 수량'],
        ['A government wants to raise tax revenue. Explain which good it should tax. (4)', '세금을 더 걷으려면 어느 상품에 매겨야 하는지 설명하세요.', `It should tax Good A. Demand is price inelastic, so a tax that raises the price by ${u}% reduces the quantity by only ${a}%. The tax is still paid on almost all of the original sales. For Good B the quantity falls by ${b}%, so the tax base becomes much smaller. However, if Good A is a necessity, the tax takes a larger share of the income of poor households.`, '탄력성 → 수량 → 세수, 그리고 한계 하나.']] };
    }],
    gd7: ['econ', ['e6', 'e7'], r => {
      const s = r.p([1, 2, 5]), F = r.p([10, 12, 15]) * s, i = r.p([[10, 6, 8, 14, 22], [12, 8, 9, 15, 24], [9, 7, 10, 16, 25]]).map(x => x * s), T = [F]; i.forEach(x => T.push(T[T.length - 1] + x)); const p = i[3], tr = p * 4, pf = tr - T[4], av = (T[4] - F) / 4;
      return { q: 'Daily costs of a firm in perfect competition', ko: `완전경쟁 회사의 하루 비용이에요. 시장 가격은 £${p}예요(연습용).`, tb: [['Output', '0', '1', '2', '3', '4', '5'], ['Total cost (£)', ...T]], qs: [
        ['Calculate the marginal cost of the third, fourth and fifth units. (3)', '셋째, 넷째, 다섯째 단위의 한계비용은?', `Third: ${T[3]} − ${T[2]} = £${i[2]}. Fourth: ${T[4]} − ${T[3]} = £${i[3]}. Fifth: ${T[5]} − ${T[4]} = £${i[4]}.`, '바로 앞의 총비용을 빼요.'],
        [`The market price is £${p}. Explain which output maximises profit, and calculate the profit or loss. (5)`, '이윤이 가장 큰 생산량을 설명하고, 이윤이나 손실을 구하세요.', `In perfect competition the price equals marginal revenue, so MR = £${p}. Profit is maximised where MC = MR, which is at 4 units. The fifth unit would cost £${i[4]} but bring in only £${p}. Total revenue is 4 × ${p} = £${tr} and total cost is £${T[4]}, so the firm makes ${pf > 0 ? `a profit of £${pf}` : pf < 0 ? `a loss of £${-pf}` : 'neither a supernormal profit nor a loss'}.`, 'MC = MR 2점, 까닭 1점, 계산 2점이에요.'],
        ['Explain whether the firm should continue to produce in the short run. (4)', '단기에 생산을 계속해야 하는지 설명하세요.', `Yes. At 4 units, total variable cost is ${T[4]} − ${F} = £${T[4] - F}, so average variable cost is £${av.toFixed(2)}. The price of £${p} is higher than this. Each unit therefore covers its variable cost and helps to pay the fixed cost of £${F}, which must be paid even if the firm closes.`, '단기에는 가격과 평균가변비용(AVC)을 견주어요.']] };
    }],
    gd8: ['econ', ['e11', 'e13'], r => {
      const a = r.p([2, 3]), b = r.p([6, 8, 9]), I1 = 100 + a, I2 = +(I1 * (100 + b) / 100).toFixed(1), rate = (I2 - I1) / I1 * 100, L = r.p([20, 30, 40]), u1 = r.p([4, 5]), u2 = u1 + r.p([2, 3]), w = b - r.p([2, 3, 4]);
      return { q: 'Economic data for a country', ko: '한 나라의 경제 자료예요(연습용).', tb: [['', 'Year 1', 'Year 2', 'Year 3'], ['Consumer price index', '100', I1, n(I2)], ['Labour force (million)', L, L, L], ['Unemployed (million)', n(L * u1 / 100, 2), n(L * u1 / 100, 2), n(L * u2 / 100, 2)], ['Average wage growth (%)', a, a, w]], qs: [
        ['Calculate the rate of inflation in Year 2 and in Year 3. (4)', '2년 차와 3년 차의 물가 상승률은?', `Year 2: (${I1} − 100) ÷ 100 × 100 = ${a}%. Year 3: (${n(I2)} − ${I1}) ÷ ${I1} × 100 = ${n(rate)}%.`, '3년 차는 100이 아니라 2년 차 지수로 나눠요.'],
        ['Calculate the unemployment rate in Year 3, and state what happened to real wages in that year. (3)', '3년 차의 실업률을 구하고, 실질 임금이 어떻게 됐는지 쓰세요.', `${n(L * u2 / 100, 2)} ÷ ${L} × 100 = ${u2}%. Real wages fell by about ${n(rate - w)}%, because prices rose by ${n(rate)}% but wages rose by only ${w}%.`, '실질 임금 ≈ 임금 상승률 − 물가 상승률'],
        ['Explain why this situation is difficult for the central bank. (5)', '이 상황이 중앙은행에 어려운 까닭을 설명하세요.', `Inflation rose to ${n(rate)}% while unemployment rose from ${u1}% to ${u2}%. This suggests cost-push inflation, for example from higher energy prices, which shifts SRAS to the left. If the central bank raises interest rates, consumption and investment fall. Aggregate demand and inflation would be lower, but more people would lose their jobs. If it cuts interest rates, output and employment may recover, but inflation could become even higher. It therefore faces a trade-off between its objectives.`, '자료 → 원인 → 올리면 → 내리면 → 상충 순서예요.']] };
    }],
    gd9: ['econ', ['e12'], r => {
      const G = r.p([200, 400, 500]), g = r.p([20, 25, 30]), pI = r.p([5, 10]), H1 = r.p([20, 25]), H2 = H1 * 1.04, N = G * (100 + g) / 100, Rl = N / (100 + pI) * 100, a = G * 1000 / H1, b = Rl * 1000 / H2;
      return { q: 'National income data for a country', ko: '한 나라의 국민소득 자료예요(연습용).', tb: [['', 'Year 1', 'Year 5'], ['Nominal GDP ($ billion)', G, n(N)], ['Price index', 100, 100 + pI], ['Population (million)', H1, n(H2)], ['Income share of the richest 10%', '28%', '36%'], ['Average weekly hours of work', 38, 44]], qs: [
        ['Calculate real GDP in Year 5 at Year 1 prices. (2)', '5년 차의 실질 GDP는? (1년 차 가격 기준)', `${n(N)} ÷ ${100 + pI} × 100 = $${n(Rl)} billion.`, '명목 GDP ÷ 물가 지수 × 100'],
        ['Calculate the percentage change in real GDP per head. (4)', '1인당 실질 GDP는 몇 % 변했나요?', `Year 1: $${G} billion ÷ ${H1} million = $${k(a)}. Year 5: $${n(Rl)} billion ÷ ${n(H2)} million = $${k(b)}. The change is ${pc(a, b)}%.`, '해마다 1점, 변화율 2점이에요. 중간에 반올림했다면 조금 달라도 돼요.'],
        ['Discuss whether living standards have improved for most people. (6)', '대부분의 사람에게 생활 수준이 나아졌는지 논하세요.', `Real GDP per head rose by about ${pc(a, b)}%, so on average people can buy more goods and services. However, the share of income going to the richest 10% increased from 28% to 36%. Much of the growth may therefore have gone to a small group. People also work six more hours each week, which leaves less time for family and health. GDP does not measure these losses. Overall, average income has improved, but it is not clear that most people live better. Data on median income, health and education would help to decide.`, '오른 것 → 분배 → 시간 → 판단 → 더 필요한 자료.']] };
    }]
  };
})();

;
// IEN_SAFE17_V1
/* 그림이 있는 도형 문제. 숫자가 바뀌면 그림도 실제 비율대로 다시 그린다.
   fig(설명, 도형들): 점은 [x, y](위가 +). 모두 같은 비율로 줄여 화면에 맞춘다
   p 다각형 | l 선분 | c 원 | k 호나 부채꼴 | v 꼭짓점 이름 | s 변의 이름 | a 각 | r 직각 | t 글자 | d 점 | g 모눈 | w 이어진 곡선 | b 안 보이지만 자리를 잡는 점 */
var geoFig = (alt, S, o = {}) => {
  const W = 320, pad = o.pad || 32, X = [], Y = [], see = p => { X.push(p[0]); Y.push(p[1]); };
  for (const s of S) { if (/^[pbw]$/.test(s[0])) s[1].forEach(see); if (s[0] === 'l' || s[0] === 'n') { see(s[1]); see(s[2]); } if (s[0] === 'c') { see([s[1][0] - s[2], s[1][1] - s[2]]); see([s[1][0] + s[2], s[1][1] + s[2]]); } if (s[0] === 'k') for (let i = 0; i <= 24; i++) { const t = s[3] + (s[4] - s[3]) * i / 24; see([s[1][0] + s[2] * Math.cos(t), s[1][1] + s[2] * Math.sin(t)]); } if (s[0] === 'g') { see([s[1], s[2]]); see([s[3], s[4]]); } }
  const x0 = Math.min(...X), x1 = Math.max(...X), y0 = Math.min(...Y), y1 = Math.max(...Y), k = Math.min((W - 2 * pad) / (x1 - x0), ((o.h || 230) - 2 * pad) / (y1 - y0)), H = Math.round((y1 - y0) * k + 2 * pad), ox = (W - (x1 - x0) * k) / 2;
  const f = n => n.toFixed(1), P = p => [ox + (p[0] - x0) * k, H - pad - (p[1] - y0) * k], J = p => P(p).map(f).join(','), E = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'), T = (x, y, t, c = '') => `<text x="${f(x)}" y="${f(y)}" text-anchor="middle" dy=".35em"${c ? ` class="${c}"` : ''}>${E(t)}</text>`, un = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; };
  let A = '', B = '', L = '';
  for (const s of S) {
    if (s[0] === 'p') A += `<polygon points="${s[1].map(J).join(' ')}" class="gs${s[2] || ''}"/>`;
    if (s[0] === 'w') A += `<path d="M${s[1].map(J).join('L')}" class="gs no${s[2] ? ' ds' : ''}"/>`;
    if (s[0] === 'l') A += `<line x1="${J(s[1]).replace(',', '" y1="')}" x2="${J(s[2]).replace(',', '" y2="')}" class="gl2${s[3] ? ' ds' : ''}"/>`;
    if (s[0] === 'n') { const a = P(s[1]), b = P(s[2]), u = un(a, b); A += `<path d="M${J(s[1])}L${J(s[2])}M${f(b[0] - 8 * u[0] - 4 * u[1])},${f(b[1] - 8 * u[1] + 4 * u[0])}L${J(s[2])}L${f(b[0] - 8 * u[0] + 4 * u[1])},${f(b[1] - 8 * u[1] - 4 * u[0])}" class="gl2${s[3] ? '' : ' th'}"/>`; }
    if (s[0] === 'c') A += `<circle cx="${J(s[1]).replace(',', '" cy="')}" r="${f(s[2] * k)}" class="gs${s[3] || ' no'}"/>`;
    if (s[0] === 'k') { const q = t => [s[1][0] + s[2] * Math.cos(t), s[1][1] + s[2] * Math.sin(t)], big = Math.abs(s[4] - s[3]) > Math.PI ? 1 : 0; A += `<path d="${s[5] === 'sector' ? `M${J(s[1])}L` : 'M'}${J(q(s[3]))}A${f(s[2] * k)},${f(s[2] * k)} 0 ${big} ${s[4] > s[3] ? 0 : 1} ${J(q(s[4]))}${s[5] ? 'Z' : ''}" class="gs${s[5] ? (s[6] || ' sh') : ' no'}"/>`; }
    if (s[0] === 'm') A += `<path d="${s[1].map(z => z[0] === 'A' ? `A${f(z[2] * k)},${f(z[2] * k)} 0 ${z[3]} ${z[4]} ${J(z[1])}` : z[0] + J(z[1])).join('')}Z" class="gs sh"/>`;
    if (s[0] === 'd') B += `<circle cx="${J(s[1]).replace(',', '" cy="')}" r="3" class="pt"/>`;
    if (s[0] === 'v') { const p = P(s[1]), c = P(s[3]), u = un(c, p); L += T(p[0] + u[0] * 15, p[1] + u[1] * 14, s[2], 'gv'); }
    if (s[0] === 's') { const a = P(s[1]), b = P(s[2]), c = P(s[4]), u = un(a, b), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; let n = [-u[1], u[0]]; if ((c[0] - m[0]) * n[0] + (c[1] - m[1]) * n[1] > 0) n = [-n[0], -n[1]]; const w = 11 + Math.abs(n[0]) * String(s[3]).length * 3.4; L += T(m[0] + n[0] * w, m[1] + n[1] * w, s[3]); }
    if (s[0] === 'a') { const v = P(s[1]), u = un(v, P(s[2])), w = un(v, P(s[3])), R = s[5] || 22, sw = u[0] * w[1] - u[1] * w[0] > 0 ? 1 : 0, b = un([0, 0], [u[0] + w[0], u[1] + w[1]]), d = R + 9 + String(s[4]).length * 2.6; B += `<path d="M${f(v[0] + u[0] * R)},${f(v[1] + u[1] * R)}A${R},${R} 0 0 ${sw} ${f(v[0] + w[0] * R)},${f(v[1] + w[1] * R)}" class="ga"/>`; if (s[4]) L += T(v[0] + b[0] * d, v[1] + b[1] * d, s[4]); }
    if (s[0] === 'r') { const v = P(s[1]), u = un(v, P(s[2])), w = un(v, P(s[3])), z = 11; B += `<path d="M${f(v[0] + u[0] * z)},${f(v[1] + u[1] * z)}L${f(v[0] + (u[0] + w[0]) * z)},${f(v[1] + (u[1] + w[1]) * z)}L${f(v[0] + w[0] * z)},${f(v[1] + w[1] * z)}" class="ga"/>`; }
    if (s[0] === 't') { const p = P(s[1]); L += T(p[0] + (s[3] || 0), p[1] + (s[4] || 0), s[2], s[5]); }
    if (s[0] === 'g') for (let i = Math.ceil(s[1]); i <= s[3]; i++) { A += `<line x1="${J([i, s[2]]).replace(',', '" y1="')}" x2="${J([i, s[4]]).replace(',', '" y2="')}" class="gg${i ? '' : ' ax'}"/>`; if (i === Math.floor(s[3])) for (let j = Math.ceil(s[2]); j <= s[4]; j++) A += `<line x1="${J([s[1], j]).replace(',', '" y1="')}" x2="${J([s[3], j]).replace(',', '" y2="')}" class="gg${j ? '' : ' ax'}"/>`; }
  }
  return `<svg class="graph geo" viewBox="0 0 ${W} ${H}" role="img" aria-label="${E(alt).replace(/"/g, '&quot;')}">${A}${B}${L}</svg>`;
};
{
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pick = a => a[R(0, a.length - 1)], D = Math.PI / 180, n = (x, d = 2) => String(+(+x).toFixed(d)).replace('-', '−'), F = (a, b) => `<span class="fr"><i>${a}</i><i>${b}</i></span>`, sg = x => (x < 0 ? ' − ' : ' + ') + Math.abs(x);
const mid = (...p) => [p.reduce((t, x) => t + x[0], 0) / p.length, p.reduce((t, x) => t + x[1], 0) / p.length], pol = (o, r, t) => [o[0] + r * Math.cos(t), o[1] + r * Math.sin(t)];
const Q = (q, f, ko, a, how, tol) => ({ q: q + f, ko, a, how: hvJ(how), ...(tol ? { tol } : {}) }), Y = (q, f, ko, ...p) => ({ q: q + f, ko, parts: p.map(([q, ko, a, how, tol]) => ({ q, ko: hvJ(ko), a, how: hvJ(how), ...(tol ? { tol } : {}) })) });
const ck = (x, y) => `(${n(x)}, ${n(y)})`;
// 여러 문제에서 같이 쓰는 그림
const triSAS = (b, a, C, lab) => { const c = [0, 0], A = [b, 0], B = pol(c, a, C * D), g = mid(c, A, B); return geoFig(`삼각형 ABC. ${lab.join(', ')}`, [['p', [c, A, B]], ['v', c, 'C', g], ['v', A, 'A', g], ['v', B, 'B', g], ['s', c, A, lab[0], g], ['s', c, B, lab[1], g], ['s', A, B, lab[2], g], ['a', c, A, B, lab[3] || '']]); };
const quadFig = (p, q, w, t) => { const A = [0, 0], B = [p, 0], C = [p, q], Z = pol(A, w, Math.atan2(q, p) + t * D), g = mid(A, B, C, Z); return geoFig(`사각형 ABCD. AB ${p} m, BC ${q} m, AD ${w} m, 각 B는 직각, 각 CAD ${t}도`, [['p', [A, B, C, Z]], ['l', A, C, 1], ['r', B, A, C], ['v', A, 'A', g], ['v', B, 'B', g], ['v', C, 'C', g], ['v', Z, 'D', g], ['s', A, B, p + ' m', g], ['s', B, C, q + ' m', g], ['s', A, Z, w + ' m', g], ['a', A, C, Z, t + '°', 30]]); };
const bearFig = (a, b, x, y) => { const pt = (o, d, t) => [o[0] + d * Math.sin(t * D), o[1] + d * Math.cos(t * D)], A = [0, 0], B = pt(A, x, a), C = pt(B, y, b), N = Math.max(x, y) * .55, g = mid(A, B, C); return geoFig(`A에서 방위각 ${a}도로 ${x} km 가면 B, B에서 방위각 ${b}도로 ${y} km 가면 C`, [['l', A, B], ['l', B, C], ['n', A, [0, N]], ['n', B, [B[0], B[1] + N]], ['t', [0, N], 'N', 0, -9], ['t', [B[0], B[1] + N], 'N', 0, -9], ['a', A, [0, N], B, String(a).padStart(3, '0') + '°', 32], ['a', B, [B[0], B[1] + N], C, String(b).padStart(3, '0') + '°', 20], ['t', A, 'A', -13, 6, 'gv'], ['t', B, 'B', -13, -4, 'gv'], ['t', C, 'C', 13, 6, 'gv'], ['s', A, B, x + ' km', [B[0], 0]].slice(0, 4).concat([[0, N]]), ['s', B, C, y + ' km', g]]); };
const tanFig = (r, th, lab) => { const O = [0, 0], T = [r / Math.cos(th), 0], A = pol(O, r, th), B = pol(O, r, -th); return geoFig(`중심 O, 반지름 ${r} cm인 원과 바깥 점 T에서 그은 두 접선 TA, TB`, [['b', [T]], ['c', O, r], ['m', [['M', A], ['L', T], ['L', B], ['A', A, r, 0, 0]]], ['l', O, A], ['l', O, B], ['r', A, O, T], ['r', B, O, T], ['a', O, B, A, lab, 20], ['t', O, 'O', -13, 0, 'gv'], ['t', T, 'T', 14, 0, 'gv'], ['v', A, 'A', O], ['v', B, 'B', O], ['s', O, A, r + ' cm', T]]); };
const netFig = s => { const c = s / 5, a = [[0, 0], [s, 0], [s, s], [0, s]]; return geoFig(`한 변이 ${s} cm인 정사각형 판의 네 귀퉁이에서 한 변이 x인 정사각형을 잘라 낸 그림`, [['p', a], ...[[0, 0], [s - c, 0], [s - c, s - c], [0, s - c]].map(([x, y]) => ['p', [[x, y], [x + c, y], [x + c, y + c], [x, y + c]], ' sh']), ['p', [[c, c], [s - c, c], [s - c, s - c], [c, s - c]], ' no ds'], ['s', a[0], a[1], s + ' cm', [s / 2, s / 2]], ['s', [0, 0], [0, c], 'x', [s, 0]], ['s', [0, s - c], [0, s], 'x', [s, s]]], { h: 220 }); };
const vecFig = (a, b) => { const O = [0, 0], C = [a[0] + b[0], a[1] + b[1]], g = mid(O, a, b, C); return geoFig(`평행사변형 OACB. A${ck(...a)}, B${ck(...b)}`, [['p', [O, a, C, b]], ['l', a, b, 1], ['n', O, a, 1], ['n', O, b, 1], ['v', O, 'O', g], ['v', a, 'A' + ck(...a), g], ['v', b, 'B' + ck(...b), g], ['v', C, 'C', g]], { pad: 40 }); };
const tetFig = (a, b, c) => { const O = [0, 0], A = [-1.5, -1.1], B = [2.3, 0], C = [0, 2], G = mid(A, B, C); return geoFig(`축 위의 점 A, B, C와 원점이 만드는 사면체`, [['n', O, [-2.2, -1.62]], ['n', O, [3, 0]], ['n', O, [0, 2.6]], ['p', [A, B, C], ' sh'], ['l', O, A, 1], ['l', O, B, 1], ['l', O, C, 1], ['t', A, `A(${a}, 0, 0)`, 4, 16], ['t', B, `B(0, ${b}, 0)`, 8, 16], ['t', C, `C(0, 0, ${c})`, 48, -2], ['t', O, 'O', -10, -8, 'gv'], ['t', [-2.2, -1.62], 'x', -9, 0], ['t', [3, 0], 'y', 9, 0], ['t', [0, 2.6], 'z', 0, -9]], { pad: 38 }); };
const triples = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15]];
Object.assign(GEN, {
  /* 기초: 도형 */
  zAng() { const a = R(48, 78), t = R(0, 1), A = t ? 180 - a : a, L = [[0, 0], [6, 0]], U = [[0, 2.4], [6, 2.4]], s = Math.tan(a * D), p = [2.2, 0], q = [2.2 + 2.4 / s, 2.4], e = [q[0] + .9 / s, 3.3], b = [p[0] - .9 / s, -.9];
    return Q('The two horizontal lines are parallel. Find angle x in degrees.', geoFig(`평행한 두 직선과 한 직선. 한 각은 ${a}도`, [['n', ...L], ['n', ...U], ['l', b, e], ['a', p, L[1], q, a + '°', 20], t ? ['a', q, U[0], e, 'x', 16] : ['a', q, U[0], p, 'x', 18]]), '가로 두 직선은 평행이에요. x는 몇 도일까요?', A, t ? `위의 교점에서 오른쪽 위의 각이 동위각이라 ${a}°. 직선은 180°라서 180 − ${a} = ${A}.` : `Z 모양의 엇각은 같아요. x = ${a}.`); },
  zIso() { const b = R(35, 74), A = [0, 0], B = [6, 0], C = [3, 3 * Math.tan(b * D)], g = mid(A, B, C); return Q('AC = BC. Find angle x in degrees.', geoFig(`이등변삼각형. 밑각 하나가 ${b}도`, [['p', [A, B, C]], ['v', A, 'A', g], ['v', B, 'B', g], ['v', C, 'C', g], ['a', A, B, C, b + '°'], ['a', C, A, B, 'x', 18]]), '두 변의 길이가 같은 삼각형이에요.', 180 - 2 * b, `밑각이 같아서 180 − 2 × ${b} = ${180 - 2 * b}.`); },
  zPyt() { const [a, b, c] = pick(triples), h = R(0, 1), A = [0, 0], B = [b, 0], C = [0, a], g = mid(A, B, C); return Q('Find the length x in cm.', geoFig(`직각삼각형. 변 ${h ? `${a}, ${b}, x` : `x, ${b}, ${c}`}`, [['p', [A, B, C]], ['r', A, B, C], ['s', A, B, b + ' cm', g], ['s', A, C, h ? a + ' cm' : 'x', g], ['s', B, C, h ? 'x' : c + ' cm', g]], { pad: 46 }), '직각삼각형의 빈 변을 구하세요.', h ? c : a, h ? `x² = ${a}² + ${b}² = ${c * c}` : `x² = ${c}² − ${b}² = ${a * a}. 빗변이 주어지면 빼요.`); },
  zSim() { const a = R(3, 6), k = pick([1.5, 2, 2.5]), b = R(4, 8), A = [0, 0], B = [b * k, 0], C = [b * k * .35, a * k], d = [C[0] / k, C[1] / k], e = [B[0] / k, 0], g = mid(A, B, C); return Q('DE is parallel to BC. AD = ' + a + ' cm, AB = ' + n(a * k) + ' cm and DE = ' + b + ' cm. Find BC in cm.', geoFig('삼각형 ABC 안에 BC와 평행한 DE', [['p', [A, B, C]], ['l', d, e], ['v', A, 'A', g], ['v', C, 'B', g], ['v', B, 'C', g], ['v', d, 'D', B], ['t', e, 'E', 0, 13, 'gv'], ['s', d, e, b + ' cm', A]]), '닮은 삼각형이에요.', b * k, `${n(a * k)} ÷ ${a} = ${k}배라서 ${b} × ${k} = ${n(b * k)}.`); },
  zSemi() { const w = 2 * R(3, 8), h = R(4, 12), a = w * h + Math.PI * w * w / 8; return Q('The shape is a rectangle with a semicircle on top. Find its area in cm², to 1 decimal place.', geoFig(`가로 ${w} cm, 세로 ${h} cm인 직사각형 위에 반원`, [['p', [[0, 0], [w, 0], [w, h], [0, h]]], ['k', [w / 2, h], w / 2, 0, Math.PI, 'seg', ' '], ['l', [0, h], [w, h], 1], ['s', [0, 0], [w, 0], w + ' cm', [0, h]], ['s', [w, 0], [w, h], h + ' cm', [0, h]]]), '직사각형과 반원을 더하세요.', a, `${w} × ${h} = ${w * h}. 반원은 ½ × π × ${w / 2}² = ${n(Math.PI * w * w / 8)}. 더하면 ${n(a, 1)}. 반지름은 ${w}의 절반이에요.`, .06); },
  /* 삼각비 */
  zCos() { const b = R(6, 14), a = R(5, 13), C = R(38, 125), c = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(C * D)); return Q('Find the length of AB. (1 decimal place)', triSAS(b, a, C, [b + ' cm', a + ' cm', '?', C + '°']), '두 변과 끼인각을 알 때 마주 보는 변을 구해요.', c, `AB² = ${a}² + ${b}² − 2 × ${a} × ${b} × cos ${C}° = ${n(c * c)}, AB ≈ ${n(c, 1)}.`, .06); },
  zCosA() { const [a, b, c] = pick([[5, 7, 9], [6, 7, 10], [4, 6, 8], [7, 8, 12], [6, 9, 13], [5, 8, 11], [8, 9, 13], [7, 10, 14]]), C = Math.acos((a * a + b * b - c * c) / (2 * a * b)) / D; return Q('Find the largest angle of the triangle. (1 decimal place)', triSAS(b, a, C, [b + ' cm', a + ' cm', c + ' cm', '']), '가장 큰 각은 가장 긴 변의 맞은편이에요.', C, `cos C = ${F(`${a}² + ${b}² − ${c}²`, `2 × ${a} × ${b}`)} = ${n((a * a + b * b - c * c) / (2 * a * b), 4)}, C ≈ ${n(C, 1)}°.`, .06); },
  zSin() { const A = R(35, 75), B = R(40, 75), a = R(6, 15), C = 180 - A - B, b = a * Math.sin(B * D) / Math.sin(A * D), c = a * Math.sin(C * D) / Math.sin(A * D), p = [0, 0], q = [c, 0], z = pol(p, b, A * D), g = mid(p, q, z); return Q('Find the length of AC. (1 decimal place)', geoFig(`삼각형 ABC. 각 A ${A}도, 각 B ${B}도, BC ${a} cm`, [['p', [p, q, z]], ['v', p, 'A', g], ['v', q, 'B', g], ['v', z, 'C', g], ['a', p, q, z, A + '°'], ['a', q, z, p, B + '°'], ['s', q, z, a + ' cm', g], ['s', p, z, '?', g]]), '변과 마주 보는 각을 짝지으세요.', b, `${F('AC', `sin ${B}°`)} = ${F(a, `sin ${A}°`)}, AC ≈ ${n(b, 1)}.`, .06); },
  zArA() { const b = R(7, 14), a = R(6, 13), C = R(32, 74), S = +(a * b * Math.sin(C * D) / 2).toFixed(1), X = Math.asin(2 * S / a / b) / D; return Q(`The area of the triangle is ${S} cm². Angle C is acute. Find angle C to the nearest degree.`, triSAS(b, a, C, [b + ' cm', a + ' cm', '', '?']), '넓이를 알 때 끼인각을 거꾸로 구해요. C는 예각이에요.', X, `½ × ${a} × ${b} × sin C = ${S}, sin C = ${n(2 * S / a / b, 4)}, C ≈ ${n(X, 0)}°.`, .7); },
  zBear() { const a = R(4, 7) * 10, b = a + R(6, 10) * 10, x = R(6, 14), y = R(6, 14), G = 180 - (b - a), c = Math.sqrt(x * x + y * y - 2 * x * y * Math.cos(G * D)), t = Math.atan2(x * Math.sin(a * D) + y * Math.sin(b * D), x * Math.cos(a * D) + y * Math.cos(b * D)) / D, B3 = z => String(z).padStart(3, '0');
    return Y(`A ship sails ${x} km from A to B on a bearing of ${B3(a)}°. It then sails ${y} km to C on a bearing of ${B3(b)}°.`, bearFig(a, b, x, y), '방위각은 북쪽에서 시계 방향으로 재요.', ['Find angle ABC in degrees.', '각 ABC는?', G, `B에서 A 쪽 방위각은 ${a} + 180 = ${a + 180}°. ${a + 180} − ${b} = ${G}.`], ['Find the distance AC. (1 decimal place)', 'AC의 거리는?', c, `AC² = ${x}² + ${y}² − 2 × ${x} × ${y} × cos ${G}° = ${n(c * c)}. AC ≈ ${n(c, 1)}.`, .06], ['Find the bearing of C from A, to the nearest degree.', 'A에서 본 C의 방위각은?', t, `각 BAC ≈ ${n(t - a, 1)}°(사인법칙). ${a}를 더하면 ${n(t, 0)}°.`, 1.01]); },
  zQuad() { const [p, q, c] = pick([[8, 6, 10], [12, 5, 13], [12, 9, 15], [6, 8, 10], [9, 12, 15]]), w = R(7, 13), t = R(35, 60), S = p * q / 2, S2 = c * w * Math.sin(t * D) / 2, e = Math.sqrt(c * c + w * w - 2 * c * w * Math.cos(t * D)); return Y('ABCD is a field.', quadFig(p, q, w, t), '대각선으로 나눈 두 삼각형이에요.', ['Find AC in metres.', 'AC는?', c, `√(${p}² + ${q}²) = ${c}`], ['Find CD. (1 decimal place)', 'CD는?', e, `CD² = ${c}² + ${w}² − 2 × ${c} × ${w} × cos ${t}°. CD ≈ ${n(e, 1)}.`, .06], ['Find the area of the field in m². (1 decimal place)', '전체 넓이는?', S + S2, `½ × ${p} × ${q} = ${S}, ½ × ${c} × ${w} × sin ${t}° = ${n(S2)}. 더하면 ${n(S + S2, 1)}.`, .06]); },
  zTow() { const a = R(25, 36), b = a + R(15, 26), d = R(10, 30), s = d * Math.sin(a * D) / Math.sin((b - a) * D), h = s * Math.sin(b * D), P = [0, 0], q = [d, 0], f = [d + h / Math.tan(b * D), 0], T = [f[0], h]; return Y(`P and Q are on level ground, ${d} m apart. T is the top of a tower.`, geoFig(`탑의 꼭대기 T를 P에서 ${a}도, Q에서 ${b}도로 올려다본 그림`, [['l', P, f], ['l', P, T], ['l', q, T], ['l', f, T], ['r', f, q, T], ['a', P, f, T, a + '°', 30], ['a', q, f, T, b + '°', 20], ['t', P, 'P', -12, 2, 'gv'], ['t', q, 'Q', 0, 14, 'gv'], ['t', T, 'T', 0, -12, 'gv'], ['t', f, 'F', 13, 4, 'gv'], ['t', [d / 2, 0], d + ' m', 0, 13]]), '올려본각 두 개로 탑의 높이를 구해요.', ['Find angle PTQ in degrees.', '각 PTQ는?', b - a, `삼각형의 바깥각이라 ${b} − ${a} = ${b - a}.`], ['Find QT. (1 decimal place)', 'QT는?', s, `${F('QT', `sin ${a}°`)} = ${F(d, `sin ${b - a}°`)}, QT ≈ ${n(s, 1)}.`, .06], ['Find the height of the tower. (1 decimal place)', '탑의 높이는?', h, `QT × sin ${b}° ≈ ${n(h, 1)}. 반올림하지 않은 QT를 쓰세요.`, .11]); },
  /* 도형의 방정식 */
  zChd() { const [p, q, r] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [9, 12, 15]]), O = [0, 0], M = [0, -p], A = [-q, -p], B = [q, -p]; return Q(`A circle has centre O and radius ${r} cm. The chord AB is ${p} cm from O. Find the length of AB in cm.`, geoFig(`중심 O인 원과 현 AB. 중심에서 현까지 ${p} cm`, [['c', O, r], ['l', A, B], ['l', O, M, 1], ['l', O, B], ['r', M, O, B], ['v', A, 'A', O], ['v', B, 'B', O], ['t', O, 'O', 0, -11, 'gv'], ['s', O, M, p + ' cm', [q, 0]], ['s', O, B, r + ' cm', M]]), '중심에서 현에 내린 수선은 현을 반으로 나눠요.', 2 * q, `√(${r}² − ${p}²) = ${q}가 절반이라 AB = ${2 * q}.`); },
  zTanL() { const r = R(2, 5), u = R(5, 9), v = R(2, 7), a = R(-3, 3), b = R(-3, 3), d2 = u * u + v * v, t = Math.sqrt(d2 - r * r), C = [a, b], P = [a + u, b + v], th = Math.atan2(v, u), f = Math.acos(r / Math.sqrt(d2)), T = pol(C, r, th + f), S = pol(C, r, th - f); return Y(`A circle has centre C${ck(a, b)} and radius ${r}. PT and PS are tangents from P${ck(...P)}.`, geoFig('원과 바깥 점 P에서 그은 두 접선', [['c', C, r], ['p', [P, T, C, S]], ['l', C, P, 1], ['r', T, C, P], ['r', S, C, P], ['t', C, 'C', -11, 6, 'gv'], ['v', P, 'P', C], ['v', T, 'T', C], ['v', S, 'S', C]]), '접선은 접점에서 반지름과 수직이에요.', ['Find CP. (2 decimal places)', 'CP의 길이는?', Math.sqrt(d2), `√(${u}² + ${v}²) = √${d2}`], ['Find PT. (2 decimal places)', '접선의 길이는?', t, `직각삼각형이라 √(${d2} − ${r * r}) = √${d2 - r * r}`], ['Find the area of PTCS. (2 decimal places)', '사각형 PTCS의 넓이는?', r * t, `직각삼각형 두 개. 2 × ½ × ${r} × ${n(t)} ≈ ${n(r * t)}`, .03]); },
  zTri() { let A, B, C, S; do { A = [R(0, 3), R(0, 3)]; B = [R(5, 8), R(1, 6)]; C = [R(1, 6), R(5, 8)]; S = Math.abs((B[0] - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (B[1] - A[1])) / 2; } while (S < 8 || A[1] === B[1]); const g = mid(A, B, C), x = B[0] - A[0], y = B[1] - A[1]; return Y(`The triangle has vertices A${ck(...A)}, B${ck(...B)} and C${ck(...C)}.`, geoFig(`모눈 위의 삼각형 A${ck(...A)}, B${ck(...B)}, C${ck(...C)}`, [['g', -.4, -.4, 9, 9], ['p', [A, B, C]], ['v', A, 'A', g], ['v', B, 'B', g], ['v', C, 'C', g]], { h: 270, pad: 14 }), '좌표로 길이, 기울기, 넓이를 구해요.', ['Find the length of AB. (2 decimal places)', 'AB의 길이는?', Math.hypot(x, y), `√(${x}² + (${n(y)})²) = √${x * x + y * y} ≈ ${Math.hypot(x,y).toFixed(2)}`], ['Find the gradient of a line perpendicular to AB. (fraction or decimal)', 'AB와 수직인 직선의 기울기는?', -x / y, `AB의 기울기는 ${F(n(y), x)}. 뒤집고 부호를 바꿔요.`], ['Find the area of the triangle.', '넓이는?', S, '둘러싼 직사각형에서 바깥 삼각형 세 개를 빼요.']); },
  zDia() { let A, B; do { A = [R(-4, 3), R(-4, 3)]; B = [A[0] + 2 * R(1, 4), A[1] + 2 * R(-3, 3)]; } while (A[1] === B[1]); const C = mid(A, B), k = (B[0] - A[0]) ** 2 / 4 + (B[1] - A[1]) ** 2 / 4; return Y(`AB is a diameter of the circle, with A${ck(...A)} and B${ck(...B)}. The equation of the circle is (x − p)² + (y − q)² = k.`, geoFig('지름 AB가 그려진 원', [['c', C, Math.sqrt(k)], ['l', A, B], ['d', C], ['v', A, 'A', C], ['v', B, 'B', C]], { h: 200 }), '지름의 가운데가 중심이에요.', ['Find p.', 'p는?', C[0], `(${n(A[0])} + (${n(B[0])})) ÷ 2 = ${n(C[0])}`], ['Find q.', 'q는?', C[1], `(${n(A[1])} + (${n(B[1])})) ÷ 2 = ${n(C[1])}`], ['Find k.', 'k는? 반지름의 제곱이에요.', k, `중심에서 A까지: ${n(C[0] - A[0])}² + ${n(Math.abs(C[1] - A[1]))}² = ${k}`]); },
  /* 최적화 */
  zBox() { const s = 6 * R(2, 6), x = s / 6; return Y(`Squares of side x cm are cut from the corners of ${/^(8|11$|18$)/.test(s) ? 'an' : 'a'} ${s} cm square sheet. The sides are folded up to make an open box.`, netFig(s), '귀퉁이를 잘라 상자를 접어요.', ['Find the volume when x = 1.', 'x = 1이면 부피는?', (s - 2) ** 2, `V = x(${s} − 2x)². 1 × ${s - 2}²`], ['Find the value of x that gives the maximum volume.', '부피가 가장 큰 x는?', x, `${F('dV', 'dx')} = (${s} − 2x)(${s} − 6x) = 0. x = ${s / 2}이면 상자가 안 되니까 x = ${x}.`], ['Find the maximum volume in cm³.', '최대 부피는?', x * (s - 2 * x) ** 2, `${x} × ${s - 2 * x}²`]); },
  zInT() { const b = 2 * R(4, 10), h = 2 * R(3, 8), w = b * .4, A = [0, 0], B = [b, 0], C = [0, h]; return Y(`A rectangle of width x cm is drawn inside a right-angled triangle with base ${b} cm and height ${h} cm.`, geoFig(`밑변 ${b} cm, 높이 ${h} cm인 직각삼각형 안의 직사각형`, [['p', [A, B, C]], ['p', [A, [w, 0], [w, h * .6], [0, h * .6]], ' sh'], ['s', A, C, h + ' cm', B], ['t', [w / 2, 0], 'x', 0, 12], ['n', [b / 2, -h * .2], [b, -h * .2]], ['n', [b / 2, -h * .2], [0, -h * .2]], ['t', [b / 2, -h * .2], `${b} cm`, 0, 13]], { pad: 46, h: 270 }), '작은 삼각형이 큰 삼각형과 닮았어요.', ['Find the height of the rectangle when x = ' + b / 2 + '.', `x = ${b / 2}일 때 세로는?`, h / 2, `세로 = ${h} − ${F(h, b)}x`], ['Find the value of x that gives the maximum area.', '넓이가 가장 큰 x는?', b / 2, `A = ${h}x − ${F(h, b)}x². ${F('dA', 'dx')} = ${h} − ${F(2 * h, b)}x = 0`], ['Find the maximum area in cm².', '최대 넓이는?', b * h / 4, `${b / 2} × ${h / 2}`]); },
  /* 호도법 */
  zSeg() { const r = R(5, 14), t = pick([.8, .9, 1, 1.2, 1.4, 1.6, 1.8, 2]), O = [0, 0], A = pol(O, r, Math.PI / 2 - t / 2), B = pol(O, r, Math.PI / 2 + t / 2), s = r * r * t / 2, u = r * r * Math.sin(t) / 2; return Y(`OAB is a sector of a circle with radius ${r} cm. Angle AOB = ${t} radians.`, geoFig(`반지름 ${r} cm, 중심각 ${t} 라디안인 부채꼴. 활꼴이 칠해져 있음`, [['k', O, r, Math.PI / 2 - t / 2, Math.PI / 2 + t / 2, 'seg'], ['l', O, A], ['l', O, B], ['a', O, A, B, t, 24], ['t', O, 'O', 0, 13, 'gv'], ['v', A, 'A', O], ['v', B, 'B', O], ['s', O, B, r + ' cm', A]]), '부채꼴에서 삼각형을 빼면 활꼴이에요.', ['Find the area of the sector OAB. (2 decimal places)', '부채꼴의 넓이는?', s, `½ × ${r}² × ${t}`], ['Find the area of triangle OAB. (2 decimal places)', '삼각형의 넓이는?', u, `½ × ${r}² × sin ${t}. 계산기는 RAD로.`], ['Find the area of the shaded segment. (2 decimal places)', '칠한 부분의 넓이는?', s - u, `${n(s)} − ${n(u)}`, .03]); },
  zRing() { const r = R(3, 8), q = r + R(2, 6), t = pick([.6, .8, 1, 1.2, 1.5]), O = [0, 0], a = Math.PI / 2 - t / 2, b = Math.PI / 2 + t / 2; return Y(`OAB and OCD are sectors with the same centre O. OA = ${r} cm, OC = ${q} cm and the angle is ${t} radians.`, geoFig('중심이 같은 두 부채꼴 사이가 칠해진 그림', [['b', [[0, q], pol(O, q, a), pol(O, q, b)]], ['m', [['M', pol(O, r, a)], ['L', pol(O, q, a)], ['A', pol(O, q, b), q, 0, 0], ['L', pol(O, r, b)], ['A', pol(O, r, a), r, 0, 1]]], ['l', O, pol(O, r, a)], ['l', O, pol(O, r, b)], ['a', O, pol(O, r, a), pol(O, r, b), t, 18], ['t', O, 'O', 0, 13, 'gv'], ['t', pol(O, r, a), 'A', 13, 5, 'gv'], ['t', pol(O, r, b), 'B', -13, 5, 'gv'], ['v', pol(O, q, a), 'C', O], ['v', pol(O, q, b), 'D', O]]), '큰 부채꼴에서 작은 부채꼴을 빼요.', ['Find the perimeter of the shaded region.', '칠한 부분의 둘레는?', (r + q) * t + 2 * (q - r), `호 ${n(r * t)} + ${n(q * t)}, 곧은 선 ${q - r} 두 개`], ['Find the area of the shaded region.', '칠한 부분의 넓이는?', (q * q - r * r) * t / 2, `½ × (${q}² − ${r}²) × ${t}`]); },
  zTanS() { const r = R(4, 10), t = pick([.7, .8, .9, 1, 1.1]), a = r * Math.tan(t); return Y(`TA and TB are tangents to a circle with centre O and radius ${r} cm. Angle AOB = ${n(2 * t)} radians.`, tanFig(r, t, n(2 * t)), '접선은 반지름과 수직이에요.', ['Find TA. (2 decimal places)', 'TA는?', a, `각 AOT = ${t}. TA = ${r} × tan ${t}`], ['Find the area of OATB. (2 decimal places)', '사각형 OATB의 넓이는?', r * a, `2 × ½ × ${r} × ${n(a)}`, .03], ['Find the shaded area. (2 decimal places)', '칠한 넓이는?', r * a - r * r * t, `부채꼴 ½ × ${r}² × ${n(2 * t)} = ${n(r * r * t)}를 빼요.`, .03]); },
  /* 벡터 */
  zVec() { let a, b, w; do { a = [R(3, 8), R(-2, 2)]; b = [R(-2, 3), R(3, 7)]; w = a[0] * b[1] - a[1] * b[0]; } while (w < 12); const d = a[0] * b[0] + a[1] * b[1], A = Math.hypot(...a), B = Math.hypot(...b); return Y('OACB is a parallelogram.', vecFig(a, b), '평행사변형을 벡터로 재요.', ['Find the length of the diagonal OC. (2 decimal places)', '대각선 OC의 길이는?', Math.hypot(a[0] + b[0], a[1] + b[1]), `OC = OA + OB = ${ck(a[0] + b[0], a[1] + b[1])}`], ['Find angle AOB in degrees. (1 decimal place)', '각 AOB는?', Math.acos(d / A / B) / D, `cos θ = ${F(n(d), `√${n(A * A)} × √${n(B * B)}`)}`, .06], ['Find the area of OACB.', '평행사변형의 넓이는?', w, `|OA||OB| sin θ. 좌표로는 ${a[0]} × ${b[1]} − (${n(a[1])}) × (${n(b[0])}) = ${w}`, .06]); },
  zTet() { const [a, b, c] = [R(1, 6), R(1, 6), R(1, 6)], N = [b * c, a * c, a * b], L = Math.hypot(...N); return Y('The plane through A, B and C cuts the axes as shown.', tetFig(a, b, c), '축 위의 세 점과 원점이 만드는 사면체예요.', ['Find |AB × AC|. (2 decimal places)', 'AB × AC의 크기는?', L, `AB × AC = (${N.join(', ')})`], ['Find the area of triangle ABC. (2 decimal places)', '삼각형 ABC의 넓이는?', L / 2, `${n(L)} ÷ 2`], ['Find the volume of the tetrahedron OABC. (2 decimal places)', '사면체 OABC의 부피는?', a * b * c / 6, `${F(1, 6)} × ${a} × ${b} × ${c}`]); },
  zPln() { const [a, b, c] = [R(1, 6), R(1, 6), R(1, 6)], L = Math.hypot(b * c, a * c, a * b); return Q('Find the perpendicular distance from O to the plane ABC. (2 decimal places)', tetFig(a, b, c), '원점에서 평면까지의 거리예요.', a * b * c / L, `평면은 ${b * c}x + ${a * c}y + ${a * b}z = ${a * b * c}. 거리는 ${a * b * c} ÷ √${n(L * L)}.`); }
});
// 어느 단원에 넣을지. 여러 단계 문제는 hard에도 넣는다
var GEO = { f11: 'zAng zIso zPyt zSim zSemi', m9: 'zCos zCosA zSin zArA zBear zQuad zTow', m13: 'zChd zTanL zTri zDia', m11: 'zBox zInT', t3: 'zSeg zRing zTanS', t11: 'zVec', x15: 'zTet', x20: 'zPln' };
for (const id in GEO) { const u = UNITS.find(x => x.id === id), L = GEO[id] = GEO[id].split(' '); u.gen = (u.gen || []).concat(L); const H = L.filter(g => GEN[g]().parts); if (H.length) u.hard = (u.hard || []).concat(H); }
/* 손으로 푸는 시험형 문제 */
{
  const P = (u, q, ko, c) => ({ u, q, ko, c }), B3 = z => String(z).padStart(3, '0'), H = (s, t, q, f, ko, ...p) => ({ s, t, q: `${q}<div style="padding-top:10px">${f}</div>`, ko, p });
  Object.assign(HV, {
    hm25: r => { const [p, q, c] = r.p([[8, 6, 10], [12, 5, 13], [12, 9, 15], [6, 8, 10], [9, 12, 15]]), w = r(7, 13), t = r(35, 60), e = c * c + w * w - 2 * c * w * Math.cos(t * D), S = p * q / 2, S2 = c * w * Math.sin(t * D) / 2; return H('math', '사각형 땅 재기', `The diagram shows a field ABCD. Angle ABC is a right angle, AB = ${p} m, BC = ${q} m, AD = ${w} m and angle CAD = ${t}°.`, quadFig(p, q, w, t), '사각형 땅 ABCD예요. 각 ABC가 직각이에요.',
      P('m9', 'Find the length of AC.', 'AC의 길이를 구하세요.', [[1, '피타고라스에 바르게 넣음', `AC² = ${p}² + ${q}²`], [1, '답', `AC = ${c} m`]]), P('m9', 'Find the length of CD.', 'CD의 길이를 구하세요.', [[1, '코사인법칙에 바르게 넣음', `CD² = ${c}² + ${w}² − 2 × ${c} × ${w} × cos ${t}°`], [1, '중간값', `CD² = ${n(e)}`], [1, '유효숫자 3자리', `CD = ${+Math.sqrt(e).toPrecision(3)} m`]]), P('m9', 'Grass seed costs £0.40 per m². Find the cost of seeding the whole field.', '잔디 씨앗은 1 m²에 0.40파운드예요. 전체 비용은?', [[1, '직각삼각형의 넓이', `½ × ${p} × ${q} = ${S} m²`], [1, '다른 삼각형의 넓이', `½ × ${c} × ${w} × sin ${t}° = ${n(S2)} m²`], [1, '더해서 곱함', `£${((S + S2) * .4).toFixed(2)}`]])); },
    hm26: r => { const [u, v] = r.p([[3, 4], [4, 3], [-3, 4], [-4, 3]]), k = Math.abs(u), ty = k * r(2, 3), b = ty - v, a = r(1, 4), tx = a + u, qx = tx + v * ty / u, C = [a, b], T = [tx, ty], Z = [qx, 0], ar = 25 * ty / k / 2, rg = u * tx + v * ty, eq = `${u < 0 ? n(-u) : u}x ${u < 0 ? '−' : '+'} ${v}y = ${n(u < 0 ? -rg : rg)}`; return H('math', '원의 접선과 삼각형', `The circle has centre C(${a}, ${n(b)}) and passes through T(${n(tx)}, ${ty}). The tangent at T meets the x-axis at Q.`, geoFig('원과 접선, x축과 만나는 점 Q', [['c', C, 5], ['l', T, Z], ['l', C, T], ['l', C, Z, 1], ['n', [Math.min(a - 6, qx - 1), 0], [Math.max(a + 6, qx + 1), 0]], ['r', T, C, Z], ['d', C], ['v', T, 'T', C], ['t', C, 'C', u < 0 ? 12 : -12, 0, 'gv'], ['t', Z, 'Q', 0, 14, 'gv']], { h: 240 }), '중심이 C이고 T를 지나는 원이에요. T에서의 접선이 x축과 Q에서 만나요.',
      P('m13', 'Find the equation of the circle.', '원의 방정식을 구하세요.', [[1, '반지름의 제곱', `CT² = ${u < 0 ? `(${n(u)})` : u}² + ${v}² = 25`], [1, '식', `(x − ${a})² + (y${sg(-b)})² = 25`.replace(' + 0)', ')').replace(' − 0)', ')')]]), P('m13', 'Find the equation of the tangent at T.', 'T에서의 접선의 방정식을 구하세요.', [[1, '반지름의 기울기', `Gradient of CT = ${u < 0 ? '−' : ''}${F(v, k)}`], [1, '수직인 기울기', `Gradient of the tangent = ${u < 0 ? '' : '−'}${F(k, v)}`], [1, '식. 정리한 모양은 달라도 됨', eq]]), P('m13', 'Find the area of triangle CTQ.', '삼각형 CTQ의 넓이를 구하세요.', [[1, 'y = 0을 넣어 Q를 찾음', `Q(${n(qx)}, 0)`], [1, 'TQ의 길이', `TQ = ${n(5 * ty / k)}`], [1, '각 CTQ가 직각임을 쓰고 넓이를 구함', `Area = ½ × 5 × ${n(5 * ty / k)} = ${n(ar)}`]])); },
    hm27: r => { const s = 6 * r(2, 6), x = s / 6, V = x * (s - 2 * x) ** 2; return H('math', '상자의 최대 부피', `Squares of side x cm are cut from the corners of a square sheet of card with side ${s} cm. The sides are then folded up to make an open box of volume V cm³.`, netFig(s), '판의 네 귀퉁이를 잘라 뚜껑 없는 상자를 접어요.',
      P('m11', `Show that V = 4x³ − ${4 * s}x² + ${s * s}x.`, '부피의 식을 보이세요.', [[1, '밑면의 한 변과 높이', `Base ${s} − 2x, height x`], [1, '펼친 과정까지 씀', `V = x(${s} − 2x)² = x(${s * s} − ${4 * s}x + 4x²)`]]), P('m11', 'Find the value of x for which V is a maximum.', 'V가 가장 큰 x를 구하세요.', [[1, '미분', `${F('dV', 'dx')} = 12x² − ${8 * s}x + ${s * s}`], [1, '0으로 놓음', `12x² − ${8 * s}x + ${s * s} = 0`], [1, '두 근', `x = ${x} or x = ${s / 2}`], [1, `x = ${s / 2}을 버린 까닭`, `x = ${s / 2} would leave no base, so x = ${x}.`]]), P('m11', 'Justify that this is a maximum, and find the maximum volume.', '최대임을 보이고 최대 부피를 구하세요.', [[1, '이계도함수의 부호', `${F('d²V', 'dx²')} = 24x − ${8 * s} = ${n(24 * x - 8 * s)} < 0`], [1, '부피', `V = ${V} cm³`]])); },
    hm28: r => { const a = r(4, 7) * 10, b = a + r(6, 10) * 10, x = r(6, 14), y = r(6, 14), G = 180 - (b - a), c2 = x * x + y * y - 2 * x * y * Math.cos(G * D), c = Math.sqrt(c2), t = Math.atan2(x * Math.sin(a * D) + y * Math.sin(b * D), x * Math.cos(a * D) + y * Math.cos(b * D)) / D; return H('math', '배의 방위각', `A ship sails ${x} km from A to B on a bearing of ${B3(a)}°, then ${y} km from B to C on a bearing of ${B3(b)}°.`, bearFig(a, b, x, y), '배가 A에서 B로, 다시 C로 가요.',
      P('m9', `Show that angle ABC = ${G}°.`, '각 ABC를 보이세요.', [[1, '평행한 북쪽 선의 각을 씀', `The bearing of A from B is ${a} + 180 = ${a + 180}°.`], [1, '빼기', `${a + 180} − ${b} = ${G}`]]), P('m9', 'Find the distance AC.', 'AC의 거리를 구하세요.', [[1, '코사인법칙', `AC² = ${x}² + ${y}² − 2 × ${x} × ${y} × cos ${G}°`], [1, '중간값', `AC² = ${n(c2)}`], [1, '답', `AC = ${+c.toPrecision(3)} km`]]), P('m9', 'Find the bearing on which the ship must sail to return directly from C to A.', 'C에서 A로 곧장 돌아갈 때의 방위각은?', [[1, '사인법칙이나 코사인법칙으로 각 BAC를 구함', `Angle BAC = ${n(t - a, 1)}°`], [1, 'A에서 본 C의 방위각', `${a} + ${n(t - a, 1)} = ${n(t, 1)}°`], [1, '180°를 더함', `${n(t, 0)} + 180 = ${n(+n(t, 0) + 180, 0)}°`]])); },
    ht25: r => { const q = r(4, 10), t = r.p([.7, .8, .9, 1, 1.1]), a = q * Math.tan(t); return H('tech', '두 접선과 부채꼴', `TA and TB are tangents to a circle with centre O and radius ${q} cm. Angle AOB = ${n(2 * t)} radians.`, tanFig(q, t, n(2 * t)), 'T에서 그은 두 접선이에요. 각은 라디안이에요.',
      P('t3', 'Find the length of TA.', 'TA의 길이를 구하세요.', [[1, '직각삼각형 OAT를 씀', `Angle OAT is a right angle and angle AOT = ${t}.`], [1, '답', `TA = ${q} tan ${t} = ${n(a)} cm`]]), P('t3', 'Find the perimeter of the shaded region.', '칠한 부분의 둘레를 구하세요.', [[1, '호의 길이', `${q} × ${n(2 * t)} = ${n(2 * q * t)} cm`], [1, '접선 두 개를 더함', `${n(2 * q * t)} + 2 × ${n(a)} = ${n(2 * q * t + 2 * a)} cm`]]), P('t3', 'Find the area of the shaded region.', '칠한 부분의 넓이를 구하세요.', [[1, '사각형 OATB의 넓이', `2 × ½ × ${q} × ${n(a)} = ${n(q * a)} cm²`], [1, '부채꼴의 넓이', `½ × ${q}² × ${n(2 * t)} = ${n(q * q * t)} cm²`], [1, '빼기', `${n(q * a - q * q * t)} cm²`]])); },
    ht26: r => { let a, b, w; do { a = [r(3, 8), r(-2, 2)]; b = [r(-2, 3), r(3, 7)]; w = a[0] * b[1] - a[1] * b[0]; } while (w < 12); const d = a[0] * b[0] + a[1] * b[1], A2 = a[0] ** 2 + a[1] ** 2, B2 = b[0] ** 2 + b[1] ** 2, h = Math.acos(d / Math.sqrt(A2 * B2)) / D; return H('tech', '벡터와 평행사변형', `OACB is a parallelogram with A${ck(...a)} and B${ck(...b)}.`, vecFig(a, b), '평행사변형 OACB예요.',
      P('t11', 'Find the vector AB and its length.', '벡터 AB와 그 길이를 구하세요.', [[1, '벡터', `AB = OB − OA = ${ck(b[0] - a[0], b[1] - a[1])}`], [1, '길이', `|AB| = √${(b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2} = ${n(Math.hypot(b[0] - a[0], b[1] - a[1]))}`]]), P('t11', 'Find angle AOB.', '각 AOB를 구하세요.', [[1, '내적', `OA · OB = ${n(d)}`], [1, '공식에 넣음', `cos θ = ${F(n(d), `√${A2} × √${B2}`)}`], [1, '답', `θ = ${n(h, 1)}°`]]), P('t11', 'Find the area of the parallelogram.', '평행사변형의 넓이를 구하세요.', [[1, '넓이의 식', `Area = |OA||OB| sin θ = √${A2} × √${B2} × sin ${n(h, 1)}°`], [1, '답. 반올림 때문에 조금 달라도 됨', `${w}`]])); },
    hx25: r => { const a = r(1, 5), b = r(1, 5), c = r(1, 5), N = [b * c, a * c, a * b], L = Math.hypot(...N); return H('fm', '축과 만나는 평면', `A(${a}, 0, 0), B(0, ${b}, 0) and C(0, 0, ${c}) lie on the coordinate axes.`, tetFig(a, b, c), '세 점이 축 위에 있어요.',
      P('x15', 'Find AB × AC.', 'AB × AC를 구하세요.', [[1, '두 벡터', `AB = (−${a}, ${b}, 0), AC = (−${a}, 0, ${c})`], [1, '외적의 과정', `(${b} × ${c} − 0, 0 + ${a} × ${c}, 0 + ${a} × ${b})`], [1, '답', `(${N.join(', ')})`]]), P('x20', 'Find the equation of the plane ABC.', '평면 ABC의 방정식을 구하세요.', [[1, '외적을 법선으로 씀', `${N[0]}x + ${N[1]}y + ${N[2]}z = k`], [1, '점을 넣어 k를 구함', `k = ${N[0]} × ${a} = ${a * b * c}`]]), P('x20', 'Find the perpendicular distance from O to the plane, and the volume of the tetrahedron OABC.', '원점에서 평면까지의 거리와 사면체의 부피를 구하세요.', [[1, '거리의 식', `${F(a * b * c, `√(${N.map(z => z + '²').join(' + ')})`)}`], [1, '거리', `${n(a * b * c / L)}`], [1, '부피의 식', `${F(1, 6)}|OA · (OB × OC)|`], [1, '부피', `${n(a * b * c / 6)}`]])); }
  });
  for (const id of ['hm25', 'hm26', 'hm27', 'hm28', 'ht25', 'ht26', 'hx25']) HQ[id] = hqAt(id, 1);
}
}

;
// IEN_SAFE8_V1
/* 시험 수준의 어려운 객관식. 계산, 자료 읽기, 두 가지를 함께 따지는 상황 문제
   단원 | 영어 문제 | 정답 ; 오답 ; 오답 ; 오답 | 한국어 문제 | 풀이.  u.hx: 어려운 문제가 시작되는 번호 */
{
const T = `
e1 | An economy can produce 60 tanks and 0 tonnes of food, or 45 tanks and 50 tonnes, or 20 tanks and 100 tonnes. What happens to the opportunity cost of food as more is produced? | It rises from 0.3 to 0.5 tanks per tonne ; It falls from 0.5 to 0.3 tanks per tonne ; It stays at 0.4 tanks per tonne ; It rises from 15 to 25 tonnes per tank | 식량을 더 만들수록 기회비용은? | 15 ÷ 50 = 0.3, 그다음 25 ÷ 50 = 0.5. 자원이 식량에 덜 맞아서 점점 비싸져요.
e1 | Unemployment falls and, at the same time, workers become better educated. How is this shown on a PPF diagram? | A point moves towards the curve and the curve shifts out ; A point moves along the curve and the curve shifts in ; The curve shifts out but the point cannot move ; A point moves beyond a curve that does not shift | 실업이 줄고 교육 수준도 오르면 PPF에서는? | 실업 감소는 안쪽 점이 곡선에 가까워지는 것, 교육은 곡선 자체가 밖으로 가는 것이에요.
e1 | Ana gives up a job paying £22,000 to take a one-year course. The fees are £9,000, and food would cost her £3,000 in either case. What is the economic cost of the course? | £31,000 ; £34,000 ; £22,000 ; £12,000 | 1년 과정의 경제적 비용은? | 등록금 9,000 + 포기한 임금 22,000. 식비는 어느 쪽이든 드니까 빼요.
e15 | A drought cuts the supply of rice and its price rises. Farmers then plant more rice instead of maize. Which functions of price are shown? | Rationing first, then signalling and incentives ; Incentives first, then rationing only ; Signalling only, because rice is a necessity ; Rationing only, because supply is fixed | 쌀값이 오른 뒤 농부가 쌀을 더 심었어요. 가격의 어떤 기능? | 비싸져서 살 사람이 줄어드는 게 배분, 더 심게 만드는 게 신호와 유인이에요.
e15 | A government sells the only water company to private investors without any regulation. Which result is most likely? | A public monopoly becomes a private monopoly with higher prices ; Competition forces the price down to marginal cost ; Water becomes a public good that nobody provides ; The company stops trying to make a profit | 규제 없이 유일한 수도 회사를 팔면? | 주인만 바뀌고 경쟁은 안 생겨요. 자연독점이라 규제가 필요해요.
e15 | Which statement about a mixed economy is normative? | Healthcare ought to be free for everyone ; Healthcare takes 11% of national income ; Free healthcare increases the demand for doctors ; Private hospitals treat fewer patients than public ones | 규범적 진술은? | ought to는 가치 판단이에요. 나머지는 자료로 확인할 수 있어요.
e2 | Demand is Qd = 120 − 4P and supply is Qs = 2P − 6. What is the equilibrium price? | 21 ; 19 ; 57 ; 36 | 균형 가격은? | 120 − 4P = 2P − 6이면 126 = 6P, P = 21이에요.
e2 | The price of coffee beans rises while a health report says that coffee is good for the heart. What happens in the market for cups of coffee? | Price rises, but the change in quantity is uncertain ; Quantity rises, but the change in price is uncertain ; Both price and quantity rise for certain ; Price falls, but the change in quantity is uncertain | 원두값이 오르고 건강 보고서도 나오면 커피 시장은? | 공급 감소와 수요 증가 모두 값을 올려요. 양은 두 힘이 반대라 알 수 없어요.
e2 | Consumers are willing to pay £9, £7, £5 and £3 for one ticket each. The price is £5. What is total consumer surplus? | £6 ; £21 ; £4 ; £11 | 소비자 잉여의 합은? | (9 − 5) + (7 − 5) + (5 − 5) = 6. 3파운드인 사람은 안 사요.
e3 | A firm cuts its price from £10 to £8 and sales rise from 100 to 130 units. What are the PED and the effect on revenue? | −1.5, and revenue rises by £40 ; −1.5, and revenue falls by £40 ; −0.67, and revenue rises by £40 ; −0.67, and revenue falls by £200 | 가격탄력성과 총수입의 변화는? | 30% ÷ −20% = −1.5. 1,000에서 1,040으로 늘어요.
e3 | Income rises by 5%. Sales of bus tickets fall by 2% and sales of flights rise by 12%. Which is correct? | Bus travel is an inferior good and flights are a luxury ; Bus travel is a normal good and flights are a necessity ; Both are normal goods, but flights are elastic ; Bus travel is a luxury and flights are an inferior good | 소득탄력성으로 보면? | 버스 −0.4라 열등재, 비행기 +2.4라 1보다 큰 사치재예요.
e3 | The supply of fresh fish on one morning is perfectly inelastic. Demand falls. What happens? | Price falls and the quantity sold does not change ; Both price and quantity sold fall ; Quantity sold falls and price does not change ; Price falls and the quantity sold rises | 아침에 잡힌 생선의 공급은 완전 비탄력적이에요. 수요가 줄면? | 공급 곡선이 수직이라 값만 내려가요.
e4 | Marginal private cost is £20, marginal external cost is £6 and marginal private benefit is £23. There is no external benefit. Should the unit be produced from society’s point of view? | No, because the social cost of £26 is above the benefit of £23 ; Yes, because the benefit of £23 is above the private cost of £20 ; Yes, because the external cost of £6 is below the private cost ; No, because the private cost of £20 is above the external cost | 사회 전체로 보면 이 한 단위를 만들어야 할까요? | 사회적 비용 26이 편익 23보다 커요. 시장은 23 > 20이라 만들어서 과잉 생산이 돼요.
e4 | A town’s fireworks can be seen by everyone, and nobody’s view is blocked. Why would a private firm not provide them? | People can enjoy the show without paying for it ; One person’s view reduces the view of others ; The marginal cost of one more viewer is very high ; The show creates a negative externality for viewers | 불꽃놀이를 민간 회사가 안 하는 까닭은? | 배제할 수 없어서 무임승차가 생겨요.
e4 | Used-car sellers know about hidden faults but buyers do not. Which outcome is most likely? | Buyers offer low prices, so owners of good cars leave the market ; Buyers offer high prices, so only good cars are sold ; Sellers of bad cars leave the market because prices are low ; The market reaches the efficient quantity without help | 중고차 시장의 정보 비대칭 결과는? | 살 사람이 의심해서 낮은 값을 부르면 좋은 차 주인이 떠나요.
e5 | A specific tax of £6 is placed on a good. The price rises from £20 to £24 and sales fall from 500 to 400. How much tax revenue is raised, and how much of it is paid by producers? | £2,400, with £800 paid by producers ; £3,000, with £1,000 paid by producers ; £2,400, with £1,600 paid by producers ; £1,600, with £800 paid by producers | 세수와 생산자 부담은? | 6 × 400 = 2,400. 소비자가 4, 생산자가 2라서 2 × 400 = 800이에요.
e5 | A maximum rent is set above the current equilibrium rent. What is the immediate effect? | The rent and the quantity of housing do not change ; There is a shortage because the rent is too low ; There is a surplus because the rent is too high ; The rent rises to the maximum set by law | 균형보다 높은 최고 임대료의 효과는? | 이미 그 아래에서 거래되고 있어서 아무 일도 안 생겨요.
e5 | Each firm may emit 100 tonnes of carbon. Firm A can cut emissions at £10 a tonne and Firm B at £50 a tonne. Permits can be traded. What is likely to happen? | A cuts more than it must and sells permits to B ; B cuts more than it must and sells permits to A ; Both firms cut by the same amount without trading ; Neither firm cuts, because permits are free to buy | 탄소 배출권을 사고팔 수 있으면? | 줄이는 비용이 싼 A가 더 줄이고, 남는 권리를 10~50파운드 사이에 팔아요.
e6 | Output rises from 10 to 11 units. Average cost falls from £50 to £48. What is the marginal cost of the 11th unit? | £28 ; £2 ; £48 ; £98 | 열한 번째 단위의 한계비용은? | 11 × 48 − 10 × 50 = 528 − 500 = 28. 평균보다 작아서 평균이 내려가요.
e6 | A firm doubles all of its inputs, and output rises from 400 to 700 units. What does this show? | Diseconomies of scale in the long run ; Diminishing returns in the short run ; Economies of scale in the long run ; Constant returns to scale in the long run | 모든 투입을 두 배로 했더니 생산은 1.75배예요. | 모든 투입이 바뀌니 장기예요. 두 배보다 덜 늘어 단위 비용이 올라요.
e6 | Total revenue is £80,000. Wages and materials cost £50,000. The owner could earn £25,000 elsewhere and has £100,000 of savings in the firm that could earn 8%. What is the economic profit? | −£3,000 ; £30,000 ; £5,000 ; £22,000 | 경제적 이윤은? | 80 − 50 − 25 − 8 = −3(천). 포기한 월급과 이자도 비용이에요.
e7 | In perfect competition the price is £12. At the firm’s best output, average total cost is £15 and average variable cost is £10. What should the firm do? | Produce in the short run and leave in the long run if nothing changes ; Shut down now, because it is making a loss on every unit ; Produce in both the short run and the long run ; Raise its price to £15 to cover its average total cost | P = 12, ATC = 15, AVC = 10이면? | AVC보다 높으니 고정비 일부를 갚을 수 있어요. 장기에는 손실이라 나가요.
e7 | Firms in a perfectly competitive market are making supernormal profit. Which sequence leads to the long-run equilibrium? | Firms enter, market supply rises, price falls, profit becomes normal ; Firms enter, market demand rises, price rises, profit becomes normal ; Firms leave, market supply falls, price rises, profit becomes normal ; Firms merge, market supply falls, price rises, profit stays high | 초과이윤이 있을 때 장기 균형까지의 순서는? | 진입 → 공급 증가 → 가격 하락 → 정상이윤이에요.
e7 | A firm in perfect competition produces where P = £30, MC = £24 and MC is rising. How can it increase its profit? | By producing more until MC reaches £30 ; By producing less until MC reaches £20 ; By raising its price above £30 ; By keeping output where P is above MC | P = 30, MC = 24예요. 이윤을 늘리려면? | 한 단위를 더 만들면 6이 남아요. MC = P까지 늘려요.
e8 | A monopolist sells 10 units at £20 or 11 units at £19. The marginal cost is £12. Should it sell the 11th unit? | No, because marginal revenue is only £9 ; Yes, because the price of £19 is above £12 ; Yes, because marginal revenue is £19 ; No, because marginal revenue is negative | 열한 번째 단위를 팔아야 할까요? | 총수입 200 → 209라 MR = 9. 한계비용 12보다 작아요.
e8 | Two firms agree to keep prices high. Each earns £10m if both keep the agreement. A firm that cheats alone earns £14m. If both cheat, each earns £6m. What does this explain? | Why collusion is attractive but unstable ; Why collusion always lasts for a long time ; Why firms never want to make an agreement ; Why cheating gives the best result for both firms | 두 회사의 담합 이야기가 설명하는 것은? | 함께 지키면 6보다 나은 10, 하지만 혼자 어기면 14라 깨지기 쉬워요.
e8 | Which conditions are needed for successful price discrimination? | Different elasticities and no resale between groups ; The same elasticity and free resale between groups ; Many small firms and an identical product ; Perfect information and no control over price | 가격 차별이 되려면? | 되팔 수 있으면 싸게 산 사람이 비싼 쪽에 팔아 버려요.
e9 | C = 600, I = 150, G = 200, X = 120 and M = 170 (£bn). Then exports rise by 30 and imports rise by 50. What is the new level of AD? | £880bn ; £900bn ; £920bn ; £980bn | 새 총수요는? | 처음 900. 순수출이 −50에서 −70으로 바뀌어 880이에요.
e9 | The currency falls in value in a country that imports most of its oil. What is the most likely short-run effect? | AD rises, SRAS falls and the price level rises ; AD falls, SRAS rises and the price level falls ; AD rises, SRAS rises and the price level falls ; AD falls, SRAS falls and real output rises | 석유를 수입하는 나라의 통화 가치가 떨어지면? | 수출이 싸져 AD가 늘고, 수입 원료가 비싸져 SRAS가 줄어요. 둘 다 물가를 올려요.
e9 | An economy is already on the vertical part of its LRAS curve. The government increases spending. What is the main long-run effect? | A higher price level with little change in real output ; Higher real output with no change in the price level ; A lower price level with higher real output ; Lower unemployment with a lower price level | 완전고용에서 정부 지출을 늘리면? | 더 만들 자원이 없어서 물가만 올라요.
e10 | People save 10%, pay 20% in tax and spend 20% on imports out of any extra income. The government spends £4bn more. By how much does national income rise? | £8bn ; £20bn ; £40bn ; £4bn | 국민소득은 얼마나 늘까요? | 새는 비율 0.5, 승수 2. 4 × 2 = 8이에요.
e10 | Disposable income rises from £30,000 to £34,000 and consumption rises from £27,000 to £30,000. What are the MPC and the new average propensity to consume? | 0.75 and 0.88 ; 0.88 and 0.75 ; 0.75 and 0.90 ; 0.25 and 0.12 | MPC와 새 평균소비성향은? | 3,000 ÷ 4,000 = 0.75, 30,000 ÷ 34,000 ≈ 0.88이에요.
e10 | Interest rates are cut, but investment does not rise. Which reason is most convincing? | Firms expect low demand and already have spare capacity ; Firms expect high demand and have no spare capacity ; The cost of borrowing has become higher than before ; Saving has become more attractive for households | 금리를 내려도 투자가 안 느는 까닭은? | 놀고 있는 기계가 있으면 싸게 빌려도 새로 살 까닭이 없어요.
e11 | The CPI is 120 in Year 1, 126 in Year 2 and 129 in Year 3. What happened between Year 2 and Year 3? | Inflation fell from 5% to about 2.4%, but prices still rose ; Prices fell by about 2.4% after rising by 5% ; Inflation rose from 5% to about 7.5% ; Prices rose by 3% after rising by 6% | 2년 차와 3년 차 사이에 무슨 일이? | 6 ÷ 120 = 5%, 3 ÷ 126 ≈ 2.4%. 물가 상승이 느려진 디스인플레이션이에요.
e11 | A worker’s pay rises by 4% while inflation is 7%. A borrower has a loan with a fixed interest rate of 3%. Who gains and who loses in real terms? | The worker loses and the borrower gains ; The worker gains and the borrower loses ; Both the worker and the borrower lose ; Both the worker and the borrower gain | 실질로 이익과 손해를 보는 사람은? | 임금은 약 3% 줄고, 갚을 돈의 실질 가치는 금리보다 빨리 줄어요.
e11 | An economy has 3 million people looking for work. Of these, 1 million lost jobs in closed coal mines and 1.5 million lost jobs in a recession. A rise in AD would mainly help… | the 1.5 million, because their unemployment is cyclical ; the 1 million, because their unemployment is structural ; all 3 million, because AD creates every kind of job ; the other 0.5 million, because they are seasonal | 총수요 증가가 주로 돕는 사람은? | 경기 때문에 잃은 일자리는 AD로 돌아와요. 탄광 노동자는 재교육이 필요해요.
e12 | Nominal GDP rises by 6%, prices rise by 4% and the population rises by 3%. What happens to real GDP per head? | It falls by about 1% ; It rises by about 1% ; It rises by about 2% ; It falls by about 3% | 1인당 실질 GDP는? | 6 − 4 = 2%, 거기서 인구 3%를 빼면 약 −1%예요.
e12 | Country A has a GDP per head of $20,000 and a Gini coefficient of 0.55. Country B has $18,000 and 0.28. Which conclusion is best supported? | Typical incomes may be higher in B although the average is lower ; Everyone in A is richer than everyone in B ; Income is shared more equally in A than in B ; Living standards must be higher in A because the average is higher | 두 나라에서 가장 잘 받쳐지는 결론은? | A는 소수가 많이 가져가서, 보통 사람의 소득은 B가 더 높을 수 있어요.
e12 | Which change would increase actual growth now and potential growth later? | Firms invest in more modern machines ; Consumers spend more on foreign holidays ; Workers work fewer hours each week ; The government raises unemployment benefits | 지금의 성장과 나중의 잠재 성장을 모두 올리는 것은? | 투자는 AD의 일부이면서 생산 능력도 키워요.
e13 | Inflation is 9% because of high energy prices, and output is falling. Why is raising interest rates a difficult choice? | It lowers inflation by reducing AD, which cuts output further ; It raises AD, which makes inflation and output rise ; It moves SRAS to the right, which cuts output further ; It weakens the currency, which makes imports cheaper | 비용 때문에 물가가 오르고 생산이 줄 때 금리 인상이 어려운 까닭은? | 원인은 공급인데 수요를 눌러야 해서 경기가 더 나빠져요.
e13 | Income up to £10,000 is tax-free and income above it is taxed at 20%. Ben earns £30,000 and Cara earns £60,000. Which is correct? | The tax is progressive, because Cara pays a larger share of her income ; The tax is proportional, because both pay the same rate of 20% ; The tax is regressive, because Cara keeps more money than Ben ; The tax is proportional, because Cara pays exactly twice as much | 이 세금은 어떤 세금일까요? | Ben 4,000(13.3%), Cara 10,000(16.7%). 소득이 높을수록 비율이 커져요.
e13 | A government cuts taxes, but households use the extra money to repay their debts. What is the effect on the policy? | The multiplier is small, so AD rises by less than expected ; The multiplier is large, so AD rises by more than expected ; AD falls, because repaying debt is a form of imports ; LRAS falls, because households work fewer hours | 세금 감면을 빚 갚는 데 쓰면? | 쓰지 않고 새어 나가서 승수가 작아져요.
e14 | In one day a worker in P makes 8 shirts or 4 hats, and a worker in Q makes 9 shirts or 3 hats. Which is correct? | P has a comparative advantage in hats and Q in shirts ; P has a comparative advantage in shirts and Q in hats ; Q has a comparative advantage in both goods ; P has an absolute advantage in both goods | 비교우위는? | 모자 하나의 기회비용이 P는 셔츠 2벌, Q는 3벌이에요. P가 모자를 싸게 만들어요.
e14 | £1 changes from $1.50 to $1.20. A UK car costs £20,000 and a US laptop costs $900. What happens? | The car falls by $6,000 in the US and the laptop rises by £150 in the UK ; The car rises by $6,000 in the US and the laptop falls by £150 in the UK ; The car falls by $6,000 in the US and the laptop falls by £150 in the UK ; Neither price changes, because prices are fixed in local currency | 파운드 가치가 떨어지면 두 물건의 값은? | 차 30,000 → 24,000달러, 노트북 600 → 750파운드. 수출은 싸지고 수입은 비싸져요.
e14 | The world price is £10. Domestic firms supply 40 units and consumers buy 100. A £3 tariff changes these to 55 and 85. How much tariff revenue does the government earn? | £90 ; £180 ; £255 ; £45 | 관세 수입은? | 수입량은 85 − 55 = 30. 30 × 3 = 90이에요.
e16 | A carbon tax raises a firm’s costs. Its rivals in another country pay no tax. Which policy best reduces the risk that production simply moves abroad? | A charge on imports based on their carbon content ; A subsidy for all goods imported from abroad ; A higher carbon tax on domestic firms only ; A minimum wage for workers in the industry | 생산이 외국으로 옮겨 가는 것을 막으려면? | 수입품에도 탄소만큼 매기면 조건이 같아져요.
e16 | An ageing population raises the ratio of retired people to workers. Which combination is most likely without a change in policy? | Lower tax revenue and higher spending on pensions ; Higher tax revenue and lower spending on pensions ; Lower tax revenue and lower spending on healthcare ; Higher tax revenue and higher labour supply | 고령화의 결과로 알맞은 조합은? | 일하는 사람이 줄어 세금은 줄고, 연금과 의료비는 늘어요.
e16 | A multinational builds a factory in a developing country. Which fact would most reduce the benefit to that country? | Most managers, parts and profits come from and go to abroad ; Most workers and suppliers are hired in the local area ; The firm trains local engineers in new technology ; The government taxes the profit made by the factory | 그 나라가 얻는 이익을 가장 줄이는 것은? | 부품도 관리자도 이윤도 외국 것이면 남는 게 적어요.
b11 | A bakery buys flour for £2 and uses £1 of energy to make a cake sold for £9. It then adds decoration costing £1 and sells the cake for £13. If added value is price minus bought-in inputs, by how much does it rise? | £3 ; £4 ; £9 ; £6 | 부가가치는 얼마나 늘까요? | 9 − 3 = 6에서 13 − 4 = 9로 3 늘어요.
b11 | Firm X has 15 workers and sales of £40m. Firm Y has 400 workers and sales of £12m. Which statement is best? | Their relative size depends on the measure that is used ; Firm Y is larger, because the number of workers is what counts ; Firm X is larger, because sales are the only true measure ; Both are small firms, because their sales are below £50m | 두 회사의 크기를 견주면? | 자동화된 회사는 사람이 적어도 매출이 커요. 잣대마다 달라요.
b11 | A country’s share of workers in manufacturing falls from 30% to 12% while factory output stays the same. What is the best explanation? | Productivity rose, so fewer workers make the same output ; Demand for manufactured goods has fallen to zero ; Factories have moved into the primary sector ; Workers in factories now produce less per hour | 일자리 비율은 줄었는데 생산이 그대로인 까닭은? | 기계와 기술로 한 사람이 더 많이 만들어요.
b12 | A sole trader owes £60,000 when the business closes. The business assets are worth £25,000 and she has £50,000 of personal savings. How much of her savings could she lose? | £35,000 ; £0 ; £50,000 ; £25,000 | 개인 저축에서 잃을 수 있는 돈은? | 무한책임이라 모자란 60 − 25 = 35(천)를 개인 돈으로 내요.
b12 | A family Ltd becomes a plc and sells 60% of its shares. Which risk is the most serious for the family? | Losing control of major decisions to other shareholders ; Becoming personally responsible for the company’s debts ; Losing the right to receive any dividends ; Being unable to raise money from new shares | 주식의 60%를 판 가족의 가장 큰 위험은? | 40%만 남아 표결에서 질 수 있어요. 유한책임은 그대로예요.
b12 | A franchisee has sales of £300,000 and other costs of £220,000. She pays a royalty of 6% of sales and an advertising fee of 2% of sales. What is her profit? | £56,000 ; £80,000 ; £62,000 ; £73,600 | 가맹점의 이익은? | 수수료는 이익이 아니라 매출의 8%, 24,000이에요. 300 − 220 − 24 = 56(천).
b13 | A plc’s objective is to increase profit by 15% this year, but it also plans to double its spending on training. Why might these conflict? | Training lowers short-term profit although it may raise it later ; Training raises short-term profit but lowers it later ; Training has no cost, so it cannot support the objective ; Training is an aim, so it cannot be linked to profit | 두 목표가 부딪히는 까닭은? | 비용은 지금, 효과는 나중이에요. 단기와 장기의 충돌이에요.
b13 | Which objective is the most useful for judging a new manager after one year? | Cut customer complaints from 80 to 50 a month by December ; Become the most loved shop in the region ; Improve customer service as much as possible ; Reduce complaints when staff have enough time | 1년 뒤 평가하기 가장 좋은 목표는? | 지금 값, 목표 값, 날짜가 모두 있어요.
b13 | A new café has a cash balance for only six weeks. Which objective should come first? | Survival, by reaching a positive monthly cash flow ; Growth, by opening a second café nearby ; Market leadership, by cutting all prices ; Social responsibility, by giving profits to charity | 현금이 6주치뿐인 카페의 첫 목표는? | 살아남지 못하면 나머지 목표도 없어요.
b14 | A UK furniture firm imports wood priced in dollars and sells only in the UK. The pound falls and interest rates rise. What is the likely combined effect? | Costs rise and demand from customers may fall ; Costs fall and demand from customers may rise ; Costs rise and exports become more expensive ; Costs do not change because the firm sells in the UK | 파운드 하락과 금리 상승이 겹치면? | 수입 목재가 비싸지고, 금리 때문에 손님은 큰 물건을 덜 사요.
b14 | A SWOT analysis lists “our delivery is faster than rivals” and “online shopping is growing”. What is the best strategic use of these points? | Use the strength to take advantage of the opportunity ; Use the opportunity to hide the weakness ; Remove the threat by reducing the strength ; Turn the opportunity into an internal weakness | 두 내용을 전략으로 쓰면? | 강점(빠른 배송)을 기회(온라인 성장)에 맞춰요.
b14 | Which limitation of PESTEL matters most to a small firm in a fast-changing industry? | The analysis may be out of date before decisions are made ; The analysis only covers factors inside the business ; The analysis cannot include technology or the law ; The analysis gives one correct strategy that must be followed | 빨리 변하는 산업에서 PESTEL의 한계는? | 외부 환경이 바뀌면 분석도 낡아요.
b15 | A clothing firm moves to a supplier that pays fair wages. Costs rise by 6% and sales rise by 2%. Which argument best supports the decision? | It lowers the risk of a scandal that could cost far more later ; It raises profit in the first year because sales rise faster ; It removes every conflict between stakeholders ; It reduces the price that customers have to pay | 비용이 더 늘었는데도 이 결정을 지지하는 주장은? | 첫해 이익은 줄어요. 장기 위험과 평판이 근거예요.
b15 | A factory plans a night shift. Shareholders support it, and local residents oppose it. Residents have little legal power but strong media support. What should managers do? | Consult residents, because media attention can increase their influence ; Ignore residents, because they have no legal power ; Close the factory, because every stakeholder must agree ; Ignore shareholders, because they live far away | 주민은 법적 힘은 약하지만 언론의 지지가 있어요. | 영향력은 고정된 게 아니에요. 이해관계자 지도를 다시 그려야 해요.
b15 | Which is the clearest example of greenwashing? | A label says “eco” but only 1% of the material is recycled ; A firm publishes its emissions and admits they have risen ; A firm charges more because recycled material costs more ; A firm stops selling a product that harms the environment | 그린워싱의 가장 분명한 예는? | 작은 사실로 큰 인상을 만드는 게 그린워싱이에요.
b16 | A firm’s sales rise from £6m to £6.6m while its market grows from £30m to £40m. What happened? | Sales grew by 10%, but market share fell from 20% to 16.5% ; Sales grew by 10%, and market share rose from 16.5% to 20% ; Sales grew by 6%, but market share stayed at 20% ; Sales grew by 33%, but market share fell from 20% to 15% | 매출과 점유율은 어떻게 됐나요? | 0.6 ÷ 6 = 10%. 6 ÷ 30 = 20%, 6.6 ÷ 40 = 16.5%예요.
b16 | A positioning map shows no brands in the “high price, low quality” area. What should a firm conclude? | The gap probably exists because customers do not want it ; The gap is the best place to launch a new product ; The gap proves that the market is saturated ; The gap shows that rivals have not noticed a profit | 비싸고 품질이 낮은 자리가 비어 있어요. | 빈자리라고 모두 기회는 아니에요. 살 사람이 있는지 조사해야 해요.
b16 | A mass-market firm considers entering a niche. Which fact would make this less attractive? | The niche is too small to give economies of scale ; Customers in the niche accept higher prices ; Few rivals serve the niche at the moment ; The niche is growing faster than the mass market | 틈새시장이 덜 매력적인 까닭은? | 나머지 셋은 모두 좋은 점이에요.
b17 | A survey of 200 people outside a gym finds that 70% would buy a sports drink. Why should the firm be careful? | The sample is biased towards people who exercise ; The sample is random, so the result is too low ; The data is secondary, so it is out of date ; The data is qualitative, so it cannot be a percentage | 체육관 앞에서 한 조사가 조심스러운 까닭은? | 운동하는 사람만 물었으니 시장 전체보다 높게 나와요.
b17 | A sample must be 40% under 30. Of 150 people interviewed, 45 are under 30. Keeping all responses and adding only people under 30, how can the firm meet its quota exactly? | Interview 25 more people who are under 30 ; Interview 15 more people who are under 30 ; Interview 60 more people who are under 30 ; Stop, because 45 is more than 40 | 기존 응답을 모두 유지하고 30세 미만만 추가해 40%를 맞추려면? | 지금은 30%예요. (45 + x) ÷ (150 + x) = 0.4면 x = 25예요. 전체도 함께 늘어나요.
b17 | A firm knows that sales fell by 12% but does not know why. Which research should come next? | A focus group with former customers ; A larger table of the sales figures ; A government report on population ; A count of the products left in stock | 왜 떨어졌는지 알려면? | 까닭은 질적 조사로 물어야 해요. 숫자를 더 모아도 이유는 안 나와요.
b18 | A firm’s only cash cow loses sales quickly, and it has two question marks. What is the main danger? | There will not be enough cash to invest in the question marks ; The question marks will become dogs because they earn too much ; The cash cow will become a star because growth is rising ; The firm will have too much cash and too few products | 하나뿐인 캐시카우가 줄면? | 새 제품을 키울 돈이 거기서 나와요.
b18 | Sales are still rising, but by less each year, and new rivals keep entering. Which decision fits best? | Differentiate the brand before the market becomes saturated ; Stop all promotion, because sales are still rising ; Withdraw the product, because it is in decline ; Use a very high price, because there are no rivals | 성장이 느려지고 경쟁자가 늘 때는? | 성장기에서 성숙기로 가는 때예요. 다름을 만들어야 해요.
b18 | A phone maker launches a cheaper model. It sells 50,000 units, but sales of its main model fall by 30,000. The cheap model earns £40 per unit and the main model £90. What is the effect on profit? | It falls by £0.7m ; It rises by £2.0m ; It rises by £0.7m ; It falls by £2.7m | 이익에 미치는 영향은? | 50,000 × 40 = 2.0m, 잃은 것 30,000 × 90 = 2.7m. 자기 잠식이에요.
b19 | A shop buys a lamp for £40 and wants a profit margin of 20% on the selling price. What price should it charge? | £50 ; £48 ; £60 ; £52 | 판매가의 20%가 남으려면? | 40 ÷ 0.8 = 50. 원가에 20%를 더한 48이면 마진은 16.7%뿐이에요.
b19 | A firm launches a console at a high price and cuts it after a year. Early buyers complain. Which statement is best? | Skimming recovers development costs but can damage goodwill ; Penetration builds market share but can damage goodwill ; Skimming builds market share quickly from the first day ; Cost-plus pricing means that prices must fall every year | 비싸게 내고 1년 뒤 내린 전략은? | 먼저 산 손님이 손해 본 느낌을 받아요.
b19 | A loss leader is sold £2 below cost. 1,000 customers buy it, and 40% of them also spend enough to give £8 of profit each. What is the total effect on profit? | +£1,200 ; −£2,000 ; +£3,200 ; +£6,000 | 미끼 상품의 전체 효과는? | 400 × 8 = 3,200에서 2,000을 빼요.
b20 | A producer sells through a retailer that adds 60% to the producer’s price of £25. If it sells direct at £36, delivery costs £5 per unit. How much more does it earn per unit by selling direct? | £6 ; £11 ; £15 ; £4 | 직접 팔면 한 개에 얼마를 더 벌까요? | 36 − 5 = 31, 소매점에 팔 때는 25라 6 차이예요. 손님도 40 대신 36을 내요.
b20 | A luxury brand is offered a contract with a discount supermarket that would double its sales. Which objection is strongest? | The place would not match the price and image of the brand ; The supermarket would sell too few units to cover costs ; The supermarket would not pay for any of the products ; The place does not matter if the product is good | 고급 브랜드가 할인점 제안을 거절할 까닭은? | 4P는 서로 맞아야 해요.
b20 | A firm spends its whole marketing budget on an app. Its main customers are aged over 70. What is the main problem? | The channel does not reach the target market ; The budget is too large for the product ; The product is at the wrong stage of its life cycle ; The price is too low for the target market | 70대가 주 고객인데 앱에만 광고하면? | 목표 시장이 쓰는 경로를 골라야 해요.
b21 | A firm has spare capacity. Its full cost is £18 per unit, made up of £11 variable cost and £7 fixed cost. A new customer offers £14 for 500 units. What is the effect of accepting? | Profit rises by £1,500 ; Profit falls by £2,000 ; Profit rises by £7,000 ; Profit does not change | 원가보다 싼 특별 주문을 받으면? | 고정비는 어차피 나가요. (14 − 11) × 500 = 1,500이에요.
b21 | A firm needs £2m for a new factory. It already has large loans, and its profits change a lot from year to year. Which source is the most suitable? | Issuing new shares, because dividends can be reduced in bad years ; A bank loan, because interest can be stopped in bad years ; An overdraft, because it is cheap for long periods ; Trade credit, because suppliers will wait for ten years | 이미 빚이 많고 이익이 들쭉날쭉한 회사는? | 이자는 꼭 내야 하지만 배당은 줄일 수 있어요.
b21 | Total costs are £50,000 at 1,000 units and £74,000 at 2,000 units. What are the fixed costs? | £26,000 ; £24,000 ; £50,000 ; £2,000 | 고정비는? | 1,000개 더 만들 때 24,000이 늘어 변동비는 24. 50,000 − 24,000 = 26,000이에요.
b5 | Price is £40, variable cost is £25 and fixed costs are £60,000. How many units give a profit of £30,000? | 6,000 ; 4,000 ; 2,000 ; 2,250 | 이익 30,000을 내려면 몇 개? | (60,000 + 30,000) ÷ 15 = 6,000이에요.
b5 | A new machine raises fixed costs from £30,000 to £48,000 and cuts variable cost from £14 to £11. The price is £20. When is the machine worth buying? | When sales are above 6,000 units ; When sales are above 5,333 units ; When sales are above 5,000 units ; When sales are above 2,000 units | 기계를 사는 게 나은 때는? | 늘어난 고정비 18,000 ÷ 개당 아끼는 3 = 6,000개예요. 손익분기점(5,000과 약 5,333)과는 다른 질문이에요.
b5 | Which change moves the break-even point to the left on a chart? | The price rises and all costs stay the same ; Fixed costs rise and the price stays the same ; Variable cost per unit rises and the price stays the same ; Sales fall and all costs stay the same | 손익분기점이 왼쪽으로 가는 때는? | 총수입 선이 가팔라져 더 빨리 만나요. 판매량은 점의 위치를 안 바꿔요.
b22 | Revenue is £500,000, gross profit £200,000, operating profit £50,000 and capital employed £250,000. Which set of ratios is correct? | Gross margin 40%, operating margin 10%, ROCE 20% ; Gross margin 60%, operating margin 10%, ROCE 80% ; Gross margin 40%, operating margin 25%, ROCE 20% ; Gross margin 40%, operating margin 10%, ROCE 80% | 알맞은 비율은? | 200 ÷ 500, 50 ÷ 500, 50 ÷ 250이에요.
b22 | The current ratio is 2.4, but the acid test ratio is 0.6. What does this suggest? | The firm depends on selling its stock to pay its debts ; The firm has too much cash and too little stock ; The firm can easily pay all of its debts today ; The firm has no short-term debts to pay | 유동비율 2.4, 당좌비율 0.6이면? | 유동자산의 대부분이 재고예요. 안 팔리면 위험해요.
b22 | A supermarket has a net margin of 3% and a jeweller has 25%. Why is it wrong to say that the jeweller is better managed? | Supermarkets sell stock much faster, so a low margin is normal ; Supermarkets have no expenses, so the margin is meaningless ; Jewellers cannot use ratios, because their products are luxuries ; Margins can only be compared between firms of the same age | 이익률만 보고 판단하면 안 되는 까닭은? | 업종이 다르면 비율도 달라요. 같은 업종끼리 견주어요.
b6 | A shop sells £20,000 of goods each month. Half is paid in cash and half one month later. In March sales rise to £30,000. What is the cash inflow in March? | £25,000 ; £30,000 ; £15,000 ; £20,000 | 3월에 들어오는 현금은? | 3월 현금 판매 15,000 + 2월 외상 10,000이에요.
b6 | A profitable builder wins many large contracts, pays workers weekly and is paid after six months. What is the main risk? | Running out of cash because it grows too fast ; Making a loss because contracts are too large ; Paying too much tax because cash is high ; Losing customers because prices are too low | 이익은 나는데 위험한 까닭은? | 과잉 거래예요. 이익과 현금은 달라요.
b6 | Budgeted sales are £80,000 and actual sales are £74,000. Budgeted costs are £50,000 and actual costs are £41,000. What is the variance in profit? | £3,000 favourable ; £3,000 adverse ; £15,000 favourable ; £6,000 adverse | 이익의 차이는? | 예산 30,000, 실제 33,000. 이익이 더 많으면 유리한 차이예요.
b24 | A firm removes a layer of managers. The average span rises from 5 to 9. Which combination is most likely? | Faster communication but less time to support each worker ; Slower communication but closer supervision of workers ; Faster communication and closer supervision of workers ; More chances of promotion and lower workloads | 관리 단계를 줄이면? | 단계가 줄어 빠르지만, 한 사람이 맡는 직원이 많아져요.
b24 | A hotel chain lets each manager set room prices. Which fact best supports this decision? | Demand differs greatly between towns ; Every hotel has the same costs and customers ; Head office has the best local information ; Managers have no training in pricing | 호텔마다 값을 정하게 하는 근거는? | 현지 사정이 다르면 분권화가 유리해요.
b24 | In a matrix structure, a designer reports to a design manager and to a project manager. The two managers want different things this week. Which problem is this? | Conflicting instructions from two lines of authority ; A chain of command that is too long ; A span of control that is too narrow ; Too little contact between departments | 두 상사가 다른 것을 원해요. | 매트릭스 구조의 대표적인 단점이에요.
b25 | A creative agency with teams formed around projects is bought by a bank with strict rules. Staff begin to leave. What is the best explanation? | A task culture is clashing with a role culture ; A role culture is clashing with a power culture ; A person culture has turned into a task culture ; A power culture has replaced a person culture | 은행에 인수된 뒤 직원이 떠나는 까닭은? | 프로젝트 중심(task)과 규칙 중심(role)이 부딪혀요.
b25 | A firm’s posters say “we welcome new ideas”, but staff who question managers are not promoted. Which model explains the difference? | The iceberg model, because hidden norms differ from visible symbols ; The Boston Matrix, because ideas have a low market share ; Ansoff’s matrix, because the firm avoids new products ; Lewin’s model, because the change has been refrozen | 포스터와 실제가 다른 것을 설명하는 모형은? | 보이는 구호는 윗부분, 진짜 규범은 물 아래에 있어요.
b25 | A firm with a power culture grows from 10 to 200 employees. Which problem appears first? | Decisions slow down because everything goes to one person ; Rules become so detailed that nobody can use them ; Teams have too much freedom to choose their projects ; Employees lose contact with the owner’s ideas at once | 한 사람 중심의 회사가 커지면? | 모든 결정이 한 사람에게 몰려요.
b26 | Driving forces score 7 and 5, and restraining forces score 6, 4 and 3. Which action helps the change most? | Remove the restraining force that scores 6 ; Remove the restraining force that scores 3 ; Raise the driving force of 5 to 7 ; Raise the driving force of 7 to 8 | 어떤 행동이 가장 도움이 될까요? | 지금 12 대 13. 6을 없애면 12 대 7이 돼요. 막는 힘을 줄이는 편이 반발도 적어요.
b26 | A hospital starts a new computer system. After a month, nurses go back to paper. Which step was missed? | Refreezing, by making the new method part of normal routines ; Unfreezing, by keeping the old method in daily use ; Changing, by explaining why the system was bought ; Refreezing, by letting each nurse choose a method | 한 달 뒤 종이로 돌아간 까닭은? | 새 방식이 굳기 전에 끝났어요.
b26 | A firm must cut costs within two weeks to survive. Which approach to change is the most suitable? | Clear direction from the top with honest communication ; A long period of consultation with every employee ; Waiting until all resistance has disappeared ; Small experiments over the next three years | 2주 안에 바꿔야 살아남아요. | 시간이 없으면 참여보다 빠른 지시가 맞아요. 까닭은 솔직히 알려야 해요.
b4 | A factory can make 5,000 units and makes 4,000. Fixed costs are £60,000. If it reaches full capacity, by how much does fixed cost per unit fall? | £3 ; £12 ; £15 ; £1 | 단위당 고정비는 얼마나 줄까요? | 60,000 ÷ 4,000 = 15, ÷ 5,000 = 12. 3 줄어요.
b4 | A process has three stages that can handle 50, 30 and 60 units an hour. The firm buys a machine that raises the third stage to 90. What is the new output per hour? | 30 units ; 50 units ; 60 units ; 90 units | 세 번째 단계를 빠르게 하면 한 시간 생산량은? | 병목인 두 번째가 그대로라 30이에요.
b4 | A sports shoe firm lets customers choose colours online but makes the shoes on one production line. What is this? | Mass customisation ; Job production ; Batch production only ; Cell production only | 색을 고르게 하면서 한 라인에서 만들어요. | 대량 생산의 싼 비용과 맞춤을 합친 거예요.
b27 | Defects cost £8 each to repair. The firm makes 50,000 units with a 4% defect rate. Training for £9,000 would cut the rate to 1%. What is the net saving? | £3,000 ; £12,000 ; £16,000 ; £7,000 | 교육의 순절감액은? | 불량이 1,500개 줄어 12,000을 아끼고 9,000을 써요.
b27 | A firm changes from inspecting finished goods to making every worker responsible for quality. What is the main benefit? | Faults are found earlier, before more cost is added ; Faults are found later, so production is faster ; No worker needs any further training ; Customers check the quality instead of the firm | 완제품 검사에서 품질 보증으로 바꾸면? | 일찍 찾을수록 버리는 돈이 적어요.
b27 | An airline cuts costs by reducing the time between flights. Punctuality then gets worse. Which idea does this show? | A trade-off between performance objectives ; An increase in all performance objectives ; A quality circle without any workers ; A stock level below the buffer | 비용을 줄였더니 정시 운항이 나빠졌어요. | 하나를 올리면 다른 하나가 내려가는 상충이에요.
b28 | A firm uses 40 units a day. The re-order level is 280 and the buffer stock is 80. What lead time does it expect? | 5 days ; 7 days ; 9 days ; 2 days | 예상 조달 기간은? | (280 − 80) ÷ 40 = 5일이에요.
b28 | The cost of sales is £600,000 and the average inventory is £50,000. Next year inventory falls to £40,000 with the same cost of sales. What happens to stock turnover? | It rises from 12 to 15 times a year ; It falls from 15 to 12 times a year ; It rises from 10 to 12 times a year ; It does not change, because sales are the same | 재고 회전율은? | 600 ÷ 50 = 12, 600 ÷ 40 = 15. 재고가 더 빨리 팔려요.
b28 | A car maker uses JIT with one supplier. The supplier’s factory floods. Which change would reduce this risk at the lowest loss of efficiency? | Add a second supplier for the key parts only ; Hold six months of stock for every part ; Stop buying parts and close the production line ; Choose one cheaper supplier that is further away | 효율을 덜 잃으면서 위험을 줄이려면? | 중요한 부품만 두 곳에서 사면 재고를 크게 안 늘려도 돼요.
b29 | External recruitment costs £4,000 and the new worker needs £2,000 of training. An internal candidate needs £1,500 of training, but her old job must be filled for £3,000. Which is cheaper, and by how much? | Internal, by £1,500 ; External, by £1,500 ; Internal, by £4,500 ; External, by £500 | 어느 쪽이 얼마나 쌀까요? | 외부 6,000, 내부 4,500. 빈자리를 채우는 비용도 넣어야 해요.
b29 | Labour turnover is 5% in a software firm that needs new ideas. Which problem could this cause? | Few new people bring fresh skills and ideas ; Recruitment costs become very high ; Workers do not know how the firm operates ; Customers meet new staff every week | 이직률이 너무 낮을 때의 문제는? | 이직률은 낮다고 늘 좋은 게 아니에요.
b29 | A firm treats staff as a cost, uses zero-hours contracts and gives little training. Which outcome fits this approach over time? | Lower wage costs but weaker loyalty and higher turnover ; Higher wage costs but stronger loyalty and lower turnover ; Lower wage costs with stronger loyalty and skills ; Higher training costs with weaker discipline | 하드 HRM의 결과로 알맞은 것은? | 비용은 줄지만 사람이 안 남아요.
b7 | A call centre raises pay by 10%, but motivation does not improve. Staff say the work is boring. What would Herzberg advise? | Give staff more responsibility and variety in their work ; Raise pay again until the staff are motivated ; Improve the lighting and the company rules ; Supervise the staff more closely every hour | 임금을 올렸는데 의욕이 그대로예요. 허즈버그라면? | 임금은 위생 요인이에요. 일 자체를 바꿔야 동기가 생겨요.
b7 | Sales staff are offered a bonus for a target that nobody has ever reached. According to expectancy theory, what is missing? | The belief that effort will lead to the target ; The belief that the bonus is valuable ; The belief that the target leads to the bonus ; The belief that other workers are paid fairly | 아무도 못 이룬 목표에 보너스를 걸면? | 노력 → 성과의 기대가 0에 가까워요. 보너스가 커도 소용없어요.
b7 | A factory pays £0.80 per item. A worker makes 110 items a day, and 10% are faulty and must be repaired at £1.50 each. What is the total cost per good item, if repaired items count as good? | About £0.95 ; About £0.80 ; About £0.89 ; About £1.50 | 고친 것도 좋은 제품으로 세면 한 개의 비용은? | (88 + 11 × 1.5) ÷ 110 = 104.5 ÷ 110 = 0.95. 성과급은 빠르지만 품질이 떨어질 수 있어요.
b30 | A new team of trainees faces a safety emergency, and next month the same team will design a new product. How should the leader behave? | Autocratic now and more democratic next month ; Democratic now and more autocratic next month ; Laissez-faire now and autocratic next month ; The same style both times, to be consistent | 긴급 상황과 다음 달의 기획, 리더는? | 상황에 맞춰 바꾸는 게 상황 이론이에요.
b30 | A manager believes that her staff are lazy, so she checks everything. Staff stop using their own ideas. She says this proves that she was right. What does this show? | Theory X assumptions can create the behaviour they expect ; Theory Y assumptions always fail in real firms ; Close supervision raises creativity in the long run ; Staff who are trusted will always work less | 이 이야기가 보여 주는 것은? | 믿음이 행동을 만들고, 그 행동이 다시 믿음을 굳혀요.
b30 | A firm’s costs are well controlled and its targets are met, but nobody knows where the firm is going. What is missing? | Leadership, because it gives a shared vision ; Management, because it sets targets and budgets ; Bureaucracy, because it gives clear rules ; Supervision, because it checks daily work | 목표는 이루는데 방향을 모르면? | 관리는 되고 있고, 비전을 주는 리더십이 없어요.
b33 | Project A costs £60,000 and returns £20,000 a year for 5 years. Project B costs £60,000 and returns £30,000 a year for 3 years. Which is correct? | B pays back sooner, but A gives more total profit ; A pays back sooner, but B gives more total profit ; B pays back sooner and gives more total profit ; Both pay back after three years | 두 투자를 견주면? | A 3년에 회수, 이익 40,000. B 2년에 회수, 이익 30,000이에요.
b33 | An investment of £80,000 gives total returns of £120,000 over 4 years. What is the average rate of return on the initial investment? | 12.5% ; 50% ; 37.5% ; 10% | 평균 수익률(ARR)은? | 이익 40,000 ÷ 4년 = 10,000, 10,000 ÷ 80,000 = 12.5%예요.
b33 | The first firm in a new market spends heavily to teach customers about the product. Two years later a rival copies it and becomes the leader. What does this show? | Being first has costs that later firms can avoid ; Being first guarantees the largest market share ; Patents stop every kind of competition ; Process innovation is safer than product innovation | 먼저 들어간 회사가 졌어요. | 뒤에 온 회사는 시장을 가르치는 비용을 안 내요.
b32 | A product sells for $90 in the US when £1 = $1.50. The pound rises to $1.80 and the firm keeps the dollar price. What happens to its revenue in pounds per unit? | It falls from £60 to £50 ; It rises from £50 to £60 ; It stays at £60 because the price is fixed ; It rises from £135 to £162 | 파운드가 오르면 한 개의 파운드 매출은? | 90 ÷ 1.5 = 60, 90 ÷ 1.8 = 50이에요.
b32 | A food company wants fast entry to a country whose laws and tastes it does not know well. It also wants to share the risk. Which method fits best? | A joint venture with a local firm ; Building its own factory from the start ; Buying the largest local rival in cash ; Exporting without any local contact | 빨리, 위험을 나누면서 들어가려면? | 현지 회사가 지식을 주고 위험도 나눠요. 대신 통제권도 나눠요.
b32 | A firm’s profit and jobs rise, but its carbon emissions double. How does it perform on the triple bottom line? | Well on profit and people, but badly on planet ; Well on all three, because profit is the main measure ; Badly on all three, because emissions cancel profit ; Well on planet and profit, but badly on people | 세 가지 기준으로 보면? | 셋을 따로 봐야 해요. 이익이 환경을 지우지 않아요.
b8 | Option A costs £40,000, with a 0.6 chance of £120,000 and a 0.4 chance of £30,000. Option B costs £20,000 and gives £70,000 for certain. Which has the higher net gain? | B, by £6,000 ; A, by £14,000 ; A, by £4,000 ; They have the same net gain | 순이익이 더 큰 쪽은? | A 72 + 12 − 40 = 44, B 70 − 20 = 50(천). B가 6 크고 위험도 없어요.
b8 | Two firms merge and expect to save £5m a year. After two years costs have risen. Which explanation is most likely? | Diseconomies of scale and a clash of cultures ; Economies of scale and synergy between teams ; Lower prices from suppliers for bulk orders ; A fall in the number of products they sell | 합병했는데 비용이 늘었어요. | 조정이 어려워지고 문화가 부딪히면 시너지가 안 나요.
b8 | A coffee chain buys a coffee farm and then starts selling its beans in supermarkets. Which strategies are these, in order? | Backward vertical integration, then market development ; Forward vertical integration, then product development ; Horizontal integration, then market penetration ; Conglomerate integration, then diversification | 순서대로 어떤 전략일까요? | 공급 쪽을 사면 후방 통합, 같은 원두를 새 시장에 팔면 시장 개발이에요.
c1 | The first ionisation energies of six elements in a row are 1680, 2080, 494, 736, 577 and 786 kJ mol⁻¹. Which value belongs to a noble gas? | 2080 ; 1680 ; 494 ; 786 | 비활성 기체의 값은? | 가장 높고 바로 뒤에서 뚝 떨어져요. 494가 1족이에요.
c1 | Why is the first ionisation energy of sulfur lower than that of phosphorus? | Sulfur has a pair of electrons that repel in one 3p orbital ; Sulfur has more shielding from an extra full shell ; Sulfur has a smaller nuclear charge than phosphorus ; Sulfur loses its outer electron from a 3s orbital | 황이 인보다 낮은 까닭은? | 3p⁴라서 한 오비탈에 전자가 짝지어 서로 밀어요.
c1 | An element has only two isotopes, ⁶³X and ⁶⁵X. Its relative atomic mass is 63.6. What is the abundance of ⁶⁵X? | 30% ; 70% ; 60% ; 36% | ⁶⁵X의 비율은? | 0.6 ÷ 2 = 0.3이에요.
c2 | Which molecule has polar bonds but no overall dipole? | CO₂ ; H₂O ; NH₃ ; CHCl₃ | 결합은 극성인데 분자는 무극성인 것은? | 곧은 모양이라 두 쌍극자가 상쇄돼요.
c2 | Why does H₂O have a higher boiling point than HF, although fluorine is more electronegative? | Water forms more hydrogen bonds per molecule on average ; The O–H covalent bond is stronger than the H–F bond ; Water has more electrons than hydrogen fluoride ; Hydrogen fluoride has no hydrogen bonds | 물이 HF보다 더 높은 온도에서 끓는 까닭은? | 물은 분자마다 평균 두 개, HF는 하나쯤이에요. 끓을 때 공유결합은 안 끊어져요.
c2 | What are the shape and the bond angle of the NH₂⁻ ion? | Bent, about 104.5° ; Linear, 180° ; Trigonal planar, 120° ; Bent, about 120° | NH₂⁻의 모양과 각은? | 결합쌍 2, 비공유쌍 2라서 물과 같아요.
c3 | 5.6 g of iron (Ar 56) reacts with 5.6 g of sulfur (Ar 32) to form FeS. What mass of FeS forms? | 8.8 g ; 11.2 g ; 15.4 g ; 5.6 g | 만들어지는 FeS의 질량은? | Fe 0.10 mol, S 0.175 mol. 철이 한계 반응물이라 0.10 × 88 = 8.8이에요.
c3 | A hydrated salt MgSO₄·xH₂O loses 6.3 g of water from a 12.3 g sample. What is x? (MgSO₄ = 120, H₂O = 18) | 7 ; 6 ; 5 ; 2 | x는? | 물 0.35 mol, 염 6.0 ÷ 120 = 0.05 mol. 비가 7이에요.
c3 | Route 1 has a 90% yield and a 40% atom economy. Route 2 has a 60% yield and a 100% atom economy. Which statement is correct? | Route 2 makes less waste product even with a perfect reaction ; Route 1 makes no waste, because its yield is high ; Route 2 always uses less energy than Route 1 ; Route 1 has a balanced equation with only one product | 두 경로를 견주면? | 원자 경제는 식으로 정해져요. 1번은 수득률이 100%여도 60%가 다른 물질이에요.
c14 | A gas has a volume of 300 cm³ at 27 °C and 100 kPa. What is its volume at 127 °C and 200 kPa? | 200 cm³ ; 800 cm³ ; 150 cm³ ; 705 cm³ | 새 부피는? | 300 × (400 ÷ 300) × (100 ÷ 200) = 200. 켈빈으로 바꿔요.
c14 | A flask holds 0.2 mol of N₂ and 0.6 mol of H₂ at a total pressure of 120 kPa. All the H₂ is removed. What is the new pressure at the same temperature? | 30 kPa ; 90 kPa ; 40 kPa ; 60 kPa | 수소를 모두 빼면 압력은? | 몰 분율 0.25 × 120 = 30이에요.
c14 | Equal masses of helium (4) and methane (16) are in identical flasks at the same temperature. How do the pressures compare? | Helium has four times the pressure of methane ; Methane has four times the pressure of helium ; The pressures are equal, because the masses are equal ; Helium has twice the pressure of methane | 같은 질량의 헬륨과 메테인의 압력은? | 헬륨의 몰수가 4배라 압력도 4배예요.
c4 | 25.0 cm³ of Na₂CO₃ needs 20.0 cm³ of 0.100 mol dm⁻³ HCl. What is the concentration of the Na₂CO₃? | 0.0400 mol dm⁻³ ; 0.0800 mol dm⁻³ ; 0.160 mol dm⁻³ ; 0.0625 mol dm⁻³ | 탄산소듐의 농도는? | HCl 0.00200 mol, 2 : 1이라 0.00100 mol. ÷ 0.0250 = 0.0400이에요.
c4 | A student rinses the conical flask with the solution that will be pipetted into it. How does this affect the titre? | It is too large, because extra moles are in the flask ; It is too small, because the solution is diluted ; It does not change, because only water matters ; It is too small, because the burette is wet | 삼각플라스크를 시료 용액으로 헹구면? | 남은 용액만큼 몰수가 늘어요. 플라스크는 물로만 헹궈요.
c4 | Which volume of water must be added to 50 cm³ of 2.0 mol dm⁻³ acid to make it 0.25 mol dm⁻³? | 350 cm³ ; 400 cm³ ; 200 cm³ ; 450 cm³ | 더할 물의 부피는? | 최종 부피가 8배인 400이라 350을 더해요.
c5 | In which species does manganese have the highest oxidation number? | MnO₄⁻ ; MnO₂ ; Mn₂O₃ ; MnSO₄ | 망가니즈의 산화수가 가장 큰 것은? | +7, +4, +3, +2예요.
c5 | How many moles of Fe²⁺ react with 0.010 mol of Cr₂O₇²⁻ in acid? (Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O) | 0.060 ; 0.010 ; 0.030 ; 0.0017 | 반응하는 Fe²⁺의 몰수는? | Fe²⁺은 전자 하나씩 내니까 6배예요.
c5 | Across Period 3 the atomic radius decreases. Which pair of factors explains this? | Nuclear charge rises while shielding stays similar ; Nuclear charge falls while shielding rises ; The number of shells rises while the charge is constant ; Shielding falls because inner electrons are lost | 3주기에서 반지름이 줄어드는 까닭은? | 같은 껍질에 전자가 들어가는데 핵이 더 세게 당겨요.
c15 | A solution gives a white precipitate with AgNO₃ that dissolves in dilute ammonia, and no precipitate with BaCl₂. A flame test is brick-red. What is the compound? | Calcium chloride ; Calcium sulfate ; Barium chloride ; Calcium bromide | 이 물질은? | 염화은은 묽은 암모니아에 녹고, 벽돌색은 칼슘이에요.
c15 | Concentrated H₂SO₄ is added to solid NaI, and a smell of bad eggs is noticed. What does this show? | Iodide is a strong enough reducing agent to form H₂S ; Iodide is an oxidising agent that forms SO₃ ; Sulfuric acid is acting only as an acid ; Sodium ions are reduced to sodium metal | 썩은 달걀 냄새가 보여 주는 것은? | S가 +6에서 −2까지 환원돼요. 염화물은 이렇게 못 해요.
c15 | Down Group 2, which trend is correct for the hydroxides and the sulfates? | Hydroxides become more soluble and sulfates less soluble ; Hydroxides become less soluble and sulfates more soluble ; Both become more soluble ; Both become less soluble | 2족 아래로 갈수록 용해도는? | Ba(OH)₂는 잘 녹고 BaSO₄는 안 녹아요.
c6 | A thermometer reads to ±0.5 °C. A temperature rise is found from two readings, 20.0 °C and 28.0 °C. What is the percentage uncertainty in the rise? | 12.5% ; 6.25% ; 1.8% ; 2.5% | 온도 변화의 백분율 불확도는? | 두 번 읽어 ±1.0, 1.0 ÷ 8.0 = 12.5%예요.
c6 | Titres are 24.90, 23.45, 23.50 and 23.40 cm³. Which mean should be used? | 23.45 cm³ ; 23.81 cm³ ; 24.18 cm³ ; 23.40 cm³ | 써야 하는 평균은? | 24.90은 어림 적정이라 빼요. 나머지 셋은 0.10 안에 모여요.
c6 | Results from one student are very close together but far from the accepted value. What is the best description? | Precise but not accurate, so a systematic error is likely ; Accurate but not precise, so a random error is likely ; Neither precise nor accurate, so the method is random ; Both precise and accurate, so no change is needed | 값끼리는 가깝지만 참값에서 멀어요. | 정밀하지만 정확하지 않아요. 되풀이해도 안 고쳐져요.
c7 | ΔHf: CO₂ −394, H₂O −286, C₃H₈ −104 (kJ mol⁻¹). What is ΔH for the combustion of one mole of propane? C₃H₈ + 5O₂ → 3CO₂ + 4H₂O | −2222 kJ mol⁻¹ ; −2430 kJ mol⁻¹ ; −576 kJ mol⁻¹ ; +2222 kJ mol⁻¹ | 프로페인의 연소 엔탈피는? | 3(−394) + 4(−286) − (−104) = −2222예요.
c7 | A combustion experiment gives −890 kJ mol⁻¹, but the data book value is −1367. Which reason does NOT explain the difference? | Some of the fuel evaporated after the final weighing ; Heat was lost to the air and to the beaker ; The fuel burned incompletely and formed soot ; The student calculated the moles using all the fuel in the burner | 차이를 설명하지 못하는 것은? | 마지막 무게를 잰 뒤에 날아간 연료는 결과를 바꾸지 않아요.
c7 | Using mean bond enthalpies, ΔH for H₂ + Cl₂ → 2HCl is worked out with H–H 436, Cl–Cl 242 and H–Cl 431 kJ mol⁻¹. What is it? | −184 kJ mol⁻¹ ; +184 kJ mol⁻¹ ; +247 kJ mol⁻¹ ; −1540 kJ mol⁻¹ | ΔH는? | 끊기 678 − 만들기 862 = −184예요.
c8 | Doubling [A] doubles the rate. Doubling both [A] and [B] makes the rate eight times larger. What is the rate equation? | rate = k[A][B]² ; rate = k[A]²[B] ; rate = k[A][B]³ ; rate = k[A]²[B]² | 속도식은? | A가 2배, 남은 4배가 B라서 B는 2차예요.
c8 | A small rise in temperature greatly increases the rate. What is the main reason? | Many more molecules have at least the activation energy ; Molecules collide much more often than before ; The activation energy becomes much lower ; The molecules have more mass at higher temperature | 온도가 조금 올라도 크게 빨라지는 까닭은? | 충돌 횟수는 조금만 늘어요. 활성화 에너지를 넘는 비율이 크게 늘어요.
c8 | The mechanism is: step 1, NO₂ + NO₂ → NO₃ + NO (slow), and step 2, NO₃ + CO → NO₂ + CO₂ (fast). Which rate equation fits? | rate = k[NO₂]² ; rate = k[NO₂][CO] ; rate = k[NO₃][CO] ; rate = k[NO₂]²[CO] | 이 메커니즘에 맞는 속도식은? | 느린 단계에 들어가는 것만 나와요. CO는 뒤에 나와요.
c9 | 1.0 mol of N₂O₄ is placed in a 2.0 dm³ flask. At equilibrium 0.40 mol of NO₂ has formed: N₂O₄ ⇌ 2NO₂. What is Kc? | 0.10 mol dm⁻³ ; 0.20 mol dm⁻³ ; 0.50 mol dm⁻³ ; 0.040 mol dm⁻³ | Kc는? | N₂O₄ 0.80 mol → 0.40, NO₂ → 0.20. 0.20² ÷ 0.40 = 0.10이에요.
c9 | For an exothermic gas reaction, the temperature is raised and a catalyst is added. What happens to Kc and to the time needed to reach equilibrium? | Kc falls and the time becomes shorter ; Kc rises and the time becomes shorter ; Kc falls and the time becomes longer ; Kc does not change and the time becomes shorter | 온도를 올리고 촉매도 넣으면? | Kc는 온도만 바꿔요. 발열이라 줄고, 둘 다 빨라지게 해요.
c9 | In CO + 2H₂ ⇌ CH₃OH, the pressure is doubled by halving the volume. Which statement is correct? | The yield of CH₃OH rises, but Kc does not change ; The yield of CH₃OH rises, and Kc rises ; The yield of CH₃OH falls, but Kc does not change ; Nothing changes, because all are gases | 압력을 두 배로 하면? | 기체 분자가 적은 오른쪽으로 가지만 온도가 같으니 Kc는 그대로예요.
c10 | 25 cm³ of 0.10 mol dm⁻³ HCl is mixed with 15 cm³ of 0.10 mol dm⁻³ NaOH. What is the pH? | 1.60 ; 1.40 ; 2.00 ; 3.00 | 섞은 뒤 pH는? | 남은 H⁺ 0.0010 mol ÷ 0.040 dm³ = 0.025, pH 1.60이에요.
c10 | Solution X has a pH of 3 and solution Y has a pH of 5. Which statement must be correct? | [H⁺] in X is 100 times greater than in Y ; X is a stronger acid than Y ; X is 2 times more concentrated than Y ; X needs 100 times more alkali to neutralise it | 반드시 맞는 말은? | pH는 [H⁺]만 말해 줘요. 산의 세기나 농도는 따로예요.
c10 | A weak acid (pKa 4.8) is titrated with a strong base. Which indicator is suitable? | Phenolphthalein (8.3–10.0) ; Methyl orange (3.1–4.4) ; Bromophenol blue (3.0–4.6) ; Any indicator, because pH 7 is reached | 알맞은 지시약은? | 당량점이 염기성 쪽이라 8~10에서 바뀌는 것이 맞아요.
c16 | E°: Ag⁺/Ag +0.80 V, Fe³⁺/Fe²⁺ +0.77 V, Zn²⁺/Zn −0.76 V. Which reaction is feasible? | Zn reduces Fe³⁺ to Fe²⁺ ; Fe²⁺ reduces Zn²⁺ to Zn ; Ag reduces Zn²⁺ to Zn ; Ag reduces Fe³⁺ to Fe²⁺ | 일어날 수 있는 반응은? | +0.77 − (−0.76)은 양수예요. Ag와 Fe³⁺는 −0.03이라 안 돼요.
c16 | A current of 2.0 A flows for 965 s through molten CaCl₂. What mass of calcium forms? (Ca = 40, F = 96 500 C mol⁻¹) | 0.40 g ; 0.80 g ; 0.20 g ; 1.6 g | 칼슘의 질량은? | 1,930 C = 0.020 mol e⁻. Ca²⁺은 둘이 필요해 0.010 mol, 0.40 g이에요.
c16 | In an operating Zn/Cu cell, the zinc electrode becomes lighter. Which statement is correct? | Zinc is oxidised at the anode, which is the negative electrode ; Zinc is reduced at the cathode, which is the negative electrode ; Zinc is oxidised at the cathode, which is the positive electrode ; Electrons flow through the salt bridge to the copper | 아연이 가벼워질 때 맞는 말은? | 전지에서는 산화가 일어나는 전극(anode)이 −극이에요.
c11 | How many structural isomers have the formula C₅H₁₂? | 3 ; 2 ; 5 ; 4 | C₅H₁₂의 구조 이성질체 수는? | 펜테인, 2-메틸뷰테인, 2,2-다이메틸프로페인이에요.
c11 | Propene reacts with HBr. Why is 2-bromopropane the main product? | The secondary carbocation is more stable than the primary one ; The primary carbocation is more stable than the secondary one ; Bromine always attacks the carbon with the most hydrogens ; The product with the lower mass forms first | 2-브로모프로페인이 많이 생기는 까닭은? | 알킬기가 전자를 밀어 2차가 더 안정해요.
c11 | In the reaction of methane with chlorine, which step is a propagation step? | •CH₃ + Cl₂ → CH₃Cl + Cl• ; Cl₂ → 2Cl• ; •CH₃ + Cl• → CH₃Cl ; •CH₃ + •CH₃ → C₂H₆ | 전파 단계는? | 라디칼 하나가 들어가고 하나가 나와요.
c17 | 1-chlorobutane, 1-bromobutane and 1-iodobutane are warmed with aqueous AgNO₃. Which precipitate appears first, and why? | Yellow, because the C–I bond is the weakest ; White, because the C–Cl bond is the most polar ; Cream, because the C–Br bond is the longest ; White, because the C–Cl bond is the weakest | 가장 먼저 생기는 앙금은? | 극성보다 결합의 세기가 속도를 정해요.
c17 | 2-bromobutane is heated with ethanolic NaOH. How many different alkenes, including stereoisomers, can form? | 3 ; 1 ; 2 ; 4 | 생길 수 있는 알켄의 수는? | but-1-ene, E-but-2-ene, Z-but-2-ene이에요.
c17 | Which curly arrow starts the reaction of OH⁻ with bromoethane? | From a lone pair on oxygen to the carbon joined to bromine ; From the carbon joined to bromine to the oxygen ; From the C–Br bond to the carbon atom ; From a lone pair on bromine to the oxygen | 첫 굽은 화살표는? | 화살표는 전자쌍에서 출발해 전자가 모자란 탄소로 가요.
c12 | An alcohol C₄H₁₀O is refluxed with acidified dichromate. The product does not react with Na₂CO₃ or with Fehling’s solution. What is the alcohol? | Butan-2-ol ; Butan-1-ol ; 2-methylpropan-2-ol ; 2-methylpropan-1-ol | 이 알코올은? | 산도 알데하이드도 아니면 케톤이에요. 2차 알코올이고, 3차는 아예 반응하지 않아요.
c12 | Ethanoic acid (0.50 mol) and ethanol (0.50 mol) give 22 g of ethyl ethanoate (Mr 88). What is the percentage yield? | 50% ; 25% ; 44% ; 88% | 수득률은? | 22 ÷ 88 = 0.25 mol, 최대 0.50 mol의 절반이에요.
c12 | Why is ethanal distilled off as it forms when ethanol is oxidised? | To stop it being oxidised further to ethanoic acid ; To stop it turning back into ethanol ; To make the dichromate change colour faster ; To remove the water that is formed | 에탄알을 바로 증류하는 까닭은? | 그대로 두면 카복실산까지 가요.
c18 | A compound C₃H₆O₂ has a broad IR peak at 2500–3300 cm⁻¹ and a triplet, a quartet and a singlet in its ¹H NMR spectrum. What is it? | Propanoic acid ; Methyl ethanoate ; Ethyl methanoate ; Hydroxypropanone | 이 물질은? | 넓은 봉우리는 산의 O–H. CH₃(3중), CH₂(4중), COOH(1중)예요.
c18 | The mass spectrum of a compound has M⁺ and M + 2 peaks of almost equal height. What does the molecule contain? | One bromine atom ; One chlorine atom ; Two chlorine atoms ; One iodine atom | M과 M + 2의 높이가 거의 같으면? | ⁷⁹Br과 ⁸¹Br이 거의 1 : 1이에요. 염소 하나면 3 : 1이에요.
c18 | How many peaks are in the ¹³C NMR spectrum of propan-2-ol? | 2 ; 3 ; 1 ; 4 | 탄소 NMR 봉우리 수는? | 양 끝의 CH₃ 두 개가 같은 환경이에요.
bi1 | A polypeptide of 120 amino acids is completely hydrolysed. How many water molecules are used? | 119 ; 120 ; 121 ; 240 | 쓰이는 물 분자의 수는? | 펩타이드 결합이 119개예요.
bi1 | A solution gives a green colour with Benedict’s test. After it is boiled with acid and neutralised, a new Benedict’s test gives brick-red. What does the solution contain? | A little reducing sugar and some non-reducing sugar ; Only non-reducing sugar, such as sucrose ; Only a large amount of reducing sugar ; Starch and protein, but no sugar | 이 용액에 들어 있는 것은? | 처음에 초록이라 환원당이 조금, 가수분해 뒤 늘었으니 비환원당도 있어요.
bi1 | Which change would most reduce the melting point of a triglyceride? | Adding C=C double bonds to its fatty acids ; Making its fatty acids longer and saturated ; Replacing glycerol with a phosphate group ; Removing water during condensation | 녹는점을 가장 낮추는 것은? | 이중결합에서 꺾여 촘촘히 쌓이지 못해요.
bi15 | In a double-stranded DNA molecule 22% of the bases are guanine. The molecule has 5000 base pairs. How many adenine bases does it have? | 2800 ; 1400 ; 2200 ; 5600 | 아데닌의 수는? | G + C = 44%, A = 28%. 염기는 10,000개라서 2,800이에요.
bi15 | Sweat cools the skin although only a little water evaporates. Which property of water explains this? | A high latent heat of vaporisation ; A high specific heat capacity ; Strong cohesion between molecules ; Its ability to dissolve ions | 땀이 조금만 증발해도 시원한 까닭은? | 증발할 때 열을 많이 가져가요. 비열은 온도가 잘 안 변하는 성질이에요.
bi15 | Which feature allows DNA, but not mRNA, to store information safely for a long time? | Two strands with bases protected inside and paired ; One strand that can fold back on itself ; The sugar ribose with an extra oxygen atom ; The base uracil in place of thymine | DNA가 정보를 안전하게 오래 두는 까닭은? | 두 가닥이라 염기가 안쪽에 있고, 한쪽이 상하면 다른 쪽을 보고 고쳐요.
bi2 | An enzyme’s rate is 12 units at 20 °C and 25 units at 30 °C. What is Q₁₀, and what would you expect at 60 °C? | About 2.1, and a much lower rate if the enzyme denatures ; About 2.1, and a rate of about 200 units for certain ; About 0.5, and a higher rate because of kinetic energy ; About 13, and no change in the rate | Q₁₀과 60 °C에서의 예상은? | 25 ÷ 12 ≈ 2.1. 높은 온도에서는 모양이 망가져 규칙이 깨져요.
bi2 | An inhibitor lowers the rate at low substrate concentration, but the maximum rate is still reached. Which statement is correct? | It competes for the active site, so Km appears to rise ; It binds to another site, so Vmax falls ; It denatures the enzyme, so Vmax falls ; It competes for the active site, so Vmax falls | 이 저해제는? | Vmax가 같으면 경쟁적이에요. 기질이 많으면 이겨 내요.
bi2 | Why does a small change in pH reduce the rate of an enzyme reaction? | It changes charges on R groups, so the active site binds less well ; It breaks peptide bonds, so the primary structure changes ; It lowers the kinetic energy of the substrate molecules ; It raises the number of enzyme–substrate complexes | pH가 조금 바뀌면 느려지는 까닭은? | 이온결합과 수소결합이 흔들려요. 펩타이드 결합은 안 끊어져요.
bi3 | A cell has many ribosomes on ER, a large Golgi apparatus and many vesicles near its membrane. What is its most likely function? | Secreting a protein such as an antibody ; Storing a lipid such as cholesterol ; Contracting to move part of the body ; Absorbing glucose by active transport | 이 세포가 하는 일은? | 만들고(RER) 포장하고(골지) 내보내요(소포).
bi3 | Penicillin stops cross-links forming in bacterial cell walls. Why does it not harm human cells or viruses? | Neither has a cell wall made of peptidoglycan ; Both have a cell wall made of cellulose ; Both have enzymes that break down penicillin ; Neither has any genetic material | 페니실린이 사람 세포와 바이러스에 안 듣는 까닭은? | 펩티도글리칸 벽이 없어요.
bi3 | A drawing of a mitochondrion is 45 mm long. The real length is 3 µm. What is the magnification? | × 15 000 ; × 1 500 ; × 135 ; × 150 000 | 배율은? | 45,000 µm ÷ 3 µm = 15,000이에요.
bi16 | At × 400, 20 eyepiece units equal 50 µm. A cell covers 14 units. The lens is changed to × 100 and the cell now covers 3.5 units. What is its real length? | 35 µm ; 8.75 µm ; 140 µm ; 50 µm | 세포의 실제 길이는? | 한 눈금 2.5 µm × 14 = 35. 배율을 바꿔도 실제 길이는 같아요.
bi16 | Which microscope is best for studying the movement of living Amoeba? | A light microscope, because the specimen can be alive ; A TEM, because its resolution is the highest ; An SEM, because it gives a 3D image ; A TEM, because the specimen is in a vacuum | 살아 있는 아메바의 움직임을 보려면? | 전자현미경은 진공이라 살아 있는 것을 못 봐요.
bi16 | During cell fractionation the buffer is ice-cold. What is the reason? | To slow enzymes that could break down the organelles ; To stop water moving into the organelles by osmosis ; To keep the pH constant so proteins are not denatured ; To make the organelles heavier so they sink | 용액을 차갑게 하는 까닭은? | 차갑게는 효소, 등장액은 삼투, 완충액은 pH예요.
bi4 | Cell P has a water potential of −600 kPa, Q −400 kPa and R −900 kPa. They touch each other. Which way does water move? | From Q to P, from P to R and from Q to R ; From R to P, from P to Q and from R to Q ; From P to Q, and from P to R ; From Q to P only, because P is in the middle | 물은 어디로 움직일까요? | 덜 음수인 쪽(−400)에서 더 음수인 쪽으로 가요.
bi4 | The uptake of an ion by root cells stops when cyanide is added, although the ion is more concentrated outside. What does this suggest? | Uptake depends on ATP from respiration ; Uptake is by simple diffusion through the bilayer ; The ion moves only down its concentration gradient ; Cyanide blocks the pores of the cell wall | 시안화물을 넣으니 흡수가 멈췄어요. | 호흡이 멈춰 ATP가 없어지면 멈추니 능동적인 과정이에요.
bi4 | The rate of uptake of glucose into a cell levels off as the outside concentration rises. What is the best explanation? | All the carrier proteins are occupied ; The phospholipid bilayer has become thicker ; The glucose has reached equilibrium with the cell ; The cell has no more ATP for simple diffusion | 포도당 흡수가 더 안 빨라지는 까닭은? | 운반 단백질이 꽉 찼어요. 단순 확산이면 계속 늘어요.
bi5 | A cell has 24 chromosomes. How many DNA molecules are there in the cell just before mitosis begins, and how many chromosomes in each daughter cell? | 48 and 24 ; 24 and 24 ; 48 and 12 ; 24 and 12 | 분열 직전의 DNA 분자 수와 딸세포의 염색체 수는? | S기에 두 배가 돼요. 유사분열은 수를 그대로 지켜요.
bi5 | DNA with only ¹⁵N is copied for two generations in ¹⁴N. What percentage of the molecules contain some ¹⁵N? | 50% ; 25% ; 100% ; 75% | ¹⁵N이 든 분자의 비율은? | 네 분자 가운데 두 개에 옛 가닥이 하나씩 있어요.
bi5 | In 200 root-tip cells, 12 are in prophase, 6 in metaphase, 2 in anaphase and 4 in telophase. The cell cycle lasts 20 hours. About how long does prophase last? | 72 minutes ; 12 minutes ; 144 minutes ; 60 minutes | 전기는 얼마나 걸릴까요? | 12 ÷ 200 × 20 × 60 = 72분이에요.
bi6 | A gene mutation changes a codon from UAC to UAA. What is the most likely effect? | The polypeptide is shorter, because UAA is a stop codon ; The polypeptide is longer, because UAA is a start codon ; One amino acid changes and the rest stay the same ; Nothing changes, because the code is degenerate | UAC가 UAA로 바뀌면? | 종결 코돈이 일찍 나와요.
bi6 | A mature mRNA has 900 bases, including the start and stop codons but no untranslated regions. How many amino acids are in the polypeptide made? | 299 ; 300 ; 900 ; 298 | 아미노산의 수는? | 코돈 300개 가운데 종결 코돈은 아미노산이 없어요. 시작 코돈은 메싸이오닌이에요.
bi6 | One base is deleted near the start of a gene. Why is this usually worse than a substitution? | Every codon after the deletion is read differently ; Only one codon after the deletion is changed ; The gene can no longer be transcribed at all ; The deletion always removes a whole amino acid | 염기 하나가 빠지면 더 나쁜 까닭은? | 읽는 틀이 밀려요.
bi7 | A plant is moved from light to darkness. What happens at once to the amounts of GP and RuBP? | GP rises and RuBP falls ; GP falls and RuBP rises ; Both GP and RuBP rise ; Both GP and RuBP fall | 어두워지면 GP와 RuBP는? | ATP와 환원된 NADP가 없어 GP를 못 쓰고, RuBP는 계속 CO₂와 붙어 줄어요.
bi7 | At low light a plant takes up no CO₂ and gives out none. What does this mean? | The rates of photosynthesis and respiration are equal ; Neither photosynthesis nor respiration takes place ; Photosynthesis has stopped, but respiration continues ; Respiration has stopped, but photosynthesis continues | CO₂의 드나듦이 0이면? | 보상점이에요. 둘 다 일어나는데 크기가 같아요.
bi7 | Rate against light intensity levels off at 20 °C with 0.04% CO₂. At 30 °C it levels off at the same height. What is limiting the rate at the plateau? | Carbon dioxide concentration ; Light intensity ; Temperature ; The amount of water | 평평한 부분에서 속도를 막는 것은? | 빛도 온도도 올려 봐야 그대로니 CO₂예요.
bi8 | A seed takes in 6.0 cm³ of O₂ and gives out 4.2 cm³ of CO₂ in the same time. What is the RQ, and what is it mainly respiring? | 0.7, mainly lipid ; 1.4, mainly lipid ; 0.7, mainly carbohydrate ; 1.0, mainly carbohydrate | RQ와 주된 기질은? | 4.2 ÷ 6.0 = 0.7이에요.
bi8 | A poison allows H⁺ ions to pass freely through the inner mitochondrial membrane. What happens? | Oxygen is still used, but much less ATP is made ; Oxygen use stops, but the same ATP is made ; Glycolysis stops, because it needs the H⁺ gradient ; More ATP is made, because H⁺ moves faster | H⁺이 막을 마음대로 지나가면? | 기울기가 없어져 ATP 합성효소가 못 돌아요. 전자 전달은 계속돼요.
bi8 | Why does lactate form in muscle cells during hard exercise? | It regenerates NAD so that glycolysis can continue ; It provides extra oxygen for the electron transport chain ; It releases more ATP than aerobic respiration ; It removes glucose that could damage the cells | 젖산이 생기는 까닭은? | 피루브산이 수소를 받아 NAD를 돌려줘요.
bi9 | A person breathes 12 times a minute with a tidal volume of 0.5 dm³. During exercise these become 24 and 1.5 dm³. By what factor does the ventilation rate rise? | 6 ; 3 ; 2 ; 5 | 환기량은 몇 배가 될까요? | 6에서 36 dm³ min⁻¹이에요.
bi9 | Carbon dioxide levels rise in active muscle. Which statement is correct? | The curve shifts right, so more oxygen is released at the same pO₂ ; The curve shifts left, so more oxygen is released at the same pO₂ ; The curve shifts right, so haemoglobin holds more oxygen ; The curve does not move, because pO₂ is what matters | CO₂가 늘면 산소 해리 곡선은? | 보어 효과예요. 친화도가 낮아져 산소를 더 내줘요.
bi9 | In fish gills, blood flows in the opposite direction to water. What is the advantage? | A diffusion gradient is kept along the whole gill ; Blood and water reach the same concentration quickly ; Water does not need to be pumped over the gills ; Blood can flow without any pressure | 역류의 좋은 점은? | 끝까지 물 쪽 산소가 조금 더 많아요. 같은 방향이면 절반에서 멈춰요.
bi17 | The cardiac output is 6.0 dm³ min⁻¹ and the heart rate is 75 bpm. What is the stroke volume? | 80 cm³ ; 450 cm³ ; 12.5 cm³ ; 81 cm³ | 1회 박출량은? | 6,000 ÷ 75 = 80이에요.
bi17 | Pressure in the left ventricle rises above that in the aorta. What happens next? | The semilunar valve opens and blood enters the aorta ; The atrioventricular valve opens and blood enters the atrium ; The semilunar valve closes and the ventricle fills ; The atria contract and push blood into the aorta | 좌심실의 압력이 대동맥보다 높아지면? | 판막은 압력 차이로 열려요.
bi17 | Why does tissue fluid form at the arterial end of a capillary? | Hydrostatic pressure is greater than the pull from plasma proteins ; Plasma proteins leave the blood and pull water out ; The water potential of the blood is higher than anywhere else ; The capillary wall contracts and pumps the fluid out | 동맥 쪽 끝에서 조직액이 생기는 까닭은? | 밀어내는 힘이 삼투로 당기는 힘보다 커요.
bi18 | A plant is given a chemical that stops respiration in its roots. Which process is affected first? | Active uptake of mineral ions into the root ; Evaporation of water from the leaves ; Cohesion between water molecules in the xylem ; Diffusion of CO₂ into the leaf | 뿌리의 호흡을 멈추면 먼저 영향을 받는 것은? | 나머지는 ATP가 필요 없어요.
bi18 | Radioactive CO₂ is given to one leaf. Later, radioactivity is found in the roots and in the growing shoot tip. What does this show? | Sugars move up and down the plant in the phloem ; Sugars move only downwards in the xylem ; CO₂ gas moves through the stem in the xylem ; Roots absorb the CO₂ from the soil | 뿌리와 줄기 끝에서 방사능이 나왔어요. | 체관은 공급하는 곳에서 쓰는 곳으로, 양쪽으로 가요.
bi18 | Which conditions give the fastest rate of transpiration? | Warm, dry, windy and bright ; Warm, humid, still and bright ; Cool, dry, windy and dark ; Cool, humid, still and dark | 증산이 가장 빠른 조건은? | 네 가지 모두 수증기의 기울기나 기공을 도와요.
bi10 | A drug blocks sodium channels in an axon. What is the effect? | No action potential forms, because the membrane cannot depolarise ; The action potential lasts longer, because Na⁺ stays inside ; The resting potential becomes 0 mV at once ; More neurotransmitter is released at the synapse | 나트륨 통로를 막으면? | Na⁺이 못 들어와 탈분극이 안 돼요. 국소 마취가 이 원리예요.
bi10 | A strong stimulus and a weak stimulus both reach the threshold. How does the brain tell the difference? | The strong stimulus gives a higher frequency of impulses ; The strong stimulus gives larger action potentials ; The strong stimulus gives faster action potentials ; The strong stimulus uses a different neurotransmitter | 센 자극과 약한 자극을 어떻게 구별할까요? | 활동전위의 크기는 같아요. 횟수가 달라요.
bi10 | Light shines on a shoot from one side. Which explanation of the bending is correct? | IAA collects on the shaded side, where cells elongate more ; IAA collects on the lit side, where cells elongate more ; IAA is destroyed on the shaded side, where cells shrink ; Cells on the lit side divide faster because of the light | 빛 쪽으로 굽는 까닭은? | 그늘 쪽 세포가 더 길어져서 빛 쪽으로 기울어요.
bi11 | An organism has 2n = 8. Ignoring crossing over, how many different combinations of chromosomes can its gametes have? | 16 ; 8 ; 4 ; 256 | 생식세포의 염색체 조합 수는? | n = 4, 2⁴ = 16이에요.
bi11 | A contraceptive pill keeps progesterone and oestrogen high. How does it prevent pregnancy? | It inhibits FSH and LH, so ovulation does not occur ; It stimulates FSH and LH, so ovulation is early ; It breaks down the zygote after fertilisation ; It stops the corpus luteum from making LH | 피임약의 원리는? | 음성 되먹임으로 뇌하수체 호르몬을 눌러요.
bi11 | At which stage are homologous chromosomes separated? | Anaphase I of meiosis ; Anaphase II of meiosis ; Metaphase of mitosis ; Prophase I of meiosis | 상동 염색체가 나뉘는 때는? | 2분열 후기에는 염색분체가 나뉘어요.
bi19 | A flower’s pollen is ready before its stigma. What is the main advantage? | It reduces self-pollination and increases variation ; It increases self-pollination and saves energy ; It allows seeds to form without fertilisation ; It makes the flower attract insects for longer | 꽃가루가 먼저 익는 것의 좋은 점은? | 같은 꽃 안에서 수정되는 것을 줄여요.
bi19 | A pollen grain delivers two male nuclei to an ovule. What forms from each? | One forms the zygote and the other the endosperm ; Both form zygotes, so two embryos grow ; One forms the fruit and the other the seed coat ; One forms the embryo and the other the ovary wall | 정핵 두 개는 각각 무엇이 될까요? | 중복 수정이에요. 배젖은 3n이에요.
bi19 | Seeds of one species germinate only after they pass through a bird’s gut. What is the most likely reason? | The gut weakens the hard seed coat, so water can enter ; The gut supplies light that starts photosynthesis ; The gut removes the endosperm, so growth is faster ; The gut fertilises the seeds before they are dropped | 새의 장을 지나야 싹트는 까닭은? | 단단한 껍질 때문에 물과 산소가 못 들어가던 거예요.
bi12 | A person has glucose in the urine although the glomerulus is healthy. Which part is most likely unable to cope? | The proximal convoluted tubule ; The loop of Henle ; The collecting duct ; The Bowman’s capsule | 오줌에 포도당이 있으면? | 포도당은 근위세뇨관에서 모두 되돌려져요. 운반체가 모자라면 남아요.
bi12 | After a long run without water, which set of changes occurs? | More ADH, more aquaporins and less urine ; Less ADH, fewer aquaporins and less urine ; More ADH, fewer aquaporins and more urine ; Less ADH, more aquaporins and more urine | 물 없이 오래 달린 뒤에는? | 혈액의 물 퍼텐셜이 낮아져 ADH가 늘어요.
bi12 | The kidneys filter 180 dm³ a day and produce 1.8 dm³ of urine. What percentage of the filtrate is reabsorbed? | 99% ; 1% ; 90% ; 98.2% | 재흡수되는 비율은? | (180 − 1.8) ÷ 180 = 99%예요.
bi13 | A colour-blind man and a woman who is not a carrier have children. Which statement is correct? | All daughters are carriers and no sons are colour-blind ; All sons are colour-blind and no daughters are carriers ; Half of the sons are colour-blind ; Half of the daughters are colour-blind | 자녀에 대해 맞는 말은? | X 연관이에요. 아버지의 X는 딸에게만 가요.
bi13 | Assume Hardy–Weinberg equilibrium at a two-allele locus with complete dominance. In a population, 9% of people show a recessive condition. What percentage are carriers? | 42% ; 91% ; 21% ; 49% | 두 대립유전자와 완전 우성, 하디·바인베르크 평형을 가정해요. 이형접합자의 비율은? | q = 0.3, p = 0.7, 2pq = 0.42예요.
bi13 | Two plants heterozygous for two unlinked genes are crossed and give 320 offspring. How many are expected to show both recessive features? | 20 ; 60 ; 80 ; 180 | 두 형질 모두 열성인 자손의 수는? | 1/16 × 320 = 20이에요.
bi20 | A few birds are blown to an island and start a new population. A rare allele becomes common there. What is this called? | The founder effect ; Stabilising selection ; Convergent evolution ; Gene flow | 드문 대립유전자가 흔해진 까닭은? | 처음 온 몇 마리의 유전자가 전체를 대표하게 돼요.
bi20 | Babies with very low or very high birth mass survive less often. What happens to the range of birth mass over time? | It becomes narrower, because of stabilising selection ; It becomes wider, because of disruptive selection ; Its mean rises, because of directional selection ; It does not change, because mutation stops | 출생 몸무게의 범위는? | 양 끝이 불리하면 가운데로 모여요.
bi20 | Site A has 100 plants of one species and 5 of each of four others. Site B has 24 of each of five species. Both have 5 species. Which is more diverse, and why? | B, because the species are more evenly spread ; A, because it has one very successful species ; They are the same, because both have 5 species ; A, because it has fewer plants of rare species | 어느 쪽이 더 다양할까요? | 종 수가 같아도 고르게 있을수록 다양성 지수가 커요.
bi21 | A χ² value is 3.2 with 1 degree of freedom. The critical value at p = 0.05 is 3.84. What should be concluded? | The difference could be due to chance, so keep the null hypothesis ; The difference is significant, so reject the null hypothesis ; The null hypothesis has been proved to be true ; The sample was too large for the test | 어떻게 결론을 내릴까요? | 임계값보다 작으면 버리지 못해요. 증명된 것은 아니에요.
bi21 | Two groups of plants are compared, but the first group also receives more water. What is the main problem? | Any difference could be caused by the water ; The sample cannot be measured accurately ; The dependent variable has not been measured ; The null hypothesis cannot be written | 이 실험의 가장 큰 문제는? | 통제하지 않은 변인이 섞였어요.
bi21 | Which change gives the greatest increase in confidence that a result is reliable? | Using more plants chosen at random in each group ; Using one plant and measuring it more precisely ; Choosing the plants that fit the hypothesis ; Reporting only the highest value from each group | 결과를 더 믿을 수 있게 하는 것은? | 무작위로 많이 뽑아야 우연의 영향이 줄어요.
bi14 | A gene is copied by PCR. How many copies are there after 12 cycles, starting from one DNA molecule? | 4096 ; 24 ; 144 ; 2048 | 12번 뒤 몇 개일까요? | 2¹² = 4096이에요.
bi14 | A human gene is put into bacteria, but the protein made does not work. The gene was cut directly from human DNA. What is the most likely reason? | Bacteria cannot remove the introns from the mRNA ; Bacteria use a different genetic code from humans ; Bacteria have no ribosomes to make proteins ; Human DNA contains uracil, which bacteria destroy | 단백질이 제대로 안 만들어진 까닭은? | 세균은 스플라이싱을 못 해요. 그래서 cDNA를 써요.
bi14 | In gel electrophoresis, fragment X travels further than fragment Y. Which statement is correct? | X is shorter, and both moved towards the positive electrode ; X is longer, and both moved towards the positive electrode ; X is shorter, and both moved towards the negative electrode ; X has a stronger positive charge than Y | 더 멀리 간 조각 X는? | DNA는 음전하라 +극으로 가고, 짧을수록 빨라요.`;
for (const l of T.trim().split('\n')) {
  const [id, q, o, ko, how] = l.split(' | '), u = UNITS.find(x => x.id === id), O = o.split(' ; ');
  if (!u || O.length !== 4 || !how) { console.error('hardmcq', l.slice(0, 80)); continue; }
  if (u.hx === undefined) u.hx = u.q.length; u.q.push([q, ko, O, how]);
}
}

;
/* 과학 서술형 더하기 28개와 그래프가 그려진 수학 문제. HV[id] = r => 문제 (handmore.js와 같은 약속: 부분, 줄 수, 배점은 늘 같다) */
{
const F = (a, b) => `<span class="fr"><i>${a}</i><i>${b}</i></span>`, n = (x, d = 2) => String(+(+x).toFixed(d)).replace('-', '−'), s3 = x => { const t = (+x).toPrecision(3); return (/e/.test(t) ? String(+t) : t).replace('-', '−'); }, P = (u, q, ko, ...c) => ({ u, q, ko, c: c.map(([a, b]) => [1, a, b]) }), H = (s, t, q, ko, ...p) => ({ s, t, q, ko, p });
const tb = (h, ...r) => `<table class="tt"><thead><tr>${h.map(x => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${r.map(x => `<tr>${x.map((y, i) => i ? `<td>${y}</td>` : `<th scope="row">${y}</th>`).join('')}</tr>`).join('')}</tbody></table>`;
const N0 = Object.keys(HV);
Object.assign(HV, {
hc26: r => { const [e, a, b, m] = r.p([['copper', 63, 65, 69], ['gallium', 69, 71, 60], ['chlorine', 35, 37, 75], ['silver', 107, 109, 52]]), R = (a * m + b * (100 - m)) / 100; return H('chem', '동위원소와 이온화 에너지의 흐름', `A sample of ${e} contains ${m}% of an isotope with mass number ${a} and ${100 - m}% of an isotope with mass number ${b}.`, `${e} 시료의 동위원소 비율이에요.`,
  P('c1', 'Define relative atomic mass and calculate it for this sample.', '상대 원자 질량의 뜻을 쓰고 계산하세요.', ['원자 하나의 평균 질량임', 'The average mass of an atom of the element'], ['탄소-12의 1/12과 견줌', 'compared with one twelfth of the mass of a carbon-12 atom.'], ['답', `(${a} × ${m} + ${b} × ${100 - m}) ÷ 100 = ${n(R)}`]),
  P('c1', 'Explain why the two isotopes have the same chemical properties.', '두 동위원소의 화학 성질이 같은 까닭은?', ['전자 배치가 같음', 'They have the same electron configuration.'], ['반응은 전자가 정함', 'Chemical reactions depend on the outer electrons, not on the neutrons.']),
  P('c1', 'Explain why the first ionisation energy generally increases across Period 3 but falls from magnesium to aluminium.', '3주기에서 대체로 커지지만 마그네슘에서 알루미늄으로는 작아지는 까닭은?', ['핵전하가 커짐', 'The nuclear charge increases across the period.'], ['가림 효과는 비슷함', 'Shielding is similar, so the outer electrons are attracted more strongly.'], ['알루미늄의 전자는 3p에 있음', 'The outer electron of aluminium is in a 3p orbital, which is higher in energy than 3s.'])); },
hc27: r => { const [A, sa, aa, ea, B, sb, ab, eb] = r.p([['NH₃', 'trigonal pyramidal', '107°', 'three bonding pairs and one lone pair', 'BF₃', 'trigonal planar', '120°', 'three bonding pairs and no lone pairs'], ['H₂O', 'bent', '104.5°', 'two bonding pairs and two lone pairs', 'CO₂', 'linear', '180°', 'two double bonds and no lone pairs'], ['PCl₃', 'trigonal pyramidal', 'about 107°', 'three bonding pairs and one lone pair', 'CCl₄', 'tetrahedral', '109.5°', 'four bonding pairs and no lone pairs']]); return H('chem', '분자의 모양과 극성', `${A} and ${B} are both simple molecules.`, `${A}와 ${B}는 모두 간단한 분자예요.`,
  P('c2', `State the shape and bond angle of each molecule.`, '두 분자의 모양과 결합각은?', [`${A}`, `${A}: ${sa}, ${aa}`], [`${B}`, `${B}: ${sb}, ${ab}`]),
  P('c2', 'Explain the shapes using electron pair repulsion.', '전자쌍 반발로 모양을 설명하세요.', ['첫 분자의 전자쌍', `${A} has ${ea} around the central atom.`], ['둘째 분자의 전자쌍', `${B} has ${eb} around the central atom.`], ['가장 멀리 떨어지려 함', 'Electron pairs repel each other and get as far apart as possible.'], ['비공유쌍이 더 세게 밈', 'Lone pairs repel more than bonding pairs, so they reduce the bond angle.']),
  P('c2', `Explain why ${A} is polar but ${B} is not.`, `${A}만 극성인 까닭은?`, ['두 분자 모두 결합은 극성임', 'Both molecules contain polar bonds because the atoms differ in electronegativity.'], ['대칭이면 상쇄됨', `${B} is symmetrical, so the dipoles cancel. In ${A} they do not.`])); },
hc28: r => { const [nm, Ma, x] = r.p([['Na₂CO₃', 106, 10], ['CuSO₄', 159.6, 5], ['MgSO₄', 120.4, 7], ['BaCl₂', 208.2, 2]]), k = r.p([.02, .025, .03]), a = Ma * k, w = 18 * x * k, m0 = +(a + w).toFixed(2), an = +a.toFixed(2), wn = +(m0 - an).toFixed(2); return H('chem', '수화물의 화학식 구하기', `A student heats ${m0.toFixed(2)} g of hydrated ${nm}·xH₂O in a crucible until its mass is constant. The anhydrous solid has a mass of ${an.toFixed(2)} g. (Mr of ${nm} = ${Ma}, H₂O = 18.0)`, '수화물을 질량이 변하지 않을 때까지 가열했어요.',
  P('c3', 'Explain why the solid is heated until its mass is constant.', '질량이 일정해질 때까지 가열하는 까닭은?', ['물이 모두 나갔는지 확인', 'This shows that all the water of crystallisation has been removed.']),
  P('c3', 'Calculate the value of x.', 'x를 구하세요.', ['물의 질량', `${m0.toFixed(2)} − ${an.toFixed(2)} = ${wn.toFixed(2)} g`], ['물의 몰수', `${wn.toFixed(2)} ÷ 18.0 = ${s3(wn / 18)} mol`], ['무수염의 몰수', `${an.toFixed(2)} ÷ ${Ma} = ${s3(an / Ma)} mol`], ['비로 x를 구함', `x = ${s3(wn / 18)} ÷ ${s3(an / Ma)} = ${x}`]),
  P('c6', 'State and explain the effect on x if some solid is lost from the crucible during heating.', '가열하다 고체가 튀어 나가면 x는 어떻게 될까요?', ['물이 더 나간 것처럼 보임', 'The loss in mass appears larger, so the calculated moles of water are too high.'], ['x가 커짐', 'The calculated value of x is too large.'])); },
hc29: r => { const p1 = r.p([100, 120, 150]), V1 = r.p([2, 3, 4]), p2 = r.p([200, 240]), V2 = r.p([1, 2]), T = r.p([298, 300]), a = p1 * V1 / 1000 / (8.31 * T) * 1000, t = (p1 * V1 + p2 * V2) / (V1 + V2), q = p1 * V1 / (V1 + V2); return H('chem', '두 플라스크를 이으면', `Flask A (${V1}.0 dm³) contains nitrogen at ${p1} kPa. Flask B (${V2}.0 dm³) contains argon at ${p2} kPa. Both are at ${T} K. (R = 8.31 J K⁻¹ mol⁻¹)`, '온도가 같은 두 플라스크에 기체가 들어 있어요.',
  P('c14', 'Calculate the amount of nitrogen in flask A, in moles.', '플라스크 A의 질소는 몇 몰?', ['단위를 바꿈', `p = ${k(p1 * 1000)} Pa and V = ${V1} × 10⁻³ m³`], ['식에 넣음', `n = ${F('pV', 'RT')} = ${F(p1 * V1, `8.31 × ${T}`)}`], ['답', `${s3(p1 * V1 / 8.31 / T)} mol`]),
  P('c14', 'The flasks are connected and the gases mix at constant temperature. Calculate the partial pressure of nitrogen and the total pressure.', '두 플라스크를 이으면 질소의 부분 압력과 전체 압력은?', ['보일의 법칙', `Total volume = ${V1 + V2} dm³, so p(N₂) = ${p1} × ${V1} ÷ ${V1 + V2} = ${n(q, 1)} kPa`], ['아르곤도 같은 방법', `p(Ar) = ${p2} × ${V2} ÷ ${V1 + V2} = ${n(p2 * V2 / (V1 + V2), 1)} kPa`], ['더함', `Total = ${n(t, 1)} kPa`]),
  P('c14', 'State two conditions under which a real gas behaves most like an ideal gas, and explain one of them.', '실제 기체가 이상 기체에 가까워지는 조건 두 가지와 까닭 하나를 쓰세요.', ['두 조건', 'High temperature and low pressure'], ['까닭', 'At low pressure the molecules are far apart, so their volume and the forces between them are negligible.'])); function k(x) { return String(x).replace(/\B(?=(\d{3})+$)/g, ' '); } },
hc30: r => { const [nm, M] = r.p([['anhydrous sodium carbonate, Na₂CO₃', 106], ['potassium hydrogen phthalate', 204.2], ['ethanedioic acid dihydrate', 126]]), c = r.p([.05, .1, .2]), V = 250, m = c * V / 1000 * M, y = r.p([10, 25]); return H('chem', '표준 용액 만들기', `A student needs ${V} cm³ of a ${n(c)} mol dm⁻³ standard solution of ${nm}. (Mr = ${M})`, `${n(c)} mol dm⁻³ 표준 용액을 만들려고 해요.`,
  P('c4', 'Calculate the mass of solid needed.', '필요한 고체의 질량은?', ['몰수', `${n(c)} × 0.250 = ${n(c * .25, 4)} mol`], ['질량', `${n(c * .25, 4)} × ${M} = ${s3(m)} g`]),
  P('c4', 'Describe how to prepare the solution accurately.', '정확하게 만드는 방법을 쓰세요.', ['무게를 재는 법', 'Weigh the solid in a weighing boat and reweigh the empty boat.'], ['비커에서 녹임', 'Dissolve the solid in a beaker with distilled water and stir.'], ['헹군 물까지 옮김', 'Transfer the solution to a 250 cm³ volumetric flask and add the rinsings from the beaker.'], ['눈금까지 채우고 섞음', 'Add distilled water until the bottom of the meniscus is on the mark, then invert the flask several times.']),
  P('c4', `${y}.0 cm³ of this solution is diluted to 250 cm³. Calculate the new concentration.`, '묽힌 뒤의 농도는?', ['묽힌 배수를 씀', `${n(c)} × ${y} ÷ 250`], ['답', `${s3(c * y / 250)} mol dm⁻³`])); },
hc31: r => { const [m, E, a, b] = r.p([['iodide', 'I₂ + 2e⁻ → 2I⁻', '2I⁻ → I₂ + 2e⁻', '2MnO₄⁻ + 16H⁺ + 10I⁻ → 2Mn²⁺ + 8H₂O + 5I₂'], ['iron(II)', '', 'Fe²⁺ → Fe³⁺ + e⁻', 'MnO₄⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 4H₂O + 5Fe³⁺'], ['ethanedioate', '', 'C₂O₄²⁻ → 2CO₂ + 2e⁻', '2MnO₄⁻ + 16H⁺ + 5C₂O₄²⁻ → 2Mn²⁺ + 8H₂O + 10CO₂']]), o = { iodide: ['iodine', '−1', '0'], 'iron(II)': ['iron', '+2', '+3'], ethanedioate: ['carbon', '+3', '+4'] }[m]; return H('chem', '산화·환원 식 맞추기', `Acidified manganate(VII) ions, MnO₄⁻, oxidise ${m} ions.`, `산성 과망가니즈산 이온이 ${m} 이온을 산화시켜요.`,
  P('c5', 'State the change in oxidation number of manganese and of ' + o[0] + '.', '두 원소의 산화수 변화는?', ['망가니즈', 'Mn: +7 to +2'], [o[0], `${o[0]}: ${o[1]} to ${o[2]}`]),
  P('c5', 'Write the half-equation for the reduction of MnO₄⁻ in acid.', 'MnO₄⁻이 환원되는 반쪽 반응식을 쓰세요.', ['물질이 맞음', 'MnO₄⁻ and H⁺ on the left, Mn²⁺ and H₂O on the right'], ['원자와 전하가 맞음', 'MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O']),
  P('c5', `Write the half-equation for the oxidation of ${m} ions and combine the two into an overall equation.`, '산화 반쪽 반응식을 쓰고 전체 식을 만드세요.', ['산화 반쪽 반응', a], ['전자 수를 맞춤', 'Multiply the half-equations so that the electrons cancel.'], ['전체 식', b]),
  P('c5', 'Explain why no indicator is needed when MnO₄⁻ is added from a burette.', '지시약이 필요 없는 까닭은?', ['끝점의 색', 'MnO₄⁻ is purple and Mn²⁺ is almost colourless, so the first permanent pink colour shows the end point.'])); },
hc32: r => { const [A, fa, B, fb] = r.p([['calcium', 'brick-red', 'barium', 'apple green'], ['calcium', 'brick-red', 'strontium', 'crimson']]), [X, cx, dx] = r.p([['chloride', 'white', 'dissolves in dilute ammonia'], ['bromide', 'cream', 'dissolves only in concentrated ammonia'], ['iodide', 'yellow', 'does not dissolve in ammonia']]); return H('chem', '2족 원소와 할로젠화물', `A white solid is known to be a ${X} of either ${A} or ${B}.`, `흰 고체는 ${A}나 ${B}의 ${X}예요.`,
  P('c15', `Explain why ${B} reacts more vigorously with water than ${A}.`, `${B}이 물과 더 격렬하게 반응하는 까닭은?`, ['껍질이 더 많음', `${B[0].toUpperCase() + B.slice(1)} atoms have more electron shells, so the outer electrons are further from the nucleus and more shielded.`], ['핵의 인력이 약함', 'The attraction from the nucleus is weaker.'], ['전자를 더 쉽게 잃음', 'Less energy is needed to remove the two outer electrons.']),
  P('c15', `Describe a flame test that would identify the metal, including the results.`, '금속을 알아내는 불꽃 반응을 쓰세요.', ['깨끗한 니크롬선과 진한 염산', 'Clean a nichrome wire in concentrated HCl, dip it into the solid and hold it in a blue flame.'], ['색으로 구별', `${A}: ${fa}. ${B}: ${fb}.`]),
  P('c15', `Describe how to confirm that the solid is a ${X}.`, `${X}인지 확인하는 방법은?`, ['묽은 질산을 먼저 넣음', 'Dissolve the solid and add dilute nitric acid to remove carbonate ions.'], ['질산은과 색', `Add silver nitrate solution. A ${cx} precipitate forms.`], ['암모니아로 확인', `The precipitate ${dx}.`])); },
hc33: r => { const m = r.p([50, 100]), a = r.p([20.5, 21, 19.5]), d = r.p([6.5, 8, 9.5]), u = .5, w = r.p([.5, 1]); return H('chem', '불확도를 줄이기', `A student adds zinc powder to ${m}.0 cm³ of copper(II) sulfate solution in a glass beaker. The temperature rises from ${n(a, 1)} °C to ${n(a + d, 1)} °C. The thermometer has an uncertainty of ±0.5 °C and the measuring cylinder ±${n(w, 1)} cm³.`, '아연을 황산구리 용액에 넣고 온도를 쟀어요.',
  P('c6', 'Calculate the percentage uncertainty in the temperature rise and in the volume.', '온도 변화와 부피의 백분율 불확도는?', ['두 번 읽은 것을 반영', `Two readings: ±1.0 °C, so 1.0 ÷ ${n(d, 1)} × 100 = ${n(100 / d, 1)}%`], ['부피', `${n(w, 1)} ÷ ${m}.0 × 100 = ${n(100 * w / m, 1)}%`]),
  P('c6', 'Suggest which measurement should be improved first, and how.', '어느 측정을 먼저 고쳐야 할까요?', ['온도를 고름', 'The temperature, because it has the larger percentage uncertainty.'], ['방법', 'Use a thermometer with ±0.1 °C divisions, or a more concentrated solution to give a larger rise.']),
  P('c6', 'The value of the enthalpy change found is less exothermic than the accepted value. Name the type of error and suggest two improvements.', '발열이 작게 나왔어요. 오차의 종류와 고칠 점 두 가지는?', ['계통 오차', 'It is a systematic error, because heat is always lost.'], ['단열', 'Use a polystyrene cup with a lid instead of a glass beaker.'], ['냉각 곡선', 'Record the temperature every 30 s and extrapolate the graph back to the time of mixing.'])); },
hc34: r => { const [nm, A, eq, L, R2, u] = r.p([['ethene and hydrogen', 'C₂H₆', 'C₂H₄ + H₂ → C₂H₆', ['C=C 612', 'H–H 436'], ['C–C 348', '2 × C–H 412'], [612 + 436, 348 + 824]], ['hydrogen and bromine', 'HBr', 'H₂ + Br₂ → 2HBr', ['H–H 436', 'Br–Br 193'], ['2 × H–Br 366'], [436 + 193, 732]], ['ethene and steam', 'C₂H₅OH', 'C₂H₄ + H₂O → C₂H₅OH', ['C=C 612', 'O–H 463'], ['C–C 348', 'C–H 412', 'C–O 360'], [612 + 463, 348 + 412 + 360]]]), d = u[0] - u[1]; return H('chem', '결합 엔탈피와 반응', `The equation for the reaction between ${nm} is ${eq}. The mean bond enthalpies in kJ mol⁻¹ are: ${[...L, ...R2].map(x => x.replace('2 × ', '')).join(', ')}.`, '평균 결합 엔탈피로 반응 엔탈피를 구해요.',
  P('c7', 'Define mean bond enthalpy.', '평균 결합 엔탈피의 뜻은?', ['기체 상태의 결합 1몰을 끊는 에너지', 'The energy needed to break one mole of a covalent bond in the gaseous state'], ['여러 화합물의 평균', 'averaged over a range of compounds.']),
  P('c7', 'Calculate the enthalpy change of the reaction.', '반응 엔탈피를 구하세요.', ['끊는 결합', `Bonds broken: ${u[0]} kJ`], ['만드는 결합', `Bonds made: ${u[1]} kJ`], ['끊기 − 만들기', `ΔH = ${u[0]} − ${u[1]} = ${n(d)} kJ mol⁻¹`]),
  P('c7', 'Sketch an energy profile for the reaction, and explain why the value differs from the data book value.', '에너지 그림을 그리고, 자료집의 값과 다른 까닭을 쓰세요.', ['생성물이 더 낮음', 'The products are lower than the reactants, and ΔH is labelled with an arrow pointing down.'], ['활성화 에너지', 'Ea is labelled from the reactants to the top of the curve.'], ['평균값이라 다름', 'Mean values are used, not the exact bond enthalpies in these molecules.'])); },
hc35: r => { const [a, b] = r.p([[298, 308], [300, 310], [293, 303]]), k = r.p([1.8, 2, 2.2]), x = r.p(['hydrogen peroxide', 'an ester', 'a bromoalkane']); return H('chem', '온도와 맥스웰–볼츠만 분포', `The rate of a reaction of ${x} is ${n(k)} times greater at ${b} K than at ${a} K.`, `온도가 ${a} K에서 ${b} K로 오르면 속도가 ${n(k)}배가 돼요.`,
  P('c8', 'Sketch the Maxwell–Boltzmann distribution at both temperatures and label the activation energy.', '두 온도의 분포를 그리고 활성화 에너지를 표시하세요.', ['축', 'Axes: number of molecules (or fraction) against energy, starting at the origin'], ['높은 온도의 봉우리', 'The curve at the higher temperature has a lower peak that is further to the right.'], ['활성화 에너지', 'Ea is the same vertical line for both curves.']),
  P('c8', 'Use your sketch to explain the change in rate.', '그림으로 속도가 빨라지는 까닭을 설명하세요.', ['넓이가 커짐', 'The area under the curve to the right of Ea is much larger at the higher temperature.'], ['유효 충돌이 늘어남', 'More collisions per second have at least the activation energy, so there are more successful collisions.']),
  P('c8', 'Explain how a catalyst increases the rate, and why it does not change the enthalpy change.', '촉매가 속도를 높이는 방법과 엔탈피가 안 바뀌는 까닭은?', ['다른 경로', 'A catalyst provides an alternative route with a lower activation energy.'], ['더 많은 분자가 넘음', 'A larger fraction of molecules can react.'], ['처음과 끝이 같음', 'The energies of the reactants and products do not change.'])); },
hc36: r => { const c = r.p([.1, .12, .15, .2]), V = 25, b = .1, v = c * V / b, [nm, Ka] = r.p([['ethanoic acid', 1.7e-5], ['propanoic acid', 1.3e-5], ['methanoic acid', 1.8e-4]]), h = Math.sqrt(Ka * c), pk = -Math.log10(Ka), kt = Ka * 1e5; return H('chem', '약산의 적정 곡선', `${V}.0 cm³ of ${n(c)} mol dm⁻³ ${nm} is titrated with ${n(b)} mol dm⁻³ sodium hydroxide. Ka = ${n(kt >= 10 ? kt / 10 : kt, 1)} × 10${kt >= 10 ? '⁻⁴' : '⁻⁵'} mol dm⁻³.`, '약산을 강염기로 적정해요.',
  P('c10', 'Calculate the pH of the acid before any alkali is added.', '알칼리를 넣기 전의 pH는?', ['[H⁺]를 구함', `[H⁺] = √(Ka × ${n(c)}) = ${s3(h)} mol dm⁻³`], ['pH', `pH = ${(-Math.log10(h)).toFixed(2)}`]),
  P('c10', 'Calculate the volume of alkali needed at the equivalence point, and state the pH when half of this volume has been added.', '당량점까지 필요한 부피와, 절반을 넣었을 때의 pH는?', ['부피', `${n(c)} × ${V}.0 ÷ ${n(b)} = ${n(v, 1)} cm³`], ['절반에서는 pH = pKa', `[HA] = [A⁻], so pH = pKa = ${pk.toFixed(2)}`]),
  P('c10', 'Sketch the titration curve and choose a suitable indicator, giving a reason.', '적정 곡선을 그리고 알맞은 지시약을 고르세요.', ['완충 구간', `The curve starts at the calculated pH, rises quickly and then slowly (buffer region).`], ['가파른 부분', `There is a steep rise at ${n(v, 1)} cm³ with the equivalence point above pH 7.`], ['지시약과 까닭', 'Phenolphthalein, because it changes colour in the steep part of the curve (about pH 8–10).'])); },
hc37: r => { const [a, m, x, c] = r.p([['methane', 'CH₄', 'chlorine', 'Cl'], ['ethane', 'C₂H₆', 'bromine', 'Br'], ['methane', 'CH₄', 'bromine', 'Br'], ['ethane', 'C₂H₆', 'chlorine', 'Cl']]), R = a === 'methane' ? 'CH₃' : 'C₂H₅', D = a === 'methane' ? 'C₂H₆' : 'C₄H₁₀'; return H('chem', '자유 라디칼 치환', `${a[0].toUpperCase() + a.slice(1)} reacts with ${x} in ultraviolet light.`, `자외선 아래에서 ${a}과 ${x}이 반응해요.`,
  P('c11', 'Write an equation for the initiation step and explain the role of ultraviolet light.', '개시 단계의 식과 자외선의 역할은?', ['식', `${c}₂ → 2${c}•`], ['결합이 똑같이 나뉘어 끊어짐', `The light provides energy to break the ${c}–${c} bond by homolytic fission.`]),
  P('c11', 'Write equations for the two propagation steps.', '전파 단계의 식 두 개를 쓰세요.', ['첫 단계', `${m} + ${c}• → •${R} + H${c}`], ['둘째 단계', `•${R} + ${c}₂ → ${R}${c} + ${c}•`]),
  P('c11', `Explain why a small amount of ${D} is found in the products.`, `생성물에 ${D}이 조금 있는 까닭은?`, ['종결 단계의 식', `•${R} + •${R} → ${D}`], ['두 라디칼이 만남', 'It forms in a termination step, when two radicals combine.']),
  P('c11', 'Explain why this is not a good method for making a single pure product, and suggest one way to improve it.', '한 가지 물질만 얻기 어려운 까닭과 고칠 방법은?', ['치환이 계속됨', 'Further substitution takes place, so a mixture of products forms.'], ['알케인을 많이 넣음', `Use a large excess of ${a}.`])); },
hc38: r => { const [A, B, C] = r.p([['butan-1-ol', 'butan-2-ol', '2-methylpropan-2-ol'], ['propan-1-ol', 'propan-2-ol', '2-methylpropan-2-ol'], ['pentan-1-ol', 'pentan-3-ol', '2-methylbutan-2-ol']]), [ac, ke] = { 'butan-1-ol': ['butanal', 'butanone'], 'propan-1-ol': ['propanal', 'propanone'], 'pentan-1-ol': ['pentanal', 'pentan-3-one'] }[A]; return H('chem', '세 알코올 구별하기', `Three bottles have lost their labels. They contain ${A}, ${B} and ${C}.`, '이름표가 떨어진 병 세 개에 알코올이 들어 있어요.',
  P('c12', 'Classify each alcohol as primary, secondary or tertiary.', '1차, 2차, 3차로 나누세요.', ['1차와 2차', `${A} is primary and ${B} is secondary.`], ['3차', `${C} is tertiary.`]),
  P('c12', 'Describe a test with acidified potassium dichromate(VI) that identifies the tertiary alcohol.', '3차 알코올을 찾는 실험을 쓰세요.', ['조건', 'Warm each alcohol with acidified potassium dichromate(VI).'], ['색 변화', 'The primary and secondary alcohols change it from orange to green.'], ['3차는 그대로', 'The tertiary alcohol gives no change, because its C–OH carbon has no hydrogen atom to lose.']),
  P('c12', 'Describe how to distinguish the other two by testing their oxidation products.', '나머지 둘을 산화 생성물로 구별하는 방법은?', ['생성물을 증류로 모음', `Distil off the products: ${ac} from the primary and ${ke} from the secondary alcohol.`], ['시약', 'Warm each product with Tollens’ reagent (or Fehling’s solution).'], ['결과', `${ac[0].toUpperCase() + ac.slice(1)} gives a silver mirror (or a brick-red precipitate). ${ke[0].toUpperCase() + ke.slice(1)} does not react.`])); },
hc39: r => { const [M, z, A, sl] = r.p([['copper', 2, 63.5, 'Cu²⁺ + 2e⁻ → Cu'], ['silver', 1, 107.9, 'Ag⁺ + e⁻ → Ag'], ['chromium', 3, 52, 'Cr³⁺ + 3e⁻ → Cr']]), I = r.p([.5, 1, 1.5, 2]), t = r.p([20, 30, 40, 60]), Q = I * t * 60, m = Q / 96500 / z * A; return H('chem', '도금할 때 붙는 금속', `A spoon is electroplated with ${M} using a current of ${n(I, 1)} A for ${t} minutes. (F = 96 500 C mol⁻¹, Ar = ${A})`, `숟가락에 ${M}을 도금해요.`,
  P('c16', 'State which electrode the spoon should be, and write the half-equation at its surface.', '숟가락은 어느 전극이고, 표면의 반쪽 반응은?', ['음극(−)', 'The spoon is the cathode (the negative electrode), because metal ions are positive.'], ['식', sl]),
  P('c16', `Calculate the mass of ${M} deposited.`, '붙은 금속의 질량은?', ['전하량', `Q = It = ${n(I, 1)} × ${t * 60} = ${Q} C`], ['전자의 몰수', `${Q} ÷ 96 500 = ${s3(Q / 96500)} mol`], ['금속의 몰수', `÷ ${z} = ${s3(Q / 96500 / z)} mol`], ['질량', `× ${A} = ${s3(m)} g`]),
  P('c16', 'The measured mass is smaller than the calculated mass. Suggest two reasons.', '실제로는 더 적게 붙었어요. 까닭 두 가지는?', ['다른 반응', 'Some of the current was used in another reaction, such as making hydrogen.'], ['금속이 떨어짐', 'Some metal fell off the spoon, or was lost when it was rinsed and dried.'])); },
hi25: r => { const a = r.p([3, 4, 5]); return H('bio', '콜라겐과 헤모글로빈', 'Collagen and haemoglobin are both proteins, but they have very different functions.', '둘 다 단백질이지만 하는 일이 달라요.',
  P('bi1', 'Describe how a dipeptide is formed from two amino acids.', '아미노산 두 개에서 다이펩타이드가 생기는 과정은?', ['축합 반응', 'A condensation reaction removes a molecule of water.'], ['펩타이드 결합', 'A peptide bond forms between the amine group of one amino acid and the carboxyl group of the other.']),
  P('bi1', 'Compare the structures of collagen and haemoglobin.', '두 단백질의 구조를 견주세요.', ['모양', 'Collagen is fibrous, while haemoglobin is globular.'], ['폴리펩타이드의 수', 'Collagen has three polypeptide chains twisted together, while haemoglobin has four.'], ['헴기', 'Haemoglobin contains haem groups with iron, but collagen does not.']),
  P('bi1', 'Explain how each structure suits its function.', '구조가 기능에 어떻게 알맞은지 설명하세요.', ['콜라겐', 'Hydrogen bonds and cross-links between the chains make collagen strong, so it can support tendons and skin.'], ['헤모글로빈의 용해성', 'Haemoglobin has hydrophilic R groups on the outside, so it dissolves in the cytoplasm of red blood cells.'], ['산소 결합', 'Each haem group binds one oxygen molecule, so one haemoglobin carries four.'])); },
hi26: r => { const m = r.p([200, 250, 500]), d = r.p([10, 15, 20]), q = m * 4.2 * d, e = r.p([2, 4, 5]); return H('bio', '물의 성질과 ATP', `${m} g of water in a beaker is warmed by ${d} °C. (Specific heat capacity of water = 4.2 J g⁻¹ °C⁻¹)`, '비커의 물을 데웠어요.',
  P('bi15', 'Calculate the energy transferred to the water, in kJ.', '물이 받은 에너지는 몇 kJ?', ['식', `${m} × 4.2 × ${d}`], ['답', `${q} J = ${n(q / 1000)} kJ`]),
  P('bi15', 'Explain why a high specific heat capacity is useful to aquatic organisms, in terms of hydrogen bonds.', '비열이 큰 것이 물속 생물에게 좋은 까닭을 수소결합으로 설명하세요.', ['수소결합', 'Water molecules are held together by many hydrogen bonds.'], ['에너지가 많이 필요', 'Much energy is needed to break them, so the temperature changes slowly.'], ['생물에게 좋은 점', 'The habitat is stable, so enzymes work at a steady rate.']),
  P('bi15', 'Describe how ATP releases energy, and give two reasons why it is a suitable energy source for cells.', 'ATP가 에너지를 내는 방법과 알맞은 까닭 두 가지는?', ['가수분해', 'ATP is hydrolysed to ADP and inorganic phosphate by ATPase.'], ['적당한 양', 'It releases energy in small, manageable amounts, so little is wasted as heat.'], ['빠르고 다시 만듦', 'The reaction has a single step and is fast, and ATP can be re-formed.'])); },
hi27: r => { const L = r.p([24, 30, 36]), M = r.p([200000, 300000, 150000]), z = L * 1e6 / M; return H('bio', '세균과 바이러스', `An electron micrograph shows a virus that is ${L} mm wide at a magnification of × ${String(M).replace(/\B(?=(\d{3})+$)/g, ' ')}.`, '전자현미경 사진 속 바이러스예요.',
  P('bi3', 'Calculate the actual width of the virus in nanometres.', '바이러스의 실제 너비는 몇 nm?', ['식', `${L} mm ÷ ${M}`], ['답', `${n(z, 0)} nm`]),
  P('bi3', 'Give three differences between a bacterial cell and an animal cell.', '세균과 동물 세포의 차이 세 가지는?', ['핵', 'A bacterium has circular DNA free in the cytoplasm, not in a nucleus.'], ['막으로 싸인 세포소기관', 'It has no membrane-bound organelles, such as mitochondria.'], ['세포벽이나 리보솜', 'It has a peptidoglycan cell wall and smaller (70S) ribosomes.']),
  P('bi3', 'Describe how a virus reproduces, and explain why antibiotics do not work against it.', '바이러스의 증식 과정과 항생제가 듣지 않는 까닭은?', ['붙음', 'The virus attaches to receptors on the host cell and injects or releases its genetic material.'], ['숙주의 기구를 씀', 'The host cell copies the genetic material and makes viral proteins, and new particles are assembled.'], ['항생제의 표적이 없음', 'Antibiotics act on cell walls or ribosomes, and viruses have neither.'])); },
hi28: r => { const T = [20, 30, 40, 50, 60, 70], a = r.p([[4, 5, 7, 18, 52, 78], [6, 7, 9, 24, 60, 81], [3, 4, 6, 15, 47, 73]]); return H('bio', '비트 조각과 세포막', `Pieces of beetroot were kept in water at different temperatures for 10 minutes. The red pigment that leaked out was measured with a colorimeter.${tb(['Temperature / °C', 'Absorbance / %'], ...T.map((t, i) => [t, a[i]]))}`, '비트에서 새어 나온 붉은 색소의 양이에요.',
  P('bi4', 'Describe the results.', '결과를 설명하세요.', ['낮은 온도', `From 20 to 40 °C the absorbance rises only slightly, from ${a[0]}% to ${a[2]}%.`], ['높은 온도', `Above 40 °C it rises steeply, to ${a[5]}% at 70 °C.`]),
  P('bi4', 'Explain the results above 40 °C.', '40 °C 위의 결과를 설명하세요.', ['단백질의 변성', 'Membrane proteins denature, which leaves gaps in the membrane.'], ['인지질의 움직임', 'The phospholipids have more kinetic energy, so the bilayer becomes more fluid.'], ['투과성', 'The membrane becomes more permeable, so pigment diffuses out of the vacuole.']),
  P('bi4', 'Explain why the pieces were washed first, and name two variables that must be controlled.', '조각을 먼저 씻는 까닭과 통제할 변인 두 가지는?', ['씻는 까닭', 'Washing removes pigment released from cells damaged by cutting.'], ['조각의 크기', 'The size (surface area) of the pieces'], ['물의 부피나 시간', 'The volume of water, or the time in the water'])); },
hi29: r => { const g = r.p([2, 3]), N = 2 ** g; return H('bio', 'DNA 복제를 증명한 실험', `Bacteria were grown for many generations in a medium with ¹⁵N. They were then moved to a medium with ¹⁴N, and their DNA was separated by density.`, '¹⁵N에서 기른 세균을 ¹⁴N으로 옮겼어요.',
  P('bi5', 'Explain why the bacteria were grown in ¹⁵N for many generations first.', '먼저 여러 세대 동안 ¹⁵N에서 기른 까닭은?', ['모든 DNA에 ¹⁵N', 'So that both strands of all the DNA contained the heavy isotope.']),
  P('bi5', 'Describe and explain the result after one generation in ¹⁴N.', '한 세대 뒤의 결과를 설명하세요.', ['띠가 하나', 'There was one band, between the heavy and the light positions.'], ['옛 가닥과 새 가닥', 'Each molecule had one original ¹⁵N strand and one new ¹⁴N strand.'], ['보존적 복제가 아님', 'This showed that replication is not conservative, because no heavy band remained.']),
  P('bi5', `Predict the percentage of light DNA (only ¹⁴N) after ${g} generations.`, `${g}세대 뒤 가벼운 DNA의 비율은?`, ['분자의 수', `One molecule gives ${N}, and 2 of them still contain one ¹⁵N strand.`], ['답', `(${N} − 2) ÷ ${N} × 100 = ${n((N - 2) / N * 100, 0)}%`]),
  P('bi5', 'Describe the roles of DNA helicase and DNA polymerase.', '두 효소의 역할은?', ['헬리케이스', 'Helicase breaks the hydrogen bonds between bases, so the strands separate.'], ['중합효소', 'DNA polymerase joins nucleotides by forming phosphodiester bonds.'])); },
hi30: r => { const [c, am, b, bm] = r.p([['GAA', 'Glu', 'GUA', 'Val'], ['UGC', 'Cys', 'UGG', 'Trp'], ['CGU', 'Arg', 'CAU', 'His']]), T = { A: 'T', U: 'A', G: 'C', C: 'G' }, dna = c.split('').map(x => T[x]).join(''), db = b.split('').map(x => T[x]).join(''), an = c.split('').map(x => ({ A: 'U', U: 'A', G: 'C', C: 'G' })[x]).join(''); return H('bio', '돌연변이와 단백질', `Part of the template strand of a gene reads ${dna}. A mutation changes it to ${db}. The mRNA codon ${c} codes for ${am} and ${b} codes for ${bm}.`, '유전자 주형 가닥의 염기 하나가 바뀌었어요.',
  P('bi6', 'State the mRNA codon and the tRNA anticodon for the original sequence.', '원래 서열의 mRNA 코돈과 tRNA 안티코돈은?', ['코돈', c], ['안티코돈', an]),
  P('bi6', 'Name this type of mutation and state its effect on the primary structure.', '돌연변이의 종류와 1차 구조의 변화는?', ['치환', 'It is a substitution, because one base is replaced by another.'], ['아미노산 하나', `${am} is replaced by ${bm} at one position.`]),
  P('bi6', 'Explain how this change could stop an enzyme from working.', '효소가 일을 못 하게 되는 까닭은?', ['결합이 달라짐', 'The new R group may form different hydrogen, ionic or disulfide bonds.'], ['3차 구조', 'The tertiary structure changes, so the active site has a different shape.'], ['기질이 안 맞음', 'The substrate is no longer complementary, so no enzyme–substrate complexes form.']),
  P('bi6', 'Explain why some mutations have no effect on the protein.', '단백질에 아무 영향이 없는 돌연변이도 있는 까닭은?', ['암호가 겹침', 'The genetic code is degenerate, so the new codon may code for the same amino acid.'])); },
hi31: r => { const a = r.p([[8, 15, 21, 24, 24, 24], [10, 19, 26, 30, 30, 30], [6, 12, 17, 20, 20, 20]]), b = a.map((x, i) => i < 1 ? x : Math.round(x * [1, 1.1, 1.3, 1.5, 1.6, 1.6][i])); return H('bio', '광합성을 막는 것 찾기', `The rate of photosynthesis was measured at different light intensities, at two concentrations of carbon dioxide and 20 °C.${tb(['Light intensity / a.u.', 'Rate at 0.04% CO₂', 'Rate at 0.10% CO₂'], ...a.map((x, i) => [i + 1, x, b[i]]))}`, '빛의 세기와 CO₂ 농도를 바꾸며 광합성 속도를 쟀어요.',
  P('bi7', 'State the limiting factor at a light intensity of 1, and give the evidence from the table.', '빛의 세기 1에서 제한 요인과 근거는?', ['빛', 'Light intensity'], ['근거', `The rate is ${a[0]} at both CO₂ concentrations, but it rises when the light intensity rises.`]),
  P('bi7', 'State the limiting factor at a light intensity of 6 and 0.04% CO₂, and give the evidence.', '빛의 세기 6, CO₂ 0.04%에서 제한 요인과 근거는?', ['CO₂', 'Carbon dioxide concentration'], ['근거', `More light gives no increase, but more CO₂ raises the rate from ${a[5]} to ${b[5]}.`]),
  P('bi7', 'Explain, using the Calvin cycle, why more CO₂ increases the rate.', 'CO₂가 늘면 빨라지는 까닭을 캘빈 회로로 설명하세요.', ['RuBP와 결합', 'More CO₂ combines with RuBP, catalysed by rubisco.'], ['GP와 TP', 'More GP is formed and reduced to triose phosphate, using ATP and reduced NADP.'], ['당', 'More triose phosphate is available to make glucose and to regenerate RuBP.']),
  P('bi7', 'Suggest one reason why a farmer might not use the highest CO₂ concentration.', '농부가 CO₂를 가장 높게 쓰지 않는 까닭은?', ['비용과 이득', 'The extra yield may be worth less than the cost of the extra CO₂.'])); },
hi32: r => { const g = r.p([32, 30]), q = r.p([5, 10, 20]), y = r.p([3, 4, 6]), a = q * g; return H('bio', '산소가 있을 때와 없을 때', `A muscle cell respires glucose. Aerobic respiration gives about ${g} molecules of ATP per glucose, and anaerobic respiration gives 2.`, '근육 세포가 포도당을 호흡에 써요.',
  P('bi8', 'State where glycolysis, the Krebs cycle and oxidative phosphorylation take place.', '세 단계가 일어나는 곳은?', ['해당 과정', 'Glycolysis: the cytoplasm'], ['크렙스 회로', 'Krebs cycle: the mitochondrial matrix'], ['산화적 인산화', 'Oxidative phosphorylation: the inner mitochondrial membrane (cristae)']),
  P('bi8', `Calculate how many glucose molecules must be respired anaerobically to give the same ATP as ${q} molecules respired aerobically.`, `유산소로 ${q}개를 쓸 때와 같은 ATP를 무산소로 얻으려면 포도당이 몇 개?`, ['ATP의 양', `${q} × ${g} = ${a}`], ['답', `${a} ÷ 2 = ${a / 2}`]),
  P('bi8', 'Explain the role of oxygen in oxidative phosphorylation.', '산화적 인산화에서 산소의 역할은?', ['마지막 전자 받개', 'Oxygen is the final electron acceptor and forms water with H⁺ ions.'], ['없으면 멈춤', 'Without it the electron transport chain stops, so no H⁺ gradient is kept.'], ['ATP', 'ATP synthase then has no flow of H⁺ ions to make ATP.'])); },
hi33: r => { const [w, a, b] = r.p([['a tuna', 160, 40], ['a mackerel', 120, 30], ['a trout', 140, 50]]); return H('bio', '물고기의 아가미', `At rest, water with ${a} units of oxygen enters the gills of ${w}, and leaves with ${b} units.`, '물이 아가미를 지나며 산소를 잃어요.',
  P('bi9', 'Calculate the percentage of oxygen removed from the water.', '물에서 가져간 산소의 비율은?', ['차이', `${a} − ${b} = ${a - b}`], ['답', `${a - b} ÷ ${a} × 100 = ${n((a - b) / a * 100, 0)}%`]),
  P('bi9', 'Explain how the counter-current system makes this possible.', '역류 방식이 이것을 가능하게 하는 까닭은?', ['반대 방향', 'Blood and water flow in opposite directions over the lamellae.'], ['기울기를 지킴', 'Water always has more oxygen than the blood next to it, so a diffusion gradient is kept along the whole lamella.'], ['같은 방향이면', 'With parallel flow, equilibrium would be reached and at most about 50% would be removed.']),
  P('bi9', 'Describe two structural features of gills that increase the rate of diffusion.', '확산을 빠르게 하는 아가미의 구조 두 가지는?', ['넓은 표면적', 'Many filaments and lamellae give a large surface area.'], ['짧은 거리나 혈관', 'The lamellae are thin and have many capillaries, so the diffusion distance is short and the gradient is kept.'])); },
hi34: r => { const a = r.p([4.3, 4.5]), b = r.p([1.6, 1.2]), p = r.p([3.3, 3.4]); return H('bio', '모세혈관에서 오가는 물', `At the arterial end of a capillary the hydrostatic pressure of the blood is ${n(a, 1)} kPa, and at the venous end it is ${n(b, 1)} kPa. The water potential effect of the plasma proteins is ${n(p, 1)} kPa throughout.`, '모세혈관 양 끝의 압력이에요.',
  P('bi17', 'Calculate the net pressure at each end and state the direction in which water moves.', '양 끝의 알짜 압력과 물의 방향은?', ['동맥 쪽', `Arterial end: ${n(a, 1)} − ${n(p, 1)} = ${n(a - p, 1)} kPa, out of the capillary`], ['정맥 쪽', `Venous end: ${n(b, 1)} − ${n(p, 1)} = ${n(b - p, 1)} kPa, into the capillary`]),
  P('bi17', 'Explain why the hydrostatic pressure falls along the capillary.', '모세혈관을 지나며 압력이 낮아지는 까닭은?', ['액체를 잃음', 'Fluid leaves the capillary, so the volume of blood falls.'], ['마찰', 'There is friction (resistance) with the narrow capillary walls.']),
  P('bi17', 'Describe what happens to the tissue fluid that does not return to the capillary.', '모세혈관으로 안 돌아온 조직액은?', ['림프관', 'It drains into lymph vessels.'], ['혈액으로', 'It returns to the blood near the heart.']),
  P('bi17', 'Explain why a person with very little protein in the diet may have swollen legs.', '단백질을 거의 못 먹으면 다리가 붓는 까닭은?', ['혈장 단백질이 적음', 'There are fewer plasma proteins, so the water potential of the blood is higher than normal.'], ['물이 덜 돌아감', 'Less water returns by osmosis, so tissue fluid collects.'])); },
hi35: r => { const t = r.p([30, 40, 50]), v = r.p([.6, .8, 1]), d = v * t / 60; return H('bio', '체관에서 당이 움직이는 법', `Radioactive sugar moves ${n(d * 100, 0)} cm down a stem in ${t} minutes.`, '방사성 당이 줄기를 따라 내려가요.',
  P('bi18', 'Calculate the speed in metres per hour.', '속력은 몇 m h⁻¹?', ['단위를 바꿈', `${n(d * 100, 0)} cm = ${n(d)} m and ${t} min = ${n(t / 60)} h`], ['답', `${n(v, 1)} m h⁻¹`]),
  P('bi18', 'Explain the movement of sugar from a leaf to a root using the mass flow hypothesis.', '압류설로 잎에서 뿌리로 가는 과정을 설명하세요.', ['공급하는 곳에서 능동 수송', 'Sucrose is actively loaded into the sieve tubes at the source, with the help of companion cells.'], ['물이 들어옴', 'The water potential falls, so water enters from the xylem by osmosis and the pressure rises.'], ['쓰는 곳에서 빠짐', 'At the sink sucrose is removed, water leaves and the pressure falls.'], ['압력 차이로 흐름', 'The sap flows from high to low pressure.']),
  P('bi18', 'A ring of bark is removed from a tree. Predict and explain what happens above the ring.', '나무껍질을 고리 모양으로 벗기면 위쪽은?', ['부풀어 오름', 'The stem swells above the ring.'], ['체관이 없어짐', 'The phloem is in the bark, so sugars moving down collect above the cut.'])); },
hi36: r => { const [a, x] = r.p([['a sharp pin', 'finger'], ['a hot plate', 'hand']]), d = r.p([.8, .9, 1]), v = r.p([80, 100, 50]), t = 2 * d / v * 1000; return H('bio', '반사와 근육의 수축', `A person touches ${a} and quickly pulls the ${x} away. The distance from the ${x} to the spinal cord is ${n(d, 1)} m and impulses travel at ${v} m s⁻¹.`, '뜨겁거나 뾰족한 것에 닿아 손을 뗐어요.',
  P('bi10', 'Name the three types of neurone in this reflex, in order.', '반사에 쓰이는 뉴런 세 가지를 순서대로 쓰세요.', ['순서까지 맞음', 'Sensory neurone → relay neurone → motor neurone']),
  P('bi10', 'Calculate the time for impulses to travel to the spinal cord and back, in ms. Suggest why the real time is longer.', '척수까지 갔다 오는 시간과, 실제가 더 긴 까닭은?', ['시간', `2 × ${n(d, 1)} ÷ ${v} = ${n(t / 1000, 3)} s = ${n(t, 0)} ms`], ['시냅스', 'Transmission across synapses by diffusion is slower.']),
  P('bi10', 'Describe how the arrival of an impulse causes a muscle fibre to contract.', '신호가 와서 근섬유가 수축하는 과정은?', ['칼슘', 'Calcium ions are released from the sarcoplasmic reticulum.'], ['결합 자리', 'They bind to troponin, so tropomyosin moves and uncovers the binding sites on actin.'], ['마이오신', 'Myosin heads attach to actin and pull it past the myosin.'], ['ATP', 'ATP is needed to release the myosin heads and reset them.']),
  P('bi10', 'Suggest one advantage of a reflex.', '반사의 좋은 점은?', ['빠르고 배우지 않아도 됨', 'It is fast and automatic, so it reduces damage to the body.'])); },
hi37: r => { const N = r.p([3, 4, 5, 6]); return H('bio', '감수분열과 다양성', `A diploid organism has 2n = ${2 * N}.`, `2n = ${2 * N}인 생물이에요.`,
  P('bi11', 'State the number of chromosomes in a gamete, and the number of combinations possible from independent assortment alone.', '생식세포의 염색체 수와, 독립적 배열만으로 가능한 조합의 수는?', ['염색체 수', `${N}`], ['조합', `2${N === 3 ? '³' : N === 4 ? '⁴' : N === 5 ? '⁵' : '⁶'} = ${2 ** N}`]),
  P('bi11', 'Describe crossing over and explain how it increases variation.', '교차를 설명하고 다양성이 커지는 까닭을 쓰세요.', ['시기와 짝', 'In prophase I, homologous chromosomes pair up to form bivalents.'], ['교환', 'Non-sister chromatids break and exchange equivalent sections at chiasmata.'], ['새 조합', 'This gives new combinations of alleles on the chromatids.']),
  P('bi11', 'Give two differences between meiosis and mitosis.', '감수분열과 체세포 분열의 차이 두 가지는?', ['분열 횟수와 세포 수', 'Meiosis has two divisions and gives four cells; mitosis has one and gives two.'], ['염색체 수와 유전 정보', 'Meiosis halves the chromosome number and gives different cells; mitosis gives identical diploid cells.']),
  P('bi11', 'Explain how non-disjunction can lead to a zygote with an extra chromosome.', '비분리로 염색체가 하나 더 많은 접합자가 생기는 까닭은?', ['안 나뉨', 'A pair of homologous chromosomes (or chromatids) fails to separate, so a gamete has an extra copy.'], ['수정', 'When it joins a normal gamete, the zygote has three copies.'])); },
hi38: r => { const [x, p, g] = r.p([['lizards', 'an island after sea levels rise', 'the sea'], ['squirrels', 'the other side of a deep canyon', 'the canyon'], ['frogs', 'the far side of a new mountain range', 'the mountains']]); return H('bio', '종이 갈라지는 과정', `A group of ${x} becomes separated from the main population on ${p}. After many generations the two groups cannot interbreed.`, `${x} 무리가 떨어져 나간 뒤 서로 번식할 수 없게 됐어요.`,
  P('bi20', 'Name this type of speciation.', '이런 종 분화의 이름은?', ['이소적 종 분화', 'Allopatric speciation']),
  P('bi20', 'Explain how the two groups became separate species.', '두 무리가 다른 종이 된 과정을 설명하세요.', ['유전자 흐름이 끊김', `Gene flow between the groups was prevented by ${g}.`], ['다른 돌연변이와 환경', 'Different mutations occurred, and the two environments had different selection pressures.'], ['자연선택', 'Individuals with advantageous alleles survived and reproduced, passing on these alleles.'], ['생식 격리', 'Allele frequencies changed until the groups could not breed to give fertile offspring.']),
  P('bi20', 'Explain why genetic drift may have a larger effect in the smaller group.', '작은 무리에서 유전적 부동이 더 큰 까닭은?', ['우연의 영향', 'In a small population chance has a large effect on which alleles are passed on.'], ['대립유전자가 사라짐', 'Rare alleles can be lost completely, or become common, in a few generations.']),
  P('bi20', 'Describe how scientists could use DNA to compare the two species.', 'DNA로 두 종을 견주는 방법은?', ['서열 비교', 'Compare the base sequences of the same gene in both species. More differences mean a more distant common ancestor.'])); }
});
/* 그래프가 그려진 수학 문제 */
const cv = (f, a, b, m = 40) => Array.from({ length: m + 1 }, (_, i) => { const x = a + (b - a) * i / m; return [x, f(x)]; }), G = (alt, S, o) => geoFig(alt, S, o);
const axes = (x0, x1, y0, y1) => [['n', [x0, 0], [x1, 0]], ['n', [0, y0], [0, y1]], ['t', [x1, 0], 'x', 9, 0], ['t', [0, y1], 'y', 0, -9]];
// 가로와 세로를 따로 줄여 보기 좋게 한다. q는 [x, y]를 그림 좌표로
const sc = (x0, x1, y0, y1) => { const k = .72 * (x1 - x0) / (y1 - y0); return p => [p[0], p[1] * k]; };
const plot = (alt, f, [a, b], [x0, x1, y0, y1], more) => { const q = sc(x0, x1, y0, y1); return G(alt, [...more(q).filter(s => s[0] === 'p'), ...axes(x0, x1, q([0, y0])[1], q([0, y1])[1]), ['w', cv(f, a, b).map(q)], ...more(q).filter(s => s[0] !== 'p')], { h: 240 }); };
const HM = {
hm29: r => { const p = r(1, 3), k = r(1, 5), y = p * p + k, A = [8 * p ** 3 + 3 * p, 12], g = (a, b) => b ? g(b, a % b) : a, d = g(...A), f = x => x * x + k, l = x => y - (x - p) / (2 * p), T = Math.max(l(0), y) * 1.25, fig = plot(`곡선 y = x² + ${k}와 점 P(${p}, ${y})에서의 법선`, f, [-p * .7, Math.sqrt(T - k)], [-p, p * 2.6, -T * .12, T], q => [['p', [...cv(f, 0, p).map(q), q([0, l(0)])], ' sh'], ['l', q([-p * .4, l(-p * .4)]), q([p * 2.4, l(p * 2.4)])], ['d', q([p, y])], ['t', q([p, y]), 'P', 13, 3, 'gv'], ['t', q([p * 2.4, l(p * 2.4)]), 'l', 6, -10]]); return H('math', '법선과 색칠한 넓이', `The diagram shows part of the curve y = x² + ${k} and the line l, which is the normal to the curve at P(${p}, ${y}).${fig}`, `곡선 y = x² + ${k}와, 점 P에서의 법선 l이에요.`,
  P('m10', 'Find the equation of l.', 'l의 방정식을 구하세요.', ['미분', `${F('dy', 'dx')} = 2x`], ['접선의 기울기', `At x = ${p} the gradient is ${2 * p}.`], ['법선의 기울기', `Gradient of the normal = −${F(1, 2 * p)}`], ['식', `y − ${y} = −${F(1, 2 * p)}(x − ${p})`]),
  P('m12', 'Find the exact area of the shaded region, which is bounded by the curve, l and the y-axis.', '곡선, l, y축으로 둘러싸인 색칠한 부분의 정확한 넓이를 구하세요.', ['위에서 아래를 뺀 적분', `∫<sub>0</sub><sup>${p}</sup> (line − curve) dx`], ['적분할 식', `${y} + ${F(1, 2)} − ${F('x', 2 * p)} − x² − ${k}`], ['적분', `${n(p * p + .5, 1)}x − ${F('x²', 4 * p)} − ${F('x³', 3)}`], ['끝값을 넣음', `x = ${p} gives ${n(p * (p * p + .5), 1)} − ${F(p, 4)} − ${p ** 3 % 3 ? F(p ** 3, 3) : p ** 3 / 3}, and x = 0 gives 0.`], ['답', `${F(A[0] / d, A[1] / d)}`])); },
hm30: r => { const p = r(0, 2), w = r.p([3, 4, 6]), q0 = p + w, m = r(1, 2), c = r(1, 4), b = p + q0 - m, k = p * q0 + c, f = x => x * x - b * x + k, l = x => m * x + c, S = w ** 3 / 6, bs = b === 0 ? '' : ` ${b > 0 ? '−' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}x`, lo = Math.min(0, k - b * b / 4), hi = l(q0) * 1.3, ln = `${m === 1 ? '' : m}x + ${c}`, fig = plot(`곡선과 직선 y = ${ln}이 두 점에서 만나는 그림`, f, [p - .6, q0 + .35], [Math.min(-.8, p - 1), q0 + 1.4, lo - (hi - lo) * .1, hi], q => [['p', cv(f, p, q0).map(q), ' sh'], ['l', q([p - .8, l(p - .8)]), q([q0 + 1, l(q0 + 1)])], ['d', q([p, l(p)])], ['d', q([q0, l(q0)])], ['t', q([p, l(p)]), 'A', -10, -9, 'gv'], ['t', q([q0, l(q0)]), 'B', 12, 6, 'gv']]); return H('math', '곡선과 직선 사이의 넓이', `The curve y = x²${bs}${k ? ` + ${k}` : ''} and the line y = ${ln} meet at A and B.${fig}`, '곡선과 직선이 A와 B에서 만나요.',
  P('m1', 'Find the coordinates of A and B.', 'A와 B의 좌표를 구하세요.', ['두 식을 같게 놓음', `x²${bs}${k ? ` + ${k}` : ''} = ${ln}`], ['정리', `x² − ${p + q0}x${p * q0 ? ` + ${p * q0}` : ''} = 0`], ['두 근', `x = ${p} and x = ${q0}`], ['두 점', `A(${p}, ${l(p)}) and B(${q0}, ${l(q0)})`]),
  P('m12', 'Find the area of the shaded region.', '색칠한 부분의 넓이를 구하세요.', ['직선 − 곡선', `∫<sub>${p}</sub><sup>${q0}</sup> (−x² + ${p + q0}x${p * q0 ? ` − ${p * q0}` : ''}) dx`], ['적분', `−${F('x³', 3)} + ${F(p + q0 + 'x²', 2)}${p * q0 ? ` − ${p * q0}x` : ''}`], ['끝값을 넣음', `Substitute x = ${q0} and x = ${p}, then subtract.`], ['답', `${n(S)}`])); },
hm31: r => { const k = r(2, 6), V = 2 * k ** 3, B = 4 * k ** 3, el = (y, a, b) => Array.from({ length: 25 }, (_, i) => { const t = a + (b - a) * i / 24; return [2 * Math.cos(t), y + .55 * Math.sin(t)]; }), fig = G('밑면의 반지름 r, 높이 h인 원기둥', [['p', [...el(0, Math.PI, 2 * Math.PI), ...el(4, 0, Math.PI)]], ['w', el(4, 0, 2 * Math.PI)], ['w', el(0, 0, Math.PI), 1], ['l', [0, 4], [2, 4]], ['t', [1, 4], 'r cm', 0, 24], ['s', [2, 0], [2, 4], 'h cm', [0, 2]]], { h: 210 }); return H('math', '재료를 가장 적게 쓰는 깡통', `A closed cylindrical can has radius r cm, height h cm and volume ${V}π cm³. Its total surface area is S cm².${fig}`, '뚜껑이 있는 원기둥 깡통이에요. 부피는 정해져 있어요.',
  P('m11', `Show that S = 2πr² + ${F(B + 'π', 'r')}.`, '겉넓이의 식을 보이세요.', ['h를 r로 나타냄', `πr²h = ${V}π, so h = ${F(V, 'r²')}`], ['겉넓이의 식', 'S = 2πr² + 2πrh'], ['넣어서 완성', `2πr × ${F(V, 'r²')} = ${F(B + 'π', 'r')}`]),
  P('m11', 'Find the value of r that gives the minimum surface area.', '겉넓이가 가장 작은 r은?', ['미분', `${F('dS', 'dr')} = 4πr − ${F(B + 'π', 'r²')}`], ['0으로 놓음', `4πr = ${F(B + 'π', 'r²')}, so r³ = ${k ** 3}`], ['답', `r = ${k}`]),
  P('m11', 'Show that this is a minimum, and find the minimum area in terms of π.', '최소임을 보이고 넓이를 π로 나타내세요.', ['이계도함수', `${F('d²S', 'dr²')} = 4π + ${F(2 * B + 'π', 'r³')}, which is positive`], ['넓이', `S = ${2 * k * k}π + ${B / k}π = ${6 * k * k}π cm²`])); }
};
Object.assign(HV, HM);
for (const id in HV) if (!N0.includes(id)) HQ[id] = hqAt(id, 1);
/* 숫자가 바뀌는 그래프 문제 */
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pick = a => a[R(0, a.length - 1)], Y = (q, f, ko, ...p) => ({ q: q + f, ko, parts: p.map(([q, ko, a, how, tol]) => ({ q, ko: hvJ(ko), a, how: hvJ(how), ...(tol ? { tol } : {}) })) });
Object.assign(GEN, {
  zgQuad() { let a, b; do { a = R(-4, 1); b = a + 2 * R(1, 3); } while (!a || !b); const h = (a + b) / 2, k = -(((b - a) / 2) ** 2), c = a * b, f = x => (x - a) * (x - b), s = -(a + b), hi = Math.max(3, c, 0) * 1.35; return Y(`The curve y = x²${s ? ` ${s > 0 ? '+' : '−'} ${Math.abs(s) === 1 ? '' : Math.abs(s)}x` : ''} ${c > 0 ? '+' : '−'} ${Math.abs(c)} crosses the x-axis at A and B (A is on the left). M is its lowest point.`, plot('x축과 두 점 A, B에서 만나는 포물선과 꼭짓점 M', f, [h - Math.sqrt(hi - k), h + Math.sqrt(hi - k)], [Math.min(a, 0) - 1.6, Math.max(b, 0) + 1.6, k * 1.25, hi], q => [['d', q([a, 0])], ['d', q([b, 0])], ['d', q([h, k])], ['t', q([a, 0]), 'A', -10, -10, 'gv'], ['t', q([b, 0]), 'B', 11, -10, 'gv'], ['t', q([h, k]), 'M', 0, 13, 'gv']]), '포물선의 그래프를 읽어요.', ['Find the x-coordinate of A.', 'A의 x좌표는?', a, `(x ${a < 0 ? '+' : '−'} ${Math.abs(a)})(x ${b < 0 ? '+' : '−'} ${Math.abs(b)}) = 0`], ['Find the y-coordinate of M.', 'M의 y좌표는?', k, `x = ${n(h)}은 A와 B의 가운데예요. 넣으면 ${n(k)}`], ['Find the area of triangle ABM.', '삼각형 ABM의 넓이는?', (b - a) * -k / 2, `½ × ${b - a} × ${-k}. 길이라서 부호는 빼요.`]); },
  zgArch() { const a = R(0, 2), w = R(2, 6), b = a + w, f = x => -(x - a) * (x - b), T = w * w / 4, S = w ** 3 / 6; return Y(`The diagram shows the curve y = (x ${a ? `− ${a}` : ''})(${b} − x).`.replace('(x )', 'x'), plot('x축 위로 볼록한 포물선과 색칠한 넓이', f, [a - w * .12, b + w * .12], [Math.min(-w * .15, a - w * .2), b + w * .3, -T * .7, T * 1.35], q => [['p', cv(f, a, b).map(q), ' sh'], ['t', q([a, 0]), 'P', -9, 13, 'gv'], ['t', q([b, 0]), 'Q', 10, 13, 'gv']]), '곡선과 x축 사이의 넓이예요.', ['Find the x-coordinate of Q.', 'Q의 x좌표는?', b, 'y = 0이 되는 큰 쪽이에요.'], ['Find the maximum value of y.', 'y의 최댓값은?', T, `가운데 x = ${n((a + b) / 2)}에서 ${n(w / 2)}²`], ['Find the shaded area. (2 decimal places)', '색칠한 넓이는?', S, `${a}부터 ${b}까지 적분해요. ${n(S)}`, .02]); },
  zgTan() { const p = R(1, 3), c = R(1, 6), y = p * p + c, m = 2 * p, t = y - m * p, f = x => x * x + c, hi = y * 1.7, lo = Math.min(t, 0) - y * .2, xi = p - y / m; return Y(`The line T is the tangent to the curve y = x² + ${c} at P(${p}, ${y}).`, plot('곡선과 점 P에서의 접선', f, [-Math.min(1.2, Math.sqrt(hi - c)), Math.sqrt(hi - c)], [Math.min(-1.5, xi - 1), p + 2.2, lo, hi], q => [['l', q([(lo - t) / m, lo]), q([(hi - t) / m, hi])], ['d', q([p, y])], ['t', q([p, y]), 'P', 13, 5, 'gv'], ['t', q([(hi - t) / m, hi]), 'T', 11, 4]]), '접선의 그래프예요.', ['Find the gradient of T.', 'T의 기울기는?', m, `2x에 ${p}를 넣어요.`], ['Find the y-coordinate of the point where T crosses the y-axis.', 'T가 y축과 만나는 점의 y좌표는?', t, `${y} − ${m} × ${p} = ${n(t)}`], ['Find the x-coordinate of the point where the normal at P crosses the x-axis.', 'P에서의 법선이 x축과 만나는 점의 x좌표는?', p + y * m, `법선의 기울기는 −1/${m}. ${p} + ${y} × ${m}`]); },
  zgWave() { const a = R(2, 5), c = R(-1, 4), b = pick([1, 2, 3]), f = x => a * Math.sin(b * x * Math.PI / 180) + c, P0 = 360 / b, X = 360, q = p => [p[0] / 60, p[1] * 3.4 / (2 * a + 2)], y0 = Math.min(0, c - a) - .6, y1 = Math.max(0, c + a) + .8; return Y('The graph shows y = a sin bx + c for 0° ≤ x ≤ 360°, where a and b are positive.', G(`최댓값 ${a + c}, 최솟값 ${c - a}, 주기 ${P0}도인 사인 그래프`, [['n', q([0, 0]), q([X + 25, 0])], ['n', q([0, y0]), q([0, y1])], ['l', q([0, a + c]), q([X, a + c]), 1], ['l', q([0, c - a]), q([X, c - a]), 1], ['w', cv(f, 0, X, 90).map(q)], ['t', q([0, a + c]), n(a + c), -12, 0], ['t', q([0, c - a]), n(c - a), -12, 0], ['l', q([P0, 0]), q([P0, .18 * (2 * a + 2) / 3.4])], ['t', q([P0, 0]), P0 + '°', 0, 12], ['t', q([X + 25, 0]), 'x', 8, 0]], { h: 230, pad: 26 }), '최댓값, 최솟값, 한 번 되풀이되는 길이를 읽어요.', ['Find a.', 'a는?', a, `(${n(a + c)} − (${n(c - a)})) ÷ 2`], ['Find b.', 'b는?', b, `${P0}° 동안 한 번이라 360 ÷ ${P0}`], ['Find c.', 'c는?', c, `가운데 높이. (${n(a + c)} + (${n(c - a)})) ÷ 2`]); },
  zgExp() { const k = R(1, 5), a = pick([1.5, 2, 3]), x = pick([2, 3]), y = k * a ** x, f = t => k * a ** t, hi = y * 1.3; return Y(`The curve y = ka<sup>x</sup> passes through (0, ${k}) and (${x}, ${n(y, 3)}).`, plot('두 점을 지나는 지수함수 그래프', f, [-1.2, x + Math.log(1.25) / Math.log(a)], [-1.5, x + 1, -hi * .1, hi], q => [['d', q([0, k])], ['d', q([x, y])], ['t', q([0, k]), `(0, ${k})`, 26, 8], ['t', q([x, y]), `(${x}, ${n(y, 3)})`, -34, -4]]), '지수함수의 식을 그래프에서 찾아요.', ['Find k.', 'k는?', k, 'x = 0이면 aˣ = 1이에요.'], ['Find a.', 'a는?', a, `a<sup>${x}</sup> = ${n(y, 3)} ÷ ${k} = ${n(a ** x, 3)}`], ['Find y when x = 4. (2 decimal places)', 'x = 4일 때 y는?', k * a ** 4, `${k} × ${a}⁴`, .02]); },
  zgNorm() { const m = pick([50, 60, 100, 170]), s = pick([4, 5, 8, 10]), [z, p] = pick([[1, .8413], [1.5, .9332], [2, .9772], [.5, .6915]]), x = m + z * s, N = pick([200, 500, 1000]), f = t => Math.exp(-t * t / 2), q = P => [P[0], P[1] * 3]; return Y(`X is normally distributed with mean ${m} and standard deviation ${s}.`, G(`평균 ${m}인 정규분포 곡선. ${x}의 오른쪽이 칠해져 있음`, [['p', [q([z, 0]), ...cv(f, z, 3.4).map(q), q([3.4, 0])], ' sh'], ['l', q([-3.4, 0]), q([3.4, 0])], ['l', q([0, 0]), q([0, 1]), 1], ['w', cv(f, -3.4, 3.4, 60).map(q)], ['t', q([0, 0]), m, 0, 12], ['t', q([z, 0]), n(x), z < 1 ? 10 : 0, 12]], { h: 190 }), '칠한 넓이가 확률이에요.', [`Find the z-value for ${n(x)}.`, 'z는?', z, `(${n(x)} − ${m}) ÷ ${s}`], ['Find the shaded probability. (4 decimal places)', '칠한 부분의 확률은?', 1 - p, `1 − ${p}`, .0006], [`${N} values of X are chosen. How many are expected in the shaded region? (nearest whole number)`, '칠한 부분에 몇 개쯤 있을까요?', N * (1 - p), `${N} × ${n(1 - p, 4)}`, .6]); },
  zgTrap() { const c = R(1, 3), k = pick([1, 2]), f = x => Math.sqrt(k * x * x + c), y = [0, 1, 2, 3, 4].map(f), T = .5 * (y[0] + y[4] + 2 * (y[1] + y[2] + y[3])), hi = y[4] * 1.25; return Y(`The diagram shows y = √(${k === 1 ? '' : k}x² + ${c}) between x = 0 and x = 4, with four strips.`, plot('사다리꼴 네 개로 나눈 곡선 아래 넓이', f, [0, 4], [-.6, 4.8, -hi * .1, hi], q => [['p', [q([0, 0]), ...cv(f, 0, 4).map(q), q([4, 0])], ' sh'], ...[1, 2, 3, 4].map(i => ['l', q([i, 0]), q([i, f(i)]), 1]), ...[1, 2, 3, 4].map(i => ['t', q([i, 0]), i, 0, 12])]), '곡선 아래 넓이를 사다리꼴로 어림해요.', ['Find the height of the curve at x = 2. (3 decimal places)', 'x = 2에서의 높이는?', y[2], `√${4 * k + c}`, .0011], ['Use the trapezium rule to estimate the area. (2 decimal places)', '사다리꼴 공식으로 넓이를 구하세요.', T, `½[${n(y[0], 3)} + ${n(y[4], 3)} + 2(${n(y[1], 3)} + ${n(y[2], 3)} + ${n(y[3], 3)})]`, .011]); }
});
var MGR = { m5: 'zgQuad', m12: 'zgArch', m10: 'zgTan', m14: 'zgWave', m3: 'zgExp', n9: 'zgNorm', n6: 'zgTrap' };
for (const id in MGR) { const u = UNITS.find(x => x.id === id); u.gen = (u.gen || []).concat(MGR[id]); u.hard = (u.hard || []).concat(MGR[id]); GEO[id] = (GEO[id] || []).concat(MGR[id]); }
}

;
/* 에세이 사례. 한 줄: 에세이 | 사례 | 한국어 | 답에 쓰는 법 ; … (세 가지)
   {A|B|C}는 볼 때마다 하나를 고른다. 같은 줄에서 {1:A|B}처럼 번호가 같으면 같은 차례를 고른다. 회사와 나라는 모두 지어낸 것이다 */
var CASES = {};
{
const T = `
we1 | The government of Norland plans a tax of {1:20p|30p} on every can of sugary drink. {1:Adults drink an average of six cans a week.|Teenagers drink an average of eight cans a week.} A trial in one city cut sales by {2:4%|5%} after prices rose by {2:16%|20%}. A drinks company says that {3:900|1,200} jobs are at risk. | 노를란드 정부가 단 음료 한 캔마다 세금을 매기려고 해요. 한 도시에서 시험해 보니 값이 오른 만큼 크게 줄지는 않았어요. | 시험 도시의 숫자로 탄력성이 1보다 작다고 계산해요 ; 많이 안 줄지만 세금은 많이 걷힌다고 이어요 ; 일자리 숫자를 반대쪽 근거로 쓰고, 걷은 돈으로 무엇을 할지 조건을 달아요
we1 | {2:Mr Lopes|Mrs Novak} runs a small shop near a school. After a sugar tax, {2:his|her} sales of cola fell by {1:18%|25%}, but sales of sugar-free drinks rose by {1:15%|20%}. Two producers have already cut the sugar in their recipes. Families on low incomes say that their weekly shopping costs {£2|£3} more. | 학교 앞 가게예요. 세금 뒤 콜라는 덜 팔리고 무설탕 음료가 더 팔려요. 제조사는 설탕을 줄였어요. | 무설탕 음료라는 대체재가 있어 효과가 커졌다고 써요 ; 제조법을 바꾼 것은 공급 쪽 효과예요 ; 장바구니 값으로 역진성을 보여요
we2 | In the city of Porto Verde the average rent has risen from {1:£700|£800} to {1:£1,050|£1,250} in three years. {Nurses|Teachers} say that they cannot live near their work. The mayor wants a maximum rent of {1:£850|£950}. Landlords say that they would sell {15%|20%} of their flats instead of renting them. | 집세가 3년 만에 크게 올랐어요. 시장은 최고 임대료를 정하려 하고, 집주인은 집을 팔겠다고 해요. | 최고 임대료가 지금 집세보다 낮으니 실제로 효과가 있다고 확인해요 ; 집주인이 파는 비율로 공급이 얼마나 줄지 말해요 ; 누구에게 이익이고 누구에게 손해인지 직업을 들어 써요
we2 | Two years ago the island of Sella limited rents for existing tenants only. These families now pay {20%|25%} less than the market rent. However, the waiting list for flats has grown from {1:400|600} to {1:1,500|2,100} people, and some tenants rent out rooms illegally at high prices. | 셀라 섬은 원래 살던 사람의 집세만 제한했어요. 대기자가 늘고 몰래 비싸게 빌려주는 일이 생겼어요. | 대기자 수를 부족의 근거로 써요 ; 몰래 빌려주는 것은 암시장이에요 ; 살던 사람과 새로 오는 사람을 나눠서 평가해요
we3 | A cinema charges £10. It sells {1:400|500} tickets on a weekday and is almost full on Saturday. When it cut the weekday price to £8, sales rose by {1:35%|40%}. When it cut the Saturday price by the same amount, sales rose by only {2:3%|4%}. The manager must now set prices for next year. | 영화관이 값을 내리자 평일은 손님이 많이 늘었지만 토요일은 거의 안 늘었어요. | 두 요일의 탄력성을 직접 계산해 견주어요 ; 그래서 평일은 내리고 토요일은 그대로 두라고 추천해요 ; 토요일은 자리가 이미 차서 숫자가 믿을 만하지 않다고 한계를 써요
we3 | A bakery wants to raise the price of its bread by {1:10%|20%}. A consultant used data from {two|three} years ago to estimate the PED as −0.4. Since then, a {supermarket|rival bakery} has opened on the same street. | 빵집이 값을 올리려고 해요. 탄력성 자료는 몇 년 전 것이고, 그 뒤 경쟁 가게가 생겼어요. | −0.4면 값을 올릴 때 총수입이 는다고 계산해요 ; 새 경쟁자가 생겨 지금은 더 탄력적일 거라고 의심해요 ; 자료를 새로 모으거나 작게 시험해 보라고 추천해요
we4 | One company, AquaPure, supplies all the water in the region of Kessia. Its prices are {1:12%|18%} above the national average, and its profit was {£60m|£85m} last year. It also spent {£200m|£240m} on new pipes. Building a second network would cost £3bn. | 한 회사가 지역의 물을 모두 공급해요. 값은 비싸지만 새 관에도 투자했어요. | 두 번째 관의 비용으로 자연독점을 설명해요 ; 비싼 값과 투자액을 양쪽 근거로 써요 ; 규제가 있으면 결론이 달라진다고 조건을 달아요
we4 | A search company called Findly has {1:88%|91%} of its market. The service is free for users, and it spends {15%|18%} of its revenue on research. Small firms complain that advertising prices have doubled since Findly bought its {two|three} main rivals. | 검색 회사가 시장의 대부분을 차지해요. 쓰는 사람은 공짜지만 광고값이 올랐어요. | 소비자가 내는 값은 0이지만 광고값이 상품 가격에 넘어온다고 이어요 ; 연구비를 동태적 효율의 근거로 써요 ; 경쟁사를 산 것이 진입 장벽이 된다고 써요
we5 | After reforms, the country of Tarvia sold {120|200} state firms. Shops now offer far more goods, and economic growth is {1:5%|6%}. However, the richest 10% now receive {1:42%|46%} of all income, and two rural areas have lost their only {hospital|bus service} because it made a loss. | 타르비아는 국영 기업을 팔았어요. 물건은 많아졌지만 불평등이 커지고 시골 병원이나 버스가 없어졌어요. | 성장률과 물건의 종류를 시장의 장점으로 써요 ; 시골의 서비스가 없어진 것은 이윤만으로는 안 되는 것의 예예요 ; 그래서 혼합 경제가 낫다고 결론지어요
we5 | During a health emergency in Orvania, the price of face masks rose from {1:£1|£2} to {1:£9|£14}. Within {six|eight} weeks new firms were making masks, and the price fell to {1:£2|£3}. During those weeks many {older people|hospital workers} had none. | 마스크 값이 크게 올랐다가 새 회사들이 생기며 내려갔어요. 그동안 꼭 필요한 사람은 못 구했어요. | 값이 오르며 신호와 유인이 작동한 것을 순서대로 써요 ; 그 몇 주 동안 필요보다 돈이 배분을 정했다고 써요 ; 짧은 기간과 긴 기간을 나눠 판단해요
we6 | A furniture maker pays {1:9%|12%} more for wood than last year, while inflation is {1:7%|8%}. It has printed 50,000 catalogues with old prices. Its workers ask for a pay rise of {1:8%|10%}. It also has a loan of {£2m|£3m} with a fixed interest rate of 3%. | 가구 회사의 나무값과 임금 요구가 오르고 있어요. 고정금리 대출도 있어요. | 나무값과 임금을 비용의 근거로, 상품 목록을 메뉴 비용으로 써요 ; 고정금리 대출은 실질 부담이 줄어 오히려 이익이에요 ; 값을 올릴 수 있는지는 탄력성에 달렸다고 조건을 달아요
we6 | Two firms face inflation of {1:6%|9%}. LuxTime sells watches to rich customers and raises its prices by {1:8%|11%} without losing sales. FreshBus runs local buses, and the government does not allow it to raise fares. Fuel costs FreshBus {1:15%|20%} more than last year. | 고급 시계 회사는 값을 올려도 괜찮지만, 버스 회사는 요금을 못 올려요. | 두 회사를 견주어 '언제나'가 아니라고 보여요 ; 차이는 값을 올릴 힘과 수요의 탄력성이에요 ; 물가 상승이 예상된 것이었는지도 물어요
we7 | Inflation in Maridia is {1:8%|10%}, mainly because the price of imported gas has doubled. The central bank raised its interest rate from {1:1%|2%} to {1:5%|6%}. A typical family now pays {£180|£240} more a month for its mortgage, and {three|four} building firms have closed. | 수입 가스값 때문에 물가가 올랐는데 중앙은행이 금리를 크게 올렸어요. | 원인이 비용이라 금리가 뿌리를 고치지 못한다고 써요 ; 대출 이자와 문 닫은 회사로 비용을 보여요 ; 그래도 물가 기대를 누르려면 필요할 수 있다고 균형을 잡아요
we7 | After {two|three} years of strong growth, shops in Belmor cannot find enough workers, house prices have risen by {1:20%|28%} and inflation is {1:6%|7%}. The central bank plans to raise interest rates from {1:2%|3%} to {1:4%|5%}. {60%|70%} of home loans have fixed rates for five years. | 경제가 너무 뜨거워 물가가 올랐어요. 집 대출은 대부분 고정금리예요. | 수요가 원인이라 금리가 잘 맞는다고 써요 ; 고정금리가 많아 효과가 늦게 온다고 시차를 설명해요 ; 첫 번째 원인과 비교해 결론의 조건을 달아요
we8 | The country of Alberon has a young {solar panel|electric car} industry with {1:6,000|9,000} workers. Imports cost {25%|30%} less. The government plans a tariff of {1:20%|25%} for {five|six} years. Alberon’s largest trade partner says that it will tax Alberon’s {wine|cheese} in return. | 어린 산업을 지키려고 관세를 매기려 해요. 상대 나라는 보복하겠다고 해요. | 유치산업 주장에 일자리 수와 기간을 써요 ; 보복으로 다른 산업의 일자리가 준다고 반대해요 ; 기간이 정해져 있을 때만 찬성한다고 조건을 달아요
we8 | For {15|20} years a tariff has protected steel makers in Dunmark. Their costs are still {1:18%|24%} above the world level. The tariff saves {1:4,000|5,000} jobs, but it makes steel more expensive for car and machine makers, who employ {1:60,000|75,000} people. | 오래 보호받은 철강 회사가 아직도 비싸요. 철을 쓰는 회사에는 사람이 훨씬 많아요. | 지킨 일자리와 위험한 일자리 수를 견주어요 ; 오래 보호해도 효율이 안 올랐다고 써요 ; 재교육 지원 같은 다른 방법과 견주어요
we9 | GDP per capita is {1:$42,000|$48,000} in Oilstan and {1:$31,000|$36,000} in Greenmark. In Oilstan people work {48|50} hours a week, life expectancy is {71|72} years and most oil income goes to a few families. In Greenmark they work 35 hours and life expectancy is {82|83} years. | 오일스탄은 1인당 GDP가 높지만 오래 일하고 수명이 짧아요. | GDP는 오일스탄이 높다고 먼저 인정해요 ; 노동 시간, 수명, 분배로 뒤집어요 ; HDI나 중위 소득을 함께 보자고 결론지어요
we9 | In the farming country of Lumia, GDP per capita is only {1:$1,900|$2,400}. Most families grow their own food, look after their parents at home and help neighbours to build houses. Prices are about {a third|a quarter} of those in rich countries. None of this unpaid work is recorded. | 루미아 사람들은 먹을 것을 직접 기르고 서로 도와요. 이런 일은 기록에 안 잡혀요. | 시장 밖의 생산이 빠져 실제보다 낮게 나온다고 써요 ; 물가가 싸니 구매력 평가로 고쳐야 한다고 써요 ; 그래도 의료와 교육에 쓸 돈이 적다는 점은 GDP가 보여 준다고 균형을 잡아요
we10 | The government of Estra has an extra {1:£500m|£800m}. It could cut hospital waiting times from {1:18|22} to {1:9|11} weeks, or reduce class sizes from {35|38} to 25 pupils. {28%|31%} of the population is over 65, and {one in five|one in six} young people leaves school without a qualification. | 남는 예산으로 병원 대기 시간을 줄이거나 학급 크기를 줄일 수 있어요. | 한쪽을 고르면 다른 쪽이 기회비용이라고 정확히 써요 ; 노인 비율과 자격 없는 청년의 비율을 각각 근거로 써요 ; 효과가 언제 나타나는지로 판단해요
we10 | A poor country, Kalindo, spends {1:4%|5%} of its GDP on health and {1:6%|7%} on education. Malaria keeps {1:12%|15%} of children away from school on any day. A mosquito net costs {$4|$5}. | 가난한 나라에서 말라리아 때문에 학교에 못 가는 아이가 많아요. | 건강이 좋아야 교육의 효과도 나온다고 이어요 ; 모기장 값으로 싼 의료 지출의 효과를 보여요 ; 둘이 늘 상충하는 것은 아니라고 결론지어요
we11 | Coffee prices rose by {1:40%|55%} last year. Frost destroyed {1:15%|20%} of the crop in the largest producer. In the same year, {1:30|45} million people in Asia became regular coffee drinkers, and the cost of shipping {doubled|rose by 80%}. | 서리로 수확이 줄었고, 아시아에서 마시는 사람이 늘었고, 운송비도 올랐어요. | 공급 감소를 그래프로 보여요 ; 수요 증가와 운송비를 따로 설명해요 ; 단기는 수확, 장기는 수요가 중요하다고 나눠 판단해요
we11 | A chain of cafés raised the price of a latte from {1:£3.00|£3.20} to {1:£3.60|£3.90}. Its accountant says that beans are only {1:8%|10%} of the cost of a cup. Wages rose by {1:9%|11%} and rent by {12%|15%} in the same year. | 카페 라테 값이 올랐는데 원두는 비용의 일부뿐이에요. | 원두의 비중으로 수확의 영향이 작다고 계산해요 ; 임금과 임대료를 더 큰 원인으로 들어요 ; 원두 시장과 커피 한 잔의 시장을 구별해요
we12 | In Vessen, university is free and {1:58%|62%} of young people go. It costs taxpayers {1:£9bn|£11bn} a year. Graduates earn {1:35%|40%} more than other workers. {A plumber|A shop worker} asks why ordinary workers should pay for other people’s degrees. | 대학이 무료이고 졸업자는 더 많이 벌어요. 세금을 내는 배관공이 불평해요. | 더 버는 만큼은 개인의 이익이라고 인정해요 ; 사회 전체의 외부 편익을 따로 들어요 ; 초등은 무료, 대학은 대출처럼 나누는 방법을 제안해요
we12 | When the country of Mbeni made primary school free, the number of pupils rose by {1:45%|60%} in two years. The number of teachers rose by only {1:10%|12%}, so some classes now have {70|80} children. Reading scores have fallen slightly. | 초등학교를 무료로 하자 학생이 크게 늘었는데 선생님은 조금만 늘었어요. | 학생 수로 접근이 좋아졌다고 써요 ; 학급 크기와 점수로 질의 문제를 보여요 ; 무료만으로는 안 되고 선생님에 쓸 돈이 필요하다고 조건을 달아요
we13 | The minimum wage in Rosedale rises from {1:£9.50|£10.00} to {1:£11.40|£12.00}. A hotel with {1:60|80} cleaners says that it will buy machines and cut {1:10|12} jobs. A café owner says that staff now stay longer, so training costs have fallen by {30%|40%}. | 최저임금이 올랐어요. 호텔은 사람을 줄이고, 카페는 직원이 오래 남아 교육비가 줄었어요. | 오른 비율을 계산해서 써요 ; 호텔은 기계로 바꿀 수 있어 수요가 탄력적이라고 설명해요 ; 카페는 이직이 줄어드는 좋은 점을 보여 줘요
we13 | In a mining town, one company employs {1:70%|80%} of all workers and pays them {1:£8|£9} an hour, although each worker adds about {1:£14|£16} an hour to its revenue. The government sets a minimum wage of {1:£10|£11}. | 한 회사가 마을 사람 대부분을 고용하고 임금을 낮게 줘요. | 고용하는 회사가 하나뿐이라 임금을 누를 힘이 있다고 써요 ; 최저임금이 벌어다 주는 돈보다 낮으니 줄일 까닭이 없다고 계산해요 ; 경쟁이 심한 시장과는 결과가 다르다고 견주어요
we14 | A parcel firm grew from {1:20|30} to {1:200|260} vans. The cost of each delivery fell from {1:£6.00|£5.50} to {1:£3.80|£3.60}. It then bought rivals in {three|four} countries, and the cost rose again to {1:£4.50|£4.20} because its computer systems did not work together. | 택배 회사가 커지면서 비용이 줄었다가, 외국 회사를 사고 다시 늘었어요. | 숫자로 U자 모양의 장기평균비용을 그려요 ; 줄어든 까닭과 늘어난 까닭을 이름으로 써요 ; 가장 좋은 크기는 산업에 달렸다고 판단해요
we14 | A small bakery makes {1:300|400} cakes a day at {1:£2.10|£2.40} each. A factory makes {1:40,000|60,000} at {1:£0.70|£0.80} each. The small bakery sells its cakes for {1:£6|£7} and has a queue every morning. | 작은 빵집은 비용이 비싸지만 비싸게 팔리고, 공장은 훨씬 싸게 만들어요. | 두 비용의 차이로 규모의 경제를 보여요 ; 비용이 높아도 이윤이 날 수 있다고 써요 ; 질문은 이윤이 아니라 평균비용이라고 구별해요
we15 | On a price website, {1:140|200} sellers offer the same phone charger at prices between {1:£7.90|£8.40} and {1:£8.20|£8.80}. Anyone can open an account in ten minutes. However, buyers trust sellers with thousands of reviews and often pay {5%|8%} more to them. | 같은 충전기를 많은 판매자가 비슷한 값에 팔아요. 후기가 많은 판매자는 조금 더 받아요. | 완전경쟁의 가정과 맞는 것을 하나씩 짚어요 ; 후기는 정보와 상품이 똑같지 않다는 증거예요 ; 모형은 기준으로 쓸모 있다고 결론지어요
we15 | {Wheat|Rice} farmers in Halden cannot choose their price: they all sold at {1:£190|£210} a tonne last year. Five large companies buy {1:85%|90%} of the crop, and the government pays farmers {£40|£50} a tonne as a subsidy. | 농부는 값을 못 정해요. 하지만 사는 회사는 다섯 개뿐이고 정부가 보조금을 줘요. | 농부는 가격 수용자라 모형과 맞아요 ; 사는 쪽이 적고 보조금이 있어 어긋난다고 써요 ; 무엇을 설명하려는지에 따라 쓸모가 다르다고 판단해요
we16 | Four supermarkets sell {1:72%|78%} of all food in Carrick. When one cut the price of milk by {10p|15p}, the other three did the same within {two days|a day}, and nobody gained customers. Since then they have spent {1:£300m|£420m} on loyalty cards, apps and home delivery. | 슈퍼마켓 네 곳이 시장을 나눠 가져요. 우윳값 경쟁이 끝난 뒤 포인트 카드와 배달에 돈을 써요. | 우윳값 이야기로 서로 의존한다고 설명해요 ; 아무도 못 얻으니 값 경쟁을 피한다고 굴절수요곡선으로 써요 ; 비가격 경쟁에 쓴 돈을 근거로 써요
we16 | A new airline, HopAir, started flying a route shared by {two|three} large airlines. It charged {1:£45|£55} when the others charged {1:£120|£140}. The large airlines cut their prices to {1:£50|£60} until HopAir left {14|18} months later. The price then returned to {1:£115|£135}. | 새 항공사가 싸게 들어오자 큰 항공사들이 값을 내렸다가, 떠난 뒤 다시 올렸어요. | 경쟁자가 들어오면 값으로 싸운다는 근거로 써요 ; 떠난 뒤 값이 돌아온 것은 약탈적 가격이에요 ; 진입 장벽과 정부의 역할까지 판단해요
we17 | The government of Pelago gave every adult {1:£400|£600}. Spending rose quickly. Unemployment had been {1:11%|13%}, and factories were using only {1:68%|72%} of their capacity. One year later real GDP was {1:3.5%|4%} higher and inflation was 2%. | 실업이 많고 공장이 놀던 나라에서 돈을 나눠 줬더니 성장하고 물가는 안정됐어요. | 놀고 있던 자원으로 SRAS의 평평한 부분을 설명해요 ; 물가가 안 오른 숫자를 근거로 써요 ; 실제 성장과 잠재 성장을 구별해요
we17 | Unemployment in Zurania is {3%|3.5%} and firms cannot find workers. The government cuts income tax by {1:£12bn|£15bn} before an election. A year later real GDP has grown by {0.4%|0.5%}, inflation is {1:7%|9%} and imports have risen by {1:12%|15%}. | 이미 일손이 모자란 나라에서 세금을 깎았더니 물가와 수입이 늘었어요. | 완전고용에 가까워 생산이 거의 안 늘었다고 써요 ; 물가와 수입 숫자로 늘어난 수요가 어디로 갔는지 보여요 ; 공급 쪽을 키우는 투자가 필요하다고 결론지어요
we18 | The government of Fenwick spends {1:£2bn|£3bn} on a new railway in a region with {1:14%|16%} unemployment. {80%|85%} of the workers and materials are local. Economists estimate a multiplier of {1.8|2.0}. The money is borrowed, and the railway will open in {six|seven} years. | 실업이 많은 지역에 철도를 지어요. 돈은 빌리고 완성은 몇 년 뒤예요. | 지출 × 승수로 소득이 얼마나 느는지 계산해요 ; 지역 사람과 재료를 쓰니 새는 돈이 적다고 써요 ; 빚과 시간을 한계로 들고 철도의 장기 효과를 덧붙여요
we18 | To escape a recession, Corvia can spend {1:£5bn|£6bn} on roads or cut taxes by the same amount. Households save {1:25%|30%} of extra income, and imports take another {25%|30%}. Interest rates are already {0.25%|0.5%}. | 불황에서 도로에 쓰거나 세금을 깎을 수 있어요. 가계는 저축과 수입에 많이 써요. | 저축과 수입의 비율로 승수가 작다고 계산해요 ; 세금 감면은 처음부터 일부가 저축된다고 견주어요 ; 금리가 거의 0이라 통화정책이 못 도와준다고 써요
we19 | The currency of Kestria lost {1:20%|25%} of its value in a year. Hotels on the coast are full of foreign tourists. A {toy|shoe} factory that imports {1:70%|80%} of its materials has raised its prices by {1:16%|20%}. Petrol costs {1:22%|27%} more. | 통화 가치가 크게 떨어졌어요. 호텔은 꽉 찼지만 수입 재료를 쓰는 공장은 힘들어요. | 호텔을 수출의 예로 써요 ; 공장과 기름값으로 비용 상승을 보여요 ; 수입 재료의 비중에 따라 다르다고 판단해요
we19 | After its currency fell by {1:15%|18%}, the trade deficit of Morland first rose from {1:£4bn|£5bn} to {1:£5bn|£6bn}. {Eighteen|Twenty} months later it had fallen to {1:£2bn|£3bn}, as foreign buyers signed new contracts and people at home bought local goods. | 통화 가치가 떨어진 뒤 무역 적자가 처음에는 늘었다가 나중에 줄었어요. | 숫자를 시간 순서로 써서 J 곡선을 설명해요 ; 처음에는 계약이 이미 정해져 있어 탄력성이 낮다고 써요 ; 단기와 장기를 나눠 결론을 내려요
we20 | {30%|35%} of adults in Tessaly have no qualification, and technology firms cannot fill {1:40,000|55,000} jobs. The government plans free evening courses costing {1:£900m|£1.2bn} a year. The first students will finish in {two|three} years, just after the next election. | 기술 회사는 사람을 못 구하고, 정부는 무료 야간 강좌를 열려고 해요. | 빈 일자리와 자격 없는 어른을 이어 기술 불일치를 설명해요 ; LRAS가 오른쪽으로 간다고 그래프로 써요 ; 시간과 선거를 한계로 들어요
we20 | Brevia cut company tax from {1:28%|30%} to {1:18%|20%} and made it easier to dismiss workers. Investment by firms rose by {1:9%|11%} in {three|four} years. In the same period, the share of workers on short contracts rose from {1:12%|14%} to {1:26%|29%}. | 법인세를 낮추고 해고를 쉽게 했더니 투자와 단기 계약이 모두 늘었어요. | 투자 증가를 근거로 잠재 성장을 말해요 ; 단기 계약으로 누가 비용을 내는지 보여요 ; 수요가 약하면 효과가 작다는 조건을 달아요
we21 | A foreign {clothing|electronics} company opened a factory in Sumari and hired {1:8,000|11,000} people. It pays {1:$6|$7} a day, while farm workers earn {1:$3|$4}. It pays no tax for {ten|twelve} years, and {90%|85%} of its profit goes abroad. | 외국 회사가 공장을 열었어요. 임금은 농사보다 높지만 세금을 안 내고 이윤은 외국으로 가요. | 임금을 농사와 견주어 이익을 보여요 ; 세금과 이윤이 나가는 것을 한계로 써요 ; 기술 교육이나 지역 부품을 조건으로 달아요
we21 | {Small dairy farmers|Rice farmers} in Bantoro lost their market when cheaper imports arrived, and {1:30,000|45,000} moved to the city. At the same time, mobile phones became {60%|70%} cheaper, and {1:25,000|35,000} young people found work in online services for foreign clients. | 싼 수입품에 농부는 밀려났지만, 휴대폰이 싸지고 젊은이는 온라인 일자리를 얻었어요. | 얻은 사람과 잃은 사람의 수를 견주어요 ; 농부가 새 일로 옮기기 어렵다고 써요 ; 교육과 보상 정책이 있을 때 이익이 크다고 판단해요
we22 | Glenmoor charges {1:£40|£60} for each tonne of carbon. Emissions from power stations fell by {1:24%|31%} in five years as firms moved to wind power. Heating bills rose by {1:£190|£260} a year, and the government now returns {half|60%} of the revenue to poor families. | 탄소세 뒤 발전소의 배출이 줄었고 난방비가 올랐어요. 세금 일부를 가난한 가정에 돌려줘요. | 배출이 준 비율을 효과의 근거로 써요 ; 난방비로 역진성을, 돌려주는 돈으로 해결책을 보여요 ; 대신할 에너지가 있어서 성공했다고 까닭을 짚어요
we22 | After a carbon tax, a cement maker closed its plant in Halvor and opened one in a country without the tax. Halvor’s emissions fell by {1:2|3} million tonnes, but the new plant emits {1:2.6|3.7} million. {1:700|950} workers lost their jobs. | 탄소세를 피해 시멘트 공장이 다른 나라로 갔어요. 세계 전체의 배출은 오히려 늘었어요. | 두 숫자를 견주어 탄소 누출을 보여요 ; 한 나라만으로는 안 된다고 써요 ; 국제 협력이나 수입품 부담금을 조건으로 달아요
wb1 | {Aisha|Elena} runs a cake business as a sole trader. Sales have grown from {1:£60,000|£75,000} to {1:£210,000|£240,000} in three years. She needs {1:£80,000|£95,000} for a larger kitchen, and a customer has just threatened to sue her after a food allergy. She likes to make every decision herself. | 케이크 가게가 빨리 커져서 돈이 필요해요. 손님이 소송하겠다고도 했어요. | 소송 위험을 유한책임과 바로 이어요 ; 필요한 돈을 주식으로 모을 수 있다고 써요 ; 혼자 결정하고 싶은 마음을 반대 근거로 쓰고, 친구와 가족에게만 주식을 파는 방법을 제안해요
wb1 | {Marco|Daniel} is a self-employed {gardener|photographer} who earns {1:£38,000|£44,000} a year. He has no employees, no loans and only {1:£3,000|£4,000} of equipment. An accountant charges {£900|£1,200} a year to prepare company accounts, which anyone could then read. | 혼자 일하는 사람이에요. 빚도 직원도 없고, 회사가 되면 회계 비용이 들고 장부가 공개돼요. | 위험이 작아 유한책임의 이익이 작다고 써요 ; 회계 비용을 소득과 견주어요 ; 커지거나 사람을 뽑을 때 다시 생각하라고 조건을 달아요
wb2 | A coffee chain, BeanWell, pays farmers {1:20%|25%} above the market price. This adds {8p|10p} to each cup. A survey found that {1:64%|71%} of customers support the idea, but only {1:23%|28%} would pay more. Staff turnover is {12%|15%}, compared with {1:35%|40%} in the industry. | 농부에게 값을 더 쳐주는 커피 회사예요. 손님은 지지하지만 돈을 더 내겠다는 사람은 적어요. | 말과 행동의 차이를 두 숫자로 보여요 ; 이직률이 낮은 것을 숨은 이익으로 써요 ; 목표 시장이 윤리를 중요하게 여기면 이익이라고 조건을 달아요
wb2 | A clothing brand promised to use only recycled cotton. A journalist then showed that only {1:12%|15%} of its cotton was recycled. Its share price fell by {1:17%|22%} in a week, and {two|three} department stores stopped selling its products. | 재활용 면만 쓴다던 브랜드의 거짓말이 드러났어요. | 그린워싱의 비용을 주가와 거래처로 보여요 ; 진짜로 하는 것과 홍보만 하는 것을 구별해요 ; 증거를 공개할 때만 이익이라고 결론지어요
wb3 | {Two friends|Two sisters} want to open a {vegan|Korean} restaurant in a town of {1:40,000|55,000} people. They have {1:£50,000|£65,000}. A research company would charge {1:£6,000|£8,000} for a full study. Their own online survey got 45 answers, mostly from friends. | 두 사람이 식당을 열려고 해요. 조사 회사는 비싸고, 직접 한 설문은 친구들이 답했어요. | 조사비가 가진 돈의 몇 %인지 계산해요 ; 친구들의 답은 편향된 표본이라고 써요 ; 푸드 트럭으로 작게 시험하는 싼 방법을 제안해요
wb3 | A start-up spent {1:£40,000|£55,000} and {eight|ten} months on market research for a {smart water bottle|sleep-tracking ring}. {1:78%|83%} of people said that they would buy it. While the firm was still asking questions, a rival launched a similar product and won {30%|35%} of the market. | 조사에 열 달을 쓰는 사이 경쟁사가 먼저 내놨어요. | 산다고 말한 비율이 실제 구매는 아니라고 써요 ; 늦어진 것의 기회비용을 점유율로 보여요 ; 빨리 변하는 시장에서는 짧은 조사가 낫다고 판단해요
wb4 | StreamBox is a new video service. Its rivals charge {1:£10|£12} a month. StreamBox plans to charge {1:£4|£5} for the first year. Each user costs {1:£6|£7} a month to serve. It has {1:£9m|£12m} in the bank and hopes to have {1:2|3} million users in a year. | 새 영상 서비스가 원가보다 싸게 시작하려고 해요. | 한 사람마다 매달 얼마씩 손해인지 계산해요 ; 가진 돈으로 얼마나 버틸지 견주어요 ; 값을 올린 뒤에도 남을지는 손님의 충성도에 달렸다고 써요
wb4 | {A new soap brand|A new chocolate brand} uses expensive natural ingredients. It costs {1:£3.20|£2.80} to make, and similar products sell for {1:£7|£6}. The owner wants to start at {1:£3.50|£3.00} to win customers quickly from supermarkets’ own brands. | 비싼 재료를 쓰는 새 브랜드가 아주 싸게 시작하려고 해요. | 한 개에 남는 돈을 계산해서 얼마나 적은지 보여요 ; 싼 값이 고급 이미지를 해친다고 4P로 이어요 ; 한 번 싸면 올리기 어렵다고 쓰고 다른 전략을 추천해요
wb5 | {GreenBuild|SunRoof} installs solar panels. In its first year it made a profit of {1:£45,000|£60,000}. However, customers pay after 90 days, while suppliers must be paid within {14|21} days. In March it had only {1:£2,000|£3,000} in the bank and wages of {1:£18,000|£23,000} to pay. | 이익은 나는데 손님이 늦게 돈을 내서 월급 줄 돈이 모자라요. | 들어오는 날과 나가는 날의 차이를 숫자로 써요 ; 이익이 있어도 망할 수 있다고 이어요 ; 당좌대월이나 선금을 해결책으로 제안해요
wb5 | An online {game|language} app has {1:£3m|£4m} from investors, so it can pay its bills for {three|four} years. It loses {1:£80,000|£95,000} every month and has no plan to charge its users. The investors now ask when it will make a profit. | 투자금이 많아 현금은 넉넉하지만 매달 손해를 봐요. | 현금은 있어도 이익이 없으면 언젠가 끝난다고 써요 ; 투자금이 몇 달을 버티는지 계산해요 ; 처음에는 현금, 길게는 이익이라고 나눠요
wb6 | A software firm grew from {1:12|15} to {1:90|110} employees in two years. The founder still has {1:22|25} people reporting directly to her. Staff wait up to {five|six} days for an answer. A consultant suggests adding two levels of managers. | 창업자 한 사람에게 직원 스무 명 넘게 보고해요. 답을 며칠씩 기다려요. | 통제 범위의 숫자로 문제를 보여요 ; 단계를 늘리면 답은 빨라지지만 위아래가 멀어진다고 써요 ; 팀장 한 단계만 두는 중간 방법을 추천해요
wb6 | A bank has {nine|ten} levels between the chief executive and its branches. A new idea takes {1:seven|eight} months to be approved, and an online rival has taken {1:14%|17%} of its customers. Removing three levels would save {1:£11m|£14m} but cost {1:260|320} managers their jobs. | 은행의 단계가 너무 많아 느려요. 단계를 줄이면 돈은 아끼지만 관리자가 일자리를 잃어요. | 승인에 걸리는 시간을 고객 손실과 이어요 ; 아낄 돈과 사기 저하를 견주어요 ; 은행은 위험 관리가 필요해 너무 납작하면 안 된다고 조건을 달아요
wb7 | A hospital wants its {1:600|800} nurses to record notes on tablets. In a trial, notes took {20%|25%} less time after {three|four} weeks, but in the first week they took longer. Older nurses are worried, and the union says that nobody asked them. | 병원이 태블릿 기록으로 바꾸려고 해요. 처음에는 느리고, 간호사에게 묻지 않았어요. | 저항의 까닭이 두려움과 소통 부족이라고 짚어요 ; 시험 결과를 설득에 쓰고 교육을 붙여요 ; 태블릿을 먼저 배운 간호사를 변화 담당으로 세우자고 추천해요
wb7 | A {shoe|glass} factory loses {1:£300,000|£400,000} a month and will close in {ten|twelve} weeks unless night work begins. The workers do not want to change their shifts. Managers could talk to every team, pay {1:8%|10%} more for nights, or simply give an order. | 공장이 곧 문을 닫을 위기라 야간 근무가 필요해요. | 남은 시간으로 긴 참여가 어렵다고 써요 ; 세 방법을 비용과 시간으로 견주어요 ; 솔직한 정보와 협상을 섞어 추천해요
wb8 | A delivery company pays riders {1:£4|£5} for each parcel. Riders deliver {1:18%|22%} more than before, but accidents have doubled and {1:45%|55%} of riders leave within six months. In a survey they said that they feel {“like a number”|“like machines”}. | 건당 돈을 주자 배달은 늘었지만 사고와 이직도 늘었어요. | 배달이 는 숫자로 테일러를 지지해요 ; 이직률과 설문을 매슬로와 허즈버그에 이어요 ; 돈은 필요하지만 충분하지 않다고 결론지어요
wb8 | A games studio cannot match the salaries of its rivals, which are {1:20%|25%} higher. It lets staff spend one day a week on their own ideas and choose their working hours. Only {1:6%|8%} of staff leave each year. However, since rents rose sharply, {four|five} good designers have asked for more money. | 월급은 낮지만 자유가 많은 게임 회사예요. 집세가 오르자 돈을 더 달라는 직원이 생겼어요. | 낮은 이직률을 자율과 이어 동기 요인을 설명해요 ; 집세 이야기로 기본 욕구와 위생 요인을 보여요 ; 직원의 상황에 따라 다르다고 판단해요
wb9 | A supermarket keeps {1:six|seven} days of fresh food and throws away {1:9%|11%} of it. With just-in-time deliveries it could keep two days, save {1:£1.8m|£2.3m} a year and use the space to sell more. Last winter, snow closed the main road for {four|five} days. | 신선식품을 많이 버리는 슈퍼예요. JIT면 아끼지만 지난겨울 눈으로 길이 막혔어요. | 버리는 비율과 아낄 돈을 이익으로 써요 ; 길이 막힌 날수를 남는 재고와 견주면 얼마나 비는지 계산돼요 ; 신선식품은 JIT, 통조림은 여유 재고로 나누자고 추천해요
wb9 | FreshCo buys salad from one farm {20|30} km away, with deliveries twice a day. Costs fell by {1:12%|15%}. In July the farm’s water pump broke, and the shelves were empty for {three|four} days. {1:7%|9%} of customers have not come back. | 농장 한 곳에서 하루 두 번 받아요. 고장이 나자 선반이 비었어요. | 줄어든 비용과 잃은 손님을 견주어요 ; 문제는 JIT 자체보다 공급자가 하나인 것이라고 짚어요 ; 두 번째 농장을 두자고 추천해요
wb10 | Company A is a call centre with {1:2,400|3,000} employees and sales of {1:£48m|£60m}. Company B designs apps with {1:85|110} employees and sales of {1:£130m|£165m}. A government grant is available only to “small firms with fewer than 250 employees”. | 직원이 많은 콜센터와 직원이 적은 앱 회사예요. 직원 수로 지원금을 줘요. | 직원 한 사람당 매출을 계산해 차이를 보여요 ; 앱 회사가 지원금을 받는 게 맞는지 물어요 ; 목적에 따라 잣대를 섞자고 결론지어요
wb10 | A {farm|car wash} replaced {1:40|50} workers with machines. It now has {1:12|15} employees. Its sales rose from {1:£3m|£4m} to {1:£5m|£6.5m}, and it uses equipment worth {1:£9m|£12m}. A newspaper wrote that the business is “shrinking”. | 사람을 기계로 바꿔 직원은 줄고 매출은 늘었어요. 신문은 작아지고 있다고 썼어요. | 직원 수와 매출이 반대로 움직인다고 써요 ; 쓰는 자본도 잣대라고 보여요 ; 자본집약적인 회사에는 직원 수가 안 맞는다고 판단해요
wb11 | A family {hotel|toy shop} makes a profit of {1:£90,000|£120,000} a year. The owners, aged {58|61}, could earn {1:£40,000|£55,000} more by opening on Sundays and using cheaper suppliers. They prefer to keep their loyal staff and to give the business to their daughter. | 가족 회사가 돈을 더 벌 수 있지만 직원과 딸에게 물려줄 것을 생각해요. | 얼마를 포기하는지 숫자로 써요 ; 이익 만족과 생존이 목표가 될 수 있다고 써요 ; 주주가 있는 회사라면 다르다고 견주어요
wb11 | A medicine company sells a new drug for {1:£3,000|£4,500} a year. It costs {1:£200|£300} to make, but research cost {1:£800m|£900m}. Patients are protesting. The directors say that without high profits there would be no new drugs, and shareholders expect a dividend. | 약값이 비싸서 환자들이 항의해요. 회사는 연구비가 필요하다고 해요. | 만드는 비용과 연구비를 나눠 설명해요 ; 이해관계자가 서로 부딪히는 것을 보여요 ; 나라마다 값을 다르게 하는 방법을 제안해요
wb12 | The manager of a {gym|bookshop} writes a SWOT analysis in one afternoon. Strengths: “good staff”. Weaknesses: “small”. Opportunities: “health trend”. Threats: “competition”. She then spends {1:£30,000|£45,000} on a second shop. Membership data and customer complaints were not used. | 반나절 만에 막연한 SWOT을 쓰고 큰돈을 썼어요. | 막연한 말 하나를 골라 왜 쓸모없는지 써요 ; 자료를 안 쓴 것을 문제로 짚어요 ; 증거와 순위가 있으면 쓸모 있다고 조건을 달아요
wb12 | {TrailBikes|PedalPro} listed “our own repair service” as a strength and “cities are building cycle lanes” as an opportunity. It opened {three|four} repair vans in cities, and sales rose by {1:26%|31%}. Eight months later a new import tax, which was not on the list, raised its costs by {1:9%|12%}. | 강점과 기회를 이어 성공했지만, 목록에 없던 세금이 생겼어요. | 강점과 기회를 이은 전략이 매출로 이어졌다고 써요 ; 세금은 SWOT이 한때의 사진일 뿐이라는 근거예요 ; 자주 고치고 PESTEL과 함께 쓰자고 추천해요
wb13 | {2:Hana|Leo} makes shoes for people with very wide feet. There are about {1:60,000|80,000} such customers in the country. They pay {1:£95|£110} a pair, while ordinary shoes cost {1:£45|£50}. {2:She|He} can make {1:3,000|4,000} pairs a year and has no money for television advertising. | 발이 넓은 사람을 위한 신발이에요. 비싸게 팔리지만 만들 수 있는 양이 적어요. | 만들 수 있는 양이 틈새 수요의 몇 %인지 계산해요 ; 비싼 값으로 마진이 크다고 써요 ; 큰 회사가 들어오면 위험하다고 쓰고 이름을 알리자고 해요
wb13 | A small firm sells gluten-free {bread|pasta}. Ten years ago it had {1:70%|80%} of a tiny market. Now the market is {eight|ten} times larger, and three supermarkets sell their own versions for {1:30%|35%} less. The firm’s share is {1:9%|11%}. | 작던 시장이 커지자 슈퍼들이 싸게 들어왔어요. | 점유율은 줄었지만 시장이 커져 매출은 늘었는지 계산해 봐요 ; 틈새가 커지면 큰 회사가 온다고 써요 ; 더 좁은 틈새나 품질로 옮기라고 추천해요
wb14 | Sales of a {fitness watch|board game} have been flat for {two|three} years. The marketing manager believes that the product is in decline and wants to stop advertising. After a rival did the same with its product, its sales fell by {1:40%|50%} in a year. | 판매가 멈추자 쇠퇴기라며 광고를 끊으려고 해요. | 멈춘 것은 성숙기일 수도 있다고 써요 ; 광고를 끊어 스스로 쇠퇴를 만든 예를 써요 ; 확장 전략을 먼저 해 보라고 추천해요
wb14 | A {toy|snack} became popular after a video went viral. Sales rose from {1:2,000|3,000} to {1:900,000|1,200,000} a month and then fell to {1:20,000|30,000} within {five|six} months. The company had just built a second factory for {1:£6m|£8m}. | 유행으로 갑자기 팔렸다가 금방 사라졌어요. 공장은 이미 지었어요. | 보통 모양과 다른 곡선이라 예측이 틀렸다고 써요 ; 공장에 쓴 돈으로 틀린 예측의 비용을 보여요 ; 유행 상품은 빌리거나 맡겨 만들라고 추천해요
wb15 | ModaPlus has {1:45|60} shops. Rent costs {1:£14m|£19m} a year. Online sales are {1:38%|44%} of the total and growing. However, {1:32%|36%} of online orders are returned, compared with {1:8%|9%} in shops, and each return costs {£6|£7}. | 임대료가 비싼 옷 회사예요. 온라인은 늘지만 반품이 많아요. | 임대료를 아끼는 것과 반품 비용을 견주어요 ; 반품률의 차이를 입어 보는 것과 이어요 ; 잘되는 매장만 남기는 중간 방법을 추천해요
wb15 | {Velvet|Oak & Linen} sells suits to customers with an average age of {54|57}. They visit a shop {three|four} times before a wedding and value the staff’s advice. Only {1:11%|13%} of sales are online. A new manager wants to close all {1:16|18} shops to copy a teenage fashion brand. | 나이 많은 손님이 상담받으며 정장을 사요. 새 관리자가 매장을 모두 닫으려 해요. | 목표 시장의 나이와 행동을 근거로 써요 ; 상담이 이 회사의 강점이라고 써요 ; 다른 브랜드의 전략을 그대로 베끼면 안 된다고 결론지어요
wb16 | {BrightBikes Ltd|Maple Foods Ltd} needs {1:£4m|£5m} for a factory. It already has loans of {1:£3m|£4m}, and interest rates have risen to {1:8%|9%}. Its profit was {1:£900,000|£1.1m} last year. The founders own {70%|75%} of the shares and want to stay in control. | 빚이 이미 있고 금리가 높아요. 창업자는 통제권을 지키고 싶어 해요. | 새 대출의 한 해 이자를 계산해 이익과 견주어요 ; 주식을 팔면 지분이 얼마나 줄지 말해요 ; 둘을 섞거나 임대하는 방법을 추천해요
wb16 | A plc that makes {medical masks|batteries} has no debt and stable profits of {1:£12m|£15m} a year. It needs {1:£20m|£25m}. A bank offers a loan at {4%|4.5%} for ten years. Its share price has fallen by {1:35%|40%} because of problems in the whole stock market. | 빚이 없고 이익이 안정된 회사예요. 주가는 시장 전체 때문에 떨어졌어요. | 이자를 계산해 이익으로 충분히 낼 수 있다고 써요 ; 주가가 낮을 때 주식을 팔면 더 많이 팔아야 한다고 써요 ; 이번에는 대출이 낫다고 분명히 결론지어요
wb17 | {2:Nadia|Tomas} plans a café with fixed costs of {1:£6,000|£7,200} a month. An average customer spends {1:£5.00|£6.00} and costs {1:£2.00|£2.40}. {2:She|He} expects {1:80|85} customers a day for 26 days. The figures come from a friend’s café in a larger city. | 카페를 열려고 해요. 자료는 더 큰 도시의 친구 카페에서 왔어요. | 손익분기점을 계산하고 예상 손님과 견주어요 ; 안전 한계가 얼마나 되는지 써요 ; 자료가 다른 도시 것이라 믿을 만하지 않다고 써요
wb17 | A café’s break-even chart shows {1:1,800|2,100} customers a month. In {summer|July} it serves {1:3,200|3,600} but in {winter|January} only {1:1,100|1,300}. It sells {24|30} different products with very different profit margins, and it gives {10%|15%} off to students. | 계절마다 손님이 크게 다르고, 상품마다 남는 돈이 달라요. | 여름과 겨울을 손익분기점과 견주어요 ; 상품이 여러 개라 한 가지 공헌이익을 쓸 수 없다고 써요 ; 달마다 따로 계산하면 쓸모 있다고 판단해요
wb18 | Two {hotel|restaurant} groups both have a net profit margin of {1:12%|14%}. Group A rents its buildings, and Group B owns buildings worth {1:£300m|£420m}. Group B’s ROCE is {1:4%|5%}, and Group A’s is {1:22%|26%}. Group B’s buildings gained {1:£25m|£30m} in value last year. | 이익률은 같은데 건물을 가진 쪽의 ROCE가 훨씬 낮아요. | 이익률만 보면 같지만 ROCE가 다르다고 써요 ; 건물 때문에 쓰는 자본이 커서 그렇다고 설명해요 ; 건물값이 오른 것은 비율에 안 나온다고 한계를 써요
wb18 | {SnapFit|ZipGym} reports a gross margin of {1:62%|66%} and a current ratio of {1:2.1|2.4}. Its accounts are {ten|eleven} months old. Since then a rival has opened {four|five} gyms nearby, the best trainer has left, and online reviews have fallen from {4.6|4.7} to {3.2|3.4} stars. | 숫자는 좋지만 열 달 전 것이고, 그 뒤 나쁜 일이 많았어요. | 좋은 비율을 먼저 인정해요 ; 지난 자료라 앞날을 못 보여 준다고 써요 ; 후기와 직원 같은 숫자 밖의 정보를 함께 쓰자고 추천해요
wb19 | At {Everline|Norwick}, an insurance firm, every new employee learns the company song and hears stories about the founder. Only {1:4%|5%} leave each year. In {2015|2018} a young manager suggested selling insurance online. She was told that “we do not do things that way”, and online rivals now have {1:40%|46%} of the market. | 문화가 강해 직원이 안 떠나지만, 새 생각을 막아 온라인에서 뒤처졌어요. | 낮은 이직률을 좋은 점으로 써요 ; 거절한 이야기를 점유율과 이어요 ; 문화의 세기보다 내용이 환경에 맞는지가 중요하다고 결론지어요
wb19 | An airline has a strong safety culture. Any worker can stop a flight, and nobody is punished for reporting a mistake. Last year staff reported {1:1,400|1,900} small problems. Delays cost {1:£3m|£4m}, but there has been no serious accident for {18|22} years. | 누구나 비행을 멈출 수 있는 안전 문화예요. 늦어지는 비용은 들지만 사고가 없어요. | 늦어진 비용과 사고가 없는 것을 견주어요 ; 가치가 공유돼 감독이 덜 필요하다고 써요 ; 산업에 맞는 문화라 장점이라고 판단해요
wb20 | {Crusty’s|Golden Loaf} makes {1:40|50} kinds of bread in batches of {1:200|250}. A supermarket offers a contract for {1:30,000|40,000} identical loaves a day at {1:62p|70p} each. A flow line costs {1:£1.5m|£1.9m} and would reduce unit cost from {1:58p|66p} to {1:41p|47p}. | 여러 빵을 묶음으로 만드는 빵집에 슈퍼가 큰 계약을 제안했어요. | 한 개에 아끼는 돈을 계산해 기계값을 며칠 만에 갚는지 어림해요 ; 손님 하나에 기대는 위험을 써요 ; 묶음 생산도 일부 남기자고 추천해요
wb20 | A bakery’s customers come for its {sourdough|birthday cakes}, which change every week. Demand is growing by {1:15%|18%} a year. A flow line could make {ten|twelve} times more, but it must run for at least {16|18} hours a day, and it can make only {two|three} shapes. | 매주 바뀌는 빵이 인기예요. 흐름 생산은 종류가 적고 오래 돌려야 해요. | 늘어나는 수요가 기계의 양에 한참 못 미친다고 견주어요 ; 다양함이 이 가게의 강점이라고 써요 ; 셀 생산이나 큰 오븐을 대신 추천해요
wb21 | A maker of {car seats|bicycle helmets} checks products at the end of the line. It throws away {1:6%|7%} of them, which costs {1:£420,000|£530,000} a year, and last year {1:three|four} faulty products still reached customers. TQM training would cost {1:£250,000|£310,000} and take a year. | 마지막에만 검사해서 많이 버리고, 그래도 불량이 나가요. | 버리는 비용과 교육 비용을 견주어요 ; 안전 제품이라 불량 하나가 치명적이라고 써요 ; 바꾸는 동안에는 마지막 검사도 남기자고 추천해요
wb21 | A factory that makes {plastic spoons|paper cups} uses {60%|65%} temporary workers, who stay for about {three|four} months. A manager wants to introduce quality circles. A machine with a camera could check every item for {1:£35,000|£48,000}. | 임시 직원이 많은 공장에 품질 분임조를 만들려고 해요. 카메라 기계는 더 싸요. | 몇 달 만에 떠나는 직원은 책임감을 갖기 어렵다고 써요 ; 카메라 값을 해마다 하는 교육과 견주어요 ; 단순하고 싼 제품에는 품질 관리로 충분하다고 결론지어요
wb22 | A {hospital|supermarket} needs a new manager. {Grace|Omar} has worked there for {nine|eleven} years and knows every team, but the last {two|three} managers from inside changed nothing. An external candidate raised sales by {1:19%|24%} at a rival and asks for {1:£14,000|£18,000} more. | 오래 일한 내부 사람과, 성과를 냈지만 비싼 외부 사람이 있어요. | 회사에 지금 필요한 것이 안정인지 변화인지 먼저 정해요 ; 지난 내부 관리자들의 결과를 근거로 써요 ; 월급 차이를 매출 효과와 견주어요
wb22 | A fast-growing {software|delivery} firm needs {1:12|15} team managers in {six|eight} weeks. It has {1:140|170} employees, most of them under 27. External recruitment costs {1:£7,000|£9,000} per person and takes ten weeks. Last year {four|five} good workers left because they saw no future there. | 빨리 크는 회사가 관리자를 여러 명 급히 뽑아야 해요. 승진 기회가 없어 떠난 직원도 있어요. | 외부 채용은 시간이 안 맞는다고 써요 ; 떠난 직원으로 승진의 동기 효과를 보여요 ; 젊은 직원의 경험 부족을 교육으로 채우자고 조건을 달아요
wb23 | In a {design agency|video game studio}, a new manager let the team vote on every decision. Ideas improved, and the firm won {two|three} awards. However, a project with a fixed deadline finished {five|six} weeks late, and the client asked for {1:£60,000|£80,000} back. | 모두가 투표로 정하자 아이디어는 좋아졌지만 마감을 못 지켰어요. | 상을 받은 것을 창의성의 근거로 써요 ; 늦어진 비용을 숫자로 써요 ; 기획은 민주적으로, 마감 앞에서는 지시로 바꾸자고 결론지어요
wb23 | A {2:restaurant kitchen|building site} has {1:18|24} workers, and most have less than {three|four} months of experience. The {2:head chef|site manager} gives short, clear orders and accepts no discussion. There have been no accidents this year, but {1:55%|60%} of workers leave within a year. | 경험이 적은 직원이 많은 위험한 일터예요. 명령으로 이끌어 사고는 없지만 많이 떠나요. | 위험과 경험 부족을 권위적 방식의 근거로 써요 ; 이직률로 대가를 보여요 ; 경험이 쌓이면 참여를 늘리자고 조건을 달아요
wb24 | {2:Sofia|Ken} sold sweets at school when {2:she|he} was nine and started {three|four} businesses before the age of 25. Two of them failed. {2:She|He} says, “I learned to read a cash flow forecast only after I had lost {1:£20,000|£30,000}.” The latest firm employs {1:70|95} people. | 어릴 때부터 장사를 했고, 실패하며 배웠어요. | 어릴 때 장사한 것은 타고난 쪽의 근거로 써요 ; 실패에서 배웠다는 말은 만들어지는 쪽의 근거예요 ; 성격과 배움이 함께 필요하다고 결론지어요
wb24 | A training programme for young entrepreneurs gives {1:200|250} people a mentor, a course in finance and a loan of {1:£5,000|£6,000}. After three years {1:58%|63%} of their firms are still trading, compared with {1:41%|44%} of similar firms without the programme. The programme chose only people who already had a business plan. | 교육을 받은 사람의 회사가 더 많이 살아남았어요. 하지만 이미 계획이 있던 사람만 뽑았어요. | 두 생존율의 차이를 교육의 근거로 써요 ; 뽑을 때부터 다른 사람들이라 비교가 공정하지 않다고 써요 ; 돈과 도움도 원인일 수 있다고 덧붙여요
wb25 | A UK {shirt|jacket} maker pays workers {1:£12|£13} an hour. In another country it would pay {1:£2|£2.50}, but transport would add {1:£1.50|£1.80} to each item, and orders would take {eight|nine} weeks instead of {one|two}. {1:220|260} people would lose their jobs in a small town. | 임금이 싼 나라로 옮기려고 해요. 운송비와 시간이 늘고 마을 사람들이 일자리를 잃어요. | 임금 차이를 운송비와 함께 견주어요 ; 유행하는 옷은 늦으면 안 팔린다고 써요 ; 기본 상품만 옮기는 방법을 추천해요
wb25 | A clothing brand moved production abroad and cut costs by {1:35%|42%}. Two years later a newspaper found children working for a supplier’s supplier. Sales fell by {1:11%|14%}. The brand now spends {1:£2m|£2.6m} a year on checks, and customers still mention the story online. | 옮겨서 비용은 줄었지만 하청의 아동 노동이 드러났어요. | 줄어든 비용과 줄어든 매출을 견주어요 ; 하청의 하청까지 보기 어렵다고 써요 ; 처음부터 점검 비용을 넣고 계산하자고 추천해요
wb26 | {FreshMart|ValuFoods} has {1:180|220} stores. It can open {ten|twelve} new stores a year at {1:£3m|£3.5m} each, or buy a rival with {1:90|110} stores for {1:£400m|£520m}. The rival uses a different computer system, and {1:25|30} of its stores are within one kilometre of the chain’s own stores. | 매장을 조금씩 늘리거나 경쟁사를 한 번에 살 수 있어요. | 매장 하나당 값을 계산해 두 방법을 견주어요 ; 자체 성장이면 같은 수를 여는 데 몇 년이 걸리는지 써요 ; 겹치는 매장과 시스템을 숨은 비용으로 들어요
wb26 | After a supermarket bought a rival, it expected to save {1:£50m|£65m} a year. In the first year it saved {1:£18m|£24m}, and {1:1,900|2,400} staff left. The competition authority made it sell {1:35|42} stores. In the third year savings reached {1:£55m|£70m}. | 인수한 첫해는 기대에 못 미쳤지만 셋째 해에는 넘었어요. | 숫자를 해마다 견주어 시간이 걸린다고 써요 ; 떠난 직원과 팔아야 한 매장을 비용으로 써요 ; 돈을 버틸 수 있는 회사에만 낫다고 조건을 달아요
wb27 | {A family garage|A small print shop} never writes a budget, because “we know our business”. In {1:May|October} it bought a machine for {1:£24,000|£31,000}. In {1:June|November} it could not pay its {tax bill|insurance} and had to borrow at {1:19%|24%} interest. | 예산 없이 기계를 샀다가 다음 달 세금을 못 냈어요. | 순서를 짚어 예산이 있었다면 알았을 거라고 써요 ; 비싼 이자를 예산이 없는 비용으로 써요 ; 간단한 예산이라도 충분하다고 균형을 잡아요
wb27 | The owner of a {flower|gift} shop spends {six|seven} hours a week on a detailed budget. In {spring|December} a sudden trend doubled demand, but the budget did not allow extra stock, and she lost sales of about {1:£7,000|£9,500}. | 예산에 너무 매달려 갑자기 늘어난 수요를 놓쳤어요. | 쓴 시간의 기회비용을 말해요 ; 굳은 예산 때문에 놓친 매출을 써요 ; 달마다 고치는 유연한 예산을 추천해요`;
for (const l of T.trim().split('\n')) { const [id, t, ko, u] = l.split(' | '), x = ESSAYS.find(e => e.id === id), U = (u || '').split(' ; '); if (!x || U.length !== 3) { console.error('cases', l.slice(0, 80)); continue; } (CASES[id] = CASES[id] || []).push({ t, ko, u: U }); }
}
// v번째 사례를 씨앗 v로 채운다. 홀짝으로 두 사례가 번갈아 나온다
var caseAt = (id, v) => { const L = CASES[id]; if (!L) return null; const c = L[v % L.length], r = hvR(v * 7919 + 13), k = {}; return { ...c, t: c.t.replace(/\{(?:(\d):)?([^}]*\|[^}]*)\}/g, (m, g, o) => { const O = o.split('|'), i = g ? (k[g + O.length] ??= r(0, O.length - 1)) : r(0, O.length - 1); return O[i]; }) }; };

;
/* 생활 속 상황으로 만든 시험형 문제. HV와 같은 약속(부분, 줄 수, 배점은 늘 같다) */
{
const F = (a, b) => `<span class="fr"><i>${a}</i><i>${b}</i></span>`, n = (x, d = 2) => String(+(+x).toFixed(d)).replace('-', '−'), f2 = (x, d = 2) => (+x).toFixed(d).replace('-', '−'), s3 = x => { const t = (+x).toPrecision(3); return (/e/.test(t) ? String(+t) : t).replace('-', '−'); }, k = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' '), P = (u, q, ko, ...c) => ({ u, q, ko, c: c.map(([a, b]) => [1, a, b]) }), H = (s, t, q, ko, ...p) => ({ s, t, q, ko, p });
const Phi = z => { const t = 1 / (1 + .3275911 * Math.abs(z) / Math.SQRT2), x = Math.abs(z) / Math.SQRT2, e = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - .284496736) * t + .254829592) * t * Math.exp(-x * x); return z < 0 ? (1 - e) / 2 : (1 + e) / 2; }, C = (a, b) => { let r = 1; for (let i = 1; i <= b; i++) r = r * (a - i + 1) / i; return Math.round(r); };
const N0 = Object.keys(HV);
Object.assign(HV, {
hm32: r => { const A = r.p([800, 900, 1200]), q = r.p([.7, .75, .8]), x = r.p(['phone', 'laptop', 'games console']), a2 = A * q * q, L = r.p([200, 250, 300]), t = Math.log(L / A) / Math.log(q); return H('math', '중고값이 떨어지는 속도', `A new ${x} costs £${A}. Its second-hand value after t years is modelled by V = £${A} × ${q}<sup>t</sup>.`, `새 ${{ phone: '휴대폰', laptop: '노트북', 'games console': '게임기' }[x]}의 중고값 모델이에요.`,
  P('m3', 'State the percentage by which the value falls each year, and find the value after 2 years.', '해마다 몇 % 떨어지고, 2년 뒤 값은?', ['비율', `1 − ${q} = ${n(1 - q)}, so ${n((1 - q) * 100, 0)}% each year`], ['값', `£${A} × ${q}² = £${f2(a2)}`]),
  P('m3', `The owner wants to sell it when it is worth £${L}. Find when this happens, in years to 1 decimal place.`, `£${L}가 되는 때는?`, ['식을 세움', `${q}<sup>t</sup> = ${F(L, A)}`], ['양쪽에 로그', `t = log(${L} ÷ ${A}) ÷ log ${q}`], ['답', `t = ${n(t, 1)} years`]),
  P('m8', 'Give one reason why the model may not be accurate after ten years.', '10년 뒤에는 모델이 안 맞을 수 있는 까닭은?', ['현실과 이음', 'The device may stop working and be worth nothing, or a rare model may become more valuable.'])); },
hm33: r => { const R = r.p([20, 30, 40]), c = R + r.p([2, 3, 5]), T = r.p([12, 18, 24]), w = 360 / T, h = c + R / 2, t0 = 120 / w, t1 = 240 / w; return H('math', '관람차에서 보이는 풍경', `The height h metres of a seat on a big wheel, t minutes after it leaves the bottom, is h = ${c} − ${R} cos(${n(w)}t)°.`, '관람차 자리의 높이예요. 각은 도(°)로 재요.',
  P('m14', 'Find the greatest height, the least height and the time for one turn.', '가장 높은 높이, 가장 낮은 높이, 한 바퀴의 시간은?', ['최대', `${c} + ${R} = ${c + R} m`], ['최소', `${c} − ${R} = ${c - R} m`], ['주기', `360 ÷ ${n(w)} = ${T} minutes`]),
  P('m9', `The sea can be seen when the seat is higher than ${h} m. For how many minutes in each turn can the sea be seen?`, `${h} m보다 높을 때 바다가 보여요. 한 바퀴에 몇 분 동안 보이나요?`, ['식을 정리', `${c} − ${R} cos θ = ${h}, so cos θ = −${F(1, 2)}`], ['두 각', 'θ = 120° and 240°'], ['두 시각', `t = ${n(t0)} and t = ${n(t1)}`], ['빼기', `${n(t1 - t0)} minutes`])); },
hm34: r => { const a = r.p([1, 2]), p0 = r.p([10, 12, 14]), cst = r.p([2, 4]), N = a * 20, b = N * p0, best = (p0 + cst) / 2, pr = (best - cst) * (b - N * best), th = r.p(['T-shirts', 'candles', 'lunch boxes']); return H('math', '이익이 가장 큰 값 정하기', `A student sells ${th} at a weekend market. At a price of £p she sells ${b} − ${N}p in a day. Each one costs her £${cst} to make.`, '주말 시장에서 물건을 팔아요. 값을 올리면 덜 팔려요.',
  P('m1', `Show that her daily profit is £P, where P = −${N}p² + ${b + N * cst}p − ${b * cst}.`, '하루 이익의 식을 보이세요.', ['하나에 남는 돈', `Profit on each one = p − ${cst}`], ['곱해서 펼침', `(p − ${cst})(${b} − ${N}p) = −${N}p² + ${b + N * cst}p − ${b * cst}`]),
  P('m11', 'Use differentiation to find the price that gives the greatest profit, and find this profit.', '이익이 가장 큰 값과 그 이익은?', ['미분', `${F('dP', 'dp')} = −${2 * N}p + ${b + N * cst}`], ['0으로 놓음', `p = ${b + N * cst} ÷ ${2 * N} = ${best}`], ['이계도함수', `${F('d²P', 'dp²')} = −${2 * N} < 0, so it is a maximum.`], ['이익', `P = £${pr}`]),
  P('m8', 'Comment on one assumption of the model.', '모델의 가정 하나를 짚으세요.', ['가정', 'It assumes that demand depends only on the price, but the weather or nearby sellers would also matter.'])); },
hm35: r => { const [x, y] = r.p([[12, 20], [15, 24], [10, 18]]), a = r(3, 6), b = r(2, 5), c = r(1, 2), d = b + r(2, 4), T1 = a * x + b * y, T2 = c * x + d * y, B = r.p([150, 200]), m = Math.floor((B - 5 * y) / x); return H('math', '공연 표값 알아내기', `${a} student tickets and ${b} adult tickets for a concert cost £${T1}. ${c} student ticket${c > 1 ? 's' : ''} and ${d} adult tickets cost £${T2}.`, '학생 표와 어른 표의 값을 구해요.',
  P('m1', 'Form two equations and find the price of each ticket.', '식 두 개를 세워 표값을 구하세요.', ['두 식', `${a}s + ${b}t = ${T1} and ${c === 1 ? '' : c}s + ${d}t = ${T2}`], ['한 문자를 없앰', `Multiply to match the coefficients of s, then subtract.`], ['학생 표', `s = £${x}`], ['어른 표', `t = £${y}`]),
  P('m2', `A teacher has £${B}. Five adults must go. Form an inequality and find the greatest number of students who can go.`, `£${B}로 어른 다섯 명과 학생 몇 명까지 갈 수 있나요?`, ['부등식', `5 × ${y} + ${x}n ≤ ${B}`], ['풀기', `n ≤ ${n((B - 5 * y) / x)}`], ['내림', `The greatest number is ${m}.`])); },
hm36: r => { const s = r.p([20, 30, 40]), a = r.p([90, 95]), b = r.p([2, 4, 5]), N = 1000, S = N * s / 100, t = S * a / 100, u = (N - S) * b / 100; return H('math', '스팸 거르기는 믿을 만할까', `${s}% of the emails that a company receives are spam. A filter blocks ${a}% of spam emails, but it also blocks ${b}% of normal emails.`, '회사 메일의 스팸 거르기 프로그램이에요.',
  P('m7', 'Find the probability that an email is blocked.', '메일이 막힐 확률은?', ['스팸이면서 막힘', `${n(s / 100)} × ${n(a / 100)} = ${n(s * a / 1e4, 4)}`], ['정상인데 막힘', `${n(1 - s / 100)} × ${n(b / 100)} = ${n((100 - s) * b / 1e4, 4)}`], ['더함', `${n((t + u) / N, 4)}`]),
  P('n7', 'An email is blocked. Find the probability that it is a normal email.', '막힌 메일이 정상 메일일 확률은?', ['조건부 확률의 식', `P(normal | blocked) = ${F(n(u / N, 4), n((t + u) / N, 4))}`], ['답', `${s3(u / (t + u))}`]),
  P('n7', `The company receives 5000 emails a week. Estimate how many normal emails are blocked, and say whether you would change the filter.`, '한 주에 정상 메일이 몇 통 막히나요? 바꾸는 게 좋을까요?', ['어림', `5000 × ${n(u / N, 4)} = ${n(5000 * u / N, 0)}`], ['상황에 맞는 판단', 'This may include important orders, so blocked emails should go to a folder that staff can check.'])); },
hm37: r => { const N = r.p([10, 12]), p = r.p([.9, .85, .8]), S = N - 1, all = p ** N, pay = r.p([200, 250, 300]), fare = r.p([60, 80]); return H('math', '자리보다 표를 더 팔면', `A small plane has ${S} seats. The airline sells ${N} tickets, because each passenger arrives with probability ${p}, independently.`, '자리보다 표를 한 장 더 판 비행기예요.',
  P('n8', 'State a suitable model for the number of passengers who arrive, and find the mean.', '오는 손님 수의 모델과 평균은?', ['이항분포', `X ~ B(${N}, ${p})`], ['평균', `${N} × ${p} = ${n(N * p)}`]),
  P('n8', 'Find the probability that there are not enough seats.', '자리가 모자랄 확률은?', ['언제 모자라는지', `All ${N} passengers must arrive: P(X = ${N})`], ['답', `${p}<sup>${N}</sup> = ${s3(all)}`]),
  P('n8', `The extra ticket brings in £${fare}. If there are not enough seats, the airline pays £${pay}. Find the expected gain from selling the extra ticket.`, `표 한 장을 더 팔아 얻는 기대 이익은?`, ['기대 비용', `${pay} × ${s3(all)} = £${f2(pay * all)}`], ['기대 이익', `£${fare} − £${f2(pay * all)} = ${fare < pay * all ? '−' : ''}£${f2(Math.abs(fare - pay * all))}`]),
  P('n8', 'Explain why the independence assumption may be wrong.', '독립이라는 가정이 틀릴 수 있는 까닭은?', ['함께 여행함', 'Families and groups travel together, so they arrive or miss the flight together.'])); },
hm38: r => { const m = r.p([30, 32, 35]), s = r.p([4, 5]), z = r.p([1, 1.5, 2]), L = m + z * s, p = 1 - Phi(z), G = m + 1.645 * s; return H('math', '배달 시간을 약속하기', `The delivery time of a pizza shop is normally distributed with mean ${m} minutes and standard deviation ${s} minutes.`, '피자집의 배달 시간이에요.',
  P('n9', `The shop promises delivery within ${n(L)} minutes. Find the probability that a delivery is late.`, `${n(L)}분 안에 온다고 약속하면 늦을 확률은?`, ['표준화', `z = (${n(L)} − ${m}) ÷ ${s} = ${z}`], ['표나 계산기', `P(Z < ${z}) = ${f2(Phi(z), 4)}`], ['답', `${f2(p, 4)}`]),
  P('n8', 'Four pizzas are ordered on different days. Find the probability that at least one is late.', '다른 날 네 번 시키면 적어도 한 번 늦을 확률은?', ['여사건', `1 − ${f2(1 - p, 4)}⁴`], ['답', `${s3(1 - (1 - p) ** 4)}`]),
  P('n9', 'The shop wants only 5% of deliveries to be late. Find the time it should promise, to the nearest minute.', '늦는 배달이 5%만 되려면 몇 분으로 약속해야 할까요?', ['z값', 'z = 1.645'], ['식', `${m} + 1.645 × ${s} = ${n(G)}`], ['답', `${Math.round(G)} minutes`])); },
hm39: r => { const b = r.p([2.4, 3.1, 1.8]), a = r.p([12, 15, 20]), x = r.p([5, 6, 8]), y = a + b * x; return H('math', '광고비와 매출', `For ten months a café recorded its spending on advertising, x (£100), and its sales, y (£1000). The values of x are between 2 and 10. The regression line is y = ${a} + ${b}x, and r = 0.91.`, '카페의 광고비와 매출 자료예요.',
  P('n10', `Interpret the values ${a} and ${b} in this context.`, '두 숫자의 뜻을 말로 쓰세요.', ['기울기', `Each extra £100 of advertising is linked with about £${k(b * 1000)} more sales.`], ['절편', `Without advertising, sales would be about £${a} 000, but x = 0 is outside the data.`]),
  P('n10', `Estimate the sales when £${x * 100} is spent.`, `£${x * 100}를 쓰면 매출은?`, ['바르게 넣음', `y = ${a} + ${b} × ${x} = ${n(y)}`], ['단위까지', `£${k(y * 1000)}`]),
  P('n10', 'The owner says: “r is close to 1, so if I spend £5000 my sales will be huge.” Give two reasons why this is not justified.', '주인의 말이 옳지 않은 까닭 두 가지는?', ['외삽', '£5000 is x = 50, far outside the range of the data.'], ['상관은 원인이 아님', 'Correlation does not show cause: the café may advertise more in busy months.'])); },
hm40: r => { const m = r.p([20, 24]), s = 2, N = r.p([25, 36]), sm = m - r.p([.5, .7, .9]), z = (sm - m) / (s / Math.sqrt(N)), rej = z < -1.645, x = r.p(['a phone battery', 'a pair of wireless earphones']); return H('math', '광고는 사실일까', `A company claims that ${x} lasts ${m} hours on average. The standard deviation is known to be ${s} hours. A consumer group tests ${N} of them and finds a mean of ${n(sm)} hours.`, '배터리가 광고만큼 오래가는지 검사해요.',
  P('n12', 'State the hypotheses for a test of whether the claim is too high.', '광고가 부풀려졌는지 보는 가설을 쓰세요.', ['귀무가설', `H₀: μ = ${m}`], ['대립가설', `H₁: μ < ${m}`]),
  P('n12', 'Carry out the test at the 5% significance level.', '유의수준 5%로 검정하세요.', ['표준오차', `${s} ÷ √${N} = ${n(s / Math.sqrt(N), 3)}`], ['검정통계량', `z = (${n(sm)} − ${m}) ÷ ${n(s / Math.sqrt(N), 3)} = ${n(z)}`], ['임계값과 견줌', `The critical value is −1.645, and ${n(z)} ${rej ? '<' : '>'} −1.645.`], ['상황에 맞는 결론', rej ? `Reject H₀. There is evidence that the mean is less than ${m} hours.` : `Do not reject H₀. There is not enough evidence that the mean is less than ${m} hours.`]),
  P('n11', 'Suggest one way to make the test more reliable.', '검사를 더 믿을 만하게 하려면?', ['표본', 'Test a larger random sample, bought from different shops.'])); },
hm41: r => { const m = r.p([185, 210, 240]), s = r.p([40, 50, 60]), N = r.p([64, 100]), e = 1.96 * s / Math.sqrt(N), w = 10, need = Math.ceil((1.96 * s / w) ** 2); return H('math', '하루에 휴대폰을 얼마나 볼까', `${N} students at a college were chosen at random. Their mean screen time was ${m} minutes a day. The standard deviation is ${s} minutes.`, '학생들의 하루 화면 시간을 조사했어요.',
  P('n11', 'Find a 95% confidence interval for the mean screen time.', '평균의 95% 신뢰구간은?', ['표준오차', `${s} ÷ √${N} = ${n(s / Math.sqrt(N))}`], ['1.96을 곱함', `1.96 × ${n(s / Math.sqrt(N))} = ${n(e)}`], ['구간', `${n(m - e, 1)} to ${n(m + e, 1)} minutes`]),
  P('n11', `A newspaper says that students look at their phones for ${m - 30 > m - e ? m : Math.round(m + e + 12)} minutes a day. Comment on this claim.`, '신문의 주장을 구간과 견주어 판단하세요.', ['구간 안인지 확인하고 결론', `This value is above the interval, so the data do not support the claim for this college.`]),
  P('n11', `Find the smallest sample size for which the interval would be no more than ${w} minutes either side of the mean.`, `평균에서 ${w}분 안에 들려면 표본이 몇 명?`, ['식', `1.96 × ${s} ÷ √n ≤ ${w}`], ['풀기', `√n ≥ ${n(1.96 * s / w, 3)}`], ['올림', `n = ${need}`])); },
hm42: r => { const B = r.p([[24, 24, 25, 26, 27, 28], [22, 23, 24, 24, 26, 27]]), o = r.p([110, 130, 95]), L = [...B, o], S = L.reduce((a, b) => a + b), m = S / 7, md = L[3], m6 = (S - o) / 6; return H('math', '구인 광고의 평균 월급', `The yearly salaries at a small firm, in £1000, are ${L.join(', ')}. The largest is the owner’s. A job advert says: “Average salary £${n(m, 1)}k!”`, '작은 회사의 연봉이에요. 마지막은 사장의 연봉이에요.',
  P('m6', 'Show how the figure in the advert was found, and find the median.', '광고의 숫자가 나온 방법과 중앙값은?', ['평균', `${S} ÷ 7 = ${n(m, 1)}`], ['중앙값', `The 4th value is ${md}, so £${md} 000.`]),
  P('m6', 'Explain why the advert is misleading and which average should be used.', '광고가 오해를 부르는 까닭과 써야 할 대푯값은?', ['극단값', `The owner’s salary is an outlier and raises the mean. Six of the seven people earn less than the mean.`], ['중앙값을 고름', 'The median is better, because it is not affected by the outlier.']),
  P('m6', 'Find the mean without the owner. The six employees then each receive a £1000 rise. State the effect on their mean and standard deviation.', '사장을 빼면 평균은? 모두 £1000씩 오르면 평균과 표준편차는?', ['새 평균', `${S - o} ÷ 6 = ${n(m6)} (£1000)`], ['평균은 1 오름', `The mean rises by 1 to ${n(m6 + 1)}.`], ['표준편차는 그대로', 'The standard deviation does not change, because all values move by the same amount.'])); },
hm43: r => { const A = r.p([12, 20, 30]), b = r.p([.5, .25, .4]), T = 1 / b, M = A * T / Math.E, t = r.p([6, 8]), c = A * t * Math.exp(-b * t); return H('math', '약이 몸에서 사라지는 모델', `After a tablet is taken, the concentration of a medicine in the blood is C = ${A}te<sup>−${b}t</sup> mg per litre, where t is the time in hours.`, '약을 먹은 뒤 핏속 농도를 나타낸 모델이에요. 수학 연습용이에요.',
  P('n1', `Show that ${F('dC', 'dt')} = ${A}e<sup>−${b}t</sup>(1 − ${b}t).`, '도함수를 보이세요.', ['곱의 미분법', `${A} × e<sup>−${b}t</sup> + ${A}t × (−${b}e<sup>−${b}t</sup>)`], ['묶어서 정리', `${A}e<sup>−${b}t</sup>(1 − ${b}t)`]),
  P('n2', 'Find the time at which the concentration is greatest, and this concentration.', '농도가 가장 높은 때와 그 농도는?', ['0으로 놓음', `1 − ${b}t = 0, because e<sup>−${b}t</sup> is never 0.`], ['시각', `t = ${n(T)} hours`], ['농도', `C = ${A} × ${n(T)} × e<sup>−1</sup> = ${s3(M)} mg per litre`]),
  P('n2', `Find the rate of change of C when t = ${t}, and say what the sign means.`, `t = ${t}일 때 변화율과 부호의 뜻은?`, ['값', `${A}e<sup>−${n(b * t)}</sup>(1 − ${n(b * t)}) = ${s3(A * Math.exp(-b * t) * (1 - b * t))} mg per litre per hour`], ['뜻', 'It is negative, so the concentration is falling.'])); },
ht27: r => { const L = r.p([6000, 9000, 12000]), i = r.p([1, .5]), M = r.p([200, 300]), g = 1 + i / 100, N = r.p([12, 24]), B = L * g ** N - M * (g ** N - 1) / (g - 1); return H('tech', '대출은 언제 다 갚을까', `A student borrows £${k(L)}. Each month ${i}% interest is added to the debt, and then £${M} is paid back.`, '돈을 빌려 매달 갚아요.',
  P('t1', 'Show that the debt after two payments is £L × g² − £M(1 + g), and state the values of L, M and g.', '두 번 갚은 뒤의 빚을 식으로 보이세요.', ['한 번 뒤', `${k(L)} × ${g} − ${M}`], ['두 번 뒤', `(${k(L)} × ${g} − ${M}) × ${g} − ${M}`], ['세 값', `L = ${k(L)}, M = ${M}, g = ${g}`]),
  P('t1', `Find the debt after ${N} payments.`, `${N}번 갚은 뒤의 빚은?`, ['등비급수의 합', `${k(L)} × ${g}<sup>${N}</sup> − ${M} × ${F(`${g}<sup>${N}</sup> − 1`, n(g - 1, 3))}`], ['합의 값', `${F(`${g}<sup>${N}</sup> − 1`, n(g - 1, 3))} = ${s3((g ** N - 1) / (g - 1))}`], ['답', `£${k(B)} to the nearest pound`]),
  P('t1', 'Explain what happens if the monthly payment equals the interest added in the first month.', '매달 갚는 돈이 첫 달 이자와 같으면?', ['값', `The interest is £${n(L * i / 100)}.`], ['뜻', 'The debt never falls, because each payment covers only the interest.'])); },
ht28: r => { const w = r.p([3, 5]), v = r.p([4, 12]), [a, b, c] = v === 4 && w === 3 ? [3, 4, 5] : v === 12 ? [5, 12, 13] : [5, 4, 6.4], D = r.p([60, 120, 240]), W = a, V = b, S = Math.hypot(W, V), th = Math.atan2(W, V) * 180 / Math.PI; return H('tech', '바람 속의 드론', `A drone flies at ${V}j m/s relative to the air, where j points north. A steady wind blows at ${W}i m/s, where i points east. A parcel must be taken to a house ${D} m north and ${n(D * W / V)} m east of the start.`, '드론이 북쪽으로 나는데 동쪽으로 바람이 불어요.',
  P('t11', 'Write down the velocity of the drone over the ground and find its speed.', '땅에서 본 속도와 속력은?', ['벡터를 더함', `${W}i + ${V}j`], ['크기', `√(${W}² + ${V}²) = ${n(S)} m/s`]),
  P('t11', 'Show that the drone passes over the house, and find the time taken.', '집 위를 지나는 것을 보이고 시간을 구하세요.', ['위치 벡터', `r = t(${W}i + ${V}j)`], ['두 성분을 확인', `${V}t = ${D} gives t = ${n(D / V)}, and ${W} × ${n(D / V)} = ${n(D * W / V)}.`], ['시간', `${n(D / V)} s`]),
  P('t11', 'Find the bearing on which the drone moves over the ground, to the nearest degree.', '땅에서 본 방위각은?', ['탄젠트', `tan θ = ${F(W, V)}`], ['세 자리로', `${String(Math.round(th)).padStart(3, '0')}°`]),
  P('t11', 'State one assumption made about the wind.', '바람에 대한 가정 하나는?', ['가정', 'Its speed and direction stay the same during the flight.'])); },
hx26: r => { const [x, y, z] = [r(2, 5), r(1, 4), r(3, 6)], A = [x + y + z, 2 * x + y + 3 * z, x + 3 * y + z]; return H('fm', '가게 물건값과 연립방정식', `Three friends buy coffee, tea and cake. One coffee, one tea and one cake cost £${A[0]}. Two coffees, one tea and three cakes cost £${A[1]}. One coffee, three teas and one cake cost £${A[2]}.`, '세 사람의 영수증으로 값을 알아내요.',
  P('x3', 'Write the information as a matrix equation MX = B.', '행렬의 식으로 쓰세요.', ['계수 행렬', 'The rows of M are (1, 1, 1), (2, 1, 3) and (1, 3, 1).'], ['나머지', `X = (c, t, k)ᵀ and B = (${A.join(', ')})ᵀ`]),
  P('x17', 'Find det M and explain what it tells you.', '행렬식과 그 뜻은?', ['전개', '1(1 − 9) − 1(2 − 3) + 1(6 − 1)'], ['값', 'det M = −2'], ['뜻', 'It is not zero, so there is exactly one solution.']),
  P('x17', 'Solve the equation to find the three prices.', '세 값을 구하세요.', ['차 하나의 값', `Subtract the first equation from the third: 2t = ${A[2] - A[0]}, so t = ${y}.`], ['커피와 케이크', `c = £${x} and k = £${z}`])); },
hx27: r => { const [a, w] = r.p([[1, 3], [2, 4], [1, 5], [2, 3]]), x0 = r.p([6, 10]), B = x0 * a / w; return H('fm', '자동차가 턱을 넘을 때', `After a car hits a bump, the height x cm of its body above the normal level satisfies ${F('d²x', 'dt²')} + ${2 * a}${F('dx', 'dt')} + ${a * a + w * w}x = 0. When t = 0, x = ${x0} and ${F('dx', 'dt')} = 0.`, '방지턱을 넘은 차가 흔들리다 멈춰요.',
  P('x12', 'Find the general solution.', '일반해를 구하세요.', ['보조방정식', `m² + ${2 * a}m + ${a * a + w * w} = 0`], ['근', `m = −${a} ± ${w}i`], ['일반해', `x = e<sup>−${a === 1 ? '' : a}t</sup>(A cos ${w}t + B sin ${w}t)`]),
  P('x12', 'Use the conditions to find the particular solution.', '처음 조건으로 특수해를 구하세요.', ['A', `A = ${x0}`], ['미분해서 B', `−${a}A + ${w}B = 0, so B = ${Number.isInteger(B) ? B : F(x0 * a, w)}`], ['해', `x = e<sup>−${a === 1 ? '' : a}t</sup>(${x0} cos ${w}t + ${Number.isInteger(B) ? B : F(x0 * a, w)} sin ${w}t)`]),
  P('x16', 'Name this type of damping and explain what it means for the passengers.', '감쇠의 종류와 승객에게 어떤 느낌인지 쓰세요.', ['부족 감쇠', 'It is underdamped (light damping).'], ['상황과 이음', 'The car moves up and down with smaller and smaller movements before it settles.'])); },
hc40: r => { const t = r.p([.5, .6, .8]), v = r.p([12, 15, 18]), a = 50, n0 = a * .2 / 1000, n1 = v * .1 / 1000, nr = n0 - n1, m = nr / 2 * 100.1, p = m / t * 100; return H('chem', '속 쓰림 약에 든 탄산칼슘', `An indigestion tablet of mass ${n(t)} g contains calcium carbonate. It is added to ${a}.0 cm³ of 0.200 mol dm⁻³ HCl. When the reaction is complete, the acid left over needs ${v}.0 cm³ of 0.100 mol dm⁻³ NaOH. (Mr of CaCO₃ = 100.1)`, '속 쓰림 약을 산에 녹이고 남은 산을 적정해요.',
  P('c4', 'Write the equation for the reaction of the tablet with the acid.', '약과 산의 반응식을 쓰세요.', ['식', 'CaCO₃ + 2HCl → CaCl₂ + CO₂ + H₂O']),
  P('c4', 'Calculate the percentage by mass of calcium carbonate in the tablet.', '탄산칼슘의 질량 비율은?', ['처음 산', `${n(n0, 5)} mol HCl`], ['남은 산', `${n(n1, 5)} mol, equal to the moles of NaOH`], ['반응한 산', `${n(nr, 5)} mol`], ['2로 나눔', `${n(nr / 2, 5)} mol CaCO₃`], ['비율', `${s3(m)} g ÷ ${n(t)} g × 100 = ${s3(p)}%`]),
  P('c4', 'Explain why the tablet is not titrated directly with acid.', '약을 산으로 바로 적정하지 않는 까닭은?', ['느리고 안 녹음', 'Calcium carbonate is insoluble and reacts slowly, so the end point would not be clear.'])); },
hc41: r => { const m = r.p([65, 78, 97.5, 130]), T = r.p([298, 300]), nz = m / 65, g = nz * 1.5, V = g * 8.31 * T / 101000 * 1000; return H('chem', '에어백이 부푸는 까닭', `In a car crash, sodium azide in the airbag breaks down very quickly: 2NaN₃ → 2Na + 3N₂. An airbag contains ${m} g of NaN₃. (Mr = 65.0, R = 8.31 J K⁻¹ mol⁻¹)`, '사고가 나면 에어백 속 물질이 분해되며 질소가 나와요.',
  P('c3', 'Calculate the amount of nitrogen produced, in moles.', '나오는 질소는 몇 몰?', ['NaN₃의 몰수', `${m} ÷ 65.0 = ${n(nz)} mol`], ['비를 씀', `× ${F(3, 2)} = ${n(g)} mol N₂`]),
  P('c14', `Calculate the volume of the gas at 101 kPa and ${T} K, in dm³.`, '기체의 부피는?', ['단위', '101 kPa = 101 000 Pa'], ['식에 넣음', `V = ${F(`${n(g)} × 8.31 × ${T}`, '101 000')}`], ['m³를 dm³로', `${n(V / 1000, 4)} m³ = ${s3(V)} dm³`]),
  P('c14', 'The gas is hotter than this just after the crash. Explain the effect on the airbag.', '사고 직후에는 기체가 더 뜨거워요. 에어백은?', ['부피나 압력', 'At a higher temperature the volume (or pressure) is greater, because V is proportional to T.']),
  P('c5', 'Suggest why the sodium must be turned into another substance.', '생긴 소듐을 다른 물질로 바꿔야 하는 까닭은?', ['위험', 'Sodium is very reactive and forms hydrogen and corrosive sodium hydroxide with water.'], ['해결', 'Another chemical, such as potassium nitrate, reacts with it to form safer compounds.'])); },
hc42: r => { const m = r.p([25, 30, 40]), d = r.p([12, 15, 18]), w = r.p([100, 150]), q = w * 4.18 * d / 1000, mol = r.p([.2, .25, .3]); return H('chem', '손난로와 냉찜질 팩', `When ${n(mol)} mol of a salt dissolves in ${w} g of water in a cold pack, the temperature falls by ${d}.0 °C. (c = 4.18 J g⁻¹ °C⁻¹)`, '냉찜질 팩 속 소금이 물에 녹으며 차가워져요.',
  P('c7', 'Calculate the enthalpy change per mole of salt, with a sign.', '소금 1몰당 엔탈피 변화를 부호와 함께 구하세요.', ['열량', `q = ${w} × 4.18 × ${d}.0 = ${n(q * 1000, 0)} J`], ['몰로 나눔', `${n(q, 3)} kJ ÷ ${n(mol)} mol`], ['부호와 답', `+${s3(q / mol)} kJ mol⁻¹, because the temperature falls (endothermic)`]),
  P('c7', 'Explain, in terms of bonds, why dissolving can take in heat.', '녹으면서 열을 가져가는 까닭을 결합으로 설명하세요.', ['끊는 에너지', 'Energy is needed to separate the ions in the lattice.'], ['생기는 에너지가 더 적음', 'Less energy is released when water molecules surround the ions.']),
  P('c8', 'A hand warmer uses iron powder that reacts slowly with oxygen. Suggest two ways to make it warm up faster.', '철가루 손난로를 더 빨리 따뜻하게 하는 방법 두 가지는?', ['표면적', 'Use a finer powder, which has a larger surface area.'], ['공기나 촉매', 'Shake it to let in more oxygen, or add a catalyst such as salt.'])); },
hc43: r => { const c = r.p([3, 4, 5]), x = 'wine'; return H('chem', '뚜껑을 열어 둔 포도주', `A bottle of ${x === 'wine' ? 'wine' : 'cider'} is left open for ${c} weeks and begins to taste sour.`, '뚜껑을 열어 둔 술에서 신맛이 나요.',
  P('c12', 'Name the substance that causes the sour taste, and explain how it forms.', '신맛의 물질과 생기는 과정은?', ['물질', 'Ethanoic acid'], ['산화', 'Ethanol is oxidised by oxygen from the air (with the help of bacteria).'], ['식', 'CH₃CH₂OH + O₂ → CH₃COOH + H₂O']),
  P('c12', 'Describe a simple chemical test for this acid.', '이 산을 확인하는 간단한 실험은?', ['시약', 'Add sodium carbonate (or hydrogencarbonate).'], ['결과', 'Bubbles of CO₂ form, which turn limewater cloudy.']),
  P('c18', 'Explain how infrared spectroscopy could show that all the ethanol has reacted.', '적외선 분광으로 에탄올이 모두 반응한 것을 어떻게 알까요?', ['산의 봉우리', 'A C=O peak near 1700 cm⁻¹ and a very broad O–H peak at 2500–3300 cm⁻¹ appear.'], ['알코올의 봉우리가 없음', 'The alcohol O–H peak at 3200–3600 cm⁻¹ is no longer seen.']),
  P('c12', 'Suggest one way to stop the change.', '막는 방법 하나는?', ['공기를 막음', 'Keep the bottle closed and full, so that little oxygen is present.'])); },
hi39: r => { const a = r.p([48, 50]), b = r.p([4, 5]), t = r.p([2, 3]); return H('bio', '유당을 없앤 우유', `Some people cannot digest lactose. A dairy passes milk over the enzyme lactase, which is fixed inside small beads. The lactose falls from ${a} g dm⁻³ to ${b} g dm⁻³ in ${t} hours.`, '유당을 못 소화하는 사람을 위한 우유예요.',
  P('bi1', 'Name the two products of the reaction and the type of reaction.', '생기는 두 물질과 반응의 종류는?', ['두 물질', 'Glucose and galactose'], ['가수분해', 'Hydrolysis of a glycosidic bond']),
  P('bi2', 'Calculate the mean rate of the reaction, with units.', '평균 속도를 단위와 함께 구하세요.', ['식', `(${a} − ${b}) ÷ ${t}`], ['답과 단위', `${n((a - b) / t, 1)} g dm⁻³ h⁻¹`]),
  P('bi2', 'Give two advantages of fixing the enzyme in beads.', '효소를 구슬에 고정하는 것의 좋은 점 두 가지는?', ['다시 씀', 'The enzyme can be used again, which reduces the cost.'], ['섞이지 않음', 'The milk is not mixed with the enzyme, so it does not have to be separated.']),
  P('bi2', 'Explain what happens to the milk if the machine overheats to 80 °C.', '기계가 80 °C까지 뜨거워지면?', ['변성', 'The enzyme denatures, because hydrogen bonds break and the active site changes shape.'], ['결과', 'Lactose no longer fits, so it stays in the milk.'])); },
hi40: r => { const h = r.p([4000, 4500, 5000]), a = r.p([5.0, 5.2]), b = r.p([6.2, 6.4]); return H('bio', '높은 산에 오르면', `An athlete trains at ${k(h)} m for four weeks. Her red blood cell count rises from ${a.toFixed(1)} to ${b.toFixed(1)} million per mm³.`, '높은 산에서 훈련한 선수의 피 검사예요.',
  P('bi9', 'Explain why breathing is difficult on the first day at high altitude.', '첫날 숨쉬기가 힘든 까닭은?', ['산소의 분압', 'The partial pressure of oxygen in the air is lower.'], ['기울기와 포화도', 'The diffusion gradient in the alveoli is smaller, so haemoglobin is less saturated.']),
  P('bi21', 'Calculate the percentage increase in red blood cells.', '적혈구는 몇 % 늘었나요?', ['식', `(${b.toFixed(1)} − ${a.toFixed(1)}) ÷ ${a.toFixed(1)} × 100`], ['답', `${n((b - a) / a * 100, 0)}%`]),
  P('bi9', 'Explain how this change helps her in a race at sea level.', '낮은 곳의 경기에서 좋은 까닭은?', ['더 많은 산소', 'More haemoglobin carries more oxygen to the muscles.'], ['유산소 호흡', 'Aerobic respiration can continue at a higher rate, so less lactate forms.']),
  P('bi17', 'Suggest one danger of having too many red blood cells.', '적혈구가 너무 많으면 위험한 점은?', ['끈끈한 피', 'The blood becomes thicker, so it flows slowly and clots may form.'])); },
hi41: r => { const a = r.p([2, 3]), b = r.p([34, 41, 46]); return H('bio', '항생제가 듣지 않는 세균', `In one hospital, ${a}% of the samples of a bacterium were resistant to an antibiotic in 2005. In 2020 it was ${b}%.`, '한 병원에서 항생제가 듣지 않는 세균이 늘었어요.',
  P('bi20', 'Explain how the resistant bacteria became more common.', '내성 세균이 많아진 과정을 설명하세요.', ['우연한 돌연변이', 'A random mutation gave some bacteria an allele for resistance.'], ['선택압', 'The antibiotic killed the bacteria without the allele.'], ['번식', 'Resistant bacteria survived and reproduced, so the allele became more frequent.']),
  P('bi20', 'A student writes: “The bacteria became resistant because they needed to survive.” Explain the mistake.', '학생의 말이 틀린 까닭은?', ['필요해서가 아님', 'Mutations are random. They do not happen because they are needed, and the antibiotic only selects them.']),
  P('bi14', 'Resistance can pass quickly from one bacterium to another. Explain how.', '내성이 빨리 옮겨 가는 방법은?', ['플라스미드', 'The gene may be on a plasmid, which is copied and passed to other bacteria (conjugation).']),
  P('bi20', 'Suggest three ways in which the hospital could slow down this change.', '병원이 늦추는 방법 세 가지는?', ['꼭 필요할 때만', 'Give antibiotics only when they are needed, not for viral infections.'], ['끝까지', 'Make sure that patients finish the full course.'], ['퍼지지 않게', 'Wash hands and keep infected patients apart.'])); },
hi42: r => { const c = r.p([25, 28, 30]); return H('bio', 'DNA로 범인을 찾을 때', `A tiny drop of blood is found on a broken window. Police use PCR for ${c} cycles, and then compare the DNA with samples from three people.`, '깨진 창문의 아주 적은 피로 DNA를 비교해요.',
  P('bi14', 'Explain why PCR is needed, and describe one cycle.', 'PCR이 필요한 까닭과 한 주기를 설명하세요.', ['까닭', 'The sample is too small, so the DNA must be copied many times.'], ['95 °C', 'Heating to about 95 °C separates the strands.'], ['55 °C', 'At about 55 °C primers bind to the strands.'], ['72 °C', 'At about 72 °C Taq polymerase adds nucleotides.']),
  P('bi14', 'Describe how gel electrophoresis separates the DNA fragments.', '전기영동으로 조각을 나누는 방법은?', ['음전하', 'DNA has a negative charge, so it moves towards the positive electrode.'], ['길이', 'Shorter fragments move further through the gel in the same time.']),
  P('bi14', 'The pattern of one person matches the sample exactly. Explain why this alone does not prove that the person broke the window.', '무늬가 똑같아도 범인이라고 할 수 없는 까닭은?', ['다른 때의 흔적', 'It shows only that the blood may be theirs. They could have touched the window at another time.'], ['오염이나 쌍둥이', 'The sample may be contaminated, or an identical twin would have the same pattern.'])); }
});
for (const id in HV) if (!N0.includes(id)) HQ[id] = hqAt(id, 1);
}

;
/* 자료실의 공식 모음과 시험 지시어.
   FML[단원] = [[이름, 공식, 언제 쓰나], …]. 줄임말은 deeptech.js의 DM과 같다: {위//아래} 분수, ^(..) 위첨자, _(..) 아래첨자 */
var FML = {}, CMD = [];
{
const X = t => { for (let p; p !== t;) { p = t; t = t.replace(/\{([^{}]*?)\/\/([^{}]*?)\}/g, '<span class="fr"><i>$1</i><i>$2</i></span>'); } return t.replace(/\^\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g, '<sup>$1</sup>').replace(/_\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g, '<sub>$1</sub>'); };
const add = t => { let id; for (const l of t.trim().split('\n')) { if (l[0] === '#') { id = l.slice(1).trim(); if (FML[id]) throw new Error('fml ' + id); FML[id] = []; } else { const a = l.split(' :: ').map(x => x.trim()); if (a.length !== 3) throw new Error('fml ' + id + ' ' + l); FML[id].push([a[0], X(a[1]), a[2]]); } } };

/* ---------- 수학(Integrated) ---------- */
add(`
#m1
근의 공식 :: x = {−b ± √(b² − 4ac)//2a} :: 인수분해가 안 보일 때
판별식 :: b² − 4ac :: 양수면 실근 둘, 0이면 중근, 음수면 실근 없음
완전제곱식 :: x² + bx = (x + {b//2})² − ({b//2})² :: 최솟값이나 꼭짓점을 물을 때
#m2
이차부등식: 0보다 작을 때 :: (x − a)(x − b) &lt; 0 ⇔ a &lt; x &lt; b :: 단, a &lt; b. 그래프가 x축보다 아래인 곳이라 두 근의 사이
이차부등식: 0보다 클 때 :: (x − a)(x − b) &gt; 0 ⇔ x &lt; a or x &gt; b :: 단, a &lt; b. 그래프가 x축보다 위인 곳이라 두 근의 바깥쪽
음수로 나누기 :: −2x &lt; 6 ⇔ x &gt; −3 :: 음수를 곱하거나 나누면 부등호가 뒤집힘
#m3
지수법칙 :: a^(m) × a^(n) = a^(m + n),  a^(m) ÷ a^(n) = a^(m − n),  (a^(m))^(n) = a^(mn) :: 밑이 같을 때
음수, 분수 지수 :: a^(−n) = {1//a^(n)},  a^(m/n) = (ⁿ√a)^(m) :: 루트와 분수를 지수로 고칠 때
로그의 뜻 :: a^(x) = b ⇔ x = log_(a) b :: 지수에 있는 x를 꺼낼 때
로그 법칙 :: log A + log B = log AB,  log A − log B = log {A//B},  n log A = log A^(n) :: 하나로 모으거나 펼칠 때
밑 바꾸기 :: log_(a) b = {log b//log a} :: 계산기로 구할 때
#m4
나머지정리 :: f(x) ÷ (x − a)의 나머지 = f(a) :: 나누지 않고 나머지만 필요할 때
인수정리 :: f(a) = 0 ⇔ (x − a)는 인수 :: 삼차식을 인수분해할 때
나눗셈의 꼴 :: {f(x)//g(x)} = 몫 + {나머지//g(x)} :: 비스듬한 점근선을 찾을 때
#m13
거리 :: √((x₂ − x₁)² + (y₂ − y₁)²) :: 두 점 사이
중점 :: ({x₁ + x₂//2}, {y₁ + y₂//2}) :: 가운데 점
기울기 :: m = {y₂ − y₁//x₂ − x₁} :: 두 점을 알 때
직선의 식 :: y − y₁ = m(x − x₁) :: 한 점과 기울기를 알 때
수직인 직선 :: m₁m₂ = −1 :: 접선과 반지름, 수직이등분선
원의 식 :: (x − a)² + (y − b)² = r² :: 중심 (a, b), 반지름 r
#m5
합성함수 :: fg(x) = f(g(x)) :: x에 가까운 g부터. 한국 교과서의 (f∘g)(x)와 같고, f(x) × g(x)가 아니에요
역함수 :: f⁻¹(f(x)) = x :: x와 y를 바꾸고 y를 혼자 남김
지수 성장과 감소 :: y = A(1 ± r)^(t) :: 해마다 같은 비율로 변할 때
#m15
삼차함수: 인수 꼴 :: y = a(x − p)(x − q)(x − r) :: x절편 세 개를 알 때. 한 점을 더 넣어 a를 구함
삼차함수: 중근이 있을 때 :: y = a(x − p)²(x − q) :: x = p에서는 x축에 닿기만 하고, x = q에서는 지나감
사차함수: 인수 꼴 :: y = a(x − p)(x − q)(x − r)(x − s) :: x절편 네 개를 알 때. 한 점을 더 넣어 a를 구함
사차함수: 중근이 하나일 때 :: y = a(x − p)²(x − q)(x − r) :: x = p에서는 닿기만 하고, x = q와 x = r에서는 지나감
사차함수: 중근이 둘일 때 :: y = a(x − p)²(x − q)² :: 두 곳 모두 닿기만 함. a가 양수면 축 아래로, 음수면 축 위로 가지 않음
사차함수: 삼중근이 있을 때 :: y = a(x − p)³(x − q) :: x = p에서는 평평해지면서 지나가고, x = q에서는 그냥 지나감
양 끝의 방향 :: y = ax³ + …,  y = ax⁴ + … :: 삼차는 양 끝이 반대쪽(a가 양수면 왼쪽 아래에서 오른쪽 위), 사차는 양 끝이 같은 쪽(a가 양수면 둘 다 위). a가 음수면 위아래가 뒤집힘
꺾이는 점의 수 :: n차함수: 최대 n − 1개 :: 삼차는 많아야 2개, 사차는 많아야 3개
#m9
삼각비 :: sin θ = {opp//hyp},  cos θ = {adj//hyp},  tan θ = {opp//adj} :: 직각삼각형
사인법칙 :: {a//sin A} = {b//sin B} = {c//sin C} :: 마주 보는 변과 각의 짝을 알 때
코사인법칙 (변) :: a² = b² + c² − 2bc cos A :: 두 변과 끼인각
코사인법칙 (각) :: cos A = {b² + c² − a²//2bc} :: 세 변
삼각형의 넓이 :: ½ab sin C :: 두 변과 끼인각
라디안 :: π rad = 180° :: 도 × π/180
호와 부채꼴 :: s = rθ,  A = ½r²θ :: θ는 라디안
#m14
항등식 :: sin²x + cos²x = 1,  tan x = {sin x//cos x} :: 한 종류로 바꿀 때
주기와 진폭 :: y = A sin Bx + D: 진폭 |A|, 주기 {360°//B}, 가운데 선 D :: 그래프를 그리거나 읽을 때
다른 해 :: sin x = sin(180° − x),  cos x = cos(360° − x),  tan x = tan(x + 180°) :: 구간 안의 해를 모두 찾을 때
#m6
평균 :: x̄ = {Σx//n} = {Σfx//Σf} :: 뒤의 것은 도수분포표
분산 :: σ² = {Σx²//n} − x̄² :: 제곱의 평균 − 평균의 제곱
표준편차 :: σ = √분산 :: 퍼진 정도. 자료와 단위가 같음
사분위 범위 :: IQR = Q₃ − Q₁ :: 이상값의 영향을 줄이고 싶을 때
이상값 기준 :: Q₁ − 1.5 × IQR보다 작거나 Q₃ + 1.5 × IQR보다 큼 :: 상자 그림
도수밀도 :: frequency ÷ class width :: 히스토그램의 높이
#m7
덧셈 :: P(A ∪ B) = P(A) + P(B) − P(A ∩ B) :: A 또는 B
독립 :: P(A ∩ B) = P(A) × P(B) :: 서로 영향이 없을 때
배반 :: P(A ∩ B) = 0 :: 함께 일어날 수 없을 때
적어도 하나 :: 1 − P(none) :: at least one이 보이면
순열과 조합 :: ⁿPᵣ = {n!//(n − r)!},  ⁿCᵣ = {n!//r!(n − r)!} :: 순서가 있으면 P, 없으면 C
#m10
정의 :: f′(x) = lim_(h → 0) {f(x + h) − f(x)//h} :: first principles
거듭제곱 규칙 :: {d//dx}(x^(n)) = nx^(n − 1) :: 루트와 분수는 먼저 지수로
접선 :: y − y₁ = f′(x₁)(x − x₁) :: 기울기는 미분값
법선 :: 기울기 −{1//f′(x₁)} :: 접선과 수직
#m16
접선 :: y − y₁ = m(x − x₁), m = f′(x₁) :: 점은 곡선에서, 기울기는 미분에서
법선 :: y − y₁ = −{1//m}(x − x₁) :: 접선과 수직. m = 0이면 x = x₁
평행한 접선 :: f′(x) = m :: 기울기를 알 때 접점부터 찾기
밖의 점 (a, b) :: b − f(p) = f′(p)(a − p) :: 접점의 x좌표 p를 풀기
#m11
정류점 :: {dy//dx} = 0 :: 최대, 최소의 후보
판정 :: {d²y//dx²} &gt; 0이면 최소, &lt; 0이면 최대 :: 0이면 양쪽의 기울기로 확인
이윤 최대 :: P = R − C, R′ = C′ :: 경제 문제와 만날 때
#m12
거듭제곱 규칙 :: ∫x^(n) dx = {x^(n + 1)//n + 1} + c (n ≠ −1) :: 지수를 하나 올리고 나눔
정적분 :: ∫_(a)^(b) f(x) dx = F(b) − F(a) :: 위 − 아래
두 곡선 사이 :: ∫_(a)^(b) (위 − 아래) dx :: 만나는 점이 구간
#m17
두 그래프 사이 :: ∫_(a)^(b) (위 − 아래) dx :: 만나는 점이 구간
x축 아래 :: ∫_(a)^(b) (0 − f(x)) dx :: 위가 x축일 때
이차식의 확인 식 :: {|a|(q − p)³//6} :: p와 q에서 만날 때. 답을 확인할 때만
#n1
연쇄법칙 :: {dy//dx} = {dy//du} × {du//dx} :: 함수 속의 함수
곱의 법칙 :: (uv)′ = u′v + uv′ :: 두 덩어리의 곱
몫의 법칙 :: ({u//v})′ = {u′v − uv′//v²} :: 분수. 위의 순서를 바꾸면 부호가 틀림
#n7
조건부 확률 :: P(A | B) = {P(A ∩ B)//P(B)} :: given 뒤가 분모
전체 확률 :: P(B) = P(B | A)P(A) + P(B | A′)P(A′) :: 나무그림의 길을 모두 더함
베이즈 :: P(A | B) = {P(B | A)P(A)//P(B)} :: 거꾸로 물을 때
독립 확인 :: P(A | B) = P(A) :: 같으면 독립
#n2
지수와 로그 :: (e^(kx))′ = ke^(kx),  (ln x)′ = {1//x},  (ln f(x))′ = {f′(x)//f(x)} :: 지수는 안 내려옴
삼각함수 :: (sin kx)′ = k cos kx,  (cos kx)′ = −k sin kx,  (tan x)′ = sec²x :: x는 라디안
#n8
기댓값 :: E(X) = Σx P(X = x) :: 표가 있을 때
분산 :: Var(X) = E(X²) − [E(X)]² :: 제곱의 평균부터
일차 변환 :: E(aX + b) = aE(X) + b,  Var(aX + b) = a²Var(X) :: 더하기는 분산에 영향 없음
이항분포 :: P(X = r) = ⁿCᵣ p^(r)(1 − p)^(n − r) :: 정해진 횟수, 두 결과, 같은 확률, 독립
이항의 평균과 분산 :: E(X) = np,  Var(X) = np(1 − p) :: X ~ B(n, p)
#n3
기본 적분 :: ∫e^(kx) dx = {1//k}e^(kx) + c,  ∫{1//x} dx = ln|x| + c :: k로 나눔
삼각 적분 :: ∫sin kx dx = −{1//k}cos kx + c,  ∫cos kx dx = {1//k}sin kx + c :: 부호 조심
위가 아래의 미분 :: ∫{f′(x)//f(x)} dx = ln|f(x)| + c :: 가장 먼저 확인
일차식의 거듭제곱 :: ∫(ax + b)^(n) dx = {(ax + b)^(n + 1)//a(n + 1)} + c :: a로도 나눔
#n9
표준화 :: z = {x − μ//σ} :: 평균에서 몇 걸음 떨어졌나
대칭 :: P(Z &lt; −z) = 1 − P(Z &lt; z) :: 표에 음수가 없을 때
외울 비율 :: μ ± σ 68%,  μ ± 2σ 95%,  μ ± 3σ 99.7% :: 답이 말이 되는지 볼 때
자주 쓰는 z :: 90%: 1.645,  95%: 1.960,  99%: 2.576 :: 가운데 넓이 기준
#n4
부분적분 :: ∫u dv = uv − ∫v du :: u는 미분하면 간단해지는 쪽
u 고르는 순서 :: ln → x^(n) → 삼각함수 → e^(x) :: 앞에 있는 것이 u
#n10
상관계수 :: r = {S_(xy)//√(S_(xx)S_(yy))} :: −1부터 1까지
S의 뜻 :: S_(xy) = Σxy − {ΣxΣy//n},  S_(xx) = Σx² − {(Σx)²//n} :: 표에서 바로
회귀직선 :: y = a + bx,  b = {S_(xy)//S_(xx)},  a = ȳ − bx̄ :: (x̄, ȳ)를 꼭 지남
잔차 :: observed − predicted :: 양수면 점이 선 위
#n5
뉴턴–랩슨 :: x_(n + 1) = x_(n) − {f(x_(n))//f′(x_(n))} :: f(x) = 0을 어림할 때
근이 있다 :: f(a)와 f(b)의 부호가 다르고 f가 연속 :: a와 b 사이에 근
#n11
표준오차 :: {σ//√n} :: 표본평균의 흔들림
신뢰구간 :: x̄ ± z{σ//√n} :: 95%면 z = 1.96
필요한 표본 수 :: n ≥ ({zσ//E})² :: E는 오차 한계. 언제나 올림
#n6
사다리꼴 공식 :: {h//2}[y₀ + y_(n) + 2(y₁ + … + y_(n − 1))],  h = {b − a//n} :: 양 끝 한 번, 가운데 두 번
퍼센트 오차 :: {|어림값 − 참값|//참값} × 100 :: 얼마나 정확한지
#n12
검정통계량 :: z = {x̄ − μ₀//σ/√n} :: 평균을 검정할 때
p값으로 결정 :: p값 &lt; 유의수준 → H₀를 버림 :: 크면 버리지 않음
임계값 (5%) :: 단측 1.645,  양측 ±1.960 :: 1%면 2.326과 ±2.576
`);
/* ---------- Technical ---------- */
add(`
#t1
등차수열 :: u_(n) = a + (n − 1)d,  S_(n) = {n//2}[2a + (n − 1)d] = {n//2}(첫 항 + 끝 항) :: 같은 수를 더함
등비수열 :: u_(n) = ar^(n − 1),  S_(n) = {a(1 − r^(n))//1 − r} :: 같은 수를 곱함
무한등비급수 :: S_(∞) = {a//1 − r},  |r| &lt; 1 :: 조건을 꼭 쓰기
#t2
이항정리 :: (a + b)^(n) = Σ ⁿCᵣ a^(n − r)b^(r) :: n이 자연수
일반 이항전개 :: (1 + x)^(n) = 1 + nx + {n(n − 1)//2!}x² + {n(n − 1)(n − 2)//3!}x³ + … :: |x| &lt; 1. n이 분수나 음수여도 됨
앞을 1로 :: (a + bx)^(n) = a^(n)(1 + {bx//a})^(n) :: |x| &lt; |a/b|
#t3
활꼴의 넓이 :: ½r²(θ − sin θ) :: 부채꼴 − 삼각형
항등식 :: 1 + tan²θ = sec²θ,  1 + cot²θ = cosec²θ :: sin² + cos² = 1을 나눈 것
작은 각 :: sin θ ≈ θ,  tan θ ≈ θ,  cos θ ≈ 1 − ½θ² :: 라디안
#t4
절댓값 부등식 :: |x − a| &lt; b ⇔ a − b &lt; x &lt; a + b :: 거리가 b보다 가까움
부분분수 :: {px + q//(x − a)(x − b)} = {A//x − a} + {B//x − b} :: x = a, x = b를 넣음
중복 인수 :: {px + q//(x − a)²} = {A//x − a} + {B//(x − a)²} :: 두 칸이 필요
#t5
지수 모델 :: y = Ae^(kt) :: k &gt; 0 성장, k &lt; 0 감쇠
반감기, 배가 시간 :: {ln 2//|k|} :: 처음 양과 상관없음
변화율 :: {dy//dt} = ky :: 양에 비례
#t6
심프슨 공식 :: {h//3}[y₀ + y_(n) + 4(홀수 번째) + 2(짝수 번째)] :: 조각 수는 짝수
#t7
덧셈정리 (sin) :: sin(A ± B) = sin A cos B ± cos A sin B :: 부호 그대로
덧셈정리 (cos) :: cos(A ± B) = cos A cos B ∓ sin A sin B :: 부호 반대
덧셈정리 (tan) :: tan(A ± B) = {tan A ± tan B//1 ∓ tan A tan B} :: 분모는 반대
배각 :: sin 2A = 2 sin A cos A,  cos 2A = 1 − 2 sin²A = 2 cos²A − 1 :: sin², cos²을 적분할 때도
합치기 :: a cos θ + b sin θ = R cos(θ − α),  R = √(a² + b²),  tan α = {b//a} :: 최댓값이나 방정식
#t8
매개변수 :: {dy//dx} = {dy/dt//dx/dt} :: x와 y가 t의 식일 때
음함수 :: {d//dx}(y^(n)) = ny^(n − 1){dy//dx},  {d//dx}(xy) = y + x{dy//dx} :: y를 미분할 때마다 dy/dx
이어진 변화율 :: {dV//dt} = {dV//dr} × {dr//dt} :: 풍선, 물통 문제
#t9
x축 둘레 :: V = π∫_(a)^(b) y² dx :: y를 제곱한 다음 적분
y축 둘레 :: V = π∫_(c)^(d) x² dy :: 구간도 y
가운데가 빈 것 :: V = π∫(바깥² − 안²) dx :: (바깥 − 안)²이 아님
#t10
변수분리 :: {dy//dx} = f(x)g(y) → ∫{1//g(y)} dy = ∫f(x) dx :: 한쪽에만 c
비례 모델 :: {dy//dt} = ky → y = Ae^(kt) :: 외워 두면 빠름
식는 모델 :: {dT//dt} = −k(T − T_(a)) → T = T_(a) + Be^(−kt) :: T_(a)는 둘레의 온도
#t11
크기 :: |a| = √(a₁² + a₂² + a₃²) :: 3차원 피타고라스
내적 :: a · b = a₁b₁ + a₂b₂ + a₃b₃ = |a||b| cos θ :: 각을 구할 때
수직 :: a · b = 0 :: 가장 많이 쓰는 조건
직선 :: r = a + tb :: 점 a, 방향 b
#t12
등가속도 :: v = u + at,  s = ut + ½at²,  v² = u² + 2as,  s = ½(u + v)t :: 없는 문자를 보고 고름
힘 :: F = ma,  W = mg :: g = 9.8 m s⁻²
#t13
위치, 속도, 가속도 :: v = {ds//dt},  a = {dv//dt} :: 가속도가 일정하지 않을 때
거꾸로 :: s = ∫v dt,  v = ∫a dt :: 처음 조건으로 c를 정함
#t14
옮기기 :: y = f(x − a) + b :: 오른쪽 a, 위 b
늘이기 :: y = af(x): y를 a배,  y = f(ax): x를 1/a배 :: 안쪽은 거꾸로
뒤집기 :: y = −f(x): x축,  y = f(−x): y축 :: 거울
#t15
거듭제곱 모델 :: y = ax^(n) → log y = n log x + log a :: log y와 log x를 그림
지수 모델 :: y = kb^(x) → log y = x log b + log k :: log y와 x를 그림
#t16
변곡점 :: {d²y//dx²} = 0이고 부호가 바뀜 :: 굽은 방향이 바뀌는 곳
증가와 감소 :: {dy//dx} &gt; 0 증가,  &lt; 0 감소 :: 표로 정리
#t17
수평 :: x = (u cos θ)t :: 끝까지 일정
수직 :: y = (u sin θ)t − ½gt² :: 위가 양수
떠 있는 시간과 거리 :: T = {2u sin θ//g},  R = {u² sin 2θ//g} :: 같은 높이로 떨어질 때만
가장 높은 높이 :: H = {u² sin²θ//2g} :: 세로 속도가 0
`);
/* ---------- Further ---------- */
add(`
#x1
귀납법 네 줄 :: n = 1 확인 → n = k 가정 → n = k + 1 보이기 → 결론 문장 :: 마지막 문장까지 점수
#x2
기본 :: i² = −1,  z z* = a² + b² :: 나눗셈은 켤레를 위아래에
크기와 편각 :: |z| = √(a² + b²),  −π &lt; arg z ≤ π :: 사분면을 먼저 그림
극형식 :: z = r(cos θ + i sin θ) :: 곱하면 크기는 곱, 각은 합
#x18
원 :: |z − a| = r :: 중심 a, 반지름 r
수직이등분선 :: |z − a| = |z − b| :: 두 점에서 같은 거리
반직선 :: arg(z − a) = θ :: a에서 시작. a는 빠짐
#x3
행렬식 :: det = ad − bc :: 0이면 역행렬 없음
역행렬 :: A⁻¹ = {1//ad − bc}<span class="mtx"><i>d</i><i>−b</i><i>−c</i><i>a</i></span> :: 자리 바꾸고 부호 바꾸고 나눔
곱의 역행렬 :: (AB)⁻¹ = B⁻¹A⁻¹ :: 순서가 뒤집힘
#x4
회전 :: <span class="mtx"><i>cos θ</i><i>−sin θ</i><i>sin θ</i><i>cos θ</i></span> :: 시계 반대 방향으로 θ
넓이의 배율 :: |det M| :: 음수면 뒤집힘
이어 하기 :: A를 먼저, B를 나중에 → BA :: 나중 것이 왼쪽
#x17
행렬식 펼치기 :: a(ei − fh) − b(di − fg) + c(dh − eg) :: 0이 많은 줄로
역행렬 :: A⁻¹ = {1//det A} × (여인수 행렬)^(T) :: 소행렬식 → 부호 → 전치 → 나누기
몇 배와 곱 :: det(kA) = k³ det A,  det(AB) = det A det B :: 3 × 3
#x5
이차 :: α + β = −{b//a},  αβ = {c//a} :: ax² + bx + c = 0
삼차 :: Σα = −{b//a},  Σαβ = {c//a},  αβγ = −{d//a} :: 부호가 번갈아
제곱의 합 :: Σα² = (Σα)² − 2Σαβ :: 가장 자주 나옴
#x6
표준 급수 :: Σr = ½n(n + 1),  Σr² = {1//6}n(n + 1)(2n + 1),  Σr³ = ¼n²(n + 1)² :: 1부터 n까지
가운데부터 :: Σ_(r = m)^(n) = S_(n) − S_(m − 1) :: S_(m)을 빼면 틀림
매클로린 :: f(x) = f(0) + f′(0)x + {f″(0)//2!}x² + … :: 0 둘레의 전개
외울 급수 :: e^(x) = 1 + x + {x²//2!} + …,  sin x = x − {x³//3!} + …,  cos x = 1 − {x²//2!} + … :: 모든 x
로그 급수 :: ln(1 + x) = x − {x²//2} + {x³//3} − … :: −1 &lt; x ≤ 1
#x7
정의 :: sinh x = {e^(x) − e^(−x)//2},  cosh x = {e^(x) + e^(−x)//2} :: 방정식을 풀 때
항등식 :: cosh²x − sinh²x = 1 :: 삼각함수와 부호가 다름
미분 :: (sinh x)′ = cosh x,  (cosh x)′ = sinh x,  (tanh x)′ = sech²x :: 마이너스가 없음
역함수 :: arsinh x = ln(x + √(x² + 1)),  arcosh x = ln(x + √(x² − 1)) :: 정확한 답을 쓸 때
#x8
바꾸기 :: x = r cos θ,  y = r sin θ,  r² = x² + y² :: 직교좌표와 오갈 때
넓이 :: ½∫_(α)^(β) r² dθ :: r의 제곱과 ½
#x9
arctan 꼴 :: ∫{1//a² + x²} dx = {1//a}arctan {x//a} + c :: 1/a이 붙음
arcsin 꼴 :: ∫{1//√(a² − x²)} dx = arcsin {x//a} + c :: 1/a이 없음
곡선의 길이 :: ∫√(1 + ({dy//dx})²) dx :: 루트 안이 완전제곱이 되는지 보기
겉넓이 :: 2π∫y√(1 + ({dy//dx})²) dx :: x축 둘레
평균값 :: {1//b − a}∫_(a)^(b) f(x) dx :: 넓이 ÷ 폭
#x10
T-공식 :: t = tan {θ//2}: sin θ = {2t//1 + t²},  cos θ = {1 − t²//1 + t²},  tan θ = {2t//1 − t²} :: 셋을 함께 외움
적분할 때 :: dθ = {2//1 + t²} dt :: 1 + t²이 지워지는지 확인
#x11
이상적분 :: ∫_(a)^(∞) f(x) dx = lim_(b → ∞) ∫_(a)^(b) f(x) dx :: lim을 끝까지 쓰기
로피탈 :: lim {f(x)//g(x)} = lim {f′(x)//g′(x)} :: 0/0이나 ∞/∞일 때만
sinⁿ 점화식 :: I_(n) = {n − 1//n}I_(n − 2),  I₀ = {π//2},  I₁ = 1 :: 0부터 π/2까지
#x12
적분인자 :: {dy//dx} + P(x)y = Q(x) → e^(∫P dx)를 곱함 :: 앞의 계수를 1로 먼저
여함수: 다른 두 실근 :: y = Ae^(m₁x) + Be^(m₂x) :: 보조방정식의 근 m₁, m₂
여함수: 중근 :: y = (A + Bx)e^(mx) :: x를 곱한 것이 하나
여함수: p ± qi :: y = e^(px)(A cos qx + B sin qx) :: 흔들림
일반해 :: 여함수(CF) + 특수적분(PI) :: 조건은 더한 다음에
#x19
단진동 :: {d²x//dt²} = −ω²x,  T = {2π//ω} :: 주기는 진폭과 상관없음
속력 :: v² = ω²(a² − x²) :: 가운데에서 aω로 가장 빠름
#x13
드무아브르 :: (cos θ + i sin θ)^(n) = cos nθ + i sin nθ :: 높은 거듭제곱
오일러 :: e^(iθ) = cos θ + i sin θ :: z = re^(iθ)
n제곱근 :: r^(1/n)e^(i(θ + 2πk)/n),  k = 0, …, n − 1 :: 더한 다음 나눔
배각으로 :: z + {1//z} = 2 cos θ,  z − {1//z} = 2i sin θ :: |z| = 1일 때. cosⁿθ를 적분할 때
#x14
포물선 :: y² = 4ax: 초점 (a, 0), 준선 x = −a, 점 (at², 2at) :: e = 1
타원 :: {x²//a²} + {y²//b²} = 1,  b² = a²(1 − e²) :: 초점 (±ae, 0), 준선 x = ±a/e
쌍곡선 :: {x²//a²} − {y²//b²} = 1,  b² = a²(e² − 1) :: 점근선 y = ±(b/a)x
#x15
외적 :: a × b = (a₂b₃ − a₃b₂, a₃b₁ − a₁b₃, a₁b₂ − a₂b₁) :: 둘 다에 수직
삼각형의 넓이 :: ½|AB × AC| :: 평행사변형의 절반
사면체의 부피 :: {1//6}|a · (b × c)| :: 상자의 6분의 1
평면 :: r · n = d :: n = b × c
#x20
점과 평면의 거리 :: {|n₁x₀ + n₂y₀ + n₃z₀ − d|//√(n₁² + n₂² + n₃²)} :: 평면 n₁x + n₂y + n₃z = d
꼬인 직선의 거리 :: {|(a₂ − a₁) · (b₁ × b₂)|//|b₁ × b₂|} :: 나란하면 못 씀
직선과 평면의 각 :: sin θ = {|b · n|//|b||n|} :: cos이 아니라 sin
#x16
로지스틱 :: {dP//dt} = kP(1 − {P//L}) :: 가장 빠를 때 P = L/2
끝속도 :: m{dv//dt} = mg − kv → v = {mg//k} :: 가속도가 0
`);
/* ---------- 화학 ---------- */
add(`
#c1
상대 원자 질량 :: A_(r) = {Σ(동위원소 질량 × 비율)//100} :: 비율이 %일 때
중성자 수 :: 질량수 − 원자 번호 :: 전하와 상관없음
#c3
몰과 질량 :: n = {m//M} :: 모든 계산의 시작
입자 수 :: N = n × 6.02 × 10²³ :: 아보가드로 상수
기체의 부피 (RTP) :: n = {V//24} :: V는 dm³
수율 :: {실제 수득량//이론적 수득량} × 100 :: 얼마나 얻었나
원자 경제 :: {원하는 생성물의 M_(r)//모든 반응물의 M_(r) 합} × 100 :: 얼마나 덜 버리나
#c14
이상기체 :: PV = nRT,  R = 8.31 J K⁻¹ mol⁻¹ :: Pa, m³, K로 바꿈
상태가 변할 때 :: {P₁V₁//T₁} = {P₂V₂//T₂} :: T만 꼭 K
분자량 :: M = {mRT//PV} :: 증기의 질량을 쟀을 때
#c4
농도 :: c = {n//V} :: V는 dm³. cm³ ÷ 1000
묽히기 :: c₁V₁ = c₂V₂ :: 용질의 양은 그대로
g dm⁻³로 :: mol dm⁻³ × M_(r) :: 단위 바꾸기
#c6
퍼센트 불확도 :: {불확도 × 읽은 횟수//잰 값} × 100 :: 뷰렛은 두 번 읽음
퍼센트 오차 :: {|실험값 − 문헌값|//문헌값} × 100 :: 불확도의 합과 견줌
#c7
열량 :: q = mcΔT :: m은 데워진 물이나 용액의 질량
몰당 엔탈피 :: ΔH = −{q//n} :: 온도가 오르면 음수
생성 엔탈피로 :: ΔH = Σ(생성물) − Σ(반응물) :: 원소는 0
연소 엔탈피로 :: ΔH = Σ(반응물) − Σ(생성물) :: 거꾸로
결합 엔탈피로 :: ΔH = Σ(끊은 결합) − Σ(생긴 결합) :: 기체일 때의 평균값
#c8
속도식 :: rate = k[A]^(m)[B]^(n) :: 차수는 실험으로만
1차 반감기 :: t_(½) = {ln 2//k} :: 언제나 일정
아레니우스 :: ln k = −{E_(a)//RT} + ln A :: ln k와 1/T 그래프의 기울기가 −Ea/R
#c9
농도 평형상수 :: K_(c) = {[C]^(c)[D]^(d)//[A]^(a)[B]^(b)} :: aA + bB ⇌ cC + dD. 고체와 순수한 액체는 뺌
압력 평형상수 :: K_(p),  p = 몰분율 × 전체 압력 :: 기체
#c10
pH :: pH = −log[H⁺],  [H⁺] = 10^(−pH) :: 소수 둘째 자리까지
물의 이온곱 :: K_(w) = [H⁺][OH⁻] = 1.0 × 10⁻¹⁴ :: 25 °C. 센염기의 pH
약산 :: [H⁺] = √(K_(a) × c),  pK_(a) = −log K_(a) :: 조금만 갈라질 때
완충 용액 :: pH = pK_(a) + log {[A⁻]//[HA]} :: 절반 중화되면 pH = pKa
#c16
전지의 전압 :: E°_(cell) = E°(환원) − E°(산화) :: 양수면 일어날 수 있음
전하량 :: Q = It :: t는 초
전자의 몰 :: n(e⁻) = {Q//96 500} :: 반쪽 반응식의 비로 나눔
#c11
일반식 :: 알케인 C_(n)H_(2n + 2),  알켄 C_(n)H_(2n),  알코올 C_(n)H_(2n + 1)OH :: 고리가 없을 때
#c18
Rf :: {물질이 간 거리//용매가 간 거리} :: 1을 넘을 수 없음
n + 1 규칙 :: 이웃한 H가 n개면 n + 1개로 갈라짐 :: ¹H NMR
#c5
산화수 :: 산소 −2, 수소 +1, 합 = 전체 전하 :: 과산화물의 산소는 −1
`);
/* ---------- 생물 ---------- */
add(`
#bi15
샤가프 :: A = T,  G = C,  A + G = 50% :: 두 가닥 DNA일 때만
#bi2
Q₁₀ :: {T + 10 °C에서의 속도//T °C에서의 속도} :: 대개 2쯤
처음 속도 :: 곡선의 시작에서 그은 접선의 기울기 :: 조건을 공평하게 비교할 때
#bi3
배율 :: magnification = {image size//actual size} :: 단위를 먼저 같게
단위 :: 1 mm = 1000 µm,  1 µm = 1000 nm :: 1000씩
#bi16
접안 눈금 하나 :: {대물 눈금의 길이//겹친 접안 눈금 수} :: 렌즈를 바꾸면 다시
#bi4
수분 퍼텐셜 :: Ψ = Ψ_(s) + Ψ_(p) :: 물은 높은 곳에서 낮은 곳으로
피크의 법칙 :: 확산 속도 ∝ {표면적 × 농도 차이//두께} :: 기관의 구조를 설명할 때
퍼센트 변화 :: {나중 − 처음//처음} × 100 :: 감자 실험
#bi5
유사분열 지수 :: {분열 중인 세포 수//전체 세포 수} :: 뿌리 끝을 셀 때
단계의 시간 :: 그 단계의 비율 × 세포 주기 :: 몇 분 걸리나
#bi6
염기와 아미노산 :: 염기 3개 = 아미노산 1개 :: 종결 코돈은 아미노산이 없음
#bi7
광합성 :: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ :: 산소는 물에서
Rf :: {색소가 간 거리//용매가 간 거리} :: 색소를 가릴 때
#bi8
호흡 :: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O :: 산소가 있을 때
호흡률 (RQ) :: {나온 CO₂//쓴 O₂} :: 탄수화물 1.0, 단백질 0.9, 지질 0.7
#bi9
환기량 :: 한 번에 마시는 양 × 1분 동안의 횟수 :: 운동하면 둘 다 커짐
포화도 :: {산소와 붙은 헤모글로빈//전체 헤모글로빈} × 100 :: 해리 곡선의 세로
#bi17
심박출량 :: cardiac output = stroke volume × heart rate :: dm³ min⁻¹이면 1000으로 나눔
심박수 :: {60//한 박동의 시간(초)} :: 심전도의 R–R 간격
#bi18
증산계 :: V = πr² × 거리 :: 시간으로 나누면 속도
#bi13
하디–바인베르크 :: p + q = 1,  p² + 2pq + q² = 1 :: q²(열성 비율)부터
카이제곱 :: χ² = Σ{(O − E)²//E} :: 임계값보다 크면 H₀를 버림
자유도 :: 종류의 수 − 1 :: 표에서 줄을 고를 때
χ² 임계값 (5%) :: 자유도 1: 3.84,  2: 5.99,  3: 7.82 :: 가장 자주 쓰는 셋
#bi20
다양성 지수 :: D = 1 − Σ({n//N})² :: 1에 가까울수록 다양
표지 후 재포획 :: N = {처음 표시한 수 × 둘째에 잡은 수//둘째 중 표시된 수} :: 동물의 수를 어림할 때
#bi21
표준편차 :: s = √({Σ(x − x̄)²//n − 1}) :: 표본
표준오차 :: {s//√n} :: 오차 막대
t검정 :: t = {|x̄₁ − x̄₂|//√({s₁²//n₁} + {s₂²//n₂})} :: 두 집단의 평균
#bi14
PCR :: 처음 수 × 2^(n) :: n은 되풀이한 횟수
`);
/* ---------- 경제 ---------- */
add(`
#e1
기회비용 :: 포기한 양 ÷ 얻은 양 :: 하나를 더 만드는 값
#e2
균형 :: Q_(d) = Q_(s) :: 두 식을 같다고 놓음
소비자, 생산자 잉여 :: ½ × 밑변 × 높이 :: 균형 가격의 위와 아래 삼각형
#e3
가격탄력성 (PED) :: {% change in quantity demanded//% change in price} :: 크기가 1보다 크면 탄력적
소득탄력성 (YED) :: {% change in quantity demanded//% change in income} :: 양수 정상재, 음수 열등재
교차탄력성 (XED) :: {% change in quantity demanded of A//% change in price of B} :: 양수 대체재, 음수 보완재
공급탄력성 (PES) :: {% change in quantity supplied//% change in price} :: 언제나 양수
퍼센트 변화 :: {new − old//old} × 100 :: 처음 값으로 나눔
총수입 :: TR = P × Q :: 비탄력적이면 값을 올릴 때 늘어남
#e4
사회적 비용 :: MSC = MPC + MEC :: MEC는 외부비용
사회적 편익 :: MSB = MPB + MEB :: MEB는 외부편익
사중손실 :: ½ × (시장의 양 − 최적의 양) × 외부비용 :: 삼각형
#e5
세금 수입 :: 하나당 세금 × 세금 뒤의 양 :: 새 양에 곱함
보조금 비용 :: 하나당 보조금 × 보조금 뒤의 양 :: 정부가 쓰는 돈
#e6
총비용 :: TC = TFC + TVC :: 고정 + 변동
평균비용 :: AC = {TC//Q},  AFC = {TFC//Q},  AVC = {TVC//Q} :: 하나당
한계비용, 한계수입 :: MC = {ΔTC//ΔQ},  MR = {ΔTR//ΔQ} :: 하나 더
이윤 최대 :: MC = MR :: MC가 올라가는 쪽
#e7
단기 이윤 :: (P − AC) × Q :: 음수면 손실
문 닫는 점 :: P &lt; AVC :: 단기에 멈춰야 할 때
효율 :: 배분 P = MC,  생산 AC의 최저점 :: 완전경쟁은 장기에 둘 다
#e8
집중률 :: 큰 n개 회사의 점유율 합 :: 60%를 넘으면 과점으로 볼 때가 많음
#e9
총수요 :: AD = C + I + G + (X − M) :: 순수출은 음수일 수 있음
#e10
한계소비성향 :: MPC = {ΔC//ΔY},  MPC + MPS = 1 :: 세금과 수입이 없을 때
승수 :: k = {1//1 − MPC} = {1//MPS + MPT + MPM} :: 새는 것을 모두 더해 뒤집음
국민소득의 변화 :: k × 처음 주입 :: 줄어들 때도 같음
#e11
실업률 :: {unemployed//labour force} × 100 :: 경제활동인구 = 취업자 + 실업자
물가상승률 :: {올해 CPI − 지난해 CPI//지난해 CPI} × 100 :: 100으로 나누면 틀림
실질 임금의 변화 :: 명목 상승률 − 물가상승률 :: 어림
#e12
실질 GDP :: {nominal GDP//price index} × 100 :: 물가를 뺀 값
1인당 GDP :: {GDP//population} :: 나라를 견줄 때
#e13
재정수지 :: T − G :: 음수면 적자(deficit)
#e14
무역수지 :: 수출 − 수입 :: 상품과 서비스
환율로 바꾸기 :: £ × 환율 = 외국 돈 :: 거꾸로는 나눔
비교우위 :: 기회비용이 더 작은 쪽 :: 많이 만드는 쪽이 아님
`);
/* ---------- 경영 ---------- */
add(`
#b11
부가가치 :: selling price − cost of materials :: 이윤이 아님
시가총액 :: 주식 수 × 주가 :: 상장된 회사의 크기
#b16
시장 점유율 :: {firm’s sales//total market sales} × 100 :: 시장도 함께 자라는지 봄
시장 성장률 :: {new − old//old} × 100 :: 처음 값으로 나눔
#b17
예상 수요 :: 표본에서의 비율 × 시장의 크기 :: 조사 결과를 넓힐 때
층화 표본 :: {집단의 수//전체} × 표본의 크기 :: 비율을 그대로
#b19
원가 가산 :: price = cost × (1 + mark-up%) :: cost-plus
마크업과 마진 :: mark-up = {profit//cost} × 100,  margin = {profit//price} × 100 :: 나누는 것이 다름
#b21
총수입 :: revenue = price × quantity :: 판 돈 전부
하나당 공헌이익 :: price − variable cost per unit :: 고정비용을 갚는 돈
이윤 :: 총 공헌이익 − 고정비용 :: 특별 주문도 이것으로
#b5
손익분기점 :: {fixed costs//contribution per unit} :: 소수면 올림
목표 이윤 :: {fixed costs + target profit//contribution per unit} :: 갚을 것에 이윤을 더함
안전 한계 :: actual output − break-even output :: 얼마나 덜 팔려도 되나
#b22
매출총이익률 :: {gross profit//revenue} × 100 :: 재료값과 판매가
영업이익률 :: {operating profit//revenue} × 100 :: 다른 비용까지
ROCE :: {operating profit//capital employed} × 100 :: 이자율과 견줌
유동비율 :: {current assets//current liabilities} :: 1.5–2쯤이면 보통
당좌비율 :: {current assets − inventory//current liabilities} :: 재고를 뺌
기어링 :: {non-current liabilities//capital employed} × 100 :: 50%를 넘으면 빚이 많은 편
#b6
순현금흐름 :: inflows − outflows :: 이윤과 다름
기말 잔액 :: opening balance + net cash flow :: 다음 달의 처음
차이(variance) :: actual − budgeted :: 이윤이 늘면 favourable, 줄면 adverse
#b4
노동생산성 :: {output//number of workers} :: 한 사람당
가동률 :: {actual output//maximum output} × 100 :: 80–90%가 알맞음
단위원가 :: {total cost//output} :: 많이 만들면 낮아짐
#b27
불량률 :: {defective units//total output} × 100 :: 전체 가운데
#b28
재주문점 :: (daily usage × lead time) + buffer stock :: 배달을 기다리는 동안
재고 회전율 :: {cost of sales//average inventory} :: 한 해에 몇 번 팔리나
#b29
이직률 :: {leavers in the year//average number of employees} × 100 :: 업계 평균과 견줌
결근율 :: {days lost//total possible days} × 100 :: 의욕의 신호
#b7
성과급 :: 개수 × 하나당 금액 :: piece rate
수수료 :: 기본급 + 매출 × 비율 :: commission
#b33
회수 기간 :: {initial cost//annual net cash flow} :: 해마다 다르면 차례로 뺌
ARR :: {average annual profit//initial cost} × 100 :: 평균 이윤 = (총수입 − 비용) ÷ 햇수
#b32
환율로 바꾸기 :: £ × 환율 = 외국 돈 :: 파운드가 강해지면 수출품이 비싸짐
#b8
기대값 :: Σ(probability × outcome) :: 의사결정나무
순기대값 :: expected value − cost :: 갈래끼리 견줌
#b24
필요한 관리자 수 :: {number of workers//span of control} :: 소수면 올림
#b34
1점에 쓸 시간 :: {시험 시간(분)//전체 점수} :: 160분에 100점이면 1.6분
`);

/* ---------- 시험 지시어 ----------
   [영어, 뜻, 갈래, 쓰는 과목(m 수학, s 과학, h 경제와 경영), 할 일, 답의 모양, 점수를 잃는 곳] */
CMD.push(
['State / Give / Name', '쓰세요', 0, 'msh', '짧게 답만 써요. 까닭은 필요 없어요.', 'One word or one short sentence.', '설명을 길게 써서 시간을 잃어요.'],
['Define', '정의하세요', 0, 'sh', '교과서의 뜻을 정확히 써요. 열쇠말이 빠지면 안 돼요.', '“Opportunity cost is the next best alternative forgone when a choice is made.”', '예만 들고 뜻을 안 써요.'],
['Identify', '찾아 쓰세요', 0, 'sh', '자료나 그래프에서 찾아 이름을 대요.', '“One strength is its loyal customers (85% repeat purchases).”', '자료에 없는 것을 써요.'],
['Outline', '간단히 쓰세요', 0, 'sh', '중요한 점만 짧게 설명해요. State보다 한 걸음 더예요.', 'Two or three linked sentences.', '자세한 예까지 쓰다가 길어져요.'],
['Describe', '묘사하세요', 1, 'msh', '<b>무엇이</b> 보이는지 써요. 흐름, 숫자, 순서를 말하고 까닭은 안 써도 돼요.', '“The rate increases from 12 to 38 units between 20 °C and 40 °C, then falls.”', '숫자를 하나도 안 써요.'],
['Explain', '까닭을 설명하세요', 1, 'msh', '<b>왜</b> 그런지 써요. because, so, therefore로 고리를 이어요.', '“… because the active site changes shape, so fewer enzyme–substrate complexes form.”', '무슨 일인지만 쓰고 까닭이 없어요.'],
['Suggest', '제안하세요', 1, 'sh', '배운 것을 처음 보는 상황에 써요. 정답이 여럿일 수 있어요.', '“One possible reason is that …”', '모른다고 비워 둬요. 그럴듯한 까닭이면 점수가 나와요.'],
['Compare', '비교하세요', 1, 'sh', '같은 점과 다른 점을 <b>짝지어</b> 써요. both, whereas를 쓰세요.', '“Both have a double membrane, whereas only chloroplasts contain chlorophyll.”', '한쪽을 다 쓰고 다른 쪽을 따로 써서 견주지 않아요.'],
['Distinguish', '구별하세요', 1, 'sh', '다른 점만 분명하게 써요.', '“A is …, while B is ….”', '둘의 뜻만 나란히 적어요.'],
['Calculate / Find / Determine', '구하세요', 2, 'msh', '식 → 숫자 넣기 → 답과 단위. 과정에도 점수가 있어요.', 'PED = −10 ÷ 25 = −0.4 (inelastic)', '답만 쓰거나 단위를 빠뜨려요.'],
['Show that', '보이세요', 2, 'ms', '답이 이미 나와 있어요. <b>거기까지 가는 과정</b>이 점수예요. 한 단계도 건너뛰지 마세요.', '주어진 답보다 한 자리 더 구해서 “= 24.47 ≈ 24.5”', '주어진 답에서 거꾸로 시작해요.'],
['Prove', '증명하세요', 2, 'm', '언제나 맞는다는 것을 논리로 보여요. 마지막에 결론 문장을 써요.', '“Therefore the statement is true for all positive integers n.”', '숫자 몇 개를 넣어 보고 끝내요.'],
['Hence', '앞의 결과를 써서', 2, 'm', '<b>바로 앞에서 구한 것을 꼭 써야</b> 해요. 다른 방법이면 점수가 없을 수 있어요.', '“From part (a), …”', '앞의 답을 안 쓰고 처음부터 풀어요.'],
['Hence, or otherwise', '앞의 결과나 다른 방법으로', 2, 'm', '다른 방법도 되지만 앞의 결과를 쓰는 것이 대개 가장 빨라요.', '“Using part (a), …”', '더 긴 길로 가다가 시간을 잃어요.'],
['Solve', '푸세요', 2, 'm', '맞는 값을 <b>모두</b> 찾아요. 버린 해가 있으면 까닭도 써요.', 'x = 4 (x = −2 is rejected because …)', '구간 안의 다른 해를 놓쳐요.'],
['Sketch', '모양을 그리세요', 2, 'ms', '눈금은 필요 없지만 모양, 절편, 점근선, 꺾이는 점을 표시해요.', 'Axes labelled, intercepts and turning points marked.', '축과 만나는 점의 숫자를 안 써요.'],
['Plot / Draw', '정확히 그리세요', 2, 'ms', '모눈에 눈금을 정하고 점을 정확히 찍어요. 자를 써요.', 'Labelled axes with units, crosses, a line of best fit.', '눈금 간격이 들쭉날쭉해요.'],
['Estimate', '어림하세요', 2, 'msh', '방법에 맞춰 가까운 값을 구해요. 어떻게 어림했는지 남겨요.', '“≈ 0.32 mol dm⁻³ (where the line crosses zero)”', '정확한 값을 구하려고 시간을 써요.'],
['Exact', '정확한 값으로', 2, 'm', '소수로 바꾸지 말고 √, π, ln, 분수로 남겨요.', 'x = ln 3,  A = 9π/4', '계산기의 소수를 써요.'],
['Interpret', '뜻을 풀이하세요', 1, 'msh', '숫자나 그래프를 <b>상황의 말</b>로 바꿔요.', '“Each extra hour of study is linked with about 2.5 more marks.”', '숫자만 되풀이해요.'],
['Comment on', '의견을 쓰세요', 3, 'msh', '결과가 무슨 뜻인지, 믿을 만한지 까닭과 함께 써요.', '“This prediction is unreliable because 30 °C is outside the data range.”', '“좋다, 나쁘다”로 끝내요.'],
['Analyse', '분석하세요', 3, 'sh', '원인 → 과정 → 결과를 <b>두세 번 이어요</b>. 사례의 이름과 숫자를 넣어요.', '“This raises costs, which reduces the margin, so the firm may …”', '목록처럼 늘어놓고 잇지 않아요.'],
['Discuss', '논하세요', 3, 'h', '양쪽의 주장을 모두 다루고 견줘요. 마지막에 판단이 있으면 더 좋아요.', '“On the one hand … On the other hand … Overall …”', '한쪽만 써요.'],
['Evaluate', '평가하세요', 3, 'sh', '장점과 약점을 견준 다음 <b>조건을 붙여 판단</b>해요.', '“It depends on PED. In this case … because …”', '양쪽을 쓰고 판단을 안 해요.'],
['Assess', '중요한 정도를 따지세요', 3, 'h', '얼마나 중요한지, 얼마나 효과가 있는지 무게를 재요.', '“The most important factor is … because …”', '모두 똑같이 중요하다고 해요.'],
['To what extent', '어느 정도까지', 3, 'h', '전부도 아니고 전혀도 아닌 <b>정도</b>로 답해요.', '“To a large extent, … However, this is less true when …”', '예나 아니요로만 답해요.'],
['Justify', '까닭을 대세요', 3, 'msh', '고른 것이 다른 것보다 나은 까닭을 증거로 보여요.', '“This is better than … because …”', '고른 것의 좋은 점만 쓰고 견주지 않아요.'],
['Recommend', '추천하세요', 3, 'h', '하나를 고르고, 상황에 맞는 까닭과 조심할 점을 써요.', '“I recommend a joint venture, because the firm has little local knowledge.”', '아무 회사에나 맞는 말을 해요.']);
}

;
// IEN_SAFE17_V1
/* 센터 시험 형식에 맞춘 Integrated Maths 1학기. 문제는 모두 새로 쓴 것이고, 형식(배점, 지시하는 방법, 문제 순서)만 맞췄다
   1) 빠졌던 내용: 단원 설명, 용어, 계산 문제  2) 입체도형  3) 시험형 문제 hm44~hm79  4) NS1: 1학기 모의고사의 문제 자리  5) 용어 시험 */
{
const F = (a, b) => `<span class="fr"><i>${a}</i><i>${b}</i></span>`, n = (x, d = 2) => String(+(+x).toFixed(d)).replace('-', '−'), s3 = x => { const t = (+x).toPrecision(3); return (/e/.test(t) ? String(+t) : t).replace('-', '−'); }, D = Math.PI / 180, U = id => UNITS.find(u => u.id === id), gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const poly = (c, v = 'x') => { const N = c.length - 1, S = ['', '', '²', '³', '⁴']; let o = ''; c.forEach((k, i) => { const p = N - i; if (!k) return; const a = Math.abs(k), t = (a === 1 && p ? '' : n(a, 3)) + (p ? v + S[p] : ''); o += o ? (k < 0 ? ' − ' : ' + ') + t : (k < 0 ? '−' : '') + t; }); return o || '0'; }, br = r => r === 0 ? 'x' : `(x ${r > 0 ? '−' : '+'} ${Math.abs(r)})`, pt = (x, y) => `(${n(x)}, ${n(y)})`, fr = (a, b) => { const g = gcd(a, b) * (b < 0 ? -1 : 1); a /= g; b /= g; return b === 1 ? n(a) : (a < 0 ? '−' : '') + F(Math.abs(a), b); };
/* ---------- 1. 내용 ---------- */
const add = (id, secs, terms) => { LESSONS[id].secs.push(...secs); U(id).terms.push(...terms); };
add('m1', [
  ['완전제곱식으로 풀기', ['x² + 6x − 1 = 0처럼 인수분해가 안 되면 <b>완전제곱식(completed square form)</b>을 만들어요. x의 계수 6을 반으로 나눈 3을 써서 x² + 6x = (x + 3)² − 9로 바꿔요.', '(x + 3)² − 10 = 0이니까 x = −3 ± √10이에요. √를 그대로 두는 답을 <b>surd form</b>이라고 해요.', '문제가 "by completing the square"라고 하면 <b>이 방법을 보여 줘야</b> 점수를 줘요. 근의 공식으로 풀면 답이 맞아도 점수를 잃어요.']],
  ['판별식으로 만나는 점 세기', ['곡선과 직선이 몇 번 만나는지는 두 식을 같게 놓고 <b>판별식 b² − 4ac</b>만 보면 돼요. 양수면 두 점, 0이면 한 점(접함), 음수면 안 만나요.', '"without solving"이라고 하면 x의 값을 구하면 안 돼요. 판별식의 값과 <b>"so they intersect at two points"</b> 같은 결론 문장까지 써야 끝나요.']]
], [['completed square form', '완전제곱식'], ['completing the square', '완전제곱식 만들기'], ['surd form', '근호(√)를 그대로 둔 꼴'], ['quadratic formula', '근의 공식'], ['exact form', '반올림하지 않은 정확한 꼴']]);
add('m2', [['x로 나눈 부등식', [`${F('5', 'x')} ≥ 1의 양쪽에 x를 곱하면 안 돼요. <b>x가 음수면 부등호가 뒤집히는데</b>, x의 부호를 모르거든요.`, '그래서 언제나 양수인 <b>x²</b>을 곱해요(x ≠ 0). 5x ≥ x², 즉 x² − 5x ≤ 0이라 0 < x ≤ 5예요. 0은 분모라서 빼요.', '두 부등식을 모두 만족하는 정수를 찾을 때는 수직선에 둘 다 그리고 겹친 곳만 읽어요.']]], [['quadratic inequality', '이차부등식'], ['integer', '정수'], ['negative integer', '음의 정수'], ['non-negative integer', '음이 아닌 정수(0과 자연수)'], ['natural number', '자연수'], ['number line', '수직선']]);
add('m3', [
  ['무리수를 깔끔하게 쓰기', [`분모에 √가 있으면 없애요. 이것을 <b>분모의 유리화(rationalise the denominator)</b>라고 해요. ${F('1', '3 − √2')}에는 위아래에 <b>3 + √2</b>를 곱해요. 부호만 바꾼 짝이에요.`, '(3 − √2)(3 + √2) = 9 − 2 = 7이라 √가 사라져요.']],
  ['ln x로 나타내기와 진수 조건', ['eʸ = 5x²을 y에 대해 풀면 y = ln(5x²)이에요. 여기서 멈추지 말고 <b>ln 5 + 2 ln x</b>까지 나눠요. ln(5x)²로 쓰면 5까지 제곱돼서 틀려요.', '로그 방정식의 답은 꼭 원래 식에 넣어 보세요. 로그 안이 0이거나 음수가 되는 답은 버리고, <b>왜 버리는지</b> 한 줄 써야 점수를 줘요.']],
  ['"Show that k ≈ 0.15"는 이렇게', ['주어진 0.15를 넣어서 맞는지 보는 건 <b>증명이 아니라서 0점</b>이에요. 자료(예: 4년 뒤 253마리)를 식에 넣고 e를 혼자 남긴 다음 ln을 씌워 k를 직접 구하세요.', 'N = 500 − 450e⁻ᵏᵗ처럼 e⁻ᵏᵗ이 있는 식은 t가 커지면 그 항이 0에 가까워져요. 그래서 N은 <b>500을 넘지 못해요</b>.']]
], [['rationalise the denominator', '분모를 유리화하다'], ['surd', '무리수(√가 남은 수)'], ['positive index / indices', '양의 지수'], ['in terms of', '~으로 나타내어'], ['cannot exceed', '~을 넘을 수 없다']]);
add('m4', [['부분분수', [`${F('5x + 1', '(x − 1)(x + 2)')}처럼 곱으로 된 분모를 <b>따로 떼어 더한 꼴</b>로 바꾸는 게 부분분수(partial fractions)예요. ${F('A', 'x − 1')} + ${F('B', 'x + 2')}로 놓아요.`, '양쪽에 분모를 곱하면 5x + 1 = A(x + 2) + B(x − 1)이에요. <b>x = 1</b>을 넣으면 B가 사라져 6 = 3A, A = 2. <b>x = −2</b>를 넣으면 −9 = −3B, B = 3이에요.', `답은 ${F('2', 'x − 1')} + ${F('3', 'x + 2')}. <b>다시 하나로 합치지 마세요.</b> 떼어 놓은 이것이 답이에요.`, '분모가 삼차식이면 인수정리로 먼저 인수분해해요. 나눌 때는 조립제법(synthetic division) 말고 <b>긴 나눗셈(algebraic division)</b>을 쓰라고 하는 선생님이 많아요.']]], [['partial fractions', '부분분수'], ['algebraic division', '다항식의 긴 나눗셈'], ['factorise completely', '끝까지 인수분해하다']]);
add('m5', [
  ['그래프의 이동을 말로 쓰기', ['y = f(x − 4) − 2는 <b>오른쪽으로 4, 아래로 2</b> 옮긴 거예요. 영어로 "translation 4 units right and 2 units down"이라고 써야 점수를 줘요. 식만 정리해서는 안 돼요.', 'y = −f(x)는 x축 대칭(reflected in the x-axis), y = f(−x)는 y축 대칭이에요. x축 방향으로 2배 늘리면(stretched parallel to the x-axis by a factor 2) x를 <b>½x</b>로 바꿔요. 거꾸로라서 조심하세요.', '꼭짓점은 옮긴 만큼만 움직여요. (2, −4)는 (6, −6)이 돼요.']],
  ['역함수가 있으려면', ['x²은 2와 −2가 모두 4로 가요. 4에서 거꾸로 돌아갈 곳이 두 군데라 <b>역함수가 없어요(it is not one-to-one)</b>. 정의역을 x ≥ 0으로 <b>좁히면(restricted domain)</b> 하나씩 짝이 맞아서 √x가 역함수가 돼요.', '역함수의 정의역은 원래 함수의 치역이고, 치역은 원래의 정의역이에요. 서로 바뀌어요.', '"Show that f(f⁻¹(x)) = x"는 <b>왼쪽에서 출발해 정리해서 x에 닿아야</b> 해요. = x를 처음부터 써 놓고 0 = 0으로 끝내면 점수를 못 받아요.']]
], [['translation', '평행이동'], ['reflected in the x-axis', 'x축에 대해 대칭이동한'], ['stretched parallel to the x-axis', 'x축 방향으로 늘린'], ['one-to-one', '일대일의'], ['restricted domain', '제한된 정의역'], ['minimum value', '최솟값'], ['completing the square', '완전제곱식 만들기']]);
add('m9', [
  ['부채꼴과 정확한 라디안', [`110°를 라디안으로 바꾸면 110 × ${F('π', '180')} = ${F('11π', '18')}예요. "exact form"이면 π를 남겨요.`, '호의 길이 rθ와 넓이 ½r²θ는 <b>라디안을 넣을 때만</b> 맞아요.']],
  ['점에서 변까지의 최단 거리', ['가장 짧은 거리는 <b>수직으로 내린 높이</b>예요. 직각삼각형을 만들어 "빗변 × sin 각"으로 구하거나, 넓이를 두 가지로 써서 <b>½ × 밑변 × 높이</b>로 거꾸로 구해요.', '답을 바로 알아도 <b>법칙에 숫자를 넣은 줄</b>을 써야 해요. 풀이가 없으면 맞은 답도 0점일 수 있어요.']]
], [['right-angled triangle', '직각삼각형'], ['isosceles triangle', '이등변삼각형'], ['equilateral triangle', '정삼각형'], ['acute angle', '예각'], ['obtuse angle', '둔각'], ['parallelogram', '평행사변형'], ['rectangle', '직사각형'], ['quadrilateral', '사각형'], ['shortest distance', '최단 거리'], ['sector', '부채꼴'], ['arc length', '호의 길이'], ['central angle', '중심각']]);
add('m13', [['점과 직선의 최단 거리', ['공식을 쓰지 말라고 하면 이렇게 해요. ① 점을 지나고 직선과 <b>수직인 직선</b>의 식을 세워요. ② 두 직선이 만나는 점을 연립해서 구해요. ③ 그 점까지의 거리를 재요.', '세 점이 한 직선 위에 있는지는 <b>기울기가 같은지</b>로 확인해요.']]], [['mid-point', '중점'], ['perpendicular bisector', '수직이등분선'], ['vertex', '꼭짓점']]);
add('m11', [['입체도형의 최적화', ['상자, 원기둥, 각기둥 문제는 언제나 같은 순서예요. ① <b>정해진 양</b>(부피나 재료)의 식을 써요. ② 그 식으로 높이 하나를 없애요. ③ 남은 한 글자로 겉넓이나 부피를 써요. ④ 미분해서 0으로 놓아요. ⑤ 두 번 미분해 부호를 확인해요.', '겉넓이를 셀 때는 <b>뚜껑이 있는지(closed / open)</b>를 먼저 보세요.']]], [['cuboid', '직육면체'], ['cylinder', '원기둥'], ['cone', '원뿔'], ['sphere / hemisphere', '구 / 반구'], ['prism', '각기둥'], ['pyramid', '각뿔'], ['cross-section', '단면'], ['surface area', '겉넓이']]);
FML.m4.push(['부분분수', `${F('px + q', '(x − a)(x − b)')} = ${F('A', 'x − a')} + ${F('B', 'x − b')}`, '분모를 곱한 뒤 x = a, x = b를 넣어요']);
FML.m9.push(['부채꼴 (라디안)', '호 s = rθ, 넓이 = ½r²θ', '각은 꼭 라디안으로']);
/* ---------- 2. 입체도형의 그림 ---------- */
const pr = (x, y, z) => [x + .42 * y, z + .3 * y], box = (a, b, c, L, more = []) => { const v = (i, j, k) => pr(a * i, b * j, c * k), g = v(.5, .5, .5); return geoFig(`직육면체. ${L.join(', ')}`, [['p', [v(0, 0, 0), v(1, 0, 0), v(1, 1, 0), v(1, 1, 1), v(0, 1, 1), v(0, 0, 1)]], ['l', v(0, 0, 1), v(1, 0, 1)], ['l', v(1, 0, 1), v(1, 1, 1)], ['l', v(1, 0, 0), v(1, 0, 1)], ['l', v(0, 0, 0), v(0, 1, 0), 1], ['l', v(0, 1, 0), v(1, 1, 0), 1], ['l', v(0, 1, 0), v(0, 1, 1), 1], ['s', v(0, 0, 0), v(1, 0, 0), L[0], g], ['s', v(1, 0, 0), v(1, 1, 0), L[1], g], ['s', v(0, 0, 0), v(0, 0, 1), L[2], g], ...more.map(f => f(v, g))], { h: 230, pad: 40 }); };
const ell = (cx, y, r, a = 0, b = 2 * Math.PI) => Array.from({ length: 33 }, (_, i) => { const t = a + (b - a) * i / 32; return [cx + r * Math.cos(t), y + .27 * r * Math.sin(t)]; });
const cyl = (r, h, lr, lh) => geoFig(`원기둥. 반지름 ${lr}, 높이 ${lh}`, [['p', [...ell(0, 0, r, Math.PI, 2 * Math.PI), ...ell(0, h, r, 0, Math.PI)]], ['w', ell(0, h, r)], ['w', ell(0, 0, r, 0, Math.PI), 1], ['l', [0, h], [r, h]], ['t', [r / 2, h], lr, 0, -9], ['s', [r, 0], [r, h], lh, [0, h / 2]]], { h: 230, pad: 40 });
const cone = (r, h, lr, lh) => geoFig(`원뿔. 반지름 ${lr}, 높이 ${lh}`, [['p', [...ell(0, 0, r, Math.PI, 2 * Math.PI), [0, h]]], ['w', ell(0, 0, r, 0, Math.PI), 1], ['l', [0, 0], [0, h], 1], ['l', [0, 0], [r, 0], 1], ['r', [0, 0], [r, 0], [0, h]], ['t', [r / 2, 0], lr, 0, 11], ['t', [0, h * .45], lh, -26, 0]], { h: 230, pad: 40 });
const dome = (r, h, lr, lh) => geoFig(`원기둥 위에 반구를 얹은 입체. 반지름 ${lr}, 원기둥의 높이 ${lh}`, [['p', [...ell(0, 0, r, Math.PI, 2 * Math.PI), ...Array.from({ length: 33 }, (_, i) => [r * Math.cos(Math.PI * i / 32), h + r * Math.sin(Math.PI * i / 32)])]], ['w', ell(0, h, r, Math.PI, 2 * Math.PI)], ['w', ell(0, h, r, 0, Math.PI), 1], ['w', ell(0, 0, r, 0, Math.PI), 1], ['l', [0, 0], [r, 0], 1], ['t', [r / 2, 0], lr, 0, 9], ['s', [r, 0], [r, h], lh, [0, h / 2]]], { h: 250, pad: 40 });
const pyr = (a, h, la, le) => { const A = pr(0, 0, 0), B = pr(a, 0, 0), C = pr(a, a, 0), E = pr(0, a, 0), O = pr(a / 2, a / 2, 0), V = [O[0], O[1] + h], g = [O[0], O[1] + h / 3]; return geoFig(`정사각뿔 VABCD. 밑면의 한 변 ${la}, 옆 모서리 ${le}`, [['p', [A, B, C, V]], ['l', V, B], ['l', A, E, 1], ['l', E, C, 1], ['l', V, E, 1], ['l', A, C, 1], ['l', V, O, 1], ['v', A, 'A', g], ['v', B, 'B', g], ['v', C, 'C', g], ['v', E, 'D', [B[0], B[1] - 5]], ['v', V, 'V', O], ['t', O, 'O', 9, 9, 'gv'], ['s', A, B, la, g], ['s', B, V, '', g], ['s', C, V, le, g]], { h: 250, pad: 40 }); };
const prism = (x, y, L) => { const v = (i, j) => pr(i[0], j * y, i[1]), A = [0, 0], B = [4 * x, 0], C = [0, 3 * x], g = v([x, x], .5); return geoFig(`단면이 직각삼각형인 각기둥. ${L.join(', ')}`, [['p', [v(A, 0), v(B, 0), v(B, 1), v(C, 1), v(C, 0)]], ['l', v(B, 0), v(C, 0)], ['l', v(A, 0), v(A, 1), 1], ['l', v(A, 1), v(B, 1), 1], ['l', v(A, 1), v(C, 1), 1], ['r', v(A, 0), v(B, 0), v(C, 0)], ['s', v(A, 0), v(B, 0), L[0], g], ['s', v(A, 0), v(C, 0), L[1], g], ['s', v(B, 0), v(B, 1), L[2], g]], { h: 230, pad: 40 }); };
/* ---------- 계산 문제 ---------- */
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pick = a => a[R(0, a.length - 1)], J = t => hvJ(t);
const Q = (q, ko, a, how, tol) => ({ q, ko, a, how: J(how), ...(tol ? { tol } : {}) }), Y = (q, ko, ...p) => ({ q, ko, parts: p.map(([q, ko, a, how, tol]) => ({ q, ko: J(ko), a, how: J(how), ...(tol ? { tol } : {}) })) });
Object.assign(GEN, {
  npPF() { let a, b, A, B; do { a = R(-4, 4); b = R(-4, 4); A = R(-5, 5); B = R(-5, 5); } while (a >= b || !A || !B || A + B === 0); const p = A + B, q = -A * b - B * a; return Y(`${F(poly([p, q]), br(a) + br(b))} = ${F('A', a ? `x ${a > 0 ? '−' : '+'} ${Math.abs(a)}` : 'x')} + ${F('B', b ? `x ${b > 0 ? '−' : '+'} ${Math.abs(b)}` : 'x')}`, '부분분수로 나눠요.', ['Find A.', 'A는?', A, `분모를 곱하고 x = ${n(a)}을 넣어요. ${n(p * a + q)} = ${n(a - b)}A`], ['Find B.', 'B는?', B, `x = ${n(b)}을 넣어요. ${n(p * b + q)} = ${n(b - a)}B`]); },
  npCS() { const h = R(1, 7) * pick([1, -1]), k = R(-9, 9); return Y(`x² ${h > 0 ? '+' : '−'} ${2 * Math.abs(h)}x ${h * h + k < 0 ? '−' : '+'} ${Math.abs(h * h + k)} = (x + a)² + b`, '완전제곱식으로 바꿔요.', ['Find a.', 'a는?', h, 'x의 계수를 반으로 나눠요.'], ['Find b.', 'b는?', k, `${n(h * h + k)} − (${n(h)})² = ${n(k)}`]); },
  npDis() { const b = R(-5, 5), c = R(-6, 6), m = R(-4, 4), k = R(-6, 8), B = b - m, C = c - k, d = B * B - 4 * C; return Y(`The curve y = ${poly([1, b, c])} and the line y = ${poly([m, k])} are drawn on the same axes.`, '곡선과 직선이 몇 번 만날까요?', ['Find the discriminant of the equation for the points of intersection.', '교점의 방정식의 판별식은?', d, `${poly([1, B, C])} = 0이라 (${n(B)})² − 4 × (${n(C)}) = ${n(d)}`], ['At how many points do they meet?', '몇 점에서 만나나요?', d > 0 ? 2 : d === 0 ? 1 : 0, d > 0 ? '양수라 두 점이에요.' : d === 0 ? '0이라 한 점에서 접해요.' : '음수라 만나지 않아요.']); },
  npIne() { const k = R(3, 9), q = R(2, 8), p = -R(1, 4); return Q(`How many integers satisfy both ${poly([1, -(p + q), p * q])} ≤ 0 and ${F(k, 'x')} ≥ 1?`, '두 부등식을 모두 만족하는 정수는 몇 개일까요?', Math.min(q, k), `앞의 식은 ${n(p)} ≤ x ≤ ${q}, 뒤의 식은 x²을 곱해 0 < x ≤ ${k}. 겹치면 1부터 ${Math.min(q, k)}까지예요.`); },
  npSurd() { const [b, c, a, p, q] = pick([[5, 3, 1, 2, 1], [7, 3, 1, 5, 2], [2, 2, 4, 5, 3], [3, 3, 3, 2, 1], [3, 2, 1, 5, 3], [3, 2, 4, 11, 6]]); return Y(`${F(`${a} + √${b}`, `${c} − √${b}`)} = p + q√${b}`, '분모를 유리화해요.', ['Find p.', 'p는?', p, `위아래에 ${c} + √${b}를 곱해요. 분모는 ${c * c} − ${b} = ${c * c - b}`], ['Find q.', 'q는?', q, `분자는 ${a * c + b} + ${a + c}√${b}`]); },
  npSec() { const d = pick([50, 70, 80, 100, 110, 130, 140, 160]), r = pick([3.5, 4, 5, 6.5, 8]), t = d * D; return Y(`A sector has radius ${r} cm and central angle ${d}°.`, '각이 도(°)로 주어졌어요.', [`The angle in radians is ${F('kπ', '18')}. Find k.`, 'k는?', d / 10, `${d} ÷ 180 = ${d / 10} ÷ 18`], ['Find the arc length. (2 decimal places)', '호의 길이는?', r * t, `${r} × ${n(t, 4)}`], ['Find the area. (2 decimal places)', '넓이는?', r * r * t / 2, `½ × ${r}² × ${n(t, 4)}`, .02]); },
  npDist() { const m = pick([1, 2, 3, -1, -2]), c = R(-4, 4), u = R(-3, 4), t = R(1, 4), v = m * u + c, x = u + m * t, y = v - t; return Y(`Find the shortest distance from P${pt(x, y)} to the line y = ${poly([m, c])}.`, '공식을 쓰지 않고 구해요.', ['Find the x-coordinate of the foot of the perpendicular.', '수선의 발의 x좌표는?', u, `수직인 직선의 기울기는 ${m === 1 ? '−1' : m === -1 ? '1' : fr(-1, m)}. 두 직선을 연립해요.`], ['Find the shortest distance. (3 significant figures)', '최단 거리는?', t * Math.sqrt(m * m + 1), `발은 ${pt(u, v)}. √(${n((m * t) ** 2)} + ${t * t})`, .006]); },
  /* 입체도형 */
  zsCub() { const [a, b, c, d] = pick([[3, 4, 12, 13], [2, 3, 6, 7], [4, 4, 7, 9], [6, 6, 7, 11], [2, 6, 9, 11], [8, 9, 12, 17]]); return Y('The diagram shows a cuboid.' + box(a, b, c * .8, [a + ' cm', b + ' cm', c + ' cm'], [v => ['l', v(0, 0, 0), v(1, 1, 1), 1]]), '직육면체예요. 점선은 안을 지나는 대각선이에요.', ['Find the total surface area in cm².', '겉넓이는?', 2 * (a * b + b * c + a * c), `2(${a * b} + ${b * c} + ${a * c})`], ['Find the length of the diagonal through the inside of the cuboid, in cm.', '안을 지나는 대각선은?', d, `√(${a}² + ${b}² + ${c}²) = √${d * d}`]); },
  zsCyl() { const r = R(2, 7), h = R(5, 14); return Y('The diagram shows a closed cylinder.' + cyl(1.6, 1.6 * Math.min(2.4, Math.max(1.1, h / r * .8)), r + ' cm', h + ' cm'), '위아래가 막힌 원기둥이에요.', ['The volume is kπ cm³. Find k.', '부피의 k는?', r * r * h, `πr²h = π × ${r * r} × ${h}`], ['The total surface area is mπ cm². Find m.', '겉넓이의 m은?', 2 * r * r + 2 * r * h, `두 밑면 2 × ${r * r}, 옆면 2 × ${r} × ${h}`]); },
  zsCone() { const [r, h, l] = pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15]]); return Y('The diagram shows a cone.' + cone(1.5, Math.min(3, 1.5 * h / r), r + ' cm', h + ' cm'), '원뿔이에요.', ['Find the slant height in cm.', '빗면의 길이는?', l, `√(${r}² + ${h}²)`], ['The volume is kπ cm³. Find k.', '부피의 k는?', r * r * h / 3, `⅓πr²h = ⅓ × ${r * r} × ${h}`], ['The curved surface area is πrl. Find the total surface area in terms of π: mπ cm². Find m.', '겉넓이의 m은?', r * l + r * r, `옆면 ${r} × ${l}, 밑면 ${r * r}`]); },
  zsDome() { const r = 3 * R(1, 3), h = R(4, 12); return Y('A solid is made of a cylinder with a hemisphere on top.' + dome(1.3, 1.9, r + ' cm', h + ' cm'), '원기둥 위에 반구를 얹었어요.', ['The volume is kπ cm³. Find k.', '부피의 k는?', r * r * h + 2 * r ** 3 / 3, `원기둥 ${r * r * h}, 반구 ⅔ × ${r ** 3} = ${2 * r ** 3 / 3}`], ['The total surface area is mπ cm². Find m.', '겉넓이의 m은?', 3 * r * r + 2 * r * h, `밑면 ${r * r}, 옆면 ${2 * r * h}, 반구 ${2 * r * r}. 맞닿은 면은 안 세요.`]); },
  zs3D() { const a = R(4, 9), b = R(3, 8), c = R(4, 10), e = Math.hypot(a, b); return Y('The diagram shows a cuboid. The dashed line AG goes from a bottom corner to the opposite top corner.' + box(a, b, c, [a + ' cm', b + ' cm', c + ' cm'], [v => ['l', v(0, 0, 0), v(1, 1, 1), 1], v => ['l', v(0, 0, 0), v(1, 1, 0), 1], (v, g) => ['v', v(0, 0, 0), 'A', g], (v, g) => ['v', v(1, 1, 1), 'G', g]]), '직육면체 안의 대각선과 바닥이 이루는 각이에요.', ['Find the length of the diagonal of the base. (2 decimal places)', '바닥의 대각선은?', e, `√(${a}² + ${b}²)`], ['Find AG. (2 decimal places)', 'AG는?', Math.hypot(e, c), `√(${a * a + b * b} + ${c * c})`], ['Find the angle between AG and the base, in degrees. (1 decimal place)', 'AG와 바닥이 이루는 각은?', Math.atan2(c, e) / D, `tan θ = ${c} ÷ ${n(e)}`, .06]); },
  zsPyr() { const a = 2 * R(2, 5), l = a + R(1, 5), o = a / Math.SQRT2, h = Math.sqrt(l * l - a * a / 2); return Y(`VABCD is a pyramid with a square base. Each sloping edge is ${l} cm. V is directly above O, the centre of the base.` + pyr(3, 3 * Math.min(1.25, h / a), a + ' cm', l + ' cm'), '밑면이 정사각형인 각뿔이에요.', ['Find AO. (2 decimal places)', 'AO는?', o, `밑면 대각선 ${a}√2의 절반`], ['Find the height VO. (2 decimal places)', '높이 VO는?', h, `√(${l}² − ${n(o * o)})`], ['Find the volume in cm³. (1 decimal place)', '부피는?', a * a * h / 3, `⅓ × ${a * a} × ${n(h)}`, .06]); },
  zsTank() { const k = pick([3, 6]), V = 4 * k ** 3 / 3; return Y(`An open tank has a rectangular base x cm by 2x cm, height h cm and volume ${V} cm³.` + box(3.4, 2.6, 2, ['2x', 'x', 'h']), '뚜껑이 없는 통이에요. 재료를 가장 적게 쓰려고 해요.', [`The surface area is S = 2x² + ${F('p', 'x')}. Find p.`, 'p는?', 3 * V, `h = ${V} ÷ 2x²이고 옆면은 6xh예요.`], ['Find the value of x that makes S a minimum.', 'S가 가장 작은 x는?', k, `4x − ${F(3 * V, 'x²')} = 0, x³ = ${k ** 3}`], ['Find the minimum surface area in cm².', '가장 작은 겉넓이는?', 6 * k * k, `2 × ${k * k} + ${3 * V} ÷ ${k}`]); }
});
const G = { m4: ['npPF'], m1: ['npCS', 'npDis'], m2: ['npIne'], m3: ['npSurd'], m9: ['npSec', 'zs3D', 'zsPyr'], m13: ['npDist'], f11: ['zsCub', 'zsCyl', 'zsCone', 'zsDome'], m11: ['zsTank'] };
for (const id in G) { const u = U(id), H = G[id].filter(g => GEN[g]().parts); u.gen = (u.gen || []).concat(G[id]); if (H.length) u.hard = (u.hard || []).concat(H); }
// 모아 풀기: 평면, 입체, 그래프
var GKD = { plane: {}, solid: { f11: ['zsCub', 'zsCyl', 'zsCone', 'zsDome'], m9: ['zs3D', 'zsPyr'], m11: ['zBox', 'zsTank'], x15: ['zTet'], x20: ['zPln'] }, graph: Object.fromEntries(Object.entries(MGR).map(([k, v]) => [k, [v]])) };
for (const id in GEO) { const L = GEO[id].filter(g => !/^zg|^zBox$|^zTet$|^zPln$/.test(g)); if (L.length) GKD.plane[id] = L; }
/* ---------- 3. 시험형 문제 ---------- */
const P = (u, q, ko, ...c) => ({ u, q, ko, c: c.map(([a, b]) => [1, a, b]) }), H = (t, q, ko, ...p) => ({ s: 'math', t, q, ko, p }), fg = f => `<div style="padding-top:10px">${f}</div>`;
const N0 = Object.keys(HV);
Object.assign(HV, {
hm44: r => { const m = r.p([2, 3, -2]), x1 = r(-2, 3), y1 = r(-4, 5), x2 = x1 + r(2, 4), y2 = y1 + m * (x2 - x1), A = r(-3, 4) || 2, p = r.p([1, 2]), q = r(1, 6), rr = m * p + r.p([1, -1, 2]), X = p * A + q, val = y1 + m * (X - x1), s = val - rr * A; return H('한 직선 위의 세 점', '', '', P('m13', `The points ${pt(x1, y1)}, ${pt(x2, y2)} and (${poly([p, q], 'a')}, ${poly([rr, s], 'a')}) lie on the same straight line. Find the value of a.`, '세 점이 한 직선 위에 있을 때 a는?', ['기울기', `Gradient = ${F(n(y2 - y1), x2 - x1)} = ${n(m)}`], ['같은 기울기로 식을 세움', `${F(`${poly([rr, s], 'a')} − (${n(y1)})`, `${poly([p, q], 'a')} − (${n(x1)})`)} = ${n(m)}`], ['일차방정식으로 정리', `${poly([rr, s - y1], 'a')} = ${poly([m * p, m * (q - x1)], 'a')}`], ['답', `a = ${n(A)}`])); },
hm45: r => { const q = r.p([2, 3, 4]), t = r(1, 3), x0 = r(-8, 2), y0 = r(1, 9), B = [x0 + 2 * q * t, y0 - 2 * t], M = [x0 + q * t, y0 - t], k = x0 + q * y0, c = M[1] - q * M[0]; return H('직선과 수직인 직선', `A is the point ${pt(x0, y0)} and B is the point ${pt(...B)}.`, '두 점 A와 B가 있어요.', P('m13', 'Find the equation of the line AB. Give your answer in the form ax + by + c = 0, where a, b and c are integers.', '직선 AB의 식을 ax + by + c = 0의 꼴로 쓰세요. a, b, c는 정수예요.', ['기울기', `${F(n(B[1] - y0), B[0] - x0)} = −${F(1, q)}`], ['점을 넣음', `y ${y0 < 0 ? '+' : '−'} ${Math.abs(y0)} = −${F(1, q)}(x ${x0 < 0 ? '+' : '−'} ${Math.abs(x0)})`], ['정수로 정리', `x + ${q}y ${k > 0 ? '−' : '+'} ${Math.abs(k)} = 0`]), P('m13', 'Find the equation of the perpendicular bisector of AB. Give your answer in the form y = mx + c.', 'AB의 수직이등분선을 y = mx + c의 꼴로 쓰세요.', ['중점', pt(...M)], ['수직인 기울기', `${q}, because −${F(1, q)} × ${q} = −1`], ['식', `y = ${poly([q, c])}`])); },
hm46: r => { const [a, b, c, d] = r.p([[3, -2, 4, 5], [2, 5, 5, -2], [4, 3, 3, -4], [5, -3, 2, 7], [6, -4, 2, 3], [1, 4, 4, -2]]), g1 = fr(-a, b), g2 = fr(-c, d), pp = a * c + b * d === 0, l = (a, b, k) => `${a === 1 ? '' : a}x ${b < 0 ? '−' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}y = ${k}`; return H('풀지 않고 판단하기', `Line l₁ has equation ${l(a, b, r(5, 30))}. Line l₂ has equation ${l(c, d, r(5, 30))}.`, '두 직선의 식이에요.', P('m13', 'Without solving the equations or drawing the graphs, show that l₁ and l₂ must intersect.', '풀거나 그리지 않고 두 직선이 만나야 함을 보이세요.', ['두 기울기', `The gradients are ${g1} and ${g2}.`], ['다르니까 만난다는 말', 'The gradients are different, so the lines are not parallel and must intersect.']), P('m13', 'Are the lines perpendicular? Give a reason.', '두 직선은 수직일까요? 까닭을 쓰세요.', ['기울기의 곱', `${g1} × ${g2} = ${fr(a * c, b * d)}`], ['결론', pp ? 'The product is −1, so they are perpendicular.' : 'The product is not −1, so they are not perpendicular.'])); },
hm47: r => { const b = r.p([2, 3, 5]), m = r(2, b === 2 ? 5 : 3), q = r.p([3, 5, 7].filter(x => x !== b)), k = r.p([2, 3]), L = `log<sub>${b}</sub> `, ans = m - k; return H('로그를 간단히', '', '', P('m3', `Write ${F(1, 2)} ${L}${b ** (2 * m)} + ${k === 2 ? '' : F(k, 2)} ${L}${q * q} − ${k} ${L}${b * q} in its simplest form, which must contain no logarithms. You must show all your working.`, '로그가 없는 가장 간단한 꼴로 쓰세요. 풀이를 모두 보여야 해요.', ['지수를 안으로 올림', `${L}${b ** m} + ${L}${q ** k} − ${L}${(b * q) ** k}`], ['하나의 로그로 합침', `${L}${F(`${b ** m} × ${q ** k}`, (b * q) ** k)}`], ['약분', `${L}${ans >= 0 ? b ** ans : F(1, b ** -ans)}`], ['답', n(ans)])); },
hm48: r => { const a = r.p([3, 5, 7]), p = r.p([2, 3]), m = r.p([2, 4, 5]); return H('ln x로 나타내기', `e<sup>y</sup> = ${a}x${p === 2 ? '²' : '³'}, where x > 0.`, '', P('m3', 'Express y in terms of ln x.', 'y를 ln x로 나타내세요.', ['양쪽에 ln', `y = ln(${a}x${p === 2 ? '²' : '³'})`], ['로그를 나눔', `y = ln ${a} + ${p} ln x`]), P('m3', `Find the exact value of y when x = e<sup>${m}</sup>.`, `x = e<sup>${m}</sup>일 때 y의 정확한 값은?`, ['ln x의 값', `ln x = ${m}`], ['답', `y = ln ${a} + ${p * m}`])); },
hm49: r => { const [a, b, c] = r.p([[-1, -2, 3], [1, -2, 3], [-1, 2, -3], [1, 2, -3], [1, -1, 2], [1, -2, -3], [-1, 3, 4], [1, -2, 4]]), nz = () => r.p([-4, -3, -2, -1, 1, 2, 3, 4]); let A, B, C; do { A = nz(); B = nz(); C = nz(); } while (A + B + C === 0); const cb = [1, -(a + b + c), a * b + b * c + a * c, -a * b * c], N = [A + B + C, -(A * (b + c) + B * (a + c) + C * (a + b)), A * b * c + B * a * c + C * a * b], qd = [1, -(b + c), b * c], tm = (K, z, f) => `${f ? (K < 0 ? '−' : '') : K < 0 ? ' − ' : ' + '}${F(Math.abs(K), br(z).slice(1, -1))}`; return H('인수정리와 부분분수', `f(x) = ${poly(cb)}`, '', P('m4', 'Use the Factor Theorem to factorise f(x) completely.', '인수정리로 f(x)를 끝까지 인수분해하세요.', ['하나를 넣어 0을 찾음', `f(${n(a)}) = 0`], ['인수라고 말함', `so ${br(a)} is a factor.`], ['긴 나눗셈의 첫 항들', `${poly(cb)} ÷ ${br(a)}: x² ...`], ['몫', `${br(a)}(${poly(qd)})`], ['끝까지', `${br(a)}${br(b)}${br(c)}`]), P('m4', `Hence write ${F(poly(N), 'f(x)')} in partial fractions.`, '앞의 답을 써서 부분분수로 나타내세요.', ['알맞은 꼴', `${F('A', br(a).slice(1, -1))} + ${F('B', br(b).slice(1, -1))} + ${F('C', br(c).slice(1, -1))}`], ['분모를 곱하고 x의 값을 넣음', `Substitute x = ${n(a)}, x = ${n(b)} and x = ${n(c)}.`], ['두 수가 맞음', `A = ${n(A)}, B = ${n(B)}`], ['나머지까지 써서 완성', tm(A, a, 1) + tm(B, b) + tm(C, c)])); },
hm50: r => { let p, q; do { p = r(-3, 4); q = r(-3, 4); } while (!p || !q || p === q || [1, 2].includes(p) || [1, 2].includes(q)); const a = 1 - 2 * (p + q), b = 2 * p * q - (p + q), c = p * q, f = x => 2 * x ** 3 + a * x * x + b * x + c, r1 = f(1), r2 = f(2); return H('나머지정리로 계수 찾기', `f(x) = 2x³ + ax² + bx ${c < 0 ? '−' : '+'} ${Math.abs(c)}. When f(x) is divided by (x − 1) the remainder is ${n(r1)}. When f(x) is divided by (x − 2) the remainder is ${n(r2)}.`, '두 나머지로 a와 b를 찾아요.', P('m4', 'Use the Remainder Theorem to find the values of a and b.', '나머지정리로 a와 b를 구하세요.', ['f(1)의 식', `a + b = ${n(r1 - 2 - c)}`], ['f(2)의 식', `4a + 2b = ${n(r2 - 16 - c)}`], ['한 문자를 없애는 과정', `2a = ${n(r2 - 16 - c - 2 * (r1 - 2 - c))}`], ['a', `a = ${n(a)}`], ['b를 구한 줄도 있음', `b = ${n(r1 - 2 - c)} − (${n(a)}) = ${n(b)}`]), P('m4', `Given that (x ${p > 0 ? '−' : '+'} ${Math.abs(p)}) is a factor, solve f(x) = 0. Show the algebraic division.`, '인수 하나가 주어졌어요. 긴 나눗셈을 보이고 f(x) = 0을 푸세요.', ['나눗셈', `f(x) ÷ ${br(p)} = ${poly([2, 1 - 2 * q, -q])}`], ['인수분해', `${br(p)}(2x + 1)${br(q)} = 0`], ['두 근', `x = ${n(p)}, x = ${n(q)}`], ['나머지 근', `x = −${F(1, 2)}`])); },
hm51: r => { const m = r.p([1, 2, 3, -1, -2]), c = r(-4, 5), u = r(-2, 4), t = r(2, 5), v = m * u + c, x = u + m * t, y = v - t, d = t * Math.sqrt(m * m + 1); return H('점과 직선의 최단 거리', '', '', P('m13', `Find the shortest distance between the point P${pt(x, y)} and the line y = ${poly([m, c])}. Give your answer correct to 3 significant figures. Do not use the formula for the distance between a point and a line.`, '점과 직선의 최단 거리를 공식 없이 구하고, 유효숫자 3자리로 쓰세요.', ['수직인 기울기', `${m === 1 ? '−1' : m === -1 ? '1' : fr(-1, m)}`], ['P를 지나는 수직선', `y ${y < 0 ? '+' : '−'} ${Math.abs(y)} = ${m === 1 ? '−' : m === -1 ? '' : fr(-1, m)}(x ${x < 0 ? '+' : '−'} ${Math.abs(x)})`], ['두 식을 연립', `The lines meet where x = ${n(u)}.`], ['수선의 발', pt(u, v)], ['거리의 식', `√((${n(x)} − (${n(u)}))² + (${n(y)} − (${n(v)}))²) = √${(m * t) ** 2 + t * t}`], ['유효숫자 3자리', s3(d)])); },
hm52: r => { const a = r(-4, 5) || 2, b = r(-4, 5) || -3, R0 = r(2, 6), dx = R0 + r(1, 5), dy = r(1, 5), d2 = dx * dx + dy * dy, t2 = d2 - R0 * R0, c = a * a + b * b - R0 * R0, e = (k, v) => k ? ` ${k < 0 ? '−' : '+'} ${Math.abs(k)}${v}` : ''; return H('원의 방정식과 접선의 길이', `A circle has equation x² + y²${e(-2 * a, 'x')}${e(-2 * b, 'y')}${e(c, '')} = 0.`, '펼친 꼴의 원의 방정식이에요.', P('m13', 'By completing the square, find the centre and the radius of the circle.', '완전제곱식으로 중심과 반지름을 구하세요.', ['완전제곱식', `(x ${a > 0 ? '−' : '+'} ${Math.abs(a)})² + (y ${b > 0 ? '−' : '+'} ${Math.abs(b)})² = ${R0 * R0}`], ['중심', pt(a, b)], ['반지름', `${R0}`]), P('m13', `A tangent is drawn from P${pt(a + dx, b + dy)} to the circle. Find the exact length of the tangent.`, 'P에서 원에 그은 접선의 정확한 길이는?', ['중심까지의 거리', `CP² = ${dx}² + ${dy}² = ${d2}`], ['반지름과 수직', 'The tangent is perpendicular to the radius, so use Pythagoras.'], ['답', `√(${d2} − ${R0 * R0}) = √${t2}`])); },
hm53: r => { const k = r.p([2, 3, -2]), h = r(-3, 3) || 1, v = r(-8, 8), a = -2 * k * h, b = k * h * h + v; return H('꼭짓점으로 식 찾기', '', '', P('m5', `The curve y = ${k}x² + ax + b has a vertex at ${pt(h, v)}. Find the values of a and b.`, '꼭짓점이 주어졌을 때 a와 b는?', ['꼭짓점 꼴', `y = ${n(k)}(x ${h > 0 ? '−' : '+'} ${Math.abs(h)})² ${v < 0 ? '−' : '+'} ${Math.abs(v)}`], ['a', `a = ${n(a)}`], ['b', `b = ${n(b)}`])); },
hm54: r => { let b, c, m, k; const w = r(0, 2); do { b = r(-4, 4); c = r(-6, 6); m = r(-4, 4); k = r(-8, 9); } while (!m || Math.sign((b - m) ** 2 - 4 * (c - k)) !== [1, 0, -1][w]); const B = b - m, C = c - k, d = B * B - 4 * C; return H('풀지 않고 교점의 수 판단하기', '', '', P('m1', `Without drawing the graphs or solving the equations, decide whether the curve y = ${poly([1, b, c])} and the line y = ${poly([m, k])} intersect at two points, touch at one point, or do not intersect.`, '그리거나 풀지 않고, 곡선과 직선이 몇 점에서 만나는지 판단하세요.', ['두 식을 같게 놓음', `${poly([1, b, c])} = ${poly([m, k])}`], ['한쪽으로 모음', `${poly([1, B, C])} = 0`], ['판별식', `b² − 4ac = ${n(B * B)} − 4(${n(C)}) = ${n(d)}`], ['부호를 말함', d > 0 ? 'This is positive, so there are two real roots.' : d === 0 ? 'This is zero, so there is one repeated root.' : 'This is negative, so there are no real roots.'], ['문장으로 결론', d > 0 ? 'The curve and the line intersect at two points.' : d === 0 ? 'The line touches the curve at one point.' : 'The curve and the line do not intersect.'])); },
hm55: r => { const p = -r(1, 4), q = r(2, 7), k = r(3, 8), e = Math.min(q, k); return H('두 부등식을 모두 만족하는 정수', '', '', P('m2', `Find the integers which satisfy both ${poly([1, -(p + q), p * q])} ≤ 0 and ${F(k, 'x')} ≥ 1.`, '두 부등식을 모두 만족하는 정수를 구하세요.', ['인수분해', `(x + ${-p})(x − ${q}) ≤ 0`], ['첫 범위', `${n(p)} ≤ x ≤ ${q}`], ['x²을 곱함', `${k}x ≥ x², because x² is positive (x ≠ 0)`], ['둘째 범위', `x(x − ${k}) ≤ 0, so 0 < x ≤ ${k}`], ['겹치는 범위', `0 < x ≤ ${e}`], ['정수', `x = ${Array.from({ length: e }, (_, i) => i + 1).join(', ')}`])); },
hm56: r => { const B = r.p([2, 3, 4, 5]), k = r.p([2, 3, 4]), m = r(2, 4), p = r(1, 3), w = r(1, 3), S = { 1: '', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷' }, sm = { 1: '⁻¹', 2: '⁻²', 3: '⁻³' }; return H('지수를 양수로 정리하기', '', '', P('m3', `Simplify ${F(`${B * k}a${S[m]}b${sm[w]}`, `${B}a${sm[p]}b<sup>1/2</sup>`)} and write your answer using only positive indices. State any restriction on b needed for the expression to be real.`, '양의 지수만 써서 간단히 하고, 실수가 되려면 b가 어때야 하는지 쓰세요.', ['수', `${B * k} ÷ ${B} = ${k}`], ['a의 지수', `a<sup>${m} − (−${p})</sup> = a${S[m + p]}`], ['b의 지수', `b<sup>−${w} − 1/2</sup>, so the answer is ${F(`${k}a${S[m + p]}`, `b<sup>${2 * w + 1}/2</sup>`)}`], ['조건', 'b > 0'])); },
hm57: r => { const [b, c, a, p, q] = r.p([[5, 3, 1, 2, 1], [7, 3, 1, 5, 2], [2, 2, 4, 5, 3], [3, 3, 3, 2, 1], [3, 2, 1, 5, 3], [3, 2, 4, 11, 6], [5, 3, 5, 5, 2], [2, 3, 5, 0, 0]].slice(0, 7)); return H('분모의 유리화', '', '', P('m3', `Express ${F(`${a} + √${b}`, `${c} − √${b}`)} in the form p + q√${b}, where p and q are integers. Show all your working.`, `p + q√${b}의 꼴로 쓰세요. p와 q는 정수예요.`, ['짝을 곱함', `Multiply the top and bottom by ${c} + √${b}.`], ['분모', `${c * c} − ${b} = ${c * c - b}`], ['분자', `${a * c} + ${a}√${b} + ${c}√${b} + ${b} = ${a * c + b} + ${a + c}√${b}`], ['답', `${p} + ${q === 1 ? '' : q}√${b}`])); },
hm58: r => { const [A, B, C, E, u, v] = r.p([[9, 8, 6, 3, 1, 2], [10, 5, 4, 2, 2, 5], [8, 4, 6, 3, 3, 4], [6, 6, 4, 4, 2, 3], [9, 4, 5, 5, 5, 6]]); return H('지수가 든 방정식', '', '', P('m3', `Find the values of x (x ≠ 0) if ${A}x³ × ${B}x = ${F(`√(${C * C}x⁸)`, 'x²')} ÷ ${F(1, E)}.`, 'x의 값을 모두 구하세요.', ['왼쪽', `${A * B}x⁴`], ['오른쪽', `${F(`${C}x⁴`, 'x²')} × ${E} = ${C * E}x²`], ['x²으로 나눔', `x² = ${F(C * E, A * B)} = ${F(u * u, v * v)}`], ['두 답', `x = ±${F(u, v)}`])); },
hm59: r => { let a, b, m; do { m = r(2, 6); b = r(1, 8); a = m * m - m - b; } while (a < 1); const x1 = b + m, x2 = b + 1 - m, Bq = -(2 * b + 1), Cq = b * b - a; return H('로그 방정식', '', '', P('m3', `Solve ln(x + ${a}) = 2 ln(x − ${b}).`, '로그 방정식을 푸세요.', ['지수를 안으로', `2 ln(x − ${b}) = ln(x − ${b})²`], ['로그를 벗김', `x + ${a} = (x − ${b})²`], ['이차방정식', `${poly([1, Bq, Cq])} = 0`], ['두 근', `x = ${x1} or x = ${n(x2)}`], ['버리는 까닭까지', `x > ${b}, because ln(x − ${b}) must exist. So x = ${x1} only.`])); },
hm60: r => { const [a, q, N, M] = r.p([[8, 4, 2, 3], [4, 8, 3, 2], [9, 27, 3, 2], [27, 9, 2, 3], [4, 2, 1, 2], [9, 3, 1, 2]]); return H('치환해서 푸는 지수 방정식', '', '', P('m3', `Solve ${a}<sup>2x</sup> − ${q + 1}(${a}<sup>x</sup>) + ${q} = 0.`, '지수 방정식을 푸세요.', ['치환', `Let t = ${a}<sup>x</sup>. Then t² − ${q + 1}t + ${q} = 0.`], ['인수분해', `(t − 1)(t − ${q}) = 0`], ['t의 값', `${a}<sup>x</sup> = 1 or ${a}<sup>x</sup> = ${q}`], ['한 답', 'x = 0'], ['다른 답', `x = ${F(N, M)}`])); },
hm61: r => { const [r1, r2, e, k] = r.p([[5, -4, 4, 4], [6, -4, 4, 3], [7, -3, 4, 2], [4, -3, 3, 4], [6, -2, 3, 3]]), s = r1 + r2, u = -r1 * r2 - 2 ** e, S = { 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶' }; return H('진수 조건을 확인하는 로그 방정식', '', '', P('m3', `Solve log<sub>2</sub>(x${S[k + 2]} − ${s === 1 ? '' : s}x${S[k + 1]} − ${u}x${S[k]}) − ${k} log<sub>2</sub> x = ${e}.`, '로그 방정식을 푸세요.', ['조건', 'x > 0, because log₂ x must exist.'], ['하나의 로그로', `log<sub>2</sub> ${F(`x${S[k + 2]} − ${s === 1 ? '' : s}x${S[k + 1]} − ${u}x${S[k]}`, 'x' + S[k])} = ${e}`], ['지수로 바꿈', `x² − ${s === 1 ? '' : s}x − ${u} = ${2 ** e}`], ['인수분해', `(x − ${r1})(x + ${-r2}) = 0`], ['하나를 버림', `x = ${n(r2)} is rejected because x > 0. So x = ${r1}.`])); },
hm62: r => { const d = r.p([50, 70, 80, 100, 110, 130, 140, 160]), R0 = r.p([3.5, 4.2, 5.5, 6.5, 7.5]), t = d * D, g = gcd(d, 180), ar = R0 * R0 * t / 2; return H('부채꼴의 호와 넓이', `A sector of a circle has radius ${R0} cm and central angle ${d}°.`, '반지름과 중심각이 주어진 부채꼴이에요.', P('m9', 'Convert the angle to radians, giving your answer in exact form.', '각을 라디안의 정확한 값으로 쓰세요.', ['방법', `${d} × ${F('π', 180)}`], ['정확한 값', F(`${d / g === 1 ? '' : d / g}π`, 180 / g)]), P('m9', 'Find the arc length. Give your answer to 2 decimal places.', '호의 길이를 소수 둘째 자리까지 구하세요.', ['rθ에 넣음', `${R0} × ${F(`${d / g}π`, 180 / g)}`], ['답', `${(R0 * t).toFixed(2)} cm`]), P('m9', 'Find the area of the sector. Give your answer to 4 significant figures.', '넓이를 유효숫자 4자리로 구하세요.', ['½r²θ에 넣음', `${F(1, 2)} × ${R0}² × ${F(`${d / g}π`, 180 / g)}`], ['답', `${ar.toPrecision(4)} cm²`])); },
hm63: r => { const R0 = r(4, 10), t = r.p([.8, 1.2, 1.4, 1.6]), per = R0 * (2 + t), O = [0, 0], a = Math.PI / 2 - t / 2, b = Math.PI / 2 + t / 2, p = x => [R0 * Math.cos(x), R0 * Math.sin(x)], f = geoFig('부채꼴 OAB와 현 AB', [['k', O, R0, a, b, 'seg'], ['l', O, p(a)], ['l', O, p(b)], ['a', O, p(a), p(b), 'θ', 22], ['t', O, 'O', 0, 13, 'gv'], ['v', p(a), 'A', O], ['v', p(b), 'B', O], ['s', O, p(b), R0 + ' cm', p(a)]]); return H('둘레로 중심각 찾기', `Figure 1 (not drawn to scale) shows a sector OAB with radius ${R0} cm and angle θ radians. The perimeter of the sector is ${n(per)} cm.${fg(f)}`, '부채꼴의 둘레가 주어졌어요.', P('m9', `Show that θ = ${t}.`, `θ = ${t}임을 보이세요.`, ['둘레의 식', `${R0} + ${R0} + ${R0}θ = ${n(per)}`], ['풀어서 닿음', `${R0}θ = ${n(R0 * t)}, so θ = ${t}`]), P('m9', 'Find the area of the shaded segment. Give your answer to 3 significant figures.', '칠한 활꼴의 넓이를 유효숫자 3자리로 구하세요.', ['부채꼴', `${F(1, 2)} × ${R0}² × ${t} = ${n(R0 * R0 * t / 2)}`], ['삼각형', `${F(1, 2)} × ${R0}² × sin ${t} = ${n(R0 * R0 * Math.sin(t) / 2, 3)}`], ['빼서 유효숫자 3자리', `${s3(R0 * R0 * (t - Math.sin(t)) / 2)} cm²`])); },
hm64: r => { const a = r.p([1, 2, 3, -1, -2]), b = r(-6, 6) || 1; return H('정의로 미분하기', '', '', P('m10', `Find the derivative of y = ${poly([a, b, 0])} by differentiating from first principles.`, '미분의 정의로 도함수를 구하세요.', ['정의에 넣음', `${F('dy', 'dx')} = lim<sub>h→0</sub> ${F(`[${a === 1 ? '' : a === -1 ? '−' : n(a)}(x + h)² ${b < 0 ? '−' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}(x + h)] − [${poly([a, b, 0])}]`, 'h')}`], ['펼쳐서 정리', `${F(`${n(2 * a)}xh ${a < 0 ? '−' : '+'} ${Math.abs(a) === 1 ? '' : Math.abs(a)}h² ${b < 0 ? '−' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}h`, 'h')}`], ['h로 나눔', `${poly([2 * a, 0])} ${a < 0 ? '−' : '+'} ${Math.abs(a) === 1 ? '' : Math.abs(a)}h ${b < 0 ? '−' : '+'} ${Math.abs(b)}`], ['h → 0', `As h → 0, ${F('dy', 'dx')} = ${poly([2 * a, b])}`])); },
hm65: r => { const c = r(1, 5), b = r(-5, 5) || 2, p = r(-2, 3), y = p * p + b * p + c, m = 2 * p + b; return H('정의로 미분하고 기울기 구하기', `f(x) = ${poly([1, b, c])}`, '', P('m10', 'Use first principles to find f′(x).', '미분의 정의로 f′(x)를 구하세요.', ['차이의 식', `f(x + h) − f(x) = 2xh + h² ${b < 0 ? '−' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}h`], ['h로 나눔', `2x + h ${b < 0 ? '−' : '+'} ${Math.abs(b)}`], ['극한을 말함', `As h → 0, f′(x) = ${poly([2, b])}`]), P('m10', `Hence find the equation of the tangent to y = f(x) at the point where x = ${n(p)}.`, `x = ${n(p)}인 점에서의 접선은?`, ['점과 기울기', `${pt(p, y)}, gradient ${n(m)}`], ['식', `y = ${poly([m, y - m * p])}`])); },
hm66: r => { const b = r.p([2, 4, 6, -2, -4, -6]), k = r(2, 5), y1 = [1, b - 2 * k, k * k - b * k]; return H('이차함수 그래프의 이동', `The graph of y = ${poly([1, b, 0])} is transformed. In each case find the equation of the new curve in the form y = ax² + bx + c, and its x-intercepts.`, '그래프를 옮긴 뒤의 식과 x절편을 구해요.', P('m5', `The graph is translated ${k} units right.`, `오른쪽으로 ${k}만큼 옮겨요.`, ['x를 바꿈', `y = (x − ${k})² ${b < 0 ? '−' : '+'} ${Math.abs(b)}(x − ${k})`], ['정리', `y = ${poly(y1)}`], ['절편 하나', `x = ${k}`], ['다른 절편', `x = ${n(k - b)}`]), P('m5', 'The graph is reflected in the x-axis.', 'x축에 대해 대칭이동해요.', ['부호를 바꿈', 'y = −f(x)'], ['식', `y = ${poly([-1, -b, 0])}`], ['절편은 그대로', `x = 0 and x = ${n(-b)}`]), P('m5', 'The graph is stretched parallel to the x-axis by a factor 2.', 'x축 방향으로 2배 늘려요.', ['x를 ½x로 바꿈', `y = (${F(1, 2)}x)² ${b < 0 ? '−' : '+'} ${Math.abs(b)}(${F(1, 2)}x)`], ['식', `y = ${F(1, 4)}x² ${b < 0 ? '−' : '+'} ${Math.abs(b / 2) === 1 ? '' : Math.abs(b / 2)}x`], ['절편은 두 배', `x = 0 and x = ${n(-2 * b)}`])); },
hm67: r => { const h = r(1, 4), a = -r(1, 2), e = 2 * h + r(1, 3), k = -h * h, f = x => x * x - 2 * h * x, M = Math.max(f(a), f(e)), p = r(1, 5), q = r(1, 5); return H('완전제곱식, 치역, 평행이동', `f(x) = ${poly([1, -2 * h, 0])}`, '', P('m5', 'Write f(x) in completed square form, and hence find the minimum value of f(x) and the value of x at which it occurs.', '완전제곱식으로 쓰고, 최솟값과 그때의 x를 구하세요.', ['완전제곱식을 보여야 함', `f(x) = (x − ${h})² − ${h * h}`], ['최솟값', `${n(k)}`], ['x의 값', `x = ${h}`]), P('m5', `State the range of f for ${n(a)} ≤ x ≤ ${e}. Show your working.`, '주어진 구간에서 치역은?', ['양 끝의 값', `f(${n(a)}) = ${n(f(a))}, f(${e}) = ${n(f(e))}`], ['치역', `${n(k)} ≤ f(x) ≤ ${n(M)}`]), P('m5', `g(x) = f(x − ${p}) − ${q}. Describe the transformation that maps the graph of y = f(x) onto the graph of y = g(x).`, '그래프의 이동을 말로 설명하세요.', ['가로', `Translation ${p} unit${p > 1 ? 's' : ''} right`], ['세로', `and ${q} unit${q > 1 ? 's' : ''} down`]), P('m5', 'Using the transformation, find the coordinates of the minimum point of y = g(x).', '이동을 써서 g의 최소점을 구하세요.', ['답', `(${h} + ${p}, ${n(k)} − ${q}) = ${pt(h + p, k - q)}`])); },
hm68: r => { const a = r(1, 4), b = r(-5, 5) || 1, B = b < 0 ? '−' : '+', C = Math.abs(b), Bi = b < 0 ? '+' : '−'; return H('역함수와 제한된 정의역', `f(x) = (x − ${a})² ${B} ${C}, x ∈ ℝ`, '', P('m5', 'Explain why f⁻¹(x) does not exist, and give a restricted domain for which f(x) has an inverse.', '역함수가 없는 까닭을 쓰고, 역함수가 있도록 정의역을 좁히세요.', ['일대일이 아님', 'f is not one-to-one.'], ['예', `For example, f(${a + 1}) = f(${a - 1}) = ${n(1 + b)}.`], ['정의역', `x ≥ ${a}`]), P('m5', 'For this domain, find f⁻¹(x) and state its domain and range.', '이 정의역에서 역함수와 그 정의역, 치역을 구하세요.', ['x와 y를 바꾸거나 x에 대해 풂', `x ${Bi} ${C} = (y − ${a})²`], ['양의 제곱근을 고름', `y − ${a} = √(x ${Bi} ${C}), because y ≥ ${a}`], ['역함수', `f⁻¹(x) = ${a} + √(x ${Bi} ${C})`], ['정의역', `Domain: x ≥ ${n(b)}`], ['치역', `Range: f⁻¹(x) ≥ ${a}`]), P('m5', 'Show algebraically that f(f⁻¹(x)) = x.', 'f(f⁻¹(x)) = x임을 식으로 보이세요.', ['왼쪽에서 출발', `f(${a} + √(x ${Bi} ${C})) = (√(x ${Bi} ${C}))² ${B} ${C}`], ['x에 닿음', `= x ${Bi} ${C} ${B} ${C} = x`])); },
hm69: r => { const [w, pl] = r.p([['rabbits', 'an island'], ['fish', 'a lake'], ['deer', 'a forest']]), A = r.p([240, 360, 500, 620]), k = r.p([.04, .05, .07, .08]), t = r(4, 6), N1 = Math.round(A * Math.exp(k * t)), T = t + r(5, 8), kk = Math.log(N1 / A) / t; return H('수가 늘어나는 모델', `At the start of a year, ${A} ${w} were brought to ${pl}. The number of ${w}, N, after t years is given by N = ${A}e<sup>kt</sup>, where k is a constant. After ${t} years there were ${N1} ${w}.`, '수가 지수함수로 늘어나는 모델이에요.', P('m3', `Show that k ≈ ${k}. You must show each stage of your working.`, `k ≈ ${k}임을 단계마다 보이세요. ${k}을 넣어 확인하는 것은 점수가 없어요.`, ['자료를 넣음', `${N1} = ${A}e<sup>${t}k</sup>`], ['나눔', `e<sup>${t}k</sup> = ${F(N1, A)}`], ['양쪽에 ln', `${t}k = ln ${F(N1, A)} = ${n(Math.log(N1 / A), 4)}`], ['k', `k = ${n(kk, 4)} ≈ ${k}`]), P('m3', `Estimate the number of ${w} after ${T} years.`, `${T}년 뒤의 수를 어림하세요.`, ['식에 넣음', `N = ${A}e<sup>${k} × ${T}</sup>`], ['답', `${Math.round(A * Math.exp(k * T))}`]), P('m8', 'Is this formula suitable in the long run? Give a reason for your answer.', '이 식은 먼 미래에도 알맞을까요? 까닭을 쓰세요.', ['판단', 'No, it is not suitable.'], ['까닭', 'The formula grows without limit, but food and space are limited.'])); },
hm70: r => { const [w, u] = r.p([['trees with a disease', 'months'], ['members of a new club', 'weeks'], ['birds on a farm', 'years']]), L = r.p([400, 600, 800]), s = r.p([40, 50, 80]), k = r.p([.12, .15, .2]), t = r(3, 6), N1 = Math.round(L - (L - s) * Math.exp(-k * t)), kk = -Math.log((L - N1) / (L - s)) / t; return H('한계에 가까워지는 모델', `The number of ${w}, N, after t ${u} is given by N = ${L} − ${L - s}e<sup>−kt</sup>, where k is a constant. After ${t} ${u}, N = ${N1}.`, '어떤 수에 가까워지는 모델이에요.', P('m3', 'Write down the value of N at the start.', '처음의 N은?', ['t = 0', `${L} − ${L - s} = ${s}`]), P('m3', `Show that the value of k is approximately ${k}.`, `k가 약 ${k}임을 보이세요.`, ['자료를 넣음', `${N1} = ${L} − ${L - s}e<sup>−${t}k</sup>`], ['e를 혼자 남김', `e<sup>−${t}k</sup> = ${F(L - N1, L - s)}`], ['양쪽에 ln', `−${t}k = ${n(Math.log((L - N1) / (L - s)), 4)}`], ['k', `k = ${n(kk, 4)} ≈ ${k}`]), P('m3', 'According to the formula, N cannot exceed a certain number. State this number and explain why.', '이 식에서 N이 넘을 수 없는 수와 까닭은?', ['수', `${L}`], ['까닭', `e<sup>−kt</sup> is always positive and approaches 0 as t increases, so N approaches ${L}.`])); },
hm71: r => { const [eq, sq, val, S] = r.p([['4 cos²θ = 3', 'cos θ = ±' + F('√3', 2), 'cos', [30, 150, 210, 330]], ['4 sin²θ = 3', 'sin θ = ±' + F('√3', 2), 'sin', [60, 120, 240, 300]], ['4 sin²θ = 1', 'sin θ = ±' + F(1, 2), 'sin', [30, 150, 210, 330]], ['4 cos²θ = 1', 'cos θ = ±' + F(1, 2), 'cos', [60, 120, 240, 300]], ['2 cos²θ = 1', 'cos θ = ±' + F(1, '√2'), 'cos', [45, 135, 225, 315]], ['3 tan²θ = 1', 'tan θ = ±' + F(1, '√3'), 'tan', [30, 150, 210, 330]]]), A = r(32, 48), C = r(65, 85), B = 180 - A - C, c = r(24, 48), b = c * Math.sin(B * D) / Math.sin(C * D), h = c * Math.sin(A * D), a0 = [0, 0], b0 = [c, 0], c0 = [b * Math.cos(A * D), b * Math.sin(A * D)], g = [(c + c0[0]) / 3, c0[1] / 3], f = geoFig(`삼각형 ABC. 각 A ${A}도, 각 C ${C}도, AB ${c} cm`, [['p', [a0, b0, c0]], ['v', a0, 'A', g], ['v', b0, 'B', g], ['v', c0, 'C', g], ['a', a0, b0, c0, A + '°', 26], ['a', c0, a0, b0, C + '°', 18], ['s', a0, b0, c + ' cm', g]]); return H('삼각방정식과 최단 거리', '', '', P('m9', `Solve ${eq} (0° ≤ θ ≤ 360°).`, '구간 안의 해를 모두 구하세요.', ['±까지 씀', sq], ['기본각', `The basic angle is ${S[0]}°.`], ['두 해', `θ = ${S[0]}°, ${S[1]}°`], ['셋째 해', `θ = ${S[2]}°`], ['넷째 해', `θ = ${S[3]}°`]), P('m9', `Figure 1 (which is not drawn to scale) shows triangle ABC with AB = ${c} cm, angle A = ${A}° and angle C = ${C}°.${fg(f)}Find the length of AC. Give your answer to 3 significant figures.`, 'AC의 길이를 유효숫자 3자리로 구하세요.', ['각 B', `B = 180 − ${A} − ${C} = ${B}°`], ['사인법칙에 넣음', `${F('AC', `sin ${B}°`)} = ${F(c, `sin ${C}°`)}`], ['답', `AC = ${s3(b)} cm`]), P('m9', 'Find the shortest distance from B to the line AC, to 3 significant figures.', 'B에서 AC까지의 최단 거리는?', ['수직인 높이', 'The shortest distance is perpendicular to AC.'], ['답', `${c} × sin ${A}° = ${s3(h)} cm`])); },
hm72: r => { const p = 2 * r(5, 7), q = r(11, 15), a2 = p * p + q * q - p * q, [u, v] = r.p([[1, 2], [2, 5], [3, 5]]), z = r(11, 17), sf = u / v * p * Math.sqrt(3) / 2 / z, ph = Math.asin(sf) / D, sq = m => { let o = 1; for (let i = 2; i * i <= m; i++) while (m % (i * i) === 0) { m /= i * i; o *= i; } return (o === 1 ? '' : o) + (m === 1 ? '' : '√' + m); }, W = [0, 0], dir = (t, l) => [l * Math.cos(t * D), l * Math.sin(t * D)], X = dir(-128, p), Yy = dir(-68, q), Z = dir(-68 + ph, z), g = [(X[0] + Yy[0] + Z[0]) / 4, (X[1] + Yy[1] + Z[1]) / 4], f = geoFig(`사각형 PQRS. PQ ${p} cm, PR ${q} cm, PS ${z} cm, 각 QPR 60도`, [['p', [W, X, Yy, Z]], ['l', W, Yy], ['v', W, 'P', g], ['v', X, 'Q', g], ['v', Yy, 'R', g], ['v', Z, 'S', g], ['s', W, X, p + ' cm', g], ['s', W, Z, z + ' cm', g], ['t', [Yy[0] * .62, Yy[1] * .62], q + ' cm', 24, 0], ['a', W, X, Yy, '60°', 18], ['a', W, Yy, Z, 'φ', 46]], { h: 260 }); return H('두 삼각형으로 된 사각형', `Figure 1 (not drawn to scale) shows a quadrilateral PQRS made of two triangles PQR and PRS. PQ = ${p} cm, PR = ${q} cm and PS = ${z} cm. Angle QPR = 60° and angle RPS = φ, which is acute.${fg(f)}`, '삼각형 두 개로 된 사각형이에요. φ는 예각이에요.', P('m9', 'Find the length of QR, giving your answer in surd form.', 'QR를 √가 있는 꼴로 구하세요.', ['코사인법칙에 넣은 줄', `QR² = ${p}² + ${q}² − 2 × ${p} × ${q} × cos 60°`], ['값', `QR² = ${a2}`], ['surd form', `QR = ${sq(a2)} cm`]), P('m9', `The area of triangle PRS is ${F(u, v)} of the area of triangle PQR. Find the value of φ, to 1 decimal place.`, '넓이의 비로 φ를 구하세요.', ['삼각형 PQR의 넓이', `${F(1, 2)} × ${p} × ${q} × sin 60° = ${n(p * q * Math.sqrt(3) / 4)}`], ['PRS의 넓이의 식', `${F(1, 2)} × ${q} × ${z} × sin φ = ${n(u / v * p * q * Math.sqrt(3) / 4)}`], ['답', `sin φ = ${n(sf, 4)}, so φ = ${n(ph, 1)}°`]), P('m9', 'Find the shortest distance from P to QR, to 3 significant figures.', 'P에서 QR까지의 최단 거리는?', ['넓이를 다시 씀', `${F(1, 2)} × ${sq(a2)} × d = ${n(p * q * Math.sqrt(3) / 4)}`], ['답', `d = ${s3(p * q * Math.sqrt(3) / 2 / Math.sqrt(a2))} cm`])); },
hm73: r => { const k = r.p([3, 6, 9]), V = 4 * k ** 3 / 3; return H('뚜껑 없는 직육면체 통', `Figure 1 (not drawn to scale) shows an open tank in the shape of a cuboid. The base measures 2x cm by x cm and the height is h cm. The volume of the tank is ${V} cm³.${fg(box(3.4, 2.6, 2, ['2x cm', 'x cm', 'h cm']))}`, '뚜껑이 없는 통이에요. 부피는 정해져 있어요.', P('m11', `Show that the external surface area, S cm², is given by S = 2x² + ${F(3 * V, 'x')}.`, '겉넓이의 식을 보이세요.', ['h를 x로', `2x²h = ${V}, so h = ${F(V / 2, 'x²')}`], ['다섯 면', 'S = 2x² + 2(xh) + 2(2xh) = 2x² + 6xh'], ['넣어서 완성', `6x × ${F(V / 2, 'x²')} = ${F(3 * V, 'x')}`]), P('m11', 'Find the value of x for which S is a minimum.', 'S가 가장 작은 x는?', ['미분', `${F('dS', 'dx')} = 4x − ${F(3 * V, 'x²')}`], ['0으로 놓음', `4x³ = ${3 * V}`], ['답', `x = ${k}`]), P('m11', 'Confirm that your value of x gives a minimum.', '최소임을 확인하세요.', ['이계도함수', `${F('d²S', 'dx²')} = 4 + ${F(6 * V, 'x³')}`], ['부호와 결론', 'This is positive, so S is a minimum.']), P('m11', 'Find the minimum surface area.', '가장 작은 겉넓이는?', ['답', `S = 2 × ${k * k} + ${3 * V / k} = ${6 * k * k} cm²`])); },
hm74: r => { const k = r.p([3, 6]), V = 5 * k ** 3 / 3; return H('원기둥과 반구로 된 입체', `Figure 1 (not drawn to scale) shows a solid made of a cylinder, with radius r cm and height h cm, and a hemisphere of radius r cm on top. The volume of the solid is ${V}π cm³.${fg(dome(1.3, 1.9, 'r cm', 'h cm'))}`, '원기둥 위에 반구를 얹은 입체예요.', P('m11', `Show that h = ${F(V, 'r²')} − ${F('2r', 3)}.`, 'h의 식을 보이세요.', ['부피의 식', `πr²h + ${F(2, 3)}πr³ = ${V}π`], ['풀기', `h = ${F(V, 'r²')} − ${F('2r', 3)}`]), P('m11', `Hence show that the total surface area is S = ${F(5, 3)}πr² + ${F(2 * V + 'π', 'r')}.`, '겉넓이의 식을 보이세요.', ['세 부분', 'S = πr² + 2πrh + 2πr²'], ['넣어서 완성', `3πr² + ${F(2 * V + 'π', 'r')} − ${F(4, 3)}πr²`]), P('m11', 'Find the value of r for which S is a minimum, and confirm that it is a minimum.', 'S가 가장 작은 r을 구하고 최소임을 확인하세요.', ['미분', `${F('dS', 'dr')} = ${F(10, 3)}πr − ${F(2 * V + 'π', 'r²')}`], ['0으로 놓음', `r³ = ${k ** 3}`], ['답', `r = ${k}`], ['이계도함수의 부호', `${F('d²S', 'dr²')} = ${F(10, 3)}π + ${F(4 * V + 'π', 'r³')} > 0`]), P('m11', 'Find the minimum surface area, giving your answer in terms of π.', '가장 작은 겉넓이를 π로 쓰세요.', ['답', `${5 * k * k}π cm²`])); },
hm75: r => { const k = r(2, 5), V = 12 * k ** 3; return H('삼각기둥 모양의 나무토막', `Figure 1 (not drawn to scale) shows a solid wooden prism. Its cross-section is a right-angled triangle with sides 3x cm, 4x cm and 5x cm, and its length is y cm. The volume of the prism is ${V} cm³.${fg(prism(1, 7, ['4x cm', '3x cm', 'y cm']))}`, '단면이 직각삼각형인 각기둥이에요.', P('m11', `Show that the total surface area is S = 12x² + ${F(2 * V, 'x')}.`, '겉넓이의 식을 보이세요.', ['부피의 식', `6x²y = ${V}, so y = ${F(V / 6, 'x²')}`], ['다섯 면', 'S = 2(6x²) + 3xy + 4xy + 5xy = 12x² + 12xy'], ['넣어서 완성', `12x × ${F(V / 6, 'x²')} = ${F(2 * V, 'x')}`]), P('m11', 'Use calculus to find the value of x for which S is a minimum.', '미분으로 S가 가장 작은 x를 구하세요.', ['미분', `${F('dS', 'dx')} = 24x − ${F(2 * V, 'x²')}`], ['0으로 놓음', `24x³ = ${2 * V}`], ['답', `x = ${k}`]), P('m11', 'Confirm that this value gives a minimum, and find the minimum surface area.', '최소임을 확인하고 겉넓이를 구하세요.', ['이계도함수', `24 + ${F(4 * V, 'x³')} is positive.`], ['결론', 'So S is a minimum.'], ['겉넓이', `${36 * k * k} cm²`])); },
hm76: r => { const a = 2 * r(3, 6), l = a + r(1, 5), o = a / Math.SQRT2, h = Math.sqrt(l * l - a * a / 2); return H('정사각뿔의 높이와 각', `Figure 1 (not drawn to scale) shows a pyramid VABCD. The base ABCD is a square with side ${a} cm, and VA = VB = VC = VD = ${l} cm. O is the centre of the base.${fg(pyr(3, 3 * Math.min(1.25, h / a), a + ' cm', l + ' cm'))}`, '밑면이 정사각형인 각뿔이에요.', P('m9', 'Find the length of AC, giving your answer in surd form.', 'AC를 √가 있는 꼴로 구하세요.', ['피타고라스', `AC² = ${a}² + ${a}²`], ['답', `AC = ${a}√2 cm`]), P('m9', 'Find the height VO, to 3 significant figures.', '높이 VO는?', ['직각삼각형 VOA', `VO² = ${l}² − (${a / 2}√2)² = ${l * l - a * a / 2}`], ['답', `VO = ${s3(h)} cm`]), P('m9', 'Find the angle between VA and the base, to 1 decimal place.', 'VA와 밑면이 이루는 각은?', ['알맞은 각', `The angle is VAO, and cos VAO = ${F(`${a / 2}√2`, l)}`], ['답', `${n(Math.acos(o / l) / D, 1)}°`]), P('m9', 'Find the volume of the pyramid, to 3 significant figures.', '부피는?', ['답', `${F(1, 3)} × ${a * a} × ${s3(h)} = ${s3(a * a * h / 3)} cm³`])); },
hm77: r => { const a = r(6, 10), b = r(4, 8), c = r(4, 9), e2 = a * a + b * b, q0 = Math.sqrt(e2 + c * c), rt = q0 % 1 ? `√${e2 + c * c}` : String(q0); return H('직육면체 속의 각', `Figure 1 (not drawn to scale) shows a cuboid with length ${a} cm, width ${b} cm and height ${c} cm. A is a bottom corner and G is the opposite top corner.${fg(box(a, b, c, [a + ' cm', b + ' cm', c + ' cm'], [v => ['l', v(0, 0, 0), v(1, 1, 1), 1], v => ['l', v(0, 0, 0), v(1, 1, 0), 1], (v, g) => ['v', v(0, 0, 0), 'A', g], (v, g) => ['v', v(1, 1, 1), 'G', g]]))}`, '직육면체의 마주 보는 두 꼭짓점 A와 G예요.', P('m9', 'Find the exact length of AG.', 'AG의 정확한 길이는?', ['밑면의 대각선', `${a}² + ${b}² = ${e2}`], ['높이를 더함', `AG² = ${e2} + ${c}² = ${e2 + c * c}`], ['답', `AG = ${rt} cm`]), P('m9', 'Find the angle between AG and the base, to 1 decimal place.', 'AG와 밑면이 이루는 각은?', ['알맞은 비', `tan θ = ${F(c, '√' + e2)}`], ['답', `${n(Math.atan(c / Math.sqrt(e2)) / D, 1)}°`]), P('m9', `A stick ${Math.ceil(Math.sqrt(e2 + c * c) * 2) / 2 + .5} cm long is put into a box of this size. Does it fit? Give a reason.`, '이 크기의 상자에 막대가 들어갈까요?', ['견주어 결론', `No. The longest length inside the box is AG = ${s3(q0)} cm.`])); },
hm78: r => { const a = r(4, 7), b = r(3, 5), N = a + b, x = r.p(['red', 'green']), y = 'blue', T = N * (N - 1), s = a * (a - 1) + b * (b - 1); return H('다시 넣지 않고 뽑기', `A bag contains ${a} ${x} counters and ${b} ${y} counters. Two counters are taken at random, one after the other, without replacement.`, '주머니에서 두 개를 차례로 꺼내고 다시 넣지 않아요.', P('m7', 'Draw a tree diagram and show all the probabilities.', '나무그림을 그리고 확률을 모두 쓰세요.', ['첫 가지', `${F(a, N)} and ${F(b, N)}`], ['둘째 가지의 분모가 줄어듦', `${F(a - 1, N - 1)}, ${F(b, N - 1)}, ${F(a, N - 1)}, ${F(b - 1, N - 1)}`]), P('m7', 'Find the probability that the counters have the same colour.', '색이 같을 확률은?', ['두 경우', `${F(a, N)} × ${F(a - 1, N - 1)} + ${F(b, N)} × ${F(b - 1, N - 1)}`], ['답', `${fr(s, T)}`]), P('m7', `Find the probability that at least one counter is ${y}.`, `적어도 하나가 ${y}일 확률은?`, ['여사건', `1 − ${F(a, N)} × ${F(a - 1, N - 1)}`], ['답', `${fr(T - a * (a - 1), T)}`])); },
hm79: r => { const N = r.p([8, 10, 12]), m = r.p([12, 15, 20]), s = r.p([2, 3, 4]), S = N * m, S2 = N * (s * s + m * m), v = m + r.p([6, 9]), S3 = S + v, m2 = S3 / (N + 1); return H('합으로 평균과 표준편차 구하기', `${N} values of x are recorded, and the results are summarised by Σx = ${S} and Σx² = ${S2}.`, `자료 ${N}개의 합과 제곱의 합이에요.`, P('m6', 'Find the mean and the standard deviation. You must show your working.', '평균과 표준편차를 구하세요.', ['평균', `${S} ÷ ${N} = ${m}`], ['분산의 식', `${F(S2, N)} − ${m}² = ${s * s}`], ['표준편차', `${s}`]), P('m6', `Another value, ${v}, is added. Find the new mean, and state with a reason whether the standard deviation increases or decreases.`, `${v}를 더하면 새 평균은? 표준편차는 어떻게 될까요?`, ['새 합', `${S} + ${v} = ${S3}`], ['새 평균', `${S3} ÷ ${N + 1} = ${n(m2)}`], ['표준편차', `It increases, because ${v} is more than one standard deviation from the mean.`])); }
});
for (const id in HV) if (!N0.includes(id)) HQ[id] = hqAt(id, 1);
/* ---------- 4. 1학기 모의고사의 자리 ----------
   한 자리에서 문제 하나. 앞은 짧고 뒤로 갈수록 길다. 평면도형 그림 하나, 입체도형 하나, 곡선 그림 하나가 언제나 나온다 */
var NS1 = [['hm44', 'hm46'], ['hm47', 'hm48'], ['hm53', 'hm54', 'hm55'], ['hm56', 'hm57', 'hm58'], ['hm64', 'hm65'], ['hm59', 'hm60', 'hm61'], ['hm62', 'hm63'], ['hm51', 'hm52', 'hm45'], ['hm49', 'hm50'], ['hm69', 'hm70', 'hm32'], ['hm66', 'hm67', 'hm68'], ['hm71', 'hm72', 'hm25', 'hm28'], ['hm73', 'hm74', 'hm75', 'hm27', 'hm31', 'hm76', 'hm77'], ['hm29', 'hm30'], ['hm78', 'hm79', 'hm42', 'hm15']], NS1H = [[0, 2, 4, 6, 8, 10, 12, 14], [1, 3, 5, 7, 9, 11, 13, 14]];
/* ---------- 5. 용어 시험 ---------- */
var TQW = `이등변삼각형 | isosceles triangle; isosceles
정삼각형 | equilateral triangle
직각삼각형 | right-angled triangle; right triangle; right angled triangle
정사각형 | square
직사각형 | rectangle
평행사변형 | parallelogram
사각형 | quadrilateral
꼭짓점 | vertex
빗변 | hypotenuse
예각 | acute angle; acute
둔각 | obtuse angle; obtuse
평행인 | parallel
수직인 | perpendicular
중점 | midpoint; mid-point; mid point
기울기 | gradient; slope
반지름 | radius
지름 | diameter
접선 | tangent
부채꼴 | sector
호 | arc
근의 공식 | quadratic formula
판별식 | discriminant
이차방정식 | quadratic equation
이차부등식 | quadratic inequality
연립방정식 | simultaneous equations
정수 | integer; integers
음의 정수 | negative integer; negative integers
자연수 | natural number; natural numbers
나누는 수 | divisor
몫 | quotient
나머지 | remainder
인수 | factor
부분분수 | partial fractions; partial fraction
정의역 | domain
치역 | range
역함수 | inverse function
합성함수 | composite function
최솟값 | minimum value; minimum
도함수 | derivative
적분 | integration; integral
직육면체 | cuboid
원기둥 | cylinder
원뿔 | cone
각기둥 | prism
각뿔 | pyramid
반구 | hemisphere
겉넓이 | surface area
부피 | volume
중앙값 | median
표준편차 | standard deviation
확률 | probability
유효숫자 | significant figures; significant figure`.split('\n').map(l => { const [k, e] = l.split(' | '); return [k, e.split('; ')]; });
var TQD = `discriminant | The value b² − 4ac of a quadratic equation, which shows how many real roots it has. | b² − 4ac라는 식 + 실근의 개수를 알려 준다
non-negative integers | Whole numbers that are zero or greater: 0, 1, 2, 3, … | 0을 포함한 0 이상의 정수
isosceles triangle | A triangle with two equal sides (and two equal angles). | 두 변의 길이가 같은 삼각형
parallelogram | A quadrilateral with two pairs of parallel sides. | 마주 보는 두 쌍의 변이 평행한 사각형
Remainder Theorem | When a polynomial f(x) is divided by (x − a), the remainder is f(a). | (x − a)로 나눈 나머지는 f(a)
Factor Theorem | If f(a) = 0, then (x − a) is a factor of f(x). | f(a) = 0이면 (x − a)는 인수
hypotenuse | The longest side of a right-angled triangle, opposite the right angle. | 직각의 맞은편에 있는 가장 긴 변
inverse function | A function that reverses another function, so that f⁻¹(f(x)) = x. | 원래 함수를 거꾸로 돌리는 함수
partial fractions | Simpler fractions whose sum is equal to a more complicated algebraic fraction. | 더하면 원래 분수식이 되는 더 간단한 분수들
domain | The set of all values that can be put into a function. | 함수에 넣을 수 있는 값 전체
range | The set of all values that a function can give. | 함수가 낼 수 있는 값 전체
one-to-one function | A function in which each output comes from exactly one input. | 나오는 값마다 넣은 값이 하나뿐인 함수
gradient | A measure of how steep a line is: the change in y divided by the change in x. | y의 변화량 ÷ x의 변화량
perpendicular lines | Lines that meet at a right angle; the product of their gradients is −1. | 직각으로 만나는 직선, 기울기의 곱이 −1
radian | The angle at the centre of a circle made by an arc equal in length to the radius. | 호의 길이가 반지름과 같을 때의 중심각
derivative | The rate of change of a function, equal to the gradient of the tangent at each point. | 함수의 순간 변화율, 접선의 기울기
surd | A root that cannot be written as a rational number, such as √2. | √2처럼 유리수로 쓸 수 없는 근
median | The middle value when the data are placed in order. | 크기순으로 놓았을 때 가운데 값`.split('\n').map(l => l.split(' | '));
}

;
/* 그래프를 읽는 과학 문제. 곡선은 식으로 계산해서 그린다 (적정은 전하 균형, 해리 곡선은 힐 식)
   GEN sg*: 저절로 채점하는 읽기 문제, HV hc44~47, hi43~46: 채점표로 매기는 시험형 */
{
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pick = a => a[R(0, a.length - 1)], n = (x, d = 2) => String(+(+x).toFixed(d)).replace('-', '−'), s3 = x => String(+(+x).toPrecision(3)).replace('-', '−'), F = (a, b) => `<span class="fr"><i>${a}</i><i>${b}</i></span>`;
// chart(설명, x축, y축, 곡선들, 표시): 축은 [이름, 처음, 끝, 간격]. 곡선은 {p 점들, d 점선, l 이름, at 이름 자리}
const chart = (alt, [xn, x0, x1, xs], [yn, y0, y1, ys], C, M = []) => {
  const W = 360, H = 270, L = 50, B = 46, T = 28, Rt = 18, X = x => L + (x - x0) / (x1 - x0) * (W - L - Rt), Yp = y => H - B - (y - y0) / (y1 - y0) * (H - B - T), f = v => v.toFixed(1), E = t => String(t).replace(/</g, '&lt;'), dg = s => Math.max(0, (String(s).split('.')[1] || '').length); let g = '', a = '', l = '';
  for (let i = 0; i <= Math.round((x1 - x0) / xs * 2); i++) { const x = x0 + i * xs / 2; g += `<line x1="${f(X(x))}" x2="${f(X(x))}" y1="${T}" y2="${H - B}" class="gg"${i % 2 ? ' opacity=".55"' : ''}/>`; if (!(i % 2)) l += `<text x="${f(X(x))}" y="${H - B + 15}" text-anchor="middle">${x.toFixed(dg(xs)).replace('-', '−')}</text>`; }
  for (let i = 0; i <= Math.round((y1 - y0) / ys * 2); i++) { const y = y0 + i * ys / 2; g += `<line y1="${f(Yp(y))}" y2="${f(Yp(y))}" x1="${L}" x2="${W - Rt}" class="gg"${i % 2 ? ' opacity=".55"' : ''}/>`; if (!(i % 2)) l += `<text x="${L - 7}" y="${f(Yp(y) + 4.5)}" text-anchor="end">${y.toFixed(dg(ys)).replace('-', '−')}</text>`; }
  for (const c of C) { a += `<path d="M${c.p.filter(p => p[0] >= x0 && p[0] <= x1).map(p => f(X(p[0])) + ',' + f(Yp(p[1]))).join('L')}" class="gs no${c.d ? ' ds' : ''}"/>`; if (c.l) l += `<text x="${f(X(c.at[0]))}" y="${f(Yp(c.at[1]))}" class="gv">${E(c.l)}</text>`; }
  for (const m of M) { if (m[0] === 'd') a += `<circle cx="${f(X(m[1]))}" cy="${f(Yp(m[2]))}" r="3" class="pt"/>`; if (m[0] === 't') l += `<text x="${f(X(m[1]))}" y="${f(Yp(m[2]))}" text-anchor="${m[4] || 'middle'}">${E(m[3])}</text>`; }
  return `<svg class="graph geo" viewBox="0 0 ${W} ${H}" role="img" aria-label="${E(alt).replace(/"/g, '&quot;')}">${g}<line x1="${L}" x2="${W - Rt}" y1="${H - B}" y2="${H - B}" class="gl2"/><line x1="${L}" x2="${L}" y1="${T}" y2="${H - B}" class="gl2"/>${a}${l}<text x="${(L + W - Rt) / 2}" y="${H - 9}" text-anchor="middle">${E(xn)}</text><text x="6" y="16">${E(yn)}</text></svg>`;
};
const cv = (f, a, b, N = 90) => Array.from({ length: N + 1 }, (_, i) => { const x = a + (b - a) * i / N; return [x, f(x)]; });
/* ---------- 곡선 ---------- */
const titr = (V0, c, cb, pK, V) => { const Ka = 10 ** -pK, Kw = 1e-14, t = V0 + V, A = c * V0 / t, Na = cb * V / t; let lo = 0, hi = 14; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2, h = 10 ** -m; (h + Na > Kw / h + A * Ka / (Ka + h)) ? lo = m : hi = m; } return (lo + hi) / 2; };
const tFig = (V0, c, cb, pK) => chart('적정 곡선', ['Volume of NaOH added / cm³', 0, 40, 10], ['pH', 0, 14, 2], [{ p: cv(v => titr(V0, c, cb, pK, v), 0, 40, 400) }]);
const hill = (p, h) => 100 * p ** 2.7 / (p ** 2.7 + h ** 2.7);
const oFig = L => chart('산소 해리 곡선', ['Partial pressure of oxygen / kPa', 0, 14, 2], ['Oxygen saturation of haemoglobin / %', 0, 100, 20], L.map(([h, l, at, d]) => ({ p: cv(p => p ? hill(p, h) : 0, 0, 14), l, at, d })));
const eFig = (r, p, k, kc) => { const g = (a, b) => t => a + (b - a) * (1 - Math.cos(Math.PI * t)) / 2, seg = pk => [[0, r], [1, r], ...cv(t => g(r, pk)(t), 0, 1).map(([t, y]) => [1 + 1.5 * t, y]), ...cv(t => g(pk, p)(t), 0, 1).map(([t, y]) => [2.5 + 1.5 * t, y]), [5, p]]; const y1 = Math.ceil((k + 15) / 40) * 40; return chart('반응의 에너지 그림', ['Progress of reaction', 0, 5, 5], ['Enthalpy / kJ mol⁻¹', 0, y1, 40], [{ p: seg(k), ...(kc ? { l: 'P', at: [2.45, k + 5] } : {}) }, ...(kc ? [{ p: seg(kc), d: 1, l: 'Q', at: [2.45, kc - 16] }] : [])], [['t', .5, r - 13, 'reactants'], ['t', 4.45, p - 13, 'products']]).replace(/<text x="342\.0" y="239" text-anchor="middle">5<\/text>/, ''); };
const apFig = (rest, peak) => { const P = [[0, rest], [1, rest], [1.35, -55], [1.8, peak], [2.6, rest - 8], [3.2, rest - 9], [4.4, rest], [6, rest]], sm = []; for (let i = 0; i < P.length - 1; i++) for (let j = 0; j < 14; j++) { const t = j / 14, u = i === 1 ? t * t : i === 2 ? Math.sin(t * Math.PI / 2) : (1 - Math.cos(Math.PI * t)) / 2; sm.push([P[i][0] + (P[i + 1][0] - P[i][0]) * t, P[i][1] + (P[i + 1][1] - P[i][1]) * u]); } sm.push(P[P.length - 1]); return chart('활동 전위', ['Time / ms', 0, 6, 1], ['Membrane potential / mV', -100, 60, 20], [{ p: sm }], [['t', .55, rest + 6, 'A'], ['t', 1.28, -20, 'B', 'end'], ['t', 2.42, -10, 'C', 'start'], ['t', 3.1, rest - 21, 'D']]); };
const lFig = (a, b, x) => { const f = m => I => m * Math.tanh(I / x * 1.0) , top = Math.ceil((b + 4) / 10) * 10; return chart('빛의 세기와 광합성 속도', ['Light intensity / arbitrary units', 0, 10, 2], ['Rate of photosynthesis / arbitrary units', 0, top, 10], [{ p: cv(I => Math.min(f(a)(I) / Math.tanh(8 / x), a), 0, 10), l: '0.04% CO₂', at: [7, a - 3.4] }, { p: cv(I => Math.min(f(b)(I) / Math.tanh(8 / x), b), 0, 10), l: '0.10% CO₂', at: [7, b - 3.4] }]); };
/* ---------- 저절로 채점하는 문제 ---------- */
const Y = (q, f, ko, ...p) => ({ q: q + f, ko, parts: p.map(([q, ko, a, tol, how]) => ({ q, ko, a, tol, how: hvJ(how) })) });
Object.assign(GEN, {
  sgGas() { const V = pick([60, 80, 100]), h = pick([10, 20, 30]); return Y('Excess hydrochloric acid is added to calcium carbonate. The graph shows the volume of carbon dioxide collected.', chart('이산화 탄소 부피와 시간', ['Time / s', 0, 160, 20], ['Volume of CO₂ / cm³', 0, V + 20, 20], [{ p: cv(t => V * (1 - 2 ** (-t / h)) / (1 - 2 ** (-160 / h)), 0, 160) }]), '탄산 칼슘이 모두 반응할 때까지 나온 기체예요.', ['Find the total volume of CO₂ in cm³.', '모두 몇 cm³ 나왔나요?', V, 3, `곡선이 평평해지는 높이예요. ${V} cm³`], ['Find the time taken to collect half of this volume, in s.', '그 절반이 나오는 데 걸린 시간은?', h, 3, `세로축 ${V / 2}에서 곡선까지 간 다음 아래로 내려와요. ${h} s`], [`Find the mean rate of reaction in the first ${h} s, in cm³ s⁻¹.`, `처음 ${h}초의 평균 속도는?`, V / 2 / h, .12 * V / 2 / h, `${V / 2} ÷ ${h} = ${n(V / 2 / h)}`]); },
  sgHalf() { const c = pick([.8, .4]), h = pick([20, 30, 40]); return Y('The graph shows how the concentration of a reactant changes with time in a first order reaction.', chart('반응물의 농도와 시간', ['Time / s', 0, 160, 20], ['Concentration / mol dm⁻³', 0, c, c / 4], [{ p: cv(t => c * 2 ** (-t / h), 0, 160) }]), '1차 반응이라 반감기가 일정해요.', ['Find the half-life in s.', '반감기는?', h, 3, `농도가 ${c}에서 ${c / 2}가 되는 시간이에요. ${h} s`], ['Calculate the concentration after three half-lives, in mol dm⁻³.', '반감기가 세 번 지나면 농도는?', c / 8, .002, `${c} ÷ 2³ = ${n(c / 8, 3)}`], ['Calculate the rate constant k in s⁻¹. (k = ln 2 ÷ half-life)', '속도 상수는?', Math.LN2 / h, .1 * Math.LN2 / h, `0.693 ÷ ${h} = ${n(Math.LN2 / h, 4)}`]); },
  sgTit() { const [Ve, cb] = pick([[20, .1], [25, .1], [15, .1], [20, .2]]), pK = pick([3.8, 4.8]), c = cb * Ve / 25; return Y(`25.0 cm³ of a weak acid HA is titrated with ${cb.toFixed(2)} mol dm⁻³ NaOH. The graph shows the pH.`, tFig(25, c, cb, pK), '약산을 강염기로 적정한 곡선이에요.', ['Find the volume of NaOH at the equivalence point, in cm³.', '당량점까지 넣은 부피는?', Ve, .8, `곡선이 똑바로 서는 곳이에요. ${Ve} cm³`], ['Use the graph to find the pK<sub>a</sub> of the acid.', '그래프에서 pKa는?', pK, .35, `당량점의 절반인 ${Ve / 2} cm³에서 pH = pKa예요. 약 ${pK}`], ['Calculate the concentration of the acid in mol dm⁻³.', '산의 농도는?', c, .05 * c, `${cb} × ${Ve} ÷ 25 = ${n(c, 3)}`]); },
  sgProf() { const r = pick([60, 80, 100]), dH = pick([-40, -20, 20, 40]), Ea = pick([60, 80, 100].filter(x => x > dH + 15)); return Y('The graph shows the enthalpy profile of a reaction.', eFig(r, r + dH, r + Ea), '반응이 진행되는 동안의 엔탈피예요.', ['Find the activation energy of the forward reaction in kJ mol⁻¹.', '정반응의 활성화 에너지는?', Ea, 5, `꼭대기 ${r + Ea} − 반응물 ${r} = ${Ea}`], ['Find the enthalpy change of the reaction in kJ mol⁻¹.', '엔탈피 변화는? 부호까지 써요.', dH, 5, `생성물 ${r + dH} − 반응물 ${r} = ${n(dH)}. ${dH < 0 ? '내려가니 발열' : '올라가니 흡열'}이에요.`], ['Find the activation energy of the reverse reaction in kJ mol⁻¹.', '역반응의 활성화 에너지는?', Ea - dH, 5, `꼭대기 ${r + Ea} − 생성물 ${r + dH} = ${Ea - dH}`]); },
  sgEqm() { const [a, x] = pick([[.1, .02], [.08, .03], [.09, .02], [.1, .04], [.08, .02]]), t = 15; return Y('N₂O₄(g) ⇌ 2NO₂(g). The graph shows the concentrations after some N₂O₄ is put into a sealed container.', chart('평형에 이르는 농도 변화', ['Time / s', 0, 100, 20], ['Concentration / mol dm⁻³', 0, .1, .02], [{ p: cv(s => a - x * (1 - Math.exp(-s / t)), 0, 100), l: 'N₂O₄', at: [82, a - x + .004] }, { p: cv(s => 2 * x * (1 - Math.exp(-s / t)), 0, 100), d: 1, l: 'NO₂', at: [82, 2 * x + (Math.abs(a - 3 * x) < .012 ? (2 * x > a - x ? .004 : -.009) : .004)] }]), '평평해진 곳이 평형이에요.', ['Find the concentration of N₂O₄ at equilibrium in mol dm⁻³.', '평형에서 N₂O₄의 농도는?', a - x, .003, `평평해진 높이 ${n(a - x, 3)}`], ['Find the concentration of NO₂ at equilibrium in mol dm⁻³.', '평형에서 NO₂의 농도는?', 2 * x, .003, `점선이 평평해진 높이 ${n(2 * x, 3)}`], ['Calculate K<sub>c</sub> in mol dm⁻³. (3 significant figures)', 'Kc는?', 4 * x * x / (a - x), .1 * 4 * x * x / (a - x), `${n(2 * x, 3)}² ÷ ${n(a - x, 3)} = ${s3(4 * x * x / (a - x))}`]); },
  sgCool() { const T0 = pick([18, 20, 22]), T = T0 + pick([12, 16, 20]), k = .5, f = t => T - k * (t - 3), P = [[0, T0], [1, T0], [2, T0], ...[4, 5, 6, 7, 8, 9, 10].map(t => [t, t === 4 ? f(4) - 1.5 : f(t)])]; return Y('Zinc powder is added to 50.0 cm³ of copper(II) sulfate solution at 3 minutes. The dashed line is drawn back to 3 minutes.', chart('온도와 시간', ['Time / min', 0, 10, 1], ['Temperature / °C', 16, 44, 4], [{ p: [[0, T0], [3, T0]] }, { p: [[3, T], [10, f(10)]], d: 1 }], P.map(p => ['d', ...p])), '3분에 아연을 넣었어요. 점선은 식은 만큼 거꾸로 이은 선이에요.', ['Read the starting temperature in °C.', '처음 온도는?', T0, .5, `평평한 부분의 높이 ${T0}°C`], ['Find the corrected temperature change ΔT in °C.', '보정한 온도 변화는?', T - T0, 1, `3분에서 점선은 ${T}°C. ${T} − ${T0} = ${T - T0}`], ['Calculate the heat released in kJ. (c = 4.18 J g⁻¹ K⁻¹, density 1.00 g cm⁻³)', '나온 열은 몇 kJ?', .209 * (T - T0), .22, `50.0 × 4.18 × ${T - T0} ÷ 1000 = ${n(.209 * (T - T0))}`]); },
  sgEnz() { const V = pick([16, 20, 24]), t = pick([1, 2]); return Y('An enzyme is mixed with its substrate. The solid line shows the mass of product. The dashed line is the tangent at time 0.', chart('생성물의 질량과 시간', ['Time / min', 0, 10, 2], ['Mass of product / mg', 0, V + 4, 4], [{ p: cv(x => V * (1 - Math.exp(-x / t)), 0, 10) }, { p: [[0, 0], [t * (V + 3) / V, V + 3]], d: 1 }]), '실선은 생성물, 점선은 처음 속도를 보여 주는 접선이에요.', ['Find the initial rate of reaction in mg min⁻¹.', '처음 반응 속도는?', V / t, .12 * V / t, `점선의 기울기예요. ${V} ÷ ${t} = ${n(V / t)}`], ['Find the final mass of product in mg.', '마지막 생성물의 질량은?', V, .8, `평평해진 높이 ${V} mg. 기질이 다 떨어졌어요.`]); },
  sgLim() { const a = pick([10, 15, 20]), b = a + pick([5, 10, 15]); return Y('The graph shows the rate of photosynthesis at two concentrations of carbon dioxide. The temperature is constant.', lFig(a, b, 2.6), 'CO₂ 농도만 달라요.', ['Find the maximum rate at 0.04% CO₂.', '0.04%에서 가장 빠른 속도는?', a, 1, `아래 곡선이 평평해진 높이 ${a}`], ['Find the maximum rate at 0.10% CO₂.', '0.10%에서 가장 빠른 속도는?', b, 1, `위 곡선이 평평해진 높이 ${b}`], ['Calculate the percentage increase in the maximum rate.', '몇 % 늘었나요?', (b - a) / a * 100, 8, `(${b} − ${a}) ÷ ${a} × 100 = ${n((b - a) / a * 100, 1)}%`]); },
  sgOdc() { const h = pick([3, 4]), t = pick([2, 3, 5].filter(x => x !== h)); return Y('The graph shows the oxygen dissociation curve of human haemoglobin.', oFig([[h]]), '산소 분압에 따른 헤모글로빈의 산소 포화도예요.', ['Find the partial pressure at which haemoglobin is 50% saturated, in kPa.', '50% 포화되는 분압은?', h, .4, `세로축 50%에서 곡선까지 가서 내려와요. 약 ${h} kPa`], [`Find the saturation in a tissue where the partial pressure is ${t} kPa, in %.`, `${t} kPa인 조직의 포화도는?`, hill(t, h), 4, `가로축 ${t}에서 올라가요. 약 ${n(hill(t, h), 0)}%`], ['Blood leaves the lungs 97% saturated. Find the percentage of oxygen released in this tissue.', '이 조직에서 내놓는 산소는 몇 %포인트?', 97 - hill(t, h), 4, `97 − ${n(hill(t, h), 0)} = ${n(97 - hill(t, h), 0)}`]); },
  sgCard() { const T = pick([.6, .8, 1]), sv = pick([60, 70, 80]), N = Math.floor(2 / T + .001), P = cv(t => { const u = (t % T) - .1; return 1 + (u > 0 && u < .36 ? 15 * Math.sin(Math.PI * u / .36) ** 1.3 : 0); }, 0, 2, 200); return Y(`The graph shows the pressure in the left ventricle at rest. The stroke volume is ${sv} cm³.`, chart('왼심실의 압력', ['Time / s', 0, 2, .2], ['Pressure / kPa', 0, 20, 4], [{ p: P }]), '왼심실의 압력이에요. 봉우리 하나가 심장 박동 한 번이에요.', ['Find the time for one cardiac cycle in s.', '심장 주기 하나는 몇 초?', T, .04, `한 봉우리에서 다음 봉우리까지 ${T} s`], ['Calculate the heart rate in beats per minute.', '1분에 몇 번 뛰나요?', 60 / T, 5, `60 ÷ ${T} = ${n(60 / T, 1)}`], ['Calculate the cardiac output in dm³ min⁻¹.', '심박출량은?', 60 / T * sv / 1000, .35, `${n(60 / T, 1)} × ${sv} ÷ 1000 = ${n(60 / T * sv / 1000)}`]); },
  sgPot() { const z = pick([.25, .3, .35]), a = pick(z < .3 ? [10, 12] : [10, 12, 15]), f = c => a * (1 - c / z), m = pick([4, 5, 6]); return Y('Potato cylinders are left in sucrose solutions. The graph shows the percentage change in mass.', chart('감자의 질량 변화', ['Concentration of sucrose / mol dm⁻³', 0, .6, .1], ['Change in mass / %', -20, 20, 5], [{ p: [[0, f(0)], [.6, f(.6)]] }, { p: [[0, 0], [.6, 0]], d: 1 }], [0, .1, .2, .3, .4, .5, .6].map((c, i) => ['d', c, f(c) + [0, .5, -.4, .3, -.5, .4, 0][i]])), '설탕물에 담근 감자의 질량이 몇 % 바뀌었는지예요.', ['Find the concentration at which there is no change in mass, in mol dm⁻³.', '질량이 그대로인 농도는?', z, .015, `선이 0을 지나는 곳 ${z}. 이때 바깥과 감자의 수분 퍼텐셜이 같아요.`], [`A cylinder of ${m}.0 g is put into pure water. Find its final mass in g.`, `순수한 물에 넣은 ${m}.0 g짜리의 마지막 질량은?`, m * (1 + a / 100), .06, `농도 0에서 +${a}%. ${m}.0 × ${1 + a / 100} = ${n(m * (1 + a / 100))}`]); },
  sgAct() { const r = pick([-70, -65]), p = pick([30, 40]); return Y('The graph shows an action potential in a neurone.', apFig(r, p), '뉴런의 활동 전위예요.', ['Find the resting potential in mV.', '휴지 전위는?', r, 3, `A의 평평한 높이 ${n(r)} mV`], ['Find the maximum potential in mV.', '가장 높은 전위는?', p, 4, `꼭대기 +${p} mV`], ['Calculate the change in potential from rest to the maximum, in mV.', '휴지 전위에서 꼭대기까지 얼마나 바뀌나요?', p - r, 6, `${p} − (${n(r)}) = ${p - r}`]); },
  sgSpi() { const v = pick([.4, .5, .6]), T = pick([3, 4, 5]); return Y('The graph shows the volume of air in the lungs of a person at rest.', chart('숨 쉴 때 폐의 부피', ['Time / s', 0, 20, 2], ['Volume / dm³', 2, 4, .2], [{ p: cv(t => 2.6 + v / 2 * (1 - Math.cos(2 * Math.PI * t / T)), 0, 20, 300) }]), '쉴 때 폐 속 공기의 부피예요.', ['Find the tidal volume in dm³.', '한 번에 들이쉬는 부피는?', v, .04, `꼭대기 ${n(2.6 + v, 1)} − 바닥 2.6 = ${v}`], ['Find the breathing rate in breaths per minute.', '1분에 몇 번 숨 쉬나요?', 60 / T, 1.2, `한 번에 ${T} s. 60 ÷ ${T} = ${n(60 / T, 1)}`], ['Calculate the pulmonary ventilation rate in dm³ min⁻¹.', '폐 환기율은?', v * 60 / T, .9, `${v} × ${n(60 / T, 1)} = ${n(v * 60 / T)}`]); }
});
/* ---------- 채점표로 매기는 문제 ---------- */
const P = (u, q, ko, ...c) => ({ u, q, ko, c: c.map(([a, b]) => [1, a, b]) }), H = (s, t, q, ko, ...p) => ({ s, t, q, ko, p }), fg = f => `<div style="padding-top:10px">${f}</div>`, NW = ['hc44', 'hc45', 'hc46', 'hc47', 'hi43', 'hi44', 'hi45', 'hi46'];
Object.assign(HV, {
hc44: r => { const c = r.p([.8, .4]), h = r.p([20, 30, 40]); return H('chem', '농도 그래프로 반응 차수 정하기', `The graph shows the concentration of A during the reaction A → B at constant temperature.${fg(chart('A의 농도와 시간', ['Time / s', 0, 160, 20], ['[A] / mol dm⁻³', 0, c, c / 4], [{ p: cv(t => c * 2 ** (-t / h), 0, 160) }]))}`, '일정한 온도에서 A의 농도가 줄어요.', P('c8', 'Use the graph to show that the reaction is first order with respect to A.', '그래프로 A에 대해 1차임을 보이세요.', ['첫 반감기를 읽음', `From ${c} to ${c / 2} takes ${h} s.`], ['둘째 반감기를 읽음', `From ${c / 2} to ${c / 4} also takes ${h} s.`], ['결론', 'The half-life is constant, so the reaction is first order.']), P('c8', 'Calculate the rate constant and give its units.', '속도 상수와 단위를 구하세요.', ['식', `k = ${F('ln 2', h)}`], ['값', `k = ${s3(Math.LN2 / h)}`], ['단위', 's⁻¹']), P('c8', 'Describe how you would use the graph to find the rate of reaction at 20 s.', '20초 때의 속도를 그래프로 구하는 방법은?', ['접선', 'Draw a tangent to the curve at 20 s.'], ['기울기', 'Find its gradient. The rate is the size of the gradient.'])); },
hc45: r => { const [Ve, cb] = r.p([[20, .1], [25, .1], [15, .1], [20, .2]]), [nm, pK] = r.p([['methanoic acid', 3.8], ['ethanoic acid', 4.8]]), c = cb * Ve / 25; return H('chem', '적정 곡선 읽기', `25.0 cm³ of ${nm} is titrated with ${cb.toFixed(2)} mol dm⁻³ sodium hydroxide.${fg(tFig(25, c, cb, pK))}`, '약산을 수산화 나트륨으로 적정했어요.', P('c10', 'Use the graph to calculate the concentration of the acid.', '산의 농도를 구하세요.', ['당량점의 부피', `${Ve} cm³`], ['몰수', `${cb.toFixed(2)} × ${F(Ve, 1000)} = ${n(cb * Ve / 1000, 5)} mol`], ['농도', `${n(cb * Ve / 1000, 5)} ÷ 0.0250 = ${s3(c)} mol dm⁻³`]), P('c10', 'Use the graph to find the pK<sub>a</sub> of the acid. Explain your method.', 'pKa를 찾고 방법을 설명하세요.', ['절반인 곳', `At half-equivalence, ${Ve / 2} cm³, half of the acid is neutralised.`], ['같은 농도', '[HA] = [A⁻], so pH = pK<sub>a</sub>.'], ['값', `pK<sub>a</sub> is about ${pK}.`]), P('c10', 'The pH at the equivalence point is above 7. Explain why.', '당량점의 pH가 7보다 큰 까닭은?', ['짝염기', 'The solution contains A⁻, which is the conjugate base of a weak acid.'], ['물과 반응', 'It reacts with water and forms OH⁻ ions.']), P('c10', 'Phenolphthalein changes colour between pH 8.3 and 10.0. Explain whether it is suitable.', '페놀프탈레인이 알맞은지 설명하세요.', ['판단과 까닭', 'It is suitable, because its range is inside the vertical part of the curve.'])); },
hc46: r => { const a = r.p([80, 100]), dH = r.p([-40, -60, -20]), Ea = r.p([80, 100]), k = r.p([20, 30]), Q = Ea - k; return H('chem', '촉매가 있는 에너지 그림', `The graph shows the enthalpy profile of a reaction with a catalyst and without a catalyst.${fg(eFig(a, a + dH, a + Ea, a + Q))}`, '촉매가 있을 때와 없을 때의 에너지 그림이에요.', P('c8', 'State which curve, P or Q, shows the reaction with a catalyst. Give a reason.', '촉매가 있는 곡선은?', ['Q', 'Q'], ['까닭', 'A catalyst provides an alternative route with a lower activation energy.']), P('c7', 'Use the graph to find the enthalpy change, and state whether the reaction is exothermic or endothermic.', '엔탈피 변화와 반응의 종류는?', ['값과 부호', `${a + dH} − ${a} = ${n(dH)} kJ mol⁻¹`], ['종류', 'It is exothermic, because the products have less enthalpy than the reactants.']), P('c8', 'Find the activation energy of the reverse reaction without a catalyst.', '촉매가 없을 때 역반응의 활성화 에너지는?', ['생성물에서 꼭대기까지', `${a + Ea} − ${a + dH}`], ['값', `${Ea - dH} kJ mol⁻¹`]), P('c8', 'Use collision theory to explain why the catalyst increases the rate at the same temperature.', '같은 온도에서 촉매가 속도를 높이는 까닭은?', ['더 많은 입자', 'More particles have energy greater than or equal to the lower activation energy.'], ['성공한 충돌', 'There are more successful collisions per second.']), P('c9', 'State the effect of the catalyst on the position of equilibrium, and explain your answer.', '촉매는 평형의 위치에 어떤 영향을 주나요?', ['영향', 'There is no change.'], ['까닭', 'The rates of the forward and reverse reactions increase equally.'])); },
hc47: r => { const [a, x] = r.p([[.1, .02], [.08, .03], [.09, .02], [.1, .04], [.08, .02]]), t = 15, K = 4 * x * x / (a - x); return H('chem', '농도 그래프에서 평형 상수까지', `N₂O₄(g) ⇌ 2NO₂(g)&nbsp;&nbsp;ΔH = +57 kJ mol⁻¹. Some N₂O₄ is put into a sealed container at constant temperature.${fg(chart('평형에 이르는 농도 변화', ['Time / s', 0, 100, 20], ['Concentration / mol dm⁻³', 0, .1, .02], [{ p: cv(s => a - x * (1 - Math.exp(-s / t)), 0, 100), l: 'N₂O₄', at: [82, a - x + .004] }, { p: cv(s => 2 * x * (1 - Math.exp(-s / t)), 0, 100), d: 1, l: 'NO₂', at: [82, 2 * x + (Math.abs(a - 3 * x) < .012 ? (2 * x > a - x ? .004 : -.009) : .004)] }]))}`, 'N₂O₄가 NO₂로 바뀌며 평형에 이르러요.', P('c9', 'State what the horizontal parts of the curves show about the rates of the forward and reverse reactions.', '곡선이 평평한 부분은 두 속도에 대해 무엇을 알려 주나요?', ['같은 속도', 'The forward and reverse rates are equal.'], ['멈춘 것이 아님', 'Both reactions continue, but the concentrations stay constant.']), P('c9', 'Write an expression for K<sub>c</sub> and calculate its value. Give the units.', 'Kc의 식과 값, 단위를 쓰세요.', ['식', `K<sub>c</sub> = ${F('[NO₂]²', '[N₂O₄]')}`], ['그래프에서 읽은 값', `[NO₂] = ${n(2 * x, 3)}, [N₂O₄] = ${n(a - x, 3)}`], ['값', s3(K)], ['단위', 'mol dm⁻³']), P('c9', 'The temperature is increased. Explain what happens to the position of equilibrium and to K<sub>c</sub>.', '온도를 올리면 평형의 위치와 Kc는?', ['흡열 방향', 'The forward reaction is endothermic.'], ['이동', 'The equilibrium moves to the right to absorb heat.'], ['K', 'K<sub>c</sub> increases.']), P('c9', 'The pressure is increased at constant temperature. State the effect on K<sub>c</sub>.', '온도는 그대로 두고 압력을 올리면 Kc는?', ['그대로', 'There is no change, because K<sub>c</sub> changes only with temperature.'])); },
hi43: r => { const h = r.p([3, 3.5]), h2 = h + r.p([1.5, 2]), t = r.p([4, 5]); return H('bio', '보어 효과와 해리 곡선', `The graph shows oxygen dissociation curves of human haemoglobin at a low concentration and at a high concentration of carbon dioxide.${fg(oFig([[h, 'low CO₂', [1.1, 84]], [h2, 'high CO₂', [8.3, 70], 1]]))}`, 'CO₂가 적을 때와 많을 때의 해리 곡선이에요.', P('bi9', `Find the difference in saturation between the two curves at ${t} kPa.`, `${t} kPa에서 두 곡선의 포화도 차이는?`, ['두 값을 읽음 (±4)', `${n(hill(t, h), 0)}% and ${n(hill(t, h2), 0)}%`], ['차이', `${n(hill(t, h) - hill(t, h2), 0)}%`]), P('bi9', 'Explain the advantage of this difference to a muscle during exercise.', '운동하는 근육에 어떤 점이 좋나요?', ['CO₂가 늘어남', 'Respiring muscle cells produce more carbon dioxide.'], ['친화력', 'This lowers the affinity of haemoglobin for oxygen.'], ['더 많이 내놓음', 'More oxygen is released at the same partial pressure.'], ['쓰임', 'This allows more aerobic respiration.']), P('bi9', 'Explain why the curve is S-shaped.', '곡선이 S자인 까닭은?', ['첫 분자', 'The first oxygen molecule binds with difficulty.'], ['모양이 바뀜', 'Its binding changes the shape of the haemoglobin.'], ['다음 분자', 'The next oxygen molecules bind more easily.'])); },
hi44: r => { const a = r.p([10, 15, 20]), b = a + r.p([5, 10, 15]), pc = (b - a) / a * 100; return H('bio', '무엇이 광합성을 막고 있을까', `A grower measures the rate of photosynthesis of tomato plants at two concentrations of carbon dioxide. The temperature is 20 °C.${fg(lFig(a, b, 2.6))}`, '두 CO₂ 농도에서 잰 토마토의 광합성 속도예요.', P('bi7', 'State the limiting factor at a light intensity of 1. Give evidence from the graph.', '빛의 세기 1에서 제한 요인과 그래프의 근거는?', ['제한 요인', 'Light intensity'], ['근거', 'The rate increases when the light intensity increases.']), P('bi7', 'State the limiting factor for the lower curve at a light intensity of 9. Give evidence from the graph.', '빛의 세기 9에서 아래 곡선의 제한 요인과 근거는?', ['제한 요인', 'Carbon dioxide concentration'], ['평평함', 'More light does not increase the rate.'], ['위 곡선과 비교', 'The rate is higher when there is more carbon dioxide.']), P('bi7', 'Calculate the percentage increase in the maximum rate when the concentration rises from 0.04% to 0.10%.', '가장 빠른 속도는 몇 % 늘었나요?', ['식', `${F(`${b} − ${a}`, a)} × 100`], ['값', `${n(pc, 1)}%`]), P('bi7', 'The grower wants to add carbon dioxide all day. Suggest two reasons why this may not be worth the cost.', '하루 종일 CO₂를 넣는 것이 손해일 수 있는 까닭 두 가지는?', ['빛이 약할 때', 'At low light intensity the two rates are almost the same.'], ['다른 까닭', 'Temperature may then be the limiting factor, or the gas may cost more than the extra crop.'])); },
hi45: r => { const e = r.p([-70, -65]), p = r.p([30, 40]); return H('bio', '활동 전위 그래프에 말 붙이기', `The graph shows an action potential. A, B, C and D are four stages.${fg(apFig(e, p))}`, 'A부터 D까지 네 단계가 표시되어 있어요.', P('bi10', 'Explain how the resting potential at A is maintained.', 'A의 휴지 전위는 어떻게 유지되나요?', ['펌프', 'The sodium–potassium pump moves three Na⁺ out and two K⁺ in.'], ['에너지', 'This is active transport and uses ATP.'], ['투과성', 'The membrane is more permeable to K⁺, so K⁺ diffuses out.']), P('bi10', 'Explain the change at B.', 'B에서 일어나는 일은?', ['통로가 열림', 'Voltage-gated sodium channels open.'], ['들어옴', 'Na⁺ diffuses into the axon, so the inside becomes positive.']), P('bi10', 'Explain the changes at C and D.', 'C와 D에서 일어나는 일은?', ['Na⁺ 통로가 닫힘', 'Sodium channels close and potassium channels open.'], ['나감', 'K⁺ diffuses out, so the inside becomes negative again.'], ['D', 'The potassium channels close slowly, so the potential goes below the resting value.']), P('bi10', 'Calculate the total change in potential during B.', 'B에서 전위는 모두 얼마나 바뀌나요?', ['값', `${p} − (${n(e)}) = ${p - e} mV`])); },
hi46: r => { const z = r.p([.25, .3, .35]), a = z < .3 ? r.p([10, 12]) : r.p([12, 15]), f = c => a * (1 - c / z); return H('bio', '감자 그래프로 수분 퍼텐셜 찾기', `Potato cylinders were left in sucrose solutions for two hours. The graph shows the mean percentage change in mass.${fg(chart('감자의 질량 변화', ['Concentration of sucrose / mol dm⁻³', 0, .6, .1], ['Change in mass / %', -20, 20, 5], [{ p: [[0, f(0)], [.6, f(.6)]] }, { p: [[0, 0], [.6, 0]], d: 1 }], [0, .1, .2, .3, .4, .5, .6].map((c, i) => ['d', c, f(c) + [0, .5, -.4, .3, -.5, .4, 0][i]])))}`, '두 시간 뒤 감자의 질량이 평균 몇 % 바뀌었는지예요.', P('bi4', 'Explain why percentage change in mass was used instead of change in mass.', '왜 질량의 변화가 아니라 %를 썼나요?', ['처음 질량이 다름', 'The cylinders had different starting masses.'], ['견주기', 'Percentages allow a fair comparison.']), P('bi4', 'Explain the change in mass in 0.6 mol dm⁻³ sucrose. Use the term water potential.', '0.6 mol dm⁻³에서 질량이 바뀐 까닭을 수분 퍼텐셜로 설명하세요.', ['견줌', 'The water potential of the solution is lower than that of the potato cells.'], ['삼투', 'Water moves out of the cells by osmosis through partially permeable membranes.'], ['결과', 'So the cylinders lose mass.']), P('bi4', 'Use the graph to find the concentration that has the same water potential as the potato. Explain your answer.', '감자와 수분 퍼텐셜이 같은 농도와 까닭은?', ['값', `${z} mol dm⁻³`], ['까닭', 'There is no change in mass, so there is no net movement of water.']), P('bi21', 'Suggest one way to make this value more reliable.', '이 값을 더 믿을 만하게 만드는 방법은?', ['방법', 'Use more concentrations close to this value, or repeat each one and calculate a mean.'])); }
});
for (const id of NW) HQ[id] = hqAt(id, 1);
var SGR = { c8: ['sgGas', 'sgHalf'], c10: ['sgTit'], c7: ['sgProf', 'sgCool'], c9: ['sgEqm'], bi2: ['sgEnz'], bi7: ['sgLim'], bi9: ['sgOdc', 'sgSpi'], bi17: ['sgCard'], bi4: ['sgPot'], bi10: ['sgAct'] };
for (const id in SGR) { const u = UNITS.find(x => x.id === id); u.gen = (u.gen || []).concat(SGR[id]); u.hard = (u.hard || []).concat(SGR[id]); }
}

;
/* 더 넣은 쓰기: 과학 12개, 경제 (a)(b) 3쌍, 경영 에세이 3편. 적는 법은 sciwrite.js, essaysmore.js, essayfull.js, cases.js와 같다 */
{
let e; const add = (kind, s, t) => { for (const l of t.trim().split('\n')) { const x = l.slice(2).trim();
  if (l[0] === '#') { const [id, u, ...r] = l.slice(1).trim().split(' '); e = { id, kind, s, u: u.split(','), t: r.join(' '), pt: [], C: [] }; if (kind === 't') { e.mk = 2; e.b20 = 'we' + id.slice(2); ESSAYS.find(y => y.id === e.b20).a10 = id; } ESSAYS.push(e); }
  else if (l[0] === 'Q') [e.q, e.ko] = x.split(' :: '); else if (l[0] === 'T') e.tb = x.split(' ; ').map(r => r.split(' | ')); else if (l[0] === 'k') e.k = x.split(', ');
  else if (l[0] === '*') e.pt.push(x.split(' :: ')); else if (l[0] === 'c') { const p = x.split(' ~ '); if (p.length !== 2) throw new Error('mw ' + l); e.C.push(p); } } };
add('x', 'chem', `
#sx16 c1 이온화 에너지가 잠깐 떨어지는 곳
Q Explain why the first ionisation energy of aluminium is lower than that of magnesium, and why that of sulfur is lower than that of phosphorus. (6) :: 알루미늄이 마그네슘보다, 황이 인보다 제1 이온화 에너지가 낮은 까닭을 설명하세요.
k 3p orbital, 3s orbital, shielding, paired electrons, repulsion
* The outer electron of aluminium is in a 3p orbital, but the outer electrons of magnesium are in the 3s orbital. :: 알루미늄은 3p, 마그네슘은 3s에서 전자를 떼요.
* The 3p orbital has a higher energy and is slightly shielded by the 3s electrons. :: 3p가 에너지가 더 높고 3s가 조금 가려요.
* So less energy is needed to remove the outer electron of aluminium, even though it has one more proton. :: 양성자가 하나 많아도 떼기가 더 쉬워요.
* In phosphorus, each of the three 3p orbitals contains one electron. :: 인은 3p 오비탈 세 개에 하나씩 있어요.
* In sulfur, one of the 3p orbitals contains a pair of electrons. :: 황은 한 오비탈에 두 개가 짝지어 있어요.
* The paired electrons repel each other, so less energy is needed to remove one of them. :: 짝끼리 밀어내서 떼기가 쉬워요.
c Aluminium has more electrons, so it is easier. ~ 전자의 수가 아니라 <b>어느 오비탈</b>에서 나오는지가 까닭이에요.
c Sulfur has more shielding than phosphorus. ~ 둘 다 3p라 가림은 거의 같아요. 짝지은 전자의 <b>반발</b>을 쓰세요.
c The atom is bigger. ~ 같은 주기에서는 오른쪽으로 갈수록 작아져요.
#sx17 c2 HF만 끓는점이 높은 까닭
Q The boiling points of HF, HCl, HBr and HI are 20, −85, −67 and −35 °C. Explain this pattern. (6) :: HF, HCl, HBr, HI의 끓는점은 20, −85, −67, −35°C예요. 이 흐름을 설명하세요.
k hydrogen bonding, London forces, electronegativity, number of electrons, intermolecular forces
* Fluorine is very electronegative, so the H–F bond is very polar. :: 플루오린은 전기음성도가 커서 결합의 극성이 아주 커요.
* Hydrogen bonds form between HF molecules, between a hydrogen atom and a lone pair on fluorine. :: HF 분자 사이에 수소 결합이 생겨요.
* Hydrogen bonds are stronger than the other intermolecular forces, so HF has the highest boiling point. :: 다른 분자 사이 힘보다 세서 끓는점이 가장 높아요.
* HCl, HBr and HI cannot form hydrogen bonds, and they are attracted by London forces and permanent dipole–dipole forces. :: 나머지는 런던 힘과 쌍극자 사이 힘만 있어요.
* From HCl to HI the number of electrons increases, so the London forces become stronger. :: HI로 갈수록 전자가 많아져 런던 힘이 세져요.
* More energy is needed to separate the molecules, so the boiling point rises from HCl to HI. :: 떼어 놓는 데 에너지가 더 들어 끓는점이 올라요.
c HF has a strong covalent bond. ~ 끓을 때 끊는 것은 공유 결합이 아니라 <b>분자 사이의 힘</b>이에요.
c HI is heavier. ~ 무게가 아니라 전자의 수 ↑ → 런던 힘 ↑로 쓰세요.
c HF has hydrogen bonds, but the others do not. ~ 왜 HF만 되는지(전기음성도, 비공유 전자쌍)를 더하세요.
#sx18 c8 촉매와 맥스웰-볼츠만 분포
Q Use the Maxwell–Boltzmann distribution to explain how a catalyst increases the rate of a reaction. (6) :: 맥스웰-볼츠만 분포로 촉매가 반응을 빠르게 하는 까닭을 설명하세요.
k activation energy, distribution curve, area, successful collisions, alternative route
* The curve shows the number of particles that have each energy at one temperature. :: 곡선은 에너지마다 입자가 몇 개인지 보여 줘요.
* Only particles with energy equal to or greater than the activation energy can react when they collide. :: 활성화 에너지 이상인 입자만 반응할 수 있어요.
* A catalyst provides an alternative route with a lower activation energy. :: 촉매는 더 낮은 다른 길을 만들어요.
* On the graph, the activation energy line moves to the left, but the shape of the curve does not change. :: 선이 왼쪽으로 갈 뿐, 곡선은 그대로예요.
* The area to the right of the line is now larger, so more particles have enough energy. :: 선 오른쪽 넓이가 커져 가능한 입자가 늘어요.
* There are more successful collisions per second, so the rate increases. :: 성공하는 충돌이 잦아져 빨라져요.
c A catalyst gives the particles more energy. ~ 입자의 에너지는 그대로예요. <b>필요한 에너지</b>가 낮아져요.
c There are more collisions. ~ 충돌 횟수가 아니라 <b>성공하는</b> 충돌이 늘어요.
c The curve moves to the right. ~ 그건 온도를 올렸을 때예요.
`);
add('p', 'chem', `
#sp6 c12 에탄올로 에탄알 만들기
Q Describe how you would prepare a pure sample of ethanal from ethanol in the laboratory. Include reagents, apparatus and a test. (6) :: 실험실에서 에탄올로 순수한 에탄알을 만드는 방법을 시약, 장치, 확인 시험까지 쓰세요.
k acidified potassium dichromate(VI), distillation, condenser, oxidation, Tollens’ reagent
* I will warm ethanol with acidified potassium dichromate(VI) solution. :: 산성 다이크로뮴산 칼륨과 함께 데워요.
* I will use excess ethanol and add the oxidising agent slowly, so that ethanal is not oxidised further. :: 에탄올을 넉넉히 쓰고 산화제를 천천히 넣어요.
* I will distil the ethanal immediately, because its boiling point (about 20 °C) is lower than that of ethanol. :: 끓는점이 낮은 에탄알을 생기는 대로 증류해요.
* The vapour passes through a condenser, and I will collect the liquid in a flask in ice. :: 냉각기를 지나 얼음에 담근 플라스크에 모아요.
* The mixture changes from orange to green, and Tollens’ reagent gives a silver mirror with the product. :: 주황에서 초록으로 바뀌고, 톨렌스 시약이 은거울을 만들어요.
* Ethanol and ethanal are flammable, so I will use a water bath instead of a Bunsen flame, and wear goggles and gloves. :: 불이 잘 붙어서 불꽃 대신 물중탕을 쓰고 보안경과 장갑을 껴요.
c I will heat ethanol and dichromate under reflux. ~ 환류하면 끝까지 산화돼 <b>에탄산</b>이 돼요. 에탄알은 증류해서 빼내요.
c The solution becomes green, so it is ethanal. ~ 산화됐다는 것만 알 수 있어요. 톨렌스 시약으로 확인하세요.
c I will be careful with the chemicals. ~ 무엇이 왜 위험한지 써야 점수예요.
#sp7 c14 휘발성 액체의 몰질량
Q Describe an experiment to find the molar mass of a volatile liquid by using a gas syringe. (6) :: 기체 주사기로 휘발성 액체의 몰질량을 구하는 실험을 설명하세요.
k gas syringe, ideal gas equation, weigh by difference, temperature in kelvin, pressure
* I will put a gas syringe in an oven at a temperature above the boiling point of the liquid. :: 끓는점보다 뜨거운 오븐에 기체 주사기를 넣어요.
* I will fill a small syringe with the liquid and weigh it. :: 작은 주사기에 액체를 넣고 무게를 재요.
* I will inject a little liquid into the gas syringe and weigh the small syringe again to find the mass used. :: 조금 넣고 다시 재서 넣은 질량을 구해요.
* When the volume stops changing, I will record the volume, the temperature and the pressure. :: 부피가 안 변하면 부피, 온도, 압력을 적어요.
* I will convert to m³, K and Pa, and calculate the moles from n = pV/RT. :: 단위를 바꾸고 n = pV/RT로 몰수를 구해요.
* The molar mass is the mass divided by the moles, and I will repeat the experiment and calculate a mean. :: 질량을 몰수로 나누고, 되풀이해 평균을 내요.
c Use pV = nRT to find M. ~ n을 구한 다음 M = m ÷ n까지 이어 쓰세요.
c Temperature is 100, so T = 100. ~ 켈빈으로 바꿔야 해요. 373 K이에요.
c Measure the mass of the gas. ~ 기체는 재기 어려워요. 주사기의 질량 <b>차이</b>로 구해요.
`);
add('v', 'chem', `
#sv6 c10 지시약 고르기
Q The table shows two titrations. Choose a suitable indicator for each one and explain your choices. (6) :: 두 적정에 알맞은 지시약을 고르고 까닭을 설명하세요.
T Item | pH range ; Titration A: strong acid with weak base | vertical part 3.5 to 6.5 ; Titration B: weak acid with strong base | vertical part 7.5 to 10.5 ; Methyl orange | changes at 3.2 to 4.4 ; Methyl red | changes at 4.4 to 6.2 ; Phenolphthalein | changes at 8.3 to 10.0
k indicator, equivalence point, vertical part, end point, colour change
* An indicator is suitable if its colour changes completely in the vertical part of the titration curve. :: 색이 바뀌는 범위가 곡선이 서는 구간 안에 있어야 해요.
* In this part, one drop of solution causes a large change in pH, so the end point is sharp. :: 한 방울에 pH가 크게 바뀌어 끝점이 뚜렷해요.
* For titration A, methyl red is suitable, because 4.4 to 6.2 is inside 3.5 to 6.5. :: A는 메틸 레드가 맞아요.
* Methyl orange is less suitable, because it begins to change at 3.2, below the vertical part. :: 메틸 오렌지는 구간 밖인 3.2부터 바뀌기 시작해요.
* For titration B, phenolphthalein is suitable, because 8.3 to 10.0 is inside 7.5 to 10.5. :: B는 페놀프탈레인이 맞아요.
* The other two would change colour before the equivalence point of B, so the volume would be too low. :: 나머지는 당량점보다 먼저 바뀌어 부피가 작게 나와요.
c Phenolphthalein is good for both. ~ A에서는 구간이 6.5에서 끝나요. 당량점을 지나서야 색이 바뀌어요.
c Methyl red, because it is for acids. ~ 표의 <b>숫자 범위</b>를 견주어 말하세요.
c The equivalence point is pH 7. ~ 강산과 강염기일 때만 그래요. A는 7보다 작고 B는 7보다 커요.
`);
add('x', 'bio', `
#sy20 bi1 단백질의 네 단계 구조
Q Describe how the primary structure of a protein determines its three-dimensional shape and its function. (6) :: 단백질의 1차 구조가 어떻게 입체 모양과 기능을 정하는지 설명하세요.
k amino acid sequence, hydrogen bonds, R groups, disulfide bonds, tertiary structure
* The primary structure is the sequence of amino acids, which are joined by peptide bonds. :: 1차 구조는 아미노산의 순서예요.
* Hydrogen bonds between parts of the polypeptide backbone form the secondary structure, such as an α-helix or β-pleated sheet. :: 뼈대 사이의 수소 결합이 2차 구조를 만들어요.
* The sequence determines the position of each R group. :: 순서가 R기의 자리를 정해요.
* The R groups interact by hydrogen bonds, ionic bonds, disulfide bonds and hydrophobic interactions, which fold the chain into its tertiary structure. :: R기 사이의 여러 결합이 접어서 3차 구조가 돼요.
* The tertiary structure gives the protein a specific shape, such as an active site that is complementary to a substrate. :: 그래서 활성 부위 같은 특별한 모양이 생겨요.
* If one amino acid changes, different bonds may form, so the shape changes and the protein may not function. :: 하나만 바뀌어도 모양이 달라져 일을 못 할 수 있어요.
c The primary structure is the first structure of the protein. ~ <b>아미노산의 순서</b>라고 정의하세요.
c The protein folds into a shape. ~ 무엇이 접히게 하는지, R기와 결합의 이름을 쓰세요.
c If it changes, the enzyme dies. ~ 효소는 살아 있지 않아요. 모양이 바뀌어 기질과 안 맞는다고 써요.
#sy21 bi9 폐포가 기체 교환에 알맞은 까닭
Q Explain how the lungs are adapted for efficient gas exchange. (6) :: 폐가 기체 교환에 알맞게 된 까닭을 설명하세요.
k alveoli, surface area, diffusion distance, concentration gradient, ventilation
* There are millions of alveoli, which provide a very large surface area. :: 폐포가 아주 많아 겉넓이가 커요.
* The walls of the alveoli and capillaries are only one cell thick. :: 폐포와 모세혈관의 벽이 세포 한 층이에요.
* The cells are flat, so the diffusion distance is short. :: 납작해서 확산 거리가 짧아요.
* Each alveolus is surrounded by many capillaries, and the blood carries oxygen away continuously. :: 모세혈관이 많고 피가 산소를 계속 실어 가요.
* Ventilation replaces the air in the alveoli, and together these maintain a steep concentration gradient. :: 환기로 공기가 바뀌어 농도 차이가 크게 유지돼요.
* Surface area, gradient and distance are the factors in Fick’s law, so the rate of diffusion is high. :: 이 세 가지가 픽의 법칙의 요인이라 확산이 빨라요.
c The alveoli are big. ~ 하나하나는 작아요. <b>수가 많아서 모두 합친</b> 겉넓이가 커요.
c The cell walls are thin. ~ 동물 세포에는 세포벽이 없어요. 폐포의 벽(walls of the alveoli)이라고 쓰세요.
c There is a lot of blood. ~ 그래서 농도 차이가 유지된다고 이어야 점수예요.
#sy22 bi17 조직액은 어떻게 생기고 돌아갈까
Q Explain how tissue fluid is formed at a capillary and how it returns to the blood. (6) :: 모세혈관에서 조직액이 생기고 피로 돌아가는 과정을 설명하세요.
k hydrostatic pressure, plasma proteins, water potential, osmosis, lymph
* At the arteriole end, the hydrostatic pressure of the blood is high because of the contraction of the left ventricle. :: 동맥 쪽은 왼심실의 수축 때문에 압력이 높아요.
* This pressure forces water and small molecules out through the capillary wall. :: 물과 작은 분자가 벽 밖으로 밀려나요.
* Large plasma proteins and red blood cells are too big to leave. :: 큰 혈장 단백질과 적혈구는 못 나가요.
* As fluid leaves, the hydrostatic pressure falls along the capillary. :: 액이 빠지면서 압력이 떨어져요.
* The plasma proteins give the blood a lower water potential than the tissue fluid, so water returns at the venule end by osmosis. :: 단백질 때문에 피의 수분 퍼텐셜이 낮아 정맥 쪽에서 물이 돌아와요.
* The remaining fluid enters the lymph vessels and later returns to the blood. :: 남은 액은 림프관으로 들어갔다가 피로 돌아가요.
c Tissue fluid leaves by diffusion. ~ <b>높은 압력</b>이 밀어내는 거예요.
c Water comes back because the pressure is low. ~ 절반이에요. 단백질이 만든 수분 퍼텐셜 차이를 더하세요.
c Tissue fluid contains blood. ~ 적혈구와 큰 단백질은 거의 없어요.
#sy23 bi12 거르고 다시 거두는 콩팥
Q Explain how glucose is filtered from the blood and then completely reabsorbed in a healthy kidney. (6) :: 건강한 콩팥에서 포도당이 걸러졌다가 모두 재흡수되는 과정을 설명하세요.
k ultrafiltration, glomerulus, proximal convoluted tubule, co-transport, active transport
* The arteriole leaving the glomerulus is narrower than the one entering it, so the blood pressure there is high. :: 나가는 혈관이 더 좁아 사구체의 압력이 높아요.
* This forces small molecules, including glucose, through the basement membrane into the Bowman’s capsule. :: 작은 분자가 기저막을 지나 보먼주머니로 밀려나요.
* Large proteins and blood cells stay in the blood. :: 큰 단백질과 혈구는 남아요.
* In the proximal convoluted tubule, sodium ions are actively transported out of the epithelial cells into the blood. :: 근위 세뇨관의 세포가 Na⁺를 피 쪽으로 능동 수송해요.
* This creates a gradient, so sodium ions enter the cells from the tubule with glucose by co-transport. :: 농도 차이가 생겨 Na⁺가 포도당을 데리고 들어와요.
* Glucose then moves into the blood by facilitated diffusion, and microvilli provide a large surface area for this process. :: 포도당은 촉진 확산으로 피로 가고, 미세 융모가 넓이를 키워요.
c Glucose is too big to be filtered. ~ 포도당은 작아서 걸러져요. 단백질이 커서 남아요.
c It is reabsorbed by active transport. ~ 능동 수송은 Na⁺예요. 포도당은 <b>함께</b> 들어온다고 순서대로 쓰세요.
c The kidney cleans the blood. ~ 맞지만 시험에서는 초여과와 재흡수를 나눠 설명해요.
`);
add('p', 'bio', `
#sq6 bi1 주스 속 환원당의 양 재기
Q Describe how you would find the concentration of reducing sugar in a fruit juice by using a colorimeter. (6) :: 비색계로 과일 주스 속 환원당의 농도를 구하는 방법을 설명하세요.
k Benedict’s solution, serial dilution, calibration curve, absorbance, control variables
* I will make glucose solutions of known concentration by diluting a stock solution. :: 농도를 아는 포도당 용액을 묽혀서 여러 개 만들어요.
* I will heat equal volumes of each solution with the same excess volume of Benedict’s solution in a water bath at 90 °C for five minutes. :: 같은 부피와 넉넉한 베네딕트 용액으로 90°C에서 5분 데워요.
* I will remove the red precipitate by filtering, because it would block the light. :: 붉은 침전은 빛을 막으니 걸러요.
* I will measure the absorbance of the blue solution with a red filter, after using water as a blank. :: 물로 0을 맞추고, 빨간 필터로 남은 파란 용액의 흡광도를 재요.
* I will plot a calibration curve of absorbance against glucose concentration. :: 흡광도와 농도로 검정 곡선을 그려요.
* I will treat the juice in the same way and read its concentration from the curve, repeating three times to calculate a mean. :: 주스도 똑같이 하고 곡선에서 읽어요. 세 번 되풀이해 평균을 내요.
c Heat the juice with Benedict’s and look at the colour. ~ 있는지는 알지만 <b>얼마나</b>는 몰라요. 검정 곡선이 필요해요.
c More sugar gives a higher absorbance. ~ 거르고 남은 파란색을 재면 당이 많을수록 흡광도가 <b>낮아요</b>.
c I will keep everything the same. ~ 부피, 온도, 시간처럼 무엇인지 쓰세요.
`);
add('v', 'bio', `
#sw6 bi12 소변 검사 자료 읽기
Q The table shows substances in blood plasma, in filtrate and in urine. Explain the differences for each substance. (6) :: 혈장, 여과액, 소변의 물질이에요. 물질마다 차이가 나는 까닭을 설명하세요.
T Substance | Plasma / g dm⁻³ | Filtrate / g dm⁻³ | Urine / g dm⁻³ ; Protein | 72 | 0 | 0 ; Glucose | 0.9 | 0.9 | 0 ; Urea | 0.3 | 0.3 | 20
k ultrafiltration, reabsorption, basement membrane, collecting duct, urea
* There is no protein in the filtrate, because its molecules are too large to pass through the basement membrane. :: 단백질은 커서 기저막을 못 지나요.
* Glucose has the same concentration in the plasma and the filtrate, because it is small and is filtered freely. :: 포도당은 작아서 그대로 걸러져요.
* There is no glucose in the urine, because all of it is reabsorbed in the proximal convoluted tubule. :: 근위 세뇨관에서 모두 재흡수돼요.
* Urea is also filtered freely, so its concentration in the filtrate is 0.3 g dm⁻³. :: 요소도 그대로 걸러져요.
* In the urine it is about 67 times more concentrated, because most of the water is reabsorbed. :: 소변에서는 약 67배 진해요. 물이 대부분 재흡수되기 때문이에요.
* Only some of the urea is reabsorbed, so the rest is removed from the body. :: 요소는 일부만 재흡수되어 나머지는 밖으로 나가요.
c There is no protein because the kidney uses it. ~ 걸러지지 않은 거예요. 여과액의 0을 근거로 쓰세요.
c Urea increases because the kidney makes it. ~ 요소는 간에서 만들어요. <b>물이 줄어서</b> 진해진 거예요.
c Glucose is 0 in urine. ~ 표를 옮겨 쓴 거예요. 왜 0인지 까닭이 점수예요.
`);
/* ---------- 에세이 ---------- */
const z = (id, s, u, t, q, ko, k, i, A, B, c, f, g) => ESSAYS.push({ id, kind: 'e', s, u: u.split(' '), t, q, ko, k: k.split(', '), i, A: A.map(x => x.split('|')), B: B.map(x => x.split('|')), c, f, g }), es = (id, A2, B2, ...C) => { ESF[id] = { A2: A2.split(' | '), B2: B2.split(' | '), C: C.map(x => x.split(' ~ ')) }; }, cs = (id, t, ko, u) => { u = u.split(' ; '); if (u.length !== 3) throw new Error('cs ' + id); (CASES[id] = CASES[id] || []).push({ t, ko, u }); };
z('we23', 'econ', 'e11', '실업은 언제나 정부가 줄여야 할까', 'Discuss whether a government should always try to reduce unemployment.', '정부가 언제나 실업을 줄이려고 해야 하는지 논하세요.', 'frictional unemployment, structural unemployment, cyclical unemployment, inflation, opportunity cost',
 'Unemployment means that people who are able and willing to work cannot find a job. The best response depends on the type of unemployment and on the state of the economy.',
 ['High unemployment has serious costs.|높은 실업은 비용이 크다.', 'Workers without a job produce nothing, so the economy operates inside its PPF.|일이 없는 사람은 생산하지 않아 경제가 PPF 안쪽에 있다.', 'The government also collects less income tax and pays more benefits.|정부는 세금을 덜 걷고 수당을 더 낸다.', 'Reducing unemployment can therefore increase output and improve the budget at the same time.|그래서 실업을 줄이면 생산과 재정이 함께 나아진다.'],
 ['However, some unemployment is normal and even useful.|하지만 어느 정도의 실업은 정상이고 쓸모도 있다.', 'Frictional unemployment exists because workers need time to find a suitable job.|마찰적 실업은 맞는 일을 찾는 데 시간이 걸려 생긴다.', 'If they accept the first job, their skills may be wasted.|첫 일자리를 그냥 받으면 기술이 낭비될 수 있다.', 'A policy that aims for zero unemployment would therefore be very expensive and would not improve efficiency.|실업 0을 노리는 정책은 비싸고 효율도 높이지 못한다.'],
 'Overall, a government should reduce cyclical and structural unemployment, because they waste resources for a long time. However, it should not try to remove frictional unemployment, and it should be careful when inflation is already high.',
 ['People who are unemployed for a long time lose skills and confidence.|오래 쉬면 기술과 자신감을 잃어요'], ['More spending may cause demand-pull inflation when the economy is close to full employment.|완전 고용에 가까우면 물가만 올라요']);
z('we24', 'econ', 'e3 e2', '풍년이면 농부도 웃을까', 'Discuss whether a good harvest is always good for farmers.', '풍년이 언제나 농부에게 좋은지 논하세요.', 'price elasticity of demand, supply, total revenue, inelastic, equilibrium price',
 'A good harvest increases the supply of a crop. Its effect on the income of farmers depends mainly on the price elasticity of demand.',
 ['A good harvest can reduce the total revenue of farmers.|풍년은 농부의 총수입을 줄일 수 있다.', 'The supply curve shifts to the right, so the equilibrium price falls.|공급곡선이 오른쪽으로 가서 균형가격이 내려간다.', 'Demand for basic food is inelastic, because people do not eat much more when it is cheaper.|기본 식품은 싸져도 훨씬 더 먹지 않아 수요가 비탄력적이다.', 'The price therefore falls by a larger percentage than the quantity rises, and total revenue decreases.|값이 양보다 더 크게 떨어져 총수입이 준다.'],
 ['On the other hand, not every farmer loses.|반면 모든 농부가 손해를 보지는 않는다.', 'If only one region has a good harvest, it is too small to change the world price.|한 지역만 풍년이면 세계 가격을 바꾸기에는 작다.', 'Farmers in this region sell more at almost the same price.|그 지역 농부는 거의 같은 값에 더 많이 판다.', 'Their total revenue will therefore increase.|그래서 총수입이 는다.'],
 'In conclusion, a good harvest is not always good for farmers. If it happens everywhere and demand is inelastic, their income is likely to fall. If it is local, or if the crop can be stored, farmers may gain.',
 ['Harvesting and transporting a larger crop also costs more.|많이 거두면 거두고 나르는 비용도 늘어요'], ['Crops such as wheat can be stored and sold later at a higher price.|밀처럼 저장할 수 있으면 나중에 비싸게 팔 수 있어요']);
z('we25', 'econ', 'e12', '성장하면 모두 잘살게 될까', 'Evaluate the view that economic growth always improves living standards.', '경제 성장이 언제나 생활 수준을 높인다는 견해를 평가하세요.', 'economic growth, real GDP, living standards, inequality, external costs',
 'Economic growth is an increase in real GDP over time. It can improve living standards, but these also depend on health, the environment and how income is shared.',
 ['Growth can raise the material living standards of a population.|성장은 물질적 생활 수준을 높일 수 있다.', 'When output rises, firms need more workers, so employment and incomes increase.|생산이 늘면 고용과 소득이 는다.', 'The government collects more tax without raising tax rates.|세율을 올리지 않아도 세금이 더 걷힌다.', 'This revenue can pay for better hospitals and schools.|그 돈으로 병원과 학교를 좋게 할 수 있다.'],
 ['However, the benefits of growth may not reach everyone.|하지만 성장의 이득이 모두에게 가지 않을 수 있다.', 'If most of the extra income goes to the owners of capital, wages may hardly change.|늘어난 소득이 자본가에게 가면 임금은 거의 그대로다.', 'Real GDP per capita rises, but it is only an average.|1인당 실질 GDP는 늘지만 평균일 뿐이다.', 'The typical family may therefore feel no improvement.|그래서 보통 가정은 나아진 것을 못 느낄 수 있다.'],
 'Overall, growth makes higher living standards possible, especially in poor countries, but it does not guarantee them. The result depends on how the income is distributed and whether the external costs are controlled.',
 ['In low-income countries, growth can quickly reduce extreme poverty.|저소득국에서는 성장이 극심한 가난을 빨리 줄여요'], ['If the population grows faster than output, GDP per capita falls.|인구가 더 빨리 늘면 1인당은 줄어요']);
z('wb28', 'biz', 'b32', '친환경 포장으로 바꿀까', 'Discuss whether a snack manufacturer should replace its plastic packaging with a more sustainable material.', '과자 회사가 플라스틱 포장을 더 지속 가능한 재료로 바꿔야 하는지 논하세요.', 'sustainability, unit cost, brand image, stakeholders, competitive advantage',
 'Sustainable packaging uses materials that can be recycled or replaced. Changing it affects costs, customers and the image of the firm.',
 ['The change could improve the brand image of the manufacturer.|바꾸면 브랜드 이미지가 좋아질 수 있다.', 'Many customers worry about plastic waste and notice packaging in shops.|많은 손님이 플라스틱 쓰레기를 걱정하고 포장을 본다.', 'If competitors still use plastic, the firm can differentiate its product.|경쟁사가 아직 플라스틱을 쓰면 차별화할 수 있다.', 'Loyal customers may then accept a slightly higher price.|그러면 충성 고객은 조금 비싼 값도 받아들일 수 있다.'],
 ['However, sustainable materials are often more expensive.|하지만 지속 가능한 재료는 비싼 경우가 많다.', 'Higher variable costs reduce the contribution of each packet.|변동비가 늘면 한 봉지의 공헌이익이 준다.', 'Snacks are cheap products, and customers can easily choose another brand.|과자는 싸고 다른 상표로 바꾸기 쉽다.', 'If the firm raises its price, sales may therefore fall.|그래서 값을 올리면 덜 팔릴 수 있다.'],
 'Overall, the manufacturer should change its packaging in stages. It could begin with one product and measure the effect on sales and cost. A complete change is sensible if customers respond well or if new laws are likely.',
 ['Governments may introduce taxes on plastic, so an early change reduces future risk.|플라스틱 세금이 생길 수 있으니 미리 바꾸면 위험이 줄어요'], ['The new material must also keep the snacks fresh, or waste will increase.|새 재료가 과자를 신선하게 못 지키면 버리는 것이 늘어요']);
z('wb29', 'biz', 'b7', '재택근무가 의욕을 높일까', 'Evaluate whether allowing employees to work from home will increase their motivation.', '재택근무를 허용하면 직원의 동기가 높아지는지 평가하세요.', 'autonomy, Herzberg, Maslow, hygiene factors, labour turnover',
 'Motivation is the desire to work well. Theories by Herzberg and Maslow help to explain why working from home may motivate some employees more than others.',
 ['Working from home can give employees more autonomy.|재택근무는 직원에게 더 많은 자율을 준다.', 'They can decide how to organise their day and feel trusted by their manager.|하루를 스스로 짜고 상사가 믿어 준다고 느낀다.', 'Herzberg described responsibility as a motivator.|허츠버그는 책임을 동기 요인으로 봤다.', 'Employees may therefore work harder and stay longer with the firm.|그래서 더 열심히 일하고 오래 남을 수 있다.'],
 ['On the other hand, some employees may become less motivated.|반면 어떤 직원은 동기가 떨어질 수 있다.', 'Maslow argued that people have social needs, such as friendship and belonging.|매슬로는 우정과 소속감 같은 사회적 욕구가 있다고 했다.', 'At home they may feel isolated and receive less feedback.|집에서는 외롭고 피드백도 덜 받는다.', 'New employees may suffer most, because they do not know their colleagues yet.|동료를 아직 모르는 신입이 가장 힘들 수 있다.'],
 'In conclusion, working from home is likely to motivate experienced employees who want independence, but it is not suitable for everyone. A mixture of home and office days would probably meet both needs.',
 ['Employees save time and money on travel, which removes a cause of dissatisfaction.|출퇴근 시간과 돈이 줄어 불만의 원인이 없어져요'], ['The effect may be small if pay is unfair or managers are poor.|급여나 상사가 나쁘면 효과가 작아요']);
z('wb30', 'biz', 'b20', '중간상인 없이 직접 팔까', 'Discuss whether a small cosmetics brand should sell directly to customers instead of using retailers.', '작은 화장품 브랜드가 소매점 대신 손님에게 직접 팔아야 하는지 논하세요.', 'distribution channel, intermediary, profit margin, retailer, brand awareness',
 'A distribution channel is the route from a producer to its customers. A direct channel has no intermediary, while an indirect channel uses retailers or wholesalers.',
 ['Selling directly can increase the profit margin on each product.|직접 팔면 상품마다 이윤폭이 커질 수 있다.', 'A retailer buys at a lower price and adds its own margin.|소매점은 싸게 사서 자기 몫을 붙인다.', 'If the brand sells on its own website, it keeps this margin.|자기 웹사이트에서 팔면 그 몫을 가져온다.', 'The extra profit could then be used for product development.|늘어난 이윤을 제품 개발에 쓸 수 있다.'],
 ['However, a small brand may lose access to many customers.|하지만 작은 브랜드는 많은 손님을 만날 기회를 잃을 수 있다.', 'Large retailers already have thousands of visitors every day.|큰 소매점에는 이미 날마다 수천 명이 온다.', 'Customers often want to test cosmetics before they buy an unknown brand.|손님은 모르는 화장품을 써 보고 사고 싶어 한다.', 'Without shops, the brand must spend more on promotion to become known.|가게가 없으면 알리는 데 더 많이 써야 한다.'],
 'Overall, the brand should probably use both channels at first. Retailers can create brand awareness, while the website gives higher margins and customer data. It can move towards direct sales when enough customers know the brand.',
 ['The brand also collects data about its customers and can offer them suitable products.|손님 자료가 쌓여 맞는 제품을 권할 수 있어요'], ['It must pay for storage, delivery and returns by itself.|보관, 배송, 반품을 스스로 해야 해요']);
es('we23', 'Long-term unemployment also creates social costs. | People may lose skills, confidence and contact with employers. | It then becomes harder for them to find work, even when the economy recovers. | Early action, such as training, can prevent this problem.', 'There may also be a conflict with price stability. | If the economy is close to full employment, higher government spending mainly increases prices. | The spending also has an opportunity cost, such as less investment in healthcare. | The government must therefore compare the benefits with these costs.',
 'Unemployment is when people do not work. ~ 학생과 은퇴한 사람은 빼야 해요. 일할 뜻과 능력이 있는데 못 구한 사람이에요.', 'It is bad because people have no money. ~ 개인의 문제만 봤어요. 생산, 세금, 수당으로 경제 전체를 말하세요.', 'The government should make jobs. ~ 어떤 실업에 어떤 정책인지 맞춰야 해요. 구조적 실업이면 재교육이에요.', 'Some unemployment is not bad. ~ 맞아요. 마찰적 실업이라는 이름과 까닭을 쓰세요.', 'So the government should always reduce it. ~ 질문의 always를 따져야 해요. 종류와 경기에 따라 나누세요.');
es('we24', 'The cost side can make this problem worse. | A larger crop needs more workers, more storage and more transport. | Total cost therefore rises at the same time as total revenue falls. | Small farmers with little savings may even leave the market.', 'Farmers can also protect themselves from a low price. | Some crops can be stored and sold when supply is lower. | Others can be exported or used to make processed food, for which demand is more elastic. | A government may also buy part of the crop to support the price.',
 'A good harvest means more food, so farmers earn more money. ~ 값이 어떻게 되는지를 빠뜨렸어요. 총수입 = 값 × 양이에요.', 'Supply increases and price falls. ~ 좋아요. 이제 얼마나 떨어지는지 PED로 이으세요.', 'Demand is inelastic because food is important. ~ 필수품이고 대체재가 적다는 까닭까지 쓰면 완전해요.', 'Farmers can sell the food later. ~ 저장할 수 있는 작물만 그래요. 밀과 딸기를 견주어 보세요.', 'It depends on the farmer. ~ 무엇에 달렸는지 쓰세요. PED, 지역, 저장이에요.');
es('we25', 'Growth can also increase choice and opportunity. | Higher incomes allow families to spend more on education, travel and leisure. | New industries create jobs that need different skills. | Children may therefore have a better life than their parents.', 'In addition, growth can create external costs. | Factories and traffic produce pollution, which damages health. | People may also work longer hours and have less time for their families. | These costs are not included in real GDP, so living standards may rise by less than the figures suggest.',
 'Economic growth is when the economy is good. ~ 실질 GDP가 시간이 지나며 느는 것이라고 정의하세요.', 'People have more money, so they are happy. ~ 누가 더 버는지 따지세요. 평균과 분배는 달라요.', 'Growth causes pollution. ~ 외부비용이라는 말을 쓰고 GDP에 안 들어간다고 이으세요.', 'Poor countries need growth. ~ 왜 부유한 나라보다 효과가 큰지 까닭을 쓰세요.', 'In conclusion, growth is good and bad. ~ 어떤 조건에서 좋은지 정하세요. 분배와 환경이에요.');
es('wb28', 'Retailers and investors may also support the decision. | Large supermarkets increasingly ask suppliers to reduce plastic. | A manufacturer that changes early may win or keep these contracts. | It also avoids sudden costs if the government bans some materials.', 'There may also be practical problems. | New machines may be needed, which requires capital. | If the paper packet does not protect the food, more snacks will be wasted. | Critics may then say that the change is only marketing and not really sustainable.',
 'Sustainable means good for nature. ~ 앞으로도 계속할 수 있게 자원을 쓴다는 뜻까지 쓰세요.', 'Customers like it, so sales increase. ~ 과자를 살 때 정말 그런지 의심하세요. 값에 민감한 손님도 많아요.', 'It costs more. ~ 한 봉지의 공헌이익이 얼마나 주는지로 이으세요.', 'The company should do it because it is the right thing. ~ 윤리만으로는 부족해요. 회사의 이득과 위험도 견주세요.', 'It should change all products now. ~ 위험이 커요. 하나로 시험해 보라는 조건이 더 설득력 있어요.');
es('wb29', 'Working from home can also remove some causes of dissatisfaction. | Employees spend less time and money on travel. | Parents can combine work and family life more easily. | Herzberg would call these hygiene factors, so they reduce complaints, although they may not motivate people by themselves.', 'The type of job is also important. | A programmer can work alone, but a nurse or a shop assistant cannot. | If only some employees receive this benefit, the others may feel that they are treated unfairly. | This could reduce motivation in the firm as a whole.',
 'People like staying at home. ~ 좋아하는 것과 동기는 달라요. 자율과 책임이라는 이론으로 설명하세요.', 'Herzberg says that it is a motivator. ~ 무엇이 동기 요인인지 정확히 쓰세요. 책임은 동기 요인, 근무 조건은 위생 요인이에요.', 'They can sleep more. ~ 출퇴근 시간이 줄어 불만이 준다고 고쳐 쓰세요.', 'Some people are lonely. ~ 매슬로의 사회적 욕구와 이으면 분석이 돼요.', 'So companies should allow it. ~ 어떤 직무, 어떤 직원인지 조건을 달아야 평가 점수를 받아요.');
es('wb30', 'A direct channel also gives the brand more control. | It can decide the price, the design of the website and the service. | It also receives data about what each customer buys. | This information helps the brand to develop products and send personal offers.', 'The costs of direct selling are also easy to underestimate. | The brand must store products, deliver small orders and deal with returns. | A retailer spreads these costs over thousands of products. | The higher margin may therefore disappear when sales are low.',
 'Direct selling means there is no shop. ~ 중간상인이 없다는 뜻이에요. 자기 가게에서 파는 것도 직접 판매예요.', 'The brand gets more money. ~ 소매점의 몫을 가져오는 대신 무슨 비용이 생기는지도 쓰세요.', 'Everybody buys online today. ~ 화장품은 발라 보고 사는 손님도 많아요. 제품의 특성을 따지세요.', 'Retailers are expensive. ~ 그 대신 무엇을 주는지(손님, 인지도) 견주세요.', 'The brand should use both. ~ 좋은 결론이에요. 어떤 순서로, 왜인지 한 문장을 더하세요.');
add('t', 'econ', `
#wt23 e11 실업의 종류
Q Explain the difference between frictional, structural and cyclical unemployment. (10) :: 마찰적, 구조적, 경기적 실업의 차이를 설명하세요.
k frictional, structural, cyclical, aggregate demand, skills
* Unemployed people are able and willing to work and are looking for a job, but do not have one. :: 뜻: 일할 뜻과 능력이 있는데 일이 없는 사람이에요.
* Frictional unemployment is short-term and happens while people move from one job to another. :: 마찰적: 일자리를 옮기는 동안 잠깐 생겨요.
* Structural unemployment happens when industries decline or technology changes, so workers no longer have the skills that firms need. :: 구조적: 산업이 바뀌어 기술이 안 맞아요.
* Cyclical unemployment is caused by a fall in aggregate demand, because firms need fewer workers when they produce less. :: 경기적: 총수요가 줄어 생산과 고용이 줄어요.
* The types need different solutions, such as job information, retraining and higher aggregate demand. :: 해법: 종류마다 달라요.
c Frictional unemployment is when people are lazy. ~ 게으름이 아니에요. 새 일을 찾는 데 걸리는 <b>시간</b>이에요.
c Structural and cyclical are both when there are no jobs. ~ 까닭이 달라요. 기술이 안 맞는 것과 총수요가 준 것이에요.
c Cyclical means it happens every year. ~ 그건 계절적 실업이에요. 경기 순환과 이으세요.
#wt24 e3,e2 풍년과 총수입 그래프
Q Explain, with the help of a diagram, how a good harvest can reduce the total revenue of farmers. (10) :: 풍년이 농부의 총수입을 줄일 수 있는 까닭을 그래프와 함께 설명하세요.
k supply, inelastic demand, equilibrium price, total revenue, percentage change
* A good harvest increases supply, so the supply curve shifts to the right. :: 공급: 곡선이 오른쪽으로 가요.
* There is excess supply at the original price, so the price falls to a new equilibrium. :: 가격: 초과 공급이 생겨 내려가요.
* Demand for basic food is price inelastic, because it is a necessity and has few substitutes. :: 수요: 필수품이라 비탄력적이에요.
* The price therefore falls by a larger percentage than the quantity demanded rises. :: 비교: 값이 양보다 더 크게 바뀌어요.
* Total revenue is price multiplied by quantity, so the new rectangle P₂ × Q₂ is smaller than P₁ × Q₁. :: 총수입: 새 직사각형이 더 작아요.
c Farmers sell more, so revenue goes up. ~ 값이 떨어진 것을 빼먹었어요. 두 직사각형을 견주세요.
c Demand is inelastic, so nobody buys more. ~ 조금은 더 사요. <b>비율이 더 작다</b>고 써야 해요.
c The demand curve moves to the right. ~ 수요는 그대로예요. 곡선 <b>위를 따라</b> 움직여요.
#wt25 e12 장기 성장의 원인
Q Explain the main causes of long-run economic growth. (10) :: 장기 경제 성장의 주된 원인을 설명하세요.
k productive capacity, investment, human capital, productivity, LRAS
* Long-run growth is an increase in the productive capacity of an economy, shown by a rightward shift of LRAS or the PPF. :: 뜻: 생산 능력이 커지는 거예요.
* Investment in machines and infrastructure increases the amount of capital per worker, so productivity rises. :: 투자: 한 사람이 쓰는 자본이 늘어요.
* Education and training improve human capital, so workers can do more complex tasks. :: 교육: 인적 자본이 좋아져요.
* New technology allows firms to produce more output with the same inputs. :: 기술: 같은 자원으로 더 만들어요.
* A larger labour force, for example because of immigration or later retirement, also increases capacity. :: 노동력: 일하는 사람이 늘어요.
c Growth happens when people spend more. ~ 그건 단기 성장이에요. 장기는 <b>생산 능력</b>이에요.
c Education is good for the economy. ~ 교육 → 인적 자본 → 생산성으로 이으세요.
c The AD curve shifts right. ~ 장기 성장은 LRAS나 PPF를 옮겨야 해요.
`);
cs('we23', 'In Tarnia, unemployment is {1:4%|5%} and there are {1:210,000|260,000} empty jobs. Most of the unemployed find work within {six|eight} weeks. Inflation has risen from 2% to {2:6%|7%}. The opposition wants to spend {£2bn|£3bn} on new public jobs.', '타르니아의 실업은 낮고 빈 일자리도 많아요. 물가는 오르고 있어요.', '몇 주면 일을 찾으니 마찰적 실업이라고 판단해요 ; 물가가 오르는 중이라 지출을 늘리면 더 오른다고 이어요 ; 돈의 기회비용을 대고 그대로 두라고 결론지어요');
cs('we23', 'A shipyard in the town of Portmere closed {two|three} years ago, and unemployment there is still {1:17%|21%}, compared with 5% in the rest of the country. {1:60%|65%} of the unemployed were welders. New jobs in the region are mainly in {health care|software}.', '조선소가 문 닫은 도시의 실업이 몇 년째 높아요. 새 일자리는 다른 기술이 필요해요.', '기술이 안 맞으니 구조적 실업이라고 써요 ; 지역과 전국의 비율을 견주어 심각함을 보여요 ; 총수요 정책보다 재교육과 이주 지원을 추천해요');
cs('we24', 'After perfect weather, potato farmers in Lorvia harvested {1:20%|25%} more than last year. The price of potatoes fell by {1:38%|45%}. Farmers must also pay {£15|£20} a tonne for storage. Potatoes can be kept for only a few months.', '감자가 풍년인데 값이 훨씬 크게 떨어졌어요.', '양과 값의 변화율로 탄력성이 1보다 작다고 계산해요 ; (1 + 늘어난 비율) × (1 − 떨어진 비율)로 총수입이 몇 배가 됐는지 구해요 ; 보관비와 짧은 기간 때문에 기다리기도 어렵다고 써요');
cs('we24', 'The {coffee|cocoa} farmers of a small island had their best harvest in ten years and sold {1:30%|40%} more. The island produces less than 1% of the world supply, and the world price stayed at about {$3,000|$3,400} a tonne.', '작은 섬만 풍년이고 세계 가격은 그대로예요.', '세계 공급의 1%도 안 돼 가격을 못 바꾼다고 써요 ; 총수입이 판 양만큼 늘었다고 계산해요 ; 모두 풍년인 때와 견주어 always에 답해요');
cs('we25', 'Real GDP in Zandor has grown by {1:7%|8%} a year for ten years, and the share of people in extreme poverty has fallen from {1:34%|41%} to {1:9%|12%}. However, air pollution in the capital is {four|five} times the safe level.', '잔도르는 빠르게 성장해 가난이 크게 줄었지만 공기가 나빠졌어요.', '가난의 비율이 준 것을 가장 센 근거로 써요 ; 오염은 GDP에 안 잡히는 외부비용이에요 ; 저소득국에서는 이득이 더 크지만 규제가 필요하다고 판단해요');
cs('we25', 'In the rich country of Westmark, real GDP per capita rose by {1:18%|22%} in ten years, but the income of a typical family rose by only {1:2%|3%}. House prices rose by {1:55%|70%}, and people work {two|three} hours a week more than before.', '웨스트마크는 1인당 GDP가 늘었지만 보통 가정은 거의 그대로예요.', '평균과 보통 가정의 차이로 분배를 말해요 ; 집값을 넣어 실제 생활은 나빠졌을 수도 있다고 써요 ; 늘어난 근무 시간을 여가의 손실로 써요');
cs('wb28', 'CrispCo sells {1:40|50} million packets a year at £1.00 each. A plastic packet costs {2:3p|4p}, and a paper packet costs {2:7p|9p}. In a survey, {1:64%|71%} of customers said that they would pay more for paper, but in a one-month test at £1.05 sales fell by {3:6%|8%}.', '과자 회사의 포장값과 설문, 시험 결과예요. 말과 행동이 달라요.', '늘어나는 포장비를 한 해 전체로 계산해요 ; 설문과 시험 판매가 다르다고 짚어 자료를 평가해요 ; 값을 안 올리고 한 제품만 바꾸는 것처럼 조건을 달아요');
cs('wb28', 'A supermarket chain buys {1:35%|45%} of the snacks made by Nuttly. It has announced that it will stop selling products in plastic packets in {two|three} years. New packing machines would cost Nuttly {1:£1.8m|£2.4m}. Its profit last year was {1:£2.1m|£2.9m}.', '가장 큰 손님인 슈퍼가 플라스틱 포장을 안 받겠다고 해요.', '매출의 큰 부분을 잃을 위험을 먼저 써요 ; 기계값을 한 해 이윤과 견주어요 ; 남은 기간 동안 나눠서 투자하라고 추천해요');
cs('wb29', 'A software firm let its {1:120|150} staff work at home for a year. Labour turnover fell from {1:22%|26%} to {1:13%|15%}. However, {1:58%|63%} of employees who joined during the year said that they did not feel part of the team, and only {three|four} new ideas came from staff, compared with 19 the year before.', '소프트웨어 회사의 재택근무 1년 결과예요. 이직은 줄었지만 신입은 외롭다고 해요.', '이직률이 준 것을 동기의 근거로 쓰되 다른 까닭도 의심해요 ; 신입의 비율을 매슬로의 사회적 욕구와 이어요 ; 신입은 사무실, 경력은 재택으로 나누자고 추천해요');
cs('wb29', 'An insurance company has {200|240} office staff and {1:90|110} staff in its call centre. It plans to let only the office staff work at home on {two|three} days a week. A manager also wants software that takes a picture of each screen every {five|ten} minutes.', '사무직만 재택을 허용하고 화면을 감시하려고 해요.', '일부만 혜택을 받아 불공평하다고 느낀다고 써요 ; 화면 감시는 자율을 없애 동기 효과를 지운다고 써요 ; 결과로 평가하는 방법을 제안해요');
cs('wb30', 'Lumi, a new skincare brand, sells a cream to shops for {1:£9|£10}, and the shops sell it for {1:£18|£20}. The cream costs £4 to make. On its own website Lumi would charge {1:£16|£18}, but delivery and returns cost {1:£5|£6} for each order. The website has {900|1,200} visitors a month.', '새 화장품 브랜드의 두 가지 판매 방법이에요. 웹사이트는 비싸게 팔지만 배송비가 들어요.', '두 방법의 한 개당 이윤을 계산해 견주어요 ; 방문자 수가 적어 전체 이윤은 작다고 써요 ; 가게로 이름을 알리고 웹사이트를 키우자고 추천해요');
cs('wb30', 'A soap brand sells {1:75%|80%} of its products through one large retailer. The retailer now asks for a {2:12%|15%} lower price. The brand has {1:45,000|60,000} followers on social media, and {two thirds|half} of its customers buy again within three months.', '비누 브랜드가 큰 소매점 하나에 기대고 있는데 값을 깎으라고 해요.', '한 곳에 기대면 협상력이 약하다고 써요 ; 팔로워와 재구매로 직접 팔 힘이 있다고 써요 ; 한꺼번에 끊지 말고 비중을 조금씩 줄이라고 조건을 달아요');
/* 경영 네 편 더 */
z('wb31', 'biz', 'b19', '유명인에게 광고를 맡길까', 'Discuss whether a small sportswear brand should pay a famous influencer to promote its products.', '작은 운동복 브랜드가 유명한 인플루언서에게 돈을 주고 광고해야 하는지 논하세요.', 'promotion, target market, brand awareness, budget, sales promotion',
 'Promotion informs customers about a product and persuades them to buy it. An influencer is a person with many followers on social media who recommends products for payment.',
 ['An influencer can create brand awareness quickly.|인플루언서는 브랜드를 빨리 알릴 수 있다.', 'The followers already trust this person and see the posts every day.|팔로워는 그 사람을 이미 믿고 날마다 글을 본다.', 'If the influencer is interested in sport, the message reaches the right target market.|운동을 좋아하는 사람이면 맞는 손님에게 닿는다.', 'The brand therefore wastes less money than with general advertising.|그래서 일반 광고보다 낭비가 적다.'],
 ['However, this method can use a large part of a small budget.|하지만 작은 예산의 큰 부분을 쓸 수 있다.', 'Famous influencers charge high fees, and sales are not guaranteed.|유명한 사람은 비싸고 판매는 보장되지 않는다.', 'Followers may like the post but never visit the shop.|좋아요만 누르고 가게에는 안 올 수 있다.', 'The brand would then have no money for other types of promotion.|그러면 다른 광고에 쓸 돈이 없다.'],
 'Overall, the brand should not spend its whole budget on one famous person. Several smaller influencers with interested followers would be cheaper and less risky, and the brand could measure the results with discount codes.',
 ['Sales can be measured by giving each influencer a different discount code.|할인 코드로 효과를 잴 수 있어요'], ['If the influencer behaves badly, the image of the brand also suffers.|그 사람이 문제를 일으키면 브랜드도 다쳐요']);
z('wb32', 'biz', 'b18', '새 제품이냐 원래 제품이냐', 'Discuss whether a biscuit company should launch a new product or improve its existing one.', '과자 회사가 새 제품을 내야 하는지, 원래 제품을 고쳐야 하는지 논하세요.', 'product life cycle, extension strategy, cannibalisation, research and development, product portfolio',
 'A product passes through the stages of launch, growth, maturity and decline. A firm can respond with a new product or with an extension strategy for the present one.',
 ['A new product can protect the future of the company.|새 제품은 회사의 미래를 지킬 수 있다.', 'Sales of a mature product will eventually decline.|성숙한 제품의 판매는 언젠가 준다.', 'A new biscuit in the growth stage can replace this lost revenue.|성장기의 새 과자가 줄어든 매출을 메운다.', 'The company also depends less on a single product.|한 제품에 덜 기대게 된다.'],
 ['However, most new products are expensive and risky.|하지만 새 제품은 대개 비싸고 위험하다.', 'The company must pay for research, testing and advertising before it sells anything.|팔기 전에 연구, 시험, 광고에 돈을 써야 한다.', 'The new biscuit may also take customers from the old one.|새 과자가 옛 과자의 손님을 빼앗을 수도 있다.', 'Total sales might then hardly change.|그러면 전체 판매는 거의 그대로다.'],
 'Overall, the decision depends on the stage of the life cycle. If sales are only slowing, a new flavour or package is cheaper and quicker. If they have fallen for several years, the company needs a new product.',
 ['A new product can attract a different market segment.|새 제품은 다른 손님층을 데려올 수 있어요'], ['Customers already know the present brand, so a new size or flavour needs less promotion.|이미 아는 브랜드라 새 맛은 광고가 덜 필요해요']);
z('wb33', 'biz', 'b28', '공급처는 하나면 될까', 'Evaluate whether a restaurant should buy all its ingredients from a single supplier.', '식당이 모든 재료를 한 공급처에서 사야 하는지 평가하세요.', 'supplier, bulk buying, supply chain, reliability, bargaining power',
 'A supplier provides the materials that a business needs. The choice of suppliers affects the cost, the quality and the reliability of the restaurant.',
 ['Using one supplier can reduce the cost of ingredients.|한 곳만 쓰면 재료비가 줄 수 있다.', 'The restaurant places larger orders, so it can ask for a bulk discount.|주문이 커져 대량 할인을 받을 수 있다.', 'It also saves time, because there is only one delivery and one bill.|배달과 계산서가 하나라 시간도 아낀다.', 'Lower costs increase the profit on each meal.|비용이 줄면 한 끼의 이익이 는다.'],
 ['On the other hand, the restaurant takes a serious risk.|반면 식당은 큰 위험을 진다.', 'If the supplier has a problem, no ingredients arrive at all.|공급처에 문제가 생기면 재료가 하나도 안 온다.', 'The restaurant would have to close or buy at high prices in a supermarket.|문을 닫거나 슈퍼에서 비싸게 사야 한다.', 'Customers may be disappointed and choose a competitor next time.|손님이 실망해 다음에는 다른 곳에 갈 수 있다.'],
 'In conclusion, one main supplier is efficient, but complete dependence is dangerous. The restaurant should use a main supplier for most orders and keep a second one for important fresh ingredients.',
 ['A long relationship can lead to better quality and flexible payment.|오래 거래하면 품질과 결제 조건이 좋아져요'], ['Without competition, the supplier may raise its prices.|경쟁이 없으면 공급처가 값을 올릴 수 있어요']);
z('wb34', 'biz', 'b33 b29', '사람 대신 인공지능이 답하면', 'Discuss whether a travel company should replace its customer service staff with an artificial intelligence (AI) system.', '여행사가 고객 상담 직원을 인공지능으로 바꿔야 하는지 논하세요.', 'innovation, labour costs, customer service, redundancy, productivity',
 'Process innovation means using new methods to provide a product or service. An AI system can answer questions from customers automatically and at any time.',
 ['An AI system could reduce the costs of the company.|인공지능은 회사의 비용을 줄일 수 있다.', 'It can answer thousands of simple questions at the same time.|간단한 질문 수천 개에 한꺼번에 답한다.', 'Fewer employees are needed, so labour costs fall.|직원이 덜 필요해 인건비가 준다.', 'The company could then offer lower prices and become more competitive.|그러면 값을 낮춰 경쟁력을 키울 수 있다.'],
 ['However, the quality of service may fall.|하지만 서비스의 질이 떨어질 수 있다.', 'A customer whose flight is cancelled has an unusual and urgent problem.|비행기가 취소된 손님의 문제는 특별하고 급하다.', 'The system may not understand the situation or show any sympathy.|시스템은 상황을 이해하거나 공감하지 못할 수 있다.', 'The customer may complain online and never use the company again.|손님은 인터넷에 불평하고 다시 안 올 수 있다.'],
 'Overall, the company should not replace all its staff. AI is suitable for simple questions, while trained employees should deal with difficult cases. This combination reduces costs and protects the reputation of the company.',
 ['Customers in other time zones receive an answer at night.|시차가 있는 손님도 밤에 답을 받아요'], ['Redundancy payments are expensive, and the remaining staff may lose motivation.|해고 비용이 들고 남은 직원의 의욕이 떨어질 수 있어요']);
es('wb31', 'The brand can also use the content in other places. | Photos and videos from the influencer can appear on its website and in its shop. | A small firm could not easily produce material of this quality. | The benefit may therefore continue after the first post.', 'There is also a risk to the image of the brand. | The influencer may advertise many other products at the same time. | Followers may then think that the recommendation is not honest. | If this person behaves badly, the brand is connected with the problem.',
 'Influencers are famous, so many people will buy. ~ 팔로워가 많은 것과 사는 것은 달라요. 표적 시장이 맞는지 따지세요.', 'It is expensive. ~ 예산에서 얼마나 되는지, 그래서 무엇을 못 하는지 이으세요.', 'Everybody uses social media. ~ 이 브랜드의 손님이 쓰는지가 중요해요.', 'The brand will become popular. ~ 인지도 → 방문 → 구매로 단계를 나눠 쓰세요.', 'I think it is a good idea. ~ 어떤 인플루언서를, 어떤 조건에서인지 정하세요.');
es('wb32', 'New products can also improve the image of the company. | Shops prefer brands that offer something different each year. | They may give the company more space on their shelves. | This also helps the sales of the older biscuits.', 'Improving the present product is often cheaper. | Customers already know and trust the brand. | A new flavour, size or package can start a new period of growth. | The company keeps its factory and suppliers, so the change is quick.',
 'New products are exciting. ~ 회사에 왜 이득인지 쓰세요. 수명 주기에서 쇠퇴기를 대비한다고 이으면 좋아요.', 'The old product is in decline. ~ 어떻게 아는지 판매 자료로 말하세요.', 'It costs a lot of money. ~ 무엇에 드는지(연구, 시험, 광고)와 언제 돌려받는지 쓰세요.', 'Customers will buy both. ~ 서로 손님을 빼앗을 수 있어요(cannibalisation).', 'The company should do both. ~ 돈이 모자라면 무엇이 먼저인지 정해야 평가예요.');
es('wb33', 'A close relationship can also improve quality. | The supplier learns exactly what the restaurant needs. | It may offer the best products first, or accept later payment. | This helps the cash flow of a small restaurant.', 'The supplier may also become too powerful. | If it knows that the restaurant has no alternative, it can raise its prices. | One company is also unlikely to be the best for fish, vegetables and wine. | The quality of some meals could therefore fall.',
 'One supplier is easier. ~ 왜 쉬운지(배달, 계산서, 협상)와 그래서 줄어드는 비용을 쓰세요.', 'The restaurant gets discounts. ~ 대량 구매라서라는 까닭을 붙이세요.', 'If the supplier stops, it is bad. ~ 식당에 생기는 일을 순서대로 쓰세요. 재료 없음 → 문 닫음 → 평판.', 'Many suppliers are better. ~ 그러면 할인과 시간을 잃어요. 양쪽을 견주세요.', 'In conclusion, it depends. ~ 무엇에 달렸는지 쓰세요. 신선 재료인지, 공급처를 믿을 수 있는지예요.');
es('wb34', 'The system also collects useful information. | It records which questions customers ask most often. | Managers can use these data to improve the website and the holidays. | Productivity may increase, because staff no longer repeat the same answers.', 'Replacing people also has costs inside the company. | Redundancy payments and new software require a large amount of money. | The remaining employees may fear for their own jobs. | Their motivation could fall, and experienced staff may leave.',
 'AI is modern, so the company should use it. ~ 새롭다는 것은 까닭이 아니에요. 비용과 서비스에 어떤 변화가 있는지 쓰세요.', 'AI does not need a salary. ~ 좋아요. 대신 드는 소프트웨어와 관리 비용도 견주세요.', 'People like to talk to people. ~ 어떤 질문일 때 그런지 나누세요. 간단한 질문과 취소된 비행기는 달라요.', 'Many people will lose their jobs. ~ 회사에 돌아오는 영향(해고 비용, 의욕, 평판)으로 이으세요.', 'The company should use AI for everything. ~ 위험이 커요. 어려운 문의는 사람에게 넘기는 조건을 다세요.');
cs('wb31', 'RunWild has a promotion budget of {1:£12,000|£15,000} for the year. A famous footballer with {2|3} million followers asks for {1:£10,000|£12,500} for two posts. Five local runners with about {1:9,000|12,000} followers each ask for £400 each. RunWild sells only in the UK, and {60%|70%} of the footballer’s followers live abroad.', '한 해 예산의 대부분을 유명 선수 한 명에게 쓸지, 동네 달리기 선수 다섯 명에게 쓸지예요.', '예산의 몇 %인지 계산해요 ; 해외 팔로워를 빼고 실제 표적 시장의 크기를 견주어요 ; 다섯 명에게 먼저 시험하고 할인 코드로 재자고 추천해요');
cs('wb31', 'A yoga clothing brand paid an influencer {1:£3,000|£4,000} last year. Visits to its website rose by {1:180%|220%} in one week, but only {2:1.5%|2%} of the visitors bought something. Regular customers buy {three|four} times a year and usually hear about the brand from friends.', '인플루언서 덕분에 방문은 크게 늘었지만 산 사람은 적어요.', '방문과 구매를 나눠 효과를 평가해요 ; 단골이 친구에게 듣는다는 점에서 추천 할인을 대안으로 들어요 ; 인지도가 목적이면 성공이라고 조건을 나눠요');
cs('wb32', 'Sales of the ButterRing biscuit were {1:£8.0m|£9.0m} three years ago, {1:£7.9m|£8.8m} last year and {1:£7.6m|£8.5m} this year. A new healthy biscuit would cost {£1.2m|£1.5m} to develop. A new package for ButterRing would cost {£150,000|£200,000}.', '판매가 조금씩 줄고 있어요. 새 제품과 새 포장의 비용이 크게 달라요.', '줄어든 비율을 계산해 성숙기인지 쇠퇴기인지 판단해요 ; 비용이 몇 배인지 견주어요 ; 먼저 포장을 바꾸고 결과에 따라 개발하자고 추천해요');
cs('wb32', 'A biscuit company makes {1:85%|90%} of its revenue from one chocolate biscuit. {Doctors|Schools} advise children to eat less sugar, and the market for low-sugar snacks grows by {2:12%|15%} a year. When the company tested a low-sugar biscuit, {1:40%|45%} of the buyers were customers who normally buy the chocolate one.', '매출 대부분이 초콜릿 과자 하나예요. 저당 시장이 크고 있지만 새 과자가 원래 손님을 빼앗아요.', '한 제품에 기대는 위험을 비율로 보여요 ; 성장하는 시장을 새 제품의 근거로 써요 ; 빼앗는 손님을 빼도 나머지는 새 손님이라고 계산해요');
cs('wb33', 'The Olive Tree buys everything from FreshCo and receives a discount of {1:12%|15%} on its {£9,000|£11,000} monthly bill. In {January|July} a FreshCo lorry broke down, and the restaurant closed for {two|three} days and lost about {£4,500|£6,000} of sales.', '한 공급처에서 할인을 받지만 트럭이 고장 나 문을 닫았어요.', '한 해 동안 아낀 돈을 계산해요 ; 사흘 동안 잃은 매출과 견주어요 ; 평판의 손해는 숫자보다 클 수 있다고 덧붙여요');
cs('wb33', 'A seafood restaurant uses {six|seven} different suppliers. The manager spends {ten|twelve} hours a week on orders and bills. One large supplier offers to deliver everything for {8%|10%} less, but its fish is frozen, and customers choose the restaurant because the fish is {fresh every morning|caught locally}.', '공급처가 많아 시간이 많이 들어요. 한 곳으로 줄이면 싸지만 생선이 냉동이에요.', '관리자의 시간을 비용으로 바꿔 봐요 ; 신선한 생선이 이 가게의 강점이라고 써요 ; 생선만 따로 사고 나머지는 합치자고 추천해요');
cs('wb34', 'SunTrips has {1:80|100} customer service employees who cost {1:£2.4m|£3.0m} a year. An AI system costs {£400,000|£500,000} a year and can answer {2:70%|75%} of the questions. In a test, {3:88%|91%} of customers with simple questions were satisfied, but only {3:22%|27%} of those with cancelled flights.', '인공지능은 싸고 간단한 질문에 잘 답하지만, 취소된 비행기 문제에는 약해요.', '비용 차이를 계산해요 ; 만족도를 질문의 종류로 나눠 견주어요 ; 답하지 못하는 비율만큼 직원을 남기자고 추천해요');
cs('wb34', 'A luxury travel company charges about {1:£6,000|£8,000} for a holiday. {1:65%|72%} of its customers are over 55, and they say that personal advice is the main reason for choosing the company. A competitor that changed to AI cut its prices by {5%|7%} but lost {one in five|one in six} customers in a year.', '고급 여행사의 손님은 사람이 직접 해 주는 조언 때문에 와요. 경쟁사는 인공지능으로 바꾸고 손님을 잃었어요.', '손님의 나이와 고른 까닭으로 표적 시장을 말해요 ; 경쟁사의 결과를 근거로 쓰되 다른 까닭도 있을 수 있다고 써요 ; 예약 확인처럼 보이지 않는 일에만 쓰자고 추천해요');
}

;
/* 실생활 문제. 한 문제에 상황이 서너 개 있고 r.k가 씨앗의 순서대로 고른다. 모의고사는 다시 낼 때 다음 상황의 씨앗을 준다 (app.js hsk)
   상황 끝의 한국어는 '한국어 뜻 보기'에 나온다 */
hvR = (f => seed => { const r = f(seed); r.k = L => L[(seed >>> 0) % L.length]; return r; })(hvR);
const RLK = Object.keys(HV);
{
const F = (a, b) => `<span class="fr"><i>${a}</i><i>${b}</i></span>`, n = (x, d = 2) => String(+(+x).toFixed(d)).replace('-', '−'), s3 = x => { const t = (+x).toPrecision(3); return (/e/.test(t) ? String(+t) : t).replace('-', '−'); }, D = Math.PI / 180, k3 = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ','), g2 = x => x % 1 ? x.toFixed(2) : k3(x), gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a), fr = (a, b) => { const g = gcd(a, b); return b / g === 1 ? n(a / g) : F(a / g, b / g); }, cap = t => t[0].toUpperCase() + t.slice(1);
const P = (u, q, ko, ...c) => ({ u, q, ko, c: c.map(([a, b]) => [1, a, b]) }), H = (s, t, q, ko, ...p) => ({ s, t, q, ko, p }), T = R => R[0].length > 4 ? T(R[0].map((_, i) => R.map(x => x[i]))) : `<table class="tt dt"><thead><tr>${R[0].map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${R.slice(1).map(r => `<tr>${r.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table>`;
const Phi = z => { const t = 1 / (1 + .2316419 * Math.abs(z)), p = Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI) * t * (.31938153 + t * (-.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return z > 0 ? 1 - p : p; }, C = (N, k) => { let o = 1; for (let i = 0; i < k; i++) o = o * (N - i) / (i + 1); return Math.round(o); };
Object.assign(HV, {
/* ---------- 수학 1학기 ---------- */
hm80: r => { const [who, unit, one, U2, ko] = r.k([['A taxi company', 'km', 'journey', 'kilometres', '택시'], ['A plumber', 'hours', 'job', 'hours', '배관공'], ['A T-shirt printer', 'shirts', 'order', 'shirts', '티셔츠 인쇄소'], ['A boat hire firm', 'hours', 'hire', 'hours', '보트 대여점']]), F0 = r.p([6, 8, 12, 15, 20]), p = r.p([3, 4, 5, 7]), d = r.p([1, 2]), a = r(4, 8), b = a + r(4, 9), x = F0 / d; return H('math', '기본요금과 추가 요금', `${who} charges a fixed fee of £F for every ${one}, and £p for each of the ${unit}. One customer paid £${F0 + p * a} for ${a} ${unit}. Another paid £${F0 + p * b} for ${b} ${unit}.`, `${ko}의 요금은 기본요금 F와 하나당 요금 p로 되어 있어요. 두 손님이 낸 돈이 나와 있어요.`, P('m1', 'Write down two equations and find the values of F and p.', '식 두 개를 세워 F와 p를 구하세요.', ['두 식', `F + ${a}p = ${F0 + p * a} and F + ${b}p = ${F0 + p * b}`], ['한 문자를 없앰', `${b - a}p = ${p * (b - a)}`], ['답', `p = ${p}, F = ${F0}`]), P('m2', `A rival has no fixed fee but charges £${p + d} for each of the ${unit}. Form and solve an inequality to find when the rival is cheaper.`, '경쟁사는 기본요금이 없어요. 경쟁사가 더 싼 때를 부등식으로 구하세요.', ['부등식', `${p + d}x < ${F0} + ${p}x`], ['답', `x < ${n(x, 1)}`]), P('m2', `State what your answer means for a customer.`, '이 답이 손님에게 뜻하는 것은?', ['문장으로', `The rival is cheaper for fewer than ${n(x, 1)} ${U2}.`])); },
hm81: r => { const [obj, bor, ko] = r.k([['A rectangular garden', 'a path', '정원 둘레의 길'], ['A photograph', 'a frame', '사진과 액자'], ['A swimming pool', 'a tiled area', '수영장 둘레의 타일'], ['A picture on a poster', 'a white margin', '포스터의 여백']]), u = /photo|picture/i.test(obj) ? 'cm' : 'm', a = r(6, 14), b = a + r(2, 6), x = r(1, 4), A = (a + 2 * x) * (b + 2 * x), c = A - a * b, s = (a + b) / 2, half = s % 1; return H('math', '둘레에 폭이 같은 테두리', `${obj} is ${b} ${u} long and ${a} ${u} wide. It is surrounded by ${bor} of constant width x ${u}. The total area of both together is ${A} ${u}².`, `${ko}: 테두리의 폭은 어디나 x예요. 테두리까지 합친 넓이가 나와 있어요.`, P('m1', `Show that 2x² + ${a + b}x − ${c / 2} = 0.`, '식을 보이세요.', ['전체 넓이', `(${b} + 2x)(${a} + 2x) = ${A}`], ['펼침', `4x² + ${2 * (a + b)}x + ${a * b} = ${A}`], ['정리해서 닿음', `4x² + ${2 * (a + b)}x − ${c} = 0, then divide by 2.`]), P('m1', `Solve the equation and find the width.`, '방정식을 풀어 폭을 구하세요.', ['방법', `(x − ${x})(2x + ${a + b + 2 * x}) = 0, or the quadratic formula`], ['두 근', `x = ${x} or x = −${n((a + b + 2 * x) / 2, 1)}`], ['버리는 까닭', `A width cannot be negative, so x = ${x} ${u}.`])); },
hm82: r => { const [w, up, ko] = r.k([['A football is kicked', 'the ball', '찬 공'], ['A firework is launched', 'the firework', '폭죽'], ['A stone is thrown upwards from a cliff', 'the stone', '절벽에서 던진 돌'], ['A water rocket is fired', 'the rocket', '물 로켓']]), t1 = 1, t2 = r.p([2, 3, 4]), c = /cliff/.test(w) ? 20 : r.p([0, 1, 2]), u = 5 * (t1 + t2), hh = 5 * t1 * t2 + c; return H('math', '얼마 동안 그 높이 위에 있을까', `${w}. Its height, h metres, after t seconds is modelled by h = ${c ? c + ' + ' : ''}${u}t − 5t².`, `${ko}의 높이를 시간으로 나타낸 식이에요.`, P('m2', `Find the times for which ${up} is at least ${hh} m high.`, `높이가 ${hh} m 이상인 때는?`, ['부등식', `${c ? c + ' + ' : ''}${u}t − 5t² ≥ ${hh}`], ['정리', `t² − ${t1 + t2}t + ${t1 * t2} ≤ 0`], ['인수분해', `(t − 1)(t − ${t2}) ≤ 0`], ['범위', `1 ≤ t ≤ ${t2}`]), P('m5', 'By completing the square, find the maximum height.', '완전제곱식으로 가장 높은 높이를 구하세요.', ['완전제곱식', `h = ${n(c + 5 * ((1 + t2) / 2) ** 2)} − 5(t − ${n((1 + t2) / 2)})²`], ['답', `${n(c + 5 * ((1 + t2) / 2) ** 2)} m`]), P('m8', 'Give one reason why the real height may be different.', '실제 높이가 다를 수 있는 까닭 하나는?', ['까닭', 'The model ignores air resistance.'])); },
hm83: r => { const [w, un, tu, ko, why] = r.k([['The mass of caffeine in a student’s body', 'mg', 'hours', '몸속 카페인이', 'People remove caffeine at different rates.'], ['The mass of a pollutant in a lake', 'kg', 'days', '호수의 오염 물질이', 'More of the pollutant may enter the lake.'], ['The charge left in a phone that is not used', 'mAh', 'days', '안 쓰는 휴대폰의 남은 전기가', 'The phone may use more energy when apps update.'], ['The mass of a medicine in a dog’s blood', 'mg', 'hours', '개의 혈액 속 약이', 'The dog may be given another dose.']]), A = r.p([80, 120, 200, 360]), h = r.p([4, 5, 6, 8]), k = Math.LN2 / h, kr = +k.toFixed(3), f = r.p([10, 20, 25]), t = Math.log(100 / f) / k, tR = Math.log(100 / f) / kr, ans = s3(t) === s3(tR) ? `t = ${s3(t)} ${tu}` : `t = ${s3(t)} ${tu} (or ${s3(tR)} ${tu} using k = ${n(k, 3)})`; return H('math', '절반으로 줄어드는 데 걸리는 시간', `${w}, M ${un}, after t ${tu} is modelled by M = ${A}e<sup>−kt</sup>. After ${h} ${tu}, half of the starting amount is left.`, `${ko} 시간이 지나며 줄어요. 정해진 시간 뒤에 절반이 남아요.`, P('m3', `Show that k ≈ ${n(k, 3)}. You must show each stage of your working.`, 'k를 단계마다 보이세요.', ['자료를 넣음', `${A / 2} = ${A}e<sup>−${h}k</sup>`], ['e를 혼자 남김', `e<sup>−${h}k</sup> = 0.5`], ['ln', `−${h}k = ln 0.5, so k = ${n(k, 4)} ≈ ${n(k, 3)}`]), P('m3', `Find the time when only ${f}% of the starting amount is left, to 3 significant figures.`, `${f}%만 남는 때는?`, ['식', `e<sup>−kt</sup> = ${f / 100}`], ['ln', `t = −ln ${f / 100} ÷ k (using exact k = ln 2 ÷ ${h})`], ['답', ans]), P('m8', 'Give one reason why this model may not be accurate.', '이 모델이 정확하지 않을 수 있는 까닭은?', ['까닭', why])); },
hm84: r => { const L = r.k([['The level of a sound, L decibels, is L = 10 log₁₀(I ÷ I₀), where I is the intensity and I₀ is a constant.', 'L', 'I', 10, 'A street has', 'a library has', '소리의 크기(데시벨)예요. I는 세기예요.', [70, 80], [40, 50]], ['The magnitude of an earthquake, M, is M = log₁₀(A ÷ A₀), where A is the amplitude of the wave and A₀ is a constant.', 'M', 'A', 1, 'One earthquake has', 'a second earthquake has', '지진의 규모예요. A는 파동의 진폭이에요.', [7, 8], [4, 5]]]), [tx, l, i, m, a1, a2, ko, X, Y] = L, a = r.p(X), b = r.p(Y), q = r.p([2, 5, 20]), z = '₀'; return H('math', '소리와 지진을 로그로 재기', tx, ko, P('m3', `${a1} ${l} = ${a} and ${a2} ${l} = ${b}. Find how many times greater ${i} is in the first case.`, '첫 번째는 두 번째의 몇 배일까요?', ['지수로 바꿈', `${i} ÷ ${i}${z} = 10<sup>${a / m}</sup> and 10<sup>${b / m}</sup>`], ['나눔', `10<sup>${a / m} − ${b / m}</sup>`], ['답', `${k3(10 ** ((a - b) / m))} times`]), P('m3', `Show that when ${i} is multiplied by ${q}, ${l} increases by ${m === 1 ? '' : m + ' '}log₁₀ ${q}, whatever the starting value.`, `${i}가 ${q}배가 되면 ${l}이 얼마나 느는지 보이세요.`, ['새 값', `${m === 1 ? '' : m + ' '}log₁₀(${q}${i} ÷ ${i}${z})`], ['로그를 나눔', `= ${m === 1 ? '' : m + ' '}log₁₀ ${q} + ${m === 1 ? '' : m + ' '}log₁₀(${i} ÷ ${i}${z})`], ['결론', `The second part is the old value of ${l}, so the increase is ${m === 1 ? '' : m + ' '}log₁₀ ${q} ≈ ${(m * Math.log10(q)).toFixed(2)}.`])); },
hm85: r => { const [w, reach, road, ko] = r.k([['A mobile phone mast', 'has a signal', 'A straight road', '기지국의 신호가 닿는 원'], ['The radar of an airport', 'can detect aircraft', 'An aircraft flies along a straight path', '공항 레이더가 잡는 원'], ['A garden sprinkler', 'waters the grass', 'A straight fence', '스프링클러가 적시는 원'], ['A lighthouse', 'can be seen', 'A ship sails along a straight line', '등대가 보이는 원']]), u = /sprink/.test(w) ? 'm' : 'km', [R, d, hc] = r.p([[5, 3, 4], [10, 6, 8], [13, 5, 12], [10, 8, 6], [13, 12, 5]]), a = r(1, 6), b = r(1, 6), px = a + r(2, 9), py = b + r(3, 9), D2 = (px - a) ** 2 + (py - b) ** 2; return H('math', '어디까지 닿을까', `${w} is at the point (${a}, ${b}) on a map, where 1 unit is 1 ${u}. It ${reach} up to a distance of ${R} ${u}.`, `${ko}이에요. 지도의 1칸은 1 ${u}예요.`, P('m13', 'Write down the equation of the edge of the region.', '가장자리의 식은?', ['중심과 반지름', `(x − ${a})² + (y − ${b})² = ${R * R}`]), P('m13', `Determine whether the point (${px}, ${py}) is inside the region. Show your working.`, '이 점은 안에 있나요?', ['거리', `(${px} − ${a})² + (${py} − ${b})² = ${D2}`], ['견주어 결론', D2 < R * R ? `${D2} < ${R * R}, so it is inside.` : D2 === R * R ? `${D2} = ${R * R}, so it is on the edge.` : `${D2} > ${R * R}, so it is outside.`]), P('m13', `${road} with equation y = ${b + d}. Find the length of this line that is inside the region.`, `y = ${b + d}인 직선이 원 안에 있는 길이는?`, ['식에 넣음', `(x − ${a})² + ${d}² = ${R * R}`], ['두 점', `x = ${a} ± ${hc}`], ['길이', `${2 * hc} ${u}`])); },
hm86: r => { const [w, ko] = r.k([['A bus stop', '버스 정류장'], ['A charging point for electric cars', '전기차 충전소'], ['An ambulance station', '구급차 대기소'], ['A water pump', '물 펌프']]), h = r(-2, 3), t = r(2, 4), m = r.p([1, 2]), x1 = h, y1 = r(2, 5), x2 = x1 + 2 * t, y2 = y1 + 2 * t * m, M = [x1 + t, y1 + t * m], X = M[0] + m * M[1], d = Math.hypot(X - x1, y1); return H('math', '두 마을에서 같은 거리', `Two villages are at A(${n(x1)}, ${y1}) and B(${x2}, ${y2}) on a map, where 1 unit is 1 km. A straight road lies along the x-axis. ${w} will be built on the road so that it is the same distance from A and from B.`, `${ko}를 두 마을에서 같은 거리인 길 위에 지으려고 해요. 길은 x축이에요.`, P('m13', 'Find the equation of the perpendicular bisector of AB.', 'AB의 수직이등분선의 식은?', ['중점', `(${M[0]}, ${M[1]})`], ['AB의 기울기', `${F(y2 - y1, x2 - x1)} = ${m}`], ['수직인 기울기', m === 1 ? '−1' : `−${F(1, 2)}`], ['식', `y − ${M[1]} = ${m === 1 ? '−' : '−' + F(1, 2)}(x − ${M[0]})`]), P('m13', 'Hence find where it should be built.', '어디에 지어야 하나요?', ['y = 0을 넣음', `−${M[1]} = ${m === 1 ? '−' : '−' + F(1, 2)}(x − ${M[0]})`], ['점', `(${X}, 0)`]), P('m13', 'Find its distance from each village, to 3 significant figures.', '마을까지의 거리는?', ['답', `√((${X} − ${x1 < 0 ? `(${n(x1)})` : x1})² + ${y1}²) = ${s3(d)} km`])); },
hm87: r => { const [w, thing, ko] = r.k([['The arch of a bridge', 'A boat', '다리의 아치'], ['A road tunnel', 'A lorry', '도로 터널'], ['The entrance of an old station', 'A bus', '옛 역의 입구'], ['The door of an aircraft hangar', 'A small plane', '격납고의 문']]), h = r.p([4, 6, 8]), wd = 2 * r.p([4, 5, 6]), a = 4 * h / wd / wd, tw = r.p([2, 4]), x = (wd - tw) / 2, y = a * x * (wd - x), th = Math.round(y * 10) / 10 + r.p([-.4, -.2, .3]), ok = th < y; return H('math', '아치 밑을 지나갈 수 있을까', `${w} has the shape of a parabola. It is ${wd} m wide at ground level, and its highest point is ${h} m above the ground. The left end is at the origin, x is the horizontal distance and y is the height, in metres.`, `${ko}가 포물선 모양이에요. 왼쪽 끝이 원점이에요.`, P('m5', 'Find the equation of the parabola in the form y = kx(' + wd + ' − x).', '포물선의 식은?', ['꼭짓점', `(${wd / 2}, ${h})`], ['넣음', `${h} = k × ${wd / 2} × ${wd / 2}`], ['식', `k = ${n(a, 4)}, so y = ${n(a, 4)}x(${wd} − x)`]), P('m5', `${thing} is ${tw} m wide and ${th.toFixed(1)} m high. It moves through the centre. Does it fit? Show your working.`, `폭 ${tw} m, 높이 ${th.toFixed(1)} m인 것이 가운데로 지나갈 수 있나요?`, ['가장자리의 x', `x = (${wd} − ${tw}) ÷ 2 = ${x}`], ['그곳의 높이', `y = ${n(y)} m`], ['견주어 결론', ok ? `Yes. ${n(y)} m is more than ${th.toFixed(1)} m.` : `No. ${n(y)} m is less than ${th.toFixed(1)} m.`]), P('m8', 'Give one reason why it may not be safe to use this result only.', '이 결과만 믿으면 안 되는 까닭은?', ['까닭', 'It may not stay exactly in the centre, or the real shape may not be a perfect parabola.'])); },
hm88: r => { const [w, ko] = r.k([['a radio tower', '송신탑'], ['a hot-air balloon', '열기구'], ['a drone that stays still', '가만히 떠 있는 드론'], ['the top of a cliff', '절벽 꼭대기']]), a = r(22, 34), b = a + r(12, 24), d = r.p([30, 40, 50, 80]), BT = d * Math.sin(a * D) / Math.sin((b - a) * D), h = BT * Math.sin(b * D), f = [0, 0], q = [d, 0], top = [d + BT * Math.cos(b * D), h], ft = [top[0], 0], g = [top[0] / 2, h / 3], fig = geoFig('두 곳에서 올려다본 각', [['l', f, ft], ['l', f, top], ['l', q, top], ['l', top, ft, 1], ['r', ft, f, top], ['a', f, ft, top, a + '°', 30], ['a', q, ft, top, b + '°', 20], ['v', f, 'A', g], ['t', q, 'B', 0, 14, 'gv'], ['v', top, 'T', ft], ['v', ft, 'F', g], ['t', [d / 2, 0], d + ' m', 0, 13]]); return H('math', '걸어가며 올려다보기', `Hana stands at A and measures the angle of elevation of ${w}, T, as ${a}°. She walks ${d} m along level ground towards it to B, where the angle of elevation is ${b}°. F is on the ground directly below T.<div style="padding-top:10px">${fig}</div>`, `${ko}를 두 곳에서 올려다본 각이에요. F는 T 바로 밑의 땅이에요.`, P('m9', 'Find the size of angle ATB.', '각 ATB는?', ['답', `${b}° − ${a}° = ${b - a}°`]), P('m9', 'Find the length of BT, to 3 significant figures.', 'BT의 길이는?', ['사인법칙에 넣음', `${F('BT', `sin ${a}°`)} = ${F(d, `sin ${b - a}°`)}`], ['정리', `BT = ${F(`${d} sin ${a}°`, `sin ${b - a}°`)}`], ['답', `${s3(BT)} m`]), P('m9', 'Find the height TF.', '높이 TF는?', ['직각삼각형', `TF = BT × sin ${b}°`], ['답', `${s3(h)} m`]), P('m8', 'Hana holds the instrument 1.6 m above the ground. State how this changes the answer.', '도구를 1.6 m 높이에서 들었다면 답은 어떻게 바뀌나요?', ['답', 'The real height is 1.6 m greater.'])); },
hm89: r => { const [w, ko] = r.k([['A windscreen wiper on a bus', '버스의 와이퍼'], ['A curved flower bed', '휘어진 꽃밭'], ['One block of seats in a theatre', '극장 좌석 한 구역'], ['A paper fan', '종이 부채']]), u = /bus|fan/.test(w) ? 'cm' : 'm', m = u === 'cm' ? 10 : 1, a = r(1, 3) * m, b = a + r(3, 5) * m, d = r.p([80, 100, 120, 140]), t = d * D, A = (b * b - a * a) * t / 2, per = (a + b) * t + 2 * (b - a), p = (R, x) => [R * Math.cos(x), R * Math.sin(x)], x1 = Math.PI / 2 - t / 2, x2 = Math.PI / 2 + t / 2, fig = geoFig('부채꼴에서 안쪽 부채꼴을 뺀 모양', [['m', [['M', p(a, x2)], ['L', p(b, x2)], ['A', p(b, x1), b, 0, 1], ['L', p(a, x1)], ['A', p(a, x2), a, 0, 0]]], ['b', [p(b, x1), p(b, x2), p(b, Math.PI / 2), [0, 0]]], ['l', [0, 0], p(a, x1), 1], ['l', [0, 0], p(a, x2), 1], ['a', [0, 0], p(b, x1), p(b, x2), d + '°', 16], ['t', [0, 0], 'O', 0, 12, 'gv']]); return H('math', '와이퍼가 닦는 넓이', `${w} covers the shaded region. The two arcs have the same centre O and radii ${a} ${u} and ${b} ${u}. The angle at O is ${d}°.<div style="padding-top:10px">${fig}</div>`, `${ko}가 차지하는 색칠한 부분이에요. 두 호의 중심이 같아요.`, P('m9', 'Write the angle in radians in terms of π.', '각을 라디안으로?', ['답', `${d} × ${F('π', 180)} = ${F(`${d / gcd(d, 180) === 1 ? '' : d / gcd(d, 180)}π`, 180 / gcd(d, 180))}`]), P('m9', 'Find the shaded area, to 3 significant figures.', '색칠한 넓이는?', ['두 부채꼴', `${F(1, 2)} × ${b}² × θ and ${F(1, 2)} × ${a}² × θ`], ['뺌', `${F(1, 2)} × (${b * b} − ${a * a}) × ${n(t, 3)}`], ['답', `${s3(A)} ${u}²`]), P('m9', 'Find the perimeter of the shaded region, to 3 significant figures.', '색칠한 부분의 둘레는?', ['두 호', `${b}θ + ${a}θ = ${n((a + b) * t)}`], ['직선 두 개', `2 × (${b} − ${a}) = ${2 * (b - a)}`], ['답', `${s3(per)} ${u}`])); },
hm90: r => { const [w, y, un, x, q, ko, xs] = r.k([['The depth of water in a harbour', 'd', 'metres', 'hours after midnight', 'A ship needs a depth of at least', '항구의 물 깊이', 'hours'], ['The number of hours of daylight in a town', 'd', 'hours', 'months after 21 March', 'Solar lights work well when the daylight is at least', '낮의 길이', 'months'], ['The mean temperature of a city', 'd', 'degrees Celsius', 'months after the middle of April', 'A café opens its garden when the temperature is at least', '도시의 평균 기온', 'months']]), A = w[4] === 'n' ? 12 : r(8, 12), B = 2 * r(1, 3); return H('math', '물결처럼 오르내리는 값', `${w}, ${y} ${un}, is modelled by ${y} = ${A} + ${B} sin(${F('πt', 6)}), where t is the number of ${x}, for 0 ≤ t ≤ 12.`, `${ko}를 사인 함수로 나타냈어요. t의 단위는 ${xs === 'hours' ? '시간' : '달'}이에요.`, P('m14', `Write down the maximum value of ${y} and the value of t when it happens.`, '가장 큰 값과 그때의 t는?', ['최댓값', `${A} + ${B} = ${A + B}`], ['t', `${F('πt', 6)} = ${F('π', 2)}, so t = 3`]), P('m9', `${q} ${A + B / 2} ${un}. Find the times when ${y} is exactly ${A + B / 2}.`, `값이 꼭 ${A + B / 2}인 때는?`, ['sin의 값', `sin(${F('πt', 6)}) = ${F(1, 2)}`], ['첫 해', `${F('πt', 6)} = ${F('π', 6)}, so t = 1`], ['둘째 해', `${F('πt', 6)} = ${F('5π', 6)}, so t = 5`]), P('m14', `For how many ${xs} is the condition met?`, '조건을 만족하는 동안은?', ['답', `5 − 1 = 4 ${xs}`]), P('m8', 'Give one limitation of the model.', '이 모델의 한계 하나는?', ['한계', 'Real values change with the weather and do not follow a perfect sine curve.'])); },
hm91: r => { const [c1, c2, bad, ko] = r.k([['It rains', 'it does not rain', 'Yuna’s bus is late', '비와 늦는 버스'], ['A parcel is sent by road', 'it is sent by rail', 'the parcel arrives late', '도로와 기차로 보내는 소포'], ['A lesson is online', 'it is in the classroom', 'a student misses the lesson', '온라인과 교실 수업의 결석'], ['A flight leaves in the morning', 'it leaves in the evening', 'the flight is delayed', '아침과 저녁 비행기의 지연']]), a = r.p([.2, .3, .4, .6]), p = r.p([.3, .4, .5]), q = r.p([.05, .1, .15]), t = a * p + (1 - a) * q; return H('math', '늦을 확률', `${c1} with probability ${a}. In this case the probability that ${bad} is ${p}. If ${c2}, the probability is ${q}.`, `${ko}: 두 경우에 확률이 달라요.`, P('m7', 'Draw a tree diagram and show all the probabilities.', '나무그림에 확률을 모두 쓰세요.', ['첫 가지', `${a} and ${n(1 - a)}`], ['둘째 가지', `${p}, ${n(1 - p)}, ${q}, ${n(1 - q)}`]), P('m7', `Find the probability that ${bad}.`, '그 일이 생길 확률은?', ['두 길', `${a} × ${p} + ${n(1 - a)} × ${q}`], ['답', n(t, 4)]), P('m7', 'This happens on three independent occasions. Find the probability that there is a problem on at least one of them, to 3 significant figures.', '세 번 가운데 적어도 한 번 문제가 생길 확률은?', ['여사건', `1 − (1 − ${n(t, 4)})³`], ['답', s3(1 - (1 - t) ** 3)]), P('m7', 'State one assumption that you made in the last part and say whether it is realistic.', '방금 쓴 가정과 그것이 알맞은지 쓰세요.', ['가정과 평가', 'The events are independent. This may not be true, because the same cause can affect several of them.'])); },
hm92: r => { const [w, un, a1, b1, ko] = r.k([['The waiting time at a clinic', 'minutes', 'patients', 'The manager says that the mean waiting time is less than', '병원의 기다리는 시간'], ['The daily screen time of a group of teenagers', 'tens of minutes', 'teenagers', 'A newspaper says that the mean is less than', '청소년의 화면 보는 시간(10분 단위)'], ['The delivery time of a restaurant', 'minutes', 'orders', 'The app says that the mean delivery time is less than', '음식 배달 시간'], ['The journey to work of employees', 'minutes', 'employees', 'The company says that the mean journey is less than', '직원의 출근 시간']]), f = [r(4, 9), r(10, 18), r(8, 14), r(2, 7)], N = f.reduce((a, b) => a + b), S = [5, 15, 25, 35].reduce((s, x, i) => s + x * f[i], 0), m = S / N, cl = Math.round(m) + r.p([-2, 2]); return H('math', '표에서 평균 어림하기', `${w} was recorded for ${N} ${a1}. The times are in ${un}.${T([['Time, x', 'Frequency'], ['0 ≤ x < 10', f[0]], ['10 ≤ x < 20', f[1]], ['20 ≤ x < 30', f[2]], ['30 ≤ x < 40', f[3]]])}`, `${ko}를 구간으로 나눈 표예요.`, P('m6', 'Estimate the mean.', '평균을 어림하세요.', ['가운데 값', '5, 15, 25, 35'], ['합', `Σfx = ${S}`], ['답', `${S} ÷ ${N} = ${n(m)}`]), P('m6', 'Explain why this is only an estimate.', '왜 어림값인가요?', ['까닭', 'The exact values are not known, so the middle of each class is used.']), P('m6', `State the class that contains the median. Show how you decided.`, '중앙값이 있는 구간은?', ['위치', `The median is at position ${n((N + 1) / 2, 1)}.`], ['구간', `The cumulative frequencies are ${f[0]}, ${f[0] + f[1]}, ${f[0] + f[1] + f[2]}, ${N}, so it is in ${(N + 1) / 2 <= f[0] + f[1] ? '10 ≤ x < 20' : '20 ≤ x < 30'}.`]), P('m8', `${b1} ${cl}. Comment on this claim.`, '이 주장을 평가하세요.', ['견주어 판단', m < cl ? `The estimate ${n(m)} supports the claim, but it is close and comes from grouped data.` : `The estimate ${n(m)} does not support the claim.`])); },
hm93: r => { const [w, y, un, tu, ko] = r.k([['The temperature of an oven', 'T', '°C', 'minutes', '오븐의 온도'], ['The number of visitors in a museum', 'V', 'people', 'hours', '박물관에 있는 사람 수'], ['The battery level of an electric car on a fast charger', 'B', '%', 'minutes', '급속 충전하는 전기차의 배터리'], ['The height of a plant', 'H', 'cm', 'weeks', '식물의 키']]), a = y === 'V' ? 10 * r(2, 5) : y === 'B' ? .5 : y === 'H' ? .25 : 2, T0 = y === 'B' ? r.p([10, 12]) : r.p([8, 10, 12]), c = y === 'T' ? 20 : y === 'H' ? 5 : y === 'B' ? 10 : 0, b = 2 * a * T0, t = r(2, 5), v = b - 2 * a * t; return H('math', '얼마나 빨리 바뀌고 있을까', `${w}, ${y} ${un}, after t ${tu} is modelled by ${y} = ${c ? c + ' + ' : ''}${n(b)}t − ${n(a) === '1' ? '' : n(a)}t², for 0 ≤ t ≤ ${T0}.`, `${ko}가 시간에 따라 바뀌는 식이에요.`, P('m10', `Find ${F('d' + y, 'dt')} and state what it represents.`, '미분하고 그 뜻을 쓰세요.', ['미분', `${n(b)} − ${n(2 * a)}t`], ['뜻', `It is the rate at which ${w[0].toLowerCase() + w.slice(1)} changes.`]), P('m10', `Find the rate of change when t = ${t}. Give the units.`, `t = ${t}일 때의 변화율과 단위는?`, ['값', n(v)], ['단위', `${un} per ${tu.slice(0, -1)}`]), P('m10', `Find the value of t when ${y} stops increasing, and the value of ${y} at this time.`, '더 늘지 않는 때와 그때의 값은?', ['0으로 놓음', `${n(b)} − ${n(2 * a)}t = 0`], ['t', `t = ${T0}`], ['값', `${y} = ${n(c + a * T0 * T0)} ${un}`]), P('m8', `Explain why the model must not be used for t much greater than ${T0}.`, `t가 ${T0}보다 훨씬 클 때 쓰면 안 되는 까닭은?`, ['까닭', `The formula gives values that decrease and later become negative, which is not realistic.`])); },
hm94: r => { const [w, v, vu, ko] = r.k([['The cost of a lorry journey', 'speed', 'km per hour', '화물차가 한 번 다녀오는 비용'], ['The cost of running a delivery drone', 'speed', 'km per hour', '배달 드론을 띄우는 비용'], ['The daily cost of storing goods in a shop', 'number of boxes in each order', 'boxes', '가게의 하루 재고 비용'], ['The cost of a print job', 'speed', 'pages per minute', '인쇄 비용']]), x = r.p([20, 30, 40, 50, 60]), a = r.p([.5, 1, 1.5, 2]), b = a * x * x; return H('math', '비용이 가장 적은 때', `${w}, £C, depends on the ${v}, x ${vu}. It is given by C = ${a === 1 ? '' : a}x + ${F(k3(b), 'x')}, x > 0.`, `${ko}이 x에 따라 달라져요.`, P('m11', 'Find the value of x that gives the minimum cost.', '비용이 가장 적은 x는?', ['미분', `${F('dC', 'dx')} = ${a} − ${F(k3(b), 'x²')}`], ['0으로 놓음', `x² = ${k3(x * x)}`], ['답', `x = ${x}`]), P('m11', 'Use the second derivative to show that this is a minimum.', '이계도함수로 최소임을 보이세요.', ['이계도함수', `${F(k3(2 * b), 'x³')}`], ['결론', `It is positive when x = ${x}, so C is a minimum.`]), P('m11', 'Find the minimum cost.', '가장 적은 비용은?', ['답', `£${k3(2 * a * x)}`]), P('m11', `The value of x is increased to ${2 * x}. Find the percentage increase in the cost.`, `x를 ${2 * x}로 올리면 비용은 몇 % 느나요?`, ['새 비용', `£${g2(2.5 * a * x)}`], ['답', '25%'])); },
hm95: r => { const [w, un, tu, tot, ko] = r.k([['Visitors enter a festival', 'hundred people', 'hours', 'the total number of visitors', '축제에 들어오는 사람(백 명)'], ['Water flows into a tank', 'litres', 'minutes', 'the total volume of water', '통에 들어오는 물'], ['A solar panel produces energy', 'kWh', 'hours', 'the total energy produced', '태양광판이 만드는 에너지'], ['Rain falls', 'mm', 'hours', 'the total depth of rain', '내리는 비']]), Tm = r.p([6, 8, 9, 10, 12]), a = r.p([.1, .2, .3, .5]), S = a * Tm ** 3 / 6; return H('math', '속도를 모아 전체 구하기', `${w} at a rate of R ${un} per ${tu.slice(0, -1)}, where R = ${a}t(${Tm} − t) and t is the time in ${tu}, 0 ≤ t ≤ ${Tm}.`, `${ko}의 빠르기 R이 시간에 따라 바뀌어요.`, P('m11', 'Find the time when the rate is greatest, and the greatest rate.', '가장 빠른 때와 그 값은?', ['미분', `${n(a * Tm)} − ${n(2 * a)}t = 0`], ['때와 값', `t = ${Tm / 2}, R = ${n(a * Tm * Tm / 4, 3)}`]), P('m12', `Use integration to find ${tot} in this time.`, '전체 양을 적분으로 구하세요.', ['적분 식', `∫<sub>0</sub><sup>${Tm}</sup> (${n(a * Tm)}t − ${a}t²) dt`], ['적분', `[${n(a * Tm / 2)}t² − ${F(a, 3)}t³]`], ['넣음', `${n(a * Tm ** 3 / 2)} − ${n(a * Tm ** 3 / 3)}`], ['답', `${n(S)} ${un}`]), P('m12', 'Find the mean rate over the whole time.', '전체 시간의 평균 빠르기는?', ['답', `${n(S)} ÷ ${Tm} = ${n(S / Tm, 3)} ${un} per ${tu.slice(0, -1)}`])); },
hm96: r => { const [w, tu, ko, why] = r.k([['The number of users of a new app', 'months', '새 앱의 이용자 수', 'There is a limited number of people who want the app.'], ['The number of electric bikes in a city', 'years', '도시의 전기 자전거 수', 'The city has limited space and a limited number of riders.'], ['The number of people who watch a video each day', 'days', '영상을 보는 사람 수', 'People lose interest when the video is old.'], ['The number of solar panels installed in a town', 'years', '마을에 설치된 태양광 패널 수', 'The town has a limited number of roofs.']]), A = r.p([400, 800, 1200]), q = r.p([1.25, 1.5]), a = A * q, b = A * q * q, tn = r(5, 7), li = A + (a - A) * tn, ex = A * q ** tn; return H('math', '일직선일까, 지수일까', `${w} was recorded.${T([['Time / ' + tu, '0', '1', '2'], ['Number, N', k3(A), k3(a), k3(b)]])}`, `${ko}를 세 번 적은 표예요.`, P('m8', 'Explain whether a linear model or an exponential model is better for these data.', '일차 모델과 지수 모델 가운데 무엇이 나은가요?', ['차이', `The differences are ${k3(a - A)} and ${k3(b - a)}, so they are not equal.`], ['비', `The ratios are both ${q}, so an exponential model is better.`]), P('m3', 'Write a formula for N in terms of t.', 'N의 식은?', ['식', `N = ${k3(A)} × ${q}<sup>t</sup>`]), P('m3', `Predict N when t = ${tn}.`, `t = ${tn}일 때 N은?`, ['넣음', `${k3(A)} × ${q}<sup>${tn}</sup>`], ['답', `about ${k3(ex)}`]), P('m3', `Find the time when N first reaches ${k3(10 * A)}, to 1 decimal place.`, `N이 처음 ${k3(10 * A)}이 되는 때는?`, ['식', `${q}<sup>t</sup> = 10`], ['로그', `t = ${F('ln 10', 'ln ' + q)}`], ['답', `t = ${n(Math.log(10) / Math.log(q), 1)} ${tu}`]), P('m8', 'Give one reason why the prediction may be wrong.', '예측이 틀릴 수 있는 까닭은?', ['까닭', why])); },
hm97: r => { const [w, ko] = r.k([['A suitcase', '여행 가방'], ['A fish tank', '어항'], ['A wooden crate', '나무 상자'], ['A freezer', '냉동고']]), a = r(1, 2), b = a + r(1, 3), c = -1, s = a + b + c, q = a * b + a * c + b * c, p = a * b * c, X = r.p([4, 5, 6, 7]), t = (k, v) => k ? ` ${k < 0 ? '−' : '+'} ${Math.abs(k) === 1 && v ? '' : Math.abs(k)}${v}` : ''; return H('math', '부피의 식에서 길이 찾기', `${w} is a cuboid. Its volume in dm³ is V = x³${t(s, 'x²')}${t(q, 'x')}${t(p, '')}, and its height is (x − 1) dm, where x > 1.`, `${ko}의 부피와 높이가 x의 식으로 나와 있어요.`, P('m4', 'Show that (x − 1) is a factor of the expression for V.', '(x − 1)이 인수임을 보이세요.', ['1을 넣음', `V(1) = 1${t(s, '')}${t(q, '')}${t(p, '')} = 0`], ['결론', 'So (x − 1) is a factor by the Factor Theorem.']), P('m4', 'Use algebraic division to find the area of the base.', '긴 나눗셈으로 밑면의 넓이를 구하세요.', ['나눗셈', `V ÷ (x − 1)`], ['몫', `x² + ${a + b}x + ${a * b}`]), P('m4', 'Hence find expressions for the length and the width.', '길이와 너비의 식은?', ['인수분해', `(x + ${b}) and (x + ${a})`]), P('m4', `The height is ${X - 1} dm. Find the volume.`, `높이가 ${X - 1} dm이면 부피는?`, ['x', `x = ${X}`], ['답', `${X - 1} × ${X + a} × ${X + b} = ${(X - 1) * (X + a) * (X + b)} dm³`])); },
/* ---------- 수학 2학기 ---------- */
hm98: r => { const [w, src, bad, ko] = r.k([['A shop buys eggs from two farms', ['Farm A', 'Farm B'], 'broken', '두 농장의 깨진 달걀'], ['A phone maker buys screens from two suppliers', ['Supplier A', 'Supplier B'], 'faulty', '두 회사의 불량 화면'], ['A call centre has two teams', ['Team A', 'Team B'], 'a complaint', '두 팀에 들어온 불만'], ['A hospital uses two laboratories', ['Lab A', 'Lab B'], 'reported late', '두 검사실의 늦은 결과']]), item = { broken: 'egg', faulty: 'screen', 'a complaint': 'call', 'reported late': 'result' }[bad], a = r.p([60, 70, 75, 80]), p = r.p([2, 3, 4]), q = p + r.p([3, 5, 6]), t = (a * p + (100 - a) * q) / 10000, x = (100 - a) * q / 10000 / t; return H('math', '어디에서 온 것일까', `${w}. ${src[0]} provides ${a}% of the ${item}s and ${src[1]} provides the rest. For ${src[0]}, ${p}% of the ${item}s are ${bad}. For ${src[1]}, ${q}% are ${bad}.`.replace(/are a complaint/g, 'are complaints'), `${ko}이에요. 한쪽이 더 많이 맡지만 문제는 다른 쪽이 더 잦아요.`, P('n7', `Find the probability that a random ${item} is ${bad}.`, '아무거나 골랐을 때 문제가 있을 확률은?', ['두 길', `${a / 100} × ${p / 100} + ${n(1 - a / 100)} × ${q / 100}`], ['답', n(t, 4)]), P('n7', `A random ${item} is ${bad}. Find the probability that it came from ${src[1]}, to 3 significant figures.`, `문제가 있을 때 ${src[1]}에서 왔을 확률은?`, ['조건부확률의 식', `P(B | problem) = ${F('P(B and problem)', 'P(problem)')}`], ['넣음', F(n((100 - a) * q / 10000, 4), n(t, 4))], ['답', s3(x)]), P('n7', `The manager says: “Most of the problems must come from ${src[0]}, because it provides more.” Comment on this statement.`, `관리자는 ${src[0]}이 더 많이 맡으니 문제도 거기서 온다고 해요. 평가하세요.`, ['견줌', `The probability for ${src[0]} is ${s3(1 - x)} and for ${src[1]} it is ${s3(x)}.`], ['판단', x > .5 ? 'The manager is wrong, because the higher rate matters more here.' : 'The manager is right, but the difference is smaller than the shares suggest.'])); },
hm99: r => { const [w, ok, ko, why] = r.k([['A gardener plants seeds', 'grows', '싹이 트는 씨앗', 'seeds in the same soil may all grow badly'], ['A basketball player takes free throws', 'is successful', '자유투', 'a player may become tired or more confident'], ['A shop sends emails to customers', 'is opened', '손님이 여는 이메일', 'members of one family may act in the same way'], ['A company makes light bulbs', 'works for a year', '일 년을 견디는 전구', 'bulbs from one batch may have the same fault']]), N = r.p([8, 10, 12]), p = r.p([.6, .7, .8]), P0 = k => C(N, k) * p ** k * (1 - p) ** (N - k), x = N - 2, up = P0(N) + P0(N - 1) + P0(N - 2), M = r.p([50, 60, 200]), it = { grows: 'seed', 'is successful': 'throw', 'is opened': 'email', 'works for a year': 'bulb' }[ok]; return H('math', '몇 개나 성공할까', `${w}. Each ${it} ${ok} with probability ${p}. X is the number of successes in ${N} ${it}s.`, `${ko}: 하나가 잘될 확률이 정해져 있어요.`, P('n8', 'State two conditions needed for X to have a binomial distribution.', '이항분포가 되기 위한 조건 두 가지는?', ['독립', `The ${it}s are independent.`], ['같은 확률', `The probability ${p} is the same for each one.`]), P('n8', `Find P(X = ${x}), to 3 significant figures.`, `P(X = ${x})는?`, ['식', `C(${N}, ${x}) × ${p}<sup>${x}</sup> × ${n(1 - p)}²`], ['답', s3(P0(x))]), P('n8', `Find P(X ≥ ${x}).`, `P(X ≥ ${x})는?`, ['세 경우', `P(${x}) + P(${N - 1}) + P(${N})`], ['답', s3(up)]), P('n8', `Find the mean and the standard deviation of the number of successes in ${M} ${it}s.`, `${M}개일 때 평균과 표준편차는?`, ['평균', `${M} × ${p} = ${n(M * p)}`], ['표준편차', `√(${M} × ${p} × ${n(1 - p)}) = ${s3(Math.sqrt(M * p * (1 - p)))}`]), P('n8', 'Explain why the binomial model may not be suitable.', '이항분포가 알맞지 않을 수 있는 까닭은?', ['까닭', `The trials may not be independent: ${why}.`])); },
hm100: r => { const [w, un, m, s, q, ko, big] = r.k([['The life of a type of battery', 'hours', r.p([40, 50]), r.p([4, 5]), 'The maker wants to replace only the 5% with the shortest life. Find the guarantee time.', '배터리의 수명', 0], ['The mass of apples from a farm', 'g', r.p([150, 160]), r.p([12, 15]), 'The largest 5% are sold at a higher price. Find the minimum mass of these apples.', '사과의 무게', 1], ['The time to finish a fun run', 'minutes', r.p([32, 36]), r.p([4, 5]), 'The fastest 5% receive a medal. Find the time needed for a medal.', '달리기 대회의 기록', 0], ['The marks in a large exam', 'marks', r.p([58, 62]), r.p([10, 12]), 'The top 5% receive a prize. Find the minimum mark for a prize.', '큰 시험의 점수', 1]]), z1 = r.p([.5, 1, 1.5]), a = m - z1 * s, z2 = r.p([1, 2]), b = m + z2 * s, pr = Phi(z2) - Phi(-z1), N = r.p([200, 500, 800]), c = big ? m + 1.645 * s : m - 1.645 * s; return H('math', '위에서 5%, 아래에서 5%', `${w} has a normal distribution with mean ${m} ${un} and standard deviation ${s} ${un}.`, `${ko}가 정규분포를 따라요.`, P('n9', `Find the probability that a random value is between ${n(a)} and ${n(b)}.`, `${n(a)}와 ${n(b)} 사이일 확률은?`, ['표준화', `z = −${z1} and z = ${z2}`], ['표의 값', `${n(Phi(z2), 4)} − ${n(Phi(-z1), 4)}`], ['답', n(pr, 3)]), P('n9', `In a group of ${N}, estimate how many are in this interval.`, `${N}개라면 몇 개쯤일까요?`, ['답', `${N} × ${n(pr, 3)} ≈ ${Math.round(N * +pr.toFixed(3))}`]), P('n9', q, '경계가 되는 값을 구하세요.', ['z의 값', `z = ${big ? '' : '−'}1.645`], ['식', `${m} ${big ? '+' : '−'} 1.645 × ${s}`], ['답', `${s3(c)} ${un}`]), P('n9', 'Give one reason why a normal distribution may not be suitable.', '정규분포가 알맞지 않을 수 있는 까닭은?', ['까닭', 'The real data may be skewed or may have limits, but the normal curve is symmetrical and has no limits.'])); },
hm101: r => { const [x, y, xu, yu, a, b, sg, X, ko] = r.k([['the age of a used car', 'its price', 'years', 'thousand pounds', r.p([18, 20]), r.p([1.4, 1.6]), -1, [1, 9, 25], '중고차의 나이와 값'], ['the daily temperature', 'the number of ice creams sold', '°C', 'ice creams', r.p([15, 20]), r.p([6, 8]), 1, [12, 28, 45], '기온과 아이스크림 판매량'], ['the number of hours of study', 'the exam mark', 'hours', 'marks', r.p([35, 40]), r.p([2.5, 3]), 1, [2, 16, 40], '공부한 시간과 점수'], ['the size of a flat', 'its monthly rent', 'm²', 'pounds', r.p([200, 250]), r.p([11, 12]), 1, [30, 90, 400], '집의 크기와 월세']]), rr = r.p([.85, .9, .93]) * sg, x0 = Math.round((X[0] + X[1]) / 2), p = a + sg * b * x0, far = a + sg * b * X[2]; return H('math', '직선으로 예측해도 될까', `A study compared ${x}, x ${xu}, with ${y}, y ${yu}. The values of x were between ${X[0]} and ${X[1]}. The regression line is y = ${a} ${sg < 0 ? '−' : '+'} ${b}x and the correlation coefficient is ${n(rr)}.`, `${ko}를 견준 자료예요.`, P('n10', 'Describe the correlation in context.', '상관관계를 상황에 맞게 설명하세요.', ['세기와 방향', `There is a strong ${sg < 0 ? 'negative' : 'positive'} correlation.`], ['상황', `When ${x} increases, ${y} tends to ${sg < 0 ? 'decrease' : 'increase'}.`]), P('n10', 'Interpret the gradient of the line.', '기울기의 뜻은?', ['뜻', `For each increase of 1 in x (${xu}), y ${sg < 0 ? 'decreases' : 'increases'} by about ${b} (${yu}).`]), P('n10', `Estimate y when x = ${x0}.`, `x = ${x0}일 때 y는?`, ['답', `${a} ${sg < 0 ? '−' : '+'} ${b} × ${x0} = ${n(p)}`]), P('n10', `A student uses the line for x = ${X[2]}. Explain why the result is not reliable.`, `x = ${X[2]}에 쓰면 왜 믿을 수 없나요?`, ['외삽', `This is extrapolation, because ${X[2]} is outside the range of the data.`], ['결과', `The line gives ${n(far)}, and the same pattern may not continue.`]), P('n10', 'Does this study prove that x causes the change in y? Explain your answer.', 'x가 원인이라고 증명된 것인가요?', ['판단과 까닭', 'No. Correlation does not prove causation, because another variable may affect both.'])); },
hm102: r => { const [w, un, m, s, cl, ko] = r.k([['a machine fills bottles', 'ml', r.p([498, 499]), r.p([4, 5]), 500, '기계가 채운 병의 양'], ['adults sleep', 'hours', r.p([6.8, 7]), r.p([.8, .9]), 7.5, '어른의 잠'], ['a bus takes to cross a city', 'minutes', r.p([42, 44]), r.p([5, 6]), 40, '버스가 도시를 지나는 시간'], ['customers spend in a shop', 'pounds', r.p([23, 24]), r.p([6, 8]), 20, '손님이 쓰는 돈']]), N = r.p([36, 49, 64, 100]), se = s / Math.sqrt(N), lo = m - 1.96 * se, hi = m + 1.96 * se, inn = cl > lo && cl < hi, sb = { ml: 'volume', hours: 'time', minutes: 'time', pounds: 'amount' }[un]; return H('math', '표본으로 믿을 만한 구간 만들기', `A researcher studies the ${sb} that ${w}. A random sample of ${N} has a mean of ${m} ${un} and a standard deviation of ${s} ${un}.`.replace('volume that a machine fills bottles', 'volume of liquid that a machine puts in bottles').replace('time that a bus takes', 'time that a bus takes'), `${ko}을 표본으로 조사했어요.`, P('n11', 'Calculate a 95% confidence interval for the population mean.', '모평균의 95% 신뢰구간은?', ['표준오차', `${F(s, `√${N}`)} = ${n(se, 4)}`], ['식', `${m} ± 1.96 × ${n(se, 4)}`], ['답', `(${n(lo)}, ${n(hi)})`]), P('n11', `It is claimed that the mean is ${cl} ${un}. Use your interval to comment on this claim.`, `평균이 ${cl}이라는 주장을 평가하세요.`, ['견줌', `${cl} is ${inn ? 'inside' : 'outside'} the interval.`], ['판단', inn ? 'So the sample does not give evidence against the claim.' : 'So the sample gives evidence against the claim.']), P('n11', 'State the effect on the width of the interval if the sample is four times larger.', '표본이 네 배면 구간의 너비는?', ['답', 'The width is halved, because the standard error is divided by √4 = 2.']), P('n11', 'Suggest one way to choose the sample so that it represents the population.', '표본을 고르는 알맞은 방법은?', ['방법', 'Use a random method, for example number all the members of the population and choose numbers with a computer.'])); },
hm103: r => { const [w, dy, tu, un, ko] = r.k([['The concentration of a medicine in the blood', 'C', 'hours', 'mg per litre', '혈액 속 약의 농도'], ['The number of people who search for a new song each day', 'C', 'weeks', 'thousand people', '새 노래를 찾는 사람 수'], ['The level of pollution in a river after an accident', 'C', 'days', 'mg per litre', '사고 뒤 강의 오염도']]), a = r.p([12, 20, 30]), k = r.p([.5, .25, .2]), tm = 1 / k, mx = a * tm / Math.E; return H('math', '올랐다가 천천히 내려가는 값', `${w}, C ${un}, t ${tu} after the start is modelled by C = ${a}te<sup>−${k}t</sup>, t ≥ 0.`, `${ko}가 올랐다가 내려가는 식이에요.`, P('n1', `Show that ${F('dC', 'dt')} = ${a}e<sup>−${k}t</sup>(1 − ${k}t).`, '도함수를 보이세요.', ['곱의 미분', `u = ${a}t, v = e<sup>−${k}t</sup>`], ['두 항', `${a}e<sup>−${k}t</sup> − ${n(a * k)}te<sup>−${k}t</sup>`], ['묶음', `Factorise ${a}e<sup>−${k}t</sup>.`]), P('n1', 'Find the time when C is a maximum, and the maximum value.', '가장 큰 때와 그 값은?', ['0으로 놓음', `1 − ${k}t = 0, because e<sup>−${k}t</sup> is never 0`], ['때', `t = ${tm} ${tu}`], ['값', `C = ${a * tm}e<sup>−1</sup> = ${s3(mx)} ${un}`]), P('n2', `Find the rate of change of C when t = ${2 * tm}, and interpret the sign.`, `t = ${2 * tm}일 때의 변화율과 부호의 뜻은?`, ['값', `${a}e<sup>−2</sup> × (−1) = ${s3(-a * Math.exp(-2))} ${un} per ${tu.slice(0, -1)}`], ['뜻', 'It is negative, so C is decreasing.'])); },
hm104: r => { const [w, area, d2, ko, use] = r.k([['The depth of a river was measured every 2 m from one bank to the other', 'cross-section of the river', 'depth', '강의 깊이', 'The water flows at 0.5 m s⁻¹. Estimate the volume of water that passes in one second.'], ['The width of a lake was measured every 2 m along its length', 'surface of the lake', 'width', '호수의 너비', 'The lake is 0.5 m deep everywhere. Estimate its volume.'], ['The height of a cave was measured every 2 m across its entrance', 'entrance of the cave', 'height', '동굴 입구의 높이', 'A net costs £0.50 per square metre. Estimate the cost of a net that covers the entrance.']]), y = [0, r.p([1.2, 1.5]), r.p([2.4, 2.8]), r.p([3.1, 3.4]), r.p([2.2, 2.6]), r.p([1, 1.3]), 0], S = y.reduce((a, b) => a + b), A = 2 * S; return H('math', '재어 본 값으로 넓이 어림하기', `${w}. The results are in metres.${T([['Distance', '0', '2', '4', '6', '8', '10', '12'], [cap(d2), ...y.map(v => n(v, 1))]])}`, `${ko}를 2 m마다 쟀어요.`, P('n6', `Use the trapezium rule with six strips to estimate the area of the ${area}.`, '사다리꼴 공식으로 넓이를 어림하세요.', ['h = 2', `${F(2, 2)}[0 + 0 + 2(...)]`], ['안쪽 값의 합', `${y.slice(1, 6).map(v => n(v, 1)).join(' + ')} = ${n(S, 1)}`], ['답', `${n(A, 1)} m²`]), P('n6', use, '이 넓이로 계산하세요.', ['답', `${n(A, 1)} × 0.5 = ${n(A / 2)}${/net/.test(use) ? ', so £' + (A / 2).toFixed(2) : ' m³'}`]), P('n6', 'The real curve bends outwards between the points. State whether your estimate is too small or too large, and explain why.', '실제 곡선이 바깥으로 휘었다면 어림값은 작을까요, 클까요?', ['판단', 'It is too small.'], ['까닭', 'The top of each trapezium is below the curve.']), P('n6', 'Suggest one way to improve the estimate.', '더 정확하게 하려면?', ['방법', 'Measure at more points, so that there are more, narrower strips.'])); },
hm105: r => { const [w, cl, ko, un] = r.k([['A drink company says that 50% of people prefer its new taste', 'prefer the new taste', '새 맛을 좋아하는 비율', 'people'], ['A website says that half of its visitors use a phone', 'used a phone', '휴대폰으로 들어온 비율', 'visitors'], ['A school says that half of its students walk to school', 'walk to school', '걸어서 오는 학생의 비율', 'students']]), N = r.p([12, 15, 20]), x = { 12: [2, 3], 15: [3, 4], 20: [5, 6] }[N][r(0, 1)], tail = Array.from({ length: x + 1 }, (_, i) => C(N, i)).reduce((a, b) => a + b) / 2 ** N, rej = tail < .05; return H('math', '절반이라는 말은 맞을까', `${w}. Mina believes that the real proportion, p, is lower. In a random sample of ${N} ${un}, ${x} ${cl}.`, `${ko}이 절반이라는 말을 의심해서 표본을 조사했어요.`, P('n12', 'State suitable hypotheses for a test.', '가설을 쓰세요.', ['영가설', 'H₀: p = 0.5'], ['대립가설', 'H₁: p < 0.5']), P('n12', `Carry out the test at the 5% significance level. X has the distribution B(${N}, 0.5) if H₀ is true.`, '5% 유의수준으로 검정하세요.', ['꼬리 확률의 식', `P(X ≤ ${x})`], ['값', `= ${n(tail, 4)}`], ['5%와 견줌', rej ? `${n(tail, 4)} < 0.05, so reject H₀.` : `${n(tail, 4)} > 0.05, so do not reject H₀.`], ['상황으로 결론', rej ? 'There is evidence that the real proportion is lower than 50%.' : 'There is not enough evidence that the real proportion is lower than 50%.']), P('n12', `Mina asked only her friends. Explain why this affects the test.`, '친구에게만 물었다면 왜 문제인가요?', ['까닭', 'The sample is not random, so it may not represent the whole population.'])); },
/* ---------- Technical ---------- */
ht29: r => { const [w, a0, d0, un, q, ko] = r.k([['A theatre has', 'seats in the first row', 'more seats in each row than in the row in front', 'seats', 'rows', '극장의 좌석'], ['A runner trains with', 'minutes in the first week', 'more minutes in each new week', 'minutes', 'weeks', '달리기 연습 시간'], ['A shop display has', 'cans in the top row', 'more cans in each row than in the row above', 'cans', 'rows', '쌓아 올린 캔']]), a = r(12, 20), d = r(2, 4), N = r.p([10, 12, 15]), S = N * (2 * a + (N - 1) * d) / 2, M = 20, cap2 = M * (2 * a + (M - 1) * d) / 2; return H('tech', '줄마다 똑같이 늘어날 때', `${w} ${a} ${a0}, and ${d} ${d0}.`, `${ko}이 하나 갈 때마다 똑같이 늘어요.`, P('t1', `Find the number of ${un} in number ${N} of these ${q}.`, `${N}번째의 수는?`, ['식', `${a} + ${N - 1} × ${d}`], ['답', `${a + (N - 1) * d}`]), P('t1', `Find the total for the first ${N} ${q}.`, `처음 ${N}개의 합은?`, ['식', `${F(N, 2)}(2 × ${a} + ${N - 1} × ${d})`], ['답', `${S}`]), P('t1', `Find the smallest number of ${q} for which the total is more than ${cap2 - 1}.`, `합이 ${cap2 - 1}을 넘는 가장 작은 개수는?`, ['부등식', `${F('n', 2)}(${2 * a} + (n − 1)${d}) > ${cap2 - 1}`], ['풀거나 넣어 봄', `The total is ${cap2} for n = ${M} and ${cap2 - (a + (M - 1) * d)} for n = ${M - 1}.`], ['답', `n = ${M}`])); },
ht30: r => { const [w, un, ko, lim] = r.k([['A patient takes a dose of D mg every day. Each day the body removes part of the medicine, so that the fraction k is left when the next dose is taken', 'mg', '날마다 먹는 약', 'the amount in the body just after a dose'], ['A factory puts D kg of waste into a lake every month. The fraction k of the waste is left when the next load arrives', 'kg', '다달이 호수에 들어가는 폐기물', 'the mass in the lake just after a load'], ['A gardener adds D g of fertiliser to the soil every week. The fraction k is left when the next amount is added', 'g', '주마다 주는 비료', 'the mass in the soil just after it is added']]), d = r.p([50, 80, 120]), k = r.p([.2, .25, .4, .5]), L = d / (1 - k), a3 = d * (1 + k + k * k); return H('tech', '쌓이는 양은 어디까지 갈까', `${w}. In this case D = ${d} and k = ${k}.`, `${ko}이에요. 다음 번에 비율 k만큼 남아 있고 새로 더해져요.`, P('t1', `Show that ${lim} for the third time is ${n(a3)} ${un}.`, '세 번째 직후의 양을 보이세요.', ['세 항', `${d} + ${d} × ${k} + ${d} × ${k}²`], ['답에 닿음', `= ${n(a3)} ${un}`]), P('t1', 'Find a formula for the amount just after the nth time.', 'n번째 직후의 식은?', ['등비급수의 식', `${F(`${d}(1 − ${k}<sup>n</sup>)`, `1 − ${k}`)}`], ['정리', `${n(L)}(1 − ${k}<sup>n</sup>)`]), P('t1', 'Find the limit of the amount in the long run, and explain why it exists.', '오래되면 어떤 값에 가까워지고, 까닭은?', ['값', `${F(d, `1 − ${k}`)} = ${n(L)} ${un}`], ['까닭', `|k| < 1, so ${k}<sup>n</sup> approaches 0.`]), P('t1', `A level above ${n(L * .95, 0)} ${un} is not safe. Explain whether there is a problem.`, `${n(L * .95, 0)} ${un}을 넘으면 위험해요. 문제가 될까요?`, ['판단', `Yes. The amount approaches ${n(L)} ${un}, which is above this level.`])); },
ht31: r => { const [w, u, ko] = r.k([['Two ships', 'km', '두 배'], ['Two drones at the same height', 'm', '같은 높이의 두 드론'], ['Two robots in a warehouse', 'm', '창고의 두 로봇']]), t = r(2, 4), hit = r.p([0, 1]), v1 = [r(2, 5), r(1, 4)], v2 = [v1[0] - r(1, 3) || -1, v1[1] + r(1, 3)], A = [r(0, 4), r(0, 4)], M = [A[0] + v1[0] * t, A[1] + v1[1] * t], B = [M[0] - v2[0] * t, M[1] - v2[1] * t + (hit ? 0 : 2)], V = v => `(${n(v[0])}, ${n(v[1])})`, dx = B[0] - A[0], dy = B[1] - A[1], tu = u === 'km' ? 'hours' : 'seconds'; return H('tech', '두 배는 부딪칠까', `${w}, P and Q, move with constant velocity. At t = 0, P is at ${V(A)} and Q is at ${V(B)}, in ${u}. The velocity of P is ${V(v1)} and the velocity of Q is ${V(v2)}, in ${u} per ${tu.slice(0, -1)}.`, `${ko}가 일정한 속도로 움직여요.`, P('t11', 'Write down the position vectors of P and Q at time t.', '시각 t의 위치벡터는?', ['P', `(${A[0]} + ${v1[0]}t, ${A[1]} + ${v1[1] === 1 ? '' : v1[1]}t)`], ['Q', `(${n(B[0])} ${v2[0] < 0 ? '−' : '+'} ${Math.abs(v2[0]) === 1 ? '' : Math.abs(v2[0])}t, ${n(B[1])} ${v2[1] < 0 ? '−' : '+'} ${Math.abs(v2[1])}t)`]), P('t11', 'Determine whether P and Q collide.', '둘이 부딪치는지 판단하세요.', ['x를 같게 놓음', `t = ${t}`], ['y를 견줌', `At t = ${t}, y is ${n(M[1])} for P and ${n(M[1] + (hit ? 0 : 2))} for Q.`], ['결론', hit ? `They collide at ${V(M)} when t = ${t}.` : `They do not collide. At t = ${t} they are 2 ${u} apart.`]), P('t11', 'Find the distance between P and Q at t = 0, to 3 significant figures.', '처음 거리는?', ['벡터', `PQ = ${V([dx, dy])}`], ['답', `√(${dx * dx} + ${dy * dy}) = ${s3(Math.hypot(dx, dy))} ${u}`]), P('t11', 'Find the speed of P.', 'P의 빠르기는?', ['답', `√(${v1[0] ** 2} + ${v1[1] ** 2}) = ${s3(Math.hypot(...v1))} ${u} per ${tu.slice(0, -1)}`])); },
ht32: r => { const [w, ko, hs, us] = r.k([['A rescue plane flies horizontally and drops a box of food', '비행기에서 떨어뜨린 구호품', [80, 125, 180], [40, 50, 60]], ['A stone is thrown horizontally from the top of a cliff', '절벽에서 수평으로 던진 돌', [20, 45, 80], [8, 10, 12]], ['Water leaves a horizontal pipe high in a wall', '벽 위의 관에서 나온 물', [1.25, 5, 20], [3, 4, 5]]]), h = r.p(hs), u = r.p(us), t = Math.sqrt(h / 5), vy = 10 * t; return H('tech', '수평으로 떠난 물체', `${w}. The height is ${h} m and the starting speed is ${u} m s⁻¹. Take g = 10 m s⁻² and ignore air resistance.`, `${ko}이에요. 처음에는 수평으로만 움직여요.`, P('t17', 'Find the time taken to reach the ground.', '땅에 닿는 데 걸리는 시간은?', ['세로 운동의 식', `${h} = ${F(1, 2)} × 10 × t²`], ['답', `t = ${n(t)} s`]), P('t17', 'Find the horizontal distance travelled.', '수평으로 간 거리는?', ['답', `${u} × ${n(t)} = ${n(u * t)} m`]), P('t17', 'Find the speed when it reaches the ground, to 3 significant figures.', '땅에 닿을 때의 빠르기는?', ['세로 속도', `10 × ${n(t)} = ${n(vy)} m s⁻¹`], ['합치는 식', `√(${u}² + ${n(vy)}²)`], ['답', `${s3(Math.hypot(u, vy))} m s⁻¹`]), P('t17', 'Air resistance is important in reality. State how the horizontal distance changes, and explain why.', '공기 저항이 있으면 수평 거리는?', ['변화', 'It is shorter.'], ['까닭', 'The resistance reduces the horizontal speed during the motion.'])); },
ht33: r => { const [w, ko] = r.k([['A lift', '엘리베이터'], ['A train between two stations', '두 역 사이의 기차'], ['A cyclist between two traffic lights', '두 신호등 사이의 자전거']]), Tm = r.p([6, 8, 10, 12]), a = r.p([.3, .6, .9]), S = a * Tm ** 3 / 6; return H('tech', '멈췄다가 다시 멈출 때까지', `${w} starts from rest and stops again. Its velocity after t seconds is v = ${a}t(${Tm} − t) m s⁻¹, for 0 ≤ t ≤ ${Tm}.`, `${ko}가 멈춘 데서 떠나 다시 멈춰요.`, P('t13', 'Find the acceleration at t = 1.', 't = 1일 때 가속도는?', ['미분', `a = ${n(a * Tm)} − ${n(2 * a)}t`], ['답', `${n(a * Tm - 2 * a)} m s⁻²`]), P('t13', 'Find the maximum velocity.', '가장 빠른 속도는?', ['가속도 0', `t = ${Tm / 2}`], ['답', `${n(a * Tm * Tm / 4)} m s⁻¹`]), P('t13', 'Find the total distance travelled.', '움직인 거리는?', ['적분 식', `∫<sub>0</sub><sup>${Tm}</sup> (${n(a * Tm)}t − ${a}t²) dt`], ['적분', `[${n(a * Tm / 2)}t² − ${n(a / 3, 3)}t³]`], ['답', `${n(S)} m`]), P('t13', 'Find the average velocity for the whole journey.', '전체 평균 속도는?', ['답', `${n(S)} ÷ ${Tm} = ${n(S / Tm)} m s⁻¹`])); },
/* ---------- Further ---------- */
hx28: r => { const [w, A, B, un, ko] = r.k([['People move between two towns every year', 'Town A', 'Town B', 'people', '두 도시 사이의 이사'], ['Customers change between two phone companies every year', 'company A', 'company B', 'customers', '두 통신사를 옮기는 손님'], ['Bikes are returned to two stations every day', 'station A', 'station B', 'bikes', '두 대여소의 자전거']]), p = r.p([.8, .9]), q = r.p([.2, .3, .4]), a = r.p([2000, 4000]), b = r.p([1000, 3000]), a1 = p * a + q * b, b1 = a + b - a1, st = q / (1 - p + q) * (a + b), dt = p * (1 - q) - q * (1 - p); return H('fm', '해마다 옮겨 다니는 사람들', `${w}. Each time, ${n(p * 100)}% of the ${un} at ${A} stay there and the rest move to ${B}. From ${B}, ${n(q * 100)}% move to ${A}. At the start there are ${k3(a)} at ${A} and ${k3(b)} at ${B}.`, `${ko}이에요. 정해진 비율만 옮기고 모두 합친 수는 같아요.`, P('x3', 'Write down a matrix M so that the new numbers are M times the old numbers.', '행렬 M을 쓰세요.', ['첫 행', `${p}, ${q}`], ['둘째 행', `${n(1 - p)}, ${n(1 - q)}`]), P('x3', 'Find the numbers after one change.', '한 번 뒤의 수는?', ['A', `${p} × ${k3(a)} + ${q} × ${k3(b)} = ${k3(a1)}`], ['B', k3(b1)]), P('x3', 'Find the determinant of M and explain how the inverse matrix could be used here.', '행렬식을 구하고 역행렬의 쓰임을 설명하세요.', ['행렬식', `${p} × ${n(1 - q)} − ${q} × ${n(1 - p)} = ${n(dt)}`], ['쓰임', 'M⁻¹ times the present numbers gives the numbers one step earlier.']), P('x3', 'Find the numbers for which nothing changes.', '더 바뀌지 않는 수는?', ['식', `${n(1 - p)}A = ${q}B, A + B = ${k3(a + b)}`], ['답', `A = ${k3(st)}, B = ${k3(a + b - st)}`])); },
hx29: r => { const [w, y, ko] = r.k([['A heavy door closes by itself', 'the angle of the door in radians', '저절로 닫히는 문'], ['The needle of a weighing scale moves after a parcel is removed', 'the distance of the needle from zero in cm', '저울의 바늘'], ['A bridge moves after a lorry has crossed it', 'the displacement of the bridge in cm', '트럭이 지나간 뒤의 다리']]), a = r(1, 3), t = r(0, 2), b = a + r(1, 3), y0 = r.p([2, 4]), A = b * y0 / (b - a), B = -a * y0 / (b - a), tg = t === 0, m = tg ? 0 : r(1, 3), re = tg ? '' : m; return H('fm', '흔들릴까, 그냥 돌아올까', tg ? `${w}. The motion is modelled by ${F('d²y', 'dt²')} + ${a + b}${F('dy', 'dt')} + ${a * b}y = 0, where y is ${y}. At t = 0, y = ${y0} and ${F('dy', 'dt')} = 0.` : `${w}. The motion is modelled by ${F('d²y', 'dt²')} + ${2 * a}${F('dy', 'dt')} + ${a * a + m * m}y = 0, where y is ${y}. At t = 0, y = ${y0} and ${F('dy', 'dt')} = 0.`, `${ko}를 2계 미분방정식으로 나타냈어요.`, P('x12', 'Solve the auxiliary equation.', '보조방정식을 푸세요.', ['식', tg ? `λ² + ${a + b}λ + ${a * b} = 0` : `λ² + ${2 * a}λ + ${a * a + m * m} = 0`], ['근', tg ? `λ = −${a}, −${b}` : `λ = −${a} ± ${m === 1 ? '' : m}i`]), P('x12', 'Find y in terms of t.', 'y의 식은?', ['일반해', tg ? `y = Ae<sup>−${a}t</sup> + Be<sup>−${b}t</sup>` : `y = e<sup>−${a}t</sup>(A cos ${re === 1 ? '' : re}t + B sin ${re === 1 ? '' : re}t)`], ['첫 조건', tg ? `A + B = ${y0}` : `A = ${y0}`], ['둘째 조건', tg ? `−${a}A − ${b}B = 0` : `−${a}A + ${re === 1 ? '' : re}B = 0`], ['상수', tg ? `A = ${n(A)}, B = ${n(B)}` : `A = ${y0}, B = ${n(a * y0 / m)}`]), P('x12', 'Describe the motion for large t, and state whether it oscillates.', 't가 클 때의 움직임과, 흔들리는지 쓰세요.', ['0으로', 'y approaches 0.'], ['진동', tg ? 'It does not oscillate, because the roots are real (overdamped).' : 'It oscillates with decreasing amplitude, because the roots are complex (underdamped).'])); },
hx30: r => { const [w, it, ko] = r.k([['Oranges are stacked in a pyramid with a square base', 'oranges', '네모난 바닥으로 쌓은 오렌지'], ['Cannonballs in a museum are stacked in a pyramid with a square base', 'balls', '박물관에 쌓인 포탄'], ['Glasses at a party are stacked in a tower with square layers', 'glasses', '네모난 층으로 쌓은 유리잔']]), N = r.p([8, 10, 12]), S = N * (N + 1) * (2 * N + 1) / 6, L = r.p([3, 4]), S0 = L * (L + 1) * (2 * L + 1) / 6, big = N * N * (N + 1) ** 2 / 4; return H('fm', '쌓아 올린 오렌지의 수', `${w}. There is 1 in the top layer, 4 in the second layer and r² in layer r.`, `${ko}예요. 위에서 r번째 층에는 r²개가 있어요.`, P('x6', `Use a standard formula to find the total number of ${it} in ${N} layers.`, `${N}층이면 모두 몇 개인가요?`, ['공식', `Σr² = ${F(1, 6)}n(n + 1)(2n + 1)`], ['답', k3(S)]), P('x6', `The top ${L} layers are removed. Find how many are left.`, `위의 ${L}층을 빼면?`, ['뺄 수', `${S0}`], ['답', `${k3(S)} − ${S0} = ${k3(S - S0)}`]), P('x6', `Each of the ${it} in layer r costs r pence. Find the total cost of the ${N} layers in pounds.`, `r층의 것은 하나에 r펜스예요. 전체 값은?`, ['합', 'Σ(r² × r) = Σr³'], ['공식', `${F(1, 4)}n²(n + 1)²`], ['답', `${k3(big)}p = £${(big / 100).toFixed(2)}`]), P('x1', 'Prove by induction that Σr² = ' + F(1, 6) + 'n(n + 1)(2n + 1).', '귀납법으로 공식을 증명하세요.', ['n = 1', `Left side 1, right side ${F(1, 6)} × 1 × 2 × 3 = 1.`], ['가정', 'Assume that it is true for n = k.'], ['k + 1항을 더함', `${F(1, 6)}k(k + 1)(2k + 1) + (k + 1)²`], ['정리', `= ${F(1, 6)}(k + 1)(k + 2)(2k + 3)`], ['결론', 'It is true for n = 1, and if true for k it is true for k + 1, so it is true for all positive integers n.'])); },
});
}
;
/* 실생활 문제 2: 화학, 생물, 경제의 시험형, 자료 해석 gd10~gd18, 과학 쓰기, 에세이 */
{
const F = (a, b) => `<span class="fr"><i>${a}</i><i>${b}</i></span>`, n = (x, d = 2) => String(+(+x).toFixed(d)).replace('-', '−'), s3 = x => { const t = (+x).toPrecision(3); return (/e/.test(t) ? String(+t) : t).replace('-', '−'); }, k3 = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ','), m$ = x => '£' + (x % 1 ? (+x).toFixed(2) : k3(x));
const P = (u, q, ko, ...c) => ({ u, q, ko, c: c.map(([a, b]) => [1, a, b]) }), H = (s, t, q, ko, ...p) => ({ s, t, q, ko, p }), T = R => R[0].length > 4 ? T(R[0].map((_, i) => R.map(x => x[i]))) : `<table class="tt dt"><thead><tr>${R[0].map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${R.slice(1).map(r => `<tr>${r.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table>`;
Object.assign(HV, {
/* ---------- 화학 ---------- */
hc48: r => { const [w, fo, Mr, z, lab, ko] = r.k([['a white vinegar', 'ethanoic acid, CH₃COOH', 60, 1, [40, 50, 60], '식초의 에탄산'], ['a lemon juice', 'citric acid, C₆H₈O₇', 192, 3, [45, 50, 55], '레몬즙의 시트르산'], ['a cleaner for kettles', 'sulfamic acid, H₃NSO₃', 97, 1, [50, 60, 80], '주전자 세제의 술팜산']]), lb = r.p(lab), f = r.p([.9, .96, 1.02]), g = lb * f, c = g / Mr, V = Math.round(c / 10 * 25 * z / .1 * 10) / 10, c1 = .1 * V / 25 / z, cc = c1 * 10, gg = cc * Mr; return H('chem', '상표에 적힌 농도는 맞을까', `A student tests ${w}. The acid in it is ${fo}. 25.0 cm³ of the product is diluted to 250 cm³. 25.0 cm³ of the diluted solution needs ${V.toFixed(1)} cm³ of 0.100 mol dm⁻³ NaOH. 1 mol of the acid reacts with ${z} mol of NaOH. The label says ${lb} g dm⁻³.`, `${ko}을 열 배로 묽혀 적정했어요. 상표의 농도와 견주어요.`, P('c4', 'Calculate the amount of NaOH used.', '쓴 NaOH의 몰수는?', ['답', `0.100 × ${V.toFixed(1)} ÷ 1000 = ${s3(.1 * V / 1000)} mol`]), P('c4', 'Calculate the concentration of the acid in the original product in mol dm⁻³.', '원래 제품의 산의 농도는?', ['산의 몰수', z > 1 ? `${s3(.1 * V / 1000)} ÷ ${z} = ${s3(.1 * V / 1000 / z)} mol` : `The ratio is 1:1, so ${s3(.1 * V / 1000)} mol of the acid.`], ['묽힌 용액', `÷ 0.0250 = ${s3(c1)} mol dm⁻³`], ['열 배', `× 10 = ${s3(cc)} mol dm⁻³`]), P('c3', 'Convert this to g dm⁻³.', 'g dm⁻³로 바꾸세요.', ['몰질량을 곱함', `× ${Mr}`], ['답', `${s3(gg)} g dm⁻³`]), P('c6', 'The uncertainty of the experiment is 3%. Decide whether the label is correct.', '실험의 불확도가 3%일 때 상표가 맞는지 판단하세요.', ['차이', `(${lb} − ${s3(gg)}) ÷ ${lb} × 100 = ${n((lb - +gg.toPrecision(3)) / lb * 100, 1)}%`], ['판단', Math.abs((lb - +gg.toPrecision(3)) / lb * 100) > 3 ? 'The difference is larger than 3%, so the label is probably not correct.' : 'The difference is smaller than 3%, so the result agrees with the label.'])); },
hc49: r => { const [w, V, p, T1, T2, gas, M, ko, risk] = r.k([['A scuba tank of volume 12.0 dm³ contains air at 2.00 × 10⁷ Pa', 12, 2e7, 15, 45, 'air', 29, '잠수용 공기통', 'It must not be left in a hot car.'], ['An aerosol can of volume 0.400 dm³ contains butane gas at 3.00 × 10⁵ Pa', .4, 3e5, 20, 60, 'butane', 58, '스프레이 통', 'It must be kept away from fires and direct sunlight.'], ['A weather balloon box contains a cylinder of volume 5.00 dm³ with helium at 1.50 × 10⁷ Pa', 5, 1.5e7, 10, 40, 'helium', 4, '기상 풍선에 쓰는 헬륨 통', 'It must be stored in a cool place.']]), nn = p * V / 1000 / 8.31 / (T1 + 273), p2 = p * (T2 + 273) / (T1 + 273), sc = x => { const e = Math.floor(Math.log10(x)); return (x / 10 ** e).toFixed(2) + ' × 10' + String(e).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]); }; return H('chem', '통 속의 기체와 뜨거운 날', `${w} and ${T1} °C. The gas is ideal. R = 8.31 J K⁻¹ mol⁻¹. The molar mass of ${gas} is ${M} g mol⁻¹.`, `${ko}이에요. 통의 부피는 바뀌지 않아요.`, P('c14', 'Calculate the amount of gas in mol.', '기체는 몇 몰인가요?', ['단위', `${V} dm³ = ${n(V / 1000, 5)} m³ and ${T1} °C = ${T1 + 273} K`], ['식', 'n = pV ÷ RT'], ['답', `${s3(nn)} mol`]), P('c3', 'Calculate the mass of the gas.', '기체의 질량은?', ['답', `${s3(nn)} × ${M} = ${s3(nn * M)} g`]), P('c14', `The temperature rises to ${T2} °C. Calculate the new pressure.`, `${T2} °C가 되면 압력은?`, ['비례', `p₂ = p₁ × ${F(T2 + 273, T1 + 273)}`], ['답', `${sc(p2)} Pa`]), P('c14', 'Use your answer to suggest a safety rule, and explain it by using the movement of particles.', '안전 규칙 하나를 입자의 움직임으로 설명하세요.', ['규칙', risk], ['까닭', 'At a higher temperature the particles move faster and hit the walls harder and more often.'])); },
hc50: r => { const [w, eq, a, Ma, b, Mb, ko, why] = r.k([['Aspirin is made from salicylic acid', 'C₇H₆O₃ + C₄H₆O₃ → C₉H₈O₄ + CH₃COOH', 'salicylic acid', 138, 'aspirin', 180, '아스피린', 'Some aspirin stays in solution when the crystals are filtered.'], ['Ammonium sulfate, a fertiliser, is made from ammonia', '2NH₃ + H₂SO₄ → (NH₄)₂SO₄', 'ammonia', 17, 'ammonium sulfate', 132, '비료로 쓰는 황산 암모늄', 'Some crystals are lost when they are moved to another container.'], ['Iron is made from iron(III) oxide', 'Fe₂O₃ + 3CO → 2Fe + 3CO₂', 'iron(III) oxide', 159.6, 'iron', 55.8, '철', 'Some of the oxide does not react.']]), k = b === 'ammonium sulfate' ? .5 : b === 'iron' ? 2 : 1, mm = Ma * r.p([.05, .1, .2]), y = r.p([72, 80, 85]), mx = mm / Ma * k * Mb, ae = b === 'aspirin' ? 180 / 240 : b === 'iron' ? 111.6 / (159.6 + 84) : 1; return H('chem', '공장에서 얼마나 얻을까', `${w}: ${eq}. A student uses ${s3(mm)} g of ${a} (M = ${Ma} g mol⁻¹) with an excess of the other reactant and obtains ${s3(mx * y / 100)} g of ${b} (M = ${Mb} g mol⁻¹).`, `${ko}을 만드는 반응이에요. 다른 반응물은 넉넉해요.`, P('c3', `Calculate the maximum mass of ${b}.`, '얻을 수 있는 가장 큰 질량은?', ['몰수', `${s3(mm)} ÷ ${Ma} = ${s3(mm / Ma)} mol`], ['몰비', `${s3(mm / Ma * k)} mol of ${b}`], ['질량', `${s3(mx)} g`]), P('c3', 'Calculate the percentage yield.', '수득률은?', ['식', `${s3(mx * y / 100)} ÷ ${s3(mx)} × 100`], ['답', `about ${y}%`]), P('c3', 'Calculate the atom economy of the reaction.', '원자 경제성은?', ['식', b === 'aspirin' ? '180 ÷ (180 + 60) × 100' : b === 'iron' ? '111.6 ÷ (111.6 + 132) × 100' : 'There is only one product.'], ['답', b === 'iron' ? '45.8%' : `${n(ae * 100, 1)}%`]), P('c3', 'Give one reason why the yield is less than 100%.', '수득률이 100%보다 작은 까닭은?', ['까닭', why])); },
hc51: r => { const L = [['methanol', 32, 726, 5.5], ['ethanol', 46, 1367, 7], ['butane', 58, 2877, 6.2], ['octane', 114, 5470, 9.5]], [w, ko] = r.k([['A walking club wants a fuel for a small stove', '등산용 버너의 연료'], ['An engineer compares fuels for a racing car', '경주용 자동차의 연료'], ['An aid organisation needs a fuel for cooking in a camp', '구호 캠프의 요리용 연료']]), i = r(0, 1), j = r(2, 3), A = L[i], B = L[j], mW = r.p([500, 1000]), q = mW * 4.18 * 80 / 1000, e = r.p([40, 50]), per = B[2] / B[1]; return H('chem', '어떤 연료를 가져갈까', `${w} and compares two fuels.${T([['', A[0], B[0]], ['Molar mass / g mol⁻¹', A[1], B[1]], ['Energy released by burning 1 mol / kJ', k3(A[2]), k3(B[2])]])}`, `${ko}로 두 가지를 견주어요.`, P('c7', 'Calculate the energy released per gram for each fuel.', '1 g마다 나오는 에너지는?', ['첫째', `${k3(A[2])} ÷ ${A[1]} = ${s3(A[2] / A[1])} kJ g⁻¹`], ['둘째', `${k3(B[2])} ÷ ${B[1]} = ${s3(per)} kJ g⁻¹`]), P('c7', `Calculate the energy needed to heat ${mW} g of water from 20 °C to 100 °C. (c = 4.18 J g⁻¹ K⁻¹)`, `물 ${mW} g을 20 °C에서 100 °C로 데우는 에너지는?`, ['식', `${mW} × 4.18 × 80`], ['답', `${s3(q)} kJ`]), P('c7', `Only ${e}% of the energy reaches the water. Calculate the mass of ${B[0]} needed.`, `에너지의 ${e}%만 물에 가면 ${B[0]}은 몇 g 필요한가요?`, ['필요한 에너지', `${s3(q)} ÷ ${e / 100} = ${s3(q / e * 100)} kJ`], ['답', `÷ ${s3(per)} = ${s3(q / e * 100 / per)} g`]), P('c7', `Recommend one fuel. Use the data and one other factor.`, '한 가지를 추천하세요. 자료와 다른 요인 하나를 쓰세요.', ['자료', `${B[0][0].toUpperCase() + B[0].slice(1)} releases more energy per gram, so less mass is carried.`], ['다른 요인', `However, safety also matters. For example, ${B[0] === 'butane' ? 'butane is a flammable gas and needs a strong container' : 'octane burns less cleanly and can produce soot and carbon monoxide'}.`])); },
hc52: r => { const [w, ka, nm, ko, safe] = r.k([['A shampoo contains', 1.74e-5, 'ethanoic acid', '샴푸', [3.5, 5.5]], ['A drink contains', 1.38e-5, 'benzoic acid', '음료수', [2.5, 3.6]], ['A skin cream contains', 1.38e-4, 'lactic acid', '피부 크림', [3.5, 5]]]), kA = nm === 'benzoic acid' ? 6.31e-5 : ka, c = r.p([.01, .02, .05, .1]), h = Math.sqrt(kA * c), pH = -Math.log10(h), rat = 10, pK = -Math.log10(kA), sc = x => { const e = Math.floor(Math.log10(x)); return (x / 10 ** e).toFixed(2) + ' × 10⁻' + String(-e).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]); }, ok = pH >= safe[0] && pH <= safe[1]; return H('chem', '화장품과 음료의 pH', `${w} ${nm}, a weak acid with Kₐ = ${sc(kA)} mol dm⁻³. Its concentration is ${c.toFixed(2)} mol dm⁻³. The pH of the product must be between ${safe[0]} and ${safe[1]}.`, `${ko}에 약산이 들어 있어요. 제품의 pH가 정해진 범위에 있어야 해요.`, P('c10', 'Calculate the pH of a solution of the acid at this concentration.', '이 농도인 산 용액의 pH는?', ['식', '[H⁺] = √(Kₐ × c)'], ['[H⁺]', `${sc(h)} mol dm⁻³`], ['pH', n(pH)]), P('c10', 'State one approximation that you used.', '계산에 쓴 근사는?', ['근사', 'The amount of acid that dissociates is very small, so [HA] is still equal to c.']), P('c10', 'State whether the pH is suitable for the product.', '제품에 알맞은 pH인가요?', ['판단', ok ? `Yes, ${n(pH)} is within the range.` : `No, ${n(pH)} is outside the range.`]), P('c10', 'The manufacturer adds the sodium salt of the acid. Explain why the pH now changes very little when a small amount of acid is added.', '나트륨염을 더하면 산을 조금 넣어도 pH가 거의 안 바뀌는 까닭은?', ['완충 용액', 'The mixture of the weak acid and its salt is a buffer solution.'], ['A⁻가 반응', 'The added H⁺ ions react with A⁻ ions to form HA.'], ['비율', 'The ratio of [HA] to [A⁻] changes very little, so the pH is almost constant.'])); },
hc53: r => { const [w, M1, e1, M2, e2, eq, ko, use] = r.k([['A simple cell for a school torch has a zinc electrode and a copper electrode', 'Zn', -.76, 'Cu', .34, 'Zn + Cu²⁺ → Zn²⁺ + Cu', '손전등에 쓰는 전지', 'copper'], ['A steel ship is protected by blocks of zinc on its body', 'Zn', -.76, 'Fe', -.44, 'Zn + Fe²⁺ → Zn²⁺ + Fe', '배를 지키는 아연 덩어리', 'iron'], ['A pipe under the ground is made of iron and is connected to a block of magnesium', 'Mg', -2.37, 'Fe', -.44, 'Mg + Fe²⁺ → Mg²⁺ + Fe', '땅속 철관과 마그네슘', 'iron']]), I = r.p([.2, .5, 1]), hr = r.p([2, 5, 10]), Q = I * hr * 3600, mol = Q / 96500 / 2, Mr = { Zn: 65.4, Mg: 24.3 }[M1]; return H('chem', '전지와 녹을 막는 금속', `${w}. The standard electrode potentials are ${n(e1)} V for ${M1}²⁺/${M1} and ${e2 > 0 ? '+' : ''}${n(e2)} V for ${M2}²⁺/${M2}. F = 96 500 C mol⁻¹.`, `${ko}예요. 두 금속의 표준 전극 전위가 나와 있어요.`, P('c16', 'Calculate the standard cell potential.', '표준 전지 전위는?', ['식', `${n(e2)} − (${n(e1)})`], ['답', `${(e2 - e1).toFixed(2)} V`]), P('c16', 'Write the overall equation and state which metal is oxidised.', '전체 반응식과 산화되는 금속은?', ['식', eq], ['산화', `${M1} is oxidised, because it has the more negative electrode potential.`]), P('c16', `A current of ${I.toFixed(1)} A flows for ${hr} hours. Calculate the mass of ${M1} that is lost.`, `${I.toFixed(1)} A가 ${hr}시간 흐르면 ${M1}은 몇 g 줄어드나요?`, ['전하량', `${I.toFixed(1)} × ${hr} × 3600 = ${k3(Q)} C`], ['몰수', `${k3(Q)} ÷ (2 × 96 500) = ${s3(mol)} mol`], ['질량', `× ${Mr} = ${s3(mol * Mr)} g`]), P('c16', M2 === 'Cu' ? 'Explain why the voltage of a real torch cell falls after some time.' : `Explain why the ${use} does not rust while the ${M1 === 'Zn' ? 'zinc' : 'magnesium'} is present.`, M2 === 'Cu' ? '쓰다 보면 전압이 떨어지는 까닭은?' : '철이 녹슬지 않는 까닭은?', ['까닭', M2 === 'Cu' ? 'The concentration of Cu²⁺ decreases and that of Zn²⁺ increases.' : 'It loses electrons more easily than iron, so it is oxidised instead of the iron.'], ['이어서', M2 === 'Cu' ? 'So the cell reaction moves closer to equilibrium and the potential difference becomes smaller.' : 'The electrons flow to the iron, so iron atoms do not form ions.'])); },
/* ---------- 생물 ---------- */
hi47: r => { const [w, sub, ko, adv] = r.k([['A company tests a protease for washing powder', 'protein stains', '세탁 세제의 단백질 분해 효소', 'Clothes can be washed at a low temperature, which saves energy.'], ['A baker tests an amylase for bread', 'starch', '빵 반죽의 아밀레이스', 'The dough rises faster because yeast receives more sugar.'], ['A juice factory tests a pectinase', 'pectin', '주스 공장의 펙틴 분해 효소', 'More juice is obtained from the same amount of fruit.']]), a = r.p([4, 5, 6]), b = a * r.p([1.8, 2]), c = b * 1.6, d = r.p([1, 1.5]); return H('bio', '세제와 빵 속의 효소', `${w}. The enzyme breaks down ${sub}. The table shows the initial rate at different temperatures.${T([['Temperature / °C', '20', '30', '40', '60'], ['Rate / mg min⁻¹', n(a, 1), n(b, 1), n(c, 1), n(d, 1)]])}`, `${ko}를 여러 온도에서 시험했어요.`, P('bi2', 'Calculate the Q₁₀ value between 20 °C and 30 °C.', '20 °C와 30 °C 사이의 Q₁₀은?', ['식', `${n(b, 1)} ÷ ${n(a, 1)}`], ['답', n(b / a, 1)]), P('bi2', 'Explain the change in rate between 20 °C and 40 °C.', '20 °C에서 40 °C까지 빨라지는 까닭은?', ['운동 에너지', 'The molecules have more kinetic energy.'], ['충돌', 'There are more successful collisions between the enzyme and the substrate.'], ['복합체', 'More enzyme–substrate complexes form per second.']), P('bi2', 'Explain the rate at 60 °C.', '60 °C의 결과를 설명하세요.', ['결합이 끊김', 'Bonds that hold the tertiary structure break.'], ['활성 부위', 'The active site changes shape and is no longer complementary to the substrate.']), P('bi2', 'The company says that 40 °C is the optimum temperature. Evaluate this statement.', '40 °C가 최적 온도라는 말을 평가하세요.', ['판단', 'It is the highest rate in the table, but the real optimum may be anywhere between 30 °C and 60 °C.'], ['개선', 'More temperatures around 40 °C should be tested.']), P('bi2', 'Give one advantage of using this enzyme.', '이 효소를 쓰는 좋은 점은?', ['장점', adv])); },
hi48: r => { const [w, ob, um, ko] = r.k([['A doctor looks at a blood sample', 'a red blood cell', [7, 7.5, 8], '혈액 속 적혈구'], ['A water company looks at a sample from a river', 'an alga', [20, 25, 40], '강물 속 조류'], ['A food inspector looks at a sample of yoghurt', 'a bacterium', [2, 2.5, 4], '요구르트 속 세균']]), s = r.p(um), M = r.p([400, 1000, 2000]), mm = s * M / 1000, ep = r.p([10, 20, 25]), um1 = r.p([2.5, 4]), cells = r.p([48, 60, 75]); return H('bio', '현미경으로 재고 세기', `${w} with a light microscope. In a photograph with a magnification of ×${k3(M)}, the image of ${ob} is ${n(mm, 1)} mm long.`, `${ko}를 현미경으로 봤어요.`, P('bi16', 'Calculate the real length in micrometres.', '실제 길이는 몇 μm인가요?', ['식', 'real size = image size ÷ magnification'], ['단위', `${n(mm, 1)} mm = ${k3(mm * 1000)} μm`], ['답', `${k3(mm * 1000)} ÷ ${k3(M)} = ${n(s, 1)} μm`]), P('bi16', `One division of the eyepiece scale is ${um1} μm. Calculate how many divisions the cell covers.`, `접안 눈금 한 칸이 ${um1} μm일 때 몇 칸인가요?`, ['답', `${n(s, 1)} ÷ ${um1} = ${n(s / um1, 1)}`]), P('bi16', `A diluted sample (1 in 100) contains ${cells} cells in 0.1 mm³. Calculate the number of cells in 1 mm³ of the original sample.`, `100배로 묽힌 0.1 mm³에 세포가 ${cells}개 있어요. 원래 1 mm³에는?`, ['부피', `${cells} × 10 = ${cells * 10}`], ['묽힌 배수', `× 100 = ${k3(cells * 1000)}`]), P('bi16', 'Explain why an electron microscope is needed to see ribosomes.', '리보솜을 보려면 전자 현미경이 필요한 까닭은?', ['해상도', 'An electron microscope has a higher resolution.'], ['파장', 'Electrons have a much shorter wavelength than light.']), P('bi16', 'Give one disadvantage of using a transmission electron microscope for this sample.', '이 표본에 투과 전자 현미경을 쓸 때의 단점은?', ['단점', 'The sample must be dead, because it is placed in a vacuum.'])); },
hi49: r => { const [w, ko] = r.k([['A hospital gives a patient a drip of salt solution', '병원에서 맞는 수액'], ['A runner drinks a large volume of pure water after a race', '달리기 뒤에 마신 많은 물'], ['A cook puts slices of cucumber in very salty water', '아주 짠물에 담근 오이']]), q = /cook/.test(w), a = q ? r.p([-600, -700]) : -r.p([700, 750]), b = q ? r.p([-2500, -3000]) : r.p([-200, -300, -400]), out = q; return H('bio', '수액과 오이, 물은 어디로 갈까', `${w}. The water potential of the ${q ? 'cucumber cells' : 'blood cells'} is ${n(a)} kPa. The water potential of the ${q ? 'salty water' : 'solution around the cells is now'} ${q ? 'is ' : ''}${n(b)} kPa.`.replace('around the cells is now ', 'around the cells is now '), `${ko}이에요. 세포와 바깥의 수분 퍼텐셜이 달라요.`, P('bi4', 'Calculate the difference in water potential.', '수분 퍼텐셜의 차이는?', ['답', `${Math.abs(a - b)} kPa`]), P('bi4', 'State the direction of the net movement of water, and explain your answer.', '물은 어느 쪽으로 가고, 까닭은?', ['방향', out ? 'Water moves out of the cells.' : 'Water moves into the cells.'], ['까닭', `Water moves by osmosis from a higher water potential (${n(Math.max(a, b))} kPa) to a lower water potential (${n(Math.min(a, b))} kPa).`], ['막', 'It crosses a partially permeable membrane.']), P('bi4', 'Describe the effect on the cells.', '세포는 어떻게 되나요?', ['변화', out ? 'The cells lose water and become plasmolysed.' : 'The cells swell and may burst (lysis).'], ['까닭', out ? 'The cytoplasm shrinks and the membrane pulls away from the cell wall.' : 'Animal cells have no cell wall to resist the pressure.']), P('bi4', out ? 'Explain why bacteria do not grow well on this food.' : 'Suggest the water potential of a safe solution, and explain your choice.', out ? '이 음식에서 세균이 잘 자라지 못하는 까닭은?' : '안전한 용액의 수분 퍼텐셜과 까닭은?', ['답', out ? 'The bacteria also lose water by osmosis.' : `${n(a)} kPa`], ['까닭', out ? 'Without enough water, their enzymes and metabolism cannot work normally.' : 'It is isotonic, so there is no net movement of water.'])); },
hi50: r => { const [w, ko, ch] = r.k([['A footballer before and after six months of training', '여섯 달 훈련한 축구 선수', 'training'], ['A person who begins to cycle to work, before and after one year', '자전거로 출근한 사람', 'regular cycling'], ['A patient before and after an exercise programme', '운동 프로그램을 마친 환자', 'the programme']]), h1 = r.p([70, 75, 80]), s1 = r.p([65, 70]), h2 = h1 - r.p([15, 20]), co = h1 * s1, s2 = Math.round(co / h2), hm = r.p([180, 190]), sm = r.p([110, 120]); return H('bio', '훈련하면 심장은 어떻게 바뀔까', `The table shows data for one person at rest: ${w[0].toLowerCase() + w.slice(1)}.${T([['', 'Before', 'After'], ['Heart rate / beats min⁻¹', h1, h2], ['Stroke volume / cm³', s1, s2]])}`, `${ko}의 쉴 때 자료예요.`, P('bi17', 'Calculate the cardiac output before and after, in dm³ min⁻¹.', '앞뒤의 심박출량은?', ['앞', `${h1} × ${s1} ÷ 1000 = ${n(co / 1000)}`], ['뒤', `${h2} × ${s2} ÷ 1000 = ${n(h2 * s2 / 1000)}`]), P('bi17', `Explain how ${ch} causes these changes.`, '왜 이렇게 바뀌었나요?', ['근육', 'The muscle of the left ventricle becomes thicker and stronger.'], ['한 번의 양', 'It pumps more blood in each contraction, so the stroke volume increases.'], ['느려짐', 'Fewer beats are needed for the same cardiac output at rest.']), P('bi17', `After this change, the maximum heart rate is ${hm} and the stroke volume is ${sm} cm³ during hard exercise. Calculate how many times greater the cardiac output is than at rest.`, '격렬한 운동 때 심박출량은 쉴 때의 몇 배인가요?', ['운동할 때', `${hm} × ${sm} ÷ 1000 = ${n(hm * sm / 1000)}`], ['답', `÷ ${n(h2 * s2 / 1000)} = ${n(hm * sm / h2 / s2, 1)} times`]), P('bi17', 'Explain why muscles need a greater cardiac output during exercise.', '운동할 때 심박출량이 커야 하는 까닭은?', ['공급', 'More oxygen and glucose must reach the muscles for respiration.'], ['제거', 'More carbon dioxide and lactate must be removed.']), P('bi21', 'Give one reason why these data are not enough for a general conclusion.', '이 자료만으로 일반적인 결론을 못 내리는 까닭은?', ['까닭', 'They come from only one person, and there is no control.'])); },
hi51: r => { const [w, ko, un] = r.k([['Cystic fibrosis is caused by a recessive allele. In one country', '낭성 섬유증', [2500, 1600, 3600]], ['Red hair in one population is caused by a recessive allele. In this population', '붉은 머리', [25, 16, 100]], ['White fur in a population of mice is caused by a recessive allele. In this population', '흰 털의 쥐', [25, 100, 400]]]), N = r.p(un), q = 1 / Math.sqrt(N), p = 1 - q, pop = r.p([10000, 50000]), h = 2 * p * q; return H('bio', '보인자는 몇 명일까', `${w}, 1 in ${k3(N)} individuals shows this characteristic.`, `${ko}은 열성 대립유전자 때문이에요. 몇에 하나가 나타나는지 알아요.`, P('bi13', 'Calculate the frequency of the recessive allele.', '열성 대립유전자의 빈도는?', ['q²', `q² = 1 ÷ ${k3(N)} = ${n(1 / N, 6)}`], ['q', `q = ${n(q, 4)}`]), P('bi13', `Estimate the number of heterozygous individuals in a population of ${k3(pop)}.`, `${k3(pop)} 가운데 이형접합은 몇인가요?`, ['p', `p = ${n(p, 4)}`], ['2pq', `2 × ${n(p, 4)} × ${n(q, 4)} = ${n(h, 4)}`], ['답', `about ${k3(h * pop)}`]), P('bi13', 'State two assumptions of the Hardy–Weinberg principle.', '하디-바인베르크 원리의 가정 두 가지는?', ['하나', 'Mating is random.'], ['둘', 'There is no selection, mutation or migration, and the population is large.']), P('bi13', 'Two heterozygous parents have a child. Calculate the probability that the child shows the characteristic.', '이형접합 부모의 아이에게 나타날 확률은?', ['교배', 'Aa × Aa gives AA, Aa, Aa and aa.'], ['답', '0.25']), P('bi13', /Cystic/.test(w) ? 'Explain why the allele stays in the population although the disease is serious.' : 'The environment changes, and individuals with this characteristic now survive less often. Explain what happens to the allele over many generations.', /Cystic/.test(w) ? '병이 심한데도 이 대립유전자가 없어지지 않는 까닭은?' : '이 특징을 가진 개체가 덜 살아남게 되면 대립유전자는 어떻게 되나요?', ['답', /Cystic/.test(w) ? 'Most copies of the allele are in heterozygous people, who are healthy.' : 'They have fewer offspring, so the frequency of the allele decreases.'], ['이어서', /Cystic/.test(w) ? 'So they survive and pass it on to their children.' : 'It does not disappear quickly, because heterozygous individuals still carry it.'])); },
hi52: r => { const [w, an, pl, ko, bad] = r.k([['snails', 'snail', 'a garden', '정원의 달팽이', 'Bright paint may make the snails easier for birds to see.'], ['fish', 'fish', 'a lake', '호수의 물고기', 'A tag may make swimming more difficult.'], ['woodlice', 'woodlouse', 'a forest floor', '숲 바닥의 쥐며느리', 'Paint may harm the animals or make them easier to see.'], ['crabs', 'crab', 'a beach', '바닷가의 게', 'A mark may be lost when a crab changes its shell.']]), n1 = r.p([40, 50, 60]), R = r.p([5, 8, 10]), n2 = R * r.p([5, 6, 8]), Nn = n1 * n2 / R, ar = r.p([200, 400, 500]); return H('bio', '모두 세지 않고 수 어림하기', `A student wants to estimate the number of ${w} in ${pl} with an area of ${ar} m². On Monday she catches ${n1}, marks them and releases them. On Thursday she catches ${n2}, and ${R} of them are marked.`, `${ko}를 잡아서 표시하고 놓아준 다음 다시 잡았어요.`, P('bi20', 'Estimate the size of the population.', '모두 몇 마리쯤인가요?', ['식', `${F(`${n1} × ${n2}`, R)}`], ['답', k3(Nn)]), P('bi20', 'Calculate the density per m².', '1 m²마다 몇 마리인가요?', ['답', `${k3(Nn)} ÷ ${ar} = ${n(Nn / ar)} m⁻²`]), P('bi20', 'State two assumptions of this method.', '이 방법의 가정 두 가지는?', ['섞임', 'The marked animals mix completely with the others.'], ['닫힌 집단', 'There are no births, deaths or migration between the two samples.']), P('bi20', bad + ' Explain how this affects the estimate.', '표시 때문에 덜 다시 잡히면 어림값은 어떻게 되나요?', ['다시 잡힌 수', 'Fewer marked animals are caught again.'], ['결과', 'The number at the bottom is too small, so the estimate is too large.']), P('bi21', 'Suggest one way to make the estimate more reliable.', '더 믿을 만하게 하려면?', ['방법', 'Repeat the method several times and calculate a mean, or use larger samples.'])); },
/* ---------- 경제 ---------- */
he26: r => { const [w, it, ko, el] = r.k([['A train company', 'tickets', '기차표', 1], ['A cinema', 'tickets', '영화표', 1], ['A petrol station', 'cans of petrol', '휘발유 통', 0], ['A pharmacy', 'packs of a medicine that patients need every day', '매일 먹는 약', 0]]), p1 = r.p([10, 20]), up = r.p([10, 20]), e = el ? r.p([1.5, 2]) : r.p([.2, .3, .5]), q1 = r.p([1000, 2000, 4000]), p2 = p1 * (1 + up / 100), q2 = q1 * (1 - e * up / 100); return H('econ', '값을 올리면 더 벌까', `${w} raises its price from £${p1} to £${p2}. The quantity demanded falls from ${k3(q1)} to ${k3(q2)} ${it} a day.`, `${ko}의 값을 올렸더니 파는 양이 줄었어요.`, P('e3', 'Calculate the price elasticity of demand.', '수요의 가격탄력성은?', ['양의 변화율', `−${n(e * up)}%`], ['값의 변화율', `+${up}%`], ['답', `PED = −${n(e)}`]), P('e3', 'Calculate the change in total revenue.', '총수입의 변화는?', ['전', `£${p1} × ${k3(q1)} = £${k3(p1 * q1)}`], ['후', `£${p2} × ${k3(q2)} = £${k3(p2 * q2)}`], ['차이', `${p2 * q2 > p1 * q1 ? 'an increase' : 'a decrease'} of £${k3(Math.abs(p2 * q2 - p1 * q1))}`]), P('e3', 'Explain two reasons for the value of the elasticity.', '탄력성이 이런 까닭 두 가지는?', ['대체재', el ? 'There are close substitutes, such as other forms of travel or entertainment.' : 'There are few close substitutes.'], ['필요', el ? 'It is not a necessity for many customers, so they can wait or choose not to buy.' : 'It is a necessity, so people cannot reduce their use very much.']), P('e3', 'Advise the firm about its next price decision.', '다음 가격 결정에 조언하세요.', ['조언', el ? 'It should not raise the price again. A lower price would increase total revenue.' : 'A higher price would raise total revenue.'], ['조건', el ? 'However, it must have enough capacity for more customers.' : 'However, demand becomes more elastic in the long run, and the government may limit the price.'])); },
he27: r => { const [w, ko, eq, sub] = r.k([['strawberries', '딸기', ['Heavy rain destroys part of the crop', 'left', 'S'], 'cherries'], ['second-hand bicycles', '중고 자전거', ['The price of petrol rises sharply', 'right', 'D'], 'new bicycles'], ['face masks', '마스크', ['A new virus spreads quickly', 'right', 'D'], 'cloth masks'], ['avocados', '아보카도', ['A large new farm begins to sell its crop', 'right', 'S'], 'olives']]), [ev, dir, cv] = eq, P0 = r.p([4, 6, 8]), a = 100, b = r.p([5, 10]), d = r.p([5, 10]), Q0 = a, up = cv === 'D' || dir === 'left', dq = b + d, sh = 2 * dq, A = a + b * P0, C = a - d * P0, P1 = up ? P0 + 2 : P0 - 2, Q1 = cv === 'D' ? C + d * P1 : A - b * P1, C2 = cv === 'S' ? Q1 - d * P1 : C, A2 = cv === 'D' ? Q1 + b * P1 : A, f = (k, s, m) => `${k}${s < 0 ? ' − ' : ' + '}${m}P`; return H('econ', '뉴스 한 줄이 값을 바꾼다', `The market for ${w} has demand Qd = ${f(A, -1, b)} and supply Qs = ${f(C, 1, d)}, where P is the price in pounds and Q is in thousands. ${ev}.`, `${ko} 시장의 수요와 공급이에요. 그런데 새로운 일이 생겼어요.`, P('e2', 'Calculate the original equilibrium price and quantity.', '원래 균형은?', ['같게 놓음', `${A} − ${b}P = ${C} + ${d}P`], ['값', `P = £${P0}`], ['양', `Q = ${Q0} thousand`]), P('e2', 'State which curve shifts and in which direction. Give a reason.', '어느 곡선이 어디로 움직이나요?', ['곡선과 방향', `The ${cv === 'D' ? 'demand' : 'supply'} curve shifts to the ${dir}.`], ['까닭', { 'Heavy rain destroys part of the crop': 'Producers can sell less at every price.', 'The price of petrol rises sharply': 'Bicycles are a substitute for car travel, so more people want them at every price.', 'A new virus spreads quickly': 'People want more masks at every price to protect their health.', 'A large new farm begins to sell its crop': 'There are more producers, so more is offered at every price.' }[ev]]), P('e2', `The new ${cv === 'D' ? 'demand' : 'supply'} is Q = ${cv === 'D' ? f(A2, -1, b) : f(C2, 1, d)}. Calculate the new equilibrium.`, '새 균형은?', ['값', `P = £${P1}`], ['양', `Q = ${Q1} thousand`]), P('e2', `Explain the effect on the market for ${sub}, a substitute.`, `대체재인 ${sub} 시장에는 어떤 영향이 있나요?`, ['수요', `The price of ${w} ${up ? 'rises' : 'falls'}, so the demand for ${sub} ${up ? 'increases' : 'decreases'}.`], ['값', `The price of ${sub} therefore ${up ? 'rises' : 'falls'}, other things being equal.`])); },
he28: r => { const [w, per, ko, h] = r.k([['A factory beside a river', 'tonnes of paper', '강가의 제지 공장', 'The waste kills fish, so fishermen lose income'], ['An airport near a town', 'flights', '마을 옆 공항', 'The noise disturbs people who live in the town'], ['A cement company', 'tonnes of cement', '시멘트 회사', 'The smoke causes breathing problems in the area']]), a = 100 + 20 * r(1, 4), b = 2, c = 20, e = r.p([10, 20, 30]), Qm = (a - c) / 4, Pm = a - 2 * Qm, Qs = (a - c - e) / 4, Ps = a - 2 * Qs; return H('econ', '이웃이 대신 치르는 비용', `${w} produces Q ${per} a day. Its marginal private cost is MPC = ${c} + 2Q, and demand is P = ${a} − 2Q, both in pounds. ${h}. This external cost is £${e} for each unit.`, `${ko}이 만드는 외부비용이에요.`, P('e4', 'Calculate the output and the price in a free market.', '자유 시장의 생산량과 값은?', ['식', `${c} + 2Q = ${a} − 2Q`], ['양', `Q = ${n(Qm)}`], ['값', `P = £${n(Pm)}`]), P('e4', 'Calculate the socially optimal output.', '사회적으로 가장 좋은 생산량은?', ['MSC', `MSC = ${c + e} + 2Q`], ['답', `Q = ${n(Qs)}`]), P('e4', 'Calculate the welfare loss in the free market.', '자유 시장의 후생 손실은?', ['식', `${F(1, 2)} × (${n(Qm)} − ${n(Qs)}) × ${e}`], ['답', `£${n((Qm - Qs) * e / 2)}`]), P('e5', 'State the tax per unit that gives the optimal output, and explain one problem with this policy.', '가장 좋은 생산량을 만드는 세금과 그 문제점 하나는?', ['세금', `£${e} per unit`], ['문제', 'The external cost is difficult to measure, so the government may choose the wrong tax.'])); },
he29: r => { const [w, y, ko] = r.k([['A government builds a new railway', 'railway workers', '새 철도'], ['A country receives more tourists', 'hotel workers', '늘어난 관광객'], ['A city hosts a large sports event', 'local shops', '큰 스포츠 대회']]), s = r.p([.1, .2]), t = .2, mm = r.p([.1, .2]), W = s + t + mm, K = 1 / W, J = r.p([200, 400, 600]), dy = J * K, sp = r.p([1000, 2000]); return H('econ', '한 번 쓴 돈이 퍼져 나가기', `${w}. This adds £${J} million of new spending. The marginal propensity to save is ${s}, the marginal rate of tax is ${t} and the marginal propensity to import is ${mm}.`, `${ko} 때문에 새 지출이 생겼어요. 저축, 세금, 수입으로 일부가 빠져나가요.`, P('e10', 'Calculate the multiplier.', '승수는?', ['식', `1 ÷ (${s} + ${t} + ${mm})`], ['답', n(K)]), P('e10', 'Calculate the final increase in national income.', '국민소득은 모두 얼마나 느나요?', ['답', `£${J}m × ${n(K)} = £${k3(dy)} million`]), P('e10', `Explain the multiplier process. Refer to ${y}.`, '승수 과정을 이 상황으로 설명하세요.', ['처음', `The first spending becomes income for ${y}.`], ['다시 씀', 'They spend part of this income on goods from other firms.'], ['작아짐', 'Each round is smaller because of saving, tax and imports.']), P('e13', 'Give two reasons why the real increase may be smaller than your answer.', '실제로는 덜 늘 수 있는 까닭 두 가지는?', ['하나', 'If the economy is close to full employment, prices rise instead of output.'], ['둘', 'The spending may replace other projects, so it is not all new.'])); },
he30: r => { const [w, ko] = r.k([['Jin saves money in a bank', '은행에 저축한 진'], ['A pensioner receives a fixed income from savings', '이자로 사는 은퇴자'], ['A firm has a loan with a fixed interest rate', '고정금리로 빌린 회사']]), loan = /loan/.test(w), i = r.p([2, 3, 4, 5]), f = i + r.p([-1, 2, 3]), A = r.p([5000, 20000, 40000]), re = i - f, c0 = r.p([110, 120, 125]), c1 = c0 * (1 + f / 100); return H('econ', '물가가 오르면 누가 웃을까', `${w}. The amount is £${k3(A)} and the interest rate is ${i}% a year. The consumer price index rises from ${c0} to ${n(c1)} during the year.`, `${ko}예요. 그해에 물가지수가 올랐어요.`, P('e11', 'Calculate the rate of inflation.', '물가상승률은?', ['식', `(${n(c1)} − ${c0}) ÷ ${c0} × 100`], ['답', `${f}%`]), P('e11', 'Calculate the real interest rate.', '실질이자율은?', ['답', `${i} − ${f} = ${n(re)}%`]), P('e11', `Explain whether ${loan ? 'the firm' : 'this person'} gains or loses because of inflation.`, '물가 상승으로 이득인가요, 손해인가요?', ['판단', loan ? (re < 0 ? 'The firm gains.' : 'The real cost of the loan is still positive, but it is lower than the interest rate.') : (re < 0 ? 'This person loses.' : 'The person still gains, but by less than the interest rate.')], ['까닭', loan ? 'The money that it pays back has less purchasing power.' : `The savings grow by ${i}%, but prices rise by ${f}%, so the change in purchasing power is about ${n(re)}%.`]), P('e13', 'The central bank raises its interest rate. Explain how this could reduce inflation.', '중앙은행이 이자율을 올리면 물가가 어떻게 잡히나요?', ['소비와 투자', 'Borrowing becomes more expensive and saving becomes more attractive, so consumption and investment fall.'], ['총수요', 'Aggregate demand falls or grows more slowly.'], ['물가', 'Demand-pull inflation therefore decreases.']), P('e13', 'Give one situation in which this policy would not work well.', '이 정책이 잘 안 듣는 상황은?', ['상황', 'It is less effective when inflation is caused by higher costs, such as the price of imported energy.'])); },
he31: r => { const [w, ko, item] = r.k([['A Korean student in London', '런던의 한국 유학생', 'rent'], ['A British shop that buys phones from Korea', '한국 휴대폰을 사는 영국 가게', 'phones'], ['A British family on holiday in Seoul', '서울을 여행하는 영국 가족', 'hotel']]), e1 = r.p([1700, 1800]), e2 = e1 + r.p([-100, 100, 200]), won = /family|shop/.test(w), A = r.p([900, 1200, 1500]), W = A * 1000, up = e2 > e1; return H('econ', '환율이 바꾸는 여행과 유학', `${w} pays for the ${item}. ${won ? `The price is ${k3(W * 2)} won.` : `The price is £${k3(A)} a month.`} The exchange rate changes from £1 = ${k3(e1)} won to £1 = ${k3(e2)} won.`, `${ko}이에요. 환율이 바뀌었어요.`, P('e14', `State whether the pound has appreciated or depreciated against the won. Give a reason.`, '파운드의 값은 올랐나요, 내렸나요?', ['답', `The pound has ${up ? 'appreciated' : 'depreciated'}.`], ['까닭', `£1 now buys ${up ? 'more' : 'fewer'} won.`]), P('e14', `Calculate the cost in ${won ? 'pounds' : 'won'} before and after the change.`, `${won ? '파운드' : '원'}로 앞뒤 비용은?`, ['전', won ? `${k3(W * 2)} ÷ ${k3(e1)} = £${n(W * 2 / e1)}` : `${k3(A)} × ${k3(e1)} = ${k3(A * e1)} won`], ['후', won ? `${k3(W * 2)} ÷ ${k3(e2)} = £${n(W * 2 / e2)}` : `${k3(A)} × ${k3(e2)} = ${k3(A * e2)} won`]), P('e14', 'Explain the effect of this change on British exporters.', '영국의 수출 회사에는 어떤 영향이 있나요?', ['값', `British goods become ${up ? 'more expensive' : 'cheaper'} for foreign buyers.`], ['양', `So the quantity of exports is likely to ${up ? 'fall' : 'rise'}.`]), P('e14', 'Explain why the effect on the trade balance depends on elasticity.', '무역수지에 주는 영향이 탄력성에 달린 까닭은?', ['양의 반응', 'The balance changes in the expected direction only if quantities respond enough to the change in price.'], ['조건', 'This happens when the elasticities of demand for exports and imports add up to more than 1.'])); }
});
for (const id in HV) if (!RLK.includes(id)) { HQ[id] = hqAt(id, 1); HQ[id].rl = 1; }
/* ---------- 자료 해석 ---------- */
Object.assign(DG, {
gd10: ['biz', ['b21', 'b5'], r => { const [w, it, ko, ot] = r.k([['a food truck', 'meals', '푸드 트럭', 'an office party'], ['a small brewery', 'bottles', '작은 양조장', 'a hotel'], ['a maker of phone cases', 'cases', '휴대폰 케이스 회사', 'a phone shop'], ['a card printer', 'boxes of cards', '카드 인쇄소', 'a charity']]), p = r.p([10, 12, 15]), v = p - r.p([5, 6]), c = p - v, FC = c * r.p([400, 500, 600]), be = FC / c, q = be + r.p([100, 150, 200]), o = r.p([100, 200]), sp = v + r.p([1, 2]), g = (q - be) * c, e = (sp - v) * o; return { q: `Monthly data for ${w}`, ko: `${ko}의 한 달 자료예요(연습용).`, tb: [['', 'Amount'], ['Price per unit', m$(p)], ['Variable cost per unit', m$(v)], ['Fixed costs', m$(FC)], [`Sales (${it})`, k3(q)]], qs: [
  ['Calculate the break-even output and the margin of safety. (4)', '손익분기점과 안전 한계는?', `Contribution per unit is ${m$(p)} − ${m$(v)} = ${m$(c)}. Break-even output is ${m$(FC)} ÷ ${m$(c)} = ${k3(be)} units. The margin of safety is ${k3(q)} − ${k3(be)} = ${k3(q - be)} units.`, '공헌이익부터 구해요.'],
  ['Calculate the monthly profit. (4)', '한 달 이익은?', `Total contribution is ${m$(c)} × ${k3(q)} = ${m$(c * q)}. Profit is ${m$(c * q)} − ${m$(FC)} = ${m$(g)}.`, '안전 한계 × 공헌이익으로 검산할 수 있어요.'],
  [`For one order, ${ot} offers ${m$(sp)} per unit for ${o} units. The business has spare capacity. Recommend whether it should accept this order. (8)`, '싼값에 한꺼번에 사겠다는 주문이 왔어요. 받아야 할지 추천하세요.', `The offer of ${m$(sp)} is below the normal price of ${m$(p)}, but it is above the variable cost of ${m$(v)}. Each unit gives a contribution of ${m$(sp - v)}, so the order adds ${m$(e)} to profit, because fixed costs do not change. If the work is good, this customer may also order again. However, regular customers may ask for the same low price, and this would reduce profit on all sales. The staff may also need overtime, which would raise the variable cost above ${m$(v)}. I recommend that the business accepts the order, provided that it is a single order, normal customers are still served and no extra costs appear.`, '변동비와 견주고 → 늘어나는 이익을 계산하고 → 위험 → 조건을 단 추천이에요.'],
  ['Explain two limitations of break-even analysis for this business. (4)', '이 회사에서 손익분기 분석의 한계 두 가지는?', 'First, it assumes that every unit is sold at the same price, but the special order already shows that this is not true. Second, it assumes that costs do not change, but the price of materials may rise or suppliers may give discounts for large orders.', '한계마다 이름 1점, 까닭 1점이에요.']] }; }],
gd11: ['biz', ['b6'], r => { const [w, a1, a2, ko] = r.k([['a garden centre', 'spring', 'plants', '정원 용품점'], ['a toy shop', 'December', 'toys', '장난감 가게'], ['a school uniform shop', 'August', 'uniforms', '교복 가게']]), op = r.p([2, 3]), i1 = r.p([10, 12]), o1 = i1 + r.p([4, 5]), i2 = i1 + 2, o2 = i2 + r.p([3, 4]), i3 = i2 + r.p([14, 16]), o3 = o2 - 2, c1 = op + i1 - o1, c2 = c1 + i2 - o2, c3 = c2 + i3 - o3, z = x => x < 0 ? `(${-x})` : String(x); return { q: `Cash flow forecast for ${w} for three months. The busiest time is ${a1}, which is month 3`, ko: `${ko}의 석 달 현금흐름 예측이에요. 괄호는 음수예요(연습용).`, tb: [['£000', 'Month 1', 'Month 2', 'Month 3'], ['Cash inflows', i1, i2, i3], ['Cash outflows', o1, o2, o3], ['Opening balance', op, '?', '?'], ['Closing balance', '?', '?', '?']], qs: [
  ['Calculate the closing balance for each month. (4)', '달마다 기말 잔액은?', `Month 1: ${op} + ${i1} − ${o1} = ${z(c1)}. Month 2: ${z(c1)} + ${i2} − ${o2} = ${z(c2)}. Month 3: ${z(c2)} + ${i3} − ${o3} = ${z(c3)}. All figures are in £000.`, '앞 달의 기말 잔액이 다음 달의 기초 잔액이에요.'],
  ['Explain two causes of the problem in months 1 and 2. (4)', '첫째, 둘째 달에 문제가 생긴 까닭 두 가지는?', `First, the shop must buy ${a2} before the busy time, so outflows are higher than inflows. Second, sales are seasonal, so few customers pay before ${a1}, although rent and wages must still be paid.`, '상황에 있는 말을 써야 해요.'],
  ['Analyse two ways to solve the cash flow problem. (8)', '현금흐름 문제를 풀 방법 두 가지를 분석하세요.', `The shop could arrange an overdraft of at least £${k3(-c2 * 1000)}, because this is the largest negative balance. It is flexible, and the shop can repay it in month 3, when the closing balance is £${k3(c3 * 1000)}. However, the interest rate is high, and the bank can ask for the money at any time. Another way is to ask suppliers for longer credit. If the ${a2} are paid for in month 3 instead of month 2, outflows match the time of high sales, and no interest is paid. Suppliers may refuse, though, or stop offering discounts. The overdraft solves the problem quickly, while better credit terms also help next year.`, '방법마다 숫자 → 좋은 점 → 문제점으로 써요.'],
  ['Explain why a profitable business can fail because of poor cash flow. (4)', '이익이 나는 회사도 현금 때문에 망할 수 있는 까닭은?', 'Profit is recorded when goods are sold, but the cash may arrive later. If the business cannot pay its workers, suppliers or bank on time, it becomes insolvent and may have to close, even if it is profitable over the whole year.', '이익과 현금의 시점이 달라요.']] }; }],
gd12: ['biz', ['b28'], r => { const [w, it, ko] = r.k([['a bicycle repair shop', 'tyres', '자전거 수리점의 타이어'], ['a hospital pharmacy', 'boxes of gloves', '병원 약국의 장갑'], ['a coffee shop', 'bags of beans', '커피숍의 원두']]), d = r.p([20, 30, 40]), L = r.p([4, 5]), b = r.p([40, 60, 80]), Q = d * 10, ro = d * L + b, mx = Q + b, av = Q / 2 + b, c = r.p([.5, 1, 2]), late = Math.ceil(b / d) + 1; return { q: `Stock data for ${w} (${it})`, ko: `${ko} 재고 자료예요(연습용).`, tb: [['', 'Value'], ['Daily use', d], ['Lead time (days)', L], ['Buffer stock', b], ['Order quantity', k3(Q)], ['Cost of holding one unit for a month', '£' + c.toFixed(2)]], qs: [
  ['Calculate the reorder level and the maximum stock level. (4)', '재주문 수준과 최대 재고는?', `Reorder level = ${d} × ${L} + ${b} = ${k3(ro)}. Maximum stock level = ${b} + ${k3(Q)} = ${k3(mx)}.`, '재주문 수준 = 하루 사용량 × 리드타임 + 버퍼'],
  ['Calculate the average stock level and the monthly holding cost. (4)', '평균 재고와 한 달 보관 비용은?', `Average stock = ${k3(Q)} ÷ 2 + ${b} = ${k3(av)}. Holding cost = ${k3(av)} × £${c.toFixed(2)} = £${k3(av * c)}.`, '주문량의 절반에 버퍼를 더해요.'],
  [`A delivery arrives ${late} days late. Analyse the effects on the business. (6)`, `배달이 ${late}일 늦었어요. 영향을 분석하세요.`, `During the delay the business uses ${late} × ${d} = ${late * d} units, but the buffer stock is only ${b}. It therefore runs out of ${it} before the delivery arrives. It cannot serve some customers, so it loses revenue and its reputation may suffer. It may buy from another supplier at a higher price, which reduces profit. The delay shows that the buffer stock, or the supplier, is not good enough.`, '먼저 버퍼로 버틸 수 있는지 계산해요.'],
  ['Recommend whether the business should change to just-in-time (JIT) deliveries. (6)', 'JIT로 바꿔야 할지 추천하세요.', `JIT would remove most of the stock and save almost all of the monthly holding cost of £${k3(av * c)}. Less cash would be tied up in ${it}. However, JIT needs a very reliable supplier, and the last delivery was ${late} days late. Without buffer stock, even a short delay would stop the work. I recommend that the business does not use JIT now. It could first order smaller quantities more often and choose a more reliable supplier.`, '아끼는 돈과 위험을 견주고 자료의 늦은 배달을 근거로 써요.']] }; }],
gd13: ['biz', ['b8'], r => { const [w, a, b, ko] = r.k([['A hotel group', 'build a swimming pool', 'renovate the restaurant', '호텔'], ['A clothing brand', 'open a shop in Paris', 'improve its website', '옷 브랜드'], ['A dairy farm', 'buy a milking robot', 'build a cheese factory', '목장']]), I = r.p([100, 120, 200]), A = [.2, .3, .4, .4].map(x => Math.round(x * I)), B = [.5, .5, .1, .1].map(x => Math.round(x * I)), pa = 3 + (I - A[0] - A[1] - A[2]) / A[3], ra = (A.reduce((x, y) => x + y) - I) / 4 / I * 100, rb = (B.reduce((x, y) => x + y) - I) / 4 / I * 100; return { q: `${w} can afford only one project. Project A: ${a}. Project B: ${b}`, ko: `${ko}이 두 투자 가운데 하나만 할 수 있어요(연습용).`, tb: [['£000', 'Project A', 'Project B'], ['Cost now', I, I], ['Net cash flow, year 1', A[0], B[0]], ['Year 2', A[1], B[1]], ['Year 3', A[2], B[2]], ['Year 4', A[3], B[3]]], qs: [
  ['Calculate the payback period of both projects. (4)', '두 투자의 회수 기간은?', `Project A returns £${A[0] + A[1] + A[2]},000 in three years, so £${I - A[0] - A[1] - A[2]},000 is left. ${I - A[0] - A[1] - A[2]} ÷ ${A[3]} = ${n((I - A[0] - A[1] - A[2]) / A[3])}, so payback is ${n(pa)} years. Project B returns £${B[0]},000 + £${B[1]},000 = £${I},000, so payback is 2 years.`, '남은 돈 ÷ 그해의 현금흐름이에요.'],
  ['Calculate the average rate of return (ARR) of both projects. (4)', '두 투자의 평균 수익률은?', `Project A: total profit is ${A.reduce((x, y) => x + y)} − ${I} = ${A.reduce((x, y) => x + y) - I}, which is ${n((A.reduce((x, y) => x + y) - I) / 4)} a year, so ARR is ${n(ra, 1)}%. Project B: total profit is ${B.reduce((x, y) => x + y) - I}, which is ${n((B.reduce((x, y) => x + y) - I) / 4)} a year, so ARR is ${n(rb, 1)}%.`, '총이익 ÷ 햇수 ÷ 투자액 × 100'],
  ['Recommend which project the business should choose. (8)', '어느 투자를 고를지 추천하세요.', `Project B pays back in 2 years, compared with ${n(pa)} years for Project A. This is important if the business has little cash or if its market changes quickly, because later cash flows are less certain. However, Project A has a higher ARR, ${n(ra, 1)}% against ${n(rb, 1)}%, so it creates more profit over four years. Its cash flows are also still high in year 4 and may continue, while those of Project B are already low. I recommend Project A if the business can wait for its money. If it needs a loan and must repay it quickly, Project B is safer.`, '숫자 두 가지를 모두 쓰고, 회사의 상황에 따라 판단해요.'],
  ['Explain two other factors that the business should consider. (4)', '더 생각할 요인 두 가지는?', 'First, it should consider its objectives and brand, because the project must fit the long-term strategy. Second, it should ask how reliable the forecasts are, because customers and costs may change, and small errors in year 3 or 4 would change the ARR.', '숫자가 아닌 요인을 하나는 넣으세요.']] }; }],
gd14: ['biz', ['b32', 'b8'], r => { const [w, c1, c2, ko] = r.k([['A British chocolate company', 'India', 'Canada', '초콜릿 회사'], ['A Korean cosmetics company', 'Brazil', 'France', '화장품 회사'], ['A Spanish furniture company', 'Vietnam', 'Australia', '가구 회사']]), M1 = r.p([600, 800]), M2 = r.p([400, 500]), g1 = r.p([8, 9]), g2 = r.p([1, 2]), s1 = r.p([2, 3]), s2 = r.p([5, 6]), t1 = r.p([20, 25]), t2 = r.p([0, 5]); return { q: `${w} wants to enter one new country`, ko: `${ko}가 새로 들어갈 나라를 골라요(연습용).`, tb: [['', c1, c2], ['Size of the market ($m)', M1, M2], ['Growth of the market each year', g1 + '%', g2 + '%'], ['Expected market share', s1 + '%', s2 + '%'], ['Tariff on imports', t1 + '%', t2 + '%'], ['Number of large competitors', r.p([2, 3]), r.p([6, 7])]], qs: [
  ['Calculate the expected sales in each country in the first year. (4)', '첫해의 예상 매출은?', `${c1}: $${M1}m × ${s1}% = $${n(M1 * s1 / 100)}m. ${c2}: $${M2}m × ${s2}% = $${n(M2 * s2 / 100)}m.`, '시장 크기 × 점유율'],
  ['Calculate the size of each market after two years. (4)', '두 해 뒤 시장의 크기는?', `${c1}: ${M1} × ${1 + g1 / 100}² = $${n(M1 * (1 + g1 / 100) ** 2, 1)}m. ${c2}: ${M2} × ${1 + g2 / 100}² = $${n(M2 * (1 + g2 / 100) ** 2, 1)}m.`, '해마다 곱해요.'],
  ['Recommend which country the company should enter. (8)', '어느 나라에 들어갈지 추천하세요.', `${c2} gives higher expected sales in the first year, $${n(M2 * s2 / 100)}m against $${n(M1 * s1 / 100)}m, and the tariff is only ${t2}%. However, the market grows by just ${g2}% a year and already has many large competitors, so a share of ${s2}% may be difficult to reach. ${c1} has a larger market that grows by ${g1}% a year and has fewer competitors. The tariff of ${t1}% is a serious problem, because it makes exports expensive. The company could avoid it by producing in ${c1} with a local partner. I recommend ${c1} if the company has enough capital for a long-term plan. If it needs quick sales at low risk, ${c2} is the better choice.`, '표의 줄마다 어느 쪽 근거인지 나눈 다음 판단해요.'],
  ['Explain two benefits of working with a local partner. (4)', '현지 회사와 함께할 때의 좋은 점 두 가지는?', 'First, the partner knows local tastes, laws and shops, so the company makes fewer mistakes. Second, the partner shares the cost of the investment, so the company risks less of its own money.', '좋은 점 → 왜 도움이 되는지']] }; }],
gd15: ['biz', ['b30', 'b25', 'b26'], r => { const [w, ko, ch] = r.k([['a chain of cafés', '카페 체인', 'a new ordering app'], ['a delivery company', '배달 회사', 'electric vans'], ['a hotel', '호텔', 'automatic check-in']]), a = r.p([72, 78]), b = r.p([41, 46]), s1 = r.p([4, 5]), s2 = s1 + r.p([4, 5]), t1 = r.p([12, 14]), t2 = t1 + r.p([10, 12]), N = r.p([200, 250, 400]), k = r.p([25, 30]), D = 220; return { q: `Staff survey and records of ${w} before and after it introduced ${ch}. The managers did not ask the staff before the change. The company has ${N} employees`, ko: `${ko}가 새것을 들여오기 앞뒤의 직원 자료예요. 직원에게 미리 묻지 않았어요(연습용).`, tb: [['', 'Before', 'After'], ['Staff who feel that managers listen', a + '%', b + '%'], ['Mean days absent per employee per year', s1, s2], ['Employees who left in the year', N * t1 / 100, N * t2 / 100], ['Orders per hour', 40, 40 + k / 5]], qs: [
  ['Calculate labour turnover before and after the change. (4)', '앞뒤의 이직률은?', `Before: ${n(N * t1 / 100)} ÷ ${N} × 100 = ${t1}%. After: ${n(N * t2 / 100)} ÷ ${N} × 100 = ${t2}%.`, '떠난 사람 ÷ 평균 직원 수 × 100'],
  [`An employee works ${D} days a year. Calculate the absence rate after the change and the total number of days lost. (4)`, '바뀐 뒤의 결근율과 모두 잃은 날은?', `The absence rate is ${s2} ÷ ${D} × 100 = ${n(s2 / D * 100, 1)}%. The total number of days lost is ${s2} × ${N} = ${k3(s2 * N)}.`, '한 사람의 날에 직원 수를 곱해요.'],
  ['Analyse how the way of managing this change affected the staff. (8)', '변화를 다룬 방식이 직원에게 준 영향을 분석하세요.', `The share of staff who feel that managers listen fell from ${a}% to ${b}%. The managers used an autocratic style, because they introduced ${ch} without asking anyone. Employees may fear that they will lose their jobs or that they cannot use the new system. Absence rose from ${s1} to ${s2} days and labour turnover from ${t1}% to ${t2}%, which suggests lower motivation. Recruiting and training new employees is expensive, so some of the benefit is lost. On the other hand, orders per hour rose from 40 to ${40 + k / 5}, so the change itself improved productivity. The problem is therefore the process and not the technology.`, '숫자 → 까닭(리더십) → 비용 → 좋은 점 → 판단'],
  ['Suggest two ways to reduce resistance to the next change. (4)', '다음 변화 때 반발을 줄일 방법 두 가지는?', 'First, managers could explain the reasons early and ask employees for ideas, so that they feel involved. Second, they could offer training during working hours, so that employees are less afraid of the new system.', '방법과 까닭을 짝지어 쓰세요.']] }; }],
gd16: ['econ', ['e3', 'e2'], r => { const [w, ko, y] = r.k([['Demand for three goods sold in one supermarket', '슈퍼에서 파는 세 상품', ['Bread', 'Restaurant meals', 'Instant noodles']], ['Demand for three ways to travel in a city', '도시의 세 가지 탈것', ['Water', 'Taxi rides', 'Night bus tickets']], ['Demand for three services in a town', '마을의 세 가지 서비스', ['Haircuts', 'Holidays abroad', 'Clothes repairs']]]), g = 10, a = r.p([1, 2]), b = r.p([18, 20, 25]), c = r.p([5, 6, 8]), y1 = r.p([20000, 30000]); y[0] = y[0] === 'Water' ? 'Train season tickets' : y[0]; return { q: `${w}. The mean income in the area rises from £${k3(y1)} to £${k3(y1 * 1.1)}, and prices do not change`, ko: `${ko}예요. 소득이 늘었고 값은 그대로예요(연습용).`, tb: [['Quantity per week', 'Before', 'After'], [y[0], '1,000', k3(1000 * (1 + a / 100))], [y[1], 200, 200 * (1 + b / 100)], [y[2], 500, 500 * (1 - c / 100)]], qs: [
  ['Calculate the income elasticity of demand for each good. (6)', '상품마다 소득탄력성은?', `Income rose by 10%. ${y[0]}: +${a}% ÷ 10% = +${n(a / 10)}. ${y[1]}: +${b}% ÷ 10% = +${n(b / 10)}. ${y[2]}: −${c}% ÷ 10% = −${n(c / 10)}.`, '하나에 2점이에요. 부호를 꼭 써요.'],
  ['Classify each good. (3)', '상품의 종류는?', `${y[0]}: a normal good and a necessity, because the YED is between 0 and 1. ${y[1]}: a luxury, because the YED is above 1. ${y[2]}: an inferior good, because the YED is negative.`, '하나에 1점이에요.'],
  ['Explain how a firm could use these figures if a recession is expected. (6)', '불황이 예상될 때 회사는 이 숫자를 어떻게 쓸 수 있나요?', `In a recession incomes fall. Demand for ${y[1].toLowerCase()} would fall by a large percentage, so the firm should reduce its stock and its staff for this good, or offer cheaper versions. Demand for ${y[2].toLowerCase()} would increase, so the firm could expand this service. Demand for ${y[0].toLowerCase()} would hardly change, which gives a stable income. A firm that sells all three spreads its risk.`, '종류마다 소득이 줄면 어떻게 되는지 → 회사의 행동'],
  ['Explain one limitation of these figures. (5)', '이 숫자의 한계 하나를 설명하세요.', 'Income elasticity is only an average for one area and one period. People with different incomes react differently, and a good can be a luxury for one family but a necessity for another. Tastes and prices may also change at the same time, so the change in quantity may not be caused by income alone. The firm should therefore collect new data regularly.', '한계 → 까닭 → 예 → 그래서']] }; }],
gd17: ['econ', ['e14', 'e16'], r => { const [A, B, x, y, ko] = r.k([['Marlow', 'Tenby', 'cars', 'rice', '자동차와 쌀'], ['Alta', 'Bero', 'ships', 'coffee', '배와 커피'], ['Norvik', 'Sudan Bay', 'machines', 'cotton', '기계와 면화']]), a1 = r.p([20, 30]), a2 = r.p([60, 90]), b1 = r.p([5, 10]), b2 = r.p([50, 40]), oa = a2 / a1, ob = b2 / b1, tt = (oa + ob) / 2; return { q: `Output per worker per year in two countries`, ko: `두 나라에서 노동자 한 사람이 일 년 동안 만드는 ${ko}예요(연습용).`, tb: [['Tonnes per worker', x[0].toUpperCase() + x.slice(1), y[0].toUpperCase() + y.slice(1)], [A, a1, a2], [B, b1, b2]], qs: [
  [`Calculate the opportunity cost of one tonne of ${x} in each country. (4)`, `${x} 1톤의 기회비용은?`, `${A}: ${a2} ÷ ${a1} = ${n(oa)} tonnes of ${y}. ${B}: ${b2} ÷ ${b1} = ${n(ob)} tonnes of ${y}.`, '포기한 것을 분자에 둬요.'],
  ['Explain which country should specialise in each good. (4)', '어느 나라가 무엇을 특화해야 하나요?', `${A} has a lower opportunity cost for ${x} (${n(oa)} against ${n(ob)}), so it has a comparative advantage in ${x}. ${B} has a comparative advantage in ${y}, because it gives up fewer ${x} for each tonne. This is true although ${A} has an absolute advantage in both goods.`, '절대우위가 아니라 기회비용으로 정해요.'],
  [`One tonne of ${x} is traded for ${n(tt)} tonnes of ${y}. Explain why both countries gain. (6)`, `1톤을 ${n(tt)}톤과 바꾸면 왜 둘 다 이득인가요?`, `Without trade, ${A} receives only ${n(oa)} tonnes of ${y} when it gives up one tonne of ${x}. With trade it receives ${n(tt)} tonnes, so it gains. ${B} would have to give up ${n(ob)} tonnes of ${y} to produce one tonne of ${x} itself, but it can now buy one for ${n(tt)} tonnes. The terms of trade are between the two opportunity costs, so both countries can consume more than they could alone.`, '두 나라를 따로 계산해 보여 주세요.'],
  [`Discuss whether ${B} should produce only ${y}. (6)`, `${B}는 ${y}만 만들어야 할까요?`, `Specialisation increases total output, and ${B} can use the income to import ${x}. However, the price of one crop or raw material can change a lot, so its income would be unstable. Workers would also not learn the skills that modern industries need. If ${B} produces only ${y}, a bad harvest could cause a crisis. ${B} should use its comparative advantage now, but invest part of the income in education and new industries.`, '이득 → 위험 → 조건을 단 판단']] }; }]
});
for (const [id, [s]] of Object.entries(DG)) if (/gd1[0-5]/.test(id)) { const q = DG[id][2](hvR(1)).qs.reduce((t, x) => t + +x[0].match(/\((\d+)\)/)[1], 0); if (q !== 20) console.error(id, q); }
/* ---------- 과학 쓰기 ---------- */
let e; const add = (kind, s, t) => { for (const l of t.trim().split('\n')) { const x = l.slice(2).trim();
  if (l[0] === '#') { const [id, u, ...q] = l.slice(1).trim().split(' '); e = { id, kind, s, u: u.split(','), t: q.join(' '), pt: [], C: [] }; ESSAYS.push(e); }
  else if (l[0] === 'Q') [e.q, e.ko] = x.split(' :: '); else if (l[0] === 'T') e.tb = x.split(' ; ').map(q => q.split(' | ')); else if (l[0] === 'k') e.k = x.split(', ');
  else if (l[0] === '*') e.pt.push(x.split(' :: ')); else if (l[0] === 'c') { const p = x.split(' ~ '); if (p.length !== 2) throw new Error('rl ' + l); e.C.push(p); } } };
add('x', 'chem', `
#sx19 c2 겨울 길에 뿌리는 소금
Q In winter, sodium chloride is spread on roads. Explain why solid sodium chloride has a high melting point and does not conduct electricity, but its solution conducts. (6) :: 겨울 길에 뿌리는 염화 나트륨은 녹는점이 높고 고체일 때 전기가 안 통하지만, 녹으면 통해요. 까닭을 설명하세요.
k giant ionic lattice, electrostatic attraction, mobile ions, aqueous, charge
* Solid sodium chloride is a giant ionic lattice of Na⁺ and Cl⁻ ions. :: Na⁺와 Cl⁻의 거대 이온 격자예요.
* There are strong electrostatic attractions between the oppositely charged ions. :: 반대 전하 사이의 인력이 세요.
* These attractions act in all directions, so a large amount of energy is needed to melt the solid. :: 모든 방향으로 끌어당겨 녹이는 데 에너지가 많이 들어요.
* In the solid, the ions are in fixed positions, so they cannot carry charge. :: 고체에서는 이온이 제자리에 묶여 있어요.
* When it dissolves, water molecules surround the ions and separate them from the lattice. :: 물 분자가 이온을 둘러싸 떼어 내요.
* The ions can then move through the solution, so it conducts electricity. :: 이온이 돌아다녀 전기가 통해요.
c Salt has free electrons in water. ~ 전자가 아니라 <b>이온</b>이 움직여요.
c The molecules are held strongly. ~ 염화 나트륨에는 분자가 없어요. 이온 격자라고 쓰세요.
c It needs a lot of heat to melt. ~ 무엇 사이의 어떤 힘을 이겨야 하는지 쓰세요.
#sx20 c4,c5 표백제와 화장실 세제를 섞으면
Q A label on household bleach says: do not mix with acidic cleaners. Bleach contains ClO⁻ and Cl⁻ ions. ClO⁻ + Cl⁻ + 2H⁺ → Cl₂ + H₂O. Explain the warning by using oxidation numbers. (6) :: 표백제를 산성 세제와 섞지 말라는 경고를 산화수로 설명하세요.
k oxidation number, reduced, oxidised, chlorine, toxic
* In ClO⁻ the oxidation number of chlorine is +1. :: ClO⁻에서 염소는 +1이에요.
* In Cl⁻ it is −1. :: Cl⁻에서는 −1이에요.
* In Cl₂ it is 0, so the chlorine in ClO⁻ is reduced from +1 to 0. :: Cl₂에서는 0이라 ClO⁻는 환원돼요.
* The chlorine in Cl⁻ is oxidised from −1 to 0, so this is a redox reaction. :: Cl⁻는 산화돼요. 산화·환원 반응이에요.
* The acid provides the H⁺ ions that the reaction needs. :: 산이 반응에 필요한 H⁺를 줘요.
* The product is chlorine, a toxic gas that damages the lungs, so the two cleaners must never be mixed. :: 생기는 염소는 폐를 해치는 독한 기체라 절대로 섞으면 안 돼요.
c The mixture explodes. ~ 폭발이 아니라 독한 <b>염소 기체</b>가 나오는 것이 위험이에요.
c Chlorine is oxidised. ~ 한쪽 염소는 산화되고 다른 쪽은 환원돼요. 숫자로 둘 다 보이세요.
c Acid is dangerous. ~ 산이 이 반응에서 하는 일(H⁺를 준다)을 쓰세요.
#sx21 c15 배 속을 비추는 바륨
Q Barium ions are toxic, but doctors give patients barium sulfate to drink before an X-ray. Explain why this is safe, and how solubility changes down Group 2 for sulfates and hydroxides. (6) :: 바륨 이온은 독한데도 X선을 찍기 전에 황산 바륨을 마시게 해요. 안전한 까닭과 2족의 용해도 변화를 설명하세요.
k insoluble, barium sulfate, Group 2, solubility, hydroxide
* Barium sulfate is insoluble in water. :: 황산 바륨은 물에 안 녹아요.
* So almost no Ba²⁺ ions are released into the blood. :: Ba²⁺가 거의 피로 들어가지 않아요.
* The solid passes through the body and leaves it unchanged. :: 그대로 몸 밖으로 나가요.
* A soluble compound such as barium chloride would release Ba²⁺ ions and would be dangerous. :: 염화 바륨처럼 녹는 것은 위험해요.
* The solubility of the sulfates decreases down Group 2. :: 황산염은 아래로 갈수록 덜 녹아요.
* The solubility of the hydroxides increases down the group. :: 수산화물은 아래로 갈수록 더 녹아요.
c Barium sulfate is not toxic because it has sulfate. ~ 황산이라서가 아니라 <b>안 녹아서</b>예요.
c All Group 2 compounds are insoluble. ~ 황산염과 수산화물의 흐름이 반대예요.
c The body does not absorb it. ~ 왜 흡수되지 않는지(이온이 나오지 않음)를 쓰세요.
#sx22 c14,c3 높은 산에 가져간 과자 봉지
Q A sealed bag of crisps becomes larger when it is carried up a high mountain. The temperature also falls. Explain these effects by using the behaviour of gas particles. (6) :: 밀봉한 과자 봉지를 높은 산에 가져가면 부풀어요. 온도는 내려가요. 기체 입자로 설명하세요.
k pressure, collisions, volume, temperature, kinetic energy
* The gas particles inside the bag move randomly and collide with its walls, which causes pressure. :: 입자가 벽에 부딪혀 압력이 생겨요.
* At a high altitude, the pressure of the air outside is lower. :: 높은 곳은 바깥 공기의 압력이 낮아요.
* The pressure inside is now greater than the pressure outside, so the bag expands. :: 안의 압력이 더 커서 부풀어요.
* As the volume increases, the particles hit the walls less often, until the pressures are almost equal. :: 부피가 늘면 덜 부딪혀 압력이 비슷해질 때까지 커져요.
* A lower temperature reduces the mean kinetic energy of the particles, so this effect alone would make the bag smaller. :: 온도만 보면 봉지가 작아져야 해요.
* The fall in pressure has a larger effect than the fall in kelvin temperature, so the volume increases overall. :: 압력이 준 비율이 절대온도가 준 비율보다 커서 결국 부풀어요.
c The particles get bigger. ~ 입자의 크기는 그대로예요. 입자 사이의 <b>거리</b>가 멀어져요.
c There is more gas inside. ~ 밀봉돼 있어 몰수는 같아요.
c The pressure outside is low. ~ 맞아요. 안쪽 압력과 견주어 힘의 차이로 이으세요.
`);
add('p', 'chem', `
#sp8 c4,c6 비타민 C 알약 시험하기
Q A student wants to find out whether vitamin C tablets contain the 500 mg given on the label. Vitamin C reacts with iodine in a 1:1 ratio. Describe a suitable titration. (6) :: 비타민 C 알약에 500 mg이 정말 들어 있는지 알아보려고 해요. 아이오딘과 1:1로 반응해요. 알맞은 적정을 설명하세요.
k volumetric flask, burette, starch indicator, concordant results, molar mass
* I will crush one tablet, dissolve it in distilled water and make the solution up to 250 cm³ in a volumetric flask. :: 알약을 부숴 녹이고 부피 플라스크로 250 cm³를 만들어요.
* I will pipette 25.0 cm³ of this solution into a conical flask and add starch indicator. :: 25.0 cm³를 피펫으로 옮기고 녹말을 넣어요.
* I will fill a burette with iodine solution of known concentration and add it while I swirl the flask. :: 농도를 아는 아이오딘을 뷰렛으로 넣으며 흔들어요.
* The end point is the first permanent blue-black colour. :: 처음으로 사라지지 않는 청람색이 끝점이에요.
* I will repeat the titration until two results are within 0.10 cm³ and calculate their mean. :: 0.10 cm³ 안에서 맞을 때까지 되풀이하고 평균을 내요.
* I will find the moles of iodine, multiply by 10 for the whole tablet, multiply by the molar mass (176 g mol⁻¹) and compare the mass with 500 mg. :: 몰수 → 열 배 → 몰질량 176을 곱해 500 mg과 견주어요.
c Add iodine until the colour changes. ~ 무슨 색에서 무슨 색으로인지, 지시약이 무엇인지 쓰세요.
c Do it three times. ~ 좋아요. 일치하는 값(0.10 cm³ 안)이라는 기준까지 쓰세요.
c Multiply the moles by 176. ~ 250 cm³ 가운데 25 cm³만 썼으니 <b>열 배</b>를 먼저 해야 해요.
#sp9 c15,c6 마시는 물 속의 이온 찾기
Q A company claims that its bottled water contains no chloride ions and no sulfate ions. Describe the tests that you would carry out, including the control. (6) :: 생수 회사가 염화 이온과 황산 이온이 없다고 해요. 대조군까지 넣어 시험을 설명하세요.
k silver nitrate, nitric acid, barium chloride, precipitate, control
* I will put two samples of the water into clean test tubes that I have rinsed with distilled water. :: 증류수로 헹군 시험관 두 개에 물을 나눠요.
* To the first, I will add dilute nitric acid and then silver nitrate solution. :: 하나에는 묽은 질산, 그다음 질산 은을 넣어요.
* A white precipitate that dissolves in dilute ammonia shows chloride ions. :: 흰 앙금이 생기고 묽은 암모니아에 녹으면 염화 이온이에요.
* To the second, I will add dilute hydrochloric acid and then barium chloride solution. :: 다른 하나에는 묽은 염산, 그다음 염화 바륨을 넣어요.
* A white precipitate shows sulfate ions. :: 흰 앙금은 황산 이온이에요.
* I will do both tests with distilled water as a control, so that I know the reagents themselves contain no such ions. :: 증류수로도 똑같이 해서 시약 탓이 아님을 확인해요.
c Add silver nitrate. White means chloride. ~ 탄산염을 없애는 <b>질산</b>을 먼저 넣어야 해요.
c Add hydrochloric acid before silver nitrate. ~ 염산의 염화 이온이 앙금을 만들어 결과를 망쳐요.
c No change means the water is safe. ~ 두 이온이 (거의) 없다는 것뿐이에요. 안전한지는 알 수 없어요.
`);
add('v', 'chem', `
#sv7 c4,c6 두 학생의 적정 견주기
Q Two students titrate the same sample of river water polluted by acid. Use the table to compare the quality of their results and suggest improvements. (6) :: 두 학생이 산으로 오염된 같은 강물을 적정했어요. 결과의 질을 견주고 고칠 점을 쓰세요.
T Student | Titres / cm³ | Mean used / cm³ ; Ana | 4.10, 4.15, 4.10 | 4.12 ; Ben | 24.60, 23.10, 24.50 | 24.07
k concordant, anomalous, percentage uncertainty, burette, mean
* Ana’s titres are concordant, because they are all within 0.10 cm³, so her results are repeatable. :: 아나의 값은 0.10 cm³ 안에 있어 반복성이 좋아요.
* Her titres are small, so the percentage uncertainty is large: 0.10 ÷ 4.10 × 100 = 2.4%. :: 하지만 값이 작아 불확도가 2.4%나 돼요.
* Ben’s titres are larger, so his percentage uncertainty is only about 0.4%. :: 벤은 값이 커서 0.4%쯤이에요.
* However, 23.10 is anomalous, and Ben should not include it in the mean. :: 하지만 23.10은 튀는 값이라 평균에 넣으면 안 돼요.
* Without this value his mean is 24.55 cm³. :: 빼면 평균은 24.55예요.
* Ana should use a more dilute alkali to obtain a larger titre, and Ben should repeat until he has concordant results. :: 아나는 더 묽은 염기를 쓰고, 벤은 일치할 때까지 되풀이해야 해요.
c Ana is better because her numbers are the same. ~ 반복성은 좋지만 불확도가 커요. 두 가지를 나눠 평가하세요.
c Ben made a mistake. ~ 어느 값이 왜 튀는지, 평균이 어떻게 바뀌는지 숫자로 쓰세요.
c They should be more careful. ~ 무엇을 바꿀지 쓰세요. 염기의 농도, 되풀이하는 횟수예요.
#sv8 c5,c1 이름표가 떨어진 병
Q The labels have fallen off four bottles in a store. Use the data to identify each as sodium chloride, silicon dioxide, magnesium or sulfur, and explain your choices. (6) :: 창고의 병 네 개에서 이름표가 떨어졌어요. 자료로 염화 나트륨, 이산화 규소, 마그네슘, 황을 찾고 까닭을 쓰세요.
T Bottle | Melting point / °C | Conducts as a solid | Conducts in water ; W | 801 | no | yes ; X | 650 | yes | does not dissolve ; Y | 115 | no | does not dissolve ; Z | 1,710 | no | does not dissolve
k giant ionic, metallic, simple molecular, giant covalent, delocalised electrons
* W is sodium chloride, because it conducts only when it is dissolved, so its ions become free to move. :: W는 녹았을 때만 통하니 염화 나트륨이에요.
* X is magnesium, because it conducts as a solid. :: X는 고체에서 통하니 마그네슘이에요.
* It has delocalised electrons that move through the metal. :: 돌아다니는 전자가 있어요.
* Y is sulfur, because its low melting point shows a simple molecular structure. :: Y는 녹는점이 낮아 분자로 된 황이에요.
* Only weak intermolecular forces must be overcome to melt it. :: 약한 분자 사이의 힘만 이기면 돼요.
* Z is silicon dioxide, because many strong covalent bonds must be broken in its giant structure, so its melting point is the highest. :: Z는 공유 결합을 끊어야 해서 녹는점이 가장 높아요.
c X is a metal because it is strong. ~ 표에는 세기가 없어요. 전기가 통한다는 <b>자료</b>를 근거로 쓰세요.
c Y has weak covalent bonds. ~ 공유 결합은 세요. 약한 것은 분자 <b>사이</b>의 힘이에요.
c Z is salt because it has a high melting point. ~ 물에 녹아 전기가 통하는지를 보면 W와 구별돼요.
`);
add('x', 'bio', `
#sy24 bi1,bi2 우유를 마시면 배가 아픈 사람
Q Some adults cannot digest lactose in milk. Explain how lactase works, and why undigested lactose in the intestine causes diarrhoea. (6) :: 우유의 유당을 소화하지 못하는 어른이 있어요. 락테이스가 하는 일과, 소화되지 않은 유당이 설사를 일으키는 까닭을 설명하세요.
k lactase, glycosidic bond, hydrolysis, water potential, osmosis
* Lactose is a disaccharide of glucose and galactose joined by a glycosidic bond. :: 유당은 포도당과 갈락토스가 글리코사이드 결합으로 이어진 이당류예요.
* It is too large to be absorbed through the epithelium of the intestine. :: 커서 흡수되지 못해요.
* Lactase has an active site that is complementary to lactose. :: 락테이스의 활성 부위가 유당과 맞아요.
* It breaks the bond by hydrolysis, and the monosaccharides are then absorbed. :: 가수분해로 끊어 단당류가 흡수돼요.
* Without lactase, lactose stays in the intestine and lowers the water potential there. :: 락테이스가 없으면 남은 유당이 장 속의 수분 퍼텐셜을 낮춰요.
* Water moves into the intestine by osmosis, which causes diarrhoea. :: 물이 삼투로 장 속에 들어와 설사가 나요.
c They are allergic to milk. ~ 알레르기는 면역 반응이라 달라요. 여기서는 <b>효소</b>가 모자라요.
c Lactase digests milk. ~ 우유가 아니라 유당의 글리코사이드 결합이에요.
c There is too much water in the milk. ~ 물이 장 밖에서 삼투로 들어온다고 쓰세요.
#sy25 bi6,bi5 낫 모양 적혈구
Q Sickle cell anaemia is caused by a change in one base of the gene for haemoglobin. Explain how this small change can affect the whole body. (6) :: 낫 모양 적혈구 빈혈은 헤모글로빈 유전자의 염기 하나가 바뀌어 생겨요. 작은 변화가 온몸에 영향을 주는 까닭을 설명하세요.
k substitution, codon, amino acid, tertiary structure, haemoglobin
* The mutation is a substitution, so one base in the DNA is replaced by another. :: 염기 하나가 다른 것으로 바뀌는 치환이에요.
* One codon in the mRNA changes, so a tRNA with a different amino acid binds. :: mRNA의 코돈 하나가 바뀌어 다른 아미노산이 와요.
* The primary structure of the protein therefore changes. :: 그래서 1차 구조가 달라져요.
* The new amino acid has a different R group, so different bonds form and the shape of haemoglobin changes. :: R기가 달라 결합과 모양이 바뀌어요.
* When there is little oxygen, the molecules stick together and make the red blood cells sickle-shaped. :: 산소가 적으면 서로 달라붙어 적혈구가 낫 모양이 돼요.
* These cells carry less oxygen and block capillaries, which causes tiredness and pain. :: 산소를 덜 나르고 모세혈관을 막아 피곤하고 아파요.
c The DNA is broken. ~ 끊어진 게 아니라 염기 <b>하나가 바뀐</b> 거예요.
c The amino acid changes, so the person is ill. ~ 아미노산 → 결합 → 모양 → 기능의 순서를 다 쓰세요.
c All mutations are harmful. ~ 같은 아미노산이 되는 치환은 영향이 없어요.
#sy26 bi8 달리기가 빨라지면 다리가 타는 까닭
Q During a fast sprint, muscle cells do not receive enough oxygen. Explain how they continue to make ATP, and why they cannot do this for long. (6) :: 빠르게 달릴 때 근육 세포에 산소가 모자라요. 어떻게 ATP를 계속 만드는지, 왜 오래 못 하는지 설명하세요.
k anaerobic respiration, NADH, pyruvate, lactate, glycolysis
* Oxygen is the final electron acceptor, so the electron transport chain stops without it. :: 산소가 마지막 전자 받개라 없으면 전자 전달계가 멈춰요.
* Glycolysis can continue and makes a net gain of 2 ATP from each glucose. :: 해당과정은 계속돼 포도당 하나에서 2 ATP가 남아요.
* It needs NAD⁺, which is changed to NADH. :: 그러려면 NAD⁺가 필요하고, 쓰이면 NADH가 돼요.
* Pyruvate accepts hydrogen from NADH and is reduced to lactate, so NAD⁺ is made again. :: 피루브산이 NADH의 수소를 받아 젖산이 되면서 NAD⁺가 다시 생겨요.
* This is much less efficient than aerobic respiration, so glucose and glycogen are used quickly. :: 유산소 호흡보다 훨씬 비효율적이라 포도당을 빨리 써 버려요.
* H⁺ ions also build up and lower the pH, which reduces the activity of enzymes in the muscle. :: H⁺가 쌓여 pH가 내려가고 효소가 덜 움직여요.
c The muscle breathes without oxygen. ~ 호흡(respiration)이에요. 숨쉬기(breathing)와 구별하세요.
c Lactate gives energy to the muscle. ~ 이 단계의 쓸모는 <b>NAD⁺를 되살리는</b> 거예요.
c There is no ATP. ~ 해당과정에서 2 ATP는 남아요.
#sy27 bi7 온실에 등을 켜는 농부
Q A farmer uses red and blue lamps and adds carbon dioxide in a greenhouse in winter. Explain how each of these increases the growth of the plants. (6) :: 농부가 겨울 온실에 빨간 등과 파란 등을 켜고 이산화 탄소를 넣어요. 각각 식물을 잘 자라게 하는 까닭을 설명하세요.
k chlorophyll, absorption spectrum, light-dependent reaction, Calvin cycle, limiting factor
* Chlorophyll absorbs mainly red and blue light and reflects green light. :: 엽록소는 빨강과 파랑을 주로 흡수하고 초록을 반사해요.
* So most of the energy from these lamps is used in the light-dependent reaction. :: 그래서 등의 에너지가 대부분 명반응에 쓰여요.
* More ATP and reduced NADP are produced per second. :: ATP와 환원된 NADP가 더 빨리 생겨요.
* Carbon dioxide combines with RuBP in the Calvin cycle, which is catalysed by rubisco. :: CO₂는 캘빈 회로에서 루비스코로 RuBP와 결합해요.
* If more light is available, carbon dioxide becomes the limiting factor, so adding it increases the rate further. :: 빛이 넉넉하면 CO₂가 제한 요인이라 더하면 더 빨라져요.
* More triose phosphate is made for glucose, cellulose and other molecules, so the plants grow faster. :: 삼탄당 인산이 늘어 포도당과 셀룰로스를 더 만들어요.
c Plants like red and blue light. ~ 엽록소의 <b>흡수</b>로 설명하세요.
c Carbon dioxide gives the plant energy. ~ 에너지는 빛에서 와요. CO₂는 탄소를 줘요.
c More light means more growth. ~ 다른 제한 요인이 있으면 더 늘지 않는다고 써야 완전해요.
`);
add('p', 'bio', `
#sq7 bi2 어느 세제가 얼룩을 잘 지울까
Q Two washing powders contain a protease. Design an experiment to find which one breaks down protein faster at 30 °C. Use milk powder, which becomes clear when its protein is digested. (6) :: 단백질 분해 효소가 든 세제 두 가지가 있어요. 우유 단백질이 분해되면 맑아지는 것을 이용해 30 °C에서 어느 쪽이 빠른지 알아보는 실험을 설계하세요.
k independent variable, control variables, water bath, colorimeter, control
* The independent variable is the type of washing powder, and I will use the same mass of each in the same volume of water. :: 독립 변인은 세제의 종류예요. 질량과 물의 부피는 같게 해요.
* I will keep the pH, the temperature and the concentration of milk constant, using a buffer and a water bath at 30 °C. :: pH, 온도, 우유의 농도는 완충 용액과 물중탕으로 같게 해요.
* I will leave the enzyme and the milk in the water bath for five minutes before I mix them. :: 섞기 전에 따로 5분 동안 30 °C로 맞춰요.
* I will measure the light that passes through the mixture with a colorimeter every 30 seconds. :: 30초마다 비색계로 통과하는 빛을 재요.
* The control is boiled washing powder solution, which shows that the change is caused by the enzyme. :: 끓인 세제로 대조군을 만들어 효소 때문임을 보여요.
* I will repeat each powder three times, plot graphs and compare the initial rates. :: 세 번씩 하고 그래프를 그려 처음 속도를 견주어요.
c Wash two shirts and look at them. ~ 눈으로 보면 정확하지 않아요. 비색계처럼 <b>숫자</b>가 나오는 방법을 쓰세요.
c Keep everything the same. ~ 무엇을 어떻게 같게 하는지 두 가지는 써야 해요.
c The control is water. ~ 끓인 세제가 더 좋아요. 다른 성분은 그대로이고 효소만 못 쓰게 돼요.
#sq8 bi7,bi16 시금치 잎의 색소 견주기
Q A restaurant thinks that a cheap green powder is not real spinach. Describe how you would use chromatography to compare the pigments of the powder with those of fresh spinach. (6) :: 값싼 초록 가루가 진짜 시금치인지 의심스러워요. 크로마토그래피로 색소를 견주는 방법을 설명하세요.
k chromatography, solvent front, Rf value, pigment, propanone
* I will grind a fresh spinach leaf with propanone to extract the pigments, and do the same with the powder. :: 시금치와 가루를 각각 프로판온과 갈아 색소를 뽑아요.
* I will draw a pencil line near the bottom of the paper and put a small concentrated spot of each extract on it. :: 연필로 줄을 긋고 작고 진한 점을 찍어요.
* I will place the paper in a solvent so that the line is above the liquid, and cover the container. :: 점이 용매에 잠기지 않게 세우고 덮어요.
* I will remove the paper before the solvent reaches the top, and mark the solvent front immediately. :: 용매가 끝에 닿기 전에 꺼내 앞선을 표시해요.
* I will calculate the Rf value of each pigment: the distance moved by the pigment divided by the distance moved by the solvent. :: Rf = 색소가 간 거리 ÷ 용매가 간 거리
* If the powder is real, it will have the same Rf values and colours, such as chlorophyll a, chlorophyll b and carotene. :: 진짜라면 Rf와 색이 같아요.
c Draw the line with a pen. ~ 잉크가 용매에 녹아 결과를 망쳐요. <b>연필</b>이에요.
c Compare how far they moved. ~ 용매가 간 거리에 따라 달라지니 Rf로 견주세요.
c If both are green, it is spinach. ~ 색 하나로는 몰라요. 색소마다 Rf를 보세요.
`);
add('v', 'bio', `
#sw7 bi4 이온 음료는 물보다 나을까
Q A company says that its sports drink is absorbed faster than water. Use the data from 10 athletes to evaluate this claim. Explain the role of glucose and sodium ions. (6) :: 회사는 이온 음료가 물보다 빨리 흡수된다고 해요. 선수 10명의 자료로 평가하고, 포도당과 나트륨 이온의 역할을 설명하세요.
T Drink | Mean water absorbed in 30 min / cm³ | Standard deviation / cm³ ; Water | 310 | 45 ; Sports drink | 380 | 50 ; Fruit juice (12% sugar) | 190 | 60
k co-transport, water potential, osmosis, standard deviation, control
* The mean for the sports drink is 70 cm³ higher than for water, an increase of about 23%, which supports the claim. :: 물보다 70 cm³, 23%쯤 많아 주장을 뒷받침해요.
* However, the standard deviations overlap, so the difference may be due to chance and needs a statistical test. :: 하지만 표준편차가 겹쳐 우연일 수 있어요. 통계 검정이 필요해요.
* Only 10 athletes were tested, so the results may not be true for other people. :: 10명뿐이라 다른 사람에게는 다를 수 있어요.
* Sodium ions and glucose enter the epithelial cells together by co-transport. :: 나트륨 이온과 포도당은 함께 세포로 들어가요.
* This lowers the water potential of the cells, so water follows by osmosis. :: 세포의 수분 퍼텐셜이 낮아져 물이 삼투로 따라가요.
* The juice has a high sugar concentration and a low water potential, so less water is absorbed. :: 주스는 당이 진해 수분 퍼텐셜이 낮아서 물이 덜 흡수돼요.
c Yes, 380 is bigger than 310. ~ 평균만 봤어요. 표준편차와 사람 수도 따지세요.
c Sugar gives the athletes energy. ~ 묻는 것은 물의 흡수예요. 공동 수송과 삼투로 쓰세요.
c Juice is unhealthy. ~ 자료에 없는 말이에요. 수분 퍼텐셜로 까닭을 쓰세요.
#sw8 bi3,bi5 상한 음식의 세균 자료
Q A sandwich contained 500 bacteria per gram when it was made. Use the table to compare storage at two temperatures and advise a shop. (6) :: 만들 때 1 g에 세균이 500마리 있던 샌드위치예요. 두 온도의 보관을 견주고 가게에 조언하세요.
T Time / hours | Bacteria per gram at 5 °C | Bacteria per gram at 25 °C ; 0 | 500 | 500 ; 2 | 510 | 8,000 ; 4 | 540 | 128,000 ; 6 | 560 | 2,000,000
k binary fission, exponential growth, enzymes, division time, limiting factor
* At 25 °C the number increases by 16 times every two hours, so the growth is exponential. :: 25 °C에서는 두 시간마다 16배라 지수적으로 늘어요.
* 16 is 2⁴, so there are four divisions in two hours, or one every 30 minutes. :: 16 = 2⁴이라 30분에 한 번 나뉘어요.
* Bacteria reproduce by binary fission, and one cell produces two each time. :: 이분법으로 하나가 둘이 돼요.
* At 5 °C the number increases by only 12% in six hours. :: 5 °C에서는 여섯 시간에 12%만 늘어요.
* The enzymes work slowly at a low temperature, so there is little respiration and growth, but the bacteria are not killed. :: 낮은 온도에서 효소가 느려 거의 안 자라지만 죽지는 않아요.
* The shop should keep the food in a fridge and throw it away after a short time at room temperature, because two hours already gives 8,000 bacteria per gram. :: 냉장고에 두고, 실온에 두 시간만 있어도 많아지니 버려야 해요.
c Bacteria grow more when it is warm. ~ 표의 숫자로 <b>몇 배</b>인지 계산하세요.
c The cold kills the bacteria. ~ 5 °C에서도 조금 늘었어요. 느려질 뿐이에요.
c The bacteria divide by mitosis. ~ 세균은 핵이 없어요. 이분법(binary fission)이에요.
`);
/* 새로 넣은 문제는 수학 1학기 시험지의 자리에도 넣는다. 앞에서 만든 비슷한 문제도 같은 자리에 모은다 */
[['hm13'], ['hm84'], ['hm80', 'hm87', 'hm14'], ['hm3', 'hm81'], ['hm93', 'hm17'], ['hm82', 'hm1'], ['hm89'], ['hm85', 'hm86', 'hm26'], ['hm97', 'hm2', 'hm16'], ['hm83', 'hm96', 'hm34', 'hm35'], ['hm90', 'hm33'], ['hm88', 'hm10'], ['hm4', 'hm18', 'hm94'], ['hm95', 'hm5'], ['hm91', 'hm92']].forEach((L, i) => NS1[i].push(...L));
}

;
/* NCUK 공식 안내(2025년 9월)의 시험 규격에 맞춘 것
   MXO[과목][범위] = [총점, 분, [객관식, 손 문제, 과학 쓰기, 자료, (a)(b), 에세이, (안 씀), 짧은 풀이], 안내]
   hm106~109: 1학기 확률과 자료, hm110~115: Paper 1의 (c) 고르기 문제. (c)는 EITHER (i) OR (ii)라서 채점 줄마다 두 답을 같이 적는다 */
{
const F = (a, b) => `<span class="fr"><i>${a}</i><i>${b}</i></span>`, n = (x, d = 2) => String(+(+x).toFixed(d)).replace('-', '−'), s3 = x => { const t = (+x).toPrecision(3); return (/e/.test(t) ? String(+t) : t).replace('-', '−'); }, k3 = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ','), g = (a, b) => b ? g(b, a % b) : a, fr = (a, b) => F(a / g(a, b), b / g(a, b));
const P = (u, q, ko, ...c) => ({ u, q, ko, c: c.map(([a, b]) => [1, a, b]) }), H = (t, q, ko, ...p) => ({ s: 'math', t, q, ko, p }), T = R => `<table class="tt dt"><thead><tr>${R[0].map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${R.slice(1).map(r => `<tr>${r.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table>`;
// 고르기: 두 물음과, 점수마다 [(i)의 한국어, 영어, (ii)의 한국어, 영어]
const EO = (u, a, ka, b, kb, ...c) => ({ u, q: `Answer <b>EITHER</b> (i) <b>OR</b> (ii).<br>(i) ${a}<br>(ii) ${b}`, ko: `둘 중 하나만 고르세요. (i) ${ka} (ii) ${kb}`, c: c.map(([p, q, r, s]) => [1, `(i) ${p} · (ii) ${r}`, `(i) ${q}<br>(ii) ${s}`]) }), N0 = ['hm106', 'hm107', 'hm108', 'hm109', 'hm110', 'hm111', 'hm112', 'hm113', 'hm114', 'hm115'];
Object.assign(HV, {
hm106: r => { const [w, ev, ko, why] = r.k([['A coffee machine in an office', 'breaks down', '고장 나는 커피 기계', 'If the machine breaks down one day, the same fault may return the next day.'], ['The first train of the morning', 'is late', '늦는 첫 기차', 'Bad weather or repairs can last for several days.'], ['A website for concert tickets', 'crashes', '멈추는 예매 사이트', 'Crashes are more likely on days when popular concerts go on sale.'], ['A school bus', 'is full before it reaches Leo’s stop', '꽉 차서 오는 버스', 'The same students take the bus every day, so the days are connected.']]), p = r.p([.05, .1, .15, .2]), q = +(1 - p).toFixed(2), d = r.p([5, 7, 10]), m = Math.ceil(Math.log(.05) / Math.log(q)); return H('날마다 일어날 수 있는 일', `${w} ${ev} on any day with probability ${p}. The days are independent.`, `${ko}: 하루에 그 일이 생길 확률이 정해져 있어요.`, P('m7', `Find the probability that it ${ev} on the first day but not on the next two days. Give your answer to 2 significant figures.`, '첫날만 생기고 다음 이틀은 안 생길 확률은? 유효숫자 2자리로 쓰세요.', ['식', `${p} × ${q} × ${q}`], ['유효숫자 2자리', String(+(p * q * q).toPrecision(2))]), P('m7', `Find the probability that this happens at least once in ${d} days.`, `${d}일 동안 적어도 한 번 생길 확률은?`, ['여사건', `1 − ${q}<sup>${d}</sup>`], ['답', s3(1 - q ** d)]), P('m3', 'Find the smallest number of days for which the probability of at least one such event is more than 0.95.', '적어도 한 번 생길 확률이 0.95를 넘는 가장 적은 날수는?', ['부등식', `${q}<sup>n</sup> < 0.05`], ['로그', `n > ${F('ln 0.05', 'ln ' + q)} = ${n(Math.log(.05) / Math.log(q))}`], ['답', `${m} days`]), P('m8', 'Comment on the assumption that the days are independent.', '날마다 독립이라는 가정을 평가하세요.', ['평가', `It may not be realistic. ${why}`])); },
hm107: r => { const [w, A, B, X, Y, ko, cl] = r.k([['Students were asked how they travel to college', 'Lives in the city', 'Lives outside', 'Bus', 'Other', '학교에 오는 방법', 'Students who live outside the city use the bus more.'], ['Visitors to a museum were asked about their visit', 'Under 25', '25 or over', 'Bought an audio guide', 'Did not buy one', '박물관 손님', 'Older visitors are more likely to buy an audio guide.'], ['Customers of a restaurant were asked about their meal', 'Lunch', 'Dinner', 'Ordered a dessert', 'No dessert', '식당 손님', 'Customers at dinner order a dessert more often.']]), a = r(12, 20), b = r(25, 40), c = r(18, 30), d = r(10, 20), S = a + b + c + d, pa = a / (a + b), pb = c / (c + d); return H('표에서 확률 구하기', `${w}. The results are in the table.${T([['', X, Y], [A, a, b], [B, c, d]])}`, `${ko} 조사예요.`, P('m7', `One person is chosen at random. Find the probability that this person is in the group “${B}” and in the group “${X}”.`, '두 가지에 모두 드는 사람일 확률은?', ['전체', `${a} + ${b} + ${c} + ${d} = ${S}`], ['답', fr(c, S)]), P('m7', `Find the probability that the person is in at least one of these two groups.`, '둘 가운데 적어도 하나에 들 확률은?', ['겹친 것을 한 번만', `${a} + ${c} + ${d} = ${a + c + d}`], ['답', fr(a + c + d, S)]), P('m7', 'Two different people are chosen at random. Find the probability that both are in the group “' + X + '”. Give your answer to 3 significant figures.', `두 사람을 고를 때 둘 다 “${X}”일 확률은?`, ['둘째 분모가 줄어듦', `${F(a + c, S)} × ${F(a + c - 1, S - 1)}`], ['답', s3((a + c) * (a + c - 1) / S / (S - 1))]), P('m8', `A report says: “${cl}” Use the data to comment on this statement, and give one limitation of the survey.`, '보고서의 말을 자료로 평가하고, 조사의 한계 하나를 쓰세요.', ['비율을 견줌', `${n(pa * 100, 1)}% for “${A}” and ${n(pb * 100, 1)}% for “${B}”.`], ['판단', `The data ${pb > pa ? 'support' : 'do not support'} the statement for this sample.`], ['한계', 'The sample is small and may not represent everyone, because only people at one place were asked.'])); },
hm108: r => { const [w, A, B, un, low, ko, q] = r.k([['Two bus companies recorded the delay of their buses', 'RedLine', 'BlueLine', 'minutes', 1, '두 버스 회사의 지연', 'A traveller must arrive on time for an exam. Recommend one company.'], ['Two machines fill bags with 500 g of rice', 'Machine A', 'Machine B', 'g', 0, '쌀을 담는 두 기계', 'The factory must sell bags that are all close to 500 g. Recommend one machine.'], ['Two brands of battery were tested', 'Brand X', 'Brand Y', 'hours', 0, '두 배터리의 수명', 'A doctor needs batteries that never stop earlier than expected. Recommend one brand.']]), N = r.p([20, 25]), M = r.p([30, 40]), base = un === 'g' ? 500 : un === 'hours' ? 30 : 6, m1 = base + r.p([0, 1]), m2 = m1 + r.p([.5, 1]), s1 = r.p([1.2, 1.5]), s2 = s1 + r.p([2, 2.5]), cm = (N * m1 + M * m2) / (N + M), S2 = N * (s1 * s1 + m1 * m1); return H('평균과 흩어진 정도로 고르기', `${w}.${T([['', 'Number', 'Mean', 'Standard deviation'], [A, N, n(m1), n(s1)], [B, M, n(m2), n(s2)]])}The mean and the standard deviation are in ${un}.`, `${ko}: 두 쪽의 평균과 표준편차가 나와 있어요. 단위는 ${un === 'g' ? '그램' : un === 'hours' ? '시간' : '분'}이에요.`, P('m6', 'Find the mean of all the values together.', '모두 합친 평균은?', ['두 합', `${N} × ${n(m1)} + ${M} × ${n(m2)} = ${n(N * m1 + M * m2)}`], ['답', `÷ ${N + M} = ${n(cm)} ${un}`]), P('m6', `For ${A}, find Σx².`, `${A}의 Σx²는?`, ['분산의 식', `${n(s1)}² = ${F('Σx²', N)} − ${n(m1)}²`], ['답', `Σx² = ${s3(S2) && (S2 % 1 ? n(S2) : k3(S2))}`]), P('m6', 'Compare the two sets of data. Use both the mean and the standard deviation.', '평균과 표준편차로 두 자료를 견주세요.', ['평균', `The mean of ${B} is higher by ${n(m2 - m1)} ${un}.`], ['흩어진 정도', `${A} has a smaller standard deviation, so its values are more consistent.`]), P('m8', q, '하나를 추천하세요.', ['추천과 까닭', `${A}, because its values vary less${low ? ' and its mean delay is lower' : ''}.`], ['한계', 'However, the samples are small, so more data are needed.'])); },
hm109: r => { const [w, un, ko, od] = r.k([['The number of steps, in thousands, that Ben walked each day', 'thousand steps', '날마다 걸은 걸음 수(천 걸음)', 'He may have gone hiking that day.'], ['The time, in minutes, that nine patients spent with a doctor', 'minutes', '환자 아홉 명의 진료 시간', 'One patient may have had a serious problem.'], ['The price, in pounds, of nine concert tickets on a website', 'pounds', '공연표 아홉 장의 값', 'One seat may be in a special area.'], ['The daily rainfall, in mm, in a town for nine days', 'mm', '아홉 날의 강수량', 'There may have been a storm.']]), b = r(3, 6), v = [b, b + 1, b + 2, b + 2, b + 4, b + 5, b + 6, b + 7, b + 7 + r.p([12, 14, 16])], q1 = (v[1] + v[2]) / 2, q3 = (v[6] + v[7]) / 2, iq = q3 - q1, S = v.reduce((x, y) => x + y), up = q3 + 1.5 * iq; return H('혼자 멀리 떨어진 값', `${w}, in order: ${v.join(', ')}.`, `${ko}를 크기순으로 적었어요.`, P('m6', 'Find the mean and the median.', '평균과 중앙값은?', ['평균', `${S} ÷ 9 = ${n(S / 9)}`], ['중앙값', `The 5th value is ${v[4]}.`]), P('m6', 'Find the interquartile range.', '사분위범위는?', ['두 사분위수', `Q₁ = ${n(q1)}, Q₃ = ${n(q3)}`], ['답', n(iq)]), P('m6', 'A value is an outlier if it is more than 1.5 × IQR above the upper quartile. Determine whether the largest value is an outlier.', '가장 큰 값이 이상값인지 판단하세요.', ['경계', `${n(q3)} + 1.5 × ${n(iq)} = ${n(up)}`], ['결론', `${v[8]} ${v[8] > up ? '>' : '≤'} ${n(up)}, so it is ${v[8] > up ? '' : 'not '}an outlier.`]), P('m8', 'State whether the mean or the median represents these data better. Explain your answer, and suggest one reason for the largest value.', '평균과 중앙값 가운데 무엇이 나은지와, 가장 큰 값이 나온 까닭을 쓰세요.', ['중앙값', 'The median, because one very large value increases the mean but not the median.'], ['그럴듯한 까닭', od])); },
hm110: r => { const [w, tu, ko, crit] = r.k([['The number of students who have heard a rumour', 'hours', '소문을 들은 학생 수', 'Students meet their friends more often than others, so the contact is not random.'], ['The number of homes in a town with solar panels', 'years', '태양광판을 단 집의 수', 'A new law or a change in price could change the pattern suddenly.'], ['The number of fish in a new lake', 'months', '새 호수의 물고기 수', 'Disease, fishing or bad weather can reduce the number.']]), L = r.p([600, 800, 1200]), a = r.p([5, 7, 9, 11]), k = r.p([.2, .4, .5]), th = Math.log(a) / k; return H('빨라졌다가 느려지는 증가', `${w}, N, after t ${tu} is modelled by N = ${F(k3(L), `1 + ${a}e<sup>−${k}t</sup>`)}.`, `${ko}가 처음에는 빠르게, 나중에는 느리게 늘어요.`, P('m3', 'Find N at the start, and the number that N approaches in the long run.', '처음의 N과, 오래 지나 가까워지는 수는?', ['처음', `${k3(L)} ÷ ${1 + a} = ${n(L / (1 + a), 0)}`], ['한계', `e<sup>−${k}t</sup> → 0, so N approaches ${k3(L)}.`]), P('n1', `Show that ${F('dN', 'dt')} = ${F(`${k3(L * a * k)}e<sup>−${k}t</sup>`, `(1 + ${a}e<sup>−${k}t</sup>)²`)}.`, '도함수를 보이세요.', ['거듭제곱으로 씀', `N = ${k3(L)}(1 + ${a}e<sup>−${k}t</sup>)<sup>−1</sup>`], ['연쇄법칙', `−${k3(L)}(1 + ${a}e<sup>−${k}t</sup>)<sup>−2</sup> × (−${n(a * k)}e<sup>−${k}t</sup>)`], ['정리', `${k3(L)} × ${n(a * k)} = ${k3(L * a * k)}`]), EO('n2', `Find the time when N = ${k3(L / 2)}, and the rate of change of N at this time.`, `N = ${k3(L / 2)}인 때와 그때의 변화율을 구하세요.`, 'Discuss whether this model is suitable. Refer to its shape, one assumption and one way to improve it.', '이 모델이 알맞은지 모양, 가정, 고칠 점을 들어 논하세요.', ['식', `${a}e<sup>−${k}t</sup> = 1`, '모양의 좋은 점', 'N grows slowly, then quickly, then approaches a limit, which is realistic.'], ['때', `t = ${F('ln ' + a, k)} = ${s3(th)} ${tu}`, '가정', 'It assumes that the limit and the rate k never change.'], ['넣음', `${F(`${k3(L)} × ${k}`, 4)}, because ${a}e<sup>−${k}t</sup> = 1`, '왜 문제인지', crit], ['변화율', `${n(L * k / 4)} per ${tu.slice(0, -1)}`, '고칠 점', 'Collect real data and use them to find new values of the constants.'])); },
hm111: r => { const [w, y, un, tu, ko, crit] = r.k([['The depth of water at a beach', 'h', 'm', 'hours', '바닷가의 물 깊이', 'The time between two high tides is a little more than 12 hours, and strong wind changes the depth.'], ['The height of a passenger on a slow observation wheel', 'h', 'm', 'minutes', '관람차에 탄 사람의 높이', 'The wheel stops when passengers get on and off, so its speed is not constant.'], ['The volume of water in a reservoir during a year', 'h', 'million m³', 'months', '저수지의 물', 'Rainfall is different every year, so the pattern does not repeat exactly.']]), A = r(8, 14), B = r(3, 6), mr = B * Math.PI / 6; return H('물결 모양의 값이 바뀌는 속도', `${w}, ${y} ${un}, after t ${tu} is modelled by ${y} = ${A} + ${B} sin(${F('πt', 6)}), 0 ≤ t ≤ 12.`, `${ko}를 사인 함수로 나타냈어요.`, P('m14', `State the greatest and the least values of ${y}.`, '가장 큰 값과 가장 작은 값은?', ['큰 값', `${A + B} ${un}`], ['작은 값', `${A - B} ${un}`]), P('n2', `Find ${F('d' + y, 'dt')}, and find the rate of change when t = 2. Give your answer to 3 significant figures.`, 't = 2일 때의 변화율을 유효숫자 3자리로 구하세요.', ['미분', `${F(B + 'π', 6)} cos(${F('πt', 6)})`], ['넣음', `${F(B + 'π', 6)} cos ${F('π', 3)}`], ['답', `${s3(mr / 2)} ${un} per ${tu.slice(0, -1)}`]), EO('m9', `Find the two values of t for which ${y} is decreasing at half of its maximum rate.`, '가장 빠른 속도의 절반으로 줄고 있는 두 때를 구하세요.', 'Discuss whether this model is suitable. Refer to its shape, one assumption and one way to improve it.', '이 모델이 알맞은지 모양, 가정, 고칠 점을 들어 논하세요.', ['식', `cos(${F('πt', 6)}) = −${F(1, 2)}`, '모양의 좋은 점', 'The value goes up and down regularly between two limits.'], ['기본각', `${F('πt', 6)} = ${F('2π', 3)} or ${F('4π', 3)}`, '가정', 'It assumes that every cycle has the same length and the same height.'], ['첫째', 't = 4', '왜 문제인지', crit], ['둘째', 't = 8', '고칠 점', 'Measure real values for several cycles and change the constants.'])); },
hm112: r => { const [w, rm, st, safe, ko, crit] = r.k([['A cup of tea', 20, 90, 60, '식어 가는 차', 'The model ignores the cup and any milk that is added.'], ['A cake that has been taken out of an oven', 20, 180, 40, '오븐에서 꺼낸 케이크', 'The outside of the cake cools faster than the inside.'], ['A piece of steel in a factory', 30, 830, 130, '공장의 강철', 'Very hot steel also loses heat by radiation, so k is not constant.']]), k = r.p([.04, .05, .08]), t1 = r.p([5, 10]), T1 = Math.round((rm + (st - rm) * Math.exp(-k * t1)) * 10) / 10, kk = -Math.log((T1 - rm) / (st - rm)) / t1, ts = Math.log((st - rm) / (safe - rm)) / k, D = -(st - rm) * k * Math.exp(-k * 20); return H('식는 속도와 기다리는 시간', `${w} has a temperature of ${st} °C. After t minutes its temperature is θ = ${rm} + ${st - rm}e<sup>−kt</sup>. After ${t1} minutes it is ${T1} °C.`, `${ko}의 온도예요. 방의 온도에 가까워져요.`, P('m3', `Show that k ≈ ${k}. You must show each stage of your working.`, 'k를 단계마다 보이세요.', ['자료를 넣음', `${n(T1 - rm)} = ${st - rm}e<sup>−${t1}k</sup>`], ['ln', `−${t1}k = ln ${F(n(T1 - rm), st - rm)}`], ['k', `k = ${n(kk, 4)} ≈ ${k}`]), P('n2', 'Find the rate at which the temperature is changing after 20 minutes, to 3 significant figures.', '20분 뒤 온도가 바뀌는 속도는?', ['미분', `${F('dθ', 'dt')} = −${n((st - rm) * k)}e<sup>−${k}t</sup>`], ['답', `${s3(D)} °C per minute`]), EO('m3', `Find how long it takes until the temperature is ${safe} °C, to 3 significant figures.`, `${safe} °C가 될 때까지 걸리는 시간을 구하세요.`, 'Discuss the strengths and weaknesses of this model. Refer to the temperature in the long run, one assumption and one improvement.', '오래 지난 뒤의 온도, 가정, 고칠 점을 들어 이 모델을 평가하세요.', ['식', `${safe - rm} = ${st - rm}e<sup>−${k}t</sup>`, '좋은 점', `θ approaches ${rm} °C, the temperature of the room, which is realistic.`], ['ln', `t = −${F(1, k)} ln ${F(safe - rm, st - rm)}`, '가정', 'It assumes that the temperature of the room does not change.'], ['답', `${s3(ts)} minutes`, '약점과 고칠 점', `${crit} Measurements at more times would show how accurate it is.`])); },
hm113: r => { const [w, un, tu, tot, ko, crit] = r.k([['Oil leaks from a damaged pipe', 'litres', 'hours', 'volume of oil lost', '새는 기름', 'Workers may repair the pipe, so the leak could stop suddenly.'], ['A battery releases energy', 'kJ', 'minutes', 'energy released', '전지가 내놓는 에너지', 'The rate also depends on the device that uses the battery.'], ['People download a new game', 'thousand downloads', 'days', 'number of downloads', '새 게임을 내려받는 사람', 'An advertisement or a review could create a second peak.']]), a = r.p([4, 6, 10]), b = r.p([8, 18, 32]), tm = Math.sqrt(b / 2), Tt = tm * 2, I = a * b / 2 * (1 - Math.exp(-Tt * Tt / b)), e = `e<sup>−t²/${b}</sup>`; return H('새는 속도에서 전체 양까지', `${w} at a rate of R ${un} per ${tu.slice(0, -1)}, where R = ${a}t${e} and t is the time in ${tu}, t ≥ 0.`, `${ko}의 빠르기 R이 올랐다가 내려가요.`, P('n1', 'Find the time when the rate is greatest. You must show your working.', '빠르기가 가장 큰 때는?', ['곱의 미분', `${a}${e} − ${F(2 * a + 't²', b)}${e}`], ['0으로 놓음', `1 − ${F('2t²', b)} = 0`], ['답', `t = ${tm} ${tu}`]), P('n3', `Use the substitution u = ${F('t²', b)} to find the total ${tot} in the first ${Tt} ${tu}, to 3 significant figures.`, `치환해서 처음 ${Tt}의 전체 양을 구하세요.`, ['du', `du = ${F('2t', b)} dt, so ${a}t dt = ${a * b / 2} du`], ['끝값', `u = 0 to u = ${n(Tt * Tt / b)}`], ['적분', `${a * b / 2}[−e<sup>−u</sup>]`], ['답', `${s3(I)} ${un}`]), EO('n3', `Find the total ${tot} in the long run, and the percentage of it that is included in your last answer.`, '오래 지났을 때의 전체 양과, 앞의 답이 그 몇 %인지 구하세요.', 'Discuss whether the model is suitable for making a decision. Refer to its shape, one limitation and one improvement.', '결정할 때 쓸 만한 모델인지 모양, 한계, 고칠 점을 들어 논하세요.', ['극한', `As t → ∞, e<sup>−u</sup> → 0`, '모양', 'The rate rises to a maximum and then falls towards 0, which is realistic.'], ['전체', `${a * b / 2} ${un}`, '한계', crit], ['비율', `${n(I / (a * b / 2) * 100, 1)}%`, '고칠 점', 'Record the real rate at several times and compare it with the values from the model.'])); },
hm114: r => { const [w, ko] = r.k([['An oil company stores oil in a spherical tank', '둥근 기름 탱크'], ['A town keeps its water in a spherical water tower', '둥근 급수탑'], ['A designer makes a spherical glass vase with a small opening', '둥근 유리 꽃병']]), u = /vase/.test(w) ? 'dm' : 'm', R = r.p([2, 3, 4]), x0 = r.p([1, 2].filter(x => x < R)), c = r.p([1, 2]), K = 3 * R * x0 * x0 - x0 ** 3 + c, f = x => x ** 3 - 3 * R * x * x + K, df = x => 3 * x * x - 6 * R * x, x1 = x0 - f(x0) / df(x0), x2 = x1 - f(x1) / df(x1), x3 = x2 - f(x2) / df(x2); return H('둥근 탱크의 높이 어림하기', `${w} of radius ${R} ${u}. When the depth of the liquid is x ${u}, the volume is V = ${F(1, 3)}πx²(${3 * R} − x) ${u}³.`, `${ko}예요. 깊이가 x일 때의 부피가 식으로 나와 있어요.`, P('m4', `The volume is ${F(K + 'π', 3)} ${u}³. Show that x³ − ${3 * R}x² + ${K} = 0.`, '식을 보이세요.', ['같게 놓음', `x²(${3 * R} − x) = ${K}`], ['정리', `${3 * R}x² − x³ = ${K}`]), P('n5', `Show that this equation has a root between ${x0} and ${x0 + 1}.`, `${x0}과 ${x0 + 1} 사이에 근이 있음을 보이세요.`, ['두 값', `f(${x0}) = ${n(f(x0))} and f(${x0 + 1}) = ${n(f(x0 + 1))}`], ['부호와 연속', 'The sign changes and f is continuous, so there is a root between them.']), P('n5', `Use the Newton–Raphson method once with x₀ = ${x0} to find a better value, to 4 decimal places.`, '뉴턴-랩슨 방법을 한 번 쓰세요.', ['미분', `f′(x) = 3x² − ${6 * R}x`], ['식', `${x0} − ${F(n(f(x0)), n(df(x0)))}`], ['답', x1.toFixed(4)]), EO('n5', 'Use the method again until you can give the depth correct to 3 decimal places. Show each value.', '소수 셋째 자리까지 정확한 깊이를 구하세요.', 'Discuss the use of the Newton–Raphson method here. Explain what happens if x₀ = 0, why there can be other roots, and one limitation of the model.', 'x₀ = 0이면 어떻게 되는지, 다른 근은 왜 생기는지, 모델의 한계는 무엇인지 쓰세요.', ['둘째 값', `x₂ = ${x2.toFixed(5)}`, 'x₀ = 0', 'f′(0) = 0, so the formula divides by zero and the method fails.'], ['셋째 값', `x₃ = ${x3.toFixed(5)}`, '다른 근', `A cubic can have three roots, but only a depth between 0 and ${2 * R} ${u} is possible.`], ['답', `${x3.toFixed(3)} ${u}`, '한계', 'A real tank is not a perfect sphere, and the thickness of its wall is ignored.'])); },
hm115: r => { const [w, un, tu, ko, crit] = r.k([['A factory releases smoke', 'kg', 'hours', '공장이 내보내는 연기', 'The factory may stop work at night, but the model never reaches zero.'], ['Rain water flows into a drain after a storm', 'm³', 'hours', '비 온 뒤 하수구로 들어가는 물', 'It may start to rain again, which would give a second peak.'], ['A charity receives donations after a television programme', 'thousand pounds', 'days', '방송 뒤에 들어온 기부금', 'The programme may be shown again, so the pattern could change.']]), a = r.p([10, 20, 30]), k = r.p([.5, 1]), Tt = r.p([2, 4]), I0 = a / k / k, I = I0 - a * Math.exp(-k * Tt) * (Tt / k + 1 / k / k), kt = k === 1 ? 't' : k + 't'; return H('부분적분으로 전체 구하기', `${w} at a rate of R ${un} per ${tu.slice(0, -1)}, where R = ${a}te<sup>−${kt}</sup> and t is the time in ${tu}.`, `${ko}의 빠르기 R이 식으로 나와 있어요.`, P('n1', 'Find the maximum rate.', '가장 큰 빠르기는?', ['미분해서 0', `${a}e<sup>−${kt}</sup>(1 − ${kt}) = 0`], ['때', `t = ${1 / k}`], ['값', `${s3(a / k / Math.E)} ${un} per ${tu.slice(0, -1)}`]), P('n4', `Use integration by parts to find the total amount in the first ${Tt} ${tu}, to 3 significant figures.`, `부분적분으로 처음 ${Tt}의 전체 양을 구하세요.`, ['나눔', `u = ${a}t, ${F('dv', 'dt')} = e<sup>−${kt}</sup>`], ['첫 항', `[−${n(a / k)}te<sup>−${kt}</sup>]`], ['남은 적분', `+ ∫ ${n(a / k)}e<sup>−${kt}</sup> dt = [−${n(I0)}e<sup>−${kt}</sup>]`], ['답', `${s3(I)} ${un}`]), EO('n4', `The total amount in the long run is ${n(I0)} ${un}. Find the amount that arrives after the first ${Tt} ${tu}, and write it as a percentage of the total.`, `처음 ${Tt}이 지난 뒤에 들어오는 양과 그 비율을 구하세요.`, 'Discuss whether the model is realistic for small t and for large t, and give one reason why it may fail.', 't가 작을 때와 클 때 현실적인지, 왜 틀릴 수 있는지 논하세요.', ['뺌', `${n(I0)} − ${s3(I)}`, '작은 t', 'R = 0 at t = 0 and then rises quickly, which is reasonable.'], ['답', `${s3(I0 - I)} ${un}`, '큰 t', 'R becomes very small but is never exactly 0.'], ['비율', `${n((I0 - I) / I0 * 100, 1)}%`, '틀릴 까닭', crit])); }
});
for (const id of N0) { HQ[id] = hqAt(id, 1); HQ[id].rl = 1; }
var MXO = {
  math: {
    1: [80, 120, 0, '센터 안내의 1학기말 시험은 2시간, 80점이고 대수, 지수와 로그, 삼각함수, 기초 미적분, 통계와 확률이 모두 나와요. NCUK 안내대로 실생활 해석이나 비판도 넣었어요.'],
    p1: [75, 110, [0, 61, 0, 0, 0, 0, 0, 14], '센터 안내의 Paper 1은 1시간 50분, 75점이고 심화 미분, 심화 적분, 수치해석이 나와요. NCUK 안내대로 (c)에서 응용과 비판 가운데 하나를 고르는 문제를 두 개 넣었어요.'],
    p2: [75, 110, [0, 61, 0, 0, 0, 0, 0, 14], '센터 안내의 Paper 2는 1시간 50분, 75점이고 조건부 확률, 이항분포와 정규분포, 상관과 회귀, 가설검정, 신뢰구간이 나와요. NCUK 안내에 있는 최적화와 적분도 한 문제씩 넣었어요.'],
    all: [80, 120, [0, 60, 0, 0, 0, 0, 0, 20], '1학기와 2학기를 섞은 연습용이에요. 실제로 이런 시험은 없어요.'] },
  tech: { 1: [100, 130, [5, 63, 0, 0, 0, 0, 0, 32], '센터 안내의 1학기말 시험은 2시간 10분, 100점이고 객관식 5점과 풀이 95점이에요.'], 2: [125, 160, [6, 81, 0, 0, 0, 0, 0, 38], '센터 안내의 기말 시험은 2시간 40분, 125점이고 객관식 6점과 풀이 119점이에요.'], all: [125, 160, [6, 81, 0, 0, 0, 0, 0, 38], '기말 시험과 같은 2시간 40분, 125점이에요.'] },
  chem: { 1: [50, 100, [10, 24, 0, 0, 0, 0, 0, 16], '센터 안내의 1학기말 시험은 1시간 40분이고 객관식 10문제, 짧은 답 6문제, 긴 답 3문제예요. 그 나눔을 따랐어요. 총점은 센터 안내에 100점, NCUK 안내에 50점으로 달리 적혀 있어서 여기서는 50점으로 했어요.'], 2: [100, 160, 0, '공식 안내의 기말 시험은 2시간 40분, 100점이에요. 실제 기말은 전 범위라서, 2학기만 고르면 범위만 좁아져요.'], all: [100, 160, 0, '공식 안내의 기말 시험은 2시간 40분, 100점, 전 범위예요. 객관식, 짧은 답, 긴 답이 섞여 나와요.'] },
  bio: { 1: [60, 105, [20, 28, 1, 0, 0, 0, 0, 6], '공식 안내의 1학기말 시험은 1시간 45분, 60점이에요. 객관식, 짧은 답, 긴 답이 섞여 나와요.'], 2: [90, 155, 0, '공식 안내의 기말 시험은 2시간 35분, 90점이에요. 실제 기말은 전 범위라서, 2학기만 고르면 범위만 좁아져요.'], all: [90, 155, 0, '공식 안내의 기말 시험은 2시간 35분, 90점, 전 범위예요.'] },
  econ: { 1: [80, 150, 0, '공식 안내에는 1학기말 시험이 없고 사례 보고서가 있어요. 기말 시험(2시간 30분, 80점)과 같은 틀로 1학기 범위만 연습해요.'], 2: [80, 150, 0, '기말 시험(2시간 30분, 80점)과 같은 틀로 2학기 범위만 연습해요.'], all: [80, 150, 0, '공식 안내의 기말 시험은 2시간 30분, 80점, 전 범위예요. 2017–18년 시험지처럼 미시와 거시에서 한 문제씩 에세이가 나와요. 그 시험은 둘 다 썼지만, 지금은 총점이 줄어 하나만 골라요.'] },
  biz: { 1: [100, 160, 0, '공식 안내에는 1학기말 시험이 없어요. 기말 시험(2시간 40분)과 같은 틀로 1학기 범위만 연습해요.'], 2: [100, 160, 0, '기말 시험(2시간 40분)과 같은 틀로 2학기 범위만 연습해요.'], all: [100, 160, 0, '공식 안내의 기말 시험은 2시간 40분이에요. 객관식 20문제, 자료 해석 두 문제, 네 문제 중 두 개를 고르는 에세이예요. 이 앱도 똑같은 틀이에요.'] }
};
MXO.fm = { 1: [100, 130, [0, 62, 0, 0, 0, 0, 0, 38], '센터 안내의 1학기말 시험은 2시간 10분, 100점이에요.'], 2: [125, 160, [0, 81, 0, 0, 0, 0, 0, 44], '센터 안내의 기말 시험은 2시간 40분, 125점이에요.'], all: [125, 160, [0, 81, 0, 0, 0, 0, 0, 44], '기말 시험과 같은 2시간 40분, 125점이에요.'] };
// 1학기 수학 80점: 짧은 문제 네 개, 긴 문제 여덟 개. 확률 하나와 자료 하나가 언제나 나온다
var NS1P = [0, 1, 2, 3, 4, 5, 6, 7], NS1L = [8, 9, 10, 11, 12, 13, 14, 15];
NS1[14] = ['hm78', 'hm91', 'hm106', 'hm107']; NS1[15] = ['hm79', 'hm92', 'hm108', 'hm109', 'hm42', 'hm15'];
var P1C = ['hm110', 'hm111', 'hm112', 'hm113', 'hm114', 'hm115'];
}

;(window.IEN_GOT = window.IEN_GOT || {}).d4 = '536ba864';

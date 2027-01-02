// IEN_SAFE17_V1
/* 기초 단원의 도구와 계산 문제. BU(과목, 단원들): 학기 0 단원을 만든다.
   P: 짝 [영어 말, 영어 뜻, 한국어 말, 한국어 뜻]이 있으면 뜻과 말을 잇는 문제를 매번 새로 만든다. 보기의 '영어|한국어'는 작은 한국어를 붙인다 */
var BU = (() => {
  const T = s => { const [a, b] = s.split('|'); return b ? `${a}<small lang="ko">${b}</small>` : a; }, mix = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  return (s, L) => NU(s, L.map(u => {
    const g = (u.gen || []).slice();
    if (u.P) {
      const P = u.P, k = 'pr' + u.id; g.push(k);
      GEN[k] = () => { const [x, ...r] = mix(P), w = Math.random() < .5, o = p => T(w ? `${p[0]}|${p[2]}` : `${p[1]}|${p[3]}`); return { q: w ? `Which one is this? “${x[1]}”` : `What is meant by “${x[0]}”?`, ko: w ? x[3] : x[2], opts: mix([{ t: o(x), r: true }].concat(r.slice(0, 3).map(p => ({ t: o(p), r: false })))), how: `<span lang="en">${x[0]}</span> (${x[2]}): ${x[3]}` }; };
    }
    return { ...u, sem: 0, gen: g, q: u.q.map(([a, b, o, h]) => [a, b, o.map(T), h]) };
  }));
})();
{
const { R, m, F, pick, sg } = NG, c1 = k => k === 1 ? '' : k === -1 ? '−' : m(k), W = () => Math.random() < .5, tm = (b, v) => b ? (b < 0 ? ' − ' : ' + ') + (v && Math.abs(b) === 1 ? '' : Math.abs(b)) + v : '';
const nd = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
Object.assign(GEN, {
  uLen() { const [a, b, k] = pick([['km', 'm', 1000], ['m', 'cm', 100], ['cm', 'mm', 10], ['kg', 'g', 1000], ['litres', 'ml', 1000], ['m', 'mm', 1000]]), n = R(2, 95) / 10; return W() ? { q: `Convert ${m(n)} ${a} to ${b}.`, ko: '작은 단위로 바꾸면 수가 커져요.', a: n * k, how: `1 ${a} = ${k} ${b}. ${m(n)} × ${k} = ${m(n * k)}` } : { q: `Convert ${m(n * k)} ${b} to ${a}.`, ko: '큰 단위로 바꾸면 수가 작아져요.', a: n, how: `${m(n * k)} ÷ ${k} = ${m(n)}` }; },
  uArea() { const n = R(2, 40) / 2, v = W(), a = n * (v ? 1e6 : 1e4); return { q: `Convert ${m(n)} ${v ? 'm³' : 'm²'} to ${v ? 'cm³' : 'cm²'}.`, ko: v ? '부피는 100을 세 번 곱해요.' : '넓이는 100을 두 번 곱해요.', a, how: `${v ? '1 m³ = 100 × 100 × 100 = 1000000 cm³' : '1 m² = 100 × 100 = 10000 cm²'}. ${m(n)}을 곱하면 ${m(a)}` }; },
  uSf() { const k = R(2, 3), x = R(1001, 9999) * pick([1, 10, .1, .01, .001, .0001]), s = String(+x.toPrecision(5)), v = +(+s).toPrecision(k); return { q: `Round ${s} to ${k} significant figures.`, ko: `0이 아닌 첫 숫자부터 ${k}자리만 남기세요.`, a: v, tol: v * 1e-6, how: `${k}자리 다음 숫자를 보고 5 이상이면 올려요. ${v}` }; },
  uFn() { const a = R(1, 6) * pick([1, -1]), b = R(-9, 9), x = R(-5, 6), q = W(), v = (q ? x * x : 0) + a * x + b; return { q: `f(x) = ${q ? 'x²' + tm(a, 'x') : c1(a) + 'x'}${tm(b, '')}. Find f(${m(x)}).`, ko: 'x가 있던 자리에 괄호를 치고 수를 넣으세요.', a: v, how: `${q ? `(${m(x)})² + ` : ''}(${m(a)})(${m(x)}) + (${m(b)}) = ${m(v)}` }; },
  uFnx() { const a = R(2, 7), x = R(-6, 8), b = R(-9, 9); return { q: `f(x) = ${a}x${tm(b, '')}. Find x when f(x) = ${m(a * x + b)}.`, ko: '나온 값을 보고 넣은 수를 거꾸로 찾으세요.', a: x, how: `${a}x${tm(b, '')} = ${m(a * x + b)}, ${a}x = ${m(a * x)}, x = ${m(x)}` }; },
  uTab() { const D = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], d = D.map(() => R(4, 30)), k = R(0, 2), t = d.reduce((x, y) => x + y), i = R(1, 4); return { q: `Coffees sold: ${D.map((x, j) => x + ' ' + d[j]).join(', ')}. ${['Find the total for the week.', 'Find the mean number per day.', `Find the change from ${D[i - 1]} to ${D[i]}.`][k]}`, ko: ['모두 더하세요.', '하루 평균을 구하세요.', '뒤에서 앞을 빼세요. 줄었으면 음수예요.'][k], a: [t, t / 5, d[i] - d[i - 1]][k], how: [`${d.join(' + ')} = ${t}`, `${t} ÷ 5 = ${m(t / 5)}`, `${d[i]} − ${d[i - 1]} = ${m(d[i] - d[i - 1])}`][k] }; },
  uRate() { const t = R(2, 9), v = R(3, 20), s = R(0, 30); return { q: `A straight line goes from (0, ${s}) to (${t}, ${s + v * t}). Find the increase in y for each 1 unit of x.`, ko: '세로 차이를 가로 차이로 나누세요.', a: v, how: `(${s + v * t} − ${s}) ÷ ${t} = ${v}` }; },
  uIneq() { const a = R(2, 7), x = R(-6, 9), b = R(-9, 12), g = pick(['&gt;', '&lt;']); return { q: `Solve ${a}x${tm(b, '')} ${g} ${m(a * x + b)}. The answer is x ${g} k. Find k.`, ko: '방정식처럼 풀고 부등호는 그대로 둬요.', a: x, how: `${a}x ${g} ${m(a * x)}, x ${g} ${m(x)}` }; },
  uIneqN() { const a = R(2, 7), x = R(-6, 9), b = R(1, 12); return { q: `Solve ${b} − ${a}x &lt; ${m(b - a * x)}. The answer is x &gt; k. Find k.`, ko: '음수로 나누면 부등호가 뒤집혀요.', a: x, how: `−${a}x &lt; ${m(-a * x)}. −${a}로 나누면서 뒤집어 x &gt; ${m(x)}` }; },
  uAlgF() { const a = R(1, 6), b = R(1, 6), n = R(2, 9); return W() ? { q: `${F(a, 'x')} + ${F(b, n + 'x')} is written as ${F('k', n + 'x')}. Find k.`, ko: '분모를 맞추고 분자를 더하세요.', a: a * n + b, how: `${F(a, 'x')} = ${F(a * n, n + 'x')}. ${a * n} + ${b} = ${a * n + b}` } : { q: `Simplify ${F(`x² + ${a + b}x + ${a * b}`, `x + ${a}`)}. The answer is x + k. Find k.`, ko: '분자를 인수분해하고 약분하세요.', a: b, how: `분자는 (x + ${a})(x + ${b}). x + ${a}를 약분하면 x + ${b}` }; },
  uAlgE() { const c = R(2, 6), v = R(2, 9), d = R(1, 9), x = c * v - d; return { q: `Solve ${F(`x + ${d}`, c)} = ${v}.`, ko: '분모를 양쪽에 곱해 없애세요.', a: x, how: `x + ${d} = ${c * v}, x = ${m(x)}` }; },
  uCsq() { const p = R(1, 7), c = R(-9, 20), k = R(0, 1); return { q: `x² + ${2 * p}x${tm(c, '')} = (x + p)² + q. Find ${k ? 'q' : 'p'}.`, ko: '완전제곱식으로 바꾸세요.', a: k ? c - p * p : p, how: `p는 ${2 * p}의 절반인 ${p}. q = ${m(c)} − ${p * p} = ${m(c - p * p)}` }; },
  uMinv() { const p = R(1, 7) * pick([1, -1]), q = R(-9, 12); return { q: `Find the minimum value of (x${tm(p, '')})²${tm(q, '')}.`, ko: '제곱은 0보다 작아질 수 없어요.', a: q, how: `x = ${m(-p)}일 때 제곱이 0이라 최솟값은 ${m(q)}` }; },
  uTrE() { const z = pick([['sin', 30, .5], ['cos', 60, .5], ['tan', 45, 1], ['sin', 90, 1], ['cos', 90, 0], ['sin', 0, 0], ['cos', 0, 1], ['tan', 0, 0], ['cos', 180, -1], ['sin', 270, -1], ['sin', 150, .5], ['cos', 120, -.5], ['tan', 135, -1], ['sin', 210, -.5]]); return { q: `Write down the value of ${z[0]} ${z[1]}°.`, ko: '단위원을 떠올려 보세요.', a: z[2], how: `${z[0]} ${z[1]}° = ${m(z[2])}` }; },
  uTrS() { const h = R(5, 20), A = R(20, 70), k = R(0, 1), v = h * Math[k ? 'cos' : 'sin'](A * Math.PI / 180); return { q: `A right-angled triangle has hypotenuse ${h} cm and an angle of ${A}°. Find the side ${k ? 'next to' : 'opposite'} the angle, to 1 decimal place.`, ko: k ? '이웃한 변은 cos이에요.' : '마주 보는 변은 sin이에요.', a: v, tol: .06, how: `${h} × ${k ? 'cos' : 'sin'} ${A}° = ${m(v, 1)}` }; },
  // 시작점 찾기에만 나오는 문제 (pl…). 답 하나짜리이고 계산기 없이 풀 수 있다
  plLine() { const a = R(25, 155), k = R(0, 1), b = R(50, 95), c = R(50, 95); return k ? { q: `Angles of ${a}°, ${b}°, ${c}° and x° meet at a point and make a full turn. Find x.`, ko: '한 점에 모인 각으로 한 바퀴가 돼요. x는?', a: 360 - a - b - c, how: `한 바퀴에서 주어진 세 각을 빼요. 360 − ${a} − ${b} − ${c} = ${360-a-b-c}°` } : { q: `Two angles make a straight line. One of them is ${a}°. Find the other angle in degrees.`, ko: '두 각을 붙이면 직선이에요. 나머지 각은?', a: 180 - a, how: `평각은 180°이므로 180 − ${a} = ${180-a}°예요.` }; },
  plTriH() { const b = R(2, 9) * 2, h = R(3, 15); return { q: `A triangle has area ${b * h / 2} cm² and base ${b} cm. Find its height in cm.`, ko: '넓이와 밑변을 알 때 높이는?', a: h, how: `넓이는 밑변 × 높이 ÷ 2예요. 높이 = 2 × ${b*h/2} ÷ ${b} = ${h} cm` }; },
  plCirc() { const r = R(2, 12), k = R(0, 1); return { q: `A circle has diameter ${2 * r} cm. Its ${k ? 'area is kπ cm²' : 'circumference is kπ cm'}. Find k.`, ko: k ? '지름이 주어진 원의 넓이예요.' : '지름이 주어진 원의 둘레예요.', a: k ? r * r : 2 * r, how: `반지름은 ${r} cm예요. ${k ? '넓이 = π × '+r+'²이므로 k = '+r*r : '둘레 = 지름 × π이므로 k = '+2*r}예요.` }; },
  plTime() { const h = R(1, 5), n = R(1, 11) * 5, v = pick([.5, .75, 1.25, 1.5, 1.75, 2.25, 2.5, 3.5]); return W() ? { q: `Convert ${h} hour${h > 1 ? 's' : ''} ${n} minutes to minutes.`, ko: '모두 분으로 바꾸면?', a: h * 60 + n, how: `1시간은 60분이에요. ${h} × 60 + ${n} = ${h*60+n}분` } : { q: `Convert ${v} hours to minutes.`, ko: '시간을 분으로 바꾸면?', a: v * 60, how: `시간에 60을 곱해요. ${v} × 60 = ${v*60}분` }; },
  plKmh() { const k = R(1, 8); return W() ? { q: `Convert ${18 * k} km/h to m/s.`, ko: '1시간은 3600초예요.', a: 5 * k, how: `km/h를 m/s로 바꾸려면 3.6으로 나눠요. ${18*k} ÷ 3.6 = ${5*k}` } : { q: `Convert ${5 * k} m/s to km/h.`, ko: '1시간은 3600초예요.', a: 18 * k, how: `m/s를 km/h로 바꾸려면 3.6을 곱해요. ${5*k} × 3.6 = ${18*k}` }; },
  plEst() { const a = R(2, 9), b = R(2, 9), d = pick([.1, .2, -.1, -.2]), e = pick([.1, .2, -.1, -.2]); return { q: `Round each number to 1 significant figure to estimate ${m(+(a * 10 + d * 10).toFixed(1))} × ${m(+(b + e).toFixed(1))}.`, ko: '두 수를 유효숫자 한 자리로 어림해서 곱하면?', a: a * 10 * b, how: `각각 유효숫자 한 자리로 반올림하면 ${a*10} × ${b} = ${a*10*b}예요.` }; },
  plFh() { const t = R(1, 5), v = R(5, 8) * 5; return { q: `The height of a ball is h(t) = ${v}t − 5t². Find h(${t}).`, ko: `t = ${t}일 때 높이는?`, a: v * t - 5 * t * t, how: `t 대신 ${t}을 넣어 계산해요. ${v} × ${t} − 5 × ${t}² = ${v*t-5*t*t}` }; },
  plFpt() { const x = R(-4, 5), b = R(-8, 8), a = R(1, 3); return { q: `f(x) = ${c1(a)}x²${tm(b, '')}. The point (${m(x)}, k) is on the graph of y = f(x). Find k.`, ko: '점이 그래프 위에 있을 때 k는?', a: a * x * x + b, how: `x좌표를 대입해요. ${a} × (${m(x)})²${tm(b,'')} = ${m(a*x*x+b)}` }; },
  plFc() { const x = R(-5, 6), c = R(-9, 9) || 4, a = R(2, 5); return W() ? { q: `f(x) = x² + c and f(${m(x)}) = ${m(x * x + c)}. Find c.`, ko: 'c의 값은?', a: c, how: `함숫값에서 x의 제곱을 빼요. ${m(x*x+c)} − (${m(x)})² = ${m(c)}` } : { q: `f(x) = ax + ${Math.abs(c)} and f(${Math.abs(x) + 1}) = ${a * (Math.abs(x) + 1) + Math.abs(c)}. Find a.`, ko: 'a의 값은?', a, how: `상수항을 빼고 x로 나눠요. (${a*(Math.abs(x)+1)+Math.abs(c)} − ${Math.abs(c)}) ÷ ${Math.abs(x)+1} = ${a}` }; },
  plFd() { const a = R(2, 6), b = R(-9, 9), p = R(1, 3), q = p + R(2, 4), s = W(); return { q: `f(x) = ${s ? 'x²' : a + 'x'}${tm(b, '')}. Work out f(${q}) − f(${p}).`, ko: '두 값의 차는?', a: s ? q * q - p * p : a * (q - p), how: `두 함숫값의 상수항은 서로 없어져요. ${s ? q+'² − '+p+'² = '+(q*q-p*p) : a+' × ('+q+' − '+p+') = '+a*(q-p)}` }; },
  plTop() { const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May'], d = M.map(() => R(12, 95)); return { q: `Umbrellas sold: ${M.map((x, j) => x + ' ' + d[j]).join(', ')}. Find the difference between the best month and the worst month.`, ko: '가장 많이 판 달과 가장 적게 판 달의 차는?', a: Math.max(...d) - Math.min(...d), how: `최댓값에서 최솟값을 빼요. ${Math.max(...d)} − ${Math.min(...d)} = ${Math.max(...d)-Math.min(...d)}` }; },
  plPart() { const t = pick([[20, 5], [40, 10], [50, 10], [60, 15], [80, 20], [80, 16], [200, 50], [120, 30], [50, 20], [40, 14]]); return { q: `In a survey of ${t[0]} students, ${t[1]} walk to school. What percentage of the students walk?`, ko: '걸어서 오는 학생은 몇 %일까요?', a: t[1] / t[0] * 100, how: `걸어오는 인원을 전체 인원으로 나누고 100을 곱해요. ${t[1]} ÷ ${t[0]} × 100 = ${t[1]*100/t[0]}%` }; },
  plTank() { const t = R(3, 12), v = R(2, 9), e = R(5, 40); return { q: `A tank holds ${e + v * t} litres at 0 minutes and ${e} litres at ${t} minutes. The graph is a straight line. How many litres leave each minute?`, ko: '1분마다 몇 리터씩 줄어들까요?', a: v, how: `줄어든 양을 시간으로 나눠요. (${e+v*t} − ${e}) ÷ ${t} = ${v} L/min` }; },
  plPred() { const g = R(2, 7), c = R(1, 12), t = R(2, 6), x = t + R(2, 5); return { q: `A straight line goes through (0, ${c}) and (${t}, ${c + g * t}). Find y when x = ${x}.`, ko: `이 직선에서 x = ${x}일 때 y는?`, a: c + g * x, how: `기울기는 (${c+g*t} − ${c}) ÷ ${t} = ${g}예요. y = ${g} × ${x} + ${c} = ${c+g*x}` }; },
  plInt() { const a = R(2, 6), x = R(1, 9), e = R(1, a - 1), b = R(1, 9); return W() ? { q: `Find the smallest integer x such that ${a}x + ${b} &gt; ${a * x + b + e - 1}.`, ko: '부등식이 맞는 가장 작은 정수는?', a: x + 1, how: `x = ${x}일 때 왼쪽은 ${a*x+b}로 부족하고, x = ${x+1}이면 ${a*(x+1)+b}로 처음 조건을 만족해요.` } : { q: `Find the largest integer x such that ${a}x + ${b} &lt; ${a * x + b + e}.`, ko: '부등식이 맞는 가장 큰 정수는?', a: x, how: `x = ${x}일 때 왼쪽은 ${a*x+b}로 조건을 만족해요. 다음 정수 ${x+1}은 왼쪽이 ${a*(x+1)+b}여서 제외해요.` }; },
  plCount() { const p = R(-6, 1), n = R(3, 7), k = R(0, 2); return { q: `How many integers x satisfy ${m(p)} ${k === 1 ? '≤' : '&lt;'} x ${k === 2 ? '&lt;' : '≤'} ${m(p + n)}?`, ko: '범위에 드는 정수는 몇 개일까요? 0과 음수도 세요.', a: [n, n + 1, n - 1][k], how: `${m(p+(k===1?0:1))}부터 ${m(p+n-(k===2?1:0))}까지 양 끝을 포함해 세면 ${[n,n+1,n-1][k]}개예요.` }; },
  plOver() { const a = R(2, 9), x = R(2, 9); return { q: `Solve ${F(a * x, 'x')} = ${a}.`, ko: 'x를 구하세요.', a: x, how: `양변에 x를 곱하면 ${a*x} = ${a}x예요. x = ${a*x} ÷ ${a} = ${x}` }; },
  plOver2() { const v = R(2, 6), x = R(1, 9), d = R(1, 7); return { q: `Solve ${F(v * (x + d), `x + ${d}`)} = ${v}.`, ko: 'x를 구하세요.', a: x, how: `양변에 x + ${d}을 곱하면 x + ${d} = ${v*(x+d)} ÷ ${v}예요. x = ${x+d} − ${d} = ${x}` }; },
  plVx() { const p = R(1, 8) * pick([1, -1]), q = R(-9, 12) || 3; return { q: `y = (x${tm(p, '')})²${tm(q, '')} has its lowest point at x = k. Find k.`, ko: '가장 낮은 점의 x좌표는?', a: -p, how: `제곱한 항이 0일 때 가장 낮아요. x${tm(p,'')} = 0이므로 x = ${m(-p)}예요.` }; },
  plMin() { const p = R(1, 6) * pick([1, -1]), q = R(-9, 12), c = p * p + q; return { q: `Find the minimum value of x²${tm(2 * p, 'x')}${tm(c, '')}.`, ko: '식의 최솟값은?', a: q, how: `완전제곱식으로 쓰면 (x${tm(p,'')})²${tm(q,'')}예요. 제곱한 항의 최솟값은 0이므로 전체 최솟값은 ${m(q)}예요.` }; },
  plLead() { const a = R(2, 4), p = R(1, 5); return { q: `${a}x² + ${2 * a * p}x = ${a}(x + p)² + q. Find q.`, ko: 'q의 값은? 음수일 수도 있어요.', a: -a * p * p, how: `일차항의 계수를 비교하면 p = ${p}예요. 상수항이 0이므로 q = −${a} × ${p}² = ${m(-a*p*p)}예요.` }; },
  plTr30() { const h = R(2, 12) * 2, k = R(0, 1); return { q: `A right-angled triangle has hypotenuse ${h} cm and an angle of ${k ? 60 : 30}°. Find the side ${k ? 'next to' : 'opposite'} that angle in cm.`, ko: k ? '그 각과 이웃한 짧은 변은?' : '그 각과 마주 보는 변은?', a: h / 2, how: `${k?'cos 60°':'sin 30°'} = 1/2이므로 빗변의 절반인 ${h/2} cm예요.` }; },
  plTh() { const z = pick([['sin', '½', 90, 180, 150], ['cos', '−½', 0, 180, 120], ['tan', '−1', 90, 180, 135], ['cos', '−1', 0, 360, 180], ['sin', '−1', 0, 360, 270], ['tan', '1', 180, 270, 225], ['sin', '−½', 180, 270, 210]]); return { q: `${z[0]} θ = ${z[1]} and ${z[2]}° &lt; θ &lt; ${z[3]}°. Find θ in degrees.`, ko: 'θ는 몇 도일까요?', a: z[4], how: `주어진 범위에서 ${z[0]} ${z[4]}° = ${z[1]}이므로 θ = ${z[4]}°예요.` }; },
  plNeg() { const [b, n] = pick([[2, 1], [2, 2], [2, 3], [3, 1], [3, 2], [4, 1], [4, 2], [5, 1], [5, 2], [10, 1], [10, 2]]); return { q: `Work out ${b}<sup>−${n}</sup>. (fraction or decimal)`, ko: '1/9처럼 분수로 써도 돼요.', a: b ** -n, tol: 1e-6, how: `음의 지수는 역수로 바꿔요. 1 ÷ ${b}<sup>${n}</sup> = 1/${b**n}` }; },
  plFi() { const t = pick([[16, 1, 2, 4], [49, 1, 2, 7], [27, 1, 3, 3], [64, 1, 3, 4], [8, 2, 3, 4], [27, 2, 3, 9], [4, 3, 2, 8], [9, 3, 2, 27], [64, 2, 3, 16], [16, 3, 4, 8], [25, 3, 2, 125], [81, 1, 4, 3], [32, 2, 5, 4]]); return { q: `Work out ${t[0]}<sup>${t[1]}/${t[2]}</sup>.`, ko: `지수가 ${t[1]}/${t[2]}이에요.`, a: t[3], how: `${t[0]}의 ${t[2]}제곱근은 ${Math.round(t[0]**(1/t[2]))}예요. 이 수를 ${t[1]}제곱하면 ${t[3]}이에요.` }; },
  plDk() { const a = R(2, 9), n = R(2, 6); return { q: `y = ${a}x<sup>${n}</sup>. ${F('dy', 'dx')} = ${n > 2 ? `kx<sup>${n - 1}</sup>` : 'kx'}. Find k.`, ko: '미분했을 때 앞에 오는 수 k는?', a: a * n, how: `지수를 계수에 곱하고 지수에서 1을 빼요. k = ${a} × ${n} = ${a*n}` }; },
  plVel() { const a = R(1, 5), b = R(1, 9), t = R(1, 5); return { q: `A car has travelled s = ${c1(a)}t² + ${c1(b)}t metres after t seconds. Find its speed in m/s when t = ${t}.`, ko: `t = ${t}일 때 속력은?`, a: 2 * a * t + b, how: `거리를 시간으로 미분해요. v = ${2*a}t + ${b}이므로 v(${t}) = ${2*a*t+b} m/s예요.` }; },
  plFlat() { const a = R(1, 3), x = R(-5, 6) || 2, c = R(-9, 9); return { q: `y = ${c1(a)}x²${tm(-2 * a * x, 'x')}${tm(c, '')}. For which x is the gradient 0?`, ko: '기울기가 0이 되는 x는?', a: x, how: `미분하면 ${2*a}x${tm(-2*a*x,'')}예요. 이 식이 0이 되려면 x = ${m(x)}예요.` }; },
  plArea() { const u = R(1, 4), a = R(1, 4), b = R(1, 6); return { q: `Find the area under y = ${2 * a}x + ${b} from x = 0 to x = ${u}.`, ko: '직선 아래의 넓이는?', a: a * u * u + b * u, how: `양 끝 높이의 평균에 너비를 곱해요. (${b} + ${2*a*u+b}) ÷ 2 × ${u} = ${a*u*u+b*u}` }; },
  uLogv() { const b = pick([2, 3, 4, 5, 10]), n = R(1, { 2: 8, 3: 5, 4: 4, 5: 4, 10: 6 }[b]); return W() ? { q: `Find log<sub>${b}</sub> ${b ** n}.`, ko: `${b}를 몇 번 곱하면 ${b ** n}이 될까요?`, a: n, how: `${b}<sup>${n}</sup> = ${b ** n}` } : { q: `log<sub>${b}</sub> x = ${n}. Find x.`, ko: '지수로 바꿔 쓰세요.', a: b ** n, how: `x = ${b}<sup>${n}</sup> = ${b ** n}` }; },
  uIdx() { const a = R(2, 8) * pick([1, 1, -1]), b = R(2, 8) * pick([1, 1, -1]), k = R(0, 2), x = n => `x<sup>${m(n)}</sup>`; return { q: [`${x(a)} × ${x(b)}`, `${x(a)} ÷ ${x(b)}`, `(${x(a)})<sup>${m(b)}</sup>`][k] + ' = x<sup>k</sup>. Find k.', ko: ['곱하면 지수를 더해요.', '나누면 지수를 빼요.', '거듭제곱의 거듭제곱은 지수를 곱해요.'][k], a: [a + b, a - b, a * b][k], how: `${m(a)} ${'+−×'[k]} (${m(b)}) = ${m([a + b, a - b, a * b][k])}` }; },
  uDif() { const a = R(1, 6), n = R(2, 4), b = R(-8, 8), x = R(-2, 3), v = a * n * x ** (n - 1) + b; return { q: `y = ${c1(a)}x<sup>${n}</sup>${tm(b, 'x')}. Find the gradient when x = ${m(x)}.`, ko: '미분하고 x를 넣으세요.', a: v, how: `${F('dy', 'dx')} = ${a * n}x${n > 2 ? `<sup>${n - 1}</sup>` : ''}${tm(b, '')}. x = ${m(x)}을 넣으면 ${m(v)}` }; },
  uInt() { const a = R(1, 6), n = R(1, 3), u = R(1, 3); return { q: `Find ∫<sub>0</sub><sup>${u}</sup> ${a * (n + 1)}x${n > 1 ? `<sup>${n}</sup>` : ''} dx.`, ko: '적분하고 끝값을 넣으세요.', a: a * u ** (n + 1), how: `[${c1(a)}x<sup>${n + 1}</sup>] = ${a} × ${u ** (n + 1)} = ${a * u ** (n + 1)}` }; },
  uDis() { const a = R(1, 3), b = R(-7, 7), c = R(-6, 9); return { q: `Find the discriminant of ${c1(a)}x²${tm(b, 'x')}${tm(c, '')} = 0.`, ko: 'b² − 4ac를 구하세요.', a: b * b - 4 * a * c, how: `(${m(b)})² − 4(${a})(${m(c)}) = ${m(b * b - 4 * a * c)}` }; },
  uIpow() { const n = R(2, 40), k = R(2, 12); return W() ? { q: `√(−${k * k}) = ki, where k &gt; 0. Find k.`, ko: '−1의 제곱근을 i라고 써요.', a: k, how: `√(−${k * k}) = √${k * k} × √(−1) = ${k}i` } : { q: `Find the value of i<sup>${2 * n}</sup>.`, ko: 'i² = −1을 써서 1 또는 −1로 답하세요.', a: n % 2 ? -1 : 1, how: `(i²)<sup>${n}</sup> = (−1)<sup>${n}</sup> = ${n % 2 ? '−1' : '1'}` }; },
  uSim() { const x = R(-5, 7), y = R(-5, 7), a = R(1, 5), b = R(1, 5), c = R(1, 5), d = R(1, 5), k = R(0, 1); return { q: `Solve ${c1(a)}x + ${c1(b)}y = ${m(a * x + b * y)} and ${c1(c)}x − ${c1(d)}y = ${m(c * x - d * y)}. Find ${k ? 'y' : 'x'}.`, ko: '계수를 맞춰 한 문자를 없애세요.', a: k ? y : x, how: `x = ${m(x)}, y = ${m(y)}. 두 식에 넣어 보면 모두 맞아요.` }; },
  uVadd() { const [a, b, c, d] = [R(-6, 9), R(-6, 9), R(-6, 9), R(-6, 9)], k = R(0, 1), n = R(2, 4), v = k ? n * b + d : n * a + c; return { q: `a = (${m(a)}, ${m(b)}) and b = (${m(c)}, ${m(d)}). Find the ${k ? 'second' : 'first'} component of ${n}a + b.`, ko: '같은 자리끼리 계산하세요.', a: v, how: `${n} × (${m(k ? b : a)}) + (${m(k ? d : c)}) = ${m(v)}` }; },
  uVlen() { const t = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25], [12, 16, 20]]), p = R(-5, 5), q = R(-5, 5), s = pick([1, -1]); return { q: `Find the distance from (${m(p)}, ${m(q)}) to (${m(p + t[0])}, ${m(q + s * t[1])}).`, ko: '가로와 세로 차이로 피타고라스를 쓰세요.', a: t[2], how: `√(${t[0]}² + ${t[1]}²) = ${t[2]}` }; },
  uSig() { const a = R(1, 5), b = R(-3, 6), n = R(3, 6), L = Array.from({ length: n }, (_, i) => a * (i + 1) + b), v = L.reduce((x, y) => x + y); return { q: `Find Σ (${c1(a)}r${tm(b, '')}) from r = 1 to ${n}.`, ko: 'r에 1부터 차례로 넣어 더하세요.', a: v, how: `${L.map(x => x < 0 ? `(${m(x)})` : x).join(' + ')} = ${m(v)}` }; },
  uNth() { const a = R(-5, 12), d = R(2, 9), n = R(10, 50), v = a + (n - 1) * d; return { q: `Find the ${nd(n)} term of ${[0, 1, 2, 3].map(i => m(a + i * d)).join(', ')}, …`, ko: '몇 번 더했는지 세어 보세요.', a: v, how: `${m(a)} + ${n - 1} × ${d} = ${m(v)}` }; },
  uAtomN() { const x = pick([['carbon', 6, 12], ['oxygen', 8, 16], ['sodium', 11, 23], ['chlorine', 17, 35], ['magnesium', 12, 24], ['aluminium', 13, 27], ['fluorine', 9, 19], ['potassium', 19, 39], ['calcium', 20, 40], ['iron', 26, 56]]), k = R(0, 2); return { q: `An atom of ${x[0]} has atomic number ${x[1]} and mass number ${x[2]}. How many ${['protons', 'neutrons', 'electrons'][k]} does it have?`, ko: `${['양성자', '중성자', '전자'][k]} 수를 구하세요.`, a: k === 1 ? x[2] - x[1] : x[1], how: k === 1 ? `질량수 − 원자 번호 = ${x[2]} − ${x[1]} = ${x[2] - x[1]}` : `원자 번호가 양성자 수예요. 중성인 원자는 전자 수도 같아요. ${x[1]}` }; },
  uCount() { const x = pick([['H₂O', { H: 2, O: 1 }], ['CO₂', { C: 1, O: 2 }], ['CH₄', { C: 1, H: 4 }], ['H₂SO₄', { H: 2, S: 1, O: 4 }], ['Ca(OH)₂', { Ca: 1, O: 2, H: 2 }], ['C₂H₅OH', { C: 2, H: 6, O: 1 }], ['Al₂O₃', { Al: 2, O: 3 }], ['Mg(NO₃)₂', { Mg: 1, N: 2, O: 6 }], ['NH₃', { N: 1, H: 3 }], ['C₆H₁₂O₆', { C: 6, H: 12, O: 6 }], ['Na₂CO₃', { Na: 2, C: 1, O: 3 }]]), e = pick(Object.keys(x[1])), n = R(1, 5), v = n * x[1][e]; return { q: `How many ${e} atoms are there in ${n === 1 ? '' : n}${x[0]}?`, ko: `${e} 원자의 수를 세세요.`, a: v, how: `하나에 ${x[1][e]}개씩 ${n}개라서 ${v}개. 괄호 밖의 작은 수는 괄호 안 모두에 곱해요.` }; },
  uBal() { const x = pick([['2H₂ + O₂ → ?H₂O', 2], ['N₂ + ?H₂ → 2NH₃', 3], ['CH₄ + ?O₂ → CO₂ + 2H₂O', 2], ['2Mg + O₂ → ?MgO', 2], ['?Na + Cl₂ → 2NaCl', 2], ['4Al + ?O₂ → 2Al₂O₃', 3], ['Mg + ?HCl → MgCl₂ + H₂', 2], ['?Fe + 3Cl₂ → 2FeCl₃', 2], ['C₃H₈ + ?O₂ → 3CO₂ + 4H₂O', 5], ['CaCO₃ + ?HCl → CaCl₂ + H₂O + CO₂', 2], ['2H₂O₂ → ?H₂O + O₂', 2], ['?K + 2H₂O → 2KOH + H₂', 2]]); return { q: `What number replaces the question mark in this balanced equation? ${x[0]}`, ko: '양쪽의 원자 수가 같아지게 하세요.', a: x[1], how: `${x[0].replace('?', `<b>${x[1]}</b>`)}. 원자마다 왼쪽과 오른쪽을 세어 보세요.` }; },
  uMr() { const A = { H: 1, C: 12, N: 14, O: 16, Na: 23, Mg: 24, S: 32, Cl: 35.5, Ca: 40 }, x = pick([['H₂O', 'H2O1'], ['CO₂', 'C1O2'], ['CH₄', 'C1H4'], ['NH₃', 'N1H3'], ['NaCl', 'Na1Cl1'], ['NaOH', 'Na1O1H1'], ['CaCO₃', 'Ca1C1O3'], ['MgO', 'Mg1O1'], ['H₂SO₄', 'H2S1O4'], ['HCl', 'H1Cl1'], ['C₂H₅OH', 'C2H6O1'], ['MgCl₂', 'Mg1Cl2'], ['Na₂CO₃', 'Na2C1O3'], ['SO₂', 'S1O2']]), P = [...x[1].matchAll(/([A-Z][a-z]?)(\d+)/g)].map(z => [z[1], +z[2]]), v = P.reduce((s, [e, n]) => s + A[e] * n, 0); return { q: `Find the relative formula mass of ${x[0]}. (${P.map(([e]) => `${e} = ${A[e]}`).join(', ')})`, ko: '원자량을 개수만큼 더하세요.', a: v, how: `${P.map(([e, n]) => n > 1 ? `${n} × ${A[e]}` : A[e]).join(' + ')} = ${v}` }; },
  uMolB() { const [f, M0] = pick([['H₂O', 18], ['CO₂', 44], ['NaOH', 40], ['CaCO₃', 100], ['MgO', 40], ['CH₄', 16], ['O₂', 32]]), n = pick([.1, .2, .25, .5, 1.5, 2, 3]); return W() ? { q: `How many moles are in ${m(n * M0)} g of ${f}? (M<sub>r</sub> = ${M0})`, ko: '질량을 Mᵣ로 나누세요.', a: n, tol: .003, how: `${m(n * M0)} ÷ ${M0} = ${n}` } : { q: `What is the mass, in g, of ${n} mol of ${f}? (M<sub>r</sub> = ${M0})`, ko: '몰수에 Mᵣ을 곱하세요.', a: n * M0, how: `${n} × ${M0} = ${m(n * M0)} g` }; },
  uCm3() { const n = R(1, 80) * 25; return W() ? { q: `Convert ${n} cm³ to dm³.`, ko: '1 dm³ = 1000 cm³', a: n / 1000, tol: 1e-6, how: `${n} ÷ 1000 = ${m(n / 1000)}` } : { q: `Convert ${m(n / 1000)} dm³ to cm³.`, ko: '1 dm³ = 1000 cm³', a: n, how: `${m(n / 1000)} × 1000 = ${n}` }; },
  uMicro() { const n = R(2, 90) / 10, k = R(0, 2); return [{ q: `Convert ${m(n)} mm to µm.`, ko: '1 mm = 1000 µm', a: n * 1000, how: `${m(n)} × 1000 = ${m(n * 1000)}` }, { q: `Convert ${m(n * 100)} µm to mm.`, ko: '1 mm = 1000 µm', a: n / 10, tol: 1e-4, how: `${m(n * 100)} ÷ 1000 = ${m(n / 10)}` }, { q: `Convert ${m(n)} µm to nm.`, ko: '1 µm = 1000 nm', a: n * 1000, how: `${m(n)} × 1000 = ${m(n * 1000)}` }][k]; },
  uPun() { const z = pick([['Aa × Aa', 'aa', 1], ['Aa × Aa', 'Aa', 2], ['Aa × Aa', 'AA', 1], ['Aa × aa', 'aa', 2], ['Aa × aa', 'Aa', 2], ['AA × aa', 'Aa', 4], ['AA × Aa', 'AA', 2], ['AA × Aa', 'aa', 0], ['aa × aa', 'aa', 4]]), n = pick([0, 40, 80, 120, 200]); return n ? { q: `The parents are ${z[0]}. Out of ${n} offspring, how many are expected to be ${z[1]}?`, ko: '네 칸 표를 그려 비율을 구하고 곱하세요.', a: n * z[2] / 4, how: `네 칸 가운데 ${z[2]}칸. ${n} × ${z[2]}/4 = ${n * z[2] / 4}` } : { q: `The parents are ${z[0]}. What percentage of the offspring are expected to be ${z[1]}?`, ko: '네 칸 표를 그려 보세요.', a: z[2] * 25, how: `네 칸 가운데 ${z[2]}칸이라서 ${z[2] * 25}%` }; },
  uMeanB() { const a = [0, 1, 2].map(() => R(20, 32)), bad = W() ? R(70, 95) : 0, v = a.reduce((x, y) => x + y) / 3; return { q: bad ? `Results: ${a[0]}, ${bad}, ${a[1]}, ${a[2]}. Ignore the anomalous result and find the mean.` : `Three repeats gave ${a.join(', ')}. Find the mean.`, ko: bad ? '혼자 튀는 값을 빼고 평균을 내세요.' : '평균을 구하세요.', a: v, how: `(${a.join(' + ')}) ÷ 3 = ${m(v, 2)}` }; },
  uPch() { const a = R(4, 40) * 5, p = pick([-60, -40, -25, -20, -10, 10, 20, 25, 40, 50, 80, 100]), b = a * (1 + p / 100); return { q: `The mass changes from ${a} g to ${m(b)} g. Calculate the percentage change.`, ko: '바뀐 양을 처음 값으로 나누세요. 줄면 음수예요.', a: p, how: `(${m(b)} − ${a}) ÷ ${a} × 100 = ${m(p)}%` }; },
  uProf() { const n = R(10, 90), p = R(3, 12), f = R(2, 15) * 10, v = R(1, p - 1), k = R(0, 2), r = n * p, c = f + v * n; return { q: `A shop sells ${n} items at £${p} each. Fixed costs are £${f} and each item costs £${v}. Find the ${['revenue', 'total cost', 'profit'][k]} in £.`, ko: ['매출 = 값 × 개수', '총비용 = 고정비 + 하나당 비용 × 개수', '이익 = 매출 − 총비용. 손실이면 음수예요.'][k], a: [r, c, r - c][k], how: [`${p} × ${n} = ${r}`, `${f} + ${v} × ${n} = ${c}`, `${r} − ${c} = ${m(r - c)}`][k] }; },
  uShare() { const t = R(4, 40) * 50, p = pick([5, 10, 15, 20, 25, 30, 40, 60]); return W() ? { q: `The market is worth £${t} million. A firm's sales are £${m(t * p / 100)} million. Find its market share (%).`, ko: '회사의 매출을 시장 전체로 나누세요.', a: p, how: `${m(t * p / 100)} ÷ ${t} × 100 = ${p}%` } : { q: `A firm has ${p}% of a market worth £${t} million. Find its sales in £ million.`, ko: '전체에 비율을 곱하세요.', a: t * p / 100, how: `${t} × ${p / 100} = ${m(t * p / 100)}` }; },
  uGrow() { const a = R(4, 60) * 10, p = pick([-50, -30, -20, -10, 5, 10, 15, 20, 25, 30, 50, 100]), b = a * (1 + p / 100); return { q: `Sales change from £${a}k to £${m(b)}k. Calculate the percentage change.`, ko: '처음 값으로 나누세요. 줄면 음수예요.', a: p, how: `(${m(b)} − ${a}) ÷ ${a} × 100 = ${m(p)}%` }; }
});
}

;
/* 수학 기초 더하기 f13–f16, Technical로 가는 다리 tb1–tb5, Further로 가는 다리 fb1–fb6 */
{
const { F, M } = NG;
BU('math', [
{ id: 'f13', t: '단위와 어림', en: 'Units and rounding', gen: ['uLen', 'uArea', 'uSf'], pre: ['f3'], g: 'junit',
  b: ['큰 단위에서 작은 단위로 가면 수가 커져요. 1 m = 100 cm.', '넓이는 두 번, 부피는 세 번 곱해요. 1 m² = 10 000 cm².', '유효숫자는 0이 아닌 첫 숫자부터 세요.'],
  w: [['unit', '단위'], ['convert', '바꾸다, 환산하다'], ['significant figures (s.f.)', '유효숫자'], ['nearest', '가장 가까운'], ['estimate', '어림하다']], st: 'Give your answer to 3 significant figures.',
  L: [['같은 길이, 다른 숫자', ['책상 길이는 1.2 m이기도 하고 120 cm이기도 해요. 길이는 그대로인데 자의 눈금이 작아져서 숫자가 커진 거예요. <b>작은 단위로 갈 때는 곱하고, 큰 단위로 갈 때는 나눠요.</b>', '헷갈리면 답이 말이 되는지 보세요. 키 1.7 m를 0.017 cm라고 썼다면 거꾸로 한 거예요.']],
    ['넓이와 부피는 조심', ['한 변이 1 m인 정사각형을 cm로 재면 가로 100, 세로 100이에요. 넓이는 100 × 100 = 10 000 cm²예요. 100만 곱하면 틀려요.', '부피는 100 × 100 × 100 = 1 000 000 cm³예요. 과학에서 자주 나오는 실수예요.']],
    ['유효숫자', ['0.004572를 유효숫자 3자리로 쓰면 0.00457이에요. 앞의 0은 자리를 잡아 줄 뿐이라 세지 않아요. 38 470은 38 500이 돼요.', '시험지에 “3 s.f.”라고 적혀 있는데 안 맞추면 점수가 깎여요. 계산 중간에는 반올림하지 말고 <b>마지막에 한 번만</b> 하세요.']]],
  ex: [['Convert 0.35 km to cm.', '두 번에 나눠서', [['0.35 × 1000 = 350 m', 'km를 먼저 m로 바꿔요.'], ['350 × 100 = 35 000 cm', 'm를 cm로 바꿔요.']]], ['Round 0.060482 to 3 significant figures.', '유효숫자', [['6, 0, 4', '첫 유효숫자는 6이에요. 6 뒤의 0은 세요.'], ['0.0605', '다음 숫자가 8이라 4를 5로 올려요.']]]],
  miss: ['넓이를 바꿀 때 100만 곱하는 실수.', '소수점 아래 자리와 유효숫자를 섞는 실수.', '중간에 반올림해서 마지막 답이 어긋나는 실수.'],
  q: [['Which is the longest?', '가장 긴 것은?', ['0.5 km', '450 m', '4000 cm', '90 000 mm'], '모두 m로 바꾸면 500, 450, 40, 90이에요.'], ['3 m² is equal to…', '3 m²는?', ['30 000 cm²', '300 cm²', '3000 cm²', '3 000 000 cm²'], '3 × 100 × 100이에요.'], ['How many significant figures does 0.0340 have?', '0.0340의 유효숫자는 몇 자리?', ['3', '2', '4', '5'], '3, 4, 0이에요. 끝의 0은 일부러 쓴 것이라 세요.'], ['Which is a sensible height for a door?', '문의 높이로 알맞은 것은?', ['2 m', '2 cm', '20 m', '2 mm'], '답을 쓴 뒤 말이 되는지 보는 습관이에요.']],
  core: ['단위를 바꾸면 길이는 그대로이고 숫자만 바뀌어요. 눈금이 작아지면 숫자가 커져요.', [1, '1 m²가 왜 100 cm²가 아닐까요?', '가로도 100배, 세로도 100배라서 100 × 100 = 10 000배예요.']] },
{ id: 'f14', t: '함수 기호 읽기', en: 'Function notation', gen: ['uFn', 'uFnx'], pre: ['f5', 'f9'], g: 'func',
  b: ['f(x)는 “x를 넣으면 나오는 수”예요. f × x가 아니에요.', 'f(3)은 x 자리에 모두 3을 넣으라는 뜻이에요.', 'y = f(x)의 그래프에서 f(3)은 x = 3일 때의 높이예요.'],
  w: [['function', '함수'], ['input / output', '넣는 값 / 나오는 값'], ['notation', '표기'], ['graph of y = f(x)', 'y = f(x)의 그래프'], ['value', '값']], st: 'f(3) means the value of the function when x = 3.',
  L: [['자판기 생각하기', ['번호를 누르면 음료가 나오는 자판기예요. 번호가 x, 나온 음료가 f(x)예요. 같은 번호를 누르면 늘 같은 것이 나와요. 그게 <b>함수</b>예요.', '이름은 f가 아니어도 돼요. 시간에 따른 높이라면 h(t)라고 써요.']],
    ['넣는 법', [M('f(x) = x² − 4x, f(−2) = (−2)² − 4(−2) = 12'), 'x가 있던 자리마다 괄호를 치고 넣으세요. 음수를 넣을 때 괄호가 없으면 거의 틀려요.', 'f(a + 1)처럼 식을 넣으라고 해도 똑같아요. x 자리에 (a + 1)을 통째로 넣어요.']],
    ['거꾸로 묻기', ['“f(x) = 10일 때 x를 구하라”는 나온 음료를 보고 번호를 맞히는 문제예요. 이번에는 넣는 게 아니라 <b>방정식을 풀어요</b>.', 'f(10)과 f(x) = 10은 전혀 다른 말이에요. 어느 쪽이 주어졌는지 먼저 보세요.']]],
  ex: [['f(x) = 2x² + 3x − 1. Find f(−2).', '음수 넣기', [['2(−2)² + 3(−2) − 1', '괄호를 치고 넣어요.'], ['8 − 6 − 1 = 1', '제곱부터 계산해요.']]], ['f(x) = 5x − 3. Solve f(x) = 17.', '거꾸로', [['5x − 3 = 17', '나온 값이 17이에요.'], ['x = 4', '20을 5로 나눠요.']]]],
  miss: ['f(x)를 f 곱하기 x로 읽는 실수.', '음수를 넣을 때 괄호를 빼는 실수.', 'f(5)와 f(x) = 5를 헷갈리는 실수.'],
  q: [['f(x) = x² + 1. What is f(3)?', 'f(3)은?', ['10', '7', '9', '16'], '3² + 1이에요.'], ['On a graph, f(2) is…', '그래프에서 f(2)는?', ['the height at x = 2', 'the slope at x = 2', 'the point where y = 2', 'two times f'], 'x = 2에서 위로 올라가 읽은 높이예요.'], ['f(x) = 3x. Which is f(a + 2)?', 'f(a + 2)는?', ['3a + 6', '3a + 2', 'a + 6', '3a'], 'x 자리에 (a + 2)를 통째로 넣어요.'], ['h(t) is the height of a ball after t seconds. h(0) means…', 'h(0)의 뜻은?', ['the height at the start', 'the time when the height is 0', 'the greatest height', 'the speed'], 't = 0, 곧 시작할 때의 높이예요.']],
  core: ['f(x)는 넣으면 나오는 기계예요. 괄호 안이 넣는 것, 전체가 나온 것이에요.', [2, 'f(4)와 f(x) = 4는 어떻게 다를까요?', 'f(4)는 4를 넣은 결과이고, f(x) = 4는 결과가 4가 되는 x를 찾으라는 말이에요.']] },
{ id: 'f15', t: '표와 그래프 읽기', en: 'Reading tables and graphs', gen: ['uTab', 'uRate'], pre: ['f9'], g: 'jread',
  b: ['그래프를 보면 축의 이름, 단위, 눈금 한 칸의 크기부터 읽어요.', '전체 흐름을 먼저, 숫자는 그다음에 말해요.', '가파를수록 빨리 변하는 거예요.'],
  w: [['axis / axes', '축'], ['scale', '눈금'], ['trend', '흐름, 추세'], ['level off', '평평해지다'], ['constant', '일정한'], ['steep', '가파른']], st: 'The graph shows a steady increase.',
  L: [['처음 10초에 볼 것', ['제목, 가로축, 세로축, 단위, 눈금 한 칸이 얼마인지. 이 다섯 가지를 보기 전에는 답을 쓰지 마세요.', '세로축이 0에서 시작하지 않는 그래프는 작은 차이를 크게 보이게 해요. 시험에도, 뉴스에도 자주 나와요.']],
    ['말로 옮기기', ['“처음에는 빠르게 늘다가 60부터는 거의 그대로예요.” 이렇게 <b>흐름 + 바뀌는 곳 + 숫자</b>로 말해요.', '영어로는 It increases rapidly at first, then levels off at about 60. 이 문장 하나를 경제, 생물, 화학에서 다 쓸 수 있어요.']],
    ['변화의 빠르기', ['두 점을 골라 세로 차이를 가로 차이로 나누면 한 칸마다 얼마씩 변하는지 나와요. 이것이 기울기예요.', '단위도 나눠서 써요. 세로가 원, 가로가 일이면 하루에 몇 원이에요.']]],
  ex: [['A plant grows from 4 cm to 19 cm in 5 days. Find the mean growth per day.', '하루에 얼마씩', [['19 − 4 = 15 cm', '세로 차이.'], ['15 ÷ 5 = 3 cm per day', '가로 차이로 나눠요.']]], ['Describe the graph: sales 20, 40, 60, 62, 63.', '말로 옮기기', [['Sales rise quickly from 20 to 60,', '흐름과 숫자.'], ['then level off at about 63.', '바뀌는 곳.']]]],
  miss: ['눈금 한 칸을 1로 넘겨짚는 실수.', '숫자만 줄줄이 옮기고 흐름을 안 쓰는 실수.', '가파른 것과 높은 것을 헷갈리는 실수.'],
  q: [['A flat line on a graph means…', '평평한 선은?', ['no change', 'fast change', 'a mistake', 'the value is zero'], '값이 그대로라는 뜻이에요. 0이라는 뜻은 아니에요.'], ['Which sentence describes a trend?', '흐름을 말한 문장은?', ['Prices rose steadily.', 'The price is £4.', 'The axis is y.', 'There are five points.'], '시간에 따라 어떻게 변했는지가 흐름이에요.'], ['5 small squares represent 10 units. One square is…', '다섯 칸이 10이면 한 칸은?', ['2', '5', '10', '0.5'], '10 ÷ 5예요.'], ['The steepest part of a graph shows…', '가장 가파른 곳은?', ['the fastest change', 'the highest value', 'the end', 'the mean'], '높이가 아니라 변하는 빠르기예요.']],
  core: ['그래프는 이야기예요. 축을 읽고, 흐름을 말하고, 숫자로 받쳐요.', [0, '세로축이 0이 아니라 90에서 시작하면 어떤 착각이 생길까요?', '작은 차이가 몇 배나 되는 것처럼 보여요.']] },
{ id: 'f16', t: '부등식과 수직선', en: 'Inequalities on a number line', gen: ['uIneq', 'uIneqN'], pre: ['f7'], g: 'jineq',
  b: ['푸는 법은 방정식과 같아요.', '음수로 곱하거나 나눌 때만 부등호가 뒤집혀요.', '≥와 ≤는 그 수도 넣고(●), &gt;와 &lt;는 빼요(○).'],
  w: [['inequality', '부등식'], ['greater than / less than', '보다 크다 / 작다'], ['at least', '적어도 (≥)'], ['at most', '많아야 (≤)'], ['integer', '정수']], st: 'Reverse the inequality sign when you divide by a negative number.',
  L: [['답이 하나가 아니에요', ['x = 3은 점 하나지만 x &gt; 3은 3보다 큰 모든 수예요. 그래서 답이 <b>범위</b>예요.', '“적어도 18살”은 18살도 되니까 ≥ 18이에요. at least를 “적다”로 읽으면 거꾸로 써요.']],
    ['뒤집히는 때', ['2 &lt; 5는 맞아요. 양쪽에 −1을 곱하면 −2와 −5인데, −2가 더 커요. 그래서 −2 &gt; −5로 뒤집혀요.', '더하거나 빼는 것, 양수로 곱하는 것은 그대로예요. <b>음수로 곱하거나 나눌 때만</b> 뒤집어요.']],
    ['수직선에 그리기', ['그 수가 들어가면 속을 채운 점, 안 들어가면 빈 점을 찍고 방향으로 화살표를 그어요.', '−2 &lt; x ≤ 3처럼 양쪽이 막히면 두 점을 선으로 이어요.']]],
  ex: [['Solve 7 − 2x ≤ 13.', '뒤집기', [['−2x ≤ 6', '양쪽에서 7을 빼요.'], ['x ≥ −3', '−2로 나누면서 뒤집어요.']]], ['List the integers that satisfy −2 &lt; x ≤ 2.', '정수 고르기', [['−1, 0, 1, 2', '−2는 빠지고 2는 들어가요.']]]],
  miss: ['음수로 나누고 부등호를 그대로 두는 실수.', '빼기를 했는데 뒤집는 실수.', 'at least를 ≤로 쓰는 실수.'],
  q: [['Solve −3x &gt; 12.', '풀면?', ['x &lt; −4', 'x &gt; −4', 'x &lt; 4', 'x &gt; 4'], '−3으로 나누면서 뒤집어요.'], ['“At most 5” means…', 'at most 5는?', ['x ≤ 5', 'x ≥ 5', 'x &lt; 5', 'x &gt; 5'], '많아야 5니까 5도 들어가요.'], ['Which number satisfies x ≥ 4?', 'x ≥ 4에 맞는 수는?', ['4', '3.9', '−4', '0'], '4도 들어가요.'], ['Solve x + 7 &lt; 2.', '풀면?', ['x &lt; −5', 'x &gt; −5', 'x &lt; 9', 'x &lt; 5'], '7을 빼는 것은 뒤집지 않아요.']],
  core: ['부등식의 답은 점이 아니라 길이에요. 음수로 곱하거나 나눌 때만 방향이 바뀌어요.', [1, '왜 음수를 곱하면 뒤집힐까요?', '수직선에서 0을 중심으로 좌우가 뒤바뀌기 때문이에요. 오른쪽에 있던 큰 수가 더 왼쪽으로 가요.']] }]);
BU('tech', [
{ id: 'tb1', t: '문자가 든 분수', en: 'Algebraic fractions', gen: ['uAlgF', 'uAlgE'], pre: ['f2', 'f10'], g: 'fracbar',
  b: ['숫자 분수와 규칙이 똑같아요. 더할 때는 분모를 맞춰요.', '약분은 곱으로 묶인 것끼리만 돼요.', '방정식이면 분모를 양쪽에 곱해 없애요.'],
  w: [['algebraic fraction', '문자가 든 분수'], ['lowest common denominator', '최소공통분모'], ['cancel', '약분하다'], ['factor', '인수'], ['single fraction', '하나의 분수']], st: 'Factorise first, then cancel the common factor.',
  L: [['더하기', [M(`${F(2, 'x')} + ${F(3, 'x + 1')} = ${F('2(x + 1) + 3x', 'x(x + 1)')}`), '1/2 + 1/3에서 6으로 맞췄듯이 두 분모를 곱한 것으로 맞춰요. 위에도 같은 것을 곱해야 값이 안 변해요.']],
    ['약분', ['x² + 5x + 6을 x + 2로 나누면, 위를 (x + 2)(x + 3)으로 묶어서 x + 3이 돼요.', '(x + 6)/6에서 6을 지우면 안 돼요. 더하기로 붙어 있는 것은 약분할 수 없어요. x = 6을 넣어 보면 2인데, 지우면 엉뚱한 값이 나와요.']],
    ['어디에 쓰일까', ['Technical 1학기의 <b>부분분수</b>가 이 과정을 거꾸로 가는 거예요. 더하는 법을 알아야 쪼갤 수 있어요. 적분에서도 계속 나와요.']]],
  ex: [[`Write ${F(3, 'x')} − ${F(1, 'x + 2')} as a single fraction.`, '하나로', [[F('3(x + 2) − x', 'x(x + 2)'), '분모를 맞춰요.'], [F('2x + 6', 'x(x + 2)'), '분자를 정리해요.']]], [`Solve ${F('x + 1', 3)} = 5.`, '분모 없애기', [['x + 1 = 15', '양쪽에 3을 곱해요.'], ['x = 14', '1을 빼요.']]]],
  miss: ['더하기로 붙은 것을 약분하는 실수.', '분자끼리, 분모끼리 그냥 더하는 실수.', '빼기에서 뒤 분자의 부호를 하나만 바꾸는 실수.'],
  q: [[`Simplify ${F('x² − 9', 'x − 3')}.`, '간단히 하면?', ['x + 3', 'x − 3', 'x² − 3', 'x − 9'], '위가 (x − 3)(x + 3)이에요.'], [`${F(1, 'x')} + ${F(1, 'y')} = ?`, '더하면?', [F('x + y', 'xy'), F(2, 'x + y'), F(1, 'x + y'), F(2, 'xy')], '공통분모가 xy예요.'], ['Which can be simplified by cancelling?', '약분할 수 있는 것은?', [F('4(x + 1)', '2(x + 1)'), F('x + 4', 4), F('x + 1', 'x'), F('x² + 1', 'x')], '곱으로 묶여 있어야 해요.'], ['x cannot be 2 in…', 'x = 2를 넣을 수 없는 것은?', [F(5, 'x − 2'), F('x − 2', 5), F(5, 'x + 2'), 'x − 2'], '분모가 0이 돼요.']],
  core: ['문자가 있어도 분수는 분수예요. 더하려면 맞추고, 지우려면 묶어요.', [1, '(x + 6)/6은 왜 x가 아닐까요?', 'x/6 + 1이기 때문이에요. 6이 분자 전체에 곱해져 있지 않아요.']] },
{ id: 'tb2', t: '완전제곱식', en: 'Completing the square', gen: ['uCsq', 'uMinv'], pre: ['f10'], g: 'quad',
  b: ['x² + 6x를 보면 6의 절반 3을 써서 (x + 3)² − 9로 바꿔요.', '(x + p)² + q의 꼭짓점은 (−p, q)예요.', '제곱은 0보다 작을 수 없어서 q가 최솟값이에요.'],
  w: [['complete the square', '완전제곱식으로 만들다'], ['vertex / turning point', '꼭짓점'], ['minimum value', '최솟값'], ['perfect square', '완전제곱'], ['line of symmetry', '대칭축']], st: 'The minimum value occurs when the bracket is zero.',
  L: [['모자란 조각 채우기', ['x² + 6x를 정사각형으로 만들려면 6x를 3x와 3x로 나눠 두 옆에 붙여요. 귀퉁이에 3 × 3 = 9가 모자라요. 9를 더했다가 다시 빼면 값이 그대로예요.', M('x² + 6x = (x + 3)² − 9')]],
    ['꼭짓점 읽기', [M('x² + 6x + 11 = (x + 3)² + 2'), '(x + 3)²은 아무리 작아도 0이에요. x = −3일 때 전체가 가장 작은 2가 돼요. 미분을 몰라도 최솟값이 나와요.']],
    ['어디에 쓰일까', ['원의 중심 찾기, 근의 공식이 나오는 까닭, 나중의 적분까지 계속 써요. 앞에 수가 붙어 있으면 먼저 묶어 내요. 2x² + 12x = 2(x² + 6x)처럼요.']]],
  ex: [['Write x² − 8x + 5 in the form (x + p)² + q.', '바꾸기', [['(x − 4)² − 16 + 5', '−8의 절반은 −4. 16을 빼요.'], ['(x − 4)² − 11', '정리.']]], ['Find the minimum value of x² + 4x + 9.', '최솟값', [['(x + 2)² + 5', '완전제곱식.'], ['minimum 5, at x = −2', '제곱이 0일 때예요.']]]],
  miss: ['절반의 제곱을 빼는 것을 잊는 실수.', '꼭짓점의 x를 p로 쓰는 실수. 부호가 반대예요.', 'x² 앞의 수를 안 묶고 시작하는 실수.'],
  q: [['x² + 10x = (x + 5)² − ?', '빈칸은?', ['25', '10', '5', '100'], '5²을 빼요.'], ['The turning point of (x − 2)² + 7 is…', '꼭짓점은?', ['(2, 7)', '(−2, 7)', '(2, −7)', '(7, 2)'], '괄호가 0이 되는 x예요.'], ['The minimum value of (x + 1)² − 4 is…', '최솟값은?', ['−4', '4', '−1', '1'], '제곱이 0일 때예요.'], ['The line of symmetry of (x − 6)² + 1 is…', '대칭축은?', ['x = 6', 'x = −6', 'y = 1', 'x = 1'], '꼭짓점을 지나는 세로선이에요.']],
  core: ['제곱 하나로 몰아 두면 가장 작은 때가 눈에 보여요.', [1, '(x + 3)² + 2의 최솟값이 왜 2일까요?', '제곱은 0 이상이고 x = −3일 때 0이 되기 때문이에요.']] },
{ id: 'tb3', t: '삼각비에서 삼각함수로', en: 'From triangles to trig functions', gen: ['uTrE', 'uTrS'], pre: ['f11'], g: 'ucircle',
  b: ['직각삼각형: sin은 마주 보는 변, cos은 이웃한 변을 빗변으로 나눠요.', '90°가 넘으면 단위원 위 점의 좌표로 생각해요. (cos θ, sin θ)', '30°, 45°, 60°의 값은 외워 두면 편해요.'],
  w: [['hypotenuse', '빗변'], ['opposite / adjacent', '마주 보는 / 이웃한'], ['unit circle', '단위원 (반지름 1인 원)'], ['angle', '각'], ['exact value', '정확한 값']], st: 'On the unit circle, the coordinates are (cos θ, sin θ).',
  L: [['삼각형에서', ['기울기 30°인 사다리의 길이가 4 m면 높이는 4 sin 30° = 2 m예요. 빗변에 sin을 곱하면 높이, cos을 곱하면 바닥 길이예요.']],
    ['삼각형을 벗어나기', ['120°인 직각삼각형은 없어요. 그래서 반지름 1인 원 위를 걷는 점으로 바꿔 생각해요. <b>가로가 cos, 세로가 sin</b>이에요. 120°면 왼쪽 위에 있으니까 cos은 음수, sin은 양수예요.', '한 바퀴 돌면 제자리라서 값이 360°마다 되풀이돼요. 물결 모양 그래프가 여기서 나와요.']],
    ['외울 값', ['sin 30° = ½, sin 45° = √2/2, sin 60° = √3/2. cos은 거꾸로예요. tan 45° = 1.', '정삼각형을 반으로 자른 그림과 정사각형을 대각선으로 자른 그림을 그리면 외우지 않아도 나와요.']]],
  ex: [['A ramp is 6 m long at 25° to the ground. Find its height.', '삼각비', [['height = 6 sin 25°', '빗변에 sin.'], ['= 2.54 m', '계산기가 DEG인지 확인해요.']]], ['Is cos 200° positive or negative?', '단위원', [['200°는 왼쪽 아래', '180°를 조금 지났어요.'], ['negative', '가로가 왼쪽이라 음수예요.']]]],
  miss: ['계산기가 라디안(RAD)인데 도로 계산하는 실수.', 'sin과 cos의 변을 바꾸는 실수.', '90°가 넘어도 모두 양수라고 보는 실수.'],
  q: [['sin 30° = ?', '값은?', ['½', '√3/2', '1', '√2/2'], '정삼각형의 절반을 그려 보세요.'], ['On the unit circle, sin θ is…', '단위원에서 sin θ는?', ['the y-coordinate', 'the x-coordinate', 'the radius', 'the gradient'], '높이예요.'], ['cos 90° = ?', '값은?', ['0', '1', '−1', '½'], '맨 위에 있어서 가로가 0이에요.'], ['sin 400° equals…', 'sin 400°와 같은 것은?', ['sin 40°', 'sin 80°', '−sin 40°', 'cos 40°'], '한 바퀴 360°를 빼요.']],
  core: ['삼각비는 삼각형 안에서, 삼각함수는 원 위에서 사는 같은 값이에요.', [1, 'cos 120°가 왜 음수일까요?', '단위원에서 120°의 점이 왼쪽에 있어서 가로 좌표가 음수예요.']] },
{ id: 'tb4', t: '지수와 로그 준비', en: 'Getting ready for logarithms', gen: ['uIdx', 'uLogv'], pre: ['f4'], g: 'explog',
  b: ['곱하면 더하고, 나누면 빼고, 거듭하면 곱해요. 모두 지수 이야기예요.', '음수 지수는 뒤집기, 분수 지수는 루트예요.', '로그는 “몇 번 곱했나?”라는 질문이에요. log₂ 8 = 3.'],
  w: [['index / indices', '지수'], ['base', '밑'], ['logarithm', '로그'], ['negative index', '음의 지수'], ['reciprocal', '역수']], st: 'log₂ 8 = 3 because 2 to the power 3 is 8.',
  L: [['규칙이 나오는 까닭', ['x² × x³은 (x·x)(x·x·x)라서 x⁵예요. 외우기 전에 한 번 펼쳐 써 보세요.', 'x³ ÷ x³은 1이고 지수를 빼면 0이에요. 그래서 x⁰ = 1이에요. 하나 더 나누면 x⁻¹ = 1/x이고요.']],
    ['루트도 지수', ['x<sup>½</sup>을 두 번 곱하면 x가 돼요. 그래서 x<sup>½</sup> = √x예요.', '8의 ⅔제곱은 세제곱근을 먼저 구하고 제곱해요. 2² = 4예요.']],
    ['로그는 질문이에요', ['2를 몇 번 곱하면 32일까요? 5번이죠. 이걸 log₂ 32 = 5라고 써요. <b>로그의 답은 언제나 지수</b>예요.', '로그가 어렵게 보이면 “밑의 몇 제곱?”이라고 소리 내어 읽으세요.']]],
  ex: [['Simplify x⁵ × x⁻² ÷ x.', '지수 정리', [['5 + (−2) − 1 = 2', '지수끼리 계산해요. x는 x¹이에요.'], ['x²', '답.']]], ['Find log₃ 81.', '질문으로 읽기', [['3 × 3 × 3 × 3 = 81', '네 번 곱했어요.'], ['4', '답은 지수예요.']]]],
  miss: ['x² + x³을 x⁵로 쓰는 실수. 더하기에는 규칙이 없어요.', 'x⁻²을 음수라고 보는 실수. 1/x²이에요.', 'log₂ 8을 8 ÷ 2로 계산하는 실수.'],
  q: [['x⁻³ = ?', '같은 것은?', ['1/x³', '−x³', '−3x', 'x³'], '뒤집기예요.'], ['log₅ 25 = ?', '값은?', ['2', '5', '125', '20'], '5를 두 번 곱해요.'], ['Which can be simplified using index laws?', '지수법칙을 쓸 수 있는 것은?', ['x² × x⁵', 'x² + x⁵', 'x⁵ − x²', '2ˣ + 3ˣ'], '곱셈과 나눗셈에만 써요.'], ['16 to the power ½ = ?', '16의 ½제곱은?', ['4', '8', '32', '256'], '제곱근이에요.']],
  core: ['지수는 곱한 횟수예요. 로그는 그 횟수를 묻는 말이에요.', [0, 'x⁰이 왜 1일까요?', '같은 것끼리 나누면 1인데, 지수를 빼면 0이 되기 때문이에요.']] },
{ id: 'tb5', t: '미분과 적분 맛보기', en: 'A first look at calculus', gen: ['uDif', 'uInt'], pre: ['f9', 'f14'], g: 'tan',
  b: ['미분은 한 점에서의 기울기를 구하는 거예요. 얼마나 빨리 변하나.', 'xⁿ을 미분하면 n을 앞으로 내리고 지수를 하나 빼요.', '적분은 거꾸로예요. 쌓인 양, 곧 넓이를 구해요.'],
  w: [['differentiate', '미분하다'], ['integrate', '적분하다'], ['derivative', '도함수'], ['rate of change', '변화율'], ['area under a curve', '곡선 아래의 넓이']], st: 'The derivative gives the gradient at any point.',
  L: [['속도계와 거리계', ['차의 속도계가 미분, 주행거리계가 적분이에요. 거리에서 속도를 알아내면 미분, 속도를 쌓아 거리를 알아내면 적분이에요. 서로 거꾸로예요.']],
    ['규칙 하나면 시작', [M(`y = 4x³, ${F('dy', 'dx')} = 12x²`), '지수 3을 앞에 곱하고 지수를 2로 낮춰요. 5x는 5가 되고 상수는 사라져요. 가만히 있는 수는 변하지 않으니까요.']],
    ['거꾸로 가기', ['12x²을 적분하면 4x³ + c예요. 지수를 하나 올리고 그 수로 나눠요. 사라진 상수를 모르니까 + c를 꼭 써요.', '끝값이 주어지면 넣어서 빼요. 그 값이 넓이예요. Technical은 여기서 시작해 훨씬 멀리 가요. 이 두 규칙은 눈 감고도 되게 하세요.']]],
  ex: [['Find the gradient of y = x² − 3x at x = 5.', '기울기', [[`${F('dy', 'dx')} = 2x − 3`, '항마다 미분.'], ['2(5) − 3 = 7', 'x를 넣어요.']]], ['Find ∫<sub>0</sub><sup>2</sup> 6x² dx.', '넓이', [['[2x³]', '지수를 올리고 나눠요.'], ['16 − 0 = 16', '끝값을 넣어 빼요.']]]],
  miss: ['미분하지 않고 원래 식에 x를 넣어 기울기라고 하는 실수.', '적분에서 지수를 올리고 나누는 것을 잊는 실수.', '+ c를 빠뜨리는 실수.'],
  q: [['Differentiate x⁴.', '미분하면?', ['4x³', 'x³', '4x⁴', 'x⁵/5'], '지수를 내리고 하나 빼요.'], ['The derivative of 7 is…', '7을 미분하면?', ['0', '7', '1', '7x'], '상수는 변하지 않아요.'], ['Integrate 2x.', '적분하면?', ['x² + c', '2x² + c', '2 + c', 'x + c'], '미분해서 2x가 되는 것이에요.'], ['Speed is the derivative of…', '속도는 무엇을 미분한 것?', ['distance', 'time', 'acceleration', 'mass'], '거리가 얼마나 빨리 변하나예요.']],
  core: ['미분은 지금의 빠르기, 적분은 쌓인 양이에요.', [1, '상수를 미분하면 왜 0일까요?', '높이가 그대로인 평평한 선이라 기울기가 0이에요.']] }]);
BU('fm', [
{ id: 'fb1', t: '판별식에서 i까지', en: 'From the discriminant to i', gen: ['uDis', 'uIpow'], g: 'quad',
  b: ['b² − 4ac가 음수면 실수인 근이 없어요.', '그래서 √(−1)에 i라는 이름을 붙였어요. i² = −1.', '√(−9) = 3i예요.'],
  w: [['discriminant', '판별식'], ['real root', '실근'], ['imaginary number', '허수'], ['complex number', '복소수'], ['quadratic equation', '이차방정식']], st: 'If the discriminant is negative, there are no real roots.',
  L: [['막히는 곳', ['x² + 4 = 0을 풀면 x² = −4예요. 제곱해서 음수가 되는 수는 수직선에 없어요. 그래프도 축에 닿지 않아요.']],
    ['새 수 만들기', ['음수도 처음에는 “없는 수”였어요. 빚을 적으려고 만들었죠. 마찬가지로 제곱해서 −1이 되는 수를 <b>i</b>라고 정했어요. 그러면 x = ±2i예요.', '이름이 “허수”라서 가짜 같지만 전기 회로와 파동을 계산할 때 실제로 써요.']],
    ['근의 공식 그대로', [M(`x² − 4x + 13 = 0, x = ${F('4 ± √(−36)', 2)} = 2 ± 3i`), '공식은 똑같고 마지막에 √(−36)을 6i로 쓰기만 하면 돼요. 두 근이 2 + 3i, 2 − 3i로 짝을 이뤄요. 이 짝을 켤레라고 해요.']]],
  ex: [['Solve x² + 25 = 0.', '간단한 것부터', [['x² = −25', '옮겨요.'], ['x = ±5i', '√25 = 5에 i를 붙여요.']]], ['Solve x² + 2x + 5 = 0.', '근의 공식', [['4 − 20 = −16', '판별식.'], [`x = ${F('−2 ± 4i', 2)} = −1 ± 2i`, '둘 다 2로 나눠요.']]]],
  miss: ['i²을 1로 쓰는 실수. −1이에요.', '√(−16) = −4라고 쓰는 실수.', '근의 공식에서 실수 부분만 2로 나누는 실수.'],
  q: [['i² = ?', '값은?', ['−1', '1', 'i', '0'], '정한 약속이에요.'], ['√(−49) = ?', '값은?', ['7i', '−7', '49i', '7'], '√49에 i를 붙여요.'], ['A quadratic with discriminant −20 has…', '판별식이 −20이면?', ['two complex roots', 'one real root', 'two real roots', 'no roots at all'], '실근은 없지만 복소수인 근이 둘 있어요.'], ['One root of a real quadratic is 3 + 2i. The other is…', '한 근이 3 + 2i면 다른 근은?', ['3 − 2i', '−3 + 2i', '−3 − 2i', '2 + 3i'], '계수가 실수면 켤레로 짝을 이뤄요.']],
  core: ['풀리지 않던 방정식을 풀려고 새 수에 이름을 붙인 거예요.', [2, '복소수 근은 왜 짝으로 나올까요?', '근의 공식에 ±가 있어서 +i와 −i가 함께 나와요.']] },
{ id: 'fb2', t: '연립방정식 다시 보기', en: 'Simultaneous equations', gen: ['uSim'], g: 'hsys',
  b: ['한 문자를 없애면 하나짜리 방정식이 돼요.', '두 직선이 만나는 점이 답이에요.', '나란하면 답이 없어요. 행렬에서 다시 만나요.'],
  w: [['simultaneous equations', '연립방정식'], ['eliminate', '없애다, 소거하다'], ['variable', '변수'], ['intersection', '교점'], ['parallel', '나란한']], st: 'Eliminate one variable, then substitute back.',
  L: [['없애기', ['2x + 3y = 12와 2x − y = 4는 빼면 x가 사라져 4y = 8이에요. 계수가 다르면 한쪽에 수를 곱해 맞춘 다음 더하거나 빼요.']],
    ['그림으로 보면', ['식 하나가 직선 하나예요. 답은 두 직선이 만나는 점의 좌표예요. 나란하면 안 만나고, 겹치면 끝없이 만나요.']],
    ['행렬로 가는 길', ['계수만 네모 칸에 적으면 행렬이에요. 식이 셋, 문자가 셋이 되면 손으로 없애기가 번거로워져서 행렬을 써요. “답이 하나인가?”는 <b>행렬식이 0인가?</b>라는 질문으로 바뀌어요.']]],
  ex: [['Solve 3x + 2y = 16 and x − 2y = 0.', '더해서 없애기', [['4x = 16, x = 4', '더하면 y가 사라져요.'], ['y = 2', '넣어서 구해요.']]], ['Solve 2x + 3y = 7 and 3x − y = 5.', '맞춰서 없애기', [['9x − 3y = 15', '둘째 식에 3을 곱해요.'], ['11x = 22, x = 2, y = 1', '더해요.']]]],
  miss: ['뺄 때 음수의 부호를 놓치는 실수.', 'x만 구하고 y를 안 쓰는 실수.', '한쪽 항에만 수를 곱하는 실수.'],
  q: [['x + y = 10 and x − y = 4. x = ?', 'x는?', ['7', '3', '6', '14'], '더하면 2x = 14예요.'], ['Two different parallel lines have…', '나란한 두 직선은?', ['no solution', 'one solution', 'two solutions', 'infinitely many solutions'], '만나지 않아요.'], ['To eliminate y from 2x + y = 5 and x + 3y = 5, multiply the first by…', 'y를 없애려면 첫 식에 무엇을 곱할까요?', ['3', '2', '5', '1'], 'y의 계수를 3으로 맞춰요.'], ['The solution of two equations is…', '연립방정식의 답은?', ['the point where the lines meet', 'the gradient', 'the y-intercept', 'the area'], '두 식이 모두 맞는 점이에요.']],
  core: ['식 하나는 선 하나, 답은 만나는 곳이에요.', [1, '답이 없는 경우를 그림으로 말하면?', '기울기가 같은 나란한 두 직선이라 만나지 않아요.']] },
{ id: 'fb3', t: '벡터 첫걸음', en: 'First steps with vectors', gen: ['uVadd', 'uVlen'], g: 'gvec',
  b: ['벡터는 “어느 쪽으로 얼마나”예요. 방향과 크기가 있어요.', '더할 때는 같은 자리끼리 더해요.', '크기는 피타고라스로 구해요.'],
  w: [['vector', '벡터'], ['scalar', '스칼라 (크기만 있는 수)'], ['magnitude', '크기'], ['direction', '방향'], ['component', '성분']], st: 'A vector has both magnitude and direction.',
  L: [['길 안내', ['“오른쪽으로 3, 위로 4”가 벡터 (3, 4)예요. 어디서 출발하든 같은 벡터예요. 온도나 질량처럼 방향이 없는 것은 스칼라예요.']],
    ['더하고 늘리기', ['(3, 4) 다음에 (2, −1)을 가면 (5, 3)만큼 간 거예요. 2배 하면 같은 방향으로 두 배 멀리, −1배 하면 거꾸로 가요.', 'A에서 B로 가는 벡터는 <b>도착 − 출발</b>이에요.']],
    ['길이', [M('|(3, 4)| = √(3² + 4²) = 5'), '숫자가 셋인 3차원에서도 하나 더 넣기만 하면 돼요. Further의 직선, 평면, 외적이 모두 여기서 출발해요.']]],
  ex: [['A(1, 2), B(7, 10). Find the vector from A to B and its length.', '도착 − 출발', [['(6, 8)', '같은 자리끼리 빼요.'], ['√(36 + 64) = 10', '크기.']]], ['a = (2, −1), b = (0, 3). Find 3a − b.', '계산', [['(6, −3) − (0, 3)', '먼저 3배.'], ['(6, −6)', '빼요.']]]],
  miss: ['출발 − 도착으로 거꾸로 빼는 실수.', '크기를 3 + 4 = 7로 더하는 실수.', '점과 벡터를 섞어 쓰는 실수.'],
  q: [['Which is a vector?', '벡터는?', ['velocity', 'temperature', 'mass', 'time'], '방향이 있어요.'], ['(2, 5) + (−1, 3) = ?', '더하면?', ['(1, 8)', '(3, 8)', '(1, 2)', '(−2, 15)'], '같은 자리끼리 더해요.'], ['|(5, 12)| = ?', '크기는?', ['13', '17', '7', '60'], '√(25 + 144)예요.'], ['−2a points…', '−2a의 방향은?', ['the opposite way to a', 'the same way as a', 'at 90° to a', 'nowhere'], '음수를 곱하면 거꾸로예요.']],
  core: ['벡터는 이동이에요. 이동을 잇는 것이 더하기예요.', [1, '왜 도착에서 출발을 뺄까요?', '출발점에 이동을 더하면 도착점이 되니까, 이동 = 도착 − 출발이에요.']] },
{ id: 'fb4', t: '지수와 e', en: 'Exponentials and e', gen: ['uIdx', 'uLogv'], g: 'explog',
  b: ['지수법칙이 손에 붙어야 쌍곡선함수를 할 수 있어요.', 'e는 약 2.718. eˣ은 미분해도 eˣ이에요.', 'ln은 e의 로그예요. ln과 e는 서로를 되돌려요.'],
  w: [['exponential function', '지수함수'], ['natural logarithm', '자연로그'], ['inverse', '역함수'], ['index laws', '지수법칙'], ['growth / decay', '늘어남 / 줄어듦']], st: 'ln x is the inverse of the exponential function.',
  L: [['지수법칙 다시', ['eˣ × e²ˣ = e³ˣ, (eˣ)² = e²ˣ, e⁻ˣ = 1/eˣ. Further에서 sinh와 cosh를 다룰 때 이 세 줄만 있으면 돼요.']],
    ['e는 어디서 왔을까', ['1년에 100% 이자를 한 번 주면 2배, 달마다 나눠 주면 약 2.61배, 순간마다 주면 2.718…배예요. 끝없이 잘게 나눈 끝에 나오는 수가 e예요.', '그래서 “지금 있는 만큼 빨리 늘어나는 것”은 모두 e의 거듭제곱으로 써요.']],
    ['ln으로 되돌리기', ['eˣ = 5라면 x = ln 5예요. e의 몇 제곱이 5냐는 질문에 답한 거예요. ln(ab) = ln a + ln b도 지수법칙을 거꾸로 읽은 거예요.']]],
  ex: [['Expand (eˣ + e⁻ˣ)².', '자주 나오는 꼴', [['e²ˣ + 2eˣe⁻ˣ + e⁻²ˣ', '펼쳐요.'], ['e²ˣ + 2 + e⁻²ˣ', 'eˣe⁻ˣ = e⁰ = 1이에요.']]], ['Solve e²ˣ = 9.', '로그로', [['2x = ln 9', '양쪽에 ln.'], ['x = ½ ln 9 = ln 3', '정리하면 깔끔해요.']]]],
  miss: ['eˣ × e⁻ˣ을 0이라고 쓰는 실수. 1이에요.', 'ln(a + b)를 ln a + ln b로 나누는 실수.', '(eˣ)²의 지수를 x²으로 쓰는 실수. 2x예요.'],
  q: [['eˣ × e⁻ˣ = ?', '값은?', ['1', '0', 'e', 'e²ˣ'], '지수를 더하면 0이에요.'], ['ln e = ?', '값은?', ['1', 'e', '0', '2.718'], 'e의 1제곱이 e예요.'], ['The derivative of eˣ is…', 'eˣ을 미분하면?', ['eˣ', 'ln x', '1/x', 'e'], '자기 자신이에요.'], ['ln 6 = ?', '같은 것은?', ['ln 2 + ln 3', 'ln 2 × ln 3', 'ln 8 − 2', '6e'], '곱은 더하기가 돼요.']],
  core: ['e는 끝없이 잘게 나눈 성장이 도착하는 수예요.', [0, 'eˣ × e⁻ˣ은 왜 1일까요?', '지수를 더하면 0이고 e⁰ = 1이기 때문이에요.']] },
{ id: 'fb5', t: '미분과 적분 도구 상자', en: 'A calculus toolbox', gen: ['uDif', 'uInt'], g: 'tan',
  b: ['xⁿ, eˣ, ln x, sin x, cos x의 미분을 바로 말할 수 있어야 해요.', '합성함수는 겉을 미분하고 속을 미분한 것을 곱해요.', '적분은 “무엇을 미분하면 이게 될까?”예요.'],
  w: [['chain rule', '합성함수의 미분법'], ['product rule', '곱의 미분법'], ['standard integral', '기본 적분'], ['constant of integration', '적분 상수'], ['limits', '끝값, 극한']], st: 'Differentiate the outside, then multiply by the derivative of the inside.',
  L: [['외울 표', ['<table class="tt"><tr><th>함수</th><th>미분하면</th></tr><tr><td>eˣ</td><td>eˣ</td></tr><tr><td>ln x</td><td>1/x</td></tr><tr><td>sin x</td><td>cos x</td></tr><tr><td>cos x</td><td>−sin x</td></tr><tr><td>tan x</td><td>1/cos²x</td></tr></table>', '이 표를 거꾸로 읽으면 적분표예요.']],
    ['겉과 속', ['(3x + 1)⁵을 미분하면 5(3x + 1)⁴ × 3이에요. 양파 껍질처럼 겉부터 미분하고, 속을 미분한 3을 곱해요. sin 3x는 3 cos 3x예요.']],
    ['Further에서는', ['여기에 쌍곡선함수, 역삼각함수, 이상적분이 더해져요. 새 공식이 많아 보여도 뼈대는 이 표와 합성함수의 미분법이에요. Technical을 함께 듣는다면 거기서 먼저 배워요.']]],
  ex: [['Differentiate sin(x²).', '겉과 속', [['cos(x²) × 2x', '겉은 cos, 속은 2x.'], ['2x cos(x²)', '정리.']]], ['Integrate e³ˣ.', '거꾸로', [[`${F(1, 3)}e³ˣ + c`, '미분하면 3이 나오니까 3으로 나눠 둬요.']]]],
  miss: ['속을 미분한 것을 안 곱하는 실수.', 'cos을 미분하고 음수를 빠뜨리는 실수.', '1/x의 적분에 지수 규칙을 쓰는 실수. ln x예요.'],
  q: [['Differentiate cos x.', '미분하면?', ['−sin x', 'sin x', '−cos x', 'tan x'], '음수가 붙어요.'], ['Differentiate e⁵ˣ.', '미분하면?', ['5e⁵ˣ', 'e⁵ˣ', '5xe⁴ˣ', 'e⁵'], '속을 미분한 5를 곱해요.'], ['Integrate 1/x.', '적분하면?', ['ln|x| + c', 'x + c', '−1/x² + c', '1 + c'], 'ln x를 미분하면 1/x이에요.'], ['Differentiate (2x + 1)³.', '미분하면?', ['6(2x + 1)²', '3(2x + 1)²', '2(2x + 1)³', '6x²'], '3을 내리고 속의 2를 곱해요.']],
  core: ['겉을 미분하고 속을 곱한다. Further의 절반이 이 한 줄이에요.', [1, 'sin 3x를 미분하면 왜 3이 붙을까요?', 'x가 1 늘 때 속은 3 늘어서 세 배 빨리 변하기 때문이에요.']] },
{ id: 'fb6', t: '수열과 Σ 읽기', en: 'Sequences and sigma notation', gen: ['uSig', 'uNth'], g: 'hsumr',
  b: ['Σ는 “차례로 넣어서 모두 더하라”는 명령이에요.', '아래가 시작, 위가 끝이에요.', '규칙을 n의 식으로 쓰면 먼 항도 바로 알아요.'],
  w: [['sequence', '수열'], ['series', '급수 (수열을 더한 것)'], ['term', '항'], ['sigma notation', '시그마 표기'], ['nth term', 'n번째 항']], st: 'Sigma means add all the terms.',
  L: [['명령문 읽기', ['Σ (2r + 1), r = 1부터 4까지. r에 1, 2, 3, 4를 넣으면 3, 5, 7, 9이고 더하면 24예요. 기호가 무서워 보이면 <b>처음 세 개를 직접 써 보세요</b>.']],
    ['규칙 찾기', ['5, 8, 11, 14는 3씩 늘어요. n번째는 5 + 3(n − 1) = 3n + 2예요. n = 1을 넣어 5가 나오는지 꼭 확인하세요.']],
    ['귀납법으로 가는 길', ['“n개를 더한 공식이 늘 맞을까?”를 하나하나 확인할 수는 없어요. Further의 첫 단원인 수학적 귀납법이 이 문제를 풀어요. 한 걸음 옮기는 법만 보이면 끝까지 갈 수 있다는 생각이에요.']]],
  ex: [['Find Σ r² from r = 1 to 4.', '넣고 더하기', [['1 + 4 + 9 + 16', '차례로 넣어요.'], ['30', '더해요.']]], ['Find the nth term of 7, 11, 15, 19, …', '규칙', [['4n + ?', '4씩 늘어요.'], ['4n + 3', 'n = 1이면 7이에요.']]]],
  miss: ['끝값만 넣고 더하지 않는 실수.', 'Σ r²을 (Σ r)²으로 바꾸는 실수.', '항의 수를 하나 적게 세는 실수.'],
  q: [['Σ r from r = 1 to 5 = ?', '값은?', ['15', '5', '10', '25'], '1 + 2 + 3 + 4 + 5예요.'], ['The nth term of 2, 5, 8, 11 is…', 'n번째 항은?', ['3n − 1', '3n + 2', 'n + 3', '2n + 1'], 'n = 1이면 2가 나와야 해요.'], ['How many terms are there from r = 3 to r = 10?', '항은 몇 개?', ['8', '7', '10', '13'], '10 − 3 + 1이에요.'], ['Σ 4 from r = 1 to 6 = ?', '값은?', ['24', '4', '10', '6'], '4를 여섯 번 더해요.']],
  core: ['Σ는 긴 더하기를 짧게 쓴 명령문이에요.', [0, 'Σ가 낯설 때 가장 먼저 할 일은?', '처음 두세 항을 직접 써서 무엇을 더하는지 보는 거예요.']] }]);
}

;
/* 화학 기초 cb1–cb6, 생물 기초 bb1–bb6. 보기에 한국어가 같이 나온다 */
{
const { F, M } = NG;
BU('chem', [
{ id: 'cb1', t: '물질은 무엇으로 되어 있을까', en: 'Particles and states of matter', g: 'jstate',
  b: ['모든 물질은 아주 작은 입자로 되어 있어요.', '원소는 한 종류의 원자, 화합물은 다른 원자가 결합한 것, 혼합물은 그냥 섞인 것이에요.', '녹고 끓는 것은 입자가 바뀌는 게 아니라 사이가 벌어지는 거예요.'],
  w: [['particle', '입자'], ['element', '원소'], ['compound', '화합물'], ['mixture', '혼합물'], ['solid / liquid / gas', '고체 / 액체 / 기체'], ['melting / boiling point', '녹는점 / 끓는점']], st: 'A compound contains two or more elements chemically joined together.',
  L: [['레고로 생각하기', ['블록 한 종류가 <b>원소</b>, 서로 다른 블록을 끼운 것이 <b>화합물</b>, 끼우지 않고 한 상자에 담은 것이 <b>혼합물</b>이에요. 물은 수소와 산소를 끼운 화합물이고, 공기는 여러 기체를 담은 혼합물이에요.', '혼합물은 거르거나 끓여서 나눌 수 있지만, 화합물은 화학 반응을 해야 나뉘어요.']],
    ['세 가지 상태', ['고체는 줄 맞춰 붙어서 떨기만 해요. 액체는 붙어 있지만 자리를 바꿔요. 기체는 멀리 떨어져 마음대로 날아다녀요.', '얼음이 물이 되어도 H₂O는 그대로예요. 분자가 깨지는 게 아니라 <b>분자끼리 잡고 있던 손을 놓는</b> 거예요.']],
    ['물리 변화와 화학 변화', ['설탕이 녹는 것은 물리 변화, 타서 까맣게 되는 것은 화학 변화예요. 새 물질이 생겼는지가 기준이에요. 색이 바뀌거나, 기체가 나오거나, 열이 나면 화학 변화일 때가 많아요.']]],
  ex: [['Is air an element, a compound or a mixture?', '나누기', [['Air contains nitrogen, oxygen and other gases.', '여러 가지가 있어요.'], ['They are not chemically joined, so air is a mixture.', '결합하지 않았어요.']]], ['Explain why a gas is easy to compress.', '이유 쓰기', [['The particles are far apart,', '사이가 비어 있어요.'], ['so they can be pushed closer together.', '그래서 눌러져요.']]]],
  miss: ['물이 끓으면 수소와 산소로 나뉜다고 생각하는 실수.', '고체의 입자는 전혀 안 움직인다고 쓰는 실수. 떨고 있어요.', '화합물과 혼합물을 바꿔 쓰는 실수.'],
  q: [['Which one is a compound?', '화합물은?', ['carbon dioxide|이산화탄소', 'oxygen|산소', 'air|공기'], '탄소와 산소가 결합했어요.'], ['In which state are particles far apart?', '입자가 멀리 떨어진 상태는?', ['gas|기체', 'liquid|액체', 'solid|고체'], '그래서 잘 눌러져요.'], ['When ice melts, the molecules…', '얼음이 녹으면 분자는?', ['move past each other|서로 지나다녀요', 'break into atoms|원자로 깨져요', 'disappear|사라져요'], 'H₂O는 그대로예요.'], ['Which is a chemical change?', '화학 변화는?', ['burning paper|종이 태우기', 'boiling water|물 끓이기', 'melting ice|얼음 녹이기'], '새 물질이 생겨요.']],
  P: [['element', 'a substance made of only one type of atom', '원소', '한 종류의 원자로만 된 것'], ['compound', 'different elements chemically joined together', '화합물', '다른 원소가 화학적으로 결합한 것'], ['mixture', 'substances mixed but not joined', '혼합물', '섞여 있지만 결합하지 않은 것'], ['melting', 'changing from a solid to a liquid', '융해, 녹음', '고체가 액체로 바뀜'], ['evaporation', 'changing from a liquid to a gas at the surface', '증발', '액체의 표면에서 기체로 바뀜'], ['condensation', 'changing from a gas to a liquid', '응결', '기체가 액체로 바뀜'], ['filtration', 'separating an insoluble solid from a liquid', '거름', '안 녹는 고체를 액체에서 걸러 냄'], ['distillation', 'separating liquids by their boiling points', '증류', '끓는점의 차이로 액체를 나눔']],
  core: ['세상은 레고예요. 블록이 원자이고, 어떻게 끼우고 얼마나 떼어 놓느냐에 따라 달라 보여요.', [1, '물이 끓을 때 나오는 거품은 무엇일까요?', '수증기, 곧 기체가 된 물이에요. 수소나 산소가 아니에요.']] },
{ id: 'cb2', t: '원자와 주기율표 첫걸음', en: 'Atoms and the periodic table', gen: ['uAtomN'], g: 'jatom',
  b: ['원자 가운데에 양성자와 중성자, 둘레에 전자가 있어요.', '원자 번호는 양성자 수예요. 이 수가 원소의 이름을 정해요.', '세로줄(족)이 같으면 바깥 전자 수가 같아서 성질이 비슷해요.'],
  w: [['proton / neutron / electron', '양성자 / 중성자 / 전자'], ['nucleus', '원자핵'], ['atomic number', '원자 번호'], ['mass number', '질량수'], ['group / period', '족(세로줄) / 주기(가로줄)'], ['outer shell', '바깥 껍질']], st: 'Elements in the same group have the same number of outer electrons.',
  L: [['원자의 생김새', ['가운데 작고 무거운 핵이 있고, 그 둘레에 가벼운 전자가 있어요. 원자가 축구장이라면 핵은 가운데 놓인 구슬만 해요. 거의 빈 공간이에요.', '양성자는 +1, 전자는 −1, 중성자는 0이에요. 보통의 원자는 양성자와 전자의 수가 같아서 전체 전하가 0이에요.']],
    ['숫자 두 개 읽기', ['나트륨 <sup>23</sup>Na의 원자 번호는 11이에요. 11이 양성자 수, 23이 양성자와 중성자를 더한 수예요. 중성자는 23 − 11 = 12개예요.']],
    ['주기율표는 좌석표', ['전자는 안쪽 껍질부터 2개, 8개, 8개씩 앉아요. 나트륨은 2, 8, 1이라 바깥에 하나예요. 1족은 모두 바깥에 하나라서 성격이 비슷해요.', '바깥 껍질이 꽉 찬 18족은 안정해서 거의 반응하지 않아요. 다른 원자들은 그렇게 되려고 전자를 주거나 받거나 나눠요. 화학의 절반이 이 이야기예요.']]],
  ex: [['Chlorine has atomic number 17 and mass number 35. How many neutrons?', '중성자 수', [['35 − 17 = 18', '질량수에서 원자 번호를 빼요.']]], ['Write the electron arrangement of magnesium (12).', '전자 배치', [['2, 8, 2', '안쪽부터 채워요.'], ['Group 2', '바깥 전자가 둘이에요.']]]],
  miss: ['질량수를 중성자 수로 쓰는 실수.', '족과 주기를 바꾸는 실수. 족이 세로예요.', '전자를 바깥부터 채우는 실수.'],
  q: [['The number of protons is called the…', '양성자의 수를 무엇이라 할까요?', ['atomic number|원자 번호', 'mass number|질량수', 'group number|족 번호'], '원소를 정하는 수예요.'], ['Which particle has a negative charge?', '음전하를 띤 입자는?', ['electron|전자', 'proton|양성자', 'neutron|중성자'], '핵 둘레에 있어요.'], ['Elements in the same group have similar…', '같은 족의 원소는 무엇이 비슷할까요?', ['chemical properties|화학적 성질', 'masses|질량', 'numbers of shells|껍질 수'], '바깥 전자 수가 같아요.'], ['Sodium is 2, 8, 1. Its group is…', '나트륨은 2, 8, 1이에요. 몇 족?', ['1', '2', '8'], '바깥 전자가 하나예요.']],
  P: [['proton', 'a positive particle in the nucleus', '양성자', '핵 안의 양전하 입자'], ['neutron', 'a particle with no charge in the nucleus', '중성자', '핵 안의 전하 없는 입자'], ['electron', 'a negative particle outside the nucleus', '전자', '핵 밖의 음전하 입자'], ['atomic number', 'the number of protons', '원자 번호', '양성자의 수'], ['mass number', 'protons plus neutrons', '질량수', '양성자와 중성자를 더한 수'], ['group', 'a vertical column in the periodic table', '족', '주기율표의 세로줄'], ['period', 'a horizontal row in the periodic table', '주기', '주기율표의 가로줄'], ['noble gas', 'an unreactive element with a full outer shell', '비활성 기체', '바깥 껍질이 꽉 차 거의 반응하지 않는 원소']],
  core: ['양성자 수가 이름을, 바깥 전자 수가 성격을 정해요.', [2, '리튬과 나트륨의 성질이 비슷한 까닭은?', '둘 다 바깥 껍질에 전자가 하나라서 같은 방식으로 반응해요.']] },
{ id: 'cb3', t: '원자는 왜 결합할까', en: 'Why atoms bond', pre: ['cb2'], g: 'jbond',
  b: ['바깥 껍질을 꽉 채우면 안정해져요.', '금속은 전자를 주고 비금속은 받아요. 이온 결합.', '비금속끼리는 전자를 나눠 가져요. 공유 결합.'],
  w: [['ion', '이온 (전하를 띤 원자)'], ['ionic bond', '이온 결합'], ['covalent bond', '공유 결합'], ['metal / non-metal', '금속 / 비금속'], ['share / transfer', '나누다 / 옮기다'], ['molecule', '분자']], st: 'Ionic bonding involves the transfer of electrons from a metal to a non-metal.',
  L: [['주고받기', ['나트륨은 바깥에 전자가 하나라 내놓기 쉽고, 염소는 하나가 모자라 받기 쉬워요. 나트륨이 주면 Na⁺, 염소가 받으면 Cl⁻이 돼요. 반대 전하끼리 끌어당기는 힘이 <b>이온 결합</b>이에요. 소금이 이렇게 생겨요.']],
    ['나눠 갖기', ['둘 다 모자란 비금속끼리는 전자를 한 개씩 내놓고 함께 써요. 이 한 쌍이 <b>공유 결합</b> 하나예요. 물, 이산화탄소, 메테인이 모두 그래요.']],
    ['전하의 부호', ['전자는 음전하예요. 음전하를 <b>잃으면 +</b>, 얻으면 −가 돼요. 잃었는데 플러스라서 처음에는 헷갈려요. 빚을 없애면 재산이 느는 것과 같아요.', '1족은 +1, 2족은 +2, 16족은 −2, 17족은 −1이 돼요.']]],
  ex: [['Explain how magnesium and oxygen form ions.', '주고받기', [['Magnesium loses two electrons to form Mg²⁺.', '2, 8, 2라서 둘을 줘요.'], ['Oxygen gains two electrons to form O²⁻.', '2, 6이라 둘을 받아요.']]], ['Is the bonding in CO₂ ionic or covalent?', '구별하기', [['Carbon and oxygen are both non-metals,', '둘 다 비금속.'], ['so the bonding is covalent.', '나눠 가져요.']]]],
  miss: ['전자를 잃으면 −가 된다고 쓰는 실수.', '금속끼리도 공유 결합이라고 쓰는 실수.', '이온 결합에서 전자를 나눈다고 쓰는 실수.'],
  q: [['A sodium atom loses one electron. It becomes…', '나트륨이 전자 하나를 잃으면?', ['Na⁺', 'Na⁻', 'Na²⁺'], '음전하를 잃어서 +예요.'], ['A covalent bond is…', '공유 결합은?', ['a shared pair of electrons|나눠 가진 전자 한 쌍', 'a transfer of electrons|전자를 옮김', 'a force between ions|이온 사이의 힘'], '비금속끼리예요.'], ['Which one has ionic bonding?', '이온 결합인 것은?', ['NaCl', 'H₂O', 'CH₄'], '금속과 비금속이에요.'], ['Why do atoms bond?', '원자가 결합하는 까닭은?', ['to get a full outer shell|바깥 껍질을 채우려고', 'to become heavier|무거워지려고', 'to change colour|색을 바꾸려고'], '안정해지려는 거예요.']],
  P: [['cation', 'a positive ion', '양이온', '양전하를 띤 이온'], ['anion', 'a negative ion', '음이온', '음전하를 띤 이온'], ['ionic bond', 'attraction between oppositely charged ions', '이온 결합', '반대 전하를 띤 이온 사이의 끌림'], ['covalent bond', 'a shared pair of electrons', '공유 결합', '나눠 가진 전자 한 쌍'], ['metallic bond', 'attraction between metal ions and free electrons', '금속 결합', '금속 이온과 자유 전자 사이의 끌림'], ['molecule', 'atoms joined by covalent bonds', '분자', '공유 결합으로 이어진 원자 묶음'], ['lattice', 'a regular repeating arrangement of particles', '격자', '입자가 규칙적으로 되풀이되는 배열']],
  core: ['원자는 꽉 찬 바깥 껍질 쪽으로 가요. 주거나, 받거나, 나눠서 채워요.', [2, '전자를 잃었는데 왜 플러스일까요?', '전자가 음전하라서, 잃으면 양성자가 더 많아지기 때문이에요.']] },
{ id: 'cb4', t: '화학식과 반응식', en: 'Formulae and equations', gen: ['uCount', 'uBal'], pre: ['cb3'], g: 'jbal',
  b: ['작은 숫자는 바로 앞 원자의 개수예요.', '반응 전과 후의 원자 수는 같아야 해요.', '맞출 때는 앞의 큰 숫자만 바꿔요. 작은 숫자는 절대 안 바꿔요.'],
  w: [['formula', '화학식'], ['chemical equation', '화학 반응식'], ['reactant / product', '반응물 / 생성물'], ['balance', '계수를 맞추다'], ['state symbols', '상태 기호 (s, l, g, aq)']], st: 'The number of each type of atom must be the same on both sides.',
  L: [['식 읽기', ['2H₂O는 물 분자가 둘이에요. 수소는 2 × 2 = 4개, 산소는 2개예요. 앞의 큰 숫자는 전체에, 작은 숫자는 바로 앞 원자에만 걸려요.', 'Ca(OH)₂처럼 괄호가 있으면 안의 O와 H가 모두 2개씩이에요.']],
    ['맞추는 순서', ['원자는 생기거나 사라지지 않아요. 반응하기 전과 후에 재료의 개수가 같아요.', '① 원자마다 양쪽 수를 세요. ② 모자란 쪽 앞에 숫자를 붙여요. ③ 다시 세요. 산소와 수소는 마지막에 맞추면 편해요.']],
    ['상태 기호', ['(s) 고체, (l) 액체, (g) 기체, (aq) 물에 녹음. aq는 라틴어 aqua, 물에서 왔어요. 시험에서 “state symbols”를 쓰라고 하면 점수가 따로 있어요.']]],
  ex: [['Balance: CH₄ + O₂ → CO₂ + H₂O', '차례로 맞추기', [['CH₄ + O₂ → CO₂ + 2H₂O', '수소 4개를 맞춰요.'], ['CH₄ + 2O₂ → CO₂ + 2H₂O', '오른쪽 산소가 4개예요.']]], ['How many oxygen atoms are in 3Ca(NO₃)₂?', '세기', [['3 × 2 = 6 in each', '괄호 밖의 2를 곱해요.'], ['6 × 3 = 18', '앞의 3을 곱해요.']]]],
  miss: ['H₂O를 H₂O₂로 바꿔서 맞추는 실수. 다른 물질이 돼요.', '괄호 밖의 숫자를 한 원자에만 곱하는 실수.', '맞춘 다음 다시 세지 않는 실수.'],
  q: [['How many atoms are in one CO₂ molecule?', 'CO₂ 하나에 원자는 몇 개?', ['3', '2', '1'], 'C 하나, O 둘이에요.'], ['What does (aq) mean?', '(aq)의 뜻은?', ['dissolved in water|물에 녹음', 'liquid|액체', 'gas|기체'], '물에 녹은 상태예요.'], ['To balance an equation you may change…', '맞출 때 바꿔도 되는 것은?', ['the big numbers in front|앞의 큰 숫자', 'the small numbers|작은 숫자', 'the symbols|기호'], '작은 숫자를 바꾸면 다른 물질이 돼요.'], ['The substances you start with are the…', '처음에 있던 물질은?', ['reactants|반응물', 'products|생성물', 'catalysts|촉매'], '화살표 왼쪽이에요.']],
  core: ['원자는 사라지지 않아요. 자리만 바꿔 앉아요.', [1, '왜 작은 숫자를 바꾸면 안 될까요?', 'H₂O와 H₂O₂처럼 전혀 다른 물질이 되기 때문이에요.']] },
{ id: 'cb5', t: '몰 계산 준비', en: 'Getting ready for moles', gen: ['uMr', 'uMolB', 'uCm3'], pre: ['cb4'], g: 'jmol',
  b: ['원자는 너무 작아서 “몰”이라는 묶음으로 세요.', 'Mᵣ은 원자량을 모두 더한 값이에요.', '몰 = 질량 ÷ Mᵣ. 이 식 하나로 화학 계산의 절반이 풀려요.'],
  w: [['mole (mol)', '몰'], ['relative atomic mass (Aᵣ)', '상대 원자 질량'], ['relative formula mass (Mᵣ)', '화학식량'], ['mass', '질량'], ['volume', '부피'], ['concentration', '농도']], st: 'Moles are equal to mass divided by relative formula mass.',
  L: [['달걀 한 판처럼', ['달걀은 한 판, 연필은 한 다스로 세죠. 원자는 6.02 × 10²³개를 묶어 <b>1몰</b>이라고 해요. 숫자가 커서 놀랄 뿐, 그냥 묶음 이름이에요.', '탄소 1몰은 12 g, 물 1몰은 18 g이에요. 주기율표의 원자량에 g을 붙이면 1몰의 질량이에요.']],
    ['Mᵣ 더하기', ['CaCO₃는 40 + 12 + 3 × 16 = 100이에요. 원자마다 개수를 곱해서 더해요. 앞의 큰 숫자는 넣지 않아요.']],
    ['나누기 하나', [M(`몰 = ${F('질량 (g)', 'Mᵣ')}`), '물 36 g이면 36 ÷ 18 = 2몰이에요. 거꾸로 질량은 몰 × Mᵣ이에요.', '용액은 부피 단위가 함정이에요. <b>1 dm³ = 1000 cm³</b>. 농도는 1 dm³에 몇 몰이 녹았는지라서 cm³는 1000으로 나누고 써요.']]],
  ex: [['How many moles are in 8 g of NaOH? (Mᵣ = 40)', '몰 구하기', [['8 ÷ 40', '질량 ÷ Mᵣ.'], ['0.2 mol', '단위를 써요.']]], ['Find the mass of 0.5 mol of CO₂.', '질량 구하기', [['Mᵣ = 12 + 2 × 16 = 44', '먼저 Mᵣ.'], ['0.5 × 44 = 22 g', '곱해요.']]]],
  miss: ['Mᵣ ÷ 질량으로 거꾸로 나누는 실수.', '2H₂O라고 Mᵣ을 36으로 쓰는 실수. Mᵣ은 하나의 값이에요.', 'cm³를 그대로 넣는 실수.'],
  q: [['The Mᵣ of H₂O is… (H = 1, O = 16)', 'H₂O의 Mᵣ은?', ['18', '17', '33'], '1 + 1 + 16이에요.'], ['36 g of water (Mᵣ 18) is…', '물 36 g은 몇 몰?', ['2 mol', '0.5 mol', '648 mol'], '36 ÷ 18이에요.'], ['250 cm³ is equal to…', '250 cm³는?', ['0.25 dm³', '2.5 dm³', '25 dm³'], '1000으로 나눠요.'], ['A mole is…', '몰은?', ['a fixed number of particles|정해진 개수의 입자 묶음', 'a type of atom|원자의 종류', 'a unit of length|길이의 단위'], '달걀 한 판처럼 묶음이에요.']],
  core: ['저울로 재서 개수를 알아내는 방법이 몰이에요.', [0, '철 1몰과 탄소 1몰은 무엇이 같고 무엇이 다를까요?', '원자의 개수는 같고 질량은 달라요. 철 원자가 더 무거워요.']] },
{ id: 'cb6', t: '산과 염기, 실험실', en: 'Acids, bases and the laboratory', g: 'jph',
  b: ['산은 물에서 H⁺를 내놓아요. pH가 7보다 작아요.', '산 + 염기 → 염 + 물. 중화예요.', '실험은 안전부터. 보안경을 쓰고, 산은 물에 천천히 부어요.'],
  w: [['acid / base', '산 / 염기'], ['neutral', '중성'], ['neutralisation', '중화'], ['salt', '염'], ['indicator', '지시약'], ['pipette / burette', '피펫 / 뷰렛']], st: 'An acid reacts with a base to form a salt and water.',
  L: [['신맛의 정체', ['레몬과 식초가 신 까닭은 H⁺ 때문이에요. 이것이 진할수록 pH가 낮아요. 위산은 1에서 2쯤, 순수한 물은 7, 비누는 9쯤이에요. 신맛으로 확인하면 안 돼요. 실험실의 산은 절대 맛보지 않아요.', 'pH가 1 줄면 H⁺는 <b>10배</b>가 돼요. pH 3은 pH 5보다 100배 진해요.']],
    ['산의 세 가지 반응', ['<table class="tt"><tr><th>산과 만나는 것</th><th>생기는 것</th></tr><tr><td>금속</td><td>염 + 수소</td></tr><tr><td>염기</td><td>염 + 물</td></tr><tr><td>탄산염</td><td>염 + 물 + 이산화탄소</td></tr></table>', '염산은 염화물(chloride), 황산은 황산염(sulfate), 질산은 질산염(nitrate)을 만들어요.']],
    ['기구 이름', ['피펫은 정해진 부피 하나를 정확히, 뷰렛은 조금씩 떨어뜨리며 얼마나 썼는지, 눈금실린더는 대충 잴 때 써요. 눈은 액체 표면과 같은 높이에 두고 <b>오목한 곳의 바닥</b>을 읽어요.', '진한 산을 묽힐 때는 언제나 산을 물에 부어요. 거꾸로 하면 끓어 튀어요. 실험은 반드시 선생님과 함께 하세요.']]],
  ex: [['Name the salt formed from hydrochloric acid and sodium hydroxide.', '염의 이름', [['sodium + chloride', '염기의 금속과 산의 이름.'], ['sodium chloride', '소금이에요.']]], ['Which gas is produced when acid reacts with calcium carbonate? How is it tested?', '기체 확인', [['carbon dioxide', '탄산염이에요.'], ['It turns limewater milky.', '석회수가 뿌예져요.']]]],
  miss: ['pH가 높을수록 산성이 세다고 쓰는 실수.', '염(salt)을 모두 소금이라고 생각하는 실수.', '금속과 산이 만나면 물이 생긴다고 쓰는 실수. 수소예요.'],
  q: [['A solution of pH 2 is…', 'pH 2인 용액은?', ['acidic|산성', 'neutral|중성', 'alkaline|염기성'], '7보다 작아요.'], ['Acid + metal →', '산 + 금속 →', ['salt + hydrogen|염 + 수소', 'salt + water|염 + 물', 'salt + oxygen|염 + 산소'], '거품이 수소예요.'], ['Which piece of equipment adds small, measured volumes?', '조금씩 떨어뜨리며 재는 기구는?', ['burette|뷰렛', 'beaker|비커', 'test tube|시험관'], '적정에서 써요.'], ['Limewater turns milky with…', '석회수를 뿌옇게 하는 기체는?', ['carbon dioxide|이산화탄소', 'hydrogen|수소', 'oxygen|산소'], '날숨으로도 돼요.']],
  P: [['acid', 'a substance that releases H⁺ ions in water', '산', '물에서 H⁺를 내놓는 물질'], ['alkali', 'a base that dissolves in water', '알칼리', '물에 녹는 염기'], ['neutralisation', 'an acid reacting with a base to form a salt and water', '중화', '산과 염기가 만나 염과 물이 됨'], ['indicator', 'a substance that changes colour with pH', '지시약', 'pH에 따라 색이 바뀌는 물질'], ['burette', 'equipment that delivers a variable, accurate volume', '뷰렛', '원하는 만큼 정확히 떨어뜨리는 기구'], ['pipette', 'equipment that measures one fixed, accurate volume', '피펫', '정해진 부피를 정확히 재는 기구'], ['limewater test', 'a test for carbon dioxide', '석회수 시험', '이산화탄소를 확인하는 방법'], ['squeaky pop test', 'a test for hydrogen', '펑 소리 시험', '수소를 확인하는 방법']],
  core: ['산은 H⁺를 주고 염기는 받아요. 만나면 서로를 지워 물이 돼요.', [0, 'pH 4는 pH 6보다 H⁺가 몇 배일까요?', 'pH 한 칸이 10배라서 100배예요.']] }]);
BU('bio', [
{ id: 'bb1', t: '세포가 뭐예요?', en: 'What is a cell?', gen: ['uMicro'], g: 'jcell',
  b: ['세포는 생물을 이루는 가장 작은 단위예요.', '핵은 설계도, 미토콘드리아는 발전소, 리보솜은 단백질 공장이에요.', '식물 세포에는 세포벽, 엽록체, 큰 액포가 더 있어요.'],
  w: [['cell', '세포'], ['nucleus', '핵'], ['cytoplasm', '세포질'], ['cell membrane', '세포막'], ['mitochondria', '미토콘드리아'], ['chloroplast', '엽록체']], st: 'Plant cells have a cell wall, but animal cells do not.',
  L: [['작은 도시', ['세포를 도시라고 생각해 보세요. <b>핵</b>은 설계도를 둔 시청, <b>미토콘드리아</b>는 발전소, <b>리보솜</b>은 공장, <b>세포막</b>은 들어오고 나가는 것을 살피는 검문소예요. 이 비유로 외우면 나중에 배울 이름도 붙일 자리가 생겨요.']],
    ['동물과 식물', ['식물은 걸어 다니지 못하니까 단단한 세포벽으로 서고, 엽록체로 먹을 것을 직접 만들어요. 큰 액포에 물을 채워 팽팽해져요. 물을 안 주면 시드는 까닭이에요.']],
    ['얼마나 작을까', ['1 mm를 1000으로 나눈 것이 1 µm(마이크로미터)예요. 동물 세포는 20 µm쯤이라 1 mm에 50개가 늘어서요. 세균은 1 µm쯤이에요.', '1 µm를 다시 1000으로 나누면 1 nm예요. 생물 계산 문제는 이 단위 바꾸기에서 많이 틀려요.']]],
  ex: [['Give two differences between plant and animal cells.', '차이 쓰기', [['Plant cells have a cell wall, but animal cells do not.', '둘을 함께 써야 차이예요.'], ['Plant cells may have chloroplasts, but animal cells do not.', 'may를 쓰면 정확해요. 뿌리에는 없어요.']]], ['A cell is 0.03 mm long. Give its length in µm.', '단위', [['0.03 × 1000 = 30 µm', '1 mm = 1000 µm.']]]],
  miss: ['식물 세포에는 미토콘드리아가 없다고 쓰는 실수. 있어요.', '세포막과 세포벽을 같은 것으로 쓰는 실수.', '한쪽만 쓰고 차이라고 하는 실수.'],
  q: [['Where is DNA mainly found?', 'DNA는 주로 어디에?', ['in the nucleus|핵', 'in the cell wall|세포벽', 'in the vacuole|액포'], '설계도예요.'], ['Which structure is found in plant cells but not animal cells?', '식물 세포에만 있는 것은?', ['cell wall|세포벽', 'nucleus|핵', 'ribosome|리보솜'], '셀룰로스로 되어 있어요.'], ['What happens in mitochondria?', '미토콘드리아에서 하는 일은?', ['energy is released from food|양분에서 에너지를 꺼냄', 'light is produced|빛을 냄', 'water is stored|물을 저장함'], '호흡이 일어나는 곳이에요.'], ['1 mm = ?', '1 mm는?', ['1000 µm', '100 µm', '10 µm'], '세 자리씩 움직여요.']],
  P: [['nucleus', 'contains DNA and controls the cell', '핵', 'DNA를 담고 세포를 조절함'], ['ribosome', 'where proteins are made', '리보솜', '단백질을 만드는 곳'], ['mitochondrion', 'where aerobic respiration releases energy', '미토콘드리아', '산소 호흡으로 에너지를 꺼내는 곳'], ['cell membrane', 'controls what enters and leaves the cell', '세포막', '드나드는 것을 조절함'], ['cell wall', 'supports and strengthens plant cells', '세포벽', '식물 세포를 받치고 튼튼하게 함'], ['chloroplast', 'absorbs light for photosynthesis', '엽록체', '광합성에 쓸 빛을 흡수함'], ['vacuole', 'stores cell sap and keeps plant cells firm', '액포', '세포액을 담아 식물 세포를 팽팽하게 함'], ['cytoplasm', 'the jelly where many chemical reactions happen', '세포질', '여러 화학 반응이 일어나는 곳']],
  core: ['세포는 작은 도시예요. 부분마다 맡은 일이 있어요.', [1, '물을 안 주면 왜 식물이 시들까요?', '액포의 물이 줄어 세포가 팽팽함을 잃기 때문이에요.']] },
{ id: 'bb2', t: '음식과 효소', en: 'Food molecules and enzymes', g: 'jdig',
  b: ['탄수화물은 에너지, 단백질은 몸을 만드는 재료, 지방은 저장과 보온이에요.', '큰 분자는 작은 조각이 이어진 거예요. 소화는 그걸 자르는 일이에요.', '효소는 반응을 빠르게 하는 단백질이고, 모양이 맞는 것만 다뤄요.'],
  w: [['carbohydrate', '탄수화물'], ['protein', '단백질'], ['lipid', '지질 (지방)'], ['enzyme', '효소'], ['substrate', '기질 (효소가 다루는 것)'], ['active site', '활성 부위'], ['digest', '소화하다']], st: 'Enzymes are biological catalysts that speed up reactions.',
  L: [['목걸이와 구슬', ['녹말은 포도당 구슬을 길게 꿴 목걸이예요. 단백질은 아미노산 구슬 20종류를 순서대로 꿴 것이고요. 목걸이째로는 창자 벽을 못 지나가니까 잘라서 흡수한 다음, 몸 안에서 다시 꿰어 써요.']],
    ['열쇠와 자물쇠', ['효소에는 움푹한 자리(활성 부위)가 있고, 모양이 맞는 것만 들어가요. 그래서 녹말을 자르는 아밀레이스는 단백질을 못 잘라요.', '효소는 자르고 나서 그대로 남아 다시 써요.']],
    ['효소가 싫어하는 것', ['따뜻하면 빨라지지만 너무 뜨거우면 모양이 망가져 돌아오지 않아요. 달걀흰자가 익으면 안 풀리는 것과 같아요. 영어로 <b>denatured</b>라고 해요. “죽었다(killed)”고 쓰면 점수를 못 받아요. 효소는 살아 있는 게 아니에요.']]],
  ex: [['What are starch and proteins broken down into?', '조각의 이름', [['Starch is broken down into glucose.', '포도당.'], ['Proteins are broken down into amino acids.', '아미노산.']]], ['Explain why human amylase stops working at 80 °C.', '이유 쓰기', [['The active site changes shape,', '모양이 변해요.'], ['so the substrate no longer fits. The enzyme is denatured.', '기질이 안 맞아요.']]]],
  miss: ['효소가 죽었다고 쓰는 실수. 변성됐다(denatured)고 써요.', '효소가 반응하면서 없어진다고 쓰는 실수.', '차가우면 변성된다고 쓰는 실수. 느려질 뿐이에요.'],
  q: [['Proteins are made of…', '단백질은 무엇으로 되어 있을까요?', ['amino acids|아미노산', 'glucose|포도당', 'fatty acids|지방산'], '스무 종류의 구슬이에요.'], ['An enzyme works on only one type of substrate because of its…', '효소가 한 종류만 다루는 까닭은?', ['active site shape|활성 부위의 모양', 'colour|색', 'mass|질량'], '모양이 맞아야 해요.'], ['At very high temperatures, most enzymes are…', '아주 뜨거우면 효소는?', ['denatured|변성돼요', 'killed|죽어요', 'digested|소화돼요'], '모양이 망가져요.'], ['Which gives long-term energy storage?', '에너지를 오래 저장하는 것은?', ['lipids|지질', 'vitamins|비타민', 'water|물'], '같은 질량에서 에너지가 두 배쯤 많아요.']],
  P: [['amylase', 'breaks down starch into sugars', '아밀레이스', '녹말을 당으로 자름'], ['protease', 'breaks down proteins into amino acids', '프로테아제', '단백질을 아미노산으로 자름'], ['lipase', 'breaks down lipids into fatty acids and glycerol', '라이페이스', '지질을 지방산과 글리세롤로 자름'], ['iodine test', 'turns blue-black when starch is present', '아이오딘 시험', '녹말이 있으면 청람색'], ["Benedict's test", 'turns brick red when heated with reducing sugar', '베네딕트 시험', '환원당과 데우면 벽돌색'], ['biuret test', 'turns purple when protein is present', '뷰렛 시험', '단백질이 있으면 보라색'], ['denatured', 'the active site has permanently changed shape', '변성', '활성 부위의 모양이 영영 바뀜']],
  core: ['먹은 것은 목걸이, 효소는 그 목걸이에 맞는 가위예요.', [2, '얼렸다 녹인 효소는 다시 일할까요?', '대부분 다시 일해요. 차가우면 느려질 뿐이에요. 뜨거워서 모양이 망가진 것과 달라요.']] },
{ id: 'bb3', t: '우리 몸의 지도', en: 'A map of the body', g: 'jorg',
  b: ['세포 → 조직 → 기관 → 기관계 → 개체로 커져요.', '피는 산소와 양분을 나르고, 심장이 밀어 줘요.', '숨쉬기(breathing)와 세포 호흡(respiration)은 달라요.'],
  w: [['tissue', '조직'], ['organ', '기관'], ['organ system', '기관계'], ['artery / vein', '동맥 / 정맥'], ['breathing', '숨쉬기'], ['respiration', '세포 호흡'], ['homeostasis', '항상성']], st: 'A group of similar cells working together is called a tissue.',
  L: [['점점 커지는 묶음', ['근육 세포가 모여 근육 조직, 여러 조직이 모여 심장이라는 기관, 심장과 혈관과 피가 모여 순환계가 돼요. 시험에서 “심장은 조직인가 기관인가?”처럼 물어요.']],
    ['택배 회사', ['허파에서 산소를 싣고, 창자에서 포도당을 싣고, 심장이 밀어 온몸의 세포에 배달해요. 돌아올 때는 이산화탄소를 실어 와요. 동맥은 심장에서 나가는 길, 정맥은 돌아오는 길이에요.']],
    ['숨과 호흡', ['가슴이 오르내리는 것은 <b>breathing(ventilation)</b>, 세포 안에서 포도당으로 에너지를 꺼내는 것은 <b>respiration</b>이에요. 한국어로는 둘 다 호흡이라 자주 틀려요.', '포도당 + 산소 → 이산화탄소 + 물. 이때 에너지가 나와요.']]],
  ex: [['Put these in order of size: organ, cell, organ system, tissue.', '크기 순서', [['cell → tissue → organ → organ system', '작은 것부터.']]], ['Why does your heart beat faster when you run?', '이어서 설명', [['Muscles need more oxygen and glucose for respiration,', '근육이 더 필요로 해요.'], ['so the heart pumps blood to them faster.', '그래서 더 빨리 보내요.']]]],
  miss: ['respiration을 숨쉬기로 쓰는 실수.', '동맥에는 늘 산소가 많다고 외우는 실수. 허파로 가는 동맥은 아니에요.', '에너지를 “만든다”고 쓰는 실수. 꺼낸다(release)고 써요.'],
  q: [['The heart is an example of…', '심장은?', ['an organ|기관', 'a tissue|조직', 'a cell|세포'], '여러 조직으로 되어 있어요.'], ['Respiration happens in…', '세포 호흡이 일어나는 곳은?', ['living cells|살아 있는 세포', 'only the lungs|허파에서만', 'only the blood|피에서만'], '식물 세포도 해요.'], ['Arteries carry blood…', '동맥은 피를?', ['away from the heart|심장에서 나가게', 'to the heart|심장으로', 'only to the lungs|허파로만'], '방향으로 외우세요.'], ['Keeping conditions inside the body constant is…', '몸속 상태를 일정하게 지키는 것은?', ['homeostasis|항상성', 'digestion|소화', 'reproduction|생식'], '체온과 혈당이 보기예요.']],
  P: [['circulatory system', 'transports blood around the body', '순환계', '온몸에 피를 나름'], ['respiratory system', 'exchanges oxygen and carbon dioxide', '호흡계', '산소와 이산화탄소를 주고받음'], ['digestive system', 'breaks down and absorbs food', '소화계', '음식을 잘라 흡수함'], ['nervous system', 'sends fast electrical messages', '신경계', '빠른 전기 신호를 보냄'], ['endocrine system', 'releases hormones into the blood', '내분비계', '피로 호르몬을 내보냄'], ['excretory system', 'removes waste such as urea', '배설계', '요소 같은 노폐물을 내보냄'], ['skeletal system', 'supports the body and allows movement', '골격계', '몸을 받치고 움직이게 함']],
  core: ['몸은 세포에게 산소와 양분을 배달하는 회사예요.', [2, 'breathing과 respiration은 어떻게 다를까요?', 'breathing은 공기를 넣고 빼는 일이고, respiration은 세포가 포도당에서 에너지를 꺼내는 반응이에요.']] },
{ id: 'bb4', t: 'DNA와 유전', en: 'DNA and inheritance', gen: ['uPun'], g: 'jpun',
  b: ['DNA에는 단백질을 만드는 정보가 적혀 있어요.', '유전자마다 두 벌을 가져요. 어머니와 아버지에게서 하나씩 받아요.', '우성은 하나만 있어도 나타나고, 열성은 둘 다 있어야 나타나요.'],
  w: [['gene', '유전자'], ['chromosome', '염색체'], ['allele', '대립유전자 (같은 유전자의 다른 형태)'], ['dominant / recessive', '우성 / 열성'], ['genotype / phenotype', '유전자형 / 표현형'], ['homozygous / heterozygous', '동형접합 / 이형접합']], st: 'A recessive allele is only expressed when two copies are present.',
  L: [['책장, 책, 조리법', ['DNA 전체가 책장이라면 <b>염색체</b>는 책 한 권, <b>유전자</b>는 책 속의 조리법 하나예요. 사람은 책을 보통 46권, 곧 23쌍 가지고 있어요.', '유전자 하나가 단백질 하나를 만드는 법을 적어 둔 거라고 생각하면 돼요.']],
    ['두 벌의 카드', ['같은 유전자라도 내용이 조금 다른 형태가 있어요. 이것이 <b>allele</b>이에요. 큰 글자 A는 우성, 작은 글자 a는 열성으로 적어요. AA와 Aa는 겉모습이 같고 aa만 달라요.', 'Aa는 겉으로는 안 보이지만 a를 가지고 있어요. 이런 사람을 보인자(carrier)라고 해요.']],
    ['네 칸 표', ['부모가 줄 수 있는 카드를 위와 옆에 하나씩 적고 칸을 채워요. Aa와 Aa면 AA, Aa, Aa, aa라서 겉모습은 3 : 1이에요.', '이건 <b>확률</b>이에요. 자손이 넷이라고 꼭 하나가 aa인 건 아니에요.']]],
  ex: [['Two Aa plants are crossed. Find the probability that an offspring is aa.', '네 칸 표', [['AA, Aa, Aa, aa', '칸을 채워요.'], ['1 out of 4 = 25%', 'aa는 한 칸이에요.']]], ['A plant is Tt, where T (tall) is dominant. What is its phenotype?', '겉모습', [['Tall', 'T가 하나 있으면 나타나요.']]]],
  miss: ['우성이 더 흔하거나 더 좋다고 생각하는 실수.', '유전자형과 표현형을 바꾸는 실수.', '확률을 “꼭 그렇게 된다”고 쓰는 실수.'],
  q: [['Which genotype is heterozygous?', '이형접합인 것은?', ['Aa', 'AA', 'aa'], '서로 다른 두 형태예요.'], ['A gene is a section of DNA that codes for…', '유전자는 무엇을 만드는 정보?', ['a protein|단백질', 'a cell|세포', 'a sugar|당'], '조리법 하나예요.'], ['How many chromosomes are usually in a human body cell?', '사람 몸세포의 염색체 수는?', ['46', '23', '92'], '23쌍이에요.'], ['The characteristics you can observe are the…', '겉으로 나타나는 특징은?', ['phenotype|표현형', 'genotype|유전자형', 'allele|대립유전자'], 'ph로 시작하는 것은 physical로 외우세요.']],
  P: [['gene', 'a section of DNA that codes for a protein', '유전자', '단백질 정보를 담은 DNA의 한 부분'], ['allele', 'a different form of the same gene', '대립유전자', '같은 유전자의 다른 형태'], ['chromosome', 'a long coiled molecule of DNA', '염색체', '길게 감긴 DNA'], ['genotype', 'the alleles an organism has', '유전자형', '가지고 있는 유전자의 조합'], ['phenotype', 'the characteristics that can be observed', '표현형', '겉으로 볼 수 있는 특징'], ['homozygous', 'having two identical alleles', '동형접합', '같은 형태 둘을 가짐'], ['heterozygous', 'having two different alleles', '이형접합', '다른 형태 둘을 가짐'], ['mutation', 'a change in the DNA', '돌연변이', 'DNA에 생긴 변화']],
  core: ['카드 두 장 가운데 한 장씩 물려줘요. 열성은 두 장이 모여야 보여요.', [1, '부모가 모두 큰 식물인데 작은 자손이 나올 수 있을까요?', '네. 둘 다 Tt면 네 번에 한 번꼴로 tt가 나와요.']] },
{ id: 'bb5', t: '식물과 생태계', en: 'Plants and ecosystems', g: 'jleaf',
  b: ['광합성은 빛으로 포도당을 만드는 일이에요.', '식물도 호흡을 해요. 밤낮으로 해요.', '에너지는 먹이사슬을 따라 가면서 대부분 열로 빠져요.'],
  w: [['photosynthesis', '광합성'], ['chlorophyll', '엽록소'], ['stomata', '기공'], ['producer / consumer', '생산자 / 소비자'], ['food chain', '먹이사슬'], ['decomposer', '분해자']], st: 'Plants use light energy to convert carbon dioxide and water into glucose.',
  L: [['햇빛으로 밥 짓기', ['이산화탄소 + 물 → 포도당 + 산소. 재료는 잎의 구멍(기공)으로 들어온 이산화탄소와 뿌리에서 올라온 물, 불은 햇빛이에요. 엽록소가 빛을 잡아요. 산소는 남는 것이라 내보내요.']],
    ['낮과 밤', ['호흡은 식물도 하루 종일 해요. 낮에는 광합성이 훨씬 많아서 산소가 남고, 밤에는 호흡만 해서 이산화탄소를 내놓아요. “식물은 낮에 광합성, 밤에 호흡”이라고 외우면 틀려요.']],
    ['먹고 먹히기', ['풀 → 토끼 → 여우. 화살표는 <b>에너지가 가는 방향</b>이에요. 먹는 쪽을 가리켜요.', '한 단계를 올라갈 때 에너지의 10%쯤만 다음 몸에 쌓이고 나머지는 움직이고 열을 내는 데 써요. 그래서 여우가 토끼보다 훨씬 적어요.']]],
  ex: [['What does the arrow in a food chain show?', '화살표', [['The direction of energy transfer.', '에너지가 가는 쪽이에요.']]], ['Grass has 20 000 kJ. 10% passes to rabbits, then 10% to foxes. How much reaches the foxes?', '10%씩', [['20 000 × 0.1 = 2000 kJ', '토끼.'], ['2000 × 0.1 = 200 kJ', '여우.']]]],
  miss: ['식물은 낮에 호흡을 안 한다고 쓰는 실수.', '먹이사슬 화살표를 거꾸로 그리는 실수.', '식물이 흙에서 먹을 것을 얻는다고 쓰는 실수. 포도당은 직접 만들어요.'],
  q: [['Which gas is used in photosynthesis?', '광합성에 쓰는 기체는?', ['carbon dioxide|이산화탄소', 'oxygen|산소', 'nitrogen|질소'], '산소는 나오는 쪽이에요.'], ['Plants respire…', '식물은 언제 호흡할까요?', ['all the time|언제나', 'only at night|밤에만', 'never|안 해요'], '살아 있는 세포는 늘 해요.'], ['Which one is a producer?', '생산자는?', ['grass|풀', 'a rabbit|토끼', 'a fox|여우'], '스스로 양분을 만들어요.'], ['Gases enter the leaf through…', '기체가 드나드는 구멍은?', ['stomata|기공', 'roots|뿌리', 'xylem|물관'], '대부분 잎 뒷면에 있어요.']],
  P: [['producer', 'makes its own food by photosynthesis', '생산자', '광합성으로 양분을 만듦'], ['primary consumer', 'eats producers', '1차 소비자', '생산자를 먹음'], ['decomposer', 'breaks down dead material', '분해자', '죽은 것을 분해함'], ['population', 'all the individuals of one species in an area', '개체군', '한 곳에 사는 같은 종 모두'], ['community', 'all the species living in an area', '군집', '한 곳에 사는 모든 종'], ['habitat', 'the place where an organism lives', '서식지', '생물이 사는 곳'], ['stomata', 'small pores that let gases in and out', '기공', '기체가 드나드는 작은 구멍'], ['xylem', 'carries water up the plant', '물관', '물을 위로 나름']],
  core: ['식물은 햇빛을 밥으로 바꾸고, 나머지 생물은 그 밥을 나눠 먹어요.', [1, '밤에 식물이 내놓는 기체는?', '호흡만 하니까 이산화탄소예요.']] },
{ id: 'bb6', t: '실험을 읽는 법', en: 'Reading an experiment', gen: ['uMeanB', 'uPch'], g: 'jvar',
  b: ['바꾸는 것(독립 변인), 재는 것(종속 변인), 똑같이 두는 것(통제 변인)을 먼저 찾아요.', '여러 번 재서 평균을 내고, 튀는 값은 까닭을 살펴 빼요.', 'describe는 본 대로, explain은 까닭까지예요.'],
  w: [['independent variable', '독립 변인 (내가 바꾸는 것)'], ['dependent variable', '종속 변인 (내가 재는 것)'], ['control variable', '통제 변인 (똑같이 두는 것)'], ['repeat', '반복하다'], ['anomaly', '이상값'], ['conclusion', '결론']], st: 'The independent variable is the one you change.',
  L: [['라면으로 이해하기', ['“물의 양이 라면의 맛에 주는 영향”을 알고 싶어요. 바꾸는 것은 물의 양, 재는 것은 맛 점수, 똑같이 둘 것은 끓이는 시간, 불, 라면의 종류예요. 이 셋을 구별하면 실험 문제의 절반이 풀려요.', '그래프에서는 바꾸는 것이 가로축, 재는 것이 세로축이에요.']],
    ['믿을 만하게', ['한 번 재면 우연일 수 있어서 세 번은 재고 평균을 내요. 21, 22, 58처럼 하나만 튀면 왜 그런지 보고 빼요. 뺐다는 것도 써요.', '무엇과 비교할지도 필요해요. 효소 대신 끓인 효소를 넣은 것처럼 아무 일도 안 일어나야 하는 짝을 <b>control</b>이라고 해요.']],
    ['명령어 두 개', ['<b>Describe</b>: 그래프가 어떻게 생겼는지. “온도가 40 °C까지 오르면 빨라지고 그 뒤 느려진다.”', '<b>Explain</b>: 왜 그런지. “효소가 변성되어 기질이 맞지 않기 때문이다.” describe 문제에 까닭만 쓰거나, explain 문제에 모양만 쓰면 점수가 없어요.']]],
  ex: [['A student measures how light intensity affects the number of bubbles from pondweed. Name the variables.', '변인 찾기', [['Independent: light intensity', '바꾸는 것.'], ['Dependent: number of bubbles per minute', '재는 것.'], ['Control: temperature, CO₂ concentration, same plant', '똑같이 둘 것.']]], ['Results: 12, 13, 31, 14. Find the mean without the anomaly.', '튀는 값', [['31 is anomalous.', '하나만 멀어요.'], ['(12 + 13 + 14) ÷ 3 = 13', '빼고 평균.']]]],
  miss: ['독립 변인과 종속 변인을 바꾸는 실수.', '통제 변인에 “실험실” 같은 막연한 말을 쓰는 실수.', '튀는 값을 말없이 빼는 실수.'],
  q: [['The variable you measure is the…', '재는 변인은?', ['dependent variable|종속 변인', 'independent variable|독립 변인', 'control variable|통제 변인'], '바꾼 것에 따라 변해요.'], ['Why do we repeat measurements?', '왜 여러 번 잴까요?', ['to make results more reliable|더 믿을 만하게 하려고', 'to use more equipment|기구를 더 쓰려고', 'to finish faster|빨리 끝내려고'], '우연한 오차를 줄여요.'], ['“Explain” asks for…', 'explain이 묻는 것은?', ['reasons|까닭', 'a list of numbers|숫자 목록', 'a drawing|그림'], 'because가 들어가야 해요.'], ['On a graph, the independent variable goes on the…', '독립 변인은 어느 축에?', ['x-axis|가로축', 'y-axis|세로축', 'title|제목'], '바꾸는 것이 가로예요.']],
  P: [['independent variable', 'the factor you change', '독립 변인', '내가 바꾸는 것'], ['dependent variable', 'the factor you measure', '종속 변인', '내가 재는 것'], ['control variable', 'a factor you keep the same', '통제 변인', '똑같이 두는 것'], ['anomaly', 'a result that does not fit the pattern', '이상값', '흐름에서 튀는 결과'], ['hypothesis', 'a testable idea about what will happen', '가설', '확인할 수 있는 짐작'], ['describe', 'say what you see', '묘사하기', '본 대로 말하기'], ['explain', 'say why it happens', '설명하기', '까닭을 말하기'], ['evaluate', 'judge the strengths and weaknesses', '평가하기', '좋은 점과 모자란 점을 따지기']],
  core: ['하나만 바꾸고, 나머지는 묶어 두고, 달라진 것을 재요.', [2, 'describe와 explain은 어떻게 다를까요?', 'describe는 어떻게 변했는지, explain은 왜 그렇게 됐는지예요.']] }]);
}

;
// IEN_SAFE8_V1
/* 경영 기초 zb1–zb6, 본 과정과의 연결, 기초 그림 */
{
const { M, F } = NG;
BU('biz', [
{ id: 'zb1', t: '사업이 뭐예요?', en: 'What is a business?', g: 'jbiz',
  b: ['사업은 사람들이 원하는 것을 만들어 파는 일이에요.', '재료를 사서 더 값진 것으로 바꿔요. 이것이 부가가치예요.', '이익만이 목표는 아니에요. 살아남기, 성장, 사회에 도움이 되기도 있어요.'],
  w: [['business / firm', '사업, 회사'], ['customer / consumer', '사는 사람 / 쓰는 사람'], ['add value', '가치를 더하다'], ['entrepreneur', '창업가'], ['objective', '목표'], ['risk', '위험']], st: 'A business produces goods or services to satisfy customer needs.',
  L: [['편의점에서 보는 경영', ['삼각김밥 하나에도 경영이 다 들어 있어요. 무엇을 팔지(상품), 얼마에 팔지(가격), 어디에 둘지(진열), 누가 팔지(사람), 남는지(돈). 이 과목이 배우는 것이 이 다섯 가지예요.']],
    ['가치 더하기', ['원두 300원어치가 커피숍에서 4,500원이 돼요. 볶고, 내리고, 앉을 자리를 주고, 이름을 붙였기 때문이에요. 산 재료의 값과 판 값의 차이가 <b>부가가치</b>예요. 전부 이익은 아니에요. 임대료와 월급이 여기서 나가요.']],
    ['목표는 여러 가지', ['막 문을 연 가게는 <b>살아남는 것</b>이 먼저예요. 자리를 잡으면 이익이나 성장을 바라고, 어떤 곳은 환경이나 동네를 돕는 것이 목표예요.', '시험에서는 “이 회사가 지금 어떤 상황인가?”에 맞춰 목표를 골라야 점수를 받아요.']]],
  ex: [['A baker buys ingredients for £2 and sells a cake for £12. What is the value added?', '부가가치', [['£12 − £2 = £10', '판 값에서 재료값을 빼요.'], ['This is not all profit: rent and wages must be paid.', '이익과 달라요.']]], ['Suggest an objective for a café in its first year.', '상황에 맞추기', [['Survival,', '첫해예요.'], ['because it has few regular customers and high start-up costs.', '까닭을 상황에서 찾아요.']]]],
  miss: ['부가가치와 이익을 같은 말로 쓰는 실수.', '모든 회사의 목표가 이익이라고 쓰는 실수.', '상황을 안 보고 외운 것만 쓰는 실수.'],
  q: [['Which one is a service?', '서비스는?', ['a haircut|머리 자르기', 'a phone|휴대폰', 'a loaf of bread|빵 한 덩이'], '손에 잡히지 않아요.'], ['The most likely objective of a new business is…', '새 가게의 가장 그럴듯한 목표는?', ['survival|살아남기', 'global expansion|세계 진출', 'paying dividends|배당 주기'], '처음 몇 년이 가장 위험해요.'], ['A person who takes the risk of starting a business is…', '위험을 안고 사업을 시작하는 사람은?', ['an entrepreneur|창업가', 'an employee|직원', 'a customer|손님'], '실패하면 돈을 잃어요.'], ['For one product, value added is…', '제품 한 개의 부가가치는?', ['selling price minus the cost of bought-in goods and services|판매가에서 외부 구입 중간재와 서비스 비용을 뺀 값', 'selling price plus tax|판 값에 세금을 더한 것', 'the number of customers|손님 수'], '판매가에서 외부에서 구입한 중간재와 서비스 비용을 빼요. 임금 등도 차감한 이윤과 구분해요.']],
  P: [['survival', 'staying in business in the short term', '살아남기', '당분간 문을 닫지 않기'], ['growth', 'increasing sales or the size of the business', '성장', '매출이나 규모를 키우기'], ['profit', 'revenue minus total costs', '이익', '매출에서 총비용을 뺀 것'], ['social enterprise', 'a business with a social or environmental aim', '사회적 기업', '사회나 환경을 위한 목표를 가진 사업'], ['stakeholder', 'anyone affected by the business', '이해관계자', '사업의 영향을 받는 모든 사람'], ['mission statement', 'a short summary of the overall purpose', '사명 선언문', '존재하는 까닭을 짧게 적은 글'], ['market', 'where buyers and sellers meet', '시장', '사는 사람과 파는 사람이 만나는 곳']],
  core: ['사업은 재료를 사람들이 돈을 낼 만한 것으로 바꾸는 일이에요.', [1, '4,500원짜리 커피에서 원두가 300원이면 4,200원이 모두 이익일까요?', '아니에요. 부가가치일 뿐이고 임대료, 월급, 전기료를 빼야 이익이에요.']] },
{ id: 'zb2', t: '회사의 주인은 누구?', en: 'Who owns the business?', g: 'jown',
  b: ['혼자 하면 sole trader, 몇 명이 함께면 partnership.', 'Ltd와 plc는 주주가 주인이에요. plc만 주식 시장에서 팔 수 있어요.', '유한책임이면 넣은 돈까지만 잃어요. 무한책임이면 집까지 위험해요.'],
  w: [['sole trader', '개인 사업자'], ['partnership', '동업'], ['private limited company (Ltd)', '비공개 주식회사'], ['public limited company (plc)', '공개 주식회사'], ['shareholder', '주주'], ['limited liability', '유한책임'], ['dividend', '배당금']], st: 'Shareholders in a limited company have limited liability.',
  L: [['혼자서 시작', ['동네 미용실처럼 혼자 주인인 곳이 아주 많아요. 마음대로 정하고 이익도 다 가져요. 대신 망하면 <b>빚을 내 돈으로 갚아야</b> 해요. 아프면 가게도 쉬어요.']],
    ['회사로 바꾸면', ['주식회사가 되면 회사가 법으로 따로 선 “사람”처럼 돼요. 빚은 회사의 것이고 주인은 넣은 돈만 잃어요. 이것이 <b>유한책임</b>이에요. 대신 장부를 공개하고 절차가 많아요.']],
    ['Ltd와 plc', ['Ltd는 주식을 아무에게나 팔 수 없어서 주로 가족이나 아는 사람이 가져요. plc는 누구나 살 수 있어서 큰돈을 모으지만, 모르는 사람이 많이 사면 회사를 빼앗길 수 있어요.', 'public이라는 말 때문에 나라 것이라고 착각하기 쉬워요. plc는 <b>민간 회사</b>예요. 나라가 가진 것은 public sector예요.']]],
  ex: [['Give one advantage and one disadvantage of being a sole trader.', '장단점', [['Advantage: the owner keeps all the profit.', '나눌 사람이 없어요.'], ['Disadvantage: unlimited liability, so personal assets are at risk.', '내 재산까지 위험해요.']]], ['Explain why a growing firm may become a plc.', '이유', [['It can sell shares to the public,', '누구에게나 팔아요.'], ['so it can raise large amounts of money without paying interest.', '이자 없는 큰돈이에요.']]]],
  miss: ['plc를 공기업이라고 쓰는 실수.', '유한책임을 “책임이 없다”고 쓰는 실수. 넣은 돈은 잃어요.', '주주와 관리자를 늘 같은 사람으로 보는 실수.'],
  q: [['Who owns a limited company?', '주식회사의 주인은?', ['the shareholders|주주', 'the government|정부', 'the customers|손님'], '주식을 가진 사람이에요.'], ['Unlimited liability means the owner…', '무한책임이면 주인은?', ['may lose personal possessions|자기 재산도 잃을 수 있어요', 'pays no tax|세금을 안 내요', 'cannot make a loss|손실이 없어요'], '빚을 끝까지 갚아야 해요.'], ['Which can sell shares on the stock exchange?', '주식 시장에서 팔 수 있는 것은?', ['a plc|공개 주식회사', 'a sole trader|개인 사업자', 'an Ltd|비공개 주식회사'], '누구나 살 수 있어요.'], ['A payment to shareholders from profit is a…', '이익에서 주주에게 주는 돈은?', ['dividend|배당금', 'wage|임금', 'loan|대출'], '꼭 줘야 하는 것은 아니에요.']],
  P: [['sole trader', 'a business owned by one person', '개인 사업자', '한 사람이 가진 사업'], ['partnership', 'a business owned by two or more people together', '동업', '두 사람 이상이 함께 가진 사업'], ['Ltd', 'a company whose shares are sold privately', '비공개 주식회사', '주식을 비공개로 파는 회사'], ['plc', 'a company whose shares can be sold to the public', '공개 주식회사', '주식을 누구나 살 수 있는 회사'], ['franchise', "the right to use another firm's name and system", '프랜차이즈', '다른 회사의 이름과 방식을 쓰는 권리'], ['limited liability', 'owners can lose only the money they invested', '유한책임', '넣은 돈까지만 잃음'], ['unlimited liability', "the owner's personal assets are at risk", '무한책임', '개인 재산까지 위험함'], ['charity', 'an organisation that exists to help a cause', '자선 단체', '좋은 일을 돕기 위해 있는 단체']],
  core: ['누가 주인인지가 누가 이익을 갖고 누가 위험을 지는지를 정해요.', [2, 'plc는 나라 회사일까요?', '아니에요. 누구나 주식을 살 수 있다는 뜻의 public이고 민간 회사예요.']] },
{ id: 'zb3', t: '손님을 아는 일', en: 'Understanding customers', gen: ['uShare'], g: 'jstp',
  b: ['마케팅은 광고만이 아니에요. 무엇을 원하는지 알아내는 것부터예요.', '모두에게 팔려고 하면 누구에게도 딱 맞지 않아요. 나누고 고르세요.', '네 가지를 맞춰요. 상품, 가격, 장소, 홍보(4Ps).'],
  w: [['marketing', '마케팅'], ['market research', '시장 조사'], ['segment', '시장을 나눈 한 조각'], ['target market', '목표 고객'], ['brand', '브랜드'], ['market share', '시장 점유율'], ['promotion', '홍보']], st: 'Market research helps a business understand what customers want.',
  L: [['묻기 먼저', ['직접 묻고 관찰하면 1차 조사(primary), 이미 있는 자료를 보면 2차 조사(secondary)예요. 1차는 내게 딱 맞지만 비싸고, 2차는 싸고 빠르지만 오래됐거나 남의 목적에 맞춘 것이에요.']],
    ['나누고 고르기', ['운동화를 사는 사람도 달리기 선수, 멋을 내는 학생, 편한 신발을 찾는 어르신으로 나뉘어요. 나이, 소득, 사는 곳, 생활 방식으로 나눈 다음 <b>한 조각을 골라</b> 거기에 맞춰요.']],
    ['4P가 서로 맞아야', ['비싼 향수를 편의점 바구니에 담아 팔면 이상하죠. 상품(Product), 가격(Price), 장소(Place), 홍보(Promotion)가 같은 이야기를 해야 해요. 시험에서는 넷 가운데 하나를 바꾸면 나머지가 어떻게 되는지 물어요.']]],
  ex: [['A gym wants to know what local students want. Suggest a research method.', '방법 고르기', [['An online survey of local students,', '1차 조사예요.'], ['because it is cheap and reaches them directly.', '상황에 맞는 까닭.']]], ['Sales are £3m in a £20m market. Find the market share.', '점유율', [['3 ÷ 20 × 100', '전체로 나눠요.'], ['15%', '답.']]]],
  miss: ['마케팅을 광고라고만 쓰는 실수.', '1차와 2차 조사를 순서로 착각하는 실수.', '점유율을 이익으로 계산하는 실수. 매출로 해요.'],
  q: [['Which one is primary research?', '1차 조사는?', ['interviewing customers|손님 인터뷰', 'reading a report|보고서 읽기', 'using government data|정부 자료 쓰기'], '내가 처음 모은 자료예요.'], ['Dividing customers into groups is called…', '손님을 무리로 나누는 것은?', ['segmentation|시장 세분화', 'promotion|홍보', 'production|생산'], '나눈 다음 골라요.'], ['Which is NOT one of the 4Ps?', '4P가 아닌 것은?', ['Profit|이익', 'Price|가격', 'Place|장소'], 'Product, Price, Place, Promotion이에요.'], ['A strong brand allows a firm to…', '브랜드가 강하면?', ['charge a higher price|값을 더 받을 수 있어요', 'avoid all tax|세금을 피해요', 'stop making products|안 만들어도 돼요'], '이름을 믿고 사니까요.']],
  P: [['primary research', 'collecting new information first-hand', '1차 조사', '새 자료를 직접 모음'], ['secondary research', 'using information that already exists', '2차 조사', '이미 있는 자료를 씀'], ['segment', 'a group of customers with similar needs', '세분 시장', '필요가 비슷한 손님 무리'], ['niche market', 'a small, specialised part of a market', '틈새시장', '작고 특별한 시장'], ['mass market', 'a very large market with many customers', '대중 시장', '손님이 아주 많은 큰 시장'], ['promotion', 'telling customers about the product', '홍보', '상품을 알리는 일'], ['USP', 'a feature that makes a product different', '독특한 판매 포인트', '다른 것과 다른 점 하나'], ['loyalty', 'customers returning to the same brand', '충성도', '같은 브랜드를 다시 찾음']],
  core: ['마케팅은 “무엇을 팔까”가 아니라 “누가 무엇을 원할까”에서 시작해요.', [1, '왜 모두에게 팔려고 하면 안 될까요?', '원하는 것이 서로 달라서 누구에게도 딱 맞지 않고 돈만 많이 들어요.']] },
{ id: 'zb4', t: '돈이 들어오고 나가고', en: 'Money in, money out', gen: ['uProf', 'uGrow'], g: 'jbe',
  b: ['매출 = 값 × 판 개수. 이익이 아니에요.', '고정비는 안 팔아도 나가고, 변동비는 팔수록 늘어요.', '이익이 나도 현금이 없으면 망할 수 있어요.'],
  w: [['revenue / sales', '매출'], ['fixed costs', '고정비'], ['variable costs', '변동비'], ['total cost', '총비용'], ['profit / loss', '이익 / 손실'], ['cash flow', '현금 흐름'], ['break-even', '손익분기']], st: 'Profit is equal to total revenue minus total costs.',
  L: [['떡볶이 가게 하루', ['한 그릇 £5에 60그릇을 팔면 <b>매출</b> £300이에요. 임대료처럼 문만 열어도 나가는 <b>고정비</b>가 £100, 한 그릇마다 드는 떡과 양념 <b>변동비</b>가 £2면 £120이에요. 총비용 £220, 이익 £80이에요.', '이익 = 매출 − (고정비 + 변동비)']],
    ['본전은 몇 그릇?', ['한 그릇을 팔면 5 − 2 = £3이 남아요. 고정비 £100을 갚으려면 100 ÷ 3 = 33.3, 곧 34그릇을 팔아야 해요. 이 지점이 <b>손익분기점</b>이에요.']],
    ['이익과 현금은 달라요', ['£1000어치를 외상으로 팔면 이익은 생겼지만 주머니는 비어 있어요. 그 사이에 월급날이 오면 큰일이죠. 잘나가던 가게가 문을 닫는 흔한 까닭이 현금이 모자라서예요.']]],
  ex: [['A stall sells 80 drinks at £3. Fixed costs are £90 and each drink costs £1. Find the profit.', '차례로', [['Revenue = 80 × 3 = £240', '매출.'], ['Total cost = 90 + 80 × 1 = £170', '비용.'], ['Profit = £70', '빼요.']]], ['Fixed costs £600, price £10, variable cost £4. Find the break-even output.', '손익분기', [['10 − 4 = £6 per unit', '하나에 남는 돈.'], ['600 ÷ 6 = 100 units', '나눠요.']]]],
  miss: ['매출을 이익이라고 쓰는 실수.', '변동비를 개수로 곱하지 않는 실수.', '이익이 있으면 현금도 있다고 보는 실수.'],
  q: [['Which one is a fixed cost?', '고정비는?', ['rent|임대료', 'ingredients|재료', 'packaging|포장지'], '안 팔아도 나가요.'], ['Price £8, 50 sold. Revenue = ?', '£8짜리 50개. 매출은?', ['£400', '£58', '£42'], '곱해요.'], ['At break-even, profit is…', '손익분기점에서 이익은?', ['zero|0', 'at its highest|가장 큼', 'negative|음수'], '매출과 비용이 같아요.'], ['A profitable firm can fail because it…', '이익이 나는데도 망할 수 있는 까닭은?', ['runs out of cash|현금이 바닥나서', 'has too many customers|손님이 많아서', 'pays low rent|임대료가 싸서'], '줄 돈을 제때 못 줘요.']],
  P: [['revenue', 'price multiplied by quantity sold', '매출', '값에 판 개수를 곱한 것'], ['fixed cost', 'a cost that does not change with output', '고정비', '생산량이 변해도 그대로인 비용'], ['variable cost', 'a cost that rises as output rises', '변동비', '많이 만들수록 늘어나는 비용'], ['profit', 'what is left after all costs are paid', '이익', '비용을 다 내고 남은 돈'], ['cash flow', 'money moving in and out of the business', '현금 흐름', '들어오고 나가는 돈'], ['break-even', 'where total revenue equals total cost', '손익분기', '매출과 총비용이 같은 곳'], ['overdraft', 'spending more than is in the bank account', '당좌 대월', '통장에 있는 것보다 더 씀'], ['budget', 'a financial plan for the future', '예산', '앞으로 쓸 돈의 계획']],
  core: ['매출은 들어온 돈, 이익은 남은 돈, 현금은 지금 손에 있는 돈이에요. 셋은 달라요.', [2, '이익이 났는데 월급을 못 주는 일이 왜 생길까요?', '외상값을 아직 못 받아 손에 현금이 없기 때문이에요.']] },
{ id: 'zb5', t: '사람과 조직', en: 'People and organisation', g: 'jorgc',
  b: ['조직도는 누가 누구에게 보고하는지 보여 줘요.', '한 사람이 바로 맡는 아랫사람의 수가 관리 범위(span of control)예요.', '돈만으로 움직이지 않아요. 인정, 재미, 동료도 힘이 돼요.'],
  w: [['manager', '관리자'], ['employee / staff', '직원'], ['hierarchy', '위계, 층'], ['span of control', '관리 범위'], ['delegate', '일을 맡기다'], ['motivation', '동기 부여'], ['recruit', '뽑다']], st: 'Span of control is the number of people a manager directly controls.',
  L: [['누가 누구에게', ['점장 아래 매니저 둘, 매니저 아래 직원이 다섯씩. 이걸 그림으로 그린 것이 조직도예요. 위로 보고하고 아래로 지시하는 줄을 chain of command라고 해요.']],
    ['높은 조직, 납작한 조직', ['층이 많으면 자세히 돌봐 주지만 소식이 늦게 가요. 층이 적으면 빠르고 스스로 정할 일이 많지만 관리자가 바빠요. 정답은 없고 <b>회사의 크기와 일의 종류</b>에 따라 달라요.']],
    ['왜 열심히 일할까', ['월급이 오르면 잠깐은 좋아요. 그런데 “잘했다”는 말, 맡겨 주는 믿음, 배우는 재미가 더 오래가기도 해요. 본 과정에서 이 생각을 정리한 학자들(Maslow, Herzberg, Taylor)을 배워요.', '의욕이 높으면 그만두는 사람이 줄어 다시 뽑고 가르치는 돈을 아껴요.']]],
  ex: [['One manager supervises 6 team leaders. Each team leader supervises 8 workers. What is the span of control of a team leader?', '관리 범위', [['8', '바로 아래 사람만 세요.']]], ['Explain one benefit of a motivated workforce.', '이어서 쓰기', [['Motivated staff are less likely to leave,', '덜 그만둬요.'], ['so the firm spends less on recruitment and training.', '돈이 덜 들어요.']]]],
  miss: ['관리 범위에 아래의 모든 사람을 세는 실수.', '돈을 더 주면 늘 더 열심히 한다고 쓰는 실수.', '맡기면(delegate) 책임도 사라진다고 쓰는 실수. 마지막 책임은 남아요.'],
  q: [['An organisation chart shows…', '조직도가 보여 주는 것은?', ['who reports to whom|누가 누구에게 보고하는지', 'the profit|이익', 'the products|상품'], '사람 사이의 관계예요.'], ['A flat structure has…', '납작한 조직은?', ['few levels|층이 적어요', 'many levels|층이 많아요', 'no managers|관리자가 없어요'], '그래서 소식이 빨라요.'], ['Giving a task to someone below you is…', '아랫사람에게 일을 맡기는 것은?', ['delegation|위임', 'dismissal|해고', 'recruitment|채용'], '책임까지 넘기는 것은 아니에요.'], ['Which is a non-financial motivator?', '돈이 아닌 동기는?', ['praise|칭찬', 'a bonus|보너스', 'a pay rise|월급 인상'], '인정받는 기쁨이에요.']],
  P: [['span of control', 'the number of people directly under a manager', '관리 범위', '관리자가 바로 맡는 사람 수'], ['chain of command', 'the line along which orders are passed down', '명령 계통', '지시가 내려가는 줄'], ['delegation', 'passing authority for a task to someone below', '위임', '아랫사람에게 일의 권한을 맡김'], ['motivation', 'the desire to work hard', '동기 부여', '열심히 하려는 마음'], ['recruitment', 'finding and attracting new employees', '모집', '새 직원을 찾는 일'], ['labour turnover', 'the rate at which employees leave', '이직률', '직원이 그만두는 비율'], ['training', 'improving the skills of employees', '교육 훈련', '직원의 기술을 키움'], ['redundancy', 'losing a job because it is no longer needed', '정리 해고', '일자리가 없어져 그만둠']],
  core: ['회사는 사람이에요. 어떻게 잇고 어떻게 마음을 움직이느냐가 결과를 바꿔요.', [1, '층이 적은 조직의 좋은 점과 힘든 점은?', '소식이 빨리 가고 스스로 정할 일이 많지만, 관리자 한 사람이 맡을 사람이 많아져 바빠요.']] },
{ id: 'zb6', t: '사례 읽고 답 쓰기', en: 'Reading a case and writing answers', gen: ['uGrow', 'uShare'], g: 'jcase',
  b: ['사례(case)에서 회사 이름, 숫자, 문제를 먼저 밑줄 쳐요.', '답은 주장 → 까닭 → 그래서 → 이 회사에서는, 순서로 써요.', 'evaluate가 나오면 양쪽을 보고 마지막에 골라요.'],
  w: [['case study', '사례'], ['analyse', '분석하다 (까닭과 결과를 잇다)'], ['evaluate', '평가하다 (따져 보고 판단하다)'], ['justify', '근거를 대다'], ['however', '하지만'], ['therefore', '그러므로']], st: 'Always use evidence from the case study.',
  L: [['밑줄 세 가지', ['누가(회사와 크기), 무엇이 문제인가, 숫자는 무엇인가. 1분만 써서 밑줄을 치면 쓸 거리가 생겨요. 외운 이론만 쓰면 높은 점수까지 못 가요.']],
    ['“그래서”를 두 번', ['“광고를 하면 좋다”에서 멈추지 말고 이어 가세요. 광고를 하면 → <b>그래서</b> 동네 사람들이 알게 되고 → <b>그래서</b> 평일 손님이 늘어 매출이 오른다 → 임대료가 비싼 이 가게에는 특히 필요하다. 이어질수록 답이 깊어져요.']],
    ['명령어 읽기', ['<table class="tt"><tr><th>명령어</th><th>할 일</th></tr><tr><td>State / Identify</td><td>한 줄로 대기</td></tr><tr><td>Explain</td><td>까닭까지</td></tr><tr><td>Analyse</td><td>그래서를 두 번 이상</td></tr><tr><td>Evaluate</td><td>양쪽 + 판단</td></tr></table>', '배점이 시간이에요. 1점에 1분쯤으로 나눠 쓰되, 실제 시험의 시간과 배점을 보고 맞추세요.']]],
  ex: [['“Mia’s café has few customers on weekdays.” Explain one way to increase weekday sales.', '문장 잇기', [['Mia could offer a weekday lunch deal.', '주장.'], ['This makes lunch cheaper for local office workers,', '까닭.'], ['so more of them would visit on weekdays and revenue would rise.', '그래서.']]], ['Should a small bakery take a loan to open a second shop? Write a judgement.', '판단 쓰기', [['It depends on whether the first shop makes enough profit to pay the interest.', '조건을 달아요.'], ['As it only opened last year, it should wait.', '사례를 근거로 골라요.']]]],
  miss: ['회사 이름을 한 번도 안 쓰는 실수.', '장점만 늘어놓고 결론이 없는 실수.', '2점짜리에 한 쪽을 쓰는 실수.'],
  q: [['“Evaluate” means…', 'evaluate의 뜻은?', ['look at both sides and judge|양쪽을 보고 판단하기', 'copy the text|글 베끼기', 'give one word|한 단어 쓰기'], '마지막 판단이 꼭 있어야 해요.'], ['The best evidence comes from…', '가장 좋은 근거는?', ['the case study|사례', 'your friends|친구', 'your imagination|상상'], '숫자와 이름을 쓰세요.'], ['Which word introduces the other side?', '반대쪽을 꺼낼 때 쓰는 말은?', ['However|하지만', 'Therefore|그러므로', 'Because|왜냐하면'], '문장 앞에 쓰고 쉼표를 찍어요.'], ['A 2-mark question needs…', '2점짜리에는?', ['one or two short sentences|짧은 한두 문장', 'a full essay|에세이 한 편', 'no answer|안 써도 됨'], '배점만큼만 써요.']],
  P: [['state', 'give a short answer with no explanation', '말하기', '설명 없이 짧게 답하기'], ['explain', 'give a reason for your point', '설명하기', '까닭을 붙이기'], ['analyse', 'show a chain of cause and effect', '분석하기', '원인과 결과를 이어 가기'], ['evaluate', 'weigh up both sides and make a judgement', '평가하기', '양쪽을 따지고 판단하기'], ['calculate', 'work out a number and show your method', '계산하기', '풀이를 보이며 값을 구하기'], ['recommend', 'choose the best option and justify it', '추천하기', '가장 좋은 것을 골라 근거를 대기'], ['define', 'give the meaning of a term', '정의하기', '말의 뜻을 쓰기']],
  core: ['이론은 뼈, 사례는 살이에요. 둘 다 있어야 답이 돼요.', [1, '“광고를 하면 매출이 늘어난다”를 더 좋은 답으로 바꾸려면?', '누가 보고, 왜 오고, 이 회사의 어떤 문제가 풀리는지 그래서를 두 번 이상 이어요.']] }]);
/* 본 과정의 단원에 “먼저 알면 좋은 단원”으로 잇는다 */
const link = { c1: ['cb1', 'cb2'], c2: ['cb3'], c3: ['cb4', 'cb5'], c4: ['cb5'], c10: ['cb6'], bi1: ['bb2'], bi2: ['bb2'], bi3: ['bb1'], bi7: ['bb5'], bi8: ['bb3'], bi13: ['bb4'], bi21: ['bb6'], x1: ['fb6'], x2: ['fb1'], x3: ['fb2'], x5: ['fb1'], x7: ['fb4'], x15: ['fb3'], x9: ['fb5'], t4: ['tb1'], t3: ['tb3'], t15: ['tb4'], t8: ['tb5'], t10: ['tb5'], m5: ['f14'], m2: ['f16'], m6: ['f15'], b11: ['zb1'], b12: ['zb2'], b16: ['zb3'], b21: ['zb4'], b24: ['zb5'], b5: ['zb4'] };
for (const id in link) if (UNITS.some(u => u.id === id)) PRE[id] = [...new Set((PRE[id] || []).concat(link[id]))];
/* ---------- 기초 그림 ---------- */
const l = (pts, c, name) => ({ k: 'l', pts, c, name: name || '' }), a = (pts, c) => ({ k: 'a', pts, c, name: '' }), d = (x, y, X, Y) => ({ k: 'd', x, y, X: X || '', Y: Y || '' }), r = (x1, y1, x2, y2) => ({ k: 'r', x1, y1, x2, y2 }), t = (x, y, s, c) => ({ k: 't', x, y, s, c, pl: 1 }), o = (x, y) => ({ k: 'o', x, y }), S = (b, p, ko, en) => ({ b, p, ko, en }), K = 1.311, N0 = { noax: 1, x: '', y: '' };
const ring = (x, y, q, A = 0, B = 360, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const w = (A + (B - A) * i / n) * Math.PI / 180; return [x + q * Math.cos(w), y + q * K * Math.sin(w)]; }), fr = (x, y, w, h, c = 'ink') => l([[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], c), bx = (x, y, w, h, s, c = 'mute') => [a([[x, y], [x, y + h], [x + w, y + h], [x + w, y]], c), fr(x, y, w, h), ...(s ? [].concat(s).map((q, i, L) => t(x + w / 2, y + h / 2 + (L.length - 1) * 4 - i * 8, q)) : [])], bar = (x, w, h, c) => a([[x, 0], [x, h], [x + w, h], [x + w, 0]], c);
const B = (b, t0, s, z) => ({ t: t0, ...(z || N0), base: b, s });
const atom = (x, y, L, s) => [t(x, y, s), ...L.flatMap((n, i) => [l(ring(x, y, 10 + i * 9), i === L.length - 1 ? 'sup' : 'old'), ...Array.from({ length: n }, (_, j) => o(...ring(x, y, 10 + i * 9, 90 + j * 360 / n, 90 + j * 360 / n, 1)[0]))])];
Object.assign(GRAPHS, {
  junit: B(1, '눈금이 작아지면 숫자가 커진다', [
    S('길이', [...bx(8, 60, 84, 14, '1 m', 'good'), ...Array.from({ length: 10 }, (_, i) => bx(8 + i * 8.4, 34, 8.4, 14, '')).flat(), t(50, 24, '10 cm씩 열 칸 = 100 cm')], '같은 길이를 더 작은 칸으로 나눠 센 것뿐이에요.', 'One metre is equal to 100 centimetres.'),
    S('넓이', [a([[28, 14], [28, 14 + 44 * K], [72, 14 + 44 * K], [72, 14]], 'good'), ...Array.from({ length: 9 }, (_, i) => [l([[32.4 + i * 4.4, 14], [32.4 + i * 4.4, 14 + 44 * K]], 'old'), l([[28, 14 + (i + 1) * 4.4 * K], [72, 14 + (i + 1) * 4.4 * K]], 'old')]).flat(), fr(28, 14, 44, 44 * K, 'dem'), t(50, 80, '10 × 10 = 100칸'), t(50, 6, '한 변이 10배')], '한 변이 10배면 넓이는 100배, 부피는 1000배예요.', 'Area scales with the square of the length.')]),
  jread: B(1, '그래프를 말로 옮기기', [
    S('흐름', [l([[0, 10], [20, 42], [36, 62], [60, 73], [90, 74]], 'dem'), t(12, 60, '빠르게 늘고'), t(52, 56, '느려지다가'), t(78, 84, '거의 그대로')], '구간마다 한마디씩 붙이면 그래프 설명이 끝나요.', 'It rises quickly, then levels off.'),
    S('기울기', [l([[0, 14], [90, 82]], 'sup'), l([[20, 29.1], [70, 29.1], [70, 66.9]], 'old'), t(45, 22, '가로 차이'), t(82, 46, '세로 차이')], '세로 차이를 가로 차이로 나누면 한 칸에 얼마씩 변하는지 나와요.', 'Gradient = change in y ÷ change in x.')], { x: 'Time', y: 'Value' }),
  jineq: B(1, '부등식을 수직선에', (() => { const X = q => 50 + q * 8, base = [l([[6, 48], [94, 48]], 'axl'), ...[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].flatMap(q => [l([[X(q), 45], [X(q), 51]], 'ink'), t(X(q), 38, ('' + q).replace('-', '−'))])]; return [
    S('x > 2', [...base, l(ring(X(2), 60, 1.6), 'dem'), r(X(2) + 1.8, 60, 92, 60)], '빈 동그라미예요. 2는 들어가지 않아요.', 'An open circle shows that 2 is not included.'),
    S('−3 ≤ x < 1', [...base, o(X(-3), 60), l(ring(X(1), 60, 1.6), 'sup'), l([[X(-3), 60], [X(1) - 1.8, 60]], 'sup')], '−3은 들어가서 속을 채우고, 1은 빠져서 비워요.', 'A filled circle shows that the number is included.')]; })()),
  jstate: B('cbase', '고체, 액체, 기체', [
    S('고체', [fr(26, 10, 48, 76), ...Array.from({ length: 6 }, (_, i) => Array.from({ length: 4 }, (_, j) => l(ring(32.5 + i * 7, 15.5 + j * 9.2, 3.3), 'dem'))).flat()], '줄 맞춰 붙어서 제자리에서 떨기만 해요. 그래서 모양이 그대로예요.', 'In a solid, particles vibrate in fixed positions.'),
    S('액체', [fr(26, 10, 48, 76), ...[[31, 15.5], [38.8, 16], [46, 15.5], [53.4, 16.5], [60.8, 15.5], [68.4, 16], [34.5, 25.6], [42.4, 26], [49.8, 26.5], [57.2, 26], [65, 26.5], [31, 35.5], [38.6, 36], [46.2, 37], [53.8, 36.5], [61.4, 37], [69, 36]].map(([x, y]) => l(ring(x, y, 3.3), 'dem'))], '붙어 있지만 서로 지나다녀요. 그래서 그릇 모양을 따라가요.', 'In a liquid, particles can move past each other.'),
    S('기체', [fr(26, 10, 48, 76), ...[[33, 24, 5, 8], [54, 18, -6, 5], [67, 36, -4, 8], [41, 44, 6, 6], [60, 56, 6, -6], [33, 70, 5, 6], [50, 74, 6, -5], [68, 74, -4, -8]].flatMap(([x, y, p, q]) => [l(ring(x, y, 3.3), 'dem'), r(x + p * .75, y + q * .85, x + p * 1.5, y + q * 1.6)])], '멀리 떨어져 사방으로 날아다녀요. 그래서 잘 눌러져요.', 'In a gas, particles are far apart and move freely.')]),
  jatom: B('cbase', '원자의 껍질', [['나트륨', 'Na', [2, 8, 1], '바깥에 하나뿐이라 쉽게 줘요.', 'Sodium has one outer electron.'], ['염소', 'Cl', [2, 8, 7], '하나만 더 있으면 꽉 차서 쉽게 받아요.', 'Chlorine has seven outer electrons.'], ['네온', 'Ne', [2, 8], '바깥이 꽉 차 있어서 거의 반응하지 않아요.', 'Neon has a full outer shell.']].map(([b, s, L, ko, en]) => S(b, [...atom(50, 48, L, s), t(92, 10, L.join(', '))], ko, en))),
  jbond: B('cbase', '주고받기와 나눠 갖기', [
    S('이온 결합', [l(ring(24, 50, 15), 'dem'), l(ring(76, 50, 15), 'sup'), t(24, 50, 'Na'), t(76, 50, 'Cl'), o(39, 50), r(42, 50, 58, 50), t(50, 60, 'e⁻'), t(24, 18, 'Na⁺'), t(76, 18, 'Cl⁻')], '나트륨이 전자 하나를 넘겨요. 반대 전하가 되어 서로 끌어당겨요.', 'An electron is transferred from sodium to chlorine.'),
    S('공유 결합', [l(ring(38, 50, 17), 'dem'), l(ring(62, 50, 17), 'sup'), t(31, 50, 'H'), t(69, 50, 'H'), o(50, 55), o(50, 45), t(50, 14, 'H₂')], '겹친 곳의 전자 두 개를 함께 써요. 이 한 쌍이 결합 하나예요.', 'A covalent bond is a shared pair of electrons.')]),
  jbal: B('cbase', '원자의 수를 맞추기', [
    S('안 맞음', [...bx(6, 36, 36, 34, ['H₂ + O₂', 'H 2, O 2']), ...bx(58, 36, 36, 34, ['H₂O', 'H 2, O 1'], 'bad'), r(44, 53, 56, 53)], '오른쪽에 산소가 하나 모자라요. 원자는 사라질 수 없어요.', 'The oxygen atoms do not balance.'),
    S('맞춤', [...bx(6, 36, 36, 34, ['2H₂ + O₂', 'H 4, O 2'], 'good'), ...bx(58, 36, 36, 34, ['2H₂O', 'H 4, O 2'], 'good'), r(44, 53, 56, 53)], '앞에 2를 붙여 양쪽을 똑같이 했어요. 작은 숫자는 건드리지 않았어요.', '2H₂ + O₂ → 2H₂O')]),
  jmol: B('cbase', '1몰의 질량', [S('원소마다 다르다', [[12, 'C'], [24, 'Mg'], [32, 'S'], [56, 'Fe'], [64, 'Cu']].flatMap(([q, n], i) => [bar(6 + i * 18, 12, q * 1.35, i === 3 ? 'good' : 'mute'), t(12 + i * 18, q * 1.35 + 6, q + ' g'), t(12 + i * 18, -7, n)]), '모두 원자가 똑같이 6.02 × 10²³개예요. 질량만 달라요.', 'One mole of any element contains the same number of atoms.')], { x: ' ', y: 'Mass of 1 mol' }),
  jph: B('cbase', 'pH 눈금', [S('어디쯤일까', [...bx(6, 40, 38, 16, '산성', 'bad'), ...bx(44, 40, 12, 16, '중성'), ...bx(56, 40, 38, 16, '염기성', 'good'), ...[1, 3, 5, 7, 9, 11, 13].map(q => t(6 + q * 6.29, 31, '' + q)), ...[[1.4, '위산', 66], [2.6, '레몬', 78], [5.6, '빗물', 66], [7, '물', 78], [9.4, '비누', 66], [12.6, '하수구 세제', 66]].map(([q, s, y]) => t(6 + q * 6.29, y, s))], '한 칸 왼쪽으로 가면 H⁺가 10배예요.', 'Each step of 1 on the pH scale is a factor of 10.')]),
  jcell: B('bbase', '동물 세포와 식물 세포', [
    S('동물 세포', [l(ring(46, 48, 30), 'dem'), a(ring(42, 52, 9), 'mute'), l(ring(42, 52, 9), 'ink'), t(42, 52, '핵'), a(ring(62, 62, 5), 'bad'), a(ring(58, 28, 5), 'bad'), o(30, 28), o(34, 23), o(66, 44), t(88, 84, '세포막'), l([[80, 82], [68, 76]], 'old'), t(88, 60, '미토콘드리아'), l([[76, 61], [67.5, 62]], 'old'), t(10, 12, '리보솜'), l([[17, 15], [28.5, 26]], 'old')], '핵, 세포질, 세포막, 미토콘드리아, 리보솜이 있어요.', 'An animal cell has no cell wall.'),
    S('식물 세포', [fr(12, 8, 64, 82, 'sup'), fr(14.5, 11, 59, 76, 'dem'), a([[32, 26], [32, 64], [62, 64], [62, 26]], 'mute'), fr(32, 26, 30, 38), t(47, 45, '액포'), a(ring(24, 74, 5), 'good'), a(ring(66, 76, 5), 'good'), a(ring(66, 19, 5), 'good'), a(ring(23, 26, 6), 'mute'), l(ring(23, 26, 6), 'ink'), t(23, 26, '핵'), t(88, 50, '세포벽'), l([[82, 50], [77, 50]], 'old'), t(88, 76, '엽록체'), l([[82, 76], [71.5, 76]], 'old')], '바깥에 단단한 세포벽이 하나 더 있고 엽록체와 큰 액포가 있어요.', 'Plant cells also have a cell wall, chloroplasts and a large vacuole.')]),
  jdig: B('bbase', '긴 사슬을 자르기', [
    S('소화 전', [...Array.from({ length: 8 }, (_, i) => [l(ring(11.5 + i * 11, 50, 4), 'dem'), ...(i < 7 ? [l([[15.5 + i * 11, 50], [18.5 + i * 11, 50]], 'ink')] : [])]).flat(), t(50, 72, '녹말')], '포도당이 길게 이어져 있어서 창자 벽을 지나지 못해요.', 'Starch is a long chain of glucose molecules.'),
    S('소화 뒤', [...[[14, 40], [26, 58], [38, 38], [50, 60], [62, 42], [74, 58], [86, 40], [50, 34]].map(([x, y]) => l(ring(x, y, 4), 'dem')), t(50, 80, '포도당')], '하나씩 떨어져 작아져서 피로 들어갈 수 있어요.', 'Small glucose molecules can be absorbed.')]),
  jorg: B('bbase', '세포에서 몸까지', [S('점점 큰 묶음', ['cell|세포', 'tissue|조직', 'organ|기관', 'system|기관계', 'body|개체'].flatMap((s, i) => [...bx(2 + i * 19.8, 36, 16, 32, s.split('|').reverse(), i % 2 ? 'mute' : 'good'), ...(i < 4 ? [r(18.2 + i * 19.8, 52, 21.6 + i * 19.8, 52)] : [])]), '근육 세포 → 근육 조직 → 심장 → 순환계 → 사람이에요.', 'Cells → tissues → organs → organ systems → organism.')]),
  jpun: B('bbase', '네 칸 표', [['Aa', 'Aa', '3 : 1', '색칠한 한 칸만 aa예요. 겉모습은 3 : 1이에요.', 'Two heterozygous parents give a 3 : 1 ratio.'], ['Aa', 'aa', '1 : 1', '절반이 aa예요.', 'A heterozygous and a recessive parent give a 1 : 1 ratio.']].map(([P, Q, q, ko, en]) => S(`${P} × ${Q}`, [...[0, 1].flatMap(i => [0, 1].flatMap(j => { const g = [P[i], Q[j]].sort().join(''); return bx(34 + i * 22, 38 - j * 28, 22, 28, g, g === 'aa' ? 'bad' : 'mute'); })), t(45, 74, P[0]), t(67, 74, P[1]), t(27, 52, Q[0]), t(27, 24, Q[1]), t(90, 40, q)], ko, en))),
  jleaf: B('bbase', '들어가고 나오는 것', [
    S('광합성', [...bx(33, 34, 34, 32, ['잎', '포도당을 만듦'], 'good'), r(8, 62, 31, 56), r(8, 30, 31, 42), r(50, 90, 50, 69), r(69, 50, 92, 50), t(12, 72, 'CO₂'), t(12, 21, '물'), t(57, 84, '빛'), t(84, 59, 'O₂')], '빛이 있을 때만 해요.', 'Carbon dioxide + water → glucose + oxygen'),
    S('호흡', [...bx(33, 34, 34, 32, ['모든 세포', '에너지를 꺼냄']), r(8, 62, 31, 56), r(8, 30, 31, 42), r(69, 56, 92, 62), r(69, 42, 92, 34), t(12, 72, 'O₂'), t(12, 21, '포도당'), t(86, 72, 'CO₂'), t(86, 25, '물')], '밤낮으로 해요. 식물도 해요.', 'Glucose + oxygen → carbon dioxide + water')]),
  jvar: B('bbase', '변인은 어느 축에?', [
    S('축', [l([[8, 14], [24, 34], [40, 54], [56, 66], [72, 71], [88, 73]], 'dem'), ...[[8, 14], [24, 34], [40, 54], [56, 66], [72, 71], [88, 73]].map(p => o(...p)), t(64, 14, '가로: 내가 바꾼 것'), t(24, 88, '세로: 내가 잰 것')], '빛의 세기를 바꾸고 거품의 수를 쟀어요. 온도는 똑같이 두었어요.', 'The independent variable goes on the x-axis.'),
    S('튀는 점', [l([[4, 10], [90, 78]], 'dem'), ...[[8, 14], [24, 25], [40, 38], [56, 80], [72, 64], [88, 77]].map(p => o(...p)), l(ring(56, 80, 4), 'sup'), t(40, 86, '이상값', 'sup')], '하나만 흐름에서 벗어났어요. 다시 재거나 빼고, 뺐다고 써요.', 'An anomaly does not fit the pattern.')], { x: 'Light intensity', y: 'Bubbles per minute' }),
  jbiz: B('zbase', '커피 한 잔의 돈', [S('나눠 보면', [...bx(12, 8, 28, 80, '판 값 £4.50'), ...bx(54, 8, 28, 8, '', 'bad'), ...bx(54, 16, 28, 50, ['임대료, 월급,', '전기료']), ...bx(54, 66, 28, 22, '이익', 'good'), t(90, 12, '재료')], '재료를 뺀 나머지가 부가가치예요. 거기서 다른 비용까지 내고 남은 것이 이익이에요.', 'Value added is not the same as profit.')]),
  jown: B('zbase', '주인이 늘어나면', [S('네 가지', [['Sole trader', '한 사람'], ['Partnership', '몇 사람'], ['Ltd', '아는 주주'], ['plc', '누구나']].flatMap(([x, y], i) => bx(2 + i * 24.5, 34, 22.5, 30, [x, y], i < 2 ? 'bad' : 'good')).concat([t(25, 74, '보통 무한책임'), t(75, 74, '유한책임'), r(10, 22, 90, 22), t(50, 12, '모을 수 있는 돈이 커져요')]), '오른쪽으로 갈수록 큰돈을 모을 수 있지만 절차와 간섭이 많아져요.', 'Limited companies can raise more finance.')]),
  jstp: B('zbase', '나누고 고르기', [
    S('시장 나누기', [...bx(8, 24, 28, 44, ['달리기', '선수']), ...bx(36, 24, 28, 44, ['멋을 내는', '학생']), ...bx(64, 24, 28, 44, ['편한 신발을', '찾는 어르신']), t(50, 78, '운동화 시장')], '같은 운동화라도 바라는 것이 달라요.', 'Segmentation divides the market into groups.'),
    S('하나 고르기', [...bx(8, 24, 28, 44, ['달리기', '선수']), ...bx(36, 24, 28, 44, ['멋을 내는', '학생'], 'good'), ...bx(64, 24, 28, 44, ['편한 신발을', '찾는 어르신']), r(50, 90, 50, 71)], '한 조각에 맞춰 상품, 가격, 장소, 홍보를 정해요.', 'The firm targets one segment.')]),
  jbe: B('zbase', '언제부터 남을까', [S('손익분기', [a([[0, 0], [0, 26], [46.8, 52]], 'bad'), a([[46.8, 52], [80, 88.9], [80, 70.4]], 'good'), l([[0, 0], [80, 88.9]], 'dem', '매출'), l([[0, 26], [80, 70.4]], 'sup', '총비용'), l([[0, 26], [90, 26]], 'old'), o(46.8, 52), t(78, 19, '고정비'), t(9, 20, '손실'), t(76, 76, '이익'), t(36, 62, '손익분기점')], '왼쪽은 고정비를 못 갚은 때, 오른쪽은 남기 시작한 때예요.', 'At break-even, total revenue equals total cost.')], { x: 'Output', y: '£' }),
  jorgc: B('zbase', '높은 조직과 납작한 조직', [
    S('층이 많을 때', [...[[50, 80, 32, 68], [50, 80, 68, 68], [32, 56, 21, 44], [32, 56, 41, 44], [68, 56, 59, 44], [68, 56, 79, 44], ...[21, 41, 59, 79].flatMap(x => [[x, 32, x - 4.5, 21], [x, 32, x + 4.5, 21]])].map(([p, q, u, w]) => l([[p, q], [u, w]], 'old')), ...bx(41, 80, 18, 13, '점장', 'good'), ...bx(23, 56, 18, 13, '매니저'), ...bx(59, 56, 18, 13, '매니저'), ...[13, 33, 51, 71].flatMap(x => bx(x, 32, 16, 13, '팀장')), ...[21, 41, 59, 79].flatMap(x => [...bx(x - 8, 10, 7, 11, ''), ...bx(x + 1, 10, 7, 11, '')])], '한 사람이 맡는 수가 적어 잘 돌보지만 소식이 여러 층을 거쳐요.', 'A tall structure has a narrow span of control.'),
    S('층이 적을 때', [...[4, 17, 30, 43, 56, 69, 82].map(x => l([[50, 68], [x + 6, 42]], 'old')), ...bx(41, 68, 18, 14, '점장', 'good'), ...[4, 17, 30, 43, 56, 69, 82].flatMap(x => bx(x, 28, 12, 14, '직원'))], '빠르고 스스로 정할 일이 많지만 점장이 일곱 명을 직접 맡아요.', 'A flat structure has a wide span of control.')]),
  jcase: B('zbase', '답을 이어 가는 네 걸음', [S('한 문단', [['주장', '점심 할인'], ['까닭', '더 싸다'], ['그래서', '손님이 는다'], ['그래서', '매출 증가']].flatMap(([x, y], i) => [...bx(1 + i * 25, 38, 21, 32, [x, y], i > 1 ? 'good' : 'mute'), ...(i < 3 ? [r(22.4 + i * 25, 54, 25.6 + i * 25, 54)] : [])]).concat([t(50, 22, '마지막에 이 회사의 이름과 숫자를 붙여요')]), '그래서가 두 번 이어지면 분석이 깊어져요.', 'Build a chain of reasoning.')])
});
}

;
/* 화학을 경제, 경영과 같은 깊이로. DEEP(단원, 글): 한 줄이 하나다.
   S 제목 :: 문단 ¶ 문단   E 문제 :: 한국어 :: 줄 ~ 까닭 ;; 줄 ~ 까닭   M 실수   T 긴 답안 요령   W 영어=한국어; …   Q 문제 | 한국어 | 정답 ; 오답 ; 오답 ; 오답 | 풀이 */
var DEEP = (id, txt) => {
  const u = UNITS.find(x => x.id === id), L = LESSONS[id]; if (!u) throw new Error('deep ' + id);
  for (const line of txt.trim().split('\n')) {
    const k = line[0], b = line.slice(2).trim(), sp = s => b.split(s).map(x => x.trim());
    if (k === 'S') { const [t, p] = sp(' :: '); L.secs.push([t, p.split(' ¶ ')]); }
    else if (k === 'E') { const [q, ko, st] = sp(' :: '); L.ex.push([q, ko, st.split(' ;; ').map(x => x.split(' ~ '))]); }
    else if (k === 'M') L.miss.push(b);
    else if (k === 'T') (L.essay = L.essay || []).push(b);
    else if (k === 'W') { const has = new Set(u.terms.map(x => x[0].toLowerCase())); for (const w of b.split('; ')) { const i = w.indexOf('='), e = w.slice(0, i).trim(), h = w.slice(i + 1).trim(); if (i < 1 || !h) throw new Error('word ' + id + ' ' + w); if (!has.has(e.toLowerCase())) { u.terms.push([e, h]); has.add(e.toLowerCase()); } } }
    else if (k === 'Q') { const [q, ko, o, how] = sp(' | '), P = o.split(' ; ').map(x => x.trim()); if (P.length !== 4 || !how) throw new Error('q ' + id + ' ' + q); u.q.push([q, ko, P, how]); }
    else throw new Error('line ' + id + ' ' + line.slice(0, 40));
  }
};
DEEP('c1', `
S 모형은 왜 계속 바뀌었을까 :: 돌턴은 원자를 더 쪼갤 수 없는 공이라고 했어요. 톰슨이 전자를 찾아내 푸딩에 건포도가 박힌 모양을 그렸고, 러더퍼드는 얇은 금박에 알파 입자를 쏘았더니 대부분은 지나가고 아주 조금만 튕겨 나와서 <b>가운데 작고 무거운 핵</b>이 있다고 결론지었어요. ¶ 보어는 전자가 정해진 에너지의 껍질에만 있다고 했고, 지금은 전자가 있을 확률이 높은 곳을 오비탈이라고 불러요. 시험에서는 “어떤 실험 결과가 어떤 생각을 바꿨나”를 이어서 물어요.
S 빛의 줄무늬가 알려 준 것 :: 수소에 전기를 걸고 나온 빛을 프리즘에 통과시키면 무지개가 아니라 가는 선 몇 개만 나와요. 전자가 높은 층에서 낮은 층으로 떨어질 때 그 차이만큼의 빛을 내기 때문이에요. 계단에서는 계단과 계단 사이에 서 있을 수 없는 것과 같아요. ¶ 선이 띄엄띄엄하다는 것은 <b>에너지가 정해진 값만 있다</b>는 증거예요. 위로 갈수록 선의 간격이 좁아지다가 한곳에 모이는데, 거기까지의 에너지가 이온화 에너지예요.
S 상대 원자 질량을 재는 기계 :: 질량 분석기는 네 단계예요. 이온으로 만들고(ionisation), 전기장으로 빠르게 하고(acceleration), 날아가는 시간이나 휘는 정도로 나누고(separation), 세요(detection). ¶ 가벼운 이온이 먼저 도착해요. 그래프의 가로는 m/z, 세로는 얼마나 많은가예요. 전하가 +1이면 m/z가 곧 질량이에요. 봉우리의 위치와 높이를 곱해 더하고 전체 높이로 나누면 A<sub>r</sub>이 나와요.
E A sample of magnesium is 79.0% ²⁴Mg, 10.0% ²⁵Mg and 11.0% ²⁶Mg. Calculate the relative atomic mass. :: 봉우리에서 평균 구하기 :: (24 × 79.0) + (25 × 10.0) + (26 × 11.0) = 2432 ~ 질량에 비율을 곱해 더해요. ;; 2432 ÷ 100 = 24.3 ~ 100으로 나눠요. 유효숫자 3자리예요.
M 질량 스펙트럼의 가장 큰 봉우리를 언제나 분자량으로 읽는 실수. 가장 오른쪽의 분자 이온 봉우리(M⁺)를 봐요.
T 이온화 에너지를 비교할 때는 핵전하, 거리, 가림(shielding) 세 가지를 모두 말하고 마지막에 “so more / less energy is needed”로 끝내세요.
T 예외를 물으면 오비탈로 답해요. Mg보다 Al이 낮은 것은 3p가 3s보다 높아서, P보다 S가 낮은 것은 3p에 짝지은 전자가 서로 밀어서예요.
W nucleus=원자핵; sub-shell=부껍질 (s, p, d); shielding effect=가림 효과; nuclear charge=핵전하; successive ionisation energies=차례 이온화 에너지; emission spectrum=방출 스펙트럼; abundance=존재 비율; energy level=에너지 준위; mass-to-charge ratio (m/z)=질량 대 전하 비
Q In Rutherford’s experiment, most alpha particles passed straight through the foil. This shows that… | 대부분의 알파 입자가 그대로 지나간 까닭은? | the atom is mostly empty space ; the nucleus is large ; electrons are heavy ; the foil was too thin to see | 거의 빈 공간이라 부딪힐 것이 없었어요.
Q The first ionisation energy of aluminium is lower than that of magnesium because… | Al의 첫째 이온화 에너지가 Mg보다 낮은 까닭은? | the outer electron of Al is in a higher-energy 3p sub-shell ; Al has fewer protons ; Al has fewer shells ; Mg is a gas | 3p가 3s보다 에너지가 높고 3s에 조금 가려져요.
Q Which equation shows the first ionisation of sodium? | 나트륨의 첫째 이온화를 나타낸 식은? | Na(g) → Na⁺(g) + e⁻ ; Na(s) → Na⁺(g) + e⁻ ; Na(g) + e⁻ → Na⁻(g) ; Na⁺(g) → Na²⁺(g) + e⁻ | 기체 상태의 원자에서 전자 하나를 떼요.
Q In a mass spectrum, the height of each peak shows the… | 질량 스펙트럼에서 봉우리의 높이는? | relative abundance of each isotope ; mass of each isotope ; charge of each ion ; number of shells | 가로가 질량, 세로가 양이에요.
Q Lines in an emission spectrum are separate, not continuous, because… | 선 스펙트럼이 띄엄띄엄한 까닭은? | electrons have only certain fixed energies ; atoms are moving ; the light is too weak ; the nucleus is positive | 층과 층 사이의 에너지는 없어요.
`);
DEEP('c2', `
S 네 가지 구조를 한눈에 :: 물질의 성질은 <b>어떤 입자가 어떤 힘으로 붙어 있나</b>로 정해져요. 거대 이온(NaCl), 거대 공유(다이아몬드, SiO₂), 금속(Cu), 단순 분자(I₂, 얼음)의 네 가지예요. ¶ <table class="tt"><tr><th>구조</th><th>녹는점</th><th>전기</th></tr><tr><td>거대 이온</td><td>높음</td><td>녹거나 물에 풀리면</td></tr><tr><td>거대 공유</td><td>매우 높음</td><td>안 통함 (흑연은 통함)</td></tr><tr><td>금속</td><td>대체로 높음</td><td>고체에서도</td></tr><tr><td>단순 분자</td><td>낮음</td><td>안 통함</td></tr></table>
S 다이아몬드와 흑연은 둘 다 탄소 :: 다이아몬드는 탄소 하나가 네 이웃과 정사면체로 이어져 가장 단단해요. 흑연은 세 이웃과만 이어져 평평한 층이 되고, 남은 전자 하나가 층을 따라 돌아다녀 전기가 통해요. 층끼리는 약한 런던 힘뿐이라 미끄러져서 연필심과 윤활제로 써요. ¶ 그래핀은 흑연의 한 층이에요. 얇은데 강하고 전기가 잘 통해서 새 재료로 연구해요. 같은 원소라도 배열이 다르면 성질이 이만큼 달라져요.
S 배위 결합과 녹는점 비교 :: 공유 결합의 전자쌍을 한쪽이 모두 내놓으면 배위 결합(dative covalent)이에요. NH₃가 비공유 전자쌍을 H⁺에게 주면 NH₄⁺가 돼요. 생긴 뒤에는 다른 결합과 똑같아요. 그림에서는 화살표로 그려요. ¶ 이온 결합의 세기는 <b>전하가 클수록, 이온이 작을수록</b> 커요. MgO(2+, 2−)가 NaCl(1+, 1−)보다 훨씬 높은 온도에서 녹는 까닭이에요.
E Explain why graphite conducts electricity but diamond does not. :: 흑연과 다이아몬드 :: In graphite, each carbon atom forms only three covalent bonds. ~ 결합 수부터 말해요. ;; The fourth electron is delocalised and can move along the layers. ~ 움직이는 전자가 있어요. ;; In diamond, all four outer electrons are used in bonds, so no electrons are free to move. ~ 비교의 다른 쪽도 꼭 써요.
M 이온 결합 물질의 녹는점을 “분자 사이의 힘”으로 설명하는 실수. 분자가 없어요.
T 성질을 설명할 때 구조 이름 → 입자 → 힘 → 필요한 에너지 → 성질 순서로 쓰면 빠지는 점수가 없어요.
T “covalent bonds are strong, so it boils at a high temperature”는 거대 구조에만 맞아요. 단순 분자는 분자 사이의 힘을 말해야 해요.
W giant covalent structure=거대 공유 구조; simple molecular=단순 분자; delocalised electrons=자유 전자; dative covalent bond=배위 결합; bond angle=결합각; tetrahedral=정사면체의; polar molecule=극성 분자; London forces=런던 힘; malleable=두드려 펼 수 있는
Q Which substance has a giant covalent structure? | 거대 공유 구조는? | silicon dioxide ; carbon dioxide ; iodine ; sodium chloride | SiO₂는 분자가 없고 끝없이 이어져 있어요.
Q Graphite is a good lubricant because… | 흑연이 윤활제로 좋은 까닭은? | weak forces between its layers let them slide ; it has a low melting point ; its covalent bonds are weak ; it is an ionic solid | 층 사이의 힘만 약해요.
Q Which has the highest melting point? | 녹는점이 가장 높은 것은? | MgO ; NaCl ; KBr ; NaI | 전하가 2+와 2−이고 이온이 작아서 가장 세게 끌어당겨요.
Q In NH₄⁺, the dative covalent bond forms when… | NH₄⁺의 배위 결합은 어떻게 생길까? | nitrogen donates a lone pair to H⁺ ; hydrogen donates two electrons ; an electron is transferred to N ; two N atoms share electrons | H⁺에는 전자가 없어서 N이 둘 다 내놓아요.
Q The boiling points of the alkanes increase with chain length because… | 알케인이 길수록 끓는점이 높은 까닭은? | London forces become stronger ; covalent bonds become stronger ; hydrogen bonds form ; the molecules become ionic | 전자가 많고 닿는 면이 넓어져요.
`);
DEEP('c3', `
S 반응식이 곧 조리법 :: 2H₂ + O₂ → 2H₂O는 “수소 2몰과 산소 1몰로 물 2몰”이라는 조리법이에요. 계수는 언제나 <b>몰의 비</b>예요. 기체라면 온도와 압력이 같을 때 부피의 비이기도 해요. 수소 50 cm³가 모두 타려면 산소 25 cm³가 필요해요. ¶ 상온 상압(RTP)에서 기체 1몰은 종류와 상관없이 24 dm³예요. 수소든 이산화탄소든 같아요. 입자가 워낙 멀리 떨어져 있어서 크기가 거의 상관없기 때문이에요.
S 결정 속에 숨은 물 :: 파란 황산구리 CuSO₄·5H₂O는 구리염 하나마다 물 다섯이 들어 있어요. 이런 물을 결정수라고 해요. 데우면 물이 날아가 흰 가루가 돼요. ¶ x를 구하는 실험은 이렇게 해요. 도가니에 넣어 재고, 데우고, 식혀서 다시 재요. <b>무게가 더 안 줄 때까지(constant mass)</b> 되풀이해요. 줄어든 무게가 물이에요. 물의 몰을 남은 염의 몰로 나누면 x예요.
S 왜 100%가 안 될까 :: 수득률이 낮은 까닭은 정해져 있어요. 반응이 끝까지 안 갔거나(평형), 다른 반응이 끼어들었거나, 거르고 옮기다 흘렸거나예요. 문제의 상황에 맞춰 골라 쓰세요. ¶ 원자 경제성이 높으면 버리는 것이 적어 환경에도 좋고 돈도 아껴요. 첨가 반응은 생성물이 하나라 100%예요. 치환 반응은 떨어져 나온 것이 있어서 늘 100%보다 작아요.
E 2.50 g of hydrated copper sulfate, CuSO₄·xH₂O, gives 1.60 g of anhydrous CuSO₄ on heating. Find x. (Mᵣ: CuSO₄ 159.6, H₂O 18.0) :: 결정수 구하기 :: mass of water = 2.50 − 1.60 = 0.90 g ~ 줄어든 만큼이 물이에요. ;; moles: 1.60 ÷ 159.6 = 0.0100, 0.90 ÷ 18.0 = 0.050 ~ 둘 다 몰로 바꿔요. ;; 0.050 ÷ 0.0100 = 5, so x = 5 ~ 염 1몰에 물이 몇 몰인지예요.
M 한계 반응물을 질량이 작은 쪽으로 고르는 실수. 몰을 계수로 나눠 비교해요.
T 계산은 줄마다 “moles of … =”라고 이름을 붙이세요. 답이 틀려도 과정 점수를 받을 수 있어요.
T 수득률이 낮은 까닭을 물으면 두 가지 이상을 쓰고, 이 반응에서 왜 그런지 한마디 붙이세요.
W reactant / product=반응물 / 생성물; balanced equation=균형 맞춘 반응식; coefficient=계수; molar ratio=몰비; theoretical yield=이론 수득량; hydrated / anhydrous salt=수화염 / 무수염; water of crystallisation=결정수; constant mass=더 변하지 않는 질량; room temperature and pressure (RTP)=상온 상압
Q 20 cm³ of CH₄ burns completely: CH₄ + 2O₂ → CO₂ + 2H₂O. What volume of O₂ is needed? | 메테인 20 cm³를 태우는 데 필요한 산소는? | 40 cm³ ; 20 cm³ ; 10 cm³ ; 60 cm³ | 부피의 비도 1 : 2예요.
Q In a crystallisation experiment, the solid is heated to constant mass to make sure that… | 무게가 더 안 변할 때까지 데우는 까닭은? | all the water has been removed ; the solid has melted ; the salt has decomposed ; the crucible is clean | 물이 남아 있으면 계속 줄어요.
Q Which type of reaction always has 100% atom economy? | 원자 경제성이 늘 100%인 반응은? | addition ; substitution ; elimination ; hydrolysis | 생성물이 하나뿐이에요.
Q A student obtains 4.0 g of product. The theoretical yield is 5.0 g. The percentage yield is… | 수득률은? | 80% ; 125% ; 20% ; 1.25% | 4.0 ÷ 5.0 × 100이에요.
Q How many moles of oxygen atoms are in 0.5 mol of CO₂? | CO₂ 0.5몰에 든 산소 원자는? | 1.0 mol ; 0.5 mol ; 2.0 mol ; 0.25 mol | 분자 하나에 O가 둘이에요.
`);
DEEP('c14', `
S 입자가 벽을 두드리는 소리 :: 압력은 기체 입자가 벽에 부딪히는 힘이에요. 부피를 반으로 줄이면 벽까지 가는 길이 짧아져 두 배 자주 부딪히고, 압력이 두 배가 돼요. 온도를 올리면 더 빠르고 세게 부딪혀요. ¶ 이 생각을 <b>기체 분자 운동론</b>이라고 해요. 다섯 가지를 놓아요. 입자는 쉬지 않고 제멋대로 움직인다, 입자의 크기는 없는 셈 친다, 서로 당기지 않는다, 부딪혀도 에너지를 잃지 않는다, 평균 운동 에너지는 절대 온도에 비례한다.
S 섞인 기체는 각자 제 몫 :: 질소와 산소가 한 통에 있으면 저마다 혼자 있을 때처럼 벽을 두드려요. 각자의 몫을 부분 압력이라 하고, 다 더하면 전체 압력이에요(돌턴의 법칙). ¶ 몫은 몰의 비로 나눠요. 전체가 100 kPa이고 산소가 21%면 산소의 부분 압력은 21 kPa예요. 높은 산에서 숨이 찬 까닭은 비율이 아니라 전체 압력이 낮아져 이 21%의 몫이 작아지기 때문이에요.
S 실험으로 Mᵣ 재기 :: 주사기에 액체를 조금 담아 무게를 재고, 뜨거운 기체 주사기 속에 넣어 기화시킨 다음 빈 주사기를 다시 재요. 차이가 들어간 질량이에요. 부피와 온도와 압력을 읽어 PV = nRT에 넣어요. ¶ 틀리는 까닭은 세 가지예요. 바늘 끝에서 액체가 날아가 버림, 다 기화하지 않음, 주사기의 온도가 고르지 않음. 저마다 M<sub>r</sub>을 크게 만드는지 작게 만드는지 따져 보세요.
E A gas occupies 240 cm³ at 100 kPa. The volume is changed to 160 cm³ at the same temperature. Find the new pressure. :: 보일의 법칙 :: P₁V₁ = P₂V₂ ~ 온도와 몰이 그대로예요. ;; 100 × 240 = P₂ × 160 ~ 양쪽의 단위가 같으면 바꾸지 않아도 돼요. ;; P₂ = 150 kPa ~ 줄였으니 커져야 맞아요.
M 부피를 cm³ 그대로 pV = nRT에 넣는 실수. m³로 바꾸려면 10⁶으로 나눠요.
T PV = nRT 문제는 첫 줄에 바꾼 단위를 모두 적어 두세요. 여기서 점수가 가장 많이 갈려요.
T 실제 기체가 벗어나는 까닭은 “입자의 부피”와 “입자 사이의 끌림” 두 가지를 모두 쓰고, 언제 커지는지 붙이세요.
W kinetic theory of gases=기체 분자 운동론; partial pressure=부분 압력; mole fraction=몰 분율; Boyle’s law=보일의 법칙; Charles’ law=샤를의 법칙; collision=충돌; pascal (Pa)=파스칼 (압력 단위); gas syringe=기체 주사기; vaporise=기화시키다
Q According to kinetic theory, gas pressure is caused by… | 기체의 압력은 무엇 때문에 생길까? | particles colliding with the walls ; particles attracting each other ; particles expanding ; gravity on the gas | 벽을 두드리는 힘이에요.
Q A gas at 27 °C is heated at constant pressure until its volume doubles. The new temperature is… | 부피가 두 배가 되는 온도는? | 327 °C ; 54 °C ; 600 °C ; 300 °C | 300 K의 두 배는 600 K, 곧 327 °C예요.
Q Air contains 21% oxygen. At a total pressure of 100 kPa, the partial pressure of oxygen is… | 산소의 부분 압력은? | 21 kPa ; 100 kPa ; 79 kPa ; 2.1 kPa | 전체의 21%예요.
Q Which gas would deviate most from ideal behaviour? | 이상 기체에서 가장 많이 벗어나는 것은? | ammonia ; helium ; hydrogen ; neon | 분자 사이에 수소 결합이 있어요.
Q Which is NOT an assumption about an ideal gas? | 이상 기체의 가정이 아닌 것은? | Particles attract each other strongly. ; Particles have negligible volume. ; Collisions are elastic. ; Particles move randomly. | 서로 당기지 않는다고 놓아요.
`);
DEEP('c4', `
S 거꾸로 재는 적정 :: 석회석처럼 물에 안 녹는 것은 바로 적정할 수 없어요. 그래서 산을 <b>넉넉히</b> 넣어 다 반응시키고, 남은 산을 염기로 적정해요. 처음 넣은 산에서 남은 산을 빼면 석회석이 쓴 산이 나와요. 이것이 역적정(back titration)이에요. ¶ 편의점에 만 원을 들고 가서 거스름돈을 세면 물건값을 아는 것과 같아요.
S 산화 환원도 적정한다 :: 과망가니즈산 칼륨(보라색)은 스스로 색이 바뀌어서 지시약이 필요 없어요. Fe²⁺와 만나면 색이 사라지다가, Fe²⁺가 다 없어지면 옅은 분홍이 남아요. 그때가 끝점이에요. ¶ 5Fe²⁺ + MnO₄⁻ + 8H⁺ → 5Fe³⁺ + Mn²⁺ + 4H₂O. 몰의 비가 5 : 1이라는 것이 계산의 열쇠예요. 철분제 한 알에 든 철을 이렇게 재요.
S 뷰렛을 다루는 손 :: 먼저 넣을 용액으로 뷰렛을 헹궈요. 물로 헹구고 그냥 쓰면 용액이 묽어져요. 삼각 플라스크는 물로 헹궈도 돼요. 이미 들어 있는 몰은 물을 더해도 변하지 않으니까요. ¶ 꼭지 아래의 공기 방울을 빼고, 깔때기를 치우고, 눈높이를 맞추고, 흰 종이를 깔아요. 이런 까닭 하나하나가 “왜 그렇게 하나요?” 문제로 나와요.
E 1.00 g of impure CaCO₃ is added to 50.0 cm³ of 0.500 mol dm⁻³ HCl. The excess acid needs 25.0 cm³ of 0.300 mol dm⁻³ NaOH. Find the percentage of CaCO₃. (Mᵣ = 100) :: 역적정 :: HCl added = 0.0500 × 0.500 = 0.0250 mol; left = 0.0250 × 0.300 = 0.00750 mol ~ 넣은 것과 남은 것. ;; HCl used = 0.0175 mol, so CaCO₃ = 0.00875 mol ~ CaCO₃ + 2HCl이라 반으로 나눠요. ;; 0.00875 × 100 = 0.875 g, so 87.5% ~ 1.00 g으로 나눠요.
M 25.0 cm³만 덜어 썼는데 250 cm³ 전체로 키우는 것을 잊는 실수.
T 실험 방법을 물으면 “기구 이름 + 양 + 까닭”을 한 문장에 담으세요. “Use a pipette to transfer 25.0 cm³, because it is more accurate.”처럼요.
T 정확도를 높이는 방법은 concordant, white tile, dropwise 같은 말로 구체적으로 써요.
W back titration=역적정; volumetric flask=부피 플라스크; aliquot=일정하게 덜어 낸 양; meniscus=메니스커스; titre=적정값; equivalence point=당량점; rinse=헹구다; dropwise=한 방울씩; primary standard=일차 표준 물질
Q Why is a back titration used for calcium carbonate? | 탄산칼슘에 역적정을 쓰는 까닭은? | It is insoluble in water. ; It is a strong acid. ; It is coloured. ; It is too expensive. | 녹지 않아서 바로 적정할 수 없어요.
Q Rinsing the conical flask with water before a titration… | 삼각 플라스크를 물로 헹구면? | has no effect on the titre ; makes the titre too large ; makes the titre too small ; changes the indicator | 들어 있는 몰은 그대로예요.
Q In a titration with KMnO₄, the end point is shown by… | KMnO₄ 적정의 끝점은? | a permanent pale pink colour ; a blue colour ; a white precipitate ; bubbles | 과망가니즈산이 조금 남은 거예요.
Q MnO₄⁻ reacts with Fe²⁺ in a 1 : 5 ratio. 0.0010 mol of MnO₄⁻ reacts with… | MnO₄⁻ 0.0010몰과 반응하는 Fe²⁺는? | 0.0050 mol of Fe²⁺ ; 0.0010 mol of Fe²⁺ ; 0.0002 mol of Fe²⁺ ; 0.010 mol of Fe²⁺ | 다섯 배예요.
Q An air bubble in the burette tip escapes during the titration. The titre will be… | 뷰렛 끝의 공기 방울이 적정하는 동안 빠지면 적정값은? | too large ; too small ; unchanged ; zero | 방울이 있던 자리만큼 더 쓴 것처럼 읽혀요.
`);
DEEP('c5', `
S 3주기를 걸어 보기 :: Na, Mg, Al은 금속이고 자유 전자가 1개, 2개, 3개로 늘어 녹는점이 올라가요. Si는 거대 공유 구조라 가장 높고, P₄, S₈, Cl₂, Ar은 분자 사이의 힘만 있어 뚝 떨어져요. S₈이 P₄보다 높은 것은 분자가 커서 런던 힘이 세기 때문이에요. ¶ 산화물도 흐름이 있어요. Na₂O와 MgO는 염기성, Al₂O₃는 산과도 염기와도 반응하는 <b>양쪽성</b>, SiO₂부터 SO₃까지는 산성이에요. 왼쪽은 이온 결합, 오른쪽은 공유 결합이기 때문이에요.
S 전이 원소는 왜 색이 있을까 :: 전이 원소는 부분적으로 채워진 d 오비탈을 가진 이온을 만들어요. 그래서 산화수가 여러 가지이고(Fe²⁺, Fe³⁺), 색이 있고, 촉매로 잘 써요. ¶ d 전자가 빛의 일부를 흡수해 높은 층으로 뛰고, 남은 빛이 우리 눈에 보여요. Cu²⁺가 파란 것은 붉은빛을 먹었기 때문이에요. Zn²⁺는 d가 꽉 차서 색이 없어요.
S 반쪽 반응식을 합치기 :: 산화 반쪽과 환원 반쪽의 전자 수를 똑같이 맞춰 더하면 전체 반응식이에요. Fe²⁺ → Fe³⁺ + e⁻에 5를 곱하고, MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O와 더해요. 전자가 지워지지 않았다면 덜 맞춘 거예요. ¶ 마지막에 <b>원자와 전하를 둘 다</b> 세어 확인하세요. 왼쪽 전하 5(+2) − 1 + 8 = +17, 오른쪽 5(+3) + 2 = +17로 같아요.
E Combine Fe²⁺ → Fe³⁺ + e⁻ and Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O. :: 전자를 맞춰 더하기 :: 6Fe²⁺ → 6Fe³⁺ + 6e⁻ ~ 전자를 6개로 맞춰요. ;; Cr₂O₇²⁻ + 14H⁺ + 6Fe²⁺ → 2Cr³⁺ + 7H₂O + 6Fe³⁺ ~ 더하고 전자를 지워요. ;; Charges: −2 + 14 + 12 = +24 and 6 + 18 = +24 ~ 전하도 같아야 맞아요.
M 산화제를 “산화되는 물질”이라고 쓰는 실수. 산화제는 자신이 환원돼요.
T 주기의 흐름을 설명할 때 “same shielding, more protons”를 꼭 쓰세요. 이 둘이 빠지면 점수가 반으로 줄어요.
T 산화 환원을 보이라는 문제는 산화수가 몇에서 몇으로 변했는지 숫자로 적으세요.
W periodicity=주기성; ionic radius=이온 반지름; reducing agent=환원제; redox reaction=산화 환원 반응; transition element=전이 원소; variable oxidation state=여러 가지 산화수; amphoteric=양쪽성의; spectator ion=구경꾼 이온; catalyst=촉매
Q Which Period 3 element has the highest melting point? | 3주기에서 녹는점이 가장 높은 것은? | silicon ; sodium ; chlorine ; phosphorus | 거대 공유 구조예요.
Q Which oxide is amphoteric? | 양쪽성 산화물은? | Al₂O₃ ; Na₂O ; SO₂ ; MgO | 산과도 염기와도 반응해요.
Q Zn²⁺ solutions are colourless because… | Zn²⁺가 색이 없는 까닭은? | its d sub-shell is full ; it has no electrons ; it is not a metal ion ; it absorbs all light | 뛰어오를 빈자리가 없어요.
Q In 2Fe²⁺ + Cl₂ → 2Fe³⁺ + 2Cl⁻, the reducing agent is… | 환원제는? | Fe²⁺ ; Cl₂ ; Fe³⁺ ; Cl⁻ | 전자를 잃고 산화된 쪽이에요.
Q The Na⁺ ion is smaller than the Na atom because… | Na⁺가 Na보다 작은 까닭은? | it has lost its outer shell ; it has more protons ; it has gained an electron ; it has more shielding | 바깥 껍질 하나가 통째로 없어졌어요.
`);
DEEP('c15', `
S 식을 써서 보여 주기 :: 2족은 물, 산소, 산과 비슷한 꼴로 반응해요. Ca + 2H₂O → Ca(OH)₂ + H₂. 원소 기호만 바꾸면 Sr, Ba도 같아요. Mg는 찬물과 거의 반응하지 않지만 수증기와는 세게 반응해 MgO가 돼요. ¶ 쓰임도 외워 두세요. Mg(OH)₂는 속쓰림약, Ca(OH)₂는 산성이 된 밭을 고치는 석회, BaSO₄는 X선 사진용이에요. 바륨 이온은 독이지만 황산바륨은 <b>녹지 않아서</b> 몸에 흡수되지 않아요.
S 할로젠화 이온과 진한 황산 :: 아래로 갈수록 할로젠화 이온이 전자를 쉽게 내놓아 더 센 환원제가 돼요. NaCl은 HCl만 나오고, NaBr은 황산을 SO₂까지, NaI는 H₂S까지 환원해요. ¶ 보이는 것으로 구별해요. 흰 연기만 나면 Cl⁻, 갈색 기체가 보이면 Br⁻, 보라색 증기와 썩은 달걀 냄새면 I⁻예요. 이 실험은 독한 기체가 나와서 후드 안에서 선생님과 함께만 해요.
S 불꽃의 색은 왜 다를까 :: 불꽃이 전자를 높은 층으로 올리고, 내려오면서 저마다 다른 색의 빛을 내요. 리튬은 진한 빨강, 나트륨은 노랑, 칼륨은 연보라, 칼슘은 벽돌색, 바륨은 연두예요. ¶ 백금선을 진한 염산에 담갔다 태워 깨끗이 한 다음 써요. 나트륨의 노랑은 워낙 세서 조금만 묻어 있어도 다른 색을 가려요.
E Write an equation for barium reacting with water and predict the pH of the solution. :: 2족과 물 :: Ba(s) + 2H₂O(l) → Ba(OH)₂(aq) + H₂(g) ~ 꼴은 2족이 모두 같아요. ;; Barium hydroxide is quite soluble, ~ 아래로 갈수록 수산화물이 잘 녹아요. ;; so the solution is strongly alkaline, about pH 13. ~ OH⁻가 많아요.
M 할로젠(halogen)과 할로젠화 이온(halide)을 섞어 쓰는 실수. Cl₂와 Cl⁻는 달라요.
T 이온 검출은 “시약 → 보이는 것 → 이온 반응식” 세 가지를 한 묶음으로 쓰세요.
T 왜 염산으로 산성화하면 안 되는지처럼 “방해하는 이온”을 묻는 문제가 자주 나와요. 어떤 가짜 앙금이 생기는지까지 쓰세요.
W Group 2 (alkaline earth metals)=2족 (알칼리 토금속); halogen=할로젠; reducing power=환원시키는 힘; ionic equation=이온 반응식; reagent=시약; observation=관찰 결과; insoluble=녹지 않는; steam=수증기; limewater=석회수
Q Barium sulfate is safe to swallow for an X-ray because it… | 황산바륨을 먹어도 안전한 까닭은? | is insoluble ; is not a barium compound ; is a gas ; reacts with stomach acid | 녹지 않아 흡수되지 않아요.
Q Which halide ion is the strongest reducing agent? | 가장 센 환원제는? | I⁻ ; Br⁻ ; Cl⁻ ; F⁻ | 바깥 전자가 멀어서 쉽게 내놓아요.
Q A flame test gives a lilac colour. The metal is… | 연보라색 불꽃은? | potassium ; sodium ; lithium ; calcium | 칼륨이에요.
Q Magnesium reacts with steam to form… | Mg와 수증기의 생성물은? | MgO and H₂ ; Mg(OH)₂ and O₂ ; MgO and O₂ ; MgH₂ and O₂ | 뜨거워서 산화물이 돼요.
Q In Cl₂ + H₂O → HCl + HClO, chlorine is… | 이 반응에서 염소는? | both oxidised and reduced ; only oxidised ; only reduced ; unchanged | 0에서 −1과 +1로 갈라져요. 불균등화예요.
`);
DEEP('c6', `
S 불확도 합치기 :: 잰 값들을 곱하거나 나눠 답을 냈다면 <b>% 불확도를 더해요</b>. 저울이 0.5%, 뷰렛이 0.4%, 피펫이 0.2%면 전체는 1.1%예요. 가장 큰 것을 고치는 것이 가장 효과가 있어요. ¶ 실제로 나온 오차(percentage error)와 비교하세요. 오차가 1.1%보다 크면 도구 탓만은 아니에요. 열이 새는 것 같은 <b>방법의 문제</b>가 있다는 뜻이에요. 평가 문제의 최고점이 여기서 나와요.
S 표를 먼저 그리고 실험하기 :: 실험하기 전에 표를 만들어 두면 무엇을 재야 하는지 보여요. 제목 줄에 이름과 단위, 가로로 반복 1, 2, 3과 평균, 숫자는 도구의 눈금에 맞춰 같은 자릿수로 써요. 뷰렛은 0.05까지 읽어요. ¶ 이상하게 튀는 값도 지우지 말고 적고, 평균에서 뺐다고 표시해요. 지운 자료는 거짓말이 돼요.
S 안전도 점수예요 :: 위험(hazard)은 물질이 가진 성질이고, 위해(risk)는 실제로 다칠 가능성이에요. 진한 산은 부식성이라는 hazard가 있고, 장갑과 보안경으로 risk를 줄여요. ¶ “조심한다”는 점수가 없어요. <b>무엇이 위험하고, 어떻게 다칠 수 있고, 무엇으로 막는지</b> 세 가지를 이어 쓰세요. 독한 기체는 후드에서, 불이 붙는 액체는 불꽃 대신 물중탕으로요.
E The balance uncertainty is ±0.01 g. A mass of 0.50 g is found by difference (two readings). Find the percentage uncertainty and suggest one improvement. :: 불확도 줄이기 :: 2 × 0.01 = 0.02 g ~ 두 번 읽었어요. ;; 0.02 ÷ 0.50 × 100 = 4% ~ 잰 값으로 나눠요. ;; Use a larger mass, for example 5.0 g, to reduce it to 0.4%. ~ 분모를 키워요.
M 최적선을 언제나 원점을 지나게 그리는 실수. 자료가 가리키는 대로 그어요.
T 평가는 오류 → 결과가 커지는지 작아지는지 → 고치는 법 순서로 쓰세요. 방향을 안 쓰면 반만 맞아요.
T 결론에 “가설이 증명됐다”고 쓰지 마세요. “The results support the hypothesis.”가 맞아요.
W hypothesis=가설; reproducible=다른 사람도 되풀이할 수 있는; percentage error=백분율 오차; significant figures=유효숫자; gradient=기울기; intercept=절편; hazard=위험 요소; risk assessment=위험성 평가; evaluate=평가하다
Q Two percentage uncertainties, 0.5% and 1.2%, are combined in a multiplication. The total is… | 곱셈에서 두 % 불확도를 합치면? | 1.7% ; 0.7% ; 0.6% ; 2.4% | 곱하거나 나눌 때는 더해요.
Q The percentage error is much larger than the total percentage uncertainty. This suggests… | 오차가 불확도보다 훨씬 크다면? | a problem with the method ; the equipment was perfect ; the result is accurate ; no error was made | 도구만으로는 설명할 수 없어요.
Q “Concentrated acid is corrosive” describes a… | 이 문장이 말하는 것은? | hazard ; risk ; control measure ; conclusion | 물질이 가진 성질이에요.
Q Why heat ethanol with a water bath instead of a flame? | 에탄올을 물중탕으로 데우는 까닭은? | Ethanol is flammable. ; Ethanol is toxic when cold. ; Water makes it react faster. ; A flame is too cold. | 불이 붙을 수 있어요.
Q Another student in a different laboratory gets the same result. The result is… | 다른 사람도 같은 결과를 얻으면? | reproducible ; anomalous ; uncertain ; systematic | 혼자 되풀이한 repeatable보다 강해요.
`);
DEEP('c7', `
S 정의는 글자 하나까지 :: 표준 생성 엔탈피는 “표준 상태에서 <b>화합물 1몰</b>이 그 <b>원소들로부터</b> 만들어질 때의 엔탈피 변화”예요. 표준 연소 엔탈피는 “물질 1몰이 산소에서 <b>완전히</b> 탈 때”예요. 굵은 글자가 빠지면 점수를 잃어요. ¶ 표준 상태는 100 kPa, 298 K, 용액은 1 mol dm⁻³예요. 반응식을 쓸 때 1몰을 지키려고 O₂ 앞에 ½을 쓰는 것도 괜찮아요.
S 커피컵 실험을 더 좋게 :: 스티로폼 컵에 뚜껑을 덮고 비커에 넣어 열이 새는 것을 줄여요. 온도를 1분마다 재고, 섞은 순간을 비워 둔 채 그래프를 그린 다음, 식는 직선을 거꾸로 늘여 진짜 최고 온도를 읽어요. ¶ 그래도 남는 오차가 있어요. 컵이 먹은 열, 용액의 비열을 물과 같다고 놓은 것, 덜 반응한 것. 연료를 태우는 실험은 주변으로 새는 열이 훨씬 커서 이론값의 절반도 안 나올 때가 있어요.
S 결합 에너지로 구한 값은 왜 조금 다를까 :: C–H 결합의 세기는 분자마다 조금씩 달라요. 표의 값은 여러 분자에서 잰 <b>평균</b>이라 답도 어림이에요. 그리고 결합 에너지는 기체 상태의 값이라, 물이 액체로 나오는 연소에서는 응결할 때 나오는 열이 빠져 있어요. ¶ 그래서 생성 엔탈피로 구한 값이 더 정확해요. “왜 두 값이 다른가?”는 단골 문제예요. mean과 gaseous 두 낱말이 답이에요.
E Use mean bond enthalpies to find ΔH for H₂ + Cl₂ → 2HCl. (H–H 436, Cl–Cl 242, H–Cl 431 kJ mol⁻¹) :: 결합 에너지 :: Bonds broken: 436 + 242 = 678 ~ 끊을 때 들어가요. ;; Bonds made: 2 × 431 = 862 ~ HCl이 둘이에요. ;; ΔH = 678 − 862 = −184 kJ mol⁻¹ ~ 음수라 발열이에요.
M 연소 엔탈피로 구할 때 생성물 − 반응물로 빼는 실수. 이때는 반응물 − 생성물이에요.
T 헤스 순환은 화살표의 방향을 먼저 그리고, 거꾸로 가는 화살표의 부호를 바꾼 다음 숫자를 넣으세요.
T 실험값이 작은 까닭은 heat loss 하나로 끝내지 말고, incomplete combustion이나 evaporation까지 쓰세요.
W calorimeter=열량계; surroundings=주위; enthalpy of neutralisation=중화 엔탈피; mean bond enthalpy=평균 결합 엔탈피; energy profile diagram=에너지 그림; heat loss=열 손실; incomplete combustion=불완전 연소; standard state=표준 상태; insulation=단열
Q Bond enthalpy calculations give approximate values because the data are… | 결합 에너지로 구한 값이 어림인 까닭은? | averages from many compounds ; measured at 0 K ; always negative ; for solids only | 분자마다 조금씩 달라요.
Q The standard enthalpy of combustion is measured when one mole of a substance burns… | 연소 엔탈피의 조건은? | completely in oxygen ; slowly in air ; in excess fuel ; in a vacuum | completely가 꼭 들어가요.
Q For 0.050 mol of acid neutralised, 2.86 kJ is released. The enthalpy of neutralisation is… | 중화 엔탈피는? | −57.2 kJ mol⁻¹ ; +57.2 kJ mol⁻¹ ; −0.143 kJ mol⁻¹ ; −2.86 kJ mol⁻¹ | 2.86 ÷ 0.050이고 발열이라 음수예요.
Q A lid on a polystyrene cup makes the result more accurate because it… | 컵에 뚜껑을 덮는 까닭은? | reduces heat loss ; increases the pressure ; speeds up the reaction ; absorbs water | 증발과 대류로 새는 열을 줄여요.
Q An endothermic reaction in solution makes the thermometer reading… | 용액에서 흡열 반응이 일어나면 온도는? | fall ; rise ; stay exactly the same ; rise then fall | 주위의 열을 가져가요.
`);
DEEP('c8', `
S 속도를 재는 여러 방법 :: 기체가 나오면 주사기로 부피를 재거나 저울로 줄어드는 무게를 재요. 색이 변하면 비색계를, 산이나 염기가 변하면 pH를, 앙금이 생기면 종이의 × 표시가 안 보일 때까지 시간을 재요. ¶ 시간에 따라 재는 방법을 고를 때는 <b>무엇이 변하는가</b>를 먼저 보세요. H₂는 너무 가벼워서 저울로 재면 거의 안 보여요. 그럴 때는 주사기가 나아요.
S 처음 속도와 반감기 :: 농도–시간 그래프에서 시간 0에 접선을 그으면 처음 속도예요. 농도를 바꿔 여러 번 해서 처음 속도를 비교하면 차수를 알 수 있어요. ¶ 1차 반응은 <b>반감기가 늘 같아요</b>. 100 → 50 → 25가 똑같은 간격이면 1차예요. 간격이 점점 길어지면 2차, 직선으로 줄면 0차예요. 1차에서는 k = 0.693 ÷ t<sub>½</sub>예요.
S 메커니즘을 짐작하기 :: 속도식은 반응식의 계수에서 나오지 않아요. 실험으로만 알아요. 속도식에 든 물질이 가장 느린 단계에 참여해요. ¶ 속도 = k[NO₂]²인데 CO가 반응식에는 있고 속도식에는 없다면, 느린 단계는 NO₂ 둘이 부딪히는 것이고 CO는 그다음 빠른 단계에서 쓰인다는 뜻이에요. 고속도로에서 가장 좁은 톨게이트가 전체 속도를 정하는 것과 같아요.
E The half-life of a first-order reaction is 35 s. Find k and the time for the concentration to fall to one eighth. :: 1차 반응 :: k = 0.693 ÷ 35 = 0.0198 s⁻¹ ~ 1차에서만 쓰는 식이에요. ;; one eighth = three half-lives ~ ½ × ½ × ½이에요. ;; 3 × 35 = 105 s ~ 답.
M 촉매가 입자의 에너지를 높인다고 쓰는 실수. 활성화 에너지가 더 낮은 다른 길을 열어 줄 뿐이에요.
T 맥스웰–볼츠만 곡선을 그릴 때 원점에서 시작하고, 오른쪽 끝이 축에 닿지 않게 하고, 활성화 에너지에 세로선을 그으세요.
T k의 단위는 외우지 말고 매번 속도 ÷ 농도로 정리해서 구하세요.
W frequency of collisions=충돌 빈도; successful collision=성공한 충돌; surface area=표면적; initial rate=처음 속도; half-life=반감기; rate equation=속도식; colorimeter=비색계; heterogeneous / homogeneous catalyst=불균일 / 균일 촉매; Arrhenius equation=아레니우스 식
Q Which method is best for following a reaction that produces hydrogen? | 수소가 나오는 반응을 재기 좋은 방법은? | collecting the gas in a syringe ; measuring the loss in mass ; using a colorimeter ; tasting the solution | 수소는 가벼워서 무게로는 잘 안 보여요.
Q The half-life of a reaction is constant. The reaction is… | 반감기가 늘 같으면? | first order ; zero order ; second order ; third order | 1차의 표시예요.
Q The rate equation is found from… | 속도식은 무엇으로 구할까? | experiments ; the balanced equation ; the enthalpy change ; the atomic numbers | 계수로는 알 수 없어요.
Q For rate = k[A][B]², the overall order is… | 전체 차수는? | 3 ; 2 ; 1 ; 4 | 1 + 2예요.
Q A catalyst in a different state from the reactants is called… | 반응물과 상태가 다른 촉매는? | heterogeneous ; homogeneous ; enzymatic ; saturated | 고체 촉매 위에서 기체가 반응하는 것이 보기예요.
`);
DEEP('c9', `
S K<sub>c</sub>의 단위와 크기 :: K<sub>c</sub>의 단위는 반응마다 달라요. 식에 mol dm⁻³을 넣고 약분하세요. 위아래의 몰수가 같으면 단위가 없어요. 고체와 순수한 액체는 농도가 변하지 않으니 식에 넣지 않아요. ¶ 정반응의 K<sub>c</sub>가 50이면 역반응은 1/50이에요. 반응식을 두 배로 쓰면 K<sub>c</sub>는 제곱이 돼요. 반응식을 어떻게 썼는지와 함께 말해야 뜻이 있어요.
S 기체라면 압력으로 :: 기체의 평형은 부분 압력으로 써서 K<sub>p</sub>라고 해요. 부분 압력 = 몰 분율 × 전체 압력이에요. 대괄호 대신 p를 써요. ¶ 순서는 늘 같아요. ① 평형의 몰을 구한다 ② 모두 더해 전체 몰 ③ 몰 분율 ④ 전체 압력을 곱한다 ⑤ 식에 넣는다. 다섯 줄로 나눠 쓰면 길어 보여도 틀리지 않아요.
S K와 위치는 다르다 :: 농도나 압력을 바꾸면 <b>위치</b>는 움직이지만 K는 그대로예요. 움직여서 다시 같은 비율로 돌아가는 거예요. 온도를 바꾸면 K 자체가 바뀌어요. 발열 반응은 온도를 올리면 K가 작아져요. ¶ 시험에서는 “K<sub>c</sub>는 어떻게 되나요?”와 “수득률은 어떻게 되나요?”를 나란히 물어요. 촉매를 넣으면 둘 다 그대로이고 더 빨리 도착할 뿐이에요.
E H₂ + I₂ ⇌ 2HI. At equilibrium in a 2.0 dm³ vessel there are 0.20 mol H₂, 0.20 mol I₂ and 1.60 mol HI. Find Kc. :: 농도로 바꿔 넣기 :: concentrations: 0.10, 0.10 and 0.80 mol dm⁻³ ~ 부피로 나눠요. ;; Kc = 0.80² ÷ (0.10 × 0.10) ~ 생성물이 위예요. ;; = 64, no units ~ 위아래의 몰수가 같아요.
M 평형에서 정반응이 멈췄다고 쓰는 실수. 두 방향이 같은 속도로 계속 일어나요.
T 르샤틀리에 답은 “변화 → 어느 쪽으로 → 왜 그쪽인가 → 그래서 수득률은” 네 단계로 쓰세요.
T 공장 조건 문제는 수득률, 속도, 비용과 안전 세 가지를 모두 다루고 왜 타협인지로 맺으세요.
W equilibrium position=평형의 위치; forward / reverse reaction=정반응 / 역반응; yield=수득률; Haber process=하버법; Contact process=접촉법; partial pressure (Kp)=부분 압력; mole fraction=몰 분율; heterogeneous equilibrium=불균일 평형; endothermic direction=흡열 방향
Q Kc for a forward reaction is 25. Kc for the reverse reaction is… | 역반응의 Kc는? | 0.04 ; 25 ; −25 ; 5 | 1을 25로 나눠요.
Q In CaCO₃(s) ⇌ CaO(s) + CO₂(g), Kc is equal to… | 이 반응의 Kc는? | [CO₂] ; [CaO][CO₂] ; [CO₂]/[CaCO₃] ; 1/[CO₂] | 고체는 식에 넣지 않아요.
Q Adding a catalyst to a system at equilibrium… | 평형에 촉매를 넣으면? | has no effect on Kc or the yield ; increases Kc ; increases the yield ; shifts equilibrium left | 양쪽을 똑같이 빠르게 해요.
Q The pressure is increased but Kc does not change. This is because Kc depends only on… | Kc는 무엇에만 달라질까? | temperature ; pressure ; concentration ; volume | 온도뿐이에요.
Q A mixture contains 2 mol of N₂ and 6 mol of H₂ at 200 kPa. The partial pressure of N₂ is… | 질소의 부분 압력은? | 50 kPa ; 100 kPa ; 25 kPa ; 150 kPa | 몰 분율이 2/8이라 200 × ¼이에요.
`);
DEEP('c10', `
S 적정 곡선의 네 모양 :: 강산–강염기는 pH 3에서 11까지 길게 곧장 솟고 가운데가 7이에요. 약산–강염기는 위쪽에서 솟고 가운데가 7보다 커요. 강산–약염기는 아래쪽에서 솟고 7보다 작아요. 약산–약염기는 곧게 솟는 곳이 없어 지시약을 쓸 수 없어요. ¶ 지시약은 <b>색이 바뀌는 범위가 솟는 구간 안에</b> 있어야 해요. 페놀프탈레인은 8.3–10, 메틸 오렌지는 3.1–4.4예요.
S 완충 용액의 pH 구하기 :: [H⁺] = K<sub>a</sub> × [HA] ÷ [A⁻]이에요. 산과 염의 농도가 같으면 pH = pK<sub>a</sub>예요. 비율이 정하는 것이라 물로 조금 묽혀도 pH가 거의 그대로예요. ¶ 피는 H₂CO₃와 HCO₃⁻로 pH 7.35–7.45를 지켜요. 샴푸와 안약도 완충 용액이에요. 눈이 따갑지 않게 하려는 거예요.
S 물도 스스로 갈라진다 :: H₂O ⇌ H⁺ + OH⁻는 흡열이에요. 온도를 올리면 오른쪽으로 가서 K<sub>w</sub>가 커지고 [H⁺]도 커져요. 그래서 뜨거운 물의 pH는 7보다 작아요. ¶ 그렇다고 산성은 아니에요. [H⁺]와 [OH⁻]가 여전히 같으니 <b>중성</b>이에요. pH 7이 중성인 것은 25 °C에서만이에요. 시험에서 잘 속는 문제예요.
E A buffer contains 0.10 mol dm⁻³ ethanoic acid and 0.20 mol dm⁻³ sodium ethanoate. Find the pH. (Kₐ = 1.7 × 10⁻⁵) :: 완충 용액의 pH :: [H⁺] = 1.7 × 10⁻⁵ × 0.10 ÷ 0.20 ~ 산을 염으로 나눠요. ;; = 8.5 × 10⁻⁶ mol dm⁻³ ~ 계산. ;; pH = 5.07 ~ −log를 눌러요. pKₐ 4.77보다 커야 맞아요.
M 약산의 pH를 강산처럼 −log(농도)로 구하는 실수.
T 완충 작용은 산을 넣을 때와 염기를 넣을 때를 나눠 두 문장으로 쓰고, 각각 이온 반응식을 붙이세요.
T 지시약을 고르는 까닭은 “its range lies within the vertical section”이라고 쓰세요.
W Brønsted–Lowry acid=브뢴스테드–로리 산; ionic product of water (Kw)=물의 이온곱; pKa=산 해리 상수의 음의 로그; titration curve=적정 곡선; monoprotic / diprotic acid=일양성자산 / 이양성자산; strong base=강염기; hydroxide ion=수산화 이온; blood buffer=혈액의 완충계; litmus=리트머스
Q For the titration of ethanoic acid with NaOH, a suitable indicator is… | 에탄산과 NaOH 적정에 알맞은 지시약은? | phenolphthalein ; methyl orange ; universal indicator ; starch | 솟는 구간이 7보다 위예요.
Q When [HA] = [A⁻] in a buffer, the pH equals… | 산과 염의 농도가 같으면 pH는? | pKₐ ; 7 ; 14 ; Kw | 비율이 1이라 [H⁺] = Kₐ예요.
Q At 50 °C pure water has a pH of about 6.6. The water is… | 50 °C에서 pH 6.6인 순수한 물은? | neutral ; acidic ; alkaline ; a buffer | [H⁺]와 [OH⁻]가 같아요.
Q Find the pH of 0.0050 mol dm⁻³ H₂SO₄, assuming it is fully dissociated. | 0.0050 M 황산이 모두 해리하면 pH는? | 2.0 ; 2.3 ; 5.0 ; 1.0 | H⁺가 두 배라 0.010이에요.
Q When a small amount of acid is added to a buffer, it is removed by… | 완충 용액에 넣은 산을 없애는 것은? | A⁻ ; HA ; H₂O ; OH⁻ from the indicator | H⁺ + A⁻ → HA예요.
`);
DEEP('c16', `
S 건전지, 충전지, 연료 전지 :: 일반 건전지는 반응이 한 방향이라 다 쓰면 버려요. 휴대폰의 리튬 이온 전지는 전기를 거꾸로 흘리면 반응이 되돌아가서 다시 써요. 연료 전지는 수소와 산소를 계속 넣어 주는 한 멈추지 않고 물만 나와요. ¶ 장단점을 묻는 문제가 나와요. 연료 전지는 깨끗하고 효율이 높지만, 수소를 만들 때 화석 연료를 쓰면 이산화탄소가 나오고 저장이 어려워요.
S 예측이 빗나갈 때 :: E°<sub>cell</sub>이 양수인데 실제로는 아무 일도 안 일어날 때가 있어요. 활성화 에너지가 높아 너무 느리거나, 농도와 온도가 표준 상태가 아니기 때문이에요. ¶ 농도를 바꾸면 평형처럼 움직여요. 전자를 받는 쪽의 이온을 진하게 하면 더 받으려 해서 전위가 올라가요. 르샤틀리에의 원리로 설명하면 돼요.
S 전기분해로 무엇을 얻을까 :: 알루미늄은 녹인 Al₂O₃를 전기분해해서 얻어요. 빙정석을 섞어 녹는점을 낮추고 전기를 아껴요. 소금물을 전기분해하면 음극에서 수소, 양극에서 염소, 용액에 NaOH가 남아 셋 다 팔아요. ¶ 도금은 물건을 음극에, 입힐 금속을 양극에 두고 그 금속의 이온이 든 용액에 담가요. 구리를 순수하게 만드는 것도 같은 방법이에요.
E Will Fe²⁺ be oxidised to Fe³⁺ by Br₂? E°: Fe³⁺/Fe²⁺ = +0.77 V, Br₂/Br⁻ = +1.07 V. :: 일어날까 예측하기 :: Br₂/Br⁻ is more positive, so Br₂ is reduced. ~ 큰 쪽이 전자를 받아요. ;; E°cell = 1.07 − 0.77 = +0.30 V ~ 큰 것에서 작은 것을 빼요. ;; It is positive, so the reaction is feasible: 2Fe²⁺ + Br₂ → 2Fe³⁺ + 2Br⁻ ~ 전자를 맞춰 더해요.
M 전지와 전기분해의 +극, −극을 같다고 외우는 실수. 언제나 맞는 것은 “산화는 anode, 환원은 cathode”예요.
T 일어날지 묻는 문제는 어느 쪽이 더 양수인지 → 무엇이 환원되는지 → E°cell 값 → 결론 순서로 쓰세요.
T 전기분해 계산은 Q = It, 전자의 몰, 금속의 몰, 질량 네 줄로 고정해 두세요.
W standard hydrogen electrode=표준 수소 전극; feasible=일어날 수 있는; fuel cell=연료 전지; rechargeable battery=충전지; electroplating=도금; molten=녹은; inert electrode=반응하지 않는 전극; charge (coulomb)=전하 (쿨롱); current (ampere)=전류 (암페어)
Q The product of a hydrogen–oxygen fuel cell is… | 수소–산소 연료 전지의 생성물은? | water ; carbon dioxide ; hydrogen peroxide ; ozone | 물뿐이에요.
Q A reaction has a positive E°cell but does not happen. A likely reason is… | E°cell이 양수인데 안 일어나는 까닭은? | a high activation energy ; no electrons are transferred ; the products are gases ; the e.m.f. is too small to measure | 너무 느린 거예요.
Q To electroplate a spoon with silver, the spoon should be the… | 숟가락에 은을 입히려면 숟가락은? | cathode ; anode ; electrolyte ; salt bridge | 은 이온이 전자를 받아 붙어요.
Q Cryolite is added to aluminium oxide in electrolysis to… | 빙정석을 넣는 까닭은? | lower the melting point ; act as a catalyst ; remove oxygen ; increase the voltage | 에너지를 아껴요.
Q Which species is the strongest oxidising agent? F₂/F⁻ +2.87 V, Cl₂/Cl⁻ +1.36 V, I₂/I⁻ +0.54 V | 가장 센 산화제는? | F₂ ; Cl₂ ; I₂ ; F⁻ | 가장 양수인 쪽의 왼쪽 물질이에요.
`);
DEEP('c11', `
S 식을 쓰는 여섯 가지 방법 :: 같은 프로페인도 여러 가지로 써요. 분자식 C₃H₈, 실험식, 일반식 C<sub>n</sub>H<sub>2n+2</sub>, 축약 구조식 CH₃CH₂CH₃, 결합을 모두 그린 전개 구조식, 꺾인 선만 그린 골격식. ¶ 골격식은 꺾이는 곳과 끝이 모두 탄소이고 H는 안 그려요. 문제가 “displayed formula”라고 하면 O–H까지 결합을 다 그려야 점수를 받아요.
S 원유를 나누고 쪼개기 :: 원유는 끓는점이 다른 탄화수소의 혼합물이라 증류탑에서 나눠요. 짧은 것은 위에서, 긴 것은 아래에서 나와요. ¶ 짧은 것(휘발유)이 더 많이 필요해서 긴 것을 열과 촉매로 쪼개요. 이것이 크래킹이에요. 이때 알켄도 나와서 플라스틱의 재료가 돼요. C₁₀H₂₂ → C₈H₁₈ + C₂H₄처럼 원자 수만 맞추면 식을 쓸 수 있어요.
S 고분자와 환경 :: 알켄의 이중 결합이 열려 이어지면 첨가 중합이에요. 반복 단위는 이중 결합을 하나로 바꾸고 양쪽에 결합을 내밀어 대괄호 밖에 n을 써요. ¶ 폴리알켄은 튼튼한 C–C만 있어서 썩지 않아요. 태우면 에너지를 얻지만 독한 기체가 나올 수 있어요. 분류해서 다시 쓰거나, 썩는 플라스틱을 만드는 방법이 있어요. 에스터 결합이 든 고분자는 물과 반응해 끊어질 수 있어서 더 잘 분해돼요.
E Draw a mechanism in words for the reaction of ethene with HBr. :: 친전자성 첨가 :: The electron pair in the C=C bond attacks the δ+ hydrogen of HBr. ~ 화살표는 이중 결합에서 시작해요. ;; The H–Br bond breaks, giving a carbocation and Br⁻. ~ 탄소 양이온이 중간체예요. ;; Br⁻ donates its lone pair to the carbocation, forming bromoethane. ~ 두 번째 화살표예요.
M 굽은 화살표를 H⁺나 δ+에서 시작하는 실수. 전자가 있는 곳에서 시작해요.
T 메커니즘은 화살표 두 개, 부분 전하, 중간체, 비공유 전자쌍 네 가지를 확인하세요.
T 이름은 가장 긴 사슬 → 번호 → 가지의 종류와 수 → 알파벳 순서로 붙이고, 숫자 사이에는 쉼표, 숫자와 글자 사이에는 하이픈을 써요.
W crude oil=원유; fractional distillation=분별 증류; cracking=크래킹; displayed / skeletal formula=전개 구조식 / 골격식; general formula=일반식; repeat unit=반복 단위; electrophile=친전자체; stereoisomer (E/Z)=입체 이성질체; biodegradable=썩는
Q In a skeletal formula, each corner represents… | 골격식에서 꺾이는 곳은? | a carbon atom ; a hydrogen atom ; an electron pair ; an oxygen atom | H는 생략해요.
Q Cracking is useful because it… | 크래킹이 쓸모 있는 까닭은? | makes shorter, more useful molecules ; makes longer chains ; removes sulfur ; produces only alkanes | 휘발유와 알켄을 얻어요.
Q C₁₀H₂₂ is cracked to give C₇H₁₆ and one other product. The other product is… | 다른 생성물은? | C₃H₆ ; C₃H₈ ; C₃H₄ ; C₄H₈ | 10 − 7 = 3, 22 − 16 = 6이에요.
Q Poly(alkene)s are not biodegradable because… | 폴리알켄이 썩지 않는 까닭은? | their C–C bonds are strong and non-polar ; they are ionic ; they dissolve in water ; they contain ester bonds | 미생물과 물이 공격할 곳이 없어요.
Q E/Z isomers exist because… | E/Z 이성질체가 있는 까닭은? | there is no rotation about C=C ; C–C bonds rotate freely ; the molecules are mirror images ; the atoms are different | 돌지 못해서 자리가 굳어요.
`);
DEEP('c17', `
S 이름과 끓는점 :: 앞에 fluoro-, chloro-, bromo-, iodo-를 붙이고 번호를 써요. CH₃CHBrCH₃는 2-bromopropane이에요. 할로젠이 붙은 탄소에 이웃 탄소가 하나면 1차, 둘이면 2차, 셋이면 3차예요. ¶ 극성이 있어 알케인보다 끓는점이 높고, 할로젠이 클수록 더 높아요. 물에는 거의 안 녹아서 반응시킬 때 에탄올을 함께 써서 둘을 섞이게 해요.
S 가수분해 속도 비교 실험 :: 시험관 셋에 에탄올과 질산은 용액을 넣고 물중탕에서 온도를 맞춰요. 1-chlorobutane, 1-bromobutane, 1-iodobutane을 같은 방울 수만큼 넣고 앙금이 생기는 시간을 재요. ¶ 아이오딘이 가장 빨리 노란 앙금을 만들어요. 똑같이 둘 것은 온도, 농도, 탄소 사슬이에요. 물이 친핵체 노릇을 해요. 앙금의 색으로 어떤 할로젠인지도 알 수 있어요.
S 오존이 부서지는 고리 :: CFC에 자외선이 닿으면 C–Cl이 끊어져 염소 라디칼이 나와요. Cl• + O₃ → ClO• + O₂, ClO• + O₃ → Cl• + 2O₂. 염소 라디칼이 다시 나와서 <b>수많은 오존을 되풀이해 부숴요</b>. 그래서 촉매예요. ¶ 두 식을 더하면 2O₃ → 3O₂예요. 오존층은 해로운 자외선을 막아 줘요. 여러 나라가 몬트리올 의정서로 CFC를 줄이기로 했고 오존층이 조금씩 돌아오고 있어요.
E Give the reagents and conditions to convert 1-bromopropane into butanenitrile, and explain why this is useful. :: 탄소 늘리기 :: KCN in ethanol, heat under reflux ~ 물 대신 에탄올이에요. ;; CH₃CH₂CH₂Br + CN⁻ → CH₃CH₂CH₂CN + Br⁻ ~ 친핵성 치환이에요. ;; It adds one carbon atom to the chain. ~ 합성에서 탄소를 늘리는 방법이에요.
M 치환과 제거의 조건을 바꿔 쓰는 실수. 물이면 치환, 에탄올이면 제거예요.
T 속도 차이는 “C–I bond enthalpy is lowest, so it breaks most easily”로 쓰고 극성은 까닭이 아니라고 덧붙이면 좋아요.
T 메커니즘 이름, 화살표, 부분 전하, 나가는 기를 모두 그렸는지 확인하세요.
W primary / secondary / tertiary halogenoalkane=1차 / 2차 / 3차 할로젠화 알케인; nitrile=나이트릴; amine=아민; bond enthalpy=결합 엔탈피; chlorofluorocarbon (CFC)=염화 플루오린화 탄소; ultraviolet radiation=자외선; free radical=자유 라디칼; homolytic fission=균일 분해; intermediate=중간체
Q Heating a halogenoalkane with KCN in ethanol is useful because it… | KCN을 쓰는 까닭은? | increases the carbon chain by one ; removes a carbon atom ; forms an alkene ; oxidises the molecule | 나이트릴이 돼요.
Q In the ozone layer, Cl• acts as a catalyst because it… | Cl•가 촉매인 까닭은? | is regenerated ; is used up ; absorbs UV light ; is a gas | 반응하고 나서 다시 나와요.
Q CH₃C(CH₃)BrCH₃ is a… | 이 물질은? | tertiary bromoalkane ; primary bromoalkane ; secondary bromoalkane ; alcohol | Br이 붙은 탄소에 이웃 탄소가 셋이에요.
Q Ethanol is added in the hydrolysis experiment to… | 가수분해 실험에 에탄올을 넣는 까닭은? | help the reactants mix ; act as the nucleophile ; provide heat ; stop the reaction | 할로젠화 알케인은 물에 안 녹아요.
Q Homolytic fission of Cl₂ produces… | Cl₂의 균일 분해로 생기는 것은? | two chlorine radicals ; Cl⁺ and Cl⁻ ; two chloride ions ; HCl | 전자를 하나씩 나눠 가져요.
`);
DEEP('c12', `
S 에탄올을 만드는 두 길 :: 발효는 효모가 포도당을 30–40 °C에서 산소 없이 바꾸는 거예요. 재료가 식물이라 다시 기를 수 있지만 느리고 묽게 나와요. 수화는 에텐에 수증기를 붙이는 거예요(인산 촉매, 300 °C, 60기압). 빠르고 순수하지만 원유가 필요해요. ¶ 나라의 사정에 따라 고르는 것이 달라요. 땅이 넓고 원유가 없으면 발효, 원유가 있으면 수화예요. 재생 가능한가, 순도, 속도, 에너지 네 가지로 비교하세요.
S 알코올의 다른 반응들 :: 타면 CO₂와 물이 돼요. 진한 황산과 데우면 물이 빠져 알켄이 돼요(탈수). 진한 HBr이나 NaBr과 황산을 쓰면 OH가 Br로 바뀌어요. 나트륨을 넣으면 수소가 천천히 나와요. ¶ 짧은 알코올은 수소 결합으로 물과 잘 섞이지만 사슬이 길어질수록 안 섞여요. 물을 싫어하는 부분이 커지기 때문이에요.
S 에스터를 만들고 되돌리기 :: 산과 알코올을 진한 황산과 함께 데우면 에스터와 물이 생겨요. 가역 반응이라 한쪽을 넉넉히 넣거나 생기는 것을 빼내야 많이 얻어요. ¶ 산으로 가수분해하면 되돌아와 평형에서 멈춰요. NaOH로 하면 염과 알코올이 되어 <b>끝까지</b> 가요. 기름을 NaOH로 끓이면 비누가 되는 것이 이 반응이에요. 에스터는 향료, 용매, 바이오디젤로 써요.
E Suggest a two-step route from ethene to ethanoic acid. :: 합성 경로 :: Step 1: steam, phosphoric acid catalyst, 300 °C → ethanol ~ 수화예요. ;; Step 2: acidified K₂Cr₂O₇, heat under reflux → ethanoic acid ~ 끝까지 산화하려면 환류예요. ;; Observation: orange to green ~ 보이는 것도 적으면 좋아요.
M 1차 알코올을 카복실산까지 산화하는데 증류를 쓰는 실수. 환류해야 해요.
T 합성 경로는 단계마다 시약과 조건을 같이 쓰세요. 시약만 쓰면 반만 받아요.
T 두 방법을 비교할 때는 같은 기준(속도, 순도, 원료)을 양쪽에 똑같이 적용하세요.
W fermentation=발효; hydration=수화; dehydration=탈수; renewable resource=재생 가능한 자원; esterification=에스터화; saponification=비누화; Tollens’ reagent=톨렌스 시약; oxidation with dichromate=다이크로뮴산 산화; organic synthesis=유기 합성
Q Which is an advantage of making ethanol by fermentation? | 발효의 장점은? | It uses renewable raw materials. ; It is very fast. ; It gives pure ethanol. ; It needs high pressure. | 식물을 다시 기를 수 있어요.
Q Hydrolysis of an ester with NaOH goes to completion because… | NaOH로 가수분해하면 끝까지 가는 까닭은? | the acid is converted into its salt ; it is not a reaction ; NaOH is a catalyst ; water is removed | 산이 염이 되어 되돌아가지 못해요.
Q Dehydration of propan-1-ol gives… | propan-1-ol이 탈수하면? | propene ; propane ; propanal ; propanoic acid | 물이 빠져 이중 결합이 생겨요.
Q Which alcohol is the most soluble in water? | 물에 가장 잘 녹는 알코올은? | methanol ; hexan-1-ol ; octan-1-ol ; decan-1-ol | 사슬이 짧아요.
Q To make propanoic acid from propan-1-ol, the mixture is heated under reflux so that… | 환류하는 까닭은? | the aldehyde is oxidised further ; the aldehyde escapes ; no oxidation happens ; water is removed | 알데하이드가 되돌아와 더 산화돼요.
`);
DEEP('c18', `
S 세 자료를 합쳐 범인 찾기 :: 순서를 정해 두면 헤매지 않아요. ① 질량 스펙트럼에서 M<sub>r</sub> ② 적외선에서 작용기 ③ NMR에서 무리의 수와 H의 비 ④ 후보를 그려 보고 <b>모든 자료와 맞는지</b> 하나씩 지우기. ¶ M<sub>r</sub>이 74이고 C=O와 넓은 O–H가 있으면 propanoic acid를 떠올려요. NMR이 3 : 2 : 1로 세 무리이고 사중선과 삼중선이 있으면 CH₃CH₂COOH가 딱 맞아요.
S 탄소 NMR과 크로마토그래피 :: ¹³C NMR은 서로 다른 탄소의 수를 세요. 갈라짐이 없어서 읽기 쉬워요. 프로판온은 탄소가 셋이지만 신호는 둘이에요. 양쪽 CH₃가 똑같으니까요. ¶ 크로마토그래피는 섞인 것을 나눠요. 물질마다 움직이는 상과 멈춘 상을 좋아하는 정도가 달라서예요. R<sub>f</sub> = 물질이 간 거리 ÷ 용매가 간 거리이고, 같은 조건에서 표준 물질과 비교해요. 언제나 1보다 작아요.
S 실제로 쓰이는 곳 :: 음주 측정기는 적외선으로 숨 속의 에탄올을 재요. 공항에서는 질량 분석으로 가방을 닦은 천에서 폭발물을 찾고, 병원의 MRI는 NMR과 같은 원리로 몸속의 물을 봐요. ¶ “왜 여러 방법을 같이 쓰나?”는 자주 나오는 질문이에요. 하나로는 같은 결과를 내는 물질이 여럿이라, 겹쳐 봐야 하나로 좁혀지기 때문이에요.
E Spots on a TLC plate: the solvent moved 8.0 cm and a spot moved 5.2 cm. Find the Rf value and explain how to identify the substance. :: 크로마토그래피 :: Rf = 5.2 ÷ 8.0 = 0.65 ~ 용매가 간 거리로 나눠요. ;; Compare it with the Rf of known substances ~ 표준과 견줘요. ;; measured in the same solvent on the same type of plate. ~ 조건이 같아야 뜻이 있어요.
M NMR에서 자기 탄소의 H까지 넣어 n + 1을 세는 실수. 이웃 탄소의 H만 세요.
T 구조를 정하는 문제는 자료마다 “this shows …”를 붙여 근거를 모두 적고 마지막에 구조를 그리세요.
T 적외선은 “있다”뿐 아니라 “없다”도 근거예요. O–H가 없으니 알코올이 아니라고 쓰세요.
W base peak=가장 높은 봉우리; isotopic peak (M + 2)=동위원소 봉우리; tetramethylsilane (TMS)=테트라메틸실레인; proton environment=수소 환경; singlet / doublet / triplet / quartet=단일선 / 이중선 / 삼중선 / 사중선; chromatography=크로마토그래피; retention factor (Rf)=이동률; stationary / mobile phase=고정상 / 이동상; absorption=흡수
Q How many signals does the ¹³C NMR spectrum of propan-2-ol show? | propan-2-ol의 ¹³C 신호는 몇 개? | 2 ; 3 ; 1 ; 4 | 양쪽 CH₃가 같은 환경이에요.
Q An Rf value can never be greater than… | Rf 값은 무엇보다 클 수 없을까? | 1 ; 0 ; 10 ; 100 | 용매보다 멀리 갈 수 없어요.
Q TMS is used as a reference in NMR because it… | TMS를 기준으로 쓰는 까닭은? | gives one sharp signal at 0 ppm ; is coloured ; contains oxygen ; reacts with the sample | 수소 12개가 모두 같은 환경이에요.
Q A mass spectrum has M and M + 2 peaks of equal height. The compound contains… | M과 M + 2의 높이가 같으면? | bromine ; chlorine ; fluorine ; iodine | ⁷⁹Br과 ⁸¹Br이 거의 1 : 1이에요. 염소는 3 : 1이에요.
Q Which compound shows a singlet, a quartet and a triplet in its ¹H NMR spectrum? | 단일선, 사중선, 삼중선이 나오는 것은? | ethyl ethanoate ; propanone ; methane ; ethanoic acid | CH₃CO의 단일선과 CH₂CH₃의 사중선, 삼중선이에요.
`);
DEEP('c13', `
S 좋은 질문을 고르기 :: 실험 과제는 질문이 반이에요. “온도가 반응에 미치는 영향”은 너무 넓어요. “20 °C에서 60 °C까지 온도를 바꿀 때, 싸이오황산 나트륨과 염산이 × 표시를 가리는 시간은 어떻게 변하나”처럼 <b>무엇을 얼마나 바꾸고 무엇을 재는지</b>가 보여야 해요. ¶ 학교의 도구로 할 수 있나, 시간 안에 되나, 안전한가, 숫자로 나오나. 이 넷을 모두 지나는 질문을 고르세요.
S 참고 자료를 믿을 수 있게 :: 이론 부분에는 교과서, 대학 누리집, 학술 논문처럼 누가 썼는지 분명한 자료를 쓰세요. 누구나 고치는 글은 실마리로만 쓰고 원래 출처를 찾아가요. ¶ 베낀 문장은 따옴표와 출처, 바꿔 쓴 문장도 출처가 필요해요. 센터가 정한 방식(보통 Harvard)을 따르고, 본문의 (Smith, 2023)과 끝의 목록이 하나씩 짝이 맞아야 해요. AI를 쓸 수 있는지는 센터의 규칙을 먼저 확인하세요.
S 토의에서 점수를 얻는 법 :: 결과를 다시 말하는 것은 토의가 아니에요. 왜 그렇게 나왔는지 이론으로 설명하고, 알려진 값과 비교하고, 다르다면 까닭을 찾아요. ¶ 한 문단에 하나씩 쓰세요. 주장(속도는 온도가 10 °C 오를 때마다 약 두 배가 됐다) → 자료(표 2) → 이론(활성화 에너지를 넘는 입자의 비율) → 한계(50 °C 위에서는 식는 것이 빨라 온도가 일정하지 않았다).
E Improve this conclusion: “The experiment went well and temperature affects rate.” :: 결론 고쳐 쓰기 :: As temperature increased from 20 to 60 °C, the rate increased about eightfold. ~ 숫자로 경향을 말해요. ;; This supports the hypothesis, because more particles have energy greater than Eₐ. ~ 이론과 이어요. ;; However, only one trial was done at 60 °C, so this value is less reliable. ~ 한계를 솔직하게.
M 방법을 “우리는 ~했다”는 일기처럼 쓰는 실수. 과거형 수동태로 써요. The solution was heated…
T 초록(abstract)은 맨 마지막에 쓰세요. 목적, 방법, 가장 중요한 숫자, 결론을 한 문장씩이면 돼요.
T 그림과 표에는 번호와 제목을 붙이고 본문에서 “As shown in Figure 1”처럼 꼭 불러 주세요.
W aim=목적; apparatus=기구; procedure=실험 절차; raw data=원자료; literature value=문헌값; referencing=출처 표시; plagiarism=표절; abstract=초록; limitation=한계점
Q Which is the best research question? | 가장 좋은 연구 질문은? | How does the concentration of HCl (0.5–2.5 mol dm⁻³) affect the rate of reaction with magnesium? ; What is acid? ; Is chemistry interesting? ; How do reactions work? | 바꾸는 것, 범위, 재는 것이 모두 보여요.
Q The method section should be written so that… | 방법은 어떻게 써야 할까? | another person can repeat the experiment ; it is as short as possible ; it shows your feelings ; it repeats the results | 되풀이할 수 있어야 해요.
Q A literature value is used to… | 문헌값은 왜 쓸까? | compare with your own result ; replace your data ; hide errors ; choose the title | 얼마나 정확한지 볼 수 있어요.
Q Where should an anomalous result be mentioned? | 튀는 값은 어디에 써야 할까? | in the results and the discussion ; nowhere ; only in the title ; in the reference list | 숨기지 않고 까닭을 짐작해요.
Q Which sentence belongs in the discussion? | 토의에 들어갈 문장은? | The value is lower than the literature value because heat was lost. ; 25 cm³ of acid was measured. ; The aim was to find the rate. ; Safety glasses were worn. | 결과의 까닭을 설명해요.
`);

;
// IEN_SAFE8_V1
/* 생물을 경제, 경영과 같은 깊이로. 형식은 deepchem.js의 DEEP */
DEEP('bi1', `
S 모양이 기능을 정한다 :: 구형 단백질은 공처럼 말려서 물을 좋아하는 부분이 밖에 있어요. 그래서 물에 녹고 효소, 항체, 헤모글로빈처럼 일을 해요. 섬유형 단백질은 길게 꼬인 밧줄이라 물에 안 녹고 튼튼해요. 콜라겐은 세 가닥이 꼬여 힘줄과 피부를 받쳐요. ¶ 시험에서 “구조가 기능에 어떻게 알맞은가”를 물으면 <b>구조 하나에 기능 하나</b>를 짝지어 쓰세요. “가지가 많다, 그래서 효소가 붙을 끝이 많아 빨리 분해된다”처럼요.
S 포화와 불포화 :: 지방산에 C=C가 없으면 곧은 사슬이라 촘촘히 쌓여 상온에서 고체예요(버터). C=C가 있으면 꺾여서 느슨하게 쌓이고 액체예요(올리브유). 세포막도 불포화가 많으면 더 잘 흘러요. ¶ 추운 물에 사는 물고기는 막에 불포화 지방산이 많아요. 온도가 낮아도 막이 굳지 않게 하려는 적응이에요.
S 이당류와 검사의 순서 :: 포도당 + 포도당 = 말토스, 포도당 + 과당 = 설탕, 포도당 + 갈락토스 = 젖당이에요. 설탕은 환원당이 아니라 베네딕트 시험에 그냥은 반응하지 않아요. ¶ 그래서 이렇게 해요. ① 베네딕트로 음성을 확인한다 ② 묽은 염산과 끓여 쪼갠다 ③ 탄산수소 나트륨으로 중화한다 ④ 다시 베네딕트. 이번에 벽돌색이면 비환원당이 있었던 거예요. 중화를 빠뜨리면 시약이 듣지 않아요.
E Describe how you would test a solution for a non-reducing sugar. :: 검사 순서 쓰기 :: Carry out Benedict’s test and confirm that it is negative. ~ 환원당이 없음을 먼저 보여요. ;; Heat a new sample with dilute HCl, then neutralise with sodium hydrogencarbonate. ~ 쪼개고 중화해요. ;; Repeat Benedict’s test; a brick-red precipitate shows a non-reducing sugar. ~ 결과와 뜻을 함께 써요.
M 단백질이 변성되면 펩타이드 결합이 끊어진다고 쓰는 실수. 끊기는 것은 수소 결합과 이온 결합이에요.
T 비교 문제는 “둘 다 …”와 “반면에 …”를 모두 쓰세요. 다른 점만 쓰면 점수가 모자라요.
T 결합 이름을 정확히 쓰세요. 당은 glycosidic, 단백질은 peptide, 지질은 ester예요.
W carbohydrate=탄수화물; reducing / non-reducing sugar=환원당 / 비환원당; disaccharide=이당류; saturated / unsaturated fatty acid=포화 / 불포화 지방산; globular / fibrous protein=구형 / 섬유형 단백질; hydrogen bond=수소 결합; disulfide bridge=이황화 결합; cellulose=셀룰로스; hydrophilic / hydrophobic=친수성 / 소수성
Q Which is a fibrous protein? | 섬유형 단백질은? | collagen ; haemoglobin ; amylase ; insulin | 밧줄처럼 꼬여 튼튼해요.
Q Sucrose gives a negative Benedict’s test because it is… | 설탕이 베네딕트에 음성인 까닭은? | a non-reducing sugar ; a polysaccharide ; a protein ; insoluble | 먼저 쪼개야 반응해요.
Q Unsaturated fats are often liquid at room temperature because… | 불포화 지방이 액체인 까닭은? | their bent chains cannot pack closely ; they contain water ; they have no double bonds ; they are smaller than glucose | C=C에서 꺾여요.
Q A protein with four polypeptide chains has… | 사슬이 넷인 단백질은? | quaternary structure ; only primary structure ; no tertiary structure ; no peptide bonds | 헤모글로빈이 보기예요.
Q Why does the hydrolysed sample need to be neutralised before Benedict’s test? | 중화하는 까닭은? | Benedict’s reagent does not work in acid. ; Acid is coloured. ; Glucose is destroyed by water. ; It cools the solution. | 염기성에서 반응하는 시약이에요.
`);
DEEP('bi15', `
S 하나씩 짝지어 외우기 :: 물의 성질은 “성질 → 까닭 → 생물에게 좋은 점”으로 세 칸 표를 만들면 한 번에 외워요. ¶ <table class="tt"><tr><th>성질</th><th>생물에게</th></tr><tr><td>비열이 크다</td><td>체온과 물속 온도가 일정</td></tr><tr><td>증발열이 크다</td><td>땀으로 식힘</td></tr><tr><td>응집력</td><td>물관의 물기둥</td></tr><tr><td>용매</td><td>피와 세포질에서 나르고 반응</td></tr><tr><td>얼음이 뜬다</td><td>아래의 물이 얼지 않음</td></tr></table> 모두 <b>수소 결합</b> 하나에서 나와요.
S 샤가프와 왓슨, 크릭, 프랭클린 :: 샤가프는 어떤 생물이든 A와 T, G와 C의 양이 같다는 것을 찾았어요. 프랭클린의 X선 사진은 DNA가 나선이라는 것을 보여 줬고, 왓슨과 크릭은 이 자료들로 모형을 만들었어요. ¶ 여기서 계산 문제가 나와요. G가 30%면 C도 30%, 남은 40%를 A와 T가 반씩 나눠 20%예요. RNA는 한 가닥이라 이 규칙이 맞지 않아요. 비율이 안 맞으면 한 가닥이라는 증거예요.
S ATP가 화폐로 좋은 까닭 :: 포도당 하나에서 나오는 에너지는 한 번에 쓰기에 너무 커서 대부분 열로 버려져요. ATP는 작은 단위로, 한 단계 반응으로, 바로 나와요. 다시 만들기도 쉬워요. ¶ 저장은 하지 않아요. 몸속 ATP는 몇 초면 바닥나서 계속 새로 만들어요. 인산을 다른 분자에 붙여(인산화) 반응하기 쉽게 만드는 일도 해요.
E A DNA molecule contains 22% adenine. Calculate the percentage of guanine. :: 염기의 비율 :: A = T = 22%, so A + T = 44% ~ 짝끼리 같아요. ;; G + C = 100 − 44 = 56% ~ 나머지. ;; G = 28% ~ 반으로 나눠요.
M 수소 결합이 강해서 DNA가 안정하다고만 쓰는 실수. 하나는 약하지만 <b>수가 많아서</b>예요.
T 물의 성질 문제는 수소 결합을 첫 문장에 쓰고, 마지막 문장은 반드시 생물에게 어떤 도움이 되는지로 맺으세요.
T DNA와 RNA의 차이는 당, 염기, 가닥 수, 길이 가운데 셋을 골라 양쪽을 모두 쓰세요.
W latent heat of vaporisation=증발열; adhesion=부착력; metabolite=대사에 쓰이는 물질; deoxyribose / ribose=디옥시리보스 / 리보스; phosphate group=인산기; double helix=이중나선; phosphorylation=인산화; ATP synthase=ATP 합성효소; dipole=쌍극자
Q A sample of nucleic acid has 30% A, 18% U, 27% G and 25% C. It is… | 이 핵산은? | single-stranded RNA ; double-stranded DNA ; single-stranded DNA ; double-stranded RNA | U가 있고 A와 U의 양이 달라요.
Q Sweating cools the body because water has a high… | 땀이 몸을 식히는 까닭은? | latent heat of vaporisation ; density ; boiling point only ; pH | 증발하면서 열을 많이 가져가요.
Q Ice floats because… | 얼음이 뜨는 까닭은? | hydrogen bonds hold the molecules further apart ; it contains air ; it is heavier than water ; its molecules break up | 규칙적으로 벌어져 밀도가 작아져요.
Q Which is an advantage of ATP over glucose as an immediate energy source? | ATP가 포도당보다 나은 점은? | It releases energy in small amounts in one step. ; It stores more energy. ; It is insoluble. ; It is a larger molecule. | 바로, 조금씩 나와요.
Q Between G and C there are… | G와 C 사이의 결합은? | three hydrogen bonds ; two hydrogen bonds ; one covalent bond ; two ionic bonds | A와 T는 둘이에요.
`);
DEEP('bi2', `
S 활성화 에너지라는 언덕 :: 반응이 시작되려면 언덕을 넘을 에너지가 필요해요. 효소는 언덕을 낮춰서 37 °C에서도 넘게 해 줘요. 효소가 없으면 소화에 몇 년이 걸릴 거예요. ¶ 활성 부위에 들어간 기질은 결합이 당겨지거나 두 기질이 알맞은 방향으로 놓여요. 그래서 쉽게 반응해요. 효소는 <b>반응이 가는 방향이나 평형은 바꾸지 않고</b> 빨리만 해 줘요.
S 최종 산물이 스위치가 된다 :: 여러 효소가 줄지어 일하는 길에서, 마지막 산물이 첫 효소를 막는 일이 많아요. 산물이 충분하면 저절로 멈추고, 줄어들면 다시 시작해요. 이것이 최종 산물 억제예요. ¶ 난방기의 온도 조절기와 같아요. 되돌릴 수 있는 비경쟁적 저해라서 필요할 때 다시 켜져요. 독이나 어떤 약은 공유 결합으로 붙어 <b>되돌릴 수 없게</b> 막아요. 페니실린이 세균의 세포벽 효소를 이렇게 막아요.
S 돕는 분자들 :: 어떤 효소는 혼자 일하지 못해요. 이온(아밀레이스의 Cl⁻, 많은 효소의 Zn²⁺) 같은 보조 인자나, 비타민에서 만든 조효소(NAD, FAD)가 있어야 해요. 비타민이 조금만 모자라도 병이 나는 까닭이에요. ¶ 산업에서는 효소를 알갱이에 붙여(고정화) 써요. 제품과 쉽게 나뉘고, 다시 쓸 수 있고, 높은 온도에도 더 잘 견뎌요. 젖당 없는 우유를 이렇게 만들어요.
E Describe an experiment to investigate the effect of pH on the activity of catalase. :: 실험 설계하기 :: Use buffer solutions of pH 3, 5, 7, 9 and 11. ~ 바꾸는 것과 범위예요. ;; Measure the volume of oxygen produced in 60 s with a gas syringe. ~ 재는 것과 방법. ;; Keep temperature, enzyme volume and H₂O₂ concentration the same; repeat three times and find the mean. ~ 똑같이 둘 것과 반복.
M 비경쟁적 저해제가 활성 부위에 붙는다고 쓰는 실수.
T 온도 그래프는 최적 온도까지와 그 뒤를 나눠 설명하세요. 앞은 운동 에너지와 충돌, 뒤는 결합이 끊어져 활성 부위가 변하는 것이에요.
T “효소–기질 복합체가 더 많이/적게 생긴다”는 말이 들어가야 끝까지 점수를 받아요.
W catalyst=촉매; activation energy=활성화 에너지; cofactor / coenzyme=보조 인자 / 조효소; end-product inhibition=최종 산물 억제; reversible / irreversible inhibition=가역적 / 비가역적 저해; immobilised enzyme=고정화 효소; turnover number=회전수; saturated=포화된; complementary shape=딱 맞는 모양
Q Enzymes do NOT change… | 효소가 바꾸지 않는 것은? | the final equilibrium position ; the activation energy ; the rate ; the pathway | 빨리 도착할 뿐이에요.
Q In end-product inhibition, the product of the last step… | 최종 산물 억제에서 마지막 산물은? | inhibits an enzyme early in the pathway ; is broken down at once ; activates every enzyme ; becomes the substrate | 넘치면 스스로 멈춰요.
Q An advantage of immobilised enzymes is that they… | 고정화 효소의 장점은? | can be reused easily ; work without substrate ; never denature ; are cheaper to make | 제품과 쉽게 나뉘어요.
Q Doubling the enzyme concentration, with excess substrate, will… | 기질이 넉넉할 때 효소를 두 배로 하면? | double the rate ; halve the rate ; have no effect ; denature the enzyme | 활성 부위가 두 배예요.
Q NAD is an example of a… | NAD는? | coenzyme ; substrate ; inhibitor ; structural protein | 수소를 나르는 조효소예요.
`);
DEEP('bi3', `
S 세포 골격과 붙잡는 힘 :: 세포는 물주머니가 아니에요. 미세소관과 미세섬유가 뼈대를 이루어 모양을 잡고, 소포와 염색체를 나르는 길이 돼요. 섬모와 편모도 미세소관이라, 기도의 섬모가 점액을 밀어 올려요. ¶ 세포끼리도 이어져 있어요. 식물은 세포벽을 뚫는 원형질 연락사로, 동물은 막의 단백질로 붙어요.
S 미토콘드리아는 세균이었을까 :: 미토콘드리아와 엽록체에는 고리 모양 DNA와 70S 리보솜, 두 겹의 막이 있어요. 세균과 똑같죠. 그래서 아주 오래전 큰 세포가 세균을 삼켜 함께 살게 됐다고 봐요. 이것이 세포 내 공생설이에요. ¶ “어떤 증거가 있나?”를 물으면 <b>DNA, 리보솜, 두 겹 막, 스스로 나뉨</b> 네 가지를 대세요.
S HIV를 보기로 :: HIV는 RNA와 역전사효소를 가진 레트로바이러스예요. 겉의 당단백질이 도움 T세포의 수용체에 붙어 들어가고, RNA를 DNA로 바꿔 숙주의 DNA에 끼워 넣어요. 숨어 있다가 세포의 공장으로 새 바이러스를 만들어요. ¶ 바이러스 문제는 순서가 중요해요. attach → enter → copy → assemble → release. 각 단계에서 막는 약이 있다는 것도 함께 쓰면 좋아요.
E Explain why mitochondria are thought to have evolved from bacteria. :: 증거로 말하기 :: They have their own circular DNA, like bacteria. ~ 증거 하나. ;; They have 70S ribosomes, unlike the 80S ribosomes in the cytoplasm. ~ 비교까지. ;; They have a double membrane and divide by themselves. ~ 삼켜졌다는 생각과 맞아요.
M 원핵세포에 리보솜이 없다고 쓰는 실수. 70S 리보솜이 있어요.
T 전자 현미경 사진에서 소기관을 찾을 때는 근거를 함께 쓰세요. “It has cristae, so it is a mitochondrion.”
T “많은 미토콘드리아”로 끝내지 말고 그래서 ATP가 많고 무엇에 쓰는지까지 이어 가세요.
W cell wall=세포벽; plasmid=플라스미드; vesicle=소포; lysosome=리소좀; chloroplast=엽록체; cytoskeleton=세포 골격; endosymbiosis=세포 내 공생; host cell=숙주 세포; flagellum / cilium=편모 / 섬모
Q Which is evidence for endosymbiosis? | 세포 내 공생의 증거는? | Mitochondria contain 70S ribosomes. ; Nuclei contain chromosomes. ; Cells contain water. ; Bacteria have cell walls. | 세균의 리보솜과 같아요.
Q HIV is called a retrovirus because it… | HIV가 레트로바이러스인 까닭은? | makes DNA from RNA ; has no nucleic acid ; infects bacteria ; has a cell wall | 역전사효소가 있어요.
Q The structure that moves mucus in the airways is the… | 기도의 점액을 밀어 올리는 것은? | cilium ; capsule ; plasmid ; pilus | 짧은 털처럼 물결쳐요.
Q Bacterial cell walls are made of… | 세균의 세포벽 성분은? | peptidoglycan ; cellulose ; chitin ; lignin | 셀룰로스는 식물, 키틴은 균류예요.
Q A cell that secretes many proteins would have a lot of… | 단백질을 많이 내보내는 세포에 많은 것은? | rough endoplasmic reticulum ; chloroplasts ; plasmids ; cell walls | 만들고 내보내는 길이에요.
`);
DEEP('bi16', `
S 표본을 만드는 손 :: 양파 껍질을 얇게 벗겨 물방울 위에 놓고, 아이오딘으로 물들이고, 덮개 유리를 비스듬히 내려 공기 방울을 막아요. 빛이 지나가야 해서 <b>한 겹</b>이어야 하고, 투명해서 물들여야 보여요. ¶ 낮은 배율에서 먼저 찾고 높은 배율로 바꿔요. 높은 배율에서는 미동 나사만 써요. 조동 나사를 돌리면 렌즈가 유리를 깨요.
S 생물 그림 그리기 :: 연필로 선 하나를 또렷하게, 음영과 색은 없이, 종이의 절반을 넘게 그려요. 본 것만 그리고 교과서처럼 꾸미지 않아요. 이름표의 선은 자로 긋고 화살촉 없이 닿게 해요. ¶ 배율을 꼭 적어요. 그림의 길이를 재고 실제 길이로 나눠요. 비율이 맞는지도 점수에 들어가요. 핵이 세포의 4분의 1이면 그림에서도 그래야 해요.
S 가짜를 알아보기 :: 전자 현미경은 말리고 얇게 썰고 금속으로 물들여요. 그 과정에서 생긴 접힘이나 얼룩이 진짜 구조처럼 보일 수 있어요. 이것이 인공물(artefact)이에요. ¶ 여러 방법으로 준비한 표본에서 <b>되풀이해 보이면</b> 진짜예요. 분리한 소기관에서도 같은 것이 보이는지 확인해요. 과학은 도구를 의심하는 데서 나아가요.
E A drawing of a cell is 90 mm long. The actual length is 60 µm. Calculate the magnification. :: 배율 :: 90 mm = 90 000 µm ~ 단위를 먼저 맞춰요. ;; 90 000 ÷ 60 = 1500 ~ 그림을 실제로 나눠요. ;; × 1500 ~ 배율은 단위가 없고 ×를 붙여요.
M 배율을 올리면 해상도도 좋아진다고 쓰는 실수.
T 현미경을 비교할 때는 resolution, magnification, 살아 있는 표본, 비용 네 기준으로 나란히 쓰세요.
T 분획 문제는 세 조건(차갑게, 등장, 완충)마다 까닭을 하나씩 짝지으세요. 까닭 없이 이름만 쓰면 반만 맞아요.
W coverslip=덮개 유리; stain=염색하다; specimen=표본; objective lens=대물렌즈; calibrate=보정하다; supernatant / pellet=상층액 / 가라앉은 덩어리; vacuum=진공; cell fractionation=세포 분획; field of view=시야
Q Why are tissue sections usually thin in transmitted-light microscopy? | 투과광 현미경에서 조직 절편을 보통 얇게 만드는 이유는? | light can pass through ; they stay alive ; they do not move ; the lens is not broken | 빛이 지나가야 보여요.
Q Which stain shows starch grains blue-black? | 녹말을 청남색으로 물들이는 것은? | iodine solution ; Benedict’s solution ; biuret reagent ; ethanol | 양파나 감자에 써요.
Q After the first centrifugation, the mitochondria are in the… | 첫 원심분리 뒤 미토콘드리아는 어디에? | supernatant ; pellet ; filter paper ; coverslip | 핵이 먼저 가라앉고 더 빠르게 돌려야 내려와요.
Q A biological drawing should NOT include… | 생물 그림에 넣지 않는 것은? | shading ; a magnification ; labels ; clear lines | 또렷한 선만 써요.
Q A structure that is seen only because of the preparation method is an… | 준비 과정 때문에 생긴 가짜 구조는? | artefact ; organelle ; allele ; antibody | 되풀이해 보이는지로 가려요.
`);
DEEP('bi4', `
S 피크의 법칙으로 묶기 :: 확산 속도 ∝ (표면적 × 농도 차) ÷ 거리예요. 폐포, 창자, 뿌리털, 아가미가 모두 이 한 줄로 설명돼요. 넓고, 얇고, 차이를 크게 지켜요. ¶ 어떤 교환 기관이 나와도 세 칸을 채우세요. 창자라면 융모와 미세융모(넓이), 상피 한 겹(거리), 피가 계속 실어 감(농도 차)이에요.
S 공동 수송이라는 꾀 :: 창자의 세포는 포도당이 이미 많아도 더 들여와야 해요. ① 펌프가 ATP로 Na⁺를 피 쪽으로 내보내 세포 안의 Na⁺를 줄여요 ② Na⁺가 창자에서 세포로 들어올 때 포도당을 <b>함께 데리고</b> 들어와요 ③ 포도당은 피 쪽으로 촉진 확산해요. ¶ 회전문에 한 사람이 들어가면서 친구를 끌고 들어오는 것과 같아요. ATP를 직접 쓰는 것은 ①뿐이에요. 설사할 때 소금과 설탕을 함께 탄 물을 마시는 까닭이기도 해요.
S 감자로 수분 퍼텐셜 재기 :: 같은 크기의 감자 조각을 농도가 다른 설탕물에 하루 담그고 무게가 몇 % 변했는지 재요. 농도와 % 변화를 그려 0을 지나는 농도를 읽으면, 그 용액의 수분 퍼텐셜이 감자와 같아요. ¶ 넣기 전에 물기를 닦고, 처음 무게가 저마다 달라서 그램이 아니라 <b>% 변화</b>를 써요. 여기서 까닭을 묻는 문제가 자주 나와요.
E Explain how glucose is absorbed from the small intestine by co-transport. :: 순서대로 쓰기 :: Sodium ions are actively transported out of the epithelial cell into the blood. ~ ATP를 쓰는 단계예요. ;; This lowers the sodium ion concentration inside the cell. ~ 기울기를 만들어요. ;; Sodium ions then enter from the intestine with glucose through a co-transport protein, and glucose moves into the blood by facilitated diffusion. ~ 두 단계를 이어 써요.
M 삼투를 “농도가 높은 쪽에서 낮은 쪽”이라고만 쓰는 실수. 무엇의 농도인지 헷갈리니 water potential로 쓰세요.
T 삼투 답에는 “higher (less negative) water potential”과 “partially permeable membrane”을 꼭 넣으세요.
T 막을 지나는 방법을 물으면 단백질이 필요한가, ATP가 필요한가, 방향은 어디인가로 나눠 쓰세요.
W concentration gradient=농도 기울기; phospholipid bilayer=인지질 이중층; cholesterol=콜레스테롤; glycoprotein=당단백질; co-transport=공동 수송; lysis=용혈, 터짐; hypotonic / hypertonic=저장액 / 고장액; microvilli=미세융모; surface area to volume ratio=부피에 대한 표면적의 비
Q In co-transport of glucose, ATP is used directly to… | 포도당 공동 수송에서 ATP를 직접 쓰는 곳은? | pump sodium ions out of the cell ; move glucose into the blood ; open the channel for water ; break down glucose | 그 기울기로 포도당이 따라 들어와요.
Q Percentage change in mass is used in the potato experiment because… | % 변화를 쓰는 까닭은? | the pieces have different starting masses ; it is easier to spell ; mass cannot be measured ; it removes all errors | 그래야 공정하게 비교해요.
Q Which change would slow diffusion across a membrane? | 확산을 느리게 하는 것은? | a thicker membrane ; a larger surface area ; a steeper gradient ; a higher temperature | 거리가 멀어져요.
Q Red blood cells placed in pure water will… | 적혈구를 순수한 물에 넣으면? | burst ; shrink ; stay the same ; become turgid | 세포벽이 없어 터져요.
Q Facilitated diffusion differs from simple diffusion because it… | 촉진 확산이 단순 확산과 다른 점은? | uses membrane proteins ; needs ATP ; moves against the gradient ; only moves water | 내리막인 것은 같아요.
`);
DEEP('bi5', `
S 검문소가 지키는 주기 :: 세포는 아무 때나 나뉘지 않아요. G₁의 끝에서 크기와 DNA의 상처를 보고, G₂의 끝에서 복제가 잘 됐는지 보고, 중기에서 방추사가 모두 붙었는지 봐요. 통과하지 못하면 멈추거나 스스로 죽어요. ¶ 이 검문소를 만드는 유전자 가운데 원암 유전자는 가속 페달, 종양 억제 유전자는 브레이크예요. 페달이 눌린 채 고장 나거나 브레이크가 망가지면 암이 돼요.
S 뿌리 끝에서 세어 보기 :: 양파 뿌리 끝을 잘라 염산으로 부드럽게 하고, 물들이고, 눌러 한 겹으로 펴요. 뿌리 끝은 자라는 곳이라 분열하는 세포가 많아요. ¶ 유사분열 지수 = 분열 중인 세포 수 ÷ 전체 세포 수예요. 시간도 어림할 수 있어요. 주기가 24시간이고 100개 중 5개가 중기면 중기는 24 × 0.05 = 1.2시간쯤이에요.
S 메셀슨과 스탈 다시 보기 :: 무거운 ¹⁵N에서 기른 세균을 가벼운 ¹⁴N으로 옮겨요. 한 세대 뒤에는 모두 중간 무게, 두 세대 뒤에는 중간과 가벼운 것이 반반이에요. ¶ 만약 옛것이 통째로 남는(보존적) 방식이면 한 세대 뒤에 무거운 것과 가벼운 것 두 줄이 나왔을 거예요. <b>어떤 결과가 어떤 가설을 지웠는지</b> 쓰는 것이 이 문제의 핵심이에요.
E In a root tip, 12 of 200 cells are in metaphase. The cell cycle lasts 20 hours. Estimate the time spent in metaphase. :: 비율로 시간 구하기 :: 12 ÷ 200 = 0.06 ~ 그 단계에 있는 비율. ;; 0.06 × 20 = 1.2 hours ~ 전체 시간에 곱해요. ;; = 72 minutes ~ 분으로 바꿔도 좋아요.
M 간기를 “쉬는 때”라고 쓰는 실수. 가장 바쁜 때예요. DNA와 단백질을 만들어요.
T 각 단계는 염색체가 어디에 있고 무엇이 일어나는지 두 가지를 쓰세요. “line up at the equator”와 “spindle fibres attach to centromeres”처럼요.
T 염색체 수를 셀 때는 동원체의 수를 세세요. 후기에는 갈라져서 잠깐 두 배가 돼요.
W sister chromatid=자매 염색분체; equator=적도판; tumour=종양; tumour suppressor gene=종양 억제 유전자; mitotic index=유사분열 지수; root tip squash=뿌리 끝 눌러 펴기; leading / lagging strand=선도 가닥 / 지연 가닥; checkpoint=검문소; DNA ligase=DNA 연결효소
Q A tumour suppressor gene normally… | 종양 억제 유전자가 하는 일은? | slows cell division ; speeds up cell division ; makes antibodies ; copies DNA | 브레이크예요. 고장 나면 암이 될 수 있어요.
Q Cells from the root tip are used to observe mitosis because… | 뿌리 끝을 쓰는 까닭은? | they divide rapidly ; they contain chloroplasts ; they are dead ; they have no nucleus | 자라는 곳이에요.
Q After two generations in ¹⁴N, Meselson and Stahl found… | 두 세대 뒤의 결과는? | half intermediate and half light DNA ; only heavy DNA ; only intermediate DNA ; half heavy and half light DNA | 반보존적 복제와 맞아요.
Q The mitotic index is calculated as… | 유사분열 지수는? | cells in mitosis ÷ total cells ; total cells ÷ cells in mitosis ; cells in interphase ÷ total cells ; chromosomes ÷ cells | 나뉘고 있는 비율이에요.
Q The lagging strand is made in short fragments because DNA polymerase… | 지연 가닥이 조각으로 만들어지는 까닭은? | works only in the 5′ to 3′ direction ; is slow ; needs RNA ; cannot read adenine | 한 방향으로만 이어요.
`);
DEEP('bi6', `
S 어느 가닥을 읽을까 :: DNA의 두 가닥 가운데 틀이 되는 가닥만 읽혀요. mRNA는 읽지 않은 쪽(암호 가닥)과 글자가 같고 T만 U로 바뀌어요. ¶ 그래서 문제에서 <b>주형 가닥인지 암호 가닥인지</b>부터 확인하세요. 주형이면 짝을 짓고, 암호 가닥이면 T를 U로 바꾸기만 하면 돼요. 이걸 틀리면 그 뒤가 모두 틀려요.
S 켜고 끄는 스위치 :: 모든 세포에 같은 DNA가 있는데 눈과 간이 다른 까닭은 켜진 유전자가 다르기 때문이에요. 전사 인자라는 단백질이 유전자 앞에 붙어 켜거나 꺼요. ¶ DNA 글자는 그대로인데 꼬리표가 붙어 꺼지기도 해요. 메틸기가 붙거나 히스톤에 단단히 감기면 읽히지 않아요. 이것이 후성 유전이에요. 먹는 것과 스트레스가 꼬리표를 바꿀 수 있어요.
S 만든 뒤에도 손질이 남았다 :: 리보솜에서 나온 사슬은 아직 단백질이 아니에요. 접히고, 소포체와 골지체에서 당이 붙거나 잘려야 일을 해요. 인슐린은 긴 사슬에서 가운데가 잘려 나가야 움직여요. ¶ 원핵세포는 이런 손질을 못 해요. 그래서 어떤 사람 단백질은 세균이 아니라 효모나 동물 세포에서 만들어요. DNA 기술 단원과 이어지는 이야기예요.
E The coding strand of DNA is ATG GGT CCA. Give the mRNA sequence and the number of amino acids it codes for. :: 암호 가닥 읽기 :: mRNA: AUG GGU CCA ~ 암호 가닥이라 T만 U로 바꿔요. ;; three codons ~ 세 글자씩 끊어요. ;; three amino acids, starting with methionine ~ AUG가 시작이에요.
M tRNA가 DNA에서 아미노산을 가져온다고 쓰는 실수. 세포질에 있는 아미노산을 나르는 거예요.
T 전사와 번역은 장소, 효소, 재료, 결과물 네 칸으로 정리해 두면 어떤 문제든 답할 수 있어요.
T 돌연변이의 영향은 염기 → 코돈 → 아미노산 → 3차 구조 → 기능까지 끝까지 이어 쓰세요.
W template / coding strand=주형 가닥 / 암호 가닥; start / stop codon=개시 / 종결 코돈; polypeptide=폴리펩타이드; transcription factor=전사 인자; gene expression=유전자 발현; epigenetics=후성 유전학; methylation=메틸화; substitution / deletion / insertion=치환 / 결실 / 삽입; frameshift=틀 이동
Q If the template strand reads CAT, the mRNA codon is… | 주형 가닥이 CAT면 mRNA는? | GUA ; GTA ; CAU ; UAC | 짝을 짓고 T 대신 U를 써요.
Q Liver cells and nerve cells of one person differ because they… | 간세포와 신경세포가 다른 까닭은? | express different genes ; have different DNA ; have different numbers of chromosomes ; come from different zygotes | 켜진 유전자가 달라요.
Q Methylation of DNA usually… | DNA 메틸화는 보통? | switches genes off ; changes the base sequence ; doubles the DNA ; makes proteins | 글자는 그대로예요.
Q Bacteria cannot remove introns, so scientists insert… | 세균은 인트론을 못 잘라서 무엇을 넣을까? | DNA made from mRNA ; the whole human chromosome ; tRNA only ; amino acids | cDNA에는 인트론이 없어요.
Q A deletion of three bases usually causes… | 염기 세 개가 빠지면? | the loss of one amino acid ; a frameshift ; no protein at all ; a new gene | 세 글자라 뒤가 밀리지 않아요.
`);
DEEP('bi7', `
S 색소를 나눠 보기 :: 잎을 갈아 거름종이에 찍고 용매에 담그면 색소가 저마다 다른 높이로 올라가요. 카로틴이 가장 높고, 엽록소 a와 b가 그 아래예요. R<sub>f</sub>로 이름을 알아내요. ¶ 색소가 여럿이면 <b>더 많은 파장의 빛</b>을 잡을 수 있어요. 가을에 엽록소가 먼저 분해되면 가려져 있던 노랑과 주황이 드러나요.
S 순환적 인산화와 비순환적 인산화 :: 비순환은 광계 II와 I를 모두 지나 ATP, 환원된 NADP, 산소를 만들어요. 순환은 광계 I의 전자가 제자리로 돌아와 ATP만 더 만들어요. 캘빈 회로가 ATP를 NADPH보다 더 많이 쓰기 때문에 모자란 ATP를 채우는 거예요. ¶ 표로 비교하면 쉬워요. 쓰는 광계, 산소가 나오는지, 만드는 것 세 줄이면 돼요.
S 온실에서 계산하기 :: CO₂를 0.04%에서 0.1%로 올리면 토마토가 더 빨리 자라요. 하지만 빛이 약한 겨울에 CO₂만 올리면 돈만 써요. 그때의 제한 요인이 빛이기 때문이에요. ¶ 농부는 늘어난 수확의 값이 난방비와 CO₂ 값보다 클 때까지만 올려요. 경제에서 배우는 한계편익과 똑같아요. 자료를 보고 <b>어느 조건이 가장 알맞은지</b> 고르는 문제가 자주 나와요.
E In a chromatogram, a pigment moved 7.6 cm and the solvent front moved 8.0 cm. Calculate Rf and suggest the pigment. :: 색소 찾기 :: Rf = 7.6 ÷ 8.0 = 0.95 ~ 용매가 간 거리로 나눠요. ;; It travelled almost as far as the solvent, so it is very soluble in it. ~ 뜻을 말해요. ;; It is likely to be carotene. ~ 표의 값과 비교해 정해요.
M 산소가 이산화탄소에서 나온다고 쓰는 실수. 물이 쪼개질 때 나와요(photolysis).
T 명반응은 “들뜬 전자 → 전달계 → H⁺ 기울기 → ATP 합성효소” 네 마디를 빠뜨리지 마세요.
T 제한 요인 그래프는 기울어진 곳과 평평한 곳을 나눠 각각 무엇이 제한하는지 쓰고, 근거로 두 곡선을 비교하세요.
W chlorophyll=엽록소; photosystem=광계; ATP synthase=ATP 합성효소; reduced NADP=환원된 NADP; carbon fixation=탄소 고정; pigment=색소; absorption spectrum=흡수 스펙트럼; compensation point=보상점; stomata=기공
Q Having several pigments is an advantage because… | 색소가 여럿이면 좋은 까닭은? | more wavelengths of light can be absorbed ; less water is lost ; more oxygen is stored ; the leaf stays cool | 버리는 빛이 줄어요.
Q Cyclic photophosphorylation produces… | 순환적 인산화가 만드는 것은? | ATP only ; oxygen and ATP ; reduced NADP only ; glucose | 물을 쪼개지 않아요.
Q The carbon dioxide acceptor in the Calvin cycle is… | 캘빈 회로에서 CO₂를 받는 것은? | RuBP ; GP ; TP ; ATP | 5탄소 화합물이에요.
Q On a cold, bright day in a greenhouse with extra CO₂, the limiting factor is probably… | 춥고 밝고 CO₂가 많은 온실의 제한 요인은? | temperature ; light intensity ; CO₂ concentration ; oxygen | 효소가 느려요.
Q At the light compensation point… | 보상점에서는? | photosynthesis and respiration are equal ; photosynthesis stops ; respiration stops ; the plant dies | 드나드는 CO₂가 0이에요.
`);
DEEP('bi8', `
S 숫자로 따라가기 :: 포도당은 탄소 6개예요. 해당 과정에서 3 + 3으로 쪼개지고, 연결 반응에서 CO₂로 하나씩 빠져 2 + 2가 되고, 크렙스 회로에서 나머지 4개가 CO₂로 나가요. 들어간 탄소 6개가 모두 CO₂ 6개가 돼요. ¶ 포도당 하나에 연결 반응 2번, 크렙스 회로 <b>2바퀴</b>라는 것을 잊지 마세요. 피루브산이 둘이기 때문이에요. 계산이 반으로 틀리는 까닭이에요.
S 실제로 ATP가 38개가 아닌 까닭 :: 옛 책에는 36–38개라고 나오지만 요즘은 30개쯤으로 봐요. 막에서 H⁺가 조금 새고, 피루브산과 NAD를 옮기는 데도 에너지를 쓰기 때문이에요. ¶ 효율은 약 30–40%예요. 나머지는 열이 되어 체온을 지켜요. 갓난아기의 갈색 지방은 일부러 H⁺를 새게 해서 열만 만들어요.
S 호흡을 재는 장치 :: 호흡계에 싹튼 콩과 소다석회를 넣어요. 소다석회가 CO₂를 먹어 버리면, 부피가 줄어든 만큼이 쓴 산소예요. 관 속의 물감 방울이 움직인 거리로 재요. ¶ 유리구슬을 넣은 대조군을 함께 둬서 온도나 기압 때문에 움직인 것을 빼요. RQ를 구하려면 소다석회를 뺀 실험을 한 번 더 해요. RQ = 나온 CO₂ ÷ 쓴 O₂예요.
E In a respirometer the droplet moves 24 mm in 10 minutes. The tube has a cross-section of 0.8 mm². Find the rate of oxygen uptake. :: 호흡계 계산 :: volume = 24 × 0.8 = 19.2 mm³ ~ 거리에 넓이를 곱해요. ;; 19.2 ÷ 10 = 1.92 mm³ min⁻¹ ~ 시간으로 나눠요. ;; Divide by the mass to compare different samples. ~ 무게가 다르면 이렇게 해야 공정해요.
M 에너지가 “만들어진다”고 쓰는 실수. 포도당의 에너지가 ATP로 옮겨지는 거예요.
T 산화적 인산화는 “electrons → protons pumped → gradient → ATP synthase → oxygen is the final acceptor” 순서로 쓰세요.
T 산소가 없을 때를 묻는 문제의 열쇠는 언제나 NAD가 되돌아오는가예요.
W aerobic respiration=유산소 호흡; reduced NAD / FAD=환원된 NAD / FAD; acetyl coenzyme A=아세틸 CoA; decarboxylation=탈탄산; dehydrogenation=탈수소; lactate=젖산; respirometer=호흡계; respiratory quotient (RQ)=호흡률; proton gradient=양성자 기울기
Q For each glucose molecule, the Krebs cycle turns… | 포도당 하나에 크렙스 회로는 몇 바퀴? | twice ; once ; three times ; six times | 피루브산이 둘이에요.
Q Soda lime in a respirometer absorbs… | 소다석회가 먹는 것은? | carbon dioxide ; oxygen ; water ; nitrogen | 그래야 산소만 재요.
Q Decarboxylation means the removal of… | 탈탄산은 무엇을 떼는 것? | carbon dioxide ; hydrogen ; water ; oxygen | 연결 반응과 크렙스 회로에서 일어나요.
Q Glass beads are placed in the control respirometer to… | 대조군에 유리구슬을 넣는 까닭은? | keep the volume the same without respiration ; absorb oxygen ; make it heavier ; produce CO₂ | 살아 있지 않은 짝이에요.
Q Protons flow back into the matrix through… | 양성자가 기질로 돌아오는 길은? | ATP synthase ; the outer membrane ; ribosomes ; pyruvate carriers | 흐르면서 ATP를 만들어요.
`);
DEEP('bi9', `
S 물고기의 아가미와 곤충의 기관 :: 물고기는 물과 피를 반대 방향으로 흘려요(역류). 끝까지 물 쪽의 산소가 조금 더 많아서 전체 길이에서 산소가 넘어가요. 같은 방향이면 중간에 같아져 절반밖에 못 얻어요. ¶ 곤충은 피로 나르지 않고 가는 관(기관)이 근육까지 바로 이어져요. 몸이 크면 확산만으로는 늦어서 곤충이 거대해지지 못하는 까닭 가운데 하나예요.
S 숨을 쉬는 역학 :: 들이쉴 때 가로막이 내려가고 갈비 사이 바깥 근육이 갈비뼈를 들어 올려요. 부피가 커지고 압력이 바깥보다 낮아져 공기가 들어와요. 내쉴 때는 근육이 풀려 거꾸로예요. ¶ 공기가 들어와서 가슴이 부푸는 게 아니라, <b>가슴이 커져서 공기가 들어오는</b> 거예요. 원인과 결과를 뒤집어 쓰는 실수가 많아요. 분당 환기량 = 1회 호흡량 × 호흡수예요.
S CO₂는 어떻게 갈까 :: CO₂는 대부분 적혈구 안에서 탄산수소 이온이 되어 혈장에 녹아 가요. 이때 나온 H⁺를 헤모글로빈이 받으면서 산소를 놓아요. 보어 효과의 속사정이에요. ¶ 음이온이 나간 자리에 Cl⁻이 들어와 전하를 맞춰요(염화 이온 이동). 폐에서는 모두 거꾸로 일어나 CO₂가 나가요.
E Explain why counter-current flow makes fish gills efficient. :: 역류의 까닭 :: Water and blood flow in opposite directions. ~ 뜻부터. ;; Blood always meets water with a higher oxygen concentration, ~ 길 전체에서. ;; so a concentration gradient is maintained along the whole length of the gill. ~ 기울기를 지킨다가 핵심이에요.
M 가스 교환과 호흡(respiration)을 같은 말로 쓰는 실수.
T 교환 기관은 “feature → effect on rate”로 짝지어 쓰세요. thin epithelium → short diffusion distance처럼요.
T 해리 곡선을 비교할 때는 같은 pO₂에서 두 곡선의 포화도를 숫자로 읽어 근거로 쓰세요.
W ventilation=환기; diaphragm=가로막; intercostal muscles=갈비 사이 근육; tidal volume=1회 호흡량; partial pressure of oxygen=산소 분압; affinity=친화력; counter-current flow=역류; gill lamellae=아가미 박막; trachea / tracheole=기관 / 모세 기관
Q During inspiration, the diaphragm… | 들이쉴 때 가로막은? | contracts and flattens ; relaxes and rises ; does not move ; contracts and rises | 부피가 커져요.
Q Air enters the lungs because… | 공기가 들어오는 까닭은? | the pressure in the lungs falls below atmospheric pressure ; the lungs pull the air ; the air is heavier ; the alveoli contract | 부피가 커지면 압력이 낮아져요.
Q Most carbon dioxide is carried in the blood as… | CO₂는 대부분 어떤 꼴로? | hydrogencarbonate ions ; dissolved gas ; carbon monoxide ; glucose | 적혈구의 효소가 바꿔요.
Q Fetal haemoglobin has a higher affinity for oxygen so that… | 태아 헤모글로빈의 친화력이 높은 까닭은? | oxygen moves from the mother’s blood to the fetus ; the fetus needs no oxygen ; the mother keeps all the oxygen ; carbon dioxide is stored | 엄마 쪽에서 받아 와야 해요.
Q Tidal volume 0.5 dm³, 14 breaths per minute. The ventilation rate is… | 분당 환기량은? | 7.0 dm³ min⁻¹ ; 28 dm³ min⁻¹ ; 0.036 dm³ min⁻¹ ; 14.5 dm³ min⁻¹ | 0.5 × 14예요.
`);
DEEP('bi17', `
S 두 바퀴를 도는 까닭 :: 피가 폐를 지나면 압력이 뚝 떨어져요. 그래서 심장으로 돌아와 다시 밀어 주는 이중 순환을 해요. 폐로는 약하게, 온몸으로는 세게 보낼 수 있어요. ¶ 폐로 센 압력을 보내면 얇은 폐포의 모세혈관에서 물이 새어 나와요. 오른심실의 벽이 얇은 것은 모자라서가 아니라 알맞은 거예요.
S 심전도를 읽기 :: P파는 심방의 탈분극, QRS는 심실의 탈분극, T파는 심실의 재분극이에요. QRS가 큰 것은 심실 근육이 두껍기 때문이에요. ¶ R에서 다음 R까지의 시간으로 심박수를 구해요. 0.8초면 60 ÷ 0.8 = 75회예요. 간격이 고르지 않거나 P가 안 보이면 부정맥을 의심해요. 진짜 진단은 의사가 해요.
S 심장을 조절하는 신경 :: 심장은 스스로 뛰지만 빠르기는 뇌의 숨뇌가 정해요. 운동하면 CO₂가 늘어 피의 pH가 떨어지고, 화학 수용기가 알아채 교감 신경으로 동방결절을 빠르게 해요. 혈압이 너무 높으면 압력 수용기가 부교감 신경으로 느리게 해요. ¶ 자극 → 수용기 → 숨뇌 → 신경 → 동방결절 → 심박수 순서로 쓰면 어떤 조절 문제든 같은 틀이에요.
E The R–R interval on an ECG is 0.75 s and the stroke volume is 70 cm³. Calculate the cardiac output. :: 심전도에서 심박출량까지 :: heart rate = 60 ÷ 0.75 = 80 beats per minute ~ 간격으로 나눠요. ;; cardiac output = 80 × 70 = 5600 cm³ min⁻¹ ~ 1회 박출량을 곱해요. ;; = 5.6 dm³ min⁻¹ ~ 1000으로 나눠요.
M 동맥을 산소가 많은 피, 정맥을 산소가 적은 피로 외우는 실수. 폐동맥과 폐정맥은 반대예요.
T 심장 주기 그래프는 “두 선이 만나는 점에서 판막이 여닫힌다”고 쓰고, 어느 압력이 더 높은지 비교하세요.
T 심장병 위험 요인은 나열하지 말고 어떻게 해를 주는지까지 쓰세요. “높은 혈압은 혈관 안쪽을 다치게 해 기름이 쌓이기 쉽다”처럼요.
W aorta=대동맥; pulmonary artery / vein=폐동맥 / 폐정맥; stroke volume=1회 박출량; cardiac output=심박출량; electrocardiogram (ECG)=심전도; medulla oblongata=숨뇌; double circulation=이중 순환; lymph=림프; blood pressure=혈압
Q On an ECG, the QRS complex shows… | 심전도의 QRS는? | depolarisation of the ventricles ; depolarisation of the atria ; the heart resting ; blood flow in the aorta | 심실이 수축하기 직전이에요.
Q Double circulation allows blood to… | 이중 순환의 장점은? | return to the heart and be pumped at higher pressure to the body ; avoid the lungs ; flow in both directions ; mix completely | 다시 밀어 줘요.
Q During exercise, chemoreceptors detect… | 운동할 때 화학 수용기가 알아채는 것은? | a fall in blood pH ; a rise in blood oxygen ; a fall in temperature ; a rise in glucose | CO₂가 늘어 산성이 돼요.
Q The pulmonary vein carries… | 폐정맥의 피는? | oxygenated blood to the heart ; deoxygenated blood to the lungs ; oxygenated blood to the body ; lymph | 정맥이지만 산소가 많아요.
Q Reduced protein in the blood plasma can cause swelling because… | 혈장 단백질이 줄면 붓는 까닭은? | less water returns to the capillaries by osmosis ; the heart beats faster ; valves stop working ; arteries become thicker | 물을 끌어당기는 힘이 약해져요.
`);
DEEP('bi18', `
S 줄기와 잎의 자른 면 :: 줄기에서는 관다발이 둘레를 따라 있어 바람에 휘어도 버텨요. 뿌리에서는 가운데에 모여 당기는 힘을 견뎌요. 물관이 안쪽, 체관이 바깥쪽이에요. ¶ 물관은 가로 벽이 없고 리그닌으로 두꺼운 죽은 관이에요. 그래서 물이 막힘없이 흐르고 안으로 쭈그러지지 않아요. 체관은 살아 있지만 핵이 거의 없고, 반세포가 대신 살림을 해 줘요.
S 응집력–장력 이야기 :: ① 잎에서 물이 날아가요 ② 잎 세포의 수분 퍼텐셜이 낮아져 물관에서 물을 끌어요 ③ 물기둥이 당겨지는 힘(장력)을 받아요 ④ 물 분자끼리 수소 결합으로 붙어 끊어지지 않고 올라와요. ¶ 증거도 있어요. 한낮에는 나무줄기가 조금 <b>가늘어져요</b>. 안에서 당기기 때문이에요. 물관을 자르면 물이 새는 게 아니라 공기가 빨려 들어가요.
S 무기 이온과 잎의 신호 :: 질소가 모자라면 단백질과 엽록소를 못 만들어 오래된 잎부터 노래져요. 마그네슘은 엽록소의 한가운데 있어서 모자라면 잎맥 사이가 노래져요. 인이 모자라면 뿌리가 약하고 ATP와 DNA를 못 만들어요. ¶ 물에 잠긴 밭에서 식물이 시드는 것도 같은 이야기예요. 산소가 없어 호흡을 못 하면 ATP가 없고, 이온을 못 끌어들여 물도 못 들어와요.
E Explain how water moves from the xylem to the atmosphere. :: 물의 마지막 길 :: Water evaporates from the surfaces of mesophyll cells into the air spaces. ~ 잎 안에서 먼저 증발해요. ;; Water vapour diffuses out through the stomata down a water potential gradient. ~ 기공으로 나가요. ;; This lowers the water potential of the leaf cells, so water is drawn from the xylem. ~ 다시 물관으로 이어요.
M 물이 물관을 펌프처럼 밀려 올라간다고 쓰는 실수. 위에서 당기는 거예요.
T transpiration pull을 쓸 때는 cohesion, tension, hydrogen bonds 세 낱말을 모두 넣으세요.
T 건조 적응은 “구조 → 습기를 가둠 → 수분 퍼텐셜 기울기가 작아짐 → 증산이 줄어듦”까지 이어 쓰세요.
W vascular bundle=관다발; mesophyll=엽육; tension=장력; root pressure=뿌리압; endodermis=내피; mineral ion=무기 이온; nitrate / magnesium=질산염 / 마그네슘; cuticle=큐티클; assimilate=동화산물
Q During the day, the diameter of a tree trunk decreases because… | 낮에 줄기가 가늘어지는 까닭은? | the water in the xylem is under tension ; the phloem is empty ; the tree stops growing ; the bark dries out | 안쪽으로 당겨져요.
Q A plant lacking magnesium has yellow leaves because it cannot make enough… | 마그네슘이 모자라면 못 만드는 것은? | chlorophyll ; cellulose ; starch ; lignin | 엽록소 한가운데에 들어 있어요.
Q Xylem vessels are strengthened with… | 물관을 튼튼하게 하는 것은? | lignin ; starch ; chitin ; cholesterol | 쭈그러지지 않게 해요.
Q Waterlogged soil reduces ion uptake because roots lack… | 물에 잠긴 흙에서 이온을 못 흡수하는 까닭은? | oxygen for respiration ; carbon dioxide ; light ; water | ATP가 없어 능동 수송이 멈춰요.
Q Which supplies ATP for loading sucrose into the phloem? | 체관에 설탕을 싣는 데 ATP를 주는 것은? | companion cells ; xylem vessels ; guard cells ; root hairs | 미토콘드리아가 많아요.
`);
DEEP('bi10', `
S 신경계의 지도 :: 중추신경계는 뇌와 척수, 말초신경계는 거기서 뻗은 신경이에요. 말초는 뜻대로 움직이는 체성과 저절로 움직이는 자율로 나뉘고, 자율은 다시 <b>교감(싸우거나 달아나기)</b>과 부교감(쉬고 소화하기)으로 나뉘어요. ¶ 대뇌는 생각과 기억, 소뇌는 균형, 숨뇌는 호흡과 심장, 시상하부는 체온과 물을 맡아요. 표로 외우고 상황 문제에서 골라 쓰세요.
S 더하고 빼는 시냅스 :: 뉴런 하나에는 수천 개의 시냅스가 붙어요. 약한 신호가 여러 곳에서 같이 오거나(공간적 합산), 한곳에서 빠르게 이어 오면(시간적 합산) 역치를 넘어요. ¶ 어떤 전달 물질은 안쪽을 더 음성으로 만들어 신호를 <b>막아요</b>(억제성). 가속과 브레이크를 더해 결정하는 거예요. 카페인은 졸음을 부르는 물질의 수용체를 먼저 차지해서 잠을 쫓아요.
S 근육이 짧아지는 법 :: 신호가 근육에 닿으면 Ca²⁺가 나와 액틴의 가리개를 치워요. 마이오신 머리가 액틴에 붙어 당기고, ATP가 붙으면 떨어졌다가 다시 앞을 잡아요. 밧줄을 두 손으로 번갈아 당기는 것과 같아요. ¶ 실의 길이는 그대로이고 <b>겹치는 부분이 늘어나</b> 짧아져요. 죽으면 ATP가 없어 머리가 떨어지지 못해 몸이 굳어요.
E Describe how temporal summation can cause an action potential. :: 합산 설명하기 :: One presynaptic neurone releases neurotransmitter several times in quick succession. ~ 한곳에서 빠르게. ;; The depolarisations add together before the membrane recovers, ~ 더해져요. ;; so the threshold is reached and an action potential is generated. ~ 역치로 맺어요.
M 불응기를 “신경이 지쳐서 쉬는 때”로 쓰는 실수. Na⁺ 통로가 닫혀 있는 때라서 신호가 한쪽으로만 가요.
T 활동 전위는 mV 숫자, 어느 통로가 열리는지, 어떤 이온이 어느 쪽으로 가는지 세 가지를 단계마다 쓰세요.
T 약이나 독의 효과를 묻는 문제는 시냅스의 일곱 걸음 가운데 어디를 건드리는지부터 찾으세요.
W central / peripheral nervous system=중추 / 말초 신경계; sympathetic / parasympathetic=교감 / 부교감; sensory / relay / motor neurone=감각 / 연합 / 운동 뉴런; refractory period=불응기; saltatory conduction=도약 전도; summation=합산; sodium–potassium pump=나트륨–칼륨 펌프; acetylcholine=아세틸콜린; effector=반응기
Q Which part of the nervous system prepares the body for “fight or flight”? | 싸우거나 달아날 준비를 시키는 것은? | sympathetic ; parasympathetic ; somatic ; central | 심장이 빨라지고 동공이 커져요.
Q An inhibitory neurotransmitter makes the postsynaptic membrane… | 억제성 전달 물질은 막을? | more negative ; more positive ; thicker ; permeable to proteins | 역치에서 멀어져요.
Q During muscle contraction, the actin and myosin filaments… | 근육이 수축할 때 실은? | slide past each other ; become shorter ; dissolve ; join permanently | 겹치는 부분이 늘어요.
Q Which part of the brain controls balance and coordination? | 균형을 맡는 곳은? | cerebellum ; cerebrum ; medulla ; hypothalamus | 소뇌예요.
Q A toxin blocks calcium ion channels in the presynaptic knob. The result is that… | 칼슘 통로를 막으면? | no neurotransmitter is released ; the impulse becomes faster ; the enzyme works faster ; receptors multiply | 소포가 막과 합쳐지지 못해요.
`);
DEEP('bi11', `
S 정자와 난자를 비교하기 :: 정자는 작고 움직이고 수가 많아요. 머리에 핵과 효소가 든 첨체, 가운데에 미토콘드리아, 꼬리가 있어요. 난자는 크고 양분이 많고 한 달에 하나쯤 나와요. ¶ 정자 하나가 들어가면 난자의 겉이 굳어 다른 정자를 막아요. 둘이 들어가면 염색체 수가 틀어지기 때문이에요. 구조마다 “그래서 무엇에 좋은가”를 짝지으세요.
S 태반은 만남의 장소 :: 태반의 융모는 넓고 얇아요. 산소, 포도당, 항체는 태아에게, CO₂와 요소는 엄마에게 가요. 두 피는 섞이지 않아요. 피가 바로 섞이면 혈압과 혈액형 때문에 위험해요. ¶ 태반은 호르몬도 만들어요. 프로제스테론으로 자궁벽을 지켜요. 알코올, 니코틴, 어떤 바이러스는 이 벽을 지나가요. 그래서 임신 중에 조심하는 거예요.
S 호르몬으로 조절하는 의학 :: 피임약의 에스트로젠과 프로제스테론은 FSH와 LH를 눌러 배란을 막아요. 시험관 아기는 거꾸로 FSH를 주어 난자 여러 개를 키우고 몸 밖에서 수정시켜요. ¶ 이로운 점과 걱정을 나란히 묻는 문제가 있어요. 성공률과 비용, 여러 아이를 한꺼번에 갖는 위험, 남은 배아를 어떻게 할지에 대한 윤리를 양쪽으로 쓰세요.
E Explain how the contraceptive pill prevents pregnancy. :: 호르몬 되먹임 :: It contains progesterone (and often oestrogen). ~ 들어 있는 것. ;; These inhibit the release of FSH and LH from the pituitary gland. ~ 음성 되먹임이에요. ;; No follicle matures and there is no LH surge, so ovulation does not occur. ~ 끝까지 이어 써요.
M LH가 급히 오르는 때와 프로게스테론이 높은 때를 바꿔 쓰는 실수. LH의 급증이 배란을 일으키고, 그 뒤에 프로게스테론이 높아져요.
T 감수분열과 유사분열의 비교는 분열 횟수, 세포 수, 염색체 수, 유전적 차이 네 기준으로 쓰세요.
T 월경 주기는 호르몬 이름마다 “어디서 나와 무엇을 하고 무엇을 막는지”를 한 줄로 정리하세요.
W ovary / testis=난소 / 정소; follicle=여포; ovulation=배란; corpus luteum=황체; oestrogen / progesterone=에스트로젠 / 프로제스테론; homologous chromosomes=상동 염색체; zygote=접합자; embryo / fetus=배아 / 태아; implantation=착상
Q The acrosome of a sperm contains… | 정자의 첨체에 든 것은? | enzymes to digest the egg’s outer layer ; mitochondria ; DNA ; food stores | 뚫고 들어가게 해 줘요.
Q After ovulation, the corpus luteum secretes… | 배란 뒤 황체가 내놓는 것은? | progesterone ; FSH ; testosterone ; insulin | 자궁벽을 지켜요.
Q Maternal and fetal blood do not mix because… | 두 피가 섞이지 않아야 하는 까닭은? | high pressure or different blood groups could harm the fetus ; the fetus has no blood ; oxygen cannot diffuse ; the mother has no antibodies | 물질만 얇은 막으로 오가요.
Q In IVF, FSH is given to… | 시험관 시술에서 FSH를 주는 까닭은? | stimulate several follicles to mature ; stop ovulation ; thicken the placenta ; fertilise the egg | 난자를 여러 개 얻으려고요.
Q How many chromatids does a human cell have at metaphase I of meiosis? | 감수 1분열 중기의 염색분체 수는? | 92 ; 46 ; 23 ; 184 | 46개가 저마다 둘씩이에요.
`);
DEEP('bi19', `
S 꽃의 이름표 달기 :: 바깥부터 꽃받침(봉오리를 지킴), 꽃잎(곤충을 부름), 수술(꽃밥 + 수술대), 암술(암술머리 + 암술대 + 씨방)이에요. 씨방 안에 밑씨, 밑씨 안에 배낭이 있어요. ¶ 배낭에는 핵이 여덟 개 있어요. 시험에 필요한 것은 난세포 하나와 극핵 둘이에요. 이 셋이 정핵 둘과 만나 중복 수정이 돼요.
S 자가 수분을 피하는 방법들 :: 수술과 암술이 익는 때를 다르게 하거나, 암꽃과 수꽃을 따로 피우거나, 제 꽃가루가 붙으면 관이 자라지 못하게 해요(자가 불화합성). ¶ 자가 수분도 좋은 점이 있어요. 상대가 없어도 씨를 맺고, 잘 맞는 조합을 그대로 지켜요. 환경이 변하지 않으면 유리하고, 변하면 다양성이 있는 타가 수분이 유리해요. <b>상황에 따라 다르다</b>고 쓰는 문제예요.
S 씨 퍼뜨리기와 잠자기 :: 바람, 물, 동물, 스스로 터지기로 멀리 가요. 부모 곁에 떨어지면 빛과 물을 두고 다투기 때문이에요. ¶ 씨는 바로 싹트지 않고 잠을 자기도 해요. 겨울 추위를 지나야 깨는 씨가 있고, 껍질이 닳아야 깨는 씨도 있어요. 아브시스산이 잠을 지키고 지베렐린이 깨워요. 둘의 비율이 때를 정해요.
E Describe an investigation into the effect of sucrose concentration on pollen tube growth. :: 실험 설계 :: Place pollen on slides with 0%, 5%, 10%, 15% and 20% sucrose solution. ~ 바꾸는 것. ;; After one hour, measure the length of 20 pollen tubes with an eyepiece graticule. ~ 재는 것과 도구. ;; Keep temperature and the species of plant the same, and calculate the mean length. ~ 똑같이 둘 것과 평균.
M 씨와 열매를 같은 말로 쓰는 실수. 밑씨(ovule)가 씨가 되고, 씨방(ovary)이 열매가 돼요.
T 꽃의 적응은 구조 하나에 수분 방법과 까닭을 붙이세요. “feathery stigma → large surface area → catches pollen from the air”처럼요.
T 싹틀 때의 무게 변화는 dry mass와 fresh mass를 나눠 쓰세요. 물을 먹어 전체는 늘어도 마른 무게는 줄어요.
W sepal / petal=꽃받침 / 꽃잎; ovule=밑씨; polar nuclei=극핵; endosperm=배젖; seed coat (testa)=씨껍질; seed dispersal=씨 퍼뜨리기; abscisic acid=아브시스산; cotyledon=떡잎; self-incompatibility=자가 불화합성
Q Why is seed dispersal important? | 씨를 퍼뜨리는 까닭은? | It reduces competition with the parent plant. ; It makes seeds heavier. ; It stops germination. ; It prevents pollination. | 빛과 물을 두고 다투지 않아요.
Q During early germination, the dry mass of a seed decreases because… | 싹틀 때 마른 무게가 줄어드는 까닭은? | stored food is used in respiration ; water is lost ; starch is made ; the seed coat grows | 양분을 태워 써요.
Q Which hormone maintains seed dormancy? | 씨의 잠을 지키는 호르몬은? | abscisic acid ; gibberellin ; auxin ; ethene | 지베렐린과 반대로 일해요.
Q Which structure protects the flower bud? | 꽃봉오리를 지키는 것은? | sepal ; anther ; stigma ; ovule | 꽃받침이에요.
Q An advantage of self-pollination is that… | 자가 수분의 장점은? | seeds can form without another plant ; it increases variation ; it needs insects ; it prevents inbreeding | 혼자서도 씨를 맺어요.
`);
DEEP('bi12', `
S 요소는 어디서 올까 :: 단백질을 먹고 남은 아미노산은 저장할 수 없어요. 간에서 아미노기를 떼어 암모니아로 만들고(탈아미노), 독한 암모니아를 CO₂와 합쳐 덜 해로운 요소로 바꿔요. 이것을 콩팥이 내보내요. ¶ 물고기는 물이 많아 암모니아를 그대로 버리고, 새는 물을 아끼려 요산을 내보내요. 사는 곳에 따라 버리는 꼴이 달라지는 거예요.
S 콩팥이 멈추면 :: 투석기는 피와 투석액을 얇은 막 양쪽에서 반대로 흘려요. 투석액에는 포도당과 이온이 정상 농도로 들어 있어 요소와 넘치는 것만 빠져나가요. 일주일에 세 번, 몇 시간씩 걸려요. ¶ 이식은 한 번으로 일상을 되찾지만 맞는 사람을 찾기 어렵고, 면역이 공격하지 않게 약을 평생 먹어요. 두 방법을 <b>삶의 질, 비용, 위험, 기다림</b>으로 비교하세요.
S 혈당도 같은 틀로 :: 밥을 먹어 혈당이 오르면 이자의 β세포가 인슐린을 내보내요. 세포가 포도당을 더 들이고, 간은 글리코젠으로 바꿔요. 혈당이 떨어지면 α세포의 글루카곤이 글리코젠을 되돌려요. ¶ 제1형 당뇨는 인슐린을 못 만들고, 제2형은 세포가 인슐린에 둔해진 거예요. 체온, 물, 혈당 모두 <b>자극 → 수용기 → 조절 중추 → 반응기 → 되돌림</b>이라는 같은 틀로 설명돼요.
E Compare dialysis with a kidney transplant. :: 두 치료의 비교 :: Dialysis removes urea by diffusion but must be repeated several times a week. ~ 원리와 불편. ;; A transplant allows a more normal life, but immunosuppressant drugs are needed to prevent rejection. ~ 장점과 위험. ;; A transplant is usually better long term if a suitable donor is available. ~ 조건을 단 판단이에요.
M ADH가 물을 직접 옮긴다고 쓰는 실수. 집합관의 물 통로를 늘려 물이 삼투로 나가게 하는 거예요.
T 조절 문제는 처음에 무엇이 변했는지(water potential falls)부터 쓰고 되돌아오는 것으로 맺으세요.
T 네프론은 부위마다 “무엇이, 어느 쪽으로, 어떻게”를 한 줄로 쓰면 길어도 헷갈리지 않아요.
W deamination=탈아미노 반응; Bowman’s capsule=보먼주머니; medulla / cortex=수질 / 겉질; hypothalamus / pituitary gland=시상하부 / 뇌하수체; aquaporin=물 통로; negative feedback=음성 되먹임; insulin / glucagon=인슐린 / 글루카곤; dialysis=투석; transplant=이식
Q Urea is formed in the liver from… | 간에서 요소가 만들어지는 재료는? | excess amino acids ; excess glucose ; fatty acids ; cholesterol | 아미노기를 떼어 내요.
Q Dialysis fluid contains glucose at the same concentration as blood so that… | 투석액에 포도당을 넣는 까닭은? | glucose does not diffuse out of the blood ; urea stays in the blood ; the blood becomes sweeter ; water is removed | 농도가 같으면 빠져나가지 않아요.
Q Glucagon causes the liver to… | 글루카곤은 간에서? | break down glycogen into glucose ; store glucose as glycogen ; make urea ; release insulin | 혈당을 올려요.
Q In type 1 diabetes, the pancreas… | 제1형 당뇨에서 이자는? | produces little or no insulin ; produces too much insulin ; makes no enzymes ; releases ADH | 그래서 인슐린 주사가 필요해요.
Q After drinking a lot of water, the collecting duct becomes… | 물을 많이 마시면 집합관은? | less permeable to water ; more permeable to water ; blocked ; full of glucose | ADH가 줄어 묽은 오줌이 많이 나와요.
`);
DEEP('bi13', `
S 완전 우성이 아닐 때 :: 공동우성은 둘 다 나타나요. 혈액형 Iᴬ와 Iᴮ가 만나면 AB형이에요. i는 둘에게 열성이라 ii가 O형이에요. 유전자 하나에 형태가 셋 이상이면 복대립이라고 해요. ¶ 불완전 우성은 섞인 듯 보여요. 빨간 꽃과 흰 꽃이 만나 분홍이 나와요. 기호는 큰 글자, 작은 글자 대신 <b>위첨자</b>를 써서 헷갈리지 않게 해요.
S 비율이 9 : 3 : 3 : 1이 아닐 때 :: 두 유전자가 같은 염색체에 가까이 있으면 함께 다녀요(연관). 그래서 부모와 같은 조합이 훨씬 많아요. 교차가 일어나야 새 조합이 조금 나와요. ¶ 한 유전자가 다른 유전자를 가리기도 해요(상위). 색소를 만드는 유전자가 꺼져 있으면 무슨 색 유전자가 있든 하얗게 돼요. 9 : 3 : 4나 9 : 7이 보이면 상위를 떠올리세요.
S 가계도 읽기 :: 네모는 남자, 동그라미는 여자, 칠한 것은 형질이 나타난 사람이에요. 부모가 둘 다 안 나타나는데 아이에게 나타나면 <b>열성</b>이에요. 부모 모두 나타나는데 아이가 안 나타나면 우성이에요. ¶ 반성 유전이면서 열성인지 보려면, 나타난 엄마의 아들이 모두 나타나는지 확인해요. 근거로 삼은 사람의 번호를 답에 쓰세요. “3과 4는 정상인데 7이 나타났으므로 열성이다”처럼요.
E A man with blood group AB and a woman with group O have children. Give the possible blood groups. :: 혈액형 :: Parents: IᴬIᴮ × ii ~ O형은 ii 하나뿐이에요. ;; Gametes: Iᴬ or Iᴮ, and i ~ 생식세포를 꼭 써요. ;; Children: Iᴬi (group A) or Iᴮi (group B), 50% each ~ 부모와 같은 혈액형은 안 나와요.
M 3 : 1을 “네 명을 낳으면 꼭 셋과 하나”로 읽는 실수. 한 명마다의 확률이라 적게 낳으면 어긋날 수 있어요.
T 교배 문제는 기호, 부모, 생식세포, 표, 비율 다섯 줄을 빼놓지 마세요. 답만 맞으면 반만 받아요.
T 진화 문제에서 “적응하려고 변했다”고 쓰면 안 돼요. 이미 있던 변이가 골라진 거예요.
W codominance=공동우성; multiple alleles=복대립 유전자; linkage=연관; epistasis=상위; pedigree=가계도; carrier=보인자; monohybrid / dihybrid cross=단성 / 양성 잡종 교배; Hardy–Weinberg principle=하디–바인베르크 원리; variation=변이
Q Two unaffected parents have an affected child. The condition is… | 정상인 부모에게서 나타난 아이가 태어났다면? | recessive ; dominant ; codominant ; not genetic | 부모가 모두 숨겨 가지고 있었어요.
Q A 9 : 3 : 4 ratio in the F2 generation suggests… | 9 : 3 : 4는 무엇을 뜻할까? | epistasis ; linkage only ; codominance ; a mutation | 한 유전자가 다른 것을 가려요.
Q Parents with groups A (Iᴬi) and B (Iᴮi) could have a child with… | A형과 B형 부모의 아이는? | any of the four blood groups ; only A or B ; only AB ; only O | A, B, AB, O가 모두 가능해요.
Q Linked genes are… | 연관된 유전자는? | on the same chromosome ; always dominant ; on different chromosomes ; found only in males | 함께 물려받기 쉬워요.
Q Assume Hardy–Weinberg equilibrium at a two-allele locus with complete dominance. Of 400 plants, 36 show the recessive phenotype. The value of q is… | 두 대립유전자와 완전 우성, 하디·바인베르크 평형을 가정해요. 400그루 중 열성 표현형이 36그루일 때 열성 대립유전자 빈도 q의 추정값은? | 0.30 ; 0.09 ; 0.91 ; 0.70 | q² = 0.09의 루트예요.
`);
DEEP('bi20', `
S 숫자로 다양성 재기 :: 종이 몇이나 있는지뿐 아니라 고르게 있는지도 봐요. 한 종이 90%인 밭보다 다섯 종이 20%씩인 숲이 다양해요. 심프슨 지수 D = 1 − Σ(n/N)²로 재고, 1에 가까울수록 다양해요. ¶ 방형구를 <b>무작위로</b> 놓아 세고, 움직이는 동물은 잡아서 표시하고 다시 잡는 방법을 써요. 표시된 비율로 전체 수를 어림해요.
S 이름 붙이고 묶기 :: 생물은 역 → 계 → 문 → 강 → 목 → 과 → 속 → 종으로 묶어요. 이름은 속과 종 두 낱말이고 기울여 써요. <i>Homo sapiens</i>처럼 속만 대문자예요. ¶ 요즘은 생김새보다 DNA로 묶어요. 돌고래와 상어는 닮았지만 가깝지 않아요. 같은 환경에서 비슷해진 거예요(수렴 진화). 겉모습만 믿으면 안 되는 까닭이에요.
S 다양성을 지켜야 하는 까닭 :: 다양하면 병이나 기후가 바뀌어도 살아남는 것이 있어요. 새 약과 작물의 재료가 되고, 꽃가루받이와 깨끗한 물도 줘요. ¶ 국립공원처럼 사는 곳에서 지키는 방법(in situ)과 동물원, 씨앗 은행처럼 밖에서 지키는 방법(ex situ)이 있어요. 유전자 풀이 작은 동물은 멀리 떨어진 곳의 개체와 짝지어 줘요.
E In a sample, 40 beetles were marked. Later 50 were caught, of which 8 were marked. Estimate the population size. :: 표시하고 다시 잡기 :: N = (first sample × second sample) ÷ marked recaptured ~ 비율이 같다고 봐요. ;; = 40 × 50 ÷ 8 ~ 넣어요. ;; = 250 beetles ~ 표시가 해롭지 않고 드나듦이 없다는 가정을 붙여요.
M 자연 선택이 “가장 힘센 것”을 고른다고 쓰는 실수. 그 환경에서 더 많이 <b>번식하는</b> 것이에요.
T 종 분화 답은 isolation → no gene flow → different selection → allele frequencies change → cannot interbreed 다섯 마디로 외워 두세요.
T 보전 문제는 생태, 경제, 윤리의 까닭을 하나씩 들면 균형이 잡혀요.
W biodiversity=생물 다양성; species richness=종의 수; quadrat=방형구; mark–release–recapture=표지 재포획; taxonomy / classification=분류; phylogenetic tree=계통수; convergent evolution=수렴 진화; conservation=보전; endangered=멸종 위기의
Q An index of diversity close to 1 shows… | 다양성 지수가 1에 가까우면? | high diversity ; low diversity ; one species only ; no organisms | 여러 종이 고르게 있어요.
Q Dolphins and sharks have a similar shape because of… | 돌고래와 상어가 닮은 까닭은? | convergent evolution ; a recent common ancestor ; genetic drift ; the founder effect | 같은 환경에 따로 적응했어요.
Q Which is an example of ex situ conservation? | 서식지 밖 보전은? | a seed bank ; a national park ; a nature reserve ; a marine protected area | 원래 사는 곳이 아니에요.
Q The correct way to write a species name is… | 학명을 바르게 쓴 것은? | <i>Panthera leo</i> ; Panthera Leo ; panthera leo ; PANTHERA leo | 속만 대문자이고 기울여 써요.
Q Quadrats should be placed randomly to… | 방형구를 무작위로 놓는 까닭은? | avoid bias ; save time ; count animals ; include every plant | 좋은 곳만 고르지 않게요.
`);
DEEP('bi21', `
S 어떤 검정을 고를까 :: 질문의 꼴을 보면 정해져요. 두 평균이 다른가 → t-검정. 센 수가 기대와 맞나 → 카이제곱. 두 가지가 함께 변하나 → 상관 계수(Spearman 등). ¶ 자료가 <b>잰 값인지 센 수인지</b>부터 보세요. 키, 무게, 시간은 잰 값이고, “몇 마리가 습한 쪽에 있나”는 센 수예요. 이 한 번의 구별로 절반이 풀려요.
S 상관은 원인이 아니다 :: 아이스크림이 많이 팔리는 날 물놀이 사고도 많아요. 아이스크림이 사고를 부른 게 아니라 더운 날씨가 둘 다 늘린 거예요. ¶ 원인이라고 말하려면 다른 조건을 묶은 실험이 필요하고, 어떻게 영향을 주는지 설명할 수 있어야 해요. 자료 해석 문제에서 “그러므로 A가 B를 일으킨다”고 쓰면 거의 감점이에요. suggests, is associated with를 쓰세요.
S 표본을 어떻게 뽑을까 :: 들판 전체를 셀 수 없으니 일부만 봐요. 난수로 좌표를 정하면 치우치지 않아요. 바다에서 산으로 가듯 환경이 변하는 곳은 줄을 긋고 일정한 간격으로 재요(띠 조사). ¶ 얼마나 많이 재야 할까요? 평균이 더 이상 크게 안 변할 때까지예요. 한두 개를 더 재도 평균이 그대로면 충분해요.
E For a t-test, t = 2.95. The critical value at p = 0.05 with 18 degrees of freedom is 2.10. Write a conclusion about leaf length in sun and shade. :: t-검정의 결론 :: 2.95 is greater than 2.10, ~ 비교부터. ;; so the null hypothesis is rejected at the 5% level. ~ 귀무가설을 버려요. ;; There is a significant difference between the mean leaf lengths in sun and shade. ~ 무엇의 차이인지까지 써요.
M p &lt; 0.05를 “95% 맞다”로 읽는 실수. 차이가 없다고 할 때 이런 결과가 우연히 나올 확률이 5%보다 작다는 뜻이에요.
T 결론 문장에는 significant와 mean, 그리고 무엇과 무엇의 비교인지가 모두 들어가야 해요.
T 실험 설계 6점 문제는 바꾸는 것, 재는 것, 똑같이 둘 것 둘, 반복, 안전이나 분석까지 여섯 가지를 세어 보며 쓰세요.
W hypothesis=가설; variable=변수; sample size=표본 크기; random sampling=무작위 표집; transect=띠 조사선; correlation=상관; causation=인과 관계; significant difference=유의한 차이; t-test=t-검정
Q Which test would you use to compare the mean mass of two groups of mice? | 두 무리의 평균 질량을 비교하는 검정은? | t-test ; chi-squared test ; Hardy–Weinberg equation ; Simpson’s index | 잰 값의 평균 둘이에요.
Q “As A increases, B increases” shows… | 이 문장이 보여 주는 것은? | a positive correlation ; that A causes B ; no relationship ; a negative correlation | 원인인지는 아직 몰라요.
Q A transect is most useful when… | 띠 조사가 가장 쓸모 있는 때는? | the environment changes across an area ; the area is completely uniform ; animals move quickly ; there is only one plant | 바닷가나 숲 가장자리예요.
Q Increasing the sample size usually makes the mean… | 표본을 키우면 평균은? | more reliable ; larger ; smaller ; less useful | 우연의 영향이 줄어요.
Q In a χ² goodness-of-fit test with four categories and fully specified expected proportions, how many degrees of freedom are there? | 기대 비율이 미리 정해진 네 범주의 카이제곱 적합도 검정에서 자유도는? | 3 ; 4 ; 5 ; 2 | 총개수가 고정돼 있고 표본에서 추정한 모수가 없으므로 자유도는 4 − 1 = 3이에요.
`);
DEEP('bi14', `
S 유전자 지문 :: 사람의 DNA에는 짧은 말이 되풀이되는 곳이 있고, 몇 번 되풀이되는지가 저마다 달라요. 이 부분을 PCR로 늘려 크기를 재면 막대 무늬가 나와요. 여러 곳을 함께 보면 다른 사람과 모두 같을 확률이 아주 작아요. ¶ 친자 확인에서는 아이의 막대 하나하나가 <b>엄마나 아빠에게 있어야</b> 해요. 엄마에게 없는 막대가 아빠 후보에게도 없으면 친아버지가 아니에요. 이 논리를 글로 쓰는 문제가 나와요.
S 유전자를 고치는 의학 :: 고장 난 유전자 하나 때문에 생기는 병은 바이러스에 정상 유전자를 실어 넣어 고쳐 볼 수 있어요. 몸의 세포만 고치면 자손에게 전해지지 않아요. 정자, 난자, 배아를 고치면 대대로 이어져서 대부분의 나라가 막아요. ¶ 이로움(병을 없앰)과 걱정(엉뚱한 곳을 자름, 비용, 누가 정하는가)을 양쪽으로 쓰고, <b>어떤 조건이면 괜찮은지</b>로 판단을 맺으세요.
S 유전자 변형 작물의 두 얼굴 :: 벌레에 강한 옥수수는 농약을 줄이고, 비타민 A를 넣은 쌀은 영양을 채워요. 한편 꽃가루가 들판의 식물로 옮겨 갈 걱정, 몇몇 회사가 씨앗을 쥐는 문제, 저항성 벌레가 생기는 문제가 있어요. ¶ 보고서에서는 “위험하다/안전하다” 대신 어떤 작물에 대한 어떤 근거인지 밝히고, 연구에 돈을 댄 곳도 살펴보세요.
E A child’s DNA profile has bands at 3, 5, 8 and 12 kb. The mother has bands at 3, 8, 9 and 14 kb. Which bands must come from the father? :: 친자 확인 논리 :: Bands at 3 and 8 are shared with the mother. ~ 엄마에게서 왔을 막대를 지워요. ;; The bands at 5 and 12 are not found in the mother, ~ 남은 것을 봐요. ;; so they must have come from the biological father. ~ 후보에게 둘 다 있는지 보면 돼요.
M PCR에서 95 °C에 효소가 DNA를 자른다고 쓰는 실수. 열이 수소 결합을 끊는 거예요.
T PCR은 온도 세 개와 각각 무엇이 일어나는지를 표처럼 쓰면 점수를 놓치지 않아요.
T 윤리 문제는 찬성과 반대를 한 문장씩 쓰고 자기 판단에 조건을 붙이세요.
W DNA profiling=유전자 지문 분석; short tandem repeat=짧은 반복 서열; complementary DNA (cDNA)=상보적 DNA; reverse transcriptase=역전사효소; transgenic organism=유전자 변형 생물; gene therapy=유전자 치료; marker gene=표지 유전자; genome=유전체; ethical issue=윤리 문제
Q In paternity testing, every band in the child’s profile must match… | 아이의 막대는 모두 누구에게 있어야 할까? | either the mother or the father ; only the mother ; both parents ; neither parent | 절반씩 물려받아요.
Q Changing genes in body cells only means that the change… | 몸의 세포만 고치면? | is not passed to children ; is passed to all children ; affects sperm cells ; is always permanent | 생식세포는 그대로예요.
Q A marker gene is used to… | 표지 유전자의 쓸모는? | identify cells that took up the plasmid ; cut the DNA ; copy the DNA ; join the sticky ends | 성공한 것만 골라요.
Q During PCR, the strands separate at 95 °C because… | 95 °C에서 가닥이 떨어지는 까닭은? | hydrogen bonds are broken ; enzymes cut the DNA ; primers bind ; covalent bonds are broken | 가로대만 끊어져요.
Q Reverse transcriptase makes… | 역전사효소가 만드는 것은? | DNA from an RNA template ; RNA from DNA ; protein from RNA ; DNA from protein | 보통과 거꾸로예요.
`);

;
/* 경제, 경영에 과학에만 있던 것 채우기: 맞는 문장 / 틀린 문장 | 까닭, 새 단어, 그래프 없던 단원의 그래프 */
{
const HB = `
# e1
W finite resources=한정된 자원; needs / wants=필요 / 욕구; marginal benefit=한계편익; economic agent=경제 주체; capital goods / consumer goods=자본재 / 소비재
Scarcity exists because wants are unlimited but resources are limited. | Scarcity exists only in poor countries. | 부유한 나라도 모든 것을 가질 수는 없어요.
Opportunity cost is the next best alternative given up. | Opportunity cost is the total of all the alternatives given up. | 포기한 것 가운데 가장 좋은 하나만이에요.
A point inside the PPF shows unemployed or inefficient resources. | A point inside the PPF cannot be reached. | 닿을 수 없는 곳은 곡선 바깥이에요.
“Unemployment is 5%” is a positive statement. | “Unemployment is too high” is a positive statement. | 확인할 수 있으면 실증적, 가치 판단이면 규범적이에요.
Economic growth shifts the PPF outwards. | Using idle workers shifts the PPF outwards. | 놀던 자원을 쓰는 것은 안쪽에서 곡선 쪽으로 가는 거예요.
# e15
W free market=자유 시장; planned economy=계획경제; state-owned enterprise=국영 기업; laissez-faire economics=자유방임 경제; profit motive=이윤 동기; consumer sovereignty=소비자 주권
In a market economy, prices allocate most resources. | In a market economy, the government sets most prices. | 정부가 정하는 쪽은 계획경제예요.
Most real economies are mixed economies. | Most real economies are pure command economies. | 시장과 정부가 섞여 있어요.
A rising price signals producers to supply more. | A rising price signals producers to supply less. | 돈이 된다는 신호예요.
A command economy may lack incentives to innovate. | A command economy always gives the strongest incentives to innovate. | 보상이 같으면 새로 해 볼 까닭이 약해요.
Free markets may underprovide public goods. | Free markets always provide enough public goods. | 무임승차 때문에 돈을 낼 사람이 없어요.
# e2
W law of demand=수요의 법칙; market clearing price=시장 청산 가격; producer surplus=생산자 잉여; joint demand=결합 수요; determinants of demand=수요를 정하는 것들
A change in the price of the good causes a movement along the demand curve. | A change in the price of the good shifts the demand curve. | 자기 가격이면 선 위에서 점만 움직여요.
A rise in income increases demand for a normal good. | A rise in income decreases demand for a normal good. | 줄어드는 것은 열등재예요.
If the price of a substitute rises, demand for the good increases. | If the price of a substitute rises, demand for the good falls. | 비싸진 것 대신 사러 와요.
Excess demand puts upward pressure on price. | Excess demand puts downward pressure on price. | 모자라면 값이 올라요.
Higher production costs shift supply to the left. | Higher production costs shift demand to the left. | 비용은 파는 쪽의 이야기예요.
# e3
W price sensitive=가격에 민감한; perfectly inelastic=완전 비탄력적; perfectly elastic=완전 탄력적; absolute value=절댓값; perishable=상하기 쉬운
Demand is elastic when PED is greater than 1 in size. | Demand is elastic when PED is less than 1 in size. | 1보다 작으면 비탄력이에요.
If demand is inelastic, raising the price increases total revenue. | If demand is inelastic, raising the price reduces total revenue. | 손님이 조금만 줄어요.
Substitutes have a positive cross elasticity. | Substitutes have a negative cross elasticity. | 한쪽이 비싸지면 다른 쪽이 더 팔려요.
An inferior good has a negative income elasticity. | An inferior good has a positive income elasticity. | 소득이 늘면 덜 사요.
Demand becomes more elastic over a longer time. | Demand becomes less elastic over a longer time. | 대신할 것을 찾을 시간이 생겨요.
# e4
W private benefit / social benefit=사적 편익 / 사회적 편익; missing market=사라진 시장; overconsumption=과다 소비; common resource=공유 자원; socially optimal output=사회적으로 가장 좋은 산출량
A negative externality means social cost is greater than private cost. | A negative externality means private cost is greater than social cost. | 남에게 준 해가 더해져요.
A pure public good is non-rival and non-excludable. | A pure public good is rival and excludable. | 그 반대가 보통의 사적 재화예요.
Merit goods are under-consumed in a free market. | Merit goods are over-consumed in a free market. | 좋은 점을 다 모르거나 남에게 가는 이익을 빼고 생각해요.
Free riders benefit without paying. | Free riders pay more than others. | 돈을 안 내고 누리는 사람이에요.
Education creates positive externalities. | Traffic congestion creates positive externalities. | 길이 막히는 것은 남에게 해를 줘요.
# e5
W Pigouvian tax=피구세; emissions trading=배출권 거래; price control=가격 통제; administrative cost=행정 비용; state provision=정부 직접 제공
An effective maximum price is set below the equilibrium. | An effective maximum price is set above the equilibrium. | 균형보다 위면 아무 효과가 없어요.
An indirect tax shifts supply to the left. | An indirect tax shifts supply to the right. | 생산 비용이 늘어난 것과 같아요.
A subsidy lowers the price consumers pay. | A subsidy raises the price consumers pay. | 공급이 늘어 값이 내려요.
When demand is inelastic, consumers bear most of a tax. | When demand is inelastic, producers bear most of a tax. | 비싸도 사야 하니 값에 얹을 수 있어요.
A minimum price above equilibrium causes excess supply. | A minimum price above equilibrium causes excess demand. | 비싸면 만들 사람은 많고 살 사람은 적어요.
# e6
W sunk cost=매몰 비용; average fixed cost=평균 고정비용; increasing returns to scale=규모에 대한 수익 증가; minimum efficient scale=최소 효율 규모; implicit cost=암묵적 비용
Profit is maximised where MR = MC. | Profit is maximised where AR = AC. | 거기서는 정상 이윤뿐이에요.
Average fixed cost falls as output rises. | Average fixed cost stays the same as output rises. | 같은 비용을 더 많이 나눠요.
Diminishing returns occur in the short run. | Diminishing returns occur only in the long run. | 고정된 요소가 있을 때의 이야기예요.
MC cuts AC at its lowest point. | AC cuts MC at its lowest point. | 새 점수가 평균보다 높아지는 순간 평균이 올라요.
Economies of scale reduce average cost as a firm grows. | Economies of scale increase average cost as a firm grows. | 늘어나는 쪽은 규모의 불경제예요.
# e7
W homogeneous product=똑같은 제품; market power=시장 지배력; short-run equilibrium=단기 균형; sub-normal profit=정상 이하 이윤; productive capacity=생산 능력
A perfectly competitive firm is a price taker. | A perfectly competitive firm is a price maker. | 너무 작아서 가격을 못 정해요.
In long-run perfect competition, firms make normal profit. | In long-run perfect competition, firms make supernormal profit. | 새 기업이 들어와 사라져요.
Low barriers to entry allow new firms to enter. | High barriers to entry allow new firms to enter easily. | 장벽이 높으면 못 들어와요.
A firm should continue in the short run if price covers AVC. | A firm should always close if it makes a loss. | 고정비용은 닫아도 나가요.
Allocative efficiency occurs where P = MC. | Allocative efficiency occurs where P = AFC. | 마지막 하나의 가치와 비용이 같은 곳이에요.
# e8
W kinked demand curve=굴절 수요곡선; price leadership=가격 선도; game theory=게임 이론; tacit collusion=암묵적 담합; price agreement=가격 협정
A monopolist’s MR curve lies below its AR curve. | A monopolist’s MR curve lies above its AR curve. | 하나 더 팔려면 모두의 값을 내려야 해요.
Firms in an oligopoly are interdependent. | Firms in an oligopoly ignore each other. | 옆 가게가 무엇을 할지 늘 봐요.
A cartel is an agreement to limit competition. | A cartel is an agreement to increase competition. | 짜고 값을 올려요.
Price discrimination needs groups with different elasticities. | Price discrimination needs groups with the same elasticity. | 똑같이 민감하면 나눌 까닭이 없어요.
Monopolistic competition has differentiated products. | Monopolistic competition has identical products. | 똑같은 제품은 완전경쟁이에요.
# e17
W case study=사례 연구; rubric=채점표; word limit=단어 수 제한; counter-argument=반대 주장; justified judgement=근거 있는 판단; theoretical framework=이론의 틀
Evaluation weighs both sides before judging. | Evaluation only lists advantages. | 양쪽을 견주고 판단까지 가야 해요.
A diagram must be explained in the text. | A diagram gets full marks without any explanation. | 그림이 무엇을 보여 주는지 글로 이어요.
“Analyse” asks for chains of cause and effect. | “Analyse” asks for a one-line definition. | 한 줄 정의는 define이에요.
A recommendation should follow from the evidence. | A recommendation should introduce completely new theory. | 앞에서 한 분석에서 나와야 해요.
Paraphrased ideas still need a reference. | Paraphrased ideas do not need a reference. | 생각의 주인을 밝혀야 해요.
# e9
W short-run aggregate supply (SRAS)=단기 총공급; long-run aggregate supply (LRAS)=장기 총공급; productive potential=생산 잠재력; macroeconomic objective=거시경제 목표; imported inflation=수입 물가 상승
AD = C + I + G + (X − M). | AD = C + S + T + M. | 저축, 세금, 수입은 빠져나가는 것이에요.
A rise in oil prices shifts SRAS to the left. | A rise in oil prices shifts SRAS to the right. | 비용이 늘면 덜 만들어요.
LRAS shifts right when productivity improves. | LRAS shifts right when the price level rises. | 물가가 아니라 능력이 바꿔요.
A stronger currency tends to reduce net exports. | A stronger currency tends to increase net exports. | 수출이 비싸지고 수입이 싸져요.
A recessionary gap means output is below potential. | A recessionary gap means output is above potential. | 위쪽은 인플레이션 갭이에요.
# e10
W marginal propensity to consume (MPC)=한계소비성향; leakage=누출; autonomous spending=독립 지출; household / firm=가계 / 기업; animal spirits=야성적 충동 (기업의 심리)
A higher MPC makes the multiplier larger. | A higher MPC makes the multiplier smaller. | 받은 돈을 더 쓰면 더 많이 돌아요.
Savings, taxes and imports are withdrawals. | Savings, taxes and exports are withdrawals. | 수출은 들어오는 돈이에요.
Lower interest rates usually increase investment. | Lower interest rates usually reduce investment. | 빌리는 값이 싸져요.
MPC + MPS = 1 in a simple economy. | MPC + MPS = 0 in a simple economy. | 더 번 돈은 쓰거나 모아요.
Rising house prices can increase consumption. | Rising house prices always reduce consumption. | 부자가 된 느낌에 더 써요.
# e11
W seasonal unemployment=계절적 실업; underemployment=불완전 고용; basket of goods=장바구니 품목; menu costs=메뉴 비용; claimant count=실업 급여 신청자 수
Someone not looking for work is economically inactive. | Someone not looking for work is counted as unemployed. | 찾고 있어야 실업자예요.
Disinflation means prices rise more slowly. | Disinflation means prices are falling. | 내려가는 것은 디플레이션이에요.
Structural unemployment is caused by a mismatch of skills. | Structural unemployment is caused by the time taken to change jobs. | 옮기는 동안은 마찰적 실업이에요.
Unexpected inflation benefits borrowers. | Unexpected inflation benefits lenders. | 갚는 돈의 가치가 줄어요.
Higher wages can cause cost-push inflation. | Higher consumer confidence causes cost-push inflation. | 수요가 끌어올리는 것은 demand-pull이에요.
# e12
W gross national income (GNI)=국민총소득; deflator=물가를 빼는 지수; human capital=인적 자본; Lorenz curve=로렌츠 곡선; absolute / relative poverty=절대적 / 상대적 빈곤
Real GDP is adjusted for inflation. | Nominal GDP is adjusted for inflation. | 명목은 그때의 가격 그대로예요.
A Gini coefficient of 0 means perfect equality. | A Gini coefficient of 1 means perfect equality. | 1은 한 사람이 다 가진 거예요.
HDI includes income, education and health. | HDI measures only income. | 세 가지를 함께 봐요.
Actual growth can come from using spare capacity. | Potential growth comes only from using spare capacity. | 잠재 성장은 능력이 커지는 거예요.
GDP does not count unpaid housework. | GDP counts all unpaid housework. | 사고판 것만 세요.
# e13
W Monetary Policy Committee=통화정책위원회; inflation target=물가 목표; automatic stabiliser=자동 안정화 장치; austerity=긴축; transmission mechanism=정책이 퍼지는 길
Raising the base rate tends to reduce inflation. | Raising the base rate tends to increase consumer spending. | 빌리기 비싸고 모으기 좋아져요.
Fiscal policy uses taxation and government spending. | Fiscal policy uses the base rate. | 금리는 통화정책이에요.
Supply-side policies aim to shift LRAS to the right. | Supply-side policies aim to shift LRAS to the left. | 만드는 능력을 키워요.
A budget deficit is when spending exceeds tax revenue. | A budget deficit is when tax revenue exceeds spending. | 남으면 흑자예요.
Quantitative easing increases the money supply. | Quantitative easing reduces the money supply. | 중앙은행이 채권을 사서 돈을 풀어요.
# e14
W exports / imports=수출 / 수입; floating / fixed exchange rate=변동 / 고정 환율; dumping=덤핑; Marshall–Lerner condition=마셜–러너 조건; terms of trade=교역 조건
A depreciation makes exports cheaper abroad. | A depreciation makes imports cheaper. | 수입은 비싸져요.
Comparative advantage depends on opportunity cost. | Comparative advantage depends only on the amount of output. | 양으로 비교하는 것은 절대우위예요.
A tariff is a tax on imports. | A tariff is a limit on the quantity of imports. | 수량 제한은 quota예요.
The J-curve shows a trade deficit may worsen at first. | The J-curve shows a trade deficit improves immediately. | 계약이 이미 되어 있어 양이 늦게 바뀌어요.
Higher domestic interest rates tend to strengthen the currency. | Higher domestic interest rates tend to weaken the currency. | 돈이 이자를 따라 들어와요.
# e16
W deglobalisation=탈세계화; offshoring=해외 이전; carbon leakage=탄소 누출; aid=원조; debt relief=부채 탕감; stakeholder pressure=이해관계자의 압력
Climate change is a global negative externality. | Climate change is a positive externality. | 내뿜는 사람이 비용을 다 안 내요.
A supply shock can raise costs for firms worldwide. | A supply shock affects only one firm. | 사슬을 따라 퍼져요.
Depending on one export makes an economy vulnerable. | Depending on one export makes an economy more stable. | 값 하나에 나라가 흔들려요.
A carbon tax makes polluters pay. | A carbon tax pays firms to pollute. | 외부비용을 값에 넣는 거예요.
FDI may bring jobs and technology. | FDI means buying shares only for a quick sale. | 공장처럼 오래 머무는 투자예요.
# b11
W public / private sector organisation=공공 / 민간 조직; non-profit organisation=비영리 조직; organic growth=내부 성장; economies of scale=규모의 경제; bespoke service=맞춤 서비스
Added value = selling price − cost of bought-in materials. | Added value = selling price + cost of bought-in materials. | 더하는 게 아니라 빼요.
Farming is in the primary sector. | Banking is in the primary sector. | 은행은 서비스, 3차예요.
Small firms can survive by serving a niche. | Small firms can survive only by copying large firms. | 큰 회사가 안 하는 일을 해요.
Market capitalisation = share price × number of shares. | Market capitalisation = profit × number of workers. | 주식 전체의 값이에요.
A labour-intensive firm relies mainly on workers. | A capital-intensive firm relies mainly on workers. | 자본 집약은 기계예요.
# b12
W incorporated / unincorporated=법인 / 비법인; Memorandum and Articles of Association=정관; sleeping partner=투자만 하는 동업자; initial public offering (IPO)=기업 공개; cooperative=협동조합
A sole trader has unlimited liability. | A sole trader has limited liability. | 개인 재산까지 책임져요.
A plc can sell shares to the public. | An Ltd can sell shares on the stock exchange. | Ltd는 가족이나 아는 사람에게만 팔아요.
A company is legally separate from its owners. | A sole trader is legally separate from the business. | 개인 사업자는 사업과 한 몸이에요.
A franchisee pays royalties to the franchisor. | A franchisor pays royalties to the franchisee. | 이름을 빌린 쪽이 내요.
Shareholders in a limited company can lose only what they invested. | Shareholders in a limited company can lose their homes. | 유한 책임이에요.
# b13
W hierarchy of objectives=목표의 층; short-term / long-term objective=단기 / 장기 목표; measurable=잴 수 있는; revenue maximisation=수입 극대화; key performance indicator (KPI)=핵심 성과 지표
A SMART objective has a time limit. | A SMART objective should be vague. | T는 time-bound예요.
Strategy is the long-term plan to reach objectives. | Tactics are the long-term plan to reach objectives. | 전술은 짧고 작은 행동이에요.
A new business often aims to survive. | A new business always aims to maximise profit at once. | 처음에는 버티는 것이 먼저예요.
A mission statement explains why the business exists. | A mission statement lists daily tasks. | 존재하는 까닭이에요.
Growth and short-term profit can conflict. | Growth and short-term profit never conflict. | 키우려면 먼저 돈을 써야 해요.
# b14
W environmental scanning=환경 살피기; threat of new entrants=새 경쟁자의 위협; social trend=사회의 흐름; consumer protection law=소비자 보호법; core competence=핵심 역량
Strengths and weaknesses are internal. | Opportunities and threats are internal. | 기회와 위협은 바깥이에요.
PESTEL looks at the external environment. | PESTEL looks at a firm’s internal weaknesses. | 안쪽은 SWOT의 S와 W예요.
An ageing population is a social factor. | An ageing population is a technological factor. | 사람의 변화예요.
Higher interest rates can reduce demand for goods bought on credit. | Higher interest rates increase demand for goods bought on credit. | 빌리는 값이 올라요.
A SWOT analysis is a snapshot that must be updated. | A SWOT analysis stays correct for ever. | 바깥은 계속 변해요.
# b15
W ethical audit=윤리 감사; whistleblowing=내부 고발; exploitation=착취; philanthropy=기부, 자선; code of conduct=행동 강령
Ethical behaviour can go beyond the law. | Ethical behaviour means only obeying the law. | 법은 가장 낮은 선이에요.
Employees are internal stakeholders. | Suppliers are internal stakeholders. | 납품업체는 바깥이에요.
Every shareholder is a stakeholder. | Every stakeholder is a shareholder. | 이해관계자가 더 넓은 말이에요.
Greenwashing means exaggerating environmental benefits. | Greenwashing means reducing water pollution. | 말로만 친환경인 거예요.
CSR may increase short-term costs. | CSR always lowers short-term costs. | 이득은 평판을 거쳐 늦게 와요.
# b16
W customer needs=고객의 필요; competitive market=경쟁 시장; perception=인식; customer loyalty=고객 충성도; dynamic market=빠르게 변하는 시장
Market share = firm’s sales ÷ total market sales × 100. | Market share = total market sales ÷ firm’s sales × 100. | 전체에서 차지하는 몫이에요.
A niche market is a small, specialised segment. | A niche market is the whole population. | 모두를 노리는 것은 대중 시장이에요.
A market-orientated firm starts with customer needs. | A product-orientated firm starts with customer needs. | 제품 중심은 만들 수 있는 것부터예요.
A USP makes a product different from rivals. | A USP makes a product identical to rivals. | 고를 까닭을 줘요.
Keeping customers is often cheaper than finding new ones. | Finding new customers is always cheaper than keeping old ones. | 이미 알고 믿으니까요.
# b17
W behavioural segmentation=행동에 따른 세분화; market research=시장 조사; response rate=응답률; sampling error=표본 오차; desk research / field research=책상 조사 / 현장 조사
Primary research collects new data. | Secondary research collects new data. | 2차는 이미 있는 자료예요.
Qualitative data explains opinions and reasons. | Qualitative data is always numerical. | 숫자는 정량 자료예요.
A larger sample is usually more reliable. | A smaller sample is usually more reliable. | 우연의 영향이 줄어요.
Age and income are demographic variables. | Lifestyle and values are demographic variables. | 그건 심리적 기준이에요.
Secondary research may be out of date. | Secondary research is always up to date. | 다른 때, 다른 목적으로 모은 거예요.
# b18
W core / augmented product=핵심 / 확장 제품; launch=출시; rebranding=브랜드 바꾸기; obsolete=쓸모없어진; product line / range=제품 라인 / 범위
A cash cow has a high share of a low-growth market. | A cash cow has a low share of a high-growth market. | 그건 question mark예요.
Extension strategies lengthen the maturity stage. | Extension strategies end the product at once. | 수명을 늘려요.
Profit is often negative at the introduction stage. | Profit is usually highest at the introduction stage. | 개발비와 광고비가 먼저 나가요.
A star needs investment to keep its share. | A star needs no investment at all. | 빨리 크는 시장이라 계속 써야 해요.
Cannibalisation means a new product takes sales from an old one. | Cannibalisation means a rival takes all the sales. | 같은 회사의 제품끼리예요.
# b19
W dynamic pricing=변동 가격; predatory pricing=약탈적 가격; premium pricing=고가 전략; AIDA model=AIDA 모형 (주의, 관심, 욕구, 행동); return on advertising=광고 효과
Price skimming starts with a high price. | Price skimming starts with a low price. | 낮게 시작하는 것은 침투 가격이에요.
Penetration pricing aims to gain market share quickly. | Penetration pricing aims to earn high profit per unit at once. | 먼저 많은 손님을 모아요.
Price is the only P that brings in revenue. | Promotion is the only P that brings in revenue. | 나머지는 모두 비용이에요.
Penetration pricing suits price-elastic demand. | Penetration pricing suits perfectly inelastic demand. | 싸게 해도 손님이 안 늘면 소용없어요.
£9.99 is an example of psychological pricing. | £9.99 is an example of cost-plus pricing. | 싸게 느끼게 하는 거예요.
# b20
W multichannel distribution=여러 경로 유통; logistics=물류; franchise outlet=가맹점; last-mile delivery=마지막 배송; customer relationship=고객 관계
A shorter channel gives the producer more control. | A longer channel gives the producer more control. | 손이 많아질수록 멀어져요.
Wholesalers break bulk for retailers. | Wholesalers sell only to final consumers. | 큰 묶음을 나눠 가게에 팔아요.
E-commerce can reach customers without physical shops. | E-commerce always needs a physical shop. | 자리의 값을 아껴요.
The 4Ps should support each other. | The 4Ps should be planned separately. | 비싼 제품을 허름한 곳에서 팔면 어긋나요.
Each intermediary adds a mark-up. | Each intermediary lowers the final price. | 저마다 이윤을 붙여요.
# b21
W debt / equity finance=부채 / 자기 자본 조달; business angel=엔젤 투자자; debt factoring=매출채권 팔기; sale of assets=자산 매각; interest / repayment=이자 / 상환
Retained profit does not need to be repaid. | Retained profit must be repaid with interest. | 회사가 번 자기 돈이에요.
Rent is usually a fixed cost. | Raw materials are usually a fixed cost. | 많이 만들수록 재료가 더 들어요.
An overdraft suits short-term needs. | An overdraft suits buying a factory. | 이자가 비싸 오래 쓰면 손해예요.
Contribution per unit = price − variable cost per unit. | Contribution per unit = price − fixed cost. | 고정비는 단위마다 안 빼요.
Selling shares dilutes ownership. | Taking a bank loan dilutes ownership. | 은행은 주인이 되지 않아요.
# b5
W break-even analysis=손익분기 분석; selling price=판매 가격; units sold=판매량; profit area=이윤 구간; linear=직선인
Break-even output = fixed costs ÷ contribution per unit. | Break-even output = variable costs ÷ contribution per unit. | 고정비를 하나하나로 메워요.
At break-even, total revenue equals total cost. | At break-even, profit is at its maximum. | 이윤도 손실도 0이에요.
A higher price lowers the break-even point. | A higher price raises the break-even point. | 하나마다 더 많이 남아요.
Higher fixed costs raise the break-even point. | Higher fixed costs lower the break-even point. | 메울 돈이 늘어요.
Margin of safety = actual output − break-even output. | Margin of safety = break-even output − fixed costs. | 얼마나 줄어도 괜찮은지예요.
# b22
W depreciation=감가상각; balance sheet=대차대조표; creditors / debtors=채권자 / 채무자; current ratio=유동비율; inter-firm comparison=기업 간 비교
Gross profit = revenue − cost of sales. | Gross profit = revenue − all expenses. | 비용을 다 빼면 영업이익이에요.
A statement of financial position shows one date. | A statement of financial position shows a whole year’s sales. | 한순간의 사진이에요.
The acid test ratio excludes inventory. | The acid test ratio includes only inventory. | 재고는 바로 돈이 안 돼요.
High gearing means more risk when interest rates rise. | High gearing means no loans. | 빚에 많이 기댄 거예요.
Ratios are most useful when compared over time or with rivals. | One ratio alone is enough to judge a firm. | 견줄 것이 있어야 뜻이 있어요.
# b6
W receipts / payments=수입 / 지출 (현금); seasonal demand=계절 수요; solvency=지급 능력; budget holder=예산 책임자; cash flow crisis=현금 위기
Profit and cash are not the same. | Profit and cash are always the same. | 외상이면 이윤은 있고 돈은 없어요.
Closing balance = opening balance + net cash flow. | Closing balance = opening balance − net cash flow. | 들어온 만큼 더해요.
Higher costs than budgeted is an adverse variance. | Higher costs than budgeted is a favourable variance. | 이윤을 줄이면 불리한 차이예요.
Offering longer trade credit can worsen cash flow. | Offering longer trade credit always improves cash flow. | 돈이 늦게 들어와요.
A profitable firm can still fail through lack of cash. | A profitable firm can never fail. | 월급날 현금이 없으면 멈춰요.
# b35
W self-assessment=자기 평가; critical reflection=비판적 성찰; transferable skill=어디서나 쓰는 능력; first person=일인칭; turning point=전환점
Reflection explains what you learned and why. | Reflection only describes what happened. | 있었던 일은 시작일 뿐이에요.
A good journal links experience to theory. | A good journal avoids all theory. | 배운 것으로 설명해야 깊어져요.
Honest weaknesses can earn marks. | You lose marks for every weakness you admit. | 고칠 방법까지 쓰면 점수예요.
An action plan should be specific. | An action plan should say only “work harder”. | 언제 무엇을 할지가 있어야 해요.
First person is normal in reflective writing. | First person is never allowed in reflective writing. | 내 경험이라 I를 써요.
# b24
W wide / narrow span=넓은 / 좁은 관리 범위; bureaucracy=관료제; empowerment=권한 위임; informal organisation=비공식 조직; reporting line=보고 체계
A flat structure has few levels and a wide span. | A flat structure has many levels and a narrow span. | 그건 tall이에요.
Delegation passes authority to a subordinate. | Delegation passes final accountability to a subordinate. | 마지막 책임은 상사에게 남아요.
Decentralisation lets local managers decide. | Centralisation lets local managers decide. | 중앙 집권은 본사가 정해요.
Delayering removes levels of management. | Delayering adds levels of management. | 층을 걷어 내는 거예요.
In a matrix structure, staff may have two managers. | In a matrix structure, staff have no manager. | 기능과 프로젝트 양쪽에 보고해요.
# b25
W artefacts=겉으로 보이는 것 (사무실, 옷); espoused values=내세우는 가치; underlying assumptions=바탕에 깔린 생각; uncertainty avoidance=불확실성 회피; organisational change=조직 변화
A role culture relies on rules and procedures. | A power culture relies on rules and procedures. | 권력 문화는 한 사람이 빨리 정해요.
A task culture suits project teams. | A role culture suits fast-changing projects best. | 규칙이 많으면 느려요.
A strong culture can resist change. | A strong culture always welcomes change. | 단단할수록 바꾸기 어려워요.
Culture clash can cause a merger to fail. | Culture has no effect on mergers. | 일하는 방식이 부딪혀요.
Most of the culture iceberg is hidden. | Most of the culture iceberg is visible. | 보이는 것은 꼭대기뿐이에요.
# b26
W change management=변화 관리; sense of urgency=절박함; coalition=이끄는 모임; inertia=관성; pilot scheme=시범 운영
Lewin’s first step is to unfreeze. | Lewin’s first step is to refreeze. | 굳히기는 마지막이에요.
Restraining forces work against change. | Driving forces work against change. | 미는 힘이 driving이에요.
Participation can reduce resistance. | Secrecy usually reduces resistance. | 모르면 더 불안해요.
Short-term wins keep people motivated. | Short-term wins mean the change is finished. | 너무 일찍 끝났다고 하면 되돌아가요.
Performance may fall at first during change. | Performance always rises immediately during change. | 새 방식에 익숙해지는 시간이 필요해요.
# b4
W throughput=처리량; economies of scale=규모의 경제; computer-aided manufacturing (CAM)=컴퓨터 제조; idle time=노는 시간; standardised product=표준 제품
Job production makes unique products. | Flow production makes unique products. | 흐름 생산은 똑같은 것을 많이 만들어요.
Labour productivity = output ÷ number of workers. | Labour productivity = number of workers ÷ output. | 한 사람당 얼마인지예요.
Capacity utilisation = actual output ÷ maximum output × 100. | Capacity utilisation = maximum output ÷ actual output × 100. | 100%를 넘을 수 없어요.
A bottleneck limits the output of the whole process. | A bottleneck speeds up the whole process. | 가장 느린 곳이 전체를 정해요.
Higher utilisation spreads fixed costs. | Higher utilisation raises fixed cost per unit. | 같은 비용을 더 많이 나눠요.
# b27
W continuous improvement=계속 개선하기; inspection=검사; right first time=처음부터 바르게; cost of quality=품질 비용; Six Sigma=식스 시그마
Quality assurance builds quality into every stage. | Quality control builds quality in before production. | 관리는 끝에서 검사하는 쪽이에요.
Kaizen means small, continuous improvements. | Kaizen means one big change every ten years. | 날마다 조금씩이에요.
TQM makes quality everyone’s responsibility. | TQM makes quality the inspector’s job only. | 모두의 일이에요.
Lean production aims to reduce waste. | Lean production aims to increase stock. | 재고도 낭비로 봐요.
Benchmarking compares a firm with the best performers. | Benchmarking compares a firm only with its own past. | 잘하는 곳에서 배워요.
# b28
W procurement=구매, 조달; just-in-time delivery=적시 배송; supply chain disruption=공급망 끊김; warehouse=창고; stock control chart=재고 관리 그래프
JIT reduces the cost of holding stock. | JIT increases the cost of holding stock. | 쌓아 두지 않아요.
Buffer stock protects against delays. | Buffer stock is the largest order possible. | 만약을 위한 조금이에요.
Re-order level = lead time usage + buffer stock. | Re-order level = maximum stock − lead time. | 올 때까지 쓸 양에 여유를 더해요.
Outsourcing may reduce control over quality. | Outsourcing always increases control over quality. | 남이 하니 보기 어려워요.
Multiple sourcing increases resilience. | Single sourcing increases resilience. | 하나가 끊기면 모두 멈춰요.
# b29
W human resource management (HRM)=인적 자원 관리; headhunting=스카우트; gross misconduct=중대한 잘못; flexible working=유연 근무; retention rate=유지율
A person specification lists skills and qualities. | A job description lists the candidate’s qualities. | 직무 설명은 할 일을 적어요.
Labour turnover = leavers ÷ average staff × 100. | Labour turnover = new staff ÷ leavers × 100. | 떠난 사람의 비율이에요.
Internal recruitment is usually quicker and cheaper. | Internal recruitment always brings new ideas. | 새 생각은 밖에서 와요.
Soft HRM treats staff as valuable assets. | Hard HRM focuses on staff well-being first. | 하드는 비용과 숫자를 먼저 봐요.
Induction helps new staff settle in. | Induction is training for staff who are leaving. | 처음 온 사람을 위한 거예요.
# b7
W division of labour=분업; social needs / esteem needs=사회적 욕구 / 존중의 욕구; job satisfaction=직무 만족; performance-related pay=성과급; bonus=보너스
Herzberg said pay is a hygiene factor. | Herzberg said pay is a motivator. | 모자라면 불만이지만 많다고 신나지는 않아요.
Taylor believed workers are motivated mainly by money. | Mayo believed workers are motivated only by money. | 메이요는 관심과 관계를 봤어요.
Job enrichment gives more responsibility. | Job rotation gives more responsibility. | 순환은 같은 수준의 일을 바꾸는 거예요.
Maslow’s highest level is self-actualisation. | Maslow’s highest level is safety. | 안전은 아래에서 둘째예요.
In Vroom’s theory, motivation falls to zero if one belief is zero. | In Vroom’s theory, only the reward matters. | 셋을 곱하기 때문이에요.
# b30
W leadership style=리더십 방식; people-orientated / task-orientated=사람 중심 / 일 중심; charisma=카리스마; emotional intelligence=감성 지능; span of influence=영향력의 범위
Autocratic leadership can suit an emergency. | Laissez-faire leadership suits an emergency best. | 급할 때는 빨리 정해야 해요.
Theory X managers think workers dislike work. | Theory Y managers think workers dislike work. | Y는 스스로 한다고 봐요.
Democratic leaders involve staff in decisions. | Autocratic leaders involve staff in decisions. | 혼자 정하는 쪽이에요.
Contingency theory says the best style depends on the situation. | Contingency theory says one style is always best. | 상황에 맞춰요.
Paternalistic leaders decide but care for staff welfare. | Paternalistic leaders let staff do whatever they want. | 맡겨 두는 것은 laissez-faire예요.
# b33
W risk-taker=위험을 감수하는 사람; prototype=시제품; diffusion of innovation=혁신의 확산; opportunity cost of starting up=창업의 기회비용; creative destruction=창조적 파괴
Innovation turns an idea into something people use. | Invention always earns a profit. | 발명은 아이디어일 뿐이에요.
A patent protects an invention for a limited time. | A patent protects an invention for ever. | 정해진 기간뿐이에요.
Payback measures how quickly an investment is recovered. | Payback measures total profit over the whole life. | 그 뒤의 돈은 안 봐요.
An intrapreneur innovates inside an existing company. | An intrapreneur always starts a new company. | 창업하는 사람은 entrepreneur예요.
A minimum viable product tests demand cheaply. | A minimum viable product is the final, perfect version. | 작게 만들어 배워요.
# b32
W offshoring=해외 이전; cultural awareness=문화 이해; emerging economy=신흥 경제; ethical supply chain=윤리적 공급망; political risk=정치적 위험
Licensing is a low-risk way to enter a market. | A wholly owned factory is the lowest-risk way to enter a market. | 돈을 가장 많이 쓰는 길이에요.
A joint venture shares cost and local knowledge. | A joint venture means one firm buys the other. | 사는 것은 인수예요.
The triple bottom line is people, planet and profit. | The triple bottom line is price, product and place. | 그건 4P예요.
Glocalisation adapts global products to local tastes. | Standardisation adapts products to local tastes. | 표준화는 어디서나 같게 해요.
A stronger home currency makes exports more expensive. | A stronger home currency makes exports cheaper. | 외국에서 볼 때 비싸져요.
# b8
W backward / forward integration=후방 / 전방 통합; bargaining power=협상력; strategic choice=전략 선택; probability=확률; net gain=순이익
Market penetration sells existing products in existing markets. | Diversification sells existing products in existing markets. | 다각화는 둘 다 새것이에요.
Diversification is usually the riskiest Ansoff strategy. | Market penetration is usually the riskiest Ansoff strategy. | 아는 것이 하나도 없어요.
Horizontal integration joins firms at the same stage. | Vertical integration joins firms at the same stage. | 수직은 앞뒤 단계예요.
Expected value = the sum of probability × outcome. | Expected value = the largest possible outcome. | 확률로 무게를 줘요.
Organic growth is usually slower than a takeover. | Organic growth is usually faster than a takeover. | 스스로 키우니까요.
# b34
W stimulus material=제시 자료; mark allocation=배점; time management=시간 관리; chain of reasoning=이유의 사슬; one-sided answer=한쪽만 쓴 답
Application uses details from the case. | Application repeats the textbook definition. | 정의는 지식 점수예요.
Evaluation needs a supported judgement. | Evaluation needs only a list of facts. | 근거 있는 판단이 있어야 해요.
You should show workings in calculations. | You should write only the final number. | 답이 틀려도 과정 점수가 남아요.
Time should be shared according to marks. | The first question should always get the most time. | 배점만큼 나눠요.
A balanced argument considers both sides. | A balanced argument avoids making a judgement. | 견준 뒤에 판단까지 해요.
`;
const BK = {}; let cur;
for (const line of HB.trim().split('\n')) {
  if (line[0] === '#') { cur = line.slice(2).trim(); BK[cur] = []; continue; }
  const u = UNITS.find(x => x.id === cur); if (!u) throw new Error('hum ' + cur);
  if (line.startsWith('W ')) { const has = new Set(u.terms.map(x => x[0].toLowerCase())); for (const w of line.slice(2).split('; ')) { const i = w.indexOf('='), e = w.slice(0, i).trim(); if (i < 1) throw new Error('word ' + w); if (!has.has(e.toLowerCase())) { u.terms.push([e, w.slice(i + 1).trim()]); has.add(e.toLowerCase()); } } continue; }
  const p = line.split(' | ').map(x => x.trim()); if (p.length !== 3) throw new Error('hum line ' + line); BK[cur].push(p);
}
const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }, one = a => a[Math.floor(Math.random() * a.length)];
const T1 = ['Which statement is correct?', 'Which of these is true?', 'Only one statement is right. Which one?'], F1 = ['Which statement is NOT correct?', 'Which of these is false?', 'Three statements are right. Which one is wrong?'];
for (const id in BK) {
  const P = BK[id], u = UNITS.find(x => x.id === id), tag = 'sT' + id, fag = 'sF' + id; let last = [];
  BANK[id] = P;
  const pick = n => { const o = mix(P.map((_, i) => i)), b = o.filter(i => !last.includes(i)).concat(o.filter(i => last.includes(i))).slice(0, n); last = b.slice(0, Math.max(1, P.length - 4)); return b; };
  GEN[tag] = () => { const [k, ...r] = pick(4); return { q: one(T1), ko: '맞는 문장을 고르세요.', opts: mix([{ t: P[k][0], r: true }].concat(r.map(i => ({ t: P[i][1], r: false })))), how: P[k][2] + `<br><b>틀린 보기는 이렇게 고쳐요</b>${r.map(i => `<br><span lang="en">${P[i][0]}</span> ${P[i][2]}`).join('')}` }; };
  GEN[fag] = () => { const [k, ...r] = pick(4); return { q: one(F1), ko: '틀린 문장을 고르세요.', opts: mix([{ t: P[k][1], r: true }].concat(r.map(i => ({ t: P[i][0], r: false })))), how: `${P[k][2]}<br>맞게 고치면: <span lang="en">${P[k][0]}</span>` }; };
  u.gen = (u.gen || []).concat(tag, fag);
}
/* 그래프가 없던 경제 단원 */
const l = (pts, c, name) => ({ k: 'l', pts, c, name: name || '' }), a = (pts, c) => ({ k: 'a', pts, c, name: '' }), d = (x, y, X, Y, old) => ({ k: 'd', x, y, X: X || '', Y: Y || '', old }), t = (x, y, s, c) => ({ k: 't', x, y, s, c, pl: 1 }), S = (b, p, ko, en, z) => ({ b, p, ko, en, ...z });
const ar = (x1, y1, x2, y2) => ({ k: 'r', x1, y1, x2, y2 }), box = (x, y, w, h, c) => a([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], c), rim = (x, y, w, h) => l([[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], 'ink');
const curve = (f, x1, x2, n = 50) => Array.from({ length: n + 1 }, (_, i) => { const x = x1 + (x2 - x1) * i / n; return [x, f(x)]; });
Object.assign(GRAPHS, {
  ksys: { t: '누가 정하는가: 시장에서 계획까지', x: '', y: '', noax: 1, s: [
    S('한 줄로 놓기', [l([[8, 46], [92, 46]], 'ink'), t(14, 34, 'Free market'), t(50, 34, 'Mixed'), t(86, 34, 'Command'), { k: 'o', x: 10, y: 46 }, { k: 'o', x: 50, y: 46 }, { k: 'o', x: 90, y: 46 }, t(14, 60, '가격이 정한다'), t(86, 60, '정부가 정한다')], '두 끝은 상상에 가까워요. 실제 나라는 모두 가운데 어딘가에 있어요.', 'Real economies lie between the two extremes.'),
    S('정부가 맡는 몫', [a([[8, 20], [92, 20], [92, 78]], 'bad'), a([[8, 20], [8, 78], [92, 78]], 'good'), rim(8, 20, 84, 58), t(28, 60, '시장이 맡는 몫'), t(72, 34, '정부가 맡는 몫'), t(14, 10, 'Free market'), t(86, 10, 'Command')], '오른쪽으로 갈수록 정부의 몫이 커져요. 어디가 가장 좋은지는 나라의 목표에 따라 달라요. 크기는 뜻만 보여 주는 그림이에요.', 'Moving right, the government makes more of the decisions.')] },
  ksignal: { t: '가격 신호가 자원을 옮긴다', x: 'Quantity', y: 'Price', s: [
    S('수요가 늘면', [l([[8, 80], [80, 14]], 'old', 'D₁'), l([[22, 92], [92, 28]], 'dem', 'D₂'), l([[8, 14], [88, 88]], 'sup', 'S'), d(43.84, 47.15, 'Q₁', 'P₁', 1), d(57.36, 59.66, 'Q₂', 'P₂')], '사람들이 더 원해서 값이 올라요. 오른 값은 “모자라다”는 신호이고, 더 만들 까닭이 돼요.', 'A higher price signals scarcity and gives an incentive to supply more.'),
    S('자원이 옮겨 온다', [l([[8, 14], [88, 88]], 'old', 'S₁'), l([[26, 10], [94, 72]], 'sup', 'S₂'), l([[22, 92], [92, 28]], 'dem', 'D₂'), d(57.36, 59.66, 'Q₂', 'P₂', 1), d(68.9, 49.1, 'Q₃', 'P₃')], '이윤을 보고 새 가게와 일꾼이 들어와 공급이 늘어요. 아무도 명령하지 않았는데 자원이 옮겨 왔어요. 이것이 보이지 않는 손이에요.', 'New firms enter, supply increases and the price falls again.')] },
  kcarbon: { t: '탄소세가 외부비용을 값에 넣는다', x: 'Quantity of carbon-based energy', y: 'Price, cost', s: [
    S('지금: 너무 많이', [l([[8, 86], [90, 16]], 'dem', 'MSB'), l([[8, 12], [90, 68]], 'sup', 'MPC'), l([[8, 34], [86, 88]], 'third', 'MSC'), a([[56.16, 44.89], [41.64, 57.29], [56.16, 67.34]], 'bad'), d(41.64, 57.29, 'Q*', 'P*', 1), d(56.16, 44.89, 'Q₁', 'P₁')], '만드는 쪽은 자기 비용(MPC)만 보고 Q₁까지 만들어요. 지구가 떠안는 비용까지 더하면 Q*가 알맞아요. 붉은 부분이 사회의 손실이에요.', 'The market overproduces at Q₁ because the external cost is ignored.'),
    S('탄소세를 매기면', [l([[8, 86], [90, 16]], 'dem', 'MSB'), l([[8, 12], [90, 68]], 'old', 'MPC'), l([[8, 34], [86, 88]], 'sup', 'MPC + tax'), d(56.16, 44.89, 'Q₁', 'P₁', 1), d(41.64, 57.29, 'Q*', 'P*')], '세금이 외부비용과 같으면 MPC가 MSC까지 올라가 저절로 Q*가 돼요. 얼마나 매겨야 하는지 재기 어렵다는 것이 한계예요.', 'A tax equal to the external cost moves output to the social optimum.')] },
  kchain: { t: '충격이 공급망을 타고 온다', x: '', y: '', noax: 1, s: [
    S('평소', ['원료', '부품', '조립', '가게'].flatMap((n, i) => [box(4 + i * 24, 40, 18, 22, 'good'), rim(4 + i * 24, 40, 18, 22), t(13 + i * 24, 51, n), ...(i < 3 ? [ar(22.5 + i * 24, 51, 27.5 + i * 24, 51)] : [])]), '한 나라에서 원료, 다른 나라에서 부품, 또 다른 나라에서 조립해요. 저마다 가장 잘하는 곳이라 싸요.', 'Each stage takes place where it is cheapest.'),
    S('한 곳이 멈추면', ['원료', '부품', '조립', '가게'].flatMap((n, i) => [box(4 + i * 24, 40, 18, 22, i === 0 ? 'good' : 'bad'), rim(4 + i * 24, 40, 18, 22), t(13 + i * 24, 51, n), ...(i < 3 ? [ar(22.5 + i * 24, 51, 27.5 + i * 24, 51)] : [])]).concat([t(37, 74, '여기가 멈추면'), t(73, 28, '뒤가 모두 멈춘다')]), '부품 공장 하나가 멈추면 뒤의 단계가 줄줄이 멈춰요. 재고를 조금 두거나 납품업체를 나누는 까닭이에요.', 'A disruption at one stage stops every later stage.')] },
  kwords: { t: '1,500단어를 어떻게 나눌까', x: '', y: 'Words', s: [
    S('부분마다', [['서론', 150], ['배경', 200], ['분석', 650], ['평가', 300], ['추천', 200]].flatMap(([n, w], i) => [a([[5 + i * 18, 0], [5 + i * 18, w / 7.5], [17 + i * 18, w / 7.5], [17 + i * 18, 0]], n === '분석' ? 'good' : 'mute'), t(11 + i * 18, w / 7.5 + 6, String(w)), t(11 + i * 18, -8, n)]), '분석이 절반에 가까워요. 배경이 길어지면 점수 나는 자리가 줄어요. 정해진 규칙이 아니라 제안이에요.', 'Analysis should be the longest part of the report.'),
    S('한 문단 안에서', ['Point', 'Theory', 'Evidence', 'So what'].flatMap((n, i) => [box(6 + i * 23, 34, 19, 26, i === 3 ? 'good' : 'mute'), t(15.5 + i * 23, 47, n), ...(i < 3 ? [ar(25.4 + i * 23, 47, 28.6 + i * 23, 47)] : [])]), '네 걸음이 다 있어야 한 문단이에요. 마지막 So what에서 분석과 평가 점수가 나와요.', 'Every paragraph should end by explaining why the point matters.', { noax: 1, x: ' ', y: ' ' })] },
  kmarks: { t: '시험 시간은 점수만큼', x: 'Marks', y: 'Minutes', s: [
    S('150분에 80점', [l([[0, 0], [90, 84.4]], 'dem', ''), d(22.5, 21.1, '20', '37.5'), d(45, 42.2, '40', '75'), d(90, 84.4, '80', '150')], '1점에 약 1분 50초예요. 10점 문제라면 19분쯤 써요.', 'Spend a little under two minutes on each mark.'),
    S('멈춰야 할 때', [l([[0, 0], [90, 84.4]], 'dem', ''), l([[0, 0], [45, 68]], 'sup', ''), d(45, 42.2, '40', '75', 1), t(24, 80, '이 속도면 뒤를 못 쓴다')], '선보다 위로 올라가면 뒤 문제의 시간을 빌려 쓰는 거예요. 자리를 비워 두고 다음으로 가세요.', 'If you are above the line, move on to the next question.')] }
});
for (const [id, g, x] of [['e15', 'ksys', ['ksignal']], ['e16', 'kcarbon', ['kchain']], ['e17', 'kwords', ['kmarks']]]) { const u = UNITS.find(q => q.id === id); u.graph = g; u.gx = (u.gx || []).concat(x); }
}

;
/* 화학, 생물 시험형 문제 더하기. 모두 씨앗이 있는 난수라 열 때마다 숫자나 상황이 바뀌고, 문항 수와 배점은 그대로다 */
{
const F = (a, b) => `<span class="fr"><i>${a}</i><i>${b}</i></span>`, P = (u, q, ko, c, g) => ({ u, q, ko, c, g }), H = (s, t, q, ko, ...p) => ({ s, t, q, ko, p });
const n = (x, d = 2) => { const v = +(+x).toFixed(d); return String(v === 0 ? 0 : v).replace('-', '−'); }, fx = (x, d = 2) => (+x).toFixed(d).replace('-', '−'), k = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');
const sf = (x, m = 3) => { const s = (+x).toPrecision(m); return (/e/.test(s) ? String(+s) : s).replace('-', '−'); };
const sc = x => { const [a, b] = x.toExponential(2).split('e'); return `${a} × 10<sup>${b.replace('+', '').replace('-', '−')}</sup>`; };
const N = {
  hc13: r => { const s = r.p([['Boron', 'B', 10, 11, 20], ['Copper', 'Cu', 63, 65, 69], ['Gallium', 'Ga', 69, 71, 60], ['Chlorine', 'Cl', 35, 37, 76]]), [nm, sy, a, b, p0] = s, p = p0 + r(-3, 3), A = (a * p + b * (100 - p)) / 100, x = r.p([['Mg', 'Al', 'The outer electron of Al is in a 3p sub-shell, which is higher in energy than 3s.', 'It is also partly shielded by the 3s electrons, so less energy is needed.'], ['P', 'S', 'S has a pair of electrons in one 3p orbital.', 'The paired electrons repel each other, so less energy is needed.']]);
    return H('chem', '질량 스펙트럼과 이온화 에너지', `A sample of ${nm.toLowerCase()} contains ${p}% <sup>${a}</sup>${sy} and ${100 - p}% <sup>${b}</sup>${sy}.`, '질량 분석기로 동위원소의 비율을 쟀어요.',
      P('c1', 'Calculate the relative atomic mass to 1 decimal place.', '상대 원자 질량을 소수 첫째 자리까지 구하세요.', [[1, '비율을 곱해 더함', `(${a} × ${p}) + (${b} × ${100 - p}) = ${k(A * 100)}`], [1, '답', `${k(A * 100)} ÷ 100 = ${fx(A, 1)}`]]),
      P('c1', 'Define the term first ionisation energy.', '첫째 이온화 에너지를 정의하세요.', [[1, '무엇을', 'The energy needed to remove one electron from each atom'], [1, '조건', 'in one mole of gaseous atoms.']]),
      P('c1', `Explain why the first ionisation energy of ${x[1]} is lower than that of ${x[0]}.`, `${x[1]}가 ${x[0]}보다 낮은 까닭을 쓰세요.`, [[1, '오비탈로 설명', x[2]], [1, '에너지와 이음', x[3]]])); },
  hc14: r => { const x = r.p([['silicon dioxide', 'giant covalent', 'atoms joined by strong covalent bonds', 'does not conduct', 'there are no mobile electrons or ions'], ['magnesium oxide', 'giant ionic', 'oppositely charged ions held by strong ionic bonds', 'conducts only when molten', 'its ions are free to move only when melted'], ['aluminium', 'metallic', 'positive ions attracted to delocalised electrons', 'conducts as a solid', 'its delocalised electrons can move']]), y = r.p([['chlorine', 'Cl₂'], ['white phosphorus', 'P₄'], ['sulfur', 'S₈']]);
    return H('chem', '구조와 성질을 잇기', `${x[0][0].toUpperCase() + x[0].slice(1)} has a high melting point, but ${y[0]} (${y[1]}) has a low melting point.`, '녹는점이 크게 다른 두 물질이에요.',
      P('c2', `Describe the structure and bonding in ${x[0]}.`, '구조와 결합을 쓰세요.', [[1, '구조 이름', `It is a ${x[1]} structure.`.replace('a giant', 'a giant')], [1, '입자와 힘', `It contains ${x[2]}.`]]),
      P('c2', `Explain why ${y[0]} has a low melting point.`, '녹는점이 낮은 까닭을 쓰세요.', [[1, '구조', 'It consists of simple molecules.'], [1, '힘의 종류', 'Only weak London forces act between the molecules.'], [1, '에너지', 'Little energy is needed to overcome them; the covalent bonds do not break.']]),
      P('c2', `State and explain the electrical conductivity of ${x[0]}.`, '전기가 통하는지와 그 까닭을 쓰세요.', [[1, '통하는지', `It ${x[3]}.`], [1, '까닭', `This is because ${x[4]}.`]])); },
  hc15: r => { const m = r.p([[54, 2, '2Al + 3Cl₂ → 2AlCl₃', 27, 'Al', 71, 'Cl₂', 2, 3, 2, 133.5, 'AlCl₃'], [48, 2, '2Mg + O₂ → 2MgO', 24, 'Mg', 32, 'O₂', 2, 1, 2, 40, 'MgO'], [56, 1, 'N₂ + 3H₂ → 2NH₃', 28, 'N₂', 2, 'H₂', 1, 3, 2, 17, 'NH₃']]), [, , eq, Ma, A, Mb, B, ca, cb, cc, Mc, C] = m, t = r.p([.1, .2, .4]), na = ca * t * r.p([1.5, 2, 2.5]), nb = cb * t, ma = na * Ma, mb = nb * Mb, th = cc * t * Mc, y = r.p([60, 65, 72, 80, 85]), got = th * y / 100;
    return H('chem', '한계 반응물과 수득률', `${n(ma, 2)} g of ${A} reacts with ${n(mb, 2)} g of ${B}: ${eq}. (M<sub>r</sub> or A<sub>r</sub>: ${A} = ${Ma}, ${B} = ${Mb}, ${C} = ${Mc})`, '두 물질을 섞어 반응시켰어요.',
      P('c3', 'Show which reactant is the limiting reactant.', '한계 반응물을 찾으세요.', [[1, `${A}의 몰`, `${n(ma, 2)} ÷ ${Ma} = ${n(na, 2)} mol`], [1, `${B}의 몰`, `${n(mb, 2)} ÷ ${Mb} = ${n(nb, 2)} mol`], [1, '계수로 나눠 비교', `${n(na / ca, 2)} > ${n(nb / cb, 2)}, so ${B} is limiting.`]]),
      P('c3', `Calculate the theoretical yield of ${C}.`, '이론 수득량을 구하세요.', [[1, '생성물의 몰', `${n(cc * t, 2)} mol`], [1, '질량', `${n(cc * t, 2)} × ${Mc} = ${n(th, 2)} g`]]),
      P('c3', `The actual yield is ${n(got, 2)} g. Calculate the percentage yield and suggest one reason why it is below 100%.`, '수득률을 구하고 100%보다 낮은 까닭을 하나 쓰세요.', [[1, '수득률', `${n(got, 2)} ÷ ${n(th, 2)} × 100 = ${y}%`], [1, '까닭', 'For example, the reaction is incomplete, or some product is lost when it is transferred.']])); },
  hc16: r => { const pc = r.p([80, 85, 90, 95]), m = r.p([1, 1.2, 1.5]), nc = m * pc / 100 / 100, c = 1, V = 50, used = 2 * nc, left = c * V / 1000 - used, cn = r.p([.5, .8, 1]), t = left / cn * 1000;
    return H('chem', '역적정으로 순도 구하기', `${fx(m)} g of an impure sample of CaCO₃ is added to ${fx(V, 1)} cm³ of ${fx(c)} mol dm⁻³ HCl. The remaining acid needs ${fx(t, 2)} cm³ of ${fx(cn)} mol dm⁻³ NaOH. (M<sub>r</sub> of CaCO₃ = 100)`, '남은 산을 염기로 적정했어요.',
      P('c4', 'Explain why a back titration is used.', '역적정을 쓰는 까닭은?', [[1, '까닭', 'Calcium carbonate is insoluble in water, so it cannot be titrated directly.']]),
      P('c4', 'Calculate the amount of HCl that reacted with the CaCO₃.', '반응한 HCl의 몰을 구하세요.', [[1, '처음 HCl', `${fx(V / 1000, 4)} × ${fx(c)} = ${fx(c * V / 1000, 4)} mol`], [1, '남은 HCl', `${fx(t, 2)} ÷ 1000 × ${fx(cn)} = ${fx(left, 4)} mol`], [1, '빼기', `${fx(c * V / 1000, 4)} − ${fx(left, 4)} = ${fx(used, 4)} mol`]]),
      P('c4', 'Calculate the percentage purity of the sample.', '순도를 구하세요.', [[1, 'CaCO₃의 몰 (1 : 2)', `${fx(used, 4)} ÷ 2 = ${fx(nc, 4)} mol`], [1, '질량', `${fx(nc, 4)} × 100 = ${n(nc * 100, 3)} g`], [1, '순도', `${n(nc * 100, 3)} ÷ ${fx(m)} × 100 = ${pc}%`]])); },
  hc17: r => { const cm = r.p([.01, .02]), V = r.p([18, 20, 22.5, 25]), nm = cm * V / 1000, nf = 5 * nm, mt = r.p([2, 2.5, 4]), mg = nf * 10 * 55.8, pc = mg / mt * 100;
    return H('chem', '과망가니즈산으로 철 재기', `${fx(mt, 2)} g of an iron supplement is dissolved in acid and made up to 250.0 cm³. A 25.0 cm³ portion needs ${fx(V, 2)} cm³ of ${fx(cm, 4)} mol dm⁻³ KMnO₄. The ionic equation is MnO₄⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 4H₂O + 5Fe³⁺. (A<sub>r</sub> of Fe = 55.8)`, '철분제에 든 철을 재요.',
      P('c5', 'State the change in oxidation state of manganese and name the oxidising agent.', '망가니즈의 산화수 변화와 산화제를 쓰세요.', [[1, '산화수', '+7 to +2'], [1, '산화제', 'MnO₄⁻ (manganate(VII) ion)']]),
      P('c4', 'State the colour change at the end point and explain why no indicator is needed.', '끝점의 색과 지시약이 필요 없는 까닭은?', [[1, '색', 'Colourless (or pale green) to permanent pale pink'], [1, '까닭', 'MnO₄⁻ is itself coloured, so the first excess drop is visible.']]),
      P('c4', 'Calculate the percentage by mass of iron in the supplement.', '철의 질량 비율을 구하세요.', [[1, 'MnO₄⁻의 몰', `${fx(V, 2)} ÷ 1000 × ${fx(cm, 4)} = ${sc(nm)} mol`], [1, '25.0 cm³의 Fe²⁺ (× 5)', `${sc(nf)} mol`], [1, '전체 250 cm³ (× 10)', `${sc(nf * 10)} mol`], [1, '비율', `${sc(nf * 10)} × 55.8 ÷ ${fx(mt, 2)} × 100 = ${sf(pc)}%`]])); },
  hc18: r => { const f = r.p([['methanol', 'CH₃OH', 32, -726], ['ethanol', 'C₂H₅OH', 46, -1367], ['propan-1-ol', 'C₃H₇OH', 60, -2021]]), m = r.p([.5, .6, .8]), w = r.p([100, 150, 200]), nf = m / f[2], dT = Math.round(-f[3] * nf * r.p([.45, .5, .55, .6]) * 1000 / (w * 4.18) * 10) / 10, q = w * 4.18 * dT / 1000, H1 = q / nf;
    return H('chem', '연료를 태워 엔탈피 재기', `Burning ${fx(m)} g of ${f[0]} (M<sub>r</sub> = ${f[2]}) heats ${w} g of water by ${fx(dT, 1)} °C. (c = 4.18 J g⁻¹ K⁻¹)`, '알코올램프로 물을 데웠어요.',
      P('c7', `Calculate the enthalpy of combustion of ${f[0]} from these results.`, '실험값으로 연소 엔탈피를 구하세요.', [[1, '물이 얻은 열', `q = ${w} × 4.18 × ${fx(dT, 1)} = ${k(q * 1000)} J = ${sf(q)} kJ`], [1, '연료의 몰', `${fx(m)} ÷ ${f[2]} = ${sf(nf)} mol`], [1, '나누기', `${sf(q)} ÷ ${sf(nf)} = ${k(H1)}`], [1, '부호와 단위', `−${k(H1)} kJ mol⁻¹`]]),
      P('c7', `The data book value is ${k(-f[3]).replace(/^/, '−')} kJ mol⁻¹. Give two reasons for the difference.`, '자료집의 값과 다른 까닭 두 가지를 쓰세요.', [[1, '하나', 'Heat is lost to the surroundings.'], [1, '둘', 'Combustion is incomplete, or some fuel evaporates.']]),
      P('c6', 'Suggest one improvement and explain how it helps.', '고칠 점 하나와 왜 좋아지는지 쓰세요.', [[1, '고칠 점', 'Use a draught shield and a lid.'], [1, '효과', 'Less heat escapes, so the temperature rise is closer to the true value.']])); },
  hc19: r => { const a = r.p([1, 2]), b = r.p([1, 2]), k0 = r.p([2, 4, 5]), A1 = .1, B1 = .1, R = (x, y) => k0 * x ** a * y ** b, s = v => `${sf(v * 1e3, 3)} × 10⁻³`, u = a + b === 2 ? 'dm³ mol⁻¹ s⁻¹' : a + b === 3 ? 'dm⁶ mol⁻² s⁻¹' : 'dm⁹ mol⁻³ s⁻¹', sp = v => v === 1 ? '' : `<sup>${v}</sup>`;
    return H('chem', '처음 속도로 속도식 찾기', `Initial rates for A + B → products. <br>1: [A] = 0.10, [B] = 0.10, rate = ${s(R(.1, .1))}<br>2: [A] = 0.20, [B] = 0.10, rate = ${s(R(.2, .1))}<br>3: [A] = 0.20, [B] = 0.20, rate = ${s(R(.2, .2))}<br>(concentrations in mol dm⁻³, rates in mol dm⁻³ s⁻¹)`, '세 번 실험해서 처음 속도를 쟀어요.',
      P('c8', 'Deduce the order with respect to A and to B.', 'A와 B의 차수를 정하세요.', [[1, 'A', `[A] doubles and the rate is multiplied by ${2 ** a}, so the order is ${a}.`], [1, 'B', `[B] doubles and the rate is multiplied by ${2 ** b}, so the order is ${b}.`]]),
      P('c8', 'Write the rate equation and calculate k with its units.', '속도식을 쓰고 k와 단위를 구하세요.', [[1, '속도식', `rate = k[A]${sp(a)}[B]${sp(b)}`], [1, 'k', `${s(R(.1, .1))} ÷ ${sf(.1 ** (a + b), 1)} = ${k0}`], [1, '단위', u]]),
      P('c8', 'Explain, using the Boltzmann distribution, why k increases with temperature.', '온도가 오르면 k가 커지는 까닭을 쓰세요.', [[1, '분포', 'At a higher temperature the curve shifts to higher energies.'], [1, '결과', 'A greater proportion of molecules have energy ≥ Eₐ, so more collisions are successful.']])); },
  hc20: r => { const [p, x] = r.p([[200, .2], [150, .2], [300, .25], [400, .5], [240, .6]]), tot = 1 + x, pN = (1 - x) / tot * p, pO = 2 * x / tot * p, K = pO * pO / pN;
    return H('chem', '부분 압력으로 평형 다루기', `1.00 mol of N₂O₄ is heated in a sealed container: N₂O₄(g) ⇌ 2NO₂(g), ΔH positive. At equilibrium, ${fx(x)} mol of N₂O₄ has dissociated and the total pressure is ${p} kPa.`, 'N₂O₄가 일부 갈라져 평형이 됐어요.',
      P('c9', 'Calculate the number of moles of each gas and the total at equilibrium.', '평형에서 각 기체와 전체의 몰을 구하세요.', [[1, '각각의 몰', `N₂O₄: ${fx(1 - x)}, NO₂: ${fx(2 * x)}`], [1, '전체', `${fx(tot)} mol`]]),
      P('c9', 'Calculate the partial pressures and K<sub>p</sub> with units.', '부분 압력과 Kp를 단위까지 구하세요.', [[1, 'N₂O₄', `${fx(1 - x)} ÷ ${fx(tot)} × ${p} = ${sf(pN)} kPa`], [1, 'NO₂', `${fx(2 * x)} ÷ ${fx(tot)} × ${p} = ${sf(pO)} kPa`], [1, 'Kp의 식에 대입', `K<sub>p</sub> = ${F(sf(pO) + '²', sf(pN))}`], [1, '답과 단위', `${sf(K)} kPa`]]),
      P('c9', 'State and explain the effect of increasing the temperature on K<sub>p</sub>.', '온도를 올리면 Kp는 어떻게 되나요?', [[1, '방향', 'The equilibrium shifts in the endothermic direction, to the right.'], [1, 'Kp', 'There is more NO₂ and less N₂O₄, so K<sub>p</sub> increases.']])); },
  hc21: r => { const Ka = 1.74e-5, a = r.p([.1, .2, .25]), s = r.p([.1, .15, .3, .4]), h = Ka * a / s, pH = -Math.log10(h), x = r.p([['a small amount of acid', 'The added H⁺ reacts with CH₃COO⁻ to form CH₃COOH.', 'CH₃COO⁻ + H⁺ → CH₃COOH'], ['a small amount of alkali', 'The added OH⁻ reacts with CH₃COOH.', 'CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O']]);
    return H('chem', '완충 용액의 pH', `A buffer contains ${fx(a)} mol dm⁻³ CH₃COOH and ${fx(s)} mol dm⁻³ CH₃COONa. K<sub>a</sub> = 1.74 × 10⁻⁵ mol dm⁻³.`, '에탄산과 그 염을 섞었어요.',
      P('c10', 'Write the expression for K<sub>a</sub> and calculate the pH of the buffer.', 'Ka의 식을 쓰고 pH를 구하세요.', [[1, '식', `K<sub>a</sub> = ${F('[H⁺][CH₃COO⁻]', '[CH₃COOH]')}`], [1, '[H⁺]', `1.74 × 10⁻⁵ × ${fx(a)} ÷ ${fx(s)} = ${sf(h * 1e5)} × 10⁻⁵`], [1, 'pH', `pH = ${fx(pH)}`]]),
      P('c10', `Explain, with an equation, why the pH changes very little when ${x[0]} is added.`, '왜 pH가 거의 안 변하는지 반응식과 함께 쓰세요.', [[1, '무엇이 없애나', x[1]], [1, '반응식', x[2]], [1, '비율', 'The ratio [CH₃COOH] : [CH₃COO⁻] hardly changes.']]),
      P('c10', 'Suggest one place where a buffer is important and why.', '완충 용액이 중요한 곳과 까닭을 쓰세요.', [[1, '곳', 'Blood'], [1, '까닭', 'Enzymes work only in a narrow pH range.']])); },
  hc22: r => { const m = r.p([['propene', 'C₃H₆', 'CH₃', '2-bromopropane', 'secondary'], ['but-1-ene', 'C₄H₈', 'C₂H₅', '2-bromobutane', 'secondary'], ['2-methylpropene', 'C₄H₈', '(CH₃)₂', '2-bromo-2-methylpropane', 'tertiary']]);
    return H('chem', '알켄의 첨가와 중합', `${m[0][0].toUpperCase() + m[0].slice(1)}, ${m[1]}, is obtained by cracking crude oil fractions.`, '크래킹으로 얻은 알켄이에요.',
      P('c11', 'Describe a test to show that it is unsaturated.', '불포화임을 보이는 시험을 쓰세요.', [[1, '시약', 'Add bromine water and shake.'], [1, '결과', 'It changes from orange to colourless.']]),
      P('c11', `It reacts with HBr. Name the type of mechanism and explain why ${m[3]} is the major product.`, 'HBr과의 반응 메커니즘과 주생성물의 까닭을 쓰세요.', [[1, '메커니즘', 'Electrophilic addition'], [1, '중간체', `It forms through a ${m[4]} carbocation,`], [1, '안정성', 'which is more stable than the primary carbocation because of the electron-releasing alkyl groups.']]),
      P('c11', 'Explain one problem of disposing of the polymer made from this alkene and suggest a solution.', '이 고분자를 버릴 때의 문제와 해결책을 쓰세요.', [[1, '문제', 'It is non-biodegradable because of its strong, non-polar C–C bonds.'], [1, '해결', 'Recycle it, or burn it for energy while removing toxic gases.']])); },
  hc23: r => { const x = r.p([['ethanol', 'ethanoic acid', 'ethyl ethanoate', 46, 60, 88], ['methanol', 'propanoic acid', 'methyl propanoate', 32, 74, 88], ['propan-1-ol', 'ethanoic acid', 'propyl ethanoate', 60, 60, 102]]), nn = r.p([.1, .15, .2]), y = r.p([55, 60, 65, 70]), th = nn * x[5], got = th * y / 100;
    return H('chem', '에스터 만들기', `${n(nn * x[3], 2)} g of ${x[0]} (M<sub>r</sub> = ${x[3]}) is heated with excess ${x[1]} and concentrated H₂SO₄. ${n(got, 2)} g of the ester (M<sub>r</sub> = ${x[5]}) is collected.`, '산과 알코올로 에스터를 만들었어요.',
      P('c12', 'Name the ester and state the role of the sulfuric acid.', '에스터의 이름과 황산의 역할을 쓰세요.', [[1, '이름', x[2]], [1, '역할', 'It is a catalyst.']]),
      P('c3', 'Calculate the percentage yield.', '수득률을 구하세요.', [[1, '알코올의 몰', `${n(nn * x[3], 2)} ÷ ${x[3]} = ${n(nn, 2)} mol`], [1, '이론 수득량', `${n(nn, 2)} × ${x[5]} = ${n(th, 2)} g`], [1, '수득률', `${n(got, 2)} ÷ ${n(th, 2)} × 100 = ${y}%`]]),
      P('c12', 'Explain why the yield is limited and suggest one way to increase it.', '수득률이 제한되는 까닭과 높이는 방법을 쓰세요.', [[1, '까닭', 'The reaction is reversible and reaches equilibrium.'], [1, '방법', 'Remove the ester (or water) as it forms, so the equilibrium shifts to the right.']])); },
  hc24: r => { const L = r.p([8, 9, 10]), a = r.p([.25, .3, .35]), b = r.p([.6, .65, .7]), m = r.p([.25, .4, .5]), un = r.p([.01, .005]), pu = 2 * un / m * 100;
    return H('chem', '크로마토그래피와 불확도', `On a TLC plate the solvent front moved ${fx(L, 1)} cm. Spot X moved ${n(a * L, 2)} cm and spot Y moved ${n(b * L, 2)} cm.`, '섞인 것을 TLC로 나눴어요.',
      P('c18', 'Calculate the R<sub>f</sub> value of each spot.', '두 점의 Rf를 구하세요.', [[1, 'X', `${n(a * L, 2)} ÷ ${fx(L, 1)} = ${fx(a)}`], [1, 'Y', `${n(b * L, 2)} ÷ ${fx(L, 1)} = ${fx(b)}`]]),
      P('c18', 'The stationary phase is polar silica. Which spot is more polar? Explain.', '고정상은 극성인 실리카예요. 어느 쪽이 더 극성인가요?', [[1, '답', 'X'], [1, '까닭', 'It is attracted more strongly to the stationary phase, so it moves a shorter distance.']]),
      P('c6', `${fx(m)} g of the mixture was weighed by difference using a balance with an uncertainty of ±${un} g in each reading. Calculate the percentage uncertainty and suggest an improvement.`, '% 불확도와 고칠 점을 쓰세요.', [[1, '두 번 읽음', `2 × ${un} = ${n(2 * un, 3)} g`], [1, '% 불확도', `${n(2 * un, 3)} ÷ ${fx(m)} × 100 = ${sf(pu, 2)}%`], [1, '고칠 점', 'Use a larger mass, or a more precise balance.']])); },
  hi14: r => { const A = r(18, 33), x = r.p([['starch', 'α-glucose', 'compact and branched, so it stores a lot of energy in a small space', 'insoluble, so it does not affect water potential'], ['cellulose', 'β-glucose', 'made of straight chains, so many hydrogen bonds form between them', 'grouped into strong microfibrils that support the cell wall'], ['glycogen', 'α-glucose', 'highly branched, so enzymes can act on many ends at once', 'insoluble, so it does not affect water potential']]);
    return H('bio', '탄수화물과 DNA의 구조', `A student studies ${x[0]} and a sample of double-stranded DNA containing ${A}% adenine.`, '두 큰 분자의 구조를 봐요.',
      P('bi15', 'Calculate the percentage of guanine in the DNA.', '구아닌의 비율을 구하세요.', [[1, 'A = T', `A + T = ${2 * A}%`], [1, '나머지를 반으로', `(100 − ${2 * A}) ÷ 2 = ${50 - A}%`]]),
      P('bi1', `Name the monomer of ${x[0]} and the bond between monomers.`, '단위체와 결합의 이름을 쓰세요.', [[1, '단위체', x[1]], [1, '결합', 'Glycosidic bond']]),
      P('bi1', `Explain two ways in which the structure of ${x[0]} suits its function.`, '구조가 기능에 알맞은 점 두 가지를 쓰세요.', [[1, '하나', `It is ${x[2]}.`], [1, '둘', `It is ${x[3]}.`]]),
      P('bi1', 'Describe how to test a sample for a reducing sugar and state the positive result.', '환원당 시험과 양성 결과를 쓰세요.', [[1, '방법', 'Add Benedict’s solution and heat in a water bath.'], [1, '결과', 'A colour change from blue to green, orange or brick-red']])); },
  hi15: r => { const T = r.p([200, 250, 400]), I = Math.round(T * r.p([.84, .88, .9])), pr = Math.round((T - I) * .5), me = Math.round((T - I) * .24), h = r.p([12, 18, 20, 24]);
    return H('bio', '뿌리 끝에서 분열 세기', `A student counts ${T} cells in an onion root tip. ${I} are in interphase, ${pr} in prophase and ${me} in metaphase. One cell cycle takes ${h} hours.`, '양파 뿌리 끝을 눌러 펴서 셌어요.',
      P('bi5', 'Calculate the mitotic index.', '유사분열 지수를 구하세요.', [[1, '분열 중인 세포', `${T} − ${I} = ${T - I}`], [1, '답', `${T - I} ÷ ${T} = ${n((T - I) / T, 3)}`]]),
      P('bi5', 'Estimate the time, in minutes, a cell spends in metaphase.', '중기에 있는 시간을 분으로 구하세요.', [[1, '비율', `${me} ÷ ${T} = ${n(me / T, 4)}`], [1, '시간', `${n(me / T, 4)} × ${h} × 60 = ${n(me / T * h * 60, 0)} minutes`]]),
      P('bi5', 'Describe what happens to the chromosomes in metaphase and anaphase.', '중기와 후기에 염색체는 어떻게 되나요?', [[1, '중기', 'They line up at the equator, attached to spindle fibres by their centromeres.'], [1, '후기', 'The sister chromatids separate and are pulled to opposite poles.']]),
      P('bi5', 'Explain why the root tip is squashed and stained.', '눌러 펴고 물들이는 까닭을 쓰세요.', [[1, '누름', 'To make a single layer of cells so that light can pass through'], [1, '물들임', 'To make the chromosomes visible']])); },
  hi16: r => { const d = r.p([30, 36, 45, 48]), t = r.p([10, 15, 20]), A = r.p([.8, 1, 1.5]), w = r.p([5, 10]), v = d * A, rq = r.p([['1.0', 'carbohydrate'], ['0.7', 'lipid']]), co = +rq[0] * v;
    return H('bio', '호흡계로 재기', `${w} g of germinating seeds are placed in a respirometer with soda lime. The droplet moves ${d} mm towards the seeds in ${t} minutes. The cross-section of the tube is ${fx(A, 1)} mm².`, '싹트는 씨의 호흡을 재요.',
      P('bi8', 'Explain why the droplet moves towards the seeds.', '방울이 씨 쪽으로 움직이는 까닭은?', [[1, '산소', 'The seeds take in oxygen for respiration.'], [1, 'CO₂', 'The carbon dioxide released is absorbed by the soda lime, so the gas volume falls.']]),
      P('bi8', 'Calculate the rate of oxygen uptake in mm³ g⁻¹ min⁻¹.', '1 g이 1분에 쓰는 산소의 부피를 구하세요.', [[1, '부피', `${d} × ${fx(A, 1)} = ${n(v)} mm³`], [1, '시간과 질량으로 나눔', `${n(v)} ÷ ${t} ÷ ${w} = ${sf(v / t / w)} mm³ g⁻¹ min⁻¹`]]),
      P('bi8', `In the same time the seeds release ${n(co)} mm³ of carbon dioxide. Calculate the RQ and suggest the main substrate.`, '호흡률과 주된 연료를 쓰세요.', [[1, 'RQ', `${n(co)} ÷ ${n(v)} = ${rq[0]}`], [1, '연료', rq[1][0].toUpperCase() + rq[1].slice(1)]]),
      P('bi21', 'Suggest a suitable control and explain its purpose.', '알맞은 대조군과 그 까닭을 쓰세요.', [[1, '대조군', 'Replace the seeds with the same volume of glass beads.'], [1, '까닭', 'To allow for changes in temperature or air pressure']])); },
  hi17: r => { const v = r.p([.4, .5, .6]), b = r.p([12, 14, 15]), v2 = r.p([1.8, 2, 2.4]), b2 = r.p([28, 30, 35]), x = r.p([['fish gills', 'Many lamellae give a large surface area.', 'Counter-current flow keeps a concentration gradient along the whole gill.'], ['insect tracheoles', 'Many branched tracheoles give a large surface area.', 'They reach every muscle cell, so the diffusion distance is short.']]);
    return H('bio', '숨쉬기와 가스 교환', `At rest a person has a tidal volume of ${v} dm³ and breathes ${b} times per minute. During exercise these become ${v2} dm³ and ${b2} times per minute.`, '쉴 때와 운동할 때의 호흡이에요.',
      P('bi9', 'Calculate the ventilation rate at rest and during exercise.', '두 때의 환기량을 구하세요.', [[1, '쉴 때', `${v} × ${b} = ${n(v * b)} dm³ min⁻¹`], [1, '운동할 때', `${v2} × ${b2} = ${n(v2 * b2)} dm³ min⁻¹`]]),
      P('bi9', 'Describe how the diaphragm and intercostal muscles cause air to enter the lungs.', '공기가 들어오는 과정을 쓰세요.', [[1, '근육', 'The diaphragm contracts and flattens, and the external intercostal muscles raise the ribs.'], [1, '부피와 압력', 'The volume of the chest increases, so the pressure inside falls.'], [1, '공기', 'Air moves in down the pressure gradient.']]),
      P('bi9', `Explain two ways in which ${x[0]} are adapted for gas exchange.`, '가스 교환에 알맞은 점 두 가지를 쓰세요.', [[1, '하나', x[1]], [1, '둘', x[2]]])); },
  hi18: r => { const d = r.p([.9, 1, 1.2]), v = r.p([80, 90, 100]), v0 = r.p([1, 2]), x = r.p([['blocks the receptors on the postsynaptic membrane', 'The neurotransmitter cannot bind, so sodium ion channels do not open', 'and no action potential forms in the next neurone.'], ['inhibits the enzyme acetylcholinesterase', 'Acetylcholine is not broken down, so it keeps binding to the receptors', 'and the next neurone or muscle is stimulated continuously.'], ['blocks calcium ion channels in the presynaptic knob', 'Vesicles do not fuse with the membrane, so no neurotransmitter is released', 'and the impulse does not cross the synapse.']]);
    return H('bio', '신경의 빠르기와 시냅스', `A myelinated neurone ${d} m long carries impulses at ${v} m s⁻¹. A non-myelinated neurone of the same length carries them at ${v0} m s⁻¹.`, '말이집이 있는 신경과 없는 신경이에요.',
      P('bi10', 'Calculate the time taken in each neurone, in milliseconds.', '걸린 시간을 밀리초로 구하세요.', [[1, '말이집 있음', `${d} ÷ ${v} = ${sf(d / v * 1000)} ms`], [1, '말이집 없음', `${d} ÷ ${v0} = ${k(d / v0 * 1000)} ms`]]),
      P('bi10', 'Explain why the myelinated neurone is faster.', '말이집이 있으면 빠른 까닭을 쓰세요.', [[1, '절연', 'Myelin is an electrical insulator, so depolarisation occurs only at the nodes of Ranvier.'], [1, '도약 전도', 'The impulse jumps from node to node (saltatory conduction).']]),
      P('bi10', 'Describe the changes in ion movement that cause depolarisation.', '탈분극을 일으키는 이온의 움직임을 쓰세요.', [[1, '통로', 'Voltage-gated sodium ion channels open.'], [1, '이동', 'Na⁺ diffuses into the axon, so the inside becomes positive.']]),
      P('bi10', `A drug ${x[0]}. Explain its effect.`, '이 약의 효과를 설명하세요.', [[1, '바로 생기는 일', x[1]], [1, '결과', x[2]]])); },
  hi19: r => { const x = r.p([['IᴬIᴮ', 'ii', 'Iᴬ and Iᴮ', 'i', 'Iᴬi, Iᴮi', '50% group A and 50% group B', 'AB', 'O'], ['Iᴬi', 'Iᴮi', 'Iᴬ and i', 'Iᴮ and i', 'IᴬIᴮ, Iᴬi, Iᴮi, ii', '25% each of groups AB, A, B and O', 'A', 'B'], ['Iᴬi', 'ii', 'Iᴬ and i', 'i', 'Iᴬi, ii', '50% group A and 50% group O', 'A', 'O']]), N0 = r.p([200, 400, 500]), rc = r.p([8, 12, 14, 18]), y = r.p([['red-green colour blindness', 'Xᴮ', 'Xᵇ'], ['haemophilia', 'Xᴴ', 'Xʰ']]);
    return H('bio', '혈액형과 반성 유전', `A parent with blood group ${x[6]} (${x[0]}) and a parent with blood group ${x[7]} (${x[1]}) have a child.`, 'ABO 혈액형의 유전이에요.',
      P('bi13', 'Use a genetic diagram to find the possible blood groups of the child.', '교배표로 아이의 혈액형을 구하세요.', [[1, '생식세포', `${x[2]}; ${x[3]}`], [1, '자손의 유전자형', x[4]], [1, '표현형의 비율', x[5]]]),
      P('bi13', 'Explain why the ABO system shows both multiple alleles and codominance.', '복대립과 공동우성인 까닭을 쓰세요.', [[1, '복대립', 'The gene has three alleles: Iᴬ, Iᴮ and i.'], [1, '공동우성', 'Iᴬ and Iᴮ are both expressed in a person with IᴬIᴮ.']]),
      P('bi13', `A carrier woman (${y[1]}${y[2]}) and an unaffected man have a child. Find the probability that a son has ${y[0]}.`, '아들에게 나타날 확률을 구하세요.', [[1, '아들의 유전자형', `${y[1]}Y or ${y[2]}Y`], [1, '확률', '0.5 (50% of sons)']]),
      P('bi11', `For two linked genes, ${n(N0 * rc / 100)} of ${N0} offspring show a new combination of alleles. Calculate the percentage of recombinants and explain why crossing over is important.`, '비율을 구하고 교차가 중요한 까닭을 쓰세요.', [[1, '비율', `${n(N0 * rc / 100)} ÷ ${N0} × 100 = ${rc}%`], [1, '중요성', 'It produces new combinations of alleles, which increases genetic variation.']])); },
  hi20: r => { const c = r.p([8, 10, 12, 15]), s = r.p([1, 5, 10]), L = r.p([[9, 'cuts at three sites, giving 4 kb, 3 kb and 2 kb fragments', '2 kb', [4, 3, 2]], [12, 'gives 6 kb, 5 kb and 1 kb fragments', '1 kb', [6, 5, 1]], [10, 'gives 5 kb, 3 kb and 2 kb fragments', '2 kb', [5, 3, 2]]]), g = r.p([['human insulin', 'E. coli', 'bacteria'], ['human growth hormone', 'yeast', 'yeast cells']]);
    return H('bio', 'DNA를 늘리고 나누기', `${s} molecule${s > 1 ? 's' : ''} of DNA ${s > 1 ? 'are' : 'is'} amplified by PCR for ${c} cycles. The product is a linear piece ${L[0]} kb long. A restriction enzyme then gives fragments of ${L[3].join(' kb, ')} kb.`, 'PCR로 늘린 다음 잘라서 전기영동을 했어요.',
      P('bi14', 'Calculate the number of DNA molecules after PCR.', 'PCR 뒤 DNA 분자의 수를 구하세요.', [[1, '식', `${s} × 2<sup>${c}</sup>`], [1, '답', k(s * 2 ** c)]]),
      P('bi14', 'Explain the purpose of heating to 95 °C and then cooling to about 55 °C.', '95 °C와 55 °C로 하는 까닭을 쓰세요.', [[1, '95 °C', 'Hydrogen bonds break and the strands separate.'], [1, '55 °C', 'Primers anneal to the single strands.']]),
      P('bi14', 'State which fragment travels furthest in the gel and explain why.', '가장 멀리 가는 조각과 까닭을 쓰세요.', [[1, '조각', L[2]], [1, '까닭', 'DNA is negatively charged, and smaller fragments pass through the gel more easily towards the positive electrode.']]),
      P('bi14', `Describe how ${g[2]} can be made to produce ${g[0]}.`, `${g[0]}을 만들게 하는 과정을 쓰세요.`, [[1, '유전자 얻기', 'Make cDNA from mRNA using reverse transcriptase.'], [1, '자르기', 'Cut the gene and the plasmid with the same restriction enzyme to give sticky ends.'], [1, '붙이기', 'Join them with DNA ligase.'], [1, '넣고 고르기', 'Insert the plasmid into the cells and use a marker gene to select those that took it up.']])); },
  hi21: r => { const m = r.p([40, 50, 60, 80]), c = r.p([50, 60, 75]), z = r.p([5, 10]), S = r.p([[40, 30, 30], [60, 30, 10], [80, 10, 10], [50, 25, 25]]), D = 1 - S.reduce((q, v) => q + (v / 100) ** 2, 0), w = r.p([['a road is built through a forest', 'road'], ['a dam divides a river', 'dam']]);
    return H('bio', '집단과 다양성 재기', `Ecologists mark ${m} beetles and release them. A week later they catch ${c}, of which ${z} are marked. A second site has three species with ${S.join(', ')} individuals.`, '딱정벌레의 수와 종의 다양성을 재요.',
      P('bi20', 'Estimate the size of the beetle population and state one assumption.', '집단의 크기를 어림하고 가정 하나를 쓰세요.', [[1, '식과 답', `${m} × ${c} ÷ ${z} = ${k(m * c / z)}`], [1, '가정', 'No migration, births or deaths; or marking does not affect survival.']]),
      P('bi20', 'Calculate the index of diversity, D = 1 − Σ(n/N)², at the second site.', '다양성 지수를 구하세요.', [[1, '제곱의 합', `${S.map(v => fx(v / 100) + '²').join(' + ')} = ${n(1 - D, 4)}`], [1, '답', `D = ${n(D, 4)}`]]),
      P('bi20', `Explain how a new species could form after ${w[0]}.`, '새로운 종이 생기는 과정을 쓰세요.', [[1, '격리', `The ${w[1]} separates the populations, so there is no gene flow.`], [1, '선택', 'Different selection pressures and mutations change the allele frequencies in each population.'], [1, '생식적 격리', 'Eventually they cannot interbreed to produce fertile offspring.']]),
      P('bi20', 'Suggest one way to conserve genetic diversity.', '유전적 다양성을 지키는 방법 하나를 쓰세요.', [[1, '방법', 'For example, protect the habitat, use a seed bank, or move individuals between populations.']])); },
  hi22: r => { const gf = r.p([120, 125, 130]), u = r.p([1.2, 1.5, 1.8]), L = gf * 60 * 24 / 1000, x = r.p([['rises after a meal', 'β cells of the pancreas release insulin', 'liver and muscle cells take up more glucose and convert it to glycogen'], ['falls during a long run', 'α cells of the pancreas release glucagon', 'the liver breaks down glycogen and releases glucose']]);
    return H('bio', '콩팥과 혈당 조절', `A healthy person filters ${gf} cm³ of fluid per minute in the kidneys and produces ${u} dm³ of urine per day.`, '하루 동안 거르는 양과 오줌의 양이에요.',
      P('bi12', 'Calculate the volume filtered per day in dm³ and the percentage reabsorbed.', '하루에 거르는 양과 되찾는 비율을 구하세요.', [[1, '거른 양', `${gf} × 60 × 24 ÷ 1000 = ${n(L, 1)} dm³`], [1, '되찾은 비율', `(${n(L, 1)} − ${u}) ÷ ${n(L, 1)} × 100 = ${fx((L - u) / L * 100, 1)}%`]]),
      P('bi12', 'Explain how ultrafiltration occurs in the glomerulus.', '사구체에서 거르는 원리를 쓰세요.', [[1, '압력', 'The afferent arteriole is wider than the efferent arteriole, so the blood pressure is high.'], [1, '크기', 'Small molecules pass through, but proteins and cells are too large.']]),
      P('bi12', `The blood glucose concentration ${x[0]}. Describe how it returns to normal.`, '혈당이 되돌아오는 과정을 쓰세요.', [[1, '호르몬', `The ${x[1]}.`], [1, '간과 세포', `As a result, ${x[2]}.`], [1, '되먹임', 'This is negative feedback, because the change is reversed.']])); },
  hi23: r => { const f = r.p([10, 12, 15]), d1 = r.p([4, 5]), g = r.p([0, 1]), T = [20, 25, 30, 35], N0 = r.p([50, 100, 200]), pc = r.p([[60, 84, 70], [50, 80, 64], [56, 88, 70]]), num = pc.map(v => v * N0 / 100), x = g ? ['wind', 'It has large, feathery stigmas outside the flower', 'to catch pollen from the air.'] : ['insects', 'It has bright petals and nectar', 'to attract insects that carry the pollen.'];
    return H('bio', '수분에서 싹트기까지', `${N0} seeds are tested at each temperature. At 15 °C ${num[0]} germinate, at 25 °C ${num[1]} germinate and at 35 °C ${num[2]} germinate. The plant is pollinated by ${x[0]}.`, '온도를 바꿔 가며 씨를 싹틔웠어요.',
      P('bi19', 'Calculate the percentage germination at 15 °C and 25 °C.', '두 온도의 발아율을 구하세요.', [[1, '15 °C', `${num[0]} ÷ ${N0} × 100 = ${pc[0]}%`], [1, '25 °C', `${num[1]} ÷ ${N0} × 100 = ${pc[1]}%`]]),
      P('bi19', 'Explain the difference between the results at 25 °C and 35 °C.', '25 °C와 35 °C의 차이를 설명하세요.', [[1, '최적 온도', '25 °C is closer to the optimum temperature of the enzymes.'], [1, '변성', 'At 35 °C some enzymes begin to denature, so less starch is broken down.']]),
      P('bi19', `Describe one adaptation of the flower for pollination by ${x[0]}.`, '수분 방법에 맞는 적응을 쓰세요.', [[1, '구조', x[1]], [1, '까닭', x[2]]]),
      P('bi19', 'Describe the role of gibberellin in the germination of a cereal seed.', '싹틀 때 지베렐린의 역할을 쓰세요.', [[1, '물', 'After water is absorbed, the embryo releases gibberellin.'], [1, '효소', 'It stimulates the aleurone layer to make amylase.'], [1, '당', 'Amylase breaks down starch into maltose, which is used in respiration.']])); },
  hi24: r => { const x = r.p([['mitochondria', 'the second pellet', 'ATP', 'cristae give a large surface area for the electron transport chain'], ['nuclei', 'the first pellet', 'mRNA', 'nuclear pores let mRNA leave for the ribosomes'], ['ribosomes', 'the last pellet', 'polypeptides', 'two subunits hold the mRNA and tRNA in place']]), im = r.p([30, 45, 60]), mg = r.p([15000, 20000, 30000]);
    return H('bio', '세포를 나누고 재기', `Liver cells are broken open and centrifuged at increasing speeds to separate their organelles. A micrograph of the ${x[0]} has a magnification of × ${k(mg)}.`, '세포를 갈아서 원심분리했어요.',
      P('bi16', 'Explain why the solution used is ice-cold, isotonic and buffered.', '차갑고, 등장이고, 완충된 용액을 쓰는 까닭은?', [[1, '차갑게', 'To reduce the activity of enzymes that could digest the organelles'], [1, '등장', 'To prevent organelles from bursting or shrinking by osmosis'], [1, '완충', 'To stop pH changes from denaturing proteins']]),
      P('bi16', `State where the ${x[0]} are collected and explain why.`, '어디에서 모이는지와 까닭을 쓰세요.', [[1, '곳', `In ${x[1]}`], [1, '까닭', 'Larger, denser organelles form a pellet at lower speeds.']]),
      P('bi16', `A structure measures ${im} mm on the micrograph. Calculate its actual length in µm.`, '실제 길이를 µm로 구하세요.', [[1, '단위', `${im} mm = ${k(im * 1000)} µm`], [1, '답', `${k(im * 1000)} ÷ ${k(mg)} = ${sf(im * 1000 / mg, 2)} µm`]]),
      P('bi3', `State one product made in or by ${x[0]} and explain one way their structure suits their function.`, '만드는 것과 구조가 알맞은 점을 쓰세요.', [[1, '만드는 것', x[2]], [1, '구조', x[3][0].toUpperCase() + x[3].slice(1) + '.']])); }
};
for (const id in N) { HV[id] = N[id]; HQ[id] = hqAt(id, 1); }
}

;
// IEN_SAFE8_V1
/* Technical Maths를 앱만 보고도 이해할 수 있게 채운다. DM은 DEEP(deepchem.js)과 같은 형식이고 수식 줄임말을 먼저 푼다.
   {위//아래} 분수, ^(..) 위첨자, _(..) 아래첨자, [[..]] 한 줄 수식 */
var DM = (id, t) => {
  for (let p; p !== t;) { p = t; t = t.replace(/\{([^{}]*?)\/\/([^{}]*?)\}/g, '<span class="fr"><i>$1</i><i>$2</i></span>'); }
  DEEP(id, t.replace(/\^\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g, '<sup>$1</sup>').replace(/_\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g, '<sub>$1</sub>').replace(/\[\[(.*?)\]\]/g, '<span class="mx">$1</span>'));
};
DM('t1', `
S 등비수열의 합을 직접 만들어 보기 :: S = 2 + 6 + 18 + 54라고 써요. 전체에 공비 3을 곱하면 3S = 6 + 18 + 54 + 162예요. 두 줄을 빼면 가운데가 모두 지워지고 3S − S = 162 − 2, 그래서 S = 80이에요. ¶ 문자로 하면 rS − S = arⁿ − a라서 [[S_(n) = {a(rⁿ − 1)//r − 1}]] 공비가 1보다 작으면 위아래에 −1을 곱한 a(1 − rⁿ)/(1 − r)을 쓰면 음수가 안 나와서 편해요.
S 말을 수열로 바꾸기 :: “매년 £200씩 오른다”는 더하기니까 등차, “매년 5%씩 오른다”는 곱하기니까 등비예요. 5% 오르면 1.05를, 5% 줄면 0.95를 곱해요. ¶ 가장 많이 헷갈리는 것은 <b>몇 번째 항인가</b>예요. 첫해의 월급이 a라면 10년째는 a × 1.05⁹이에요. 10년째까지 오른 것은 아홉 번이니까요. 처음 두세 해를 손으로 써 보면 틀리지 않아요. ¶ 그 해의 값을 묻는지(항), 그동안 모두 더한 값을 묻는지(합)도 꼭 구별하세요. “total”이 보이면 합이에요.
S n을 찾을 때는 로그가 필요하다 :: 등차의 합에서 n을 찾으면 이차방정식이 나와요. 음수 답은 버려요. ¶ 등비에서 n을 찾으면 n이 지수에 있어요. 양쪽에 log를 씌워서 내려요. 3 × 2ⁿ &gt; 1000이면 2ⁿ &gt; 333.3, n &gt; log 333.3 ÷ log 2 = 8.38이라 n = 9예요. ¶ log 0.9처럼 1보다 작은 수의 로그는 음수예요. 그것으로 나누면 부등호가 뒤집혀요.
E A company’s profit is £50 000 in year 1 and grows by 8% each year. Find the profit in year 6 and the total profit over the first 6 years. :: 항과 합을 구별하기 :: a = 50 000, r = 1.08 ~ 8% 늘어나는 것은 1.08을 곱하는 거예요. ;; year 6: 50 000 × 1.08⁵ = £73 466 ~ 여섯째 해까지 다섯 번 늘었어요. ;; total: {50 000(1.08⁶ − 1)//0.08} = £366 796 ~ 여섯 해를 모두 더해요.
E The sum of the first n terms of 5 + 8 + 11 + … is 258. Find n. :: 합에서 거꾸로 :: {n//2}[10 + 3(n − 1)] = 258 ~ a = 5, d = 3을 넣어요. ;; 3n² + 7n − 516 = 0 ~ 양쪽에 2를 곱하고 정리해요. ;; (3n + 43)(n − 12) = 0, so n = 12 ~ 음수는 버려요.
M “10년 뒤”에 r¹⁰인지 r⁹인지 확인하지 않는 실수. 첫 값이 0년째인지 1년째인지 보세요.
T 공식을 쓰기 전에 a, d(또는 r), n을 한 줄로 적으세요. 숫자를 잘못 넣어도 방법 점수를 받아요.
T 합이 정해진다는 것을 보이라면 |r| &lt; 1을 숫자로 확인하는 문장을 꼭 쓰세요. “r = 0.75, and |0.75| &lt; 1, so the series converges.”
W nth term=일반항; partial sum=부분합; series=급수; compound interest=복리; term-to-term rule=항에서 항으로 가는 규칙; recurring decimal=순환소수; finite / infinite=유한한 / 무한한
Q A salary starts at £30 000 and rises by 4% each year. The salary in year 5 is… | 다섯째 해의 월급은? | 30 000 × 1.04⁴ ; 30 000 × 1.04⁵ ; 30 000 × 0.04⁵ ; 30 000 + 4 × 1.04 | 첫해에서 네 번 올라요.
Q An arithmetic series has a = 4, d = 3. The sum of the first 10 terms is… | 처음 10개 항의 합은? | 175 ; 31 ; 310 ; 135 | 5 × (8 + 27) = 175예요.
Q 0.777… written as a geometric series has first term and ratio… | 0.777…의 첫 항과 공비는? | 0.7 and 0.1 ; 7 and 10 ; 0.7 and 0.7 ; 0.07 and 10 | 0.7 + 0.07 + 0.007 + …이에요.
Q Dividing both sides of an inequality by log 0.8 will… | log 0.8로 나누면? | reverse the inequality sign ; change nothing ; make both sides zero ; remove n | log 0.8은 음수예요.
Q The terms x, 6, 18 are consecutive terms of a geometric sequence. x = … | x는? | 2 ; 3 ; −6 ; 12 | 공비가 3이라 6 ÷ 3이에요.
`);
DM('t2', `
S 파스칼 삼각형은 왜 더하면 나올까 :: 다섯 명 중 둘을 고르는 방법은 두 가지로 나뉘어요. 나를 넣는 경우(나머지 넷에서 하나, 4가지)와 나를 빼는 경우(넷에서 둘, 6가지). 그래서 ⁵C₂ = 4 + 6 = 10이에요. ¶ 파스칼 삼각형에서 위의 두 수를 더하면 아래 수가 되는 까닭이 바로 이거예요. 양 끝이 1인 것은 “모두 고르기”와 “하나도 안 고르기”가 한 가지뿐이라서예요. ¶ 고르는 수를 직접 구할 때는 [[ⁿC_(r) = {n!//r!(n − r)!}]] 순서가 상관없으니 r!로 나누는 거예요.
S (2 + 3x)처럼 1이 아닐 때 :: 지수가 자연수면 a = 2, b = 3x를 그대로 넣어요. 지수가 분수나 음수면 앞을 반드시 1로 만들어야 해요. ¶ (4 + x)^(½) = 4^(½)(1 + {x//4})^(½) = 2(1 + {x//4})^(½) 묶어 낸 4도 ½제곱이 된다는 것을 많이 잊어요. ¶ 쓸 수 있는 범위도 바뀌어요. |x/4| &lt; 1이니 |x| &lt; 4예요.
S 곱해서 원하는 항 찾기 :: (1 + 2x)(1 − x)⁵에서 x²의 계수를 구해 봐요. 다 전개하지 말고 <b>x²이 되는 짝</b>만 찾아요. ¶ 1 × (x²항) + 2x × (x항)이에요. (1 − x)⁵ = 1 − 5x + 10x² − …이니 10 + 2 × (−5) = 0이에요. ¶ 짝을 줄로 적어 두면 빠뜨리지 않아요. 상수항을 찾을 때도 똑같이 지수를 더해서 0이 되는 짝을 찾아요.
E Expand (4 + x)^(½) in ascending powers of x up to x², and state the range of validity. :: 앞을 1로 만들기 :: 2(1 + {x//4})^(½) ~ 4를 묶어 내면 √4 = 2가 나와요. ;; 2[1 + ½({x//4}) − ⅛({x//4})²] ~ ½ × (−½) ÷ 2 = −⅛이에요. ;; 2 + {x//4} − {x²//64}, valid for |x| &lt; 4 ~ 2를 다시 곱하고 범위를 써요.
E In the expansion of (1 + kx)⁶ the coefficient of x² is 60. Find the positive value of k. :: 계수에서 거꾸로 :: ⁶C₂ k² = 60 ~ x²항만 써요. ;; 15k² = 60 ~ ⁶C₂ = 15예요. ;; k = 2 ~ 양수만 골라요.
M (4 + x)^(½)에서 묶어 낸 4에 ½제곱을 안 하는 실수.
T 음수가 든 항은 괄호를 살려 두세요. (−3x)²이라고 쓰고 계산해야 부호 실수가 안 나요.
T “hence”가 보이면 앞에서 전개한 식에 알맞은 x를 넣으라는 뜻이에요. 새로 계산하지 마세요.
W general term=일반항; positive integer=양의 정수; validity=유효한 범위; constant term=상수항; neglect higher powers=높은 차수를 무시하다; combination=조합; expand=전개하다
Q The coefficient of x³ in (1 + x)⁸ is… | x³의 계수는? | 56 ; 28 ; 24 ; 336 | ⁸C₃ = 56이에요.
Q (9 + x)^(½) is first written as… | 먼저 어떻게 고칠까? | 3(1 + x/9)^(½) ; 9(1 + x/9)^(½) ; 3(1 + x)^(½) ; (3 + √x) | 9의 ½제곱은 3이에요.
Q The expansion of (1 + 3x)⁻² is valid for… | 쓸 수 있는 범위는? | |x| &lt; 1/3 ; |x| &lt; 3 ; |x| &lt; 1 ; all x | |3x| &lt; 1이어야 해요.
Q The constant term in (x + 1/x)⁴ is… | 상수항은? | 6 ; 4 ; 1 ; 0 | x²과 1/x²이 만나는 가운데 항, ⁴C₂예요.
Q Why are higher powers of x ignored when x = 0.01? | 높은 차수를 무시해도 되는 까닭은? | They are extremely small. ; They are negative. ; They are infinite. ; They cancel out exactly. | x³이면 0.000001이에요.
`);
DM('t3', `
S 라디안에서도 해는 여러 개다 :: sin θ = ½의 해는 π/6과 π − π/6 = 5π/6이에요. 도에서 하던 것과 똑같고, 180° 자리에 π를 쓰는 것뿐이에요. ¶ 계산기를 RAD로 바꾸는 것부터 하세요. 문제의 범위가 0 ≤ θ ≤ 2π처럼 π로 쓰여 있으면 라디안이에요. ¶ 범위 안에 해가 더 있는지는 그래프에 가로선을 그어 만나는 점의 수를 세면 확인돼요.
S tan도 피타고라스에서 나온다 :: tan θ = sin θ ÷ cos θ예요. 직각삼각형에서 (높이/빗변) ÷ (밑변/빗변) = 높이/밑변이라서예요. ¶ sin θ = 2 cos θ 같은 식은 양쪽을 cos θ로 나누면 tan θ = 2가 돼요. cos θ = 0이면 sin θ는 ±1이라 원래 식이 안 맞으니, 나눠도 잃는 해가 없어요. ¶ 하지만 sin θ cos θ = cos θ에서는 <b>나누면 안 돼요</b>. cos θ = 0도 해이기 때문이에요. 한쪽으로 모아 묶어야 해요.
S 항등식을 증명하는 요령 :: 방정식은 “언제 맞나”이고, 항등식은 “언제나 맞나”예요. 증명할 때는 <b>한쪽에서만 출발해</b> 다른 쪽에 도착해요. 양쪽을 한꺼번에 움직이면 이미 맞다고 놓은 것이 돼요. ¶ 복잡한 쪽에서 시작하세요. ① tan을 sin과 cos으로 ② 분모를 통분 ③ sin² + cos² = 1을 찾기. 이 셋이면 대부분 풀려요.
E Prove that tan θ + {1//tan θ} = {1//sin θ cos θ}. :: 항등식 증명 :: LHS = {sin θ//cos θ} + {cos θ//sin θ} ~ 모두 sin과 cos으로 바꿔요. ;; = {sin²θ + cos²θ//sin θ cos θ} ~ 통분해요. ;; = {1//sin θ cos θ} = RHS ~ 위가 1이에요. 마지막에 RHS라고 꼭 써요.
E A chord cuts off a segment in a circle of radius 10 cm. The angle at the centre is 1.2 rad. Find the area of the segment. :: 활꼴의 넓이 :: sector: ½ × 10² × 1.2 = 60 cm² ~ ½r²θ예요. ;; triangle: ½ × 10² × sin 1.2 = 46.6 cm² ~ 계산기는 라디안으로. ;; 60 − 46.6 = 13.4 cm² ~ 부채꼴에서 삼각형을 빼요.
M 제곱해서 푼 다음에 처음 식에 넣어 보지 않는 실수. 제곱하면 가짜 해가 섞여요.
T 이차식으로 바꾼 뒤 cos θ = 2 같은 불가능한 값이 나오면 “no solution, since −1 ≤ cos θ ≤ 1”이라고 쓰세요. 그 말에도 점수가 있어요.
T 답을 π로 쓰라고 하면(exact) 소수로 바꾸지 마세요.
W circumference=원둘레; chord=현; exact value=정확한 값; prove=증명하다; LHS / RHS=좌변 / 우변; quadrant=사분면; perimeter=둘레
Q How many solutions does cos θ = 0.4 have for 0 ≤ θ ≤ 2π? | 해는 몇 개? | 2 ; 1 ; 4 ; 0 | θ와 2π − θ예요.
Q sin θ = 3 cos θ is equivalent to… | 이 식과 같은 것은? | tan θ = 3 ; tan θ = 1/3 ; sin θ = 3 ; cos θ = 3 | cos θ로 나눠요.
Q A sector has radius 5 cm and arc length 8 cm. The angle is… | 각은? | 1.6 rad ; 40 rad ; 0.625 rad ; 1.6° | θ = 8 ÷ 5예요.
Q To prove an identity you should… | 항등식 증명은 어떻게? | start from one side and reach the other ; test three values ; solve for θ ; square both sides | 값 몇 개로는 증명이 안 돼요.
Q In sin θ cos θ = cos θ, the correct first step is… | 첫걸음은? | cos θ (sin θ − 1) = 0 ; divide by cos θ ; square both sides ; divide by sin θ | 나누면 해를 잃어요.
`);
DM('t4', `
S 절댓값 방정식을 그림으로 확인하기 :: |2x − 1| = x + 4를 풀 때 두 경우로 나눠요. 안이 양수면 2x − 1 = x + 4, 안이 음수면 −(2x − 1) = x + 4예요. ¶ 답이 나오면 <b>반드시 원래 식에 넣어 확인</b>해요. 오른쪽에 문자가 있으면 가짜 답이 끼어들 수 있어요. 절댓값은 음수가 될 수 없는데 x + 4가 음수가 되는 x라면 버려야 해요. ¶ V 모양과 직선을 그려 만나는 점의 수를 먼저 세면 가짜를 바로 알아봐요.
S 가리기 방법(cover-up)은 왜 될까 :: {5x − 4//(x − 1)(x − 2)}에서 A를 구하려면 (x − 1)을 손으로 가리고 나머지에 x = 1을 넣어요. {5 − 4//1 − 2} = −1이 A예요. ¶ 양쪽에 (x − 1)을 곱하면 오른쪽은 A + B(x − 1)/(x − 2)가 되고, x = 1을 넣으면 B 쪽이 0으로 사라지기 때문이에요. ¶ 겹친 인수 (x − 1)²에서는 제곱인 것만 이렇게 구할 수 있어요. 나머지는 x = 0을 넣거나 계수를 비교해요.
S 부분분수를 쓰는 곳 :: 첫째, 적분이에요. {1//(x − 1)(x − 2)}는 그대로 적분할 수 없지만 쪼개면 ln 두 개가 돼요. 둘째, 이항전개예요. 하나씩 (1 + …)⁻¹로 전개해서 더해요. 셋째, 급수의 합에서 가운데가 지워지게 할 때예요. ¶ 그래서 부분분수는 혼자 나오기보다 긴 문제의 <b>첫 번째 단계</b>로 나와요. 여기서 틀리면 뒤가 모두 틀리니, x = 0을 넣어 양쪽이 같은지 꼭 확인하세요.
E Express {3x + 5//(x + 1)²} in the form {A//x + 1} + {B//(x + 1)²}. :: 겹친 인수 :: 3x + 5 = A(x + 1) + B ~ 양쪽에 (x + 1)²을 곱해요. ;; x = −1: B = 2 ~ A 쪽이 0이 돼요. ;; compare x: A = 3 ~ x의 계수를 비교해요. x = 0을 넣어 5 = 3 + 2로 확인해요.
E Solve |3x − 2| &lt; 10. :: 절댓값 부등식 :: −10 &lt; 3x − 2 &lt; 10 ~ 0에서 10보다 가까우니 사이예요. ;; −8 &lt; 3x &lt; 12 ~ 세 곳에 모두 2를 더해요. ;; −{8//3} &lt; x &lt; 4 ~ 모두 3으로 나눠요.
M |x| &gt; 3을 −3 &gt; x &gt; 3처럼 한 줄로 쓰는 실수. 두 덩어리라 “x &lt; −3 or x &gt; 3”이에요.
T 부분분수는 답을 쓰기 전에 x = 0을 넣어 양쪽이 같은지 한 줄로 확인하세요. 10초면 돼요.
T 절댓값 그래프를 그릴 때는 꺾이는 점(vertex)과 두 축에서 만나는 점의 좌표를 모두 쓰세요.
W vertex=꼭짓점; critical value=경계가 되는 값; denominator / numerator=분모 / 분자; equate coefficients=계수를 비교하다; cover-up method=가리기 방법; distinct=서로 다른; sketch=개형을 그리다
Q In {7//(x − 2)(x + 5)}, the constant over (x − 2) is… | (x − 2) 위의 수는? | 1 ; 7 ; −1 ; 5 | x = 2를 넣으면 7 ÷ 7이에요.
Q |x + 1| = 2x − 4 has the solution… | 맞는 해는? | x = 5 ; x = 1 ; x = 1 and x = 5 ; x = −5 | x = 1이면 오른쪽이 −2라 버려요.
Q The vertex of y = |2x − 6| is… | 꺾이는 점은? | (3, 0) ; (0, 6) ; (−3, 0) ; (6, 0) | 안이 0이 되는 곳이에요.
Q Before using partial fractions on {x² + 1//(x − 1)(x + 2)} you must first… | 먼저 해야 할 일은? | divide, because the degrees are equal ; expand the numerator ; differentiate ; square both sides | 위의 차수가 아래와 같으면 나눗셈부터예요.
Q The solution of |x − 2| ≥ 3 is… | 해는? | x ≤ −1 or x ≥ 5 ; −1 ≤ x ≤ 5 ; x ≥ 5 only ; x ≤ 5 | 3보다 먼 바깥 두 쪽이에요.
`);
DM('t5', `
S 왜 하필 e일까 :: 2ᵗ으로도 성장을 나타낼 수 있는데 왜 e를 쓸까요? e^(kt)를 미분하면 ke^(kt), 곧 <b>자기 자신의 k배</b>가 나와요. 그래서 k가 곧 “지금 양에 대한 변하는 속도의 비율”이 돼요. ¶ 2ᵗ = e^(t ln 2)라서 두 가지는 언제든 바꿀 수 있어요. 1년에 3%씩 늘면 N₀ × 1.03ᵗ이고, 이것은 N₀e^(0.0296t)와 같아요. k와 1년의 증가율은 비슷하지만 똑같지 않아요.
S 변하는 속도 구하기 :: N = 300e^(0.2t)이면 {dN//dt} = 60e^(0.2t) = 0.2N이에요. 식에 t를 넣어도 되고, N을 알면 0.2를 곱하기만 해도 돼요. ¶ “t = 5일 때 얼마나 빨리 늘고 있나”는 미분, “t = 5일 때 몇 마리인가”는 그냥 넣기예요. 단위도 달라요. 앞은 마리/시간, 뒤는 마리예요.
S 식은 커피 문제를 처음부터 끝까지 :: 방이 20 °C, 커피가 90 °C에서 시작해 10분 뒤 62 °C가 됐어요. T = 20 + Ae^(−kt) 꼴이에요. ¶ ① t = 0: 90 = 20 + A, A = 70 ② t = 10: 62 = 20 + 70e^(−10k), e^(−10k) = 0.6 ③ k = −ln 0.6 ÷ 10 = 0.0511. ¶ <b>먼저 20을 빼는 것</b>이 핵심이에요. 62에 바로 로그를 씌우면 안 돼요. 20이 더해져 있으니까요.
E The mass of a radioactive substance is m = 80e^(−0.05t) grams, t in days. Find the half-life and the rate of decay when t = 10. :: 반감기와 속도 :: 40 = 80e^(−0.05t), so t = {ln 2//0.05} = 13.9 days ~ 반이 되는 때예요. ;; {dm//dt} = −4e^(−0.05t) ~ 지수의 −0.05가 앞으로 나와요. ;; t = 10: −4e^(−0.5) = −2.43 g/day ~ 음수는 줄어든다는 뜻이에요.
E Write y = 500 × 1.06ᵗ in the form y = Ae^(kt). :: 밑을 e로 :: A = 500 ~ t = 0의 값은 그대로예요. ;; e^(k) = 1.06 ~ 1년에 곱하는 수를 맞춰요. ;; k = ln 1.06 = 0.0583, so y = 500e^(0.0583t) ~ 0.06과 비슷하지만 같지 않아요.
M T = 20 + 70e^(−0.05t)에서 20을 빼지 않고 로그를 씌우는 실수.
T 모델을 비판할 때는 “무엇을 가정했는지 → 실제로는 → 그래서 예측이 큰지 작은지” 세 마디로 쓰세요.
T k의 뜻을 물으면 숫자와 단위와 상황을 모두 넣어요. “The population grows at a continuous rate of about 20% per hour.”
W proportional=비례하는; continuous growth=연속적인 성장; decay constant=감쇠 상수; asymptotic value=가까워지는 값; doubling time=두 배가 되는 시간; carbon dating=탄소 연대 측정; valid=유효한
Q If N = 200e^(0.3t), dN/dt when N = 1000 is… | N = 1000일 때 속도는? | 300 ; 60 ; 1000 ; 0.3 | 0.3 × N이에요.
Q The doubling time for growth rate k is… | 두 배가 되는 시간은? | ln 2 ÷ k ; k ÷ ln 2 ; 2 ÷ k ; ln k ÷ 2 | 2 = e^(kt)를 풀어요.
Q 55 = 15 + 80e^(−0.1t). The first step is to… | 첫걸음은? | subtract 15 from both sides ; take ln of both sides ; divide by 55 ; multiply by 0.1 | 지수 부분만 남겨야 로그를 쓸 수 있어요.
Q A quantity falls by 12% each year. After t years it is… | t년 뒤의 양은? | A × 0.88ᵗ ; A × 0.12ᵗ ; A × 1.12ᵗ ; A − 0.12t | 남는 것이 88%예요.
Q As t → ∞, 500 − 300e^(−0.2t) approaches… | 아주 오래 지나면? | 500 ; 200 ; 300 ; 0 | 뒤가 0이 돼요.
`);
DM('t6', `
S 공식은 어디서 나왔을까 :: 조각 두 개의 세 높이를 y₀, y₁, y₂라 하고 그 세 점을 지나는 포물선 아래의 넓이를 정확히 적분하면 {h//3}(y₀ + 4y₁ + y₂)가 나와요. 가운데가 4배인 것은 포물선이 가운데에서 가장 많은 넓이를 차지하기 때문이에요. ¶ 이 공식을 옆으로 이어 붙이면 1, 4, 2, 4, 2, …, 4, 1이 돼요. <b>홀수 번째는 4, 짝수 번째는 2, 양 끝은 1</b>로 기억하세요.
S 표로 푸는 순서 :: ① h = (끝 − 처음) ÷ 조각 수 ② x값을 h씩 늘려 가며 쓰기 ③ y값을 소수 넷째 자리까지 ④ 계수 1, 4, 2, 4, 1을 옆 칸에 ⑤ 곱해서 더하기 ⑥ h/3 곱하기. ¶ 중간에 반올림을 많이 하면 마지막 자리가 틀려요. 계산기의 기억 기능을 쓰거나 네 자리 이상을 남겨 두세요. ¶ 삼각함수가 있으면 RAD로 바꾸는 것도 잊지 마세요.
S 사다리꼴과 견주어 보기 :: ∫₀¹ eˣ dx의 정확한 값은 1.71828이에요. 조각 2개로 사다리꼴은 1.7539(오차 2%), 심프슨은 1.7189(오차 0.03%)예요. 계산은 거의 같은데 훨씬 정확해요. ¶ 사다리꼴은 곡선이 휜 방향으로 크게 나올지 작게 나올지 바로 알 수 있지만, 심프슨은 그렇게 말하기 어려워요. 그 대신 조각을 두 배로 늘려 값이 얼마나 바뀌는지 보고 믿을 만한지 판단해요.
E Use Simpson’s rule with 2 strips to estimate ∫₀² {1//1 + x²} dx. :: 가장 짧은 심프슨 :: h = 1; y: 1, 0.5, 0.2 ~ x = 0, 1, 2를 넣어요. ;; {1//3}(1 + 4 × 0.5 + 0.2) ~ 1, 4, 1이에요. ;; = 1.067 ~ 정확한 값은 arctan 2 = 1.107이에요.
E The widths of a pond, measured every 5 m, are 0, 6.2, 8.4, 7.0 and 0 m. Estimate its area. :: 식이 없는 넓이 :: h = 5, 4 strips ~ 잰 값 다섯 개면 조각이 넷이에요. ;; {5//3}(0 + 4(6.2 + 7.0) + 2(8.4) + 0) ~ 홀수 번째에 4, 가운데에 2. ;; = 116 m² ~ 단위도 써요.
M 조각 수(strips)와 세로선 수(ordinates)를 섞는 실수. 세로선이 언제나 하나 더 많아요.
T 표를 답안에 그대로 남기세요. 마지막 계산이 틀려도 h, y값, 계수에 점수가 따로 있어요.
T 오차를 줄이는 방법은 “use more strips (an even number)”라고 괄호까지 쓰면 확실해요.
W interval=구간; even / odd number=짝수 / 홀수; approximation=근삿값; accuracy=정확도; multiplier=곱하는 수; tabulate=표로 만들다; decimal places=소수 자릿수
Q With 8 strips, the multipliers are… | 조각 8개의 계수는? | 1, 4, 2, 4, 2, 4, 2, 4, 1 ; 1, 2, 4, 2, 4, 2, 4, 2, 1 ; 1, 4, 4, 4, 4, 4, 4, 4, 1 ; 1, 2, 2, 2, 2, 2, 2, 2, 1 | 양 끝 1, 홀수 번째 4예요.
Q Simpson’s rule gives the exact value for… | 정확한 값이 나오는 것은? | ∫ (x³ − 2x) dx ; ∫ eˣ dx ; ∫ sin x dx ; ∫ 1/x dx | 삼차식까지는 오차가 없어요.
Q h = 0.5 and the interval is from 0 to 3. The number of strips is… | 조각의 수는? | 6 ; 3 ; 7 ; 5 | 3 ÷ 0.5예요.
Q y values 2, 5, 4 with h = 1 give an estimate of… | 어림한 값은? | 26/3 ; 11 ; 11/3 ; 8 | (2 + 20 + 4) ÷ 3이에요.
Q Why must the number of strips be even? | 조각 수가 짝수여야 하는 까닭은? | Each parabola covers two strips. ; The formula divides by 2. ; Odd numbers give negative areas. ; It makes h an integer. | 포물선 하나에 점 세 개, 조각 두 개예요.
`);
DM('t7', `
S 덧셈정리로 정확한 값 구하기 :: sin 75°는 계산기 없이도 정확히 써요. 75 = 45 + 30이니 sin 45 cos 30 + cos 45 sin 30 = {√6 + √2//4}예요. ¶ 이미 아는 각(30, 45, 60, 90)의 합이나 차로 쪼개는 것이 요령이에요. 15 = 45 − 30, 105 = 60 + 45. ¶ sin A = 3/5처럼 값만 줄 때는 직각삼각형을 그려 cos A = 4/5를 먼저 구해요. 각이 둔각이라고 하면 cos은 음수예요.
S 배각공식 세 얼굴 :: [[cos 2A = cos²A − sin²A = 2cos²A − 1 = 1 − 2 sin²A]] 셋은 모두 같은데 쓰는 때가 달라요. 식에 cos만 있으면 가운데, sin만 있으면 마지막을 골라요. ¶ 적분에서도 써요. cos²x는 바로 적분할 수 없지만 ½(1 + cos 2x)로 바꾸면 돼요. ¶ cos 2θ + 3 sin θ = 2 같은 방정식은 cos 2θ를 1 − 2 sin²θ로 바꾸는 순간 sin θ의 이차방정식이 돼요.
S R과 α를 찾는 법을 한 번 더 :: 3 cos θ + 4 sin θ = R cos(θ − α) = R cos α cos θ + R sin α sin θ예요. 양쪽을 비교하면 R cos α = 3, R sin α = 4예요. ¶ 제곱해서 더하면 R² = 25, 나누면 tan α = 4/3이에요. 공식을 외우기보다 <b>이 비교를 매번 써야</b> sin 꼴이나 빼기 꼴이 나와도 안 틀려요. ¶ 방정식 3 cos θ + 4 sin θ = 2는 cos(θ − 53.1°) = 0.4가 되어 한 번에 풀려요.
E Given sin A = {3//5} and A is acute, find the exact value of sin 2A and cos 2A. :: 배각의 정확한 값 :: cos A = {4//5} ~ 3, 4, 5 직각삼각형이에요. ;; sin 2A = 2 × {3//5} × {4//5} = {24//25} ~ 2 sin A cos A. ;; cos 2A = 1 − 2 × {9//25} = {7//25} ~ sin만 있는 꼴을 써요.
E Solve 3 cos θ + 4 sin θ = 2 for 0° ≤ θ ≤ 360°. :: 하나로 합쳐 풀기 :: 5 cos(θ − 53.1°) = 2 ~ R = 5, tan α = 4/3이에요. ;; θ − 53.1° = 66.4° or −66.4° ~ cos⁻¹(0.4)와 그 음수예요. ;; θ = 119.6° or θ = −13.3° + 360° = 346.7° ~ 53.1을 더하고 범위에 맞춰요.
M sin 2A를 2 sin A로 쓰는 실수. 2 sin A cos A예요.
T 최댓값과 그때의 θ를 물으면 “maximum R when cos(θ − α) = 1, so θ = α”까지 이어 쓰세요.
T 범위를 옮길 때 θ가 아니라 θ − α의 범위를 먼저 적으면 해를 놓치지 않아요.
W exact form=정확한 꼴; acute / obtuse angle=예각 / 둔각; identity=항등식; minimum value=최솟값; expand=전개하다; phase shift=옆으로 옮겨진 정도; wave=파동, 물결
Q sin 15° can be found from… | sin 15°를 구하는 식은? | sin(45° − 30°) ; sin 45° − sin 30° ; ½ sin 30° ; sin 60° ÷ 4 | 각을 쪼갠 다음 덧셈정리를 써요.
Q To solve cos 2θ = cos θ, replace cos 2θ with… | cos 2θ를 무엇으로 바꿀까? | 2cos²θ − 1 ; 1 − 2 sin²θ ; 2 sin θ cos θ ; cos²θ | cos만 남겨야 해요.
Q The maximum value of 7 cos θ + 24 sin θ is… | 최댓값은? | 25 ; 31 ; 24 ; 17 | √(49 + 576)이에요.
Q cos²x is equal to… | cos²x와 같은 것은? | ½(1 + cos 2x) ; ½(1 − cos 2x) ; 1 + cos 2x ; 2 cos x | 적분할 때 자주 써요.
Q A is obtuse and sin A = 5/13. cos A = … | A가 둔각이면 cos A는? | −12/13 ; 12/13 ; 5/12 ; −5/13 | 둔각의 cos은 음수예요.
`);
DM('t8', `
S 접선과 법선까지 :: 음함수로 구한 dy/dx에는 x와 y가 둘 다 남아요. 그래서 기울기를 구하려면 <b>점의 두 좌표를 모두</b> 넣어야 해요. ¶ x² + y² = 25의 (3, 4)에서 dy/dx = −3/4이에요. 원에서 접선은 반지름과 수직이니 반지름의 기울기 4/3와 곱하면 −1이 돼요. 딱 맞죠. ¶ y만 물으면 먼저 원래 식에 x를 넣어 y를 찾고, 값이 둘이면 점이 둘이에요.
S 접선이 가로거나 세로일 때 :: dy/dx = {위//아래} 꼴이면 위가 0일 때 접선이 가로(정류점), 아래가 0일 때 세로예요. ¶ 위 = 0에서 나온 식(예: y = −2x)을 <b>원래 곡선의 식에 다시 넣어야</b> 점이 나와요. 이 마지막 단계를 빼먹는 경우가 많아요. ¶ 매개변수라면 dy/dt = 0이면서 dx/dt ≠ 0인 t를 찾으면 돼요.
S 변하는 속도 잇기 :: 풍선의 부피가 매초 50 cm³씩 늘 때 반지름은 얼마나 빨리 늘까요? 알고 있는 것은 dV/dt = 50, 구하는 것은 dr/dt예요. ¶ [[{dr//dt} = {dV//dt} × {dr//dV}]] V = {4//3}πr³이니 dV/dr = 4πr²이고, dr/dV는 그 역수예요. r = 5라면 50 ÷ (100π) = 0.159 cm/s예요. ¶ 분수처럼 dV가 지워지는지 보면 식을 바르게 세웠는지 알 수 있어요.
E Find the points on x² + xy + y² = 12 where the tangent is horizontal. :: 가로 접선 찾기 :: 2x + y + (x + 2y){dy//dx} = 0 ~ xy는 곱의 미분이에요. ;; {dy//dx} = 0 when y = −2x ~ 위를 0으로 놓아요. ;; x² − 2x² + 4x² = 12, so x = ±2: (2, −4) and (−2, 4) ~ 원래 식에 다시 넣어요.
E The side of a cube increases at 0.2 cm/s. Find the rate of increase of its volume when the side is 5 cm. :: 이어진 속도 :: V = x³, so {dV//dx} = 3x² = 75 ~ x = 5를 넣어요. ;; {dV//dt} = {dV//dx} × {dx//dt} ~ dx가 지워지게 이어요. ;; = 75 × 0.2 = 15 cm³/s ~ 단위까지 써요.
M xy를 미분하면서 곱의 미분을 안 쓰는 실수. y + x dy/dx예요.
T 속도 문제는 “Given: …, Find: …”를 기호로 먼저 쓰세요. dV/dt = 50처럼요. 그러면 무엇을 이을지 보여요.
T 매개변수 문제에서 x, y의 식(Cartesian)을 물으면 t를 없애요. 삼각함수라면 sin² + cos² = 1을 쓰면 돼요.
W tangent / normal=접선 / 법선; horizontal tangent=가로 접선; eliminate the parameter=매개변수를 없애다; chain rule=연쇄법칙; rate of increase=늘어나는 속도; Cartesian equation=x, y의 식; reciprocal=역수
Q x = cos t, y = 2 sin t. The Cartesian equation is… | x, y의 식은? | x² + y²/4 = 1 ; x² + y² = 4 ; y = 2x ; x + y/2 = 1 | sin² + cos² = 1에 넣어요.
Q The curve x² + y² = 10 at (1, 3) has gradient… | (1, 3)에서 기울기는? | −1/3 ; 1/3 ; −3 ; 3 | −x/y예요.
Q dA/dt = 6 and dA/dr = 12. Then dr/dt = … | dr/dt는? | 0.5 ; 72 ; 2 ; 18 | 6 ÷ 12예요.
Q Differentiate sin y with respect to x. | sin y를 x로 미분하면? | cos y dy/dx ; cos y ; −cos y ; cos x | 안쪽을 미분한 것을 곱해요.
Q For x = t², y = t³ − 3t, the tangent is horizontal when… | 접선이 가로인 때는? | t = ±1 ; t = 0 ; t = ±√3 ; t = 3 | 3t² − 3 = 0이에요.
`);
DM('t9', `
S 원판 하나부터 천천히 :: y = √x를 0에서 4까지 돌려요. x = 1에서 자르면 반지름 1인 원, x = 4에서 자르면 반지름 2인 원이에요. 자른 면의 넓이는 πy² = πx예요. ¶ 넓이가 x에 따라 0에서 4π까지 고르게 커지니, 모두 더하면 π∫₀⁴ x dx = 8π예요. ¶ 이렇게 <b>“자른 면의 넓이를 적분하면 부피”</b>라고 기억하면 공식을 잊어도 다시 만들 수 있어요.
S y축 둘레로 돌릴 때 :: 이번에는 가로로 썰어요. 원판의 반지름이 x이고 두께가 dy예요. [[V = π∫x² dy]] ¶ 그래서 식을 x² = …로 고치고, 구간도 <b>y의 값</b>으로 바꿔야 해요. y = x²을 y축 둘레로 0에서 9까지 돌리면 π∫₀⁹ y dy = 40.5π예요. ¶ 어느 축인지에 밑줄을 긋는 것부터 하세요. 식이 완전히 달라져요.
S 매개변수로 된 곡선 돌리기 :: x = t², y = 2t라면 y²도 dx도 t로 바꿔요. [[V = π∫y² {dx//dt} dt]] y² = 4t², dx/dt = 2t라서 π∫8t³ dt예요. ¶ 구간도 x가 아니라 t의 값이에요. 치환적분과 똑같은 규칙이에요.
E The region bounded by y = x², the y-axis and y = 4 is rotated about the y-axis. Find the volume. :: y축 둘레 :: V = π∫₀⁴ x² dy ~ 반지름이 x예요. ;; = π∫₀⁴ y dy ~ x² = y를 넣어요. ;; = π[½y²]₀⁴ = 8π ~ 답은 π로 남겨요.
E Show that rotating y = {r//h}x from x = 0 to x = h gives the volume of a cone. :: 원뿔 공식 만들기 :: V = π∫₀^(h) {r²//h²}x² dx ~ 먼저 제곱해요. ;; = π{r²//h²} × {h³//3} ~ x²을 적분하면 x³/3이에요. ;; = {1//3}πr²h ~ 외우던 공식이 나왔어요.
M y축 둘레로 돌리는데 구간에 x값을 쓰는 실수.
T π는 적분 밖으로 먼저 꺼내 두세요. 끝에 빠뜨리는 일이 없어요.
T 두 곡선 사이라면 어느 쪽이 바깥인지 구간 안의 값 하나를 넣어 확인하고 쓰세요.
W cross-section=자른 면, 단면; cylinder=원기둥; cone=원뿔; sphere=구; solid=입체; rotate through 2π=한 바퀴 돌리다; bounded by=~로 둘러싸인
Q The region under y = 3 from x = 0 to 5 is rotated about the x-axis. The volume is… | 부피는? | 45π ; 15π ; 9π ; 75π | 반지름 3, 높이 5인 원기둥이에요.
Q For rotation about the y-axis with y = x³, x² equals… | x²을 y로 쓰면? | y^(2/3) ; y^(3/2) ; y⁶ ; y² | x = y^(1/3)의 제곱이에요.
Q The volume when y = 1/x is rotated from x = 1 to 2 is… | 부피는? | π/2 ; π ln 2 ; 2π ; 3π/2 | π∫x⁻² dx = π(1 − ½)이에요.
Q Which mistake gives the wrong volume? | 틀린 방법은? | integrating y and then squaring the result ; squaring y before integrating ; taking π outside ; using the correct limits | 제곱이 먼저예요.
Q The outer curve is y = 4 and the inner is y = x. The integrand is… | 적분할 것은? | 16 − x² ; (4 − x)² ; 4 − x ; x² − 16 | 큰 원에서 작은 원을 빼요.
`);
DM('t10', `
S 처음부터 끝까지 한 문제 :: {dy//dx} = xy, x = 0일 때 y = 3을 풀어요. ¶ ① 모으기: {1//y} dy = x dx ② 적분: ln|y| = ½x² + c ③ 조건을 지금 넣기: ln 3 = c ④ ln y = ½x² + ln 3 ⑤ y = 3e^(½x²). ¶ 조건은 <b>적분하자마자</b> 넣는 것이 가장 쉬워요. y로 정리한 뒤에 넣으면 e나 루트가 섞여서 실수가 늘어요. 마지막에 미분해서 원래 식이 되는지 확인하면 완벽해요.
S 어떤 식이 갈라질까 :: 오른쪽이 “x만 있는 것 × y만 있는 것”으로 쓰이면 갈라져요. xy, x/y, e^(x + y) = eˣeʸ, y cos x는 되고, x + y는 안 돼요. ¶ x + xy는 x(1 + y)로 묶으면 돼요. <b>먼저 묶어 보는 것</b>이 요령이에요. ¶ {1//y(y − 1)}처럼 분모가 곱이면 부분분수가 필요해요. 이 단원이 부분분수, ln, 치환적분을 모두 불러 모으는 까닭이에요.
S 식을 세우는 문제 :: 물탱크에서 물이 √h에 비례하는 속도로 새요. dh/dt = −k√h예요. ¶ 갈라서 h^(−½) dh = −k dt, 적분하면 2√h = −kt + c. 처음 높이 4면 c = 4, 10분 뒤 1이면 2 = −10k + 4라서 k = 0.2. 비는 때는 0 = −0.2t + 4, t = 20분이에요. ¶ 조건이 두 개면 하나는 c, 하나는 k를 정해요. <b>모르는 것의 수만큼 조건이 필요해요</b>.
E Solve {dy//dx} = y cos x given that y = 2 when x = 0. :: 갈라서 풀기 :: ∫{1//y} dy = ∫cos x dx ~ y는 왼쪽, x는 오른쪽. ;; ln y = sin x + c; ln 2 = 0 + c ~ 조건을 바로 넣어요. ;; ln y = sin x + ln 2, so y = 2e^(sin x) ~ e를 씌워요.
E The rate of cooling of a body is proportional to the difference between its temperature T and 15 °C. Form a differential equation and find its general solution. :: 말에서 식으로 :: {dT//dt} = −k(T − 15) ~ 식으니까 마이너스예요. ;; ln(T − 15) = −kt + c ~ T − 15로 나눠 적분해요. ;; T = 15 + Ae^(−kt) ~ 앞 단원의 모델이 여기서 나온 거예요.
M ln y = 2x + c를 y = e^(2x) + c로 고치는 실수. e^(2x + c) = Ae^(2x)예요.
T “Form a differential equation”에서는 비례상수 k가 양수인지, 줄어들면 마이너스를 붙였는지 한 줄로 밝히세요.
T 해를 구한 뒤 t가 커질 때 어떻게 되는지 물으면, 극한값과 그 뜻을 상황의 말로 쓰세요.
W form an equation=식을 세우다; constant of integration=적분상수; constant of proportionality=비례상수; explicit solution=y로 정리한 해; boundary condition=경계 조건; verify=확인하다; order=계수 (몇 번 미분했나)
Q Which equation can be separated? | 갈라지는 식은? | dy/dx = x + xy ; dy/dx = x + y ; dy/dx = sin(x + y) ; dy/dx = x² + y² | x(1 + y)로 묶여요.
Q After integrating, the constant is best found… | 상수는 언제 구하는 것이 좋을까? | straight after integrating ; before separating ; after drawing the graph ; it can be ignored | 식이 간단할 때 넣어요.
Q ln y = 3x + ln 5 gives… | y로 정리하면? | y = 5e^(3x) ; y = e^(3x) + 5 ; y = 3x + 5 ; y = 15eˣ | 더한 로그는 곱이 돼요.
Q The number of conditions needed to find both k and c is… | k와 c를 모두 구하려면 조건이 몇 개? | two ; one ; three ; none | 모르는 것이 둘이에요.
Q “y decreases at a rate proportional to √y” is… | 식으로 쓰면? | dy/dt = −k√y ; dy/dt = k√y ; y = −k√t ; dy/dt = −√(ky²) | 줄어드니 마이너스예요.
`);
DM('t11', `
S 두 직선이 만날까 :: 직선 r = (1, 2, 0) + s(1, 1, 2)와 r = (4, 1, 3) + t(−1, 2, 1)이 만나는지 봐요. 좌표를 같다고 놓으면 식이 세 개, 모르는 것은 s와 t 둘이에요. ¶ 두 식으로 s, t를 구하고 <b>남은 셋째 식에 넣어 맞는지</b> 확인해요. 맞으면 만나고, 안 맞으면 안 만나요. ¶ 안 만나는데 방향도 나란하지 않으면 꼬인 위치(skew)예요. 고가도로와 그 아래 길처럼요. 평면에서는 없던 일이에요.
S 내적은 왜 각을 알려 줄까 :: a · b는 “b가 a 방향으로 얼마나 가 있나 × |a|”예요. 같은 방향이면 가장 크고, 수직이면 0, 반대면 음수예요. ¶ 그래서 부호만 봐도 예각인지 둔각인지 알아요. 값을 크기로 나누면 cos θ가 돼요. ¶ 삼각형의 각 B를 구할 때는 <b>B에서 나가는</b> 두 벡터 BA와 BC를 써야 해요. AB와 BC를 쓰면 바깥각이 나와요.
S 점을 나누는 위치 :: AB를 2 : 1로 나누는 점 P는 A에서 3분의 2만큼 간 곳이에요. OP = a + {2//3}(b − a) = {a + 2b//3} ¶ 세 점이 한 직선 위에 있는지 보려면 AB와 AC가 서로 몇 배인지 확인하고, “A를 함께 지난다”고 써요. 나란한 것만으로는 부족하고 공통점이 있어야 해요.
E Determine whether the lines r = (1, 2, 0) + s(1, 1, 2) and r = (3, 1, 1) + t(1, −2, −3) intersect. :: 만나는지 확인하기 :: 1 + s = 3 + t and 2 + s = 1 − 2t ~ 첫째와 둘째 좌표예요. ;; s = 1, t = −1 ~ 두 식을 풀어요. ;; third: 2s = 2 and 1 − 3t = 4, not equal, so they do not intersect ~ 셋째 좌표가 안 맞으면 만나지 않아요. 방향도 나란하지 않으니 꼬인 위치예요.
E A(1, 0, 2), B(3, 1, 4), C(2, 3, 2). Find the angle ABC. :: 꼭짓점에서 나가기 :: BA = (−2, −1, −2), BC = (−1, 2, −2) ~ B에서 시작하는 두 벡터예요. ;; BA · BC = 2 − 2 + 4 = 4; |BA| = 3, |BC| = 3 ~ 내적과 크기. ;; cos B = {4//9}, B = 63.6° ~ 크기의 곱으로 나눠요.
M 각 ABC를 구하는데 AB · BC를 쓰는 실수. 두 벡터가 모두 B에서 나가야 해요.
T 만나는지 묻는 문제는 셋째 좌표를 확인하는 줄이 점수예요. “Check in the third component”라고 쓰세요.
T 벡터는 답에서도 벡터로 쓰세요. 손으로 쓸 때는 밑줄을 그어 숫자와 구별해요.
W collinear=한 직선 위에 있는; skew=꼬인 위치의; intersect=만나다; ratio=비; vector equation of a line=직선의 벡터 방정식; direction vector=방향벡터; component=성분
Q a · b is negative. The angle between a and b is… | 내적이 음수면 각은? | obtuse ; acute ; 90° ; 0° | cos이 음수예요.
Q Two lines in 3D are not parallel and do not meet. They are… | 이런 두 직선은? | skew ; perpendicular ; identical ; collinear | 꼬인 위치예요.
Q The midpoint of AB has position vector… | 중점의 위치벡터는? | ½(a + b) ; ½(b − a) ; a + b ; b − a | 두 위치의 가운데예요.
Q The vectors (2, k, 1) and (3, −2, 4) are perpendicular. k = … | 수직이면 k는? | 5 ; −5 ; 10 ; 2 | 6 − 2k + 4 = 0이에요.
Q To find angle PQR, use the vectors… | 각 PQR에 쓸 벡터는? | QP and QR ; PQ and QR ; PR and QR ; PQ and PR | Q에서 나가야 해요.
`);
DM('t12', `
S 공식은 그래프에서 나온다 :: 속도–시간 그래프가 직선이라고 해요. 기울기가 a니까 v = u + at예요. 아래 넓이는 사다리꼴이라 s = ½(u + v)t예요. ¶ 앞의 식을 뒤에 넣으면 s = ut + ½at², t를 없애면 v² = u² + 2as가 나와요. ¶ 네 식이 모두 <b>그래프 한 장</b>에서 나온 거라, 가속도가 일정하지 않으면(직선이 아니면) 하나도 쓸 수 없어요.
S 두 번 지나는 높이 :: 위로 던진 공이 10 m 높이를 지나는 때를 물으면 s = ut + ½at²이 이차방정식이 되어 답이 두 개예요. 하나는 올라갈 때, 하나는 내려올 때예요. ¶ 둘 다 맞는 답이니 버리지 마세요. 두 때의 차이가 그 높이보다 위에 있던 시간이에요. ¶ 같은 높이에서는 올라갈 때와 내려올 때의 속력이 같아요. 방향만 반대예요.
S 두 물체가 만나는 문제 :: 경찰차가 2초 늦게 출발하면 시간을 t와 t − 2로 써요. 만난다는 것은 <b>위치가 같다</b>는 뜻이라 두 s를 같다고 놓아요. ¶ 속도가 같은 순간은 “가장 멀리 떨어진 때”예요. 그 뒤로 뒤차가 더 빨라져서 따라잡기 시작하니까요. ¶ 그래프를 그리면 두 넓이가 같아지는 때가 만나는 때예요.
E A ball is thrown up at 20 m/s from the ground. For how long is it above 15 m? (g = 10 m/s²) :: 높이보다 위에 있던 시간 :: 15 = 20t − 5t² ~ 위를 +로 하면 a = −10이에요. ;; t² − 4t + 3 = 0, so t = 1 or 3 ~ 올라갈 때와 내려올 때예요. ;; 3 − 1 = 2 seconds ~ 두 때의 차이예요.
E A car passes a police car at a constant 30 m/s. The police car starts from rest at that moment and accelerates at 4 m/s². When does it catch the car? :: 따라잡기 :: car: s = 30t; police: s = 2t² ~ 하나는 등속, 하나는 등가속도예요. ;; 2t² = 30t ~ 위치가 같을 때 만나요. ;; t = 15 s (t = 0 is the start) ~ t = 0은 처음 지나친 때예요.
M 위로 던진 공에 a = +9.8을 넣는 실수. 위를 +로 정했으면 −9.8이에요.
T 풀이를 시작할 때 화살표와 함께 “upwards positive”라고 쓰세요. 부호가 모두 거기에 달려 있어요.
T s, u, v, a, t를 세로로 적고 모르는 것에 ?를 쓰면 어느 식을 쓸지 바로 보여요.
W constant acceleration=일정한 가속도; uniform motion=등속 운동; vertical motion=수직 운동; distance travelled=움직인 거리; average speed=평균 속력; model as a particle=점으로 보다; negligible=무시할 만한
Q The area under a velocity–time graph is… | 속도–시간 그래프 아래의 넓이는? | displacement ; acceleration ; speed ; time | 속도 × 시간이에요.
Q Two objects meet when they have the same… | 두 물체가 만나는 조건은? | displacement from the same point ; speed ; acceleration ; mass | 위치가 같아야 해요.
Q u = 5, a = 3, t = 4. The displacement is… | 변위는? | 44 m ; 17 m ; 32 m ; 68 m | 20 + ½ × 3 × 16이에요.
Q A stone falls from rest for 3 s (g = 9.8). Its speed is… | 3초 떨어진 돌의 속력은? | 29.4 m/s ; 44.1 m/s ; 9.8 m/s ; 14.7 m/s | v = gt예요.
Q Displacement can be zero when distance is not because… | 변위가 0이어도 거리가 0이 아닌 까닭은? | the object may return to its start ; time is zero ; acceleration is zero ; speed is negative | 갔다가 돌아온 경우예요.
`);
DM('t13', `
S 어느 쪽으로 갈지 사다리로 그리기 :: 위에서부터 s, v, a를 세로로 써요. 내려가면 미분, 올라가면 적분이에요. ¶ 올라갈 때마다 + c가 생기고, 그것을 정할 조건이 필요해요. “t = 0에서 정지”는 v = 0, “원점에서 출발”은 s = 0이에요. ¶ 가속도에서 변위까지 가려면 적분을 두 번, 조건도 두 개가 필요해요.
S 움직인 거리를 정확히 :: v = 3t² − 12t + 9 = 3(t − 1)(t − 3)이면 t = 1과 3에서 멈춰요. 0에서 4초까지의 거리를 구하려면 0–1, 1–3, 3–4로 나눠요. ¶ s = t³ − 6t² + 9t에 넣으면 s(0) = 0, s(1) = 4, s(3) = 0, s(4) = 4예요. 거리는 4 + 4 + 4 = 12, 변위는 4예요. ¶ <b>멈춘 때의 위치를 모두 적고 이웃한 차이의 크기를 더하기</b>가 가장 안전해요.
S 가장 빠른 순간 :: 속도가 최대인 때는 dv/dt = 0, 곧 가속도가 0일 때예요. “최대 속도”라는 말이 보이면 a = 0을 떠올리세요. ¶ 구간이 정해져 있으면 <b>양 끝의 값도</b> 확인해야 해요. 끝에서 더 클 수 있어요. ¶ 속력은 크기라서, 음수 쪽으로 가장 멀리 간 때가 가장 빠른 때일 수도 있어요.
E A particle has v = 6t − t² m/s and starts at the origin. Find its displacement when it next comes to rest, and its maximum velocity. :: 멈출 때와 최대일 때 :: at rest: t = 6; s = 3t² − {t³//3} = 36 m ~ 적분하고 c = 0이에요. ;; a = 6 − 2t = 0, t = 3 ~ 가속도가 0일 때 최대예요. ;; v = 18 − 9 = 9 m/s ~ t = 3을 넣어요.
E r = (t² − 4t)i + (3t)j. Find the speed when t = 1 and the time when the particle moves parallel to j. :: 벡터로 움직이기 :: v = (2t − 4)i + 3j ~ 따로 미분해요. ;; t = 1: |v| = √(4 + 9) = 3.61 m/s ~ 속력은 크기예요. ;; 2t − 4 = 0, so t = 2 ~ j 방향이면 i 성분이 0이에요.
M 가속도를 적분하면서 처음 속도(+ c)를 빠뜨리는 실수.
T “distance”인지 “displacement”인지에 동그라미를 치세요. 풀이가 달라져요.
T 멈췄다고 할 때 방향이 바뀌는지는 앞뒤의 v 부호를 적어서 보이세요.
W integrate with respect to t=t로 적분하다; instantaneously at rest=순간 정지한; total distance=전체 거리; maximum velocity=최대 속도; change direction=방향을 바꾸다; origin=원점; vector function=벡터 함수
Q a = 12t² and v = 5 when t = 0. v = … | v는? | 4t³ + 5 ; 4t³ ; 24t + 5 ; 12t³ + 5 | 적분하고 처음 속도를 더해요.
Q The velocity is greatest when… | 속도가 최대인 때는? | acceleration is zero ; displacement is zero ; time is zero ; velocity is zero | dv/dt = 0이에요.
Q s(0) = 0, s(2) = 8, s(5) = −1, and the particle turns only at t = 2. The distance in 5 s is… | 5초 동안의 거리는? | 17 ; −1 ; 9 ; 7 | 8 + 9예요.
Q v = 3i − 4j. The speed is… | 속력은? | 5 ; −1 ; 7 ; 1 | √(9 + 16)이에요.
Q To go from acceleration to displacement you must… | 가속도에서 변위로 가려면? | integrate twice ; differentiate twice ; integrate once ; divide by t | 조건도 두 개가 필요해요.
`);
DM('t14', `
S 안쪽 변환이 거꾸로인 까닭 :: y = (x − 2)²에 x = 2를 넣어야 원래 x = 0일 때의 값이 나와요. 원래 0에 있던 꼭짓점이 2로 간 거예요. ¶ 표로 보면 더 확실해요. f(0) = 0, f(1) = 1이던 것이 새 그래프에서는 x = 2에서 0, x = 3에서 1이에요. <b>모든 값이 2만큼 늦게 나와요</b>. ¶ f(3x)도 같아요. x = 1에서 이미 f(3)의 값이 나오니 세 배 빨라지고, 가로는 3분의 1이 돼요.
S 점 하나씩 옮기면 틀리지 않는다 :: y = −2f(x − 1) + 3은 무엇을 먼저 할지 헷갈려요. 점의 좌표로 하면 쉬워요. ¶ x는 안쪽 식을 풀어요. x − 1 = (원래 x)니까 새 x = 원래 x + 1. y는 식에 그대로 넣어요. 새 y = −2 × (원래 y) + 3. ¶ 꼭짓점, 절편, 점근선처럼 중요한 점만 이렇게 옮기고 부드럽게 이으면 돼요.
S 뒤집기 두 가지와 대칭 :: −f(x)는 위아래로, f(−x)는 좌우로 뒤집혀요. 좌우로 뒤집어도 그대로면 짝함수(x², cos x), 원점 둘레로 반 바퀴 돌려도 그대로면 홀함수(x³, sin x)예요. ¶ 역함수 y = f⁻¹(x)는 y = x에 비춘 그림이에요. 점 (2, 5)가 (5, 2)로 가요. 가로 점근선이 세로 점근선으로 바뀌는 것도 여기서 나와요.
E Describe the transformations that map y = sin x onto y = 3 sin(2x) + 1. :: 차례로 설명하기 :: stretch parallel to the x-axis, scale factor ½ ~ 안쪽의 2는 가로를 반으로. ;; stretch parallel to the y-axis, scale factor 3 ~ 바깥의 3. ;; translation by 1 unit upwards ~ 더하기는 마지막이에요.
E y = f(x) has a maximum at (3, 5) and crosses the x-axis at (1, 0). Find the images of these points on y = f(−x) and y = 5 − f(x). :: 점으로 옮기기 :: f(−x): (−3, 5) and (−1, 0) ~ x의 부호만 바꿔요. ;; 5 − f(x): (3, 0) and (1, 5) ~ y 자리에 5 − y를 넣어요. ;; the maximum becomes a minimum ~ 위아래가 뒤집혔어요.
M 변환을 “moves”나 “gets bigger”로 쓰는 실수. translation, stretch, reflection이라는 이름을 써야 해요.
T stretch는 방향과 배율을 둘 다 쓰세요. “a stretch, scale factor 3, parallel to the y-axis”가 완전한 답이에요.
T 그린 뒤에는 옮긴 점의 좌표와 새 점근선의 식을 꼭 적으세요.
W even function / odd function=짝함수 / 홀함수; inverse function=역함수; map onto=~로 옮기다; parallel to the x-axis=x축 방향으로; vector (a, b)=평행이동 벡터; combined transformation=이어진 변환; invariant=변하지 않는
Q y = f(x) passes through (6, 2). y = f(2x) passes through… | f(2x)가 지나는 점은? | (3, 2) ; (12, 2) ; (6, 4) ; (6, 1) | 2x = 6이에요.
Q Which function is even? | 짝함수는? | cos x ; sin x ; x³ ; eˣ | 좌우 대칭이에요.
Q y = eˣ is translated 2 units down. The asymptote is… | 새 점근선은? | y = −2 ; y = 0 ; x = −2 ; y = 2 | 점근선도 함께 내려가요.
Q An invertible function has the point (2, 5) on its graph. Which point must lie on its inverse graph? | 일대일 대응인 함수의 그래프 위에 (2, 5)가 있어요. 역함수 그래프 위의 점은? | (5, 2) ; (−5, 2) ; (5, −2) ; (−2, −5) | f(2) = 5이면 f⁻¹(5) = 2예요. 역함수에서는 입력과 출력의 자리가 바뀌어요.
Q For y = 2f(x) − 3, the point (1, 4) moves to… | (1, 4)는 어디로? | (1, 5) ; (2, 1) ; (1, 2) ; (−2, 8) | 2 × 4 − 3이에요.
`);
DM('t15', `
S 실험 자료로 처음부터 :: x = 1, 2, 4, 8일 때 y = 3, 8.5, 24, 68이에요. log₁₀을 씌우면 log x = 0, 0.30, 0.60, 0.90이고 log y = 0.48, 0.93, 1.38, 1.83이에요. ¶ log x가 0.30 늘 때마다 log y가 0.45씩 늘어요. 기울기가 일정하니 직선이고, n = 0.45 ÷ 0.30 = 1.5예요. ¶ 절편은 0.48이라 a = 10^(0.48) = 3. 그래서 y = 3x^(1.5)예요. x = 1을 넣으면 y = a라는 것도 확인에 좋아요.
S 두 그래프를 가르는 법 :: 거듭제곱(y = axⁿ)인지 지수(y = kbˣ)인지 모르면 <b>둘 다 그려 보고 더 곧은 쪽</b>을 골라요. ¶ 숫자로도 알 수 있어요. x를 두 배 할 때마다 y가 일정한 배가 되면 거듭제곱, x를 1씩 늘릴 때마다 y가 일정한 배가 되면 지수예요. ¶ 그래서 별의 거리와 도는 시간은 log–log, 세균의 수는 semi-log 그래프에서 직선이 돼요.
S 최적선에서 읽는 요령 :: 기울기는 <b>자료점이 아니라 직선 위의 먼 두 점</b>으로 구해요. 자료점은 직선에서 조금 벗어나 있으니까요. ¶ 축이 0에서 시작하지 않으면 절편을 눈으로 읽을 수 없어요. 직선 위의 한 점과 기울기를 Y = mX + c에 넣어 c를 구해요. ¶ 한 점만 크게 벗어나면 잰 것이 잘못됐을 수 있으니 다시 재 보라고 써요.
E The line of log₁₀ y against x passes through (0, 1.2) and (5, 2.7). Find k and b in y = kbˣ. :: 지수 모델 찾기 :: gradient = (2.7 − 1.2) ÷ 5 = 0.3 = log₁₀ b ~ 기울기가 log b예요. ;; b = 10^(0.3) = 2.00 ~ 되돌려요. ;; k = 10^(1.2) = 15.8 ~ 절편도 되돌려요.
E T and L are connected by T = aLⁿ. When L = 1, T = 2.0 and when L = 4, T = 4.0. Find a and n. :: 두 점으로 정하기 :: L = 1: a = 2.0 ~ 1은 몇 제곱해도 1이에요. ;; 4 = 2 × 4ⁿ, so 4ⁿ = 2 ~ 둘째 값을 넣어요. ;; n = ½, so T = 2√L ~ 진자의 법칙과 같은 모양이에요.
M log y = n log x + a로 쓰는 실수. 절편은 a가 아니라 log a예요.
T 어떤 그래프를 그릴지 물으면 가로와 세로에 무엇을 놓는지, 기울기와 절편이 무엇인지 네 가지를 모두 쓰세요.
T 자료 밖의 값을 예측했다면 extrapolation이라 믿기 어렵다고 한마디 붙이세요.
W logarithmic scale=로그 눈금; semi-log graph=한쪽만 로그인 그래프; plot=점을 찍다; anomalous point=튀는 점; transform the data=자료를 바꾸다; relationship=관계; estimate a and n=a와 n을 어림하다
Q If doubling x always multiplies y by 8, then n in y = axⁿ is… | x가 두 배일 때 y가 8배면 n은? | 3 ; 4 ; 8 ; 2 | 2ⁿ = 8이에요.
Q When x increases by 1, y is always multiplied by 1.5. The model is… | 알맞은 모델은? | y = k × 1.5ˣ ; y = ax^(1.5) ; y = 1.5x + k ; y = k + x | 일정하게 더할 때 일정하게 곱해지면 지수예요.
Q ln y = 0.4x + 2. When x = 0, y = … | x = 0일 때 y는? | e² ; 2 ; 0.4 ; 10² | ln이라 e로 되돌려요.
Q The gradient should be found using… | 기울기는 무엇으로 구할까? | two points far apart on the line of best fit ; the first two data points ; the axes ; any single point | 멀수록 읽는 오차가 작아져요.
Q Taking logs of y = 5x² gives log y = … | 로그를 씌우면? | 2 log x + log 5 ; 2 log x + 5 ; log 10x ; 5 log 2x | 곱은 더하기, 지수는 앞으로.
`);
DM('t16', `
S f와 f′과 f″을 세 줄로 :: 같은 x에 세 그래프를 위아래로 놓아 봐요. f가 오르막이면 f′은 축 위, 꼭대기면 f′이 축을 위에서 아래로 지나고, 내리막이면 축 아래예요. ¶ f′이 내려가고 있으면 f″은 음수, f는 우산 모양이에요. f′이 가장 낮은 곳에서 f″ = 0, 거기가 <b>변곡점</b>이에요. ¶ 차를 운전한다면 f는 위치, f′은 속도, f″은 페달이에요. 브레이크를 밟기 시작해도 차는 아직 앞으로 가요.
S 점근선이 있는 그래프 :: y = {x//x − 2}는 x = 2에서 분모가 0이라 세로 점근선이에요. x가 아주 커지면 위아래가 거의 같아져서 y = 1이 가로 점근선이에요. ¶ 점근선 양옆에서 위로 가는지 아래로 가는지는 가까운 값을 넣어 봐요. x = 2.1이면 21, x = 1.9면 −19예요. 그래서 오른쪽은 위로, 왼쪽은 아래로 가요. ¶ 이 부호 확인을 하면 그래프의 네 귀퉁이가 저절로 정해져요.
S 변곡점의 조건 :: f″ = 0이라고 모두 변곡점은 아니에요. y = x⁴은 x = 0에서 f″ = 0이지만 그릇 모양 그대로예요. <b>양옆에서 f″의 부호가 바뀌어야</b> 해요. ¶ 변곡점에서 기울기가 0일 필요도 없어요. y = x³ + x는 원점에서 휘는 방향이 바뀌지만 계속 올라가고 있어요. ¶ 경제에서는 한계비용이 줄다가 늘기 시작하는 곳이 총비용 곡선의 변곡점이에요.
E Find the range of x for which y = x³ − 3x² − 9x is decreasing. :: 내리막 구간 :: {dy//dx} = 3x² − 6x − 9 ~ 기울기를 구해요. ;; 3(x − 3)(x + 1) &lt; 0 ~ 내리막은 음수예요. ;; −1 &lt; x &lt; 3 ~ 그릇 모양의 아래쪽이라 사이예요.
E Sketch y = {x + 1//x − 3}, showing asymptotes and intercepts. :: 분수함수 그리기 :: vertical asymptote x = 3; horizontal asymptote y = 1 ~ 분모 0, 그리고 x가 아주 클 때예요. ;; intercepts: (−1, 0) and (0, −{1//3}) ~ y = 0, x = 0을 넣어요. ;; near x = 3: +∞ on the right, −∞ on the left ~ 3.1과 2.9를 넣어 봐요.
M 점근선을 그리지 않고 곡선만 그리는 실수. 점근선을 점선으로 먼저 긋고 식을 적어요.
T 정류점의 종류를 정할 때 쓴 방법(f″의 값이나 양옆의 부호)을 숫자로 남기세요. 결론만 쓰면 점수가 없어요.
T 스케치에는 자를 쓰지 않아도 되지만 좌표, 점근선의 식, 끝의 방향은 반드시 써야 해요.
W point of inflexion=변곡점 (영국식 철자); concave up / concave down=아래로 볼록 / 위로 볼록; vertical asymptote=세로 점근선; horizontal asymptote=가로 점근선; sign change=부호 변화; gradient function=도함수; local maximum=극대
Q y = x⁴ at x = 0 has… | x = 0에서? | a minimum, not a point of inflection ; a point of inflection ; a maximum ; an asymptote | 부호가 안 바뀌어요.
Q The horizontal asymptote of y = (3x + 1)/(x − 2) is… | 가로 점근선은? | y = 3 ; y = 2 ; y = 0 ; x = 2 | 가장 높은 차수의 계수의 비예요.
Q f″(x) changes from negative to positive at x = 4. At x = 4 there is… | x = 4에는? | a point of inflection ; a maximum ; a vertical asymptote ; a root | 휘는 방향이 바뀌어요.
Q When f is decreasing, the graph of f′ is… | f가 줄어들 때 f′은? | below the x-axis ; above the x-axis ; increasing ; a straight line | 기울기가 음수예요.
Q The gradient of a curve is smallest where… | 기울기가 가장 작은 곳은? | f″(x) = 0 and changes from − to + ; f(x) = 0 ; f′(x) = 0 always ; x = 0 | f′의 최솟값이에요.
`);
DM('t17', `
S 표를 채우는 연습 :: 20 m/s로 30° 위로 던져요. <b>가로</b>: u = 20 cos 30° = 17.3, a = 0. <b>세로</b>: u = 20 sin 30° = 10, a = −9.8. ¶ 두 줄을 잇는 것은 시간 t뿐이에요. 세로 줄에서 t를 구해 가로 줄에 넣거나, 가로 줄에서 구해 세로에 넣어요. ¶ 어느 쪽에서 시작할지는 <b>무엇을 알고 있나</b>로 정해요. 높이를 알면 세로, 벽까지의 거리를 알면 가로에서 시작해요.
S 부딪힐 때의 빠르기와 방향 :: 바닥에 닿는 속도는 가로와 세로를 합친 화살표예요. 크기는 √(v_(x)² + v_(y)²), 방향은 tan θ = v_(y)/v_(x)예요. ¶ 가로 속도는 처음부터 끝까지 그대로라는 것을 잊지 마세요. 세로만 v = u + at로 구해요. ¶ 같은 높이로 돌아왔다면 처음과 같은 빠르기, 아래로 같은 각이에요.
S 날아간 길의 식 :: x = ut cos θ에서 t = {x//u cos θ}를 꺼내 세로 식에 넣으면 [[y = x tan θ − {gx²//2u² cos²θ}]] x의 이차식이라 포물선이에요. ¶ 이 식 하나로 “10 m 앞의 3 m 벽을 넘을까?”를 바로 알 수 있어요. x = 10을 넣은 y가 3보다 큰지 보면 돼요. ¶ 실제로는 공기 저항 때문에 더 낮고 더 가깝게 떨어져요. 모델의 한계를 물으면 공기 저항, 공의 회전, 바람 가운데 둘을 쓰세요.
E A ball is kicked at 18 m/s at 35° towards a wall 20 m away and 3 m high. Does it clear the wall? (g = 9.8) :: 벽을 넘을까 :: t = 20 ÷ (18 cos 35°) = 1.356 s ~ 가로 거리를 아니까 가로부터예요. ;; y = 18 sin 35° × 1.356 − 4.9 × 1.356² = 4.99 m ~ 그때의 높이예요. ;; 4.99 &gt; 3, so it clears the wall ~ 비교하는 문장까지 써요.
E A stone is thrown horizontally at 15 m/s from a height of 20 m. Find its speed on hitting the ground. (g = 9.8) :: 바닥에 닿는 빠르기 :: vertical: v² = 0 + 2 × 9.8 × 20 = 392 ~ 세로는 정지에서 떨어지는 것과 같아요. ;; horizontal: 15 m/s (unchanged) ~ 가로는 그대로예요. ;; speed = √(392 + 225) = 24.8 m/s ~ 두 성분을 합쳐요.
M 던진 높이와 떨어진 높이가 다른데 시간을 두 배로 셈하는 실수. 높이가 같을 때만 오르내리는 시간이 같아요.
T 문제를 읽자마자 가로와 세로 두 칸의 표를 그리세요. 표만 맞아도 방법 점수가 시작돼요.
T 가정을 물으면 “The ball is modelled as a particle with no air resistance.”처럼 두 가지를 한 문장에 쓰세요.
W angle of projection=던진 각; air resistance=공기 저항; symmetrical path=대칭인 길; clear the wall=벽을 넘다; impact speed=부딪히는 속력; launch=쏘아 올리다; vertical motion=수직 방향 운동
Q The only quantity shared by horizontal and vertical motion is… | 가로와 세로가 함께 쓰는 것은? | time ; velocity ; acceleration ; displacement | t로 두 줄을 이어요.
Q v_(x) = 12 and v_(y) = −5. The speed is… | 속력은? | 13 ; 7 ; 17 ; −60 | 5, 12, 13이에요.
Q On level ground, angles of 30° and 60° give… | 30°와 60°로 던지면? | the same range ; the same height ; the same time ; different ranges | 합이 90°인 두 각은 도달 거리가 같아요.
Q In reality the range is shorter than predicted because of… | 실제로 더 가깝게 떨어지는 까닭은? | air resistance ; gravity being zero ; the mass being zero ; a constant horizontal velocity | 모델에서 무시한 것이에요.
Q A ball is thrown at 10 m/s at 53.1° (sin = 0.8). The time to the highest point is about… (g = 10) | 가장 높은 곳까지 걸리는 시간은? | 0.8 s ; 1.6 s ; 0.6 s ; 8 s | 세로 속도 8을 10으로 나눠요.
`);

;
// IEN_SAFE8_V1
/* Further Maths를 앱만 보고도 이해할 수 있게 채운다. 형식은 deeptech.js의 DM */
DM('x1', `
S 합 증명을 한 줄씩 따라가기 :: 1² + 2² + … + n² = {1//6}n(n + 1)(2n + 1)을 증명해요. ¶ ① n = 1: 왼쪽 1, 오른쪽 {1//6} × 1 × 2 × 3 = 1. 맞아요. ② n = k일 때 맞다고 해요. ③ k + 1까지의 합은 {1//6}k(k + 1)(2k + 1) + (k + 1)²이에요. ¶ 여기서 전개하지 말고 <b>{1//6}(k + 1)을 묶어요</b>. 남는 것은 k(2k + 1) + 6(k + 1) = 2k² + 7k + 6 = (k + 2)(2k + 3)이에요. ¶ {1//6}(k + 1)(k + 2)(2k + 3)은 공식에 k + 1을 넣은 모양과 똑같아요. 도착했어요.
S 나누어떨어짐은 이렇게 :: 7ⁿ − 1이 6으로 나누어떨어진다는 것을 보여요. n = k일 때 7^(k) − 1 = 6m이라고 하면 7^(k) = 6m + 1이에요. ¶ 7^(k + 1) − 1 = 7 × 7^(k) − 1 = 7(6m + 1) − 1 = 42m + 6 = 6(7m + 1). 6의 배수가 나왔어요. ¶ 요령은 <b>가정에서 7^(k)을 꺼내 넣는 것</b>이에요. m이 정수라는 말도 한 번 써 주세요.
S 행렬과 부등식의 귀납법 :: 행렬의 거듭제곱이면 M^(k + 1) = M^(k) × M이라고 쓰고 가정한 행렬을 곱하면 돼요. 한 번 곱해서 k 자리에 k + 1이 나오는지 보세요. ¶ 부등식 2ⁿ &gt; n (n ≥ 1)이면 2^(k + 1) = 2 × 2^(k) &gt; 2k = k + k ≥ k + 1. 마지막에 k ≥ 1을 썼어요. ¶ 부등식에서는 등호가 아니라 “이것보다 크고, 그것은 또 이것보다 크거나 같다”로 이어 가요.
E Prove by induction that 5ⁿ + 3 is divisible by 4 for n ≥ 1. :: 나누어떨어짐 :: n = 1: 5 + 3 = 8 = 4 × 2, true ~ 첫 도미노예요. ;; assume 5^(k) + 3 = 4m; then 5^(k + 1) + 3 = 5(4m − 3) + 3 ~ 5^(k) = 4m − 3을 넣어요. ;; = 20m − 12 = 4(5m − 3), so true for k + 1. By induction, true for all n ≥ 1. ~ 결론 문장까지 써요.
E Prove by contradiction that there is no largest even number. :: 귀류법 :: Suppose there is a largest even number N. ~ 반대로 가정해요. ;; N + 2 is even and N + 2 &gt; N. ~ 더 큰 짝수를 만들어요. ;; This contradicts the assumption, so there is no largest even number. ~ 모순을 밝히고 맺어요.
M ③단계에서 가정을 한 번도 안 쓰는 실수. 안 썼다면 귀납법이 아니에요.
T 마지막 문장을 통째로 외우세요. “If true for n = k, then true for n = k + 1. Since true for n = 1, by induction it is true for all positive integers n.”
T 도착할 식(k + 1을 넣은 것)을 답안 옆에 먼저 적고 그쪽으로 묶어 가세요.
W inductive step=귀납 단계; hypothesis=가정; contradiction=모순; positive integer=양의 정수; multiple of=~의 배수; conclusion=결론; if and only if=필요충분
Q In proving 6ⁿ − 1 is divisible by 5, assuming 6^(k) − 1 = 5m gives 6^(k) = … | 6^(k)는? | 5m + 1 ; 5m − 1 ; 5m ; m + 5 | 1을 옮겨요.
Q The sum to k + 1 terms equals the sum to k terms plus… | k + 1까지의 합은 k까지의 합에 무엇을 더할까? | the (k + 1)th term ; the kth term ; k ; 1 | 마지막 항 하나예요.
Q Which statement is proved best by contradiction? | 귀류법이 잘 맞는 것은? | √3 is irrational. ; 2 + 2 = 4. ; Σr = ½n(n + 1). ; 7 is a prime number. | “아니다”를 보이는 문제예요.
Q If the inductive step works but n = 1 is false, then… | 첫 단계가 틀렸다면? | the proof fails ; the statement is true ; start from k + 1 ; use a counterexample for k | 첫 도미노가 안 넘어져요.
Q A proof ends without a concluding sentence. The student will probably… | 결론 문장이 없으면? | lose a mark ; gain a mark ; need to restart ; lose no marks | 마지막 점수가 결론이에요.
`);
DM('x2', `
S 이차방정식의 허근을 처음부터 :: x² − 6x + 13 = 0에 근의 공식을 쓰면 x = {6 ± √(36 − 52)//2} = {6 ± √−16//2}이에요. √−16 = 4i니까 x = 3 ± 2i예요. ¶ 확인해 봐요. 합 6, 곱 9 + 4 = 13. 계수와 딱 맞아요. ¶ 완전제곱으로도 돼요. (x − 3)² = −4, x − 3 = ±2i. 그래프로는 포물선이 x축과 안 만나는 경우예요.
S 편각은 그림부터 :: −1 − √3 i를 봐요. 점 (−1, −√3)은 왼쪽 아래예요. 직각삼각형에서 tan = √3이라 작은 각은 π/3이에요. ¶ 왼쪽 아래니까 편각은 −(π − π/3) = −2π/3이에요. 계산기에 tan⁻¹(√3)을 넣으면 π/3이 나오는데, 그건 오른쪽 위의 각이에요. ¶ 편각은 <b>−π보다 크고 π보다 작거나 같게</b> 쓰는 것이 약속이에요(principal argument).
S 곱하면 돌고, 나누면 되돌고 :: 크기 2, 각 30°인 수에 크기 3, 각 40°인 수를 곱하면 크기 6, 각 70°예요. 나누면 크기는 나누고 각은 빼요. ¶ 그래서 복소수의 곱셈은 “돌리면서 늘리기”예요. i를 곱하면 90° 돌고, 1 + i를 곱하면 45° 돌면서 √2배가 돼요. ¶ 제곱근도 이렇게 찾아요. (a + bi)² = 3 + 4i로 놓고 실수부 a² − b² = 3, 허수부 2ab = 4를 풀면 a = 2, b = 1이에요.
E Find the square roots of 5 − 12i. :: 제곱근 구하기 :: a² − b² = 5, 2ab = −12 ~ (a + bi)²과 비교해요. ;; b = −{6//a}: a⁴ − 5a² − 36 = 0, (a² − 9)(a² + 4) = 0 ~ a는 실수라 a² = 9예요. ;; a = ±3: ±(3 − 2i) ~ b는 부호가 반대예요.
E z = 2 + 3i is a root of z³ + az² + bz − 26 = 0 with real a and b. Find the other roots. :: 켤레근 이용 :: 2 − 3i is also a root; quadratic z² − 4z + 13 ~ 합 4, 곱 13이에요. ;; (z² − 4z + 13)(z − c): −13c = −26, c = 2 ~ 상수항을 비교해요. ;; roots: 2 + 3i, 2 − 3i, 2 ~ a, b를 안 구해도 돼요.
M √−4 × √−9를 √36 = 6으로 쓰는 실수. 2i × 3i = −6이에요.
T 편각을 구할 때는 작은 그림을 답안에 남기세요. 어느 사분면인지 보여 주면 방법 점수가 생겨요.
T “real coefficients”라는 말이 보이면 켤레근을 쓰라는 신호예요. 그 까닭을 한 줄로 쓰세요.
W real part / imaginary part=실수부 / 허수부; principal argument=주편각; polar form=극형식; conjugate pair=켤레쌍; square root=제곱근; equate real and imaginary parts=실수부와 허수부를 비교하다; quadrant=사분면
Q The roots of x² + 9 = 0 are… | 두 근은? | ±3i ; ±3 ; 3i only ; ±9i | x² = −9예요.
Q |3 − 4i| = … | 크기는? | 5 ; −1 ; 7 ; 25 | √(9 + 16)이에요.
Q i⁴⁰ = … | i⁴⁰은? | 1 ; −1 ; i ; −i | 네 번마다 되돌아와요.
Q z has argument π/3 and w has argument π/4. arg(z/w) = … | 나누면 편각은? | π/12 ; 7π/12 ; 4/3 ; π/7 | 각은 빼요.
Q z + z* for z = a + bi is… | z와 켤레를 더하면? | 2a ; 2bi ; a² + b² ; 0 | 허수부가 지워져요.
`);
DM('x18', `
S 원의 식을 끝까지 유도하기 :: |z − 3 − 4i| = 2에 z = x + yi를 넣으면 |(x − 3) + (y − 4)i| = 2예요. 크기의 뜻대로 √((x − 3)² + (y − 4)²) = 2, 제곱하면 익숙한 원의 식이에요. ¶ |z − 1| = 2|z + 2|처럼 <b>배수가 붙으면</b> 직선이 아니라 원이에요. x, y로 바꾸고 양쪽을 제곱할 때 2도 제곱해서 4가 돼요. 정리한 다음 완전제곱으로 중심과 반지름을 찾아요.
S 두 조건을 함께 만족하는 점 :: |z − 2| ≤ 2이면서 0 ≤ arg z ≤ π/4인 영역은 원 안쪽이면서 두 반직선 사이예요. ¶ 그림을 따로 그린 다음 <b>겹치는 부분만</b> 칠해요. 경계선이 실선인지 점선인지, 원점이 들어가는지(arg 0은 정해지지 않아서 원점은 빠져요)까지 확인해요. ¶ 넓이를 물으면 부채꼴과 삼각형으로 나누면 돼요.
S 거리의 최대와 최소를 식 없이 :: 원 |z − 3 − 4i| = 2에서 |z|의 최댓값은 5 + 2 = 7, 최솟값은 5 − 2 = 3이에요. ¶ arg z의 최댓값은 원점에서 원에 <b>접선</b>을 그었을 때예요. 접선은 반지름과 수직이라 sin(각) = 2/5이고, 중심의 방향 tan⁻¹(4/3)에 더하거나 빼요. ¶ 계산을 시작하기 전에 그림에 거리를 적으면 절반은 끝나요.
E Show that |z − 6| = 2|z| represents a circle and find its centre and radius. :: 배수가 붙은 자취 :: (x − 6)² + y² = 4(x² + y²) ~ 2도 제곱해요. ;; 3x² + 3y² + 12x − 36 = 0, x² + y² + 4x − 12 = 0 ~ 정리하고 3으로 나눠요. ;; (x + 2)² + y² = 16: centre −2, radius 4 ~ 완전제곱이에요.
E Find the greatest value of arg z for points on |z − 5i| = 3. :: 접선으로 최대 편각 :: the centre is 5i, distance 5, on the imaginary axis (argument {π//2}) ~ 그림을 그려요. ;; sin α = {3//5}, α = 0.644 ~ 접선과 반지름이 수직이에요. ;; {π//2} + 0.644 = 2.21 rad ~ 왼쪽으로 더 돌아간 쪽이 최대예요.
M |z − a| = |z − b|를 원이라고 쓰는 실수. 두 점에서 거리가 같은 곳이라 수직이등분선이에요.
T 자취 그림에는 중심, 반지름, 축과 만나는 점을 숫자로 적으세요. 모양만 그리면 점수가 모자라요.
T arg(z − a) = θ는 a에서 시작하는 반직선이고 a는 빈 동그라미예요. 이 동그라미에 점수가 있어요.
W initial point=시작점; open circle=빈 동그라미; satisfy both conditions=두 조건을 모두 만족하다; tangent from the origin=원점에서 그은 접선; Apollonius circle=아폴로니우스의 원; boundary=경계; minimum distance=가장 짧은 거리
Q |z − 4| = 3|z| is a… | 이 자취는? | circle ; straight line ; half-line ; point | 배수가 1이 아니면 원이에요.
Q The least value of |z| on |z − 6 − 8i| = 4 is… | |z|의 최솟값은? | 6 ; 10 ; 14 ; 4 | 10 − 4예요.
Q arg(z − 2i) = π/2 is… | 이 자취는? | a half-line upwards from 2i ; the whole imaginary axis ; a circle ; a horizontal line | 2i에서 바로 위로 가요.
Q The centre of |z + 1 − 5i| = 2 is… | 중심은? | −1 + 5i ; 1 − 5i ; 1 + 5i ; −1 − 5i | 빼기 꼴로 고쳐 읽어요.
Q |z − 1| &gt; |z − 7| describes points… | 어떤 점들일까? | closer to 7 than to 1 ; closer to 1 than to 7 ; inside a circle ; on a line | 1까지가 더 멀어요.
`);
DM('x3', `
S 2 × 2 곱셈을 손으로 :: A = <span class="mtx"><i>1</i><i>2</i><i>3</i><i>4</i></span>와 B = <span class="mtx"><i>5</i><i>0</i><i>6</i><i>1</i></span>을 곱해요. A는 행으로, B는 열로 읽어요. ¶ 왼쪽 위 = 첫 행 · 첫 열 = 1 × 5 + 2 × 6 = 17. 오른쪽 위 = 1 × 0 + 2 × 1 = 2. 왼쪽 아래 = 3 × 5 + 4 × 6 = 39. 오른쪽 아래 = 4. ¶ BA를 해 보면 첫 칸이 5라서 AB와 달라요. <b>순서가 중요하다</b>는 것을 숫자로 확인했어요.
S 행렬 방정식에서 어느 쪽에 곱할까 :: AX = B면 왼쪽에 A⁻¹을 곱해 X = A⁻¹B. XA = B면 오른쪽에 곱해 X = BA⁻¹이에요. ¶ 숫자처럼 아무 쪽에나 곱하면 안 돼요. ABC = I에서 B를 구하려면 왼쪽에 A⁻¹, 오른쪽에 C⁻¹을 곱해서 B = A⁻¹C⁻¹이에요. ¶ 나누기는 없어요. “A로 나눈다”는 말 대신 “A⁻¹을 곱한다”고 쓰세요.
S 행렬이 하는 일을 떠올리기 :: 행렬식은 넓이가 몇 배가 되는지예요. 0이면 평면이 선으로 납작해져서 되돌릴 수 없어요. 그래서 역행렬이 없는 거예요. ¶ det(AB) = det A × det B인 것도 자연스러워요. 3배로 늘리고 또 2배로 늘리면 6배니까요. ¶ 대각행렬은 거듭제곱이 쉬워요. 대각선의 수만 각각 거듭제곱하면 돼요.
E A = <span class="mtx"><i>2</i><i>1</i><i>5</i><i>3</i></span>. Solve AX = B where B is the column vector (4, 11). :: 역행렬로 풀기 :: det A = 6 − 5 = 1 ~ 0이 아니라 역행렬이 있어요. ;; A⁻¹ = <span class="mtx"><i>3</i><i>−1</i><i>−5</i><i>2</i></span> ~ 자리를 바꾸고 부호를 바꿔요. ;; X = (12 − 11, −20 + 22) = (1, 2) ~ 왼쪽에 곱해요.
E Given that A² = 4A − I, find A⁻¹ in terms of A. :: 식으로 역행렬 찾기 :: multiply by A⁻¹: A = 4I − A⁻¹ ~ 양쪽에 A⁻¹을 곱해요. ;; A⁻¹ = 4I − A ~ 옮겨요. ;; check: A(4I − A) = 4A − A² = I ~ 원래 식으로 확인해요.
M AB = 0이면 A = 0이나 B = 0이라고 쓰는 실수. 행렬에서는 둘 다 0이 아니어도 될 수 있어요.
T 곱하기 전에 크기를 적으세요. (2 × 3)(3 × 1) → 2 × 1. 곱할 수 있는지와 답의 모양이 바로 나와요.
T 역행렬을 구했으면 원래 행렬과 곱해 첫 칸이 1인지 확인하세요.
W order of a matrix=행렬의 크기; element=원소 (칸의 수); zero matrix=영행렬; diagonal matrix=대각행렬; non-singular=역행렬이 있는; pre-multiply / post-multiply=왼쪽 / 오른쪽에 곱하다; commutative=순서를 바꿔도 되는
Q If XA = B, then X = … | X는? | BA⁻¹ ; A⁻¹B ; B/A ; AB | 오른쪽에 곱해요.
Q det A = 3 and det B = −2. det(AB) = … | det(AB)는? | −6 ; 1 ; 6 ; −2/3 | 곱하면 돼요.
Q The matrix <span class="mtx"><i>2</i><i>0</i><i>0</i><i>3</i></span> cubed is… | 세제곱하면? | <span class="mtx"><i>8</i><i>0</i><i>0</i><i>27</i></span> ; <span class="mtx"><i>6</i><i>0</i><i>0</i><i>9</i></span> ; <span class="mtx"><i>2</i><i>0</i><i>0</i><i>3</i></span> ; <span class="mtx"><i>8</i><i>27</i><i>0</i><i>0</i></span> | 대각선만 세제곱해요.
Q Which product is possible? A is 3 × 2, B is 2 × 4. | 곱할 수 있는 것은? | AB only ; BA only ; both ; neither | 안쪽의 수가 같아야 해요.
Q The inverse of the matrix <span class="mtx"><i>1</i><i>0</i><i>0</i><i>5</i></span> is… | 역행렬은? | <span class="mtx"><i>1</i><i>0</i><i>0</i><i>1/5</i></span> ; <span class="mtx"><i>5</i><i>0</i><i>0</i><i>1</i></span> ; <span class="mtx"><i>−1</i><i>0</i><i>0</i><i>−5</i></span> ; <span class="mtx"><i>1</i><i>0</i><i>0</i><i>−5</i></span> | 대각선의 역수예요.
`);
DM('x4', `
S 회전행렬을 직접 만들기 :: (1, 0)을 θ만큼 돌리면 (cos θ, sin θ), (0, 1)을 돌리면 (−sin θ, cos θ)예요. 이것을 열로 쓰면 <span class="mtx"><i>cos θ</i><i>−sin θ</i><i>sin θ</i><i>cos θ</i></span>예요. ¶ 두 번 돌리는 것은 행렬을 두 번 곱하는 것이고, 결과는 2θ의 회전이에요. 곱해 보면 cos 2θ = cos²θ − sin²θ가 나와요. <b>배각공식이 회전에서 공짜로</b> 나오는 거예요.
S 어떤 변환인지 거꾸로 읽기 :: <span class="mtx"><i>0</i><i>−1</i><i>−1</i><i>0</i></span>이면 (1, 0) → (0, −1), (0, 1) → (−1, 0)이에요. 그려 보면 y = −x에 비춘 거예요. ¶ 행렬식으로 먼저 거를 수 있어요. 1이면 넓이와 방향이 그대로(회전이나 밀기), −1이면 뒤집힌 것(반사 등), 다른 수면 늘이거나 줄인 것이 섞였어요. 0이면 납작해진 거예요. ¶ 회전이면 방향과 각과 중심(원점), 반사면 거울선의 식을 써야 완전한 답이에요.
S 변하지 않는 직선 찾기 :: y = mx 위의 점 (x, mx)를 옮겨 봐요. M = <span class="mtx"><i>4</i><i>1</i><i>2</i><i>3</i></span>이면 (4x + mx, 2x + 3mx)예요. ¶ 이 점도 같은 직선 위에 있으려면 2 + 3m = m(4 + m), 곧 m² + m − 2 = 0. m = 1 또는 −2예요. ¶ 점들은 직선 위에서 미끄러져요. 하나도 안 움직이는 <b>불변점의 직선</b>과는 달라요. 그건 Mx = x를 풀어야 해요.
E Find the single transformation represented by the matrix <span class="mtx"><i>0.6</i><i>−0.8</i><i>0.8</i><i>0.6</i></span>. :: 이름 붙이기 :: det = 0.36 + 0.64 = 1 ~ 회전이라는 신호예요. ;; cos θ = 0.6, sin θ = 0.8, θ = 53.1° ~ 회전행렬과 비교해요. ;; rotation of 53.1° anticlockwise about the origin ~ 각, 방향, 중심을 모두 써요.
E T is a reflection in the x-axis followed by a rotation of 90° anticlockwise. Find its matrix. :: 이어진 변환 :: reflection: <span class="mtx"><i>1</i><i>0</i><i>0</i><i>−1</i></span>; rotation: <span class="mtx"><i>0</i><i>−1</i><i>1</i><i>0</i></span> ~ 하나씩 만들어요. ;; rotation × reflection ~ 나중에 하는 것을 왼쪽에. ;; <span class="mtx"><i>0</i><i>1</i><i>1</i><i>0</i></span>: a reflection in y = x ~ 둘을 이으면 하나의 반사가 돼요.
M 두 변환을 일어난 순서대로 왼쪽부터 쓰는 실수. 나중 것이 왼쪽이에요.
T 변환을 설명할 때는 종류 + 크기 + 기준(중심, 축, 직선)을 모두 쓰세요.
T 넓이 문제는 넓이 × |det|이에요. 절댓값을 빠뜨리면 음수 넓이가 나와요.
W anticlockwise / clockwise=시계 반대 / 시계 방향; mirror line=거울선; shear=전단 (밀기); unit square=단위 정사각형; single transformation=하나의 변환; successive=이어지는; orientation=뒤집힘의 방향
Q A matrix has determinant −1 and preserves lengths. It is a… | 길이를 지키고 행렬식이 −1이면? | reflection ; rotation ; enlargement ; shear | 뒤집힌 거예요.
Q The matrix <span class="mtx"><i>3</i><i>0</i><i>0</i><i>3</i></span> represents… | 이 변환은? | an enlargement, scale factor 3 ; a stretch in x only ; a rotation ; a shear | 두 방향 모두 3배예요.
Q Rotating by 60° six times gives the matrix… | 60° 회전을 여섯 번 하면? | I ; −I ; 0 ; 6I | 한 바퀴예요.
Q An invariant point satisfies… | 불변점의 조건은? | Mx = x ; Mx = 0 ; det M = 0 ; M² = I | 옮겨도 그대로예요.
Q M first, then N, applied to a shape of area 2 (det M = 3, det N = 4), gives area… | 넓이는? | 24 ; 14 ; 7 ; 9 | 3배 하고 4배 해요.
`);
DM('x17', `
S 역행렬을 한 번 끝까지 :: 행이 (1, 0, 2), (0, 1, 1), (1, 1, 0)인 행렬로 해 봐요. 행렬식: 1(0 − 1) − 0 + 2(0 − 1) = −3. ¶ 소행렬식을 채우면 (−1, −1, −1), (−2, −2, 1), (−2, 1, 1)이에요. 체스판 부호를 붙이면 (−1, 1, −1), (2, −2, −1), (−2, −1, 1). ¶ 전치하고 −3으로 나누면 −{1//3} × 행 (−1, 2, −2), (1, −2, −1), (−1, −1, 1). 원래 행렬의 첫 행과 곱해 보면 (−1 − 2)/(−3) = 1. 맞아요.
S 가우스 소거: 역행렬보다 빠르게 :: x + y + z = 6, 2x − y + z = 3, x + 2y − z = 2를 풀어요. 첫 식을 써서 나머지에서 x를 지우면 −3y − z = −9, y − 2z = −4예요. ¶ 이제 둘째에서 y = 2z − 4를 넣으면 −6z + 12 − z = −9, z = 3, y = 2, x = 1이에요. ¶ 지우다가 0 = 0이 나오면 해가 끝없이 많고, 0 = 5가 나오면 해가 없어요. 행렬식이 0일 때 어느 쪽인지 이렇게 가려요.
S 행과 열을 더해도 그대로 :: 한 행에 다른 행의 몇 배를 더해도 행렬식은 안 변해요. 그래서 0을 만들어 펼치면 계산이 확 줄어요. ¶ 두 행을 바꾸면 부호가 바뀌고, 한 행을 k배 하면 행렬식도 k배예요. 두 행이 똑같거나 비례하면 0이에요. ¶ 이 성질로 (a − b)(b − c)(c − a) 같은 인수분해 문제를 풀어요.
E Solve x + y + z = 4, x − y + 2z = 5, 2x + y − z = −1 by elimination. :: 소거로 풀기 :: row 2 − row 1: −2y + z = 1; row 3 − 2 × row 1: −y − 3z = −9 ~ x를 지워요. ;; z = 1 + 2y, so −y − 3 − 6y = −9, y = {6//7} ~ 하나로 모아요. ;; z = {19//7}, x = {3//7} ~ 되돌아가며 구해요.
E The planes x + 2y − z = 1, 2x + 4y − 2z = 5 and x − y + z = 0 are given. Describe their arrangement. :: 배열 설명하기 :: the first two normals are parallel: (1, 2, −1) and (2, 4, −2) ~ 둘째는 첫째의 두 배예요. ;; but 5 ≠ 2 × 1, so they are parallel and distinct ~ 같은 평면이 아니에요. ;; the third plane cuts both; no common point (inconsistent) ~ 해가 없어요.
M 여인수의 부호(+−+)를 안 붙이거나 전치를 빼먹는 실수.
T 행렬식은 0이 많은 행으로 펼치고, 어느 행을 썼는지 “expanding along row 2”라고 쓰세요.
T 해가 없거나 끝없이 많을 때는 “세 평면이 어떻게 놓여 있나”까지 그림이나 말로 쓰세요.
W Gaussian elimination=가우스 소거법; row operation=행 연산; adjugate matrix=수반행렬; triangular prism=삼각기둥; sheaf of planes=한 직선을 함께 지나는 평면들; unique solution=하나뿐인 해; leading diagonal=주대각선
Q Swapping two rows of a matrix makes the determinant… | 두 행을 바꾸면 행렬식은? | change sign ; stay the same ; become 0 ; double | 부호만 바뀌어요.
Q Two rows of a 3 × 3 matrix are equal. Its determinant is… | 두 행이 같으면? | 0 ; 1 ; 3 ; −1 | 납작해진 상자예요.
Q Elimination gives 0 = 7. The system has… | 0 = 7이 나오면? | no solution ; one solution ; infinitely many solutions ; seven solutions | 맞을 수 없는 식이에요.
Q The sign pattern of the second row of cofactors is… | 둘째 행의 부호는? | − + − ; + − + ; + + + ; − − − | 체스판이에요.
Q det(2A) for a 3 × 3 matrix with det A = 5 is… | det(2A)는? | 40 ; 10 ; 30 ; 80 | 세 행이 모두 2배라 8배예요.
`);
DM('x5', `
S 삼차의 네 관계 :: ax³ + bx² + cx + d = 0의 근이 α, β, γ면 [[Σα = −{b//a},  Σαβ = {c//a},  αβγ = −{d//a}]] 둘씩 곱한 것은 αβ, βγ, γα 세 개예요. ¶ 부호는 “홀수 개를 곱하면 마이너스”로 외우면 돼요. 한 개 −, 두 개 +, 세 개 −, 네 개 +. ¶ x³항이나 x²항이 빠져 있으면 계수가 0이에요. x³ − 7x + 6 = 0이면 근의 합이 0이에요.
S 제곱보다 높은 합 :: α³ + β³은 (α + β)³ − 3αβ(α + β)예요. 하지만 공식이 안 떠오르면 <b>방정식에 근을 넣어요</b>. ¶ α² = 5α − 3이면 α³ = 5α² − 3α예요. β도 똑같이 쓰고 더하면 S₃ = 5S₂ − 3S₁이에요. ¶ 이 방법은 차수가 아무리 높아도 돼요. S₄ = 5S₃ − 3S₂로 계단처럼 올라가요.
S 근의 조건이 주어질 때 :: “한 근이 다른 근의 두 배”면 α, 2α로 놓아요. “근이 등차수열”이면 삼차는 a − d, a, a + d가 편해요. 더하면 3a만 남으니까요. ¶ “등비수열”이면 a/r, a, ar이에요. 곱하면 a³만 남아요. ¶ 그다음 합이나 곱의 관계 하나로 가운데 근을 바로 구하고, 나머지 관계로 d나 r을 구해요.
E The roots of x³ − 12x² + 39x − 28 = 0 are in arithmetic progression. Find them. :: 등차인 근 :: roots a − d, a, a + d; sum 3a = 12, a = 4 ~ 합으로 가운데를 구해요. ;; product 4(16 − d²) = 28, d² = 9 ~ 곱은 28이에요. ;; 1, 4, 7 ~ 합 12, 곱 28로 확인해요.
E α and β are the roots of x² − 5x + 3 = 0. Find α³ + β³. :: 세제곱의 합 :: S₁ = 5, S₂ = 25 − 6 = 19 ~ 합과 곱에서 나와요. ;; S₃ = 5S₂ − 3S₁ ~ α² = 5α − 3에 α를 곱해 더해요. ;; = 95 − 15 = 80 ~ 125 − 45로도 확인돼요.
M x²의 계수로 나누는 것을 잊는 실수. 2x² − 6x + 3이면 합은 3이에요.
T Σα와 Σαβ와 αβγ의 값을 답안 맨 위에 적어 두세요. 여기까지로도 점수가 있어요.
T 새 방정식을 구했으면 계수를 정수로 고치라는지(“with integer coefficients”) 확인하세요.
W arithmetic progression=등차수열 (근이); geometric progression=등비수열 (근이); recurrence relation=점화식; integer coefficients=정수 계수; transformed equation=바뀐 근의 방정식; sum of squares=제곱의 합; polynomial=다항식
Q For x³ − 7x + 6 = 0, α + β + γ = … | 근의 합은? | 0 ; 7 ; −6 ; −7 | x²항이 없어요.
Q Three roots in geometric progression are best written as… | 등비인 세 근은 어떻게 놓을까? | a/r, a, ar ; a − r, a, a + r ; a, 2a, 3a ; r, r², r³ | 곱이 a³이 돼요.
Q The quartic x⁴ + 2x³ − x + 5 = 0 has product of roots… | 네 근의 곱은? | 5 ; −5 ; 2 ; −1 | 네 개라 +예요.
Q New roots are 1/α and 1/β. In ax² + bx + c = 0 replace x with… | 역수인 근이면 x를 무엇으로? | 1/x ; −x ; x + 1 ; x² | w = 1/α니까 α = 1/w예요.
Q If one root is twice the other and the sum is 9, the roots are… | 두 근은? | 3 and 6 ; 4 and 5 ; 2 and 7 ; 9 and 18 | α + 2α = 9예요.
`);
DM('x6', `
S 표준 공식 세 개를 쓰는 순서 :: [[Σr = ½n(n + 1), Σr² = {1//6}n(n + 1)(2n + 1), Σr³ = ¼n²(n + 1)²]] Σr³이 Σr의 제곱인 것이 신기하죠. 1 + 8 + 27 = 36 = (1 + 2 + 3)²이에요. ¶ Σr(r + 1)(r + 2) 같은 문제는 ① 전개 ② 셋으로 나누기 ③ 공식 넣기 ④ <b>공통인수 n(n + 1)을 먼저 묶기</b>. ④에서 다 전개해 버리면 다시 인수분해하느라 고생해요.
S 망원 급수에서 무엇이 남나 :: {1//r(r + 2)} = ½({1//r} − {1//r + 2})이면 두 칸 떨어져서 지워져요. 앞에서 두 개(1과 ½), 뒤에서 두 개가 남아요. ¶ 차이가 1이면 하나씩, 2면 두 개씩 남는다고 기억하세요. ¶ 끝없이 더한 값을 물으면 n이 들어간 항이 0이 돼요. 위의 급수는 ½(1 + ½) = {3//4}이에요.
S 매클로린을 만드는 법과 섞는 법 :: f(x) = f(0) + f′(0)x + {f″(0)//2!}x² + …이에요. 미분하고 0을 넣기만 되풀이하면 돼요. ln(1 + x)이면 0, 1, −1, 2, …라서 x − {x²//2} + {x³//3} − …이에요. ¶ 이미 아는 급수가 있으면 <b>넣기만 하세요</b>. e^(2x)는 eˣ의 x 자리에 2x, e^(x) sin x는 두 급수를 곱해서 필요한 차수까지만 모아요. ¶ ln(1 + x)는 −1 &lt; x ≤ 1에서만 맞아요. eˣ, sin x, cos x는 모든 x에서 맞아요.
E Find Σ r(r + 1) from r = 1 to n in factorised form. :: 묶어서 정리하기 :: {1//6}n(n + 1)(2n + 1) + ½n(n + 1) ~ Σr² + Σr로 나눠요. ;; {1//6}n(n + 1)[2n + 1 + 3] ~ 공통인수를 묶어요. ;; {1//3}n(n + 1)(n + 2) ~ 2n + 4 = 2(n + 2)예요.
E Find the Maclaurin series of eˣ sin x up to x³. :: 급수 곱하기 :: (1 + x + {x²//2} + …)(x − {x³//6} + …) ~ 아는 급수를 써요. ;; x + x² + ({1//2} − {1//6})x³ ~ x³이 되는 짝을 모아요. ;; x + x² + {1//3}x³ ~ 정리해요.
M r = 5부터의 합을 S_(n) − S₅로 구하는 실수. S_(n) − S₄예요.
T “Hence”가 붙은 둘째 문제는 앞에서 구한 공식에 숫자를 넣는 문제예요. 큰 수에서 작은 수를 빼는 꼴이 많아요.
T 망원 급수는 처음 두세 줄과 마지막 두세 줄을 실제로 써야 점수를 받아요. “cancels”라는 말만으로는 부족해요.
W standard series=표준 급수; cancel=지워지다; factorised form=인수분해한 꼴; higher-order terms=높은 차수의 항; infinite series=무한급수; expansion about zero=0 둘레의 전개; ascending powers=오름차순
Q Σr³ from 1 to 4 is… | 1부터 4까지 세제곱의 합은? | 100 ; 36 ; 30 ; 64 | (1 + 2 + 3 + 4)²이에요.
Q The Maclaurin series of cos 2x begins… | cos 2x의 급수는? | 1 − 2x² + … ; 1 − ½x² + … ; 2 − x² + … ; 1 − 4x² + … | x에 2x를 넣으면 (2x)²/2예요.
Q In Σ (1/r − 1/(r + 2)), how many terms remain at the start? | 앞에서 남는 항은 몇 개? | 2 ; 1 ; 3 ; 0 | 두 칸 떨어져 지워져요.
Q For very small x, (eˣ − 1)/x is approximately… | 아주 작은 x에서? | 1 + x/2 ; x ; 0 ; e | (x + x²/2)/x예요.
Q ln(1 + x) can be replaced by its series when… | 쓸 수 있는 범위는? | −1 &lt; x ≤ 1 ; all real x ; x &gt; 1 ; x &lt; −1 | 그 밖에서는 발산해요.
`);
DM('x7', `
S 정의로 계산하는 연습 :: cosh(ln 3) = {e^(ln 3) + e^(−ln 3)//2} = {3 + {1//3}//2} = {5//3}이에요. e와 ln이 만나면 깨끗한 분수가 나와요. ¶ sinh x = {3//4}처럼 값을 주면 cosh²x = 1 + {9//16}에서 cosh x = {5//4}예요. cosh는 언제나 1 이상이라 <b>양수만</b> 골라요. ¶ 삼각함수에서 3, 4, 5를 쓰던 것과 똑같은 요령이에요.
S 미분과 적분을 한눈에 :: sinh를 미분하면 cosh, cosh를 미분하면 sinh예요. <b>마이너스가 안 나와요</b>. 삼각함수와 다른 점이라 가장 많이 틀려요. ¶ tanh를 미분하면 sech²이에요. ∫tanh x dx = ln cosh x인 것은 위가 아래의 미분이기 때문이에요. ¶ cosh²x를 적분하려면 ½(cosh 2x + 1)로, sinh²x는 ½(cosh 2x − 1)로 바꿔요.
S 어떤 방정식에 무엇을 쓸까 :: cosh와 sinh가 1제곱으로 섞였으면 정의(eˣ), 제곱이 있으면 항등식으로 한 종류로 바꿔요. ¶ 2 cosh²x − 5 sinh x = 5라면 cosh² = 1 + sinh²로 바꿔 sinh의 이차방정식을 풀고, 값을 arsinh의 로그 꼴에 넣어요. ¶ cosh x = 2의 해는 ±ln(2 + √3) <b>두 개</b>예요. 역함수는 양수 하나만 주니 ±를 직접 붙여야 해요.
E Solve 2 cosh²x − 5 sinh x = 5, giving exact answers. :: 한 종류로 바꾸기 :: 2(1 + sinh²x) − 5 sinh x − 5 = 0 ~ cosh² = 1 + sinh²이에요. ;; 2s² − 5s − 3 = 0, s = 3 or −½ ~ (2s + 1)(s − 3)이에요. ;; x = ln(3 + √10) or x = ln({√5 − 1//2}) ~ ln(s + √(s² + 1))에 넣어요.
E Find ∫ x cosh x dx. :: 부분적분 :: u = x, dv = cosh x dx ~ x가 미분하면 사라져요. ;; x sinh x − ∫sinh x dx ~ cosh를 적분하면 sinh예요. ;; x sinh x − cosh x + c ~ 마이너스가 하나뿐이에요.
M cosh x를 미분해서 −sinh x로 쓰는 실수. 부호가 안 바뀌어요.
T 정확한 값(exact)을 물으면 ln으로 남기고, sinh⁻¹로 끝내지 마세요.
T 증명 문제에서는 “using the definitions”를 먼저 쓰고 양쪽을 따로 전개해 보이세요.
W sinh / cosh / tanh=쌍곡사인 / 쌍곡코사인 / 쌍곡탄젠트; sech=쌍곡시컨트; exponential definition=지수로 쓴 정의; exact logarithmic form=정확한 로그 꼴; one-to-one=일대일; hanging cable=늘어진 줄; symmetrical=대칭인
Q sinh(ln 2) = … | sinh(ln 2)는? | 3/4 ; 5/4 ; 3/2 ; 1 | (2 − ½)/2예요.
Q ∫ sinh 3x dx = … | 적분하면? | ⅓ cosh 3x + c ; −⅓ cosh 3x + c ; 3 cosh 3x + c ; cosh 3x + c | 부호는 그대로, 3으로 나눠요.
Q sinh x = 5/12. cosh x = … | cosh x는? | 13/12 ; 12/13 ; −13/12 ; 5/13 | √(1 + 25/144)예요.
Q The derivative of ln(cosh x) is… | 미분하면? | tanh x ; sech x ; sinh x ; coth x | 안쪽의 미분을 위에.
Q sinh x is an… | sinh x는? | odd function ; even function ; periodic function ; bounded function | sinh(−x) = −sinh x예요.
`);
DM('x8', `
S 점을 바꾸는 연습 :: (−1, √3)을 극좌표로 바꿔요. r = √(1 + 3) = 2. 왼쪽 위니까 θ = π − π/3 = 2π/3. (2, 2π/3)이에요. ¶ 거꾸로 (4, π/6)은 x = 4 cos π/6 = 2√3, y = 4 sin π/6 = 2예요. ¶ r이 음수로 나오는 곡선도 있어요. (−2, π/4)는 반대쪽으로 2만큼 간 점이에요. 시험에서는 보통 <b>r ≥ 0인 부분만</b> 그리라고 해요.
S 꽃잎과 고리 그리기 :: r = a cos 2θ는 cos 2θ가 0이 되는 θ = π/4에서 원점으로 돌아와요. 그래서 0에서 π/4까지가 꽃잎의 반쪽이에요. ¶ 그리는 순서는 ① r = 0이 되는 θ(원점에서의 접선 방향) ② r이 가장 큰 θ ③ 대칭. cos이 있으면 x축, sin이 있으면 y축에 대칭이에요. ¶ r = 1 + 2 cos θ처럼 상수가 더 작으면 안쪽에 작은 고리가 생겨요.
S 가장 높은 점과 옆으로 가장 먼 점 :: 가로 접선은 y = r sin θ가 최대일 때라 {dy//dθ} = 0, 세로 접선은 x = r cos θ를 써서 {dx//dθ} = 0이에요. ¶ r = 1 + cos θ면 y = sin θ + ½ sin 2θ, 미분하면 cos θ + cos 2θ = 0. 2c² + c − 1 = 0이라 cos θ = ½, θ = π/3이에요. ¶ dr/dθ = 0은 “원점에서 가장 먼 점”이지 가로 접선이 아니에요. 이 둘을 헷갈리지 마세요.
E Find the area of one loop of r = 2 cos 2θ. :: 꽃잎 하나의 넓이 :: loop from −{π//4} to {π//4} ~ r = 0이 되는 이웃한 두 각이에요. ;; ½∫4 cos²2θ dθ = ∫(1 + cos 4θ) dθ ~ cos² = ½(1 + cos 4θ)예요. ;; [θ + ¼ sin 4θ] = {π//2} ~ 두 끝을 넣어 빼요.
E Find the area inside r = 3 cos θ and outside r = 1 + cos θ. :: 두 곡선 사이 :: 3 cos θ = 1 + cos θ, cos θ = ½, θ = ±{π//3} ~ 만나는 각부터. ;; ½ × 2∫₀^(π/3) [9cos²θ − (1 + cos θ)²] dθ ~ 바깥 제곱에서 안쪽 제곱을 빼요. ;; = ∫₀^(π/3) (3 + 4 cos 2θ − 2 cos θ) dθ = π ~ 8cos²θ = 4 + 4 cos 2θ예요.
M 구간을 그림 없이 정하는 실수. r = 0이 되는 각을 먼저 찾아 잎 하나의 구간을 정해요.
T 적분하기 전에 곡선을 그리고 쓰는 부분을 칠하세요. 구간을 틀리면 뒤의 점수가 모두 날아가요.
T 대칭을 쓸 때는 “by symmetry, area = 2 × …”라고 한마디 쓰세요.
W radius vector=동경 (원점까지의 길이); loop / petal=고리 / 꽃잎; symmetry about the initial line=시작선에 대한 대칭; limaçon=리마송; tangent parallel to the initial line=시작선과 나란한 접선; enclosed area=둘러싸인 넓이; sketch the curve=곡선을 그리다
Q In polar form, x² + y² = 6x becomes… | 극방정식은? | r = 6 cos θ ; r = 6 sin θ ; r = 6 ; r² = 6 | r² = 6r cos θ예요.
Q r = sin 3θ first returns to the pole when θ = … | 처음 원점으로 돌아오는 각은? | π/3 ; π/6 ; π ; 3π | sin 3θ = 0이에요.
Q The point furthest from the pole on r = 2 + cos θ has r = … | 원점에서 가장 먼 r은? | 3 ; 2 ; 1 ; 4 | cos θ = 1일 때예요.
Q The polar coordinates of (−2, 0) are… | (−2, 0)의 극좌표는? | (2, π) ; (2, 0) ; (−2, π) ; (2, π/2) | 왼쪽 방향이에요.
Q A tangent parallel to the initial line occurs when… | 가로 접선의 조건은? | d(r sin θ)/dθ = 0 ; dr/dθ = 0 ; r = 0 ; d(r cos θ)/dθ = 0 | 높이 y가 멈추는 때예요.
`);
DM('x9', `
S 어떤 치환을 고를까 :: √(a² − x²)이 있으면 x = a sin θ, a² + x²이면 x = a tan θ, √(x² + a²)이면 x = a sinh u, √(x² − a²)이면 x = a cosh u예요. ¶ 까닭은 하나예요. <b>루트가 풀리게</b> 하려는 거예요. a² − a² sin²θ = a² cos²θ처럼요. ¶ 치환 뒤에는 dx도, 구간도 바꿔요. 구간이 없으면 마지막에 직각삼각형을 그려 x로 되돌려요.
S 완전제곱으로 모양 만들기 :: ∫{1//√(5 + 4x − x²)} dx를 봐요. −(x² − 4x) + 5 = 9 − (x − 2)²이니 a = 3이에요. 답은 arcsin({x − 2//3}) + c예요. ¶ x²의 계수가 1이 아니면 먼저 묶어 내요. 4x² + 9 = 4(x² + {9//4})처럼요. 여기서 4를 빼먹으면 답이 몇 배 틀려요. ¶ 위에 x가 있으면 둘로 나눠요. 하나는 ln 꼴, 하나는 arctan 꼴이 돼요.
S 길이와 겉넓이가 깨끗해지는 까닭 :: 길이 공식의 루트 안 1 + (y′)²이 완전제곱이 되도록 문제가 만들어져 있어요. y = cosh x면 1 + sinh²x = cosh²x예요. ¶ 매개변수라면 √((dx/dt)² + (dy/dt)²) dt를 써요. 겉넓이는 여기에 2πy를 곱해요. ¶ 완전제곱이 안 나오면 미분을 다시 확인하세요. 거의 언제나 계산 실수예요.
E Find ∫ {x + 3//x² + 4} dx. :: 둘로 나누기 :: ∫ {x//x² + 4} dx + ∫ {3//x² + 4} dx ~ 위를 나눠요. ;; ½ ln(x² + 4) ~ 위가 아래 미분의 절반이에요. ;; + {3//2} arctan({x//2}) + c ~ a = 2예요.
E A curve is x = 3t², y = 2t³ for 0 ≤ t ≤ 1. Find its length. :: 매개변수의 길이 :: {dx//dt} = 6t, {dy//dt} = 6t² ~ 각각 미분해요. ;; √(36t² + 36t⁴) = 6t√(1 + t²) ~ 6t를 꺼내요. ;; [2(1 + t²)^(3/2)]₀¹ = 2(2√2 − 1) = 3.66 ~ 연쇄법칙을 되감아요.
M arctan 꼴에서 {1//a}을 빠뜨리는 실수. arcsin 꼴에는 {1//a}이 없어요.
T 공식 책에 있는 표준 적분을 쓸 때는 a의 값을 “a = 3”이라고 밝히고 쓰세요.
T 평균값은 넓이 ÷ 구간 길이예요. 나누는 것을 잊으면 그냥 적분값이에요.
W trigonometric substitution=삼각치환; completing the square=완전제곱 만들기; principal value=주값; arc length element=길이 조각; surface generated=만들어진 곡면; split the numerator=분자를 나누다; back-substitute=되돌려 넣다
Q ∫ 1/(9 + x²) dx = … | 적분하면? | ⅓ arctan(x/3) + c ; arctan(x/3) + c ; ⅑ arctan x + c ; arcsin(x/3) + c | a = 3이라 ⅓이 붙어요.
Q For √(x² − 16) the natural substitution is… | 알맞은 치환은? | x = 4 cosh u ; x = 4 sin θ ; x = 4 tan θ ; x = 16u | cosh² − 1 = sinh²이에요.
Q 7 − 6x − x² = … | 완전제곱으로 쓰면? | 16 − (x + 3)² ; (x + 3)² − 16 ; 7 − (x − 3)² ; 16 − (x − 3)² | −(x² + 6x) + 7이에요.
Q The mean value of sin x from 0 to π is… | 평균값은? | 2/π ; 2 ; 0 ; 1/π | 넓이 2를 π로 나눠요.
Q The derivative of arcsin(2x) is… | 미분하면? | 2/√(1 − 4x²) ; 1/√(1 − 4x²) ; 2/(1 + 4x²) ; 2/√(1 − x²) | 연쇄법칙으로 2를 곱해요.
`);
DM('x10', `
S 세 줄을 삼각형에서 만들어 보기 :: t = tan({θ//2})이니 밑변 1, 높이 t, 빗변 √(1 + t²)이에요. sin({θ//2}) = {t//√(1 + t²)}, cos({θ//2}) = {1//√(1 + t²)}. ¶ 배각공식 sin θ = 2 sin({θ//2})cos({θ//2})에 넣으면 {2t//1 + t²}. cos θ = cos² − sin² = {1 − t²//1 + t²}. ¶ 외운 것이 흐려지면 이 삼각형을 다시 그리세요. 30초면 만들어져요.
S 적분을 끝까지 :: ∫{1//5 + 4 cos θ} dθ를 봐요. 분모는 {5(1 + t²) + 4(1 − t²)//1 + t²} = {9 + t²//1 + t²}예요. ¶ dθ = {2//1 + t²} dt를 곱하면 1 + t²이 <b>깨끗하게 지워져서</b> ∫{2//9 + t²} dt = {2//3} arctan({t//3})이에요. ¶ 1 + t²이 안 지워지면 dθ를 빠뜨린 거예요. 좋은 확인 신호예요. 마지막에 t = tan({θ//2})로 되돌려요.
S 언제 쓰고 언제 안 쓸까 :: 분모에 sin이나 cos이 한 번씩 더해져 있으면 t-공식이 잘 맞아요. ¶ sin²이나 cos²만 있으면 위아래를 cos²으로 나누는 쪽이 빨라요. {cos θ//1 + sin θ}처럼 위가 아래의 미분이면 바로 ln이에요. ¶ <b>더 쉬운 길이 있는지 먼저 5초만 보세요.</b> t-공식은 언제나 되지만 언제나 빠르지는 않아요.
E Use t = tan({x//2}) to find ∫{1//1 + sin x} dx. :: 완전제곱이 되는 경우 :: ∫ {1//1 + {2t//1 + t²}} × {2//1 + t²} dt ~ 모두 t로 바꿔요. ;; = ∫ {2//(1 + t)²} dt ~ 1 + t² + 2t = (1 + t)²이에요. ;; = −{2//1 + tan({x//2})} + c ~ 되돌려 써요.
E Show that {1 − cos θ//sin θ} = tan({θ//2}). :: t로 증명 :: numerator: 1 − {1 − t²//1 + t²} = {2t²//1 + t²} ~ 통분해요. ;; divide by {2t//1 + t²} ~ 분모가 지워져요. ;; = t = tan({θ//2}) ~ 끝이에요.
M 구간을 θ로 둔 채 t의 적분에 넣는 실수. θ = π/2면 t = 1이에요.
T sin, cos, dθ 세 가지를 t로 바꾼 줄을 먼저 따로 적으세요. 그 줄만으로 점수가 있어요.
T 방정식에서는 θ = π가 해인지 원래 식에 직접 넣어 한 줄로 확인하세요.
W double angle=배각; simplify the integrand=적분할 식을 정리하다; common denominator=공통분모; undefined=정해지지 않는; change of limits=구간 바꾸기; reversible step=되돌릴 수 있는 단계; Weierstrass substitution=바이어슈트라스 치환 (t-공식의 다른 이름)
Q When θ = π/2, t = … | θ = π/2일 때 t는? | 1 ; 0 ; ½ ; ∞ | tan 45°예요.
Q 1 + cos θ in terms of t is… | 1 + cos θ를 t로 쓰면? | 2/(1 + t²) ; 2t²/(1 + t²) ; 1 − t² ; 2t/(1 + t²) | (1 + t² + 1 − t²)이에요.
Q The quickest method for ∫ cos θ/(2 + sin θ) dθ is… | 가장 빠른 방법은? | recognising f′(θ)/f(θ) ; t-formulae ; integration by parts ; partial fractions | 위가 아래의 미분이에요.
Q tan θ in terms of t is… | tan θ를 t로 쓰면? | 2t/(1 − t²) ; 2t/(1 + t²) ; t/2 ; (1 − t²)/2t | sin을 cos으로 나눠요.
Q If 1 + t² does not cancel, you have probably forgotten… | 1 + t²이 안 지워지면 무엇을 빠뜨렸을까? | to replace dθ ; the constant c ; to square t ; the limits | dθ = 2/(1 + t²) dt예요.
`);
DM('x11', `
S 어느 끝이 문제인지 표시하기 :: 끝이 ∞인 것만 이상적분이 아니에요. ∫₀¹ {1//√x} dx는 x = 0에서 함수가 끝없이 커져요. ¶ 문제가 되는 끝을 a로 바꾸고 극한을 구해요. [2√x]ₐ¹ = 2 − 2√a → 2. 수렴해요. ¶ 가운데에 문제가 있으면(예: ∫₋₁¹ {1//x²} dx) <b>거기서 둘로 나눠야</b> 해요. 그냥 넣으면 −2가 나오는데, 양수만 더했는데 음수가 될 수는 없어요.
S 점화식을 두 가지로 만들기 :: ① 부분적분: ∫xⁿeˣ, ∫(ln x)ⁿ처럼 거듭제곱을 하나 내릴 때. ② 떼어 내기: ∫tanⁿx dx는 tan²x = sec²x − 1로 바꿔 두 칸 내려가요. ¶ ∫₀^(π/2) sinⁿx dx는 sinⁿx = sinⁿ⁻¹x · sin x로 나눠 부분적분하면 I_(n) = {n − 1//n}I_(n − 2)예요. ¶ 짝수면 I₀ = π/2에서, 홀수면 I₁ = 1에서 시작해 계단을 올라가요.
S 로피탈을 안전하게 쓰기 :: 쓰기 전에 꼭 <b>0/0이나 ∞/∞인지 확인</b>하고 그 말을 쓰세요. ¶ 한 번 해도 0/0이면 또 해요. {1 − cos x//x²} → {sin x//2x} → {cos x//2} = ½. ¶ 0 × ∞ 꼴은 분수로 고쳐요. x ln x = {ln x//1/x} → {1/x//−1/x²} = −x → 0. 급수를 넣는 방법도 있어요. 1 − cos x ≈ x²/2라서 바로 ½이에요.
E Evaluate ∫₁^(∞) {ln x//x²} dx. :: 부분적분과 극한 :: [−{ln x//x} − {1//x}]₁^(b) ~ u = ln x로 부분적분해요. ;; as b → ∞, {ln b//b} → 0 and {1//b} → 0 ~ 로그가 더 느리게 커져요. ;; 0 − (0 − 1) = 1 ~ 수렴해요.
E I_(n) = ∫₀^(π/2) sinⁿx dx and I_(n) = {n − 1//n}I_(n − 2). Find I₅ and I₄. :: 계단 오르기 :: I₁ = 1, I₃ = {2//3}, I₅ = {4//5} × {2//3} = {8//15} ~ 홀수는 I₁부터예요. ;; I₀ = {π//2}, I₂ = {π//4} ~ 짝수는 I₀부터예요. ;; I₄ = {3//4} × {π//4} = {3π//16} ~ 한 칸 더 올라가요.
M ∞를 숫자처럼 넣어 “∞ − ∞ = 0”이라고 쓰는 실수.
T lim 기호를 끝까지 쓰세요. b를 넣은 식 앞에 lim이 없으면 점수를 잃을 수 있어요.
T 점화식을 보이라는 문제는 u와 dv를 밝히고, 앞부분이 0이 되는 까닭을 써야 해요.
W convergent / divergent=수렴하는 / 발산하는; reduction=차수 줄이기; tends to infinity=무한대로 가다; unbounded=끝없이 커지는; split the interval=구간을 나누다; repeated application=되풀이해 쓰기; dominate=더 빨리 커지다
Q ∫₀¹ x^(−½) dx is improper because… | 이상적분인 까닭은? | the integrand is unbounded at x = 0 ; the limits are finite ; it diverges ; x is positive | 0에서 끝없이 커져요.
Q As x → ∞, which grows fastest? | 가장 빨리 커지는 것은? | eˣ ; x¹⁰ ; ln x ; √x | 지수가 언제나 이겨요.
Q lim (x → 0) of (sin 3x)/x is… | 극한값은? | 3 ; 1 ; 0 ; 1/3 | 3 cos 3x/1이에요.
Q ∫₋₁¹ 1/x² dx must be split at… | 어디에서 나눌까? | x = 0 ; x = 1 ; x = −1 ; it need not be split | 0에서 정해지지 않아요.
Q ∫₁^(∞) 1/xᵖ dx converges when… | 수렴하는 조건은? | p &gt; 1 ; p &lt; 1 ; p = 1 ; p &gt; 0 | 1/x는 간신히 발산해요.
`);
DM('x12', `
S 적분인자를 처음부터 :: x{dy//dx} + 2y = x³을 풀어요. ① 앞을 1로: {dy//dx} + {2//x}y = x² ② 적분인자: e^(∫2/x dx) = e^(2 ln x) = x² ③ 곱하기: {d//dx}(x²y) = x⁴ ④ 적분: x²y = {x⁵//5} + c ⑤ y = {x³//5} + {c//x²}. ¶ <b>①을 빼먹으면 전부 틀려요.</b> dy/dx 앞에 1이 있는지부터 보세요. ¶ ③에서 왼쪽이 정말 곱의 미분인지 머릿속으로 펴 보면 적분인자가 맞는지 확인돼요.
S 특수적분을 고르는 표 :: 오른쪽이 상수면 k, 3x + 1이면 ax + b, x²이면 ax² + bx + c, e^(3x)면 ke^(3x), sin 2x면 a sin 2x + b cos 2x예요. ¶ sin만 있어도 <b>cos까지 둘 다</b> 놓아야 해요. 미분하면 서로 바뀌니까요. ¶ 고른 모양이 여함수에 이미 있으면 0 = 오른쪽이 되어 안 풀려요. 그때 x를 곱해요. 중근이라 xe^(mx)까지 있으면 x²을 곱해요.
S 조건을 넣는 순서 :: ① 여함수 ② 특수적분 ③ 더해서 일반해 ④ y의 조건 ⑤ 미분해서 y′의 조건. ¶ 여함수에 조건을 먼저 넣으면 틀려요. 특수적분도 x = 0에서 값이 있기 때문이에요. ¶ 상수가 둘이니 조건도 둘이에요. “x → ∞일 때 y가 유한하다”도 조건이에요. 커지는 항의 상수가 0이라는 뜻이에요.
E Solve {d²y//dx²} + 4y = 8x, given y = 1 and {dy//dx} = 4 when x = 0. :: 조건까지 :: m² + 4 = 0, m = ±2i: A cos 2x + B sin 2x ~ 여함수예요. ;; try ax + b: 4ax + 4b = 8x, so a = 2, b = 0 ~ 특수적분은 2x예요. ;; A = 1, 2B + 2 = 4, B = 1: y = cos 2x + sin 2x + 2x ~ 더한 다음 조건을 넣어요.
E Solve {d²y//dx²} − y = 2eˣ (general solution). :: 겹칠 때 :: m = ±1: Aeˣ + Be⁻ˣ ~ 오른쪽의 eˣ가 이미 있어요. ;; try kxeˣ: y″ = k(x + 2)eˣ, so 2keˣ = 2eˣ, k = 1 ~ x를 곱해 시도해요. ;; y = Aeˣ + Be⁻ˣ + xeˣ ~ 더해요.
M dy/dx 앞의 계수를 1로 만들지 않고 적분인자를 구하는 실수.
T 보조방정식과 그 근을 꼭 적으세요. 여함수의 꼴은 거기서 나와서, 근이 맞으면 점수가 이어져요.
T 시도한 특수적분을 원래 식에 넣은 줄을 보이고 계수를 비교하세요.
W first-order linear=1계 선형; homogeneous equation=제차방정식; general solution=일반해; trial function=시도하는 꼴; repeated root=중근; initial conditions=처음 조건; bounded solution=유한한 해
Q The integrating factor of dy/dx + (1/x)y = 4 is… | 적분인자는? | x ; ln x ; 1/x ; eˣ | e^(ln x)예요.
Q For a right-hand side 5 sin x (not in the CF), try… | 무엇을 시도할까? | a sin x + b cos x ; a sin x only ; ax sin x ; 5 sin x | 미분하면 cos이 나와요.
Q 2 dy/dx + 6y = x. First… | 첫걸음은? | divide by 2 ; multiply by eˣ ; integrate both sides ; set y = 0 | 앞을 1로 만들어요.
Q If the auxiliary equation has roots 0 and −3, the CF is… | 여함수는? | A + Be^(−3x) ; Ax + Be^(−3x) ; Ae^(3x) ; (A + Bx)e^(−3x) | e⁰ = 1이에요.
Q The boundary conditions are applied to… | 조건은 어디에 넣을까? | the full general solution (CF + PI) ; the CF only ; the PI only ; the auxiliary equation | 더한 다음이에요.
`);
DM('x19', `
S 식에서 주기를 바로 읽기 :: {d²x//dt²} = −16x면 ω² = 16, ω = 4, 주기는 2π/4 = 1.57이에요. ω를 읽을 때 <b>루트를 씌우는 것</b>을 잊지 마세요. ¶ 정지에서 놓으면 cos, 가운데를 지나는 순간부터 재면 sin이에요. x = a cos ωt는 끝에서, x = a sin ωt는 가운데에서 시작한 모양이에요. ¶ 주기는 진폭과 상관없어요. 크게 흔들든 작게 흔들든 한 번 오가는 시간이 같아서 시계에 써요.
S 용수철에서 식 세우기 :: 질량 m, 용수철 상수 k면 힘은 −kx, 뉴턴의 법칙으로 m{d²x//dt²} = −kx예요. ω² = k/m이라 무거울수록 느리고 셀수록 빨라요. ¶ 평형 위치에서 잰 거리를 x로 놓으면 중력이 사라져서 식이 깨끗해져요. ¶ 막는 힘이 속도에 비례하면 −c{dx//dt}를 더하고, 밖에서 흔들면 오른쪽에 F cos pt가 생겨요. p가 ω와 비슷하면 흔들림이 아주 커져요(공명).
S 두 식을 하나로 :: {dx//dt} = x + 2y, {dy//dt} = 3x를 풀어요. ① 첫 식을 미분: x″ = x′ + 2y′ ② y′ = 3x를 넣기: x″ = x′ + 6x ③ m² − m − 6 = 0, m = 3, −2 ④ x = Ae^(3t) + Be^(−2t) ⑤ 첫 식에서 y = ½(x′ − x) = Ae^(3t) − {3//2}Be^(−2t). ¶ <b>y에 새 상수 C, D를 쓰면 안 돼요.</b> 반드시 x에서 끌어내야 해요.
E A mass on a spring satisfies {d²x//dt²} + 4{dx//dt} + 13x = 0. Describe the motion and find the general solution. :: 감쇠 판정 :: m² + 4m + 13 = 0, m = −2 ± 3i ~ 판별식이 16 − 52로 음수예요. ;; x = e^(−2t)(A cos 3t + B sin 3t) ~ 흔들리면서 줄어요. ;; light damping: oscillations with decreasing amplitude ~ 말로도 써요.
E In SHM the amplitude is 5 m and ω = 2. Find the speed when x = 3 and the maximum acceleration. :: 단진동의 두 공식 :: v² = 4(25 − 9) = 64 ~ v² = ω²(a² − x²)이에요. ;; v = 8 m/s ~ 속력이라 양수예요. ;; maximum acceleration = ω²a = 20 m/s² ~ 끝에서 가장 커요.
M ω²의 값을 ω로 읽는 실수. −9x면 ω = 3이에요.
T 감쇠를 설명할 때는 판별식의 부호, 이름, 실제로 어떻게 움직이는지 세 가지를 쓰세요.
T 연립식에서 처음 조건은 x(0)과 y(0)으로 주어져요. x′(0)은 첫 식에 넣어 구하세요.
W restoring force=되돌리는 힘; angular frequency=각진동수; equilibrium position=평형 위치; resonance=공명; damping term=감쇠항; eliminate y=y를 없애다; oscillate=진동하다
Q d²x/dt² = −9x. The value of ω is… | ω는? | 3 ; 9 ; −9 ; 81 | 루트를 씌워요.
Q The acceleration in SHM is greatest… | 가속도가 가장 큰 곳은? | at the ends of the motion ; at the centre ; halfway ; nowhere, it is constant | x가 가장 커요.
Q Doubling the amplitude of SHM makes the period… | 진폭을 두 배로 하면 주기는? | stay the same ; double ; halve ; four times as long | 진폭과 상관없어요.
Q A door closer that shuts the door quickly without swinging uses… | 흔들리지 않고 빨리 닫히는 문은? | critical damping ; light damping ; no damping ; resonance | 중근일 때예요.
Q After finding x(t) in a coupled system, y(t) is found by… | x를 구한 뒤 y는? | substituting x into the first equation ; writing a new solution with new constants ; integrating x ; setting y = x | 상수가 이어져 있어요.
`);
DM('x13', `
S 세제곱근을 그림과 함께 :: z³ = 8i를 풀어요. 8i는 크기 8, 각 90°. 세제곱근의 크기는 2, 각은 90°/3 = 30°부터 120°씩 더한 30°, 150°, 270°예요. ¶ 그래서 √3 + i, −√3 + i, −2i예요. 세 점이 정삼각형을 이뤄요. ¶ 하나를 찾으면 나머지는 <b>360° ÷ n씩 돌리면</b> 되니, 계산을 세 번 할 필요가 없어요.
S cos의 거듭제곱을 배각으로 :: z = cos θ + i sin θ면 z + {1//z} = 2 cos θ, zⁿ + {1//zⁿ} = 2 cos nθ예요. ¶ (2 cos θ)⁴ = (z + {1//z})⁴을 전개하면 z⁴ + 4z² + 6 + 4z⁻² + z⁻⁴이라 16 cos⁴θ = 2 cos 4θ + 8 cos 2θ + 6이에요. ¶ 이렇게 바꾸면 cos⁴θ를 바로 적분할 수 있어요. sin이면 z − {1//z} = 2i sin θ를 쓰고 i의 거듭제곱에 조심하세요.
S 단위근의 성질 :: ω = e^(2πi/3)이면 ω³ = 1이고 1 + ω + ω² = 0이에요. 원 위에 고르게 놓인 화살표를 더하면 제자리로 돌아오니까요. ¶ 그래서 (1 + ω)³ = (−ω²)³ = −ω⁶ = −1처럼 긴 계산이 한 줄로 끝나요. ¶ <b>높은 거듭제곱은 3으로 나눈 나머지</b>만 보면 돼요. ω¹⁰⁰ = ω예요.
E Use de Moivre’s theorem to express cos 3θ in terms of cos θ. :: 이항전개와 비교 :: (c + is)³ = c³ + 3ic²s − 3cs² − is³ ~ 전개해요. ;; real part: cos 3θ = c³ − 3cs² ~ 실수부만 비교해요. ;; = c³ − 3c(1 − c²) = 4cos³θ − 3cos θ ~ sin²을 바꿔요.
E Find (√3 + i)⁶. :: 높은 거듭제곱 :: modulus 2, argument {π//6} ~ 그림을 그려요. ;; 2⁶ = 64, 6 × {π//6} = π ~ 크기는 거듭제곱, 각은 곱하기. ;; 64(cos π + i sin π) = −64 ~ 각이 π예요.
M n제곱근을 하나만 쓰는 실수. 모두 n개이고 2π/n씩 떨어져 있어요.
T 답을 어떤 꼴로 쓰라는지 보세요. re^(iθ)인지, a + bi인지, 각의 범위가 정해져 있는지요.
T 근을 아르강 그림에 그리라면 원의 반지름과 첫 근의 각을 꼭 적으세요.
W nth root=n제곱근; complex exponential=복소지수; multiple angle=배수의 각; equally spaced=고르게 떨어진; vertices=꼭짓점들; cube root of unity=1의 세제곱근; geometric interpretation=기하학적 뜻
Q If ω is a complex cube root of 1, ω⁵ = … | ω⁵은? | ω² ; ω ; 1 ; −ω | ω³ = 1이에요.
Q z + 1/z for z = e^(iθ) is… | z + 1/z는? | 2 cos θ ; 2i sin θ ; 2 ; cos 2θ | 허수부가 지워져요.
Q The fifth roots of 32 all have modulus… | 32의 다섯제곱근의 크기는? | 2 ; 32 ; 5 ; 6.4 | 2⁵ = 32예요.
Q The angle between neighbouring sixth roots of a number is… | 이웃한 여섯제곱근 사이의 각은? | 60° ; 30° ; 90° ; 120° | 360° ÷ 6이에요.
Q e^(iπ/2) = … | e^(iπ/2)는? | i ; −1 ; 1 ; −i | 90° 돌린 1이에요.
`);
DM('x14', `
S 타원의 숫자를 모두 읽기 :: {x²//25} + {y²//9} = 1이면 a = 5, b = 3이에요. 이심률은 b² = a²(1 − e²)에서 9 = 25(1 − e²), e = {4//5}예요. ¶ 초점은 (±ae, 0) = (±4, 0), 준선은 x = ±a/e = ±6.25예요. ¶ 쌍곡선은 부호가 바뀌어 b² = a²(e² − 1)이에요. <b>큰 쪽이 a가 아니라 양수인 쪽이 a</b>라는 것도 달라요.
S 접선과 법선의 식 :: y² = 4ax 위의 점 (at², 2at)에서 기울기는 {dy//dx} = {2a//2at} = {1//t}예요. 그래서 접선은 ty = x + at², 법선은 y + tx = 2at + at³이에요. ¶ 외우지 않아도 돼요. 매개변수로 미분해서 직선의 식에 넣는 것뿐이에요. ¶ 두 접선이 만나는 점, 접선이 축과 만나는 점을 잇는 문제가 많아요. 모두 t로 쓰고 마지막에 t를 없애면 자취가 나와요.
S 자취 문제를 푸는 순서 :: P가 곡선 위를 움직일 때 중점 M의 자취를 구해요. ① P를 매개변수로 쓰기 ② M의 좌표를 t로 ③ t를 없애기. ¶ P(at², 2at)와 초점 (a, 0)의 중점은 X = {a(t² + 1)//2}, Y = at예요. t = Y/a를 넣으면 X = {Y²//2a} + {a//2}. 다시 포물선이에요. ¶ <b>X, Y라는 새 글자</b>를 쓰면 원래 곡선의 x, y와 안 헷갈려요.
E Find the eccentricity, foci and asymptotes of {x²//16} − {y²//9} = 1. :: 쌍곡선 읽기 :: 9 = 16(e² − 1), e = {5//4} ~ b² = a²(e² − 1)이에요. ;; foci (±5, 0) ~ ae = 5예요. ;; asymptotes y = ±{3//4}x ~ ±b/a예요.
E The line y = 2x + c is a tangent to {x²//4} + y² = 1. Find c. :: 접하는 조건 :: x² + 4(2x + c)² = 4 ~ 직선을 넣어요. ;; 17x² + 16cx + 4c² − 4 = 0; discriminant 0 ~ 한 번만 만나요. ;; 256c² = 68(4c² − 4), c² = 17, c = ±√17 ~ 접선이 두 개예요.
M 타원에서 y² 아래의 수가 더 큰데도 초점을 x축에 찍는 실수. 긴 축 위에 초점이 있어요.
T 곡선 이름, a, b, e를 먼저 한 줄로 적으면 뒤의 질문은 대부분 넣기만 하면 돼요.
T 접선 문제는 판별식 = 0과 미분 두 가지 길이 있어요. 점을 모르면 판별식, 점을 알면 미분이 빨라요.
W major axis / minor axis=장축 / 단축; vertex=꼭짓점; latus rectum=초점을 지나는 수직 현; rectangular hyperbola=직각쌍곡선; parametric point=매개변수로 쓴 점; condition for tangency=접하는 조건; chord=현
Q For x²/9 + y²/25 = 1 the foci are on… | 초점은 어디에? | the y-axis ; the x-axis ; the line y = x ; both axes | 25가 더 커서 긴 축이 y축이에요.
Q The rectangular hyperbola xy = c² can be written parametrically as… | 매개변수로 쓰면? | (ct, c/t) ; (c cos t, c sin t) ; (ct², 2ct) ; (t, t) | 곱하면 c²이에요.
Q The gradient of y² = 4ax at (at², 2at) is… | 기울기는? | 1/t ; t ; −t ; 2a | dy/dt ÷ dx/dt예요.
Q A line touches a conic when the resulting quadratic has… | 접하는 조건은? | equal roots ; no real roots ; two distinct roots ; roots of opposite sign | 판별식이 0이에요.
Q An ellipse with e close to 0 looks like… | 이심률이 0에 가까운 타원은? | a circle ; a straight line ; a parabola ; a very thin oval | 두 초점이 거의 겹쳐요.
`);
DM('x15', `
S 외적을 실수 없이 :: a = (1, 2, 3), b = (4, 0, −1)이면 첫 칸을 가리고 2 × (−1) − 3 × 0 = −2, 가운데를 가리고 <b>거꾸로</b> 3 × 4 − 1 × (−1) = 13, 끝을 가리고 1 × 0 − 2 × 4 = −8. a × b = (−2, 13, −8)이에요. ¶ 확인: a와 내적 −2 + 26 − 24 = 0, b와 내적 −8 + 0 + 8 = 0. 둘 다 0이니 맞아요. ¶ 이 확인은 10초면 끝나고, 틀리면 뒤가 모두 틀리니 반드시 하세요.
S 외적의 크기는 넓이 :: |a × b| = |a||b| sin θ는 두 벡터가 만드는 평행사변형의 넓이예요. 삼각형은 그 절반이에요. ¶ 나란하면 넓이가 0이라 외적도 0이에요. 그래서 a × b = 0이면 나란하다고 말할 수 있어요. ¶ 삼중곱 a · (b × c)는 상자의 부피, 사면체는 그 <b>6분의 1</b>이에요. 0이면 네 점이 한 평면 위에 있다는 뜻이에요.
S 평면의 식 세 가지 얼굴 :: ① r · n = d ② n₁x + n₂y + n₃z = d ③ r = a + sb + tc. 셋은 같은 평면이에요. ¶ ③에서 ②로 가려면 b × c로 법선을 구하고 a를 넣어 d를 정해요. ¶ 직선과 평면의 각은 sin으로 구해요. 법선과의 각이 φ면 직선과 평면의 각은 90° − φ니까 sin θ = {|b · n|//|b||n|}이에요.
E Find the volume of the tetrahedron with vertices O, A(1, 0, 2), B(3, 1, 0), C(0, 2, 1). :: 사면체의 부피 :: b × c = (1, −3, 6) ~ (3, 1, 0) × (0, 2, 1)이에요. ;; a · (b × c) = 1 + 0 + 12 = 13 ~ 삼중곱이에요. ;; {1//6} × 13 = 2.17 ~ 사면체는 6분의 1이에요.
E Find the angle between the line with direction (1, 2, 2) and the plane 2x + y − 2z = 5. :: 직선과 평면의 각 :: b · n = 2 + 2 − 4 = 0 ~ 법선 (2, 1, −2)와 내적해요. ;; sin θ = 0, θ = 0° ~ 법선과 수직이에요. ;; the line is parallel to the plane ~ 뜻까지 써요.
M 외적의 가운데 칸 부호를 반대로 쓰는 실수.
T 평면의 식을 구했으면 주어진 점을 모두 넣어 맞는지 확인한 줄을 쓰세요.
T 각을 물으면 예각을 답하는 것이 보통이에요. 내적이 음수면 절댓값을 쓰세요.
W area of a parallelogram=평행사변형의 넓이; tetrahedron=사면체; coplanar=한 평면 위에 있는; angle between planes=두 평면의 각; right-hand rule=오른손 법칙; perpendicular to both=둘 다에 수직인; magnitude of the cross product=외적의 크기
Q |a × b| represents… | 외적의 크기는? | the area of a parallelogram ; the volume of a box ; the angle between a and b ; the sum of the lengths | 두 벡터가 두 변이에요.
Q i × j = … | i × j는? | k ; −k ; 0 ; 1 | 오른손 법칙이에요.
Q a · (b × c) = 0 means the vectors are… | 삼중곱이 0이면? | coplanar ; perpendicular ; equal ; unit vectors | 상자가 납작해요.
Q The angle between two planes equals the angle between their… | 두 평면의 각은? | normals ; direction vectors ; intersections with axes ; position vectors | 법선끼리의 각이에요.
Q A triangle has |AB × AC| = 14. Its area is… | 삼각형의 넓이는? | 7 ; 14 ; 28 ; 3.5 | 절반이에요.
`);
DM('x20', `
S 수선의 발을 끝까지 :: P(4, 5, 1)에서 평면 x + 2y − 2z = 3까지 내려가요. 법선 방향 직선은 (4 + t, 5 + 2t, 1 − 2t)예요. ¶ 평면에 넣으면 4 + t + 10 + 4t − 2 + 4t = 3, 9t = −9, t = −1. 수선의 발은 (3, 3, 3)이에요. ¶ 거리는 |t| × |n| = 1 × 3 = 3. 공식으로도 {|4 + 10 − 2 − 3|//3} = 3. <b>반사한 점</b>은 t를 두 배로 해서 t = −2, (2, 1, 5)예요.
S 두 평면이 만나는 직선 :: x + y + z = 6과 x − y + 2z = 5를 봐요. 방향은 (1, 1, 1) × (1, −1, 2) = (3, −1, −2)예요. ¶ 지나는 점은 z = 0처럼 <b>쉬운 값을 하나 정해서</b> 구해요. x + y = 6, x − y = 5면 x = 5.5, y = 0.5. ¶ r = (5.5, 0.5, 0) + t(3, −1, −2)예요. 점은 사람마다 달라도 돼요. 방향이 비례하면 같은 직선이에요.
S 꼬인 두 직선의 거리 :: 고가도로와 아래 길 사이의 가장 짧은 거리예요. 두 길에 모두 수직인 방향 n = b₁ × b₂를 구하고, 아무 점 두 개를 이은 벡터를 n 방향으로 재요. ¶ [[d = {|(a₂ − a₁) · n|//|n|}]] ¶ 0이 나오면 만나는 거예요. 나란한 직선이면 n = 0이라 이 공식을 못 써요. 그때는 한 점에서 다른 직선까지의 거리로 구해요.
E Find the shortest distance between r = (1, 0, 0) + s(1, 1, 0) and r = (0, 0, 3) + t(1, −1, 0). :: 꼬인 직선의 거리 :: n = (1, 1, 0) × (1, −1, 0) = (0, 0, −2) ~ 둘 다에 수직이에요. ;; a₂ − a₁ = (−1, 0, 3); dot n = −6 ~ 아무 점 두 개를 이어요. ;; {|−6|//2} = 3 ~ n의 크기로 나눠요.
E Find the reflection of P(1, 1, 7) in the plane x + y + 2z = 4. :: 평면에 비춘 점 :: line: (1 + t, 1 + t, 7 + 2t) ~ 법선 방향이에요. ;; 2 + 2t + 14 + 4t = 4, t = −2: foot (−1, −1, 3) ~ 수선의 발이에요. ;; t = −4: P′(−3, −3, −1) ~ 두 배로 가요.
M 직선이 평면과 나란한지 볼 때 b와 n이 나란한지 보는 실수. b · n = 0이어야 나란해요.
T 거리 공식은 상수를 왼쪽으로 옮긴 뒤 쓰세요. n₁x + n₂y + n₃z − d예요. 부호를 가장 많이 틀려요.
T 그림(직선 하나, 평면 하나, 법선 하나)을 간단히 그리면 무엇을 구할지 분명해져요.
W reflected point=비춘 점; distinct planes=서로 다른 평면; contained in the plane=평면 안에 있는; vector equation of a plane=평면의 벡터 방정식; shortest distance between lines=두 직선의 가장 짧은 거리; common point=공통점; substitute into=~에 넣다
Q A line lies in a plane when b · n = 0 and… | 직선이 평면 안에 있으려면 또 무엇이? | a point of the line satisfies the plane equation ; the line passes through the origin ; b = n ; the plane passes through the origin | 나란하면서 한 점이 들어가야 해요.
Q The distance from the origin to 2x − y + 2z = 12 is… | 원점에서 평면까지는? | 4 ; 12 ; 6 ; 36 | 12 ÷ 3이에요.
Q The reflection of a point uses … the parameter t of the foot. | 반사한 점은 수선의 발의 t를 몇 배? | twice ; half ; the same as ; minus | 같은 거리를 한 번 더 가요.
Q Two skew lines have shortest distance along… | 꼬인 직선의 가장 짧은 거리는 어느 방향? | b₁ × b₂ ; b₁ + b₂ ; a₂ − a₁ always ; b₁ | 둘 다에 수직이에요.
Q Substituting a line into a plane gives 5 = 5. This means… | 5 = 5가 나오면? | the line lies in the plane ; there is no intersection ; there is one point ; an error was made | 모든 t에서 맞아요.
`);
DM('x16', `
S 모델링 문제를 푸는 다섯 줄 :: ① 무엇이 변하는지 글자로 정하기(단위 포함) ② 가정 쓰기 ③ 식 세우기 ④ 풀기 ⑤ <b>상황의 말로 답하고 믿을 만한지 따지기</b>. ¶ 예: 물탱크에 분당 3 L가 들어오고 들어 있는 양의 5%가 새요. V를 리터, t를 분으로 놓으면 {dV//dt} = 3 − 0.05V예요. ¶ 풀지 않고도 알 수 있어요. 변화가 0이 되는 V = 60에서 멈춰요. 60 L보다 적으면 늘고, 많으면 줄어요.
S 가정마다 결과가 어느 쪽으로 틀릴까 :: 공기 저항을 무시하면 속력과 거리가 실제보다 크게 나와요. 줄의 무게를 무시하면 장력이 어디서나 같다고 놓는 거예요. 물체를 점으로 보면 회전과 크기를 버린 거예요. ¶ 인구 모델에서 “먹이가 끝없다”고 하면 먼 미래를 너무 크게 예측해요. ¶ 가정을 물으면 <b>무시한 것 → 그래서 예측이 큰지 작은지 → 고친다면 어떻게</b> 세 마디로 쓰세요.
S 모델을 견주는 법 :: 두 모델이 있으면 잔차(실제 − 예측)를 봐요. 작고, 0의 위아래에 제멋대로 흩어져 있으면 좋은 모델이에요. ¶ 잔차가 U자처럼 무늬를 그리면 식의 모양이 틀린 거예요. 직선으로 맞춘 자료가 사실은 휘어 있는 거죠. ¶ 항을 많이 넣으면 자료에는 딱 맞지만 새 자료를 못 맞혀요. 비슷하게 맞으면 간단한 쪽을 고르는 것이 원칙이에요.
E A tank satisfies {dV//dt} = 3 − 0.05V with V = 0 at t = 0. Find V in terms of t and the long-term volume. :: 처음부터 끝까지 :: ∫{1//3 − 0.05V} dV = ∫dt, so −20 ln(3 − 0.05V) = t + c ~ 변수를 갈라요. ;; 3 − 0.05V = 3e^(−0.05t) ~ V = 0을 넣어 정리해요. ;; V = 60(1 − e^(−0.05t)) → 60 L ~ 오래 지나면 60 L에서 멈춰요.
E A linear model gives residuals −4, 1, 3, 2, −3 in order of x. Comment on the model. :: 잔차 읽기 :: the residuals are negative, positive, then negative ~ 차례로 부호를 봐요. ;; this is a pattern, not random scatter ~ 무늬가 있어요. ;; a curved (e.g. quadratic) model would be better ~ 고칠 방법까지 써요.
M 답을 식으로만 끝내고 상황의 말로 바꾸지 않는 실수.
T 단위를 처음 정할 때와 답할 때 두 번 쓰세요. 모델링 문제는 단위에 점수가 있는 때가 많아요.
T 한계를 물으면 이 상황에만 맞는 말을 쓰세요. “It may not be accurate”는 점수가 없어요.
W define variables=변수를 정하다; steady state=변하지 않는 상태; prediction=예측; light string=무게를 무시한 줄; logistic model=로지스틱 모델; overfitting=지나치게 맞추기; validate=맞는지 확인하다
Q For dP/dt = 0.1P(1 − P/500) with P(0) > 0, what value does P approach as t increases without bound? | 초기 인구가 양수일 때 시간이 충분히 지나면 P는 어디에 가까워질까요? | 500 ; 0.1 ; 50 ; 5000 | 0과 500이 평형점이에요. 0과 500 사이에서는 증가하고 500보다 크면 감소하므로 양수에서 시작하면 500에 가까워져요.
Q A good set of residuals looks like… | 좋은 잔차의 모습은? | small random scatter about zero ; a U shape ; a straight line upwards ; all positive values | 무늬가 없어야 해요.
Q Modelling a car as a particle ignores… | 차를 점으로 보면 무시하는 것은? | its size and rotation ; its mass ; its speed ; its position | 질량은 남아 있어요.
Q Between two models that fit equally well, choose… | 똑같이 잘 맞으면? | the simpler one ; the one with more terms ; the newer one ; either at random | 새 자료를 더 잘 맞혀요.
Q “The model is only valid for t ≤ 10” is a statement about its… | 이 문장은 무엇에 대한 것? | limitation ; residual ; variable ; solution | 쓸 수 있는 범위예요.
`);

;
// IEN_SAFE8_V1
/* Integrated Maths 보강: 왜 그런지, 답안 요령, 용어, 개념 확인 문제. 형식은 deeptech.js의 DM */
DM('m1', `
S 근의 공식은 어디서 나왔을까 :: x² + 6x + 2 = 0을 봐요. 한 변이 x인 정사각형에 3x짜리 띠 두 개를 붙이면 (x + 3)²에서 모서리 9만 모자라요. 그래서 (x + 3)² = 7, x = −3 ± √7이에요. ¶ 이것을 <b>완전제곱</b>이라고 해요. a, b, c 문자로 똑같이 하면 근의 공식이 나와요. 외운 공식이 사실은 정사각형 맞추기였던 거예요. ¶ 그래프로는 (x + 3)² − 7의 꼭짓점이 (−3, −7)이라는 것까지 한 번에 알려 줘요.
T 풀이 방법을 고르는 순서: 인수분해가 바로 보이면 인수분해, 안 보이면 공식, 최솟값을 물으면 완전제곱이에요.
T 답을 원래 식에 넣어 확인하는 데는 20초면 돼요. 특히 연립방정식은 두 식에 모두 넣어 보세요.
W factorise=인수분해하다; quadratic formula=근의 공식; complete the square=완전제곱을 만들다; coefficient=계수; substitute=대입하다; eliminate=없애다 (소거); expand=전개하다
Q x² + 8x + 3 written as a completed square is… | 완전제곱으로 쓰면? | (x + 4)² − 13 ; (x + 4)² + 3 ; (x + 8)² − 61 ; (x + 4)² − 16 | 4² = 16을 더했으니 다시 빼요.
Q The discriminant of 2x² + 3x + 5 = 0 is… | 판별식은? | −31 ; 49 ; 31 ; −40 | 9 − 40이에요. 음수라 실근이 없어요.
Q Two straight lines are parallel and different. Their simultaneous equations have… | 나란한 두 직선의 연립방정식은? | no solution ; one solution ; two solutions ; infinitely many solutions | 만나지 않아요.
`);
DM('m2', `
S 음수를 곱하면 왜 뒤집힐까 :: 3 &lt; 5예요. 양쪽에 −1을 곱하면 −3과 −5가 돼요. 수직선에서 거울처럼 뒤집혀서 이제 −3이 더 커요. ¶ 그래서 음수로 곱하거나 나눌 때만 부등호가 돌아서요. 더하거나 빼는 것은 두 수가 함께 옆으로 가는 것뿐이라 순서가 안 바뀌어요. ¶ 헷갈리면 x를 부등호가 큰 쪽으로 옮겨 <b>양수로 만드는 것</b>이 가장 안전해요. x로 나누는 것은 하지 마세요. x가 음수인지 모르니까요.
T 이차부등식은 그림을 작게 그리고 칠한 부분을 표시하세요. 그림이 있으면 방법 점수가 생겨요.
T 답이 두 덩어리면 “or”를 쓰고, 정수만 물으면 숫자를 하나하나 적으세요.
W strict inequality=등호 없는 부등식; critical values=경계가 되는 값; reverse the sign=부호를 뒤집다; number line=수직선; region=영역; set of values=값의 범위; range=범위
Q Which integers satisfy −3 &lt; 2x ≤ 6? | 만족하는 정수는? | −1, 0, 1, 2, 3 ; −3, −2, −1, 0, 1, 2, 3 ; 0, 1, 2, 3 ; −1, 0, 1, 2 | −1.5 &lt; x ≤ 3이에요.
Q Why should you not divide x² &lt; 4x by x? | x로 나누면 안 되는 까닭은? | x could be negative or zero. ; x is always positive. ; 4 is even. ; x² is negative. | 부호를 모르면 뒤집어야 할지 알 수 없어요.
Q The solution of x² ≥ 9 is… | 해는? | x ≤ −3 or x ≥ 3 ; x ≥ 3 ; −3 ≤ x ≤ 3 ; x ≥ ±3 | 축 위에 있는 두 덩어리예요.
`);
DM('m3', `
S 로그 법칙을 말로 이해하기 :: log₂ 8 = 3은 “2를 세 번 곱하면 8”이에요. log₂ 4 = 2는 두 번. 8 × 4는 2를 다섯 번 곱한 거니까 log₂ 32 = 3 + 2 = 5예요. ¶ 곱하기가 <b>횟수의 더하기</b>로 바뀌는 거예요. 나누기는 횟수의 빼기, 거듭제곱은 횟수의 곱하기가 돼요. ¶ 그래서 log(A + B)는 간단히 할 수 없어요. 더하기에는 횟수를 합칠 규칙이 없거든요. 소리(데시벨)와 지진(규모)도 로그라서 1이 커지면 10배예요.
T 로그 방정식의 답은 꼭 원래 식에 넣어 보세요. log 안이 음수나 0이 되면 버리고 그 까닭을 쓰세요.
T 지수에 x가 있으면 “take logs of both sides”를 쓰고 시작하세요. 그 줄에 점수가 있어요.
W power=거듭제곱; root=거듭제곱근; negative index=음의 지수; fractional index=분수 지수; laws of logarithms=로그 법칙; reject=버리다; exponential equation=지수방정식
Q log₃ 81 = … | log₃ 81은? | 4 ; 27 ; 3 ; 9 | 3⁴ = 81이에요.
Q log a − log b equals… | 로그의 빼기는? | log(a/b) ; log(a − b) ; log a ÷ log b ; log(ab) | 횟수의 빼기는 나누기예요.
Q Combining the logs in log₂ x + log₂(x + 2) = 3 gives x(x + 2) = 8. Why must x = −4 be rejected? | 로그를 합쳐 얻은 방정식의 후보 중 x = −4를 제외하는 이유는? | The log of a negative number is not defined. ; It is not an integer. ; It is too small. ; Logs are always even. | (x − 2)(x + 4) = 0이므로 후보는 2와 −4예요. 원래 식은 x와 x + 2가 모두 양수여야 하므로 2만 가능해요.
`);
DM('m4', `
S 나머지정리는 왜 맞을까 :: 17 ÷ 5는 몫 3, 나머지 2라서 17 = 5 × 3 + 2예요. 다항식도 똑같이 f(x) = (x − 2)Q(x) + R이에요. ¶ 여기에 x = 2를 넣으면 (x − 2)가 0이 되어 몫이 무엇이든 사라지고 f(2) = R만 남아요. <b>나누지 않고도 나머지를 아는 까닭</b>이에요. ¶ R = 0이면 딱 나누어떨어져서 (x − 2)가 인수예요. 그래프로는 x = 2에서 축과 만난다는 뜻이고요.
T 삼차식을 인수분해할 때는 상수항의 약수(±1, ±2, ±3, …)부터 넣어 보고, f(1) = …처럼 시도한 값을 적으세요.
T (2x − 1)로 나누면 x = ½을 넣어요. (x + 3)이면 −3이에요. 부호를 한 번 더 보세요.
W divisor=나누는 식; factor theorem=인수정리; remainder theorem=나머지정리; long division=긴 나눗셈; rational expression=분수식; common factor=공통인수; vertical asymptote=세로 점근선
Q f(x) = x³ − 4x + 1. The remainder when divided by (x + 2) is… | (x + 2)로 나눈 나머지는? | 1 ; −15 ; 17 ; 0 | f(−2) = −8 + 8 + 1이에요.
Q f(3) = 0 tells you that… | f(3) = 0이면? | (x − 3) is a factor ; (x + 3) is a factor ; 3 is the remainder ; f has degree 3 | 나머지가 0이에요.
Q To divide by (2x + 1), substitute… | (2x + 1)로 나눌 때 넣을 값은? | x = −1/2 ; x = 1/2 ; x = −1 ; x = 2 | 나누는 식이 0이 되는 값이에요.
`);
DM('m13', `
S 기울기를 곱하면 왜 −1일까 :: 오른쪽 3, 위 2로 가는 화살표의 기울기는 {2//3}예요. 이것을 90° 돌리면 왼쪽 2, 위 3이 되어 기울기가 −{3//2}이에요. ¶ 가로와 세로가 <b>자리를 바꾸고 하나는 부호가 바뀌는</b> 거예요. 그래서 곱하면 늘 −1이에요. ¶ 원의 접선 문제도 이것 하나로 풀려요. 반지름과 접선이 수직이니, 중심에서 점까지의 기울기를 구해 뒤집고 부호를 바꾸면 끝이에요.
T 원의 식을 완전제곱으로 고친 줄을 남기세요. 중심과 반지름을 한눈에 확인할 수 있어요.
T 직선과 원이 몇 번 만나는지는 직선을 원의 식에 넣어 판별식을 보면 돼요. 양수 2번, 0이면 접선, 음수면 안 만나요.
W gradient=기울기; y-intercept=y절편; perpendicular bisector=수직이등분선; diameter=지름; chord=현; distance formula=거리 공식; line segment=선분
Q A line has gradient 3/4. A perpendicular line has gradient… | 수직인 직선의 기울기는? | −4/3 ; 4/3 ; −3/4 ; 3/4 | 뒤집고 부호를 바꿔요.
Q A line touches a circle at exactly one point. The discriminant is… | 한 점에서 닿으면 판별식은? | 0 ; positive ; negative ; 1 | 접선이에요.
Q The radius of x² + y² − 4x = 5 is… | 반지름은? | 3 ; √5 ; 9 ; 5 | (x − 2)² + y² = 9예요.
`);
DM('m5', `
S 정의역과 치역은 왜 따질까 :: 자판기에 외국 동전을 넣을 수 없듯이, 함수에도 넣을 수 없는 수가 있어요. {1//x − 2}에는 2를, √x에는 음수를 못 넣어요. 넣을 수 있는 수의 모임이 정의역(domain), 나오는 수의 모임이 치역(range)이에요. ¶ 역함수에서는 <b>둘이 자리를 바꿔요</b>. 거꾸로 돌리는 기계니까요. ¶ x²은 2와 −2가 모두 4를 내서 거꾸로 돌리면 답이 둘이에요. 그래서 x ≥ 0처럼 반쪽만 써야 역함수가 있어요.
T fg(x)는 g를 먼저 하는 거예요. x에 가까운 것부터 한다고 외우고, 중간값을 답안에 적으세요.
T 역함수를 구했으면 숫자 하나로 확인하세요. f(2) = 5면 f⁻¹(5) = 2여야 해요.
W domain=정의역; range=치역; composite function=합성함수; one-to-one=일대일; vertex=꼭짓점; decay=감쇠, 줄어듦; model=모델 (현실을 나타낸 식)
Q The domain of f(x) = √(x − 3) is… | 정의역은? | x ≥ 3 ; x ≤ 3 ; x &gt; 0 ; all x | 루트 안이 0 이상이어야 해요.
Q f(x) = 2x + 1 and g(x) = x². gf(x) = … | gf(x)는? | (2x + 1)² ; 2x² + 1 ; 4x² + 1 ; 2x³ + x² | f를 먼저 해요.
Q A value falls by 15% each year. The multiplier is… | 해마다 곱하는 수는? | 0.85 ; 0.15 ; 1.15 ; −0.15 | 85%가 남아요.
`);
DM('m15', `
S 부호표로 확인하기 :: y = (x + 2)(x − 1)(x − 3)에 구간마다 숫자를 하나씩 넣어 봐요. x = −3이면 (−)(−)(−) = 음수, x = 0이면 (+)(−)(−) = 양수, x = 2면 (+)(+)(−) = 음수, x = 4면 양수예요. ¶ 그래서 아래에서 올라와 위, 아래, 다시 위로 가요. <b>근을 지날 때마다 괄호 하나의 부호가 바뀌는 것</b>이에요. ¶ 제곱인 괄호는 부호가 안 바뀌니 축에 닿기만 하고 되돌아가요. 이 표 하나로 그래프를 믿을 수 있어요.
T 스케치에는 x절편, y절편, 끝의 방향, 닿는지 지나는지 네 가지를 꼭 표시하세요.
T 거꾸로 식을 찾을 때는 y = a(…)(…)(…)처럼 a를 빠뜨리지 말고, 남은 한 점을 넣어 a를 구하세요.
W degree=차수; factor=인수; x-intercept=x절편; positive / negative region=양수 / 음수 구간; sign table=부호표; symmetrical=대칭인; triple root=삼중근
Q y = −x³ + 2x goes… as x → +∞. | x가 아주 커지면? | down to −∞ ; up to +∞ ; to 0 ; to 2 | 앞의 계수가 음수예요.
Q At a triple root such as (x − 1)³, the graph… | 삼중근에서 그래프는? | flattens and crosses the axis ; touches and turns back ; misses the axis ; has an asymptote | 평평해지면서 지나가요.
Q y = 2(x + 1)(x − 4)². The y-intercept is… | y절편은? | 32 ; −8 ; 16 ; 8 | 2 × 1 × 16이에요.
`);
DM('m9', `
S 사인법칙은 왜 성립할까 :: 삼각형의 꼭짓점 C에서 AB로 수선을 내려요. 그 높이는 왼쪽에서 보면 b sin A, 오른쪽에서 보면 a sin B예요. 같은 높이니까 b sin A = a sin B, 곧 {a//sin A} = {b//sin B}예요. ¶ 넓이 ½ab sin C도 같은 그림이에요. 밑변 a, 높이 b sin C니까요. ¶ 코사인법칙은 피타고라스에 <b>직각이 아닌 만큼을 고치는 항</b> −2ab cos C를 붙인 거예요. C가 90°면 이 항이 0이 되어 피타고라스로 돌아가요.
T 어떤 법칙을 쓸지: 마주 보는 변과 각의 짝이 하나라도 있으면 사인, 두 변과 끼인각이나 세 변이면 코사인이에요.
T 사인으로 각을 구하면 둔각일 수도 있어요(180° − 답). 그림과 맞는지 한 줄로 따져 보세요.
W sine rule / cosine rule=사인법칙 / 코사인법칙; Pythagoras’ theorem=피타고라스 정리; angle of elevation=올려다본 각; bearing=방위각; unit circle=단위원; radian=라디안; arc=호
Q Given three sides of a triangle, find an angle using the… | 세 변을 알 때 각은? | cosine rule ; sine rule ; tangent ratio ; area formula | 마주 보는 짝이 없어요.
Q sin⁻¹(0.5) = 30°. Another angle with the same sine is… | 사인 값이 같은 다른 각은? | 150° ; 60° ; 210° ; 330° | 180° − 30°예요.
Q The area of a triangle with sides 6 and 10 and included angle 30° is… | 넓이는? | 15 ; 30 ; 60 ; 26 | ½ × 6 × 10 × ½이에요.
`);
DM('m14', `
S 대관람차로 그래프 이해하기 :: 반지름 1인 대관람차가 오른쪽 끝에서 출발해요. 돌아간 각이 x일 때 <b>높이가 sin x, 오른쪽으로 나간 거리가 cos x</b>예요. ¶ 0°에서 높이는 0, 90°에서 1, 180°에서 0, 270°에서 −1. 이 높이를 옆으로 펼쳐 그린 것이 sin 그래프예요. cos은 1에서 출발하는 것도 보이죠. ¶ tan은 원점에서 그 자리까지 이은 줄의 기울기예요. 90°면 줄이 곧추서서 기울기가 정해지지 않으니 그래프가 끊어져요.
T y = A sin Bx + D를 물으면 진폭 A, 주기 360° ÷ B, 가운데 선 D를 차례로 적고 그리세요.
T 방정식의 해를 구할 때 구간을 먼저 옮기세요. 0 ≤ x ≤ 180에서 sin 2x면 2x는 0에서 360까지예요.
W wave=물결; trough / crest=골 / 마루; horizontal stretch=가로로 늘이기; symmetry=대칭; exact value=정확한 값; undefined=정해지지 않는; cycle=한 바퀴 (한 번의 반복)
Q The period of y = cos(x/2) is… | 주기는? | 720° ; 180° ; 360° ; 90° | 360 ÷ ½이에요.
Q The minimum value of y = 3 − 2 sin x is… | 최솟값은? | 1 ; −2 ; 5 ; 3 | sin x = 1일 때 3 − 2예요.
Q On a unit circle, cos x is the… | 단위원에서 cos x는? | x-coordinate of the point ; y-coordinate of the point ; radius ; arc length | 가로 위치예요.
`);
DM('m6', `
S 표준편차를 이야기로 :: 두 버스가 모두 평균 10분 만에 와요. A는 늘 9–11분, B는 1분일 때도 20분일 때도 있어요. 평균은 같지만 믿을 수 있는 정도가 달라요. ¶ 표준편차는 “평균에서 <b>보통 얼마나 떨어져 있나</b>”예요. 차이를 그냥 더하면 +와 −가 지워져 0이 되니까, 제곱해서 평균을 내고 루트로 되돌려요. ¶ 그래서 단위가 원래 자료와 같아요. 분산은 단위가 분²이라 뜻을 말하기 어려워요.
T 두 자료를 비교하라면 평균(또는 중앙값) 하나, 퍼진 정도 하나를 <b>상황의 말</b>로 쓰세요. “A반이 평균이 높고, 표준편차가 작아 더 고르다”처럼요.
T 이상값이 있으면 중앙값과 IQR, 없으면 평균과 표준편차를 고르고 까닭을 쓰세요.
W mode=최빈값; range=범위; interquartile range (IQR)=사분위 범위; variance=분산; frequency density=도수밀도; class width=계급의 폭; box plot=상자 그림
Q Every value in a data set increases by 5. The standard deviation… | 모든 값에 5를 더하면 표준편차는? | stays the same ; increases by 5 ; doubles ; becomes 5 | 퍼진 정도는 그대로예요.
Q Every value is multiplied by 3. The mean and standard deviation are… | 모두 3배 하면? | both multiplied by 3 ; both unchanged ; multiplied by 3 and 9 ; increased by 3 | 단위를 바꾼 것과 같아요.
Q Frequency density equals… | 도수밀도는? | frequency ÷ class width ; frequency × class width ; class width ÷ frequency ; total ÷ frequency | 넓이가 도수가 되게 하려고요.
`);
DM('m7', `
S 왜 어떤 때는 더하고 어떤 때는 곱할까 :: 주사위 한 번에 1 <b>또는</b> 2가 나오는 것은 가능한 칸이 늘어나니 더해요. {1//6} + {1//6}. 1이 나오고 <b>그리고</b> 동전 앞면이 나오는 것은 통과해야 할 문이 하나 더 생기니 작아져요. {1//6} × {1//2}. ¶ 겹치는 것이 있으면 두 번 센 것을 한 번 빼요. 그래서 P(A 또는 B) = P(A) + P(B) − P(둘 다)예요. ¶ “적어도 하나”는 경우가 너무 많으니 <b>1 − 하나도 없음</b>이 언제나 빨라요.
T 나무그림의 가지마다 확률을 적고, 한 점에서 나온 가지의 합이 1인지 확인하세요.
T 순서가 여러 가지인지 꼭 세세요. 빨강 하나, 파랑 하나는 “빨강 먼저”와 “파랑 먼저” 두 경우예요.
W event=사건; outcome=결과; sample space=표본공간; complement=여사건; tree diagram=나무그림; with replacement=다시 넣고; permutation / combination=순열 / 조합
Q P(A) = 0.7. P(not A) = … | A가 아닐 확률은? | 0.3 ; 0.7 ; 1.7 ; 0 | 1에서 빼요.
Q Two independent events have probabilities 0.5 and 0.4. P(both) = … | 둘 다 일어날 확률은? | 0.2 ; 0.9 ; 0.1 ; 0.7 | 독립이면 곱해요.
Q A fair six-sided die is rolled twice independently. The probability of at least one six is… | 공정한 육면체 주사위를 독립적으로 두 번 던질 때 6이 한 번 이상 나올 확률은? | 11/36 ; 1/3 ; 1/36 ; 25/36 | 두 번 모두 6이 아닐 확률은 25/36이에요. 1 − 25/36 = 11/36이에요.
`);
DM('m10', `
S 속도계는 순간을 어떻게 알까 :: 한 시간에 60 km를 갔다면 평균 속도는 60이에요. 하지만 속도계는 지금 이 순간을 보여 줘요. 1분, 1초, 0.1초 동안의 평균으로 <b>구간을 점점 줄이면</b> 한 값에 가까워지는데, 그것이 순간 속도예요. ¶ 그래프에서는 두 점을 이은 선이 한 점에서의 접선으로 다가가요. ¶ x²에서 (x + h)² − x² = 2xh + h², h로 나누면 2x + h. h를 0으로 보내면 2x만 남아요. 이것이 거듭제곱 규칙의 시작이에요.
T 미분하기 전에 루트와 분수를 x의 거듭제곱으로 고친 줄을 쓰세요. √x = x^(½), 1/x² = x⁻²이에요.
T “rate of change”를 물으면 단위까지 써요. 거리/시간이면 m/s, 비용/개수면 £/개예요.
W derivative=도함수; limit=극한; normal=법선; increasing / decreasing=증가하는 / 감소하는; instantaneous=순간의; power rule=거듭제곱 규칙; notation=표기법
Q Differentiate 5x³ − 2/x. | 미분하면? | 15x² + 2/x² ; 15x² − 2/x² ; 5x² + 2 ; 15x² − 2 | −2x⁻¹을 미분하면 +2x⁻²이에요.
Q The gradient of the normal where dy/dx = 5 is… | 법선의 기울기는? | −1/5 ; 5 ; 1/5 ; −5 | 접선과 수직이에요.
Q In first principles, h tends to… | 정의로 미분할 때 h는? | 0 ; 1 ; infinity ; x | 구간을 점점 줄여요.
`);
DM('m11', `
S 왜 기울기가 0인 곳일까 :: 산꼭대기에서는 한 걸음 앞도 뒤도 내려가는 길이라 그 순간은 평평해요. 아직 오르막이면 더 올라갈 수 있으니 꼭대기가 아니에요. ¶ 그래서 최대나 최소를 찾을 때 <b>평평한 곳만 후보로</b> 남기는 거예요. 하지만 평평해도 계단참처럼 계속 올라가는 곳(변곡점)이 있으니 종류를 꼭 확인해요. ¶ 구간이 정해져 있으면 끝도 후보예요. 산을 오르다 만 자리가 그 구간에서는 가장 높을 수 있으니까요.
T 문장제는 ① 그림 ② 구할 것을 식으로 ③ 조건으로 글자를 하나로 줄이기 ④ 미분 = 0 ⑤ 최대인지 확인 ⑥ 단위. ③까지가 절반의 점수예요.
T 두 번째 미분으로 확인한 줄을 반드시 쓰세요. “d²y/dx² &lt; 0, so it is a maximum.”
W objective=목표 (크게나 작게 할 것); constraint=조건, 제약; turning point=꺾이는 점; surface area=겉넓이; volume=부피; perimeter=둘레; feasible=가능한
Q d²y/dx² = −4 at a stationary point. It is a… | 어떤 점일까? | maximum ; minimum ; point of inflection ; root | 음수면 우산 모양이에요.
Q On a closed interval, the greatest value can occur… | 닫힌 구간에서 최댓값은 어디에? | at a stationary point or an endpoint ; only at x = 0 ; only where y = 0 ; never at an endpoint | 끝도 확인해요.
Q Profit is greatest when… | 이윤이 최대인 때는? | marginal revenue = marginal cost ; revenue is zero ; cost is zero ; price is highest | R′ − C′ = 0이에요.
`);
DM('m12', `
S 넓이가 왜 거꾸로 미분일까 :: 수도꼭지에서 분당 3 L가 나오면 5분 동안 15 L예요. 속도–시간 그래프에서 이것은 가로 5, 세로 3인 직사각형의 넓이죠. 속도가 변해도 얇은 직사각형으로 나눠 더하면 돼요. ¶ 그런데 쌓인 물의 양을 미분하면 속도가 나와요. 그러니 <b>속도에서 쌓인 양으로 가는 것은 미분을 되감는 것</b>이에요. 이 놀라운 연결이 미적분의 기본정리예요. ¶ 축 아래의 넓이가 음수로 나오는 것도 물이 빠져나가는 것이라고 생각하면 자연스러워요.
T 넓이를 물으면 그래프를 그려 축을 지나는지 먼저 보세요. 지나면 나눠서 크기를 더해요.
T 정적분은 [ ] 안에 적분한 식을 쓰고, 위를 넣은 것과 아래를 넣은 것을 괄호로 따로 쓰세요. 부호 실수가 줄어요.
W antiderivative=원시함수; constant of integration=적분상수; upper / lower limit=위끝 / 아래끝; accumulated=쌓인; boundary=경계; strip=조각, 띠; net area=부호가 있는 넓이
Q ∫ 1/x² dx = … | 적분하면? | −1/x + c ; 1/x + c ; −2/x³ + c ; ln x² + c | x⁻²은 −x⁻¹이 돼요.
Q A region lies below the x-axis. Its definite integral is… | 축 아래 영역의 정적분은? | negative ; positive ; zero ; undefined | 넓이는 크기로 써요.
Q dV/dt = 6t. The volume added from t = 0 to t = 2 is… | 0에서 2까지 늘어난 부피는? | 12 ; 6 ; 24 ; 3 | [3t²]이에요.
`);
DM('m8', `
S 좋은 비판 문장 만들기 :: “이 모델은 부정확하다”는 누구나 쓸 수 있어서 점수가 없어요. <b>무엇이, 왜, 그래서 어떻게</b>가 있어야 해요. ¶ 예: “자료는 2–10시간까지뿐이라(무엇이), 20시간을 넣으면 범위를 벗어난다. 사람은 지치니까 점수가 계속 오르지 않을 것이다(왜). 그래서 예측 80점은 실제보다 클 것이다(그래서).” ¶ 이 세 마디를 외워 두면 어떤 모델이 나와도 쓸 수 있어요. 고칠 방법까지 붙이면 만점에 가까워요.
T 상관관계를 말할 때는 강한지 약한지, 양인지 음인지, 그리고 상황의 말로 무슨 뜻인지까지 쓰세요.
T 표본을 비판할 때는 누가 빠졌는지, 그래서 결과가 어느 쪽으로 치우칠지 쓰세요.
W interpolation=자료 안에서 예측하기; correlation=상관관계; lurking variable=숨은 변수; representative=대표하는; reliability=믿을 만한 정도; consent=동의; anonymous=익명의
Q Predicting inside the range of the data is called… | 자료의 범위 안에서 예측하는 것은? | interpolation ; extrapolation ; correlation ; causation | 밖이면 extrapolation이에요.
Q Which is the best criticism of a model? | 가장 좋은 비판은? | It ignores air resistance, so the predicted speed is too high. ; It is not accurate. ; It uses numbers. ; It could be better. | 무엇이, 그래서 어떻게가 있어요.
Q Collecting personal data ethically requires… | 개인 자료를 윤리적으로 모으려면? | informed consent ; a large sample only ; a computer ; a graph | 무엇에 쓰는지 알리고 동의를 받아요.
`);
DM('n1', `
S 연쇄법칙을 톱니바퀴로 :: 작은 톱니가 한 바퀴 돌 때 중간 톱니가 3바퀴, 중간이 한 바퀴 돌 때 큰 것이 2바퀴 돌면, 작은 것 하나에 큰 것은 3 × 2 = 6바퀴예요. <b>변하는 비율은 곱해져요</b>. ¶ y = (x² + 1)⁵이면 안쪽 u = x² + 1은 x의 2x배로, y는 u의 5u⁴배로 변하니 곱해서 10x(x² + 1)⁴이에요. ¶ 곱의 법칙은 직사각형이에요. 가로 u와 세로 v가 함께 조금 늘면, 늘어난 넓이는 옆 띠 v du와 위 띠 u dv의 합이에요.
T 어떤 법칙을 쓰는지 “Using the chain rule, u = …”라고 쓰고 du/dx도 따로 적으세요.
T 정류점을 구해야 하면 공통인수로 묶은 꼴이 필요해요. 전개하지 말고 괄호를 살려 두세요.
W inner / outer function=안쪽 / 바깥쪽 함수; factorise the derivative=도함수를 묶다; numerator / denominator=분자 / 분모; simplify=간단히 하다; nested=겹쳐진; differentiate with respect to x=x로 미분하다; common factor=공통인수
Q Differentiate (4x + 1)⁶. | 미분하면? | 24(4x + 1)⁵ ; 6(4x + 1)⁵ ; 4(4x + 1)⁵ ; 24(4x + 1)⁶ | 안쪽의 4를 곱해요.
Q For y = u/v, the numerator of dy/dx is… | 몫의 법칙에서 위는? | v u′ − u v′ ; u v′ − v u′ ; u′v′ ; v u′ + u v′ | 순서를 바꾸면 부호가 틀려요.
Q y = x(x − 3)⁴ needs… | 필요한 법칙은? | both the product rule and the chain rule ; only the quotient rule ; only the power rule ; no rule | 곱해진 두 덩어리, 그리고 괄호의 안쪽이 있어요.
`);
DM('n7', `
S 양성인데 왜 확률이 낮을까 :: 천 명 가운데 10명이 병이 있고, 검사는 병이 있으면 90%, 없으면 5%가 양성이라고 해요. 양성은 9명(진짜) + 약 50명(가짜) = 59명이에요. ¶ 양성인 사람 중 정말 아픈 사람은 9 ÷ 59, 약 15%뿐이에요. 병이 드물면 <b>건강한 사람이 워낙 많아서</b> 거짓 양성이 더 많이 나오기 때문이에요. ¶ 이렇게 천 명으로 바꿔 세어 보면 공식 없이도 풀리고, 왜 그런지도 보여요.
T “given that” 뒤에 있는 것이 분모예요. 그 말에 밑줄을 긋고 시작하세요.
T 독립인지 물으면 P(A | B)와 P(A)를 숫자로 비교하고 “so they are (not) independent”로 맺으세요.
W prior information=미리 아는 정보; reduced sample space=줄어든 표본공간; false positive=거짓 양성; joint probability=함께 일어날 확률; dependent=독립이 아닌; reverse conditional=거꾸로 묻는 조건부; contingency table=분할표
Q P(A and B) = 0.12 and P(B) = 0.3. P(A | B) = … | 조건부 확률은? | 0.4 ; 0.036 ; 0.42 ; 2.5 | 0.12 ÷ 0.3이에요.
Q In P(A | B), the denominator is… | 분모는? | P(B) ; P(A) ; P(A and B) ; 1 | B가 일어난 세계만 봐요.
Q A test for a rare disease gives many false positives because… | 드문 병에서 거짓 양성이 많은 까닭은? | most people tested are healthy ; the test is always wrong ; the disease is common ; probabilities add to more than 1 | 건강한 사람의 수가 훨씬 많아요.
`);
DM('n2', `
S e는 어디서 나왔을까 :: £1을 1년에 100% 이자로 맡기면 £2, 반년마다 50%씩 두 번 주면 £2.25, 매달 주면 £2.61이에요. 이자를 끝없이 자주 주면 £2.718…에서 멈춰요. 그 수가 e예요. ¶ 그래서 e는 <b>끊임없이 자라는 것</b>을 나타내는 데 딱 맞아요. eˣ의 기울기가 자기 높이와 똑같은 것도 “많을수록 그만큼 빨리 자란다”는 뜻이에요. ¶ ln은 거꾸로 “이만큼 자라는 데 얼마나 걸렸나”를 물어요. 그래서 ln x의 기울기는 1/x, 갈수록 느려져요.
T 삼각함수를 미분한다면 계산기가 RAD인지부터 확인하세요.
T e^(kx)는 지수가 내려오지 않아요. ke^(kx)이지 kxe^(kx − 1)이 아니에요.
W continuous growth=연속적인 성장; Euler’s number=오일러 수 e; inverse of e^(x)=eˣ의 역함수 (ln); trigonometric derivative=삼각함수의 도함수; initial value=처음 값; decay model=감쇠 모델; tends to=~에 가까워지다
Q Differentiate e^(−3x). | 미분하면? | −3e^(−3x) ; e^(−3x) ; −3xe^(−3x − 1) ; 3e^(−3x) | 지수의 −3이 앞으로 나와요.
Q Differentiate ln(5x). | 미분하면? | 1/x ; 5/x ; 1/(5x) ; 5 ln x | ln 5 + ln x라서 5는 사라져요.
Q The gradient of y = eˣ at x = 0 is… | x = 0에서 기울기는? | 1 ; 0 ; e ; −1 | 높이가 1이라 기울기도 1이에요.
`);
DM('n8', `
S 이항 공식을 이야기로 만들기 :: 자유투 성공률이 0.6인 사람이 5번 던져 3번 넣을 확률을 봐요. “성공, 성공, 성공, 실패, 실패”의 확률은 0.6³ × 0.4²이에요. ¶ 그런데 순서는 여러 가지예요. 다섯 자리 가운데 성공할 세 자리를 고르는 방법이 ⁵C₃ = 10가지라 <b>10을 곱해요</b>. 0.3456이에요. ¶ 공식의 세 부분이 “순서의 수 × 성공들 × 실패들”이라는 것만 알면 외울 것이 없어요. 평균이 np인 것도 5번 던져 0.6이면 3번이라는 당연한 말이에요.
T 이항분포를 쓰는 까닭을 물으면 네 조건을 <b>문제의 상황으로</b> 쓰세요. “Each packet is independent…”처럼요.
T “more than 3”은 1 − P(X ≤ 3), “at least 3”은 1 − P(X ≤ 2)예요. 숫자를 몇 개 적어 보고 정하세요.
W discrete=띄엄띄엄한 (이산); probability distribution=확률분포; expectation=기댓값; cumulative probability=누적 확률; fixed number of trials=정해진 횟수; parameter=모수; fair game=공정한 게임
Q X ~ B(20, 0.1). E(X) = … | 평균은? | 2 ; 0.1 ; 20 ; 1.8 | np예요.
Q P(X &gt; 4) equals… | P(X &gt; 4)는? | 1 − P(X ≤ 4) ; 1 − P(X ≤ 5) ; P(X ≤ 4) ; 1 − P(X = 4) | 5부터예요.
Q Drawing cards without replacement is not binomial because… | 다시 안 넣고 뽑으면 이항이 아닌 까닭은? | the probability changes each time ; there are only two outcomes ; the number of trials is fixed ; cards are discrete | 독립이 아니에요.
`);
DM('n3', `
S 치환은 이름표 바꾸기 :: ∫2x(x² + 1)³ dx가 어려워 보이는 것은 괄호 안이 복잡해서예요. x² + 1에 u라는 이름표를 붙이면 (u)³이 되고, 남은 2x dx는 <b>마침 du와 똑같아요</b>. 그래서 ∫u³ du만 남아요. ¶ 될지 안 될지는 “안쪽을 미분한 것이 바깥에 있나?”로 바로 알아요. 숫자배만 다르면 앞에서 맞춰 주면 돼요. x가 남으면 다른 방법을 찾아야 해요. ¶ 미분해서 되돌아오는지 확인하면 틀릴 수가 없어요.
T u, du/dx, 바뀐 구간 세 가지를 옆에 따로 적으세요. 구간을 바꿨다면 x로 되돌릴 필요가 없어요.
T f′(x)/f(x) 꼴은 “the numerator is the derivative of the denominator”라고 한마디 쓰고 ln으로 끝내세요.
W reverse=되돌리다; change of variable=변수 바꾸기; change the limits=구간을 바꾸다; adjust the constant=상수를 맞추다; absolute value=절댓값; recognise the pattern=모양을 알아보다; composite=겹쳐진
Q ∫ x eˣ² dx (e to the power x²) uses u = … | 알맞은 치환은? | x² ; x ; eˣ ; 1/x | 미분하면 2x라 바깥의 x와 맞아요.
Q With u = x² + 1, the limits x = 0 and x = 2 become… | 바뀐 구간은? | 1 and 5 ; 0 and 2 ; 0 and 4 ; 1 and 3 | u에 넣어요.
Q ∫ cos x/sin x dx = … | 적분하면? | ln|sin x| + c ; ln|cos x| + c ; tan x + c ; −ln|sin x| + c | 위가 아래의 미분이에요.
`);
DM('n9', `
S z는 “몇 걸음 떨어졌나” :: 영어 70점과 수학 65점 중 어느 쪽이 더 잘한 걸까요? 영어는 평균 60, 표준편차 10이라 z = 1. 수학은 평균 50, 표준편차 6이라 z = 2.5예요. 수학이 훨씬 잘한 거예요. ¶ z는 평균에서 <b>표준편차 몇 개만큼</b> 떨어졌는지예요. 단위와 크기가 다른 것을 같은 자로 재게 해 줘요. ¶ 외워 둘 것은 68–95–99.7이에요. 1걸음 안에 68%, 2걸음 안에 95%, 3걸음이면 거의 모두예요. 답이 이것과 어긋나면 계산을 다시 보세요.
T 종 모양을 그리고 구할 부분을 칠하세요. 왼쪽 넓이인지 오른쪽 넓이인지 그림에서 정해져요.
T N(μ, σ²)의 둘째 수는 분산이에요. N(50, 16)이면 σ = 4예요. 루트를 씌운 줄을 쓰세요.
W symmetric=대칭인; z-score=z점수; tail=꼬리; percentile=백분위수; standard normal=표준정규분포; continuous variable=연속변수; area under the curve=곡선 아래의 넓이
Q X ~ N(100, 15²). The z-score of 130 is… | 130의 z는? | 2 ; 30 ; 15 ; 0.13 | 30 ÷ 15예요.
Q P(Z &lt; −1) is equal to… | 같은 값은? | P(Z &gt; 1) ; P(Z &lt; 1) ; 1 − P(Z &gt; 1) ; 0 | 좌우 대칭이에요.
Q For a continuous variable, P(X = 5) is… | 연속변수에서 P(X = 5)는? | 0 ; 0.5 ; 1 ; 0.05 | 선에는 넓이가 없어요.
`);
DM('n4', `
S 어려운 적분을 쉬운 적분으로 맞바꾸기 :: 부분적분은 문제를 푸는 것이 아니라 <b>더 쉬운 문제로 바꾸는 거래</b>예요. ∫x eˣ dx에서 x를 미분하면 1이 되어 남는 것이 ∫eˣ dx뿐이에요. 잘한 거래죠. ¶ 거꾸로 eˣ를 미분하고 x를 적분하면 ½x²eˣ가 되어 더 나빠져요. 그래서 u는 <b>미분하면 간단해지는 쪽</b>을 골라요. ¶ ln x는 적분할 줄 모르니 무조건 u예요. ∫ln x dx도 1 × ln x로 보면 풀려요.
T u, du, dv, v를 네 칸 표로 쓰세요. 공식에 넣을 때 부호만 조심하면 돼요.
T 정적분이면 uv 부분에도 구간을 넣는 것을 잊지 마세요. [uv]라고 괄호를 쳐 두세요.
W parts=부분; exact answer=정확한 답; repeat the process=한 번 더 하다; cyclic=되돌아오는; integrable=적분할 수 있는; formula booklet=공식집; leading term=앞의 항
Q For ∫ x² eˣ dx, integration by parts is used… | 부분적분을 몇 번? | twice ; once ; three times ; never | x²이 두 번 미분해야 사라져요.
Q In ∫ u dv = uv − …, the missing term is… | 빠진 항은? | ∫ v du ; ∫ u dv ; ∫ v dv ; uv′ | 맞바꾼 적분이에요.
Q For ∫ x sin x dx, choose u = … | u는 무엇으로? | x ; sin x ; cos x ; x sin x | 미분하면 1이 돼요.
`);
DM('n10', `
S 왜 “제곱”의 합을 작게 할까 :: 점들을 지나는 선은 끝없이 많아요. 회귀직선은 각 점에서 선까지의 <b>세로 거리(잔차)를 제곱해 더한 것</b>이 가장 작은 선이에요. 그냥 더하면 위아래가 지워져서 엉뚱한 선도 0이 되거든요. ¶ 제곱하면 멀리 떨어진 점이 크게 벌을 받아요. 그래서 이상값 하나가 선을 확 끌어당겨요. 그리기 전에 산점도를 꼭 봐야 하는 까닭이에요. ¶ r이 0에 가까워도 관계가 없다는 뜻은 아니에요. U자 모양이면 r은 0인데 관계는 뚜렷해요.
T 기울기 b를 풀이할 때는 “x가 1 늘 때마다 y가 평균 b씩 는다/준다”에 단위와 상황을 넣으세요.
T 절편 a의 뜻이 말이 안 되면(공부 0시간에 −5점) “not meaningful here”라고 써도 점수예요.
W scatter diagram=산점도; least squares=최소제곱; gradient b=기울기 b; intercept a=절편 a; strong / weak correlation=강한 / 약한 상관; outlier effect=이상값의 영향; prediction=예측
Q The residual is… | 잔차는? | observed − predicted ; predicted + observed ; x − y ; observed ÷ predicted | 실제에서 예측을 빼요.
Q r = 0 means there is… | r = 0의 뜻은? | no linear correlation ; no relationship of any kind ; a perfect relationship ; an error | 직선 관계가 없을 뿐이에요.
Q Which value of r shows the strongest correlation? | 가장 강한 상관은? | −0.92 ; 0.85 ; 0.4 ; −0.1 | 부호가 아니라 크기를 봐요.
`);
DM('n5', `
S 접선으로 미끄러져 내려가기 :: 곡선이 축과 만나는 곳을 모를 때, 아는 점에서 접선을 그어요. 접선은 직선이라 <b>축과 만나는 곳을 바로 알 수 있어요</b>. 그 자리로 옮겨 다시 접선을 긋기를 되풀이해요. ¶ 접선의 기울기 f′은 높이 f(x₀)를 가로 이동으로 나눈 것이니, 가로 이동 = f/f′. 그만큼 빼면 새 x예요. 공식이 저절로 나왔죠. ¶ 놀랍게도 맞는 자릿수가 한 번마다 거의 두 배씩 늘어요. 계산기가 루트를 순식간에 구하는 방법이에요.
T 근이 있다는 것을 보일 때는 f(a)와 f(b)의 값, 부호가 다르다는 말, <b>연속이라는 말</b> 세 가지가 필요해요.
T 소수 둘째 자리까지 맞는지 보이려면 2.085와 2.095처럼 반 칸 앞뒤의 부호를 확인하세요.
W continuous function=연속함수; approximation=근삿값; tangent line=접선; diverge=발산하다; interval=구간; accurate to 3 decimal places=소수 셋째 자리까지 정확한; iterate=되풀이하다
Q f(1) = −3 and f(2) = 4, and f is continuous. This shows… | 이것으로 알 수 있는 것은? | a root lies between 1 and 2 ; the root is 1.5 ; there is no root ; f is linear | 음수에서 양수로 가려면 0을 지나야 해요.
Q x₁ = x₀ − f(x₀)/f′(x₀) finds where the … meets the x-axis. | 무엇이 축과 만나는 점일까? | tangent at x₀ ; curve ; normal at x₀ ; y-axis | 접선이에요.
Q To confirm a root is 1.53 to 2 d.p., check signs at… | 확인할 두 값은? | 1.525 and 1.535 ; 1.52 and 1.54 ; 1.5 and 1.6 ; 1.53 only | 반올림의 경계예요.
`);
DM('n11', `
S 국을 저어서 한 숟갈 :: 국의 간을 볼 때 다 마시지 않고 한 숟갈만 먹어요. 단, <b>잘 저어야</b> 해요. 위에만 뜨면 싱거울 수 있으니까요. 표본도 고루 섞여 있어야 전체를 말해 줘요. ¶ 표본을 키우면 평균이 덜 흔들려요. 흔들림(표준오차)은 σ/√n이라, 반으로 줄이려면 <b>네 배</b>를 조사해야 해요. ¶ 95% 신뢰구간은 “이런 방법으로 백 번 만들면 약 95개가 진짜 평균을 담는다”는 뜻이에요. 진짜 평균은 가만히 있고 그물이 움직이는 거예요.
T 구간을 구했으면 주장한 값이 그 안에 있는지 보고 “there is no evidence against the claim”처럼 조심스럽게 쓰세요.
T 표본을 뽑는 방법을 물으면 명단 → 번호 → 난수 순서로 실제로 할 일을 쓰세요.
W simple random sampling=단순 무작위 표집; systematic sampling=일정한 간격 표집; quota sampling=할당 표집; margin of error=오차 한계; critical value 1.96=임계값 1.96; sampling frame=표본을 뽑을 명단; census=전수조사
Q For a normal mean with known σ and fixed confidence level, to halve the width of the z-interval, the sample size must be… | 모표준편차와 신뢰수준이 고정된 정규모집단 평균의 z 신뢰구간 폭을 반으로 줄이려면? | four times as large ; twice as large ; half as large ; ten times as large | 구간 폭은 2zσ/√n이에요. √n이 두 배가 되려면 n은 네 배가 돼야 해요.
Q Choosing every 10th name on a list is… | 열 번째마다 뽑는 것은? | systematic sampling ; stratified sampling ; quota sampling ; a census | 일정한 간격이에요.
Q The standard error of the mean is… | 표준오차는? | σ/√n ; σ/n ; σ² ; nσ | 표본평균의 흔들림이에요.
`);
DM('n6', `
S 어림이 왜 쓸모 있을까 :: 강의 단면, 땅의 넓이, 하루 전기 사용량은 식이 없고 잰 값만 있어요. 사다리꼴로 나누면 <b>식이 없어도 넓이를 구할 수 있어요</b>. ¶ 크게 나올지 작게 나올지는 그림 하나로 알아요. 곡선이 아래로 볼록(그릇)이면 윗변이 곡선 위로 지나가서 크게, 우산 모양이면 작게 나와요. ¶ 조각을 두 배로 늘리면 오차가 약 4분의 1로 줄어요. 그래서 두 번 계산해 차이를 보면 얼마나 믿을 만한지 알 수 있어요.
T h, 표, 공식에 넣은 줄, 답 네 단계를 쓰세요. 양 끝은 한 번, 가운데는 두 번이에요.
T 크게 나오는 까닭을 물으면 “the curve is convex, so the trapezia lie above the curve”라고 쓰세요.
W trapezium / trapezia=사다리꼴 (단수 / 복수); equal width=같은 폭; numerical method=수치적 방법; convex / concave=아래로 볼록 / 위로 볼록; actual value=실제 값; refine=더 정확하게 하다; tabulated values=표의 값
Q With h = 2 and y = 1, 4, 5, the trapezium rule gives… | 사다리꼴 공식의 값은? | 14 ; 10 ; 20 ; 7 | (2/2)(1 + 5 + 8)이에요.
Q For a concave curve, the trapezium rule gives… | 우산 모양이면? | an underestimate ; an overestimate ; the exact value ; zero | 윗변이 곡선 아래로 지나가요.
Q For which function is the trapezium rule exact? | 정확한 값이 나오는 것은? | a straight line ; a quadratic ; eˣ ; sin x | 윗변이 그래프와 겹쳐요.
`);
DM('n12', `
S “버리지 않는다”와 “맞다”는 다르다 :: 재판에서 증거가 모자라면 “무죄 판결”이지 “결백이 증명됐다”가 아니에요. 가설검정도 H₀를 <b>버리거나, 버리지 못하거나</b> 둘뿐이에요. 맞다고 증명하는 일은 없어요. ¶ p값은 “H₀가 맞다고 할 때 이만큼이나 그보다 이상한 결과가 나올 확률”이에요. 0.03이면 백 번에 세 번 있을 일이라, 우연이라고 하기에는 너무 이상하다고 보는 거예요. ¶ 유의수준 5%는 억울한 유죄(맞는 H₀를 버리는 것)를 5%까지 참겠다는 약속이에요.
T 결론은 두 문장이에요. ① H₀를 버리는지 ② 상황의 말로. “There is sufficient evidence at the 5% level that the mean has decreased.”
T 양측검정이면 5%를 양쪽에 2.5%씩 나눠요. “changed”면 양측, “increased/decreased”면 단측이에요.
W test statistic=검정통계량; p-value=p값; sufficient evidence=충분한 증거; Type I error=제1종 오류 (맞는 H₀를 버림); acceptance region=채택역; claim=주장; in context=상황에 맞게
Q p = 0.08 at the 5% significance level. You should… | 어떻게 해야 할까? | not reject H₀ ; reject H₀ ; accept H₁ ; change the level to 10% | 0.05보다 커요.
Q “The mean has increased” gives the alternative hypothesis… | 대립가설은? | μ &gt; μ₀ ; μ ≠ μ₀ ; μ &lt; μ₀ ; μ = μ₀ | 방향이 있으니 단측이에요.
Q A Type I error is… | 제1종 오류는? | rejecting H₀ when it is true ; not rejecting H₀ when it is false ; using the wrong sample ; a calculation mistake | 억울한 유죄예요.
`);

;
/* Technical, Further 시험형 문제 더하기. 씨앗이 있는 난수라 열 때마다 숫자가 바뀌고 문항 수와 배점은 그대로다 */
{
const F = (a, b) => `<span class="fr"><i>${a}</i><i>${b}</i></span>`, P = (u, q, ko, c, g) => ({ u, q, ko, c, g }), H = (s, t, q, ko, ...p) => ({ s, t, q, ko, p }), U = x => `<sup>${x}</sup>`;
const n = (x, d = 2) => { const v = +(+x).toFixed(d); return String(v === 0 ? 0 : v).replace('-', '−'); }, fx = (x, d = 2) => (+x).toFixed(d).replace('-', '−'), k = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a), fr = (a, b) => { const g = gcd(a, b) * (b < 0 ? -1 : 1); a /= g; b /= g; return b === 1 ? n(a) : (a < 0 ? '−' : '') + F(Math.abs(a), b); };
const mx = (...v) => { const w = Math.sqrt(v.length); return `<span class="mtx"${w > 2 ? ` style="grid-template-columns:repeat(${w},auto)"` : ''}>${v.map(x => `<i>${typeof x === 'number' ? n(x) : x}</i>`).join('')}</span>`; };
/* 계수와 문자를 이어 식으로: [[2,'x²'],[-3,'x'],[1,'']] → 2x² − 3x + 1 */
const L = t => { const o = t.filter(z => z[0]).map(([c, v], i) => { const a = Math.abs(c), s = (a === 1 && v ? '' : n(a, 3)) + v; return i ? (c < 0 ? ' − ' : ' + ') + s : (c < 0 ? '−' : '') + s; }); return o.join('') || '0'; };
const vec = v => '(' + v.map(x => n(x)).join(', ') + ')', dot = (a, b) => a.reduce((t, x, i) => t + x * b[i], 0), sub = (a, b) => a.map((x, i) => x - b[i]), cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const root = m => { let a = 1, b = m; for (let i = 2; i * i <= b; i++) while (b % (i * i) === 0) { b /= i * i; a *= i; } return b === 1 ? String(a) : (a === 1 ? '' : a) + '√' + b; }, deg = x => x * 180 / Math.PI, r10 = x => n(x, 1);
const N = {
  ht11: r => { const a = r.p([4, 8, 12, 16]), x = r.p([0.01, 0.005]), e = 1 + a * x / 2 - a * a * x * x / 8, t = Math.sqrt(1 + a * x);
    return H('tech', '루트를 이항전개로', `f(x) = (1 + ${a}x)${U('½')}`, '지수가 분수인 이항전개예요.',
      P('t2', 'Expand f(x) in ascending powers of x, up to and including the term in x³.', 'x³항까지 전개하세요.', [[1, 'x항', `½(${a}x) = ${a / 2}x`], [1, 'x²항', `${F('½(−½)', '2')}(${a}x)² = −${a * a / 8}x²`], [1, 'x³항', `${F('½(−½)(−1½)', '6')}(${a}x)³ = ${a ** 3 / 16}x³`]]),
      P('t2', 'State the set of values of x for which the expansion is valid.', '전개가 맞는 x의 범위를 쓰세요.', [[1, '범위', `|${a}x| &lt; 1, so |x| &lt; ${F(1, a)}`]]),
      P('t2', `Use the terms up to x² with x = ${x} to estimate √${n(1 + a * x, 3)}, and find the percentage error to 1 significant figure.`, 'x²항까지 써서 어림하고 오차의 비율을 구하세요.', [[1, '넣기', `1 + ${n(a / 2 * x, 4)} − ${n(a * a / 8 * x * x, 6)}`], [1, '어림값', n(e, 6)], [1, '오차', `${F(`|${n(e, 6)} − ${n(t, 6)}|`, n(t, 6))} × 100 ≈ ${Number((Math.abs(e - t) / t * 100).toPrecision(1)).toFixed(Math.max(0, -Math.floor(Math.log10(Math.abs(e - t) / t * 100))))}%`]])); },
  ht12: r => { const A = r(1, 4), B = r.p([1, 2, 3, -1]), p = 2 * A - B, q = A + B;
    return H('tech', '부분분수로 나눠 전개하기', `f(x) = ${F(L([[p, 'x'], [q, '']]), '(1 − x)(1 + 2x)')}`, '나눈 다음 각각 전개해요.',
      P('t4', `Write f(x) in the form ${F('A', '1 − x')} + ${F('B', '1 + 2x')}.`, 'A와 B를 구하세요.', [[1, '분모 없애기', `${L([[p, 'x'], [q, '']])} = A(1 + 2x) + B(1 − x)`], [1, 'x = 1을 넣음', `${n(p + q)} = 3A, so A = ${A}`], [1, 'x = −½을 넣음', `${n(q - p / 2)} = 1.5B, so B = ${n(B)}`]]),
      P('t2', 'Hence expand f(x) up to and including the term in x².', 'x²항까지 전개하세요.', [[1, '첫째 분수', `${A === 1 ? '' : A}(1 + x + x² + …)`], [1, '둘째 분수', `${B === 1 ? '' : B === -1 ? '−' : n(B)}(1 − 2x + 4x² − …)`], [1, '더하기', L([[A + B, ''], [A - 2 * B, 'x'], [A + 4 * B, 'x²']]) + ' + …']]),
      P('t2', 'State the values of x for which the expansion is valid, giving a reason.', '맞는 범위와 까닭을 쓰세요.', [[1, '두 조건', '|x| &lt; 1 and |2x| &lt; 1'], [1, '둘 다 맞는 쪽', '|x| &lt; ½, the smaller interval']])); },
  ht13: r => { const [p, q] = r.p([[3, 4], [2, 3], [2, 5], [4, 5], [3, 5]]), b = q - p, c = p * q, t1 = deg(Math.acos(1 / p)), t2 = deg(Math.acos(-1 / q)), y = r.p([['(1 − cos²θ)(1 + cot²θ) ≡ 1', '1 − cos²θ ≡ sin²θ and 1 + cot²θ ≡ cosec²θ', 'sin²θ × cosec²θ = 1'], ['(sec θ − 1)(sec θ + 1) ≡ tan²θ', '(sec θ − 1)(sec θ + 1) = sec²θ − 1', 'sec²θ − 1 ≡ tan²θ'], ['tan θ + cot θ ≡ sec θ cosec θ', `tan θ + cot θ = ${F('sin²θ + cos²θ', 'sin θ cos θ')}`, `= ${F(1, 'sin θ cos θ')} = sec θ cosec θ`]]);
    return H('tech', 'sec와 tan이 섞인 방정식', `tan²θ + ${b === 1 ? '' : b} sec θ = ${c - 1}, 0° ≤ θ ≤ 360°`.replace('+  sec', '+ sec'), '한 종류로 바꿔서 풀어요.',
      P('t3', `Show that the equation can be written as sec²θ + ${b === 1 ? '' : b}sec θ − ${c} = 0.`, 'sec만 있는 식으로 고치세요.', [[1, '항등식', 'tan²θ ≡ sec²θ − 1'], [1, '정리', `sec²θ − 1 + ${b === 1 ? '' : b}sec θ − ${c - 1} = 0`]]),
      P('t3', 'Solve the equation, giving your answers to 1 decimal place.', '방정식을 푸세요.', [[1, '인수분해', `(sec θ − ${p})(sec θ + ${q}) = 0`], [1, 'cos으로 바꾸기', `cos θ = ${F(1, p)} or cos θ = −${F(1, q)}`], [1, '첫째 식의 두 해', `θ = ${r10(t1)}°, ${r10(360 - t1)}°`], [1, '둘째 식의 두 해', `θ = ${r10(t2)}°, ${r10(360 - t2)}°`]]),
      P('t3', `Prove the identity ${y[0]}.`, '항등식을 증명하세요.', [[1, '첫 줄', y[1]], [1, '끝맺음', y[2]]])); },
  ht14: r => { const R = r.p([6, 8, 10, 12, 15]), a = r.p([0.8, 1.2, 1.5, 1.8, 2.1]), s = R * R * a / 2, t = R * R * Math.sin(a) / 2, c = 2 * R * Math.sin(a / 2);
    return H('tech', '부채꼴과 활꼴', `A sector OAB of a circle has radius ${R} cm and angle ${a} radians.`, '중심이 O인 부채꼴이에요.',
      P('t3', 'Find the length of the arc AB and the perimeter of the sector.', '호의 길이와 부채꼴의 둘레를 구하세요.', [[1, '호', `s = rθ = ${R} × ${a} = ${n(R * a)} cm`], [1, '둘레', `${n(R * a)} + 2 × ${R} = ${n(R * a + 2 * R)} cm`]]),
      P('t3', 'Find the area of the segment cut off by the chord AB.', '현 AB가 잘라 낸 활꼴의 넓이를 구하세요.', [[1, '부채꼴', `½ × ${R}² × ${a} = ${n(s)} cm²`], [1, '삼각형', `½ × ${R}² × sin ${a} = ${n(t)} cm²`], [1, '빼기', `${fx(s - t, 1)} cm²`]]),
      P('t3', 'Find the length of the chord AB.', '현 AB의 길이를 구하세요.', [[1, '반으로 나눔', `AB = 2 × ${R} sin ${n(a / 2)}`], [1, '답', `${fx(c, 1)} cm`]])); },
  ht15: r => { const N0 = r.p([200, 400, 500, 800]), T = r.p([3, 4, 5, 6]), K = Math.log(2) / T, t = r.p([7, 9, 10]), G = r.p([10, 20, 50]), v = N0 * 2 ** (t / T);
    return H('tech', '두 배가 되는 시간', `A population of bacteria is modelled by N = ${N0}e<sup>kt</sup>, where t is in hours. The population doubles every ${T} hours.`, '세균의 수를 나타낸 모델이에요.',
      P('t5', 'Show that k = ' + F('ln 2', T) + '.', 'k의 값을 보이세요.', [[1, '식', `${2 * N0} = ${N0}e<sup>${T}k</sup>`], [1, '로그', `${T}k = ln 2`]]),
      P('t5', `Find the population when t = ${t}, to 3 significant figures.`, `${t}시간 뒤의 수를 구하세요.`, [[1, '넣기', `N = ${N0}e<sup>${t} × ${fx(K, 4)}</sup>`], [1, '답', k(+v.toPrecision(3))]]),
      P('t5', `Find the time taken for the population to reach ${G} times its initial value.`, `처음의 ${G}배가 되는 때를 구하세요.`, [[1, '식', `${G} = e<sup>kt</sup>`], [1, '답', `t = ${F('ln ' + G, 'k')} = ${fx(Math.log(G) / K, 1)} hours`]]),
      P('t5', `Find the rate of increase when t = ${t}, and give one limitation of the model.`, '느는 빠르기와 모델의 한계를 쓰세요.', [[1, '미분', `${F('dN', 'dt')} = kN = ${fx(K, 4)} × ${k(+v.toPrecision(3))} ≈ ${k(+(K * v).toPrecision(2))} per hour`], [1, '한계', 'The population cannot grow without limit, because food and space run out.']])); },
  ht16: r => { const Ta = r.p([18, 20, 22]), T0 = r.p([80, 90, 95]), t1 = r.p([5, 10]), d = T0 - Ta, d1 = r.p([0.8, 0.75, 0.7]), T1 = Ta + d * d1, K = -Math.log(d1) / t1, Tg = r.p([40, 45, 50]);
    return H('tech', '식어 가는 커피', `Coffee at ${T0} °C is left in a room at ${Ta} °C. The rate of cooling is proportional to the difference between its temperature T and the room temperature. After ${t1} minutes, T = ${n(T1, 1)}.`, '온도의 차이에 비례해서 식어요.',
      P('t10', 'Write down a differential equation for T.', 'T에 대한 미분방정식을 쓰세요.', [[1, '식', `${F('dT', 'dt')} = −k(T − ${Ta}), k &gt; 0`]]),
      P('t10', `Show that T = ${Ta} + ${d}e<sup>−kt</sup>.`, 'T를 t로 나타낸 식을 보이세요.', [[1, '변수 가르기', `∫${F(1, `T − ${Ta}`)} dT = −∫k dt`], [1, '적분', `ln(T − ${Ta}) = −kt + c`], [1, '처음 값', `t = 0, T = ${T0} gives e<sup>c</sup> = ${d}`]]),
      P('t5', 'Find the value of k to 3 significant figures.', 'k를 구하세요.', [[1, '넣기', `${n(T1 - Ta, 2)} = ${d}e<sup>−${t1}k</sup>`], [1, '답', `k = ${K.toPrecision(3)}`]]),
      P('t5', `Find the time taken to cool to ${Tg} °C.`, `${Tg} °C가 되는 때를 구하세요.`, [[1, '식', `e<sup>−kt</sup> = ${F(Tg - Ta, d)}`], [1, '답', `t = ${fx(-Math.log((Tg - Ta) / d) / K, 1)} minutes`]])); },
  ht17: r => { const f = r.p([[x => Math.exp(-x * x), 'e<sup>−x²</sup>', 1], [x => Math.sqrt(1 + x ** 3), '√(1 + x³)', 2], [x => Math.log(1 + x * x), 'ln(1 + x²)', 2], [x => 1 / (1 + x * x), F(1, '1 + x²'), 1], [x => Math.sqrt(4 + x * x), '√(4 + x²)', 2]]), h = f[2] / 4, y = [0, 1, 2, 3, 4].map(i => f[0](i * h)), o = 4 * (y[1] + y[3]), e = 2 * y[2], S = h / 3 * (y[0] + y[4] + o + e), T = h / 2 * (y[0] + y[4] + 2 * (y[1] + y[2] + y[3]));
    return H('tech', '심프슨과 사다리꼴 견주기', `I = ∫<sub>0</sub><sup>${f[2]}</sup> ${f[1]} dx`, '심프슨 공식으로 어림해요.',
      P('t6', 'Find the values of y at the five ordinates needed for four strips, to 4 decimal places.', '네 조각에 필요한 y의 값 다섯 개를 구하세요.', [[1, 'h와 x', `h = ${n(h)}; x = ${[0, 1, 2, 3, 4].map(i => n(i * h)).join(', ')}`], [1, 'y의 값', y.map(v => fx(v, 4)).join(', ')]]),
      P('t6', 'Use Simpson’s rule with four strips to estimate I to 3 decimal places.', '심프슨 공식으로 어림하세요.', [[1, '4배와 2배', `4 × (${fx(y[1], 4)} + ${fx(y[3], 4)}) + 2 × ${fx(y[2], 4)} = ${fx(o + e, 4)}`], [1, '공식', `${F(n(h), 3)}(${fx(y[0], 4)} + ${fx(y[4], 4)} + ${fx(o + e, 4)})`], [1, '답', fx(S, 3)]]),
      P('t6', 'The trapezium rule with the same ordinates is also used. Find its estimate and state which is likely to be more accurate, with a reason.', '사다리꼴 공식의 값과 어느 쪽이 정확할지 쓰세요.', [[1, '사다리꼴', fx(T, 3)], [1, '견주기', 'Simpson’s rule, because it uses parabolas that follow the curve instead of straight lines.']]),
      P('t6', 'State how the estimate could be improved.', '더 정확하게 하는 방법을 쓰세요.', [[1, '방법', 'Use more strips (an even number).']])); },
  ht18: r => { const [a, b, R] = r.p([[3, 4, 5], [4, 3, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [12, 5, 13]]), al = deg(Math.atan(b / a)), s = [al - 60 < 0 ? al + 300 : al - 60, al + 60].sort((x, y) => x - y), C = r.p([20, 30, 40]);
    return H('tech', 'R cos(θ − α)로 최대 찾기', `f(θ) = ${a} cos θ + ${b} sin θ`, '두 물결을 하나로 합쳐요.',
      P('t7', 'Express f(θ) in the form R cos(θ − α), where R &gt; 0 and 0° &lt; α &lt; 90°.', 'R cos(θ − α) 꼴로 쓰세요.', [[1, 'R', `R = √(${a}² + ${b}²) = ${R}`], [1, 'tan α', `tan α = ${F(b, a)}`], [1, 'α', `α = ${r10(al)}°`]]),
      P('t7', `Solve f(θ) = ${n(R / 2)} for 0° ≤ θ ≤ 360°.`, '방정식을 푸세요.', [[1, '식', `cos(θ − ${r10(al)}°) = ½`], [1, '두 각', `θ − ${r10(al)}° = ±60°`], [1, '답', `θ = ${r10(s[0])}°, ${r10(s[1])}°`]]),
      P('t7', `The height of a cabin is H = ${C} − f(θ) metres. Find the greatest height and the value of θ at which it occurs.`, '가장 높은 높이와 그때의 θ를 구하세요.', [[1, '최대', `f is least at −${R}, so H = ${C + R} m`], [1, 'θ', `θ − ${r10(al)}° = 180°, so θ = ${r10(al + 180)}°`]])); },
  ht19: r => { const [a, b] = r.p([[[3, 4, 5], [5, 12, 13]], [[4, 3, 5], [12, 5, 13]], [[8, 15, 17], [3, 4, 5]], [[5, 12, 13], [4, 3, 5]], [[7, 24, 25], [3, 4, 5]]]), D = a[2] * b[2], S = a[0] * b[1] + a[1] * b[0], C = a[1] * b[1] - a[0] * b[0];
    return H('tech', '덧셈정리로 정확한 값', `A and B are acute angles with sin A = ${F(a[0], a[2])} and cos B = ${F(b[1], b[2])}.`, '계산기 없이 분수로 답해요.',
      P('t7', 'Find the exact values of cos A and sin B.', 'cos A와 sin B를 구하세요.', [[1, 'cos A', F(a[1], a[2])], [1, 'sin B', F(b[0], b[2])]]),
      P('t7', 'Find the exact value of sin(A + B).', 'sin(A + B)를 구하세요.', [[1, '공식', 'sin A cos B + cos A sin B'], [1, '답', `${F(a[0] * b[1], D)} + ${F(a[1] * b[0], D)} = ${fr(S, D)}`]]),
      P('t7', 'Determine whether A + B is acute or obtuse.', 'A + B가 예각인지 둔각인지 정하세요.', [[1, 'cos(A + B)', `${F(a[1] * b[1], D)} − ${F(a[0] * b[0], D)} = ${fr(C, D)}`], [1, '판단', C > 0 ? 'The cosine is positive, so A + B is acute.' : 'The cosine is negative, so A + B is obtuse.']]),
      P('t7', 'Find the exact value of cos 2A.', 'cos 2A를 구하세요.', [[1, '공식', '1 − 2 sin²A'], [1, '답', `1 − ${F(2 * a[0] ** 2, a[2] ** 2)} = ${fr(a[2] ** 2 - 2 * a[0] ** 2, a[2] ** 2)}`]])); },
  ht20: r => { const A = [r(0, 3), r(-2, 2), r(0, 3)], [u, v] = r.p([[[2, 1, 2], [3, 0, 4]], [[1, 2, 2], [2, -1, 2]], [[2, -2, 1], [4, 0, 3]], [[2, 3, 6], [1, 2, 2]], [[-1, 2, 2], [2, 6, 3]]]), B = A.map((x, i) => x + u[i]), C = A.map((x, i) => x + v[i]), mu = Math.sqrt(dot(u, u)), mv = Math.sqrt(dot(v, v)), d = dot(u, v), th = Math.acos(d / mu / mv), t = r.p([2, 3]), D = A.map((x, i) => x + t * u[i]);
    return H('tech', '벡터로 삼각형 재기', `A${vec(A)}, B${vec(B)} and C${vec(C)} are three points.`, '세 점의 좌표예요.',
      P('t11', 'Find the vectors AB and AC and their lengths.', 'AB, AC와 그 길이를 구하세요.', [[1, '두 벡터', `AB = ${vec(u)}, AC = ${vec(v)}`], [1, '길이', `|AB| = ${n(mu)}, |AC| = ${n(mv)}`]]),
      P('t11', 'Find the angle BAC to 1 decimal place.', '각 BAC를 구하세요.', [[1, '내적', `AB · AC = ${n(d)}`], [1, '답', `cos⁻¹(${F(n(d), n(mu * mv))}) = ${r10(deg(th))}°`]]),
      P('t11', 'Find the area of triangle ABC.', '삼각형의 넓이를 구하세요.', [[1, '식', `½ × ${n(mu)} × ${n(mv)} × sin ${r10(deg(th))}°`], [1, '답', fx(mu * mv * Math.sin(th) / 2, 2)]]),
      P('t11', `Show that D${vec(D)} lies on the line through A and B.`, 'D가 직선 AB 위에 있음을 보이세요.', [[1, 'AD', `AD = ${vec(sub(D, A))} = ${t}AB`], [1, '결론', 'AD is parallel to AB and A is a common point, so D is on the line.']])); },
  ht21: r => { const a = r.p([1.5, 2, 2.5]), t1 = r.p([8, 10, 12]), V = a * t1, t2 = r.p([20, 30, 40]), t3 = r.p([4, 5, 8]), m = r.p([900, 1200, 1500]), s = V * t1 / 2 + V * t2 + V * t3 / 2;
    return H('tech', '두 신호등 사이의 자동차', `A car of mass ${m} kg starts from rest and accelerates at ${a} m s${U('−2')} for ${t1} s. It then travels at constant velocity for ${t2} s and brakes uniformly to rest in ${t3} s.`, '속도–시간 그래프를 그려 보세요.',
      P('t12', 'Find the greatest velocity.', '가장 빠른 속도를 구하세요.', [[1, 'v = u + at', `0 + ${a} × ${t1}`], [1, '답', `${n(V)} m s${U('−1')}`]]),
      P('t12', 'Find the total distance travelled.', '모두 간 거리를 구하세요.', [[1, '사다리꼴의 넓이', `½ × (${t2} + ${t1 + t2 + t3}) × ${n(V)}`], [1, '답', `${n(s)} m`]]),
      P('t12', 'Find the deceleration and the size of the resultant braking force.', '감속하는 가속도와 힘의 크기를 구하세요.', [[1, '가속도', `${n(V)} ÷ ${t3} = ${n(V / t3)} m s${U('−2')}`], [1, 'F = ma', `${m} × ${n(V / t3)} = ${k(m * V / t3)} N`]]),
      P('t12', 'Find the average speed for the whole journey.', '전체의 평균 속력을 구하세요.', [[1, '답', `${n(s)} ÷ ${t1 + t2 + t3} = ${fx(s / (t1 + t2 + t3), 1)} m s${U('−1')}`]])); },
  ht22: r => { const [p, q] = r.p([[1, 3], [1, 5], [2, 4], [2, 6], [3, 5]]), b = 3 * (p + q), c = 3 * p * q, X = t => t ** 3 - b / 2 * t * t + c * t, T = q + 1, tot = Math.abs(X(p)) + Math.abs(X(q) - X(p)) + Math.abs(X(T) - X(q));
    return H('tech', '되돌아오는 입자', `A particle moves in a straight line with velocity v = 3t² − ${b}t + ${c} m s${U('−1')} at time t seconds, t ≥ 0. It starts at the origin.`, '속도가 시간의 이차식이에요.',
      P('t13', 'Find the times at which the particle is at rest.', '멈추는 때를 구하세요.', [[1, 'v = 0', `3(t − ${p})(t − ${q}) = 0`], [1, '답', `t = ${p} and t = ${q}`]]),
      P('t13', 'Find the acceleration at each of these times.', '그때의 가속도를 구하세요.', [[1, '미분', `a = 6t − ${b}`], [1, '답', `${n(6 * p - b)} and ${n(6 * q - b)} m s${U('−2')}`]]),
      P('t13', 'Find an expression for the displacement x.', '위치 x의 식을 구하세요.', [[1, '적분', `x = t³ − ${b / 2}t² + ${c}t (x = 0 when t = 0)`]]),
      P('t13', `Find the total distance travelled in the first ${T} seconds.`, `처음 ${T}초 동안 움직인 거리를 구하세요.`, [[1, '되돌아보는 때의 위치', `x(${p}) = ${n(X(p))}, x(${q}) = ${n(X(q))}`], [1, '끝의 위치', `x(${T}) = ${n(X(T))}`], [1, '크기를 더함', `${n(Math.abs(X(p)))} + ${n(Math.abs(X(q) - X(p)))} + ${n(Math.abs(X(T) - X(q)))} = ${n(tot)} m`]])); },
  ht23: r => { const D = r.p([500, 1000, 1200, 2000]), i = r.p([3, 4, 5]), g = 1 + i / 100, m = r.p([10, 12, 15]), S = D * g * (g ** m - 1) / (g - 1), G = r.p([20, 25]) * D, x = Math.log(1 + G * (g - 1) / (D * g)) / Math.log(g), nn = Math.ceil(x);
    return H('tech', '해마다 저금하기', `£${k(D)} is paid into an account at the start of each year. Interest of ${i}% is added at the end of each year.`, '해마다 처음에 넣고 끝에 이자가 붙어요.',
      P('t1', 'Show that the total at the end of year 2 is £' + k(D) + `(${g} + ${g}²).`, '둘째 해 끝의 돈을 보이세요.', [[1, '첫 저금', `The first payment earns interest twice: ${k(D)} × ${g}²`], [1, '둘째 저금', `The second earns interest once: ${k(D)} × ${g}`]]),
      P('t1', `Find the total at the end of year ${m}, to the nearest pound.`, `${m}해째 끝의 돈을 구하세요.`, [[1, '등비급수', `a = ${k(D * g)}, r = ${g}, n = ${m}`], [1, '공식', F(`${k(D * g)}(${g}<sup>${m}</sup> − 1)`, n(g - 1))], [1, '답', `£${k(S)}`]]),
      P('t1', `Find the year in which the total first exceeds £${k(G)}.`, '처음 넘는 해를 구하세요.', [[1, '부등식', `${g}<sup>n</sup> &gt; ${fx(1 + G * (g - 1) / (D * g), 4)}`], [1, '로그', `n &gt; ${fx(x, 2)}`], [1, '답', `Year ${nn}`]])); },
  ht24: r => { const a = r.p([2, 4, 5, 8]), h = r.p([6, 10, 12]), q = r.p([20, 30, 50]), d = r.p([2, 3, 4]);
    return H('tech', '그릇에 물 채우기', `A bowl is formed by rotating the curve y = ${F('x²', a)} about the y-axis from y = 0 to y = ${h} (units: cm). Water is poured in at ${q} cm³ s${U('−1')}.`, '곡선을 y축 둘레로 돌려 만든 그릇이에요.',
      P('t9', `Show that when the depth is H, the volume of water is ${a === 2 ? '' : a / 2}πH².`, '깊이가 H일 때의 부피를 보이세요.', [[1, '식 세우기', `V = π∫<sub>0</sub><sup>H</sup> x² dy = π∫<sub>0</sub><sup>H</sup> ${a}y dy`], [1, '적분', `= π[${a === 2 ? '' : a / 2}y²]<sub>0</sub><sup>H</sup>`]]),
      P('t9', 'Find the volume of the bowl and the time taken to fill it.', '그릇의 부피와 가득 차는 시간을 구하세요.', [[1, '부피', `${n(a / 2 * h * h)}π = ${fx(a / 2 * h * h * Math.PI, 1)} cm³`], [1, '시간', `÷ ${q} = ${fx(a / 2 * h * h * Math.PI / q, 1)} s`]]),
      P('t8', `Find the rate at which the depth is increasing when H = ${d}.`, `깊이가 ${d}일 때 깊이가 느는 빠르기를 구하세요.`, [[1, 'dV/dH', `${a}πH`], [1, '연쇄법칙', `${F('dH', 'dt')} = ${F(q, `${a}π × ${d}`)}`], [1, '답', `${fx(q / (a * Math.PI * d), 2)} cm s${U('−1')}`]])); },

  hx11: r => { const a = r.p([4, 5, 7, 8, 9]), d = a - 1, y = r.p([['Σ (2r − 1) = n²', '2(k + 1) − 1 = 2k + 1', 'k² + 2k + 1 = (k + 1)²', '1 = 1²'], ['Σ 2r = n(n + 1)', '2(k + 1)', 'k(k + 1) + 2(k + 1) = (k + 1)(k + 2)', '2 = 1 × 2'], ['Σ (4r − 1) = n(2n + 1)', '4(k + 1) − 1 = 4k + 3', '2k² + k + 4k + 3 = (k + 1)(2k + 3)', '3 = 1 × 3']]), w = r.p([['If n² is even, then n is even.', 'Suppose n² is even but n is odd, n = 2m + 1.', 'n² = 4m² + 4m + 1 is odd, a contradiction.'], ['There is no largest integer.', 'Suppose N is the largest integer.', 'N + 1 is an integer and N + 1 &gt; N, a contradiction.'], ['The sum of a rational and an irrational number is irrational.', 'Suppose a + x = b, where a and b are rational and x is irrational.', 'x = b − a is rational, a contradiction.']]);
    return H('fm', '귀납법과 귀류법', 'n is a positive integer.', '증명을 끝까지 써 보세요.',
      P('x1', `Prove by induction that ${y[0]}, where the sum is from r = 1 to n.`, '합 공식을 귀납법으로 증명하세요.', [[1, 'n = 1', y[3]], [1, '다음 항', `Add the next term, ${y[1]}`], [1, '정리', y[2]], [1, '결론', 'True for n = 1, and true for k implies true for k + 1, so true for all n.']]),
      P('x1', `Prove by induction that ${a}ⁿ − 1 is divisible by ${d}.`, '나누어떨어짐을 증명하세요.', [[1, 'n = 1', `${a} − 1 = ${d}`], [1, '가정을 씀', `${a}<sup>k</sup> = ${d}m + 1`], [1, 'k + 1', `${a}(${d}m + 1) − 1 = ${d}(${a}m + 1)`]]),
      P('x1', `Prove by contradiction: ${w[0]}`, '귀류법으로 증명하세요.', [[1, '반대로 가정', w[1]], [1, '모순', w[2]]])); },
  hx12: r => { const p = r.p([1, 2, 3, -1, -2]), q = r.p([1, 2, 3]), c = r.p([2, 3, 4, -3]), s = 2 * p, m = p * p + q * q, z = L([[p, ''], [q, 'i']]), zc = L([[p, ''], [-q, 'i']]), co = [1, -(s + c), m + s * c, -m * c], ar = Math.atan2(q, p);
    return H('fm', '실수 계수 삼차방정식', `z = ${z} is a root of the cubic equation z³ + az² + bz + d = 0, where a, b and d are real. Another root is ${n(c)}.`, '계수가 모두 실수예요.',
      P('x2', 'Write down the third root, giving a reason.', '셋째 근과 까닭을 쓰세요.', [[1, '근', zc], [1, '까닭', 'The coefficients are real, so complex roots come in conjugate pairs.']]),
      P('x2', 'Find a quadratic with real coefficients that has the two complex roots.', '두 허근을 갖는 이차식을 구하세요.', [[1, '합과 곱', `sum ${n(s)}, product ${m}`], [1, '이차식', L([[1, 'z²'], [-s, 'z'], [m, '']])]]),
      P('x2', 'Find the values of a, b and d.', 'a, b, d를 구하세요.', [[1, '곱하기', `(${L([[1, 'z²'], [-s, 'z'], [m, '']])})(${L([[1, 'z'], [-c, '']])})`], [1, '답', `a = ${n(co[1])}, b = ${n(co[2])}, d = ${n(co[3])}`]]),
      P('x2', `Find the modulus and argument of ${z}.`, '크기와 편각을 구하세요.', [[1, '크기', `${root(m)}`], [1, '편각', `${fx(ar, 2)} rad${p < 0 ? ' (second quadrant)' : ''}`]])); },
  hx13: r => { const [a, b, c, d] = r.p([[3, 1, 4, 2], [5, 2, 7, 3], [4, 3, 1, 2], [2, 3, 1, 4], [4, 1, 2, 3], [2, -1, 3, 1]]), D = a * d - b * c, t = a + d, x = r(1, 4), y = r(-3, 3), e = a * x + b * y, f = c * x + d * y, S = [a * a + b * c, b * t, c * t, b * c + d * d];
    return H('fm', '역행렬과 행렬의 식', `A = ${mx(a, b, c, d)}`, '2 × 2 행렬이에요.',
      P('x3', 'Find A⁻¹.', '역행렬을 구하세요.', [[1, '행렬식', `det A = ${n(a * d)} − ${b * c < 0 ? '(' + n(b * c) + ')' : n(b * c)} = ${n(D)}`], [1, '역행렬', `${D === 1 ? '' : F(1, n(D))}${mx(d, -b, -c, a)}`]]),
      P('x3', `Use A⁻¹ to solve ${L([[a, 'x'], [b, 'y']])} = ${n(e)} and ${L([[c, 'x'], [d, 'y']])} = ${n(f)}.`, '역행렬로 연립방정식을 푸세요.', [[1, '왼쪽에 곱함', 'Multiply the column of constants by A⁻¹ on the left.'], [1, '답', `x = ${x}, y = ${n(y)}`]]),
      P('x3', `Show that A² = ${t}A − ${D === 1 ? '' : n(D)}I.`, '식이 성립함을 보이세요.', [[1, 'A²', `A² = ${mx(...S)}`], [1, '오른쪽', `${t}A − ${D === 1 ? '' : n(D)}I = ${mx(t * a - D, t * b, t * c, t * d - D)}, which is the same.`]]),
      P('x3', 'Hence express A⁻¹ in terms of A and I.', 'A⁻¹을 A와 I로 나타내세요.', [[1, 'A⁻¹을 곱함', `A = ${t}I − ${D === 1 ? '' : n(D)}A⁻¹`], [1, '답', `A⁻¹ = ${D === 1 ? `${t}I − A` : `${F(1, n(D))}(${t}I − A)`}`]])); },
  hx14: r => { const X = r.p([[[0, -1, 1, 0], 'a rotation of 90° anticlockwise about the origin'], [[0, 1, -1, 0], 'a rotation of 90° clockwise about the origin'], [[-1, 0, 0, -1], 'a rotation of 180° about the origin']]), Y = r.p([[[1, 0, 0, -1], 'a reflection in the x-axis'], [[-1, 0, 0, 1], 'a reflection in the y-axis'], [[0, 1, 1, 0], 'a reflection in the line y = x']]), s = r.p([2, 3, 4]), M = X[0], N1 = Y[0], C = [N1[0] * M[0] + N1[1] * M[2], N1[0] * M[1] + N1[1] * M[3], N1[2] * M[0] + N1[3] * M[2], N1[2] * M[1] + N1[3] * M[3]], nm = { '1,0,0,-1': 'the x-axis', '-1,0,0,1': 'the y-axis', '0,1,1,0': 'the line y = x', '0,-1,-1,0': 'the line y = −x' }[C.join()], ar = r.p([5, 6, 8]);
    return H('fm', '변환을 이어 하기', `R represents ${X[1]}. T represents ${Y[1]}.`, '두 변환을 차례로 해요.',
      P('x4', 'Write down the matrices R and T.', '두 행렬을 쓰세요.', [[1, 'R', mx(...M)], [1, 'T', mx(...N1)]]),
      P('x4', 'Find the matrix of R followed by T.', 'R 다음에 T를 하는 행렬을 구하세요.', [[1, '순서', 'The matrix is TR (the second transformation goes on the left).'], [1, '곱', mx(...C)]]),
      P('x4', 'Describe this single transformation fully.', '하나의 변환으로 설명하세요.', [[1, '종류', 'A reflection (determinant −1)'], [1, '거울선', `in ${nm}`]]),
      P('x4', `The image is then enlarged by scale factor ${s}, centre the origin. A triangle has area ${ar}. Find the area of its final image.`, '마지막 넓이를 구하세요.', [[1, '넓이의 배율', `|det| = 1 × ${s}² = ${s * s}`], [1, '답', `${ar * s * s}`]])); },
  hx15: r => { const p = r.p([3, 4, 5]), K = 2 * p - 1, k2 = 2 * p, [x, y, z] = r.p([[1, 2, 3], [2, 1, 1], [3, -1, 2], [1, 3, -1]]), a = x + y + z, b = x + 2 * y + 3 * z, c = x + p * y + k2 * z;
    return H('fm', '세 평면과 상수 k', `x + y + z = ${n(a)}, x + 2y + 3z = ${n(b)}, x + ${p}y + kz = d`, 'k와 d는 상수예요.',
      P('x17', 'Find the determinant of the matrix of coefficients in terms of k.', '계수 행렬의 행렬식을 k로 나타내세요.', [[1, '펼치기', `1(2k − ${3 * p}) − 1(k − 3) + 1(${p} − 2)`], [1, '답', `k − ${K}`]]),
      P('x17', 'State the value of k for which there is no unique solution.', '해가 하나로 정해지지 않는 k를 쓰세요.', [[1, '답', `k = ${K}`]]),
      P('x17', `Solve the system when k = ${k2} and d = ${n(c)}.`, '연립방정식을 푸세요.', [[1, 'x 지우기', `y + 2z = ${n(b - a)} and ${L([[p - 1, 'y'], [k2 - 1, 'z']])} = ${n(c - a)}`], [1, 'z', `z = ${n(z)}`], [1, 'x와 y', `y = ${n(y)}, x = ${n(x)}`]]),
      P('x17', `When k = ${K}, find the value of d for which there are infinitely many solutions, and describe the planes in this case.`, '해가 끝없이 많은 d와 평면의 모습을 쓰세요.', [[1, '행의 관계', `row 3 = ${p - 1} × row 2 − ${p - 2 === 1 ? '' : (p - 2) + ' × '}row 1`], [1, 'd', `d = ${n((p - 1) * b - (p - 2) * a)}`], [1, '모습', 'The three planes meet in a common line (a sheaf).']])); },
  hx16: r => { const [e1, e2, e3] = r.p([[4, 5, 3], [3, 7, 2], [5, 2, 4], [2, 6, 5], [6, 4, 1]]), s2 = e1 * e1 - 2 * e2, m = r.p([1, 2]);
    /* w = α + m : (w − m)³ − e1(w − m)² + e2(w − m) − e3 */
    const co = [1, -(3 * m + e1), 3 * m * m + 2 * e1 * m + e2, -(m ** 3 + e1 * m * m + e2 * m + e3)];
    return H('fm', '근의 대칭식과 새 방정식', `The equation x³ − ${e1}x² + ${e2}x − ${e3} = 0 has roots α, β and γ.`, '근을 구하지 않고 풀어요.',
      P('x5', 'Write down the values of Σα, Σαβ and αβγ.', '세 값을 쓰세요.', [[1, '합', `Σα = ${e1}`], [1, '나머지', `Σαβ = ${e2}, αβγ = ${e3}`]]),
      P('x5', `Find α² + β² + γ² and ${F(1, 'α')} + ${F(1, 'β')} + ${F(1, 'γ')}.${s2 < 0 ? ' State what the first value tells you about the roots.' : ''}`, '제곱의 합과 역수의 합을 구하세요.', [[1, '제곱의 합', `${e1}² − 2 × ${e2} = ${n(s2)}${s2 < 0 ? ', which is negative, so not all the roots are real' : ''}`], [1, '역수의 합', `${F('Σαβ', 'αβγ')} = ${fr(e2, e3)}`]]),
      P('x5', `Find the cubic equation with roots α + ${m}, β + ${m} and γ + ${m}.`, '새 방정식을 구하세요.', [[1, '치환', `w = x + ${m}, so x = w − ${m}`], [1, '넣기', `(w − ${m})³ − ${e1}(w − ${m})² + ${e2}(w − ${m}) − ${e3} = 0`], [1, '답', L([[co[0], 'w³'], [co[1], 'w²'], [co[2], 'w'], [co[3], '']]) + ' = 0']])); },
  hx17: r => { const q = r.p([2, 3, 4, 5]), a = r.p([11, 21]), b = a + r.p([9, 19]), S = m => m * (m + 1) * (2 * m + 1 + 3 * q) / 6, w = 1 + 3 * q, even = w % 2 === 0, N1 = r.p([20, 50, 99]);
    return H('fm', '표준 급수와 망원 급수', `Σ r(r + ${q}) and Σ ${F(1, 'r(r + 1)')}, both from r = 1 to n`, '두 가지 방법으로 더해요.',
      P('x6', `Show that Σ r(r + ${q}) = ${even ? F(1, 3) + `n(n + 1)(n + ${w / 2})` : F(1, 6) + `n(n + 1)(2n + ${w})`}.`, '합의 식을 보이세요.', [[1, '나누기', `Σr² + ${q}Σr`], [1, '표준 공식', `${F(1, 6)}n(n + 1)(2n + 1) + ${F(q, 2)}n(n + 1)`], [1, '묶기', `${F(1, 6)}n(n + 1)[2n + 1 + ${3 * q}]`]]),
      P('x6', `Hence find the sum of r(r + ${q}) from r = ${a} to r = ${b}.`, `${a}부터 ${b}까지의 합을 구하세요.`, [[1, '빼기', `S<sub>${b}</sub> − S<sub>${a - 1}</sub> = ${k(S(b))} − ${k(S(a - 1))}`], [1, '답', k(S(b) - S(a - 1))]]),
      P('x6', `Express ${F(1, 'r(r + 1)')} in partial fractions and use the method of differences to find its sum from r = 1 to n.`, '부분분수로 나눠 합을 구하세요.', [[1, '부분분수', `${F(1, 'r')} − ${F(1, 'r + 1')}`], [1, '지워지는 모습', `(1 − ${F(1, 2)}) + (${F(1, 2)} − ${F(1, 3)}) + … + (${F(1, 'n')} − ${F(1, 'n + 1')})`], [1, '남은 것', `1 − ${F(1, 'n + 1')}`]]),
      P('x6', `State the sum to infinity and the difference between this and the sum to ${N1} terms.`, '무한합과의 차이를 쓰세요.', [[1, '답', `1; the difference is ${F(1, N1 + 1)}`]])); },
  hx18: r => { const a = r.p([2, 3, 4]), b = r.p([1, 2, 3, 5].filter(x => x !== a)), c2 = (a * a - b * b) / 2, x = 0.1, v = 1 + a * x + c2 * x * x;
    return H('fm', '매클로린 급수 만들기', `f(x) = e<sup>${a}x</sup> cos ${b === 1 ? '' : b}x`, '아는 급수를 써도 되고 미분해도 돼요.',
      P('x6', `Find f′(x) and show that f′(0) = ${a}.`, 'f′(0)을 보이세요.', [[1, '곱의 법칙', `f′(x) = ${a}e<sup>${a}x</sup> cos ${b === 1 ? '' : b}x − ${b === 1 ? '' : b}e<sup>${a}x</sup> sin ${b === 1 ? '' : b}x`], [1, '0을 넣음', `f′(0) = ${a} − 0 = ${a}`]]),
      P('x6', 'Find the Maclaurin series of f(x) up to and including the term in x².', 'x²항까지 급수를 구하세요.', [[1, '두 급수', `(1 + ${a}x + ${n(a * a / 2)}x² + …)(1 − ${b * b / 2 === 1 ? '' : n(b * b / 2)}x² + …)`], [1, 'x²의 계수', `${n(a * a / 2)} − ${n(b * b / 2)} = ${n(c2)}`], [1, '답', L([[1, ''], [a, 'x'], [c2, 'x²']]) + ' + …']]),
      P('x6', 'Use your series to estimate f(0.1), giving 3 decimal places.', 'f(0.1)을 어림하세요.', [[1, '답', fx(v, 3)]]),
      P('x11', `Use series to find the limit of ${F(`f(x) − 1 − ${a}x`, 'x²')} as x → 0.`, '극한을 구하세요.', [[1, '넣기', `The first two terms cancel, leaving ${n(c2)} + terms in x and higher.`], [1, '답', n(c2)]])); },
  hx19: r => { const [a, b, A, B, mid, ans, val] = r.p([[5, 4, 9, 1, F(2, '9 + t²'), `${F(2, 3)} arctan ${F(1, 3)}`, 2 / 3 * Math.atan(1 / 3)], [5, 3, 8, 2, F(1, '4 + t²'), `${F(1, 2)} arctan ${F(1, 2)}`, .5 * Math.atan(.5)], [13, 5, 18, 8, F(1, '9 + 4t²'), `${F(1, 6)} arctan ${F(2, 3)}`, Math.atan(2 / 3) / 6], [10, 6, 16, 4, F(1, '8 + 2t²'), `${F(1, 4)} arctan ${F(1, 2)}`, .25 * Math.atan(.5)]]), w = r.p([['1 + cos θ', '1 + cos θ ≡ ' + F(2, '1 + t²')], ['sin θ', 'sin θ ≡ ' + F('2t', '1 + t²')], ['tan θ', 'tan θ ≡ ' + F('2t', '1 − t²')]]);
    return H('fm', 'T-공식으로 적분하기', `I = ∫<sub>0</sub><sup>π/2</sup> ${F(1, `${a} + ${b} cos θ`)} dθ, using t = tan ${F('θ', 2)}`, '모두 t로 바꿔요.',
      P('x10', `Write dθ in terms of dt, and write ${w[0]} in terms of t.`, 'dθ와 주어진 식을 t로 쓰세요.', [[1, 'dθ', `dθ = ${F(2, '1 + t²')} dt`], [1, '식', w[1]]]),
      P('x10', `Show that I = ∫<sub>0</sub><sup>1</sup> ${mid} dt.`, 'I를 t의 적분으로 바꾸세요.', [[1, '구간', 'θ = 0 gives t = 0; θ = π/2 gives t = 1'], [1, '분모', `${a}(1 + t²) + ${b}(1 − t²) = ${A} + ${B === 1 ? '' : B}t²`], [1, '지우기', `1 + t² cancels, leaving ${F(2, `${A} + ${B === 1 ? '' : B}t²`)}`]]),
      P('x10', 'Hence find the exact value of I.', 'I의 정확한 값을 구하세요.', [[1, '표준 적분', `∫${F(1, 'a² + t²')} dt = ${F(1, 'a')} arctan ${F('t', 'a')}`], [1, '답', `${ans} (≈ ${fx(val, 3)})`]])); },
  hx20: r => { const a = r.p([2, 3, 4, 5]), f = [1, 1, 2, 6, 24], m = r.p([3, 4]), w = r.p([[`${F(1, 'x²')} from x = 1`, 'converges', `[−${F(1, 'x')}]<sub>1</sub><sup>b</sup> = 1 − ${F(1, 'b')} → 1`], [`${F(1, 'x')} from x = 1`, 'diverges', 'ln b increases without limit as b → ∞'], [`${F(1, '√x')} from x = 1`, 'diverges', '2√b − 2 increases without limit as b → ∞']]);
    return H('fm', '이상적분과 점화식', `I<sub>n</sub> = ∫<sub>0</sub><sup>∞</sup> xⁿe<sup>−${a}x</sup> dx, n ≥ 0`, '위끝이 무한대예요.',
      P('x11', `Show that I<sub>0</sub> = ${F(1, a)}.`, 'I₀을 보이세요.', [[1, '유한한 끝으로', `[−${F(1, a)}e<sup>−${a}x</sup>]<sub>0</sub><sup>b</sup> = ${F(1, a)} − ${F(1, a)}e<sup>−${a}b</sup>`], [1, '극한', `e<sup>−${a}b</sup> → 0 as b → ∞`]]),
      P('x11', `Use integration by parts to show that I<sub>n</sub> = ${F('n', a)}I<sub>n−1</sub> for n ≥ 1.`, '점화식을 보이세요.', [[1, 'u와 dv', `u = xⁿ, dv = e<sup>−${a}x</sup> dx`], [1, '앞부분', `[−${F(1, a)}xⁿe<sup>−${a}x</sup>] = 0 at both ends, because the exponential dominates xⁿ`], [1, '남은 적분', `${F('n', a)}∫x<sup>n−1</sup>e<sup>−${a}x</sup> dx`]]),
      P('x11', `Hence find I<sub>${m}</sub>.`, `I${m}을 구하세요.`, [[1, '계단', `${Array.from({ length: m }, (_, i) => F(m - i, a)).join(' × ')} × ${F(1, a)}`], [1, '답', fr(f[m], a ** (m + 1))]]),
      P('x11', `Determine whether the integral of ${w[0]} to ∞ converges.`, '수렴하는지 정하세요.', [[1, '판단', `It ${w[1]}.`], [1, '까닭', w[2]]])); },
  hx21: r => { const [p, q] = r.p([[1, 2], [1, 3], [2, 3], [1, 4]]), K = r.p([2, 3, 5]), A = r.p([1, 2, 3]), B = r.p([-1, 1, 2]), y0 = A + B + K, y1 = -p * A - q * B, e = (m, c) => [c, `e<sup>−${m === 1 ? '' : m}x</sup>`];
    return H('fm', '2계 미분방정식과 처음 조건', `${F('d²y', 'dx²')} + ${p + q}${F('dy', 'dx')} + ${p * q}y = ${p * q * K}, with y = ${n(y0)} and ${F('dy', 'dx')} = ${n(y1)} when x = 0`, '조건이 두 개예요.',
      P('x12', 'Find the complementary function.', '여함수를 구하세요.', [[1, '보조방정식', `m² + ${p + q}m + ${p * q} = 0, m = −${p}, −${q}`], [1, '여함수', `y = Ae<sup>−${p === 1 ? '' : p}x</sup> + Be<sup>−${q}x</sup>`]]),
      P('x12', 'Find a particular integral.', '특수적분을 구하세요.', [[1, '답', `y = ${K}, because ${p * q} × ${K} = ${p * q * K}`]]),
      P('x12', 'Find the solution that satisfies the conditions.', '조건에 맞는 해를 구하세요.', [[1, 'y의 조건', `A + B + ${K} = ${n(y0)}`], [1, 'y′의 조건', `${L([[-p, 'A'], [-q, 'B']])} = ${n(y1)}`], [1, '풀기', `A = ${A}, B = ${n(B)}`], [1, '답', `y = ${L([e(p, A), e(q, B), [K, '']])}`]]),
      P('x12', 'Describe what happens to y as x → ∞.', 'x가 커지면 y는 어떻게 되나요?', [[1, '답', `Both exponentials tend to 0, so y → ${K}.`]])); },
  hx22: r => { const [a, b, c] = r.p([[5, 3, 4], [5, 4, 3], [13, 5, 12], [13, 12, 5], [10, 8, 6]]), m = r.p([1, 2]), cc = a * a * m * m + b * b;
    return H('fm', '타원의 초점과 접선', `The ellipse E has equation ${F('x²', a * a)} + ${F('y²', b * b)} = 1.`, '긴 축이 x축에 있어요.',
      P('x14', 'Find the eccentricity of E.', '이심률을 구하세요.', [[1, '식', `${b * b} = ${a * a}(1 − e²)`], [1, '답', `e = ${fr(c, a)}`]]),
      P('x14', 'Write down the foci and the equations of the directrices.', '초점과 준선을 쓰세요.', [[1, '초점', `(±${c}, 0)`], [1, '준선', `x = ±${fr(a * a, c)}`]]),
      P('x14', `P is a point on E. State the value of PS + PS′, where S and S′ are the foci.`, '두 초점까지 거리의 합을 쓰세요.', [[1, '답', `2a = ${2 * a}`]]),
      P('x14', `The line y = ${m === 1 ? '' : m}x + c is a tangent to E. Find the possible exact values of c.`, '접하는 c를 구하세요.', [[1, '넣고 정리', `(${b * b} + ${a * a * m * m})x² + ${2 * a * a * m}cx + ${a * a}(c² − ${b * b}) = 0`], [1, '판별식', 'For a tangent, the discriminant is 0.'], [1, '답', `c² = ${cc}, so c = ±${root(cc)}`]])); },
  hx23: r => { const A = r.p([[1, 0, 2], [0, 1, 1], [2, 1, 0]]), [u, v] = r.p([[[1, 2, 0], [0, 1, 3]], [[2, 0, 1], [1, 1, 0]], [[1, 1, 2], [2, 0, 1]], [[3, 1, 0], [1, 0, 2]]]), w = r.p([[1, 1, 1], [2, 1, 3], [0, 3, 1], [1, 2, 4]]), N1 = cr(u, v), m2 = dot(N1, N1), B = A.map((x, i) => x + u[i]), C = A.map((x, i) => x + v[i]), D = A.map((x, i) => x + w[i]), V = dot(w, N1), d = dot(A, N1), z = V === 0;
    return H('fm', '외적으로 넓이와 부피', `A${vec(A)}, B${vec(B)}, C${vec(C)} and D${vec(D)} are four points.`, '네 점의 좌표예요.',
      P('x15', 'Find AB × AC.', '외적을 구하세요.', [[1, '두 벡터', `AB = ${vec(u)}, AC = ${vec(v)}`], [1, '외적', vec(N1)]]),
      P('x15', 'Find the exact area of triangle ABC.', '삼각형의 넓이를 구하세요.', [[1, '답', `${F(1, 2)}|AB × AC| = ${F(root(m2), 2)}`]]),
      P('x15', 'Find the Cartesian equation of the plane ABC.', '평면 ABC의 식을 구하세요.', [[1, '법선', `n = ${vec(N1)}`], [1, '답', `${L([[N1[0], 'x'], [N1[1], 'y'], [N1[2], 'z']])} = ${n(d)}`]]),
      P('x20', 'Find the shortest distance from D to the plane.', 'D에서 평면까지의 거리를 구하세요.', [[1, '넣기', `|AD · n| = |${n(V)}| = ${Math.abs(V)}`], [1, '답', z ? '0, so D lies in the plane' : `${F(Math.abs(V), root(m2))} = ${fx(Math.abs(V) / Math.sqrt(m2), 2)}`]]),
      P('x15', 'Find the volume of the tetrahedron ABCD.', '사면체의 부피를 구하세요.', [[1, '답', `${F(1, 6)} × ${Math.abs(V)} = ${fr(Math.abs(V), 6)}`]])); },
  hx24: r => { const [a, b, c, l1, l2, d] = r.p([[1, 2, 3, 3, -2, 0], [1, 1, 4, 3, -1, 1], [2, 3, 1, 3, -1, 0], [1, 3, 2, 3, -2, 0]]), A = r.p([4, 5, 6]) * b, B = (b === 3 ? 1 : r.p([1, 2])) * b, u = (l1 - a) / b, v = (l2 - a) / b, x0 = A + B, y0 = u * A + v * B, s = a + d, P0 = a * d - b * c;
    return H('fm', '두 종이 함께 사는 모델', `Two populations, x and y (in hundreds), satisfy ${F('dx', 'dt')} = ${L([[a, 'x'], [b, 'y']])} and ${F('dy', 'dt')} = ${L([[c, 'x'], [d, 'y']])}, where t is in years. At t = 0, x = ${x0} and y = ${n(y0)}.`, '두 식이 서로 이어져 있어요.',
      P('x19', `Show that ${F('d²x', 'dt²')} − ${s === 1 ? '' : s}${F('dx', 'dt')} − ${-P0}x = 0.`, 'x만 있는 식을 보이세요.', [[1, '미분', `x″ = ${L([[a, 'x′'], [b, 'y′']])}`], [1, 'y를 없애기', d ? `y′ = ${L([[c, 'x'], [d, 'y']])} and y = x′ − x` : `y′ = ${c === 1 ? '' : c}x, so x″ = ${a > 1 ? a : ''}x′ + ${b * c}x`]]),
      P('x19', 'Find the general solution for x.', 'x의 일반해를 구하세요.', [[1, '보조방정식', `m = ${l1} or ${n(l2)}`], [1, '일반해', `x = Ae<sup>${l1}t</sup> + Be<sup>${l2 === -1 ? '−' : n(l2)}t</sup>`]]),
      P('x19', 'Find the particular solutions for x and y.', '조건에 맞는 x와 y를 구하세요.', [[1, 'y의 식', `y = ${b === 1 ? '' : F(1, b)}(${L([[1, 'x′'], [-a, 'x']])})`], [1, '상수', `A = ${A}, B = ${B}`], [1, '답', `x = ${L([[A, `e<sup>${l1}t</sup>`], [B, `e<sup>${l2 === -1 ? '−' : n(l2)}t</sup>`]])}, y = ${L([[u * A, `e<sup>${l1}t</sup>`], [v * B, `e<sup>${l2 === -1 ? '−' : n(l2)}t</sup>`]])}`]]),
      P('x16', 'Find the long-term ratio x : y, and give one criticism of the model.', '오래 지난 뒤의 비와 모델의 약점을 쓰세요.', [[1, '비', `The negative exponential dies away, so x : y → ${(() => { const g = gcd(A, u * A); return A / g + ' : ' + u * A / g; })()}`], [1, '약점', 'Both populations grow without limit, but in reality food and space are limited.']])); }
};
for (const id in N) { HV[id] = N[id]; HQ[id] = hqAt(id, 1); }
}

;
// IEN_SAFE8_V1
/* 화학 한 단계 더: 헷갈리는 짝, 끝까지 푸는 예제, 확인 문제. 형식은 deepchem.js */
DM('c1', `
S 이온화 에너지 그래프를 끝까지 읽기 :: 차례 이온화 에너지가 578, 1817, 2745, 11578 kJ mol⁻¹인 원소가 있어요. 셋째와 넷째 사이에서 네 배 넘게 뛰었죠. <b>크게 뛰기 전까지의 개수가 바깥 전자의 수</b>라 13족, 곧 알루미늄이에요. ¶ 왜 뛸까요? 넷째 전자는 한 층 안쪽에 있어서 핵에 훨씬 가깝고 가려지지도 않거든요. ¶ 조금씩 계속 커지는 것은 다른 까닭이에요. 전자를 하나 뗄 때마다 이온의 양전하가 커져서 남은 전자를 더 세게 붙잡아요. “조금씩”과 “갑자기”를 따로 설명해야 점수가 다 나와요.
S 전자 배치의 두 예외 :: 크로뮴은 4s²3d⁴가 아니라 4s¹3d⁵, 구리는 4s²3d⁹가 아니라 4s¹3d¹⁰이에요. 반만 찬 3d⁵와 꽉 찬 3d¹⁰이 더 안정하기 때문이에요. ¶ 이온이 될 때는 <b>4s를 먼저 잃어요</b>. 채울 때 4s가 먼저였다고 3d부터 떼면 틀려요. Fe²⁺는 3d⁶, Fe³⁺는 3d⁵예요.
E The successive ionisation energies of element X are 738, 1451, 7733 and 10541 kJ mol⁻¹. Identify the group of X and explain. :: 뛰는 곳 찾기 :: large increase between the 2nd and 3rd ~ 1451에서 7733으로 다섯 배 넘게 뛰어요. ;; the third electron is removed from an inner shell, closer to the nucleus ~ 바깥 전자가 두 개뿐이에요. ;; X is in Group 2 ~ 마그네슘의 값이에요.
W half-filled sub-shell=반만 찬 부껍질; inner shell=안쪽 껍질; outer electron=바깥 전자; time of flight=비행 시간 (질량 분석)
Q What is the electron configuration of Fe²⁺? (Z = 26) | Fe²⁺의 전자 배치는? | [Ar] 3d⁶ ; [Ar] 4s² 3d⁴ ; [Ar] 4s² 3d⁶ ; [Ar] 3d⁵ | 4s를 먼저 잃어요.
Q An element shows its first large jump between the 5th and 6th ionisation energies. It is in Group… | 다섯째와 여섯째 사이에서 뛰면 몇 족일까? | 15 ; 16 ; 5 only ; 6 | 바깥 전자가 다섯 개예요.
Q Chlorine is 75% ³⁵Cl and 25% ³⁷Cl. Its relative atomic mass is… | 염소의 상대 원자 질량은? | 35.5 ; 36.0 ; 36.5 ; 35.0 | (35 × 75 + 37 × 25) ÷ 100이에요.
`);
DM('c2', `
S 모양을 정하는 세 걸음 :: ① 가운데 원자의 전자쌍을 세요 ② 결합쌍과 비공유 전자쌍으로 나눠요 ③ 서로 가장 멀리 떨어지게 놓아요. ¶ 전자쌍이 넷이면 109.5°가 바탕이고, <b>비공유 전자쌍이 하나 늘 때마다 약 2.5°씩 줄어요</b>. CH₄ 109.5°, NH₃ 107°, H₂O 104.5°예요. ¶ 넷이 아닌 것도 나와요. BF₃는 셋이라 평면 삼각형 120°, SF₆는 여섯이라 정팔면체 90°, PCl₅는 다섯이라 삼각쌍뿔 120°와 90°예요.
S 헷갈리는 짝: 결합과 분자 사이의 힘 :: 물이 끓을 때 O–H 결합은 멀쩡해요. 끊어지는 것은 분자와 <b>분자 사이</b>의 수소 결합이에요. ¶ 반대로 다이아몬드가 녹으려면 진짜 공유 결합을 끊어야 해서 아주 뜨거워야 해요. “공유 결합은 세니까 물의 끓는점이 높다”는 문장은 0점이에요. ¶ 시험에서는 먼저 구조의 종류를 쓰고, 그다음 무엇이 끊어지는지를 쓰세요.
E Explain why the bond angle in H₂O is smaller than in CH₄. :: 각도 비교하기 :: both have four electron pairs around the central atom ~ 바탕은 둘 다 사면체예요. ;; O in water has two lone pairs; C in methane has none ~ 다른 점을 짚어요. ;; lone pairs repel more than bonding pairs, so the angle decreases to 104.5° ~ 까닭과 숫자를 함께 써요.
W trigonal planar=평면 삼각형; octahedral=정팔면체; electron pair repulsion=전자쌍 반발; permanent dipole=영구 쌍극자
Q What is the bond angle in BF₃? | BF₃의 결합각은? | 120° ; 109.5° ; 107° ; 90° | 전자쌍 셋이 평면에서 벌어져요.
Q What is the shape of SF₆? | SF₆의 모양은? | octahedral ; tetrahedral ; trigonal planar ; linear | 결합쌍이 여섯이에요.
Q When water boils, what is overcome? | 물이 끓을 때 이겨 내는 것은? | hydrogen bonds between molecules ; covalent O–H bonds ; ionic bonds ; metallic bonds | 분자는 그대로 남아요.
`);
DM('c3', `
S 한계 반응물을 헷갈리지 않는 법 :: 샌드위치 하나에 빵 2장, 치즈 1장이 들어요. 빵 10장, 치즈 7장이면 빵으로는 5개, 치즈로는 7개라 5개밖에 못 만들어요. <b>각자 만들 수 있는 양을 따로 구해서 작은 쪽</b>을 고르면 돼요. ¶ 화학에서도 똑같이 몰을 계수로 나눠 견줘요. N₂ 2 mol과 H₂ 3 mol이면 N₂ + 3H₂에서 2 ÷ 1 = 2, 3 ÷ 3 = 1이라 H₂가 모자라요. ¶ 질량이 작은 쪽이 아니라는 것이 함정이에요. 생성물의 양은 언제나 한계 반응물로만 계산해요.
E 5.6 g of N₂ reacts with 1.8 g of H₂: N₂ + 3H₂ → 2NH₃. Find the maximum mass of NH₃. (Mᵣ: N₂ 28, H₂ 2.0, NH₃ 17) :: 한계 반응물로 풀기 :: n(N₂) = 0.20 mol, n(H₂) = 0.90 mol ~ 질량을 몰로 바꿔요. ;; 0.20 ÷ 1 = 0.20 and 0.90 ÷ 3 = 0.30, so N₂ is limiting ~ 작은 쪽이 한계예요. ;; n(NH₃) = 0.40 mol, mass = 0.40 × 17 = 6.8 g ~ N₂의 두 배예요.
E 6.8 g of NH₃ is the theoretical yield, but 5.1 g is obtained. Find the percentage yield. :: 퍼센트 수율 :: {5.1//6.8} × 100 ~ 실제 ÷ 이론이에요. ;; = 75% ~ 같은 단위끼리 나눠요.
W actual yield=실제 수득량; mole ratio=몰비; by-product=부산물; in excess=남아도는
Q 4 mol of Al reacts with 4.5 mol of Cl₂: 2Al + 3Cl₂ → 2AlCl₃. Which is limiting? | 한계 반응물은? | Cl₂ ; Al ; AlCl₃ ; neither | 4 ÷ 2 = 2, 4.5 ÷ 3 = 1.5예요.
Q The product is always calculated from the amount of the… | 생성물은 무엇으로 계산할까? | limiting reactant ; reactant with the larger mass ; excess reactant ; catalyst | 먼저 떨어지는 쪽이 끝을 정해요.
Q What volume does 0.25 mol of gas occupy at RTP? (24 dm³ mol⁻¹) | RTP에서 0.25 mol의 부피는? | 6.0 dm³ ; 96 dm³ ; 24 dm³ ; 0.010 dm³ | 0.25 × 24예요.
`);
DM('c14', `
S PV = nRT에서 비율만 쓰는 지름길 :: 양이 그대로면 {P₁V₁//T₁} = {P₂V₂//T₂}만 써도 돼요. R도, 몰도 필요 없어요. ¶ 이때 P와 V는 양쪽이 같은 단위이기만 하면 되지만 <b>T는 반드시 K</b>예요. 20 °C에서 40 °C로 오르면 두 배가 아니라 293에서 313으로, 7%만 커져요. ¶ PV = nRT를 직접 쓸 때는 Pa, m³, K로 모두 바꿔요. cm³는 10⁻⁶, dm³는 10⁻³을 곱해요.
E A gas occupies 500 cm³ at 20 °C and 100 kPa. Find its volume at 80 °C and 150 kPa. :: 비율로 풀기 :: T₁ = 293 K, T₂ = 353 K ~ 온도부터 K로 바꿔요. ;; V₂ = 500 × {100//150} × {353//293} ~ 압력이 커지면 줄고, 온도가 오르면 늘어요. ;; = 402 cm³ ~ 압력의 영향이 더 커서 줄었어요.
W combined gas law=기체의 결합 법칙; convert units=단위를 바꾸다; elastic collision=탄성 충돌; negligible volume=무시할 만한 부피
Q A gas is heated from 27 °C to 54 °C at constant pressure. Its volume… | 부피는? | increases by about 9% ; doubles ; halves ; does not change | 300 K에서 327 K예요.
Q 250 cm³ in m³ is… | 250 cm³는 몇 m³? | 2.50 × 10⁻⁴ ; 2.50 × 10⁻¹ ; 2.50 × 10⁻⁶ ; 2.50 × 10² | 10⁻⁶을 곱해요.
Q Real gases deviate from ideal behaviour at high pressure because… | 높은 압력에서 어긋나는 까닭은? | the volume of the particles is no longer negligible ; the particles stop moving ; the temperature falls ; the gas constant changes | 입자끼리 가까워져 부피와 인력이 드러나요.
`);
DM('c4', `
S 적정 계산은 늘 같은 네 줄 :: ① 아는 용액의 몰 = c × V(dm³) ② 반응식의 비로 상대의 몰 ③ 필요하면 25.0 cm³에서 250 cm³로 <b>열 배</b> ④ 농도나 질량으로 바꾸기. ¶ ③을 빼먹는 실수가 가장 많아요. “made up to 250 cm³”와 “25.0 cm³ portions”가 함께 나오면 바로 × 10을 적어 두세요. ¶ 답이 이상한지 보는 법도 있어요. 적정에 쓰는 농도는 보통 0.05–0.2 mol dm⁻³이라, 12나 0.0003이 나오면 단위를 다시 보세요.
E 1.60 g of an impure acid HA (Mᵣ = 90.0) is made up to 250 cm³. 25.0 cm³ needs 16.00 cm³ of 0.100 mol dm⁻³ NaOH (1 : 1). Find the percentage purity. :: 열 배를 잊지 않기 :: n(NaOH) = 0.100 × 0.01600 = 1.60 × 10⁻³ mol = n(HA) in 25.0 cm³ ~ 비가 1 : 1이에요. ;; in 250 cm³: 1.60 × 10⁻² mol, mass = 1.60 × 10⁻² × 90.0 = 1.44 g ~ 열 배를 해요. ;; {1.44//1.60} × 100 = 90.0% ~ 순수한 것 ÷ 전체예요.
W percentage purity=순도; made up to the mark=표선까지 채우다; portion=나눠 낸 양; wash bottle=세척병
Q 25.0 cm³ taken from 250 cm³ contains 0.0020 mol. The whole solution contains… | 전체에는 몇 mol? | 0.020 mol ; 0.0020 mol ; 0.050 mol ; 0.00020 mol | 열 배예요.
Q 20.0 cm³ of 0.10 mol dm⁻³ H₂SO₄ reacts with NaOH. How many moles of NaOH are needed? | 필요한 NaOH는? | 0.0040 mol ; 0.0020 mol ; 0.0010 mol ; 0.040 mol | 1 : 2 비예요.
Q The solution is above the line in the volumetric flask. The concentration is… | 표선을 넘겼다면 농도는? | lower than intended ; higher than intended ; correct ; zero | 물이 더 들어갔어요.
`);
DM('c5', `
S 산화환원을 한눈에 가리는 순서 :: ① 모든 원자의 산화수를 적어요 ② 커진 것이 산화, 작아진 것이 환원 ③ <b>산화된 쪽이 환원제</b>, 환원된 쪽이 산화제예요. ¶ 이름이 거꾸로라 헷갈리죠. “경비원은 남을 지키는 사람”처럼 환원제는 남을 환원시키고 자기는 산화돼요. ¶ 아무 산화수도 안 변하면 산화환원이 아니에요. HCl + NaOH의 중화가 그래요.
E In 2H₂S + SO₂ → 3S + 2H₂O, identify what is oxidised and what is reduced. :: 산화수로 가리기 :: S in H₂S is −2; S in SO₂ is +4; S in the product is 0 ~ 먼저 모두 적어요. ;; H₂S is oxidised (−2 to 0) ~ 커졌어요. ;; SO₂ is reduced (+4 to 0), so SO₂ is the oxidising agent ~ 작아진 쪽이 산화제예요.
W redox=산화환원; electron transfer=전자 이동; ion charge=이온의 전하; metallic character=금속성
Q In Mg + 2HCl → MgCl₂ + H₂, the reducing agent is… | 환원제는? | Mg ; HCl ; H₂ ; MgCl₂ | 전자를 내주고 산화돼요.
Q Which reaction is NOT a redox reaction? | 산화환원이 아닌 것은? | HCl + NaOH → NaCl + H₂O ; 2Na + Cl₂ → 2NaCl ; Zn + CuSO₄ → ZnSO₄ + Cu ; CH₄ + 2O₂ → CO₂ + 2H₂O | 산화수가 하나도 안 변해요.
Q The oxidation number of N in NO₃⁻ is… | 질소의 산화수는? | +5 ; +3 ; −3 ; +6 | x − 6 = −1이에요.
`);
DM('c15', `
S 이온 검출의 순서가 왜 중요할까 :: 섞인 용액에 황산을 넣은 뒤 바륨으로 황산 이온을 찾으면, 내가 넣은 황산이 침전해서 무조건 “있다”가 나와요. <b>넣은 것이 결과를 만들면 안 돼요.</b> ¶ 그래서 음이온은 탄산 → 황산 → 할로젠화 순서로 해요. 탄산 이온도 바륨이나 은과 침전하니까 산으로 먼저 없애는 거예요. ¶ 각 시험에 “무엇을 넣고, 무엇이 보이고, 그래서 무엇인지” 세 칸으로 외우면 답안이 저절로 완성돼요.
E A white solid fizzes with dilute acid and gives a red flame. Identify it and write the ionic equation for the fizzing. :: 두 증거 합치기 :: fizzing with acid: CO₂, so carbonate ~ 기체를 석회수로 확인해요. ;; crimson-red flame: Li⁺ (Ca²⁺ is orange-red), so lithium carbonate ~ 불꽃색으로 양이온을 정해요. ;; CO₃²⁻ + 2H⁺ → CO₂ + H₂O ~ 변하지 않는 이온은 빼요.
W carbonate ion=탄산 이온; ammonium ion=암모늄 이온; false positive=거짓 양성; test reagent=시험 시약
Q Why are carbonate ions removed before testing for sulfate? | 탄산 이온을 먼저 없애는 까닭은? | Barium carbonate is also a white precipitate. ; They change the flame colour. ; They dissolve silver chloride. ; They are toxic. | 거짓 양성이 돼요.
Q Warm NaOH is added and a gas turns damp red litmus blue. The ion is… | 어떤 이온일까? | NH₄⁺ ; Na⁺ ; Cl⁻ ; SO₄²⁻ | 암모니아가 나와요.
Q Chlorine water is added to potassium bromide solution. The solution turns… | 무슨 색이 될까? | orange ; purple ; green ; colourless | 브로민이 떨어져 나와요.
`);
DM('c6', `
S 헷갈리는 짝: 정확도와 정밀도, 오차와 불확도 :: 정확하다(accurate)는 참값에 가깝다는 뜻, 정밀하다(precise)는 서로 가깝다는 뜻이에요. 모두 가운데에서 왼쪽 위로 모였다면 정밀하지만 정확하지 않아요. ¶ <b>되풀이하면 무작위 오차만 줄어요.</b> 저울이 늘 0.5 g 크게 나온다면 백 번 재도 그대로예요. 계통 오차는 기구를 맞추거나 방법을 바꿔야 없어져요. ¶ 오차는 참값과의 차이, 불확도는 “이만큼 흔들릴 수 있다”는 범위예요.
E A titre is 20.00 cm³ (total uncertainty ±0.10 cm³) and a mass is 1.00 g (±0.01 g). Which measurement contributes more to the total uncertainty? :: 어디를 고칠까 :: titre: {0.10//20.00} × 100 = 0.5% ~ 두 번 읽은 불확도예요. ;; mass: {0.01//1.00} × 100 = 1% ~ 작은 양을 재면 비율이 커져요. ;; the mass; use a larger sample or a more precise balance ~ 고칠 방법까지 써요.
W zero error=영점 오차; calibration=보정; mean value=평균값; range of results=결과의 범위
Q Which error is reduced by repeating and taking a mean? | 되풀이하면 줄어드는 것은? | random error ; systematic error ; zero error ; calculation error | 위아래로 흩어진 것이 지워져요.
Q To reduce the percentage uncertainty of a mass, you should… | 질량의 불확도 비율을 줄이려면? | weigh a larger mass ; weigh a smaller mass ; repeat the calculation ; use a beaker | 나누는 수가 커져요.
Q A line of best fit should pass through the origin but does not. This suggests… | 원점을 안 지나면? | a systematic error ; a random error only ; a perfect result ; an anomalous point only | 모든 점이 한쪽으로 밀렸어요.
`);
DM('c7', `
S 헤스 문제에서 화살표를 거꾸로 안 그리는 법 :: 생성 엔탈피가 주어지면 화살표가 아래 원소에서 <b>위로</b> 올라가고, 연소 엔탈피가 주어지면 위에서 아래 CO₂와 H₂O로 <b>내려가요</b>. ¶ 그래서 생성은 “생성물 − 반응물”, 연소는 “반응물 − 생성물”이에요. 외우지 말고 삼각형을 그려 화살표를 따라가면 되고, 거꾸로 가면 부호를 바꿔요. ¶ 계수를 곱했는지, 원소의 생성 엔탈피를 0으로 두었는지 마지막에 확인하세요.
E ΔH of combustion (kJ mol⁻¹): C −394, H₂ −286, C₂H₆ −1560. Find ΔH of formation of C₂H₆. :: 연소로 생성 구하기 :: 2C + 3H₂ → C₂H₆ ~ 구할 식을 먼저 써요. ;; 2(−394) + 3(−286) − (−1560) ~ 연소라서 반응물 − 생성물이에요. ;; = −1646 + 1560 = −86 kJ mol⁻¹ ~ 단위와 부호를 써요.
W enthalpy cycle=엔탈피 순환; route=경로; thermochemical equation=열화학 반응식; maximum temperature=최고 온도
Q With combustion data, ΔH of reaction equals… | 연소 자료로 구할 때는? | sum for reactants − sum for products ; sum for products − sum for reactants ; sum of all values ; bonds formed − bonds broken | 아래로 내려가는 화살표예요.
Q 50 cm³ of solution warms by 6.0 °C. q = … (c = 4.18 J g⁻¹ °C⁻¹) | q는? | 1254 J ; 209 J ; 25.1 J ; 12 540 J | 50 × 4.18 × 6.0이에요.
Q The value of ΔH is given per… | ΔH는 무엇마다의 값일까? | mole of the reaction as written ; gram of solution ; degree Celsius ; litre of gas | q를 몰로 나눈 다음 부호를 붙여요.
`);
DM('c8', `
S 분포 곡선을 말로 풀기 :: 온도를 올리면 곡선의 꼭대기가 <b>오른쪽으로 가고 낮아져요</b>. 넓이(입자의 수)는 그대로예요. E<sub>a</sub> 오른쪽의 넓이가 훌쩍 늘어나니 성공하는 충돌이 많아져요. ¶ 촉매는 곡선을 안 건드려요. E<sub>a</sub> 선을 왼쪽으로 옮길 뿐이에요. ¶ 농도나 압력을 올리면 곡선도 선도 그대로이고, 부딪히는 횟수만 늘어요. 세 경우에 <b>무엇이 바뀌고 무엇이 그대로인지</b>를 표로 외우세요.
E Rates: [A] 0.10, [B] 0.10: 2.0 × 10⁻³; [A] 0.30, [B] 0.10: 6.0 × 10⁻³; [A] 0.30, [B] 0.20: 6.0 × 10⁻³ mol dm⁻³ s⁻¹. Find the rate equation and k. :: 표에서 속도식까지 :: A: ×3 gives ×3, so first order; B: ×2 gives no change, so zero order ~ 하나만 바뀐 줄끼리 견줘요. ;; rate = k[A] ~ 0차는 쓰지 않아요. ;; k = {2.0 × 10⁻³//0.10} = 0.020 s⁻¹ ~ 단위까지 구해요.
W zero / first / second order=0차 / 1차 / 2차; fraction of particles=입자의 비율; proportional to=~에 비례하는; peak of the curve=곡선의 꼭대기
Q When temperature increases, the peak of the Maxwell–Boltzmann curve… | 꼭대기는? | moves right and becomes lower ; moves left and becomes higher ; moves right and becomes higher ; does not move | 넓이는 같아야 해요.
Q Increasing the pressure of gases increases the rate because… | 압력을 높이면 빨라지는 까닭은? | collisions are more frequent ; the activation energy falls ; particles have more energy ; the catalyst works better | 더 빽빽해져요.
Q The units of k for rate = k[A]² are… | k의 단위는? | mol⁻¹ dm³ s⁻¹ ; s⁻¹ ; mol dm⁻³ s⁻¹ ; mol⁻² dm⁶ s⁻¹ | 속도를 농도의 제곱으로 나눠요.
`);
DM('c9', `
S ICE 표로 빠르게 :: I(처음), C(변화), E(평형) 세 줄을 그려요. 변화 줄은 <b>반응식의 계수 비율 그대로</b> 써요. N₂ + 3H₂ ⇌ 2NH₃면 −x, −3x, +2x예요. ¶ 평형에서 아는 것 하나로 x를 구하면 나머지가 모두 채워져요. 그다음 부피로 나눠 농도를 구하고 K<sub>c</sub>에 넣어요. ¶ 부피로 나누는 것을 잊는 실수가 많아요. 위아래의 몰수가 같을 때만 부피가 지워져요.
E 2.0 mol of N₂ and 6.0 mol of H₂ are placed in a 2.0 dm³ vessel. At equilibrium there are 2.0 mol of NH₃. Find Kc. :: ICE 표로 끝까지 :: 2x = 2.0, x = 1.0: N₂ 1.0, H₂ 3.0, NH₃ 2.0 mol ~ 변화 줄을 채워요. ;; concentrations: 0.50, 1.5, 1.0 mol dm⁻³ ~ 2.0으로 나눠요. ;; Kc = {1.0²//0.50 × 1.5³} = 0.59 mol⁻² dm⁶ ~ 단위도 구해요.
W initial amount=처음의 양; change=변화한 양; equilibrium mixture=평형 혼합물; equilibrium concentration=평형 농도
Q In 2SO₂ + O₂ ⇌ 2SO₃, 0.40 mol of SO₂ reacts. How much O₂ reacts? | 반응한 O₂는? | 0.20 mol ; 0.40 mol ; 0.80 mol ; 0.10 mol | 계수의 비가 2 : 1이에요.
Q Kc is calculated using… | Kc에 넣는 것은? | equilibrium concentrations ; initial concentrations ; masses ; moles that reacted | 평형에서의 농도예요.
Q The forward reaction is endothermic. Raising the temperature makes Kc… | 정반응이 흡열이면 온도를 올릴 때 Kc는? | larger ; smaller ; zero ; unchanged | 생성물 쪽으로 가요.
`);
DM('c10', `
S pH 문제의 갈림길 :: 먼저 <b>무엇이 남아 있는지</b>를 보세요. 센산만 있으면 −log[H⁺], 센염기만 있으면 pOH를 거쳐 14에서 빼기, 약산만 있으면 [H⁺] = √(K<sub>a</sub>c), 약산과 그 염이 함께면 완충 공식이에요. ¶ 산과 염기를 섞었다면 몰을 먼저 빼요. 남은 것이 무엇인지 정해진 뒤에야 갈 길이 정해져요. ¶ 부피가 늘어난 것도 잊지 마세요. 25 cm³와 15 cm³를 섞으면 40 cm³로 나눠야 해요.
E 25.0 cm³ of 0.100 mol dm⁻³ HCl is mixed with 15.0 cm³ of 0.100 mol dm⁻³ NaOH. Find the pH. :: 섞은 뒤 남은 것 :: moles: H⁺ 2.50 × 10⁻³, OH⁻ 1.50 × 10⁻³ ~ 몰부터 구해요. ;; H⁺ left = 1.00 × 10⁻³ mol in 40.0 cm³, [H⁺] = 0.0250 ~ 합친 부피로 나눠요. ;; pH = 1.60 ~ 소수 둘째 자리까지 써요.
W pH scale=pH 척도; excess acid=남은 산; total volume=합친 부피; half-neutralisation point=반만 중화된 점
Q For a weak acid, [H⁺] is approximately… | 약산의 [H⁺]는? | √(Ka × c) ; Ka × c ; c ; Ka/c | HA와 A⁻의 관계에서 나와요.
Q 0.010 mol dm⁻³ HCl is diluted 10 times. Its pH changes from 2 to… | 열 배로 묽히면 pH는? | 3 ; 1 ; 20 ; 12 | 자릿수가 하나 내려가요.
Q Equal amounts in moles of HCl and NaOH react completely in dilute aqueous solution at 25 °C. The final pH is approximately… | 묽은 수용액에서 같은 몰수의 HCl과 NaOH가 완전히 반응했을 때 25 °C에서의 pH는 약 얼마일까요? | 7 ; 0 ; 14 ; 1 | HCl과 NaOH는 1 대 1로 반응해요. 과량의 산이나 염기가 없으므로 25 °C에서 pH는 약 7이에요.
`);
DM('c16', `
S 어느 쪽이 산화될까, 표를 읽는 한 가지 법 :: 표준 전극 전위를 위아래로 적고 <b>값이 더 양수인 쪽이 환원</b>, 덜 양수인 쪽이 산화라고 정해요. E°cell = 양수인 쪽 − 음수인 쪽이라 언제나 양수가 나와요. ¶ 계수를 곱해도 E°는 곱하지 않아요. 전압은 몇 몰이 흐르든 같으니까요. 건전지를 큰 것으로 바꿔도 1.5 V인 것과 같아요. ¶ 전기분해는 반대예요. 저절로 안 일어나는 것을 전원으로 억지로 시키는 거예요.
E A current of 3.00 A flows through molten Al₂O₃ for 2.00 hours. Find the mass of aluminium formed. (F = 96 500, Al = 27.0) :: 전하에서 질량까지 :: Q = 3.00 × 7200 = 21 600 C ~ 시간을 초로 바꿔요. ;; n(e⁻) = {21 600//96 500} = 0.224 mol; Al³⁺ + 3e⁻ → Al, so n(Al) = 0.0746 mol ~ 전자 셋에 하나예요. ;; mass = 2.01 g ~ 27.0을 곱해요.
W spontaneous=저절로 일어나는; cell diagram=전지식; external circuit=바깥 회로; discharge=방전되다
Q E°: Cu²⁺/Cu +0.34 V, Mg²⁺/Mg −2.37 V. E°cell = … | 전지의 전압은? | 2.71 V ; 2.03 V ; −2.71 V ; −2.03 V | 0.34 − (−2.37)이에요.
Q If a half-equation is doubled, its E° value… | 반쪽 반응식을 두 배 하면 E°는? | stays the same ; doubles ; halves ; changes sign | 전압은 양과 상관없어요.
Q How many moles of electrons deposit 1 mol of Cu from Cu²⁺? | 구리 1 mol에 전자는? | 2 ; 1 ; 3 ; 0.5 | Cu²⁺ + 2e⁻예요.
`);
DM('c11', `
S 이름 붙이기 순서 :: ① 가장 긴 탄소 사슬을 찾아요(종이 위에서 꺾여 있어도 돼요) ② 작용기나 가지가 <b>가장 작은 번호</b>를 받게 셉니다 ③ 가지를 알파벳순으로 적어요 ④ 같은 것이 둘이면 di, 셋이면 tri예요. ¶ 숫자와 숫자 사이는 쉼표, 숫자와 글자 사이는 붙임표예요. 2,2-dimethylbutane처럼요. ¶ 이성질체를 다 그리라는 문제는 긴 사슬부터 하나씩 줄여 가며 가지를 옮겨요. 이름을 붙여 보고 같은 이름이면 같은 분자예요.
E Draw and name all the structural isomers of C₅H₁₂. :: 빠짐없이 찾기 :: pentane: five carbons in a chain ~ 가장 긴 사슬부터. ;; 2-methylbutane: four in the chain, one branch ~ 3번에 붙여도 같은 것이에요. ;; 2,2-dimethylpropane: three in the chain, two branches ~ 이렇게 세 개뿐이에요.
W longest chain=가장 긴 사슬; branch=가지; side chain=곁사슬; Markovnikov’s rule=마르코브니코프 규칙
Q How many structural isomers does C₄H₁₀ have? | C₄H₁₀의 구조 이성질체는? | 2 ; 1 ; 3 ; 4 | butane과 2-methylpropane이에요.
Q CH₃CH₂CH(CH₃)CH₂CH₃ is… | 이름은? | 3-methylpentane ; 2-ethylbutane ; hexane ; 2-methylpentane | 가장 긴 사슬이 다섯이에요.
Q The major product forms through the more stable… | 주된 생성물은 무엇을 거칠까? | carbocation ; free radical ; alkane ; anion | 3차가 2차보다, 2차가 1차보다 안정해요.
`);
DM('c17', `
S 조건 하나가 생성물을 바꾼다 :: 같은 2-bromopropane과 NaOH라도 <b>물에 녹이고 따뜻하게</b> 하면 치환이라 propan-2-ol, <b>에탄올에 녹이고 뜨겁게</b> 하면 제거라 propene이에요. ¶ 까닭은 OH⁻의 역할이에요. 탄소를 공격하면 친핵체, 옆의 수소를 떼면 염기예요. ¶ 답안에는 시약, 용매, 온도 세 가지를 모두 쓰세요. “NaOH”만 쓰면 어느 쪽인지 알 수 없어서 점수가 안 나와요.
E Give the reagents, conditions and organic product for each step: 1-bromobutane → but-1-ene and 1-bromobutane → butan-1-ol. :: 갈라지는 두 길 :: but-1-ene: NaOH in ethanol, heat; elimination ~ OH⁻가 염기예요. ;; butan-1-ol: aqueous NaOH, warm (reflux); substitution ~ OH⁻가 친핵체예요. ;; the solvent and temperature decide which reaction dominates ~ 차이를 말로 맺어요.
W role of the hydroxide ion=수산화 이온의 역할; ethanolic=에탄올에 녹인; aqueous=수용액의; major product=주된 생성물
Q In elimination, OH⁻ acts as a… | 제거에서 OH⁻는? | base ; nucleophile ; electrophile ; catalyst | 수소를 H⁺로 떼어 가요.
Q Which conditions give an alcohol from a halogenoalkane? | 알코올이 되는 조건은? | aqueous NaOH, warm ; ethanolic NaOH, hot ; concentrated H₂SO₄ ; UV light | 물에 녹인 것이에요.
Q The C–I bond breaks faster than the C–Cl bond because… | C–I가 더 빨리 끊어지는 까닭은? | it has a lower bond enthalpy ; it is more polar ; iodine is a gas ; it is shorter | 극성보다 결합의 세기가 정해요.
`);
DM('c12', `
S 합성 경로를 거꾸로 생각하기 :: “ethene에서 ethyl ethanoate를 만들어라”는 끝에서 거꾸로 풀어요. 에스터는 알코올과 카복실산에서 나와요. 에탄산은 에탄올을 산화한 것, 에탄올은 에텐에 물을 붙인 것이에요. ¶ 그러면 앞으로 읽었을 때 에텐 → 에탄올 → (일부를 산화) 에탄산 → 둘을 섞어 에스터가 돼요. ¶ 화살표마다 <b>시약과 조건</b>을 적어야 점수예요. 탄소 수가 늘어야 하면 KCN으로 하나를 붙이는 길을 떠올리세요.
E Two unlabelled liquids are propanal and propanone. Describe a test to tell them apart. :: 구별하는 시험 :: warm each with Tollens’ reagent (or Fehling’s solution) ~ 시약과 조건을 써요. ;; propanal: silver mirror (or brick-red precipitate) ~ 알데하이드는 더 산화돼요. ;; propanone: no change ~ 다른 쪽의 결과까지 꼭 써요.
W Fehling’s solution=펠링 용액; synthetic route=합성 경로; reagent and condition=시약과 조건; fruity smell=과일 냄새
Q Which reagent turns an alcohol into an alkene? | 알코올을 알켄으로 바꾸는 것은? | concentrated H₂SO₄, heat ; aqueous NaOH ; Tollens’ reagent ; bromine water | 물을 떼어 내요.
Q The ester made from methanol and ethanoic acid is… | 이 에스터의 이름은? | methyl ethanoate ; ethyl methanoate ; ethyl ethanoate ; methyl methanoate | 알코올 이름이 앞이에요.
Q Which gives no reaction with acidified dichromate? | 다이크로뮴산과 반응하지 않는 것은? | propanone ; propanal ; propan-1-ol ; propan-2-ol | 케톤은 더 산화되지 않아요.
`);
DM('c18', `
S NMR 문제를 푸는 표 그리기 :: 신호마다 네 칸을 채워요. 위치(δ), 넓이 비(H의 수), 갈라진 모양, 그래서 옆에 있는 H의 수. <b>갈라진 개수 − 1 = 이웃 탄소의 H</b>예요. ¶ 삼중선 3H와 사중선 2H가 함께 보이면 CH₃CH₂–예요. 단일선 3H가 δ 2.1쯤이면 C=O 옆의 CH₃예요. ¶ 조각을 이어 붙인 다음 분자식의 원자가 모두 쓰였는지 세어 보세요. 안 맞으면 어딘가 빠진 거예요.
E C₄H₈O₂ shows a triplet (3H, δ 1.2), a singlet (3H, δ 2.0) and a quartet (2H, δ 4.1). Deduce the structure. :: 조각을 맞추기 :: triplet 3H + quartet 2H: CH₃CH₂– ~ 서로 이웃이에요. ;; δ 4.1 means the CH₂ is next to O; singlet 3H at δ 2.0 is CH₃C=O ~ 위치가 힌트예요. ;; CH₃COOCH₂CH₃, ethyl ethanoate ~ 원자 수가 맞아요.
W n + 1 rule=n + 1 규칙; neighbouring protons=이웃한 수소; deduce the structure=구조를 알아내다; downfield=δ가 큰 쪽
Q A signal is split into a quartet. The neighbouring carbon has… | 사중선이면 이웃 탄소에 H는? | 3 hydrogens ; 4 hydrogens ; 2 hydrogens ; no hydrogens | n + 1 = 4예요.
Q A very broad IR absorption from 2500 to 3300 cm⁻¹ with a peak at 1710 cm⁻¹ shows… | 이 IR이 보여 주는 것은? | a carboxylic acid ; an alcohol only ; an alkane ; an alkene | O–H와 C=O가 함께 있어요.
Q A peak at m/z = M − 15 suggests loss of… | M − 15는 무엇이 떨어진 것? | CH₃ ; OH ; C₂H₅ ; Cl | CH₃의 질량이 15예요.
`);
DM('c13', `
S 토의 한 문단을 완성해 보기 :: 약한 문장: “The result was wrong because of human error.” 무엇이, 어느 쪽으로, 얼마나 틀렸는지가 하나도 없어요. ¶ 고친 문장: “The enthalpy change (−42 kJ mol⁻¹) was less exothermic than the literature value (−57 kJ mol⁻¹), because heat was lost through the open top of the cup. A lid and a cooling-curve correction would reduce this error.” ¶ 뼈대는 <b>값 비교 → 방향 → 까닭 → 고칠 방법</b>이에요. “human error”라는 말은 아예 쓰지 마세요.
E Your value is −42 kJ mol⁻¹ and the literature value is −57 kJ mol⁻¹. Calculate the percentage error and comment. The total apparatus uncertainty is 2%. :: 오차를 해석하기 :: {57 − 42//57} × 100 = 26% ~ 참값으로 나눠요. ;; 26% is much larger than 2% ~ 불확도와 견줘요. ;; the difference is due to the method (heat loss), not the apparatus ~ 무엇을 고칠지 알 수 있어요.
W secondary source=2차 자료; compare with=~와 비교하다; improvement=개선점; appendix=부록
Q Which phrase should be avoided in a discussion? | 토의에서 피할 말은? | “human error” ; “heat loss” ; “systematic error” ; “literature value” | 무엇이 잘못됐는지 말해 주지 않아요.
Q The percentage error is smaller than the total uncertainty. This means… | 오차가 불확도보다 작으면? | the difference can be explained by the apparatus ; the method is badly wrong ; the literature value is wrong ; the results are invalid | 기구의 한계 안에 있어요.
Q In a report, a table must always have… | 표에 꼭 있어야 하는 것은? | headings with units ; colour ; a conclusion ; a reference list | 단위는 제목 칸에 써요.
`);

;
// IEN_SAFE8_V1
/* 생물 한 단계 더: 헷갈리는 짝, 끝까지 쓰는 답안, 확인 문제. 형식은 deepchem.js */
DM('bi1', `
S 헷갈리는 짝: 녹말, 글리코젠, 셀룰로스 :: 셋 다 포도당으로 만들어요. 다른 것은 <b>α인지 β인지, 가지가 있는지</b>예요. ¶ 녹말은 α라서 둥글게 말려 작은 자리에 많이 들어가요. 글리코젠은 α에 가지가 아주 많아 끝이 많으니 빨리 분해돼요. 움직이는 동물에게 딱 맞죠. 셀룰로스는 β라서 하나 걸러 뒤집히며 곧게 뻗고, 옆 사슬과 수소 결합으로 묶여 밧줄이 돼요. ¶ 답안은 “구조 → 그래서 → 기능”을 한 줄씩 짝지어 쓰세요. 구조만 늘어놓으면 절반만 받아요.
E Explain how the structure of cellulose makes it suitable for cell walls. :: 구조에서 기능으로 :: long, straight chains of β-glucose, with alternate molecules inverted ~ 곧은 까닭까지 써요. ;; many hydrogen bonds between parallel chains form microfibrils ~ 하나는 약해도 많으면 세요. ;; this gives high tensile strength, so the wall resists bursting when water enters ~ 세포가 터지지 않는다는 기능으로 맺어요.
W microfibril=미세섬유; tensile strength=당기는 힘에 견디는 세기; branched=가지가 있는; compact=빽빽하고 작은
Q Glycogen can be broken down quickly because… | 글리코젠이 빨리 분해되는 까닭은? | it has many branch ends for enzymes ; it is made of β-glucose ; it is soluble ; it contains nitrogen | 효소가 붙을 끝이 많아요.
Q Which feature makes starch good for storage? | 녹말이 저장에 좋은 점은? | It is insoluble, so it does not affect water potential. ; It is very soluble. ; It forms strong fibres. ; It passes through membranes. | 물을 끌어들이지 않아요.
Q Which molecule contains C, H, O and N? | C, H, O, N이 모두 있는 것은? | a protein ; a triglyceride ; starch ; glucose | 아미노산에 질소가 있어요.
`);
DM('bi15', `
S 헷갈리는 짝: 비열, 증발열, 응집력 :: 비열이 크다 = <b>온도가 잘 안 변한다</b>(바다와 몸이 안정해요). 증발열이 크다 = <b>날아갈 때 열을 많이 가져간다</b>(땀으로 식어요). 응집력이 크다 = 서로 붙들고 있다(물관에서 물기둥이 안 끊겨요). ¶ 셋 다 뿌리는 하나, 물 분자 사이의 수소 결합이에요. 그래서 답안은 “물이 극성이라 수소 결합을 많이 한다”로 시작하고, 성질, 생물에서의 쓸모로 이어 가면 돼요.
E Explain why water is a good transport medium in blood. :: 성질에서 쓸모로 :: water molecules are polar ~ 한쪽은 δ+, 한쪽은 δ−예요. ;; they surround ions and polar molecules such as glucose, so these dissolve ~ 용매라는 말만 쓰지 말고 까닭을 써요. ;; dissolved substances are carried around the body in the plasma ~ 기능으로 맺어요.
W thermal stability=온도의 안정; transport medium=운반하는 매질; complementary base pairing=상보적 염기쌍; semi-conservative=반보존적인
Q Water rises in the xylem as an unbroken column because of… | 물기둥이 안 끊어지는 까닭은? | cohesion ; high specific heat capacity ; low density of ice ; ATP | 물 분자끼리 붙들어요.
Q A DNA strand reads 5′-ATGC-3′. The complementary strand, read 3′ to 5′, is… | 상보적 가닥은? | TACG ; ATGC ; UACG ; GCAT | A–T, G–C예요.
Q ATP releases energy when… | ATP가 에너지를 내는 때는? | a phosphate group is removed by hydrolysis ; adenine is removed ; ribose is oxidised ; a phosphate group is added | ADP와 Pi가 돼요.
`);
DM('bi2', `
S 온도 그래프의 두 쪽을 다르게 설명하기 :: 왼쪽 오르막은 <b>운동 에너지</b> 이야기예요. 빨라져서 더 자주, 더 세게 부딪혀 효소–기질 복합체가 많아져요. ¶ 오른쪽 내리막은 <b>모양</b> 이야기예요. 수소 결합이 끊어져 3차 구조가 바뀌고, 활성 부위가 기질과 안 맞아요. ¶ 낮은 온도에서는 변성되지 않아요. 느릴 뿐이라 다시 데우면 돌아와요. “추우면 효소가 죽는다”는 두 군데가 틀린 말이에요. 효소는 살아 있는 것이 아니니까요.
E The rate with 1 mmol dm⁻³ substrate is 20 units without inhibitor and 8 units with inhibitor. At 50 mmol dm⁻³ the rates are 60 and 59 units. Identify the type of inhibitor and explain. :: 숫자로 억제제 가리기 :: at high substrate concentration the inhibitor has almost no effect ~ 60과 59는 거의 같아요. ;; so it is competitive ~ 기질이 많으면 이겨 내요. ;; the inhibitor and substrate compete for the active site; more substrate makes collision with substrate more likely ~ 까닭을 활성 부위로 써요.
W kinetic energy=운동 에너지; collision frequency=충돌 횟수; allosteric site=다른 자리 (알로스테릭); permanent change=되돌릴 수 없는 변화
Q Below the optimum temperature, an enzyme is… | 최적 온도보다 낮으면 효소는? | working slowly but not denatured ; denatured ; destroyed ; working at its maximum | 다시 데우면 돌아와요.
Q With a non-competitive inhibitor, adding much more substrate… | 비경쟁적 억제제가 있을 때 기질을 늘리면? | does not restore the maximum rate ; restores the maximum rate ; removes the inhibitor ; denatures the enzyme | 활성 부위의 모양이 바뀌어 있어요.
Q Initial rates are used because, later in the reaction, … | 처음 속도를 쓰는 까닭은? | the substrate concentration falls ; the enzyme is used up ; the product becomes an enzyme ; the pH is always 7 | 시간이 지나면 기질이 줄어 불공정해요.
`);
DM('bi3', `
S 단백질 하나를 따라가는 여행 :: 이자의 효소가 만들어져 나가는 길을 따라가 봐요. 핵에서 mRNA가 나오고 → 거친면 소포체의 리보솜이 만들고 → 소포체 안에서 접히고 → 소낭에 담겨 골지체로 가서 → 손질되고 포장된 다음 → 소낭이 세포막과 합쳐져 밖으로 나가요(exocytosis). ¶ 이 과정에 드는 ATP는 미토콘드리아가 대요. ¶ <b>기관을 순서대로 잇는</b> 문제가 자주 나와요. 이름만 쓰지 말고 각자 무엇을 했는지 동사로 쓰세요.
E Radioactive amino acids are given to a cell for 3 minutes. State the order in which radioactivity appears in the organelles, and explain. :: 순서로 답하기 :: ribosomes on the rough ER, where amino acids are joined ~ 가장 먼저예요. ;; Golgi apparatus, where the protein is modified and packaged ~ 소낭으로 옮겨져요. ;; secretory vesicles, then outside the cell by exocytosis ~ 끝은 세포 밖이에요.
W secretory vesicle=분비 소낭; ultrastructure=미세 구조; prokaryote=원핵생물; circular DNA=고리 모양 DNA
Q Which organelle would be most numerous in a pancreatic cell that secretes enzymes? | 효소를 분비하는 세포에 많은 것은? | rough endoplasmic reticulum ; chloroplasts ; a large vacuole ; centrioles | 단백질을 많이 만들어요.
Q An image is 60 mm long at × 20 000. The actual length is… | 실제 길이는? | 3 µm ; 1.2 µm ; 30 µm ; 0.3 µm | 60 000 µm ÷ 20 000이에요.
Q Which is found in a bacterium but not in an animal cell? | 세균에는 있고 동물 세포에는 없는 것은? | a plasmid ; a ribosome ; DNA ; a cell membrane | 작은 고리 DNA예요.
`);
DM('bi16', `
S 배율 문제에서 단위로 틀리지 않기 :: 삼각형 I = A × M을 쓰기 전에 <b>둘을 같은 단위로</b> 맞춰요. mm를 µm로 바꾸려면 1000을, µm를 nm로 바꾸려면 또 1000을 곱해요. ¶ 답이 말이 되는지도 보세요. 동물 세포는 10–30 µm, 세균은 1–5 µm, 미토콘드리아는 1–10 µm쯤, 리보솜은 20 nm쯤이에요. 세포가 3 mm로 나왔다면 단위를 틀린 거예요. ¶ 자막대(scale bar)가 있으면 막대를 자로 재서 배율부터 구하면 돼요.
E A scale bar labelled 5 µm is 20 mm long. A nucleus on the same image is 32 mm wide. Find the magnification and the actual width. :: 자막대로 풀기 :: 20 mm = 20 000 µm; M = 20 000 ÷ 5 = × 4000 ~ 단위를 맞춘 다음 나눠요. ;; 32 mm = 32 000 µm ~ 그림의 크기예요. ;; 32 000 ÷ 4000 = 8 µm ~ 핵의 크기로 알맞아요.
W scale bar=자막대; image size=그림의 크기; actual size=실제 크기; electron micrograph=전자 현미경 사진
Q 4.5 mm in µm is… | 4.5 mm는 몇 µm? | 4500 ; 45 ; 0.0045 ; 450 | 1000을 곱해요.
Q Increasing magnification without increasing resolution gives… | 배율만 키우면? | a larger but blurred image ; more detail ; a 3D image ; a smaller image | 자세히 보이지는 않아요.
Q The pellet formed at the highest speed contains… | 가장 빠른 속도에서 가라앉는 것은? | ribosomes ; nuclei ; mitochondria ; whole cells | 가장 작고 가벼워요.
`);
DM('bi4', `
S 물이 어느 쪽으로 갈까: 음수의 함정 :: 물은 수분 퍼텐셜이 <b>높은 곳에서 낮은 곳으로</b> 가요. 순수한 물이 0으로 가장 높고, 무엇이든 녹으면 음수가 돼요. −200은 −800보다 높으니까 −200에서 −800으로 가요. ¶ 수직선에 두 수를 찍고 0에 가까운 쪽에서 화살표를 그리면 안 틀려요. ¶ 동물 세포는 물이 많이 들어오면 터지고(lysis), 식물 세포는 벽이 버텨서 팽팽해져요(turgid). 물이 빠지면 세포막이 벽에서 떨어져요(plasmolysis).
E Cell X has Ψs = −700 kPa and Ψp = 200 kPa. It is next to cell Y with Ψ = −650 kPa. In which direction does water move? :: 두 세포 비교하기 :: Ψ of X = −700 + 200 = −500 kPa ~ Ψ = Ψs + Ψp예요. ;; −500 is higher (less negative) than −650 ~ 0에 가까운 쪽이 높아요. ;; water moves from X to Y by osmosis ~ 방향과 이름을 모두 써요.
W turgid / flaccid=팽팽한 / 늘어진; plasmolysis=원형질 분리; lysis=세포가 터짐; pressure potential=압력 퍼텐셜
Q Which water potential is the highest? | 가장 높은 수분 퍼텐셜은? | −100 kPa ; −500 kPa ; −900 kPa ; −1200 kPa | 0에 가장 가까워요.
Q Red blood cells are placed in pure water. They… | 적혈구를 순수한 물에 넣으면? | swell and burst ; shrink ; become turgid and stay whole ; do not change | 세포벽이 없어요.
Q Facilitated diffusion and active transport both… | 촉진 확산과 능동 수송이 같은 점은? | use membrane proteins ; use ATP ; move against the gradient ; move only water | ATP는 능동 수송만 써요.
`);
DM('bi5', `
S 염색체와 염색분체를 세는 규칙 :: <b>동원체의 수 = 염색체의 수</b>예요. 복제한 뒤에는 염색체 하나에 염색분체 둘이 붙어 있어도 동원체가 하나라서 여전히 하나로 세요. ¶ 사람 세포라면 중기에 염색체 46, 염색분체 92예요. 후기에 동원체가 갈라지는 순간 염색체가 92개가 되고, 말기에 두 핵으로 46개씩 나뉘어요. ¶ DNA의 양은 S기에 두 배가 되고 세포가 나뉠 때 반이 돼요. 염색체의 수와 DNA의 양은 두 배가 되는 때가 다르다는 것이 핵심이에요.
E A cell has 8 chromosomes in G1. State the number of chromosomes and the relative DNA mass (G1 = 1) in G2, anaphase and each daughter cell. :: 수와 양을 나눠 세기 :: G2: 8 chromosomes, DNA 2 ~ 복제했지만 동원체는 8개예요. ;; anaphase: 16 chromosomes in the cell, DNA 2 ~ 염색분체가 갈라져 염색체가 돼요. ;; daughter cell: 8 chromosomes, DNA 1 ~ 처음으로 돌아왔어요.
W centromere=동원체; sister chromatids=자매 염색분체; daughter cell=딸세포; spindle fibre=방추사
Q When does the DNA content of a cell double? | DNA의 양이 두 배가 되는 때는? | S phase ; prophase ; anaphase ; cytokinesis | 복제하는 때예요.
Q When does the number of chromosomes in a cell double? | 염색체의 수가 두 배가 되는 때는? | anaphase of mitosis ; S phase ; prophase ; G2 | 동원체가 갈라져요.
Q After two rounds of replication in ¹⁴N, starting with ¹⁵N DNA, the fraction of hybrid molecules is… | 두 번 복제한 뒤 섞인 것의 비율은? | 1/2 ; 1/4 ; 1 ; 0 | 처음의 두 가닥이 네 분자 중 둘에 있어요.
`);
DM('bi6', `
S 네 가지 글자를 바꿔 쓰는 표 :: 주형 DNA가 TAC이면 mRNA는 AUG, tRNA의 안티코돈은 UAC, 암호 가닥은 ATG예요. <b>mRNA는 암호 가닥과 같고 T만 U</b>라고 기억하면 빨라요. ¶ 안티코돈은 주형 DNA와 같고 T만 U예요. 두 규칙이 나란해요. ¶ 코돈표는 언제나 mRNA로 읽어요. DNA나 안티코돈으로 읽으면 엉뚱한 아미노산이 나와요.
E A gene has the template sequence TAC CGA AAA ATT. The fourth base, C, is deleted. Explain the effect. :: 빠진 글자의 영향 :: before: AUG GCU UUU UAA (4 codons) ~ 먼저 원래의 mRNA를 써요. ;; after deletion of C: AUG CUU UUU AA… ~ 그 뒤가 한 칸씩 밀려요. ;; frameshift: all later codons change, so the protein has a different primary structure and may not work ~ 뒤가 모두 바뀐다는 말이 점수예요.
W codon=코돈; anticodon=안티코돈; frameshift=틀이동; stop codon=종결 코돈
Q The template DNA triplet is GCA. The mRNA codon is… | mRNA 코돈은? | CGU ; GCA ; CGT ; GCU | G–C, C–G, A–U예요.
Q Which mutation is most likely to change every amino acid after it? | 뒤의 아미노산을 모두 바꾸는 것은? | deletion of one base ; substitution of one base ; a silent mutation ; insertion of three bases | 읽는 틀이 밀려요.
Q A polypeptide has 120 amino acids. The minimum number of mRNA bases coding for them is… | 최소 염기 수는? | 360 ; 120 ; 40 ; 240 | 하나에 세 글자예요.
`);
DM('bi7', `
S 불을 끄면, CO₂를 끊으면 :: 캘빈 회로를 물통 두 개로 생각해요. RuBP 통에서 GP 통으로 가려면 CO₂가, GP 통에서 돌아오려면 <b>빛이 만든 ATP와 NADPH</b>가 필요해요. ¶ 불을 끄면 돌아오는 길이 막혀서 GP는 쌓이고 RuBP는 줄어요. CO₂를 끊으면 가는 길이 막혀서 거꾸로 RuBP가 쌓이고 GP는 줄어요. ¶ 두 경우가 정반대라 바꿔 쓰기 쉬워요. 막힌 곳의 <b>앞은 쌓이고 뒤는 마른다</b>고 외우세요.
E At high light intensity, raising CO₂ from 0.04% to 0.10% increased the rate from 30 to 52 units, but raising the temperature had no effect at 0.04%. What was limiting at 0.04%? Explain. :: 제한 요인을 증거로 :: increasing CO₂ increased the rate, so CO₂ was limiting ~ 늘렸을 때 빨라진 것이 제한 요인이에요. ;; temperature was not limiting because changing it had no effect ~ 다른 것은 아니라는 증거도 써요. ;; more CO₂ means more is fixed with RuBP by rubisco, so more GP and GALP form ~ 캘빈 회로로 설명해요.
W light intensity=빛의 세기; photolysis=물의 광분해; carbon fixation=탄소 고정; rate-limiting=속도를 제한하는
Q CO₂ is suddenly removed in bright light. RuBP… | CO₂를 갑자기 없애면 RuBP는? | increases ; decreases to zero at once ; becomes GP faster ; is not affected | 쓰이지 못하고 쌓여요.
Q In dim light, warming the plant has little effect on the rate because… | 어두울 때 따뜻하게 해도 별로 안 빨라지는 까닭은? | light is the limiting factor ; the enzymes are denatured ; there is no CO₂ ; the stomata are open | 모자란 것을 늘려야 빨라져요.
Q A graph of rate against light intensity becomes flat. At this point… | 평평해진 곳에서는? | another factor is limiting ; light is limiting ; photosynthesis has stopped ; chlorophyll is destroyed | 빛을 늘려도 안 빨라져요.
`);
DM('bi8', `
S 탄소를 세면서 따라가기 :: 포도당 C6 → 피루브산 C3 두 개 → 아세틸 C2 두 개와 CO₂ 두 개 → 크렙스 회로에서 CO₂ 네 개. 모두 합쳐 여섯 개, 들어간 탄소와 딱 맞아요. ¶ <b>CO₂가 나오는 곳은 연결 반응과 크렙스 회로뿐</b>이에요. 해당과정과 전자전달계에서는 나오지 않아요. ¶ 산소는 맨 끝에서 물이 돼요. 내쉬는 CO₂의 산소가 마신 산소라고 쓰면 틀려요.
E Rotenone blocks the electron transport chain. Explain its effect on ATP production and on lactate concentration. :: 한 곳이 막히면 :: electrons cannot pass along the chain, so no proton gradient forms ~ 양성자 펌프가 멈춰요. ;; less ATP is made by oxidative phosphorylation, and NADH is not reoxidised ~ NAD가 모자라 크렙스 회로도 멈춰요. ;; pyruvate is reduced to lactate to regenerate NAD, so lactate rises ~ 해당과정만이라도 돌리려는 거예요.
W proton gradient=양성자 기울기; oxidative phosphorylation=산화적 인산화; decarboxylation=탈탄산; regenerate NAD=NAD를 다시 만들다
Q How many CO₂ molecules are released per glucose in the link reaction? | 연결 반응에서 나오는 CO₂는? | 2 ; 4 ; 6 ; 0 | 피루브산 하나에 하나씩이에요.
Q In anaerobic respiration, pyruvate becomes lactate in order to… | 젖산을 만드는 까닭은? | regenerate NAD for glycolysis ; release CO₂ ; make 34 ATP ; use oxygen | NAD가 있어야 해당과정이 돌아요.
Q Where is the proton gradient used to make ATP? | 양성자 기울기로 ATP를 만드는 곳은? | across the inner mitochondrial membrane ; in the cytoplasm ; in the matrix only ; across the cell membrane | ATP 합성효소가 박혀 있어요.
`);
DM('bi9', `
S 해리 곡선을 세 자리에서 읽기 :: 허파처럼 산소가 많은 곳에서는 곡선 위쪽이라 거의 꽉 차요(97%). 쉬는 근육에서는 75%쯤, 달리는 근육에서는 20%쯤이에요. <b>두 자리의 차이가 내려놓은 산소</b>예요. ¶ 곡선이 오른쪽으로 가면 같은 산소 분압에서 덜 붙들어요. CO₂가 많아졌을 때(보어 효과)예요. 왼쪽이면 더 세게 붙들어요. 태아의 헤모글로빈, 산소가 적은 곳에 사는 라마가 그래요. ¶ S자인 까닭은 첫째 산소가 붙으면 모양이 바뀌어 다음이 쉬워지기 때문이에요.
E Haemoglobin is 96% saturated in the lungs and 30% saturated in active muscle. 100 cm³ of blood carries 20 cm³ of O₂ when fully saturated. Calculate the volume of O₂ released. :: 차이를 부피로 :: 96 − 30 = 66% ~ 내려놓은 비율이에요. ;; 0.66 × 20 ~ 꽉 찼을 때의 양에 곱해요. ;; = 13.2 cm³ per 100 cm³ of blood ~ 단위까지 써요.
W partial pressure of oxygen=산소 분압; affinity=친화력; fetal haemoglobin=태아 헤모글로빈; percentage saturation=포화도
Q A dissociation curve shifted to the left means… | 곡선이 왼쪽으로 가면? | higher affinity for oxygen ; lower affinity for oxygen ; less haemoglobin ; no change | 낮은 분압에서도 붙들어요.
Q Fetal haemoglobin must have a higher affinity than adult haemoglobin so that… | 태아의 친화력이 높아야 하는 까닭은? | oxygen passes from mother to fetus ; CO₂ is not produced ; the heart beats more slowly ; glucose crosses the placenta | 어머니의 피에서 빼앗아 와야 해요.
Q Which has a thick muscular wall to withstand high pressure? | 두꺼운 근육벽을 가진 것은? | artery ; vein ; capillary ; venule | 심장에서 바로 나와요.
`);
DM('bi17', `
S 압력 그래프에서 판막을 찾는 법 :: 판막은 압력이 <b>높은 쪽에서 낮은 쪽으로만</b> 열려요. 그래서 두 선이 <b>만나는 점마다 판막이 여닫혀요</b>. ¶ 심실의 압력이 심방보다 커지는 순간 방실판막이 닫히고(첫 소리), 대동맥보다 커지는 순간 반달판막이 열려요. 심실이 대동맥보다 낮아지면 반달판막이 닫히고(둘째 소리), 심방보다 낮아지면 방실판막이 열려요. ¶ 심박출량 = 한 번에 내보내는 양 × 심박수, 심박수는 60 ÷ 한 박동의 시간이에요.
E One cardiac cycle takes 0.8 s and the cardiac output is 5.25 dm³ min⁻¹. Find the stroke volume. :: 거꾸로 구하기 :: heart rate = 60 ÷ 0.8 = 75 beats per minute ~ 먼저 심박수예요. ;; 5.25 dm³ = 5250 cm³ ~ 단위를 맞춰요. ;; 5250 ÷ 75 = 70 cm³ ~ 어른의 보통 값이에요.
W semilunar valve=반달판막; atrioventricular valve=방실판막; diastole=이완기; heart rate=심박수
Q The semilunar valves open when… | 반달판막이 열리는 때는? | ventricular pressure exceeds arterial pressure ; atrial pressure exceeds ventricular pressure ; the atria contract ; arterial pressure exceeds ventricular pressure | 높은 쪽에서 밀어 열어요.
Q The delay at the AVN allows… | 방실결절에서 늦추는 까닭은? | the ventricles to fill before they contract ; the atria to fill ; the valves to be repaired ; the heart to rest for a minute | 심방이 먼저 다 비워야 해요.
Q Why is the wall of the left ventricle thicker? | 왼심실의 벽이 두꺼운 까닭은? | It pumps blood around the whole body. ; It holds more blood. ; It contains more valves. ; It receives blood from the body. | 더 멀리, 더 세게 보내요.
`);
DM('bi18', `
S 헷갈리는 짝: 물관과 체관 :: 물관(xylem)은 물과 무기 이온을 <b>위로만</b>, 죽은 세포의 빈 관으로, 증산이 끌어 올려요. 에너지가 안 들어요. ¶ 체관(phloem)은 당을 <b>필요한 곳이면 어디로든</b>, 살아 있는 체관세포와 반세포로, 압력의 차이로 밀어요. 싣는 데 ATP가 들어요. ¶ 껍질을 고리로 벗기면(ringing) 체관만 끊어져서 위쪽에 당이 쌓여 부풀어요. 물은 계속 올라가서 잎은 안 시들어요. 이 실험이 둘의 증거예요.
E Describe the mass flow hypothesis for the movement of sucrose from a leaf to a root. :: 압력으로 밀기 :: sucrose is actively loaded into the phloem at the source, lowering its water potential ~ ATP가 드는 곳이에요. ;; water enters from the xylem by osmosis, raising the hydrostatic pressure ~ 잎 쪽의 압력이 높아져요. ;; at the sink sucrose is removed and water leaves, so pressure is lower; the solution flows down the pressure gradient ~ 두 끝의 차이로 흘러요.
W source / sink=내보내는 곳 / 받는 곳; companion cell=반세포; sieve tube=체관; hydrostatic pressure=정수압
Q A ring of bark is removed from a tree. Above the ring… | 껍질을 고리로 벗기면 위쪽은? | sugars collect and the stem swells ; leaves wilt at once ; water stops rising ; nothing happens | 체관이 끊겼어요.
Q Transpiration is slower at night mainly because… | 밤에 증산이 느린 까닭은? | the stomata close ; roots stop growing ; the xylem closes ; the phloem is full | 빛이 없으면 닫혀요.
Q Which evidence supports active loading of sucrose into the phloem? | 당을 싣는 데 에너지가 든다는 증거는? | Metabolic poisons stop translocation. ; Xylem cells are dead. ; Water moves up the stem. ; Stomata close at night. | ATP가 없으면 멈춰요.
`);
DM('bi10', `
S 활동 전위 그래프에 말 붙이기 :: ① −70 mV 휴지: 펌프가 Na⁺ 3개를 밖으로, K⁺ 2개를 안으로 ② −55 mV 문턱을 넘으면 Na⁺ 통로가 열려 +40까지 ③ Na⁺ 통로가 닫히고 K⁺ 통로가 열려 내려감 ④ 너무 내려갔다가(과분극) 되돌아옴. ¶ <b>자극이 세도 높이는 같아요</b>(전부 아니면 전무). 센 자극은 더 자주 신호를 보내는 것으로 알려요. ¶ 불응기가 있어서 신호가 뒤로 가지 않고 하나하나 떨어져 있어요.
E Explain how the nervous system shows the difference between a weak stimulus and a strong stimulus. :: 세기를 알리는 법 :: action potentials are all the same size (all-or-nothing) ~ 높이로는 못 알려요. ;; a strong stimulus produces a higher frequency of action potentials ~ 횟수로 알려요. ;; it may also stimulate more neurones ~ 하나 더 쓰면 완전해요.
W all-or-nothing=전부 아니면 전무; threshold=문턱값; refractory period=불응기; hyperpolarisation=과분극
Q A stronger stimulus above the threshold causes… | 문턱보다 센 자극은? | more frequent action potentials ; larger action potentials ; slower impulses ; a longer axon | 크기는 늘 같아요.
Q During repolarisation, … | 재분극에서는? | K⁺ diffuses out of the axon ; Na⁺ diffuses into the axon ; Ca²⁺ leaves the axon ; ATP is released | 안쪽이 다시 음수가 돼요.
Q Acetylcholinesterase is important because it… | 이 효소가 중요한 까닭은? | breaks down the transmitter so the next signal can pass ; makes the transmitter ; opens sodium channels ; insulates the axon | 안 지우면 계속 켜져 있어요.
`);
DM('bi11', `
S 다양성이 생기는 세 곳 :: ① 교차: 감수 1분열 전기에 상동 염색체가 조각을 바꿔요 ② 독립 배열: 중기에 쌍이 제멋대로 서요. 사람은 2²³, 800만 가지예요 ③ 수정: 아무 정자와 아무 난자가 만나요. ¶ <b>감수 1분열은 상동 염색체가, 2분열은 염색분체가</b> 갈라져요. 이것을 바꿔 쓰면 뒤가 모두 틀려요. ¶ 체세포 분열은 똑같은 둘, 감수 분열은 서로 다른 넷이에요.
E An organism has 2n = 6. How many different combinations of chromosomes are possible in its gametes, ignoring crossing over? How many after fertilisation? :: 경우의 수로 :: n = 3 pairs, so 2³ = 8 combinations ~ 쌍마다 둘 중 하나예요. ;; fertilisation: 8 × 8 = 64 ~ 정자와 난자의 경우를 곱해요. ;; crossing over makes the real number much larger ~ 무시한 것도 한 줄 써요.
W homologous pair=상동 염색체 쌍; haploid / diploid=반수체 / 이배체; bivalent=이가 염색체; random fertilisation=무작위 수정
Q In meiosis I, … are separated. | 감수 1분열에서 갈라지는 것은? | homologous chromosomes ; sister chromatids ; centromeres ; DNA strands | 쌍이 나뉘어 수가 반이 돼요.
Q A cell with 2n = 20 undergoes meiosis. Each gamete has… | 생식세포의 염색체는? | 10 chromosomes ; 20 chromosomes ; 40 chromosomes ; 5 chromosomes | 반이에요.
Q Which hormone surge triggers ovulation? | 배란을 일으키는 호르몬은? | LH ; progesterone ; FSH only ; testosterone | 28일 주기의 14일째쯤이에요.
`);
DM('bi19', `
S 꽃의 부분이 열매가 되기까지 :: 수정이 끝나면 이름이 바뀌어요. <b>밑씨(ovule)는 씨, 씨방(ovary)은 열매, 접합자는 배, 극핵과 만난 것은 배젖</b>(3n)이 돼요. ¶ 속씨식물은 정핵 둘이 다 일해요(중복 수정). 하나는 난세포와 만나 2n인 배, 하나는 극핵 둘과 만나 3n인 배젖이에요. ¶ 씨가 싹트는 데는 물, 산소, 알맞은 온도가 꼭 필요해요. 빛은 대부분 필요 없어요. 처음에는 저장한 양분을 쓰니까요.
E Explain why seeds need water and oxygen, but not usually light, to germinate. :: 까닭을 하나씩 :: water activates enzymes, swells the seed and triggers gibberellin release ~ 하는 일을 세 가지나 댈 수 있어요. ;; oxygen is needed for aerobic respiration, which releases ATP for growth ~ 자라려면 에너지가 많이 들어요. ;; light is not needed because the seed uses stored starch, not photosynthesis ~ 잎이 나온 다음 필요해요.
W ovule / ovary=밑씨 / 씨방; endosperm=배젖; double fertilisation=중복 수정; embryo=배
Q After fertilisation, the ovule develops into the… | 수정 뒤 밑씨는 무엇이 될까? | seed ; fruit ; petal ; pollen tube | 씨방이 열매, 밑씨가 씨예요.
Q The endosperm nucleus is triploid because… | 배젖이 3n인 까닭은? | one male nucleus fuses with two polar nuclei ; two sperm fertilise the egg ; meiosis fails ; the embryo divides | 1n + 1n + 1n이에요.
Q A seed loses dry mass in the first days of germination because… | 싹틀 때 마른 질량이 주는 까닭은? | stored food is respired ; it takes in water ; it photosynthesises ; the seed coat grows | 호흡으로 CO₂가 되어 나가요.
`);
DM('bi12', `
S 오줌의 표를 읽는 법 :: 혈장, 거른 액, 오줌의 농도를 견주는 표가 자주 나와요. ① 혈장에는 있는데 거른 액에 없다 = 너무 커서 못 걸러짐(단백질) ② 거른 액에는 있는데 오줌에 없다 = <b>모두 되찾음</b>(포도당) ③ 오줌에서 훨씬 진하다 = 물을 되찾았기 때문(요소). ¶ 요소의 양이 늘어난 것이 아니에요. 물이 줄어서 <b>진해진</b> 거예요. 이 한마디를 구별하면 점수가 갈려요. ¶ 포도당이 오줌에 나오면 되찾는 단백질이 모두 바쁠 만큼 혈당이 높다는 뜻이에요.
E Urea is 0.03 g per 100 cm³ in the filtrate and 2.0 g per 100 cm³ in the urine. Calculate how many times more concentrated it is, and explain. :: 진해진 까닭 :: 2.0 ÷ 0.03 = 67 times ~ 같은 단위라 바로 나눠요. ;; most of the water is reabsorbed from the filtrate ~ 요소보다 물이 훨씬 많이 되돌아가요. ;; so the urea is dissolved in a much smaller volume ~ 양이 아니라 부피의 이야기예요.
W filtrate=거른 액; loop of Henle=헨레고리; collecting duct=집합관; reabsorption=재흡수
Q Protein in the urine is a sign of damage to the… | 오줌에 단백질이 있으면 어디가 상한 것일까? | glomerulus (filter) ; collecting duct ; bladder ; loop of Henle | 걸러지면 안 되는 크기예요.
Q More ADH is released. The urine becomes… | ADH가 많아지면 오줌은? | smaller in volume and more concentrated ; larger in volume and dilute ; free of urea ; rich in glucose | 물을 더 되찾아요.
Q Desert animals often have long loops of Henle because… | 사막 동물의 헨레고리가 긴 까닭은? | more water can be reabsorbed ; more urea is made ; filtration is faster ; they drink more | 골짜기가 더 짜져요.
`);
DM('bi13', `
S 하디–바인베르크를 푸는 순서 :: 언제나 <b>열성인 사람의 비율 q²</b>에서 시작해요. 우성은 AA인지 Aa인지 겉으로 모르니까요. ¶ ① q² → ② 루트를 씌워 q → ③ p = 1 − q → ④ 보인자 2pq. ¶ 우성 형질의 비율을 주면 먼저 1에서 빼서 q²을 만들어요. 84%가 우성이면 q² = 0.16, q = 0.4, p = 0.6, 보인자는 0.48이에요. ¶ 이 식이 맞으려면 집단이 크고, 돌연변이, 이주, 선택이 없고, 무작위로 짝지어야 해요.
E In a dihybrid cross, 160 offspring are 95, 28, 27 and 10. Use χ² to test the 9 : 3 : 3 : 1 ratio. (critical value 7.82) :: 카이제곱 끝까지 :: expected: 90, 30, 30, 10 ~ 160을 16으로 나눠 곱해요. ;; χ² = {25//90} + {4//30} + {9//30} + 0 = 0.71 ~ (관찰 − 기대)² ÷ 기대예요. ;; 0.71 &lt; 7.82, so the difference is not significant; the results fit the ratio ~ 우연으로 볼 수 있어요.
W allele frequency=대립유전자 빈도; carrier=보인자; expected ratio=기대 비율; degrees of freedom=자유도
Q Assume Hardy–Weinberg equilibrium at a two-allele locus with complete dominance. 9% of a population shows a recessive trait. The frequency of the recessive allele is… | 두 대립유전자와 완전 우성, 하디·바인베르크 평형을 가정해요. 열성 대립유전자의 빈도는? | 0.3 ; 0.09 ; 0.91 ; 0.7 | √0.09예요.
Q A χ² goodness-of-fit test compares four phenotype classes with a fixed 9 : 3 : 3 : 1 ratio. How many degrees of freedom are there? | 기대 비율이 미리 정해진 네 범주의 카이제곱 적합도 검정에서 자유도는? | 3 ; 4 ; 1 ; 2 | 총개수가 고정돼 있고 표본에서 추정한 모수가 없으므로 자유도는 4 − 1 = 3이에요.
Q A man passes his X chromosome to… | 아버지의 X는 누구에게? | all his daughters ; all his sons ; half his sons ; no children | 아들에게는 Y를 줘요.
`);
DM('bi20', `
S 자연선택 답안의 여섯 줄 :: ① 집단에 변이가 있다(돌연변이로 생김) ② 환경에 선택 압력이 있다 ③ 어떤 대립유전자를 가진 개체가 유리하다 ④ 살아남아 <b>번식한다</b> ⑤ 그 대립유전자를 자손에게 물려준다 ⑥ 여러 세대가 지나 빈도가 커진다. ¶ “필요해서 변했다”나 “적응하려고 노력했다”는 틀린 말이에요. <b>변이가 먼저 있었고 환경이 고른 것</b>이에요. ¶ 개체가 변하는 것이 아니라 집단의 비율이 변해요.
E Explain how a population of insects became resistant to an insecticide. :: 여섯 줄로 쓰기 :: mutation produced an allele for resistance before the insecticide was used ~ 살충제가 돌연변이를 만든 것이 아니에요. ;; the insecticide killed the insects without the allele; resistant insects survived and reproduced ~ 살아남기와 번식을 모두 써요. ;; they passed on the allele, so its frequency increased over many generations ~ 빈도로 맺어요.
W selection pressure=선택 압력; directional / stabilising selection=방향성 / 안정화 선택; gene pool=유전자 풀; reproductive isolation=생식적 격리
Q Which statement about natural selection is correct? | 옳은 문장은? | Variation exists before the environment changes. ; Organisms change because they need to. ; Individuals evolve during their lives. ; Mutations are always useful. | 있던 것 가운데 골라져요.
Q Birth weight is usually around 3.5 kg because very small and very large babies survive less often. This is… | 어떤 선택일까? | stabilising selection ; directional selection ; genetic drift ; speciation | 가운데가 유리해요.
Q Two populations are different species when they… | 다른 종이라고 하려면? | cannot interbreed to give fertile offspring ; look different ; live in different places ; eat different food | 생식적으로 떨어져 있어요.
`);
DM('bi21', `
S 결론 문장의 틀 하나로 끝내기 :: “The calculated value (…) is greater than the critical value (…) at p = 0.05, so the null hypothesis is <b>rejected</b>. There is a significant difference between … and …, and the probability that this is due to chance is less than 5%.” ¶ 작으면 rejected를 not rejected로, less를 greater로 바꿔요. ¶ “significant”는 크다는 뜻이 아니라 <b>우연으로 보기 어렵다</b>는 뜻이에요. 그리고 “prove(증명했다)”라는 말은 쓰지 마세요. “supports”가 맞아요.
E Two groups of 10 plants have means of 12.1 cm and 15.4 cm with standard deviations of 1.0 and 1.2. What can be said, and what should be done next? :: 평균과 퍼짐 읽기 :: the means differ by 3.3 cm ~ 숫자로 시작해요. ;; mean ± SD: 11.1–13.1 and 14.2–16.6, which do not overlap ~ 겹치지 않으면 차이가 있을 것 같아요. ;; a t-test is needed to decide whether the difference is significant ~ 겹침만으로 단정하지 않아요.
W not significant=유의하지 않은; error bar=오차 막대; standard error=표준오차; support the hypothesis=가설을 뒷받침하다
Q “Significant” in statistics means… | 통계에서 significant는? | unlikely to be due to chance ; very large ; important to people ; proved for certain | 크기와는 다른 말이에요.
Q Large, overlapping error bars suggest that… | 오차 막대가 넓게 겹치면? | the difference may not be significant ; the difference is certain ; the means are wrong ; the sample is too large | 검정으로 확인해요.
Q Which wording is best for a conclusion? | 결론에 알맞은 말은? | “The data support the hypothesis.” ; “The data prove the hypothesis.” ; “The hypothesis is a fact.” ; “The experiment was good.” | 과학은 증명했다고 하지 않아요.
`);
DM('bi14', `
S 전기영동 그림을 읽는 법 :: DNA는 음전하라 <b>+극 쪽으로</b> 가고, 짧을수록 멀리 가요. 사다리(ladder)라고 하는 길이를 아는 줄과 견줘 길이를 읽어요. ¶ 원형 플라스미드를 한 곳에서 자르면 조각이 하나, 두 곳이면 둘이에요. 곧은 DNA는 한 곳이면 둘, 두 곳이면 셋이에요. <b>조각의 길이를 더하면 전체 길이</b>가 되어야 해요. ¶ 친자 확인에서는 아이의 줄에서 어머니의 것을 지우고, 남은 것이 모두 아버지에게 있어야 해요.
E A 6 kb circular plasmid is cut by enzyme A into one piece, and by A and B together into pieces of 4.5 kb and 1.5 kb. How many times does B cut? :: 조각으로 추리하기 :: A cuts once: one linear 6 kb piece ~ 원은 한 번 자르면 하나예요. ;; with B there are two pieces, so there are two cuts in total ~ 원에서는 자른 수 = 조각 수예요. ;; B cuts once; 4.5 + 1.5 = 6 kb, which checks ~ 합으로 확인해요.
W DNA ladder=길이를 아는 DNA 줄; sticky ends=끈끈한 끝; recombinant DNA=재조합 DNA; vector=운반체
Q In gel electrophoresis, DNA moves towards the positive electrode because of its… | +극으로 가는 까닭은? | negatively charged phosphate groups ; bases ; hydrogen bonds ; length | 인산이 음전하예요.
Q A circular DNA molecule is cut at three sites. The number of fragments is… | 원형 DNA를 세 곳에서 자르면? | 3 ; 4 ; 2 ; 6 | 원은 자른 수와 같아요.
Q In PCR, primers are needed because… | 프라이머가 필요한 까닭은? | DNA polymerase needs a starting point ; they cut the DNA ; they separate the strands ; they stain the gel | 시작할 자리를 알려 줘요.
`);

;
/* 경제 한 단계 더: 헷갈리는 짝, 끝까지 쓰는 답안, 확인 문제. 형식은 deepchem.js */
DM('e1', `
S 기회비용을 숫자로 구하는 한 가지 법 :: “A를 하나 더 만들면 B를 몇 개 포기하나”는 <b>포기한 것 ÷ 얻은 것</b>이에요. 자동차 20대를 줄여 식량 40톤을 얻었다면 식량 1톤의 기회비용은 20 ÷ 40 = 0.5대, 자동차 1대의 기회비용은 40 ÷ 20 = 2톤이에요. 둘은 서로 뒤집은 수예요. ¶ 돈을 안 냈다고 기회비용이 0인 것은 아니에요. 무료 콘서트에 간 저녁에 £40을 벌 수 있었다면 기회비용은 £40이에요. ¶ 포기한 것을 <b>모두 더하면 안 돼요</b>. 다음으로 좋은 것 하나만이에요.
E Explain why “free” university education still has an opportunity cost. (4 marks) :: 공짜의 비용 :: For the student, the next best alternative may be full-time work, so the opportunity cost is the wage given up. ~ 개인의 쪽이에요. ;; For society, the resources used, such as teachers and buildings, could have been used for hospitals. ~ 사회의 쪽까지 쓰면 완전해요.
W forgone=포기한; resources=자원; economic problem=경제의 기본 문제; increasing opportunity cost=커지는 기회비용
Q A country gives up 30 cars to gain 10 tonnes of rice. The opportunity cost of 1 tonne of rice is… | 쌀 1톤의 기회비용은? | 3 cars ; 30 cars ; 1/3 car ; 10 cars | 30 ÷ 10이에요.
Q A point outside the PPF is… | PPF 바깥의 점은? | unattainable with current resources ; inefficient ; efficient ; the result of unemployment | 자원이나 기술이 늘어야 해요.
Q “The government should spend more on schools.” This is a… | 이 문장은? | normative statement ; positive statement ; fact ; theory | should가 있으면 의견이에요.
`);
DM('e15', `
S 체제를 평가하는 네 개의 자 :: 시장과 계획을 비교할 때는 같은 자로 재요. ① 효율: 낭비 없이 만드나 ② 선택과 혁신: 이윤이 새 물건을 부르나 ③ 공평: 가난한 사람도 필요한 것을 얻나 ④ <b>시장 실패</b>: 오염과 공공재를 누가 맡나. ¶ 시장은 ①②에서, 계획은 ③④에서 이길 때가 많아요. 하지만 계획은 정보가 모자라 ①에서 크게 지고, 시장은 돈이 있는 사람의 원하는 것만 들어요. ¶ 그래서 결론은 “섞는다”가 많고, 점수는 <b>무엇을 얼마나 시장에 맡길지</b> 까닭을 대는 데서 나와요.
E Explain two reasons why most governments provide some healthcare. (6 marks) :: 섞는 까닭 :: Healthcare is a merit good: people may underestimate its benefits, so too little is consumed in a free market. ~ 시장 실패로 시작해요. ;; It also creates external benefits, such as fewer infections and a healthier workforce. ~ 둘째 까닭이에요. ;; Government provision also allows people on low incomes to receive treatment. ~ 공평을 더해요.
W resource allocation=자원 배분; efficiency=효율; equity=공평; central planning=중앙 계획
Q Which problem is most likely in a planned economy? | 계획경제의 문제로 알맞은 것은? | shortages because planners lack information ; too much advertising ; large private profits ; too many competing firms | 가격 신호가 없어요.
Q The profit motive encourages firms to… | 이윤 동기는 기업을 어떻게 만들까? | innovate and reduce costs ; ignore consumers ; charge zero prices ; avoid competition by law | 남기려면 더 잘해야 해요.
Q Moving a state-owned airline to private owners is called… | 국영 항공사를 민간에 넘기는 것은? | privatisation ; nationalisation ; regulation ; rationing | 거꾸로가 nationalisation이에요.
`);
DM('e2', `
S 두 곡선이 함께 움직일 때 :: 둘 다 움직이면 <b>하나는 확실하고 하나는 모르게</b> 돼요. 수요와 공급이 모두 늘면 양은 확실히 늘지만, 가격은 어느 쪽이 더 많이 움직였는지에 달렸어요. ¶ 까닭을 따로 적어 보면 쉬워요. 수요↑: 가격↑ 양↑. 공급↑: 가격↓ 양↑. 양은 둘 다 ↑라 확실하고 가격은 서로 부딪혀요. ¶ 답안에는 “the effect on price is uncertain; it depends on the relative size of the shifts”라고 쓰세요. 모른다고 쓰는 것이 정답인 드문 경우예요.
E Demand is Qd = 200 − 4P and supply is Qs = −40 + 8P. Find the equilibrium, then the new equilibrium when demand rises by 60 at every price. :: 식으로 두 번 :: 200 − 4P = −40 + 8P, so P = 20, Q = 120 ~ 같다고 놓아요. ;; new demand: Qd = 260 − 4P ~ 상수만 60 늘어요. ;; 260 − 4P = −40 + 8P, so P = 25, Q = 160 ~ 가격과 양이 모두 올랐어요.
W relative size=상대적인 크기; indeterminate=정할 수 없는; competitive supply=경쟁 공급; derived demand=파생 수요
Q Demand falls and supply rises. What is certain? | 확실한 것은? | Price falls. ; Price rises. ; Quantity rises. ; Quantity falls. | 둘 다 가격을 내려요.
Q Demand for steel rises because more cars are made. This is… | 자동차 때문에 철강의 수요가 느는 것은? | derived demand ; joint supply ; excess supply ; inferior demand | 다른 것을 만들려고 찾는 수요예요.
Q At P = 10, Qd = 50 and Qs = 80. There is… | 이 가격에서는? | a surplus of 30 ; a shortage of 30 ; equilibrium ; a surplus of 130 | 팔려는 것이 30 많아요.
`);
DM('e3', `
S 탄력성은 부호와 크기를 따로 읽어요 :: PED는 언제나 음수라 <b>크기만</b> 봐요. 1보다 크면 탄력적, 작으면 비탄력적이에요. ¶ YED는 <b>부호가 먼저</b>예요. 양수면 정상재, 음수면 열등재, 1보다 크면 사치재예요. ¶ XED도 부호가 먼저예요. 양수면 대체재, 음수면 보완재, 0이면 상관없는 것. 크기는 얼마나 가까운 사이인지를 말해요. ¶ 넷 다 “양의 % 변화 ÷ 무언가의 % 변화”예요. 무엇이 원인인지(가격, 소득, 다른 것의 가격)만 달라요.
E The PED for a museum ticket is −0.5. The price rises by 10% from £8. The museum had 2,000 visitors a week. Find the change in weekly revenue. :: 탄력성으로 수입 예측 :: quantity falls by 0.5 × 10% = 5%, to 1,900 ~ PED에 가격의 변화를 곱해요. ;; new price £8.80; new revenue = 8.80 × 1,900 = £16,720 ~ 새 가격 × 새 양이에요. ;; old revenue £16,000, so revenue rises by £720 ~ 비탄력적이면 올릴 때 수입이 늘어요.
W percentage change=퍼센트 변화; income inelastic=소득에 비탄력적인; time period=기간; brand loyalty=브랜드 충성도
Q PED = −2. Price falls by 5%. Quantity demanded… | 수요량은? | rises by 10% ; rises by 2.5% ; falls by 10% ; rises by 7% | 2 × 5%예요.
Q XED between two goods is +1.6. They are… | 두 재화는? | close substitutes ; complements ; unrelated ; inferior goods | 양수면 대체재예요.
Q A tax raises most revenue when demand is… | 세금이 가장 많이 걷히는 때는? | inelastic ; elastic ; perfectly elastic ; falling | 비싸져도 계속 사요.
`);
DM('e4', `
S 외부효과 네 가지를 한 번에 그리는 법 :: 먼저 물어요. <b>만들 때인가 쓸 때인가</b>, 남에게 <b>손해인가 이득인가</b>. ¶ 만들 때의 손해(공장 매연): MSC가 MPC 위. 쓸 때의 손해(간접흡연): MSB가 MPB 아래. 이 둘은 시장이 <b>너무 많이</b> 만들어요. ¶ 쓸 때의 이득(예방접종): MSB가 MPB 위. 만들 때의 이득(연구가 남에게도 퍼짐): MSC가 MPC 아래. 이 둘은 <b>너무 적게</b> 만들어요. ¶ 삼각형은 언제나 시장의 양과 사회의 양 사이에 있고, 뾰족한 끝이 사회의 최적점을 가리켜요.
E The market produces 500 units of a good where MPC = MPB = £20. The external cost is £6 per unit and the socially optimal output is 420. Calculate the welfare loss. :: 삼각형의 넓이 :: The base is 500 − 420 = 80 units. ~ 너무 많이 만든 양이에요. ;; The height is the external cost, £6. ~ 세로 간격이에요. ;; Welfare loss = ½ × 80 × 6 = £240. ~ 삼각형 넓이예요.
W marginal external cost=한계 외부비용; marginal social benefit (MSB)=한계 사회적 편익; adverse selection=역선택; moral hazard=도덕적 해이
Q Passive smoking is a negative externality of… | 간접흡연은 무엇의 외부효과? | consumption ; production ; trade ; taxation | 쓸 때 생겨요.
Q With a positive consumption externality, … | 소비의 긍정적 외부효과면? | MSB is above MPB ; MSB is below MPB ; MSC is above MPC ; there is no welfare loss | 사회의 이득이 더 커요.
Q An insured driver takes more risks. This is an example of… | 보험에 들고 나서 더 위험하게 운전하는 것은? | moral hazard ; a public good ; a merit good ; excess supply | 위험을 남이 지니까요.
`);
DM('e5', `
S 정책을 평가하는 문단을 바로 만드는 법 :: “세금은 효과가 있지만 단점도 있다”는 아무 정책에나 붙는 말이라 점수가 낮아요. <b>조건을 붙이세요.</b> “It depends on PED. Demand for cigarettes is inelastic, so a 10% tax may cut consumption by only 3–4%, although it raises revenue.” ¶ 붙일 조건은 다섯이에요. 탄력성, 시간(짧게냐 길게냐), 정보(외부비용을 정확히 아나), 지키게 할 수 있나, 누가 부담하나(가난한 사람인가). ¶ 마지막에 “most effective when combined with …”로 다른 정책과 섞으면 좋은 결론이 돼요.
E A subsidy of £3 per unit is given to bus companies. The price falls from £5 to £3.50 and sales rise from 1,000 to 1,400. Find the cost to the government and how the subsidy is shared. :: 보조금 나누기 :: The cost is 3 × 1,400 = £4,200. ~ 새 양에 곱해요. ;; Consumers gain 5 − 3.50 = £1.50 per unit. ~ 가격이 내린 만큼이에요. ;; Producers receive 3.50 + 3 = £6.50, so they also gain £1.50. ~ 나머지 반은 기업의 것이에요.
W regressive effect=가난할수록 부담이 큰 효과; enforcement=집행; consumer burden / producer burden=소비자 부담 / 생산자 부담; policy mix=정책 섞기
Q A subsidy shifts the supply curve… | 보조금은 공급곡선을? | to the right (down) ; to the left (up) ; not at all ; only at the top | 비용이 줄어요.
Q A tax of £4 raises the price by £3. The producer pays… | 생산자가 부담하는 것은? | £1 ; £3 ; £4 ; £7 | 나머지예요.
Q A maximum price works best when… | 최고가격제가 잘 되는 때는? | supply is increased or the good is rationed fairly ; it is set above equilibrium ; demand rises ; supply is cut | 모자란 양을 풀어야 해요.
`);
DM('e6', `
S 평균과 한계의 관계를 성적으로 :: 평균이 70점인데 이번 시험이 80점이면 평균이 올라가고, 60점이면 내려가요. <b>이번 것(한계)이 평균보다 크면 평균이 오르고 작으면 내려요.</b> ¶ 그래서 MC 곡선은 AC 곡선의 <b>가장 낮은 점</b>을 지나요. 그 왼쪽에서는 MC가 아래에 있어 AC가 내려가고, 오른쪽에서는 위에 있어 AC가 올라가요. ¶ 그림을 그릴 때 MC가 AC의 바닥을 안 지나면 틀린 그림이에요. AVC의 바닥도 똑같이 지나요.
E Fixed costs are £60. Total cost is £100 at output 1, £130 at 2, £150 at 3 and £180 at 4. Find AVC at output 3 and MC of the 4th unit. :: 표에서 뽑아내기 :: TVC at 3 = 150 − 60 = £90 ~ 고정비용을 빼요. ;; AVC = 90 ÷ 3 = £30 ~ 개수로 나눠요. ;; MC of the 4th = 180 − 150 = £30 ~ 총비용의 차이예요. MC = AVC라서 AVC가 가장 낮은 곳 근처예요.
W average variable cost (AVC)=평균 가변비용; total variable cost=총 가변비용; managerial economies=경영의 경제; technical economies=기술의 경제
Q MC is above AC. As output rises, AC is… | MC가 AC보다 크면 AC는? | rising ; falling ; constant ; zero | 이번 것이 평균보다 커요.
Q Output doubles and total cost rises by 60%. The firm has… | 생산이 두 배인데 비용은 60%만 늘면? | economies of scale ; diseconomies of scale ; diminishing returns ; sunk costs | 평균 비용이 줄어요.
Q TR is £900, explicit costs are £600 and the owner gave up a £400 salary. Economic profit is… | 경제적 이윤은? | −£100 ; £300 ; £500 ; £100 | 암묵적 비용까지 빼요.
`);
DM('e7', `
S 두 그림을 나란히 그리는 까닭 :: 완전경쟁은 왼쪽에 시장, 오른쪽에 기업 하나를 그려요. 왼쪽에서 정해진 가격이 <b>가로 점선으로 넘어와</b> 기업의 AR = MR이 돼요. ¶ 그다음은 순서대로예요. MC = MR에서 양을 정하고, 그 양에서 AC까지 올라가거나 내려가 가격과 견줘요. 가격이 AC보다 높으면 그 사이의 직사각형이 초과이윤이에요. ¶ 장기에는 왼쪽의 공급이 움직여 가격 선이 내려오고, 오른쪽의 <b>AC 가장 낮은 점에 닿을 때</b> 멈춰요.
E A firm in perfect competition has P = £12, AVC = £9 and AC = £14 at MC = MR, with output 300. Should it shut down in the short run? :: 손해여도 계속할까 :: Loss = (14 − 12) × 300 = £600 ~ 계속하면 £600을 잃어요. ;; Fixed costs = (14 − 9) × 300 = £1,500 ~ 닫으면 이만큼 잃어요. ;; It should continue, because P &gt; AVC, so it covers some of its fixed costs. ~ 덜 잃는 쪽을 골라요.
W average revenue (AR)=평균 수입; short-run loss=단기 손실; exit the market=시장에서 나가다; perfectly elastic demand=완전 탄력적인 수요
Q A firm should shut down in the short run when… | 단기에 문을 닫아야 하는 때는? | price is below AVC ; price is below AC but above AVC ; profit is zero ; MC equals MR | 변동비용도 못 건져요.
Q In perfect competition, AR is equal to… | 완전경쟁에서 AR은? | price and MR ; AC ; MC only at zero output ; total revenue | 몇 개를 팔든 값이 같아요.
Q New firms enter. The market supply curve shifts… | 새 기업이 들어오면 시장 공급은? | right, so price falls ; left, so price rises ; right, so price rises ; it does not shift | 초과이윤이 사라져요.
`);
DM('e8', `
S 과점을 게임으로 풀기 :: 두 카페가 있어요. 둘 다 값을 높게 두면 £50씩, 둘 다 내리면 £30씩, 혼자만 내리면 내린 쪽이 £60, 다른 쪽이 £20을 벌어요. ¶ 상대가 높게 두면 나는 내리는 것이 낫고(60 &gt; 50), 상대가 내려도 나는 내리는 것이 나아요(30 &gt; 20). 그래서 <b>둘 다 내려서 £30</b>이 돼요. 함께 £50을 벌 수 있었는데도요. ¶ 이래서 담합하고 싶어지고, 또 이래서 담합이 깨져요. 약속하고 몰래 내리면 £60이니까요.
E Four firms have market shares of 30%, 25%, 15% and 10%. The rest is shared by 20 small firms. Find the four-firm concentration ratio and identify the market structure. :: 집중률로 판단하기 :: 30 + 25 + 15 + 10 = 80% ~ 큰 넷을 더해요. ;; A few large firms dominate, so it is an oligopoly. ~ 작은 기업이 많아도 과점이에요. ;; The firms are likely to be interdependent and to use non-price competition. ~ 특징을 한 줄 붙여요.
W dominant strategy=우월 전략; prisoner’s dilemma=죄수의 딜레마; abnormal profit=초과이윤; consumer choice=소비자 선택
Q Why do cartels often break down? | 카르텔이 자주 깨지는 까닭은? | Each member can gain by secretly cutting its price. ; Demand is always elastic. ; Costs are zero. ; Consumers prefer cartels. | 몰래 어기는 쪽이 이득이에요.
Q Under price discrimination, a higher price is charged to the group with… | 더 비싸게 받는 쪽은? | more inelastic demand ; more elastic demand ; lower income ; more substitutes | 비싸도 사는 쪽이에요.
Q In monopolistic competition, long-run profit is normal because… | 장기에 정상이윤인 까닭은? | barriers to entry are low ; products are identical ; firms collude ; the government sets prices | 새 기업이 들어와요.
`);
DM('e17', `
S 같은 주장을 세 등급으로 써 보기 :: 낮음: “Interest rates go up so people spend less.” 맞지만 끊겨 있어요. ¶ 가운데: “Higher interest rates increase the cost of borrowing and mortgage payments, so disposable income and consumption fall. This reduces AD.” 고리가 이어졌어요. ¶ 높음: 거기에 “However, the effect depends on how many households have variable-rate mortgages, and it may take 18 to 24 months to be fully felt.” <b>조건과 시간</b>이 붙었어요. ¶ 내 문장에 because, so, this means, however, depends on이 하나씩 있는지 세어 보세요.
E Write a conclusion for: “To what extent should the government rely on taxes to reduce obesity?” :: 판단하는 결론 :: Overall, a sugar tax can reduce consumption, but it should not be the only policy. ~ 정도를 정해요. ;; Demand is inelastic for some consumers and the tax takes a larger share of low incomes. ~ 가장 센 까닭 하나예요. ;; It is likely to work best when combined with education and healthier school meals. ~ 언제 가장 잘 되는지로 맺어요.
W chain of reasoning=이어진 논리; depends on=~에 달려 있다; significant=중요한, 큰; overall judgement=전체 판단
Q Which word best adds evaluation? | 평가를 더하는 말은? | However ; Also ; Firstly ; Therefore | 방향을 바꿔 조건을 붙여요.
Q A conclusion should NOT… | 결론에서 하지 말 것은? | introduce a completely new argument ; answer the question ; give a reason ; use evidence already discussed | 본론에서 다룬 것으로 정해요.
Q “Analyse” mainly asks you to… | Analyse는 무엇을 하라는 말? | explain causes and effects step by step ; list facts ; give only your opinion ; define a term | 고리를 이어요.
`);
DM('e9', `
S 사건을 AD, SRAS, LRAS로 나누는 질문 :: ① 누가 <b>더 쓰거나 덜 쓰나?</b> C, I, G, X − M이 변하면 AD예요. ② <b>만드는 비용</b>이 변하나? 임금, 원유, 수입 재료면 SRAS예요. ③ <b>만들 수 있는 최대</b>가 변하나? 사람, 기계, 기술, 교육이면 LRAS예요. ¶ 투자는 둘 다예요. 지금은 I라서 AD, 몇 해 뒤에는 기계가 늘어 LRAS. 이 두 단계를 모두 쓰면 좋은 답이에요. ¶ 환율이 내리면 수출이 늘어 AD가 오른쪽으로, 수입 재료가 비싸져 SRAS가 왼쪽으로 가요. 물가는 확실히 올라요.
E The government builds a high-speed railway. Explain the short-run and long-run effects using AD/AS. (8 marks) :: 두 단계로 나누기 :: In the short run, G rises, so AD shifts right; real output and the price level rise. ~ 지금의 효과예요. ;; A multiplier effect may increase the shift further. ~ 배운 것을 하나 더 이어요. ;; In the long run, faster transport raises productivity, so LRAS shifts right; output can grow with less inflation. ~ 나중의 효과예요. ;; However, the benefit depends on spare capacity and on how the project is financed. ~ 조건으로 평가해요.
W spare capacity=남는 여력; productivity=생산성; shift factor=곡선을 움직이는 요인; long-run growth=장기 성장
Q A rise in wages across the economy shifts… | 임금이 전체로 오르면? | SRAS to the left ; LRAS to the right ; AD to the left ; SRAS to the right | 만드는 비용이 늘어요.
Q Which would shift both AD now and LRAS later? | 지금은 AD, 나중에는 LRAS를 움직이는 것은? | investment in new machinery ; a rise in consumer spending on holidays ; a fall in exports ; a rise in oil prices | 기계는 남아서 일해요.
Q With a large negative output gap, a rise in AD mainly increases… | 여력이 많을 때 AD가 늘면? | real output ; the price level only ; unemployment ; imports only | 쉬던 자원이 일해요.
`);
DM('e10', `
S 승수를 새는 곳까지 넣어 계산하기 :: 번 돈에서 저축, 세금, 수입으로 새어 나가요. £1 가운데 저축 0.10, 세금 0.20, 수입 0.20이면 새는 몫(MPW)이 0.50이라 승수는 {1//0.50} = 2예요. ¶ 저축만 보고 {1//0.10} = 10이라고 하면 엉터리로 크게 나와요. 실제 나라의 승수가 1–2쯤인 까닭이 여기 있어요. ¶ <b>한 번에 다 생기지 않는다</b>는 것도 써야 해요. 100, 50, 25, …로 줄어들며 몇 해에 걸쳐 퍼져요.
E MPS = 0.05, MPT = 0.25 and MPM = 0.10. Investment falls by £8 billion. Find the change in national income. :: 거꾸로 도는 승수 :: MPW = 0.05 + 0.25 + 0.10 = 0.40 ~ 새는 것을 모두 더해요. ;; multiplier = 1 ÷ 0.40 = 2.5 ~ 뒤집어요. ;; 2.5 × (−8) = −£20 billion ~ 줄어들 때도 똑같이 불어나요.
W marginal propensity to import (MPM)=한계수입성향; marginal propensity to tax=한계조세성향; downward multiplier=줄어드는 승수; retained profit=남겨 둔 이윤
Q MPW = 0.25. The multiplier is… | 승수는? | 4 ; 0.75 ; 1.33 ; 25 | 1 ÷ 0.25예요.
Q The multiplier is smaller in a very open economy because… | 무역이 많은 나라의 승수가 작은 까닭은? | more spending goes on imports ; people save nothing ; taxes are zero ; exports are banned | 밖으로 새어 나가요.
Q A firm cancels a new factory because it expects lower sales. This is caused by… | 이 결정의 까닭은? | low business confidence ; low interest rates ; high exports ; a budget surplus | 기대가 투자를 정해요.
`);
DM('e11', `
S 실업률과 물가를 정확히 계산하기 :: 실업률 = 실업자 ÷ <b>경제활동인구</b>(일하는 사람 + 찾는 사람) × 100이에요. 전체 인구로 나누면 틀려요. 학생과 은퇴한 사람은 빠져요. ¶ 그래서 일자리 찾기를 포기하면 실업률이 <b>내려가요</b>. 좋아진 것이 아닌데도요. 자료를 비판할 때 쓰기 좋은 점이에요. ¶ 물가상승률은 지난해와 견주는 것이라 (올해 − 지난해) ÷ 지난해 × 100이에요. 기준 연도의 100으로 나누면 안 돼요.
E A country has 27 million employed, 3 million unemployed and seeking work, and 10 million students and retired people. Find the unemployment rate. What happens if 1 million unemployed people stop looking? :: 분모를 고르기 :: labour force = 27 + 3 = 30 million; rate = 10% ~ 학생과 은퇴한 사람은 빼요. ;; new: 2 ÷ 29 = 6.9% ~ 분자와 분모에서 모두 빠져요. ;; the rate falls although no one has found a job, so it can be misleading ~ 자료의 한계로 이어요.
W economically inactive=비경제활동의; discouraged worker=구직을 포기한 사람; weighted average=가중평균; base year=기준 연도
Q Unemployed 2m, employed 38m. The unemployment rate is… | 실업률은? | 5% ; 5.3% ; 2% ; 95% | 2 ÷ 40이에요.
Q CPI rises from 110 to 121. Inflation is… | 물가상승률은? | 10% ; 11% ; 21% ; 9% | 11 ÷ 110이에요.
Q Workers who move between jobs for a few weeks are… | 옮겨 가는 몇 주 동안의 실업은? | frictionally unemployed ; structurally unemployed ; cyclically unemployed ; economically inactive | 늘 조금은 있어요.
`);
DM('e12', `
S 비교할 때 빠지기 쉬운 네 함정 :: ① 전체 GDP로 견주기 → 사람 수로 나눠야 해요 ② 명목으로 견주기 → 물가를 빼야 해요 ③ 환율로만 바꾸기 → 물가가 싼 나라가 가난해 보여요. PPP를 써요 ④ <b>평균만 보기</b> → 몇 사람이 다 가졌을 수 있어요. 지니계수를 함께 봐요. ¶ 실질 GDP = 명목 GDP ÷ 물가지수 × 100이에요. 1인당 실질 성장률은 대략 실질 성장률 − 인구 증가율이고요. ¶ 자료 문제에서 이 넷 가운데 하나를 짚으면 평가 점수가 나와요.
E Nominal GDP is £660bn and the price index is 120. The population is 25 million. Find real GDP and real GDP per capita. :: 물가와 사람 수를 빼기 :: real GDP = 660 ÷ 120 × 100 = £550bn ~ 기준 연도의 값이에요. ;; 550bn ÷ 25m = £22,000 ~ 사람 수로 나눠요. ;; this average does not show how income is shared ~ 한계를 한 줄 붙여요.
W price index=물가지수; living costs=생활비; average income=평균 소득; quality of life=삶의 질
Q Real growth is 3% and population growth is 1%. Real GDP per capita grows by about… | 1인당 실질 GDP는? | 2% ; 4% ; 3% ; 1% | 사람이 는 만큼 빼요.
Q A Gini coefficient of 0.25 compared with 0.60 means… | 0.25는 0.60보다? | more equal income ; less equal income ; higher income ; lower income | 0에 가까울수록 고르게 나뉘어요.
Q Which would raise the HDI directly? | HDI를 바로 올리는 것은? | longer life expectancy ; higher exports ; a stronger currency ; more pollution | 건강, 교육, 소득이에요.
`);
DM('e13', `
S 어떤 문제에 어떤 정책: 원인부터 :: 물가가 오를 때 <b>수요 때문인지 비용 때문인지</b> 먼저 물어요. 수요 때문이면 금리를 올리고 정부지출을 줄여요. 비용 때문이면 그렇게 하면 생산까지 줄어드니 공급측 정책이 나아요. ¶ 실업도 똑같아요. 경기 때문이면 AD를 늘리고, 기술이 안 맞아서면 교육과 재훈련이에요. ¶ 평가할 말은 셋이에요. 시차(금리는 18–24개월), 다른 목표와의 충돌, 그리고 <b>지금 여력이 있는가</b>.
E Inflation is 8% because of higher energy prices, and unemployment is rising. Should the central bank raise interest rates? (10 marks, plan) :: 어려운 선택 :: For: higher rates reduce AD and stop people expecting higher inflation. ~ 올리자는 쪽이에요. ;; Against: inflation is cost-push, so higher rates cut output and raise unemployment without lowering energy prices. ~ 원인이 다르다는 점이 핵심이에요. ;; Judgement: a small rise may protect expectations, but supply-side help with energy costs targets the real cause. ~ 원인에 맞는 정책으로 정해요.
W inflation expectations=물가상승 기대; policy conflict=정책 충돌; fiscal stimulus=재정 부양; retraining=재훈련
Q Unemployment is caused by a mismatch of skills. The best policy is… | 기술이 안 맞아서 생긴 실업에는? | training programmes ; higher interest rates ; higher income tax ; a stronger currency | 원인에 맞춰요.
Q Tax revenue is £500bn and spending is £540bn. There is a… | 정부 살림은? | budget deficit of £40bn ; budget surplus of £40bn ; national debt of £40bn ; trade deficit of £40bn | 한 해의 모자란 돈이에요.
Q Lower interest rates may not increase investment if… | 금리를 내려도 투자가 안 늘 수 있는 때는? | business confidence is very low ; loans are cheap ; demand is rising ; firms want to expand | 팔릴 것 같지 않으면 안 빌려요.
`);
DM('e14', `
S 비교우위를 표 하나로 푸는 법 :: 두 나라, 두 재화의 하루 생산량을 적고 <b>각 나라의 기회비용</b>을 옆에 써요. 한국이 폰 20 또는 옷 40이면 폰 하나의 기회비용은 옷 2, 베트남이 폰 5 또는 옷 30이면 옷 6이에요. ¶ 작은 쪽이 비교우위예요. 폰은 한국(2), 옷은 베트남(옷 하나에 폰 {1//6}, 한국은 ½). ¶ 교역 조건은 <b>두 기회비용 사이</b>여야 둘 다 이득이에요. 폰 하나에 옷 2–6벌, 예를 들어 4벌이면 둘 다 좋아요.
E A world price is £10. Domestic demand is 800 and domestic supply is 300 at £10. A £2 tariff changes them to 700 and 380. Find imports before and after, and the tariff revenue. :: 관세 그림을 숫자로 :: before: 800 − 300 = 500 imports ~ 모자란 만큼 사 와요. ;; after: 700 − 380 = 320 imports ~ 국내 생산은 늘고 소비는 줄어요. ;; revenue = 2 × 320 = £640 ~ 줄어든 뒤의 수입량에 곱해요.
W gains from trade=무역의 이득; world price=세계 가격; domestic producer=국내 생산자; tariff revenue=관세 수입
Q In a day, X makes 6 cars or 12 boats and Y makes 5 cars or 5 boats. Who has comparative advantage in cars? | 자동차의 비교우위는? | Y ; X ; both ; neither | X는 배 2척, Y는 1척을 포기해요.
Q £1 = 1,600 won becomes £1 = 1,800 won. The won has… | 원화는? | depreciated ; appreciated ; been fixed ; not changed | £1에 더 많은 원이 필요해요.
Q After a tariff, domestic producers usually… | 관세 뒤에 국내 생산자는? | sell more at a higher price ; sell less at a lower price ; stop production ; pay the tariff | 경쟁하는 수입품이 비싸져요.
`);
DM('e16', `
S 사건 하나를 기업 셋에 적용하기 :: 뉴스를 “경제에 나쁘다”로 끝내지 말고 <b>기업마다 다르게</b> 써요. 유가가 오르면 ① 항공사: 연료가 비용의 큰 몫이라 바로 타격, 요금을 올리면 손님이 줄어요 ② 온라인 서점: 배송비만 조금 ③ 전기차 회사: 오히려 찾는 사람이 늘어요. ¶ 묻는 순서는 비용이 얼마나 큰가 → 값에 옮길 수 있나(탄력성) → 다른 길이 있나예요. ¶ “The impact depends on the firm’s cost structure and the PED for its product.” 이 한 문장을 어디에나 붙일 수 있어요.
E A government bans new petrol cars from 2035. Analyse the effects on two different firms. (8 marks) :: 기업마다 다르게 :: A petrol car manufacturer must invest heavily in electric models; costs rise in the short run and old factories may close. ~ 잃는 쪽이에요. ;; A battery producer faces higher demand, so revenue and economies of scale may grow. ~ 얻는 쪽이에요. ;; The effect depends on how early each firm prepares and on whether other countries introduce the same rule. ~ 조건으로 맺어요.
W cost structure=비용 구조; diversify=여러 갈래로 나누다; resilience=회복력; long-term contract=장기 계약
Q Which firm is most exposed to a rise in fuel prices? | 연료값 상승에 가장 약한 곳은? | a delivery company ; a software company ; a language tutor online ; a design studio | 연료가 비용의 큰 몫이에요.
Q A firm sells in ten countries. This helps because… | 열 나라에서 파는 것이 좋은 까닭은? | a recession in one country affects only part of its sales ; tariffs disappear ; costs become zero ; exchange rates stop changing | 위험이 나뉘어요.
Q Carbon leakage happens when… | 탄소 누출은? | production moves to countries with weaker rules ; pipes break ; firms stop polluting ; carbon prices fall to zero | 나라만 바뀌고 배출은 그대로예요.
`);

;
// IEN_SAFE8_V1
/* 경영 한 단계 더: 헷갈리는 짝, 끝까지 쓰는 답안, 확인 문제. 형식은 deepchem.js */
DM('b11', `
S 부가가치와 이윤을 한 잔의 커피로 :: 커피를 £3.50에 팔고 원두와 우유와 컵이 £0.70이면 부가가치는 £2.80이에요. 하지만 여기서 임대료, 월급, 전기료를 내야 하니 <b>이윤은 훨씬 작아요</b>. ¶ 부가가치를 키우는 길은 둘이에요. 값을 더 받을 까닭을 만들거나(브랜드, 편안한 자리, 맞춤), 재료값을 줄이거나. 재료값을 줄이다 맛이 나빠지면 값도 못 받아요. ¶ 답안에서는 “얼마나 늘었나”와 “손님이 그 값을 낼까”를 함께 쓰세요.
E A florist buys flowers for £12 and sells a bouquet for £30. Wages and rent are £11 per bouquet. Find the added value and the profit, and suggest one way to increase added value. (4 marks) :: 둘을 나눠 구하기 :: Added value = 30 − 12 = £18. ~ 재료값만 빼요. ;; Profit = 18 − 11 = £7. ~ 다른 비용까지 빼요. ;; It could offer same-day delivery or personal cards, so customers accept a higher price. ~ 값을 올릴 까닭을 대요.
W bought-in materials=사 온 재료; raw materials=원재료; convenience=편리함; value for money=값에 비한 만족
Q Added value is calculated as… | 부가가치는? | selling price − cost of materials ; revenue − all costs ; profit + tax ; cost − price | 재료값만 빼요.
Q A supermarket is in which sector? | 슈퍼마켓은 어느 산업? | tertiary ; primary ; secondary ; quaternary only | 서비스를 팔아요.
Q A firm with few workers but high sales is probably… | 사람은 적은데 매출이 크면? | capital-intensive ; labour-intensive ; a charity ; in the primary sector only | 기계가 일해요.
`);
DM('b12', `
S 형태를 추천하는 문제의 틀 :: ① 이 사람이 <b>가장 걱정하는 것</b>을 자료에서 찾아요(돈? 위험? 마음대로 하기?) ② 그것을 풀어 주는 형태를 골라요 ③ 대신 잃는 것을 하나 써요 ④ 그래도 나은 까닭으로 맺어요. ¶ 예: 빚이 걱정이면 Ltd(유한책임), 돈이 많이 필요하면 plc, 혼자 정하고 싶으면 sole trader, 경험이 없으면 franchise예요. ¶ “유한책임”은 회사가 빚을 안 갚아도 된다는 뜻이 아니에요. <b>주인의 개인 재산이 안전하다</b>는 뜻이에요.
E Two engineers each have £20,000 and want to make expensive medical equipment. Recommend a suitable legal form. (6 marks) :: 위험이 큰 사업 :: A private limited company is suitable because medical equipment carries a high risk of claims, and limited liability protects their personal assets. ~ 상황의 위험과 이어요. ;; They can also sell shares to investors they know, because £40,000 is unlikely to be enough. ~ 둘째 까닭이에요. ;; They must publish some accounts and may lose some control, but these drawbacks are smaller than the risk of losing their homes. ~ 견주어 정해요.
W personal assets=개인 재산; ownership=소유권; continuity=계속 이어짐; legal formalities=법적 절차
Q A shareholder invests £5,000 in a company that fails with debts of £1m. The most the shareholder can lose is… | 주주가 잃을 수 있는 최대는? | £5,000 ; £1m ; £0 ; £995,000 | 넣은 돈까지예요.
Q Who can buy shares in a private limited company? | Ltd의 주식을 살 수 있는 사람은? | people invited by the owners ; anyone on the stock exchange ; only the government ; only employees | 공개로 팔 수 없어요.
Q A sole trader’s business usually ends when… | 개인사업은 보통 언제 끝날까? | the owner dies or retires ; a share is sold ; the board votes ; profit rises | 주인과 사업이 한 몸이에요.
`);
DM('b13', `
S 목표가 정말 좋은지 따지는 법 :: SMART에 맞게 썼다고 끝이 아니에요. <b>숫자가 어디서 나왔는지</b>를 보세요. 시장이 해마다 3% 자라는데 매출 50% 증가는 현실성이 없고, 시장이 20% 자라는데 5% 증가는 사실 뒤처지는 목표예요. ¶ 또 목표 하나가 다른 것을 망칠 수 있어요. 판매 건수만 목표로 주면 직원이 무리하게 팔아 불만이 늘어요. ¶ 평가할 때는 “이룰 수 있나, 알맞은 것을 재고 있나, 누가 책임지나” 세 가지를 물으세요.
E A gym aims to “increase membership from 800 to 1,000 within 12 months”. The local market grows by 4% a year and a rival has just opened. Evaluate this objective. (6 marks) :: 목표를 의심하기 :: It is specific, measurable and time-bound: a rise of 200 members, or 25%. ~ 좋은 점을 숫자로요. ;; However, the market grows by only 4% and there is a new rival, so 25% may not be realistic. ~ 자료와 견줘요. ;; A better objective may be 5–10% growth together with a target for keeping existing members. ~ 고친 목표까지 내요.
W realistic=현실적인; target=목표 수치; review progress=진행을 점검하다; motivate staff=직원의 의욕을 높이다
Q “Become the best hotel in the city.” What is the main weakness? | 가장 큰 약점은? | It cannot be measured. ; It is too long. ; It has a deadline. ; It is too specific. | 무엇이 best인지 숫자가 없어요.
Q Sales rise from £200,000 to £230,000. The target was a 20% rise. The target was… | 목표를 이뤘을까? | missed, because sales rose by 15% ; met ; beaten ; not measurable | 30 ÷ 200이에요.
Q Which is a strategy, not an objective? | 목표가 아니라 전략인 것은? | expand by opening stores in new cities ; raise profit by 10% in a year ; sell 5,000 units by June ; cut costs by £20,000 this year | 이루는 방법이에요.
`);
DM('b14', `
S SWOT에서 바로 점수를 잃는 세 가지 :: ① 밖의 것을 강점에 적기. “시장이 크다”는 기회예요. 물어볼 말은 <b>“우리 회사가 없어져도 남아 있나?”</b>예요. 남으면 밖(O, T), 없어지면 안(S, W)이에요. ② 할 일을 기회에 적기. “온라인 가게를 연다”는 전략이고, 기회는 “온라인으로 사는 사람이 늘고 있다”예요. ③ 목록으로 끝내기. ¶ 점수는 짝짓기에서 나와요. “강점 ○○을 써서 기회 △△을 잡는다”, “약점 □□ 때문에 위협 ◇◇이 더 위험하다”처럼요.
E A bakery has loyal local customers but old ovens. Health-conscious eating is growing and flour prices are rising. Use SWOT to recommend one action. (8 marks) :: 짝지어 추천하기 :: Strength + opportunity: loyal customers are likely to try a new wholegrain range that matches the health trend. ~ 가장 좋은 짝이에요. ;; Weakness + threat: old ovens waste energy and flour, so rising prices will hurt profit more. ~ 위험한 짝도 봐요. ;; Recommend launching a small wholegrain range first, and using the extra profit to replace the ovens. ~ 순서까지 정하면 설득력이 커요.
W match strengths to opportunities=강점과 기회를 짝짓다; internal analysis=안쪽 분석; external analysis=바깥 분석; consumer trend=소비자 흐름
Q “The population is ageing.” In SWOT for a care-home company, this is… | 요양원에게 이것은? | an opportunity ; a strength ; a weakness ; a threat | 밖에서 생긴 좋은 일이에요.
Q A new data-protection law belongs to which PESTEL heading? | 어느 칸에 들어갈까? | Legal ; Social ; Technological ; Environmental | 법이에요.
Q The most useful final step of a SWOT analysis is to… | 마지막에 할 일은? | link the points to a decision ; add more points ; remove the threats ; print it in colour | 목록이 아니라 결정이에요.
`);
DM('b15', `
S CSR을 양쪽에서 쓰는 법 :: 찬성하는 쪽은 셋이에요. 손님이 좋아해 값을 더 받을 수 있고, 좋은 직원이 오고, 규제나 불매를 미리 막아요. ¶ 반대하는 쪽도 셋이에요. 지금 비용이 늘고, 값에 민감한 시장에서는 손님이 안 알아주고, 말뿐이면 오히려 들통나 신뢰를 잃어요(greenwashing). ¶ 판단은 <b>손님이 누구인가와 얼마나 긴 눈으로 보는가</b>에 달려 있어요. 비싼 브랜드라면 이득이 되기 쉽고, 가장 싼 값으로 싸우는 회사라면 어려워요.
E A low-cost airline is considering paying to offset its carbon emissions, adding £3 to each ticket. Evaluate this decision. (8 marks) :: 싼 값의 회사라면 :: It may improve the airline’s image and prepare it for stricter laws. ~ 좋은 점이에요. ;; However, its customers choose it for price, so demand is elastic and a £3 rise may reduce sales. ~ 이 회사의 손님으로 따져요. ;; It could make the payment optional; this limits the loss of customers while showing responsibility. ~ 둘 사이의 길을 내요.
W greenwashing=겉으로만 친환경인 척하기; boycott=불매 운동; reputation=평판; ethical sourcing=윤리적으로 사 오기
Q Which stakeholder is most likely to oppose a pay rise for workers? | 임금 인상을 반길 까닭이 가장 적은 쪽은? | shareholders ; employees ; trade unions ; employees’ families | 배당이 줄 수 있어요.
Q A firm claims to be “green” without evidence. The main risk is… | 증거 없이 친환경이라고 하면? | losing customers’ trust when it is discovered ; lower wages ; higher added value ; fewer competitors | 들통나면 더 나빠요.
Q Ethical behaviour is most likely to raise profit when… | 윤리적 행동이 이윤으로 이어지기 쉬운 때는? | customers value it and will pay more ; the market only cares about price ; it is kept secret ; costs double | 알아주는 손님이 있어야 해요.
`);
DM('b16', `
S 시장 점유율과 매출이 따로 노는 까닭 :: 매출이 늘었는데 점유율이 줄 수 있어요. 시장이 더 빨리 자랐기 때문이에요. £10m에서 £11m으로 10% 늘었어도 시장이 25% 자랐다면 <b>뒤처진 것</b>이에요. ¶ 거꾸로 매출이 줄었는데 점유율이 늘 수도 있어요. 시장이 더 많이 줄었을 때예요. 불황에 잘 버텼다는 뜻이에요. ¶ 그래서 성과를 말할 때는 반드시 <b>시장 전체와 견줘요</b>. 이 한 줄이 분석 점수예요.
E A market falls from £50m to £40m. A firm’s sales fall from £10m to £9m. Calculate its market share in both years and comment. (4 marks) :: 줄었는데 잘한 경우 :: Before: 10 ÷ 50 = 20%. ~ 처음의 점유율이에요. ;; After: 9 ÷ 40 = 22.5%. ~ 새 시장으로 나눠요. ;; Sales fell by 10% but the market fell by 20%, so the firm performed better than its rivals. ~ 견주어 말해요.
W market size=시장 크기; market growth=시장 성장률; outperform=더 잘하다; unique selling point (USP)=남다른 장점
Q Sales are £4m and the market share is 16%. The market size is… | 시장의 크기는? | £25m ; £64m ; £20m ; £0.64m | 4 ÷ 0.16이에요.
Q A gap on a positioning map is only useful if… | 포지셔닝 맵의 빈 곳이 쓸모 있으려면? | enough customers want that position ; it is in the centre ; no one wants it ; it is the cheapest | 비어 있는 까닭이 있을 수도 있어요.
Q A niche product usually has… | 틈새 상품은 보통? | higher prices and lower sales volume ; lower prices and high volume ; no competitors ever ; no target group | 적게, 비싸게 팔아요.
`);
DM('b17', `
S 조사 방법을 고르는 질문 셋 :: ① <b>왜</b>를 알고 싶나 <b>얼마나</b>를 알고 싶나? 왜면 인터뷰나 집단 면접(질적), 얼마나면 설문(양적)이에요. ② 이미 누가 조사했나? 있으면 2차 조사가 싸고 빨라요. ③ 돈과 시간이 얼마나 있나? ¶ 순서는 보통 2차로 시장을 알아보고, 몇 사람에게 깊이 묻고, 많은 사람에게 설문해요. ¶ 표본은 크기보다 <b>누구를 골랐나</b>가 먼저예요. 단골 1000명에게 물어도 안 오는 사람의 마음은 알 수 없어요.
E A firm surveys 400 people online about a hearing aid for people over 70. 60% are under 30. Evaluate the usefulness of the results. (6 marks) :: 엉뚱한 사람에게 묻기 :: A sample of 400 is large enough to be useful in principle. ~ 좋은 점부터요. ;; However, 60% are under 30, so the sample does not represent the target market. ~ 숫자를 써서 짚어요. ;; An online survey may also miss older people who do not use the internet, so face-to-face interviews would be more reliable. ~ 고칠 방법까지예요.
W qualitative / quantitative=질적 / 양적; focus group=집단 면접; target market=목표 시장; response rate=응답률
Q Which method best explains WHY customers dislike a product? | 왜 싫어하는지 알기 좋은 것은? | a focus group ; sales data ; a yes/no survey ; a census | 깊이 물을 수 있어요.
Q Segmenting by lifestyle and values is called… | 생활 방식으로 나누는 것은? | psychographic ; geographic ; demographic ; behavioural | 마음과 가치관이에요.
Q 24 of 120 people say they would buy. In a market of 15,000, the estimate is… | 어림한 수는? | 3,000 ; 2,400 ; 1,800 ; 12,000 | 20%예요.
`);
DM('b18', `
S 두 모델을 합쳐서 결정하기 :: 수명 주기는 <b>한 제품의 시간</b>을, 보스턴 매트릭스는 <b>여러 제품의 자리</b>를 보여 줘요. 이어 붙이면 돈의 흐름이 보여요. ¶ 성숙기의 cash cow에서 번 돈으로 도입기의 question mark를 키워 star로 만들고, 시장이 느려지면 그것이 다음 cash cow가 돼요. ¶ 그래서 건강한 회사는 소가 있으면서 다음 별을 키우고 있어요. 소만 있으면 지금은 좋아도 <b>몇 해 뒤가 걱정</b>이고, 물음표만 있으면 돈이 말라요.
E A firm has two cash cows, no stars and one dog. Analyse the firm’s position. (6 marks) :: 빈 칸을 읽기 :: The cash cows give strong cash flow now because they need little investment. ~ 지금은 괜찮아요. ;; With no stars or question marks, there is nothing to replace them when they decline. ~ 없는 것이 문제예요. ;; The firm should sell or drop the dog and use the cash to develop new products. ~ 돈을 옮길 곳을 정해요.
W product portfolio=제품 묶음; extension strategy=수명 늘리기 전략; decline stage=쇠퇴기; cash cow / star / question mark / dog=캐시카우 / 스타 / 물음표 / 개
Q A product with low share in a fast-growing market is a… | 점유율은 낮고 시장은 빨리 크면? | question mark ; star ; cash cow ; dog | 키울지 접을지 정해야 해요.
Q Profit per unit is usually highest in the… stage. | 하나당 이윤이 보통 가장 큰 때는? | maturity ; introduction ; development ; decline | 비용은 줄고 많이 팔려요.
Q Selling an old camera in a new country is an example of… | 오래된 제품을 새 나라에서 파는 것은? | an extension strategy ; the introduction stage ; product development ; penetration pricing | 수명을 늘려요.
`);
DM('b19', `
S 가격을 정할 때 보는 세 개의 선 :: 아래 선은 <b>비용</b>(이보다 싸면 손해), 위 선은 <b>손님이 느끼는 값</b>(이보다 비싸면 안 사요), 가운데에서 끌어당기는 것이 경쟁자의 가격이에요. ¶ skimming은 위 선 가까이에서 시작해 내려오고, penetration은 아래 선 가까이에서 시작해 올라가요. cost-plus는 아래 선만 보는 방법이라 손님을 잊기 쉬워요. ¶ 고르는 기준은 셋: 남다른가, 탄력적인가, 많이 만들면 싸지는가. <b>남다르고 비탄력적이면 skimming, 비슷하고 탄력적이면 penetration</b>이에요.
E A firm sells 5,000 units at £20 with unit cost £12. It cuts the price to £18 and sales rise to 6,000. Was this a good decision? (6 marks) :: 매출과 이윤이 다르게 말할 때 :: Revenue rises from £100,000 to £108,000. ~ 매출만 보면 좋아 보여요. ;; Profit falls from 5,000 × 8 = £40,000 to 6,000 × 6 = £36,000. ~ 하나당 남는 돈이 줄었어요. ;; It reduced profit, but may be acceptable if the aim is market share. ~ 목표에 따라 판단해요.
W perceived value=느끼는 가치; psychological pricing=심리적 가격 (£9.99); dynamic pricing=변하는 가격; above / below the line=대중 매체 / 직접 촉진
Q Cost is £25 and the mark-up is 60%. The price is… | 가격은? | £40 ; £35 ; £85 ; £15 | 25 × 1.6이에요.
Q A product sells for £50 and costs £30 to produce. What is the gross profit margin? | 판매가 50파운드, 매출원가 30파운드일 때 매출총이익률은? | 40% ; 66.7% ; 20% ; 60% | 매출총이익은 50 − 30 = 20파운드예요. 매출총이익률은 20/50 = 40%예요. 원가 기준으로 계산한 마크업은 20/30 ≈ 66.7%예요.
Q Penetration pricing is most suitable when… | 침투 가격이 알맞은 때는? | the market is price-sensitive and has many rivals ; the product is unique ; supply is very limited ; customers link price with quality | 싸게 들어가 자리를 잡아요.
`);
DM('b20', `
S 4P가 어긋나면 생기는 일 :: 고급 시계를 할인점에서 팔면 손님은 “가짜인가?” 하고 물어요. 제품은 고급인데 장소가 다른 말을 하는 거예요. <b>네 P가 같은 이야기를 해야</b> 해요. ¶ 확인하는 법: 이 제품을 사는 사람 한 명을 떠올리고, 그 사람이 이 가격을 이 가게에서 이 광고를 보고 살까? 하나라도 “아니”면 그것을 고쳐요. ¶ 답안에서는 하나를 고른 까닭을 <b>다른 P와 이어서</b> 쓰면 점수가 올라요. “Because the price is high, the product should be sold in …”
E A premium chocolate brand is offered a deal to sell in a discount supermarket. This would double sales volume. Should it accept? (8 marks) :: 많이 팔까, 지킬까 :: Double volume could bring economies of scale and higher revenue. ~ 받아들일 까닭이에요. ;; However, a discount store conflicts with the premium price, and loyal customers may stop seeing it as a luxury. ~ 4P가 어긋나요. ;; It should refuse, or sell a separate brand there, because its high margin depends on its image. ~ 다른 길까지 내요.
W integrated marketing mix=서로 맞는 마케팅 믹스; retailer / wholesaler=소매상 / 도매상; intermediary=중간 상인; multichannel=여러 경로로 파는
Q Removing the wholesaler is likely to… | 도매상을 빼면? | raise the producer’s margin but add delivery work ; remove all costs ; always increase sales ; reduce control over price | 하던 일을 누군가는 해야 해요.
Q Which choice best fits a luxury watch? | 고급 시계에 알맞은 것은? | a few exclusive stores ; every petrol station ; a discount website ; street markets | 이미지와 맞아야 해요.
Q A main disadvantage of selling only online is… | 온라인으로만 팔 때의 단점은? | customers cannot touch or try the product ; the shop closes at night ; rent is high ; it reaches few places | 반품도 늘기 쉬워요.
`);
DM('b21', `
S 공헌이익으로 결정하는 세 가지 문제 :: ① <b>특별 주문</b>: 고정비용은 이미 냈으니 가격이 변동비용보다 높으면 이윤이 늘어요(여력이 있고 원래 손님이 화내지 않는다면). ② <b>제품을 접을까</b>: 손해로 보여도 공헌이익이 양수면 고정비용을 나눠 내고 있는 거예요. 접으면 다른 제품이 그 몫을 떠안아요. ③ <b>무엇부터 만들까</b>: 기계 시간이 모자라면 하나당이 아니라 <b>한 시간당</b> 공헌이익이 큰 것부터예요.
E Product Y sells for £15, has a variable cost of £11 and is given £12,000 of shared fixed costs. It sells 2,000 units. Should the firm stop making it? (6 marks) :: 손해로 보여도 :: Contribution = (15 − 11) × 2,000 = £8,000. ~ 먼저 공헌이익이에요. ;; It shows a loss of £4,000 after fixed costs. ~ 그래서 접고 싶어 보여요. ;; But the shared fixed costs would remain, so stopping would reduce total profit by £8,000; it should continue unless there is a better use of the capacity. ~ 사라지는 것과 남는 것을 나눠요.
W contribution per unit=하나당 공헌이익; total contribution=총 공헌이익; overheads=간접비; retained profit=남겨 둔 이윤
Q Price £9, variable cost £6, fixed costs £4,500, sales 2,000. Profit is… | 이윤은? | £1,500 ; £6,000 ; £18,000 ; −£1,500 | 3 × 2,000 − 4,500이에요.
Q A special order at £7 is offered; variable cost is £5 and there is spare capacity. Accepting it… | 특별 주문을 받으면? | adds £2 per unit to profit ; loses £2 per unit ; changes nothing ; raises fixed costs | 고정비용은 그대로예요.
Q An overdraft is most suitable for… | 당좌대월이 알맞은 것은? | a short-term cash shortage ; buying a building ; a ten-year project ; paying dividends every year | 짧은 필요에는 짧은 돈이에요.
`);
DM('b5', `
S 목표 이윤까지 한 식으로 :: 손익분기점은 고정비용을 다 갚는 개수예요. 목표 이윤이 있으면 <b>갚을 것에 이윤을 더하면</b> 돼요. [[{fixed costs + target profit//contribution per unit}]] ¶ 고정비용 £6,000, 목표 £3,000, 하나당 £5가 남으면 9,000 ÷ 5 = 1,800개예요. ¶ 소수로 나오면 언제나 올림이에요. 333.3개면 334개. 333개로는 아직 조금 모자라니까요. ¶ 안전 한계는 지금 판매량에서 손익분기점을 뺀 것이라 “이만큼 덜 팔려도 버틴다”는 뜻이에요.
E Fixed costs are £8,400, price £20 and variable cost £13. Find the output needed for a profit of £4,200. If the variable cost rises to £14, how does this change? :: 바뀐 뒤와 견주기 :: contribution = £7; (8,400 + 4,200) ÷ 7 = 1,800 units ~ 갚을 것에 이윤을 더해요. ;; new contribution = £6; 12,600 ÷ 6 = 2,100 units ~ 하나당 £1 차이예요. ;; 300 more units, or 16.7%, must be sold to make the same profit ~ 뜻을 말로 맺어요.
W target profit=목표 이윤; round up=올림하다; break-even chart=손익분기 그래프; loss area=손실 구간
Q Fixed costs £5,000, contribution £8. The break-even output is… | 손익분기점은? | 625 ; 40,000 ; 62.5 ; 800 | 5,000 ÷ 8이에요.
Q Actual output is 900 and break-even is 600. The margin of safety is… | 안전 한계는? | 300 ; 1,500 ; 600 ; 150 | 900 − 600이에요.
Q Fixed costs rise. On a break-even chart… | 고정비용이 오르면 그래프는? | the total cost line moves up and break-even moves right ; the revenue line becomes steeper ; break-even moves left ; nothing changes | 갚을 것이 늘었어요.
`);
DM('b22', `
S 비율 하나로 단정하지 않는 법 :: 유동비율이 1.0이면 위험할까요? 슈퍼마켓은 손님이 바로 돈을 내고 공급업체에는 나중에 주니 1보다 작아도 괜찮아요. 가구점이라면 위험해요. <b>업종, 지난해, 경쟁사</b> 셋 중 하나와 견줘야 뜻이 생겨요. ¶ 이윤율이 떨어졌을 때는 어느 이윤율인지 보세요. 매출총이익률이 떨어지면 재료값이나 판매가의 문제, <b>영업이익률만 떨어지면 임대료나 월급 같은 비용</b>의 문제예요. ¶ 숫자 → 견주기 → 까닭 → 할 일, 네 걸음으로 쓰세요.
E Firm P has a gross margin of 55% and an operating margin of 6%. Firm Q has 30% and 8%. Compare the two firms. (6 marks) :: 두 이윤율을 나란히 :: P earns more on each sale before expenses, perhaps because it has a strong brand. ~ 첫 비율이에요. ;; But P keeps only 6% because its expenses are 49% of revenue, compared with 22% for Q. ~ 두 비율의 차이가 비용이에요. ;; P should examine its rent, wages and marketing; Q is a lower-priced but more efficient business. ~ 뜻과 할 일로 맺어요.
W acid test ratio=당좌비율; expenses=비용 (판매, 관리); industry average=업계 평균; financial performance=재무 성과
Q Current assets £90,000, inventory £30,000, current liabilities £40,000. The acid test ratio is… | 당좌비율은? | 1.5 ; 2.25 ; 0.75 ; 3 | 재고를 빼고 나눠요.
Q Operating profit is £24,000 and capital employed is £160,000. ROCE is… | ROCE는? | 15% ; 6.7% ; 24% ; 1.5% | 24 ÷ 160이에요.
Q The gross margin falls but expenses do not change as a % of revenue. A likely cause is… | 매출총이익률이 떨어진 까닭으로 알맞은 것은? | higher material costs ; higher rent ; more advertising ; higher interest | 재료나 판매가의 문제예요.
`);
DM('b6', `
S 이윤과 현금이 갈라지는 네 곳 :: ① <b>외상</b>: 팔았으니 이윤이지만 돈은 석 달 뒤예요 ② <b>재고</b>: 돈은 나갔는데 아직 비용이 아니에요 ③ <b>큰 장비</b>: £50,000이 한 번에 나가지만 비용은 여러 해에 나눠요 ④ <b>빌린 돈</b>: 현금은 늘지만 이윤이 아니고, 갚을 때 현금은 줄지만 원금은 비용이 아니에요. ¶ 빨리 자라는 회사가 오히려 잘 쓰러지는 까닭이 ①과 ②예요. 주문이 늘수록 먼저 사야 하니까요(overtrading). ¶ “이윤을 늘리자”는 현금 문제의 답이 아닐 수 있어요.
E A firm sells goods costing £6,000 for £10,000 on 60 days’ credit. It pays suppliers in 30 days and has £2,000 in the bank. What happens in the first two months? :: 언제 돈이 도나 :: Profit is £4,000. ~ 팔린 순간 이윤이에요. ;; After 30 days: 2,000 − 6,000 = −£4,000. ~ 줄 돈이 먼저예요. ;; After 60 days: −4,000 + 10,000 = £6,000; it needs an overdraft of £4,000 for one month or longer supplier credit. ~ 모자란 기간과 고칠 방법을 써요.
W overtrading=무리한 확장; trade credit=외상 거래; net cash flow=순현금흐름; closing balance=기말 잔액
Q Opening balance £3,000, inflows £12,000, outflows £16,500. The closing balance is… | 기말 잔액은? | −£1,500 ; £1,500 ; −£4,500 ; £31,500 | 3,000 + 12,000 − 16,500이에요.
Q Which improves cash flow most quickly? | 가장 빨리 현금이 도는 것은? | asking customers to pay immediately ; hiring more staff ; buying new machinery ; giving longer credit | 들어올 돈을 당겨요.
Q Actual costs are lower than budgeted. The variance is… | 비용이 예산보다 적으면? | favourable ; adverse ; zero ; negative profit | 이윤이 느는 쪽이에요.
`);
DM('b35', `
S 겪은 일에 이론을 얹는 문장 공식 :: 세 부분을 이어요. ① “During …, I …” 있었던 일을 한 문장 ② “This reflects Herzberg’s / Mayo’s / … idea that …” 이론을 한 문장 ③ “As a result, I now … / Next time I will …” 바뀐 것을 한 문장. ¶ 이론은 <b>내가 겪은 일을 설명할 때만</b> 써요. 이론을 먼저 적고 끼워 맞추면 어색해져요. ¶ “많이 배웠다”가 나오면 지우고, <b>무엇을 전에는 어떻게 했고 이제는 어떻게 하는지</b>로 바꾸세요.
E Improve: “My team had problems but we worked hard and got a good mark.” :: 세 부분으로 고치기 :: “In week 4 two members stopped replying, so our survey was three days late.” ~ 무엇이 있었는지 자세히요. ;; “Looking back, we had no clear roles; this is similar to weak coordination in a structure without a clear chain of command.” ~ 배운 이론으로 설명해요. ;; “In my next project I will agree roles and deadlines in the first meeting.” ~ 다음 행동으로 맺어요.
W self-awareness=나를 아는 것; critical incident=의미 있었던 일; transferable skill=어디서나 쓰는 능력; action plan=행동 계획
Q Which sentence is most reflective? | 가장 성찰적인 문장은? | “I avoided disagreement, so problems grew; next time I will speak earlier.” ; “We met on Monday.” ; “The project was fun.” ; “Our group had five people.” | 까닭과 다음 행동이 있어요.
Q Theory in a reflective journal should be used to… | 일지에서 이론은 무엇을 위해? | explain your own experience ; replace your experience ; increase the word count ; show definitions only | 내 이야기가 주인공이에요.
Q “Next time I will be better.” How can this be improved? | 어떻게 고칠까? | State a specific action and when you will do it. ; Make it shorter. ; Remove “I”. ; Add an apology. | 무엇을 언제 할지예요.
`);
DM('b24', `
S 층을 세고 폭을 세는 계산 :: 직원 64명을 한 사람이 8명씩 맡으면 관리자 8명, 그 위에 한 사람이면 3층이에요. 폭을 4명으로 좁히면 16, 4, 1이라 4층이 돼요. <b>폭이 좁아지면 층이 늘어요.</b> 둘은 시소예요. ¶ 넓은 폭은 관리자 월급이 줄고 결정이 빠르지만, 하나하나 봐 주기 어려워요. ¶ 알맞은 폭은 일에 달렸어요. 똑같은 일을 하는 콜센터라면 15명도 되지만, 어려운 설계 팀이라면 5명도 많아요.
E A firm removes one layer of 10 managers paid £45,000 each. Redundancy costs are £150,000. Analyse the effect. (6 marks) :: 층을 없애면 :: It saves 10 × 45,000 = £450,000 a year, £300,000 net in the first year. ~ 숫자로 시작해요. ;; Communication is faster, but the remaining managers have a wider span and may be overloaded. ~ 좋은 점과 나쁜 점을 이어요. ;; Staff may feel insecure, and experience is lost, so training and delegation are needed. ~ 성공의 조건으로 맺어요.
W delayering=층 줄이기; redundancy=정리해고; overloaded=일이 너무 많은; empowerment=권한 주기
Q 100 workers with a span of 10 need how many first-line supervisors? | 바로 위 감독자는 몇 명? | 10 ; 1 ; 11 ; 100 | 100 ÷ 10이에요.
Q A wide span of control is most suitable when… | 넓은 관리 범위가 알맞은 때는? | tasks are simple and staff are experienced ; tasks are complex and new ; staff need constant help ; mistakes are dangerous | 덜 살펴도 돼요.
Q In a matrix structure, an employee… | 매트릭스 구조의 직원은? | reports to two managers ; has no manager ; owns the firm ; works alone | 부서와 프로젝트 둘이에요.
`);
DM('b25', `
S 문화를 증거로 알아내는 법 :: 자료에 “role culture”라고 쓰여 있지 않아요. 단서를 읽어야 해요. 규정집, 직함, 승인 도장 = role. 사장이 다 정한다 = power. 팀이 바뀌고 전문가가 모인다 = task. 각자 따로 일한다 = person. ¶ 답안은 <b>단서 → 이름 → 결과</b> 순서예요. “Every purchase needs three signatures, which suggests a role culture. This gives consistency but slows decisions.” ¶ 좋은 문화는 하나가 아니에요. 병원에는 role이, 광고 회사에는 task가 맞아요.
E Data: “The founder approves every purchase over £50. Two managers left because their ideas were ignored.” Identify the culture and suggest a change. (6 marks) :: 단서로 이름 붙이기 :: The founder controls all decisions, which suggests a power culture. ~ 단서와 이름을 이어요. ;; Decisions can be fast, but managers feel undervalued, so labour turnover rises. ~ 자료의 결과와 이어요. ;; The founder should delegate spending up to a set limit; this keeps control but motivates managers. ~ 지나치지 않은 변화를 내요.
W consistency=한결같음; core values=핵심 가치; culture clash=문화 충돌; norms=암묵적 규범
Q “We follow the handbook in every situation.” This suggests a… | 어떤 문화일까? | role culture ; task culture ; power culture ; person culture | 규칙이 정해요.
Q A culture clash is most common after… | 문화 충돌이 자주 생기는 때는? | a merger ; a price cut ; a new advert ; a stock count | 두 회사의 습관이 부딪혀요.
Q Which is the best evidence of a firm’s real culture? | 진짜 문화를 보여 주는 것은? | who is promoted and rewarded ; the slogan on the wall ; the logo ; the office address | 말이 아니라 행동이에요.
`);
DM('b26', `
S 모델을 답안에 쓰는 법: Lewin으로 :: 이름만 쓰면 1점이에요. <b>이 회사에서 무엇을 할지</b>로 바꿔야 해요. Unfreeze: “지난해 불만 300건을 보여 주며 왜 바꿔야 하는지 알린다.” Change: “한 가게에서 먼저 해 보고, 주마다 교육한다.” Refreeze: “새 방법을 잘 쓰는 사람을 칭찬하고 옛 방법을 없앤다.” ¶ 가장 자주 빼먹는 단계는 마지막이에요. 굳히지 않으면 몇 달 뒤 옛날로 돌아가요. ¶ 약점도 한 줄. 세상이 늘 변하면 “다시 얼릴” 틈이 없어요.
E A library will replace staffed desks with self-service machines. Staff fear losing their jobs. Recommend how to manage the change. (8 marks) :: 두려움부터 다루기 :: Explain early that staff will move to helping visitors, not lose their jobs. ~ 두려움의 까닭을 바로 다뤄요. ;; Involve staff in choosing the machines and train them; participation reduces resistance. ~ 참여가 저항을 줄여요. ;; Start with one branch, collect feedback, then expand; this costs more time but lowers the risk. ~ 얻는 것과 잃는 것을 견줘요.
W pilot scheme=시험 삼아 해 보기; participation=참여; driving / restraining forces=미는 힘 / 막는 힘; short-term wins=작은 성공
Q In force field analysis, change is easiest when you… | 변화를 쉽게 하려면? | reduce the restraining forces ; ignore resistance ; increase both forces equally ; remove the driving forces | 막는 것을 치우는 편이 부드러워요.
Q The refreeze stage aims to… | Refreeze는 무엇을 할까? | make the new way permanent ; explain the need for change ; test ideas ; cancel the change | 굳혀요.
Q Staff resist mostly because they do not understand the reason. The best response is… | 까닭을 몰라서 저항한다면? | clear communication ; threats ; a pay cut ; secrecy | 원인에 맞춰요.
`);
DM('b4', `
S 가동률과 하나당 비용을 잇기 :: 고정비용 £20,000인 공장이 10,000개를 만들 수 있어요. 5,000개만 만들면 하나당 고정비용이 £4, 10,000개면 £2예요. <b>빈 자리가 값을 올려요.</b> ¶ 그렇다고 100%가 좋은 것은 아니에요. 고장 나면 멈출 틈이 없고, 급한 주문을 못 받고, 직원이 지쳐요. 보통 80–90%를 좋게 봐요. ¶ 가동률이 낮을 때의 길은 둘. 더 팔거나(광고, 다른 회사 것을 만들어 주기), 줄이거나(남는 기계를 팔기). <b>왜 낮은지</b>에 따라 골라요.
E A factory’s capacity is 8,000 units and it makes 4,800. Fixed costs are £24,000 and variable cost is £3. Find the unit cost now and at 90% utilisation. :: 빈 자리의 값 :: utilisation = 60%; unit cost = 24,000 ÷ 4,800 + 3 = £8.00 ~ 고정비용을 나눠요. ;; 90% is 7,200 units; 24,000 ÷ 7,200 + 3 = £6.33 ~ 같은 고정비용이에요. ;; the unit cost falls by £1.67, but only if the extra units can be sold ~ 조건을 꼭 붙여요.
W idle capacity=놀고 있는 여력; subcontracting=다른 회사에 맡기기; maintenance=정비; output per worker=한 사람당 생산량
Q 12 workers make 900 units and then 1,080. Labour productivity rises by… | 노동생산성은 얼마나 올랐을까? | 20% ; 15 units ; 180% ; 9% | 75에서 90이에요.
Q Wedding cakes are usually made by… | 결혼 케이크는 보통? | job production ; flow production ; mass production ; cell production only | 하나하나 달라요.
Q A disadvantage of 100% capacity utilisation is… | 가동률 100%의 단점은? | no time for maintenance ; high fixed cost per unit ; too few orders ; low output | 멈출 틈이 없어요.
`);
DM('b27', `
S 품질을 숫자로 설득하기 :: “품질이 좋으면 손님이 좋아한다”로는 모자라요. 불량률 4%, 하루 5,000개면 200개, 하나 고치는 데 £6이면 하루 £1,200, 한 해 300일이면 £360,000이에요. 교육에 £100,000을 써서 불량을 반으로 줄이면 £180,000을 아껴요. ¶ 이렇게 <b>나쁜 품질의 값과 고치는 값을 견주면</b> 결정이 돼요. ¶ 숫자에 안 잡히는 것도 한 줄 쓰세요. 떠난 손님, 나쁜 후기, 직원의 사기. 이것은 크지만 재기 어려워요.
E A firm can inspect finished goods for £30,000 a year (finding 90% of faults) or train workers for £45,000 (cutting faults from 5% to 1%). Compare the two. (8 marks) :: 찾기냐 막기냐 :: Inspection is cheaper, but 5% of goods are still made wrongly and must be scrapped or repaired. ~ 낭비는 이미 생겼어요. ;; Training costs £15,000 more but prevents most faults, saving materials and time. ~ 막는 쪽의 이득이에요. ;; Training is better if output is high, because the savings grow with every unit. ~ 언제 나은지로 정해요.
W cost of poor quality=나쁜 품질의 값; rework=다시 손보기; scrap=폐기; continuous improvement=꾸준한 개선 (kaizen)
Q 6,000 units with a 3% defect rate produce … faulty units. | 불량은 몇 개? | 180 ; 18 ; 1,800 ; 2,000 | 6,000 × 0.03이에요.
Q Quality assurance differs from quality control because it… | QA가 QC와 다른 점은? | tries to prevent faults at every stage ; checks only finished goods ; needs no staff ; ignores customers | 막는 것과 찾는 것이에요.
Q Kaizen depends most on… | 카이젠에 가장 필요한 것은? | small ideas from all employees ; one expensive machine ; a single expert ; annual inspection only | 날마다 조금씩이에요.
`);
DM('b28', `
S 재고 그래프를 말로 읽기 :: 톱니 모양이에요. 내려가는 선은 팔리는 것, <b>곧게 서는 선은 배달</b>이 온 거예요. 가장 낮은 점이 안전 재고(buffer), 주문하는 높이가 재주문점, 주문한 때부터 배달까지가 납기(lead time)예요. ¶ 재주문점 = 하루 쓰는 양 × 납기 + 안전 재고. ¶ 선이 가팔라지면 빨리 팔리는 것이라, 재주문점을 안 바꾸면 <b>안전 재고 아래로 내려가요</b>. 명절이나 행사가 있는 가게에서 자주 묻는 문제예요.
E A shop sells 30 units a day; lead time is 4 days; buffer stock is 40; it orders 300 units each time. Find the re-order level and the maximum stock. If sales rise to 45 a day, what happens? :: 바뀌면 어떻게 될까 :: re-order level = 30 × 4 + 40 = 160 ~ 배달까지 팔릴 것 + 안전 재고예요. ;; maximum = 40 + 300 = 340 ~ 가장 낮을 때 배달이 와요. ;; at 45 a day, 180 are sold in 4 days; 160 − 180 = −20, so the shop runs out ~ 재주문점을 220으로 올려야 해요.
W lead time=납기; re-order level=재주문점; stockout=재고가 바닥남; holding cost=보관 비용
Q Daily use 25, lead time 6 days, buffer 50. The re-order level is… | 재주문점은? | 200 ; 150 ; 300 ; 81 | 25 × 6 + 50이에요.
Q JIT is most risky when… | JIT가 가장 위험한 때는? | suppliers are unreliable ; storage is expensive ; demand is steady ; suppliers are nearby | 하나만 늦어도 멈춰요.
Q Using two suppliers instead of one usually… | 공급업체를 둘로 하면? | reduces risk but may lose bulk discounts ; increases risk ; removes delivery costs ; makes quality identical | 안전과 할인을 맞바꿔요.
`);
DM('b29', `
S 이직률을 돈과 까닭으로 풀기 :: 이직률 = 떠난 사람 ÷ 평균 직원 수 × 100. 여기서 멈추지 말고 값을 붙여요. 40명 가운데 14명이 떠나면 35%, 한 명 바꾸는 데 £3,000이면 £42,000이에요. ¶ 그다음 <b>왜 떠나는지</b>를 봐요. 석 달 안에 떠나면 뽑기와 첫 교육의 문제, 몇 해 일한 사람이 떠나면 승진과 급여의 문제예요. 퇴사 면담(exit interview)이 단서를 줘요. ¶ 이직률 0%도 좋지만은 않아요. 새 생각이 안 들어와요.
E A restaurant has 40 staff and 14 leave each year. Replacing one costs £3,000. A pay rise costing £25,000 a year would cut leavers to 5. Should it go ahead? (6 marks) :: 숫자로 정하기 :: Labour turnover falls from 35% to 12.5%. ~ 비율부터예요. ;; Replacement costs fall from £42,000 to £15,000, a saving of £27,000. ~ 아낀 돈이에요. ;; The net gain is £2,000, plus better service from experienced staff, so it is worth doing if the forecast of 5 leavers is reliable. ~ 예측이 맞는다는 조건을 붙여요.
W exit interview=퇴사 면담; induction=첫 교육; retention=직원 붙잡기; job description / person specification=직무 설명 / 필요한 사람의 조건
Q 60 employees on average, 9 leave. Labour turnover is… | 이직률은? | 15% ; 9% ; 6.7% ; 51% | 9 ÷ 60이에요.
Q Many staff leave within the first month. The firm should first improve… | 첫 달에 많이 떠나면 무엇부터? | recruitment and induction ; pensions ; the logo ; the stock system | 들어올 때의 문제예요.
Q An advantage of internal recruitment is that… | 내부에서 뽑을 때의 장점은? | the person already knows the firm ; it always brings new ideas ; it leaves no vacancy ; it is a legal rule | 대신 빈자리가 또 생겨요.
`);
DM('b7', `
S 어떤 직원에게 어떤 이론을 :: 자료 속 사람을 보고 골라요. 단순하고 셀 수 있는 일이면 <b>Taylor</b>(성과급). 혼자 외롭게 일하면 <b>Mayo</b>(팀, 관심). 돈은 충분한데 지루하면 <b>Herzberg</b>(직무 풍부화). 월급도 자리도 불안하면 <b>Maslow</b>의 아래 계단부터. 열심히 해도 상을 못 받는다고 느끼면 <b>Vroom</b>(기대). ¶ 이론 둘을 함께 쓰면 더 좋아요. “기본급은 불만을 없애고(Herzberg의 위생 요인), 책임은 의욕을 만든다(동기 요인).” ¶ 약점 한 줄도 준비하세요. 사람마다, 나라마다 달라요.
E Delivery drivers are paid per parcel. Speed has risen, but so have accidents and damaged parcels. Analyse and suggest a change. (8 marks) :: 성과급의 그늘 :: Taylor’s piece rate raises output because pay depends on the number of parcels. ~ 왜 빨라졌는지예요. ;; However, it rewards quantity, not quality, so drivers rush; repairs and refunds raise costs. ~ 나쁜 결과의 고리예요. ;; A basic wage with a bonus for safe, on-time and undamaged delivery would balance speed and quality. ~ 재는 것을 바꿔요.
W piece rate=성과급 (개수대로); job enrichment / job rotation=직무 풍부화 / 순환; hygiene factor / motivator=위생 요인 / 동기 요인; expectancy=기대
Q According to Herzberg, a pay rise mainly… | Herzberg에 따르면 월급 인상은? | reduces dissatisfaction ; creates long-term motivation ; has no effect at all ; replaces responsibility | 위생 요인이에요.
Q A worker says “However hard I try, I never get the bonus.” Which theory explains the problem? | 어떤 이론으로 설명할까? | Vroom’s expectancy theory ; Taylor’s scientific management ; Mayo’s human relations ; Maslow’s basic needs | 노력과 상이 이어진다는 믿음이 없어요.
Q Giving a worker more responsibility and variety of a higher level is… | 더 높은 책임을 주는 것은? | job enrichment ; job rotation ; piece rate ; induction | 세로로 넓혀요.
`);
DM('b30', `
S 방식을 고르는 네 가지 단서 :: ① 시간: 급하면 autocratic ② 직원의 실력: 높으면 democratic이나 laissez-faire ③ 틀렸을 때의 위험: 크면 정해 주는 쪽 ④ 필요한 것: 새 생각이면 묻는 쪽, 한결같음이면 정해 주는 쪽. ¶ 네 단서가 <b>서로 다른 쪽을 가리킬 때</b> 어느 것이 더 무거운지 말하는 것이 평가예요. ¶ 가장 좋은 답은 “한 방식”이 아니라 “평소에는 democratic, 위기에는 autocratic”처럼 바뀌는 때를 정해 주는 거예요.
E A hospital ward manager asks for staff opinions about the weekly rota, but gives direct orders during emergencies. Evaluate this approach. (6 marks) :: 섞어 쓰는 사람 :: Asking about the rota is democratic: staff know their own needs, so motivation and attendance improve. ~ 급하지 않은 일이에요. ;; Orders in an emergency are autocratic: speed matters and mistakes are dangerous. ~ 같은 사람이 바꿔요. ;; This situational approach is effective if staff understand when and why the style changes. ~ 성공의 조건이에요.
W situational leadership=상황에 맞춘 리더십; consult=의견을 묻다; decision-making=의사결정; paternalistic=가부장적인
Q A paternalistic manager… | 가부장적 관리자는? | decides, but considers what is best for staff ; lets staff decide everything ; ignores staff completely ; never decides | 부모처럼 대신 정해요.
Q Laissez-faire leadership works best with… | 자유방임이 잘 맞는 사람은? | skilled, self-motivated experts ; new, untrained workers ; staff in an emergency ; workers who dislike responsibility | 스스로 할 수 있어야 해요.
Q A Theory X manager believes that workers… | X이론의 관리자는 직원이? | need close control ; enjoy responsibility ; are creative ; want to lead | 감시해야 일한다고 봐요.
`);
DM('b33', `
S 투자 방법 세 가지가 다르게 말할 때 :: 회수 기간(payback)은 <b>얼마나 빨리</b> 돌아오나, ARR은 <b>얼마나 많이</b> 남나, NPV는 나중의 돈을 깎아서 <b>지금 값으로</b> 얼마인가예요. ¶ 현금이 모자란 작은 회사는 payback을, 여유가 있는 회사는 NPV나 ARR을 더 봐요. ¶ 숫자가 좋아도 예측이 틀리면 끝이에요. 그래서 “매출 예측을 누가, 무엇으로 했나”를 의심하는 문장이 평가 점수가 돼요. 직원, 환경, 이미지 같은 숫자 아닌 것도 한 줄 쓰세요.
E Project A costs £60,000 and returns £20,000 a year for 4 years. Project B costs £60,000 and returns £10,000, £20,000, £35,000 and £45,000. Compare payback and total profit. :: 빠른 것과 큰 것 :: A: payback 3 years; profit 80,000 − 60,000 = £20,000 ~ 해마다 같아서 쉬워요. ;; B: after 2 years £30,000, then 30,000 ÷ 35,000 = 0.86, so 2.86 years; profit £50,000 ~ 남은 것 ÷ 그해의 돈이에요. ;; B is better on both, but its returns are later and larger, so they depend more on accurate forecasts ~ 뒤의 돈일수록 덜 확실해요.
W investment appraisal=투자 평가; payback period=회수 기간; net present value (NPV)=순현재가치; forecast=예측
Q An investment of £45,000 returns £15,000 a year. The payback period is… | 회수 기간은? | 3 years ; 4.5 years ; 30 years ; 1.5 years | 45 ÷ 15예요.
Q A weakness of payback is that it… | 회수 기간의 약점은? | ignores returns after the payback point ; is difficult to calculate ; uses discounting ; ignores the cost | 뒤에 버는 돈을 안 봐요.
Q A patent gives a firm… | 특허가 주는 것은? | the legal right to stop others copying an invention for a time ; a guaranteed profit ; a brand name ; free advertising | 정해진 기간 동안이에요.
`);
DM('b32', `
S 해외 진출 방법을 고르는 저울 :: 네 길을 <b>통제와 위험</b>으로 늘어놓아요. 수출(위험 적고 통제 적음) → 라이선스와 프랜차이즈 → 합작(joint venture) → 직접 세우기(위험 크고 통제 큼). ¶ 시장을 잘 모르면 왼쪽에서 시작해 배우고, 확신이 서면 오른쪽으로 가요. 많은 회사가 실제로 이 순서로 걸어요. ¶ 답안에는 “왜 이 회사가 이 자리인지”를 돈, 경험, 비밀(기술이 새면 안 되나)로 대세요. 기술이 핵심인 회사라면 라이선스가 위험해요.
E A small UK tea brand with £80,000 wants to sell in Japan. Recommend a method of entry. (8 marks) :: 작은 회사의 첫걸음 :: Exporting through a Japanese distributor needs little capital, which suits a budget of £80,000. ~ 돈에 맞춰요. ;; The distributor knows local tastes and shops, although it takes part of the margin and the brand has less control. ~ 얻는 것과 잃는 것이에요. ;; Opening its own shops is too risky now; it can consider a joint venture if sales prove successful. ~ 다음 단계까지 그려요.
W joint venture=합작 투자; licensing=라이선스; distributor=유통업체; local knowledge=현지 지식
Q Which method of entry gives the most control? | 통제가 가장 큰 길은? | setting up its own subsidiary ; exporting ; licensing ; franchising | 대신 위험도 가장 커요.
Q £1 rises from $1.20 to $1.35. A UK exporter’s goods in the US become… | 파운드가 강해지면 미국에서 영국 물건은? | more expensive ; cheaper ; free of tariffs ; the same price | £10짜리가 $12에서 $13.50이 돼요.
Q McDonald’s changing its menu in each country is an example of… | 나라마다 메뉴를 바꾸는 것은? | localisation ; standardisation ; deindustrialisation ; dumping | 세계 브랜드에 현지의 맛이에요.
`);
DM('b8', `
S 의사결정나무를 의심하는 법 :: 기대값은 <b>여러 번 되풀이하면</b> 나올 평균이에요. 0.6으로 £100,000, 0.4로 −£40,000이면 기대값은 £44,000이지만, 한 번 해 보면 £44,000이 나오는 일은 없어요. ¶ 그래서 작은 회사는 기대값이 커도 <b>가장 나쁜 경우를 견딜 수 있나</b>를 먼저 봐야 해요. ¶ 확률은 어디서 나왔는지도 물으세요. 과거 자료인지, 감인지. 확률을 조금 바꿔도 결정이 그대로면(sensitivity) 믿을 만한 결정이에요.
E Launch costs £30,000: 0.5 chance of £120,000 and 0.5 chance of £10,000. Not launching gives £0. Find the net expected value, and the probability of success at which the firm is indifferent. :: 어디서 뒤집힐까 :: 0.5 × 120,000 + 0.5 × 10,000 − 30,000 = £35,000 ~ 기대값에서 비용을 빼요. ;; 120,000p + 10,000(1 − p) = 30,000, so 110,000p = 20,000 ~ 0이 되는 확률을 찾아요. ;; p = 0.18, so launching is still worthwhile even if success is much less likely than expected ~ 결정이 든든하다는 뜻이에요.
W expected value=기대값; sensitivity=민감도; worst case=가장 나쁜 경우; synergy=시너지
Q 0.7 chance of £50,000 and 0.3 chance of −£20,000. The expected value is… | 기대값은? | £29,000 ; £35,000 ; £41,000 ; £30,000 | 35,000 − 6,000이에요.
Q Selling existing products in a new country is… in Ansoff’s matrix. | Ansoff에서 어느 칸? | market development ; product development ; diversification ; market penetration | 제품은 그대로, 시장이 새것이에요.
Q Which of Porter’s five forces is stronger when there are few suppliers? | 공급업체가 적으면 세지는 힘은? | supplier power ; buyer power ; threat of substitutes ; threat of new entrants | 다른 데서 살 수 없어요.
`);
DM('b34', `
S 자료를 답안에 심는 연습 :: 같은 말도 자료가 들어가면 점수가 올라요. 밋밋함: “Advertising will increase sales.” 심은 것: “With 62% of its customers aged 18–24, short social media adverts are likely to reach <b>Zesty’s</b> market more cheaply than its current newspaper adverts (£8,000 a month).” ¶ 한 문단에 <b>회사 이름, 숫자 하나, 상황 하나</b>가 들어 있는지 세어 보세요. ¶ 시간은 점수에 맞춰요. 90분에 60점이면 1점에 1분 30초, 8점 문제는 12분이에요. 넘으면 결론 한 줄을 쓰고 넘어가요.
E Improve: “The firm should expand because it will make more profit.” Data: 3 shops, profit £90,000, loan of £200,000 at 9%, a rival is closing nearby. :: 자료를 심어 다시 쓰기 :: “The closure of a nearby rival gives the firm a chance to gain customers for a fourth shop.” ~ 상황을 써요. ;; “However, a £200,000 loan at 9% costs £18,000 a year in interest, which is 20% of its current profit of £90,000.” ~ 숫자를 계산해서 심어요. ;; “It should expand only if the new shop is expected to earn clearly more than £18,000.” ~ 조건이 있는 결론이에요.
W apply to the case=사례에 맞춰 쓰다; use of data=자료 쓰기; time management=시간 관리; supported conclusion=까닭이 있는 결론
Q A 12-mark question in a 100-mark, 150-minute paper should take about… | 12점 문제에 쓸 시간은? | 18 minutes ; 12 minutes ; 30 minutes ; 8 minutes | 1점에 1.5분이에요.
Q Which sentence shows application? | 적용이 보이는 문장은? | “With only £5,000 cash, Mia’s café cannot pay for a TV advert.” ; “Advertising is important.” ; “Marketing has four Ps.” ; “Firms want profit.” | 회사와 숫자가 있어요.
Q You run out of time on an essay. The best use of the last two minutes is… | 마지막 2분에 할 일은? | write a short judgement with a reason ; start a new paragraph of theory ; check spelling ; rewrite the introduction | 판단에 점수가 있어요.
`);

;
/* Integrated Maths 한 단계 더: 시험처럼 이어진 예제와 개념 문제. 형식은 deeptech.js의 DM */
DM('m1', `
E A rectangle has perimeter 26 cm and area 40 cm². Find its sides. :: 말을 식으로 :: x + y = 13 and xy = 40 ~ 둘레의 절반이 합이에요. ;; x(13 − x) = 40, x² − 13x + 40 = 0 ~ 하나로 모아요. ;; (x − 5)(x − 8) = 0, so the sides are 5 cm and 8 cm ~ 어느 쪽이 x든 같은 직사각형이에요.
E Solve x² + y² = 25 and y = x + 1. :: 직선과 곡선 :: x² + (x + 1)² = 25, 2x² + 2x − 24 = 0 ~ 직선을 곡선에 넣어요. ;; (x + 4)(x − 3) = 0, x = −4 or 3 ~ 2로 나눈 다음 인수분해해요. ;; (−4, −3) and (3, 4) ~ x마다 y를 짝지어 써요.
Q x² − 5x = 0 has solutions… | 해는? | 0 and 5 ; 5 only ; 0 and −5 ; ±√5 | x로 나누면 0을 잃어요.
Q x² + 4x + k = 0 has equal roots when k = … | 중근이 되는 k는? | 4 ; 16 ; −4 ; 2 | 16 − 4k = 0이에요.
Q The minimum value of (x − 3)² + 5 is… | 최솟값은? | 5 ; 3 ; −3 ; 14 | 제곱이 0일 때예요.
Q Doubling both sides of an equation changes… | 양쪽을 두 배 하면 해는? | nothing about the solutions ; the solutions to double ; the number of solutions ; the sign | 저울은 그대로예요.
`);
DM('m2', `
E Find the values of x that satisfy both 2x − 1 &gt; 3 and x² − 7x + 10 ≤ 0. :: 두 조건을 함께 :: 2x &gt; 4, x &gt; 2 ~ 첫째 조건이에요. ;; (x − 2)(x − 5) ≤ 0, so 2 ≤ x ≤ 5 ~ 축 아래예요. ;; both: 2 &lt; x ≤ 5 ~ 수직선에서 겹치는 곳, 2는 빠져요.
E A taxi costs £3 plus £1.80 per km. Mia has £21. Find the greatest whole number of km she can travel. :: 상황을 부등식으로 :: 3 + 1.8d ≤ 21 ~ 넘지 않아야 해요. ;; 1.8d ≤ 18, d ≤ 10 ~ 양수로 나누니 그대로예요. ;; 10 km ~ 정수로 답해요.
Q The solution of (x + 1)(x − 6) ≤ 0 is… | 해는? | −1 ≤ x ≤ 6 ; x ≤ −1 or x ≥ 6 ; −6 ≤ x ≤ 1 ; x ≤ 6 | 축 아래의 한 덩어리예요.
Q x² &lt; 16 means… | x² &lt; 16이면? | −4 &lt; x &lt; 4 ; x &lt; 4 ; x &lt; ±4 ; x &gt; −4 | 음수 쪽도 막혀 있어요.
Q If a &lt; b, then which must be true? | 언제나 맞는 것은? | −a &gt; −b ; a² &lt; b² ; 1/a &lt; 1/b ; −a &lt; −b | 음수를 곱하면 뒤집혀요.
Q x² + 1 &gt; 0 is true for… | 언제 맞을까? | all real x ; x &gt; 0 only ; x &gt; 1 only ; no x | 제곱은 0보다 작지 않아요.
`);
DM('m3', `
E The number of bacteria is N = 200 × 3ᵗ (t in hours). When does N first exceed 10 000? :: 로그로 시간 구하기 :: 3ᵗ &gt; 50 ~ 200으로 나눠요. ;; t &gt; {log 50//log 3} = 3.56 ~ 양쪽에 log를 씌워요. ;; after 3.56 hours (about 3 h 34 min) ~ 0.56 × 60 = 34예요.
E Solve 2^(2x) − 5(2^(x)) + 4 = 0. :: 숨은 이차방정식 :: let u = 2^(x): u² − 5u + 4 = 0 ~ 2^(2x) = (2^(x))²이에요. ;; u = 1 or u = 4 ~ (u − 1)(u − 4)예요. ;; x = 0 or x = 2 ~ u에서 x로 되돌려요.
Q (27)^(1/3) + 4⁰ = … | 값은? | 4 ; 3 ; 9 ; 13 | 3 + 1이에요.
Q ln e⁵ = … | ln e⁵은? | 5 ; e⁵ ; 1 ; 5e | 서로 되돌려요.
Q 2 log 3 + log 2 = … | 하나로 쓰면? | log 18 ; log 12 ; log 8 ; log 11 | log 9 + log 2예요.
Q A quantity halves every 4 years. After 12 years the fraction left is… | 12년 뒤 남는 것은? | 1/8 ; 1/3 ; 1/6 ; 1/12 | 세 번 반이 돼요.
`);
DM('m4', `
E f(x) = 2x³ + ax² − 5x + 6 has factor (x − 1). Find a, then factorise f(x) completely. :: 인수에서 계수 찾기 :: f(1) = 2 + a − 5 + 6 = 0, so a = −3 ~ 인수면 0이에요. ;; 2x³ − 3x² − 5x + 6 = (x − 1)(2x² − x − 6) ~ 나눠서 이차식을 구해요. ;; = (x − 1)(2x + 3)(x − 2) ~ 끝까지 묶어요.
E Express {x² + 1//x − 2} as a polynomial plus a proper fraction and state both asymptotes. :: 나누어 읽기 :: x² + 1 = (x − 2)(x + 2) + 5 ~ 나머지가 5예요. ;; = x + 2 + {5//x − 2} ~ x가 커지면 뒤가 사라져요. ;; asymptotes x = 2 and y = x + 2 ~ 비스듬한 점근선이에요.
Q {x² − 25//x + 5} simplifies to… | 간단히 하면? | x − 5 ; x + 5 ; −5 ; x² − 5 | (x + 5)(x − 5)예요.
Q As x → ∞, {3x + 1//x − 2} approaches… | x가 커지면? | 3 ; ∞ ; 0 ; −1/2 | 가장 높은 차수만 봐요.
Q A cubic divided by a linear factor gives a quotient of degree… | 삼차를 일차로 나눈 몫은 몇 차? | 2 ; 1 ; 3 ; 0 | 차수가 하나 줄어요.
Q {x + 3//3} equals… | 같은 것은? | {x//3} + 1 ; x + 1 ; x ; {x//3} | 위의 두 항을 모두 나눠요.
`);
DM('m13', `
E Show that A(1, 1), B(5, 3) and C(3, 7) form a right-angled triangle, and find its area. :: 기울기로 직각 보이기 :: gradient AB = {2//4} = ½, gradient BC = {4//−2} = −2 ~ 두 기울기를 구해요. ;; ½ × (−2) = −1, so angle B = 90° ~ 곱이 −1이에요. ;; AB = √20, BC = √20, area = ½ × 20 = 10 ~ 직각을 끼는 두 변이에요.
E Find where the line y = x − 1 meets the circle x² + y² = 13. :: 직선과 원 :: x² + (x − 1)² = 13, 2x² − 2x − 12 = 0 ~ 넣고 정리해요. ;; (x − 3)(x + 2) = 0 ~ 2로 나눴어요. ;; (3, 2) and (−2, −3) ~ y도 구해요.
Q The midpoint of (−2, 5) and (4, 1) is… | 중점은? | (1, 3) ; (3, 2) ; (2, 6) ; (−3, 2) | 평균을 내요.
Q The line 2x + 3y = 6 has gradient… | 기울기는? | −2/3 ; 2/3 ; 2 ; −3/2 | y를 혼자 남겨요.
Q Which circle has centre (−1, 4) and radius 3? | 이 원의 식은? | (x + 1)² + (y − 4)² = 9 ; (x − 1)² + (y + 4)² = 9 ; (x + 1)² + (y − 4)² = 3 ; x² + y² = 9 | 부호가 반대, 반지름은 제곱이에요.
Q A radius and a tangent at the same point meet at… | 반지름과 접선이 이루는 각은? | 90° ; 45° ; 60° ; 180° | 언제나 수직이에요.
`);
DM('m5', `
E f(x) = {1//x − 2}, x ≠ 2. Find f⁻¹(x) and state its domain. :: 역함수와 정의역 :: y = {1//x − 2}, so x − 2 = {1//y} ~ x를 혼자 남겨요. ;; f⁻¹(x) = {1//x} + 2 ~ 글자를 바꿔요. ;; x ≠ 0 ~ f가 0을 낼 수 없었으니 역함수에 0을 못 넣어요.
E The graph of y = x² is moved 3 right and 2 down. Write its equation and find where it crosses the x-axis. :: 그래프 옮기기 :: y = (x − 3)² − 2 ~ 오른쪽은 x − 3이에요. ;; (x − 3)² = 2 ~ y = 0을 넣어요. ;; x = 3 ± √2 ~ 꼭짓점의 양쪽에 있어요.
Q f(x) = x² + 1 with domain x ≥ 2 has range… | 치역은? | y ≥ 5 ; y ≥ 1 ; y ≥ 2 ; all y | 2를 넣은 값부터예요.
Q The graph of y = f⁻¹(x) is the reflection of y = f(x) in… | 역함수의 그래프는 어디에 비춘 것? | y = x ; the x-axis ; the y-axis ; y = −x | x와 y가 자리를 바꿔요.
Q ff(3) for f(x) = 2x − 1 is… | ff(3)은? | 9 ; 5 ; 25 ; 10 | f(3) = 5, f(5) = 9예요.
Q A population of 8000 falls by 5% a year. After t years it is… | t년 뒤의 수는? | 8000 × 0.95ᵗ ; 8000 × 0.05ᵗ ; 8000 − 0.05t ; 8000 × 1.05ᵗ | 95%가 남아요.
`);
DM('m15', `
E The cubic y = x³ + ax² + bx crosses the x-axis at 0, 2 and 5. Find a and b. :: 근에서 계수로 :: y = x(x − 2)(x − 5) ~ x³의 계수가 1이에요. ;; = x(x² − 7x + 10) ~ 펼쳐요. ;; a = −7, b = 10 ~ 계수를 견줘요.
E Solve (x + 1)(x − 2)(x − 4) &gt; 0 using a sketch. :: 그래프로 부등식 :: roots −1, 2, 4; positive cubic ~ 먼저 그려요. ;; above the axis between −1 and 2, and to the right of 4 ~ 축보다 위인 곳이에요. ;; −1 &lt; x &lt; 2 or x &gt; 4 ~ 두 덩어리로 써요.
Q How many times can a quartic cross or touch the x-axis at most? | 사차함수는 축과 많아야 몇 번? | 4 ; 3 ; 5 ; 2 | 차수만큼이에요.
Q y = (x − 1)²(x + 2). At x = −2 the graph… | x = −2에서 그래프는? | crosses the axis ; touches the axis ; has a maximum ; has an asymptote | 제곱이 아니에요.
Q The graph of y = f(x) is moved 4 left. Its equation is… | 왼쪽으로 4 옮기면? | y = f(x + 4) ; y = f(x − 4) ; y = f(x) − 4 ; y = 4f(x) | 안쪽은 반대로 움직여요.
`);
DM('m9', `
E From a point 40 m from a tower, the angle of elevation of the top is 32°. Find the height. The observer’s eyes are 1.6 m high. :: 올려다본 각 :: tan 32° = {h//40} ~ 눈높이부터 위까지가 h예요. ;; h = 40 tan 32° = 25.0 m ~ 곱해요. ;; 25.0 + 1.6 = 26.6 m ~ 눈높이를 더해요.
E A ship sails 12 km on a bearing of 060°, then 9 km on a bearing of 150°. Find its distance from the start. :: 방위각 :: the angle between the two paths is 90° ~ 150 − 60 = 90이라 직각으로 꺾었어요. ;; d² = 12² + 9² = 225 ~ 피타고라스예요. ;; d = 15 km ~ 각이 직각이 아니면 코사인법칙이에요.
Q 5π/6 radians is… | 몇 도일까? | 150° ; 120° ; 300° ; 216° | 180을 넣어요.
Q In a right-angled triangle with sin θ = 3/5, cos θ = … | cos θ는? | 4/5 ; 3/4 ; 5/3 ; 2/5 | 3, 4, 5 삼각형이에요.
Q Solve sin x = −0.5 for 0° ≤ x ≤ 360°. | 해는? | 210° and 330° ; 30° and 150° ; −30° only ; 150° and 210° | 높이가 음수인 아래쪽이에요.
Q cos²x + sin²x = … | 언제나 얼마일까? | 1 ; 0 ; 2 ; tan x | 단위원의 피타고라스예요.
`);
DM('m14', `
E The temperature is T = 18 − 6 cos(15t)°, t hours after midnight. Find the maximum, when it occurs, and when T first reaches 21. :: 하루의 온도 :: maximum = 18 + 6 = 24 when cos = −1 ~ 빼는 cos이 가장 작을 때예요. ;; 15t = 180, t = 12 (noon) ~ 안을 180°로 놓아요. ;; cos(15t) = −0.5, 15t = 120, t = 8 (08:00) ~ 처음 만나는 때예요.
Q The equation of a sine wave with amplitude 5 and period 90° is… | 이 물결의 식은? | y = 5 sin 4x ; y = 4 sin 5x ; y = 5 sin 90x ; y = 5 sin(x/4) | 360 ÷ 90이에요.
Q sin 40° = sin … | sin 40°와 같은 것은? | 140° ; 50° ; 220° ; 320° | 180에서 빼요.
Q cos 40° = cos … | cos 40°와 같은 것은? | 320° ; 140° ; 220° ; 50° | 360에서 빼요.
`);
DM('m6', `
E A class of 20 has mean 62. Another class of 30 has mean 70. Find the combined mean. :: 평균을 합치기 :: totals: 20 × 62 = 1240 and 30 × 70 = 2100 ~ 평균끼리 더하면 안 돼요. ;; 3340 ÷ 50 ~ 전체 합 ÷ 전체 수예요. ;; = 66.8 ~ 사람이 많은 쪽에 가까워요.
E Q₁ = 24, Q₃ = 40. Decide whether 66 is an outlier using the 1.5 × IQR rule. :: 이상값 판정 :: IQR = 16, 1.5 × 16 = 24 ~ 상자의 폭이에요. ;; upper limit 40 + 24 = 64 ~ 이보다 크면 이상값이에요. ;; 66 &gt; 64, so it is an outlier ~ 아래쪽은 24 − 24 = 0이에요.
Q One very large value is added to a data set. Which changes most? | 아주 큰 값이 들어오면 가장 많이 바뀌는 것은? | the mean ; the median ; the mode ; the lower quartile | 모든 값을 더하니까요.
Q A box plot shows … of the data inside the box. | 상자 안에는 자료의 얼마가? | 50% ; 25% ; 75% ; 100% | Q₁에서 Q₃까지예요.
Q Mean &gt; median suggests the data is… | 평균이 중앙값보다 크면? | positively skewed ; negatively skewed ; symmetrical ; bimodal | 오른쪽 꼬리가 평균을 끌어요.
Q The variance is 49. The standard deviation is… | 표준편차는? | 7 ; 49 ; 24.5 ; 2401 | 루트를 씌워요.
`);
DM('m7', `
E A team of 4 is chosen from 5 boys and 4 girls. Find the probability of exactly 2 girls. :: 조합으로 확률 :: total: ⁹C₄ = 126 ~ 순서가 없으니 조합이에요. ;; ⁴C₂ × ⁵C₂ = 6 × 10 = 60 ~ 여자 둘, 남자 둘이에요. ;; {60//126} = {10//21} ~ 약분해요.
E In how many ways can the letters of LEVEL be arranged? :: 같은 글자 :: 5! = 120 if all were different ~ 먼저 모두 다르다고 봐요. ;; divide by 2! for L and 2! for E ~ 바꿔도 똑같은 것을 나눠요. ;; 120 ÷ 4 = 30 ~ 답이에요.
Q ⁶C₂ = … | 값은? | 15 ; 30 ; 12 ; 36 | 6 × 5 ÷ 2예요.
Q Choosing a president and a secretary from 8 people can be done in… | 회장과 총무를 뽑는 방법은? | 56 ways ; 28 ways ; 16 ways ; 64 ways | 순서가 있어서 8 × 7이에요.
Q P(A) = 0.6, P(B) = 0.3 and A, B are independent. P(A or B) = … | A 또는 B의 확률은? | 0.72 ; 0.9 ; 0.18 ; 0.78 | 0.9 − 0.18이에요.
Q P(A or B) = 0.8, P(A) = 0.5, P(B) = 0.5. P(A and B) = … | 둘 다의 확률은? | 0.2 ; 0.25 ; 1 ; 0.3 | 두 번 센 만큼이에요.
`);
DM('m10', `
E Find the equation of the normal to y = x² + {2//x} at x = 1. :: 법선까지 :: y = 3; {dy//dx} = 2x − {2//x²} ~ 2x⁻¹을 미분해요. ;; at x = 1 the gradient is 0 ~ 2 − 2 = 0이에요. ;; the tangent is horizontal, so the normal is x = 1 ~ 기울기가 0이면 법선은 세로선이에요.
E The height of a ball is h = 20t − 5t² m. Find its velocity at t = 1 and its greatest height. :: 변화율로 움직임 읽기 :: v = {dh//dt} = 20 − 10t; at t = 1, v = 10 m/s ~ 높이를 미분하면 속도예요. ;; v = 0 when t = 2 ~ 꼭대기에서는 잠깐 멈춰요. ;; h = 40 − 20 = 20 m ~ 다시 넣어요.
Q The derivative of a constant is… | 상수를 미분하면? | 0 ; 1 ; the constant ; undefined | 안 변하니 변화율이 0이에요.
Q y = (x + 1)(x − 3). dy/dx = … | 미분하면? | 2x − 2 ; 1 ; 2x + 2 ; x² − 2 | 먼저 펼쳐요.
Q If dy/dx &gt; 0 for all x, the function is… | 언제나 기울기가 양수면? | always increasing ; always positive ; always decreasing ; constant | 값이 양수라는 뜻은 아니에요.
Q The gradient of y = x³ at x = −2 is… | 기울기는? | 12 ; −12 ; −8 ; 6 | 3 × 4예요.
`);
DM('m11', `
E A cylinder must hold 500 cm³. Find the radius that minimises its surface area. :: 조건으로 글자 줄이기 :: h = {500//πr²}, so S = 2πr² + {1000//r} ~ 부피의 조건으로 h를 없애요. ;; {dS//dr} = 4πr − {1000//r²} = 0, r³ = {250//π} ~ 0으로 놓아요. ;; r = 4.30 cm; {d²S//dr²} &gt; 0, so it is a minimum ~ 확인까지 해요. 이때 높이는 지름과 같아요.
E Find the greatest and least values of y = x³ − 3x + 2 for 0 ≤ x ≤ 3. :: 끝점도 확인 :: 3x² − 3 = 0, x = 1 (−1 is outside) ~ 구간 안의 것만 써요. ;; y(0) = 2, y(1) = 0, y(3) = 20 ~ 끝점과 함께 견줘요. ;; least 0, greatest 20 ~ 최댓값이 끝점에 있어요.
Q At a stationary point the tangent is… | 정류점에서 접선은? | horizontal ; vertical ; undefined ; at 45° | 기울기가 0이에요.
Q dy/dx changes from positive to negative at x = 2. There is a… | 양수에서 음수로 바뀌면? | maximum ; minimum ; point of inflection ; root | 오르다가 내려가요.
Q When d²y/dx² = 0 at a stationary point, you should… | 두 번째 미분도 0이면? | check the sign of dy/dx on both sides ; call it a maximum ; call it an inflection at once ; stop | 정해지지 않은 거예요.
Q Two numbers add to 20. Their product is greatest when they are… | 합이 20인 두 수의 곱이 최대인 때는? | 10 and 10 ; 1 and 19 ; 5 and 15 ; 0 and 20 | 곱은 x(20 − x)예요.
`);
DM('m12', `
E Find the area between y = x² and y = x + 2. :: 두 곡선 사이 :: x² = x + 2, (x − 2)(x + 1) = 0, x = −1, 2 ~ 만나는 곳이 구간이에요. ;; ∫₋₁² (x + 2 − x²) dx ~ 위에서 아래를 빼요. ;; = [{x²//2} + 2x − {x³//3}] = {10//3} + {7//6} = 4.5 ~ 두 끝을 넣어 빼요.
E A car’s velocity is v = 12t − 3t² m/s for 0 ≤ t ≤ 4. Find the distance travelled. :: 속도의 넓이 :: ∫₀⁴ (12t − 3t²) dt ~ 속도를 적분하면 거리예요. ;; = [6t² − t³]₀⁴ ~ 되감아요. ;; = 96 − 64 = 32 m ~ 구간에서 v가 음수가 아니라서 바로 거리예요.
Q ∫₁³ 4 dx = … | 값은? | 8 ; 4 ; 12 ; 0 | 가로 2, 세로 4인 직사각형이에요.
Q ∫ √x dx = … | 적분하면? | ⅔x^(3/2) + c ; ½x^(−1/2) + c ; x^(3/2) + c ; ³⁄₂x^(3/2) + c | 지수에 1을 더하고 나눠요.
Q Swapping the limits of an integral… | 위끝과 아래끝을 바꾸면? | changes its sign ; doubles it ; does nothing ; makes it zero | 거꾸로 빼요.
Q dy/dx = 4x and y = 3 when x = 1. y = … | y는? | 2x² + 1 ; 2x² + 3 ; 4x² − 1 ; 2x² | 3 = 2 + c예요.
`);
DM('m8', `
E A model for ticket sales is S = 500 − 20p (p in £). Data were collected for prices from £5 to £15. Comment on using it for p = £30. :: 범위를 벗어난 예측 :: S = 500 − 600 = −100 ~ 넣어 봐요. ;; sales cannot be negative, and £30 is outside the data range ~ 말이 안 되는 까닭 둘이에요. ;; the model should be used only for £5 ≤ p ≤ £15 ~ 쓸 수 있는 범위를 정해요.
Q Rounding should be done… | 반올림은 언제? | only at the end of the calculation ; at every step ; before starting ; never | 중간에 하면 오차가 쌓여요.
Q Two models fit the data equally well. You should usually choose… | 똑같이 맞는 두 모델이면? | the simpler one ; the longer one ; the newer one ; the one with more letters | 새 자료도 잘 맞히기 쉬워요.
Q Which question could produce biased answers? | 치우친 답을 부르는 질문은? | “Do you agree that this excellent park should be saved?” ; “How often do you visit the park?” ; “How old are you?” ; “Which park is nearest to you?” | 답을 이끄는 말이 있어요.
`);
DM('n1', `
E Find the equation of the tangent to y = {x//x + 1} at x = 1. :: 몫의 법칙으로 접선 :: {dy//dx} = {(x + 1) − x//(x + 1)²} = {1//(x + 1)²} ~ 위가 간단해져요. ;; at x = 1: y = ½, gradient ¼ ~ 둘 다 구해요. ;; y − ½ = ¼(x − 1), or x − 4y + 1 = 0 ~ 정수 계수로 고쳐요.
E Differentiate y = x√(1 + 2x) and find where it is stationary. :: 곱과 연쇄를 함께 :: {dy//dx} = √(1 + 2x) + {x//√(1 + 2x)} ~ 둘째는 연쇄법칙이에요. ;; = {1 + 3x//√(1 + 2x)} ~ 통분해요. ;; x = −{1//3} ~ 분자가 0인 곳이고 x &gt; −½ 안에 있어요.
Q The derivative of 1/(2x + 1) is… | 미분하면? | −2/(2x + 1)² ; −1/(2x + 1)² ; 2/(2x + 1)² ; ln(2x + 1) | (2x + 1)⁻¹이에요.
Q y = f(g(x)). dy/dx = … | 합성함수를 미분하면? | f′(g(x)) × g′(x) ; f′(x) × g′(x) ; f(g′(x)) ; f′(g(x)) | 바깥 × 안쪽이에요.
Q Given f(2) = 3, f′(2) = 4, g(2) = 5, g′(2) = −1, (fg)′(2) = … | 곱의 미분값은? | 17 ; −4 ; 23 ; 11 | 4 × 5 + 3 × (−1)이에요.
`);
DM('n7', `
E Box A has 3 red and 2 blue balls; box B has 1 red and 4 blue. A box is chosen at random, then a ball. Given that it is red, find the probability it came from A. :: 거꾸로 묻기 :: P(A and red) = ½ × {3//5} = 0.3; P(B and red) = ½ × {1//5} = 0.1 ~ 가지를 따라 곱해요. ;; P(red) = 0.4 ~ 빨강이 나오는 길을 더해요. ;; {0.3//0.4} = 0.75 ~ 빨강인 세계 안에서 A의 몫이에요.
Q P(A) = 0.5, P(B | A) = 0.6. P(A and B) = … | 둘 다의 확률은? | 0.3 ; 1.1 ; 0.1 ; 0.83 | 가지를 따라 곱해요.
Q If A and B are mutually exclusive and P(B) &gt; 0, P(A given B) = … | 함께 못 일어나면? | 0 ; P(A) ; 1 ; P(B) | B가 일어났으면 A는 없어요.
Q Two cards are drawn without replacement. P(second is an ace, given the first is an ace) = … | 둘째도 에이스일 확률은? | 3/51 ; 4/52 ; 4/51 ; 3/52 | 에이스도 카드도 하나씩 줄어요.
`);
DM('n2', `
E Find the exact coordinates of the stationary point of y = {ln x//x}. :: 몫과 로그 :: {dy//dx} = {1 − ln x//x²} ~ (1/x)·x − ln x예요. ;; 1 − ln x = 0, x = e ~ 분자가 0이에요. ;; (e, {1//e}) ~ 정확한 값으로 남겨요. 여기가 최대예요.
E Find the gradient of y = sin 2x at x = {π//6}. :: 삼각함수의 기울기 :: {dy//dx} = 2 cos 2x ~ 안쪽의 2를 곱해요. ;; = 2 cos {π//3} ~ 라디안이에요. ;; = 1 ~ cos 60° = ½이에요.
Q The derivative of sin²x is… | 미분하면? | 2 sin x cos x ; 2 sin x ; cos²x ; −2 sin x cos x | 제곱이 바깥이에요.
Q The derivative of x ln x is… | 미분하면? | ln x + 1 ; 1/x ; ln x ; x + ln x | 곱의 법칙이에요.
Q Why must angles be in radians for d/dx(sin x) = cos x? | 라디안이어야 하는 까닭은? | The rule is only true when x is in radians. ; Degrees are not numbers. ; Calculators cannot use degrees. ; cos x is always 1. | 도로 재면 π/180이 붙어요.
`);
DM('n8', `
E A test has 10 questions with 4 choices each. A student guesses all. Find P(at least 3 correct). :: 적어도 셋 :: X ~ B(10, 0.25) ~ 네 조건에 맞아요. ;; P(X ≤ 2) = 0.0563 + 0.1877 + 0.2816 = 0.5256 ~ 0, 1, 2를 더해요. ;; 1 − 0.5256 = 0.474 ~ 1에서 빼요.
E A game costs £2. You win £10 with probability 0.1 and £3 with probability 0.2. Is it fair? :: 공정한 게임 :: E(prize) = 10 × 0.1 + 3 × 0.2 = £1.60 ~ 상금의 평균이에요. ;; expected gain = 1.60 − 2 = −£0.40 ~ 낸 돈을 빼요. ;; it is not fair; a player loses 40p per game on average ~ 여러 번 할 때의 평균이에요.
Q X ~ B(50, 0.2). Var(X) = … | 분산은? | 8 ; 10 ; 2.83 ; 40 | np(1 − p)예요.
Q E(3X + 2) when E(X) = 4 is… | E(3X + 2)는? | 14 ; 12 ; 18 ; 6 | 곱하고 더해요.
Q Var(2X) when Var(X) = 5 is… | Var(2X)는? | 20 ; 10 ; 5 ; 25 | 2²을 곱해요.
`);
DM('n3', `
E Evaluate ∫₀¹ {x//(x² + 1)²} dx. :: 구간까지 바꾸기 :: u = x² + 1, du = 2x dx; x = 0 → 1, x = 1 → 2 ~ 구간도 함께 바꿔요. ;; ½∫₁² u⁻² du = ½[−{1//u}]₁² ~ ½을 앞으로 빼요. ;; = ½(−½ + 1) = ¼ ~ x로 되돌릴 필요가 없어요.
E Find ∫ x√(x + 1) dx. :: 남은 x도 바꾸기 :: u = x + 1, x = u − 1, dx = du ~ 남은 x를 u로 써요. ;; ∫(u^(3/2) − u^(1/2)) du ~ 펼쳐요. ;; {2//5}(x + 1)^(5/2) − {2//3}(x + 1)^(3/2) + c ~ 되돌려요.
Q ∫ (3x + 1)⁴ dx = … | 적분하면? | (3x + 1)⁵/15 + c ; (3x + 1)⁵/5 + c ; 12(3x + 1)³ + c ; (3x + 1)⁵/3 + c | 5와 3으로 모두 나눠요.
Q ∫ e^(4x) dx = … | 적분하면? | ¼e^(4x) + c ; 4e^(4x) + c ; e^(4x) + c ; e^(5x)/5 + c | 4로 나눠요.
Q ∫ 1/(2x + 3) dx = … | 적분하면? | ½ ln|2x + 3| + c ; ln|2x + 3| + c ; 2 ln|2x + 3| + c ; −1/(2x + 3)² + c | 안쪽의 2로 나눠요.
`);
DM('n9', `
E X ~ N(μ, 5²) and P(X &gt; 80) = 0.1056. Find μ. :: 평균을 거꾸로 :: P(Z &gt; z) = 0.1056 gives z = 1.25 ~ 표에서 0.8944를 찾아요. ;; {80 − μ//5} = 1.25 ~ z의 식에 넣어요. ;; μ = 80 − 6.25 = 73.75 ~ 80이 평균보다 위예요.
E Batteries last N(40, 4²) hours. In a box of 200, how many are expected to last less than 36 hours? :: 개수로 답하기 :: z = {36 − 40//4} = −1 ~ 한 걸음 아래예요. ;; P(Z &lt; −1) = 0.1587 ~ 대칭으로 구해요. ;; 200 × 0.1587 ≈ 32 ~ 개수라 정수로 써요.
Q The curve of N(50, 4) compared with N(50, 25) is… | N(50, 4)의 곡선은? | taller and narrower ; shorter and wider ; moved right ; identical | 표준편차가 작아요.
Q P(−1 &lt; Z &lt; 1) is about… | 약 얼마일까? | 0.68 ; 0.95 ; 0.5 ; 0.34 | 한 걸음 안이에요.
Q A z-score of 0 means the value is… | z가 0이면? | equal to the mean ; zero ; impossible ; the maximum | 떨어진 걸음이 없어요.
`);
DM('n4', `
E Evaluate ∫₀¹ x e^(2x) dx. :: 정적분으로 부분적분 :: u = x, dv = e^(2x) dx, v = ½e^(2x) ~ v에 ½이 붙어요. ;; [½x e^(2x)]₀¹ − ½∫₀¹ e^(2x) dx = ½e² − ¼(e² − 1) ~ 앞에도 구간을 넣어요. ;; = ¼(e² + 1) = 2.10 ~ 정확한 값과 어림을 함께 써요.
E Find ∫ x² eˣ dx. :: 두 번 하기 :: x²eˣ − 2∫x eˣ dx ~ 차수가 하나 내려가요. ;; = x²eˣ − 2(x eˣ − eˣ) + c ~ 한 번 더 해요. ;; = eˣ(x² − 2x + 2) + c ~ 미분해서 확인할 수 있어요.
Q In ∫ x sin x dx with u = x, v = … | v는? | −cos x ; cos x ; sin x ; −sin x | sin을 적분해요.
Q Which integral does NOT need parts? | 부분적분이 필요 없는 것은? | ∫ x eˣ² dx (e to the power x²) ; ∫ x eˣ dx ; ∫ ln x dx ; ∫ x cos x dx | 치환으로 돼요.
Q After integration by parts, the new integral should be… | 남은 적분은 어떠해야 할까? | simpler than the first ; harder than the first ; equal to zero ; the same length | 아니면 u를 바꿔 골라요.
`);
DM('n10', `
E A regression line is y = 12.4 + 3.1x (x: years of experience 1–10, y: salary in £1000). Interpret 3.1 and 12.4, and predict for x = 6. :: 뜻을 말로 :: each extra year is linked with about £3100 more salary ~ 단위까지 옮겨요. ;; with no experience the predicted salary is £12 400, but x = 0 is just outside the data ~ 절편은 조심해서 써요. ;; x = 6: 12.4 + 18.6 = £31 000; reliable because it is within the range ~ 믿을 만한 까닭까지예요.
Q r = 0.98 between shoe size and reading age in children is best explained by… | 신발 크기와 읽기 실력의 상관은 왜? | a third variable, age ; bigger feet improve reading ; reading makes feet grow ; an error | 나이가 둘 다 키워요.
Q The regression line of y on x is used to predict… | 무엇을 예측할까? | y from x ; x from y ; r from y ; the mean of x | 방향이 정해져 있어요.
Q All residuals are close to 0. The line… | 잔차가 모두 0에 가까우면? | fits the data well ; has gradient 0 ; is horizontal ; is wrong | 실제와 예측이 비슷해요.
Q If r = 1, the points… | r = 1이면 점들은? | all lie on a line with positive gradient ; form a circle ; have gradient 1 ; are identical | 기울기가 1이라는 뜻은 아니에요.
`);
DM('n5', `
E Use Newton–Raphson with x₀ = 1.5 to estimate √2 to 4 decimal places after two steps. :: 루트를 구하는 기계 :: f(x) = x² − 2, x₁ = x₀ − {x₀² − 2//2x₀} ~ x² = 2의 근이에요. ;; x₁ = 1.5 − {0.25//3} = 1.41667 ~ 벌써 가까워요. ;; x₂ = 1.41667 − {0.006944//2.83333} = 1.41422 = 1.4142 ~ 넷째 자리까지 맞아요.
Q Newton–Raphson usually fails if x₀ is close to… | 실패하기 쉬운 시작점은? | a stationary point ; the root ; zero always ; the y-axis | 접선이 거의 눕혀져 멀리 날아가요.
Q For f(x) = x³ − 5, f′(x) = … | f′(x)는? | 3x² ; 3x² − 5 ; x² ; 3x | 상수는 사라져요.
Q f changes sign between 0 and 1, but f(x) = 1/(x − 0.5). Is there a root? | 부호가 바뀌면 근이 있을까? | No, because f is not continuous there. ; Yes, always. ; Yes, at 0.5. ; Only if f is positive. | 끊어져 있으면 건너뛰어요.
`);
DM('n11', `
E A sample of 100 light bulbs has mean 1210 h; σ = 50 h. Find a 95% and a 99% confidence interval (z = 1.96, 2.576). :: 두 그물 견주기 :: standard error = {50//√100} = 5 ~ √n으로 나눠요. ;; 95%: 1210 ± 9.8 = (1200.2, 1219.8) ~ 1.96 × 5예요. ;; 99%: 1210 ± 12.9 = (1197.1, 1222.9) ~ 더 확실하려면 그물이 넓어야 해요.
Q A 99% confidence interval compared with a 95% one from the same sample is… | 99% 구간은 95%보다? | wider ; narrower ; the same ; centred elsewhere | 더 확실하려면 넓혀야 해요.
Q A sample of 25 has standard error 4. σ = … | σ는? | 20 ; 100 ; 0.8 ; 16 | 4 × √25예요.
Q In a school with 60% girls, a stratified sample of 50 should contain… | 층화 표본의 여학생은? | 30 girls ; 25 girls ; 60 girls ; 20 girls | 비율을 그대로 옮겨요.
Q By the central limit theorem, the sample mean for large n is approximately… | 표본이 크면 표본평균의 분포는? | normal ; uniform ; binomial ; skewed like the data | 원래 모양과 상관없어요.
`);
DM('n6', `
E Use the trapezium rule with 4 strips for ∫₁³ {1//x} dx, and compare with ln 3. :: 진짜 값과 견주기 :: h = 0.5; y: 1, 0.6667, 0.5, 0.4, 0.3333 ~ 다섯 개예요. ;; {0.5//2}[1.3333 + 2(1.5667)] = 1.1167 ~ 양 끝 한 번, 가운데 두 번이에요. ;; ln 3 = 1.0986, error 1.6%; an overestimate because the curve is convex ~ 까닭을 그림으로 대요.
Q 5 strips from x = 2 to x = 4 have width… | 한 조각의 폭은? | 0.4 ; 0.5 ; 2 ; 0.2 | 2 ÷ 5예요.
Q The y-values in the middle are multiplied by 2 because… | 가운데를 두 번 세는 까닭은? | each belongs to two trapezia ; they are larger ; h is halved ; the curve is symmetrical | 이웃한 두 사다리꼴의 변이에요.
Q Estimates with 2, 4 and 8 strips are 5.20, 5.05 and 5.01. The true value is probably about… | 진짜 값은 얼마쯤일까? | 5.00 ; 5.20 ; 5.10 ; 4.50 | 차이가 4분의 1쯤씩 줄어요.
`);
DM('n12', `
E Historically 30% of customers buy dessert. After a new menu, 11 of 20 buy dessert. Test at the 5% level for an increase. P(X ≤ 10) = 0.9829 for B(20, 0.3). :: 다섯 단계 답안 :: H₀: p = 0.3, H₁: p &gt; 0.3; X ~ B(20, 0.3) ~ 가설과 분포부터예요. ;; P(X ≥ 11) = 1 − 0.9829 = 0.0171 ~ 11을 포함한 오른쪽 꼬리예요. ;; 0.0171 &lt; 0.05, so reject H₀; there is evidence that a higher proportion now buys dessert ~ 상황의 말로 맺어요.
Q In a two-tailed test at 5%, each tail has… | 양측검정이면 한쪽 꼬리는? | 2.5% ; 5% ; 10% ; 1% | 반씩 나눠요.
Q The null hypothesis usually states that… | 귀무가설은 보통? | nothing has changed ; something has increased ; the sample is wrong ; the test is significant | 바뀐 것이 없다예요.
Q Lowering the significance level from 5% to 1% makes a Type I error… | 유의수준을 낮추면 제1종 오류는? | less likely ; more likely ; impossible ; certain | 대신 놓치기 쉬워져요.
`);

;(window.IEN_GOT = window.IEN_GOT || {}).d3 = 'b0b4e2a5';

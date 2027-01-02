/* 모의고사에서 같은 유형이 일찍 되풀이되던 Further Maths를 채우는 큰 문제(10~12점). 형식은 ten1.js와 같다 */
{
const { F, n, s3, fr, c, sg, S, e, P, H, mt, add } = TK, V3 = v => `${mt(...v.map(x => [x]))}`, dt = (y, x) => F('d' + y, 'd' + x), d2 = (y, x) => F('d²' + y, `d${x}²`), dot = (a, b) => a.reduce((t, x, i) => t + x * b[i], 0), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], pl = (v, k) => `${[['x', v[0]], ['y', v[1]], ['z', v[2]]].filter(x => x[1]).map(([s, a], i) => i ? sg(a, s) : c(a, s)).join('')} = ${n(k)}`, xp = (m, x = 'x') => m === 1 ? x : `${x}${S(m)}`;
add({
hx75: r => { const [m, k] = r.p([[-1, 2], [1, 3], [-2, 1], [2, 3], [1, -3], [-1, -2]]), A = r.p([1, 2, 3]), B = r.p([-2, -1, 1, 2]), a = 1 - m - k, b = m * k; return H('fm', '치환으로 상수 계수로 바꾸기', `x²${d2('y', 'x')}${sg(a, 'x' + dt('y', 'x'))}${sg(b, 'y')} = 0 for x > 0, with y = ${n(A + B)} and ${dt('y', 'x')} = ${n(m * A + k * B)} when x = 1.`, '계수에 x가 들어 있어서 보조방정식을 바로 쓸 수 없어요. x = eᵗ로 바꿔요.',
  P('x26', `Given that x = e${S('t')}, show that x${dt('y', 'x')} = ${dt('y', 't')} and x²${d2('y', 'x')} = ${d2('y', 't')} − ${dt('y', 't')}.`, '두 식을 보이세요.', ['연쇄법칙', `${dt('y', 't')} = ${dt('y', 'x')} × ${dt('x', 't')} = x${dt('y', 'x')}`], ['한 번 더 미분', `${d2('y', 't')} = x${dt('y', 'x')} + x²${d2('y', 'x')}`], ['정리', `x²${d2('y', 'x')} = ${d2('y', 't')} − ${dt('y', 't')}`]),
  P('x26', `Hence show that ${d2('y', 't')}${sg(a - 1, dt('y', 't'))}${sg(b, 'y')} = 0.`, 't에 대한 식으로 바꾸세요.', ['대입', `${d2('y', 't')} − ${dt('y', 't')}${sg(a, dt('y', 't'))}${sg(b, 'y')} = 0`], ['같은 항끼리', `The coefficient of ${dt('y', 't')} is ${n(a)} − 1 = ${n(a - 1)}.`]),
  P('x26', 'Find y in terms of x.', 'y를 x로 나타내세요.', ['근', `m = ${n(m)} or m = ${n(k)}`], ['t로', `y = Ae${S(c(m, 't'))} + Be${S(c(k, 't'))}`], ['x로', `y = A${xp(m)} + B${xp(k)}`]),
  P('x26', 'Find the solution that satisfies the conditions.', '조건에 맞는 해는?', ['첫 조건', `A + B = ${n(A + B)}`], ['둘째 조건', `${c(m, 'A')}${sg(k, 'B')} = ${n(m * A + k * B)}`], ['답', `y = ${c(A, xp(m))}${sg(B, xp(k))}`])); },
hx76: r => { const p = r.p([1, 2]), q = r.p([2, 3, 4].filter(x => x !== p)), L = q * r.p([1, 2, 3]), K = p * p + q * q, B = -p * L / q; return H('fm', '움직임을 보고 방정식을 거꾸로 찾기', `A quantity y settles down to the value ${L} as x becomes large. The general solution of its second-order differential equation is y = e${S(c(-p, 'x'))}(A cos ${q}x + B sin ${q}x) + ${L}.`, '해를 먼저 알려 주고 방정식을 찾게 하는 문제예요.',
  P('x26', 'Write down the roots of the auxiliary equation, and find the auxiliary equation.', '보조방정식의 근과 식은?', ['근', `m = −${p} ± ${q}i`], ['식', `m² + ${2 * p}m + ${K} = 0`]),
  P('x26', `Hence find the differential equation in the form ${d2('y', 'x')} + b${dt('y', 'x')} + cy = f.`, '미분방정식을 쓰세요.', ['상수항', `The particular integral y = ${L} gives ${K} × ${L} = ${K * L}.`], ['답', `${d2('y', 'x')} + ${2 * p}${dt('y', 'x')} + ${K}y = ${K * L}`]),
  P('x26', `Given that y = 0 and ${dt('y', 'x')} = 0 when x = 0, find A and B.`, 'A와 B를 구하세요.', ['y = 0', `A + ${L} = 0, so A = −${L}`], ['미분해서 0을 넣음', `−${p === 1 ? '' : p}A + ${q}B = 0`], ['B', `B = ${n(B)}`], ['해', `y = ${L} − e${S(c(-p, 'x'))}(${L} cos ${q}x + ${n(-B)} sin ${q}x)`]),
  P('x26', `Find the first positive value of x at which y = ${L}, to 3 significant figures.`, `처음으로 y = ${L}이 되는 x는?`, ['조건', `${L} cos ${q}x + ${n(-B)} sin ${q}x = 0`], ['tan으로', `tan ${q}x = −${fr(q, p)}`], ['답', `x = ${s3((Math.PI - Math.atan(q / p)) / q)}`])); },
hx77: r => { const k = r.p([1, 2, 3]), m = r.p([1, 2, 3, 4]), C = k + m, kx = k === 1 ? 'x' : k + 'x'; return H('fm', '뒤집어서 푸는 1계 미분방정식', `${dt('y', 'x')} + ${F('y', 'x')} = ${kx}y² for x > 0, with y = ${m === 1 ? 1 : F(1, m)} when x = 1.`, 'y²이 있어서 그대로는 적분인자를 못 써요. z = 1/y로 바꿔요.',
  P('x12', `Use the substitution z = ${F(1, 'y')} to show that ${dt('z', 'x')} − ${F('z', 'x')} = −${kx}.`, '식을 바꾸세요.', ['미분', `${dt('z', 'x')} = −${F(1, 'y²')}${dt('y', 'x')}`], ['−y²으로 나눔', `−${F(1, 'y²')}${dt('y', 'x')} − ${F(1, 'xy')} = −${kx}`], ['정리', `${dt('z', 'x')} − ${F('z', 'x')} = −${kx}`]),
  P('x12', 'Find the integrating factor.', '적분인자는?', ['식', `e${S('∫ −1/x dx')} = e${S('−ln x')}`], ['답', F(1, 'x')]),
  P('x12', 'Find z in terms of x.', 'z를 구하세요.', ['곱의 미분', `${F('d', 'dx')}(${F('z', 'x')}) = −${k}`], ['적분', `${F('z', 'x')} = −${kx} + c`], ['z', `z = cx − ${k === 1 ? '' : k}x²`]),
  P('x12', 'Find y in terms of x.', 'y를 구하세요.', ['상수', `z = ${m} when x = 1, so c = ${C}`], ['답', `y = ${F(1, `x(${C} − ${kx})`)}`]),
  P('x12', 'State what happens to y as x increases from 1.', 'x가 1에서 커지면 y는 어떻게 되나요?', ['끝없이 커짐', `y becomes infinitely large as x approaches ${fr(C, k)}.`])); },
hx78: r => { const k = r.p([1, 2, 3, 4]), m = r.p([1, 2, 3]), kk = k === 1 ? '' : k; return H('fm', 'y = vx로 변수 가르기', `${dt('y', 'x')} = ${F(`${kk}x² + y²`, 'xy')} for x ≥ 1, with y = ${m} when x = 1.`, 'x와 y가 섞여 바로 가를 수 없어요. y = vx로 바꿔요.',
  P('x12', `Given that y = vx, show that x${dt('v', 'x')} = ${F(k, 'v')}.`, '식을 보이세요.', ['곱의 미분', `${dt('y', 'x')} = v + x${dt('v', 'x')}`], ['오른쪽', `${F(`${kk}x² + v²x²`, 'vx²')} = ${F(`${k} + v²`, 'v')}`], ['빼기', `x${dt('v', 'x')} = ${F(`${k} + v²`, 'v')} − v = ${F(k, 'v')}`]),
  P('x12', 'Separate the variables and find y² in terms of x and a constant.', '변수를 갈라 y²을 구하세요.', ['가르기', `∫ v dv = ∫ ${F(k, 'x')} dx`], ['적분', `${F('v²', 2)} = ${kk === '' ? '' : k + ' '}ln x + c`], ['y로', `y² = x²(${2 * k} ln x + C)`]),
  P('x12', 'Find y in terms of x.', 'y를 구하세요.', ['상수', `${m * m} = 0 + C, so C = ${m * m}`], ['양수를 고름', `y = x√(${2 * k} ln x + ${m * m}), because y > 0 when x = 1.`]),
  P('x12', 'Find the exact value of y when x = e.', 'x = e일 때 정확한 값은?', ['답', `y = e√${2 * k + m * m}`.replace(/√(4|9|16|25)$/, (_, q) => String(Math.sqrt(+q))).replace(/^y = e(\d)$/, 'y = $1e')]),
  P('x12', 'Find the gradient of the curve at x = 1, and describe how y ÷ x changes as x increases.', 'x = 1에서의 기울기와, y ÷ x의 변화를 쓰세요.', ['기울기', `${F(`${k} + ${m * m}`, m)} = ${fr(k + m * m, m)}`], ['변화', 'y ÷ x = v increases without limit, but slowly, because of ln x.'])); },
hx79: r => { const [w, ko] = r.k([['The number of fish in a lake', '호수의 물고기 수'], ['The number of seals on an island', '섬에 사는 물개의 수'], ['The number of people who have an app', '앱을 쓰는 사람의 수'], ['The area covered by a plant', '식물이 덮은 넓이']]), K = r.p([600, 800, 1000, 1200]), N = r.p([4, 9, 19]), g = r.p([.2, .4, .5]); return H('fm', '한계가 있는 증가의 식을 직접 풀기', `${w}, P, satisfies ${dt('P', 't')} = ${g}P(1 − ${F('P', K)}), where t is in years. P = ${K / (N + 1)} when t = 0.`, `${ko}예요. 결과를 외우지 않고 처음부터 풀어요.`,
  P('x16', `Separate the variables and write ${F(K, `P(${K} − P)`)} in partial fractions.`, '변수를 가르고 부분분수로 나누세요.', ['가르기', `∫ ${F(K, `P(${K} − P)`)} dP = ∫ ${g} dt`], ['꼴', `${F(K, `P(${K} − P)`)} = ${F('A', 'P')} + ${F('B', `${K} − P`)}`], ['답', `A = 1 and B = 1`]),
  P('x16', `Hence show that ln(${F('P', `${K} − P`)}) = ${g}t − ln ${N}.`, '식을 보이세요.', ['적분', `ln P − ln(${K} − P) = ${g}t + c`], ['부호', `The integral of ${F(1, `${K} − P`)} is −ln(${K} − P).`], ['상수', `When t = 0, ${F('P', `${K} − P`)} = ${F(1, N)}, so c = −ln ${N}.`]),
  P('x16', 'Find P in terms of t.', 'P를 t로 나타내세요.', ['지수로', `${F('P', `${K} − P`)} = ${F(1, N)}e${S(g + 't')}`], ['뒤집음', `${F(`${K} − P`, 'P')} = ${N}e${S(`−${g}t`)}`], ['답', `P = ${F(K, `1 + ${N}e${S(`−${g}t`)}`)}`]),
  P('x16', 'Find when P is growing fastest, and the rate of growth then.', '가장 빨리 느는 때와 그 빠르기는?', ['언제', `When P = ${K / 2}, the half-way value.`], ['시각', `${N}e${S(`−${g}t`)} = 1, so t = ${s3(Math.log(N) / g)} years`], ['빠르기', `${g} × ${K / 2} × ${F(1, 2)} = ${n(g * K / 4)} per year`])); },
hx80: r => { const [w, ko, u] = r.k([['Two metal blocks', '맞닿은 두 금속 덩어리의 온도', '°C'], ['Two rooms with an open door between them', '문이 열린 두 방의 온도', '°C'], ['Two water tanks joined by a pipe', '관으로 이은 두 물탱크의 수위', 'cm']]), k = r.p([.05, .1, .2]), d = r.p([20, 30, 40]), m = r.p([30, 35, 40]), x0 = m + d / 2, y0 = m - d / 2, h = d / r.p([4, 5, 10]), nm = u === 'cm' ? ['depths', 'depth'] : ['temperatures', 'temperature']; return H('fm', '더하고 빼서 푸는 연립 미분방정식', `${w} have ${nm[0]} x and y (in ${u}) after t minutes, where ${dt('x', 't')} = −${k}(x − y) and ${dt('y', 't')} = ${k}(x − y). At t = 0, x = ${x0} and y = ${y0}.`, `${ko}예요. 두 식을 더한 것과 뺀 것이 훨씬 쉬워요.`,
  P('x16', 'Show that x + y is constant, and find its value.', 'x + y가 일정함을 보이고 값을 구하세요.', ['더함', `${dt('x', 't')} + ${dt('y', 't')} = 0`], ['값', `x + y = ${x0} + ${y0} = ${2 * m}`]),
  P('x16', `Let D = x − y. Show that ${dt('D', 't')} = −${n(2 * k)}D, and solve this equation.`, 'D의 방정식을 세우고 푸세요.', ['뺌', `${dt('D', 't')} = −${k}D − ${k}D = −${n(2 * k)}D`], ['꼴', `D = Ae${S(`−${n(2 * k)}t`)}`], ['처음 값', `A = ${x0} − ${y0} = ${d}`]),
  P('x16', 'Hence find x and y in terms of t.', 'x와 y를 t로 나타내세요.', ['두 식', `2x = ${2 * m} + D and 2y = ${2 * m} − D`], ['x', `x = ${m} + ${d / 2}e${S(`−${n(2 * k)}t`)}`], ['y', `y = ${m} − ${d / 2}e${S(`−${n(2 * k)}t`)}`]),
  P('x16', `Find when the difference has fallen to ${n(h)} ${u}.`, `차이가 ${n(h)}이 되는 때는?`, ['식', `e${S(`−${n(2 * k)}t`)} = ${n(h / d)}`], ['답', `t = ${s3(Math.log(d / h) / 2 / k)} minutes`]),
  P('x16', 'State the long-term values, and one thing that the model ignores.', '오래 지난 뒤의 값과, 모델이 빠뜨린 것 하나는?', ['오래 지난 뒤', `Both approach ${m} ${u}.`], ['빠뜨린 것', u === 'cm' ? 'Water may leak or evaporate, so the total may not stay constant.' : 'Heat may be lost to the surroundings, so the total may not stay constant.'])); },
hx81: r => { const a = r.p([2, 3, 4, 5]), D = a * a - a + 1, q = 'e' + S('iθ'), Q = 'e' + S('−iθ'); return H('fm', '복소수로 끝없는 합 구하기', `C = 1 + ${F('cos θ', a)} + ${F('cos 2θ', a * a)} + ${F('cos 3θ', a ** 3)} + … and S = ${F('sin θ', a)} + ${F('sin 2θ', a * a)} + ${F('sin 3θ', a ** 3)} + …`, 'cos의 합과 sin의 합을 하나로 묶으면 등비급수가 돼요.',
  P('x13', 'Show that C + iS is a geometric series, and explain why it converges.', '등비급수임을 보이고, 모이는 까닭을 쓰세요.', ['묶음', `C + iS = 1 + ${F(q, a)} + ${F('e' + S('2iθ'), a * a)} + …`], ['공비', `The common ratio is ${F(q, a)}.`], ['모이는 까닭', `Its modulus is ${F(1, a)}, which is less than 1.`]),
  P('x13', `Hence show that C + iS = ${F(a, `${a} − ${q}`)}.`, '합을 구하세요.', ['공식', `${F(1, `1 − ${F(q, a)}`)}`], ['정리', `Multiply top and bottom by ${a}.`]),
  P('x13', `Show that C = ${F(`${a}(${a} − cos θ)`, `${a * a + 1} − ${2 * a} cos θ`)}, and find a similar expression for S.`, 'C를 보이고 S도 구하세요.', ['켤레를 곱함', `Multiply top and bottom by ${a} − ${Q}.`], ['분모', `${a * a} − ${a}(${q} + ${Q}) + 1 = ${a * a + 1} − ${2 * a} cos θ`], ['분자의 실수부', `${a}(${a} − cos θ)`], ['S', F(`${a} sin θ`, `${a * a + 1} − ${2 * a} cos θ`)]),
  P('x13', `Find the exact values of C and S when θ = ${F('π', 3)}.`, 'θ = π/3일 때 정확한 값은?', ['C', `${F(`${a} × ${n(a - .5)}`, D)} = ${fr(a * (2 * a - 1), 2 * D)}`], ['S', fr(a, 2 * D).replace(/<i>(\d+)<\/i>/, (_, x) => `<i>${x === '1' ? '' : x}√3</i>`)])); },
hx82: r => { const s = r.p([0, 1]), T = s ? 'sin' : 'cos', u = s ? 's' : 'c', al = s ? F('π', 5) : F('π', 10), be = s ? F('2π', 5) : F('3π', 10), lo = `${F('5 − √5', 8)}`, hi = `${F('5 + √5', 8)}`; return H('fm', s ? 'sin 36°의 정확한 값 찾기' : 'cos 18°의 정확한 값 찾기', `Write c = cos θ and s = sin θ.`, '드무아브르로 다항식을 만들고, 그 근에서 정확한 값을 꺼내요.',
  P('x13', `Use de Moivre’s theorem to show that ${T} 5θ = 16${u}⁵ − 20${u}³ + 5${u}.`, '5배각 공식을 보이세요.', ['정리', 'cos 5θ + i sin 5θ = (c + is)⁵'], [s ? '허수부' : '실수부', s ? 'sin 5θ = 5c⁴s − 10c²s³ + s⁵' : 'cos 5θ = c⁵ − 10c³s² + 5cs⁴'], ['바꿔 넣음', s ? 'Use c² = 1 − s².' : 'Use s² = 1 − c².'], ['정리', s ? '5s(1 − 2s² + s⁴) − 10s³(1 − s²) + s⁵ = 16s⁵ − 20s³ + 5s' : 'c⁵ − 10c³(1 − c²) + 5c(1 − 2c² + c⁴) = 16c⁵ − 20c³ + 5c']),
  P('x13', `Explain why x = ${T} ${al} and x = ${T} ${be} both satisfy 16x⁴ − 20x² + 5 = 0.`, '두 값이 이 방정식을 만족하는 까닭은?', ['5배각이 0', `${T} 5θ = 0 when θ = ${al} and when θ = ${be}.`], ['나누기', `${T} θ ≠ 0 at these angles, so we can divide by ${u}.`]),
  P('x13', `Solve the equation for x², and hence find ${T}² ${al} and ${T}² ${be}.`, 'x²을 풀고 어느 값인지 정하세요.', ['근의 공식', `x² = ${F('20 ± √80', 32)} = ${F('5 ± √5', 8)}`], ['어느 쪽인지', s ? `sin ${al} < sin ${be}` : `cos ${al} > cos ${be}`], ['답', `${T}² ${al} = ${s ? lo : hi} and ${T}² ${be} = ${s ? hi : lo}`]),
  P('x13', `Hence show that ${T} ${al} × ${T} ${be} = ${F('√5', 4)}.`, '곱을 보이세요.', ['제곱의 곱', `${F('(5 + √5)(5 − √5)', 64)} = ${F(20, 64)} = ${F(5, 16)}`], ['양의 제곱근', `Both values are positive, so the product is ${F('√5', 4)}.`])); },
hx83: r => { const N = r.p([5, 6, 8, 9, 10]), g = x => { let a = x, b = N; while (b) [a, b] = [b, a % b]; return a; }, h = Math.sin(Math.PI / N); return H('fm', '1의 거듭제곱근과 정다각형', `ω = e${S(`2πi/${N}`)}.`, `1의 ${N}제곱근이 원 위에 만드는 정${N}각형이에요.`,
  P('x13', `Show that ω is a root of z${S(N)} = 1, and write down all the roots in terms of ω.`, '근임을 보이고 모든 근을 쓰세요.', ['확인', `ω${S(N)} = e${S('2πi')} = 1`], ['모든 근', `1, ω, ω², …, ω${S(N - 1)}`]),
  P('x13', `Show that 1 + ω + ω² + … + ω${S(N - 1)} = 0.`, '합이 0임을 보이세요.', ['등비급수', F(`1 − ω${S(N)}`, '1 − ω')], ['결론', 'The top is 0 and the bottom is not 0.']),
  P('x13', `The roots are the vertices of a regular polygon. Show that each side has length 2 sin ${F('π', N)}, and find it to 3 significant figures.`, '한 변의 길이를 보이세요.', ['변', 'The length of a side is |1 − ω|.'], ['이등변삼각형', `The triangle with vertices 0, 1 and ω has two sides of length 1 and angle ${F('2π', N)}. Halve it.`], ['답', `2 sin ${F('π', N)} = ${s3(2 * h)}`]),
  P('x13', 'Find the area of the polygon, to 3 significant figures.', '정다각형의 넓이는?', ['삼각형으로 나눔', `${N} × ${F(1, 2)} sin ${F('2π', N)}`], ['답', s3(N / 2 * Math.sin(2 * Math.PI / N))]),
  P('x13', `By writing z${S(N)} − 1 as a product, show that (1 − ω)(1 − ω²)…(1 − ω${S(N - 1)}) = ${N}.`, `곱이 ${N}임을 보이세요.`, ['인수분해', `z${S(N)} − 1 = (z − 1)(z − ω)…(z − ω${S(N - 1)}), so (z − ω)…(z − ω${S(N - 1)}) = 1 + z + … + z${S(N - 1)}`], ['z = 1', `Put z = 1. The right-hand side is ${N}.`])); },
hx84: r => { const [a, b] = r.p([[5, 3], [6, 4], [8, 6], [10, 4], [7, 2]]); return H('fm', '타원의 접선이 만드는 가장 작은 삼각형', `The ellipse E has equation ${F('x²', a * a)} + ${F('y²', b * b)} = 1. P is the point (${a} cos θ, ${b} sin θ), where 0 < θ < ${F('π', 2)}.`, '접선이 두 축과 만드는 삼각형의 넓이를 θ로 나타내요.',
  P('x14', 'Find the gradient of the tangent at P in terms of θ.', 'P에서 접선의 기울기는?', ['각각 미분', `${dt('x', 'θ')} = −${a} sin θ and ${dt('y', 'θ')} = ${b} cos θ`], ['나눔', `−${F(`${b} cos θ`, `${a} sin θ`)}`]),
  P('x14', `Show that the tangent is ${b}x cos θ + ${a}y sin θ = ${a * b}.`, '접선의 식을 보이세요.', ['식', `y − ${b} sin θ = −${F(`${b} cos θ`, `${a} sin θ`)}(x − ${a} cos θ)`], ['정리', `${b}x cos θ + ${a}y sin θ = ${a * b}(cos²θ + sin²θ) = ${a * b}`]),
  P('x14', 'The tangent meets the axes at A and B. Find their coordinates.', '축과 만나는 두 점은?', ['A', `(${F(a, 'cos θ')}, 0)`], ['B', `(0, ${F(b, 'sin θ')})`]),
  P('x14', `Show that the area of triangle OAB is ${F(a * b, 'sin 2θ')}.`, '삼각형의 넓이를 보이세요.', ['넓이', F(a * b, '2 sin θ cos θ')], ['배각 공식', '2 sin θ cos θ = sin 2θ']),
  P('x14', 'Find the least area and the coordinates of P when it occurs.', '가장 작은 넓이와 그때의 P는?', ['언제', `sin 2θ is greatest, 1, when θ = ${F('π', 4)}.`], ['넓이', `${a * b}`], ['P', `(${F(a + '√2', 2)}, ${F(b + '√2', 2)})`.replace(/<span class="fr"><i>(\d+)√2<\/i><i>2<\/i><\/span>/g, (m, x) => +x % 2 ? m : `${+x === 2 ? '' : +x / 2}√2`)])); },
hx85: r => { const k = r.p([2, 3, 4, 5]), t0 = r.p([2, 3]); return H('fm', '직각쌍곡선의 접선과 법선', `The rectangular hyperbola H has equation xy = ${k * k}. P is the point (${k}t, ${F(k, 't')}), where t > 0.`, 'xy가 일정한 곡선이에요. 접선이 만드는 삼각형의 넓이가 늘 같아요.',
  P('x14', 'Find the gradient of H at P in terms of t.', 'P에서 기울기는?', ['미분', `${dt('x', 't')} = ${k} and ${dt('y', 't')} = −${F(k, 't²')}`], ['답', `−${F(1, 't²')}`]),
  P('x14', `Show that the tangent at P is x + t²y = ${2 * k}t.`, '접선의 식을 보이세요.', ['식', `y − ${F(k, 't')} = −${F(1, 't²')}(x − ${k}t)`], ['정리', `t²y − ${k}t = −x + ${k}t`]),
  P('x14', 'The tangent meets the axes at A and B. Show that P is the midpoint of AB, and that the area of triangle OAB does not depend on t.', 'P가 중점이고, 넓이가 t와 상관없음을 보이세요.', ['두 점', `A(${2 * k}t, 0) and B(0, ${F(2 * k, 't')})`], ['중점', `(${k}t, ${F(k, 't')}), which is P`], ['넓이', `${F(1, 2)} × ${2 * k}t × ${F(2 * k, 't')} = ${2 * k * k}`]),
  P('x14', `The normal at P meets H again at the point with parameter q. Show that q = −${F(1, 't³')}.`, '법선이 다시 만나는 점의 q를 보이세요.', ['법선의 기울기', 't²'], ['현의 기울기', `${F(`${F(k, 'q')} − ${F(k, 't')}`, `${k}q − ${k}t`)} = −${F(1, 'qt')}`], ['같다고 놓음', `−${F(1, 'qt')} = t², so q = −${F(1, 't³')}`]),
  P('x14', `Find the coordinates of this point when t = ${t0}.`, `t = ${t0}일 때 그 점은?`, ['답', `(${fr(-k, t0 ** 3)}, −${k * t0 ** 3})`])); },
hx86: r => { const m = r.p([1, 2, 3]), t0 = r.p([2, 3, 4]), w = [1, 2, 2], q = r.p([[2, 1, -2], [2, -2, 1], [-2, -1, 2]]).map(x => x * m), a = [r(1, 5), r(0, 4), r(4, 9)], u = [r(1, 3), r(-1, 2), r(0, 1)], b = a.map((x, i) => x + q[i] - t0 * w[i]), v = u.map((x, i) => x + w[i]), D = 3 * m, lim = D + r.p([-1, 1]), [nm, ko] = r.k([['drones', '드론'], ['aircraft', '비행기'], ['submarines', '잠수함']]); return H('fm', '두 물체가 가장 가까워지는 때', `Two ${nm} move with constant velocity. After t minutes their position vectors, in km, are r${'<sub>A</sub>'} = ${V3(a)} + t${V3(u)} and r${'<sub>B</sub>'} = ${V3(b)} + t${V3(v)}.`, `두 ${ko}의 위치예요. 길이 만나는지와, 같은 때에 가까운지는 다른 이야기예요.`,
  P('x15', 'Find the vector from A to B at time t.', 't일 때 A에서 B로 가는 벡터는?', ['뺌', 'r<sub>B</sub> − r<sub>A</sub>'], ['답', `${V3(q.map((x, i) => x - t0 * w[i]))} + t${V3(w)}`]),
  P('x15', `Show that the square of the distance between them is 9t² − ${18 * t0}t + ${9 * t0 * t0 + D * D}.`, '거리의 제곱을 보이세요.', ['제곱해서 더함', `(${n(q[0] - t0)} + t)² + (${n(q[1] - 2 * t0)} + 2t)² + (${n(q[2] - 2 * t0)} + 2t)²`], ['t의 계수', `2(${n(q[0] - t0)}) + 4(${n(q[1] - 2 * t0)}) + 4(${n(q[2] - 2 * t0)}) = −${18 * t0}`], ['상수', `${9 * t0 * t0 + D * D}`]),
  P('x15', 'Find when they are closest, and the distance between them then.', '가장 가까운 때와 그 거리는?', ['완전제곱', `9(t − ${t0})² + ${D * D}`], ['시각', `t = ${t0}`], ['거리', `${D} km`]),
  P('x15', 'Show that the vector from A to B is perpendicular to their relative velocity at this time.', '그때 두 벡터가 수직임을 보이세요.', ['벡터', `At t = ${t0} the vector is ${V3(q)}.`], ['내적', `${V3(q)} · ${V3(w)} = 0`]),
  P('x15', `A rule says that they must always be more than ${lim} km apart. Is the rule kept?`, '규칙을 지켰나요?', ['판단', lim < D ? `Yes. The least distance is ${D} km, which is more than ${lim} km.` : `No. The least distance is ${D} km, which is less than ${lim} km.`])); },
hx87: r => { const [d, g] = r.p([[[1, 2, 2], [2, 1, 0]], [[1, 0, 1], [0, 1, 2]], [[2, 1, 1], [1, 1, 0]], [[1, 1, 2], [1, 0, 1]]]), A = [r(0, 4), r(-2, 3), r(0, 3)], Q = A.map((x, i) => x + g[i]), N = cross(d, g), k = dot(N, A), f = r.p([[1, 1, 1], [2, 0, 1], [0, 1, 1], [1, -1, 2], [1, 2, 0]].filter(x => Math.abs(dot(x, N)) > 0)), la = r.p([2, 3]), X = A.map((x, i) => x + d[i]), R = X.map((x, i) => x - la * f[i]), fn = dot(f, N), nn = dot(N, N), ff = dot(f, f); return H('fm', '직선과 점을 담는 평면', `The line l has equation r = ${V3(A)} + s${V3(d)}. The plane Π contains l and the point Q(${Q.map(x => n(x)).join(', ')}).`, '직선 하나와 점 하나면 평면이 하나로 정해져요.',
  P('x20', 'Find a vector that is perpendicular to Π.', 'Π에 수직인 벡터는?', ['평면 위의 두 벡터', `${V3(d)} and ${V3(g)}`], ['외적', `${V3(d)} × ${V3(g)}`], ['답', V3(N)]),
  P('x20', 'Find the Cartesian equation of Π.', 'Π의 식은?', ['점을 넣음', `The constant is ${n(k)}.`], ['답', pl(N, k)]),
  P('x20', `The line m passes through R(${R.map(x => n(x)).join(', ')}) in the direction of ${V3(f)}. Find where m meets Π.`, 'm과 Π가 만나는 점은?', ['좌표를 넣음', `${n(dot(R, N))}${sg(fn, 'λ')} = ${n(k)}`], ['λ', `λ = ${la}`], ['점', `(${X.map(x => n(x)).join(', ')})`]),
  P('x20', 'Find the angle between m and Π, to 1 decimal place.', 'm과 Π가 이루는 각은?', ['내적', `|${n(fn)}| ÷ (√${ff} × √${nn})`], ['sin으로', `sin φ = ${n(Math.abs(fn) / Math.sqrt(ff * nn), 4)}`], ['답', `φ = ${(Math.asin(Math.abs(fn) / Math.sqrt(ff * nn)) * 180 / Math.PI).toFixed(1)}°`]),
  P('x20', 'State what it would mean if the direction of m were perpendicular to your vector.', '내적이 0이면 무슨 뜻인가요?', ['뜻', 'm would be parallel to Π, so it would never meet Π or would lie in it.'])); },
hx88: r => { const a = r.p([2, 3, 4, 5]), b = r.p([2, 3, 4]); return H('fm', '끝없는 구간을 안전하게 다루기', `I = ∫<sub>1</sub><sup>∞</sup> ${F(a, `x(x + ${a})`)} dx and J = ∫<sub>0</sub><sup>${b * b}</sup> ${F(1, '√x')} dx.`, '끝이 없는 구간과, 끝에서 커지는 함수예요.',
  P('x11', `Express ${F(a, `x(x + ${a})`)} in partial fractions.`, '부분분수로 나누세요.', ['꼴', `${F('A', 'x')} + ${F('B', `x + ${a}`)}`], ['답', `${F(1, 'x')} − ${F(1, `x + ${a}`)}`]),
  P('x11', `Show that ∫<sub>1</sub><sup>N</sup> ${F(a, `x(x + ${a})`)} dx = ln(${F('N', `N + ${a}`)}) + ln ${a + 1}.`, 'N까지 적분하세요.', ['적분', `[ln x − ln(x + ${a})]`], ['위끝', `ln(${F('N', `N + ${a}`)})`], ['아래끝', `−(ln 1 − ln ${a + 1}) = ln ${a + 1}`]),
  P('x11', 'Hence find the exact value of I.', 'I의 정확한 값은?', ['극한', `${F('N', `N + ${a}`)} = ${F(1, `1 + ${a}/N`)} → 1 as N → ∞`], ['답', `I = ln ${a + 1}`]),
  P('x11', `A student writes I = ∫<sub>1</sub><sup>∞</sup> ${F(1, 'x')} dx − ∫<sub>1</sub><sup>∞</sup> ${F(1, `x + ${a}`)} dx. Explain why this is not valid.`, '이렇게 나누면 안 되는 까닭은?', ['까닭', 'Both integrals diverge, so “infinity minus infinity” has no meaning.']),
  P('x11', 'Explain why J is an improper integral, and find its value.', 'J가 이상적분인 까닭과 값은?', ['까닭', `${F(1, '√x')} is not defined at x = 0.`], ['극한으로 씀', `lim<sub>h→0</sub> [2√x]<sub>h</sub><sup>${b * b}</sup>`], ['답', `J = ${2 * b}`])); },
hx89: r => { const m = r.p([1, 2, 3]), k = m + 1, xm = xp(m); return H('fm', '0에서 끝없이 내려가는 로그의 적분', `I = ∫<sub>0</sub><sup>1</sup> ${xm} ln x dx.`, 'x가 0에 가까워지면 ln x가 끝없이 작아져요. 그래도 넓이는 정해져요.',
  P('x11', `Use L’Hôpital’s rule to show that x${S(k)} ln x → 0 as x → 0.`, '극한을 보이세요.', ['분수로', `x${S(k)} ln x = ${F('ln x', `x${S(-k)}`)}`], ['위아래를 미분', F('1/x', `−${k}x${S(-k - 1)}`)], ['정리', `−${F(`x${S(k)}`, k)} → 0`]),
  P('x11', `Explain why I is improper, and find ∫<sub>h</sub><sup>1</sup> ${xm} ln x dx in terms of h.`, '이상적분인 까닭을 쓰고, h부터 1까지 적분하세요.', ['까닭', 'ln x is not defined at x = 0.'], ['부분적분', `[${F(`x${S(k)}`, k)} ln x] − ∫ ${F(xm, k)} dx`], ['답', `−${F(`h${S(k)}`, k)} ln h − ${F(1, k * k)} + ${F(`h${S(k)}`, k * k)}`]),
  P('x11', 'Hence find the exact value of I.', 'I의 정확한 값은?', ['앞의 극한을 씀', `Both terms in h tend to 0.`], ['답', `I = −${F(1, k * k)}`]),
  P('x11', `Find ∫<sub>0</sub><sup>1</sup> ${xm}(ln x)² dx.`, '이어서 이 적분을 구하세요.', ['부분적분', `[${F(`x${S(k)}`, k)}(ln x)²] − ${k === 2 ? '' : F(2, k)}∫ ${xm} ln x dx`], ['첫 항', 'The bracket is 0 at both ends (in the limit).'], ['답', fr(2, k ** 3)])); },
hx90: r => { const [p, q, t] = r.p([[5, 4, 3], [5, 3, 2], [13, 12, 5]]), g = Math.sqrt(p * p - q * q), a = g * r.p([1, 2, 3]), s = p + q, d = p - q; return H('fm', 'T-공식으로 최댓값 찾기', `y = ${F(`${a} sin θ`, `${p} + ${q} cos θ`)}, where −π < θ < π, and t = tan ${F('θ', 2)}.`, '삼각함수의 분수를 t의 분수로 바꾸면 미분이 쉬워져요.',
  P('x10', `Show that y = ${F(`${2 * a}t`, `${s} + ${d === 1 ? '' : d}t²`)}.`, 'y를 t로 나타내세요.', ['공식', `sin θ = ${F('2t', '1 + t²')} and cos θ = ${F('1 − t²', '1 + t²')}`], ['분모', `${F(`${p}(1 + t²) + ${q}(1 − t²)`, '1 + t²')} = ${F(`${s} + ${d === 1 ? '' : d}t²`, '1 + t²')}`], ['나눔', 'The factors of 1 + t² cancel.']),
  P('x10', `Find ${dt('y', 't')}, and hence find the greatest value of y.`, '미분해서 y의 최댓값을 찾으세요.', ['몫의 미분', `${F(`${2 * a}(${s} − ${d === 1 ? '' : d}t²)`, `(${s} + ${d === 1 ? '' : d}t²)²`)}`], ['0', `t² = ${s / d}, so t = ±${t}`], ['최대', `t = ${t} gives y = ${a / g}`], ['확인', `y is negative when t < 0, and y → 0 as t → ∞.`]),
  P('x10', 'Find the exact value of cos θ when y is greatest.', '그때 cos θ의 정확한 값은?', ['대입', F(`1 − ${t * t}`, `1 + ${t * t}`)], ['답', fr(1 - t * t, 1 + t * t)]),
  P('x10', `State the range of y, and the number of solutions of y = ${n(a / g + .5)}.`, 'y의 범위와, 이 방정식의 해의 수는?', ['범위', `−${a / g} ≤ y ≤ ${a / g}, because y changes sign when θ does.`], ['해의 수', `None. ${n(a / g + .5)} is outside the range.`])); },
hx91: r => { const [x, y, a] = r.p([[3, 4, 5], [6, 8, 10], [5, 12, 13]]), w = r.p([2, 3, 4]), [nm, ko] = r.k([['A mass on a spring', '용수철에 매단 추'], ['A floating buoy', '물에 떠서 오르내리는 부표'], ['A point on a vibrating machine', '떨리는 기계의 한 점']]); return H('fm', '두 순간의 속력으로 단진동 알아내기', `${nm} moves with simple harmonic motion about O. Its speed is ${w * y} cm s⁻¹ when it is ${x} cm from O, and ${w * x} cm s⁻¹ when it is ${y} cm from O.`, `${ko}이에요. 진폭도 주기도 안 알려 줬어요.`,
  P('x19', 'Write down two equations in the amplitude a and the angular frequency ω.', 'a와 ω에 대한 두 식을 쓰세요.', ['식', `${w * y}² = ω²(a² − ${x * x})`], ['식', `${w * x}² = ω²(a² − ${y * y})`]),
  P('x19', 'Solve them to find ω and a.', 'ω와 a를 구하세요.', ['빼서 a를 없앰', `${w * w * (y * y - x * x)} = ${y * y - x * x}ω²`], ['ω', `ω = ${w}`], ['대입', `a² = ${y * y} + ${x * x} = ${a * a}`], ['a', `a = ${a} cm`]),
  P('x19', 'Find the period and the greatest acceleration.', '주기와 가장 큰 가속도는?', ['주기', `${F('2π', w)} = ${s3(2 * Math.PI / w)} s`], ['가속도', `ω²a = ${w * w * a} cm s⁻²`]),
  P('x19', `Find the time taken to move from O to the point ${x} cm from O.`, `O에서 ${x} cm까지 가는 시간은?`, ['식', `${x} = ${a} sin ${w}t`], ['답', `t = ${s3(Math.asin(x / a) / w)} s`]),
  P('x19', 'How far from O is it when its speed is half of the greatest speed?', '속력이 최대의 절반일 때 O에서 얼마나 떨어져 있나요?', ['식', `${F('a²', 4)} = a² − x²`], ['답', `x = ${F('√3', 2)} × ${a} = ${s3(a * Math.sqrt(3) / 2)} cm`])); },
hx103: r => { const [w, ko] = r.k([['A parcel of food is taken from a freezer and left in a room that is slowly warming', '냉동실에서 꺼낸 음식'], ['A metal bar is left in a workshop that is slowly warming', '작업장에 둔 금속 막대'], ['A bottle of water is left in a car that is slowly warming', '차 안에 둔 물병']]), k = r.p([.1, .2, .5]), B = r.p([1, 2]), A = r.p([10, 15, 20]), T0 = r.p([0, -5, 5]), c0 = A - B / k, C = T0 - c0, t = r.p([5, 10]); return H('fm', '둘레의 온도도 함께 바뀔 때', `${w}. After t minutes its temperature T °C satisfies ${dt('T', 't')} = ${k}(R − T), where the temperature of the surroundings is R = ${A} + ${B === 1 ? '' : B}t. At t = 0, T = ${n(T0)}.`, `${ko}이 데워져요. 둘레의 온도가 가만히 있지 않아요.`,
  P('x12', 'Write the equation in a form that needs an integrating factor, and find this factor.', '적분인자를 쓰는 꼴로 바꾸고 적분인자를 구하세요.', ['꼴', `${dt('T', 't')} + ${k}T = ${n(k * A)} + ${n(k * B)}t`], ['적분인자', `e${S(k + 't')}`]),
  P('x12', 'Find the general solution.', '일반해는?', ['곱의 미분', `${F('d', 'dt')}(Te${S(k + 't')}) = (${n(k * A)} + ${n(k * B)}t)e${S(k + 't')}`], ['부분적분', 'Integrate the term in t by parts.'], ['한쪽 정리', `Te${S(k + 't')} = (${n(c0)} + ${B === 1 ? '' : B}t)e${S(k + 't')} + C`], ['답', `T = ${n(c0)} + ${B === 1 ? '' : B}t + Ce${S(`−${k}t`)}`]),
  P('x12', 'Find the particular solution.', '조건에 맞는 해는?', ['상수', `C = ${n(T0)} − ${c0 < 0 ? `(${n(c0)})` : n(c0)} = ${n(C)}`], ['답', `T = ${n(c0)} + ${B === 1 ? '' : B}t${sg(C)}e${S(`−${k}t`)}`]),
  P('x12', `Find T when t = ${t}.`, `t = ${t}일 때 T는?`, ['답', `${s3(c0 + B * t + C * Math.exp(-k * t))} °C`]),
  P('x12', 'Find the difference R − T after a long time, and explain what it means.', '오래 지나면 R − T는 얼마이고 무슨 뜻인가요?', ['값', `${n(A)} − ${c0 < 0 ? `(${n(c0)})` : n(c0)} = ${n(B / k)} °C`], ['뜻', `It never reaches the temperature of the surroundings. It stays about ${n(B / k)} °C behind.`])); },
hx104: r => { const m = r.p([1, 2, 3]), el = r.p([1, 0]), f = el ? m : 4 * m, d = el ? 4 * m : m, ec = el ? F(1, 2) : '2', a2 = 4 * m * m, b2 = el ? 3 * m * m : 12 * m * m, mm = x => x === 1 ? '' : x; return H('fm', '초점과 준선으로 곡선 만들기', `The point P(x, y) moves so that its distance from the point S(${f}, 0) is always ${el ? 'half' : 'twice'} its distance from the line x = ${d}.`, '이차곡선의 정의에서 바로 식을 만들어요.',
  P('x14', 'Write down an equation in x and y for this condition.', '조건을 식으로 쓰세요.', ['S까지', `√((x − ${f})² + y²)`], ['준선까지', `|x − ${d}|, so √((x − ${f})² + y²) = ${ec}|x − ${d}|`]),
  P('x14', `Show that the locus of P is ${F('x²', a2)} ${el ? '+' : '−'} ${F('y²', b2)} = 1.`, '자취의 식을 보이세요.', ['제곱', el ? `4(x − ${f})² + 4y² = (x − ${d})²` : `(x − ${f})² + y² = 4(x − ${d})²`], ['x의 일차항이 지워짐', el ? `3x² + 4y² = ${d * d - 4 * f * f}` : `3x² − y² = ${f * f - 4 * d * d}`], ['나눔', `Divide by ${el ? d * d - 4 * f * f : f * f - 4 * d * d}.`]),
  P('x14', 'Name the curve, and state its eccentricity and its other focus.', '곡선의 이름, 이심률, 다른 초점은?', ['이름', el ? 'ellipse' : 'hyperbola'], ['이심률', `e = ${ec}`], ['다른 초점', `(−${f}, 0)`]),
  P('x14', el ? 'Find the greatest value of y, and state the length of the longer axis.' : 'Find the equations of the asymptotes, and the coordinates of the vertices.', el ? 'y의 최댓값과 긴 축의 길이는?' : '점근선의 식과 꼭짓점은?', el ? ['y의 최댓값', `${mm(m)}√3`] : ['점근선', 'y = ±√3 x'], el ? ['긴 축', `2 × ${2 * m} = ${4 * m}`] : ['꼭짓점', `(±${2 * m}, 0)`]),
  P('x14', 'What would the curve be if the two distances were equal?', '두 거리가 같다면 어떤 곡선인가요?', ['답', 'A parabola, because e = 1.'])); },
hx105: r => { const [u, v, w] = r.p([[[1, 2, 0], [0, 1, 3], [2, 0]], [[2, 1, 1], [1, 0, 2], [1, 3]], [[1, 1, 2], [3, 0, 1], [0, 2]], [[2, 0, 1], [1, 3, 0], [1, 1]]]), N = cross(u, v), pr = N[0] * w[0] + N[1] * w[1], A = [r(0, 3), r(-1, 2), r(0, 2)], ad = (p, q) => p.map((x, i) => x + q[i]), P2 = x => `(${x.map(z => typeof z === 'number' ? n(z) : z).join(', ')})`, vol = r.p([2, 3, 4]), k1 = (6 * vol - pr) / N[2], k2 = (-6 * vol - pr) / N[2]; return H('fm', '부피로 모르는 좌표 찾기', `The points are A${P2(A)}, B${P2(ad(A, u))}, C${P2(ad(A, v))} and D(${n(A[0] + w[0])}, ${n(A[1] + w[1])}, ${A[2] === 0 ? 'k' : `${A[2]} + k`}), where k is a constant.`, '세 벡터가 만드는 상자의 부피를 k로 나타내요.',
  P('x15', 'Find the vectors AB, AC and AD.', '세 벡터를 구하세요.', ['AB와 AC', `${V3(u)} and ${V3(v)}`], ['AD', mt([n(w[0])], [n(w[1])], ['k'])]),
  P('x15', 'Find AB × AC, and the exact area of triangle ABC.', 'AB × AC와 삼각형 ABC의 넓이는?', ['외적', V3(N)], ['넓이', `${F(1, 2)}√${dot(N, N)}`]),
  P('x15', 'Find (AB × AC) · AD in terms of k.', '이 값을 k로 나타내세요.', ['곱해서 더함', `${n(N[0])} × ${n(w[0])} + ${N[1] < 0 ? `(${n(N[1])})` : N[1]} × ${n(w[1])}${sg(N[2], 'k')}`], ['답', `${pr ? n(pr) : ''}${pr ? sg(N[2], 'k') : c(N[2], 'k')}`]),
  P('x15', 'Find the value of k for which the four points lie in one plane.', '네 점이 한 평면에 있는 k는?', ['까닭', 'The volume must be 0.'], ['답', `k = ${fr(-pr, N[2])}`]),
  P('x15', `Find the two values of k for which the tetrahedron ABCD has volume ${vol}.`, `사면체의 부피가 ${vol}인 k는?`, ['부피', `${F(1, 6)}|${pr ? n(pr) : ''}${pr ? sg(N[2], 'k') : c(N[2], 'k')}| = ${vol}`], ['두 경우', `= ±${6 * vol}`], ['답', `k = ${fr(6 * vol - pr, N[2])} or k = ${fr(-6 * vol - pr, N[2])}`])); },
hx93: r => { const a = r.p([3, 4, 5]), A = r.p([1, 2]), B = r(1, a - 1), b = (1 - a) * B, f = k => A * a ** k + B, AA = A === 1 ? '' : A + ' × ', Nn = r.p([5000, 20000, 100000]), k0 = Math.floor(Math.log((Nn - B) / A) / Math.log(a)) + 1; return H('fm', '점화식의 일반항을 귀납법으로', `A sequence is defined by u₁ = ${f(1)} and u${'<sub>n+1</sub>'} = ${a}u${'<sub>n</sub>'} − ${-b}.`, '앞의 항으로 다음 항을 만드는 수열이에요.',
  P('x1', 'Find u₂ and u₃.', 'u₂와 u₃을 구하세요.', ['u₂', `${a} × ${f(1)} − ${-b} = ${f(2)}`], ['u₃', `${a} × ${f(2)} − ${-b} = ${f(3)}`]),
  P('x1', `Prove by induction that u${'<sub>n</sub>'} = ${AA}${a}ⁿ + ${B} for all positive integers n.`, '귀납법으로 증명하세요.', ['n = 1', `${AA}${a} + ${B} = ${f(1)}, so it is true for n = 1.`], ['가정', `Assume u${'<sub>k</sub>'} = ${AA}${a}ᵏ + ${B}.`], ['다음 항', `u${'<sub>k+1</sub>'} = ${a}(${AA}${a}ᵏ + ${B}) − ${-b}`], ['정리', `= ${AA}${a}ᵏ⁺¹ + ${a * B} − ${-b} = ${AA}${a}ᵏ⁺¹ + ${B}`], ['결론', 'True for n = 1, and true for k implies true for k + 1, so it is true for all positive integers n.']),
  P('x1', `Show that every term leaves remainder ${B} when it is divided by ${a}.`, `${a}로 나눈 나머지가 늘 ${B}임을 보이세요.`, [`${a}의 배수로 묶음`, `u${'<sub>n</sub>'} = ${a}(${AA}${a}ⁿ⁻¹) + ${B}`], ['결론', `${AA}${a}ⁿ⁻¹ is an integer and ${B} < ${a}, so the remainder is ${B}.`]),
  P('x1', `Find the first term that is greater than ${TK.k3(Nn)}.`, '처음으로 이 수보다 커지는 항은?', ['로그', `n > ${n(Math.log((Nn - B) / A) / Math.log(a))}`], ['답', `u${`<sub>${k0}</sub>`} = ${TK.k3(f(k0))}`])); },
hx94: r => { const [h, q, l] = r.p([[5, 3, 4], [5, 4, 3], [13, 5, 12], [10, 6, 8]]), a = h - q, b = h + q; return H('fm', '직각으로 보이는 점들의 자취', `The complex number z satisfies arg(z − ${b}) − arg(z − ${a}) = ${F('π', 2)}.`, '두 점을 직각으로 바라보는 자리들이에요.',
  P('x18', `The points A and B represent ${a} and ${b}. Explain why the locus of z is part of a circle.`, '원의 일부인 까닭은?', ['각의 뜻', `The angle between the lines from A and from B to z is ${F('π', 2)}.`], ['원의 성질', 'The angle in a semicircle is a right angle, so AB is a diameter.']),
  P('x18', 'Find the centre and radius, and write down the Cartesian equation of the locus.', '중심, 반지름, 식은?', ['중심과 반지름', `centre ${h}, radius ${q}`], ['식', `(x − ${h})² + y² = ${q * q}`], ['어느 쪽', 'y > 0 only, because the difference of the arguments is positive only above the real axis.']),
  P('x18', 'Find the area enclosed by the locus and the real axis.', '자취와 실수축이 둘러싼 넓이는?', ['답', `${F(1, 2)}π × ${q}² = ${n(q * q / 2)}π`]),
  P('x18', 'Find the greatest value of arg z on the locus, to 3 significant figures.', 'arg z의 최댓값은?', ['접선', 'It occurs when the line from O is a tangent to the circle.'], ['답', `sin α = ${fr(q, h)}, so α = ${s3(Math.asin(q / h))} radians`]),
  P('x18', 'Find the complex number at which this occurs.', '그때의 복소수는?', ['|z|', `√(${h}² − ${q}²) = ${l}`], ['cos과 sin', `cos α = ${fr(l, h)} and sin α = ${fr(q, h)}`], ['답', `z = ${fr(l * l, h)} + ${fr(l * q, h)}i`])); },
hx95: r => { const [a, b, g, d] = r.p([[2, 1, 5, 3], [3, 2, 4, 3], [3, 1, 5, 2], [4, 3, 5, 4]]), X = [[r(1, 3), r(-1, 2)], [r(-2, 1), r(1, 3)]], M = [[a, b], [g, d]], mul = (A, B) => A.map(z => B[0].map((_, j) => z.reduce((t, x, i) => t + x * B[i][j], 0))), Nn = mul(X, M), Y = mul(M, X); if (JSON.stringify(Nn) === JSON.stringify(Y)) X[0][1] += 1; const N2 = mul(X, M), Y2 = mul(M, X); return H('fm', '행렬은 곱하는 쪽이 중요해요', `M = ${mt(['k', b], [g, d])} and N = ${mt(...N2)}.`, '역행렬을 왼쪽에 곱할지 오른쪽에 곱할지 정해야 해요.',
  P('x3', 'Find the value of k for which M has no inverse.', 'M의 역행렬이 없는 k는?', ['행렬식', `${d}k − ${b * g} = 0`], ['답', `k = ${fr(b * g, d)}`]),
  P('x3', `Given that k = ${a}, find M⁻¹.`, 'M⁻¹을 구하세요.', ['행렬식', `${a} × ${d} − ${b} × ${g} = 1`], ['답', mt([d, -b], [-g, a])]),
  P('x3', 'The matrix X satisfies XM = N. Show clearly how to find X, and find it.', 'X를 구하는 과정을 보이세요.', ['오른쪽에 곱함', 'XMM⁻¹ = NM⁻¹'], ['까닭', 'M is on the right of X, so M⁻¹ must also be on the right.'], ['곱셈', `X = ${mt(...N2)}${mt([d, -b], [-g, a])}`], ['답', mt(...X)]),
  P('x3', 'Show that MX is not equal to N, and state what this shows.', 'MX가 N과 다름을 보이고 뜻을 쓰세요.', ['계산', `MX = ${mt(...Y2)}`], ['뜻', 'Matrix multiplication is not commutative.']),
  P('x3', 'Write down det X, using your value of det N.', 'det N으로 det X를 구하세요.', ['답', `det X = det N ÷ det M = ${n(N2[0][0] * N2[1][1] - N2[0][1] * N2[1][0])}`])); },
hx96: r => { const [a, b, h, p, q] = r.p([[3, 4, 5, 1, 2], [4, 3, 5, 1, 3], [5, 12, 13, 2, 3], [8, 6, 10, 1, 3], [6, 8, 10, 1, 2]]); return H('fm', '한 행렬 속에 숨은 두 변환', `M = ${mt([a, b], [b, -a])}. M represents a reflection in a line through the origin, combined with an enlargement with centre the origin.`, '반사와 확대가 함께 들어 있는 행렬이에요. 둘로 갈라요.',
  P('x4', 'Find det M and explain what its size and sign tell you.', 'det M의 크기와 부호가 뜻하는 것은?', ['값', `−${a * a} − ${b * b} = −${h * h}`], ['뜻', `Areas are multiplied by ${h * h}, and the shape is turned over.`]),
  P('x4', 'Find M², and explain the result.', 'M²을 구하고 설명하세요.', ['계산', `M² = ${mt([h * h, 0], [0, h * h])}`], ['까닭', 'Two reflections in the same line cancel, so only the two enlargements remain.']),
  P('x4', 'Write down the scale factor of the enlargement and the matrix Q of the reflection.', '배율과 반사 행렬 Q는?', ['배율', `${h}`], ['Q', `${F(1, h)}${mt([a, b], [b, -a])}`]),
  P('x4', 'Points on the mirror line do not move under Q. Use this to find the equation of the mirror line.', '거울선의 식을 찾으세요.', ['조건', `${a}x + ${b}y = ${h}x`], ['정리', `${b}y = ${h - a}x`], ['답', `y = ${fr(p, q)}x`]),
  P('x4', 'Write down M⁻¹ and M⁴.', 'M⁻¹과 M⁴은?', ['M⁻¹', `${F(1, h * h)}M`], ['M⁴', `${TK.k3(h ** 4)}I`])); },
hx97: r => { const p = r.p([1, 2, 3]), q = r.p([4, 5, 6]), t = r.p([1, 2, 3]), A = 2 * q - p * p, B = q * q - 2 * p * t, Pq = -A, Qq = B, pp = p === 1 ? '' : p; return H('fm', '근의 제곱을 근으로 갖는 방정식', `The equation x³ + ${pp}x² + ${q}x + ${t} = 0 has roots α, β and γ.`, '근을 구하지 않고, 근의 제곱에 대한 방정식을 만들어요.',
  P('x5', 'By substituting x = √w, find a cubic equation with roots α², β² and γ².', '근이 α², β², γ²인 방정식을 만드세요.', ['대입', `w√w + ${pp}w + ${q}√w + ${t} = 0`], ['√w를 한쪽으로', `√w(w + ${q}) = −(${pp}w + ${t})`], ['제곱', `w(w + ${q})² = (${pp}w + ${t})²`], ['답', `w³${sg(A, 'w²')}${sg(B, 'w')} − ${t * t} = 0`]),
  P('x5', 'Write down the values of α² + β² + γ² and α²β² + β²γ² + γ²α².', '두 값을 바로 쓰세요.', ['합', n(Pq)], ['둘씩의 곱', n(Qq)]),
  P('x5', 'Explain what the first value tells you about the roots α, β and γ.', '첫 값이 근에 대해 알려 주는 것은?', ['뜻', Pq < 0 ? 'The sum of three squares is negative, so the roots are not all real.' : 'The sum of squares is not negative, so this value alone does not decide whether the roots are real.']),
  P('x5', 'Find α⁴ + β⁴ + γ⁴.', '네제곱의 합은?', ['식', '(Σα²)² − 2Σα²β²'], ['답', `${Pq * Pq} − 2(${n(Qq)}) = ${n(Pq * Pq - 2 * Qq)}`]),
  P('x5', 'Find (α² + 1)(β² + 1)(γ² + 1).', '곱의 값은?', ['펼침', 'α²β²γ² + Σα²β² + Σα² + 1'], ['답', `${t * t}${sg(Qq)}${sg(Pq)} + 1 = ${n(t * t + Qq + Pq + 1)}`])); },
hx98: r => { const k = r.p([2, 4, 6, 8]), h = k / 2, er = r.p([.01, .001]); let N = 1; while (h / ((N + 1) * (N + 2)) >= er) N++; const hh = h === 1 ? '' : h, br = (a, b) => F(1, `${a}(${b})`); return H('fm', '세 수의 곱이 분모인 급수', `u${'<sub>r</sub>'} = ${F(k, 'r(r + 1)(r + 2)')}.`, '차의 꼴로 바꾸면 이웃한 항이 지워져요.',
  P('x6', `Show that u${'<sub>r</sub>'} = ${hh}[${br('r', 'r + 1')} − ${br('(r + 1)', 'r + 2')}].`, '차의 꼴임을 보이세요.', ['통분', `${F('(r + 2) − r', 'r(r + 1)(r + 2)')}`], ['정리', `= ${F(2, 'r(r + 1)(r + 2)')}, and ${h} × 2 = ${k}`]),
  P('x6', 'Hence find the sum of the first n terms.', '첫 n개의 합은?', ['첫 항들', `${hh}[(${F(1, 2)} − ${F(1, 6)}) + (${F(1, 6)} − ${F(1, 12)}) + …]`], ['마지막 항', `${br('n', 'n + 1')} − ${br('(n + 1)', 'n + 2')}`], ['지워지는 것', `Only the first and the last parts remain.`], ['답', `S${'<sub>n</sub>'} = ${hh}[${F(1, 2)} − ${br('(n + 1)', 'n + 2')}]`]),
  P('x6', 'State the sum to infinity.', '끝없이 더하면?', ['답', fr(h, 2)]),
  P('x6', 'Find the sum of the terms from r = n + 1 to r = 2n.', 'n + 1번째부터 2n번째까지의 합은?', ['방법', `S${'<sub>2n</sub>'} − S${'<sub>n</sub>'}`], ['2n을 넣음', `S${'<sub>2n</sub>'} = ${hh}[${F(1, 2)} − ${br('(2n + 1)', '2n + 2')}]`], ['답', `${hh}[${br('(n + 1)', 'n + 2')} − ${br('(2n + 1)', '2n + 2')}]`]),
  P('x6', `Find the least n for which S${'<sub>n</sub>'} is within ${er} of the sum to infinity.`, `끝없는 합과의 차이가 ${er}보다 작은 가장 작은 n은?`, ['식', `${F(h, '(n + 1)(n + 2)')} < ${er}`], ['답', `n = ${N}`])); },
hx99: r => { const k = r.p([1, 2, 3]), a = r.p([1, 2, 3]), b = r.p([1, 2, 4]), y2 = k * a, y3 = (k + 1) * b, y4 = (k + 2) * y2, X = r.p([.1, .2]), v = a + b * X + y2 * X ** 2 / 2 + y3 * X ** 3 / 6 + y4 * X ** 4 / 24, yk = k === 1 ? 'y' : k + 'y', K = x => x === 1 ? '' : x; return H('fm', '못 푸는 미분방정식을 급수로', `${d2('y', 'x')} = x${dt('y', 'x')} + ${yk}, with y = ${a} and ${dt('y', 'x')} = ${b} when x = 0.`, '해를 식으로 못 구해도, 0 근처의 모양은 급수로 알 수 있어요.',
  P('x22', `Find the value of ${d2('y', 'x')} when x = 0.`, 'x = 0일 때 두 번 미분한 값은?', ['답', `0 × ${b} + ${K(k)}${k === 1 ? '' : ' × '}${a} = ${y2}`]),
  P('x22', 'Differentiate the equation twice, and find the values of the third and fourth derivatives when x = 0.', '식을 두 번 더 미분하고 값을 구하세요.', ['한 번 미분', `y‴ = xy″ + ${k + 1}y′`], ['y‴(0)', `${k + 1} × ${b} = ${y3}`], ['한 번 더', `y⁗ = xy‴ + ${k + 2}y″`], ['y⁗(0)', `${k + 2} × ${y2} = ${y4}`]),
  P('x22', 'Find the Maclaurin series of y up to and including the term in x⁴.', 'x⁴까지의 급수는?', ['꼴', `y = ${a} + ${b}x + ${F(y2, '2!')}x² + ${F(y3, '3!')}x³ + ${F(y4, '4!')}x⁴`], ['x²과 x³', `coefficients ${fr(y2, 2)} and ${fr(y3, 6)}`], ['x⁴', `coefficient ${fr(y4, 24)}`]),
  P('x22', `Estimate y when x = ${X}, to 4 decimal places.`, `x = ${X}일 때 y는?`, ['대입', `${a} + ${n(b * X)} + ${n(y2 * X * X / 2, 5)} + …`], ['답', v.toFixed(4)]),
  P('x22', 'Explain why the same series may give a poor estimate when x = 2.', 'x = 2에서는 왜 믿기 어려운가요?', ['까닭', 'The terms that were left out contain higher powers of x, which are large when x is not close to 0.'])); },
hx100: r => { const [a, b, q, u, v, lu, lv] = r.p([[6, 5, 7, [1, 2], [1, 3], `${F(1, 2)} ln 3`, `${F(1, 2)} ln 2`], [10, 11, 13, [1, 2], [3, 5], `${F(1, 2)} ln 3`, 'ln 2'], [15, 14, 18, [1, 3], [3, 5], `${F(1, 2)} ln 2`, 'ln 2']]); return H('fm', 'tanh로 된 방정식', `${a} sech² x + ${b} tanh x = ${q}.`, 'sech²을 tanh로 바꾸면 이차방정식이 돼요.',
  P('x7', 'Use cosh² x − sinh² x = 1 to show that sech² x = 1 − tanh² x.', '항등식을 보이세요.', ['나눔', 'Divide every term by cosh² x.'], ['답', '1 − tanh² x = sech² x']),
  P('x7', `Show that ${a} tanh² x − ${b} tanh x + ${q - a} = 0.`, '이차방정식을 만드세요.', ['대입', `${a}(1 − tanh² x) + ${b} tanh x = ${q}`], ['정리', `${a} tanh² x − ${b} tanh x + ${q - a} = 0`]),
  P('x7', 'Find the two values of tanh x.', 'tanh x의 두 값은?', ['인수분해', `(${u[1]}T − ${u[0]})(${v[1]}T − ${v[0]}) = 0`], ['답', `tanh x = ${F(...u)} or ${F(...v)}`]),
  P('x23', `Show that artanh k = ${F(1, 2)} ln(${F('1 + k', '1 − k')}) for |k| < 1.`, '역함수의 로그 식을 보이세요.', ['정의', `k = ${F('e' + S('2x') + ' − 1', 'e' + S('2x') + ' + 1')}`], ['정리', `e${S('2x')}(1 − k) = 1 + k`], ['로그', `2x = ln(${F('1 + k', '1 − k')})`]),
  P('x23', 'Hence find the exact solutions.', '정확한 해는?', ['첫 해', `x = ${lu}`], ['둘째 해', `x = ${lv}`])); },
hx101: r => { const a = r.p([2, 4, 6, 8]), q = a * a; return H('fm', '원의 넓이로 확인하는 치환적분', `I = ∫<sub>0</sub><sup>${a / 2}</sup> √(${q} − x²) dx.`, '원의 식이 든 적분이에요. 계산한 다음 그림으로 확인해요.',
  P('x9', `Use the substitution x = ${a} sin θ to show that I = ${q}∫<sub>0</sub><sup>π/6</sup> cos² θ dθ.`, '치환하세요.', ['dx', `dx = ${a} cos θ dθ`], ['끝값', `x = 0 gives θ = 0, and x = ${a / 2} gives sin θ = ${F(1, 2)}, θ = ${F('π', 6)}`], ['루트', `√(${q} − ${q} sin² θ) = ${a} cos θ`]),
  P('x9', 'Hence find the exact value of I.', 'I의 정확한 값은?', ['배각', `cos² θ = ${F(1, 2)}(1 + cos 2θ)`], ['적분', `${q / 2}[θ + ${F(1, 2)} sin 2θ]`], ['끝값', `sin ${F('π', 3)} = ${F('√3', 2)}`], ['답', `${fr(q, 12).replace(/<i>1<\/i>(<i>\d+<\/i>)/, '<i>π</i>$1').replace(/<i>(\d+)<\/i>(<i>\d+<\/i>)/, '<i>$1π</i>$2').replace(/^(\d+)$/, '$1π')} + ${q / 8 === 1 ? '' : fr(q, 8)}√3`.replace(/<span class="fr"><i>1<\/i><i>2<\/i><\/span>√3/, F('√3', 2))]),
  P('x9', 'Show, using a sketch of a circle, that I is the area of a sector plus the area of a triangle, and check your answer.', '원의 그림으로 답을 확인하세요.', ['그림', `y = √(${q} − x²) is the upper half of a circle with radius ${a}.`], ['부채꼴', `angle ${F('π', 6)}: ${F(1, 2)} × ${q} × ${F('π', 6)}`], ['삼각형', `${F(1, 2)} × ${a / 2} × ${a / 2 === 1 ? '' : a / 2}√3 = ${q / 8 === 1 ? '' : fr(q, 8)}√3`.replace(/<span class="fr"><i>1<\/i><i>2<\/i><\/span>√3$/, F('√3', 2))]),
  P('x9', `State the mean value of √(${q} − x²) for 0 ≤ x ≤ ${a / 2}, to 3 significant figures.`, '이 구간의 평균값은?', ['답', `I ÷ ${a / 2} = ${s3(q * (Math.PI / 12 + Math.sqrt(3) / 8) / (a / 2))}`])); },
hx102: r => { const a = r.p([20, 25, 30, 35]), [w, ko] = r.k([['A small light is fixed to the rim of a bicycle wheel', '자전거 바퀴에 단 작은 불빛'], ['A stone is stuck in the tyre of a cart wheel', '수레바퀴에 낀 돌멩이'], ['A mark is painted on the edge of a rolling drum', '굴러가는 통에 찍은 점']]); return H('fm', '굴러가는 바퀴의 한 점이 간 거리', `${w}. The wheel has radius ${a} cm and rolls along flat ground. The path of the point is x = ${a}(t − sin t), y = ${a}(1 − cos t) for 0 ≤ t ≤ 2π, in cm.`, `${ko}이 그리는 곡선이에요. 바퀴가 한 번 돌 때의 길이를 구해요.`,
  P('x25', `Find ${dt('x', 't')} and ${dt('y', 't')}.`, '각각 미분하세요.', ['x', `${a}(1 − cos t)`], ['y', `${a} sin t`]),
  P('x25', `Show that (${dt('x', 't')})² + (${dt('y', 't')})² = (${2 * a} sin ${F('t', 2)})².`, '완전제곱을 보이세요.', ['제곱해서 더함', `${a * a}(1 − 2 cos t + cos² t + sin² t)`], ['정리', `${2 * a * a}(1 − cos t)`], ['반각', `1 − cos t = 2 sin² ${F('t', 2)}`]),
  P('x25', 'Hence find the length of the path.', '곡선의 길이는?', ['식', `∫<sub>0</sub><sup>2π</sup> ${2 * a} sin ${F('t', 2)} dt`], ['적분', `[−${4 * a} cos ${F('t', 2)}]`], ['답', `${8 * a} cm`]),
  P('x25', 'The centre of the wheel moves 2π times the radius in the same time. How many times as far does the point move?', '바퀴의 중심보다 몇 배 멀리 가나요?', ['중심', `${2 * a}π = ${s3(2 * a * Math.PI)} cm`], ['답', `${F(4, 'π')} = 1.27 times as far, for any radius`]),
  P('x25', 'State when the point is moving fastest.', '가장 빨리 움직이는 때는?', ['답', `When t = π, at the top of the wheel, because sin ${F('t', 2)} = 1.`])); }
});
}

;
/* 모의고사에서 같은 유형이 일찍 되풀이되던 Integrated Maths를 채우는 문제. 앞쪽은 Paper 1, 가운데는 Paper 2, 뒤쪽은 1학기 시험지의 짧은 자리(NS1). 형식은 ten1.js와 같다 */
{
const { F, n, s3, fr, c, sg, S, e, P, H, T, add, k3 } = TK, EO = (u, a, ka, b, kb, ...L) => ({ u, q: `Answer <b>EITHER</b> (i) <b>OR</b> (ii).<br>(i) ${a}<br>(ii) ${b}`, ko: `둘 중 하나만 고르세요. (i) ${ka} (ii) ${kb}`, c: L.map(([p, q, r, s]) => [1, `(i) ${p} · (ii) ${r}`, `(i) ${q}<br>(ii) ${s}`]) });
const Ph = z => { const t = 1 / (1 + .2316419 * Math.abs(z)), d = Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI), p = 1 - d * t * (.31938153 + t * (-.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return z < 0 ? 1 - p : p; }, C = (a, b) => { let x = 1; for (let i = 0; i < b; i++) x = x * (a - i) / (i + 1); return x; }, B = (N, p, k) => C(N, k) * p ** k * (1 - p) ** (N - k), f4 = x => x.toFixed(4), pt = (x, y) => `(${n(x)}, ${n(y)})`, dy = (a, b) => F('d' + a, 'd' + b);
add({
hm154: r => { const [w, ko, u] = r.k([['A diving board, after a diver leaves it', '다이빙대의 끝', 'cm'], ['A toy on a spring', '용수철에 매단 장난감', 'cm'], ['A tall building in a strong wind', '바람에 흔들리는 건물의 꼭대기', 'cm'], ['The needle of a weighing scale', '저울의 바늘', 'mm']]), a = r.p([.1, .2, .5]), b = r.p([1, 2]), A = r.p([10, 20, 30]), bt = b === 1 ? 't' : '2t', t1 = Math.atan(b / a) / b, y1 = A * Math.exp(-a * t1) * Math.sin(b * t1); return H('math', '흔들리며 잦아드는 움직임', `${w} moves so that its displacement after t seconds is y = ${A}e${S(`−${a}t`)} sin ${bt}, in ${u}, where the angle is in radians.`, `${ko}이 흔들리며 멈춰 가는 모델이에요.`,
  P('n1', `Show that ${dy('y', 't')} = ${A}e${S(`−${a}t`)}(${b === 1 ? '' : '2 '}cos ${bt} − ${a} sin ${bt}).`, '미분한 식을 보이세요.', ['곱의 미분을 씀', 'Use the product rule.'], ['두 부분', `−${n(a * A)}e${S(`−${a}t`)} sin ${bt} + ${A * b}e${S(`−${a}t`)} cos ${bt}`], ['묶음', `Take out the factor ${A}e${S(`−${a}t`)}.`]),
  P('n2', 'Find the first time at which y is a maximum, and the maximum value.', '처음 최대가 되는 때와 그 값은?', ['0으로 놓음', `${b === 1 ? '' : '2 '}cos ${bt} = ${a} sin ${bt}, because e${S(`−${a}t`)} is never 0`], ['tan으로', `tan ${bt} = ${n(b / a)}`], ['시각', `t = ${s3(t1)} s`], ['값', `y = ${s3(y1)} ${u}`]),
  EO('n2', `Each maximum occurs ${F('2π', b)} seconds after the one before. Show that each maximum is the same fraction of the one before, and find this fraction.`.replace(F('2π', 1), '2π').replace(F('2π', 2), 'π'), '최댓값이 늘 같은 비율로 줄어듦을 보이고 그 비율을 구하세요.', 'Find when y is first equal to 0 again, and the rate of change of y at this time.', 'y가 다시 처음 0이 되는 때와 그때의 변화율은?', ['sin은 그대로', `sin ${bt} is the same after one full period, so only the exponential part changes.`, '시각', `${bt} = π, so t = ${b === 1 ? 'π' : F('π', 2)}`], ['비율', `e${S(`−${a} × ${b === 1 ? '2π' : 'π'}`)} = ${s3(Math.exp(-a * 2 * Math.PI / b))}`, '변화율', `−${A * b}e${S(`−${a}t`)} = −${s3(A * b * Math.exp(-a * Math.PI / b))} ${u} s⁻¹`])); },
hm155: r => { const [w, ko] = r.k([['Sand falls from a pipe and forms a pile', '관에서 떨어진 모래가'], ['Grain falls from a machine and forms a pile', '기계에서 쏟아진 곡식이'], ['Salt is poured onto the ground and forms a pile', '땅에 쏟은 소금이'], ['Coal falls from a belt and forms a pile', '벨트에서 떨어진 석탄이']]), k = r.p([1, 2, 3]), q = r.p([6, 12, 18, 24]), h = r.p([2, 3]), H1 = r.p([4, 5, 6]), cf = k * k; return H('math', '쌓이는 더미의 높이는 얼마나 빨리 커질까', `${w} in the shape of a cone. The radius of the base is always ${k === 1 ? 'equal to' : k + ' times'} the height, h metres. Material is added at ${q} m³ per hour.`, `${ko} 원뿔 모양으로 쌓여요. 부피의 속도는 알지만 높이의 속도는 몰라요.`,
  P('n1', 'Show that the volume is ' + `V = ${fr(cf, 3)}πh³.`, '부피의 식을 보이세요.', ['원뿔의 부피', `V = ${F(1, 3)}πr²h`], ['반지름', `r = ${k === 1 ? '' : k}h, so r²h = ${cf === 1 ? '' : cf}h³`]),
  P('n1', `Find the rate at which the height is increasing when h = ${h}. You must show each stage of your working.`, `h = ${h}일 때 높이의 변화율은?`, ['미분', `${dy('V', 'h')} = ${cf === 1 ? '' : cf}πh²`], ['연쇄법칙', `${dy('h', 't')} = ${dy('V', 't')} ÷ ${dy('V', 'h')}`], ['대입', F(q, `${cf * h * h}π`)], ['답', `${s3(q / cf / h / h / Math.PI)} m per hour`]),
  EO('n1', `Find how long it takes for the height to reach ${H1} m from the start.`, `처음부터 ${H1} m가 될 때까지 걸리는 시간은?`, 'Explain, using your expression, how the rate of increase of the height changes as the pile grows.', '더미가 커지면 높이의 속도가 어떻게 되는지 식으로 설명하세요.', ['부피', `V = ${fr(cf, 3)}π × ${H1 ** 3} = ${s3(cf * Math.PI * H1 ** 3 / 3)} m³`, '식', `${dy('h', 't')} is divided by h², so it falls as h increases.`], ['시간', `${s3(cf * Math.PI * H1 ** 3 / 3 / q)} hours`, '까닭', 'The same volume is spread over a larger surface, so the height rises more slowly.'])); },
hm156: r => { const [a, ka, v3, l] = r.p([['π/3', 3, '√3', 2], ['π/4', 4, '1', 0]]), A = F('π', ka), v = ka === 3 ? Math.log(2) : Math.log(2) / 2, k = r.p([2, 3, 4]), sq = ka === 3 ? 3 : 1; return H('math', 'tan의 미분과 적분', `f(x) = tan x for 0 ≤ x ≤ ${A}, where x is in radians.`, 'tan을 sin과 cos의 분수로 보면 미분도 적분도 돼요.',
  P('n1', `Write tan x as a fraction and use the quotient rule to show that f′(x) = ${F(1, 'cos² x')}.`, '몫의 미분으로 보이세요.', ['분수', `tan x = ${F('sin x', 'cos x')}`], ['몫의 미분', F('cos² x + sin² x', 'cos² x')], ['항등식', 'sin² x + cos² x = 1']),
  P('n3', `Use the substitution u = cos x to find the exact value of ∫<sub>0</sub><sup>${a}</sup> tan x dx.`, '정확한 값을 구하세요.', ['치환', `du = −sin x dx, so the integral is −∫ ${F(1, 'u')} du`], ['끝값', `u goes from 1 to ${ka === 3 ? F(1, 2) : F(1, '√2')}`], ['답', ka === 3 ? 'ln 2' : `${F(1, 2)} ln 2`]),
  P('n3', `Use the substitution u = tan x to find ∫<sub>0</sub><sup>${a}</sup> ${F(`${2 * k} tan x`, 'cos² x')} dx.`, '이 적분도 구하세요.', ['치환', `du = ${F(1, 'cos² x')} dx, so the integral is ∫ ${2 * k}u du`], ['답', `[${k}u²] from 0 to ${v3} = ${k * sq}`]),
  P('n2', `Find the equation of the tangent to y = tan x at x = ${F('π', 4)}.`, 'x = π/4에서 접선의 식은?', ['기울기', `f′(${F('π', 4)}) = 2`], ['식', `y = 2x + 1 − ${F('π', 2)}`])); },
hm157: r => { const k = r.p([3, 4, 5]), [w, ko] = r.k([['A water pipe has a circular cross-section', '둥근 수도관'], ['A tunnel for a drain is a circle in cross-section', '둥근 배수로'], ['An oil tank lies on its side, and its end is a circle', '옆으로 누운 기름통'], ['A glass tube has a circular cross-section', '유리관']]), R = r.p([10, 20, 30]), T0 = 2 * Math.PI / k, f = x => x - Math.sin(x) - T0, g = x => 1 - Math.cos(x), x1 = 2.5 - f(2.5) / g(2.5), x2 = x1 - f(x1) / g(x1); return H('math', '단면의 일부만 채운 관', `${w} of radius ${R} cm. Liquid fills ${F(1, k)} of the area of the circle. The surface of the liquid is a chord that makes an angle of θ radians at the centre.`, `${ko}이에요. 넓이의 ${k}분의 1이 찼을 때의 깊이를 구해요.`,
  P('m9', `Show that θ − sin θ = ${k === 4 ? F('π', 2) : F('2π', k)}.`, '방정식을 보이세요.', ['활꼴의 넓이', `${F(1, 2)}r²θ − ${F(1, 2)}r² sin θ`], ['같다고 놓음', `= ${F(1, k)}πr²`], ['정리', `Multiply by ${F(2, 'r²')}. The radius cancels.`]),
  P('n5', 'Show that this equation has a root between 2 and 3.', '근이 2와 3 사이에 있음을 보이세요.', ['값', `f(2) = ${n(f(2), 3)} and f(3) = ${n(f(3), 3)}, where f(θ) = θ − sin θ − ${n(T0, 4)}`], ['결론', 'The sign changes and f is continuous.']),
  P('n5', 'Use the Newton–Raphson method twice, starting with θ₀ = 2.5.', '뉴턴–랩슨을 두 번 쓰세요.', ['미분', 'f′(θ) = 1 − cos θ'], ['θ₁', x1.toFixed(4)], ['θ₂', x2.toFixed(4)]),
  P('m9', 'Hence find the depth of the liquid, to 3 significant figures.', '액체의 깊이는?', ['깊이의 식', `r − r cos ${F('θ', 2)}`], ['답', `${s3(R * (1 - Math.cos(x2 / 2)))} cm`])); },
hm158: r => { const w = r.p([4, 6, 8, 10, 12]), [nm, ko] = r.k([['A long metal sheet is bent to make a gutter for rainwater', '빗물 홈통'], ['A long plastic sheet is bent to make a feeding trough', '먹이통'], ['A long steel sheet is bent to make an open channel', '물길'], ['A long sheet of card is bent to make a display tray', '전시용 받침']]), q = w * w * 3 / 4; return H('math', '얼마나 벌려야 가장 많이 담길까', `${nm}. The flat base is ${w} cm wide, and each of the two sloping sides is also ${w} cm wide. The sides make an angle θ with the horizontal, where 0 < θ ≤ ${F('π', 2)}.`, `${ko}의 단면은 사다리꼴이에요. 옆면의 각도를 정해요.`,
  P('m9', `Show that the area of the cross-section is A = ${w * w}(sin θ + sin θ cos θ).`, '단면의 넓이를 보이세요.', ['높이와 윗변', `height ${w} sin θ, top width ${w} + 2 × ${w} cos θ`], ['사다리꼴', `${F(1, 2)}(${w} + ${w} + ${2 * w} cos θ) × ${w} sin θ`]),
  P('n1', `Show that ${dy('A', 'θ')} = ${w * w}(2 cos² θ + cos θ − 1).`, '미분을 보이세요.', ['곱의 미분', `${w * w}(cos θ + cos² θ − sin² θ)`], ['항등식', 'sin² θ = 1 − cos² θ'], ['정리', `${w * w}(2 cos² θ + cos θ − 1)`]),
  P('n2', 'Find the value of θ for which A is greatest, and the greatest area in exact form.', 'A가 가장 큰 θ와 그 넓이는?', ['인수분해', '(2 cos θ − 1)(cos θ + 1) = 0'], ['θ', `cos θ = ${F(1, 2)}, so θ = ${F('π', 3)}. (cos θ = −1 is not possible.)`], ['넓이', `${n(q)}√3 cm²`]),
  P('n2', 'Show that this is a maximum, and compare it with vertical sides.', '최대임을 보이고, 옆면이 수직일 때와 견주세요.', ['확인', `${dy('A', 'θ')} is positive just before ${F('π', 3)} and negative just after.`], ['견줌', `Vertical sides give ${w * w} cm², but this gives ${s3(q * Math.sqrt(3))} cm², which is about 30% more.`])); },
hm159: r => { const k = r.p([1, 2, 3]), E = k === 1 ? 'e' : `e${S(k)}`, ans = k === 1 ? '1' : k === 2 ? `${E} + 1` : `2${E} + 1`; return H('math', '같은 넓이를 두 가지로 구하기', `The region R is bounded by the curve y = ln x, the x-axis and the line x = ${E}.`, '세로로 잘라도, 가로로 잘라도 같은 넓이가 나와야 해요.',
  P('n4', 'Use integration by parts to find ∫ ln x dx.', '부분적분을 하세요.', ['고르기', `u = ln x and ${dy('v', 'x')} = 1`], ['대입', `x ln x − ∫ x × ${F(1, 'x')} dx`], ['답', 'x ln x − x + c']),
  P('n4', 'Hence find the exact area of R.', 'R의 정확한 넓이는?', ['아래 끝', 'The curve crosses the x-axis at x = 1.'], ['답', `(${k === 1 ? '' : k}${E} − ${E}) − (0 − 1) = ${ans}`]),
  P('n2', `Now find the area in a different way. Use a rectangle and the area between the curve x = e${S('y')} and the y-axis.`, '이번에는 y축 쪽에서 구하세요.', ['직사각형', `width ${E}, height ${k}: area ${k === 1 ? '' : k}${E}`], ['y축 쪽 넓이', `∫<sub>0</sub><sup>${k}</sup> e${S('y')} dy = ${E} − 1`], ['뺌', `${k === 1 ? '' : k}${E} − (${E} − 1) = ${ans}`]),
  P('n2', `Explain why y = ln x and y = e${S('x')} are reflections of each other in the line y = x.`, '두 그래프가 y = x에 대칭인 까닭은?', ['까닭', 'They are inverse functions, so x and y change places.'])); },
hm160: r => { const a = r.p([2, 4]), h = a / 4, f = x => x * Math.exp(-x), ys = [0, 1, 2, 3, 4].map(i => f(i * h)), tr = h / 2 * (ys[0] + ys[4] + 2 * (ys[1] + ys[2] + ys[3])), ex = 1 - (a + 1) * Math.exp(-a), h2 = h / 2, y8 = Array.from({ length: 9 }, (_, i) => f(i * h2)), t8 = h2 / 2 * (y8[0] + y8[8] + 2 * y8.slice(1, 8).reduce((x, y) => x + y, 0)), pe = (ex - tr) / ex * 100; return H('math', '어림한 넓이는 얼마나 틀렸을까', `I = ∫<sub>0</sub><sup>${a}</sup> xe${S('−x')} dx.`, '어림한 값과 정확한 값을 견주어 오차를 재요.',
  P('n6', 'Use the trapezium rule with 4 strips to estimate I. Give your answer to 4 decimal places.', '네 칸으로 어림하세요.', ['너비', `h = ${n(h)}`], ['높이', ys.map(y => y.toFixed(4)).join(', ')], ['식', `${F(n(h), 2)}[${ys[0].toFixed(0)} + ${ys[4].toFixed(4)} + 2(${(ys[1] + ys[2] + ys[3]).toFixed(4)})]`], ['답', tr.toFixed(4)]),
  P('n4', 'Use integration by parts to find the exact value of I.', '정확한 값은?', ['부분적분', `−xe${S('−x')} + ∫ e${S('−x')} dx`], ['적분', `[−(x + 1)e${S('−x')}]`], ['답', `1 − ${a + 1}e${S(-a)} = ${ex.toFixed(4)}`]),
  P('n6', 'Find the percentage error of your estimate.', '오차는 몇 %인가요?', ['식', `(${ex.toFixed(4)} − ${tr.toFixed(4)}) ÷ ${ex.toFixed(4)} × 100`], ['답', `${pe.toFixed(1)}% too small`]),
  P('n6', `With 8 strips the estimate is ${t8.toFixed(4)}. About how many times smaller is the error?`, '여덟 칸이면 오차가 몇 배쯤 작아지나요?', ['답', `The error is now ${(ex - t8).toFixed(4)}, which is about ${n((ex - tr) / (ex - t8), 1)} times smaller.`])); },
hm161: r => { const a = r.p([1, 2, 3, 4]), K = r.p([2, 5, 10]), d = 2 * a * a, a2 = a * a; return H('math', '종 모양 곡선 안의 가장 큰 직사각형', `The curve C has equation y = ${K}e${S(`−x²/${d}`)}. A rectangle has two corners on the x-axis, at x and −x, and two corners on C, where x > 0.`, '정규분포와 닮은 곡선이에요. 안에 넣을 수 있는 가장 큰 직사각형을 찾아요.',
  P('n2', 'Write down the area A of the rectangle in terms of x.', '넓이 A를 x로 쓰세요.', ['답', `A = ${2 * K}xe${S(`−x²/${d}`)}`]),
  P('n1', `Show that ${dy('A', 'x')} = ${2 * K}e${S(`−x²/${d}`)}(1 − ${a2 === 1 ? 'x²' : F('x²', a2)}).`, '미분을 보이세요.', ['지수의 미분', `${dy('', 'x')}(e${S(`−x²/${d}`)}) = −${a2 === 1 ? 'x' : F('x', a2)}e${S(`−x²/${d}`)}`.replace('<i>d</i>', '<i>d</i>')], ['곱의 미분', `${2 * K}e${S(`−x²/${d}`)} − ${2 * K}x × ${a2 === 1 ? 'x' : F('x', a2)}e${S(`−x²/${d}`)}`], ['묶음', `Take out ${2 * K}e${S(`−x²/${d}`)}.`]),
  P('n2', 'Hence find the greatest area of the rectangle, to 3 significant figures.', '가장 큰 넓이는?', ['x', `x² = ${a2}, so x = ${a}`], ['넓이', `${2 * K * a}e${S('−½')} = ${s3(2 * K * a * Math.exp(-.5))}`]),
  P('n1', 'Show that C has a point of inflection at the same value of x.', '같은 x에서 변곡점임을 보이세요.', ['한 번 미분', `${dy('y', 'x')} = −${fr(K, a2)}xe${S(`−x²/${d}`)}`], ['두 번 미분', `${F('d²y', 'dx²')} = −${fr(K, a2)}e${S(`−x²/${d}`)}(1 − ${a2 === 1 ? 'x²' : F('x²', a2)})`], ['0이고 부호가 바뀜', `It is 0 at x = ${a}, and its sign changes from negative to positive.`]),
  P('n2', 'What does this tell you about the corners of the largest rectangle?', '가장 큰 직사각형의 꼭짓점은 어떤 점인가요?', ['답', 'The top corners are the points where the curve is steepest.'])); },
hm162: r => { const q = r.p([3, 4, 5]), f = x => x + Math.log(x) - q, g = x => 1 + 1 / x, x0 = q - 1, x1 = x0 - f(x0) / g(x0), x2 = x1 - f(x1) / g(x1), A = x2 * Math.log(x2) - x2 + 1; return H('math', '곡선과 직선이 만나는 곳까지의 넓이', `The curve y = ln x meets the line y = ${q} − x at one point, where x = α.`, '식으로는 못 푸는 교점이에요. 어림한 다음 넓이까지 구해요.',
  P('n5', `Let f(x) = x + ln x − ${q}. Show that α lies between ${q - 2} and ${q}, and explain why there is only one root.`, 'α의 범위와 근이 하나뿐인 까닭은?', ['값', `f(${q - 2}) = ${n(f(q - 2), 3)} and f(${q}) = ${n(f(q), 3)}`], ['부호', 'The sign changes and f is continuous.'], ['하나뿐', `f′(x) = 1 + ${F(1, 'x')} > 0, so f always increases.`]),
  P('n5', `Use the Newton–Raphson method twice, starting with x₀ = ${x0}, to find α to 4 decimal places.`, 'α를 구하세요.', ['식', `x₁ = ${x0} − (${F(n(f(x0), 4), n(g(x0), 4))})`], ['x₁', x1.toFixed(4)], ['x₂', x2.toFixed(4)]),
  P('n4', 'Find the area bounded by the curve, the line and the x-axis, to 3 significant figures.', '곡선, 직선, x축으로 둘러싸인 넓이는?', ['곡선 아래', `∫<sub>1</sub><sup>α</sup> ln x dx = [x ln x − x] = ${s3(A)}`], ['삼각형', `${F(1, 2)}(${q} − α)² = ${s3((q - x2) ** 2 / 2)}`], ['답', s3(A + (q - x2) ** 2 / 2)])); },
hm185: r => { const k = r.p([1, 3, 5]), [b, A2, B2] = r.p([[3, [62, 5], [14, 3]], [8, [484, 5], [52, 3]]]), a = r.p([2, 3, 4]), v = (A2[0] / A2[1] - B2[0] / B2[1]) * k, kk = k === 1 ? '' : k; return H('math', '치환한 뒤에 남은 x까지 바꾸기', `I = ∫<sub>0</sub><sup>${b}</sup> ${kk}x√(x + 1) dx and J = ∫<sub>0</sub><sup>${a}(e − 1)</sup> ${F('x', `x + ${a}`)} dx.`, 'u로 바꿨는데 x가 하나 남아요. 그것도 u로 고쳐야 해요.',
  P('n3', `Use the substitution u = x + 1 to show that I = ${kk}∫<sub>1</sub><sup>${b + 1}</sup> (u${S('3/2')} − u${S('1/2')}) du.`, 'I를 u의 적분으로 바꾸세요.', ['남은 x', 'x = u − 1, and dx = du'], ['끝값', `x = 0 gives u = 1, and x = ${b} gives u = ${b + 1}`], ['펼침', `(u − 1)√u = u${S('3/2')} − u${S('1/2')}`]),
  P('n3', 'Hence find the exact value of I.', 'I의 정확한 값은?', ['적분', `${kk}[${F(2, 5)}u${S('5/2')} − ${F(2, 3)}u${S('3/2')}]`], ['답', fr(k * (A2[0] * B2[1] - B2[0] * A2[1]), A2[1] * B2[1])]),
  P('n3', `Use the substitution u = x + ${a} to find the exact value of J.`, 'J의 정확한 값은?', ['바꿈', `∫ ${F(`u − ${a}`, 'u')} du = ∫ (1 − ${F(a, 'u')}) du`], ['끝값', `u goes from ${a} to ${a}e`], ['적분', `[u − ${a} ln u]`], ['답', `${a}(e − 1) − ${a} = ${a}(e − 2)`])); },
hm186: r => { const k = r.p([2, 4, 6, 8]), h = k / 2, hh = h === 1 ? '' : h, A = k * (2 * Math.sqrt(Math.E) / 3 - 1 / (6 * Math.E) - 1); return H('math', '두 곡선이 살짝 닿을 때', `The curves y = ${k} ln x and y = cx², where c > 0, touch at one point P.`, '닿는다는 것은 높이도 기울기도 같다는 뜻이에요.',
  P('n2', 'Write down two equations that must be true at P.', 'P에서 성립하는 두 식은?', ['높이', `${k} ln x = cx²`], ['기울기', `${F(k, 'x')} = 2cx`]),
  P('n2', 'Find the exact coordinates of P and the exact value of c.', 'P의 좌표와 c의 정확한 값은?', ['기울기 식에서', `cx² = ${h}`], ['높이 식에 대입', `${k} ln x = ${h}, so ln x = ${F(1, 2)}`], ['P', `(√e, ${h})`], ['c', `c = ${F(h, 'e')}`]),
  P('n2', 'Find the equation of the common tangent at P.', 'P에서 함께 쓰는 접선은?', ['기울기', F(k, '√e')], ['답', `y = ${F(k + 'x', '√e')} − ${h}`]),
  P('n4', 'Find the area bounded by the two curves and the line x = 1, to 3 significant figures.', '두 곡선과 x = 1로 둘러싸인 넓이는?', ['식', `∫<sub>1</sub><sup>√e</sup> (${F(hh === '' ? 'x²' : hh + 'x²', 'e')} − ${k} ln x) dx`], ['답', s3(A)])); },
hm187: r => { const k = r.p([1, 2, 3, 4]), kk = k === 1 ? '' : k; return H('math', 'x² ln x의 가장 낮은 점', `f(x) = ${kk}x² ln x for x > 0.`, '0 가까이에서 ln x가 아주 작아져도 x²이 눌러 줘요.',
  P('n1', `Show that f′(x) = ${kk}x(2 ln x + 1).`, '미분을 보이세요.', ['곱의 미분', `${2 * k}x ln x + ${kk}x² × ${F(1, 'x')}`], ['묶음', `= ${kk}x(2 ln x + 1)`]),
  P('n2', 'Find the exact coordinates of the stationary point.', '정지점의 정확한 좌표는?', ['x', `ln x = −${F(1, 2)}, so x = e${S('−½')}`], ['y', `${kk}e${S('−1')} × (−${F(1, 2)}) = −${fr(k, 2).replace(/^(\d+)$/, '$1').includes('<') ? F(k, '2e') : F(k / 2, 'e')}`]),
  P('n1', 'Use the second derivative to determine its nature.', '두 번 미분해서 최대인지 최소인지 정하세요.', ['두 번 미분', `f″(x) = ${kk}(2 ln x + 3)`], ['판단', `At this point f″ = ${2 * k} > 0, so it is a minimum.`]),
  P('n4', `Find the exact area under y = f(x) from x = 1 to x = e.`, 'x = 1부터 e까지의 정확한 넓이는?', ['부분적분', `${kk}[${F('x³', 3)} ln x] − ${kk}∫ ${F('x²', 3)} dx`], ['적분', `${kk}[${F('x³', 3)} ln x − ${F('x³', 9)}]`], ['답', `${kk}${k === 1 ? '' : ' × '}${F('2e³ + 1', 9)}`])); },
hm188: r => { const K = r.p([5, 10, 20]), [w, ko] = r.k([['The brightness of light on a screen', '화면에 비친 빛의 밝기'], ['The strength of a radio signal', '전파의 세기'], ['The height of the water near a falling drop', '물방울이 떨어진 곳 둘레의 물 높이'], ['The movement of the ground near a machine', '기계 둘레의 땅의 움직임']]), f = x => x * Math.cos(x) - Math.sin(x), g = x => -x * Math.sin(x), x1 = 4.4 - f(4.4) / g(4.4), x2 = x1 - f(x1) / g(x1); return H('math', '멀어질수록 작아지는 물결의 골짜기', `${w} at a distance x from a point is modelled by y = ${F(`${K} sin x`, 'x')} for x > 0, where x is in radians.`, `${ko}예요. 첫 골짜기의 자리는 식으로 못 풀어서 어림해요.`,
  P('n1', 'Show that x cos x − sin x = 0 at every stationary point.', '정지점에서 이 식이 성립함을 보이세요.', ['몫의 미분', `${dy('y', 'x')} = ${F(`${K}(x cos x − sin x)`, 'x²')}`], ['0', 'The top must be 0, because x² > 0.']),
  P('n5', 'Let f(x) = x cos x − sin x. Show that f(x) = 0 has a root between 4 and 5.', '근이 4와 5 사이에 있음을 보이세요.', ['값', `f(4) = ${n(f(4), 3)} and f(5) = ${n(f(5), 3)}`], ['결론', 'The sign changes and f is continuous.']),
  P('n5', 'Use the Newton–Raphson method twice, starting with x₀ = 4.4, to find this root to 3 decimal places.', '근을 소수 셋째 자리까지 구하세요.', ['미분', 'f′(x) = −x sin x'], ['x₁', x1.toFixed(4)], ['x₂', x2.toFixed(3)]),
  P('n2', 'Find the value of y at this point, and explain why it is a minimum.', '그때 y의 값과 최소인 까닭은?', ['값', `y = ${s3(K * Math.sin(x2) / x2)}`], ['까닭', `f changes from negative to positive there, so the gradient does too.`])); },
/* ---- Paper 2 ---- */
hm163: r => { const X = r.p([[10, 20, 30, 40], [20, 30, 40, 50]]), p = r.p([[.1, .4, .4, .1], [.1, .2, .5, .2], [.2, .3, .3, .2]]), m = X.reduce((t, x, i) => t + x * p[i], 0), v = X.reduce((t, x, i) => t + x * x * p[i], 0) - m * m, s = Math.sqrt(v), a = 10 / s, b = 50 - a * m, q = X[3]; return H('math', '점수를 새 눈금으로 바꾸기', `The score X in a test has this distribution.${T([['x', ...X], ['P(X = x)', ...p]])}`, '시험이 바뀌어도 견줄 수 있게 점수를 새 눈금으로 옮겨요.',
  P('n8', 'Find E(X) and Var(X).', '평균과 분산은?', ['평균', n(m)], ['제곱의 평균', `E(X²) = ${n(v + m * m)}`], ['분산', `${n(v + m * m)} − ${n(m)}² = ${n(v)}`]),
  P('n8', 'The scores are changed to Y = aX + b, where a > 0, so that Y has mean 50 and standard deviation 10. Find a and b.', 'a와 b를 구하세요.', ['표준편차', `a × √${n(v)} = 10`], ['a', `a = ${n(a, 4)}`], ['평균', `${n(m)}a + b = 50`], ['b', `b = ${n(b, 3)}`]),
  P('n8', `Find the new score of a student with X = ${q}.`, `X = ${q}인 학생의 새 점수는?`, ['답', s3(a * q + b)]),
  P('n8', 'A teacher adds 5 marks to every value of X. State the effect on the mean, the variance and the values of Y.', '모든 점수에 5점을 더하면 무엇이 바뀌나요?', ['평균과 분산', 'The mean increases by 5, and the variance does not change.'], ['Y', 'If a and b are found again, every value of Y stays the same.'])); },
hm164: r => { const x = r.p([.2, .3, .4, .5]), d = r.p([.1, .2, .3]), y = +(x + d).toFixed(2), U = +(x + y - x * y).toFixed(3), [A, B0, ko] = r.k([['a customer buys bread', 'buys milk', '빵을 사는 일과 우유를 사는 일'], ['a student plays a sport', 'plays an instrument', '운동을 하는 일과 악기를 연주하는 일'], ['a visitor buys a ticket online', 'uses the car park', '표를 온라인으로 사는 일과 주차장을 쓰는 일']]); return H('math', '확률을 문자로 놓고 풀기', `A is the event that ${A}, and B is the event that the same person ${B0}. A and B are independent. P(A) = x, P(B) = x + ${d} and P(A ∪ B) = ${U}.`, `${ko}이 서로 독립이에요. 확률 하나를 x로 놓았어요.`,
  P('n7', `Show that x² − ${n(2 - d)}x + ${n(U - d, 3)} = 0.`, '방정식을 보이세요.', ['독립', `P(A ∩ B) = x(x + ${d})`], ['합의 공식', `${U} = x + (x + ${d}) − x(x + ${d})`], ['정리', `x² − ${n(2 - d)}x + ${n(U - d, 3)} = 0`]),
  P('n7', 'Solve the equation, and explain which root is correct.', '방정식을 풀고 알맞은 근을 고르세요.', ['두 근', `x = ${x} or x = ${n((U - d) / x, 3)}`], ['버리는 까닭', 'A probability cannot be greater than 1, and P(B) must also be at most 1.'], ['답', `P(A) = ${x} and P(B) = ${y}`]),
  P('n7', 'Find P(A | B′).', 'P(A | B′)는?', ['답', `${x}, because A and B are independent.`]),
  P('m7', 'Find the probability that exactly one of the two events happens.', '둘 중 꼭 하나만 일어날 확률은?', ['두 경우', `${x} × ${n(1 - y)} + ${n(1 - x)} × ${y}`], ['답', n(x * (1 - y) + (1 - x) * y, 3)])); },
hm165: r => { const [w, ko, u, m, s, a, b] = r.k([['The life of a phone battery', '휴대폰 배터리의 수명', 'months', 36, 6, 30, 42], ['The life of a light bulb', '전구의 수명', 'hundred hours', 50, 5, 45, 55], ['The time for which a car tyre can be used', '자동차 타이어를 쓰는 기간', 'months', 40, 8, 36, 48], ['The life of a washing machine', '세탁기의 수명', 'years', 9, 2, 8, 11]]), z1 = (a - m) / s, z2 = (b - m) / s, p1 = 1 - Ph(z1), p2 = 1 - Ph(z2), N = r.p([200, 500, 800]); return H('math', '이미 오래 쓴 것은 얼마나 더 갈까', `${w} is normally distributed with mean ${m} and standard deviation ${s} (in ${u}).`, `${ko}이에요. 이미 어느 만큼 버텼다는 정보가 확률을 바꿔요.`,
  P('n9', `Find the probability that it is more than ${a} ${u}.`, `${a}보다 길 확률은?`, ['표준화', `z = ${n(z1)}`], ['답', f4(p1)]),
  P('n9', `Find the probability that it is more than ${b} ${u}.`, `${b}보다 길 확률은?`, ['답', `P(Z > ${n(z2)}) = ${f4(p2)}`]),
  P('n7', `One has already lasted ${a} ${u}. Find the probability that it lasts more than ${b} ${u}.`, `이미 ${a}를 버텼을 때 ${b}를 넘길 확률은?`, ['조건부 확률', `${F(`P(X > ${b})`, `P(X > ${a})`)}`], ['까닭', `“More than ${b}” is already inside “more than ${a}”.`], ['답', n(p2 / p1, 4)]),
  P('n7', 'Explain why this is larger than your previous answer.', '앞의 답보다 큰 까닭은?', ['까닭', 'The ones that failed early are no longer included, so the total is smaller.']),
  P('n9', `A shop sells ${N}. It replaces any that last less than ${a} ${u}. About how many should it expect to replace?`, '몇 개쯤 바꿔 줘야 하나요?', ['식', `${N} × ${f4(1 - p1)}`], ['답', `about ${Math.round(N * (1 - p1))}`])); },
hm166: r => { const [w, ko, y, a, b, R, F0] = r.k([['the number of ice creams sold in a day', '아이스크림 판매량', 'y', 20, 9, .94, 77], ['the number of hot drinks sold in a day', '따뜻한 음료 판매량', 'y', 400, -9, -.91, 59], ['the number of visitors to a pool in a day', '수영장 손님 수', 'y', -60, 18, .89, 86], ['the electricity used for heating, in kWh,', '난방에 쓴 전기', 'y', 90, -3.6, -.93, 50]]), g = b / 1.8, i = a - 32 * g, cx = (F0 - 32) / 1.8; return H('math', '단위를 바꾸면 회귀직선은 어떻게 될까', `For 40 days, x is the midday temperature in °C and y is ${w}. The regression line of y on x is y = ${a}${sg(b, 'x')}, and r = ${n(R)}. An American manager wants to use f, the temperature in °F, where f = 1.8x + 32.`, `${ko}과 기온의 관계예요. 기온의 단위만 바꿔요.`,
  P('n10', `Interpret the value ${n(b)} in this context.`, '기울기의 뜻은?', ['뜻', `For each extra 1 °C, y ${b > 0 ? 'increases' : 'decreases'} by about ${Math.abs(b)}.`]),
  P('n10', 'Find the equation of the regression line of y on f.', 'y를 f로 나타내는 회귀직선은?', ['x를 f로', `x = ${F('f − 32', 1.8)}`], ['기울기', `${n(b)} ÷ 1.8 = ${n(g)}`], ['답', `y = ${n(i)}${sg(g, 'f')}`]),
  P('n10', 'State the value of the correlation coefficient between f and y, with a reason.', 'f와 y의 상관계수는? 까닭도 쓰세요.', ['값', n(R)], ['까닭', 'Changing units moves and stretches the scale, but it does not change how close the points are to a line.']),
  P('n10', `Use your new line to estimate y when f = ${F0}, and check it with the first line.`, `f = ${F0}일 때 y를 어림하고 확인하세요.`, ['답', n(i + g * F0)], ['확인', `x = ${n(cx)} gives ${a}${sg(b * cx)} = ${n(a + b * cx)}`])); },
hm167: r => { const [w, ko, u, m, s, N, d] = r.k([['The mass of a loaf', '빵 한 덩이의 무게', 'g', 800, 12, 36, 3], ['The volume of juice in a bottle', '주스 한 병의 양', 'ml', 500, 8, 16, 3], ['The length of a rod', '막대의 길이', 'mm', 250, 6, 25, 2], ['The time for one call to a help desk', '상담 전화 한 통의 시간', 'seconds', 300, 40, 64, 8]]), se = s / Math.sqrt(N), nn = Math.ceil((1.96 * s / d) ** 2), p1 = 1 - Ph(d / s), p2 = 1 - Ph(d / se); return H('math', '한 개와 평균은 흩어진 정도가 달라요', `${w} is normally distributed with mean ${m} ${u} and standard deviation ${s} ${u}. A random sample of ${N} is taken, and x̄ is the sample mean.`, `${ko}예요. 하나하나의 값과 표본평균을 견줘요.`,
  P('n11', 'Write down the distribution of x̄.', 'x̄의 분포를 쓰세요.', ['평균', `mean ${m}`], ['표준오차', `standard deviation ${s} ÷ √${N} = ${n(se, 3)}`]),
  P('n9', `Find the probability that one randomly chosen value is more than ${m + d} ${u}.`, `하나를 골랐을 때 ${m + d}보다 클 확률은?`, ['표준화', `z = ${d} ÷ ${s} = ${n(d / s, 3)}`], ['답', f4(p1)]),
  P('n11', `Find the probability that x̄ is more than ${m + d} ${u}, and explain the difference.`, `x̄가 ${m + d}보다 클 확률을 구하고 차이를 설명하세요.`, ['표준화', `z = ${d} ÷ ${n(se, 3)} = ${n(d / se, 2)}`], ['답', f4(p2)], ['까닭', 'High and low values balance in a mean, so sample means are closer to the true mean.']),
  P('n11', `Find the smallest sample size for which x̄ is within ${d} ${u} of the true mean with probability at least 0.95.`, `x̄가 참 평균에서 ${d} 안에 있을 확률이 0.95가 되는 가장 작은 표본은?`, ['식', `1.96 × ${F(s, '√n')} ≤ ${d}`], ['답', `n ≥ ${n((1.96 * s / d) ** 2)}, so n = ${nn}`])); },
hm168: r => { const [w, ko, N, p0, p1] = r.k([['A seed company says that 30% of its seeds give red flowers. A gardener thinks that the proportion is higher.', '빨간 꽃이 피는 씨앗의 비율', 20, .3, .5], ['In the past, 20% of customers used a discount code. The manager thinks that the proportion has increased.', '할인 코드를 쓰는 손님의 비율', 20, .2, .4], ['A website says that 25% of visitors click on an advert. After a new design, the owner hopes that the proportion is higher.', '광고를 누르는 사람의 비율', 20, .25, .5]]); let cr = N; const tail = (k, p) => { let t = 0; for (let i = k; i <= N; i++) t += B(N, p, i); return t; }; while (tail(cr - 1, p0) <= .05) cr--; const x = r.p([cr - 1, cr]), al = tail(cr, p0), be = 1 - tail(cr, p1); return H('math', '몇 명부터 늘었다고 할까', `${w} A random sample of ${N} is taken, and X is the number in the sample.`, `${ko}이 늘었는지 검정해요. 기준을 먼저 정하고 나서 표본을 봐요.`,
  P('n12', 'State the hypotheses and the distribution of X if the null hypothesis is true.', '가설과 X의 분포를 쓰세요.', ['가설', `H₀: p = ${p0}, H₁: p > ${p0}`], ['분포', `X ~ B(${N}, ${p0})`]),
  P('n12', `You are given that P(X ≥ ${cr - 1}) = ${f4(tail(cr - 1, p0))} and P(X ≥ ${cr}) = ${f4(al)}. Find the critical region at the 5% level.`, '기각역을 구하세요.', ['견줌', `${f4(tail(cr - 1, p0))} > 0.05, but ${f4(al)} < 0.05`], ['답', `X ≥ ${cr}`]),
  P('n12', `In the sample, X = ${x}. State your conclusion in context.`, `X = ${x}일 때의 결론은?`, ['판단', x >= cr ? `${x} is in the critical region, so reject H₀.` : `${x} is not in the critical region, so do not reject H₀.`], ['상황의 말로', x >= cr ? 'There is evidence that the proportion has increased.' : 'There is not enough evidence that the proportion has increased.']),
  P('n12', 'Write down the probability that the test rejects H₀ when H₀ is true.', 'H₀이 참인데 기각할 확률은?', ['답', `${f4(al)}, not exactly 0.05, because X can only be a whole number.`]),
  P('n8', `In fact p = ${p1}. Then P(X ≥ ${cr}) = ${f4(1 - be)}. Find the probability that the test does not notice the change, and suggest an improvement.`, '실제로 늘었는데 못 알아챌 확률과 나아질 방법은?', ['답', f4(be)], ['개선', 'Take a larger sample.'])); },
hm169: r => { const [w, ko] = r.k([['A factory buys chips', '반도체 칩'], ['A hospital buys gloves', '의료용 장갑'], ['A shop buys batteries', '건전지'], ['A school buys pens', '펜']]), p = r.p([.02, .04, .05]), N = r.p([8, 10, 12]), q = 1 - p, a = q ** N, b = N * p * q ** (N - 1), ac = a + b * a; return H('math', '한 번 더 뽑아 볼까', `${w} in large batches, and a proportion ${p} of all items are faulty. It tests ${N} random items from a batch. If none are faulty, it accepts the batch. If two or more are faulty, it rejects it. If exactly one is faulty, it tests ${N} more and accepts the batch only if none of these are faulty.`, `${ko}의 품질을 검사하는 규칙이에요. 애매하면 한 번 더 뽑아요.`,
  P('n8', 'Find the probability that the first sample has no faulty items, and the probability that it has exactly one.', '첫 표본에 불량이 없을 확률과 꼭 하나일 확률은?', ['없음', `${n(q)}${S(N)} = ${f4(a)}`], ['하나의 식', `${N} × ${p} × ${n(q)}${S(N - 1)}`], ['하나', f4(b)]),
  P('n8', 'Find the probability that the batch is accepted.', '통과할 확률은?', ['두 길', `${f4(a)} + ${f4(b)} × ${f4(a)}`], ['답', f4(ac)]),
  P('n7', 'Given that a batch is accepted, find the probability that a second sample was needed.', '통과했을 때 두 번째 표본을 썼을 확률은?', ['식', F(`${f4(b)} × ${f4(a)}`, f4(ac))], ['답', f4(b * a / ac)]),
  P('n8', 'Find the expected number of items tested for each batch.', '한 묶음마다 검사하는 개수의 기댓값은?', ['식', `${N} + ${N} × ${f4(b)}`], ['답', s3(N + N * b)])); },
/* ---- 1학기 시험지의 짧은 자리 ---- */
hm170: r => { const bx = r(-1, 3), by = r(-2, 3), [p, q] = r.p([[2, 1], [1, 2], [3, 1], [1, 3], [2, -1], [3, 2]]), m = r.p([2, 3, -2]), ax = bx + 2 * p, ay = by + 2 * q, cx = bx - q * m, ky = by + p * m; return H('math', '직각이 되게 하는 k', `A is ${pt(ax, ay)}, B is ${pt(bx, by)} and C is (${n(cx)}, k). Angle ABC is a right angle.`, '세 점이 직각을 이루도록 k를 정해요.',
  P('m13', 'Find the value of k. You must show all your working.', 'k를 구하세요.', ['BA의 기울기', fr(2 * q, 2 * p)], ['수직 조건', `gradient of BC = ${fr(-p, q)}`], ['식', `${F(`k${sg(-by)}`, n(cx - bx))} = ${fr(-p, q)}`], ['답', `k = ${n(ky)}`])); },
hm171: r => { const ax = r(-3, 1), ay = r(-2, 2), [p, q] = r.p([[4, 1], [3, 2], [5, 1], [4, 3]]), [u, v] = r.p([[1, 4], [2, 5], [-1, 3], [1, 3]]), same = p * p + q * q === u * u + v * v; return H('math', '평행사변형의 네 번째 꼭짓점', `ABCD is a parallelogram. A is ${pt(ax, ay)}, B is ${pt(ax + p, ay + q)} and C is ${pt(ax + p + u, ay + q + v)}.`, '대각선은 서로를 반으로 나눠요.',
  P('m13', 'Find the coordinates of D by using the midpoint of a diagonal.', '대각선의 중점으로 D를 구하세요.', ['AC의 중점', pt(ax + (p + u) / 2, ay + (q + v) / 2)], ['답', `D is ${pt(ax + u, ay + v)}`]),
  P('m13', 'Is ABCD a rhombus? Give a reason.', '마름모인가요? 까닭도 쓰세요.', ['두 변', `AB² = ${p * p + q * q} and BC² = ${u * u + v * v}`], ['결론', same ? 'Yes, because two sides next to each other are equal.' : 'No, because two sides next to each other are not equal.'])); },
hm172: r => { const a = r(1, 5), b = r(-3, 2), k = r(-4, 4), cc = r.p([a + 1, a + 2, -a - 1]), d2 = a * a + (b - k) ** 2; let d = b + 2 * r.p([1, 2]); const K = (cc * cc + d * d - a * a - b * b) / (2 * (d - b)); return H('math', 'y축 위에서 거리가 같은 점', `A is ${pt(a, b)} and B is ${pt(cc, d)}. The point P lies on the y-axis and PA = PB.`, '거리의 제곱을 같다고 놓으면 루트가 사라져요.',
  P('m13', 'Find the exact coordinates of P. You must show all your working.', 'P의 좌표를 정확히 구하세요.', ['P를 놓음', 'P is (0, k).'], ['거리의 제곱', `${a * a} + (k${sg(-b)})² = ${cc * cc} + (k${sg(-d)})²`], ['k²이 지워짐', `${n(2 * (d - b))}k = ${n(cc * cc + d * d - a * a - b * b)}`], ['답', `P is (0, ${fr(cc * cc + d * d - a * a - b * b, 2 * (d - b))})`])); },
hm173: r => { const i = r(1, 4), j = r(1, 3), s = r.p([1, 2]), v = 2 ** i * 3 ** j, w = r.p([[2, -1, F(2, 3), 'p − q'], [-1, 2, F(9, 2), '2q − p'], [2, -1, F(4, 3), '2p − q']]); return H('math', '아는 로그로 나타내기', `log<sub>a</sub> 2 = p and log<sub>a</sub> 3 = q, where a > 0 and a ≠ 1.`, '수를 2와 3의 곱으로 쪼개요.',
  P('m3', `Express log<sub>a</sub> ${v} in terms of p and q.`, 'p와 q로 나타내세요.', ['소인수', `${v} = 2${S(i)} × 3${S(j)}`], ['답', `${i === 1 ? '' : i}p + ${j === 1 ? '' : j}q`]),
  P('m3', `Express log<sub>a</sub> ${w[2]} in terms of p and q.`, 'p와 q로 나타내세요.', ['나눗셈은 뺄셈', 'log of a quotient = difference of the logs'], ['답', w[3]])); },
hm174: r => { const b = r.p([2, 3, 5]), k = r.p([1, 2, 3].filter(x => b < 5 || x < 3)), t = 3 * k; return H('math', '밑이 다른 로그 방정식', '', '',
  P('m3', `Solve log<sub>${b}</sub> x + log<sub>${b * b}</sub> x = ${t}. You must show all your working.`, '밑이 다른 로그를 하나로 맞춰 푸세요.', ['밑 바꾸기', `log<sub>${b * b}</sub> x = ${F(`log<sub>${b}</sub> x`, `log<sub>${b}</sub> ${b * b}`)}`], ['정리', `= ${F(1, 2)} log<sub>${b}</sub> x`], ['식', `${F(3, 2)} log<sub>${b}</sub> x = ${t}, so log<sub>${b}</sub> x = ${2 * k}`], ['답', `x = ${b ** (2 * k)}`])); },
hm175: r => { const a = r.p([2, 3]), k = r.p([1, 2, 3]), c0 = r.p([4, 5, 9]), x0 = r.p([2, 3]); return H('math', '로그를 벗겨 식 바꾸기', `ln y = ${a} ln x + ln ${c0} − ${k}.`, 'ln을 하나로 모은 다음 벗겨요.',
  P('m3', 'Express y in terms of x, without logarithms.', 'y를 로그 없이 x로 나타내세요.', ['하나로 모음', `ln y = ln(${c0}x${S(a)}) − ${k}`], ['지수로', `y = e${S(`ln(${c0}x${'²³'[a - 2]}) − ${k}`)}`], ['답', `y = ${c0}e${S(-k)}x${S(a)}`]),
  P('m3', `Find the exact value of y when x = ${x0}.`, `x = ${x0}일 때 정확한 값은?`, ['답', `y = ${c0 * x0 ** a}e${S(-k)}`])); },
hm176: r => { const b = r(1, 4), m = r(2, 4), a = m * m - (b + m), x1 = b + m, x2 = b + 1 - m; return H('math', '루트가 든 방정식', '', '',
  P('m3', `Solve √(x${sg(a)}) = x − ${b}. You must check your answers.`.replace('√(x)', '√x'), '루트가 든 방정식을 풀고 확인하세요.', ['제곱', `x${sg(a)} = (x − ${b})²`], ['이차방정식', `x² − ${2 * b + 1}x${sg(b * b - a)} = 0`], ['두 근', `x = ${x1} or x = ${n(x2)}`], ['확인', `x = ${n(x2)} makes the right-hand side ${n(x2 - b)}, which is negative, so x = ${x1} only.`])); },
hm177: r => { const a = r.p([1, 2, 3]), b = r(1, 5), aa = a === 1 ? '' : a; return H('math', '정의로 세제곱 미분하기', '', '',
  P('m10', `f(x) = ${aa}x³ − ${b === 1 ? '' : b}x. Use first principles to find f′(x).`, '미분의 정의로 구하세요.', ['펼침', '(x + h)³ = x³ + 3x²h + 3xh² + h³'], ['차이', `f(x + h) − f(x) = ${3 * a}x²h + ${3 * a}xh² + ${aa}h³ − ${b === 1 ? '' : b}h`], ['h로 나눔', `${3 * a}x² + ${3 * a}xh + ${aa}h² − ${b}`], ['극한', `As h → 0, f′(x) = ${3 * a}x² − ${b}.`])); },
hm178: r => { const k = r.p([1, 2, 3, 4, 6]), p = r.p([1, 2]); return H('math', '정의로 분수 함수 미분하기', '', '',
  P('m10', `f(x) = ${F(k, 'x')}, where x ≠ 0. Use first principles to show that f′(x) = −${F(k, 'x²')}.`, '미분의 정의로 보이세요.', ['차이', `${F(k, 'x + h')} − ${F(k, 'x')}`], ['통분', F(`−${k === 1 ? '' : k}h`, 'x(x + h)')], ['h로 나누고 극한', `−${F(k, 'x(x + h)')} → −${F(k, 'x²')} as h → 0`]),
  P('m16', `Find the equation of the tangent at x = ${p}.`, `x = ${p}에서 접선은?`, ['점과 기울기', `${`(${p}, ${fr(k, p)})`}, gradient ${fr(-k, p * p)}`], ['식', `y = ${fr(-k, p * p) === '−1' ? '−' : fr(-k, p * p)}x + ${fr(2 * k, p)}`])); },
hm179: r => { const x = r(1, 5), y = r.p([-1, 1, 2, 3]), a = x + 2 * y, b = 2 * x - y; return H('math', '지수로 된 연립방정식', '', '',
  P('m3', `Solve the simultaneous equations 2${S('x')} × 4${S('y')} = ${a >= 0 ? 2 ** a : F(1, 2 ** -a)} and ${F(`9${S('x')}`, `3${S('y')}`)} = ${b >= 0 ? k3(3 ** b) : F(1, 3 ** -b)}.`, '밑을 같게 해서 푸세요.', ['밑을 2로', `2${S('x + 2y')} = 2${S(a)}`], ['밑을 3으로', `3${S('2x − y')} = 3${S(b)}`], ['연립', `x + 2y = ${n(a)} and 2x − y = ${n(b)}`], ['x', `5x = ${n(a + 2 * b)}, so x = ${x}`], ['y', `y = ${n(y)}`])); },
hm180: r => { const R = r.p([5, 6, 8, 10, 12]), t = r.p([1.2, 1.5, 1.8, 2, 2.2]), ch = 2 * R * Math.sin(t / 2); return H('math', '잘라 낸 활꼴의 둘레', `A chord AB divides a circle with centre O and radius ${R} cm into two parts. Angle AOB = ${t} radians.`, '작은 쪽 조각(활꼴)을 살펴요.',
  P('m9', 'Find the length of the chord AB, to 3 significant figures.', '현 AB의 길이는?', ['코사인 법칙이나 반각', `2 × ${R} × sin ${n(t / 2)}`], ['답', `${s3(ch)} cm`]),
  P('m9', 'Find the perimeter of the smaller part.', '작은 조각의 둘레는?', ['호', `${R} × ${t} = ${n(R * t)} cm`], ['답', `${s3(R * t + ch)} cm`]),
  P('m9', 'Find the area of the larger part.', '큰 조각의 넓이는?', ['작은 조각', `${F(1, 2)} × ${R * R}(${t} − sin ${t}) = ${s3(R * R * (t - Math.sin(t)) / 2)} cm²`], ['답', `${s3(Math.PI * R * R - R * R * (t - Math.sin(t)) / 2)} cm²`])); },
hm181: r => { const [w, ko] = r.k([['A running track has a curved part', '달리기 트랙의 굽은 곳'], ['A garden has a curved path', '정원의 굽은 길'], ['A road bends', '굽은 도로'], ['A theatre has a curved block of seats', '극장의 굽은 좌석 구역']]), a = r.p([10, 12, 15, 20]), d = r.p([3, 4, 5]), t = r.p([.8, 1.2, 1.5]), b = a + d; return H('math', '굽은 띠의 넓이와 둘레', `${w}. It is the region between two arcs with the same centre. The inner radius is ${a} m, the width is ${d} m, and the angle at the centre is ${t} radians.`, `${ko}이에요. 큰 부채꼴에서 작은 부채꼴을 빼요.`,
  P('m9', 'Find the area of the region.', '넓이는?', ['뺌', `${F(1, 2)} × ${b}² × ${t} − ${F(1, 2)} × ${a}² × ${t}`], ['답', `${n((b * b - a * a) * t / 2)} m²`]),
  P('m9', 'Find the perimeter of the region.', '둘레는?', ['두 호', `${n(b * t)} m and ${n(a * t)} m`], ['답', `${n(b * t)} + ${n(a * t)} + 2 × ${d} = ${n((a + b) * t + 2 * d)} m`]),
  P('m9', 'How much further is it along the outer arc than along the inner arc?', '바깥 호는 안쪽 호보다 얼마나 더 긴가요?', ['답', `${d} × ${t} = ${n(d * t)} m`])); },
hm182: r => { const [a, b] = r.p([[4, 6], [5, 8], [6, 9], [3, 5], [6, 10]]), Pm = 2 * (a + b), A = a * b, t = R => Pm / R - 2, ok = [a, b].filter(R => t(R) < 2 * Math.PI && t(R) > 0); return H('math', '둘레와 넓이로 부채꼴 찾기', `A sector has perimeter ${Pm} cm and area ${A} cm². Its radius is r cm and its angle is θ radians.`, '두 조건으로 r과 θ를 구해요.',
  P('m9', `Show that r² − ${a + b}r + ${A} = 0.`, '방정식을 보이세요.', ['둘레', `rθ = ${Pm} − 2r`], ['넓이', `${F(1, 2)}r(${Pm} − 2r) = ${A}, so r² − ${a + b}r + ${A} = 0`]),
  P('m9', 'Find the two possible values of r and the matching values of θ.', 'r과 θ의 두 값은?', ['r', `r = ${a} or r = ${b}`], [`r = ${a}일 때`, `θ = ${s3(t(a))}`], [`r = ${b}일 때`, `θ = ${s3(t(b))}`])); },
hm183: r => { const [w, ko] = r.k([['Three friends each take one shot at a target', '세 친구가 과녁을 한 번씩 쏴요'], ['Three alarms work separately', '경보기 세 대가 따로 울려요'], ['Three students each try the same puzzle alone', '세 학생이 같은 퍼즐을 혼자 풀어요']]), a = r.p([.4, .5, .6]), b = r.p([.7, .8]), p = r.p([.2, .3, .5]), no = (1 - a) * (1 - b) * (1 - p), one = a * (1 - b) * (1 - p) + (1 - a) * b * (1 - p) + (1 - a) * (1 - b) * p; return H('math', '셋 가운데 몇이나 성공할까', `${w}. The probabilities of success are ${a}, ${b} and p, and they are independent. The probability that nobody succeeds is ${n(no, 4)}.`, `${ko}. 한 사람의 확률만 몰라요.`,
  P('m7', 'Find the value of p.', 'p를 구하세요.', ['식', `${n(1 - a)} × ${n(1 - b)} × (1 − p) = ${n(no, 4)}`], ['답', `p = ${p}`]),
  P('m7', 'Find the probability that at least one succeeds.', '적어도 하나가 성공할 확률은?', ['답', `1 − ${n(no, 4)} = ${n(1 - no, 4)}`]),
  P('m7', 'Find the probability that exactly one succeeds.', '꼭 하나만 성공할 확률은?', ['세 경우', 'Add the three cases.'], ['식', `${a} × ${n(1 - b)} × ${n(1 - p)} + ${n(1 - a)} × ${b} × ${n(1 - p)} + ${n(1 - a)} × ${n(1 - b)} × ${p}`], ['답', n(one, 4)]),
  P('m7', 'State what “independent” means here, and whether it is realistic.', '‘독립’의 뜻과 현실적인지 쓰세요.', ['뜻', 'The result of one does not change the probability for another.'])); },
hm184: r => { const [w, th, ko] = r.k([['A box holds', 'keys, and only one of them opens the door', '열쇠'], ['A drawer holds', 'batteries, and only one of them works', '건전지'], ['A tin holds', 'seeds, and only one of them is blue', '씨앗']]), N = r(5, 9); return H('math', '몇 번째에 찾을까', `${w} ${N} ${th}. They are tried one at a time in random order, without putting any back.`, `${ko}를 하나씩 확인하고 다시 넣지 않아요.`.replace('씨앗를', '씨앗을'),
  P('m7', 'Find the probability that the right one is found on the first try, and on the second try.', '첫 번째와 두 번째에 찾을 확률은?', ['첫 번째', F(1, N)], ['두 번째', `${F(N - 1, N)} × ${F(1, N - 1)} = ${F(1, N)}`]),
  P('m7', 'Show that the probability for the third try is the same.', '세 번째도 같음을 보이세요.', ['식', `${F(N - 1, N)} × ${F(N - 2, N - 1)} × ${F(1, N - 2)} = ${F(1, N)}`]),
  P('m7', 'Find the probability that at least three tries are needed.', '적어도 세 번 해야 할 확률은?', ['처음 두 번 실패', `${F(N - 1, N)} × ${F(N - 2, N - 1)}`], ['답', fr(N - 2, N)]),
  P('m7', 'If each one were put back after trying it, would the probability for the second try change? Explain.', '다시 넣는다면 두 번째 확률이 바뀌나요?', ['답', `Yes. It would be ${F(N - 1, N)} × ${F(1, N)} = ${F(N - 1, N * N)}, because the wrong one could be tried again.`])); }
});
P1C.push('hm154', 'hm155');
for (const [i, L] of Object.entries({ 0: [170, 171, 172], 1: [173, 174, 175], 3: [176], 4: [177, 178], 5: [179], 6: [180, 181, 182], 14: [183, 184] })) NS1[i].push(...L.map(x => 'hm' + x));
}

;
/* 모의고사에서 같은 유형이 일찍 되풀이되던 경영·경제를 채우는 에세이 16편과 자료 문제 8개.
   에세이: # 번호 과목 단원 제목 / Q 질문 :: 우리말 / k 핵심어 / i 첫 문단 / A 찬성, B 반대 (문장|우리말 ;; …) / c 결론 / f, g 더할 근거 / + 찬성 둘째, - 반대 둘째 문단 / x C 답안 ~ 왜 점수를 못 받나 / s 사례 | 우리말 | 활용법 셋 */
{
let e; const add = t => { for (const l of t.trim().split('\n')) { const x = l.slice(2).trim(), P = x.split(' ;; ').map(y => y.split('|')), id = e && e.id;
  if (l[0] === '#') { const [n, s, u, ...r] = x.split(' '); e = { id: n, kind: 'e', s, u: u.split(','), t: r.join(' ') }; ESSAYS.push(e); ESF[n] = { C: [] }; CASES[n] = []; }
  else if (l[0] === 'Q') [e.q, e.ko] = x.split(' :: '); else if (l[0] === 'k') e.k = x.split(', '); else if (l[0] === 'i') e.i = x; else if (l[0] === 'c') e.c = x;
  else if (l[0] === 'A' || l[0] === 'B') { if (P.length !== 4 || P.some(y => y.length !== 2)) throw new Error('m3 ' + l); e[l[0]] = P; } else if (l[0] === 'f' || l[0] === 'g') e[l[0]] = x.split(' ;; ');
  else if (l[0] === '+') ESF[id].A2 = x.split(' | '); else if (l[0] === '-') ESF[id].B2 = x.split(' | '); else if (l[0] === 'x') { const p = x.split(' ~ '); if (p.length !== 2) throw new Error('m3 ' + l); ESF[id].C.push(p); }
  else if (l[0] === 's') { const [a, b, u] = x.split(' | '), U = u.split(' ; '); if (U.length !== 3) throw new Error('m3 ' + l); CASES[id].push({ t: a, ko: b, u: U }); } else throw new Error('m3 ' + l); } };
add(`
# wb35 biz b12 가맹점이냐 내 가게냐
Q Discuss whether a new entrepreneur should buy a franchise instead of starting an independent business. :: 처음 창업하는 사람이 독립 가게 대신 가맹점을 여는 것이 나은지 논하세요.
k franchise, franchisor, franchisee, royalty, brand
i A franchise gives an entrepreneur (the franchisee) the right to use the name and methods of an existing business (the franchisor) in return for payments.
A A franchise reduces the risk of failure.|가맹점은 실패할 위험을 줄인다. ;; Customers already know the brand, so sales can start quickly.|손님이 이미 상표를 알아 매출이 빨리 생긴다. ;; The franchisor also provides training, suppliers and national advertising.|본사가 교육, 납품업체, 전국 광고도 준다. ;; This is valuable for a new entrepreneur who has little experience.|경험이 적은 초보 창업자에게 큰 도움이 된다.
B However, a franchise is expensive and limits freedom.|하지만 가맹점은 비싸고 자유가 적다. ;; The franchisee pays a large fee at the start and a royalty on sales every month.|처음에 큰돈을 내고 달마다 매출의 일부를 낸다. ;; The royalty must be paid even when the shop makes a loss.|손해가 나도 로열티는 내야 한다. ;; The franchisee cannot change the menu, prices or design to suit local customers.|동네 손님에 맞게 메뉴나 값을 바꿀 수 없다.
c In conclusion, a franchise is usually better for someone with savings but little experience, because the lower risk is worth the royalty. An experienced person with an original idea should start an independent business, because the strict rules would remove the main advantage of the idea.
f Banks are often more willing to lend to a franchise with a proven record.|검증된 가맹점에는 은행이 돈을 더 쉽게 빌려줘요
g If another franchisee behaves badly, the reputation of every shop suffers.|다른 가맹점이 잘못하면 모든 가게의 평판이 나빠져요
+ A franchise can also make it easier to obtain finance. | A bank can study the results of similar shops in other towns. | The forecast is therefore more reliable than one for a completely new idea. | The entrepreneur may receive a larger loan or a lower interest rate.
- The success of the shop also depends on other people. | If one franchisee sells unsafe food, customers may avoid the whole brand. | The franchisor may also open another shop nearby or decide not to renew the contract. | The entrepreneur could lose the business even after years of good work.
x A franchise is a famous shop like a burger restaurant. ~ 예만 들었어요. 이름과 방법을 쓸 권리를 돈 내고 산다는 관계를 쓰세요.
x It is safer because it is famous. ~ 왜 안전한지 이으세요. 이미 아는 상표라 매출이 빨리 생기고 초기 손실이 줄어요.
x But you must pay money. ~ 어떤 돈인지 나누세요. 처음 내는 가맹비와 매출에서 떼는 로열티예요.
x The owner has no freedom. ~ 너무 셌어요. 무엇을 못 바꾸는지, 그게 왜 손해인지 쓰세요.
x I think a franchise is better. ~ 어떤 창업자에게 나은지 조건을 다세요. 경험과 저축이 갈림길이에요.
s {Priya|Tomas} has saved {1:£45,000|£60,000} and has never run a business. A coffee franchise costs {1:£40,000|£55,000} to join and takes {8%|10%} of sales. {1:Nine|Eight} out of ten of its shops are still open after five years. Only about half of independent cafés last that long. | 창업 경험이 없는 사람이에요. 가맹점은 거의 다 살아남지만 비싸요. | 살아남는 비율을 견주어 위험이 작다고 써요 ; 저축을 거의 다 써서 남는 현금이 적다는 점을 지적해요 ; 로열티는 이윤이 아니라 매출에서 떼는 돈이라고 써요
s {Chef Noor|Chef Luca} has worked in restaurants for {15|18} years and has created a menu that local people already ask for at weekend markets. A pizza franchise would not allow any of these dishes. The franchise fee is {1:£70,000|£85,000}, but a small independent kitchen would cost {1:£35,000|£42,000}. | 경력이 길고 자기만의 메뉴가 있는 요리사예요. | 경험이 많아 본사의 도움이 덜 필요하다고 써요 ; 자기 메뉴가 경쟁력인데 가맹점은 그걸 막아요 ; 비용이 절반인 점을 결론의 근거로 써요
# wb36 biz b14 PESTEL은 쓸모가 있을까
Q Evaluate the usefulness of PESTEL analysis to a business that is planning to sell in a new country. :: 새 나라에 진출하려는 회사에 PESTEL 분석이 얼마나 쓸모 있는지 평가하세요.
k PESTEL, external environment, legal, economic, strategy
i PESTEL is a framework for studying the external environment: political, economic, social, technological, environmental and legal factors.
A PESTEL helps a business to see risks before it spends money.|PESTEL은 돈을 쓰기 전에 위험을 보게 해 준다. ;; Laws, taxes and customs may be very different from those at home.|법, 세금, 관습이 우리나라와 많이 다를 수 있다. ;; For example, a food company may have to change its labels or ingredients.|예를 들어 식품 회사는 표시나 재료를 바꿔야 할 수 있다. ;; Finding this early is much cheaper than changing the product after the launch.|미리 알면 출시한 뒤에 바꾸는 것보다 훨씬 싸다.
B However, a PESTEL analysis can be long without giving a clear answer.|하지만 PESTEL은 길기만 하고 답은 안 줄 수 있다. ;; It lists many factors but does not show which are the most important.|요인을 늘어놓을 뿐 무엇이 중요한지 안 알려 준다. ;; Conditions such as exchange rates can change within weeks.|환율 같은 조건은 몇 주 만에 바뀐다. ;; An old analysis may therefore lead to a poor decision.|그래서 오래된 분석은 나쁜 결정을 부를 수 있다.
c Overall, PESTEL is a useful starting point for entering a new country, because the external environment is unfamiliar. It is most useful when managers choose the few factors that matter most, update them regularly and combine them with market research and a SWOT analysis.
f It encourages managers from different departments to share what they know.|여러 부서가 아는 것을 나누게 해요
g It says nothing about competitors or the strengths of the business itself.|경쟁사나 회사 자신의 강점은 안 다뤄요
+ PESTEL can also reveal opportunities, not only risks. | An ageing population or a new free trade agreement may increase demand. | A business that notices the change first can enter the market before its rivals. | The analysis therefore supports growth as well as safety.
- The framework also ignores two important questions. | It does not study competitors, who may already control the best shops and suppliers. | It also says nothing about whether the business has enough money or skills. | Managers who use only PESTEL could enter an attractive market and still fail.
x PESTEL means political, economic, social, technological, environmental and legal. ~ 풀어 쓴 것만으로는 점수가 거의 없어요. 바깥 환경을 살피는 도구라고 쓰세요.
x The company can know the country. ~ 무엇을 알게 되고 그래서 무엇을 다르게 하는지 쓰세요. 법 → 포장 변경처럼요.
x It takes a lot of time. ~ 시간이 왜 문제인지 이으세요. 분석하는 동안 환율이 바뀌면 결과가 낡아요.
x It is useful for all businesses. ~ 질문의 회사는 새 나라에 가려는 회사예요. 낯선 환경이라는 점을 쓰세요.
x So PESTEL is good. ~ 얼마나, 어떤 조건에서인지 쓰세요. 중요한 몇 가지를 고르고 SWOT과 함께 쓸 때예요.
s {Bright Bikes|Volt Scooters} wants to sell electric {bicycles|scooters} in {Lorania|Westmark}. A PESTEL report shows that the government pays {1:20%|25%} of the price for buyers, but only for vehicles with a speed limit of {20|25} km/h. The company’s model is faster. | 보조금이 있지만 속도 제한이 걸려 있어요. | 정책과 법 요인이 제품을 바꾸게 만든다고 써요 ; 미리 안 덕분에 아낀 비용을 말해요 ; 경쟁사와 원가는 이 보고서가 안 알려 준다고 덧붙여요
s A sauce company spent {four|five} months writing a {1:90-page|120-page} PESTEL report about {Tolmar|Estavia}. During that time the currency lost {1:18%|22%} of its value and two large rivals entered the market. The report did not mention either rival. | 긴 보고서를 쓰는 동안 상황이 바뀌었어요. | 분석이 빨리 낡는다고 써요 ; 경쟁사를 안 다루는 약점을 사례로 보여요 ; 짧게 쓰고 자주 고치라고 제안해요
# wb37 biz b19 비싸게 내놓고 천천히 내릴까
Q Discuss whether a manufacturer should launch a new games console with a price skimming strategy. :: 새 게임기를 처음에 비싸게 파는 전략(스키밍)이 좋은지 논하세요.
k price skimming, development costs, early adopters, competitors, demand
i Price skimming means setting a high price when a product is launched and reducing it later.
A Skimming helps the manufacturer to recover its development costs quickly.|개발비를 빨리 되찾을 수 있다. ;; A new console can take years to design, so the business has spent large sums before the first sale.|게임기는 몇 년을 개발하니 팔기 전에 큰돈을 쓴다. ;; Keen gamers want to own it first and are willing to pay more.|열성 팬은 먼저 갖고 싶어 더 낸다. ;; The high profit per unit provides cash for games and advertising.|하나당 큰 이윤으로 게임과 광고에 쓸 돈이 생긴다.
B However, a high price reduces the number of buyers.|하지만 값이 비싸면 사는 사람이 적다. ;; Game developers prefer to make games for consoles that many people own.|게임 회사는 많이 팔린 기계용 게임을 만들고 싶어 한다. ;; With few games, the console becomes less attractive, even to loyal fans.|게임이 적으면 팬에게도 매력이 줄어든다. ;; A rival with a cheaper console could therefore take most of the market.|그래서 더 싼 경쟁사가 시장을 차지할 수 있다.
c In conclusion, skimming is suitable if the console has features that no rival can offer and if supply is limited at first. If a similar console is already on sale, the manufacturer should choose a lower price, because the number of users matters more than the profit on each unit.
f A high price can suggest high quality.|비싼 값은 품질이 좋다는 인상을 줘요
g Early customers may feel cheated when the price falls.|값이 내리면 먼저 산 손님이 속았다고 느껴요
+ Skimming can also match limited supply. | In the first months, a factory may not be able to produce enough units. | A high price reduces demand to the level that the factory can meet. | The business avoids empty shelves and earns more from each console.
- Price cuts can also damage customer relations. | People who paid the full price may feel cheated a few months later. | Other customers may learn to wait for the next price cut instead of buying now. | This could slow sales at the most important time.
x Skimming is a high price. ~ 절반만 맞아요. 처음에 높게 시작해서 나중에 내린다는 것까지 써야 해요.
x The company gets more money. ~ 매출인지 하나당 이윤인지 나누세요. 그 돈으로 무엇을 되찾는지도요.
x Some people cannot buy it. ~ 그래서 게임기에 왜 더 나쁜지 쓰세요. 쓰는 사람이 적으면 게임도 적게 나와요.
x Penetration pricing is better. ~ 견준 것은 좋지만 까닭이 없어요. 경쟁사가 있을 때 쓰는 사람 수가 중요하다고 쓰세요.
x It depends on the company. ~ 무엇에 달렸는지 두 가지를 대세요. 특별한 기능과 처음 물량이에요.
s {Nova|Orbit} spent {1:£180m|£240m} on a console with a new type of {screen|controller}. It holds the patent for {eight|ten} years. The factory can make only {1:300,000|400,000} units before December, but {1:900,000|1.1 million} people have asked to be told when it goes on sale. | 특허가 있고 물량이 모자라요. | 특허가 경쟁을 막아 높은 값이 가능하다고 써요 ; 원하는 사람이 물량의 세 배쯤이라고 계산해요 ; 물량이 늘면 값을 내리라고 때를 정해요
s {PlayBox|Gamio} plans to launch at {1:£499|£549}. A rival console with similar power already sells for {1:£379|£399} and has {40|55} million users. {1:Three|Four} large game studios say that they will wait to see how many people buy the new console. | 이미 싼 경쟁 제품이 있고 게임 회사들이 눈치를 봐요. | 값 차이를 숫자로 써요 ; 쓰는 사람 수와 게임 수가 서로를 키운다고 설명해요 ; 낮은 값으로 시작하고 게임에서 이윤을 내라고 제안해요
# wb38 biz b21,b5 원가보다 싼 주문을 받을까
Q Discuss whether a hotel should accept a group booking at a price below its normal total cost per room. :: 호텔이 방 하나의 총원가보다 싼 값의 단체 예약을 받아야 하는지 논하세요.
k contribution, fixed costs, variable costs, spare capacity, brand image
i Contribution is the selling price minus the variable cost. It helps to pay the fixed costs of a business.
A The hotel should accept if the price is higher than the variable cost.|값이 변동비보다 크면 받아야 한다. ;; Fixed costs, such as rent and managers’ salaries, must be paid even when rooms are empty.|임대료와 관리자 월급은 방이 비어도 내야 한다. ;; Each occupied room therefore makes a positive contribution.|그래서 찬 방 하나하나가 공헌이익을 낸다. ;; An empty room earns nothing, and the chance to sell that night is lost for ever.|빈방은 아무것도 못 벌고 그 밤은 다시 팔 수 없다.
B However, low prices can create problems for the main business.|하지만 싼 값은 본업에 문제를 만들 수 있다. ;; Regular guests may discover the lower price and ask for the same discount.|단골이 알게 되면 같은 할인을 요구할 수 있다. ;; If demand is high, the group could also take rooms from guests who would pay the full price.|손님이 많은 때라면 제값을 낼 손님의 방을 빼앗는다. ;; The hotel would then lose more than it gains.|그러면 얻는 것보다 잃는 것이 크다.
c Overall, the hotel should accept the booking in a quiet month, because each room makes a contribution that would otherwise be lost. It should refuse in the busy season, and in both cases it should keep the terms private so that normal prices are protected.
f Guests may also spend money in the restaurant and bar.|손님이 식당과 바에서도 돈을 써요
g All bookings together must still cover the fixed costs in the long run.|길게 보면 모든 예약이 고정비까지 내야 해요
+ The group may also bring other income. | Its members will probably buy breakfast, drinks and parking. | Some may return later as normal guests if they enjoy their stay. | The total benefit can therefore be larger than the contribution from the rooms alone.
- The hotel cannot sell every room at this price. | In the long run, total revenue must cover fixed costs as well as variable costs. | If managers use low prices too often, the hotel could be full and still make a loss. | Special prices should therefore remain rare.
x The price is lower than the cost, so the hotel loses money. ~ 총원가와 변동비를 섞었어요. 고정비는 방이 비어도 나가니 변동비와 견주세요.
x Contribution is profit. ~ 달라요. 공헌이익은 고정비를 내는 데 보태는 돈이고, 고정비를 다 낸 뒤에야 이윤이에요.
x The hotel can get more customers. ~ 언제인지가 빠졌어요. 빈방이 있을 때만 맞는 말이에요.
x Other guests will be angry. ~ 그래서 무슨 일이 생기는지 쓰세요. 같은 할인을 요구해 평소 매출이 줄어요.
x It should accept because some money is better than no money. ~ 방향은 맞아요. 한가한 때인지, 바쁜 때인지로 결론을 나누세요.
s A {120-room|150-room} hotel is only {1:35%|40%} full in {February|November}. The normal price is {1:£90|£100}, total cost is {1:£70|£78} a room and variable cost is {1:£18|£22}. A {choir|cycling club} offers {1:£45|£50} a room for {40|50} rooms for three nights. | 한가한 달이고, 제안한 값은 변동비보다 커요. | 방 하나의 공헌이익을 계산해요 ; 방 수와 밤 수를 곱해 전체를 구해요 ; 빈방이 충분해 제값 손님을 안 밀어낸다고 써요
s During a {music festival|football final}, a hotel is normally full at {1:£160|£190} a room. A company wants {30|35} rooms at {1:£95|£110}. Variable cost is {1:£25|£30} a room. The company says that it may book again next year. | 가장 바쁜 때에 싸게 달라고 해요. | 한 방마다 놓치는 돈을 계산해요 ; 다시 온다는 말이 약속은 아니라고 지적해요 ; 다른 주에 할인해 주는 대안을 제안해요
# wb39 biz b6 현금을 어떻게 돌게 할까
Q Discuss the best way for a small manufacturer to improve its cash flow. :: 작은 제조회사가 현금흐름을 좋게 하는 가장 좋은 방법을 논하세요.
k cash flow, trade credit, overdraft, inventory, debt factoring
i Cash flow is the movement of money into and out of a business. A profitable business can still fail if it cannot pay its bills on time.
A The business can collect money from its customers more quickly.|손님에게서 돈을 더 빨리 받을 수 있다. ;; It could offer a small discount to customers who pay within ten days.|열흘 안에 내면 조금 깎아 줄 수 있다. ;; This solves the cause of the problem, because cash arrives sooner.|현금이 빨리 들어와 문제의 원인을 푼다. ;; It costs less than borrowing for a long time.|오래 빌리는 것보다 싸다.
B However, strict payment terms could reduce sales.|하지만 결제 조건이 까다로우면 매출이 줄 수 있다. ;; Large customers may move to a supplier that gives them more time.|큰 손님은 시간을 더 주는 업체로 옮길 수 있다. ;; An overdraft may be a better answer to a problem that lasts only a few weeks.|몇 주짜리 문제라면 당좌대월이 나을 수 있다. ;; It is flexible, but the interest rate is high and the bank can end it at any time.|유연하지만 이자가 높고 은행이 언제든 끊을 수 있다.
c In conclusion, the best method depends on the cause. If customers pay late, faster collection is the best long-term answer. If the gap is short and predictable, an overdraft is enough. A small manufacturer should also prepare a monthly forecast, because it shows which problem it really has.
f Holding less inventory frees cash.|재고를 줄이면 묶인 현금이 풀려요
g Leasing machines avoids one large payment but costs more in total.|기계를 빌리면 한 번에 큰돈은 안 나가지만 모두 합치면 더 비싸요
+ The manufacturer can also reduce its inventory. | Materials and finished goods that stay in the warehouse are cash that cannot be used. | Smaller and more frequent orders would reduce this amount. | Storage costs would fall at the same time.
- Lower inventory also carries a risk. | A small manufacturer has little power over its suppliers. | One late delivery could stop production and disappoint an important customer. | The lost sale could damage cash flow more than the inventory did.
x Cash flow is how much profit the company has. ~ 틀렸어요. 돈이 드나드는 때의 이야기예요. 이윤이 나도 현금이 없을 수 있어요.
x The company should sell more. ~ 외상으로 더 팔면 오히려 현금이 더 묶여요. 돈을 받는 때를 바꾸세요.
x It can use an overdraft. ~ 언제 알맞은지 쓰세요. 짧은 틈에는 좋지만 이자가 높아요.
x It should pay suppliers late. ~ 가능하지만 대가를 쓰세요. 신뢰를 잃고 이른 결제 할인을 놓쳐요.
x The best way is all of them. ~ 고르라는 질문이에요. 원인을 먼저 나누고 거기에 맞는 하나를 고르세요.
s A {furniture|packaging} maker has sales of {1:£900,000|£1.1m} and a profit of {1:£70,000|£85,000}. Customers take {1:75|80} days to pay, but suppliers want their money after {30|28} days. It has used its {1:£40,000|£50,000} overdraft limit for {seven|nine} months. | 받는 데는 두 달 반, 내는 데는 한 달이에요. | 받는 날과 내는 날의 차이를 계산해요 ; 당좌대월을 몇 달째 쓰니 짧은 문제가 아니라고 판단해요 ; 일찍 내면 할인해 주는 방법을 추천해요
s A company that makes {garden chairs|paddling pools} sells {80%|85%} of its goods between {May and July|April and July}. Customers pay within {two weeks|ten days}. It must buy materials in {January|February} and has {1:£20,000|£25,000} less than it needs until May. | 여름에만 팔리고 겨울에 재료를 사요. | 해마다 되풀이되고 미리 알 수 있는 틈이라고 써요 ; 짧은 당좌대월이 알맞다고 판단해요 ; 납품업체와 결제 날을 의논하는 대안을 더해요
# wb40 biz b15 주주가 먼저일까 직원이 먼저일까
Q Discuss whether a business should put the interests of its employees before those of its shareholders. :: 회사가 주주보다 직원의 이익을 앞에 두어야 하는지 논하세요.
k stakeholders, shareholders, employees, conflict, long-term profit
i Shareholders own a company and want a good return. Employees are also stakeholders, and they want fair pay, safe work and job security.
A Treating employees well can improve the performance of the business.|직원을 잘 대하면 회사의 성과가 좋아질 수 있다. ;; Workers who feel respected are less likely to leave.|존중받는 직원은 덜 떠난다. ;; The business saves the cost of recruiting and training new staff.|새로 뽑고 가르치는 비용을 아낀다. ;; In the long run, higher productivity benefits the shareholders as well.|길게 보면 생산성이 올라 주주에게도 좋다.
B However, managers have a duty to the owners of the company.|하지만 경영자는 주인에게 책임이 있다. ;; If wages rise without higher productivity, costs increase and profit falls.|생산성 없이 임금만 오르면 비용이 늘고 이윤이 준다. ;; Shareholders may then sell their shares or replace the managers.|주주가 주식을 팔거나 경영자를 바꿀 수 있다. ;; The company could also find it harder to raise money for new investment.|새 투자에 쓸 돈을 모으기도 어려워진다.
c Overall, the two groups are not always in conflict. A business should meet the basic needs of its employees first, because this supports long-term profit. However, when survival is in danger, it may have to accept lower pay or fewer jobs in order to protect the whole company.
f Good treatment of staff improves the public image.|직원을 잘 대하면 회사 이미지가 좋아져요
g Customers and the local community also have interests.|손님과 지역 사회의 이익도 있어요
+ Good treatment of employees also attracts customers and new staff. | News about unfair working conditions spreads quickly online. | A business with a good reputation receives more applications and can choose better people. | This is an advantage that rivals cannot copy quickly.
- The choice is also not only between two groups. | Customers want low prices, and suppliers want to be paid on time. | If the business gives most of its income to employees, prices may rise and customers may leave. | Managers therefore have to balance all the stakeholders.
x Shareholders are people who buy from the company. ~ 그건 손님이에요. 주주는 회사의 일부를 가진 주인이에요.
x Employees are important because they work. ~ 그래서 회사에 무엇이 좋아지는지 이으세요. 이직이 줄고 비용이 줄어요.
x The company should give more money to workers. ~ 그 돈이 어디서 나오는지 쓰세요. 배당이나 투자가 줄어요.
x Shareholders only want money. ~ 단기와 장기를 나누세요. 길게 보는 주주는 직원 투자를 지지할 수 있어요.
x Both are important. ~ 맞지만 결론이 아니에요. 언제 누구를 앞에 둘지 기준을 대세요.
s A {supermarket|parcel company} made a record profit of {1:£320m|£410m}. It paid {1:60%|65%} of it to shareholders. {1:31%|36%} of its staff left during the year, and replacing each person cost {£2,200|£2,600}. A rival that pays {£1|£1.20} an hour more loses only {1:12%|14%}. | 이윤은 최고인데 직원이 많이 떠나요. | 이직률을 경쟁사와 견주어요 ; 새로 뽑는 비용을 숨은 손실로 써요 ; 시급을 조금 올리는 비용과 견주라고 해요
s A {steel|glass} company has made a loss for {three|four} years. It employs {1:2,400|3,100} people. Its bank will lend more only if wages are frozen and {1:300|420} jobs are cut. Without the loan it will run out of cash in {five|six} months. | 회사가 문을 닫을 위기예요. | 살아남는 것이 직원 대부분에게도 이익이라고 써요 ; 줄이는 일자리를 전체와 견주어요 ; 희망퇴직이나 경영진 보수 삭감 같은 공정한 방법을 제안해요
# wb41 biz b24 본사가 정할까 가게가 정할까
Q Evaluate whether a chain of restaurants should make its important decisions centrally. :: 식당 체인이 중요한 결정을 본사에서 해야 하는지 평가하세요.
k centralisation, decentralisation, delegation, consistency, local knowledge
i In a centralised business, senior managers at head office make the important decisions. In a decentralised business, local managers have more authority.
A Centralisation gives customers the same experience everywhere.|중앙 집중은 어디서나 같은 경험을 준다. ;; Head office can set one menu, one design and one standard of quality.|본사가 메뉴, 디자인, 품질을 하나로 정한다. ;; Customers know what to expect, which builds trust in the brand.|손님이 무엇을 기대할지 알아 상표를 믿게 된다. ;; Buying for all the restaurants together also reduces the cost of ingredients.|모든 식당의 재료를 함께 사면 값도 싸진다.
B However, head office does not know every local market.|하지만 본사는 모든 동네를 알지 못한다. ;; Tastes, wages and rivals can be different in each town.|도시마다 입맛, 임금, 경쟁자가 다르다. ;; A local manager can react quickly, for example when a rival cuts its prices.|현장 관리자는 경쟁자가 값을 내리면 바로 대응할 수 있다. ;; More responsibility can also motivate good managers to stay.|책임이 커지면 좋은 관리자가 더 오래 남는다.
c In conclusion, a restaurant chain should centralise decisions about the brand, food safety and purchasing, because consistency is what it sells. It should let local managers decide on staff, opening hours and small promotions. A mixture is better than either extreme.
f Head office has specialists that one restaurant could not afford.|본사에는 식당 하나로는 못 둘 전문가가 있어요
g Decisions take longer when every question goes to head office.|물음마다 본사에 가면 결정이 느려져요
+ Head office can also employ specialists. | A single restaurant could not pay for a food scientist or a data analyst. | Their knowledge is shared by every branch at a low cost per restaurant. | This can improve quality and reduce waste across the whole chain.
- Central control can also slow the business down. | A local problem has to pass through several levels before anyone decides. | By the time that the answer arrives, the opportunity may have gone. | Skilled managers may become frustrated and leave.
x Centralised means that the office is in the centre of the city. ~ 결정할 권한이 어디 있느냐의 말이에요. 건물의 위치가 아니에요.
x All restaurants are the same, so it is good. ~ 왜 좋은지 쓰세요. 손님이 기대할 수 있어 상표를 믿어요.
x Local managers know more. ~ 무엇을 더 아는지 대세요. 동네의 입맛, 임금, 경쟁자예요.
x Delegation is good for motivation. ~ 이론과 이으면 더 좋아요. Herzberg의 책임감이나 Maslow의 존경 욕구예요.
x So both have advantages. ~ 어떤 결정은 본사, 어떤 결정은 현장인지 나눠서 끝내세요.
s A {noodle|burger} chain has {1:85|110} restaurants. Last year {1:14|19} managers changed the recipe or the size of the dishes to save money. Complaints rose by {1:26%|33%}, and one branch was closed for {two|three} weeks after a food safety problem. | 관리자들이 마음대로 바꿔서 품질이 흔들렸어요. | 맡긴 것이 상표를 해쳤다고 써요 ; 안전은 본사가 정해야 한다고 써요 ; 직원 배치 같은 결정은 그대로 맡기자고 균형을 잡아요
s Head office of a {coffee|sandwich} chain must approve every local offer, and this takes {1:five|six} weeks. When a rival opened beside the {Leeds|Bristol} branch with a half-price lunch, sales there fell by {1:22%|28%} before the manager was allowed to react. | 승인에 몇 주가 걸려 손님을 빼앗겼어요. | 걸린 시간과 떨어진 매출을 이어요 ; 관리자에게 작은 한도의 권한을 주자고 해요 ; 한도와 보고 규칙으로 통제를 지킨다고 써요
# wb42 biz b4 직접 만들까 맡길까
Q Discuss whether a furniture company should outsource its production to another business. :: 가구 회사가 생산을 다른 회사에 맡겨야 하는지 논하세요.
k outsourcing, fixed costs, quality control, flexibility, lead time
i Outsourcing means paying another business to do work that the company could do itself.
A Outsourcing can reduce costs and increase flexibility.|아웃소싱은 비용을 줄이고 유연하게 해 준다. ;; The company no longer needs a large factory, so its fixed costs fall.|큰 공장이 필요 없어 고정비가 준다. ;; It can order more in busy months and less in quiet ones.|바쁜 달에는 많이, 한가한 달에는 적게 시킬 수 있다. ;; Managers can then concentrate on design and marketing.|경영자는 디자인과 마케팅에 집중할 수 있다.
B However, the company loses direct control of quality.|하지만 품질을 직접 통제하지 못한다. ;; If the supplier uses cheaper wood, customers will blame the brand and not the supplier.|납품업체가 싼 나무를 쓰면 손님은 상표를 탓한다. ;; Delivery may also take longer, especially from another country.|특히 외국이면 배송도 오래 걸린다. ;; Returns and lost customers could cost more than the company saves.|반품과 떠난 손님이 아낀 돈보다 비쌀 수 있다.
c Overall, outsourcing is suitable for simple furniture that is sold mainly on price. If the brand is known for quality or special designs, production should stay inside the company. In either case, a clear contract and regular checks of the supplier are essential.
f The supplier may have better machines and more experience.|납품업체의 기계와 경험이 더 나을 수 있어요
g Closing a factory costs jobs and can damage the company’s image.|공장을 닫으면 일자리가 없어지고 이미지가 나빠져요
+ A specialist supplier may also do the work better. | It produces for many customers, so it can afford modern machines. | Its workers have more experience of the same task. | The furniture company gains these advantages without a large investment.
- Outsourcing can also create new risks. | The supplier learns the designs and could sell similar products to rivals. | If it closes or raises its prices, the company has no factory of its own. | The company therefore becomes dependent on another business.
x Outsourcing means moving to a cheap country. ~ 그건 offshoring이에요. 다른 회사에 맡긴다는 뜻이고 같은 나라일 수도 있어요.
x It is cheaper. ~ 어떤 비용이 왜 주는지 쓰세요. 공장의 고정비가 없어져요.
x The quality is bad. ~ 언제나 그런 건 아니에요. 직접 확인할 수 없다는 점과 상표가 책임진다는 점을 쓰세요.
x Workers will lose their jobs. ~ 회사에 미치는 영향으로 이으세요. 퇴직금, 이미지, 남은 직원의 사기예요.
x It should outsource because it saves money. ~ 어떤 가구인지로 나누세요. 싸고 단순한 것과 품질로 파는 것은 답이 달라요.
s {Oakley|Pinewood} sells simple {bookcases|desks}. Its own factory makes each one for {1:£62|£70}, and it is used at only {1:45%|50%} of capacity. A supplier offers the same product for {1:£44|£51}, delivered in {two|three} weeks. | 공장은 절반만 돌고, 맡기면 훨씬 싸요. | 하나당 아끼는 돈을 계산해요 ; 공장이 절반만 돌아 고정비가 비싸다고 써요 ; 표본을 검사하는 조건을 달아요
s A company is famous for handmade {tables|chairs} with a {20-year|25-year} guarantee, sold at {1:£900|£1,200}. When it outsourced one range, returns rose from {1:2%|3%} to {1:11%|13%}, and a magazine wrote that “the quality has gone”. | 품질로 이름난 회사가 맡겼다가 반품이 늘었어요. | 반품률의 변화를 써요 ; 상표가 품질인 회사에는 위험이 더 크다고 써요 ; 부품만 맡기고 조립은 직접 하자고 제안해요
# wb43 biz b27 조금씩 계속 고치기
Q Evaluate the use of kaizen (continuous improvement) in a factory. :: 공장에서 카이젠(끊임없는 개선)을 쓰는 것을 평가하세요.
k kaizen, continuous improvement, waste, employee involvement, motivation
i Kaizen means making many small improvements all the time, with ideas from every employee.
A Kaizen can increase efficiency without a large investment.|카이젠은 큰 투자 없이 효율을 높일 수 있다. ;; Workers use the machines every day, so they notice waste that managers do not see.|직원은 날마다 기계를 써서 관리자가 못 보는 낭비를 안다. ;; Moving a tool closer may save only a few seconds for each unit.|도구를 가까이 옮겨도 하나에 몇 초 아낄 뿐이다. ;; Over a year, thousands of small savings reduce the cost per unit.|한 해가 지나면 수천 번의 작은 절약이 단가를 낮춘다.
B However, kaizen depends on the attitude of the employees.|하지만 카이젠은 직원의 태도에 달려 있다. ;; They may be afraid that greater efficiency will lead to job losses.|효율이 오르면 일자리가 없어질까 봐 걱정할 수 있다. ;; If managers ignore their ideas, workers soon stop making suggestions.|관리자가 의견을 무시하면 곧 제안을 멈춘다. ;; Meetings and training also take time away from production.|회의와 교육은 생산할 시간도 빼앗는다.
c In conclusion, kaizen is very useful in a factory that repeats the same tasks, because small savings are multiplied many times. However, it only works if jobs are protected and ideas are really used. When technology changes completely, small steps are not enough and a large investment is needed.
f Involving workers can satisfy their need for esteem.|의견을 듣는 것은 존경 욕구를 채워 줘요
g Benefits appear slowly, so managers may lose patience.|효과가 천천히 나와 관리자가 못 기다릴 수 있어요
+ Kaizen can also improve motivation. | Employees see that their ideas are valued and change the workplace. | This can meet their need for esteem in Maslow’s hierarchy. | Motivated workers make fewer mistakes and are less likely to leave.
- Small steps may also be too slow. | If a rival installs robots that halve its costs, small improvements to old machines will not close the gap. | The business may continue to improve a process that should be replaced. | In this case, one large change is more suitable.
x Kaizen is a Japanese word for good quality. ~ 끊임없이 조금씩 개선한다는 뜻이에요. 모든 직원이 참여한다는 점도 쓰세요.
x Workers can give ideas. ~ 왜 직원의 의견이 쓸모 있는지 쓰세요. 날마다 그 일을 해서 낭비를 봐요.
x It saves money. ~ 작은 절약이 어떻게 커지는지 보이세요. 몇 초 × 수천 개예요.
x Some workers do not like it. ~ 까닭을 대세요. 일자리를 잃을까 봐, 또는 의견이 무시돼서예요.
x Every factory should use kaizen. ~ 어떤 공장에 잘 맞는지 나누세요. 같은 일을 되풀이하는 곳이에요.
s A {car parts|lighting} factory makes {1:4,000|5,000} units a day. Workers suggested {1:310|420} changes last year, and {1:180|260} were used. The time for each unit fell by {1:9|12} seconds. No jobs were lost, and staff received {£50|£80} for each idea used. | 제안을 실제로 쓰고 보상도 했어요. | 줄인 초에 하루 생산량을 곱해요 ; 쓴 제안의 비율로 믿음이 생겼다고 써요 ; 보상과 일자리 보장이 성공의 조건이라고 해요
s Managers of a {shoe|toy} factory asked for ideas in {March|April}. By {June|July}, workers had sent in {1:95|130}. Only {four|five} were used, and nobody explained why. In {1:September|October} the company cut {1:20|28} jobs. In the following month it received no ideas at all. | 의견을 무시하고 일자리를 줄였더니 제안이 끊겼어요. | 쓴 비율이 5%쯤이라고 계산해요 ; 일자리를 줄인 일이 믿음을 깼다고 써요 ; 답을 해 주고 일자리를 약속하는 것부터 하라고 제안해요
# wb44 biz b29 떠날지도 모르는데 가르칠까
Q Discuss whether a business should spend heavily on training when many trained employees may leave. :: 가르친 직원이 떠날지도 모르는데 교육에 많은 돈을 써야 하는지 논하세요.
k training, productivity, labour turnover, on-the-job training, investment
i Training gives employees the skills and knowledge that they need. It is an investment, but the business does not own the people whom it trains.
A Training can improve both productivity and quality.|교육은 생산성과 품질을 함께 높인다. ;; Skilled employees work faster and make fewer expensive mistakes.|숙련된 직원은 빨리 일하고 비싼 실수를 덜 한다. ;; Many people also leave because they see no chance to develop.|발전할 기회가 없어서 떠나는 사람도 많다. ;; Training can therefore reduce labour turnover instead of increasing it.|그래서 교육이 이직을 늘리기보다 줄일 수 있다.
B However, the business may lose the benefit of its investment.|하지만 투자의 이득을 잃을 수 있다. ;; A rival can offer a slightly higher wage and gain a skilled worker without paying for training.|경쟁사가 임금을 조금 더 주면 교육비 없이 숙련자를 얻는다. ;; During training, employees also produce less than usual.|교육받는 동안에는 평소보다 덜 만든다. ;; A small business with little cash may not be able to accept this loss.|현금이 적은 작은 회사는 이 손실을 감당하기 어렵다.
c Overall, a business should continue to train its employees, because untrained staff who stay can be even more costly. To protect the investment, it should give skills that are specific to its own work, offer clear promotion and ask employees to repay part of an expensive course if they leave within a year.
f Training is required by law for some jobs, such as food safety.|식품 안전처럼 법으로 정한 교육도 있어요
g On-the-job training costs less but may pass on bad habits.|일하며 배우면 싸지만 나쁜 버릇도 배워요
+ Training can also support growth. | A business that trains its own supervisors can fill new posts quickly. | It avoids the cost and risk of hiring strangers. | Employees who see these promotions have a reason to stay.
- Not all training produces results. | A general course may teach skills that employees never use. | Managers often cannot measure whether performance has improved. | Money may then be spent on courses only because rivals do the same.
x Training is teaching workers. ~ 뜻은 맞아요. 회사에 왜 투자인지, 그리고 사람은 떠날 수 있다는 점을 함께 쓰세요.
x Workers become better. ~ 무엇이 나아지는지 쓰세요. 시간, 실수, 고객 불만 같은 것이에요.
x If they leave, the money is wasted. ~ 좋은 지적이에요. 경쟁사가 교육비 없이 데려간다는 말로 넓히세요.
x The company should not train them. ~ 안 가르친 직원이 남으면 어떤 비용이 드는지도 견주세요.
x It should give training to good workers. ~ 방법까지 가면 좋아요. 계약 조건, 승진, 우리 회사만의 기술이에요.
s A {hotel group|care company} spends {1:£1,400|£1,800} on training each new employee. Turnover is {1:38%|44%}. In interviews, {1:six|seven} out of ten people who left said that there was “no future here”. In the one branch with a promotion plan, turnover is {1:15%|18%}. | 떠난 까닭이 교육이 아니라 앞날이 없어서였어요. | 떠난 까닭을 근거로 교육만 탓할 수 없다고 써요 ; 승진 계획이 있는 지점과 견주어요 ; 교육과 승진을 함께 하자고 추천해요
s A small {software|engineering} firm with {12|15} staff paid {1:£6,000|£8,000} each for {three|four} people to earn a professional certificate. Within {five|six} months, {two|three} of them had joined a larger rival that pays {1:20%|25%} more. | 비싼 자격증을 따게 했더니 큰 회사로 옮겼어요. | 잃은 돈을 계산해요 ; 어디서나 쓰는 기술은 떠나기 쉽게 만든다고 써요 ; 1년 안에 떠나면 일부를 돌려주는 계약을 제안해요
# wb45 biz b7 일을 바꿔 주기와 깊게 해 주기
Q Evaluate whether job enrichment is a better way than job rotation to motivate employees. :: 직무 풍부화가 직무 순환보다 직원을 더 잘 동기부여하는지 평가하세요.
k job enrichment, job rotation, Herzberg, responsibility, motivators
i Job rotation moves employees between tasks of a similar level. Job enrichment gives them more responsibility and more challenging work.
A Job enrichment can give deeper motivation.|직무 풍부화는 더 깊은 동기를 준다. ;; Herzberg argued that responsibility and achievement are true motivators.|Herzberg는 책임과 성취가 진짜 동기요인이라고 했다. ;; An employee who plans and checks a complete task feels that the result belongs to him or her.|일 전체를 계획하고 확인하면 결과가 내 것처럼 느껴진다. ;; Rotation only replaces one boring task with another.|순환은 지루한 일을 다른 지루한 일로 바꿀 뿐이다.
B However, enrichment is not suitable for every job or every person.|하지만 풍부화가 모든 일과 사람에게 맞지는 않는다. ;; It needs training, and some employees do not want extra responsibility.|교육이 필요하고, 책임을 더 원하지 않는 직원도 있다. ;; If pay does not rise, they may feel that they are doing more work for nothing.|임금이 그대로면 일만 늘었다고 느낀다. ;; Rotation is cheaper and also helps the business when someone is absent.|순환은 싸고, 누가 빠졌을 때도 도움이 된다.
c In conclusion, enrichment is the stronger motivator for skilled employees who want to develop. Rotation is more practical for simple work on a production line, where tasks cannot easily be made deeper. A manager should ask employees what they want before choosing either method.
f Enriched jobs can reduce the number of supervisors needed.|직원이 스스로 확인하면 감독자가 덜 필요해요
g Rotation can reduce injuries from repeating one movement.|순환하면 같은 동작을 되풀이해 생기는 부상이 줄어요
+ Enrichment can also save money. | When employees check their own work, mistakes are found earlier. | The business may need fewer supervisors and inspectors. | Part of this saving can pay for the training.
- Rotation also has benefits that enrichment does not give. | On a production line, repeating one movement all day can cause injuries. | Changing tasks every two hours reduces this risk. | It also creates staff who can replace absent colleagues.
x Enrichment means giving more money. ~ 돈이 아니라 책임과 깊이 있는 일을 주는 거예요. 뜻부터 바로잡으세요.
x Rotation is changing jobs. ~ 비슷한 수준의 일을 돌아가며 한다고 써야 풍부화와 구별돼요.
x Herzberg says workers want responsibility. ~ 좋아요. 임금은 위생요인이라 불만을 막을 뿐이라는 말까지 이으세요.
x Some people are lazy. ~ 사람 탓으로 끝내지 마세요. 책임을 원하지 않을 수 있고 교육이 필요하다고 쓰세요.
x Enrichment is better. ~ 어떤 일, 어떤 사람에게인지 나누세요. 생산 라인과 숙련 직원은 답이 달라요.
s A {bank|insurance company} let {1:60|80} call centre staff solve complaints themselves, up to {£100|£150}, instead of passing them to a manager. After {six|eight} months, sick days fell by {1:21%|27%} and customers waited {1:four|five} minutes less. {Nine|Twelve} people asked to return to the old job. | 권한을 줬더니 대체로 좋아졌지만 원하지 않는 사람도 있었어요. | 책임이 동기요인이라는 이론과 이어요 ; 결석과 대기 시간의 변화를 써요 ; 돌아가고 싶어 한 사람 수로 모두에게 맞지는 않다고 써요
s In a {biscuit|bottle} factory, each worker watches one machine for eight hours. {1:23|31} people reported wrist or back pain last year. The work is controlled by computer, so there is little to plan or decide. Moving between {four|five} machines would need only one day of training. | 단순하고 되풀이되는 일이라 깊게 만들기 어려워요. | 아픈 사람 수로 순환이 필요하다고 써요 ; 일의 성격상 풍부화가 어렵다고 써요 ; 품질 개선 모임을 더해 책임을 조금 늘리자고 제안해요
# wb46 biz b30 명령하는 리더도 필요할까
Q Discuss whether an autocratic leadership style is ever suitable in a modern business. :: 요즘 회사에서도 권위적인 리더십이 알맞을 때가 있는지 논하세요.
k autocratic, democratic, crisis, communication, contingency
i An autocratic leader makes decisions alone and expects employees to follow instructions.
A Autocratic leadership can be effective in a crisis.|권위적 리더십은 위기에 효과가 있을 수 있다. ;; When time is short, long discussions may cause more damage.|시간이 없을 때 긴 토론은 피해를 키운다. ;; One person can give clear orders, so everybody knows what to do.|한 사람이 분명히 지시하면 모두 할 일을 안다. ;; This is also important where mistakes are dangerous, such as on a building site.|공사장처럼 실수가 위험한 곳에서도 중요하다.
B However, the style can reduce motivation and creativity.|하지만 이 방식은 동기와 창의성을 줄일 수 있다. ;; Skilled employees expect to be asked for their opinions.|숙련된 직원은 의견을 물어 주기를 기대한다. ;; If they are ignored, their knowledge is wasted and they may leave.|무시되면 지식이 낭비되고 떠날 수 있다. ;; A leader who never listens is also more likely to make a serious mistake.|듣지 않는 리더는 큰 실수를 할 가능성도 크다.
c In conclusion, autocratic leadership is still suitable in emergencies and with new staff who need clear instructions. It is not suitable as a permanent style in a business that depends on ideas. The best leaders change their style to fit the situation.
f New or temporary workers often prefer clear instructions.|새 직원이나 임시 직원은 분명한 지시를 좋아해요
g The business depends too much on one person.|회사가 한 사람에게 너무 기대게 돼요
+ The style can also suit some employees. | New or temporary workers often do not have enough knowledge to make decisions. | Clear instructions help them to become productive quickly. | A fast-food restaurant at a busy time is a good example.
- The business may also become dependent on one person. | If the leader is ill or leaves, nobody else has experience of making decisions. | Employees may also hide bad news because they are afraid. | Problems then become larger before anyone deals with them.
x An autocratic leader is a bad boss. ~ 판단이 아니라 뜻을 쓰세요. 혼자 결정하고 지시를 따르게 하는 리더예요.
x It is fast. ~ 빠른 것이 왜 중요한 상황인지 쓰세요. 위기나 안전 문제예요.
x Workers will be sad. ~ 회사에 생기는 일로 바꾸세요. 의견이 사라지고 숙련자가 떠나요.
x Democratic is the best style. ~ 질문은 권위적 방식이 알맞은 때가 있느냐예요. 견주더라도 그 때를 찾으세요.
x It depends. ~ 무엇에 달렸는지 세 가지를 대세요. 시간, 직원의 경험, 일의 위험이에요.
s At a {chemical plant|dairy}, a dangerous leak was found at {6 a.m.|7 a.m.} The manager stopped all {four|five} production lines at once and gave each team one written instruction. The leak was controlled in {1:50|65} minutes, and nobody was hurt. | 위험한 사고에서 바로 멈추고 지시했어요. | 걸린 시간과 결과를 근거로 써요 ; 토론했다면 어땠을지 견주어요 ; 사고 뒤에는 직원과 함께 원인을 찾자고 덧붙여요
s The founder of a {games|design} studio approves every {character|drawing} himself. In {two|three} years, {1:nine|eleven} of his {1:24|30} designers have left. A game based on an idea that he rejected has sold {1:two|three} million copies for a rival. | 혼자 다 정하다가 사람과 기회를 놓쳤어요. | 떠난 비율을 계산해요 ; 버린 아이디어를 놓친 기회로 써요 ; 창의적인 일에는 민주적 방식이 맞다고 판단해요
# wb47 biz b8 의사결정나무를 믿어도 될까
Q Evaluate the usefulness of decision trees to a business that is choosing between two projects. :: 두 사업 가운데 하나를 고를 때 의사결정나무가 얼마나 쓸모 있는지 평가하세요.
k decision tree, expected value, probability, risk, estimates
i A decision tree shows the choices, the possible results, their probabilities and their values. It is used to calculate the expected value of each choice.
A A decision tree makes managers think clearly about risk.|의사결정나무는 위험을 분명히 생각하게 한다. ;; They must write down every possible result, including failure.|실패까지 모든 결과를 적어야 한다. ;; The expected value then allows them to compare the two projects in numbers.|기댓값으로 두 사업을 숫자로 견줄 수 있다. ;; This is better than choosing the project that the most confident manager prefers.|목소리 큰 사람의 사업을 고르는 것보다 낫다.
B However, the result depends on estimates.|하지만 결과는 어림한 값에 달려 있다. ;; For a new product, nobody knows the real probability of success.|새 제품이면 성공할 확률을 아무도 모른다. ;; A small change in the probability can change the decision.|확률을 조금만 바꿔도 결정이 바뀐다. ;; Managers may also choose figures that support the project they already like.|이미 좋아하는 사업에 맞는 숫자를 고를 수도 있다.
c Overall, a decision tree is useful when the business has data from similar projects in the past. It should not make the decision alone. Managers should test different probabilities and ask whether the business could survive the worst result.
f It shows the order of decisions that follow each other.|이어지는 결정의 순서를 보여 줘요
g The expected value is an average and will not actually happen.|기댓값은 평균이라 실제로 그 값이 나오지는 않아요
+ The diagram also improves communication. | Directors and banks can see the choices on one page. | They can discuss one figure instead of a general opinion. | This makes the final decision easier to explain and defend.
- The expected value can also hide danger. | It is an average, so it will never be the actual result of a single project. | A project with a high expected value may still have a 30% chance of a very large loss. | A small business may not survive that loss.
x A decision tree is a picture of a decision. ~ 확률과 값으로 기댓값을 구하는 도구라고 써야 해요.
x It gives the correct answer. ~ 어림한 값이라 틀릴 수 있어요. 무엇이 어림인지 말하세요.
x The business chooses the higher number. ~ 그 숫자가 평균이라는 점과 최악의 경우를 함께 보세요.
x Probability is difficult. ~ 어려워서가 아니라 자료가 없어서 문제예요. 새 제품이면 더 그래요.
x It is useful but has some problems. ~ 어떤 때 쓸모 있는지로 끝내세요. 비슷한 사업의 자료가 있을 때예요.
s A {bakery|coffee} chain has opened {1:60|75} shops, and {1:48|60} of them were profitable. It must choose between a shop in a {station|hospital} and one in a {market town|shopping centre}. The tree gives expected values of {1:£140,000|£165,000} and {1:£95,000|£110,000}. | 비슷한 가게를 많이 열어 본 회사예요. | 성공 비율 80%를 자료에서 구해요 ; 자료가 있어 확률을 믿을 만하다고 써요 ; 기댓값의 차이가 커서 확률이 조금 틀려도 답이 같다고 써요
s A start-up will choose between two new {apps|drones}. The manager “guessed” a {1:70%|75%} chance of success for the one that she designed herself. If the true figure were {1:55%|60%}, the other product would be better. Failure would cost {1:£80,000|£95,000}, and the firm has {1:£90,000|£100,000}. | 자기 제품의 확률을 어림짐작으로 높게 잡았어요. | 확률이 조금 바뀌면 답이 뒤집힌다고 써요 ; 자기가 만든 제품이라 치우쳤을 수 있다고 해요 ; 실패하면 남는 돈이 거의 없다고 계산해요
# wb48 biz b32 함께 들어갈까 혼자 들어갈까
Q Discuss whether a company should enter a foreign market through a joint venture instead of opening its own branches. :: 외국 시장에 직접 지점을 내는 대신 합작 투자로 들어가야 하는지 논하세요.
k joint venture, foreign market, local knowledge, control, risk
i A joint venture is a business that two or more companies own together. They share the costs, the risks and the profits.
A A joint venture gives the company local knowledge.|합작 투자는 현지 지식을 준다. ;; The local partner already understands customers, laws and suppliers.|현지 회사는 손님, 법, 납품업체를 이미 안다. ;; This can prevent expensive cultural mistakes.|비싼 문화적 실수를 막을 수 있다. ;; The partners also share the cost, so each one loses less if the project fails.|비용도 나누니 실패해도 저마다 덜 잃는다.
B However, sharing ownership also means sharing control.|하지만 함께 가지면 통제도 나눠야 한다. ;; The partners may have different aims, for example quick profit or long-term growth.|빠른 이윤과 장기 성장처럼 목표가 다를 수 있다. ;; Disagreements can delay important decisions.|의견이 다르면 중요한 결정이 늦어진다. ;; The partner may also learn the company’s technology and later become a rival.|동업자가 기술을 배워 나중에 경쟁자가 될 수도 있다.
c In conclusion, a joint venture is suitable when the market is very different from the home market or when the law requires a local owner. If the company has special technology and enough money, its own branches are safer, because it keeps full control.
f Some governments do not allow foreign companies to own a business alone.|외국 회사 혼자 갖는 것을 막는 나라도 있어요
g Profits must be divided between the partners.|이윤도 나눠야 해요
+ In some countries, a joint venture is the only legal way to enter. | The government may require a local company to own at least half of the business. | A local partner can also help with licences and planning permission. | This may allow the company to start trading much sooner.
- The company must also share its success. | If the venture earns high profits, half of them may belong to the partner. | Ending the agreement later can be slow and expensive. | A company that expects strong growth may therefore prefer to pay the full cost at the start.
x A joint venture is when one company buys another. ~ 그건 인수예요. 두 회사가 함께 소유하는 새 사업이에요.
x The local company helps. ~ 무엇을 돕는지 쓰세요. 손님의 취향, 법, 납품업체예요.
x They may argue. ~ 무엇 때문에 다투고 그래서 어떻게 되는지 쓰세요. 목표가 달라 결정이 늦어져요.
x The profit is shared, so it is bad. ~ 손실도 나눈다는 점과 함께 견주세요.
x A joint venture is a good idea for foreign markets. ~ 어떤 시장, 어떤 회사일 때인지 조건을 다세요.
s A British {tea|cosmetics} company wants to sell in {Kandoria|Selvane}. The law says that foreign companies may own at most {49%|50%} of a shop. {1:Three|Four} British brands that entered without a partner left within {two|three} years, after advertisements that local people found rude. | 법이 막고 있고, 혼자 들어간 회사들은 문화를 몰라 실패했어요. | 법 때문에 혼자서는 들어갈 수 없다고 써요 ; 앞서 실패한 회사 수를 근거로 들어요 ; 동업자를 고르는 기준을 제안해요
s {Helix|Zenlab} makes a {battery|medical sensor} that no rival can copy. A partner in {Orlan|Maristan} offers to pay half of the {1:£30m|£42m} cost if it receives the full technical drawings. Its older products already sell well there online, and the company has {1:£55m|£70m} in cash. | 기술이 핵심이고 현금도 넉넉해요. | 도면을 주면 경쟁자를 키울 수 있다고 써요 ; 현금이 비용보다 많다고 견주어요 ; 이미 온라인으로 팔려 현지 지식이 덜 급하다고 해요
# we26 econ e24 나라의 적자는 빨리 줄여야 할까
Q Discuss whether a government should always reduce a budget deficit as quickly as possible. :: 정부가 재정 적자를 언제나 되도록 빨리 줄여야 하는지 논하세요.
k budget deficit, national debt, aggregate demand, interest, multiplier
i A budget deficit exists when government spending is greater than tax revenue in one year. The government has to borrow the difference, which adds to the national debt.
A Reducing the deficit quickly has some benefits.|적자를 빨리 줄이면 좋은 점이 있다. ;; A smaller deficit means that the government borrows less and pays less interest.|덜 빌리면 이자도 덜 낸다. ;; The money saved can be used for healthcare or education in the future.|아낀 돈을 앞으로 의료나 교육에 쓸 수 있다. ;; Investors may also feel more confident, so interest rates could stay low.|투자자가 더 믿어서 이자율이 낮게 유지될 수 있다.
B However, rapid cuts can damage an economy in a recession.|하지만 불황에 급히 줄이면 경제를 해칠 수 있다. ;; Lower government spending and higher taxes both reduce aggregate demand.|지출을 줄이고 세금을 올리면 총수요가 준다. ;; Through the multiplier, national income falls by more than the original cut.|승수 때문에 소득은 줄인 것보다 더 많이 준다. ;; Tax revenue then falls as well, so the deficit may hardly improve.|그러면 세금도 덜 걷혀 적자가 별로 안 준다.
c Overall, the word “always” is too strong. The government should reduce a deficit when the economy is growing, because the private sector can replace the lost demand. In a recession it should wait or cut slowly, especially if the borrowing pays for investment that increases future output.
f Heavy borrowing may increase interest rates and reduce private investment.|많이 빌리면 이자율이 올라 민간 투자가 줄 수 있어요
g Borrowing for infrastructure can pay for itself through higher growth.|기반 시설에 쓴 빚은 성장으로 갚을 수 있어요
+ A large deficit may also reduce private investment. | When the government borrows heavily, the demand for loans rises. | Interest rates may increase, so some firms cancel their projects. | Lower borrowing could therefore leave more funds for businesses.
- The purpose of the borrowing is also important. | Money spent on railways or schools can increase productive capacity. | Future output and tax revenue will then be higher. | Cutting this spending would improve the figures today but reduce growth later.
x A budget deficit is when a country has debt. ~ 적자는 한 해의 차이이고, 빚(national debt)은 쌓인 전체예요. 둘을 나누세요.
x The government has to pay interest. ~ 그 돈의 기회비용까지 쓰세요. 병원이나 학교에 못 쓴 돈이에요.
x If the government spends less, people have less money. ~ 총수요와 승수로 바꿔 쓰세요. AD가 왼쪽으로 가요.
x It can increase taxes. ~ 불황에 세금을 올리면 어떻게 되는지 이으세요. 소비가 줄어요.
x So it should reduce the deficit. ~ 질문의 always와 quickly를 따져야 해요. 경기에 따라 나누세요.
s In {Verdana|Kestria}, the deficit is {1:6%|7%} of GDP. Output has fallen for {three|four} quarters and unemployment is {1:9%|11%}. The government plans to cut spending by {1:£12bn|£15bn} this year. The multiplier is estimated to be {1:1.5|1.6}. | 불황인데 지출을 크게 줄이려고 해요. | 승수로 줄어드는 소득을 계산해요 ; 세금이 덜 걷혀 적자가 덜 준다고 이어요 ; 몇 해에 나눠 줄이자고 제안해요
s {Norvania|Altmere} is growing by {1:4%|4.5%} a year and unemployment is only {1:3%|3.5%}. Even so, its deficit is still {1:5%|5.5%} of GDP, and interest now costs more than {education|defence}. Inflation has reached {1:6%|6.5%}. | 경기가 좋은데도 적자가 커요. | 경기가 좋을 때가 줄이기 알맞다고 써요 ; 이자가 교육비보다 크다는 기회비용을 써요 ; 총수요를 줄이면 물가에도 도움이 된다고 해요
# we27 econ e26 수입이 수출보다 많으면 큰일일까
Q Discuss whether a current account deficit is always a serious problem for a country. :: 경상수지 적자가 언제나 심각한 문제인지 논하세요.
k current account deficit, exports, imports, exchange rate, competitiveness
i A country has a current account deficit when the money that leaves it for imports and income payments is greater than the money that it receives from exports and other income.
A A large deficit can show that a country is not competitive.|큰 적자는 경쟁력이 없다는 뜻일 수 있다. ;; If its goods are expensive or of low quality, exports fall and imports rise.|상품이 비싸거나 품질이 낮으면 수출이 줄고 수입이 는다. ;; Net exports are part of aggregate demand, so output and jobs may be lost.|순수출은 총수요의 일부라 생산과 일자리가 준다. ;; The country must also borrow or sell assets to pay for the difference.|차이를 메우려고 빌리거나 자산을 팔아야 한다.
B However, a deficit can also be a sign of growth.|하지만 적자가 성장의 신호일 수도 있다. ;; A developing country may import machines in order to build new industries.|개발도상국은 새 산업을 세우려고 기계를 수입한다. ;; These machines increase future output and future exports.|그 기계가 앞으로의 생산과 수출을 늘린다. ;; If foreign investors are happy to provide the money, the deficit can continue for years.|외국 투자자가 돈을 대면 몇 해 동안 이어질 수 있다.
c In conclusion, the size, the cause and the finance of the deficit matter more than the deficit itself. A small deficit caused by imports of machines is not a serious problem. A large deficit that pays for consumer goods with short-term loans is dangerous, because lenders may suddenly stop lending.
f A floating exchange rate may fall and help to correct the deficit.|변동환율이면 환율이 내려가 저절로 줄 수 있어요
g A fall in the exchange rate makes imports more expensive and can cause inflation.|환율이 내리면 수입품이 비싸져 물가가 오를 수 있어요
+ A long deficit can also make a country vulnerable. | It depends on foreign lenders, who may lose confidence. | If they sell the currency, its value falls and imports become more expensive. | The result may be cost-push inflation and higher interest rates.
- A floating exchange rate can also reduce the problem automatically. | A deficit increases the supply of the currency, so its value tends to fall. | Exports become cheaper for foreigners, and imports become dearer. | If demand is elastic enough, the deficit becomes smaller after some time.
x A current account deficit means that the government spends too much. ~ 그건 재정 적자예요. 나라 밖과 주고받은 돈의 차이예요.
x Imports are bad for a country. ~ 무엇을 수입하는지 나누세요. 기계와 소비재는 뜻이 달라요.
x People lose jobs. ~ 순수출이 총수요의 일부라는 말로 이으세요.
x The government can use tariffs. ~ 정책을 말했으면 대가도 쓰세요. 보복 관세와 비싼 값이에요.
x It is a serious problem. ~ 크기, 까닭, 돈을 대는 방법 가운데 무엇으로 판단했는지 쓰세요.
s {Tarnia|Belmora} has a deficit of {1:4%|5%} of GDP. {1:70%|75%} of the extra imports are {machines|solar equipment} for new factories, which foreign companies are paying for. Exports are forecast to double within {six|eight} years. | 공장을 지을 기계를 들여오느라 생긴 적자예요. | 수입품이 소비재가 아니라 기계라고 구별해요 ; 앞으로 수출이 는다는 예측과 이어요 ; 예측이 틀릴 수 있다는 조건을 달아요
s {Osterland|Caldera} has had a deficit for {12|15} years, and it is now {1:9%|10%} of GDP. Most imports are {cars|phones} and holidays. Banks borrow the money from abroad for {three|six} months at a time. Last month foreign lenders asked for {1:11%|13%} interest instead of {1:5%|6%}. | 소비를 위해 짧게 빌린 돈으로 버티고 있어요. | 무엇을 위한 적자인지 써요 ; 짧은 빚이라 갑자기 끊길 수 있다고 해요 ; 이자율이 두 배쯤 뛴 것을 위험의 신호로 써요
`);
const ten = (id, u, t, q, ko, k, pt, C) => { const b = 'we' + id.slice(2); ESSAYS.find(y => y.id === b).a10 = id; ESSAYS.push({ id, kind: 't', s: 'econ', u: [u], t, q, ko, k: k.split(', '), mk: 2, b20: b, pt: pt.map(x => x.split('|')), C: C.map(x => x.split(' ~ ')) }); };
ten('wt26', 'e24', '재정정책이 총수요를 움직이는 길', 'Explain, with the help of a diagram, how expansionary fiscal policy can increase national income. (10)', '확장 재정정책이 국민소득을 늘리는 과정을 그래프와 함께 설명하세요.', 'fiscal policy, aggregate demand, multiplier, national income, spare capacity', ['Fiscal policy is the use of government spending and taxation to influence the economy. Expansionary policy means higher spending or lower taxes.|뜻: 지출과 세금으로 경제를 움직여요.', 'Government spending is a component of aggregate demand, and lower income tax increases disposable income and therefore consumption.|길: 지출은 바로, 세금은 소비를 거쳐 총수요를 늘려요.', 'On the diagram, AD shifts to the right from AD1 to AD2, and real output rises from Y1 to Y2.|그래프: AD가 오른쪽으로, 산출량이 늘어요.', 'The multiplier means that the first increase in spending becomes income for other people, who spend part of it again, so the final increase is larger.|승수: 한 번 쓴 돈이 여러 번 돌아요.', 'The effect on output is greatest when there is spare capacity. Near full employment, most of the effect is on the price level.|조건: 남는 힘이 있을 때 효과가 커요.'], ['The government gives money, so people are richer. ~ 총수요의 어느 부분이 느는지 쓰세요. G인지 C인지요.', 'The curve moves to the right. ~ 어느 곡선인지, 그래서 Y와 P가 어떻게 되는지까지 읽으세요.', 'The multiplier makes it bigger. ~ 왜 커지는지 한 문장이 필요해요. 쓴 돈이 다른 사람의 소득이 돼요.']);
ten('wt27', 'e26', '환율이 내리면 무역이 어떻게 될까', 'Explain how a fall in the exchange rate can affect the current account of a country. (10)', '환율 하락이 경상수지에 미치는 영향을 설명하세요.', 'exchange rate, exports, imports, elasticity, J-curve', ['A fall in the exchange rate means that one unit of the currency buys less foreign currency.|뜻: 우리 돈의 값이 내려가요.', 'Exports become cheaper for foreign buyers, so the quantity of exports demanded rises.|수출: 외국인에게 싸져서 더 팔려요.', 'Imports become more expensive for people in the country, so they buy fewer imports.|수입: 비싸져서 덜 사요.', 'The current account improves only if demand for exports and imports is elastic enough (the Marshall–Lerner condition).|조건: 탄력성이 충분히 커야 해요.', 'At first the balance may become worse, because contracts are already signed and people need time to change suppliers. This is the J-curve.|시간: 처음에는 오히려 나빠질 수 있어요.'], ['The money is weak, so the economy is weak. ~ 환율이 내린 것과 경제가 약한 것은 달라요. 수출품의 값으로 이야기를 시작하세요.', 'Exports increase and imports decrease. ~ 맞아요. 누구에게 싸지고 비싸지는지 까닭을 붙이면 점수가 두 배예요.', 'So the deficit disappears. ~ 탄력성과 시간을 따져야 해요. J 곡선을 떠올리세요.']);

/* ---------- 자료 해석 ---------- */
const { n, k3 } = TK, m = x => (x < 0 ? '−£' : '£') + k3(Math.abs(x)), p1 = x => n(x, 1);
Object.assign(DG, {
gd23: ['econ', ['e20', 'e2'], r => { const P0 = r.p([6, 8, 10]), Q0 = r.p([400, 500, 600]), a = r.p([20, 30, 40]), b = r.p([30, 40]), d = P0 === 6 ? 1 : 2, Pc = P0 - d, D = Q0 + a * d, X = Q0 - b * d; return { q: 'The weekly market for tickets to a city museum bus', ko: '박물관 버스표의 한 주 시장이에요. 정부가 최고 가격을 정했어요(연습용).', tb: [['Price (£)', Pc - d, Pc, P0, P0 + d], ['Quantity demanded', Q0 + 2 * a * d, D, Q0, Q0 - a * d], ['Quantity supplied', Q0 - 2 * b * d, X, Q0, Q0 + b * d]], qs: [
  ['State the equilibrium price and quantity. (2)', '균형 가격과 거래량은?', `£${P0} and ${Q0} tickets, because the quantity demanded equals the quantity supplied.`, '두 양이 같은 줄을 찾아요.'],
  [`The government sets a maximum price of £${Pc}. Calculate the shortage and the change in total revenue of the bus company. (4)`, `최고 가격이 £${Pc}일 때 부족한 양과 총수입의 변화는?`, `Shortage: ${D} − ${X} = ${D - X} tickets. Total revenue falls from ${P0} × ${Q0} = ${m(P0 * Q0)} to ${Pc} × ${X} = ${m(Pc * X)}, a decrease of ${m(P0 * Q0 - Pc * X)}.`, '팔리는 양은 공급량이에요.'],
  ['Explain whether the maximum price helps people with low incomes. (6)', '최고 가격이 소득이 낮은 사람에게 도움이 되는지 설명하세요.', `Some people gain, because they pay £${Pc} instead of £${P0}. However, only ${X} tickets are now available, and ${D} people want one. Tickets may go to people who can queue early or who know the staff, and not to those with the lowest incomes. Some tickets may be sold illegally at a higher price. The company also earns less, so it may run fewer buses later. A subsidy or free tickets for people with low incomes would help them more directly.`, '싸진 값과 줄어든 표를 함께 보고, 누가 실제로 얻는지 따져요.']] }; }],
gd24: ['econ', ['e4', 'e19'], r => { const c = r.p([40, 50, 60]), x = r.p([15, 20, 25]), Q = r.p([800, 1000]), q2 = Q - r.p([200, 300]), h = r.p([2, 3]); return { q: 'Costs and benefits of a chemical factory', ko: '강 옆 화학 공장의 비용과 이득이에요(연습용).', tb: [['', 'Free market', 'After a tax on pollution'], ['Output (tonnes a week)', Q, q2], ['Private cost per tonne', '£' + c, '£' + c], ['External cost per tonne', '£' + x, '£' + x], ['Jobs', 120 * h, 120 * h - 60], ['Tax per tonne', '£0', '£' + x]], qs: [
  ['Calculate the social cost of one tonne, and the total external cost each week in the free market. (3)', '한 톤의 사회적 비용과, 자유 시장에서 한 주의 외부비용은?', `Social cost: ${c} + ${x} = £${c + x}. Total external cost: ${Q} × ${x} = ${m(Q * x)}.`, '사회적 비용 = 사적 비용 + 외부비용'],
  ['Calculate the weekly tax revenue and the fall in the external cost after the tax. (3)', '한 주의 세금 수입과 줄어든 외부비용은?', `Tax revenue: ${q2} × ${x} = ${m(q2 * x)}. The external cost falls by (${Q} − ${q2}) × ${x} = ${m((Q - q2) * x)}.`, '세금은 새 생산량에 매겨요.'],
  ['Discuss whether the tax improves the welfare of the local area. (6)', '이 세금이 지역의 후생을 높이는지 논하세요.', `The tax makes the firm pay the external cost of £${x} per tonne, so the price now reflects the full social cost. Output falls by ${Q - q2} tonnes, and the damage to the river falls by ${m((Q - q2) * x)} a week. The government also receives ${m(q2 * x)}, which could be used to clean the water. However, 60 jobs are lost, and these families may suffer while they look for work. The estimate of £${x} may also be wrong, because it is difficult to measure pollution. On balance, welfare improves if the tax revenue helps the workers to retrain.`, '줄어든 피해와 잃은 일자리를 숫자로 나란히 놓고 판단해요.']] }; }],
gd25: ['econ', ['e13', 'e10'], r => { const i1 = r.p([2, 3]), i2 = i1 + r.p([2, 3]), C1 = r.p([600, 650]), C2 = C1 - r.p([10, 20]), I1 = r.p([150, 160]), I2 = I1 - r.p([20, 30]), L = r.p([150000, 200000]), f1 = r.p([6, 7]), f2 = f1 - r.p([2, 3]); return { q: 'A country before and after a rise in the interest rate (£ billion unless stated)', ko: '이자율을 올리기 전과 한 해 뒤예요(연습용).', tb: [['', 'Before', 'One year later'], ['Central bank interest rate', i1 + '%', i2 + '%'], ['Consumption', C1, C2], ['Investment', I1, I2], ['Inflation rate', f1 + '%', f2 + '%'], ['Unemployment rate', '4.5%', '5.5%']], qs: [
  [`A family has a variable-rate loan of ${m(L)}. Calculate the increase in its yearly interest payment if the loan rate rises by the same number of percentage points. (2)`, '변동 금리로 빌린 가족의 한 해 이자는 얼마나 느나요?', `${m(L)} × ${i2 - i1}% = ${m(L * (i2 - i1) / 100)}.`, '%포인트를 그대로 곱해요.'],
  ['Calculate the percentage change in consumption and in investment. (4)', '소비와 투자는 각각 몇 % 변했나요?', `Consumption: −${C1 - C2} ÷ ${C1} × 100 = −${p1((C1 - C2) / C1 * 100)}%. Investment: −${I1 - I2} ÷ ${I1} × 100 = −${p1((I1 - I2) / I1 * 100)}%.`, '하나에 식 1점, 답 1점이에요.'],
  ['Using the data, evaluate whether the policy was successful. (6)', '자료를 써서 정책이 성공했는지 평가하세요.', `Inflation fell from ${f1}% to ${f2}%, so the main aim was partly achieved. Higher interest rates made loans more expensive, and investment fell by ${p1((I1 - I2) / I1 * 100)}%, much more than consumption. This reduced aggregate demand. However, unemployment rose from 4.5% to 5.5%, and lower investment may reduce productive capacity in the future. Inflation is also still above a target of 2%. The policy was successful in the short run, but we cannot be sure that it caused the whole fall, because import prices may also have changed.`, '목표, 대가, 다른 원인을 차례로 따져요.']] }; }],
gd26: ['econ', ['e26', 'e14'], r => { const X = r.p([200, 240]), M = X + r.p([30, 40]), r1 = 1.25, r2 = r.p([1, 1.1]), x2 = X + 25, m2 = M + 5, x3 = X + 55, m3 = M - 5, pr = r.p([80, 120, 200]); return { q: 'Trade of a country after its currency lost value', ko: '통화의 값이 내린 뒤의 무역이에요(연습용).', tb: [['', 'Year 1', 'Year 2', 'Year 4'], ['Exchange rate ($ for £1)', r1.toFixed(2), r2.toFixed(2), r2.toFixed(2)], ['Exports (£ billion)', X, X + 5, x3], ['Imports (£ billion)', M, M + 15, m3], ['Inflation rate', '2%', '5%', '3%']], qs: [
  [`Calculate the price in dollars of an export that costs £${pr}, in Year 1 and in Year 2. (2)`, `£${pr}짜리 수출품은 달러로 얼마인가요?`, `Year 1: ${pr} × 1.25 = $${n(pr * 1.25)}. Year 2: ${pr} × ${r2.toFixed(2)} = $${n(pr * r2)}.`, '£1이 몇 달러인지를 곱해요.'],
  ['Calculate the balance of trade in each of the three years. (3)', '세 해의 무역수지는?', `Year 1: ${X} − ${M} = −£${M - X} billion. Year 2: ${X + 5} − ${M + 15} = −£${M + 10 - X} billion. Year 4: ${x3} − ${m3} = ${x3 - m3 < 0 ? '−' : ''}£${Math.abs(x3 - m3)} billion.`, '수출 − 수입'],
  ['Explain why the balance became worse before it improved. (6)', '무역수지가 나빠졌다가 좋아진 까닭을 설명하세요.', `In Year 2 the currency was worth less, so each imported good cost more in pounds. Contracts were already signed and people could not change suppliers quickly, so the quantity of imports hardly fell and spending on them rose by £15 billion. Exports rose by only £5 billion, because foreign buyers also needed time to react. By Year 4, buyers had changed their habits. Exports were £${x3 - X} billion higher than in Year 1, and imports had fallen. This pattern is called the J-curve. It happens because demand is more elastic in the long run than in the short run.`, '처음에는 값만, 나중에는 양까지 바뀐다고 이어요.']] }; }],
gd27: ['biz', ['b11', 'b17'], r => { const M = r.p([400, 500]), a = M * .2, b = M * .15, g = r.p([1.1, 1.2]), M2 = M * g, a2 = a * 1.05, b2 = b * 1.6, ea = r.p([900, 1000]), eb = r.p([300, 250]); return { q: 'Two companies in the market for home fitness equipment (£ million)', ko: '집에서 쓰는 운동 기구 시장의 두 회사예요(연습용).', tb: [['', 'IronHouse', 'MoveApp'], ['Sales last year', n(a), n(b)], ['Sales this year', n(a2), n(b2)], ['Employees', ea, eb], ['Capital employed', n(a * .9), n(b * .4)], ['Whole market: last year / this year', M, n(M2)]], qs: [
  ['Calculate the market share of each company this year. (4)', '올해 두 회사의 시장 점유율은?', `IronHouse: ${n(a2)} ÷ ${n(M2)} × 100 = ${p1(a2 / M2 * 100)}%. MoveApp: ${n(b2)} ÷ ${n(M2)} × 100 = ${p1(b2 / M2 * 100)}%.`, '올해 시장 전체로 나눠요.'],
  ['Calculate the sales per employee of each company this year. (4)', '올해 직원 한 사람당 매출은?', `IronHouse: £${n(a2)} million ÷ ${ea} = ${m(a2 * 1e6 / ea)}. MoveApp: £${n(b2)} million ÷ ${eb} = ${m(b2 * 1e6 / eb)}.`, '백만 단위를 풀어서 나눠요.'],
  ['Explain why it is difficult to say which company is larger. (4)', '어느 회사가 더 큰지 말하기 어려운 까닭은?', `It depends on the measure. IronHouse has more employees (${ea} compared with ${eb}) and more capital. However, MoveApp now has ${b2 > a2 ? 'higher' : 'almost the same'} sales, and it earns more per employee because its product is mainly software. No single measure shows the whole picture.`, '척도마다 답이 달라진다는 것을 숫자로 보여요.'],
  ['Discuss which company is in a stronger position for the future. (8)', '앞으로 어느 회사가 더 유리한지 논하세요.', `MoveApp appears to be stronger. Its sales grew by 60%, while the market grew by only ${n((g - 1) * 100)}%, so it gained market share. It also needs few employees and little capital, so it can grow quickly at a low cost. IronHouse grew by only 5%, which is less than the market, so it lost share. However, fast growth can end suddenly. An app is easier for rivals to copy than a factory and a well-known brand. We also have no information about profit, and MoveApp may be spending heavily on advertising. If MoveApp can keep its customers for several years, it is in the stronger position. IronHouse should respond by adding its own digital service.`, '성장률을 시장과 견주고, 빠진 정보(이윤)를 지적해요.']] }; }],
gd28: ['biz', ['b21', 'b12'], r => { const N = r.p([200000, 300000]), i = r.p([8, 10]), y = 5, pf = r.p([90000, 120000]), sh = r.p([25, 30]), int = N * i / 100, rep = N / y, A = pf - int, B = pf * sh / 100; return { q: `Two ways to raise ${m(N)} for a new workshop`, ko: '새 작업장에 쓸 돈을 모으는 두 방법이에요(연습용).', tb: [['', 'Bank loan', 'New shareholder'], ['Amount', m(N), m(N)], ['Cost', `${i}% interest a year on the original amount`, `${sh}% of the company`], ['Repayment', `${y} equal yearly payments`, 'None'], ['Security', 'The founder’s house', 'None'], ['Expected yearly profit before finance costs', m(pf), m(pf)]], qs: [
  ['Calculate the interest and the total payment to the bank in the first year. (4)', '첫해의 이자와 은행에 내는 돈 전체는?', `Interest: ${m(N)} × ${i}% = ${m(int)}. Repayment: ${m(N)} ÷ ${y} = ${m(rep)}. Total: ${m(int + rep)}.`, '이자와 원금을 나눠 구해요.'],
  ['Calculate the yearly profit that belongs to the present owners under each option. (4)', '두 방법에서 원래 주인의 한 해 이윤은?', `Loan: ${m(pf)} − ${m(int)} = ${m(A)}. New shareholder: ${100 - sh}% of ${m(pf)} = ${m(pf - B)}.`, '원금 갚기는 이윤에서 빼지 않아요.'],
  ['Explain why the loan could cause a cash flow problem. (4)', '대출이 현금흐름 문제를 만들 수 있는 까닭은?', `The business must pay ${m(int + rep)} in cash in the first year, ${int + rep > pf ? `which is more than the expected profit of ${m(pf)}` : `which is most of the expected profit of ${m(pf)}`}. The payments are fixed, so they must be made even if the new workshop earns less than expected.`, '내야 할 현금과 이윤을 견줘요.'],
  ['Recommend one source of finance for this company. (8)', '한 방법을 추천하세요.', `I recommend the new shareholder. ${A > pf - B ? `The loan leaves the owners with more profit (${m(A)} compared with ${m(pf - B)}), but` : `The owners also keep more profit in this way (${m(pf - B)} compared with ${m(A)}), and`} the yearly payment of ${m(int + rep)} would put great pressure on cash in the first years. If the workshop fails, the founder could lose a house. A shareholder does not have to be repaid and may bring experience. The cost is that ${sh}% of all future profit is lost for ever, and the founder has to share decisions. If the company already has regular orders and savings, the loan becomes the better choice, because it ends after ${y} years.`, '이윤, 현금, 위험, 통제를 모두 따지고 조건을 달아요.']] }; }],
gd29: ['biz', ['b27', 'b31'].filter(x => UNITS.some(u => u.id === x)), r => { const Q = r.p([20000, 30000]), d1 = r.p([6, 8]), d2 = r.p([1.5, 2]), c = r.p([12, 15]), t = r.p([14000, 18000]), i1 = 16000, s1 = Q * d1 / 100 * c, s2 = Q * d2 / 100 * c; return { q: 'A toy factory before and after a quality programme (one month)', ko: '품질 프로그램을 시작하기 전과 뒤의 장난감 공장이에요(연습용).', tb: [['', 'Before', 'After'], ['Units made', k3(Q), k3(Q)], ['Faulty units', d1 + '%', d2 + '%'], ['Cost of each faulty unit', '£' + c, '£' + c], ['Cost of inspectors', m(i1), m(4000)], ['Cost of training', '£0', m(t)], ['Customer complaints', 210, 60]], qs: [
  ['Calculate the cost of faulty units before and after the programme. (4)', '불량품의 비용은 전과 뒤가 각각 얼마인가요?', `Before: ${k3(Q)} × ${d1}% × £${c} = ${m(s1)}. After: ${k3(Q)} × ${d2}% × £${c} = ${m(s2)}.`, '불량 개수를 먼저 구해요.'],
  ['Calculate the change in the total cost of quality. (4)', '품질에 드는 전체 비용은 얼마나 변했나요?', `Before: ${m(s1)} + ${m(i1)} = ${m(s1 + i1)}. After: ${m(s2)} + ${m(4000)} + ${m(t)} = ${m(s2 + 4000 + t)}. The total falls by ${m(s1 + i1 - s2 - 4000 - t)}.`, '불량, 검사, 교육을 모두 더해요.'],
  ['Explain the difference between quality control and quality assurance, using the data. (4)', '품질 관리와 품질 보증의 차이를 자료로 설명하세요.', `Quality control finds faults at the end. Before the programme, the factory spent ${m(i1)} on inspectors, but ${d1}% of units were still faulty. Quality assurance prevents faults at every stage. After the programme, training cost ${m(t)}, and only ${d2}% were faulty.`, '끝에서 찾기와 처음부터 막기로 나눠요.'],
  ['Discuss whether the company should continue the programme. (8)', '프로그램을 계속해야 하는지 논하세요.', `The company should continue. The monthly cost of quality fell by ${m(s1 + i1 - s2 - 4000 - t)}, and complaints fell from 210 to 60. Fewer complaints protect the brand, which is very important for toys because parents care about safety. However, this is only one month of data, and some workers may return to old habits. Training is also expensive if labour turnover is high. The cost of training will probably fall when all the present staff have finished it, so the saving may become even larger. The company should therefore continue, but it should check the fault rate every month and train new employees as soon as they join.`, '돈, 이미지, 자료의 한계를 차례로 따져요.']] }; }],
gd30: ['biz', ['b7', 'b30'], r => { const o1 = r.p([40, 50]), s = 10, pc = r.p([25, 30]), h = 8, day = s * h * 10, u1 = o1 * h, u2 = u1 * (100 + pc) / 100, pr = r.p([.11, .13]), w2 = u2 * pr + 40, f = r.p([3, 4]); return { q: 'A trial of two pay systems in a packing centre (one employee, one day of 8 hours)', ko: '포장 센터에서 시급과 성과급을 시험해 봤어요(연습용).', tb: [['', 'Hourly pay', 'Piece rate'], ['Boxes packed', u1, n(u2)], ['Pay', `£${s} an hour`, `£40 + £${pr.toFixed(2)} a box`], ['Boxes with mistakes', '1%', f + '%'], ['Employees absent', '7%', '4%'], ['“I enjoy my job”', '58%', '43%']], qs: [
  ['Calculate the daily pay of one employee under each system. (4)', '두 방식의 하루 임금은?', `Hourly: ${s} × 8 = £${s * h}. Piece rate: 40 + ${n(u2)} × ${pr.toFixed(2)} = £${w2.toFixed(2)}.`, '방식마다 식 1점, 답 1점이에요.'],
  ['Calculate the labour cost per box under each system. (4)', '상자 하나의 인건비는?', `Hourly: £${s * h} ÷ ${u1} = £${(s * h / u1).toFixed(2)}. Piece rate: £${w2.toFixed(2)} ÷ ${n(u2)} = £${(w2 / u2).toFixed(2)}.`, '임금 ÷ 상자 수'],
  ['Use one motivation theory to explain the results. (4)', '동기부여 이론 하나로 결과를 설명하세요.', `Taylor argued that people work harder for money. This fits the data, because output rose by ${pc}% when pay depended on output. However, Herzberg would say that pay is only a hygiene factor, which may explain why fewer people (43%) enjoy the job.`, '이론의 주장과 표의 숫자를 짝지어요.'],
  ['Recommend whether the company should use the piece rate for all its employees. (8)', '모든 직원에게 성과급을 써야 하는지 추천하세요.', `The piece rate increased output from ${u1} to ${n(u2)} boxes, and the labour cost per box ${w2 / u2 < s * h / u1 ? 'fell' : 'did not fall'}. Absence was also lower. However, mistakes increased from 1% to ${f}%. Each wrong box must be sent again, and an angry customer may not return. The share of employees who enjoy their job fell to 43%, so labour turnover could rise later. The trial covers only a short time, and people may work faster because they know that they are being watched. I recommend using the piece rate only for simple packing, and paying the extra money only for boxes without mistakes. For work that needs care, hourly pay with a team bonus is more suitable.`, '양, 품질, 사람을 따지고 조건을 붙인 결론을 내요.']] }; }]
});
}

;
/* 주기율표. 어느 화면에서나 위에 뜨는 창이라 풀던 문제가 그대로 남는다. ptOpen()으로 연다.
   자료: 파이썬 mendeleev 자료집(원자량, 전자 배치, 폴링 전기음성도, 첫째 이온화 에너지, 슬레이터 원자 반지름, 녹는점과 끓는점). 한국어 이름은 대한화학회 이름 */
var PT = `H|Hydrogen|수소|1.0|1s|2.2|1312|25|-259|-253
He|Helium|헬륨|4.0|1s2||2372|||-269
Li|Lithium|리튬|6.9|[He] 2s|0.98|520|145|180|1342
Be|Beryllium|베릴륨|9.0|[He] 2s2|1.57|900|105|1287|2468
B|Boron|붕소|10.8|[He] 2s2 2p|2.04|801|85|2077|4000
C|Carbon|탄소|12.0|[He] 2s2 2p2|2.55|1086|70||
N|Nitrogen|질소|14.0|[He] 2s2 2p3|3.04|1402|65|-210|-196
O|Oxygen|산소|16.0|[He] 2s2 2p4|3.44|1314|60|-219|-183
F|Fluorine|플루오린|19.0|[He] 2s2 2p5|3.98|1681|50|-220|-188
Ne|Neon|네온|20.2|[He] 2s2 2p6||2081||-249|-246
Na|Sodium|나트륨(소듐)|23.0|[Ne] 3s|0.93|496|180|98|883
Mg|Magnesium|마그네슘|24.3|[Ne] 3s2|1.31|738|150|650|1090
Al|Aluminium|알루미늄|27.0|[Ne] 3s2 3p|1.61|578|125|660|2519
Si|Silicon|규소|28.1|[Ne] 3s2 3p2|1.9|787|110|1414|3265
P|Phosphorus|인|31.0|[Ne] 3s2 3p3|2.19|1012|100|44|280
S|Sulfur|황|32.1|[Ne] 3s2 3p4|2.58|1000|100|115|445
Cl|Chlorine|염소|35.5|[Ne] 3s2 3p5|3.16|1251|100|-102|-34
Ar|Argon|아르곤|39.9|[Ne] 3s2 3p6||1521||-189|-186
K|Potassium|칼륨(포타슘)|39.1|[Ar] 4s|0.82|419|220|64|759
Ca|Calcium|칼슘|40.1|[Ar] 4s2|1.0|590|180|842|1484
Sc|Scandium|스칸듐|45.0|[Ar] 3d 4s2|1.36|633|160|1541|2836
Ti|Titanium|타이타늄|47.9|[Ar] 3d2 4s2|1.54|659|140|1670|3287
V|Vanadium|바나듐|50.9|[Ar] 3d3 4s2|1.63|651|135|1910|3407
Cr|Chromium|크로뮴|52.0|[Ar] 3d5 4s|1.66|653|140|1907|2671
Mn|Manganese|망가니즈|54.9|[Ar] 3d5 4s2|1.55|717|140|1246|2061
Fe|Iron|철|55.8|[Ar] 3d6 4s2|1.83|762|140|1538|2861
Co|Cobalt|코발트|58.9|[Ar] 3d7 4s2|1.88|760|135|1495|2927
Ni|Nickel|니켈|58.7|[Ar] 3d8 4s2|1.91|737|135|1455|2913
Cu|Copper|구리|63.5|[Ar] 3d10 4s|1.9|745|135|1085|2560
Zn|Zinc|아연|65.4|[Ar] 3d10 4s2|1.65|906|135|420|907
Ga|Gallium|갈륨|69.7|[Ar] 3d10 4s2 4p|1.81|579|130|30|2229
Ge|Germanium|저마늄|72.6|[Ar] 3d10 4s2 4p2|2.01|762|125|938|2833
As|Arsenic|비소|74.9|[Ar] 3d10 4s2 4p3|2.18|944|115||
Se|Selenium|셀레늄|79.0|[Ar] 3d10 4s2 4p4|2.55|941|115|221|685
Br|Bromine|브로민|79.9|[Ar] 3d10 4s2 4p5|2.96|1140|115|-7|59
Kr|Krypton|크립톤|83.8|[Ar] 3d10 4s2 4p6||1351||-157|-153
Rb|Rubidium|루비듐|85.5|[Kr] 5s|0.82|403|235|39|688
Sr|Strontium|스트론튬|87.6|[Kr] 5s2|0.95|549|200|777|1377
Y|Yttrium|이트륨|88.9|[Kr] 4d 5s2|1.22|600|180|1522|3345
Zr|Zirconium|지르코늄|91.2|[Kr] 4d2 5s2|1.33|640|155|1854|4406
Nb|Niobium|나이오븀|92.9|[Kr] 4d4 5s|1.6|652|145|2477|4741
Mo|Molybdenum|몰리브데넘|96.0|[Kr] 4d5 5s|2.16|684|145|2622|4639
Tc|Technetium|테크네튬|[98]|[Kr] 4d5 5s2|2.1|687|135|2157|4262
Ru|Ruthenium|루테늄|101.1|[Kr] 4d7 5s|2.2|710|130|2333|4147
Rh|Rhodium|로듐|102.9|[Kr] 4d8 5s|2.28|720|135|1963|3695
Pd|Palladium|팔라듐|106.4|[Kr] 4d10|2.2|804|140|1555|2963
Ag|Silver|은|107.9|[Kr] 4d10 5s|1.93|731|160|962|2162
Cd|Cadmium|카드뮴|112.4|[Kr] 4d10 5s2|1.69|868|155|321|767
In|Indium|인듐|114.8|[Kr] 4d10 5s2 5p|1.78|558|155|157|2027
Sn|Tin|주석|118.7|[Kr] 4d10 5s2 5p2|1.96|709|145|232|2586
Sb|Antimony|안티모니|121.8|[Kr] 4d10 5s2 5p3|2.05|831|145|631|1587
Te|Tellurium|텔루륨|127.6|[Kr] 4d10 5s2 5p4|2.1|869|140|450|988
I|Iodine|아이오딘|126.9|[Kr] 4d10 5s2 5p5|2.66|1008|140|114|184
Xe|Xenon|제논|131.3|[Kr] 4d10 5s2 5p6|2.6|1170||-112|-108
Cs|Caesium|세슘|132.9|[Xe] 6s|0.79|376|260|28|671
Ba|Barium|바륨|137.3|[Xe] 6s2|0.89|503|215|727|1845
La|Lanthanum|란타넘|138.9|[Xe] 5d 6s2|1.1|538|195|920|3464
Ce|Cerium|세륨|140.1|[Xe] 4f 5d 6s2|1.12|534|185|799|3443
Pr|Praseodymium|프라세오디뮴|140.9|[Xe] 4f3 6s2|1.13|528|185|931|3520
Nd|Neodymium|네오디뮴|144.2|[Xe] 4f4 6s2|1.14|533|185|1016|3074
Pm|Promethium|프로메튬|[145]|[Xe] 4f5 6s2||539|185|1042|
Sm|Samarium|사마륨|150.4|[Xe] 4f6 6s2|1.17|545|185|1072|1794
Eu|Europium|유로퓸|152.0|[Xe] 4f7 6s2||547|185|822|1529
Gd|Gadolinium|가돌리늄|157.2|[Xe] 4f7 5d 6s2|1.2|593|180|1313|3273
Tb|Terbium|터븀|158.9|[Xe] 4f9 6s2||566|175|1359|3230
Dy|Dysprosium|디스프로슘|162.5|[Xe] 4f10 6s2|1.22|573|175|1412|2567
Ho|Holmium|홀뮴|164.9|[Xe] 4f11 6s2|1.23|581|175|1472|2700
Er|Erbium|어븀|167.3|[Xe] 4f12 6s2|1.24|589|175|1529|2868
Tm|Thulium|툴륨|168.9|[Xe] 4f13 6s2|1.25|597|175|1545|1950
Yb|Ytterbium|이터븀|173.0|[Xe] 4f14 6s2||603|175|824|1196
Lu|Lutetium|루테튬|175.0|[Xe] 4f14 5d 6s2|1.0|524|175|1663|3402
Hf|Hafnium|하프늄|178.5|[Xe] 4f14 5d2 6s2|1.3|659|155|2233|4600
Ta|Tantalum|탄탈럼|180.9|[Xe] 4f14 5d3 6s2|1.5|728|145|3017|5455
W|Tungsten|텅스텐|183.8|[Xe] 4f14 5d4 6s2|1.7|759|135|3414|5555
Re|Rhenium|레늄|186.2|[Xe] 4f14 5d5 6s2|1.9|756|135|3185|5590
Os|Osmium|오스뮴|190.2|[Xe] 4f14 5d6 6s2|2.2|814|130|3033|5008
Ir|Iridium|이리듐|192.2|[Xe] 4f14 5d7 6s2|2.2|865|135|2446|4428
Pt|Platinum|백금|195.1|[Xe] 4f14 5d9 6s|2.2|864|135|1768|3825
Au|Gold|금|197.0|[Xe] 4f14 5d10 6s|2.4|890|135|1064|2836
Hg|Mercury|수은|200.6|[Xe] 4f14 5d10 6s2|1.9|1007|150|-39|357
Tl|Thallium|탈륨|204.4|[Xe] 4f14 5d10 6s2 6p|1.8|589|190|304|1473
Pb|Lead|납|207.2|[Xe] 4f14 5d10 6s2 6p2|1.8|716|180|327|1749
Bi|Bismuth|비스무트|209.0|[Xe] 4f14 5d10 6s2 6p3|1.9|703|160|271|1564
Po|Polonium|폴로늄|[209]|[Xe] 4f14 5d10 6s2 6p4|2.0|812|190|254|962
At|Astatine|아스타틴|[210]|[Xe] 4f14 5d10 6s2 6p5|2.2|899||302|
Rn|Radon|라돈|[222]|[Xe] 4f14 5d10 6s2 6p6||1037||-71|-62
Fr|Francium|프랑슘|[223]|[Rn] 7s|0.7|393||21|
Ra|Radium|라듐|[226]|[Rn] 7s2|0.9|509|215|696|
Ac|Actinium|악티늄|[227]|[Rn] 6d 7s2|1.1|519|195|1050|3200
Th|Thorium|토륨|232.0|[Rn] 6d2 7s2|1.3|609|180|1750|4785
Pa|Protactinium|프로트악티늄|231.0|[Rn] 5f2 6d 7s2|1.5|568|180|1572|
U|Uranium|우라늄|238.0|[Rn] 5f3 6d 7s2|1.7|598|175|1135|4131
Np|Neptunium|넵투늄|[237]|[Rn] 5f4 6d 7s2|1.3|605|175|644|
Pu|Plutonium|플루토늄|[244]|[Rn] 5f6 7s2|1.3|581|175|640|3228
Am|Americium|아메리슘|[243]|[Rn] 5f7 7s2||576|175|1176|
Cm|Curium|퀴륨|[247]|[Rn] 5f7 6d 7s2||578||1345|
Bk|Berkelium|버클륨|[247]|[Rn] 5f9 7s2||598||986|
Cf|Californium|캘리포늄|[251]|[Rn] 5f10 7s2||606||900|
Es|Einsteinium|아인슈타이늄|[252]|[Rn] 5f11 7s2||614||860|
Fm|Fermium|페르뮴|[257]|[Rn] 5f12 7s2||627|||
Md|Mendelevium|멘델레븀|[258]|[Rn] 5f13 7s2||635|||
No|Nobelium|노벨륨|[259]|[Rn] 5f14 7s2||639|||
Lr|Lawrencium|로렌슘|[262]|[Rn] 5f14 7s2 7p1||479|||
Rf|Rutherfordium|러더포듐|[267]|[Rn] 5f14 6d2 7s2|||||
Db|Dubnium|더브늄|[268]|[Rn] 5f14 6d3 7s2|||||
Sg|Seaborgium|시보귬|[271]|[Rn] 5f14 6d4 7s2|||||
Bh|Bohrium|보륨|[274]|[Rn] 5f14 6d5 7s2|||||
Hs|Hassium|하슘|[269]|[Rn] 5f14 6d6 7s2|||||
Mt|Meitnerium|마이트너륨|[276]|[Rn] 5f14 6d7 7s2|||||
Ds|Darmstadtium|다름슈타튬|[281]|[Rn] 5f14 6d9 7s1|||||
Rg|Roentgenium|뢴트게늄|[281]|[Rn] 5f14 6d10 7s1|||||
Cn|Copernicium|코페르니슘|[285]|[Rn] 5f14 6d10 7s2|||||
Nh|Nihonium|니호늄|[286]|[Rn] 5f14 6d10 7s2 7p1|||||
Fl|Flerovium|플레로븀|[289]|[Rn] 5f14 6d10 7s2 7p2|||||
Mc|Moscovium|모스코븀|[288]|[Rn] 5f14 6d10 7s2 7p3|||||
Lv|Livermorium|리버모륨|[293]|[Rn] 5f14 6d10 7s2 7p4|||||
Ts|Tennessine|테네신|[294]|[Rn] 5f14 6d10 7s2 7p5|||||
Og|Oganesson|오가네손|[294]|[Rn] 5f14 6d10 7s2 7p6|||||`.split('\n').map((l, i) => { const [s, en, ko, a, ec, x, ie, r, mp, bp] = l.split('|'); return { z: i + 1, s, en, ko, a, ec, x: +x || 0, ie: +ie || 0, r: +r || 0, mp: mp === '' ? null : +mp, bp: bp === '' ? null : +bp }; });
{
const NOB = [2, 10, 18, 36, 54, 86, 118];
for (const e of PT) { // 주기, 족, 갈래
  const z = e.z; e.p = NOB.findIndex(n => z <= n) + 1; const st = NOB[e.p - 2] || 0, k = z - st;
  if (z === 1) e.g = 1; else if (z === 2) e.g = 18; else if (e.p < 4) e.g = k <= 2 ? k : k + 10; else if (e.p < 6) e.g = k; else e.g = k <= 2 ? k : k <= 17 ? 0 : k - 14;
  e.b = e.g === 0 ? 'f' : z === 2 || e.g && e.g <= 2 ? 's' : e.g > 12 ? 'p' : 'd';
  e.c = z === 1 ? 'non' : e.g === 1 ? 'alk' : e.g === 2 ? 'ear' : e.g === 0 ? (z < 72 ? 'lan' : 'act') : e.g <= 12 ? 'tra' : e.g === 18 ? 'nob' : e.g === 17 ? 'hal' : [5, 14, 32, 33, 51, 52].includes(z) ? 'met' : [6, 7, 8, 15, 16, 34].includes(z) ? 'non' : 'pos';
}
const CAT = { alk: ['알칼리 금속', 'Alkali metal', '물과 세게 반응해서 수소와 알칼리 용액이 나와요.'], ear: ['알칼리 토금속', 'Alkaline earth metal', '전자 두 개를 잃고 2+ 이온이 돼요.'], tra: ['전이 금속', 'Transition metal', '여러 산화수, 색이 있는 이온, 촉매가 특징이에요.'], pos: ['그 밖의 금속', 'Other metal', ''], met: ['준금속', 'Metalloid', '금속과 비금속의 가운데예요. 반도체로 써요.'], non: ['비금속', 'Non-metal', ''], hal: ['할로젠', 'Halogen', '전자 하나를 얻어 1− 이온이 돼요. 아래로 갈수록 덜 반응해요.'], nob: ['비활성 기체', 'Noble gas', '바깥 껍질이 꽉 차서 거의 반응하지 않아요.'], lan: ['란타넘족', 'Lanthanide', ''], act: ['악티늄족', 'Actinide', '모두 방사성이에요.'] };
// 시험에 자주 나오는 산화수
const OX = { H: '+1, −1', Li: '+1', Be: '+2', B: '+3', C: '+4, +2, −4', N: '−3, +3, +5', O: '−2 (과산화물 −1)', F: '−1', Na: '+1', Mg: '+2', Al: '+3', Si: '+4', P: '+3, +5, −3', S: '−2, +4, +6', Cl: '−1, +1, +5, +7', K: '+1', Ca: '+2', Sc: '+3', Ti: '+4, +3, +2', V: '+5, +4, +3, +2', Cr: '+3, +6, +2', Mn: '+2, +4, +7', Fe: '+2, +3', Co: '+2, +3', Ni: '+2', Cu: '+2, +1', Zn: '+2', Br: '−1, +5', Rb: '+1', Sr: '+2', Ag: '+1', Sn: '+2, +4', I: '−1, +5, +7', Cs: '+1', Ba: '+2', Hg: '+2, +1', Pb: '+2, +4', Au: '+3, +1', Pt: '+2, +4' };
// 배우는 내용과 잇는 한 줄
const NT = { H: '태우면 물만 나와요. 불을 붙인 나뭇개비를 대면 ‘펑’ 소리가 나요.', He: '첫째 이온화 에너지가 모든 원소에서 가장 커요.', Li: '불꽃색은 진한 빨강. 충전지에 써요.', C: '다이아몬드, 흑연, 그래핀은 모두 탄소예요. 녹지 않고 바로 기체가 돼요(승화).', N: '공기의 78%. 삼중 결합이 강해서 잘 반응하지 않아요.', O: '공기의 21%. 꺼져 가는 불씨를 다시 살려요.', F: '전기음성도가 모든 원소에서 가장 커요.', Na: '불꽃색은 노랑. 은은한 노란빛의 가로등에도 썼어요.', Mg: '태우면 눈부신 흰빛이 나요. 엽록소의 한가운데에 있어요.', Al: 'Mg보다 첫째 이온화 에너지가 낮아요. 바깥 전자가 3p에 있기 때문이에요. 산화물은 양쪽성이에요.', Si: '3주기에서 녹는점이 가장 높아요. 거대 공유 구조예요.', P: '분자 P₄로 있어요. 녹는점은 흰인의 값이에요.', S: 'P보다 첫째 이온화 에너지가 낮아요. 3p에서 짝지은 전자가 서로 밀기 때문이에요. 분자는 S₈이에요.', Cl: '³⁵Cl과 ³⁷Cl이 약 3 : 1이라 원자량이 35.5예요. 연두색 기체예요.', Ar: '전구와 용접에서 공기를 막는 데 써요.', K: '불꽃색은 연보라.', Ca: '불꽃색은 벽돌색. 석회석(CaCO₃)과 뼈에 들어 있어요.', Sc: '이온이 Sc³⁺뿐이고 3d가 비어 있어서, 시험에서는 전이 원소로 치지 않을 때가 많아요.', V: '산화수마다 색이 달라요. 접촉법의 촉매는 V₂O₅예요.', Cr: '전자 배치가 예외예요. 3d⁵4s¹. 다이크로뮴산 이온은 주황, Cr³⁺은 초록이에요.', Mn: 'MnO₄⁻은 보라색이고 센 산화제예요. 적정에 써요.', Fe: 'Fe²⁺은 옅은 초록, Fe³⁺은 노란 갈색. 하버법의 촉매예요.', Co: '비타민 B₁₂에 들어 있어요.', Ni: '알켄에 수소를 붙일 때 촉매로 써요.', Cu: '전자 배치가 예외예요. 3d¹⁰4s¹. Cu²⁺ 용액은 파란색이에요.', Zn: 'Zn²⁺은 3d가 꽉 차서 색이 없어요. 그래서 전이 원소로 치지 않아요.', As: '녹지 않고 바로 기체가 돼요(승화).', Br: '상온에서 액체인 비금속은 브로민뿐이에요. 적갈색이에요.', Ag: 'Ag⁺은 할로젠화 이온과 앙금을 만들어요. Cl⁻ 흰색, Br⁻ 크림색, I⁻ 노란색.', Sn: '녹는점은 흰주석의 값이에요.', I: '회색 고체인데 데우면 보라색 증기가 돼요. 녹말을 청남색으로 바꿔요.', Ba: '불꽃색은 연두. BaSO₄은 녹지 않아서 황산 이온을 찾는 데 써요.', Hg: '상온에서 액체인 금속은 수은뿐이라고 외워 두세요.', Pb: '예전 휘발유와 페인트에 썼지만 독성 때문에 줄였어요.' };
const MODE = { cat: ['종류'], x: ['전기음성도', 'Electronegativity', '', '오른쪽으로 갈수록 커지고 아래로 갈수록 작아져요. 핵전하가 커지면 전자를 세게 당기고, 껍질이 늘면 멀어지고 가려지기 때문이에요. 비활성 기체는 대개 값을 쓰지 않아요.', 'Electronegativity increases across a period and decreases down a group.'], ie: ['이온화 에너지', 'First ionisation energy', 'kJ mol<sup>−1</sup>', '오른쪽으로 갈수록 커지고 아래로 갈수록 작아져요. 2족에서 13족, 15족에서 16족으로 갈 때 조금 내려가는 것이 시험에 자주 나와요. Be과 B, N과 O, Mg과 Al, P과 S을 눌러 비교해 보세요.', 'First ionisation energy generally increases across a period, with small drops at Groups 13 and 16.'], r: ['원자 반지름', 'Atomic radius', 'pm', '오른쪽으로 갈수록 작아지고 아래로 갈수록 커져요. 껍질 수가 같으면 양성자가 많을수록 세게 당겨요. 비활성 기체는 결합을 거의 안 해서 같은 방법으로 못 재니 비워 뒀어요.', 'Atomic radius decreases across a period and increases down a group.'], quiz: ['퀴즈'] };
let pt = { m: 'cat', z: 1, f: '', n: 20, q: null, ok: 0, all: 0, last: 0 }, back = null, bx = 0;
const sup = t => String(t).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
const conf = (e, full) => { let t = e.ec; if (full) for (let m; m = /^\[(\w+)\]/.exec(t);) t = PT.find(q => q.s === m[1]).ec + t.slice(m[0].length); return t.split(' ').map(x => { const m = /^(\d[spdf])(\d*)$/.exec(x); return m ? m[1] + sup(m[2] || 1) : x; }).join(' '); };
const state = e => e.z >= 100 ? '' : [1, 2, 7, 8, 9, 10, 17, 18, 36, 54, 86].includes(e.z) ? '기체' : [35, 80].includes(e.z) ? '액체' : '고체';
const shell = e => { const N = {}; conf(e, 1).split(' ').forEach(x => { const m = /^(\d)[spdf](.+)$/.exec(x); N[m[1]] = (N[m[1]] || 0) + +[...m[2]].map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join(''); }); return Object.values(N).join(', '); };
const num = v => String(v).replace('-', '−'), rng = k => { const L = PT.map(e => e[k]).filter(Boolean); return [Math.min(...L), k === 'ie' ? 1700 : Math.max(...L)]; };
function cell(e) {
  const k = pt.m, v = k === 'cat' || k === 'quiz' ? e.a : e[k] || '–', [a, b] = MODE[k][3] ? rng(k) : [0, 1], w = MODE[k][3] && e[k] ? Math.round(4 + Math.min(1, (e[k] - a) / (b - a)) * 46) : 0;
  const row = e.g ? e.p + 1 : e.p + 4, col = e.g ? e.g + 1 : e.z - (e.p === 6 ? 57 : 89) + 4;
  return `<button class="pe ${MODE[k][3] ? 'ht' : 'c-' + e.c}${pt.f && pt.f !== e.c && k === 'cat' ? ' dim' : ''}" style="grid-row:${row};grid-column:${col}${MODE[k][3] ? `;--w:${w}%` : ''}" data-z="${e.z}" aria-pressed="${e.z === pt.z}" aria-label="${e.z} ${e.ko} ${e.en}"><small>${e.z}</small><b>${e.s}</b><small>${v}</small></button>`;
}
function card() {
  const e = PT[pt.z - 1], c = CAT[e.c], row = (t, v) => v ? `<div><dt>${t}</dt><dd>${v}</dd></div>` : '', st = state(e);
  return `<div class="ph c-${e.c}"><small>${e.z}</small><b>${e.s}</b><small>${e.a}</small></div><div class="pi"><h3>${e.ko} <span lang="en">${e.en}</span></h3><p class="sm">${c[0]} · ${e.g ? e.g + '족' : 'f 구역'} ${e.p}주기 · ${e.b} 구역${st ? ` · 상온에서 ${st}` : ''}</p>${NT[e.s] || c[2] ? `<p>${NT[e.s] || c[2]}</p>` : ''}</div>|<dl>${row('전자 배치', `<span lang="en">${conf(e, e.z <= 36)}</span>`)}${row('껍질마다', e.z <= 20 ? shell(e) : '')}${row('산화수', OX[e.s])}${row('전기음성도', e.x)}${row('첫째 이온화 에너지', e.ie && e.ie + ' kJ mol<sup>−1</sup>')}${row('원자 반지름', e.r && e.r + ' pm')}${row('녹는점', e.mp !== null && num(e.mp) + ' °C')}${row('끓는점', e.bp !== null && num(e.bp) + ' °C')}</dl>`;
}
const mixp = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
function ask() { const L = PT.slice(0, pt.n); let e; do e = L[Math.floor(Math.random() * L.length)]; while (e.z === pt.last); pt.last = e.z; const k = Math.random() < .5; pt.q = { e, k, o: mixp([e, ...mixp(L.filter(x => x !== e)).slice(0, 3)]), d: 0 }; }
function quiz() {
  if (!pt.q) ask(); const { e, k, o, d } = pt.q;
  return `<div class="row" role="group" aria-label="범위">${[[20, '1–20번'], [36, '1–36번']].map(([n, t]) => `<button class="chip" data-pn="${n}" aria-pressed="${pt.n === n}">${t}</button>`).join('')}<span class="sm mu">${pt.all ? `${pt.all}문제 중 ${pt.ok}개 맞힘` : '기호와 이름을 번갈아 물어요'}</span></div>
  <p class="pqz">${k ? `<b lang="en">${e.s}</b>, 무슨 원소일까요?` : `<b>${e.ko}</b> <span lang="en">${e.en}</span>의 기호는?`}</p><div class="opt">${o.map((x, i) => `<button data-po="${i}"${d ? ' disabled' : ''} class="${d ? x === e ? 'r' : d === i + 1 ? 'x' : '' : ''}">${k ? `${x.ko} <span class="sm" lang="en">${x.en}</span>` : `<span lang="en">${x.s}</span>`}</button>`).join('')}</div>
  <div aria-live="polite">${d ? `<div class="ans ${o[d - 1] === e ? 'r' : 'x'}"><p><b>${o[d - 1] === e ? '맞았어요.' : '틀렸어요.'}</b> ${e.z}번 ${e.s}, ${e.ko} (${e.en})${NT[e.s] ? '<br>' + NT[e.s] : ''}</p></div>` : ''}</div>${d ? '<div><button class="b p" data-pnx>다음 문제</button></div>' : ''}`;
}
function body() {
  const m = MODE[pt.m]; if (pt.m === 'quiz') return `<div class="gap" style="max-width:620px">${quiz()}</div>`;
  const s = '<span class="pl" style="grid-column:COL;grid-row:ROW" aria-hidden="true">TXT</span>', lab = (c, r, t) => s.replace('COL', c).replace('ROW', r).replace('TXT', t);
  return `<div class="pgd"><div class="pd" id="ptd">${card().split('|')[0]}</div><div class="pd pe2" id="pte">${card().split('|')[1]}</div>
  <div class="row pj"><label class="sm">찾기 <input id="pts" type="search" autocomplete="off" placeholder="Fe, 철, iron, 26" style="width:9.5em"></label>${[[1, '1–2족'], [4, '3–12족'], [13, '13–18족']].map(([g, t]) => `<button class="b s pjb" data-pg="${g}">${t}</button>`).join('')}<span class="sm mu" id="ptm" role="status"></span></div>
  <div class="ps" id="ptw" tabindex="-1"><div class="pg">${Array.from({ length: 18 }, (_, i) => lab(i + 2, 1, i + 1)).join('')}${[1, 2, 3, 4, 5, 6, 7].map(i => lab(1, i + 1, i)).join('')}${lab(4, 7, '57–71').replace('class="pl"', 'class="pl pf"')}${lab(4, 8, '89–103').replace('class="pl"', 'class="pl pf"')}<i style="grid-row:9;height:10px"></i>${PT.map(cell).join('')}</div></div></div>
  ${m[3] ? `<div class="gap" style="gap:8px"><p><b>${m[0]}</b> <span lang="en" class="sm mu">${m[1]}${m[2] ? `, ${m[2]}` : ''}</span></p><p class="phs" aria-hidden="true"><span>작음</span><i></i><span>큼</span></p><p>${m[3]}</p><p class="en" lang="en">${m[4]}</p></div>` : `<div class="row plg" role="group" aria-label="종류만 진하게 보기">${Object.entries(CAT).map(([k, c]) => `<button data-pc="${k}" class="c-${k}" aria-pressed="${pt.f === k}">${c[0]}</button>`).join('')}</div>`}
  <p class="sm mu">칸의 아래 숫자는 ${m[3] ? m[0] : '원자량'} 값이에요. 원자량은 소수 첫째 자리까지 썼고, 대괄호는 안정한 동위원소가 없는 원소의 질량수예요. 시험에서는 시험지에 주는 자료의 값을 쓰세요. 이온화 에너지, 반지름, 전기음성도는 책마다 조금 다를 수 있어요.</p>`;
}
function draw(keep) {
  const w = document.getElementById('ptw'); if (w) bx = w.scrollLeft;
  document.getElementById('ptb').innerHTML = body(); document.querySelectorAll('#ptp [data-pm]').forEach(b => b.setAttribute('aria-pressed', b.dataset.pm === pt.m)); const n = document.getElementById('ptw'); if (n) n.scrollLeft = bx;
}
function sel(z, move) {
  pt.z = z; document.querySelectorAll('#ptp .pe').forEach(b => b.setAttribute('aria-pressed', +b.dataset.z === z)); [document.getElementById('ptd').innerHTML, document.getElementById('pte').innerHTML] = card().split('|');
  if (move) { const w = document.getElementById('ptw'), b = w.querySelector(`[data-z="${z}"]`); w.scrollTo({ left: b.offsetLeft - w.clientWidth / 2 + 24, behavior: 'smooth' }); }
}
function close() { const p = document.getElementById('ptp'); if (!p) return; p.remove(); document.body.classList.remove('pton'); document.getElementById('app').inert = !!document.querySelector('#lkp,#lvp'); if (back && back.isConnected) back.focus({ preventScroll: true }); }
function click(e) {
  const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset;
  if (b.id === 'ptx') return close();
  if (d.pm) { pt.m = d.pm; draw(); return; }
  if (d.z) return sel(+d.z);
  if (d.pc) { pt.f = pt.f === d.pc ? '' : d.pc; draw(); document.querySelector(`#ptp [data-pc=${d.pc}]`).focus({ preventScroll: true }); return; }
  if (d.pg) { const w = document.getElementById('ptw'), c = w.querySelector(`.pl[style*="grid-column:${+d.pg + 1};"]`); w.scrollTo({ left: c.offsetLeft - 34, behavior: 'smooth' }); return; }
  if (d.pn) { pt.n = +d.pn; pt.q = null; pt.ok = pt.all = 0; return draw(); }
  if (d.po) { const q = pt.q; q.d = +d.po + 1; pt.all++; if (q.o[+d.po] === q.e) pt.ok++; draw(); document.querySelector('#ptp [data-pnx]').focus({ preventScroll: true }); return; }
  if ('pnx' in d) { ask(); draw(); document.querySelector('#ptp [data-po]').focus({ preventScroll: true }); }
}
function find(t) {
  t = t.trim().toLowerCase(); const m = document.getElementById('ptm'); if (!t) { m.textContent = ''; return; }
  const e = PT.find(e => String(e.z) === t || e.s.toLowerCase() === t) || PT.find(e => e.ko.startsWith(t) || e.ko.includes('(' + t) || e.en.toLowerCase().startsWith(t)); m.textContent = e ? `${e.z}번 ${e.ko}` : '찾는 원소가 없어요'; if (e) sel(e.z, 1);
}
var ptOpen = z => {
  if (document.getElementById('ptp')) return; back = document.activeElement; if (z) pt.z = z;
  document.body.insertAdjacentHTML('beforeend', `<div id="ptp" class="ptp" role="dialog" aria-modal="true" aria-labelledby="pth"><div class="ptt"><div class="w2"><h2 id="pth">주기율표</h2><button class="b s" id="ptx">닫기</button></div></div><div class="w2 gap" style="gap:16px;padding-block:16px 40px"><div class="row" role="group" aria-label="보기">${Object.entries(MODE).map(([k, m]) => `<button class="chip" data-pm="${k}" aria-pressed="${pt.m === k}">${m[0]}</button>`).join('')}</div><div id="ptb" class="gap" style="gap:16px"></div></div></div>`);
  document.getElementById('app').inert = true; document.body.classList.add('pton'); const p = document.getElementById('ptp'); p.addEventListener('click', click); p.addEventListener('input', e => { if (e.target.id === 'pts') find(e.target.value); });
  p.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); close(); } }); draw(); document.getElementById('ptx').focus({ preventScroll: true });
};
window.ptOpen = ptOpen;
}

;
/* 학과. f: 과목 가중치(이 앱이 정한 값), d: 무엇을 배우나, n: 지원 전에 확인할 것, u: 단원이 학과에서 쓰이는 곳
   k: ok 지정 과목이 없는 편, math 수학을 요구하는 곳이 많음, more 다른 과목이 더 필요할 수 있음 */
var MAJORS = [
['', [
  { id: 'none', t: '아직 못 정했어요', f: [1, 1, 1], k: 'ok', d: '전공 가중치 없이, 목표까지 많이 남은 과목에 시간을 더 줘요.', n: '정해지면 언제든 바꿀 수 있어요. 공부 기록은 그대로 남아요.', u: {} }]],
['지리와 환경', [
  { id: 'bsc', t: '지리학 BSc', f: [1.25, 1.1, .9], k: 'more', d: '하천, 기후, 재해 같은 자연지리와 GIS, 통계를 많이 다뤄요.', n: 'A-Level로 지원할 때는 지리 과목을 요구하는 곳이 많고, BSc는 수학이나 과학을 좋아해요. IFY에는 지리 모듈이 없으니 대학이 무엇을 대신 보는지 확인하세요.',
    u: { n10: '강수량과 유량의 관계를 회귀직선으로 나타내요.', n12: '두 지역의 차이가 우연인지 검정해요.', n9: '키나 기온처럼 연속된 자료를 다루는 바탕이에요.', n6: '강의 단면적과 유량을 구할 때 써요.', m3: '지진 규모와 인구 증가를 로그와 지수로 나타내요.', n7: '재해 경보가 맞을 확률을 따질 때 써요.' } },
  { id: 'ba', t: '지리학 BA', f: [1, 1.2, 1], k: 'more', d: '도시, 개발, 이주, 정치 같은 인문지리와 에세이가 많아요.', n: 'A-Level로 지원할 때는 지리 과목을 요구하는 곳이 많아요. IFY에는 지리 모듈이 없으니 대학이 무엇을 대신 보는지 확인하세요.',
    u: { e12: '개발 수준과 불평등을 재는 방법이에요.', e16: '세계화가 지역을 어떻게 바꾸는지 분석해요.', e14: '무역이 나라마다 다른 결과를 만드는 이유예요.', e4: '오염과 공유자원 문제를 설명하는 틀이에요.', b32: '다국적 기업이 지역에 주는 영향을 평가해요.', m6: '인구와 소득 자료를 읽는 기본이에요.' } },
  { id: 'env', t: '환경과학', f: [1.2, 1, .85], k: 'more', d: '생태계, 기후, 오염을 과학으로 조사하고 정책과 연결해요.', n: '생물, 화학, 지리 같은 과학 과목을 두 개쯤 요구하는 곳이 많아요. 이 앱의 세 과목만으로는 부족할 수 있어요.',
    u: { n10: '오염과 생물 수의 관계를 분석해요.', n11: '표본으로 전체를 추정하는 현장 조사의 기본이에요.', n12: '정화 사업에 효과가 있었는지 검정해요.', e4: '오염을 외부효과로 설명해요.', e5: '탄소세와 배출권 같은 정책을 비교해요.', b15: '기업의 환경 책임을 따질 때 써요.' } },
  { id: 'plan', t: '도시계획', f: [1.05, 1.15, .95], k: 'ok', d: '주택, 교통, 공원을 어디에 어떻게 만들지 정하는 법을 배워요.', n: '지정 과목이 없는 곳도 많지만 대학마다 달라요.',
    u: { e5: '임대료 상한과 혼잡 통행료가 단골 주제예요.', e4: '교통 혼잡은 외부효과, 공원은 공공재에 가까워요.', m6: '인구와 통행 자료를 정리해요.', n10: '집값과 교통의 관계를 분석해요.', b14: '지역의 강점과 위협을 분석할 때 써요.' } },
  { id: 'dev', t: '국제개발학', f: [.95, 1.25, .95], k: 'ok', d: '나라 사이의 빈부 차이가 왜 생기고 어떻게 줄일지 배워요.', n: '지정 과목이 없는 편이에요. 에세이와 영어 점수를 함께 보는 곳이 많아요.',
    u: { e12: '성장과 삶의 질을 구분하는 첫걸음이에요.', e16: '원조, 부채, 세계화를 다뤄요.', e14: '무역과 보호 정책이 가난한 나라에 주는 영향이에요.', e15: '시장과 정부 중 무엇이 나은지 따져요.', b15: '공정무역을 평가할 때 써요.', n12: '지원 사업에 효과가 있었는지 확인해요.' } },
  { id: 'sus', t: '지속가능경영과 환경관리', f: [1, 1.15, 1.15], k: 'ok', d: '기업과 도시가 환경에 주는 영향을 재고, 줄이는 계획을 세워요.', n: '경영에 가까운 과정은 조건이 넓은 편이지만, 환경과학에 가까우면 과학 과목을 요구할 수 있어요.',
    u: { b32: '세 가지 성과(이윤, 사람, 지구)가 전공의 틀이에요.', b15: 'CSR과 말뿐인 친환경을 구분해요.', e4: '오염을 외부효과로 설명해요.', e5: '탄소세와 배출권을 비교해요.', n10: '배출량이 어떻게 변하는지 분석해요.' } },
  { id: 'land', t: '부동산과 토지경제', f: [1.1, 1.2, 1.1], k: 'ok', d: '땅과 건물의 값, 개발, 투자를 경제와 법으로 다뤄요.', n: '지정 과목이 없는 편이에요. 건물 측량 쪽은 수학이나 물리를 좋아해요.',
    u: { e2: '집값이 오르고 내리는 이유예요.', e5: '임대료 상한의 효과를 따져요.', b21: '건물을 사는 돈을 어떻게 마련할지 정해요.', b33: '투자한 돈을 언제 회수하는지 계산해요.', m3: '대출 이자와 복리를 계산해요.' } },
  { id: 'arch', t: '고고학', f: [1, 1.05, .9], k: 'ok', d: '땅속의 흔적으로 옛사람의 삶을 되살려요. 발굴 실습이 있어요.', n: 'BA는 지정 과목이 없는 편이에요. BSc는 과학 과목을 요구하는 곳이 많아요.',
    u: { m3: '방사성 탄소로 나이를 잴 때 지수를 써요.', n2: '물질이 줄어드는 속도를 지수로 나타내요.', n11: '일부만 파서 전체를 추정해요.', m6: '유물의 크기와 수를 정리해요.', e14: '옛 교역로를 이해하는 바탕이에요.' } }]],
['경제와 금융', [
  { id: 'econ', t: '경제학', f: [1.3, 1.3, .85], k: 'math', d: '사람과 기업, 나라의 선택을 모형과 자료로 설명해요. 대학에서는 수학을 많이 써요.', n: '수학을 요구하는 대학이 많아요. Integrated Maths로 되는지, 몇 등급이 필요한지 꼭 확인하세요.',
    u: { m11: '이윤과 효용의 최대화가 전부 최적화예요.', n1: '한계비용과 탄력성을 미분으로 다뤄요.', n10: '계량경제학의 출발점이에요.', n12: '이론이 자료와 맞는지 검정해요.', e3: '거의 모든 미시 분석에 나와요.', e9: '거시경제학의 첫 모형이에요.' } },
  { id: 'acct', t: '회계와 금융', f: [1.15, 1.1, 1.2], k: 'math', d: '기업의 돈을 기록하고 분석하고, 투자와 위험을 다뤄요.', n: '수학을 요구하거나 수학 성적을 따로 보는 대학이 있어요.',
    u: { b22: '재무제표 분석이 전공의 중심이에요.', b6: '현금흐름과 예산을 1학년부터 다뤄요.', b21: '원가와 자금 조달을 자세히 배워요.', b5: '손익 계산의 기본이에요.', m3: '복리와 현재가치를 계산해요.', n9: '투자 수익의 위험을 재는 바탕이에요.' } },
  { id: 'act', t: '보험계리학', f: [1.45, 1.05, .85], k: 'math', d: '확률과 통계로 보험, 연금의 위험과 가격을 계산해요.', n: '수학 성적을 아주 중요하게 봐요. Further Maths나 Technical Maths를 원하는 곳이 있을 수 있어요.',
    u: { n7: '사고가 났을 때의 확률을 다시 계산해요.', n8: '보험금이 몇 건 나올지 계산하는 바탕이에요.', n9: '손실의 분포를 다뤄요.', n2: '시간에 따른 이자와 사망률을 지수로 나타내요.', n3: '연속된 확률을 적분으로 구해요.', e4: '정보의 비대칭이 보험 시장을 흔드는 이유예요.' } },
  { id: 'fin', t: '금융과 투자', f: [1.3, 1.2, 1.05], k: 'math', d: '주식, 채권, 위험을 분석하고 투자 결정을 배워요.', n: '수학을 요구하거나 수학 성적을 따로 보는 대학이 있어요.',
    u: { n9: '수익률의 위험을 재는 바탕이에요.', m3: '복리와 현재가치를 계산해요.', n10: '주가와 시장의 관계를 분석해요.', e13: '이자율이 시장을 움직이는 이유예요.', b22: '투자할 회사의 재무제표를 읽어요.', b33: '투자안을 숫자로 비교해요.' } },
  { id: 'ecfin', t: '경제학과 금융', f: [1.35, 1.3, .95], k: 'math', d: '경제 이론과 금융시장을 반씩 배워요.', n: '수학을 요구하는 대학이 많아요. Integrated Maths로 되는지 확인하세요.',
    u: { e13: '통화정책과 금융시장이 만나는 곳이에요.', e10: '투자와 이자율의 관계를 배워요.', m11: '효용과 이윤을 최대로 만드는 계산이에요.', n8: '위험을 확률로 다뤄요.', n12: '이론을 자료로 검정해요.' } },
  { id: 'ppe', t: '철학, 정치, 경제(PPE)', f: [1.15, 1.3, .85], k: 'math', d: '사회의 큰 문제를 철학, 정치, 경제의 세 눈으로 봐요.', n: '수학을 요구하거나 좋아하는 대학이 많아요. 경쟁이 센 과정이라 글쓰기와 별도 시험도 확인하세요.',
    u: { e15: '시장과 정부의 역할을 따져요.', e12: '불평등과 공정함을 함께 다뤄요.', e13: '정책의 효과를 분석해요.', b15: '윤리 이론을 실제 문제에 적용해요.', n12: '정책 자료를 판단해요.' } }]],
['경영', [
  { id: 'bus', t: '경영학', f: [1, 1.1, 1.3], k: 'ok', d: '마케팅, 재무, 사람, 운영을 고루 배우고 전략으로 묶어요.', n: '지정 과목이 없는 편이지만, 수학 등급을 보는 대학도 있어요.',
    u: { b8: '성장 전략은 전략 과목에서 다시 나와요.', b14: 'SWOT과 PESTEL은 과제에서 계속 써요.', b22: '회계 과목의 바탕이에요.', b24: '조직을 설계하는 과목으로 이어져요.', e8: '경쟁 전략을 이해하는 틀이에요.', n10: '매출을 예측할 때 써요.' } },
  { id: 'mkt', t: '마케팅', f: [1, 1.05, 1.35], k: 'ok', d: '고객을 이해하고 제품, 가격, 유통, 홍보를 정해요.', n: '지정 과목이 없는 편이에요.',
    u: { b17: '시장 조사와 세분화가 전공의 출발점이에요.', b16: '포지셔닝을 실제 브랜드에 적용해요.', b19: '가격과 광고 전략을 깊게 배워요.', b20: '4P를 하나의 전략으로 묶어요.', e3: '가격을 바꾸면 매출이 어떻게 될지 예측해요.', n12: '두 광고 중 무엇이 나은지 검정해요.' } },
  { id: 'ib', t: '국제경영', f: [.95, 1.2, 1.25], k: 'ok', d: '여러 나라에서 사업할 때의 문화, 환율, 전략을 배워요.', n: '지정 과목이 없는 편이에요. 외국어를 함께 하는 과정은 언어 조건이 있을 수 있어요.',
    u: { b32: '해외 진출 방법을 비교하는 바탕이에요.', e14: '환율과 관세가 이익을 바꿔요.', e16: '세계 공급망의 위험을 다뤄요.', b25: '나라마다 다른 조직 문화를 이해해요.', b14: '나라별 PESTEL 분석이 단골 과제예요.' } },
  { id: 'hr', t: '인사와 조직관리', f: [.9, 1, 1.35], k: 'ok', d: '사람을 뽑고 키우고, 조직이 잘 움직이게 하는 법을 배워요.', n: '지정 과목이 없는 편이에요.',
    u: { b29: '전공의 중심 내용이에요.', b7: '동기 이론을 실제 회사에 적용해요.', b25: '조직 문화를 진단하는 법으로 이어져요.', b30: '리더십 과목의 바탕이에요.', b26: '변화를 이끌 때 저항을 다뤄요.', e11: '노동시장과 실업을 이해해요.' } },
  { id: 'scm', t: '물류와 공급망 관리', f: [1.15, 1.05, 1.25], k: 'ok', d: '물건을 제때, 싸게, 끊기지 않게 보내는 방법을 설계해요.', n: '지정 과목이 없는 편이지만 수학이 도움이 돼요.',
    u: { b28: '전공의 중심 내용이에요.', b4: '생산 방식과 가동률을 다뤄요.', b27: '품질과 린 생산을 깊게 배워요.', m11: '비용이 가장 적은 재고량을 구해요.', n9: '수요가 흔들릴 때 안전 재고를 정해요.', e16: '공급망이 끊기는 충격을 다뤄요.' } },
  { id: 'tour', t: '관광과 호텔경영', f: [.9, 1.05, 1.3], k: 'ok', d: '여행, 호텔, 행사 산업을 운영하고 서비스를 설계해요.', n: '지정 과목이 없는 편이에요. 현장 실습이 있는 과정이 많아요.',
    u: { b27: '서비스 품질을 관리해요.', b19: '성수기와 비수기의 가격을 정해요.', e3: '여행 수요가 소득에 민감한 이유예요.', b29: '계절마다 필요한 직원 수를 계획해요.', e14: '환율이 관광객 수를 바꿔요.' } },
  { id: 'ent', t: '창업과 혁신', f: [1, 1.05, 1.35], k: 'ok', d: '아이디어를 찾아 시험하고 사업으로 키우는 법을 배워요.', n: '지정 과목이 없는 편이에요.',
    u: { b33: '전공의 중심 내용이에요.', b21: '창업 자금을 마련해요.', b5: '몇 개를 팔아야 본전인지 구해요.', b17: '고객이 정말 원하는지 확인해요.', b6: '현금이 마르지 않게 관리해요.' } },
  { id: 'ba2', t: '비즈니스 애널리틱스', f: [1.35, 1.05, 1.15], k: 'math', d: '회사의 자료를 분석해서 결정을 도와요. 코딩도 조금 배워요.', n: '수학 성적을 보는 대학이 많아요.',
    u: { n10: '매출을 예측해요.', n12: '두 방법 중 무엇이 나은지 검정해요.', m6: '자료를 요약하는 기본이에요.', b8: '의사결정나무로 선택을 비교해요.', b28: '재고를 자료로 관리해요.', m8: '모형을 어디까지 믿을지 따져요.' } },
  { id: 'mis', t: '경영정보와 IT 관리', f: [1.15, .95, 1.3], k: 'ok', d: '회사에 필요한 시스템을 고르고 들이고 관리해요.', n: '지정 과목이 없는 곳이 많지만 수학이나 컴퓨터를 좋아해요.',
    u: { b26: '새 시스템을 들일 때의 저항을 다뤄요.', b28: '재고와 공급망 시스템을 이해해요.', b24: '정보가 조직에서 어떻게 흐르는지 봐요.', m5: '함수와 논리가 프로그래밍으로 이어져요.', b33: '기술 투자를 숫자로 평가해요.' } },
  { id: 'event', t: '행사와 이벤트 경영', f: [.9, 1, 1.35], k: 'ok', d: '축제, 전시, 회의를 기획하고 운영해요.', n: '지정 과목이 없는 편이에요. 현장 실습이 있는 과정이 많아요.',
    u: { b6: '행사 예산과 현금흐름을 짜요.', b5: '표를 몇 장 팔아야 하는지 구해요.', b19: '표값과 홍보를 정해요.', b29: '단기 인력을 계획해요.', e3: '표값을 올리면 관객이 얼마나 줄지 예측해요.' } },
  { id: 'sportm', t: '스포츠경영', f: [.95, 1.05, 1.35], k: 'ok', d: '구단, 대회, 스포츠 브랜드를 운영하는 법을 배워요.', n: '지정 과목이 없는 편이에요.',
    u: { b19: '후원과 입장권 가격을 다뤄요.', b16: '팬을 위한 브랜드를 만들어요.', e8: '중계권 시장과 독점을 이해해요.', b22: '구단의 재무를 읽어요.', n10: '성적과 수입의 관계를 분석해요.' } },
  { id: 'fashm', t: '패션경영과 마케팅', f: [.9, 1, 1.4], k: 'ok', d: '패션 브랜드의 기획, 구매, 홍보, 매장을 다뤄요.', n: '지정 과목이 없는 곳이 많아요. 디자인이 섞인 과정은 포트폴리오를 볼 수 있어요.',
    u: { b18: '유행이 짧은 제품의 수명 주기예요.', b28: '빠르게 만들고 재고를 줄이는 법이에요.', b20: '온라인과 매장을 함께 운영해요.', b15: '옷 공장의 노동 조건을 따져요.', b32: '지속 가능한 패션을 평가해요.' } },
  { id: 'air', t: '항공과 공항경영', f: [1.1, 1.1, 1.2], k: 'ok', d: '항공사와 공항의 운영, 노선, 가격, 안전을 배워요.', n: '지정 과목이 없는 편이에요. 조종 훈련이 있는 과정은 신체검사와 훈련비가 따로 있을 수 있어요.',
    u: { e8: '항공은 대표적인 과점 시장이에요.', e3: '출장과 여행 손님의 탄력성이 달라요.', b4: '좌석을 채우는 가동률이 이윤을 좌우해요.', b19: '날짜마다 변하는 표값을 이해해요.', n9: '지연 시간을 분포로 다뤄요.' } }]],
['수학과 컴퓨터', [
  { id: 'maths', t: '수학', f: [1.6, .85, .8], k: 'more', d: '계산보다 증명과 구조를 배워요. 대수, 해석, 확률이 기둥이에요.', n: '수학은 꼭 필요하고, Further Maths까지 원하는 대학이 많아요. Integrated Maths만으로 되는지 반드시 확인하세요.',
    u: { n1: '해석학에서 미분을 처음부터 다시 엄밀하게 다뤄요.', n4: '적분 기술이 미분방정식에 쓰여요.', n5: '수치해석의 첫 방법이에요.', n8: '확률론의 출발점이에요.', m4: '다항식은 대수학으로 이어져요.', m8: '모형의 가정을 따지는 태도가 중요해요.' } },
  { id: 'stat', t: '통계와 데이터과학', f: [1.45, 1, .9], k: 'math', d: '자료를 모으고 분석해서 예측하고 결정해요. 코딩도 함께 배워요.', n: '수학을 요구하는 곳이 많아요. Technical Maths나 Further Maths를 원하는 대학도 있을 수 있어요.',
    u: { n10: '예측 모형의 기본이에요.', n12: '전공 내내 쓰는 방법이에요.', n11: '표본으로 전체를 추정해요.', n7: '베이즈 통계로 이어져요.', m8: '자료 윤리와 과적합을 바로 다뤄요.', b17: '시장 자료는 흔한 실습 주제예요.' } },
  { id: 'cs', t: '컴퓨터과학', f: [1.5, .9, .9], k: 'math', d: '프로그래밍, 알고리즘, 시스템을 배워요. 논리와 수학이 바탕이에요.', n: '수학을 요구하는 곳이 많아요. NCUK는 컴퓨팅 쪽 수학으로 Technical Maths를 소개하니, Integrated Maths로 되는지 확인하세요.',
    u: { m3: '알고리즘의 속도를 로그로 나타내요.', m5: '함수 개념이 프로그래밍과 이어져요.', m7: '확률은 인공지능과 보안의 바탕이에요.', n10: '기계학습의 첫 모형이 회귀예요.', n5: '컴퓨터가 방정식을 푸는 방식이에요.', b33: '기술 창업과 혁신을 이해해요.' } },
  { id: 'ai', t: '인공지능', f: [1.5, .9, .85], k: 'math', d: '컴퓨터가 자료에서 배우게 하는 방법을 배워요.', n: '수학을 요구하는 곳이 많아요. Technical Maths나 Further Maths를 원하는 대학도 있을 수 있어요.',
    u: { n1: '기계학습은 연쇄법칙으로 오차를 줄여요.', n10: '첫 예측 모형이 회귀예요.', n7: '스팸 거르기 같은 확률 모형에 써요.', m11: '오차를 가장 작게 만드는 최적화예요.', m8: '치우친 자료와 과적합을 다뤄요.' } },
  { id: 'cyber', t: '사이버보안', f: [1.35, .9, 1], k: 'math', d: '시스템을 지키고 위험을 찾아 막는 법을 배워요.', n: '수학이나 컴퓨터 과목을 요구하는 곳이 많아요.',
    u: { m7: '비밀번호가 뚫릴 확률을 계산해요.', m3: '경우의 수를 지수와 로그로 나타내요.', n7: '경보가 진짜일 확률을 따져요.', b26: '직원의 습관을 바꾸는 일이 보안의 절반이에요.', b14: '위협을 분석하는 틀이에요.' } },
  { id: 'game', t: '게임 개발', f: [1.35, .85, 1.05], k: 'math', d: '게임을 만드는 프로그래밍, 그래픽, 기획을 배워요.', n: '프로그래밍 중심이면 수학을, 그래픽 중심이면 포트폴리오를 보는 곳이 많아요.',
    u: { m14: '캐릭터의 흔들림과 회전을 sin과 cos으로 만들어요.', m13: '화면의 위치와 충돌을 좌표로 계산해요.', m9: '방향과 거리를 삼각비로 구해요.', m7: '아이템이 나올 확률을 정해요.', b18: '게임의 출시와 수명을 관리해요.' } },
  { id: 'or', t: '경영과학과 최적화', f: [1.5, 1.05, 1], k: 'math', d: '수학으로 가장 좋은 일정, 경로, 재고를 찾아요.', n: '수학을 요구하는 곳이 많아요. Integrated Maths로 되는지 확인하세요.',
    u: { m11: '전공의 중심인 최적화예요.', m2: '조건을 부등식으로 나타내요.', n9: '흔들리는 수요를 다뤄요.', b28: '재고와 배송 문제를 풀어요.', b8: '불확실할 때의 결정을 계산해요.' } }]],
['사회와 법', [
  { id: 'pol', t: '정치와 국제관계', f: [.9, 1.25, .95], k: 'ok', d: '권력, 정책, 나라 사이의 협력과 갈등을 배워요.', n: '지정 과목이 없는 편이에요. 글쓰기 능력을 중요하게 봐요.',
    u: { e13: '선거의 큰 쟁점인 경제 정책이에요.', e14: '무역 갈등과 보호주의를 이해해요.', e15: '시장과 정부의 역할은 정치의 핵심 질문이에요.', e16: '기후 협력이 왜 어려운지 설명해요.', m6: '여론조사 자료를 읽어요.', n11: '여론조사의 오차 범위를 이해해요.' } },
  { id: 'soc', t: '사회학', f: [.95, 1.15, .95], k: 'ok', d: '불평등, 가족, 문화가 사람의 삶을 어떻게 만드는지 배워요.', n: '지정 과목이 없는 편이에요.',
    u: { e12: '불평등을 재는 방법이에요.', e11: '실업이 사람과 지역에 주는 영향이에요.', b17: '설문과 면접 조사 방법을 배워요.', n11: '표본이 전체를 대표하는지 따져요.', n12: '집단 사이의 차이를 검정해요.', m8: '상관과 원인을 구분해요.' } },
  { id: 'psy', t: '심리학', f: [1.25, .95, .95], k: 'more', d: '마음과 행동을 실험과 통계로 연구해요. 생각보다 통계가 많아요.', n: '과학이나 수학 과목을 하나 이상 요구하는 곳이 많아요. 수학이 인정되는지 확인하세요.',
    u: { n12: '실험 결과를 판단하는 기본 도구예요.', n9: '점수와 측정값의 분포를 다뤄요.', n10: '두 변수의 관계를 분석해요.', n11: '표본의 크기를 정해요.', b7: '동기 이론은 조직심리학과 겹쳐요.', m8: '상관과 원인을 구분해요.' } },
  { id: 'law', t: '법학', f: [.85, 1.15, 1.05], k: 'ok', d: '법을 읽고 사례에 적용해 논리적으로 주장해요.', n: '지정 과목이 없는 대학도 많지만 에세이 과목을 좋아해요. LNAT라는 별도 시험을 보는 대학도 있어요.',
    u: { b12: '회사법의 바탕이 되는 기업 형태예요.', e17: '근거를 들어 주장하는 글쓰기 연습이에요.', e8: '독점과 경쟁법이 이어져요.', b15: '기업의 책임을 둘러싼 논쟁이에요.', e5: '규제가 왜 필요한지 설명해요.', n7: '증거의 확률을 잘못 읽는 실수를 피해요.' } },
  { id: 'edu', t: '교육학', f: [1.05, 1, .95], k: 'ok', d: '사람이 어떻게 배우는지, 학교와 정책이 어떤지 연구해요.', n: '교사 자격이 나오는 과정은 가르칠 과목과 경력 같은 조건이 따로 있을 수 있어요.',
    u: { n12: '새 수업 방식에 효과가 있었는지 확인해요.', m6: '성적 자료를 읽는 기본이에요.', e4: '교육을 가치재로 보는 이유예요.', b7: '학습 동기 이론과 이어져요.', b30: '학교 리더십을 이해해요.' } },
  { id: 'crim', t: '범죄학', f: [1, 1.1, .95], k: 'ok', d: '범죄가 왜 생기고 사회가 어떻게 대응하는지 배워요.', n: '지정 과목이 없는 편이에요.',
    u: { n12: '정책이 범죄를 줄였는지 검정해요.', e12: '불평등과 범죄의 관계를 봐요.', m8: '상관과 원인을 구분해요.', e4: '범죄가 남에게 주는 비용을 설명해요.', n11: '설문의 오차를 이해해요.' } },
  { id: 'sw', t: '사회복지', f: [.95, 1.1, 1], k: 'more', d: '어려움을 겪는 사람을 돕고 제도와 이어 주는 일을 배워요.', n: '성적 말고도 면접, 범죄경력조회(DBS), 관련 경험을 볼 수 있어요. 유학생을 받는 과정인지도 확인하세요.',
    u: { e12: '빈곤과 불평등을 이해해요.', e11: '실업이 가정에 주는 영향이에요.', e5: '정부 지원의 효과와 한계를 따져요.', b30: '팀을 이끄는 방식을 배워요.', b35: '실습 일지를 쓰는 연습이 돼요.' } },
  { id: 'pub', t: '행정과 공공정책', f: [1.05, 1.3, 1], k: 'ok', d: '정부가 문제를 고르고 풀고 평가하는 과정을 배워요.', n: '지정 과목이 없는 편이에요.',
    u: { e5: '정책 도구를 비교하는 기본이에요.', e13: '세금과 지출의 효과를 다뤄요.', n12: '정책에 효과가 있었는지 확인해요.', b26: '조직을 바꿀 때의 저항을 다뤄요.', e17: '정책 보고서 쓰기로 이어져요.' } },
  { id: 'anth', t: '인류학', f: [.9, 1.15, .95], k: 'ok', d: '여러 사회의 문화와 생활을 함께 지내며 연구해요.', n: '지정 과목이 없는 편이에요. 생물에 가까운 과정은 과학을 좋아해요.',
    u: { b25: '문화를 설명하는 틀을 비교해요.', e16: '세계화가 지역 문화를 바꾸는 과정이에요.', b17: '면접과 관찰 조사를 배워요.', e12: '발전이 무엇인지 다시 물어요.', b32: '기업이 다른 문화를 만나는 사례예요.' } },
  { id: 'health', t: '공중보건', f: [1.2, 1.05, .95], k: 'more', d: '한 사람이 아니라 사회 전체의 건강을 지키는 방법을 배워요.', n: '과정마다 조건이 많이 달라요. 생물 같은 과학 과목을 요구하는 곳도 있으니 먼저 확인하세요.',
    u: { n7: '검사가 양성일 때 정말 병일 확률이에요.', n12: '예방 사업의 효과를 검정해요.', e4: '예방접종의 외부효과를 설명해요.', m3: '감염이 퍼지는 속도를 지수로 나타내요.', n10: '생활 습관과 건강의 관계를 분석해요.' } }]],
['인문과 언어', [
  { id: 'lang', t: '현대 언어와 번역', f: [.95, 1.1, 1.05], k: 'more', d: '언어와 그 나라의 문화, 문학, 번역을 배워요.', n: '배울 언어의 실력을 요구하기도 하고, 처음부터 시작하는 과정도 있어요. 언어마다 조건을 확인하세요.',
    u: { b32: '나라마다 말과 상품을 바꾸는 현지화를 다뤄요.', b25: '문화의 차이를 설명하는 말을 배워요.', e14: '나라 사이의 교류를 이해해요.', e17: '학술 영어로 쓰는 연습이에요.', b33: '프리랜서와 창업을 이해해요.' } },
  { id: 'eng', t: '영문학', f: [.9, 1.1, 1.05], k: 'more', d: '시, 소설, 희곡을 깊게 읽고 비평을 써요.', n: '영문학 과목을 요구하는 곳이 많아요. IFY 세 과목으로 지원할 수 있는지 먼저 확인하세요.',
    u: { e17: '근거로 주장하는 문단 쓰기 연습이에요.', e15: '산업혁명기 소설의 배경을 이해해요.', e12: '작품 속 계급과 불평등을 읽어요.', b20: '출판 산업의 유통을 이해해요.' } },
  { id: 'his', t: '역사학', f: [.9, 1.2, .95], k: 'more', d: '자료를 비판적으로 읽고 과거를 설명해요.', n: '역사 과목을 요구하는 곳이 많아요. IFY 세 과목으로 지원할 수 있는지 먼저 확인하세요.',
    u: { e15: '시장경제와 계획경제의 역사가 이어져요.', e11: '대공황과 초인플레이션을 이해해요.', e14: '무역의 역사를 설명해요.', e17: '증거로 주장하는 글쓰기 연습이에요.', m6: '인구와 물가 통계를 읽어요.' } },
  { id: 'phil', t: '철학', f: [1.05, 1.1, .95], k: 'ok', d: '논리와 윤리, 지식이 무엇인지 따져 물어요.', n: '지정 과목이 없는 편이에요.',
    u: { b15: '기업 윤리를 여러 이론으로 따져요.', e15: '공정한 분배가 무엇인지 물어요.', m8: '증거에서 결론을 내릴 때의 함정이에요.', n7: '조건부 확률은 합리적 믿음의 문제예요.', e1: '사실과 가치 판단을 나누는 법이에요.' } },
  { id: 'hoa', t: '미술사와 큐레이팅', f: [.9, 1.1, 1.1], k: 'ok', d: '작품과 시대를 읽고 전시로 풀어내요.', n: '지정 과목이 없는 곳이 많지만 역사나 미술을 좋아하는 대학도 있어요.',
    u: { b17: '관람객이 누구인지 조사해요.', b6: '전시 예산을 짜는 바탕이에요.', e3: '하나뿐인 작품의 공급이 왜 비탄력적인지 설명해요.', e4: '박물관을 왜 공공 자금으로 운영하는지 따져요.', b12: '비영리 기관의 형태를 이해해요.', e17: '학술 글쓰기 연습이에요.' } },
  { id: 'ling', t: '언어학', f: [1.05, 1, .95], k: 'ok', d: '사람의 말이 어떤 규칙으로 움직이는지 연구해요.', n: '지정 과목이 없는 곳도 많지만, 영어나 외국어 과목을 좋아하는 대학이 있어요.',
    u: { m14: '말소리는 물결이라 주기와 진폭으로 분석해요.', n12: '두 집단의 말투 차이를 검정해요.', m7: '다음 단어를 확률로 예측해요.', m6: '말뭉치에서 단어의 빈도를 세요.', m8: '자료에서 규칙을 찾을 때의 함정이에요.' } },
  { id: 'asia', t: '동아시아학과 한국학', f: [.9, 1.2, 1.05], k: 'ok', d: '한국, 중국, 일본의 언어, 역사, 사회를 배워요.', n: '지정 과목이 없는 편이에요. 모국어인 언어는 전공으로 못 고르는 대학도 있으니 확인하세요.',
    u: { e12: '동아시아의 빠른 성장을 설명해요.', e14: '수출로 성장한 나라들을 분석해요.', e13: '정부가 산업을 이끈 정책을 다뤄요.', b32: '다국적 기업의 전략을 봐요.', b25: '권력 거리와 집단주의를 따져요.' } },
  { id: 'class', t: '고전학', f: [.9, 1.05, .95], k: 'ok', d: '고대 그리스와 로마의 문학, 역사, 생각을 배워요.', n: '그리스어나 라틴어 없이 시작하는 과정도 있어요. 언어 조건을 확인하세요.',
    u: { e17: '글을 근거로 주장하는 연습이에요.', e14: '고대의 교역을 이해해요.', m9: '고대 그리스에서 시작된 삼각비예요.', e15: '옛 사회가 자원을 나눈 방식과 비교해요.' } },
  { id: 'theo', t: '신학과 종교학', f: [.9, 1.05, 1], k: 'ok', d: '여러 종교의 생각과 글, 사회에 준 영향을 연구해요.', n: '지정 과목이 없는 편이에요.',
    u: { b15: '윤리 문제를 여러 관점으로 따져요.', e1: '사실과 가치 판단을 나누는 연습이에요.', e17: '근거를 들어 쓰는 글의 기본이에요.', b25: '집단이 함께 믿는 가치를 설명해요.' } },
  { id: 'write', t: '문예창작', f: [.85, 1, 1.15], k: 'more', d: '소설, 시, 대본을 쓰고 서로 읽고 고쳐요.', n: '직접 쓴 글을 내라고 하는 곳이 많고, 영문학 과목을 요구하는 곳도 있어요.',
    u: { b33: '작가로 일하는 방법을 생각해요.', b17: '내 글의 독자가 누구인지 정해요.', b20: '책이 독자에게 가는 길이에요.', b35: '겪은 일을 글로 풀어내는 연습이에요.' } }]],
['예술, 건축, 미디어', [
  { id: 'media', t: '미디어와 커뮤니케이션', f: [.9, 1.05, 1.2], k: 'ok', d: '언론, 광고, 온라인 플랫폼이 사회에 주는 영향을 배워요.', n: '지정 과목이 없는 곳도 많지만 영어나 미디어 과목을 좋아해요. 실기 과정은 포트폴리오를 볼 수 있어요.',
    u: { b19: '광고와 홍보 전략을 배워요.', b17: '이용자를 나누고 조사해요.', e8: '소수의 플랫폼이 지배하는 시장이에요.', m8: '뉴스 속 통계의 속임수를 찾아요.', b16: '브랜드의 위치를 읽어요.' } },
  { id: 'design', t: '디자인', f: [.95, .95, 1.25], k: 'more', d: '제품, 화면, 공간을 문제 해결의 눈으로 만들어요.', n: '대부분 포트폴리오를 봐요. 성적만큼 작업물 준비가 중요해요.',
    u: { b18: '제품 수명 주기와 포장을 다뤄요.', b17: '사용자를 조사하는 방법이에요.', b33: '아이디어를 사업으로 바꿔요.', m13: '좌표와 도형은 화면 설계의 기본이에요.', e4: '모두를 위한 디자인의 외부편익을 생각해요.' } },
  { id: 'music', t: '음악과 음악산업', f: [.95, 1, 1.2], k: 'more', d: '연주, 작곡, 이론을 배우거나 음악 시장과 저작권을 다뤄요.', n: '연주와 작곡 과정은 오디션이나 음악 자격을 요구하는 곳이 많아요. 음악산업 과정은 조건이 더 넓은 편이에요.',
    u: { m9: '소리의 높이와 크기가 사인 그래프의 주기와 진폭이에요.', b20: '스트리밍은 유통을 바꾼 예시예요.', b33: '음악가의 창업과 혁신을 다뤄요.', e8: '소수의 음반사와 플랫폼이 지배하는 시장이에요.', b19: '공연과 음원의 가격을 정해요.' } },
  { id: 'photo', t: '사진', f: [.85, 1, 1.25], k: 'more', d: '사진 기술과 함께 이미지로 말하는 법을 배워요.', n: '포트폴리오를 보는 과정이 많아요. 성적만큼 작업물 준비가 중요해요.',
    u: { m9: '빛의 각도와 화각을 이해해요.', b16: '내 사진의 자리를 찾아요.', b21: '장비와 작업의 비용을 관리해요.', b19: '작업의 가격을 정해요.', b33: '프리랜서로 시작하는 법을 생각해요.' } },
  { id: 'film', t: '영화와 영상제작', f: [.85, 1, 1.25], k: 'more', d: '기획부터 촬영, 편집까지 영상을 만들어요.', n: '이론 중심이면 조건이 넓은 편이고, 제작 중심이면 포트폴리오를 보는 곳이 많아요. 성적만큼 작업물 준비가 중요해요.',
    u: { b6: '제작 예산을 짜고 지켜요.', b24: '촬영팀의 역할과 지휘를 이해해요.', b20: '극장과 온라인 중 어디로 보낼지 정해요.', e8: '소수의 플랫폼이 지배하는 시장이에요.', b19: '예고편과 홍보를 계획해요.' } },
  { id: 'jour', t: '저널리즘', f: [1, 1.2, 1.05], k: 'ok', d: '사실을 찾아 확인하고 알기 쉽게 전하는 법을 배워요.', n: '지정 과목이 없는 곳이 많지만 영어 실력과 글을 중요하게 봐요.',
    u: { m8: '통계로 속이는 방법을 알아봐요.', n11: '여론조사의 오차를 읽어요.', e13: '경제 뉴스를 이해하는 바탕이에요.', b15: '보도 윤리를 따져요.', e11: '물가와 실업 기사를 정확히 써요.' } },
  { id: 'build', t: '건축학', f: [1.25, .9, 1], k: 'more', d: '사람이 쓰는 공간을 설계해요. 예술과 기술이 함께 필요해요.', n: '포트폴리오를 보는 곳이 많고, 미술이나 수학, 물리를 원하는 대학도 있어요. IFY 세 과목으로 되는지 먼저 확인하세요.',
    u: { m9: '지붕의 각도와 길이를 구해요.', m13: '도면의 원과 직선을 식으로 나타내요.', m11: '재료를 가장 적게 쓰는 모양을 찾아요.', b6: '공사 예산을 관리해요.', b32: '지속 가능한 건물을 생각해요.', e4: '건물이 이웃에 주는 외부효과예요.' } }]]
];

;
/* 이과와 그 밖의 학과 더하기. need: 보통 필요한 과목 (영국 대학 과목 안내를 바탕으로 한 일반적인 경우). k: 'sci' 이 앱에 없는 과학 과목이 필요함 */
(() => {
  const S = (id, t, m, need, d, n, u) => ({ id, t, f: [m, .85, .85], k: 'sci', need, d, n, u }), O = (id, t, f, k, d, n, u) => ({ id, t, f, k, d, n, u });
  const EN = '수학은 가장 중요한 과목이에요. NCUK 수학에는 Integrated, Technical, Further가 있으니 어느 것이 되는지 확인하세요.';
  const LAB = '실험 과목을 어떻게 인정하는지 대학마다 달라요. 꼭 확인하세요.', MED = '성적 말고도 면접, 입학시험, 관련 경험을 보는 곳이 많고 유학생 자리가 적어요. IFY를 받는 대학인지부터 확인하세요.', CARE = '면접, 건강 검사, 범죄경력조회를 볼 수 있어요. 유학생과 IFY를 받는 과정인지 확인하세요.';
  const add = (g, a) => { const x = MAJORS.find(y => y[0] === g); if (x) x[1].push(...a); };
  const eng = ['공학', [
    S('mech', '기계공학', 1.6, '수학, 물리', '힘, 열, 움직임을 계산해서 기계를 설계해요.', EN, { n1: '위치에서 속도와 가속도를 구할 때 써요.', m12: '힘이 한 일의 양을 적분으로 구해요.', m9: '힘을 두 방향으로 나눠요.', m11: '가볍고 튼튼한 모양을 찾아요.', n5: '손으로 못 푸는 방정식을 컴퓨터로 풀어요.', b27: '공장의 품질 관리와 이어져요.' }),
    S('elec', '전기전자공학', 1.65, '수학, 물리', '회로, 신호, 통신, 전력을 다뤄요.', EN, { m14: '교류 전기가 바로 sin 그래프예요.', n2: '신호가 커지고 줄어드는 속도를 구해요.', m3: '소리와 신호의 크기를 로그로 나타내요.', n4: '신호를 분석하는 적분에 써요.', n8: '통신 오류가 날 확률을 계산해요.' }),
    S('civil', '토목공학', 1.55, '수학, 물리', '다리, 도로, 터널, 물 시설을 설계하고 지어요.', EN, { m9: '다리의 각도와 힘을 계산해요.', m10: '휘는 정도를 미분으로 다뤄요.', n9: '홍수 높이를 분포로 예측해요.', n6: '흙의 양을 수치적분으로 어림해요.', b6: '공사 예산을 관리해요.', e4: '도로와 다리가 왜 공공재에 가까운지 설명해요.' }),
    S('chemeng', '화학공학', 1.55, '화학, 수학', '화학 반응을 공장 크기로 키워 약, 연료, 음식을 만들어요.', '물리를 함께 좋아하는 대학이 많아요. ' + EN, { n2: '반응 속도를 지수로 나타내요.', m3: '산성도 pH가 로그예요.', m11: '가장 많이 얻는 온도를 찾아요.', b4: '생산 방식과 가동률이 공장 설계로 이어져요.', e4: '오염의 외부비용을 따져요.' }),
    S('aero', '항공우주공학', 1.65, '수학, 물리', '비행기, 로켓, 위성을 설계해요.', EN + ' 경쟁이 센 편이에요.', { n1: '속도와 가속도를 계산해요.', m13: '궤도를 식으로 나타내요.', m11: '연료를 가장 적게 쓰는 길을 찾아요.', n5: '컴퓨터로 근을 찾는 방법이에요.', m9: '날개의 각도와 힘을 다뤄요.' }),
    S('robot', '로봇과 메카트로닉스', 1.65, '수학, 물리', '기계, 전자, 프로그래밍을 합쳐 움직이는 로봇을 만들어요.', EN, { m9: '로봇 팔의 위치를 삼각비로 구해요.', m14: '모터의 회전을 sin과 cos으로 나타내요.', n10: '센서 자료에서 관계를 찾아요.', n7: '센서가 맞을 확률을 다시 계산해요.', b4: '공장 자동화와 이어져요.' }),
    S('mater', '재료공학', 1.5, '수학, 그리고 물리나 화학', '금속, 플라스틱, 반도체가 왜 그런 성질을 갖는지 배워요.', EN, { m3: '온도에 따른 변화를 지수와 로그로 다뤄요.', n9: '재료 강도의 차이를 분포로 봐요.', n12: '새 재료가 더 강한지 검정해요.', n10: '성분과 강도의 관계를 분석해요.', b18: '새 재료가 제품이 되는 과정이에요.' }),
    S('bioeng', '의공학', 1.5, '수학, 그리고 물리나 생물, 화학', '의료 기기, 인공 관절, 병원 영상 장비를 만들어요.', EN, { n2: '약이 몸에서 줄어드는 속도예요.', m14: '심장 신호 같은 물결을 다뤄요.', n12: '기기에 효과가 있는지 검정해요.', n7: '검사 결과가 맞을 확률이에요.', b15: '환자의 안전과 윤리를 따져요.' }),
    S('energy', '에너지공학', 1.5, '수학, 물리', '태양광, 풍력, 배터리와 전력망을 다뤄요.', EN, { m12: '하루 동안 만든 전기의 양을 적분으로 구해요.', n10: '날씨와 발전량의 관계를 분석해요.', e4: '탄소의 외부비용을 설명해요.', e5: '보조금과 탄소세를 비교해요.', b8: '발전소 투자를 언제 회수하는지 계산해요.' }),
    S('enveng', '환경공학', 1.45, '수학, 그리고 화학이나 물리', '물, 공기, 쓰레기를 깨끗하게 처리하는 시설을 설계해요.', EN, { n2: '오염 물질이 줄어드는 속도예요.', n11: '물을 일부만 떠서 전체를 추정해요.', n6: '흐른 물의 양을 어림해요.', e4: '오염을 외부효과로 설명해요.', b32: '지속 가능한 사업을 평가해요.' }),
    O('softeng', '소프트웨어공학', [1.5, .9, .95], 'math', '여러 사람이 함께 큰 프로그램을 만들고 관리하는 법을 배워요.', '수학을 요구하는 곳이 많아요. Integrated Maths로 되는지, 컴퓨터 과목이 필요한지 확인하세요.', { m5: '함수를 묶고 거꾸로 푸는 생각이 코드로 이어져요.', m3: '프로그램의 속도를 로그로 비교해요.', m7: '오류가 날 확률을 따져요.', b27: '품질 보증이 테스트와 같은 생각이에요.', b26: '새 시스템을 들일 때의 저항을 다뤄요.' }),
    S('indeng', '산업공학과 생산관리', 1.45, '수학, 그리고 물리를 원하는 곳이 많음', '공장과 서비스를 더 빠르고 싸고 안전하게 만들어요.', EN, { m11: '비용이 가장 적은 방법을 찾아요.', n9: '불량이 나올 비율을 분포로 봐요.', b4: '생산 방식과 가동률이 전공의 중심이에요.', b27: '린 생산과 품질을 깊게 배워요.', b28: '재고를 계산해요.' })]];
  const sci = ['자연과학', [
    S('phys', '물리학', 1.65, '수학, 물리', '가장 작은 입자부터 우주까지 움직이는 규칙을 찾아요.', '수학을 아주 많이 써요. Further Maths를 좋아하는 대학이 많아요.', { n1: '운동을 미분으로 나타내요.', n4: '적분 기술을 계속 써요.', m14: '파동이 sin과 cos이에요.', n2: '방사성 붕괴가 지수예요.', n11: '측정의 오차를 다뤄요.' }),
    S('astro', '천문학과 천체물리', 1.65, '수학, 물리', '별, 은하, 우주의 시작을 관측과 계산으로 연구해요.', '수학을 아주 많이 써요. Further Maths를 좋아하는 대학이 많아요.', { m3: '별의 밝기를 로그로 재요.', m9: '별까지의 거리를 각도로 구해요.', n10: '은하의 거리와 속도의 관계를 직선으로 나타내요.', m13: '행성의 길을 식으로 나타내요.', n5: '손으로 못 푸는 궤도 식을 풀어요.' }),
    S('chem', '화학', 1.35, '화학, 그리고 수학이나 다른 과학', '물질이 무엇으로 되어 있고 어떻게 바뀌는지 실험해요.', LAB, { m3: 'pH와 반응 속도를 로그로 계산해요.', n2: '반응이 느려지는 속도예요.', n10: '농도와 빛의 관계를 직선으로 나타내요.', n12: '두 실험 결과가 다른지 검정해요.', m6: '측정값을 정리하는 기본이에요.' }),
    S('biol', '생물학', 1.25, '생물, 그리고 화학', '세포부터 생태계까지 살아 있는 것을 연구해요.', LAB, { n12: '실험 결과를 판단하는 기본이에요.', m3: '세균이 늘어나는 속도예요.', n9: '키나 무게 같은 자료의 분포예요.', n11: '표본으로 전체 수를 추정해요.', m7: '유전될 확률을 계산해요.' }),
    S('biochem', '생화학', 1.3, '화학, 생물', '생명 안에서 일어나는 화학 반응을 배워요.', LAB + ' 수학도 도움이 돼요.', { n2: '효소가 일하는 속도를 다뤄요.', m3: '산성도와 농도를 로그로 나타내요.', n10: '실험값에 맞는 직선을 찾아요.', n12: '약의 효과를 검정해요.', m5: '점근선에 가까워지는 그래프가 자주 나와요.' }),
    S('biotech', '생명공학과 유전학', 1.3, '생물, 화학', '유전자를 읽고 바꿔서 약, 음식, 치료법을 만들어요.', LAB, { m7: '유전 형질이 나타날 확률이에요.', n8: '여러 번 실험할 때의 확률이에요.', n12: '유전자와 병의 관계를 검정해요.', b33: '바이오 창업을 이해해요.', b15: '생명 윤리 논쟁과 이어져요.' }),
    S('neuro', '신경과학', 1.3, '생물이나 화학, 그리고 다른 과학이나 수학', '뇌와 신경이 어떻게 생각과 행동을 만드는지 연구해요.', LAB, { m14: '뇌파를 물결로 분석해요.', n10: '뇌 활동과 행동의 관계를 분석해요.', n12: '두 집단의 차이를 검정해요.', n7: '검사의 정확도를 따져요.', m8: '상관과 원인을 구분해요.' }),
    S('geol', '지질학', 1.35, '과학이나 수학 가운데 두 과목', '땅과 암석, 지진, 자원을 조사해요. 야외 조사가 많아요.', '지리를 과학으로 인정하는지 대학마다 달라요.', { m3: '지진 규모가 로그예요.', n2: '암석의 나이를 지수로 구해요.', m9: '지층이 기운 각도를 재요.', n6: '땅속 자원의 양을 어림해요.', e14: '자원 무역을 이해해요.' }),
    S('ocean', '해양과학', 1.35, '과학이나 수학 가운데 두 과목', '바다의 물, 생물, 기후를 함께 연구해요.', LAB, { m14: '밀물과 썰물이 sin 그래프예요.', n10: '수온과 생물 수의 관계를 분석해요.', n11: '일부 바다만 조사해 전체를 추정해요.', e4: '물고기 남획은 공유자원 문제예요.', e16: '기후 협력이 왜 어려운지 봐요.' }),
    S('zoo', '동물학', 1.2, '생물, 그리고 다른 과학이나 수학', '동물의 몸, 행동, 진화, 보전을 배워요.', LAB, { n11: '일부만 세어 전체 수를 추정해요.', n12: '행동의 차이를 검정해요.', m3: '개체 수가 늘어나는 모양이에요.', n10: '몸무게와 수명의 관계를 봐요.', e4: '보호구역이 왜 필요한지 설명해요.' }),
    S('food', '식품과학', 1.2, '화학이나 생물', '안전하고 맛있는 음식을 만들고 보관하는 과학이에요.', LAB, { n9: '제품 무게의 차이를 분포로 관리해요.', n12: '맛 평가 결과를 검정해요.', b27: '품질 보증이 식품 안전의 바탕이에요.', b18: '새 제품을 내놓는 과정이에요.', m3: '세균이 늘어나는 속도예요.' }),
    S('agri', '농학', 1.15, '생물이나 화학을 원하는 곳이 많음', '작물, 동물, 땅을 다루고 농장을 경영해요.', '농업경영에 가까운 과정은 조건이 넓은 편이에요.', { e3: '농산물의 수요가 왜 비탄력적인지 봐요.', e5: '최저 가격과 보조금을 다뤄요.', n12: '새 비료에 효과가 있는지 검정해요.', b5: '농장의 손익분기점을 구해요.', b28: '상하기 쉬운 재고를 관리해요.' })]];
  const med = ['의학과 보건', [
    S('med', '의학', 1.3, '화학, 생물, 그리고 수학이나 물리', '병을 알아내고 치료하는 의사가 되는 과정이에요.', MED, { n7: '검사가 양성일 때 정말 병일 확률이에요.', n12: '새 치료가 나은지 판단해요.', n11: '연구 논문의 신뢰구간을 읽어요.', n2: '약이 몸에서 줄어드는 속도예요.', m8: '상관과 원인을 구분해요.', b15: '의료 윤리를 따지는 연습이에요.' }),
    S('dent', '치의학', 1.25, '화학, 생물', '치아와 입안의 병을 막고 치료해요.', MED, { n12: '치료 방법을 비교해요.', n7: '검사의 정확도를 따져요.', m6: '환자 자료를 정리해요.', b12: '개인 병원의 법적 형태예요.', b6: '병원의 현금흐름을 관리해요.' }),
    S('vet', '수의학', 1.25, '화학, 생물, 그리고 수학이나 물리', '동물의 병을 치료하고 농장과 음식의 안전을 지켜요.', MED, { m3: '병이 퍼지는 속도예요.', n7: '검사가 맞을 확률이에요.', n12: '약의 효과를 검정해요.', m5: '몸무게에 따라 약의 양을 정하는 함수예요.', b11: '동물병원도 하나의 기업이에요.' }),
    S('pharm', '약학', 1.35, '화학, 그리고 생물이나 수학, 물리', '약이 어떻게 만들어지고 몸에서 일하는지 배워요. 약사가 되는 과정이에요.', '면접을 보는 곳이 많아요. 졸업한 뒤 약사로 등록하는 조건도 함께 확인하세요.', { n2: '약의 농도가 줄어드는 식이에요.', m3: '약이 절반이 되는 시간을 로그로 구해요.', n12: '임상시험 결과를 검정해요.', e3: '꼭 필요한 약의 수요가 왜 비탄력적인지 봐요.', e8: '특허가 독점을 만드는 이유예요.' }),
    S('biomed', '의생명과학', 1.25, '생물이나 화학 (둘 다 원하는 곳이 많음)', '병의 원인과 검사, 치료를 실험실에서 연구해요.', LAB + ' 의학과로 가는 지름길로 생각하면 안 돼요.', { n12: '실험 결과를 판단해요.', n7: '검사의 정확도를 계산해요.', m3: '세균과 바이러스가 늘어나는 속도예요.', n10: '두 측정값의 관계를 봐요.', n8: '여러 번 검사할 때의 확률이에요.' }),
    S('nurse', '간호학', 1.1, '생물을 원하는 곳이 많음', '환자를 돌보고 치료를 도와요. 병원 실습이 절반쯤 돼요.', CARE, { m6: '환자 기록을 읽는 기본이에요.', n12: '돌봄 방법의 효과를 확인해요.', b7: '팀의 동기를 이해해요.', b30: '병동을 이끄는 방식이에요.', b35: '실습 일지를 쓰는 연습이 돼요.' }),
    S('physio', '물리치료', 1.15, '생물을 원하는 곳이 많음', '운동과 치료로 몸의 움직임을 되찾게 도와요.', CARE, { m9: '관절의 각도를 재요.', n12: '치료 효과를 검정해요.', n10: '운동량과 회복의 관계를 봐요.', b35: '실습 뒤 성찰하는 글을 써요.', b7: '환자의 동기를 북돋우는 바탕이에요.' }),
    S('ot', '작업치료', 1.05, '생물을 원하는 곳이 있음', '다치거나 아픈 사람이 일상을 다시 할 수 있게 도와요.', CARE, { n12: '치료 효과를 확인해요.', b35: '성찰 일지 쓰기가 실습에 이어져요.', b26: '생활을 바꿀 때의 저항을 이해해요.', e12: '생활의 질을 재는 법과 이어져요.' }),
    S('radio', '방사선과 의료영상', 1.25, '과학 한 과목 이상 (물리나 생물)', '엑스레이와 MRI로 몸속을 찍고 치료해요.', CARE, { n2: '방사선이 줄어드는 속도예요.', m3: '투과되는 양을 지수로 나타내요.', n7: '영상 판독이 맞을 확률이에요.', m9: '찍는 각도와 거리를 계산해요.' }),
    S('optom', '검안학', 1.3, '생물, 화학, 수학, 물리 가운데 두 과목', '눈을 검사하고 안경과 렌즈를 처방해요.', '면접과 졸업 뒤 등록 조건도 확인하세요.', { m9: '빛이 꺾이는 각도를 계산해요.', m5: '렌즈 식이 분수 함수예요.', n9: '시력 측정값의 분포를 봐요.', b12: '안경원을 여는 법적 형태예요.' }),
    S('nutri', '영양학', 1.15, '생물이나 화학', '음식이 건강에 주는 영향을 과학으로 연구해요.', '영양사 자격이 나오는 과정은 조건이 더 까다로울 수 있어요.', { n10: '식습관과 건강의 관계를 분석해요.', n12: '식단의 효과를 검정해요.', m8: '상관과 원인을 구분해요.', e4: '설탕세와 해로운 소비를 다뤄요.', b16: '건강식품 시장을 이해해요.' }),
    S('sports', '스포츠과학', 1.15, '과학 한 과목 (수학을 인정하는 곳도 있음)', '운동할 때 몸과 마음이 어떻게 움직이는지 측정해요.', '수학만으로 되는지 대학마다 확인하세요.', { m10: '속도와 가속도를 구해요.', n10: '훈련량과 기록의 관계를 분석해요.', n12: '훈련 방법을 비교해요.', b7: '선수의 동기를 이해해요.', m9: '자세의 각도를 분석해요.' })]];
  const at = MAJORS.findIndex(x => x[0] === '수학과 컴퓨터') + 1; MAJORS.splice(at, 0, eng, sci, med);
  add('경영', [
    O('pr', '광고와 PR', [.9, 1, 1.4], 'ok', '브랜드의 이야기를 만들고 사람들에게 알려요.', '지정 과목이 없는 편이에요.', { b19: '광고와 홍보 방법을 비교해요.', b16: '브랜드의 자리를 정해요.', b17: '누구에게 말할지 정해요.', n12: '두 광고의 효과를 검정해요.', b15: '회사의 평판을 다뤄요.' }),
    O('proj', '프로젝트와 건설관리', [1.15, 1, 1.25], 'ok', '건물이나 큰 사업을 정해진 시간과 돈 안에 끝내요.', '지정 과목이 없는 곳이 많아요. 기술에 가까운 과정은 수학이나 물리를 좋아해요.', { b6: '예산과 실제의 차이를 관리해요.', b8: '불확실할 때의 결정을 계산해요.', b28: '자재가 제때 오게 해요.', b30: '여러 팀을 이끌어요.', m9: '도면의 길이와 각도를 읽어요.' })]);
  add('수학과 컴퓨터', [
    O('mathecon', '수학과 경제', [1.5, 1.2, .8], 'math', '수학을 깊게 배우면서 경제 이론에 바로 써요.', '수학은 꼭 필요하고 Further Maths를 원하는 대학도 많아요. Integrated Maths로 되는지 반드시 확인하세요.', { m11: '최대와 최소가 경제 모형의 중심이에요.', n1: '한계비용과 탄력성을 미분으로 다뤄요.', n12: '이론을 자료로 검정해요.', e8: '게임 이론으로 이어져요.', e10: '승수를 식으로 이끌어 내요.' })]);
  add('사회와 법', [
    O('child', '아동학', [.95, 1, 1.05], 'ok', '아이가 자라고 배우는 과정과 가족, 정책을 배워요.', '지정 과목이 없는 편이에요. 실습이 있으면 범죄경력조회를 볼 수 있어요.', { n12: '교육 방법의 효과를 확인해요.', e12: '빈곤이 아이에게 주는 영향이에요.', b7: '동기 이론이 학습과 이어져요.', b35: '관찰하고 성찰하는 글을 써요.', m8: '상관과 원인을 구분해요.' }),
    O('peace', '전쟁과 안보, 평화학', [.9, 1.25, .95], 'ok', '갈등이 왜 생기고 어떻게 막는지 연구해요.', '지정 과목이 없는 편이에요. 에세이 능력을 중요하게 봐요.', { e14: '무역과 제재를 이해해요.', e16: '세계가 함께 풀 문제를 다뤄요.', e12: '가난과 갈등의 관계를 봐요.', e8: '죄수의 딜레마가 군비 경쟁을 설명해요.', m6: '피해 자료를 읽어요.' })]);
  add('인문과 언어', [
    O('liberal', '자유전공(Liberal Arts)', [1, 1.15, 1], 'ok', '여러 학문을 함께 배우고, 나중에 깊이 볼 분야를 골라요.', '조건이 넓은 편이지만 성적과 자기소개서를 자세히 보는 곳이 많아요.', { e15: '사회를 움직이는 방식을 비교해요.', m8: '증거를 판단하는 힘이에요.', b15: '윤리 문제를 여러 눈으로 봐요.', e17: '근거를 들어 쓰는 연습이에요.', n10: '자료를 읽는 기본이에요.' }),
    O('tesol', '영어교육(TESOL)', [.9, 1.05, 1.05], 'ok', '영어를 외국어로 가르치는 방법을 배워요.', '영어 점수를 높게 요구할 수 있어요.', { n12: '수업 방법의 효과를 비교해요.', b7: '학습자의 동기를 이해해요.', b25: '문화의 차이를 다뤄요.', e17: '학술 영어로 쓰는 연습이에요.', m6: '시험 점수를 정리해요.' })]);
  add('예술, 건축, 미디어', [
    O('anim', '애니메이션', [1.05, .9, 1.1], 'more', '그림과 3D로 움직이는 이야기를 만들어요.', '포트폴리오를 보는 곳이 많고, 미술 과목을 원하는 대학도 있어요.', { m14: '부드러운 움직임을 sin 곡선으로 만들어요.', m13: '화면의 위치를 좌표로 다뤄요.', b6: '제작비를 관리해요.', b33: '작은 스튜디오를 여는 바탕이에요.' }),
    O('inter', '실내디자인', [1.05, .9, 1.15], 'more', '집, 가게, 사무실의 안쪽 공간을 설계해요.', '포트폴리오를 보는 곳이 많고, 미술 과목을 원하는 대학도 있어요.', { m9: '각도와 길이를 계산해요.', m11: '좁은 공간을 가장 넓게 써요.', b16: '가게의 분위기로 브랜드를 보여 줘요.', b6: '공사 예산을 짜요.', b32: '오래 쓰는 재료를 골라요.' }),
    O('fashd', '패션디자인', [.95, .9, 1.25], 'more', '옷을 기획하고 그리고 직접 만들어요.', '포트폴리오를 보는 곳이 많고, 미술 과목을 원하는 대학도 있어요.', { b18: '유행의 수명 주기를 이해해요.', b17: '누가 입을 옷인지 정해요.', b19: '옷의 가격을 정해요.', b15: '옷 공장의 노동 조건을 따져요.', b28: '재고를 줄이는 방법이에요.' })]);
})();
/* 고르는 순서. 경쟁이 높고 직업과 바로 이어지는 학과부터. 여기 없는 학과는 원래 순서대로 그 뒤에 온다 */
{
  const G = ['', '의학과 보건', '수학과 컴퓨터', '공학', '경제와 금융', '사회와 법', '자연과학', '경영', '지리와 환경', '인문과 언어', '예술, 건축, 미디어'];
  const T = ['med', 'dent', 'pharm', 'vet', 'nurse', 'biomed', 'physio', 'cs', 'ai', 'stat', 'maths', 'elec', 'mech', 'softeng', 'chemeng', 'aero', 'bioeng', 'robot', 'civil', 'econ', 'fin', 'acct', 'ecfin', 'act', 'law', 'psy', 'pol', 'edu', 'biotech', 'biochem', 'biol', 'chem', 'phys', 'neuro', 'bus', 'ib', 'mkt', 'build', 'media', 'design'];
  const at = (L, x) => L.includes(x) ? L.indexOf(x) : L.length;
  MAJORS.sort((a, b) => at(G, a[0]) - at(G, b[0])); for (const [, a] of MAJORS) a.sort((x, y) => at(T, x.id) - at(T, y.id));
}

// 목록에 없는 학과. 맨 끝에 둔다
MAJORS.push(['기타', [{ id: 'other', t: '선택지에 없어요', f: [1, 1, 1], k: 'ok', d: '전공 가중치 없이, 목표까지 많이 남은 과목에 시간을 더 줘요. 비슷한 학과가 있으면 그것을 골라도 돼요.', n: '꼭 필요한 과목은 지원할 대학의 학과 홈페이지에서 확인하세요. 그 과목을 더 하고 싶으면 목표 탭의 ‘공부 비중’을 올리면 돼요.', u: {} }]]);

;
/* 학과 더하기 2. 한 줄에 하나: 앞에 올 학과 | id | 이름 | 영어 이름 | 가중치 수학,경제,경영 | k | 보통 필요한 과목 | 무엇을 배우나 | 확인할 것 | 단원: 쓰이는 곳 ; …
   확인할 것의 줄임: E 공학 수학, L 실험 과목, M 의료 경쟁, C 돌봄 직업, P 작업물, W 지정 과목 없음, A 어문. 앞에 글을 붙이면 함께 나온다
   M_EN: 원래 있던 학과의 영어 이름(찾기에 쓴다), M_SCI: 이과 학과에 더하는 과학·Technical 단원 */
{
const NT = { E: '수학은 가장 중요한 과목이에요. NCUK 수학에는 Integrated, Technical, Further가 있으니 어느 것이 되는지 확인하세요.', L: '실험 과목을 어떻게 인정하는지 대학마다 달라요. 꼭 확인하세요.', M: '성적 말고도 면접, 입학시험, 관련 경험을 보는 곳이 많고 유학생 자리가 적어요. IFY를 받는 대학인지부터 확인하세요.', C: '면접, 건강 검사, 범죄경력조회를 볼 수 있어요. 유학생과 IFY를 받는 과정인지 확인하세요.', P: '포트폴리오나 오디션을 보는 곳이 많아요. 성적만큼 작업물 준비가 중요해요.', W: '지정 과목이 없는 곳이 많지만 대학마다 달라요. 영어 점수를 꼭 확인하세요.', A: '처음 배우는 사람을 받는 과정과 이미 배운 사람만 받는 과정이 나뉘어요. 외국에서 1년을 보내는 과정인지도 확인하세요.' };
const T = `
nurse | midwife | 조산학 | Midwifery | 1.05,.85,.85 | sci | 생물을 원하는 곳이 많음 | 임신부터 출산 뒤까지 산모와 아기를 돌봐요. 병원 실습이 절반쯤 돼요. | C | m6: 산모와 아기의 기록을 읽는 기본이에요. ; n12: 돌봄 방법의 효과를 확인해요. ; bi11: 생식과 감수분열이 바로 이어져요. ; bi13: 유전 질환을 설명할 때 써요. ; b30: 분만실 팀을 이끄는 방식이에요.
midwife | para | 응급구조학 | Paramedic Science | 1.1,.85,.85 | sci | 생물 같은 과학을 원하는 곳이 많음 | 사고와 응급 상황에서 환자를 살피고 처치해요. | 운전면허와 체력 조건을 보는 곳도 있어요. C | m5: 몸무게에 따라 약의 양을 정하는 함수예요. ; bi17: 심장과 혈압을 읽는 바탕이에요. ; bi9: 산소가 몸에 퍼지는 과정이에요. ; m7: 증상으로 병을 짐작하는 확률이에요. ; b7: 힘든 현장에서 팀의 동기를 지켜요.
physio | slt | 언어치료 | Speech and Language Therapy | 1.05,.85,.85 | sci | 과학 한 과목을 원하는 곳이 많음 | 말하기, 듣기, 삼키기가 어려운 사람을 도와요. | 영어 점수를 다른 과정보다 높게 요구하는 편이에요. C | m14: 목소리를 물결로 분석해요. ; n12: 치료 앞뒤의 차이를 검정해요. ; bi10: 신경이 근육에 신호를 보내는 과정이에요. ; b35: 실습 뒤 성찰하는 글을 써요. ; m8: 연구 결과를 의심하며 읽어요.
slt | audio | 청각학 | Audiology | 1.2,.85,.85 | sci | 과학이나 수학 한두 과목 | 귀와 균형 감각을 검사하고 보청기를 맞춰요. | C | m3: 소리의 크기 dB이 로그예요. ; m14: 소리의 높이와 크기를 sin 그래프로 봐요. ; bi10: 소리가 신경 신호로 바뀌는 바탕이에요. ; n9: 청력 측정값의 분포를 읽어요.
nutri | diet | 임상영양학 | Dietetics | 1.15,.85,.85 | sci | 화학, 생물 | 환자의 병에 맞는 식단을 짜는 영양사가 되는 과정이에요. | 영양학과 달리 영양사로 등록하는 자격과 이어져서 조건이 더 까다로워요. C | bi25: 당뇨 환자의 혈당 조절이에요. ; bi1: 탄수화물, 단백질, 지방의 구조예요. ; c3: 영양소의 양을 계산하는 바탕이에요. ; n12: 식단의 효과를 검정해요. ; m2: 하루에 먹을 양의 범위를 부등식으로 나타내요.
physio | podi | 발 치료학 | Podiatry | 1.05,.85,.85 | sci | 생물을 원하는 곳이 많음 | 발과 다리의 병을 치료하고 걷는 법을 바로잡아요. | C | m9: 걸을 때 관절의 각도를 재요. ; bi17: 발까지 피가 잘 도는지 살펴요. ; bi25: 당뇨가 발에 주는 문제를 이해해요. ; n12: 치료 효과를 검정해요. ; b12: 개인 치료실의 법적 형태예요.
podi | osteo | 정골요법과 카이로프랙틱 | Osteopathy Chiropractic | 1.05,.85,.9 | sci | 생물, 그리고 다른 과학 | 손으로 뼈와 근육을 다뤄 통증을 줄이는 법을 배워요. | 나라마다 자격을 인정하는지가 달라요. 한국에서 쓸 생각이면 먼저 알아보세요. C | m9: 뼈와 관절의 각도를 다뤄요. ; bi24: 근육이 줄어드는 원리예요. ; n12: 치료에 정말 효과가 있는지 따져요. ; b33: 치료실을 여는 창업을 생각해요.
radio | odp | 수술실 보건 | Operating Department Practice | 1.05,.85,.85 | sci | 과학 한 과목을 원하는 곳이 많음 | 수술 앞뒤로 환자와 마취, 장비를 준비하고 도와요. | C | m5: 마취약의 양을 정하는 함수예요. ; bi9: 수술 중 산소를 지켜보는 바탕이에요. ; b27: 실수를 줄이는 절차가 품질 관리와 닮았어요. ; b35: 실습 일지를 쓰는 연습이 돼요.
odp | prosth | 의지·보조기학 | Prosthetics and Orthotics | 1.3,.85,.85 | sci | 수학, 물리, 생물 가운데 한두 과목 | 의족과 보조기를 설계해서 몸에 맞춰요. | 여는 대학이 아주 적어요. C | m9: 다리의 각도와 길이를 계산해요. ; m11: 가볍고 튼튼한 모양을 찾아요. ; t12: 걸음의 속도와 가속도를 다뤄요. ; bi24: 근육이 힘을 내는 원리예요. ; n10: 모양과 편안함의 관계를 분석해요.
dent | dhyg | 치위생학 | Dental Hygiene and Therapy | 1.05,.85,.85 | sci | 생물 | 잇몸병을 막고 간단한 치과 치료를 해요. | C | bi3: 입안 세균을 이해하는 바탕이에요. ; c10: 산이 이를 녹이는 까닭이 pH예요. ; m6: 환자 자료를 정리해요. ; b16: 치과도 시장에서 자리를 잡아야 해요.
vet | vnurse | 동물간호학 | Veterinary Nursing | 1.05,.85,.85 | sci | 생물 | 동물병원에서 아픈 동물을 돌보고 수술을 도와요. | 동물을 돌본 경험을 요구하는 곳이 많아요. 실습할 병원과 자격도 확인하세요. | m5: 몸무게에 맞춰 약의 양을 계산해요. ; bi17: 동물의 심장과 혈액순환을 봐요. ; m6: 진료 기록을 정리해요. ; b28: 약과 물품의 재고를 관리해요.
pharm | pcol | 약리학 | Pharmacology | 1.25,.85,.85 | sci | 화학, 그리고 생물이나 수학 | 약이 몸에서 어떻게 일하는지 실험으로 연구해요. | 약사가 되는 과정이 아니에요. 약사가 목표면 약학을 고르세요. L | n2: 약의 농도가 줄어드는 식이에요. ; bi2: 약이 효소를 막는 원리예요. ; c8: 반응 속도를 재는 법과 이어져요. ; bi24: 시냅스에 작용하는 약이 많아요. ; n12: 약과 가짜 약의 차이를 검정해요. ; e8: 특허가 독점을 만드는 이유예요.
pcol | pharmsci | 제약학 | Pharmaceutical Science | 1.25,.85,.9 | sci | 화학, 그리고 생물이나 수학 | 약을 알약이나 주사로 만들고 품질을 검사해요. | 약사가 되는 과정이 아니에요. L | c12: 약 분자에 자주 나오는 작용기예요. ; c18: 약의 순도를 기계로 확인해요. ; n9: 알약 무게의 차이를 분포로 관리해요. ; b27: 제약 공장의 품질 관리예요. ; m3: 약이 상하는 속도를 나타내요.
health | hsoc | 보건과 사회 돌봄 | Health and Social Care | .9,1,1.1 | ok | | 병원, 요양원, 지역 돌봄이 어떻게 돌아가는지 배워요. | 간호사 같은 면허가 나오는 과정은 아니에요. W | e19: 의료를 왜 나라가 맡는지 설명해요. ; b30: 돌봄 팀을 이끄는 방식이에요. ; b29: 돌봄 인력이 모자란 문제를 다뤄요. ; m6: 건강 통계를 읽어요. ; b35: 실습 뒤 성찰하는 글을 써요.
cs | compeng | 컴퓨터공학 | Computer Engineering | 1.6,.85,.85 | sci | 수학, 물리를 좋아하는 곳이 있음 | 프로그램과 그것이 돌아가는 기계를 함께 설계해요. | E | m3: 2의 거듭제곱으로 메모리를 세요. ; n8: 신호가 틀릴 확률을 계산해요. ; x3: 그래픽 계산이 행렬이에요. ; m14: 신호를 물결로 다뤄요. ; b18: 새 기기가 나오고 사라지는 흐름이에요.
cs | csmath | 컴퓨터과학과 수학 | Computer Science and Mathematics | 1.7,.85,.85 | math | | 프로그래밍과 순수 수학을 반씩 배워요. | Further Maths를 요구하거나 좋아하는 곳이 많아요. E | x1: 증명은 알고리즘이 맞는지 보이는 방법이에요. ; x3: 그래픽과 인공지능의 계산이 행렬이에요. ; n5: 컴퓨터가 방정식을 푸는 방법이에요. ; t1: 알고리즘이 걸리는 시간을 급수로 세요. ; m7: 무작위 알고리즘의 바탕이에요.
softeng | web | 웹과 앱 개발 | Web and Mobile Development | 1.2,.9,1.1 | ok | | 웹사이트와 앱을 만들고 운영해요. | 컴퓨터과학보다 수학 조건이 낮은 편이지만 대학마다 달라요. | b18: 앱도 제품 수명 주기를 따라요. ; b17: 쓰는 사람을 나눠 조사해요. ; m6: 방문 기록을 정리해요. ; n12: 두 화면 가운데 나은 쪽을 검정해요. ; b33: 앱으로 창업하는 사람이 많아요.
cyber | network | 컴퓨터 네트워크 | Computer Networks | 1.35,.85,.95 | math | | 인터넷과 회사의 통신망을 설계하고 지켜요. | 수학이나 컴퓨터 과목을 좋아하는 곳이 있어요. | n8: 데이터가 사라질 확률을 계산해요. ; m3: 전송 속도를 로그로 나타내는 식이 있어요. ; m11: 길을 가장 짧게 잇는 방법을 찾아요. ; b27: 멈추지 않는 서비스가 품질이에요.
softeng | hci | 사용자경험(UX)과 인간–컴퓨터 상호작용 | User Experience UX Human Computer Interaction | 1.05,.95,1.15 | ok | | 사람이 쓰기 쉬운 화면과 기기를 연구하고 만들어요. | 디자인 쪽 과정이면 포트폴리오를 볼 수 있어요. | b17: 쓰는 사람을 조사하는 방법이에요. ; n12: 새 화면이 더 나은지 검정해요. ; m8: 설문 결과를 의심하며 읽어요. ; b18: 새 제품을 내놓는 과정이에요. ; b16: 경쟁 제품 사이의 자리를 정해요.
maths | mathphys | 수학과 물리 | Mathematics and Physics | 1.75,.85,.85 | sci | 수학, 물리 (Further Maths를 좋아함) | 자연의 법칙을 수학으로 세우고 풀어요. | E | x26: 진동과 파동을 푸는 식이에요. ; t10: 식어 가는 물체를 미분방정식으로 풀어요. ; x15: 힘과 운동을 벡터로 나타내요. ; n3: 에너지를 구하는 적분에 써요. ; m14: 파동의 모양이에요.
mathphys | appmath | 응용수학 | Applied Mathematics | 1.75,.85,.85 | math | | 날씨, 병, 교통 같은 현실 문제를 식으로 만들어 풀어요. | Further Maths를 좋아하는 곳이 많아요. E | t10: 변하는 것을 미분방정식으로 나타내요. ; x16: 모델을 세우고 고치는 과정이에요. ; n5: 컴퓨터로 근을 찾아요. ; n6: 못 푸는 적분을 어림해요. ; m8: 모델이 맞는지 평가해요.
stat | bioinf | 생명정보학 | Bioinformatics | 1.45,.85,.85 | sci | 생물, 수학이나 컴퓨터 | 유전자 자료를 컴퓨터로 분석해요. | L | bi5: DNA가 복제되는 과정을 알아야 해요. ; bi26: 집단의 유전을 통계로 다뤄요. ; n12: 병과 관계있는 유전자를 검정해요. ; n7: 유전자 검사의 정확도예요. ; x3: 큰 자료를 행렬로 다뤄요.
mathecon | finmath | 금융수학 | Financial Mathematics | 1.65,1.1,.95 | math | | 투자 위험과 금융 상품의 값을 수학으로 계산해요. | Further Maths를 좋아하는 곳이 많아요. E | n9: 수익률의 분포를 다뤄요. ; n2: 이자가 계속 붙는 식이에요. ; t1: 연금의 값을 급수로 구해요. ; n8: 값이 오르내리는 모형의 바탕이에요. ; e13: 금리가 자산값을 움직이는 까닭이에요. ; b21: 돈을 마련하는 방법을 비교해요.
elec | eee2 | 반도체와 나노공학 | Semiconductor Electronic Materials Nanotechnology | 1.6,.85,.85 | sci | 수학, 물리 (화학을 좋아하는 곳이 있음) | 아주 작은 크기에서 재료와 칩을 만들어요. | E | n2: 전류가 지수로 커지는 식이에요. ; c2: 원자가 결합하는 방식이 재료를 정해요. ; n9: 칩마다 다른 성능을 분포로 봐요. ; n8: 불량 칩의 수를 확률로 다뤄요. ; e14: 반도체는 무역 갈등의 중심이에요.
elec | telecom | 통신공학 | Telecommunications Engineering | 1.6,.85,.85 | sci | 수학, 물리 | 휴대폰, 인터넷, 위성의 신호를 보내고 받아요. | E | m14: 전파가 바로 물결이에요. ; m3: 신호의 세기를 로그로 재요. ; n8: 신호가 틀릴 확률을 계산해요. ; x2: 신호를 복소수로 나타내요. ; e21: 통신은 회사 몇 곳이 나눠 가진 시장이에요.
mech | auto | 자동차공학 | Automotive Engineering | 1.55,.85,.9 | sci | 수학, 물리 | 엔진, 전기차, 차체를 설계하고 시험해요. | E | t12: 속도와 멈추는 거리를 계산해요. ; m11: 연료를 가장 적게 쓰는 모양을 찾아요. ; c16: 전기차 배터리의 원리예요. ; b27: 도요타의 린 생산이 유명해요. ; b28: 부품 공급망을 이해해요.
auto | motor | 모터스포츠공학 | Motorsport Engineering | 1.5,.85,.95 | sci | 수학, 물리 | 경주용 차를 설계하고 기록을 분석해요. | E | m10: 속도와 가속도를 구해요. ; t13: 달린 거리를 적분으로 구해요. ; n10: 주행 자료에서 관계를 찾아요. ; m13: 굽은 길을 원으로 나타내요. ; b19: 팀을 알리고 후원을 받아요.
civil | archeng | 건축공학 | Architectural Engineering | 1.5,.85,.9 | sci | 수학, 물리 | 건물의 뼈대, 빛, 온도, 소리를 설계해요. | 건축학과 달리 계산이 중심이에요. E | m9: 지붕과 기둥의 각도와 힘이에요. ; n2: 건물이 식는 속도를 나타내요. ; m11: 재료를 가장 적게 쓰는 모양이에요. ; m17: 휘어진 벽의 넓이를 구해요. ; b6: 공사 예산을 지켜요.
civil | struct | 구조공학 | Structural Engineering | 1.6,.85,.85 | sci | 수학, 물리 | 건물과 다리가 무너지지 않게 힘을 계산해요. | E | t11: 힘을 벡터로 나눠요. ; m10: 휘는 정도를 미분으로 구해요. ; m12: 힘이 쌓이는 양을 적분으로 구해요. ; n9: 바람과 짐의 크기를 분포로 봐요. ; b27: 안전은 품질 관리에서 나와요.
civil | transeng | 교통공학 | Transport Engineering Planning | 1.35,1,.95 | sci | 수학을 원하는 곳이 많음 | 도로, 철도, 신호를 계획해서 막히지 않게 해요. | E | n10: 차의 수와 속도의 관계를 분석해요. ; m11: 가장 빠른 신호 간격을 찾아요. ; e4: 교통 혼잡은 외부효과예요. ; e5: 혼잡 통행료의 효과를 따져요. ; m7: 도착하는 차의 수를 확률로 다뤄요.
aero | marine | 조선해양공학 | Naval Architecture Marine Engineering | 1.6,.85,.85 | sci | 수학, 물리 | 배와 바다 위 시설을 설계해요. | 여는 대학이 몇 곳뿐이에요. E | n6: 배의 부피를 심프슨 공식 같은 방법으로 어림해요. ; m14: 파도의 움직임이 sin 그래프예요. ; m11: 물의 저항이 가장 작은 모양을 찾아요. ; t9: 둥근 몸체의 부피를 구해요. ; e14: 바닷길이 무역을 움직여요.
energy | nuclear | 원자력공학 | Nuclear Engineering | 1.6,.85,.85 | sci | 수학, 물리 | 원자력 발전소를 설계하고 안전하게 운영해요. | 국적에 따라 들어갈 수 없는 실습이나 일자리가 있을 수 있어요. E | n2: 방사성 물질이 줄어드는 식이에요. ; t5: 절반이 되는 시간을 구해요. ; c1: 동위원소를 알아야 해요. ; n8: 사고가 날 확률을 계산해요. ; e4: 폐기물의 외부비용을 따져요.
energy | petro | 석유·자원공학 | Petroleum Mining Engineering | 1.5,.95,.9 | sci | 수학, 그리고 물리나 화학 | 땅속 자원을 찾아 꺼내는 방법을 배워요. | 요즘은 에너지 전환 과정으로 이름을 바꾸는 대학이 많아요. E | n6: 땅속 자원의 양을 어림해요. ; c11: 석유의 주성분이 알케인이에요. ; e3: 기름의 수요가 왜 비탄력적인지 봐요. ; m7: 파 보기 전에 성공할 확률을 따져요. ; e26: 자원 수출이 환율을 움직여요.
chemeng | biochemeng | 생물공정공학 | Biochemical Engineering | 1.5,.85,.85 | sci | 수학, 화학이나 생물 | 세포와 효소로 백신과 약을 크게 만들어요. | E | bi2: 효소가 일하는 조건을 맞춰요. ; n2: 세포가 늘어나는 속도예요. ; c8: 반응 속도를 재요. ; m11: 가장 많이 얻는 온도를 찾아요. ; b4: 한 번에 만들지, 이어서 만들지 정해요.
mech | geneng | 일반공학 | General Engineering | 1.65,.85,.85 | sci | 수학, 물리 | 여러 공학을 함께 배우다가 나중에 전공을 정해요. | 이름난 대학은 Further Maths를 좋아해요. E | m10: 변하는 양을 다루는 바탕이에요. ; t11: 힘을 벡터로 나타내요. ; n5: 컴퓨터로 근을 찾아요. ; m9: 각도와 길이를 계산해요. ; b4: 만드는 방식을 고르는 법과 이어져요.
geneng | proddes | 제품설계공학 | Product Design Engineering | 1.35,.85,1.1 | sci | 수학, 그리고 물리나 디자인 | 쓰기 좋고 만들 수 있는 물건을 설계해요. | 포트폴리오를 함께 보는 곳이 있어요. E | b18: 새 제품을 내놓는 과정이에요. ; m11: 재료를 가장 적게 쓰는 크기를 찾아요. ; b17: 쓰는 사람을 조사해요. ; t9: 둥근 물건의 부피를 구해요. ; b5: 몇 개를 팔아야 남는지 계산해요.
geneng | acoust | 음향공학 | Acoustical Engineering | 1.5,.85,.85 | sci | 수학, 물리 (음악을 좋아하는 곳이 있음) | 소리를 재고, 줄이고, 더 좋게 만들어요. | E | m14: 소리가 물결 모양이에요. ; m3: 소리의 크기 dB이 로그예요. ; t7: 두 소리를 하나의 물결로 합쳐요. ; n2: 소리가 사라지는 속도예요. ; e4: 소음은 외부효과예요.
enveng | fire | 소방안전공학 | Fire Safety Engineering | 1.3,.85,.95 | sci | 수학, 그리고 과학 | 불이 번지는 것을 계산해서 안전한 건물을 만들어요. | 여는 대학이 적어요. E | c7: 탈 때 나오는 열을 계산해요. ; n2: 불이 커지는 속도예요. ; c8: 온도가 반응을 빠르게 하는 까닭이에요. ; n7: 경보기가 맞을 확률이에요. ; b26: 안전 규칙을 바꿀 때의 저항을 이해해요.
econ | econman | 경제학과 경영 | Economics and Management Business Economics | 1.2,1.45,1.4 | math | | 시장의 원리와 회사 운영을 함께 배워요. | 경쟁이 센 대학은 수학 성적을 높게 봐요. | e7: 기업이 놓인 시장을 구분해요. ; b8: 회사가 크는 방법을 비교해요. ; e6: 비용과 이윤이 두 과목을 이어 줘요. ; b22: 회사의 성적표를 읽어요. ; m11: 이윤이 가장 큰 곳을 찾아요. ; n10: 매출과 광고의 관계를 분석해요.
econ | ecpol | 경제학과 정치 | Economics and Politics | 1.15,1.45,.95 | math | | 정부의 결정이 경제를 어떻게 움직이는지 봐요. | 경제학 쪽에 무게가 있으면 수학을 요구해요. | e24: 세금과 지출을 정하는 싸움이에요. ; e25: 정책끼리 부딪히는 까닭이에요. ; e15: 시장과 정부의 역할을 견줘요. ; m8: 여론조사를 의심하며 읽어요. ; n11: 여론조사의 오차를 구해요.
ecfin | metric | 계량경제학 | Econometrics Economics and Statistics | 1.5,1.35,.85 | math | | 자료와 통계로 경제 이론이 맞는지 확인해요. | Further Maths를 좋아하는 곳이 있어요. E | n10: 회귀직선이 가장 기본이 되는 도구예요. ; n12: 정책에 효과가 있었는지 검정해요. ; n11: 추정값의 범위를 정해요. ; e3: 탄력성을 실제 자료로 구해요. ; m8: 상관과 원인을 구분해요.
ecfin | bank | 은행과 국제금융 | Banking and International Finance | 1.3,1.35,1.2 | math | | 은행이 돈을 모으고 빌려주는 일과 세계 금융을 배워요. | 수학 성적을 보는 곳이 많아요. | e13: 중앙은행이 금리를 정하는 방법이에요. ; e26: 환율이 움직이는 까닭이에요. ; b21: 회사가 돈을 빌리는 방법이에요. ; b22: 빌려줘도 되는 회사인지 읽어요. ; n9: 손해의 크기를 분포로 봐요.
bank | fintech | 핀테크 | Financial Technology FinTech | 1.35,1.2,1.2 | math | | 결제 앱, 가상자산, 투자 프로그램을 만들고 다뤄요. | 여는 대학이 아직 많지 않아요. 수학이나 컴퓨터를 보는 곳이 있어요. | n7: 사기 거래를 걸러 내는 확률이에요. ; b33: 새 금융 회사의 창업을 다뤄요. ; e13: 돈의 양과 금리를 이해해요. ; n10: 신용 점수를 자료로 예측해요. ; b14: 규제와 기술의 변화를 분석해요.
act | risk | 위험관리와 보험 | Risk Management and Insurance | 1.25,1.15,1.25 | math | | 회사에 생길 수 있는 손해를 미리 재고 줄여요. | 보험계리학보다 수학 조건이 낮은 편이에요. | n8: 사고의 수를 확률로 다뤄요. ; n9: 손해의 크기를 어림해요. ; b14: 회사의 위협을 찾아요. ; e19: 보험에서 정보가 한쪽에 몰리는 문제예요. ; b6: 갑작스러운 지출에 대비해요.
law | crimlaw | 국제법과 인권 | International Law Human Rights | .9,1.1,.95 | ok | | 나라 사이의 규칙과 사람의 권리를 다뤄요. | 법학 학위로 인정되는지, 변호사 과정으로 이어지는지 확인하세요. LNAT 시험을 보는 곳도 있어요. | e14: 무역 규칙을 둘러싼 다툼이에요. ; e16: 세계 문제에 나라들이 어떻게 협력하는지 봐요. ; b15: 기업의 인권 책임을 따져요. ; m8: 증거로 쓰이는 통계를 읽어요.
law | lawbus | 법과 경영 | Law with Business | .95,1.1,1.3 | ok | | 계약, 회사, 노동에 관한 법과 경영을 함께 배워요. | 변호사 과정으로 이어지는 법학 학위인지 확인하세요. LNAT 시험을 보는 곳도 있어요. | b12: 회사의 법적 형태가 바로 나와요. ; b29: 고용과 해고의 규칙이에요. ; e8: 독점을 막는 법의 바탕이에요. ; b15: 이해관계자의 권리를 따져요. ; b22: 회사의 장부를 읽어요.
psy | forpsy | 범죄심리학 | Forensic Criminological Psychology | 1.1,.95,.9 | ok | | 범죄를 저지르는 마음과 증언, 재활을 연구해요. | 심리학자로 이어지는 인증(BPS)이 있는 과정인지 확인하세요. 과학이나 수학을 좋아하는 곳이 있어요. | n7: 증거가 맞을 확률을 따져요. ; n12: 재활 프로그램의 효과를 검정해요. ; m8: 상관과 원인을 구분해요. ; b7: 행동을 바꾸는 동기를 이해해요. ; e11: 실업과 범죄의 관계를 봐요.
psy | counsel | 상담학 | Counselling and Psychotherapy | .95,.95,.95 | ok | | 마음이 힘든 사람의 말을 듣고 돕는 법을 배워요. | 학부만으로 상담사 자격이 나오지 않는 경우가 많아요. 면접과 범죄경력조회도 확인하세요. | b35: 성찰하는 글이 훈련의 중심이에요. ; b7: 사람의 동기와 욕구를 이해해요. ; m8: 상담 연구를 의심하며 읽어요. ; n12: 상담에 효과가 있었는지 확인해요.
psy | cogsci | 인지과학 | Cognitive Science | 1.25,.95,.85 | math | | 심리학, 컴퓨터, 언어, 뇌를 묶어 생각의 원리를 연구해요. | 과학이나 수학을 원하는 곳이 많아요. | n7: 뇌가 새 정보로 판단을 바꾸는 모형이에요. ; bi10: 신경이 신호를 보내는 과정이에요. ; n12: 실험 결과를 검정해요. ; m5: 자극과 반응의 관계가 함수예요. ; e1: 사람이 고르는 방식을 설명해요.
edu | primary | 초등교육 | Primary Education with Teaching | .95,.95,.95 | more | | 초등학교 교사가 되는 과정이에요. 학교 실습이 많아요. | 교사 자격(QTS)이 나오는지, 유학생을 받는지 확인하세요. 영국 중등 졸업 시험의 영어, 수학, 과학을 요구할 수 있어요. | m1: 아이에게 가르칠 식의 바탕이에요. ; b30: 교실을 이끄는 방식이에요. ; b7: 배우려는 마음을 북돋워요. ; b35: 수업 뒤 성찰하는 글을 써요. ; e19: 교육을 왜 나라가 돕는지 설명해요.
primary | early | 유아교육 | Early Childhood Studies | .9,.95,.95 | ok | | 태어나서 여덟 살쯤까지 아이가 자라고 배우는 과정을 봐요. | 자격이 나오는 과정인지 확인하세요. 범죄경력조회를 볼 수 있어요. | m6: 아이의 성장 자료를 읽어요. ; e23: 어린 시절의 불평등이 남기는 영향이에요. ; b35: 실습에서 관찰한 것을 글로 써요. ; b25: 유치원마다 다른 문화를 이해해요.
early | sen | 특수교육 | Special Educational Needs Inclusion | .9,.95,.95 | ok | | 배우는 데 도움이 더 필요한 학생을 가르치고 지원해요. | 영국에서는 교사 자격을 딴 뒤 더 공부하는 길도 많아요. 자격을 확인하세요. | b7: 학생마다 다른 동기를 이해해요. ; e19: 교육의 사회적 이득을 설명해요. ; n12: 가르치는 방법의 효과를 확인해요. ; b26: 학교가 바뀔 때의 저항을 이해해요.
crim | police | 경찰학 | Professional Policing | .95,.95,.95 | more | | 범죄 예방, 수사, 법을 배워 경찰 일을 준비해요. | 영국 경찰은 국적이나 체류 자격 조건이 있어요. 유학생은 졸업해도 바로 지원하지 못할 수 있으니 먼저 확인하세요. | m6: 범죄 통계를 읽어요. ; n10: 순찰과 범죄 수의 관계를 분석해요. ; b24: 경찰 조직의 지휘 계통이에요. ; b15: 권한을 바르게 쓰는 윤리예요.
pub | socpol | 사회정책 | Social Policy | 1,1.2,.9 | ok | | 복지, 주거, 의료, 교육 정책이 사람들의 삶을 어떻게 바꾸는지 봐요. | W | e23: 소득 분배를 재는 방법이에요. ; e24: 복지에 쓰는 돈을 어디서 마련하는지 봐요. ; e19: 나라가 나서야 하는 까닭이에요. ; n12: 정책의 효과를 검정해요. ; m6: 가난과 주거 자료를 정리해요.
soc | gender | 젠더학 | Gender Studies | .9,1.05,.95 | ok | | 성별이 일, 가족, 정치, 문화에 주는 영향을 연구해요. | 다른 학과와 함께 전공하는 과정이 많아요. W | e11: 성별에 따른 고용의 차이를 봐요. ; e23: 임금 격차를 재는 방법이에요. ; b29: 채용과 승진의 공정함을 따져요. ; m8: 통계가 숨기는 것을 찾아요. ; b19: 광고 속 성별의 모습을 분석해요.
pol | ir | 국제관계학 | International Relations | .95,1.25,.95 | ok | | 전쟁, 외교, 무역, 국제기구를 다뤄요. | W | e14: 무역 갈등과 관세를 분석해요. ; e16: 기후와 부채 문제의 협력을 다뤄요. ; e26: 환율과 국제수지가 나라의 힘에 이어져요. ; b32: 다국적 기업과 정부의 관계예요. ; m8: 나라별 통계를 비교할 때 조심할 점이에요.
soc | youth | 청소년과 지역사회 | Youth and Community Work | .85,1,1 | ok | | 청소년과 지역 주민을 돕는 활동을 계획하고 이끌어요. | 면접과 범죄경력조회를 보는 곳이 많아요. | b30: 모임을 이끄는 방식이에요. ; e23: 지역의 소득 차이를 이해해요. ; b13: 활동의 목표를 분명하게 세워요. ; b35: 활동 뒤 성찰하는 글을 써요. ; b6: 적은 예산으로 활동을 꾸려요.
soc | info | 문헌정보학 | Information Management Library Studies | 1,.95,1.05 | ok | | 정보를 모으고 정리해서 필요한 사람이 찾게 해요. | 영국에서는 대학원 과정이 더 많아요. | m6: 이용 자료를 정리해요. ; b17: 이용자를 조사해요. ; b24: 기관이 짜인 모양을 이해해요. ; e19: 도서관이 왜 공공 서비스인지 설명해요. ; m8: 자료를 다루는 윤리예요.
biotech | micro | 미생물학 | Microbiology | 1.2,.85,.85 | sci | 생물, 화학 | 세균, 바이러스, 곰팡이를 연구해요. | L | bi3: 세균과 바이러스의 구조예요. ; m3: 세균이 늘어나는 모양이에요. ; bi23: 산소 없이 살아가는 방법이에요. ; n12: 항생제의 효과를 검정해요. ; bi16: 현미경으로 크기를 재요.
micro | immun | 면역학 | Immunology | 1.2,.85,.85 | sci | 생물, 화학 | 몸이 병과 싸우는 방법과 백신을 연구해요. | L | bi1: 항체가 바로 단백질이에요. ; bi4: 세포막에서 신호를 알아봐요. ; n7: 항체 검사의 정확도예요. ; n12: 백신의 효과를 검정해요. ; e4: 백신은 이로운 외부효과의 예예요.
immun | genet | 유전학 | Genetics | 1.25,.85,.85 | sci | 생물, 화학이나 수학 | 유전자가 어떻게 전해지고 일하는지 연구해요. | L | bi13: 유전의 법칙이 출발점이에요. ; bi26: 집단의 유전을 계산해요. ; bi6: 유전자가 단백질이 되는 과정이에요. ; bi14: DNA를 자르고 늘리는 기술이에요. ; m7: 자식에게 나타날 확률이에요. ; n12: 기대한 비율과 맞는지 검정해요.
biol | human | 인체생물학과 해부학 | Human Biology Anatomy | 1.15,.85,.85 | sci | 생물, 그리고 다른 과학 | 사람 몸의 구조와 움직임을 자세히 배워요. | 의사가 되는 과정은 아니에요. L | bi17: 심장과 혈관의 구조예요. ; bi24: 근육이 움직이는 원리예요. ; bi12: 콩팥이 물을 조절해요. ; m9: 뼈와 관절의 각도를 재요. ; n9: 키와 몸무게의 분포예요.
biol | ecol | 생태학과 야생동물 보전 | Ecology Wildlife Conservation | 1.15,.95,.85 | sci | 생물, 그리고 다른 과학이나 지리 | 생물과 환경의 관계를 조사하고 멸종을 막아요. | 야외 조사가 많아요. L | bi20: 새로운 종이 생기는 과정이에요. ; n11: 일부만 세어 전체 수를 추정해요. ; bi21: 조사를 설계하고 통계를 내요. ; e4: 숲과 바다는 공유자원이에요. ; n10: 넓이와 종의 수를 견줘요.
zoo | marbio | 해양생물학 | Marine Biology | 1.15,.85,.85 | sci | 생물, 그리고 다른 과학이나 수학 | 바다에 사는 생물과 산호, 물고기를 연구해요. | 바다 가까운 대학에 많아요. L | bi7: 바다 플랑크톤도 광합성을 해요. ; bi15: 물의 성질이 바다 생물을 살려요. ; n11: 일부만 조사해 전체를 추정해요. ; c9: 바닷물의 이산화탄소가 평형을 이뤄요. ; e4: 물고기 남획은 공유자원 문제예요.
biol | plant | 식물과학 | Plant Science | 1.15,.85,.85 | sci | 생물, 그리고 화학이나 수학 | 식물이 자라고 병을 이기는 방법을 연구해요. | L | bi7: 광합성이 중심이에요. ; bi22: 더운 곳 식물의 다른 방법이에요. ; bi18: 물과 양분이 올라가는 길이에요. ; bi19: 꽃가루받이와 씨예요. ; n12: 비료의 효과를 검정해요.
zoo | animal | 동물행동과 복지 | Animal Behaviour and Welfare | 1.05,.85,.9 | sci | 생물 | 동물의 행동을 관찰하고 더 잘 살게 도와요. | 동물을 돌본 경험을 좋아해요. L | n12: 행동의 차이를 검정해요. ; bi10: 동물이 자극에 반응하는 원리예요. ; m6: 관찰 기록을 정리해요. ; b15: 동물 복지를 기업 윤리로 따져요. ; bi20: 행동이 진화하는 과정이에요.
chem | medchem | 의약화학 | Medicinal Chemistry | 1.3,.85,.85 | sci | 화학, 그리고 수학이나 생물 | 새 약이 될 분자를 설계하고 만들어요. | L | c12: 약에 자주 나오는 작용기예요. ; c17: 분자를 바꾸는 반응이에요. ; c18: 만든 분자가 맞는지 확인해요. ; bi2: 약이 달라붙는 효소예요. ; n2: 약의 농도가 줄어드는 식이에요.
chem | forsci | 법과학 | Forensic Science | 1.15,.85,.85 | sci | 화학이나 생물 | 범죄 현장의 증거를 과학으로 분석해요. | 졸업생에 견줘 관련 일자리가 적은 편이에요. L | c18: 모르는 물질을 기계로 알아내요. ; bi14: DNA로 사람을 구별해요. ; n7: 증거가 맞을 확률을 바르게 읽어요. ; m9: 피가 튄 각도를 계산해요. ; c15: 이온을 검출하는 시험이에요.
forsci | cosmet | 화장품과학 | Cosmetic Science | 1.1,.85,1.05 | sci | 화학 | 화장품을 만들고 안전한지, 효과가 있는지 시험해요. | 여는 대학이 아주 적어요. L | c10: 피부에 맞는 pH를 맞춰요. ; c20: 물과 기름이 섞이지 않는 까닭이에요. ; n12: 크림의 효과를 검정해요. ; b18: 새 제품을 내놓는 과정이에요. ; b16: 브랜드의 자리를 정해요.
phys | medphys | 의물리학 | Medical Physics | 1.55,.85,.85 | sci | 수학, 물리 | 방사선과 영상 장비를 물리로 다뤄 병을 찾고 치료해요. | E | n2: 방사선이 줄어드는 식이에요. ; t5: 절반이 되는 시간을 구해요. ; c1: 치료에 쓰는 동위원소예요. ; n7: 영상 검사의 정확도예요. ; m12: 몸에 쌓인 양을 적분으로 구해요.
geol | geophys | 지구물리학 | Geophysics | 1.55,.85,.85 | sci | 수학, 물리 | 지진파와 자기장으로 땅속을 들여다봐요. | E | m14: 지진파를 물결로 분석해요. ; m3: 지진 규모가 로그예요. ; n10: 거리와 도착 시간의 관계예요. ; n6: 땅속 층의 양을 어림해요. ; m9: 지층의 각도를 구해요.
ocean | meteor | 기상학과 기후과학 | Meteorology Climate Science | 1.5,.85,.85 | sci | 수학, 그리고 물리나 다른 과학 | 날씨를 예측하고 기후가 바뀌는 까닭을 연구해요. | E | n10: 온도와 이산화탄소의 관계를 봐요. ; n9: 기온의 분포를 다뤄요. ; m14: 계절이 되풀이되는 모양이에요. ; m8: 기후 모델이 맞는지 평가해요. ; e4: 온실가스의 외부비용을 따져요.
biol | natsci | 자연과학 통합 | Natural Sciences | 1.5,.85,.85 | sci | 수학이나 과학 두세 과목 | 여러 과학을 함께 배우다가 나중에 좁혀요. | 경쟁이 센 대학에 많고 입학시험이나 면접을 볼 수 있어요. L | m10: 변하는 양을 다루는 바탕이에요. ; n12: 실험 결과를 검정해요. ; c8: 반응 속도는 화학과 생물을 이어요. ; bi2: 효소는 화학으로 본 생명이에요. ; n2: 늘고 줄어드는 자연의 모양이에요.
mkt | digmkt | 디지털 마케팅 | Digital Marketing | 1,1.05,1.4 | ok | | 검색, 소셜 미디어, 자료 분석으로 물건을 알려요. | W | b19: 온라인 광고와 촉진을 계획해요. ; b17: 고객을 잘게 나눠요. ; n12: 두 광고 가운데 나은 쪽을 검정해요. ; n10: 광고비와 매출의 관계예요. ; b20: 온라인 유통을 정해요. ; e3: 값을 바꿀 때 손님이 얼마나 떠나는지 봐요.
mkt | retail | 유통과 상품기획 | Retail Management Buying and Merchandising | 1,1.1,1.4 | ok | | 무엇을 얼마나 사서 어디에 놓고 팔지 정해요. | W | b28: 재고를 알맞게 두는 방법이에요. ; b20: 물건이 손님에게 가는 길이에요. ; b19: 값을 정하는 방법이에요. ; e21: 큰 마트 몇 곳이 겨루는 시장이에요. ; m6: 판매 자료를 정리해요.
retail | ecom | 전자상거래 | E-Commerce E-Business | 1.05,1.1,1.35 | ok | | 온라인 가게를 열고 운영하는 법을 배워요. | W | b20: 온라인으로 바로 파는 방식이에요. ; b28: 주문과 배송, 재고를 이어요. ; b33: 작게 시작하는 창업이에요. ; n10: 방문 수와 매출의 관계예요. ; e8: 플랫폼의 힘이 커지는 까닭이에요.
mkt | lux | 럭셔리 브랜드 경영 | Luxury Brand Management | .9,1.15,1.35 | ok | | 명품 브랜드의 이미지, 값, 매장을 다뤄요. | W | b16: 브랜드의 자리를 정해요. ; b19: 일부러 비싸게 매기는 값이에요. ; e18: 소득이 늘 때 더 많이 늘어나는 수요예요. ; e21: 다르게 보이는 것이 힘이 돼요. ; b32: 나라마다 다른 시장에 맞춰요.
bus | intbuslang | 경영과 외국어 | Business with Languages | .9,1.1,1.35 | ok | | 경영과 언어 하나를 함께 배우고 외국에서 1년을 보내요. | A | b32: 여러 나라에서 일하는 회사예요. ; b25: 나라마다 다른 조직 문화를 이해해요. ; e14: 무역의 이득과 갈등이에요. ; e26: 환율이 수출 회사에 주는 영향이에요. ; b16: 다른 나라 시장을 분석해요.
bus | hcman | 의료경영 | Healthcare Management | 1,1.1,1.3 | ok | | 병원과 보건 기관을 운영하는 법을 배워요. | W | b27: 환자 안전이 곧 품질이에요. ; e19: 의료를 시장에만 맡기기 어려운 까닭이에요. ; b29: 의료진을 뽑고 지키는 일이에요. ; b6: 병원 예산을 관리해요. ; n9: 기다리는 시간의 분포를 봐요.
tour | culin | 조리와 외식경영 | Culinary Arts Food Business | .85,1,1.35 | ok | | 요리와 식당 운영을 함께 배워요. | 실기와 면접을 보는 곳이 있어요. W | b5: 몇 그릇을 팔아야 남는지 계산해요. ; b28: 상하기 쉬운 재료를 관리해요. ; b27: 맛과 위생을 일정하게 지켜요. ; b19: 메뉴의 값을 정해요. ; e21: 식당은 서로 조금씩 다른 가게들의 시장이에요.
ent | social | 사회적 기업과 비영리 경영 | Social Enterprise Charity Management | .9,1.15,1.25 | ok | | 돈보다 사회 문제를 푸는 조직을 운영해요. | W | b15: 이해관계자 모두를 생각해요. ; b13: 이윤이 아닌 목표를 세워요. ; b21: 기부와 지원금으로 돈을 마련해요. ; e19: 시장이 못 하는 일을 설명해요. ; e23: 삶이 나아졌는지 재는 방법이에요.
event | artsman | 예술경영 | Arts and Cultural Management | .85,1.05,1.3 | ok | | 공연장, 미술관, 축제를 기획하고 운영해요. | W | b6: 공연 예산을 짜고 지켜요. ; b21: 후원과 지원금을 모아요. ; b19: 전시와 공연을 알려요. ; e19: 문화에 나라가 돈을 쓰는 까닭이에요. ; e8: 좌석마다 값을 다르게 매겨요.
proj | qs | 건축적산과 측량 | Quantity Surveying | 1.2,1.05,1.2 | ok | | 건물을 짓는 비용과 계약을 계산하고 관리해요. | 전문 자격(RICS)이 인정하는 과정인지 확인하세요. 수학 성적을 보는 곳이 있어요. | m9: 땅과 지붕의 길이를 구해요. ; n6: 울퉁불퉁한 땅의 넓이를 어림해요. ; b6: 공사비 예산을 지켜요. ; b28: 재료를 제때 들여와요. ; e22: 재료값이 오르는 까닭이에요.
env | climate | 기후변화와 지속가능성 | Climate Change Sustainability | 1.1,1.15,.95 | more | | 기후 위기의 과학과 정책을 함께 배워요. | 과학에 가까운 과정은 과학 과목을 요구해요. | e4: 온실가스는 가장 큰 외부효과예요. ; e5: 탄소세가 행동을 바꾸는 원리예요. ; e16: 나라 사이의 협력이 왜 어려운지 봐요. ; n10: 온도와 배출량의 관계를 분석해요. ; b32: 기업이 지속 가능하게 바뀌는 방법이에요. ; bi7: 숲이 탄소를 가두는 원리예요.
bsc | gis | 공간정보(GIS)와 원격탐사 | Geographic Information Science GIS Geospatial | 1.3,.95,.95 | more | | 지도, 위성 사진, 위치 자료를 컴퓨터로 분석해요. | 수학이나 지리, 컴퓨터를 좋아하는 곳이 있어요. | m13: 위치와 거리를 좌표로 다뤄요. ; n10: 두 지도 자료의 관계를 봐요. ; m9: 높이와 거리를 각도로 구해요. ; m6: 지역별 자료를 요약해요. ; b16: 가게를 낼 곳을 자료로 찾아요.
env | forest | 산림학 | Forestry | 1.1,1,.95 | sci | 생물 같은 과학 한 과목 이상 | 숲을 가꾸고 나무를 쓰는 일과 보전을 함께 다뤄요. | 여는 대학이 몇 곳뿐이에요. | bi18: 나무가 물을 끌어 올리는 원리예요. ; n11: 숲의 일부만 재서 전체를 추정해요. ; m9: 나무의 높이를 각도로 구해요. ; e4: 숲이 주는 이로운 외부효과예요. ; m3: 나무가 자라는 모양이에요.
plan | landarch | 조경학 | Landscape Architecture | 1,1,1 | more | | 공원, 광장, 정원을 설계해요. | P | m13: 길과 연못을 원과 직선으로 그려요. ; m11: 정해진 울타리로 가장 넓게 만들어요. ; e19: 공원은 여럿이 함께 쓰는 재화예요. ; b6: 공사 예산을 관리해요. ; bi19: 식물이 번식하는 방법을 알아야 해요.
dev | disaster | 재난관리와 인도주의 | Disaster Management Humanitarian Studies | 1,1.2,1 | ok | | 지진, 홍수, 전쟁이 났을 때 사람을 돕는 법을 배워요. | W | n7: 재해 경보가 맞을 확률이에요. ; b28: 구호 물품의 공급망을 짜요. ; e16: 원조의 효과와 한계예요. ; b30: 급할 때 이끄는 방식이에요. ; m3: 지진 규모가 로그예요.
eng | englang | 영어학 | English Language | .9,.95,.9 | ok | | 영어의 소리, 문법, 역사와 쓰임을 연구해요. | 문학보다 언어 분석이 중심이에요. 영어 점수를 높게 요구해요. | m6: 낱말이 나온 횟수를 정리해요. ; n12: 두 집단의 말투 차이를 검정해요. ; b17: 설문으로 자료를 모아요. ; b19: 광고 문구의 말을 분석해요.
eng | complit | 비교문학 | Comparative Literature | .85,.95,.9 | ok | | 여러 나라의 문학을 견주어 읽어요. | 글쓰기 견본을 요구하는 곳이 있어요. 영어 점수를 높게 봐요. | e23: 작품 속 가난과 불평등을 이해해요. ; e15: 작품의 배경이 된 경제 체제예요. ; b32: 세계화가 문화에 준 영향이에요. ; b34: 근거를 들어 판단하는 글을 연습해요.
lang | transl | 통번역학 | Translation and Interpreting | .85,1,1 | more | | 글과 말을 다른 언어로 정확하게 옮겨요. | 두 언어를 잘해야 하고 시험을 볼 수 있어요. | e14: 무역 회의에 자주 나오는 말이에요. ; b32: 다국적 기업의 문서를 이해해요. ; e13: 경제 뉴스를 정확하게 옮겨요. ; b33: 프리랜서로 일하는 법을 생각해요.
transl | french | 프랑스어와 프랑스학 | French Studies | .85,1,.9 | more | | 프랑스어와 프랑스어권의 문학, 역사, 사회를 배워요. | A | e14: 유럽의 무역을 이해해요. ; b16: 프랑스 브랜드와 시장을 분석해요. ; e15: 정부의 역할이 큰 경제를 견줘요. ; b25: 나라마다 다른 일터 문화를 봐요.
french | spanish | 스페인어와 라틴아메리카학 | Spanish Hispanic Latin American Studies | .85,1.05,.9 | more | | 스페인과 중남미의 언어, 문화, 정치를 배워요. | A | e22: 중남미가 겪은 높은 물가를 이해해요. ; e16: 외채와 세계 경제의 관계예요. ; e23: 소득 불평등을 재는 방법이에요. ; b32: 다국적 기업이 준 영향이에요.
spanish | german | 독일어와 독일학 | German Studies | .85,1.05,.95 | more | | 독일어와 독일어권의 역사, 사상, 사회를 배워요. | A | e22: 1923년 독일의 물가가 유명한 사례예요. ; e14: 수출이 강한 나라의 무역이에요. ; b27: 독일 제조업의 품질을 봐요. ; e26: 유로를 함께 쓰는 나라들의 환율이에요.
german | russian | 러시아와 동유럽학 | Russian East European Studies | .85,1.1,.85 | more | | 러시아와 동유럽의 언어, 역사, 정치를 배워요. | 외국에서 보내는 1년을 어느 나라에서 하는지 확인하세요. A | e15: 계획경제가 시장경제로 바뀐 과정이에요. ; e14: 제재와 무역의 효과예요. ; e26: 자원 값과 환율의 관계예요. ; e3: 가스 수요가 왜 비탄력적인지 봐요.
asia | china | 중국학 | Chinese Studies | .85,1.2,1 | more | | 중국어와 중국의 역사, 사회, 경제를 배워요. | A | e12: 빠른 성장의 까닭과 대가예요. ; e14: 무역 갈등을 분석해요. ; b28: 세계 공급망의 중심을 이해해요. ; e15: 정부와 시장이 섞인 경제예요. ; b32: 중국에 들어간 회사의 사례예요.
china | japan | 일본학 | Japanese Studies | .85,1.1,1 | more | | 일본어와 일본의 역사, 문화, 사회를 배워요. | A | e13: 아주 낮은 금리를 오래 쓴 나라예요. ; b27: 린 생산과 카이젠이 시작된 곳이에요. ; e22: 물가가 내려가는 문제를 봐요. ; b25: 일본 회사의 조직 문화예요.
japan | mideast | 중동과 이슬람학 | Middle Eastern Arabic Islamic Studies | .85,1.1,.9 | more | | 아랍어 같은 언어와 중동의 역사, 종교, 정치를 배워요. | A | e21: 산유국들이 양을 맞추는 까닭이에요. ; e3: 기름 수요의 탄력성이에요. ; e16: 분쟁과 원조, 개발을 다뤄요. ; e26: 자원 수출과 환율의 관계예요.
mideast | africa | 아프리카학 | African Studies | .85,1.15,.9 | ok | | 아프리카의 역사, 정치, 문화, 개발을 배워요. | 여는 대학이 적고 다른 학과와 함께 전공하는 경우가 많아요. W | e12: 성장이 나라마다 다른 까닭이에요. ; e16: 원조와 부채를 다뤄요. ; b33: 휴대폰 결제 같은 새 사업을 봐요. ; e23: 삶의 질을 재는 방법이에요.
his | america | 미국학 | American Studies | .85,1.1,.95 | ok | | 미국의 역사, 문학, 정치, 대중문화를 함께 배워요. | 미국 대학에서 1년을 보내는 과정이 많아요. W | e15: 시장의 힘이 큰 경제예요. ; e23: 소득 불평등을 읽어요. ; e13: 미국의 금리가 세계를 움직이는 까닭이에요. ; b16: 미국 브랜드가 퍼진 과정이에요.
america | europe | 유럽학 | European Studies | .85,1.2,.95 | ok | | 유럽 여러 나라의 정치, 법, 언어, 경제를 배워요. | W | e14: 관세를 없앤 시장의 효과예요. ; e26: 유로와 환율을 이해해요. ; e24: 나라마다 다른 재정 규칙이에요. ; b32: 유럽에서 일하는 회사의 규칙이에요.
his | hispol | 역사와 정치 | History and Politics | .85,1.15,.85 | ok | | 지금의 정치가 어떻게 만들어졌는지 역사로 봐요. | 역사 과목을 좋아하는 곳이 많아요. IFY에는 없으니 무엇을 대신 보는지 확인하세요. | e11: 대공황의 실업을 이해해요. ; e15: 두 경제 체제가 맞선 시대예요. ; e24: 전쟁과 나랏빚을 다뤄요. ; b34: 근거를 견주어 판단하는 글을 연습해요. ; m8: 옛 통계를 조심해서 읽어요.
class | ancient | 고대사와 이집트학 | Ancient History Egyptology | .9,.95,.85 | ok | | 이집트, 그리스, 로마의 역사와 유물을 배워요. | W | n2: 유물의 나이를 지수로 구해요. ; e22: 로마의 돈값이 떨어진 사례예요. ; e1: 한정된 자원을 어떻게 나눴는지 봐요. ; m6: 발굴 자료를 정리해요.
hoa | heritage | 박물관과 문화유산 | Museum Heritage Studies | .9,1,1.1 | ok | | 유물과 유적을 지키고 사람들에게 보여 줘요. | W | e19: 문화유산을 왜 나라가 지키는지 설명해요. ; b21: 후원과 입장료로 돈을 마련해요. ; b17: 관람객을 조사해요. ; b6: 전시 예산을 관리해요.
soc | culture | 문화연구 | Cultural Studies | .85,1.05,1 | ok | | 영화, 음악, 유행, 온라인 문화가 사회에서 갖는 뜻을 분석해요. | W | b16: 유행과 소비자의 마음을 읽어요. ; e21: 문화 산업을 나눠 가진 큰 회사들이에요. ; b19: 광고의 말과 그림을 분석해요. ; b32: 문화가 나라를 넘어 퍼지는 과정이에요.
lang | bsl | 수어와 농인학 | British Sign Language Deaf Studies | .85,.95,.9 | ok | | 영국 수어와 농인의 문화, 통역을 배워요. | 여는 대학이 아주 적어요. 영국 수어는 한국 수어와 달라요. W | b29: 일터의 차별을 막는 규칙이에요. ; e19: 통역 지원을 왜 나라가 맡는지 봐요. ; b35: 통역 실습을 성찰해요. ; b33: 프리랜서 통역사로 일해요.
design | graph | 시각디자인 | Graphic Design Visual Communication | .85,.95,1.2 | more | | 로고, 책, 포스터, 화면을 디자인해요. | P | b16: 브랜드의 자리를 그림으로 보여 줘요. ; b19: 광고와 촉진을 만들어요. ; m9: 각도와 비율로 모양을 잡아요. ; b33: 프리랜서로 시작하는 법을 생각해요. ; b17: 누구에게 보일지 정해요.
graph | illus | 일러스트레이션 | Illustration | .8,.95,1.15 | more | | 책, 광고, 게임에 들어갈 그림을 그려요. | P | b33: 혼자 일하는 창업과 닮았어요. ; b19: 그림의 값을 정해요. ; b12: 개인사업자의 뜻을 알아요. ; e21: 남과 다른 그림이 힘이 돼요.
design | product | 제품·산업디자인 | Product Industrial Design | 1.05,.95,1.2 | more | | 가구, 가전, 생활용품의 모양과 쓰임을 디자인해요. | 공학에 가까운 과정은 수학이나 물리를 좋아해요. P | b18: 새 제품을 내놓는 과정이에요. ; m11: 재료를 가장 적게 쓰는 크기예요. ; b17: 쓰는 사람을 조사해요. ; b4: 만드는 방식에 따라 비용이 달라져요. ; b32: 버려진 뒤까지 생각해요.
design | fine | 순수미술 | Fine Art | .8,.95,1 | more | | 그림, 조각, 영상, 설치 작업으로 자기 생각을 나타내요. | 학부 전에 1년짜리 미술 기초 과정을 원하는 곳이 있어요. P | e3: 하나뿐인 작품의 값이 정해지는 까닭이에요. ; b19: 전시를 알려요. ; b12: 개인사업자로 일하는 바탕이에요. ; b35: 작업을 돌아보는 글과 이어져요.
fine | craft | 공예와 도예 | Craft Ceramics Glass | .85,.95,1.1 | more | | 흙, 유리, 나무, 금속으로 물건을 만들어요. | P | b4: 하나씩 만드는 생산 방식이에요. ; b5: 몇 개를 팔아야 남는지 계산해요. ; c2: 재료의 성질은 결합에서 나와요. ; b33: 공방을 여는 창업이에요.
craft | jewel | 주얼리와 금속공예 | Jewellery and Metalwork | .9,.95,1.15 | more | | 반지, 목걸이 같은 장신구를 디자인하고 만들어요. | P | c5: 금속의 성질을 주기율표로 이해해요. ; b19: 귀한 물건의 값을 정해요. ; m9: 보석을 깎는 각도예요. ; b16: 브랜드의 자리를 정해요.
fashd | textile | 텍스타일디자인 | Textile Design | .85,.95,1.15 | more | | 천의 무늬, 짜임, 색을 디자인해요. | P | m14: 되풀이되는 무늬가 주기와 닮았어요. ; c26: 합성 섬유가 고분자예요. ; b32: 옷 산업의 환경 문제를 봐요. ; b28: 천이 옷이 되기까지의 공급망이에요.
anim | vfx | 시각효과(VFX) | Visual Effects VFX | 1.05,.9,1.05 | more | | 영화와 게임에 들어갈 컴퓨터 그래픽 효과를 만들어요. | 프로그래밍에 가까운 과정은 수학을 좋아해요. P | x4: 화면 속 물체를 행렬로 움직여요. ; t17: 날아가는 물체의 길이에요. ; m9: 카메라의 각도를 맞춰요. ; m14: 물결과 흔들림을 만들어요. ; b6: 제작 일정과 예산을 지켜요.
vfx | gameart | 게임 디자인과 아트 | Game Design Game Art | .95,.95,1.15 | more | | 게임의 규칙, 캐릭터, 배경을 만들어요. | 프로그래밍이 하고 싶으면 게임 개발을 고르세요. P | m7: 아이템이 나올 확률을 정해요. ; m5: 레벨이 오르는 속도가 함수예요. ; b17: 게임을 할 사람을 정해요. ; e8: 사람마다 다르게 돈을 받는 방식이에요. ; b18: 게임에도 수명 주기가 있어요.
film | drama | 연극과 연기 | Drama Acting Theatre | .8,.95,1 | more | | 연기, 연출, 희곡을 배우고 무대에 올려요. | P | b35: 연습을 돌아보는 글을 써요. ; b24: 극단이 일을 나누는 방식이에요. ; b6: 공연 예산을 짜요. ; e8: 좌석마다 값이 다른 까닭이에요.
drama | musth | 뮤지컬 | Musical Theatre | .8,.95,1 | more | | 노래, 춤, 연기를 함께 훈련해요. | P | b19: 공연을 알리는 방법이에요. ; b35: 연습을 돌아보는 글을 써요. ; b5: 몇 석이 차야 남는지 계산해요. ; b33: 프리랜서로 일하는 법을 생각해요.
musth | dance | 무용 | Dance | .8,.9,.95 | more | | 춤을 추고, 안무를 짜고, 춤의 역사를 배워요. | P | bi24: 근육이 움직이는 원리예요. ; m9: 몸의 각도를 분석해요. ; b35: 연습을 돌아보는 글을 써요. ; b12: 개인사업자로 일하는 바탕이에요.
dance | stage | 무대와 의상디자인 | Stage Costume Design Production | .9,.95,1.1 | more | | 무대, 조명, 의상을 디자인하고 만들어요. | P | m9: 조명의 각도를 맞춰요. ; m13: 무대 도면을 좌표로 그려요. ; b6: 제작 예산을 지켜요. ; b24: 여러 부서가 함께 일하는 방식이에요.
stage | makeup | 분장과 특수분장 | Make-up Hair Prosthetics | .8,.95,1.1 | more | | 영화, 무대, 패션에 쓰는 분장을 배워요. | P | c26: 특수분장 재료가 고분자예요. ; b33: 프리랜서로 시작하는 법이에요. ; b19: 일의 값을 정하고 나를 알려요. ; b28: 재료의 재고를 관리해요.
music | perform | 음악 연주와 작곡 | Music Performance Composition | .85,.9,.95 | more | | 악기나 노래, 작곡을 깊이 배워요. | 이론 시험을 함께 보는 곳이 있어요. P | m14: 소리의 높이가 물결의 주기예요. ; t1: 음의 높이가 등비수열로 올라가요. ; b35: 연습을 돌아보는 글을 써요. ; b12: 개인사업자로 일하는 바탕이에요.
perform | sound | 음향기술과 음악제작 | Music Technology Sound Production | 1.15,.9,1.05 | more | | 녹음, 섞기, 소리 만들기를 기술로 배워요. | 물리나 수학, 음악을 좋아하는 곳이 있어요. P | m3: 소리의 크기 dB이 로그예요. ; m14: 소리를 물결로 만들어요. ; t7: 여러 물결을 하나로 합쳐요. ; b21: 녹음실을 여는 돈을 마련해요. ; e21: 음악을 나눠 가진 큰 회사들이에요.
film | tv | 방송과 라디오 제작 | Television Radio Broadcasting | .85,1,1.15 | more | | 방송 프로그램을 기획하고 찍고 편집해요. | P | b24: 제작팀의 역할을 나눠요. ; b6: 제작비를 지켜요. ; m6: 시청률 자료를 읽어요. ; n11: 일부 집만 조사해 시청률을 추정해요. ; e19: 공영방송이 있는 까닭이에요.
build | archtech | 건축기술 | Architectural Technology | 1.2,.9,1.05 | more | | 건축가의 설계를 실제로 지을 수 있는 도면으로 바꿔요. | 건축사가 되는 과정과는 달라요. 자격을 확인하세요. | m9: 지붕과 계단의 각도를 구해요. ; m13: 도면을 좌표로 그려요. ; b27: 시공의 품질을 지켜요. ; b6: 공사비를 어림해요. ; e4: 건물의 에너지가 만드는 외부효과예요.
`;
const EN = { med:'Medicine', dent:'Dentistry', pharm:'Pharmacy', vet:'Veterinary Medicine', nurse:'Nursing', biomed:'Biomedical Science', physio:'Physiotherapy', ot:'Occupational Therapy', radio:'Radiography Medical Imaging', optom:'Optometry', nutri:'Nutrition', sports:'Sport and Exercise Science', cs:'Computer Science', ai:'Artificial Intelligence AI', stat:'Statistics Data Science', maths:'Mathematics', cyber:'Cyber Security', game:'Games Development Programming', or:'Operational Research Management Science', mathecon:'Mathematics and Economics', elec:'Electrical and Electronic Engineering', mech:'Mechanical Engineering', softeng:'Software Engineering', chemeng:'Chemical Engineering', aero:'Aerospace Aeronautical Engineering', bioeng:'Biomedical Engineering', robot:'Robotics Mechatronics', civil:'Civil Engineering', mater:'Materials Science Engineering', energy:'Energy Engineering Renewable', enveng:'Environmental Engineering', indeng:'Industrial Manufacturing Engineering', econ:'Economics', fin:'Finance Investment', acct:'Accounting and Finance', ecfin:'Economics and Finance', act:'Actuarial Science', ppe:'Philosophy Politics Economics PPE', law:'Law LLB', psy:'Psychology', pol:'Politics and International Relations', edu:'Education', soc:'Sociology', crim:'Criminology', sw:'Social Work', pub:'Public Administration Policy', anth:'Anthropology', health:'Public Health', child:'Childhood Studies', peace:'War Security Peace Studies', biotech:'Biotechnology Genetics', biochem:'Biochemistry', biol:'Biology Biological Sciences', chem:'Chemistry', phys:'Physics', neuro:'Neuroscience', astro:'Astronomy Astrophysics', geol:'Geology Earth Sciences', ocean:'Oceanography Marine Science', zoo:'Zoology', food:'Food Science', agri:'Agriculture', bus:'Business Management', ib:'International Business', mkt:'Marketing', hr:'Human Resource Management HRM', scm:'Logistics Supply Chain Management', tour:'Tourism Hospitality Hotel', ent:'Entrepreneurship Innovation', ba2:'Business Analytics', mis:'Information Systems Technology IT', event:'Events Management', sportm:'Sport Management', fashm:'Fashion Management Marketing', air:'Aviation Airport Management', pr:'Advertising Public Relations PR', proj:'Project Construction Management', bsc:'Geography BSc', ba:'Geography BA', env:'Environmental Science', plan:'Urban Planning', dev:'International Development', sus:'Sustainability Environmental Management', land:'Real Estate Land Economy', arch:'Archaeology', lang:'Modern Languages', eng:'English Literature', his:'History', phil:'Philosophy', hoa:'History of Art Curating', ling:'Linguistics', asia:'East Asian Korean Studies', class:'Classics', theo:'Theology Religious Studies', write:'Creative Writing', liberal:'Liberal Arts', tesol:'TESOL English Teaching', build:'Architecture', media:'Media Communication', design:'Design', music:'Music Industry', photo:'Photography', film:'Film Production', jour:'Journalism', anim:'Animation', inter:'Interior Design', fashd:'Fashion Design' };
// 처음부터 있던 이과 학과에도 과학과 Technical, Further 단원을 잇는다
const SCI = `
med | bi17: 심장과 혈압을 이해하는 바탕이에요. ; bi25: 당뇨와 콩팥병을 설명해요. ; c10: 피의 pH를 지키는 원리예요.
dent | bi3: 입안 세균을 이해해요. ; c10: 산이 이를 녹이는 까닭이에요. ; c20: 때우는 재료가 붙는 힘이에요.
vet | bi17: 동물의 혈액순환을 봐요. ; bi9: 물고기와 포유류의 숨쉬기를 견줘요. ; c4: 약물의 농도를 맞춰요.
pharm | c12: 약에 자주 나오는 작용기예요. ; c4: 약의 농도를 계산해요. ; bi2: 약이 효소를 막는 원리예요.
biomed | bi14: DNA를 늘려 병을 찾아요. ; bi3: 세포와 바이러스의 구조예요. ; c18: 물질을 기계로 분석해요.
nurse | bi12: 몸의 물 조절을 이해해요. ; bi25: 혈당을 재고 조절해요. ; bi17: 맥박과 혈압을 읽어요.
physio | bi24: 근육이 줄어드는 원리예요. ; bi10: 신경이 근육에 신호를 보내요. ; t12: 움직임의 속도를 분석해요.
ot | bi10: 신경이 다치면 생기는 일을 이해해요. ; bi24: 손의 근육이 움직이는 원리예요.
radio | c1: 동위원소를 이해해요. ; t5: 절반이 되는 시간을 구해요. ; bi16: 해상도의 뜻을 배워요.
optom | bi10: 눈의 신호가 뇌로 가는 과정이에요. ; bi4: 눈물과 렌즈 사이의 물질 이동이에요.
nutri | bi1: 영양소의 구조예요. ; bi25: 음식과 혈당의 관계예요. ; c7: 음식의 열량을 재는 방법이에요.
sports | bi23: 숨이 찰 때의 호흡이에요. ; bi24: 근육이 힘을 내는 원리예요. ; t12: 달리기의 속도와 가속도예요.
cs | t1: 알고리즘이 걸리는 시간을 세요. ; x1: 프로그램이 맞는지 증명해요. ; x3: 그래픽 계산이 행렬이에요.
ai | x3: 인공지능의 계산이 행렬이에요. ; t11: 자료를 벡터로 나타내요. ; x1: 방법이 맞는지 증명해요.
maths | x1: 증명이 대학 수학의 중심이에요. ; x2: 복소수는 1학년 과목에 이어져요. ; t10: 미분방정식의 첫걸음이에요.
elec | x2: 교류 회로를 복소수로 계산해요. ; t7: 물결 두 개를 하나로 합쳐요. ; x26: 회로의 진동을 푸는 식이에요.
mech | t12: 기계의 움직임을 계산해요. ; t11: 힘을 벡터로 나눠요. ; x26: 스프링의 진동을 풀어요.
chemeng | c9: 평형을 옮겨 더 많이 얻어요. ; c8: 반응 속도를 조절해요. ; c23: 반응에서 나오는 열을 계산해요. ; t10: 반응이 진행되는 양을 풀어요.
aero | t17: 날아가는 물체의 길이에요. ; t11: 힘과 속도를 벡터로 나타내요. ; x26: 날개의 진동을 풀어요.
bioeng | bi24: 근육의 움직임을 흉내 내요. ; bi17: 인공 심장의 바탕이에요. ; t11: 관절에 걸리는 힘이에요.
robot | x4: 로봇 팔의 회전이 행렬이에요. ; t11: 위치를 벡터로 나타내요. ; t13: 움직인 거리를 적분으로 구해요.
civil | t11: 다리에 걸리는 힘을 나눠요. ; t6: 땅의 넓이를 어림해요. ; x26: 다리의 흔들림을 풀어요.
mater | c2: 결합이 재료의 성질을 정해요. ; c26: 플라스틱이 고분자예요. ; c5: 금속의 성질을 주기율표로 봐요.
energy | c16: 배터리와 연료전지의 원리예요. ; c7: 연료의 열을 재요. ; t10: 식어 가는 온도를 풀어요.
enveng | c10: 물의 pH를 다뤄요. ; bi15: 물의 성질이 바탕이에요. ; t10: 오염이 줄어드는 양을 풀어요.
biotech | bi14: 유전자를 자르고 붙이는 기술이에요. ; bi13: 유전의 법칙이에요. ; bi6: 유전자가 단백질이 되는 과정이에요.
biochem | bi2: 효소가 중심 주제예요. ; bi8: 세포가 에너지를 만드는 과정이에요. ; c12: 생명 분자의 작용기예요. ; c24: 평형 상수를 계산해요.
biol | bi20: 진화가 생물학을 하나로 묶어요. ; bi5: 세포가 나뉘는 과정이에요. ; bi21: 실험을 설계하고 통계를 내요.
chem | c17: 반응이 일어나는 길을 그려요. ; c18: 분자를 알아내는 기계예요. ; c23: 직접 못 재는 열을 구해요. ; c24: 평형 상수를 계산해요.
phys | t13: 운동을 미적분으로 풀어요. ; x26: 진동과 파동을 푸는 식이에요. ; x15: 힘을 벡터로 다뤄요. ; c1: 원자의 구조예요.
neuro | bi10: 신경이 신호를 보내는 과정이에요. ; bi24: 시냅스가 연구의 중심이에요. ; bi4: 이온이 막을 지나는 원리예요.
astro | x14: 행성의 궤도가 이차곡선이에요. ; x8: 궤도를 극좌표로 나타내요. ; c1: 별빛으로 원소를 알아내요.
geol | c15: 암석 속 이온을 찾아요. ; c1: 동위원소로 나이를 재요. ; t5: 절반이 되는 시간을 구해요.
ocean | c9: 바닷물의 이산화탄소가 평형을 이뤄요. ; bi7: 플랑크톤의 광합성이에요. ; bi15: 물의 성질이 바다를 만들어요.
zoo | bi20: 새로운 종이 생기는 과정이에요. ; bi10: 동물이 자극에 반응하는 원리예요. ; bi9: 동물마다 다른 숨쉬기예요.
food | bi1: 음식을 이루는 분자예요. ; bi2: 효소가 음식을 바꿔요. ; c10: pH로 음식을 오래 보관해요.
agri | bi18: 작물이 물과 양분을 얻는 길이에요. ; bi22: 광합성을 막는 조건을 찾아요. ; bi19: 꽃가루받이와 열매예요.
stat | x3: 큰 자료를 행렬로 다뤄요. ; t1: 확률을 끝없이 더할 때 급수를 써요. ; x6: 여러 항의 합을 식으로 구해요.
finmath | x3: 여러 투자를 행렬로 한꺼번에 계산해요. ; x26: 값의 움직임을 푸는 식의 바탕이에요. ; t10: 이자가 붙는 식을 미분방정식으로 풀어요.
mathecon | x3: 여러 시장을 연립해서 행렬로 풀어요. ; t1: 저축과 할부를 급수로 구해요. ; x1: 이론을 증명으로 보여요.
or | x3: 많은 조건을 행렬로 정리해요. ; x16: 현실을 모델로 바꾸는 과정이에요. ; t1: 되풀이되는 계획을 급수로 다뤄요.
game | x4: 캐릭터의 회전과 확대가 행렬이에요. ; t11: 움직임을 벡터로 나타내요. ; t17: 던진 물체의 길을 그려요.
cyber | x1: 암호가 안전한지 증명으로 보여요. ; t1: 비밀번호를 다 넣어 보는 횟수를 세요. ; x3: 글을 행렬로 바꿔 숨기는 암호가 있어요.
network | x3: 연결된 길을 행렬로 나타내요. ; t1: 되풀이해서 보내는 횟수를 더해요.
softeng | x4: 화면 속 물체를 행렬로 움직여요. ; x1: 프로그램이 맞는지 증명해요. ; t1: 프로그램이 걸리는 시간을 세요.
act | t1: 연금의 값을 급수로 구해요. ; x6: 여러 해의 돈을 한꺼번에 더해요. ; x12: 위험이 변하는 식을 풀어요.
geneng | x26: 흔들리는 물체를 푸는 식이에요. ; x3: 여러 식을 한꺼번에 풀어요.
struct | x26: 건물의 흔들림을 풀어요. ; x3: 여러 기둥의 힘을 한꺼번에 풀어요.
acoust | x26: 소리의 떨림을 푸는 식이에요. ; x2: 물결을 복소수로 나타내요.
marine | x26: 파도에 흔들리는 배를 풀어요. ; x25: 휘어진 배 옆면의 넓이를 구해요.
motor | t11: 바퀴에 걸리는 힘을 나눠요. ; x26: 충격을 줄이는 장치의 떨림을 풀어요.
geophys | x26: 땅의 흔들림을 풀어요. ; t11: 자기장의 방향을 벡터로 나타내요.
meteor | t11: 바람을 벡터로 나타내요. ; x12: 변하는 기온을 푸는 식이에요. ; c14: 공기의 압력과 온도를 다뤄요.
bioinf | t1: 되풀이되는 염기의 수를 세요. ; bi6: 유전자가 단백질이 되는 과정이에요.
plant | bi6: 식물 유전자가 일하는 과정이에요. ; c10: 흙의 pH를 다뤄요.
immun | c2: 항체가 달라붙는 힘을 이해해요. ; bi14: 백신을 만드는 DNA 기술이에요.
ecol | c10: 산성비가 호수에 주는 영향이에요. ; m3: 개체 수가 늘어나는 모양이에요.
agri | c10: 흙의 pH를 맞춰요. ; c3: 비료의 양을 계산해요.
env | bi21: 야외 조사를 설계해요. ; c10: 산성비와 물의 pH예요. ; bi7: 숲이 탄소를 가두는 원리예요.
`;
const uu = s => Object.fromEntries(s.split(' ; ').map(x => { const i = x.indexOf(':'); return [x.slice(0, i).trim(), x.slice(i + 1).trim()]; }));
const find = id => { for (const [, a] of MAJORS) { const i = a.findIndex(x => x.id === id); if (i >= 0) return [a, i]; } return null; }, bad = [];
for (const l of T.trim().split('\n')) {
  const p = l.split('|').map(x => x.trim()), at = find(p[0]); if (p.length !== 10 || !at || find(p[1])) { bad.push(l.slice(0, 60)); continue; }
  const [, id, t, en, f, k, need, d, n, u] = p, m = /^(.*?)\s?\b([ELMCPWA])$/.exec(n);
  at[0].splice(at[1] + 1, 0, { id, t, en, f: f.split(',').map(Number), k, ...(need ? { need } : {}), d, n: m ? (m[1] + ' ' + (k === 'math' && m[2] === 'E' ? NT.E.slice(NT.E.indexOf('NCUK')) : NT[m[2]])).trim() : n, u: uu(u) });
}
for (const id in EN) { const x = find(id); if (x) x[0][x[1]].en = EN[id]; else bad.push(id); }
for (const l of SCI.trim().split('\n')) { const [id, u] = l.split(' | '), x = find(id); if (x) Object.assign(x[0][x[1]].u, uu(u)); else bad.push(l.slice(0, 40)); }
if (bad.length) console.error('majorsmore', bad);
}

;
/* 객관식 보기 고침. 정답만 눈에 띄게 길면 내용을 몰라도 맞힐 수 있어서, 틀린 보기를 비슷한 길이로 다시 썼다.
   OPTFIX: { '단원:번호' 또는 '단원:e:번호': { 보기 번호(0이 정답): 새 글 } }. QNEW: 같은 단원에 거의 똑같은 문제가 두 번 있어서 바꾼 것. [문제, 우리말, 보기(첫 번째가 정답), 해설]
   app.js가 처음 열릴 때 UNITS의 q와 EASY의 q에 덮어쓴다. 원래 문제의 순서를 바꾸면 번호가 어긋난다 */
const OPTFIX = {"m1:7":{"3":"the sign of every solution"},
"m2:3":{"3":"x² is negative when x is."},
"m3:4":{"1":"Solutions of log equations must be whole numbers."},
"m15:2":{"1":"It crosses the x-axis at a steep angle"},
"m15:6":{"2":"Every whole number marked on both axes"},
"m15:8":{"1":"touches the axis and turns back"},
"m14:1":{"1":"Its maximum value is 1 at x = 90°"},
"m14:2":{"1":"sin 90° = 0 and dividing 0 by 1 gives 0"},
"m6:1":{"1":"It shows separate categories with gaps"},
"m16:0":{"1":"The two points where the curve crosses the axis"},
"m16:7":{"1":"Set dy/dx equal to 2 and solve to find x"},
"m11:2":{"3":"at any point except the two endpoints"},
"m11:3":{"3":"the selling price is at its highest"},
"m11:6":{"2":"call it a point of inflection at once"},
"m17:0":{"2":"Set x = 0 in both equations and solve for y"},
"m17:1":{"2":"The straight line is always the one on top"},
"m17:2":{"1":"The constant of integration was left out of the answer"},
"m17:3":{"1":"The function cannot be integrated between these limits"},
"m17:7":{"3":"When the line is horizontal and meets the x-axis"},
"n1:4":{"1":"only the quotient rule, used twice"},
"n2:7":{"2":"Calculators cannot work out sines in degrees."},
"n4:6":{"1":"∫ x eˣ dx (e to the power x)"},
"n5:1":{"1":"the root is exactly 1.5"},
"n5:4":{"1":"the root itself"},
"n5:6":{"1":"Yes, because the sign of f changes."},
"t15:0":{"2":"y against the log of x"},
"t15:7":{"1":"the first two data points in the table"},
"t1:5":{"2":"All the terms of the series are positive"},
"t1:9":{"2":"make both sides equal to zero"},
"t3:9":{"1":"test three values of θ and check that they work"},
"t3:10":{"1":"divide both sides by cos θ"},
"t16:2":{"3":"crosses the x-axis from negative to positive"},
"t16:3":{"2":"a minimum point where y = 0"},
"t16:4":{"1":"a point of inflection, not a minimum"},
"t16:8":{"2":"f′(x) = 0 and changes from − to +"},
"t4:2":{"1":"Reflect everything in the y-axis to the left"},
"t4:5":{"3":"They change every x in the fraction into a y"},
"t4:9":{"1":"expand the numerator and collect terms"},
"t5:8":{"1":"take ln of both sides at once"},
"t7:5":{"1":"To change the angles from degrees into radians first"},
"t8:4":{"1":"It avoids using the chain rule at any point"},
"t8:5":{"1":"dy/dt = 0 and dx/dt ≠ 0"},
"t9:4":{"2":"adding the two separate volumes together"},
"t9:9":{"1":"squaring y first and then integrating the result"},
"t10:4":{"2":"Differentiate the final answer"},
"t12:4":{"1":"zero velocity and also zero acceleration"},
"t12:7":{"1":"speed at that moment in time"},
"t12:10":{"1":"the object may be moving at a constant speed"},
"t17:1":{"2":"vertical and not zero"},
"m8:9":{"2":"A longer number is always less accurate than a short one"},
"m8:11":{"1":"It is not accurate, so nobody should use it to predict the speed."},
"m8:13":{"1":"at every step of the calculation"},
"m8:15":{"1":"“How often did you visit this park during the last four weeks?”"},
"n10:7":{"1":"has a gradient of 0"},
"n10:8":{"2":"all lie on a line with gradient 1"},
"n6:6":{"2":"h is halved in the middle"},
"x1:0":{"1":"Show that the statement is true for n = k + 1 only"},
"x1:7":{"1":"the kth term again"},
"x18:2":{"1":"a full line through the origin with gradient 1"},
"x18:3":{"1":"the outside of a circle with a solid boundary"},
"x3:3":{"2":"A² for every matrix A"},
"x4:3":{"1":"made smaller (the area is reduced)"},
"x4:7":{"1":"a stretch, scale factor 3, in x only"},
"x8:0":{"1":"a straight line at distance 5"},
"x8:3":{"1":"a circle around the pole"},
"x10:5":{"1":"It removes the integral sign"},
"x11:5":{"1":"substitute ∞ directly into the answer"},
"x11:6":{"3":"x is always positive between 0 and 1"},
"x26:4":{"3":"oscillates with increasing amplitude"},
"x26:7":{"1":"the complementary function (CF) only"},
"x19:3":{"2":"add the two equations and solve for the total"},
"x14:4":{"2":"It has two foci that share the signal"},
"x15:0":{"2":"a vector parallel to both of them"},
"x20:1":{"1":"parallel to the normal","2":"equal to the unit normal"},
"x20:4":{"1":"the line passes through the origin of the axes"},
"x16:2":{"1":"change the data so that they match the model"},
"x16:3":{"2":"prove that a theorem is always true"},
"x16:5":{"1":"The value of k is 0.08, so the answer must be correct"},
"x16:7":{"1":"a clear U shape around zero"},
"x16:8":{"3":"its position at each moment"},
"fb2:3":{"2":"the point where one line meets the y-axis"},
"fb3:3":{"2":"at 90° to the direction of a"},
"c1:4":{"1":"relative mass of each isotope"},
"c1:5":{"3":"electrons can have any energy between two shells"},
"c19:3":{"1":"the outer electron of Al is in a lower-energy 3s sub-shell"},
"c19:9":{"3":"The nuclear charge falls, so the outer electrons are held less strongly"},
"c19:12":{"1":"Sulfur has more shielding because it has an extra full shell"},
"c2:1":{"1":"They have weak covalent bonds between atoms"},
"c2:3":{"2":"its covalent bonds are weak and break easily"},
"c2:e:3":{"1":"Its atoms are small and light<small lang=\"ko\">원자가 작고 가벼워서</small>"},
"c2:e:4":{"1":"Covalent bonds between O and H<small lang=\"ko\">O와 H 사이의 공유 결합</small>"},
"c2:e:5":{"2":"Two electrons shared by two atoms<small lang=\"ko\">두 원자가 함께 쓰는 전자 두 개</small>"},
"c20:3":{"1":"Covalent bonds between I atoms"},
"c20:7":{"1":"covalent bonds between O and H"},
"c20:9":{"3":"It has more electrons in each molecule"},
"c3:5":{"2":"all the salt has decomposed"},
"c3:e:0":{"1":"A fixed number of grams<small lang=\"ko\">정해진 그램 수</small>"},
"c21:1":{"2":"always has a 100% yield"},
"c21:7":{"2":"The reaction did not reach completion"},
"c21:10":{"1":"Route 1 makes no waste product at all, because its yield is so high"},
"c14:8":{"1":"Particles have negligible volume compared with the gas."},
"c14:9":{"1":"doubles, since 54 is 2 × 27"},
"c14:11":{"1":"the particles stop moving and the collisions are no longer elastic"},
"c14:e:4":{"1":"Particles sticking together<small lang=\"ko\">입자들이 서로 달라붙는 것</small>"},
"c4:6":{"3":"It reacts with acid far too fast."},
"c4:8":{"2":"a white precipitate forming"},
"c4:e:4":{"1":"Makes the reaction much faster<small lang=\"ko\">반응을 훨씬 빠르게 해요</small>"},
"c5:1":{"1":"The atoms get smaller down the group"},
"c5:e:5":{"1":"Bromine pushes chlorine out<small lang=\"ko\">브로민이 염소를 밀어내요</small>"},
"c15:2":{"1":"Acidified silver nitrate"},
"c15:8":{"3":"neither oxidised nor reduced"},
"c15:9":{"2":"They dissolve the barium sulfate precipitate."},
"c15:13":{"1":"Iodide is a strong oxidising agent that turns H₂SO₄ into SO₃"},
"c15:e:0":{"1":"A gas formed in a solution<small lang=\"ko\">용액에서 생기는 기체</small>"},
"c6:5":{"1":"I made some mistakes, so I should be more careful"},
"c6:e:4":{"1":"Measure only once, very slowly<small lang=\"ko\">아주 천천히 한 번만 재기</small>"},
"c7:4":{"3":"the water gains heat from the room"},
"c7:5":{"2":"completely in a limited supply of air"},
"c7:10":{"1":"gram of solution in the beaker"},
"c7:11":{"2":"To calculate the number of moles that reacted in the cup"},
"c7:13":{"2":"The fuel burned incompletely and left black soot under the beaker"},
"c7:e:4":{"1":"A longer route gives a larger total ΔH<small lang=\"ko\">길이 길수록 전체 ΔH가 커져요</small>"},
"c7:e:5":{"2":"The change in the mass<small lang=\"ko\">질량의 변화</small>"},
"c23:0":{"2":"depends on the route that is taken"},
"c23:1":{"1":"measured at a temperature of 0 K"},
"c8:0":{"1":"increasing the kinetic energy of the particles"},
"c8:1":{"1":"The activation energy becomes much lower"},
"c8:3":{"1":"it has a much lower total mass"},
"c8:4":{"1":"the activation energy of the reaction"},
"c8:6":{"1":"measuring the very small loss in mass"},
"c8:e:4":{"1":"Particles move much faster<small lang=\"ko\">입자가 훨씬 빨리 움직여서</small>"},
"c9:0":{"2":"all the concentrations are equal"},
"c9:5":{"3":"shifts the equilibrium to the right"},
"c9:e:0":{"1":"The reaction goes only one way<small lang=\"ko\">반응이 한쪽으로만 가요</small>"},
"c9:e:4":{"1":"The side with more gas moles (N₂ + H₂)<small lang=\"ko\">기체 몰수가 많은 쪽(N₂ + H₂)</small>"},
"c24:5":{"1":"initial concentrations"},
"c24:9":{"2":"When a catalyst is added to the mixture at the start"},
"c10:4":{"1":"Ethanoic acid reacts more slowly, and it gives less H₂ in total"},
"c10:e:4":{"1":"All of its molecules split into ions<small lang=\"ko\">분자가 모두 이온으로 나뉘어요</small>"},
"c10:e:5":{"1":"Makes the pH exactly zero<small lang=\"ko\">pH를 정확히 0으로 만들어요</small>"},
"c25:0":{"2":"equal amounts of HCl and NaOH solutions"},
"c25:7":{"3":"becomes exactly 7 at once"},
"c16:1":{"1":"supply electrons to the positive electrode"},
"c16:e:5":{"2":"Lets electrons flow through it<small lang=\"ko\">전자가 그 속으로 흐르게 해요</small>"},
"c11:3":{"1":"different molecular formulae but the same structure"},
"c11:6":{"1":"makes longer, more useful chains"},
"c11:e:3":{"1":"A white solid is formed<small lang=\"ko\">흰 고체가 생겨요</small>"},
"c26:1":{"1":"they are ionic and dissolve easily in water"},
"c26:7":{"3":"Sodium hydroxide dissolved in ethanol, heated under reflux"},
"c26:8":{"3":"they have strong hydrogen bonds between molecules"},
"c17:4":{"1":"removes a carbon atom from the chain"},
"c17:8":{"1":"one Cl⁺ and one Cl⁻"},
"c17:11":{"1":"it is a more polar bond"},
"c17:14":{"1":"From the carbon joined to bromine to the lone pair on oxygen"},
"c12:1":{"3":"2-methylbutan-1-ol"},
"c12:4":{"2":"Concentrated sodium hydroxide"},
"c12:6":{"2":"It gives pure ethanol in one step."},
"c12:7":{"2":"NaOH acts only as a catalyst"},
"c12:10":{"1":"the aldehyde escapes at once"},
"c12:11":{"2":"Tollens’ reagent, warm"},
"c12:16":{"3":"To remove the water that is formed in the reaction"},
"c18:6":{"1":"gives many signals above 10 ppm"},
"c13:0":{"1":"I filtered the mixture quickly with my partner."},
"c13:2":{"3":"So that all the impurities stay in the crystals"},
"c13:6":{"3":"How do different acids react with different metals, and why are some of the reactions faster than others?"},
"c13:7":{"1":"it is as short as it can possibly be"},
"c13:8":{"2":"hide errors in your own data"},
"c13:9":{"1":"nowhere, because it must be deleted"},
"c13:10":{"2":"The aim was to find how the concentration affects the rate."},
"c13:12":{"2":"the literature value must be wrong"},
"c13:e:5":{"2":"To hide where the ideas came from<small lang=\"ko\">생각의 출처를 숨기려고</small>"},
"cb1:2":{"1":"break into separate atoms<small lang=\"ko\">원자로 쪼개져요</small>"},
"cb3:3":{"1":"to become heavier atoms<small lang=\"ko\">더 무거운 원자가 되려고</small>"},
"cb4:1":{"1":"melted into a liquid<small lang=\"ko\">녹아서 액체가 된 상태</small>"},
"cb4:2":{"1":"the small numbers in a formula<small lang=\"ko\">화학식 안의 작은 숫자</small>"},
"cb5:3":{"1":"a fixed number of grams<small lang=\"ko\">정해진 그램 수</small>"},
"c11:2":{"1":"2,3-dimethylbutane"},
"b11:1":{"2":"It includes the profit of the firm"},
"b11:3":{"1":"Buy more expensive beans of the same type"},
"b11:10":{"1":"revenue − all costs and taxes"},
"b11:15":{"1":"Demand for manufactured goods fell, so fewer workers are needed"},
"b11:e:5":{"1":"A sole trader with no staff<small lang=\"ko\">직원이 없는 개인 사업자</small>"},
"b12:2":{"2":"No training or support is ever given"},
"b12:12":{"1":"a share is sold to someone"},
"b12:e:1":{"1":"Owners must pay every debt themselves<small lang=\"ko\">주인이 모든 빚을 직접 갚아요</small>"},
"b12:e:5":{"1":"You share debts with others<small lang=\"ko\">빚을 다른 사람과 나눠요</small>"},
"b13:11":{"1":"met, because sales rose by 20%"},
"b13:12":{"2":"sell 5,000 units in new cities by June"},
"b13:14":{"2":"Improve customer service as much as possible during the first year"},
"b13:e:0":{"1":"Be the best shop in the city<small lang=\"ko\">도시에서 가장 좋은 가게가 되기</small>"},
"b13:e:2":{"1":"A list of all its prices<small lang=\"ko\">모든 가격의 목록</small>"},
"b14:4":{"2":"It looks only at factors outside the firm"},
"b14:7":{"1":"The market for our product is growing"},
"b14:8":{"1":"It is a weakness, not a strength of the firm"},
"b14:12":{"1":"add as many points as possible"},
"b14:14":{"1":"Use the opportunity to hide a weakness from your customers"},
"b15:1":{"3":"Following every safety regulation"},
"b15:11":{"1":"paying lower wages to its own workers"},
"b15:14":{"1":"Ignore residents, because they have no legal power to stop the shift"},
"b15:e:1":{"1":"Longer hours at work<small lang=\"ko\">더 긴 근무 시간</small>"},
"b15:e:5":{"1":"It removes all of the costs<small lang=\"ko\">비용을 모두 없애 줘서</small>"},
"b16:7":{"1":"A pizza with cheese, tomato and basil"},
"b16:11":{"1":"it is in the centre of the map"},
"b16:12":{"1":"lower prices and higher sales volume"},
"b16:e:0":{"1":"Print posters for the product<small lang=\"ko\">제품 포스터 인쇄하기</small>"},
"b16:e:1":{"1":"Bottled water for everyone<small lang=\"ko\">모두가 마시는 생수</small>"},
"b16:e:3":{"1":"Where the shops of rivals are in the city<small lang=\"ko\">경쟁사 가게가 도시 어디에 있는지</small>"},
"b17:e:0":{"2":"A focus group interview<small lang=\"ko\">포커스 그룹 면접</small>"},
"b17:e:2":{"1":"Asking your own customers<small lang=\"ko\">내 손님에게 직접 묻기</small>"},
"b18:4":{"1":"It has too much cash that it cannot spend"},
"b18:14":{"1":"Stop all promotion, because sales are rising without any help"},
"b18:e:4":{"1":"Everyone already has the product<small lang=\"ko\">모두가 이미 가지고 있어서</small>"},
"b19:2":{"3":"A full-page newspaper advert"},
"b19:12":{"1":"the product is unique and has no close rivals at all"},
"b20:6":{"1":"Customers can try the product before paying"},
"b20:10":{"3":"reduce the producer’s control over the price"},
"b20:12":{"1":"the shop has to close at night"},
"b20:e:1":{"1":"Makes goods in a factory<small lang=\"ko\">공장에서 물건을 만들어요</small>"},
"b20:e:3":{"1":"The final price is always lower<small lang=\"ko\">마지막 가격이 언제나 더 낮아요</small>"},
"b20:e:4":{"1":"It never has to deliver anything<small lang=\"ko\">배달을 전혀 안 해도 돼요</small>"},
"b20:e:5":{"1":"The watch is too light to sell<small lang=\"ko\">시계가 너무 가벼워요</small>"},
"b21:11":{"1":"loses £2 on every unit"},
"b5:9":{"1":"Fixed costs will never increase again"},
"b5:12":{"1":"the revenue line becomes steeper and break-even moves left"},
"b22:2":{"2":"Twelve-month cash flow forecast"},
"b22:6":{"1":"The business is more profitable than a bank"},
"b22:12":{"1":"a higher rent for the shop"},
"b22:e:5":{"1":"The firm has too much cash in the bank<small lang=\"ko\">은행에 현금이 너무 많아요</small>"},
"b6:11":{"2":"buying new machinery with cash"},
"b6:e:0":{"1":"Wages paid to staff<small lang=\"ko\">직원에게 준 임금</small>"},
"b6:e:4":{"1":"Give customers longer credit<small lang=\"ko\">손님에게 외상 기간을 늘려 주기</small>"},
"b35:4":{"1":"How we calculated the break-even point of our plan"},
"b35:10":{"1":"“We met on Monday, and then we met again on Thursday to finish the slides.”"},
"b35:11":{"2":"increase the word count","3":"show as many definitions as you can"},
"b35:12":{"3":"Add an apology to everyone in the group."},
"b35:e:0":{"2":"Mistakes that other people made<small lang=\"ko\">다른 사람들이 한 실수</small>"},
"b35:e:1":{"1":"We had a meeting on Monday morning<small lang=\"ko\">월요일 아침에 회의를 했어요</small>"},
"b35:e:4":{"1":"I am sure it was great<small lang=\"ko\">분명히 아주 좋았어요</small>"},
"b24:6":{"1":"Little supervision and lower management costs"},
"b24:11":{"1":"tasks are complex and staff are new"},
"b24:12":{"1":"has no manager at all"},
"b24:15":{"2":"A span of control that is too narrow for the team"},
"b25:7":{"1":"The poster has already changed the culture"},
"b25:9":{"2":"Print a longer book of rules"},
"b25:12":{"1":"the slogan on the wall of the office"},
"b25:14":{"2":"Ansoff’s matrix, because the firm avoids making any new products"},
"b25:e:0":{"1":"The price and design of products<small lang=\"ko\">제품의 가격과 디자인</small>"},
"b25:e:5":{"2":"Office and uniform<small lang=\"ko\">사무실과 유니폼</small>"},
"b26:0":{"1":"New habits become a permanent part of work"},
"b26:12":{"2":"an immediate pay cut"},
"b26:14":{"1":"Unfreezing, by keeping the old paper method in daily use"},
"b26:e:2":{"1":"Old habits are questioned<small lang=\"ko\">옛 습관에 의문을 가져요</small>"},
"b27:2":{"3":"Only large firms can have a strategy"},
"b27:5":{"2":"one final inspection of all goods"},
"b27:11":{"1":"checks only the goods that are finished"},
"b27:12":{"2":"the ideas of a single expert"},
"b27:e:1":{"1":"Find the mistakes after the sale is made<small lang=\"ko\">판 뒤에 실수를 찾기</small>"},
"b28:2":{"1":"It is owned by a friend of the manager"},
"b28:4":{"1":"To reduce the cost of storing materials"},
"b28:11":{"1":"storage is expensive","3":"suppliers are close by"},
"b28:12":{"1":"increases risk but cuts delivery costs"},
"b28:e:1":{"1":"To fill the empty space<small lang=\"ko\">빈 공간을 채우려고</small>"},
"b28:e:4":{"1":"The warehouse is always too full<small lang=\"ko\">창고가 늘 꽉 차요</small>"},
"b29:7":{"2":"Wait until all of the shops are open"},
"b29:9":{"2":"Paying staff the lowest legal wage"},
"b29:11":{"1":"pensions for older staff"},
"b29:e:0":{"2":"Income statement of the firm<small lang=\"ko\">회사의 손익 계산서</small>"},
"b29:e:5":{"1":"The workers know too much<small lang=\"ko\">직원이 너무 많이 알아서</small>"},
"b7:1":{"1":"A higher basic salary each year"},
"b7:4":{"2":"were watched closely and then punished"},
"b7:8":{"1":"A strong and lasting rise in staff motivation"},
"b7:13":{"1":"Raise pay again and again until the staff feel motivated"},
"b7:e:1":{"1":"Respect from other people<small lang=\"ko\">다른 사람의 존중</small>"},
"b30:10":{"1":"lets staff decide everything for themselves"},
"b30:e:5":{"1":"One style is best for every firm<small lang=\"ko\">한 방식이 모든 회사에 가장 좋다</small>"},
"b33:5":{"1":"Adding a new colour to a phone that sells well"},
"b33:7":{"2":"It has too many direct competitors at the start"},
"b33:11":{"1":"is very difficult to calculate"},
"b33:12":{"1":"a promise from the government that the invention will make money"},
"b33:e:0":{"1":"Works for others for a salary<small lang=\"ko\">월급을 받고 남의 일을 해요</small>"},
"b33:e:1":{"1":"A new car that can fly<small lang=\"ko\">하늘을 나는 새 차</small>"},
"b33:e:5":{"1":"Rivals always want to help<small lang=\"ko\">경쟁사가 늘 도와주려 해서</small>"},
"b32:4":{"2":"Workers may learn new skills from the MNC"},
"b32:9":{"2":"a push strategy for its products"},
"b32:10":{"3":"franchising to a local firm"},
"b32:e:0":{"1":"A public corporation<small lang=\"ko\">공기업</small>"},
"b32:e:5":{"1":"Making as much money as possible now<small lang=\"ko\">지금 돈을 되도록 많이 벌기</small>"},
"b8:7":{"1":"Buying raw materials in bulk"},
"b34:11":{"1":"“Advertising is very important for every kind of business today.”"},
"b34:12":{"1":"start a new paragraph that explains more theory"},
"b34:e:3":{"1":"The sales of a firm can fall<small lang=\"ko\">회사의 매출은 줄 수 있어요</small>"},
"b34:e:5":{"1":"The examiner always likes to read long answers<small lang=\"ko\">채점자가 늘 긴 답을 좋아해서</small>"},
"zb1:3":{"1":"selling price plus tax and rent<small lang=\"ko\">판매가 더하기 세금과 임대료</small>"},
"zb2:1":{"1":"never has to pay any tax<small lang=\"ko\">세금을 전혀 안 내요</small>"},
"zb5:0":{"2":"what the firm sells<small lang=\"ko\">회사가 파는 것</small>"},
"zb6:0":{"1":"copy the main part of the text<small lang=\"ko\">글의 중심 부분을 베껴요</small>"},
"zb6:3":{"1":"a full essay with a plan<small lang=\"ko\">개요까지 짠 긴 글</small>"},
"k3:5":{"1":"The whole demand line<small lang=\"ko\">수요선 전체</small>"},
"k6:4":{"1":"What happened before the change<small lang=\"ko\">변화 전에 있었던 일</small>"},
"e1:3":{"3":"The population of the country grows every year"},
"e1:9":{"1":"The whole curve shifts outwards to the right"},
"e1:11":{"2":"efficient with current resources"},
"e1:e:0":{"1":"There is too much of everything in the shops<small lang=\"ko\">가게에 모든 게 너무 많다</small>"},
"e1:e:2":{"1":"All resources are fully used<small lang=\"ko\">자원을 모두 쓰고 있다</small>"},
"e15:5":{"1":"Firms compete too strongly on price and quality"},
"e15:6":{"1":"The government secretly controls prices in every market"},
"e15:7":{"1":"Their firms produce both goods and services for people"},
"e15:9":{"2":"They stop the prices of goods from rising too quickly"},
"e15:10":{"2":"large private profits because firms compete"},
"e15:14":{"1":"Competition from rivals forces the price down to marginal cost"},
"e2:2":{"1":"The whole demand curve shifts right"},
"e18:6":{"2":"All the machines are already in full use"},
"e4:e:0":{"1":"The people who own the factory<small lang=\"ko\">공장을 가진 사람들</small>"},
"e4:e:4":{"1":"Nobody needs light at night<small lang=\"ko\">밤에는 아무도 빛이 필요 없어서</small>"},
"e19:6":{"1":"A seat in the cinema"},
"e19:8":{"2":"Free public transport to work"},
"e19:9":{"3":"It is very expensive to build and to repair"},
"e20:6":{"1":"it is set well above the equilibrium price"},
"e6:3":{"1":"a managerial economy of scale"},
"e6:7":{"2":"The highest profit that a firm can possibly make in a year"},
"e6:9":{"3":"Banks offer lower interest rates to large firms"},
"e6:e:4":{"1":"Diminishing returns<small lang=\"ko\">수확 체감</small>"},
"e7:0":{"1":"It has high barriers to entry around it"},
"e7:3":{"1":"price is above average cost","3":"average cost is still rising"},
"e7:13":{"1":"Shut down now, because the price does not cover the average total cost"},
"e8:6":{"1":"sets its price equal to marginal cost because it has no rivals at all"},
"e8:e:3":{"1":"A price ceiling<small lang=\"ko\">가격 상한</small>"},
"e8:e:5":{"1":"Making cheaper, worse products<small lang=\"ko\">더 싸고 나쁜 물건 만들기</small>"},
"e21:3":{"1":"Firms do not know what their own costs are"},
"e21:4":{"1":"a natural monopoly","2":"a collusive oligopoly"},
"e21:5":{"1":"Consumers always prefer to buy from a cartel."},
"e21:9":{"1":"there are many small firms that often change price"},
"e17:0":{"3":"A calculation with the correct units"},
"e17:5":{"1":"The government should do something about traffic very soon"},
"e17:6":{"1":"Tariffs are a tax on imports and have been used in many countries"},
"e17:7":{"1":"Plans are given most of the marks by the examiner"},
"e17:8":{"3":"More evidence is needed to find the cause"},
"e17:11":{"3":"use evidence that was already discussed"},
"e17:12":{"1":"list as many facts as you can remember"},
"e17:e:3":{"1":"The price is £5 in every shop<small lang=\"ko\">모든 가게에서 값이 £5예요</small>"},
"e9:2":{"2":"A one-off income tax rebate"},
"e9:5":{"3":"Imports become cheaper for consumers in the shops"},
"e9:7":{"3":"The government controls how much firms make"},
"e9:e:2":{"1":"C (consumer spending)<small lang=\"ko\">C (소비)</small>"},
"e10:2":{"3":"Lower saving by households"},
"e10:8":{"2":"It is the largest part of aggregate demand"},
"e10:11":{"1":"people save nothing at all"},
"e10:12":{"3":"a large budget surplus"},
"e10:e:0":{"1":"A person buys some shares<small lang=\"ko\">사람이 주식을 사요</small>"},
"e11:e:5":{"1":"They fall, but more slowly<small lang=\"ko\">내리지만 더 천천히 내려요</small>"},
"e22:11":{"2":"Inflation rose from 5% to about 7.5%, so prices rose faster"},
"e12:e:2":{"1":"Multiply GDP by population<small lang=\"ko\">GDP에 인구를 곱해요</small>"},
"e12:e:5":{"1":"Food, housing and transport<small lang=\"ko\">음식, 집, 교통</small>"},
"e23:2":{"1":"Earthquakes make people better off in the end"},
"e23:5":{"1":"Its exports are much higher","2":"Its population is much larger"},
"e23:11":{"1":"GDP must have been calculated wrongly"},
"e13:1":{"2":"Higher interest rates on loans"},
"e13:3":{"1":"loans are cheap for most firms"},
"e13:4":{"1":"It depreciates, because foreign savers leave"},
"e13:5":{"2":"Saving becomes less attractive at once"},
"e25:6":{"1":"a successful supply-side policy change"},
"e25:8":{"3":"It weakens the currency, which makes imported energy much cheaper"},
"e14:0":{"3":"a lower tariff on imports"},
"e26:4":{"2":"Foreign buyers stop buying its goods immediately"},
"e26:7":{"3":"A UK tourist pays for a hotel room in Spain"},
"e26:8":{"2":"the number of trading partners that a country has"},
"e16:1":{"2":"It affects only the firms that cause the pollution"},
"e16:11":{"3":"exchange rates between the countries stop changing"},
"e16:12":{"2":"firms stop polluting because of rules"},
"e16:e:0":{"1":"Countries stop trading with others<small lang=\"ko\">나라들이 다른 나라와 거래를 멈춰요</small>"},
"e16:e:1":{"1":"They share the same language<small lang=\"ko\">같은 언어를 써서</small>"},
"e16:e:2":{"1":"A tax on food from abroad<small lang=\"ko\">외국 음식에 매기는 세금</small>"},
"e16:e:3":{"1":"A nationalised industry<small lang=\"ko\">국유화된 산업</small>"},
"e16:e:5":{"1":"It is against international law<small lang=\"ko\">국제법에 어긋나서</small>"},
"bi1:2":{"1":"its chains are highly branched and coiled into a helix"},
"bi1:5":{"2":"their tails are hydrophilic and heads hydrophobic"},
"bi1:7":{"1":"polysaccharide sugar"},
"bi1:8":{"3":"their straight chains pack very closely"},
"bi1:10":{"2":"Glucose is destroyed by hot water."},
"bi1:11":{"1":"it is made of straight chains of β-glucose"},
"bi1:12":{"1":"It is very soluble, so it moves easily between cells."},
"bi1:15":{"1":"Only non-reducing sugar, such as sucrose, and no reducing sugar"},
"bi15:0":{"1":"Low density of ice in winter"},
"bi15:1":{"3":"1,4-glycosidic bond"},
"bi15:2":{"1":"All four bases are exactly the same size"},
"bi15:3":{"2":"DNA and pyrophosphate ions"},
"bi15:5":{"2":"boiling point under pressure"},
"bi15:6":{"2":"its molecules are heavier than those in liquid water"},
"bi15:7":{"1":"It stores much more energy in every molecule."},
"bi15:11":{"3":"a phosphate group is added by condensation"},
"bi15:14":{"1":"One strand that can fold back on itself to protect its bases"},
"bi15:e:2":{"1":"Its molecules are large<small lang=\"ko\">분자가 커서</small>"},
"bi15:e:4":{"1":"Sugar, fatty acid and glycerol<small lang=\"ko\">당, 지방산, 글리세롤</small>"},
"bi2:0":{"1":"raising the temperature of the cell"},
"bi2:2":{"2":"all the substrate has been used up"},
"bi2:4":{"1":"to the active site itself"},
"bi2:6":{"1":"the activation energy needed"},
"bi2:7":{"2":"activates every other enzyme in the pathway"},
"bi2:11":{"1":"permanently denatured by the cold"},
"bi2:12":{"1":"fully restores the maximum rate"},
"bi2:15":{"1":"It binds away from the active site, so Vmax falls"},
"bi2:16":{"1":"It breaks peptide bonds, so the primary structure of the enzyme changes"},
"bi2:e:0":{"1":"To store energy as fat<small lang=\"ko\">에너지를 지방으로 저장하기</small>"},
"bi2:e:3":{"1":"The enzyme is denatured<small lang=\"ko\">효소가 변성돼서</small>"},
"bi3:2":{"1":"Viruses are too large for antibiotics to enter"},
"bi3:4":{"1":"the number of times an image is made larger"},
"bi3:6":{"1":"Nuclei contain linear chromosomes."},
"bi3:10":{"1":"chloroplasts and starch grains"},
"bi3:11":{"2":"a large permanent vacuole"},
"bi3:e:5":{"1":"Sunlight and water<small lang=\"ko\">햇빛과 물</small>"},
"bi16:3":{"1":"Stain the slide with more dye"},
"bi16:10":{"1":"more detail in the image"},
"bi16:13":{"1":"A TEM, because its resolution is the highest of all"},
"bi16:e:0":{"1":"Making a small image much bigger<small lang=\"ko\">작은 상을 훨씬 크게 만들기</small>"},
"bi16:e:3":{"1":"Light microscope with a x100 lens<small lang=\"ko\">100배 렌즈를 단 광학 현미경</small>"},
"bi16:e:5":{"2":"To keep the cells alive<small lang=\"ko\">세포를 살려 두려고</small>"},
"bi4:4":{"1":"Its phospholipids are arranged in a fixed pattern of squares"},
"bi4:6":{"1":"carry glucose directly into the blood"},
"bi4:7":{"3":"it removes every error from the experiment"},
"bi4:e:3":{"1":"It shrinks and dries out<small lang=\"ko\">쭈그러들고 말라요</small>"},
"bi4:e:4":{"2":"Its vacuole has no water in it<small lang=\"ko\">액포에 물이 없어서</small>"},
"bi5:0":{"3":"G₂ phase of interphase"},
"bi5:1":{"1":"chromosomes line up at the equator"},
"bi5:4":{"2":"both old strands stay together in one molecule"},
"bi5:8":{"3":"half heavy DNA and half light DNA, but no intermediate"},
"bi5:10":{"1":"works only in the 3′ to 5′ direction"},
"bi5:12":{"3":"G₂ of interphase"},
"bi5:e:5":{"1":"Each new DNA has two new strands<small lang=\"ko\">새 DNA는 두 가닥 모두 새것</small>"},
"bi6:10":{"1":"a frameshift after the deletion"},
"bi7:2":{"1":"Oxygen and oxidised NADP"},
"bi22:1":{"1":"light intensity, as at the start"},
"bi22:2":{"1":"less water is lost through the stomata"},
"bi22:4":{"1":"photosynthesis stops but respiration goes on"},
"bi22:8":{"2":"Plants do not respire at night, so the CO₂ would build up"},
"bi22:9":{"1":"More light is absorbed because the leaves are wide"},
"bi22:12":{"3":"The amount of water in the soil"},
"bi8:2":{"3":"Krebs cycle in the matrix"},
"bi8:8":{"3":"across the outer mitochondrial membrane"},
"bi8:9":{"2":"It keeps running because carbon dioxide takes the electrons"},
"bi8:10":{"1":"The matrix of the mitochondrion"},
"bi23:3":{"1":"absorb the oxygen that is left in the tube"},
"bi23:4":{"1":"release CO₂ in the link reaction"},
"bi23:7":{"1":"they respire only lipids and use no carbohydrate"},
"bi9:3":{"1":"active transport by xylem cells"},
"bi9:4":{"3":"water and mineral ions only"},
"bi9:5":{"2":"It receives blood from the body","3":"It contains more valves than the right"},
"bi9:7":{"3":"the pressure in the lungs rises above atmospheric pressure"},
"bi9:8":{"1":"gas dissolved in the plasma"},
"bi9:9":{"2":"oxygen moves from the fetus’s blood to the mother"},
"bi9:e:1":{"1":"They have thick walls and a small surface<small lang=\"ko\">벽이 두껍고 표면이 작아서</small>"},
"bi17:1":{"1":"So the ventricles contract before the atria empty"},
"bi17:3":{"2":"active transport of ions"},
"bi17:4":{"1":"depolarisation of the atria","3":"blood flow in the aorta and veins"},
"bi17:5":{"1":"avoid the lungs and go straight to the body at higher pressure"},
"bi17:8":{"2":"the valves in the veins stop working and leak blood"},
"bi17:10":{"1":"the atria to fill again before they contract"},
"bi17:11":{"3":"It receives blood from the whole body."},
"bi17:e:2":{"1":"It stores blood for the whole body<small lang=\"ko\">온몸에 쓸 피를 저장해서</small>"},
"bi17:e:3":{"1":"Make new red blood cells<small lang=\"ko\">새 적혈구를 만들기</small>"},
"bi17:e:4":{"2":"Filters the blood<small lang=\"ko\">피를 거르기</small>"},
"bi18:0":{"2":"move back into the soil"},
"bi18:3":{"2":"To keep the stomata wide open"},
"bi18:4":{"3":"the bark dries out and the phloem is empty"},
"bi18:7":{"1":"carbon dioxide for growth"},
"bi18:9":{"1":"leaves wilt at once and the stem shrinks"},
"bi18:11":{"1":"Mature xylem vessels are dead and hollow."},
"bi18:e:1":{"2":"Gravity acting on the roots<small lang=\"ko\">뿌리에 작용하는 중력</small>"},
"bi18:e:5":{"2":"It opens all its stomata at noon<small lang=\"ko\">한낮에 기공을 모두 열어요</small>"},
"bi10:1":{"1":"larger and longer action potentials"},
"bi10:2":{"3":"it widens the gap at each synapse"},
"bi10:3":{"1":"collects on the bright side and stops cell elongation there"},
"bi10:9":{"1":"Larger action potentials in each axon"},
"bi10:e:1":{"1":"A gap between two bones<small lang=\"ko\">두 뼈 사이의 틈</small>"},
"bi10:e:3":{"1":"It gives us more time to think<small lang=\"ko\">생각할 시간을 더 줘서</small>"},
"bi10:e:4":{"2":"Stores sugar for the cell<small lang=\"ko\">세포가 쓸 당을 저장해요</small>"},
"bi24:2":{"1":"both become shorter"},
"bi24:3":{"1":"the impulse crosses the synapse faster"},
"bi24:4":{"1":"makes more transmitter so that the next signal is stronger"},
"bi24:6":{"1":"stop all action potentials in the next neurone"},
"bi24:7":{"3":"Myelin on the axon blocks the other direction"},
"bi11:4":{"1":"the fusion of two nuclei in the ovule"},
"bi11:5":{"1":"all offspring are identical and equally suited to the environment"},
"bi11:6":{"1":"mitochondria to power the tail"},
"bi11:8":{"2":"oxygen and glucose cannot diffuse from one to the other"},
"bi11:9":{"2":"thicken the lining of the uterus"},
"bi11:11":{"1":"sister chromatids only"},
"bi11:e:3":{"1":"Yes, they are all the same<small lang=\"ko\">네, 모두 똑같아요</small>"},
"bi11:e:5":{"2":"The lining of the uterus is lost<small lang=\"ko\">자궁 안쪽 벽이 떨어져 나와요</small>"},
"bi19:1":{"1":"Bright petals and a strong scent"},
"bi19:4":{"3":"It increases competition with the parent plant."},
"bi19:5":{"1":"water is lost through the seed coat"},
"bi19:8":{"1":"it always increases genetic variation"},
"bi19:10":{"1":"two male nuclei fuse with the egg cell nucleus"},
"bi19:e:4":{"1":"Light, soil and mineral salts<small lang=\"ko\">빛, 흙, 무기 염류</small>"},
"bi12:1":{"2":"The loop of Henle and bladder"},
"bi12:2":{"1":"a large volume of very dilute urine"},
"bi12:5":{"1":"larger in volume and more dilute"},
"bi12:6":{"2":"blood is filtered much faster"},
"bi12:9":{"2":"The collecting duct near the pelvis"},
"bi12:e:4":{"1":"More and less concentrated<small lang=\"ko\">양이 늘고 묽어져요</small>"},
"bi12:e:5":{"1":"Growing taller and heavier with age<small lang=\"ko\">나이가 들며 키와 몸무게가 느는 것</small>"},
"bi25:0":{"1":"increases a change away from the normal level"},
"bi25:2":{"1":"excess glucose","2":"stored fatty acids"},
"bi25:3":{"1":"urea does not diffuse out of the blood into the fluid"},
"bi25:4":{"1":"store glucose by making glycogen"},
"bi25:5":{"1":"produces far too much insulin"},
"bi25:6":{"3":"loop of Henle (salt)"},
"bi25:10":{"1":"ADH rises without limit, so the collecting duct reabsorbs far more water"},
"bi13:4":{"1":"group A or group B only"},
"bi13:e:3":{"1":"A type of cell division<small lang=\"ko\">세포 분열의 한 종류</small>"},
"bi20:1":{"1":"live in the same place at the same time"},
"bi20:9":{"1":"Organisms change because they need to survive."},
"bi20:e:0":{"1":"When they live far apart and never meet<small lang=\"ko\">멀리 떨어져 살아서 만나지 않을 때</small>"},
"bi20:e:3":{"1":"Osmosis between the two groups<small lang=\"ko\">두 집단 사이의 삼투</small>"},
"bi20:e:4":{"1":"The total weight of living things<small lang=\"ko\">생물의 전체 무게</small>"},
"bi21:0":{"1":"there is a significant difference"},
"bi21:3":{"1":"the probability that the null hypothesis is true is exactly 95%"},
"bi21:6":{"1":"the area is completely uniform in every direction"},
"bi21:9":{"2":"important to many people"},
"bi21:10":{"1":"the difference is certainly significant"},
"bi21:e:1":{"1":"To make sure the answer is what we want<small lang=\"ko\">답이 우리가 바라는 대로 나오게 하려고</small>"},
"bi21:e:3":{"1":"Accept the null hypothesis<small lang=\"ko\">귀무가설을 받아들여요</small>"},
"bi21:e:4":{"2":"There are only a few data points<small lang=\"ko\">자료의 개수가 적다</small>"},
"bi21:e:5":{"1":"Yes, because both of them rise together<small lang=\"ko\">네, 둘이 함께 늘었으니까요</small>"},
"bi14:0":{"1":"It cuts DNA at specific sites"},
"bi14:4":{"1":"its deoxyribose sugars are positively charged"},
"bi14:5":{"3":"An advertisement by a drug company"},
"bi14:6":{"2":"both the mother and the father"},
"bi14:8":{"1":"cut the plasmid at one specific site"},
"bi14:10":{"1":"RNA from a DNA template"},
"bi14:13":{"1":"they cut the DNA at specific places"},
"bi14:e:0":{"1":"Cuts DNA into short pieces<small lang=\"ko\">DNA를 짧게 잘라요</small>"},
"bi14:e:3":{"2":"Digestive amylase<small lang=\"ko\">소화 효소 아밀레이스</small>"},
"bi14:e:5":{"1":"An enzyme to cut a gene<small lang=\"ko\">유전자를 자르는 효소</small>"},
"bb1:2":{"2":"water is stored for the cell<small lang=\"ko\">세포가 쓸 물을 저장해요</small>"},
"bb6:1":{"1":"to make every result higher<small lang=\"ko\">모든 결과를 더 크게 하려고</small>"}};
const QNEW = {"e18:5": ["Incomes rise by 4% and sales of a snack rise by 1%. What type of good is the snack?", "소득이 4% 늘 때 판매가 1% 늘었다면?", ["A normal good and a necessity", "A normal good and a luxury", "An inferior good for most buyers", "A complement for other snacks"],
"YED = 1 ÷ 4 = 0.25예요. 0과 1 사이라 정상재이면서 필수재예요."],
"e4:8": ["Vaccination has a marginal private benefit of £30 and a marginal external benefit of £12. What is the marginal social benefit?", "예방접종의 사적 편익이 £30, 외부 편익이 £12면 사회적 편익은?", ["£42", "£18", "£30", "£360"],
"사회적 편익 = 사적 편익 + 외부 편익 = 30 + 12 = £42예요."],
"b7:12": ["A worker who packs boxes is also asked to label them. The new task is at the same level. This is…", "포장하던 직원에게 같은 수준의 라벨 붙이기도 맡겼어요. 이것은?", ["job enlargement", "job enrichment", "empowerment", "delegation"],
"같은 수준의 일을 옆으로 넓히는 것이 enlargement예요. 책임까지 커지면 enrichment예요."],
"c18:14": ["How many peaks are in the ¹³C NMR spectrum of butan-2-ol, CH₃CH(OH)CH₂CH₃?", "butan-2-ol의 ¹³C NMR 봉우리는 몇 개일까요?", ["4", "3", "2", "5"],
"탄소 네 개의 주변이 모두 달라요. propan-2-ol은 양쪽 CH₃이 같아서 2개예요."],
"bi6:13": ["The coding part of an mRNA has 456 bases, not counting the stop codon. How many amino acids does it code for?", "정지 코돈을 뺀 mRNA 염기가 456개면 아미노산은 몇 개일까요?", ["152", "456", "228", "1368"],
"염기 세 개가 아미노산 하나예요. 456 ÷ 3 = 152예요."],
"bi10:7": ["What does the “all-or-nothing” principle mean?", "‘전부 아니면 전무’는 무슨 뜻일까요?", ["Every stimulus above the threshold gives an action potential of the same size", "Every stimulus gives an action potential, but weak ones give a smaller one", "Only the strongest stimulus in a group can ever reach the brain", "All the neurones in a nerve must fire at exactly the same time"],
"역치를 넘으면 크기는 늘 같아요. 세기는 빈도로 알려요."],
"bi11:13": ["After ovulation, a fall in which hormone starts menstruation if there is no pregnancy?", "임신하지 않으면 어떤 호르몬이 줄어 월경이 시작될까요?", ["progesterone", "FSH", "LH", "testosterone"],
"황체가 없어지면 프로제스테론이 줄고 자궁 안쪽 벽이 떨어져 나와요."],
"bi9:12": ["At the pO₂ of the placenta, fetal haemoglobin is 70% saturated and maternal haemoglobin is 50% saturated. What does this show?", "같은 pO₂에서 태아 헤모글로빈 70%, 어머니 50%가 포화됐어요. 무엇을 보여 줄까요?", ["Fetal haemoglobin has a higher affinity for oxygen", "Fetal haemoglobin has a lower affinity for oxygen", "The mother’s blood contains no oxygen at the placenta", "The fetus makes its own oxygen in the placenta"],
"같은 pO₂에서 산소를 더 많이 붙잡으니 친화도가 높아요. 그래서 어머니에게서 태아로 산소가 넘어가요."],
"bi14:11": ["Why does a short DNA fragment move further than a long one in gel electrophoresis?", "짧은 DNA 조각이 더 멀리 가는 까닭은?", ["It passes through the gel more easily", "It has no phosphate groups at all", "It carries a strong positive charge", "It is pulled by the negative electrode"],
"젤은 그물과 같아서 작은 조각이 더 빨리 빠져나가요."],
"bi19:11": ["During germination, gibberellin leads to the production of amylase. What does the amylase do?", "발아할 때 만들어지는 아밀레이스는 무슨 일을 할까요?", ["Breaks down starch in the food store into maltose", "Builds starch in the food store from glucose", "Breaks down the seed coat so that light can enter", "Moves water from the soil into the embryo"],
"저장된 녹말을 작은 당으로 잘라 배가 호흡과 생장에 써요."],
"bi20:11": ["Two groups of frogs live in the same pond but breed in different months. What can this lead to?", "같은 연못에 살지만 번식하는 달이 다른 두 개구리 집단은?", ["Sympatric speciation", "Allopatric speciation", "A genetic bottleneck", "Convergent evolution"],
"사는 곳은 같고 번식 시기만 갈렸으니 sympatric이에요. 산이나 바다로 갈리면 allopatric이에요."],
"bi4:12": ["Potato cylinders gain mass in 0.2 mol dm⁻³ sucrose and lose mass in 0.4 mol dm⁻³. The mass does not change in a solution of about…", "감자가 0.2에서는 무거워지고 0.4에서는 가벼워졌어요. 무게가 안 변하는 농도는 대략?", ["0.3 mol dm⁻³", "0.1 mol dm⁻³", "0.6 mol dm⁻³", "0.8 mol dm⁻³"],
"늘어나는 곳과 줄어드는 곳의 사이예요. 그 농도에서 안과 밖의 수분 퍼텐셜이 같아요."],
"c8:8": ["For rate = k[A]²[B], [A] is halved and [B] is doubled. What happens to the rate?", "rate = k[A]²[B]에서 [A]는 반, [B]는 두 배가 되면?", ["It is halved", "It is doubled", "It stays the same", "It falls to a quarter"],
"(½)² × 2 = ½이라 반이 돼요."],
"b29:12": ["A firm fills a manager’s post with a supervisor from the same shop. What must it usually do next?", "같은 매장의 주임을 매니저로 올렸어요. 그다음 보통 해야 할 일은?", ["Fill the supervisor’s old job", "Close the whole department", "Pay an external agency’s fee", "Write a new mission statement"],
"내부에서 뽑으면 그 사람의 원래 자리가 비어요. 내부 채용의 숨은 비용이에요."]};

;
/* 과제 하는 법. WGD[이름]: {t 제목, en, s 과목, i 한 줄 소개, L: [{h 제목, p 문단들, r 표의 줄 [[왼쪽, 오른쪽]], e 영어 문장 [[영어, 뜻]], u 이어서 볼 단원, no 하면 안 되는 것}]}
   공식 안내에 있는 것과 이 앱의 제안을 나눠 적는다. 예시로 든 사업, 글, 지은이는 모두 지어낸 것이다
   WCK[과제]: 내기 전 확인표. etc는 직접 적은 과제에 쓴다 */
const WGD = {
  project: { t: '창업 프로젝트 하는 법', en: 'Start-up project', s: 'biz', i: '아이디어를 고르는 것부터 15분 발표까지 순서대로 있어요.', L: [
    { h: '무엇을 내는 과제일까', p: ['2025년 9월 NCUK 안내에는 이렇게 나와 있어요. <b>세 명이 한 조</b>로 새롭고 지속 가능한 제품이나 서비스를 생각하고, <b>PowerPoint</b>를 만들어 친구들과 선생님 앞에서 <b>15분</b> 동안 발표해요. 학습 성과 1~4(기업가정신, 기업 환경과 전략, 마케팅, 재무)를 봐요.', '슬라이드 수, 질문 시간이 15분에 들어가는지, 따로 내는 글이 있는지는 안내에 없어요. <b>시작하기 전에 선생님께 물어보세요.</b> 아래의 나누는 법과 숫자는 이 앱의 제안이에요.'] },
    { h: '아이디어는 불편함에서 찾기', p: ['“무엇을 팔까?”로 시작하면 막혀요. <b>“누가 무엇 때문에 불편할까?”</b>로 시작하세요. 셋이 각자 이번 주에 겪은 불편함을 다섯 개씩 적고, 아래 네 질문에 1~5점을 매겨 가장 높은 것을 고르면 싸우지 않고 정할 수 있어요.'],
      r: [['문제가 진짜일까', '우리 말고도 불편해하는 사람이 있나요?'], ['새로울까', '지금 있는 방법보다 무엇이 나은가요?'], ['오래갈 수 있을까', '쓰레기나 에너지를 줄이거나, 사람들에게 도움이 되나요?'], ['계산할 수 있을까', '비용과 가격을 어림할 수 있나요?']] },
    { h: '예시: 교재 빌려주기', p: ['아래 설명에서는 이 아이디어를 예로 들어요. 한 학기만 쓰는 교재를 사기에는 비싸요. 다 쓴 교재를 모아 £5에 빌려주고, 학기가 끝나면 돌려받아요. 책을 여러 번 쓰니 자원도 아껴요.', '구조만 보고, 아이디어는 꼭 너희 조의 것으로 만드세요.'], u: ['b33', 'b32'] },
    { h: '사업 계획에 넣을 것', p: ['여섯 칸을 채우면 빠지는 것이 거의 없어요. 칸마다 수업에서 배운 <b>이론 이름을 하나씩</b> 붙이는 게 중요해요. 이론이 없으면 그냥 소개가 돼요.'],
      r: [['문제와 해결', '누가 왜 불편하고, 우리는 어떻게 푸나. 무엇이 새로운가'], ['기업 환경', 'SWOT이나 PESTEL. 항목마다 “그래서 우리는…”까지'], ['손님과 시장', '누구에게 파나(segment), 설문 결과, 경쟁사 두세 곳과 다른 점'], ['마케팅', '4P: 제품, 가격, 유통, 촉진. 서로 어울리는지'], ['돈', '처음 드는 돈, 고정비와 변동비, 가격, 손익분기점'], ['지속 가능성과 위험', '환경과 사회에 주는 영향, 가장 큰 위험 두 개와 대책']], u: ['b14', 'b17', 'b18', 'b19', 'b20', 'b21'] },
    { h: '설문은 짧게, 진짜로', p: ['질문은 다섯 개, 사람은 스무 명쯤이면 발표에 쓸 말이 생겨요. “살 것 같아요?”는 다들 “네”라고 해요. <b>“지난 학기에 교재에 얼마를 썼어요?”</b>처럼 이미 한 일을 물어보세요.', '결과가 예상과 다르면 더 좋아요. 그래서 무엇을 바꿨는지 말하면 조사를 제대로 했다는 증거가 돼요. 안 한 설문을 한 것처럼 숫자를 지어내면 안 돼요.'] },
    { h: '손익분기점 한 장', p: ['교재 빌려주기의 고정비가 £300(누리집, 홍보), 책 한 권을 빌려줄 때마다 드는 돈이 £2, 가격이 £5라면', '손익분기점 = 300 ÷ (5 − 2) = <b>100권</b>이에요. 여기서 멈추지 말고 “한 학년이 200명이니 절반이 한 권씩 빌리면 돼요. 할 수 있어 보이지만 첫 학기에는 빠듯해요”처럼 <b>뜻</b>을 말하세요.'], u: ['b21'] },
    { h: '15분을 셋이 나누기', p: ['한 사람이 5분씩 맡으면 공평해요. 이렇게 나눌 수 있어요.'],
      r: [['첫째 사람 5분', '문제와 손님의 이야기 2분, 제품과 새로운 점 2분, 마지막 정리 1분'], ['둘째 사람 5분', '기업 환경과 시장 조사 3분, 마케팅 2분'], ['셋째 사람 5분', '비용과 손익분기점 3분, 지속 가능성과 위험 2분']] },
    { h: '슬라이드는 한 장에 한 가지', p: ['10장쯤이면 한 장에 1분 반이에요. 제목을 “가격”이 아니라 <b>“£5면 새 책의 10분의 1이에요”</b>처럼 결론으로 쓰면 듣는 사람이 바로 알아들어요.', '글은 짧게, 그림과 그래프는 크게. 가져온 숫자와 사진에는 작은 글씨로 출처를 쓰세요.'] },
    { h: '발표에서 쓸 문장', p: ['통째로 외우지 말고 너희 내용으로 바꿔 쓰세요.'],
      e: [['Many first-year students buy textbooks that they use for only one semester.', '문제로 시작하기'], ['We asked 24 students, and 18 of them said that they would rent a book for £5.', '설문 결과. 18/24 = 75%'], ['Unlike online shops, we deliver on campus on the same day.', '경쟁사와 다른 점'], ['We need 100 rentals to break even.', '손익분기점'], ['The main risk is that books may be damaged, so we will ask for a small deposit.', '위험과 대책을 함께'], ['Now Minji will explain our costs.', '다음 사람에게 넘기기']] },
    { h: '질문에 답할 준비', p: ['셋이 돌아가며 심술궂은 손님이 되어 물어보세요. 자주 나올 만한 질문은 이거예요. “왜 이 가격인가요?”, “큰 회사가 따라 하면요?”, “100명이 안 오면요?”, “정말 친환경인가요?”', '모르면 지어내지 말고 <i lang="en">That is a good point. We have not tested that yet, but we would start by…</i>라고 답하세요.'] },
    { h: '성찰 일지에 쓸 메모', p: ['모일 때마다 세 줄만 적어 두세요. <b>무엇을 정했나, 무엇이 뜻대로 안 됐나, 다음에는 어떻게 할까.</b> 성찰 일지를 쓸 때 가장 좋은 재료예요.'], u: ['b35'],
      no: ['셋이 따로 만들어 마지막 날 붙이기. 말투와 숫자가 서로 안 맞아요.', '슬라이드를 그대로 읽기.', '이론 이름 없이 아이디어 자랑만 하기.', '15분을 넘기기. 적어도 두 번은 시간을 재고 연습하세요.'] }
  ] },
  eapess: { t: '읽고 쓰기 에세이 쓰는 법', en: 'Reading-into-Writing', s: 'etc', i: '글 여러 편을 읽고, 그 내용을 엮어서 한 편의 에세이로 쓰는 과제예요.', L: [
    { h: '내 생각만 쓰는 글이 아니에요', p: ['이 과제는 읽기와 쓰기를 함께 봐요. <b>받은 글을 제대로 이해했는지, 그 내용을 엮어서 내 주장을 뒷받침하는지</b>가 중요해요. 글을 인용하지 않으면 아무리 잘 써도 점수를 잃어요.', '글이 몇 편인지, 몇 단어인지, 읽은 내용을 표로 따로 내는지는 센터에서 받은 안내를 먼저 보세요. 아래의 나누는 법은 이 앱의 제안이에요.'] },
    { h: '한 편을 세 줄로 줄이기', p: ['처음에는 사전을 덮고 끝까지 읽으며 <b>무슨 말을 하고 싶은 글인지</b>만 잡으세요. 두 번째에 단어를 찾고, 글을 덮은 다음 <b>내 말로 세 줄</b>을 적어요. 글을 보면서 적으면 문장을 베끼게 돼요.'],
      r: [['첫째 줄', '지은이의 주장'], ['둘째 줄', '가장 센 근거 하나(숫자나 예)'], ['셋째 줄', '약한 점이나 내 질문']] },
    { h: '표로 만나게 하기', p: ['글끼리 비교해야 엮을 수 있어요. 왼쪽에 논점, 오른쪽에 글마다 뭐라고 하는지 적어요. 아래는 “도시에서 차를 줄이려면”이라는 주제로 지어낸 예예요.'],
      r: [['차에 요금을 물리면?', 'Khan(2021): 길이 덜 막힌다. Lopez(2022): 버스가 좋을 때만 효과가 있다. Smith(2020): 형편이 어려운 사람에게 부담이 크다'], ['버스를 늘리면?', 'Khan: 말하지 않음. Lopez: 가장 중요하다. Smith: 찬성하지만 돈이 많이 든다']] },
    { h: '1,000~1,200단어로 쓴다면', p: ['다른 NCUK 센터에서 쓰는 분량에 맞춘 예예요. IEN의 분량이 다르면 같은 비율로 줄이거나 늘리세요.'],
      r: [['서론 약 150', '주제가 왜 중요한지, 내 답 한 문장, 다룰 순서'], ['본문 셋, 하나에 약 280', '문단마다 논점 하나. 글 두 편 이상을 만나게 하기'], ['결론 약 130', '질문에 대한 답, 어떤 조건에서 그런지. 새로운 이야기는 넣지 않기']] },
    { h: '본문 한 문단 만들기', p: ['네 문장 뼈대로 시작해서 살을 붙이세요.'],
      e: [['Charging drivers can reduce traffic in city centres.', '① 이 문단의 논점. 내 말로'], ['Khan (2021) reports that traffic fell after a charge was introduced.', '② 첫 번째 글'], ['However, Lopez (2022) argues that this only works when buses are frequent and cheap.', '③ 두 번째 글과 만나게 하기'], ['This suggests that a charge should be combined with better public transport.', '④ 그래서 내 생각']] },
    { h: '글을 엮는 문장', p: ['지은이의 이름과 동사를 바꿔 끼우면 돼요. says만 쓰지 말고 뜻에 맞게 골라요. <b>argue</b> 주장하다, <b>report</b> 조사 결과를 알리다, <b>suggest</b> 조심스럽게 말하다, <b>warn</b> 경고하다.'],
      e: [['Both Khan (2021) and Lopez (2022) agree that…', '두 글이 같은 말을 할 때'], ['While Khan (2021) focuses on traffic, Smith (2020) is more concerned about fairness.', '보는 곳이 다를 때'], ['Smith (2020) challenges this view by pointing out that…', '서로 다른 말을 할 때'], ['Taken together, these texts suggest that…', '모아서 정리할 때']], u: [],
      no: ['한 문단에 글 하나씩 요약만 하기. 엮은 것이 아니라 늘어놓은 거예요.', '글에서 단어 몇 개만 바꿔 쓰기. 표절로 볼 수 있어요.', '인용만 이어 붙이고 내 문장이 없는 문단.', '결론에서 처음 나오는 이야기.'] }
  ] },
  eaptalk: { t: '영어 발표하는 법', en: 'Listening-into-Speaking', s: 'etc', i: '듣고 메모하는 것부터 질문에 답하는 것까지 있어요.', L: [
    { h: '먼저 확인할 것', p: ['이 과제의 이름은 듣고 말하기(Listening-into-Speaking)예요. 듣기와 말하기를 함께 보는 과제라 <b>들은 내용을 발표에 써야</b> 할 가능성이 커요. 어떤 자료를 듣는지, 몇 분인지, 슬라이드를 쓰는지, 질문을 받는지 선생님께 꼭 물어보세요. 다른 NCUK 센터에서는 10분 발표예요.', '아래의 나누는 법은 10분에 맞춘 이 앱의 제안이에요.'] },
    { h: '두 번 나눠 듣기', p: ['첫 번째에는 받아쓰지 말고 <b>큰 줄기</b>만 들어요. 두 번째에 아래 네 가지를 적어요. 다 적으려고 하면 오히려 놓쳐요.'],
      r: [['누가', '말하는 사람의 이름과 하는 일. 출처를 밝힐 때 필요해요'], ['주장', '한 문장으로'], ['근거', '숫자나 예 두세 개'], ['신호가 되는 말', 'however, the main reason is, for example 뒤에 중요한 말이 나와요']] },
    { h: '10분 나누기', p: ['요점은 세 개면 충분해요. 다섯 개를 넣으면 다 얕아져요.'],
      r: [['시작 1분', '질문이나 짧은 이야기, 주제, 오늘의 순서'], ['요점 셋, 하나에 2분 30초', '주장, 들은 자료, 내 생각이나 예'], ['마무리 1분 30초', '세 요점을 한 문장씩, 마지막 한마디']] },
    { h: '길을 알려 주는 문장', p: ['듣는 사람은 앞으로 돌아갈 수 없어요. 지금 어디쯤인지 자주 알려 주면 영어가 완벽하지 않아도 잘 전해져요.'],
      e: [['Today I will talk about three reasons why…', '시작'], ['Let me begin with…', '첫 번째 요점으로'], ['According to Dr Khan in the lecture, …', '들은 자료의 출처를 말로 밝히기'], ['This leads to my second point.', '다음으로 넘어가기'], ['What does this mean in practice?', '내 생각으로 넘어가기'], ['To sum up, …', '마무리'], ['Thank you for listening. I am happy to take questions.', '끝']] },
    { h: '대본 말고 카드', p: ['대본을 외우면 한 단어를 잊었을 때 다 멈춰요. 카드 한 장에 <b>핵심 단어 다섯 개</b>만 적고, 문장은 그 자리에서 만드세요. 첫 문장과 마지막 문장만 외우면 떨려도 시작할 수 있어요.', '슬라이드에는 단어와 그림만. 문장을 써 두면 읽게 되고, 듣는 사람도 읽느라 안 들어요.'] },
    { h: '세 번 연습하기', p: ['1번: 혼자 말하고 시간을 재요. 처음에는 짧거나 길어요. 2번: 휴대폰으로 녹음해서 들어요. 빨라지는 곳과 “um”이 많은 곳을 찾아요. 3번: 친구 앞에서 하고 질문을 두 개 받아요.', '10분이면 보통 1,200단어쯤이에요. 조금 천천히 말해야 잘 들려요. 요점이 바뀔 때 2초 쉬세요. 생각보다 자연스러워요.'] },
    { h: '질문을 못 알아들었을 때', p: ['다시 물어보는 건 실수가 아니에요. 아래 문장만 알아 두면 돼요.'],
      e: [['Sorry, could you repeat the question, please?', '다시 듣기'], ['Do you mean…?', '맞게 이해했는지 확인하기'], ['That is an interesting question. I think…', '생각할 시간 벌기'], ['I am not sure, but the lecture suggested that…', '잘 모를 때']], u: [],
      no: ['화면이나 종이를 보며 읽기.', '들은 자료를 한 번도 말하지 않기.', '시간이 모자라서 마무리를 못 하기. 시간이 없으면 세 번째 요점을 줄이세요.'] }
  ] },
  cite: { t: '출처 쓰는 법', en: 'Harvard referencing', s: 'etc', i: '보고서와 에세이에서 남의 생각과 숫자를 쓸 때 지키는 방법이에요. 모든 과목에 써요.', L: [
    { h: '언제 써야 할까', p: ['<b>남의 생각, 숫자, 그림, 문장을 쓰면</b> 언제나 써요. 자기 말로 바꿔 써도 써야 해요. 누구나 아는 사실(물은 100 °C에서 끓는다)이나 내 실험 결과에는 안 써도 돼요. 헷갈리면 쓰는 쪽이 안전해요.', '화학 보고서는 NCUK 안내에 <b>하버드 방식</b>이라고 나와 있어요. 다른 과목도 하버드인지는 과제 안내에서 확인하세요. 하버드 방식도 학교마다 점이나 괄호가 조금씩 달라요. <b>센터에서 준 예시가 있으면 그 모양을 따르세요.</b>'] },
    { h: '글 안에 쓰기', p: ['지은이의 성과 연도를 써요. 아래의 지은이와 자료는 모두 지어낸 거예요. 모양만 보세요.'],
      r: [['문장 끝에', '<span lang="en">Bus fares affect how people travel (Smith, 2020).</span>'], ['문장 안에', '<span lang="en">Smith (2020) argues that bus fares affect how people travel.</span>'], ['지은이가 둘', '<span lang="en">(Smith and Lee, 2021)</span>'], ['지은이가 여럿', '<span lang="en">(Smith et al., 2022)</span> 몇 명부터인지는 센터 기준을 보세요'], ['기관이 낸 것', '<span lang="en">(World Bank, 2024)</span>'], ['그대로 옮길 때', '따옴표와 쪽수: <span lang="en">‘fares matter’ (Smith, 2020, p. 12)</span>']] },
    { h: '마지막에 목록 쓰기', p: ['제목은 Reference list예요. 글 안에 나온 자료만, 지은이의 <b>성을 알파벳 순서로</b> 적어요. 기울인 글씨가 어디인지도 보세요.'],
      r: [['책', '<span lang="en">Smith, J. (2020) <i>Moving cities</i>. 2nd edn. London: Example Press.</span>'], ['학술지 글', '<span lang="en">Smith, J. and Lee, K. (2021) ‘Bus fares and travel’, <i>Journal of Example Studies</i>, 12(3), pp. 45–60.</span>'], ['누리집', '<span lang="en">Example Agency (2024) <i>Travel in cities</i>. Available at: https://www.example.com/travel (Accessed: 5 January 2027).</span>'], ['연도가 없으면', '<span lang="en">Example Agency (no date) …</span>']] },
    { h: '자기 말로 바꿔 쓰기', p: ['지어낸 원래 문장: <i lang="en">Higher bus fares discourage low-income passengers from using public transport.</i>'],
      r: [['나쁜 예', '<span lang="en">Higher bus prices discourage low-income people from using public transport.</span> 단어만 몇 개 바꿨고 출처도 없어요. 표절이에요'], ['좋은 예', '<span lang="en">When buses cost more, people who earn less often stop using them (Smith, 2020).</span> 순서와 표현이 내 것이고 출처가 있어요']] },
    { h: '바꿔 쓰는 네 걸음', p: ['① 원래 글을 읽고 덮어요. ② 친구에게 말하듯 한국어로 한 문장을 말해 봐요. ③ 그것을 쉬운 영어로 써요. ④ 원래 글과 견주어 뜻이 같은지, 세 단어 넘게 똑같은 곳이 있는지 봐요. 전문 용어는 그대로 써도 돼요.'] },
    { h: '찾을 때 바로 적어 두기', p: ['나중에 다시 찾는 게 제일 힘들어요. 자료를 열 때마다 <b>지은이, 연도, 제목, 펴낸 곳이나 주소, 본 날짜, 쪽수</b>를 메모장에 적으세요. 1분이면 돼요.', '믿을 만한 자료는 교과서, 학술지, 정부와 국제기구의 통계예요. 위키백과는 시작점으로만 쓰고, 아래쪽에 있는 원래 자료를 읽으세요.'],
      no: ['글 안에는 있는데 목록에 없거나, 목록에는 있는데 글 안에 없는 자료. 하나씩 짝을 맞춰 보세요.', '구글 이미지를 출처로 쓰기. 그 그림이 실린 원래 누리집을 써야 해요.', 'AI가 알려 준 자료를 확인하지 않고 쓰기. 없는 책이나 논문을 지어낼 때가 있어요. 직접 열어 본 자료만 쓰세요.', '주소만 붙여 넣기. 지은이와 제목, 본 날짜도 있어야 해요.'] }
  ] }
};
const WCK = {
  report: ['1,350~1,650단어 안에 들어요', '경제 이론을 두 개 넘게 이름을 대고 썼어요', '문단마다 사례의 숫자나 사실이 있어요', '그래프를 넣었다면 이름표를 달고 본문에서 설명했어요', '한계나 반대쪽도 다뤘어요', '무엇을 왜 추천하는지 썼어요', '글 안의 출처와 참고문헌 목록이 하나씩 짝이 맞아요', '채점 기준표를 다시 읽고 빠진 것이 없는지 봤어요'],
  project: ['셋이 함께 처음부터 끝까지 두 번 넘게 연습했어요', '15분 안에 끝나요', '세 사람이 비슷한 시간을 말해요', '무엇이 새롭고 왜 지속 가능한지 말해요', '이론 이름이 네 개 넘게 나와요', '손익분기점을 계산하고 뜻을 설명해요', '숫자와 사진에 출처가 있어요', '발표하는 컴퓨터에서 파일이 열리는지 봤어요'],
  journal: ['성찰이 아홉 개예요', '하나하나가 350~400단어예요', '성찰마다 맞는 학습 성과(LO)를 적었어요', '있었던 일은 짧고, 배운 점이 길어요', '성찰마다 이론 이름이 하나 넘게 있어요', '다음에 무엇을 할지 구체적으로 썼어요', '모두 내가 진짜로 겪은 일이에요'],
  chemlab: ['800~1,000단어 안에 들어요', '위험 요소와 막는 방법을 썼어요', '표와 그래프에 제목과 단위가 있어요', '계산 과정을 하나 넘게 보여 줬어요', '논의에서 오차의 원인과 개선을 구체적으로 썼어요', '하버드 방식의 출처와 목록이 짝이 맞아요', '채점 기준표를 다시 읽었어요'],
  biorep: ['1,550~1,900단어 안에 들어요. 표 제목, 그래프 이름, 계산, 참고문헌은 빼고 세요', '탐구 질문과 가설이 서론에 있어요', '바꾼 것, 잰 것, 똑같이 둔 것을 나눠 썼어요', '표와 그래프에 제목과 단위가 있어요', '통계 결과의 뜻을 말로 설명했어요', '한계와 개선을 구체적으로 썼어요', '글 안의 출처와 참고문헌 목록이 짝이 맞아요', '채점 기준표를 다시 읽었어요'],
  eapess: ['안내에 나온 단어 수를 지켰어요', '받은 글을 모두 썼어요', '본문 문단마다 글 두 편이 만나요', '문단마다 내 생각이 한 문장 넘게 있어요', '원래 글과 똑같은 문장이 없어요', '글 안의 출처와 참고문헌 목록이 짝이 맞아요', '소리 내어 읽으며 문법을 고쳤어요'],
  eaptalk: ['시간을 재고 세 번 연습했어요', '정해진 시간 안에 끝나요', '들은 자료를 말로 밝혔어요', '대본 없이 핵심 단어만 보고 말할 수 있어요', '첫 문장과 마지막 문장은 외웠어요', '질문을 다시 물어보는 문장을 알아요'],
  etc: ['안내에 나온 것을 모두 했어요', '분량이나 단어 수를 지켰어요', '남의 자료에 출처를 적었어요', '맞춤법과 숫자를 다시 봤어요', '내는 방법과 시각을 확인했어요']
};

;
/* Integrated Maths 1학기 추가 단원:
   m18 부분분수와 미정계수법 (Partial fractions & undetermined coefficients)
   m19 속도와 가속도 (Velocity and acceleration)
   기존 단원 ID(m1~m17)와 학습 기록을 건드리지 않고 1학기에 자연스럽게 끼워 넣는다. */
{
const F = (a, b) => `<span class="fr"><i>${a}</i><i>${b}</i></span>`;
const n = (x, d = 2) => String(+(+x).toFixed(d)).replace('-', '−');
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[R(0, a.length - 1)];
const poly = (c, v = 'x') => {
  const N = c.length - 1, S = ['', '', '²', '³', '⁴'];
  let o = '';
  c.forEach((k, i) => {
    const p = N - i;
    if (!k) return;
    const a = Math.abs(k);
    const t = (a === 1 && p ? '' : n(a, 3)) + (p ? v + S[p] : '');
    o += o ? (k < 0 ? ' − ' : ' + ') + t : (k < 0 ? '−' : '') + t;
  });
  return o || '0';
};
const br = r => r === 0 ? 'x' : `(x ${r > 0 ? '−' : '+'} ${Math.abs(r)})`;
const lin = r => r === 0 ? 'x' : `x ${r > 0 ? '−' : '+'} ${Math.abs(r)}`;
const J = t => (typeof hvJ === 'function' ? hvJ(t) : t);
const Y = (q, ko, ...p) => ({
  q, ko,
  parts: p.map(([pq, pko, a, how, tol]) => ({ q: pq, ko: J(pko), a, how: J(how), ...(tol ? { tol } : {}) }))
});
const insertAfter = (afterId, unit) => {
  const i = UNITS.findIndex(u => u.id === afterId);
  if (i >= 0) UNITS.splice(i + 1, 0, unit);
  else UNITS.push(unit);
};

/* ---------- 1. 단원 등록 (UNITS) ---------- */
insertAfter('m4', {
  id: 'm18', s: 'math', sem: 1, paper: 0,
  t: '부분분수와 미정계수법', en: 'Partial fractions & undetermined coefficients', graph: 'pfSplit',
  body: [
    '<b>미정계수법(method of undetermined coefficients)</b>은 항등식(≡)에서 아직 모르는 계수 A, B, C를 <b>수치 대입법</b>이나 <b>계수 비교법</b>으로 구하는 방법이에요.',
    '<b>부분분수(partial fractions)</b>는 분모가 곱으로 된 분수식을 간단한 분수들의 합으로 떼어 놓는 기술이에요. 중근 (x − a)²이 있으면 <b>(x − a)와 (x − a)² 항을 둘 다</b> 써야 해요.',
    '분자의 차수가 분모의 차수보다 크거나 같으면(<b>가분수식</b>) 먼저 <b>다항식 긴 나눗셈</b>으로 몫을 꺼낸 뒤, 남은 진분수식만 부분분수로 나눠요.'
  ],
  terms: [
    ['partial fractions', '부분분수'],
    ['method of undetermined coefficients', '미정계수법'],
    ['identity', '항등식 (≡)'],
    ['equating coefficients', '계수 비교법'],
    ['substitution method', '수치 대입법'],
    ['repeated linear factor', '중근인 일차인수 (x − a)²'],
    ['proper algebraic fraction', '진분수식 (분자 차수 < 분모 차수)'],
    ['improper algebraic fraction', '가분수식 (분자 차수 ≥ 분모 차수)']
  ],
  sent: 'Multiply through by the denominator, then substitute convenient values of x or equate coefficients.',
  gen: ['imUcPoly', 'imPf2', 'imPfRep', 'imPfImp'],
  hard: ['imPfRep', 'imPfImp'],
  q: [
    [
      `Which is the correct partial fraction form for ${F('3x + 2', '(x − 1)(x + 2)²')}?`,
      `${F('3x + 2', '(x − 1)(x + 2)²')}의 알맞은 부분분수 꼴은?`,
      [
        `${F('A', 'x − 1')} + ${F('B', 'x + 2')} + ${F('C', '(x + 2)²')}`,
        `${F('A', 'x − 1')} + ${F('B', '(x + 2)²')}`,
        `${F('A', 'x − 1')} + ${F('Bx + C', 'x + 2')}`,
        `${F('A', 'x − 1')} + ${F('B', 'x + 2')}`
      ],
      '중근 (x + 2)²이 있으면 1제곱 분모 (x + 2)와 2제곱 분모 (x + 2)²을 둘 다 써야 해요.'
    ],
    [
      `What should you do FIRST to write ${F('x² + 4x + 5', '(x + 1)(x + 2)')} in partial fractions?`,
      `${F('x² + 4x + 5', '(x + 1)(x + 2)')}을 부분분수로 바꿀 때 가장 먼저 할 일은?`,
      [
        'Divide the numerator by the denominator (it is improper)',
        'Set it equal to A/(x + 1) + B/(x + 2) directly',
        'Differentiate the numerator and denominator',
        'Substitute x = 0 immediately'
      ],
      '분자와 분모가 둘 다 이차식(가분수식)이라 먼저 긴 나눗셈으로 몫 1을 꺼내야 해요.'
    ],
    [
      'If 2x² + 5x − 3 ≡ A(x + 1)² + B(x + 1) + C for all x, what is A?',
      '모든 x에 대해 2x² + 5x − 3 ≡ A(x + 1)² + B(x + 1) + C일 때 A는?',
      ['2', '5', '−3', '1'],
      '양변의 x² 계수를 비교(equating coefficients)하면 바로 A = 2예요.'
    ],
    [
      `In 5x + 1 ≡ A(x + 2) + B(x − 1), which value of x removes B immediately?`,
      '5x + 1 ≡ A(x + 2) + B(x − 1)에서 B를 바로 없애는 x 값은?',
      ['x = 1', 'x = −2', 'x = 0', 'x = −1'],
      'x = 1을 넣으면 (x − 1) = 0이 되어 B 항이 사라지고 6 = 3A, A = 2가 바로 나와요.'
    ],
    [
      `After finding A = 2 and B = 3 for ${F('5x + 1', '(x − 1)(x + 2)')}, how should you leave the final answer?`,
      `A = 2, B = 3을 구한 뒤 최종 답은 어떻게 남겨야 할까요?`,
      [
        `${F('2', 'x − 1')} + ${F('3', 'x + 2')}`,
        `${F('5x + 1', '(x − 1)(x + 2)')}`,
        'A = 2, B = 3 only',
        `${F('5', '(x − 1)(x + 2)')}`
      ],
      '부분분수는 떼어 놓은 식 자체가 답이에요. 다시 통분해서 합치지 마세요.'
    ]
  ]
});

insertAfter('m12', {
  id: 'm19', s: 'math', sem: 1, paper: 0,
  t: '속도와 가속도', en: 'Velocity and acceleration', graph: 'kinVA',
  body: [
    '시간 t에 따른 변위 s(t)를 미분하면 <b>속도 v = ds/dt</b>, 속도를 한 번 더 미분하면 <b>가속도 a = dv/dt = d²s/dt²</b>예요.',
    '반대로 가속도를 적분하면 속도(v = ∫ a dt), 속도를 적분하면 변위(s = ∫ v dt)가 돼요. 이때 꼭 <b>적분상수 + C</b>를 붙이고 초기 조건(t = 0)으로 C를 구해요.',
    '<b>순간 정지(instantaneously at rest)</b>는 v = 0, <b>최대·최소 속도</b>는 a = dv/dt = 0이에요. <b>이동 거리(distance travelled)</b>는 v = 0인 순간을 기준으로 구간을 나눠 각각 절댓값을 더해요.'
  ],
  terms: [
    ['displacement', '변위 (s, 방향이 있는 위치 변화)'],
    ['velocity', '속도 (v = ds/dt, 방향이 있는 빠르기)'],
    ['acceleration', '가속도 (a = dv/dt = d²s/dt²)'],
    ['speed', '속력 (|v|, 방향 없는 크기)'],
    ['instantaneously at rest', '순간 정지 상태 (v = 0)'],
    ['initial velocity', '처음 속도 (t = 0일 때의 v)'],
    ['distance travelled', '실제 이동 거리'],
    ['deceleration', '감속 (속도와 반대 방향의 가속도)']
  ],
  sent: 'The particle is instantaneously at rest when v = ds/dt = 0.',
  gen: ['imKinDiff', 'imKinInt', 'imKinDist', 'imKinMaxV'],
  hard: ['imKinInt', 'imKinDist'],
  q: [
    [
      'A particle has displacement s = t³ − 6t² + 5t. What condition finds when it is instantaneously at rest?',
      '변위가 s = t³ − 6t² + 5t일 때, 순간 정지하는 시각을 찾는 조건은?',
      ['v = ds/dt = 0', 's = 0', 'a = dv/dt = 0', 't = 0'],
      '순간 정지(instantaneously at rest)는 속도가 0인 순간이므로 v = ds/dt = 0을 풀어야 해요.'
    ],
    [
      'To find the time when the velocity v(t) of a particle is at its maximum, which equation do you solve?',
      '속도 v(t)가 최대가 되는 시각을 찾으려면 어떤 식을 풀어야 할까요?',
      ['a = dv/dt = 0', 'v = 0', 's = 0', '∫ v dt = 0'],
      '속도의 최댓값·최솟값은 속도의 변화율인 가속도 a = dv/dt = 0일 때 나와요.'
    ],
    [
      'A particle starts from rest at the origin O. What are its initial values at t = 0?',
      '물체가 원점 O에서 정지 상태로 출발했다면 t = 0일 때의 값은?',
      ['s = 0 and v = 0', 's = 0 and a = 0', 'v = 0 and a = 0', 's = 1 and v = 0'],
      '"starts from rest"는 v(0) = 0, "at the origin O"는 s(0) = 0이라는 뜻이에요.'
    ],
    [
      'A particle moves with v = 2t − 4 from t = 0 to t = 3. Why is the total distance NOT equal to ∫₀³ v dt?',
      'v = 2t − 4로 t = 0부터 t = 3까지 움직일 때, 이동 거리가 ∫₀³ v dt와 다른 까닭은?',
      [
        'The particle reverses direction at t = 2 where v = 0',
        'Acceleration is not constant',
        'Velocity is always positive',
        'Integration cannot find distance'
      ],
      't = 2에서 v = 0이 되어 방향이 바뀌어요. 0~2초와 2~3초로 나눠서 각각의 거리를 더해야 해요.'
    ],
    [
      'If a = 6t − 2 and v = 5 when t = 0, what is v(t)?',
      'a = 6t − 2이고 t = 0일 때 v = 5라면 v(t)는?',
      ['3t² − 2t + 5', '3t² − 2t', '6t² − 2t + 5', '6'],
      'v = ∫ (6t − 2) dt = 3t² − 2t + C. t = 0일 때 v = 5이므로 C = 5예요.'
    ]
  ]
});

/* ---------- 2. 단원 설명 (LESSONS) ---------- */
LESSONS.m18 = {
  secs: [
    ['미정계수법: 계수 비교법과 수치 대입법', [
      '<b>항등식(identity, ≡)</b>은 어떤 x를 넣어도 양변이 항상 같은 식이에요. 아직 모르는 계수 A, B, C를 정하는 방법이 <b>미정계수법(method of undetermined coefficients)</b>이에요.',
      '도구는 딱 두 가지예요. ① <b>수치 대입법(substitution)</b>: 괄호가 0이 되는 x 값을 넣어 한 문자를 바로 구해요. ② <b>계수 비교법(equating coefficients)</b>: 양변의 x², x, 상수항의 계수를 각각 같게 놓아요.',
      '실전에서는 둘을 섞어 쓰면 가장 빨라요. 먼저 수치 대입법으로 쉽게 구할 수 있는 문자를 찾고, 남은 문자는 최고차항(x²) 계수 비교로 마무리하세요.'
    ]],
    ['서로 다른 일차인수 (2개·3개)', [
      `${F('px + q', '(x − a)(x − b)')} ≡ ${F('A', 'x − a')} + ${F('B', 'x − b')}처럼 분모가 서로 다른 일차식의 곱이면 각 인수마다 상수 분자를 하나씩 올려요.`,
      '양변에 분모 (x − a)(x − b)를 곱하면 px + q ≡ A(x − b) + B(x − a)가 돼요. x = a를 넣으면 B가 사라져 A가, x = b를 넣으면 A가 사라져 B가 바로 나와요.',
      `분모가 일차인수 3개의 곱이면 ${F('A', 'x − a')} + ${F('B', 'x − b')} + ${F('C', 'x − c')}로 놓고 세 근을 차례로 대입하면 돼요.`
    ]],
    ['중근이 있는 분모 (x − a)²', [
      `분모에 (x − a)²처럼 거듭제곱된 일차인수(repeated linear factor)가 있으면 <b>1제곱과 2제곱 항을 둘 다</b> 써야 해요.`,
      `<span class="mx">${F('px² + qx + r', '(x − a)(x − b)²')} ≡ ${F('A', 'x − a')} + ${F('B', 'x − b')} + ${F('C', '(x − b)²')}</span>`,
      '분모를 곱한 뒤 x = a를 넣으면 A, x = b를 넣으면 C가 바로 나와요. 마지막 B는 양변의 <b>x² 계수를 비교</b>(p = A + B)하거나 x = 0 같은 쉬운 수를 넣어 구해요.'
    ]],
    ['가분수식: 긴 나눗셈부터', [
      '분자의 차수가 분모의 차수보다 크거나 같으면 <b>가분수식(improper algebraic fraction)</b>이에요. 이 상태로 바로 부분분수를 놓으면 식이 맞지 않아요.',
      `예를 들어 ${F('2x² + 5x + 1', '(x + 1)(x + 2)')}은 분자·분모가 모두 2차식이에요. 먼저 분모를 x² + 3x + 2로 전개해 <b>긴 나눗셈</b>을 하면 몫이 2, 나머지가 −x − 3이에요.`,
      `그다음 몫을 앞에 쓰고, 남은 진분수식만 부분분수로 나눠요: 2 + ${F('A', 'x + 1')} + ${F('B', 'x + 2')}. (최고차항 계수를 바로 보고 몫 k를 잡는 미정계수법도 가능해요.)`
    ]]
  ],
  ex: [
    [
      `Express ${F('7x − 1', '(x − 1)(x + 2)')} in partial fractions.`,
      '서로 다른 일차인수 2개인 경우예요.',
      [
        [`${F('7x − 1', '(x − 1)(x + 2)')} ≡ ${F('A', 'x − 1')} + ${F('B', 'x + 2')}`, '분모 인수마다 상수 분자 하나씩 놓아요.'],
        ['7x − 1 ≡ A(x + 2) + B(x − 1)', '양변에 (x − 1)(x + 2)를 곱해요.'],
        ['x = 1 → 6 = 3A → A = 2', 'x = 1을 넣어 B를 없애요.'],
        ['x = −2 → −15 = −3B → B = 5', 'x = −2를 넣어 A를 없애요.'],
        [`${F('2', 'x − 1')} + ${F('5', 'x + 2')}`, '떼어 놓은 꼴 그대로가 답이에요.']
      ]
    ],
    [
      `Express ${F('5x + 1', '(x − 1)(x + 1)²')} in partial fractions.`,
      '중근 (x + 1)²이 있는 경우예요.',
      [
        [`${F('A', 'x − 1')} + ${F('B', 'x + 1')} + ${F('C', '(x + 1)²')}`, '(x + 1)과 (x + 1)² 항을 둘 다 써요.'],
        ['5x + 1 ≡ A(x + 1)² + B(x − 1)(x + 1) + C(x − 1)', '양변에 (x − 1)(x + 1)²을 곱해요.'],
        ['x = 1 → 6 = 4A → A = 3/2', 'x = 1을 넣어 A를 구해요.'],
        ['x = −1 → −4 = −2C → C = 2', 'x = −1을 넣어 C를 구해요.'],
        ['x² 계수 비교: 0 = A + B → B = −3/2', '남은 B는 x² 계수 비교로 바로 구해요.'],
        [`${F('3', '2(x − 1)')} − ${F('3', '2(x + 1)')} + ${F('2', '(x + 1)²')}`, '분수 계수는 분모로 내려 깔끔하게 써요.']
      ]
    ],
    [
      `Express ${F('x² + 3x + 5', '(x + 1)(x + 2)')} in partial fractions.`,
      '분자·분모가 모두 이차식인 가분수식이에요.',
      [
        ['분모 전개: x² + 3x + 2', '분자(x² + 3x + 5)와 차수가 같아요.'],
        [`${F('x² + 3x + 5', 'x² + 3x + 2')} = 1 + ${F('3', '(x + 1)(x + 2)')}`, '긴 나눗셈으로 몫 1, 나머지 3을 꺼내요.'],
        ['3 ≡ A(x + 2) + B(x + 1)', '나머지 진분수식만 부분분수로 나눠요.'],
        ['x = −1 → A = 3,  x = −2 → B = −3', '수치 대입법으로 A, B를 구해요.'],
        [`1 + ${F('3', 'x + 1')} − ${F('3', 'x + 2')}`, '앞의 몫 1을 꼭 함께 써야 끝나요.']
      ]
    ]
  ],
  miss: [
    '중근 (x − a)²이 있을 때 A/(x − a) 항을 빼먹고 B/(x − a)²만 쓰면 답이 나오지 않아요.',
    '분자 차수 ≥ 분모 차수인 가분수식을 긴 나눗셈 없이 바로 진분수식처럼 놓는 실수가 아주 많아요.',
    'A, B를 구한 뒤 다시 통분해 하나로 합치지 마세요. 떼어 놓은 식이 정답이에요.',
    '수치 대입 후 계수 비교를 할 때 부호(−)나 상수항을 빠뜨리지 않았는지 x = 0 등으로 꼭 검산하세요.'
  ]
};

LESSONS.m19 = {
  secs: [
    ['변위 → 속도 → 가속도 (미분)', [
      '직선 위를 움직이는 물체의 위치 변화를 <b>변위(displacement, s)</b>라고 해요. 시간에 따른 변위의 변화율이 <b>속도(velocity, v)</b>, 속도의 변화율이 <b>가속도(acceleration, a)</b>예요.',
      `<span class="mx">v = ${F('ds', 'dt')}, &nbsp;&nbsp; a = ${F('dv', 'dt')} = ${F('d²s', 'dt²')}</span>`,
      '변위, 속도, 가속도는 모두 <b>방향(부호)</b>이 있어요. v > 0이면 양의 방향, v < 0이면 반대 방향으로 움직여요. 단위는 보통 m, m s⁻¹, m s⁻²를 써요.'
    ]],
    ['순간 정지(v = 0)와 최대·최소 속도(a = 0)', [
      '문제에 <b>"instantaneously at rest(순간적으로 정지)"</b> 또는 "changes direction(방향을 바꾼다)"가 나오면 <b>v = 0</b>을 풀어요. 시간은 보통 t ≥ 0이므로 음수 t는 버려요.',
      '<b>"maximum/minimum velocity(최대·최소 속도)"</b>를 물으면 속도의 미분인 <b>a = dv/dt = 0</b>을 풀어요. (변위의 최대·최소는 v = 0!)',
      '속력(speed)은 방향을 뗀 크기 |v|예요. 예를 들어 v = −5 m s⁻¹이면 속력은 5 m s⁻¹예요.'
    ]],
    ['가속도 → 속도 → 변위 (적분과 초기 조건)', [
      '가속도에서 속도로, 속도에서 변위로 거꾸로 올라갈 때는 <b>적분</b>을 써요.',
      '<span class="mx">v = ∫ a dt + C₁, &nbsp;&nbsp; s = ∫ v dt + C₂</span>',
      '적분상수 C를 구하려면 문제 속 <b>초기 조건(initial conditions)</b>을 읽어야 해요. "initially"는 t = 0, "starts from rest"는 v(0) = 0, "at the origin O"는 s(0) = 0이에요.'
    ]],
    ['변위(displacement) vs 이동 거리(distance travelled)', [
      't = t₁부터 t = t₂까지의 <b>변위 변화</b>는 그냥 s(t₂) − s(t₁) = ∫ v dt예요. 앞으로 갔다가 되돌아오면 서로 상쇄돼요.',
      '하지만 <b>실제 이동 거리(total distance travelled)</b>는 되돌아온 거리도 양수로 더해야 해요. ① 구간 안에서 <b>v = 0이 되는 시각 t₀</b>를 찾고, ② 구간을 t₁~t₀, t₀~t₂로 나눈 뒤, ③ 각 구간 변위의 <b>절댓값</b>을 더하세요.'
    ]]
  ],
  ex: [
    [
      'A particle moves so that s = t³ − 6t² + 9t (t ≥ 0). Find when it is instantaneously at rest, and its acceleration at t = 2.',
      '변위 식을 미분해 속도, 가속도, 정지 시각을 구해요.',
      [
        ['v = ds/dt = 3t² − 12t + 9', 's를 t에 대해 한 번 미분해요.'],
        ['3(t − 1)(t − 3) = 0 → t = 1 s, t = 3 s', '순간 정지는 v = 0을 풀어요.'],
        ['a = dv/dt = 6t − 12', 'v를 한 번 더 미분해 가속도를 구해요.'],
        ['t = 2일 때 a = 6(2) − 12 = 0 m s⁻²', 't = 2를 대입하고 단위까지 써요.']
      ]
    ],
    [
      'A particle has acceleration a = 6t − 4. Initially it is at O with velocity 3 m s⁻¹. Find v(t) and s(t).',
      '가속도를 적분하고 초기 조건으로 +C를 구해요.',
      [
        ['v = ∫ (6t − 4) dt = 3t² − 4t + C₁', '적분상수 C₁을 꼭 붙여요.'],
        ['t = 0, v = 3 → C₁ = 3, so v = 3t² − 4t + 3', '초기 속도 조건을 대입해요.'],
        ['s = ∫ (3t² − 4t + 3) dt = t³ − 2t² + 3t + C₂', '한 번 더 적분해요.'],
        ['t = 0, s = 0 → C₂ = 0, so s = t³ − 2t² + 3t', '"at O"이므로 s(0) = 0이에요.']
      ]
    ],
    [
      'A particle has velocity v = 2t − 4. Find the total distance travelled between t = 0 and t = 3.',
      '방향이 바뀌는 구간에서 실제 이동 거리를 구해요.',
      [
        ['v = 0 → 2t − 4 = 0 → t = 2', '0 < t < 3 안에서 방향이 바뀌는 시각을 찾아요.'],
        ['s(t) = t² − 4t (C = 0으로 두어도 차이는 같아요)', 'v를 적분해 위치 함수를 구해요.'],
        ['s(0) = 0, s(2) = −4, s(3) = −3', '양 끝과 t = 2에서의 위치를 계산해요.'],
        ['거리 = |−4 − 0| + |−3 − (−4)| = 4 + 1 = 5 m', '각 구간의 이동 크기를 절댓값으로 더해요.']
      ]
    ]
  ],
  miss: [
    '"distance travelled(이동 거리)"를 물었는데 v = 0에서 나누지 않고 s(t₂) − s(t₁)(변위)만 구하는 실수가 가장 많아요.',
    '적분할 때 + C를 빼먹거나, 문제에 나온 초기 조건(initially, from rest, at O)을 대입하지 않는 실수.',
    '"at rest(정지)"는 v = 0인데 s = 0으로 잘못 놓고 푸는 실수.',
    '최대·최소 속도를 물었는데 a = dv/dt = 0 대신 v = 0을 푸는 실수.'
  ]
};

/* ---------- 3. 핵심 한마디 & 멈춰서 답해 보기 (CORE) ---------- */
CORE.m18 = [
  '분모를 곱해 항등식을 만들고, 수치 대입법과 계수 비교법으로 A, B, C를 찾아요.',
  [0, '미정계수법에서 계수를 구하는 두 가지 도구는 무엇인가요?', '괄호가 0이 되는 x를 넣는 수치 대입법과, x², x, 상수항의 계수를 맞추는 계수 비교법이에요.'],
  [2, '분모에 (x − 3)²이 들어 있을 때 부분분수에 어떤 분모들을 써야 하나요?', '(x − 3)과 (x − 3)²을 둘 다 써야 해요.'],
  [3, '분자의 차수가 분모의 차수보다 크거나 같으면 무엇부터 해야 하나요?', '먼저 다항식 긴 나눗셈으로 몫을 꺼내고, 남은 진분수식만 부분분수로 나눠요.']
];

CORE.m19 = [
  '미분하면 s → v → a로 내려가고, 적분하면 a → v → s로 올라가요.',
  [0, '변위 s(t)에서 속도 v(t)와 가속도 a(t)는 각각 어떻게 구하나요?', 'v = ds/dt(한 번 미분), a = dv/dt = d²s/dt²(두 번 미분)이에요.'],
  [1, '"instantaneously at rest"와 "maximum velocity"는 각각 무엇을 0으로 놓나요?', '순간 정지는 v = 0, 최대 속도는 a = dv/dt = 0이에요.'],
  [3, '구간 안에서 v = 0이 되는 순간이 있을 때, 이동 거리(distance travelled)는 어떻게 구하나요?', 'v = 0인 시각에서 구간을 나눈 뒤, 각 구간 변위의 절댓값을 모두 더해요.']
];

/* ---------- 4. 공식 모음 (FML) ---------- */
FML.m18 = [
  ['서로 다른 일차인수', `${F('px + q', '(x − a)(x − b)')} ≡ ${F('A', 'x − a')} + ${F('B', 'x − b')}`, '양변에 분모를 곱한 뒤 x = a, x = b를 대입해요'],
  ['중근인 일차인수', `${F('px² + qx + r', '(x − a)(x − b)²')} ≡ ${F('A', 'x − a')} + ${F('B', 'x − b')} + ${F('C', '(x − b)²')}`, '1제곱과 2제곱 항을 둘 다 써야 해요'],
  ['가분수식 (차수 같을 때)', `${F('kx² + px + q', '(x − a)(x − b)')} ≡ k + ${F('A', 'x − a')} + ${F('B', 'x − b')}`, '분자 차수 ≥ 분모 차수면 나눗셈(몫)부터'],
  ['미정계수법 두 도구', '수치 대입법 + 계수 비교법', '근을 대입하고 남은 문자는 x²·상수항 계수로 비교']
];

FML.m19 = [
  ['속도와 가속도 (미분)', `v = ${F('ds', 'dt')}, &nbsp; a = ${F('dv', 'dt')} = ${F('d²s', 'dt²')}`, 's → v → a 방향으로 미분'],
  ['속도와 변위 (적분)', 'v = ∫ a dt + C₁, &nbsp; s = ∫ v dt + C₂', 'a → v → s 방향으로 적분, 초기 조건으로 C 구하기'],
  ['순간 정지 / 최대·최소 속도', '정지: v = 0, &nbsp; 속도 최대·최소: a = 0', 't ≥ 0 조건 확인'],
  ['이동 거리 (방향 전환 시)', '거리 = |s(t₀) − s(t₁)| + |s(t₂) − s(t₀)|', '구간 안의 v = 0 시각 t₀에서 나눠서 절댓값 합']
];

/* ---------- 5. 선수 단원 (PRE) ---------- */
PRE.m18 = ['m4'];
PRE.m19 = ['m10', 'm12'];

/* ---------- 6. 숫자 문제 생성기 (GEN) ---------- */
Object.assign(GEN, {
  imUcPoly() {
    const a = R(1, 5) * pick([1, -1]);
    const A = R(1, 4), B = R(-5, 5) || 2, C = R(-6, 6) || -1;
    // A(x + a)² + B(x + a) + C = A x² + (2Aa + B) x + (Aa² + Ba + C)
    const c1 = 2 * A * a + B, c0 = A * a * a + B * a + C;
    const term = a > 0 ? `(x + ${a})` : `(x − ${Math.abs(a)})`;
    return Y(
      `${poly([A, c1, c0])} ≡ A${term}² + B${term} + C for all x.`,
      '미정계수법(계수 비교법·수치 대입법)으로 A와 C를 구해요.',
      ['Find A.', 'A는?', A, `양변의 x² 계수를 비교하면 A = ${n(A)}이에요.`],
      ['Find C.', 'C는?', C, `x = ${n(-a)}을 대입하면 ${term} = 0이 되어 C = ${n(C)}예요.`]
    );
  },
  imPf2() {
    let a, b, A, B;
    do {
      a = R(-4, 4); b = R(-4, 4);
      A = R(-5, 5); B = R(-5, 5);
    } while (a >= b || !A || !B || A + B === 0);
    const p = A + B, q = -A * b - B * a;
    return Y(
      `${F(poly([p, q]), br(a) + br(b))} ≡ ${F('A', lin(a))} + ${F('B', lin(b))}`,
      '서로 다른 일차인수의 부분분수예요.',
      ['Find A.', 'A는?', A, `분모를 곱하고 x = ${n(a)}을 넣으면 ${n(p * a + q)} = ${n(a - b)}A, A = ${n(A)}.`],
      ['Find B.', 'B는?', B, `x = ${n(b)}을 넣으면 ${n(p * b + q)} = ${n(b - a)}B, B = ${n(B)}.`]
    );
  },
  imPfRep() {
    let a, b, A, B, C;
    do {
      a = R(-3, 3); b = R(-3, 3);
      A = R(-4, 4); B = R(-4, 4); C = R(-5, 5);
    } while (a === b || !A || !B || !C || Math.abs(a - b) > 5);
    // N(x) = A(x - b)² + B(x - a)(x - b) + C(x - a)
    const c2 = A + B;
    const c1 = -2 * A * b - B * (a + b) + C;
    const c0 = A * b * b + B * a * b - C * a;
    return Y(
      `${F(poly([c2, c1, c0]), `${br(a)}${br(b)}²`)} ≡ ${F('A', lin(a))} + ${F('B', lin(b))} + ${F('C', `${br(b)}²`)}`,
      '중근이 있는 부분분수예요. 수치 대입법과 계수 비교법을 같이 써요.',
      ['Find A.', 'A는?', A, `x = ${n(a)}을 넣으면 ${n(A * (a - b) ** 2)} = ${n((a - b) ** 2)}A, A = ${n(A)}.`],
      ['Find C.', 'C는?', C, `x = ${n(b)}을 넣으면 ${n(C * (b - a))} = ${n(b - a)}C, C = ${n(C)}.`],
      ['Find B.', 'B는?', B, `x² 계수 비교: ${n(c2)} = A + B = ${n(A)} + B, B = ${n(B)}.`]
    );
  },
  imPfImp() {
    let a, b, k, A, B;
    do {
      a = R(-3, 3); b = R(-3, 3);
      k = R(1, 3); A = R(-4, 4); B = R(-4, 4);
    } while (a >= b || !A || !B);
    // N(x) = k(x - a)(x - b) + A(x - b) + B(x - a)
    const c2 = k;
    const c1 = -k * (a + b) + A + B;
    const c0 = k * a * b - A * b - B * a;
    return Y(
      `${F(poly([c2, c1, c0]), br(a) + br(b))} ≡ k + ${F('A', lin(a))} + ${F('B', lin(b))}`,
      '분자·분모가 모두 2차인 가분수식이에요.',
      ['Find k.', '몫 k는?', k, `x² 계수를 비교하면 k = ${n(k)}이에요.`],
      ['Find A.', 'A는?', A, `분모를 곱하고 x = ${n(a)}을 넣으면 ${n(A * (a - b))} = ${n(a - b)}A, A = ${n(A)}.`],
      ['Find B.', 'B는?', B, `x = ${n(b)}을 넣으면 ${n(B * (b - a))} = ${n(b - a)}B, B = ${n(B)}.`]
    );
  },
  imKinDiff() {
    // s(t) = t³ - 3m t² + 3 r1 r2 t, where r1 + r2 = 2m (even), so v = 3(t - r1)(t - r2)
    const r1 = R(1, 3), r2 = r1 + 2 * R(1, 2);
    const m = (r1 + r2) / 2;
    const b2 = -3 * m, b1 = 3 * r1 * r2;
    const T = R(1, 5);
    const vT = 3 * T * T + 2 * b2 * T + b1;
    const aT = 6 * T + 2 * b2;
    return Y(
      `A particle moves in a straight line with displacement s = ${poly([1, b2, b1, 0], 't')} metres at time t seconds (t ≥ 0).`,
      '변위 식을 미분해서 속도와 가속도를 구해요.',
      [`Find the velocity at t = ${T} s (in m s⁻¹).`, `t = ${T}일 때 속도는?`, vT, `v = ds/dt = ${poly([3, 2 * b2, b1], 't')}. t = ${T}을 넣으면 ${n(vT)}.`],
      [`Find the acceleration at t = ${T} s (in m s⁻²).`, `t = ${T}일 때 가속도는?`, aT, `a = dv/dt = ${poly([6, 2 * b2], 't')}. t = ${T}을 넣으면 ${n(aT)}.`],
      ['Find the larger value of t when the particle is instantaneously at rest.', '순간 정지하는 두 시각 중 더 큰 t는?', r2, `v = 3(t − ${r1})(t − ${r2}) = 0이므로 t = ${r1} 또는 ${r2}. 큰 값은 ${r2}예요.`]
    );
  },
  imKinInt() {
    const p = R(1, 5), v0 = R(1, 8), s0 = R(-4, 6), T = R(2, 4);
    // a = 6t - 2p -> v = 3t² - 2pt + v0 -> s = t³ - pt² + v0 t + s0
    const vT = 3 * T * T - 2 * p * T + v0;
    const sT = T ** 3 - p * T * T + v0 * T + s0;
    return Y(
      `A particle has acceleration a = ${poly([6, -2 * p], 't')} m s⁻². At t = 0, its velocity is ${v0} m s⁻¹ and its displacement from O is ${n(s0)} m.`,
      '가속도를 적분하고 t = 0 조건으로 적분상수를 찾아요.',
      [`Find the velocity at t = ${T} s.`, `t = ${T}일 때 속도는?`, vT, `v = ${poly([3, -2 * p, v0], 't')}. t = ${T}을 넣으면 ${n(vT)}.`],
      [`Find the displacement from O at t = ${T} s.`, `t = ${T}일 때 변위는?`, sT, `s = ${poly([1, -p, v0, s0], 't')}. t = ${T}을 넣으면 ${n(sT)}.`]
    );
  },
  imKinDist() {
    // v(t) = 2(t - r), 0 < r < T. s(t) = t² - 2rt
    const r = R(1, 4), T = r + R(1, 3);
    const disp = T * T - 2 * r * T;
    const dist = r * r + (T - r) * (T - r);
    return Y(
      `A particle moves with velocity v = ${poly([2, -2 * r], 't')} m s⁻¹ for 0 ≤ t ≤ ${T}.`,
      '변위와 실제 이동 거리의 차이를 확인해요.',
      ['Find the time t when the particle is instantaneously at rest.', '순간 정지하는 시각 t는?', r, `2t − ${2 * r} = 0이므로 t = ${r}이에요.`],
      [`Find the displacement between t = 0 and t = ${T} (in m).`, `t = 0부터 t = ${T}까지의 변위는?`, disp, `s(t) = t² − ${2 * r}t. s(${T}) − s(0) = ${n(disp)}.`],
      [`Find the total distance travelled between t = 0 and t = ${T} (in m).`, `t = 0부터 t = ${T}까지의 실제 이동 거리는?`, dist, `t = ${r}에서 나눠요: |s(${r}) − s(0)| + |s(${T}) − s(${r})| = ${r * r} + ${(T - r) ** 2} = ${dist}.`]
    );
  },
  imKinMaxV() {
    // v(t) = -a t² + 2ab t + c (a > 0, b > 0) -> a(t) = -2at + 2ab = 0 at t = b, v_max = a b² + c
    const a = pick([1, 2, 3]), b = R(2, 5), c = R(1, 9);
    const vmax = a * b * b + c;
    return Y(
      `The velocity of a particle is v = ${poly([-a, 2 * a * b, c], 't')} m s⁻¹ for t ≥ 0.`,
      '속도의 최댓값은 가속도가 0일 때 나와요.',
      ['Find the time t when the velocity is at its maximum.', '속도가 최대인 시각 t는?', b, `a = dv/dt = ${poly([-2 * a, 2 * a * b], 't')} = 0 → t = ${b}.`],
      ['Find the maximum velocity (in m s⁻¹).', '최대 속도는?', vmax, `t = ${b}을 v에 넣으면 ${n(-a * b * b)} + ${2 * a * b * b} + ${c} = ${vmax}.`]
    );
  }
});

/* ---------- 7. 손으로 푸는 시험형 문제 (HV / HQ) ---------- */
if (typeof HV !== 'undefined' && typeof HQ !== 'undefined' && typeof hqAt === 'function') {
  const P = (u, q, ko, ...c) => ({ u, q, ko, c: c.map(([a, b]) => [1, a, b]) });
  const H = (t, q, ko, ...p) => ({ s: 'math', t, q, ko, p });
  const added = {
    hm110: r => {
      let a, b, A, B, C;
      do {
        a = r(-2, 3); b = r(-2, 3);
        A = r.p([-3, -2, -1, 1, 2, 3]);
        B = r.p([-3, -2, -1, 1, 2, 3]);
        C = r.p([-4, -3, -2, -1, 1, 2, 3, 4]);
      } while (a === b || Math.abs(a - b) > 4);
      const c2 = A + B, c1 = -2 * A * b - B * (a + b) + C, c0 = A * b * b + B * a * b - C * a;
      const sg = (k, first) => first ? (k < 0 ? '−' : '') : (k < 0 ? ' − ' : ' + ');
      const ans = `${sg(A, 1)}${F(Math.abs(A), lin(a))}${sg(B, 0)}${F(Math.abs(B), lin(b))}${sg(C, 0)}${F(Math.abs(C), `${br(b)}²`)}`;
      return H(
        '중근이 있는 부분분수',
        '', '',
        P('m18',
          `Express ${F(poly([c2, c1, c0]), `${br(a)}${br(b)}²`)} in partial fractions.`,
          '중근이 있는 분수식을 부분분수로 나타내세요.',
          ['알맞은 꼴', `${F('A', lin(a))} + ${F('B', lin(b))} + ${F('C', `${br(b)}²`)}`],
          ['분모를 곱한 항등식', `${poly([c2, c1, c0])} ≡ A${br(b)}² + B${br(a)}${br(b)} + C${br(a)}`],
          ['x 값 대입으로 A, C 구함', `x = ${n(a)} → A = ${n(A)},  x = ${n(b)} → C = ${n(C)}`],
          ['x² 계수 비교로 B 구함', `${n(c2)} = A + B → B = ${n(B)}`],
          ['최종 식', ans]
        )
      );
    },
    hm111: r => {
      let a, b, k, A, B;
      do {
        a = r(-3, 2); b = r(-2, 3);
        k = r(1, 3);
        A = r.p([-3, -2, -1, 1, 2, 3]);
        B = r.p([-3, -2, -1, 1, 2, 3]);
      } while (a >= b);
      const c2 = k, c1 = -k * (a + b) + A + B, c0 = k * a * b - A * b - B * a;
      const sg = k0 => k0 < 0 ? ' − ' : ' + ';
      return H(
        '가분수식의 부분분수',
        '', '',
        P('m18',
          `Express ${F(poly([c2, c1, c0]), br(a) + br(b))} in the form k + ${F('A', lin(a))} + ${F('B', lin(b))}, stating the values of k, A and B.`,
          '가분수식을 몫과 부분분수의 합으로 나타내세요.',
          ['가분수식임을 파악하고 몫 k 구함', `k = ${n(k)} (from x² coefficients or algebraic division)`],
          ['분모를 곱한 항등식', `${poly([c2, c1, c0])} ≡ ${k}${br(a)}${br(b)} + A${br(b)} + B${br(a)}`],
          ['A 구함', `x = ${n(a)} → A = ${n(A)}`],
          ['B 구함', `x = ${n(b)} → B = ${n(B)}`],
          ['완성된 식', `${k}${sg(A)}${F(Math.abs(A), lin(a))}${sg(B)}${F(Math.abs(B), lin(b))}`]
        )
      );
    },
    hm112: r => {
      const r1 = r(1, 2), r2 = r1 + 2 * r(1, 2), m = (r1 + r2) / 2;
      const b2 = -3 * m, b1 = 3 * r1 * r2;
      const a1 = 6 * r1 + 2 * b2, a2 = 6 * r2 + 2 * b2;
      return H(
        '변위에서 속도와 가속도 구하기',
        `A particle moves in a straight line so that its displacement from O at time t seconds (t ≥ 0) is s = ${poly([1, b2, b1, 0], 't')} metres.`,
        '변위 s(t)가 주어졌을 때 속도, 정지 시각, 가속도를 구해요.',
        P('m19', 'Find expressions for the velocity v and the acceleration a in terms of t.', '속도 v와 가속도 a를 t로 나타내세요.',
          ['속도 (한 번 미분)', `v = ds/dt = ${poly([3, 2 * b2, b1], 't')}`],
          ['가속도 (두 번 미분)', `a = dv/dt = ${poly([6, 2 * b2], 't')}`]
        ),
        P('m19', 'Find the times when the particle is instantaneously at rest, and the acceleration at each of these times.', '순간 정지하는 시각과 각 시각에서의 가속도를 구하세요.',
          ['v = 0 식', `3(t − ${r1})(t − ${r2}) = 0`],
          ['정지 시각', `t = ${r1} s and t = ${r2} s`],
          ['각 시각의 가속도', `At t = ${r1}, a = ${n(a1)} m s⁻²; at t = ${r2}, a = ${n(a2)} m s⁻²`]
        )
      );
    },
    hm113: r => {
      const p = r(2, 4), T = p + r(1, 2);
      // a = 2 (constant) or a = 2t? Keep clean linear v: a = 2, v(0) = -2p -> v = 2t - 2p, s(0) = 0 -> s = t² - 2pt
      const v0 = -2 * p;
      const disp = T * T - 2 * p * T;
      const dist = p * p + (T - p) * (T - p);
      return H(
        '가속도 적분과 실제 이동 거리',
        `A particle moves in a straight line with acceleration a = 2 m s⁻². Initially it is at the origin O with velocity ${n(v0)} m s⁻¹.`,
        '가속도를 적분하고 방향이 바뀔 때 실제 이동 거리를 구해요.',
        P('m19', 'Find expressions for v and s in terms of t.', 'v와 s를 t에 대한 식으로 구하세요.',
          ['v 적분과 C₁', `v = 2t + C₁; t = 0, v = ${n(v0)} → v = ${poly([2, v0], 't')}`],
          ['s 적분과 C₂', `s = t² − ${2 * p}t + C₂; t = 0, s = 0 → s = t² − ${2 * p}t`]
        ),
        P('m19', `Find the displacement and the total distance travelled between t = 0 and t = ${T}.`, `t = 0부터 t = ${T}까지의 변위와 실제 이동 거리를 구하세요.`,
          ['방향 바뀌는 시각 (v = 0)', `2t − ${2 * p} = 0 → t = ${p} s`],
          ['변위', `s(${T}) − s(0) = ${n(disp)} m`],
          ['구간별 이동 크기', `|s(${p}) − s(0)| = ${p * p} m,  |s(${T}) − s(${p})| = ${(T - p) ** 2} m`],
          ['총 이동 거리', `${p * p} + ${(T - p) ** 2} = ${dist} m`]
        )
      );
    }
  };
  Object.assign(HV, added);
  for (const id in added) HQ[id] = hqAt(id, 1);
}

/* ---------- 8. 전용 그래프 (GRAPHS) ---------- */
if (typeof GRAPHS !== 'undefined') {
  const gf = (fn, a, b, cnt = 80) => Array.from({ length: cnt + 1 }, (_, i) => {
    const x = a + (b - a) * i / cnt;
    return [x, fn(x)];
  });
  const cut = pts => pts.filter(p => Number.isFinite(p[1]) && p[0] >= 0 && p[0] <= 99 && p[1] >= 1 && p[1] <= 96);
  const gl = (pts, c, name = '') => ({ k: 'l', pts: cut(pts), c, name });
  const ga = (pts, c, name = '') => ({ k: 'a', pts, c, name });
  const gd = (x, y, X, Y, old) => ({ k: 'd', x, y, X, Y, old });
  const gt = (x, y, text, c) => ({ k: 't', x, y, s: text, ...(c ? { c } : {}) });

  // 부분분수 좌표계: 원점 (42, 45), 1칸 = 11
  const pfAx = [gl([[0, 45], [98, 45]], 'axl'), gl([[42, 0], [42, 97]], 'axl')];
  const pfC = (fn, x1, x2) => gf(X => 45 + 11 * fn((X - 42) / 11), 42 + x1 * 11, 42 + x2 * 11, 90);

  GRAPHS.pfSplit = {
    t: '부분분수와 점근선', x: 'x', y: 'y',
    s: [
      {
        b: '서로 다른 두 점근선',
        p: [
          ...pfAx,
          gl([[20, 2], [20, 95]], 'old', 'x = −2'),
          gl([[53, 2], [53, 95]], 'old', 'x = 1'),
          gl(pfC(x => 2 / (x - 1) + 3 / (x + 2), -3.7, -2.28), 'dem'),
          gl(pfC(x => 2 / (x - 1) + 3 / (x + 2), -1.72, 0.72), 'dem'),
          gl(pfC(x => 2 / (x - 1) + 3 / (x + 2), 1.28, 5.0), 'dem', '2/(x−1) + 3/(x+2)')
        ],
        ko: '분모를 0으로 만드는 x = −2와 x = 1에 세로 점근선이 하나씩 생겨요. 부분분수로 나누면 두 분수의 합으로 각 점근선 근처 모양이 바로 보여요.',
        en: 'Each distinct linear factor in the denominator gives a vertical asymptote, at x = −2 and x = 1.'
      },
      {
        b: '중근 (x + 1)²',
        p: [
          ...pfAx,
          gl([[31, 2], [31, 95]], 'old', 'x = −1'),
          gl([[53, 2], [53, 95]], 'old', 'x = 1'),
          gl(pfC(x => 1 / (x - 1) + 1.4 / ((x + 1) ** 2), -3.7, -1.48), 'dem'),
          gl(pfC(x => 1 / (x - 1) + 1.4 / ((x + 1) ** 2), -0.52, 0.72), 'dem'),
          gl(pfC(x => 1 / (x - 1) + 1.4 / ((x + 1) ** 2), 1.22, 5.0), 'dem'),
          gt(20, 88, '양쪽 +∞')
        ],
        ko: '중근 (x + 1)² 근처에서는 제곱이라 부호가 같아서 양쪽이 같은 방향(+∞)으로 치솟아요. 그래서 (x + 1)과 (x + 1)² 항을 둘 다 써야 해요.',
        en: 'Near a repeated linear factor (x + 1)², the curve rises to +∞ on both sides, so both linear and squared terms are needed.'
      },
      {
        b: '가분수식과 몫',
        p: [
          ...pfAx,
          gl([[20, 2], [20, 95]], 'old', 'x = −2'),
          gl([[31, 2], [31, 95]], 'old', 'x = −1'),
          gl([[2, 56], [96, 56]], 'third', 'y = 1'),
          gl(pfC(x => 1 + 1.2 / ((x + 1) * (x + 2)), -3.7, -2.25), 'dem'),
          gl(pfC(x => 1 + 1.2 / ((x + 1) * (x + 2)), -1.82, -1.18), 'dem'),
          gl(pfC(x => 1 + 1.2 / ((x + 1) * (x + 2)), -0.75, 5.0), 'dem')
        ],
        ko: '분자와 분모 차수가 같은 가분수식은 긴 나눗셈의 몫(y = 1)이 가로 점근선이 돼요. x가 커지면 부분분수 쪽은 0으로 사라지고 몫만 남아요.',
        en: 'For an improper fraction of equal degree, the quotient y = 1 is the horizontal asymptote.'
      }
    ]
  };

  // 속도와 가속도 좌표계: t ∈ [0, 4] → X ∈ [6, 90] (X = 6 + 21t)
  const tx = t => 6 + 21 * t;
  const sFn = t => t ** 3 - 6 * t * t + 9 * t;      // [0, 4] 범위 값: 0 ~ 4
  const vFn = t => 3 * t * t - 12 * t + 9;          // [0, 4] 범위 값: -3 ~ 9
  const sY = y => 18 + 16 * y;                      // y=0 → 18, y=4 → 82
  const vY = y => 40 + 5.5 * y;                     // v=0 → 40, v=-3 → 23.5, v=9 → 89.5

  GRAPHS.kinVA = {
    t: '속도와 가속도', x: 't', y: 's',
    s: [
      {
        b: '변위–시간 (s–t)', x: 't', y: 's',
        p: [
          gl([[0, 18], [97, 18]], 'axl'),
          gl(gf(X => sY(sFn((X - 6) / 21)), 6, 90, 90), 'dem', 's(t)'),
          gl([[tx(0.35), sY(4)], [tx(1.65), sY(4)]], 'sup'),
          gl([[tx(2.35), sY(0)], [tx(3.65), sY(0)]], 'sup'),
          gd(tx(1), sY(4), 't = 1', ''),
          gd(tx(3), sY(0), 't = 3', ''),
          gt(tx(1), sY(4) + 7, 'v = 0', 'sup'),
          gt(tx(3), sY(0) + 9, 'v = 0', 'sup')
        ],
        ko: 's–t 그래프의 기울기가 속도 v = ds/dt예요. 꼭대기(t = 1)와 바닥(t = 3)에서 접선이 수평이므로 순간 정지(v = 0)하고 방향을 바꿔요.',
        en: 'The gradient of the s–t graph is velocity. At t = 1 and t = 3 the tangent is horizontal, so v = 0.'
      },
      {
        b: '속도–시간 (v–t)', x: 't', y: 'v',
        p: [
          gl([[0, 40], [97, 40]], 'axl'),
          gl(gf(X => vY(vFn((X - 6) / 21)), 6, 90, 90), 'dem', 'v(t)'),
          gl([[tx(1.35), vY(-3)], [tx(2.65), vY(-3)]], 'sup'),
          gd(tx(1), vY(0), '1', ''),
          gd(tx(2), vY(-3), '2', ''),
          gd(tx(3), vY(0), '3', ''),
          gt(tx(2), vY(-3) - 9, 'a = 0', 'sup')
        ],
        ko: 'v–t 그래프의 기울기가 가속도 a = dv/dt예요. t = 1, 3에서 축을 지나며(v = 0) 방향이 바뀌고, 바닥(t = 2)에서 a = 0(최소 속도)이에요.',
        en: 'The gradient of the v–t graph is acceleration. Acceleration is zero at the minimum velocity t = 2.'
      },
      {
        b: '변위 vs 이동 거리', x: 't', y: 'v',
        p: [
          gl([[0, 52], [97, 52]], 'axl'),
          ga([[6, 52], [6, 16], [62, 52]], 'bad', '−4 m'),
          ga([[62, 52], [90, 52], [90, 70]], 'good', '+1 m'),
          gl([[6, 16], [90, 70]], 'dem', 'v = 2t − 4'),
          gd(62, 52, 't = 2', ''),
          gd(90, 70, 't = 3', '')
        ],
        ko: 'v–t 그래프 아래 넓이가 이동한 거리예요. 변위는 −4 + 1 = −3 m이지만, 실제 이동 거리는 v = 0(t = 2)에서 나눠서 |−4| + |+1| = 5 m로 더해요.',
        en: 'Displacement is −4 + 1 = −3 m, whereas total distance travelled splits at v = 0 (t = 2) to give 4 + 1 = 5 m.'
      }
    ]
  };
}

/* ---------- 9. 자료실 보강 (공식 · 그래프 · 시험 지시어) ---------- */
// 9-1. 핵심 공식 추가 (이미 같은 제목이 있으면 중복 추가하지 않음)
const addFml = (uid, title, expr, note) => {
  if (typeof FML === 'undefined') return;
  if (!FML[uid]) FML[uid] = [];
  if (FML[uid].some(r => r[0] === title)) return;
  FML[uid].push([title, expr, note]);
};

addFml('m1', '짝수 근의 공식', `ax² + 2b′x + c = 0 &nbsp;→&nbsp; x = ${F('−b′ ± √(b′² − ac)', 'a')}`, 'x의 계수가 짝수(b = 2b′)일 때 약분 실수 없이 빠르게 풀어요');
addFml('m1', '축의 방정식과 꼭짓점', `축: x = −${F('b', '2a')}, &nbsp; 꼭짓점: (−${F('b', '2a')}, f(−${F('b', '2a')}))`, 'y = ax² + bx + c의 대칭축. 완전제곱식 없이도 최댓값·최솟값 위치를 바로 찾아요');
addFml('m1', '근과 계수의 관계', `α + β = −${F('b', 'a')}, &nbsp; αβ = ${F('c', 'a')}`, '이차방정식 ax² + bx + c = 0의 두 근의 합과 곱 (검산에도 아주 유용해요)');

addFml('m2', '분모에 x가 있는 부등식', `${F('k', 'x')} ≥ 1 ⇔ kx ≥ x² (x ≠ 0)`, 'x의 부호를 모르므로 양변에 언제나 양수인 x²을 곱해요');

addFml('m3', '밑 변환 공식', `log<sub>a</sub> b = ${F('ln b', 'ln a')} = ${F('log₁₀ b', 'log₁₀ a')}`, '로그의 밑이 서로 다르거나 계산기로 값을 구할 때 밑을 통일해요');
addFml('m3', '분모의 유리화', `${F('1', 'a − √b')} = ${F('a + √b', 'a² − b')}`, '분모의 부호만 바꾼 짝(a + √b)을 위아래에 곱해 √를 없애요');

addFml('m4', '나머지정리 (ax − b)', `f(x) ÷ (ax − b)의 나머지 = f(${F('b', 'a')})`, '나누는 식이 0이 되는 x = b/a를 f(x)에 그대로 넣어요');
addFml('m4', '인수정리', `f(${F('b', 'a')}) = 0 &nbsp;⇔&nbsp; (ax − b)가 f(x)의 인수`, '삼차식을 인수분해할 때 첫 번째 인수를 찾는 출발점이에요');

addFml('m5', '그래프 이동과 확대', 'f(x − a) + b: 오른쪽 a, 위 b &nbsp;|&nbsp; f(kx): x축 1/k배 &nbsp;|&nbsp; kf(x): y축 k배', '괄호 안(x쪽)의 평행이동과 확대·축소는 늘 거꾸로 작용해요');

addFml('m9', '삼각함수 기본 항등식', `sin²θ + cos²θ ≡ 1, &nbsp; tan θ ≡ ${F('sin θ', 'cos θ')}`, '삼각방정식에서 sin과 cos이 섞여 있을 때 하나로 통일해요');
addFml('m9', '활꼴(Segment)의 넓이', `Area = ${F('1', '2')}r²(θ − sin θ)`, '부채꼴 넓이 − 삼각형 넓이. 각 θ는 반드시 라디안으로 넣어요');

addFml('m10', '법선(Normal)의 기울기와 식', `m<sub>normal</sub> = −${F('1', 'f′(a)')}, &nbsp; y − y₁ = m<sub>normal</sub>(x − x₁)`, '접선에 수직인 직선. 접선 기울기와 곱하면 −1이에요');
addFml('m10', '증가·감소 함수 조건', '증가: f′(x) > 0, &nbsp; 감소: f′(x) < 0', '미분한 식의 부등식을 풀어 증가·감소 구간을 찾아요');

addFml('m11', '정류점 판별 (2계 도함수)', 'f′(a) = 0일 때: f″(a) < 0 → 극대(max), &nbsp; f″(a) > 0 → 극소(min)', 'f″(a) = 0이면 좌우에서 f′(x)의 부호 변화를 확인해요');

addFml('m12', '두 곡선 사이의 넓이', 'Area = ∫<sub>a</sub><sup>b</sup> (위 식 − 아래 식) dx', '먼저 두 식을 연립해 교점 a, b를 구한 뒤 적분해요');

addFml('m13', '두 점 사이 거리와 중점', `d = √((x₂ − x₁)² + (y₂ − y₁)²), &nbsp; M = (${F('x₁ + x₂', '2')}, ${F('y₁ + y₂', '2')})`, '좌표기하의 기본 공식. 수직이등분선 구할 때 중점을 먼저 찾아요');
addFml('m13', '원의 방정식 (표준형)', '(x − a)² + (y − b)² = r²', '중심 (a, b), 반지름 r. 전개된 식은 완전제곱식으로 묶어요');

// 9-2. 핵심 수학 그래프 2개 추가 (m1 축의 방정식·꼭짓점, m5 그래프 이동·확대)
if (typeof GRAPHS !== 'undefined') {
  const gf2 = (fn, a, b, cnt = 70) => Array.from({ length: cnt + 1 }, (_, i) => {
    const x = a + (b - a) * i / cnt;
    return [x, fn(x)];
  });
  const cut2 = pts => pts.filter(p => Number.isFinite(p[1]) && p[0] >= 0 && p[0] <= 99 && p[1] >= 1 && p[1] <= 96);
  const gl2 = (pts, c, name = '') => ({ k: 'l', pts: cut2(pts), c, name });
  const gd2 = (x, y, X, Y, old) => ({ k: 'd', x, y, X, Y, old });
  const gr2 = (x1, y1, x2, y2) => ({ k: 'r', x1, y1, x2, y2 });
  const gt2 = (x, y, text, c) => ({ k: 't', x, y, s: text, ...(c ? { c } : {}) });

  GRAPHS.quadAxis = {
    t: '축의 방정식과 꼭짓점', x: 'x', y: 'y',
    s: [
      {
        b: '대칭축 x = −b/(2a)',
        p: [
          gl2([[0, 32], [97, 32]], 'axl'),
          gl2([[52, 4], [52, 92]], 'old', 'x = −b/(2a)'),
          gl2(gf2(x => 16 + ((x - 52) ** 2) / 18, 12, 92), 'dem', 'y = ax² + bx + c'),
          gd2(52, 16, '축', ''),
          gd2(52 - Math.sqrt(288), 32, 'x₁', ''),
          gd2(52 + Math.sqrt(288), 32, 'x₂', ''),
          gt2(52, 8, '꼭짓점')
        ],
        ko: '이차함수는 축 x = −b/(2a)를 기준으로 완벽한 좌우 대칭이에요. 두 근 x₁, x₂의 딱 한가운데가 축이에요.',
        en: 'A parabola is symmetric about x = −b/(2a), which lies halfway between the two roots.'
      },
      {
        b: 'a > 0 vs a < 0',
        p: [
          gl2([[0, 48], [97, 48]], 'axl'),
          gl2(gf2(x => 24 + ((x - 50) ** 2) / 22, 14, 86), 'dem', 'a > 0 (최소)'),
          gl2(gf2(x => 74 - ((x - 50) ** 2) / 22, 14, 86), 'sup', 'a < 0 (최대)'),
          gd2(50, 24, '', ''),
          gd2(50, 74, '', '')
        ],
        ko: 'x² 계수 a가 양수면 아래로 볼록(최솟값 존재), 음수면 위로 볼록(최댓값 존재)이에요.',
        en: 'If a > 0 the curve opens upwards with a minimum; if a < 0 it opens downwards with a maximum.'
      }
    ]
  };

  GRAPHS.fTrans = {
    t: '그래프의 이동과 확대', x: 'x', y: 'y',
    s: [
      {
        b: '평행이동 f(x − a) + b',
        p: [
          gl2([[0, 28], [97, 28]], 'axl'),
          gl2([[36, 0], [36, 96]], 'axl'),
          gl2(gf2(x => 28 + ((x - 36) ** 2) / 14, 8, 64), 'old', 'f(x)'),
          gl2(gf2(x => 46 + ((x - 62) ** 2) / 14, 34, 90), 'dem', 'f(x − a) + b'),
          gr2(38, 30, 60, 44),
          gd2(36, 28, '', '', 1),
          gd2(62, 46, 'a', 'b')
        ],
        ko: 'f(x − a) + b는 오른쪽으로 a, 위로 b만큼 옮겨요. 괄호 안 부호는 반대(−a가 오른쪽!)인 걸 꼭 기억하세요.',
        en: 'y = f(x − a) + b translates the graph by a units right and b units up.'
      },
      {
        b: 'x축 대칭 −f(x)',
        p: [
          gl2([[0, 48], [97, 48]], 'axl'),
          gl2([[44, 0], [44, 96]], 'axl'),
          gl2(gf2(x => 48 + 30 * Math.sin((x - 10) / 80 * Math.PI), 10, 90), 'old', 'f(x)'),
          gl2(gf2(x => 48 - 30 * Math.sin((x - 10) / 80 * Math.PI), 10, 90), 'sup', '−f(x)')
        ],
        ko: '식 전체에 마이너스를 붙인 y = −f(x)는 y 부호가 뒤집혀서 x축을 거울 삼아 위아래가 바뀌어요.',
        en: 'y = −f(x) reflects the graph of y = f(x) in the x-axis.'
      },
      {
        b: '가로 압축 f(2x)',
        p: [
          gl2([[0, 24], [97, 24]], 'axl'),
          gl2([[50, 0], [50, 96]], 'axl'),
          gl2(gf2(x => 24 + ((x - 50) ** 2) / 24, 12, 88), 'old', 'f(x)'),
          gl2(gf2(x => 24 + ((x - 50) ** 2) / 6, 31, 69), 'dem', 'f(2x)')
        ],
        ko: 'f(2x)는 가로로 2배 늘어나는 게 아니라 1/2배로 좁아져요! x쪽 확대·축소는 늘 거꾸로 작용해요.',
        en: 'y = f(2x) stretches the graph parallel to the x-axis by scale factor 1/2.'
      }
    ]
  };

  const linkGx = (uid, key) => {
    const u = UNITS.find(x => x.id === uid);
    if (u && u.graph !== key && !(u.gx || []).includes(key)) u.gx = (u.gx || []).concat([key]);
  };
  linkGx('m1', 'quadAxis');
  linkGx('m5', 'fTrans');
}

// 9-3. 시험 지시어 보강 (CMD에 같은 영문 지시어가 없을 때만 추가)
if (typeof CMD !== 'undefined' && Array.isArray(CMD)) {
  const addCmd = item => {
    const k = item[0].toLowerCase();
    if (!CMD.some(c => String(c[0]).toLowerCase() === k)) CMD.push(item);
  };
  addCmd(['Write down', '풀이 없이 바로 답을 쓰다', 0, 'm s', '보통 1점짜리 문제예요. 앞에서 구한 결과나 대칭성을 보고 길게 계산하지 말고 바로 답을 적으세요.', 'Write down the coordinates of the vertex of y = (x − 3)² + 5.', '길게 전개해서 다시 미분하느라 시간을 낭비하는 경우가 많아요.']);
  addCmd(['State', '짧고 분명하게 진술하다', 0, 'm s h', '긴 설명 없이 핵심 사실, 조건, 범위, 단위만 정확하게 한 문장이나 수식으로 써요.', 'State the domain of f⁻¹(x).', '조건 부등호(≥ vs >)나 단위를 빼먹으면 바로 감점돼요.']);
  addCmd(['Verify', '대입해서 맞는지 확인하다', 2, 'm', '"Show that"과 달리 주어진 값을 식에 직접 넣어 양변이 같음을 보이면 끝나요.', 'Verify that x = 2 is a root of f(x) = x³ − 3x − 2.', '근을 새로 구하려 들거나 마지막에 "= 0, so x = 2 is a root" 결론을 안 쓰면 아쉬워요.']);
  addCmd(['Deduce', '앞의 결과로 바로 이끌어 내다', 1, 'm s h', '방금 앞 소문항에서 구한 식이나 성질을 그대로 이어받아 논리적으로 결론을 내려요.', 'Hence deduce the minimum value of g(x).', '앞의 결과를 무시하고 처음부터 다시 풀면 방법 점수를 못 받을 수 있어요.']);
  addCmd(['Find the exact value', '반올림 없는 정확한 값을 구하다', 2, 'm', '계산기 소수로 바꾸지 말고 π, √, ln, 기약분수 꼴을 그대로 남겨 답해요.', 'Find the exact value of ∫₁² (1/x) dx.', 'ln 2 대신 0.693처럼 반올림한 소수로 쓰면 exact 조건 위반으로 감점돼요.']);
  addCmd(['Resolve into partial fractions', '부분분수로 분해하다', 2, 'm', '분모의 인수별로 간단한 분수의 합으로 떼어 놓아요. 중근과 가분수식인지 먼저 확인하세요.', 'Resolve (5x + 1) / ((x − 1)(x + 2)) into partial fractions.', 'A = 2, B = 3만 적고 최종 분수 합 식을 안 쓰거나, 다시 통분해 합치면 감점돼요.']);
  addCmd(['Justify', '근거를 들어 타당함을 보이다', 3, 'm s h', '단순히 "맞다/크다"만 쓰지 말고, 계산 수치나 이론적 이유를 반드시 함께 제시하세요.', 'Justify whether the linear model is suitable for predicting at x = 50.', '결론만 한 줄 쓰고 근거(예: extrapolation, 부호, 판별식 값)를 빠뜨리면 점수가 깎여요.']);
}
}
;
/* IM 제외 과목(경제·화학) NCUK IFY 2025-26 공식 실라버스 누락 단원 보강
   - e27: 독점적 경쟁과 경합시장 (Monopolistic competition & contestable markets, 경제 1학기 Topic O)
   - c41: 벤젠, 고분자, 아미노산 (Aromatic chemistry, polymers & amino acids, 화학 2학기 Topic 10.6-10.8)
   - c42: 전이금속과 착이온 (Transition metals & coordination chemistry, 화학 2학기 Topic 12)
   - c43: 녹색 화학과 환경 화학 (Green & environmental chemistry, 화학 2학기 Topic 13)
   기존 split*.js / sciunits.js / econplus.js 와 ID가 겹치지 않게 안전한 번호(e27, c41~c43, he40, hc91~hc93) 사용 */
(function () {
'use strict';

if (typeof UNITS === 'undefined') return;

const insertAfter = (afterId, unit) => {
  if (UNITS.some(u => u.id === unit.id)) return;
  const i = UNITS.findIndex(u => u.id === afterId);
  if (i >= 0) UNITS.splice(i + 1, 0, unit);
  else UNITS.push(unit);
};

const insertEndChem2 = (unit) => {
  if (UNITS.some(u => u.id === unit.id)) return;
  let last = -1;
  for (let i = 0; i < UNITS.length; i++) {
    if (UNITS[i].s === 'chem' && UNITS[i].sem === 2) last = i;
  }
  if (last >= 0) UNITS.splice(last + 1, 0, unit);
  else UNITS.push(unit);
};

/* =====================================================================
   1. 경제(Economics) 1학기: e27 독점적 경쟁과 경합시장 (Topic O)
   ===================================================================== */
insertAfter('e8', {
  id: 'e27', s: 'econ', sem: 1,
  t: '독점적 경쟁과 경합시장', en: 'Monopolistic competition & contestable markets',
  graph: 'monoComp',
  body: [
    '<b>독점적 경쟁(monopolistic competition)</b>은 기업 수가 많고 진입·퇴출 장벽이 낮지만, 제품이 서로 조금씩 다른(<b>제품 차별화, product differentiation</b>) 시장이에요. 카페, 미용실, 동네 식당이 대표적이에요. 제품이 다르기 때문에 각 기업은 우하향하는 수요곡선(AR)을 가지며 약간의 가격 결정력을 가져요.',
    '<b>단기(short run)</b>에는 MC = MR에서 이윤을 극대화하며 <b>초과이윤(abnormal profit)</b>을 얻을 수 있어요. 하지만 진입 장벽이 낮아 새 기업들이 들어오면서 기존 기업의 수요(AR, MR)가 왼쪽으로 이동하고, <b>장기(long run)</b>에는 AR이 AC에 접하는 점(P = AC)에서 <b>정상이윤(normal profit)</b>만 남아요.',
    '독점적 경쟁의 장기 균형은 P > MC이므로 <b>배분적 비효율</b>이고, AC의 최저점보다 왼쪽에서 생산하므로 <b>생산적 비효율(잉여 생산능력, excess capacity)</b>이 생겨요. 대신 소비자에게 다양한 선택지와 비가격 경쟁(품질, 브랜딩, 서비스)을 제공해요.',
    '<b>경합시장(contestable market)</b>은 현재 기업 수가 적어도 <b>진입 장벽과 매몰비용(sunk costs)이 매우 낮아</b> 언제든 새 기업이 들어왔다가 빠져나갈 수 있는 시장이에요(<b>치고 빠지기 진입, hit-and-run entry</b>). 잠재적 경쟁의 위협만으로도 기존 기업은 가격을 낮추고 정상이윤 수준에 가깝게 행동하게 돼요.'
  ],
  terms: [
    ['monopolistic competition', '독점적 경쟁'],
    ['product differentiation', '제품 차별화'],
    ['non-price competition', '비가격 경쟁'],
    ['excess capacity', '잉여 생산능력'],
    ['normal profit', '정상이윤 (AR = AC)'],
    ['contestable market', '경합시장'],
    ['sunk costs', '매몰비용'],
    ['hit-and-run entry', '치고 빠지기 진입']
  ],
  sent: 'In the long run, low barriers to entry erode abnormal profit so each firm in monopolistic competition earns only normal profit where AR equals AC.',
  q: [
    [
      'In the long run, why can a firm in monopolistic competition earn only normal profit?',
      '독점적 경쟁 시장에서 기업이 장기적으로 정상이윤만 얻는 까닭은?',
      [
        'Low barriers to entry attract new firms, shifting each firm’s AR curve left until AR = AC',
        'The government sets a maximum price equal to average cost',
        'All firms sell identical products and become price takers',
        'Marginal cost always rises above average revenue'
      ],
      '단기 초과이윤을 보고 새 기업이 쉽게 진입하므로 개별 기업의 수요(AR)가 왼쪽으로 밀려 AR = AC인 정상이윤에 도달해요.'
    ],
    [
      'At long-run equilibrium in monopolistic competition, which statement about efficiency is correct?',
      '독점적 경쟁의 장기 균형에서 효율성에 대한 옳은 설명은?',
      [
        'It is neither allocatively efficient (P > MC) nor productively efficient (producing below minimum AC)',
        'It is both allocatively and productively efficient',
        'It is productively efficient because AR = AC, but not allocatively efficient',
        'It is allocatively efficient because P = MC, but has excess capacity'
      ],
      '우하향하는 AR이 AC의 하락 구간에 접하므로 P = AC > MC이고 AC 최저점 왼쪽에서 생산해요. 따라서 배분적·생산적 효율 모두 달성하지 못해요.'
    ],
    [
      'What is the key condition required for a market to be highly contestable?',
      '시장이 높은 경합성(contestability)을 갖기 위한 핵심 조건은?',
      [
        'Very low barriers to entry and exit, especially minimal sunk costs',
        'A large number of small firms selling homogeneous goods',
        'Strong brand loyalty and heavy advertising spending',
        'Strict government price controls on incumbent firms'
      ],
      '경합시장은 기업 수가 아니라 “진입·퇴출 장벽과 매몰비용이 얼마나 낮은가”가 핵심이에요.'
    ],
    [
      'Why might a monopolist in a highly contestable market choose limit pricing and earn close to normal profit?',
      '경합성이 높은 시장의 독점 기업이 한계가격 책정(limit pricing)으로 정상이윤에 가깝게 행동하는 이유는?',
      [
        'To deter potential rivals from making hit-and-run entry',
        'Because its demand curve is perfectly elastic',
        'Because sunk costs prevent it from raising prices',
        'Because marginal revenue is always greater than average revenue'
      ],
      '초과이윤을 남기면 잠재 경쟁자가 치고 빠지기(hit-and-run) 진입을 할 수 있으므로, 진입을 막기 위해 가격을 낮춰 유지해요.'
    ],
    [
      'Which of the following is an example of non-price competition in monopolistic competition?',
      '독점적 경쟁 시장의 비가격 경쟁(non-price competition)에 해당하는 것은?',
      [
        'Improving store ambience, branding, loyalty cards and after-sales service',
        'Cutting prices below marginal cost to drive out rivals',
        'Forming a cartel to fix market output',
        'Standardising products so consumers cannot tell firms apart'
      ],
      '독점적 경쟁 기업은 제품 차별화를 유지해 수요를 비탄력적으로 만들려고 품질·디자인·브랜딩·서비스 등 비가격 경쟁을 활발히 써요.'
    ]
  ]
});

/* =====================================================================
   2. 화학(Chemistry) 2학기: c41 벤젠, 고분자, 아미노산 (Topic 10.6-10.8)
   ===================================================================== */
insertEndChem2({
  id: 'c41', s: 'chem', sem: 2,
  t: '벤젠, 고분자, 아미노산', en: 'Aromatic chemistry, polymers & amino acids',
  body: [
    '<b>벤젠(C₆H₆)</b>은 정육각형 평면 고리 구조이며, 6개의 탄소 원자의 p 오비탈이 겹쳐 고리 위아래에 <b>비편재화된 π 전자 구름(delocalised π-electron ring)</b>을 만들어요. 케쿨레 구조(교대하는 단일·이중결합)와 달리 모든 C–C 결합 길이가 같고, 수소화 엔탈피가 예상치(−360 kJ mol⁻¹)보다 <b>152 kJ mol⁻¹ 더 안정한 −208 kJ mol⁻¹</b>이에요.',
    '벤젠은 안정한 π 전자 고리를 유지하려고 첨가 반응 대신 <b>친전자성 치환 반응(electrophilic substitution)</b>을 해요. 대표적으로 <b>나이트로화(nitration)</b>에서는 진한 HNO₃ + 진한 H₂SO₄가 친전자체 <b>NO₂⁺</b>를 만들고, <b>프리델-크래프츠 아실화(Friedel-Crafts acylation)</b>에서는 RCOCl + AlCl₃가 친전자체 <b>RCO⁺</b>를 만들어 벤젠 고리에 결합시켜요.',
    '<b>고분자(polymers)</b>는 이중결합이 열리며 이어지는 <b>첨가 중합(addition polymerisation, 예: 폴리에텐)</b>과 H₂O·HCl 같은 작은 분자가 빠지며 이어지는 <b>축합 중합(condensation polymerisation, 예: 나일론 폴리아마이드, 폴리에스터)</b>으로 나뉘어요. 첨가 고분자는 비극성 C–C 결합이라 생분해가 어렵지만, 축합 고분자는 에스터/아마이드 결합이 <b>가수분해(hydrolysis)</b>될 수 있어요.',
    '<b>아미노산(amino acids)</b>은 한 분자에 염기성 −NH₂기와 산성 −COOH기를 모두 가진 양쪽성 분자예요. 등전점에서는 양성자가 이동한 <b>양쪽성 이온(zwitterion, H₃N⁺−CHR−COO⁻)</b>으로 존재해 녹는점이 높아요. 아미노산들이 축합해 <b>펩타이드 결합(−CONH−)</b>을 이루면 단백질이 되고, 산·알칼리 조건에서 가수분해하면 다시 아미노산으로 돌아가요.'
  ],
  terms: [
    ['delocalised π-electrons', '비편재화 π 전자'],
    ['electrophilic substitution', '친전자성 치환 반응'],
    ['nitration', '나이트로화 (NO₂⁺)'],
    ['Friedel-Crafts acylation', '프리델-크래프츠 아실화 (RCO⁺)'],
    ['addition polymerisation', '첨가 중합'],
    ['condensation polymerisation', '축합 중합'],
    ['zwitterion', '양쪽성 이온'],
    ['peptide bond', '펩타이드 결합 (−CONH−)']
  ],
  sent: 'Benzene undergoes electrophilic substitution rather than addition because preserving the delocalised π-electron ring is energetically favourable.',
  q: [
    [
      'The enthalpy of hydrogenation of cyclohexene is −120 kJ mol⁻¹, whereas for benzene it is −208 kJ mol⁻¹. What does this evidence show?',
      '사이클로헥센의 수소화 엔탈피는 −120 kJ mol⁻¹인데 벤젠은 −208 kJ mol⁻¹이에요. 이 자료가 보여 주는 것은?',
      [
        'Benzene is 152 kJ mol⁻¹ more stable than the theoretical Kekulé structure due to π-electron delocalisation',
        'Benzene contains three localised C=C double bonds that react rapidly with bromine',
        'Benzene is 88 kJ mol⁻¹ less stable than cyclohexene',
        'All carbon–carbon bonds in benzene alternate between single and double lengths'
      ],
      '케쿨레 구조(이중결합 3개)라면 −360 kJ mol⁻¹이어야 하지만 실제는 −208 kJ mol⁻¹로 152 kJ mol⁻¹만큼 덜 방출해요. 그만큼 벤젠이 더 안정하다는 뜻이에요.'
    ],
    [
      'Which electrophile is generated when concentrated HNO₃ reacts with concentrated H₂SO₄ in the nitration of benzene?',
      '벤젠의 나이트로화에서 진한 HNO₃와 진한 H₂SO₄가 반응해 만드는 친전자체는?',
      [
        'NO₂⁺ (nitronium ion)',
        'NO₃⁻ (nitrate ion)',
        'HSO₄⁻ (hydrogensulfate ion)',
        'NO₂⁻ (nitrite ion)'
      ],
      'HNO₃ + 2H₂SO₄ → NO₂⁺ + 2HSO₄⁻ + H₃O⁺ 반응으로 강한 친전자체 NO₂⁺가 만들어져요.'
    ],
    [
      'Which catalyst and reagent are used in Friedel-Crafts acylation of benzene to form phenylethanone?',
      '벤젠의 프리델-크래프츠 아실화로 페닐에탄온을 만들 때 쓰는 시약과 촉매는?',
      [
        'Ethanoyl chloride (CH₃COCl) and anhydrous AlCl₃',
        'Ethanoic acid and dilute NaOH',
        'Chloroethane and aqueous H₂SO₄',
        'Ethanol and acidified K₂Cr₂O₇'
      ],
      '무수 AlCl₃가 CH₃COCl에서 Cl⁻를 떼어 내 CH₃CO⁺(아실륨 이온) 친전자체를 만들고 AlCl₄⁻가 돼요.'
    ],
    [
      'Why are condensation polymers such as nylon and polyesters generally easier to break down chemically than poly(ethene)?',
      '나일론이나 폴리에스터 같은 축합 고분자가 폴리에텐보다 화학적으로 분해하기 쉬운 까닭은?',
      [
        'They contain polar amide or ester linkages that can be hydrolysed',
        'They contain only strong non-polar C–C and C–H bonds',
        'They are formed without eliminating any small molecules',
        'They always dissolve immediately in cold water'
      ],
      '폴리에텐은 비극성 C–C 결합뿐이라 가수분해되지 않지만, 축합 고분자는 극성 에스터/아마이드 결합이 있어 산·염기·효소로 가수분해돼요.'
    ],
    [
      'Why do amino acids have unexpectedly high melting points and dissolve well in water?',
      '아미노산이 예상보다 녹는점이 높고 물에 잘 녹는 까닭은?',
      [
        'They exist as zwitterions with strong electrostatic ionic attractions between oppositely charged groups',
        'They have only weak van der Waals forces between neutral molecules',
        'They form giant covalent lattices like diamond',
        'They contain delocalised metallic electrons'
      ],
      '아미노산은 고체 상태에서 양쪽성 이온(H₃N⁺−CHR−COO⁻)으로 존재하므로 분자 사이에 강한 이온 결합력이 작용해요.'
    ]
  ]
});

/* =====================================================================
   3. 화학(Chemistry) 2학기: c42 전이금속과 착이온 (Topic 12)
   ===================================================================== */
insertEndChem2({
  id: 'c42', s: 'chem', sem: 2,
  t: '전이금속과 착이온', en: 'Transition metals & coordination chemistry',
  body: [
    '<b>전이금속(transition metal)</b>은 <b>부분적으로 채워진 d 부껍질(partially filled d-subshell)을 가진 이온을 하나 이상 형성하는 d-블록 원소</b>예요. 그래서 아연(Zn → Zn²⁺: 3d¹⁰)과 스칸듐(Sc → Sc³⁺: 3d⁰)은 d-블록 원소이지만 전이금속이 아니에요.',
    '전이금속은 3d와 4s 오비탈의 에너지가 비슷해서 <b>다양한 산화수(variable oxidation states)</b>를 가져요(예: Fe²⁺/Fe³⁺, Mn²⁺/Mn⁴⁺/Mn⁷⁺). 덕분에 전자를 주고받거나 표면에 반응물을 흡착시켜 활성화 에너지를 낮추는 뛰어난 <b>촉매(catalyst)</b>로 쓰여요(하버 공정 Fe, 접촉 공정 V₂O₅, H₂O₂ 분해 MnO₂).',
    '<b>착이온(coordination complex)</b>은 중심 금속 이온에 <b>리간드(ligand)</b>가 비공유 전자쌍을 제공해 <b>배위 공유결합(coordinate / dative covalent bond)</b>으로 붙어 만들어져요. 배위수(coordination number)가 6이면 <b>팔면체(octahedral, 예: [Fe(CN)₆]³⁻)</b>, 4이면 <b>사면체(tetrahedral, 예: [CuCl₄]²⁻)</b> 또는 <b>평면 사각형(square planar, 예: 시스플라틴 [Pt(NH₃)₂Cl₂])</b> 구조를 가져요.',
    '전이금속 착이온이 <b>색을 띠는 이유</b>는 리간드가 다가오면 5개의 d 오비탈 에너지가 둘로 갈라지고(<b>리간드장 갈라짐, d-orbital splitting</b>), 가시광선 빛 에너지(<b>ΔE = hν</b>)를 흡수해 낮은 d 오비탈의 전자가 높은 d 오비탈로 이동하는 <b>d–d 전이(d–d electron transition)</b>가 일어나기 때문이에요. 흡수되지 않고 투과·반사된 보색이 우리 눈에 보여요.'
  ],
  terms: [
    ['transition metal', '전이금속'],
    ['variable oxidation states', '다양한 산화수'],
    ['ligand', '리간드 (전자쌍 주개)'],
    ['coordinate bond', '배위 공유결합'],
    ['coordination number', '배위수'],
    ['octahedral / tetrahedral / square planar', '팔면체 / 사면체 / 평면 사각형'],
    ['d-d electron transition', 'd-d 전자 전이'],
    ['cisplatin', '시스플라틴 (항암제 백금 착물)']
  ],
  sent: 'Transition metal complexes are coloured because ligands split the d-orbitals, allowing electrons to absorb visible light in d-d transitions.',
  q: [
    [
      'Why is zinc (Zn, [Ar]3d¹⁰4s²) NOT classified as a transition metal?',
      '아연(Zn)이 d-블록 원소인데도 전이금속으로 분류되지 않는 까닭은?',
      [
        'Its only common ion, Zn²⁺ ([Ar]3d¹⁰), has a completely full d-subshell rather than a partially filled one',
        'It cannot form ionic compounds with non-metals',
        'It has no electrons in its 3d subshell',
        'It does not conduct electricity in the solid state'
      ],
      '전이금속의 정의는 “부분적으로 채워진 d 오비탈을 가진 이온을 형성하는 원소”예요. Zn²⁺는 3d¹⁰으로 가득 차 있어 전이금속이 아니에요.'
    ],
    [
      'What is the oxidation state of iron and the coordination number in the octahedral complex ion [Fe(CN)₆]³⁻?',
      '팔면체 착이온 [Fe(CN)₆]³⁻에서 철(Fe)의 산화수와 배위수는?',
      [
        'Oxidation state +3, coordination number 6',
        'Oxidation state −3, coordination number 6',
        'Oxidation state +3, coordination number 3',
        'Oxidation state +6, coordination number 6'
      ],
      'CN⁻ 리간드 6개가 각각 −1 전하를 가지므로 Fe + 6(−1) = −3 → Fe는 +3이고, 배위결합 6개이므로 배위수는 6이에요.'
    ],
    [
      'Why are aqueous solutions of Zn²⁺ and Sc³⁺ colourless while Cu²⁺(aq) is blue?',
      'Zn²⁺와 Sc³⁺ 수용액은 무색인데 Cu²⁺ 수용액은 파란색인 까닭은?',
      [
        'Zn²⁺ (3d¹⁰) and Sc³⁺ (3d⁰) cannot undergo d–d transitions, whereas Cu²⁺ (3d⁹) absorbs visible light via d–d transitions',
        'Zn²⁺ and Sc³⁺ do not dissolve in water',
        'Cu²⁺ emits blue light by nuclear decay',
        'Water ligands cannot form coordinate bonds with Zn²⁺'
      ],
      'd–d 전이가 일어나려면 낮은 d 오비탈에 전자가 있고 높은 d 오비탈에 빈자리가 있어야 해요. 3d⁰나 3d¹⁰은 전이가 불가능해 무색이에요.'
    ],
    [
      'Which industrial process uses vanadium(V) oxide (V₂O₅) as a heterogeneous catalyst?',
      '산화바나듐(V)(V₂O₅)을 불균일 촉매로 쓰는 산업 공정은?',
      [
        'The Contact process (oxidising SO₂ to SO₃ to make H₂SO₄)',
        'The Haber process (synthesising NH₃ from N₂ and H₂)',
        'Electrolysis of molten aluminium oxide',
        'Cracking of long-chain alkanes'
      ],
      '하버 공정(암모니아)은 철(Fe), 접촉 공정(황산)은 V₂O₅가 촉매예요. V₂O₅는 V(+5) ↔ V(+4)로 산화수가 바뀌며 반응을 도와요.'
    ],
    [
      'Which geometry is adopted by the anticancer platinum complex cisplatin, [Pt(NH₃)₂Cl₂]?',
      '항암제 백금 착물 시스플라틴 [Pt(NH₃)₂Cl₂]의 분자 기하 구조는?',
      [
        'Square planar (coordination number 4)',
        'Octahedral (coordination number 6)',
        'Linear (coordination number 2)',
        'Trigonal planar (coordination number 3)'
      ],
      '배위수 4인 백금(II) 착물 시스플라틴은 평면 사각형(square planar)이며, 두 Cl 리간드가 같은 쪽(cis)에 있어 DNA에 결합해 암세포 분열을 막아요.'
    ]
  ]
});

/* =====================================================================
   4. 화학(Chemistry) 2학기: c43 녹색 화학과 환경 화학 (Topic 13)
   ===================================================================== */
insertEndChem2({
  id: 'c43', s: 'chem', sem: 2,
  t: '녹색 화학과 환경 화학', en: 'Green & environmental chemistry',
  body: [
    '<b>녹색 화학(Green Chemistry)</b>은 유해 물질을 나중에 처리하기보다 아예 <b>처음부터 만들지 않도록 설계하는 12원칙</b>에 바탕을 둬요. 폐기물 예방, <b>높은 원자 경제성(atom economy)</b>, 재생 가능 원료(renewable feedstocks), 안전한 용매(예: 물·초임계 CO₂), 촉매 사용, 생분해성 제품 설계가 핵심이에요.',
    '<b>원자 경제성(atom economy)</b>은 반응물 원자 중 원하는 생성물에 들어가는 질량 비율(%)로, <b>이론적 효율</b>을 뜻해요(첨가 반응은 부산물이 없어 100%). 반면 <b>수득률(percentage yield)</b>은 실제 실험에서 얻은 양의 비율이에요. 수득률이 95%라도 부산물이 많은 반응은 원자 경제성이 낮아 폐기물이 많이 나와요.',
    '<b>기후 변화와 화학</b>: CO₂, CH₄, H₂O 같은 온실기체는 지구가 내보내는 <b>적외선(IR)</b>을 흡수해 결합 진동 에너지로 바꾼 뒤 다시 방출해 지구를 데워요. 이를 줄이기 위해 배출가스의 CO₂를 포집해 지하 지층에 저장하는 <b>탄소 포집·저장(CCS, Carbon Capture and Storage)</b>과 광촉매 CO₂ 환원 기술이 연구되고 있어요.',
    '<b>재생 에너지 기술</b>: <b>수소 연료전지(hydrogen fuel cell)</b>는 2H₂ + O₂ → 2H₂O 반응으로 물만 배출하며 전기를 만들지만, 수소를 화석연료 개질로 얻으면 간접 CO₂가 나오고 저장·운송이 까다로워요. 태양전지(solar cells)와 충전식 리튬이온 배터리도 친환경 전환의 핵심이지만 희소금속 채굴과 재활용 과제가 남아 있어요.'
  ],
  terms: [
    ['12 Principles of Green Chemistry', '녹색 화학 12원칙'],
    ['atom economy', '원자 경제성'],
    ['renewable feedstock', '재생 가능 원료'],
    ['biodegradable polymer', '생분해성 고분자'],
    ['greenhouse gas', '온실기체 (IR 흡수)'],
    ['carbon capture and storage (CCS)', '탄소 포집 및 저장'],
    ['hydrogen fuel cell', '수소 연료전지'],
    ['sustainable development', '지속 가능한 발전']
  ],
  sent: 'High atom economy reduces waste at source because a greater proportion of reactant atoms is incorporated into the desired product.',
  q: [
    [
      'What is the main difference between percentage yield and atom economy?',
      '수득률(percentage yield)과 원자 경제성(atom economy)의 핵심 차이는?',
      [
        'Percentage yield measures practical experimental efficiency, whereas atom economy measures theoretical efficiency from the balanced equation',
        'Atom economy depends on experimental losses during filtration, while percentage yield does not',
        'They always have the exact same numerical value for a given reaction',
        'Atom economy only applies to endothermic reactions'
      ],
      '원자 경제성은 균형 화학반응식만으로 정해지는 이론적 비율이고, 수득률은 실제 실험에서 얼마나 덜 잃고 얻었는지를 재요.'
    ],
    [
      'Which type of organic reaction always has an atom economy of 100%?',
      '항상 원자 경제성이 100%가 되는 반응 유형은?',
      [
        'An addition reaction (only one product is formed)',
        'A substitution reaction (always forms a by-product)',
        'An elimination reaction (releases a small molecule)',
        'Complete combustion of an alkane'
      ],
      '생성물이 딱 하나뿐인 첨가 반응(예: 에텐 + Br₂ → 1,2-다이브로모에탄)은 부산물이 없으므로 원자 경제성이 100%예요.'
    ],
    [
      'How do greenhouse gases such as CO₂ and CH₄ cause global warming at the molecular level?',
      'CO₂와 CH₄ 같은 온실기체가 분자 수준에서 지구 온난화를 일으키는 원리는?',
      [
        'Their polar/asymmetric bonds absorb infrared (IR) radiation emitted by Earth, increasing bond vibration and re-radiating heat',
        'They absorb incoming ultraviolet radiation and split into free radicals in the troposphere',
        'They react exothermically with nitrogen gas in the atmosphere',
        'They reflect all visible sunlight back into space'
      ],
      '온실기체는 지구가 방출하는 적외선(IR)을 흡수해 결합의 신축·굽힘 진동이 커지고, 이 에너지를 사방으로 다시 방출해 대기를 데워요.'
    ],
    [
      'Why is a hydrogen fuel cell not automatically “carbon neutral” even though its exhaust is only water?',
      '수소 연료전지는 배출물이 물뿐인데도 자동으로 “탄소 중립”이 아닌 까닭은?',
      [
        'Producing hydrogen from fossil fuels (steam reforming) or non-renewable electricity still emits CO₂',
        'Hydrogen fuel cells release CO₂ directly from the cathode',
        'Water vapour cannot condense back into liquid water',
        'Fuel cells burn hydrogen in a combustion engine at 2000 °C'
      ],
      '수소 자체는 연소·전기화학 반응에서 물만 나오지만, 그 수소를 천연가스 개질이나 화력발전 전기분해로 만들면 생산 과정에서 CO₂가 배출돼요.'
    ],
    [
      'Which strategy best reflects the Green Chemistry principle of “waste prevention”?',
      '녹색 화학의 “폐기물 예방(waste prevention)” 원칙을 가장 잘 구현한 방법은?',
      [
        'Redesigning the synthesis route to use a catalyst and higher atom economy so fewer by-products form',
        'Incinerating toxic by-products after the reaction finishes',
        'Diluting liquid chemical waste with large volumes of water before disposal',
        'Using excess toxic organic solvents to speed up filtration'
      ],
      '생긴 폐기물을 나중에 처리·희석하는 것보다, 촉매와 높은 원자 경제성 경로로 설계해 애초에 부산물을 줄이는 것이 핵심이에요.'
    ]
  ]
});

/* =====================================================================
   5. LESSONS (개념 해설, 단계, 자주 하는 실수, 긴 답안 팁)
   ===================================================================== */
if (typeof LESSONS !== 'undefined') {
  LESSONS.e27 = {
    why: 'NCUK 경제 1학기 Topic O 단원이에요. 완전경쟁(e7)·독점·과점(e8)과 나란히 비교하는 10점·20점 에세이에 자주 나와요.',
    steps: [
      '독점적 경쟁의 4가지 조건을 먼저 잡아요: 많은 기업, 낮은 진입·퇴출 장벽, 제품 차별화(비가격 경쟁), 약간의 가격 결정력(우하향 AR).',
      '단기 그래프: MC = MR에서 생산량 Q를 정하고, AR > AC이므로 초과이윤 직사각형을 표시해요.',
      '장기 조정: 초과이윤 → 새 기업 진입 → 기존 기업 수요(AR, MR)가 왼쪽으로 이동 → MC = MR인 생산량에서 딱 AR = AC(접선)가 되어 정상이윤만 남아요.',
      '효율성 판정: P > MC(배분적 비효율), AC 최저점 왼쪽 생산(생산적 비효율 = 잉여 생산능력). 하지만 다양성·혁신이라는 장점이 있어요.',
      '경합시장: 기업 수보다 “매몰비용(sunk costs)과 진입·퇴출 장벽이 낮은가”를 봐요. 치고 빠지기(hit-and-run) 위협이 독점 기업의 가격을 눌러요.'
    ],
    miss: [
      '장기 균형 그래프에서 AR을 AC의 최저점에 접하게 그리면 틀려요! AR이 우하향하므로 반드시 AC가 내려가는 구간(최저점 왼쪽)에서 접해야 해요.',
      '경합시장을 “기업이 많은 시장”으로 착각하면 안 돼요. 기업이 1~2개뿐이어도 진입·퇴출 장벽과 매몰비용이 낮으면 경합시장이에요.'
    ],
    essay: '독점적 경쟁과 완전경쟁을 비교할 때는 “효율성(P > MC, 잉여 생산능력) vs 소비자 선택의 다양성(제품 차별화)”의 트레이드오프로 평가(evaluation)를 쓰세요. 경합시장 문제에서는 매몰비용의 크기(예: 항공기 리스 vs 철도 선로)를 현실 사례로 들면 점수가 확 올라가요.'
  };

  LESSONS.c41 = {
    why: '2025–26 NCUK 화학(IFYCH004) 2학기 핵심 유기화학 단원(Topic 10.6–10.8)이에요. 벤젠 메커니즘과 고분자·아미노산 가수분해가 기말고사에 꼭 나와요.',
    steps: [
      '벤젠 안정성 근거 3가지 외우기: ① 모든 C–C 결합 길이가 같음(단일·이중 중간) ② 수소화 엔탈피가 −360이 아닌 −208 kJ mol⁻¹(152 kJ mol⁻¹ 안정화) ③ 브로민수와 첨가 반응 안 함.',
      '친전자성 치환 메커니즘 3단계: ① 친전자체 생성(NO₂⁺ 또는 RCO⁺) ② 벤젠 π 고리에서 친전자체로 굽은 화살표(말굽형 중간체 형성) ③ C–H 결합 전자가 고리로 돌아오며 H⁺ 방출(방향족성 회복) + 촉매 재생.',
      '고분자 구분: C=C 이중결합 모노머 → 첨가 중합(생분해 어려움). −COOH/−OH 또는 −COOH/−NH₂(이작용기) → 축합 중합(H₂O 빠짐, 가수분해 가능).',
      '아미노산 성질: 산성 조건(−NH₃⁺), 중성/등전점(양쪽성 이온 −NH₃⁺ / −COO⁻), 염기성 조건(−COO⁻)으로 구조가 바뀌어요.'
    ],
    miss: [
      '벤젠 치환 중간체(말굽형 고리)를 그릴 때 열린 쪽이 새로 결합한 탄소를 향해야 하고, + 전하를 고리 안에 꼭 표시해야 해요.',
      '나이트로화에서 H₂SO₄는 반응물이 아니라 촉매예요(마지막에 H⁺ + HSO₄⁻ → H₂SO₄로 재생).'
    ],
    essay: '벤젠이 왜 첨가 반응 대신 치환 반응을 하는지 묻는 3~4점 서술형에서는 “delocalised π-electron system”, “thermodynamic stability (152 kJ mol⁻¹)”, “addition would disrupt delocalisation” 세 핵심어를 반드시 넣으세요.'
  };

  LESSONS.c42 = {
    why: '2025–26 NCUK 화학(IFYCH004) Topic 12(26~27주차) 전이금속 단원이에요. 착이온 색깔의 원리(d–d 전이)와 기하 구조, 촉매 작용이 단골 문제예요.',
    steps: [
      '전자배치 주의: Cr([Ar]3d⁵4s¹), Cu([Ar]3d¹⁰4s¹) 예외 기억하고, 이온이 될 때는 항상 4s 전자를 먼저 빼요!',
      '전이금속 판별: 안정한 이온 중 하나라도 3d¹~3d⁹이면 전이금속. Sc³⁺(3d⁰)과 Zn²⁺(3d¹⁰)은 제외돼요.',
      '착이온 해석: 중심 금속 산화수 = (전체 전하) − (리간드 전하 합). 배위수 = 배위 공유결합 총 개수(두자리 리간드는 1개당 결합 2개!).',
      '색깔 설명 4단계: ① 리간드가 d 오비탈 에너지를 갈라놓음(ΔE) ② 전자가 가시광선 빛(ΔE = hν)을 흡수해 높은 d 오비탈로 전이(d–d transition) ③ 흡수되지 않은 보색이 투과·반사되어 눈에 보임 ④ 리간드·산화수·배위수가 바뀌면 ΔE가 바뀌어 색이 달라짐.'
    ],
    miss: [
      '“전이금속이 색을 띠는 이유는 빛을 방출해서”라고 쓰면 감점이에요! 가시광선의 특정 파장을 “흡수(absorb)”하고 나머지 보색이 “투과/반사(transmitted/reflected)”되는 거예요.',
      '착이온 배위수를 리간드 개수로만 세면 틀려요. 에틸렌다이아민(en)이나 옥살레이트(C₂O₄²⁻) 같은 두자리 리간드는 1개당 배위결합 2개를 만들어요.'
    ],
    essay: '촉매 작용을 설명할 때는 “불균일 촉매(흡착 → 결합 약화 → 반응 → 탈착, 예: Fe, V₂O₅)”와 “균일 촉매(다양한 산화수를 이용해 중간체 형성으로 낮은 활성화 에너지 경로 제공, 예: Fe²⁺/Fe³⁺)”를 구분해 쓰세요.'
  };

  LESSONS.c43 = {
    why: '2025–26 NCUK 화학(IFYCH004) 마지막 단원(Topic 13, 28~29주차)이에요. 원자 경제성 계산과 기후 변화·수소 연료전지 평가 문제가 시험 후반부에 잘 나와요.',
    steps: [
      '원자 경제성 = (원하는 생성물 Mr ÷ 모든 반응물 Mr 합) × 100%. 계수(몰비)를 반드시 곱해야 해요!',
      '원자 경제성 vs 수득률 비교: 원자 경제성은 반응식 자체의 설계 효율(부산물 최소화), 수득률은 실험 과정의 손실 최소화예요.',
      '온실효과 메커니즘: 태양 단파(가시광선/UV) 통과 → 지표면 가열 후 장파 적외선(IR) 방출 → 온실기체(CO₂, CH₄, H₂O)가 IR 흡수해 진동 → 재방출로 대기 온도 상승.',
      '에너지 기술 장단점 평가: 수소 연료전지(물만 배출 vs 수소 생산 시 CO₂·고압 저장 위험), CCS(기존 발전소 적용 가능 vs 높은 비용·장기 누출 우려).'
    ],
    miss: [
      '원자 경제성 계산에서 반응식 계수(예: 2NH₃의 2)를 빼먹고 Mr만 넣는 실수가 가장 많아요.',
      '온실기체가 “태양에서 오는 자외선을 막는다(오존층)”와 “지구가 내보내는 적외선을 흡수한다(온실효과)”를 헷갈리면 안 돼요.'
    ],
    essay: '녹색 화학 평가 문제에서는 단순히 “환경에 좋다”라고 쓰지 말고, 12원칙 용어(atom economy, renewable feedstocks, catalysis, energy efficiency, biodegradable)를 2~3개 직접 짚어 비교하세요.'
  };
}

/* =====================================================================
   6. CORE (핵심 떠올리기 질문) & PRE (선수 단원)
   ===================================================================== */
if (typeof CORE !== 'undefined') {
  CORE.e27 = [
    ['독점적 경쟁 시장의 장기 균형에서 기업이 정상이윤만 얻는 이유를 한 문장으로 설명하세요.', '진입 장벽이 낮아 단기 초과이윤을 보고 새 기업이 진입하면서 기존 기업의 AR 곡선이 왼쪽으로 이동해 AR = AC에 접하기 때문이에요.'],
    ['독점적 경쟁의 장기 균형이 생산적·배분적으로 비효율적인 이유를 수식으로 말하세요.', 'P > MC이므로 배분적 비효율이고, AC 최저점의 왼쪽에서 생산하므로 잉여 생산능력(생산적 비효율)이 생겨요.'],
    ['경합시장(contestable market)을 결정짓는 가장 중요한 조건은 무엇인가요?', '기업 수가 아니라 진입·퇴출 장벽과 매몰비용(sunk costs)이 매우 낮아 치고 빠지기(hit-and-run) 진입이 가능하다는 점이에요.'],
    ['독점적 경쟁 기업이 비가격 경쟁(non-price competition)에 집중하는 이유는?', '제품 차별화를 강화해 수요를 더 비탄력적으로 만들고, 가격 인하 경쟁 없이 매출과 브랜드 충성도를 높이기 위해서예요.']
  ];
  CORE.c41 = [
    ['벤젠이 케쿨레 구조보다 152 kJ mol⁻¹ 더 안정한 이유를 설명하세요.', '6개 탄소의 p 오비탈이 겹쳐 고리 위아래에 비편재화된 π 전자 구름을 형성하기 때문이에요.'],
    ['벤젠의 나이트로화와 프리델-크래프츠 아실화에서 만들어지는 친전자체를 각각 쓰세요.', '나이트로화는 NO₂⁺ (HNO₃ + H₂SO₄), 아실화는 RCO⁺ (RCOCl + 무수 AlCl₃)예요.'],
    ['첨가 고분자(폴리에텐)와 축합 고분자(나일론)의 분해성 차이는 왜 생기나요?', '폴리에텐은 비극성 C–C 결합뿐이라 가수분해가 안 되지만, 나일론은 극성 아마이드 결합이 있어 산·염기·효소로 가수분해돼요.'],
    ['아미노산이 상온에서 고체이고 녹는점이 높은 이유는?', '양쪽성 이온(zwitterion, H₃N⁺−CHR−COO⁻)으로 존재해 분자 사이에 강한 정전기적 이온 결합력이 작용하기 때문이에요.']
  ];
  CORE.c42 = [
    ['Zn(아연)이 d-블록 원소인데도 전이금속이 아닌 이유를 전자배치로 말하세요.', '유일한 안정 이온인 Zn²⁺의 전자배치가 [Ar]3d¹⁰으로 d 부껍질이 가득 차 있어 부분적으로 채워진 d 오비탈이 없기 때문이에요.'],
    ['전이금속 착이온이 색을 띠는 원리를 핵심 용어 3개로 설명하세요.', '리간드에 의한 d 오비탈 갈라짐(splitting) → 가시광선 흡수(ΔE = hν)에 의한 d–d 전이 → 흡수되지 않은 보색이 투과·반사되어 보임.'],
    ['배위수가 6일 때와 4일 때 나타나는 착이온 기하 구조를 말하세요.', '배위수 6은 팔면체(octahedral), 배위수 4는 사면체(tetrahedral) 또는 평면 사각형(square planar, 예: 시스플라틴)이에요.'],
    ['하버 공정과 접촉 공정에서 쓰이는 전이금속 촉매를 각각 말하세요.', '하버 공정(암모니아 합성)은 철(Fe), 접촉 공정(황산 제조)은 산화바나듐(V)(V₂O₅)이에요.']
  ];
  CORE.c43 = [
    ['원자 경제성(atom economy) 공식과 100%가 되는 반응 유형을 말하세요.', '(원하는 생성물 Mr 합 ÷ 모든 반응물 Mr 합) × 100%이며, 생성물이 하나뿐인 첨가 반응은 항상 100%예요.'],
    ['온실기체가 지구를 데우는 분자 수준의 원리는 무엇인가요?', '지구가 방출하는 적외선(IR)을 CO₂·CH₄·H₂O의 결합이 흡수해 진동 에너지가 커진 뒤 사방으로 열을 재방출하기 때문이에요.'],
    ['수소 연료전지의 장점 하나와 한계 하나를 말하세요.', '장점은 반응 생성물이 물(H₂O)뿐이라는 점이고, 한계는 수소를 화석연료로 생산하면 CO₂가 나오며 저장·운송이 까다롭다는 점이에요.'],
    ['녹색 화학에서 “폐기물 처리”보다 “폐기물 예방”을 중시하는 이유는?', '부산물이 생긴 뒤 처리하는 비용과 환경 위험을 줄이려면 촉매와 높은 원자 경제성으로 애초에 부산물을 만들지 않는 게 가장 효율적이기 때문이에요.']
  ];
}

if (typeof PRE !== 'undefined') {
  PRE.e27 = ['e7', 'e8'];
  PRE.c41 = ['c11', 'c12'];
  PRE.c42 = ['c1', 'c5'];
  PRE.c43 = ['c3', 'c7'];
}

/* =====================================================================
   7. FML (공식 탭에 추가)
   ===================================================================== */
if (typeof FML !== 'undefined') {
  const addFml = (uid, title, expr, note) => {
    if (!FML[uid]) FML[uid] = [];
    if (!FML[uid].some(r => r[0] === title)) FML[uid].push([title, expr, note]);
  };
  addFml('e27', '독점적 경쟁 이윤 극대화', 'MC = MR', '단기·장기 모두 MC = MR에서 생산량 Q 결정');
  addFml('e27', '독점적 경쟁 장기 균형', 'P = AR = AC  (단, P > MC)', '진입으로 초과이윤 소멸 → 정상이윤, 잉여 생산능력 존재');

  addFml('c41', '벤젠의 비편재화 안정화 에너지', 'ΔH(실제 −208) − ΔH(케쿨레 −360) = +152 kJ mol⁻¹', '실제 벤젠이 이론적 케쿨레 구조보다 152 kJ mol⁻¹ 더 안정');
  addFml('c41', '나이트로늄 친전자체 생성', 'HNO₃ + 2H₂SO₄ → NO₂⁺ + 2HSO₄⁻ + H₃O⁺', '진한 질산 + 진한 황산(촉매), 약 55 °C');
  addFml('c41', '아실륨 친전자체 생성', 'RCOCl + AlCl₃ → RCO⁺ + AlCl₄⁻', '프리델-크래프츠 아실화(무수 AlCl₃ 촉매)');

  addFml('c42', 'd–d 전이 흡수 에너지', 'ΔE = hν = hc ÷ λ', '리간드장 갈라짐 에너지 ΔE가 가시광선 영역일 때 색을 띰');
  addFml('c42', '착이온 산화수 계산', '중심 금속 산화수 = 전체 전하 − Σ(리간드 전하)', '배위수 6: 팔면체 / 배위수 4: 사면체 또는 평면 사각형');

  addFml('c43', '원자 경제성 (Atom economy)', '(원하는 생성물 Mr 합 ÷ 모든 반응물 Mr 합) × 100%', '반응식 계수 포함 · 첨가 반응은 항상 100%');
  addFml('c43', '수소 연료전지 전체 반응', '2H₂(g) + O₂(g) → 2H₂O(l)', '배출물은 물뿐이나 수소 생산·저장 방식에 따라 탄소발자국 달라짐');
}

/* =====================================================================
   8. GRAPHS (독점적 경쟁 장단기 균형 인터랙티브 그래프 monoComp)
   ===================================================================== */
if (typeof GRAPHS !== 'undefined' && !GRAPHS.monoComp) {
  const gl = (pts, c, name = '') => ({ k: 'l', pts, c, name });
  const gd = (x, y, X, Y, old) => ({ k: 'd', x, y, X, Y, old });
  const gr = (x1, y1, x2, y2) => ({ k: 'r', x1, y1, x2, y2 });
  const gt = (x, y, s, c) => ({ k: 't', x, y, s, ...(c ? { c } : {}) });
  GRAPHS.monoComp = {
    s: 'econ',
    t: '독점적 경쟁의 단기 → 장기 균형',
    en: 'Monopolistic competition: short run to long run',
    xl: 'Quantity (Q)', yl: 'Price, Cost, Revenue',
    sc: [
      {
        n: '단기 (초과이윤)',
        cap: '단기에는 MC = MR인 Q₁에서 P₁ > AC₁이므로 색칠된 만큼 초과이윤(abnormal profit)이 생겨요.',
        items: [
          gr(0, 44, 42, 66),
          gl([[6, 86], [88, 22]], 'p', 'AR = D'),
          gl([[6, 86], [52, 10]], 'b', 'MR'),
          gl([[12, 66], [36, 46], [58, 42], [86, 62]], 'a', 'AC'),
          gl([[14, 52], [38, 30], [54, 42], [78, 86]], 'd', 'MC'),
          gd(42, 66, 0, 66), gd(42, 66, 42, 0), gd(42, 44, 0, 44),
          gt(42, 2, 'Q₁'), gt(2, 68, 'P₁'), gt(2, 45, 'AC₁'),
          gt(14, 55, '초과이윤', 'p')
        ]
      },
      {
        n: '장기 (정상이윤)',
        cap: '초과이윤을 보고 새 기업이 진입하면 AR·MR이 왼쪽으로 이동해 Q₂에서 AR = AC(접선)가 돼요. P₂ > MC이고 AC 최저점 왼쪽이라 잉여 생산능력이 남아요.',
        items: [
          gl([[6, 86], [88, 22]], 'g', 'AR₁'),
          gl([[4, 72], [72, 12]], 'p', 'AR₂ = D₂'),
          gl([[4, 72], [40, 8]], 'b', 'MR₂'),
          gl([[12, 66], [36, 46], [58, 42], [86, 62]], 'a', 'AC'),
          gl([[14, 52], [38, 30], [54, 42], [78, 86]], 'd', 'MC'),
          gd(31, 49, 0, 49), gd(31, 49, 31, 0),
          gt(31, 2, 'Q₂'), gt(2, 51, 'P₂=AC'),
          gt(56, 36, 'AC 최저점', 'a')
        ]
      }
    ]
  };
}

/* =====================================================================
   9. HV / HQ (시험형 서술·계산 문제 4개: he40, hc91, hc92, hc93)
   ===================================================================== */
if (typeof HV !== 'undefined' && typeof HQ !== 'undefined' && typeof hqAt === 'function') {
  const P = (u, q, ko, ...c) => ({ u, q, ko, c: c.map(([a, b]) => [1, a, b]) });
  const H = (s, t, q, ko, ...p) => ({ s, t, q, ko, p });
  const added = {
    he40: r => {
      const [mkt, ko] = r.p([
        ['independent coffee shops in a city centre', '도심의 독립 카페 시장'],
        ['local hairdressers in a large town', '동네 미용실 시장'],
        ['artisan bakeries in a suburb', '교외의 수제 빵집 시장']
      ]);
      return H(
        'econ', '독점적 경쟁의 장기 조정과 경합시장',
        `Consider the market for ${mkt}, which has many small firms selling differentiated products and low barriers to entry.`,
        `${ko}은 제품 차별화와 낮은 진입 장벽을 가진 독점적 경쟁 시장이에요.`,
        P('e27', 'Explain how the market adjusts from short-run abnormal profit to long-run equilibrium.', '단기 초과이윤에서 장기 균형으로 바뀌는 과정을 설명하세요.',
          ['진입 유인', 'Short-run abnormal profit (AR > AC at MC = MR) attracts new firms because barriers to entry are low.'],
          ['수요 이동', 'Existing firms lose market share, so each firm’s AR and MR curves shift to the left.'],
          ['장기 균형', 'Entry stops when AR is tangent to AC at the MC = MR output, leaving only normal profit (P = AC).']),
        P('e27', 'Explain why the long-run equilibrium is neither allocatively nor productively efficient.', '장기 균형이 배분적·생산적 효율을 모두 못 이루는 까닭은?',
          ['배분적 비효율', 'Price exceeds marginal cost (P > MC), so society values extra output more than its marginal cost.'],
          ['생산적 비효율', 'The downward-sloping AR curve is tangent to AC to the left of minimum AC, leaving excess capacity.']),
        P('e27', 'Explain how low sunk costs make a market more contestable, even with few incumbent firms.', '기존 기업이 적어도 매몰비용이 낮으면 왜 경합시장이 되나요?',
          ['치고 빠지기', 'Low sunk costs allow potential rivals to enter and exit without large unrecoverable losses (hit-and-run entry).'],
          ['가격 억제', 'The threat of entry forces incumbents to keep prices closer to AC (normal profit) and improve efficiency.'])
      );
    },
    hc91: r => {
      const [prod, reag, elec] = r.p([
        ['nitrobenzene', 'concentrated HNO₃ and concentrated H₂SO₄', 'NO₂⁺'],
        ['phenylethanone', 'ethanoyl chloride (CH₃COCl) and anhydrous AlCl₃', 'CH₃CO⁺']
      ]);
      return H(
        'chem', '벤젠의 안정성과 친전자성 치환',
        `The enthalpy of hydrogenation of cyclohexene is −120 kJ mol⁻¹, while that of benzene is −208 kJ mol⁻¹. Benzene is reacted with ${reag} to form ${prod}.`,
        '벤젠의 수소화 엔탈피 자료와 친전자성 치환 반응 문제예요.',
        P('c41', 'Use the enthalpy data to explain why benzene is more stable than the Kekulé structure.', '엔탈피 자료로 벤젠이 케쿨레 구조보다 안정한 까닭을 설명하세요.',
          ['예상값', 'Three localised C=C bonds would give 3 × (−120) = −360 kJ mol⁻¹.'],
          ['차이 계산', 'Actual value is −208 kJ mol⁻¹, so benzene is 152 kJ mol⁻¹ more stable (delocalisation energy).'],
          ['원인', 'Six p-orbitals overlap to form a delocalised π-electron ring above and below the planar ring.']),
        P('c41', `Identify the electrophile formed from ${reag} and explain why benzene undergoes substitution rather than addition.`, '생성되는 친전자체를 쓰고, 첨가 대신 치환 반응을 하는 까닭을 설명하세요.',
          ['친전자체', `The electrophile is ${elec}.`],
          ['치환 선호', 'Substitution restores the stable delocalised π-ring, whereas addition would disrupt delocalisation and require more energy.']),
        P('c41', 'Explain why polyamides (such as nylon) are more biodegradable than poly(ethene).', '폴리아마이드(나일론)가 폴리에텐보다 생분해되기 쉬운 까닭은?',
          ['폴리에텐', 'Poly(ethene) has only strong, non-polar C–C and C–H bonds that resist hydrolysis.'],
          ['폴리아마이드', 'Polyamides contain polar amide (−CONH−) linkages that can be hydrolysed by acids, alkalis or enzymes.'])
      );
    },
    hc92: r => {
      const [ion, ox, cn, shape, dcnt] = r.p([
        ['[Fe(CN)₆]³⁻', '+3', 6, 'octahedral', '3d⁵'],
        ['[Cu(H₂O)₆]²⁺', '+2', 6, 'octahedral', '3d⁹'],
        ['[CuCl₄]²⁻', '+2', 4, 'tetrahedral', '3d⁹']
      ]);
      return H(
        'chem', '전이금속 착이온의 구조와 색깔',
        `Transition metals form coloured coordination complexes such as ${ion}. In contrast, aqueous Zn²⁺ solutions are colourless.`,
        `착이온 ${ion}의 구조·산화수와 전이금속 착이온이 색을 띠는 원리 문제예요.`,
        P('c42', `State the oxidation state of the metal, the coordination number, and the shape of ${ion}.`, `${ion}에서 금속의 산화수, 배위수, 기하 구조를 쓰세요.`,
          ['산화수', `Metal oxidation state = ${ox}.`],
          ['배위수와 구조', `Coordination number = ${cn}, shape = ${shape}.`]),
        P('c42', `Explain why ${ion} (with a ${dcnt} metal ion) is coloured, whereas Zn²⁺(aq) is colourless.`, `${ion}은 색이 있고 Zn²⁺ 수용액은 무색인 까닭을 설명하세요.`,
          ['d 오비탈 갈라짐', 'Ligands split the 3d orbitals into two energy levels separated by ΔE.'],
          ['d–d 전이', `In ${ion}, an electron absorbs visible light (ΔE = hν) to move from a lower to a higher d orbital; the complementary colour is transmitted.`],
          ['Zn²⁺ 무색', 'Zn²⁺ has a full 3d¹⁰ subshell, so no d–d electron transition can occur.'])
      );
    },
    hc93: r => {
      const [rxn, desMr, totMr, name] = r.p([
        ['Fe₂O₃ + 3CO → 2Fe + 3CO₂', 111.6, 243.6, 'iron (2Fe)'],
        ['C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂', 92.0, 180.0, 'ethanol (2C₂H₅OH)']
      ]);
      const ae = (desMr / totMr * 100).toFixed(1);
      return H(
        'chem', '원자 경제성과 지속 가능한 화학',
        `Consider the industrial reaction: ${rxn}.`,
        '원자 경제성 계산과 녹색 화학·수소 연료전지 평가 문제예요.',
        P('c43', `Calculate the atom economy for producing ${name}.`, `${name} 생산의 원자 경제성을 계산하세요.`,
          ['공식', 'Atom economy = (Mr of desired product ÷ total Mr of reactants) × 100%'],
          ['계산', `(${desMr} ÷ ${totMr}) × 100% = ${ae}%`]),
        P('c43', 'Suggest one way to improve the sustainability of this process using Green Chemistry principles.', '녹색 화학 원칙으로 이 공정의 지속 가능성을 높이는 방법을 제안하세요.',
          ['활용/포집', 'Capture and sell or reuse the CO₂ by-product (e.g. CCS or chemical feedstock), or switch to a higher-atom-economy / renewable route.']),
        P('c43', 'Give one environmental advantage and one limitation of hydrogen fuel cells compared with petrol engines.', '휘발유 엔진과 비교한 수소 연료전지의 환경적 장점 1가지와 한계 1가지를 쓰세요.',
          ['장점', 'Only water (H₂O) is produced at the point of use, with zero tailpipe CO₂ or NOₓ emissions.'],
          ['한계', 'Hydrogen is often produced from fossil fuels (emitting CO₂) and requires high-pressure or cryogenic storage infrastructure.'])
      );
    }
  };
  Object.assign(HV, added);
  for (const id of Object.keys(added)) HQ[id] = hqAt(id, 1);
}

})();
;
/* === NO_NEWTYPE_V1 === */
/* === FM_UNIT_FIX_V1 === */
/* 7과목 전체 모의고사 신유형 문제 은행 (mockextra.js)
   - Integrated Maths (math): mxv_m1 (오류 찾기·교정), mxv_m2 (정규·이항분포 통합 모델링)
   - Technical Maths (tech): mxv_t1 (수치해석·오차 분석), mxv_t2 (공학 1계 미분방정식 모델링)
   - Further Maths (fm): mxv_f1 (행렬 변환·행렬식 진단), mxv_f2 (복소수 드 무아브르·아르강 평면)
   - Economics (econ): mxv_e1 (거시지표·정책 트레이드오프), mxv_e2 (시장실패·정부개입 비교평가)
   - Business Studies (biz): mxv_b1 (재무비율·현금흐름 위기대응), mxv_b2 (의사결정 트리·투자안 평가)
   - Chemistry (chem): mxv_c1 (유기합성·분광학 구조추론), mxv_c2 (실험 오차·적정/엔탈피 보정)
   - Biology (bio): mxv_bi1 (실험설계·오차막대 통계해석), mxv_bi2 (유전·항상성 통합 사례추론)
   mxv 접두사를 사용해 mxMake()의 신유형 우선 출제 엔진에 자동 연동된다. */
// IEN_SAFE55_V1: $…$ 안의 수식 코드를 화면에 쓰는 모양(분수, 위첨자, 기호)으로 바꾼다. mockextra.js와 handextra.js가 함께 쓴다
var TX55 = (() => {
  const W = { times: ' × ', cdot: ' · ', pm: ' ± ', le: ' ≤ ', ge: ' ≥ ', ne: ' ≠ ', approx: ' ≈ ', equiv: ' ≡ ', sim: ' ~ ', to: ' → ', rightarrow: ' → ', Rightarrow: ' ⇒ ', rightleftharpoons: ' ⇌ ', infty: '∞', theta: 'θ', pi: 'π', chi: 'χ', Phi: 'Φ', Psi: 'Ψ', Delta: 'Δ', circ: '°', ominus: '⦵', int: '∫', sum: 'Σ', ln: 'ln ', sin: 'sin ', cos: 'cos ', tan: 'tan ', arctan: 'arctan ', arg: 'arg ', det: 'det ', max: 'max', min: 'min', left: '', right: '', quad: ' ', ',': ' ', '%': '%', ' ': ' ', ';': ' ', '{': '{', '}': '}', '$': '$' };
  const conv = s => { let i = 0;
    const grp = () => { while (s[i] === ' ') i++; if (s[i] === '{') { i++; const r = run('}'); i++; return r; } if (s[i] === '\\') return cmd(); return lt(s[i++] || ''); };
    const raw = () => { const a = s.indexOf('{', i), b = s.indexOf('}', a); i = b + 1; return s.slice(a + 1, b); };
    const lt = c => c === '-' ? '−' : c === '<' ? ' &lt; ' : c === '>' ? ' &gt; ' : c === '=' ? ' = ' : c === '&' ? ', ' : c;
    const cmd = () => { i++; if (s.startsWith('left.', i)) { i += 5; return ''; } const m = /^[a-zA-Z]+|^[\s\S]/.exec(s.slice(i))[0]; i += m.length;
      if (m === 'frac') { const a = grp(), b = grp(); return `<span class="fr"><i>${a}</i><i>${b}</i></span>`; }
      if (m === 'sqrt') { const a = grp(); return [...a].length > 1 ? `√(${a})` : '√' + a; }
      if (m === 'text') return raw(); if (m === 'mathbf') return `<b>${grp()}</b>`; if (m === 'mathbb') { grp(); return 'ℝ'; }
      if (m === 'begin') { raw(); const e = s.indexOf('\\end', i), R = s.slice(i, e).split('\\\\').map(r => r.split('&').map(x => conv(x.trim()))); i = e; raw(); return R[0].length === 1 ? `(${R.map(r => r[0]).join(', ')})` : `<span class="mxr">${R.map(r => `<span>${r.map(x => `<i>${x}</i>`).join('')}</span>`).join('')}</span>`; }
      return m in W ? W[m] : m; };
    const run = end => { let o = ''; while (i < s.length && s[i] !== end) { const c = s[i];
      if (c === '^' || c === '_') { i++; const g = grp(); o = c === '^' && (g === '°' || g === '⦵') ? o.trimEnd() + (g === '°' ? g : '<sup>⦵</sup>') : c === '^' && /^[′']+$/.test(g) ? o + g : o.trimEnd() + (c === '^' ? `<sup>${g}</sup>` : `<sub>${g}</sub>`) + (/(ln|sin|cos|tan|arg|det|Σ|<\/sub>|<\/sup>) ?$/.test(o) && c === '^' ? ' ' : ''); }
      else if (c === '\\') o += cmd(); else if (c === '{') o += grp(); else if (c === "'") { i++; o += '′'; } else { i++; o += lt(c); } } return o; };
    return run('').replace(/(ln|sin|cos|tan|arg|det) (?=[(|])/g, '$1').replace(/(^|[=(,|]|≤|≥|≈|⇒|→|&lt;|&gt;)\s*−\s+/g, '$1 −').replace(/ {2,}/g, ' ').replace(/\( /g, '(').replace(/ \)/g, ')').trim(); };
  const mat = s => s.replace(/\[\[([^\[\]]+)\], \[([^\[\]]+)\]\]/g, (m, a, b) => `<span class="mxr">${[a, b].map(x => `<span>${x.split(', ').map(y => `<i>${y}</i>`).join('')}</span>`).join('')}</span>`), pw = s => s.includes('<svg') ? s : mat(s).replace(/\^\(([^()]*)\)|\^(\d+)/g, (m, a, b) => `<sup>${a ?? b}</sup>`).replace(/(\d(?:\.\d+)?)e([+-])(\d+)(?!\w)/g, (m, a, g, n) => `${a} × 10<sup>${g === '-' ? '−' : ''}${n}</sup>`).replace(/(^|[\s(=,/])-(?=\d)/g, '$1−');
  const t = s => typeof s !== 'string' ? s : !s.includes('$') ? pw(s) : s.replace(/\$((?:\\\$|[^$])+)\$/g, (m, x) => /[\\^_=<>{}|]|^-?[\w(][\w()' ,.*/+-]{0,14}$/.test(x) ? conv(x) : m);
  const deep = o => typeof o === 'string' ? t(o) : Array.isArray(o) ? o.map(deep) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, deep(v)])) : o;
  // 문제마다 맞는 단원(파트 순서대로). 처음에는 다른 단원에 붙어 있어서 안 배운 내용이 나오거나 1학기 시험에 2학기 내용이 섞였다
  const U = Object.fromEntries(`mxv_m1 m3 m3 m3;mxv_m2 n9 n8 n8;mxv_m3 m19;mxv_m4 t1;mxv_m5 n7;mxv_t1 t6;mxv_t2 t10;mxv_t3 t5;mxv_t4 t11;mxv_t5 n4;mxv_f1 x3 x4 x4;mxv_f2 x13;mxv_f3 x7;mxv_f4 x26;mxv_f5 x22;mxv_e1 e13 e13 e22;mxv_e2 e4 e5 e20;mxv_e3 e3;mxv_e4 e26;mxv_e5 e8;mxv_b1 b22 b6 b6;mxv_b2 b8;mxv_b3 b5;mxv_b4 b33;mxv_b5 b4;mxv_c1 c18 c12 c18;mxv_c2 c7 c6 c7;mxv_c3 c25;mxv_c4 c24 c9;mxv_c5 c16;mxv_bi1 bi21 bi21 bi2;mxv_bi2 bi25;mxv_bi3 bi2;mxv_bi4 bi26;mxv_bi5 bi22 bi9;pad_m1 t7;pad_m2 m10;pad_m3 m11;pad_m4 t2;pad_m5 m16;pad_t1 t11;pad_t2 t13;pad_t3 t10;pad_t4 x3;pad_t5 t7;pad_f1 x1;pad_f2 x18;pad_f3 x22;pad_f4 x24;pad_f5 x4;pad_e1 e3;pad_e2 e5;pad_e3 e22 e13 e25;pad_e4 e10;pad_e5 e14;pad_b1 b5;pad_b2 b33;pad_b3 b4 b28 b4;pad_b4 b4;pad_b5 b29 b7;pad_c1 c4;pad_c2 c24 c9 c9;pad_c3 c23;pad_c4 c14;pad_c5 c8;pad_bi1 bi13 bi26 bi26;pad_bi2 bi4;pad_bi3 bi22 bi22 bi23;pad_bi4 bi26;pad_bi5 bi10 bi24`.split(';').map(x => { const [k, ...u] = x.split(' '); return [k, u]; }));
  const fix = (k, h) => { const u = U[k]; if (u) { h.p.forEach((x, i) => { x.u = u[i] || u[u.length - 1]; }); h.s = { m: 'math', n: 'math', t: 'tech', x: 'fm', e: 'econ', c: 'chem', b: /^bi/.test(u[0]) ? 'bio' : 'biz' }[u[0][0]]; } return h; };
  return { t, all: L => Object.fromEntries(Object.entries(L).map(([k, f]) => [k, r => fix(k, deep(f(r)))])) };
})();
(function () {
'use strict';

if (typeof HV === 'undefined' || typeof HQ === 'undefined' || typeof hqAt !== 'function') return;

const P = (u, q, ko, ...c) => ({ u, q, ko, c: c.map(([m, a, b]) => [m, a, b]) });
const H = (s, t, q, ko, ...p) => ({ s, t, q, ko, p });
const hasU = u => typeof UNITS !== 'undefined' && UNITS.some(x => x.id === u);
const pickU = (a, fb) => hasU(a) ? a : fb;

const added = {
  /* ===== 1. Integrated Maths ===== */
  mxv_m1: r => {
    const [a, b] = r.p([[2, 6], [3, 9], [4, 8]]);
    const sol = (b / a).toFixed(2).replace(/\.00$/, '');
    return H(
      'math', '오류 찾기 & 교정 풀이 (로그·미적분)',
      `A student attempts to solve $\\ln(${a}x) - \\ln(x - 1) = \\ln(${b})$ as follows:<br>Line 1: $\\ln(${a}x - x + 1) = \\ln(${b})$<br>Line 2: $${a - 1}x + 1 = ${b}$<br>Line 3: $x = \\frac{${b - 1}}{${a - 1}}$`,
      '학생의 로그 방정식 풀이에서 틀린 단계를 찾아 고치고, 올바른 해와 정의역 조건을 검증하는 오류 찾기 문제예요.',
      P(pickU('m3', 'm1'), 'Identify the error in Line 1 and state the correct logarithm law that should be used.', '1행의 오류를 짚고 올바른 로그 법칙을 쓰세요.',
        [1, '오류 지적', 'The student subtracted inside the logarithm instead of dividing.'],
        [1, '올바른 법칙', 'Use $\\ln A - \\ln B = \\ln\\left(\\frac{A}{B}\\right)$, giving $\\ln\\left(\\frac{' + a + 'x}{x-1}\\right) = \\ln(' + b + ')$.']),
      P(pickU('m3', 'm1'), `Solve the equation correctly for $x$ and verify that your solution satisfies the domain of the original equation.`, '방정식을 바르게 풀고 원래 로그의 정의역 조건을 만족하는지 확인하세요.',
        [1, '식 세우기', `$\\frac{${a}x}{x-1} = ${b} \\Rightarrow ${a}x = ${b}(x - 1)$.`],
        [2, '해 구하기', `$(${b} - ${a})x = ${b} \\Rightarrow x = \\frac{${b}}{${b - a}}$.`],
        [1, '정의역 검증', `Check $x - 1 > 0$ and $${a}x > 0$; since $\\frac{${b}}{${b - a}} > 1$, the solution is valid.`]),
      P(pickU('m10', 'm1'), `Briefly explain why a student must always check candidate solutions when solving logarithmic equations.`, '로그 방정식에서 구한 해를 반드시 검산해야 하는 이유를 설명하세요.',
        [2, '무연근 배제', 'Algebraic rearrangement can introduce extraneous roots where the argument of a logarithm is zero or negative, which is undefined in $\\mathbb{R}$.'])
    );
  },

  mxv_m2: r => {
    const [mu, sd, lim] = r.p([[500, 12, 482], [250, 8, 238], [100, 5, 92]]);
    const z = ((lim - mu) / sd).toFixed(2);
    return H(
      'math', '정규·이항분포 통합 품질관리 모델링',
      `A factory fills bottles with volume $X \\sim N(${mu}, ${sd}^2)$ mL. A bottle is rejected if $X < ${lim}$ mL.`,
      '정규분포로 불량률을 구한 뒤, 이항분포로 표본 검사 확률을 연결하고 모델 가정을 비판하는 실전형 문제예요.',
      P(pickU('m16', 'm14'), `Calculate the standardised score $z$ for $X = ${lim}$ and find $P(X < ${lim})$ to 3 significant figures.`, `$X = ${lim}$의 표준화 값 $z$와 불량 확률 $P(X < ${lim})$을 구하세요.`,
        [1, '표준화 식', `$z = \\frac{${lim} - ${mu}}{${sd}} = ${z}$.`],
        [2, '확률 계산', `Use normal tables/calculator for $\\Phi(${z})$ (approx. $0.0668$ for $z=-1.50$, $0.0548$ for $z=-1.60$).`]),
      P(pickU('m15', 'm14'), 'A quality inspector randomly selects 10 bottles. State the distribution of $Y$, the number of rejected bottles, and write the expression for $P(Y \\ge 2)$.', '10병을 무작위 추출할 때 불량 개수 $Y$의 분포와 $P(Y \\ge 2)$ 식을 쓰세요.',
        [1, '분포 명시', '$Y \\sim B(10, p)$ where $p = P(X < ' + lim + ')$.'],
        [2, '여사건 활용', '$P(Y \\ge 2) = 1 - P(Y = 0) - P(Y = 1) = 1 - (1-p)^{10} - 10p(1-p)^9$.']),
      P(pickU('m15', 'm14'), 'State two assumptions required for the binomial model in part (b) and suggest one real-world reason why an assumption might fail.', '이항분포 모델의 가정 2가지와 현장에서 깨질 수 있는 이유 1가지를 쓰세요.',
        [2, '가정 2가지', 'Constant probability $p$ of rejection for each bottle, and independence between bottles.'],
        [2, '현실 비판', 'Machine calibration may drift over time or consecutive bottles from a faulty nozzle may be correlated (violating independence / constant $p$).'])
    );
  },

  /* ===== 2. Technical Maths ===== */
  mxv_t1: r => {
    const [a, b, n] = r.p([[0, 4, 4], [1, 5, 4]]);
    const h = (b - a) / n;
    return H(
      'tech', '수치적분 오차 분석 & 정밀도 개선',
      `An engineer approximates $I = \\int_{${a}}^{${b}} \\sqrt{x^2 + 4}\\,dx$ using the trapezium rule with $n = ${n}$ strips (step size $h = ${h}$).`,
      '사다리꼴 공식 계산, 곡률(이계도함수)을 이용한 과대·과소 추정 판별, 개선 방안을 묻는 공학 수치해석 문제예요.',
      P(pickU('t11', 't1'), `Write down the trapezium rule formula for $n = ${n}$ strips and compute the estimate to 3 decimal places.`, `$n = ${n}$ 등분 사다리꼴 공식으로 적분 근삿값을 소수 셋째 자리까지 구하세요.`,
        [1, '공식 적용', `$I \\approx \\frac{h}{2}[y_0 + 2(y_1 + y_2 + y_3) + y_4]$ with $h = ${h}$.`],
        [2, '함숫값 계산', `$y = $ ${[0, 1, 2, 3, 4].map(i => Math.sqrt((a + i * h) ** 2 + 4).toFixed(4)).join(', ')}`],
        [1, '최종 근삿값', `$I \\approx$ ${(h / 2 * [0, 1, 2, 3, 4].reduce((z, i) => z + (i % 4 ? 2 : 1) * Math.sqrt((a + i * h) ** 2 + 4), 0)).toFixed(3)}`]),
      P(pickU('t11', 't1'), 'Determine whether this trapezium rule estimate is an overestimate or an underestimate, justifying your answer using concavity.', '이 근삿값이 과대추정인지 과소추정인지 오목·볼록성으로 근거를 대세요.',
        [2, '이계도함수/볼록성', 'For $f(x) = (x^2+4)^{1/2}$, $f\'\'(x) = 4(x^2+4)^{-3/2} > 0$, so the curve is concave upwards (convex).'],
        [1, '판정', 'Chords lie above a concave-up curve, so the trapezium rule gives an overestimate.']),
      P(pickU('t11', 't1'), 'Suggest two ways to obtain a more accurate numerical estimate without finding an analytical antiderivative.', '부정적분을 구하지 않고 수치적분 정확도를 높이는 방법 2가지를 쓰세요.',
        [1, '방법 2가지', 'Increase the number of strips $n$ (decrease $h$), or use Simpson’s rule (parabolic arcs).'])
    );
  },

  mxv_t2: r => {
    const [T0, Tamb, k] = r.p([[90, 20, 0.1], [85, 25, 0.08]]);
    const diff = T0 - Tamb;
    return H(
      'tech', '1계 미분방정식 공학 냉각 모델링',
      `A heated metal component cools according to $\\frac{dT}{dt} = -${k}(T - ${Tamb})$, where $T(0) = ${T0}\\,^{\\circ}\\text{C}$ and $t$ is in minutes.`,
      '변수분리형 미분방정식을 풀어 온도 식을 유도하고, 특정 온도 도달 시간과 장기 극한을 해석하는 문제예요.',
      P(pickU('t12', 't6'), 'Separate the variables and solve the differential equation to express $T$ explicitly in terms of $t$.', '변수분리법으로 미분방정식을 풀어 $T$를 $t$의 식으로 나타내세요.',
        [1, '변수분리', `$\\int \\frac{1}{T - ${Tamb}}\\,dT = \\int -${k}\\,dt \\Rightarrow \\ln|T - ${Tamb}| = -${k}t + C$.`],
        [2, '초기조건 대입', `At $t=0, T=${T0} \\Rightarrow e^C = ${diff}$, so $T(t) = ${Tamb} + ${diff}e^{-${k}t}$.`]),
      P(pickU('t12', 't6'), `Find the time $t$ (to 1 d.p.) for the temperature to drop to $${Tamb + diff / 2}\\,^{\\circ}\\text{C}$.`, `온도가 $${Tamb + diff / 2}\\,^{\\circ}\\text{C}$까지 떨어지는 시간 $t$를 구하세요.`,
        [2, '로그 풀이', `$e^{-${k}t} = 0.5 \\Rightarrow t = \\frac{\\ln 2}{${k}} \\approx ${(Math.log(2) / k).toFixed(1)}$ minutes.`]),
      P(pickU('t12', 't6'), 'Describe the behaviour of $T(t)$ as $t \\to \\infty$ and state one physical limitation of this model.', '$t \\to \\infty$일 때 $T(t)$의 거동과 이 모델의 물리적 한계 1가지를 쓰세요.',
        [2, '극한 해석', `As $t \\to \\infty$, $e^{-${k}t} \\to 0$ so $T \\to ${Tamb}\\,^{\\circ}\\text{C}$ (ambient temperature) asymptotically.`],
        [1, '물리적 한계', 'Assumes constant ambient temperature and uniform temperature inside the component (ignores airflow/radiation changes).'])
    );
  },

  /* ===== 3. Further Maths ===== */
  mxv_f1: r => {
    const [a, b, c, d] = r.p([[2, 1, 1, 3], [3, 1, 2, 2]]);
    const det = a * d - b * c;
    return H(
      'fm', '행렬 변환·넓이 배율 & 특이행렬 진단',
      `A linear transformation $T$ in $\\mathbb{R}^2$ is represented by the matrix $\\mathbf{M} = \\begin{pmatrix} ${a} & ${b} \\\\ ${c} & ${d} \\end{pmatrix}$.`,
      '행렬식·역행렬·도형 넓이 변환과 특이행렬(singular matrix) 조건을 종합적으로 묻는 심화수학 문제예요.',
      P(pickU('x5', 'x1'), 'Calculate $\\det(\\mathbf{M})$ and find $\\mathbf{M}^{-1}$.', '$\\det(\\mathbf{M})$과 역행렬 $\\mathbf{M}^{-1}$을 구하세요.',
        [1, '행렬식', `$\\det(\\mathbf{M}) = (${a})(${d}) - (${b})(${c}) = ${det}$.`],
        [2, '역행렬', `$\\mathbf{M}^{-1} = \\frac{1}{${det}}\\begin{pmatrix} ${d} & ${-b} \\\\ ${-c} & ${a} \\end{pmatrix}$.`]),
      P(pickU('x5', 'x1'), 'A triangle of area $6\\text{ cm}^2$ is transformed by $\\mathbf{M}$. Find the area of the image triangle and state whether orientation is preserved.', '넓이 $6\\text{ cm}^2$인 삼각형의 상의 넓이와 방향 보존 여부를 쓰세요.',
        [2, '넓이 배율', `Image area $= |\\det(\\mathbf{M})| \\times 6 = ${Math.abs(det) * 6}\\text{ cm}^2$.`],
        [1, '방향 보존', `Since $\\det(\\mathbf{M}) = ${det} > 0$, orientation is preserved.`]),
      P(pickU('x5', 'x1'), `Suppose the bottom-right entry $${d}$ is replaced by $k$. Find the value of $k$ for which $\\mathbf{M}$ is singular and describe the geometric effect of $T$ in that case.`, `우하단 성분 $${d}$를 $k$로 바꿀 때 특이행렬이 되는 $k$값과 기하학적 의미를 쓰세요.`,
        [2, '특이 조건', `$${a}k - (${b})(${c}) = 0 \\Rightarrow k = \\frac{${b * c}}{${a}}$.`],
        [2, '기하학적 의미', 'The plane collapses onto a straight line through the origin (area scale factor is 0, no inverse exists).'])
    );
  },

  mxv_f2: r => {
    const [, ang] = r.p([[16, 120], [8, 90]]);
    return H(
      'fm', '복소수 드 무아브르 & 아르강 평면 기하',
      `Consider the complex equation $z^3 = 8(\\cos ${ang}^\\circ + i\\sin ${ang}^\\circ)$.`,
      '드 무아브르 정리로 복소근 3개를 모두 구하고 아르강 평면 위의 도형 성질을 증명하는 문제예요.',
      P(pickU('x2', 'x1'), `Find all three roots of $z^3 = 8(\\cos ${ang}^\\circ + i\\sin ${ang}^\\circ)$ in polar form $r(\\cos\\theta + i\\sin\\theta)$ with $-180^\\circ < \\theta \\le 180^\\circ$.`, '극형식으로 세 복소근을 모두 구하세요.',
        [1, '크기 r', '$r = 8^{1/3} = 2$.'],
        [3, '편각 3개', `Arguments are $\\frac{${ang}^\\circ + 360^\\circ k}{3}$ for $k = 0, 1, -1$ (spaced by $120^\\circ$).`]),
      P(pickU('x2', 'x1'), 'Describe the geometric figure formed by plotting the three roots on an Argand diagram and calculate its exact area.', '세 근이 아르강 평면에 만드는 도형을 설명하고 정확한 넓이를 구하세요.',
        [2, '도형 성질', 'Vertices of an equilateral triangle inscribed in the circle $|z| = 2$ centred at the origin.'],
        [2, '넓이 계산', 'Area $= 3 \\times \\frac{1}{2}(2)(2)\\sin 120^\\circ = 3\\sqrt{3}$.']),
      P(pickU('x2', 'x1'), 'Without expanding, state the sum of all three roots and justify geometrically.', '전개하지 않고 세 근의 합을 쓰고 기하학적으로 설명하세요.',
        [2, '근의 합 = 0', 'Sum $= 0$ because the three equal-length vectors are symmetrically spaced by $120^\\circ$ around the origin (centroid at 0).'])
    );
  },

  /* ===== 4. Economics ===== */
  mxv_e1: r => {
    const [cpi, unemp, rate] = r.p([['6.4%', '3.9%', '5.25%'], ['5.8%', '4.2%', '4.75%']]);
    return H(
      'econ', '거시경제 지표 진단 & 통화정책 트레이드오프',
      `Country X records CPI inflation of ${cpi} (target 2%), unemployment of ${unemp}, and a central bank base rate of ${rate}.`,
      '실제 거시지표 표를 보고 금리 인상의 전달 경로와 필립스 곡선 트레이드오프, 시차(time lag)를 평가하는 문제예요.',
      P(pickU('e12', 'e9'), 'Explain two transmission mechanisms through which raising interest rates reduces demand-pull inflation.', '금리 인상이 수요견인 인플레이션을 낮추는 전달 경로 2가지를 설명하세요.',
        [2, '소비·투자 감소', 'Higher borrowing costs and mortgage repayments reduce $C$ and $I$, shifting $AD$ left.'],
        [2, '환율 경로', 'Hot money inflows appreciate the currency, making exports dearer and imports cheaper (lower $X - M$ and lower imported inflation).']),
      P(pickU('e14', 'e9'), 'Analyse one macroeconomic conflict (trade-off) that may result from tightening monetary policy.', '긴축 통화정책으로 생길 수 있는 거시경제 목표 간 상충(트레이드오프) 1가지를 분석하세요.',
        [3, '필립스 곡선/성장 둔화', 'Lower $AD$ reduces real GDP growth and raises cyclical unemployment (movement along the short-run Phillips curve).']),
      P(pickU('e14', 'e9'), 'Evaluate whether raising interest rates is the best policy if inflation is mainly cost-push.', '인플레이션이 주로 비용인상형이라면 금리 인상이 최선인지 평가하세요.',
        [3, '평가(한계+대안)', 'Monetary tightening worsens recession/unemployment without fixing supply shocks; time lags (12–18 months) apply; supply-side policies or targeted subsidies may be more effective in the long run.'])
    );
  },

  mxv_e2: r => {
    const [tax, sector] = r.p([['£40 per tonne carbon tax', 'steel and cement production'], ['20% sugar tax', 'sweetened soft drinks']]);
    return H(
      'econ', '시장 실패 & 정부 개입 비교 평가',
      `A government proposes a ${tax} on ${sector} to correct negative externalities of production/consumption.`,
      '외부효과로 인한 사중손실 분석과 조세 개입의 탄력성·역진성·정부실패 평가를 묻는 실전형 문제예요.',
      P(pickU('e5', 'e1'), `Explain why the free market overproduces/overconsumes in ${sector}, referring to MSC, MPC, and welfare loss.`, `${sector}에서 자유시장이 과잉생산·과잉소비하는 이유를 MSC·MPC·후생손실로 설명하세요.`,
        [3, '외부비용 & 후생손실', 'External costs are ignored by private agents ($MSC > MPC$ or $MPB > MSB$), so market output $Q_m > Q_{opt}$, creating a deadweight welfare loss triangle.']),
      P(pickU('e6', 'e5'), `Explain how the ${tax} internalises the externality, and how price elasticity of demand (PED) affects its success.`, `${tax}이 외부효과를 내부화하는 원리와 수요의 가격탄력성(PED)의 영향을 설명하세요.`,
        [2, '내부화', 'Shifts supply left ($MPC$ towards $MSC$), raising price and reducing quantity towards $Q_{opt}$.'],
        [2, 'PED 의존성', 'If demand is price inelastic, quantity falls very little even though tax revenue is high.']),
      P(pickU('e6', 'e5'), 'Evaluate two risks of government failure from this policy.', '이 정책으로 생길 수 있는 정부 실패 위험 2가지를 평가하세요.',
        [3, '정부실패 2가지', 'Information gaps (hard to set the exact Pigouvian tax rate), regressive impact on low-income households, or loss of international competitiveness / black markets.'])
    );
  },

  /* ===== 5. Business Studies ===== */
  mxv_b1: r => {
    const [ca, cl, rev, gp] = r.p([[120, 150, 800, 320], [95, 110, 600, 210]]);
    const cr = (ca / cl).toFixed(2);
    const gpm = (gp / rev * 100).toFixed(1);
    return H(
      'biz', '재무비율 진단 & 현금흐름 위기 대응',
      `BrightLeaf Ltd reports: Revenue £${rev}k, Gross Profit £${gp}k, Current Assets £${ca}k, Current Liabilities £${cl}k. Sales grew 25% this year, but the bank overdraft has doubled.`,
      '유동비율·매출총이익률 계산 → 과다거래(overtrading) 진단 → 단기·장기 자금조달 비교 평가 문제예요.',
      P(pickU('b18', 'b4'), 'Calculate the Current Ratio and Gross Profit Margin, and interpret what the Current Ratio signals.', '유동비율과 매출총이익률을 계산하고 유동비율이 뜻하는 위험을 해석하세요.',
        [2, '비율 계산', `Current ratio $= ${ca} / ${cl} = ${cr}:1$; Gross profit margin $= (${gp}/${rev}) \\times 100 = ${gpm}\\%$.`],
        [2, '유동성 경고', `Current ratio $< 1$ (below the 1.5–2.0 benchmark) means BrightLeaf cannot cover short-term debts from current assets (liquidity risk / possible overtrading).`]),
      P(pickU('b19', 'b18'), 'Explain how a business can be profitable yet suffer a severe cash flow crisis.', '이익이 나는데도 심각한 현금흐름 위기를 겪을 수 있는 이유를 설명하세요.',
        [3, '이익 vs 현금흐름', 'Credit sales count as profit immediately while cash arrives 60–90 days later; rapid growth requires upfront stock/equipment spending before cash inflows arrive.']),
      P(pickU('b17', 'b18'), 'Recommend and justify one short-term and one long-term action to improve liquidity without harming customer loyalty.', '고객 충성도를 해치지 않으면서 유동성을 개선할 단기·장기 대책을 각각 제안하고 평가하세요.',
        [3, '단기·장기 대책 & 평가', 'Short-term: negotiate longer supplier trade credit or invoice factoring (faster cash, small fee). Long-term: issue equity / long-term loan to replace overdraft (reduces immediate pressure, trade-off of dilution/interest).'])
    );
  },

  mxv_b2: r => {
    const [costA, highA, lowA, pH] = r.p([[200, 500, 120, 0.6], [150, 420, 100, 0.7]]);
    const emv = (highA * pH + lowA * (1 - pH)).toFixed(1);
    const net = (emv - costA).toFixed(1);
    return H(
      'biz', '의사결정 트리(Decision Tree) & 투자안 평가',
      `Option A (Launch new product): Initial cost £${costA}k. Probability of high demand = ${pH} (payoff £${highA}k); low demand = ${(1 - pH).toFixed(1)} (payoff £${lowA}k). Option B (Upgrade existing product): Net EMV = £${(Number(net) - 25).toFixed(1)}k with lower risk.`,
      '기대가치(EMV)와 순기대가치 계산 후, 정량적 결과와 정성적 리스크를 종합 평가하는 경영 실전 문제예요.',
      P(pickU('b25', 'b4'), 'Calculate the Expected Monetary Value (EMV) and Net EMV of Option A.', 'Option A의 기대가치(EMV)와 순기대가치(Net EMV)를 계산하세요.',
        [2, 'EMV 계산', `EMV $= (${pH} \\times ${highA}) + (${(1 - pH).toFixed(1)} \\times ${lowA}) = \\text{£}${emv}\\text{k}$.`],
        [2, 'Net EMV 계산', `Net EMV $= ${emv} - ${costA} = \\text{£}${net}\\text{k}$.`]),
      P(pickU('b25', 'b4'), 'Based purely on quantitative data, which option should the firm choose, and why might a risk-averse manager disagree?', '정량적 수치 기준 선택안과 위험회피 성향 경영자가 반대할 수 있는 이유를 쓰세요.',
        [3, '정량 vs 리스크', `Option A has a higher Net EMV (£${net}k vs £${(Number(net) - 25).toFixed(1)}k), but if low demand occurs Option A loses £${costA - lowA}k; probability estimates are subjective.`]),
      P(pickU('b25', 'b4'), 'Evaluate two non-financial (qualitative) factors the board should consider before deciding.', '이사회가 결정 전 검토해야 할 비재무적(정성적) 요인 2가지를 평가하세요.',
        [3, '정성적 평가', 'Alignment with brand identity/corporate objectives, staff skills & capacity, competitor reaction, and ethical/environmental impact on stakeholders.'])
    );
  },

  /* ===== 6. Chemistry ===== */
  mxv_c1: r => {
    const [mr, peaks] = r.p([['60', 'broad peak at 2500–3300 cm⁻¹ and sharp peak at 1710 cm⁻¹'], ['74', 'broad peak at 3200–3550 cm⁻¹ and no peak near 1700 cm⁻¹']]);
    const isAcid = mr === '60';
    return H(
      'chem', '분광학(IR·MS) 구조 추론 & 유기 합성 설계',
      `An unknown organic liquid X has molecular ion peak $m/z = ${mr}$ in its mass spectrum and shows a ${peaks} in its IR spectrum.`,
      '질량분석(MS)과 적외선 분광(IR) 자료로 유기화합물 구조를 추론하고 합성 시약·조건을 설계하는 문제예요.',
      P(pickU('c16', 'c11'), 'Use the IR and mass spectrum data to identify the functional group(s) and deduce a possible structural formula for X.', 'IR·MS 자료로 작용기를 판별하고 가능한 구조식을 추론하세요.',
        [2, 'IR 작용기 해석', isAcid ? 'Broad 2500–3300 cm⁻¹ = O–H (carboxylic acid); sharp 1710 cm⁻¹ = C=O.' : 'Broad 3200–3550 cm⁻¹ = O–H (alcohol); absence of 1700 cm⁻¹ confirms no C=O.'],
        [2, '구조식 추론', isAcid ? 'Ethanoic acid, CH₃COOH ($M_r = 60$).' : 'Butan-1-ol or isomer, C₄H₉OH ($M_r = 74$).']),
      P(pickU('c12', 'c11'), isAcid ? 'State the reagents and conditions needed to synthesise X from ethanol in one step.' : 'State the reagents and conditions to oxidise a primary alcohol isomer of X into a carboxylic acid.', '해당 화합물을 합성(또는 산화)하는 데 필요한 시약과 반응 조건을 쓰세요.',
        [3, '시약·조건', 'Acidified potassium dichromate(VI), K₂Cr₂O₇ / H₂SO₄, heated under reflux (colour changes orange to green).']),
      P(pickU('c16', 'c11'), 'Explain how high-resolution mass spectrometry could distinguish between two molecules with the same integer $M_r$.', '정수 분자량이 같은 두 화합물을 고분해능 질량분석기로 구분하는 원리를 쓰세요.',
        [3, '고분해능 MS 원리', 'Measures exact relative molecular mass to 4 decimal places; different molecular formulae have slightly different exact masses because atomic masses of C, H, O are not exact integers.'])
    );
  },

  mxv_c2: r => {
    const [mW, dT, mol] = r.p([[100, 14.5, 0.025], [150, 11.2, 0.030]]);
    const q = (mW * 4.18 * dT / 1000).toFixed(2);
    const dH = (-Number(q) / mol).toFixed(1);
    return H(
      'chem', '열량계 실험 오차 분석 & % 불확도 계산',
      `In a calorimetry experiment, ${mol} mol of fuel heats ${mW} g of water by $\\Delta T = ${dT}\\,^{\\circ}\\text{C}$ ($c = 4.18\\text{ J g}^{-1}\\text{ K}^{-1}$). The thermometer has uncertainty $\\pm 0.5\\,^{\\circ}\\text{C}$ per reading (two readings taken).`,
      '엔탈피 계산, 온도계 두 번 측정에 따른 % 불확도 계산, 계통오차 원인과 개선안을 묻는 실험형 문제예요.',
      P(pickU('c7', 'c3'), 'Calculate the enthalpy change of combustion $\\Delta H_c$ in $\\text{kJ mol}^{-1}$ (include the sign).', '연소 엔탈피 $\\Delta H_c$를 부호와 함께 $\\text{kJ mol}^{-1}$ 단위로 계산하세요.',
        [2, '열량 q 계산', `$q = mc\\Delta T = ${mW} \\times 4.18 \\times ${dT} = ${q}\\text{ kJ}$.`],
        [2, '몰당 엔탈피', `$\\Delta H_c = -\\frac{${q}}{${mol}} = ${dH}\\text{ kJ mol}^{-1}$ (exothermic, negative sign).`]),
      P(pickU('c6', 'c3'), 'Calculate the percentage uncertainty in $\\Delta T$.', '$\\Delta T$의 백분율 불확도(% uncertainty)를 계산하세요.',
        [2, '불확도 계산', `Total uncertainty $= 2 \\times 0.5 = 1.0\\,^{\\circ}\\text{C}$; $\\%\\text{ uncertainty} = \\frac{1.0}{${dT}} \\times 100 = ${(100 / dT).toFixed(1)}\\%$.`]),
      P(pickU('c7', 'c3'), 'The experimental magnitude of $\\Delta H_c$ is much smaller than the data-book value. Give two reasons and one practical improvement.', '실험값이 문헌값보다 작게 나온 이유 2가지와 실험 개선안 1가지를 쓰세요.',
        [2, '오차 원인 2가지', 'Heat loss to the surroundings/calorimeter, incomplete combustion of fuel, or evaporation of fuel.'],
        [2, '개선안', 'Use a draught shield / insulated lid / bomb calorimeter, or plot a cooling curve to extrapolate maximum $\\Delta T$.'])
    );
  },

  /* ===== 7. Biology ===== */
  mxv_bi1: r => {
    const [enz, opt] = r.p([['catalase', '37 °C'], ['amylase', '40 °C']]);
    return H(
      'bio', '실험 설계·변인 통제 & 오차막대 통계 해석',
      `A student investigates the effect of temperature on the rate of reaction of ${enz}. At 30 °C the mean rate is $18.2 \\pm 1.4\\text{ s}^{-1}$ and at ${opt} it is $20.1 \\pm 1.6\\text{ s}^{-1}$ (error bars show $\\pm 1$ SD).`,
      '변인 통제(독립·종속·통제변인), 표준편차 오차막대 겹침 해석, 실험 개선안을 묻는 탐구형 문제예요.',
      P(pickU('bi2', 'bi1'), 'Identify the independent variable, dependent variable, and two key control variables in this investigation.', '독립변인, 종속변인, 핵심 통제변인 2가지를 쓰세요.',
        [2, '독립/종속변인', 'Independent: temperature; Dependent: rate of enzyme-catalysed reaction.'],
        [2, '통제변인 2가지', 'pH (using a buffer), substrate concentration, enzyme concentration, and equilibration time.']),
      P(pickU('bi2', 'bi1'), 'Using the $\\pm 1$ SD error bars, evaluate whether the difference between 30 °C and ' + opt + ' is statistically significant.', '오차막대($\\pm 1$ SD)를 근거로 두 온도의 차이가 통계적으로 유의한지 평가하세요.',
        [3, '오차막대 해석', 'Ranges overlap (30 °C: 16.8–19.6 vs ' + opt + ': 18.5–21.7), so there is no strong evidence of a statistically significant difference; a statistical test (e.g. t-test) and more repeats are needed.']),
      P(pickU('bi2', 'bi1'), 'Explain what happens to the rate of reaction at 65 °C in terms of enzyme tertiary structure.', '65 °C에서 반응 속도가 급감하는 이유를 효소의 3차 구조로 설명하세요.',
        [3, '변성 메커니즘', 'High kinetic energy breaks hydrogen and ionic bonds maintaining tertiary structure; active site changes shape (denaturation) so enzyme–substrate complexes can no longer form.'])
    );
  },

  mxv_bi2: r => {
    const [cond, horm] = r.p([['Type 1 diabetes', 'insulin'], ['Type 2 diabetes', 'insulin receptors']]);
    return H(
      'bio', '항상성 피드백 & 유전/생리 통합 사례 추론',
      `A patient shows persistently high blood glucose ($14\\text{ mmol dm}^{-3}$) after fasting and glucose present in urine. Clinical tests indicate ${cond}.`,
      '혈당 조절 음성 피드백, 신장 재흡수 한계(당뇨), 질환별 치료 원리를 통합적으로 추론하는 문제예요.',
      P(pickU('bi13', 'bi1'), 'Outline the normal negative feedback mechanism that lowers blood glucose after a meal.', '식후 혈당을 낮추는 정상적인 음성 피드백 과정을 설명하세요.',
        [3, '음성 피드백 단계', 'β-cells in islets of Langerhans detect high glucose and secrete insulin → insulin binds to liver/muscle receptors → increases GLUT4 glucose uptake and glycogenesis (glucose → glycogen), returning blood glucose to set point.']),
      P(pickU('bi13', 'bi1'), 'Explain why glucose appears in this patient’s urine, referring to the proximal convoluted tubule (PCT).', '환자의 소변에서 포도당이 검출되는 이유를 근위세뇨관(PCT)으로 설명하세요.',
        [3, 'PCT 재흡수 포화', 'All glucose is filtered into Bowman’s capsule; in the PCT, carrier/co-transport proteins become saturated at very high filtrate glucose concentration, so excess glucose cannot be reabsorbed and remains in urine.']),
      P(pickU('bi13', 'bi1'), `Contrast the underlying cause and primary management of ${cond} with the other type of diabetes.`, `${cond}의 원인과 관리법을 다른 유형의 당뇨병과 비교해 설명하세요.`,
        [4, '유형 비교', 'Type 1: autoimmune destruction of β-cells (no insulin) → managed with insulin injections & blood glucose monitoring. Type 2: target cells become insulin-resistant → managed with diet, exercise, weight loss, and oral drugs (e.g. metformin).'])
    );
  }
};

Object.assign(HV, TX55.all(added));
for (const id of Object.keys(added)) HQ[id] = hqAt(id, 1);

/* === MOCKEXTRA_V2_UNLIMITED (+21 parametric generators across all 7 subjects) === */
const addedV2 = {
  /* ----- Integrated Maths: mxv_m3 ~ mxv_m5 ----- */
  mxv_m3: r => {
    const a = r(1, 4), b = r(2, 6), u = r(2, 4);
    const area = a * u * u * u + b * u * u;
    const avg = (area / u).toFixed(2).replace(/\.00$/, '');
    return H(
      'math', '정적분 넓이 & 평균값 응용',
      `The velocity of a particle moving in a straight line is given by v(t) = ${3 * a}t² + ${2 * b}t m s⁻¹ for t ≥ 0.`,
      `직선 위를 움직이는 입자의 속도가 v(t) = ${3 * a}t² + ${2 * b}t m s⁻¹ (t ≥ 0)일 때 다음을 구하세요.`,
      P(pickU('m18', 'm1'), `Find the displacement of the particle between t = 0 and t = ${u} seconds using definite integration.`, `정적분을 이용해 t = 0부터 t = ${u}초 사이의 변위를 구하세요.`,
        [2, '부정적분 계산', `∫(${3 * a}t² + ${2 * b}t) dt = ${a}t³ + ${b}t² (+ C)`],
        [2, '상한·하한 대입', `[${a}t³ + ${b}t²]₀^${u} = ${a}(${u})³ + ${b}(${u})² − 0 = ${a * u * u * u} + ${b * u * u} = ${area} m`]),
      P(pickU('m18', 'm1'), `Find the average velocity over [0, ${u}] and the acceleration at t = ${u}.`, `[0, ${u}] 구간 평균 속도와 t = ${u}에서의 가속도를 구하세요.`,
        [2, '평균 속도', `Average velocity = ${area} / ${u} = ${avg} m s⁻¹`],
        [2, '미분으로 가속도', `a(t) = dv/dt = ${6 * a}t + ${2 * b} ⇒ a(${u}) = ${6 * a * u + 2 * b} m s⁻²`])
    );
  },
  mxv_m4: r => {
    const a = r.p([12, 18, 24, 30, 36]), q = r.p([2, 3, 4]), d = r(3, 8);
    const sInf = ((a * q) / (q - 1)).toFixed(2).replace(/\.00$/, '');
    const s10 = 5 * (2 * a + 9 * d);
    return H(
      'math', '등비무한급수 수렴 & 등차수열 비교',
      `A geometric progression has first term a = ${a} and common ratio r = 1/${q}. An arithmetic progression also has first term ${a} and common difference d = ${d}.`,
      `첫째항이 ${a}이고 공비가 1/${q}인 등비수열과, 첫째항이 ${a}이고 공차가 ${d}인 등차수열을 비교하세요.`,
      P(pickU('m10', 'm1'), `State why the geometric series converges and calculate its sum to infinity S∞.`, `등비급수가 수렴하는 조건을 쓰고 무한합 S∞를 구하세요.`,
        [1, '수렴 조건', `|r| = 1/${q} < 1, so the series converges.`],
        [2, '무한합 공식', `S∞ = a / (1 − r) = ${a} / (1 − 1/${q}) = ${a} × ${q}/${q - 1} = ${sInf}`]),
      P(pickU('m10', 'm1'), `Find the sum of the first 10 terms of the arithmetic progression and compare it with S∞.`, `등차수열의 첫 10항의 합 S₁₀을 구하고 S∞와 비교하세요.`,
        [2, '등차수열 합 공식', `S₁₀ = (10/2)[2(${a}) + 9(${d})] = 5 × (${2 * a + 9 * d}) = ${s10}`],
        [1, '비교 결론', `S₁₀ (${s10}) > S∞ (${sInf}) because the arithmetic terms keep growing, while the geometric terms shrink towards 0.`])
    );
  },
  mxv_m5: r => {
    const pA = r.p([0.2, 0.3, 0.4]), pBA = r.p([0.7, 0.8, 0.9]), pBnotA = r.p([0.1, 0.2, 0.25]);
    const pB = +(pA * pBA + (1 - pA) * pBnotA).toFixed(4);
    const pAB = +((pA * pBA) / pB).toFixed(4);
    return H(
      'math', '조건부 확률 & 베이즈 정리 진단',
      `In a quality inspection, ${(pA * 100).toFixed(0)}% of components come from Factory A and the rest from Factory B. A test flags ${(pBA * 100).toFixed(0)}% of Factory A items and ${(pBnotA * 100).toFixed(0)}% of Factory B items.`,
      `부품의 ${(pA * 100).toFixed(0)}%는 A공장, 나머지는 B공장 제품이다. 검사에서 A공장은 ${(pBA * 100).toFixed(0)}%, B공장은 ${(pBnotA * 100).toFixed(0)}%가 표식(flag)을 받는다.`,
      P(pickU('m25', 'm1'), `Calculate the overall probability P(Flag) that a randomly selected component is flagged.`, `임의로 고른 부품이 표식을 받을 전체 확률 P(Flag)를 구하세요.`,
        [2, '전확률 공식', `P(Flag) = ${pA} × ${pBA} + ${(1 - pA).toFixed(1)} × ${pBnotA} = ${(pA * pBA).toFixed(3)} + ${((1 - pA) * pBnotA).toFixed(3)} = ${pB}`]),
      P(pickU('m25', 'm1'), `Given that a component is flagged, find P(Factory A | Flag) to 3 significant figures.`, `표식을 받은 부품이 A공장 제품일 조건부 확률을 유효숫자 3자리로 구하세요.`,
        [3, '베이즈 정리', `P(A | Flag) = (${pA} × ${pBA}) / ${pB} = ${pAB.toPrecision(3)}`])
    );
  },

  /* ----- Technical Maths: mxv_t3 ~ mxv_t5 ----- */
  mxv_t3: r => {
    const V0 = r.p([12, 24, 30, 50]), tau = r.p([2, 4, 5, 10]);
    const tHalf = +(tau * Math.LN2).toFixed(3);
    const vTau = +(V0 * Math.exp(-1)).toFixed(2);
    return H(
      'tech', 'RC 방전 회로 지수 감쇠 모델링',
      `The voltage across a discharging capacitor is modelled by V(t) = ${V0}e^(−t/${tau}) volts, where t is time in seconds.`,
      `방전 중인 축전기 전압이 V(t) = ${V0}e^(−t/${tau}) V일 때 다음을 구하세요.`,
      P(pickU('t10', 't1'), `Calculate the voltage at t = ${tau} s and the initial rate of decay dV/dt at t = 0.`, `t = ${tau}초에서의 전압과 t = 0에서의 초기 감소율 dV/dt를 구하세요.`,
        [2, '시정수 전압', `V(${tau}) = ${V0}e⁻¹ ≈ ${vTau} V`],
        [2, '초기 변화율', `dV/dt = −(${V0}/${tau})e^(−t/${tau}) ⇒ at t = 0, dV/dt = −${(V0 / tau).toFixed(2)} V s⁻¹`]),
      P(pickU('t10', 't1'), `Find the exact time taken for the voltage to halve, and give the answer to 3 s.f.`, `전압이 절반(${V0 / 2} V)으로 줄어드는 정확한 시간과 유효숫자 3자리 값을 구하세요.`,
        [3, '로그 풀이', `e^(−t/${tau}) = 0.5 ⇒ t = ${tau} ln 2 ≈ ${tHalf} s`])
    );
  },
  mxv_t4: r => {
    const ax = r(1, 4), ay = r(-3, 3), az = r(1, 4);
    const bx = r(1, 3), by = r(1, 4), bz = r(-2, 2);
    const dot = ax * bx + ay * by + az * bz;
    const ma2 = ax * ax + ay * ay + az * az, mb2 = bx * bx + by * by + bz * bz;
    const ang = (Math.acos(Math.max(-1, Math.min(1, dot / Math.sqrt(ma2 * mb2)))) * 180 / Math.PI).toFixed(1);
    return H(
      'tech', '3D 공학 벡터 내적 & 사잇각 계산',
      `Two force vectors are given by a = (${ax}, ${ay}, ${az}) and b = (${bx}, ${by}, ${bz}).`,
      `두 힘 벡터 a = (${ax}, ${ay}, ${az}), b = (${bx}, ${by}, ${bz})에 대해 다음을 구하세요.`,
      P(pickU('t16', 't1'), `Compute the scalar (dot) product a · b and the magnitudes |a| and |b|.`, `내적 a · b와 각 벡터의 크기 |a|, |b|를 구하세요.`,
        [2, '내적 계산', `a · b = (${ax})(${bx}) + (${ay})(${by}) + (${az})(${bz}) = ${dot}`],
        [2, '크기 계산', `|a| = √${ma2}, |b| = √${mb2}`]),
      P(pickU('t16', 't1'), `Find the angle θ between a and b in degrees to 1 decimal place.`, `두 벡터 사이의 각 θ를 도(°) 단위 소수 첫째 자리까지 구하세요.`,
        [2, '사잇각 공식', `cos θ = ${dot} / √(${ma2 * mb2}) ⇒ θ ≈ ${ang}°`])
    );
  },
  mxv_t5: r => {
    const k = r(2, 5), c = r(1, 4);
    const val = ((c / k) * Math.exp(k) - (c / (k * k)) * (Math.exp(k) - 1)).toFixed(3);
    return H(
      'tech', '부분적분 공학 신호 해석',
      `Evaluate the integral I = ∫₀¹ ${c === 1 ? '' : c}x e^(${k}x) dx using integration by parts.`,
      `부분적분을 이용해 I = ∫₀¹ ${c === 1 ? '' : c}x e^(${k}x) dx를 구하세요.`,
      P(pickU('t14', 't1'), `Choose u and dv/dx clearly and find the indefinite integral.`, `u와 dv/dx를 설정하고 부정적분을 구하세요.`,
        [2, '부분적분 설정', `u = ${c === 1 ? '' : c}x ⇒ du/dx = ${c}; dv/dx = e^(${k}x) ⇒ v = (1/${k})e^(${k}x)`],
        [2, '부정적분 정리', `(${c}/${k})x e^(${k}x) − (${c}/${k * k})e^(${k}x) + C`]),
      P(pickU('t14', 't1'), `Substitute limits 0 and 1 to give the numerical value to 3 decimal places.`, `0과 1을 대입해 소수 셋째 자리까지 값을 구하세요.`,
        [2, '정적분 계산', `[((${c}/${k}) − (${c}/${k * k}))e^${k}] − [−${c}/${k * k}] ≈ ${val}`])
    );
  },

  /* ----- Further Maths: mxv_f3 ~ mxv_f5 ----- */
  mxv_f3: r => {
    const k = r(2, 6);
    const root = Math.log(k + Math.sqrt(k * k + 1)).toFixed(4);
    return H(
      'fm', '쌍곡선함수 정의 & 대수적 방정식 풀이',
      `Using the exponential definition sinh x = (eˣ − e⁻ˣ)/2, solve sinh x = ${k}.`,
      `지수 정의 sinh x = (eˣ − e⁻ˣ)/2를 이용해 방정식 sinh x = ${k}를 푸세요.`,
      P(pickU('x6', 'x1'), `Rewrite the equation as a quadratic in u = eˣ.`, `u = eˣ에 대한 이차방정식으로 정리하세요.`,
        [2, '이차방정식 변환', `eˣ − e⁻ˣ = ${2 * k} ⇒ u² − ${2 * k}u − 1 = 0`]),
      P(pickU('x6', 'x1'), `Solve for x in exact logarithmic form and explain why one root of u is rejected.`, `u의 한 근을 버리는 이유를 설명하고 x를 정확한 로그 형태로 구하세요.`,
        [3, '양수 근 선택 & 로그', `u = ${k} ± √${k * k + 1}. Since u = eˣ > 0 and ${k} − √${k * k + 1} < 0, reject the negative root ⇒ x = ln(${k} + √${k * k + 1}) ≈ ${root}`])
    );
  },
  mxv_f4: r => {
    const r1 = r(1, 3), r2 = r(4, 6);
    const b = -(r1 + r2), c = r1 * r2;
    const B = (r1 + r2 === 0) ? 0 : 1;
    const A = -B;
    return H(
      'fm', '2계 선형 상미분방정식 초기값 문제',
      `Consider the differential equation d²y/dx² − ${-b} dy/dx + ${c}y = 0 with y(0) = 0 and y'(0) = ${r2 - r1}.`,
      `초기조건 y(0) = 0, y'(0) = ${r2 - r1}을 만족하는 2계 미분방정식 d²y/dx² − ${-b} dy/dx + ${c}y = 0을 푸세요.`,
      P(pickU('x7', 'x1'), `Form the auxiliary equation and write down the general solution.`, `보조방정식을 세우고 일반해를 구하세요.`,
        [2, '보조방정식', `m² − ${-b}m + ${c} = 0 ⇒ (m − ${r1})(m − ${r2}) = 0 ⇒ m = ${r1}, ${r2}`],
        [1, '일반해', `y = A e^(${r1}x) + B e^(${r2}x)`]),
      P(pickU('x7', 'x1'), `Use the initial conditions to find the particular solution.`, `초기조건을 대입해 특수해를 구하세요.`,
        [3, '상수 결정', `y(0) = A + B = 0 ⇒ A = −B; y'(0) = ${r1}A + ${r2}B = (${r2 - r1})B = ${r2 - r1} ⇒ B = 1, A = −1 ⇒ y = e^(${r2}x) − e^(${r1}x)`])
    );
  },
  mxv_f5: r => {
    const a = r(2, 5);
    const xVal = 0.1;
    const approx = +(a * xVal - (a * a * xVal * xVal) / 2 + (a * a * a * xVal * xVal * xVal) / 3).toFixed(5);
    const exact = +Math.log(1 + a * xVal).toFixed(5);
    return H(
      'fm', '매클로린 급수 전개 & 수렴 범위 오차 분석',
      `Expand f(x) = ln(1 + ${a}x) up to the term in x³ and state the range of x for which the series is valid.`,
      `f(x) = ln(1 + ${a}x)를 x³항까지 매클로린 전개하고 수렴 범위를 구하세요.`,
      P(pickU('x7', 'x1'), `Write the Maclaurin expansion up to x³ and state the validity interval.`, `x³항까지 전개식과 수렴 구간을 쓰세요.`,
        [3, '급수 전개 & 수렴 구간', `ln(1 + ${a}x) ≈ ${a}x − (${a * a}/2)x² + (${a * a * a}/3)x³, valid for −1/${a} < x ≤ 1/${a}`]),
      P(pickU('x7', 'x1'), `Use your expansion to estimate ln(${(1 + a * xVal).toFixed(1)}) and compare with the calculator value.`, `x = 0.1을 대입해 ln(${(1 + a * xVal).toFixed(1)})를 근사하고 실제값과 비교하세요.`,
        [2, '근사값·오차', `Approximation ≈ ${approx}, exact ≈ ${exact} (error ≈ ${Math.abs(exact - approx).toFixed(5)})`])
    );
  },

  /* ----- Economics: mxv_e3 ~ mxv_e5 ----- */
  mxv_e3: r => {
    const p1 = r.p([10, 20, 25, 40]), pctP = r.p([10, 20]), pctQ = r.p([-5, -8, -30, -40]);
    const ped = +(pctQ / pctP).toFixed(2);
    const elastic = Math.abs(ped) > 1;
    return H(
      'econ', '가격탄력성(PED) 계산 & 기업 총수입(TR) 전략',
      `A firm raises the price of its product from £${p1} by ${pctP}%, and quantity demanded changes by ${pctQ}%.`,
      `기업이 가격을 £${p1}에서 ${pctP}% 인상하자 수요량이 ${pctQ}% 변했다. 다음을 분석하세요.`,
      P(pickU('e3', 'e1'), `Calculate the PED and classify demand as price elastic or price inelastic.`, `수요의 가격탄력성(PED)을 계산하고 탄력적/비탄력적 여부를 판정하세요.`,
        [2, 'PED 계산·분류', `PED = ${pctQ}% / +${pctP}% = ${ped}. Since |PED| ${elastic ? '> 1 (price elastic)' : '< 1 (price inelastic)'}.`]),
      P(pickU('e3', 'e1'), `Explain the effect on total revenue (TR) and evaluate one limitation of using PED estimates for pricing.`, `총수입(TR) 변화를 설명하고 PED 추정의 한계 한 가지를 평가하세요.`,
        [4, '총수입 & 평가', `${elastic ? 'Demand is elastic, so raising price reduces TR because % fall in Q exceeds % rise in P.' : 'Demand is inelastic, so raising price increases TR because % rise in P exceeds % fall in Q.'} Limitation: ceteris paribus rarely holds (rivals react, consumer incomes change, and PED varies along a linear demand curve).`])
    );
  },
  mxv_e4: r => {
    const pedX = r.p([0.4, 0.6, 0.8]), pedM = r.p([0.3, 0.5, 0.9]);
    const sum = +(pedX + pedM).toFixed(1);
    const ok = sum > 1;
    return H(
      'econ', '환율 평가절하 & 마셜-러너 조건·J-커브 평가',
      `A country's currency depreciates by 12%. Economists estimate |PED of exports| = ${pedX} and |PED of imports| = ${pedM}.`,
      `한 국가의 통화가 12% 절하되었다. 수출 수요 가격탄력성 절댓값이 ${pedX}, 수입 수요 가격탄력성 절댓값이 ${pedM}일 때 분석하세요.`,
      P(pickU('e24', 'e1'), `Apply the Marshall-Lerner condition to predict the long-run effect on the current account balance.`, `마셜-러너 조건을 적용해 장기 경상수지 변화를 예측하세요.`,
        [3, '마셜-러너 판정', `|PEDx| + |PEDm| = ${pedX} + ${pedM} = ${sum} ${ok ? '> 1 ⇒ condition is met; depreciation should improve the current account in the long run.' : '≤ 1 ⇒ condition is NOT met; depreciation is likely to worsen the current account.'}`]),
      P(pickU('e24', 'e1'), `Explain why the short-run effect may differ (J-curve) and note one inflationary risk.`, `단기 효과(J-커브)가 장기과 다른 이유와 인플레이션 위험을 설명하세요.`,
        [3, 'J-커브 & 수입물가', `In the short run, trade contracts and habits make demand inelastic so import spending rises before volumes adjust (J-curve). Higher import prices also trigger cost-push inflation.`])
    );
  },
  mxv_e5: r => {
    const pm = r.p([40, 50, 60]), pc = r.p([25, 30, 35]), qm = r.p([100, 120, 150]), qc = qm + r.p([40, 60, 80]);
    const dwl = 0.5 * (pm - pc) * (qc - qm);
    return H(
      'econ', '독점 후생 손실(DWL) 계산 & 가격차별 조건',
      `Under monopoly, price is £${pm} and output is ${qm} units. Under perfect competition, price would equal MC at £${pc} with output ${qc} units.`,
      `독점 가격은 £${pm}(생산량 ${qm}), 완전경쟁 균형(P = MC)은 £${pc}(생산량 ${qc})일 때 후생 손실과 가격차별을 분석하세요.`,
      P(pickU('e9', 'e1'), `Calculate the deadweight welfare loss (DWL) triangle caused by the monopoly.`, `독점으로 발생하는 사회적 후생 손실(DWL)을 계산하세요.`,
        [2, 'DWL 삼각형 넓이', `DWL = ½ × (Pₘ − P_c) × (Q_c − Qₘ) = ½ × (${pm} − ${pc}) × (${qc} − ${qm}) = £${dwl}`]),
      P(pickU('e9', 'e1'), `State two necessary conditions for third-degree price discrimination and evaluate whether it can benefit consumers.`, `3급 가격차별의 필수 조건 두 가지를 쓰고 소비자 후생에 이익이 될 수 있는지 평가하세요.`,
        [4, '가격차별 조건·평가', `Conditions: (1) market power, (2) ability to segment markets with different PEDs and prevent arbitrage/resale. Evaluation: lower-income/elastic groups may access lower prices and output can expand closer to Qc, though monopolists capture consumer surplus from inelastic buyers.`])
    );
  },

  /* ----- Business Studies: mxv_b3 ~ mxv_b5 ----- */
  mxv_b3: r => {
    const fc = r.p([24000, 36000, 48000]), p = r.p([30, 40, 50]), vc = p - r.p([12, 15, 20]);
    const cm = p - vc, bep = Math.ceil(fc / cm), outQ = bep + r.p([400, 600, 800]);
    const mos = outQ - bep, prof = outQ * cm - fc;
    return H(
      'biz', '손익분기점(BEP)·안전한계(MoS) & 수익성 진단',
      `A manufacturer has fixed costs of £${fc.toLocaleString()}, variable cost £${vc}/unit, selling price £${p}/unit, and current sales of ${outQ.toLocaleString()} units.`,
      `고정비 £${fc.toLocaleString()}, 변동비 £${vc}/개, 판매가 £${p}/개, 현재 판매량 ${outQ.toLocaleString()}개인 제조사를 분석하세요.`,
      P(pickU('b12', 'b1'), `Calculate contribution per unit, break-even output (BEP), margin of safety (MoS), and current profit.`, `단위당 공헌이익, 손익분기점(BEP), 안전한계(MoS), 현재 이익을 구하세요.`,
        [4, 'BEP·MoS·이익 계산', `Contribution = £${p} − £${vc} = £${cm}/unit; BEP = £${fc.toLocaleString()} / £${cm} = ${bep.toLocaleString()} units; MoS = ${outQ - bep} units; Profit = £${prof.toLocaleString()}.`]),
      P(pickU('b12', 'b1'), `Evaluate two limitations of break-even analysis for management decision-making.`, `경영 의사결정에서 손익분기 분석의 한계 두 가지를 평가하세요.`,
        [3, 'BEP 한계 평가', `Assumes all output is sold (zero inventory), constant selling price & linear VC (ignores bulk discounts/overtime), and becomes unreliable for multi-product firms.`])
    );
  },
  mxv_b4: r => {
    const cost = r.p([100000, 120000, 150000]);
    const cf1 = Math.round(cost * 0.4), cf2 = Math.round(cost * 0.45), cf3 = Math.round(cost * 0.5);
    const tot = cf1 + cf2 + cf3, netP = tot - cost;
    const arr = +(((netP / 3) / cost) * 100).toFixed(1);
    const rem = cost - cf1 - cf2;
    const pbM = Math.round((rem / cf3) * 12);
    return H(
      'biz', '투자안 평가 (회수기간·ARR) 의사결정',
      `A project costs £${cost.toLocaleString()} upfront and generates net cash inflows of £${cf1.toLocaleString()} (Yr 1), £${cf2.toLocaleString()} (Yr 2), and £${cf3.toLocaleString()} (Yr 3).`,
      `초기 투자비 £${cost.toLocaleString()}이고 1~3년차 현금유입이 각각 £${cf1.toLocaleString()}, £${cf2.toLocaleString()}, £${cf3.toLocaleString()}인 투자안을 평가하세요.`,
      P(pickU('b15', 'b1'), `Calculate the Payback Period (years and months) and the Accounting Rate of Return (ARR).`, `투자회수기간(년·개월)과 회계적 수익률(ARR)을 계산하세요.`,
        [4, 'Payback & ARR', `After Yr 2 cumulative inflow = £${(cf1 + cf2).toLocaleString()}, remaining = £${rem.toLocaleString()} ⇒ Payback = 2 years ${pbM} months. Total net profit = £${netP.toLocaleString()}, avg annual profit = £${Math.round(netP / 3).toLocaleString()} ⇒ ARR = ${arr}%.`]),
      P(pickU('b15', 'b1'), `Explain why NPV is often preferred over Payback and ARR when interest rates are high.`, `금리가 높을 때 회수기간·ARR보다 순현재가치(NPV)가 선호되는 이유를 설명하세요.`,
        [3, '화폐의 시간가치', `NPV discounts future cash flows to account for the time value of money and opportunity cost of capital, whereas Payback ignores cash flows after payback and ARR ignores timing.`])
    );
  },
  mxv_b5: r => {
    const cap = r.p([2000, 2500, 4000]), outU = Math.round(cap * r.p([0.65, 0.72, 0.85, 0.96]));
    const util = +((outU / cap) * 100).toFixed(1);
    return H(
      'biz', '설비 가동률(Capacity Utilisation) & 운영 전략',
      `A factory has maximum capacity of ${cap.toLocaleString()} units/month and currently produces ${outU.toLocaleString()} units/month.`,
      `월 최대 생산능력 ${cap.toLocaleString()}개, 현재 월 생산량 ${outU.toLocaleString()}개인 공장의 운영 상태를 진단하세요.`,
      P(pickU('b20', 'b1'), `Calculate capacity utilisation (%) and diagnose the main operational risk at this level.`, `설비 가동률(%)을 구하고 현재 수준에서 발생하는 주요 운영 리스크를 진단하세요.`,
        [3, '가동률 계산·진단', `Capacity utilisation = (${outU} / ${cap}) × 100 = ${util}%. ${util >= 90 ? 'Very high utilisation risks machine breakdowns, staff burnout, and inability to accept rush orders.' : 'Spare capacity increases fixed cost per unit, reducing competitiveness and profit margins.'}`]),
      P(pickU('b20', 'b1'), `Recommend and evaluate one method to improve operational efficiency.`, `운영 효율을 높이기 위한 대안 한 가지를 제안하고 장단점을 평가하세요.`,
        [3, '개선 전략 평가', `${util >= 90 ? 'Outsourcing/subcontracting or investing in new machinery (evaluates quality control vs capital cost).' : 'Boosting demand via targeted promotion, rationalising excess capacity, or leasing spare space (evaluates brand impact vs redundancy cost).'}`])
    );
  },

  /* ----- Chemistry: mxv_c3 ~ mxv_c5 ----- */
  mxv_c3: r => {
    const pKa = r.p([3.75, 4.76, 4.87]), ha = r.p([0.2, 0.4, 0.5]), aMinus = r.p([0.1, 0.2, 0.4]);
    const ph = +(pKa + Math.log10(aMinus / ha)).toFixed(2);
    return H(
      'chem', '완충용액(Buffer) pH 계산 & 산·염기 첨가 완충 원리',
      `An acidic buffer solution contains ${ha} mol dm⁻³ of weak acid HA (pKa = ${pKa}) and ${aMinus} mol dm⁻³ of its conjugate base A⁻.`,
      `약산 HA(pKa = ${pKa}) ${ha} mol dm⁻³와 짝염기 A⁻ ${aMinus} mol dm⁻³로 만든 완충용액을 분석하세요.`,
      P(pickU('c18', 'c1'), `Calculate the pH of this buffer solution to 2 decimal places.`, `이 완충용액의 pH를 소수 둘째 자리까지 구하세요.`,
        [3, 'Henderson-Hasselbalch', `pH = pKa + log([A⁻]/[HA]) = ${pKa} + log(${aMinus}/${ha}) = ${ph}`]),
      P(pickU('c18', 'c1'), `Explain, with an equation, how this buffer resists pH change when a small amount of H⁺ is added.`, `소량의 H⁺를 넣었을 때 pH 변화가 억제되는 원리를 반응식과 함께 설명하세요.`,
        [3, '완충 메커니즘', `Added H⁺ reacts with the large reservoir of conjugate base: A⁻ + H⁺ → HA. Equilibrium shifts left, removing most added H⁺ so the [HA]/[A⁻] ratio and pH change only slightly.`])
    );
  },
  mxv_c4: r => {
    const a0 = r.p([2.0, 3.0]), b0 = r.p([2.0, 3.0]), x = r.p([0.5, 0.8, 1.0]);
    const eqA = +(a0 - x).toFixed(2), eqB = +(b0 - x).toFixed(2), eqC = +(2 * x).toFixed(2);
    const kc = +((eqC * eqC) / (eqA * eqB)).toFixed(2);
    return H(
      'chem', '화학평형 Kc 계산 & 르샤틀리에 산업 조건',
      `For the exothermic equilibrium A(g) + B(g) ⇌ 2C(g) (ΔH = −92 kJ mol⁻¹), ${a0} mol A and ${b0} mol B are mixed. At equilibrium, ${eqC} mol of C is formed.`,
      `발열 평형 A(g) + B(g) ⇌ 2C(g) (ΔH = −92 kJ mol⁻¹)에서 A ${a0} mol, B ${b0} mol로 시작해 평형 시 C가 ${eqC} mol 생성되었다.`,
      P(pickU('c16', 'c1'), `Calculate the equilibrium moles of A and B, and determine Kc (explaining why volume V cancels).`, `평형 시 A, B의 몰수와 Kc를 구하고 부피 V가 소거되는 이유를 쓰세요.`,
        [3, 'ICE 표 & Kc', `Eq moles: A = ${eqA}, B = ${eqB}, C = ${eqC}. Since Δn(gas) = 2 − (1 + 1) = 0, V² cancels ⇒ Kc = (${eqC})² / (${eqA} × ${eqB}) = ${kc} (no units).`]),
      P(pickU('c16', 'c1'), `Explain the compromise temperature chosen in industry for this exothermic reaction.`, `이 발열 반응에서 산업상 절충 온도를 쓰는 이유를 설명하세요.`,
        [3, '속도 vs 수율 절충', `Low temperature favours exothermic forward yield (Le Chatelier) but gives a slow rate; high temperature speeds up rate but lowers equilibrium yield ⇒ a compromise moderate temperature + catalyst is used.`])
    );
  },
  mxv_c5: r => {
    const pair = r.p([
      ['Zn²⁺/Zn', -0.76, 'Cu²⁺/Cu', 0.34, 'Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)'],
      ['Mg²⁺/Mg', -2.37, 'Fe²⁺/Fe', -0.44, 'Mg(s) + Fe²⁺(aq) → Mg²⁺(aq) + Fe(s)'],
      ['Fe²⁺/Fe', -0.44, 'Ag⁺/Ag', 0.80, 'Fe(s) + 2Ag⁺(aq) → Fe²⁺(aq) + 2Ag(s)']
    ]);
    const eCell = +(pair[3] - pair[1]).toFixed(2);
    return H(
      'chem', '표준전극전위(E°cell) & 자발성·산화환원 진단',
      `Standard electrode potentials: ${pair[0]} = ${pair[1] > 0 ? '+' : ''}${pair[1]} V; ${pair[2]} = ${pair[3] > 0 ? '+' : ''}${pair[3]} V.`,
      `표준전극전위 ${pair[0]} (${pair[1]} V), ${pair[2]} (${pair[3]} V)로 구성한 전지를 분석하세요.`,
      P(pickU('c22', 'c1'), `Calculate E°cell, identify the anode/cathode, and write the overall spontaneous cell equation.`, `E°cell을 구하고 산화극/환원극과 자발적 전체 반응식을 쓰세요.`,
        [3, 'E°cell & 반응식', `E°cell = E°(cathode) − E°(anode) = (${pair[3]}) − (${pair[1]}) = +${eCell} V (> 0, feasible). Anode (oxidation): ${pair[0]}; Cathode (reduction): ${pair[2]}. Equation: ${pair[4]}`]),
      P(pickU('c22', 'c1'), `State two reasons why a reaction with positive E°cell might still not be observed in practice.`, `E°cell > 0이어도 실제로 반응이 관찰되지 않을 수 있는 이유 두 가지를 쓰세요.`,
        [2, '동역학·비표준 조건', `(1) Very high activation energy (kinetically too slow); (2) Non-standard conditions (concentration ≠ 1.0 mol dm⁻³ or temperature ≠ 298 K).`])
    );
  },

  /* ----- Biology: mxv_bi3 ~ mxv_bi5 ----- */
  mxv_bi3: r => {
    const vmax = r.p([80, 100, 120]), km = r.p([4, 6, 10]);
    const kind = r.p(['competitive', 'non-competitive']);
    return H(
      'bio', '효소 반응속도론 (Vmax, Km) & 저해제 판별',
      `An enzyme-catalysed reaction has Vmax = ${vmax} μmol min⁻¹ and Km = ${km} mmol dm⁻³. A ${kind} inhibitor is then added.`,
      `Vmax = ${vmax} μmol min⁻¹, Km = ${km} mmol dm⁻³인 효소 반응에 ${kind === 'competitive' ? '경쟁적' : '비경쟁적'} 저해제를 넣었을 때 변화를 분석하세요.`,
      P(pickU('bi5', 'bi1'), `Define Km and state the substrate concentration at which reaction rate reaches ${vmax / 2} μmol min⁻¹.`, `Km을 정의하고 반응 속도가 ${vmax / 2} μmol min⁻¹에 도달하는 기질 농도를 쓰세요.`,
        [2, 'Km 정의·해석', `Km is the substrate concentration at which the reaction rate is ½Vmax (${vmax / 2} μmol min⁻¹) ⇒ [S] = ${km} mmol dm⁻³. Lower Km = higher affinity.`]),
      P(pickU('bi5', 'bi1'), `Predict how Vmax and apparent Km change with this ${kind} inhibitor and explain the binding mechanism.`, `이 저해제 첨가 시 Vmax와 겉보기 Km 변화 및 결합 기전을 설명하세요.`,
        [4, '저해제 기전 비교', kind === 'competitive'
          ? `Competitive inhibitor binds reversibly to the active site (similar shape to substrate): apparent Km increases (lower apparent affinity), but Vmax stays ${vmax} μmol min⁻¹ because high [S] outcompetes the inhibitor.`
          : `Non-competitive inhibitor binds to an allosteric site, changing active-site tertiary structure: Vmax decreases below ${vmax} μmol min⁻¹ (cannot be overcome by high [S]), while Km of remaining functional enzymes stays ${km} mmol dm⁻³.`])
    );
  },
  mxv_bi4: r => {
    const total = r.p([500, 1000, 2000]), q = r.p([0.2, 0.3, 0.4]);
    const q2 = +(q * q).toFixed(2), p = +(1 - q).toFixed(1), pq2 = +(2 * p * q).toFixed(2);
    const recN = Math.round(total * q2), hetN = Math.round(total * pq2);
    return H(
      'bio', '하디-바인베르크 집단유전학 계산 & 가정 검증',
      `In a population of ${total} organisms, ${recN} individuals express a recessive phenotype (aa).`,
      `총 ${total}개체 집단에서 열성 표현형(aa)이 ${recN}개체 관찰되었다. 대립유전자와 이형접합자 빈도를 구하세요.`,
      P(pickU('bi16', 'bi1'), `Calculate allele frequencies q and p, and estimate the number of heterozygous carriers (Aa).`, `대립유전자 빈도 q, p와 이형접합 보인자(Aa) 개체 수를 계산하세요.`,
        [4, 'Hardy-Weinberg 계산', `q² = ${recN}/${total} = ${q2} ⇒ q = ${q}; p = 1 − ${q} = ${p}; 2pq = 2(${p})(${q}) = ${pq2} ⇒ carriers ≈ ${hetN} individuals.`]),
      P(pickU('bi16', 'bi1'), `State two assumptions required for Hardy-Weinberg equilibrium and explain what happens if selection favours Aa.`, `하디-바인베르크 평형 가정 두 가지와 이형접합자(Aa) 유리 선택 시 결과를 쓰세요.`,
        [3, '가정 & 균형 선택', `Assumptions: large population, random mating, no mutation, no migration, no natural selection. If heterozygotes are favoured (heterozygote advantage), both alleles are maintained in the gene pool.`])
    );
  },
  mxv_bi5: r => {
    const factor = r.p(['CO₂ concentration', 'light intensity', 'temperature']);
    return H(
      'bio', '광합성 제한요인 & 산소해리곡선(보어 효과) 해석',
      `A student investigates how ${factor} affects the rate of photosynthesis in pondweed, and also compares haemoglobin oxygen dissociation curves at high vs low pCO₂.`,
      `${factor}이 광합성 속도에 미치는 영향과 pCO₂ 증가에 따른 헤모글로빈 산소해리곡선(보어 효과)을 분석하세요.`,
      P(pickU('bi10', 'bi1'), `Explain why the rate of photosynthesis eventually plateaus as ${factor} increases.`, `${factor}을 계속 높여도 광합성 속도가 결국 일정해지는(plateau) 이유를 설명하세요.`,
        [3, '제한요인 원리', `Initially ${factor} is the limiting factor so rate increases proportionally; at the plateau, another factor (such as light, CO₂, or temperature/enzyme activity) becomes limiting.`]),
      P(pickU('bi8', 'bi1'), `Describe the Bohr shift at high pCO₂ in respiring muscles and explain its physiological advantage.`, `활발히 호흡하는 근육에서 높은 pCO₂가 일으키는 보어 이동과 생리적 이점을 설명하세요.`,
        [3, '보어 효과', `High CO₂ forms carbonic acid, lowering blood pH and altering haemoglobin's tertiary structure ⇒ curve shifts right (lower O₂ affinity), releasing more O₂ to actively respiring muscle tissues for aerobic respiration.`])
    );
  }
};

Object.assign(HV, TX55.all(addedV2));
for (const id of Object.keys(addedV2)) HQ[id] = hqAt(id, 1);


})();
;
/* === FM_UNIT_FIX_V1 === */
/* 7과목 전체 손으로 푸는 시험형 문제 대개편 신유형 은행 (handextra.js)
   과목당 3가지 핵심 시험 유형 × 7과목 = 21개 랜덤 생성 문제 (pad_* 접두사)
   - Integrated Maths (math): pad_m1 (증명·유도), pad_m2 (그래프·해석), pad_m3 (최적화·응용)
   - Technical Maths (tech): pad_t1 (벡터·기하), pad_t2 (역학·운동), pad_t3 (회로·미방)
   - Further Maths (fm): pad_f1 (증명·귀납), pad_f2 (복소수·자취), pad_f3 (급수·근사)
   - Economics (econ): pad_e1 (탄력성·계산), pad_e2 (그래프·전가), pad_e3 (거시·정책)
   - Business Studies (biz): pad_b1 (손익·재무), pad_b2 (투자·평가), pad_b3 (운영·전략)
   - Chemistry (chem): pad_c1 (적정·화학량론), pad_c2 (평형·반응속도), pad_c3 (열화학·엔탈피)
   - Biology (bio): pad_bi1 (유전·통계), pad_bi2 (세포·수송), pad_bi3 (생태·호흡) */
(function () {
'use strict';

if (typeof HV === 'undefined' || typeof HQ === 'undefined' || typeof hqAt !== 'function') return;

const P = (u, q, ko, ...c) => ({ u, q, ko, c: c.map(([m, a, b]) => [m, a, b]) });
const H = (s, t, q, ko, ...p) => ({ s, t, q, ko, p });
const hasU = u => typeof UNITS !== 'undefined' && UNITS.some(x => x.id === u);
const pickU = (a, fb) => hasU(a) ? a : fb;

const added = {
  /* ===== 1. Integrated Maths ===== */
  pad_m1: r => {
    const k = r.p([2, 3, 4]);
    return H(
      'math', '[증명·유도] 삼각함수 항등식 증명 & 방정식 풀이',
      `Show that $\\frac{\\sin 2\\theta}{1 + \\cos 2\\theta} \\equiv \\tan\\theta$, and use this identity to solve $\\frac{\\sin 2\\theta}{1 + \\cos 2\\theta} = \\frac{1}{${k}}$ for $0^\\circ \\le \\theta \\le 360^\\circ$.`,
      '배각 공식을 이용해 삼각함수 항등식을 증명하고, 그 결과를 써서 주어진 범위의 모든 해를 구하는 Show-That 문제예요.',
      P(pickU('m10', 'm1'), 'Prove the identity $\\frac{\\sin 2\\theta}{1 + \\cos 2\\theta} \\equiv \\tan\\theta$ clearly showing each step.', '배각 공식을 써서 항등식을 단계별로 증명하세요.',
        [1, '분자 배각 공식', '$\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$.'],
        [1, '분모 배각 공식 선택', 'Use $\\cos 2\\theta = 2\\cos^2\\theta - 1$ so $1 + \\cos 2\\theta = 2\\cos^2\\theta$.'],
        [1, '약분 및 결론', '$\\frac{2\\sin\\theta\\cos\\theta}{2\\cos^2\\theta} = \\frac{\\sin\\theta}{\\cos\\theta} = \\tan\\theta$ (for $\\cos\\theta \\ne 0$).']),
      P(pickU('m10', 'm1'), `Hence solve $\\frac{\\sin 2\\theta}{1 + \\cos 2\\theta} = \\frac{1}{${k}}$ for $0^\\circ \\le \\theta \\le 360^\\circ$, giving answers to 1 decimal place.`, '앞의 결과를 이용해 $0^\\circ \\le \\theta \\le 360^\\circ$ 범위의 해를 소수 첫째 자리까지 모두 구하세요.',
        [1, '치환 적용', `Replace LHS with $\\tan\\theta = \\frac{1}{${k}}$.`],
        [2, '주값과 3사분면 해', `Principal value $\\theta_1 = \\arctan(1/${k}) = ${(Math.atan(1 / k) * 180 / Math.PI).toFixed(1)}^\\circ$, second solution $\\theta_2 = \\theta_1 + 180^\\circ = ${(Math.atan(1 / k) * 180 / Math.PI + 180).toFixed(1)}^\\circ$.`]),
      P(pickU('m10', 'm1'), 'State one value of $\\theta$ in $0^\\circ \\le \\theta \\le 360^\\circ$ for which the original LHS is undefined.', '원래 식의 좌변이 정의되지 않는 $\\theta$ 값 1개를 쓰세요.',
        [1, '분모가 0인 지점', '$1 + \\cos 2\\theta = 0 \\Rightarrow \\theta = 90^\\circ$ (or $270^\\circ$).'])
    );
  },

  pad_m2: r => {
    const a = r.p([1, 2, 3]);
    const y0 = 2 * a * a * a;
    return H(
      'math', '[그래프·해석] 3차함수 극값·변곡점 & 개형 분석',
      `A curve has equation $y = x^3 - ${3 * a}x^2 + ${y0}$.`,
      '1계·2계 도함수를 이용해 정류점의 성질, 변곡점, 접선의 방정식을 모두 구하는 종합 미적분 문제예요.',
      P(pickU('m11', 'm1'), 'Find the coordinates of both stationary points and determine the nature of each using $\\frac{d^2y}{dx^2}$.', '두 정류점의 좌표를 구하고 이계도함수로 극대·극소를 판정하세요.',
        [2, '1계 도함수 = 0', `$\\frac{dy}{dx} = 3x^2 - ${6 * a}x = 3x(x - ${2 * a}) = 0 \\Rightarrow x = 0$ or $x = ${2 * a}$.`],
        [2, '좌표 구하기', `At $x = 0$, $y = ${y0}$ (point $(0, ${y0})$); at $x = ${2 * a}$, $y = ${8 * a * a * a - 12 * a * a * a + y0}$ (point $(${2 * a}, ${y0 - 4 * a * a * a})$).`],
        [2, '2계 도함수 판정', `$\\frac{d^2y}{dx^2} = 6x - ${6 * a}$: at $x = 0$ it is $-${6 * a} < 0$ (local maximum); at $x = ${2 * a}$ it is $+${6 * a} > 0$ (local minimum).`]),
      P(pickU('m11', 'm1'), 'Find the coordinates of the point of inflection and the gradient of the tangent at that point.', '변곡점의 좌표와 그 점에서의 접선 기울기를 구하세요.',
        [1, '변곡점 x좌표', `$\\frac{d^2y}{dx^2} = 0 \\Rightarrow x = ${a}$.`],
        [2, '좌표와 기울기', `$y = ${a * a * a - 3 * a * a * a + y0}$, gradient $= 3(${a})^2 - ${6 * a}(${a}) = -${3 * a * a}$.`])
    );
  },

  pad_m3: r => {
    const V = r.p([32, 108, 256]);
    const xOpt = Math.cbrt(2 * V);
    const Smin = (3 * xOpt * xOpt).toFixed(1).replace(/\.0$/, '');
    return H(
      'math', '[최적화·응용] 열린 상자 표면적 최소화 & 검증',
      `An open-top rectangular box with a square base of side $x\\text{ cm}$ and height $h\\text{ cm}$ must hold a fixed volume of $${V}\\text{ cm}^3$.`,
      '제약 조건(부피)을 이용해 변수를 소거한 뒤 표면적의 최솟값을 미분으로 구하고 2계 도함수로 검증하는 문제예요.',
      P(pickU('m12', 'm1'), `Show that the total external surface area $S$ is given by $S = x^2 + \\frac{${4 * V}}{x}$.`, '겉넓이 $S$ 식을 유도해 보이세요.',
        [1, '부피에서 h 표현', `$x^2 h = ${V} \\Rightarrow h = \\frac{${V}}{x^2}$.`],
        [1, '겉넓이 대입', `$S = x^2 + 4xh = x^2 + 4x\\left(\\frac{${V}}{x^2}\\right) = x^2 + \\frac{${4 * V}}{x}$.`]),
      P(pickU('m12', 'm1'), 'Use differentiation to find the value of $x$ that minimises $S$, and calculate the minimum surface area.', '미분으로 $S$가 최소가 되는 $x$와 최소 겉넓이를 구하세요.',
        [2, '도함수 = 0', `$\\frac{dS}{dx} = 2x - \\frac{${4 * V}}{x^2} = 0 \\Rightarrow 2x^3 = ${4 * V} \\Rightarrow x^3 = ${2 * V} \\Rightarrow x = ${xOpt.toFixed(2).replace(/\.00$/, '')}\\text{ cm}$.`],
        [1, '최소 겉넓이', `$S_{\\min} = ${Smin}\\text{ cm}^2$.`]),
      P(pickU('m12', 'm1'), 'Verify that your value of $x$ gives a minimum, and explain why $x > 0$ is required.', '구한 $x$가 최솟값임을 검증하고 $x > 0$ 조건의 의미를 쓰세요.',
        [2, '2계 도함수 검증', `$\\frac{d^2S}{dx^2} = 2 + \\frac{${8 * V}}{x^3} > 0$ for all $x > 0$, confirming a minimum; side length must be positive.`])
    );
  },

  /* ===== 2. Technical Maths ===== */
  pad_t1: r => {
    const k = r.p([2, 3, 4]);
    return H(
      'tech', '[벡터·기하] 3차원 벡터 내적·사잇각 & 수직 조건',
      `Two structural struts in 3D space are represented by vectors $\\mathbf{a} = \\begin{pmatrix} ${k} \\\\ -1 \\\\ 2 \\end{pmatrix}$ and $\\mathbf{b} = \\begin{pmatrix} 1 \\\\ ${k} \\\\ -2 \\end{pmatrix}$.`,
      '3차원 벡터의 크기, 내적, 사잇각을 구하고 수직 조건을 만족하는 미지수를 결정하는 공학 벡터 문제예요.',
      P(pickU('t10', 't1'), 'Calculate $\\mathbf{a} \\cdot \\mathbf{b}$, $|\\mathbf{a}|$, and $|\\mathbf{b}|$ in exact surd form.', '내적 $\\mathbf{a} \\cdot \\mathbf{b}$와 두 벡터의 크기를 정확한 근호 형태로 구하세요.',
        [1, '내적 계산', `$\\mathbf{a}\\cdot\\mathbf{b} = (${k})(1) + (-1)(${k}) + (2)(-2) = -4$.`],
        [2, '크기 계산', `$|\\mathbf{a}| = \\sqrt{${k * k} + 1 + 4} = \\sqrt{${k * k + 5}}$, $|\\mathbf{b}| = \\sqrt{1 + ${k * k} + 4} = \\sqrt{${k * k + 5}}$.`]),
      P(pickU('t10', 't1'), 'Find the acute angle between the lines along $\\mathbf{a}$ and $\\mathbf{b}$ to 1 decimal place.', '두 직선이 이루는 예각을 소수 첫째 자리까지 구하세요.',
        [2, '코사인 공식 적용', `$\\cos\\theta = \\frac{|-4|}{${k * k + 5}} \\Rightarrow \\theta = ${(Math.acos(4 / (k * k + 5)) * 180 / Math.PI).toFixed(1)}^\\circ$.`]),
      P(pickU('t10', 't1'), `A third vector is $\\mathbf{c} = \\begin{pmatrix} 2 \\\\ m \\\\ ${k} \\end{pmatrix}$. Find $m$ such that $\\mathbf{c}$ is perpendicular to $\\mathbf{a}$.`, '$\\mathbf{c}$가 $\\mathbf{a}$와 수직이 되도록 하는 $m$ 값을 구하세요.',
        [2, '수직 조건 a·c = 0', `$2(${k}) + (-1)m + 2(${k}) = 0 \\Rightarrow m = ${4 * k}$.`])
    );
  },

  pad_t2: r => {
    const a0 = r.p([6, 8, 10]);
    const tStop = a0 / 2;
    return H(
      'tech', '[역학·운동] 가변 가속도 적분 & 방향 전환 변위',
      `A robotic arm moves along a straight track with acceleration $a(t) = ${a0} - 4t\\text{ m s}^{-2}$ for $t \\ge 0$. It starts from rest at the origin ($v = 0$, $s = 0$ at $t = 0$).`,
      '가속도를 두 번 적분해 속도·변위 식을 구하고, 최고 속도와 정지 시점의 이동 거리를 계산하는 역학 미적분 문제예요.',
      P(pickU('t8', 't1'), 'Find expressions for velocity $v(t)$ and displacement $s(t)$.', '속도 $v(t)$와 변위 $s(t)$의 식을 구하세요.',
        [2, '속도 적분', `$v(t) = \\int (${a0} - 4t)\\,dt = ${a0}t - 2t^2$ (since $v(0) = 0$).`],
        [2, '변위 적분', `$s(t) = \\int (${a0}t - 2t^2)\\,dt = ${a0 / 2}t^2 - \\frac{2}{3}t^3$ (since $s(0) = 0$).`]),
      P(pickU('t8', 't1'), 'Find the maximum velocity and the time at which it occurs.', '최고 속도와 그 시각을 구하세요.',
        [2, 'a(t) = 0 시점', `$a(t) = 0 \\Rightarrow t = ${a0 / 4}\\text{ s}$; $v_{\\max} = ${(a0 * a0 / 8).toFixed(2).replace(/\.00$/, '')}\\text{ m s}^{-1}$.`]),
      P(pickU('t8', 't1'), 'Find the non-zero time when the arm momentarily comes to rest, and its displacement at that instant.', '로봇 팔이 다시 순간 정지하는 시각($t > 0$)과 그때의 변위를 구하세요.',
        [2, 'v(t) = 0 및 변위 대입', `$v(t) = t(${a0} - 2t) = 0 \\Rightarrow t = ${tStop}\\text{ s}$; $s(${tStop}) = ${((a0 / 2) * tStop * tStop - (2 / 3) * tStop * tStop * tStop).toFixed(2)}\\text{ m}$.`])
    );
  },

  pad_t3: r => {
    const V0 = r.p([12, 24, 36]);
    const tau = r.p([4, 5, 8]);
    const t90 = (tau * Math.log(10)).toFixed(2);
    return H(
      'tech', '[회로·미방] RC 회로 방전 모델 & 시정수 해석',
      `The voltage $V(t)$ (in volts) across a discharging capacitor satisfies $\\frac{dV}{dt} = -\\frac{1}{${tau}}V$ with initial voltage $V(0) = ${V0}\\text{ V}$.`,
      'RC 방전 미분방정식을 풀고 초기 변화율과 전압이 10% 이하로 떨어지는 시간을 구하는 공학 미방 문제예요.',
      P(pickU('t12', 't6'), 'Solve the differential equation to show $V(t) = ' + V0 + 'e^{-t/' + tau + '}$.', '미분방정식을 풀어 $V(t)$ 식을 유도하세요.',
        [2, '변수분리·적분', `$\\int \\frac{1}{V}\\,dV = -\\frac{1}{${tau}}\\int dt \\Rightarrow \\ln V = -\\frac{t}{${tau}} + C$.`],
        [1, '초기조건 적용', `$V(0) = ${V0} \\Rightarrow e^C = ${V0} \\Rightarrow V(t) = ${V0}e^{-t/${tau}}$.`]),
      P(pickU('t12', 't6'), 'Calculate the initial rate of voltage decay and the voltage after one time constant ($t = ' + tau + '\\text{ s}$).', '초기 전압 감소율과 1 시정수($t = ' + tau + '\\text{ s}$) 후 전압을 구하세요.',
        [1, '초기 변화율', `$\\left.\\frac{dV}{dt}\\right|_{t=0} = -\\frac{${V0}}{${tau}} = -${(V0 / tau).toFixed(2).replace(/\.00$/, '')}\\text{ V s}^{-1}$.`],
        [1, '1 시정수 후 전압', `$V(${tau}) = ${V0}e^{-1} \\approx ${(V0 / Math.E).toFixed(2)}\\text{ V}$ (36.8% of initial).`]),
      P(pickU('t12', 't6'), 'Find the time $t$ (to 2 d.p.) for the voltage to drop to 10% of its initial value.', '전압이 초기값의 10%로 떨어지는 시간 $t$를 구하세요.',
        [2, '지수방정식 풀이', `$e^{-t/${tau}} = 0.1 \\Rightarrow t = ${tau}\\ln 10 \\approx ${t90}\\text{ s}$.`])
    );
  },

  /* ===== 3. Further Maths ===== */
  pad_f1: r => {
    const mode = r.p([0, 1]);
    return H(
      'fm', '[증명·귀납] 수학적 귀납법 4단계 완전 증명',
      mode === 0
        ? 'Prove by mathematical induction that for all positive integers $n \\ge 1$, $\\sum_{r=1}^{n} r(r+1) = \\frac{1}{3}n(n+1)(n+2)$.'
        : 'Prove by mathematical induction that $f(n) = 5^n - 1$ is divisible by $4$ for all positive integers $n \\ge 1$.',
      '기저 단계(Base case) → 귀납 가정(Assumption) → 귀납 단계(Inductive step) → 결론 문장까지 NCUK 채점 기준 4단계를 완벽히 쓰는 증명 문제예요.',
      P(pickU('x4', 'x1'), 'Verify the base case $n = 1$.', '$n = 1$일 때 성립함을 보이세요.',
        [1, '기저 단계', mode === 0 ? 'LHS $= 1(2) = 2$; RHS $= \\frac{1}{3}(1)(2)(3) = 2$. True for $n = 1$.' : '$f(1) = 5^1 - 1 = 4$, which is divisible by $4$. True for $n = 1$.']),
      P(pickU('x4', 'x1'), 'State the inductive hypothesis and complete the inductive step for $n = k + 1$.', '귀납 가정을 명시하고 $n = k + 1$일 때 성립함을 대수적으로 증명하세요.',
        [1, '귀납 가정', mode === 0 ? 'Assume true for $n = k$: $\\sum_{r=1}^{k} r(r+1) = \\frac{1}{3}k(k+1)(k+2)$.' : 'Assume $5^k - 1 = 4m$ for some integer $m$.'],
        [3, '귀납 단계 전개', mode === 0
          ? 'Add $(k+1)(k+2)$: $\\frac{1}{3}k(k+1)(k+2) + (k+1)(k+2) = \\frac{1}{3}(k+1)(k+2)(k+3)$.'
          : '$f(k+1) - f(k) = 5^{k+1} - 5^k = 4 \\cdot 5^k$ (or $5(4m+1) - 1 = 20m + 4 = 4(5m+1)$), which is a multiple of $4$.']),
      P(pickU('x4', 'x1'), 'Write a rigorous concluding statement for the proof by induction.', '수학적 귀납법의 결론 문장을 정확히 쓰세요.',
        [1, '결론 문장', 'Since the result holds for $n = 1$ and true for $n = k \\Rightarrow$ true for $n = k+1$, by mathematical induction it holds for all integers $n \\ge 1$.'])
    );
  },

  pad_f2: r => {
    const c = r.p([4, 6, 8]);
    const rad = c / 2;
    return H(
      'fm', '[복소수·자취] 아르강 평면 원과 수직이등분선 자취',
      `On an Argand diagram, the locus $C_1$ is defined by $|z - ${c}| = ${rad}$ and the locus $C_2$ is defined by $|z| = |z - ${c}|$.`,
      '복소수 방정식을 아르강 평면 위의 기하학적 도형으로 해석하고, 교점과 최대·최소 편각을 구하는 문제예요.',
      P(pickU('x2', 'x1'), 'Describe the geometric shapes of $C_1$ and $C_2$ clearly (centre/radius or line equation).', '$C_1$과 $C_2$가 나타내는 도형을 중심·반지름 또는 직선 방정식으로 설명하세요.',
        [2, 'C1 원 설명', `$C_1$ is a circle with centre $(${c}, 0)$ and radius $${rad}$.`],
        [2, 'C2 수직이등분선', `$C_2$ is the perpendicular bisector of $(0,0)$ and $(${c},0)$, i.e. the vertical line $x = ${rad}$.`]),
      P(pickU('x2', 'x1'), 'Find the exact Cartesian form of the point(s) of intersection of $C_1$ and $C_2$.', '$C_1$과 $C_2$의 교점을 직교좌표(복소수 $x + iy$)로 구하세요.',
        [2, '교점 대입', `Substitute $x = ${rad}$ into $(x - ${c})^2 + y^2 = ${rad * rad} \\Rightarrow (-${rad})^2 + y^2 = ${rad * rad} \\Rightarrow y = 0$. Tangent point $z = ${rad}$ (single point of contact).`]),
      P(pickU('x2', 'x1'), 'For points $z$ on $C_1$, find the maximum possible value of $\\arg(z)$ in exact radians.', '$C_1$ 위의 점 $z$에 대해 $\\arg(z)$의 최댓값을 정확한 라디안으로 구하세요.',
        [2, '접선 직각삼각형', `Right triangle with hypotenuse ${c} and opposite radius ${rad}: $\\sin\\theta = \\frac{${rad}}{${c}} = \\frac{1}{2} \\Rightarrow \\max\\arg(z) = \\frac{\\pi}{6}$.`])
    );
  },

  pad_f3: r => {
    const a = r.p([2, 3]);
    return H(
      'fm', '[급수·근사] 매클로린 급수 유도 & 근사 오차 평가',
      `Consider the function $f(x) = \\ln(1 + ${a}x)$ for $|x| < \\frac{1}{${a}}$.`,
      '고계도함수를 계산해 매클로린 급수를 직접 유도하고, 주어진 $x$에서의 근사값과 수렴 반경을 판단하는 문제예요.',
      P(pickU('x7', 'x1'), 'Find $f(0)$, $f\'(0)$, $f\'\'(0)$, and $f\'\'\'(0)$, and hence write the Maclaurin expansion up to the $x^3$ term.', '3계 도함수까지 구해 $x^3$ 항까지 매클로린 전개를 쓰세요.',
        [2, '도함수 계산', `$f(0)=0$, $f'(x)=\\frac{${a}}{1+${a}x} \\Rightarrow f'(0)=${a}$, $f''(x)=-\\frac{${a * a}}{(1+${a}x)^2} \\Rightarrow f''(0)=-${a * a}$, $f'''(0)=${2 * a * a * a}$.`],
        [2, '급수 대입', `$\\ln(1+${a}x) \\approx ${a}x - \\frac{${a * a}}{2}x^2 + \\frac{${a * a * a}}{3}x^3$.`]),
      P(pickU('x7', 'x1'), 'Use your expansion to approximate $\\ln(1.' + a + ')$ to 4 decimal places.', '구한 전개식으로 $\\ln(1.' + a + ')$을 소수 넷째 자리까지 근사하세요.',
        [2, 'x = 0.1 대입', `Put $x = 0.1$: $${(a * 0.1 - (a * a / 2) * 0.01 + (a * a * a / 3) * 0.001).toFixed(4)}$.`]),
      P(pickU('x7', 'x1'), `Explain why this series cannot be used to approximate $\\ln(${a + 2})$ by setting $x = 1$.`, '$x = 1$을 대입해 $\\ln(' + (a + 2) + ')$을 근사할 수 없는 이유를 설명하세요.',
        [1, '수렴 범위 초과', `$x = 1$ lies outside the interval of convergence $-\\frac{1}{${a}} < x \\le \\frac{1}{${a}}$, so the series diverges.`])
    );
  },

  /* ===== 4. Economics ===== */
  pad_e1: r => {
    const p1 = r.p([10, 20]), p2 = p1 * 1.2, q1 = 1000, q2 = r.p([920, 720]);
    const ped = (((q2 - q1) / q1) / ((p2 - p1) / p1)).toFixed(2);
    const inel = Math.abs(+ped) < 1;
    return H(
      'econ', '[탄력성·계산] PED 다단계 계산 & 기업 매출 전략 평가',
      `A café raises the price of its signature coffee from £${p1} to £${p2}. Weekly quantity demanded falls from ${q1} cups to ${q2} cups.`,
      '가격탄력성(PED)과 총수입(TR) 변화를 정확히 계산하고, 기업의 가격 전략을 탄력성 이론과 현실적 한계로 평가하는 문제예요.',
      P(pickU('e3', 'e1'), 'Calculate the Price Elasticity of Demand (PED) and state whether demand is price elastic or inelastic.', '수요의 가격탄력성(PED)을 계산하고 탄력적/비탄력적 여부를 판정하세요.',
        [2, '% 변화율 계산', `$\\Delta Q\\% = ${((q2 - q1) / q1 * 100).toFixed(0)}\\%$, $\\Delta P\\% = +20\\%$.`],
        [2, 'PED 값과 해석', `$\\text{PED} = ${ped}$ (${inel ? 'price inelastic, |PED| < 1' : 'price elastic, |PED| > 1'}).`]),
      P(pickU('e3', 'e1'), 'Calculate the change in weekly Total Revenue (TR) and explain how this links to your PED value.', '주간 총수입(TR) 변화액을 구하고 PED와 연결해 설명하세요.',
        [2, 'TR 비교', `Old TR = £${p1 * q1}, New TR = £${p2 * q2}, change = ${p2 * q2 - p1 * q1 >= 0 ? '+£' + (p2 * q2 - p1 * q1) : '-£' + (p1 * q1 - p2 * q2)}.`],
        [1, '탄력성 연결', inel ? 'Because demand is inelastic, the % fall in quantity is smaller than the % rise in price, so TR rises.' : 'Because demand is elastic, the % fall in quantity exceeds the % rise in price, so TR falls.']),
      P(pickU('e3', 'e1'), 'Evaluate two limitations of relying solely on PED estimates when setting prices.', '가격 결정 시 PED 추정치에만 의존할 때의 한계 2가지를 평가하세요.',
        [3, '현실적 한계 2가지', 'Ceteris paribus rarely holds (competitors may cut prices, incomes/tastes shift); PED changes over time (more elastic in the long run as substitutes appear).'])
    );
  },

  pad_e2: r => {
    const tax = r.p([2, 3, 4]);
    const dp = tax * 0.75;
    return H(
      'econ', '[그래프·전가] 간접세 조세부담 귀착 & 후생손실 분석',
      `The government imposes a specific indirect tax of £${tax} per unit on sugary drinks. The market price rises by £${dp.toFixed(2)} and equilibrium quantity falls from 500k to 440k units.`,
      '간접세 부과 시 공급곡선 이동, 소비자·생산자 조세부담(Tax Incidence), 정부 세수, 사중손실(DWL)을 분석하는 문제예요.',
      P(pickU('e4', 'e1'), 'Calculate the consumer tax burden per unit, producer tax burden per unit, and total government tax revenue.', '단위당 소비자·생산자 조세부담과 총 정부 세수를 계산하세요.',
        [2, '단위당 귀착', `Consumer pays £${dp.toFixed(2)}/unit (75%); producer absorbs £${(tax - dp).toFixed(2)}/unit (25%).`],
        [1, '총 세수', `Tax revenue = £${tax} × 440,000 = £${(tax * 440000).toLocaleString()}.`]),
      P(pickU('e4', 'e1'), 'Explain what the 75% consumer burden implies about the relative price elasticities of demand and supply.', '소비자가 세금의 75%를 부담한다는 사실이 수요·공급 탄력성에 대해 무엇을 뜻하는지 설명하세요.',
        [2, '탄력성 비교', 'Demand is relatively more price inelastic than supply, allowing producers to pass most of the tax onto consumers via higher prices.']),
      P(pickU('e6', 'e5'), 'Discuss one equity concern (regressive impact) and one way the government could mitigate it.', '간접세의 역진성(형평성) 문제와 이를 완화할 정부 대책 1가지를 논하세요.',
        [3, '역진성 & 완화책', 'A specific tax takes a higher % of income from low-income households (regressive); government can earmark revenue to subsidise healthy alternatives or expand targeted welfare transfers.'])
    );
  },

  pad_e3: r => {
    const shock = r.p(['a sharp 40% surge in global energy prices', 'severe supply-chain disruptions raising raw material costs']);
    return H(
      'econ', '[거시·정책] 공급충격(AD-AS) & 통화·재정정책 한계 평가',
      `An economy near full employment experiences ${shock}. Inflation rises to 7.2% while real GDP growth slows to 0.3%.`,
      '비용인상형 인플레이션(스태그플레이션) 상황에서 AD-AS 변화와 통화정책·공급측 정책의 상충 관계를 평가하는 문제예요.',
      P(pickU('e11', 'e9'), 'Using AD-AS analysis, explain how this shock causes both higher inflation and lower real GDP (stagflation).', 'AD-AS 모형으로 물가 상승과 성장 둔화(스태그플레이션)가 동시에 발생하는 과정을 설명하세요.',
        [3, 'SRAS 좌측 이동', 'Higher production costs shift SRAS left (SRAS₁ → SRAS₂), raising the general price level (cost-push inflation) while reducing real output and raising cyclical unemployment.']),
      P(pickU('e14', 'e9'), 'Explain the policy dilemma facing the central bank if it tries to control inflation using interest rates.', '중앙은행이 금리 인상으로 물가를 잡으려 할 때 겪는 정책 딜레마를 설명하세요.',
        [3, '수요억제 딜레마', 'Raising interest rates shifts AD left, curbing inflation but deepening the recession and increasing unemployment further; cutting rates aids growth but worsens inflation.']),
      P(pickU('e14', 'e9'), 'Evaluate the effectiveness of supply-side policies in resolving this shock in the short run vs long run.', '공급측 정책이 단기 및 장기에서 이 충격을 해결하는 데 얼마나 효과적인지 평가하세요.',
        [4, '단기 vs 장기 평가', 'Supply-side policies (energy diversification, training, deregulation) shift LRAS right, lowering inflation and boosting growth simultaneously in the long run, but suffer from long time lags and high fiscal cost in the short run.'])
    );
  },

  /* ===== 5. Business Studies ===== */
  pad_b1: r => {
    const fc = r.p([24000, 36000, 48000]), p = 40, vc = 24, sales = fc / 16 + 500;
    const be = fc / (p - vc), mos = sales - be;
    return H(
      'biz', '[손익·재무] 손익분기점(BEP)·안전한계 & 고정비 상승 대응',
      `A sportswear start-up has fixed costs of £${fc.toLocaleString()}/month, selling price £${p}/unit, and variable cost £${vc}/unit. Current monthly sales are ${sales.toLocaleString()} units.`,
      '단위당 공헌이익, 손익분기점, 안전한계(Margin of Safety)를 계산하고 고정비 상승 시 목표이익 달성을 위한 전략을 평가하는 문제예요.',
      P(pickU('b16', 'b4'), 'Calculate the contribution per unit, the break-even output, and the current Margin of Safety.', '단위당 공헌이익, 손익분기점, 현재 안전한계를 계산하세요.',
        [1, '공헌이익', `Contribution = £${p} − £${vc} = £${p - vc}/unit.`],
        [1, '손익분기점', `BEP = £${fc.toLocaleString()} ÷ £${p - vc} = ${be.toLocaleString()} units.`],
        [1, '안전한계', `Margin of Safety = ${sales.toLocaleString()} − ${be.toLocaleString()} = ${mos.toLocaleString()} units.`]),
      P(pickU('b16', 'b4'), 'Warehouse rent rises by £6,400/month. Calculate the new sales volume required to earn a monthly profit of £9,600.', '창고 임대료가 월 £6,400 오를 때 월 이익 £9,600을 내기 위한 목표 판매량을 구하세요.',
        [2, '목표이익 판매량', `Target output = (£${(fc + 6400).toLocaleString()} + £9,600) ÷ £${p - vc} = ${((fc + 16000) / (p - vc)).toLocaleString()} units.`]),
      P(pickU('b16', 'b4'), 'Evaluate two limitations of break-even analysis for a fast-growing start-up.', '빠르게 성장하는 스타트업에게 손익분기점 분석이 갖는 한계 2가지를 평가하세요.',
        [3, 'BEP 한계', 'Assumes all output is sold (ignores unsold inventory), assumes constant selling price and linear costs (ignores bulk discounts/stepped fixed costs), and struggles with multi-product firms.'])
    );
  },

  pad_b2: r => {
    const cost = r.p([100, 120]), cf1 = 45, cf2 = 55, cf3 = 50;
    const tot = cf1 + cf2 + cf3, profit = tot - cost;
    const arr = ((profit / 3) / cost * 100).toFixed(1);
    const npv = (cf1 * 0.91 + cf2 * 0.83 + cf3 * 0.75 - cost).toFixed(1);
    return H(
      'biz', '[투자·평가] 회수기간·ARR·NPV 비교 & 투자 의사결정',
      `A manufacturer considers buying an automated machine costing £${cost}k. Forecast net cash inflows: Year 1 £${cf1}k, Year 2 £${cf2}k, Year 3 £${cf3}k. Discount factors at 10%: Y1 = 0.91, Y2 = 0.83, Y3 = 0.75.`,
      '회수기간(Payback), 평균회계수익률(ARR), 순현재가치(NPV)를 모두 계산하고 재무·비재무 요인을 종합해 투자 여부를 추천하는 문제예요.',
      P(pickU('b24', 'b4'), 'Calculate the Payback Period (in years and months) and the Accounting Rate of Return (ARR).', '회수기간(년·개월)과 평균회계수익률(ARR)을 계산하세요.',
        [2, '회수기간', `After Y2 cumulative = £${cf1 + cf2}k; remaining £${cost - (cf1 + cf2)}k in Y3 → 2 years ${Math.round((cost - (cf1 + cf2)) / cf3 * 12)} months.`],
        [2, 'ARR 계산', `Total profit = £${profit}k, avg annual profit = £${(profit / 3).toFixed(1)}k → ARR = ${arr}%.`]),
      P(pickU('b24', 'b4'), 'Calculate the Net Present Value (NPV) at the 10% discount rate.', '할인율 10% 기준 순현재가치(NPV)를 계산하세요.',
        [2, 'NPV 계산', `PV = (${cf1}×0.91) + (${cf2}×0.83) + (${cf3}×0.75) = £${(cf1 * 0.91 + cf2 * 0.83 + cf3 * 0.75).toFixed(1)}k → NPV = £${npv}k.`]),
      P(pickU('b24', 'b4'), 'Recommend whether to proceed, weighing NPV against two qualitative risks.', 'NPV 결과와 비재무적 위험 2가지를 비교해 투자 여부를 추천하세요.',
        [3, '종합 추천', `Positive NPV (£${npv}k) supports investment as it accounts for time value of money, but management must weigh cash-flow forecast uncertainty, staff retraining/redundancy morale, and risk of technological obsolescence.`])
    );
  },

  pad_b3: r => {
    const cap = r.p([8000, 10000]), out = Math.round(cap * 0.96);
    return H(
      'biz', '[운영·전략] 가동률 96% 병목·JIT 전환 & 외주 전략 평가',
      `An electronics factory has maximum monthly capacity of ${cap.toLocaleString()} units and currently produces ${out.toLocaleString()} units/month. Defect rates have risen from 1.2% to 4.5%, and management is considering switching to Just-in-Time (JIT) or outsourcing 20% of output.`,
      '가동률 계산, 과부하(Over-utilisation)가 품질에 미치는 영향, JIT 전환과 외주(Outsourcing)의 트레이드오프를 평가하는 문제예요.',
      P(pickU('b28', 'b4'), 'Calculate current capacity utilisation and explain two reasons why operating near 100% can increase defects.', '현재 가동률을 구하고 100%에 가까운 가동이 불량률을 높이는 이유 2가지를 쓰세요.',
        [1, '가동률 계산', `Capacity utilisation = (${out.toLocaleString()} ÷ ${cap.toLocaleString()}) × 100 = 96%.`],
        [2, '과부하 부작용', 'No downtime for preventative machine maintenance; worker fatigue and rushed quality checks increase human error.']),
      P(pickU('b28', 'b4'), 'Evaluate whether switching to JIT inventory management is suitable right now.', '지금 시점에서 JIT 재고관리로 전환하는 것이 적절한지 평가하세요.',
        [3, 'JIT 적합성 평가', 'JIT cuts holding/storage costs and waste, but requires highly reliable suppliers and low defect rates; with defects at 4.5% and zero buffer stock, any breakdown halts production completely.']),
      P(pickU('b28', 'b4'), 'Recommend whether the firm should outsource 20% of production in the short term.', '단기적으로 생산의 20%를 외주(Outsourcing)하는 전략을 추천할지 판단하세요.',
        [3, '외주 전략 판단', 'Outsourcing relieves immediate capacity pressure without heavy capital outlay, allowing maintenance and quality recovery—provided strict quality SLAs and IP protection are enforced.'])
    );
  },

  /* ===== 6. Chemistry ===== */
  pad_c1: r => {
    const mSample = r.p([1.25, 1.40, 1.50]), cHCl = 1.00, vHCl = 50.0, vNaOH = r.p([26.0, 28.0]);
    const nInit = (cHCl * vHCl) / 1000, nExc = (1.00 * vNaOH) / 1000, nReact = nInit - nExc, nCaCO3 = nReact / 2;
    const purity = ((nCaCO3 * 100.1) / mSample * 100).toFixed(1);
    return H(
      'chem', '[적정·화학량론] 역적정(Back-Titration) 순도 계산 & 오차 추론',
      `A ${mSample.toFixed(2)} g sample of impure limestone ($\\text{CaCO}_3$, $M_r = 100.1$) is reacted with $${vHCl.toFixed(1)}\\text{ cm}^3$ of $1.00\\text{ mol dm}^{-3}$ $\\text{HCl}$ (excess). The unreacted acid requires $${vNaOH.toFixed(1)}\\text{ cm}^3$ of $1.00\\text{ mol dm}^{-3}$ $\\text{NaOH}$ for neutralisation.`,
      '역적정 몰수 단계별 계산으로 탄산칼슘 순도(%)를 구하고, 실험 실수가 결과에 미치는 방향을 추론하는 문제예요.',
      P(pickU('c3', 'c1'), 'Write the balanced equation for $\\text{CaCO}_3$ reacting with $\\text{HCl}$, and calculate moles of initial $\\text{HCl}$ and excess $\\text{HCl}$.', '균형 반응식을 쓰고 초기 HCl 몰수와 남은 과량 HCl 몰수를 구하세요.',
        [1, '반응식', '$\\text{CaCO}_3(s) + 2\\text{HCl}(aq) \\rightarrow \\text{CaCl}_2(aq) + \\text{H}_2\\text{O}(l) + \\text{CO}_2(g)$.'],
        [2, '몰수 계산', `Initial $n(\\text{HCl}) = ${nInit.toFixed(4)}\\text{ mol}$; excess $n(\\text{HCl}) = n(\\text{NaOH}) = ${nExc.toFixed(4)}\\text{ mol}$.`]),
      P(pickU('c3', 'c1'), 'Calculate the percentage purity of $\\text{CaCO}_3$ in the limestone sample to 3 significant figures.', '석회석 시료 중 $\\text{CaCO}_3$의 순도(%)를 유효숫자 3자리로 구하세요.',
        [2, '반응 HCl 및 CaCO3 몰수', `Reacted $n(\\text{HCl}) = ${nReact.toFixed(4)}\\text{ mol} \\Rightarrow n(\\text{CaCO}_3) = ${nCaCO3.toFixed(4)}\\text{ mol}$.`],
        [2, '질량 및 순도 %', `Mass $= ${(nCaCO3 * 100.1).toFixed(3)}\\text{ g} \\Rightarrow \\text{Purity} = ${purity}\\%$.`]),
      P(pickU('c6', 'c3'), 'A student forgets to remove the funnel from the burette and a few drops of $\\text{NaOH}$ fall in during titration. State and explain the effect on the calculated % purity.', '적정 중 뷰렛 깔때기에서 NaOH가 몇 방울 더 떨어졌다면 계산된 순도가 커질지 작아질지 설명하세요.',
        [2, '오차 방향 추론', 'Recorded NaOH titre looks smaller → calculated excess HCl is smaller → calculated reacted HCl is larger → calculated % purity is artificially TOO HIGH.'])
    );
  },

  pad_c2: r => {
    const nA = r.p([2.0, 3.0]), x = 0.6, V = 2.0;
    const eqA = (nA - 2 * x) / V, eqB = x / V, kc = (eqB / (eqA * eqA)).toFixed(2);
    return H(
      'chem', '[평형·반응속도] ICE 표 Kc 계산 & 공업적 조건 타협',
      `For the reversible exothermic reaction $2\\text{A}(g) \\rightleftharpoons \\text{B}(g)$ ($\\Delta H = -92\\text{ kJ mol}^{-1}$), $${nA.toFixed(1)}\\text{ mol}$ of $\\text{A}$ is placed in a $${V.toFixed(1)}\\text{ dm}^3$ vessel. At equilibrium, $${x.toFixed(1)}\\text{ mol}$ of $\\text{B}$ is present.`,
      'ICE 표로 평형 농도와 $K_c$ 및 단위를 구하고, 발열 기체 반응의 공업적 온도·압력 타협 조건을 설명하는 문제예요.',
      P(pickU('c9', 'c3'), 'Use an ICE table to find equilibrium concentrations of $\\text{A}$ and $\\text{B}$, then calculate $K_c$ with units.', 'ICE 표로 평형 농도를 구하고 $K_c$ 값과 단위를 계산하세요.',
        [2, '평형 몰수 및 농도', `$n(\\text{A})_{\\text{eq}} = ${(nA - 2 * x).toFixed(1)}\\text{ mol} \\Rightarrow [\\text{A}] = ${eqA.toFixed(2)}\\text{ mol dm}^{-3}$; $[\\text{B}] = ${eqB.toFixed(2)}\\text{ mol dm}^{-3}$.`],
        [2, 'Kc 계산 및 단위', `$K_c = \\frac{[\\text{B}]}{[\\text{A}]^2} = \\frac{${eqB.toFixed(2)}}{(${eqA.toFixed(2)})^2} = ${kc}\\text{ mol}^{-1}\\text{ dm}^3$.`]),
      P(pickU('c9', 'c3'), 'Predict and explain the effect on $K_c$ and yield of $\\text{B}$ if temperature is increased.', '온도를 높였을 때 $K_c$와 생성물 B의 수율 변화를 설명하세요.',
        [2, '르샤틀리에 & Kc 변화', 'Forward reaction is exothermic, so higher temperature shifts equilibrium left (endothermic direction) → yield of B decreases and $K_c$ decreases.']),
      P(pickU('c9', 'c3'), 'Explain why industrial plants use a compromise moderate temperature and a catalyst.', '공장에서 중간 타협 온도와 촉매를 쓰는 이유를 설명하세요.',
        [2, '속도-수율 타협 & 촉매', 'Low temperature gives high yield but too slow a rate; moderate temperature balances rate and yield. A catalyst speeds up both forward and reverse rates equally (reaching equilibrium faster) without changing $K_c$.'])
    );
  },

  pad_c3: r => {
    const dHcC = -394, dHcH = -286, dHcEt = r.p([-1367, -1370]);
    const dHf = (2 * dHcC + 3 * dHcH - dHcEt);
    return H(
      'chem', '[열화학·엔탈피] 헤스 법칙 사이클 & 평균 결합엔탈피 오차',
      `Given standard enthalpies of combustion ($\\text{kJ mol}^{-1}$): $\\Delta H_c^\\ominus(\\text{C}) = -394$, $\\Delta H_c^\\ominus(\\text{H}_2) = -286$, $\\Delta H_c^\\ominus(\\text{C}_2\\text{H}_5\\text{OH}) = ${dHcEt}$.`,
      '연소 엔탈피를 이용한 헤스 법칙 사이클로 표준 생성 엔탈피를 구하고, 평균 결합엔탈피 계산값과 차이가 나는 원인을 설명하는 문제예요.',
      P(pickU('c7', 'c3'), 'Define standard enthalpy of formation ($\\Delta H_f^\\ominus$) and write the formation equation for liquid ethanol.', '표준 생성 엔탈피를 정의하고 액체 에탄올의 생성 반응식을 쓰세요.',
        [1, '정의', 'Enthalpy change when 1 mole of a compound is formed from its constituent elements in their standard states under standard conditions (298 K, 100 kPa).'],
        [1, '생성 반응식', '$2\\text{C}(s) + 3\\text{H}_2(g) + \\frac{1}{2}\\text{O}_2(g) \\rightarrow \\text{C}_2\\text{H}_5\\text{OH}(l)$.']),
      P(pickU('c7', 'c3'), 'Construct a Hess’s Law cycle via combustion products and calculate $\\Delta H_f^\\ominus(\\text{C}_2\\text{H}_5\\text{OH})$.', '연소 생성물($\\text{CO}_2, \\text{H}_2\\text{O}$)을 경유하는 헤스 사이클로 $\\Delta H_f^\\ominus$를 계산하세요.',
        [3, '헤스 법칙 계산', `$\\Delta H_f^\\ominus = 2(-394) + 3(-286) - (${dHcEt}) = -788 - 858 + ${-dHcEt} = ${dHf}\\text{ kJ mol}^{-1}$.`]),
      P(pickU('c7', 'c3'), 'Explain two reasons why an enthalpy value calculated using mean bond enthalpies differs from the Hess’s Law value.', '평균 결합엔탈피로 구한 값이 헤스 법칙 값과 다른 이유 2가지를 쓰세요.',
        [2, '차이 원인 2가지', 'Mean bond enthalpies are averages across many different compounds (not specific to ethanol) and apply only to gaseous species (ignoring enthalpy of vaporisation of liquid ethanol/water).'])
    );
  },

  /* ===== 7. Biology ===== */
  pad_bi1: r => {
    const N = r.p([160, 320]), mult = N / 16;
    const obs = [Math.round(9.3 * mult), Math.round(2.8 * mult), Math.round(2.7 * mult), N - Math.round(9.3 * mult) - Math.round(2.8 * mult) - Math.round(2.7 * mult)];
    const exp = [9 * mult, 3 * mult, 3 * mult, 1 * mult];
    const chi2 = obs.reduce((s, o, i) => s + ((o - exp[i]) ** 2) / exp[i], 0).toFixed(2);
    return H(
      'bio', '[유전·통계] 양성잡종 교배 & 카이제곱(χ²) 적합도 검정',
      `A dihybrid cross between two heterozygous pea plants ($RrYy \\times RrYy$) produces ${N} offspring with observed phenotypes: Round Yellow = ${obs[0]}, Round Green = ${obs[1]}, Wrinkled Yellow = ${obs[2]}, Wrinkled Green = ${obs[3]}. Critical $\\chi^2$ value at $p = 0.05$ (df = 3) is $7.81$.`,
      '멘델 9:3:3:1 기대빈도, $\\chi^2$ 통계량 계산, 자유도와 임계값 비교를 통한 귀무가설 판단을 완성하는 유전통계 문제예요.',
      P(pickU('bi16', 'bi1'), 'State the null hypothesis ($H_0$) and calculate the expected frequencies for a 9:3:3:1 ratio.', '귀무가설($H_0$)을 쓰고 9:3:3:1 비율의 기대빈도를 구하세요.',
        [1, '귀무가설', 'There is no significant difference between the observed and expected 9:3:3:1 Mendelian frequencies (any difference is due to chance).'],
        [1, '기대빈도', `Expected: ${exp.join(', ')}.`]),
      P(pickU('bi16', 'bi1'), 'Calculate $\\chi^2 = \\sum \\frac{(O - E)^2}{E}$ to 2 decimal places and explain why df = 3.', '$\\chi^2$ 값을 소수 둘째 자리까지 계산하고 자유도가 3인 이유를 쓰세요.',
        [3, 'χ² 계산 및 자유도', `$\\chi^2 = ${chi2}$; degrees of freedom $\\text{df} = n - 1 = 4 - 1 = 3$ (four phenotype classes).`]),
      P(pickU('bi16', 'bi1'), 'Compare your $\\chi^2$ with the critical value ($7.81$) and state your biological conclusion.', '임계값(7.81)과 비교해 통계적·생물학적 결론을 쓰세요.',
        [2, '가설 판단', `Since $\\chi^2 = ${chi2} < 7.81$ ($p > 0.05$), we fail to reject $H_0$: deviations are due to chance and the genes assort independently (unlinked).`])
    );
  },

  pad_bi2: r => {
    const iso = r.p(['0.28', '0.32', '0.35']);
    return H(
      'bio', '[세포·수송] 수분퍼텐셜(Ψ)·삼투 & 원형질분리 자료 해석',
      `Potato cylinders of equal mass were placed in sucrose solutions (0.0 to 0.6 $\\text{mol dm}^{-3}$) for 2 hours. A graph of % change in mass against sucrose concentration crosses the x-axis (0% change) at $${iso}\\text{ mol dm}^{-3}$.`,
      '감자 삼투 실험에서 질량 변화율(%) 사용 이유, 등삼투 농도 해석, 고장액에서의 원형질분리 메커니즘을 설명하는 문제예요.',
      P(pickU('bi4', 'bi1'), 'Explain why percentage change in mass is calculated rather than absolute change in mass, and state what the x-intercept ($' + iso + '\\text{ mol dm}^{-3}$) represents.', '절대 질량 변화 대신 질량 변화율(%)을 쓰는 이유와 x절편의 의미를 쓰세요.',
        [1, '% 변화율 이유', 'Initial masses of potato cylinders vary slightly; % change allows a fair comparison.'],
        [2, 'x절편 해석', `At ${iso} mol dm⁻³, there is no net movement of water by osmosis, so the sucrose solution is isotonic to (has the same water potential as) the potato cell sap.`]),
      P(pickU('bi4', 'bi1'), 'Explain in terms of water potential ($\\Psi$) what happens to potato cells placed in $0.6\\text{ mol dm}^{-3}$ sucrose.', '$0.6\\text{ mol dm}^{-3}$ 설탕 용액에 넣은 감자 세포의 변화를 수분퍼텐셜($\\Psi$)로 설명하세요.',
        [3, '삼투 및 원형질분리', 'External solution has a more negative (lower) water potential than cell sap → water leaves cells down a water potential gradient by osmosis across the partially permeable membrane → protoplast shrinks and pulls away from the cell wall (plasmolysis), decreasing mass.']),
      P(pickU('bi4', 'bi1'), 'Suggest two precautions to improve the accuracy of the mass measurements.', '질량 측정의 정확도를 높이기 위한 실험 주의사항 2가지를 쓰세요.',
        [2, '실험 정밀도 개선', 'Blot cylinders gently and consistently with paper towel to remove surface water before weighing; use a thermostatically controlled water bath and keep cylinder surface area/length identical.'])
    );
  },

  pad_bi3: r => {
    const rq = r.p(['0.70', '1.00']);
    const sub = rq === '0.70' ? 'lipids (fatty acids)' : 'carbohydrates (glucose)';
    return H(
      'bio', '[생태·호흡] 광합성 제한요인 곡선 & 호흡률(RQ) 해석',
      `In an investigation of aquatic plant photosynthesis, the rate of $\\text{O}_2$ release rises linearly with light intensity up to 400 lux, then plateaus at 25 °C unless $\\text{CO}_2$ concentration is increased. In darkness, respirometer measurements give a Respiratory Quotient ($\\text{RQ}$) of $${rq}$.`,
      '광합성 제한요인(빛·CO₂·온도)의 전환점과 광보상점, 그리고 호흡률(RQ)로 호흡 기질을 판별하는 통합 문제예요.',
      P(pickU('bi10', 'bi1'), 'Identify the limiting factor below 400 lux and above 400 lux, justifying each from the data.', '400 lux 이하와 이상에서의 제한요인을 자료를 근거로 각각 쓰세요.',
        [2, '제한요인 판별', 'Below 400 lux: light intensity is limiting (increasing light increases rate). Above 400 lux: CO₂ concentration is limiting (rate plateaus despite more light, and rises when CO₂ is added).']),
      P(pickU('bi10', 'bi1'), 'Define the light compensation point and explain why net $\\text{O}_2$ exchange is zero at this point.', '광보상점(light compensation point)을 정의하고 순 산소 교환이 0인 이유를 설명하세요.',
        [2, '광보상점', 'Light intensity at which the rate of photosynthesis equals the rate of aerobic respiration, so all O₂ produced in photosynthesis is consumed in respiration (net O₂ release = 0).']),
      P(pickU('bi11', 'bi1'), `Define RQ, identify the main respiratory substrate for $\\text{RQ} = ${rq}$, and explain what an RQ > 1.0 would indicate.`, 'RQ를 정의하고 주어진 값의 주 호흡 기질과 RQ > 1.0이 뜻하는 바를 쓰세요.',
        [3, 'RQ 정의·기질·무산소', `$\\text{RQ} = \\frac{\\text{CO}_2\\text{ produced}}{\\text{O}_2\\text{ consumed}}$; $\\text{RQ} = ${rq}$ indicates aerobic respiration of ${sub}; $\\text{RQ} > 1.0$ indicates anaerobic respiration is occurring alongside aerobic respiration (extra CO₂ released without O₂ uptake).`])
    );
  }
};

Object.assign(HV, TX55.all(added));
for (const id of Object.keys(added)) HQ[id] = hqAt(id, 1);

/* === HANDEXTRA_V2_UNLIMITED (+14 parametric generators across all 7 subjects) === */
const addedV2 = {
  /* ----- Integrated Maths: pad_m4 ~ pad_m5 ----- */
  pad_m4: r => {
    const n = r.p([5, 6, 7]), k = r(2, 4);
    const c1 = n * k, c2 = (n * (n - 1) / 2) * k * k;
    return H(
      'math', '[전개·근사] 이항전개 계수 & 소수 근사 계산',
      `Expand (1 + ${k}x)^${n} in ascending powers of x up to the x² term.`,
      `(1 + ${k}x)^${n}을 x²항까지 오름차순으로 전개하고 근사값을 구하세요.`,
      P(pickU('m6', 'm1'), `Write the first three terms of (1 + ${k}x)^${n} in simplest form.`, `처음 세 항을 가장 간단한 형태로 구하세요.`,
        [3, '이항정리 적용', `1 + C(${n},1)(${k}x) + C(${n},2)(${k}x)² = 1 + ${c1}x + ${c2}x²`]),
      P(pickU('m6', 'm1'), `Substitute x = 0.01 to estimate (${(1 + 0.01 * k).toFixed(2)})^${n}.`, `x = 0.01을 대입해 (${(1 + 0.01 * k).toFixed(2)})^${n}을 근사하세요.`,
        [2, '근사 대입', `1 + ${c1}(0.01) + ${c2}(0.0001) = ${(1 + c1 * 0.01 + c2 * 0.0001).toFixed(4)}`])
    );
  },
  pad_m5: r => {
    const a = r(1, 3), b0 = r(2, 5), x0 = r(1, 2), b = b0 === 3 * a * x0 * x0 ? b0 + 1 : b0; // 기울기가 0이면 법선의 기울기를 못 쓴다
    const y0 = a * x0 * x0 * x0 - b * x0, m = 3 * a * x0 * x0 - b;
    const cTan = y0 - m * x0;
    return H(
      'math', '[미분·기하] 곡선의 접선·법선 방정식',
      `A curve has equation y = ${a}x³ − ${b}x. Find the equations of the tangent and normal at x = ${x0}.`,
      `곡선 y = ${a}x³ − ${b}x 위의 x = ${x0}인 점에서 접선과 법선의 방정식을 구하세요.`,
      P(pickU('m14', 'm1'), `Find the coordinates of the point and the gradient dy/dx at x = ${x0}.`, `접점의 좌표와 x = ${x0}에서의 기울기 dy/dx를 구하세요.`,
        [2, '좌표·기울기', `y(${x0}) = ${y0} ⇒ (${x0}, ${y0}); dy/dx = ${3 * a}x² − ${b} ⇒ m = ${m}`]),
      P(pickU('m14', 'm1'), `Write the equation of the tangent and the gradient of the normal.`, `접선의 방정식과 법선의 기울기를 구하세요.`,
        [3, '접선·법선', `Tangent: y = ${m}x ${cTan >= 0 ? '+ ' + cTan : '− ' + Math.abs(cTan)}; Normal gradient = ${m === 1 ? '−1' : m === -1 ? '1' : m < 0 ? '1/' + -m : '−1/' + m}`])
    );
  },

  /* ----- Technical Maths: pad_t4 ~ pad_t5 ----- */
  pad_t4: r => {
    const a = r(2, 5), b = r(1, 3), c = r(1, 3), d = r(2, 5);
    const det = a * d - b * c;
    const detSafe = det === 0 ? (d + 1) * a - b * c : det;
    const dUse = det === 0 ? d + 1 : d;
    return H(
      'tech', '[행렬·역행렬] 2×2 행렬식 & 역행렬 구하기',
      `Given matrix A = [[${a}, ${b}], [${c}, ${dUse}]], find det(A) and A⁻¹.`,
      `행렬 A = [[${a}, ${b}], [${c}, ${dUse}]]의 행렬식 det(A)와 역행렬 A⁻¹을 구하세요.`,
      P(pickU('t15', 't1'), `Calculate det(A) and state why A is non-singular.`, `det(A)를 구하고 역행렬이 존재하는 이유를 쓰세요.`,
        [2, '행렬식', `det(A) = (${a})(${dUse}) − (${b})(${c}) = ${detSafe} ≠ 0 ⇒ non-singular.`]),
      P(pickU('t15', 't1'), `Write down A⁻¹ in exact fractional form.`, `A⁻¹을 정확한 분수 형태로 쓰세요.`,
        [2, '역행렬 공식', `A⁻¹ = (1/${detSafe}) [[${dUse}, −${b}], [−${c}, ${a}]]`])
    );
  },
  pad_t5: r => {
    const [a, b, R] = r.p([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10]]);
    const alpha = (Math.atan2(b, a) * 180 / Math.PI).toFixed(1);
    return H(
      'tech', '[삼각합성] R cos(θ − α) 변환 & 최댓값·위상각',
      `Express ${a} cos θ + ${b} sin θ in the form R cos(θ − α), where R > 0 and 0° < α < 90°.`,
      `${a} cos θ + ${b} sin θ를 R cos(θ − α) 형태로 바꾸고 최댓값을 구하세요.`,
      P(pickU('t8', 't1'), `Find the exact value of R and the angle α to 1 decimal place.`, `R의 정확한 값과 α를 소수 첫째 자리까지 구하세요.`,
        [3, 'R과 α 계산', `R = √(${a}² + ${b}²) = ${R}; tan α = ${b}/${a} ⇒ α ≈ ${alpha}°`]),
      P(pickU('t8', 't1'), `State the maximum value of the expression and the smallest positive θ where it occurs.`, `식의 최댓값과 최댓값이 나오는 가장 작은 양의 θ를 쓰세요.`,
        [2, '최댓값·위상', `Maximum = ${R}, occurring when cos(θ − ${alpha}°) = 1 ⇒ θ = ${alpha}°`])
    );
  },

  /* ----- Further Maths: pad_f4 ~ pad_f5 ----- */
  pad_f4: r => {
    const a = r(2, 6);
    return H(
      'fm', '[극좌표·적분] 극곡선 r = a cos θ 넓이 계산',
      `A polar curve is given by r = ${a} cos θ for −π/2 ≤ θ ≤ π/2.`,
      `극곡선 r = ${a} cos θ (−π/2 ≤ θ ≤ π/2)가 둘러싸는 넓이를 구하세요.`,
      P(pickU('x5', 'x1'), `Use A = ½ ∫ r² dθ and the double-angle identity cos²θ = ½(1 + cos 2θ) to find the exact area.`, `넓이 공식과 반각/배각 공식을 이용해 정확한 넓이를 구하세요.`,
        [4, '극좌표 적분', `A = ½ ∫(−π/2 to π/2) ${a * a} cos²θ dθ = (${a * a}/4) [θ + ½ sin 2θ](−π/2 to π/2) = (${a * a}π)/4`])
    );
  },
  pad_f5: r => {
    const l1 = r(1, 3), l2 = r(4, 6);
    return H(
      'fm', '[선형대수] 2×2 행렬 고윳값(Eigenvalues) 계산',
      `Find the eigenvalues of the upper-triangular matrix M = [[${l1}, 2], [0, ${l2}]].`,
      `행렬 M = [[${l1}, 2], [0, ${l2}]]의 특성방정식과 고윳값을 구하세요.`,
      P(pickU('x3', 'x1'), `Solve det(M − λI) = 0 to find both eigenvalues and verify their sum equals tr(M).`, `특성방정식 det(M − λI) = 0을 풀고 고윳값의 합이 대각합(trace)과 같음을 확인하세요.`,
        [3, '특성방정식·검산', `(${l1} − λ)(${l2} − λ) = 0 ⇒ λ₁ = ${l1}, λ₂ = ${l2}. Check: λ₁ + λ₂ = ${l1 + l2} = tr(M), λ₁λ₂ = ${l1 * l2} = det(M).`])
    );
  },

  /* ----- Economics: pad_e4 ~ pad_e5 ----- */
  pad_e4: r => {
    const mpc = r.p([0.5, 0.6, 0.75, 0.8]), inj = r.p([20, 40, 50]);
    const k = +(1 / (1 - mpc)).toFixed(2), dy = +(inj * k).toFixed(1);
    return H(
      'econ', '[거시·승수] 케인즈 승수효과 & 재정정책 파급 계산',
      `In an economy, MPC = ${mpc} (assuming a simple closed economy with no taxes). Government spending increases by £${inj}bn.`,
      `한계소비성향(MPC)이 ${mpc}인 단순 폐쇄경제에서 정부지출이 £${inj}bn 증가했다.`,
      P(pickU('e17', 'e1'), `Calculate the Keynesian multiplier k and the total predicted change in real GDP.`, `케인즈 승수 k와 예상 실질 GDP 총증가액을 계산하세요.`,
        [3, '승수 계산', `k = 1 / (1 − ${mpc}) = ${k}; ΔY = £${inj}bn × ${k} = £${dy}bn`]),
      P(pickU('e17', 'e1'), `State two leakages in an open economy that would reduce the actual multiplier.`, `실제 개방경제에서 승수 크기를 줄이는 누출(leakage) 두 가지를 쓰세요.`,
        [2, '누출 요인', `Higher marginal propensity to tax (MPT) and marginal propensity to import (MPM) increase MPW, reducing k = 1/MPW.`])
    );
  },
  pad_e5: r => {
    const aX = r.p([20, 30]), aY = r.p([10, 15]), bX = r.p([10, 12]), bY = r.p([10, 12]);
    return H(
      'econ', '[국제무역] 비교우위 & 기회비용 계산',
      `With equal resources, Country A can produce ${aX} units of Good X or ${aY} units of Good Y. Country B can produce ${bX} units of X or ${bY} units of Y.`,
      `같은 자원으로 A국은 X재 ${aX}개 또는 Y재 ${aY}개, B국은 X재 ${bX}개 또는 Y재 ${bY}개를 생산한다.`,
      P(pickU('e22', 'e1'), `Calculate the opportunity cost of 1 unit of X in both countries and identify who has comparative advantage in X.`, `양국의 X재 1단위 기회비용을 구하고 어느 나라가 X재에 비교우위가 있는지 판정하세요.`,
        [4, '기회비용·비교우위', `Country A: 1X costs ${(aY / aX).toFixed(2)}Y; Country B: 1X costs ${(bY / bX).toFixed(2)}Y. Since ${(aY / aX).toFixed(2)} < ${(bY / bX).toFixed(2)}, Country A has comparative advantage in X (and B in Y).`])
    );
  },

  /* ----- Business Studies: pad_b4 ~ pad_b5 ----- */
  pad_b4: r => {
    const dA = r(2, 4), dB = r(3, 6), dC = r(2, 4), dD = r(2, 5);
    const p1 = dA + dB + dD, p2 = dA + dC + dD;
    const crit = Math.max(p1, p2), flt = Math.abs(p1 - p2);
    return H(
      'biz', '[운영·일정] 임계경로분석(CPA) 최단기간 & 여유시간',
      `A project has Task A (${dA} weeks), followed in parallel by Task B (${dB} weeks) and Task C (${dC} weeks), then final Task D (${dD} weeks) after both B and C finish.`,
      `작업 A(${dA}주) 후 B(${dB}주)와 C(${dC}주)가 병렬 진행되고, 둘 다 끝난 뒤 D(${dD}주)가 진행되는 프로젝트의 CPA를 분석하세요.`,
      P(pickU('b21', 'b1'), `Find the minimum project duration, identify the critical path, and calculate total float on the non-critical task.`, `최단 완료 기간, 임계경로, 비임계 작업의 총여유시간(total float)을 구하세요.`,
        [4, 'CPA 계산', `Path A→B→D = ${p1} weeks; Path A→C→D = ${p2} weeks. Minimum duration = ${crit} weeks; Critical path = ${p1 >= p2 ? 'A→B→D' : 'A→C→D'}; Total float on ${p1 >= p2 ? 'C' : 'B'} = ${flt} weeks.`])
    );
  },
  pad_b5: r => {
    const staff = r.p([80, 100, 120]), left = r.p([12, 18, 24]), outU = staff * r.p([25, 30, 40]);
    const turn = +((left / staff) * 100).toFixed(1), prod = +(outU / staff).toFixed(1);
    return H(
      'biz', '[인사·HR] 이직률 & 노동생산성 지표 진단',
      `A business employs an average of ${staff} staff. During the year, ${left} employees left and total output was ${outU.toLocaleString()} units.`,
      `평균 직원 ${staff}명, 연간 퇴사자 ${left}명, 연간 총생산량 ${outU.toLocaleString()}개인 기업의 HR 지표를 분석하세요.`,
      P(pickU('b8', 'b1'), `Calculate labour turnover (%) and labour productivity (units per employee).`, `이직률(%)과 1인당 노동생산성을 계산하세요.`,
        [3, 'HR 지표 공식', `Labour turnover = (${left}/${staff}) × 100 = ${turn}%; Labour productivity = ${outU}/${staff} = ${prod} units/employee.`]),
      P(pickU('b8', 'b1'), `Suggest one financial and one non-financial method to improve retention.`, `직원 유지를 높일 금전적·비금전적 방법 각 한 가지를 제안하세요.`,
        [2, '동기부여 전략', `Financial: performance-related pay / profit sharing; Non-financial: job enrichment, training & clear progression, or flexible working.`])
    );
  },

  /* ----- Chemistry: pad_c4 ~ pad_c5 ----- */
  pad_c4: r => {
    const p = 100000, T = r.p([300, 350, 400]), Vcm3 = r.p([240, 360, 480]), mass = r.p([0.58, 0.72, 0.88]);
    const V = Vcm3 * 1e-6, n = (p * V) / (8.314 * T), mr = +(mass / n).toFixed(1);
    return H(
      'chem', '[기체·몰질량] 이상기체 방정식 pV = nRT & 분자량 추론',
      `A ${mass} g sample of volatile liquid vaporises completely to occupy ${Vcm3} cm³ at ${p / 1000} kPa and ${T} K (R = 8.314 J K⁻¹ mol⁻¹).`,
      `휘발성 액체 ${mass} g이 ${p / 1000} kPa, ${T} K에서 ${Vcm3} cm³ 기체가 되었을 때 몰질량 Mr을 구하세요.`,
      P(pickU('c3', 'c1'), `Convert pressure and volume to SI units, calculate moles n, and determine Mr to 1 d.p.`, `압력·부피를 SI 단위로 환산해 몰수 n과 몰질량 Mr을 구하세요.`,
        [4, 'SI 환산 & pV=nRT', `p = ${p} Pa, V = ${V.toExponential(2)} m³ ⇒ n = pV/(RT) = ${n.toExponential(3)} mol ⇒ Mr = ${mass}/n ≈ ${mr} g mol⁻¹.`])
    );
  },
  pad_c5: r => {
    const k = r.p([0.04, 0.08, 0.12]), cA = r.p([0.2, 0.3]), cB = r.p([0.5, 0.4]);
    const rate = +(k * cA * cA * cB).toFixed(5);
    return H(
      'chem', '[반응속도] 속도식 차수 판정 & 속도상수 단위',
      `A reaction has rate equation: rate = k[A]²[B] with k = ${k} mol⁻² dm⁶ s⁻¹.`,
      `반응속도식이 rate = k[A]²[B] (k = ${k} mol⁻² dm⁶ s⁻¹)일 때 다음을 구하세요.`,
      P(pickU('c15', 'c1'), `State the overall order of reaction and calculate the initial rate when [A] = ${cA} and [B] = ${cB} mol dm⁻³.`, `전체 반응 차수를 쓰고 [A] = ${cA}, [B] = ${cB}일 때 초기 반응속도를 구하세요.`,
        [3, '차수 & 초기속도', `Overall order = 2 + 1 = 3rd order. Rate = ${k} × (${cA})² × ${cB} = ${rate} mol dm⁻³ s⁻¹.`]),
      P(pickU('c15', 'c1'), `Explain what happens to the rate if [A] is doubled while [B] is halved.`, `[A]를 2배, [B]를 절반으로 바꿀 때 반응속도 변화를 설명하세요.`,
        [2, '비례 변화', `Factor = 2² × ½ = 2 ⇒ rate doubles.`])
    );
  },

  /* ----- Biology: pad_bi4 ~ pad_bi5 ----- */
  pad_bi4: r => {
    const n = r.p([80, 100, 120]), obs1 = Math.round(n * 0.75) - r(2, 5), obs2 = n - obs1;
    const exp1 = n * 0.75, exp2 = n * 0.25;
    const chi2 = +(((obs1 - exp1) ** 2) / exp1 + ((obs2 - exp2) ** 2) / exp2).toFixed(2);
    const sig = chi2 > 3.84;
    return H(
      'bio', '[유전·통계] 카이제곱(χ²) 3:1 유전비 적합도 검정',
      `A monohybrid cross yields ${obs1} dominant and ${obs2} recessive offspring (total ${n}). Critical value at p = 0.05 (df = 1) is 3.84.`,
      `단성잡종 교배 결과 우성 ${obs1}개체, 열성 ${obs2}개체(총 ${n}개체)가 나왔다. 3:1 비율에 대해 χ² 검정을 수행하세요 (임계값 3.84).`,
      P(pickU('bi15', 'bi1'), `Calculate expected numbers (3:1), compute χ², and state whether to accept or reject the null hypothesis.`, `기댓값(3:1)과 χ² 값을 계산하고 귀무가설 채택/기각 결론을 내리세요.`,
        [4, 'χ² 계산 & 결론', `Expected = ${exp1} and ${exp2}; χ² = (${obs1}−${exp1})²/${exp1} + (${obs2}−${exp2})²/${exp2} = ${chi2}. Since ${chi2} ${sig ? '> 3.84, reject H₀ (significant difference).' : '< 3.84, accept H₀ (difference due to chance alone).'}`])
    );
  },
  pad_bi5: r => {
    const stage = r.p(['depolarisation', 'repolarisation']);
    return H(
      'bio', '[신경·항상성] 활동전위 이온 이동 & 시냅스 단방향성',
      `Explain the ion movements during ${stage} of an action potential, and why nerve impulses travel in only one direction across a cholinergic synapse.`,
      `활동전위의 ${stage === 'depolarisation' ? '탈분극' : '재분극'} 단계 이온 이동과 시냅스 단방향 전달 이유를 설명하세요.`,
      P(pickU('bi12', 'bi1'), `Describe the membrane channel and ion movement during ${stage}.`, `${stage === 'depolarisation' ? '탈분극' : '재분극'} 시 막 통로와 이온 이동을 쓰세요.`,
        [3, '이온 통로 기전', stage === 'depolarisation'
          ? `Voltage-gated Na⁺ channels open ⇒ Na⁺ diffuses rapidly into the axon down its electrochemical gradient, raising membrane potential from −70 mV to +40 mV.`
          : `Voltage-gated Na⁺ channels close and K⁺ channels open ⇒ K⁺ diffuses out of the axon, restoring negative internal potential (briefly hyperpolarising below −70 mV).`]),
      P(pickU('bi12', 'bi1'), `Explain why transmission across a synapse is unidirectional.`, `시냅스 전달이 한 방향으로만 일어나는 이유를 쓰세요.`,
        [2, '단방향성 이유', `Neurotransmitter vesicles (ACh) are only present in the presynaptic knob, and complementary receptors are only located on the postsynaptic membrane.`])
    );
  }
};

Object.assign(HV, TX55.all(addedV2));
for (const id of Object.keys(addedV2)) HQ[id] = hqAt(id, 1);


})();
;(window.IEN_GOT = window.IEN_GOT || {}).d6 = 'b7ad48f2';

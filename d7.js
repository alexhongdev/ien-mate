/* IEN_SAFE57_V1: 자료실 보강. 공식 카드가 없던 단원을 채우고, 기호·단위 모음과 시험 지시어를 더한다.
   FML과 CMD의 꼴은 formulas.js와 같다: {위//아래} 분수, ^(..) 위첨자, _(..) 아래첨자. 그래프의 꼴은 moregraphs.js와 같다 */
var SYM55 = [], UNIT55 = [];
{
const X = t => { for (let p; p !== t;) { p = t; t = t.replace(/\{([^{}]*?)\/\/([^{}]*?)\}/g, '<span class="fr"><i>$1</i><i>$2</i></span>'); } return t.replace(/\^\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g, '<sup>$1</sup>').replace(/_\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g, '<sub>$1</sub>').replace(/ < /g, ' &lt; ').replace(/ > /g, ' &gt; '); };
let id; for (const l of `
#f1
부호의 곱 :: (−) × (−) = (+),  (−) × (+) = (−) :: 곱하기와 나누기에서만. 더하기에는 안 써요
음수 빼기 :: a − (−b) = a + b :: 빚을 빼 주면 늘어나요
계산 순서 :: ( ) → 거듭제곱 → × ÷ → + − :: 같은 줄이면 왼쪽부터
#f2
더하기 :: {a//b} + {c//d} = {ad + bc//bd} :: 분모를 맞춘 다음 위만 더함
곱하기 :: {a//b} × {c//d} = {ac//bd} :: 먼저 약분하면 편해요
나누기 :: {a//b} ÷ {c//d} = {a//b} × {d//c} :: 뒤의 것만 뒤집음
#f3
퍼센트로 늘리기, 줄이기 :: new = old × (1 ± {p//100}) :: 20% 늘리면 × 1.2, 줄이면 × 0.8
퍼센트 변화 :: {new − old//old} × 100 :: 처음 값으로 나눔
처음 값 찾기 :: old = new ÷ (1 ± {p//100}) :: 늘어난 다음의 값을 알 때
#f4
지수법칙 :: a^(m) × a^(n) = a^(m + n),  a^(m) ÷ a^(n) = a^(m − n) :: 밑이 같을 때만
0과 음수 지수 :: a⁰ = 1,  a^(−n) = {1//a^(n)} :: 음수 지수는 음수가 아니라 분수
과학적 표기 :: a × 10^(n),  1 ≤ a < 10 :: 아주 크거나 작은 수
#f5
분배 :: a(b + c) = ab + ac :: 괄호 안의 모든 것에 곱함
동류항 :: ax + bx = (a + b)x :: 문자 부분이 똑같을 때만
#f6
두 괄호 :: (x + a)(x + b) = x² + (a + b)x + ab :: 가운데는 합, 끝은 곱
제곱 :: (a + b)² = a² + 2ab + b² :: 가운데 2ab를 빠뜨리지 않기
제곱의 차 :: (a + b)(a − b) = a² − b² :: 가운데가 지워짐
#f7
일차방정식 :: ax + b = c ⇒ x = {c − b//a} :: 마지막에 한 일부터 되돌리기
분수가 있을 때 :: {x//a} = b ⇒ x = ab :: 양쪽 모두에 분모를 곱함
#f8
빠르기 :: speed = {distance//time} :: 단위를 먼저 맞춤
모자란 것 채우기 :: x명과 (전체 − x)명 :: 둘을 더하면 전체일 때
#f9
기울기 :: m = {y₂ − y₁//x₂ − x₁} :: 세로 ÷ 가로
직선 :: y = mx + c :: m은 기울기, c는 y축과 만나는 높이
평행과 수직 :: m₁ = m₂,  m₁ × m₂ = −1 :: 수직은 뒤집고 부호 바꾸기
#f10
합과 곱 :: x² + (p + q)x + pq = (x + p)(x + q) :: 더해서 가운데, 곱해서 끝
0의 성질 :: AB = 0 ⇒ A = 0 or B = 0 :: 오른쪽이 0일 때만
#f11
넓이 :: 삼각형 ½bh,  원 πr²,  사다리꼴 ½(a + b)h :: 제곱 단위로 답하기
둘레 :: 원 2πr = πd :: 지름인지 반지름인지 보기
피타고라스 :: a² + b² = c² :: 직각삼각형에서 c는 빗변
#f12
평균 :: {모두 더한 것//개수} :: 0도 하나로 셈
확률 :: {원하는 것의 수//전체의 수} :: 0부터 1까지
안 일어날 확률 :: 1 − P :: at least one이 보이면
#f13
길이, 넓이, 부피 :: 1 m = 10² cm,  1 m² = 10⁴ cm²,  1 m³ = 10⁶ cm³ :: 넓이는 두 번, 부피는 세 번
부피와 리터 :: 1 dm³ = 1 litre = 1000 cm³ :: 화학에서 늘 씀
#f14
대입 :: f(a): x 자리에 a를 괄호째 :: 음수일 때 괄호가 꼭 필요
거꾸로 :: f(x) = k를 풀기 :: f(k)와 다름
#f15
변화의 빠르기 :: {나중 값 − 처음 값//걸린 시간} :: 그래프의 기울기
#f16
음수로 나누기 :: −ax < b ⇔ x > −{b//a}  (a > 0) :: 부등호가 뒤집힘
기호 :: at least ≥,  at most ≤,  more than >,  less than < :: 같음이 들어가는지 보기
#tb1
더하기 :: {a//x} + {b//y} = {ay + bx//xy} :: 위에는 상대의 분모를 곱함
약분 :: {ab//ac} = {b//c} :: 곱하기로 묶인 것만 지움
#tb2
완전제곱식 :: x² + bx + c = (x + {b//2})² − ({b//2})² + c :: 절반, 그 제곱을 빼기
꼭짓점 :: y = a(x − h)² + k ⇒ (h, k) :: 괄호 안의 부호는 반대로
#tb3
외울 값 :: sin 30° = ½,  cos 60° = ½,  tan 45° = 1,  sin 60° = {√3//2} :: 계산기 없이 나올 때
대칭 :: sin(180° − θ) = sin θ,  cos(360° − θ) = cos θ :: 두 번째 답을 찾을 때
#tb4
로그의 뜻 :: a^(x) = b ⇔ x = log_(a) b :: “몇 번 곱하면?”
분수 지수 :: a^(1/n) = ⁿ√a :: 루트를 지수로 바꿀 때
#tb5
미분 :: x^(n) → nx^(n − 1) :: 지수를 앞으로, 하나 줄이기
적분 :: x^(n) → {x^(n + 1)//n + 1} + C :: 하나 늘리고 그 수로 나누기
#fb1
허수 :: i² = −1,  √(−a) = i√a  (a > 0) :: 판별식이 음수일 때
i의 되풀이 :: i, −1, −i, 1 :: 지수를 4로 나눈 나머지로
#fb2
대입법 :: y = mx + c를 다른 식에 넣기 :: 한 문자가 혼자 있을 때
답의 수 :: 만남 1개, 평행 0개, 같은 직선 무한히 :: 계수의 비를 보기
#fb3
벡터 AB :: b − a :: 도착 − 출발
크기 :: |(x, y)| = √(x² + y²) :: 그냥 더하지 않기
단위벡터 :: {a//|a|} :: 길이를 1로
#fb4
e와 ln :: e^(ln x) = x,  ln(e^(x)) = x :: 서로 되돌림
로그 법칙 :: ln a + ln b = ln ab,  n ln a = ln a^(n) :: ln(a + b)에는 법칙이 없음
#fb5
연쇄법칙 :: {dy//dx} = {dy//du} × {du//dx} :: 바깥 먼저, 안의 미분을 곱함
곱의 법칙 :: (uv)′ = u′v + uv′ :: 번갈아 미분
기본 적분 :: ∫ e^(kx) dx = {1//k}e^(kx) + C,  ∫ {1//x} dx = ln|x| + C :: 지수 규칙이 안 되는 둘
#fb6
등차수열 :: u_(n) = a + (n − 1)d :: 간격은 n − 1개
1부터 n까지 :: Σr = ½n(n + 1) :: 짝지어 더하기
상수의 합 :: Σ_(r = 1)^(n) c = cn :: 1이 아니라 n번 더함
#k1
기회비용 :: 포기한 것 가운데 가장 좋았던 하나 :: 모두 더하지 않음
#k2
균형 :: Q_(d) = Q_(s) :: 사려는 양 = 팔려는 양
부족과 남음 :: Q_(d) − Q_(s),  Q_(s) − Q_(d) :: 값이 낮으면 부족, 높으면 남음
#k3
방향 읽기 :: 가격과 양이 함께 → 수요,  서로 반대로 → 공급 :: 어느 선이 움직였는지 찾을 때
#k4
이윤 :: profit = revenue − total cost :: 매출이 아님
하나마다 남는 돈 :: price − variable cost :: 이것으로 고정비를 메움
#k5
실업률 :: {unemployed//labour force} × 100 :: 전체 인구로 나누지 않음
살 수 있는 양의 변화 :: 월급 상승률 − 물가상승률 :: 어림으로
#k6
to와 by :: fell to 20: 지금 20,  fell by 20: 20만큼 줄어듦 :: 숫자를 읽기 전에 확인
#cb1
상태 변화 :: solid → liquid → gas: 에너지 흡수 :: 거꾸로면 내놓음
#cb2
중성자 수 :: mass number − atomic number :: 질량수는 양성자 + 중성자
전자 채우기 :: 2, 8, 8, … :: 안쪽 껍질부터
#cb3
이온의 전하 :: 1족 +1, 2족 +2, 13족 +3, 16족 −2, 17족 −1 :: 바깥 전자를 잃거나 얻어서
식 맞추기 :: 전하의 합 = 0 :: Mg²⁺와 Cl⁻ → MgCl₂
#cb4
질량 보존 :: 반응물의 질량 = 생성물의 질량 :: 원자의 수가 그대로
#cb5
몰 :: n = {m//M_(r)} :: m은 g
M_(r) 구하기 :: M_(r) = Σ(A_(r) × 개수) :: 앞의 큰 숫자는 안 곱함
#cb6
중화 :: H⁺ + OH⁻ → H₂O :: 산과 염기의 알맹이
산의 반응 :: 금속 → 염 + H₂,  염기 → 염 + H₂O,  탄산염 → 염 + H₂O + CO₂ :: 생기는 것을 외우기
#bb1
배율 :: magnification = {image size//actual size} :: 단위를 먼저 맞춤
단위 :: 1 mm = 1000 µm,  1 µm = 1000 nm :: 세포는 µm
#bb2
효소와 조각 :: starch → glucose,  protein → amino acids,  lipid → fatty acids + glycerol :: 효소 이름의 끝은 -ase
#bb3
유산소 호흡 :: glucose + oxygen → carbon dioxide + water :: 에너지는 물질이 아니라 따로 씀
심박출량 :: stroke volume × heart rate :: 1분에 내보내는 피
#bb4
Aa × Aa :: 1 AA : 2 Aa : 1 aa → 겉모습 3 : 1 :: 아이마다 새로 뽑는 확률
#bb5
광합성 :: carbon dioxide + water → glucose + oxygen :: 빛이 있어야 함
에너지 전달 효율 :: {다음 단계의 에너지//이 단계의 에너지} × 100 :: 보통 10%쯤
#bb6
평균 :: {결과의 합//횟수} :: 튀는 값은 까닭을 적고 뺌
#zb1
부가가치 :: selling price − bought-in costs :: 월급과 임대료를 빼기 전
#zb2
책임 :: 무한: 내 재산까지,  유한: 넣은 돈까지 :: sole trader와 Ltd를 견줄 때
#zb3
시장 점유율 :: {우리 매출//시장 전체의 매출} × 100 :: 이익이 아니라 매출로
#zb4
이익 :: price × quantity − (fixed + variable × quantity) :: 변동비에는 개수를 곱함
손익분기점 :: {fixed costs//price − variable cost} :: 소수면 올림
#zb5
관리 범위 :: 바로 아래의 사람 수 :: 그 아래까지 세지 않음
#zb6
시간 :: {전체 시간//전체 점수} × 그 문제의 점수 :: 점수만큼만 쓰기
#m8
잔차 :: 잰 값 − 모델의 값 :: 0 둘레에 흩어지면 좋은 모델
퍼센트 오차 :: {|모델 − 실제|//실제} × 100 :: 얼마나 틀리는지 말할 때
#e1
PPF의 기울기 :: {포기한 Y//얻은 X} :: 점점 가팔라지면 기회비용이 커지는 것
#e15
가격의 세 가지 일 :: signal → incentive → ration :: 알리고, 부추기고, 나눔
#e19
공공재 :: non-rival + non-excludable :: 둘 다여야 함
#e20
최고가격의 부족 :: Q_(d) − Q_(s) at P_(max) :: 균형보다 낮을 때만 효과
최저가격의 남음 :: Q_(s) − Q_(d) at P_(min) :: 균형보다 높을 때만 효과
#e8
독점의 가격과 양 :: MC = MR에서 Q, 그 위의 AR에서 P :: P를 MR에서 읽지 않기
독점 이윤 :: (AR − AC) × Q :: 이윤을 최대로 하는 Q에서
사중손실 :: ½ × (P − MC) × (Q_(경쟁) − Q_(독점)) :: P와 MC는 독점의 양에서
#e17
평가 문장 :: 주장 → 까닭 → 사례 → however → it depends on … :: 9점 넘는 문제
#e23
지니계수 :: {A//A + B} :: A는 대각선과 로렌츠 곡선 사이. 0이면 똑같이, 1이면 한 사람이 모두
#e13
실질 이자율 :: nominal interest rate − inflation rate :: 빌리는 진짜 값 (어림)
통화 승수 :: {1//reserve ratio} :: 은행이 남기는 비율이 정해졌을 때의 최댓값
#e24
빚의 비율 :: {national debt//GDP} × 100 :: 나라끼리 견줄 때
평균세율 :: {tax paid//income} × 100 :: 누진세면 소득이 늘 때 올라감
#e25
노동생산성 :: {output//hours worked} :: 공급측 정책이 노리는 것
#e14
교역 조건의 범위 :: 두 나라의 기회비용 사이 :: 그래야 둘 다 이득
관세의 세수 :: tariff × (Q_(d) − Q_(s)) :: 관세 뒤의 수입량에 곱함
#e26
경상수지 :: 상품 + 서비스 + 소득 + 이전 :: 적자면 나가는 돈이 많음
#e16
기업에 미치는 환율 :: £ 강세: 수출 비쌈, 수입 쌈 :: SPICED로 외우기
#e27
잉여 생산능력 :: AC가 최저인 Q − 실제 Q :: 독점적 경쟁의 장기
#b12
주주의 배당 :: {나눠 주는 이익//주식 수} :: 한 주에 받는 돈
#b13
SMART :: Specific, Measurable, Achievable, Realistic, Time-bound :: 숫자와 날짜가 있는지 보기
#b14
SWOT :: 안: Strengths, Weaknesses / 밖: Opportunities, Threats :: 회사가 바꿀 수 있으면 안
#b15
이해관계자 지도 :: 힘(power) × 관심(interest) :: 둘 다 크면 가까이 챙기기
#b18
제품 수명 주기 :: introduction → growth → maturity → decline :: 현금은 성숙기에 가장 많음
#b20
중간 상인의 몫 :: {소비자 가격 − 공장 가격//소비자 가격} × 100 :: 경로가 길면 커짐
#b35
성찰의 네 걸음 :: 있었던 일 → 이론 → 깨달음 → 다음 행동 :: 일기와 다른 점
#b25
문화의 세 층 :: 보이는 것 → 내세우는 가치 → 속의 믿음 :: 속이 가장 바꾸기 어려움
#b26
힘의 장 :: 미는 힘 > 막는 힘이면 바뀜 :: 막는 힘을 줄이는 것이 먼저
#b30
상황에 맞추기 :: 급함, 일의 어려움, 직원의 경험 :: 세 가지를 보고 방식을 고름
#b33
순현재가치 (NPV) :: Σ(net cash flow × discount factor) − initial cost :: 0보다 크면 할 만함
할인율을 적용하기 :: {미래의 돈//(1 + r)^(n)} :: n년 뒤의 돈을 오늘의 값으로
#b4
여유 (float) :: 가장 긴 길 − 그 일이 있는 길 :: 0이면 임계경로
#x1
모순법 :: 반대를 가정 → 어긋남 → 처음 말이 맞음 :: √2가 무리수라는 증명
#x21
켤레 짝 :: 계수가 실수이면 z와 z*가 함께 근 :: 계수에 i가 있으면 안 됨
짝으로 만든 이차식 :: x² − 2Re(z)x + |z|² :: 켤레 두 개를 곱한 것
#x4
고윳값 :: det(M − λI) = 0 :: 합은 대각선의 합, 곱은 행렬식
#t3
호의 길이 :: s = rθ :: θ는 라디안
부채꼴의 넓이 :: ½r²θ :: θ는 라디안
도와 라디안 :: 180° = π :: 도 × {π//180}
#c19
껍질에 들어가는 전자 :: 2n² :: n = 1, 2, 3이면 2, 8, 18
이온화 에너지의 식 :: X(g) → X⁺(g) + e⁻ :: 기체 상태를 꼭 씀
#c2
결합 세기의 단서 :: 거대 구조 > 수소 결합 > 쌍극자 > 런던 힘 :: 녹는점을 견줄 때
#c20
결합각 :: 4쌍 109.5°,  비공유 1쌍 107°,  비공유 2쌍 104.5° :: 비공유 쌍 하나에 2.5°씩 줄어듦
평면과 직선 :: 3쌍 120°,  2쌍 180° :: 비공유 쌍이 없을 때
#c5
3주기 산화물 :: Na₂O, MgO 염기성 → Al₂O₃ 양쪽성 → P, S 산성 :: 왼쪽에서 오른쪽으로
#c15
질산은 :: Ag⁺(aq) + X⁻(aq) → AgX(s) :: Cl 흰색, Br 크림색, I 노란색
탄산염 확인 :: CO₃²⁻ + 2H⁺ → CO₂ + H₂O :: 석회수가 뿌옇게
#c9
움직이는 쪽 :: 바꾼 것을 줄이는 쪽 :: 촉매는 자리를 안 바꿈
온도와 K :: 발열 반응을 데우면 K가 작아짐 :: 농도와 압력은 K를 안 바꿈
#c26
첨가 중합 :: n CH₂=CHR → (–CH₂–CHR–)_(n) :: 이중결합이 열려 이어짐
불포화 확인 :: C=C + Br₂ → 주황색이 사라짐 :: 알케인은 그대로
#c17
S_(N)2의 속도 :: rate = k[RX][OH⁻] :: 1차에서
S_(N)1의 속도 :: rate = k[RX] :: 3차에서
#c12
산화 :: 1차 → 알데하이드 → 카복실산,  2차 → 케톤 :: 3차는 안 됨
에스터화 :: 알코올 + 카복실산 ⇌ 에스터 + 물 :: 진한 황산 촉매
#c13
퍼센트 불확도의 합 :: Σ({불확도//잰 값} × 100) :: 퍼센트 오차보다 크면 기구 탓
#c42
착이온의 전하 :: 금속의 산화수 + 리간드 전하의 합 :: 산화수를 거꾸로 구할 때
#c43
오존 분해 :: 2O₃ → 3O₂  (Cl· 촉매) :: Cl·이 다시 나옴
#bi1
축합과 가수분해 :: 단위체 + 단위체 ⇌ 큰 분자 + H₂O :: 이을 때 물이 나오고 끊을 때 들어감
#bi10
펌프 :: 3 Na⁺ 밖으로, 2 K⁺ 안으로 :: ATP를 씀
#bi24
근절의 변화 :: I band와 H zone은 짧아지고 A band는 그대로 :: 필라멘트 길이는 안 바뀜
#bi11
염색체 짝짓기의 가짓수 :: 2^(n) :: 사람이면 n = 23 (교차는 빼고)
#bi19
이중 수정 :: 수컷 핵 + 난세포 → 2n,  수컷 핵 + 극핵 둘 → 3n :: 배와 배젖
#bi12
여과율 (GFR) :: 1분에 걸러진 부피 (약 125 cm³ min⁻¹) :: 오줌의 양과 다름
되가져온 비율 :: {걸러진 양 − 오줌의 양//걸러진 양} × 100 :: 물은 99%쯤
#bi25
혈당 조절 :: 높으면 insulin → glycogen으로,  낮으면 glucagon → glucose로 :: 음성 피드백
#bi13
교배의 비 :: Aa × Aa 3 : 1,  AaBb × AaBb 9 : 3 : 3 : 1,  검정 교배 1 : 1 :: 서로 독립일 때
여러 유전자의 확률 :: P(A와 B) = P(A) × P(B) :: 따로 구해서 곱함
`.trim().split('\n')) { if (l[0] === '#') { id = l.slice(1).trim(); continue; } const a = l.split(' :: ').map(x => X(x.trim())); if (a.length !== 3) throw new Error('fml55 ' + id + ' ' + l); const L = FML[id] = FML[id] || []; if (!L.some(r => r[0] === a[0])) L.push(a); }
FML.m13 = FML.m13.filter(r => r[0] !== '두 점 사이 거리와 중점' && r[0] !== '원의 방정식 (표준형)'); // 같은 단원의 앞 카드와 똑같은 공식
/* 기호: [기호, 읽는 법(영어), 뜻, 과목 m 수학 s 과학 h 경제·경영] */
for (const l of `
∴ / ∵ | therefore / because | 그러므로 / 왜냐하면 | m
⇒ / ⇔ | implies / if and only if | 앞이면 뒤 / 앞뒤가 같은 말 | m
≡ | is identical to | 모든 x에서 같음 | m
≈ | is approximately equal to | 거의 같음 | msh
∝ | is proportional to | 비례함 | msh
Σ | sum of | 모두 더함 | msh
Δ | change in (delta) | 변한 양. 나중 − 처음 | msh
f′(x), dy/dx | f dash x, d y by d x | 미분한 것, 기울기 | m
∫ | the integral of | 적분, 넓이 | m
lim | the limit as | 다가가는 값 | m
∈ / ∉ | is in / is not in | 집합에 들어감 / 안 들어감 | m
ℝ, ℤ, ℕ | real numbers, integers, natural numbers | 실수, 정수, 자연수 | m
∪ / ∩ | union (or) / intersection (and) | 또는 / 그리고 | m
A′ | not A, the complement of A | A가 아닌 것 | m
P(A \\| B) | the probability of A given B | B일 때 A의 확률 | m
n! | n factorial | n부터 1까지 곱함 | m
ⁿCᵣ | n choose r | n개에서 r개 고르는 수 | m
x̄, μ | x bar, mu | 표본의 평균, 전체의 평균 | ms
s, σ | s, sigma | 표본의 표준편차, 전체의 표준편차 | ms
± | plus or minus | 더하거나 뺌. 답 두 개나 오차 | ms
\\|x\\| | the modulus of x | 절댓값, 벡터면 크기 | m
∞ | infinity | 끝없이 큼. 숫자가 아님 | m
⇌ | is in equilibrium with | 양쪽으로 일어나는 반응 | s
(s), (l), (g), (aq) | solid, liquid, gas, aqueous | 고체, 액체, 기체, 물에 녹음 | s
[H⁺] | the concentration of hydrogen ions | 대괄호는 농도 | s
° (ΔH°, E°) | standard conditions | 표준 상태에서 잰 값 | s
δ+ / δ− | delta positive / negative | 전자를 조금 빼앗김 / 조금 당김 | s
2n / n | diploid / haploid | 염색체 두 벌 / 한 벌 | s
ψ | water potential (psi) | 물퍼텐셜 | s
Q / P | quantity / price | 양 / 가격 | h
Y | national income | 국민소득 | h
AD / AS | aggregate demand / supply | 총수요 / 총공급 | h
MC / MR | marginal cost / revenue | 하나 더 만들 때의 비용 / 팔 때의 수입 | h
£1m / £1bn | one million / one billion pounds | 100만 / 10억 파운드 | h
pp | percentage points | 퍼센트끼리 뺀 것 | h
p.a. | per annum | 한 해에 | h`.trim().split('\n')) { const a = l.replace(/\\\|/g, '\u0001').split(' | ').map(x => x.replace(/\u0001/g, '|').trim()); if (a.length !== 4) throw new Error('sym55 ' + l); SYM55.push(a); }
/* 단위 바꾸기: [무엇, 바꾸는 법, 조심할 것, 과목] */
for (const l of `
cm³ → dm³ | ÷ 1000 | 25.0 cm³ = 0.0250 dm³. 농도 계산 전에 꼭 | s
cm³ → m³ | ÷ 1 000 000 | pV = nRT에서 | s
kPa → Pa | × 1000 | 100 kPa = 100 000 Pa | s
°C → K | + 273 | 온도 차이는 그대로 | s
kJ → J | × 1000 | q는 J, ΔH는 kJ mol⁻¹일 때가 많음 | s
mm → µm → nm | × 1000, 다시 × 1000 | 배율 계산 전에 같은 단위로 | s
mg → g → kg | ÷ 1000, 다시 ÷ 1000 | 몰 계산은 g으로 | s
분 → 초 | × 60 | Q = It의 t는 초 | ms
km/h → m/s | ÷ 3.6 | 72 km/h = 20 m/s | m
도 → 라디안 | × π ÷ 180 | 미적분, 호의 길이 앞에서 | m
m² → cm² | × 10 000 | 100을 두 번 곱함 | m
시간 → 소수 | 분 ÷ 60 | 1시간 30분 = 1.5시간 | msh
% → 소수 | ÷ 100 | 5% = 0.05 (0.5가 아님) | msh
million → billion | ÷ 1000 | £2,500m = £2.5bn | h
£ → 외국 돈 | × 환율 | 거꾸로는 나누기 (£1 = $1.25일 때) | h
한 달 → 한 해 | × 12 | 비율 계산의 기간을 맞추기 | h`.trim().split('\n')) { const a = l.split(' | ').map(x => x.trim()); if (a.length !== 4) throw new Error('unit55 ' + l); UNIT55.push(a); }
/* 지시어: 같은 것이 두 번 있던 것을 하나로 하고, 빠진 것을 더한다 */
for (const w of ['State', 'Find the exact value']) { const i = CMD.findIndex(c => c[0] === w); if (i >= 0) CMD.splice(i, 1); }
for (const l of `
Label / Annotate | 이름을 붙이세요 | 0 | sh | 그래프나 그림의 선, 축, 점에 이름을 써요. Annotate는 짧은 설명까지 붙여요. | P₁, Q₁, D₁ → D₂ | 축의 이름이나 단위를 빼먹어요.
Simplify | 간단히 하세요 | 2 | m | 더 묶거나 약분할 것이 없을 때까지 줄여요. | (x² − 9)/(x + 3) = x − 3 | 중간에서 멈추거나 더하기로 붙은 것을 지워요.
Expand | 괄호를 푸세요 | 2 | m | 모든 항을 곱한 다음 같은 것끼리 모아요. | (x + 3)² = x² + 6x + 9 | 가운데 항을 빠뜨려요.
Factorise | 인수분해하세요 | 2 | m | 곱의 꼴로 바꿔요. 답은 식이지 x의 값이 아니에요. | x² − 5x + 6 = (x − 2)(x − 3) | x = 2, 3이라고 써요.
Express … in terms of | ~에 대한 식으로 쓰세요 | 2 | m | 그 문자만 남을 때까지 바꿔요. | Express h in terms of r: h = 500/(πr²) | 다른 문자가 남아 있어요.
Differentiate / Integrate | 미분하세요 / 적분하세요 | 2 | m | 법칙을 고르고 첫 줄을 쓴 다음 정리해요. 부정적분에는 + C를 붙여요. | ∫ 6x² dx = 2x³ + C | + C를 빠뜨려요.
Predict | 예상하세요 | 1 | sh | 배운 규칙으로 무엇이 일어날지 쓰고, explain이 붙으면 까닭도 써요. | “The rate would double because [A] is doubled and the reaction is first order.” | 방향만 쓰고 얼마나인지 안 써요.
Complete | 채우세요 | 0 | msh | 표나 식의 빈칸을 채워요. 이미 적힌 숫자와 자릿수를 맞춰요. | 24.50, 24.45, 24.55 | 자릿수가 달라요.
Examine / Consider | 자세히 살피세요 | 3 | h | 여러 면을 하나씩 다루고 서로 어떻게 이어지는지 보여요. | “One effect is … This in turn …” | 한 가지만 길게 써요.
Use the data / extract | 자료를 써서 답하세요 | 1 | sh | 자료의 숫자나 말을 <b>반드시</b> 답에 넣어요. | “Sales fell from £4.2m to £3.1m (26%), so …” | 배운 말만 쓰고 자료를 안 써요.`.trim().split('\n')) { const a = l.split(' | ').map(x => x.trim()); if (a.length !== 7) throw new Error('cmd55 ' + l); a[2] = +a[2]; if (!CMD.some(c => c[0] === a[0])) CMD.push(a); }
/* 그래프가 없던 단원 */
const f = (fn, a, b, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; }), l = (pts, c, name) => ({ k: 'l', pts, c, name: name || '' }), ar = (pts, c) => ({ k: 'a', pts, c, name: '' }), d = (x, y, X, Y, old) => ({ k: 'd', x, y, X: X || '', Y: Y || '', old }), o = (x, y) => ({ k: 'o', x, y }), t = (x, y, s, c) => ({ k: 't', x, y, s, c, pl: 1 }), bar = (x, w, h, c) => ar([[x, 0], [x, h], [x + w, h], [x + w, 0]], c), S = (b, p, ko, en) => ({ b, p, ko, en }), E = Math.exp;
Object.assign(GRAPHS, {
  lib_choice: { t: '하루를 어떻게 나눌까', x: 'Hours of study', y: 'Hours of work', s: [
    S('할 수 있는 것', [l([[0, 80], [80, 0]], 'dem', ''), o(20, 60), o(60, 20), t(28, 66, 'A'), t(68, 27, 'B')], '하루에 쓸 시간이 8시간뿐이라면 선 위의 점만 고를 수 있어요. 공부를 늘리면 일이 줄어요.', 'With eight hours, more study means less paid work.'),
    S('포기한 것', [l([[0, 80], [80, 0]], 'dem', ''), d(20, 60, '2', '6'), d(60, 20, '6', '2'), l([[20, 60], [60, 60]], 'old'), l([[60, 60], [60, 20]], 'old')], 'A에서 B로 가면 공부 4시간을 얻고 일 4시간을 포기해요. 포기한 일이 기회비용이에요.', 'Moving from A to B costs four hours of work.')] },
  lib_infl: { t: '물가상승률이 내려가도 물가는 오른다', x: 'Year', y: '', s: [
    S('물가상승률', [bar(8, 12, 30, 'mute'), bar(26, 12, 70, 'bad'), bar(44, 12, 50, 'mute'), bar(62, 12, 20, 'good'), t(14, 37, '3%'), t(32, 77, '7%'), t(50, 57, '5%'), t(68, 27, '2%')], '물가상승률은 7%에서 2%로 내려왔어요. 막대가 낮아졌지만 아직 0보다 커요.', 'The inflation rate is falling but is still positive.'),
    S('물가의 높이', [l([[8, 20], [14, 26.5], [32, 42], [50, 54], [68, 59]], 'sup', ''), o(14, 26.5), o(32, 42), o(50, 54), o(68, 59), t(72, 70, '계속 올라가요')], '같은 해의 물가 높이예요. 오르는 속도만 느려졌을 뿐 값은 계속 올라요.', 'Prices keep rising, only more slowly.')] },
  lib_read: { t: '한 문장을 선으로', x: 'Time', y: 'Price (£)', s: [
    S('rose by £20', [l([[10, 40], [45, 40], [60, 60], [92, 60]], 'dem', ''), t(24, 48, '£40'), t(80, 68, '£60')], 'by는 변한 크기예요. £40에서 £20만큼 올라 £60이 돼요.', 'The price rose by £20, from £40 to £60.'),
    S('fell to £20', [l([[10, 60], [45, 60], [60, 20], [92, 20]], 'dem', ''), t(24, 68, '£60'), t(80, 28, '£20')], 'to는 도착한 값이에요. 떨어진 크기는 £40이에요.', 'The price fell to £20.')] },
  lib_info: { t: '정보가 모자랄 때', x: 'Quantity', y: 'Price', s: [
    S('해로운 줄 모르면', [l([[8, 92], [88, 24]], 'dem', 'D (실제)'), l([[8, 72], [64, 24]], 'third', 'D (제대로 알 때)'), l([[8, 14], [88, 84]], 'sup', 'S'), d(53.2, 53.6, 'Q₁', 'P₁'), d(41.5, 43.3, 'Q*', 'P*', 1)], '해로움을 모르면 수요가 너무 커요. 시장의 양 Q₁이 바람직한 양 Q*보다 많아요. 이것이 정보 실패예요.', 'With poor information, consumers buy more than they would if fully informed.'),
    S('알려 주면', [l([[8, 92], [88, 24]], 'old', ''), l([[8, 72], [64, 24]], 'dem', 'D'), l([[8, 14], [88, 84]], 'sup', 'S'), d(41.5, 43.3, 'Q*', 'P*')], '경고 문구나 광고로 알려 주면 수요가 왼쪽으로 가서 Q*에 가까워져요.', 'Information shifts demand to the left.')] },
  lib_melt: { t: '구조에 따라 녹는점이 달라요', x: '', y: 'Melting point (°C)', s: [
    S('네 물질', [bar(8, 14, 4, 'mute'), bar(30, 14, 22.5, 'bad'), bar(52, 14, 41, 'deep'), bar(74, 14, 93, 'good'), t(15, 11, 'I₂ 114'), t(37, 30, 'NaCl 801'), t(59, 48, 'Fe 1538'), t(81, 99, 'C 3600쯤')], '분자(I₂)는 약한 힘만 끊으면 돼서 낮아요. 이온, 금속, 거대 공유 결합은 구조 전체의 센 결합을 끊어야 해요.', 'Giant structures have high melting points because strong bonds must be broken.')] },
  lib_mole: { t: '몰과 질량은 비례한다', x: 'Amount (mol)', y: 'Mass (g)', s: [
    S('세 물질', [l([[0, 0], [90, 18]], 'dem', 'H₂O (18)'), l([[0, 0], [90, 44]], 'sup', 'CO₂ (44)'), l([[0, 0], [90, 90]], 'third', 'CaCO₃ (100)'), t(45, 92, '기울기 = Mᵣ')], '질량 = 몰수 × Mᵣ이라 원점을 지나는 직선이에요. 기울기가 Mᵣ이라 무거운 물질일수록 가팔라요.', 'The gradient of each line is the relative formula mass.'),
    S('같은 질량이면', [l([[0, 0], [90, 18]], 'dem', 'H₂O'), l([[0, 0], [90, 90]], 'third', 'CaCO₃'), l([[0, 15], [88, 15]], 'old'), o(75, 15), o(15, 15)], '질량이 같으면 Mᵣ이 작은 물이 훨씬 많은 몰수예요.', 'For the same mass, the lighter substance has more moles.')] },
  lib_alkene: { t: '사슬이 길면 끓는점이 높다', x: 'Number of carbon atoms', y: 'Boiling point (°C)', s: [
    S('알켄의 끓는점', [l([[20, 11.7], [35, 26.3], [50, 41.9], [65, 55], [80, 66]], 'dem', ''), o(20, 11.7), o(35, 26.3), o(50, 41.9), o(65, 55), o(80, 66), t(20, 5, 'C₂ −104'), t(50, 33, 'C₄ −6'), t(82, 76, 'C₆ 63')], '탄소가 늘면 전자가 많아지고 맞닿는 넓이가 커져 런던 힘이 세져요. 알케인과 같은 흐름이에요.', 'Longer chains have stronger London forces.')] },
  lib_glucose: { t: '식사 뒤의 혈당', x: 'Time after a meal (hours)', y: 'Blood glucose', s: [
    S('건강한 사람', [l(f(x => 30 + 26 * (x / 18) * E(1 - x / 18), 0, 92), 'dem', ''), l([[0, 30], [92, 30]], 'old'), t(26, 64, 'insulin이 나와 내려가요')], '밥을 먹으면 올랐다가 인슐린 때문에 두세 시간 안에 처음으로 돌아와요.', 'Insulin returns blood glucose to normal.'),
    S('제1형 당뇨', [l(f(x => 30 + 26 * (x / 18) * E(1 - x / 18), 0, 92), 'old', ''), l(f(x => 50 + 42 * (1 - E(-x / 14)) * E(-x / 260), 0, 92), 'sup', ''), t(50, 96, '높은 채로 오래 있어요')], '인슐린을 못 만들면 처음부터 높고, 오른 다음 잘 안 내려와요. 그래서 주사가 필요해요.', 'Without insulin, glucose stays high for a long time.')] },
  lib_muscle: { t: '근절의 길이와 힘', x: 'Sarcomere length (µm)', y: 'Tension', s: [
    S('겹친 만큼 힘이 나요', [l([[16, 8], [34, 70], [44, 86], [54, 86], [88, 4]], 'dem', ''), t(49, 94, '가장 셈'), t(20, 50, '너무 겹침'), t(82, 40, '안 겹침'), t(49, -6, '2.0–2.2')], '굵은 필라멘트의 머리가 얇은 필라멘트에 많이 닿을수록 힘이 세요. 너무 늘어나면 닿는 곳이 줄고, 너무 겹치면 서로 막아요.', 'Tension depends on how many cross-bridges can form.')] },
  lib_cross: { t: '아이가 많아지면 3 : 1에 가까워져요', x: 'Number of offspring', y: 'Share with dominant phenotype', s: [
    S('Aa × Aa', [l([[0, 75], [92, 75]], 'old'), l([[6, 100 - 4], [12, 50], [20, 67], [28, 80], [38, 70], [50, 77], [62, 73], [76, 76], [90, 75]], 'dem', ''), t(80, 84, '75%')], '몇 명일 때는 비율이 크게 흔들려요. 많아질수록 75%(3 : 1)에 다가가요. 3 : 1은 꼭 지켜지는 수가 아니라 확률이에요.', 'The ratio approaches 3 : 1 as the number of offspring increases.')] }
,
  lib_macl: { t: '항을 더할수록 가까워져요', x: 'x', y: 'y', s: [
    S('1차까지', [l(f(x => 30 * E((x - 30) / 30), 4, 64), 'dem', 'eˣ'), l(f(x => 30 * (1 + (x - 30) / 30), 4, 92), 'sup', '1 + x'), o(30, 30)], 'x = 0 근처에서는 직선 1 + x만으로도 거의 같아요. 멀어지면 벌어져요.', 'Near x = 0, the line 1 + x is a good approximation to the curve.'),
    S('2차까지', [l(f(x => 30 * E((x - 30) / 30), 4, 64), 'dem', 'eˣ'), l(f(x => { const z = (x - 30) / 30; return 30 * (1 + z + z * z / 2); }, 4, 67), 'sup', '1 + x + x²/2'), o(30, 30)], 'x²의 항까지 더하면 더 먼 곳까지 붙어 있어요. 항을 더할수록 맞는 범위가 넓어져요.', 'Adding more terms makes the approximation good over a wider range.')] },
  lib_polym: { t: '벤젠은 예상보다 안정하다', x: '', y: 'Enthalpy released on hydrogenation (kJ mol⁻¹)', s: [
    S('수소를 붙일 때 나오는 열', [bar(12, 18, 24, 'mute'), bar(41, 18, 72, 'bad'), bar(70, 18, 41.6, 'good'), t(21, 31, '120'), t(50, 79, '360'), t(79, 49, '208'), t(21, -7, 'C=C 하나'), t(50, -7, '셋이라면'), t(79, -7, '벤젠')], '이중결합이 셋이라면 120 × 3 = 360이 나와야 하는데 벤젠은 208뿐이에요. 152만큼 더 안정하다는 뜻이고, 전자가 고리 전체에 퍼져 있다는 증거예요.', 'Benzene releases 152 kJ mol⁻¹ less than expected, so it is more stable.')] },
  lib_colour: { t: '착이온의 색이 생기는 까닭', x: '', y: 'Energy', s: [
    S('d 오비탈이 갈라져요', [l([[8, 45], [30, 45]], 'ink'), l([[46, 30], [84, 30]], 'dem'), l([[46, 68], [84, 68]], 'sup'), l([[30, 45], [46, 30]], 'old'), l([[30, 45], [46, 68]], 'old'), t(19, 53, '이온 혼자'), t(65, 21, '낮은 d 오비탈 3개'), t(65, 77, '높은 d 오비탈 2개'), t(90, 49, 'ΔE')], '리간드가 다가오면 d 오비탈이 두 높이로 갈라져요. 전자가 ΔE만큼의 빛을 흡수해 위로 올라가고, 흡수하지 않은 색이 우리 눈에 보여요.', 'Ligands split the d orbitals. Electrons absorb light with energy equal to ΔE.')] },
  lib_atom: { t: '같은 제품, 다른 길', x: '', y: 'Mass (%)', s: [
    S('두 가지 만드는 법', [bar(16, 24, 44, 'good'), ar([[16, 44], [16, 90], [40, 90], [40, 44]], 'bad'), bar(60, 24, 90, 'good'), t(28, 20, '쓸 것 49%'), t(28, 66, '버릴 것 51%'), t(72, 45, '쓸 것 100%'), t(28, -7, '치환 반응'), t(72, -7, '첨가 반응')], '원자 경제성은 반응물 가운데 쓸모 있는 물질이 되는 비율이에요. 첨가 반응은 버리는 것이 없어 100%예요. (왼쪽 숫자는 예시)', 'Addition reactions have 100% atom economy because there is only one product.')] }
});
for (const [u, g] of [['x22', 'lib_macl'], ['c41', 'lib_polym'], ['c42', 'lib_colour'], ['c43', 'lib_atom'], ['k1', 'lib_choice'], ['k5', 'lib_infl'], ['k6', 'lib_read'], ['e19', 'lib_info'], ['c2', 'lib_melt'], ['c3', 'lib_mole'], ['c26', 'lib_alkene'], ['bi25', 'lib_glucose'], ['bi24', 'lib_muscle'], ['bi13', 'lib_cross']]) { const x = UNITS.find(x => x.id === u); if (x && !x.graph) x.graph = g; }
}

;
/* IEN_SAFE58_V1: BANK55는 문장 판단 문제가 없던 단원의 문장들(맞는 문장 | 틀린 문장 | 까닭), CASE55는 상황 문제. newq55.js가 읽는다. 줄은 뒤에만 더한다 */
var BANK55 = `
#f1
Subtracting a negative number is the same as adding. | Subtracting a negative number gives a smaller answer. | 3 − (−2) = 5처럼 더하기가 돼요.
(−3)² is 9. | (−3)² is −9. | 괄호째 두 번 곱해서 양수예요.
In 2 + 3 × 4, the multiplication is done first. | In 2 + 3 × 4, the addition is done first. | 2 + 12 = 14예요.
−7 is less than −2. | −7 is greater than −2. | 0에서 왼쪽으로 멀수록 작아요.
A negative number divided by a negative number is positive. | A negative number divided by a negative number is negative. | 부호가 같으면 양수예요.
#f2
To divide by a fraction, multiply by its reciprocal. | To divide by a fraction, turn the first fraction upside down. | 뒤의 분수만 뒤집어요.
1/3 is greater than 1/4. | 1/3 is less than 1/4. | 적게 나눌수록 한 조각이 커요.
Fractions need a common denominator before they are added. | Fractions need a common denominator before they are multiplied. | 곱할 때는 그냥 위끼리, 아래끼리 곱해요.
6/8 and 3/4 are equal. | 6/8 is greater than 3/4. | 위아래를 2로 나누면 같아요.
Multiplying by 1/2 gives the same result as dividing by 2. | Multiplying by 1/2 gives the same result as dividing by 1/2. | ½로 나누면 오히려 두 배가 돼요.
#f3
To increase a number by 5%, multiply it by 1.05. | To increase a number by 5%, multiply it by 1.5. | 1.5는 50%를 늘릴 때예요.
A 10% rise followed by a 10% fall gives a lower final value. | A 10% rise followed by a 10% fall returns to the original value. | 1.1 × 0.9 = 0.99라 1% 작아져요.
Percentage change is always divided by the original value. | Percentage change is always divided by the new value. | 처음 값이 기준이에요.
0.07 is the same as 7%. | 0.07 is the same as 70%. | 100을 곱하면 돼요.
A ratio of 2 : 3 means the first part is 2/5 of the total. | A ratio of 2 : 3 means the first part is 2/3 of the total. | 전체는 2 + 3 = 5예요.
#f4
Any non-zero number to the power 0 is 1. | Any non-zero number to the power 0 is 0. | 같은 것끼리 나눈 값이라 1이에요.
2⁻³ equals 1/8. | 2⁻³ equals −8. | 음수 지수는 분수로 뒤집어요.
√50 can be written as 5√2. | √50 can be written as 2√5. | √25 × √2예요.
x³ × x⁴ equals x⁷. | x³ × x⁴ equals x¹². | 곱할 때는 지수를 더해요.
(x³)² equals x⁶. | (x³)² equals x⁵. | 거듭제곱의 거듭제곱은 지수를 곱해요.
#f5
3x + 2x simplifies to 5x. | 3x + 2y simplifies to 5xy. | 문자가 다르면 합칠 수 없어요.
−(x − 4) is equal to −x + 4. | −(x − 4) is equal to −x − 4. | 괄호 앞의 −가 안의 부호를 모두 바꿔요.
2a means 2 multiplied by a. | 2a means 2 added to a. | 곱하기 기호를 생략한 거예요.
When a = 3, 2a² equals 18. | When a = 3, 2a² equals 36. | 제곱은 a에만 붙어요.
x² and x are not like terms. | x² and x are like terms. | 지수까지 같아야 동류항이에요.
#f6
(x + 5)² expands to x² + 10x + 25. | (x + 5)² expands to x² + 25. | 가운데의 2 × 5 × x가 있어요.
x² − 49 factorises to (x − 7)(x + 7). | x² − 49 factorises to (x − 7)². | 제곱의 차예요.
The highest common factor of 6x² and 9x is 3x. | The highest common factor of 6x² and 9x is 18x². | 18x²은 최소공배수예요.
(x + 2)(x − 3) has a constant term of −6. | (x + 2)(x − 3) has a constant term of −1. | 2 × (−3)이에요. −1은 x의 계수예요.
Expanding a factorised expression should give back the original. | Expanding a factorised expression should give a different expression. | 그래서 전개로 검산할 수 있어요.
#f7
You must do the same thing to both sides of an equation. | You may do something to one side of an equation only. | 한쪽만 바꾸면 더는 같지 않아요.
If 3x = 12, then x = 4. | If 3x = 12, then x = 9. | 3을 빼는 것이 아니라 3으로 나눠요.
If x/5 = 2, then x = 10. | If x/5 = 2, then x = 0.4. | 양쪽에 5를 곱해요.
You can check a solution by putting it into the original equation. | You can check a solution by putting it into the last line only. | 처음 식에 넣어야 중간 실수를 찾아요.
5 − x = 2 has the solution x = 3. | 5 − x = 2 has the solution x = −3. | 5 − 3 = 2예요.
#f8
Speed equals distance divided by time. | Speed equals time divided by distance. | km/h는 km ÷ h예요.
If one number is x and the total is 20, the other number is 20 − x. | If one number is x and the total is 20, the other number is x − 20. | 전체에서 빼요.
“3 more than x” is written x + 3. | “3 more than x” is written 3x. | 3x는 x의 3배예요.
If A = lw, then w = A/l. | If A = lw, then w = A − l. | 곱한 것은 나눠서 되돌려요.
30 minutes should be written as 0.5 hours when speed is in km/h. | 30 minutes should be written as 0.3 hours when speed is in km/h. | 30 ÷ 60 = 0.5예요.
#f9
Parallel lines have equal gradients. | Parallel lines have gradients with a product of −1. | 곱이 −1이면 수직이에요.
The line y = 4x − 3 crosses the y-axis at −3. | The line y = 4x − 3 crosses the y-axis at 4. | 4는 기울기예요.
A line that falls from left to right has a negative gradient. | A line that falls from left to right has a positive gradient. | 오른쪽으로 갈 때 내려가면 음수예요.
A horizontal line has gradient 0. | A horizontal line has no defined gradient. | 기울기를 말할 수 없는 것은 세로 선이에요.
The line x = 2 is vertical. | The line x = 2 is horizontal. | x가 늘 2인 점들이라 세로예요.
#f10
If (x − 3)(x + 1) = 0, then x = 3 or x = −1. | If (x − 3)(x + 1) = 0, then x = −3 or x = 1. | 각 괄호를 0으로 만드는 값이에요.
x² = 5x has two solutions, 0 and 5. | x² = 5x has only one solution, 5. | x로 나누면 0을 잃어버려요.
One side must be 0 before you use factors to solve an equation. | One side can be any number when you use factors to solve an equation. | 곱이 0일 때만 둘 중 하나가 0이에요.
x² − 9 = 0 has solutions 3 and −3. | x² − 9 = 0 has the single solution 3. | 제곱해서 9가 되는 수는 둘이에요.
x² + 6x + 9 = 0 has one repeated root. | x² + 6x + 9 = 0 has two different roots. | (x + 3)² = 0이라 −3 하나예요.
#f11
The area of a circle is πr². | The area of a circle is 2πr. | 2πr은 둘레예요.
In a right-angled triangle, the hypotenuse is the longest side. | In a right-angled triangle, the hypotenuse is the shortest side. | 직각의 맞은편이 가장 길어요.
1 m² equals 10 000 cm². | 1 m² equals 100 cm². | 100을 두 번 곱해요.
The angles of a triangle add up to 180°. | The angles of a triangle add up to 360°. | 360°는 사각형이에요.
If every length is doubled, the area becomes four times as large. | If every length is doubled, the area becomes twice as large. | 가로도 세로도 두 배라 네 배예요.
#f12
A probability is always between 0 and 1. | A probability can be greater than 1. | 1보다 크면 계산이 틀린 거예요.
The median is the middle value of ordered data. | The median is the most common value. | 가장 흔한 값은 최빈값이에요.
P(A does not happen) = 1 − P(A). | P(A does not happen) = 1 + P(A). | 둘을 더하면 1이에요.
One very large value affects the mean more than the median. | One very large value affects the median more than the mean. | 평균은 모든 값을 더하니까요.
For independent events, P(A and B) is the product of the probabilities. | For independent events, P(A and B) is the sum of the probabilities. | “and”는 곱해요.
#f13
1 litre equals 1000 cm³. | 1 litre equals 100 cm³. | 1 dm³ = 10 × 10 × 10 cm³예요.
To change km/h into m/s, divide by 3.6. | To change km/h into m/s, multiply by 3.6. | 1000 ÷ 3600이에요.
0.00407 has three significant figures. | 0.00407 has five significant figures. | 앞의 0은 세지 않아요.
An estimate uses rounded numbers to check an answer. | An estimate must be exactly equal to the answer. | 크기가 맞는지만 보는 거예요.
Rounding should be done at the end of a calculation. | Rounding should be done at every step of a calculation. | 중간에 반올림하면 오차가 쌓여요.
#f14
f(3) means the value of f when x = 3. | f(3) means f multiplied by 3. | 괄호 안에 넣는 수예요.
If f(x) = x², then f(−2) = 4. | If f(x) = x², then f(−2) = −4. | 괄호째 제곱해요.
Solving f(x) = 5 means finding x. | Solving f(x) = 5 means putting 5 in place of x. | 5를 넣는 것은 f(5)예요.
A function gives exactly one output for each input. | A function may give several outputs for one input. | 하나를 넣으면 하나만 나와요.
If f(x) = 2x + 1, then f(x + 1) = 2x + 3. | If f(x) = 2x + 1, then f(x + 1) = 2x + 2. | 2(x + 1) + 1이에요.
#f15
A flat part of a distance–time graph means the object is not moving. | A flat part of a distance–time graph means constant speed. | 거리가 안 변하면 멈춘 거예요.
A steeper line shows a faster rate of change. | A steeper line shows a slower rate of change. | 같은 시간에 더 많이 변해요.
You should read the units on both axes first. | The units on the axes do not affect the answer. | 천 명인지 백만 명인지에 따라 답이 달라요.
A rate of change is a change in y divided by a change in x. | A rate of change is a change in x divided by a change in y. | 세로 ÷ 가로예요.
A straight line through the origin shows direct proportion. | Every straight line shows direct proportion. | 원점을 지나야 비례예요.
#f16
Multiplying an inequality by −1 reverses the sign. | Multiplying an inequality by −1 does not change the sign. | 2 < 3이지만 −2 > −3이에요.
x ≥ 4 includes the number 4. | x ≥ 4 does not include the number 4. | 밑줄이 있으면 같음이 들어가요.
An open circle means the end value is not included. | An open circle means the end value is included. | 빈 동그라미는 빠진다는 뜻이에요.
“At most 10” is written x ≤ 10. | “At most 10” is written x ≥ 10. | 많아야 10이라 10 이하예요.
Adding the same number to both sides keeps the inequality true. | Adding the same number to both sides reverses the inequality. | 뒤집히는 것은 음수를 곱하거나 나눌 때뿐이에요.
#m1
A quadratic equation has equal roots when b² − 4ac = 0. | A quadratic equation has equal roots when b² − 4ac > 0. | 0보다 크면 서로 다른 두 근이에요.
Simultaneous equations give the points where two graphs meet. | Simultaneous equations give the points where each graph meets the x-axis. | 두 식을 함께 만족하는 점이에요.
If b² − 4ac is negative, there are no real roots. | If b² − 4ac is negative, there are two negative roots. | 음수의 제곱근은 실수가 아니에요.
x² + 8x can be written as (x + 4)² − 16. | x² + 8x can be written as (x + 4)² + 16. | 생긴 16을 빼 줘야 해요.
A tangent to a curve gives a repeated root. | A tangent to a curve gives no root. | 한 점에서 닿으니 같은 근이 두 번이에요.
#m2
The solution of x² < 9 is −3 < x < 3. | The solution of x² < 9 is x < 3. | −5도 3보다 작지만 제곱하면 25예요.
Dividing an inequality by a negative number reverses the sign. | Dividing an inequality by a positive number reverses the sign. | 양수로 나누면 그대로예요.
x² > 4 means x < −2 or x > 2. | x² > 4 means −2 < x < 2. | 큰 쪽은 바깥이에요.
You should find the roots before solving a quadratic inequality. | You should take the square root of each side and ignore the negative root. | 음수 쪽 답을 잃어요.
Two inequalities joined by “and” need the overlap of both regions. | Two inequalities joined by “and” need all values in either region. | 둘 다 맞는 곳만이에요.
#m3
log a + log b = log ab. | log a + log b = log (a + b). | 더하기는 안에서 곱하기가 돼요.
ln 1 = 0. | ln 1 = 1. | e⁰ = 1이라서요.
The logarithm of a negative number is not a real number. | The logarithm of a negative number is a negative number. | 밑을 몇 번 곱해도 음수가 안 돼요.
An exponential decay model never reaches exactly zero. | An exponential decay model reaches zero after two half-lives. | 반씩 줄 뿐이라 0에 다가가기만 해요.
3 log x = log x³. | 3 log x = (log x)³. | 앞의 수는 안의 지수가 돼요.
#m4
If f(2) = 0, then (x − 2) is a factor of f(x). | If f(2) = 0, then (x + 2) is a factor of f(x). | 괄호를 0으로 만드는 값이 2여야 해요.
The remainder when f(x) is divided by (x + 3) is f(−3). | The remainder when f(x) is divided by (x + 3) is f(3). | x + 3 = 0이 되는 값을 넣어요.
A cubic equation has at least one real root. | A cubic equation may have no real roots. | 양쪽 끝이 반대로 가서 꼭 한 번은 지나요. 계수가 실수일 때예요.
When dividing, write a zero term for a missing power. | When dividing, leave out a missing power completely. | 자리를 비우면 줄이 어긋나요.
Dividing a cubic by a linear factor gives a quadratic. | Dividing a cubic by a linear factor gives another cubic. | 차수가 하나 줄어요.
#m18
A repeated factor (x − 1)² needs two separate fractions. | A repeated factor (x − 1)² needs only one constant over (x − 1). | A/(x − 1)과 B/(x − 1)²이 모두 필요해요.
An improper fraction should be divided before it is split. | An improper fraction can be split without division. | 위의 차수가 크거나 같으면 먼저 나눠요.
Putting x equal to a root of one factor removes a constant. | Putting x equal to a root of one factor removes every constant. | 그 괄호가 곱해진 것만 사라져요.
The identity is true for every value of x. | The identity is true only for the roots of the denominator. | 그래서 아무 수나 넣어 검산할 수 있어요.
Comparing coefficients gives simultaneous equations. | Comparing coefficients only works for constants. | x의 계수도, 상수항도 견줄 수 있어요.
#m13
The circle (x − 2)² + (y + 1)² = 9 has centre (2, −1). | The circle (x − 2)² + (y + 1)² = 9 has centre (−2, 1). | 부호를 바꿔 읽어요.
A tangent to a circle is perpendicular to the radius. | A tangent to a circle is parallel to the radius. | 닿는 점에서 직각이에요.
The gradients of perpendicular lines multiply to −1. | The gradients of perpendicular lines are equal. | 같으면 평행이에요.
The perpendicular bisector of a chord passes through the centre. | The perpendicular bisector of a chord never passes through the centre. | 이 성질로 중심을 찾아요.
The circle x² + y² = 25 has radius 5. | The circle x² + y² = 25 has radius 25. | 오른쪽은 반지름의 제곱이에요.
#m5
fg(x) means apply g first and then f. | fg(x) means apply f first and then g. | x에 가까운 것부터예요.
The graph of an inverse function is a reflection in y = x. | The graph of an inverse function is a reflection in the x-axis. | x와 y의 자리를 바꾼 것이에요.
y = f(x − 3) moves the graph 3 units to the right. | y = f(x − 3) moves the graph 3 units to the left. | 괄호 안은 반대로 움직여요.
Only one-to-one functions have an inverse. | Every function has an inverse. | 같은 값이 두 번 나오면 되돌릴 수 없어요.
The domain is the set of possible inputs. | The domain is the set of possible outputs. | 나오는 값의 모음은 치역이에요.
#m15
A repeated root means the curve touches the x-axis. | A repeated root means the curve never meets the x-axis. | 닿고 되돌아가요.
A cubic with a positive x³ term rises to the right. | A cubic with a positive x³ term falls to the right. | 큰 x에서는 x³이 모두를 이겨요.
A quartic curve can have up to three turning points. | A quartic curve can have up to four turning points. | 차수보다 하나 적어요.
The y-intercept is found by putting x = 0. | The y-intercept is found by putting y = 0. | y = 0은 x절편이에요.
Both ends of y = x⁴ go upwards. | The two ends of y = x⁴ go in opposite directions. | 짝수 차수라 양쪽이 같은 쪽이에요.
#m9
The sine rule is useful when a side and its opposite angle are known. | The sine rule is useful when only three sides are known. | 세 변만 알면 코사인법칙이에요.
The area of a triangle is ½ab sin C. | The area of a triangle is ½ab cos C. | 높이가 b sin C예요.
cos 120° is negative. | cos 120° is positive. | 90°보다 크면 cos은 음수예요.
The cosine rule becomes Pythagoras’ theorem when the angle is 90°. | The cosine rule becomes the sine rule when the angle is 90°. | cos 90° = 0이라 마지막 항이 사라져요.
sin²θ + cos²θ = 1 for every θ. | sin²θ + cos²θ = 1 only when θ is acute. | 모든 각에서 맞아요.
#m14
The period of y = sin 2x is 180°. | The period of y = sin 2x is 720°. | 두 배로 빨라서 반으로 줄어요.
The amplitude of y = 3 cos x is 3. | The amplitude of y = 3 cos x is 6. | 가운데에서 꼭대기까지예요.
y = tan x has a period of 180°. | y = tan x has a period of 360°. | tan은 180°마다 되풀이해요.
y = tan x is not defined at 90°. | y = tan x is equal to 1 at 90°. | cos 90° = 0으로 나눌 수 없어요.
sin x and sin(180° − x) are equal. | sin x and sin(360° − x) are equal. | 360° − x에서는 부호가 반대예요.
#m6
Standard deviation measures how spread out the data are. | Standard deviation measures the middle of the data. | 가운데는 평균이나 중앙값이에요.
Adding 5 to every value does not change the standard deviation. | Adding 5 to every value increases the standard deviation by 5. | 모두 함께 움직여 퍼진 정도는 그대로예요.
In a histogram, the area of a bar shows the frequency. | In a histogram, the height of a bar always shows the frequency. | 높이는 도수밀도예요.
The interquartile range is not affected by extreme values. | The interquartile range is the most affected by extreme values. | 가운데 절반만 봐요.
Variance is the square of the standard deviation. | Variance is the square root of the standard deviation. | 표준편차가 분산의 제곱근이에요.
#m7
Mutually exclusive events cannot happen together. | Mutually exclusive events are always independent. | 하나가 일어나면 다른 하나는 못 일어나니 독립이 아니에요.
The number of ways to choose 2 from 5 is 10. | The number of ways to choose 2 from 5 is 20. | 순서를 세지 않으니 20을 2로 나눠요.
Without replacement, the second probability changes. | Without replacement, the second probability stays the same. | 전체가 하나 줄어요.
P(at least one) equals 1 − P(none). | P(at least one) equals P(exactly one). | 두 번 이상도 들어가요.
P(A or B) is P(A) + P(B) − P(A and B). | P(A or B) is always P(A) + P(B). | 겹친 부분을 두 번 세게 돼요.
#m10
The derivative gives the gradient of the tangent. | The derivative gives the area under the curve. | 넓이는 적분이에요.
The derivative of a constant is 0. | The derivative of a constant is 1. | 안 변하니 기울기가 0이에요.
√x must be written as a power of x before it is differentiated. | √x has no derivative. | x의 ½제곱으로 쓰면 돼요.
At a stationary point, the gradient is 0. | At a stationary point, the value of y is 0. | 0인 것은 기울기예요.
Where f′(x) > 0, the function is increasing. | Where f′(x) > 0, the function is above the x-axis. | 기울기가 양수라는 말이지 높이가 아니에요.
#m16
The normal is perpendicular to the tangent. | The normal is parallel to the tangent. | 같은 점에서 직각이에요.
If a tangent has gradient 4, the normal has gradient −1/4. | If a tangent has gradient 4, the normal has gradient −4. | 뒤집고 부호를 바꿔요.
You need a point and a gradient to find a tangent. | You need two points on the curve to find a tangent. | 곡선 위의 두 점은 할선이에요.
A tangent at a stationary point is horizontal. | A tangent at a stationary point is vertical. | 기울기가 0이에요.
The tangent and the curve have the same gradient where they touch. | The tangent and the curve have the same gradient everywhere. | 그 점에서만 같아요.
#m11
A maximum has a negative second derivative. | A maximum has a positive second derivative. | 위가 볼록하면 음수예요.
You should write the quantity in terms of one variable before differentiating. | You should differentiate while two variables remain. | 조건으로 한 문자를 없애요.
The end points of the domain should also be checked. | The largest value is always at a stationary point. | 끝에서 더 클 수도 있어요.
An answer should be tested against the real situation. | A negative length is acceptable if the algebra is right. | 길이는 음수일 수 없어요.
Setting the derivative equal to 0 gives possible maxima and minima. | Setting the function equal to 0 gives possible maxima and minima. | 함수를 0으로 놓으면 x절편이에요.
#m12
An indefinite integral needs a constant of integration. | A definite integral needs a constant of integration. | 위 끝에서 아래 끝을 빼면 상수가 사라져요.
Integration reverses differentiation. | Integration is the same as differentiation. | 서로 되돌리는 일이에요.
The integral of x² is x³/3 + C. | The integral of x² is 2x + C. | 2x는 미분한 것이에요.
An area below the x-axis gives a negative integral. | An area below the x-axis gives a positive integral. | 넓이를 물으면 부호를 떼요.
Swapping the limits changes the sign of the integral. | Swapping the limits does not change the integral. | 빼는 순서가 바뀌어요.
#m19
The derivative of velocity is acceleration. | The derivative of velocity is displacement. | 위치는 속도를 적분한 것이에요.
A particle is at rest when v = 0. | A particle is at rest when a = 0. | 가속도가 0이면 속도가 일정한 것이에요.
Distance can be greater than displacement. | Distance can be less than the size of the displacement. | 되돌아온 길도 더하니 같거나 커요.
The area under a velocity–time graph is displacement. | The area under a velocity–time graph is acceleration. | 가속도는 기울기예요.
A negative velocity means moving in the opposite direction. | A negative velocity means slowing down. | 느려지는지는 가속도와 견줘야 해요.
#m17
The area between curves is the integral of upper minus lower. | The area between curves is the integral of lower minus upper. | 위에서 아래를 빼야 양수예요.
The limits are usually where the curves meet. | The limits are always 0 and 1. | 먼저 두 식을 같게 놓아요.
If the curves cross in the middle, the integral must be split. | If the curves cross in the middle, one integral is enough. | 위아래가 바뀌면 부호가 지워져요.
The area between curves is never negative. | The area between curves is negative below the x-axis. | 위 − 아래는 x축 아래에서도 양수예요.
Sketching the curves helps to see which one is higher. | The curve with the larger constant is always higher. | 구간마다 다를 수 있어요.
#m8
A model is a simplified version of a real situation. | A model is an exact copy of a real situation. | 덜 중요한 것은 빼요.
Predicting outside the range of the data is less reliable. | Predicting outside the range of the data is more reliable. | 흐름이 계속된다는 보장이 없어요.
Personal data should be used with consent. | Personal data can be used freely if it is online. | 공개되어 있어도 동의와 목적이 필요해요.
A small residual means the model is close to the data. | A small residual means the model is poor. | 잔차는 잰 값과 모델의 차이예요.
A biased sample can give a misleading result. | A very large sample can never be biased. | 많아도 한쪽만 뽑으면 치우쳐요.
#n1
The chain rule is used for a function inside another function. | The chain rule is used for two functions added together. | 더한 것은 따로 미분해요.
The derivative of uv is u′v + uv′. | The derivative of uv is u′v′. | 곱의 미분은 미분의 곱이 아니에요.
In the quotient rule, the denominator is v². | In the quotient rule, the denominator is v′. | 아래는 원래 분모의 제곱이에요.
The derivative of (2x + 1)⁵ is 10(2x + 1)⁴. | The derivative of (2x + 1)⁵ is 5(2x + 1)⁴. | 안쪽의 2를 곱해요.
The order matters in the top of the quotient rule. | The order does not matter in the top of the quotient rule. | 빼기라서 u′v가 먼저예요.
#n7
P(A|B) equals P(A and B) divided by P(B). | P(A|B) equals P(A and B) divided by P(A). | 조건인 B로 나눠요.
If A and B are independent, P(A|B) = P(A). | If A and B are independent, P(A|B) = 0. | 알아도 달라지지 않는다는 뜻이에요.
P(A|B) and P(B|A) are usually different. | P(A|B) and P(B|A) are always equal. | 전체로 삼는 것이 달라요.
A tree diagram has conditional probabilities on its second branches. | The second branches of a tree diagram always repeat the first. | 앞의 결과에 따라 달라져요.
A rare illness can give many false positives in a large test. | A very accurate test gives no false positives. | 건강한 사람이 훨씬 많아서 조금의 오류도 수가 커요.
#n2
The derivative of eˣ is eˣ. | The derivative of eˣ is xeˣ⁻¹. | 지수가 문자라 규칙이 달라요.
The derivative of cos x is −sin x. | The derivative of cos x is sin x. | 음수가 붙어요.
The derivative of ln x is 1/x. | The derivative of ln x is eˣ. | eˣ은 역함수예요.
The derivative of e³ˣ is 3e³ˣ. | The derivative of e³ˣ is e³ˣ. | 지수의 미분 3을 곱해요.
These derivative rules for sin and cos need x in radians. | These derivative rules for sin and cos need x in degrees. | 도로 쓰면 π/180이 더 붙어요.
#n8
The probabilities in a distribution add up to 1. | The expected values in a distribution add up to 1. | 더해서 1인 것은 확률이에요.
A binomial distribution needs a fixed number of trials. | A binomial distribution continues until the first success. | 시행 횟수가 미리 정해져야 해요.
The mean of B(n, p) is np. | The mean of B(n, p) is n + p. | 횟수 × 확률이에요.
In a binomial model, the probability of success stays constant. | In a binomial model, the probability of success rises each time. | 시행마다 같아야 해요.
An expected value need not be a possible outcome. | An expected value must be a possible outcome. | 주사위의 기댓값은 3.5예요.
#n3
When you substitute, dx must also be replaced. | When you substitute, dx can stay as it is. | du와의 관계로 바꿔요.
In a definite integral, the limits can be changed to values of u. | In a definite integral, the x limits are used with u. | x의 끝값을 u에 넣으면 틀려요.
∫ f′(x)/f(x) dx equals ln|f(x)| + C. | ∫ f′(x)/f(x) dx equals f(x) + C. | 위가 아래의 미분이면 로그예요.
Substitution reverses the chain rule. | Substitution reverses the product rule. | 곱의 법칙을 되돌리는 것은 부분적분이에요.
The final answer of an indefinite integral should be in terms of x. | The final answer of an indefinite integral should be in terms of u. | 처음 문자로 되돌려요.
#n9
About 95% of values lie within two standard deviations of the mean. | About 68% of values lie within two standard deviations of the mean. | 68%는 표준편차 하나예요.
The total area under a normal curve is 1. | The total area under a normal curve is 100. | 확률이라 1이에요.
A normal curve is symmetrical about the mean. | A normal curve is always centred on zero. | 표준정규분포만 0이 가운데예요.
A z-score of −1 is below the mean. | A z-score of −1 is an impossible value. | 평균보다 표준편차 하나 아래예요.
P(Z > z) equals 1 − Φ(z). | P(Z > z) equals Φ(z). | 표는 왼쪽 넓이예요.
#n4
Integration by parts comes from the product rule. | Integration by parts comes from the quotient rule. | 곱의 법칙을 적분한 것이에요.
For ∫ x eˣ dx, a good choice is u = x. | For ∫ x eˣ dx, a good choice is u = eˣ. | x를 미분하면 1이 되어 간단해져요.
∫ ln x dx can be found with dv/dx = 1. | ∫ ln x dx cannot be found by parts. | ln x × 1로 봐요.
Some integrals need parts to be used twice. | Parts can only be used once in an integral. | x²eˣ은 두 번이에요.
The formula is uv minus the integral of v du/dx. | The formula is uv plus the integral of v du/dx. | 빼기예요.
#n10
A correlation of −0.9 is stronger than one of 0.5. | A correlation of −0.9 is weaker than one of 0.5. | 부호는 방향, 크기가 세기예요.
Correlation does not prove causation. | A strong correlation proves causation. | 다른 것이 둘 다 움직일 수 있어요.
The regression line passes through the point of means. | The regression line passes through every data point. | 평균점은 꼭 지나요.
A prediction inside the data range is called interpolation. | A prediction inside the data range is called extrapolation. | 바깥으로 나가면 extrapolation이에요.
The value of r is between −1 and 1. | The value of r is between 0 and 100. | 퍼센트가 아니에요.
#n5
A change of sign shows a root if the function is continuous. | A change of sign always shows a root. | 1/x처럼 끊기면 근이 없을 수 있어요.
Newton–Raphson fails if f′(x) is 0 at the starting value. | Newton–Raphson fails if f(x) is 0 at the starting value. | f(x) = 0이면 이미 근이에요.
Newton–Raphson uses the tangent to find the next value. | Newton–Raphson uses the normal to find the next value. | 접선이 x축과 만나는 곳이에요.
A starting value near the root usually works better. | The starting value never affects the result. | 멀면 다른 근으로 가거나 벗어나요.
Each value in an iteration is used to find the next one. | Each value in an iteration is found from the first value only. | 나온 값을 다시 넣어요.
#n11
A larger sample gives a narrower confidence interval. | A larger sample gives a wider confidence interval. | √n으로 나누니 좁아져요.
A 99% interval is wider than a 95% interval from the same data. | A 99% interval is narrower than a 95% interval from the same data. | 더 확신하려면 넓게 잡아야 해요.
In a random sample, every member has a known chance of being chosen. | In a random sample, the researcher chooses typical members. | 연구자가 고르면 치우쳐요.
The sample mean varies from sample to sample. | The population mean varies from sample to sample. | 전체의 평균은 하나로 정해져 있어요.
To halve the width of an interval, use four times the sample size. | To halve the width of an interval, use twice the sample size. | √4 = 2라서 네 배예요.
#n6
More strips usually give a better estimate. | Fewer strips usually give a better estimate. | 좁게 나눌수록 곡선에 가까워요.
Five ordinates make four strips. | Five ordinates make five strips. | 띠는 하나 적어요.
The trapezium rule overestimates when the curve bends upwards. | The trapezium rule underestimates when the curve bends upwards. | 직선이 곡선 위로 지나가요.
The middle ordinates are counted twice. | The end ordinates are counted twice. | 가운데는 두 사다리꼴이 함께 써요.
The trapezium rule gives an approximate area. | The trapezium rule gives the exact area under any curve. | 직선일 때만 정확해요.
#n12
The null hypothesis is assumed to be true at the start. | The alternative hypothesis is assumed to be true at the start. | H₀에서 시작해 증거를 봐요.
If p is less than the significance level, reject H₀. | If p is less than the significance level, accept H₀. | 드문 결과라 H₀를 의심해요.
Hypotheses are written about the population. | Hypotheses are written about the sample mean. | x̄가 아니라 μ로 써요.
A 1% level needs stronger evidence than a 5% level. | A 1% level needs weaker evidence than a 5% level. | 작을수록 버리기 어려워요.
“Not equal to” in H₁ means a two-tailed test. | “Not equal to” in H₁ means a one-tailed test. | 양쪽을 모두 봐요.
#k1
Choosing one thing means giving up another. | A free choice has no opportunity cost. | 돈을 안 내도 시간을 써요.
Time is a limited resource. | Time is an unlimited resource. | 하루는 24시간뿐이에요.
Opportunity cost is the best option you did not choose. | Opportunity cost is every option you did not choose. | 가장 좋은 하나만이에요.
Rich people also face scarcity. | Rich people do not face scarcity. | 시간은 누구에게나 모자라요.
A want can be unlimited. | A want is always something you need to live. | 사는 데 꼭 필요한 것은 need예요.
#k2
If buyers want more than sellers offer, the price tends to rise. | If buyers want more than sellers offer, the price tends to fall. | 모자라면 값이 올라요.
Sellers usually offer more at a higher price. | Sellers usually offer less at a higher price. | 더 벌 수 있어서요.
A lower price usually makes people buy more. | A lower price usually makes people buy less. | 다른 것이 그대로일 때예요.
At the equilibrium, there is no shortage. | At the equilibrium, there is always a surplus. | 사려는 양과 팔려는 양이 같아요.
A bad harvest can raise food prices. | A bad harvest usually lowers food prices. | 팔 것이 줄어서요.
#k3
A change in the good’s own price moves us along the demand curve. | A change in the good’s own price shifts the demand curve. | 그 물건의 값이면 선 위에서 움직여요.
A rise in income can shift the demand curve. | A rise in income only moves us along the demand curve. | 값 말고 다른 것이 바뀌면 선이 움직여요.
Price is on the vertical axis. | Price is on the horizontal axis. | 세로가 값이에요.
A shift to the right means more at every price. | A shift to the right means a higher price only. | 값이 같아도 양이 늘어요.
Demand curves usually slope downwards. | Demand curves usually slope upwards. | 비쌀수록 덜 사요.
#k4
Profit is revenue minus cost. | Profit is the money a shop receives from sales. | 그것은 매출이에요.
Rent is usually a fixed cost. | Rent is usually a variable cost. | 얼마나 만들어도 그대로예요.
Flour is a variable cost for a bakery. | Flour is a fixed cost for a bakery. | 빵을 많이 만들면 더 들어요.
A shop can have high sales and still make a loss. | A shop with high sales always makes a profit. | 비용이 더 크면 손해예요.
Revenue equals price times quantity. | Revenue equals price minus cost. | 값 × 판 개수예요.
#k5
If inflation falls from 5% to 2%, prices are still rising. | If inflation falls from 5% to 2%, prices are falling. | 오르는 속도만 느려져요.
GDP measures the value of what a country produces. | GDP measures how much money a government has. | 나라 안에서 만든 것의 값이에요.
A full-time student who is not looking for work is not unemployed. | A full-time student who is not looking for work is unemployed. | 일을 찾아야 실업자예요.
Inflation lowers what a fixed amount of money can buy. | Inflation raises what a fixed amount of money can buy. | 같은 돈으로 덜 사요.
Higher interest rates make borrowing more expensive. | Higher interest rates make borrowing cheaper. | 갚을 이자가 늘어요.
#k6
“Fell by £5” tells you the size of the change. | “Fell by £5” tells you the new price. | 새 값은 to 뒤에 와요.
“Ceteris paribus” means other things stay the same. | “Ceteris paribus” means everything changes together. | 하나만 바꿔 본다는 뜻이에요.
“Explain” asks for a reason. | “Explain” asks only for a list. | 왜 그런지 써야 해요.
“Calculate” questions should show working. | “Calculate” questions should show only the answer. | 과정에도 점수가 있어요.
“Due to” introduces a cause. | “Due to” introduces a result. | 뒤에 까닭이 와요.
#e27
A monopolistically competitive firm earns normal profit in the long run. | A monopolistically competitive firm earns supernormal profit in the long run. | 새 기업이 들어와 이윤이 사라져요.
Products in monopolistic competition are differentiated. | Products in monopolistic competition are identical. | 똑같은 것은 완전경쟁이에요.
A contestable market has low barriers to entry and exit. | A contestable market must have many firms. | 기업이 적어도 들어오기 쉬우면 경합적이에요.
Sunk costs make a market less contestable. | Sunk costs make a market more contestable. | 나갈 때 돌려받지 못해 들어오기 무서워요.
Firms in monopolistic competition have excess capacity in the long run. | Firms in monopolistic competition produce at minimum average cost in the long run. | AC가 가장 낮은 양보다 적게 만들어요.
#c41
Benzene is more stable than a structure with three double bonds. | Benzene is less stable than a structure with three double bonds. | 전자가 고리 전체에 퍼져 있어요.
Benzene usually reacts by substitution. | Benzene usually reacts by addition. | 첨가하면 안정한 고리가 깨져요.
Condensation polymerisation releases a small molecule. | Addition polymerisation releases a small molecule. | 첨가 중합은 나오는 것이 없어요.
An amino acid has both an acidic and a basic group. | An amino acid has only an acidic group. | −COOH와 −NH₂가 모두 있어요.
A peptide bond links two amino acids. | A peptide bond links two glucose molecules. | 포도당은 글리코사이드 결합이에요.
#c42
Transition metals can have more than one oxidation state. | Transition metals always have the oxidation state +2. | Fe는 +2도 +3도 돼요.
A ligand donates a lone pair to the metal ion. | A ligand takes a lone pair from the metal ion. | 배위 결합은 리간드가 전자쌍을 줘요.
Many transition metal complexes are coloured. | All transition metal complexes are colourless. | 갈라진 d 오비탈이 빛을 흡수해요.
Transition metals often act as catalysts. | Transition metals are never used as catalysts. | 산화수를 바꾸며 도와요.
In [Cu(H₂O)₆]²⁺, the coordination number is 6. | In [Cu(H₂O)₆]²⁺, the coordination number is 2. | 배위 결합의 수예요. 2+는 전하예요.
#c43
Addition reactions have 100% atom economy. | Substitution reactions have 100% atom economy. | 치환은 다른 생성물도 나와요.
Chlorine radicals catalyse the breakdown of ozone. | Chlorine radicals are used up when ozone breaks down. | 다시 생겨서 계속 깨뜨려요.
A catalyst can lower the energy needed by a process. | A catalyst raises the yield at equilibrium. | 평형에 빨리 가게 할 뿐이에요.
Greenhouse gases absorb infrared radiation. | Greenhouse gases absorb mainly visible light. | 땅에서 나오는 적외선을 흡수해요.
High yield does not always mean high atom economy. | High yield always means high atom economy. | 수득률이 100%여도 버리는 생성물이 많을 수 있어요.
#tb1
Only common factors of the whole top and bottom can be cancelled. | Any number that appears on the top and bottom can be cancelled. | 더하기로 붙은 것은 지울 수 없어요.
1/x + 1/y equals (x + y)/(xy). | 1/x + 1/y equals 2/(x + y). | 분모를 xy로 맞춰요.
x/(x + 2) is not defined when x = −2. | x/(x + 2) is not defined when x = 0. | 분모가 0이 되는 값이에요.
Dividing by (x + 1)/3 is the same as multiplying by 3/(x + 1). | Dividing by (x + 1)/3 is the same as multiplying by (x + 1)/3. | 뒤의 것을 뒤집어요.
(x² − 4)/(x − 2) simplifies to x + 2. | (x² − 4)/(x − 2) simplifies to x − 2. | 위가 (x − 2)(x + 2)예요.
#tb2
x² + 6x + 10 equals (x + 3)² + 1. | x² + 6x + 10 equals (x + 3)² + 10. | 생긴 9를 빼야 해요.
The minimum point of y = (x − 4)² + 7 is (4, 7). | The minimum point of y = (x − 4)² + 7 is (−4, 7). | 괄호가 0이 되는 x예요.
A squared bracket is never negative for real x. | A squared bracket can be negative for real x. | 그래서 가장 작은 값을 알 수 있어요.
Half of the coefficient of x goes inside the bracket. | The whole coefficient of x goes inside the bracket. | 두 번 곱해져서 반만 넣어요.
For 2x² + 8x, take out the 2 first. | For 2x² + 8x, put 8 straight into the bracket. | x²의 계수를 1로 만들어요.
#tb3
sin 30° equals 1/2. | sin 30° equals √3/2. | √3/2는 cos 30°예요.
tan θ equals sin θ divided by cos θ. | tan θ equals cos θ divided by sin θ. | 세로 ÷ 가로예요.
sin 150° equals sin 30°. | sin 150° equals −sin 30°. | 180° − 30°라 같아요.
In a right-angled triangle, cosine is adjacent over hypotenuse. | In a right-angled triangle, cosine is opposite over hypotenuse. | 맞은편은 sin이에요.
cos θ is negative in the second quadrant. | cos θ is positive in the second quadrant. | x좌표가 음수예요.
#tb4
log₂ 8 equals 3. | log₂ 8 equals 4. | 2를 세 번 곱하면 8이에요.
9<sup>1/2</sup> equals 3. | 9<sup>1/2</sup> equals 4.5. | 반으로 나누는 것이 아니라 제곱근이에요.
If 10ˣ = 1000, then x = 3. | If 10ˣ = 1000, then x = 100. | 10을 세 번 곱해요.
logₐ 1 equals 0 for every valid base. | logₐ 1 equals 1 for every valid base. | 0제곱하면 1이에요.
8<sup>2/3</sup> equals 4. | 8<sup>2/3</sup> equals 16/3. | 세제곱근 2를 구하고 제곱해요.
#tb5
The derivative of x³ is 3x². | The derivative of x³ is 3x³. | 지수도 하나 줄어요.
The derivative shows how steep the graph is. | The derivative shows how high the graph is. | 높이는 원래 함수예요.
The integral of 2x is x² + C. | The integral of 2x is 2 + C. | 2는 미분한 것이에요.
The derivative of 5x is 5. | The derivative of 5x is 0. | 직선의 기울기 그대로예요.
The derivative of 7 is 0. | The derivative of 7 is 7. | 안 변하는 수예요.
#fb1
i² equals −1. | i² equals 1. | 제곱해서 −1이 되는 수로 정했어요.
√−9 can be written as 3i. | √−9 can be written as −3. | (−3)²은 9예요.
i⁴ equals 1. | i⁴ equals −1. | (−1)²이에요.
A negative discriminant gives two complex roots. | A negative discriminant gives no roots of any kind. | 실수가 아닌 근이 둘 있어요.
The real part of 4 − 7i is 4. | The real part of 4 − 7i is −7. | −7은 허수부예요.
#fb2
Parallel lines give no solution. | Parallel lines give infinitely many solutions. | 만나는 점이 없어요.
Two unknowns usually need two equations. | Two unknowns can always be found from one equation. | 식 하나로는 점이 아니라 직선이에요.
Multiplying every term of an equation by 3 keeps it true. | Multiplying one term of an equation by 3 keeps it true. | 모든 항에 곱해야 해요.
Equal signs on matching terms mean you should subtract. | Equal signs on matching terms mean you should add. | 같은 것끼리는 빼야 없어져요.
The solution should satisfy both equations. | The solution needs to satisfy only one equation. | 둘 다 맞아야 해요.
#fb3
The vector from A to B is b − a. | The vector from A to B is a − b. | 도착에서 출발을 빼요.
The magnitude of (3, 4) is 5. | The magnitude of (3, 4) is 7. | 제곱해서 더하고 제곱근이에요.
2a is parallel to a. | 2a is perpendicular to a. | 길이만 두 배예요.
A unit vector has magnitude 1. | A unit vector has every component equal to 1. | (1, 1)의 크기는 √2예요.
−a points in the opposite direction to a. | −a is shorter than a. | 길이는 같아요.
#fb4
e is approximately 2.718. | e is approximately 3.142. | 3.142는 π예요.
ln(eˣ) equals x. | ln(eˣ) equals eˣ. | 서로 되돌려요.
The gradient of y = eˣ equals its height. | The gradient of y = eˣ is constant. | 높을수록 가팔라요.
ln 0 is not defined. | ln 0 equals 1. | e를 몇 번 곱해도 0이 안 돼요.
e⁻ˣ decreases as x increases. | e⁻ˣ is negative for positive x. | 작아질 뿐 늘 양수예요.
#fb5
The product rule is used for x² sin x. | The product rule is used for x² + sin x. | 더한 것은 따로 미분해요.
∫ 1/x dx equals ln|x| + C. | ∫ 1/x dx equals x⁰/0 + C. | 지수 규칙이 안 되는 하나예요.
The derivative of sin 3x is 3 cos 3x. | The derivative of sin 3x is cos 3x. | 안의 3을 곱해요.
A constant multiple can be taken outside an integral. | A factor of x can be taken outside an integral. | 변하는 것은 못 빼요.
The derivative of (x + 1)² is 2(x + 1). | The derivative of (x + 1)² is 2x. | 전개하면 2x + 2예요.
#fb6
In an arithmetic sequence, the difference is constant. | In an arithmetic sequence, the ratio is constant. | 비가 같으면 등비예요.
The sum of the numbers from 1 to 10 is 55. | The sum of the numbers from 1 to 10 is 50. | ½ × 10 × 11이에요.
Σ from r = 1 to 5 has five terms. | Σ from r = 0 to 5 has five terms. | 0부터면 여섯이에요.
The 10th term of 3, 5, 7, … is 21. | The 10th term of 3, 5, 7, … is 23. | 3 + 9 × 2예요. 간격은 아홉 번이에요.
Adding 4 five times gives a sum of 20. | The sum of 4 from r = 1 to 5 is 4. | 상수도 다섯 번 더해요.
#cb1
Particles in a gas are far apart. | Particles in a solid are far apart. | 고체는 촘촘히 붙어 있어요.
Water is a compound. | Water is a mixture of hydrogen and oxygen. | 두 원소가 결합한 것이에요.
Melting is a physical change. | Melting is a chemical change. | 물질은 그대로예요.
Filtering separates an insoluble solid from a liquid. | Filtering separates dissolved salt from water. | 녹은 것은 거름종이를 지나가요.
When a substance evaporates, its particles do not change size. | When a substance evaporates, its particles get bigger. | 사이가 멀어질 뿐이에요.
#cb2
The atomic number is the number of protons. | The atomic number is the number of neutrons. | 원소를 정하는 것은 양성자예요.
Most of the mass of an atom is in the nucleus. | Most of the mass of an atom is in the electrons. | 전자는 아주 가벼워요.
Elements in the same group have the same number of outer electrons. | Elements in the same period have the same number of outer electrons. | 세로줄이 족이에요.
An electron has a negative charge. | A neutron has a negative charge. | 중성자는 전하가 없어요.
A neutral atom has equal numbers of protons and electrons. | A neutral atom has equal numbers of protons and neutrons. | 전하가 0이 되는 조건이에요.
#cb3
Metals usually form positive ions. | Metals usually form negative ions. | 전자를 잃어요.
A covalent bond is a shared pair of electrons. | A covalent bond is a transfer of electrons. | 옮겨 가는 것은 이온 결합이에요.
Sodium chloride is ionic. | Carbon dioxide is ionic. | 비금속끼리는 전자를 나눠요.
Atoms often react to get a full outer shell. | Atoms often react to get an empty nucleus. | 바깥 껍질이 차면 안정해요.
The formula of magnesium chloride is MgCl₂. | The formula of magnesium chloride is MgCl. | 2+ 하나에 1−가 둘 필요해요.
#cb4
A balanced equation has the same number of each atom on both sides. | A balanced equation has the same number of molecules on both sides. | 분자 수는 달라도 돼요.
You balance an equation by changing the large numbers in front. | You balance an equation by changing the small numbers in a formula. | 작은 숫자를 바꾸면 다른 물질이에요.
2H₂O contains four hydrogen atoms. | 2H₂O contains two hydrogen atoms. | 2 × 2예요.
(aq) means dissolved in water. | (aq) means a pure liquid. | 순수한 액체는 (l)이에요.
Mass is conserved in a chemical reaction. | Mass is always lost in a chemical reaction. | 원자가 그대로예요.
#cb5
One mole contains 6.02 × 10²³ particles. | One mole always has a mass of 1 g. | 질량은 물질마다 달라요.
Moles equal mass divided by M_r. | Moles equal mass multiplied by M_r. | 질량을 구할 때 곱해요.
250 cm³ equals 0.250 dm³. | 250 cm³ equals 2.50 dm³. | 1000으로 나눠요.
Concentration is moles divided by volume in dm³. | Concentration is volume divided by moles. | mol dm⁻³이라는 단위를 보면 돼요.
The M_r of CO₂ is 44. | The M_r of CO₂ is 28. | 12 + 16 × 2예요.
#cb6
A solution with pH 2 is acidic. | A solution with pH 12 is acidic. | 7보다 작으면 산성이에요.
An acid reacts with an alkali to give a salt and water. | An acid reacts with an alkali to give hydrogen. | 수소는 금속과 만날 때예요.
You should wear eye protection when using acids. | You need eye protection only when using concentrated acids. | 묽은 산도 눈에는 위험해요.
Carbon dioxide turns limewater cloudy. | Oxygen turns limewater cloudy. | 산소는 꺼져 가는 불씨를 살려요.
A pipette measures a fixed volume accurately. | A beaker measures a fixed volume accurately. | 비커의 눈금은 어림이에요.
#bb1
Plant cells have a cell wall. | Animal cells have a cell wall. | 동물 세포는 막만 있어요.
Mitochondria release energy from food. | Mitochondria make food from light. | 그것은 엽록체예요.
Bacteria do not have a nucleus. | Bacteria have a nucleus. | DNA가 세포질에 있어요.
Tissues are made of similar cells working together. | Tissues are made of different organs working together. | 기관이 모이면 기관계예요.
Diffusion moves particles from high to low concentration. | Diffusion moves particles from low to high concentration. | 거꾸로 가려면 에너지가 필요해요.
#bb2
Enzymes speed up reactions. | Enzymes are used up in reactions. | 다시 쓸 수 있어요.
Starch is broken down into glucose. | Starch is broken down into amino acids. | 아미노산은 단백질에서 나와요.
Very high temperatures change the shape of an enzyme. | Very high temperatures always make an enzyme faster. | 모양이 바뀌면 일을 못 해요.
Protein is needed for growth and repair. | Protein is the only source of energy. | 탄수화물과 지방도 에너지를 줘요.
Lipase breaks down fats. | Lipase breaks down starch. | 녹말은 amylase예요.
#bb3
Arteries carry blood away from the heart. | Arteries carry blood to the heart. | 들어오는 것은 정맥이에요.
Oxygen enters the blood in the alveoli. | Oxygen enters the blood in the small intestine. | 작은창자는 양분을 흡수해요.
Red blood cells carry oxygen. | White blood cells carry oxygen. | 백혈구는 병균과 싸워요.
The heart rate rises during exercise. | The heart rate falls during exercise. | 근육에 산소가 더 필요해요.
The kidneys remove urea from the blood. | The lungs remove urea from the blood. | 폐는 CO₂를 내보내요.
#bb4
DNA is found in the nucleus of a human cell. | DNA is found only in blood cells. | 거의 모든 세포에 있어요.
A child gets half of its chromosomes from each parent. | A child gets all of its chromosomes from the mother. | 23개씩 받아요.
A dominant allele shows even if there is only one copy. | A recessive allele shows even if there is only one copy. | 열성은 둘이어야 나타나요.
In Aa × Aa, the chance of aa is 1/4. | In Aa × Aa, the chance of aa is 1/2. | 네 칸 가운데 하나예요.
Genes are sections of DNA. | DNA is a section of a gene. | 유전자가 DNA의 일부예요.
#bb5
Photosynthesis uses carbon dioxide and water. | Photosynthesis uses oxygen and glucose. | 그것은 호흡의 재료예요.
Plants respire all the time. | Plants respire only at night. | 낮에도 호흡해요.
Energy is lost at each step of a food chain. | Energy increases at each step of a food chain. | 열과 움직임으로 나가요.
Decomposers return minerals to the soil. | Decomposers make food from light. | 빛으로 만드는 것은 생산자예요.
Leaves take in carbon dioxide through stomata. | Roots take in carbon dioxide for photosynthesis. | 뿌리는 물과 무기염류를 흡수해요.
#bb6
The independent variable is the one you change. | The independent variable is the one you measure. | 재는 것은 종속 변인이에요.
Control variables are kept the same. | Control variables are changed each time. | 그래야 공정한 비교예요.
Repeating an experiment helps to find odd results. | Repeating an experiment removes every error. | 늘 같은 쪽으로 틀리는 것은 안 없어져요.
A conclusion should be based on the data. | A conclusion should be written before the experiment. | 먼저 쓰는 것은 가설이에요.
Correlation does not always mean cause. | Two things that rise together must cause each other. | 다른 까닭이 있을 수 있어요.
#zb1
A business turns inputs into goods or services. | A business only sells goods, never services. | 미용실도 사업이에요.
Added value is the selling price minus the cost of bought-in materials. | Added value is the same as profit. | 월급과 임대료를 아직 안 뺐어요.
Fishing is part of the primary sector. | Fishing is part of the tertiary sector. | 자연에서 얻는 산업이에요.
A charity can also run a business. | A business must always aim for profit. | 사회적 목적도 있어요.
An entrepreneur takes risks to start a business. | An entrepreneur is someone who avoids all risk. | 위험을 안고 시작해요.
#zb2
A sole trader has unlimited liability. | A sole trader has limited liability. | 내 재산까지 책임져요.
Shareholders own a company. | Customers own a company. | 주식을 가진 사람이 주인이에요.
A private limited company cannot sell shares on the stock exchange. | A private limited company must sell shares on the stock exchange. | 거래소에 파는 것은 plc예요.
A franchisee pays to use a brand name. | A franchisee owns the whole brand. | 이름과 방식을 빌려 써요.
Limited liability protects personal savings. | Limited liability protects the firm from all losses. | 회사는 손해를 볼 수 있어요.
#zb3
Primary research collects new data. | Secondary research collects new data. | 이미 있는 자료를 쓰는 것이 secondary예요.
Market share is measured against total market sales. | Market share is measured against the firm’s own costs. | 전체 가운데 얼마인지예요.
Segmentation divides a market into groups. | Segmentation joins two firms together. | 합치는 것은 merger예요.
Price is one of the 4Ps. | Profit is one of the 4Ps. | product, price, promotion, place예요.
A niche market is small and specialised. | A niche market includes almost everyone. | 그것은 mass market이에요.
#zb4
Raw materials are usually a variable cost. | Raw materials are usually a fixed cost. | 많이 만들면 더 들어요.
At break-even, profit is zero. | At break-even, revenue is zero. | 수입과 비용이 같아요.
Cash and profit are not the same. | Cash and profit are always the same. | 외상으로 팔면 돈이 나중에 들어와요.
A higher price lowers the break-even quantity if costs stay the same. | A higher price raises the break-even quantity if costs stay the same. | 하나에 더 남아요.
An overdraft is a short-term source of finance. | An overdraft is the best way to buy a building. | 비싸서 오래 쓰기에 안 맞아요.
#zb5
A short chain of command can speed up communication. | A long chain of command always speeds up communication. | 거치는 사람이 많으면 느려요.
Delegation means giving tasks to people below you. | Delegation means doing every task yourself. | 맡기는 거예요.
Training can raise productivity. | Training always lowers productivity. | 배우는 동안만 잠깐 줄 수 있어요.
Motivated staff are less likely to leave. | Motivated staff are more likely to leave. | 그래서 뽑는 비용도 줄어요.
An organisation chart shows who reports to whom. | An organisation chart shows the firm’s cash flow. | 사람의 관계예요.
#zb6
An application mark needs facts from the case. | An application mark needs only a definition. | 정의는 지식 점수예요.
Analysis explains causes and effects. | Analysis lists facts only. | 그래서 어떻게 되는지 이어요.
A judgement should follow from the evidence. | A judgement should be written without reasons. | 까닭이 있어야 점수예요.
You should spend more time on questions with more marks. | You should spend the same time on every question. | 점수에 맞춰 나눠요.
Reading the question before the case saves time. | The case should be learned by heart before reading the question. | 무엇을 찾을지 알고 읽어요.
`;
/* 단원|상황 문제|한국어|맞는 답|틀린 답 셋|설명. {가~나}는 그때그때 하나를 고른다 */
var CASE55 = `
c1|In a mass spectrum, magnesium shows peaks at m/z 24, 25 and 26. What does this show?|마그네슘의 질량 스펙트럼에 봉우리가 셋 있어요. 무엇을 뜻할까요?|Magnesium has three isotopes|Magnesium forms three ions with different charges|Magnesium has three electrons in its outer shell|The sample contains three different elements|질량수가 다른 원자가 셋 있다는 뜻이에요.
c1|Two atoms have the same number of protons but different numbers of neutrons. A student says they react differently with {oxygen~chlorine}. Why is the student wrong?|동위원소의 화학 반응이 다르다는 말이 왜 틀렸을까요?|They have the same electron arrangement|They have the same mass|They have the same number of neutrons|They are in different groups|화학 반응은 전자가 정해요. 중성자는 상관없어요.
c1|An ion has 12 protons, 12 neutrons and 10 electrons. What is it?|양성자 12개, 중성자 12개, 전자 10개인 이온은?|Mg²⁺|Ne|Mg|Ne²⁻|양성자 12개면 마그네슘이고, 전자가 2개 적어서 2+예요.
c19|The first ionisation energy of oxygen is lower than that of nitrogen. What is the best explanation?|산소의 첫 이온화 에너지가 질소보다 작은 까닭은?|Two electrons share one 2p orbital in oxygen and repel each other|Oxygen has fewer protons than nitrogen|Oxygen has an extra electron shell|Oxygen has a larger atomic radius because of more shells|짝지은 전자끼리 밀어내서 하나를 떼기 쉬워요.
c19|The successive ionisation energies of an element jump sharply after the {second electron is removed. Which group is it in~second electron is taken away. Which group is it in}?|두 번째 다음에 크게 뛰어요. 몇 족일까요?|Group 2|Group 1|Group 13|Group 16|바깥 전자 2개를 떼고 나면 안쪽 껍질에서 떼야 해요.
c19|Which change explains why first ionisation energy falls from sodium to potassium?|나트륨에서 칼륨으로 갈 때 첫 이온화 에너지가 줄어드는 까닭은?|The outer electron is further away and more shielded|Potassium has fewer protons|Potassium has a smaller atomic radius|The outer electron is in a full shell|껍질이 하나 늘어 멀어지고 가려져요.
c2|A white solid melts at 801 °C. It does not conduct when solid but conducts when molten. What is its structure?|고체일 때는 전기가 안 통하고 녹이면 통해요. 구조는?|Giant ionic|Simple molecular|Giant metallic|Giant covalent|이온이 고체에서는 못 움직이고 녹으면 움직여요.
c2|A material is soft, conducts electricity and has a very high melting point. It is used in {pencils~electrodes}. What is it?|무르고 전기가 통하고 녹는점이 아주 높아요. 무엇일까요?|Graphite|Diamond|Sodium chloride|Iodine|층이 미끄러져 무르고, 퍼진 전자가 전기를 옮겨요.
c2|Why can a {copper~silver} wire be bent without breaking?|금속 선이 부러지지 않고 휘는 까닭은?|Layers of ions can slide while the electrons still hold them together|The covalent bonds are very weak|The ions of opposite charge move next to each other|The molecules are free to rotate|퍼진 전자가 계속 붙잡아 줘서 층이 미끄러져도 안 깨져요.
c20|Ethanol boils at 78 °C but dimethyl ether, with the same formula, boils at −24 °C. Why?|분자식이 같은데 에탄올의 끓는점이 훨씬 높은 까닭은?|Ethanol molecules form hydrogen bonds with each other|Ethanol has stronger covalent bonds|Ethanol has a larger relative molecular mass|Dimethyl ether is ionic|O–H가 있어 분자끼리 수소 결합을 해요.
c20|CO₂ has polar bonds but is a non-polar molecule. What is the reason?|CO₂의 결합은 극성인데 분자는 무극성인 까닭은?|The molecule is linear, so the dipoles cancel|Carbon and oxygen have the same electronegativity|The molecule has no electrons between the atoms|The molecule is bent|곧은 모양이라 양쪽이 서로 지워요.
c20|Water expands when it freezes, so ice floats. What explains this?|물이 얼면 부피가 커져 얼음이 뜨는 까닭은?|Hydrogen bonds hold the molecules in an open structure|The covalent bonds become longer|The molecules break into ions|Ice contains trapped hydrogen gas|수소 결합이 분자를 성긴 구조로 붙잡아요.
c3|A student heats hydrated copper(II) sulfate until the mass stops changing. Why “until the mass stops changing”?|질량이 더 안 변할 때까지 가열하는 까닭은?|To make sure all the water has been removed|To make sure the copper has melted|To increase the number of moles|To add oxygen to the salt|물이 남아 있으면 계산이 틀려요.
c3|A compound has the empirical formula CH₂ and M_r = {42~56~70}. What must be true of its molecular formula?|실험식이 CH₂이고 분자량이 주어졌어요. 분자식은 어떤 꼴일까요?|It is a whole-number multiple of CH₂|It is exactly CH₂|It contains twice as much carbon as hydrogen|It cannot be found without the density|분자량 ÷ 14를 하면 몇 배인지 나와요.
c3|Equal masses of H₂, O₂ and CO₂ are in separate balloons. Which balloon has the most molecules?|같은 질량의 세 기체 가운데 분자가 가장 많은 것은?|H₂|O₂|CO₂|They all have the same number|Mᵣ이 가장 작은 것이 몰수가 가장 많아요.
c21|In an experiment, the percentage yield is {104%~112%}. What is the most likely reason?|수득률이 100%를 넘었어요. 가장 그럴듯한 까닭은?|The product was still wet|Some product was lost on the filter paper|The reaction did not finish|The limiting reactant was used up|물까지 재어서 질량이 크게 나왔어요. 나머지는 줄어드는 까닭이에요.
c21|Zinc is added to acid until no more bubbles form and some zinc remains. Which is the limiting reactant?|아연이 남아 있고 거품이 멈췄어요. 한계 반응물은?|The acid|The zinc|The hydrogen|There is no limiting reactant|먼저 다 쓰인 것이 한계 반응물이에요.
c21|A factory changes to a route with a higher atom economy but the same yield. What is the main benefit?|수득률은 같고 원자 경제성이 높은 방법으로 바꾸면 좋은 점은?|Less of the reactants ends up as waste|The reaction must be faster|The product must be purer|The limiting reactant changes|버리는 생성물이 줄어요. 빠르기와는 다른 이야기예요.
c14|A sealed {can~bottle} of gas is left in the sun. What happens to the gas inside?|막힌 통을 햇볕에 두면 안의 기체는?|Its pressure rises because the particles hit the walls harder and more often|Its pressure rises because the particles expand|Its mass increases because it is hotter|Its volume increases while the pressure stays the same|부피가 그대로라 압력이 올라요. 입자의 크기는 안 변해요.
c14|Under which conditions does a real gas behave least like an ideal gas?|실제 기체가 이상 기체와 가장 다를 때는?|High pressure and low temperature|Low pressure and high temperature|Low pressure and low temperature|High temperature at any pressure|입자가 가까워져 끌어당기는 힘과 크기를 무시할 수 없어요.
c14|A weather balloon rises to where the pressure is half as large. If the temperature stayed the same, what would happen to its volume?|압력이 절반인 곳으로 올라가면 부피는? (온도는 그대로)|It would double|It would halve|It would stay the same|It would become four times as large|pV가 일정해요.
c4|A student rinses the conical flask with {distilled water~pure water} before a titration. What is the effect on the titre?|삼각 플라스크를 물로 헹구면 적정값은?|None, because the number of moles does not change|It is too high, because the solution is diluted|It is too low, because the acid reacts with water|It doubles|안에 든 몰수는 그대로예요.
c4|The burette is rinsed with water only and not with the acid. How is the titre affected?|뷰렛을 산으로 헹구지 않고 물로만 헹구면 적정값은?|It is too large, because the acid is diluted|It is too small, because the acid is stronger|It is not affected|It becomes zero|산이 묽어져 더 많이 넣어야 해요.
c4|Three titres are 24.90, 23.45 and 23.50 cm³. Which values should be used for the mean?|세 번의 적정값 가운데 평균에 쓸 것은?|23.45 and 23.50|All three values|24.90 and 23.45|Only 23.45|0.10 안에서 서로 맞는 값만 써요.
c5|Going across Period 3, atomic radius decreases. What is the reason?|3주기에서 오른쪽으로 갈수록 원자가 작아지는 까닭은?|More protons attract the same number of shells more strongly|Electrons are added to a new shell each time|Shielding increases across the period|The number of protons falls|껍질 수는 같고 끌어당기는 힘이 세져요.
c5|An oxide of a Period 3 element dissolves in water to give a solution of pH {1~2}. Which element could it be?|산화물의 수용액이 강한 산성이에요. 어떤 원소일까요?|Sulfur|Sodium|Magnesium|Aluminium|비금속의 산화물이 산성이에요.
c5|Silicon has a much higher melting point than phosphorus. Why?|규소의 녹는점이 인보다 훨씬 높은 까닭은?|Silicon has a giant covalent structure|Silicon has stronger London forces|Phosphorus is a metal|Phosphorus has more electrons|인은 분자라서 약한 힘만 끊으면 돼요.
c22|In Zn + Cu²⁺ → Zn²⁺ + Cu, what is the oxidising agent?|이 반응의 산화제는?|Cu²⁺|Zn|Zn²⁺|Cu|자기는 전자를 얻고 상대를 산화시키는 쪽이에요.
c22|In a reaction, chlorine changes from 0 to both −1 and +1. What is this type of reaction called?|염소가 0에서 −1과 +1로 함께 바뀌어요. 무슨 반응일까요?|Disproportionation|Neutralisation|Displacement|Precipitation|같은 원소가 산화도 되고 환원도 돼요.
c22|What is the oxidation number of {sulfur in SO₄²⁻~chromium in CrO₄²⁻}?|산화수를 구하세요.|+6|+4|−2|+8|산소 넷이 −8이고 전체가 −2라서 +6이에요.
c15|A solution gives a white precipitate with silver nitrate that dissolves in dilute ammonia. Which ion is present?|흰 침전이 묽은 암모니아에 녹아요. 어떤 이온일까요?|Cl⁻|Br⁻|I⁻|SO₄²⁻|AgCl만 묽은 암모니아에 녹아요.
c15|Bromine water is added to potassium iodide solution and it turns brown. What does this show?|브로민 물을 넣었더니 갈색이 됐어요. 무엇을 보여 줄까요?|Bromine is a stronger oxidising agent than iodine|Iodine is more reactive than bromine|Bromide ions are oxidised|Potassium has been displaced|브로민이 아이오딘화 이온을 산화시켜 밀어내요.
c15|Why does the reactivity of Group 2 metals increase down the group?|2족에서 아래로 갈수록 반응성이 커지는 까닭은?|The outer electrons are lost more easily|The atoms become smaller|The ionisation energies increase|The number of outer electrons increases|멀고 가려져서 쉽게 떨어져요.
c6|A balance always reads 0.15 g too high. What type of error is this?|저울이 늘 0.15 g 높게 나와요. 어떤 오차일까요?|A systematic error|A random error|An anomalous result|A percentage yield|늘 같은 쪽으로 틀려요. 반복해도 안 없어져요.
c6|Which change would reduce the percentage uncertainty of a temperature rise measured with the same thermometer?|같은 온도계로 퍼센트 불확도를 줄이려면?|Using amounts that give a larger temperature rise|Using amounts that give a smaller temperature rise|Reading the thermometer from above|Repeating only once|같은 오차를 더 큰 값으로 나눠요.
c6|Two students get very different values when they repeat the same method. What is poor?|같은 방법인데 값이 많이 달라요. 무엇이 나쁠까요?|The repeatability or reproducibility of the method|The atom economy|The accuracy of the textbook value|The limiting reactant|다시 해도 비슷해야 믿을 수 있어요.
c7|In a simple calorimeter, the value of ΔH for burning {ethanol~methanol} is much less exothermic than the data book value. What is the main reason?|컵 열량계로 잰 값이 책의 값보다 훨씬 작은 까닭은?|Heat is lost to the surroundings|Too much water evaporated from the fuel|The fuel was too pure|The thermometer read in kelvin|열이 공기와 그릇으로 새어 나가요.
c7|Why is a polystyrene cup used for measuring the enthalpy change of neutralisation?|중화열을 잴 때 스타이로폼 컵을 쓰는 까닭은?|It is a good insulator with a low heat capacity|It reacts with the acid|It conducts heat to the water|It increases the concentration|열을 덜 뺏기고 덜 흡수해요.
c7|An enthalpy change of formation must refer to what?|생성 엔탈피는 무엇을 기준으로 할까요?|One mole of a compound made from its elements in their standard states|One mole of a fuel burning completely in oxygen|One mole of water made in neutralisation|One mole of gaseous atoms made from an element|둘째는 연소, 셋째는 중화, 넷째는 원자화예요.
c23|Why do bond enthalpy calculations often differ from experimental values?|결합 엔탈피로 구한 값이 실험값과 다른 까닭은?|Average values from many molecules are used|Bond breaking releases energy|Hess’s law is not correct for gases|The reactants are always solids|같은 결합도 분자마다 조금씩 달라요.
c23|A reaction breaks weak bonds and forms strong bonds. What is the sign of ΔH?|약한 결합을 끊고 강한 결합을 만들어요. ΔH의 부호는?|Negative|Positive|Zero|It depends only on the catalyst|내놓는 에너지가 더 커요.
c23|Why is Hess’s law useful for the formation of {methane~propane} from its elements?|헤스 법칙이 필요한 까닭은?|The reaction is hard to carry out and measure directly|The reaction has no enthalpy change|The reaction is too fast to see|The elements are not stable|직접 잴 수 없으니 다른 길로 계산해요.
c8|Powdered {calcium carbonate~marble} reacts faster than large pieces. Why?|가루가 덩어리보다 빠른 까닭은?|More particles are exposed, so there are more frequent collisions|The activation energy is lower|The particles have more energy|The acid becomes more concentrated|겉넓이가 커져요. 활성화 에너지는 그대로예요.
c8|A reaction is zero order with respect to X. What happens to the rate when [X] is doubled?|X에 대해 0차예요. [X]를 두 배로 하면?|It does not change|It doubles|It becomes four times as fast|It halves|0제곱은 1이에요.
c8|How does a catalyst change the Maxwell–Boltzmann graph?|촉매를 넣으면 맥스웰–볼츠만 그래프에서 무엇이 달라질까요?|The activation energy line moves to the left|The curve becomes lower and wider|The curve moves to the right|The area under the curve increases|곡선은 그대로이고 넘어야 할 선만 낮아져요.
c9|N₂ + 3H₂ ⇌ 2NH₃ is exothermic. Why is a temperature of about 450 °C used instead of a low one?|발열 반응인데 450 °C쯤을 쓰는 까닭은?|It is a compromise between yield and rate|It gives the highest possible yield|It stops the reverse reaction|The catalyst only works above 1000 °C|낮으면 많이 생기지만 너무 느려요.
c9|The pressure on 2SO₂ + O₂ ⇌ 2SO₃ is increased. What happens?|압력을 높이면 이 평형은?|It moves to the right, where there are fewer moles of gas|It moves to the left, where there are more moles of gas|It does not move|K increases|기체 3몰에서 2몰 쪽으로 가요. K는 온도로만 변해요.
c9|A catalyst is added to a system at equilibrium. What changes?|평형에 촉매를 넣으면 무엇이 달라질까요?|Nothing in the equilibrium position|The position moves to the right|The value of K becomes larger|The reaction becomes more exothermic|앞뒤를 똑같이 빠르게 해요.
c24|K_c for a reaction is {4 × 10⁶~2 × 10⁸}. What does this tell you?|K의 값이 아주 커요. 무슨 뜻일까요?|At equilibrium there are mostly products|The reaction is very fast|At equilibrium there are mostly reactants|The reaction is endothermic|크기는 어느 쪽이 많은지만 말해요. 빠르기는 몰라요.
c24|When the temperature is raised, K_c decreases. What can you conclude about the forward reaction?|온도를 올렸더니 K가 작아졌어요. 정반응은?|It is exothermic|It is endothermic|It has no enthalpy change|It is zero order|데우면 흡열 쪽으로 가니 정반응이 발열이에요.
c24|More reactant is added at constant temperature. What happens to K_c?|온도는 그대로이고 반응물을 더 넣으면 K는?|It stays the same|It increases|It decreases|It becomes zero|자리는 움직여도 K는 온도로만 변해요.
c10|Two acids have the same concentration, but acid X has a pH of 1 and acid Y has a pH of 3. What is the best explanation?|농도가 같은데 pH가 달라요. 까닭은?|X ionises much more than Y|X is more dilute than Y|Y has more hydrogen atoms|Y is a base|세기는 얼마나 이온으로 나뉘는지예요.
c10|A solution of pH 3 is diluted ten times. It is a strong acid. What is the new pH?|pH 3인 강산을 10배로 묽히면?|4|2|0.3|30|[H⁺]이 10분의 1이 되면 pH가 1 올라요.
c10|At 50 °C pure water has a pH below 7. Is it acidic?|50 °C의 순수한 물은 pH가 7보다 작아요. 산성일까요?|No, because [H⁺] still equals [OH⁻]|Yes, because its pH is below 7|Yes, because water becomes a strong acid|No, because pH does not depend on temperature|물의 이온화가 늘 뿐 둘의 농도는 같아요.
c25|Blood stays near pH 7.4 when a little acid is added. What is responsible?|피에 산이 조금 들어가도 pH가 거의 그대로인 까닭은?|A buffer containing HCO₃⁻ and H₂CO₃|A strong acid in the plasma|The high temperature of the body|Salt in the red blood cells|HCO₃⁻가 들어온 H⁺을 잡아요.
c25|Which pair of substances would make a buffer solution?|섞으면 완충 용액이 되는 것은?|Ethanoic acid and sodium ethanoate|Hydrochloric acid and sodium chloride|Sodium hydroxide and sodium chloride|Nitric acid and potassium nitrate|약산과 그 염이 함께 있어야 해요.
c25|At the half-neutralisation point of a weak acid, the pH is {4.8~3.9}. What is the pK_a?|반만 중화된 곳의 pH를 알 때 pKₐ는?|The same as this pH|Half of this pH|Twice this pH|7|[HA] = [A⁻]이라 pH = pKₐ예요.
c16|A zinc half-cell (−0.76 V) is connected to a copper half-cell (+0.34 V). Which electrode loses mass?|아연과 구리를 이은 전지에서 가벼워지는 전극은?|The zinc electrode|The copper electrode|Both electrodes|Neither electrode|E°가 더 작은 쪽이 산화되어 녹아 나가요.
c16|What is the job of the salt bridge?|염다리가 하는 일은?|It lets ions move so that the solutions stay neutral|It carries electrons between the solutions|It increases the surface area of the electrodes|It reacts with the metal|전자는 전선으로, 이온은 염다리로 움직여요.
c16|A fuel cell runs on hydrogen. Why is it not always “green”?|수소 연료 전지가 늘 친환경은 아닌 까닭은?|The hydrogen may be made from fossil fuels|It releases carbon dioxide from the cell|It cannot make electricity|It burns oxygen to make ozone|나오는 것은 물뿐이지만 수소를 만들 때를 봐야 해요.
c11|Butane and 2-methylpropane have the same molecular formula. Which one boils at a lower temperature, and why?|분자식이 같은 두 물질 가운데 끓는점이 낮은 것과 그 까닭은?|2-methylpropane, because branched molecules have less contact|2-methylpropane, because it has fewer carbon atoms|Butane, because its chain is straight|Butane, because it has hydrogen bonds|가지가 있으면 맞닿는 곳이 적어 런던 힘이 약해요.
c11|A car engine releases carbon monoxide. What does this show about the combustion?|엔진에서 일산화 탄소가 나와요. 무엇을 뜻할까요?|There was not enough oxygen|There was too much oxygen|The fuel contained sulfur|The engine was too cold for any reaction|산소가 모자라면 불완전 연소가 돼요.
c11|Methane reacts with chlorine only in UV light. What does the UV light do?|메테인과 염소의 반응에서 자외선이 하는 일은?|It breaks the Cl–Cl bond to make radicals|It breaks the C–H bond to make ions|It removes the products|It cools the mixture|첫 단계에서 Cl·이 생겨요.
c26|A colourless liquid decolourises bromine water. What functional group is likely?|브로민 물의 색을 없애는 액체의 작용기는?|A carbon–carbon double bond|A hydroxyl group|A carboxylic acid group|A C–Cl bond|브로민이 이중결합에 첨가돼요.
c26|Propene reacts with HBr. Why is 2-bromopropane the main product?|프로펜과 HBr에서 2-브로모프로페인이 많은 까닭은?|It forms through a more stable secondary carbocation|It has a lower relative molecular mass|It forms through a primary carbocation|Bromine always joins the end carbon|2차 탄소 양이온이 더 안정해요.
c26|Why is poly({ethene~propene}) difficult to dispose of?|이 고분자를 버리기 어려운 까닭은?|Its strong non-polar bonds are not broken down by microbes|It dissolves in rain water|It reacts quickly with air|It contains ester links|C–C와 C–H뿐이라 잘 안 썩어요.
c17|1-chlorobutane, 1-bromobutane and 1-iodobutane react with water. Which is fastest, and why?|셋 가운데 가장 빨리 반응하는 것과 까닭은?|1-iodobutane, because the C–I bond is the weakest|1-chlorobutane, because the C–Cl bond is the most polar|1-bromobutane, because bromine is a liquid|They react at the same rate|결합의 세기가 빠르기를 정해요.
c17|A halogenoalkane is heated with KOH in {ethanol~hot ethanol}. What is the main type of reaction?|할로젠화 알케인을 에탄올 속 KOH와 가열하면?|Elimination|Nucleophilic substitution|Electrophilic addition|Free radical substitution|에탄올에서는 OH⁻가 염기로 일해 알켄이 생겨요. 물에서는 치환이에요.
c17|Why is NH₃ able to act as a nucleophile?|NH₃가 친핵체가 될 수 있는 까닭은?|It has a lone pair to donate|It has a positive charge|It has an empty orbital|It has a double bond|비공유 전자쌍을 내줘요.
c12|An alcohol does not change the colour of acidified potassium dichromate. What type is it?|산성 다이크로뮴산 칼륨의 색을 안 바꾸는 알코올은?|Tertiary|Primary|Secondary|Any alcohol with two carbons|3차는 산화되지 않아요.
c12|To make an aldehyde from a primary alcohol, the product is distilled off immediately. Why?|1차 알코올에서 알데하이드를 만들 때 바로 증류하는 까닭은?|To stop it being oxidised to a carboxylic acid|To stop it turning back into the alcohol|To increase its boiling point|To remove the catalyst|그대로 두면 카복실산까지 가요.
c12|A student mixes an alcohol, a carboxylic acid and a little concentrated sulfuric acid, and warms the mixture. It smells of {fruit~pear drops}. What has formed?|따뜻하게 했더니 과일 냄새가 나요. 무엇이 생겼을까요?|An ester|An aldehyde|An alkane|A ketone|알코올과 카복실산이 에스터와 물이 돼요.
c18|An IR spectrum has a strong peak near 1700 cm⁻¹ and a very broad peak from 2500 to 3300 cm⁻¹. What is the compound?|적외선 스펙트럼의 두 봉우리를 보면 어떤 물질일까요?|A carboxylic acid|An alcohol|An alkene|A ketone|C=O와 산의 넓은 O–H가 함께 있어요.
c18|The mass spectrum of a compound has two molecular ion peaks, M and M + 2, in the ratio 3 : 1. What does it contain?|M과 M + 2가 3 : 1이에요. 무엇이 들어 있을까요?|One chlorine atom|One bromine atom|Two oxygen atoms|One iodine atom|³⁵Cl과 ³⁷Cl이 3 : 1이에요. 브로민이면 1 : 1이에요.
c18|In a proton NMR spectrum, a signal is split into a triplet. What does this show?|¹H NMR의 신호가 셋으로 갈라졌어요. 무슨 뜻일까요?|There are two hydrogens on the neighbouring carbon|There are three hydrogens in that group|There are three types of hydrogen|There are two carbons in the molecule|n + 1 규칙이라 옆에 H가 2개예요.
c13|A student wants to find how temperature affects rate. Which variable must be changed on purpose?|온도가 속도에 주는 영향을 알아보려면 일부러 바꿀 것은?|Temperature|Rate|Concentration|Volume of acid|일부러 바꾸는 것이 독립 변인이에요.
c13|In a report, what belongs in the evaluation and not in the results?|보고서에서 평가에 쓸 것은?|The largest source of error and how to reduce it|The table of measurements|The equation for the reaction|The list of apparatus|결과를 얼마나 믿을 수 있는지 따지는 곳이에요.
c13|A method says “add some acid and wait a while”. What is the main problem?|“산을 조금 넣고 잠시 기다린다”라는 방법의 문제는?|Another person could not repeat it exactly|It uses an acid|It has no conclusion|It is written in the past|양과 시간이 숫자로 있어야 해요.
bi1|A food sample turns {blue-black with iodine and gives no change with Benedict’s solution~blue-black with iodine, but stays blue with Benedict’s solution}. What does it contain?|아이오딘에는 청람색, 베네딕트에는 변화가 없어요. 무엇이 들어 있을까요?|Starch but no reducing sugar|Glucose but no starch|Protein but no lipid|Starch and glucose|아이오딘은 녹말, 베네딕트는 환원당이에요.
bi1|Why does cellulose form strong fibres but starch does not?|셀룰로스는 질긴 섬유가 되는데 녹말은 아닌 까닭은?|Its straight chains are held together by many hydrogen bonds|It is made from amino acids|Its chains are highly branched|It contains phosphate groups|β-포도당이라 곧게 뻗어 나란히 묶여요.
bi1|A mutation changes one amino acid in a protein. Why might the protein stop working?|아미노산 하나가 바뀌었는데 단백질이 일을 못 하는 까닭은?|Different bonds may form and change its 3D shape|It will have no peptide bonds|It will turn into a lipid|It will have a different number of chains|R기가 달라지면 접히는 모양이 달라져요.
bi15|Sweating cools the body. Which property of water is responsible?|땀이 몸을 식히는 것은 물의 어떤 성질일까요?|High latent heat of vaporisation|Low density as ice|High surface tension|Being a good solvent|증발할 때 열을 많이 가져가요.
bi15|A sample of DNA has {20~30~15}% adenine. Which other base has exactly the same percentage?|아데닌과 비율이 똑같은 염기는?|Thymine|Guanine|Cytosine|Uracil|A는 늘 T와 짝이에요.
bi15|A nucleic acid has uracil and is single-stranded. What is it?|유라실이 있고 한 가닥이에요. 무엇일까요?|RNA|DNA|ATP|A polysaccharide|DNA에는 유라실 대신 티민이 있어요.
bi2|The rate of an enzyme reaction stays the same when more substrate is added. Why?|기질을 더 넣어도 속도가 그대로인 까닭은?|All the active sites are occupied|The enzyme has been used up|The substrate has denatured the enzyme|The activation energy has become zero|효소가 모자란 거예요. 효소는 쓰여 없어지지 않아요.
bi2|An inhibitor’s effect disappears when a lot of substrate is added. What type of inhibitor is it?|기질을 많이 넣으면 효과가 사라지는 저해제는?|Competitive|Non-competitive|Irreversible|End-product only|활성 자리를 두고 다투는 종류예요.
bi2|Lemon juice stops cut {apples~bananas} from turning brown. What is the best explanation?|레몬즙을 바르면 갈변이 멈추는 까닭은?|The low pH changes the shape of the enzyme’s active site|The juice removes all the water|The juice kills the enzyme|The low pH increases the number of collisions|효소는 생물이 아니라 “죽는” 것이 아니에요.
bi3|A cell makes and exports large amounts of protein. What would you expect to see?|단백질을 많이 만들어 내보내는 세포에 많은 것은?|Many ribosomes on rough ER and a large Golgi body|Many chloroplasts|A very thick cell wall|No mitochondria|만들고, 포장하고, 내보내는 곳이 발달해요.
bi3|Antibiotics that attack 70S ribosomes harm bacteria but not human cytoplasm. Why?|70S 리보솜을 공격하는 항생제가 사람 세포질에 덜 해로운 까닭은?|Human cytoplasm contains 80S ribosomes|Human cells have no ribosomes|Bacteria have no ribosomes|Human ribosomes are inside the nucleus|진핵세포의 세포질 리보솜은 80S예요.
bi3|Why are viruses not treated with antibiotics?|바이러스에 항생제를 쓰지 않는 까닭은?|Viruses do not have the structures that antibiotics attack|Viruses are larger than bacteria|Viruses have very thick cell walls|Viruses divide by mitosis|세포벽도 리보솜도 없어요.
bi16|A student wants to see the inner folds of a mitochondrion. Which microscope is best?|미토콘드리아 안의 주름을 보려면?|A transmission electron microscope|A light microscope with higher magnification|A hand lens|A scanning electron microscope only|해상도가 높고 안을 볼 수 있어야 해요.
bi16|During cell fractionation, why is the solution kept ice-cold?|세포를 나눌 때 차갑게 두는 까닭은?|To slow down enzymes that could damage the organelles|To stop water entering by osmosis|To keep the pH constant|To make the organelles heavier|차갑게 하면 효소가 느려져요. 삼투는 등장액, pH는 완충액의 일이에요.
bi16|The image is made larger, but no more detail is visible. What has not improved?|크게 했는데 더 자세히 보이지 않아요. 무엇이 그대로일까요?|Resolution|Magnification|Image size|Brightness|두 점을 나눠 보는 힘이 해상도예요.
bi4|Red blood cells are put into pure water. What happens?|적혈구를 순수한 물에 넣으면?|Water enters by osmosis and the cells burst|Water leaves and the cells shrink|Nothing, because water is neutral|The cells become turgid but do not burst|세포벽이 없어서 터져요.
bi4|Uptake of an ion stops when a poison blocks respiration. How was the ion being taken in?|호흡을 막았더니 이온 흡수가 멈췄어요. 어떻게 들어오고 있었을까요?|By active transport|By simple diffusion|By facilitated diffusion|By osmosis|ATP가 필요한 방법이에요.
bi4|Why can oxygen cross a membrane without a protein, but glucose cannot?|산소는 막을 그냥 지나는데 포도당은 못 지나는 까닭은?|Oxygen is small and non-polar|Oxygen is carried by ATP|Glucose is non-polar|Glucose is a gas|기름층은 작고 무극성인 것만 쉽게 지나요.
bi5|A cell has twice the usual amount of DNA but one nucleus. At which point could it be?|DNA가 두 배이고 핵이 하나예요. 어느 때일까요?|G₂|G₁|Just after cytokinesis|G₀|S기에 복제한 뒤 나뉘기 전이에요.
bi5|A cancer drug stops spindle fibres forming. Which process is blocked?|방추사를 못 만들게 하는 약은 무엇을 막을까요?|Separation of chromatids in mitosis|DNA replication|Protein synthesis|Respiration|염색분체를 끌고 갈 실이 없어요.
bi5|DNA is grown for one generation in ¹⁴N after ¹⁵N. All of it has medium density. What does this support?|한 세대 뒤의 DNA가 모두 가운데 무게예요. 무엇의 증거일까요?|Semi-conservative replication|Conservative replication|No replication|Replication of RNA|가닥 하나는 옛것, 하나는 새것이에요.
bi6|An mRNA codon is AUG. What is the anticodon on the tRNA?|mRNA 코돈이 AUG이면 tRNA의 안티코돈은?|UAC|TAC|AUG|GCA|A–U, G–C로 짝지어요. RNA라 T가 없어요.
bi6|A base substitution does not change the protein. What is the best reason?|염기가 바뀌었는데 단백질이 그대로인 까닭은?|The genetic code is degenerate|The genetic code is overlapping|The gene has no introns|The ribosome corrects it|여러 코돈이 같은 아미노산을 뜻해요.
bi6|Why does deleting one base usually have a larger effect than substituting one?|염기 하나가 빠지면 바뀐 것보다 영향이 큰 까닭은?|Every codon after it is read differently|It removes the whole gene|It changes only one codon|It stops transcription completely|틀이 밀려서 뒤가 모두 달라져요.
bi7|Plants are given water containing ¹⁸O. Where does the ¹⁸O appear first?|¹⁸O가 든 물을 주면 어디에 먼저 나타날까요?|In the oxygen gas released|In glucose|In carbon dioxide|In RuBP|광분해로 나오는 산소는 물에서 와요.
bi7|The light is suddenly turned off. What happens to the amounts of GP and RuBP at first?|갑자기 불을 끄면 GP와 RuBP는?|GP rises and RuBP falls|GP falls and RuBP rises|Both rise|Both stay the same|ATP와 환원된 NADP가 없어 GP를 더 못 바꿔요.
bi7|Why do leaves look green?|잎이 초록으로 보이는 까닭은?|Chlorophyll reflects green light|Chlorophyll absorbs mainly green light|Green light has the most energy|The cell wall is green|안 쓰는 빛이 돌아와 보여요.
bi22|A farmer adds carbon dioxide to a greenhouse at night. Why is this a waste?|밤에 온실에 CO₂를 넣는 것이 아까운 까닭은?|Light is the limiting factor at night|Carbon dioxide is poisonous to plants|Plants only respire in the day|The temperature is always too high at night|빛이 없으면 CO₂를 더해도 소용없어요.
bi22|Why do C4 plants do well in hot, bright places?|C4 식물이 덥고 밝은 곳에서 잘 자라는 까닭은?|They reduce photorespiration by concentrating CO₂|They do not need water|They do not use the Calvin cycle|They open their stomata only at night|밤에만 여는 것은 CAM이에요.
bi22|A cactus opens its stomata at night. What is the advantage?|선인장이 밤에 기공을 여는 좋은 점은?|It loses less water|It absorbs more light|It makes glucose faster at night|It avoids respiration|밤이 서늘하고 습해서 물이 덜 날아가요.
bi8|A poison stops the last step, where electrons pass to oxygen. What happens to ATP production?|전자가 산소로 가는 마지막 단계를 막으면?|Almost all aerobic ATP production stops|Only glycolysis stops|It increases|Nothing changes|전자전달계가 막히면 NAD도 되살아나지 못해요.
bi8|Where do protons build up to drive ATP synthase?|ATP 합성효소를 돌릴 양성자는 어디에 쌓일까요?|In the intermembrane space|In the matrix|In the cytoplasm|In the nucleus|안쪽 막을 넘어 좁은 틈에 쌓여요.
bi8|Muscle cells of {a marathon runner~a long-distance cyclist} contain many mitochondria. Why?|오래 뛰는 선수의 근육에 미토콘드리아가 많은 까닭은?|They need a large, steady supply of ATP|They need to store more glycogen|They do not need oxygen|They need to divide quickly|유산소 호흡으로 ATP를 많이 만들어요.
bi23|Yeast makes bread rise. Which product is responsible?|효모가 빵을 부풀리는 것은 무엇 때문일까요?|Carbon dioxide|Lactate|Oxygen|Ethanol vapour only|효모의 무산소 호흡에서 에탄올과 CO₂가 나와요.
bi23|Why must pyruvate be changed to lactate in a sprinting muscle?|빠르게 달리는 근육에서 피루브산이 젖산으로 바뀌는 까닭은?|To regenerate NAD so that glycolysis can continue|To make more ATP directly|To release carbon dioxide|To store oxygen|NAD가 없으면 해당 과정도 멈춰요.
bi23|Germinating seeds have a respiratory quotient of about 0.7. What are they mainly respiring?|발아하는 씨의 호흡률이 0.7쯤이에요. 무엇을 쓰고 있을까요?|Lipid|Carbohydrate|Water|Only protein|탄수화물은 1, 단백질은 0.9쯤이에요.
bi9|In emphysema, the walls between alveoli break down. Why is less oxygen absorbed?|폐기종에서 산소를 덜 흡수하는 까닭은?|The surface area for diffusion is smaller|The diffusion distance is shorter|The blood flows faster|The haemoglobin has changed|벽이 무너지면 겉넓이가 줄어요.
bi9|Fish gills use a counter-current flow. What is the advantage?|아가미의 역류 흐름이 좋은 점은?|A diffusion gradient is kept along the whole gill|Water and blood reach the same concentration quickly|Less surface area is needed for support|The blood does not need haemoglobin|끝까지 물 쪽의 산소가 더 많아요.
bi9|A person moves to live at high altitude. What change helps after a few weeks?|높은 곳에 살면 몇 주 뒤에 어떤 변화가 도움이 될까요?|More red blood cells are made|The lungs lose alveoli|Less haemoglobin is made|The heart stops responding to exercise|산소를 나를 것을 늘려요.
bi17|The left ventricle wall is thicker than the right. Why?|왼쪽 심실 벽이 더 두꺼운 까닭은?|It pumps blood to the whole body at high pressure|It holds a larger volume of blood|It pumps blood to the lungs|It receives blood from the body|부피가 아니라 압력 때문이에요.
bi17|A valve between the left atrium and ventricle leaks. What happens?|왼쪽 방실판막이 새면?|Some blood flows back into the atrium|Blood flows from the lungs to the right ventricle|The heart rate becomes zero|The artery walls become thinner|심실이 수축할 때 거꾸로 새어요.
bi17|Why is tissue fluid formed at the arterial end of a capillary?|동맥 쪽 모세혈관에서 조직액이 생기는 까닭은?|The blood pressure is greater than the osmotic effect of plasma proteins|The plasma proteins leave first|There is no pressure at that end|Red blood cells push it out|정맥 쪽에서는 압력이 낮아 되돌아와요.
bi18|A cut stem is put in red dye. Which tissue becomes red first?|줄기를 빨간 물에 꽂으면 먼저 빨개지는 곳은?|Xylem|Phloem|Epidermis|Cambium|물은 물관으로 올라가요.
bi18|On which day is transpiration fastest?|증산이 가장 빠른 날은?|Hot, dry and windy|Cool, humid and still|Hot, humid and still|Cool, dark and dry|수증기가 빨리 날아가는 날이에요.
bi18|A ring of bark is removed from a tree. Sugar collects above the ring. What does this show?|껍질을 고리로 벗겼더니 위에 당이 쌓여요. 무엇을 보여 줄까요?|Sugars are transported in the phloem|Sugars are transported in the xylem|Water is transported in the phloem|Roots make sugar|껍질 쪽에 체관이 있어요.
bi10|Why does an impulse travel faster along a myelinated axon?|말이집 신경에서 더 빠른 까닭은?|It jumps from node to node|Myelin makes more sodium ions|The axon is always thinner|Myelin conducts electricity better|말이집 사이의 마디에서만 일어나요.
bi10|A stronger stimulus is applied to a neurone. What changes?|자극이 더 세지면 무엇이 달라질까요?|The frequency of action potentials|The size of each action potential|The speed of light|The resting potential|활동 전위의 크기는 늘 같아요. 횟수가 늘어요.
bi10|A shoot bends towards light. Where is auxin more concentrated?|줄기가 빛 쪽으로 굽어요. 옥신이 많은 곳은?|On the shaded side|On the lit side|Only at the root|Equally on both sides|그늘 쪽 세포가 더 길어져요.
bi24|A drug blocks acetylcholinesterase. What happens at a neuromuscular junction?|아세틸콜린 분해 효소를 막으면?|The muscle keeps being stimulated|The muscle can never be stimulated|No neurotransmitter is released|Calcium ions cannot enter|분해가 안 되어 계속 붙어 있어요.
bi24|Why does a synapse work in one direction only?|시냅스가 한쪽으로만 전하는 까닭은?|Receptors are only on the postsynaptic membrane|Sodium ions can only leave the cell|The gap is too wide for diffusion|Both sides release the same transmitter|소포는 앞쪽, 수용체는 뒤쪽에만 있어요.
bi24|What exposes the binding sites on actin?|액틴의 결합 자리를 드러나게 하는 것은?|Calcium ions causing tropomyosin to move|ATP joining to actin|Sodium ions entering the sarcomere|Myosin getting shorter|Ca²⁺이 트로포닌에 붙어 트로포미오신이 비켜요.
bi11|Identical twins come from one fertilised egg. Siblings born two years apart are different. What is a main cause of the difference?|형제가 서로 다른 주된 까닭은?|Independent assortment and crossing over in meiosis|Mitosis in the embryo|DNA replication making no mistakes|The parents having the same genes|감수분열 때마다 조합이 달라져요.
bi11|A cell has {8~12} chromosomes before meiosis. What is true of each gamete?|감수분열 뒤 생식세포의 염색체 수는?|It has half as many chromosomes|It has the same number of chromosomes|It has twice as many chromosomes|It has no chromosomes|두 번 나뉘어 반이 돼요.
bi11|A person has three copies of chromosome 21. What happened?|21번 염색체가 셋이에요. 무슨 일이 있었을까요?|Chromosomes did not separate properly in meiosis|A gene was copied twice in transcription|Two sperm cells joined|The cell divided by mitosis too often|비분리라고 해요.
bi19|A flower is small, green and has long feathery stigmas. How is it probably pollinated?|작고 초록이며 깃털 같은 암술머리가 길게 나와 있어요. 꽃가루받이는?|By wind|By bees|By birds|By water only|눈에 띌 필요가 없고 날아온 꽃가루를 잡아야 해요.
bi19|Why is cross-pollination often an advantage?|다른 꽃과 꽃가루받이하는 것이 좋은 까닭은?|It increases genetic variation|It needs no pollen|It produces identical offspring|It always uses less energy|변화에 살아남을 것이 생겨요.
bi19|What does the tube nucleus do?|꽃가루관 핵이 하는 일은?|It controls growth of the pollen tube|It joins with the egg cell|It forms the seed coat|It makes the petals|알세포와 만나는 것은 정핵이에요.
bi12|Urine contains glucose. Which is the most likely explanation?|오줌에 포도당이 나와요. 가장 그럴듯한 까닭은?|There was too much glucose for the carriers in the proximal tubule|Glucose is too large to be filtered|The collecting duct made glucose|The bladder absorbed glucose|되가져오는 단백질이 모두 바빠요.
bi12|After running on a hot day, a person makes a small volume of dark urine. What caused this?|더운 날 달린 뒤 오줌이 적고 진해요. 까닭은?|More ADH made the collecting duct more permeable to water|Less ADH was released|The kidneys stopped filtering|More glucose was reabsorbed|물을 더 되가져와요.
bi12|Desert animals often have very long loops of Henle. Why?|사막 동물의 헨레고리가 긴 까닭은?|They can build a steeper concentration gradient and save water|They filter more blood|They remove more glucose|They lose more water|진한 오줌을 만들 수 있어요.
bi25|After a large meal, what happens in a healthy person?|많이 먹은 뒤 건강한 사람의 몸에서는?|Insulin is released and the liver stores glucose as glycogen|Glucagon is released and glycogen is broken down|ADH is released and glucose is excreted|Adrenaline lowers blood glucose|혈당이 오르면 인슐린이에요.
bi25|Why is insulin injected and not swallowed?|인슐린을 먹지 않고 주사하는 까닭은?|It is a protein and would be digested|It is too small to be absorbed|It is a steroid|It would raise blood pressure|위와 장의 효소가 잘라 버려요.
bi25|In dialysis, why does the fluid contain the normal concentration of glucose?|투석액에 포도당이 정상 농도로 들어 있는 까닭은?|So that there is no net loss of glucose from the blood|So that urea moves into the blood|So that the patient gains energy|So that blood cells can leave|농도가 같으면 빠져나가지 않아요.
bi13|Two healthy parents have a child with cystic fibrosis. What are the parents?|건강한 두 부모에게서 병이 있는 아이가 났어요. 부모는?|Both carriers|Both homozygous dominant|One is homozygous recessive|Neither has the allele|열성 대립유전자를 하나씩 줬어요.
bi13|A condition is much more common in males than in females. What is a likely explanation?|남자에게 훨씬 많은 병이에요. 까닭은?|The gene is on the X chromosome and the allele is recessive|The gene is on chromosome 1|The allele is dominant on the Y chromosome only|Males have two X chromosomes|남자는 X가 하나라 가려 줄 것이 없어요.
bi13|A test cross gives offspring in a 1 : 1 ratio. What was the unknown parent?|검정 교배에서 1 : 1이 나왔어요. 모르던 부모는?|Heterozygous|Homozygous dominant|Homozygous recessive|It cannot be known|우성 순종이면 모두 우성으로 나와요.
bi26|A population is small and isolated. Why can allele frequencies change by chance?|작고 떨어진 집단에서 대립유전자 비율이 우연히 바뀌는 것은?|Genetic drift has a large effect|The Hardy–Weinberg principle prevents change|Mutation is impossible|Mating is always random|수가 적을수록 우연이 크게 작용해요.
bi26|The calculated χ² is smaller than the critical value at p = 0.05. What do you conclude?|χ²이 임계값보다 작아요. 결론은?|The difference could be due to chance|The difference is significant|The null hypothesis is proved false|The data must be wrong|귀무가설을 버리지 못해요.
bi26|Which condition is needed for Hardy–Weinberg equilibrium?|하디–바인베르크 평형에 필요한 조건은?|Random mating|A very small population|Strong natural selection|Frequent migration|크고, 섞이고, 선택과 이주가 없어야 해요.
bi20|Two groups of lizards are separated by a new river. After a long time they cannot interbreed. What is this?|강으로 나뉜 도마뱀이 나중에 서로 번식하지 못해요. 이것은?|Allopatric speciation|Sympatric speciation|Artificial selection|Genetic engineering|지리적으로 떨어져서 생겼어요.
bi20|A few bacteria survive an antibiotic and soon most of the population is resistant. What happened?|항생제에서 몇 마리가 살아남아 내성균이 많아졌어요. 무슨 일일까요?|Bacteria that already had resistance survived and reproduced|The antibiotic taught the bacteria to resist|All the bacteria changed because they needed to|The antibiotic caused resistance in every cell|이미 있던 변이가 선택된 거예요. 필요해서 변하는 것이 아니에요.
bi20|DNA sequences of two species differ by only 1%. What does this suggest?|두 종의 DNA가 1%만 달라요. 무엇을 뜻할까요?|They share a recent common ancestor|One species evolved into the other last year|They can always interbreed|They live in the same place|덜 다를수록 갈라진 지 얼마 안 됐어요.
bi21|A graph has error bars that overlap a lot. What can you say about the means?|오차 막대가 많이 겹쳐요. 평균에 대해 말할 수 있는 것은?|The difference may not be significant|The difference must be significant|The means are equal|The experiment failed|겹치면 차이가 우연일 수 있어요.
bi21|A drug trial gives some patients a pill with no drug. What is this group for?|약이 없는 알약을 받는 사람들은 왜 필요할까요?|To compare the drug with a placebo|To increase the number of side effects|To make the trial cheaper|To cure them faster|약을 먹었다는 생각만으로 좋아지는 것과 견줘요.
bi21|A student tests the effect of light on growth but uses different types of plant in each group. What is the problem?|빛의 영향을 보는데 모둠마다 식물 종류가 달라요. 문제는?|A variable is not controlled|There is no dependent variable|The sample is too large|The light is too bright|식물의 종류 때문인지 빛 때문인지 알 수 없어요.
bi14|Police have a tiny drop of blood. Which method makes enough DNA to analyse?|피 한 방울에서 분석할 만큼 DNA를 늘리는 방법은?|PCR|Gel electrophoresis|Transcription|Centrifugation|PCR은 DNA를 계속 두 배로 늘려요.
bi14|In gel electrophoresis, which fragments move furthest?|전기영동에서 가장 멀리 가는 조각은?|The smallest fragments|The largest fragments|The most positive fragments|The oldest fragments|작을수록 젤 사이를 잘 빠져나가요.
bi14|Why is the same restriction enzyme used to cut both the gene and the plasmid?|유전자와 플라스미드를 같은 제한 효소로 자르는 까닭은?|To make complementary sticky ends|To destroy the plasmid|To copy the gene many times|To remove the antibiotic gene|끝이 서로 맞아야 이어져요.
e1|A country finds a new {gas field~copper mine}. What happens to its PPF?|새 자원을 찾았어요. PPF는?|It shifts outwards|It shifts inwards|There is movement along it only|It becomes a point|만들 수 있는 양 자체가 늘어요.
e1|A hospital uses a room for X-rays instead of extra beds. What is the opportunity cost?|병실 대신 엑스레이실을 만들었어요. 기회비용은?|The benefit of the extra beds|The price of the X-ray machine|The total cost of the hospital|The benefit of the X-rays|쓰지 않은 가장 좋은 다른 쓰임이에요.
e15|The price of {lithium~cocoa} doubles, and new producers enter. Which function of price brought them in?|값이 두 배가 되자 새 생산자가 들어왔어요. 가격의 어떤 기능일까요?|The incentive function|The rationing function|The regulating function|The planning function|더 벌 수 있다는 유인이에요.
e15|A concert sells out and tickets are resold at a high price. Which function of price decides who attends?|표가 다 팔려 비싸게 다시 팔려요. 누가 갈지 정하는 가격의 기능은?|The rationing function|The signalling function|The taxing function|The saving function|모자란 것을 낼 수 있는 사람에게 나눠요.
e2|The price of {petrol~diesel} rises sharply. What happens in the market for bicycles?|기름값이 크게 올랐어요. 자전거 시장은?|Demand shifts to the right|Supply shifts to the left|There is a movement down the demand curve|Demand shifts to the left|대체재의 값이 오르면 수요가 늘어요.
e2|A new subsidy is given to makers of solar panels. What is the effect in that market?|태양광 패널 회사에 보조금을 줘요. 그 시장은?|Supply rises and the price falls|Supply falls and the price rises|Demand falls and the price falls|Demand rises and the price rises|만드는 비용이 줄어 공급이 늘어요.
e3|A cinema cuts ticket prices and its total revenue rises. What is PED?|표값을 내렸더니 총수입이 늘었어요. PED는?|Elastic|Inelastic|Unit elastic|Zero|양이 더 큰 비율로 늘었어요.
e3|A tax is placed on cigarettes, but sales fall only a little. Why?|담배에 세금을 매겼는데 판매가 조금만 줄어요. 까닭은?|Demand is inelastic because cigarettes are addictive|Demand is elastic because there are many substitutes|Supply is perfectly elastic|Cigarettes are an inferior good|중독되면 값에 덜 반응해요.
e18|In a recession, sales of {own-brand food~second-hand clothes} rise. What type of good is it?|불경기에 판매가 늘어요. 어떤 재화일까요?|An inferior good|A luxury good|A public good|A complement|소득이 줄면 더 사는 것이에요.
e18|The XED of two goods is −1.8. A firm sells both. What should it expect if it cuts the price of one?|두 재화의 XED가 −1.8이에요. 하나의 값을 내리면?|Sales of the other good will rise|Sales of the other good will fall|Nothing will change|Both prices must rise|음수면 보완재라 함께 팔려요.
e4|A beekeeper’s bees pollinate a neighbour’s orchard. Without government action, what is likely?|벌이 이웃 과수원을 도와요. 정부가 나서지 않으면?|Too little honey is produced from society’s point of view|Too much honey is produced|The social optimum is reached|The private benefit is greater than the social benefit|남이 얻는 이득을 벌 주인은 계산하지 않아요.
e4|A factory’s smoke raises the health costs of local people. Which curve is above the other?|연기가 주민의 병원비를 늘려요. 어느 선이 위에 있을까요?|MSC is above MPC|MPC is above MSC|MSB is above MPB|MPB and MPC are equal|외부비용만큼 사회적 비용이 커요.
e19|A town plans {fireworks~flood defences}, but nobody offers to pay. What is the problem?|모두가 좋아하지만 아무도 돈을 안 내요. 문제는?|The free-rider problem|The principal–agent problem|Diminishing returns|A minimum price|안 내도 누릴 수 있어서예요.
e19|A seller knows a used car has engine trouble but does not tell the buyer. What is this?|파는 사람만 고장을 알고 있어요. 이것은?|Asymmetric information|A public good|A positive externality|Perfect competition|한쪽만 더 많이 알아요.
e5|The demand for a good is perfectly inelastic. Who pays a new indirect tax?|수요가 완전 비탄력적이에요. 간접세는 누가 낼까요?|Consumers pay all of it|Producers pay all of it|It is shared equally|The government pays it|값이 올라도 그대로 사니 모두 넘길 수 있어요.
e5|A subsidy is given for {electric cars~home insulation}. Which cost to society should also be considered?|보조금을 줄 때 함께 따질 비용은?|The opportunity cost of the government spending|The tax revenue it creates|The lower price for buyers|The fall in output|그 돈을 다른 곳에 못 써요.
e20|A maximum rent is set above the equilibrium rent. What is the effect?|최고 임대료를 균형보다 높게 정하면?|No effect on the market|A shortage of flats|A surplus of flats|Higher rents|이미 그 아래에서 거래돼요.
e20|A government buys the extra wheat after setting a minimum price. What is the main problem?|최저가격 뒤 남는 밀을 정부가 사요. 큰 문제는?|The cost of buying and storing the surplus|A shortage of wheat|Lower incomes for farmers|Higher demand from consumers|계속 남아서 돈이 들어요.
e6|A firm’s output rises from {1,000 to 2,000~500 to 1,000} units and its average cost falls. What does this show in the long run?|생산을 늘렸더니 평균비용이 내려갔어요. 장기에는 무엇일까요?|Economies of scale|Diseconomies of scale|Diminishing marginal returns|Falling revenue|규모가 커져서 싸졌어요.
e6|A small workshop hires a tenth worker and output rises by less than before. Why?|열 번째 직원을 뽑았더니 늘어난 양이 전보다 작아요. 까닭은?|Diminishing marginal returns with fixed equipment|Diseconomies of scale in the long run|Lower demand for the product|A fall in fixed costs|기계가 그대로라 나눠 써야 해요.
e7|Firms in a perfectly competitive market earn supernormal profit this year. What happens next?|완전경쟁 시장의 기업이 올해 초과이윤을 얻어요. 다음에는?|New firms enter and the price falls|Firms leave and the price rises|The price stays above average cost for ever|The government sets a maximum price|정상이윤이 될 때까지 들어와요.
e7|A wheat farmer raises the price by 1%. What happens in perfect competition?|완전경쟁에서 농부가 값을 1% 올리면?|The farmer sells nothing|The farmer sells slightly less|The farmer’s revenue rises by 1%|Other farmers raise their prices too|똑같은 밀을 시장 값에 살 수 있어요.
e8|A train company charges students less than business travellers. What is necessary for this to work?|기차 회사가 학생에게 덜 받아요. 꼭 필요한 조건은?|The two groups must have different price elasticities|The two groups must have the same income|Tickets must be easy to resell|There must be many competing firms|반응이 달라야 나눠 받는 것이 이득이에요. 되팔 수 있으면 안 돼요.
e8|A monopoly spends its profit on research and creates a better medicine. Which argument does this support?|독점이 이윤으로 연구해 새 약을 만들었어요. 어떤 주장의 근거일까요?|Monopoly can lead to dynamic efficiency|Monopoly is always allocatively efficient|Monopoly has no barriers to entry|Monopoly always lowers prices|긴 시간에 걸친 혁신의 효율이에요.
e27|Many {hairdressers~cafés} operate in a city, each slightly different. One earns high profit this year. What is likely in the long run?|조금씩 다른 가게가 많아요. 올해 돈을 많이 번 가게는 장기에?|Its demand falls as new rivals enter|It becomes a monopoly|Its demand becomes vertical|Its profit grows without limit|새 가게가 손님을 나눠 가져요.
e27|Only one airline flies a route, but rivals could start easily and leave without large losses. How will the airline probably behave?|한 회사뿐이지만 누구나 쉽게 들어왔다 나갈 수 있어요. 그 회사는?|It will keep prices low to prevent entry|It will charge the monopoly price|It will stop flying|It will refuse to sell tickets|들어올 수 있다는 것만으로 값이 눌려요.
e21|Three supermarkets all keep milk at the same price for years. Which model best explains this?|세 마트의 우유값이 몇 년째 같아요. 어떤 모형일까요?|The kinked demand curve|Perfect competition|Diminishing returns|The Laffer curve|올리면 손님을 잃고 내리면 따라 내려요.
e21|Two firms secretly agree to keep prices high. Why might the agreement fail?|몰래 값을 높게 유지하기로 했어요. 왜 깨질 수 있을까요?|Each firm gains by secretly cutting its price|The products become public goods|Demand becomes perfectly elastic for both firms|The firms have no fixed costs|혼자 내리면 손님을 가져올 수 있어요.
e17|An essay explains two policies well but has no final judgement. Which skill is missing?|두 정책을 잘 설명했지만 판단이 없어요. 모자란 것은?|Evaluation|Knowledge|Application|Definition|어느 쪽이 왜 나은지 정해야 해요.
e17|A question gives data about Japan, but the answer never mentions Japan. What will be lost?|일본 자료가 있는데 답에 일본이 없어요. 무엇을 잃을까요?|Application marks|Knowledge marks|Spelling marks|No marks|사례를 써야 적용 점수가 나와요.
e9|{House prices rise~Share prices rise}, so families feel richer. What happens in the AD/AS model?|자산이 올라 부자가 된 느낌이에요. AD/AS에서는?|AD shifts to the right|AD shifts to the left|SRAS shifts to the left|LRAS shifts to the left|소비가 늘어요.
e9|The price of imported oil doubles. What happens in the short run?|수입 기름값이 두 배예요. 단기에는?|Prices rise and real output falls|Prices fall and real output rises|Both fall|Both rise|비용이 올라 SRAS가 왼쪽으로 가요.
e10|Two countries increase spending by the same amount. Country A imports far more than country B. Where is the effect on GDP larger?|같은 돈을 썼는데 A가 수입을 훨씬 많이 해요. GDP가 더 느는 곳은?|In country B, because less income leaks abroad|In country A, because it trades more|They are equal|In country A, because imports are an injection|새어 나가는 것이 적을수록 승수가 커요.
e10|Firms expect a recession next year. What is likely to happen to investment now?|내년 불경기를 예상하면 지금 투자는?|It falls, even if interest rates are low|It rises, because costs will be lower|It does not depend on expectations|It is replaced by exports|팔릴 것 같지 않으면 안 늘려요.
e11|A coal mine closes and the miners do not have the skills for new IT jobs. What type of unemployment is this?|광산이 닫혔고 광부는 새 일의 기술이 없어요. 어떤 실업일까요?|Structural|Seasonal|Frictional|Cyclical|산업이 바뀌어 기술이 안 맞아요.
e11|A graduate spends two months comparing job offers. What type of unemployment is this?|졸업생이 두 달 동안 일자리를 견줘요. 어떤 실업일까요?|Frictional|Structural|Cyclical|Real-wage|옮겨 가는 동안의 짧은 실업이에요.
e22|Which group is most likely to lose from unexpected inflation?|예상 못 한 인플레이션으로 가장 손해 보는 사람은?|People who lent money at a fixed rate|People who borrowed money at a fixed rate|Firms with large debts|The owner of a house with a fixed-rate mortgage|돌려받는 돈의 가치가 줄어요.
e22|Prices fall for two years, and people delay buying {cars~furniture}. What is the danger?|값이 계속 내려 사람들이 사는 것을 미뤄요. 위험한 까닭은?|Falling demand may lead to job losses and more deflation|Demand will rise too fast|The currency will lose all its value|Wages will rise too quickly|덜 사고, 덜 만들고, 더 내려가요.
e12|GDP grows by 2% but the population grows by 3%. What happens to average living standards?|GDP는 2%, 인구는 3% 늘어요. 평균 생활 수준은?|They tend to fall|They rise by 5%|They rise by 1%|They do not depend on population|한 사람 몫이 줄어요.
e12|A country cuts down its forests to increase GDP now. What is the concern?|지금의 GDP를 위해 숲을 베어요. 걱정되는 것은?|The growth is not sustainable|GDP will not change|The forests have no value|The population will rise|다음 세대가 쓸 것이 줄어요.
e23|Two countries have the same GDP per person, but one has a Gini of 0.25 and the other 0.60. What can you say?|1인당 GDP는 같고 지니계수가 0.25와 0.60이에요. 알 수 있는 것은?|Income is shared more equally in the first country|The first country is poorer|The second country has no poverty|The two countries have the same quality of life|지니가 작을수록 고르게 나눠요.
e23|Why might GDP per person be a poor measure of quality of life?|1인당 GDP가 삶의 질을 잘 못 보여 주는 까닭은?|It ignores leisure, health and how income is shared|It includes the population|It is measured in money|It is published every year|평균 하나로는 안 보이는 것이 많아요.
e13|Interest rates are already close to zero, and the central bank buys bonds. What is this?|금리가 거의 0이라 중앙은행이 채권을 사요. 이것은?|Quantitative easing|A budget deficit|A tariff|Fiscal tightening|돈의 양을 늘려 장기 금리를 낮춰요.
e13|The central bank cuts rates, but banks and firms are very worried about the future. What is likely?|금리를 내렸지만 모두가 걱정이 커요. 어떻게 될까요?|Borrowing may not rise much|Borrowing will rise by the same percentage|Inflation will rise at once|Taxes will fall|싸도 안 빌려요. 정책의 한계예요.
e24|In a recession, tax receipts fall and benefit payments rise without any new law. What is this called?|새 법 없이 세금이 줄고 수당이 늘어요. 무엇이라고 할까요?|Automatic stabilisers|Discretionary policy|Monetary policy|Crowding in|저절로 경기를 받쳐 줘요.
e24|Sales tax rises from 10% to 20%. Which families give up the largest share of their income?|판매세가 오르면 소득에서 가장 큰 비율을 내는 가족은?|Low-income families|High-income families|All families equally|Families who save the most|소득을 거의 다 쓰는 사람이 더 무겁게 내요. 역진세예요.
e25|A government cuts red tape for new firms. Which curve is it trying to move?|새 회사의 규제를 줄여요. 어느 선을 움직이려는 걸까요?|LRAS to the right|AD to the left|SRAS to the left|The PPF inwards|더 만들 수 있는 힘을 키워요.
e25|A policy cuts unemployment but raises inflation in the short run. What does this show?|실업은 줄고 물가가 올라요. 무엇을 보여 줄까요?|A conflict between policy objectives|A market failure|Comparative advantage|Perfect information|두 목표를 함께 이루기 어려워요.
e14|A tariff on {steel~car parts} protects steel jobs. Who may lose jobs as a result?|철강 관세로 일자리를 잃을 수 있는 쪽은?|Workers in firms that use the protected good|Workers in the protected industry|Customs officers|Foreign tourists|재료가 비싸져 값이 올라요.
e14|A country is better at making everything than its neighbour. Should it still trade?|모든 것을 더 잘 만들어도 무역이 이로울까요?|Yes, because comparative advantage still differs|No, because it has absolute advantage in everything|No, because it would lose all its jobs|Yes, but only if the neighbour is richer|기회비용이 다르면 둘 다 이득이에요.
e26|The pound falls sharply, but the trade balance gets worse at first. What explains this?|파운드가 내렸는데 처음에는 무역수지가 나빠졌어요. 까닭은?|The J-curve effect|The Laffer curve|The Phillips curve|The accelerator|짧은 동안은 양이 안 변하고 수입값만 올라요.
e26|A central bank raises interest rates above those of other countries. What is likely to happen to the currency?|다른 나라보다 금리를 높이면 그 나라 돈은?|It appreciates as money flows in|It depreciates as money flows out|It stays fixed|It is replaced|이자를 얻으려고 돈이 들어와요.
e16|A {phone maker~toy maker} buys parts from one country only. A port there closes. What does this show?|부품을 한 나라에서만 사는데 항구가 닫혔어요. 무엇을 보여 줄까요?|The risk of depending on one supply source|The benefit of specialisation only|That tariffs are always useful|That demand is inelastic|값은 싸도 끊기면 모두 멈춰요.
e16|Countries agree to cut emissions, but one country does not. Why is that country tempted?|모두 줄이기로 했는데 한 나라가 빠져요. 왜 그럴까요?|It can enjoy cleaner air without paying|It will pay more than the others|Its emissions have no effect|It has no industry|무임승차 문제예요.
b11|A farmer starts a shop that sells {cheese~jam} made on the farm. Which sectors are now involved?|농장에서 만든 것을 직접 팔아요. 어떤 산업들일까요?|Primary, secondary and tertiary|Primary only|Secondary only|Tertiary only|기르고, 만들고, 팔아요.
b11|A software firm has 12 staff and very high sales. Why might “number of employees” be a poor measure of its size?|직원 12명에 매출이 아주 커요. 직원 수로 크기를 재기 어려운 까닭은?|The firm uses few workers for each pound of sales|Small firms have no sales|Employees are not part of a business|Sales are never used to measure size|사람이 적게 드는 산업이에요.
b12|Two friends open a café as partners. It fails with large debts. What may happen?|친구 둘이 동업한 카페가 큰 빚을 지고 망했어요. 어떤 일이 생길까요?|They may have to use their own savings to pay|They lose only what they invested|The bank must cancel the debts|Their shareholders must pay|일반 동업은 무한책임이에요.
b12|A family firm becomes a public limited company. What is the main risk for the family?|가족 회사가 주식을 공개하면 가족에게 큰 위험은?|Losing control if others buy enough shares|Having unlimited liability|Being unable to raise money|Having to close every year|누구나 주식을 살 수 있어요.
b13|“We want to be better.” What is missing from this objective?|“더 나아지고 싶다”라는 목표에 없는 것은?|A measurable target and a date|A mission statement|A manager|A product|SMART의 M과 T예요.
b13|A charity and a bank both sell insurance. How will their main aims probably differ?|자선단체와 은행이 모두 보험을 팔아요. 목적은 어떻게 다를까요?|The charity aims to fund its cause, the bank aims for profit|Both aim only to survive|The charity wants a higher market share, the bank does not|They cannot have different aims|같은 일을 해도 왜 하는지가 달라요.
b14|A new law bans {plastic straws~petrol cars} in two years. In a PESTEL analysis, which factor is this?|새 법이 생겨요. PESTEL에서 어느 것일까요?|Legal|Technological|Economic|Social|법이 직접 정하는 것이에요. 환경 때문에 만들었어도요.
b14|A firm’s skilled designers are famous. Where does this go in a SWOT?|뛰어난 디자이너가 있어요. SWOT의 어디일까요?|Strength|Opportunity|Threat|Weakness|회사 안의 좋은 점이에요.
b15|A factory can save money by moving, but 300 local people will lose jobs. What is this an example of?|이전하면 돈을 아끼지만 300명이 일을 잃어요. 이것은?|A conflict between stakeholders|A SMART objective|A price war|A reorder level|주주와 직원이 바라는 것이 달라요.
b15|A firm plants trees in its adverts but still pollutes a river. What might critics call this?|광고에서는 나무를 심고 강은 오염시켜요. 비판하는 사람은 뭐라고 할까요?|Greenwashing|Benchmarking|Just-in-time|Skimming|말만 친환경이에요.
b16|A firm asks customers what they want before it designs a {bag~chair}. What is this approach?|먼저 손님에게 묻고 만들어요. 어떤 방식일까요?|Market orientation|Product orientation|Asset stripping|Autocratic leadership|손님에서 시작해요.
b16|Sales rise by 5%, but the market grows by 20%. What has happened to market share?|매출은 5%, 시장은 20% 커졌어요. 점유율은?|It has fallen|It has risen|It has stayed the same|It is now 25%|시장보다 덜 자랐어요.
b17|A gym wants to know why members leave. Which research is most useful first?|회원이 왜 떠나는지 알려면 먼저?|Interviews with members who have left|Government population data|The number of visits last year|A competitor’s advert|까닭은 깊이 물어야 나와요.
b17|A survey is given only to customers on a Monday morning. What is the problem?|월요일 아침 손님에게만 물었어요. 문제는?|The sample may not represent all customers|The sample is always too large|It is secondary research|It costs nothing|직장인이 빠졌을 수 있어요.
b18|A phone’s sales are falling, so the firm adds new colours and a better camera. What is this?|판매가 줄어 색과 카메라를 바꿨어요. 이것은?|An extension strategy|A penetration price|A reorder level|A liquidity ratio|수명을 늘리는 전략이에요.
b18|A product has a large share of a market that is no longer growing. What does the Boston Matrix suggest?|성장이 멈춘 시장에서 점유율이 커요. 어떻게 하라고 할까요?|Use its cash to support other products|Stop selling it at once|Spend heavily to find new customers|Raise its price without limit|Cash cow예요.
b19|A new {games console~phone} starts at a high price that falls after a year. What is this strategy?|비싸게 시작해 1년 뒤 내려요. 어떤 전략일까요?|Price skimming|Penetration pricing|Cost-plus pricing|Loss leading|기다릴 수 없는 손님에게 먼저 비싸게 팔아요.
b19|A supermarket sells bread below cost. Why might this still be sensible?|빵을 원가보다 싸게 팔아요. 왜 괜찮을까요?|Customers come in and buy other products|It raises the profit on bread|It is required by law|It reduces the number of customers|미끼 상품이에요.
b20|A {cheese maker~candle maker} sells directly from its website. What is a likely disadvantage?|직접 온라인으로만 팔 때의 단점은?|It must handle delivery and customer service itself|It must share its profit with wholesalers|It cannot set its own price|It has no contact with customers|중간 상인이 하던 일을 직접 해요.
b20|An expensive watch is sold only in a few special shops. What is this?|비싼 시계를 몇 곳에서만 팔아요. 이것은?|Exclusive or selective distribution|Intensive distribution|Direct mail|Mass marketing|이미지를 지키려고 적은 곳에서 팔아요.
b21|A new café needs an expensive coffee machine but has little cash. Which source of finance fits best?|현금이 적은데 비싼 기계가 필요해요. 알맞은 방법은?|Leasing|An overdraft for ten years|Selling the café|Retained profit|빌려 쓰면 처음에 큰돈이 안 들어요. 새 가게라 남겨 둔 이익이 없어요.
b21|A firm gets an order at a price below average cost but above variable cost. It has spare capacity. What should it consider?|평균비용보다 낮지만 변동비보다 높은 주문이에요. 여유 설비도 있어요. 어떻게 할까요?|Accepting, because it adds contribution|Refusing, because it is below average cost|Refusing, because contribution is negative|Accepting, because fixed costs will fall|고정비는 어차피 나가요.
b5|Rent rises for a {bakery~gym}. What happens to its break-even point?|임대료가 올랐어요. 손익분기점은?|It rises|It falls|It stays the same|It becomes zero|고정비가 커지면 더 팔아야 해요.
b5|Why may a break-even chart be unreliable for a shop with 500 products?|물건이 500가지인 가게에 손익분기 그래프가 잘 안 맞는 까닭은?|It assumes one product with one constant price|It ignores fixed costs|It cannot show revenue|It uses only past data|하나의 가격만 있다고 봐요.
b22|A firm’s current ratio falls from 1.8 to 0.7. What is the concern?|유동비율이 1.8에서 0.7로 내려갔어요. 걱정은?|It may not be able to pay its short-term debts|Its profit margin must be too high|It has too much cash|It has no long-term loans|1보다 작으면 곧 갚을 돈이 더 많아요.
b22|Gross margin is unchanged but operating margin has fallen. What is the likely reason?|총이익률은 그대로인데 영업이익률이 내려갔어요. 까닭은?|Overheads have risen|The cost of materials has risen|Selling prices have fallen|Sales tax has risen|재료비나 가격이면 총이익률도 변해요.
b6|A profitable builder runs out of cash. How is this possible?|이익이 나는데 현금이 바닥났어요. 어떻게 그럴까요?|Customers pay months after the costs are paid|Profit and cash are the same thing|It has no fixed costs|It has too many cash sales|돈이 들어오는 때가 늦어요.
b6|Which action would improve cash flow this month?|이번 달 현금흐름을 좋게 하는 것은?|Asking customers to pay sooner|Paying suppliers earlier|Buying a new machine with cash|Giving customers longer credit|들어오는 것을 당기고 나가는 것을 늦춰요.
b35|A student writes, “We had four meetings and made slides.” Why is this weak reflection?|“회의를 네 번 하고 슬라이드를 만들었다”가 약한 성찰인 까닭은?|It describes events but does not say what was learned|It uses the first person|It is too short to be read|It mentions other people|한 일만 있고 깨달음이 없어요.
b35|Which sentence shows a plan for the future?|다음 행동이 드러난 문장은?|Next time I will set deadlines in the first meeting.|The group worked hard.|The task was difficult.|We were given two weeks.|구체적으로 무엇을 바꿀지 있어요.
b24|A firm removes two layers of management. What is a likely effect?|관리 단계 둘을 없앴어요. 어떤 영향이 있을까요?|Each manager has a wider span of control|The chain of command becomes longer|Communication becomes slower|There are more promotions|한 사람이 맡는 수가 늘어요.
b24|Shop managers may set their own prices for {fruit~flowers}. What is this?|지점장이 값을 직접 정해요. 이것은?|Decentralisation|Centralisation|Delayering|Outsourcing|결정을 아래로 내려보내요.
b25|Two firms merge. One is formal and the other lets staff decide. What problem is most likely?|격식 있는 회사와 자유로운 회사가 합쳤어요. 어떤 문제가 생기기 쉬울까요?|A clash of cultures|A lower current ratio|A shorter product life cycle|A higher exchange rate|일하는 방식이 달라요.
b25|A firm says “we value honesty”, but staff hide mistakes. What does this show?|정직을 말하지만 실수를 숨겨요. 무엇을 보여 줄까요?|The real culture differs from the stated values|The firm has no culture|The values are measurable|The firm is decentralised|내세우는 것과 속의 믿음이 달라요.
b26|Staff resist a new {computer system~rota} because they do not know how it will affect them. What is the best first step?|어떤 영향이 있을지 몰라 직원이 반대해요. 먼저 할 일은?|Explain the change and listen to concerns|Dismiss the staff who complain|Keep the plan secret until it starts|Introduce it without training|모르는 것이 두려움의 까닭이에요.
b26|A few weeks after a change, staff return to the old way. Which of Lewin’s stages was missed?|몇 주 뒤 옛 방식으로 돌아갔어요. 르윈의 어느 단계가 빠졌을까요?|Refreeze|Unfreeze|Change|Forecast|새 습관으로 굳히지 않았어요.
b4|A firm makes wedding {cakes~dresses} to order. Which method of production suits it?|주문받아 하나씩 만들어요. 알맞은 생산 방식은?|Job production|Flow production|Mass production|Batch production of 10,000|하나하나 달라요.
b4|A factory runs at 98% of capacity all year. What is a possible problem?|1년 내내 98%로 돌려요. 생길 수 있는 문제는?|There is no time for maintenance or new orders|Fixed cost per unit is very high|It has too much spare capacity|Its machines are never used|쉴 틈이 없어 고장이 나면 밀려요.
b27|Every worker checks their own work instead of one inspector at the end. What is this?|끝에서 한 사람이 보는 대신 모두가 자기 일을 확인해요. 이것은?|Quality assurance|Quality control|Cost-plus pricing|Job rotation|만드는 동안 막는 방식이에요.
b27|Parts arrive only hours before they are used. What is the main risk?|쓰기 몇 시간 전에 부품이 와요. 큰 위험은?|A late delivery stops production|Storage costs become too high|Too much cash is tied up in stock|Parts become out of date in the store|JIT는 여유가 없어요.
b28|Sales of {umbrellas~sun cream} are hard to predict. How should the shop change its buffer stock?|판매를 예상하기 어려워요. 안전재고는?|Hold more buffer stock|Hold no buffer stock|Keep stock below zero|Order only once a year|들쭉날쭉하면 여유가 필요해요.
b28|A shop changes to a supplier that delivers in 2 days instead of 10. What happens to its reorder level?|배달이 10일에서 2일로 줄었어요. 재주문점은?|It can be lower|It must be higher|It does not change|It becomes the maximum stock level|기다리는 동안 쓸 양이 줄어요.
b29|A hotel needs 40 extra staff for the summer only. What should it do?|여름에만 40명이 더 필요해요. 어떻게 할까요?|Use temporary contracts|Hire permanent staff|Promote every manager|Increase overtime for one person|끝나면 계약도 끝나요.
b29|Labour turnover is very high in the first month of work. What should the firm look at first?|첫 달에 그만두는 사람이 많아요. 먼저 볼 것은?|Recruitment and induction training|The pension plan|The price of its products|Its distribution channel|뽑는 일과 처음 적응이에요.
b7|A firm raises pay, but staff are still bored. What would Herzberg say?|월급을 올렸는데도 지루해해요. 허즈버그는 뭐라고 할까요?|Pay is a hygiene factor; the job itself must be enriched|Pay is the only motivator|Staff need closer supervision|Boredom is a hygiene factor|월급은 불만을 줄일 뿐이에요.
b7|A worker is paid £2 for each {shirt~basket} made. Which theorist’s ideas does this follow?|하나 만들 때마다 £2를 줘요. 누구의 생각일까요?|Taylor|Mayo|Maslow|Herzberg|일한 만큼 주는 돈이 동기라고 봤어요.
b30|A fire breaks out in a factory. Which leadership style is best at that moment?|공장에 불이 났어요. 그 순간 알맞은 방식은?|Autocratic|Laissez-faire|Democratic|Paternalistic with a long discussion|빨리 한 사람이 정해야 해요.
b30|A team of expert {designers~scientists} is allowed to choose how to work. Which style is this?|전문가들이 일하는 방법을 스스로 정해요. 어떤 방식일까요?|Laissez-faire|Autocratic|Theory X|Bureaucratic|경험이 많을 때 잘 맞아요.
b33|An employee develops a new app inside a large company. What is this person?|큰 회사 안에서 새 앱을 만드는 직원은?|An intrapreneur|A sole trader|A wholesaler|A shareholder|회사 안의 기업가예요.
b33|A firm improves its packing process so that fewer boxes are wasted. What type of innovation is this?|포장 과정을 고쳐 상자를 덜 버려요. 어떤 혁신일까요?|Process innovation|Product innovation|Disruptive pricing|Market development|만드는 방법이 나아졌어요.
b32|A {coffee chain~burger chain} sells a green tea drink only in Japan. What is this approach?|일본에서만 녹차 음료를 팔아요. 어떤 방식일까요?|Adapting the product to the local market|Standardising the product|Dumping|Backward integration|그곳의 입맛에 맞춰요.
b32|A firm wants to enter a country quickly and share the risk with a local partner. Which method fits?|빨리 들어가고 위험을 나누고 싶어요. 알맞은 방법은?|A joint venture|Exporting through a website only|Building its own factory|Organic growth at home|현지 회사와 함께 세워요.
b8|A bakery buys a flour mill. What is this?|빵집이 밀가루 공장을 샀어요. 이것은?|Backward vertical integration|Forward vertical integration|Horizontal integration|Conglomerate integration|재료를 대 주는 쪽으로 갔어요.
b8|A firm sells a completely new product to completely new customers. Which Ansoff strategy is this, and what is the risk?|새 물건을 새 손님에게 팔아요. 앤소프의 어떤 전략이고 위험은?|Diversification, with the highest risk|Market penetration, with the lowest risk|Product development, with no risk|Market development, with the lowest risk|아는 것이 하나도 없어요.
b34|A 12-mark question asks, “Recommend which option the firm should choose.” What must the answer include?|“어느 쪽을 고를지 추천하라”라는 문제의 답에 꼭 있어야 할 것은?|A clear choice supported by evidence from the case|Only the advantages of both options|A definition of each option only|A new option that is not in the case|하나를 골라 까닭을 대야 해요.
b34|An answer says, “Profit may rise.” How can it earn application marks?|“이익이 늘 수 있다”라는 답이 적용 점수를 받으려면?|Use the firm’s own figures or facts|Write it again in different words|Add a definition of profit|Make the sentence longer|그 회사의 숫자나 사실을 넣어요.
`;

;
/* IEN_SAFE58_V1: 새 문제 유형. 숫자와 상황이 매번 바뀐다.
   lw_ 틀린 줄 찾기, rv_ 거꾸로 묻기, gq_ 그래프 읽기, ck_ 세 학생의 답 검산하기. 이름을 바꾸거나 지우지 않는다(틀린 문제 기록이 이 이름으로 남는다).
   문장 판단(sT, sF, sP, sR)이 없던 단원에는 BANK를 채우고, 상황 문제(ca_)는 cases55.js에 있다 */
{
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pk = a => a[R(0, a.length - 1)], nz = (a, b) => { let x; do x = R(a, b); while (!x); return x; }, F = (a, b) => `<span class="fr"><i>${a}</i><i>${b}</i></span>`, S = x => `<sup>${String(x).replace('-', '−')}</sup>`, r = (x, d = 2) => +(+x).toFixed(d), n = (x, d = 2) => String(r(x, d)).replace('-', '−'), g = x => x.toLocaleString('en-GB');
const sg = (a, v = '') => a === 0 ? '' : (a < 0 ? ' − ' : ' + ') + (v && Math.abs(a) === 1 ? '' : Math.abs(a)) + v, co = (a, v) => a === 1 ? v : a === -1 ? '−' + v : n(a) + v, sq = (b, c) => `x²${sg(b, 'x')}${sg(c)}`;
let J = s => s; const gb = v => (v < 0 ? '−' : '') + '£' + Math.abs(r(v)).toLocaleString('en-GB');
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const X = (q, ko, C, W) => { const [i, L, how] = pk(W), l = C.slice(0, i - 1).concat(L); return { q: `${q}<ol class="lines">${l.map(x => `<li>${x}</li>`).join('')}</ol>Which line has the first mistake?`, ko: `${ko} 처음으로 틀린 줄은 어디일까요?`, opts: l.map((_, k) => ({ t: `Line ${k + 1}`, r: k === i - 1 })), how: `${i}번째 줄이 틀렸어요. ${how}` }; };
const add = (id, k, f, hard) => { const u = UNITS.find(x => x.id === id); if (!u) { console.error('newq55', id); return; } if (GEN[k]) { console.error('newq55 dup', k); return; } GEN[k] = () => { const o = f(); o.how = J(o.how); o.ko = J(o.ko); return o; }; u.gen = (u.gen || []).concat(k); if (hard && u.sem) u.hard = (u.hard || []).concat(k); };

/* ── 1. 틀린 줄 찾기 ── */
const LW = {
f1() { const a = R(5, 20), b = R(2, 6), c = R(2, 6); return X(`Work out ${a} − ${b} × (−${c}).`, '계산하는 풀이예요.', [`${b} × (−${c}) = −${b * c}`, `${a} − (−${b * c})`, `= ${a} + ${b * c}`, `= ${a + b * c}`], [[1, [`${a} − ${b} = ${n(a - b)}`, `${n(a - b)} × (−${c})`, `= ${n(-(a - b) * c)}`], '곱하기를 빼기보다 먼저 해요.'], [3, [`= ${a} − ${b * c}`, `= ${n(a - b * c)}`], '음수를 빼면 더하기가 돼요.']]); },
f2() { const [a, b, c, d] = pk([[1, 2, 1, 3], [2, 3, 1, 4], [1, 4, 2, 5], [3, 5, 1, 2], [2, 5, 1, 3], [3, 4, 2, 7]]); return X(`Work out ${F(a, b)} + ${F(c, d)}.`, '분수를 더하는 풀이예요.', [`The common denominator is ${b * d}.`, `= ${F(a * d, b * d)} + ${F(c * b, b * d)}`, `= ${F(a * d + c * b, b * d)}`], [[2, [`= ${F(a, b * d)} + ${F(c, b * d)}`, `= ${F(a + c, b * d)}`], '분모에 곱한 수를 분자에도 곱해야 해요.'], [3, [`= ${F(a * d + c * b, 2 * b * d)}`], '분모는 더하지 않아요. 조각의 크기는 그대로예요.']]); },
f3() { const o = R(6, 20) * 20, p = pk([10, 20, 25]), w = o * (1 + p / 100); return X(`After a ${p}% rise, a price is £${n(w)}. Find the price before the rise.`, '오르기 전의 값을 찾는 풀이예요.', [`new price = old price × ${n(1 + p / 100)}`, `old price = ${n(w)} ÷ ${n(1 + p / 100)}`, `= £${o}`], [[2, [`old price = ${n(w)} × ${n(1 - p / 100)}`, `= £${n(w * (1 - p / 100))}`], `${p}%는 처음 값의 ${p}%예요. 나중 값에서 ${p}%를 빼면 안 돼요.`], [1, [`new price = old price + ${p}`, `old price = ${n(w)} − ${p}`, `= £${n(w - p)}`], `%는 더하는 수가 아니라 비율이에요.`]]); },
f4() { const a = R(3, 6), b = R(2, 5), c = R(2, 4); return X(`Simplify (x${S(a)} × x${S(b)}) ÷ x${S(c)}.`, '지수를 정리하는 풀이예요.', [`x${S(a)} × x${S(b)} = x${S(a + b)}`, `x${S(a + b)} ÷ x${S(c)} = x${S(`${a + b} − ${c}`)}`, `= x${S(a + b - c)}`], [[1, [`x${S(a)} × x${S(b)} = x${S(a * b)}`, `x${S(a * b)} ÷ x${S(c)} = x${S(`${a * b} − ${c}`)}`, `= x${S(a * b - c)}`], '곱할 때는 지수를 더해요. 곱하는 것은 (xᵃ)ᵇ일 때예요.'], [2, [`x${S(a + b)} ÷ x${S(c)} = x${S(`${a + b} + ${c}`)}`, `= x${S(a + b + c)}`], '나눌 때는 지수를 빼요.']]); },
f5() { const a = R(3, 9), b = R(2, 5), c = R(2, 6), d = R(1, 7); return X(`Simplify ${a}x − ${b}(${c}x − ${d}).`, '괄호를 풀고 정리하는 풀이예요.', [`−${b} × ${c}x = −${b * c}x and −${b} × (−${d}) = +${b * d}`, `${a}x − ${b * c}x + ${b * d}`, `= ${n(a - b * c) === '0' ? '' : co(a - b * c, 'x') + ' + '}${b * d}`], [[1, [`−${b} × ${c}x = −${b * c}x and −${b} × (−${d}) = −${b * d}`, `${a}x − ${b * c}x − ${b * d}`], '음수 × 음수는 양수라서 + 가 돼요.'], [3, [`= ${n(a + b * c)}x + ${b * d}`], `${a}x에서 ${b * c}x를 빼야 해요.`]]); },
f6() { const a = R(2, 9); return X(`Expand (x − ${a})².`, '괄호의 제곱을 푸는 풀이예요.', [`(x − ${a})² = (x − ${a})(x − ${a})`, `= x² − ${a}x − ${a}x + ${a * a}`, `= x² − ${2 * a}x + ${a * a}`], [[2, [`= x² + ${a * a}`, `= x² + ${a * a} (nothing more to do)`], `가운데의 −${a}x 두 개가 빠졌어요.`], [2, [`= x² − ${a}x − ${a}x − ${a * a}`, `= x² − ${2 * a}x − ${a * a}`], `(−${a}) × (−${a})는 +${a * a}이에요.`]]); },
f7() { const a = R(3, 8), x = R(2, 9), b = R(2, 15), c = R(1, a - 1), d = (a - c) * x - b; return X(`Solve ${a}x − ${b} = ${co(c, 'x')}${sg(d)}.`, '방정식을 푸는 풀이예요.', [`${a}x − ${co(c, 'x')} = ${n(d)} + ${b}`, `${co(a - c, 'x')} = ${d + b}`, `x = ${d + b} ÷ ${a - c}`, `x = ${x}`], [[1, [`${a}x − ${co(c, 'x')} = ${n(d)} − ${b}`, `${co(a - c, 'x')} = ${n(d - b)}`, `x = ${n((d - b) / (a - c))}`], `−${b}를 없애려면 양쪽에 ${b}를 더해요.`], [1, [`${a}x + ${co(c, 'x')} = ${n(d)} + ${b}`, `${a + c}x = ${d + b}`, `x = ${n((d + b) / (a + c))}`], `${co(c, 'x')}를 없애려면 양쪽에서 빼요.`]]); },
f9() { const x1 = R(-4, 1), y1 = R(-5, 5), m = nz(-4, 4), d = R(2, 4), x2 = x1 + d, y2 = y1 + m * d, p = v => v < 0 ? `(${n(v)})` : v; return X(`Find the line through (${n(x1)}, ${n(y1)}) and (${n(x2)}, ${n(y2)}).`, '두 점을 지나는 직선을 찾는 풀이예요.', [`m = ${F(`${n(y2)} − ${p(y1)}`, `${n(x2)} − ${p(x1)}`)} = ${F(n(y2 - y1), d)} = ${n(m)}`, `y = ${co(m, 'x')} + c`, `${n(y1)} = ${n(m)} × ${p(x1)} + c, so c = ${n(y1 - m * x1)}`, `y = ${co(m, 'x')}${sg(y1 - m * x1)}`], [[1, [`m = ${F(`${n(x2)} − ${p(x1)}`, `${n(y2)} − ${p(y1)}`)} = ${F(d, n(y2 - y1))}`, `y = mx + c with this value of m`, `Put in (${n(x1)}, ${n(y1)}) to find c.`], '기울기는 y의 차이를 위에 써요.'].concat([])].concat(x1 * m ? [[3, [`${n(y1)} = ${n(m)} × ${p(x1)} + c, so c = ${n(y1 + m * x1)}`, `y = ${co(m, 'x')}${sg(y1 + m * x1)}`], `c를 혼자 두려면 ${n(m * x1)}을 빼야 해요.`]] : [])); },
f10() { const p = R(1, 7), q = R(1, 7); return X(`Solve x² + ${p + q}x + ${p * q} = 0.`, '인수분해로 푸는 풀이예요.', [`Two numbers with product ${p * q} and sum ${p + q}: ${p} and ${q}`, `(x + ${p})(x + ${q}) = 0`, p === q ? `x = −${p} (a repeated root)` : `x = −${p} or x = −${q}`], [[3, [p === q ? `x = ${p}` : `x = ${p} or x = ${q}`], '괄호를 0으로 만드는 값이라 부호가 반대예요.'], [2, [`(x − ${p})(x − ${q}) = 0`, `x = ${p} or x = ${q}`], `가운데 항이 +${p + q}x라서 둘 다 +예요.`]]); },
f11() { const [a, b, c] = pk([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]), k = R(1, 3); return X(`The hypotenuse is ${c * k} cm and one side is ${a * k} cm. Find the other side.`, '나머지 한 변을 구하는 풀이예요.', [`${a * k}² + x² = ${c * k}²`, `x² = ${c * c * k * k} − ${a * a * k * k}`, `x² = ${b * b * k * k}`, `x = ${b * k} cm`], [[1, [`x² = ${a * k}² + ${c * k}²`, `x² = ${(a * a + c * c) * k * k}`, `x = ${n(Math.sqrt(a * a + c * c) * k)} cm`], '빗변이 가장 길어요. 아는 것이 빗변이면 빼야 해요.'], [4, [`x = ${n(b * b * k * k / 2, 1)} cm`], '제곱을 없애려면 반으로 나누지 말고 제곱근을 구해요.']]); },
f12() { const a = R(3, 6), x = R(50, 70), b = R(2, 5), y = x + R(5, 20); return X(`${a} boys have a mean mark of ${x} and ${b} girls have a mean mark of ${y}. Find the mean of everyone.`, '두 모둠의 평균을 합치는 풀이예요.', [`Boys’ total: ${a} × ${x} = ${a * x}`, `Girls’ total: ${b} × ${y} = ${b * y}`, `Everyone: ${a * x + b * y} ÷ ${a + b}`, `= ${n((a * x + b * y) / (a + b), 1)}`], a === b ? [[3, [`Everyone: ${a * x + b * y} ÷ 2`, `= ${n((a * x + b * y) / 2, 1)}`], '모둠의 수 2가 아니라 모든 사람의 수로 나눠요.']] : [[3, [`Everyone: (${x} + ${y}) ÷ 2`, `= ${n((x + y) / 2, 1)}`], '사람 수가 달라서 두 평균의 가운데가 아니에요. 전체 합을 전체 사람 수로 나눠요.'], [3, [`Everyone: ${a * x + b * y} ÷ 2`, `= ${n((a * x + b * y) / 2, 1)}`], '모둠의 수 2가 아니라 모든 사람의 수로 나눠요.']]); },
m1() { const a = R(2, 5), b = nz(-9, 9), c = -R(1, 6), D = b * b - 4 * a * c; return X(`Solve ${a}x²${sg(b, 'x')}${sg(c)} = 0.`, '근의 공식을 쓰는 풀이예요.', [`a = ${a}, b = ${n(b)}, c = ${n(c)}`, `b² − 4ac = ${b * b} − (${n(4 * a * c)})`, `= ${D}`, `x = ${F(`${n(-b)} ± √${D}`, 2 * a)}`], [[3, [`= ${n(b * b + 4 * a * c)}`, `x uses √(${n(b * b + 4 * a * c)})`], 'c가 음수라 4ac를 빼면 더하기가 돼요.'], [4, [`x = ${n(-b)} ± ${F(`√${D}`, 2 * a)}`], `−b까지 모두 ${2 * a}로 나눠요.`], [4, [`x = ${F(`${n(-b)} ± √${D}`, a)}`], `분모는 a가 아니라 2a = ${2 * a}예요.`]]); },
m2() { const a = R(2, 6), x = R(1, 7), b = R(1, 12), c = b - a * x; return X(`Solve ${b} − ${a}x < ${n(c)}.`, '부등식을 푸는 풀이예요.', [`−${a}x < ${n(c)} − ${b}`, `−${a}x < ${n(c - b)}`, `x > ${x}`], [[3, [`x < ${x}`], '음수로 나누면 부등호의 방향이 바뀌어요.'], [1, [`−${a}x < ${n(c)} + ${b}`, `−${a}x < ${n(c + b)}`, `x > ${n(-(c + b) / a)}`], `${b}를 없애려면 양쪽에서 빼요.`]]); },
m3() { const a = pk([2, 3, 5, 7]), N = R(20, 400), k = R(1, 5); return X(`Solve ${a}${S(`x + ${k}`)} = ${N}.`, '로그로 푸는 풀이예요.', [`(x + ${k}) ln ${a} = ln ${N}`, `x + ${k} = ${F(`ln ${N}`, `ln ${a}`)}`, `x + ${k} = ${n(Math.log(N) / Math.log(a), 3)}`, `x = ${n(Math.log(N) / Math.log(a) - k, 3)}`], [[1, [`x ln ${a} + ${k} = ln ${N}`, `x = ${F(`ln ${N} − ${k}`, `ln ${a}`)}`, `x = ${n((Math.log(N) - k) / Math.log(a), 3)}`], `지수 전체 (x + ${k})가 앞으로 내려와요.`], [3, [`x + ${k} = ln ${n(N / a, 2)}`, `x = ${n(Math.log(N / a) - k, 3)}`], '로그끼리 나눈 것은 안의 수를 나눈 것과 달라요.']]); },
m4() { const a = nz(-4, 4), b = nz(-4, 4), c = nz(-5, 5), d = R(-6, 6), v = a ** 3 + b * a * a + c * a + d, f = `x³${sg(b, 'x²')}${sg(c, 'x')}${sg(d)}`; return X(`Find the remainder when ${f} is divided by x${sg(-a)}.`, '나머지정리를 쓰는 풀이예요.', [`x${sg(-a)} = 0 when x = ${n(a)}`, `f(${n(a)}) = (${n(a)})³${sg(b)} × (${n(a)})²${sg(c)} × (${n(a)})${sg(d)}`, `= ${n(a ** 3)}${sg(b * a * a)}${sg(c * a)}${sg(d)}`, `= ${n(v)}`], [[1, [`Use x = ${n(-a)}`, `f(${n(-a)}) = ${n(-(a ** 3))}${sg(b * a * a)}${sg(-c * a)}${sg(d)}`, `= ${n(-(a ** 3) + b * a * a - c * a + d)}`], `괄호가 0이 되는 값은 ${n(a)}이에요.`], [3, [`= ${n(a ** 3)}${sg(-b * a * a)}${sg(c * a)}${sg(d)}`, `= ${n(a ** 3 - b * a * a + c * a + d)}`], `(${n(a)})²은 ${a * a}이라서 둘째 항의 부호는 그대로예요.`]]); },
m18() { const a = R(1, 4), b = a + R(1, 4), A = R(1, 6), B = R(1, 6); return X(`${F(`${A + B}x + ${A * b + B * a}`, `(x + ${a})(x + ${b})`)} = ${F('A', `x + ${a}`)} + ${F('B', `x + ${b}`)}. Find A.`, '부분분수로 나누는 풀이예요.', [`${A + B}x + ${A * b + B * a} = A(x + ${b}) + B(x + ${a})`, `Put x = −${a}: ${n(-(A + B) * a + A * b + B * a)} = A(${b - a})`, `A = ${A}`], [[1, [`${A + B}x + ${A * b + B * a} = A(x + ${a}) + B(x + ${b})`, `Put x = −${b}: ${n(-(A + B) * b + A * b + B * a)} = A(${a - b})`, `A = ${n((-(A + B) * b + A * b + B * a) / (a - b))}`], `A에는 상대의 분모 (x + ${b})가 곱해져요.`], [2, [`Put x = ${a}: ${(A + B) * a + A * b + B * a} = A(${a + b})`, `A = ${n(((A + B) * a + A * b + B * a) / (a + b), 2)}`], `B를 지우려면 x = −${a}를 넣어야 해요.`]]); },
m13() { const a = nz(-5, 5), b = nz(-5, 5), q = R(2, 7), c = a * a + b * b - q * q; return X(`Find the centre and radius of x² + y²${sg(-2 * a, 'x')}${sg(-2 * b, 'y')}${sg(c)} = 0.`, '원의 중심과 반지름을 찾는 풀이예요.', [`(x${sg(-a)})² − ${a * a} + (y${sg(-b)})² − ${b * b}${sg(c)} = 0`, `(x${sg(-a)})² + (y${sg(-b)})² = ${q * q}`, `centre (${n(a)}, ${n(b)})`, `radius ${q}`], [[3, [`centre (${n(-a)}, ${n(-b)})`, `radius ${q}`], '괄호 안의 부호와 반대로 읽어요.'], [4, [`radius ${q * q}`], `오른쪽은 r²이에요. r = √${q * q} = ${q}이에요.`]]); },
m5() { const a = R(2, 6), b = nz(-8, 8), c = R(2, 5); return X(`f(x) = ${a}x${sg(b)} and g(x) = x² + ${c}. Find fg(x).`, '합성함수를 구하는 풀이예요.', [`fg(x) = f(g(x)) = f(x² + ${c})`, `= ${a}(x² + ${c})${sg(b)}`, `= ${a}x²${sg(a * c + b)}`], [[1, [`fg(x) = g(f(x)) = g(${a}x${sg(b)})`, `= (${a}x${sg(b)})² + ${c}`, `= ${a * a}x²${sg(2 * a * b, 'x')}${sg(b * b + c)}`], '오른쪽의 g부터 해요. 이것은 gf(x)예요.'], [3, [`= ${a}x²${sg(c + b)}`], `${a}를 괄호 안의 ${c}에도 곱해요.`]]); },
m9() { const a = R(5, 12), b = R(5, 12), C = pk([40, 50, 65, 70, 110, 125]), co1 = Math.cos(C * Math.PI / 180), z = a * a + b * b - 2 * a * b * co1; return X(`In a triangle, a = ${a} cm, b = ${b} cm and C = ${C}°. Find c.`, '코사인법칙을 쓰는 풀이예요.', [`c² = ${a}² + ${b}² − 2 × ${a} × ${b} × cos ${C}°`, `c² = ${a * a + b * b} − ${2 * a * b} × (${n(co1, 4)})`, `c² = ${n(z, 2)}`, `c = ${n(Math.sqrt(z), 2)} cm`], [[3, [`c² = ${n((a * a + b * b - 2 * a * b) * co1, 2)}`, `c = √(${n((a * a + b * b - 2 * a * b) * co1, 2)})`], '빼기보다 곱하기를 먼저 해요.'], [4, [`c = ${n(z, 2)} cm`], '마지막에 제곱근을 빼먹었어요.'], [1, [`c² = ${a}² + ${b}² + 2 × ${a} × ${b} × cos ${C}°`, `c² = ${a * a + b * b} + ${2 * a * b} × (${n(co1, 4)})`, `c = ${n(Math.sqrt(a * a + b * b + 2 * a * b * co1), 2)} cm`], '마지막 항은 빼요.']]); },
m14() { const k = pk([30, 45, 60]), v = { 30: '½', 45: F('1', '√2'), 60: F('√3', 2) }[k]; return X(`Solve sin x = ${v} for 0° ≤ x ≤ 360°.`, '삼각방정식을 푸는 풀이예요.', [`sin is positive in the first and second quadrants.`, `x = ${k}°`, `The other solution is 180° − ${k}° = ${180 - k}°`, `x = ${k}° or ${180 - k}°`], [[3, [`The other solution is 360° − ${k}° = ${360 - k}°`, `x = ${k}° or ${360 - k}°`], `360° − x는 cos의 짝이에요. sin은 180° − x를 써요.`], [3, [`The other solution is 180° + ${k}° = ${180 + k}°`, `x = ${k}° or ${180 + k}°`], `180° + x는 tan의 짝이고, 거기서는 sin이 음수예요.`]]); },
m6() { const f = [R(2, 6), R(3, 9), R(2, 6)], x = [R(1, 3), R(4, 6), R(7, 9)], N = f[0] + f[1] + f[2], T = f[0] * x[0] + f[1] * x[1] + f[2] * x[2]; return X(`The values ${x.join(', ')} have frequencies ${f.join(', ')}. Find the mean.`, '도수가 있는 평균을 구하는 풀이예요.', [`Σfx = ${f.map((q, i) => `${q} × ${x[i]}`).join(' + ')}`, `Σfx = ${T}`, `Σf = ${N}`, `mean = ${T} ÷ ${N} = ${n(T / N)}`], [[3, [`n = 3`, `mean = ${T} ÷ 3 = ${n(T / 3)}`], '종류의 수 3이 아니라 모든 개수로 나눠요.'], [1, [`Σx = ${x.join(' + ')}`, `Σx = ${x[0] + x[1] + x[2]}`, `mean = ${x[0] + x[1] + x[2]} ÷ 3 = ${n((x[0] + x[1] + x[2]) / 3)}`], '몇 번씩 나왔는지를 곱해야 해요.']]); },
m7() { const a = R(3, 7), b = R(2, 6), N = a + b; return X(`A bag has ${a} red and ${b} blue balls. Two are taken without putting the first back. Find P(both red).`, '되돌려 넣지 않고 두 번 뽑는 풀이예요.', [`P(first red) = ${F(a, N)}`, `P(second red after a red) = ${F(a - 1, N - 1)}`, `P(both red) = ${F(a, N)} × ${F(a - 1, N - 1)}`, `= ${F(a * (a - 1), N * (N - 1))}`], [[2, [`P(second red after a red) = ${F(a, N)}`, `P(both red) = ${F(a, N)} × ${F(a, N)}`, `= ${F(a * a, N * N)}`], '첫 공을 되돌려 넣지 않아서 빨간 공도 전체도 하나 줄어요.'], [3, [`P(both red) = ${F(a, N)} + ${F(a - 1, N - 1)}`, `= ${n(a / N + (a - 1) / (N - 1), 3)}`], '둘 다(and)이면 곱해요.']]); },
m10() { const a = R(2, 6), p = R(3, 5), b = R(2, 9); return X(`Differentiate y = ${a}x${S(p)} − ${F(b, 'x')}.`, '미분하는 풀이예요.', [`y = ${a}x${S(p)} − ${b}x${S(-1)}`, `${F('dy', 'dx')} = ${a * p}x${S(p - 1)} + ${b}x${S(-2)}`, `= ${a * p}x${S(p - 1)} + ${F(b, 'x²')}`], [[2, [`${F('dy', 'dx')} = ${a * p}x${S(p - 1)} − ${b}x${S(-2)}`, `= ${a * p}x${S(p - 1)} − ${F(b, 'x²')}`], `−${b} × (−1) = +${b}예요.`], [2, [`${F('dy', 'dx')} = ${a * p}x${S(p - 1)} + ${b}x${S(0)}`, `= ${a * p}x${S(p - 1)} + ${b}`], '−1에서 1을 더 빼면 0이 아니라 −2예요.']]); },
m16() { const b = nz(-5, 5), c = R(-6, 6), x = nz(-4, 4), m = 2 * x + b, y = x * x + b * x + c; if (!m) return LW.m16(); return X(`Find the tangent to y = ${sq(b, c)} at x = ${n(x)}.`, '접선의 식을 구하는 풀이예요.', [`At x = ${n(x)}, y = ${n(y)}`, `${F('dy', 'dx')} = 2x${sg(b)}, so the gradient is ${n(m)}`, `y${sg(-y)} = ${co(m, `(x${sg(-x)})`)}`, `y = ${co(m, 'x')}${sg(y - m * x)}`], [[2, [`${F('dy', 'dx')} = 2x${sg(b)}, so the gradient is ${F(-1, n(m))}`, `This gives the line with gradient ${F(-1, n(m))} through (${n(x)}, ${n(y)}).`, 'Rearrange to find y.'], '이것은 법선의 기울기예요. 접선은 미분한 값을 그대로 써요.'], [4, [`y = ${co(m, 'x')}${sg(y + m * x)}`], `y = ${n(y)} − ${n(m * x)}을 계산해야 해요.`]]); },
m11() { const a = R(2, 6), x = R(2, 6); return X(`Find the maximum value of y = ${2 * a * x}x − ${a}x².`, '가장 큰 값을 찾는 풀이예요.', [`${F('dy', 'dx')} = ${2 * a * x} − ${2 * a}x`, `${2 * a * x} − ${2 * a}x = 0, so x = ${x}`, `${F('d²y', 'dx²')} = −${2 * a} < 0, so this is a maximum.`, `The maximum value is ${a * x * x}.`], [[3, [`${F('d²y', 'dx²')} = −${2 * a} < 0, so this is a minimum.`, `The minimum value is ${a * x * x}.`], '둘째 도함수가 음수이면 최댓값이에요.'], [4, [`The maximum value is ${x}.`], `${x}는 x의 값이에요. 물은 것은 그때의 y예요.`]]); },
m12() { const a = R(1, 4), b = R(1, 6), L = R(1, 3), U = L + R(1, 3), v = t => a * t ** 3 + b * t; return X(`Work out ${'∫'} (${3 * a}x² + ${b}) dx from ${L} to ${U}.`, '정적분을 구하는 풀이예요.', [`The integral is [${co(a, 'x³')} + ${co(b, 'x')}]`, `At ${U}: ${v(U)}`, `At ${L}: ${v(L)}`, `${v(U)} − ${v(L)} = ${v(U) - v(L)}`], [[1, [`The integral is [${6 * a}x]`, `At ${U}: ${6 * a * U}`, `At ${L}: ${6 * a * L}`, `${6 * a * U} − ${6 * a * L} = ${6 * a * (U - L)}`], '이것은 미분이에요. 적분은 지수를 하나 늘려요.'], [4, [`${v(U)} + ${v(L)} = ${v(U) + v(L)}`], '위 끝의 값에서 아래 끝의 값을 빼요.']]); },
m19() { const u = R(2, 9), a = R(1, 4), t = R(2, 6); return X(`A particle has v = ${6 * a}t + ${u} and s = 0 when t = 0. Find s when t = ${t}.`, '속도에서 위치를 구하는 풀이예요.', [`s = ∫ v dt`, `s = ${3 * a}t² + ${u}t + c`, `s = 0 when t = 0, so c = 0`, `s = ${3 * a * t * t + u * t}`], [[1, [`s = ${F('dv', 'dt')}`, `s = ${6 * a}`, `s = ${6 * a} at every time`], '미분하면 가속도예요. 위치는 적분해야 나와요.'], [2, [`s = ${6 * a}t² + ${u}t + c`, `s = 0 when t = 0, so c = 0`, `s = ${6 * a * t * t + u * t}`], `t를 적분하면 t²을 2로 나눠요. ${6 * a} ÷ 2 = ${3 * a}이에요.`]]); },
m17() { const k = R(2, 6); return X(`Find the area between y = x² and y = ${k}x.`, '두 그래프 사이의 넓이를 구하는 풀이예요.', [`x² = ${k}x gives x = 0 or x = ${k}`, `Area = ∫ (${k}x − x²) dx from 0 to ${k}`, `= [${F(`${k}x²`, 2)} − ${F('x³', 3)}]`, `= ${n(k ** 3 / 2)} − ${n(k ** 3 / 3)} = ${n(k ** 3 / 6)}`], [[1, [`x² = ${k}x gives x = ${k} only`, `Area = ∫ (${k}x − x²) dx, but the lower limit is missing`, 'The area cannot be found.'], 'x로 나누면 x = 0인 답이 사라져요.'], [2, [`Area = ∫ (x² − ${k}x) dx from 0 to ${k}`, `= [${F('x³', 3)} − ${F(`${k}x²`, 2)}]`, `= ${n(-(k ** 3) / 6)}`], `0과 ${k} 사이에서는 직선이 위에 있어요. 위에서 아래를 빼요.`]]); },
n1() { const a = R(2, 6), b = nz(-7, 7), p = R(3, 6); return X(`Differentiate y = (${a}x${sg(b)})${S(p)}.`, '합성함수를 미분하는 풀이예요.', [`Let u = ${a}x${sg(b)}, so y = u${S(p)}`, `${F('dy', 'du')} = ${p}u${S(p - 1)} and ${F('du', 'dx')} = ${a}`, `${F('dy', 'dx')} = ${a * p}(${a}x${sg(b)})${S(p - 1)}`], [[3, [`${F('dy', 'dx')} = ${p}(${a}x${sg(b)})${S(p - 1)}`], `안쪽의 미분 ${a}를 곱하지 않았어요.`], [2, [`${F('dy', 'du')} = ${p}u${S(p)} and ${F('du', 'dx')} = ${a}`, `${F('dy', 'dx')} = ${a * p}(${a}x${sg(b)})${S(p)}`], '미분하면 지수가 하나 줄어요.']]); },
n7() { const s = pk([1, 2, 5]), t = pk([90, 95, 98]), f = pk([2, 5, 10]), P = s * t / 1e4 + (100 - s) * f / 1e4; return X(`${s}% of people have an illness. A test is positive for ${t}% of ill people and ${f}% of healthy people. Find P(ill | positive).`, '양성일 때 병이 있을 확률을 구하는 풀이예요.', [`P(ill and positive) = ${s / 100} × ${t / 100} = ${n(s * t / 1e4, 4)}`, `P(healthy and positive) = ${n(1 - s / 100)} × ${f / 100} = ${n((100 - s) * f / 1e4, 4)}`, `P(positive) = ${n(P, 4)}`, `P(ill | positive) = ${n(s * t / 1e4, 4)} ÷ ${n(P, 4)} = ${n(s * t / 1e4 / P, 3)}`], [[4, [`P(ill | positive) = ${t / 100}`], `${t}%는 P(positive | ill)이에요. 조건과 결과가 바뀌었어요.`], [3, [`P(positive) = ${n(s * t / 1e4, 4)}`, `P(ill | positive) = ${n(s * t / 1e4, 4)} ÷ ${n(s * t / 1e4, 4)} = 1`], '건강한데 양성인 사람도 더해야 해요.']]); },
n2() { const a = R(2, 6), b = R(2, 5); return X(`Differentiate y = ${a} sin ${b}x + ln(${b}x).`, '삼각함수와 로그를 미분하는 풀이예요.', [`${F('d', 'dx')}(${a} sin ${b}x) = ${a * b} cos ${b}x`, `${F('d', 'dx')}(ln ${b}x) = ${F(1, 'x')}`, `${F('dy', 'dx')} = ${a * b} cos ${b}x + ${F(1, 'x')}`], [[1, [`${F('d', 'dx')}(${a} sin ${b}x) = −${a * b} cos ${b}x`, `${F('d', 'dx')}(ln ${b}x) = ${F(1, 'x')}`, `${F('dy', 'dx')} = −${a * b} cos ${b}x + ${F(1, 'x')}`], 'sin을 미분하면 +cos예요. 음수가 되는 것은 cos을 미분할 때예요.'], [2, [`${F('d', 'dx')}(ln ${b}x) = ${F(1, `${b}x`)}`, `${F('dy', 'dx')} = ${a * b} cos ${b}x + ${F(1, `${b}x`)}`], `안의 미분 ${b}를 곱하면 ${b}가 지워져 1/x가 돼요.`]]); },
n8() { const N = R(5, 9), p = pk([.2, .3, .4, .6]), k = R(1, 3), c = [1, N, N * (N - 1) / 2, N * (N - 1) * (N - 2) / 6][k]; return X(`X ~ B(${N}, ${p}). Find P(X = ${k}).`, '이항분포의 확률을 구하는 풀이예요.', [`P(X = ${k}) = ${S(N)}C<sub>${k}</sub> × ${p}${S(k)} × ${n(1 - p)}${S(N - k)}`, `${S(N)}C<sub>${k}</sub> = ${c}`, `= ${c} × ${n(p ** k, 4)} × ${n((1 - p) ** (N - k), 5)}`, `= ${n(c * p ** k * (1 - p) ** (N - k), 4)}`], [[1, [`P(X = ${k}) = ${p}${S(k)} × ${n(1 - p)}${S(N - k)}`, `= ${n(p ** k, 4)} × ${n((1 - p) ** (N - k), 5)}`, `= ${n(p ** k * (1 - p) ** (N - k), 4)}`], `성공하는 자리를 고르는 ${c}가지를 곱해야 해요.`], [1, [`P(X = ${k}) = ${S(N)}C<sub>${k}</sub> × ${p}${S(k)} × ${n(1 - p)}${S(N)}`, `${S(N)}C<sub>${k}</sub> = ${c}`, `= ${n(c * p ** k * (1 - p) ** N, 4)}`], `실패는 ${N} − ${k} = ${N - k}번이에요.`]]); },
n3() { const a = R(2, 5), b = R(1, 9), p = R(2, 4); return X(`Find ∫ (${a}x + ${b})${S(p)} dx.`, '치환해서 적분하는 풀이예요.', [`u = ${a}x + ${b}, du = ${a} dx`, `dx = ${F('du', a)}`, `${F(1, a)} ∫ u${S(p)} du = ${F(`u${S(p + 1)}`, a * (p + 1))} + C`, `= ${F(`(${a}x + ${b})${S(p + 1)}`, a * (p + 1))} + C`], [[2, [`dx = ${a} du`, `${a} ∫ u${S(p)} du = ${F(`${a}u${S(p + 1)}`, p + 1)} + C`, `= ${F(`${a}(${a}x + ${b})${S(p + 1)}`, p + 1)} + C`], `du = ${a} dx이면 dx는 du를 ${a}로 나눈 것이에요.`], [4, [`= ${F(`x${S(p + 1)}`, a * (p + 1))} + C`], `u를 x가 아니라 (${a}x + ${b})로 되돌려요.`]]); },
n9() { const m = R(50, 70), s = pk([4, 5, 8]), z = pk([.5, 1, 1.5, 2]), p = { .5: .6915, 1: .8413, 1.5: .9332, 2: .9772 }[z]; return X(`X ~ N(${m}, ${s}²). Find P(X > ${n(m + z * s)}). Φ(${z}) = ${p}.`, '정규분포에서 오른쪽 넓이를 구하는 풀이예요.', [`z = ${F(`${n(m + z * s)} − ${m}`, s)} = ${z}`, `P(Z < ${z}) = ${p}`, `P(Z > ${z}) = 1 − ${p}`, `= ${n(1 - p, 4)}`], [[1, [`z = ${F(`${n(m + z * s)} − ${m}`, s * s)} = ${n(z / s, 3)}`, `Look up Φ(${n(z / s, 3)})`, 'Take this value away from 1.'], `σ² = ${s * s}이 아니라 σ = ${s}로 나눠요.`], [3, [`P(Z > ${z}) = ${p}`, `The answer is ${p}.`], '표의 값은 왼쪽 넓이예요. 오른쪽은 1에서 빼요.']]); },
n4() { const a = R(2, 5); return X(`Find ∫ x e${S(`${a}x`)} dx.`, '부분적분을 하는 풀이예요.', [`u = x, ${F('dv', 'dx')} = e${S(`${a}x`)}`, `${F('du', 'dx')} = 1, v = ${F(1, a)}e${S(`${a}x`)}`, `${F('x', a)}e${S(`${a}x`)} − ∫ ${F(1, a)}e${S(`${a}x`)} dx`, `= ${F('x', a)}e${S(`${a}x`)} − ${F(1, a * a)}e${S(`${a}x`)} + C`], [[2, [`${F('du', 'dx')} = 1, v = ${a}e${S(`${a}x`)}`, `${a}x e${S(`${a}x`)} − ∫ ${a}e${S(`${a}x`)} dx`, `= ${a}x e${S(`${a}x`)} − e${S(`${a}x`)} + C`], `적분하면 ${a}를 곱하지 않고 나눠요.`], [3, [`${F('x', a)}e${S(`${a}x`)} + ∫ ${F(1, a)}e${S(`${a}x`)} dx`, `= ${F('x', a)}e${S(`${a}x`)} + ${F(1, a * a)}e${S(`${a}x`)} + C`], '공식은 uv − ∫ v du예요.']]); },
n10() { const b = R(11, 29) / 10, mx = R(4, 12), my = R(20, 50), a = r(my - b * mx); if (a < 1) return LW.n10(); return X(`The mean of x is ${mx}, the mean of y is ${my} and the gradient of the regression line is ${b}. Predict y when x = ${mx + 3}.`, '회귀직선으로 예측하는 풀이예요.', ['The line goes through the point of means.', `a = ${my} − ${b} × ${mx} = ${n(a)}`, `y = ${n(a)} + ${b}x`, `y = ${n(a + b * (mx + 3))}`], [[2, [`a = ${my} + ${b} × ${mx} = ${n(my + b * mx)}`, `y = ${n(my + b * mx)} + ${b}x`, `y = ${n(my + b * mx + b * (mx + 3))}`], 'a는 y의 평균에서 b × (x의 평균)을 빼요.'], [3, [`y = ${b} + ${n(a)}x`, `y = ${n(b + a * (mx + 3))}`], `${b}가 기울기라 x 앞에 있어야 해요.`]]); },
n5() { const a = R(3, 20), x = Math.ceil(Math.sqrt(a)) + 1; return X(`Use the Newton–Raphson method once on f(x) = x² − ${a}, starting at x = ${x}.`, '뉴턴–랩슨 방법을 한 번 쓰는 풀이예요.', [`f(${x}) = ${x * x} − ${a} = ${x * x - a}`, `f′(${x}) = ${2 * x}`, `x₁ = ${x} − ${F(x * x - a, 2 * x)}`, `x₁ = ${n(x - (x * x - a) / (2 * x), 4)}`], [[3, [`x₁ = ${x} − ${F(2 * x, x * x - a)}`, `x₁ = ${n(x - 2 * x / (x * x - a), 4)}`], '위에 f, 아래에 f′을 놓아요.'], [3, [`x₁ = ${x} + ${F(x * x - a, 2 * x)}`, `x₁ = ${n(x + (x * x - a) / (2 * x), 4)}`], '공식은 빼기예요. 더하면 근에서 멀어져요.']]); },
n11() { const m = R(40, 90), s = R(6, 20), N = pk([25, 36, 64, 100]), e = 1.96 * s / Math.sqrt(N); return X(`A sample of ${N} has mean ${m}. The population standard deviation is ${s}. Find the 95% confidence interval for the mean.`, '신뢰구간을 구하는 풀이예요.', [`standard error = ${F(s, `√${N}`)} = ${n(s / Math.sqrt(N), 3)}`, `margin = 1.96 × ${n(s / Math.sqrt(N), 3)} = ${n(e)}`, `${m} ± ${n(e)}`, `(${n(m - e)}, ${n(m + e)})`], [[1, [`standard error = ${F(s, N)} = ${n(s / N, 3)}`, `margin = 1.96 × ${n(s / N, 3)} = ${n(1.96 * s / N)}`, `(${n(m - 1.96 * s / N)}, ${n(m + 1.96 * s / N)})`], `n이 아니라 √n = ${Math.sqrt(N)}으로 나눠요.`], [2, [`margin = 1.64 × ${n(s / Math.sqrt(N), 3)} = ${n(1.64 * s / Math.sqrt(N))}`, `(${n(m - 1.64 * s / Math.sqrt(N))}, ${n(m + 1.64 * s / Math.sqrt(N))})`], '1.64는 90%일 때예요. 95%는 1.96이에요.']]); },
n6() { const h = pk([.5, 1, 2]), y = [R(1, 4), R(4, 8), R(6, 11), R(3, 9)], T = h / 2 * (y[0] + y[3] + 2 * (y[1] + y[2])); return X(`Use the trapezium rule with h = ${h} and ordinates ${y.join(', ')}.`, '사다리꼴 공식을 쓰는 풀이예요.', [`Ends: ${y[0]} + ${y[3]} = ${y[0] + y[3]}`, `Middle: 2 × (${y[1]} + ${y[2]}) = ${2 * (y[1] + y[2])}`, `Area ≈ ${F(h, 2)} × ${y[0] + y[3] + 2 * (y[1] + y[2])}`, `= ${n(T)}`], [[2, [`Middle: ${y[1]} + ${y[2]} = ${y[1] + y[2]}`, `Area ≈ ${F(h, 2)} × ${y[0] + y[3] + y[1] + y[2]}`, `= ${n(h / 2 * (y[0] + y[1] + y[2] + y[3]))}`], '가운데 값은 두 사다리꼴에 걸쳐 있어서 두 번 세요.'], [3, [`Area ≈ ${h} × ${y[0] + y[3] + 2 * (y[1] + y[2])}`, `= ${n(2 * T)}`], 'h를 2로 나눠야 해요.']]); },
n12() { const p = R(6, 90) / 1000, al = pk([.05, .1, .01]), rj = p < al; if (p === al) return LW.n12(); return X(`H₀: μ = 50, H₁: μ > 50. The p-value is ${p} and the significance level is ${al * 100}%.`, '검정의 결론을 쓰는 풀이예요.', [`Compare ${p} with ${al}.`, `${p} ${rj ? '<' : '>'} ${al}`, rj ? 'Reject H₀.' : 'Do not reject H₀.', rj ? 'There is enough evidence that the mean is greater than 50.' : 'There is not enough evidence that the mean is greater than 50.'], [[3, [rj ? 'Do not reject H₀.' : 'Reject H₀.', rj ? 'There is not enough evidence that the mean is greater than 50.' : 'There is enough evidence that the mean is greater than 50.'], rj ? 'p값이 유의수준보다 작으면 H₀를 버려요.' : 'p값이 유의수준보다 크면 H₀를 버리지 못해요.'], [4, [rj ? 'This proves that the mean is greater than 50.' : 'This proves that the mean is exactly 50.'], '검정은 증명이 아니에요. 증거가 충분한지만 말해요.']]); },
e3() { const p0 = R(4, 10), p1 = p0 + pk([1, 2]), q0 = R(5, 12) * 20, q1 = q0 - R(1, 4) * 10, a = (q1 - q0) / q0 * 100, b = (p1 - p0) / p0 * 100; return X(`The price rises from £${p0} to £${p1} and quantity demanded falls from ${q0} to ${q1}. Calculate PED.`, '탄력성을 구하는 풀이예요.', [`% change in quantity = ${F(`${q1} − ${q0}`, q0)} × 100 = ${n(a, 1)}%`, `% change in price = ${F(`${p1} − ${p0}`, p0)} × 100 = ${n(b, 1)}%`, `PED = ${n(a, 1)} ÷ ${n(b, 1)}`, `= ${n(a / b)}`], [[1, [`% change in quantity = ${F(`${q1} − ${q0}`, q1)} × 100 = ${n((q1 - q0) / q1 * 100, 1)}%`, `% change in price = ${n(b, 1)}%`, `PED = ${n((q1 - q0) / q1 * 100 / b)}`], '변화율은 처음 값으로 나눠요.'], [3, [`PED = ${n(b, 1)} ÷ ${n(a, 1)}`, `= ${n(b / a)}`], '위에 수량, 아래에 가격이에요.']]); },
e6() { const f = R(4, 20) * 10, v = R(3, 12), q = R(10, 40), p = v + R(5, 15); return X(`Fixed cost is £${f}, variable cost is £${v} per unit, price is £${p} and output is ${q}. Find the profit.`, '이윤을 구하는 풀이예요.', [`Total revenue = ${p} × ${q} = £${p * q}`, `Total variable cost = ${v} × ${q} = £${v * q}`, `Total cost = ${f} + ${v * q} = £${f + v * q}`, `Profit = ${p * q} − ${f + v * q} = ${gb(p * q - f - v * q)}`], [[3, [`Total cost = ${f} + ${v} = £${f + v}`, `Profit = ${p * q} − ${f + v} = £${p * q - f - v}`], '변동비는 만든 수만큼 곱한 합을 써야 해요.'], [3, [`Total cost = ${f} × ${q} + ${v * q} = £${f * q + v * q}`, `Profit = ${p * q} − ${f * q + v * q} = ${gb(p * q - f * q - v * q)}`], '고정비는 몇 개를 만들어도 한 번만 내요.']]); },
e10() { const s = pk([.1, .2]), t = pk([.1, .2]), m = pk([.1, .2]), G = R(2, 12), w = r(s + t + m); return X(`MPS = ${s}, MPT = ${t} and MPM = ${m}. Government spending rises by £${G}bn. Find the rise in GDP.`, '승수를 쓰는 풀이예요.', [`MPW = ${s} + ${t} + ${m} = ${w}`, `multiplier = 1 ÷ ${w} = ${n(1 / w, 3)}`, `rise in GDP = ${n(1 / w, 3)} × ${G}`, `= £${n(G / w, 1)}bn`], [[2, [`multiplier = ${w}`, `rise in GDP = ${w} × ${G}`, `= £${n(G * w, 1)}bn`], '승수는 1을 MPW로 나눈 값이라 1보다 커요.'], [1, [`MPW = ${s}`, `multiplier = 1 ÷ ${s} = ${n(1 / s, 3)}`, `= £${n(G / s, 1)}bn`], '저축뿐 아니라 세금과 수입도 빠져나가요.']]); },
e11() { const e = R(20, 40), u = R(1, 4), x = R(8, 20); return X(`${e}m people work, ${u}m are looking for work and ${x}m adults are not looking for work. Find the unemployment rate.`, '실업률을 구하는 풀이예요.', [`labour force = ${e} + ${u} = ${e + u}m`, `unemployed = ${u}m`, `rate = ${u} ÷ ${e + u} × 100`, `= ${n(u / (e + u) * 100, 1)}%`], [[1, [`labour force = ${e} + ${u} + ${x} = ${e + u + x}m`, `rate = ${u} ÷ ${e + u + x} × 100`, `= ${n(u / (e + u + x) * 100, 1)}%`], '일을 찾지 않는 사람은 경제활동인구가 아니에요.'], [2, [`unemployed = ${u} + ${x} = ${u + x}m`, `rate = ${u + x} ÷ ${e + u} × 100`, `= ${n((u + x) / (e + u) * 100, 1)}%`], '일을 찾는 사람만 실업자로 세요.']]); },
e22() { const a = R(100, 130), b = a + R(2, 12); return X(`The CPI rises from ${a} to ${b}. Find the inflation rate.`, '물가상승률을 구하는 풀이예요.', [`change = ${b} − ${a} = ${b - a}`, `divide by the old index: ${b - a} ÷ ${a}`, `× 100`, `= ${n((b - a) / a * 100, 1)}%`], [[2, [`divide by the new index: ${b - a} ÷ ${b}`, `× 100`, `= ${n((b - a) / b * 100, 1)}%`], '처음 지수로 나눠요.']].concat(a === 100 ? [] : [[2, [`The index started at 100, so inflation is ${b} − 100`, `= ${b - 100}%`], '기준 연도부터의 변화가 되어 버려요. 올해의 변화만 봐요.']])); },
b5() { const f = R(4, 20) * 600, v = R(4, 20), c = pk([4, 5, 6, 8, 10, 12]), q = f / c, o = R(50, 400); return X(`Fixed costs are £${g(f)}, price is £${v + c} and variable cost is £${v}. The firm sells ${g(q + o)} units. Find the margin of safety.`, '안전한계를 구하는 풀이예요.', [`contribution = ${v + c} − ${v} = £${c}`, `break-even = ${f} ÷ ${c} = ${q}`, `margin of safety = ${q + o} − ${q}`, `= ${o} units`], [[2, [`break-even = ${f} ÷ ${v + c} = ${n(f / (v + c), 0)}`, `margin of safety = ${q + o} − ${n(f / (v + c), 0)}`, `= ${n(q + o - r(f / (v + c), 0), 0)} units`], '가격이 아니라 한 개당 남는 돈으로 나눠요.'], [1, [`contribution = ${v + c} + ${v} = £${2 * v + c}`, `break-even = ${f} ÷ ${2 * v + c} = ${n(f / (2 * v + c), 0)}`, `margin of safety = ${n(q + o - r(f / (2 * v + c), 0), 0)} units`], '가격에서 변동비를 빼요.']]); },
b22() { const s = R(4, 20) * 100, c = R(30, 60) / 100, e = R(10, 25) / 100, C = r(s * c), E = r(s * e); return X(`Revenue £${s}k, cost of goods sold £${n(C)}k, expenses £${n(E)}k. Find the operating profit margin.`, '영업이익률을 구하는 풀이예요.', [`gross profit = ${s} − ${n(C)} = £${n(s - C)}k`, `operating profit = ${n(s - C)} − ${n(E)} = £${n(s - C - E)}k`, `margin = ${n(s - C - E)} ÷ ${s} × 100`, `= ${n((s - C - E) / s * 100, 1)}%`], [[3, [`margin = ${n(s - C - E)} ÷ ${n(C)} × 100`, `= ${n((s - C - E) / C * 100, 1)}%`], '이익률은 매출로 나눠요.'], [2, [`operating profit = £${n(s - C)}k`, `margin = ${n(s - C)} ÷ ${s} × 100`, `= ${n((s - C) / s * 100, 1)}%`], '이것은 매출총이익률이에요. 비용을 더 빼야 해요.']]); },
b6() { const o = R(1, 9) * 1000, i = R(5, 20) * 1000, x = R(5, 24) * 1000; if (i === x) return LW.b6(); return X(`Opening balance £${g(o)}, cash inflow £${g(i)}, cash outflow £${g(x)}. Find the closing balance.`, '월말 잔액을 구하는 풀이예요.', [`net cash flow = ${g(i)} − ${g(x)}`, `= ${i < x ? '−' : ''}£${g(Math.abs(i - x))}`, `closing balance = opening balance + net cash flow`, `= ${o + i - x < 0 ? '−' : ''}£${g(Math.abs(o + i - x))}`], [[1, [`net cash flow = ${g(i)} + ${g(x)}`, `= £${g(i + x)}`, `closing balance = £${g(o + i + x)}`], '나간 돈은 빼요.'], [3, ['closing balance = net cash flow', `= ${i < x ? '−' : ''}£${g(Math.abs(i - x))}`], '월초에 있던 돈을 더해야 해요.']]); },
b28() { const u = R(5, 30), l = R(3, 10), b = R(2, 8) * 10; return X(`A shop uses ${u} units a day. Delivery takes ${l} days and buffer stock is ${b}. Find the reorder level.`, '재주문점을 구하는 풀이예요.', ['reorder level = usage × lead time + buffer stock', `${u} × ${l} = ${u * l}`, `${u * l} + ${b}`, `= ${u * l + b} units`], [[3, [`${u * l} − ${b}`, `= ${n(u * l - b)} units`], '안전재고는 더해 둬야 늦게 와도 버텨요.'], [1, ['reorder level = (usage + buffer stock) × lead time', `(${u} + ${b}) × ${l}`, `= ${(u + b) * l} units`], '안전재고는 하루마다 쓰는 것이 아니라 한 번만 더해요.']]); },
c3() { const [f, M, A] = pk([['MgO', 40, 'Mg'], ['NaOH', 40, 'Na'], ['CaCO₃', 100, 'Ca'], ['CuO', 79.5, 'Cu']]), k = R(2, 12), m = r(M * k / 20); return X(`How many formula units are in ${n(m)} g of ${f}? (Mᵣ = ${M})`, '질량에서 개수를 구하는 풀이예요.', ['n = mass ÷ Mᵣ', `n = ${n(m)} ÷ ${M} = ${n(k / 20, 3)} mol`, 'number = n × 6.02 × 10²³', `= ${n(k / 20 * 6.02, 3)} × 10²³`], [[1, ['n = Mᵣ ÷ mass', `n = ${M} ÷ ${n(m)} = ${n(20 / k, 3)} mol`, `= ${n(20 / k * 6.02, 3)} × 10²³`], '질량을 Mᵣ로 나눠요.'], [3, ['number = 6.02 × 10²³ ÷ n', `= ${n(6.02 / (k / 20), 3)} × 10²³`], '몰수가 많을수록 개수도 많으니 곱해요.']]); },
c4() { const v = pk([20, 25]), t = R(180, 320) / 10, c = pk([.1, .15, .2]), N = c * t / 1000; return X(`${t} cm³ of ${c} mol dm⁻³ HCl neutralises ${v} cm³ of NaOH. Find the concentration of the NaOH.`, '적정 계산 풀이예요.', [`n(HCl) = ${c} × ${n(t / 1000, 5)} = ${n(N, 6)} mol`, `1 : 1, so n(NaOH) = ${n(N, 6)} mol`, `c = ${n(N, 6)} ÷ ${v / 1000}`, `= ${n(N / (v / 1000), 3)} mol dm⁻³`], [[1, [`n(HCl) = ${c} × ${t} = ${n(c * t, 3)} mol`, `n(NaOH) = ${n(c * t, 3)} mol`, `c = ${n(c * t, 3)} ÷ ${v / 1000}`, `= ${n(c * t / (v / 1000), 1)} mol dm⁻³`], 'cm³를 1000으로 나눠 dm³로 바꿔요.'], [3, [`c = ${n(N, 6)} × ${v / 1000}`, `= ${n(N * v / 1000, 7)} mol dm⁻³`], '농도는 몰수를 부피로 나눈 것이에요.']]); },
c7() { const m = pk([50, 100, 150]), d = R(30, 90) / 10, k = pk([.02, .025, .05]), q = m * 4.18 * d / 1000; return X(`${k} mol reacts in ${m} g of water. The temperature rises by ${d} °C. Find ΔH. (c = 4.18 J g⁻¹ K⁻¹)`, '엔탈피 변화를 구하는 풀이예요.', [`q = ${m} × 4.18 × ${d} = ${n(q * 1000, 1)} J`, `= ${n(q, 3)} kJ`, `${n(q, 3)} ÷ ${k} = ${n(q / k, 1)}`, `The temperature rises, so ΔH = −${n(q / k, 1)} kJ mol⁻¹`], [[4, [`The temperature rises, so ΔH = +${n(q / k, 1)} kJ mol⁻¹`], '온도가 오르면 발열이라 음수예요.'], [1, [`q = ${m} × 4.18 × (${d} + 273) = ${n(m * 4.18 * (d + 273), 0)} J`, `= ${n(m * 4.18 * (d + 273) / 1000, 1)} kJ`, `ΔH = −${n(m * 4.18 * (d + 273) / 1000 / k, 0)} kJ mol⁻¹`], '온도의 차이에는 273을 더하지 않아요.']]); },
c8() { const x = pk([2, 3]), o = pk([1, 2]), a = R(1, 5) / 10, v = R(2, 9); return X(`When [A] goes from ${a} to ${n(a * x)}, the rate goes from ${v} to ${v * x ** o} (×10⁻⁴). Find the order with respect to A.`, '반응 차수를 찾는 풀이예요.', [`[A] is multiplied by ${x}`, `the rate is multiplied by ${x ** o}`, `${x ** o} = ${x}${S(o)}`, `the order is ${o}`], o === 2 ? [[4, [`the order is ${x ** o}`], `배수 ${x ** o}이 차수가 아니라, ${x}를 몇 번 곱했는지가 차수예요.`], [2, [`the rate goes up by ${v * x ** o - v}`, `the order is ${v * x ** o - v}`], '빼지 말고 나눠서 몇 배인지 봐요.']] : [[3, [`${x} ÷ ${x} = 1, so there is no change`, 'the order is 0'], `농도가 ${x}배일 때 속도도 ${x}배면 1차예요. 0차는 속도가 그대로일 때예요.`], [2, [`the rate goes up by ${v * x - v}`, `the order is ${v * x - v}`], '빼지 말고 나눠서 몇 배인지 봐요.']]); },
c14() { const p = pk([100, 101, 120]), V = pk([250, 400, 500]), T = pk([20, 25, 27, 50]), N = p * 1000 * V * 1e-6 / (8.31 * (T + 273)); return X(`A gas has p = ${p} kPa, V = ${V} cm³ and T = ${T} °C. Find the number of moles. (R = 8.31)`, '이상기체의 식을 쓰는 풀이예요.', [`p = ${p * 1000} Pa`, `V = ${V} × 10⁻⁶ m³`, `T = ${T + 273} K`, `n = pV ÷ RT = ${n(N, 4)} mol`], [[3, [`T = ${T} K`, `n = pV ÷ RT = ${n(p * 1000 * V * 1e-6 / (8.31 * T), 3)} mol`], '온도는 273을 더해 K로 써요.'], [2, [`V = ${V} × 10⁻³ m³`, `T = ${T + 273} K`, `n = pV ÷ RT = ${n(N * 1000, 1)} mol`], 'cm³에서 m³로는 10⁻⁶을 곱해요. 10⁻³은 dm³로 바꿀 때예요.']]); },
c24() { const a = R(2, 6) / 10, b = R(2, 6) / 10, c = R(2, 9) / 10; return X(`N₂ + 3H₂ ⇌ 2NH₃. At equilibrium [N₂] = ${a}, [H₂] = ${b}, [NH₃] = ${c}. Find K<sub>c</sub>.`, '평형 상수를 구하는 풀이예요.', [`K<sub>c</sub> = ${F('[NH₃]²', '[N₂][H₂]³')}`, `[NH₃]² = ${n(c * c, 4)}`, `[N₂][H₂]³ = ${a} × ${n(b ** 3, 4)} = ${n(a * b ** 3, 5)}`, `K<sub>c</sub> = ${n(c * c / (a * b ** 3), 1)}`], [[1, [`K<sub>c</sub> = ${F('[N₂][H₂]³', '[NH₃]²')}`, `= ${n(a * b ** 3, 5)} ÷ ${n(c * c, 4)}`, `= ${n(a * b ** 3 / (c * c), 4)}`], '생성물이 위예요.'], [1, [`K<sub>c</sub> = ${F('2[NH₃]', '[N₂] × 3[H₂]')}`, `= ${n(2 * c, 2)} ÷ ${n(3 * a * b, 3)}`, `= ${n(2 * c / (3 * a * b), 2)}`], '앞의 숫자는 곱하지 않고 지수로 써요.']]); },
c10() { const c = R(1, 30) / 100; return X(`Find the pH of ${c} mol dm⁻³ NaOH at 298 K. (K<sub>w</sub> = 1.0 × 10⁻¹⁴)`, '강염기의 pH를 구하는 풀이예요.', [`[OH⁻] = ${c} mol dm⁻³`, `[H⁺] = 1.0 × 10⁻¹⁴ ÷ ${c}`, `= ${n(1 / c, 1)} × 10⁻¹⁴ mol dm⁻³`, `pH = ${n(14 + Math.log10(c), 2)}`], [[2, [`[H⁺] = ${c}`, `pH = −log ${c}`, `pH = ${n(-Math.log10(c), 2)}`], 'NaOH의 농도는 [OH⁻]예요. 염기의 pH가 7보다 작으면 다시 봐요.']]); },
bi16() { const a = R(5, 60), M = pk([400, 1000, 1500, 2000]), I = r(a * M / 1000, 1); return X(`A cell is ${n(I, 1)} mm wide in a photo with magnification ×${M}. Find its actual width in µm.`, '실제 크기를 구하는 풀이예요.', ['actual size = image size ÷ magnification', `image size = ${n(I, 1)} × 1000 = ${n(I * 1000, 0)} µm`, `${n(I * 1000, 0)} ÷ ${M}`, `= ${n(I * 1000 / M, 1)} µm`], [[1, ['actual size = image size × magnification', `= ${n(I * 1000, 0)} × ${M} µm`, `= ${g(r(I * 1000 * M, 0))} µm`], '실제는 사진보다 작으니 나눠요.'], [2, [`image size = ${n(I, 1)} ÷ 1000 = ${n(I / 1000, 4)} µm`, `${n(I / 1000, 4)} ÷ ${M}`, `= ${(I / 1000 / M).toExponential(1).replace('e-', ' × 10^−').replace(/\^−(\d+)/, (_, k) => S(-k))} µm`], '1 mm는 1000 µm라 곱해요.']]); },
bi26() { const q = pk([.1, .2, .3, .4]), p = r(1 - q); return X(`${n(q * q * 100)}% of a population shows a recessive condition. Find the percentage of carriers.`, '보인자의 비율을 구하는 풀이예요.', [`q² = ${n(q * q)}`, `q = ${q}`, `p = 1 − ${q} = ${p}`, `carriers = 2pq = ${n(2 * p * q)} = ${n(200 * p * q)}%`], [[1, [`q = ${n(q * q)}`, `p = ${n(1 - q * q)}`, `carriers = 2pq = ${n(200 * q * q * (1 - q * q))}%`], '병이 나타난 비율은 q가 아니라 q²이에요.'], [4, [`carriers = pq = ${n(p * q)} = ${n(100 * p * q)}%`], 'Aa가 되는 길이 두 가지라 2를 곱해요.']]); },
bi17() { const h = pk([60, 70, 75, 80, 100]), s = pk([60, 70, 75, 80]); return X(`Cardiac output is ${n(h * s / 1000)} dm³ min⁻¹ and heart rate is ${h} beats min⁻¹. Find the stroke volume in cm³.`, '한 번 박출량을 구하는 풀이예요.', ['stroke volume = cardiac output ÷ heart rate', `cardiac output = ${n(h * s / 1000)} × 1000 = ${h * s} cm³ min⁻¹`, `${h * s} ÷ ${h}`, `= ${s} cm³`], [[1, ['stroke volume = cardiac output × heart rate', `= ${n(h * s / 1000)} × ${h}`, `= ${n(h * s / 1000 * h)} cm³`], '심박출량 = 박출량 × 심박수를 바꾸면 나누기예요.'], [2, [`cardiac output = ${n(h * s / 1000)} × 100 = ${n(h * s / 10)} cm³ min⁻¹`, `${n(h * s / 10)} ÷ ${h}`, `= ${n(s / 10)} cm³`], '1 dm³는 1000 cm³예요.']]); }
};
for (const [id, f] of Object.entries(LW)) add(id, 'lw_' + id, f, !/^f/.test(id));
/* ── 2. 거꾸로 묻기와 바뀐 상황 (숫자로 답) ── */
const N = (q, ko, a, how, tol) => tol ? { q, ko, a, how, tol } : { q, ko, a, how };
const RV = {
k1: () => { const w = R(9, 14), h = R(3, 8), t = R(5, 20); return N(`Mina can work for £${w} an hour. Instead she goes to a concert that lasts ${h} hours. The ticket costs £${t}. What is the full cost of going, in pounds?`, '표값에 포기한 월급까지 더한 진짜 비용을 구하세요.', w * h + t, `포기한 월급 £${w} × ${h} = £${w * h}에 표값 £${t}를 더해요. 기회비용을 빼먹기 쉬워요.`); },
k2: () => { const p = R(3, 9), d = R(2, 6) * 10, s = R(2, 6) * 10; return N(`At £${p}, buyers want ${100 + d} cups and sellers offer ${100 - s} cups. How many more cups do buyers want than sellers offer?`, '모자라는 양을 구하세요.', d + s, `${100 + d} − ${100 - s} = ${d + s}잔이 모자라요. 그래서 값이 오르기 쉬워요.`); },
k3: () => { const p = R(2, 8), q = R(4, 12) * 10, m = R(1, 4) * 10; return N(`At £${p}, people buy ${q} ice creams. On a hot day, they buy ${m} more at every price. How many do they buy at £${p} on a hot day?`, '값은 그대로인데 모두가 더 사려고 해요. 새 양을 구하세요.', q + m, `선 전체가 오른쪽으로 ${m}만큼 가요. ${q} + ${m} = ${q + m}개예요.`); },
k4: () => { const f = R(2, 9) * 100, v = R(2, 8), m = R(2, 9), q = R(40, 120); const P = m * q - f; return N(`A shop has fixed costs of £${f}. Each cake costs £${v} to make and sells for £${v + m}. It sells ${q} cakes. What is the profit in pounds? Use a negative number for a loss.`, '이윤을 구하세요. 손해면 음수예요.', P, `하나에 £${m}씩 남아 ${m} × ${q} = £${m * q}. 고정비 £${f}를 빼면 ${n(P)}이에요.`); },
k5: () => { const w = R(1, 8), i = R(1, 9); return N(`Wages rise by ${w}% and prices rise by ${i}%. About how much does the buying power of wages change, in per cent? Use a negative number for a fall.`, '살 수 있는 양은 약 몇 % 변할까요?', w - i, `${w} − ${i} = ${n(w - i)}%예요. ${w < i ? '월급이 올라도 살 수 있는 것은 줄어요.' : w > i ? '조금 더 살 수 있어요.' : '그대로예요.'}`); },
k6: () => { const a = R(4, 12) * 10, b = R(1, 3) * 10, by = R(0, 1); return N(by ? `Sales were £${a}m and fell by £${b}m. What are sales now, in £m?` : `Sales were £${a}m and fell to £${b}m. By how much did sales fall, in £m?`, by ? 'by 뒤의 숫자가 무엇인지 보고 지금 매출을 구하세요.' : 'to 뒤의 숫자가 무엇인지 보고 얼마나 줄었는지 구하세요.', a - b, by ? `fell by는 줄어든 크기예요. ${a} − ${b} = ${a - b}.` : `fell to는 도착한 값이에요. 줄어든 크기는 ${a} − ${b} = ${a - b}.`); },
e1: () => { const a = R(3, 9) * 10, b = R(2, 9) * 10, c = R(2, 5), d = R(2, 5); return a * d === b * c ? RV.e1() : N(`In one day, country A can make ${a} shirts or ${a * c} kg of rice. Country B can make ${b} shirts or ${b * d} kg of rice. What is the opportunity cost of one shirt in the country with the lower opportunity cost, in kg of rice?`, '셔츠 한 벌의 기회비용이 더 작은 나라의 값을 구하세요.', Math.min(c, d), `A는 ${a * c} ÷ ${a} = ${c} kg, B는 ${b * d} ÷ ${b} = ${d} kg이에요.${c === d ? ' 둘이 같아요.' : ` 작은 쪽인 ${c < d ? 'A' : 'B'}가 셔츠에 비교우위가 있어요.`}`); },
e2: () => { const p = R(3, 9), b = R(2, 6), d = R(2, 6), q = R(6, 15) * 10, k = R(1, 4) * (b + d); return N(`Demand is Qd = ${q + b * p} − ${b}P and supply is Qs = ${q - d * p < 0 ? '−' + (d * p - q) : q - d * p} + ${d}P. Demand then rises by ${k} units at every price. What is the new equilibrium price, in pounds?`, '수요가 늘어난 뒤의 균형 가격을 구하세요.', p + k / (b + d), `새 수요는 ${q + b * p + k} − ${b}P예요. 공급과 같게 놓으면 ${b + d}P = ${(b + d) * p + k}라서 P = £${p + k / (b + d)}예요. 처음에는 £${p}였어요.`); },
e3: () => { const e = pk([.4, .5, .8, 1.5, 2, 2.5]), y = pk([4, 5, 10, 20]); return N(`PED for a product is −${e}. Sales volume fell by ${n(e * y)}%. By what percentage had the price risen?`, '거꾸로 가격이 몇 % 올랐는지 구하세요.', y, `PED = 수량 변화 ÷ 가격 변화예요. 가격 변화 = ${n(e * y)} ÷ ${e} = ${y}%예요.`); },
e18: () => { const e = pk([-.5, .4, 1.5, 2, 2.5]), y = pk([2, 4, 5, 10]); return N(`When incomes rose by ${y}%, demand for a good changed by ${n(e * y)}%. Calculate YED.`, '소득탄력성을 구하세요. 부호도 쓰세요.', e, `${n(e * y)} ÷ ${y} = ${n(e)}. ${e < 0 ? '음수라 열등재예요.' : e > 1 ? '1보다 커서 사치재예요.' : '0과 1 사이라 필수재예요.'}`); },
e19: () => { const v = [R(2, 9), R(2, 9), R(2, 9)], k = R(10, 60); return N(`Three groups of ${k} people value a flood wall at £${v[0]}, £${v[1]} and £${v[2]} each. What is the highest cost at which building the wall is still worth it, in pounds?`, '방벽을 지을 만한 가장 큰 비용은 얼마일까요?', k * (v[0] + v[1] + v[2]), `모두가 함께 쓰니 모두의 값을 더해요. ${k} × (${v.join(' + ')}) = £${k * (v[0] + v[1] + v[2])}.`); },
e5: () => { const t = R(2, 8), q0 = R(5, 15) * 10, d = R(1, 4) * 10; return N(`Before a tax of £${t} per unit, ${q0} units were sold. Now tax revenue is £${t * (q0 - d)}. By how many units did sales fall?`, '세금 뒤에 판매량이 몇 개 줄었을까요?', d, `세금 수입 ÷ 한 개당 세금 = ${t * (q0 - d)} ÷ ${t} = ${q0 - d}개. ${q0} − ${q0 - d} = ${d}개 줄었어요.`); },
e20: () => { const a = R(10, 16) * 10, b = R(4, 9), c = R(3, 8), p = R(3, 7), m = R(1, p - 1), D = a + b * (p - m), Z = a - c * (p - m); return N(`At the equilibrium price of £${p}, ${a} flats are rented. Each £1 cut in rent raises demand by ${b} flats and cuts supply by ${c}. A maximum rent of £${m} is set. How many people who want a flat cannot get one?`, '최고가격 때문에 집을 못 구하는 사람의 수를 구하세요. (한 사람에 한 집)', D - Z, `값이 £${p - m} 내려가요. 수요는 ${D}, 공급은 ${Z}이라 ${D - Z}채가 모자라요.`); },
e7: () => { const p = R(12, 30), q = R(20, 80), c = R(6, p - 1); return N(`A price taker sells ${q} units at £${p} and earns supernormal profit of £${(p - c) * q}. What is its average cost, in pounds?`, '초과이윤에서 거꾸로 평균비용을 구하세요.', c, `한 개당 이윤은 ${(p - c) * q} ÷ ${q} = £${p - c}. ${p} − ${p - c} = £${c}예요.`); },
e8: () => { const b = R(1, 3), c = R(2, 10), q = R(4, 12), a = c + 2 * b * q; return N(`A monopoly faces P = ${a} − ${co(b, 'Q')} and has a constant marginal cost of £${c}. What price does it charge, in pounds?`, 'MC = MR에서 양을 찾고, 그 양의 가격을 구하세요.', a - b * q, `MR = ${a} − ${2 * b}Q. ${a} − ${2 * b}Q = ${c}에서 Q = ${q}. 가격은 수요곡선에서 ${a} − ${b * q} = £${a - b * q}예요.`); },
e27: () => { const a = R(30, 60), q = R(10, 20), m = q + R(3, 12); return N(`In the long run, a monopolistically competitive firm makes ${q} units at an average cost of £${a}. Its average cost would be lowest at ${m} units. How large is its excess capacity, in units?`, '잉여 생산능력을 구하세요.', m - q, `가장 싸게 만들 수 있는 ${m}개에서 실제 ${q}개를 빼요. ${m - q}개예요.`); },
e21: () => { const v = [R(20, 30), R(12, 19), R(8, 11), R(4, 7)], k = R(2, 4); return N(`The four largest firms have market shares of ${v.join('%, ')}%. Two of them, with ${v[0]}% and ${v[k - 1]}%, merge. A fifth firm has 3%. What is the new four-firm concentration ratio, in per cent?`, '합병한 뒤 가장 큰 네 회사의 점유율을 더하세요.', v.reduce((x, y) => x + y) + 3, `합병한 두 회사가 하나가 되어 다섯째 회사(3%)가 넷째 자리로 들어와요. ${v.reduce((x, y) => x + y)} + 3 = ${v.reduce((x, y) => x + y) + 3}%예요.`); },
e9: () => { const c = R(40, 70) * 10, i = R(8, 20) * 10, G = R(10, 25) * 10, x = R(10, 30) * 10, m = R(10, 30) * 10; return N(`AD is £${c + i + G + x - m}bn. Consumption is £${c}bn, investment £${i}bn, government spending £${G}bn and imports £${m}bn. What is the value of exports, in £bn?`, '총수요에서 거꾸로 수출을 구하세요.', x, `AD = C + I + G + X − M이에요. X = ${c + i + G + x - m} − ${c} − ${i} − ${G} + ${m} = ${x}예요. 수입은 더해서 되돌려요.`); },
e10: () => { const w = pk([.2, .25, .4, .5]), G = R(2, 15); return N(`An injection of £${G}bn raises GDP by £${n(G / w)}bn in total. What is the marginal propensity to withdraw?`, '승수에서 거꾸로 MPW를 구하세요.', w, `승수 = ${n(G / w)} ÷ ${G} = ${n(1 / w)}. MPW = 1 ÷ ${n(1 / w)} = ${w}예요.`); },
e11: () => { const L = R(20, 40), u = pk([4, 5, 6, 8]), j = R(1, 5) / 10; return N(`The labour force is ${L} million and the unemployment rate is ${u}%. ${n(j * 1000, 0)},000 unemployed people find jobs. What is the new unemployment rate, in per cent? (1 decimal place)`, '새 실업률을 구하세요. 경제활동인구는 그대로예요.', r((L * u / 100 - j) / L * 100, 1), `실업자는 ${n(L * u / 100)}백만에서 ${n(L * u / 100 - j)}백만으로 줄어요. 취업자도 경제활동인구라 ${L}백만으로 나눠요.`, .06); },
e22: () => { const a = R(2, 9) * 100, i = pk([3, 4, 5, 8]), w = pk([2, 3, 4, 6]), b = r(a * (1 + w / 100)); return N(`A worker’s weekly wage rises from £${a} to £${n(b)}. Inflation is ${i}%. What wage was needed to keep the same buying power, in pounds?`, '살 수 있는 양을 지키려면 월급이 얼마여야 했을까요?', r(a * (1 + i / 100)), `${a} × ${n(1 + i / 100)} = £${n(a * (1 + i / 100))}. 실제는 £${n(b)}이라 ${b < a * (1 + i / 100) ? '실질임금이 줄었어요' : b > a * (1 + i / 100) ? '실질임금이 늘었어요' : '실질임금이 그대로예요'}.`); },
e12: () => { const y = R(5, 30) * 100, a = pk([2, 4, 5]), b = pk([5, 10, 20]); return N(`GDP is £${y}bn. It grows by ${a}% in the first year and falls by ${b}% in the second. What is GDP after two years, in £bn?`, '두 해 뒤의 GDP를 구하세요.', r(y * (1 + a / 100) * (1 - b / 100)), `${y} × ${n(1 + a / 100)} × ${n(1 - b / 100)} = ${n(y * (1 + a / 100) * (1 - b / 100))}. %끼리 더하면 안 돼요.`); },
e23: () => { const A = R(10, 45) / 100; return N(`On a Lorenz diagram, the area under the line of equality is 0.5. The area under the Lorenz curve is ${n(.5 - A / 2, 3)}. Calculate the Gini coefficient.`, '로렌츠 곡선으로 지니계수를 구하세요.', r(A), `A = 0.5 − ${n(.5 - A / 2, 3)} = ${n(A / 2, 3)}. ${n(A / 2, 3)} ÷ 0.5 = ${n(A)}예요.`); },
e13: () => { const L = R(5, 40) * 1000, a = R(3, 6), d = pk([.25, .5, 1]); return N(`A firm borrows £${g(L)} for one year at ${a}%. The central bank cuts rates and the firm’s rate falls by ${d} percentage point${d === 1 ? '' : 's'}. How much interest does it now pay, in pounds?`, '금리가 내린 뒤의 이자를 구하세요.', r(L * (a - d) / 100), `새 금리는 ${n(a - d)}%예요. ${g(L)} × ${n((a - d) / 100, 4)} = £${n(L * (a - d) / 100)}.`); },
e24: () => { const t = R(4, 9) * 100, x = R(4, 9) * 100, y = R(10, 30) * 100, b = t - x; return b === 0 ? RV.e24() : N(`A government collects £${t}bn in tax and spends £${x}bn. GDP is £${y}bn. What is the budget balance as a percentage of GDP? Use a negative number for a deficit. (1 decimal place)`, '재정수지가 GDP의 몇 %인지 구하세요. 적자면 음수예요.', r(b / y * 100, 1), `${t} − ${x} = ${n(b)}. ${n(b)} ÷ ${y} × 100 = ${n(b / y * 100, 1)}%예요.`, .06); },
e25: () => { const a = R(10, 30), h = pk([1000, 1500, 1600]), p = pk([5, 10, 20]); return N(`Each worker makes ${a} units an hour and works ${h} hours a year. Training raises output per hour by ${p}%. How many more units does each worker make in a year?`, '한 사람이 한 해에 몇 개를 더 만들까요?', r(a * h * p / 100), `시간당 ${n(a * p / 100)}개가 늘어요. × ${h} = ${g(r(a * h * p / 100))}개예요.`); },
e14: () => { const d = R(50, 90), s = R(10, 40), t = R(2, 6), a = R(1, 4), b = R(1, 4); return N(`At the world price, a country demands ${d}m shoes and makes ${s}m. A tariff of £${t} cuts demand by ${a}m and raises home output by ${b}m. What is the tariff revenue, in £m?`, '관세 뒤의 수입량으로 세금 수입을 구하세요.', t * (d - s - a - b), `새 수입량은 ${d - a} − ${s + b} = ${d - s - a - b}백만 켤레예요. × £${t} = £${t * (d - s - a - b)}m이에요.`); },
e26: () => { const u = pk([1.2, 1.25, 1.5]), d = pk([-10, 10, 20]), P = R(2, 9) * 30; return N(`A US machine costs $${P}. The pound was worth $${u} and now ${d > 0 ? 'appreciates' : 'depreciates'} by ${Math.abs(d)}%. What is the new price in pounds? (2 decimal places)`, '환율이 바뀐 뒤의 파운드 가격을 구하세요.', r(P / (u * (1 + d / 100))), `새 환율은 £1에 $${n(u * (1 + d / 100), 3)}예요. ${P} ÷ ${n(u * (1 + d / 100), 3)} = £${n(P / (u * (1 + d / 100)))}. 파운드가 ${d > 0 ? '비싸지면 수입품이 싸져요' : '싸지면 수입품이 비싸져요'}.`); },
e16: () => { const s = R(20, 90), c = pk([10, 20, 25]), f = pk([40, 50, 60]); return N(`A firm exports ${f}% of its £${s}m sales. A rise in the pound cuts export sales by ${c}%. What are total sales now, in £m?`, '수출만 줄어든 뒤의 전체 매출을 구하세요.', r(s * (1 - f * c / 1e4)), `수출은 £${n(s * f / 100)}m이고 £${n(s * f * c / 1e4)}m이 줄어요. ${s} − ${n(s * f * c / 1e4)} = ${n(s * (1 - f * c / 1e4))}예요.`); },
b12: () => { const k = R(2, 9) * 10000, p = R(1, 6), d = R(5, 40) / 100; return N(`A company has ${g(k)} shares. It makes a profit of £${g(k * p)} and pays a dividend of £${n(d)} per share. How much profit does it keep, in pounds?`, '배당을 주고 회사에 남는 이익을 구하세요.', r(k * p - k * d, 0), `배당은 ${g(k)} × £${n(d)} = £${g(r(k * d, 0))}. ${g(k * p)} − ${g(r(k * d, 0))} = £${g(r(k * p - k * d, 0))}.`); },
b13: () => { const s = R(2, 9) * 100, t = pk([5, 10, 15, 20]), d = R(1, 8) * 10; return N(`A firm’s objective is to raise sales from £${s}k by ${t}%. Actual sales are £${n(s * (1 + t / 100) - d)}k. By how much does it miss its target, in £k?`, '목표에 얼마나 모자랐을까요?', d, `목표는 ${s} × ${n(1 + t / 100)} = £${n(s * (1 + t / 100))}k예요. 실제를 빼면 £${d}k가 모자라요.`); },
b15: () => { const c = R(20, 60) * 1000, v = R(200, 900), y = pk([1, 2, 4]); return N(`Buying Fairtrade cotton costs a firm £${g(c)} more a year. It expects to sell ${g(v * 10)} extra shirts, each earning £${y} of contribution. What is the yearly effect on profit, in pounds? Use a negative number for a fall.`, '윤리적 선택이 이익에 주는 영향을 구하세요.', v * 10 * y - c, `늘어난 공헌이익 £${g(v * 10 * y)}에서 비용 £${g(c)}를 빼면 ${n(v * 10 * y - c)}이에요. 이익이 줄어도 평판 같은 이유로 고를 수 있어요.`); },
b18: () => { const a = R(2, 9) * 100, p = pk([10, 20, 30, 40, 50]), c = pk([10, 20, 25]); return N(`A product sells £${a}k a year. In its decline stage, sales fall by ${c}% a year. What are sales after two years, in £k?`, '두 해 뒤의 매출을 구하세요.', r(a * (1 - c / 100) ** 2), `${a} × ${n(1 - c / 100)}² = ${n(a * (1 - c / 100) ** 2)}. ${2 * c}%를 한 번에 빼면 안 돼요.`); },
b20: () => { const p = R(4, 20) * 10, m = pk([20, 25, 40, 50]); return N(`A shop sells a bag for £${p}. Its margin is ${m}% of the selling price. How much did the shop pay for the bag, in pounds?`, '판매가의 비율인 마진에서 거꾸로 원가를 구하세요.', r(p * (1 - m / 100)), `마진은 판매가의 ${m}%라 £${n(p * m / 100)}. ${p} − ${n(p * m / 100)} = £${n(p * (1 - m / 100))}예요.`); },
b24: () => { const s = R(3, 8), k = R(2, 3); let T = 1, L = 1; for (let i = 0; i < k; i++) { L *= s; T += L; } return N(`A firm has one director and a span of control of ${s} at every level. There are ${k} levels below the director. How many people work in the firm?`, '모든 단계의 사람 수를 더하세요.', T, `1${Array.from({ length: k }, (_, i) => ` + ${s ** (i + 1)}`).join('')} = ${T}명이에요. 맨 위의 한 사람도 세요.`); },
b8: () => { const p = pk([.2, .3, .4, .6, .7]), a = R(20, 60) * 10, b = R(2, 15) * 10, c = R(10, 30) * 10, ev = r(p * a + (1 - p) * b); return N(`Option A earns £${c}k for certain. Option B earns £${a}k with probability ${p} and £${b}k otherwise. How much higher is the expected value of B than of A, in £k? Use a negative number if it is lower.`, '두 선택의 기댓값을 견주세요.', r(ev - c), `B = ${p} × ${a} + ${n(1 - p)} × ${b} = ${n(ev)}. ${n(ev)} − ${c} = ${n(ev - c)}이에요.`); },
b34: () => { const t = pk([60, 90, 120]), m = pk([50, 60, 80, 100]), q = pk([4, 6, 8, 10, 12, 20]); return N(`An exam lasts ${t} minutes and has ${m} marks. About how many minutes should you spend on ${q === 8 ? 'an' : 'a'} ${q}-mark question? (1 decimal place)`, '점수에 맞는 시간을 구하세요.', r(t / m * q, 1), `1점에 ${n(t / m)}분이에요. × ${q} = ${n(t / m * q, 1)}분이에요.`, .06); },
b35: () => { const a = R(3, 6), b = R(7, 10); return N(`A student rates her teamwork ${a} out of 10 in week 1 and ${b} out of 10 in week 6. By what percentage did her rating rise? (1 decimal place)`, '성찰에 쓸 근거 숫자를 구하세요.', r((b - a) / a * 100, 1), `(${b} − ${a}) ÷ ${a} × 100 = ${n((b - a) / a * 100, 1)}%예요. 왜 올랐는지까지 써야 성찰이에요.`, .06); },
b14: () => { const s = R(4, 20) * 10, p = pk([5, 10, 20]), m = pk([20, 30, 40]); return N(`A SWOT lists “market growing by ${p}% a year”. The market is worth £${s}m and the firm holds ${m}% of it. If its share stays the same, how much will its sales rise next year, in £m?`, '시장이 커지면 우리 매출은 얼마나 늘까요?', r(s * p * m / 1e4), `지금 매출은 £${n(s * m / 100)}m이에요. 점유율이 그대로면 매출도 ${p}% 늘어 £${n(s * p * m / 1e4)}m이에요.`); },
b25: () => { const w = R(10, 45) * 20, a = pk([30, 40, 50]), d = pk([10, 15, 20, 25]); return N(`In a survey of ${w} staff, ${a}% agree that “we share ideas”. After a change programme, this rises by ${d} percentage points. How many more staff now agree?`, '동의하는 직원이 몇 명 늘었을까요?', w * d / 100, `퍼센트포인트는 전체의 ${d}%예요. ${w} × ${d / 100} = ${w * d / 100}명이에요.`); },
b26: () => { const c = R(20, 90) * 1000, s = R(2, 9) * 1000; return N(`A new IT system costs £${g(c)} and saves £${g(s)} a month. After how many months does it pay for itself? Round up to a whole month.`, '몇 달이면 비용을 되찾을까요? 올림하세요.', Math.ceil(c / s), `${g(c)} ÷ ${g(s)} = ${n(c / s)}. ${c % s ? `모자란 달이 남으니 올려서 ${Math.ceil(c / s)}달이에요.` : '딱 나누어떨어지니 그대로예요.'}`); },
b30: () => { const w = R(2, 7) * 20, a = pk([20, 25, 30]), b = pk([5, 10, 15]), c = R(2, 6) * 1000; return N(`Under an autocratic manager, labour turnover is ${a}%. After a move to a democratic style it is ${b}%. The firm has ${w} staff and each leaver costs £${g(c)}. How much does it save a year, in pounds?`, '이직이 줄어 아낀 돈을 구하세요.', w * (a - b) / 100 * c, `떠나는 사람이 ${n(w * (a - b) / 100)}명 줄어요. × £${g(c)} = £${g(w * (a - b) / 100 * c)}.`); },
f13: () => { const a = R(2, 9), b = R(2, 9), h = pk([2, 5, 10]); return N(`A field is ${a * 100} m by ${b * 100} m. Seed costs £${h} per hectare. 1 hectare = 10 000 m². What is the total cost, in pounds?`, '넓이를 헥타르로 바꾼 뒤 비용을 구하세요.', a * b * h, `${a * 100} × ${b * 100} = ${g(a * b * 10000)} m² = ${a * b} ha. × £${h} = £${a * b * h}.`); },
f14: () => { const a = R(2, 6), b = nz(-9, 9), x = nz(-5, 8); return N(`f(x) = ${a}x${sg(b)}. Solve f(x) = ${n(a * x + b)}.`, 'f(x)의 값에서 거꾸로 x를 구하세요.', x, `${a}x${sg(b)} = ${n(a * x + b)}을 풀어요. x = ${n(x)}이에요.`); },
f15: () => { const b = R(2, 4), a = b * R(9, 20), c = R(1, 2), d = b * R(9, 20); return N(`A graph shows a bike ride: ${a} km in the first ${b} hours, a rest of ${c} hour${c > 1 ? 's' : ''}, then ${d} km in ${b} hours. What is the average speed for the whole trip, in km/h? (2 decimal places)`, '쉰 시간까지 넣은 평균 속력을 구하세요.', r((a + d) / (2 * b + c)), `전체 거리 ${a + d} km ÷ 전체 시간 ${2 * b + c}시간 = ${n((a + d) / (2 * b + c))} km/h. 쉰 시간도 넣어요.`); },
f16: () => { const a = R(2, 6), b = R(1, 9), x = R(3, 12), e = R(1, a); return N(`Find the largest whole number that satisfies ${a}x + ${b} < ${a * x + b + e}.`, '조건에 맞는 가장 큰 자연수를 구하세요.', x, `양쪽에서 ${b}를 빼면 ${a}x < ${a * x + e}이고, x < ${n(x + e / a)}이에요. ${e === a ? `${x + 1} 자신은 안 들어가니` : '그보다 작은'} 가장 큰 자연수는 ${x}이에요.`); },
tb1: () => { const a = R(2, 5), b = R(2, 5), x = R(2, 6); return a === b ? RV.tb1() : N(`Solve ${F(a, 'x')} + ${F(b, 'x')} = ${F(a + b, x)}.`, '분모에 있는 x를 구하세요.', x, `왼쪽은 ${F(a + b, 'x')}예요. 분자가 같으니 분모도 같아서 x = ${x}예요.`); },
tb2: () => { const h = nz(-6, 6), k = nz(-9, 9); return N(`The minimum value of y = x²${sg(-2 * h, 'x')} + c is ${n(k)}. Find c.`, '가장 작은 값에서 거꾸로 c를 구하세요.', k + h * h, `(x${sg(-h)})² − ${h * h} + c라서 가장 작은 값은 c − ${h * h}예요. c = ${n(k)} + ${h * h} = ${n(k + h * h)}.`); },
tb3: () => { const t = pk([30, 45, 60]), h = R(4, 20), z = r(h / Math.sin(t * Math.PI / 180)); return N(`A ramp makes an angle of ${t}° with the ground and rises ${h} m. How long is the ramp, in metres? (2 decimal places)`, '비탈길의 길이를 구하세요.', z, `sin ${t}° = ${h} ÷ 길이. 길이 = ${h} ÷ sin ${t}° = ${n(z)} m예요.`); },
tb4: () => { const b = pk([2, 3, 5]), k = R(2, 4), x = R(1, 4); return N(`log<sub>${b}</sub>(${b ** k}x) = ${k + x}. Find x.`, '로그의 뜻으로 x를 구하세요.', b ** x, `${b ** k}x = ${b}${S(k + x)}이라 x = ${b}${S(x)} = ${b ** x}예요.`); },
tb5: () => { const a = R(2, 5), b = R(1, 9), x = R(1, 5); return N(`The gradient of y = ${a}x² + ${b}x at a point is ${2 * a * x + b}. What is the x-coordinate of the point?`, '기울기에서 거꾸로 x를 구하세요.', x, `미분하면 ${2 * a}x + ${b}. ${2 * a}x + ${b} = ${2 * a * x + b}에서 x = ${x}예요.`); },
fb2: () => { const x = R(2, 9), y = R(2, 9), a = R(2, 5); return N(`${a} pens and 3 pads cost £${a * x + 3 * y}. One pad costs £${y}. What does one pen cost, in pounds?`, '하나를 알 때 나머지를 구하세요.', x, `${a}p = ${a * x + 3 * y} − ${3 * y} = ${a * x}. p = £${x}예요.`); },
fb3: () => { const [a, b, c] = pk([[3, 4, 5], [5, 12, 13], [8, 6, 10], [8, 15, 17]]), k = R(2, 4); return N(`The vector (${a * k}, p) has magnitude ${c * k} and p > 0. Find p.`, '크기에서 거꾸로 성분을 구하세요.', b * k, `p² = ${c * k}² − ${a * k}² = ${b * b * k * k}이라 p = ${b * k}예요.`); },
fb4: () => { const A = R(2, 9) * 10, k = R(1, 5) / 10, t = R(2, 9); return N(`y = ${A}e${S(`${k}t`)}. Find t when y = ${n(A * Math.exp(k * t), 3)}. (1 decimal place)`, 'ln을 써서 t를 구하세요.', t, `${n(A * Math.exp(k * t), 3)} ÷ ${A} = ${n(Math.exp(k * t), 4)}. ln을 하면 ${k}t = ${n(k * t)}라서 t = ${t}예요.`, .06); },
fb5: () => { const a = R(2, 6), x = R(1, 4); return N(`∫ (${2 * a}x) dx from 0 to k is ${a * x * x}, and k > 0. Find k.`, '적분한 값에서 거꾸로 k를 구하세요.', x, `적분하면 ${a}k²이에요. ${a}k² = ${a * x * x}이라 k = ${x}예요.`); },
fb6: () => { const a = R(1, 9), d = R(2, 7), m = R(8, 25); return N(`An arithmetic sequence starts ${a}, ${a + d}, ${a + 2 * d}, … Which term is equal to ${a + (m - 1) * d}?`, '몇 번째 항인지 구하세요.', m, `${a} + (n − 1) × ${d} = ${a + (m - 1) * d}. n − 1 = ${m - 1}이라 n = ${m}이에요.`); },
x21: () => { const a = nz(-4, 4), b = R(1, 5); return N(`One root of x² + px + q = 0, with real p and q, is ${n(a)} + ${co(b, 'i')}. Find p + q.`, '켤레근을 써서 p + q를 구하세요.', -2 * a + a * a + b * b, `두 근의 합은 ${n(2 * a)}라 p = ${n(-2 * a)}. 곱은 ${a * a} + ${b * b} = ${a * a + b * b}라 q = ${a * a + b * b}예요. 더하면 ${n(-2 * a + a * a + b * b)}.`); },
x6: () => { const m = R(5, 20), k = R(1, 4); return N(`Find the sum of (r² − ${co(k, 'r')}) from r = 1 to ${m}.`, '시그마 공식으로 합을 구하세요.', m * (m + 1) * (2 * m + 1) / 6 - k * m * (m + 1) / 2, `Σr² = ${m * (m + 1) * (2 * m + 1) / 6}, Σr = ${m * (m + 1) / 2}. ${m * (m + 1) * (2 * m + 1) / 6} − ${k} × ${m * (m + 1) / 2} = ${n(m * (m + 1) * (2 * m + 1) / 6 - k * m * (m + 1) / 2)}.`); },
x22: () => { const a = R(2, 5), b = R(2, 4); return N(`Find the coefficient of x² in the Maclaurin series of e${S(`${a}x`)} cos ${b}x.`, '두 급수를 곱해서 x²의 계수를 구하세요.', (a * a - b * b) / 2, `e${S(`${a}x`)}에서 ${a * a}/2, cos ${b}x에서 −${b * b}/2가 와요. 더하면 ${n((a * a - b * b) / 2)}이에요.`); },
x7: () => { const k = R(2, 9); return N(`Given that sinh x = ${F(k * k - 1, 2 * k)}, find the value of e${S('x')}.`, '정의를 써서 e의 x제곱을 구하세요.', k, `e${S('x')} = sinh x + cosh x예요. cosh x = ${F(k * k + 1, 2 * k)}이라 더하면 ${k}예요.`); },
x23: () => { const k = R(2, 15), z = Math.log(k + Math.sqrt(k * k - 1)); return N(`Solve cosh x = ${k} for x > 0. (3 decimal places)`, 'arcosh의 로그 꼴을 쓰세요.', r(z, 3), `x = ln(${k} + √${k * k - 1}) = ${n(z, 3)}이에요.`); },
x8: () => { const q = R(2, 9), t = pk([[3, .5], [6, Math.sqrt(3) / 2], [4, Math.SQRT1_2]]); return N(`A point has polar coordinates (${q}, π/${t[0]}). Find its x-coordinate. (2 decimal places)`, '극좌표를 x좌표로 바꾸세요.', r(q * t[1]), `x = r cos θ = ${q} × cos(π/${t[0]}) = ${n(q * t[1])}이에요.`); },
x24: () => { const a = R(2, 7); return N(`The area enclosed by r = a(1 + cos θ) is kπ. Find k when a = ${a}.`, '카디오이드의 넓이에서 k를 구하세요.', 1.5 * a * a, `½∫a²(1 + cos θ)² dθ를 0부터 2π까지 하면 3πa²/2예요. k = ${1.5 * a * a}예요.`); },
x25: () => { const a = R(1, 4), L = R(1, 5); return N(`The line y = ${pk([a])}x from x = 0 to x = ${L} is rotated through 2π about the x-axis. The curved surface area is π × k. Find k. (2 decimal places)`, '겉넓이를 구해서 k를 답하세요.', r(a * L * L * Math.sqrt(1 + a * a)), `2π∫y√(1 + ${a}²) dx = 2π × ${n(Math.sqrt(1 + a * a), 3)} × ${n(a * L * L / 2)}이에요. k = ${n(a * L * L * Math.sqrt(1 + a * a))}.`); },
x12: () => { const k = R(2, 5), b = R(2, 6) * k, y0 = b / k + nz(-3, 5); return N(`${F('dy', 'dx')} + ${k}y = ${b} and y = ${n(y0)} when x = 0. What value does y approach as x becomes large?`, '오래 지나면 y가 다가가는 값을 구하세요.', b / k, `일반해는 y = ${b / k} + Ce${S(`−${k}x`)}예요. 지수 부분이 0으로 가니 ${b / k}에 다가가요.`); },
x12b: () => { const k = R(2, 5), b = R(2, 6) * k, C = nz(-4, 6); return N(`${F('dy', 'dx')} + ${k}y = ${b} has the general solution y = ${b / k} + Ce${S(`−${k}x`)}. Find C if y = ${n(b / k + C)} when x = 0.`, '처음 조건으로 C를 구하세요.', C, `x = 0이면 지수가 1이에요. ${n(b / k + C)} = ${b / k} + C라서 C = ${n(C)}예요.`); },
c1: () => { const [s, a, b] = pk([['Cl', 35, 37], ['Cu', 63, 65], ['Br', 79, 81], ['Ga', 69, 71], ['B', 10, 11]]), p = R(4, 16) * 5, A = r((a * p + b * (100 - p)) / 100); return N(`Element ${s} has two isotopes, ${s}-${a} and ${s}-${b}. In a sample, A<sub>r</sub> = ${n(A)}. What is the percentage of ${s}-${a}?`, '상대원자질량에서 거꾸로 비율을 구하세요.', p, `${a}x + ${b}(100 − x) = ${n(A * 100)}이에요. x = ${p}%예요.`); },
c2: () => { const [f, m, x, t] = pk([['NaCl', 1, 1, 2], ['MgCl₂', 1, 2, 3], ['Al₂O₃', 2, 3, 5], ['Na₂O', 2, 1, 3], ['CaF₂', 1, 2, 3]]), k = pk([.1, .2, .25, .5, 2]); return N(`How many moles of ions are in ${k} mol of ${f}?`, '이온이 모두 몇 몰인지 구하세요.', r(k * t, 3), `${f} 하나에 이온이 ${m} + ${x} = ${t}개 있어요. ${k} × ${t} = ${n(k * t, 3)} mol이에요.`); },
c20: () => { const [f, b, l] = pk([['NH₃', 3, 1], ['H₂O', 2, 2], ['CH₄', 4, 0], ['NH₄⁺', 4, 0], ['H₃O⁺', 3, 1], ['PH₃', 3, 1], ['H₂S', 2, 2]]); return N(`Each lone pair reduces the tetrahedral angle of 109.5° by about 2.5°. Predict the bond angle in ${f}, in degrees.`, '비공유 전자쌍을 세어 결합각을 예상하세요.', 109.5 - 2.5 * l, `${f}에는 결합 ${b}쌍, 비공유 ${l}쌍이 있어요. 109.5 − 2.5 × ${l} = ${109.5 - 2.5 * l}°예요.`, .6); },
c21: () => { const y = pk([40, 50, 60, 75, 80]), m = pk([10, 20, 25, 40]); return N(`A reaction has a ${y}% yield. How many grams would be made at 100% yield, if ${n(m * y / 100)} g is actually made?`, '이론상의 질량을 거꾸로 구하세요.', m, `${n(m * y / 100)} ÷ ${y / 100} = ${m} g이에요.`); },
c23: () => { const a = R(20, 40) * 10, b = R(15, 30) * 10, c = R(10, 30) * 10; return N(`A + B → C has ΔH = −${a} kJ mol⁻¹. C → D has ΔH = +${b} kJ mol⁻¹. Find ΔH for D → A + B, in kJ mol⁻¹.`, '화살표의 방향을 보고 D → A + B의 ΔH를 구하세요.', a - b, `A + B → D는 −${a} + ${b} = ${n(b - a)}예요. 거꾸로 가니 부호를 바꿔 ${n(a - b)}이에요.`); },
c9: () => { const p = pk([10, 20, 25, 40, 50]), s = R(2, 8); return N(`${s} mol of X is heated and X ⇌ 2Y reaches equilibrium. ${p}% of X has reacted. How many moles of gas are there in total?`, '평형에 있는 기체의 전체 몰수를 구하세요.', r(s * (1 + p / 100)), `X는 ${n(s * (1 - p / 100))} mol 남고 Y는 ${n(2 * s * p / 100)} mol 생겨요. 더하면 ${n(s * (1 + p / 100))} mol이에요.`); },
c25: () => { const k = R(36, 52) / 10, ra = pk([.1, 1, 10]); return N(`A buffer contains a weak acid with pK<sub>a</sub> = ${k}. The ratio [A⁻] : [HA] is ${ra} : 1. Find the pH.`, '완충 용액의 pH를 구하세요.', r(k + Math.log10(ra)), `pH = pKₐ + log([A⁻]/[HA]) = ${k} + (${n(Math.log10(ra))}) = ${n(k + Math.log10(ra))}예요.`); },
c26: () => { const u = pk([['ethene', 28], ['propene', 42], ['chloroethene', 62.5]]), k = R(5, 40) * 100; return N(`A polymer chain of poly(${u[0]}) is made from ${g(k)} monomers. The M<sub>r</sub> of ${u[0]} is ${u[1]}. What is the M<sub>r</sub> of the chain?`, '고분자의 분자량을 구하세요. 첨가 중합이에요.', k * u[1], `첨가 중합은 빠져나가는 것이 없어요. ${g(k)} × ${u[1]} = ${g(k * u[1])}이에요.`); },
c41: () => { const k = R(2, 9); return N(`A peptide is made from ${k} amino acids in one chain. How many water molecules were removed?`, '펩타이드 결합이 생길 때 나온 물의 수를 구하세요.', k - 1, `${k}개를 이으면 이음매가 ${k - 1}개예요. 이음매마다 물이 하나 나와요.`); },
c42: () => { const [f, l, L, q] = pk([['[CuCl₄]', 4, -1, 2], ['[Fe(CN)₆]', 6, -1, 3], ['[Fe(CN)₆]', 6, -1, 2], ['[Co(NH₃)₆]', 6, 0, 3], ['[Ni(H₂O)₆]', 6, 0, 2], ['[CoCl₄]', 4, -1, 2]]), ch = q + l * L; return N(`What is the oxidation state of the metal in ${f}, if the charge on the complex ion is ${ch > 0 ? '+' : '−'}${Math.abs(ch)}?`, '금속의 산화수를 구하세요.', q, `리간드의 전하를 모두 더하면 ${n(l * L)}이에요. 금속의 산화수와 더해서 ${n(ch)}가 되어야 하니 금속은 +${q}예요.`); },
c43: () => { const w = R(20, 90), b = R(5, 60); return N(`The useful product of a reaction has a total M<sub>r</sub> of ${w} and the waste has a total M<sub>r</sub> of ${b}. Find the atom economy in per cent. (1 decimal place)`, '원자 경제성을 구하세요.', r(w / (w + b) * 100, 1), `${w} ÷ (${w} + ${b}) × 100 = ${n(w / (w + b) * 100, 1)}%예요.`, .06); },
bi8: () => { const k = R(2, 12); return N(`How many molecules of CO₂ are released when ${k} glucose molecules are fully respired with oxygen?`, '유산소 호흡으로 나오는 CO₂의 수를 구하세요.', 6 * k, `포도당 하나에서 연결 반응 2개, 크렙스 회로 4개가 나와 6개예요. ${k} × 6 = ${6 * k}.`); },
bi23: () => { const [s, c, o] = pk([['a lipid', 102, 145], ['glucose', 6, 6], ['a fatty acid', 18, 26]]), k = pk([1, 10, 20]); return N(`When ${s} is respired, ${o * k} cm³ of O₂ is used and ${c * k} cm³ of CO₂ is made. Find the respiratory quotient. (2 decimal places)`, '호흡률을 구하세요.', r(c / o), `RQ = 나온 CO₂ ÷ 쓴 O₂ = ${c * k} ÷ ${o * k} = ${n(c / o)}이에요. 지방은 0.7쯤, 탄수화물은 1이에요.`); },
bi24: () => { const a = R(24, 32) / 10, p = pk([10, 15, 20, 25]); return N(`A relaxed sarcomere is ${a} µm long. It shortens by ${p}%. What is its new length, in µm? (2 decimal places)`, '수축한 근절의 길이를 구하세요.', r(a * (1 - p / 100)), `${a} × ${1 - p / 100} = ${n(a * (1 - p / 100))} µm. 짧아진 것은 I band와 H zone이에요.`); },
bi25: () => { const a = R(80, 130) / 10, b = R(45, 60) / 10; return N(`Blood glucose falls from ${a} to ${b} mmol dm⁻³ after an insulin injection. What is the percentage decrease? (1 decimal place)`, '혈당이 몇 % 줄었는지 구하세요.', r((a - b) / a * 100, 1), `(${a} − ${b}) ÷ ${a} × 100 = ${n((a - b) / a * 100, 1)}%예요. 처음 값으로 나눠요.`, .06); },
bi13: () => { const t = R(4, 20) * 16, w = pk([[9, 'round and yellow'], [3, 'round and green'], [1, 'wrinkled and green']]); return N(`Two RrYy pea plants are crossed. R (round) and Y (yellow) are dominant and the genes are unlinked. Out of ${t} seeds, how many are expected to be ${w[1]}?`, '9 : 3 : 3 : 1에서 기대되는 수를 구하세요.', t / 16 * w[0], `${t} × ${w[0]}/16 = ${t / 16 * w[0]}개예요.`); },
bi13b: () => { const p = pk([[.5, 'AaBb × aabb', 'AaBb', .25], [.5, 'AaBb × AaBb', 'aabb', .0625], [.5, 'AaBb × AaBb', 'AaBb', .25], [.5, 'AaBB × AaBb', 'AaBB', .25]]); return N(`The genes A and B are unlinked. In the cross ${p[1]}, what is the probability that a child is ${p[2]}?`, '두 유전자를 따로 구해서 곱하세요.', p[3], `${p[2].slice(0, 2)}와 ${p[2].slice(2)}의 확률을 따로 구해 곱하면 ${p[3]}이에요.`); },
bb3: () => { const h = R(60, 90), s = pk([60, 70, 80]); return N(`A heart beats ${h} times a minute and pumps ${s} cm³ each time. How many dm³ does it pump in one minute?`, '1분 동안 내보내는 피를 dm³로 구하세요.', r(h * s / 1000), `${h} × ${s} = ${h * s} cm³ = ${n(h * s / 1000)} dm³이에요.`); },
bb5: () => { const e = R(2, 20) * 1000, p = pk([5, 10, 20]); return N(`Plants hold ${g(e)} kJ of energy. ${p}% passes to rabbits and ${p}% of that passes to foxes. How much energy reaches the foxes, in kJ?`, '두 단계를 지난 에너지를 구하세요.', r(e * p * p / 1e4), `${g(e)} × ${p / 100} × ${p / 100} = ${n(e * p * p / 1e4)} kJ이에요. 그래서 먹이사슬이 길지 못해요.`); },
bb2: () => { const m = R(2, 9) * 10, k = pk([4, 9]); return N(`Carbohydrate and protein give 4 kcal per gram and fat gives 9 kcal per gram. A snack has ${m} g of carbohydrate and ${k} g of fat. How many kcal does it give?`, '간식의 열량을 구하세요.', 4 * m + 9 * k, `${m} × 4 + ${k} × 9 = ${4 * m + 9 * k} kcal예요.`); },
cb1: () => { const a = R(5, 40), b = R(2, 30); return N(`${a} g of salt is dissolved in ${b * 10} g of water. What is the mass of the solution, in grams?`, '소금물 전체의 질량을 구하세요.', a + b * 10, `녹아도 사라지지 않아요. ${a} + ${b * 10} = ${a + b * 10} g이에요.`); },
cb3: () => { const [f, x] = pk([['Mg²⁺ and N³⁻', 5], ['Al³⁺ and O²⁻', 5], ['Ca²⁺ and Cl⁻', 3], ['K⁺ and S²⁻', 3], ['Al³⁺ and F⁻', 4]]); return N(`What is the total number of ions in one formula unit made from ${f}?`, '전하가 0이 되도록 식을 만들고 이온의 수를 모두 세세요.', x, `전하의 합이 0이 되게 개수를 맞추면 이온이 모두 ${x}개예요.`); },
cb6: () => { const v = R(10, 40), a = pk([1, 2, 3]); return N(`${v} cm³ of acid exactly neutralises ${v * a} cm³ of an alkali. How many cm³ of the alkali would neutralise ${v * 2} cm³ of the same acid?`, '산이 두 배이면 염기는 얼마나 필요할까요?', v * a * 2, `비가 그대로예요. 산이 두 배라 염기도 두 배, ${v * a * 2} cm³예요.`); },
zb1: () => { const s = R(10, 40), c = R(2, 9), q = R(20, 90); return N(`A baker buys ingredients for £${c} a cake and sells each cake for £${s}. How much value does the baker add by making ${q} cakes, in pounds?`, '케이크를 만들어 더한 가치를 구하세요.', (s - c) * q, `하나에 £${s - c}씩 더해요. × ${q} = £${(s - c) * q}. 월급과 가스비는 아직 안 뺐어요.`); },
zb2: () => { const d = R(20, 90) * 1000, i = R(5, 15) * 1000; return N(`A limited company fails with debts of £${g(d)}. A shareholder invested £${g(i)} and has savings of £80,000. What is the most the shareholder can lose, in pounds?`, '주주가 잃을 수 있는 가장 큰 돈을 구하세요.', i, `유한책임이라 넣은 돈 £${g(i)}까지만 잃어요. 저축은 안전해요.`); },
zb3: () => { const m = R(2, 20) * 10, s = pk([5, 10, 20, 25]), k = pk([2, 4, 5]); return N(`A firm has ${s}% of a £${m}m market. Its rival’s sales are £${n(m * s / 100 + k)}m. What is the rival’s market share, in per cent? (1 decimal place)`, '경쟁사의 시장 점유율을 구하세요.', r((m * s / 100 + k) / m * 100, 1), `${n(m * s / 100 + k)} ÷ ${m} × 100 = ${n((m * s / 100 + k) / m * 100, 1)}%예요.`, .06); },
zb5: () => { const a = R(2, 6), b = R(3, 8); return N(`A manager has ${a} supervisors. Each supervisor has ${b} workers. What is the manager’s span of control?`, '관리자의 관리 범위를 구하세요.', a, `관리 범위는 바로 아래 사람만 세요. ${a}명이에요. 그 아래 ${a * b}명은 세지 않아요.`); }
};
Object.assign(RV, {
k1b: () => { const a = R(2, 5), b = R(6, 9), t = pk([6, 8, 10]); return N(`In ${t} hours, a baker can make ${a * t} cakes or ${b * t} loaves. What is the opportunity cost of ${a} cakes, in loaves?`, `케이크 ${a}개를 만들 때 포기하는 빵의 수를 구하세요.`, b, `케이크 ${a}개에 한 시간이 들어요. 그 한 시간에 빵을 ${b}개 만들 수 있었어요.`); },
e6: () => { const a = R(12, 30), q = R(4, 15), d = pk([-1, 1, 2, 3]), b = a + d, m = b * (q + 1) - a * q; return m <= 0 ? RV.e6() : N(`The average cost of ${q} units is £${a}. The average cost of ${q + 1} units is £${b}. What is the marginal cost of the last unit, in pounds?`, '마지막 한 개의 한계비용을 구하세요.', m, `총비용의 차이예요. ${b} × ${q + 1} − ${a} × ${q} = ${b * (q + 1)} − ${a * q} = £${m}. ${d > 0 ? 'MC가 AC보다 커서 AC가 올라요.' : 'MC가 AC보다 작아서 AC가 내려가요.'}`); },
e4: () => { const a = R(40, 70), b = R(1, 3), c = R(2, 10), d = R(1, 3), x = R(1, 3), t = x * (b + d); return N(`MPB = MSB = ${a} − ${co(b, 'Q')} and MPC = ${c} + ${co(d, 'Q')}. Each unit causes an external cost of £${t}. By how many units must output fall from the market level to reach the social optimum?`, '시장의 양에서 바람직한 양까지 얼마나 줄여야 할까요?', x, `시장은 MPB = MPC에서 Q = ${n((a - c) / (b + d))}이고, 외부비용을 더하면 Q = ${n((a - c - t) / (b + d))}예요. 차이는 ${t} ÷ ${b + d} = ${x}예요.`); },
fb1: () => { const a = R(1, 4), b = R(1, 5), c = R(1, 5), k = R(2, 6); return N(`z = ${a} + ${co(b, 'i')} and w = ${c} + ki, where k is real. The real part of zw is ${n(a * c - b * k)}. Find k.`, 'zw의 실수부에서 k를 구하세요.', k, `i² = −1이라 실수부는 ${a} × ${c} − ${b}k예요. ${a * c} − ${b}k = ${n(a * c - b * k)}이라 k = ${k}예요.`); },
x2: () => { const [a, b, c] = pk([[3, 4, 5], [5, 12, 13], [8, 6, 10], [8, 15, 17], [7, 24, 25]]), s = pk([1, -1]); return N(`z = ${n(s * a)} + ki, where k > 0, and |z| = ${c}. Find k.`, '크기에서 거꾸로 허수부를 구하세요.', b, `(${n(s * a)})² + k² = ${c}²이에요. k² = ${c * c} − ${a * a} = ${b * b}라서 k = ${b}예요.`); },
c19: () => { const k = R(1, 4), E = []; let v = R(40, 70) * 10; for (let i = 0; i < 6; i++) { if (i === k) v = Math.round(v * (R(50, 70) / 10)); else if (i) v = Math.round(v * (R(16, 21) / 10)); E.push(v); } return N(`The first six ionisation energies of an element, in kJ mol⁻¹, are ${E.join(', ')}. How many electrons are in its outer shell?`, '갑자기 크게 뛰는 곳을 찾아 바깥 전자의 수를 구하세요.', k, `${k}번째에서 ${k + 1}번째로 갈 때 몇 배나 뛰어요. ${k + 1}번째 전자는 안쪽 껍질에서 떼는 것이라 바깥 전자는 ${k}개예요.`); },
c5: () => { const [e, k] = pk([['Na', 1], ['Mg', 2], ['Al', 3], ['Si', 4]]), c = R(2, 9) / 10; return N(`The formula of a chloride is ${e}Cl${k > 1 ? '₂₃₄'[k - 2] : ''}. How many moles of chlorine, as atoms or ions, are in ${c} mol of it?`, '염소가 몇 몰인지 구하세요.', r(c * k), `하나에 염소가 ${k}개예요. ${c} × ${k} = ${n(c * k)} mol이에요. 3주기에서 족이 늘면 염소도 늘어요.`); },
bi7: () => { const k = R(2, 12); return N(`Each turn of the Calvin cycle fixes one molecule of CO₂. How many turns are needed to make ${k} molecules of glucose?`, '포도당을 만드는 데 필요한 회전 수를 구하세요.', 6 * k, `포도당 하나에 탄소가 6개라 여섯 번 돌아요. ${k} × 6 = ${6 * k}번이에요.`); },
m1: () => { const p = nz(-7, 7), q = nz(-7, 7), w = R(0, 1); return N(`x² + bx + c = 0 has roots ${n(p)} and ${n(q)}. Find ${w ? 'b' : 'c'}.`, `두 근에서 거꾸로 ${w ? 'b' : 'c'}를 구하세요.`, w ? -(p + q) : p * q, `(x${sg(-p)})(x${sg(-q)}) = ${sq(-(p + q), p * q)}이에요. ${w ? `b는 근의 합의 부호를 바꾼 ${n(-(p + q))}` : `c는 근의 곱 ${n(p * q)}`}이에요.`); },
m3: () => { const A = R(2, 9) * 100, r1 = pk([2, 3, 4, 5, 8]), t = R(3, 12); return N(`£${A} grows by the same percentage each year and becomes £${n(A * (1 + r1 / 100) ** t)} after ${t} years. Find the yearly percentage rate. (1 decimal place)`, '거꾸로 이자율을 구하세요.', r1, `(1 + r)${S(t)} = ${n((1 + r1 / 100) ** t, 4)}예요. ${t}제곱근을 구하면 1 + r = ${n(1 + r1 / 100)}이라 ${r1}%예요.`, .06); },
m4: () => { const a = nz(-3, 3), b = nz(-5, 5), d = R(-6, 6), k = nz(-5, 5), v = a ** 3 + k * a * a + b * a + d; return N(`When x³ + kx²${sg(b, 'x')}${sg(d)} is divided by x${sg(-a)}, the remainder is ${n(v)}. Find k.`, '나머지에서 거꾸로 k를 구하세요.', k, `x = ${n(a)}을 넣으면 ${n(a ** 3)} + ${a * a === 1 ? '' : a * a}k${sg(b * a)}${sg(d)} = ${n(v)}이에요. 풀면 k = ${n(k)}예요.`); },
m6: () => { const k = R(4, 7), m = R(8, 30), L = Array.from({ length: k - 1 }, () => m + R(-5, 5)), x = m * k - L.reduce((a, b) => a + b); return N(`The mean of ${L.join(', ')} and one more number is ${m}. Find the missing number.`, '평균에서 거꾸로 빠진 수를 구하세요.', x, `전체 합은 ${m} × ${k} = ${m * k}예요. 아는 수의 합 ${m * k - x}를 빼면 ${n(x)}이에요.`); },
m7: () => { const a = R(3, 6) / 10, b = R(3, 6) / 10, c = R(1, 2) / 10, u = r(a + b - c); return N(`P(A) = ${a}, P(B) = ${b} and P(A or B) = ${u}. Find P(A and B).`, '둘 다 일어날 확률을 구하세요.', c, `P(A or B) = P(A) + P(B) − P(A and B)예요. ${n(a + b)} − ${u} = ${c}예요.`); },
m9: () => { const a = R(5, 14), C = pk([30, 40, 50, 70, 110]), b = R(5, 14), A = r(.5 * a * b * Math.sin(C * Math.PI / 180)); return N(`A triangle has area ${n(A)} cm². Two sides are ${a} cm and b cm with an angle of ${C}° between them. Find b. (1 decimal place)`, '넓이에서 거꾸로 한 변을 구하세요.', b, `${n(A)} = ½ × ${a} × b × sin ${C}°. b = ${n(2 * A)} ÷ (${a} × ${n(Math.sin(C * Math.PI / 180), 4)}) = ${b} cm예요.`, .06); },
m13: () => { const [x, y, c] = pk([[3, 4, 5], [6, 8, 10], [5, 12, 13], [4, 3, 5]]), a = R(1, 6), b = R(1, 6); return N(`The circle (x − ${a})² + (y − ${b})² = k passes through (${a + x}, ${b + y}). Find k.`, '원 위의 점으로 k를 구하세요.', c * c, `점을 넣으면 ${x}² + ${y}² = ${c * c}이에요. 반지름은 ${c}예요.`); },
m10: () => { const a = R(1, 4), b = nz(-9, 9), x = nz(-5, 5); return N(`The gradient of y = ${a === 1 ? '' : a}x²${sg(b, 'x')} is ${n(2 * a * x + b)} at one point. Find the x-coordinate of this point.`, '기울기에서 거꾸로 x를 구하세요.', x, `미분하면 ${2 * a}x${sg(b)}. ${2 * a}x${sg(b)} = ${n(2 * a * x + b)}이라 x = ${n(x)}예요.`); },
m16: () => { const a = R(1, 6), m = R(2, 9) * 2; return N(`The line y = ${m}x + c is a tangent to y = x² + ${a}. Find c.`, '접선이 되도록 c를 구하세요.', a - m * m / 4, `기울기 2x = ${m}이라 x = ${m / 2}, y = ${m * m / 4 + a}예요. c = ${m * m / 4 + a} − ${m * m / 2} = ${n(a - m * m / 4)}이에요.`); },
m12: () => { const a = R(1, 4), b = R(1, 9), k = R(2, 6); return N(`∫ (${2 * a}x + ${b}) dx from 0 to k is ${a * k * k + b * k}, and k > 0. Find k.`, '적분한 값에서 거꾸로 k를 구하세요.', k, `${a === 1 ? '' : a}k² + ${b}k = ${a * k * k + b * k}을 풀어요. 양수인 답은 k = ${k}예요.`); },
m19: () => { const a = R(1, 5), b = a + R(1, 5), k = R(1, 3); return N(`A particle moves with v = ${k === 1 ? '' : k}t² − ${k * (a + b)}t + ${k * a * b}. At what time does it first come to rest?`, '처음으로 멈추는 시각을 구하세요.', a, `v = 0이면 (t − ${a})(t − ${b}) = 0이에요. 먼저 오는 것은 t = ${a}예요.`); },
n1: () => { const a = R(2, 5), b = R(1, 6), x = R(0, 2); return N(`y = (${a}x + ${b})³. Find the gradient at x = ${x}.`, '연쇄법칙으로 기울기를 구하세요.', 3 * a * (a * x + b) ** 2, `3(${a}x + ${b})² × ${a}에 x = ${x}을 넣으면 ${3 * a} × ${(a * x + b) ** 2} = ${3 * a * (a * x + b) ** 2}예요.`); },
n7: () => { const a = R(3, 8) / 10, b = R(2, 9) / 10; return N(`P(A) = ${a} and P(A and B) = ${n(a * b)}. Find P(B | A).`, 'A일 때 B의 확률을 구하세요.', b, `${n(a * b)} ÷ ${a} = ${b}예요. 아는 쪽인 P(A)로 나눠요.`); },
n8: () => { const p = pk([.2, .25, .4, .5, .6]), N1 = R(2, 10) * 20; return N(`X ~ B(n, p) has mean ${n(N1 * p)} and variance ${n(N1 * p * (1 - p))}. Find n.`, '평균과 분산에서 거꾸로 n을 구하세요.', N1, `분산 ÷ 평균 = 1 − p = ${n(1 - p)}이라 p = ${p}예요. n = ${n(N1 * p)} ÷ ${p} = ${N1}이에요.`); },
n9: () => { const s = pk([2, 4, 5, 10]), z = pk([-2, -1.5, 1, 1.5, 2]), m = R(40, 90); return N(`X is normal with standard deviation ${s}. The value ${n(m + z * s)} has z = ${n(z)}. Find the mean.`, 'z값에서 거꾸로 평균을 구하세요.', m, `평균 = x − zσ = ${n(m + z * s)} − (${n(z)}) × ${s} = ${m}이에요.`); },
n11: () => { const m = R(40, 90), e = R(10, 60) / 10; return N(`A 95% confidence interval for a mean is (${n(m - e)}, ${n(m + e)}). What was the sample mean?`, '신뢰구간에서 거꾸로 표본평균을 구하세요.', m, `표본평균은 구간의 한가운데예요. (${n(m - e)} + ${n(m + e)}) ÷ 2 = ${m}이에요.`); }
});
for (const [id, f] of Object.entries(RV)) { const u = id.replace(/^(x12|bi13|k1)b$/, '$1'); add(u, 'rv_' + id, f); }
/* IEN_SAFE70_V1: 확인 시험을 여러 번 보면 문제가 겹치던 두 단원(x23, x12)에 숫자가 바뀌는 문제를 더한다 */
for (const [u, k, f] of [
['x23', 'b', () => { const a = R(2, 6), b = R(1, 3), m = R(2, 4), e = m ** b, v = a * b * (e + 1 / e) / 2; return N(`Find the gradient of y = ${a} sinh ${co(b, 'x')} at x = ln ${m}. (3 significant figures)`, '미분한 다음 x = ln의 값을 넣으세요.', +v.toPrecision(3), `${F('dy', 'dx')} = ${a * b} cosh ${co(b, 'x')}이에요. x = ln ${m}이면 e${S(b === 1 ? 'x' : b + 'x')} = ${e}이라 cosh ${co(b, 'x')} = ${F(`${e} + ${F(1, e)}`, 2)}이고, 답은 ${+v.toPrecision(3)}이에요.`, Math.max(.011, v * .006)); }],
['x23', 'c', () => { const a = R(2, 6), c = R(1, 9), v = Math.asinh(c / a); return N(`Find the value of ∫ ${F('1', `√(x² + ${a * a})`)} dx from x = 0 to x = ${c}. (3 decimal places)`, 'arsinh로 적분하세요.', r(v, 3), `적분하면 arsinh(${F('x', a)})예요. arsinh(${F(c, a)}) − arsinh 0 = ln(${F(c, a)} + √(${F(c * c, a * a)} + 1)) = ${n(v, 3)}이에요.`); }],
['x23', 'd', () => { const [p, q] = pk([[1, 2], [1, 3], [3, 5], [4, 5], [1, 5], [2, 3], [3, 4], [5, 7]]), v = Math.atanh(p / q); return N(`Use the logarithmic form to find artanh(${F(p, q)}). (3 decimal places)`, 'artanh의 로그 꼴을 쓰세요.', r(v, 3), `artanh x = ${F(1, 2)} ln(${F('1 + x', '1 − x')})이에요. ${F(1, 2)} ln(${F(q + p, q - p)}) = ${n(v, 3)}이에요.`); }],
['x12', 'c', () => { const k = R(1, 3), m = R(1, 2), d = m + 1 + k, A = R(1, 4), C = R(1, 5), y1 = A + C, v = A * 2 ** (m + 1) + C / 2 ** k; return N(`${F('dy', 'dx')} + ${F(k === 1 ? 'y' : k + 'y', 'x')} = ${A * d}x${m === 1 ? '' : S(m)} and y = ${y1} when x = 1. Find y when x = 2. (3 significant figures)`, '적분인자를 써서 y를 구한 다음 x = 2를 넣으세요.', +v.toPrecision(3), `적분인자는 ${k === 1 ? 'x' : 'x' + S(k)}예요. y = ${A === 1 ? '' : A}x${S(m + 1)} + ${F(C, k === 1 ? 'x' : 'x' + S(k))}이고 x = 2이면 ${+v.toPrecision(3)}이에요.`, Math.max(.011, v * .006)); }]
]) add(u, 'rv_' + u + k, f);
/* ── 3. 그래프 읽기. 모눈 위에 그려서 값을 직접 읽는다 ── */
const V = ['var(--l1)', 'var(--l2)', 'var(--l3)'];
const plot = o => {
  const W = 360, H = o.h || 250, [x0, x1, xs] = o.x, [y0, y1, ys] = o.y, L = o.yl ? 46 : 36, Rr = 18, T = o.yl ? 26 : 12, B = o.xl ? 42 : 26, X = v => L + (v - x0) / (x1 - x0) * (W - L - Rr), Y = v => H - B - (v - y0) / (y1 - y0) * (H - B - T), c = v => +v.toFixed(1), line = (a, b, d, e, s) => `<line x1="${c(a)}" y1="${c(b)}" x2="${c(d)}" y2="${c(e)}" ${s}/>`, tx = (x, y, s, an = 'middle', z = 12) => `<text x="${c(x)}" y="${c(y)}" text-anchor="${an}" font-size="${z}" fill="var(--ink)">${s}</text>`;
  let s = ''; const ax = x0 <= 0 && x1 >= 0 ? 0 : x0, ay = y0 <= 0 && y1 >= 0 ? 0 : y0;
  for (let v = x0; v <= x1 + 1e-9; v += xs) { v = r(v, 4); if (!o.nx) s += line(X(v), Y(y0), X(v), Y(y1), 'stroke="var(--line)" stroke-width="1"'); if (!o.nxt && (v || x0 === 0) && !(o.skip && Math.round((v - x0) / xs) % o.skip)) s += tx(X(v), Y(y0 < 0 ? ay : y0) + 15, n(v, 3)); }
  for (let v = y0; v <= y1 + 1e-9; v += ys) { v = r(v, 4); if (!o.ny) s += line(X(x0), Y(v), X(x1), Y(v), 'stroke="var(--line)" stroke-width="1"'); if (!o.nyt && v !== 0 && !(o.yk && Math.round(v / ys) % o.yk)) s += tx(X(x0 < 0 ? ax : x0) - 5, Y(v) + 4, n(v, 3), 'end'); }
  if (!o.nyt && y0 === 0 && x0 === 0) s += tx(X(0) - 5, Y(0) + 4, '0', 'end');
  s += line(X(x0), Y(ay), X(x1), Y(ay), 'stroke="var(--ink)" stroke-width="1.6"') + line(X(ax), Y(y0), X(ax), Y(y1), 'stroke="var(--ink)" stroke-width="1.6"');
  const clip = P => { const S2 = []; let cur = []; for (const q of P) { if (q[1] >= y0 - 1e-9 && q[1] <= y1 + 1e-9 && q[0] >= x0 - 1e-9 && q[0] <= x1 + 1e-9) cur.push(q); else { if (cur.length > 1) S2.push(cur); cur = []; } } if (cur.length > 1) S2.push(cur); return S2; };
  for (const A of o.A || []) s += `<polygon points="${A.map(q => c(X(q[0])) + ',' + c(Y(q[1]))).join(' ')}" fill="var(--g1)" stroke="none"/>`;
  (o.L || []).forEach((l, i) => { const P = typeof l.f === 'function' ? Array.from({ length: 161 }, (_, k) => { const x = (l.a ?? x0) + ((l.b ?? x1) - (l.a ?? x0)) * k / 160; return [x, l.f(x)]; }) : l.p; for (const Q of clip(P)) s += `<polyline points="${Q.map(q => c(X(q[0])) + ',' + c(Y(q[1]))).join(' ')}" fill="none" stroke="${V[l.c ?? i % 3]}" stroke-width="2.4"${l.d ? ' stroke-dasharray="6 4"' : ''} stroke-linejoin="round"/>`; if (l.n) { const q = l.at || P[P.length - 1]; s += `<text x="${c(X(q[0]))}" y="${c(Y(q[1]) - 6)}" text-anchor="${l.an || 'end'}" font-size="13" font-weight="600" fill="${V[l.c ?? i % 3]}" stroke="var(--land)" stroke-width="3" paint-order="stroke">${l.n}</text>`; } });
  for (const d of o.D || []) s += `<circle cx="${c(X(d[0]))}" cy="${c(Y(d[1]))}" r="${d[3] || 4}" fill="var(--ink)"/>` + (d[2] ? `<text x="${c(X(d[0]) + 8)}" y="${c(Y(d[1]) - 8)}" font-size="13" font-weight="600" fill="var(--ink)" stroke="var(--land)" stroke-width="3" paint-order="stroke">${d[2]}</text>` : '');
  for (const b of o.bars || []) s += `<rect x="${c(X(b[0]))}" y="${c(Y(b[2]))}" width="${c(X(b[1]) - X(b[0]))}" height="${c(Y(0) - Y(b[2]))}" fill="var(--g1)" stroke="var(--l1)"/>` + (b[3] ? tx((X(b[0]) + X(b[1])) / 2, Y(0) + 15, b[3]) : '');
  if (o.xl) s += tx(W - Rr, H - 6, o.xl, 'end'); if (o.yl) s += tx(4, 13, o.yl, 'start');
  return `<svg class="graph" style="margin-bottom:10px" viewBox="0 0 ${W} ${H}" role="img" aria-label="${(o.al || `Graph. x-axis from ${n(x0)} to ${n(x1)}, y-axis from ${n(y0)} to ${n(y1)}.`).replace(/"/g, '')}">${s}</svg>`;
};
const MC = (q, ko, right, wrong, how) => ({ q, ko, how, opts: shuf([{ t: right, r: true }].concat([...new Set(wrong)].filter(t => t !== right).slice(0, 3).map(t => ({ t, r: false })))) });
const GX = { x: [-5, 5, 1], y: [-6, 6, 1], h: 300 }, QK = '그래프의 눈금을 직접 읽으세요.';
const GQ = {
f9: () => { const m = nz(-3, 3), c = R(-3, 3), a = R(0, 1); return a ? N(`${plot({ ...GX, L: [{ f: x => m * x + c }] })}What is the gradient of this line?`, '두 점을 골라 세로 ÷ 가로를 구하세요.', m, `오른쪽으로 1 갈 때 ${m > 0 ? '위로' : '아래로'} ${Math.abs(m)} 가요. 기울기는 ${n(m)}이에요.`) : MC(`${plot({ ...GX, L: [{ f: x => m * x + c }] })}Which equation matches this line?`, '기울기와 y축과 만나는 높이를 읽으세요.', `y = ${co(m, 'x')}${sg(c)}`, [`y = ${co(-m, 'x')}${sg(c)}`, `y = ${co(m, 'x')}${sg(c ? -c : 1)}`, `y = ${co(-m, 'x')}${sg(c ? -c : 1)}`, `y = ${co(m + 4, 'x')}${sg(c)}`], `기울기는 ${n(m)}, y축과는 ${n(c)}에서 만나요.`); },
f14: () => { const h = R(-2, 2), k = R(-4, 1), x = h + pk([-2, -1, 1, 2]); return N(`${plot({ ...GX, L: [{ f: x => (x - h) ** 2 + k, n: 'y = f(x)', at: [4.8, 5] }] })}Use the graph to find f(${n(x)}).`, `x = ${n(x)}에서 위아래로 가서 높이를 읽으세요.`, (x - h) ** 2 + k, `x = ${n(x)}일 때 그래프의 높이는 ${n((x - h) ** 2 + k)}예요. f(${n(x)})는 높이를 묻는 말이에요.`); },
f15: () => { const a = R(1, 3), b = R(1, 2), v = R(1, 4) * 10, w = R(1, 3) * 10, c = R(1, 2), P = [[0, 0], [a, a * v], [a + b, a * v], [a + b + c, a * v + c * w]], q = R(0, 1), Y = Math.ceil((a * v + c * w) / 20) * 20; return N(`${plot({ x: [0, 8, 1], y: [0, Math.max(Y, 40), Y > 100 ? 20 : 10], xl: 'Time (hours)', yl: 'Distance (km)', L: [{ p: P }] })}${q ? 'For how many hours did the cyclist stop?' : 'What was the speed in the first part of the ride, in km/h?'}`, q ? '거리가 안 변하는 부분을 찾으세요.' : '첫 부분의 기울기를 구하세요.', q ? b : v, q ? `${a}시간부터 ${a + b}시간까지 평평해요. ${b}시간 쉬었어요.` : `${a}시간에 ${a * v} km를 갔어요. ${a * v} ÷ ${a} = ${v} km/h예요.`); },
f12: () => { const v = [R(1, 9), R(1, 9), R(1, 9), R(1, 9), R(1, 9)], S1 = v.reduce((a, b) => a + b); return N(`${plot({ x: [0, 5, 1], nx: 1, nxt: 1, y: [0, 10, 1], yl: 'Books read', bars: v.map((h, i) => [i + .2, i + .8, h, ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'][i]]), h: 230 })}Find the mean number of books read per day.`, '막대의 높이를 모두 읽고 평균을 구하세요.', r(S1 / 5), `${v.join(' + ')} = ${S1}. ÷ 5 = ${n(S1 / 5)}이에요.`); },
f16: () => { const a = R(-4, 3), l = R(0, 1), c = R(0, 1), sy = l ? (c ? '≤' : '<') : (c ? '≥' : '>'), X1 = v => 20 + (v + 5) * 32, svg = `<svg class="graph" viewBox="0 0 360 70" role="img" aria-label="Number line from −5 to 5"><line x1="10" y1="30" x2="350" y2="30" stroke="var(--ink)" stroke-width="1.6"/>${Array.from({ length: 11 }, (_, i) => `<line x1="${20 + i * 32}" y1="25" x2="${20 + i * 32}" y2="35" stroke="var(--ink)"/><text x="${20 + i * 32}" y="54" text-anchor="middle" font-size="12" fill="var(--ink)">${n(i - 5)}</text>`).join('')}<line x1="${X1(a)}" y1="30" x2="${l ? 12 : 348}" y2="30" stroke="var(--l1)" stroke-width="5"/><circle cx="${X1(a)}" cy="30" r="7" fill="${c ? 'var(--l1)' : 'var(--land)'}" stroke="var(--l1)" stroke-width="3"/></svg>`; return MC(`${svg}Which inequality does this number line show?`, '동그라미가 칠해졌는지, 어느 쪽인지 보세요.', `x ${sy} ${n(a)}`, ['<', '≤', '>', '≥'].map(z => `x ${z} ${n(a)}`), `${c ? '칠한 동그라미라 그 수도 들어가고' : '빈 동그라미라 그 수는 빠지고'}, 선이 ${l ? '왼쪽' : '오른쪽'}으로 가요.`); },
m1: () => { const p = R(-4, 0), q = R(1, 4), a = p * q < -6 ? -.5 : pk([1, -1]); if (Math.abs(a) < 1 || -p * q > 6) return GQ.m1(); const E = (u, v, s) => `y = ${s < 0 ? '−' : ''}${u === 0 ? 'x' : `(x${sg(-u)})`}(x${sg(-v)})`; return MC(`${plot({ ...GX, y: [-9, 9, 1], yk: 3, L: [{ f: x => a * (x - p) * (x - q) }] })}Which equation matches this curve?`, 'x축과 만나는 곳과 열린 방향을 보세요.', E(p, q, a), [E(p, q, -a), E(-p, -q, a), E(-p, -q, -a), E(p, -q, a)], `x축과 ${n(p)}, ${n(q)}에서 만나니 인수가 ${p ? `(x${sg(-p)})` : 'x'}와 (x${sg(-q)})예요. ${a > 0 ? '위로 열려 x²의 계수가 양수예요.' : '아래로 열려 x²의 계수가 음수예요.'}`); },
m2: () => { const p = R(-4, -1), q = R(1, 3), a = pk([1, -1]), w = R(0, 1), ins = a > 0 === !!w, I = `${n(p)} < x < ${n(q)}`, O = `x < ${n(p)} or x > ${n(q)}`; return MC(`${plot({ ...GX, y: [-12, 12, 2], L: [{ f: x => a * (x - p) * (x - q), n: 'y = f(x)', at: [a > 0 ? 4.9 : 4.9, a > 0 ? 10 : -9.4] }] })}For which values of x is f(x) ${w ? '<' : '>'} 0?`, `그래프가 x축보다 ${w ? '아래' : '위'}에 있는 곳을 찾으세요.`, ins ? I : O, [ins ? O : I, `x > ${n(q)}`, `x < ${n(p)}`], `x축과 ${n(p)}, ${n(q)}에서 만나요. ${w ? '아래' : '위'}에 있는 곳은 ${ins ? '두 점 사이' : '두 점의 바깥'}예요.`); },
m3: () => { const a = R(1, 3), b = pk([2, 3]), x = R(1, 2); return N(`${plot({ x: [0, 4, 1], y: [0, 20, 2], h: 280, L: [{ f: t => a * b ** t, n: 'y = A × bˣ', at: [1.7, 17] }], D: [[0, a], [x, a * b ** x]] })}The curve goes through (0, ${a}) and (${x}, ${a * b ** x}). Find b.`, '두 점을 식에 넣어 b를 구하세요.', b, `x = 0에서 A = ${a}예요. ${a} × b${S(x)} = ${a * b ** x}이라 b = ${b}예요.`); },
m5: () => { const P = shuf([-4, -3, -2, -1, 0, 1, 2, 3, 4]).slice(0, 5), q = [-2, -1, 0, 1, 2], i = R(0, 4), f = x => { const j = Math.min(3, Math.max(0, Math.floor(x + 2))); return P[j] + (P[j + 1] - P[j]) * (x + 2 - j); }; const inner = P[i]; if (Math.abs(inner) > 2) return GQ.m5(); return N(`${plot({ x: [-3, 3, 1], y: [-5, 6, 1], h: 300, L: [{ p: q.map((x, j) => [x, P[j]]), n: 'y = f(x)', at: [2.9, 5.1], an: 'end' }], D: q.map((x, j) => [x, P[j], '', 3.5]) })}Use the graph to find ff(${n(q[i])}).`, '안쪽 f부터 읽고, 그 값으로 한 번 더 읽으세요.', f(inner), `f(${n(q[i])}) = ${n(inner)}이고 f(${n(inner)}) = ${n(f(inner))}예요.`); },
m15: () => { const p = nz(-3, 3), q = pk([-2, -1, 1, 2].filter(x => x !== p)), a = pk([1, -1]), E = (u, v, s) => `y = ${s < 0 ? '−' : ''}(x${sg(-u)})(x${sg(-v)})²`; return MC(`${plot({ x: [-4, 4, 1], y: [-12, 12, 2], h: 290, L: [{ f: x => a * (x - p) * (x - q) ** 2 }] })}Which equation matches this curve?`, 'x축을 지나는 곳과 닿기만 하는 곳을 나누세요.', E(p, q, a), [E(q, p, a), E(p, q, -a), E(-p, -q, a), E(-q, -p, a)], `x = ${n(p)}에서는 x축을 지나고, x = ${n(q)}에서는 닿고 되돌아가요. 닿는 곳의 인수가 제곱이에요. 오른쪽 끝이 ${a > 0 ? '위' : '아래'}로 가서 계수는 ${a > 0 ? '양수' : '음수'}예요.`); },
m13: () => { const a = nz(-2, 2), b = nz(-2, 2), q = R(2, 3), P = Array.from({ length: 121 }, (_, i) => [a + q * Math.cos(i * Math.PI / 60), b + q * Math.sin(i * Math.PI / 60)]), E = (u, v, w) => `(x${sg(-u)})² + (y${sg(-v)})² = ${w}`; return MC(`${plot({ x: [-6, 6, 1], y: [-5, 5, 1], h: 302, L: [{ p: P }], D: [[a, b]] })}Which equation matches this circle?`, '중심의 좌표와 반지름을 읽으세요.', E(a, b, q * q), [E(-a, -b, q * q), E(a, b, q), E(-a, -b, q), E(a, -b, q * q)], `중심은 (${n(a)}, ${n(b)}), 반지름은 ${q}예요. 괄호 안은 부호가 반대이고 오른쪽은 반지름의 제곱 ${q * q}이에요.`); },
m14: () => { const A = R(1, 4), k = pk([1, 2, 3]), s = R(0, 1), F2 = s ? Math.sin : Math.cos, E = (a, b, z) => `y = ${a === 1 ? '' : a + ' '}${z ? 'sin' : 'cos'} ${b === 1 ? '' : b}x`; return MC(`${plot({ x: [0, 360, 30], skip: 3, y: [-5, 5, 1], h: 260, xl: 'x (degrees)', L: [{ f: x => A * F2(k * x * Math.PI / 180) }] })}Which equation matches this graph?`, '높이와 한 바퀴의 길이를 읽으세요.', E(A, k, s), [E(A, k, 1 - s), E(k === A ? A + 1 : k, k === A ? k : A > 3 ? 1 : A, s), E(A, k === 3 ? 1 : k + 1, s), E(A + 1, k, s)], `가장 높은 곳이 ${A}이고 360° 안에 ${k}번 되풀이해요. x = 0에서 ${s ? '0이라 sin' : '가장 높아서 cos'}이에요.`); },
m10: () => { const h = R(-1, 2), k = R(-4, 0), x = h + pk([-1, 1, 2, -2]) / 2, m = 2 * (x - h), y = (x - h) ** 2 + k; return N(`${plot({ ...GX, L: [{ f: t => (t - h) ** 2 + k }, { f: t => y + m * (t - x), d: 1 }], D: [[x, y, 'P']] })}The dashed line is the tangent at P. What is the gradient of the curve at P?`, '점선의 기울기를 읽으세요.', m, `곡선의 기울기는 그 점에서 그은 접선의 기울기예요. 점선은 오른쪽으로 1 갈 때 ${n(m)}만큼 변해요.`); },
m11: () => { const p = R(-4, -1), q = R(1, 4), a = pk([1, -1]), mx = R(0, 1), right = (a > 0) === !!mx ? p : q; return MC(`${plot({ ...GX, y: [-14, 14, 2], L: [{ f: x => a * (x - p) * (x - q), n: 'y = f′(x)', at: [4.9, a > 0 ? 11 : -12] }] })}This is the graph of the gradient function f′(x). At which x does f(x) have a ${mx ? 'maximum' : 'minimum'}?`, '이것은 f가 아니라 f′의 그래프예요. 0을 지나며 부호가 어떻게 바뀌는지 보세요.', `x = ${n(right)}`, [`x = ${n(right === p ? q : p)}`, `x = ${n((p + q) / 2)}`, 'There is no such point'], `f′이 ${mx ? '양수에서 음수로 바뀌면 최대' : '음수에서 양수로 바뀌면 최소'}예요. 그런 곳은 x = ${n(right)}이에요.`); },
m12: () => { const m = pk([1, 2]), c = R(1, 4), a = R(0, 2), b = a + R(2, 3), f = x => m * x + c; return N(`${plot({ x: [0, 6, 1], y: [0, 16, 2], h: 270, A: [[[a, 0], [a, f(a)], [b, f(b)], [b, 0]]], L: [{ f, n: `y = ${co(m, 'x')} + ${c}`, at: [3, f(3) + 2.6] }] })}Find the shaded area.`, '적분이나 사다리꼴로 색칠한 넓이를 구하세요.', (f(a) + f(b)) / 2 * (b - a), `${a}부터 ${b}까지 적분해요. 높이가 ${f(a)}와 ${f(b)}인 사다리꼴이라 ½ × (${f(a)} + ${f(b)}) × ${b - a} = ${n((f(a) + f(b)) / 2 * (b - a))}예요.`); },
m17: () => { const k = R(2, 4); return N(`${plot({ x: [-1, 5, 1], y: [-2, 18, 2], h: 280, A: [[[0, 0], ...Array.from({ length: 41 }, (_, i) => [k * i / 40, (k * i / 40) ** 2]), [k, k * k]]], L: [{ f: x => x * x, n: 'y = x²', at: [k * .7 + .25, (k * .7) ** 2 - 1.6], an: 'start', b: 4.2 }, { f: x => k * x, n: `y = ${k}x`, at: [k * .5, k * k * .5 + 1.4] }] })}Find the shaded area. (2 decimal places)`, '위에 있는 것에서 아래를 빼서 적분하세요.', r(k ** 3 / 6), `x = 0과 ${k}에서 만나요. ∫(${k}x − x²) dx = ${n(k ** 3 / 2)} − ${n(k ** 3 / 3)} = ${n(k ** 3 / 6)}이에요.`); },
m19: () => { const a = R(1, 3), b = R(1, 4), c = R(1, 3), v = R(2, 8), q = R(0, 2), T2 = a + b + c, Z = [[`What is the acceleration in the first ${a} second${a > 1 ? 's' : ''}, in m s⁻²? (2 decimal places)`, r(v / a), `속도 ÷ 시간 = ${v} ÷ ${a} = ${n(v / a)}이에요.`], ['How far does the particle travel in total, in metres?', (T2 + b) * v / 2, `그래프 아래의 넓이예요. 사다리꼴이라 ½ × (${T2} + ${b}) × ${v} = ${n((T2 + b) * v / 2)} m예요.`], [`What is the acceleration in the last ${c} second${c > 1 ? 's' : ''}, in m s⁻²? (2 decimal places)`, r(-v / c), `느려지니 음수예요. −${v} ÷ ${c} = ${n(-v / c)}이에요.`]][q]; return N(`${plot({ x: [0, 10, 1], y: [0, 10, 1], h: 260, xl: 't (s)', yl: 'v (m s⁻¹)', L: [{ p: [[0, 0], [a, v], [a + b, v], [T2, 0]] }] })}${Z[0]}`, '속도–시간 그래프에서 기울기는 가속도, 넓이는 거리예요.', Z[1], Z[2]); },
m6: () => { const s = R(1, 4) * 2, v = [s]; for (let i = 0; i < 4; i++) v.push(v[i] + R(1, 4) * 2); const q = R(0, 2), X1 = z => 20 + z * 9, k = [v[3] - v[1], v[4] - v[0], v[2]][q]; return v[4] > 34 ? GQ.m6() : N(`<svg class="graph" viewBox="0 0 360 110" role="img" aria-label="Box plot"><g stroke="var(--ink)" stroke-width="1.8" fill="var(--g1)"><line x1="${X1(v[0])}" y1="38" x2="${X1(v[4])}" y2="38"/><rect x="${X1(v[1])}" y="20" width="${X1(v[3]) - X1(v[1])}" height="36"/><line x1="${X1(v[2])}" y1="20" x2="${X1(v[2])}" y2="56"/><line x1="${X1(v[0])}" y1="28" x2="${X1(v[0])}" y2="48"/><line x1="${X1(v[4])}" y1="28" x2="${X1(v[4])}" y2="48"/><line x1="20" y1="76" x2="344" y2="76"/></g>${Array.from({ length: 19 }, (_, i) => `<line x1="${X1(i * 2)}" y1="72" x2="${X1(i * 2)}" y2="80" stroke="var(--ink)"/>${i % 2 ? '' : `<text x="${X1(i * 2)}" y="96" text-anchor="middle" font-size="12" fill="var(--ink)">${i * 2}</text>`}`).join('')}</svg>Find the ${['interquartile range', 'range', 'median'][q]}. (Each small mark is 2 units.)`, '상자그림에서 값을 읽으세요. 작은 눈금 하나가 2예요.', k, [`상자의 오른쪽 끝 ${v[3]}에서 왼쪽 끝 ${v[1]}을 빼면 ${k}예요.`, `양 끝의 차이 ${v[4]} − ${v[0]} = ${k}예요.`, `상자 안의 선이 가운데 값 ${k}예요.`][q]); },
n6: () => { const y = [R(1, 5), R(3, 8), R(5, 10), R(3, 9), R(1, 6)]; return N(`${plot({ x: [0, 4, 1], y: [0, 12, 1], h: 280, L: [{ p: y.map((v, i) => [i, v]), d: 1 }], D: y.map((v, i) => [i, v]) })}Use the trapezium rule with the five marked points to estimate the area under the curve from x = 0 to x = 4.`, '다섯 점의 높이를 읽고 사다리꼴 공식에 넣으세요.', (y[0] + y[4]) / 2 + y[1] + y[2] + y[3], `높이는 ${y.join(', ')}이고 h = 1이에요. ½ × (${y[0]} + ${y[4]} + 2 × ${y[1] + y[2] + y[3]}) = ${n((y[0] + y[4]) / 2 + y[1] + y[2] + y[3])}이에요.`); },
n9: () => { const a = pk([.8, 1]), b = pk([1.6, 2]), d = nz(-2, 2), P = (m, s) => x => 4 * Math.exp(-((x - m) ** 2) / 2 / s / s) / s, sw = R(0, 1), [A, B] = sw ? [[0, a], [d, b]] : [[0, b], [d, a]], bg = A[1] > B[1] ? 'A' : 'B', hi = A[0] > B[0] ? 'A' : 'B', o = (x, y) => `${x} has the higher mean and ${y} has the larger standard deviation`; return MC(`${plot({ x: [-6, 6, 1], y: [0, 6, 1], ny: 1, nyt: 1, h: 220, L: [{ f: P(...A), n: 'A', at: [A[0], P(...A)(A[0])], an: 'middle' }, { f: P(...B), n: 'B', at: [B[0], P(...B)(B[0])], an: 'middle' }] })}Two normal distributions are shown. Which statement is true?`, '가운데의 위치와 퍼진 정도를 따로 보세요.', o(hi, bg), ['AA', 'AB', 'BA', 'BB'].map(z => o(z[0], z[1])), `가운데가 더 오른쪽인 것은 ${hi}, 더 납작하고 넓은 것은 ${bg}예요. 넓을수록 표준편차가 커요.`); },
n10: () => { const k = R(0, 4), [v, g0, sl] = [['−0.95', -.95, -1], ['−0.6', -.6, -1], ['0', 0, 0], ['0.6', .6, 1], ['0.95', .95, 1]][k], ns = k % 4 ? 2 : .5; let P, ok = 0;
  for (let t = 0; t < 400 && !ok; t++) { P = Array.from({ length: 18 }, (_, i) => { const x = .7 + i * .5 + Math.random() * .3, e = (Math.random() + Math.random() + Math.random() - 1.5) * 2; return [x, sl ? 5 + sl * (x - 5) * .8 + e * (ns < 1 ? 1.1 : 3) : .5 + Math.random() * 9, '', 3.5]; }); if (P.some(q => q[1] < .2 || q[1] > 9.8)) continue; const mx = P.reduce((a, q) => a + q[0], 0) / 18, my = P.reduce((a, q) => a + q[1], 0) / 18, c = P.reduce((a, q) => a + (q[0] - mx) * (q[1] - my), 0) / Math.sqrt(P.reduce((a, q) => a + (q[0] - mx) ** 2, 0) * P.reduce((a, q) => a + (q[1] - my) ** 2, 0)); ok = Math.abs(c - g0) < (k % 4 ? .07 : .025); } if (!ok) return GQ.n10();
  return MC(`${plot({ x: [0, 10, 1], y: [0, 10, 1], nxt: 1, nyt: 1, h: 250, D: P })}Which value is the best estimate of the correlation coefficient?`, '방향과 모여 있는 정도를 보세요.', v, ['−0.95', '−0.6', '0', '0.6', '0.95'].filter(z => z !== v).sort(() => Math.random() - .5), `${sl ? `${sl > 0 ? '오른쪽으로 올라가서 양수' : '오른쪽으로 내려가서 음수'}이고, ${ns < 1 ? '직선에 아주 가까워서 크기가 1에 가까워요' : '흩어져 있어서 가운데쯤이에요'}.` : '올라가지도 내려가지도 않아서 0에 가까워요.'}`); },
t14: () => { const a = nz(-3, 3), b = nz(-3, 3), E = (u, v) => `y = f(x${sg(-u)})${sg(v)}`, f = x => x * x; return MC(`${plot({ x: [-6, 6, 1], y: [-5, 9, 1], h: 300, L: [{ f, n: 'y = f(x)', at: [-2.9, 8], an: 'end', d: 1 }, { f: x => f(x - a) + b }] })}The dashed curve is y = f(x). Which equation matches the solid curve?`, '얼마나 옆으로, 위아래로 옮겨졌는지 보세요.', E(a, b), [E(-a, b), E(a, -b), E(-a, -b), E(b, a)], `오른쪽으로 ${n(a)}, 위로 ${n(b)}만큼 옮겼어요. 옆으로 옮길 때는 괄호 안의 부호가 반대예요.`); },
t5: () => { const H = R(1, 3), A = pk([40, 80, 160]); return N(`${plot({ x: [0, 10, 1], y: [0, A, A / 8], h: 270, xl: 'Time (days)', yl: 'Mass (g)', L: [{ f: t => A * .5 ** (t / H) }] })}Use the graph to find the half-life, in days.`, '처음의 절반이 되는 시간을 읽으세요.', H, `처음 ${A} g의 절반은 ${A / 2} g이에요. 그때의 시간이 ${H}일이에요.`); },
t11: () => { const a = [R(-4, -1), R(-4, 4)], [p, q] = pk([[3, 4], [4, 3], [4, -3], [3, -4]]), b = [a[0] + p, a[1] + q]; if (Math.abs(b[1]) > 5 || b[0] > 5) return GQ.t11(); const w = R(0, 1); return w ? N(`${plot({ ...GX, L: [{ p: [a, b] }], D: [[...a, 'A'], [...b, 'B']] })}Find the magnitude of the vector AB.`, '가로와 세로로 얼마나 갔는지 읽으세요.', 5, `AB = (${n(p)}, ${n(q)})이라 √(${p * p} + ${q * q}) = 5예요.`) : MC(`${plot({ ...GX, L: [{ p: [a, b] }], D: [[...a, 'A'], [...b, 'B']] })}Which is the vector AB?`, 'A에서 B로 가는 방향이에요.', `(${n(p)}, ${n(q)})`, [`(${n(-p)}, ${n(-q)})`, `(${n(q)}, ${n(p)})`, `(${n(a[0] + b[0])}, ${n(a[1] + b[1])})`, `(${n(b[0])}, ${n(b[1])})`], `오른쪽으로 ${p}, ${q > 0 ? '위로' : '아래로'} ${Math.abs(q)} 가요.`); },
t12: () => { const u = R(1, 4), a = R(1, 2), t = R(2, 5), v = u + a * t; return N(`${plot({ x: [0, 8, 1], y: [0, 16, 2], h: 260, xl: 't (s)', yl: 'v (m s⁻¹)', A: [[[0, 0], [0, u], [t, v], [t, 0]]], L: [{ p: [[0, u], [8, u + 8 * a]] }] })}The velocity starts at ${u} m s⁻¹. Find the distance travelled in the first ${t} seconds, in metres.`, '색칠한 넓이가 거리예요.', (u + v) / 2 * t, `${t}초일 때 속도는 ${v}예요. ½ × (${u} + ${v}) × ${t} = ${n((u + v) / 2 * t)} m예요.`); },
x2: () => { const a = nz(-4, 4), b = nz(-4, 4); if (Math.abs(a) === Math.abs(b)) return GQ.x2(); const E = (u, v) => `${n(u)}${v < 0 ? ' − ' : ' + '}${Math.abs(v) === 1 ? '' : Math.abs(v)}i`, w = R(0, 1); return MC(`${plot({ ...GX, yl: 'Im', xl: 'Re', D: [[a, b, 'z']] })}The Argand diagram shows z. What is ${w ? 'z*' : 'z'}?`, '가로가 실수부, 세로가 허수부예요.', w ? E(a, -b) : E(a, b), [w ? E(a, b) : E(a, -b), E(b, a), E(-a, b), E(-a, -b)], `z = ${E(a, b)}예요.${w ? ` 켤레는 실수축에 비친 점이라 ${E(a, -b)}예요.` : ''}`); },
x18: () => { const a = nz(-2, 2), b = nz(-2, 2), q = R(2, 3), E = (u, v, w) => `|z${u < 0 ? ' + ' + -u : ' − ' + u}${v < 0 ? ' + ' : ' − '}${Math.abs(v) === 1 ? '' : Math.abs(v)}i| = ${w}`, P = Array.from({ length: 121 }, (_, i) => [a + q * Math.cos(i * Math.PI / 60), b + q * Math.sin(i * Math.PI / 60)]); return MC(`${plot({ x: [-6, 6, 1], y: [-5, 5, 1], h: 302, yl: 'Im', L: [{ p: P }], D: [[a, b]] })}Which equation gives this locus?`, '가운데 점까지의 거리가 일정한 점들이에요.', E(a, b, q), [E(-a, -b, q), E(a, -b, q), E(a, b, q * q), E(-a, b, q)], `가운데는 ${n(a)}${sg(b, 'i')}이고 반지름은 ${q}예요. |z − c|는 c까지의 거리예요.`); },
c8: () => { const k = pk([20, 40, 60, 80]), t = R(2, 6) * 10, V0 = r(k * (1 - Math.exp(-t / 25)), 0), w = R(0, 1); return w ? N(`${plot({ x: [0, 120, 10], skip: 2, y: [0, 100, 10], h: 270, xl: 'Time (s)', yl: 'Volume of gas (cm³)', L: [{ f: x => k * (1 - Math.exp(-x / 18)) }] })}What is the final volume of gas, in cm³?`, '평평해진 높이를 읽으세요.', k, `곡선이 평평해진 높이가 ${k} cm³예요. 반응물 하나가 다 쓰였어요.`, 1.1) : MC(`${plot({ x: [0, 120, 10], skip: 2, y: [0, 100, 10], h: 270, xl: 'Time (s)', yl: 'Volume of gas (cm³)', L: [{ f: x => 60 * (1 - Math.exp(-x / 30)), n: 'A', at: [30, 40] }, { f: x => (k === 60 ? 60 : k) * (1 - Math.exp(-x / 12)), n: 'B', at: [118, k === 60 ? 64 : k + 1] }] })}How is experiment B different from experiment A?`, '처음의 기울기와 마지막 높이를 따로 보세요.', k === 60 ? 'B is faster but makes the same amount of gas' : k > 60 ? 'B is faster and makes more gas' : 'B is faster at the start but makes less gas', ['B is faster but makes the same amount of gas', 'B is faster and makes more gas', 'B is faster at the start but makes less gas', 'B is slower and makes more gas'], `처음 기울기가 더 가팔라서 B가 빨라요. 마지막 높이는 A가 60, B가 ${k}이에요. ${k === 60 ? '촉매를 넣거나 온도를 올린 경우예요.' : '마지막 양은 모자라는 반응물의 몰수로 정해져요.'}`); },
c7: () => { const a = R(2, 5) * 10, p = a + R(3, 6) * 10, e = pk([a - 20, a + 20]), q = R(0, 1), g1 = (x, m, s) => Math.exp(-((x - m) ** 2) / s); return N(`${plot({ x: [0, 10, 1], nx: 1, nxt: 1, y: [0, 120, 10], h: 280, xl: 'Progress of reaction', yl: 'Enthalpy (kJ mol⁻¹)', L: [{ f: x => x < 5 ? a + (p - a) * Math.sin(Math.min(1, Math.max(0, (x - 2) / 3)) * Math.PI / 2) ** 2 : e + (p - e) * Math.cos(Math.min(1, Math.max(0, (x - 5) / 3)) * Math.PI / 2) ** 2 }], D: [[.15, a, 'reactants', 3], [9, e, '', 3]] })}${q ? 'What is ΔH for the reaction, in kJ mol⁻¹?' : 'What is the activation energy of the forward reaction, in kJ mol⁻¹?'}`, q ? '생성물의 높이에서 반응물의 높이를 빼세요.' : '반응물에서 꼭대기까지의 높이를 읽으세요.', q ? e - a : p - a, q ? `${e} − ${a} = ${n(e - a)}. ${e < a ? '내려가서 발열' : '올라가서 흡열'}이에요.` : `${p} − ${a} = ${p - a}예요. 0에서 재지 않고 반응물의 높이에서 재요.`); },
c25: () => { const k = R(0, 2), sg1 = (x, lo, hi, w) => lo + (hi - lo) / (1 + Math.exp(-(x - 25) / w)), T3 = [['strong acid and strong base', x => sg1(x, 1.5, 12.5, .5), 7], ['weak acid and strong base', x => sg1(x, 0, 0, 1) + (x < 25 ? 3 + 2.6 * (x / 25) + 3.1 * Math.exp((x - 25) / .5) : 12.5 - 3.8 * Math.exp(-(x - 25) / .6)), 8.7], ['strong acid and weak base', x => x < 25 ? 1.5 + .8 * (x / 25) + 2.8 * Math.exp((x - 25) / .5) : 10 - 2.2 * Math.exp(-(x - 25) / 4) - 2.7 * Math.exp(-(x - 25) / .5), 5.1]], t = T3[k], w = R(0, 1); return w ? MC(`${plot({ x: [0, 50, 5], skip: 2, y: [0, 14, 1], h: 290, xl: 'Volume of base added (cm³)', yl: 'pH', L: [{ f: t[1] }] })}Which acid and base could give this curve?`, '처음 pH와 갑자기 뛰는 곳의 가운데를 보세요.', `A ${t[0].replace('and ', 'and a ')}`, T3.map(z => `A ${z[0].replace('and ', 'and a ')}`).concat('A weak acid and a weak base'), `뛰는 부분의 가운데가 pH ${t[2]}쯤이에요. ${['7이면 둘 다 강해요.', '7보다 위면 염기가 강하고 산이 약해요.', '7보다 아래면 산이 강하고 염기가 약해요.'][k]}`) : MC(`${plot({ x: [0, 50, 5], skip: 2, y: [0, 14, 1], h: 290, xl: 'Volume of base added (cm³)', yl: 'pH', L: [{ f: t[1] }] })}Phenolphthalein changes at pH 8.3–10 and methyl orange at pH 3.1–4.4. Which is suitable here?`, '색이 바뀌는 pH가 가파른 부분에 들어가는지 보세요.', ['Both indicators', 'Phenolphthalein only', 'Methyl orange only'][k], ['Both indicators', 'Phenolphthalein only', 'Methyl orange only', 'Neither indicator'], ['가파른 부분이 길어서 둘 다 들어가요.', '가파른 부분이 7보다 위라 phenolphthalein만 맞아요.', '가파른 부분이 7보다 아래라 methyl orange만 맞아요.'][k]); },
c14: () => { const k = R(2, 6) * 100, a = pk([1, 2, 4, 5]), b = pk([1, 2, 4, 5, 8].filter(x => x !== a)); return N(`${plot({ x: [0, 10, 1], y: [0, 600, 100], h: 260, xl: 'Pressure (×100 kPa)', yl: 'Volume (cm³)', L: [{ f: p => k / p, a: .3 }], D: [[a, k / a]] })}The temperature is constant. The marked point is at ${a} × 100 kPa and ${n(k / a)} cm³. What is the volume at ${b} × 100 kPa, in cm³?`, 'pV가 일정한 것을 쓰세요.', r(k / b), `pV = ${a} × ${n(k / a)} = ${k}로 일정해요. ${k} ÷ ${b} = ${n(k / b)} cm³예요.`); },
bi2: () => { const o = R(7, 9) * 5, mx = R(6, 9) * 10, f = t => t <= o ? mx * Math.exp(-((t - o) ** 2) / 320) : mx * Math.max(0, 1 - ((t - o) / 20) ** 2), q = R(0, 1); return q ? N(`${plot({ x: [0, 70, 5], skip: 2, y: [0, 100, 10], h: 270, xl: 'Temperature (°C)', yl: 'Rate (arbitrary units)', L: [{ f }] })}What is the optimum temperature of this enzyme, in °C?`, '속도가 가장 큰 온도를 읽으세요.', o, `가장 높은 곳이 ${o}°C예요. 그 위에서는 변성되어 빠르게 느려져요.`, 1.1) : MC(`${plot({ x: [0, 70, 5], skip: 2, y: [0, 100, 10], h: 270, xl: 'Temperature (°C)', yl: 'Rate (arbitrary units)', L: [{ f }], D: [[o - 20, f(o - 20), 'P'], [o + 14, f(o + 14), 'Q']] })}Why is the rate low at Q?`, '가장 빠른 온도보다 높은 쪽이에요.', 'The active site has changed shape, so fewer substrates fit', ['The molecules move slowly, so there are few collisions', 'All the substrate has been used up', 'The enzyme molecules have been killed'], 'Q는 최적 온도보다 높아서 수소 결합이 끊기고 활성 자리의 모양이 변했어요. 효소는 생물이 아니라 “killed”라고 쓰면 안 돼요. 느린 움직임은 P의 까닭이에요.'); },
bi22: () => { const a = R(4, 6) * 10, b = a + R(2, 4) * 10, w = R(0, 1), f = m => x => m * (1 - Math.exp(-x / 14)); return MC(`${plot({ x: [0, 100, 10], skip: 2, y: [0, 100, 10], h: 280, xl: 'Light intensity (%)', yl: 'Rate of photosynthesis', L: [{ f: f(a), n: '0.04% CO₂', at: [98, a] }, { f: f(b), n: '0.10% CO₂', at: [98, b] }], D: [w ? [5, f(a)(5), 'X'] : [55, f(a)(55), 'X']] })}Which factor limits the rate at X on the 0.04% CO₂ curve?`, '빛을 늘리면 오르는지, CO₂를 늘리면 오르는지 보세요.', w ? 'Light intensity' : 'Carbon dioxide concentration', [w ? 'Carbon dioxide concentration' : 'Light intensity', 'Oxygen concentration', 'The mass of the leaf'], w ? 'X에서는 빛을 늘리면 바로 올라가요. 그래서 빛이 모자란 거예요.' : 'X에서는 빛을 늘려도 평평해요. CO₂를 늘린 곡선이 더 높으니 CO₂가 모자란 거예요.'); },
bi17: () => { const T1 = pk([.5, .6, .75, .8, 1]), P = [], one = x => { const u = (x % T1) / T1; return 20 + 90 * Math.exp(-((u - .35) ** 2) / .012); }; return N(`${plot({ x: [0, 3, .25], skip: 2, y: [0, 120, 20], h: 230, xl: 'Time (s)', yl: 'Pressure (mmHg)', L: [{ f: one }] })}The time from one peak to the next is ${T1} s. What is the heart rate, in beats per minute?`, '한 번 뛰는 데 걸리는 시간으로 1분에 몇 번인지 구하세요.', 60 / T1, `60 ÷ ${T1} = ${60 / T1}번이에요.`); },
bi10: () => { const k = R(0, 2), f = x => { const S3 = [[0, -70], [1, -70], [1.3, -55], [2, 40], [3, -70], [3.5, -80], [4.6, -70], [7, -70]]; let i = 0; while (i < S3.length - 2 && x > S3[i + 1][0]) i++; const [a, b] = [S3[i], S3[i + 1]]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); }, x = [1.7, 2.5, .5][k], Z = ['Na⁺ ions move into the axon', 'K⁺ ions move out of the axon', 'The sodium–potassium pump keeps the resting potential']; return MC(`${plot({ x: [0, 7, 1], y: [-90, 50, 20], h: 280, L: [{ f }], D: [[x, f(x), 'X']] })}The graph shows membrane potential (mV) against time (ms). What is mainly happening at X?`, '올라가는 중인지, 내려가는 중인지 보세요.', Z[k], Z.concat('Ca²⁺ ions enter the synaptic knob'), ['빠르게 올라가는 탈분극이에요. Na⁺ 통로가 열려 안으로 들어와요.', '내려가는 재분극이에요. K⁺이 밖으로 나가요.', '−70 mV에서 평평한 휴지 상태예요. 펌프가 이 차이를 지켜요.'][k]); },
bi20: () => { const k = R(0, 2), G1 = (m, s, h) => x => h * Math.exp(-((x - m) ** 2) / 2 / s / s), old = G1(0, 1.5, 3.5), nw = [G1(2.2, 1.4, 3.8), G1(0, .8, 5.2), x => G1(-2.6, .8, 3.4)(x) + G1(2.6, .8, 3.4)(x)][k], Z = ['Directional selection', 'Stabilising selection', 'Disruptive selection']; return MC(`${plot({ x: [-6, 6, 1], nxt: 1, nyt: 1, ny: 1, y: [0, 6, 1], h: 220, xl: 'Body size', yl: 'Number of individuals', L: [{ f: old, d: 1 }, { f: nw }] })}The dashed curve is the population before and the solid curve is after many generations. Which type of selection is this?`, '가운데가 옮겨졌는지, 좁아졌는지, 둘로 갈라졌는지 보세요.', Z[k], Z.concat('Genetic drift'), ['한쪽 끝이 유리해서 전체가 옮겨졌어요.', '가운데가 유리해서 좁아졌어요.', '양쪽 끝이 유리해서 둘로 갈라졌어요.'][k]); },
bi9: () => { const s = (x, p) => 100 * x ** 2.8 / (x ** 2.8 + p ** 2.8), w = R(0, 1), Z = ['High carbon dioxide in active muscle', 'Haemoglobin of a fetus']; return MC(`${plot({ x: [0, 14, 1], skip: 2, y: [0, 100, 10], h: 290, xl: 'Partial pressure of oxygen (kPa)', yl: 'Saturation (%)', L: [{ f: x => s(x, 3.6), n: 'Normal adult', at: w ? [3.9, 64] : [5, 58], an: w ? 'end' : 'start', c: 0 }, { f: x => s(x, w ? 5.4 : 2.4), n: 'X', at: w ? [6.4, 46] : [2.1, 46], an: w ? 'start' : 'end', c: 1 }] })}What could explain curve X?`, '곡선이 오른쪽으로 갔는지, 왼쪽으로 갔는지 보세요.', w ? Z[0] : Z[1], [w ? Z[1] : Z[0], 'A lower number of red blood cells', 'A faster heart rate'], w ? '오른쪽으로 가면 같은 산소 분압에서 산소를 더 잘 내놓아요. CO₂가 많은 근육에서 일어나는 보어 효과예요.' : '왼쪽으로 가면 산소를 더 잘 붙잡아요. 태아는 엄마의 피에서 산소를 받아야 해요.'); },
b5: () => { const c = pk([5, 10, 20]), q = R(2, 6), v = pk([5, 10]), f1 = c * q * 100, p = v + c, mxQ1 = 1000, M = p * mxQ1, st = M / 10, w = R(0, 1); return N(`${plot({ x: [0, 1000, 100], skip: 2, y: [0, M, st], h: 290, xl: 'Output (units)', yl: 'Cost and revenue (£)', L: [{ f: x => p * x, n: 'Total revenue', at: [760, p * 830], c: 0 }, { f: x => f1 + v * x, n: 'Total cost', at: [1000, f1 + v * 790 - M * .075], c: 1 }, { f: () => f1, d: 1, c: 2, n: 'Fixed cost', at: [1000, f1 - M * .07] }] })}${w ? `The firm makes ${q * 100 + 200} units. What is its margin of safety, in units?` : 'What is the break-even output, in units?'}`, '두 선이 만나는 곳을 읽으세요.', w ? 200 : q * 100, w ? `손익분기점은 ${q * 100}개예요. ${q * 100 + 200} − ${q * 100} = 200개예요.` : `총수입과 총비용이 만나는 곳이 ${q * 100}개예요. 그 오른쪽부터 이익이에요.`); },
b6: () => { const v = [R(1, 8), R(1, 8), R(1, 8), R(1, 8)], u = [R(1, 8), R(1, 8), R(1, 8), R(1, 8)], i = R(0, 3), M = ['Jan', 'Feb', 'Mar', 'Apr']; return N(`${plot({ x: [0, 4, 1], nx: 1, nxt: 1, y: [0, 10, 1], h: 240, yl: 'Inflow (left) and outflow (right), £000', bars: v.flatMap((a, k) => [[k + .12, k + .48, a, ''], [k + .5, k + .86, u[k], '']]) })}The four pairs of bars are for January to April. What is the net cash flow in ${['January', 'February', 'March', 'April'][i]}, in £000? Use a negative number if more money goes out.`, `${i + 1}월의 들어온 돈에서 나간 돈을 빼세요.`, v[i] - u[i], `${v[i]} − ${u[i]} = ${n(v[i] - u[i])}이에요. ${v[i] < u[i] ? '나간 돈이 더 많아요.' : ''}`); },
e2: () => { const p = R(3, 6), q = R(4, 6), b = pk([.5, 1]), w = R(0, 2), m = p + pk([-2, -1, 1, 2]), D1 = x => p - b * (x - q), S1 = x => p + b * (x - q), sh = Math.abs(p - m) / b * 2; return w ? N(`${plot({ x: [0, 12, 1], y: [0, 10, 1], h: 290, xl: 'Quantity (thousand)', yl: 'Price (£)', L: [{ f: D1, n: 'D', at: [q + 3.4 / b * (b === 1 ? .8 : .7), D1(q + 3.4 / b * (b === 1 ? .8 : .7)) + .4], an: 'start' }, { f: S1, n: 'S', at: [q + 3.4 / b * (b === 1 ? .8 : .7), S1(q + 3.4 / b * (b === 1 ? .8 : .7))], an: 'end' }, { f: () => m, d: 1, c: 2 }] })}The price is fixed at £${m} (dashed line). How large is the ${m < p ? 'shortage' : 'surplus'}, in thousand units?`, '점선에서 D와 S까지의 양을 각각 읽고 빼세요.', sh, `£${m}에서 D는 ${n(q + (p - m) / b)}, S는 ${n(q + (m - p) / b)}이에요. 차이는 ${n(sh)}천 개예요.`) : N(`${plot({ x: [0, 12, 1], y: [0, 10, 1], h: 290, xl: 'Quantity (thousand)', yl: 'Price (£)', L: [{ f: D1, n: 'D', at: [q + 2.4, D1(q + 2.4) + .4], an: 'start' }, { f: S1, n: 'S', at: [q + 2.4, S1(q + 2.4)], an: 'end' }] })}What is total revenue at the equilibrium, in £ thousand?`, '균형의 가격과 양을 읽어 곱하세요.', p * q, `£${p} × ${q}천 개 = £${p * q}천이에요.`); }
};
for (const [id, f] of Object.entries(GQ)) add(id, 'gq_' + id, f);
window.more55 = nj => { /* app.js의 생성기가 다 만들어진 다음에 부른다. nj는 숫자 뒤의 조사를 맞추는 nJ */
  J = s => typeof s !== 'string' ? s : nj(s).replace(/(\d)이라(?=[ ,.])/g, (m, d) => '2459'.includes(d) ? d + '라' : m).replace(/(\d)라(?=[ ,.])/g, (m, d) => '013678'.includes(d) ? d + '이라' : m);
  const bad = /^(s[TFPR](?=[a-z]+\d)|ln_|lw_|ck_|gq_|ca_|chN|ev|gr[A-Z])/, WHO = [['Ana', 'Ben', 'Chloe'], ['Dan', 'Eva', 'Finn'], ['Gina', 'Hugo', 'Ivy'], ['Jack', 'Kate', 'Leo'], ['Mia', 'Noah', 'Omar']];
  for (const u of UNITS) {
    // IEN_SAFE61_V1: 숫자 문제와 보기 문제가 번갈아 나오는 생성기가 있다. 하나도 못 찾으면 여러 번 더 본다. 안 그러면 가끔 이 단원의 ck_가 안 생기고 tidy가 그 오답 기록을 지운다
    const numQ = k => { try { const q = GEN[k](); return !q.opts && !q.parts && Number.isFinite(q.a) && !/<svg/.test(q.q); } catch (e) { return false; } }, Gs = (u.gen || []).filter(k => !bad.test(k));
    let G0 = Gs.filter(numQ); if (!G0.length) G0 = Gs.filter(k => { for (let i = 0; i < 40; i++) if (numQ(k)) return true; return false; }); if (!G0.length) continue;
    add(u.id, 'ck_' + u.id, () => {
      let q; for (let i = 0; i < 40; i++) { q = GEN[pk(G0)](); if (q && !q.opts && !q.parts && Number.isFinite(q.a) && q.a !== 0) break; q = null; } if (!q) q = { q: 'Work out 12 ÷ 4 + 2.', ko: '', a: 5, how: '나누기를 먼저 해요.' };
      const dp = +(/(\d) decimal place/.exec(q.q) || [0, Number.isInteger(q.a) ? 0 : 4])[1], f = v => { if (!dp && !Number.isInteger(v) && Math.abs(v) < 1e5) v = r(v, 3); const s = !dp && !Number.isInteger(v) && Math.abs(v) < 1e5 && Math.abs(v) >= .001 ? String(v) : Math.abs(v) >= 1e5 || (Math.abs(v) < .001 && v) ? v.toPrecision(4) : v.toFixed(Math.max(dp, Number.isInteger(r(v, dp)) ? 0 : dp)); return (dp === 4 || !/decimal place/.test(q.q) ? String(+s) : s).replace('-', '−').replace(/e([+−-]?)(\d+)/, (_, a, b) => ` × 10${S((a === '+' ? '' : a) + b)}`); };
      const int = Number.isInteger(q.a), prob = /P\(|probability/i.test(q.q) && q.a > 0 && q.a < 1, E = [...(prob ? [[1 - q.a, '1에서 뺀 값이에요. 반대 경우의 확률을 구했어요'], [1 - q.a, '1에서 뺀 값이에요. 반대 경우의 확률을 구했어요']] : []), [q.a * 10, '10배예요. 소수점이나 단위를 다시 봐야 해요'], [q.a / 10, '10분의 1이에요. 소수점이나 단위를 다시 봐야 해요'], [q.a * 2, '두 배예요. 나누기나 ½을 한 번 빠뜨렸을 수 있어요'], [q.a / 2, '절반이에요. 2를 곱하는 것을 빠뜨렸을 수 있어요'], ...(q.a < 0 ? [[-q.a, '부호가 반대예요'], [-q.a, '부호가 반대예요']] : []), ...(int && Math.abs(q.a) > 3 ? [[q.a + 1, '1만큼 커요. 마지막 계산을 다시 해 봐야 해요'], [q.a - 1, '1만큼 작아요. 마지막 계산을 다시 해 봐야 해요']] : [])].filter(e => !int || Number.isInteger(e[0]) || Math.abs(q.a) < 30).filter(e => !int || r(e[0], 3) === e[0]).filter(e => !prob || e[0] < 1).filter(e => { const v = +f(e[0]).replace('−', '-'); return !Number.isFinite(v) || Math.abs(v - e[0]) <= Math.abs(e[0]) * .06; });
      const used = new Set([f(q.a)]), W = []; for (const e of shuf(E)) { if (used.has(f(e[0])) || Math.abs(e[0] - q.a) <= Math.max(q.tol || .011, Math.abs(q.a) * .02)) continue; used.add(f(e[0])); W.push(e); }
      for (let k = 3; W.length < 2 && k < 40; k++) { const v = q.a * k, t = f(v); if (!used.has(t)) { used.add(t); W.push([v, `${k}배예요. 계산 중간에 수를 한 번 더 곱했어요`]); } } // 아주 드물게 틀린 답이 모자라면 멈췄다
      const nm = pk(WHO), none = W.length >= 3 && R(1, 5) === 1, who = R(0, 2), A = nm.map((_, i) => none ? W[i] : i === who ? [q.a, ''] : W.pop());
      return { q: `Three students answer this question.<br><b>${q.q}</b><br>${nm.map((m, i) => `${m}: ${f(A[i][0])}`).join('<br>')}<br>Who is right?`, ko: `직접 풀어서 세 답을 검산하세요. ${q.ko}`, how: `맞는 답은 ${f(q.a)}${/\d$/.test(f(q.a)) ? '이에요' : '이에요'}. ${q.how}${nm.map((m, i) => A[i][1] ? `<br>${m}의 답은 ${A[i][1]}.` : '').join('')}`, opts: nm.map((m, i) => ({ t: m, r: !none && i === who })).concat({ t: 'None of them', r: none }) };
    });
  }
};
/* ── 5. 문장 판단을 모든 단원으로, 상황 문제를 더 많이 ── */
{ const sbs = s => s.replace(/\b(K|M|pK)_([acrw])\b/g, '$1<sub>$2</sub>'); let id, O = {}; for (const l of BANK55.trim().split('\n')) { if (l[0] === '#') { id = l.slice(1).trim(); if (!BANK[id]) O[id] = BANK[id] = []; continue; } const x = l.split(' | ').map(s => sbs(s.trim())); if (x.length !== 3) throw new Error('bank55 ' + id + ' ' + l); if (O[id]) O[id].push(x); }
  const T1 = ['Which statement is correct?', 'Which of these is true?', 'Only one statement is right. Which one?'], F1 = ['Which statement is NOT correct?', 'Which of these is false?', 'Three statements are right. Which one is wrong?'];
  for (const [id, B] of Object.entries(O)) {
    add(id, 'sT' + id, () => { const [k, ...w] = shuf(B).slice(0, 4); return { q: pk(T1), ko: '맞는 문장을 고르세요.', opts: shuf([{ t: k[0], r: true }].concat(w.map(x => ({ t: x[1], r: false })))), how: k[2] + `<br><b>틀린 보기는 이렇게 고쳐요</b>${w.map(x => `<br><span lang="en">${x[0]}</span> ${x[2]}`).join('')}` }; });
    add(id, 'sF' + id, () => { const [k, ...w] = shuf(B).slice(0, 4); return { q: pk(F1), ko: '틀린 문장을 고르세요.', opts: shuf([{ t: k[1], r: true }].concat(w.map(x => ({ t: x[0], r: false })))), how: `${k[2]}<br>맞게 고치면: <span lang="en">${k[0]}</span>` }; });
  }
  const C = {}; for (const l of CASE55.trim().split('\n')) { const x = l.split('|').map(sbs); if (x.length !== 8) throw new Error('case55 ' + l); (C[x[0]] = C[x[0]] || []).push(x); }
  const some = s => s.replace(/\{([^{}]*~[^{}]*)\}/g, (_, a) => pk(a.split('~')));
  for (const [id, L] of Object.entries(C)) { let last; add(id, 'ca_' + id, () => { const x = last = pk(L.length > 1 ? L.filter(y => y !== last) : L); return { q: some(x[1]), ko: x[2], how: x[7], opts: shuf([{ t: x[3], r: true }].concat(x.slice(4, 7).map(t => ({ t, r: false })))) }; }); }
}




/* ── 6. EAP 훈련 문제 더하기 (engextra.js의 genEapDrillQRaw18이 부른다). 첫 보기가 정답이고 부르는 쪽에서 섞는다 ── */
window.EAP55 = (id, { t: [sub, obj, actor], a1, a2, ini, cap, ri, p }) => {
  const yr = ri(2016, 2025), y2 = yr - ri(2, 12), mk = (q, ko, opts, why) => ({ q, ko, opts, a: 0, why });
  const K = {
    tone: [
      () => { const [s, bad, good, x] = p([
        ['Many studies show that ___ of students work part-time.', 'loads', 'a large number', ['Many studies', 'show that', 'work part-time']],
        [`The cost of ${sub} is ___ high for some ${actor}.`, 'crazy', 'extremely', ['The cost of', 'is', 'for some']],
        [`The report does not ___ the effect on ${obj}.`, 'talk about', 'discuss', ['The report', 'does not', 'the effect on']],
        [`The plan for ${sub} was a ___ failure in one region.`, 'total', 'complete', ['The plan for', 'was a', 'in one region']],
        [`Several ${actor} ___ to change their behaviour.`, 'had a go at trying', 'attempted', ['Several', 'to change', 'their behaviour']],
        [`The survey was sent to ${actor}, ${obj.split(' ').length > 1 ? 'experts' : 'officials'} ___.`, 'and stuff like that', 'and similar groups', ['The survey', 'was sent', 'to']],
        [`The evidence on ${sub} is ___ weak.`, 'sort of', 'relatively', ['The evidence', 'on', 'is']],
        [`The early results were ___ for ${actor}.`, 'really bad', 'disappointing', ['The early', 'results', 'were']]]);
        return mk(`One part of this sentence is too informal for an essay. Which part?\n“${s.replace('___', bad)}”`, '에세이에 쓰기에 너무 구어체인 부분을 고르세요.', [bad, ...x], `“${bad}”가 구어체예요. “${good}”처럼 바꿔 쓰세요.`); },
      () => { const [w, g, x, s] = p([
        ['get', 'obtain', ['remove', 'predict', 'reject'], 'Researchers need to get permission before they collect data.'], ['find out', 'determine', ['conceal', 'recommend', 'assume'], 'The aim was to find out why costs had risen.'],
        ['show', 'demonstrate', ['invent', 'request', 'limit'], 'These figures show that demand is falling.'], ['a lot of', 'considerable', ['accurate', 'temporary', 'occasional'], 'The plan received a lot of support.'],
        ['get better', 'improve', ['expand', 'vary', 'repeat'], 'Results tend to get better with practice.'], ['get worse', 'deteriorate', ['decline to comment', 'accumulate', 'persist'], 'Air quality may get worse in summer.'],
        ['big', 'substantial', ['lengthy', 'obvious', 'recent'], 'There was a big change in policy.'], ['think about', 'consider', ['conclude', 'overlook', 'imagine'], 'The council should think about the long-term cost.'],
        ['set up', 'establish', ['arrange in order', 'maintain', 'inspect'], 'The government set up a new agency.'], ['go down', 'decrease', ['descend from', 'collapse', 'delay'], 'Prices are likely to go down next year.'],
        ['give', 'provide', ['offer up', 'permit', 'promise'], 'The data give a clear picture of the trend.'], ['help', 'facilitate', ['supervise', 'satisfy', 'require'], 'Online tools can help communication.'],
        ['so', 'therefore', ['however', 'otherwise', 'meanwhile'], 'The sample was small, so the findings are limited.'], ['but', 'however', ['moreover', 'therefore', 'similarly'], 'Costs fell, but quality did not improve.'],
        ['leave out', 'omit', ['abandon', 'overstate', 'postpone'], 'The authors leave out an important detail.'], ['keep', 'retain', ['obtain', 'restore', 'contain'], 'Firms want to keep skilled workers.'],
        ['look at', 'examine', ['admire', 'observe a rule', 'glance'], 'This essay will look at three causes.'], ['deal with', 'address', ['trade', 'avoid', 'announce'], 'The law was written to deal with this problem.']]);
        return mk(`Which word is the best replacement for “${w}” in an academic essay?\n“${s}”`, '뜻이 같으면서 에세이에 어울리는 말을 고르세요.', [g, ...x], `${w} → ${g}. 나머지는 격식은 있어도 뜻이 달라요.`); },
      () => { const [bad, good, x, why] = p([
        [`I think ${sub} should be supported.`, `There are good reasons to support ${sub}.`, [`In my view, I think ${sub} should be supported.`, `We should all support ${sub}, shouldn't we?`, `Everyone wants ${sub} to be supported.`], '1인칭을 빼고 근거가 있다는 말로 바꿔요. “모두”라고 하면 지나쳐요.'],
        [`Isn't it obvious that ${obj} matters?`, `The importance of ${obj} is widely recognised.`, [`Why wouldn't anyone care about ${obj}?`, `Obviously, ${obj} matters!`, `You know that ${obj} matters.`], '에세이에서는 독자에게 묻는 말 대신 서술문을 써요.'],
        [`You can see the change in Figure 2.`, `The change can be seen in Figure 2.`, [`Look at the change in Figure 2.`, `As you'll notice, Figure 2 has the change.`, `I can see the change in Figure 2.`], '독자를 you로 부르지 않고 수동태로 써요.'],
        [`People are fed up with long waiting times.`, `There is widespread dissatisfaction with long waiting times.`, [`People are sick of long waiting times.`, `Folks don't like long waiting times.`, `Long waiting times drive everyone mad.`], 'fed up, sick of는 구어체예요. 명사 dissatisfaction으로 바꿔요.'],
        [`The experiment went wrong because of the heat.`, `The experiment failed because of the high temperature.`, [`The experiment got messed up by the heat.`, `The experiment was a disaster, thanks to the heat.`, `The heat sadly ruined the whole thing.`], '감정을 섞지 않고 failed로 간단히 말해요.'],
        [`The writer goes on and on about money.`, `The writer repeatedly emphasises the financial cost.`, [`The writer never shuts up about money.`, `The writer keeps going on about money.`, `The writer is obsessed with money.`], '글쓴이를 비꼬지 않고 하는 일을 객관적으로 적어요.']]);
        return mk(`Which version is best for an academic essay?\n“${bad}”`, '같은 뜻을 학술적으로 바꾼 문장을 고르세요.', [good, ...x], why); },
      () => { const n = ri(12, 48), [good, x, why] = p([
        [`Attendance fell by ${n}% between ${y2} and ${yr}.`, ['Attendance fell quite a lot over the years.', 'Attendance really dropped in recent times.', 'Attendance went down by some amount.'], '에세이에서는 “많이”보다 숫자와 기간이 좋아요.'],
        [`In ${yr}, the scheme reached ${n * 10} ${actor}.`, [`The scheme reached tons of ${actor}.`, `The scheme was big among ${actor} at some point.`, `So many ${actor} used the scheme!`], '숫자와 시기가 있는 문장이 정확해요.'],
        [`The trial lasted ${ri(3, 9)} months and involved ${n * 5} ${actor}.`, [`The trial went on for ages with many ${actor}.`, `The trial was long and had enough ${actor}.`, `The trial took some time and involved people.`], 'for ages, enough 같은 말은 사람마다 다르게 읽어요.']]);
        return mk('Which sentence gives the most precise information?', '가장 정확한 정보를 주는 문장을 고르세요.', [good, ...x], why); }],
    harvard: [
      () => mk(`You read about ${a1}’s ${y2} study in a book by ${a2} (${yr}). You have not seen the original study. How should you cite it?`, '직접 읽지 않은 원문을 인용하는 방법(2차 인용)을 고르세요.', [`(${a1}, ${y2}, cited in ${a2}, ${yr})`, `(${a1}, ${y2})`, `(${a2}, ${y2}, cited in ${a1}, ${yr})`, `(${a1} and ${a2}, ${yr})`], `직접 읽은 것은 ${a2}의 책이에요. cited in으로 밝혀야 정직해요. 참고문헌 목록에는 ${a2}만 적어요.`),
      () => { const v = ri(4, 38), i = ri(1, 4), g = ri(10, 200), h = g + ri(8, 22), T = cap(sub), J = p(['Journal of Public Policy', 'Journal of Applied Economics', 'Education Review', 'Environment and Society']); return mk(`Which reference list entry for a journal article by ${a1}, ${ini} is complete and in the right order?`, '학술지 논문의 참고문헌 형식을 고르세요.', [`${a1}, ${ini} (${yr}) ‘${T}’, ${J}, ${v}(${i}), pp. ${g}–${h}.`, `${a1}, ${ini} (${yr}) ‘${T}’, pp. ${g}–${h}.`, `${ini} ${a1}, ${J}, ‘${T}’, ${v}(${i}), ${yr}.`, `‘${T}’ (${yr}), ${a1}, ${ini}, ${v}(${i}), ${J}.`], '저자, (연도), ‘논문 제목’, 학술지 이름, 권(호), 쪽 순서예요. 학술지 이름과 권·호가 빠지면 찾을 수 없어요.'); },
      () => { const o = p([['World Health Organization', 'Health report'], ['United Nations', 'Global trends'], ['Office for National Statistics', 'Population estimates'], ['World Bank', 'Development indicators']]), d = `${ri(1, 28)} ${p(['March', 'May', 'October', 'November'])} ${yr + 1}`; return mk(`Which reference list entry is best for a web page published by the ${o[0]} in ${yr}?`, '웹 자료의 참고문헌 형식을 고르세요.', [`${o[0]} (${yr}) ${o[1]}. Available at: [web address] (Accessed: ${d}).`, `[web address]`, `${o[1]}, from the internet, ${yr}.`, `Google (${yr}) ${o[1]}. (Accessed: ${d}).`], '기관이 저자가 돼요. 웹 자료는 바뀔 수 있어서 주소와 본 날짜(Accessed)를 함께 적어요. Google은 저자가 아니에요.'); },
      () => { const [s, r, why] = p([[`You put ${a1}’s idea into your own words.`, 1, '내 말로 바꿔도 아이디어는 그 사람 것이라 인용이 필요해요.'], [`You use a graph from a government report.`, 1, '그림과 표도 출처를 적어야 해요.'], [`You copy one sentence from ${a1} in quotation marks.`, 1, '따옴표만으로는 부족해요. 저자, 연도, 쪽수를 적어요.'], [`You mention a number that you found in ${a1}’s article.`, 1, '통계 숫자는 반드시 출처가 있어야 해요.'], ['You write that water boils at 100 °C at normal pressure.', 0, '누구나 아는 사실은 인용하지 않아도 돼요.'], ['You write that Paris is the capital of France.', 0, '누구나 아는 사실은 인용하지 않아도 돼요.'], ['You describe the results of your own survey.', 0, '내가 직접 모은 자료라 인용할 사람이 없어요. 방법은 밝혀요.'], ['You write your own conclusion at the end of the essay.', 0, '내 결론은 인용하지 않아요.']]); return mk(`Do you need a citation?\n“${s}”`, '인용 표시가 필요한지 판단하세요.', r ? ['Yes, because the information comes from someone else', 'No, because it is in your own essay', 'No, because you found it easily', 'Only if the lecturer asks for it'] : ['No, because it is common knowledge or your own work', 'Yes, every sentence needs a citation', 'Yes, because it is a fact', 'Yes, but only in the reference list'], why); },
      () => { const P = ['Smith', 'Davies', 'Chen', 'Patel', 'Okafor', 'Kim', 'Hussain', 'Taylor', 'Nguyen', 'Evans', 'Morris', 'Alvarez', 'Bennett', 'Wright', 'Clark'], s = new Set(); while (s.size < 4) s.add(p(P)); const Y = {}, L = [...s].sort(); L.forEach(x => { Y[x] = ri(2005, 2025); }); const e = x => `${x} (${Y[x]})`; return mk('You are writing the reference list. Which of these sources comes first?', '참고문헌 목록에서 맨 앞에 오는 것을 고르세요.', L.map(e), `참고문헌 목록은 연도가 아니라 저자 성의 알파벳 순서예요: ${L.join(' → ')}.`); },
      () => mk(`${a1} published two articles in ${yr}, and you use both. How do you show which one you mean?`, '같은 저자가 같은 해에 쓴 글 두 편을 구별하는 방법을 고르세요.', [`(${a1}, ${yr}a) and (${a1}, ${yr}b)`, `(${a1}, ${yr}) for both`, `(${a1} 1, ${yr}) and (${a1} 2, ${yr})`, `(${a1}, ${yr}) and (${a1}, ${yr + 1})`], '연도 뒤에 a, b를 붙이고 참고문헌 목록에도 똑같이 붙여요.'),
      () => { const [v, s, why] = p([['argues', `${a1} has a clear opinion and gives reasons for it.`, '의견과 이유가 있으니 argues예요.'], ['found', `${a1} did an experiment, and this was the result.`, '실험으로 알아낸 결과라 found예요.'], ['defines', `${a1} explains exactly what a term means.`, '용어의 뜻을 정하니 defines예요.'], ['admits', `${a1} accepts that there is a weakness in the study.`, '불리한 점을 인정하니 admits예요.'], ['recommends', `${a1} says what the government should do next.`, '무엇을 해야 한다고 권하니 recommends예요.'], ['questions', `${a1} doubts that an earlier theory is correct.`, '의심을 나타내니 questions예요.']]), all = ['argues', 'found', 'defines', 'admits', 'recommends', 'questions'].filter(x => x !== v); return mk(`${s} Which reporting verb fits best?\n“${a1} (${yr}) ___ …”`, '글쓴이가 한 일에 맞는 전달 동사를 고르세요.', [v, ...shuf(all).slice(0, 3)], why); }],
    link: [
      () => { const [q, o, why] = p([
        [`Prices rose in the north, ___ they fell in the south.`, ['whereas', 'therefore', 'because of', 'in addition'], '두 지역을 견주니 whereas예요.'],
        [`The scheme can continue ___ enough ${actor} take part.`, ['provided that', 'in spite of', 'so as to', 'as a result'], '조건을 나타내니 provided that이에요.'],
        [`The sample was very small. ___, the results are interesting.`, ['Even so', 'As a result', 'For example', 'In other words'], '약점이 있지만 그래도 흥미롭다는 뜻이라 Even so예요.'],
        [`Three groups were affected, ___ students, parents and teachers.`, ['namely', 'despite', 'whereas', 'therefore'], '세 그룹이 무엇인지 이름을 대니 namely예요.'],
        [`Costs are fixed in the short run. ___, they do not change with output.`, ['In other words', 'On the contrary', 'For example', 'Nevertheless'], '같은 뜻을 쉽게 다시 말하니 In other words예요.'],
        [`First, the samples were washed. ___, they were dried for one hour.`, ['Next', 'Overall', 'Otherwise', 'Although'], '순서를 나타내니 Next예요.'],
        [`The new rule cut waste, ___ reducing costs for ${actor}.`, ['thereby', 'although', 'whereas', 'despite'], '앞의 일이 뒤의 결과를 낳으니 thereby + -ing예요.'],
        [`Some experts support ${sub}. ___ reject the idea completely.`, ['Others', 'Another', 'The other one', 'Each other'], 'Some … Others …가 짝이에요.'],
        [`___ criticising ${actor}, the report suggests practical steps.`, ['Rather than', 'Although', 'Because', 'However'], '“~하는 대신”이라 Rather than + -ing예요.'],
        [`${cap(sub)} can be expensive. ___, a small trial would be sensible at first.`, ['For this reason', 'In contrast', 'Similarly', 'Nevertheless'], '비싸기 때문에 작은 시범이 낫다는 이유-결과예요.'],
        [`The effect was strong in cities. ___, it was weak in rural areas.`, ['In contrast', 'Therefore', 'In addition', 'That is'], '도시와 시골이 반대라 In contrast예요.'],
        [`___ the evidence is limited, it points in one direction.`, ['While', 'Despite', 'Due to', 'However'], '“~이지만”이고 뒤에 절이 오니 While이에요.'],
        [`The project ended early ___ a lack of funding.`, ['due to', 'because', 'since', 'so that'], '뒤가 명사구라 due to예요.'],
        [`To sum up, the benefits are clear. ___, the risks should not be ignored.`, ['At the same time', 'For instance', 'As a result', 'In particular'], '장점을 인정하면서 위험도 말하니 At the same time이에요.'],
        [`Several subjects lost students, ___ physics and music.`, ['in particular', 'in contrast', 'in conclusion', 'in case'], '그중 특히 두 과목을 짚으니 in particular예요.']]);
        return mk('Choose the best linking expression.\n“' + q + '”', '앞뒤 내용의 관계와 뒤에 오는 말의 형태를 함께 보세요.', o, why); },
      () => { const [w, rel] = p([['Furthermore', 'adding a point'], ['Consequently', 'showing a result'], ['Nevertheless', 'showing a contrast'], ['For instance', 'giving an example'], ['In summary', 'ending the discussion'], ['Similarly', 'showing that two things are alike'], ['Subsequently', 'showing what happened later'], ['Specifically', 'giving more exact detail']]), A = ['adding a point', 'showing a result', 'showing a contrast', 'giving an example', 'ending the discussion', 'showing that two things are alike', 'showing what happened later'].filter(x => x !== rel && !(rel === 'giving more exact detail' && x === 'giving an example')); return mk(`What is “${w}” used for?`, '연결어가 하는 일을 고르세요.', [rel, ...shuf(A).slice(0, 3)], `${w}: ${{ 'adding a point': '내용을 덧붙일 때', 'showing a result': '결과를 말할 때', 'showing a contrast': '앞과 반대되는 말을 할 때', 'giving an example': '예를 들 때', 'ending the discussion': '정리하며 마칠 때', 'showing that two things are alike': '비슷한 것을 견줄 때', 'showing what happened later': '그다음에 일어난 일을 말할 때', 'giving more exact detail': '더 자세히 말할 때' }[rel]} 써요.`); },
      () => { const [q, good, x, why] = p([
        [`The sample was small. The findings were useful.`, `Although the sample was small, the findings were useful.`, [`Although the sample was small, but the findings were useful.`, `Despite the sample was small, the findings were useful.`, `The sample was small, however the findings were useful.`], 'Although와 but은 함께 쓰지 않고, Despite 뒤에는 명사가 와요. however 앞에는 쉼표가 아니라 마침표나 세미콜론이 필요해요.'],
        [`Demand fell. Several firms closed.`, `Demand fell; as a result, several firms closed.`, [`Demand fell, as a result several firms closed.`, `Demand fell so that several firms closed down it.`, `Because demand fell, so several firms closed.`], 'as a result는 접속사가 아니라 앞에 세미콜론이나 마침표가 필요해요. Because와 so도 함께 쓰지 않아요.'],
        [`The law was strict. It was rarely enforced.`, `The law was strict; however, it was rarely enforced.`, [`The law was strict, however, it was rarely enforced.`, `The law was strict however it was rarely enforced.`, `Despite the law was strict, it was rarely enforced.`], '두 문장을 however로 이을 때는 앞에 세미콜론(또는 마침표), 뒤에 쉼표예요.'],
        [`The bridge was old. It was closed.`, `The bridge was closed because it was old.`, [`The bridge was closed because of it was old.`, `The bridge was old, therefore it was closed.`, `Because the bridge was old. It was closed.`], 'because 뒤에는 절이 와요. therefore 앞에 쉼표만 쓰면 안 되고, Because절만으로는 문장이 안 돼요.']]);
        return mk(`Which sentence joins these ideas correctly?\n${q}`, '문법과 문장 부호까지 맞는 문장을 고르세요.', [good, ...x], why); }],
    hedge: [
      () => { const [w, g, x, why] = p([['proves', 'suggests', ['guarantees', 'confirms beyond doubt', 'denies'], '연구 하나로 “증명”할 수는 없어요.'], ['will', 'is likely to', ['must always', 'can never', 'is certain to'], '미래는 확실하지 않으니 is likely to로 낮춰요.'], ['always', 'often', ['forever', 'never', 'invariably'], 'always와 invariably는 예외가 없다는 뜻이라 지나쳐요.'], ['is', 'appears to be', ['is definitely', 'has to be', 'cannot be'], 'appears to be는 근거로 볼 때 그런 것 같다는 뜻이에요.'], ['causes', 'is associated with', ['is the only cause of', 'always leads to', 'has nothing to do with'], '함께 나타났다는 것만으로 원인이라고 쓰지 않아요.'], ['all', 'most', ['every single', 'no', 'absolutely all'], '조사하지 않은 사람까지 all이라고 할 수 없어요.']]);
        const s = { proves: `One small study proves that ${sub} can affect ${obj}.`, will: `A new policy on ${sub} will change ${obj}.`, always: `Policies on ${sub} always affect ${obj}.`, is: `The link between ${sub} and ${obj} is weak.`, causes: `In this survey, support for ${sub} causes lower stress.`, all: `In this survey, all ${actor} supported ${sub}. (78% said yes.)` }[w];
        return mk(`The claim is too strong. Which change makes it suitable?\n“${s.replace(new RegExp('\\b' + w + '\\b'), '<u>' + w + '</u>')}”`, '밑줄 친 말을 근거의 세기에 맞게 바꾸세요.', [g, ...x], why); },
      () => { const a = ri(18, 46), b = a + ri(2, 4), n = ri(2, 5) * 10; const [q, o, why] = p([
        [`${a}% of the group with the new method passed, and ${b}% of the other group passed. Each group had ${n} people.`, ['The small difference may be due to chance.', 'The new method is clearly harmful.', 'The new method should be banned at once.', 'The two methods are exactly the same.'], `차이가 ${b - a}%p뿐이고 사람도 ${n}명씩이라 우연일 수 있어요.`],
        [`The survey was answered only by people who visited one website.`, ['The results may not represent the whole population.', 'The results are true for everyone in the country.', 'The results show that websites are unreliable.', 'The results prove that most people use the website.'], '답한 사람이 한쪽으로 치우쳤을 수 있어요. may not represent로 한계를 밝혀요.'],
        [`Ice cream sales and swimming accidents both rise in July.`, ['Another factor, such as hot weather, may explain both.', 'Ice cream causes swimming accidents.', 'Swimming accidents make people buy ice cream.', 'The two sets of figures must be wrong.'], '더운 날씨가 둘 다 늘렸을 거예요. 함께 늘었다고 원인은 아니에요.'],
        [`The model predicted demand well for ten years but failed during the 2020 pandemic.`, ['The model works well in normal conditions, but not in every situation.', 'The model has never worked.', 'The model is perfect and the data are wrong.', 'The model will never fail again.'], '잘 맞는 범위를 함께 적는 것이 정확해요.'],
        [`All five experts agreed, but all five work for the same company.`, ['Their agreement should be treated with caution.', 'The question is now settled.', 'The experts are lying.', 'Experts can never be trusted.'], '이해관계가 같으니 조심해요. 그렇다고 거짓이라고 단정하지도 않아요.'],
        [`The effect was found in mice. It has not been tested in people.`, ['It is not yet clear whether the same effect occurs in people.', 'The treatment works in people.', 'The treatment cannot work in people.', 'Tests on mice are always useless.'], '쥐에서 나온 결과를 사람에게 바로 옮길 수 없어요.']]);
        return mk('Which conclusion fits this evidence best?\n“' + q + '”', '근거가 보여 주는 만큼만 말한 결론을 고르세요.', o, why); },
      () => { const S = shuf([['is likely to', 3], ['will certainly', 4], ['may', 2], ['is unlikely to', 1]]); return p([0, 1]) ? mk(`Which version makes the strongest claim?`, '가장 강하게 주장하는 문장을 고르세요.', ['will certainly', ...S.map(x => x[0]).filter(x => x !== 'will certainly')].map(x => `The scheme ${x} reduce costs.`), 'will certainly > is likely to > may > is unlikely to 순서예요. 에세이에서는 근거가 아주 많을 때만 certainly를 써요.') : mk(`Which version is the most cautious about a possible benefit?`, '좋은 효과가 있을 수 있다고 하면서 가장 조심스럽게 말한 문장을 고르세요.', ['might', 'is likely to', 'will almost certainly', 'will'].map(x => `The scheme ${x} reduce costs.`), 'might는 가능성만 말해요. will로 갈수록 더 세져요.'); }],
    peel: [
      () => { const n = ri(20, 80) * 10, S = [`${cap(sub)} could bring benefits for ${actor}.`, `In a survey of ${n} ${actor}, more than half reported an improvement in ${obj}.`, `One reason may be that the change was introduced slowly.`], bad = p([`The survey was printed on recycled paper.`, `The capital city has a famous museum.`, `Many people enjoy reading reports at the weekend.`, `The first author was born near the coast.`]), i = ri(1, 3), L = S.slice(); L.splice(i, 0, bad); return mk(`Which sentence does not belong in this paragraph?\n` + L.map((x, k) => (k + 1) + '. ' + x).join('\n'), '주제에서 벗어난 문장을 고르세요.', [`Sentence ${i + 1}`, ...[1, 2, 3, 4].filter(k => k !== i + 1).map(k => `Sentence ${k}`)], `${i + 1}번은 문단의 주장과 관계가 없어요. 한 문단에는 한 가지 이야기만 담아요.`); },
      () => { const n = ri(20, 80) * 10, S = { P: `One advantage of ${sub} is the effect on ${obj}.`, E: `For example, ${a1} (${yr}) studied ${n} ${actor} and found a clear improvement.`, X: `This improvement may be explained by better planning.`, L: `Overall, this evidence supports wider use of the policy.` }, O = shuf(['P', 'E', 'X', 'L']), pos = k => 'ABCD'[O.indexOf(k)], r = ['P', 'E', 'X', 'L'].map(pos).join(' → '), w = new Set(); for (const t of [['E', 'P', 'X', 'L'], ['P', 'X', 'L', 'E'], ['L', 'E', 'P', 'X'], ['X', 'P', 'E', 'L']]) w.add(t.map(pos).join(' → ')); return mk(`Put the sentences in the best order.\n` + O.map((k, i) => 'ABCD'[i] + '. ' + S[k]).join('\n'), '문단이 자연스럽게 이어지는 순서를 고르세요.', [r, ...shuf([...w]).slice(0, 3)], '주장(One advantage) → 근거(For example) → 설명(This improvement) → 마무리(Overall) 순서예요. This가 가리키는 말이 앞에 있어야 해요.'); },
      () => mk(`An essay paragraph gives three examples of how ${sub} changed ${obj}. Which topic sentence fits best?`, '문단 전체를 담는 첫 문장을 고르세요.', [`There is evidence that ${sub} can influence ${obj}.`, `For example, one city tried this in ${yr}.`, `This essay has three paragraphs.`, `${cap(obj)} can be measured in many different ways.`], '주제문은 문단 전체를 담아야 해요. 예 하나, 글의 구조 안내, 다른 이야기는 주제문이 아니에요.'),
      () => { const [s, r, x, why] = p([[`Some critics argue that ${sub} can be too expensive.`, `However, the long-term savings may be greater than the initial cost.`, [`Moreover, the cost is very high and keeps rising.`, `Therefore, the critics are bad people.`, `For example, the critics wrote this in ${yr}.`], '반론을 소개한 다음 However로 답해요. 상대를 공격하지 않아요.'], [`It could be claimed that ${actor} do not need more support.`, `This view, however, overlooks those with the lowest incomes.`, [`This view is stupid and should be ignored.`, `In addition, they really do not need support.`, `The claim was made on a Tuesday.`], '상대 의견에서 빠진 점을 짚어 반박해요.'], [`One objection is that the data come from a single city.`, `Nevertheless, similar results have been reported in other regions.`, [`As a result, the data are perfect.`, `Similarly, the city is very large.`, `That objection makes no sense at all.`], '한계를 인정하고 다른 근거로 답해요.']]); return mk(`Which sentence answers this counter-argument best?\n“${s}”`, '반론에 답하는 가장 좋은 문장을 고르세요.', [r, ...x], why); },
      () => { const [q, r, x, why] = p([['an introduction', `This essay will examine the effects of ${sub} on ${obj}.`, [`In conclusion, both effects are important.`, `A second survey of ${ri(20, 90) * 10} people found the opposite.`, `These results were shown in Table 3.`], '무엇을 다룰지 알려 주는 문장은 서론에 와요.'], ['a conclusion', `Overall, the evidence suggests that ${sub} can help, although more research is needed.`, [`This essay will first define the key terms.`, `For instance, one school tried the scheme in ${yr}.`, `The next section describes the method.`], '전체를 정리하고 한계를 밝히는 문장은 결론에 와요.'], ['a body paragraph', `A survey of ${ri(20, 90) * 10} ${actor} illustrates this point.`, [`This essay will discuss both views.`, `To conclude, both views have some value.`, `The structure of this essay is as follows.`], '근거로 주장을 뒷받침하는 문장은 본론에 와요.']]); return mk(`Which sentence belongs in ${q}?`, '글의 어느 부분에 쓰는 문장인지 보세요.', [r, ...x], why); }],
    para: [
      () => { const P = p([['About one in four adults lives alone.', 'Roughly 25% of adults live by themselves.', ['Exactly four adults live alone.', 'Around 40% of adults live alone.', 'Most adults live alone.'], 'one in four = 25%예요.'], ['Sales doubled between 2010 and 2020.', 'Over ten years, sales increased by 100%.', ['Over ten years, sales increased by 200%.', 'Sales rose by 2% in ten years.', 'Sales were 10 times higher in 2020.'], '두 배는 100% 증가예요. 200% 증가는 세 배예요.'], ['Fewer than half of the students passed.', 'A minority of the students were successful.', ['Most of the students passed.', 'Exactly 50% of the students failed.', 'None of the students passed.'], '절반보다 적으면 minority예요.'], ['The price fell from £40 to £30.', 'The price dropped by a quarter.', ['The price dropped by a third.', 'The price dropped to a quarter.', 'The price dropped by 30%.'], '£10은 £40의 4분의 1이에요. by와 to도 구별해요.'], ['Nine out of ten patients recovered.', 'The vast majority of patients got better.', ['All patients got better.', 'Nine patients got better.', 'Just over half of the patients got better.'], '90%는 vast majority예요. “아홉 명”이라는 뜻이 아니에요.'], ['The river is twice as long as the canal.', 'The canal is half the length of the river.', ['The canal is twice the length of the river.', 'The river and the canal are the same length.', 'The river is half the length of the canal.'], '거꾸로 말하면 운하가 강의 절반이에요.']]); return mk(`Which paraphrase keeps the same meaning?\n“${P[0]}”`, '숫자를 다른 말로 바꿔도 뜻이 같은 문장을 고르세요.', [P[1], ...P[2]], P[3]); },
      () => { const o = `Regular exercise reduces the risk of heart disease in older adults`, k = ri(0, 3), c = `(${a1}, ${yr})`, V = [[`Older adults who exercise often are less likely to develop heart problems ${c}.`, 'It is a good paraphrase'], [`Regular exercise lowers the risk of heart disease in older adults ${c}.`, 'It is too close to the original wording'], [`Older adults who exercise often never develop heart problems ${c}.`, 'It changes the meaning'], [`Older adults who exercise often are less likely to develop heart problems.`, 'It has no citation']], W = ['낱말과 문장 모양을 모두 바꾸고 뜻과 출처를 지켰어요.', '낱말 하나만 바꿨어요. 출처가 있어도 짜깁기(patchwriting)예요.', '위험이 줄어든다는 말을 절대 안 걸린다로 바꿨어요.', '잘 바꿔 썼지만 출처가 없으면 표절이 돼요.']; return mk(`Original: “${o}.” ${c}\nStudent: “${V[k][0]}”\nWhat is the best comment on the student’s sentence?`, '학생의 바꿔 쓰기를 평가하세요.', [V[k][1], ...V.filter((_, i) => i !== k).map(x => x[1])], W[k]); },
      () => { const P = p([['The government decided to ban the product.', `The government's decision was to prohibit the product.`, [`The government decided to ban the product soon.`, `The government was banned by the product.`, `The government refused to ban the product.`], 'decide → decision, ban → prohibit로 품사와 낱말을 바꿨어요.'], ['Because the climate is dry, farmers store water.', 'Farmers store water as a result of the dry climate.', ['Farmers store water, so the climate is dry.', 'Farmers store water although the climate is dry.', 'Farmers in dry climates never store water.'], '원인과 결과의 방향을 지켰어요.'], ['Critics claim that the test is unfair.', 'According to critics, the test is unfair.', ['The test is unfair.', 'Critics have proved that the test is unfair.', 'Critics agree that the test is fair.'], '누구의 의견인지 남겨야 해요. claim은 증명이 아니에요.'], ['Researchers analysed the samples in 2021.', 'The samples were analysed in 2021.', ['The samples analysed the researchers in 2021.', 'The samples have been collected since 2021.', 'Researchers will analyse the samples in 2021.'], '능동을 수동으로 바꾸고 때를 지켰어요.'], ['Small firms find it harder to borrow money than large firms.', 'Large firms can get loans more easily than small ones.', ['Small firms borrow more money than large firms.', 'Small firms can get loans more easily than large ones.', 'Small firms cannot borrow money at all.'], '비교의 방향을 뒤집으면서 뜻은 그대로예요.'], ['Not every student owns a laptop.', 'Some students do not own a laptop.', ['No student owns a laptop.', 'Every student owns a laptop.', 'Most students do not own a laptop.'], 'not every는 일부가 없다는 뜻이에요. 얼마나 많은지는 말하지 않아요.']]); return mk(`Which option is the best paraphrase?\n“${P[0]}”`, '낱말과 문장 모양은 달라도 뜻이 같은 문장을 고르세요.', [P[1], ...P[2]], P[3]); },
      () => { const P = p([[`The scheme cost more than expected. However, it reached twice as many people as planned.`, `The scheme was over budget but reached far more people than planned.`, [`The scheme was cheap and popular.`, `The scheme cost twice as much as planned.`, `The scheme failed because of its cost.`]], [`Online courses are flexible. Many students, however, never finish them.`, `Online courses offer flexibility, but many students do not complete them.`, [`Online courses are the best choice for students.`, `Most students finish online courses quickly.`, `Online courses are not flexible enough to finish.`]], [`The drug worked well in the trial. The trial included only 30 people, all under 25.`, `The drug worked in a small trial limited to young people.`, [`The drug works for people of all ages.`, `The drug did not work for 30 people.`, `The drug is unsafe for people over 25.`]], [`The city built new cycle lanes. Car use fell slightly, and bicycle use rose by a third.`, `After new lanes were built, cycling grew much more than car use fell.`, [`Car use fell by a third after new lanes were built.`, `The new lanes had no effect on transport.`, `Everyone in the city now cycles.`]]]); return mk(`Which sentence summarises the text best?\n“${P[0]}”`, '두 문장의 핵심을 모두 담고 없는 말을 더하지 않은 요약을 고르세요.', [P[1], ...P[2]], '좋은 요약은 중요한 점을 모두 담고, 원문에 없는 내용을 더하지 않아요.'); }]
  };
  return p(K[id] || K.para)();
};
}

;
/* IEN_SAFE59_V1: 시험형 긴 문제 틀. 같은 시험은 같은 씨앗(r)으로 다시 만들어지므로 Math.random을 쓰지 않는다.
   EX55의 한 줄: [번호, 과목, 단원(파트마다 다르면 빈칸으로 나눔), 제목, r => [지문, [질문, '한국어 채점 요소|영문 예시', …], …]]. 채점 줄 하나가 1점이다.
   번호는 기록에 남으므로 바꾸거나 지우지 않는다. 뒤에만 더한다. app.js의 mxExtra가 불러 HQ에 넣는다. */
var EX55 = (() => {
  const P = (r, ...a) => a[r(0, a.length - 1)], F = (x, d = 2) => String(+(+x).toFixed(d)).replace('-', '−'), N = x => (x < 0 ? '−' : '') + Math.abs(+(+x).toFixed(2)).toLocaleString('en-GB'), sg = (v, s = '') => (v < 0 ? ' − ' : ' + ') + (Math.abs(v) === 1 && s ? s : F(Math.abs(v)) + s), co = (v, s) => v === 1 ? s : v === -1 ? '−' + s : F(v) + s;
  const fr = (a, b) => `<span class="fr"><i>${a}</i><i>${b}</i></span>`, sup = x => `<sup>${x}</sup>`, g = (a, b) => b ? g(b, a % b) : Math.abs(a), Q = (a, b) => { const k = g(a, b) * (b < 0 ? -1 : 1); a /= k; b /= k; return b === 1 ? F(a) : `${a < 0 ? '−' : ''}${Math.abs(a)}/${b}`; };
  const L = [];
  const add = (...x) => L.push(x);
  /* ── 수학 ── */
  add('mxw_m18', 'math', 'm18', '부분분수로 나누고 확인하기', r => { const a = r(1, 4), b = a + r(1, 4), A = r(1, 5), B = r(1, 5), p = A + B, q = A * b + B * a; return [`f(x) = ${fr(`${p}x + ${q}`, `(x + ${a})(x + ${b})`)}, x > 0.`,
    ['Express f(x) in partial fractions.', `꼴 세우기|f(x) = A/(x + ${a}) + B/(x + ${b})`, `x = −${a} 대입|A = ${A}`, `x = −${b} 대입|B = ${B}`],
    ['Check your answer by substituting x = 0 into both forms.', `원래 식|f(0) = ${q}/${a * b}`, `나눈 식이 같은 값|${A}/${a} + ${B}/${b} = ${q}/${a * b}`],
    [`A student writes f(x) = ${fr(A, `x + ${b}`)} + ${fr(B, `x + ${a}`)}. ${A === B ? 'Is the student correct? Explain.' : 'What mistake has the student made?'}`, A === B ? '두 분자가 같아서 우연히 맞음|The numerators are equal, so swapping them changes nothing.' : '분자를 서로 바꿔 붙임|The two numerators have been swapped.']]; });
  add('mxw_m15', 'math', 'm15 m15 m15', '삼차함수의 그래프', r => { const a = r(1, 3), b = r(1, 3), c = r(2, 4); return [`The curve y = (x + ${a})(x − ${b})(x − ${b + c}) is drawn on a graph.`,
    ['Write down where the curve crosses each axis.', `x축|(−${a}, 0), (${b}, 0) and (${b + c}, 0)`, `y축|(0, ${a * b * (b + c)})`],
    ['Describe the shape of the curve for very large positive and very large negative values of x.', '오른쪽 끝|As x → ∞, y → ∞.', '왼쪽 끝|As x → −∞, y → −∞.'],
    [`For which values of x is y > 0?`, `앞 구간|−${a} < x < ${b}`.replace('<', '&lt;').replace('< $', '&lt; $'), `뒤 구간|x > ${b + c}`.replace('>', '&gt;')]]; });
  add('mxw_m14', 'math', 'm14 m14', '놀이기구의 높이', r => { const A = r(8, 20), c = A + r(2, 5), T = P(r, 6, 8, 10, 12); return [`The height of a seat on a big wheel is h = ${c} − ${A} cos(${360 / T}t)°, where h is in metres and t is in minutes.`,
    ['Find the greatest and least heights.', `가장 높은 곳|${c} + ${A} = ${c + A} m`, `가장 낮은 곳|${c} − ${A} = ${c - A} m`],
    ['Find the time for one full turn and the first time when the seat is at its highest point.', `주기|360 ÷ ${360 / T} = ${T} minutes`, `가장 높은 때는 cos = −1|${360 / T}t = 180, so t = ${T / 2} minutes`],
    ['How many times is the seat at a height of ' + c + ' m in the first full turn?', `cos = 0이 되는 곳|${360 / T}t = 90 or 270`, `두 번|Twice, at t = ${F(T / 4)} and t = ${F(3 * T / 4)}`]]; });
  add('mxw_m19', 'math', 'm19', '다시 돌아오는 입자', r => { const a = r(2, 6), t = a; return [`A particle moves in a straight line. Its displacement from O is s = t³ − ${3 * a / (a % 2 ? 1 : 2) * (a % 2 ? 1 : 1)}t² metres at time t seconds, t ≥ 0.`.replace(/\d+t²/, `${3 * a}t²`),
    ['Find expressions for the velocity and the acceleration.', `속도|v = 3t² − ${6 * a}t`, `가속도|a = 6t − ${6 * a}`],
    ['When is the particle at rest?', `v = 0으로 놓기|3t(t − ${2 * a}) = 0`, `시각|t = 0 and t = ${2 * a} s`],
    ['Find how far the particle is from O when it turns round.', `t = ${2 * a} 대입|s = ${(2 * a) ** 3} − ${3 * a * 4 * a * a} = −${4 * a ** 3}`, `거리는 양수|${4 * a ** 3} m`],
    ['When does the particle return to O?', `s = 0|t²(t − ${3 * a}) = 0, so t = ${3 * a} s`]]; });
  add('mxw_m2', 'math', 'm2', '울타리의 조건', r => { const w = r(4, 9), k = r(2, 5), L0 = w + k, P0 = 2 * (w + L0), A = w * L0; return [`A rectangular garden is x metres wide and (x + ${k}) metres long. The fence around it must be shorter than ${P0} m, and the area must be at least ${A - r(1, 3) * 0} m² less than… `.replace(/, and the area.*/, '') + `. The area must be at least ${3 * (3 + k)} m².`,
    ['Write two inequalities in x.', `둘레|2(2x + ${k}) &lt; ${P0}`, `넓이|x(x + ${k}) ≥ ${3 * (3 + k)}`],
    ['Solve both inequalities and give the possible values of x.', `둘레에서|x &lt; ${w}`, `넓이에서 인수분해|(x − 3)(x + ${3 + k}) ≥ 0`, `너비는 양수이므로|x ≥ 3`, `둘을 합침|3 ≤ x &lt; ${w}`]]; });
  add('mxw_n5', 'math', 'n5', '뉴턴–랩슨이 안 되는 출발점', r => { const a = r(2, 5), c = r(1, 2), f = x => x ** 3 - 3 * a * x + c, d = x => 3 * x * x - 3 * a, x0 = Math.ceil(Math.sqrt(3 * a)), x1 = x0 - f(x0) / d(x0); return [`The equation x³ − ${3 * a}x + ${c} = 0 has a root near x = ${x0}.`,
    ['Show that there is a root between ' + (x0 - 1) + ' and ' + x0 + '.', `두 값 구하기|f(${x0 - 1}) = ${F(f(x0 - 1))}, f(${x0}) = ${F(f(x0))}`, '부호가 다르고 이어져 있음|The signs differ and f is continuous, so there is a root between them.'],
    [`Use the Newton–Raphson method once, starting from x = ${x0}. Give your answer to 3 decimal places.`, `미분|f′(x) = 3x² − ${3 * a}`, `식에 넣기|x₁ = ${x0} − ${F(f(x0))}/${d(x0)}`, `값|x₁ = ${x1.toFixed(3)}`],
    [`Why would the method fail if you started at a stationary point of the curve?`, '기울기가 0|The gradient f′(x) is zero there.', '0으로 나누게 됨|The tangent is horizontal and never meets the x-axis, so the next value does not exist.']]; });
  add('mxw_n9', 'math', 'n9 n9 n9', '기계를 다시 맞추기', r => { const m = r(20, 50) * 10, s = r(2, 6), z = P(r, [1, .8413], [1.5, .9332]), x = m - z[0] * s, p = 1 - z[1]; return [`A machine fills bottles. The volume is normally distributed with mean ${m} ml and standard deviation ${s} ml. Bottles with less than ${F(x)} ml are rejected. Φ(${z[0]}) = ${z[1]}.`,
    ['Find the probability that a bottle is rejected.', `표준화|z = (${F(x)} − ${m}) ÷ ${s} = −${z[0]}`, `대칭 사용|P(Z &lt; −${z[0]}) = 1 − ${z[1]}`, `값|${F(p, 4)}`],
    ['In a batch of 2000 bottles, how many would you expect to be rejected?', `기댓값|2000 × ${F(p, 4)} ≈ ${Math.round(2000 * p)}`],
    [`The manager wants only 2.28% to be rejected. Φ(2) = 0.9772. What should the mean be, if the standard deviation does not change?`, `z 값|z = −2`, `평균|μ = ${F(x)} + 2 × ${s} = ${F(x + 2 * s)} ml`]]; });
  add('mxw_n12', 'math', 'n12 n12 n11', '검정 결과를 바르게 말하기', r => { const m = r(40, 90), s = P(r, 6, 8, 10, 12), n = P(r, 25, 64, 100), z = P(r, 1.2, 1.5, 2.1, 2.4), se = s / Math.sqrt(n), xb = m + z * se, rej = z > 1.96; return [`The mean score on a test has been ${m}. After a new teaching method, a random sample of ${n} students has a mean of ${F(xb, 3)}. The population standard deviation is ${s}.`,
    ['Write down the hypotheses for a two-tailed test.', `귀무가설|H₀: μ = ${m}`, `대립가설|H₁: μ ≠ ${m}`],
    ['Carry out the test at the 5% level. The critical values are ±1.96.', `표준오차|${s} ÷ √${n} = ${F(se, 3)}`, `검정통계량|z = ${F(z)}`, rej ? '기각|2.1 or more is beyond 1.96, so reject H₀.'.replace('2.1 or more', F(z)) : `기각하지 못함|${F(z)} is less than 1.96, so do not reject H₀.`, rej ? '문맥으로 말하기|There is evidence that the mean score has changed.' : '문맥으로 말하기|There is not enough evidence that the mean score has changed.'],
    [rej ? 'A newspaper writes “The new method causes higher scores.” Give one reason to be careful.' : 'The head teacher says “This proves that the method has no effect.” Explain why this is wrong.', rej ? '다른 까닭이 있을 수 있음|Other things may have changed, and there was no control group.' : '증거 없음은 효과 없음이 아님|Not finding enough evidence is not the same as proving that there is no effect.']]; });
  /* ── Technical Maths ── */
  add('mxw_t14', 'tech', 't14', '그래프를 옮긴 차례', r => { const a = r(1, 5), b = r(2, 4), c = r(1, 6), p = r(2, 6), q = r(1, 5); return [`The point P(${p}, ${q}) is on the curve y = f(x).`,
    [`Find the image of P on y = ${b}f(x + ${a}) − ${c}.`, `x좌표|${p} − ${a} = ${F(p - a)}`, `y좌표|${b} × ${q} − ${c} = ${F(b * q - c)}`],
    ['Describe, in order, transformations that map y = f(x) onto this curve.', `왼쪽으로|Translation ${a} to the left`, `세로로 늘이기|Stretch parallel to the y-axis, scale factor ${b}`, `아래로|Then translation ${c} down`],
    ['A student does the translation down before the stretch. What is the y-coordinate of the image now?', `차례가 바뀌면 값도 바뀜|${b} × (${q} − ${c}) = ${F(b * (q - c))}`]]; });
  add('mxw_t15', 'tech', 't15', '로그로 직선 만들기', r => { const k = r(2, 9), n = P(r, .5, 1.5, 2, 2.5), x1 = 10, x2 = 100; return [`Two quantities are connected by y = kxⁿ. A graph of log₁₀ y against log₁₀ x is a straight line through (1, ${F(Math.log10(k) + n, 3)}) and (2, ${F(Math.log10(k) + 2 * n, 3)}).`,
    ['Show that log₁₀ y = n log₁₀ x + log₁₀ k.', '곱의 로그|log₁₀ y = log₁₀ k + log₁₀ xⁿ', '지수를 앞으로|log₁₀ xⁿ = n log₁₀ x'],
    ['Find n and k. Give k to the nearest whole number.', `기울기가 n|n = ${F(n)}`, `절편|log₁₀ k = ${F(Math.log10(k) + n, 3)} − ${F(n)} = ${F(Math.log10(k), 3)}`, `k|k = 10${sup(F(Math.log10(k), 3))} ≈ ${k}`],
    ['Use your model to find y when x = 4, and say why using it at x = 10 000 would be less reliable.', `대입|y = ${k} × 4${sup(F(n))} = ${F(k * 4 ** n)}`, '자료의 범위 밖|This is far outside the range of the data (extrapolation).']]; });
  add('mxw_t16', 'tech', 't16', '도함수로 곡선 그리기', r => { const a = r(1, 3), k = r(1, 9), f = x => x ** 3 - 3 * a * a * x + k; return [`A curve has equation y = x³ − ${3 * a * a}x + ${k}.`,
    ['Find the stationary points.', `미분|dy/dx = 3x² − ${3 * a * a}`, `x = ±${a}|x = ${a} or x = −${a}`, `점|(${a}, ${F(f(a))}) and (−${a}, ${F(f(-a))})`],
    ['Use the second derivative to decide which is a maximum.', '둘째 도함수|d²y/dx² = 6x', `음수이면 최대|At x = −${a} it is negative, so this point is a maximum.`, `양수이면 최소|At x = ${a} it is positive, so this point is a minimum.`],
    ['For which values of c does x³ − ' + 3 * a * a + 'x + ' + k + ' = c have three different solutions?', `두 높이 사이|${F(f(a))} &lt; c &lt; ${F(f(-a))}`]]; });
  add('mxw_t17', 'tech', 't17', '담을 넘는 공', r => { const c = P(r, [3, 4, 5], [4, 3, 5]), u = r(4, 8) * 5, vx = u * c[0] / 5, vy = u * c[1] / 5, d = Math.round(vx * vy / 9.8 * .5), t = d / vx, y = vy * t - 4.9 * t * t, H = Math.floor(y) - r(1, 2); return [`A ball is kicked from level ground at ${u} m/s at an angle θ above the horizontal, where cos θ = ${c[0]}/5 and sin θ = ${c[1]}/5. Use g = 9.8 m/s².`,
    ['Find the horizontal and vertical components of the initial velocity.', `가로|${u} × ${c[0]}/5 = ${F(vx)} m/s`, `세로|${u} × ${c[1]}/5 = ${F(vy)} m/s`],
    ['Find the greatest height.', `v² = u² + 2as|0 = ${F(vy)}² − 19.6h`, `높이|h = ${F(vy * vy / 19.6)} m`],
    [`A wall ${Math.max(1, H)} m high is ${d} m away. Does the ball pass over it?`, `걸리는 시간|t = ${d} ÷ ${F(vx)} = ${F(t, 3)} s`, `그때의 높이|y = ${F(vy)} × ${F(t, 3)} − 4.9 × ${F(t, 3)}² = ${F(y)} m`, `비교|${F(y)} > ${Math.max(1, H)}, so the ball passes over the wall.`.replace('>', '&gt;')],
    ['State one assumption that you made.', '모형의 가정|There is no air resistance, or the ball is a particle.']]; });
  add('mxw_t4', 'tech', 't4', '절댓값 부등식', r => { const a = r(1, 6), b = r(2, 4), c = b * r(2, 6); return [`f(x) = |${b}x − ${a * b}|.`,
    ['Write down the coordinates of the vertex and the y-intercept of the graph.', `꼭짓점|(${a}, 0)`, `y절편|(0, ${a * b})`],
    [`Solve |${b}x − ${a * b}| = ${c}.`, `두 경우|${b}x − ${a * b} = ${c} or ${b}x − ${a * b} = −${c}`, `해|x = ${F(a + c / b)} or x = ${F(a - c / b)}`],
    [`Hence solve |${b}x − ${a * b}| &lt; ${c}.`, `두 해 사이|${F(a - c / b)} &lt; x &lt; ${F(a + c / b)}`],
    [`For which values of k does |${b}x − ${a * b}| = k have no solution?`, '절댓값은 음수가 될 수 없음|k &lt; 0']]; });
  add('mxw_t8', 'tech', 't8', '음함수 곡선의 접선', r => { const a = r(1, 4), b = r(1, 4), k = a * a + a * b + b * b; return [`A curve has equation x² + xy + y² = ${k}.`,
    [`Show that the point (${a}, ${b}) is on the curve.`, `대입|${a * a} + ${a * b} + ${b * b} = ${k}`],
    ['Find dy/dx in terms of x and y.', '항마다 미분|2x + y + x(dy/dx) + 2y(dy/dx) = 0', '곱의 미분 포함|xy gives y + x(dy/dx)', `정리|dy/dx = −(2x + y)/(x + 2y)`],
    [`Find the gradient at (${a}, ${b}) and the equation of the normal there.`, `기울기|−${Q(2 * a + b, a + 2 * b)}`, `법선의 기울기|${Q(a + 2 * b, 2 * a + b)}`, `법선|y − ${b} = ${Q(a + 2 * b, 2 * a + b) === '1' ? '' : Q(a + 2 * b, 2 * a + b)}(x − ${a})`]]; });
  /* ── Further Maths ── */
  add('mxw_x2', 'fm', 'x2', '복소수의 나눗셈과 크기', r => { const c = r(1, 3), d = r(1, 3), p = r(1, 4), q = -r(1, 4), a = p * c - q * d, b = p * d + q * c; return [`z = ${a}${sg(b, 'i')} and w = ${c}${sg(d, 'i')}.`.replace(' + 0i', ''),
    ['Write z/w in the form p + qi.', `켤레복소수 곱하기|Multiply the top and bottom by ${c}${sg(-d, 'i')}.`, `분모|${c}² + ${d}² = ${c * c + d * d}`, `답|${p}${sg(q, 'i')}`],
    ['Find |z/w| and the argument of z/w, in radians, to 2 decimal places.', `크기|√(${p}² + ${-q}²) = ${F(Math.hypot(p, q))}`, `제4사분면|The point (${p}, ${F(q)}) is in the fourth quadrant.`, `편각|${F(Math.atan2(q, p))}`],
    ['Verify that |z| = |w| × |z/w|.', `확인|√${a * a + b * b} = √${c * c + d * d} × √${p * p + q * q}`]]; });
  add('mxw_x8', 'fm', 'x8', '극좌표와 직교좌표', r => { const a = r(1, 7), c = r(0, 1); return [`A curve has polar equation r = ${2 * a} ${c ? 'cos' : 'sin'} θ, ${c ? '−π/2 ≤ θ ≤ π/2' : '0 ≤ θ ≤ π'}.`,
    ['Find the Cartesian equation of the curve.', `양변에 r 곱하기|r² = ${2 * a}r ${c ? 'cos' : 'sin'} θ`, `x, y로|x² + y² = ${2 * a}${c ? 'x' : 'y'}`],
    ['Show that the curve is a circle. State its centre and radius.', `완전제곱|${c ? `(x − ${a})² + y²` : `x² + (y − ${a})²`} = ${a * a}`, `중심|${c ? `(${a}, 0)` : `(0, ${a})`}`, `반지름|${a}`],
    [`A student says that the line θ = ${c ? 'π/3' : 'π/6'} meets the circle at r = ${2 * a}. Correct the student.`, `r = ${2 * a} ${c ? 'cos(π/3)' : 'sin(π/6)'}|r = ${a}`]]; });
  add('mxw_x23', 'fm', 'x23', '쌍곡선함수의 역함수', r => { const k = r(2, 6); return [`f(x) = arsinh x, and A is the point on y = f(x) where x = ${k}.`,
    ['Show that arsinh x = ln(x + √(x² + 1)).', '정의|Let y = arsinh x, so x = (eʸ − e⁻ʸ)/2.', '이차방정식|(eʸ)² − 2x eʸ − 1 = 0', '양수인 해|eʸ = x + √(x² + 1), because eʸ &gt; 0.'],
    [`Find the exact value of arsinh ${k}.`, `대입|ln(${k} + √${k * k + 1})`],
    [`Find the gradient of the curve at A.`, '미분|dy/dx = 1/√(x² + 1)', `값|1/√${k * k + 1} ≈ ${F(1 / Math.sqrt(k * k + 1), 3)}`]]; });
  add('mxw_x25', 'fm', 'x25', '곡선의 길이', r => { const q = r(2, 5), a = q * q - 1, c = r(1, 6); return [`The curve C has equation y = ⅔x${sup('3/2')} + ${c} for 0 ≤ x ≤ ${a}.`,
    ['Show that the length of C is the integral of √(1 + x).', `미분|dy/dx = x${sup('1/2')}`, '공식|s = ∫√(1 + (dy/dx)²) dx = ∫√(1 + x) dx'],
    ['Find the exact length.', `적분|[⅔(1 + x)${sup('3/2')}]`, `값|⅔(${q ** 3} − 1) = ${Q(2 * (q ** 3 - 1), 3)}`],
    ['Write an integral for the area of the surface formed when C is rotated through 2π about the x-axis. Do not evaluate it.', `겉넓이 공식|S = 2π∫(⅔x${sup('3/2')} + ${c})√(1 + x) dx`, `구간|from 0 to ${a}`]]; });
  add('mxw_x7', 'fm', 'x7', '쌍곡선함수의 방정식', r => { const k = r(2, 5), u1 = k + 1; return [`The equation to solve is 2 cosh² x − ${2 * k + 1} cosh x + ${k} = 0.`.replace(`− ${2 * k + 1} cosh x + ${k}`, `− ${2 * k + 2} cosh x + ${2 * k}`),
    ['Factorise the equation as a quadratic in cosh x.', `인수분해|2(cosh x − 1)(cosh x − ${k}) = 0`],
    ['Solve the equation. Give exact answers.', '첫째 인수|cosh x = 1 gives x = 0.', `둘째 인수|cosh x = ${k} gives x = ±ln(${k} + √${k * k - 1}).`, '두 부호를 모두 씀|cosh is an even function, so both signs are needed.'],
    ['Use the definitions to prove that cosh² x − sinh² x = 1.', '정의 대입|(eˣ + e⁻ˣ)²/4 − (eˣ − e⁻ˣ)²/4', '정리|(2 + 2)/4 = 1']]; });
  add('mxw_x5', 'fm', 'x5', '근을 바꾼 방정식', r => { const a = r(1, 4), b = r(2, 6), c = r(1, 5); return [`The roots of x³ − ${a}x² + ${b}x − ${c} = 0 are α, β and γ.`,
    ['Write down α + β + γ, αβ + βγ + γα and αβγ.', `합|${a}`, `두 개씩의 곱의 합|${b}`, `곱|${c}`],
    ['Find α² + β² + γ².', '항등식|(α + β + γ)² − 2(αβ + βγ + γα)', `값|${a * a} − ${2 * b} = ${F(a * a - 2 * b)}`],
    [`${a * a - 2 * b < 0 ? 'What does your answer tell you about the roots?' : 'Find 1/α + 1/β + 1/γ.'}`, a * a - 2 * b < 0 ? '실수의 제곱의 합은 음수가 될 수 없음|The roots cannot all be real, because the sum of squares of real numbers is not negative.' : `통분|(αβ + βγ + γα)/αβγ = ${Q(b, c)}`],
    ['Find an equation with roots 2α, 2β and 2γ.', '바꿔 넣기|Let w = 2x, so x = w/2.', `식|w³ − ${2 * a}w² + ${4 * b}w − ${8 * c} = 0`]]; });
  /* ── 화학 ── */
  add('mxw_c19', 'chem', 'c19', '이온화 에너지의 모양', r => { const e = P(r, ['magnesium', 'aluminium', 'Mg', 'Al', '3s²', '3s² 3p¹', 'The outer electron of Al is in a 3p orbital, which is higher in energy than 3s.'], ['phosphorus', 'sulfur', 'P', 'S', '3s² 3p³', '3s² 3p⁴', 'In S two electrons share one 3p orbital and repel each other.'], ['nitrogen', 'oxygen', 'N', 'O', '2s² 2p³', '2s² 2p⁴', 'In O two electrons share one 2p orbital and repel each other.']); return [`The first ionisation energy of ${e[1]} is lower than that of ${e[0]}, although ${e[1]} has more protons.`,
    ['Define first ionisation energy.', '무엇을 떼나|The energy needed to remove one electron from each atom…', '조건|…in one mole of gaseous atoms.'],
    [`Write an equation for the first ionisation of ${e[1]}.`, `상태 기호까지|${e[3]}(g) → ${e[3]}⁺(g) + e⁻`],
    [`Explain why the value for ${e[1]} is lower.`, `전자 배치|${e[2]} ends in ${e[4]} and ${e[3]} ends in ${e[5]}.`, `까닭|${e[6]}`, '결과|Less energy is needed to remove this electron.'],
    ['State the general trend across the period and give the main reason.', '경향|The first ionisation energy generally increases.', '까닭|Nuclear charge increases while shielding stays similar.']]; });
  add('mxw_c2', 'chem', 'c2', '구조와 성질 잇기', r => { const s = P(r, ['sodium chloride', 'giant ionic', 801, 'Strong electrostatic forces between ions in a giant lattice must be overcome.', 'It conducts when molten or dissolved, because the ions are free to move.'], ['silicon dioxide', 'giant covalent', 1713, 'Many strong covalent bonds must be broken.', 'It does not conduct, because it has no free electrons or ions.'], ['magnesium', 'metallic', 650, 'Strong attraction between Mg²⁺ ions and delocalised electrons must be overcome.', 'It conducts as a solid, because the delocalised electrons can move.']), m = P(r, ['iodine', 114], ['sulfur', 115], ['phosphorus (white)', 44]); return [`The melting point of ${s[0]} is ${s[2]} °C. The melting point of ${m[0]} is ${m[1]} °C.`,
    ['Name the type of structure in each substance.', `${s[0]}|${s[1]}`, `${m[0]}|simple molecular`],
    ['Explain the difference in melting point.', `높은 쪽|${s[3]}`, `낮은 쪽|Only weak London forces between ${m[0].split(' ')[0]} molecules are overcome.`, '흔한 실수 피하기|The covalent bonds inside the molecules are not broken.'],
    [`Describe and explain the electrical conductivity of ${s[0]}.`, `전기 전도|${s[4]}`]]; });
  add('mxw_c20', 'chem', 'c20', '분자의 모양과 극성', r => { const a = P(r, ['NH₃', 3, 1, 'trigonal pyramidal', 107, 1], ['H₂O', 2, 2, 'bent', 104.5, 1], ['BF₃', 3, 0, 'trigonal planar', 120, 0], ['CCl₄', 4, 0, 'tetrahedral', 109.5, 0]); return [`This question is about ${a[0]}.`,
    [`State the number of bonding pairs and lone pairs around the central atom.`, `결합 전자쌍|${a[1]} bonding pairs`, `비공유 전자쌍|${a[2]} lone pair${a[2] === 1 ? '' : 's'}`],
    ['Predict the shape and the bond angle. Explain your answer.', `모양|${a[3]}`, `각|${a[4]}°`, '전자쌍 반발|Electron pairs repel and move as far apart as possible.', a[2] ? '비공유 전자쌍의 반발이 더 큼|Lone pairs repel more strongly than bonding pairs.' : '모두 결합 전자쌍|All the pairs are bonding pairs, so the angles are equal.'],
    ['Is the molecule polar? Explain.', a[5] ? '극성|The dipoles do not cancel, so the molecule is polar.' : '비극성|The bonds are polar, but the dipoles cancel because the shape is symmetrical.']]; });
  add('mxw_c5', 'chem', 'c5', '3주기 산화물', r => { const k = r(2, 6) / 20, m = 62, z = P(r, ['sulfur dioxide', '이산화 황', 'SO₂'], ['sulfur trioxide', '삼산화 황', 'SO₃'], ['phosphorus(V) oxide', '산화 인', 'P₄O₁₀']); return [`Sodium oxide, aluminium oxide and ${z[0]} are oxides of elements in Period 3.`,
    ['Describe how each oxide behaves as an acid or a base.', '산화 나트륨|Na₂O is basic.', '산화 알루미늄|Al₂O₃ is amphoteric: it reacts with both acids and bases.', `${z[1]}|${z[2]} is acidic.`],
    ['Write an equation for the reaction of sodium oxide with water and predict the pH of the solution.', '식|Na₂O + H₂O → 2NaOH', 'pH|about 13–14'],
    [`${F(k * m)} g of Na₂O (Mᵣ = 62) is added to water to make 500 cm³ of solution. Find the concentration of NaOH.`, `Na₂O의 몰|${F(k * m)} ÷ 62 = ${F(k)} mol`, `NaOH는 2배|${F(2 * k)} mol`, `농도|${F(2 * k)} ÷ 0.5 = ${F(4 * k)} mol dm⁻³`]]; });
  add('mxw_c23', 'chem', 'c23', '결합 엔탈피와 정확한 값의 차이', r => { const x = P(r, ['CH₄ + 2O₂ → CO₂ + 2H₂O', [4, 413, 'C–H'], [2, 498, 'O=O'], [2, 805, 'C=O'], [4, 464, 'O–H'], -890], ['H₂ + Cl₂ → 2HCl', [1, 436, 'H–H'], [1, 243, 'Cl–Cl'], [2, 432, 'H–Cl'], null, -184], ['N₂ + 3H₂ → 2NH₃', [1, 945, 'N≡N'], [3, 436, 'H–H'], [6, 391, 'N–H'], null, -92], ['C₂H₄ + H₂ → C₂H₆', [1, 612, 'C=C'], [1, 436, 'H–H'], [1, 347, 'C–C'], [2, 413, 'C–H'], -137], ['CH₄ + Cl₂ → CH₃Cl + HCl', [1, 413, 'C–H'], [1, 243, 'Cl–Cl'], [1, 339, 'C–Cl'], [1, 432, 'H–Cl'], -99]), A = x[1][0] * x[1][1] + x[2][0] * x[2][1], B = x[3][0] * x[3][1] + (x[4] ? x[4][0] * x[4][1] : 0); return [`${x[0]}. Mean bond enthalpies in kJ mol⁻¹: ${[x[1], x[2], x[3], x[4]].filter(Boolean).map(b => `${b[2]} ${b[1]}`).join(', ')}.`,
    ['Use the mean bond enthalpies to calculate ΔH.', `끊는 결합|${x[1][0]} × ${x[1][1]} + ${x[2][0]} × ${x[2][1]} = ${A}`, `만드는 결합|${x[3][0]} × ${x[3][1]}${x[4] ? ` + ${x[4][0]} × ${x[4][1]}` : ''} = ${B}`, `끊은 것 − 만든 것|ΔH = ${A} − ${B} = ${F(A - B)} kJ mol⁻¹`],
    [`The data book value is ${F(x[5])} kJ mol⁻¹. Give one reason for the difference.`, x[5] === -890 ? '평균값이고 물의 상태도 다름|Bond enthalpies are averages for gases, and the data book value is for liquid water.' : '평균값을 썼음|Mean bond enthalpies are averages over many different compounds.'],
    ['Draw or describe the enthalpy profile of this reaction.', '생성물이 더 낮음|The products are lower in enthalpy than the reactants.', '활성화 에너지 표시|The activation energy is shown from the reactants to the top of the curve.']]; });
  add('mxw_c10', 'chem', 'c10', '강산과 약산 견주기', r => { const c = P(r, .1, .05, .2, .01), K = P(r, [1.74e-5, '1.74 × 10⁻⁵', 'ethanoic acid'], [1.35e-5, '1.35 × 10⁻⁵', 'propanoic acid'], [6.3e-5, '6.3 × 10⁻⁵', 'benzoic acid']), h = Math.sqrt(K[0] * c), e = Math.floor(Math.log10(h)), su = s => String(s).replace('-', '⁻').replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]); return [`Solutions of hydrochloric acid and ${K[2]} both have a concentration of ${c} mol dm⁻³. For ${K[2]}, Kₐ = ${K[1]} mol dm⁻³.`,
    ['Calculate the pH of the hydrochloric acid.', `완전히 이온화|[H⁺] = ${c} mol dm⁻³`, `pH|−log ${c} = ${F(-Math.log10(c))}`],
    [`Calculate the pH of the ${K[2]}.`, `식|[H⁺]² = Kₐ × ${c}`, `[H⁺]|${F(h / 10 ** e)} × 10${su(e)} mol dm⁻³`, `pH|${F(-Math.log10(h))}`],
    ['Both solutions need the same volume of sodium hydroxide for neutralisation. Explain why.', '몰수가 같음|The same number of moles of acid is present in each.', '평형이 이동함|As H⁺ is used up, more of the weak acid ionises.']]; });
  add('mxw_c11', 'chem', 'c11', '알케인의 연소와 라디칼 치환', r => { const a = P(r, ['methane', 'CH₄', 1, 2, 2, 16], ['propane', 'C₃H₈', 3, 5, 4, 44], ['pentane', 'C₅H₁₂', 5, 8, 6, 72]), n = r(1, 4) / 10, v = n * a[2] * 24; return [`This question is about ${a[0]}, an alkane.`,
    ['Write an equation for its complete combustion.', `식|${a[1]} + ${a[3]}O₂ → ${a[2] === 1 ? '' : a[2]}CO₂ + ${a[4]}H₂O`],
    [`${F(n * a[5])} g of ${a[0]} (Mᵣ = ${a[5]}) burns completely. Find the volume of CO₂ made at room conditions (24 dm³ mol⁻¹).`, `몰|${F(n * a[5])} ÷ ${a[5]} = ${F(n)} mol`, `CO₂의 몰|${F(n)} × ${a[2]} = ${F(n * a[2])} mol`, `부피|${F(n * a[2])} × 24 = ${F(v)} dm³`],
    ['Why is incomplete combustion dangerous?', '일산화 탄소|It makes carbon monoxide, which is toxic.', '까닭|It binds to haemoglobin, so less oxygen is carried.'],
    ['Chlorine reacts with methane in UV light. Name the mechanism and write the two propagation steps.', '이름|Free radical substitution', '첫 단계|Cl• + CH₄ → •CH₃ + HCl', '둘째 단계|•CH₃ + Cl₂ → CH₃Cl + Cl•']]; });
  add('mxw_c26', 'chem', 'c26', '알켄 알아보기와 첨가 반응', r => { const a = P(r, ['propene', 'C₃H₆', 42, '2-bromopropane', 'CH₃CHBrCH₃'], ['but-1-ene', 'C₄H₈', 56, '2-bromobutane', 'CH₃CHBrCH₂CH₃']), n = r(5, 20) * 100; return [`${a[0][0].toUpperCase() + a[0].slice(1)} (${a[1]}) is an alkene.`,
    ['Describe a chemical test that shows that it is an alkene.', '시약|Shake with bromine water.', '결과|The orange colour disappears.'],
    [`It reacts with HBr. Name the main product and explain why it forms.`, `이름|${a[3]} (${a[4]})`, '중간체|It forms through a secondary carbocation.', '안정성|This is more stable than a primary carbocation.'],
    [`A chain of the polymer is made from ${n.toLocaleString('en-GB')} molecules of ${a[0]}. Find the Mᵣ of the chain.`, `곱하기|${n.toLocaleString('en-GB')} × ${a[2]} = ${(n * a[2]).toLocaleString('en-GB')}`],
    ['Give one environmental problem of this polymer and one way to reduce it.', '문제|It is not biodegradable and stays in the environment for a long time.', '줄이는 방법|It can be recycled, reused or used as a feedstock for new chemicals.']]; });
  add('mxw_c17', 'chem', 'c17', '할로젠화 알케인의 가수분해 속도', r => { const t = [r(10, 25), r(90, 160), r(600, 900)]; return [`Equal amounts of 1-iodobutane, 1-bromobutane and 1-chlorobutane were warmed with aqueous silver nitrate. A precipitate appeared after ${t[0]} s, ${t[1]} s and ${t[2]} s.`,
    ['State the colour of each precipitate.', '아이오딘|AgI is yellow.', '브로민|AgBr is cream.', '염소|AgCl is white.'],
    ['Explain the order of the rates.', '결합 세기|The C–I bond is the weakest and the C–Cl bond is the strongest.', '결론|The weaker the carbon–halogen bond, the faster the reaction.', '흔한 실수 피하기|Bond enthalpy matters more than bond polarity here.'],
    ['Give two things that must be kept the same for a fair test.', '온도|Temperature', '농도나 부피|Concentration or volume of the solutions'],
    ['Name the mechanism when 1-bromobutane reacts with warm aqueous OH⁻ and name the organic product.', '메커니즘|Nucleophilic substitution', '생성물|Butan-1-ol']]; });
  add('mxw_c13', 'chem', 'c13', '실험의 불확도', r => { const v = r(18, 28) + .5 * r(0, 1), T = r(4, 12), u1 = .1 / v * 100, u2 = 1 / T * 100, m = P(r, 50, 100), u3 = .5 / m * 100; return [`A student measures the enthalpy change of neutralisation. The temperature rises by ${T} °C, read with a thermometer with a total uncertainty of ±1 °C for the rise. The volume is ${m} cm³, with an uncertainty of ±0.5 cm³.`,
    ['Calculate the percentage uncertainty in each measurement.', `온도|1 ÷ ${T} × 100 = ${F(u2, 1)}%`, `부피|0.5 ÷ ${m} × 100 = ${F(u3, 1)}%`],
    ['Which measurement should be improved first? Suggest how.', '온도|The temperature rise, because it has the larger percentage uncertainty.', '방법|Use a thermometer with smaller divisions or more concentrated solutions for a larger rise.'],
    ['The result is less exothermic than the accepted value. Explain why and suggest an improvement.', '까닭|Heat is lost to the surroundings.', '개선|Use a lid and better insulation, or extrapolate a temperature–time graph.'],
    ['Is heat loss a random or a systematic error? Explain.', '계통 오차|It is systematic, because it always makes the result too small in size.']]; });
  add('mxw_c41', 'chem', 'c41', '아미노산의 모양 바꾸기', r => { const a = P(r, ['glycine', 'H', 'H₂NCH₂COOH', 'H₃N⁺CH₂COO⁻', 'H₃N⁺CH₂COOH', 'H₂NCH₂COO⁻', 75], ['alanine', 'CH₃', 'H₂NCH(CH₃)COOH', 'H₃N⁺CH(CH₃)COO⁻', 'H₃N⁺CH(CH₃)COOH', 'H₂NCH(CH₃)COO⁻', 89]), n = r(3, 8); return [`${a[0][0].toUpperCase() + a[0].slice(1)} is an amino acid with the formula ${a[2]}.`,
    ['Draw or write its structure at the isoelectric point, in strong acid and in strong alkali.', `등전점|${a[3]}`, `강한 산|${a[4]}`, `강한 염기|${a[5]}`],
    ['Explain why it has a high melting point for a small molecule.', '이온끼리 끌어당김|The zwitterions are held together by strong ionic attractions.'],
    [`${n} molecules of ${a[0]} (Mᵣ = ${a[6]}) join to make one chain. Find the Mᵣ of the chain.`, `물의 수|${n - 1} molecules of water are lost.`, `계산|${n} × ${a[6]} − ${n - 1} × 18 = ${n * a[6] - (n - 1) * 18}`],
    [`Is ${a[0]} optically active? Explain.`, a[1] === 'H' ? '아님|No. The central carbon has two identical groups (H), so there is no chiral centre.' : '맞음|Yes. The central carbon has four different groups.']]; });
  add('mxw_c42', 'chem', 'c42', '착이온의 색과 모양', r => { const a = P(r, ['copper(II)', 'Cu²⁺', '[Cu(H₂O)₆]²⁺', 'pale blue', '3d⁹'], ['cobalt(II)', 'Co²⁺', '[Co(H₂O)₆]²⁺', 'pink', '3d⁷'], ['iron(II)', 'Fe²⁺', '[Fe(H₂O)₆]²⁺', 'pale green', '3d⁶']); return [`A solution contains ${a[0]} ions.`,
    [`Give the formula and colour of the complex ion in water.`, `식|${a[2]}`, `색|${a[3]}`],
    ['State its shape, coordination number and the type of bond between the metal and the water.', '모양|Octahedral', '배위수|6', '결합|Dative covalent (coordinate) bond'],
    [`Explain why the solution is coloured.`, `d 전자|${a[1]} has the configuration [Ar] ${a[4]}, a partly filled d subshell.`, 'd 오비탈이 갈라짐|The ligands split the d orbitals into two energy levels.', '빛 흡수|Electrons absorb visible light to move up, and the other colours are seen.'],
    ['Zinc compounds are usually white. Explain why.', 'd가 가득 참|Zn²⁺ has a full 3d subshell, so no d–d transition is possible.']]; });
  add('mxw_c43', 'chem', 'c43', '두 가지 방법의 원자 경제', r => { const p = r(40, 60), w1 = r(70, 120), w2 = r(5, 18), y1 = r(80, 92), y2 = r(60, 75), a1 = p / (p + w1) * 100, a2 = p / (p + w2) * 100; return [`A company can make the same medicine in two ways. Method A has a waste product of Mᵣ ${w1} and a yield of ${y1}%. Method B has a waste product of Mᵣ ${w2} and a yield of ${y2}%. The Mᵣ of the medicine is ${p}.`,
    ['Calculate the atom economy of each method.', `방법 A|${p} ÷ ${p + w1} × 100 = ${F(a1, 1)}%`, `방법 B|${p} ÷ ${p + w2} × 100 = ${F(a2, 1)}%`],
    ['What is the difference between atom economy and percentage yield?', '원자 경제|Atom economy shows how much of the reactants becomes the useful product in the equation.', '수득률|Yield compares the actual amount with the maximum possible amount.'],
    ['Which method would you recommend? Justify your choice.', '자료 쓰기|Method B wastes far fewer atoms, although its yield is lower.', '조건 달기|The choice also depends on the cost, the toxicity of the waste and whether it can be sold.']]; });
  /* ── 생물 ── */
  add('mxw_bi15', 'bio', 'bi15', 'DNA의 염기 비율', r => { const a = r(16, 34), c = 50 - a; return [`In the DNA of one organism, ${a}% of the bases are adenine.`,
    ['Find the percentage of each of the other bases.', `타이민|T = ${a}%, because A pairs with T.`, `나머지|G + C = ${100 - 2 * a}%`, `구아닌과 사이토신|G = C = ${c}%`],
    [`A virus has DNA with ${a}% adenine and ${a - r(3, 8)}% thymine. What does this suggest about its DNA?`, '짝이 안 맞음|The DNA is single-stranded, because A and T are not equal.'],
    ['Give three differences between DNA and RNA.', '당|DNA has deoxyribose; RNA has ribose.', '염기|DNA has thymine; RNA has uracil.', '가닥|DNA is usually double-stranded; RNA is usually single-stranded.'],
    [`DNA with more G and C needs a higher temperature to separate. Explain why.`, '수소 결합의 수|G–C pairs have three hydrogen bonds, but A–T pairs have only two.']]; });
  add('mxw_bi3', 'bio', 'bi3', '세포 소기관이 함께 하는 일', r => { const c = P(r, ['Some cells in the pancreas', 'enzymes'], ['Plasma cells, which develop from B cells,', 'antibodies'], ['Cells in the pituitary gland', 'protein hormones'], ['Goblet cells in the airways', 'glycoprotein (mucin)']); return [`${c[0]} make and release large amounts of ${c[1]}.`,
    ['Describe the path of the protein from where it is made to outside the cell.', '리보솜|It is made on ribosomes on the rough endoplasmic reticulum.', '소포체|It is folded and moved in vesicles to the Golgi apparatus.', '골지체|It is modified and packaged in the Golgi apparatus.', '세포 밖으로|Secretory vesicles fuse with the cell surface membrane (exocytosis).'],
    ['These cells contain many mitochondria. Explain why.', 'ATP|They supply ATP…', '어디에 쓰나|…for protein synthesis and for moving vesicles.'],
    ['Give two differences between this cell and a bacterium.', '핵|The bacterium has no nucleus.', '리보솜|The bacterium has smaller (70S) ribosomes and no membrane-bound organelles.'],
    ['Why are viruses not treated with antibiotics?', '세포가 아님|Viruses have no cell wall, ribosomes or metabolism of their own for the antibiotic to act on.']]; });
  add('mxw_bi5', 'bio', 'bi5', '유사분열 지수', r => { const t = P(r, 200, 250, 400, 500), m = r(6, 18) * t / 100, h = P(r, 20, 24); return [`In a root tip, ${m} of ${t} cells are in mitosis. The cell cycle lasts ${h} hours.`,
    ['Calculate the mitotic index as a percentage.', `계산|${m} ÷ ${t} × 100 = ${F(m / t * 100)}%`],
    ['Estimate how long mitosis lasts, in minutes.', `비율이 시간|${F(m / t, 4)} × ${h} h = ${F(m / t * h)} h`, `분으로|${F(m / t * h * 60, 1)} minutes`],
    ['Describe what happens to the chromosomes in metaphase and anaphase.', '중기|In metaphase, the chromosomes line up at the equator.', '후기|In anaphase, the centromeres divide and the chromatids move to opposite poles.'],
    [`DNA is copied before mitosis. Explain what “semi-conservative” means.`, '한 가닥은 원래 것|Each new DNA molecule has one original strand and one new strand.'],
    ['A cancer drug stops spindle fibres from forming. Explain how this stops tumour growth.', '분리가 안 됨|The chromatids cannot be pulled apart, so the cells cannot complete mitosis.']]; });
  add('mxw_bi6', 'bio', 'bi6', '유전자에서 단백질까지', r => { const n = r(80, 300), T = P(r, ['TAC GGA CTT', 'AUG CCU GAA', 'Met–Pro–Glu'], ['TAC AAA CGA', 'AUG UUU GCU', 'Met–Phe–Ala'], ['TAC CCA GTG', 'AUG GGU CAC', 'Met–Gly–His']); return [`The template strand of a gene begins ${T[0]}.`,
    ['Write the mRNA sequence and the first three amino acids. (Use: AUG Met, CCU Pro, GAA Glu, UUU Phe, GCU Ala, GGU Gly, CAC His)', `mRNA|${T[1]}`, `아미노산|${T[2]}`],
    [`The protein has ${n} amino acids. What is the smallest number of bases in its coding mRNA, including the stop codon?`, `코돈 수|${n} + 1 = ${n + 1} codons`, `염기 수|${n + 1} × 3 = ${3 * (n + 1)}`],
    ['Explain why the gene in a eukaryote is usually longer than this.', '인트론|It contains introns, which are removed by splicing.'],
    ['One base is deleted near the start of the gene. Explain why this has a larger effect than a substitution.', '틀 이동|It causes a frame shift.', '뒤가 모두 바뀜|Every codon after the deletion is changed.']]; });
  add('mxw_bi7', 'bio', 'bi7', '광합성의 두 단계', r => { const c = P(r, ['light is turned off', 'GP increases and RuBP decreases', 'Without light there is no ATP or reduced NADP.', 'GP is not changed to TP, and RuBP is not remade, but CO₂ is still fixed.'], ['carbon dioxide is removed', 'RuBP increases and GP decreases', 'RuBP has no CO₂ to react with.', 'RuBP is still remade from TP for a while, but no new GP is formed.']), n = r(2, 9); return [`Algae are photosynthesising in bright light with plenty of carbon dioxide.`,
    ['Describe what happens in photolysis and state why it is important.', '물의 분해|Water is split into protons, electrons and oxygen.', '하는 일|The electrons replace those lost from chlorophyll.'],
    [`Suddenly the ${c[0]}. Predict the change in the amounts of GP and RuBP.`.replace('the carbon', 'carbon'), `변화|${c[1]}.`],
    ['Explain your prediction.', `첫째 까닭|${c[2]}`, `둘째 까닭|${c[3]}`],
    [`How many turns of the Calvin cycle are needed to make ${n} molecules of glucose?`, `한 분자에 여섯 번|${n} × 6 = ${6 * n} turns`]]; });
  add('mxw_bi24', 'bio', 'bi24', '독과 시냅스', r => { const d = P(r, ['blocks the enzyme acetylcholinesterase', 'Acetylcholine is not broken down and stays in the synaptic cleft.', 'The muscle is stimulated again and again, so it cannot relax.'], ['blocks acetylcholine receptors on the muscle', 'Acetylcholine cannot bind, so sodium ion channels do not open.', 'No action potential forms in the muscle, so it is paralysed.'], ['stops calcium ions from entering the presynaptic knob', 'Vesicles do not fuse with the presynaptic membrane.', 'No acetylcholine is released, so the muscle is paralysed.']), a = r(22, 27) / 10, b = a - r(4, 7) / 10; return [`A poison ${d[0]}.`,
    ['Describe the normal events at a synapse after an action potential arrives.', '칼슘|Calcium ion channels open and Ca²⁺ enters the presynaptic knob.', '소포|Vesicles fuse with the membrane and release acetylcholine.', '확산과 결합|It diffuses across the cleft and binds to receptors.', '나트륨|Sodium ion channels open and the postsynaptic membrane is depolarised.'],
    ['Explain the effect of the poison on the muscle.', `시냅스에서|${d[1]}`, `근육에서|${d[2]}`],
    [`During contraction a sarcomere shortens from ${F(a)} µm to ${F(b)} µm. Find the percentage change and state which band does not change in length.`, `퍼센트|(${F(a)} − ${F(b)}) ÷ ${F(a)} × 100 = ${F((a - b) / a * 100, 1)}%`, '길이가 그대로인 것|The A band']]; });
  add('mxw_bi19', 'bio', 'bi19', '꽃가루관 실험', r => { const a = [r(5, 15), r(60, 80), r(30, 45)]; return [`Pollen grains were placed in sucrose solutions. After two hours, the percentage that had grown tubes was ${a[0]}% in 0% sucrose, ${a[1]}% in 10% sucrose and ${a[2]}% in 30% sucrose.`,
    ['Describe the pattern in the results.', '늘었다가 줄어듦|Germination rises to a maximum at about 10% sucrose and then falls.', '숫자 인용|For example, it changes from ' + a[0] + '% to ' + a[1] + '%.'],
    ['Suggest why few tubes grow in 0% and in 30% sucrose.', '0%|There is no sugar for respiration, and some grains burst as water enters.', '30%|Water leaves the grains by osmosis, because the solution has a lower water potential.'],
    ['Describe what happens after the pollen tube reaches the ovule.', '첫 정핵|One male gamete fuses with the egg cell to form the zygote.', '둘째 정핵|The other fuses with the polar nuclei to form the triploid endosperm.'],
    ['Give one advantage of cross-pollination.', '다양성|It increases genetic variation, so some plants may survive if conditions change.']]; });
  add('mxw_bi12', 'bio', 'bi12', '콩팥의 거르기', r => { const g = P(r, 120, 125), u = r(8, 20) / 10, s = P(r, 'after drinking a lot of water', 'after running on a hot day'); const dry = /hot/.test(s); return [`The kidneys of a student filter ${g} cm³ of fluid each minute and make ${F(u)} cm³ of urine each minute.`,
    ['What percentage of the filtered fluid is reabsorbed?', `다시 흡수된 양|${g} − ${F(u)} = ${F(g - u)} cm³`, `퍼센트|${F((g - u) / g * 100)}%`],
    ['Explain how high pressure is produced in the glomerulus.', '굵기 차이|The afferent arteriole is wider than the efferent arteriole.'],
    ['Glucose and protein are normally absent from urine. Explain why for each.', '단백질|Protein molecules are too large to be filtered.', '포도당|Glucose is filtered but all of it is reabsorbed in the proximal convoluted tubule.'],
    [`Explain how the body changes the volume of urine ${s}.`, dry ? '감지|The water potential of the blood falls. Osmoreceptors in the hypothalamus detect this.' : '감지|The water potential of the blood rises. Osmoreceptors in the hypothalamus detect this.', dry ? 'ADH|The pituitary releases more ADH.' : 'ADH|The pituitary releases less ADH.', dry ? '집합관|The collecting duct becomes more permeable, so more water is reabsorbed.' : '집합관|The collecting duct becomes less permeable, so less water is reabsorbed.', dry ? '오줌|A small volume of concentrated urine is made.' : '오줌|A large volume of dilute urine is made.']]; });
  add('mxw_bi25', 'bio', 'bi25', '포도당 검사 결과 읽기', r => { const a = [r(45, 52) / 10, r(75, 85) / 10, r(50, 56) / 10], b = [r(80, 95) / 10, r(150, 180) / 10, r(130, 145) / 10]; return [`Two people drank a glucose solution. Blood glucose (mmol dm⁻³) at 0, 1 and 2 hours was ${a.map(x => x.toFixed(1)).join(', ')} for person A and ${b.map(x => x.toFixed(1)).join(', ')} for person B.`,
    ['Which person probably has diabetes? Use the data.', 'B|Person B', `근거|The fasting level is higher (${b[0].toFixed(1)}) and it is still ${b[2].toFixed(1)} after two hours.`],
    ['Explain how insulin lowers blood glucose in person A.', '수용체|Insulin binds to receptors on liver and muscle cells.', '운반체|More glucose transport proteins are added to the membrane.', '저장|Glucose is changed to glycogen (glycogenesis).'],
    ['Explain the difference between type 1 and type 2 diabetes.', '1형|In type 1, the β cells do not make insulin.', '2형|In type 2, cells respond less to insulin.'],
    ['Calculate the percentage rise for person B in the first hour.', `계산|(${b[1]} − ${b[0]}) ÷ ${b[0]} × 100 = ${F((b[1] - b[0]) / b[0] * 100, 1)}%`]]; });
  add('mxw_bi13', 'bio', 'bi13', '반성 유전 가계', r => { const d = P(r, ['red–green colour blindness', 'b', 'B'], ['haemophilia', 'h', 'H']); return [`${d[0][0].toUpperCase() + d[0].slice(1)} is caused by a recessive allele (${d[1]}) on the X chromosome. A woman who is a carrier has children with a man who does not have the condition.`,
    ['Write the genotypes of both parents.', `어머니|X${sup(d[2])}X${sup(d[1])}`, `아버지|X${sup(d[2])}Y`],
    ['Find the probability that their first child is a boy with the condition.', `자녀의 유전자형|X${sup(d[2])}X${sup(d[2])}, X${sup(d[2])}X${sup(d[1])}, X${sup(d[2])}Y, X${sup(d[1])}Y`, '확률|¼'],
    ['They already have a boy. What is the probability that this boy has the condition?', '조건이 바뀜|½, because only the two male genotypes are considered.'],
    ['Explain why the condition is more common in males.', '남자는 X가 하나|Males have only one X chromosome, so one recessive allele is enough.', '여자는 둘 필요|Females need two copies of the recessive allele.']]; });
  /* ── 경제 ── */
  const m2 = v => Number.isInteger(+v.toFixed(2)) ? String(+v.toFixed(2)) : v.toFixed(2);
  const big = v => v.toLocaleString('en-GB');
  add('mxw_e1', 'econ', 'e1', '생산가능곡선과 기회비용', r => { const a = r(2, 5) * 10, k = r(2, 4), c = a * k; return [`With all its resources, an economy can make ${a * 4} thousand machines or ${c * 4} thousand tonnes of food. Its production possibility curve is a straight line.`,
    ['Calculate the opportunity cost of one machine.', `나누기|${c * 4} ÷ ${a * 4} = ${k} tonnes of food`],
    [`The economy now makes ${a * 2} thousand machines and ${c * 1} thousand tonnes of food. Is it productively efficient? Explain.`, `곡선 위의 점과 비교|With ${a * 2} thousand machines it could make ${c * 2} thousand tonnes.`, '곡선 안쪽|The point is inside the curve, so some resources are unemployed or badly used.'],
    ['Explain why a real production possibility curve is usually curved.', '자원이 똑같지 않음|Resources are not equally good at making both goods.', '기회비용이 늘어남|So the opportunity cost rises as more of one good is made.'],
    ['Explain how producing more machines today may affect the curve in the future.', '자본재|Machines are capital goods.', '곡선이 바깥으로|They raise productive capacity, so the curve may shift outwards.']]; });
  add('mxw_e15', 'econ', 'e15 e15', '보이지 않는 손과 그 한계', r => { const x = P(r, ['electric cars', 'petrol cars'], ['plant-based food', 'meat'], ['online courses', 'evening classes']); return [`Consumers in a market economy start to prefer ${x[0]} to ${x[1]}.`,
    ['Explain how the price mechanism moves resources between the two markets.', `수요 변화|Demand for ${x[0]} rises and demand for ${x[1]} falls.`, '신호|A higher price signals a shortage.', '유인|Higher profit gives firms an incentive to produce more.', '배분|Resources move towards the growing market.'],
    ['Explain one advantage of a market economy and one advantage of a planned economy.', '시장 경제|Competition encourages efficiency and choice.', '계획 경제|The government can provide public goods and reduce inequality.'],
    ['Why do most countries have a mixed economy?', '둘의 약점을 줄임|The government corrects market failure while markets allocate most goods.']]; });
  add('mxw_e2', 'econ', 'e2', '균형이 바뀌는 과정', r => { const a = r(20, 40) * 10, b = r(5, 10), d = r(5, 10), P0 = r(5, 12), c = a - (b + d) * P0, s = (b + d) * r(1, 3); return [`Demand is Qd = ${a} − ${b}P and supply is Qs = ${c < 0 ? '−' + -c : c} + ${d}P, where P is in pounds.`.replace('= 0 + ', '= '),
    ['Find the equilibrium price and quantity.', `같게 놓기|${a} − ${b}P = ${c < 0 ? '−' + -c : c} + ${d}P`, `가격|P = £${P0}`, `수량|Q = ${a - b * P0}`],
    [`A bad harvest cuts supply by ${s} units at every price. Find the new equilibrium price.`, `새 공급|Qs = ${c - s < 0 ? '−' + (s - c) : c - s} + ${d}P`, `새 가격|P = £${P0 + s / (b + d)}`],
    ['Explain, step by step, how the market reaches the new equilibrium.', '초과 수요|At the old price there is excess demand.', '가격 상승|The price rises.', '양쪽의 반응|Quantity demanded contracts and quantity supplied extends until they are equal.']]; });
  add('mxw_e18', 'econ', 'e18', '탄력성으로 재화 알아보기', r => { const y = P(r, 2, 4, 5), e1 = P(r, 1.5, 2, 3), e2 = -P(r, .4, .5, .8), xp = P(r, 5, 10), xe = P(r, .6, .8, 1.2); return [`When incomes rise by ${y}%, demand for foreign holidays rises by ${F(y * e1)}% and demand for bus travel falls by ${F(-y * e2)}%. When the price of bus travel rises by ${xp}%, demand for bicycles rises by ${F(xp * xe)}%.`,
    ['Calculate the income elasticity of demand for holidays and for bus travel.', `해외여행|${F(y * e1)} ÷ ${y} = +${F(e1)}`, `버스|−${F(-y * e2)} ÷ ${y} = ${F(e2)}`],
    ['Classify both as normal or inferior. Explain.', '해외여행|Holidays are a normal (luxury) good, because YED is positive and greater than 1.', '버스|Bus travel is an inferior good, because YED is negative.'],
    ['Calculate the cross elasticity between bicycles and bus travel and interpret it.', `교차 탄력성|${F(xp * xe)} ÷ ${xp} = +${F(xe)}`, '대체재|It is positive, so they are substitutes.'],
    ['A holiday company expects a recession. Use YED to suggest one action.', '수요가 크게 줄어듦|Demand will fall by a larger percentage than income.', '대응|It could offer cheaper domestic holidays, which are less sensitive to income.']]; });
  add('mxw_e19', 'econ', 'e19', '공공재와 무임승차', r => { const n = r(3, 8) * 100, v = r(4, 9) * 10, c = Math.round(n * v * P(r, .6, .8) / 100) * 100; return [`A coastal village of ${n} people wants a flood wall. It would cost £${big(c)}. Each person values it at £${v}.`.replace(/£(\d),(\d{3})\. Each/, '£$1,$2. Each'),
    ['Is the wall worth building for the village? Show your working.', `모두의 값을 더함|${n} × £${v} = £${big(n * v)}`, `비교|This is greater than £${big(c)}, so it is worth building.`],
    ['Explain why a private firm would probably not build it.', '막을 수 없음|The wall is non-excludable: people who do not pay are still protected.', '줄어들지 않음|It is non-rival: one person’s protection does not reduce another’s.', '무임승차|People have an incentive to free ride, so the firm cannot earn enough revenue.'],
    ['Explain the difference between a public good and a merit good. Give an example of each.', '공공재|A public good, such as street lighting, is non-rival and non-excludable.', '가치재|A merit good, such as education, can be sold but is under-consumed.']]; });
  add('mxw_e6', 'econ', 'e6', '비용표 완성하기', r => { const f = r(4, 9) * 10, m = [0, r(20, 24), r(14, 17), r(15, 18), r(21, 27)], p = m[4] + r(1, 3), v = [...m, p + r(4, 9)].map((_, i, A) => A.slice(0, i + 1).reduce((x, y) => x + y, 0)), T = v.map(x => x + f), pr = T.map((t, q) => p * q - t), best = pr.indexOf(Math.max(...pr)); return [`A firm has fixed costs of £${f}. Its total variable cost for 1 to 5 units is £${v.slice(1).join(', £')}. The price is £${p}.`,
    ['Calculate the marginal cost of the 4th unit and the average total cost of 4 units.', `한계비용|${v[4]} − ${v[3]} = £${v[4] - v[3]}`, `평균비용|(${f} + ${v[4]}) ÷ 4 = £${F(T[4] / 4)}`],
    ['How many units should the firm make to get the highest profit? Explain.', `MC와 가격 비교|The 5th unit would add £${v[5] - v[4]}, which is more than £${p}.`, `산출량|${best} units`],
    ['Calculate the profit or loss at this output.', `이윤|${p} × ${best} − ${T[best]} = ${pr[best] < 0 ? '−' : ''}£${Math.abs(pr[best])}`],
    ['Why does marginal cost rise in the short run?', '고정 요소|At least one factor is fixed.', '수확 체감|Each extra worker adds less output (diminishing returns).']]; });
  add('mxw_e7', 'econ', 'e7', '완전경쟁의 장기 균형', r => { const q = r(5, 12) * 10, p = r(20, 40), ac = p - r(3, 8), av = ac - r(4, 8); return [`A firm in perfect competition sells ${q} units at £${p}. At this output, average total cost is £${ac} and average variable cost is £${av}.`,
    ['Calculate its supernormal profit.', `한 개당|${p} − ${ac} = £${p - ac}`, `모두|£${p - ac} × ${q} = £${big((p - ac) * q)}`],
    ['Explain what will happen in the long run.', '진입|Supernormal profit attracts new firms, because there are no barriers to entry.', '공급 증가와 값 하락|Market supply shifts right and the price falls.', '정상 이윤|Entry stops when price equals average cost and only normal profit is left.'],
    [`The price falls to £${av + 1}. Should the firm close down in the short run?`, `가격과 AVC|No. £${av + 1} is above average variable cost (£${av}).`, '고정비 일부를 메움|Each unit helps to pay part of the fixed cost.']]; });
  add('mxw_e27', 'econ', 'e27', '독점적 경쟁의 장기', r => { const q = r(20, 40), m = q + r(6, 15), c = r(10, 20), c2 = c - r(1, 4); return [`A hairdresser is in monopolistic competition. In the long run it serves ${q} customers a day at an average cost of £${c}. Average cost would be lowest (£${c2}) at ${m} customers.`,
    ['Why does the firm make only normal profit in the long run?', '진입이 쉬움|Barriers to entry are low, so new firms enter when there is supernormal profit.', '수요 감소|Each firm’s demand curve shifts left until price equals average cost.'],
    ['Calculate the excess capacity.', `차이|${m} − ${q} = ${m - q} customers a day`],
    ['Is the market productively and allocatively efficient? Explain.', '생산적 효율|No. Output is not at the lowest average cost.', '배분적 효율|No. Price is above marginal cost.'],
    ['Give one reason why consumers may still like this market.', '다양성|They have more choice and variety.']]; });
  add('mxw_e21', 'econ', 'e21', '두 회사의 가격 결정', r => { const a = r(8, 12), b = a + r(2, 4), c = r(1, 3), d = r(4, 6); return [`Two airlines choose a high or a low price. If both choose high, each earns £${a}m. If both choose low, each earns £${d}m. If one chooses low and the other high, the low-price airline earns £${b}m and the other earns £${c}m.`,
    ['What is the best choice for one airline if the other chooses high? And if the other chooses low?', `상대가 높을 때|Low, because £${b}m is more than £${a}m.`, `상대가 낮을 때|Low, because £${d}m is more than £${c}m.`],
    ['State the likely outcome and explain why it is a problem for the airlines.', '결과|Both choose a low price.', `둘 다 손해|Each earns £${d}m, less than the £${a}m from both choosing high.`],
    ['Explain why the airlines may want to collude and why an agreement may break down.', `담합의 이유|Together they could earn £${2 * a}m.`, '깨지는 이유|Each has an incentive to cheat by cutting its price.', '법|Collusion is usually illegal and can be punished.']]; });
  add('mxw_e9', 'econ', 'e9', '총수요와 총공급의 이동', r => { const x = P(r, ['a large rise in oil prices', 'SRAS', 'left', 'Costs of production rise for most firms.', 'The price level rises and real GDP falls (stagflation).'], ['a fall in consumer confidence', 'AD', 'left', 'Consumption falls, and C is part of AD.', 'The price level and real GDP both fall.'], ['a rise in government spending on hospitals', 'AD', 'right', 'G is part of AD.', 'The price level and real GDP both rise.']), C = r(50, 70) * 10, I = r(12, 20) * 10, G = r(15, 25) * 10, X = r(20, 30) * 10, M = X + r(2, 6) * 10; return [`In an economy, C = £${C}bn, I = £${I}bn, G = £${G}bn, X = £${X}bn and M = £${M}bn.`,
    ['Calculate aggregate demand.', `식|AD = C + I + G + (X − M)`, `값|£${C + I + G + X - M}bn`],
    [`Explain the effect of ${x[0]} on the AD/AS diagram.`, `이동하는 곡선|${x[1]} shifts to the ${x[2]}.`, `까닭|${x[3]}`, `결과|${x[4]}`],
    ['Give two reasons why the AD curve slopes downwards.', '실질 잔액|When prices fall, the real value of money and savings rises, so people spend more.', '무역|Lower prices make exports more competitive.']]; });
  add('mxw_e10', 'econ', 'e10', '승수 효과 계산과 한계', r => { const s = P(r, .1, .15), t = P(r, .15, .2), m = P(r, .1, .15, .2), w = +(s + t + m).toFixed(2), G = r(2, 8), k = 1 / w; return [`In an economy, MPS = ${s}, MPT = ${t} and MPM = ${m}. The government spends an extra £${G}bn on railways.`,
    ['Calculate the multiplier.', `MPW|${s} + ${t} + ${m} = ${w}`, `승수|1 ÷ ${w} = ${F(k)}`],
    ['Calculate the final rise in national income.', `곱하기|${G} × ${F(k)} ≈ £${F(G / w, 1)}bn`],
    ['Explain how the multiplier process works.', '한 사람의 지출은 다른 사람의 소득|The spending becomes income for workers and firms.', '다시 씀|They spend part of it again.', '점점 줄어듦|Each round is smaller, because some income is saved, taxed or spent on imports.'],
    ['Give two reasons why the real effect may be smaller.', '여유가 없을 때|If the economy is near full capacity, prices rise instead of output.', '밀어내기|Higher government borrowing may raise interest rates and crowd out investment.']]; });
  add('mxw_e11', 'econ', 'e11', '실업률 계산과 종류', r => { const e = r(250, 320) / 10, u = r(12, 25) / 10, i = r(6, 10); const x = P(r, ['coal mines close', 'Structural unemployment', 'Retraining and help with moving'], ['a recession begins', 'Cyclical (demand-deficient) unemployment', 'Expansionary fiscal or monetary policy'], ['hotels close for the winter', 'Seasonal unemployment', 'Support for other work during the winter']); return [`A country has ${F(e)} million people in work, ${F(u)} million unemployed and ${i} million adults who are not looking for work.`,
    ['Calculate the unemployment rate.', `경제활동인구|${F(e)} + ${F(u)} = ${F(e + u)} million`, `실업률|${F(u)} ÷ ${F(e + u)} × 100 = ${F(u / (e + u) * 100, 1)}%`],
    [`Workers lose their jobs because ${x[0]}. Name this type of unemployment and suggest a suitable policy.`, `종류|${x[1]}`, `정책|${x[2]}`],
    ['Explain two costs of unemployment.', '개인|People lose income and skills.', '정부|Tax revenue falls and spending on benefits rises.'],
    ['The rate falls, but employment does not rise. Explain how this is possible.', '구직 포기|Some people stop looking for work and leave the labour force.']]; });
  add('mxw_e12', 'econ', 'e12', '실질 성장과 1인당 소득', r => { const n = r(50, 90) / 10, p = r(20, 35) / 10, q = r(5, 15) / 10; return [`In one year, nominal GDP grows by ${F(n)}%, prices rise by ${F(p)}% and the population grows by ${F(q)}%.`,
    ['Estimate the growth of real GDP and of real GDP per person.', `실질 GDP|${F(n)} − ${F(p)} = ${F(n - p)}%`, `1인당|${F(n - p)} − ${F(q)} = ${F(n - p - q)}%`],
    ['Explain the difference between actual and potential growth.', '실제 성장|Actual growth is a rise in real GDP, often from using spare capacity.', '잠재 성장|Potential growth is a rise in productive capacity (LRAS shifts right).'],
    ['Explain two ways in which a government could raise potential growth.', '교육|Spending on education raises labour productivity.', '투자|Tax relief on investment increases the capital stock.'],
    ['Discuss one possible cost of fast growth.', '환경|It may increase pollution and use up resources.', '정도|The size of this cost depends on regulation and technology.']]; });
  add('mxw_e23', 'econ', 'e23', '지니계수와 정책', r => { const a = r(10, 20) / 100, t = r(3, 5) * 10; return [`On a Lorenz diagram the area between the line of equality and the Lorenz curve is ${F(a)}. The total area under the line of equality is 0.5.`,
    ['Calculate the Gini coefficient.', `나누기|${F(a)} ÷ 0.5 = ${F(a * 2)}`],
    ['A new tax and benefit system moves the Lorenz curve closer to the line of equality. What happens to the Gini coefficient and what does this mean?', '값이 작아짐|It falls.', '뜻|Income is shared more equally.'],
    ['Explain the difference between a progressive and a regressive tax. Give an example of each.', '누진세|A progressive tax, such as income tax, takes a larger share from people with higher incomes.', '역진세|A regressive tax, such as VAT on basic goods, takes a larger share from people with lower incomes.'],
    ['Why might real GDP per person be a poor measure of the quality of life?', '분배|It does not show how income is shared.', '빠진 것|It leaves out health, leisure and the environment.']]; });
  add('mxw_e24', 'econ', 'e24', '재정정책과 나랏빚', r => { const T = r(70, 90) * 10, G = T + r(3, 9) * 10, Y = r(20, 28) * 100, D = r(50, 90); return [`A government collects £${T}bn in tax and spends £${G}bn. GDP is £${big(Y)}bn and the national debt is ${D}% of GDP.`,
    ['Calculate the budget deficit in £bn and as a percentage of GDP.', `적자|${G} − ${T} = £${G - T}bn`, `GDP 대비|${G - T} ÷ ${Y} × 100 = ${F((G - T) / Y * 100, 1)}%`],
    ['Explain the difference between the deficit and the debt.', '적자|The deficit is the gap in one year.', '빚|The debt is the total that is still owed from all years.'],
    ['Explain why the deficit grows in a recession even if policy does not change.', '자동 안정화 장치|Tax revenue falls and spending on benefits rises (automatic stabilisers).'],
    ['Discuss whether the government should cut its spending now.', '찬성 근거|Lower borrowing reduces interest payments in the future.', '반대 근거|A cut reduces AD and may increase unemployment.', '조건|It depends on whether the economy is in a recession or near full capacity.']]; });
  add('mxw_e25', 'econ', 'e25', '공급측 정책의 선택', r => { const x = P(r, ['spend £5bn on training', 'cut income tax by £5bn'], ['spend £5bn on railways', 'cut corporation tax by £5bn'], ['spend £5bn on nurseries', 'cut regulation for firms']); return [`A government wants to raise long-run economic growth. It can ${x[0]} or ${x[1]}.`,
    ['Classify each policy as interventionist or market-based.', '첫째|The first is interventionist: the government provides or pays for something.', '둘째|The second is market-based: it gives people or firms stronger incentives.'],
    ['Use LRAS to explain how one of them could raise growth.', '생산 능력|Productivity or the quantity of factors rises.', 'LRAS 이동|LRAS shifts to the right.', '결과|Real GDP can rise without higher inflation.'],
    ['Explain one policy conflict that may appear.', '충돌|For example, a tax cut may increase the budget deficit or inequality.'],
    ['Which policy would you choose? Justify your answer.', '고른 까닭|A clear choice linked to one piece of evidence.', '한계|A limitation, such as a long time lag or uncertain results.']]; });
  add('mxw_e14', 'econ', 'e14', '관세의 효과 계산', r => { const pw = r(8, 15), t = r(2, 4), d0 = r(70, 90), s0 = r(15, 30), dd = r(3, 8), ds = r(4, 9), m1 = d0 - dd - s0 - ds; return [`The world price of a shirt is £${pw}. At this price a country demands ${d0}m shirts and makes ${s0}m itself. A tariff of £${t} reduces demand by ${dd}m and raises home output by ${ds}m.`,
    ['Calculate imports before and after the tariff.', `전|${d0} − ${s0} = ${d0 - s0}m`, `후|${d0 - dd} − ${s0 + ds} = ${m1}m`],
    ['Calculate the tariff revenue.', `곱하기|£${t} × ${m1}m = £${t * m1}m`],
    ['Who gains and who loses from the tariff?', '이득|Home producers and the government gain.', '손해|Consumers pay more and buy less, and foreign producers sell less.'],
    ['Evaluate the argument that the tariff protects jobs.', '찬성|Jobs in the protected industry may be saved in the short run.', '반대|Other countries may retaliate, and jobs in exporting industries may be lost.', '판단|The result depends on whether the industry can become competitive.']]; });
  add('mxw_e16', 'econ', 'e16', '개발도상국과 다국적 기업', r => { const w = r(2, 6) * 1000, k = r(3, 8); return [`A multinational company plans a factory in a low-income country. It would employ ${big(w)} people and send ${k * 10}% of its profit back to its home country.`,
    ['Explain two possible benefits for the host country.', '일자리와 소득|Jobs and incomes rise, and this has a multiplier effect.', '기술|Workers and local firms learn new skills and technology.'],
    ['Explain two possible problems.', '이익 유출|Much of the profit leaves the country.', '환경이나 노동|Weak regulation may lead to pollution or poor working conditions.'],
    ['Suggest one policy that could increase the benefit to the host country.', '정책|For example, it could require the use of local suppliers or training for local workers.'],
    ['Primary product dependency is a problem for some low-income countries. Explain why.', '값이 불안정|Prices of primary products change a lot, so export income is uncertain.']]; });
  /* ── 경영 ── */
  add('mxw_b11', 'biz', 'b11', '기업의 크기 재기', r => { const a = [r(20, 40), r(8, 15) * 10], b = [r(8, 15), r(20, 40) * 10], t = r(3, 7) * 100; return [`Firm A has revenue of £${a[0]}m and ${a[1]} employees. Firm B has revenue of £${b[0]}m and ${b[1]} employees. The market is worth £${t}m.`,
    ['Calculate the market share of each firm.', `A|${a[0]} ÷ ${t} × 100 = ${F(a[0] / t * 100, 1)}%`, `B|${b[0]} ÷ ${t} × 100 = ${F(b[0] / t * 100, 1)}%`],
    ['Which firm is larger? Explain why the answer is not simple.', '매출로는 A|Firm A is larger by revenue and market share.', '직원 수로는 B|Firm B is larger by number of employees.', '까닭|The measures differ, because Firm B may use more labour and Firm A more machines.'],
    ['Explain how a business adds value. Use an example.', '뜻|Value added is the selling price minus the cost of bought-in materials.', '예|For example, good design or a brand lets the firm charge more for the same materials.']]; });
  add('mxw_b12', 'biz', 'b12', '법적 형태를 바꿀까', r => { const d = r(4, 9) * 10, s = r(10, 30); return [`Nadia is a sole trader who runs a bakery. She has £${s},000 in savings. She wants to borrow £${d},000 to open a second shop and may form a private limited company.`,
    ['Explain what would happen to her savings if the business failed with large debts, as a sole trader and as a limited company.', '개인 사업자|As a sole trader she has unlimited liability, so she could lose her savings and home.', '유한회사|With limited liability she could lose only the money that she put into the company.'],
    ['Give one advantage and one disadvantage of forming a company.', '장점|She can sell shares to family and friends to raise finance.', '단점|Accounts must be published, and there is more paperwork.'],
    ['Should she form a company? Justify your answer.', '상황과 연결|She is taking a larger risk by borrowing £' + d + ',000, so limited liability is valuable.', '조건|However, a bank may still ask for a personal guarantee.', '판단|A clear recommendation that follows from the points.']]; });
  add('mxw_b13', 'biz', 'b13', 'SMART한 목표', r => { const a = r(30, 60) * 10, p = P(r, 8, 10, 12), x = Math.round(a * (1 + p / 100) * P(r, .96, 1.03)); const w = P(r, 'café chain', 'gym', 'bookshop', 'taxi firm'); return [`A ${w} with yearly revenue of £${a}k writes this objective: “We want to sell more and be better.”`,
    ['Explain two reasons why this is not a SMART objective.', '재지 못함|It is not measurable: there is no number.', '기한이 없음|It has no time limit.'],
    ['Rewrite it as a SMART objective.', `숫자와 기한|For example: “Increase sales revenue from £${a}k by ${p}% by the end of next year.”`],
    [`It then sets this target: raise revenue from £${a}k by ${p}%. Actual revenue is £${x}k. Was the target met?`, `목표|${a} × ${F(1 + p / 100)} = £${F(a * (1 + p / 100))}k`, x >= a * (1 + p / 100) ? `비교|Yes, by £${F(x - a * (1 + p / 100))}k.` : `비교|No. It was £${F(a * (1 + p / 100) - x)}k short.`],
    ['Explain the difference between an objective and a strategy.', '목표|An objective is what the business wants to achieve.', '전략|A strategy is the long-term plan for achieving it.']]; });
  add('mxw_b14', 'biz', 'b14', 'SWOT과 PESTEL 나누기', r => { const m = r(4, 9) * 10, s = r(10, 30), g1 = P(r, 5, 10, 20); return [`A bicycle maker has a loyal brand but old machines. Its market is worth £${m}m and grows by ${g1}% a year. The government plans new cycle lanes, and cheap imports are increasing.`,
    ['Use the information to give one strength, one weakness, one opportunity and one threat.', '강점|Strength: a loyal brand', '약점|Weakness: old machines', '기회|Opportunity: new cycle lanes or a growing market', '위협|Threat: cheap imports'],
    ['Explain why “strength” and “opportunity” are different.', '안과 밖|Strengths are internal and under the firm’s control; opportunities are external.'],
    [`The firm has ${s}% of the market. Estimate its sales next year if its share does not change.`, `지금 매출|${m} × ${s / 100} = £${F(m * s / 100)}m`, `내년|£${F(m * s / 100)}m × ${1 + g1 / 100} = £${F(m * s / 100 * (1 + g1 / 100))}m`],
    ['Which PESTEL factor is the plan for cycle lanes? Explain how it could affect the firm.', '요인|Political', '영향|More people may cycle, so demand for bicycles may rise.']]; });
  add('mxw_b15', 'biz', 'b15', '윤리적인 결정의 비용', r => { const q = r(20, 60), c = P(r, 1, 2), e = r(5, 15), m = r(6, 12); return [`A clothing firm sells ${q},000 shirts a year. Changing to an ethical supplier would add £${c} to the cost of each shirt. The firm expects to sell ${e},000 more shirts. The present contribution is £${m} per shirt.`,
    ['Calculate total contribution before and after the change.', `전|${q},000 × £${m} = £${big(q * m * 1000)}`, `후|${q + e},000 × £${m - c} = £${big((q + e) * (m - c) * 1000)}`],
    [`What is the effect on profit, if fixed costs do not change?`, `차이|${(q + e) * (m - c) - q * m < 0 ? '−' : '+'}£${big(Math.abs((q + e) * (m - c) - q * m) * 1000)}`],
    ['Explain how two different stakeholder groups may see this change.', '고객이나 사회 단체|Some customers and pressure groups will support it.', '주주|Shareholders may worry about lower profit per shirt.'],
    ['Is ethical behaviour always good for profit? Evaluate.', '좋은 점|It can improve reputation, sales and staff motivation.', '나쁜 점|It raises costs, and some customers care only about price.', '판단|It depends on the target market and on how well the firm communicates the change.']]; });
  add('mxw_b17', 'biz', 'b17', '설문 조사 따져 보기', r => { const n = r(4, 9) * 10, y = r(55, 80), N0 = r(5, 20); return [`A gym asks ${n} of its own members whether they would pay for a yoga class. ${y}% say yes. The town has ${N0},000 adults.`,
    [`The manager says that ${F(N0 * y / 100, 1)},000 adults in the town will buy the class. Show how this number was found.`.replace(/(\d+)\.(\d),000/, (m, a, b) => `${a},${b}00`), `계산|${N0},000 × ${F(y / 100)} = ${big(Math.round(N0 * y * 10))}`],
    ['Explain two reasons why this estimate is unreliable.', '표본 편향|Members already like exercise, so the sample is biased.', '표본 크기|The sample is small.', ],
    ['Suggest a better sampling method.', '방법|A stratified or quota sample of adults in the town, by age and gender', '까닭|It would represent the market better.'],
    ['Explain the difference between primary and secondary research and give one advantage of each.', '1차 조사|Primary research is new data collected for this purpose, so it fits the question.', '2차 조사|Secondary research already exists, so it is quick and cheap.']]; });
  add('mxw_b18', 'biz', 'b18', '제품 수명 주기와 포트폴리오', r => { const a = [r(2, 4), r(8, 14), r(20, 26)]; a.push(a[2] + r(0, 1), a[2] - r(5, 9)); return [`Sales of a game console over five years were £${a.join('m, £')}m.`,
    ['Name the stage of the product life cycle in year 2 and in year 4. Use the data.', `2년|Growth, because sales rise from £${a[0]}m to £${a[1]}m.`, '4년|Maturity, because sales have almost stopped growing.'],
    ['Calculate the percentage fall in year 5.', `계산|(${a[3]} − ${a[4]}) ÷ ${a[3]} × 100 = ${F((a[3] - a[4]) / a[3] * 100, 1)}%`],
    ['Explain two extension strategies for the console.', '새 시장이나 새 쓰임|Sell it in new countries or to a new age group.', '바꾸기|Launch a smaller or improved version, or cut the price.'],
    ['In the Boston Matrix the console was a “cash cow” in year 4. Explain what this means and how it can help other products.', '뜻|It has a high share of a slow-growing market.', '도움|Its cash can pay for the development of new products.']]; });
  add('mxw_b19', 'biz', 'b19', '값을 내릴까', r => { const p = P(r, 20, 40, 50), q = r(4, 9) * 100, c = p * .4, d = P(r, 1.3, 1.6, 2.2), p2 = p * .9, q2 = Math.round(q * (1 + .1 * d)); return [`A shop sells ${q} bags a month at £${p}. The variable cost is £${F(c)} per bag. It cuts the price by 10%, and sales rise to ${q2}.`,
    ['Calculate the price elasticity of demand.', `수량 변화|+${F((q2 - q) / q * 100, 1)}%`, `PED|${F((q2 - q) / q * 100, 1)} ÷ −10 = ${F(-(q2 - q) / q * 10)}`],
    ['Calculate the change in revenue and in total contribution.', `매출|${big(p * q)} → ${big(Math.round(p2 * q2))}: ${p2 * q2 >= p * q ? '+' : '−'}£${big(Math.round(Math.abs(p2 * q2 - p * q)))}`, `공헌이익|(${F(p2)} − ${F(c)}) × ${q2} − (${p} − ${F(c)}) × ${q} = ${(p2 - c) * q2 - (p - c) * q < 0 ? '−' : ''}£${big(Math.round(Math.abs((p2 - c) * q2 - (p - c) * q)))}`],
    ['Was the price cut a good decision? Explain.', '매출과 이익은 다름|Revenue may rise while contribution falls, because each bag earns less.', '판단|The decision should be based on contribution, competitors’ reactions and the brand image.']]; });
  add('mxw_b20', 'biz', 'b20', '유통 경로 고르기', r => { const p = r(20, 60), c = p * .35, m = P(r, 30, 40), d = r(3, 6); return [`A small company makes watches for £${m2(c)} each. It can sell them in shops for £${p}, where the shop keeps ${m}% of the price, or on its own website for £${p}, where delivery costs the company £${d}.`,
    ['Calculate the profit per watch for each channel.', `가게|${p} × ${F(1 - m / 100)} − ${m2(c)} = £${m2(p * (1 - m / 100) - c)}`, `웹사이트|${p} − ${d} − ${m2(c)} = £${m2(p - d - c)}`],
    ['Explain two reasons why the company may still use shops.', '보고 만져 봄|Customers can see and try the product.', '널리 알려짐|Shops reach customers who do not know the website.'],
    ['Explain how the marketing mix should fit together for a luxury watch.', '값과 장소|A high price needs selective outlets.', '촉진|Promotion should support the exclusive image.']]; });
  add('mxw_b21', 'biz', 'b21', '자금 조달 방법', r => { const n = r(5, 12) * 10, i = P(r, 6, 8, 10), y = r(3, 5), s = P(r, 20, 25, 30); return [`A firm needs £${n},000 for a new machine that will last ${y + 3} years. It can take a bank loan at ${i}% simple interest a year for ${y} years or sell ${s}% of its shares.`,
    ['Calculate the total interest on the loan.', `계산|${n},000 × ${i / 100} × ${y} = £${big(n * 1000 * i / 100 * y)}`],
    ['Give one advantage and one disadvantage of each method for the owner.', '대출의 장점|With a loan the owner keeps full control.', '대출의 단점|Interest must be paid even if the firm makes a loss.', '주식의 장점|Share capital does not have to be repaid.', '주식의 단점|Profit and control are shared.'],
    ['Why would an overdraft be unsuitable here?', '기간이 안 맞음|An overdraft is for short-term needs, but the machine will be used for many years.']]; });
  add('mxw_b6', 'biz', 'b6', '현금흐름 예측', r => { const o = r(2, 6), a = [r(8, 12), r(6, 9), r(16, 22)], b = [r(11, 14), r(12, 15), r(10, 13)], n = a.map((x, i) => x - b[i]), c = []; n.reduce((t, x) => (c.push(t + x), t + x), o); const f = v => (v < 0 ? '−' : '') + '£' + Math.abs(v) + 'k'; return [`A toy shop starts October with £${o}k. Cash inflows for October, November and December are £${a.join('k, £')}k. Outflows are £${b.join('k, £')}k.`,
    ['Calculate the closing balance for each month.', `10월|${f(c[0])}`, `11월|${f(c[1])}`, `12월|${f(c[2])}`],
    ['In which months does the shop have a problem? Suggest two solutions.', `문제|${c.map((v, i) => v < 0 ? ['October', 'November', 'December'][i] : 0).filter(Boolean).join(' and ') || 'None, but the balance is lowest in ' + ['October', 'November', 'December'][c.indexOf(Math.min(...c))]}`, '들어오는 돈 앞당기기|Ask customers to pay earlier or offer a discount for cash.', '나가는 돈 늦추기|Ask suppliers for a longer credit period or arrange an overdraft.'],
    ['Explain how a profitable business can run out of cash.', '외상 매출|Sales on credit count as revenue before the cash arrives.', '때가 다름|Stock and wages must be paid for first.']]; });
  add('mxw_b24', 'biz', 'b24', '조직을 납작하게', r => { const s = P(r, 3, 4, 5); return [`A firm has one director, ${s} managers, ${s * s} supervisors and ${s ** 3} workers. Every span of control is the same.`,
    ['State the span of control and the number of levels.', `관리 범위|${s}`, '층|4 levels'],
    ['The firm removes the supervisors. What is the new span of control of each manager?', `나누기|${s ** 3} ÷ ${s} = ${s * s}`],
    ['Explain two advantages of this delayering.', '소통|Messages pass through fewer levels, so communication is faster.', '비용과 동기|Wage costs fall, and workers get more responsibility.'],
    ['Explain two problems that may follow.', '관리자의 부담|Managers have too many people to supervise.', '불안과 승진|Staff may fear for their jobs, and there are fewer chances of promotion.']]; });
  add('mxw_b25', 'biz', 'b25', '합병 뒤의 문화 충돌', r => { const x = P(r, ['a large bank', 'role', 'a small app company', 'task'], ['a family firm with one strong leader', 'power', 'a team of designers', 'person']), a = r(8, 12), b = a + r(8, 15); return [`${x[0][0].toUpperCase() + x[0].slice(1)} buys ${x[2]}. After one year, labour turnover has risen from ${a}% to ${b}%.`,
    ['Use Handy’s model to identify the likely culture of each firm before the takeover.', `첫째|${x[1][0].toUpperCase() + x[1].slice(1)} culture`, `둘째|${x[3][0].toUpperCase() + x[3].slice(1)} culture`],
    ['By how many percentage points and by what percentage has turnover risen?', `퍼센트포인트|${b - a} percentage points`, `퍼센트|${b - a} ÷ ${a} × 100 = ${F((b - a) / a * 100, 1)}%`],
    ['Explain how different cultures may have caused this.', '결정 방식|Staff who were used to freedom may dislike new rules and slow decisions.', '결과|They may feel less valued and leave.'],
    ['Suggest two actions to reduce the problem.', '소통과 참여|Explain the reasons for change and involve staff in decisions.', '존중|Keep some working methods of the smaller firm.']]; });
  add('mxw_b26', 'biz', 'b26', '변화에 대한 저항', r => { const c = r(3, 8) * 10, s = r(2, 5); return [`A factory will install robots for £${c},000. They will save £${s},000 a month. Many workers are against the change.`,
    ['Calculate the payback period in months.', `나누기|${c} ÷ ${s} = ${F(c / s, 1)} months`],
    ['Explain two reasons why workers may resist.', '일자리 걱정|They fear losing their jobs.', '기술 걱정|They worry that they do not have the skills for the new system.'],
    ['Use Lewin’s three steps to describe how to manage the change.', '녹이기|Unfreeze: explain why the change is needed.', '바꾸기|Change: train staff and introduce the robots in stages.', '다시 얼리기|Refreeze: make the new method normal and reward good use.'],
    ['“People who resist change are always wrong.” Comment.', '아닐 수 있음|No. Resistance can show real problems, such as safety risks or poor planning.']]; });
  add('mxw_b28', 'biz', 'b28', '재고 그래프 읽기', r => { const mx = r(6, 9) * 100, b = P(r, 100, 150, 200), w = P(r, 4, 5), u = Math.round((mx - b) / w / 10) * 10, l = P(r, 1, 2); return [`A shop uses ${u} boxes a week. The maximum stock is ${b + u * w} boxes, the buffer stock is ${b} boxes and delivery takes ${l} week${l > 1 ? 's' : ''}.`,
    ['Calculate the reorder level and the reorder quantity.', `재주문 수준|${u} × ${l} + ${b} = ${u * l + b} boxes`, `재주문량|${b + u * w} − ${b} = ${u * w} boxes`],
    ['How often does the shop order?', `간격|${u * w} ÷ ${u} = every ${w} weeks`],
    [`A delivery is two weeks late. Does the shop run out of stock?`, `두 주 동안 쓰는 양|2 × ${u} = ${2 * u} boxes`, 2 * u > b ? `비교|Yes, because this is more than the buffer stock of ${b}.` : `비교|No, because the buffer stock of ${b} is enough.`],
    ['Evaluate a change to just-in-time deliveries for this shop.', '장점|Storage costs and waste fall.', '단점|Any late delivery stops sales.', '조건|It works only with very reliable suppliers and steady demand.']]; });
  add('mxw_b29', 'biz', 'b29', '이직률과 채용 비용', r => { const n = P(r, 50, 80, 100, 120), l = r(8, 20), c = r(2, 5); return [`A hotel has an average of ${n} employees. Last year ${l} of them left. Replacing one person costs £${c},000.`,
    ['Calculate labour turnover and the yearly cost of replacing staff.', `이직률|${l} ÷ ${n} × 100 = ${F(l / n * 100, 1)}%`, `비용|${l} × £${c},000 = £${big(l * c * 1000)}`],
    ['Explain two causes of high turnover in hotels.', '임금과 시간|Low pay and long or irregular hours', '승진|Few chances of training or promotion'],
    ['Give one advantage and one disadvantage of recruiting from inside the hotel.', '장점|It is quicker, and the person is already known.', '단점|It brings no new ideas and leaves another job empty.'],
    ['Recommend one action to reduce turnover. Justify it.', '행동과 연결|For example, regular shifts would reduce the main cause of leaving.', `숫자와 비교|The cost should be less than the £${big(l * c * 1000)} spent on replacing staff.`]]; });
  add('mxw_b7', 'biz', 'b7', '동기부여 이론을 현장에', r => { const x = P(r, [10, 12], [8, 10], [15, 18]), u = x[0] * P(r, 30, 40); return [`Workers in a factory make ${u} parts a day in teams of 10. The firm introduces a bonus for each part. Output rises to ${u / x[0] * x[1]}, but the number of faulty parts also rises.`,
    ['Calculate the percentage rise in output.', `계산|${u / x[0] * x[1] - u} ÷ ${u} × 100 = ${F((x[1] - x[0]) / x[0] * 100, 1)}%`],
    ['Which theorist would expect output to rise? Explain.', 'Taylor|Taylor believed that money is the main motivator (piece rate).'],
    ['Use Herzberg’s theory to explain why the bonus may not work for long.', '위생 요인|Pay is a hygiene factor: it prevents dissatisfaction…', '동기 요인|…but real motivation comes from achievement, recognition and responsibility.'],
    ['Suggest one non-financial method for this factory and explain how it could reduce faults.', '방법|Job enrichment or quality circles', '연결|Workers take responsibility for quality and can suggest improvements.']]; });
  add('mxw_b30', 'biz', 'b30', '리더십 방식 고르기', r => { const x = P(r, ['a fire service during an emergency', 'Autocratic', 'Decisions must be fast and everyone must follow the same order.'], ['a team of software engineers designing a new product', 'Democratic', 'Skilled staff have useful ideas, and there is time to discuss them.'], ['a research group of experienced scientists', 'Laissez-faire', 'The staff are experts who can plan their own work.']); return [`A new leader takes charge of ${x[0]}.`,
    ['Recommend a leadership style and justify it.', `방식|${x[1]}`, `까닭|${x[2]}`],
    ['Describe one situation in which the same style would fail.', '상황이 다르면|It would fail if the task, the time available or the skills of the staff were very different.'],
    ['Explain the difference between McGregor’s Theory X and Theory Y managers.', 'X 이론|A Theory X manager believes that workers dislike work and must be controlled.', 'Y 이론|A Theory Y manager believes that workers can enjoy work and take responsibility.'],
    ['Explain the difference between management and leadership.', '관리|Managers plan, organise and control.', '리더십|Leaders set a vision and inspire people to follow it.']]; });
  add('mxw_b32', 'biz', 'b32', '해외로 나가기', r => { const e1 = P(r, 1.2, 1.25), e2 = +(e1 + .05 * r(1, 3)).toFixed(2), p = r(3, 9) * 20; return [`A UK furniture firm sells a chair in the USA for $${p}. The exchange rate changes from £1 = $${e1.toFixed(2)} to £1 = $${e2.toFixed(2)}.`,
    ['Calculate the revenue per chair in pounds before and after the change.', `전|${p} ÷ ${e1.toFixed(2)} = £${m2(p / e1)}`, `후|${p} ÷ ${e2.toFixed(2)} = £${m2(p / e2)}`],
    ['Has the pound appreciated or depreciated? Explain the effect on the firm.', '오름|It has appreciated.', '영향|The firm earns less for each chair or must raise its dollar price.'],
    ['Compare exporting with a joint venture as ways of entering the US market.', '수출|Exporting is cheap and low-risk, but transport costs and tariffs are higher.', '합작|A joint venture shares risk and brings local knowledge, but control and profit are shared.'],
    ['Explain one way in which the firm could become more sustainable and one benefit of this.', '방법|For example, it could use certified wood or reduce packaging.', '이익|This may cut waste costs and attract customers.']]; });
  return { L, add, P, F, N, sup, fr };
})();

;
/* IEN_SAFE60_V1: 자꾸 놓치는 것. 틀린 답과 못 받은 채점 줄을 보고 무엇을 놓쳤는지 종류(K)로 나눈다.
   여기는 나누기만 한다. 기록은 app.js가 S.ms에 {d 날, k 문제 열쇠, u 단원, c 종류}로 쌓는다.
   종류의 이름(첫 칸)은 기록에 남으니 바꾸거나 지우지 않는다. 뒤에만 더한다. */
window.MISS60 = (() => {
  // [종류, 이름, 고치는 방법, 연습 단추에 쓰는 말('' = 긴 문제로 연습)]
  const K = [
    ['sign', '부호 (+, −)', '풀이를 한 줄에 하나씩 쓰고, 옮기거나 괄호를 풀 때마다 부호에 동그라미를 치세요. 음수를 빼면 더하기가 돼요. 끝나면 답을 처음 식에 넣어 보세요.', '계산'],
    ['unit', '단위와 자릿수', '계산하기 전에 단위부터 맞추세요. 식 옆에 단위를 같이 쓰면 바로 보여요. %는 100으로, cm³는 1000으로 나눠 dm³로 바꿔요. 답을 쓸 때도 단위를 붙이세요.', '계산'],
    ['round', '반올림', '중간 계산에서는 반올림하지 말고 계산기 숫자를 그대로 이어 쓰세요. 문제가 정한 자리까지는 마지막에 한 번만 줄여요.', '계산'],
    ['half', '2배나 절반', '식에 있는 ½이나 2를 빠뜨렸는지 보세요. 반지름과 지름, 한쪽과 양쪽, 삼각형 넓이에서 자주 생겨요.', '계산'],
    ['inv', '거꾸로 나누기', '무엇을 무엇으로 나누는지 먼저 말로 써 보세요. 답이 너무 크거나 작으면 나누는 순서를 의심하세요.', '계산'],
    ['calc', '계산', '식은 세웠는데 숫자가 틀렸어요. 계산기에 괄호를 넣고, 대강 어림한 값과 견줘 보세요.', '계산'],
    ['setup', '식 세우기', '아는 값을 기호와 함께 먼저 적고, 쓸 공식을 한 줄로 쓴 다음 숫자를 넣으세요. 그 한 줄에도 점수가 있어요.', '계산'],
    ['cond', '조건과 빠뜨린 경우', '답을 쓰기 전에 세 가지를 물어보세요. 답이 하나 더 있나? 범위에 들어가나? 적분 상수 +c를 썼나? 버리는 답은 버리는 까닭도 써야 점수를 받아요.', '계산'],
    ['why', '이유와 근거', '문장을 because나 so로 이어서 “무엇이 어떻게 되어서, 그래서 어떻게 된다”까지 쓰세요. 원인만 쓰면 한 점만 받아요.', ''],
    ['judge', '판단과 결론', '마지막 줄에 답을 분명히 쓰고, 가장 큰 까닭 하나와 그 답이 바뀌는 경우를 붙이세요.', ''],
    ['graph', '그래프와 그림', '축 이름과 단위부터 읽고, 시작점, 꺾이는 점, 기울기를 차례로 보세요. 그릴 때는 축, 선, 만나는 점에 이름을 다 쓰세요.', '그래프'],
    ['check', '틀린 곳 찾기', '줄마다 “앞줄에서 여기로 올 수 있나?” 하고 하나씩 확인하세요. 아래쪽 줄이 맞아 보여도 위에서 틀렸을 수 있어요.', '틀린 곳 찾기'],
    ['apply', '상황에 맞추기', '개념 이름을 먼저 떠올리고, 문제 속 낱말과 숫자로 바꿔 말해 보세요. 문제에 나온 사람과 숫자를 답에 꼭 넣으세요.', '상황'],
    ['order', '순서', '일어나는 순서를 번호로 적어 보고, 앞 단계가 없으면 다음 단계가 왜 안 되는지 말해 보세요.', '순서'],
    ['fact', '개념과 용어', '문제를 더 풀기 전에 단원 설명의 표와 “자주 하는 실수”를 먼저 읽으세요. 비슷한 낱말 둘을 나란히 적고 다른 점을 한 줄로 써 보세요.', '개념'],
    ['read', '질문 잘못 읽기', 'NOT, increase, per, at least 같은 낱말에 밑줄을 긋고, 답을 고른 뒤 질문을 한 번 더 읽으세요.', '질문 읽기'],
    ['en', '영어', '내용보다 단어에서 막혔어요. 그 과목 용어를 하루 열 개씩 가리고 떠올려 보세요.', '용어'],
    ['idk', '시작을 못 함', '무엇부터 할지 떠오르지 않았어요. 단원의 예제를 한 번 따라 쓰고, 바로 같은 문제를 가리고 풀어 보세요.', '계산']
  ], N = Object.fromEntries(K.map(x => [x[0], x]));
  const near = (x, y) => Math.abs(x - y) <= Math.abs(y) * .006;
  const TEN = [10, 100, 1000, 1e4, 1e5, 1e6, 60, 3600];
  // 숫자 답: 쓴 답 g와 정답 a를 견줘 어떻게 틀렸는지
  const num = (g, a, tol = .011) => {
    if (typeof g !== 'number' || typeof a !== 'number' || !isFinite(g) || !isFinite(a)) return 'calc';
    if (a && Math.abs(g + a) <= tol) return 'sign';
    if (!a || !g) return 'calc';
    const r = Math.abs(g / a);
    if (TEN.some(t => near(r, t) || near(1 / r, t))) return 'unit';
    if (near(r, 2) || near(r, .5)) return 'half';
    if (g * a > 0 && Math.abs(g - a) <= Math.max(Math.abs(a) * .02, tol * 2) && !(Number.isInteger(a) && Number.isInteger(g))) return 'round';
    if (near(Math.abs(g * a), 1) && Math.abs(a) !== 1) return 'inv';
    return 'calc';
  };
  const SAY = { sign: '부호만 반대예요.', unit: '숫자는 맞는데 자릿수가 달라요. 단위를 바꿨는지 확인하세요.', round: '거의 맞았어요. 중간에 반올림했는지 확인하세요.', half: '딱 2배나 절반이에요. 식에서 ½이나 2를 빠뜨렸는지 보세요.', inv: '나누는 순서가 거꾸로예요.' };
  // 숫자만 있는 보기('−3', '£1,200', '25%')는 숫자로 읽는다
  const val = t => { const s = String(t).replace(/<[^>]*>/g, ' ').replace(/[−–]/g, '-').replace(/,/g, '').trim(), m = /^[^\d-]{0,4}(-?\d+(?:\.\d+)?)(?:\s*[^\d\s+\-×÷=/^()]{0,8}(?:\s*[a-zA-Z⁻¹²³]{1,5}){0,3})?$/.exec(s); return m ? +m[1] : NaN; };
  // 고르는 문제: 문제 열쇠와 글을 보고
  const pick = (key, s, q, got, ans) => {
    const g = key.split(':')[1] === 'g' ? key.split(':')[2] : '', t = String(q || '').replace(/<svg[\s\S]*?<\/svg>/g, ' ');
    if (/^(gq_|gr[A-Z])/.test(g)) return 'graph';
    if (/^(lw_|ck_)/.test(g)) return 'check';
    if (/^(ca_|ev[A-Z])/.test(g)) return 'apply';
    if (/^chN/.test(g)) return 'order';
    if (/\bNOT\b|\bEXCEPT\b|\b(incorrect|false|not true)\b/.test(t)) return 'read';
    if (got != null && ans != null) { const x = val(got), y = val(ans); if (isFinite(x) && isFinite(y)) return num(x, y, Math.abs(y) * 1e-6 + 1e-9); }
    return /^(math|tech|fm)$/.test(s) && /\d/.test(t) && !/^s[TFPR]/.test(g) ? 'calc' : 'fact';
  };
  // 긴 문제의 채점 줄: 한국어 이름표와 영어 답을 보고
  const row = (s, ko, en) => {
    const k = String(ko || '').replace(/<[^>]*>/g, ' '), e = String(en || '').replace(/<[^>]*>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>'), M = /^(math|tech|fm)$/.test(s);
    if (/단위(?!행렬|벡터|원)/.test(k)) return 'unit';
    if (/부호|음수|마이너스/.test(k)) return 'sign';
    if (/반올림|유효 ?숫자|소수점/.test(k)) return 'round';
    if (!/시약/.test(k) && /버리|버림|버린|범위|조건(?!부)|두 경우|나머지 (해|답)|다른 (해|답)|모든 (해|답)|적분 ?상수|가정/.test(k) || M && /\+ ?[cCA]$/.test(e.trim())) return 'cond';
    if (/그래프|그림|곡선|축 |축$|축과|이름표|도표/.test(k) && !/∫/.test(e)) return 'graph';
    if (/판단|결론|평가|반대|한계|가장 중요/.test(k)) return 'judge';
    if (/이유|까닭|근거|때문|왜|원인/.test(k)) return 'why';
    if (/순서|차례/.test(k)) return 'order';
    if (/식|세움|세우|공식|대입|넣음|넣어|놓음/.test(k) && /[\d=]/.test(e)) return 'setup';
    if (M) return 'calc';
    if (/=|÷|×/.test(e) || /^[^a-z]*\d[\d,.\s]*[^\s]*(\s\S+){0,3}$/i.test(e.trim()) && e.length < 28) return 'calc';
    if (/\b(because|so that|therefore|so)\b/i.test(e)) return 'why';
    return 'fact';
  };
  // 자료 해석: 질문의 지시어를 보고
  const ask = q => { const t = String(q).toLowerCase(); return /\b(calculate|work out|how (much|many))\b/.test(t) ? 'calc' : /\b(draw|sketch|diagram|graph)\b/.test(t) ? 'graph' : /\b(evaluate|discuss|assess|recommend|justify|to what extent|do you agree|should)\b/.test(t) ? 'judge' : /\b(explain|why|analyse|suggest)\b/.test(t) ? 'why' : 'fact'; };
  return { K, N, num, pick, row, ask, SAY, val };
})();

;
/* IEN_SAFE56_V1: 모든 단원의 설명 보강. 단원마다 "헷갈리는 짝"을 표로 견주고, 바로 답해 보는 질문을 붙인다.
   @단원 / T 제목 :: 칸 이름|칸 이름 :: 줄|칸|칸 ;; 줄|칸|칸 (표) / S 제목 :: 글 ¶ 글 / K 질문 :: 답 (바로 위 부분에 붙는 "멈춰서 답해 보기")
   X 문제 :: 설명 :: 줄 ~ 까닭 ;; 줄 ~ 까닭 (예제) / M 자주 하는 실수. 모두 뒤에 더하기만 한다 */
var MORE55 = `
@m1
T 비슷해 보이는 세 가지 지시 :: 무엇을 하라는 말|답의 모양 :: Solve|등식을 참으로 만드는 x를 찾기|x = 3 or x = −1 ;; Factorise|괄호의 곱으로 바꾸기|(x − 3)(x + 1) ;; Complete the square|(x + p)² + q 꼴로 바꾸기|(x − 1)² − 4
K “Factorise x² − 2x − 3”에 x = 3, −1이라고만 쓰면 왜 점수를 잃을까요? :: 인수분해하라고 했지 풀라고 하지 않았어요. 답은 (x − 3)(x + 1)이에요.
@m2
T 등식과 부등식은 무엇이 다를까 :: 방정식|부등식 :: 답|숫자 몇 개|범위 ;; 음수를 곱하면|그대로|부등호가 뒤집혀요 ;; x로 나누기|x = 0인 해를 잃어요|x의 부호를 몰라서 하면 안 돼요 ;; 그래프|x축과 만나는 점|축의 위나 아래인 구간
K x² < 9의 답은 왜 x < 3이 아닐까요? :: x = −5도 x < 3이지만 25 < 9는 틀려요. 포물선이 9보다 아래인 곳은 −3 < x < 3이에요.
@m3
T 비슷해 보이지만 다른 로그 식 :: 맞는 식|흔한 착각 :: 곱|log(ab) = log a + log b|log(a + b) = log a + log b ;; 나누기|log(a ÷ b) = log a − log b|log a ÷ log b = log(a − b) ;; 거듭제곱|log(a³) = 3 log a|(log a)³ = 3 log a
K log₂ 8 ÷ log₂ 2는 얼마일까요? log₂ 4와 같을까요? :: 3 ÷ 1 = 3이에요. log₂(8 ÷ 2) = 2와 달라요. 로그끼리 나누는 것과 안에서 나누는 것은 다른 일이에요.
@m4
T 나머지정리와 인수정리 :: 나머지정리 (Remainder)|인수정리 (Factor) :: 묻는 것|나누면 얼마가 남나|딱 나누어떨어지나 ;; 하는 일|f(a)를 계산|f(a) = 0인지 확인 ;; 맺는 말|The remainder is 5.|f(2) = 0, so (x − 2) is a factor.
K (2x − 1)로 나눈 나머지를 구하려면 x에 무엇을 넣을까요? :: 2x − 1 = 0이 되는 x = ½을 넣어요. 1이나 −1이 아니에요.
@m18
T 분모의 모양이 놓는 식을 정해요 :: 분모|이렇게 놓아요 :: 서로 다른 일차식|(x − 1)(x + 2)|A/(x − 1) + B/(x + 2) ;; 같은 것이 두 번|(x − 1)²|A/(x − 1) + B/(x − 1)² ;; 위의 차수가 같거나 높음|x²/(x − 1)|먼저 나눗셈을 해요
K 답을 확인하는 가장 빠른 방법은? :: x에 쉬운 수(예를 들어 0) 하나를 처음 식과 답에 넣어서 같은 값이 나오는지 봐요.
@m13
T 원과 직선이 만나는 수 :: 판별식|그림 :: 두 점|b² − 4ac > 0|직선이 원을 지나감 ;; 한 점|b² − 4ac = 0|접선(tangent) ;; 안 만남|b² − 4ac < 0|중심까지의 거리 > 반지름
K 원 (x + 2)² + (y − 3)² = 16의 중심과 반지름은? :: 중심 (−2, 3), 반지름 4예요. 괄호 안의 부호는 반대로 읽고, 16에는 루트를 씌워요.
@m5
T 비슷한 기호 네 개 :: 뜻|f(x) = 2x + 3, g(x) = x²이면 :: fg(x)|g를 먼저, 그다음 f|2x² + 3 ;; gf(x)|f를 먼저, 그다음 g|(2x + 3)² ;; f⁻¹(x)|거꾸로 돌리는 기계|(x − 3)/2 ;; 1/f(x)|그냥 역수|1/(2x + 3)
K f⁻¹(x)와 1/f(x)가 다르다는 것을 x = 5로 보여 주세요. :: f⁻¹(5) = 1이고 1/f(5) = 1/13이에요. f(1) = 5이니 앞의 것이 거꾸로 돌리기예요.
@m15
T 괄호의 지수가 x축에서의 모습을 정해요 :: 모습|예 :: 한 번 (x − 2)|곧장 지나가요|y = (x − 2)(x + 1)(x + 3) ;; 두 번 (x − 2)²|닿고 돌아가요|y = (x − 2)²(x + 1) ;; 세 번 (x − 2)³|누운 채로 지나가요|y = (x − 2)³
K y = −x(x − 3)²의 오른쪽 끝은 위일까요, 아래일까요? :: 가장 높은 항이 −x³이라 오른쪽 끝은 아래로 가요. x = 3에서는 닿고 돌아가요.
@m9
T 어떤 공식을 쓸까 :: 아는 것|쓰는 것 :: 직각삼각형|변 둘 또는 변과 각|SOHCAHTOA, 피타고라스 ;; 마주 보는 변과 각이 한 쌍 있음|a, A와 하나 더|사인법칙 ;; 두 변과 끼인각, 또는 세 변|b, c, A 또는 a, b, c|코사인법칙
K 사인법칙으로 각을 구할 때 답이 둘일 수 있는 까닭은? :: sin 30° = sin 150°처럼 둔각도 같은 값을 가져요. 180°에서 뺀 각도 삼각형에 들어가는지 확인해요.
@m14
T 숫자의 자리마다 하는 일이 달라요 :: 바뀌는 것|y = 3 sin 2x + 1이면 :: 앞의 수|진폭 (amplitude)|3 ;; x 앞의 수|주기 (period)|360° ÷ 2 = 180° ;; 뒤에 더한 수|가운데 줄|y = 1, 그래서 −2부터 4까지
K y = sin 3x의 주기는 1080°일까요, 120°일까요? :: 120°예요. x에 3을 곱하면 세 배 빨리 돌아서 주기는 짧아져요.
@m6
T 평균, 중앙값, 최빈값 고르기 :: 좋은 때|약한 점 :: Mean|모든 값을 쓰고 싶을 때|튀는 값 하나에 끌려가요 ;; Median|소득, 집값처럼 치우친 자료|값의 크기를 다 쓰지 않아요 ;; Mode|색, 사이즈 같은 종류 자료|없거나 여러 개일 수 있어요
K 직원 아홉 명의 월급이 £2,000이고 사장이 £50,000이면 무엇으로 “보통 월급”을 말할까요? :: 중앙값이에요. 평균은 £6,800이라서 아무도 받지 않는 월급이 돼요.
@m7
T mutually exclusive와 independent :: 뜻|식 :: Mutually exclusive|함께 일어날 수 없음|P(A ∩ B) = 0 ;; Independent|서로 영향을 안 줌|P(A ∩ B) = P(A) × P(B) ;; 주의|확률이 0이 아닌 두 사건은 둘 다일 수 없어요|함께 못 일어나면 하나가 다른 것을 막는 셈이에요
K 주사위에서 “2가 나온다”와 “5가 나온다”는 독립일까요? :: 아니에요. 함께 일어날 수 없으니 하나가 일어나면 다른 것의 확률이 0이 돼요. 배반이지 독립이 아니에요.
@m10
T f, f′, f″가 말해 주는 것 :: 묻는 말|그래프에서 :: f(x)|값이 얼마인가|높이 ;; f′(x)|얼마나 빨리 변하나|기울기 ;; f″(x)|기울기가 어떻게 변하나|휘는 방향
K f′(2) = 0이면 f(2)도 0일까요? :: 아니에요. 그 점이 평평하다는 뜻이지 높이가 0이라는 뜻이 아니에요. 산꼭대기도 기울기는 0이에요.
@m16
T 접선과 법선 :: 접선 (tangent)|법선 (normal) :: 기울기|f′(a) = m|−1/m ;; 지나는 점|(a, f(a))|같은 점 ;; m = 0이면|y = f(a), 가로줄|x = a, 세로줄
K 기울기가 −2/3인 접선의 법선 기울기는? :: 3/2예요. 뒤집고 부호를 바꿔요. 곱하면 −1이 되는지 확인해요.
@m11
T 문제에서 찾으라는 것이 무엇인지 :: 물음|답으로 쓸 것 :: Find the value of x …|가장 크거나 작게 만드는 자리|x = 5 ;; Find the maximum area|그때의 값|A = 75 cm² ;; Show that it is a maximum|까닭|d²A/dx² = −6 < 0
K “Find the maximum profit”에 x = 40만 쓰면 왜 점수를 잃을까요? :: x는 몇 개를 팔지이고, 이윤은 그 x를 식에 다시 넣어야 나와요.
@m12
T 부정적분과 정적분 :: 부정적분 (indefinite)|정적분 (definite) :: 답|함수|숫자 ;; + C|꼭 써요|빼면서 사라져요 ;; 뜻|미분하면 안의 식이 되는 모든 함수|부호가 있는 넓이
K ∫ x² dx에서 지수는 어떻게 변하나요? 미분과 반대인지 말해 보세요. :: 지수에 1을 더하고 새 지수로 나눠요. x³/3 + C예요. 미분은 지수를 곱하고 1을 빼요.
@m19
T 말에 숨은 식 :: 문제의 말|식으로 쓰면 :: initially|처음|t = 0 ;; at rest|멈춰 있음|v = 0 ;; returns to O|처음 자리로 돌아옴|s = 0 ;; maximum velocity|속도가 가장 큼|a = 0
K 속도가 음수이면 느리다는 뜻일까요? :: 아니에요. 반대 방향으로 간다는 뜻이에요. 빠르기(speed)는 속도의 크기예요.
@m17
T 넓이 문제에서 먼저 정할 것 :: 상황|식 :: 두 곡선 사이|위와 아래가 안 바뀜|∫(위 − 아래) dx ;; x축 아래|값이 음수로 나옴|∫(0 − y) dx ;; 가운데서 엇갈림|위와 아래가 바뀜|만나는 점에서 나눠 따로 더하기
K ∫₀² (x − 1) dx = 0인데 넓이도 0일까요? :: 아니에요. 아래 넓이 ½과 위 넓이 ½이 지워진 거예요. 넓이는 1이에요.
@m8
T interpolation과 extrapolation :: 안쪽 어림 (interpolation)|바깥 어림 (extrapolation) :: 어디|자료가 있는 범위 안|자료 밖 ;; 믿을 만한가|비교적 믿을 만해요|위험해요 ;; 쓸 말|The value lies within the data range.|The trend may not continue.
K 아이의 키를 10살까지 재고 30살의 키를 예측하면 무엇이 잘못일까요? :: 범위 밖을 예측하는 거예요. 자라는 것이 멈춘다는 사실이 모델에 없어요.
@n1
T 세 법칙을 가리는 눈 :: 모양|첫 줄 :: Chain|괄호 안에 식이 있음 (3x + 1)⁵|5(3x + 1)⁴ × 3 ;; Product|x가 든 것 둘을 곱함 x²eˣ|2x eˣ + x² eˣ ;; Quotient|x가 든 것을 나눔|(vu′ − uv′) ÷ v²
K 5(2x + 1)³에도 곱의 법칙이 필요할까요? :: 필요 없어요. 5는 숫자라 그대로 있어요. 연쇄법칙만 써서 30(2x + 1)²이에요.
@n7
T P(A | B), P(B | A), P(A ∩ B) :: 읽는 법|나누는 수 :: P(A ∩ B)|둘 다일 확률|전체 ;; P(A \\| B)|B인 사람 가운데 A|B의 확률 ;; P(B \\| A)|A인 사람 가운데 B|A의 확률
K “비 오는 날 늦을 확률”과 “늦은 날 비가 왔을 확률”은 같을까요? :: 달라요. 앞은 비 온 날들로 나누고, 뒤는 늦은 날들로 나눠요.
@n2
T 미분하면 이렇게 돼요 :: 미분|안에 식이 있으면 :: eˣ|eˣ|e³ˣ → 3e³ˣ ;; ln x|1/x|ln(5x) → 1/x ;; sin x|cos x|sin 2x → 2 cos 2x ;; cos x|−sin x|cos 2x → −2 sin 2x
K ln(5x)를 미분하면 왜 5/x가 아닐까요? :: 5x의 미분 5를 5x로 나누니 5가 지워져요. ln 5 + ln x로 봐도 ln 5는 상수라 사라져요.
@n8
T 이상, 초과, 이하, 미만을 표에 맞추기 :: 영어|이항 표로 바꾸면 :: at most 3|3개 이하|P(X ≤ 3) ;; fewer than 3|3개 미만|P(X ≤ 2) ;; at least 3|3개 이상|1 − P(X ≤ 2) ;; more than 3|3개 초과|1 − P(X ≤ 3)
K X ~ B(10, 0.4)의 평균과 분산은? :: 평균은 np = 4, 분산은 np(1 − p) = 2.4예요. 표준편차는 여기에 루트를 씌워요.
@n3
T 치환할 때 세 가지를 모두 바꿔요 :: 처음|u = x² + 1로 바꾸면 :: 식|(x² + 1)³|u³ ;; 줄 끝|2x dx|du ;; 구간|x = 0부터 1|u = 1부터 2
K 구간을 u로 바꿨다면 마지막에 x로 되돌려야 할까요? :: 아니에요. u의 구간을 그대로 넣으면 끝이에요. 되돌리면 x의 구간을 써야 해요.
@n9
T 이항분포와 정규분포 :: 이항 (binomial)|정규 (normal) :: 자료|개수 (셀 수 있음)|길이, 무게, 시간 (이어짐) ;; 주어지는 것|n과 p|평균 μ와 표준편차 σ ;; P(X = 5)|0이 아닌 값|0, 그래서 구간으로 물어요
K N(50, 16)에서 표준편차는 16일까요, 4일까요? :: 4예요. 괄호 안의 둘째 수는 분산이라서 루트를 씌워요.
@n4
T 무엇을 u로 놓을까 :: u로 놓는 것|까닭 :: x eˣ|u = x|미분하면 1이 되어 사라져요 ;; x ln x|u = ln x|ln은 적분이 어렵고 미분은 쉬워요 ;; ln x|u = ln x, dv = dx|1이 곱해져 있다고 봐요
K ∫ x eˣ dx에서 u = eˣ로 놓으면 어떻게 될까요? :: 다음 적분이 ½x²eˣ가 되어 더 어려워져요. 적분이 쉬워지는 쪽을 골라야 해요.
@n10
T r의 값 읽기 :: 뜻|말로 쓰면 :: 0.95|강한 양|a strong positive correlation ;; −0.9|강한 음|a strong negative correlation ;; 0.1|거의 없음|little or no linear correlation ;; 0|직선 관계가 없음|곡선 관계는 있을 수 있어요
K r = −0.9가 r = 0.5보다 약한 관계일까요? :: 아니에요. 세기는 부호를 뗀 크기로 봐요. 0.9가 더 강하고, 부호는 방향이에요.
@n5
T 근을 찾는 두 도구 :: 부호 바꾸기 (change of sign)|뉴턴–랩슨 :: 하는 일|근이 있는 구간을 보여 줌|근에 빨리 다가감 ;; 필요한 것|끊어지지 않은 f와 구간|f′와 첫 값 ;; 실패할 때|끊어진 그래프, 접하는 근|f′이 0에 가까울 때
K f(1) = −2, f(2) = 3이면 무엇을 꼭 덧붙여야 점수를 받을까요? :: “f is continuous”예요. 그래프가 이어져 있어야 그 사이에서 0을 지나요.
@n11
T 비슷한 이름 셋 :: 무엇의 흩어짐|식 :: σ|한 사람 한 사람의 값|주어짐 ;; standard error|표본평균의 값|σ/√n ;; margin of error|신뢰구간의 반쪽 폭|1.96 × σ/√n
K 표본의 크기를 네 배로 늘리면 신뢰구간의 폭은? :: 반이 돼요. √4 = 2로 나누기 때문이에요. 4분의 1이 아니에요.
@n6
T 사다리꼴 공식은 크게 나올까, 작게 나올까 :: 그래프|까닭 :: 크게 (overestimate)|아래로 볼록, f″ > 0|선분이 곡선 위에 있어요 ;; 작게 (underestimate)|위로 볼록, f″ < 0|선분이 곡선 아래에 있어요
K 조각이 네 개면 y값은 몇 개 필요할까요? :: 다섯 개예요. 울타리 말뚝처럼 조각의 수보다 하나 많아요.
@n12
T 결론을 쓰는 두 문장 :: 뜻|쓸 말 :: 기각역에 들어감|H₀를 버림|There is sufficient evidence to suggest that … ;; 안 들어감|H₀를 버리지 않음|There is insufficient evidence to suggest that … ;; 쓰면 안 되는 말|맞다고 단정|H₀ is true. / This proves …
K “p가 커졌다”를 검정하면 단측일까요, 양측일까요? :: 단측이에요. “changed”나 “different”라고 하면 양측이에요.
@t1
T 등차와 등비 :: 등차 (arithmetic)|등비 (geometric) :: 다음 항|d를 더함|r을 곱함 ;; n번째 항|a + (n − 1)d|arⁿ⁻¹ ;; n개의 합|n/2 [2a + (n − 1)d]|a(1 − rⁿ)/(1 − r) ;; 끝없이 더하면|정해진 값이 없음|\\|r\\| < 1이면 a/(1 − r)
K 10번째 항에는 왜 d가 9번 더해질까요? :: 첫째 항은 아무것도 더하지 않은 것이라서 그래요. 열 칸 사이의 간격은 아홉 개예요.
@t2
T 지수의 종류에 따라 :: 자연수 n|분수나 음수 n :: 항의 수|n + 1개에서 끝남|끝없이 이어짐 ;; 쓸 수 있는 x|모든 x|\\|x의 항\\| < 1일 때만 ;; (2 + 3x)ⁿ이면|그대로 펼쳐도 됨|먼저 2ⁿ을 묶어요
K (4 + x)^(½)을 펼칠 때 앞에 나오는 수는? :: 4^(½) = 2예요. 2(1 + x/4)^(½)로 바꾼 다음 펼치고, \\|x\\| < 4일 때 쓸 수 있어요.
@t3
T 도와 라디안 :: 도 (degrees)|라디안 (radians) :: 한 바퀴|360°|2π ;; 호의 길이|(θ/360) × 2πr|rθ ;; 부채꼴 넓이|(θ/360) × πr²|½r²θ ;; 미적분|쓸 수 없음|반드시 라디안
K 계산기가 DEG인데 sin(π/6)을 누르면 무엇이 잘못될까요? :: 0.52°의 sin을 구해서 0.009가 나와요. 맞는 값은 0.5예요. π가 보이면 RAD로 바꿔요.
@t4
T 절댓값 식 두 가지 :: \\|f(x)\\||f(\\|x\\|) :: 그래프|x축 아래를 위로 접어 올림|오른쪽 반을 왼쪽에 비춤 ;; 대칭|꼭 대칭은 아님|언제나 y축 대칭 ;; 값|음수가 안 나옴|음수도 나올 수 있음
K \\|x − 3\\| < 2와 \\|x − 3\\| > 2의 답 모양은 어떻게 다를까요? :: 앞은 1 < x < 5로 한 덩어리, 뒤는 x < 1 또는 x > 5로 두 덩어리예요.
@t5
T 두 가지 모델 :: 끝없이 커지거나 0으로|어떤 값에 다가감 :: 식|N = N₀e^(kt)|T = 20 + 60e^(−kt) ;; 시간이 오래 지나면|0 또는 끝없이|20 ;; 로그를 씌우기 전에|N₀로 나누기|20을 빼고 60으로 나누기
K 반감기가 10년이면 20년 뒤에 모두 사라질까요? :: 아니에요. 10년마다 반이 되니 4분의 1이 남아요.
@t6
T 사다리꼴과 심프슨 :: 사다리꼴 (trapezium)|심프슨 (Simpson) :: 조각의 윗변|곧은 선|포물선 ;; 조각의 수|아무 수|짝수여야 함 ;; 곱하는 수|1, 2, 2, …, 1|1, 4, 2, 4, …, 1 ;; 앞의 수|h/2|h/3
K 값이 7개(y₀부터 y₆)이면 심프슨을 쓸 수 있을까요? :: 네. 조각이 6개로 짝수예요. 값의 수는 홀수여야 해요.
@t7
T 배각과 덧셈정리에서 흔한 착각 :: 맞는 식|틀린 식 :: sin 2θ|2 sin θ cos θ|2 sin θ ;; cos(A + B)|cos A cos B − sin A sin B|cos A + cos B ;; tan 2θ|2 tan θ/(1 − tan²θ)|2 tan θ
K θ = 30°로 sin 2θ = 2 sin θ가 틀렸다는 것을 보여 주세요. :: sin 60° = 0.866이고 2 sin 30° = 1이라서 달라요. 숫자 하나면 틀렸다는 것을 보일 수 있어요.
@t8
T 음함수와 매개변수 :: 음함수 (implicit)|매개변수 (parametric) :: 모양|x와 y가 한 식에 섞임|x = f(t), y = g(t) ;; 하는 일|y를 미분할 때마다 dy/dx를 곱함|dy/dt ÷ dx/dt ;; 답에 들어 있는 것|x와 y|t
K 가로 접선은 무엇이 0일 때, 세로 접선은 무엇이 0일 때일까요? :: dy/dt = 0이면 가로, dx/dt = 0이면 세로예요. 둘 다 0이면 따로 살펴봐야 해요.
@t9
T 어느 축을 돌릴까 :: x축 둘레|y축 둘레 :: 식|π∫ y² dx|π∫ x² dy ;; 바꿔 둘 것|y²을 x의 식으로|x²을 y의 식으로 ;; 구간|x의 값|y의 값
K 두 곡선 사이를 돌릴 때 (위 − 아래)²을 쓰면 왜 틀릴까요? :: 가운데가 빈 고리라서 큰 원에서 작은 원을 빼야 해요. 위² − 아래²이에요.
@t10
T 일반해와 특수해 :: 일반해 (general)|특수해 (particular) :: 상수|c나 A가 남아 있음|숫자로 정해짐 ;; 그래프|곡선의 가족|그 가운데 한 줄 ;; 필요한 것|적분만|주어진 조건 하나
K ln\\|y\\| = x² + c에서 y = e^(x²) + e^(c)라고 쓰면 왜 틀릴까요? :: 지수에서 더하기는 곱하기가 돼요. y = Ae^(x²)이에요.
@t11
T 위치벡터와 방향벡터 :: 위치벡터 (position)|방향벡터 (direction) :: 시작|언제나 원점 O|어디든 상관없음 ;; 구하는 법|점의 좌표 그대로|끝 − 시작 (b − a) ;; 직선의 식에서|a|t에 곱해진 것
K 직선의 방향을 (2, 4, −6) 대신 (1, 2, −3)으로 써도 될까요? :: 돼요. 방향은 길이와 상관없어요. 하지만 점의 좌표는 이렇게 줄이면 안 돼요.
@t12
T 세 그래프 읽기 :: 기울기|아래 넓이 :: s–t 그래프|속도|뜻이 없음 ;; v–t 그래프|가속도|변위 ;; a–t 그래프|가속도가 변하는 정도|속도의 변화
K v–t 그래프가 t축 아래로 내려가면 무슨 뜻일까요? :: 반대 방향으로 움직여요. 그 넓이는 변위에서 빼고, 이동 거리에서는 더해요.
@t13
T 등가속도 공식을 써도 될까 :: 써도 됨|쓰면 안 됨 :: 가속도|일정한 숫자|t나 v의 식 ;; 예|a = −9.8|a = 6t − 2 ;; 대신 할 일|suvat|적분과 미분
K 적분한 다음에 나오는 + c는 무엇을 뜻할까요? :: 처음 속도나 처음 위치예요. t = 0의 조건을 넣어 정해요. 늘 0은 아니에요.
@t14
T 안쪽 변화와 바깥 변화 :: 바깥 (y에)|안쪽 (x에) :: 더하기|f(x) + 3은 위로 3|f(x + 3)은 왼쪽으로 3 ;; 곱하기|2f(x)는 세로로 2배|f(2x)는 가로로 반 ;; 빼기 부호|−f(x)는 x축에 비춤|f(−x)는 y축에 비춤
K f(x + 3)이 왜 오른쪽이 아니라 왼쪽일까요? :: 예전에 x = 0에서 나오던 값이 이제 x = −3에서 나오기 때문이에요.
@t15
T 어느 쪽에 로그를 씌울까 :: y = axⁿ|y = abˣ :: 로그를 씌우면|log y = log a + n log x|log y = log a + x log b ;; 가로축|log x|x ;; 기울기|n|log b ;; 절편|log a|log a
K 절편이 0.6(밑이 10)이면 a는 0.6일까요? :: 아니에요. log a = 0.6이니 a = 10^(0.6) = 3.98이에요.
@t16
T f″ = 0의 두 경우 :: 변곡점이 맞음|변곡점이 아님 :: f″의 부호|양옆이 다름|양옆이 같음 ;; 예 (x = 0)|y = x³|y = x⁴ ;; 그래서|양옆을 확인하고 써요|그 점은 최솟값이에요
K 변곡점에서 기울기는 늘 0일까요? :: 아니에요. y = x³ + x는 x = 0에서 변곡점이지만 기울기는 1이에요.
@t17
T 가로와 세로를 따로 :: 가로 (horizontal)|세로 (vertical) :: 처음 속도|u cos θ|u sin θ ;; 가속도|0|−g ;; 쓰는 식|x = ut cos θ|suvat 모두 ;; 꼭대기에서|그대로|0
K 똑같은 높이에서 공 하나는 떨어뜨리고 하나는 옆으로 던지면 무엇이 먼저 닿을까요? :: 함께 닿아요. 세로 운동이 똑같아요.
@x1
T 증명의 세 가지 길 :: 시작하는 말|끝나는 말 :: Induction|True for n = 1. Assume true for n = k.|…so true for all positive integers n. ;; Contradiction|Assume the opposite.|This is a contradiction, so the statement is true. ;; Counter-example|예 하나 찾기|n = 41 fails, so the statement is false.
K 귀납법에서 n = 1을 확인하지 않으면 어떻게 될까요? :: 첫 도미노가 안 넘어져요. k에서 k + 1로 가는 것만으로는 아무것도 참이라고 할 수 없어요.
@x2
T 복소수의 네 얼굴 :: 뜻|z = 3 + 4i이면 :: Re(z), Im(z)|가로와 세로|3과 4 (4i가 아니에요) ;; z*|켤레, 실수축에 비춤|3 − 4i ;; \\|z\\||원점까지의 거리|5 ;; arg z|양의 실수축에서 잰 각|0.927
K zz*는 왜 늘 실수일까요? :: (a + bi)(a − bi) = a² + b²이라 i가 사라져요. \\|z\\|²과 같아요.
@x21
T 계수에 따라 근이 달라져요 :: 계수가 모두 실수|계수에 i가 있음 :: 허근|켤레끼리 짝|짝이 아닐 수 있음 ;; 삼차식|실근이 적어도 하나|실근이 없을 수 있음 ;; 쓰는 방법|(x − z)(x − z*)로 묶기|실수부와 허수부 견주기
K 실수 계수의 사차식이 2 + i와 3i를 근으로 가지면 나머지 근은? :: 2 − i와 −3i예요. 이제 이차식 두 개의 곱으로 쓸 수 있어요.
@x18
T 식과 도형 :: 식|도형 :: 거리가 정해짐|\\|z − a\\| = r|원 ;; 두 점에서 거리가 같음|\\|z − a\\| = \\|z − b\\||수직이등분선 ;; 각이 정해짐|arg(z − a) = θ|a에서 나가는 반직선 (a는 빠짐)
K \\|z + 1 − 2i\\| = 3의 중심은? :: −1 + 2i예요. z − (−1 + 2i)로 바꿔서 읽어요.
@x3
T 숫자의 곱과 행렬의 곱 :: 숫자|행렬 :: 순서|ab = ba|보통 AB ≠ BA ;; 곱이 0이면|하나는 0|둘 다 0이 아닐 수 있음 ;; 나누기|b로 나누기|A⁻¹을 같은 쪽에 곱하기 ;; (AB)⁻¹|1/(ab)|B⁻¹A⁻¹, 순서가 뒤집힘
K AX = B에서 X = BA⁻¹이라고 쓰면 왜 틀릴까요? :: 왼쪽에 있는 A를 없애려면 왼쪽에서 곱해야 해요. X = A⁻¹B예요.
@x4
S 방향이 안 바뀌는 벡터: 고윳값 :: 행렬을 곱하면 벡터는 보통 길이와 방향이 모두 바뀌어요. 그런데 <b>방향은 그대로이고 길이만 바뀌는</b> 벡터가 있어요. 이것이 고유벡터(eigenvector)이고, 늘어난 배수가 고윳값(eigenvalue) λ예요. ¶ 식으로는 Mv = λv예요. 오른쪽을 옮기면 (M − λI)v = 0. v가 0이 아닌 답이 있으려면 괄호 안의 행렬이 납작해야 하니 <b>det(M − λI) = 0</b>을 풀어요. ¶ 확인은 공짜예요. 2 × 2 행렬에서 고윳값을 더하면 대각선의 합, 곱하면 행렬식이에요. ¶ 대학 수학과의 첫 학기에 바로 만나는 내용이에요. 시험 범위인지는 학교 자료로 확인하세요.
K 변하지 않는 직선(원점을 지나는 것)과 고유벡터는 무슨 사이일까요? :: 고유벡터의 방향이 바로 그 직선이에요. 점은 직선 위에서 λ배만큼 미끄러져요. λ = 1이면 점 하나하나가 안 움직여요.
X Find the eigenvalues of M = <span class="mtx"><i>4</i><i>1</i><i>2</i><i>3</i></span> and an eigenvector for the larger one. :: 고윳값과 고유벡터 :: det(M − λI) = (4 − λ)(3 − λ) − 2 = 0 ~ 대각선에서만 λ를 빼요. ;; λ² − 7λ + 10 = 0, so λ = 2 or 5 ~ 더하면 7, 곱하면 10. 대각선의 합과 행렬식이 맞아요. ;; λ = 5: 4x + y = 5x, so y = x ~ 첫 줄만 써도 돼요. ;; An eigenvector is (1, 1). ~ (2, 2)처럼 늘인 것도 맞아요.
T 행렬식이 알려 주는 것 :: 뜻|도형은 :: det = 3|넓이가 3배|방향은 그대로 ;; det = −3|넓이가 3배|뒤집힘 ;; det = 0|넓이가 0|선이나 점으로 납작해짐
K 변환 A를 먼저, B를 나중에 하면 행렬은 AB일까요, BA일까요? :: BA예요. 벡터에 가까운 오른쪽 것부터 일해요.
@x17
T 평면 세 개가 만나는 모습 :: 행렬식|해 :: 한 점|0이 아님|해가 하나 ;; 한 직선 (sheaf)|0|해가 끝없이 많음, consistent ;; 삼각기둥 모양이나 평행|0|해가 없음, inconsistent
K 행렬식이 0이면 해가 언제나 없을까요? :: 아니에요. 끝없이 많을 수도 있어요. 식을 지워 나가서 0 = 0이 나오면 끝없이 많고, 0 = 5가 나오면 없어요.
@x5
T 이차와 삼차의 관계 :: ax² + bx + c = 0|ax³ + bx² + cx + d = 0 :: 더하기|−b/a|−b/a ;; 둘씩 곱해 더하기|없음|c/a ;; 모두 곱하기|c/a|−d/a
K α² + β²을 구하는 데 왜 근을 몰라도 될까요? :: (α + β)² − 2αβ로 바꾸면 합과 곱만으로 나와요.
@x6
T 시그마에서 되는 것과 안 되는 것 :: 됨|안 됨 :: 더하기|Σ(a + b) = Σa + Σb|Σ(ab) = Σa × Σb ;; 상수|Σ5 = 5n|Σ5 = 5 ;; 시작이 1이 아니면|Σ₁ⁿ − Σ₁ᵏ|시작하는 수까지 빼 버리기
K Σ(r = 5부터 20)은 어떻게 나눌까요? :: 1부터 20까지에서 1부터 4까지를 빼요. 5까지 빼면 다섯째 항이 사라져요.
@x22
T 외워 둘 급수와 쓸 수 있는 범위 :: 처음 세 항|범위 :: eˣ|1 + x + x²/2|모든 x ;; sin x|x − x³/6 + x⁵/120|모든 x ;; cos x|1 − x²/2 + x⁴/24|모든 x ;; ln(1 + x)|x − x²/2 + x³/3|−1 < x ≤ 1
S 직접 만들 때의 표 :: 매클로린 급수를 처음부터 만들 때는 <b>세 줄짜리 표</b>를 그리면 안 틀려요. 첫 줄에 f, f′, f″, f‴를 쓰고, 둘째 줄에 x = 0을 넣은 값을 쓰고, 셋째 줄에서 0!, 1!, 2!, 3!로 나눠요. ¶ 셋째 줄의 수가 그대로 계수예요. f″(0) = 4라면 x²의 계수는 4가 아니라 4 ÷ 2 = 2예요.
K e^(x)의 급수에 x 대신 −2x를 넣으면 x²의 계수는? :: (−2x)² ÷ 2 = 2x²이라 2예요. 괄호째 제곱해야 해요.
M f″(0)을 그대로 x²의 계수로 쓰는 실수. 2!로 나눠야 해요.
@x7
T 삼각함수와 부호가 다른 곳 :: 삼각함수|쌍곡선함수 :: 기본 식|cos² + sin² = 1|cosh² − sinh² = 1 ;; 1에서 빼기|1 − tan² 꼴이 아님|1 − tanh² = sech² ;; 배각|cos 2x = 1 − 2 sin²x|cosh 2x = 1 + 2 sinh²x ;; 값의 범위|−1부터 1|cosh x ≥ 1
K cosh x = 0.5에는 왜 답이 없을까요? :: cosh x의 가장 작은 값이 x = 0일 때의 1이라서 그래요.
@x23
T 미분과 역함수 한눈에 :: 미분|역함수를 ln으로 :: sinh x|cosh x|ln(x + √(x² + 1)) ;; cosh x|sinh x|ln(x + √(x² − 1)), x ≥ 1 ;; tanh x|sech² x|½ ln((1 + x)/(1 − x)), \\|x\\| < 1
S 답이 하나인지 둘인지 :: cosh x = k (k > 1)의 답은 <b>둘</b>이에요. cosh는 y축에 대칭이라 x = ±arcosh k예요. sinh x = k의 답은 언제나 <b>하나</b>예요. 그래프가 계속 올라가기 때문이에요. ¶ arcosh k 자체는 양수 하나만 뜻해요. 방정식의 답과 함수의 값을 나눠서 생각하세요.
K sinh x = k의 답은 k가 음수여도 하나일까요? :: 네. sinh x는 모든 실수를 한 번씩만 지나요. 음수 k면 x도 음수예요.
M cosh x = 3의 답을 x = ln(3 + √8) 하나만 쓰는 실수. 반대 부호의 답도 있어요.
@x8
T 직교좌표와 극좌표 바꾸기 :: 극 → 직교|직교 → 극 :: 식|x = r cos θ, y = r sin θ|r² = x² + y², tan θ = y/x ;; 조심할 것|그대로 넣으면 됨|어느 사분면인지 그림으로 확인 ;; 예|r = 2 → x² + y² = 4|y = 3 → r = 3 cosec θ
K 점 (−1, −1)의 각을 계산기로 tan⁻¹ 1 = π/4라고 하면 왜 틀릴까요? :: 셋째 사분면의 점이라 −3π/4(또는 5π/4)예요. tan은 반대쪽 점과 값이 같아요.
@x24
T 극좌표의 세 문제 :: 식|먼저 할 일 :: 넓이|½∫ r² dθ|r = 0이 되는 각 찾기 ;; 가로 접선|d(r sin θ)/dθ = 0|y = r sin θ를 한 문자로 ;; 세로 접선|d(r cos θ)/dθ = 0|x = r cos θ를 한 문자로
K 꽃잎이 세 개인 r = sin 3θ에서 잎 하나의 구간은? :: 0부터 π/3이에요. sin 3θ = 0이 되는 이웃한 두 각이에요.
@x9
T 모양을 보고 고르기 :: 적분하는 식|답 :: 루트, 빼기|1/√(a² − x²)|arcsin(x/a) ;; 루트 없음, 더하기|1/(a² + x²)|(1/a) arctan(x/a) ;; 루트, x² + a²|1/√(x² + a²)|arsinh(x/a)
K ∫ x/(x² + 9) dx도 arctan일까요? :: 아니에요. 위에 x가 있어서 분모의 미분 꼴이에요. ½ ln(x² + 9) + C예요.
@x25
T 길이와 겉넓이의 식 :: 길이 (arc length)|겉넓이 (surface area) :: y = f(x)|∫√(1 + (dy/dx)²) dx|∫2πy√(1 + (dy/dx)²) dx ;; 매개변수|∫√(ẋ² + ẏ²) dt|∫2πy√(ẋ² + ẏ²) dt ;; 뜻|자로 잰 길이|껍질의 넓이 (속은 부피)
K 길이를 구할 때 1 + (dy/dx)²이 완전제곱이 되는지 보는 까닭은? :: 루트가 벗겨져야 손으로 적분할 수 있어요. 시험 문제는 그렇게 되도록 만들어져 있을 때가 많아요.
@x10
T t = tan(θ/2)일 때 외울 세 줄 :: 식|그림에서 :: sin θ|2t/(1 + t²)|높이 2t ;; cos θ|(1 − t²)/(1 + t²)|밑변 1 − t² ;; dθ|2 dt/(1 + t²)|적분할 때만
K 방정식을 t로 풀 때 θ = 180°를 따로 확인하는 까닭은? :: tan 90°가 없어서 t로는 180°를 나타낼 수 없어요. 처음 식에 직접 넣어 봐요.
@x11
T 극한에서 만나는 모양 :: 할 일|예 :: 0/0 또는 ∞/∞|로피탈: 위와 아래를 따로 미분|sin x/x → 1 ;; 0 × ∞|분수로 바꾼 다음 로피탈|x ln x = ln x/(1/x) → 0 ;; 5/0 같은 것|로피탈을 쓰면 안 됨|끝없이 커져요
K 로피탈에서 몫의 법칙을 쓰면 왜 틀릴까요? :: 분수를 미분하는 것이 아니라 위와 아래를 따로 미분해요.
@x12
T 어느 방법일까 :: 모양|첫 줄 :: 변수분리|dy/dx = f(x)g(y)|∫ dy/g(y) = ∫ f(x) dx ;; 적분인자|dy/dx + P(x)y = Q(x)|I = e^(∫P dx) ;; 이미 접혀 있음|x dy/dx + y = …|d(xy)/dx = …
K 적분인자를 구하기 전에 꼭 할 일은? :: dy/dx 앞의 수나 식으로 모두 나눠서 계수를 1로 만들어요.
@x26
T 보조방정식의 근이 답을 정해요 :: 여함수|움직임 :: 서로 다른 실근 m₁, m₂|Ae^(m₁x) + Be^(m₂x)|물결 없이 사라지거나 커짐 ;; 중근 m|(A + Bx)e^(mx)|가장 빨리 멈춤 (critical) ;; 허근 p ± qi|e^(px)(A cos qx + B sin qx)|물결치며 변함
K 조건 두 개를 언제 넣을까요? :: 특수적분까지 더한 전체 해를 쓴 다음이에요. 여함수에 먼저 넣으면 상수가 틀려요.
@x19
T 단진동의 숫자 읽기 :: 식|ẍ = −9x, 진폭 2이면 :: 각속도 ω|ẍ = −ω²x|3 (9가 아니에요) ;; 주기|2π/ω|2π/3 ;; 가장 빠를 때|가운데에서 aω|6 ;; 가속도가 가장 클 때|양 끝에서 aω²|18
K 가운데를 지날 때 가속도는? :: 0이에요. 속도는 가장 크지만 x = 0이라 −ω²x = 0이에요.
@x13
T 드무아브르를 쓰는 세 곳 :: 하는 일|조심할 것 :: 거듭제곱|크기는 n제곱, 각은 n배|a + bi 꼴은 먼저 극형식으로 ;; n제곱근|각에 2πk를 더한 다음 n으로 나눔|근은 꼭 n개 ;; 배각 식|(cos θ + i sin θ)ⁿ을 펼침|실수부가 cos nθ, 허수부가 sin nθ
K z³ = 8의 근은 2 하나뿐일까요? :: 세 개예요. 2, 2e^(2πi/3), 2e^(−2πi/3). 반지름 2인 원에 120°씩 떨어져 있어요.
@x14
T 세 곡선의 숫자 :: 식|이심률과 초점 :: 포물선|y² = 4ax|e = 1, (a, 0) ;; 타원|x²/a² + y²/b² = 1|e < 1, b² = a²(1 − e²), (±ae, 0) ;; 쌍곡선|x²/a² − y²/b² = 1|e > 1, b² = a²(e² − 1), (±ae, 0)
K x²/9 − y²/4 = 1의 점근선은 y = ±(3/2)x일까요? :: 아니에요. ±(b/a)x라서 ±(2/3)x예요. y²의 밑에서 나온 수가 위로 가요.
@x15
T 내적과 외적 :: 내적 a · b|외적 a × b :: 결과|숫자|벡터 ;; 크기|\\|a\\|\\|b\\| cos θ|\\|a\\|\\|b\\| sin θ ;; 0이면|수직|평행 ;; 쓰는 곳|각, 수직 확인|평면의 법선, 넓이 ;; 순서|상관없음|바꾸면 부호가 반대
K 외적을 맞게 구했는지 어떻게 확인할까요? :: 답과 a, 답과 b를 각각 내적해서 둘 다 0이 나오는지 봐요.
@x20
T 직선과 평면 사이 :: 방향 d와 법선 n|맺는 말 :: 한 점에서 만남|d · n ≠ 0|t를 구해서 점을 찾음 ;; 평행하고 안 만남|d · n = 0, 점이 평면 밖|거리를 구할 수 있음 ;; 평면 안에 있음|d · n = 0, 점이 평면 위|끝없이 만남
K 직선과 평면이 이루는 각은 왜 sin으로 구할까요? :: 내적으로 나오는 것은 법선과 이루는 각이에요. 평면과 이루는 각은 90°에서 뺀 것이라 cos이 sin으로 바뀌어요.
@x16
T 좋은 평가 문장과 약한 문장 :: 약한 문장|좋은 문장 :: 가정|The model is not perfect.|The model ignores air resistance, so the real range is shorter. ;; 정확도|It is accurate.|The error is 3%, which is small compared with … ;; 고치기|Make it better.|Include a drag term proportional to v.
K “공기저항을 무시했다”에 무엇을 더 붙여야 점수가 될까요? :: 그래서 답이 실제보다 큰지 작은지를 써야 해요.
@e1
T PPF에서 점이 있는 자리 :: 뜻|쓸 말 :: 선 위|자원을 다 쓰고 있음|productively efficient ;; 선 안쪽|노는 자원이 있음|unemployed or under-used resources ;; 선 바깥|지금은 못 만듦|unattainable with current resources
K 실업자가 일자리를 찾으면 PPF 선이 밖으로 움직일까요? :: 아니에요. 안쪽의 점이 선에 가까워져요. 선이 움직이려면 자원의 양이나 질, 기술이 바뀌어야 해요.
@e15
T 세 가지 경제 체제 :: 누가 정하나|약한 곳 :: Free market|가격과 이윤|공공재 부족, 불평등 ;; Planned|정부|정보 부족, 의욕 부족 ;; Mixed|시장과 정부가 나눠서|어디까지 끼어들지 다툼
K 가격이 오르면 일어나는 세 가지 일(signalling, incentive, rationing)을 커피로 말해 보세요. :: 모자란다고 알려 주고, 농부가 더 심게 하고, 꼭 마실 사람만 사게 해요.
@e2
T 곡선을 움직이는 것과 점을 움직이는 것 :: 그래프에서|예 :: 그 물건의 가격|곡선을 따라 움직임 (movement)|커피값이 올라 덜 마심 ;; 소득, 취향, 다른 물건의 값|수요 곡선이 이동 (shift)|월급이 올라 더 마심 ;; 만드는 비용, 기술, 세금|공급 곡선이 이동 (shift)|원두값이 올라 덜 만듦
K “가격이 올라서 수요가 줄었다”는 왜 시험에서 위험한 문장일까요? :: 줄어든 것은 수요량(quantity demanded)이에요. demand가 줄었다고 쓰면 곡선이 움직였다는 뜻이 돼요.
@e3
T 탄력적과 비탄력적 :: 탄력적 (\\|PED\\| > 1)|비탄력적 (\\|PED\\| < 1) :: 값을 올리면|총수입 감소|총수입 증가 ;; 물건|대체재가 많음, 사치품|필수품, 중독, 대체재 없음 ;; 세금을 매기면|양이 많이 줄고 세수는 적음|양은 조금 줄고 세수는 많음
K PED = −0.4인데 값을 10% 올리면 양과 총수입은? :: 양은 4% 줄고, 값이 더 크게 올랐으니 총수입은 늘어요.
@e18
T 부호가 알려 주는 것 :: 양수|음수 :: YED|정상재 (1보다 크면 사치재)|열등재 ;; XED|대체재 (커피와 차)|보완재 (프린터와 잉크) ;; PES|언제나 양수|없음
K 불경기가 오면 YED가 음수인 물건은 어떻게 될까요? :: 소득이 줄어 오히려 더 팔려요. 값싼 라면이나 중고품이 예예요.
@e4
T 네 가지 외부효과 :: 그래프에서 벌어지는 선|시장의 양은 :: 생산의 나쁜 영향|MSC가 MPC보다 위|너무 많음 ;; 소비의 나쁜 영향|MSB가 MPB보다 아래|너무 많음 ;; 생산의 좋은 영향|MSC가 MPC보다 아래|너무 적음 ;; 소비의 좋은 영향|MSB가 MPB보다 위|너무 적음
K 예방 주사는 네 가지 가운데 어느 것일까요? :: 소비의 좋은 영향이에요. 맞은 사람 말고 둘레 사람도 덜 아파요. 그래서 시장에만 두면 너무 적게 맞아요.
@e19
T 네 가지 재화 :: 막을 수 있음 (excludable)|막을 수 없음 :: 나눠 쓰면 줄어듦 (rival)|사유재: 빵|공유 자원: 바다의 물고기 ;; 줄지 않음 (non-rival)|클럽재: 영화 구독|공공재: 가로등
K 무임승차(free rider) 문제는 네 칸 가운데 어디서 생길까요? :: 공공재예요. 돈을 안 낸 사람을 막을 수 없으니 아무도 안 내려 해요.
@e5
T 세금은 누가 낼까 :: 소비자가 더 부담|생산자가 더 부담 :: 언제|수요가 공급보다 비탄력적|공급이 수요보다 비탄력적 ;; 그래프|가격이 많이 오름|가격이 조금만 오름 ;; 예|담배, 휘발유|대체재가 많은 과자
K 세금 £2를 매겼는데 값이 £1.50 올랐어요. 생산자의 몫은? :: 하나에 £0.50이에요. 소비자가 £1.50을 냈어요.
@e20
T 최고가격과 최저가격 :: 최고가격 (maximum price)|최저가격 (minimum price) :: 효과가 있으려면|균형보다 아래|균형보다 위 ;; 생기는 일|부족 (shortage)|남음 (surplus) ;; 예|월세 상한|최저임금, 술의 최저가격
K 균형이 £10인데 최고가격을 £12로 정하면? :: 아무 일도 안 생겨요. 시장이 이미 £10에서 거래하고 있어서 막히는 것이 없어요.
@e6
T 비용의 이름들 :: 식|양이 늘면 :: AFC|FC ÷ Q|계속 내려감 ;; AVC|VC ÷ Q|내려가다 올라감 ;; MC|한 개 더 만들 때 늘어난 TC|AVC와 AC의 가장 낮은 점을 지남
K MC가 AC보다 낮으면 AC는 오를까요, 내릴까요? :: 내려가요. 평균보다 낮은 시험 점수를 받으면 평균이 내려가는 것과 같아요.
@e7
T 단기와 장기 :: 단기|장기 :: 이윤|초과이윤도 손실도 가능|정상이윤만 ;; 기업의 수|그대로|들어오고 나감 ;; 가격|시장이 정함|AC의 가장 낮은 점
K 손해가 나도 단기에 문을 안 닫는 조건은? :: 가격이 AVC보다 높을 때예요. 팔아서 변동비를 내고 고정비도 조금 메울 수 있어요.
@e8
T 완전경쟁과 독점 :: 완전경쟁|독점 :: 파는 양|P = MC|MR = MC, 더 적음 ;; 가격|MC와 같음|MC보다 높음 ;; 장기 이윤|정상이윤|진입장벽 때문에 초과이윤 가능 ;; 좋은 점|배분적 효율|연구개발, 규모의 경제
K 독점 기업은 아무 가격이나 매길 수 있을까요? :: 아니에요. 수요 곡선이 정한 만큼만 팔려요. 값과 양 가운데 하나만 고를 수 있어요.
@e27
T 완전경쟁, 독점적 경쟁, 경합시장 :: 물건|장기 이윤 :: 완전경쟁|모두 똑같음|정상이윤 ;; 독점적 경쟁|조금씩 다름|정상이윤, 잉여 생산능력이 남음 ;; 경합시장 (contestable)|상관없음|들어올 위협 때문에 정상이윤에 가까움
S 진입장벽과 매몰비용 :: 경합시장인지 가리는 열쇠는 기업의 수가 아니라 <b>들어오고 나가기 쉬운가</b>예요. 나갈 때 돌려받지 못하는 돈을 매몰비용(sunk cost)이라고 해요. 간판, 광고비, 다시 팔 수 없는 기계가 예예요. ¶ 매몰비용이 작으면 “잠깐 들어와 이윤만 먹고 나가기(hit and run)”를 할 수 있어요. 그래서 기업이 하나뿐이어도 값을 함부로 못 올려요.
K 비행기를 빌릴 수 있게 되면 항공 시장은 왜 더 경합적이 될까요? :: 비행기를 사지 않아도 되니 매몰비용이 줄어요. 들어왔다 나가기 쉬워져요.
M 기업이 하나뿐이면 무조건 초과이윤을 낸다고 쓰는 실수. 들어오기 쉬우면 값을 못 올려요.
@e21
T 협력할까, 경쟁할까 :: 담합 (collusion)|경쟁 :: 생기기 쉬운 때|기업이 적고 물건이 비슷함|기업이 많고 비용이 서로 다름 ;; 가격|독점에 가까움|낮아짐 ;; 깨지는 까닭|몰래 값을 내리면 혼자 이득|이미 낮음
K 굴절수요곡선에서 값을 올리면 왜 손님을 많이 잃을까요? :: 경쟁 기업이 따라 올리지 않아서예요. 내릴 때는 모두 따라 내려서 손님이 거의 안 늘어요.
@e17
T 지시어와 답의 모양 :: 해야 할 일|판단이 필요한가 :: Explain|까닭을 이어서 씀|아니요 ;; Analyse|원인 → 결과를 끝까지|아니요 ;; Evaluate / To what extent|양쪽을 견주고 결론|꼭 필요해요
K “Evaluate” 문제에 장점만 세 개 쓰면 왜 높은 점수를 못 받을까요? :: 견주고 판단하는 점수를 못 받아요. 무엇에 달려 있는지(it depends on …)를 써야 해요.
@e9
T AD, SRAS, LRAS를 움직이는 것 :: 움직이는 것|예 :: AD|C, I, G, X − M|세금 인하, 이자율 인상 ;; SRAS|생산 비용|기름값, 임금 ;; LRAS|자원의 양과 질, 기술|교육, 이민, 새 기계
K 기름값이 크게 오르면 물가와 산출량은 어떻게 될까요? :: SRAS가 왼쪽으로 가서 물가는 오르고 산출량은 줄어요. 둘이 함께 나빠지는 스태그플레이션이에요.
@e10
T 승수가 커지는 때와 작아지는 때 :: 큼|작음 :: MPC|높음 (많이 쓰는 나라)|낮음 (많이 저축) ;; 새는 곳|세금과 수입이 적음|세금과 수입이 많음 ;; 식|1 ÷ (1 − 0.8) = 5|1 ÷ (1 − 0.5) = 2
K 정부가 £10억을 쓰고 승수가 2.5면 소득은 얼마 늘까요? :: £25억이에요. 처음 쓴 £10억도 이 안에 들어 있어요.
@e11
T 실업의 종류와 처방 :: 까닭|맞는 처방 :: Cyclical|경기가 나빠 일자리가 줄어듦|AD를 늘리기 ;; Structural|산업이 바뀌어 기술이 안 맞음|재교육, 이사 지원 ;; Frictional|일을 옮기는 사이|구인 정보 ;; Seasonal|철에 따라|다른 철의 일
K 구직을 포기한 사람은 실업자일까요? :: 아니에요. 일을 찾고 있어야 실업자예요. 그래서 실업률이 실제보다 좋아 보일 수 있어요.
@e22
T 물가가 오르는 두 까닭 :: 수요 쪽 (demand-pull)|비용 쪽 (cost-push) :: 곡선|AD가 오른쪽으로|SRAS가 왼쪽으로 ;; 산출량|늘어남|줄어듦 ;; 이자율을 올리면|잘 맞는 약|물가는 잡지만 실업이 더 늘어남
K 물가상승률이 5%에서 3%로 내려가면 물건값이 내려간 걸까요? :: 아니에요. 여전히 오르고 있고 천천히 오를 뿐이에요(disinflation). 값이 내려가는 것은 deflation이에요.
@e12
T 단기 성장과 장기 성장 :: 단기|장기 :: 까닭|AD가 늘어 노는 자원을 씀|생산 능력이 커짐 ;; 그래프|균형이 LRAS 쪽으로|LRAS와 PPF가 밖으로 ;; 물가|오르기 쉬움|내려갈 수도 있음
K 명목 GDP가 6% 늘고 물가가 4% 올랐다면 실질 성장은? :: 약 2%예요. 나머지 4%는 값이 오른 것이지 더 만든 것이 아니에요.
@e23
T 비슷한 지표 가리기 :: 재는 것|못 보는 것 :: GDP per capita|한 사람 몫의 생산|나눠 가진 모양 ;; Gini|소득이 얼마나 고르지 않은가|나라가 부자인지 ;; HDI|소득, 수명, 교육|안전, 환경, 자유
K 지니계수가 0.25에서 0.40으로 오르면 로렌츠 곡선은? :: 대각선에서 더 멀어져요. 소득이 더 고르지 않게 됐어요.
@e13
T 이자율을 올리면 :: 일어나는 일|AD는 :: 소비|대출 이자가 늘고 저축이 이득|감소 ;; 투자|빌리는 값이 비쌈|감소 ;; 환율|돈이 들어와 통화 가치가 오름|수출이 줄어 감소 ;; 기대|물가가 잡힐 거라 믿음|임금 요구가 줄어듦
K 이자율을 내려도 소비가 안 늘 수 있는 까닭은? :: 앞날이 불안하면 빌리거나 쓰지 않아요. 은행이 빌려주지 않을 수도 있고, 효과가 나오기까지 1~2년이 걸려요.
@e24
T 재정정책과 통화정책 :: 재정 (fiscal)|통화 (monetary) :: 누가|정부|중앙은행 ;; 도구|세금과 정부 지출|이자율, 돈의 양 ;; 빠르기|정하는 데 오래 걸림|정하기는 빠르고 효과는 느림 ;; 걱정|나랏빚, crowding out|이자율이 0에 가까우면 힘이 없음
K 적자(deficit)와 빚(debt)은 무엇이 다를까요? :: 적자는 한 해에 모자란 돈이고, 빚은 그동안 쌓인 모두예요.
@e25
T 두 갈래의 공급측 정책 :: 시장에 맡기기|정부가 나서기 :: 방법|세금 인하, 규제 완화, 민영화|교육, 길과 통신, 연구 지원 ;; 좋은 점|경쟁과 일할 마음|시장이 적게 하는 곳을 채움 ;; 약한 점|불평등이 커질 수 있음|돈이 많이 들고 오래 걸림
K 공급측 정책이 지금의 불경기에 바로 듣지 않는 까닭은? :: 교육이나 도로는 몇 년이 지나야 효과가 나요. 게다가 불경기의 문제는 수요가 모자란 것이에요.
@e14
T 관세와 쿼터 :: 관세 (tariff)|쿼터 (quota) :: 방법|수입품에 세금|수입하는 양을 제한 ;; 정부 수입|생김|보통 안 생김 ;; 값|오름|오름 ;; 잃는 사람|국내 소비자|국내 소비자
K 한 나라가 모든 물건을 더 잘 만들어도 무역이 이득일 수 있을까요? :: 네. 기회비용이 서로 다르면 비교우위가 생겨요. 더 잘하는 것에 집중하는 편이 이득이에요.
@e26
T 통화 가치가 내리면 :: 생기는 일|누가 웃나 :: 수출|외국에서 싸게 보임|수출 기업 ;; 수입|국내에서 비싸짐|국내 경쟁 기업 (원료를 사 오는 기업은 울어요) ;; 물가|오르기 쉬움|없음
K £1 = $1.50에서 £1 = $1.20이 되면 £는 강해진 걸까요? :: 약해졌어요. 같은 £1로 받는 달러가 줄었어요.
@e16
T 같은 충격, 다른 기업 :: 기름값이 오르면|파운드가 약해지면 :: 항공사|비용이 크게 늘어남|외국인 손님은 늘 수 있음 ;; 온라인 교육|거의 상관없음|해외 매출이 커짐 ;; 수입 가구점|운송비가 늘어남|물건값이 비싸짐
K 좋은 답안은 “세계화가 기업에 나쁘다”에서 무엇을 더할까요? :: 어떤 기업인지, 왜인지, 얼마나 오래인지를 써요. 기업마다 영향이 달라요.
@b11
T 크기를 재는 자 :: 좋은 때|속는 때 :: 직원 수|사람이 많은 서비스업|기계가 대신하는 공장은 작아 보임 ;; 매출|같은 업종끼리|이윤은 알 수 없음 ;; 시장 점유율|시장 안의 힘|시장이 작으면 회사도 작음
K 부가가치는 매출과 어떻게 다를까요? :: 매출에서 사 온 재료값을 뺀 것이에요. 커피 £3에 재료가 £0.60이면 부가가치는 £2.40이에요.
@b12
T 책임의 범위 :: 무한책임|유한책임 :: 누구|sole trader, 보통의 partnership|Ltd, plc ;; 회사가 망하면|내 집과 차도 걸려 있음|넣은 돈만 잃음 ;; 대신|만들기 쉽고 비밀이 지켜짐|회계를 공개하고 절차가 많음
K Ltd와 plc의 가장 큰 차이는? :: plc는 주식을 일반 사람에게 팔 수 있어요. 큰돈을 모으지만 누구나 사서 주인이 될 수 있어요.
@b13
T 비슷한 네 낱말 :: 뜻|예 :: Mission|왜 있는 회사인가|모두에게 건강한 점심을 ;; Objective|언제까지 무엇을|2년 안에 점유율 10% ;; Strategy|어떻게 갈까|대학가에 가게를 늘림 ;; Tactic|오늘 할 일|개강 첫 주 할인
K “매출을 늘린다”를 SMART하게 바꿔 보세요. :: “12월까지 온라인 매출을 £50,000에서 £60,000으로 늘린다”처럼 수와 때를 넣어요.
@b14
T SWOT 네 칸에 넣기 :: 회사 안 (지금 가진 것)|회사 밖 (시장의 변화) :: 좋음|Strength: 충성 고객|Opportunity: 새 대학이 생김 ;; 나쁨|Weakness: 낡은 기계|Threat: 경쟁 가게가 문을 엶
K “광고를 늘린다”는 Opportunity일까요? :: 아니에요. 회사가 할 일(strategy)이에요. Opportunity는 회사 밖에서 생긴 변화예요.
@b15
T 주주의 눈과 이해관계자의 눈 :: 주주 (shareholder)|이해관계자 (stakeholder) :: 누구|회사의 주인|직원, 손님, 이웃, 공급업체도 ;; 바라는 것|이윤과 주가|저마다 다름 ;; CSR을 보는 눈|비용|오래 가는 투자
K 모든 주주는 이해관계자일까요? 거꾸로는? :: 주주는 모두 이해관계자예요. 하지만 이해관계자가 모두 주주는 아니에요.
@b16
T 대중 시장과 틈새시장 :: 대중 (mass)|틈새 (niche) :: 손님|많고 비슷함|적고 뚜렷함 ;; 값|낮고 경쟁이 심함|높게 받을 수 있음 ;; 비용|규모의 경제가 큼|하나당 비용이 높음 ;; 위험|큰 회사와 싸움|손님이 줄면 기댈 곳이 없음
K 시장이 20% 커졌는데 우리 매출은 10% 늘었다면 점유율은? :: 줄었어요. 매출이 늘어도 시장보다 느리면 차지하는 몫은 작아져요.
@b17
T 1차 조사와 2차 조사 :: 1차 (primary)|2차 (secondary) :: 누가 모았나|내가 직접|이미 있는 자료 ;; 좋은 점|내 문제에 딱 맞음|싸고 빠름 ;; 약한 점|비싸고 오래 걸림|오래됐거나 목적이 다름
K 우리 가게 손님 50명에게만 물으면 무엇이 치우칠까요? :: 이미 우리를 좋아하는 사람만 답해요. 안 오는 사람의 까닭은 알 수 없어요.
@b18
T 보스턴 매트릭스 네 칸 :: 시장이 빨리 자람|천천히 자람 :: 점유율 높음|Star: 투자를 이어 감|Cash cow: 돈을 거둠 ;; 점유율 낮음|Question mark: 키울지 접을지|Dog: 접거나 줄임
K Cash cow에서 번 돈은 보통 어디에 쓸까요? :: Question mark를 Star로 키우는 데 써요. 그래서 제품을 한 가지만 두지 않아요.
@b19
T 새 물건의 첫 가격 :: Skimming|Penetration :: 처음 값|높음|낮음 ;; 맞는 때|새롭고 경쟁이 없음|경쟁이 많고 탄력적임 ;; 노리는 것|개발비를 빨리 되찾기|점유율을 빨리 얻기 ;; 위험|경쟁자를 불러들임|나중에 값을 올리기 어려움
K 비용에 20%를 더해 값을 정하면 무엇을 놓칠까요? :: 손님이 얼마까지 낼지와 경쟁 가게의 값을 안 봐요.
@b20
T 짧은 경로와 긴 경로 :: 직접 팔기|도매와 소매를 거치기 :: 이윤|하나당 많이 남음|나눠 가짐 ;; 닿는 손님|적음|많음 ;; 손님 정보|바로 알 수 있음|알기 어려움
K 비싼 가방을 아무 슈퍼에서나 팔면 왜 문제일까요? :: 값과 이미지가 경로와 안 맞아요. 4P는 서로 같은 말을 해야 해요.
@b21
T 공헌이익과 이윤 :: 공헌이익 (contribution)|이윤 (profit) :: 빼는 것|변동비만|변동비와 고정비 모두 ;; 하나를 더 팔면|그만큼 늘어남|손익분기를 넘어야 생김 ;; 쓰는 곳|특별 주문, 제품 접기|회사 전체의 결과
K 제품 하나가 이윤은 마이너스인데 공헌이익은 플러스예요. 바로 접어야 할까요? :: 아니에요. 고정비를 조금 메우고 있어서, 접으면 회사 전체 이윤이 더 줄 수 있어요.
@b5
T 무엇이 바뀌면 손익분기점은 :: 손익분기점|까닭 :: 고정비가 오름|오른쪽 (더 많이 팔아야)|메울 돈이 늘어남 ;; 값이 오름|왼쪽|하나마다 더 많이 남음 ;; 변동비가 오름|오른쪽|하나마다 덜 남음
K 고정비 £6,000, 값 £20, 변동비 £8이고 700개를 팔면 안전 한계는? :: 손익분기는 6,000 ÷ 12 = 500개, 안전 한계는 200개예요.
@b22
T 비율이 말하는 것 :: 묻는 말|올라가면 :: Gross profit margin|재료값을 빼고 얼마나 남나|값이나 구매가 좋아짐 ;; Operating profit margin|모든 영업 비용을 빼면|비용 관리가 좋아짐 ;; Current ratio|1년 안에 갚을 수 있나|안전하지만 너무 높으면 돈이 놀아요 ;; ROCE|넣은 돈으로 얼마나 버나|투자가 잘 쓰임
K 매출총이익률은 그대로인데 영업이익률이 내려갔어요. 어디를 볼까요? :: 임대료, 급여, 광고 같은 간접비예요. 재료값 쪽은 괜찮아요.
@b6
T 이윤과 현금이 갈라지는 까닭 :: 이윤에는|현금에는 :: 외상으로 팖|바로 들어감|돈을 받을 때 들어옴 ;; 기계를 삼|해마다 조금씩 (감가상각)|살 때 한꺼번에 나감 ;; 대출을 받음|안 들어감|들어옴
K 예산보다 비용이 적게 들었으면 favourable일까요, adverse일까요? :: favourable이에요. 이윤에 좋은 쪽이면 favourable, 나쁜 쪽이면 adverse예요.
@b35
T 얕은 성찰과 깊은 성찰 :: 얕음|깊음 :: 일어난 일|발표를 했다|내가 시간을 안 재서 3분을 넘겼다 ;; 이론|팀워크가 중요하다|Belbin의 역할로 보면 마무리하는 사람이 없었다 ;; 다음|더 열심히 하겠다|다음에는 연습마다 시간을 재는 사람을 정한다
K 일지에 “그래서 무엇을 배웠나”가 없으면 무엇이 될까요? :: 그냥 일기예요. 이론과 다음 행동이 있어야 성찰이에요.
@b24
T Tall과 Flat :: Tall (층이 많음)|Flat (층이 적음) :: 관리 범위 (span)|좁음|넓음 ;; 소식|천천히 내려감|빨리 오감 ;; 승진|계단이 많음|계단이 적음 ;; 위험|느리고 비쌈|관리자가 너무 바쁨
K 위임(delegation)하면 책임도 넘어갈까요? :: 일할 권한은 넘어가지만, 마지막 책임(accountability)은 맡긴 사람에게 남아요.
@b25
T Handy의 네 문화 :: 힘이 있는 곳|어울리는 회사 :: Power|가운데 한 사람|작은 창업 회사 ;; Role|자리와 규칙|은행, 관공서 ;; Task|일을 푸는 팀|컨설팅, 디자인 ;; Person|저마다의 전문가|변호사 사무실
K 규칙이 분명한 회사가 빠르게 바뀌어야 할 때 어려운 까닭은? :: Role 문화에서는 정해진 일만 해요. 새 일을 맡을 사람이 없고 허락을 받는 데 오래 걸려요.
@b26
T Lewin과 Kotter :: Lewin|Kotter :: 단계|셋: 녹이기, 바꾸기, 얼리기|여덟: 급하다고 느끼게 하기부터 문화로 굳히기까지 ;; 좋은 점|쉽고 기억하기 좋음|무엇을 할지 자세함 ;; 약한 점|요즘은 얼릴 틈이 없음|위에서 아래로만 감
K 변화를 막는 힘을 줄이는 것과 미는 힘을 키우는 것, 무엇이 먼저일까요? :: 보통 막는 힘을 줄이는 쪽이에요. 밀기만 하면 저항도 함께 커져요.
@b4
T 생산 방식 :: 양과 종류|하나당 비용 :: Job|하나씩 맞춤|높음 ;; Batch|묶음으로, 종류를 바꿔 가며|중간 ;; Flow|많이, 똑같이|낮음, 대신 기계값이 큼
S 여러 일을 겹쳐 하기: 임계경로 :: 일이 여러 개이고 몇 개는 동시에 할 수 있을 때, <b>가장 오래 걸리는 길</b>이 전체 기간을 정해요. 이 길을 임계경로(critical path)라고 해요. ¶ 케이크를 만드는데 굽기 40분, 그동안 크림 만들기 15분이라면 크림은 25분 늦게 시작해도 괜찮아요. 이 여유를 float이라고 해요. 굽기에는 여유가 없으니 5분 늦으면 모두 5분 늦어요. ¶ 그래서 관리자는 임계경로에 있는 일부터 지켜요. 시험 범위인지는 학교 자료로 확인하세요.
K 임계경로에 없는 일이 하루 늦으면 전체도 늦어질까요? :: 여유(float) 안이면 안 늦어요. 여유보다 더 늦으면 그 길이 새 임계경로가 돼요.
X A takes 3 weeks. B (4 weeks) and C (2 weeks) can both start after A. D (3 weeks) needs both B and C. Find the shortest project time and the float on C. :: 길을 모두 더해 보기 :: A–B–D: 3 + 4 + 3 = 10 weeks ~ 첫 길이에요. ;; A–C–D: 3 + 2 + 3 = 8 weeks ~ 둘째 길이에요. ;; Shortest time = 10 weeks; critical path A–B–D ~ 가장 긴 길이 전체 시간이에요. ;; Float on C = 10 − 8 = 2 weeks ~ 2주까지는 늦어도 괜찮아요.
@b27
T 품질을 지키는 두 방법 :: Quality control|Quality assurance :: 언제|다 만든 다음 검사|만드는 걸음마다 ;; 누가|검사하는 사람|모든 직원 ;; 결과|나쁜 것을 골라 버림|처음부터 안 만들기
K 검사를 늘리면 불량의 까닭이 없어질까요? :: 아니에요. 골라낼 뿐이에요. 까닭을 없애려면 만드는 걸음을 고쳐야 해요.
@b28
T JIT와 JIC :: Just-in-time|Just-in-case :: 재고|거의 없음|넉넉함 ;; 아끼는 것|창고비와 묶인 돈|멈출 위험 ;; 꼭 필요한 것|믿을 만한 공급업체|창고와 돈
K 하루 40개를 쓰고 배달이 5일, 안전 재고가 100개면 언제 주문할까요? :: 재고가 40 × 5 + 100 = 300개일 때예요.
@b29
T 안에서 뽑기와 밖에서 뽑기 :: 안 (internal)|밖 (external) :: 좋은 점|빠르고 싸고, 회사를 이미 앎|새 생각과 기술 ;; 약한 점|빈자리가 또 생김|비싸고 적응에 시간이 걸림
K 직원 80명 가운데 한 해에 12명이 떠났어요. 이직률은? :: 12 ÷ 80 × 100 = 15%예요. 높은지는 같은 업종과 견줘야 알 수 있어요.
@b7
T 이론마다 다른 답 :: 움직이는 힘|회사가 할 일 :: Taylor|돈|만든 만큼 주기 ;; Maslow|아직 못 채운 욕구|아래 칸부터 채우기 ;; Herzberg|일 자체|책임을 주고 일을 넓히기 ;; Vroom|될 것 같다는 믿음과 보상의 값어치|이룰 수 있는 목표
K Herzberg에 따르면 월급을 올리면 의욕이 생길까요? :: 불만은 줄지만 오래가는 의욕은 안 생겨요. 월급은 위생 요인이에요.
@b30
T 어떤 방식을 고를까 :: 맞는 때|위험 :: Autocratic|급한 일, 처음 온 직원|의욕이 떨어짐 ;; Democratic|생각이 필요한 일|오래 걸림 ;; Paternalistic|가족 같은 회사|직원이 기대기만 함 ;; Laissez-faire|스스로 잘하는 전문가|방향을 잃음
K 불이 났을 때 회의를 여는 지배인은 무엇을 잘못 골랐을까요? :: 급한 때라서 바로 지시하는 방식이 맞아요. 좋은 방식은 상황에 달려 있어요.
@b33
T 투자를 재는 세 가지 자 :: 묻는 말|놓치는 것 :: Payback|언제 본전을 찾나|그 뒤에 버는 돈 ;; ARR|해마다 몇 %를 버나|돈이 들어오는 때 ;; NPV|오늘의 값으로 얼마가 남나|할인율을 어떻게 정할지
K 발명(invention)과 혁신(innovation)은 무엇이 다를까요? :: 발명은 처음 만드는 것이고, 혁신은 그것을 팔리는 물건이나 더 나은 방법으로 바꾸는 것이에요.
@b32
T 해외로 나가는 길 :: 위험과 돈|내 마음대로 할 수 있는 정도 :: Exporting|작음|중간 ;; Franchising / licensing|작음|작음 ;; Joint venture|중간|나눠 가짐 ;; 직접 세우기 (FDI)|큼|큼
K 파운드가 강해지면 영국 수출 기업은 왜 힘들까요? :: 외국 손님에게 값이 비싸 보여요. 값을 그대로 두면 손에 남는 파운드가 줄어요.
@b8
T 안으로 크기와 밖으로 크기 :: 안으로 (organic)|밖으로 (merger / takeover) :: 빠르기|느림|빠름 ;; 위험|작음|문화 충돌, 비싼 값 ;; 얻는 것|내 방식을 지킴|고객과 기술을 한꺼번에
K 같은 업종끼리 합치는 것과 공급업체를 사는 것은 이름이 어떻게 다를까요? :: 앞은 수평(horizontal), 뒤는 뒤쪽 수직(backward vertical) 통합이에요.
@b34
T 네 층의 점수 :: 쓰는 것|예 :: Knowledge|이론과 뜻|Penetration pricing means a low initial price. ;; Application|사례의 숫자와 이름|With 12 rivals nearby, Nori … ;; Analysis|그래서 어떻게 되나|…so sales rise and unit cost falls. ;; Evaluation|판단과 까닭|However, this depends on …
K 사례의 회사 이름만 넣으면 application 점수를 받을까요? :: 아니에요. 그 회사의 숫자나 상황을 까닭으로 써야 해요.
@c1
T 질량수와 상대 원자 질량 :: 질량수 (A)|상대 원자 질량 (Aᵣ) :: 무엇|원자 하나의 양성자 + 중성자|동위원소의 평균 ;; 모양|언제나 정수|보통 소수 (Cl 35.5) ;; 어디서|동위원소 기호 왼쪽 위|주기율표
K ³⁵Cl⁻에는 전자가 몇 개 있을까요? :: 양성자가 17개이고 전자를 하나 얻어서 18개예요. 중성자는 18개예요.
@c19
T 이온화 에너지가 달라지는 세 까닭 :: 커지면|이온화 에너지는 :: 핵의 전하|양성자가 늘어남|커짐 ;; 거리|바깥 껍질이 멀어짐|작아짐 ;; 가리기 (shielding)|안쪽 전자가 늘어남|작아짐
K Mg보다 Al의 첫째 이온화 에너지가 작은 까닭은? :: Al은 3p에서 전자를 떼요. 3p는 3s보다 에너지가 조금 높고 3s에 가려져서 떼기 쉬워요.
@c2
T 전기가 통하는 까닭이 서로 달라요 :: 고체일 때|액체나 녹였을 때 :: 이온|안 통함 (이온이 묶여 있음)|통함 (이온이 움직임) ;; 금속|통함 (자유 전자)|통함 ;; 분자|안 통함|보통 안 통함 ;; 흑연|통함 (층을 따라 움직이는 전자)|해당 없음
K NaCl 용액에서 전기를 나르는 것은 전자일까요? :: 이온이에요. Na⁺와 Cl⁻가 움직여요. 전자가 돌아다니는 것은 금속과 흑연이에요.
@c20
T 극성 결합과 극성 분자 :: 결합|분자 전체 :: CO₂|극성 (C=O)|무극성, 곧아서 서로 지움 ;; H₂O|극성 (O–H)|극성, 굽어서 안 지워짐 ;; CCl₄|극성 (C–Cl)|무극성, 네 방향이 고름
K 분자가 크면 늘 끓는점이 높을까요? :: 런던 힘은 세지지만, 작은 물이 더 큰 H₂S보다 끓는점이 높아요. 수소 결합이 있기 때문이에요.
@c3
T 무엇에서 몰을 구할까 :: 식|단위 :: 고체의 질량|n = m ÷ Mᵣ|g ;; 용액|n = cV|V는 dm³ ;; 기체 (RTP)|n = V ÷ 24|dm³ ;; 입자의 수|n = N ÷ 6.02 × 10²³|개
K 25.0 cm³를 그대로 n = cV에 넣으면 답은 몇 배가 될까요? :: 1000배 커져요. 0.0250 dm³로 바꿔야 해요.
@c21
T 수득률과 원자 경제 :: 수득률 (% yield)|원자 경제 (atom economy) :: 묻는 것|실제로 얼마나 얻었나|원자가 얼마나 원하는 것이 되나 ;; 구하는 곳|실험|반응식만 보고 ;; 낮은 까닭|흘림, 덜 반응함, 다른 반응|버리는 물질이 생김
K 수득률이 100%여도 쓰레기가 많이 나올 수 있을까요? :: 네. 원자 경제가 낮으면 반응이 완벽해도 원하지 않는 물질이 함께 생겨요.
@c14
T 이상기체와 실제 기체 :: 이상기체의 가정|어긋나는 때 :: 입자의 크기|없음|압력이 아주 높을 때 ;; 입자 사이의 힘|없음|온도가 낮을 때 ;; 잘 맞는 때|높은 온도, 낮은 압력|액체가 되기 직전이면 안 맞아요
K 240 cm³를 pV = nRT에 넣으려면 몇 m³일까요? :: 2.40 × 10⁻⁴ m³예요. cm³에서 m³는 10⁶으로 나눠요.
@c4
T 씻을 때 물로, 용액으로 :: 마지막에 헹구는 것|까닭 :: 뷰렛|넣을 용액|물이 남으면 묽어져요 ;; 피펫|옮길 용액|물이 남으면 묽어져요 ;; 삼각 플라스크|증류수|몰수가 안 바뀌어요
K 플라스크에 물을 더 부으면 적정값이 달라질까요? :: 안 달라져요. 농도는 묽어져도 안에 든 몰수는 그대로예요.
@c5
T 3주기를 왼쪽에서 오른쪽으로 :: 흐름|까닭 :: 원자 반지름|작아짐|핵의 전하가 커지고 껍질은 같음 ;; 첫째 이온화 에너지|대체로 커짐 (Al, S에서 조금 내려감)|더 세게 당김 ;; 녹는점|Si까지 높고 P부터 낮음|금속 → 거대 공유 → 분자
K Cl⁻와 K⁺는 전자 수가 같은데 무엇이 더 클까요? :: Cl⁻예요. 양성자가 17개로 K⁺의 19개보다 적어서 덜 당겨요.
@c22
T 산화제와 환원제 :: 산화제 (oxidising agent)|환원제 (reducing agent) :: 상대에게 하는 일|산화시킴|환원시킴 ;; 자기는|환원됨, 전자를 얻음|산화됨, 전자를 잃음 ;; 산화수|내려감|올라감
K 2Br⁻ + Cl₂ → Br₂ + 2Cl⁻에서 산화제는? :: Cl₂예요. 0에서 −1로 내려가며 전자를 받아요.
@c15
T 할로젠화 이온 가리기 :: AgNO₃를 넣으면|암모니아수에서 :: Cl⁻|흰 앙금|묽은 것에도 녹음 ;; Br⁻|크림색 앙금|진한 것에만 녹음 ;; I⁻|노란 앙금|안 녹음
K 질산은을 넣기 전에 묽은 질산을 먼저 넣는 까닭은? :: 탄산 이온을 없애요. 남아 있으면 탄산은도 앙금이 되어 헷갈려요. 염산을 쓰면 Cl⁻가 들어가서 안 돼요.
@c6
T 무엇을 고치면 좋아질까 :: 우연 오차 (random)|계통 오차 (systematic) :: 모습|값이 위아래로 흩어짐|모두 한쪽으로 치우침 ;; 줄이는 법|여러 번 재서 평균|기구를 맞추거나 방법을 바꿈 ;; 예|눈금을 읽는 차이|0점이 안 맞는 저울
K 여러 번 재면 0점이 틀린 저울의 오차가 없어질까요? :: 아니에요. 모두 똑같이 틀리니 평균도 틀려요.
@c7
T 부호와 그림 :: 발열 (exothermic)|흡열 (endothermic) :: ΔH|음수|양수 ;; 생성물의 높이|반응물보다 낮음|더 높음 ;; 둘레의 온도|올라감|내려감
K q = mcΔT의 m에는 무엇의 질량을 넣을까요? :: 데워진 물(용액)의 질량이에요. 탄 연료의 질량은 몰수를 구할 때 써요.
@c23
T 자료에 따라 식이 달라요 :: 식|화살표 :: 생성 엔탈피|생성물 − 반응물|원소에서 위로 ;; 연소 엔탈피|반응물 − 생성물|아래의 CO₂, H₂O로 ;; 결합 엔탈피|끊은 것 − 만든 것|기체 원자를 거쳐서
K 결합을 끊을 때 에너지가 나올까요? :: 들어가요. 끊으면 흡열(+), 만들면 발열(−)이에요.
@c8
T 속도를 바꾸는 것 :: 달라지는 것|활성화 에너지는 :: 농도, 압력|더 자주 부딪힘|그대로 ;; 온도|더 세게 부딪혀 넘는 입자의 비율이 커짐|그대로 ;; 촉매|다른 길이 생김|낮아짐
K [A]를 3배로 했더니 속도가 9배예요. A에 대한 차수는? :: 2차예요. 3² = 9이니까요.
@c9
T 조건을 바꾸면 자리와 상수는 :: 평형의 자리|K :: 농도|움직임|그대로 ;; 압력|기체 분자가 적은 쪽으로|그대로 ;; 온도|흡열 또는 발열 쪽으로|바뀜 ;; 촉매|그대로 (빨리 도착할 뿐)|그대로
K 양쪽의 기체 분자 수가 같으면 압력을 높일 때 어떻게 될까요? :: 자리는 안 움직여요. 부딪히는 일이 늘어 평형에 더 빨리 닿을 뿐이에요.
@c24
T 처음, 변화, 평형 표 (ICE) :: N₂O₄|2NO₂ :: 처음|1.0 mol|0 ;; 변화|−x|+2x ;; 평형|1.0 − x|2x
K K를 구할 때 몰수를 그대로 넣어도 되는 때는? :: 위아래의 부피가 지워질 때, 곧 양쪽의 기체 분자 수가 같을 때예요. 아니면 부피로 나눠 농도로 바꿔요.
@c10
T 센 산과 진한 산은 달라요 :: 뜻|예 :: Strong|모두 이온으로 갈라짐|0.01 mol dm⁻³ HCl, pH 2 ;; Weak|조금만 갈라짐|0.01 mol dm⁻³ CH₃COOH, pH 3.4쯤 ;; Concentrated|물에 많이 들어 있음|10 mol dm⁻³ CH₃COOH
K pH 3은 pH 5보다 H⁺가 몇 배 진할까요? :: 100배예요. pH가 1 다르면 10배예요.
@c25
T 지시약 고르기 :: 같은 점의 pH|맞는 지시약 :: 센 산 + 센 염기|7|거의 다 됨 ;; 약한 산 + 센 염기|7보다 큼|phenolphthalein ;; 센 산 + 약한 염기|7보다 작음|methyl orange ;; 약한 산 + 약한 염기|뚜렷한 급변이 없음|쓸 것이 없음
K 완충 용액에 산을 조금 넣으면 무엇이 H⁺를 잡을까요? :: 짝염기 A⁻예요. A⁻ + H⁺ → HA가 되어 pH가 거의 안 바뀌어요.
@c16
T 전지와 전기분해 :: 전지 (cell)|전기분해 (electrolysis) :: 에너지|화학 → 전기|전기 → 화학 ;; Anode|산화, −극|산화, +극 ;; Cathode|환원, +극|환원, −극
K 둘에서 똑같은 것은 무엇일까요? :: 산화는 언제나 anode, 환원은 언제나 cathode에서 일어나요. 바뀌는 것은 부호예요.
@c11
T 이성질체 가리기 :: 같은 것|다른 것 :: 사슬 (chain)|분자식|탄소 뼈대 ;; 자리 (position)|분자식과 뼈대|작용기가 붙은 자리 ;; 작용기 (functional group)|분자식|작용기 자체 (알코올과 에터)
K 가지가 많은 알케인의 끓는점이 낮은 까닭은? :: 둥글어져서 맞닿는 넓이가 줄고 런던 힘이 약해져요.
@c26
T 알케인과 알켄 :: 알케인|알켄 :: 결합|모두 단일 (σ)|C=C (σ 하나와 π 하나) ;; 브로민수|그대로 (빛이 있으면 천천히)|주황색이 사라짐 ;; 반응|라디칼 치환|친전자성 첨가
K 모든 알켄에 E/Z 이성질체가 있을까요? :: 아니에요. C=C의 두 탄소가 저마다 서로 다른 두 가지를 달고 있어야 해요. 프로펜에는 없어요.
@c17
T S_N1과 S_N2 :: S_N1|S_N2 :: 좋아하는 것|3차 할로젠화 알케인|1차 ;; 걸음|둘 (탄소 양이온이 생김)|하나 (한꺼번에) ;; 속도식|k[RX]|k[RX][OH⁻]
K C–I가 C–Cl보다 빨리 반응하는 까닭은? :: C–I 결합이 더 약해서예요. 극성은 C–Cl이 더 크지만 결합의 세기가 더 중요해요.
@c12
T 알코올을 산화하면 :: 얻는 것|색 변화 :: 1차, 증류|알데하이드|주황 → 초록 ;; 1차, 환류|카복실산|주황 → 초록 ;; 2차|케톤|주황 → 초록 ;; 3차|안 됨|주황 그대로
K 알데하이드를 얻으려면 왜 바로 증류할까요? :: 그대로 두면 더 산화되어 카복실산이 돼요. 생기자마자 끓여서 빼내요.
@c18
T 기계마다 알려 주는 것 :: 보는 곳|알아내는 것 :: Mass|가장 오른쪽 봉우리 M⁺|Mᵣ ;; IR|1700 부근, 3300 부근|C=O, O–H 같은 작용기 ;; ¹H NMR|봉우리의 수, 넓이, 갈라짐|H의 환경과 이웃의 H
K CH₃CH₂OH의 CH₃ 봉우리는 몇 갈래일까요? :: 세 갈래예요. 이웃 CH₂에 H가 둘이라 2 + 1 = 3이에요.
@c13
T 보고서의 두 부분 :: 결론 (conclusion)|평가 (evaluation) :: 쓰는 것|결과가 말하는 것과 숫자|오차의 크기와 고칠 점 ;; 좋은 문장|As T doubled, rate rose from 0.12 to 0.47 s⁻¹.|The largest uncertainty was the 25 cm³ cylinder (±2%), so a pipette should be used.
K “human error”라고만 쓰면 왜 점수가 없을까요? :: 무엇을 어떻게 틀렸는지가 없어요. “반응 시간 때문에 ±0.2 s”처럼 써야 해요.
@c41
T 벤젠과 알켄 :: 벤젠|알켄 :: 전자|고리 전체에 퍼짐 (delocalised)|두 탄소 사이에 모임 ;; 반응|친전자성 치환|친전자성 첨가 ;; 브로민|FeBr₃ 촉매가 있어야 함|그냥 섞어도 됨
S 벤젠이 이중결합 세 개가 아니라는 증거 :: 벤젠의 탄소 사이 거리는 여섯 곳이 모두 같아요. 이중결합과 단일결합이 번갈아 있다면 짧고 긴 것이 섞여야 해요. ¶ 수소를 붙일 때 나오는 열도 이중결합 세 개로 어림한 값(−360)보다 훨씬 작아요(−208 kJ mol⁻¹). 그 차이 152 kJ mol⁻¹만큼 벤젠이 <b>더 안정</b>하다는 뜻이에요. ¶ 그래서 벤젠은 고리를 깨는 첨가보다, 고리를 지키는 치환을 해요.
K 아미노산이 산성 용액과 염기성 용액에서 띠는 모습은? :: 산성에서는 NH₃⁺가 되어 +, 염기성에서는 COO⁻가 되어 −예요. 가운데에서는 둘 다 있는 쌍성 이온(zwitterion)이에요.
X The enthalpy of hydrogenation of cyclohexene is −120 kJ mol⁻¹ and of benzene is −208 kJ mol⁻¹. Explain what this shows about benzene. (3 marks) :: 숫자로 안정성을 말하기 :: If benzene had three C=C bonds, the value would be 3 × (−120) = −360 kJ mol⁻¹. ~ 어림값을 먼저 구해요. ;; The actual value is 152 kJ mol⁻¹ less exothermic. ~ 차이를 숫자로 써요. ;; So benzene is more stable than the structure with three double bonds because its electrons are delocalised. ~ 까닭은 퍼져 있는 전자예요.
M 벤젠이 브로민수를 바로 탈색한다고 쓰는 실수. 전자가 퍼져 있어서 촉매가 있어야 치환돼요.
@c42
T 리간드의 수와 모양 :: 모양|예 :: 작은 리간드 6개|정팔면체, 90°|[Cu(H₂O)₆]²⁺ ;; 큰 Cl⁻ 4개|정사면체, 109.5°|[CuCl₄]²⁻ ;; 4개, 평면|정사각형, 90°|cis-platin
S 색이 보이는 까닭을 네 줄로 :: ① 리간드가 붙으면 3d 궤도의 에너지가 <b>둘로 갈라져요</b>. ② 전자가 낮은 쪽에서 높은 쪽으로 올라가며 그 차이(ΔE)만큼의 빛을 <b>흡수</b>해요. ③ 남은 빛이 우리 눈에 와요. ④ 그래서 보이는 색은 흡수한 색의 <b>반대색</b>이에요. ¶ 리간드나 산화수가 바뀌면 ΔE가 바뀌어서 색도 달라져요. Zn²⁺은 3d가 꽉 차서 전자가 올라갈 자리가 없으니 색이 없어요.
K [Cu(H₂O)₆]²⁺에 진한 염산을 넣으면 왜 모양까지 바뀔까요? :: Cl⁻는 물보다 커서 여섯 개가 못 들어가요. 네 개만 붙어 정사면체가 되고 노란빛을 띤 초록이 돼요.
X Explain why an aqueous solution of Cu²⁺ ions is blue but one of Zn²⁺ ions is colourless. (4 marks) :: 색을 설명하는 순서 :: Cu²⁺ has a partly filled 3d subshell (3d⁹). ~ 전자 배치부터예요. ;; The ligands split the 3d orbitals into two energy levels. ~ 갈라져요. ;; Electrons absorb some visible light to move to the higher level; the remaining light appears blue. ~ 흡수하고 남은 색이에요. ;; Zn²⁺ is 3d¹⁰, so no such movement is possible. ~ 꽉 차서 올라갈 곳이 없어요.
M “흡수한 색이 보인다”고 쓰는 실수. 흡수하고 남은 색이 보여요.
@c43
T 오존과 온실 효과는 다른 이야기예요 :: 오존층 파괴|온실 효과 :: 일으키는 것|CFC에서 나온 Cl 라디칼|CO₂, CH₄, H₂O ;; 막거나 잡는 빛|자외선을 못 막게 됨|적외선을 붙잡음 ;; 문제|피부암, 식물 피해|기온 상승
S 라디칼 하나가 오존을 많이 없애는 까닭 :: CFC가 자외선을 받으면 C–Cl이 끊어져 Cl· 이 생겨요. 그다음 두 식이 되풀이돼요. <b>Cl· + O₃ → ClO· + O₂</b>, <b>ClO· + O₃ → Cl· + 2O₂</b>. ¶ 두 식을 더하면 2O₃ → 3O₂이고 Cl· 은 그대로 남아요. 쓰고 나서 다시 나오니 <b>촉매</b>예요. 그래서 하나가 오존을 아주 많이 없앨 수 있어요.
K 원자 경제가 높은 첨가 반응이 녹색 화학에서 좋은 까닭은? :: 반응물의 원자가 모두 원하는 물질이 되어 버리는 것이 없어요.
X Show that chlorine radicals act as a catalyst in the breakdown of ozone. (3 marks) :: 두 식을 더하기 :: Cl· + O₃ → ClO· + O₂ ~ 첫 식이에요. ;; ClO· + O₃ → Cl· + 2O₂ ~ 둘째 식에서 Cl· 이 돌아와요. ;; Overall: 2O₃ → 3O₂. Cl· is regenerated, so it is a catalyst. ~ 더하면 지워져요.
M 오존층에 구멍이 나서 지구가 더워진다고 쓰는 실수. 둘은 서로 다른 문제예요.
@bi1
T 녹말, 글리코젠, 셀룰로스 :: 단위체와 모양|하는 일 :: Starch|α-glucose, 돌돌 말림|식물의 저장 ;; Glycogen|α-glucose, 가지가 많음|동물의 저장, 빨리 꺼내 씀 ;; Cellulose|β-glucose, 곧은 사슬과 수소 결합|세포벽을 튼튼하게
K β-포도당 사슬은 왜 곧을까요? :: 하나 걸러 하나씩 뒤집혀 붙어서예요. 곧으니 옆 사슬과 수소 결합을 많이 해서 단단해요.
@bi15
T DNA와 RNA :: DNA|RNA :: 당|deoxyribose|ribose ;; 염기|A, T, C, G|A, U, C, G ;; 가닥|두 가닥, 아주 김|보통 한 가닥, 짧음 ;; 하는 일|정보를 지킴|정보를 옮기고 단백질을 만듦
K A가 30%이면 C는 몇 %일까요? :: T도 30%이니 남은 40%를 C와 G가 나눠 20%예요.
@bi2
T 두 가지 저해제 :: 경쟁적 (competitive)|비경쟁적 (non-competitive) :: 붙는 곳|활성 자리|다른 자리 ;; 기질을 많이 넣으면|Vmax에 닿을 수 있음|못 닿음 ;; 그래프|더 천천히 올라가 같은 높이|더 낮은 높이에서 평평
K 낮은 온도에서 효소는 변성될까요? :: 아니에요. 느려질 뿐이고 데우면 돌아와요. 변성은 높은 온도나 pH가 많이 벗어났을 때예요.
@bi3
T 세 가지를 견주면 :: 세균|동물 세포|바이러스 :: 핵|없음 (고리 DNA)|있음|세포가 아님 ;; 리보솜|70S|80S|없음 ;; 혼자 늘어나기|함|함|못 함
K 미토콘드리아에 70S 리보솜이 있다는 것은 무엇의 증거로 쓰일까요? :: 옛날에 세균이었던 것이 세포 안에 들어와 살게 됐다는 생각(endosymbiosis)이에요.
@bi16
T 배율과 해상도 :: 배율 (magnification)|해상도 (resolution) :: 뜻|얼마나 크게 보이나|두 점을 나눠 볼 수 있나 ;; 정하는 것|렌즈와 확대|쓰는 빛이나 전자의 파장 ;; 높이기만 하면|흐린 것이 커질 뿐|더 자세히 보임
K 그림에서 30 mm인 세포가 실제로 60 µm이면 배율은? :: 30 mm = 30,000 µm이라 30,000 ÷ 60 = 500배예요.
@bi4
T 막을 지나는 네 가지 길 :: 방향|에너지와 단백질 :: 단순 확산|진한 곳 → 묽은 곳|둘 다 없음 ;; 촉진 확산|진한 곳 → 묽은 곳|단백질만 ;; 능동 수송|묽은 곳 → 진한 곳|ATP와 운반 단백질 ;; 삼투|물퍼텐셜이 높은 곳 → 낮은 곳|물만 지나감
K 물퍼텐셜 −200 kPa와 −500 kPa 가운데 물은 어디로 갈까요? :: −500 kPa 쪽으로 가요. 더 음수인 쪽이 낮은 쪽이에요.
@bi5
T 유사분열과 감수분열 :: 유사분열 (mitosis)|감수분열 (meiosis) :: 나뉘는 횟수|한 번|두 번 ;; 생기는 세포|둘, 똑같음|넷, 서로 다름 ;; 염색체 수|그대로 (2n)|반 (n) ;; 쓰는 곳|자라기, 고치기|생식세포
K 중기와 후기는 그림에서 어떻게 가릴까요? :: 가운데에 한 줄로 서 있으면 중기(metaphase), 양쪽으로 끌려가면 후기(anaphase)예요.
@bi6
T 전사와 번역 :: 전사 (transcription)|번역 (translation) :: 곳|핵|리보솜 ;; 보고 만드는 것|DNA → mRNA|mRNA → 아미노산 사슬 ;; 도와주는 것|RNA polymerase|tRNA와 리보솜
K DNA 주형이 TAC면 mRNA와 tRNA 안티코돈은? :: mRNA는 AUG, 안티코돈은 UAC예요. 주형과 안티코돈은 T가 U로 바뀐 것만 달라요.
@bi7
T 빛 의존 반응과 캘빈 회로 :: 빛 의존 반응|캘빈 회로 :: 곳|틸라코이드 막|스트로마 ;; 들어가는 것|빛, 물|CO₂, ATP, 환원된 NADP ;; 나오는 것|O₂, ATP, 환원된 NADP|TP(GALP), ADP, NADP
K 빛을 끄면 GP는 늘까요, 줄까요? :: 늘어요. CO₂는 계속 붙어 GP가 생기는데, 그것을 TP로 바꿀 ATP와 환원된 NADP가 없어요.
@bi22
T C3, C4, CAM 식물 :: CO₂를 처음 잡는 때와 곳|어울리는 곳 :: C3|낮, 엽육세포에서 rubisco로|서늘하고 물이 있는 곳 ;; C4|낮, 엽육세포에서 잡아 유관속초로 옮김|덥고 밝은 곳 ;; CAM|밤에 기공을 열어 잡아 둠|사막
K 그래프가 평평해졌다면 그때 제한 요인은 가로축의 것일까요? :: 아니에요. 가로축의 것을 늘려도 소용이 없으니 다른 것(CO₂나 온도)이 막고 있어요.
@bi8
T 네 단계와 곳 :: 곳|얻는 것 :: 해당과정|세포질|ATP 2 (순), 환원된 NAD, pyruvate ;; 연결 반응|미토콘드리아 기질|CO₂, 환원된 NAD, acetyl CoA ;; 크렙스 회로|미토콘드리아 기질|CO₂, 환원된 NAD와 FAD, ATP ;; 산화적 인산화|안쪽 막|ATP 대부분, 물
K 산소는 어느 단계에서 직접 쓰일까요? :: 마지막 산화적 인산화예요. 전자를 마지막으로 받아 물이 돼요.
@bi23
T 산소가 없을 때 :: 동물과 젖산균|효모와 식물 :: 생기는 것|lactate|ethanol과 CO₂ ;; 되돌리기|산소가 오면 다시 쓸 수 있음|못 되돌림 ;; 하는 까닭|NAD를 되살려 해당과정을 이어 가려고|같음
K 산소가 없을 때도 ATP를 만드는 단계는? :: 해당과정뿐이에요. 포도당 하나에 ATP 2개예요.
@bi9
T 산소를 놓는 때와 잡는 때 :: 폐|일하는 근육 :: 산소 분압|높음|낮음 ;; CO₂|적음|많음 ;; 헤모글로빈|산소를 잡음|산소를 놓음 (보어 효과로 오른쪽 이동)
K 태아의 헤모글로빈 곡선은 왜 엄마 것의 왼쪽에 있을까요? :: 같은 분압에서 산소를 더 잘 잡아야 엄마의 피에서 받아 올 수 있어요.
@bi17
T 혈관 세 가지 :: 벽|안의 피 :: 동맥 (artery)|두껍고 탄력 있음|높은 압력 ;; 정맥 (vein)|얇고 판막이 있음|낮은 압력 ;; 모세혈관 (capillary)|세포 한 겹|느리게 흐르며 주고받음
K 심실이 수축할 때 방실판막은 왜 닫힐까요? :: 심실의 압력이 심방보다 높아져 밀려 닫혀요. 판막은 스스로 움직이지 않고 압력 차이로 열고 닫혀요.
@bi18
T 물관과 체관 :: 물관 (xylem)|체관 (phloem) :: 나르는 것|물과 무기 이온|당 (sucrose)과 아미노산 ;; 방향|위로만|위아래 모두 ;; 세포|죽은 세포, lignin|산 세포와 반세포 ;; 힘|증산이 끌어 올림|압력 차이 (에너지를 씀)
K 나무껍질을 고리 모양으로 벗기면 왜 위쪽이 부풀까요? :: 체관이 끊겨 내려가던 당이 위에 쌓여요. 물관은 안쪽에 있어서 물은 계속 올라가요.
@bi10
T 막전위가 바뀌는 네 때 :: 열린 통로|이온의 움직임 :: 쉴 때 (−70 mV)|K⁺ 누출 통로, 펌프|Na⁺ 3개 밖으로, K⁺ 2개 안으로 ;; 탈분극|Na⁺ 통로|Na⁺이 들어옴 ;; 재분극|K⁺ 통로|K⁺이 나감 ;; 과분극|K⁺ 통로가 늦게 닫힘|잠깐 −70보다 더 낮아짐
K 센 자극을 뇌는 어떻게 알까요? :: 활동 전위의 크기가 아니라 횟수가 늘어요. 크기는 늘 같아요.
@bi24
T 시냅스와 신경 근육 이음부 :: 시냅스|신경 근육 이음부 :: 받는 쪽|다음 신경|근육 섬유 ;; 효과|흥분 또는 억제|언제나 흥분 ;; 전달물질|여러 가지|acetylcholine
K 근육이 줄 때 얇은 필라멘트와 굵은 필라멘트가 짧아질까요? :: 길이는 그대로예요. 서로 미끄러져 겹치는 부분이 늘어요.
@bi11
T 호르몬 네 가지 :: 어디서|하는 일 :: FSH|뇌하수체|난포를 키움 ;; Oestrogen|난포|자궁벽을 다시 만듦, LH를 터뜨림 ;; LH|뇌하수체|배란 ;; Progesterone|황체|자궁벽을 지킴, FSH와 LH를 막음
K 유전적 다양성이 감수분열에서 생기는 두 가지 까닭은? :: 교차(crossing over)와 염색체가 마음대로 줄 서는 것(independent assortment)이에요.
@bi19
T 바람으로, 벌레로 :: 바람 (wind)|벌레 (insect) :: 꽃잎|작고 수수함|크고 색이 있음 ;; 꽃가루|많고 가벼움|적고 끈적임 ;; 암술머리|깃털처럼 밖으로|안쪽에, 끈적임
K 꽃가루관은 무엇을 어디로 데려갈까요? :: 수컷 핵 둘을 밑씨로 데려가요. 하나는 난세포와, 하나는 극핵과 합쳐져요(이중 수정).
@bi12
T 콩팥의 자리마다 :: 하는 일|기억할 말 :: 사구체와 보먼주머니|작은 것을 걸러 냄|ultrafiltration, 높은 압력 ;; 근위 세뇨관|포도당을 모두 되가져옴|selective reabsorption ;; 헨레 고리|수질을 짜게 만듦|countercurrent ;; 집합관|물을 되가져옴|ADH가 조절
K 물을 많이 마시면 ADH는? :: 줄어요. 집합관이 물을 덜 지나게 해서 묽은 오줌이 많이 나와요.
@bi25
T 인슐린과 글루카곤 :: 인슐린|글루카곤 :: 언제|혈당이 높을 때|낮을 때 ;; 어디서|β 세포|α 세포 ;; 간에서|포도당 → 글리코젠|글리코젠 → 포도당 ;; 결과|혈당이 내려감|올라감
K glycogen, glucagon, glucose를 한 문장에 넣어 보세요. :: Glucagon makes the liver break down glycogen into glucose. 글루카곤은 호르몬, 글리코젠은 저장된 당이에요.
@bi13
T 비율을 보고 알아내기 :: 비율|뜻 :: 3 : 1|Aa × Aa|한 유전자, 완전 우성 ;; 1 : 2 : 1|Aa × Aa|공동 우성이나 불완전 우성 ;; 9 : 3 : 3 : 1|AaBb × AaBb|독립인 두 유전자 ;; 1 : 1|Aa × aa|검정 교배
K X 연관 열성인 병이 아버지에게서 아들로 갈 수 있을까요? :: 아니에요. 아들은 아버지에게서 Y를 받아요. X는 어머니에게서 와요.
@bi26
T 세 글자의 뜻 :: 뜻|구하는 순서 :: q²|열성 표현형의 비율|문제에서 바로 읽음 ;; q|열성 대립유전자의 빈도|루트를 씌움 ;; p|우성 대립유전자의 빈도|1 − q ;; 2pq|보인자의 비율|마지막에 곱함
K 우성 표현형이 84%라면 q는? :: 열성이 16%라서 q² = 0.16, q = 0.4예요. p² = 0.84로 놓으면 안 돼요.
@bi20
T 두 가지 종 분화 :: 이소적 (allopatric)|동소적 (sympatric) :: 시작|산이나 강이 갈라놓음|같은 곳에서 ;; 막는 것|만날 수 없음|짝짓기 때나 먹이가 달라짐 ;; 그다음|서로 다른 선택 → 생식 격리|같음
K 기린이 목을 뻗어서 길어졌다는 말은 왜 틀릴까요? :: 살면서 얻은 것은 물려주지 않아요. 원래 목이 긴 것이 더 많이 살아남아 새끼를 남겼어요.
@bi21
T 어떤 검정을 쓸까 :: 자료|묻는 것 :: χ² test|종류마다 센 개수|기대한 수와 다른가 ;; t-test|두 무리의 잰 값|평균이 다른가 ;; Correlation|짝을 이룬 두 값|함께 변하는가
K 표준편차 막대가 겹치면 차이가 없다고 말해도 될까요? :: 아니에요. 확실하지 않다는 뜻이에요. 검정을 해야 말할 수 있어요.
@bi14
T 기술 네 가지 :: 하는 일|꼭 필요한 것 :: PCR|DNA를 많이 늘림|primer, Taq polymerase ;; Gel electrophoresis|길이대로 나눔|전기, DNA는 −라서 +극으로 ;; Restriction enzyme|정해진 곳을 자름|알아보는 서열 ;; Ligase|이어 붙임|맞는 끈적한 끝
K 전기영동에서 짧은 조각이 더 멀리 가는 까닭은? :: 겔의 구멍을 더 쉽게 빠져나가요.
`;
/* 기초 단원: 생활에서 시작하는 한 부분, 견주는 표, 확인 질문, 예제 하나씩 더 */
var BASE55 = `
@f1
T 더하기의 부호와 곱하기의 부호 :: 더하기, 빼기|곱하기, 나누기 :: 음수 둘|(−2) + (−3) = −5, 더 작아져요|(−2) × (−3) = 6, 양수 ;; 음수와 양수|(−7) + 3 = −4, 큰 쪽의 부호|(−7) × 3 = −21, 음수 ;; 생각하는 법|수직선 위를 걷기|음수의 개수 세기
K −3²과 (−3)²은 왜 다를까요? :: −3²은 3을 먼저 제곱해서 −9예요. (−3)²은 −3을 두 번 곱해서 9예요. 괄호가 어디까지 제곱할지 알려 줘요.
X Work out (−3)² − 4 × (−2). :: 제곱과 음수가 함께 있을 때 :: (−3)² = 9 ~ 괄호째 제곱해요. ;; 4 × (−2) = −8 ~ 곱셈을 먼저 해요. ;; 9 − (−8) = 17 ~ 음수를 빼니 더해져요.
M −3²을 9라고 하는 실수. 괄호가 없으면 3만 제곱해서 −9예요.
@f2
T 더하기와 곱하기는 하는 일이 달라요 :: 먼저 할 일|예 :: 더하기, 빼기|분모를 같게 만들기|{1/2} + {1/3} = {3/6} + {2/6} = {5/6} ;; 곱하기|그대로 위끼리, 아래끼리|{1/2} × {1/3} = {1/6} ;; 나누기|뒤의 것만 뒤집어 곱하기|{1/2} ÷ {1/3} = {1/2} × 3 = {3/2}
K {1/2} ÷ {1/3}의 답은 왜 {1/2}보다 클까요? :: “반 안에 3분의 1이 몇 번 들어가나?”를 묻는 거예요. 한 번 반 들어가요. 1보다 작은 수로 나누면 커져요.
X Work out 2{1/3} − 1{1/2}. :: 대분수 빼기 :: {7/3} − {3/2} ~ 대분수를 가분수로 바꿔요. ;; {14/6} − {9/6} ~ 분모를 6으로 맞춰요. ;; {5/6} ~ 위만 빼요.
M 대분수를 그대로 곱하는 실수. 2{1/3}은 먼저 {7/3}으로 바꿔요.
@f3
T “%”와 “%p(퍼센트포인트)” :: 뜻|4%에서 6%로 오르면 :: 퍼센트포인트|두 %를 뺀 것|2 percentage points ;; 퍼센트 변화|처음 값으로 나눈 것|50% increase
K £80이 20% 내린 다음 다시 20% 오르면? :: 80 × 0.8 = 64, 64 × 1.2 = £76.80이에요. 둘째 20%는 더 작은 값에 붙어서 처음으로 안 돌아와요.
X After a 20% rise a ticket costs £54. Find the original price. :: 거꾸로 가는 퍼센트 :: 120% of the original is £54 ~ 처음 값이 100%예요. ;; 54 ÷ 1.2 ~ 곱한 것을 나눠서 되돌려요. ;; £45 ~ 45 × 1.2 = 54로 확인해요.
M £54에서 20%를 빼서 £43.20이라고 하는 실수. 20%는 처음 값의 20%였어요. 1.2로 나눠요.
@f4
T 음수 지수와 분수 지수 :: 뜻|예 :: a⁰|1|7⁰ = 1 ;; a⁻ⁿ|aⁿ으로 나눈 것|2⁻³ = {1/8} ;; a^(½)|루트|25^(½) = 5
K 2⁻³은 음수일까요? :: 아니에요. {1/8}로 작은 양수예요. 지수의 −는 “아래로 내려보내라”는 표시예요.
X Write 0.00045 in standard form. :: 아주 작은 수 :: 4.5 ~ 1과 10 사이의 수를 만들어요. ;; The point moved 4 places to the right ~ 0.00045 → 4.5예요. ;; 4.5 × 10⁻⁴ ~ 1보다 작은 수라서 지수가 음수예요.
M (3x)²을 3x²으로 쓰는 실수. 3도 제곱해서 9x²이에요.
@f5
T 비슷하게 생긴 식 :: 뜻|x = 3이면 :: 2x|x를 두 번 더함|6 ;; x²|x를 두 번 곱함|9 ;; x + 2|x에 2를 더함|5 ;; 2(x + 1)|x + 1을 두 번|8
K 3x와 x³에 x = 2를 넣으면? :: 3x = 6, x³ = 8이에요. 앞의 3은 몇 번 더하는지, 위의 3은 몇 번 곱하는지예요.
X Simplify 3ab + 2a − ab + 5a. :: 문자가 두 개일 때 :: 3ab − ab = 2ab ~ 문자 부분이 똑같은 것끼리 모아요. ;; 2a + 5a = 7a ~ a끼리 모아요. ;; 2ab + 7a ~ 서로 다른 것은 더 합칠 수 없어요.
M “5 less than x”를 5 − x로 쓰는 실수. x에서 5를 빼니 x − 5예요.
@f6
T 펴기와 묶기 :: 펴기 (expand)|묶기 (factorise) :: 하는 일|괄호를 없애기|괄호를 만들기 ;; 예|3(x + 4) → 3x + 12|3x + 12 → 3(x + 4) ;; 확인|숫자를 넣어 보기|다시 펴 보기
K 답을 맞게 폈는지 3초 만에 확인하려면? :: x = 1을 처음 식과 답에 넣어요. 값이 다르면 틀린 거예요.
X Expand (2x − 3)². :: 괄호의 제곱 :: (2x − 3)(2x − 3) ~ 제곱은 두 번 곱하기예요. ;; 4x² − 6x − 6x + 9 ~ 네 번 곱해요. ;; 4x² − 12x + 9 ~ 가운데 둘을 합쳐요.
M 8x² − 12x를 2(4x² − 6x)에서 멈추는 실수. 더 묶을 수 있어요. 4x(2x − 3)이에요.
@f7
T 식과 방정식 :: 식 (expression)|방정식 (equation) :: = 표시|없음|있음 ;; 할 수 있는 일|간단히 하기, 값 넣기|풀기 ;; 예|3x + 5|3x + 5 = 20
K 분수가 있는 방정식에서 첫 줄로 좋은 것은? :: 양쪽 모두에 분모를 곱해서 분수를 없애는 거예요. 모든 항에 곱해야 해요.
X Solve {x/2} + {x/3} = 10. :: 분수가 두 개일 때 :: 3x + 2x = 60 ~ 모든 항에 6을 곱해요. ;; 5x = 60 ~ 모아요. ;; x = 12 ~ 6 + 4 = 10으로 확인해요.
M 양쪽에 6을 곱하면서 오른쪽 10에는 안 곱하는 실수.
@f8
T 영어를 식으로 바꾸는 말 :: 식|조심할 것 :: 5 more than x|x + 5|순서 상관없음 ;; 5 less than x|x − 5|말의 순서와 반대 ;; twice the sum of x and 5|2(x + 5)|괄호가 필요 ;; x is at most 5|x ≤ 5|많아야 5
K 1시간 30분은 1.3시간일까요? :: 1.5시간이에요. 30분은 한 시간의 반이에요. 분을 60으로 나눠요.
X Make x the subject of y = {x + 3/2}. :: 차례대로 벗기기 :: 2y = x + 3 ~ 나누기 2를 먼저 없애요. ;; x = 2y − 3 ~ 3을 빼요.
M 3을 먼저 빼서 x = 2(y − 3)이라고 쓰는 실수. 마지막에 한 일(÷ 2)부터 되돌려요.
@f9
T 특별한 직선 :: 기울기|식 :: 가로줄|0|y = 4 ;; 세로줄|정할 수 없음|x = 4 ;; 평행한 두 직선|같음|y = 2x + 1, y = 2x − 5 ;; 수직인 두 직선|곱하면 −1|y = 2x, y = −½x
K 점 (3, 7)이 직선 y = 2x + 1 위에 있는지 어떻게 알까요? :: x = 3을 넣어 7이 나오는지 봐요. 2 × 3 + 1 = 7이니 위에 있어요.
X Find the equation of the line with gradient 2 through (3, 1). :: 점 하나와 기울기 :: y = 2x + c ~ 기울기를 먼저 넣어요. ;; 1 = 2 × 3 + c ~ 점의 좌표를 넣어요. ;; c = −5, so y = 2x − 5 ~ 1에서 6을 빼요.
M y = 4를 세로줄로 그리는 실수. y가 늘 4인 점을 모으면 가로줄이에요.
@f10
T 어떤 방법으로 묶을까 :: 먼저 볼 것|예 :: 공통인수|모든 항에 같은 것이 있나|6x² + 9x = 3x(2x + 3) ;; 제곱의 차|두 항, 가운데가 빼기|x² − 25 = (x + 5)(x − 5) ;; 합과 곱|세 항|x² + 7x + 12 = (x + 3)(x + 4)
K x² + 25도 묶을 수 있을까요? :: 실수로는 안 돼요. 제곱의 차가 아니라 합이에요. (x + 5)²을 펴면 10x가 더 생겨요.
X Solve 2x² + 7x + 3 = 0. :: 앞에 수가 있을 때 :: 2 × 3 = 6, and 6 + 1 = 7 ~ 곱해서 6, 더해서 7인 두 수를 찾아요. ;; 2x² + 6x + x + 3 = 2x(x + 3) + 1(x + 3) ~ 가운데를 쪼개서 두 개씩 묶어요. ;; (2x + 1)(x + 3) = 0 ~ 같은 괄호로 묶어요. ;; x = −½ or x = −3 ~ 괄호마다 0이 되는 x예요.
M x² = 5x에서 양쪽을 x로 나누는 실수. x = 0이라는 답이 사라져요.
@f11
T 길이, 넓이, 부피 :: 단위|정사각형과 정육면체 (한 변 3 cm) :: 둘레|cm|3 × 4 = 12 ;; 넓이|cm²|3 × 3 = 9 ;; 부피|cm³|3 × 3 × 3 = 27
K 한 변을 2배로 늘리면 넓이는 몇 배가 될까요? :: 4배예요. 가로도 2배, 세로도 2배라서요. 부피는 8배가 돼요.
X A circle has diameter 10 cm. Find its area to 3 significant figures. :: 지름이 주어질 때 :: r = 5 cm ~ 지름을 반으로 나눠요. ;; A = π × 5² = 25π ~ 반지름을 제곱해요. ;; 78.5 cm² ~ 넓이라서 제곱 단위예요.
M 원의 둘레 2πr과 넓이 πr²을 바꿔 쓰는 실수. 제곱이 있는 쪽이 넓이예요.
@f12
T “그리고”와 “또는” :: 하는 일|동전과 주사위 :: and (둘 다)|곱하기 (서로 영향이 없을 때)|앞면이고 6: {1/2} × {1/6} = {1/12} ;; or (둘 중 하나)|더하기 (함께 못 일어날 때)|1 또는 2: {1/6} + {1/6} = {1/3}
K 확률이 1.2라고 나왔어요. 무엇을 알 수 있을까요? :: 어딘가 틀렸어요. 확률은 0부터 1까지예요. 답을 낸 다음 꼭 확인하세요.
X The probability of rain is 0.35. Find the probability that it does not rain. :: 안 일어날 확률 :: 1 − 0.35 ~ 일어나거나 안 일어나거나 둘뿐이라 더하면 1이에요. ;; 0.65 ~ 0과 1 사이인지 봐요.
M 평균을 낼 때 0점을 빼고 세는 실수. 0도 값 하나예요.
@k1
S 하루로 해 보는 기회비용 :: 토요일에 세 가지를 할 수 있어요. 아르바이트(£40), 친구와 놀기, 밀린 공부. 내 마음속 순서가 <b>공부 > 아르바이트 > 놀기</b>라고 해 봐요. ¶ 공부를 골랐다면 기회비용은 <b>그다음으로 좋았던 아르바이트</b> 하나예요. 놀기까지 더하지 않아요. 어차피 둘을 한꺼번에 할 수는 없었으니까요. ¶ 그래서 공짜처럼 보이는 것도 공짜가 아니에요. 무료 공연도 그 시간에 할 수 있던 일을 포기하게 해요.
T 꼭 필요한 것과 갖고 싶은 것 :: 필요 (needs)|욕구 (wants) :: 뜻|없으면 못 사는 것|있으면 좋은 것 ;; 예|물, 음식, 집|새 휴대폰, 여행 ;; 끝이 있나|대체로 있음|끝이 없음 → 그래서 골라야 해요
K 무료 급식은 정말 공짜일까요? :: 먹는 사람은 돈을 안 내지만, 재료와 일손을 다른 곳에 못 써요. 사회에는 기회비용이 있어요.
X A town can build a library, a pool or a car park. It ranks them in that order and builds the library. What is the opportunity cost? :: 순서가 있을 때 :: The next best choice is the pool. ~ 고른 것 바로 다음이에요. ;; The opportunity cost is the pool, not the pool and the car park. ~ 하나만 세요.
M 이미 써 버린 돈을 아까워해서 계속 고르는 실수. 돌아오지 않는 돈은 이번 선택과 상관없어요.
@k2
S 콘서트 표로 보는 세 장면 :: <b>장면 1</b> 표가 1,000장인데 £20에는 3,000명이 사려고 해요. 모자라요(shortage). ¶ <b>장면 2</b> 값이 £50으로 오르면 꼭 보고 싶은 사람만 남아요. 사려는 사람과 표의 수가 1,000으로 같아져요. 이 값이 <b>균형 가격</b>이에요. ¶ <b>장면 3</b> 주최 쪽이 욕심을 내서 £90을 부르면 600장만 팔려요. 표가 남아요(surplus). 그러면 값을 내리게 돼요.
T 모자랄 때와 남을 때 :: 모자람 (shortage)|남음 (surplus) :: 가격이|균형보다 낮음|균형보다 높음 ;; 줄 서는 쪽|사는 사람|안 팔린 물건 ;; 가격은|오름|내려감
K 비가 오는 날 우산값이 오르는 까닭을 “수요”라는 말로 해 보세요. :: 비가 와서 우산을 사려는 사람이 늘어요. 수요가 느는데 우산의 수는 그대로라 값이 올라요.
X A frost destroys half of the orange crop. What happens to the price of orange juice? :: 공급이 줄 때 :: There are fewer oranges, so supply falls. ~ 어느 쪽이 바뀌었는지 먼저 정해요. ;; At the old price there is a shortage. ~ 사려는 사람은 그대로예요. ;; The price rises. ~ 모자라면 올라요.
@k3
S 그래프를 읽는 네 걸음 :: ① <b>가로축과 세로축의 이름</b>을 소리 내어 읽어요. 수요와 공급 그림에서는 가로가 양(quantity), 세로가 가격(price)이에요. ¶ ② 선 이름을 읽어요. D는 사는 쪽, S는 파는 쪽이에요. ¶ ③ 두 선이 만나는 점에서 <b>왼쪽으로 가면 가격, 아래로 가면 양</b>이에요. ¶ ④ 무엇이 바뀌었는지 찾아 새 점까지 화살표를 그려요. 옛 점과 새 점을 견주면 답이 나와요.
T 선이 오른쪽으로 가면 :: 가격|양 :: 수요가 늘면 (D →)|오름|늘어남 ;; 공급이 늘면 (S →)|내려감|늘어남 ;; 수요가 줄면 (D ←)|내려감|줄어듦 ;; 공급이 줄면 (S ←)|오름|줄어듦
K 가격과 양이 함께 올랐다면 무엇이 움직였을까요? :: 수요가 늘었어요. 공급이 움직이면 가격과 양은 서로 반대로 가요.
X The price of phones falls and more are sold. Which curve moved, and in which direction? :: 거꾸로 알아내기 :: Price fell and quantity rose: opposite directions. ~ 서로 반대면 공급이에요. ;; Supply shifted to the right. ~ 싸지고 더 팔렸으니 공급이 늘었어요.
M 세로축을 양으로 읽는 실수. 경제 그래프에서는 가격이 세로예요.
@k4
S 레모네이드 가게의 표 :: 하루 자릿값이 £10이고, 한 잔에 재료 £1, 값은 £3이에요. ¶ <b>5잔</b> 팔면 들어온 돈 15, 나간 돈 10 + 5 = 15. 딱 본전이에요. ¶ <b>20잔</b> 팔면 들어온 돈 60, 나간 돈 10 + 20 = 30. 이윤 £30. ¶ 한 잔을 팔 때마다 £2가 남아요. 이 £2가 먼저 자릿값 £10을 메우고, 다 메운 다음부터 이윤이 돼요.
T 고정비와 변동비 :: 고정비 (fixed)|변동비 (variable) :: 많이 팔면|그대로|늘어남 ;; 하나도 안 팔면|그래도 내야 함|0 ;; 예|임대료, 보험|재료, 포장지
K 전기 요금은 고정비일까요, 변동비일까요? :: 기본요금은 고정비, 쓴 만큼 내는 부분은 변동비예요. 섞여 있는 비용도 있어요.
X A baker pays £60 rent a day. Each loaf costs £1 to make and sells for £4. How many loaves does the baker need to sell to cover all costs? :: 본전 찾기 :: Each loaf leaves £4 − £1 = £3. ~ 하나마다 남는 돈이에요. ;; £60 ÷ £3 = 20 loaves ~ 남는 돈으로 임대료를 메워요.
M 많이 팔면 무조건 이윤이 는다고 쓰는 실수. 한 개 더 만드는 비용이 값보다 크면 줄어요.
@k5
S 이자율 하나가 집까지 오는 길 :: 중앙은행이 이자율을 올려요 → 대출 이자가 비싸져요 → 집을 산 가족은 다달이 낼 돈이 늘어요 → 외식과 옷을 줄여요 → 식당과 옷 가게의 매출이 줄어요 → 새 직원을 덜 뽑아요. ¶ 그래서 물가가 너무 빨리 오를 때는 이자율을 올려 식히고, 경기가 너무 나쁠 때는 내려서 데워요. 자동차의 브레이크와 가속 페달 같아요.
T 뉴스 낱말 견주기 :: 올라가면|사람들에게 :: Inflation (물가상승률)|값이 더 빨리 오름|같은 돈으로 덜 삼 ;; Unemployment (실업률)|일을 못 찾는 사람이 늘어남|소득이 줄어듦 ;; GDP growth (성장률)|나라가 더 많이 만듦|일자리가 늘기 쉬움 ;; Interest rate (이자율)|빌리는 값이 비쌈|대출한 사람은 힘들고 저축한 사람은 좋음
K 물가가 3% 오르고 내 월급이 2% 올랐다면 나는 부자가 됐을까요? :: 아니에요. 살 수 있는 양은 약 1% 줄었어요. 이것을 실질(real) 소득이 줄었다고 해요.
X A country has 30 million workers and 1.5 million unemployed people who are looking for work. Find the unemployment rate. (Labour force = workers + unemployed) :: 나누는 수 정하기 :: Labour force = 30 + 1.5 = 31.5 million ~ 일하는 사람과 찾는 사람을 더해요. ;; 1.5 ÷ 31.5 × 100 = 4.8% (1 d.p.) ~ 전체 인구로 나누지 않아요.
@k6
S 한 문장을 셋으로 자르기 :: “<b>Because of</b> a shortage of wheat, the price of bread <b>increased by</b> 10%, <b>so</b> many families switched to rice.” ¶ ① 원인: 밀이 모자람 ② 변화: 빵값이 10% 오름 ③ 결과: 쌀로 바꿈. ¶ 화살표로 쓰면 밀 ↓ → 빵값 ↑ → 쌀을 찾는 사람 ↑. 어려운 단어를 몰라도 <b>방향과 순서</b>만 잡으면 문제를 풀 수 있어요.
T by와 to :: 뜻|£50에서 :: increase by £10|£10만큼 늘어남|£60 ;; increase to £80|£80이 됨|£80 ;; increase by 10%|10%만큼 늘어남|£55
K “fell to 20”과 “fell by 20”은 무엇이 다를까요? :: to는 마지막 값이 20, by는 줄어든 양이 20이에요.
X “Sales fell by 15% to £340,000.” What were sales before the fall? :: by와 to가 함께 있을 때 :: £340,000 is 85% of the old value. ~ to 뒤가 지금 값이에요. ;; £340,000 ÷ 0.85 = £400,000 ~ 거꾸로 나눠요.
M however 뒤를 앞과 같은 방향으로 읽는 실수. 뒤집힌다는 신호예요.
@f13
T 바꿀 때 곱하는 수 :: 1 m에서|까닭 :: 길이 1 m|100 cm|그대로 100 ;; 넓이 1 m²|10 000 cm²|가로 100 × 세로 100 ;; 부피 1 m³|1 000 000 cm³|100을 세 번
K 1 dm³, 1 litre, 1000 cm³ 가운데 무엇이 가장 클까요? :: 모두 같아요. 화학에서 cm³를 dm³로 바꿀 때 1000으로 나누는 까닭이에요.
X A car travels 54 km in 45 minutes. Find its speed in m/s. :: 빠르기의 단위 :: 54 km = 54 000 m, 45 min = 2700 s ~ 두 단위를 먼저 바꿔요. ;; 54 000 ÷ 2700 = 20 m/s ~ 거리 ÷ 시간이에요.
M 답을 내고 크기가 말이 되는지 안 보는 실수. 사람 키가 17 m로 나오면 단위를 잘못 바꾼 거예요.
@f14
T f(2x), 2f(x), f(x) + 2 :: 하는 일|f(x) = x²이면 :: f(2x)|넣기 전에 2배|4x² ;; 2f(x)|나온 다음 2배|2x² ;; f(x) + 2|나온 다음 2를 더함|x² + 2 ;; f(x + 2)|넣기 전에 2를 더함|(x + 2)²
K f(3) = 10이라는 말을 그래프로 하면? :: 그래프가 점 (3, 10)을 지나요. 넣은 수가 가로, 나온 수가 세로예요.
X f(x) = 3x − 2. Find f(a + 1). :: 문자를 넣을 때 :: 3(a + 1) − 2 ~ x 자리에 괄호째 넣어요. ;; 3a + 3 − 2 = 3a + 1 ~ 펴서 모아요.
M f(a + 1)을 f(a) + 1로 쓰는 실수. 넣기 전과 나온 다음은 달라요.
@f15
T 그래프를 고르는 법 :: 보여 주려는 것|예 :: Line graph|시간에 따른 변화|달마다의 기온 ;; Bar chart|종류끼리 견주기|나라마다의 인구 ;; Pie chart|전체에서 차지하는 몫|용돈을 쓴 곳 ;; Scatter graph|두 값의 관계|공부 시간과 점수
K 막대그래프의 세로축이 0이 아니라 90에서 시작하면 무엇을 조심해야 할까요? :: 작은 차이가 아주 커 보여요. 막대의 길이 말고 숫자를 읽어야 해요.
X Sales rise from 200 in 2020 to 260 in 2023. Describe the change using a percentage. :: 숫자로 말하기 :: 260 − 200 = 60 ~ 얼마 변했는지 먼저 구해요. ;; 60 ÷ 200 × 100 = 30% ~ 처음 값으로 나눠요. ;; Sales rose by 30% between 2020 and 2023. ~ 방향, 크기, 기간을 모두 써요.
@f16
T 영어와 부등호 :: 기호|수직선의 점 :: more than 5|x > 5|빈 동그라미 ;; at least 5|x ≥ 5|찬 동그라미 ;; less than 5|x < 5|빈 동그라미 ;; at most 5|x ≤ 5|찬 동그라미
K “You must be 18 or over”를 식으로 쓰면? :: x ≥ 18이에요. 18살도 되니까 같음이 들어가요.
X Solve −3 < 2x + 1 ≤ 9. :: 세 부분이 함께 있을 때 :: −4 < 2x ≤ 8 ~ 세 곳 모두에서 1을 빼요. ;; −2 < x ≤ 4 ~ 세 곳 모두 2로 나눠요. 양수라서 안 뒤집혀요.
M 답을 확인하지 않는 실수. 범위 안의 수 하나를 처음 식에 넣어 보면 방향이 맞는지 바로 알아요.
@tb1
S 숫자로 먼저, 문자로 나중에 :: 문자 분수가 막히면 <b>같은 모양의 숫자 분수</b>를 먼저 풀어요. {1/2} + {1/3}은 분모를 2 × 3으로 맞춰 {3 + 2/6}이에요. ¶ {1/x} + {1/y}도 똑같아요. 분모를 xy로 맞추면 {y + x/xy}. 위에는 <b>상대의 분모</b>가 곱해져요. ¶ 확인은 x = 2, y = 3을 넣어 보면 돼요. 앞의 숫자 답 {5/6}이 그대로 나와요.
T 지워도 되는 것과 안 되는 것 :: 지워도 됨|안 됨 :: 모양|위아래가 곱하기로만 되어 있음|더하기가 있음 ;; 예|{3x/x} = 3|{x + 3/x}은 3이 아니에요 ;; 먼저 할 일|없음|묶을 수 있는지 보기: {2x + 6/2} = x + 3
K {x + 3/x}에 x = 1을 넣으면? 3과 같나요? :: 4예요. 3이 아니니 x를 지우면 안 된다는 것을 알 수 있어요.
X Simplify {x² − 9/x + 3}. :: 묶은 다음 지우기 :: {(x + 3)(x − 3)/x + 3} ~ 위를 제곱의 차로 묶어요. ;; x − 3 ~ 이제 곱하기라서 지울 수 있어요 (x ≠ −3).
@tb2
S 정사각형 그림으로 보기 :: x² + 6x를 그려 봐요. 한 변이 x인 정사각형 하나와, 넓이가 6x인 긴 직사각형이에요. 직사각형을 <b>반으로 잘라</b> 3x짜리 두 개를 정사각형의 오른쪽과 아래에 붙여요. ¶ 그러면 한 변이 x + 3인 큰 정사각형에서 <b>귀퉁이 3 × 3 = 9</b>만 비어요. 그래서 x² + 6x = (x + 3)² − 9예요. ¶ “반으로 나누고, 그 제곱을 뺀다”는 규칙은 이 그림에서 나와요.
T 세 가지 모양의 쓸모 :: 모양|바로 보이는 것 :: 편 모양|x² − 6x + 5|y축과 만나는 점 (0, 5) ;; 묶은 모양|(x − 1)(x − 5)|x축과 만나는 점 1과 5 ;; 완전제곱|(x − 3)² − 4|꼭짓점 (3, −4)
K (x − 3)² + 4의 가장 작은 값은 왜 4일까요? :: 제곱은 0보다 작아질 수 없어요. x = 3일 때 0이 되어 4만 남아요.
X Write 2x² + 12x + 7 in the form a(x + p)² + q. :: 앞에 수가 있을 때 :: 2(x² + 6x) + 7 ~ x가 있는 두 항에서 2를 묶어요. ;; 2[(x + 3)² − 9] + 7 ~ 안을 완전제곱으로 바꿔요. ;; 2(x + 3)² − 11 ~ −18 + 7 = −11이에요.
@tb3
S 관람차로 보는 sin :: 반지름 1인 관람차를 오른쪽 끝에서 타요. 각 θ만큼 돌면 <b>높이가 sin θ, 옆 위치가 cos θ</b>예요. ¶ 30° 돌면 높이 0.5, 90°면 꼭대기 1, 150°면 다시 0.5. 그래서 sin 30° = sin 150°예요. 180°를 넘으면 가운데보다 아래라서 sin이 음수가 돼요. ¶ 한 바퀴 360°를 돌면 처음 자리예요. 그래서 그래프가 360°마다 되풀이돼요.
T 어느 사분면에서 무엇이 양수일까 :: 각|양수인 것 :: 첫째|0°–90°|모두 ;; 둘째|90°–180°|sin ;; 셋째|180°–270°|tan ;; 넷째|270°–360°|cos
K sin x = 0.5의 답은 0°와 360° 사이에 몇 개일까요? :: 두 개, 30°와 150°예요. 높이 0.5인 자리를 올라갈 때와 내려올 때 한 번씩 지나요.
X In a right-angled triangle the side opposite angle θ is 5 cm and the hypotenuse is 8 cm. Find θ. :: 각 구하기 :: sin θ = {5/8} ~ 맞은편과 빗변이니 sin이에요. ;; θ = sin⁻¹(0.625) = 38.7° ~ 각을 구할 때는 거꾸로 버튼을 써요.
@tb4
S 지수를 하나씩 내려 보면 :: 2³ = 8, 2² = 4, 2¹ = 2. 지수가 1 줄 때마다 <b>반</b>이 돼요. 계속 내려가면 2⁰ = 1, 2⁻¹ = {1/2}, 2⁻² = {1/4}. ¶ 그래서 0제곱은 1이고 음수 지수는 분수예요. 외운 규칙이 아니라 <b>이어지는 무늬</b>예요. ¶ 로그는 이 표를 거꾸로 읽는 거예요. “2를 몇 번 곱하면 8이 되지?” → log₂ 8 = 3.
T 지수와 로그는 같은 말 :: 지수로|로그로 :: 2와 8|2³ = 8|log₂ 8 = 3 ;; 10과 100|10² = 100|log₁₀ 100 = 2 ;; 5와 1|5⁰ = 1|log₅ 1 = 0
K log₂ 5는 2와 3 사이일까요? :: 네. 2² = 4, 2³ = 8이고 5는 그 사이에 있으니 2보다 크고 3보다 작아요. 약 2.32예요.
X Solve 2ˣ = 32. :: 밑을 맞추기 :: 32 = 2⁵ ~ 같은 밑으로 바꿔 봐요. ;; x = 5 ~ 밑이 같으면 지수가 같아요.
@tb5
S 표로 만져 보는 기울기 :: y = x²에서 x = 3의 기울기를 어림해 봐요. ¶ x가 3에서 4로 가면 y는 9에서 16, 기울기 7. 3에서 3.1로 가면 9에서 9.61, 기울기 6.1. 3에서 3.01로 가면 기울기 6.01. ¶ 점점 <b>6</b>에 다가가요. 규칙으로 구하면 2x = 2 × 3 = 6. 미분은 이 “점점 다가가는 값”을 한 번에 구하는 방법이에요.
T 미분과 적분의 규칙 :: 미분|적분 :: xⁿ|n을 앞으로, 지수는 1 작게|지수를 1 크게, 그 수로 나눔 ;; 예|x³ → 3x²|3x² → x³ + C ;; 상수 5|0|5x + C
K 적분한 답이 맞는지 어떻게 확인할까요? :: 다시 미분해요. 처음 식이 나오면 맞아요.
X Differentiate y = 4x³ − 5x + 2. :: 항마다 따로 :: 4x³ → 12x² ~ 3을 앞으로 내려 4와 곱해요. ;; −5x → −5, 2 → 0 ~ 숫자만 있으면 사라져요. ;; dy/dx = 12x² − 5 ~ 모아요.
@fb1
S 수를 넓혀 온 이야기 :: 사과를 셀 때는 1, 2, 3이면 됐어요. 빚을 적으려니 −3이 필요했고, 나누려니 {1/2}이 필요했어요. 대각선을 재려니 √2가 생겼고요. ¶ 그다음 막힌 것이 x² = −1이에요. 그래서 <b>제곱하면 −1이 되는 수 i</b>를 더했어요. ¶ i를 곱하는 것은 수직선에서 <b>90° 돌리는 것</b>과 같아요. 두 번 돌리면 180°, 곧 −1을 곱한 것이에요. 그래서 i² = −1이에요.
T i의 거듭제곱 :: 값|까닭 :: i¹|i|처음 ;; i²|−1|정한 것 ;; i³|−i|i² × i ;; i⁴|1|i² × i², 여기서부터 되풀이
K i¹⁰은? :: −1이에요. 4번마다 되풀이되니 10 ÷ 4의 나머지 2를 봐서 i² = −1이에요.
X Work out (3 + 2i)(1 − i). :: 펴고 모으기 :: 3 − 3i + 2i − 2i² ~ 네 번 곱해요. ;; 3 − i + 2 ~ i² = −1이라 −2i²은 +2예요. ;; 5 − i ~ 실수끼리, i끼리 모아요.
@fb2
S 카페 주문서로 연립방정식 :: 커피 2잔과 케이크 1개가 £9, 커피 1잔과 케이크 1개가 £6이에요. ¶ 두 주문서를 견주면 커피 <b>한 잔 차이가 £3</b>이에요. 그래서 커피 £3, 케이크 £3. ¶ 식으로는 2c + k = 9에서 c + k = 6을 빼서 c = 3. “같은 것을 지우고 차이를 본다”가 전부예요.
T 답이 하나, 없음, 끝없이 :: 두 직선|식에서 나오는 것 :: 하나|한 점에서 만남|x = 3, y = 1 ;; 없음|평행|0 = 5 같은 틀린 말 ;; 끝없이|같은 직선|0 = 0
K x + y = 5와 2x + 2y = 10을 함께 풀면? :: 둘째 식은 첫 식을 2배한 것이라 같은 직선이에요. 답이 끝없이 많아요.
X Solve 3x + 2y = 12 and x = y − 1. :: 넣어서 없애기 :: 3(y − 1) + 2y = 12 ~ x 자리에 y − 1을 넣어요. ;; 5y = 15, so y = 3 ~ 펴서 모아요. ;; x = 2 ~ 둘째 식에 넣어요. 3 × 2 + 2 × 3 = 12로 확인해요.
@fb3
S 걷기로 보는 덧셈 :: 동쪽으로 3, 북쪽으로 1 걸은 다음 동쪽으로 1, 북쪽으로 3 걸어요. 모두 합치면 동쪽 4, 북쪽 4예요. (3, 1) + (1, 3) = (4, 4). ¶ 어느 쪽을 먼저 걸어도 도착하는 곳은 같아요. ¶ 그런데 <b>걸은 거리</b>는 √10 + √10 = 6.32이고 <b>곧장 간 거리</b>는 √32 = 5.66이에요. 벡터의 길이는 그냥 더하면 안 돼요.
T 점과 벡터 :: 점 (2, 5)|벡터 (2, 5) :: 뜻|자리|움직임 ;; 더하기|점 + 점은 뜻이 없음|벡터 + 벡터는 이어 걷기 ;; 둘 사이|점 + 벡터 = 새 점|끝점 − 시작점 = 벡터
K (1, 2)와 (3, 6)은 평행한 벡터일까요? :: 네. 둘째가 첫째의 3배예요. 한 수를 곱해서 같아지면 평행이에요.
X Find a unit vector in the direction of (3, 4). :: 길이를 1로 :: Length = √(9 + 16) = 5 ~ 피타고라스예요. ;; Unit vector = ({3/5}, {4/5}) ~ 길이로 나누면 길이가 1이 돼요.
@fb4
S 이자를 쪼갤수록 :: £1을 1년 동안 이자 100%로 맡겨요. 1년에 한 번 주면 £2. 반년마다 50%씩 주면 1.5² = £2.25. 달마다면 £2.61, 날마다면 £2.71. ¶ 끝없이 쪼개도 £2.718…에서 멈춰요. 이 수가 <b>e</b>예요. ¶ 그래서 e는 끊임없이 자라는 것(세균, 이자, 방사능)에 늘 나와요. 그리고 eˣ의 기울기는 그 높이와 똑같아요.
T eˣ과 ln x는 서로 되돌려요 :: eˣ|ln x :: 넣을 수 있는 수|모든 x|x > 0만 ;; 지나는 점|(0, 1)|(1, 0) ;; 서로 만나면|e^(ln 5) = 5|ln(e³) = 3
K ln(−2)는 왜 없을까요? :: e를 몇 번 곱해도(지수가 음수여도) 언제나 양수라서 −2가 될 수 없어요.
X Solve 5e²ˣ = 40. :: e를 혼자 남기기 :: e²ˣ = 8 ~ 5로 먼저 나눠요. ;; 2x = ln 8 ~ 양쪽에 ln을 씌워요. ;; x = ½ ln 8 = 1.04 (3 s.f.) ~ 2로 나눠요.
@fb5
S 양파처럼 벗기기 :: (3x + 1)⁵을 미분해 봐요. <b>바깥 껍질</b>은 □⁵, <b>안쪽</b>은 3x + 1이에요. ¶ 바깥을 미분하면 5□⁴. 안은 그대로 둬요. 그다음 안을 미분한 3을 곱해요. 15(3x + 1)⁴. ¶ e^(x²)도 같아요. 바깥 e^(□)은 그대로, 안의 미분 2x를 곱해서 2x e^(x²)이에요. “바깥 먼저, 안은 나중에 곱하기”예요.
T 어느 법칙일까 :: 모양|예 :: 연쇄 (chain)|무엇 안에 무엇|sin(3x), (x² + 1)⁴ ;; 곱 (product)|x가 든 것 × x가 든 것|x sin x ;; 몫 (quotient)|x가 든 것 ÷ x가 든 것|(sin x)/x
K x sin x의 미분은 1 × cos x일까요? :: 아니에요. 하나씩 번갈아 미분해요. sin x + x cos x예요.
X Differentiate y = x²eˣ. :: 곱의 법칙 :: u = x², v = eˣ ~ 두 조각으로 나눠요. ;; u′ = 2x, v′ = eˣ ~ 하나씩 미분해요. ;; dy/dx = 2xeˣ + x²eˣ = xeˣ(x + 2) ~ 번갈아 더하고 묶어요.
@fb6
S 가우스의 짝짓기 :: 1부터 100까지 더해 봐요. 처음과 끝을 짝지으면 1 + 100, 2 + 99, 3 + 98… 모두 <b>101</b>이에요. 짝이 50개니 50 × 101 = 5050. ¶ n까지면 짝의 합이 n + 1이고 짝이 {n/2}개라서 Σr = {n(n + 1)/2}예요. ¶ 공식은 이렇게 그림에서 나와요. n = 4를 넣어 1 + 2 + 3 + 4 = 10이 되는지 확인하세요.
T 기호 읽기 :: 읽는 법|값 :: Σ(r = 1부터 3) r²|1² + 2² + 3²|14 ;; Σ(r = 1부터 3) 5|5를 세 번|15 ;; u₅|다섯째 항|식에 n = 5
K Σ(r = 1부터 4) 2r과 2 × Σ(r = 1부터 4) r은 같을까요? :: 네. 둘 다 20이에요. 모든 항에 곱해진 수는 앞으로 꺼낼 수 있어요.
X Find Σ (2r + 1) from r = 1 to 5. :: 나눠서 더하기 :: 2 × Σr + Σ1 ~ 둘로 나눠요. ;; 2 × 15 + 5 ~ Σr = 5 × 6 ÷ 2 = 15, 1은 다섯 번이에요. ;; 35 ~ 3 + 5 + 7 + 9 + 11로 확인해요.
@cb1
S 부엌에서 찾는 세 가지 :: 소금물은 <b>혼합물</b>이에요. 물을 끓여 날리면 소금이 그대로 남아요. ¶ 소금(NaCl)은 <b>화합물</b>이에요. 아무리 잘게 부숴도 소금이고, 나트륨과 염소로 나누려면 전기 같은 화학 반응이 있어야 해요. ¶ 알루미늄 포일은 <b>원소</b>예요. 한 종류의 원자뿐이라 더 나눌 것이 없어요. ¶ 가리는 질문은 하나예요. “섞기만 했나, 결합했나?”
T 상태가 바뀔 때의 이름 :: 처음 → 나중|에너지 :: melting (녹음)|고체 → 액체|흡수 ;; boiling / evaporation|액체 → 기체|흡수 ;; condensation (응축)|기체 → 액체|내놓음 ;; freezing (얼음)|액체 → 고체|내놓음
K 얼음이 녹는 동안 계속 데우는데 온도가 왜 0 °C에 머물까요? :: 에너지가 입자 사이의 힘을 이기는 데 쓰여요. 다 녹은 다음에야 온도가 올라가요.
X Salt and sand are mixed. Describe how to get dry salt from the mixture. :: 성질의 차이를 쓰기 :: Add water and stir: the salt dissolves but the sand does not. ~ 녹는 것과 안 녹는 것의 차이예요. ;; Filter to remove the sand. ~ 모래는 거름종이에 남아요. ;; Evaporate the water to leave the salt. ~ 물만 날아가요.
@cb2
S 주소처럼 읽는 주기율표 :: 마그네슘(Mg, 12번)을 찾아가요. 전자를 안쪽부터 채우면 2, 8, 2예요. ¶ 껍질이 <b>세 개</b>라 3주기(가로줄), 바깥 전자가 <b>두 개</b>라 2족(세로줄)이에요. 전자 배치가 곧 주소예요. ¶ 같은 족은 바깥 전자 수가 같아서 성질이 닮아요. 리튬, 나트륨, 칼륨이 모두 물과 반응하는 까닭이에요.
T 원자 안의 세 입자 :: 전하|자리와 질량 :: 양성자 (proton)|+1|핵, 질량 1 ;; 중성자 (neutron)|0|핵, 질량 1 ;; 전자 (electron)|−1|껍질, 거의 0
K 원자가 전기를 안 띠는 까닭은? :: 양성자와 전자의 수가 같아서 +와 −가 지워져요.
X An atom has 19 protons and 20 neutrons. Give its mass number, electron arrangement and group. :: 숫자에서 주소까지 :: Mass number = 19 + 20 = 39 ~ 핵에 있는 것만 더해요. ;; Electrons: 2, 8, 8, 1 ~ 전자도 19개예요. ;; One outer electron, so Group 1 ~ 칼륨이에요.
@cb3
S 배부른 껍질이 되고 싶어요 :: 나트륨은 바깥 전자가 1개, 염소는 7개예요. 나트륨이 하나를 주면 안쪽의 꽉 찬 껍질이 드러나고, 염소는 받아서 8개를 채워요. 둘 다 편해져요. ¶ 그 결과 Na⁺와 Cl⁻가 되고, <b>+와 −가 서로 당기는 힘</b>이 이온 결합이에요. ¶ 산소끼리는 둘 다 전자가 모자라요. 줄 사람이 없으니 <b>함께 쓰는</b> 공유 결합을 해요.
T 세 가지 결합 :: 누구끼리|무엇이 붙잡나 :: 이온 (ionic)|금속 + 비금속|+이온과 −이온의 당김 ;; 공유 (covalent)|비금속 + 비금속|함께 쓰는 전자쌍 ;; 금속 (metallic)|금속끼리|+이온과 돌아다니는 전자
K 알루미늄 이온은 왜 Al³⁺일까요? :: 바깥 전자가 3개예요. 3개를 잃으면 양성자가 전자보다 3개 많아서 3+예요.
X Write the formula of magnesium chloride. :: 전하를 0으로 맞추기 :: Mg²⁺ and Cl⁻ ~ 2족과 17족이에요. ;; Two Cl⁻ are needed for each Mg²⁺ ~ +2와 −1 × 2를 더하면 0이에요. ;; MgCl₂ ~ 아래 숫자는 개수예요.
@cb4
S 샌드위치 가게의 반응식 :: 빵 2장 + 햄 1장 → 샌드위치 1개. 빵을 6장 쓰면 햄은 3장, 샌드위치는 3개예요. ¶ 반응식도 똑같아요. 2H₂ + O₂ → 2H₂O는 “수소 분자 2개와 산소 분자 1개가 물 분자 2개를 만든다”예요. ¶ 재료의 종류(작은 숫자)를 바꾸면 다른 음식이 돼요. 그래서 맞출 때는 <b>앞의 큰 숫자만</b> 바꿔요.
T 큰 숫자와 작은 숫자 :: 앞의 큰 숫자|아래 작은 숫자 :: 뜻|분자가 몇 개|분자 안에 원자가 몇 개 ;; 맞출 때|바꿀 수 있음|바꾸면 안 됨 ;; 3H₂O에서|물 분자 3개|H가 2개씩, 그래서 모두 6개
K 반응 앞뒤로 원자의 수가 왜 같아야 할까요? :: 원자는 생기거나 사라지지 않고 자리만 바꿔요. 그래서 질량도 그대로예요.
X Balance: Al + O₂ → Al₂O₃ :: 홀수와 짝수가 부딪힐 때 :: 3O₂ → 2Al₂O₃ ~ 산소를 2와 3의 공배수 6으로 맞춰요. ;; 4Al + 3O₂ → 2Al₂O₃ ~ 오른쪽 Al이 4개라 앞에 4를 써요. ;; Al: 4 = 4, O: 6 = 6 ~ 마지막에 다시 세요.
@cb5
S 쌀알을 무게로 세기 :: 쌀알 만 개를 하나씩 셀 수는 없어요. 대신 한 알의 무게를 알면 <b>전체 무게 ÷ 한 알 무게</b>로 셀 수 있어요. 은행이 동전을 저울로 세는 것과 같아요. ¶ 화학자도 똑같이 해요. 1 mol의 무게가 Mᵣ g이라서 <b>질량 ÷ Mᵣ</b>이 몰수예요. ¶ 물 36 g은 36 ÷ 18 = 2 mol. 물 분자 1.2 × 10²⁴개예요.
T 세모 하나로 외우기 :: 구하는 것|식 :: 몰수 n|g과 Mᵣ을 알 때|n = m ÷ Mᵣ ;; 질량 m|몰수와 Mᵣ을 알 때|m = n × Mᵣ ;; Mᵣ|질량과 몰수를 알 때|Mᵣ = m ÷ n
K 철 56 g과 탄소 12 g 가운데 원자가 더 많은 것은? :: 똑같아요. 둘 다 1 mol이에요. 철 원자가 더 무거울 뿐이에요.
X How many moles of oxygen atoms are in 22 g of CO₂? :: 분자 안의 원자 세기 :: n(CO₂) = 22 ÷ 44 = 0.5 mol ~ Mᵣ = 12 + 16 × 2예요. ;; Each CO₂ has 2 O atoms, so 0.5 × 2 = 1.0 mol ~ 원자의 수만큼 곱해요.
@cb6
S 속이 쓰릴 때 먹는 약 :: 위에는 염산이 있어요. 너무 많으면 속이 쓰려요. 약에 든 탄산 칼슘이나 수산화 마그네슘이 산을 <b>중화</b>해요. ¶ Mg(OH)₂ + 2HCl → MgCl₂ + 2H₂O. 탄산염이 든 약을 먹으면 CO₂가 생겨서 트림이 나와요. ¶ 중화의 알맹이는 언제나 같아요. <b>H⁺ + OH⁻ → H₂O</b>.
T 기체를 가리는 법 :: 하는 일|보이는 것 :: 수소 H₂|불붙인 나무를 댐|퍽 소리 ;; 산소 O₂|꺼져 가는 나무를 넣음|다시 타오름 ;; 이산화 탄소 CO₂|석회수에 통과|뿌옇게 됨 ;; 암모니아 NH₃|젖은 빨간 리트머스|파랗게 됨
K pH 3인 용액은 pH 4보다 얼마나 더 산성일까요? :: 10배예요. pH가 1 줄 때마다 H⁺가 10배 진해져요.
X Write a word equation for the reaction of sulfuric acid with copper(II) oxide. :: 염의 이름 짓기 :: Sulfuric acid gives sulfates. ~ 산이 뒤 이름을 정해요. ;; Copper(II) oxide is a base, so the products are a salt and water. ~ 금속 산화물 + 산이에요. ;; sulfuric acid + copper(II) oxide → copper(II) sulfate + water ~ 수소가 아니라 물이 생겨요.
@bb1
S 도시로 외우는 세포 :: 핵은 <b>시청</b>(설계도를 보관), 리보솜은 <b>공장</b>(단백질을 만듦), 미토콘드리아는 <b>발전소</b>(ATP), 세포막은 <b>검문소</b>(드나드는 것을 고름). ¶ 식물 도시에는 세 가지가 더 있어요. 엽록체는 <b>태양광 발전과 식당</b>, 세포벽은 <b>성벽</b>, 커다란 액포는 <b>물탱크</b>. ¶ 시험에서는 비유 말고 “하는 일”을 영어로 써요. Ribosomes: the site of protein synthesis.
T 크기의 단위 :: 1 mm에서|예 :: mm|1|눈에 보임 ;; µm|1000 µm|동물 세포 약 20 µm ;; nm|1 000 000 nm|세포막 두께 약 7 nm
K 근육 세포에 미토콘드리아가 많은 까닭은? :: 움직이는 데 ATP가 많이 필요해요. 그래서 호흡이 일어나는 곳이 많아요.
X A drawing of a cell is 40 mm wide. The real cell is 20 µm wide. Find the magnification. :: 단위를 먼저 맞추기 :: 40 mm = 40 000 µm ~ mm에 1000을 곱해요. ;; 40 000 ÷ 20 = ×2000 ~ 그림 ÷ 실제예요.
@bb2
S 밥을 오래 씹으면 달아지는 까닭 :: 침 속의 아밀레이스가 녹말(긴 목걸이)을 말토스(짧은 조각)로 잘라요. 말토스는 달아요. ¶ 삼킨 다음에는 위의 산이 아밀레이스를 <b>변성</b>시켜 멈춰요. 대신 위에서는 산을 좋아하는 펩신이 단백질을 잘라요. ¶ 효소마다 맞는 기질과 맞는 pH가 따로 있다는 뜻이에요.
T 음식과 효소 :: 효소|조각 :: 탄수화물 (starch)|amylase, maltase|glucose ;; 단백질 (protein)|protease|amino acids ;; 지방 (lipid)|lipase|fatty acids, glycerol
K 효소는 왜 아주 조금만 있어도 될까요? :: 반응하고 나서 그대로 남아 계속 다시 쓰여요.
X At 20 °C an enzyme works slowly. At 40 °C it works quickly, but at 70 °C it does not work. Explain. :: 세 온도를 따로 설명하기 :: At 20 °C the molecules move slowly, so there are fewer collisions. ~ 느릴 뿐이에요. ;; At 40 °C there are more successful collisions between enzyme and substrate. ~ 빨라져요. ;; At 70 °C the active site changes shape (the enzyme is denatured), so the substrate no longer fits. ~ 모양이 바뀌었어요.
@bb3
S 산소 하나가 지나는 길 :: 공기 → 코 → 기관 → 허파꽈리(alveoli) → <b>피</b> → 심장 왼쪽 → 동맥 → 모세혈관 → 근육 세포 → 미토콘드리아. ¶ 돌아오는 길은 CO₂가 타요. 근육 → 모세혈관 → 정맥 → 심장 오른쪽 → 허파 → 밖. ¶ 피는 한 바퀴에 <b>심장을 두 번</b> 지나요. 허파로 한 번, 온몸으로 한 번이에요.
T 숨쉬기와 호흡 :: 숨쉬기 (breathing)|호흡 (respiration) :: 무엇|공기를 들이쉬고 내쉼|포도당에서 에너지를 꺼냄 ;; 어디서|허파|모든 세포 ;; 잠잘 때|함|함
K 허파꽈리의 벽이 아주 얇은 까닭은? :: 산소가 지나갈 거리가 짧아야 빨리 퍼져요. 수가 많아 넓이가 큰 것도 도움이 돼요.
X Write the word equation for aerobic respiration and say where it happens. :: 들어가는 것과 나오는 것 :: glucose + oxygen → carbon dioxide + water ~ 에너지는 물질이 아니라서 따로 써요. ;; It happens mainly in the mitochondria and releases energy (ATP). ~ 만든다가 아니라 꺼낸다예요.
@bb4
S 혀 말기로 보는 카드 두 장 :: 사람은 유전자마다 카드를 두 장씩 갖고 있어요. 엄마에게서 한 장, 아빠에게서 한 장이에요. ¶ 엄마가 Tt, 아빠가 Tt라면 저마다 <b>한 장만 골라</b> 줘요. TT, Tt, tT, tt가 똑같은 가능성으로 나와요. T가 하나라도 있으면 겉모습이 T 쪽이라서 겉모습은 3 : 1이에요. ¶ 아이가 넷이면 꼭 셋과 하나일까요? 아니에요. 아이마다 새로 뽑는 확률이에요.
T 낱말 네 쌍 :: 뜻|예 :: genotype|카드 두 장|Tt ;; phenotype|겉모습|키가 큼 ;; homozygous|같은 카드 둘|TT, tt ;; heterozygous|다른 카드 둘|Tt
K 부모가 둘 다 건강한데 아이가 열성 유전병에 걸릴 수 있을까요? :: 네. 부모가 둘 다 보인자(Aa)이면 25%의 확률로 aa가 나와요.
X A Tt plant is crossed with a tt plant. Find the ratio of phenotypes. :: 네 칸을 채우기 :: Gametes: T or t, and t only ~ 부모마다 줄 수 있는 카드를 적어요. ;; Offspring: Tt, Tt, tt, tt ~ 네 칸을 채워요. ;; 1 tall : 1 short ~ 겉모습으로 세요.
@bb5
S 창가의 화분으로 보는 하루 :: 밝은 낮에는 광합성이 호흡보다 빨라서 산소가 <b>나오고</b>, 밤에는 호흡만 해서 산소를 <b>써요</b>. ¶ 해 뜰 때쯤 두 빠르기가 같아지는 순간이 있어요. 드나드는 기체가 없어 보여요. 보상점(compensation point)이라고 해요. ¶ 식물의 무게가 느는 것은 흙을 먹어서가 아니라 <b>공기 속의 CO₂</b>와 물로 당을 만들기 때문이에요.
T 광합성과 호흡 :: 광합성|호흡 :: 들어가는 것|CO₂, 물, 빛|포도당, 산소 ;; 나오는 것|포도당, 산소|CO₂, 물, ATP ;; 언제|빛이 있을 때|언제나 ;; 어디서|엽록체|미토콘드리아
K 먹이사슬이 보통 네다섯 단계에서 끝나는 까닭은? :: 단계마다 에너지의 90%쯤이 움직임, 열, 배설로 빠져나가 남는 것이 거의 없어요.
X In a pond: algae → shrimp → fish → heron. Predict what happens to the algae if the fish are removed. :: 두 걸음으로 생각하기 :: Shrimp are eaten less, so their number rises. ~ 먼저 바로 아래를 봐요. ;; More shrimp eat more algae, so the algae fall. ~ 그다음 한 칸 더 내려가요.
@bb6
S 콩나물 실험을 처음부터 끝까지 :: 질문: 물의 양이 콩나물의 길이에 영향을 줄까? ¶ <b>바꾸는 것</b>(독립) 물 10, 20, 30, 40, 50 cm³. <b>재는 것</b>(종속) 5일 뒤 길이(mm). <b>똑같이 두는 것</b>(통제) 온도, 빛, 씨앗의 종류, 흙의 양. ¶ 물의 양마다 <b>세 번 이상</b> 하고 평균을 내요. 물을 안 준 것도 하나 둬요(control). 그래야 물 때문에 자랐다고 말할 수 있어요.
T 비슷한 낱말 :: 뜻|높이는 법 :: Accurate (정확)|참값에 가까움|기구를 맞추고 더 좋은 것을 씀 ;; Repeatable (되풀이됨)|다시 해도 비슷함|방법을 똑같이 지킴 ;; Valid (타당)|알고 싶은 것만 쟀음|다른 조건을 묶어 둠
K “물을 많이 줄수록 잘 자란다”는 결론에서 조심할 것은? :: 잰 범위 안에서만 말할 수 있어요. 100 cm³를 주면 썩을 수도 있어요.
X Results (mm): 24, 26, 25. Calculate the mean and state whether the data are repeatable. :: 평균과 퍼진 정도 :: (24 + 26 + 25) ÷ 3 = 25 mm ~ 평균이에요. ;; The range is only 2 mm, so the results are repeatable. ~ 값이 서로 가까운지를 근거로 써요.
@zb1
S 카페 하나로 보는 네 가지 자원 :: 카페를 열려면 <b>땅</b>(가게 자리), <b>사람</b>(바리스타), <b>자본</b>(커피 기계), <b>기업가</b>(위험을 안고 시작한 사람)가 필요해요. ¶ 원두 £0.50과 우유 £0.30이 £3.50짜리 라테가 돼요. 늘어난 £2.70이 부가가치예요. ¶ 이 £2.70에서 월급과 임대료를 내고 남는 것이 이익이에요. 그래서 부가가치와 이익은 달라요.
T 세 가지 산업 :: 하는 일|예 :: Primary|자연에서 얻음|농사, 광산 ;; Secondary|만듦|공장, 건설 ;; Tertiary|서비스|은행, 학교, 가게
K 같은 커피를 더 비싸게 팔 수 있는 방법 두 가지는? :: 편한 자리와 음악 같은 경험, 이름값(브랜드)이에요. 재료값을 안 올려도 부가가치가 커져요.
X A shop buys a plain T-shirt for £4, prints a design (cost £1) and sells it for £15. Find the value added. :: 사 온 것만 빼기 :: Bought-in costs = £4 + £1 = £5 ~ 밖에서 사 온 것을 더해요 (인쇄도 밖에 맡겼을 때). ;; Value added = £15 − £5 = £10 ~ 이익은 여기서 월급과 임대료를 더 빼요.
@zb2
S 빚이 £50,000인 두 가게 :: 미아는 혼자 하는 가게(sole trader), 노아는 유한회사(Ltd)예요. 둘 다 망했고 빚이 £50,000, 가게에 남은 것은 £10,000이에요. ¶ 미아는 나머지 £40,000을 <b>자기 집이나 저금</b>으로 갚아야 해요. 노아는 <b>회사에 넣은 돈만</b> 잃고 집은 안전해요. ¶ 노아의 회사는 법에서 <b>따로 선 사람</b>처럼 보기 때문이에요(separate legal identity).
T 네 가지 모양 :: 주인|돈을 모으는 법 :: Sole trader|한 사람|자기 돈, 대출 ;; Partnership|둘 이상|함께 넣음 ;; Ltd|주주 (가족, 친구)|초대한 사람에게 주식 ;; plc|주주 (누구나)|증권거래소에서 주식
K 혼자 하는 가게의 가장 큰 좋은 점은? :: 시작이 쉽고, 모든 결정을 내가 하고, 이익도 모두 내 것이에요.
X Explain one reason why a bank may prefer to lend to a limited company. :: 까닭을 한 걸음 더 :: A company must publish its accounts. ~ 사실을 먼저 써요. ;; So the bank can check its profit and debts, which makes the risk easier to judge. ~ 그래서 어떻게 되는지 써요.
@zb3
S 떡볶이 가게의 손님 나누기 :: 학교 앞 떡볶이 가게에 오는 사람을 나눠 봐요. <b>나이</b>: 고등학생, 직장인. <b>때</b>: 점심, 밤. <b>까닭</b>: 싸서, 매워서, 친구와 놀려고. ¶ 고등학생을 고르면 4P가 따라와요. 양 많은 세트(Product), £4(Price), 학교 앞(Place), 친구를 데려오면 음료 공짜(Promotion). ¶ 직장인을 골랐다면 네 가지가 모두 달라졌을 거예요.
T 시장의 크기, 점유율, 성장 :: 식|예 :: 시장의 크기|모든 회사의 매출 합|£20m ;; 점유율|우리 ÷ 시장 × 100|£3m이면 15% ;; 성장률|늘어난 것 ÷ 처음 × 100|£20m → £22m이면 10%
K 설문에서 “우리 가게가 좋죠?”라고 물으면 무엇이 문제일까요? :: 대답을 끌고 가요(leading question). “우리 가게를 1–5점으로 매기면?”처럼 물어요.
X A café’s sales are £120,000 in a local market of £800,000. Next year the market grows by 10% and the café keeps the same share. Find its new sales. :: 점유율을 지키면 :: Share = 120 ÷ 800 = 15% ~ 먼저 몫을 구해요. ;; New market = £880,000 ~ 10% 늘려요. ;; 15% × £880,000 = £132,000 ~ 점유율이 같으면 매출도 10% 늘어요.
@zb4
S 잘 팔리는데 망하는 가게 :: 어떤 가게가 큰 회사에 도시락 £5,000어치를 팔고 두 달 뒤에 돈을 받기로 했어요. 재료값 £3,000은 이번 달에 내야 해요. ¶ 장부의 이익은 £2,000이에요. 그런데 통장에는 £1,000뿐이라 재료값을 못 내요. ¶ 그래서 “이익은 의견, 현금은 사실”이라는 말이 있어요. 받을 돈을 빨리 받거나, 낼 돈을 늦추거나, 잠깐 빌려서 버텨요.
T 네 줄로 외우는 식 :: 식|80잔, 값 £3, 잔당 £1, 고정비 £90이면 :: 매출|값 × 개수|£240 ;; 총비용|고정비 + 변동비 × 개수|£170 ;; 이익|매출 − 총비용|£70 ;; 손익분기점|고정비 ÷ (값 − 변동비)|45잔
K 값을 £3에서 £2로 내리면 손익분기점은 어떻게 될까요? :: 하나에 남는 돈이 £2에서 £1로 줄어 90잔이 돼요. 두 배를 팔아야 본전이에요.
X Opening balance £500, cash in £2,000, cash out £2,700. Find the closing balance and comment. :: 현금흐름 한 줄 :: Net cash flow = 2,000 − 2,700 = −£700 ~ 들어온 것에서 나간 것을 빼요. ;; Closing balance = 500 − 700 = −£200 ~ 처음 있던 돈에 더해요. ;; The business needs an overdraft or must delay a payment. ~ 숫자가 뜻하는 일을 한 줄 써요.
@zb5
S 직원 다섯에서 쉰 명으로 :: 다섯 명일 때는 사장이 모두에게 직접 말해요. 쉰 명이 되면 그럴 수 없어요. 팀장 다섯을 두고 팀장마다 아홉 명을 맡겨요. ¶ 이제 <b>층</b>이 생겼어요. 소식이 한 번 더 거쳐 가서 느려지고 달라질 수 있어요. 대신 사장은 큰일을 생각할 시간이 생겨요. ¶ 팀장에게 결정을 맡기면(delegation) 빨라지고 팀장도 신나요. 그래도 마지막 책임은 사장에게 있어요.
T 돈으로, 돈 말고 :: 돈으로 (financial)|돈 말고 (non-financial) :: 예|월급, 보너스, 수수료|칭찬, 승진, 맡기기, 훈련 ;; 좋은 점|바로 효과가 보임|오래감 ;; 약한 점|익숙해지면 효과가 줄어듦|시간과 관심이 필요
K 직원이 자주 그만두면 회사에 어떤 비용이 들까요? :: 새로 뽑고 가르치는 돈, 그동안 못 만든 물건, 남은 사람의 피로예요.
X A company has a managing director, 4 managers, and 5 workers under each manager. Find the number of employees and the number of levels. :: 그림으로 세기 :: 1 + 4 + 4 × 5 = 25 people ~ 층마다 곱해요. ;; 3 levels ~ 사장, 관리자, 직원이에요.
@zb6
S 한 문장을 좋은 답으로 키우기 :: 처음: “광고를 하면 좋다.” ¶ 까닭을 더해요: “광고를 하면 <b>가게를 아는 사람이 늘어서</b> 손님이 늘어요.” ¶ 사례를 넣어요: “미아의 카페는 <b>대학 옆인데 평일에 한산</b>하니, 학생에게 SNS 광고를 하면 평일 손님이 늘어요.” ¶ 끝을 봐요: “…그러면 <b>이미 내고 있는 임대료</b>를 더 많은 잔으로 나눠서 한 잔의 비용이 줄어요.” 네 걸음이면 점수가 네 번 올라요.
T 점수에 맞는 길이 :: 쓸 것|시간 (1점에 1분쯤) :: 1–2점|뜻 한 줄, 예 하나|1–2분 ;; 3–4점|까닭 하나를 끝까지|3–4분 ;; 9점 넘음|양쪽과 결론|10분 넘게
K “It depends on …” 뒤에 무엇을 쓰면 좋을까요? :: 그 회사의 상황이에요. 돈이 얼마나 있는지, 경쟁 가게가 몇 곳인지, 얼마나 급한지 같은 것이요.
X Should Mia lower her prices? Write one sentence for, one against and a judgement. :: 세 문장으로 평가하기 :: Lower prices may attract students, who have little money. ~ 좋은 쪽을 사례에 맞춰요. ;; However, each coffee then earns less, so Mia must sell many more cups. ~ 나쁜 쪽도 같은 길이로 써요. ;; Overall, a weekday-only discount is better because it targets the quiet days. ~ 까닭이 있는 결론이에요.
`;
/* 글을 읽어 단원에 붙인다. app.js가 옛 꼴의 단원을 고친 다음에 한 번 부른다 */
var addLes55 = function (LESSONS, CORE) {
  var fx = function (s) { return s.replace(/\{([^{}\/]+)\/([^{}]+)\}/g, '<span class="fr"><i>$1</i><i>$2</i></span>').replace(/\^\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g, '<sup>$1</sup>').replace(/ < /g, ' &lt; ').trim(); };
  var cells = function (s) { return s.replace(/\\\|/g, '\u0001').split('|').map(function (x) { return fx(x.replace(/\u0001/g, '|')); }); }, bar = function (s) { return fx(s.replace(/\\\|/g, '|')); };
  var L = null, C = null, id = '', out = { units: 0, t: 0, s: 0, k: 0, x: 0, m: 0, bad: [] };
  (MORE55 + BASE55).split('\n').forEach(function (line) {
    line = line.trim(); if (!line) return;
    if (line[0] === '@') { id = line.slice(1); L = LESSONS[id]; C = CORE[id] = CORE[id] || ['']; if (!L || !L.secs) { out.bad.push(id); L = null; } else out.units++; return; }
    if (!L) return;
    var k = line[0], p = line.slice(2).split(' :: ');
    if (k === 'T' && p.length === 3) {
      var h = cells(p[1]), rows = p[2].split(' ;; ').map(cells); if (rows.some(function (r) { return r.length !== h.length + 1; })) { if (!rows.every(function (r) { return r.length === h.length; })) { out.bad.push(id + ' T ' + p[0]); return; } h = [''].concat(h.slice(1)); }
      else h = [''].concat(h);
      L.secs.push([bar(p[0]), ['<table class="tt pr55"><thead><tr>' + h.map(function (x) { return x ? '<th scope="col">' + x + '</th>' : '<td></td>'; }).join('') + '</tr></thead><tbody>' + rows.map(function (r) { return '<tr><th scope="row">' + r[0] + '</th>' + r.slice(1).map(function (x) { return '<td>' + x + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>']]); out.t++;
    } else if (k === 'S' && p.length === 2) { L.secs.push([bar(p[0]), p[1].split(' ¶ ').map(bar)]); out.s++; }
    else if (k === 'K' && p.length === 2) { C.push([L.secs.length - 1, bar(p[0]), bar(p[1])]); out.k++; }
    else if (k === 'X' && p.length === 3) { (L.ex = L.ex || []).push([bar(p[0]), bar(p[1]), p[2].split(' ;; ').map(function (r) { return r.split(' ~ ').map(bar); })]); out.x++; }
    else if (k === 'M' && p.length === 1) { (L.miss = L.miss || []).push(bar(p[0])); out.m++; }
    else out.bad.push(id + ' ' + line.slice(0, 50));
  });
  return out;
};

;
/* IEN_SAFE56_V1: 영어 첫걸음 18단계의 새 문제와 단계별 설명. engextra.js의 basic18이 부른다.
   단계 이름(id)과 진도 기록은 engextra.js에 있고 여기서는 문제만 만든다. 소리로 나오는 글(audio)은 모두 녹음이 있어야 한다.
   문장을 더하면 tools/sound/win/first.py로 녹음한다. */
window.FIRST56 = (() => {
  // 단계마다: [먼저 볼 것 세 가지], [예 [영어, 한국어]], 자주 틀리는 것
  const guide = {
    abc: [['글자는 26개이고 저마다 대문자와 소문자가 있어.','a, e, i, o, u 다섯 개가 모음, 나머지는 자음이야.','문장의 첫 글자, 사람 이름, 나라 이름은 대문자로 시작해.'],[['A a · B b · C c','모양이 비슷한 짝도 있고 아주 다른 짝도 있어'],['D d · G g · Q q · R r','모양이 많이 달라서 따로 외워야 하는 짝']],'b와 d, p와 q를 바꿔 쓰기 쉬워. b는 배가 오른쪽, d는 배가 왼쪽이야.'],
    ph1: [['자음 사이에 모음이 하나면 짧게 읽어.','모음 하나만 바꿔도 다른 단어가 돼.','끝소리가 같은 단어끼리 묶어서 읽으면 빨리 늘어.'],[['cat · hat · bat','끝이 -at로 같아'],['pin · pen · pan','가운데 모음만 달라']],'big을 ‘비그’처럼 끝에 ‘으’를 붙여 읽지 마. g에서 딱 멈춰.'],
    ph2: [['l은 혀끝을 윗잇몸에 대고, r은 혀를 어디에도 안 대.','f와 v는 윗니를 아랫입술에, p와 b는 두 입술을 붙여.','th는 혀끝을 이 사이에 살짝 내밀어.'],[['light · right','l과 r'],['fan · pan','f와 p'],['vest · best','v와 b']],'한글로 적으면 똑같아 보여. 꼭 소리로 구별해.'],
    ph3: [['sh는 ‘쉬’, ch는 ‘치’에 가까워.','ck는 글자가 둘이지만 소리는 k 하나야.','ng는 받침 ‘ㅇ’ 소리야.'],[['ship · chip · whip','첫소리 두 글자'],['back · bang · bath','끝소리 두 글자']],'th를 s나 d로 읽기 쉬워. think는 sink가 아니야.'],
    ph4: [['단어 끝의 e는 소리가 안 나고 앞 모음을 길게 만들어.','ee, ea, oa, ai, oo는 모음 둘이 한 소리야.','짧은 모음과 긴 모음은 길이만이 아니라 소리도 달라.'],[['kit → kite','끝에 e가 붙어 길어져'],['ship · sheep','짧은 i와 긴 ee']],'kite의 e를 읽어서 ‘카이트에’라고 하지 마.'],
    word: [['뜻만 보지 말고 짧은 문장과 함께 외워.','한 번에 많이보다 날마다 조금씩이 오래가.','맞힌 단어도 며칠 뒤에 다시 만나야 남아.'],[['The soup is hot.','hot = 뜨거운'],['I need a ticket.','ticket = 표']],'우리말 외래어와 소리가 달라. bag은 ‘백’보다 ‘배그’에 가까워.'],
    dict: [['먼저 끝까지 듣고, 아는 단어부터 써.','마지막 소리(s, d, t)를 놓치기 쉬워.','모르겠으면 여러 번 들어도 돼.'],[['She likes coffee.','like 뒤의 s까지 써'],['I have two bags.','bag 뒤의 s까지 써']],'들리는 대로 한글로 먼저 적지 마. 바로 영어로 써.'],
    be: [['I am / you, we, they are / he, she, it is.','아니라고 할 때는 바로 뒤에 not.','물을 때는 be동사를 맨 앞으로.'],[['She is tired.','그녀는 피곤해.'],['She is not tired.','그녀는 안 피곤해.'],['Is she tired?','그녀는 피곤해?']],'형용사 앞에 be동사를 빼먹기 쉬워. “She tired”가 아니라 “She is tired”야.'],
    now: [['늘 하는 일, 버릇, 사실은 현재형이야.','he, she, it과 한 사람의 이름 뒤에는 동사에 s나 es.','아닐 때는 do not / does not + 원래 모양, 물을 때는 Do / Does가 맨 앞.'],[['He plays tennis.','그는 테니스를 쳐.'],['He does not play tennis.','does 뒤에는 s를 안 붙여.'],['Does he play tennis?','그는 테니스를 쳐?']],'does와 s를 둘 다 쓰기 쉬워. “Does he plays”는 틀려.'],
    noun: [['셀 수 있는 것 하나 앞에는 a나 an.','둘부터는 복수형. 대부분 s를 붙여.','water, money처럼 셀 수 없는 것에는 a도 s도 안 붙여.'],[['a book · an apple','모음 소리 앞에는 an'],['two boxes · three cities','x는 es, 자음+y는 ies'],['a man → men','모양이 바뀌는 것도 있어']],'글자가 아니라 소리로 골라. an hour, a university가 맞아.'],
    past: [['지난 일은 동사를 과거형으로.','대부분 ed를 붙이고, 자주 쓰는 동사는 모양이 바뀌어.','did가 나오면 동사는 원래 모양으로 돌아가.'],[['I went home.','go → went'],['I did not go home.','did 뒤에는 go'],['She was late.','is → was, are → were']],'“I didn’t went”가 아니라 “I didn’t go”야. 과거 표시는 한 번만.'],
    prep: [['시간: at 시각, on 요일과 날짜, in 달·계절·해.','장소: at 한 점, on 표면, in 안.','동사와 짝이 되는 것은 통째로 외워.'],[['at nine on Monday in May','작은 것에서 큰 것으로'],['listen to music','listen은 늘 to와 함께']],'우리말 ‘에’를 모두 in으로 바꾸기 쉬워. 월요일에 = on Monday.'],
    sent: [['영어는 누가 → 한다 → 무엇을 순서야.','꾸미는 말(형용사)은 명사 앞에.','장소와 시간은 보통 맨 뒤에.'],[['I eat breakfast at home.','나는 / 먹어 / 아침을 / 집에서'],['She has a red hat.','red가 hat 앞에']],'우리말 순서대로 “I breakfast eat”이라고 쓰기 쉬워.'],
    join: [['because 뒤에는 이유, so 뒤에는 결과.','but과 although는 반대되는 두 내용을 이어.','if는 조건, when은 때.'],[['I was late because the bus was slow.','왜? 버스가 느려서'],['The bus was slow, so I was late.','그래서? 늦었어']],'although와 but을 한 문장에 같이 쓰지 마. 하나면 돼.'],
    read: [['질문을 먼저 읽고 찾을 것을 정해.','이름, 숫자, 요일에 눈을 둬.','답이 있는 문장을 손가락으로 짚어.'],[['What time …?','시각을 찾아'],['Where …?','장소를 찾아'],['Who …?','사람을 찾아']],'본문에 나온 숫자라고 다 답은 아니야. 질문의 요일이나 이름과 짝이 맞아야 해.'],
    para: [['첫 문장이 글의 주제를 말할 때가 많아.','because 뒤는 이유, however 뒤는 중요한 반전이야.','제목 문제는 한 문장이 아니라 글 전체에 맞는 것을 골라.'],[['For this reason, …','앞에서 까닭을 찾아'],['However, …','뒤에서 답을 찾아']],'본문의 단어가 그대로 나온 보기가 함정일 때가 많아.'],
    order: [['First, Then, Finally 같은 순서 말을 찾아.','he, it, this, these는 앞에 나온 것을 가리켜.','however와 as a result는 첫 문장이 될 수 없어.'],[['a dog … → The dog …','처음에는 a, 다음에는 the'],['Mina … → She …','이름이 먼저, 대신하는 말이 다음']],'뜻만 보고 고르지 말고 이어 주는 말로 확인해.'],
    acad: [['말할 때 쓰는 표현(kids, a lot of, gonna)을 피해.','may, suggest, appear로 조심스럽게 말해.','함께 변한다고 원인이라고 말하지 마.'],[['Children learn quickly.','Kids learn super fast. 보다 학술적이야'],['The data suggest that …','prove보다 안전해']],'I think를 반복하지 마. 근거를 주어로 써. The results show …']
  };
  const fam = {at:['cat','hat','bat','mat','rat','fat'],an:['man','pan','fan','can','van'],en:['pen','ten','hen','then'],et:['net','pet','wet','jet'],ig:['big','pig','dig','wig'],in:['pin','win','bin','thin'],ip:['lip','ship','trip','skip'],og:['dog','log','fog'],op:['top','shop','stop','hop'],ot:['hot','pot','not','lot'],ug:['bug','mug','rug','hug'],un:['sun','run','fun','gun'],ad:['bad','sad','mad','dad'],ed:['bed','red'],ill:['hill','bill','kill','fill'],ell:['bell','sell','tell','well']};
  const famL = {ake:['cake','lake','make','take','bake'],ame:['name','game','same','frame'],ate:['late','gate','date','plate'],ike:['bike','like','hike','strike'],ine:['nine','fine','line','wine'],ight:['night','light','right','fight'],eep:['sleep','keep','deep','sheep'],eet:['meet','street','sweet'],oat:['boat','coat','goat'],ain:['rain','train','pain','brain'],oon:['moon','soon','spoon'],ool:['school','pool','cool','tool'],ay:['day','play','say','way'],ow:['snow','slow','grow','show']};
  const first = {l:['lake','lip','lock','leaf','lamp'],r:['rain','red','road','ring','rice'],f:['fish','foot','five','face','farm'],p:['pig','pen','park','pool','paper'],v:['van','very','voice','visit'],b:['bed','bus','ball','box','bird'],th:['think','three','thin','thank','thick'],s:['sun','sea','soap','sing','seven'],sh:['ship','shop','sheep','shoe','shirt'],ch:['chair','cheese','chicken','child','church'],w:['water','week','window','wind'],z:['zoo','zero','zebra']};
  const endS = {sh:['fish','wash','dish','brush','finish'],ch:['lunch','beach','teach','watch','march'],ng:['song','ring','king','long','morning'],ck:['black','clock','duck','back','sock'],th:['bath','month','mouth','teeth','path']};
  const S8 = [['I','am','do','나는',''],['You','are','do','너는',''],['She','is','does','그녀는','s'],['He','is','does','그는','s'],['We','are','do','우리는',''],['They','are','do','그들은',''],['Mina','is','does','미나는','s'],['My brother','is','does','내 형은','s'],['Ben and Sara','are','do','벤과 사라는',''],['The students','are','do','그 학생들은','']];
  const low = s => /^(I|Mina|Ben)\b/.test(s) ? s : s[0].toLowerCase()+s.slice(1), cap = s => s[0].toUpperCase()+s.slice(1);
  const be = [['hungry','배고파'],['at home','집에 있어'],['late','늦었어'],['angry','화났어'],['in the library','도서관에 있어'],['from Korea','한국에서 왔어'],['busy today','오늘 바빠']];
  const verbs = [['watch','watches','TV at night','밤에 TV를 보다'],['study','studies','English','영어를 공부하다'],['go','goes','to bed early','일찍 자다'],['cook','cooks','dinner','저녁을 요리하다'],['live','lives','near the school','학교 근처에 살다'],['work','works','on Sundays','일요일마다 일하다'],['have','has','lunch at noon','정오에 점심을 먹다'],['wash','washes','the dishes','설거지하다']];
  // [빈칸 문장, 정답, [오답 둘], 뜻, 까닭]
  const noun = [
    ['She is eating ___ orange.','an',['a','two'],'그녀는 오렌지를 하나 먹고 있어.','orange는 모음 소리로 시작해.'],['He wants to be ___ engineer.','an',['a','the'],'그는 기술자가 되고 싶어 해.','직업 하나를 말할 때는 a나 an이야. engineer는 모음 소리라서 an.'],['I have ___ idea.','an',['a','two'],'나한테 생각이 하나 있어.','idea는 모음 소리로 시작해.'],['This is ___ useful book.','a',['an','two'],'이것은 쓸모 있는 책이야.','useful은 ‘유’ 소리로 시작해서 a야.'],['We waited for ___ hour and a half.','an',['a','the'],'우리는 한 시간 반을 기다렸어.','hour의 h는 소리가 안 나.'],
    ['There are seven ___ in a week.','days',['day','daies'],'일주일에는 7일이 있어.','모음+y는 그냥 s를 붙여.'],['The ___ are in the kitchen.','knives',['knifes','knife'],'칼들이 부엌에 있어.','fe로 끝나면 ves로 바뀌는 단어가 있어.'],['I brush my ___ every morning.','teeth',['tooth','tooths'],'나는 아침마다 이를 닦아.','tooth의 복수는 teeth야.'],['Two ___ are waiting outside.','men',['man','mans'],'남자 두 명이 밖에서 기다려.','man의 복수는 men이야.'],['He has three ___.','watches',['watch','watchs'],'그는 손목시계가 세 개 있어.','ch로 끝나면 es를 붙여.'],['We picked some ___.','tomatoes',['tomato','tomatos'],'우리는 토마토를 좀 땄어.','tomato는 es를 붙여.'],['These ___ are very old.','buildings',['building','buildinges'],'이 건물들은 아주 오래됐어.','these 뒤에는 복수가 와.'],
    ['Can I have some ___?','information',['informations','an information'],'정보를 좀 받을 수 있을까?','information은 셀 수 없어서 s를 안 붙여.'],['She gave me some good ___.','advice',['advices','an advice'],'그녀는 나에게 좋은 조언을 해 줬어.','advice도 셀 수 없어.'],['We do not have much ___.','time',['times','hours'],'우리는 시간이 많지 않아.','much 뒤에는 셀 수 없는 것이 와.'],['There are only a few ___ left.','seats',['seat','water'],'자리가 몇 개만 남았어.','a few 뒤에는 셀 수 있는 것의 복수가 와.'],['I need a little ___.','help',['helps','books'],'나는 도움이 조금 필요해.','a little 뒤에는 셀 수 없는 것이 와.'],
    ['I saw a dog. ___ dog was white.','The',['A','An'],'나는 개를 봤어. 그 개는 하얬어.','두 번째로 말하니까 the야.'],['Please close ___ door.','the',['a','an'],'문을 닫아 줘.','둘 다 어느 문인지 아니까 the야.'],['She plays ___ piano.','the',['a','an'],'그녀는 피아노를 쳐.','악기 앞에는 보통 the를 써.'],['___ are good for you.','Vegetables',['Vegetable','A vegetables'],'채소는 몸에 좋아.','모든 채소를 말할 때는 복수만 써.'],['This is my ___ car.',"father's",['father','fathers is'],'이것은 우리 아버지의 차야.','누구의 것인지는 ’s로 말해.']];
  const prep = [
    ['We have a holiday ___ December.','in',['on','at'],'우리는 12월에 휴일이 있어.','달 앞에는 in이야.'],['The shop closes ___ midnight.','at',['in','on'],'그 가게는 자정에 닫아.','시각과 noon, midnight 앞에는 at이야.'],['She was born ___ the third of June.','on',['in','at'],'그녀는 6월 3일에 태어났어.','날짜 앞에는 on이야.'],['It is very cold here ___ winter.','in',['on','at'],'여기는 겨울에 아주 추워.','계절 앞에는 in이야.'],['I usually relax ___ the weekend.','at',['in','by'],'나는 보통 주말에 쉬어.','영국식으로 at the weekend라고 해.'],['We have lived here ___ 2020.','since',['for','in'],'우리는 2020년부터 여기 살고 있어.','시작한 때는 since야.'],['She has studied English ___ five years.','for',['since','in'],'그녀는 5년 동안 영어를 공부했어.','기간은 for야.'],['Please finish it ___ Friday.','by',['until','in'],'금요일까지 끝내 줘.','그때까지 끝내면 되는 것은 by야.'],
    ['There is a picture ___ the wall.','on',['in','at'],'벽에 그림이 있어.','표면에 붙어 있으면 on이야.'],['Turn left ___ the traffic lights.','at',['on','in'],'신호등에서 왼쪽으로 돌아.','길 위의 한 점은 at이야.'],['My house is ___ the school.','opposite',['between','into'],'우리 집은 학교 맞은편이야.','마주 보면 opposite이야.'],['He put the letter ___ the envelope.','into',['onto','at'],'그는 편지를 봉투 안에 넣었어.','안으로 들어가는 움직임은 into야.'],['We walked ___ the river.','along',['between','into'],'우리는 강을 따라 걸었어.','길게 따라가면 along이야.'],['The cinema is next ___ the bank.','to',['of','at'],'그 영화관은 은행 옆에 있어.','next to로 외워.'],
    ['I am waiting ___ the bus.','for',['to','at'],'나는 버스를 기다리고 있어.','wait for로 외워.'],['She is good ___ maths.','at',['in','on'],'그녀는 수학을 잘해.','good at으로 외워.'],['He is interested ___ history.','in',['on','at'],'그는 역사에 관심이 있어.','interested in으로 외워.'],['Look ___ the board, please.','at',['to','on'],'칠판을 봐 줘.','look at으로 외워.'],['We listened ___ the teacher.','to',['at','for'],'우리는 선생님 말씀을 들었어.','listen to로 외워.'],['It depends ___ the weather.','on',['of','in'],'그것은 날씨에 달려 있어.','depend on으로 외워. 에세이에서도 자주 써.'],['This essay is ___ climate change.','about',['to','by'],'이 에세이는 기후 변화에 대한 것이야.','주제는 about이야.'],['The book was written ___ a doctor.','by',['from','with'],'그 책은 의사가 썼어.','누가 했는지는 by야.']];
  const join = [
    ['Take a map ___ you do not get lost.','so that',['because','but'],'길을 잃지 않게 지도를 가져가.','목적은 so that이야.'],['___ it was late, the shop was still open.','Although',['Because','So'],'늦었는데도 그 가게는 아직 열려 있었어.','기대와 반대면 although야.'],['I will call you ___ I arrive.','when',['but','although'],'도착하면 전화할게.','그때를 말하면 when이야.'],['She cannot drive, ___ she takes the bus.','so',['because','although'],'그녀는 운전을 못 해서 버스를 타.','앞이 까닭, 뒤가 결과라서 so야.'],['You cannot enter ___ you have a ticket.','unless',['because','so'],'표가 없으면 들어갈 수 없어.','unless는 ‘~하지 않으면’이야.'],['He read a book ___ he was waiting.','while',['so','unless'],'그는 기다리는 동안 책을 읽었어.','같은 때 일어나는 일은 while이야.'],['Do you want tea ___ coffee?','or',['so','but'],'차 마실래, 아니면 커피 마실래?','고를 때는 or야.'],['I like the city, ___ my sister likes the country.','but',['so','because'],'나는 도시가 좋은데 언니는 시골을 좋아해.','둘이 서로 달라서 but이야.'],['She washed her hands ___ she cooked lunch.','before',['although','so that'],'그녀는 점심을 만들기 전에 손을 씻었어.','먼저 한 일이 앞에 있으니 before야.'],['We went home ___ the film finished.','after',['before','unless'],'영화가 끝난 다음 우리는 집에 갔어.','먼저 끝난 일이 after 뒤에 와.'],
    ['Many people cycle to work. ___, the air is cleaner.','As a result',['However','For example'],'많은 사람이 자전거로 출근해. 그 결과 공기가 더 깨끗해.','뒤가 결과면 as a result야.'],['The phone is cheap. ___, its battery is weak.','However',['Therefore','For example'],'그 전화기는 싸. 하지만 배터리가 약해.','반대되는 내용이면 however야.'],['Some fruits are red. ___, apples and cherries are red.','For example',['However','Therefore'],'어떤 과일은 빨개. 예를 들어 사과와 체리가 그래.','예를 들 때는 for example이야.'],['The room is small. ___, it is very dark.','In addition',['However','For example'],'그 방은 작아. 게다가 아주 어두워.','같은 쪽 내용을 더하면 in addition이야.'],['Prices rose quickly. ___, people bought less.','Therefore',['However','For example'],'값이 빨리 올랐어. 그래서 사람들은 덜 샀어.','까닭 다음 결과는 therefore야.'],['___ of the rain, the match was cancelled.','Because',['Although','So'],'비 때문에 경기가 취소됐어.','because of 뒤에는 문장이 아니라 명사가 와.']];
  const order = [
    ['A new bakery opened on my street.','It sells fresh bread every morning.','Now the whole street smells wonderful.'],['Sara found a small cat in the garden.','It was wet and very hungry.','She gave it some milk and a warm towel.'],['First, wash the vegetables.','Next, cut them into small pieces.','Finally, cook them for ten minutes.'],['Our town did not have a library.','For this reason, students had to travel to the city.','Last month, a library finally opened here.'],['Leo wanted to buy a bike.','He saved some money every week.','After a year, he had enough to buy one.'],
    ['Many teenagers do not sleep enough.','As a result, they feel tired at school.','Some schools now start later to help them.'],['Trees give us shade and clean air.','However, many trees are cut down each year.','We should plant new ones to replace them.'],['Scientists asked fifty people to keep a diary.','These people wrote down what they ate each day.','The diaries showed that most of them ate little fruit.'],['Email is fast and free.','On the other hand, it can be easy to misunderstand.','For important news, a phone call may be better.'],['The bridge was old and unsafe.','Therefore, the council closed it in May.','A new one will open next year.'],
    ['In the past, people wrote letters by hand.','Today, most messages are sent by phone.','This change has made communication much faster.'],['The company raised its prices in January.','Customers then started to buy from other shops.','By June, its sales had fallen by a third.'],['Water covers most of the Earth.','However, only a small part of it is fresh.','That is why we need to use it carefully.'],['Mina had never spoken in public before.','At first, her hands were shaking.','By the end, she was enjoying herself.'],['Some people learn best by reading.','Others need to hear or do things.','Good teachers therefore use more than one method.']];
  const acad = [
    ['에세이에 가장 알맞은 문장은?','Children need enough sleep to learn well.',['Kids need tons of sleep to do OK.','Sleep is awesome for kids!'],'kids, tons of, awesome은 말할 때 쓰는 표현이야.'],['에세이에 가장 알맞은 문장은?','This essay discusses two causes of inflation.',["I'm gonna talk about inflation.",'Let me tell you about inflation!'],'무엇을 다룰지 차분하게 밝히는 문장이 좋아.'],['에세이에 가장 알맞은 문장은?','There are several reasons for this change.',['There are loads of reasons for this.','Reasons? So many!'],'loads of 대신 several이나 many를 써.'],['에세이에 가장 알맞은 문장은?','The data suggest that prices will fall.',['Prices will fall, trust me.','Everyone knows prices will fall.'],'근거(data)를 주어로 쓰면 믿음이 가.'],
    ['더 조심스러운(hedging) 문장은?','Exercise may improve memory.',['Exercise always improves memory.','Exercise improves every memory.'],'may는 가능성을 남겨 둬.'],['더 조심스러운(hedging) 문장은?','The policy appears to reduce waste.',['The policy ends all waste.','The policy never fails.'],'appears to는 ‘~하는 것으로 보인다’야.'],['더 조심스러운(hedging) 문장은?','Some students tend to work late.',['All students work late.','Students never sleep.'],'some과 tend to로 범위를 줄였어.'],['더 조심스러운(hedging) 문장은?','This result is likely to change.',['This result will change tomorrow.','This result must change now.'],'is likely to는 ‘~할 것 같다’야.'],
    ['근거(evidence)를 대는 문장은?','According to a 2023 survey, most students walk to school.',['Most students walk to school, I think.','Walking to school is nice.'],'according to로 어디서 나온 말인지 밝혔어.'],['근거(evidence)를 대는 문장은?','Smith (2020) found that reading improves spelling.',['Reading is good, as we all know.','Reading is my favourite hobby.'],'쓴 사람과 해를 적으면 출처가 분명해.'],['근거(evidence)를 대는 문장은?','Sales fell from 400 to 250 after the change.',['Sales became really bad.','Sales were sad.'],'숫자가 있어야 얼마나 줄었는지 알 수 있어.'],
    ['원인이라고 단정하지 않은 문장은?','Coffee drinkers slept less, but other factors may explain this.',['Coffee drinkers slept less, so coffee is the only cause.','Coffee destroys sleep in everyone.'],'다른 까닭이 있을 수 있다고 남겨 뒀어.'],['원인이라고 단정하지 않은 문장은?','Ice cream sales and sunburn both rise in summer.',['Ice cream causes sunburn.','Sunburn makes people buy ice cream.'],'더운 날씨가 둘 다 늘린 거야. 함께 는다고 원인은 아니야.'],
    ['결론에 알맞은 문장은?','Overall, the benefits seem greater than the costs.',['First, I will explain the background.','Another example is the city of Leeds.'],'overall은 전체를 모아 말할 때 써.'],['반대 의견을 소개하는 문장은?','Critics argue that the plan is too expensive.',['The plan is perfect.','The plan started in 2021.'],'critics argue that …으로 다른 쪽의 생각을 소개해.'],['예를 드는 문장은?','For instance, Norway sells many electric cars.',['In conclusion, electric cars are useful.','Therefore, we must act.'],'for instance는 for example과 같은 말이야.']];
  const lines = [
    ['My sister is a nurse.','내 여동생은 간호사야.'],['The film was very long.','그 영화는 아주 길었어.'],['We were at home yesterday.','우리는 어제 집에 있었어.','Yesterday we were at home.'],['I get up at seven.','나는 일곱 시에 일어나.'],['She goes to work by train.','그녀는 기차로 출근해.'],['They do not watch TV.','그들은 TV를 안 봐.'],['He does not have a car.','그는 차가 없어.'],['Does she speak Korean?','그녀는 한국어를 말해?'],['What time does it start?','그것은 몇 시에 시작해?'],['Where do you live?','너는 어디에 살아?'],
    ['I went to the park yesterday.','나는 어제 공원에 갔어.','Yesterday I went to the park.'],['She bought a new bag.','그녀는 새 가방을 샀어.'],['We did not see him.','우리는 그를 못 봤어.'],['Did you finish the report?','너는 그 보고서를 끝냈어?'],['He is reading a book now.','그는 지금 책을 읽고 있어.','Now he is reading a book.','He is now reading a book.'],['They are playing in the garden.','그들은 정원에서 놀고 있어.'],['I am going to study tonight.','나는 오늘 밤에 공부할 거야.','Tonight I am going to study.'],['She will call you tomorrow.','그녀가 내일 너에게 전화할 거야.','Tomorrow she will call you.'],['There is a bank near here.','여기 근처에 은행이 있어.'],['There are three books on the desk.','책상 위에 책이 세 권 있어.','On the desk there are three books.'],
    ['This bag is bigger than mine.','이 가방은 내 것보다 커.'],['She is the best student here.','그녀는 여기서 가장 뛰어난 학생이야.'],['I want to learn English.','나는 영어를 배우고 싶어.'],['He likes playing football.','그는 축구하는 것을 좋아해.'],['You should drink more water.','너는 물을 더 마셔야 해.'],['We must leave now.','우리는 지금 떠나야 해.','We must now leave.','Now we must leave.'],['Could you speak more slowly?','더 천천히 말해 줄 수 있어?'],['I have never been to London.','나는 런던에 가 본 적이 없어.'],['She has lived here for two years.','그녀는 여기서 2년 동안 살았어.'],['The results show a clear pattern.','그 결과는 뚜렷한 흐름을 보여 줘.'],
    ['This essay has three parts.','이 에세이는 세 부분으로 되어 있어.'],['More research is needed.','더 많은 연구가 필요해.'],['The graph shows a steady increase.','그 그래프는 꾸준한 증가를 보여 줘.'],['If it rains, we will stay home.','비가 오면 우리는 집에 있을 거야.','We will stay home if it rains.'],['I was late because I missed the bus.','나는 버스를 놓쳐서 늦었어.','Because I missed the bus I was late.']];
  const N4 = [['Mina','She'],['Sara','She'],['Ben','He'],['Leo','He']], P6 = ['library','gym','office','museum','market','cinema'], P6k = {library:'도서관',gym:'체육관',office:'사무실',museum:'박물관',market:'시장',cinema:'영화관'};
  const menu = ['coffee','sandwich','salad','cake','juice','pizza'], num = ['two','three','four','five','six','seven'], art = x => 'A '+x;
  const para = [
    ['Tom is a nurse at a large hospital. He usually works at night, so he sleeps in the morning. His job is hard, but he enjoys helping people. Next year, he wants to train new nurses.',[['When does Tom sleep?','In the morning',['At night','In the evening'],'so 뒤에 나와. 밤에 일하니까 아침에 자.'],['How does Tom feel about his job?','It is hard but he likes it.',['It is easy and boring.','He wants to stop working.'],'but 뒤까지 읽어야 해.'],['What does Tom want to do next year?','Train new nurses',['Move to another hospital','Study medicine'],'마지막 문장에 나와.']]],
    ['Last summer, a school in Leeds started a garden. Students grow vegetables there and use them in cooking classes. Teachers say that students now eat more salad. However, the garden needs a lot of work in the holidays.',[['What do students do with the vegetables?','They use them in cooking classes.',['They sell them in town.','They give them to the teachers.'],'둘째 문장에 나와.'],['What is the problem with the garden?','It needs work in the holidays.',['It is too small.','Students do not like it.'],'however 뒤에 문제가 나와.'],['What is the best title?','A school garden that changed lunch',['How to cook in the holidays','Why teachers like salad'],'글 전체가 학교 정원과 그 결과 이야기야.']]],
    ['Electric bikes are becoming popular in cities. They are faster than normal bikes and cheaper than cars. They can also be charged at home. Some people worry, though, because they are heavy and can be stolen easily.',[['Why are electric bikes better than cars?','They are cheaper.',['They are safer.','They are bigger.'],'cheaper than cars라고 나와.'],['What do some people worry about?','The bikes are heavy and easy to steal.',['The bikes are too slow.','The bikes cannot be charged at home.'],'though는 ‘하지만’이야. 뒤에 걱정이 나와.'],['What does “They” in the third sentence mean?','Electric bikes',['Cars','Cities'],'앞 문장들의 주인공이 전기 자전거야.']]],
    ['A group of students studied how noise affects reading. One group read in a quiet room and the other read with music. The quiet group remembered more words. The students suggest that music with words may make reading harder.',[['Which group remembered more words?','The group in the quiet room',['The group with music','Both groups equally'],'셋째 문장에 나와.'],['How do the students report their result?','Carefully, using “may”',['As a fact for everyone','As a joke'],'suggest와 may로 조심스럽게 말했어.'],['What did the two groups do differently?','One listened to music while reading.',['One read longer books.','One read at home.'],'둘째 문장에서 두 무리를 견줘.']]],
    ['Hana wanted to save money, so she wrote down everything she bought for a month. She was surprised. She spent more on coffee than on books. Now she makes coffee at home and saves about forty pounds a month.',[['Why did Hana write down everything she bought?','To save money',['To write a book','To help a friend'],'so 앞에 까닭이 있어.'],['What surprised Hana?','How much she spent on coffee',['The price of books','How little she bought'],'surprised 다음 문장을 봐.'],['What does Hana do now?','She makes coffee at home.',['She buys more books.','She works in a cafe.'],'Now로 시작하는 문장을 봐.']]],
    ['Many small shops in the town closed last year. One reason is that more people shop online. Another reason is that parking in the centre is expensive. The council is now offering free parking on Saturdays.',[['How many reasons does the writer give?','Two',['One','Three'],'one reason과 another reason, 둘이야.'],['What is the council doing to help?','Offering free parking on Saturdays',['Building new shops','Closing websites'],'마지막 문장에 나와.'],['What is the text mainly about?','Why small shops are closing',['How to park a car','The history of the town'],'첫 문장이 주제를 말해.']]],
    ['Bees are small, but they are very important. They carry pollen from one flower to another, and this helps plants make fruit. In some places, the number of bees is falling. As a result, some farmers now rent bees for their fields.',[['How do bees help plants make fruit?','They carry pollen between flowers.',['They eat harmful insects.','They bring water to the roots.'],'둘째 문장에 나와.'],['Why do some farmers rent bees?','There are fewer bees than before.',['Bees are cheap.','They want to sell honey.'],'as a result 앞에 까닭이 있어.'],['What does “this” in the second sentence mean?','Carrying pollen from flower to flower',['Being small','Making honey'],'this는 바로 앞의 일을 가리켜.']]],
    ['The museum is closed on Mondays. On other days, it opens at ten and closes at five. Tickets are eight pounds, but students can enter free on Wednesdays. Visitors must leave large bags at the entrance.',[['When can students enter free?','On Wednesdays',['On Mondays','Every day'],'but 뒤에 나와.'],['What must visitors do with large bags?','Leave them at the entrance',['Carry them by hand','Leave them at home'],'마지막 문장의 must를 봐.'],['On which day can you not visit?','Monday',['Wednesday','Sunday'],'첫 문장에 나와.']]]];
  const days = ['Monday','Tuesday','Wednesday','Thursday','Friday'], months = ['January','March','April','June','August','October'], hours = ['seven','eight','nine','ten','noon'], things = ['The test','The meeting','The concert'];
  let pool = null;
  // h: {item, _p, _r, shuffle, levels43, means43, sent44, rec(text), past22}
  function make(id, h) {
    const { item, _p, _r, shuffle } = h, two = (l, a) => shuffle(l.filter(x => x !== a)).slice(0, 2), blank = a => () => { const [q, r, w, ko, why] = _p(a), line = q.replace('___', r); return item(q + '\n' + ko, r, w, line + ' · ' + why, line); };
    // A1 단어와 예문은 사전에 녹음이 있다. 짧고 그 단어가 한 번만 나오는 문장만 쓴다
    if (!pool) pool = h.levels43()[0].filter(w => /^[a-z]{2,}$/.test(w)).map(w => { const s = h.sent44(w), m = s.match(/\*([^*]+)\*/), M = h.means43(w)[0] || {}; return { w, s: s.replace(/\*/g, ''), f: m && m[1], q: s.replace(/\*[^*]+\*/, '___'), ko: M.k || '', p: M.p || '' }; }).filter(x => x.f && x.ko && /^[A-Za-z]+$/.test(x.f) && x.s.split(' ').length <= 8 && x.ko.length < 16);
    const near = x => shuffle(pool).sort((a, b) => (b.p === x.p) - (a.p === x.p)).filter(y => (y.ko !== x.ko && y.w !== x.w && !y.ko.split(/, ?/).some(k => x.ko.includes(k))));
    if (id === 'abc') {
      const az = [...'abcdefghijklmnopqrstuvwxyz'], i = _r(0, 23), k = _r(0, 4);
      if (k === 0) return item(`${az[i].toUpperCase()}, ${az[i+1].toUpperCase()} 다음에 오는 글자는?`, az[i+2].toUpperCase(), two(az, az[i+2]).map(x => x.toUpperCase()), az.slice(i, i+3).join(', ').toUpperCase() + ' 순서야.', az[i+2].toUpperCase(), { snd: 1 });
      if (k === 1) return item(`${az[i]}의 대문자는?`, az[i].toUpperCase(), az.map(x => x.toUpperCase()), `${az[i].toUpperCase()} ${az[i]} · 같은 글자야.`, az[i].toUpperCase(), { snd: 1 });
      if (k === 2) { const v = _p([...'aeiou']), c = two([...'bcdfghjklmnpqrstvxz']); return item('다음 가운데 모음은?', v, c, '모음은 a, e, i, o, u 다섯 개야.', v.toUpperCase(), { snd: 1 }); }
      if (k === 3) { const l = _p(['b','d','p','q','m','n','u','v','i','j','g','y']), sim = { b:['d','p'], d:['b','q'], p:['q','b'], q:['p','g'], m:['n','w'], n:['m','u'], u:['n','v'], v:['u','w'], i:['j','l'], j:['i','g'], g:['q','j'], y:['v','j'] }[l]; return item('소리를 듣고 글자를 골라 봐.', l, sim, `${l.toUpperCase()} ${l}`, l.toUpperCase(), { snd: 1, ear: 1, ko: l.toUpperCase() + '의 소문자' }); }
      const nm = _p(['Korea','Japan','China','England','Monday','July']); return item('대문자를 바르게 쓴 것은?', nm, [nm.toLowerCase(), nm.toLowerCase().replace(/.$/, c => c.toUpperCase())], '사람, 나라, 도시, 요일, 달의 이름은 대문자로 시작해.', nm, { snd: 1 });
    }
    if (id === 'ph1' || id === 'ph4') {
      const F = id === 'ph1' ? fam : famL, k = _p(Object.keys(F)), [a, b] = shuffle(F[k]), o = shuffle(Object.keys(F).filter(x => x !== k && x[0] !== k[0] || x !== k && id === 'ph4')).slice(0, 2).map(x => _p(F[x]));
      if (Math.random() < .5) return item(`끝소리가 같은 짝을 찾아봐: ${a}`, b, o, `${a}, ${b} · 끝 글자 -${k} 부분의 소리가 같아.`, b, { snd: 1 });
      if (id === 'ph4') { const S = shuffle(Object.values(fam).flat()).slice(0, 2), long = _p(Object.values(famL).flat()); return item('모음을 길게 읽는 단어는?', long, S, `${long} · ${/e$/.test(long) ? '끝의 e는 소리가 없고 앞 모음이 길어져.' : '모음 글자가 모여 긴 소리를 내.'} 짧은 모음: ${S.join(', ')}`, long, { snd: 1 }); }
      const v = a.match(/[aeiou]/)[0], X = shuffle(Object.keys(fam).filter(x => x[0] !== k[0])).slice(0, 2).map(x => _p(fam[x])); return item(`가운데 모음 소리가 같은 짝을 찾아봐: ${a}`, _p(Object.keys(fam).filter(x => x[0] === v && x !== k).flatMap(x => fam[x])), X, `${a}의 모음은 짧은 ${v}야.`, a, { snd: 1 });
    }
    if (id === 'ph2' || id === 'ph3') {
      if (id === 'ph3' && Math.random() < .5) { const k = _p(Object.keys(endS)), a = _p(endS[k]), o = shuffle(Object.keys(endS).filter(x => x !== k && !(x === 'ch' && k === 'ck'))).slice(0, 2).map(x => _p(endS[x])); return item(`‘${k}’ 소리로 끝나는 단어는?`, a, o, `${a} · 끝의 두 글자 ${k}가 한 소리야.`, a, { snd: 1 }); }
      const ks = id === 'ph2' ? [['l','r'],['f','p'],['v','b'],['th','s'],['r','l'],['b','v'],['p','f'],['z','s']] : [['sh','ch'],['ch','sh'],['th','sh'],['sh','th'],['ch','w']], [k, n] = _p(ks), a = _p(first[k]), other = _p(first[n]), third = _p(first[_p(Object.keys(first).filter(x => x !== k && x !== n && x[0] !== k[0]))]);
      return item(`‘${k}’ 소리로 시작하는 단어는?`, a, [other, third], `${a} → ${k} 소리, ${other} → ${n} 소리로 시작해.`, a, { snd: 1 });
    }
    if (id === 'word') {
      const x = _p(pool), k = _r(0, 2);
      if (k === 0) return item(x.w, x.ko, near(x).slice(0, 2).map(y => y.ko), `${x.w} · ${x.ko}\n${x.s}`, x.w, { snd: 1 });
      if (k === 1) return item(`‘${x.ko}’에 맞는 단어는?`, x.w, near(x).slice(0, 2).map(y => y.w), `${x.w} · ${x.ko}\n${x.s}`, x.w);
      return item(`빈칸에 알맞은 단어는? (${x.ko})\n${x.q}`, x.f, near(x).slice(0, 2).map(y => y.w), `${x.s} · ${x.w}: ${x.ko}`, x.s);
    }
    if (id === 'dict') { const x = _p(pool.filter(y => y.f === y.w)); return { id, typed: 1, q: `문장을 듣고 빈칸의 단어를 써 봐. (${x.ko})\n${x.q}`, audio: x.s, alts: [x.w], why: x.s, ko: x.ko, pick: -1, draft: '', opts: [], snd: 1, ear: 1, word: '', gap56: x.w }; }
    if (id === 'sent') { const [line, ko, ...alts] = _p(lines), bank = line.replace(/[.?,]/g, '').split(' ').map(x => /^(I|English|Korean|London|TV)$/.test(x) ? x : x.toLowerCase()); let m = shuffle(bank); for (let i = 0; i < 8 && m.join() === bank.join(); i++) m = shuffle(bank); return { id, typed: 1, q: ko, audio: line, alts, why: '', bank: m, pick: -1, draft: '', opts: [], line: 1 }; }
    if (id === 'be') {
      const [s, b, , ko] = _p(S8), [r, rk] = _p(be), B = ['am','is','are'], k = _r(0, 2);
      if (k === 0) { const line = `${s} ${b} not ${r}.`; return item(`${s} ___ ${r}. (아니라고 말하기)`, `${b} not`, two(B, b).map(x => x + ' not'), `${line} · not은 be동사 바로 뒤에 와.`, line); }
      const line = `${cap(b)} ${low(s)} ${r}?`; if (k === 1) return item(`___ ${low(s)} ${r}?`, cap(b), two(B, b).map(cap), `${line} · 물을 때는 be동사가 맨 앞에 와.`, line);
      return item(`‘${ko} ${rk}?’를 영어로 하면?`, line, [`Do ${low(s)} ${r}?`, `${s} ${b} ${r}?`], `${line} · be동사가 있으면 do 없이 be동사만 앞으로 옮겨.`, line);
    }
    if (id === 'now') {
      const [s, , d, , e] = _p(S8), [v, vs, r, ko] = _p(verbs), k = _r(0, 2);
      if (k === 0) { const a = e ? vs : v, line = `${s} ${a} ${r}.`; return item(`${s} ___ ${r}.`, a, [e ? v : vs, v + (v === 'have' ? 's' : /[hs]$/.test(v) ? 's' : 'ing')], `${line} · ${ko}. ${e ? `한 사람이라 ${v} → ${vs}야.` : `주어가 ${s}라서 그대로 ${v}야.`}`, line); }
      if (k === 1) { const line = `${s} ${d} not ${v} ${r}.`; return item(`${s} ___ not ${v} ${r}.`, d, [d === 'do' ? 'does' : 'do', s === 'I' ? 'am' : e ? 'is' : 'are'], `${line} · 일반동사를 아니라고 할 때는 ${d} not, 뒤는 원래 모양이야.`, line); }
      const line = `${cap(d)} ${low(s)} ${v} ${r}?`; return item(`${cap(d)} ${low(s)} ___ ${r}?`, v, [vs, v === 'have' ? 'having' : v.replace(/e$/, '') + 'ing'], `${line} · ${cap(d)}가 앞에 있으면 동사는 원래 모양이야.`, line);
    }
    if (id === 'past') {
      const k = _r(0, 2), n = _p(['Mina','Ben','Sara','Tom']);
      if (k === 0) { const [v, p, r] = _p(h.past22), line = `Did ${n} ${v} ${r}?`; return item(`Did ${n} ___ ${r}?`, v, [p, v.replace(/e$/, '') + 'ing'], `${line} · Did가 과거를 말해 주니 동사는 원래 모양이야.`, line); }
      const [s, b] = _p(S8), w = b === 'are' ? 'were' : 'was', [r] = _p([['late yesterday'],['at home last night'],['tired after the trip'],['in Leeds last week'],['happy with the result']]);
      if (k === 1) { const line = `${s} ${w} ${r}.`; return item(`${s} ___ ${r}.`, w, [b, w === 'was' ? 'were' : 'was'], `${line} · ${b} → ${w}. 지난 일이야.`, line); }
      const line = `${cap(w)} ${low(s)} ${r}?`; return item(`___ ${low(s)} ${r}?`, cap(w), ['Did', w === 'was' ? 'Were' : 'Was'], `${line} · be동사는 did 없이 앞으로 와.`, line);
    }
    if (id === 'prep' && Math.random() < .5) {
      const t = _p(things), [a, x, why] = _p([['on', _p(days), '요일 앞에는 on이야.'], ['in', _p(months), '달 앞에는 in이야.'], ['at', _p(hours), '시각과 noon 앞에는 at이야.']]), line = `${t} is ${a} ${x}.`;
      return item(`${t} is ___ ${x}.`, a, two(['in','on','at'], a), `${line} · ${why}`, line);
    }
    if (id === 'noun') return blank(noun)(); if (id === 'prep') return blank(prep)(); if (id === 'join') return blank(join)();
    if (id === 'read') {
      if (Math.random() < .5) {
        const [n, He] = _p(N4), pl = shuffle(P6).slice(0, 3), T = ['morning','afternoon','evening'], S = T.map((t, i) => `In the ${t}, ${n} goes to the ${pl[i]}.`), i = _r(0, 2), text = S.join(' ');
        return Math.random() < .5 ? item(`${text}\n\nWhere does ${n} go in the ${T[i]}?`, `The ${pl[i]}`, pl.filter((_, j) => j !== i).map(x => 'The ' + x), `‘${S[i]}’에 나와. ${pl[i]}: ${P6k[pl[i]]}`, text, { snd: 1 }) : item(`${text}\n\nWhen does ${n} go to the ${pl[i]}?`, `In the ${T[i]}`, T.filter((_, j) => j !== i).map(x => 'In the ' + x), `‘${S[i]}’에 나와.`, text, { snd: 1 });
      }
      const m = shuffle(menu).slice(0, 3), pr = shuffle([0,1,2,3,4,5]).slice(0, 3), S = m.map((x, i) => `${art(x)} is ${num[pr[i]]} pounds.`), text = S.join(' '), k = _r(0, 2), lo = pr.indexOf(Math.min(...pr)), hi = pr.indexOf(Math.max(...pr)), i = _r(0, 2);
      if (k === 0) return item(`${text}\n\nWhich is the cheapest?`, cap('the ' + m[lo]), m.filter((_, j) => j !== lo).map(x => 'The ' + x), `cheapest는 ‘가장 싼’이야. ${num[pr[lo]]} pounds가 가장 작아.`, text, { snd: 1 });
      if (k === 1) return item(`${text}\n\nWhich is the most expensive?`, cap('the ' + m[hi]), m.filter((_, j) => j !== hi).map(x => 'The ' + x), `most expensive는 ‘가장 비싼’이야. ${num[pr[hi]]} pounds가 가장 커.`, text, { snd: 1 });
      return item(`${text}\n\nHow much is the ${m[i]}?`, `${cap(num[pr[i]])} pounds`, pr.filter((_, j) => j !== i).map(x => cap(num[x]) + ' pounds'), `‘${S[i]}’에 나와.`, text, { snd: 1 });
    }
    if (id === 'para') { const [t, Q] = _p(para), [q, a, w, why] = _p(Q); return item(t + '\n\n' + q, a, w, why, t, { snd: 1 }); }
    if (id === 'order') {
      const s = _p(order), at = shuffle([0, 1, 2]), name = o => o.map(i => 'ABC'[at.indexOf(i)]).join(' → '), right = name([0, 1, 2]), list = at.map((i, j) => 'ABC'[j] + '. ' + s[i]).join('\n');
      if (Math.random() < .4) return item('첫 문장으로 알맞은 것은?\n' + list, 'ABC'[at.indexOf(0)], ['A','B','C'], right + ' · 이어 주는 말이나 it, this로 시작하면 첫 문장이 되기 어려워.', s.join(' '));
      return item('글의 순서를 맞춰 봐.\n' + list, right, [[0,2,1],[1,0,2],[2,0,1],[1,2,0]].map(name), right + ' · 이어 주는 말과 he, it, this가 가리키는 것을 봐.', s.join(' '));
    }
    if (id === 'acad') { const [q, a, w, why] = _p(acad); return item(q, a, w, why, a); }
    return null;
  }
  // 녹음할 문장을 모두 모은다 (tools/sound/win/first-list.cjs가 부른다)
  function all(past22) {
    const o = new Set(), add = s => s.match(/(?:[^.?!]|\.(?=[a-z\d]))+[.?!]+/g).forEach(x => o.add(x.trim()));
    for (const [s, b, d, , e] of S8) { const w = b === 'are' ? 'were' : 'was'; for (const [r] of be) { add(`${s} ${b} not ${r}.`); add(`${cap(b)} ${low(s)} ${r}?`); } for (const [v, vs, r] of verbs) { add(`${s} ${e ? vs : v} ${r}.`); add(`${s} ${d} not ${v} ${r}.`); add(`${cap(d)} ${low(s)} ${v} ${r}?`); } for (const r of ['late yesterday','at home last night','tired after the trip','in Leeds last week','happy with the result']) { add(`${s} ${w} ${r}.`); add(`${cap(w)} ${low(s)} ${r}?`); } }
    for (const n of ['Mina','Ben','Sara','Tom']) for (const [v, , r] of past22) add(`Did ${n} ${v} ${r}?`);
    for (const t of things) { for (const x of days) add(`${t} is on ${x}.`); for (const x of months) add(`${t} is in ${x}.`); for (const x of hours) add(`${t} is at ${x}.`); }
    for (const a of [noun, prep, join]) for (const x of a) add(x[0].replace('___', x[1]));
    for (const [n] of N4) for (const t of ['morning','afternoon','evening']) for (const x of P6) add(`In the ${t}, ${n} goes to the ${x}.`);
    for (const x of menu) for (const n of num) add(`${art(x)} is ${n} pounds.`);
    for (const x of para) add(x[0]); for (const s of order) s.forEach(add); for (const x of acad) add(x[1]); for (const x of lines) add(x[0]);
    return [...o];
  }
  return { guide, make, all, words: [...new Set(Object.values(fam).concat(Object.values(famL), Object.values(first), Object.values(endS)).flat())] };
})();

;
/* IEN_SAFE61_V1: 늘 똑같던 손으로 푸는 문제 42개를 열 때마다 상황이나 숫자가 바뀌게 한다.
   app.js가 문제를 다 만든 다음에 부른다. 부분 수, 배점, 채점 줄의 수와 순서는 그대로 둔다(놓친 줄 기록이 줄 번호를 쓴다).
   부분 하나 = [영어 문제, 한국어 풀이, 채점 줄…]. null이면 원래 글 그대로. 채점 줄은 영어 글이거나 [한국어, 영어].
   Math.random을 쓰지 않고 받은 r만 쓴다. 같은 번호면 같은 문제가 나와야 한다 */
window.HAND61 = () => {
  const V = (id, f) => { try { if (HQ[id]) V0(id, f); } catch (e) { console.error('hand61 ' + id + ': ' + e.message); } }; // 하나가 잘못돼도 원래 문제를 쓰고 앱은 멈추지 않는다
  const V0 = (id, f) => { const o = JSON.parse(JSON.stringify(HQ[id])), sh = h => h.p.map(p => p.c.length + ':' + p.c.map(c => c[0])).join('|');
    const make = r => { const h = JSON.parse(JSON.stringify(o)), x = f(r); for (const k of ['t', 'q', 'ko']) if (x[k] != null) h[k] = x[k]; if (x.p.length !== o.p.length) throw new Error('hand61 ' + id);
      x.p.forEach((y, i) => { if (!y) return; const [q, ko, ...c] = y; if (q) h.p[i].q = q; if (ko) h.p[i].ko = ko; if (c.length > h.p[i].c.length) throw new Error('hand61 줄 ' + id + ' ' + i); c.forEach((t, j) => { if (Array.isArray(t)) { h.p[i].c[j][1] = t[0]; h.p[i].c[j][2] = t[1]; } else if (t != null) h.p[i].c[j][2] = t; }); }); return h; };
    if (sh(make(hvR(1))) !== sh(o)) throw new Error('hand61 모양 ' + id); HV[id] = make; HQ[id] = hqAt(id, 1); };
  const F = (a, b) => `<span class="fr"><i>${a}</i><i>${b}</i></span>`, n = (x, d = 2) => String(+(+x).toFixed(d)).replace('-', '−'), fx = (x, d) => (+x).toFixed(d).replace('-', '−'), k = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' '), cm = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ','), sf = (x, d = 3) => String(+x.toPrecision(d));
  const phi = z => { const x = Math.abs(z) / Math.SQRT2, t = 1 / (1 + .3275911 * x), e = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - .284496736) * t + .254829592) * t * Math.exp(-x * x); return z < 0 ? (1 - e) / 2 : (1 + e) / 2; };

  /* ── 경제 ── */
  V('he2', r => { const [g, ko, ev, f] = r.p([['coffee', '커피', 'Wages paid to coffee farm workers', 'wages'], ['bread', '빵', 'The price of flour', 'raw material costs'], ['glass bottles', '유리병', 'The price of natural gas, which heats the furnaces,', 'energy costs'], ['tomatoes', '토마토', 'The price of fertiliser', 'raw material costs'], ['cotton T-shirts', '면 티셔츠', 'The price of raw cotton', 'raw material costs'], ['bricks', '벽돌', 'The cost of fuel for brick ovens', 'energy costs'], ['fresh fish', '생선', 'The price of diesel for fishing boats', 'energy costs'], ['haircuts', '머리 손질', 'The minimum wage paid to hairdressers', 'wages']]), x = r.p([10, 15, 20, 25, 30, 40]); return { q: `${ev} ${/^Wages/.test(ev) ? 'rise' : 'rises'} by ${x}%.`, p: [
    [`State two factors, other than ${f}, that shift a supply curve.`, `${{ wages: '임금', 'raw material costs': '원료비', 'energy costs': '에너지 비용' }[f]} 말고 공급곡선을 움직이는 요인 두 가지를 쓰세요.`],
    [`Draw a diagram to show the effect of this change on the market for ${g}.`, `${ko} 시장에 미치는 영향을 그림으로 그리세요.`], null] }; });
  V('he4', r => { const [q, g, vic, rule, q5] = r.p([
    ['A chemical factory pollutes a river used by fishermen.', 'the chemical', 'Fishermen lose income but the factory does not pay for this.'],
    ['A cement factory fills the air of a nearby town with dust.', 'cement', 'Residents suffer breathing problems but the factory does not pay for this.'],
    ['An airport allows night flights over a large housing estate.', 'night flights', 'Residents lose sleep but the airlines do not pay for this.'],
    ['A coal power station releases gases that damage forests in the region.', 'electricity from coal', 'Forest owners lose trees but the power station does not pay for this.'],
    ['A large pig farm produces waste that makes a lake unsafe for swimming.', 'pork', 'Hotels by the lake lose customers but the farm does not pay for this.'],
    ['A plastics factory lets small pieces of plastic reach the sea.', 'plastic', 'Fishing and tourism lose income but the factory does not pay for this.']]); return { q, p: [
    [`Using a diagram, explain why the market produces too much ${g === 'night flights' ? 'of this service' : 'of this good'}.`, null, null, null, null, vic, g === 'night flights' ? 'The airlines consider only private costs, so output is too high.' : 'The producer considers only private costs, so output is too high.'],
    [`Evaluate a tax on ${g} as a solution.`]] }; });
  V('he7', r => { const [q, a, b] = r.p([
    ['One company supplies all the water in a region.', 'Water has very high fixed costs, so it is a natural monopoly.', 'Two pipe networks would waste resources and raise average cost.'],
    ['One company owns all the electricity cables in a country.', 'An electricity network has very high fixed costs, so it is a natural monopoly.', 'Two sets of cables would waste resources and raise average cost.'],
    ['One company owns all the railway tracks in a country.', 'Railway tracks have very high fixed costs, so this is a natural monopoly.', 'Two sets of tracks would waste resources and raise average cost.'],
    ['One company owns every gas pipe that serves homes in a region.', 'Gas pipes have very high fixed costs, so this is a natural monopoly.', 'Two pipe networks would waste resources and raise average cost.'],
    ['One company owns the only sewage system in a large city.', 'A sewage system has very high fixed costs, so it is a natural monopoly.', 'Two sewage systems would waste resources and raise average cost.']]); return { q, p: [null, null, [null, null, null, a, b]] }; });
  V('he8', r => { const [g, use] = r.p([['oil', 'Oil is used in transport and production, so firms’ costs rise.'], ['natural gas', 'Gas is used for heating, electricity and production, so firms’ costs rise.'], ['energy', 'Almost every firm uses energy, so firms’ costs rise.']]), x = r.p(['doubles', 'rises by 60%', 'rises by 70%', 'rises by 80%', 'rises by 90%', 'triples']); return { q: `The world price of ${g} ${x}. The country imports all its ${g}.`, p: [null, [null, null, use], null] }; });
  V('he11', r => { const i = r(5, 11), t = r.p([2, 2, 3]), a = r.p([1, 1.5, 2, 2.5, 3]), b = a + r.p([.5, .75, 1, 1.5]); return { q: `Inflation is ${i}%. The central bank’s target is ${t}%. It decides to raise its interest rate from ${n(a)}% to ${n(b)}%.`, p: [null, null] }; });
  V('he24', r => { const x = r.p([
    ['healthcare', '의료', 'Competition may improve quality and reduce waste.', 'Poor people may not be able to pay for treatment.', 'Healthcare has external benefits and patients lack information, so the market provides too little.', 'Government provision can lead to long waiting lists.', 'A mixed system is best: the government guarantees basic care and private firms add choice.'],
    ['education', '교육', 'Schools that compete for students may improve their teaching.', 'Poor families may not be able to pay for good schools.', 'Education has external benefits, such as a more productive workforce, so the market provides too little.', 'Government schools may have little reason to cut waste or to improve.', 'A mixed system is best: the government guarantees basic schooling and private schools add choice.'],
    ['vaccination', '예방 접종', 'Private firms have a profit motive to develop better vaccines.', 'Poor people may not be able to pay for a vaccine.', 'Vaccination protects other people too, so it has external benefits and the market provides too little.', 'The government may order too many or too few vaccines because it lacks information.', 'A mixed system is best: private firms develop vaccines and the government pays for everyone to have them.'],
    ['public transport', '대중교통', 'Competition between bus companies may lower fares and improve service.', 'People in poor or rural areas may have no service, because it is not profitable.', 'Public transport reduces traffic and pollution, so it has external benefits and the market provides too little.', 'Government services may run at a loss, which taxpayers must pay for.', 'A mixed system is best: private firms run the buses and the government pays for routes that people need.']]), who = r.p(['Some economists believe', 'A politician argues', 'A newspaper article claims', 'A business leader says']); return { q: `${who} that markets allocate resources better than governments.`, p: [null, null, [`Discuss whether ${x[0]} should be left to the market.`, `${x[1]}${x[1] === '의료' ? '를' : '을'} 시장에 맡겨야 하는지 논하세요.`, ...x.slice(2)]] }; });
  V('pade4', r => { const q = r.p([80, 100, 120, 150, 200, 250]), c = r(8, 20), e = r(2, 7); return { q: `At the market output of ${q} units, marginal private cost and marginal social benefit are both £${c}. Marginal external cost is £${e}.`, p: [[null, null, `MSC = £${c} + £${e} = £${c + e}.`, `The last unit reduces welfare by £${e}.`], [null, null, null, null, `Shade between MSC and MSB from the optimum to ${q}.`]] }; });
  V('pade12', r => { const p = r.p([1, 1.5, 2, 2.5, 3]), g = p + r.p([1, 1.5, 2, 2.5, 3, 4]), a = 1 + g / 100, b = 1 + p / 100; return { q: `Real GDP rises by ${n(g)}% and population rises by ${n(p)}%.`, p: [[null, null, `${n(a, 3)} / ${n(b, 3)}.`, `(${n(a, 3)} / ${n(b, 3)} − 1) × 100 = ${fx((a / b - 1) * 100, 2)}%.`], null] }; });

  /* ── 경영 ── */
  V('hb4', r => { const [w, biz, o] = r.p([['Mina', 'a bakery', 'She may no longer choose the recipes or prices alone.'], ['Grace', 'a flower shop', 'She may no longer choose the suppliers or prices alone.'], ['Aisha', 'a hair salon', 'She may no longer choose the staff or prices alone.'], ['Lena', 'a coffee shop', 'She may no longer choose the menu or prices alone.'], ['Sofia', 'a language school', 'She may no longer choose the courses or fees alone.'], ['Priya', 'a bicycle repair shop', 'She may no longer choose the services or prices alone.']]), m = r.p(['two', 'three', 'four', 'five']), u = biz === 'a hair salon' ? 'salons' : biz === 'a language school' ? 'schools' : 'shops', M = m[0].toUpperCase() + m.slice(1); return { q: `${w} runs ${biz} as a sole trader. She wants to open ${m} more ${u} and is thinking of becoming a private limited company.`, p: [null,
    [`Analyse one advantage and one disadvantage to ${w} of becoming a private limited company.`, null, null, [`이 사례의 상황에 이음`, `This would help to pay for ${m} new ${u}.`], null, [`이 사례의 상황에 이음`, o]],
    [`Recommend whether ${w} should change. Justify your answer.`, null, null, `${M} new ${u} are a large risk, and limited liability protects her home.`]] }; });
  V('hb5', r => { const x = r.p([
    ['EcoRide', 'rents electric bikes in one city. It has loyal customers but old software. The city plans to build new cycle lanes. A large American company will enter the market next year.', 'loyal customers', 'old software', 'new cycle lanes', 'a large new competitor', 'Political: new cycle lanes', 'Cycling becomes safer, so demand for rentals may rise.', 'Technological: better batteries', 'Each bike needs charging less often, which lowers costs.', 'Launch a membership app before the competitor arrives.', 'It uses the strength (loyal customers) to reduce the threat (the new competitor).'],
    ['GreenBite', 'sells fresh salads in an office district. Its food is well known for quality, but its prices are high. More people are trying to eat healthily. Many offices now let staff work from home.', 'a good reputation for quality', 'high prices', 'growing interest in healthy food', 'fewer people in the offices', 'Social: more interest in health', 'More people look for healthy meals, so demand may rise.', 'Technological: food delivery apps', 'Customers can order from home, so the market becomes larger.', 'Start delivering salads to homes.', 'It uses the strength (quality) to reduce the threat (fewer people in the offices).'],
    ['PageTurner', 'is a bookshop in a small town. Its staff know a great deal about books, but it has no website. A new university campus will open nearby. Online shops sell the same books more cheaply.', 'expert staff', 'no website', 'a new university campus', 'cheaper online shops', 'Economic: lower incomes in a recession', 'People spend less on books, so sales may fall.', 'Technological: e-books', 'Some customers stop buying paper books, so sales may fall.', 'Hold reading events for the new students.', 'It uses the strength (expert staff) to take the opportunity (the new campus).'],
    ['SunPower', 'installs solar panels on houses. Its engineers are highly skilled, but it has large debts. The government will pay part of the cost of new panels. The price of imported panels is rising.', 'highly skilled engineers', 'large debts', 'government support for new panels', 'rising prices of imported panels', 'Political: government support', 'Panels become cheaper for customers, so demand may rise.', 'Economic: higher interest rates', 'Interest on the firm’s debts rises, which reduces its profit.', 'Advertise a fast service with expert advice while the government support lasts.', 'It uses the strength (skilled engineers) to take the opportunity (government support).'],
    ['FitZone', 'runs three gyms in one town. Its members are loyal, but its machines are old. The town’s population is growing. A low-cost gym chain plans to open nearby.', 'loyal members', 'old machines', 'a growing population', 'a new low-cost competitor', 'Social: people care more about health', 'More people want to exercise, so demand may rise.', 'Legal: stricter safety rules', 'Old machines must be replaced, which raises costs.', 'Offer a lower price to members who sign up for a year before the chain opens.', 'It uses the strength (loyal members) to reduce the threat (the low-cost competitor).']]), N = x[0]; return { q: `${N} ${x[1]}`, p: [
    [`Complete a SWOT analysis for ${N} with one point in each box.`, null, ...x.slice(2, 6)], [`Explain how two PESTEL factors could affect ${N}.`, null, ...x.slice(6, 10)], [`Recommend one strategy for ${N}, using your SWOT analysis.`, null, ...x.slice(10, 12)]] }; });
  V('hb6', r => { const a = r.p([['a water bottle that cleans itself', 'new colours or sizes'], ['earphones that translate speech', 'new colours or a smaller case'], ['a bicycle light that never needs charging', 'new colours or a brighter model'], ['a pan that stops food from burning', 'new sizes or colours'], ['a pen that turns handwriting into digital text', 'new colours or a smaller model'], ['a school bag that charges a phone', 'new colours or sizes']]), y = r.p(['several years', 'ten years', 'twelve years', 'fifteen years']); return { q: `A company has invented ${a[0]}. No competitor sells one. A patent protects it for ${y}.`, p: [null, null, [null, null, a[1]]] }; });
  V('hb7', r => { const x = r.p([['A gym', 'the gym', 'near a university', 'students', 'the university’s student numbers'], ['A café', 'the café', 'near a university', 'students', 'the university’s student numbers'], ['A children’s play centre', 'the play centre', 'in a new housing area', 'local parents', 'government figures on the number of families'], ['A dental clinic', 'the clinic', 'in a new housing area', 'local residents', 'government population figures'], ['A bookshop', 'the bookshop', 'next to a large office park', 'office workers', 'published figures on the number of office workers']]), m = r.p([1500, 2000, 2500, 3000]), w = r.p(['four', 'five', 'six', 'eight']), c = r.p([30, 40, 50, 60]); return { q: `${x[0]} wants to open ${x[2]}. It has £${k(m)} for market research and ${w} weeks to complete it.`, p: [
    [null, null, null, `a survey of ${x[3]}`, null, x[4]], [`${x[1][0].toUpperCase() + x[1].slice(1)} asks ${c} of its present customers at another branch. Explain one problem with this sample.`, `다른 지점의 지금 고객 ${c}명에게만 물었을 때의 문제를 설명하세요.`, `The sample is biased because they already like ${x[1]}.`, `The results may not represent ${x[3]}, so demand could be overestimated.`],
    [`Recommend a research method for ${x[1]}. Justify your answer.`, null, `an online survey of ${x[3]}`, `It is cheap and quick, so it fits £${k(m)} and ${w} weeks.`]] }; });
  V('hb8', r => { const [q, a, b] = r.p([['Staff at a call centre are well paid, but {x}% leave each year. They follow a fixed script and are never asked for their ideas.', 'The fixed script gives no responsibility or achievement.', 'Job enrichment, such as letting staff solve problems themselves, adds real motivators.'], ['Workers in a car factory are well paid, but {x}% leave each year. Each worker does one small task all day and never sees the finished car.', 'One small task gives no sense of achievement or responsibility.', 'Job rotation or teams that build a whole section of the car add real motivators.'], ['Staff in a warehouse earn more than staff in nearby firms, but {x}% leave each year. A computer tells them every step and managers never thank them.', 'They receive no recognition and have no responsibility.', 'Praise for good work and the chance to lead a small team add real motivators.'], ['Junior accountants in a large firm are well paid, but {x}% leave each year. They only copy figures and are never given their own clients.', 'Copying figures gives no achievement, and they have no responsibility.', 'Job enrichment, such as giving them small clients of their own, adds real motivators.']]), x = r.p([25, 30, 35, 40, 45]); return { q: q.replace('{x}', x), p: [null, [null, null, null, a], [null, null, null, null, b]] }; });
  V('hb9', r => { const L = r.p(['six', 'seven', 'eight', 'nine']), m = r.p(['two', 'three']), c = r.p(['A company', 'An insurance company', 'A supermarket chain', 'A bank', 'An engineering firm']); return { q: `${c} has ${L} levels of hierarchy. Decisions are slow. The directors plan to remove ${m} levels of managers.`, p: [null, [`Analyse one advantage and one disadvantage of removing ${m} levels.`], null] }; });
  V('hb11', r => { const x = r.p([20, 15, 25, 30]), c = r.p([['clothing', 'its clothes'], ['toy', 'its toys'], ['shoe', 'its shoes'], ['furniture', 'its furniture'], ['phone accessories', 'its products']]); return { q: `A ${c[0]} company could cut costs by ${x}% if it moves production to a factory where workers are paid less and safety rules are weak.`, p: [null, null, [null, null, `A ${x}% saving allows lower prices in a competitive market.`.replace(/^A (8|18)/, 'An $1')]] }; });
  V('hb15', r => { const x = r.p([['small coffee chain', 'weekly sales', 'by opening one new shop, which is realistic for a small chain', 'Strategy: expand into the university area.', 'Tactics: offer a student discount every Monday.'], ['small hotel', 'the number of weekend guests', 'by offering family rooms, which is realistic for a small hotel', 'Strategy: attract more families.', 'Tactics: give children a free breakfast in the school holidays.'], ['local cinema', 'monthly ticket sales', 'by showing films on weekday afternoons, which it can do with its present staff', 'Strategy: attract older customers during the day.', 'Tactics: offer tea and a ticket for £6 every Tuesday.'], ['family restaurant', 'the number of lunch customers', 'by adding a quick lunch menu, which its kitchen can manage', 'Strategy: attract office workers.', 'Tactics: serve a set lunch within ten minutes.'], ['small online shop', 'the number of repeat orders', 'by starting a points scheme, which is cheap to run', 'Strategy: keep present customers loyal.', 'Tactics: email a birthday discount to each member.']]), a = r.p(['to be a better company', 'to do well', 'to be the best', 'to grow']), p = r.p([5, 8, 10, 12, 15]), w = { 'to be a better company': 'Better', 'to do well': 'Do well', 'to be the best': 'The best', 'to grow': 'To grow' }[a]; return { q: `A ${x[0]} has the aim “${a}”.`, p: [null, [null, null, a === 'to grow' ? '“To grow” does not say what should grow or by how much, so it cannot be measured.' : `“${w}” cannot be measured.`], [null, null, `Increase ${x[1]} by ${p}%`, null, x[2]], [null, null, null, x[3], x[4]]] }; });
  V('hb17', r => { const [who, g, one] = r.p([['A farmer makes cheese. She', 'cheeses', 'cheese'], ['A beekeeper sells honey. She', 'jars of honey', 'jar'], ['A farmer makes apple juice. She', 'bottles of juice', 'bottle'], ['A baker makes biscuits. She', 'boxes of biscuits', 'box'], ['A potter makes cups. She', 'cups', 'cup']]), q = r.p([3000, 4000, 5000, 6000, 8000]), nm = { cheese: 'the cheese', jar: 'the honey', bottle: 'the juice', box: 'the biscuits', cup: 'the cups' }[one]; return { q: `${who} now sells ${{ cheese: 'it', jar: 'it', bottle: 'it', box: 'them', cup: 'them' }[one]} only at a local market. A supermarket wants to buy ${k(q)} ${g} a year, but at a lower price.`, p: [
    [`Draw and label two channels of distribution for ${nm}.`, '이 제품의 유통 경로 두 가지를 그리세요.'], [null, null, `She will sell many more ${g}.`, null, `The profit on each ${one} is lower.`], [null, null, null, `${k(q)} ${g} a year gives a stable income.`]] }; });
  V('hb18', r => { const x = r.p([['taxi company', 'six new cars', 'fuel', 'cars', '연료비', '차'], ['delivery company', 'five new vans', 'fuel', 'vans', '연료비', '밴'], ['bus company', 'two new buses', 'fuel', 'buses', '연료비', '버스'], ['printing company', 'three new printing machines', 'paper', 'machines', '종이값', '기계'], ['dental clinic', 'four new treatment chairs', 'materials', 'chairs', '재료비', '진료 의자']]), a = r.p([90, 100, 120, 150, 180]) * 1000, b = r.p([2, 3, 4, 5]) * 1000; return { q: `A profitable ${x[0]} needs £${k(a)} to buy ${x[1]}, and £${k(b)} to pay for ${x[2]} until customers pay next month.`, p: [null, [`Recommend a source of finance for the ${x[2]}. Justify your answer.`, `${x[4]}에 맞는 방법을 추천하세요.`],
    [`Compare a bank loan with leasing for the ${x[3]}.`, `${x[5]}를 마련할 때 은행 대출과 리스를 비교하세요.`.replace('밴를', '밴을'), `With a loan, the company owns the ${x[3]}.`, null, null, `The total cost is higher and the company never owns the ${x[3]}.`], null] }; });
  V('hb21', r => { const x = r.p([['toy', 'toys', 'a dangerous toy reached a customer', 'News of a dangerous toy', 'Parents may stop buying', 'dangerous toys do not reach customers', 'safety is essential for toys'], ['car seat', 'seats', 'a faulty child seat reached a customer', 'News of a faulty child seat', 'Parents may stop buying', 'faulty seats do not reach customers', 'safety is essential for child seats'], ['food', 'meals', 'customers became ill after eating a ready meal', 'News of illness', 'Shoppers may stop buying', 'unsafe meals do not reach customers', 'safety is essential for food'], ['electric heater', 'heaters', 'a heater caught fire in a customer’s home', 'News of a fire', 'Households may stop buying', 'dangerous heaters do not reach customers', 'safety is essential for electrical goods'], ['bicycle', 'bicycles', 'the brakes on a new bicycle failed', 'News of a brake failure', 'Cyclists may stop buying', 'dangerous bicycles do not reach customers', 'safety is essential for bicycles']]), p = r.p([3, 4, 5, 6, 7, 9]); return { q: `${/^[aeiou]/.test(x[0]) ? 'An' : 'A'} ${x[0]} company checks its ${x[1]} only at the end of production. ${p}% are thrown away, and last month ${x[2]}.`, p: [null, [null, null, `Throwing away ${p}% of ${x[1]} wastes materials and labour.`, `${x[3]} damages the brand.`, `${x[4]}, so sales fall, and the company may face legal action.`], [null, null, null, `Faults are found early, so less is wasted and ${x[5]}.`, null, `It should introduce TQM because ${x[6]}.`]] }; });
  V('hb23', r => { const x = r.p([['A Korean cosmetics company', 'the UK', 'Refillable bottles reduce waste, and customers who care about the environment may buy more.'], ['A Vietnamese coffee company', 'Germany', 'Paper bags instead of plastic reduce waste, and customers who care about the environment may buy more.'], ['An Italian shoe company', 'Japan', 'Repairing old shoes reduces waste, and customers who care about the environment may buy more.'], ['A Thai snack company', 'Canada', 'Smaller packets use less plastic, and customers who care about the environment may buy more.'], ['A British tea company', 'Korea', 'Tea bags without plastic reduce waste, and customers who care about the environment may buy more.']]); return { q: `${x[0]} wants to enter ${x[1]}. It has little experience abroad and a limited budget.`, p: [null, null, null, [null, null, null, x[2]]] }; });
  V('padb22', r => { const a = r.p([100, 200, 250, 400]), m = r.p([40, 45, 50, 60]), up = r.p([1.2, 1.25, 1.4]), b = a * up, L = [3, 4, 5, 6, 8].filter(d => b * (m - d) / 100 > a * m / 100), d = r.p(L), G = a * m / 100, H = b * (m - d) / 100, f = x => cm(x * 1000); return { q: `Revenue rises from £${f(a)} to £${f(b)} and gross profit rises from £${f(G)} to £${f(H)}.`, p: [[null, null, `${f(G)} / ${f(a)} = ${m}%.`, `${f(H)} / ${f(b)} = ${m - d}%.`, `A fall of ${d} percentage points.`], null] }; });
  V('padb27', r => { const s = r.p([14, 18, 22, 24, 26, 35]), d = r.p([35, 40, 45, 50]), L = [300, 400, 500, 600, 700, 800, 900, 1000, 1100, 1300].filter(c => c < d * s && c > d * s * .5 && c % s), c = r.p(L), b = r.p([20, 25, 30, 35]), q = c / s; return { q: `A £${cm(c)} monthly inspection cuts monthly returns from ${b + d} to ${b}. Each avoided return saves £${s}.`, p: [[null, null, `${d} × £${s} = £${cm(d * s)}.`, `£${cm(d * s)} − £${cm(c)} = £${cm(d * s - c)}.`], [null, null, `${cm(c)} / ${s} = ${Number.isInteger(q * 100) ? q : (Math.floor(q * 100) / 100).toFixed(2) + '…'}`, `At least ${Math.ceil(q)} avoided returns.`]] }; });

  /* ── 화학 ── */
  V('hc2', r => { const m = r.p([
    ['a water molecule', '물', 'Bent, about 104.5°', 'There are 2 bonding pairs and 2 lone pairs.', 'Lone pairs repel more than bonding pairs.'],
    ['an ammonia molecule', '암모니아', 'Pyramidal, about 107°', 'There are 3 bonding pairs and 1 lone pair.', 'The lone pair repels more than the bonding pairs.'],
    ['a methane molecule', '메테인', 'Tetrahedral, 109.5°', 'There are 4 bonding pairs and no lone pairs.', 'The four bonding pairs repel equally and move as far apart as possible.'],
    ['a boron trifluoride molecule', 'BF₃', 'Trigonal planar, 120°', 'There are 3 bonding pairs and no lone pairs on boron.', 'The three bonding pairs repel equally and move as far apart as possible.'],
    ['a carbon dioxide molecule', '이산화탄소', 'Linear, 180°', 'There are two double bonds and no lone pairs on carbon.', 'The two groups of electrons repel equally and move as far apart as possible.'],
    ['an ammonium ion', '암모늄 이온', 'Tetrahedral, 109.5°', 'There are 4 bonding pairs and no lone pairs.', 'The four bonding pairs repel equally and move as far apart as possible.']]);
    const g = r.p([['the halogens increases down the group', '할로젠의 끓는점이 아래로 갈수록', 'The molecules have more electrons down the group.', 'molecules'], ['the noble gases increases down the group', '비활성 기체의 끓는점이 아래로 갈수록', 'The atoms have more electrons down the group.', 'atoms'], ['the straight-chain alkanes increases as the chain becomes longer', '곧은 사슬 알케인의 끓는점이 사슬이 길수록', 'Longer molecules have more electrons and a larger area of contact.', 'molecules']]), s = r.p(['sodium chloride', 'potassium bromide', 'magnesium chloride', 'sodium fluoride', 'calcium chloride']); return { p: [
    [`State and explain the shape of ${m[0]}.`, `${m[1]}의 모양을 설명하세요.`, ...m.slice(2)], [`Explain why the boiling point of ${g[0]}.`, `${g[1]} 높아지는 이유를 쓰세요.`, g[2], `The London forces between ${g[3]} become stronger.`], [`Solid ${s} does not conduct electricity, but molten ${s} does. Explain.`]] }; });
  V('hc4', r => { const x = r.p([
    ['N₂(g) + 3H₂(g) ⇌ 2NH₃(g)   ΔH = −92 kJ mol⁻¹', 'ammonia', 'There are 4 moles of gas on the left and 2 on the right.', 450, 'iron'],
    ['2SO₂(g) + O₂(g) ⇌ 2SO₃(g)   ΔH = −197 kJ mol⁻¹', 'sulfur trioxide', 'There are 3 moles of gas on the left and 2 on the right.', 450, 'vanadium(V) oxide'],
    ['CO(g) + 2H₂(g) ⇌ CH₃OH(g)   ΔH = −91 kJ mol⁻¹', 'methanol', 'There are 3 moles of gas on the left and 1 on the right.', 250, 'copper-based'],
    ['C₂H₄(g) + H₂O(g) ⇌ C₂H₅OH(g)   ΔH = −45 kJ mol⁻¹', 'ethanol', 'There are 2 moles of gas on the left and 1 on the right.', 300, 'phosphoric acid']]); return { q: x[0], p: [
    [`Explain the effect of increasing the pressure on the yield of ${x[1]}.`, null, x[2], null, `The yield of ${x[1]} increases.`], [`Explain why a temperature of about ${x[3]} °C is used, although a lower temperature gives a higher yield.`, `왜 ${x[3]} °C를 쓰는지 설명하세요.`, null, null, `${x[3]} °C is a compromise between rate and yield.`], [`Explain how the ${x[4]} catalyst increases the rate. Does it change the yield?`]] }; });
  V('hc5', r => { const [a, b, c] = r.p([['Propan-1-ol', 'propanal', 'propanoic acid'], ['Ethanol', 'ethanal', 'ethanoic acid'], ['Butan-1-ol', 'butanal', 'butanoic acid'], ['Pentan-1-ol', 'pentanal', 'pentanoic acid']]), B = b[0].toUpperCase() + b.slice(1), ke = r.p(['propanone', 'butanone', 'pentan-3-one']), t = r.p([['Warm with Tollens\' reagent', `${B} gives a silver mirror; ${ke} shows no change.`], ['Warm with Fehling\'s solution', `${B} gives a brick-red precipitate; with ${ke} the solution stays blue.`]]); return { q: `${a} can be converted into ${b} and then into ${c}.`, p: [null,
    [`Explain how the method differs when ${b} is wanted instead of ${c}.`, '알데하이드를 얻을 때 방법이 어떻게 다른가요?', `Distil off the ${b} as it forms.`, `Heat under reflux to make ${c}.`], [`Describe a test to distinguish ${b} from ${ke}.`, null, ...t]] }; });
  V('hc49', r => { const g = r.p([['A scuba tank', 'air', 29], ['A steel cylinder', 'nitrogen', 28], ['A steel cylinder', 'argon', 40], ['A hospital cylinder', 'oxygen', 32]]), Vd = r.p([8, 10, 12, 15]), p = r.p([1.2, 1.5, 1.8, 2]), T = r.p([12, 15, 18, 20]), T2 = r.p([40, 45, 50, 55]), N = p * 1e7 * Vd / 1000 / 8.31 / (T + 273), p2 = p * (T2 + 273) / (T + 273); return { q: `${g[0]} of volume ${Vd}.0 dm³ contains ${g[1]} at ${p.toFixed(2)} × 10⁷ Pa and ${T} °C. The gas is ideal. R = 8.31 J K⁻¹ mol⁻¹. The molar mass of ${g[1]} is ${g[2]} g mol⁻¹.`, p: [
    [null, null, `${Vd} dm³ = ${n(Vd / 1000, 3)} m³ and ${T} °C = ${T + 273} K`, null, `${sf(N)} mol`], [null, null, `${sf(N)} × ${g[2]} = ${sf(+sf(N) * g[2])} g`], [`The temperature rises to ${T2} °C. Calculate the new pressure.`, `${T2} °C가 되면 압력은?`, `p₂ = p₁ × ${F(T2 + 273, T + 273)}`, `${p2.toFixed(2)} × 10⁷ Pa`], null] }; });
  V('padc3', r => { const m = r.p([.25, .5, .75, 1.5, 2, 2.5]), [x, M, y, My, ox, oy] = r.p([['H₂O', 18, 'CO₂', 44, 1, 2], ['CH₃OH', 32, 'SO₂', 64, 1, 2], ['CO', 28, 'SO₃', 80, 1, 3], ['H₂O', 18, 'NO₂', 46, 1, 2]]); return { q: `Compare ${(m * M).toFixed(1)} g of ${x} and ${(m * My).toFixed(1)} g of ${y}. Their molar masses are ${M}.0 and ${My}.0 g mol⁻¹.`, p: [[null, null, ['첫 번째 물질', `${n(m * M)}/${M} = ${m.toFixed(2)} mol.`], ['두 번째 물질', `${n(m * My)}/${My} = ${m.toFixed(2)} mol.`], `Both contain ${m.toFixed(2)} times the Avogadro constant in molecules.`], [null, null, `${x} contains ${m.toFixed(2)} mol of O atoms.`, `${y} contains ${(m * oy).toFixed(2)} mol of O atoms, ${oy === 2 ? 'twice' : 'three times'} as many.`]] }; });
  V('padc23', r => { const b = r(4, 15) * 10 * r.p([-1, -1, 1]), L = [-65, -45, -35, 25, 40, 60, 85].filter(c => c !== b), c = r.p(L), d = c - b, s = x => (x < 0 ? '−' : '+') + Math.abs(x); return { q: `For three states of the same system, ΔH(A → B) = ${s(b)} kJ mol⁻¹ and ΔH(A → C) = ${s(c)} kJ mol⁻¹.`, p: [[null, null, null, `B → A contributes ${s(-b)}.`, `${s(-b)} ${c < 0 ? '−' : '+'} ${Math.abs(c)} = ${s(d)} kJ mol⁻¹.`], [null, null, `C has ${d > 0 ? 'higher' : 'lower'} enthalpy than B.`]] }; });

  /* ── 생물 ── */
  V('hi2', r => { const [a, b] = r.p([[6, 4], [3, 7], [8, 2], [5, 5], [4, 6], [7, 3], [9, 6], [12, 8]]), c = r.p([.1, .2, .3]), d = r.p([.2, .3, .4]), x = c + d * a / (a + b), pl = r.p([['Potato', 'potato'], ['Carrot', 'carrot'], ['Beetroot', 'beetroot'], ['Sweet potato', 'sweet potato']]); return { t: '식물 조각과 삼투', q: `${pl[0]} cylinders were placed in sucrose solutions. In ${n(c)} mol dm⁻³ the mass increased by ${a}%. In ${n(c + d)} mol dm⁻³ it decreased by ${b}%.`, p: [
    [`Explain why the mass increased in the ${n(c)} mol dm⁻³ solution.`, null, `The solution has a higher water potential than the ${pl[1]} cells.`], [`Estimate the concentration that has the same water potential as the ${pl[1]}.`, '이 식물과 수분 퍼텐셜이 같은 농도를 어림하세요.', null, `About ${n(x)} mol dm⁻³`], null] }; });
  V('hi4', r => { const w = r.p([['a runner’s leg muscle', 'After a 400 m race, a runner’s breathing stays fast for several minutes. Explain why.'], ['a cyclist’s leg muscle', 'After a steep climb, a cyclist’s breathing stays fast for several minutes. Explain why.'], ['a swimmer’s arm muscle', 'After a fast race, a swimmer’s breathing stays fast for several minutes. Explain why.'], ['an exercising muscle', 'After hard exercise, breathing stays fast for several minutes. Explain why.'], ['a rower’s back muscle', 'After a sprint finish, a rower’s breathing stays fast for several minutes. Explain why.']]), a = r.p([['Describe how alveoli are adapted for gas exchange.', 'There are many alveoli, giving a large surface area.', 'The walls are one cell thick, so the diffusion distance is short.', 'Blood flow and ventilation maintain a steep concentration gradient.'], ['Explain why oxygen diffuses quickly from the alveoli into the blood.', 'Millions of alveoli give a large surface area for diffusion.', 'The alveolus wall and the capillary wall are each one cell thick, so the distance is short.', 'Fresh air and moving blood keep a steep oxygen gradient.'], ['Describe three features of the lungs that increase the rate of gas exchange.', 'Many alveoli give a large surface area.', 'Thin walls give a short diffusion distance.', 'A good blood supply and ventilation maintain the concentration gradient.']]); return { p: [[a[0], null, ...a.slice(1)], [`Explain how the Bohr effect helps ${w[0]}.`, '보어 효과가 운동하는 근육에 좋은 점을 쓰세요.'], [w[1]]] }; });
  V('hi6', r => { const dry = r.p([['A person runs a marathon on a hot day and drinks very little.'], ['A builder works all day in the sun and drinks very little.'], ['A hiker walks across a desert with only a small bottle of water.'], ['A student eats a large bag of salted crisps and drinks nothing.'], null, null]), wet = r.p(['A student drinks two litres of water in ten minutes.', 'A person drinks several large glasses of water on a cold day.', 'An athlete drinks far more water than they lose as sweat.']); return dry ? { q: dry[0], p: [null, null] } : { t: '물의 양을 맞추는 콩팥', q: wet, p: [
    ['Explain how the body increases the loss of water in urine.', '오줌으로 내보내는 물을 늘리는 과정을 쓰세요.', 'The hypothalamus detects a rise in blood water potential.', 'The pituitary gland releases less ADH.', 'The collecting duct becomes less permeable to water.', 'Less water is reabsorbed, so a large volume of dilute urine is produced.'], [null, null, null, 'When water potential returns to normal, ADH release returns to its usual level.']] }; });
  V('hi25', r => { const a = r.p([['Describe how a dipeptide is formed from two amino acids.', '아미노산 두 개에서 다이펩타이드가 생기는 과정은?', ['축합 반응', 'A condensation reaction removes a molecule of water.'], ['펩타이드 결합', 'A peptide bond forms between the amine group of one amino acid and the carboxyl group of the other.']], ['Describe how a dipeptide is broken down into two amino acids.', '다이펩타이드가 아미노산 두 개로 나뉘는 과정은?', ['가수분해', 'A hydrolysis reaction uses a molecule of water.'], ['끊어지는 결합', 'The peptide bond between the two amino acids is broken.']], ['Explain what is meant by the primary structure of a protein, and name the bond that holds it together.', '단백질의 1차 구조와 그것을 잇는 결합은?', ['1차 구조', 'It is the order of amino acids in the polypeptide chain.'], ['결합', 'Peptide bonds join the amino acids.']]]); return r(0, 1) ? { p: [a, null, null] } : { t: '콜라겐과 효소', q: 'Collagen and amylase are both proteins, but they have very different functions.', p: [a,
    ['Compare the structures of collagen and amylase.', null, 'Collagen is fibrous, while amylase is globular.', 'Collagen has three polypeptide chains twisted together, while amylase has one folded chain.', ['활성 부위', 'Amylase has an active site, but collagen does not.']],
    [null, null, null, ['아밀레이스의 용해성', 'Amylase has hydrophilic R groups on the outside, so it dissolves in saliva.'], ['활성 부위의 모양', 'Its active site has a shape that is complementary to starch, so it can bind starch and break it down.']]] }; });
  V('padbi9', r => { const W = { 2: 'twice', 3: 'three times', 4: 'four times', 5: 'five times' }, a = r.p([2, 3, 4, 5]), t = r.p([2, 3, 4, 5].filter(x => x !== a)), f = a > t, g = (x, y) => y ? g(y, x % y) : x, q = g(a, t), R = `${a / q}${t / q > 1 ? '/' + t / q : ''}`; return { q: `Two model exchange surfaces have equal concentration differences. Surface B has ${W[a]} the area and ${W[t]} the thickness of A.`, p: [[null, null, null, `B/A = ${R} for equal diffusivity.`, f ? `B is ${n(a / t)} times as fast as A.` : `B is about ${n((1 - a / t) * 100, 0)}% slower.`], null] }; });
  V('padbi8', r => { const a = r(5, 15), b = r(2, 4), u = r.p(['units', 'mg', 'cm³']), w = r.p(['A leaf', 'A young plant', 'A piece of pondweed', 'A moss sample']); return { q: `${w} takes up a net ${a} ${u} of CO₂ per hour in light and releases ${b} ${u} per hour in darkness.`, p: [[null, null, null, null, `${a} + ${b} = ${a + b} ${u} per hour.`], [null, null, null, `Both fluxes could be ${b} ${u} per hour.`]] }; });

  /* ── 수학 ── */
  V('hm166', r => { const [b, m] = r.p([[9, 5], [18, 10], [5.4, 3], [3.6, 2], [7.2, 4], [10.8, 6]]), a = r(1, 8) * 10, c = a - 32 * m, [x, f] = r.p([[25, 77], [20, 68], [30, 86], [15, 59]]), rr = r.p([.88, .9, .91, .93, .94, .96]), d = r.p([30, 40, 50, 60]), g = r.p(['ice creams', 'cold drinks', 'swimming tickets', 'sun hats']), y = a + b * x, I = c === 0 ? `y = ${m}f` : `y = ${n(c)} + ${m}f`; return { q: `For ${d} days, x is the midday temperature in °C and y is the number of ${g} sold in a day. The regression line of y on x is y = ${a} + ${b}x, and r = ${rr}. An American manager wants to use f, the temperature in °F, where f = 1.8x + 32.`, p: [
    [`Interpret the value ${b} in this context.`, null, `For each extra 1 °C, y increases by about ${b}.`], [null, null, null, `${b} ÷ 1.8 = ${m}`, I], [null, null, String(rr)], [`Use your new line to estimate y when f = ${f}, and check it with the first line.`, `f = ${f}일 때 y를 어림하고 확인하세요.`, n(y), `x = ${x} gives ${a} + ${n(b * x)} = ${n(y)}`]] }; });
  V('hm167', r => { const [s, N, d] = r.p([[12, 36, 3], [10, 25, 3], [8, 16, 2], [10, 25, 4], [15, 25, 3], [20, 100, 3], [16, 64, 4], [12, 16, 3]]), [w, m, u] = r.p([['a loaf', 800, 'g'], ['a bag of rice', 1000, 'g'], ['a box of cereal', 500, 'g'], ['a tin of beans', 420, 'g'], ['a bag of flour', 1500, 'g']]), q = Math.sqrt(N), z1 = d / s, z2 = d * q / s, lim = (1.96 * s / d) ** 2; return { q: `The mass of ${w} is normally distributed with mean ${m} ${u} and standard deviation ${s} ${u}. A random sample of ${N} is taken, and x̄ is the sample mean.`, p: [
    [null, null, `mean ${m}`, `standard deviation ${s} ÷ √${N} = ${n(s / q)}`], [`Find the probability that one randomly chosen value is more than ${m + d} ${u}.`, `하나를 골랐을 때 ${m + d}보다 클 확률은?`, `z = ${d} ÷ ${s} = ${n(z1, 3)}`, fx(1 - phi(z1), 4)],
    [`Find the probability that x̄ is more than ${m + d} ${u}, and explain the difference.`, `x̄가 ${m + d}보다 클 확률을 구하고 차이를 설명하세요.`, `z = ${d} ÷ ${n(s / q)} = ${n(z2, 3)}`, fx(1 - phi(z2), 4)], [`Find the smallest sample size for which x̄ is within ${d} ${u} of the true mean with probability at least 0.95.`, `x̄가 참 평균에서 ${d} 안에 있을 확률이 0.95가 되는 가장 작은 표본은?`, `1.96 × ${F(s, '√n')} ≤ ${d}`, `n ≥ ${fx(lim, 2)}, so n = ${Math.ceil(lim)}`]] }; });
  V('padm5', r => { const a = r(1, 9), c = r.p([0, 0, 1, 2, 3, 4, 5]), C = c ? ` + ${c}` : ''; return { q: `Let f(x) = (x − ${a})²${C} for x ≥ ${a}.`, p: [[null, null, `x − ${a} = √${c ? `(y − ${c})` : 'y'} since x ≥ ${a}.`, `f⁻¹(x) = ${a} + √${c ? `(x − ${c})` : 'x'}.`, `x ≥ ${c}.`], [null, null, `f(${a - 1}) = f(${a + 1}) = ${1 + c}.`]] }; });
  V('padn8', r => { const [W, m] = r.p([['three', 3], ['four', 4], ['five', 5], ['six', 6]]), p = r.p([.05, .1, .15, .2]), L = [10, 20, 25, 30, 40, 50], c = r.p(L), e = m * p * c, q = n(1 - p), S = { 3: '³', 4: '⁴', 5: '⁵', 6: '⁶' }[m], g = x => Number.isInteger(+x.toFixed(2)) ? n(x) : x.toFixed(2), few = m * p < 1; return { q: `Each of ${W} independent orders has a ${p} probability of a refund. A refund costs £${c}.`, p: [[null, null, `P(no refund) = ${q}${S}.`, `1 − ${q}${S} = ${fx(1 - (1 - p) ** m, 4)}.`], [null, null, `E(X) = ${m} × ${p} = ${n(m * p)}.`, `£${c} × ${n(m * p)} = £${g(e)}.`, few ? `Even a single refund costs £${c}, more than £${g(e)}.` : `Two refunds cost £${2 * c}, more than £${g(e)}.`]] }; });
  V('padt2', r => { const x = r.p([.01, .02, .03, .04, .05]), e = 4 * x ** 3 + x ** 4, p = Math.floor(Math.log10(e)), B = (Math.floor(e / 10 ** p) + 1) * 10 ** p, d = v => v.toFixed(8).replace(/0+$/, ''), nm = r.p(['A sensor reports', 'A machine measures', 'A growth model uses', 'A camera lens has']); return { q: `${nm} a ratio (1 + x)⁴, where x = ${x}.`, p: [null, [`Estimate the ratio. Show that the absolute error is below ${d(B)}.`, `비율을 근사하고 절대 오차가 ${d(B)}보다 작음을 보이세요.`, `${d(1 + 4 * x + 6 * x * x)}.`, null, `${d(e)} is below ${d(B)}.`]] }; });
  V('padt11', r => { const [c, d, u, v, s] = r.p([[1, -2, 2, 1, 5], [2, -1, 1, 2, 5], [1, -3, 3, 1, 10], [1, -1, 1, 1, 2]]), m = r(2, 5), t = r(1, 3), a = m * u - t * c, b = m * v - t * d, D = m * m * s, T = (z, w) => `(${n(z)}${w < 0 ? ' − ' : ' + '}${Math.abs(w) === 1 ? '' : Math.abs(w)}t)²`, o = a * a + b * b, h = 2 * (a * c + b * d); return { q: `A drone follows r = (${n(a)}, ${n(b)}) + t(${n(c)}, ${n(d)}) metres for t ≥ 0.`, p: [[null, null, `${T(a, c)} + ${T(b, d)}.`, `${s}t² − ${-h}t + ${o}.`, `${s}(t − ${t})² + ${D}.`], [null, null, `At t = ${t} the position is (${m * u}, ${m * v}).`, `√${D} = ${m}√${s} m.`]] }; });
  V('padx2', r => { const [a, b, c] = r.p([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [4, 3, 5], [12, 5, 13]]), i = r(1, 4), j = r(2, 6), y = x => x === 1 ? 'i' : x + 'i'; return { p: [[`Test the claim with z = ${a} and w = ${b}i.`, null, `√(${a * a} + ${b * b}) = ${c}.`, `${a} + ${b} = ${a + b}.`, `The claim fails because ${c} ≠ ${a + b}.`], [null, null, `z = ${y(i)} and w = ${y(j)} give ${i + j} on each side.`]] }; });
  V('padx26', r => { const m = r(2, 6), A = r(1, 4), e = m === 2 ? 'e²ˣ' : `e<sup>${m}x</sup>`, B = m * A; return { q: `Consider y″ − ${2 * m}y′ + ${m * m}y = 0, with y(0) = ${A} and y′(0) = 0.`, p: [[null, null, `(m − ${m})² = 0.`, `C${e} would require C = ${A} but then y′(0) = ${B}.`], [null, null, `y = (A + Bx)${e}.`, `A = ${A} and B + ${m}A = 0, so B = −${B}.`, `The exponential never vanishes, so x = ${F(1, m)}.`]] }; });
};

;(window.IEN_GOT = window.IEN_GOT || {}).d7 = '948ad1ff';

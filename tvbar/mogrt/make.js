/* 환승연애·짝 프리미어 템플릿 묶음 만들기: node tvbar/mogrt/make.js <나갈 폴더>
   선·테두리의 점은 웹 화면(hwan.js·hwan-mail.js)의 그리기 함수를 그대로 돌려서 뽑음 */
const fs = require('fs'), vm = require('vm'), P = require('path'), here = P.join(__dirname, '..'), out = process.argv[2];
const win = {}, ctx = vm.createContext({ window: win, Math, Array, String, parseInt });
const grab = (f, at, names) => vm.runInContext(fs.readFileSync(P.join(here, f), 'utf8').replace(at, 'window.I = Object.assign(window.I || {}, {' + names + '}); ' + at), ctx);
grab('hwan-mail.js', 'window.HWANMAIL =', 'RIM, FLAP, LEG1, LEG2, mrnd: rnd, mnz: nz'); ctx.HWANMAIL = win.HWANMAIL; grab('hwan.js', 'window.BAR =', 'rim, nz, rnd');
const I = win.I, nz = I.nz, rnd = I.rnd, R = a => a.flatMap(p => [Math.round(p[0] * 10), Math.round(p[1] * 10)]);
/* 색연필 테두리 한 장: 바깥 둘레 + 거꾸로 돈 안쪽 둘레(가운데가 빔) + 종이 결 구멍. 식은 hwan.js 의 pencil 과 같음 */
const B = { x: 169, y: 1, W: 949, H: 193 };
function ring(v) { const P = 2 * (B.W + B.H) - 56 + 14 * Math.PI, A = [], Z = [], cx = B.x + B.W / 2, cy = B.y + B.H / 2, out = [], mid = t => nz(t / 46, 1) * 1.5 + nz(t / 17, 2) + nz(t / 15, 30 + v) * .75, half = (t, w) => w / 2 * (1 + nz(t / 34, 3) * .3 + nz(t / 13, 4) * .24 + nz(t / 10, 50 + v) * .15), at = (t, d) => { const o = I.rim(B, t); return [o[0] + o[2] * d - cx, o[1] + o[3] * d - cy]; };
  for (let t = 0; t < P; t += 2.6) { const e = Math.min(1, (P - t) / 40), w = I.rim(B, t)[4], m = mid(t) * e + mid(t - P) * (1 - e), h = (half(t, w) * e + half(t - P, w) * (1 - e)) * 1.04; A.push(at(t, m + h + nz(t / 2.6, 70 + v * 4) * .7)); Z.push(at(t, m - h - nz(t / 2.6, 72 + v * 4) * .7)); }
  out.push(R(A), R(Z.reverse()));
  for (let i = v * 9001, n = 0; n < 110; i++) { const t = 45 + rnd(i + .3) * (P - 90), h = half(t, I.rim(B, t)[4]), k = (rnd(i + 7.1) * 2 - 1) * .55; if (rnd(i + 3.3) > .25 + Math.max(0, nz(t / 27, 9)) * .75) continue; n++; const c = at(t, mid(t) + k * h), l = .5 + rnd(i + 5.5) * .8, e = .75 + rnd(i + 9.9) * .35, w = .25 + rnd(i + 4.4) * .2, a = Math.cos(e), b = -Math.sin(e); out.push(R([[c[0] - a * l, c[1] - b * l], [c[0] - b * w, c[1] + a * w], [c[0] + a * l, c[1] + b * l], [c[0] + b * w, c[1] - a * w]])); }
  return out; }
/* 봉투 선 한 줄: brush 와 같은 식을 닫힌 모양 하나로 */
function brush(p, s, v) { const A = [], Z = []; p.forEach((c, i) => { if (i % 2 && i !== p.length - 1) return; const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = -(b[1] - a[1]) / l, y = (b[0] - a[0]) / l, t = i * 4, N = I.mnz, m = N(t / 120, s) * 2.6 + N(t / 46, s + 1) * 1.3 + N(t / 40, s + 20 + v * 3) * 1.6, h = c[2] / 2 * (1 + N(t / 90, s + 2) * .09), e = N(t / 19, s + 300 + v * 3) * 1.1, f = N(t / 19, s + 400 + v * 3) * 1.1; A.push([c[0] + x * (m + h + e), c[1] + y * (m + h + e)]); Z.push([c[0] + x * (m - h - f), c[1] + y * (m - h - f)]); });
  const cap = (a, b) => { const o = [], x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2, r = Math.hypot(a[0] - x, a[1] - y), q = Math.atan2(a[1] - y, a[0] - x); for (let i = 1; i < 8; i++) o.push([x + Math.cos(q - i / 8 * Math.PI) * r, y + Math.sin(q - i / 8 * Math.PI) * r]); return o; }, n = A.length - 1;
  return R([...A, ...cap(A[n], Z[n]), ...Z.slice().reverse(), ...cap(Z[0], A[0])]); }
function badge(v) { const o = []; for (let i = 0; i < 90; i++) { const a = i / 90 * Math.PI * 2, r = 228 + Math.sin(a * 3 + 1) + Math.sin(a * 8 + 2) * 1.2 + Math.sin(a * 13 + I.mrnd(v + 3) * 6) * 1.1 + Math.sin(a * 6 + I.mrnd(v + 9) * 6); o.push([1132 + Math.cos(a) * r, 677 + Math.sin(a) * r]); } return R(o); }
const paper = []; [[1234 - 38, 157 + 38, -90], [1234 - 38, 850 - 38, 0], [188 + 38, 850 - 38, 90], [188 + 38, 157 + 38, 180]].forEach(c => { for (let i = 0; i <= 10; i++) { const a = (c[2] + i * 9) * Math.PI / 180; paper.push([c[0] + Math.cos(a) * 38, c[1] + Math.sin(a) * 38]); } });
const six = f => [0, 1, 2, 3, 4, 5].map(f);
const HW = { title: '환승연애', ns: 1.628, bs: 1.3, ms: .95, nameInk: 112.7, nameD: 0, talkInk: 115.9, nameY: 634,
  fonts: [['NanumSquareR', '나눔스퀘어 R'], ['NanumSquareB', '나눔스퀘어 B'], ['NanumSquareRoundB', '나눔스퀘어라운드 B'], ['LINESeedSansKR-Bold', 'LINE Seed KR Bold'], ['BMJUA', '배민 주아체']],
  talk: [{ n: '주황', f: '#eac0a8', l: '#a06c5c', t: '#543210' }, { n: '분홍', f: '#d08599', l: '#b8476c', t: '#4a1428' }, { n: '파랑', f: '#b0c3d9', l: '#6d93ab', t: '#18224a' }],
  boxes: [{ n: '검정', f: '#000000', o: 47, c: '#e4dfda', s: '"당신의 X는\r당신을 선택하지 않았습니다"' }, { n: '분홍', f: '#d67673', o: 70, c: '#f3ede9', s: '"당신의 X는\r당신을 선택했습니다"' }],
  box: { w: B.W, h: B.H, p: six(ring) }, mail: { paper: R(paper), badge: badge(0), lines: [brush(I.RIM, 11, 0), brush(I.FLAP, 31, 0), brush(I.LEG1, 51, 0), brush(I.LEG2, 71, 0)] } };
const JJ = { title: '짝', fonts: [['NanumGothicExtraBold', '나눔고딕 ExtraBold'], ['Stylish-Regular', '스타일리시'], ['NanumSquareR', '나눔스퀘어 R']] };
/* 한글이 깨지지 않게 모두 \uXXXX 로 */
const T = f => fs.readFileSync(P.join(__dirname, f), 'utf8');
fs.mkdirSync(out, { recursive: true });
[['hwan', HW], ['jjak', JJ]].forEach(([n, D]) => { const js = T('build.jsx.txt').replace('__SHOW__', () => T(n + '.jsx.txt')).replace('var D = __DATA__', () => 'var D = ' + JSON.stringify(D)).replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\/\/.*\n/gm, '').replace(/[^\x00-\x7f]/g, c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0')); fs.writeFileSync(P.join(out, n + '-mogrt.jsx'), js); console.log(n, js.length); });

/* 환승연애 '편지 봉투': 좌표는 방송 캡처(1440×1025)를 잰 것. 색 하나로 봉투 면과 숫자가 같이 바뀌고, 아래로 갈수록 어두워짐. v 는 그림 번호(번호마다 선이 조금씩 달라 꼬물거림) */
(function () {
'use strict';
function rnd(n) { var v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); }
function nz(t, k) { var i = Math.floor(t), f = t - i; f = f * f * (3 - 2 * f); return (rnd(i + k * 977) * (1 - f) + rnd(i + 1 + k * 977) * f) * 2 - 1; }
/* 점들을 부드럽게 이어 4픽셀마다 나눔: [x, y, 굵기] */
function path(p) { var o = [], i, j, n, a, b, z, w; for (i = 0; i < p.length - 1; i++) { a = p[i]; b = p[i + 1]; z = p[i - 1] || a; w = p[i + 2] || b; n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 4)); for (j = 0; j < n; j++) { var t = j / n; o.push([0, 1, 2].map(function (m) { return .5 * (2 * a[m] + (b[m] - z[m]) * t + (2 * z[m] - 5 * a[m] + 4 * b[m] - w[m]) * t * t + (3 * a[m] - z[m] - 3 * b[m] + w[m]) * t * t * t); })); } } o.push(p[p.length - 1]); return o; }
/* 모서리가 있는 선은 곧게 나눔 */
function flat(p) { var o = [], i, j, n; for (i = 0; i < p.length - 1; i++) { var a = p[i], b = p[i + 1]; n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 4)); for (j = 0; j < n; j++) o.push([0, 1, 2].map(function (m) { return a[m] + (b[m] - a[m]) * j / n; })); } o.push(p[p.length - 1]); return o; }
/* 손으로 그은 선: 굵기와 자리가 흔들리고 가장자리가 울퉁불퉁 */
function brush(g, p, s, v) { var A = [], B = [], i, k; p.forEach(function (c, i) { var a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = -(b[1] - a[1]) / l, y = (b[0] - a[0]) / l, t = i * 4, m = nz(t / 120, s) * 2.6 + nz(t / 46, s + 1) * 1.3 + nz(t / 40, s + 20 + v * 3) * 1.6, h = c[2] / 2 * (1 + nz(t / 90, s + 2) * .09), e = nz(t / 19, s + 300 + v * 3) * 1.1, f = nz(t / 19, s + 400 + v * 3) * 1.1; A.push([c[0] + x * (m + h + e), c[1] + y * (m + h + e)]); B.push([c[0] + x * (m - h - f), c[1] + y * (m - h - f)]); });
  for (i = 0; i < A.length - 1; i += 30) { g.beginPath(); for (k = i; k <= Math.min(i + 31, A.length - 1); k++) g.lineTo(A[k][0], A[k][1]); for (k--; k >= i; k--) g.lineTo(B[k][0], B[k][1]); g.fill(); }
  [0, A.length - 1].forEach(function (i) { g.beginPath(); g.arc((A[i][0] + B[i][0]) / 2, (A[i][1] + B[i][1]) / 2, Math.hypot(A[i][0] - B[i][0], A[i][1] - B[i][1]) / 2, 0, 7); g.fill(); }); }
function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function grad(g, l) { var q = g.createLinearGradient(0, 0, 0, 1000); l.forEach(function (o) { q.addColorStop(o[0] / 1000, o[1]); }); return q; }
function mul(h, k) { var n = parseInt(h.slice(1), 16); return 'rgb(' + [n >> 16, n >> 8 & 255, n & 255].map(function (c) { return Math.min(255, Math.round(c * k)); }).join() + ')'; }
/* 봉투 둘레: 위는 굵고 옆은 가늚 */
var RIM = (function () { var l = 114, r = 1163, t = 106, b = 799, R = 46, p = [], i, c = function (x, y, a, w, z) { for (var k = 0; k <= 18; k++) { var q = a + k / 18 * Math.PI / 2; p.push([x + Math.cos(q) * R, y + Math.sin(q) * R, w + (z - w) * k / 18]); } }; for (i = 0; i < 6; i++) p.push([l + R + (r - l - 2 * R) * i / 6, t, 32]); c(r - R, t + R, -Math.PI / 2, 31, 24); for (i = 1; i < 5; i++) p.push([r, t + R + (b - t - 2 * R) * i / 5, 23]); c(r - R, b - R, 0, 23, 27); for (i = 1; i < 6; i++) p.push([r - R - (r - l - 2 * R) * i / 6, b, 28]); c(l + R, b - R, Math.PI / 2, 27, 25); for (i = 1; i < 5; i++) p.push([l, b - R - (b - t - 2 * R) * i / 5, 25]); c(l + R, t + R, Math.PI, 25, 31); return flat(p); })();
var W = function (l, w) { return path(l.map(function (o) { return [o[0], o[1], w]; })); };
var FLAP = W([[126, 156], [210, 216], [280, 264], [350, 313], [420, 362], [490, 413], [560, 461], [598, 484], [632, 492], [668, 485], [704, 465], [770, 418], [840, 369], [910, 318], [980, 264], [1050, 212], [1152, 142]], 26), LEG1 = W([[478, 418], [380, 496], [300, 570], [220, 642], [122, 738]], 21), LEG2 = W([[794, 414], [860, 476], [930, 541], [1000, 606]], 22);
window.HWANMAIL = {
  fonts: ['700 226px WGM2K', '400 300px HWJ'],
  size: function () { return { x: 80, y: 68, w: 1304, h: 860, max: 1.5 }; },
  draw: function (g, S, T, r, v) { var c = S.c2, i, a, R, q, m, t;
    g.fillStyle = grad(g, [[0, mul(c, 1)], [340, mul(c, 1)], [560, mul(c, .87)], [700, mul(c, .74)], [850, mul(c, .64)]]); rr(g, 188, 157, 1046, 693, 38); g.fill();
    g.fillStyle = grad(g, [[100, '#dadad8'], [300, '#d6dfdf'], [450, '#d0dbdb'], [600, '#b5bebc'], [700, '#a2a6a5'], [800, '#959c9a']]);
    brush(g, RIM, 11, v); brush(g, FLAP, 31, v); brush(g, LEG1, 51, v); brush(g, LEG2, 71, v);
    /* 이름: 길면 봉투 안에 들어가게 줄임 */
    t = { font: function () { return '700 226px WGM2K'; }, k: function () { return .9; }, sp: 60, ls: 20 }; a = T.run(g, S.e || '', t); m = Math.min(1, 660 / (a.w || 1)); /* 긴 이름은 동그라미에 가리지 않게 왼쪽으로 */ var cx = Math.min(630, 885 - a.w * m / 2);
    g.save(); g.shadowColor = 'rgba(10,28,26,.6)'; g.shadowBlur = 9 * r; g.shadowOffsetX = 11 * r; g.shadowOffsetY = 13 * r; g.fillStyle = grad(g, [[0, '#dfe2e2'], [540, '#d9dddc'], [740, '#b9bcbc']].map(function (o) { return o; })); q = g.fillStyle; var n = T.cv(g.canvas.width, g.canvas.height), z = n.getContext('2d'); z.setTransform(g.getTransform()); z.fillStyle = '#fff'; z.save(); z.translate(cx - a.w * m / 2, 714 - (1 - m) * 85); z.scale(m, m); T.put(z, a, 0, 0, function (x, h) { x.fillText(h, 0, 0); }); z.restore(); z.globalCompositeOperation = 'source-in'; z.fillStyle = q; z.fillRect(0, 0, 1440, 1025); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(n, 0, 0); g.restore();
    /* 숫자 동그라미 */
    if (!S.n) return;
    g.save(); g.shadowColor = 'rgba(0,0,0,.28)'; g.shadowBlur = 14 * r; g.fillStyle = grad(g, [[440, '#adadac'], [520, '#a6a6a5'], [680, '#8d8d8c'], [840, '#767675'], [910, '#6d6d6c']]); g.beginPath();
    for (i = 0; i < 180; i++) { a = i / 180 * Math.PI * 2; R = 228 + Math.sin(a * 3 + 1) * 1 + Math.sin(a * 8 + 2) * 1.2 + Math.sin(a * 13 + rnd(v + 3) * 6) * 1.1 + Math.sin(a * 6 + rnd(v + 9) * 6) * 1; g.lineTo(1132 + Math.cos(a) * R, 677 + Math.sin(a) * R); } g.closePath(); g.fill(); g.restore();
    g.save(); g.font = '400 300px HWJ'; g.textAlign = 'left'; q = g.measureText(S.n); var l = q.actualBoundingBoxLeft, w = l + q.actualBoundingBoxRight, u = q.actualBoundingBoxAscent, d = q.actualBoundingBoxDescent, k = Math.min(230 / (u + d), 320 / w);
    g.translate(1124 - w * k / 2 + l * k + nz(v * 3.7, 90) * 1.2, 671 + (u - d) * k / 2 + nz(v * 3.7, 91) * 1.2); g.scale(k, k); q = g.createLinearGradient(0, -u, 0, d); q.addColorStop(0, mul(c, 1.14)); q.addColorStop(1, mul(c, .93)); g.lineJoin = 'round'; g.strokeStyle = 'rgba(60,70,68,.35)'; g.lineWidth = 19 / k; g.strokeText(S.n, 0, 0); g.strokeStyle = g.fillStyle = q; g.lineWidth = 13 / k; g.strokeText(S.n, 0, 0); g.fillText(S.n, 0, 0); g.restore(); } };
})();

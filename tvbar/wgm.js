/* 우리 결혼했어요 타이틀바: 로고는 사용자가 준 그림, 나머지는 방송 캡처(1740×510)를 잰 것 */
(function () {
'use strict';
var FACE = '#eba59d', DARK = '#cb5069', INK = '#3a1450', H1 = '#a3187b', LAT = /[\x21-\x7e]/, TX = 1015;
var OP = { font: function (h) { return LAT.test(h) ? '800 162px Pretendard' : '800 139px WGMK'; }, k: function (h) { return LAT.test(h) ? .6 : .62; }, sp: 40, ls: 4,
  /* 영문·숫자는 방송처럼 칸 폭이 거의 같음 */
  cell: function (a, g, t, end) { var x = 0; a.forEach(function (c) { g.font = c.f; var w = c.h === ' ' ? 40 : g.measureText(c.h).width * c.k, l = LAT.test(c.h) && c.h !== ' ', W = l ? Math.max(w, 50) : w; c.x = x + (W - w) / 2; c.l = l; x += W + 6; }); end(x - 2); } };
function parts(g, S, T) { var a = T.run(g, S.a || '', OP), b = T.run(g, S.b || '', OP), xh = TX + a.w + (a.w ? 40 : 0), xb = xh + 62 + 46; return { a: a, b: b, xh: xh, xb: xb, end: Math.max(1180, xb + b.w + 40) }; }
function body(g, x1) { var t = 213, b = 394, r = 66; g.beginPath(); g.moveTo(430, t); g.lineTo(x1 - r, t); g.bezierCurveTo(x1 - r * .4, t, x1, t + r * .42, x1, t + r); g.lineTo(x1, b - r); g.bezierCurveTo(x1, b - r * .42, x1 - r * .4, b, x1 - r, b); g.lineTo(430, b); g.closePath(); }
function heart(g, x, y, w, h) { g.beginPath(); g.moveTo(x + w / 2, y + h * .2); g.bezierCurveTo(x + w * .42, y - h * .04, x + w * .04, y - h * .05, x + w * .01, y + h * .26); g.bezierCurveTo(x - w * .01, y + h * .55, x + w * .36, y + h * .74, x + w / 2, y + h); g.bezierCurveTo(x + w * .64, y + h * .74, x + w * 1.01, y + h * .55, x + w * .99, y + h * .26); g.bezierCurveTo(x + w * .96, y - h * .05, x + w * .58, y - h * .04, x + w / 2, y + h * .2); g.closePath(); }
/* 얼굴 자리(사진을 안 넣었을 때): 방송의 검은 머리 + 물음표 */
function head(g, x, y, w, h) { var P = function (a, b) { return [x + w * a, y + h * b]; }, c = function (a, b, d, e, f, i) { var p = P(a, b), q = P(d, e), r = P(f, i); g.bezierCurveTo(p[0], p[1], q[0], q[1], r[0], r[1]); }, s = P(.5, 0); g.beginPath(); g.moveTo(s[0], s[1]); c(.76, 0, 1, .15, 1, .4); c(1, .6, .88, .74, .76, .87); c(.68, .96, .58, 1, .49, 1); c(.38, 1, .27, .92, .2, .8); c(.17, .75, .13, .74, .1, .74); c(.12, .68, .06, .62, .03, .6); c(.02, .55, 0, .5, 0, .4); c(0, .15, .24, 0, .5, 0); g.closePath(); }
function qm(g, x, y, k) { var p = [[-27, -42, 15], [-27, -56, 13], [-15, -71, 11], [3, -76, 11], [22, -69, 15], [31, -53, 18], [29, -33, 17], [17, -14, 13], [6, 4, 8.5], [2, 20, 6], [1, 31, 5]], i, j, a, b, t, n; g.save(); g.translate(x, y); g.scale(k, k); var q = g.createLinearGradient(0, -90, 0, 36); q.addColorStop(0, '#fffdf0'); q.addColorStop(.45, '#f4eeb2'); q.addColorStop(1, '#e3d873'); g.fillStyle = q;
  for (i = 0; i < p.length - 1; i++) { var z = p[Math.max(0, i - 1)], w = p[Math.min(p.length - 1, i + 2)]; a = p[i]; b = p[i + 1]; for (j = 0; j < 14; j++) { t = j / 14; n = [0, 1, 2].map(function (m) { return .5 * (2 * a[m] + (b[m] - z[m]) * t + (2 * z[m] - 5 * a[m] + 4 * b[m] - w[m]) * t * t + (3 * a[m] - z[m] - 3 * b[m] + w[m]) * t * t * t); }); g.beginPath(); g.arc(n[0], n[1], n[2], 0, 7); g.fill(); } }
  q = g.createRadialGradient(-3, 54, 2, 0, 58, 19); q.addColorStop(0, '#ffb24a'); q.addColorStop(.6, '#f58a1f'); q.addColorStop(1, '#d9660e'); g.fillStyle = q; g.beginPath(); g.arc(1, 58, 17, 0, 7); g.fill(); g.restore(); }
var SC = {};
function slot(g, T, r, u, x, y, w, h) { var i = T.img(u), t = i && T.trim(i), id = [r, x, t ? u : ''].join('|'), L = SC[id], p = 26, ox = p + 60, oy = p + 30;
  if (!L) { L = SC[id] = face(T, r, t, p, ox, oy, w, h); }
  var X = x - ox, Y = y - oy; g.save(); g.shadowColor = 'rgba(70,20,20,.35)'; g.shadowBlur = 5 * r; g.drawImage(L.o, X, Y, L.W, L.H); g.restore(); g.drawImage(L.c, X, Y, L.W, L.H); if (!t) qm(g, x + w * .535, y + h * .5, h / 274); }
function face(T, r, t, p, ox, oy, w, h) { var c = T.cv((w + 2 * p + 120) * r, (h + 2 * p + 60) * r), q = c.getContext('2d'); q.scale(r, r);
  if (!t) { head(q, ox, oy, w, h); q.fillStyle = '#17130f'; q.fill(); }
  else if (t.cut) { var k = Math.min(h / t.h, (w + 24) / t.w), tw = t.w * k, th = t.h * k; q.drawImage(t.c, t.x, t.y, t.w, t.h, ox + (w - tw) / 2, oy + (h - th) / 2, tw, th); }
  else { q.save(); head(q, ox, oy, w, h); q.clip(); var m = Math.max(w / t.w, h / t.h); q.drawImage(t.c, t.x, t.y, t.w, t.h, ox + (w - t.w * m) / 2, oy + (h - t.h * m) / 2, t.w * m, t.h * m); q.restore(); }
  return { c: c, o: T.ring(c, 10 * r, '#fffaf5'), W: c.width / r, H: c.height / r }; }
var LG = {};
function logo(g, T, r) { var i = T.img('wgm.png'); if (!i) return; if (!LG[r]) { var w = 398, h = w * i.naturalHeight / i.naturalWidth, c = T.cv((w + 100) * r, (h + 100) * r), q = c.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(i, 50 * r, 50 * r, w * r, h * r); LG[r] = { c: c, p: T.ring(c, 29 * r, FACE), w: T.ring(c, 9 * r, '#fffdfb'), W: w + 100, H: h + 100 }; }
  var L = LG[r], x = 145 - 50, y = 229 - 50; L.x = x; L.y = y; return L; }
window.BAR = { id: 'wgm', def: { a: '가인', b: 'Mr.?', p1: '', p2: '' }, fonts: ['800 139px WGMK', '800 162px Pretendard'],
  size: function (g, S, T) { return { x: 92, y: 138, w: parts(g, S, T).end + 32 + 24 - 92, h: 346 }; },
  draw: function (g, S, T, r) { var p = parts(g, S, T), e = p.end, i, q, L = logo(g, T, r);
    /* 뒤로 밀린 두께: 오른쪽은 진한 분홍, 아래는 왼쪽으로 갈수록 흰색 */
    q = g.createLinearGradient(520, 0, e + 32, 0); q.addColorStop(0, '#fffdfa'); q.addColorStop(.36, '#fbf0ec'); q.addColorStop(.52, '#eed0cd'); q.addColorStop(.7, '#e2a0aa'); q.addColorStop(.85, '#d8708a'); q.addColorStop(.95, DARK); q.addColorStop(1, DARK); g.fillStyle = q;
    g.save(); g.beginPath(); g.moveTo(600, 394); g.lineTo(546, 429); g.lineTo(e + 100, 429); g.lineTo(e + 100, 0); g.lineTo(600, 0); g.closePath(); g.clip(); for (i = 34; i >= 0; i -= .5) { g.save(); g.translate(i * .94, i); body(g, e); g.fill(); g.restore(); } g.restore();
    q = g.createLinearGradient(0, 213, 0, 394); q.addColorStop(0, '#f6cdbf'); q.addColorStop(.05, '#f0b3a8'); q.addColorStop(.14, FACE); q.addColorStop(1, FACE); g.fillStyle = q; body(g, e); g.fill();
    g.save(); body(g, e); g.clip(); body(g, e); g.strokeStyle = 'rgba(255,240,232,.55)'; g.lineWidth = 7; g.stroke(); g.restore();
    if (L) { g.drawImage(L.p, L.x, L.y, L.W, L.H); g.drawImage(L.w, L.x, L.y, L.W, L.H); g.drawImage(L.c, L.x, L.y, L.W, L.H); }
    slot(g, T, r, S.p1, 578, 180, 196, 256); slot(g, T, r, S.p2, 808, 174, 176, 270);
    /* 이름 ♥ 이름: 흰 테두리 먼저, 글자는 그 위에 */
    g.lineJoin = 'round'; var H = function () { heart(g, p.xh, 264, 62, 94); };
    g.strokeStyle = '#fffaf7'; [[p.a, TX], [p.b, p.xb]].forEach(function (t) { T.put(g, t[0], t[1], 359, function (x, h) { if (LAT.test(h)) x.translate(0, 13); x.lineWidth = 25; x.strokeText(h, 0, 0); }); }); H(); g.lineWidth = 17; g.stroke();
    g.fillStyle = INK; g.strokeStyle = INK; [[p.a, TX], [p.b, p.xb]].forEach(function (t) { T.put(g, t[0], t[1], 359, function (x, h) { if (LAT.test(h)) x.translate(0, 13); else { x.lineWidth = 2; x.strokeText(h, 0, 0); } x.fillText(h, 0, 0); }); });
    H(); g.fillStyle = H1; g.fill(); } };
})();

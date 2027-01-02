/* 환승연애 자막바: 좌표는 방송 캡처(1179×180)를 잰 것. 색 하나로 이름과 선이 같이 바뀜(선은 조금 어둡게) */
(function () {
'use strict';
var NO = { font: function () { return '700 81px HWN'; }, k: function () { return .83; }, sp: 16, ls: 0 }, TO = { font: function () { return '400 77px HWT'; }, k: function () { return 1.07; }, sp: 20, ls: 0 };
function parts(g, S, T) { var n = T.run(g, S.a || '', NO), t = T.run(g, S.b || '', TO), d = n.w - 116; return { n: n, t: t, d: d, end: Math.max(470 + d, 388 + d + t.w + 26) }; }
function line(h) { var n = parseInt(h.slice(1), 16); return 'rgba(' + [(n >> 16) * .885, (n >> 8 & 255) * .9, (n & 255) * .945].map(Math.round).join() + ',.93)'; }
/* 문구 상자: 캡처(1290×285)를 잰 것. 테두리는 손으로 그은 듯 굵기와 자리가 조금씩 흔들리고, 어두운 바탕은 왼쪽·위가 안으로 들어가 있음 */
var BO = { font: function () { return '700 52px HWB'; }, k: function () { return 1.07; }, sp: 20, ls: 0 };
function box(g, S, T) { var L = String(S.t || '').split('\n').map(function (t) { return T.run(g, t, BO); }), w = Math.max.apply(0, L.map(function (l) { return l.w; })), W = Math.max(949, w + 270); return { L: L, x: 169, y: 1, W: W, H: 193 + (Math.max(2, L.length) - 2) * 67, up: L.length === 1 ? 33 : 0 }; }
function wob(s, t) { return Math.sin(t / 23 + s) * .45 + Math.sin(t / 9.7 + s * 2.3) * .22 + Math.sin(t / 61 + s * 1.7) * .6; }
/* 한 변: (x,y)에서 가로나 세로로 n 만큼, 굵기 w, 흔들림 a */
function side(g, x, y, n, v, w, a, s) { var i, p = [], q = []; for (i = 0; i <= n; i += 3) { var e = Math.min(1, i / 14, (n - i) / 14), c = wob(s, i) * a * e, h = w / 2 + wob(s + 4, i) * a * .45 * e; p.push([i, c - h]); q.unshift([i, c + h]); } g.beginPath(); p.concat(q).forEach(function (o, k) { var X = x + (v ? o[1] : o[0]), Y = y + (v ? o[0] : o[1]); k ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.fill(); }
function drawBox(g, S, T, r) { var b = box(g, S, T), x = b.x, y = b.y, X = x + b.W, Y = y + b.H; g.fillStyle = 'rgba(0,0,0,.47)'; g.fillRect(x + 16, y + 14, b.W - 17, b.H - 15);
  g.save(); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 5 * r; var c = T.cv(g.canvas.width, g.canvas.height), q = c.getContext('2d'); q.setTransform(g.getTransform()); q.fillStyle = q.strokeStyle = '#e4dfda';
  side(q, x + 5, y, b.W - 10, 0, 6.5, 1.5, 1); side(q, x + 5, Y, b.W - 10, 0, 6.5, 1.5, 7); side(q, x, y + 5, b.H - 10, 1, 9, .7, 3); side(q, X, y + 5, b.H - 10, 1, 5.5, .6, 5);
  q.lineCap = 'round'; [[x, y, 1, 1, 8], [X, y, -1, 1, 5.5], [x, Y, 1, -1, 7.5], [X, Y, -1, -1, 5.5]].forEach(function (o) { q.lineWidth = o[4]; q.beginPath(); q.moveTo(o[0], o[1] + o[3] * 7); q.quadraticCurveTo(o[0], o[1], o[0] + o[2] * 7, o[1]); q.stroke(); });
  b.L.forEach(function (l, i) { T.put(q, l, x + (b.W - l.w) / 2 + 1, 82 + b.up + i * 67, function (z, h) { z.fillText(h, 0, 0); z.lineWidth = 1.5; z.lineJoin = 'round'; z.strokeText(h, 0, 0); }); });
  g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(c, 0, 0); g.restore(); }
window.BAR = { id: 'hwan', def: { m: 'name', t: '"당신의 X는\n당신을 선택하지 않았습니다"', a: '유식', b: '뭘 알려줘야 되지?', c: '#dae6ea' }, fonts: ['700 81px HWN', '400 77px HWT', '700 52px HWB'],
  size: function (g, S, T) { if (S.m === 'box') { var b = box(g, S, T); return { x: b.x - 15, y: -14, w: b.W + 30, h: b.H + 30 }; } return { x: 130, y: 6, w: parts(g, S, T).end + 15 - 130, h: 138 }; },
  draw: function (g, S, T, r) { if (S.m === 'box') return drawBox(g, S, T, r); var p = parts(g, S, T), d = p.d;
    g.strokeStyle = line(S.c); g.lineWidth = 4.6; g.lineJoin = 'round'; g.beginPath(); g.moveTo(145, 24); g.lineTo(274 + d, 24); g.bezierCurveTo(312 + d, 24, 325 + d, 42, 337 + d, 70); g.bezierCurveTo(351 + d, 103, 363 + d, 129, 412 + d, 129); g.lineTo(p.end, 129); g.stroke();
    [[p.n, 171, 109, S.c, 1.6], [p.t, 388 + d, 99, '#fff', 1.1]].forEach(function (t) {
      [[7, .55], [3, .5]].forEach(function (s) { g.save(); g.shadowColor = 'rgba(20,20,28,' + s[1] + ')'; g.shadowBlur = s[0] * r; g.shadowOffsetX = g.shadowOffsetY = 1 * r; T.put(g, t[0], t[1], t[2], function (x, h) { x.fillStyle = t[3]; x.fillText(h, 0, 0); }); g.restore(); });
      T.put(g, t[0], t[1], t[2], function (x, h) { x.fillStyle = x.strokeStyle = t[3]; x.lineWidth = t[4]; x.fillText(h, 0, 0); x.strokeText(h, 0, 0); }); }); } };
})();

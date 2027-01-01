/* 환승연애 자막바: 좌표는 방송 캡처(1179×180)를 잰 것. 색 하나로 이름과 선이 같이 바뀜(선은 조금 어둡게) */
(function () {
'use strict';
var NO = { font: function () { return '700 81px HWN'; }, k: function () { return .83; }, sp: 16, ls: 0 }, TO = { font: function () { return '400 77px HWT'; }, k: function () { return 1.07; }, sp: 20, ls: 0 };
function parts(g, S, T) { var n = T.run(g, S.a || '', NO), t = T.run(g, S.b || '', TO), d = n.w - 116; return { n: n, t: t, d: d, end: Math.max(470 + d, 388 + d + t.w + 26) }; }
function line(h) { var n = parseInt(h.slice(1), 16); return 'rgba(' + [(n >> 16) * .885, (n >> 8 & 255) * .9, (n & 255) * .945].map(Math.round).join() + ',.93)'; }
window.BAR = { id: 'hwan', def: { a: '유식', b: '뭘 알려줘야 되지?', c: '#dae6ea' }, fonts: ['700 81px HWN', '400 77px HWT'],
  size: function (g, S, T) { return { x: 130, y: 6, w: parts(g, S, T).end + 15 - 130, h: 138 }; },
  draw: function (g, S, T, r) { var p = parts(g, S, T), d = p.d;
    g.strokeStyle = line(S.c); g.lineWidth = 4.6; g.lineJoin = 'round'; g.beginPath(); g.moveTo(145, 24); g.lineTo(274 + d, 24); g.bezierCurveTo(312 + d, 24, 325 + d, 42, 337 + d, 70); g.bezierCurveTo(351 + d, 103, 363 + d, 129, 412 + d, 129); g.lineTo(p.end, 129); g.stroke();
    [[p.n, 171, 109, S.c, 1.6], [p.t, 388 + d, 99, '#fff', 1.1]].forEach(function (t) {
      [[7, .55], [3, .5]].forEach(function (s) { g.save(); g.shadowColor = 'rgba(20,20,28,' + s[1] + ')'; g.shadowBlur = s[0] * r; g.shadowOffsetX = g.shadowOffsetY = 1 * r; T.put(g, t[0], t[1], t[2], function (x, h) { x.fillStyle = t[3]; x.fillText(h, 0, 0); }); g.restore(); });
      T.put(g, t[0], t[1], t[2], function (x, h) { x.fillStyle = x.strokeStyle = t[3]; x.lineWidth = t[4]; x.fillText(h, 0, 0); x.strokeText(h, 0, 0); }); }); } };
})();

/* 환승연애 '말자막바': 좌표는 방송 캡처(1921×1081)를 잰 것. 반투명 알약 + 이름 칸을 돌아 S자로 넘어가는 점선 한 줄. 색은 방송의 세 가지 */
(function () {
'use strict';
var COL = { orange: ['rgba(234,192,168,.55)', '#a06c5c', '#543210'], pink: ['rgba(208,133,153,.55)', '#b8476c', '#4a1428'], blue: ['rgba(176,195,217,.55)', '#6d93ab', '#18224a'] }, Y = 692, B = 763, M = 727.5, L = 247;
var NO = { font: function () { return '700 58px HWN'; }, k: function () { return .76; }, sp: 12, ls: 0 }, TO = { font: function () { return '400 54px HWT'; }, k: function () { return 1.02; }, sp: 16, ls: 0 };
function parts(g, S, T) { var n = T.run(g, S.a3 || '', NO), t = T.run(g, S.b3 || '', TO), d = Math.max(-60, n.w - 122), x0 = 492 + d, e = Math.max(1674, x0 + t.w + 90); return { n: n, t: t, d: d, e: e, x: (464 + d + e - t.w) / 2 }; }
window.HWANTALK = {
  size: function (g, S, T) { return { x: L - 8, y: Y - 8, w: parts(g, S, T).e + 8 - L + 8, h: B - Y + 16 }; },
  draw: function (g, S, T) { var p = parts(g, S, T), c = COL[S.g3] || COL.orange, d = p.d, e = p.e, r = (B - Y) / 2;
    g.beginPath(); g.moveTo(L + r, Y); g.lineTo(e - r, Y); g.arc(e - r, M, r, -Math.PI / 2, Math.PI / 2); g.lineTo(L + r, B); g.arc(L + r, M, r, Math.PI / 2, Math.PI * 1.5); g.closePath(); g.fillStyle = c[0]; g.fill();
    g.beginPath(); g.moveTo(436 + d, Y); g.lineTo(L + r, Y); g.arc(L + r, M, r, Math.PI * 1.5, Math.PI / 2, true); g.lineTo(403 + d, B); g.bezierCurveTo(434 + d, B, 443 + d, 744, 449 + d, M); g.bezierCurveTo(455 + d, 710, 463 + d, Y, 492 + d, Y); g.lineTo(e - r, Y); g.arc(e - r, M, r, -Math.PI / 2, Math.PI / 2); g.lineTo(462 + d, B); g.strokeStyle = c[1]; g.lineWidth = 1.8; g.setLineDash([18, 8.5]); g.stroke(); g.setLineDash([]);
    T.put(g, p.n, 291, 746, function (x, h) { x.fillStyle = c[2]; x.fillText(h, 0, 0); });
    T.put(g, p.t, p.x, 745, function (x, h) { x.fillStyle = x.strokeStyle = '#000'; x.lineWidth = .7; x.fillText(h, 0, 0); x.strokeText(h, 0, 0); }); } };
})();

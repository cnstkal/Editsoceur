/* 이혼숙려캠프 타이틀바: 로고는 사용자가 준 그림, 나머지는 방송 캡처(1560×510)를 잰 것 */
(function () {
'use strict';
var BG = '#fdf0e4', DK = '#3d1e21', X0 = 555, TX = 587, OP = { font: function (h) { return /[,.]/.test(h) ? '800 84px Pretendard' : '400 97px CampK'; }, k: function (h) { return /[,.]/.test(h) ? 1 : .876; }, sp: 26, ls: 0 };
function parts(g, S, T) { var a = T.run(g, S.a || '', OP), b = T.run(g, S.b || '', OP); return { a: a, b: b, e1: a.w ? TX + a.w + 50 : 0, e2: b.w ? TX + b.w + 26 : 0 }; }
/* 주아체를 살짝 얇게 깎아 방송 글자 굵기에 맞춤 */
function text(g, T, r, run, y, col) { if (!run.w) return; var c = T.cv((run.w + 20) * r, 120 * r), q = c.getContext('2d'); q.scale(r, r); q.fillStyle = col; q.lineJoin = 'round'; T.put(q, run, 10, 90, function (x, h) { x.fillText(h, 0, 0); }); q.globalCompositeOperation = 'destination-out'; q.lineWidth = 1.5; T.put(q, run, 10, 90, function (x, h) { x.strokeText(h, 0, 0); }); g.drawImage(c, TX - 10, y - 90, c.width / r, c.height / r); }
window.BAR = { id: 'camp', def: { a: '규칙 부부, 남편의 문제점', b: '남편은 뼛속까지 원가족 편' }, fonts: ['400 97px CampK', '800 84px Pretendard'],
  size: function (g, S, T) { var p = parts(g, S, T), e = Math.max(540, p.e1, p.e2 ? p.e2 + 62 : 0); return { x: 36, y: 40, w: e + 24 - 36, h: 410 }; },
  draw: function (g, S, T, r) { var p = parts(g, S, T), i = T.img('camp.png'); g.imageSmoothingQuality = 'high';
    if (i) g.drawImage(i, 59, 61, 459, 459 * i.naturalHeight / i.naturalWidth);
    if (p.e2) { g.fillStyle = DK; g.beginPath(); g.moveTo(X0, 192); g.lineTo(p.e2, 192); g.lineTo(p.e2 + 62, 250); g.lineTo(p.e2, 308); g.lineTo(X0, 308); g.closePath(); g.fill(); }
    if (p.e1) { g.fillStyle = BG; g.fillRect(X0, 74.5, p.e1 - X0, 117.5); }
    text(g, T, r, p.a, 166, DK); text(g, T, r, p.b, 283, '#ffeee9'); } };
})();

/* 우리 결혼했어요(최신) 타이틀바: 로고는 사용자가 준 그림, 나머지는 방송 캡처(1360×440)를 잰 것 */
(function () {
'use strict';
var TX = 549, OP = { font: function () { return '700 133px WGM2K'; }, k: function () { return .83; }, sp: 38, ls: 0 };
function parts(g, S, T) { var a = T.run(g, S.a || '', OP), b = T.run(g, S.b || '', OP), xb = TX + a.w + (a.w ? 36 : 0); return { a: a, b: b, xb: xb, end: Math.max(620, (b.w ? xb + b.w : TX + a.w) + 22) }; }
window.BAR = { id: 'wgm2', def: { a: '긴장폭발', b: '첫대면' }, fonts: ['700 133px WGM2K'],
  size: function (g, S, T) { return { x: 160, y: 50, w: parts(g, S, T).end + 27 + 22 - 160, h: 350 }; },
  draw: function (g, S, T, r) { var p = parts(g, S, T), e = p.end, i = T.img('wgm2.png'), q = g.createLinearGradient(0, 141, 0, 284);
    q.addColorStop(0, '#a90060'); q.addColorStop(.035, '#b5006a'); q.addColorStop(.07, '#cd0072'); q.addColorStop(.5, '#d6007b'); q.addColorStop(.93, '#cb0070'); q.addColorStop(.97, '#b3005f'); q.addColorStop(1, '#a90060');
    g.fillStyle = q; g.fillRect(400, 141, e - 400, 143); g.fillStyle = '#b3005f'; g.fillRect(e - 4, 141, 4, 143);
    q = g.createLinearGradient(e, 0, e + 27, 0); q.addColorStop(0, '#c3aef8'); q.addColorStop(.35, '#b0bcf7'); q.addColorStop(1, '#a9c6ee'); g.fillStyle = q; g.fillRect(e, 141, 27, 143);
    g.save(); g.shadowColor = 'rgba(120,0,55,.75)'; g.shadowBlur = 5 * r; g.shadowOffsetX = 2 * r; g.shadowOffsetY = 2 * r;
    [[p.a, TX, '#fff4fc'], [p.b, p.xb, '#fff31c']].forEach(function (t) { T.put(g, t[0], t[1], 260, function (x, h) { x.fillStyle = t[2]; x.fillText(h, 0, 0); }); }); g.restore();
    if (i) { g.save(); g.imageSmoothingQuality = 'high'; g.shadowColor = 'rgba(60,20,40,.28)'; g.shadowBlur = 5 * r; g.drawImage(i, 180, 71, 342, 342 * i.naturalHeight / i.naturalWidth); g.restore(); } } };
})();

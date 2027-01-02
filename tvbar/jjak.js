/* 짝(SBS) 자막: 방송 캡처(640×360)를 재서 3배(1920 화면)로 옮긴 좌표. 종류 talk 인터뷰, photo 인터뷰+사진, call 전화 통화 */
(function () {
'use strict';
var BK = '#14130d', YE = '#fdfe9f', PU = '#e58ae9';
function F(s, k, sp) { return { font: function () { return '800 ' + s + 'px JJG'; }, k: function () { return k; }, sp: sp || 12, ls: 0 }; }
var NA = F(43, .95), JO = F(43, .9), CA = F(43, .985), SM = F(36, .96), SU = { font: function () { return '400 91px JJS'; }, k: function () { return .96; }, sp: 27, ls: -3 };
function black(x, h) { x.fillStyle = BK; x.fillText(h, 0, 0); }
function parts(g, S, T) { var p = { c: T.run(g, S.p || '', SU), s: T.run(g, S.t || '', SU) }, b = S.m === 'call' ? [[S.c1, CA], [S.c2, SM], [S.c3, CA]] : [[S.a, NA], [S.b, JO]]; p.b = b.map(function (o) { return T.run(g, o[0] || '', o[1]); });
  if (S.m === 'call') { p.x = [425]; p.x[1] = p.x[0] + p.b[0].w + (p.b[1].w ? 3 : 0); p.x[2] = p.x[1] + p.b[1].w + (p.b[2].w ? 12 : 0); p.e = p.x[2] + p.b[2].w + 14; }
  else { p.x = [384, 384 + p.b[0].w + 21]; p.d = 384 + p.b[0].w + 8.5; p.e = p.b[1].w ? p.x[1] + p.b[1].w + 11 : p.d; }
  p.w = p.c.w + p.s.w; return p; }
function rect(g, x, y, e, b, c) { g.fillStyle = c; g.strokeStyle = BK; g.lineWidth = 4.2; g.lineJoin = 'miter'; g.beginPath(); g.rect(x, y, e - x, b - y); g.fill(); g.stroke(); }
function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function phone(g, r) { g.save(); g.translate(374, 797); g.rotate(.222); g.save(); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 8 * r; rr(g, -35, -72, 70, 144, 16); g.fillStyle = '#121212'; g.fill(); g.restore();
  var q = g.createLinearGradient(-32, -70, 32, 70); q.addColorStop(0, '#f4f1f4'); q.addColorStop(.5, '#d6d3da'); q.addColorStop(1, '#bcbac8'); rr(g, -32, -69, 64, 138, 13); g.fillStyle = q; g.fill(); q = g.createLinearGradient(0, -50, 0, 50); q.addColorStop(0, '#0a0d14'); q.addColorStop(.7, '#07080c'); q.addColorStop(1, '#1b1e1e'); g.fillStyle = q; g.fillRect(-28, -50, 56, 100);
  g.fillStyle = '#8d8a94'; rr(g, -7, -62, 14, 3.4, 1.6); g.fill(); g.fillStyle = '#2a2a30'; [[-14, -57], [13, -57]].forEach(function (c) { g.beginPath(); g.arc(c[0], c[1], 2.2, 0, 7); g.fill(); }); g.fillStyle = '#a9a7b4'; rr(g, -9, 56, 18, 6.5, 3); g.fill(); g.restore(); }
function card(g, S, T) { var i = T.img(S.ph), w = 322, h = 443, k, a; g.save(); rr(g, 378, 327, w, h, 16); g.clip(); g.fillStyle = '#c9cdd3'; g.fillRect(378, 327, w, h);
  if (i) { k = Math.max(w / i.naturalWidth, h / i.naturalHeight); g.imageSmoothingQuality = 'high'; g.drawImage(i, 378 + (w - i.naturalWidth * k) / 2, 327 + (h - i.naturalHeight * k) / 2, i.naturalWidth * k, i.naturalHeight * k); }
  else { g.fillStyle = '#9aa0aa'; g.beginPath(); g.arc(539, 505, 74, 0, 7); g.fill(); g.beginPath(); g.ellipse(539, 752, 138, 142, 0, 0, 7); g.fill(); }
  if (S.n) { g.fillStyle = 'rgba(186,101,113,.94)'; g.beginPath(); for (k = 0; k < 5; k++) { a = (-78 + k * 72) * Math.PI / 180; g.moveTo(474 + Math.cos(a) * 42 + 38, 681 + Math.sin(a) * 36); g.arc(474 + Math.cos(a) * 42, 681 + Math.sin(a) * 36, 38, 0, 7); } g.fill(); }
  g.restore(); rr(g, 378, 327, w, h, 16); g.strokeStyle = '#fbf7f8'; g.lineWidth = 5.4; g.stroke();
  if (!S.n) return; var m = /^([0-9]+)([\s\S]*)$/.exec(S.n) || ['', '', S.n], x = 420, u; g.save(); g.fillStyle = '#fff'; g.shadowColor = 'rgba(70,20,30,.5)'; g.shadowBlur = 6;
  [[m[1], 108, 1.08, 720], [m[2], 64, 1, 716]].forEach(function (o) { if (!o[0]) return; g.save(); g.font = '400 ' + o[1] + 'px JJL'; u = g.measureText(o[0]).width * o[2]; g.translate(x, o[3]); g.scale(o[2], 1); g.fillText(o[0], 0, 0); g.restore(); x += u + 2; }); g.restore(); }
window.BAR = { id: 'jjak', def: { m: 'talk', a: '남자 4호', b: '제과회사 대표 아들', p: '2호', t: '분도 괜찮은 것 같고요', n: '2호', ph: '', c1: '남자 5호', c2: '(국가대표)', c3: '아버지와 통화' }, fonts: ['800 43px JJG', '400 91px JJS', '400 108px JJL'],
  size: function (g, S, T) { var p = parts(g, S, T), y = S.m === 'photo' ? 312 : S.m === 'call' ? 700 : 778, x = S.m === 'call' ? 306 : 360; return { x: x, y: y, w: Math.max(p.e + 20, p.w ? 380 + p.w + 24 : 0, S.m === 'photo' ? 716 : 0) - x, h: 976 - y }; },
  draw: function (g, S, T, r) { var p = parts(g, S, T), y = 838;
    if (S.m === 'photo') card(g, S, T);
    if (S.m === 'call') { rect(g, 385, 792, p.e, 852, YE); p.b.forEach(function (b, i) { T.put(g, b, p.x[i], y - (i === 1 ? 2 : 0), black); }); phone(g, r); }
    else { if (p.b[0].w) rect(g, 376.5, 794.5, p.d, 852.5, '#fff'); if (p.b[1].w) rect(g, p.d, 794.5, p.e, 852.5, YE); p.b.forEach(function (b, i) { T.put(g, b, p.x[i], y, black); }); }
    /* 대사: 검은 둘레 + 그림자, 글자는 살짝 굵게 */
    g.save(); g.lineJoin = 'round'; var all = [[p.c, 375, PU], [p.s, 375 + p.c.w + (p.c.w ? -4 : 0), '#fff']];
    g.shadowColor = 'rgba(0,0,0,.75)'; g.shadowBlur = 7 * r; g.shadowOffsetX = g.shadowOffsetY = 2 * r; all.forEach(function (o) { T.put(g, o[0], o[1], 942, function (x, h) { x.strokeStyle = BK; x.lineWidth = 9; x.strokeText(h, 0, 0); }); });
    g.shadowColor = 'transparent'; all.forEach(function (o) { T.put(g, o[0], o[1], 942, function (x, h) { x.fillStyle = x.strokeStyle = o[2]; x.lineWidth = .8; x.fillText(h, 0, 0); x.strokeText(h, 0, 0); }); }); g.restore(); } };
})();

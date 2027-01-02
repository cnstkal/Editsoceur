/* 환승연애 자막바: 좌표는 방송 캡처(1179×180)를 잰 것. 색 하나로 이름과 선이 같이 바뀜(선은 조금 어둡게) */
(function () {
'use strict';
var NO = { font: function () { return '700 81px HWN'; }, k: function () { return .83; }, sp: 16, ls: 0 }, TO = { font: function () { return '400 77px HWT'; }, k: function () { return 1.07; }, sp: 20, ls: 0 };
function parts(g, S, T) { var n = T.run(g, S.a || '', NO), t = T.run(g, S.b || '', TO), d = n.w - 116; return { n: n, t: t, d: d, end: Math.max(470 + d, 388 + d + t.w + 26) }; }
function line(h) { var n = parseInt(h.slice(1), 16); return 'rgba(' + [(n >> 16) * .885, (n >> 8 & 255) * .9, (n & 255) * .945].map(Math.round).join() + ',.93)'; }
/* 문구 상자: 캡처(1290×285)를 잰 것. 테두리는 색연필로 그은 느낌(사용자 요청)이고, 어두운 바탕은 왼쪽·위가 안으로 들어가 있음 */
var BO = { font: function () { return '700 52px HWB'; }, k: function () { return 1.07; }, sp: 20, ls: 0 };
function box(g, S, T) { var L = String((S.m === 'box2' ? S.t2 : S.t) || '').split('\n').map(function (t) { return T.run(g, t, BO); }), w = Math.max.apply(0, L.map(function (l) { return l.w; })), W = Math.max(949, w + 270); return { L: L, x: 169, y: 1, W: W, H: 193 + (Math.max(2, L.length) - 2) * 67, up: L.length === 1 ? 33 : 0 }; }
/* 늘 같은 모양이 나오는 난수와 부드러운 흔들림(-1~1) */
function rnd(n) { var v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); }
function nz(t, k) { var i = Math.floor(t), f = t - i; f = f * f * (3 - 2 * f); return (rnd(i + k * 977) * (1 - f) + rnd(i + 1 + k * 977) * f) * 2 - 1; }
/* 네모 둘레를 따라 t 만큼 간 자리: [x, y, 바깥쪽 방향 x, y, 그 변의 굵기] */
function rim(b, t) { var R = 7, w = b.W - 2 * R, h = b.H - 2 * R, q = R * Math.PI / 2, L = [w, q, h, q, w, q, h, q], i = 0, W = [6.6, 5.8, 5.6, 6, 6.6, 7.6, 8.8, 7.8], X = b.x, Y = b.y, a; t = (t % (2 * w + 2 * h + 4 * q) + 2 * w + 2 * h + 4 * q) % (2 * w + 2 * h + 4 * q); while (i < 7 && t > L[i]) { t -= L[i]; i++; }
  if (i === 0) return [X + R + t, Y, 0, -1, W[0]]; if (i === 2) return [X + b.W, Y + R + t, 1, 0, W[2]]; if (i === 4) return [X + b.W - R - t, Y + b.H, 0, 1, W[4]]; if (i === 6) return [X, Y + b.H - R - t, -1, 0, W[6]];
  a = t / R + (i - 3) / 2 * Math.PI / 2; var c = Math.cos(a), n = Math.sin(a), ox = i < 4 ? X + b.W - R : X + R, oy = i === 1 || i === 7 ? Y + R : Y + b.H - R; return [ox + c * R, oy + n * R, c, n, W[i]]; }
/* v: 그림 번호. 번호마다 흔들림이 조금씩 달라 번갈아 보이면 테두리가 꼬물거림(사용자 요청)
   색연필 테두리: 손이 흔들린 선, 눌러 그어 굵기가 들쭉날쭉, 가장자리는 거칠고 군데군데 종이 결이 빔 */
function pencil(g, b, v) { var P = 2 * (b.W + b.H) - 56 + 14 * Math.PI, k, t, i, A, B, o, c, h;
  function mid(t) { return nz(t / 46, 1) * 1.5 + nz(t / 17, 2) * 1 + nz(t / 15, 30 + v) * .75; }
  function half(t, w) { return w / 2 * (1 + nz(t / 34, 3) * .3 + nz(t / 13, 4) * .24 + nz(t / 10, 50 + v) * .15); }
  function at(t, d) { o = rim(b, t); return [o[0] + o[2] * d, o[1] + o[3] * d]; }
  /* 두 번 그은 선: 한 번은 굵게, 한 번은 살짝 어긋나게 얇게 */
  [[0, 1, 0], [1, .42, 1.5]].forEach(function (s) { A = []; B = []; for (t = 0; t <= P + 9; t += .9) { o = rim(b, t); c = mid(t) + (s[0] ? nz(t / 70, 8) * s[2] * 1.9 : 0); h = half(t + s[0] * 300, o[4]) * s[1]; A.push(at(t, c + h + nz(t / 2.6, 70 + v * 4 + s[0]) * .6 + nz(t / .9, 15) * .3)); B.push(at(t, c - h - nz(t / 2.6, 72 + v * 4 + s[0]) * .6 - nz(t / .9, 16) * .3)); }
    g.globalAlpha = s[0] ? .8 : 1; for (i = 0; i < A.length - 1; i += 60) { g.beginPath(); for (k = i; k <= Math.min(i + 61, A.length - 1); k++) g.lineTo(A[k][0], A[k][1]); for (k--; k >= i; k--) g.lineTo(B[k][0], B[k][1]); g.fill(); } });
  g.globalAlpha = 1;
  /* 종이 결: 선을 따라 비스듬한 작은 틈을 지움. 가장자리일수록, 살살 그은 곳일수록 많음 */
  g.save(); g.globalCompositeOperation = 'destination-out'; g.lineCap = 'round'; var z = v * 9001; for (i = z; i < z + P * 2.4; i++) { t = rnd(i + .3) * P; o = rim(b, t); h = half(t, o[4]); k = rnd(i + 7.1) * 2 - 1; c = Math.abs(k); if (rnd(i + 3.3) > .05 + c * c * c * .4 + Math.max(0, nz(t / 27, 9) - .25) * .45) continue; A = at(t, mid(t) + k * h * 1.1); var l = .5 + rnd(i + 5.5) * 1.9, e = .75 + rnd(i + 9.9) * .35; g.globalAlpha = .25 + rnd(i + 2.2) * .5; g.lineWidth = .4 + rnd(i + 4.4) * .6; g.beginPath(); g.moveTo(A[0] - Math.cos(e) * l, A[1] + Math.sin(e) * l); g.lineTo(A[0] + Math.cos(e) * l, A[1] - Math.sin(e) * l); g.stroke(); } g.restore(); }
function drawBox(g, S, T, r, v) { var b = box(g, S, T), x = b.x, y = b.y, X = x + b.W, Y = y + b.H; g.fillStyle = S.m === 'box2' ? 'rgba(214,118,115,.7)' : 'rgba(0,0,0,.47)'; g.fillRect(x + 16, y + 14, b.W - 17, b.H - 15);
  g.save(); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 5 * r; var c = T.cv(g.canvas.width, g.canvas.height), q = c.getContext('2d'); q.setTransform(g.getTransform()); q.fillStyle = q.strokeStyle = S.m === 'box2' ? '#f3ede9' : '#e4dfda';
  pencil(q, b, v);
  b.L.forEach(function (l, i) { T.put(q, l, x + (b.W - l.w) / 2 + 1, 82 + b.up + i * 67, function (z, h) { z.fillText(h, 0, 0); z.lineWidth = 1.5; z.lineJoin = 'round'; z.strokeText(h, 0, 0); }); });
  g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(c, 0, 0); g.restore(); }
window.BAR = { id: 'hwan', def: { m: 'name', sec: '3', t2: '"당신의 X는\n당신을 선택했습니다"', e: '창진', n: '1', c2: '#5c8682', a3: '김환승', b3: '이것은 환승연애 말자막바입니다', g3: 'orange', t: '"당신의 X는\n당신을 선택하지 않았습니다"', a: '유식', b: '뭘 알려줘야 되지?', c: '#dae6ea' }, fonts: ['700 81px HWN', '400 77px HWT', '700 52px HWB'].concat(HWANMAIL.fonts),
  size: function (g, S, T) { if (S.m === 'talk') return HWANTALK.size(g, S, T); if (S.m === 'mail') return HWANMAIL.size(); if (/^box/.test(S.m)) { var b = box(g, S, T); return { x: b.x - 15, y: -14, w: b.W + 30, h: b.H + 30 }; } return { x: 130, y: 6, w: parts(g, S, T).end + 15 - 130, h: 138 }; },
  film: { n: 6, fps: 8 },
  draw: function (g, S, T, r, v) { if (S.m === 'talk') return HWANTALK.draw(g, S, T); if (S.m === 'mail') return HWANMAIL.draw(g, S, T, r, v); if (/^box/.test(S.m)) return drawBox(g, S, T, r, v); var p = parts(g, S, T), d = p.d;
    g.strokeStyle = line(S.c); g.lineWidth = 4.6; g.lineJoin = 'round'; g.beginPath(); g.moveTo(145, 24); g.lineTo(274 + d, 24); g.bezierCurveTo(312 + d, 24, 325 + d, 42, 337 + d, 70); g.bezierCurveTo(351 + d, 103, 363 + d, 129, 412 + d, 129); g.lineTo(p.end, 129); g.stroke();
    [[p.n, 171, 109, S.c, 1.6], [p.t, 388 + d, 99, '#fff', 1.1]].forEach(function (t) {
      [[7, .55], [3, .5]].forEach(function (s) { g.save(); g.shadowColor = 'rgba(20,20,28,' + s[1] + ')'; g.shadowBlur = s[0] * r; g.shadowOffsetX = g.shadowOffsetY = 1 * r; T.put(g, t[0], t[1], t[2], function (x, h) { x.fillStyle = t[3]; x.fillText(h, 0, 0); }); g.restore(); });
      T.put(g, t[0], t[1], t[2], function (x, h) { x.fillStyle = x.strokeStyle = t[3]; x.lineWidth = t[4]; x.fillText(h, 0, 0); x.strokeText(h, 0, 0); }); }); } };
})();

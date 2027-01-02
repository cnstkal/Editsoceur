/* 예능 타이틀바 공용: 값 저장·칸 연결·PNG. 그림은 각 화면의 window.BAR.draw(g, S, T) 가 그림.
   좌표는 사용자가 준 방송 캡처의 픽셀 그대로 */
(function () {
'use strict';
var B = window.BAR, KEY = 'editsoceur-tvbar-' + B.id, $ = function (i) { return document.getElementById(i); }, S, IM = {}, cv = $('cv'), R = 2;
var T = {};
/* 글자를 하나씩 놓음. k(글자) = 가로 비율, f(글자) = 글꼴 */
T.run = function (g, t, o) { var x = 0, a = []; Array.from(t).forEach(function (h) { g.font = o.font(h); var k = o.k ? o.k(h) : 1, w = h === ' ' ? o.sp : g.measureText(h).width * k; a.push({ h: h, x: x, k: k, f: g.font }); x += w + (o.ls || 0); }); if (o.cell) o.cell(a, g, t, function (e) { x = e; }); return { a: a, w: Math.max(0, x - (o.ls || 0)) }; };
T.put = function (g, r, x, y, how) { r.a.forEach(function (c) { if (c.h === ' ') return; g.save(); g.translate(x + c.x, y); g.scale(c.k, 1); g.font = c.f; how(g, c.h); g.restore(); }); };
T.cv = function (w, h) { var c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; };
/* 그림 둘레에 두께 r 의 테두리: 점마다 그림까지의 거리를 재서 r 안쪽을 칠함(겹쳐 찍으면 느리고 가장자리가 톱니가 됨) */
T.ring = function (src, r, col) { var w = src.width, h = src.height, A = src.getContext('2d').getImageData(0, 0, w, h).data, c = T.cv(w, h), g = c.getContext('2d'), I, n = Math.max(w, h), F = new Float32Array(w * h), f = new Float32Array(n), v = new Int32Array(n), z = new Float32Array(n + 1), x, y, i, rgb;
  g.fillStyle = col; g.fillRect(0, 0, w, h); I = g.getImageData(0, 0, w, h); rgb = I.data;
  for (x = 0; x < w; x++) { var d = 1e4; for (y = 0; y < h; y++) { i = y * w + x; d = A[i * 4 + 3] > 127 ? 0 : d + 1; F[i] = d; } d = 1e4; for (y = h - 1; y >= 0; y--) { i = y * w + x; d = F[i] === 0 ? 0 : d + 1; if (d < F[i]) F[i] = d; } }
  for (y = 0; y < h; y++) { var k = 0, q, s, o = y * w; for (x = 0; x < w; x++) f[x] = F[o + x] * F[o + x]; v[0] = 0; z[0] = -1e9; z[1] = 1e9;
    for (q = 1; q < w; q++) { s = (f[q] + q * q - f[v[k]] - v[k] * v[k]) / (2 * (q - v[k])); while (k > 0 && s <= z[k]) { k--; s = (f[q] + q * q - f[v[k]] - v[k] * v[k]) / (2 * (q - v[k])); } k++; v[k] = q; z[k] = s; z[k + 1] = 1e9; }
    for (k = 0, q = 0; q < w; q++) { while (z[k + 1] < q) k++; rgb[(o + q) * 4 + 3] = Math.max(0, Math.min(1, r + .5 - Math.sqrt((q - v[k]) * (q - v[k]) + f[v[k]]))) * 255; } }
  g.putImageData(I, 0, 0); return c; };
T.img = function (u) { if (!u) return null; var i = IM[u]; if (!i) { i = IM[u] = new Image(); i.onload = draw; i.src = u; } return i.complete && i.naturalWidth ? i : null; };
/* 누끼 사진: 투명한 가장자리를 잘라 냄. 투명한 곳이 없으면 cut=false */
T.trim = function (i) { if (i._t) return i._t; var k = Math.min(1, 900 / Math.max(i.naturalWidth, i.naturalHeight)), c = T.cv(i.naturalWidth * k, i.naturalHeight * k), g = c.getContext('2d', { willReadFrequently: true }), d, x, y, a = 1e9, b = 1e9, e = -1, f = -1, n = 0; g.drawImage(i, 0, 0, c.width, c.height); d = g.getImageData(0, 0, c.width, c.height).data;
  for (y = 0; y < c.height; y++) for (x = 0; x < c.width; x++) if (d[(y * c.width + x) * 4 + 3] > 40) { a = Math.min(a, x); b = Math.min(b, y); e = Math.max(e, x); f = Math.max(f, y); } else n++;
  return i._t = e < a ? null : { c: c, x: a, y: b, w: e - a + 1, h: f - b + 1, cut: n > c.width * c.height * .03 }; };
/* r=0 이면 영상 크기(폭 1920 안), pose 는 움직이는 그림의 번호 */
function paint(c, r, pose) { var g = c.getContext('2d'), z = B.size(g, S, T); r = r || Math.min(2, 1920 / z.w, 1080 / z.h); if (z.max) r = Math.min(r, z.max); c.width = Math.ceil(z.w * r); c.height = Math.ceil(z.h * r); g.setTransform(r, 0, 0, r, -z.x * r, -z.y * r); g.textBaseline = 'alphabetic'; B.draw(g, S, T, r, pose || 0); return c; }
var q = 0;
function draw() { if (q) return; q = requestAnimationFrame(function () { q = 0; paint(cv, R); }); }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
function load() { S = JSON.parse(JSON.stringify(B.def)); try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {} }
function fill() { [].forEach.call(document.querySelectorAll('[data-k]'), function (e) { if (e.type !== 'file') e.value = S[e.dataset.k]; }); show(); }
/* data-on="값": '종류'(m)가 그 값(여러 개면 띄어 씀)일 때만 보이는 칸 */
function show() { [].forEach.call(document.querySelectorAll('[data-on]'), function (e) { if (e.dataset.on.split(' ').indexOf(S.m) >= 0) e.style.removeProperty('display'); else e.style.setProperty('display', 'none', 'important'); }); }
load();
[].forEach.call(document.querySelectorAll('[data-k]'), function (e) { var k = e.dataset.k;
  if (e.type === 'file') e.addEventListener('change', function () { var f = e.files[0]; if (!f) { S[k] = ''; save(); draw(); return; } var r = new FileReader(); r.onload = function () { var i = new Image(); i.onload = function () { var m = Math.min(1, 900 / Math.max(i.naturalWidth, i.naturalHeight)), c = T.cv(i.naturalWidth * m, i.naturalHeight * m); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); S[k] = c.toDataURL('image/png'); save(); draw(); }; i.src = r.result; }; r.readAsDataURL(f); });
  else e.addEventListener('input', function () { S[k] = e.value; if (k === 'm') show(); save(); draw(); }); });
$('reset').addEventListener('click', function () { try { localStorage.removeItem(KEY); } catch (e) {} load(); fill(); [].forEach.call(document.querySelectorAll('input[type=file]'), function (e) { e.value = ''; }); draw(); });
$('savePng').addEventListener('click', function () { paint(T.cv(1, 1), 3).toBlob(function (b) { var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = B.id + '.png'; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 6e4); }); });
fill(); draw();
/* 저장해 둔 사진을 카드에도 보여 줌 */
window.addEventListener('load', function () { setTimeout(function () { [].forEach.call(document.querySelectorAll('.upl'), function (c) { var e = c.querySelector('input[data-k]'), i = c.querySelector('.upl-th img'), s = c.querySelector('.upl-th span'); if (e && S[e.dataset.k] && i) { i.src = S[e.dataset.k]; s.hidden = true; } }); }, 120); });
if (document.fonts) { Promise.all(B.fonts.map(function (f) { return document.fonts.load(f, '가나다 Mr.?'); })).then(draw, draw); document.fonts.addEventListener && document.fonts.addEventListener('loadingdone', draw); }
window.BARDRAW = draw; window.BARPAINT = paint; window.BARSTATE = function () { return S; };
})();

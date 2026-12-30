/* 텔레그램 PC(사용자 요청): 탭은 기본·목록·채팅. 창 1200×750, 모양은 lib/telegram/m/pc.js 그대로. 채팅 기능은 대화방과 같음 */
(function () {
'use strict';
var $ = function (i) { return document.getElementById(i); }, W = 1200, H = 750, D, str = TGI.str, img = TGI.img, M = TGI.M;
var TX = TGMO.TX, GY = TGMO.GY, BL = TGMO.BL, WH = '#fff', OUT = '#e1ffc7', tl = IG.tl, tm = IG.tm, lu = IG.lu, rr = K.rr, cir = K.cir;
var DEF = { room: '민지', av: '', ph: '메시지', folder: 0, sp: 'mid', type: true,
  rows: [{ name: '루미너스 팬 수다방', msg: '하린: 라이브 잊지 마 🔔', time: '오후 2:08', n: '58', av: '' }, { name: '앱 리뉴얼 프로젝트', msg: '서연: B안 좋아요 👏', time: '오후 2:03', n: '2', av: '' }, { name: '하린 정', msg: '😍 스티커', time: '오후 2:00', n: '3', av: '' }, { name: '루미너스 공식 팬페이지', msg: '⭐ 비하인드 사진 공개', time: '오후 1:43', n: '3', av: '' }, { name: '엄마', msg: '밥 꼭 챙겨 먹고 🍚', time: '오후 1:28', n: '1', av: '' }],
  items: [M(0, '주말에 성수 갈래?', '오후 7:08'), M(1, '좋아! 몇 시에 볼까?', '오후 7:10'), M(0, '두 시 어때 ☕', '오후 7:12'), M(1, '좋아! 두 시에 성수역에서 봐', '오후 7:14')] };
var AV = ['tg6', 'tg3', 'tg2', 'tg4', 'tg5', 'tg1'];
function face(src, key, x, y, r, i) { var im = img(src); if (im) K.clip(x - r, y - r, r * 2, r * 2, r, function () { K.cover(im, x - r, y - r, r * 2, r * 2); }); else TGMO.av(key, x, y, r, i); }
var wrap = function (s, w, z) { return str(s).split('\n').reduce(function (a, p) { return a.concat(p ? K.wrap(p, w, z, 400) : ['']); }, []); };
/* 채팅 한 줄의 크기 */
function size(m) {
  if (m.k === 'd') return { w: 0, h: 34 };
  if (m.k === 't') return { w: 62, h: 40 };
  if (m.k === 'c') return { w: 250, h: 54 };
  var im = img(m.img), lines = str(m.t).trim() ? wrap(m.t, m.k === 'p' ? 372 : 440, 14.5) : [], pw = m.k === 'p' ? 400 : 300;
  var ph = m.img ? (im ? Math.min(m.k === 'p' ? 300 : 260, Math.max(100, pw * im.naturalHeight / im.naturalWidth)) : 180) : 0;
  if (m.k === 'p') return { w: 400, h: 34 + ph + lines.length * 21 + (str(m.rx).trim() ? 38 : 6) + 26 + 36, ph: ph, lines: lines, im: im };
  var tw = lines.reduce(function (a, s) { return Math.max(a, K.tw(s, 14.5, 400)); }, 0);
  return { w: m.img ? pw + 8 : tw + (m.me ? 92 : 74), h: (ph ? ph + 8 : 0) + (lines.length ? lines.length * 20 + 22 : 0) + (lines.length ? 0 : 0), ph: ph, lines: lines, im: im };
}
function bubble(m, s, y, time) {
  var me = +m.me, x = me ? 1170 - s.w : 446;
  if (m.k === 'd') { var dw = K.tw(str(m.t), 12, 600) + 24; rr(806 - dw / 2, y + 6, dw, 22, 11, 'rgba(40,60,40,.34)'); tm(m.t, 806, y + 21, 12, 600, WH); return; }
  if (m.k === 't') { rr(x, y, 62, 40, 14, me ? OUT : WH); [0, 1, 2].forEach(function (i) { cir(x + 19 + i * 12, y + 20, 3.4, '#9aa0a6'); }); return; }
  if (m.k === 'c') {
    var c = TGI.call(Object.assign({ time: time }, m)); rr(x, y, s.w, s.h, 14, me ? OUT : WH);
    tl(c.title, x + 12, y + 23, 14.5, 600, TX); tl(c.sub, x + 12, y + 43, 12, 400, c.bad ? '#ff3b30' : me ? '#4fae4e' : GY);
    cir(x + s.w - 28, y + 27, 18, me ? '#4fae4e' : BL); TGMO.ico(c.icon, x + s.w - 28, y + 27, 20, WH, 1); return;
  }
  if (m.k === 'p') {
    x = 446; rr(x, y, 400, s.h, 16, WH); tl(D.room, x + 12, y + 23, 14, 600, '#665fff', 'left', 370);
    var at = y + 34;
    if (s.ph) { if (s.im) K.clip(x + 2, at, 396, s.ph, 12, function () { K.cover(s.im, x + 2, at, 396, s.ph); }); else rr(x + 2, at, 396, s.ph, 12, '#dde3ea'); at += s.ph; }
    s.lines.forEach(function (l, i) { tl(l, x + 12, at + 21 + i * 21, 14.5, 400, TX); }); at += s.lines.length * 21 + 6;
    if (str(m.rx).trim()) { var rx = x + 12; str(m.rx).trim().split(/\s{2,}|,\s+|·/).forEach(function (q) { var w = K.tw(q, 13, 600) + 22; if (rx + w > x + 390) return; rr(rx, at + 4, w, 26, 13, 'rgba(42,171,238,.14)'); tl(q, rx + 11, at + 22, 13, 600, BL); rx += w + 6; }); at += 32; }
    tl((str(m.views) ? '👁 ' + m.views + '   ' : '') + time, x + 388, at + 17, 11, 400, GY, 'right'); at += 26;
    rr(x + 10, at, 380, .8, 0, '#e4e4e8'); TGMO.ico('chat-circle', x + 22, at + 18, 18, BL); tl(+m.cm ? '댓글 ' + m.cm + '개' : '댓글 남기기', x + 40, at + 23, 13.5, 600, BL); return;
  }
  rr(x, y, s.w, s.h, 14, me ? OUT : WH);
  if (s.ph) { if (s.im) K.clip(x + 4, y + 4, s.w - 8, s.ph, 11, function () { K.cover(s.im, x + 4, y + 4, s.w - 8, s.ph); }); else rr(x + 4, y + 4, s.w - 8, s.ph, 11, '#dde3ea'); }
  var top = y + (s.ph ? s.ph + 4 : 0);
  s.lines.forEach(function (l, i) { tl(l, x + 12, top + 26 + i * 20, 14.5, 400, TX); });
  var by = y + s.h - 8, over = s.ph && !s.lines.length, col = over ? WH : me ? '#4fae4e' : GY;
  if (over) rr(x + s.w - (me ? 100 : 76), by - 14, me ? 92 : 68, 19, 9, 'rgba(0,0,0,.4)');
  tl(time, x + s.w - (me ? 30 : 12), by, 10.5, 400, col, 'right');
  if (me) { var cx = x + s.w - 24, cy = by - 4; K.line([[cx, cy], [cx + 3, cy + 3], [cx + 9, cy - 4]], col, 1.3); if (!m.rd) K.line([[cx + 5, cy + 2], [cx + 6, cy + 3], [cx + 13, cy - 4]], col, 1.3); }
}
/* 창 한 장. u 가 있으면 영상의 u 초 */
function paint(cv, px, u, P) {
  var x = cv.getContext('2d'), w = Math.round(W * px) & ~1, h = Math.round(H * px) & ~1;
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  x.setTransform(w / W, 0, 0, h / H, 0, 0);
  var an = P != null, typed = '', typing = false, time = '오후 7:12', L = [], last = null;
  D.items.forEach(function (m, i) {
    var e = an && P.L[i], k = 1;
    if (m.tm) time = m.tm;
    if (e) {
      if (e.ty != null && u >= e.ty && u < e.send) typed = KY.ty(u, e.ty, KY.strokes(m.t), e.rt).s;
      if (u < e.at) return;
      k = K.S(u, e.at, .4, .75);
      if (e.end != null && u > e.end) return;
    }
    if (m.k === 't') { if (!an) return; if (!+m.me) typing = true; }
    L.push({ m: m, k: k, time: time });
    if (m.k !== 'd' && m.k !== 't') last = L[L.length - 1];
  });
  K.on(x, function () {
    rr(0, 0, W, H, 0, WH); rr(0, 0, W, 32, 0, '#f1f1f3'); rr(0, 32, 72, 718, 0, '#293a4c'); rr(412, 32, 788, 718, 0, '#b9d3a6');
    // 대화 영역
    var y = 690, pos = [], S = L.map(function (q) { return size(q.m); });
    for (var i = L.length - 1; i >= 0; i--) { y -= (S[i].h + 6) * Math.min(1, L[i].k); pos[i] = y; }
    L.forEach(function (q, i) { if (pos[i] + S[i].h < 86) return; var me = +q.m.me && q.m.k !== 'p', k = Math.min(1, q.k); K.G({ a: c01(k * 2), s: .85 + .15 * k, x: me ? 1170 : 446, y: pos[i] + S[i].h }, function () { bubble(q.m, S[i], pos[i], q.time); }); });
    rr(412, 32, 788, 54, 0, WH); tl(D.room, 476, 56, 15, 700, TX); tl(typing ? '입력 중…' : '온라인', 476, 75, 12.5, 400, BL);
    ['phone', 'video-camera', 'magnifying-glass', 'layout', 'dots-three-vertical'].forEach(function (n, i) { TGMO.ico(n, 1010 + i * 40, 59, 21, '#555'); });
    face(D.av, 'tg1', 446, 59, 19, 0);
    rr(412, 698, 788, 52, 0, WH); TGMO.ico('paperclip', 440, 724, 21, GY); tl(typed || D.ph || ' ', 472, 729, 14.5, 400, typed ? TX : GY, 'left', 620);
    if (typed && u % 1 < .55) rr(473 + Math.min(620, K.tw(typed, 14.5, 400)), 715, 1.5, 19, 0, BL);
    TGMO.ico('smiley', 1130, 724, 22, GY); if (typed) TGMO.ico('paper-plane-tilt', 1170, 724, 23, BL, 1); else TGMO.ico('microphone', 1170, 724, 22, GY);
    // 목록: 열어 둔 대화가 맨 위
    var lm = last && last.m, prev = lm ? (lm.k === 'c' ? TGI.call(Object.assign({ time: last.time }, lm)).title : lm.img && !str(lm.t).trim() ? '🖼 사진' : str(lm.t).split('\n')[0]) : '';
    var rows = [{ name: D.room, msg: prev, time: last ? last.time : '', av: D.av, open: 1 }].concat(D.rows);
    rr(72, 32, 340, 718, 0, WH);
    rows.slice(0, 10).forEach(function (r, i) {
      var y = 94 + i * 66, on = r.open;
      if (on) rr(72, y, 339, 66, 0, BL);
      face(r.av, on ? 'tg1' : AV[(i - 1) % AV.length], 112, y + 33, 25, i);
      tl(r.name, 148, y + 27, 14.5, 600, on ? WH : TX, 'left', 190); tl(r.msg, 148, y + 49, 13.5, 400, on ? WH : GY, 'left', 210); tl(r.time, 402, y + 27, 12, 400, on ? WH : GY, 'right');
      if (+r.n && !on) TGMO.cnt(r.n, 402, y + 45);
    });
    rr(411, 32, 1, 718, 0, '#e3e3e8');
    tl('Telegram', 14, 21, 12.5, 400, '#444'); tm('—', 1108, 21, 12, 400, '#444'); tm('▢', 1142, 21, 13, 400, '#444'); tm('✕', 1178, 21, 13, 400, '#444');
    [[0, 62], [1, 100], [2, 138]].forEach(function (q) { rr(24, 54 + q[0] * 7, 24, 2, 1, '#8a9aac'); });
    [['chats-circle', '전체'], ['user', '개인'], ['users', '그룹'], ['megaphone', '채널'], ['sliders-horizontal', '편집']].forEach(function (p, i) { var y = 82 + i * 62, on = i === (+D.folder || 0); if (on) rr(0, y, 72, 62, 0, 'rgba(127,160,200,.22)'); TGMO.ico(p[0], 36, y + 23, 27, on ? '#5eb5f7' : '#8a9aac', 1); tm(p[1], 36, y + 50, 11, 500, on ? '#5eb5f7' : '#8a9aac'); });
    rr(86, 44, 278, 36, 18, 'rgba(127,127,127,.13)'); TGMO.ico('magnifying-glass', 104, 62, 17, GY); tl('검색 (Ctrl+K)', 120, 67, 14, 400, GY); TGMO.ico('note-pencil', 388, 62, 21, '#555');
  });
}
var c01 = IG.c01;
var cv = $('cv'), store = TGI.store('editsoceur-tg-pc-v1', DEF, function (d) { return Array.isArray(d.items) && Array.isArray(d.rows); });
function render() { paint(cv, 2); }
var later = TGI.later(render);
function fonts() { return TGI.fonts(D.room + D.ph + D.items.concat(D.rows).map(function (m) { return str(m.t) + str(m.rx) + str(m.msg) + str(m.name); }).join('') + '👁'); }
function changed() { store.save(D); $('spBox').hidden = !D.type; render(); fonts().then(later); }
var chats = TGI.editor(function () { return D.items; }, changed);
// 목록 카드
var F = TGI.field;
function rows() {
  $('rows').innerHTML = D.rows.map(function (r, i) { return '<div class="pe" data-i="' + i + '"><label>프로필 사진<input type="file" accept="image/*" data-f="av"></label>' + F('이름', 'name', r.name) + F('내용', 'msg', r.msg) + F('시간', 'time', r.time) + F('안읽음', 'n', r.n, ' inputmode="numeric"') + '<div class="ops"><button type="button" class="xb" data-a="u">↑</button><button type="button" class="xb" data-a="d">↓</button><button type="button" class="xb" data-a="x">✕ 삭제</button></div></div>'; }).join('');
  setTimeout(function () { [].forEach.call($('rows').querySelectorAll('[data-f=av]'), function (i) { var r = D.rows[+i.closest('.pe').dataset.i]; TGI.thumb(i, r && r.av); }); }, 80);
}
$('rows').addEventListener('input', function (e) { var pe = e.target.closest('.pe'), f = e.target.dataset.f; if (!pe || !f || f === 'av') return; D.rows[+pe.dataset.i][f] = e.target.value; changed(); });
$('rows').addEventListener('change', function (e) { var pe = e.target.closest('.pe'); if (!pe || e.target.dataset.f !== 'av') return; var r = D.rows[+pe.dataset.i], f = e.target.files[0]; if (!f) { r.av = ''; changed(); return; } TGI.readImg(f, 200, true, function (u) { r.av = u; changed(); }); });
$('rows').addEventListener('click', function (e) {
  var b = e.target.closest('[data-a]'), pe = e.target.closest('.pe'); if (!b || !pe) return;
  var L = D.rows, i = +pe.dataset.i, a = b.dataset.a;
  if (a === 'x') L.splice(i, 1); else { var j = a === 'u' ? i - 1 : i + 1; if (j < 0 || j >= L.length) return; var t = L[i]; L[i] = L[j]; L[j] = t; }
  rows(); changed();
});
$('addRow').onclick = function () { if (D.rows.length >= 9) { $('msg').textContent = 'PC 화면에는 목록이 9개까지 보여요.'; return; } D.rows.push({ name: '이름', msg: '', time: '', n: '', av: '' }); rows(); changed(); };
$('iRoom').oninput = function () { D.room = this.value; changed(); };
$('iPh').oninput = function () { D.ph = this.value; changed(); };
$('iFolder').onchange = function () { D.folder = +this.value; changed(); };
$('iKb').onchange = function () { D.type = this.checked; changed(); };
$('iSp').onchange = function () { D.sp = this.value; changed(); };
$('iAv').onchange = function () { var f = this.files[0]; if (!f) { D.av = ''; changed(); return; } TGI.readImg(f, 256, true, function (u) { D.av = u; changed(); }); };
function load() {
  D = store.load();
  $('iRoom').value = D.room; $('iPh').value = D.ph; $('iFolder').value = D.folder; $('iKb').checked = D.type; $('iSp').value = D.sp; $('spBox').hidden = !D.type;
  $('msg').textContent = ''; chats(); rows(); render(); fonts().then(later);
  setTimeout(function () { TGI.thumb($('iAv'), D.av); }, 80);
}
$('reset').onclick = function () { if (!confirm('바꾼 내용을 모두 처음으로 되돌릴까요?')) return; store.clear(); $('iAv').value = ''; load(); };
$('savePng').onclick = function () { TGI.png(this, fonts, function (c) { paint(c, 2); }, 'telegram-pc.png'); };
/* 이어붙인 영상(pagefilm.js)에서 부름 */
window.PF = async function () {
  await fonts(); await new Promise(function (r) { setTimeout(r, 600); });
  var P = TGI.plan(D.items, { type: D.type, sp: D.sp }), c = document.createElement('canvas');
  return { sec: P.sec, frame: function (t) { paint(c, 1.6, t, P); return c; } };
};
$('anim').onclick = function () {
  var b = this;
  fonts().then(function () {
    var P = TGI.plan(D.items, { type: D.type, sp: D.sp });
    TGI.video(b, { fonts: fonts, sec: P.sec, pics: D.items.map(function (m) { return m.img; }).concat(D.rows.map(function (r) { return r.av; }), [D.av]), name: 'telegram-pc.mp4', paint: function (c, u) { paint(c, 1.6, u, P); } });
  });
};
load();
[300, 1000, 2500].forEach(function (t) { setTimeout(render, t); });
})();

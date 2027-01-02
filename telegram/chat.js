/* 텔레그램 대화방(사용자 요청): 기능은 카카오톡 채팅방과 같고 그림은 텔레그램(lib/telegram/m/base.js 의 TGMO).
   미리보기는 정지 화면, 움직임은 영상 저장에만. */
(function () {
'use strict';
var $ = function (i) { return document.getElementById(i); }, W = 393, D, str = TGI.str, img = TGI.img;
var TX = TGMO.TX, GY = TGMO.GY, BL = TGMO.BL, WH = '#fff', OUT = '#edfbd7', tl = IG.tl, tm = IG.tm, lu = IG.lu, rr = K.rr, cir = K.cir;
var M = TGI.M;
var DEF = { room: '민지', av: '', comp: true, ph: '메시지', kb: false, sp: 'mid', secret: false, del: 0, items: [
  { k: 'd', t: '12월 28일' }, M(0, '주말에 성수 갈래?', '오후 7:08'), M(1, '좋아! 몇 시에 볼까?', '오후 7:10'), M(0, '두 시 어때 ☕', '오후 7:12'),
  M(1, '좋아, 역 앞에서 보자!', '오후 7:14'), M(0, '여기 분위기 좋더라', '오후 7:15')] };
// 통화 말풍선
function call(m, x, y, w, h) {
  var c = TGI.call(m);
  lu(function () {
    rr(x, y, w, h, 16, m.me ? OUT : WH);
    tl(c.title, x + 12, y + 23, 16, 600, TX); tl(c.sub, x + 12, y + 43, 13, 400, c.bad ? '#ff3b30' : m.me ? '#6b9a68' : GY);
    cir(x + w - 28, y + h / 2, 19, m.me ? '#4fae4e' : BL); TGMO.ico(c.icon, x + w - 28, y + h / 2, 22, WH, 1);
  });
}
// 채널 게시글 (너비 330): 채널 이름·사진·글·공감·조회수·댓글
var mc = document.createElement('canvas').getContext('2d');
function postLay(m) {
  var lines = str(m.t).trim() ? K.wrap(str(m.t), 300, 16, 400) : [], im = img(m.img), ph = m.img ? (im ? Math.min(300, Math.max(120, 326 * im.naturalHeight / im.naturalWidth)) : 220) : 0;
  return { lines: lines, ph: ph, im: im, h: 36 + ph + lines.length * 21 + 8 + (str(m.rx).trim() ? 40 : 0) + 24 + 40 };
}
function post(m, L, x, y) {
  lu(function () {
    rr(x, y, 330, L.h, 17, WH);
    tl(D.room, x + 12, y + 24, 14, 600, '#665fff', 'left', 300);
    var at = y + 36;
    if (L.ph) { if (L.im) K.clip(x + 2, at, 326, L.ph, 13, function () { K.cover(L.im, x + 2, at, 326, L.ph); }); else rr(x + 2, at, 326, L.ph, 13, '#dde3ea'); at += L.ph; }
    L.lines.forEach(function (s, i) { tl(s, x + 12, at + 22 + i * 21, 16, 400, TX); });
    at += L.lines.length * 21 + 8;
    if (str(m.rx).trim()) {
      var rx = x + 12;
      str(m.rx).trim().split(/\s{2,}|,\s+|·/).forEach(function (s) { var w = K.tw(s, 13.5, 600) + 24; if (rx + w > x + 320) return; rr(rx, at + 6, w, 28, 14, 'rgba(42,171,238,.14)'); tl(s, rx + 12, at + 25, 13.5, 600, BL); rx += w + 6; });
      at += 40;
    }
    var v = str(m.views), t = m.time, tw = K.tw(t, 11.5, 400), vw = K.tw(v, 11.5, 400);
    tl(t, x + 318, at + 17, 11.5, 400, GY, 'right');
    if (v) { tl(v, x + 310 - tw, at + 17, 11.5, 400, GY, 'right'); TGMO.ico('eye', x + 298 - tw - vw, at + 13, 14, GY); }
    at += 24;
    rr(x + 10, at, 310, .6, 0, '#e4e4e8'); TGMO.ico('chat-circle', x + 22, at + 20, 19, BL);
    tl(+m.cm ? '댓글 ' + m.cm + '개' : '댓글 남기기', x + 40, at + 25, 14, 600, BL); TGMO.ico('caret-right', x + 312, at + 20, 15, BL);
  });
}
/* 화면 한 장. u 가 있으면 영상의 u 초 */
function paint(cv, px, u, P) {
  var H = 852, x = cv.getContext('2d'), w = Math.round(W * px) & ~1, h = Math.round(H * px) & ~1;
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  x.setTransform(w / W, 0, 0, h / H, 0, 0);
  var an = P != null, typed = '', keys = { h: {} }, press = 0, caret = D.kb ? 1 : 0, typing = false, l = [], time = '오후 7:12';
  D.items.forEach(function (m, i) {
    var e = an && P.L[i], k = 1;
    if (m.tm) time = m.tm;
    if (e) {
      if (e.ty != null && u >= e.ty && u < e.send) { var y = KY.ty(u, e.ty, KY.strokes(m.t), e.rt); typed = y.s; keys = y; press = Math.max(press, K.press(u, e.send - .13)); caret = y.done ? KY.blink(u, 0) : 1; }
      if (u < e.at) return;
      k = K.S(u, e.at, .42, 1);
      if (e.end != null) { if (u > e.end + .2) return; k *= 1 - K.E(u, e.end, .2); }
    }
    if (m.k === 't') { if (!an) return; if (!m.me && u < e.end) typing = true; l.push({ me: +m.me, dots: 1, k: k }); return; }
    if (m.k === 'd') { l.push({ day: m.t || ' ' }); return; }
    var q = { me: +m.me, x: str(m.t) || ' ', tm: time, k: k, un: m.rd };
    if (an && D.secret && +D.del && e) {
      var age = u - e.at - +D.del;
      if (age > .5) q.gone = 1; else if (age > 0) q.fade = 1 - age / .5;
      q.left = Math.max(0, Math.ceil(-age));
    } else if (D.secret && +D.del) q.left = +D.del;
    if (m.k === 'p') { var pl = postLay(Object.assign({}, m)); q.me = 0; q.dr = function () {}; q.w = 330; q.h = pl.h; q.post = Object.assign({ time: time }, m); q.lay = pl; }
    else
    if (m.k === 'c') { q.dr = function () {}; q.w = 232; q.h = 52; q.call = Object.assign({ time: time }, m); }
    else if (m.img) {
      var im = img(m.img), pw = 232, ph = im ? Math.min(300, Math.max(110, (pw - 4) * im.naturalHeight / im.naturalWidth)) : 210;
      q.w = pw; q.h = ph; q.dr = function (ax, ay, aw, ah) { if (im) K.clip(ax, ay, aw, ah, 15, function () { K.cover(im, ax, ay, aw, ah); }); else rr(ax, ay, aw, ah, 15, '#dde3ea'); };
    }
    l.push(q);
  });
  if (an && D.kb && !typed) caret = KY.blink(u, 0);
  K.on(x, function () {
    TGMO.wall();
    var b = D.kb ? 452 + (window.KEYSUG ? KEYSUG.cut() : 0) : D.comp ? 768 : 828, z = TGMO.layout(l, b);
    l.forEach(function (m, i) {
      var y = z.P[i], s = z.Z[i];
      if (y + s.h < 40 || m.gone) return;
      var n = l[i + 1], tail = !n || !!n.me !== !!m.me || !!n.day;
      var a = (m.fade == null ? 1 : m.fade), k = Math.min(1, (m.k == null ? 1 : m.k) * 2);
      if (m.call) K.G({ a: k * a }, function () { call(m.call, m.me ? 377 - s.w : 16, y, s.w, s.h - 4); });
      else if (m.post) K.G({ a: k * a, dy: (1 - Math.min(1, m.k)) * 40 }, function () { post(m.post, m.lay, 10, y); });
      else K.G({ a: a }, function () { TGMO.one(m, s, y, u || 0, !m.un, tail); });
      if (m.left != null && !m.day && !m.dots && a === 1 && !m.post) lu(function () { var x = m.me ? 377 - s.w - 18 : 16 + s.w + 18; cir(x, y + s.h - 16, 12, 'rgba(0,0,0,.3)'); tm(String(m.left), x, y + s.h - 12, 11.5, 700, WH); });
    });
    // 비밀대화 안내 상자: 위가 비어 있을 때만
    if (D.secret && (!z.P.length || z.P[0] > 326)) lu(function () {
      rr(62, 140, 269, 166, 18, 'rgba(30,50,35,.55)'); TGMO.ico('lock', 196.5, 168, 24, WH, 1); tm('비밀대화', 196.5, 203, 15, 700, WH);
      ['종단간 암호화', '서버에 흔적을 남기지 않음', '자동 삭제 타이머', '전달 불가'].forEach(function (s, i) { cir(96, 224 + i * 20, 2, WH); tl(s, 108, 229 + i * 20, 13.5, 400, WH); });
    });
    var pic = img(D.av);
    if (pic) MM.IM.tgpeer = pic;
    TGMO.head(D.room, typing ? '입력 중…' : '온라인', { blue: 1, lock: D.secret, av: pic ? 'tgpeer' : 'tg1' });
    if (D.comp || D.kb) TGMO.inbar(b, { s: typed, ph: D.ph || (D.secret ? '비밀 메시지' : ' '), on: caret, kb: D.kb ? 1 : 0, ps: press, sec: D.secret ? 1 : 0 });
    if (D.kb) { if (window.KEYSUG) KEYSUG.fit = 1; IG.kb(1, keys); }
    if (an && D.kb && window.TOUCH) P.L.forEach(function (e) { if (e && e.ty != null) TOUCH.hit(K.c(), u, e.send - .05, 362, b + 29); });
  });
}
var cv = $('cv'), store = TGI.store('editsoceur-tg-chat-v1', DEF, function (d) { return Array.isArray(d.items); });
function render() { paint(cv, 2.4); }
var later = TGI.later(render);
function fonts() { return TGI.fonts(D.room + D.ph + D.items.map(function (m) { return str(m.t) + str(m.rx); }).join('')); }
function changed() { store.save(D); $('phBox').hidden = !D.comp; $('spBox').hidden = !D.kb; $('delBox').hidden = !D.secret; render(); fonts().then(later); }
var list = TGI.editor(function () { return D.items; }, changed);
$('iRoom').oninput = function () { D.room = this.value; changed(); };
$('iPh').oninput = function () { D.ph = this.value; changed(); };
$('iComp').onchange = function () { D.comp = this.checked; changed(); };
$('iKb').onchange = function () { D.kb = this.checked; changed(); };
$('iSp').onchange = function () { D.sp = this.value; changed(); };
$('iSecret').onchange = function () { D.secret = this.checked; changed(); };
$('iDel').onchange = function () { D.del = +this.value; changed(); };
$('iAv').onchange = function () { var f = this.files[0]; if (!f) { D.av = ''; changed(); return; } TGI.readImg(f, 256, true, function (u) { D.av = u; changed(); }); };
function load() {
  D = store.load();
  $('iRoom').value = D.room; $('iPh').value = D.ph; $('iComp').checked = D.comp; $('iKb').checked = D.kb; $('iSp').value = D.sp; $('iSecret').checked = D.secret; $('iDel').value = D.del;
  $('phBox').hidden = !D.comp; $('spBox').hidden = !D.kb; $('delBox').hidden = !D.secret; $('msg').textContent = ''; list(); render(); fonts().then(later);
  setTimeout(function () { TGI.thumb($('iAv'), D.av); }, 80);
}
$('reset').onclick = function () { if (!confirm('바꾼 내용을 모두 처음으로 되돌릴까요?')) return; store.clear(); $('iAv').value = ''; load(); };
$('savePng').onclick = function () { TGI.png(this, fonts, function (c) { paint(c, 3); }, 'telegram-chat.png'); };
/* 이어붙인 영상(pagefilm.js)에서 부름 */
window.PF = async function () {
  await fonts(); await new Promise(function (r) { setTimeout(r, 600); });
  var P = TGI.plan(D.items, { type: D.kb, sp: D.sp, del: D.secret ? +D.del : 0 }), c = document.createElement('canvas');
  return { sec: P.sec, frame: function (t) { paint(c, 886 / W, t, P); return c; } };
};
$('anim').onclick = function () {
  var P;
  var b = this;
  fonts().then(function () {
    P = TGI.plan(D.items, { type: D.kb, sp: D.sp, del: D.secret ? +D.del : 0 });
    TGI.video(b, { fonts: fonts, sec: P.sec, pics: D.items.map(function (m) { return m.img; }).concat([D.av]), name: 'telegram-chat' + (D.kb ? '-keyboard' : '') + '.mp4', paint: function (c, u) { paint(c, 1080 / W, u, P); } });
  });
};
load();
[300, 1000, 2500].forEach(function (t) { setTimeout(render, t); });
})();

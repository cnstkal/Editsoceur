/* ChatGPT 채팅(사용자 요청): 채팅 화면만. 그림은 Edit_video 챗GPT(lib/chatgpt/m). 글은 입력창 가까이(아래)부터 쌓임.
   미리보기는 정지 화면, 움직임은 영상 저장에만. 답변에서 '# 제목', '- 목록', '1. 번호', '**굵게**' 를 쓸 수 있음. */
(function () {
'use strict';
var $ = function (i) { return document.getElementById(i); }, W = 393, TOP = 44, H = 852 - TOP, D, str = TGI.str, img = TGI.img, esc = TGI.esc;
FO.hom = function () {};   // 홈 막대는 넣지 않음
var rr = K.rr, KT = IG.KT;
var DEF = { input: true, ph: '무엇이든 물어보세요', kb: false, sp: 'mid', items: [
  { me: 1, t: '마라톤을 준비하려면 어떻게 훈련해야 해?' },
  { me: 0, t: '# 기본 체력부터 다지기\n마라톤 훈련은 지구력을 서서히 키우고 부상을 막는 게 핵심이에요.\n- 일주일에 3~4번 천천히 달리기\n- 주말마다 거리를 조금씩 늘리기\n**우선 이번 주는 3km부터 가볍게 시작해 봐요!**' }] };
function blocks(t) {
  return str(t).split('\n').filter(function (s) { return s.trim(); }).map(function (s) {
    var m;
    if ((m = /^#+\s*(.+)$/.exec(s))) return ['h', m[1]];
    if ((m = /^[-•]\s+(.+)$/.exec(s))) return ['li', m[1]];
    if ((m = /^(\d+)\.\s+(.+)$/.exec(s))) return ['no', m[2], m[1]];
    if ((m = /^\*\*(.+)\*\*$/.exec(s))) return ['b', m[1]];
    return ['p', s];
  });
}
function photo(m, max) {
  var im = img(m.img); if (!m.img) return null;
  var w = max, h = w * .75;
  if (im) { h = w * im.naturalHeight / im.naturalWidth; if (h > 260) { h = 260; w = h * im.naturalWidth / im.naturalHeight; } }
  return { w: w, h: h, draw: function (x, y) { if (im) K.clip(x, y, w, h, 20, function () { K.cover(im, x, y, w, h); }); else rr(x, y, w, h, 20, '#eef0f4'); } };
}
/* 화면 한 장. u 가 있으면 영상의 u 초 */
function paint(cv, px, u, P) {
  var x = cv.getContext('2d'), w = Math.round(W * px) & ~1, h = Math.round(H * px) & ~1;
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  x.setTransform(w / W, 0, 0, h / H, 0, -TOP * h / H);
  var an = P != null, typed = '', keys = { h: {} }, press = 0, caret = D.kb ? 1 : 0, writing = false, L = [];
  D.items.forEach(function (m, i) {
    var e = an && P.L[i], k = 1, n = 1e9;
    if (e) {
      if (e.ty != null && u >= e.ty && u < e.send) { var y = KY.ty(u, e.ty, KY.strokes(m.t), e.rt); typed = y.s; keys = y; press = Math.max(press, K.press(u, e.send - .13)); caret = y.done ? KY.blink(u, 0) : 1; }
      if (u < e.at) return;
      k = K.S(u, e.at, .42, 1);
    }
    var pic = photo(m, m.me ? 196 : 270);
    if (+m.me) {
      var t = str(m.t).trim(), bh = t ? GM.ub(t).h : 0;
      L.push({ h: (pic ? pic.h + 8 : 0) + bh + 24, k: k, draw: function (y) {
        if (pic) K.G({ a: Math.min(1, k * 1.5) }, function () { pic.draw(375 - pic.w, y + 8); });
        if (t) GM.bub(t, y + 12 + (pic ? pic.h + 8 : 0), k);
      } });
    } else {
      var R = GM.lay(blocks(m.t)), len = GM.len(R);
      if (e && u < e.stream) { writing = true; L.push({ h: 44, draw: function (y) { GM.dotk(GM.LX + 7, y + 22, u); } }); return; }
      if (e) { n = (u - e.stream) * e.cps; if (n < len) writing = true; }
      var done = 1;
      if (e) done = Math.max(0, Math.min(1, (n - len) / 12));
      var th = GM.hgt(R, n), ph = pic ? pic.h + 10 : 0;
      L.push({ h: th + ph + 16 + 44 * done, draw: function (y) {
        if (pic) pic.draw(GM.LX, y + 8);
        var end = GM.drawR(R, y + 8 + ph, n);
        if (done) GM.acts(end + 20, { k: done });
      } });
    }
  });
  if (an && D.kb && !typed) caret = KY.blink(u, 0);
  var bottom = D.kb ? KT - 6 + (window.KEYSUG ? KEYSUG.cut() : 0) : 846, lines = typed ? K.wrap(typed, 320, 17, 400).length : 1;
  var top = D.input || D.kb ? bottom - (D.kb ? 92 + (lines - 1) * 24 : 50) : 852;
  K.on(x, function () {
    GM.bg();
    var total = L.reduce(function (a, m) { return a + m.h; }, 0), y = top - 10 - total;
    K.clip(0, 44, W, top - 44, 0, function () { L.forEach(function (m) { var at = y; y += m.h; if (at < 860 && at + m.h > 0) m.draw(at); }); });
    IG.lb(function () { var g = K.c(), v = g.createLinearGradient(0, 44, 0, 126); v.addColorStop(0, GM.P.bg()); v.addColorStop(.4, GM.P.bg()); v.addColorStop(1, 'rgba(255,255,255,0)'); rr(-2, 44, 397, 82, 0, v); });
    GM.cb('menu', 38, 82); GM.pill(0);
    if (D.input || D.kb) GM.comp(bottom, { k: D.kb ? 1 : 0, lx: 1, s: typed, ph: D.ph || ' ', cu: D.kb && caret ? 0 : null, act: writing ? 'st' : typed ? 'go' : 'w', ps: press });
    if (D.kb) { if (window.KEYSUG) KEYSUG.fit = 1; IG.kb(1, keys); }
    if (an && D.kb && window.TOUCH) P.L.forEach(function (e) { if (e && e.ty != null) TOUCH.hit(K.c(), u, e.send - .05, 352, bottom - 25); });
  });
}
function plan() {
  var t = .6;
  var L = D.items.map(function (m) {
    var e = {};
    if (+m.me) {
      if (D.kb && !m.img && str(m.t).trim()) { e.ty = t; e.rt = TGI.rate(m.t, D.sp); e.send = KY.ty(0, t, KY.strokes(m.t), e.rt).end + .35; e.at = e.send + .03; }
      else e.at = t;
      t = e.at + .7;
    } else { e.at = t; e.stream = t + .9; e.cps = 46; t = e.stream + GM.len(GM.lay(blocks(m.t))) / e.cps + .9; }
    return e;
  });
  return { L: L, sec: Math.round((t + 1) * 30) / 30 };
}
var cv = $('cv'), box = $('items'), store = TGI.store('editsoceur-gpt-chat-v1', DEF, function (d) { return Array.isArray(d.items); });
function render() { paint(cv, 2.4); }
var later = TGI.later(render);
function fonts() { return TGI.fonts(D.ph + D.items.map(function (m) { return str(m.t); }).join('')); }
function changed() { store.save(D); $('phBox').hidden = !D.input; $('spBox').hidden = !D.kb; render(); fonts().then(later); }
function list() {
  box.innerHTML = D.items.map(function (m, i) {
    return '<div class="pe" data-i="' + i + '"><label>' + (+m.me ? '내 말풍선' : '답변') + '<textarea rows="' + (+m.me ? 2 : 4) + '" data-f="t">' + esc(m.t) + '</textarea></label><label>' + (+m.me ? '사진 보내기' : '답변 사진') + '<input type="file" accept="image/*" data-f="img"></label><div class="ops"><button type="button" class="xb" data-a="u">↑</button><button type="button" class="xb" data-a="d">↓</button><button type="button" class="xb" data-a="x">✕ 삭제</button></div></div>';
  }).join('');
  setTimeout(function () { [].forEach.call(box.querySelectorAll('[data-f=img]'), function (i) { var m = D.items[+i.closest('.pe').dataset.i]; TGI.thumb(i, m && m.img); }); }, 80);
}
var ix = function (e) { return +e.target.closest('.pe').dataset.i; };
box.addEventListener('input', function (e) { if (e.target.dataset.f === 't') { D.items[ix(e)].t = e.target.value; changed(); } });
box.addEventListener('change', function (e) {
  if (e.target.dataset.f !== 'img') return;
  var m = D.items[ix(e)], f = e.target.files[0];
  if (!f) { delete m.img; changed(); return; }
  TGI.readImg(f, 900, false, function (u) { m.img = u; changed(); });
});
box.addEventListener('click', function (e) {
  var b = e.target.closest('[data-a]'); if (!b) return;
  var i = +b.closest('.pe').dataset.i, a = b.dataset.a, A = D.items;
  if (a === 'x') A.splice(i, 1); else { var j = a === 'u' ? i - 1 : i + 1; if (j < 0 || j >= A.length) return; var t = A[i]; A[i] = A[j]; A[j] = t; }
  list(); changed();
});
$('addU').onclick = function () { D.items.push({ me: 1, t: '' }); list(); changed(); };
$('addB').onclick = function () { D.items.push({ me: 0, t: '' }); list(); changed(); };
$('iIn').onchange = function () { D.input = this.checked; changed(); };
$('iPh').oninput = function () { D.ph = this.value; changed(); };
$('iKb').onchange = function () { D.kb = this.checked; changed(); };
$('iSp').onchange = function () { D.sp = this.value; changed(); };
function load() {
  D = store.load();
  $('iIn').checked = D.input; $('iPh').value = D.ph; $('iKb').checked = D.kb; $('iSp').value = D.sp; $('phBox').hidden = !D.input; $('spBox').hidden = !D.kb; $('msg').textContent = '';
  list(); render(); fonts().then(later);
}
$('reset').onclick = function () { if (!confirm('바꾼 내용을 모두 처음으로 되돌릴까요?')) return; store.clear(); load(); };
$('savePng').onclick = function () { TGI.png(this, fonts, function (c) { paint(c, 3); }, 'chatgpt-chat.png'); };
/* 이어붙인 영상(pagefilm.js)에서 부름 */
window.PF = async function () {
  await fonts(); await new Promise(function (r) { setTimeout(r, 600); });
  var P = plan(), c = document.createElement('canvas');
  return { sec: P.sec, frame: function (t) { paint(c, 886 / W, t, P); return c; } };
};
$('anim').onclick = function () {
  var b = this;
  fonts().then(function () {
    var P = plan();
    TGI.video(b, { fonts: fonts, sec: P.sec, pics: D.items.map(function (m) { return m.img; }), name: 'chatgpt-chat' + (D.kb ? '-keyboard' : '') + '.mp4', paint: function (c, u) { paint(c, 1080 / W, u, P); } });
  });
};
load();
[300, 1000, 2500].forEach(function (t) { setTimeout(render, t); });
})();

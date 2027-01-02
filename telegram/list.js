/* 텔레그램 채팅 목록(사용자 요청): 내 사진 · 스토리(최대 4명) · 대화(개수 제한 없음, 늘어난 만큼 화면이 길어짐).
   그림 도구는 lib/telegram/m/base.js(TGMO) 의 것. 움직임 없음. */
(function () {
'use strict';
var $ = function (i) { return document.getElementById(i); }, STORE = 'editsoceur-tg-list-v1', W = 393, D;
var BL = TGMO.BL, TX = TGMO.TX, GY = TGMO.GY, LN = TGMO.LN, WH = '#fff';
var tl = IG.tl, tm = IG.tm, lu = IG.lu, ico = TGMO.ico, rr = K.rr, cir = K.cir, line = K.line;
var row = function (a, name, msg, time, n) { return { a: a, name: name, msg: msg, time: time, n: n }; };
var DEF = {
  me: '', folder: 0,
  stories: [{ a: 'tg1', name: '민지' }, { a: 'tg2', name: '하린' }, { a: 'tg4', name: '태준' }, { a: 'tg5', name: '유키' }],
  rows: [row('tg1', '민지', '늦지 마라~', '오후 1:40', '2'), row('tg6', '루미너스 팬 수다방', '다들 오늘 9시 라이브 잊지 마 🔔', '오후 2:08', '58'),
    row('tg3', '앱 리뉴얼 프로젝트', '서연: B안 좋아요 👏', '오후 2:03', '2'), row('tg2', '하린 정', '😍 스티커', '오후 2:00', '3'),
    row('tg4', '루미너스 공식 팬페이지', '⭐ 비하인드 사진 공개', '오후 1:43', '3'), row('tg5', '엄마', '밥 꼭 챙겨 먹고 🍚', '오후 1:28', '1'),
    row('tg3', '연예 속보 NOW', '🖼 시상식 레드카펫 현장', '오후 1:13', '7')]
};
var IMG = {};   // 넣은 사진(data URL) → 그림
function img(src) {
  if (!src) return null;
  var i = IMG[src];
  if (!i) { i = IMG[src] = new Image(); i.onload = later; i.src = src; }
  return i.complete && i.naturalWidth ? i : null;
}
function avatar(src, key, n, x, y, r) {
  var im = img(src);
  if (im) K.clip(x - r, y - r, r * 2, r * 2, r, function () { K.cover(im, x - r, y - r, r * 2, r * 2); });
  else MM.av(key, n, x, y, r);
}
var height = function () { return Math.max(852, 242 + D.rows.length * 72 + 96); };
// H = 화면 높이, sc = 목록을 내린 길이(영상). 위쪽과 아래 탭 막대는 그대로
function paint(cv, px, H, sc) {
  H = H || height(); sc = sc || 0;
  var x = cv.getContext('2d'), w = Math.round(W * px), h = Math.round(H * px);
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  x.setTransform(w / W, 0, 0, h / H, 0, 0);
  K.on(x, function () {
    rr(-2, -2, W + 4, H + 4, 0, WH);
    D.rows.forEach(function (r, i) {
      var y = 242 + i * 72 - sc;
      if (y > H || y < 170) return;
      var n = String(r.n || '').trim();
      if (n === '0') n = '';
      avatar(r.av, r.a, i, 40, y + 36, 28);
      tl(r.name, 80, y + 24, 16, 600, TX, 'left', 220);
      tl(r.msg, 80, y + 47, 14.5, 400, GY, 'left', n ? 250 : 300);
      tl(r.time, 381, y + 22, 12.5, 400, GY, 'right');
      rr(80, y + 71.5, 313, .6, 0, LN);
      if (n) TGMO.cnt(n, 381, y + 48);
    });
    rr(-2, -2, W + 4, 244, 0, WH);
    TGMO.glass(14, 56, 58, 36); tm('편집', 43, 79, 15, 600, TX); tm('채팅', 196.5, 80, 17, 600, TX);
    TGMO.gbtn(321, 74, 'plus'); TGMO.gbtn(367, 74, 'note-pencil');
    [{ me: 1, name: '내 스토리' }].concat(D.stories).forEach(function (s, i) {
      var cx = 45 + i * 76;
      if (i) { var g = x.createLinearGradient(cx - 30, 120, cx + 30, 180); g.addColorStop(0, '#35c759'); g.addColorStop(1, BL); x.strokeStyle = g; x.lineWidth = 2.2; x.beginPath(); x.arc(cx, 146, 29, 0, 7); x.stroke(); }
      avatar(s.me ? D.me : s.av, s.me ? 'tgme' : s.a, i, cx, 146, 26);
      if (!i) { cir(cx + 19, 165, 10, WH); cir(cx + 19, 165, 8, BL); line([[cx + 15, 165], [cx + 23, 165]], WH, 1.6); line([[cx + 19, 161], [cx + 19, 169]], WH, 1.6); }
      tm(s.name, cx, 191, 11.5, 500, TX);
    });
    var fx = 14;
    ['전체', '개인', '그룹', '채널'].forEach(function (s, i) {
      var w = K.tw(s, 14, 600) + 26, on = i === (+D.folder || 0);
      if (on) rr(fx, 203, w, 30, 15, 'rgba(42,171,238,.14)');
      tm(s, fx + w / 2, 223, 14, 600, on ? BL : GY); fx += w + 4;
    });
    // 아래 탭 막대: 화면이 길어지면 같이 내려감. 설정 자리는 내 사진
    var mine = img(D.me), old = MM.IM.tgme;
    if (mine) MM.IM.tgme = mine;
    x.save(); x.translate(0, H - 852); TGMO.tabbar(2); x.restore();
    MM.IM.tgme = old;
  });
}
var cv = $('cv'), timer;
function render() { paint(cv, 2 * Math.min(1, Math.sqrt(2000 / height()))); }
function later() { clearTimeout(timer); timer = setTimeout(render, 60); }
// 쓰는 이모지·글꼴을 받은 뒤 다시 그림
function fonts() {
  var all = D.rows.map(function (r) { return r.name + r.msg; }).join('') + D.stories.map(function (s) { return s.name; }).join('');
  return Promise.race([Promise.all([document.fonts.load('17px Emj', all || '가'), document.fonts.load('400 17px Pretendard', '가A'), document.fonts.load('600 17px Pretendard', '가A')]).catch(function () {}), new Promise(function (r) { setTimeout(r, 8000); })]);
}
function changed() { try { localStorage.setItem(STORE, JSON.stringify(D)); $('msg').textContent = ''; } catch (e) { $('msg').textContent = '저장 공간이 부족해 새로고침하면 일부가 사라질 수 있어요.'; } render(); fonts().then(later); }

// ===== 편집칸 =====
var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
var OPS = '<div class="ops"><button type="button" class="xb" data-a="u">↑</button><button type="button" class="xb" data-a="d">↓</button><button type="button" class="xb" data-a="x">✕ 삭제</button></div>';
var field = function (n, f, v, extra) { return '<label>' + n + '<input data-f="' + f + '" value="' + esc(v) + '"' + (extra || '') + '></label>'; };
var PHOTO = '<label>프로필 사진<input type="file" accept="image/*" data-f="av"></label>';
var LISTS = {
  stories: function (s) { return PHOTO + field('이름', 'name', s.name); },
  rows: function (r) { return PHOTO + field('이름', 'name', r.name) + field('내용', 'msg', r.msg) + field('시간', 'time', r.time) + field('안 읽은 수', 'n', r.n, ' inputmode="numeric" placeholder="없음"'); }
};
function thumb(input, src) {
  var c = input && input.closest('.upl'); if (!c || !src) return;
  c.querySelector('.upl-th img').src = src; c.querySelector('.upl-th span').hidden = true; c.querySelector('.upl-name').textContent = '넣은 사진';
}
function thumbs() {
  setTimeout(function () {
    thumb($('iMe'), D.me);
    Object.keys(LISTS).forEach(function (k) { [].forEach.call($(k).querySelectorAll('[data-f=av]'), function (i) { var o = D[k][+i.closest('.pe').dataset.i]; thumb(i, o && o.av); }); });
  }, 80);
}
function draw(k) {
  $(k).innerHTML = D[k].map(function (o, i) { return '<div class="pe" data-i="' + i + '">' + LISTS[k](o) + OPS + '</div>'; }).join('');
  $('addStory').disabled = D.stories.length >= 4;
  thumbs();
}
// 가운데 정사각형 256px
function readImg(file, cb) {
  var url = URL.createObjectURL(file), i = new Image();
  i.onload = function () {
    var c = document.createElement('canvas'), s = Math.min(i.width, i.height); c.width = c.height = Math.min(256, s);
    var g = c.getContext('2d'); g.fillStyle = WH; g.fillRect(0, 0, c.width, c.height);
    g.drawImage(i, (i.width - s) / 2, (i.height - s) / 2, s, s, 0, 0, c.width, c.height);
    URL.revokeObjectURL(url); cb(c.toDataURL('image/jpeg', .9));
  };
  i.onerror = function () { URL.revokeObjectURL(url); $('msg').textContent = '사진을 열 수 없어요.'; };
  i.src = url;
}
Object.keys(LISTS).forEach(function (k) {
  $(k).addEventListener('input', function (e) {
    var pe = e.target.closest('.pe'), f = e.target.dataset.f; if (!pe || !f || f === 'av') return;
    D[k][+pe.dataset.i][f] = e.target.value; changed();
  });
  $(k).addEventListener('change', function (e) {
    var pe = e.target.closest('.pe'); if (!pe || e.target.dataset.f !== 'av') return;
    var o = D[k][+pe.dataset.i], f = e.target.files[0];
    if (!f) { delete o.av; changed(); return; }
    readImg(f, function (u) { o.av = u; changed(); });
  });
  $(k).addEventListener('click', function (e) {
    var b = e.target.closest('[data-a]'), pe = e.target.closest('.pe'); if (!b || !pe) return;
    var L = D[k], i = +pe.dataset.i, a = b.dataset.a;
    if (a === 'x') L.splice(i, 1);
    else { var j = a === 'u' ? i - 1 : i + 1; if (j < 0 || j >= L.length) return; var t = L[i]; L[i] = L[j]; L[j] = t; }
    draw(k); changed();
  });
});
var key = function (n) { return 'tg' + (n % 6 + 1); };
$('addStory').onclick = function () { if (D.stories.length >= 4) return; D.stories.push({ a: key(D.stories.length), name: '새 친구' }); draw('stories'); changed(); };
$('addRow').onclick = function () { D.rows.push(row(key(D.rows.length), '새 대화', '새 메시지', '오후 2:00', '')); draw('rows'); changed(); };
$('iMe').onchange = function () {
  var f = this.files[0];
  if (!f) { D.me = ''; changed(); return; }
  readImg(f, function (u) { D.me = u; changed(); });
};
function load() {
  try { D = JSON.parse(localStorage.getItem(STORE)); if (!D || !D.rows || !D.stories) throw 0; } catch (e) { D = JSON.parse(JSON.stringify(DEF)); }
  $('iFolder').value = D.folder || 0; $('msg').textContent = ''; draw('stories'); draw('rows'); render(); fonts().then(later);
}
$('iFolder').onchange = function () { D.folder = +this.value; changed(); };
// 영상: 9:16 고정, 목록이 바닥까지 스크롤(미리보기에서 빠르기를 고름)
$('anim').onclick = function () {
  var b = this; b.disabled = true;
  fonts().then(function () {
    b.disabled = false;
    var H = 1920 / 1080 * W, tmp = document.createElement('canvas');
    scrollVideo({ name: 'telegram-chats.mp4', dist: Math.max(0, height() - H), draw: function (x, y) { paint(tmp, 1080 / W, H, y); x.drawImage(tmp, 0, 0, 1080, 1920); } });
  });
};
$('reset').onclick = function () { if (!confirm('바꾼 내용을 모두 처음으로 되돌릴까요?')) return; try { localStorage.removeItem(STORE); } catch (e) {} $('iMe').value = ''; load(); };
/* 이어붙인 영상(pagefilm.js)에서 부름 */
window.PF = async function () {
  await fonts(); await new Promise(function (r) { setTimeout(r, 600); });
  var H = 1920 / 1080 * W, tmp = document.createElement('canvas'), dist = Math.max(0, height() - H);
  return { sec: Math.max(3, dist / 130 + 2), frame: function (t) { var y = Math.min(dist, Math.max(0, t - 1) * 130), g = tmp.getContext('2d'); paint(tmp, 886 / W, H, y); if (window.TOUCH) { g.save(); g.setTransform(886 / W, 0, 0, 886 / W, 0, 0); TOUCH.scroll(g, { u: t, a: 1, T: dist / 130, off: y }, W, H, 0); g.restore(); } return tmp; } };
};
$('savePng').onclick = function () {
  var b = this; b.disabled = true;
  fonts().then(function () {
    var c = document.createElement('canvas'); paint(c, Math.min(3, Math.sqrt(15e6 / (W * height()))));
    c.toBlob(function (bl) {
      b.disabled = false; if (!bl) { $('msg').textContent = '저장하지 못했어요. 다시 눌러 주세요.'; return; }
      var a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = 'telegram-chats.png'; document.body.appendChild(a); a.click(); a.remove();
    }, 'image/png');
  });
};
load();
// 기본 그림은 늦게 올 수 있음
[300, 1000, 2500].forEach(function (t) { setTimeout(render, t); });
})();

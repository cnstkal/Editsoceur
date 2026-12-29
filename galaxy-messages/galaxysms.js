/* 갤럭시 문자: 채팅방·대화 목록 편집 + PNG 저장 */
(function () {
'use strict';
var $ = function (i) { return document.getElementById(i); }, STORE = 'galaxysms_v2', S;
const SVG = (body, vb = '0 0 24 24', w = 24, h = 24) => `<svg width="${w}" height="${h}" viewBox="${vb}" fill="none" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
const line = (d, c = '#111', sw = 1.7) => `<path d="${d}" stroke="${c}" stroke-width="${sw}"/>`;
const I = {
  search: SVG(`<circle cx="10.5" cy="10.5" r="6.5" stroke="#111" stroke-width="1.8"/>${line('M15.5 15.5 20.5 20.5', '#111', 1.8)}`),
  more: SVG(`<g fill="#111"><circle cx="12" cy="5" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="12" cy="19" r="1.7"/></g>`),
  back: SVG(line('M15 4.5 7.5 12l7.5 7.5', '#111', 2)),
  call: SVG(line('M5.2 3.8h3.3l1.7 4.6-2.2 1.6c1.3 2.8 3.2 4.7 6 6l1.6-2.2 4.6 1.7v3.3c0 1-.8 1.7-1.8 1.7C10.500 20.3 3.700 13.5 3.500 5.600c0-1 .7-1.8 1.7-1.8z')),
  plus: SVG(line('M12 4.500v15M4.500 12h15', '#333', 1.9)),
  gallery: SVG(`<rect x="3.500" y="3.500" width="17" height="17" rx="4.500" stroke="#333" stroke-width="1.7"/><circle cx="15.500" cy="8.800" r="1.5" fill="#333"/>${line('M4 17l5-5.200 4.500 4.500 2.500-2.300 4 3.800', '#333')}`),
  camera: SVG(`${line('M3.500 9a2.500 2.500 0 0 1 2.500-2.500h1.500L9 4.500h6l1.500 2H18A2.500 2.500 0 0 1 20.500 9v8a2.500 2.500 0 0 1-2.500 2.500H6A2.500 2.500 0 0 1 3.500 17z', '#333')}<circle cx="12" cy="12.800" r="3.600" stroke="#333" stroke-width="1.7"/>`),
  emoji: SVG(`<circle cx="12" cy="12" r="9" stroke="#555" stroke-width="1.6"/><g fill="#555"><circle cx="8.800" cy="10" r="1.2"/><circle cx="15.200" cy="10" r="1.2"/></g>${line('M8.200 14.200q3.800 3.400 7.600 0', '#555', 1.6)}`),
  send: SVG(`<path d="M4.300 4.400 21 12 4.300 19.600l1.900-6.300L14 12l-7.800-1.300z" fill="#b4b6bb"/>`),
  compose: SVG(`<path d="M5 4h14a2.500 2.500 0 0 1 2.500 2.500v9A2.500 2.500 0 0 1 19 18h-8l-5.500 3.500V18H5a2.500 2.500 0 0 1-2.500-2.500v-9A2.500 2.500 0 0 1 5 4z" fill="#fff"/>${line('M8 9.500h8M8 13h5', '#3478f6', 1.8)}`, '0 0 24 24', 28, 28),
};

// 프로필: 그림(사진 대신) 또는 기본 아바타
const pic = b => `<svg class="av" viewBox="0 0 48 48">${b}</svg>`;
const person = c => pic(`<rect width="48" height="48" fill="${c}"/><circle cx="24" cy="19" r="8.500" fill="#fff"/><path d="M7.500 44c1-10 8-14.500 16.500-14.500S39.500 34 40.500 44v4h-33z" fill="#fff"/>`);
const A = {
  min: person('#8fb4ea'),
  park: pic(`<rect width="48" height="48" fill="#9fd0ee"/><circle cx="35" cy="13" r="6" fill="#fff3c4"/><path d="M-4 42 15 18l13 17 7-8 17 19v4H-4z" fill="#557a68"/><path d="M-4 44q20-10 56-2v8H-4z" fill="#36574a"/>`),
  woo: person('#b9a6e0'),
  lee: pic(`<rect width="48" height="48" fill="#f3d9c8"/><path d="M10 24 11 7l10 8h6L37 7l1 17z" fill="#6d5a52"/><ellipse cx="24" cy="27" rx="15" ry="13" fill="#7d6960"/><ellipse cx="24" cy="33" rx="8" ry="6" fill="#f6ece6"/><g fill="#1d1816"><circle cx="18" cy="25" r="2"/><circle cx="30" cy="25" r="2"/><path d="M22 30h4l-2 2.500z"/></g>`),
  mom: pic(`<rect width="48" height="48" fill="#dbe9cf"/><g stroke="#5d8a4d" stroke-width="2"><path d="M24 48V24M15 48q0-14 2-18M34 48q0-12-2-17" fill="none"/></g>${[[24, 19, '#e8788a'], [15, 27, '#f2b33d'], [33, 28, '#fff']].map(([x, y, c]) => [0, 72, 144, 216, 288].map(a => `<ellipse cx="${x}" cy="${y - 5}" rx="3.600" ry="5" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`).join('') + `<circle cx="${x}" cy="${y}" r="2.800" fill="#7a4b24"/>`).join('')}`),
  choi: pic(`<rect width="48" height="48" fill="#f7b38a"/><rect y="26" width="48" height="22" fill="#4f6f9c"/><circle cx="24" cy="26" r="9" fill="#ffe3a3"/><rect y="27" width="48" height="21" fill="#4f6f9c"/><path d="M15 31h18M19 36h10M21 41h6" stroke="#ffd9a0" stroke-width="1.500"/>`),
  han: person('#7fc8bd'),
  s: person('#e6a9b8'),
  dad: person('#a9b4c2'),
};


var DEF = {
  view: 'chat', name: '한지우', av: '',
  list: [
    { a: 'min', n: '김민수', m: '오늘 뭐 해?', t: '오후 6:05', u: '2' },
    { a: 'park', n: '박지훈', m: '사진 보냈어 확인해 봐', t: '오후 5:58', u: '1' },
    { a: 'han', n: '한지우', m: '응 도착하면 연락할게 ㅎㅎ', t: '오후 5:44', u: '' },
    { a: 'lee', n: '이서연', m: 'ㅋㅋㅋㅋ 진짜?', t: '오후 4:27', u: '3' },
    { a: 'choi', n: '최유진', m: '내일 몇 시에 만날까?', t: '오후 2:13', u: '' },
    { a: 'mom', n: '엄마', m: '집에 올 때 연락해', t: '오전 11:36', u: '' },
    { a: 'woo', n: '정우영', m: '지금 어디야?', t: '어제', u: '' },
    { a: 'dad', n: '아빠', m: '그래 조심히 다녀와', t: '어제', u: '' },
    { a: 's', n: '윤서아', m: '고마워! 다음에 내가 살게', t: '12월 25일', u: '' },
  ],
  items: [
    { k: 'd', t: '12월 27일 일요일' },
    { k: 'm', me: 0, x: '내일 저녁에 시간 돼?', t: '오후 9:14' },
    { k: 'm', me: 1, x: '응 괜찮아! 어디서 볼까?', t: '오후 9:20' },
    { k: 'm', me: 0, x: '우리 집 근처에서 밥 먹자', t: '오후 9:21' },
    { k: 'm', me: 1, x: '좋아 내일 출발할 때 말할게', t: '오후 9:23' },
    { k: 'd', t: '12월 28일 월요일' },
    { k: 'm', me: 0, x: '오늘 몇 시쯤 도착해?', t: '오후 5:36' },
    { k: 'm', me: 1, x: '한 7시 정도 될 것 같아', t: '오후 5:40' },
    { k: 'm', me: 0, x: '오키 그럼 기다리고 있을게', t: '오후 5:42' },
    { k: 'm', me: 1, x: '응 도착하면 연락할게 ㅎㅎ', t: '오후 5:44' },
  ]
};

var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
var copy = function (o) { return JSON.parse(JSON.stringify(o)); };
function persist() { try { localStorage.setItem(STORE, JSON.stringify(S)); } catch (e) { $('msg').textContent = '저장 공간이 부족해 새로고침하면 사진이 사라질 수 있어요.'; } }

// 사진을 안 넣으면 기본 그림
var face = function (src, key) { return src ? '<img class="g-av" alt="" src="' + src + '">' : (A[key] || A.s).replace('class="av"', 'class="g-av"'); };

function listPage() {
  return '<div class="g-st"></div><div class="g-title">메시지</div><div class="g-tools">' + I.search + I.more + '</div><div class="g-rows">' +
    S.list.map(function (r) {
      var u = String(r.u || '').trim(); if (u === '0') u = '';
      return '<div class="g-row' + (u ? ' g-un' : '') + '">' + face(r.av, r.a) + '<div class="g-c"><div class="g-l1"><b>' + esc(r.n) + '</b><time>' + esc(r.t) + '</time></div><div class="g-l2"><p>' + esc(r.m) + '</p>' + (u ? '<i>' + esc(u) + '</i>' : '') + '</div></div></div>';
    }).join('') + '</div><div class="g-fab">' + I.compose + '</div><div class="g-nv"></div>';
}
function chatPage() {
  return '<div class="g-st"></div><div class="g-bar">' + I.back + face(S.av, 'han') + '<b>' + esc(S.name) + '</b>' + I.call + I.search + I.more + '</div><div class="g-talk">' +
    S.items.map(function (m) {
      if (m.k === 'd') return '<div class="g-day">' + esc(m.t) + '</div>';
      var b = m.img ? '<div class="g-b g-ph"><img alt="" src="' + m.img + '"></div>' : '<div class="g-b">' + esc(m.x) + '</div>', t = '<time>' + esc(m.t) + '</time>';
      return '<div class="g-m ' + (m.me ? 'g-out">' + t + b : 'g-in">' + b + t) + '</div>';
    }).join('') + '</div><div class="g-input">' + I.plus + I.gallery + I.camera + '<div class="g-pill"><span>문자 메시지</span>' + I.emoji + '</div>' + I.send + '</div><div class="g-nv"></div>';
}
function fit() { var w = $('gpWrap'), s = Math.min(1, w.clientWidth / 360); $('gp').style.transform = 'scale(' + s + ')'; w.style.height = 780 * s + 'px'; }
function render() { $('gp').innerHTML = S.view === 'list' ? listPage() : chatPage(); $('iView').value = S.view; }

// ===== 편집칸 =====
var OPS = '<div class="ops"><button type="button" class="xb" data-a="u">↑</button><button type="button" class="xb" data-a="d">↓</button><button type="button" class="xb" data-a="x">✕ 삭제</button></div>';
var field = function (name, f, v) { return '<label>' + name + '<input data-f="' + f + '" value="' + esc(v) + '"></label>'; };
var photo = function (name) { return '<label>' + name + '<input type="file" accept="image/*" data-f="img"></label>'; };
function drawList() {
  $('rows').innerHTML = S.list.map(function (r, i) {
    return '<div class="pe" data-i="' + i + '">' + field('이름', 'n', r.n) + field('내용', 'm', r.m) + field('시간', 't', r.t) + field('안읽음', 'u', r.u) + photo('프로필 사진') + OPS + '</div>';
  }).join('');
  thumbs();
}
function drawItems() {
  $('items').innerHTML = S.items.map(function (m, i) {
    if (m.k === 'd') return '<div class="pe" data-i="' + i + '">' + field('날짜', 't', m.t) + OPS + '</div>';
    return '<div class="pe" data-i="' + i + '"><label>보낸 사람<select data-f="me"><option value="0"' + (m.me ? '' : ' selected') + '>상대</option><option value="1"' + (m.me ? ' selected' : '') + '>나</option></select></label>' +
      '<label>내용<textarea rows="2" data-f="x">' + esc(m.x) + '</textarea></label>' + field('시간', 't', m.t) + photo('사진 보내기') + OPS + '</div>';
  }).join('');
  thumbs();
}
// upl.js 가 만든 사진 카드에 저장해 둔 사진을 보여 줌
function thumb(input, src) {
  var c = input && input.closest('.upl'); if (!c || !src) return;
  var im = c.querySelector('.upl-th img'); im.src = src; c.querySelector('.upl-th span').hidden = true; c.querySelector('.upl-name').textContent = '넣은 사진';
}
function thumbs() {
  setTimeout(function () {
    thumb($('iAv'), S.av);
    [['rows', 'list', 'av'], ['items', 'items', 'img']].forEach(function (g) {
      [].forEach.call($(g[0]).querySelectorAll('[data-f=img]'), function (inp) { var r = S[g[1]][+inp.closest('.pe').dataset.i]; thumb(inp, r && r[g[2]]); });
    });
  }, 80);
}
// 긴 변을 max 로 줄여 담음. square 면 가운데 정사각형
function readImg(file, max, square, cb) {
  var url = URL.createObjectURL(file), im = new Image();
  im.onload = function () {
    var c = document.createElement('canvas'), s = Math.min(im.width, im.height);
    var sw = square ? s : im.width, sh = square ? s : im.height, k = Math.min(1, max / Math.max(sw, sh));
    c.width = Math.round(sw * k); c.height = Math.round(sh * k);
    var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
    g.drawImage(im, (im.width - sw) / 2, (im.height - sh) / 2, sw, sh, 0, 0, c.width, c.height);
    URL.revokeObjectURL(url); cb(c.toDataURL('image/jpeg', 0.92));
  };
  im.onerror = function () { URL.revokeObjectURL(url); $('msg').textContent = '사진을 열 수 없어요.'; };
  im.src = url;
}
function wire(box, key, redraw, avKey) {
  $(box).addEventListener('input', function (e) {
    var pe = e.target.closest('.pe'), f = e.target.dataset.f; if (!pe || !f || f === 'img') return;
    S[key][+pe.dataset.i][f] = f === 'me' ? +e.target.value : e.target.value; persist(); render();
  });
  $(box).addEventListener('change', function (e) {
    var pe = e.target.closest('.pe'); if (!pe || e.target.dataset.f !== 'img') return;
    var row = S[key][+pe.dataset.i], f = e.target.files[0];
    if (!f) { delete row[avKey]; persist(); render(); return; }
    readImg(f, avKey === 'av' ? 256 : 900, avKey === 'av', function (u) { row[avKey] = u; persist(); render(); });
  });
  $(box).addEventListener('click', function (e) {
    var b = e.target.closest('[data-a]'), pe = e.target.closest('.pe'); if (!b || !pe) return;
    var L = S[key], i = +pe.dataset.i, a = b.dataset.a;
    if (a === 'x') L.splice(i, 1);
    else { var j = a === 'u' ? i - 1 : i + 1; if (j < 0 || j >= L.length) return; var t = L[i]; L[i] = L[j]; L[j] = t; }
    persist(); redraw(); render();
  });
}
wire('rows', 'list', drawList, 'av');
wire('items', 'items', drawItems, 'img');
$('addRow').onclick = function () { S.list.push({ a: 's', n: '새 대화', m: '새 메시지', t: '오후 12:00', u: '' }); persist(); drawList(); render(); };
$('addMsg').onclick = function () { S.items.push({ k: 'm', me: 0, x: '새 메시지', t: '오후 12:00' }); persist(); drawItems(); render(); };
$('addDay').onclick = function () { S.items.push({ k: 'd', t: '12월 29일 화요일' }); persist(); drawItems(); render(); };
$('iView').onchange = function () { S.view = this.value; persist(); render(); };
$('iN').oninput = function () { S.name = this.value; persist(); render(); };
$('iAv').onchange = function () {
  var f = this.files[0];
  if (!f) { S.av = ''; persist(); render(); return; }
  readImg(f, 256, true, function (u) { S.av = u; persist(); render(); });
};
// 목록·채팅 탭을 누르면 미리보기도 그 화면으로
document.querySelector('.ps-side').addEventListener('click', function (e) {
  var b = e.target.closest('.ps-seg button'); if (!b) return;
  var v = { '목록': 'list', '채팅': 'chat' }[b.textContent];
  if (v) { S.view = v; persist(); render(); }
});

function load() {
  try { S = JSON.parse(localStorage.getItem(STORE)); if (!S || !S.list || !S.items) S = copy(DEF); } catch (e) { S = copy(DEF); }
  $('iN').value = S.name; $('msg').textContent = '';
  drawList(); drawItems(); render(); fit();
}
$('reset').onclick = function () { try { localStorage.removeItem(STORE); } catch (e) {} $('iAv').value = ''; load(); };
$('savePng').onclick = function () {
  var btn = this, gp = $('gp'), prev = gp.style.transform; btn.disabled = true; $('msg').textContent = '';
  gp.style.transform = 'none';
  document.fonts.ready.then(function () { return htmlToImage.toBlob(gp, { pixelRatio: 4, width: 360, height: 780 }); })
    .then(function (bl) {
      var a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = 'galaxy-messages-' + S.view + '.png';
      document.body.appendChild(a); a.click(); a.remove();
    })
    .catch(function () { $('msg').textContent = 'PNG 저장에 실패했어요.'; })
    .then(function () { gp.style.transform = prev; btn.disabled = false; });
};
window.addEventListener('resize', fit);
if (window.ResizeObserver) new ResizeObserver(fit).observe($('gpWrap'));
load();
})();

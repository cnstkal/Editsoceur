/* 위챗 화면 4개(한국어) 편집: <body data-screen="chats|contacts|chat|profile"> */
(function () {
'use strict';
var $ = function (i) { return document.getElementById(i); }, SC = document.body.getAttribute('data-screen'), STORE = 'wechat-ko-v1-' + SC, D;
const SVG = (b, w, h = w, vb = '0 0 24 24') => `<svg width="${w}" height="${h}" viewBox="${vb}" fill="none" stroke-linecap="round" stroke-linejoin="round">${b}</svg>`;
const P = (d, c = '#181818', w = 1.5, f = 'none') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${f}"/>`;
const C = (x, y, r, c = '#181818', w = 1.5, f = 'none') => `<circle cx="${x}" cy="${y}" r="${r}" stroke="${c}" stroke-width="${w}" fill="${f}"/>`;



const sq = (b, bg) => `<svg class="av" viewBox="0 0 48 48"><rect width="48" height="48" fill="${bg}"/>${b}</svg>`;
const face = (skin, hair, shirt, long, extra = '') => `${long ? `<path d="M10 40C8 14 16 7 24 7s16 7 14 33z" fill="${hair}"/>` : ''}<path d="M6 48c1-11 9-15 18-15s17 4 18 15z" fill="${shirt}"/><rect x="20" y="27" width="8" height="9" rx="4" fill="${skin}"/><ellipse cx="24" cy="21" rx="10" ry="11.500" fill="${skin}"/><path d="M13.500 21C12 10 18 7.500 25 8s11 5 9.500 13c-2-5-4-7-6-8-4 4-10 5-15 8z" fill="${hair}"/><g fill="#33251f"><circle cx="20" cy="22" r="1.1"/><circle cx="28" cy="22" r="1.1"/></g><path d="M21 27q3 2 6 0" stroke="#a4523f" stroke-width="1.1" fill="none"/>${extra}`;
const A = {
  me: sq(`<circle cx="33" cy="14" r="7" fill="#fff6c9"/><path d="M0 34q12-8 24-2t24-3v19H0z" fill="#3f7fa8"/><path d="M0 41q14-6 26 0t22-1v8H0z" fill="#285f85"/><circle cx="17" cy="24" r="4" fill="#23333f"/><path d="M11 40c0-8 2-11 6-11s6 3 6 11z" fill="#23333f"/>`, '#f6b48f'),
  zhang: sq(face('#eec09c', '#1f1a18', '#33475c'), '#a9c6dd'),
  lin: sq(face('#f6cdb0', '#3a241c', '#fff', true), '#f3c9cf'),
  yu: sq(`<path d="M11 24 12 8l9 8h6l9-8 1 16z" fill="#f0a44b"/><ellipse cx="24" cy="28" rx="16" ry="14" fill="#f4ad55"/><ellipse cx="24" cy="34" rx="9" ry="7" fill="#fff4e6"/><g fill="#2a1d14"><circle cx="17" cy="25" r="2.200"/><circle cx="31" cy="25" r="2.200"/><path d="M22 31h4l-2 2.500z"/></g>`, '#cfe4c4'),
  wang: sq(`<path d="M-2 40 14 16l11 17 7-9 18 22v4H-2z" fill="#4d6f5f"/><path d="M14 16l5 8-4-2-3 3-3-2z" fill="#fff"/><circle cx="36" cy="11" r="4.500" fill="#fff"/>`, '#8fc3e8'),
  chen: sq(face('#e9b893', '#2b2320', '#7a8a52', false, '<g stroke="#222" stroke-width="1" fill="none"><circle cx="20" cy="22" r="3.200"/><circle cx="28" cy="22" r="3.200"/><path d="M23.200 22h1.600"/></g>'), '#e6dcc3'),
  lina: sq(face('#f4c8a8', '#171210', '#c65b62', true), '#d8d2ea'),
  zhao: sq(face('#f7d3b8', '#6a4230', '#4f8d8a', true), '#f6e3b4'),
  zhou: sq(`<circle cx="24" cy="24" r="14" fill="#e8663d"/><path d="M10 24h28M24 10v28M14 14q10 10 0 20M34 14q-10 10 0 20" stroke="#3a1d12" stroke-width="1.400" fill="none"/>`, '#2e3a4d'),
  alex: sq(face('#d9a178', '#5a3a22', '#222', false), '#c9d3d9'),
  anna: sq([[24, 16], [15, 27], [33, 29]].map(([x, y]) => [0, 72, 144, 216, 288].map(a => `<ellipse cx="${x}" cy="${y - 5}" rx="3.600" ry="5" fill="#fff" transform="rotate(${a} ${x} ${y})"/>`).join('') + `<circle cx="${x}" cy="${y}" r="3" fill="#f2b92f"/>`).join(''), '#6f9a62'),
  mom: sq(`<circle cx="24" cy="24" r="12" fill="#e9607a"/><path d="M24 15a9 9 0 1 1-8 12 7 7 0 1 0 11-8 5 5 0 1 1-6 7" stroke="#b83552" stroke-width="2" fill="none"/><path d="M8 40q8-12 16-4-8 8-16 4zM40 40q-8-12-16-4 8 8 16 4z" fill="#5f8f4e"/>`, '#fbe9e3'),
  file: sq(`<path d="M14 9h14l8 8v22H14z" fill="#fff"/><path d="M28 9v8h8" fill="#bfeccf"/><path d="M19 27h10M25 22.500l5 4.500-5 4.500" stroke="#07c160" stroke-width="2.600" fill="none"/>`, '#07c160'),
  sub: sq(`<path d="M11 12h26v24H11z" fill="#fff"/><path d="M16 19h16M16 24h16M16 29h10" stroke="#2f7fe0" stroke-width="2.400"/>`, '#2f7fe0'),
};
const atiny = `<circle cx="24" cy="24" r="24" fill="#16161a"/><path d="M14 33 24 11l10 22-10-6z" fill="#f4c542"/>`;
A.ateez = sq(atiny, '#2b2b31');
const ICON = {
  chat: on => on ? SVG(P('M12 3.500c5.500 0 9.800 3.600 9.800 8.100s-4.300 8.100-9.800 8.100c-1 0-2-.1-2.900-.4L4.800 21.500l.9-3.700C3.600 16.300 2.200 14.100 2.200 11.600 2.200 7.100 6.500 3.500 12 3.500z', '#07c160', 1, '#07c160'), 26) : SVG(P('M12 3.800c5.300 0 9.500 3.500 9.500 7.800s-4.200 7.800-9.500 7.800c-1 0-2-.1-2.900-.4L5 21l.8-3.500c-2-1.400-3.3-3.500-3.3-5.9 0-4.300 4.200-7.800 9.500-7.800z'), 26),
  book: on => { const c = on ? '#07c160' : '#181818'; return SVG(P('M9.500 3.500c2.300 0 3.700 1.800 3.700 4.100 0 1.900-.9 3.500-2 4.400v1.600l4.600 2.400c.6.300 1 1 1 1.700V20H2.500v-2.3c0-.7.400-1.400 1-1.700L8 13.600V12c-1.100-.9-2-2.500-2-4.400 0-2.300 1.200-4.100 3.500-4.1z', c, 1.5, on ? c : 'none') + P('M17 7h5M17.500 11h4.500M19 15h3', c), 26); },
  compass: SVG(C(12, 12, 9.300) + P('M16.200 7.800 13.800 13.800 7.800 16.200l2.4-6z'), 26),
  me: on => { const c = on ? '#07c160' : '#181818'; return SVG(P('M12 3.500c2.500 0 4 1.900 4 4.400 0 2-.9 3.700-2.200 4.600v1.300l5.400 2.600c.8.4 1.3 1.200 1.300 2.100V20h-17v-1.500c0-.9.500-1.700 1.300-2.1l5.400-2.6v-1.3C8.900 11.600 8 9.900 8 7.900c0-2.5 1.500-4.400 4-4.400z', c, 1.5, on ? c : 'none'), 26); },
  search: (s = 24, c = '#181818') => SVG(C(10.500, 10.500, 7, c) + P('M15.700 15.700 21 21', c), s),
  plus: SVG(C(12, 12, 10) + P('M12 7v10M7 12h10'), 24),
  addf: SVG(C(10, 8, 4.200) + P('M2.500 20c0-4 3.300-6.5 7.500-6.500 1.500 0 2.900.3 4 .9M18 13.500v7M14.500 17h7'), 25),
  back: SVG(P('M15 4 7 12l8 8', '#181818', 1.8), 24),
  dots: SVG('<g fill="#181818"><circle cx="4.500" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19.500" cy="12" r="1.8"/></g>', 24),
  chev: SVG(P('m9 5 7 7-7 7', '#b2b2b2', 1.6), 16),
  mute: SVG(P('M6.500 17V11a5.500 5.500 0 0 1 11 0v6M4 17h16M10 20h4M3 3l18 18', '#b2b2b2', 1.5), 15),
};
var PHOTO = `<svg class="w-photo" viewBox="0 0 150 180"><rect width="150" height="180" fill="#d9c1a3"/><rect y="118" width="150" height="62" fill="#9b7350"/><path d="M20 62h58l6 84H14z" fill="#e9e0cf"/><path d="M34 64V50a15 15 0 0 1 30 0v14" stroke="#8c7b63" stroke-width="3" fill="none"/><text x="49" y="108" font-size="12" text-anchor="middle" fill="#6d5a43">MARKET</text><path d="M26 62q4-22 14-6 8-24 18-2 10-12 14 8z" fill="#6c9a4a"/><ellipse cx="112" cy="146" rx="28" ry="7" fill="#7b5a3d" opacity=".5"/><path d="M92 106h38l-5 40H97z" fill="#fff"/><path d="M92 106h38l-1 8H93z" fill="#c9473d"/><path d="M104 106l8-30" stroke="#3a7d5c" stroke-width="4"/><circle cx="87" cy="152" r="12" fill="#e8862f"/><circle cx="106" cy="160" r="11" fill="#f09a3c"/><path d="M87 140q4-6 9-4" stroke="#4c7a34" stroke-width="3" fill="none"/></svg>`;
var STICKER = `<svg class="w-sticker" viewBox="0 0 100 100"><path d="M18 40 16 12l24 14M82 40l2-28-24 14" fill="#fff" stroke="#3b2c22" stroke-width="3" stroke-linejoin="round"/><ellipse cx="50" cy="57" rx="39" ry="33" fill="#fff" stroke="#3b2c22" stroke-width="3"/><path d="M29 52q6-8 12 0M59 52q6-8 12 0" fill="none" stroke="#3b2c22" stroke-width="3.500" stroke-linecap="round"/><path d="M42 64q8 14 16 0z" fill="#e8707a" stroke="#3b2c22" stroke-width="2.500" stroke-linejoin="round"/><ellipse cx="24" cy="64" rx="7" ry="4" fill="#f7b3b8"/><ellipse cx="76" cy="64" rx="7" ry="4" fill="#f7b3b8"/></svg>`;

var BADGE = { badge: '8' };
var person = function (id, a, name) { return { id: id, a: a, name: name }; };
var msg = function (who, t, extra) { return Object.assign({ k: 'm', who: who, t: t }, extra || {}); };
var DEF = {
  chats: { badge: '8', list: [
    { a: 'lin', name: '지수', msg: '[이모티콘]', time: '9:32' },
    { a: 'zhang', name: '준호', msg: '회의 3시로 바뀌었어', time: '9:18', n: '2' },
    { grp: ['chen', 'zhang', 'lina', 'me', 'zhou', 'zhao', 'wang', 'alex', 'anna'], name: '업무방', msg: '서연: @전체 주간 보고 오늘까지예요', time: '8:56', n: '5' },
    { a: 'yu', name: '소윤', msg: '저녁에 버블티 마실래? 🧋', time: '8:30', n: '1' },
    { a: 'ateez', name: 'ATEEZ 🏴‍☠️', msg: '[12개] Anna: 새 티저 떴다!!', time: '어제', mute: 1, dot: 1 },
    { a: 'wang', name: '도현', msg: '좋아, 그때 봐 👌', time: '어제' },
    { grp: ['me', 'lina', 'yu', 'alex'], name: '친구들', msg: 'Alex: 서울에서 만나요～', time: '토요일' },
    { a: 'sub', name: '구독 계정', msg: '도시 주간: 겨울에 가기 좋은 다섯 곳', time: '금요일' }] },
  contacts: { badge: '8', list: [['alex', 'Alex'], ['anna', 'Anna'], ['wang', '도현'], ['lina', '나연'], ['lin', '지수'], ['zhang', '준호'], ['zhao', '민지'], ['zhou', '주원'], ['chen', '진우']].map(function (p) { return { a: p[0], name: p[1] }; }) },
  chat: { name: '지수', people: [person(1, 'lin', '지수')], list: [
    { k: 'time', t: '오후 9:20' }, msg(1, '오늘 뭐 해?'), msg('me', '집에서 쉬는 중. 너는?'), msg(1, '방금 장 보고 왔어 ㅎㅎ'), msg('me', 'ㅋㅋㅋㅋ 뭐 샀어?'), msg(1, '사진 보여 줄게'), msg(1, '', { demo: 1 }),
    { k: 'time', t: '오후 9:31' }, msg('me', '오 맛있겠다')] },
  profile: { name: '하늘', id: 'haneul_0412', badge: '8' }
}[SC];
var LONG = SC === 'chats' || SC === 'contacts';   // 늘어난 만큼 세로로 길어지는 화면

var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
var copy = function (o) { return JSON.parse(JSON.stringify(o)); };
function persist() { try { localStorage.setItem(STORE, JSON.stringify(D)); $('msg').textContent = ''; } catch (e) { $('msg').textContent = '저장 공간이 부족해 새로고침하면 사진이 사라질 수 있어요.'; } }
var img = function (src, cls) { return '<img class="' + cls + '" alt="" src="' + src + '">'; };
// 넣은 사진이 있으면 사진, 없으면 기본 그림
var avatar = function (src, key) { return src ? img(src, 'w-av') : (A[key] || A.zhang).replace('class="av"', 'class="w-av"'); };
var group = function (keys) { return '<div class="w-av w-grp ' + (keys.length > 4 ? 'w-n9' : 'w-n4') + '">' + keys.map(function (k) { return A[k].replace('class="av"', ''); }).join('') + '</div>'; };
var head = function (title, right, left) { return '<div class="w-hd' + (left ? ' w-room' : '') + '">' + (left ? '<em>' + left + '</em>' : '') + esc(title) + '<span>' + right + '</span></div>'; };
function tabbar(on) {
  var n = String(D.badge || '').trim(), b = n && n !== '0' ? '<i class="w-bd">' + esc(n) + '</i>' : '';
  return '<div class="w-tabs">' + [['채팅', ICON.chat(on === 0), b], ['대화 상대', ICON.book(on === 1), ''], ['탐색', ICON.compass, ''], ['나', ICON.me(on === 3), '']]
    .map(function (t, i) { return '<div class="' + (i === on ? 'w-on' : '') + '"><span>' + t[1] + t[2] + '</span>' + t[0] + '</div>'; }).join('') + '</div>';
}

// ===== 대화 상대: 이름 첫 글자로 저절로 묶음 =====
var CHO = 'ㄱㄱㄴㄷㄷㄹㅁㅂㅂㅅㅅㅇㅈㅈㅊㅋㅌㅍㅎ', INDEX = 'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎABCDEFGHIJKLMNOPQRSTUVWXYZ#';
function initial(name) {
  var c = String(name || '').trim().charAt(0), u = c.toUpperCase(), code = c.charCodeAt(0);
  if (code >= 0xac00 && code <= 0xd7a3) return CHO[Math.floor((code - 0xac00) / 588)];
  if (/[ㄱ-ㅎ]/.test(c)) return ({ 'ㄲ': 'ㄱ', 'ㄸ': 'ㄷ', 'ㅃ': 'ㅂ', 'ㅆ': 'ㅅ', 'ㅉ': 'ㅈ' })[c] || c;
  return /[A-Z]/.test(u) ? u : '#';
}

var SCREEN = {
  chats: function () {
    return head('채팅', ICON.search() + ICON.plus) + '<div class="w-main">' + D.list.map(function (r) {
      var n = parseInt(r.n, 10) || 0, av = r.av ? img(r.av, 'w-av') : r.grp ? group(r.grp) : avatar('', r.a);
      return '<div class="w-row"><div class="w-avw">' + av + (n ? '<i class="w-bd">' + n + '</i>' : r.dot ? '<i class="w-dot"></i>' : '') + '</div><div class="w-c"><div class="w-l"><b>' + esc(r.name) + '</b><time>' + esc(r.time) + '</time></div><div class="w-l"><p>' + esc(r.msg) + '</p>' + (r.mute ? ICON.mute : '') + '</div></div></div>';
    }).join('') + '</div>' + tabbar(0);
  },
  contacts: function () {
    var ent = function (bg, ic, t) { return '<div class="w-ct"><div class="w-av w-ent" style="background:' + bg + '">' + SVG(ic, 26) + '</div><div class="w-nm">' + t + '</div></div>'; };
    var w = function (d, f) { return P(d, '#fff', 1.7, f || 'none'); };
    var man = function (x, y) { return C(x, y, 3.3, '#fff', 1, '#fff') + w('M' + (x - 6) + ' ' + (y + 11) + 'c0-4 2.500-6 6-6s6 2 6 6z', '#fff'); };
    var groups = {};
    D.list.forEach(function (r) { var g = initial(r.name); (groups[g] = groups[g] || []).push(r); });
    return head('대화 상대', ICON.addf) + '<div class="w-main"><div class="w-sbox">' + ICON.search(16, '#b2b2b2') + '검색</div>' +
      ent('#fa9d3b', man(10, 7) + w('M19 8v6M16 11h6'), '새로운 친구') + ent('#07c160', man(8, 7) + man(17, 7), '그룹 채팅') +
      ent('#2782d7', w('M4 4h8l9 9-8 8-9-9z') + C(8.5, 8.5, 1.3, '#fff', 1.5), '태그') + ent('#2782d7', man(12, 6) + w('M5 20h14'), '공식 계정') +
      ent('#fa5151', w('M12 4l8 4.500v7L12 20l-8-4.500v-7zM4 8.500l8 4.500 8-4.500M12 13v7'), '서비스 계정') +
      Object.keys(groups).sort(function (a, b) { return INDEX.indexOf(a) - INDEX.indexOf(b); }).map(function (g) {
        return '<div class="w-sec">' + g + '</div>' + groups[g].sort(function (a, b) { return String(a.name).localeCompare(String(b.name), 'ko'); })
          .map(function (r) { return '<div class="w-ct">' + avatar(r.av, r.a) + '<div class="w-nm">' + esc(r.name) + '</div></div>'; }).join('');
      }).join('') +
      '</div><div class="w-az">' + ('↑☆' + INDEX).split('').map(function (c) { return '<i>' + c + '</i>'; }).join('') + '</div>' + tabbar(1);
  },
  chat: function () {
    var many = D.people.length > 1;
    return head(D.name, ICON.dots, ICON.back) + '<div class="w-talk">' + D.list.map(function (m) {
      if (m.k === 'time') return '<div class="w-time">' + esc(m.t) + '</div>';
      var me = m.who === 'me', p = D.people.filter(function (q) { return q.id === m.who; })[0] || D.people[0];
      var wrap = function (inner) {
        return me ? '<div class="w-m w-out">' + inner + avatar(D.me, 'me') + '</div>'
          : '<div class="w-m w-in">' + avatar(p.av, p.a) + (many ? '<div class="w-col"><em>' + esc(p.name) + '</em>' + inner + '</div>' : inner) + '</div>';
      };
      return (String(m.t || '').trim() ? wrap('<div class="w-b">' + esc(m.t) + '</div>') : '') + (m.img ? wrap(img(m.img, 'w-photo')) : m.demo ? wrap(PHOTO) : '');
    }).join('') + '</div><div class="w-input">' + SVG(C(12, 12, 10) + P('M11 9a4.500 4.500 0 0 1 0 6M13.800 7a8 8 0 0 1 0 10') + '<circle cx="8.500" cy="12" r="1.3" fill="#181818"/>', 29) + '<div></div>' +
      SVG(C(12, 12, 10) + P('M7 13.500h10q-1 4.500-5 4.500t-5-4.500z') + '<g fill="#181818"><circle cx="8.800" cy="9" r="1.3"/><circle cx="15.200" cy="9" r="1.3"/></g>', 29) + SVG(C(12, 12, 10) + P('M12 7v10M7 12h10'), 29) + '</div>';
  },
  profile: function () {
    var item = function (ic, t) { return '<div class="w-it">' + SVG(ic, 24) + '<span>' + t + '</span>' + ICON.chev + '</div>'; };
    var k = function (d, c, f) { return P(d, c, 1.6, f || 'none'); };
    return '<div class="w-mhead">' + avatar(D.me, 'me') + '<div class="w-who"><b>' + esc(D.name) + '</b><div class="w-id">위챗 ID: ' + esc(D.id) + '<span>' + SVG(k('M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2.500v2.500H14zM20 14v1M18 18h2v2M14 20h1', '#808080'), 16) + ICON.chev + '</span></div><div class="w-tags"><i>+ 상태</i></div></div></div>' +
      '<div class="w-grp-m">' + item(k('M12 3.500c5.500 0 9.800 3.500 9.800 7.800s-4.300 7.800-9.800 7.800c-1 0-2-.1-2.900-.4L4.800 21l.9-3.600c-2.100-1.500-3.500-3.700-3.500-6.1C2.2 7 6.5 3.5 12 3.5zM8 11.500l3 3 5.500-5.500', '#07c160'), '서비스') + '</div>' +
      '<div class="w-grp-m">' + item(k('M12 3 20 7.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9', '#e8a33d'), '즐겨찾기') + item(k('M3.500 5h17v14h-17zM4 17l5-6 4 4 2.500-2.500L20 17', '#3d83e6') + C(15.5, 9, 1.4, '#3d83e6', 1.5), '모멘트') +
      item(k('M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 10h18M6.500 15h4', '#3d83e6'), '주문 및 카드') + item(C(12, 12, 9, '#eeb42f', 1.6) + k('M7.800 14q4.200 4 8.400 0', '#eeb42f') + '<g fill="#eeb42f"><circle cx="9" cy="10" r="1.3"/><circle cx="15" cy="10" r="1.3"/></g>', '이모티콘') + '</div>' +
      '<div class="w-grp-m">' + item(k('M12 2.800l8 4.600v9.200l-8 4.600-8-4.600V7.4z', '#3d83e6') + C(12, 12, 3.2, '#3d83e6', 1.6), '설정') + '</div><div class="w-fill"></div>' + tabbar(3);
  }
};
function fit() { var w = $('wcWrap'), s = Math.min(1, w.clientWidth / 390); $('wc').style.transform = 'scale(' + s + ')'; w.style.height = $('wc').offsetHeight * s + 'px'; }
function render() {
  $('wc').innerHTML = SCREEN[SC]();
  var t = $('wc').querySelector('.w-talk');   // 대화가 넘치면 새 메시지(아래)가 보이게
  if (t && t.scrollHeight > t.clientHeight) t.classList.add('w-full');
  fit();
}

// ===== 편집칸 =====
var OPS = '<div class="ops"><button type="button" class="xb" data-a="u">↑</button><button type="button" class="xb" data-a="d">↓</button><button type="button" class="xb" data-a="x">✕ 삭제</button></div>';
var field = function (n, f, v, extra) { return '<label>' + n + '<input data-f="' + f + '" value="' + esc(v) + '"' + (extra || '') + '></label>'; };
var photo = function (n) { return '<label>' + n + '<input type="file" accept="image/*" data-f="img"></label>'; };
// 목록 칸: [D 의 키, 사진 키, 가운데를 잘라 담는지, 카드 내용]
var LISTS = {
  rows: ['list', 'av', true, SC === 'chats'
    ? function (r) { return photo('사진') + field('이름', 'name', r.name) + field('내용', 'msg', r.msg) + field('시간', 'time', r.time) + field('안 읽은 수', 'n', r.n, ' inputmode="numeric" placeholder="없음"') + '<label class="chk"><input type="checkbox" data-f="mute"' + (r.mute ? ' checked' : '') + '> 알림 끔</label>'; }
    : function (r) { return photo('사진') + field('이름', 'name', r.name); }],
  people: ['people', 'av', true, function (p) { return photo('프로필 사진') + field('이름', 'name', p.name); }],
  items: ['list', 'img', false, function (m) {
    if (m.k === 'time') return field('시간', 't', m.t);
    var who = [['me', '나']].concat(D.people.map(function (p) { return [p.id, p.name || '이름 없음']; }));
    return '<label>보낸 사람<select data-f="who">' + who.map(function (w) { return '<option value="' + w[0] + '"' + (w[0] === m.who ? ' selected' : '') + '>' + esc(w[1]) + '</option>'; }).join('') + '</select></label>' +
      '<label>내용<textarea rows="2" data-f="t">' + esc(m.t) + '</textarea></label>' + photo('사진 보내기');
  }]
};
var boxes = Object.keys(LISTS).filter(function (k) { return $(k); });
// upl.js 가 만든 사진 카드에 저장해 둔 사진을 보여 줌
function thumb(input, src) {
  var c = input && input.closest('.upl'); if (!c || !src) return;
  c.querySelector('.upl-th img').src = src; c.querySelector('.upl-th span').hidden = true; c.querySelector('.upl-name').textContent = '넣은 사진';
}
function thumbs() {
  setTimeout(function () {
    thumb($('p_me'), D.me);
    boxes.forEach(function (b) { [].forEach.call($(b).querySelectorAll('[data-f=img]'), function (i) { var o = D[LISTS[b][0]][+i.closest('.pe').dataset.i]; thumb(i, o && o[LISTS[b][1]]); }); });
  }, 80);
}
function draw(b) {
  var L = LISTS[b];
  $(b).innerHTML = D[L[0]].map(function (o, i) { return '<div class="pe" data-i="' + i + '">' + L[3](o) + OPS + '</div>'; }).join('');
  thumbs();
}
// 긴 변을 max 로 줄여 담음. square 면 가운데 정사각형
function readImg(file, max, square, cb) {
  var url = URL.createObjectURL(file), im = new Image();
  im.onload = function () {
    var c = document.createElement('canvas'), s = Math.min(im.width, im.height), sw = square ? s : im.width, sh = square ? s : im.height, k = Math.min(1, max / Math.max(sw, sh));
    c.width = Math.round(sw * k); c.height = Math.round(sh * k);
    var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
    g.drawImage(im, (im.width - sw) / 2, (im.height - sh) / 2, sw, sh, 0, 0, c.width, c.height);
    URL.revokeObjectURL(url); cb(c.toDataURL('image/jpeg', 0.92));
  };
  im.onerror = function () { URL.revokeObjectURL(url); $('msg').textContent = '사진을 열 수 없어요.'; };
  im.src = url;
}
function changed() { persist(); render(); }
boxes.forEach(function (b) {
  var L = LISTS[b], el = $(b);
  el.addEventListener('input', function (e) {
    var pe = e.target.closest('.pe'), f = e.target.dataset.f; if (!pe || !f || f === 'img') return;
    D[L[0]][+pe.dataset.i][f] = e.target.type === 'checkbox' ? +e.target.checked : f === 'who' ? (e.target.value === 'me' ? 'me' : +e.target.value) : e.target.value;
    changed(); if (b === 'people' && $('items')) draw('items');
  });
  el.addEventListener('change', function (e) {
    var pe = e.target.closest('.pe'); if (!pe || e.target.dataset.f !== 'img') return;
    var i = +pe.dataset.i, o = D[L[0]][i], f = e.target.files[0];
    if (!f) { delete o[L[1]]; delete o.demo; changed(); return; }
    readImg(f, L[2] ? 256 : 900, L[2], function (u) {
      o[L[1]] = u;
      if (o.t === '새 메시지') { o.t = ''; pe.querySelector('textarea').value = ''; }
      changed();
    });
  });
  el.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-a]'), pe = e.target.closest('.pe'); if (!btn || !pe) return;
    var list = D[L[0]], i = +pe.dataset.i, a = btn.dataset.a;
    if (a === 'x') { if (b === 'people' && list.length === 1) { $('msg').textContent = '상대는 한 명 이상 있어야 해요.'; return; } list.splice(i, 1); }
    else { var j = a === 'u' ? i - 1 : i + 1; if (j < 0 || j >= list.length) return; var t = list[i]; list[i] = list[j]; list[j] = t; }
    draw(b); if (b === 'people') draw('items'); changed();
  });
});
var KEYS = ['lin', 'zhang', 'chen', 'lina', 'zhao', 'wang', 'alex', 'anna', 'zhou'];
var on = function (id, fn) { if ($(id)) $(id).onclick = fn; };
on('addRow', function () { var a = KEYS[D.list.length % KEYS.length]; D.list.push(SC === 'chats' ? { a: a, name: '새 친구', msg: '안녕!', time: '오후 2:00', n: '' } : { a: a, name: '새 친구' }); draw('rows'); changed(); });
on('addPerson', function () { var id = D.people.reduce(function (m, p) { return Math.max(m, p.id); }, 0) + 1; D.people.push(person(id, KEYS[D.people.length % KEYS.length], '새 친구')); draw('people'); draw('items'); changed(); });
on('addMsg', function () { D.list.push(msg(D.people[0].id, '새 메시지')); draw('items'); changed(); });
on('addTime', function () { D.list.push({ k: 'time', t: '오후 9:40' }); draw('items'); changed(); });
['name', 'id', 'badge'].forEach(function (f) { var el = $('f_' + f); if (el) el.oninput = function () { D[f] = this.value; changed(); }; });
if ($('p_me')) $('p_me').onchange = function () { var f = this.files[0]; if (!f) { delete D.me; changed(); return; } readImg(f, 256, true, function (u) { D.me = u; changed(); }); };
function load() {
  try { D = JSON.parse(localStorage.getItem(STORE)) || copy(DEF); } catch (e) { D = copy(DEF); }
  ['name', 'id', 'badge'].forEach(function (f) { var el = $('f_' + f); if (el) el.value = D[f] || ''; });
  $('msg').textContent = ''; boxes.forEach(draw); render();
}
$('reset').onclick = function () { try { localStorage.removeItem(STORE); } catch (e) {} if ($('p_me')) $('p_me').value = ''; load(); };

// ===== 저장 =====
// 화면을 그대로 캔버스로. 아주 길면 브라우저 한계에 맞춰 배율을 낮춤
function capture(scale) {
  var wc = $('wc'), prev = wc.style.transform, h = wc.offsetHeight;
  wc.style.transform = 'none';
  return document.fonts.ready.then(function () { return htmlToImage.toCanvas(wc, { pixelRatio: Math.min(scale, Math.sqrt(16e6 / (390 * h))), width: 390, height: h, skipFonts: true }); })
    .finally(function () { wc.style.transform = prev; });
}
function down(blob, name, seen) { var a = document.createElement('a'); a.spvDone = seen; a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); }
$('savePng').onclick = function () {
  var btn = this; btn.disabled = true; $('msg').textContent = '';
  capture(4).then(function (c) { c.toBlob(function (bl) { down(bl, 'wechat-' + SC + '.png'); }, 'image/png'); })
    .catch(function () { $('msg').textContent = 'PNG 저장에 실패했어요.'; })
    .then(function () { btn.disabled = false; });
};
// 영상(대화 상대): 9:16 고정. 위 제목·아래 탭은 두고 목록만 바닥까지 스크롤. 미리보기에서 빠르기를 고른 뒤 저장
if ($('anim')) $('anim').onclick = function () {
  var btn = this; btn.disabled = true; $('msg').textContent = '';
  var az = $('wc').querySelector('.w-az'), hh = $('wc').querySelector('.w-hd').offsetHeight, th = $('wc').querySelector('.w-tabs').offsetHeight, fh = $('wc').offsetHeight;
  az.style.visibility = 'hidden';
  capture(1080 / 390).then(function (full) { az.style.visibility = ''; preview(full, full.width / 390, hh, th, fh); })
    .catch(function () { az.style.visibility = ''; $('msg').textContent = '영상을 만들지 못했어요. 다시 눌러 주세요.'; })
    .then(function () { btn.disabled = false; });
};
function preview(full, k, hh, th, fh) {
  var VW = 1080, VH = 1920, u = VW / 390, H = VH / u, view = H - hh - th, dist = Math.max(0, fh - hh - th - view);
  var SPEED = { slow: 60, mid: 130, fast: 260 }, spd = 'mid', raf = 0, t0 = 0, busy = false;
  var dur = function () { return Math.max(3, dist / SPEED[spd] + 2); };
  function frame(x, t) {
    var y = Math.min(dist, Math.max(0, t - 1) * SPEED[spd]);
    x.fillStyle = '#fff'; x.fillRect(0, 0, VW, VH);
    x.drawImage(full, 0, (hh + y) * k, full.width, view * k, 0, hh * u, VW, view * u);
    x.drawImage(full, 0, 0, full.width, hh * k, 0, 0, VW, hh * u);
    x.drawImage(full, 0, (fh - th) * k, full.width, full.height - (fh - th) * k, 0, (H - th) * u, VW, th * u);
    // 오른쪽 색인은 화면에 붙어 있음
    var L = ('↑☆' + INDEX).split(''), step = Math.min(13.6, (view - 16) / L.length), top = hh + (view - step * L.length) / 2;
    x.fillStyle = '#555'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '600 ' + 9.5 * u + 'px sans-serif';
    L.forEach(function (c, i) { x.fillText(c, (390 - 8) * u, (top + step * (i + .5)) * u); });
  }
  var box = document.createElement('div'); box.className = 'wv';
  box.innerHTML = '<div class="wv-card"><canvas width="1080" height="1920"></canvas><p class="wv-info"></p><div class="wv-row" data-r="spd"><button type="button" data-s="slow">느리게</button><button type="button" data-s="mid" class="on">보통</button><button type="button" data-s="fast">빠르게</button></div><div class="wv-row"><button type="button" data-x>닫기</button><button type="button" class="on" data-ok>저장</button></div></div>';
  document.body.appendChild(box);
  var cv = box.querySelector('canvas'), x = cv.getContext('2d'), info = box.querySelector('.wv-info');
  function say() { info.textContent = '영상 길이 약 ' + dur().toFixed(1) + '초'; }
  function step(n) { t0 = t0 || n; frame(x, ((n - t0) / 1000) % (dur() + .5)); raf = requestAnimationFrame(step); }
  function play() { cancelAnimationFrame(raf); t0 = 0; say(); raf = requestAnimationFrame(step); }
  function close() { cancelAnimationFrame(raf); box.remove(); }
  [].forEach.call(box.querySelectorAll('[data-s]'), function (b) { b.onclick = function () { if (busy) return; spd = b.dataset.s; [].forEach.call(box.querySelectorAll('[data-s]'), function (q) { q.classList.toggle('on', q === b); }); play(); }; });
  box.querySelector('[data-x]').onclick = function () { if (!busy) close(); };
  box.querySelector('[data-ok]').onclick = async function () {
    if (busy) return;
    if (!window.VideoEncoder) { info.textContent = '이 브라우저는 영상 저장을 지원하지 않아요. 크롬에서 열어 주세요.'; return; }
    busy = true; cancelAnimationFrame(raf); [].forEach.call(box.querySelectorAll('button'), function (b) { b.disabled = true; });
    var fps = 30, n = Math.ceil(dur() * fps), enc, bad;
    try {
      var cfg = { codec: 'avc1.640033', width: VW, height: VH, bitrate: 12e6, framerate: fps };
      if (!(await VideoEncoder.isConfigSupported(cfg)).supported) throw 0;
      var mux = new Mp4Muxer.Muxer({ target: new Mp4Muxer.ArrayBufferTarget(), video: { codec: 'avc', width: VW, height: VH, frameRate: fps }, fastStart: 'in-memory' });
      enc = new VideoEncoder({ output: function (a, m) { mux.addVideoChunk(a, m); }, error: function (e) { bad = e; } }); enc.configure(cfg);
      for (var i = 0; i < n; i++) {
        if (bad) throw bad;
        frame(x, i / fps);
        var f = new VideoFrame(cv, { timestamp: Math.round(i * 1e6 / fps), duration: Math.round(1e6 / fps) });
        enc.encode(f, { keyFrame: i % (fps * 2) === 0 }); f.close();
        if (i % 6 === 0) info.textContent = '영상 만드는 중... ' + Math.round(i / n * 100) + '%';
        do { await new Promise(function (r) { setTimeout(r, 0); }); } while (enc.encodeQueueSize > 6 && !bad);
      }
      await enc.flush(); if (bad) throw bad; mux.finalize();
      down(new Blob([mux.target.buffer], { type: 'video/mp4' }), 'wechat-contacts.mp4', 1);
      close();
    } catch (e) {
      busy = false; [].forEach.call(box.querySelectorAll('button'), function (b) { b.disabled = false; }); play(); info.textContent = '영상을 만들지 못했어요. 다시 눌러 주세요.';
    }
    if (enc && enc.state !== 'closed') enc.close();
  };
  play();
}
$('wc').classList.toggle('w-grow', LONG);
window.addEventListener('resize', fit);
if (window.ResizeObserver) new ResizeObserver(fit).observe($('wcWrap'));
load();
if (document.fonts) document.fonts.ready.then(fit);
})();

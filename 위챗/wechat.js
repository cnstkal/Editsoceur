/* 위챗 중국어 화면 4개의 편집: <body data-screen="chats|contacts|chat|profile"> */
(function () {
'use strict';
var $ = function (i) { return document.getElementById(i); }, SC = document.body.getAttribute('data-screen'), STORE = 'wechat-cn-v1-' + SC, D;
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
var DEF = {
 "chats": {
  "title": "微信",
  "list": [
   {
    "name": "文件传输助手",
    "msg": "[文件] 周末行程安排.pdf",
    "time": "昨天",
    "a": "file",
    "pin": 1
   },
   {
    "name": "家人群",
    "msg": "妈妈：周末回来吃饭吗？",
    "time": "昨天",
    "grp": [
     "mom",
     "me",
     "wang",
     "zhao"
    ],
    "pin": 1
   },
   {
    "name": "林晓",
    "msg": "[动画表情]",
    "time": "9:32",
    "a": "lin"
   },
   {
    "name": "张伟",
    "msg": "下午的会改到三点了",
    "time": "9:18",
    "a": "zhang",
    "n": "2"
   },
   {
    "name": "工作群",
    "msg": "李娜：@所有人 周报记得今天交",
    "time": "8:56",
    "grp": [
     "chen",
     "zhang",
     "lina",
     "me",
     "zhou",
     "zhao",
     "wang",
     "alex",
     "anna"
    ],
    "n": "5"
   },
   {
    "name": "小雨",
    "msg": "晚上一起去喝奶茶吗？🧋",
    "time": "8:30",
    "a": "yu",
    "n": "1"
   },
   {
    "name": "ATEEZ 🏴‍☠️",
    "msg": "[12条] Anna：新的预告片出来了！！",
    "time": "昨天",
    "a": "ateez",
    "mute": 1,
    "dot": 1
   },
   {
    "name": "王俊",
    "msg": "好的，到时候见👌",
    "time": "昨天",
    "a": "wang"
   },
   {
    "name": "韩国朋友群",
    "msg": "Alex：서울에서 만나요～",
    "time": "星期六",
    "grp": [
     "me",
     "lina",
     "yu",
     "alex"
    ]
   },
   {
    "name": "订阅号消息",
    "msg": "城市周刊：冬天最适合去的五个地方",
    "time": "星期五",
    "a": "sub"
   }
  ]
 },
 "contacts": {
  "title": "通讯录",
  "list": [
   {
    "g": "A",
    "name": "Alex",
    "a": "alex"
   },
   {
    "g": "A",
    "name": "Anna",
    "a": "anna"
   },
   {
    "g": "C",
    "name": "陈宇",
    "a": "chen"
   },
   {
    "g": "L",
    "name": "李娜",
    "a": "lina"
   },
   {
    "g": "L",
    "name": "林晓",
    "a": "lin"
   },
   {
    "g": "W",
    "name": "王俊",
    "a": "wang"
   },
   {
    "g": "Z",
    "name": "张伟",
    "a": "zhang"
   },
   {
    "g": "Z",
    "name": "赵敏",
    "a": "zhao"
   },
   {
    "g": "Z",
    "name": "周杰",
    "a": "zhou"
   }
  ]
 },
 "chat": {
  "name": "林晓",
  "list": [
   {
    "k": "time",
    "t": "9:20"
   },
   {
    "k": "m",
    "t": "你今天在干嘛？"
   },
   {
    "k": "m",
    "me": 1,
    "t": "在家休息呢，你呢？"
   },
   {
    "k": "m",
    "t": "我刚刚出去买东西了哈哈"
   },
   {
    "k": "m",
    "me": 1,
    "t": "ㅋㅋㅋㅋ 买了什么？"
   },
   {
    "k": "m",
    "t": "给你看照片"
   },
   {
    "k": "photo"
   },
   {
    "k": "time",
    "t": "9:31"
   },
   {
    "k": "voice",
    "me": 1,
    "t": "6"
   },
   {
    "k": "sticker",
    "me": 1
   }
  ]
 },
 "profile": {
  "name": "小夏",
  "id": "xiaoxia_0412"
 }
}[SC];

var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
var copy = function (o) { return JSON.parse(JSON.stringify(o)); };
function persist() { try { localStorage.setItem(STORE, JSON.stringify(D)); } catch (e) { $('msg').textContent = '저장 공간이 부족해 새로고침하면 사진이 사라질 수 있어요.'; } }
var img = function (src, cls) { return '<img class="' + cls + '" alt="" src="' + src + '">'; };
// 넣은 사진이 있으면 사진, 없으면 기본 그림
var avatar = function (src, key) { return src ? img(src, 'w-av') : (A[key] || A.zhang).replace('class="av"', 'class="w-av"'); };
var group = function (keys) { return '<div class="w-av w-grp ' + (keys.length > 4 ? 'w-n9' : 'w-n4') + '">' + keys.map(function (k) { return A[k].replace('class="av"', ''); }).join('') + '</div>'; };
var head = function (title, right, left) { return '<div class="w-hd' + (left ? ' w-room' : '') + '">' + (left ? '<em>' + left + '</em>' : '') + esc(title) + '<span>' + right + '</span></div>'; };
function tabbar(on) {
  var total = SC === 'chats' ? D.list.reduce(function (s, r) { return s + (parseInt(r.n, 10) || 0); }, 0) : 8;
  var b = total ? '<i class="w-bd">' + total + '</i>' : '';
  return '<div class="w-tabs">' + [['微信', ICON.chat(on === 0), b], ['通讯录', ICON.book(on === 1), ''], ['发现', ICON.compass, '<i class="w-dot"></i>'], ['我', ICON.me(on === 3), '']]
    .map(function (t, i) { return '<div class="' + (i === on ? 'w-on' : '') + '"><span>' + t[1] + t[2] + '</span>' + t[0] + '</div>'; }).join('') + '</div>';
}
var SCREEN = {
  chats: function () {
    return head(D.title, ICON.search() + ICON.plus) + '<div class="w-main">' + D.list.map(function (r) {
      var n = parseInt(r.n, 10) || 0, av = r.av ? img(r.av, 'w-av') : r.grp ? group(r.grp) : avatar('', r.a);
      return '<div class="w-row' + (r.pin ? ' w-pin' : '') + '"><div class="w-avw">' + av + (n ? '<i class="w-bd">' + n + '</i>' : r.dot ? '<i class="w-dot"></i>' : '') + '</div><div class="w-c"><div class="w-l"><b>' + esc(r.name) + '</b><time>' + esc(r.time) + '</time></div><div class="w-l"><p>' + esc(r.msg) + '</p>' + (r.mute ? ICON.mute : '') + '</div></div></div>';
    }).join('') + '</div>' + tabbar(0);
  },
  contacts: function () {
    var ent = function (bg, ic, t) { return '<div class="w-ct"><div class="w-av w-ent" style="background:' + bg + '">' + SVG(ic, 26) + '</div><div class="w-nm">' + t + '</div></div>'; };
    var w = function (d, f) { return P(d, '#fff', 1.7, f || 'none'); };
    var person = function (x, y) { return C(x, y, 3.3, '#fff', 1, '#fff') + w('M' + (x - 6) + ' ' + (y + 11) + 'c0-4 2.500-6 6-6s6 2 6 6z', '#fff'); };
    var groups = {};
    D.list.forEach(function (r) { var g = String(r.g || '').trim().toUpperCase() || '#'; (groups[g] = groups[g] || []).push(r); });
    return head(D.title, ICON.addf) + '<div class="w-main"><div class="w-sbox">' + ICON.search(16, '#b2b2b2') + '搜索</div>' +
      ent('#fa9d3b', person(10, 7) + w('M19 8v6M16 11h6'), '新的朋友') + ent('#07c160', person(8, 7) + person(17, 7), '群聊') +
      ent('#2782d7', w('M4 4h8l9 9-8 8-9-9z') + C(8.5, 8.5, 1.3, '#fff', 1.5), '标签') + ent('#2782d7', person(12, 6) + w('M5 20h14'), '公众号') +
      ent('#fa5151', w('M12 4l8 4.500v7L12 20l-8-4.500v-7zM4 8.500l8 4.500 8-4.500M12 13v7'), '服务号') +
      Object.keys(groups).sort().map(function (g) { return '<div class="w-sec">' + esc(g) + '</div>' + groups[g].map(function (r) { return '<div class="w-ct">' + avatar(r.av, r.a) + '<div class="w-nm">' + esc(r.name) + '</div></div>'; }).join(''); }).join('') +
      '</div><div class="w-az">' + ['↑', '☆'].concat('ABCDEFGHIJKLMNOPQRSTUVWXYZ#'.split('')).map(function (c) { return '<i>' + c + '</i>'; }).join('') + '</div>' + tabbar(1);
  },
  chat: function () {
    var wrap = function (m, inner) { return m.me ? '<div class="w-m w-out">' + inner + avatar(D.me, 'me') + '</div>' : '<div class="w-m w-in">' + avatar(D.av, 'lin') + inner + '</div>'; };
    return head(D.name, ICON.dots, ICON.back) + '<div class="w-talk">' + D.list.map(function (m) {
      if (m.k === 'time') return '<div class="w-time">' + esc(m.t) + '</div>';
      if (m.k === 'voice') return wrap(m, '<div class="w-b w-voice">' + esc(m.t) + '″' + SVG(P('M14 6a8.500 8.500 0 0 1 0 12M10.500 8.800a4.500 4.500 0 0 1 0 6.400', '#181818', 1.8) + '<circle cx="7.500" cy="12" r="1.5" fill="#181818"/>', 20) + '</div>');
      if (m.k === 'sticker') return wrap(m, m.img ? img(m.img, 'w-sticker') : STICKER);
      if (m.k === 'photo') return wrap(m, m.img ? img(m.img, 'w-photo') : PHOTO);
      return wrap(m, '<div class="w-b">' + esc(m.t) + '</div>');
    }).join('') + '</div><div class="w-input">' + SVG(C(12, 12, 10) + P('M11 9a4.500 4.500 0 0 1 0 6M13.800 7a8 8 0 0 1 0 10') + '<circle cx="8.500" cy="12" r="1.3" fill="#181818"/>', 29) + '<div></div>' +
      SVG(C(12, 12, 10) + P('M7 13.500h10q-1 4.500-5 4.500t-5-4.500z') + '<g fill="#181818"><circle cx="8.800" cy="9" r="1.3"/><circle cx="15.200" cy="9" r="1.3"/></g>', 29) + SVG(C(12, 12, 10) + P('M12 7v10M7 12h10'), 29) + '</div>';
  },
  profile: function () {
    var item = function (ic, t) { return '<div class="w-it">' + SVG(ic, 24) + '<span>' + t + '</span>' + ICON.chev + '</div>'; };
    var k = function (d, c, f) { return P(d, c, 1.6, f || 'none'); };
    return '<div class="w-mhead">' + avatar(D.me, 'me') + '<div class="w-who"><b>' + esc(D.name) + '</b><div class="w-id">微信号：' + esc(D.id) + '<span>' + SVG(k('M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2.500v2.500H14zM20 14v1M18 18h2v2M14 20h1', '#808080'), 16) + ICON.chev + '</span></div><div class="w-tags"><i>+ 状态</i></div></div></div>' +
      '<div class="w-grp-m">' + item(k('M12 3.500c5.500 0 9.800 3.500 9.800 7.800s-4.300 7.800-9.800 7.800c-1 0-2-.1-2.900-.4L4.800 21l.9-3.600c-2.100-1.500-3.500-3.700-3.500-6.1C2.2 7 6.5 3.5 12 3.5zM8 11.500l3 3 5.500-5.500', '#07c160'), '服务') + '</div>' +
      '<div class="w-grp-m">' + item(k('M12 3 20 7.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9', '#e8a33d'), '收藏') + item(k('M3.500 5h17v14h-17zM4 17l5-6 4 4 2.500-2.500L20 17', '#3d83e6') + C(15.5, 9, 1.4, '#3d83e6', 1.5), '朋友圈') +
      item(k('M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 10h18M6.500 15h4', '#3d83e6'), '订单与卡包') + item(C(12, 12, 9, '#eeb42f', 1.6) + k('M7.800 14q4.200 4 8.400 0', '#eeb42f') + '<g fill="#eeb42f"><circle cx="9" cy="10" r="1.3"/><circle cx="15" cy="10" r="1.3"/></g>', '表情') + '</div>' +
      '<div class="w-grp-m">' + item(k('M12 2.800l8 4.600v9.200l-8 4.600-8-4.600V7.4z', '#3d83e6') + C(12, 12, 3.2, '#3d83e6', 1.6), '设置') + '</div><div class="w-fill"></div>' + tabbar(3);
  }
};
function fit() { var w = $('wcWrap'), s = Math.min(1, w.clientWidth / 390); $('wc').style.transform = 'scale(' + s + ')'; w.style.height = 845 * s + 'px'; }
function render() { $('wc').innerHTML = SCREEN[SC](); }

// ===== 편집칸 =====
var OPS = '<div class="ops"><button type="button" class="xb" data-a="u">↑</button><button type="button" class="xb" data-a="d">↓</button><button type="button" class="xb" data-a="x">✕ 삭제</button></div>';
var field = function (n, f, v) { return '<label>' + n + '<input data-f="' + f + '" value="' + esc(v) + '"></label>'; };
var check = function (n, f, v) { return '<label class="chk"><input type="checkbox" data-f="' + f + '"' + (v ? ' checked' : '') + '> ' + n + '</label>'; };
var photo = function (n) { return '<label>' + n + '<input type="file" accept="image/*" data-f="img"></label>'; };
var who = function (m) { return '<label>보낸 사람<select data-f="me"><option value="0"' + (m.me ? '' : ' selected') + '>상대</option><option value="1"' + (m.me ? ' selected' : '') + '>나</option></select></label>'; };
var CARD = {
  chats: function (r) { return field('이름', 'name', r.name) + field('내용', 'msg', r.msg) + field('시간', 'time', r.time) + field('안읽음', 'n', r.n) + photo('사진') + check('고정', 'pin', r.pin) + check('알림 끔', 'mute', r.mute); },
  contacts: function (r) { return field('이름', 'name', r.name) + field('묶음 (A~Z)', 'g', r.g) + photo('사진'); },
  chat: function (m) {
    if (m.k === 'time') return field('시간', 't', m.t);
    if (m.k === 'voice') return who(m) + field('음성 길이(초)', 't', m.t);
    if (m.k === 'sticker') return who(m) + photo('이모티콘 그림');
    if (m.k === 'photo') return who(m) + photo('보낸 사진');
    return who(m) + '<label>내용<textarea rows="2" data-f="t">' + esc(m.t) + '</textarea></label>';
  }
};
var IMGKEY = SC === 'chat' ? 'img' : 'av';
// upl.js 가 만든 사진 카드에 저장해 둔 사진을 보여 줌
function thumb(input, src) {
  var c = input && input.closest('.upl'); if (!c || !src) return;
  c.querySelector('.upl-th img').src = src; c.querySelector('.upl-th span').hidden = true; c.querySelector('.upl-name').textContent = '넣은 사진';
}
function thumbs() {
  setTimeout(function () {
    thumb($('p_av'), D.av); thumb($('p_me'), D.me);
    [].forEach.call(document.querySelectorAll('#items [data-f=img]'), function (inp) { var r = D.list[+inp.closest('.pe').dataset.i]; thumb(inp, r && r[IMGKEY]); });
  }, 80);
}
function draw() {
  if ($('items')) $('items').innerHTML = D.list.map(function (r, i) { return '<div class="pe" data-i="' + i + '">' + CARD[SC](r) + OPS + '</div>'; }).join('');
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
function setImg(obj, key, file, square) {
  if (!file) { delete obj[key]; persist(); render(); return; }
  readImg(file, square ? 256 : 900, square, function (u) { obj[key] = u; persist(); render(); });
}
if ($('items')) {
  $('items').addEventListener('input', function (e) {
    var pe = e.target.closest('.pe'), f = e.target.dataset.f; if (!pe || !f || f === 'img') return;
    D.list[+pe.dataset.i][f] = e.target.type === 'checkbox' ? +e.target.checked : f === 'me' ? +e.target.value : e.target.value; persist(); render();
  });
  $('items').addEventListener('change', function (e) {
    var pe = e.target.closest('.pe'); if (!pe || e.target.dataset.f !== 'img') return;
    setImg(D.list[+pe.dataset.i], IMGKEY, e.target.files[0], SC !== 'chat');
  });
  $('items').addEventListener('click', function (e) {
    var b = e.target.closest('[data-a]'), pe = e.target.closest('.pe'); if (!b || !pe) return;
    var L = D.list, i = +pe.dataset.i, a = b.dataset.a;
    if (a === 'x') L.splice(i, 1);
    else { var j = a === 'u' ? i - 1 : i + 1; if (j < 0 || j >= L.length) return; var t = L[i]; L[i] = L[j]; L[j] = t; }
    persist(); draw(); render();
  });
}
var NEW = { row: SC === 'chats' ? { a: 'zhang', name: '新朋友', msg: '你好！', time: '9:41' } : { a: 'zhang', name: '新朋友', g: 'X' }, m: { k: 'm', t: '你好！' }, time: { k: 'time', t: '9:41' }, voice: { k: 'voice', t: '3' }, sticker: { k: 'sticker' }, photo: { k: 'photo' } };
[].forEach.call(document.querySelectorAll('[data-add]'), function (b) { b.onclick = function () { D.list.push(copy(NEW[b.dataset.add])); persist(); draw(); render(); }; });
['title', 'name', 'id'].forEach(function (f) { var el = $('f_' + f); if (el) el.oninput = function () { D[f] = this.value; persist(); render(); }; });
['av', 'me'].forEach(function (f) { var el = $('p_' + f); if (el) el.onchange = function () { setImg(D, f, this.files[0], true); }; });
function load() {
  try { D = JSON.parse(localStorage.getItem(STORE)) || copy(DEF); } catch (e) { D = copy(DEF); }
  ['title', 'name', 'id'].forEach(function (f) { var el = $('f_' + f); if (el) el.value = D[f]; });
  $('msg').textContent = ''; draw(); render(); fit();
}
$('reset').onclick = function () { try { localStorage.removeItem(STORE); } catch (e) {} ['p_av', 'p_me'].forEach(function (i) { if ($(i)) $(i).value = ''; }); load(); };
$('savePng').onclick = function () {
  var btn = this, wc = $('wc'), prev = wc.style.transform; btn.disabled = true; $('msg').textContent = '';
  wc.style.transform = 'none';
  document.fonts.ready.then(function () { return htmlToImage.toBlob(wc, { pixelRatio: 4, width: 390, height: 845, skipFonts: true }); })
    .then(function (bl) { var a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = 'wechat-' + SC + '.png'; document.body.appendChild(a); a.click(); a.remove(); })
    .catch(function () { $('msg').textContent = 'PNG 저장에 실패했어요.'; })
    .then(function () { wc.style.transform = prev; btn.disabled = false; });
};
window.addEventListener('resize', fit);
if (window.ResizeObserver) new ResizeObserver(fit).observe($('wcWrap'));
load();
})();

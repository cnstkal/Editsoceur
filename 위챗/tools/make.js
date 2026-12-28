// 위챗 이미지 4장: node make.js  (Noto Sans CJK · Noto Color Emoji 글꼴 필요)
// 390x845(9:19.5) 화면을 4배로 찍어 1560x3380 PNG 로 ../shots/ 에 저장한다.
const path = require('path');
const { chromium } = require('playwright');
const out = path.join(__dirname, '..', 'shots');

const S = (b, w, h = w, vb = '0 0 24 24') => `<svg width="${w}" height="${h}" viewBox="${vb}" fill="none" stroke-linecap="round" stroke-linejoin="round">${b}</svg>`;
const P = (d, c = '#181818', w = 1.5, f = 'none') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${f}"/>`;
const C = (x, y, r, c = '#181818', w = 1.5, f = 'none') => `<circle cx="${x}" cy="${y}" r="${r}" stroke="${c}" stroke-width="${w}" fill="${f}"/>`;

const status = `<div class="st"><b>9:41</b><span>
${S('<g fill="#000"><rect x="0" y="8" width="3" height="4" rx=".8"/><rect x="5" y="5.500" width="3" height="6.500" rx=".8"/><rect x="10" y="3" width="3" height="9" rx=".8"/><rect x="15" y="0" width="3" height="12" rx=".8"/></g>', 18, 12, '0 0 18 12')}
${S('<g fill="#000"><path d="M8.500 2.400c2.500 0 4.800 1 6.500 2.600l1.500-1.500C14.400 1.400 11.600.2 8.500.2S2.600 1.400.5 3.500L2 5c1.700-1.600 4-2.600 6.500-2.600z"/><path d="M8.500 6c1.500 0 2.900.6 3.900 1.600l1.500-1.500C12.500 4.700 10.600 3.800 8.500 3.800S4.500 4.700 3.100 6.100l1.500 1.500C5.600 6.600 7 6 8.500 6zM8.500 12l2.300-2.800a3.400 3.400 0 0 0-4.600 0z"/></g>', 17, 12, '0 0 17 12')}
${S('<rect x=".5" y=".5" width="23" height="12" rx="3.500" stroke="#999"/><rect x="2" y="2" width="20" height="9" rx="2" fill="#000"/><path d="M25 4.500v4c.8-.3 1.400-1.100 1.400-2s-.6-1.700-1.400-2z" fill="#999"/>', 27, 13, '0 0 27 13')}</span></div>`;

/* ── 프로필 그림 (모든 화면이 같이 씀) ── */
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
const grp = ks => `<div class="av grp n${ks.length > 4 ? 9 : 4}">${ks.map(k => A[k].replace('class="av"', '')).join('')}</div>`;
A.ateez = sq(atiny, '#2b2b31');

const ICON = {
  chat: on => on ? S(P('M12 3.500c5.500 0 9.800 3.600 9.800 8.100s-4.300 8.100-9.800 8.100c-1 0-2-.1-2.900-.4L4.800 21.500l.9-3.700C3.600 16.300 2.200 14.100 2.200 11.600 2.200 7.100 6.500 3.500 12 3.500z', '#07c160', 1, '#07c160'), 26) : S(P('M12 3.800c5.300 0 9.500 3.500 9.500 7.800s-4.200 7.800-9.500 7.800c-1 0-2-.1-2.900-.4L5 21l.8-3.500c-2-1.400-3.3-3.500-3.3-5.9 0-4.300 4.200-7.800 9.500-7.800z'), 26),
  book: on => { const c = on ? '#07c160' : '#181818'; return S(P('M9.500 3.500c2.300 0 3.700 1.800 3.700 4.100 0 1.900-.9 3.500-2 4.400v1.600l4.600 2.400c.6.300 1 1 1 1.700V20H2.500v-2.3c0-.7.400-1.400 1-1.700L8 13.600V12c-1.100-.9-2-2.500-2-4.400 0-2.300 1.200-4.100 3.500-4.1z', c, 1.5, on ? c : 'none') + P('M17 7h5M17.500 11h4.500M19 15h3', c), 26); },
  compass: S(C(12, 12, 9.300) + P('M16.200 7.800 13.800 13.800 7.800 16.200l2.4-6z'), 26),
  me: on => { const c = on ? '#07c160' : '#181818'; return S(P('M12 3.500c2.500 0 4 1.900 4 4.400 0 2-.9 3.700-2.200 4.600v1.300l5.400 2.600c.8.4 1.3 1.200 1.300 2.100V20h-17v-1.500c0-.9.500-1.700 1.300-2.1l5.400-2.6v-1.3C8.900 11.600 8 9.900 8 7.900c0-2.5 1.500-4.400 4-4.400z', c, 1.5, on ? c : 'none'), 26); },
  search: (s = 24, c = '#181818') => S(C(10.500, 10.500, 7, c) + P('M15.700 15.700 21 21', c), s),
  plus: S(C(12, 12, 10) + P('M12 7v10M7 12h10'), 24),
  addf: S(C(10, 8, 4.200) + P('M2.500 20c0-4 3.300-6.5 7.500-6.500 1.500 0 2.900.3 4 .9M18 13.500v7M14.500 17h7'), 25),
  back: S(P('M15 4 7 12l8 8', '#181818', 1.8), 24),
  dots: S('<g fill="#181818"><circle cx="4.500" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19.500" cy="12" r="1.8"/></g>', 24),
  chev: S(P('m9 5 7 7-7 7', '#b2b2b2', 1.6), 16),
  mute: S(P('M6.500 17V11a5.500 5.500 0 0 1 11 0v6M4 17h16M10 20h4M3 3l18 18', '#b2b2b2', 1.5), 15),
};
const badge = n => n ? `<i class="bd">${n}</i>` : '';
const tabs = on => `<nav class="tabs">${[['微信', ICON.chat(on === 0), badge(8)], ['通讯录', ICON.book(on === 1), ''], ['发现', ICON.compass, '<i class="dot"></i>'], ['我', ICON.me(on === 3), '']].map(([t, ic, b], i) => `<div class="${i === on ? 'on' : ''}"><span>${ic}${b}</span>${t}</div>`).join('')}</nav><div class="home"></div>`;

/* ── 1. 微信 (채팅 목록): 고정 → 최신순. 안읽음 합계 8 = 탭 배지 ── */
const row = (av, name, msg, time, o = {}) => `<div class="row${o.pin ? ' pin' : ''}"><div class="avw">${av}${o.n ? badge(o.n) : o.dot ? '<i class="dot"></i>' : ''}</div><div class="c"><div class="l"><b>${name}</b><time>${time}</time></div><div class="l"><p>${msg}</p>${o.mute ? ICON.mute : ''}</div></div></div>`;
const chats = `${status}<header>微信<span>${ICON.search()}${ICON.plus}</span></header><main>
${row(A.file, '文件传输助手', '[文件] 周末行程安排.pdf', '昨天', { pin: 1 })}
${row(grp(['mom', 'me', 'wang', 'zhao']), '家人群', '妈妈：周末回来吃饭吗？', '昨天', { pin: 1 })}
${row(A.lin, '林晓', '[动画表情]', '9:32')}
${row(A.zhang, '张伟', '下午的会改到三点了', '9:18', { n: 2 })}
${row(grp(['chen', 'zhang', 'lina', 'me', 'zhou', 'zhao', 'wang', 'alex', 'anna']), '工作群', '李娜：@所有人 周报记得今天交', '8:56', { n: 5 })}
${row(A.yu, '小雨', '晚上一起去喝奶茶吗？🧋', '8:30', { n: 1 })}
${row(A.ateez, 'ATEEZ 🏴‍☠️', '[12条] Anna：新的预告片出来了！！', '昨天', { mute: 1, dot: 1 })}
${row(A.wang, '王俊', '好的，到时候见👌', '昨天')}
${row(grp(['me', 'lina', 'yu', 'alex']), '韩国朋友群', 'Alex：서울에서 만나요～', '星期六')}
${row(A.sub, '订阅号消息', '城市周刊：冬天最适合去的五个地方', '星期五')}
</main>${tabs(0)}`;

/* ── 2. 通讯录 ── */
const ent = (bg, ic, t) => `<div class="ct"><div class="av ent" style="background:${bg}">${S(ic, 26)}</div><div class="nm">${t}</div></div>`;
const w = (d, f) => P(d, '#fff', 1.7, f || 'none');
const person = (x, y) => C(x, y, 3.300, '#fff', 1, '#fff') + w(`M${x - 6} ${y + 11}c0-4 2.500-6 6-6s6 2 6 6z`, '#fff');
const sec = (l, list) => `<div class="sec">${l}</div>${list.map(([k, n]) => `<div class="ct">${A[k]}<div class="nm">${n}</div></div>`).join('')}`;
const contacts = `${status}<header>通讯录<span>${ICON.addf}</span></header><main>
<div class="sbox">${ICON.search(16, '#b2b2b2')}搜索</div>
${ent('#fa9d3b', person(10, 7) + w('M19 8v6M16 11h6'), '新的朋友')}
${ent('#07c160', person(8, 7) + person(17, 7), '群聊')}
${ent('#2782d7', w('M4 4h8l9 9-8 8-9-9z') + C(8.500, 8.500, 1.300, '#fff', 1.5), '标签')}
${ent('#2782d7', person(12, 6) + w('M5 20h14'), '公众号')}
${ent('#fa5151', w('M12 4l8 4.500v7L12 20l-8-4.500v-7zM4 8.500l8 4.500 8-4.500M12 13v7'), '服务号')}
${sec('A', [['alex', 'Alex'], ['anna', 'Anna']])}
${sec('C', [['chen', '陈宇']])}
${sec('L', [['lina', '李娜'], ['lin', '林晓']])}
${sec('W', [['wang', '王俊']])}
${sec('Z', [['zhang', '张伟'], ['zhao', '赵敏'], ['zhou', '周杰']])}
</main><div class="az">${['↑', '☆', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ', '#'].map(c => `<i>${c}</i>`).join('')}</div>${tabs(1)}`;

/* ── 3. 대화방 (林晓) ── */
const L = x => `<div class="m in">${A.lin}<div class="b">${x}</div></div>`;
const R = x => `<div class="m out"><div class="b">${x}</div>${A.me}</div>`;
const photo = `<div class="m in">${A.lin}<svg class="photo" viewBox="0 0 150 180"><rect width="150" height="180" fill="#d9c1a3"/><rect y="118" width="150" height="62" fill="#9b7350"/><path d="M20 62h58l6 84H14z" fill="#e9e0cf"/><path d="M34 64V50a15 15 0 0 1 30 0v14" stroke="#8c7b63" stroke-width="3" fill="none"/><text x="49" y="108" font-size="12" text-anchor="middle" fill="#6d5a43">MARKET</text><path d="M26 62q4-22 14-6 8-24 18-2 10-12 14 8z" fill="#6c9a4a"/><ellipse cx="112" cy="146" rx="28" ry="7" fill="#7b5a3d" opacity=".5"/><path d="M92 106h38l-5 40H97z" fill="#fff"/><path d="M92 106h38l-1 8H93z" fill="#c9473d"/><path d="M104 106l8-30" stroke="#3a7d5c" stroke-width="4"/><circle cx="87" cy="152" r="12" fill="#e8862f"/><circle cx="106" cy="160" r="11" fill="#f09a3c"/><path d="M87 140q4-6 9-4" stroke="#4c7a34" stroke-width="3" fill="none"/></svg></div>`;
const voice = `<div class="m out"><div class="b voice">6″${S(P('M14 6a8.500 8.500 0 0 1 0 12M10.500 8.800a4.500 4.500 0 0 1 0 6.400', '#181818', 1.8) + '<circle cx="7.500" cy="12" r="1.5" fill="#181818"/>', 20)}</div>${A.me}</div>`;
const sticker = `<div class="m out"><svg class="sticker" viewBox="0 0 100 100"><path d="M18 40 16 12l24 14M82 40l2-28-24 14" fill="#fff" stroke="#3b2c22" stroke-width="3" stroke-linejoin="round"/><ellipse cx="50" cy="57" rx="39" ry="33" fill="#fff" stroke="#3b2c22" stroke-width="3"/><path d="M29 52q6-8 12 0M59 52q6-8 12 0" fill="none" stroke="#3b2c22" stroke-width="3.500" stroke-linecap="round"/><path d="M42 64q8 14 16 0z" fill="#e8707a" stroke="#3b2c22" stroke-width="2.500" stroke-linejoin="round"/><ellipse cx="24" cy="64" rx="7" ry="4" fill="#f7b3b8"/><ellipse cx="76" cy="64" rx="7" ry="4" fill="#f7b3b8"/></svg>${A.me}</div>`;
const room = `${status}<header class="room"><em>${ICON.back}</em>林晓<span>${ICON.dots}</span></header><div class="talk">
<div class="time">9:20</div>${L('你今天在干嘛？')}${R('在家休息呢，你呢？')}${L('我刚刚出去买东西了哈哈')}${R('ㅋㅋㅋㅋ 买了什么？')}${L('给你看照片')}${photo}
<div class="time">9:31</div>${voice}${sticker}</div>
<div class="input">${S(C(12, 12, 10) + P('M11 9a4.500 4.500 0 0 1 0 6M13.800 7a8 8 0 0 1 0 10') + '<circle cx="8.500" cy="12" r="1.3" fill="#181818"/>', 29)}<div></div>${S(C(12, 12, 10) + P('M7 13.500h10q-1 4.500-5 4.500t-5-4.500z') + '<g fill="#181818"><circle cx="8.800" cy="9" r="1.3"/><circle cx="15.200" cy="9" r="1.3"/></g>', 29)}${S(C(12, 12, 10) + P('M12 7v10M7 12h10'), 29)}</div><div class="home gray"></div>`;

/* ── 4. 我 ── */
const item = (ic, t) => `<div class="it">${S(ic, 24)}<span>${t}</span>${ICON.chev}</div>`;
const k = (d, c, f) => P(d, c, 1.6, f || 'none');
const me = `${status}<div class="mhead">${A.me}<div class="who"><b>小夏</b><div class="id">微信号：xiaoxia_0412<span>${S(k('M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2.500v2.500H14zM20 14v1M18 18h2v2M14 20h1', '#808080'), 16)}${ICON.chev}</span></div><div class="tags"><i>+ 状态</i></div></div></div>
<div class="grp-m">${item(k('M12 3.500c5.500 0 9.800 3.500 9.800 7.800s-4.300 7.800-9.800 7.800c-1 0-2-.1-2.900-.4L4.800 21l.9-3.600c-2.100-1.500-3.500-3.700-3.500-6.1C2.200 7 6.500 3.500 12 3.500zM8 11.500l3 3 5.500-5.500', '#07c160'), '服务')}</div>
<div class="grp-m">${item(k('M12 3 20 7.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9', '#e8a33d'), '收藏')}${item(k('M3.500 5h17v14h-17zM4 17l5-6 4 4 2.500-2.500L20 17', '#3d83e6') + C(15.500, 9, 1.400, '#3d83e6', 1.5), '朋友圈')}${item(k('M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 10h18M6.500 15h4', '#3d83e6'), '订单与卡包')}${item(C(12, 12, 9, '#eeb42f', 1.6) + k('M7.800 14q4.200 4 8.400 0', '#eeb42f') + '<g fill="#eeb42f"><circle cx="9" cy="10" r="1.3"/><circle cx="15" cy="10" r="1.3"/></g>', '表情')}</div>
<div class="grp-m">${item(k('M12 2.800l8 4.600v9.200l-8 4.600-8-4.600V7.4z', '#3d83e6') + C(12, 12, 3.200, '#3d83e6', 1.6), '设置')}</div>
<div class="fill"></div>${tabs(3)}`;

const css = `*{margin:0;padding:0;box-sizing:border-box;font-style:normal}
body{width:390px;height:845px;overflow:hidden;background:#fff;color:#181818;font-family:'Noto Sans CJK SC','Noto Sans CJK KR','Noto Color Emoji',sans-serif;display:flex;flex-direction:column;position:relative;-webkit-font-smoothing:antialiased}
svg{flex:none;display:block}
.st{height:47px;flex:none;display:flex;justify-content:space-between;align-items:center;padding:4px 27px 0 36px;background:#ededed}
.st b{font-size:16.500px;font-weight:700;font-family:'Liberation Sans',sans-serif}.st span{display:flex;gap:6px;align-items:center}
header{height:44px;flex:none;background:#ededed;display:flex;align-items:center;justify-content:center;font-size:17px;font-weight:700;position:relative}
header span{position:absolute;right:14px;display:flex;gap:18px}header em{position:absolute;left:8px}
main{flex:1;min-height:0;overflow:hidden}
.tabs{flex:none;height:54px;background:#f7f7f7;border-top:.5px solid #d8d8d8;display:flex;margin-top:auto}
.tabs>div{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:10px;line-height:14px;gap:1px}.tabs .on{color:#07c160}
.tabs span{position:relative;display:block}
.bd{position:absolute;min-width:18px;height:18px;border-radius:9px;background:#fa5151;color:#fff;font:500 12px/18px 'Liberation Sans',sans-serif;text-align:center;padding:0 5px;top:-5px;left:17px}
.dot{position:absolute;width:10px;height:10px;border-radius:5px;background:#fa5151;top:-2px;right:-6px}
.home{height:30px;flex:none;background:#f7f7f7}.home.gray{background:#f7f7f7}
.av{width:48px;height:48px;border-radius:5px;flex:none;overflow:hidden}
.grp{background:#dfdfdf;display:flex;flex-wrap:wrap;align-content:center;justify-content:center;gap:1.500px}.grp svg{border-radius:1px}
.grp.n9 svg{width:13.500px;height:13.500px}.grp.n4 svg{width:21px;height:21px}
.row{height:70px;display:flex;align-items:center;padding-left:14px;gap:12px}.row.pin{background:#ededed}
.avw{position:relative}.avw .bd{top:-6px;left:auto;right:-7px}.avw .dot{top:-4px;right:-4px}
.c{flex:1;min-width:0;height:100%;display:flex;flex-direction:column;justify-content:center;padding-right:14px;border-bottom:.5px solid #dedede}
.l{display:flex;align-items:center;justify-content:space-between;gap:8px}
.l b{font-size:16.500px;font-weight:400;line-height:25px;white-space:nowrap}.l time{font-size:11.500px;color:#b2b2b2}
.l p{font-size:13.500px;color:#999;line-height:21px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sbox{margin:0;height:44px;background:#ededed;padding:6px 8px;display:flex;align-items:center;justify-content:center;gap:6px;color:#b2b2b2;font-size:16px;position:relative;isolation:isolate}
.sbox::before{content:'';position:absolute;inset:6px 8px 8px;background:#fff;border-radius:5px;z-index:-1}
.ct{height:38px;display:flex;align-items:center;padding-left:14px;gap:12px;background:#fff}
.ct .av{width:30px;height:30px;border-radius:4px}.ent{display:flex;align-items:center;justify-content:center}
.nm{flex:1;height:100%;display:flex;align-items:center;font-size:16px;border-bottom:.5px solid #e3e3e3}
.sec{height:20px;background:#ededed;font-size:12px;color:#6b6b6b;display:flex;align-items:center;padding-left:14px}
.az{position:absolute;right:3px;top:200px;display:flex;flex-direction:column;align-items:center;font:600 9.500px/13.600px 'Liberation Sans','Noto Sans CJK SC',sans-serif;color:#555}
.talk{flex:1;min-height:0;background:#ededed;border-top:.5px solid #dcdcdc;padding:2px 12px 0;overflow:hidden}
.time{text-align:center;font-size:12px;color:#a8a8a8;margin:10px 0 -4px;line-height:20px}
.m{display:flex;align-items:flex-start;gap:10px;margin-top:13px}.m.out{justify-content:flex-end}
.m .av{width:40px;height:40px;border-radius:4px}
.b{position:relative;max-width:258px;min-height:40px;padding:8px 12px;border-radius:4px;font-size:16px;line-height:24px}
.b::after{content:'';position:absolute;top:15px;width:8px;height:8px;background:inherit;transform:rotate(45deg)}
.in .b{background:#fff}.in .b::after{left:-4px}.out .b{background:#95ec69}.out .b::after{right:-4px}
.voice{width:102px;display:flex;align-items:center;justify-content:flex-end;gap:8px}
.photo{width:125px;height:150px;border-radius:5px}.sticker{width:96px;height:96px}
.input{flex:none;display:flex;align-items:center;gap:9px;padding:8px 9px;background:#f7f7f7;border-top:.5px solid #d8d8d8}
.input div{flex:1;height:40px;background:#fff;border-radius:5px}
.mhead{height:171px;flex:none;background:#fff;display:flex;align-items:center;padding:6px 14px 0 24px;gap:18px;border-top:47px}
.mhead .av{width:64px;height:64px;border-radius:7px}
.st:has(+.mhead){background:#fff}
.who{flex:1}.who b{font-size:21px;line-height:30px}.id{display:flex;justify-content:space-between;align-items:center;font-size:14.500px;color:#7f7f7f;margin-top:4px}.id span{display:flex;gap:14px}
.tags i{display:inline-block;border:.8px solid #d5d5d5;border-radius:12px;font-size:12px;color:#7f7f7f;line-height:22px;padding:0 10px;margin-top:8px}
.grp-m{flex:none;background:#fff;border-top:8px solid #ededed}
.it{height:54px;display:flex;align-items:center;padding-left:16px;gap:14px}
.it span{flex:1;height:100%;display:flex;align-items:center;font-size:16.500px;border-bottom:.5px solid #e3e3e3}.it:last-child span{border:0}
.it>svg:last-child{margin:0 14px 0 -14px;height:100%;border-bottom:.5px solid #e3e3e3;width:30px;padding-right:0}.it:last-child>svg:last-child{border:0}
.fill{flex:1;background:#ededed}`;

(async () => {
  const br = await chromium.launch(), pg = await br.newPage({ viewport: { width: 390, height: 845 }, deviceScaleFactor: 4 });
  for (const [name, body] of [['chats', chats], ['contacts', contacts], ['chat', room], ['profile', me]]) {
    await pg.setContent(`<!DOCTYPE html><html lang="zh-CN"><meta charset="utf-8"><style>${css}</style><body>${body}</body></html>`);
    await pg.evaluate(() => document.fonts.ready);
    await pg.screenshot({ path: path.join(out, name + '.png') });
    console.log(name, await pg.evaluate(() => { const m = document.querySelector('main,.talk'); return m ? [m.clientHeight, m.scrollHeight] : ''; }));
  }
  await br.close();
})();

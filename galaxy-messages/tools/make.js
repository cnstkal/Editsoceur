// 갤럭시 메시지 이미지 2장 만들기: node make.js <PretendardVariable.woff2>
// 360x780(9:19.5) 화면을 4배로 찍어 1440x3120 PNG 로 저장한다.
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const font = fs.readFileSync(process.argv[2]).toString('base64');
const out = path.join(__dirname, '..');

const S = (body, vb = '0 0 24 24', w = 24, h = 24) => `<svg width="${w}" height="${h}" viewBox="${vb}" fill="none" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
const line = (d, c = '#111', sw = 1.7) => `<path d="${d}" stroke="${c}" stroke-width="${sw}"/>`;
const I = {
  search: S(`<circle cx="10.5" cy="10.5" r="6.5" stroke="#111" stroke-width="1.8"/>${line('M15.5 15.5 20.5 20.5', '#111', 1.8)}`),
  more: S(`<g fill="#111"><circle cx="12" cy="5" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="12" cy="19" r="1.7"/></g>`),
  back: S(line('M15 4.5 7.5 12l7.5 7.5', '#111', 2)),
  call: S(line('M5.2 3.8h3.3l1.7 4.6-2.2 1.6c1.3 2.8 3.2 4.7 6 6l1.6-2.2 4.6 1.7v3.3c0 1-.8 1.7-1.8 1.7C10.500 20.3 3.700 13.5 3.500 5.600c0-1 .7-1.8 1.7-1.8z')),
  plus: S(line('M12 4.500v15M4.500 12h15', '#333', 1.9)),
  gallery: S(`<rect x="3.500" y="3.500" width="17" height="17" rx="4.500" stroke="#333" stroke-width="1.7"/><circle cx="15.500" cy="8.800" r="1.5" fill="#333"/>${line('M4 17l5-5.200 4.500 4.500 2.500-2.300 4 3.800', '#333')}`),
  camera: S(`${line('M3.500 9a2.500 2.500 0 0 1 2.500-2.500h1.500L9 4.500h6l1.500 2H18A2.500 2.500 0 0 1 20.500 9v8a2.500 2.500 0 0 1-2.500 2.500H6A2.500 2.500 0 0 1 3.500 17z', '#333')}<circle cx="12" cy="12.800" r="3.600" stroke="#333" stroke-width="1.7"/>`),
  emoji: S(`<circle cx="12" cy="12" r="9" stroke="#555" stroke-width="1.6"/><g fill="#555"><circle cx="8.800" cy="10" r="1.2"/><circle cx="15.200" cy="10" r="1.2"/></g>${line('M8.200 14.200q3.800 3.400 7.600 0', '#555', 1.6)}`),
  send: S(`<path d="M4.300 4.400 21 12 4.300 19.600l1.900-6.300L14 12l-7.800-1.300z" fill="#b4b6bb"/>`),
  compose: S(`<path d="M5 4h14a2.500 2.500 0 0 1 2.500 2.500v9A2.500 2.500 0 0 1 19 18h-8l-5.500 3.500V18H5a2.500 2.500 0 0 1-2.500-2.500v-9A2.500 2.500 0 0 1 5 4z" fill="#fff"/>${line('M8 9.500h8M8 13h5', '#3478f6', 1.8)}`, '0 0 24 24', 28, 28),
};

const status = `<div class="st"><span>6:12</span><span class="sr">
${S(`<path d="M2 9.500a14.500 14.500 0 0 1 20 0L12 20z" fill="#222"/>`, '0 0 24 24', 14, 14)}
${S(`<g fill="#222"><rect x="2" y="15" width="3.500" height="6" rx="1"/><rect x="7.500" y="11.500" width="3.500" height="9.500" rx="1"/><rect x="13" y="7.500" width="3.500" height="13.500" rx="1"/><rect x="18.500" y="3" width="3.500" height="18" rx="1"/></g>`, '0 0 24 24', 13, 13)}
<em>78%</em>${S(`<rect x="1" y="0" width="7" height="2" rx=".8" fill="#222"/><rect y="1.500" width="9" height="14" rx="2" fill="#c9cacd"/><path d="M0 4.600h9V13.500a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2z" fill="#222"/>`, '0 0 9 16', 8, 14)}</span></div>`;
const nav = `<div class="nv">${S(line('M6 5v14M12 5v14M18 5v14', '#555', 1.8), '0 0 24 24', 20, 20)}${S(`<rect x="4.500" y="4.500" width="15" height="15" rx="4.500" stroke="#555" stroke-width="1.8"/>`, '0 0 24 24', 20, 20)}${S(line('M15 4.500 7.500 12l7.500 7.500', '#555', 1.8), '0 0 24 24', 20, 20)}</div>`;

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

const list = [
  [A.min, '김민수', '오늘 뭐 해?', '오후 6:05', 2],
  [A.park, '박지훈', '사진 보냈어 확인해 봐', '오후 5:58', 1],
  [A.han, '한지우', '응 도착하면 연락할게 ㅎㅎ', '오후 5:44'],
  [A.lee, '이서연', 'ㅋㅋㅋㅋ 진짜?', '오후 4:27', 3],
  [A.choi, '최유진', '내일 몇 시에 만날까?', '오후 2:13'],
  [A.mom, '엄마', '집에 올 때 연락해', '오전 11:36'],
  [A.woo, '정우영', '지금 어디야?', '어제'],
  [A.dad, '아빠', '그래 조심히 다녀와', '어제'],
  [A.s, '윤서아', '고마워! 다음에 내가 살게', '12월 25일'],
];

const listPage = `${status}
<div class="title">메시지</div>
<div class="tools">${I.search}${I.more}</div>
<div class="rows">${list.map(([a, n, m, t, u]) => `<div class="row${u ? ' un' : ''}">${a}<div class="c"><div class="l1"><b>${n}</b><time>${t}</time></div><div class="l2"><p>${m}</p>${u ? `<i>${u}</i>` : ''}</div></div></div>`).join('')}</div>
<div class="fab">${I.compose}</div>${nav}`;

const L = (x, t) => `<div class="m in"><div class="b">${x}</div><time>${t}</time></div>`;
const R = (x, t) => `<div class="m out"><time>${t}</time><div class="b">${x}</div></div>`;
const day = d => `<div class="day">${d}</div>`;
const chatPage = `${status}
<div class="bar">${I.back}${A.han}<b>한지우</b>${I.call}${I.search}${I.more}</div>
<div class="talk">
${day('12월 27일 일요일')}
${L('내일 저녁에 시간 돼?', '오후 9:14')}
${R('응 괜찮아! 어디서 볼까?', '오후 9:20')}
${L('우리 집 근처에서 밥 먹자', '오후 9:21')}
${R('좋아 내일 출발할 때 말할게', '오후 9:23')}
${day('12월 28일 월요일')}
${L('오늘 몇 시쯤 도착해?', '오후 5:36')}
${R('한 7시 정도 될 것 같아', '오후 5:40')}
${L('오키 그럼 기다리고 있을게', '오후 5:42')}
${R('응 도착하면 연락할게 ㅎㅎ', '오후 5:44')}
</div>
<div class="input">${I.plus}${I.gallery}${I.camera}<div class="pill"><span>문자 메시지</span>${I.emoji}</div>${I.send}</div>${nav}`;

const css = `@font-face{font-family:P;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:45 920}
*{margin:0;padding:0;box-sizing:border-box;font-style:normal}
body{width:360px;height:780px;overflow:hidden;background:#fff;color:#111;font-family:P;display:flex;flex-direction:column;position:relative;-webkit-font-smoothing:antialiased;letter-spacing:-.2px}
svg{flex:none;display:block}
.st{height:34px;flex:none;display:flex;justify-content:space-between;align-items:center;padding:2px 20px 0 24px;font-size:13px;font-weight:600;color:#222}
.sr{display:flex;align-items:center;gap:4px}.sr em{font-size:12px;margin-left:1px}
.nv{height:48px;flex:none;display:flex;justify-content:space-around;align-items:center;padding:0 24px;margin-top:auto}
.av{width:44px;height:44px;border-radius:17px}
.title{height:108px;flex:none;display:flex;align-items:center;justify-content:center;font-size:34px;font-weight:400;padding-top:8px}
.tools{height:48px;flex:none;display:flex;justify-content:flex-end;align-items:center;gap:22px;padding-right:18px}
.rows{flex:1;overflow:hidden}
.row{height:70px;display:flex;align-items:center;padding-left:18px;gap:14px}
.c{flex:1;height:100%;min-width:0;padding-right:18px;display:flex;flex-direction:column;justify-content:center;gap:3px;border-bottom:1px solid #ececef}
.row:last-child .c{border:0}
.l1,.l2{display:flex;justify-content:space-between;align-items:center;gap:8px}
.l1 b{font-size:16px;font-weight:500}.l1 time{font-size:11.500px;color:#85868b}
.l2 p{font-size:13.500px;color:#77787d;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:19px}
.l2 i{min-width:19px;height:19px;border-radius:10px;background:#f4762d;color:#fff;font-size:11px;font-weight:600;display:flex;align-items:center;justify-content:center;padding:0 5px}
.un b{font-weight:700}.un p{color:#222;font-weight:500}
.fab{position:absolute;right:20px;bottom:68px;width:56px;height:56px;border-radius:50%;background:#3478f6;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(0,0,0,.18)}
.bar{height:58px;flex:none;display:flex;align-items:center;padding:0 14px 0 8px;gap:16px}
.bar .av{width:34px;height:34px;border-radius:13px;margin-left:-8px}
.bar b{flex:1;font-size:18px;font-weight:600;margin-left:-6px}
.talk{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:flex-end;padding:0 14px 8px;overflow:hidden}
.day{text-align:center;font-size:11.500px;color:#7d7e83;margin:18px 0 8px}
.m{display:flex;align-items:flex-end;gap:6px;margin-top:8px}.m.out{justify-content:flex-end}
.m .b{max-width:246px;padding:9px 14px;font-size:15px;line-height:21px;border-radius:19px}
.in .b{background:#f0f0f3}.out .b{background:#3478f6;color:#fff}
.m time{font-size:10.500px;color:#8b8c91;padding-bottom:2px}
.input{flex:none;display:flex;align-items:center;gap:10px;padding:8px 10px 4px}
.pill{flex:1;height:40px;border-radius:20px;background:#f2f2f5;display:flex;align-items:center;justify-content:space-between;padding:0 9px 0 15px}
.pill span{font-size:14.500px;color:#8b8c91}`;

(async () => {
  const br = await chromium.launch(), pg = await br.newPage({ viewport: { width: 360, height: 780 }, deviceScaleFactor: 4 });
  for (const [name, body] of [['list', listPage], ['chat', chatPage]]) {
    await pg.setContent(`<!DOCTYPE html><html lang="ko"><meta charset="utf-8"><style>${css}</style><body>${body}</body></html>`);
    await pg.evaluate(() => document.fonts.ready);
    await pg.screenshot({ path: path.join(out, name + '.png') });
  }
  await br.close();
})();

/* 키보드 자동완성 줄(사용자 요청): 비워 두지 않고 치는 글에 맞춰 세 칸을 저절로 채움. '키보드 자동완성' 칸으로 끄고 켬(기본 켜짐, 모든 화면이 같이 씀).
   각 페이지에서 touch.js 다음, 그리기 파일보다 먼저 불러옴. KY.kb(폰 키보드)를 감싸고, 가로 키보드(kakao/kbd.js)는 KEYSUG.words 를 씀.
   끄면 그 줄만큼 키보드가 낮아짐: 입력칸을 따로 놓는 화면은 KEYSUG.cut() 만큼 내리고 KY.kb 를 부르기 전에 KEYSUG.fit=1 */
(function () {
  var ON = true, CUT = 42, MOTION = /\/motion\//.test(location.pathname), USED = 0, seen = new WeakMap();
  try { ON = localStorage.getItem('kb_sug') !== '0'; } catch (e) {}
  /* 자주 쓰는 말(앞에 있을수록 먼저) */
  var KO = ('진짜 오늘 내일 지금 나도 근데 그래 그럼 그냥 너무 아니 아직 언제 어디 어디야 우리 같이 이거 이제 이따 이번 일단 있어 없어 좋아 좋아요 좋은 알겠어 알았어 괜찮아 고마워 고마워요 감사합니다 감사해요 미안 미안해 죄송합니다 안녕 안녕하세요 안녕히 네 넵 응 뭐해 뭐야 뭐 먹었어 먹고 먹을래 밥 밥은 집 집에 집에서 가고 가는 가자 갈게 갈까 갔어 와서 왔어 올래 오고 오는 어제 아침 점심 저녁 밤 새벽 주말 주말에 월요일 화요일 수요일 목요일 금요일 토요일 일요일 시간 시간이 시험 숙제 과제 제출 공부 학교 학원 회사 회의 퇴근 출근 도착 도착했어 출발 늦어 늦을 늦었어 기다려 기다릴게 연락 연락해 전화 전화해 카톡 문자 사진 영상 보내줘 보낼게 보내 보고 봤어 볼래 보자 만나 만나자 만날까 약속 생일 생일 축하해 축하해 축하합니다 선물 여행 영화 노래 음악 게임 운동 산책 카페 커피 치킨 피자 라면 떡볶이 맛있어 맛있는 맛집 배고파 배불러 졸려 피곤해 힘들어 힘내 화이팅 파이팅 사랑해 보고싶어 보고 싶어 행복해 슬퍼 재밌어 재밌다 재미있는 웃겨 대박 헐 완전 정말 역시 혹시 아마 계속 자꾸 빨리 천천히 조금 조금만 많이 조심히 조심해 잘자 잘 자 잘했어 잘 지내 친구 친구랑 언니 오빠 누나 형 동생 엄마 아빠 선생님 사람 사람들 생각 생각해 얘기 이야기 말 말해줘 무슨 무슨 일 왜 왜냐하면 어떻게 어때 어떤 얼마 얼마나 몇 시 몇 시에 누구 누가 그거 그건 그때 그래서 그러면 그런 그렇게 그렇지 그리고 그러니까 저도 저는 저기 제가 내가 네가 나는 너는 너도 너랑 하고 하는 하자 할게 할까 할래 했어 했는데 해줘 해서 해야 한번 한 번 하나 둘 셋 다시 다음 다음에 다음 주 다들 다른 답장 댓글 드디어 들어 들었어 날씨 날씨가 비 비가 눈 눈이 더워 추워 따뜻한 시원한 예뻐 예쁘다 귀여워 멋있어 멋있다 최고 최고예요 기대돼 기대된다 궁금해 걱정 걱정마 문제 이유 이름 이미 이렇게 저렇게 여기 여기서 거기 거기서 저번에 전에 전부 정도 조용히 주문 주문했어 준비 준비됐어 준비물 지하철 버스 택시 차 자리 자고 잤어 일어났어 일찍 일이 읽고 읽었어 입고 옷 신발 가방 가격 가능해 가능한 강아지 고양이 결국 결과 계획 공지 공연 콘서트 티켓 팬 앨범 무대 방송 라이브 방학 수업 교수님 발표 팀플 조별 도서관 자료 정리 정보 추천 추천해줘 검색 병원 약국 마트 편의점 택배 배송 환불 예약 호텔 비행기 공항 제주도 부산 서울 바다 마음 마지막 매일 먼저 모두 모르겠어 몰라 못 못해 무조건 물론 미리 바로 바빠 바쁜 반가워 반갑습니다 방금 부탁해 부탁드려요 부럽다 분위기 사실 사고 살까 샀어 설마 소리 소식 솔직히 수고했어 수고하세요 쉬어 시작 시작했어 신기해 심심해 싫어 아까 아무 아무튼 아프지 아파 안돼 안 돼 알려줘 약간 어머 억울해 얼른 없는 없으면 여러분 역 역에서 예 오랜만 오랜만이야 오후 오전 완료 요즘 원래 웃음 월급 위해 은근 음 응원해 의미 인정 잠깐 잠깐만 잠이 장난 저장 제발 제일 좀 주세요 줄게 직접 짜증나 찾았어 처음 처음이야 추억 취소 커플 콜 크리스마스 새해 새해 복 설날 추석 특히 통화 파티 편하게 필요해 하루 하지만 학생 할머니 할아버지 항상 해결 행운 확인 확인했어 확인해 회식 후기 휴가 휴대폰').split(' ');
  var EN = 'the to and you that it is in for on my me be have are was this with so but not what all just like can get know we do out if your no up now about one time love good see when go how going really here there want think will would from or at they he she her him his our us back day today tomorrow tonight home work school yes yeah okay ok please thanks thank sorry hello hey hi happy birthday because been before after again always never maybe more much most some someone something anything everything need make made people right let look long little last late later life new night next nice never off old only other over party phone pretty probably photo ready said same say send sent should soon still stop sure take talk tell than their them then these thing things those thought through too trying two until very wait waiting wanna was watch way week weekend well went were where which while who why with without won’t work world year years yesterday you’re don’t can’t didn’t doesn’t I’m I’ll it’s let’s that’s coffee dinner lunch breakfast food friend friends family morning meeting movie music number office order outside place plan price problem question restaurant running search share show sleep song start station story street summer test text thinking ticket together travel trip video weather winter music best better big book call came care check come coming cool could cute did different does dog done down drive easy eat end enough even ever every excited far feel few find fine first found free friday from full fun funny game getting gift girl give great guess had haha happen hard has hate head hear heart help hope hot house hour idea into job keep kind know leave left live'.split(' ');
  var NEXT = { '오늘': '저녁 진짜 뭐해', '내일': '봐 시간 아침', '진짜': '좋아 대박 웃겨', '너무': '좋아 예뻐 힘들어', '나도': '좋아 그래 보고', '지금': '어디야 가는 뭐해', '우리': '같이 집 언제', '같이': '가자 먹자 갈래', '집에': '가는 도착했어 있어', '어디': '있어 가 쯤이야', '언제': '와 시간 만날까', '생일': '축하해 선물 파티', '그럼': '내일 이따 같이', '안녕하세요': '저는 오늘 반갑습니다', '날씨': '진짜 너무 좋다', '점심': '뭐 같이 먹었어', '저녁': '뭐 같이 먹자', '보고': '싶어 있어 왔어', '조금': '늦을 더 이따', '아직': '안 못 회사야' };
  var NEXTE = { 'i': 'am have think', 'you': 'are can know', 'the': 'best first same', 'thank': 'you so again', 'see': 'you the it', 'good': 'morning night luck', 'how': 'are is about', 'what': 'are is time', 'happy': 'birthday for to', 'love': 'you it this', 'let': 'me us it', 'want': 'to a some', 'going': 'to home out', 'in': 'the a my', 'to': 'the be get' };
  function jamo(s) { return KY.strokes(s).join(''); }
  var idx = null, memo = {}, count = 0;
  function list() { if (!idx) { var did = {}; idx = { ko: KO.filter(function (w) { return w.length > 1 && !did[w] && (did[w] = 1); }).map(function (w) { return [w, jamo(w)]; }), en: EN.filter(function (w) { return w.length > 1 && !did[w] && (did[w] = 1); }) }; } return idx; }
  function fill(a) { /* 세 칸이 다 차게, 겹치지 않게 */
    var r = [], h = {}; a.forEach(function (w) { if (w && !h[w] && r.length < 3) { h[w] = 1; r.push(w); } }); return r;
  }
  function tail(w) { /* 낱말 뒤에 붙는 말 */
    var c = w.charCodeAt(w.length - 1) - 0xac00;
    if (/[ㄱ-ㅣ]$/.test(w)) return [w + w.slice(-1), w + w.slice(-1) + w.slice(-1), 'ㅋㅋㅋ', 'ㅎㅎ'];
    if (/\d$/.test(w)) return [w + '시', w + '분', w + '일'];
    if (/[a-z’']$/i.test(w)) return [w + 's', w + 'ing', w + 'ed'];
    if (c < 0 || c > 11171) return ['ㅋㅋㅋ', '진짜', '나도'];
    if (/[어아여해워와네지자래까게돼했]$/.test(w)) return [w + '요', w + 'ㅋㅋ', w + '?'];
    if (/[요다죠]$/.test(w)) return [w + 'ㅎㅎ', w + '!', w + '?'];
    return c % 28 ? [w + '이', w + '은', w + '을', w + '도'] : [w + '가', w + '는', w + '를', w + '도'];
  }
  /* text 지금까지 친 글, full 다 친 글(알면), lang → 세 낱말 */
  function words(text, full, lang) {
    text = String(text || ''); full = String(full || '');
    var key = lang + '|' + text + '|' + full; if (memo[key]) return memo[key];
    if (++count > 600) { memo = {}; count = 0; }
    var w = (/[^\s.,!?~…]*$/.exec(text) || [''])[0], en = w ? /[a-z]/i.test(w) : /[a-z]/i.test(text) && !/[가-힣]/.test(text) || !text && lang === 'en';
    var from = text.length - w.length, same = full && full.slice(0, from) === text.slice(0, from), goal = same ? (/^[^\s.,!?~…]*/.exec(full.slice(from)) || [''])[0] : '', r;
    if (goal.length > 9) goal = '';
    if (!w) {
      var last = (text.trim().split(/[\s.,!?~…]+/).filter(Boolean).pop() || ''), n = (en ? NEXTE[last.toLowerCase()] : NEXT[last]) || (text.trim() ? en ? 'the and you' : '진짜 나도 그냥' : en ? 'I The I’m' : '나 오늘 그래');
      n = n.split(' '); r = goal && text.trim() && goal.length % 2 === 0 ? fill([n[0], goal, n[1], n[2], n[0]]) : fill(n);
    } else if (en) {
      var lo = w.toLowerCase(), cap = /^[A-Z]/.test(w), up = function (s) { return cap ? s.charAt(0).toUpperCase() + s.slice(1) : s; };
      var hit = list().en.filter(function (s) { return s.toLowerCase().indexOf(lo) === 0 && s.toLowerCase() !== lo; }).slice(0, 3).map(up), near = goal && w.length >= Math.max(2, goal.length / 2) && goal !== w ? [goal] : [];
      r = fill([goal === w || list().en.indexOf(lo) >= 0 ? w : '“' + w + '”'].concat(near, hit, tail(w)));
    } else {
      var j = jamo(w), gj = goal ? jamo(goal) : '', nr = goal && goal !== w && gj.indexOf(j) === 0 && j.length >= Math.max(2, gj.length / 2) ? [goal] : [];
      var h = /^[ㅋㅎㅠㅜㅇㄴ]{2,}$/.test(w) ? [] : list().ko.filter(function (e) { return e[1].indexOf(j) === 0 && e[0] !== w; }).slice(0, 3).map(function (e) { return e[0]; });
      var base = w.replace(/[ㄱ-ㅣ]+$/, ''), whole = base === w, known = whole && (goal === w || KO.indexOf(w) >= 0);
      r = fill([known || /^[ㄱ-ㅣ]{2,}$/.test(w) ? w : '“' + w + '”'].concat(nr, h, whole || !base ? tail(w) : [base].concat(tail(base))));
    }
    r = r.map(function (s) { return s.length > 10 ? (s.charAt(0) === '“' ? '“…' : '…') + s.slice(-8) : s; });
    return memo[key] = r;
  }
  var S = window.KEYSUG = { on: function () { return ON; }, cut: function () { return ON ? 0 : CUT; }, fit: 0, words: words, row: function () { window.KEYSUG_OWN = 1; return rowEl || (rowEl = row()); } };

  function wrap(K0) {
    if (!K0 || !K0.kb || K0.kb.sg) return; var kb = K0.kb, ty = K0.ty, last = null; /* 누른 키를 안 넘기는 화면은 바로 앞에서 친 글을 씀 */
    K0.ty = function (t, a, ks) { var r = ty.apply(this, arguments); if (r && r.h) seen.set(r.h, last = { s: r.s, ks: ks }); return r; };
    K0.kb = function (y, o) {
      o = Object.assign({}, o); USED = 1; var fit = S.fit; S.fit = 0; if (!MOTION) O_();
      if (MOTION ? K.O.nosug : !ON) { if (!MOTION) { o.nosug = 1; if (fit) return low(kb, y, o); } return kb.call(K0, y, o); }
      o.nosug = 0;
      if (!o.sug && (!o.l || o.l === 'ko' || o.l === 'en')) { var q = o.hits && seen.get(o.hits) || last, f = ''; if (q) { if (q.f == null) q.f = K0.comp(q.ks); f = q.f; } o.sug = words(o.tx != null ? o.tx : q ? q.s : '', o.full || f, o.l || (K.O.lang === 'en' ? 'en' : 'ko')); }
      last = null; return kb.call(K0, y, o);
    };
    K0.kb.sg = 1;
  }
  function O_() { K.O.nosug = false; if (!rowEl && document.readyState !== 'loading') setTimeout(put, 0); }
  /* 줄을 뺀 낮은 키보드: 배경판 윗선만 내려 그림 */
  function low(kb, y, o) {
    var g = K.c(), rr = g.roundRect; g.roundRect = function (x, Y, w, h, r) { return w > 391 ? rr.call(g, x, Y + CUT, w, h - CUT, r) : rr.call(g, x, Y, w, h, r); };
    try { return kb.call(KY, y, o); } finally { delete g.roundRect; }
  }
  var cur = window.KY; wrap(cur);
  try { Object.defineProperty(window, 'KY', { configurable: true, enumerable: true, get: function () { return cur; }, set: function (v) { cur = v; wrap(v); } }); } catch (e) {}

  /* ── 편집칸 ── */
  var rowEl = null;
  function row() {
    var l = document.createElement('label'), i = document.createElement('input'), k = document.createElement('span');
    l.className = 'sw ks-on'; i.type = 'checkbox'; i.checked = ON; i.setAttribute('data-nokeep', ''); k.className = 'knob'; l.append(i, k, '키보드 자동완성');
    i.addEventListener('input', function (e) { e.stopPropagation(); });
    i.addEventListener('change', function (e) { e.stopPropagation(); ON = i.checked; try { localStorage.setItem('kb_sug', ON ? '1' : '0'); } catch (x) {} again(); });
    return l;
  }
  function again() {
    var b = document.getElementById('iKb'); if (b) b.dispatchEvent(new Event('change', { bubbles: true }));
    if (window.VW && VW.redraw) VW.redraw(); if (window.IOS26 && IOS26.show) IOS26.show();
  }
  function put() {
    if (MOTION || window.KEYSUG_OWN) return; var side = document.querySelector('.ps-side'); if (!side) return;
    var b = document.getElementById('iKb'), my = side.querySelector('.mycm'), q = function (n) { return side.querySelector('.ps-pn[data-t="' + n + '"]'); };
    if (!b && !my && !USED) return;
    if (!rowEl) rowEl = row();
    if (b) { var sp = document.getElementById('spBox'), at = sp && sp.parentNode === b.closest('label').parentNode ? sp : b.closest('.ps-tg') || b.closest('label'); if (rowEl.previousElementSibling !== at) at.after(rowEl); rowEl.style.display = b.checked ? '' : 'none'; }
    else if (my) { var go = my.querySelector('.go'); if (go) { if (rowEl.nextElementSibling !== go) go.before(rowEl); } else rowEl.remove(); }
    else { var p = q('설정') || q('기본') || side.querySelector('.ps-pn') || side; if (rowEl.parentNode !== p) p.append(rowEl); }
  }
  document.addEventListener('DOMContentLoaded', function () {
    var side = document.querySelector('.ps-side'), t; if (MOTION || !side) return; put();
    new MutationObserver(function () { clearTimeout(t); t = setTimeout(put, 60); }).observe(side, { childList: true, subtree: true });
    document.addEventListener('change', function () { setTimeout(put, 0); });
  });
})();

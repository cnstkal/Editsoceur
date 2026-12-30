/* 옛 네이버 편집 탭(사용자 요청): 문구를 '기사 제목'처럼 이름 붙인 칸으로, 묶음은 네모로. '영상' 탭에서 화면을 담아 이어붙인다.
   값은 shell.js 의 S.edit(원래 문구 → 바꾼 문구)에 저장하고, 영상 설정은 S.nv. ready.js 다음, shell.js 앞에 불러온다. */
(function(){
const {G,tw}=K,R=RMO,Z=NVMO,D=OND,X=Z.X0;
const TABS=['화면','기본','게시글','댓글','목록','사진','영상','설정'];
const el=(t,c,s)=>{const e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e};
const news=y=>D.N.filter(n=>n.y===y);

/* ── 화면별 칸: [탭, 묶음 이름, [[이름, 원래 문구, 긴 글]…], [[사진 이름, 자리]…]] ── */
const F=(name,keys)=>keys.map((k,i)=>[name+' '+(i+1),k]);
const SPEC={
'nv-home':()=>{const N=news(4),n=i=>N[i].t,won=g=>IE.won(D.GS[g].p)+'원',GI=[0,7,3,12,22,28],GN=['디지털카메라','원피스','MP3','빨강 토트백','가족 텐트','다이어리'];return[
  ['기본','초록 검색창',[['왼쪽 큰 글','봄나들이 어디로?'],['왼쪽 작은 글','검색으로 미리 떠나요'],['오른쪽 큰 글','동방신기 팬카페'],['오른쪽 작은 글','검색에서 쉽게!'],['지식 한 줄','버디버디 대화명 특수문자 넣는 법']]],
  ['기본','인기 검색어',F('검색어',D.HOT[4].slice(0,4))],
  ['기본','새 소식 두 줄',[['NEW 글','블로그 스킨 8종 새로 나왔다~'],['AD 글','앗! 이 가격에 MP3가?']]],
  ['게시글','주요 뉴스',[...F('기사 제목',[4,1,2,7].map(n)),['날짜','04. 20 [화]']]],
  ['게시글','사진 옆 뉴스',[...F('기사 제목',[5,11,17,24].map(n)),['사진 설명 윗줄','봄나들이'],['사진 설명 아랫줄','인파 몰려']],[['뉴스 사진','rm-n1']]],
  ['게시글','배너 광고',[['광고주','소리나라'],['큰 문구','MP3 플레이어 256MB'],['작은 문구','지금 사면 이어폰 덤!']]],
  ['게시글','글 광고',[['광고 1 제목','봄 원피스 최저가전'],['광고 1 설명','무료배송... 오늘만!'],['광고 2 제목','즉석카메라 특가'],['광고 2 설명','필름 10장 덤으로~']]],
  ['게시글','소개 글 1',[['제목','퀴즈천재 되는 법!'],['설명 1','헷갈리는 맞춤법 문제'],['설명 2','백과사전에서 답 찾기~']],[['그림','rm-abook']]],
  ['게시글','소개 글 2',[['제목','시험기간 노트 정리법'],['설명 1','지식iN이 알려 주는'],['설명 2','벼락치기 비법 모음']],[['그림','rm-note']]],
  ...GI.map((g,i)=>['게시글','지식쇼핑 상품 '+(i+1),[['상품 이름',GN[i]],['가격',won(g)]],[['상품 사진','rm-g'+g]]]),
  ['목록','지식iN',F('질문 제목',D.Q.slice(5,11).map(o=>o.t))],
  ['목록','블로그',F('글 제목',D.BL.flatMap(b=>b.p).slice(0,6).map(p=>p.t))],
  ['목록','공지사항',F('공지',['네이버 카페, 이렇게 만드세요','블로그 스킨 8종을 새로 넣었습니다'])]]},
'nv-search':()=>{const hot=D.HOT[4].slice(0,10).filter(s=>s!=='동방신기'),IM=['alight','astage','acd','n20'];return[
  ['기본','검색',[['검색어','동방신기']]],
  ['기본','검색예측',F('추천어',['동방신기 팬카페','동방신기 HUG','동방신기 사진','동방신기 가사'])],
  ['게시글','지식iN 결과',F('질문 제목',['동방신기 이름 뜻이 뭐예요?','동방신기 공개방송 가려면 어떻게 해야 해요?','동방신기 노래 중에 제일 좋은 거 추천해 주세요','팬클럽 풍선 색이 무슨 색이에요?'])],
  ...[['동방신기 공개방송 다녀왔어요!!','느린 우체통','2004-04-19'],['내가 좋아하는 노래 다섯 곡','하늘 아래 작은 다락방','2004-04-18'],['빨간 풍선 물결 사진','종이컵의 디카 산책','2004-04-17']].map((b,i)=>['게시글','블로그 결과 '+(i+1),[['글 제목',b[0]],['블로그 이름',b[1]],['날짜',b[2]]]]),
  ...['600x450, 48K','800x600, 92K','300x300, 21K','640x480, 55K'].map((s,i)=>['게시글','이미지 결과 '+(i+1),[['크기',s]],[['이미지','rm-'+IM[i]]]]),
  ['목록','인기 검색어',F('검색어',hot)]]},
'nv-kin':()=>[
  ['기본','내 정보',[['내 닉네임','하늘04'],['등급·내공','등급 평민 | 내공 120점']]],
  ['게시글','질문',[['질문 제목','컴퓨터 바탕화면 바꾸는 방법 좀 알려주세요 ㅠㅠ'],['질문 내용','예쁜 바탕화면 그림을 받았는데 어떻게 바꾸는지\n모르겠어요. 윈도XP 써요. 내공 걸어요!!',1],['질문자','sweet_girl'],['날짜·조회수','| 2004.04.20 14:21 | 조회 8412 |'],['내공','내공 20']]],
  ['댓글','채택 답변',[['답변자','pcdoctor'],['등급·시간','[지존] 2004.04.20 15:08'],['답변 내용','안녕하세요^^ 아주 쉽습니다.\n1. 그림 위에서 마우스 오른쪽 단추를 누르세요.\n2. "배경 화면으로 지정"을 누르세요.\n도움이 되셨으면 채택 부탁드려요~',1],['추천 수','추천 12']]],
  ['댓글','다른 답변',[['답변자','지나가던고수'],['답변 내용','윗분 말씀이 맞고요, 모니터 크기와 같은 1024x768 그림을 쓰시는 게 제일 깨끗합니다.',1]]],
  ['댓글','내가 쓰는 답변',[['답변 내용','안녕하세요^^ 아주 쉽습니다. 그림 위에서 마우스 오른쪽 단추를 누르세요.',1]]],
  ['목록','인기 질문',F('질문 제목',['독후감 쓰는 법 좀 알려 주세요 내일까지예요','얼짱각도 어떻게 찍는 거예요?','버디버디 대화명에 특수문자 넣는 법','동방신기 이름 뜻이 뭐예요?','컴퓨터가 너무 느려졌어요','MP3 플레이어에 몇 곡 들어가나요'])],
  ['목록','답변 기다리는 질문',F('질문 제목',['네이버 블로그 스킨 직접 만들 수 있나요','이번 주말에 볼 만한 영화 추천 좀','방에서 나는 곰팡이 냄새 없애는 법','영어 단어 하루에 몇 개 외우는 게 좋나요','동대문 옷 도매 처음 가는데 팁 좀','체크카드랑 신용카드 차이가 뭔가요','제주도 2박 3일 비용 얼마나 들까요'])],
  ['목록','최신 질문',F('질문 제목',D.Q.slice(8,16).map(o=>o.t))]],
'nv-cafe':()=>{const cap=['빨간 풍선 물결','무대 조명 켜질 때','공방 앞 풍경','응원 연습'],pk=['rm-credballoon','rm-astage','rm-abus','rm-alight'];return[
  ['기본','카페',[['카페 이름','♥동방신기 팬카페♥ 빨간풍선'],['카페 소개','동방신기를 사랑하는 사람들의 모임! 예의 없는 글은 강퇴예요.'],['운영자','카시오페아별']],[['대문 사진','rm-credballoon']]],
  ['기본','내 정보',[['내 별명','별빛천사']]],
  ['게시글','글',[['글 제목','공방 다녀온 후기 (글 길어요)'],['글쓴이','풍선부는아이'],['날짜·조회수','| 2004.04.19 21:07 | 조회 512'],['본문','드디어 공개방송 다녀왔어요!!! ㅠㅠ\n새벽 다섯 시에 나갔는데 벌써 줄이 한가득...\n그래도 앞에서 다섯 번째 줄에 앉았어요.\n\n풍선 흔드느라 팔이 떨어질 것 같은데 하나도 안 아파요.\n목은 완전히 쉬었어요 ㅎㅎ 다음엔 같이 가요~!!',1]]],
  ['게시글','가입할 때',[['가입 질문','이 카페를 어떻게 알게 되셨나요?'],['내 대답','친구가 알려 줬어요!'],['등급 안내','가입하면 [풍선 하나] 등급이 됩니다. 등업은 가입인사를 쓴 뒤 신청하세요.',1]]],
  ['댓글','댓글 1',[['이름','빨강머리앤'],['내용','다섯 번째 줄이라니 완전 부럽다!!!']]],
  ['댓글','댓글 2',[['이름','카시오페아별'],['내용','쓰레기 줍고 온 거 칭찬해요^^']]],
  ['댓글','내가 다는 댓글',[['내용','우와 부러워요 ㅠㅠ 다음엔 저도 꼭!!']]],
  ['목록','게시판 이름',F('게시판',['전체글보기','★ 공지사항','· 가입인사','· 등업 게시판','· 자유게시판','· 방송 일정','· 사진 게시판','· 팬픽 나라','▣ 자료실','· 회원 목록'])],
  ['목록','공지·자유게시판',[['공지 1','★필독★ 카페 규칙입니다. 안 읽으면 강퇴!!'],['공지 2','응원 풍선 색 안내 [1]'],['자유게시판 1','오늘 라디오 들으신 분?? [3]'],['자유게시판 2','공방 다녀온 후기 (글 길어요) [2]']]],
  ['목록','최신글',F('글 제목',['엄마가 앨범 사 주셨어요!! [1]','가입 인사 드립니다 (_ _)','4월 첫째 주 방송 일정'])],
  ...cap.map((s,i)=>['게시글','새 사진 '+(i+1),[['사진 설명',s]],i?[['사진',pk[i]]]:[]])]},
'nv-blog':()=>[
  ['기본','블로그',[['블로그 이름','하늘 아래 작은 다락방'],['내 닉네임','하늘04'],['소개글','오늘도 좋은 하루 ^^ 이웃 신청 환영해요~',1],['방문자 수','오늘 27 / 전체 1,843']],[['프로필 사진','rm-aroom']]],
  ['게시글','새 글',[['글 제목','비 오는 날의 버스 정류장'],['본문','우산을 안 가져왔다.\n정류장에 앉아서 버스 다섯 대를 그냥 보냈다.\n\n오늘은 이것만으로 괜찮은 날.',1],['분류·날짜','일상 | 2004.04.20 18:21']],[['글에 넣은 사진','rm-abus']]],
  ['목록','카테고리',[['전체(글 쓰기 전)','전체보기 (12)'],['전체(올린 뒤)','전체보기 (13)'],['분류 1','└ 일상'],['분류 2','└ 사진'],['분류 3','└ 펌']]]],
'nv-mail':()=>{const M=[['김민지','야 이번 주말에 뭐 해??','04-20 17:46'],['박준호','[조별과제] 자료 보냅니다','04-20 15:11'],['네이버 카페','[카페] 새 글 소식','04-20 08:21'],['엄마','반찬 보냈다','04-19 17:21'],['네이버','네이버에 오신 것을 환영합니다','04-18 18:21']];return[
  ['기본','내 정보',[['내 닉네임','하늘04'],['내 메일 주소','haneul04@naver.com']]],
  ['게시글','받은 편지 (맨 위 편지)',[['편지 내용','영화 보러 갈래? 표는 내가 살게 ㅋㅋ\n대신 팝콘은 네가 사!\n\n토요일 세 시에 극장 앞에서 보자.\n답장 줘~',1]]],
  ['게시글','답장',[['받는 사람','minji88@naver.com'],['제목','Re: 야 이번 주말에 뭐 해??'],['답장 내용','콜!! 팝콘은 내가 쏠게 ㅋㅋ 세 시에 봐~',1]]],
  ...M.map((m,i)=>['목록','편지 '+(i+1),[['보낸 사람',m[0]],['제목',m[1]],['날짜',m[2]]]])]},
'nv-news':()=>{const L=news(4),n=L[0];return[
  ['게시글','기사',[['기사 제목',n.t],...n.b.map((p,i)=>['본문 '+(i+1)+'문단',p,1]),['신문사·시간','한빛일보 | 기사입력 2004.04.20 18:07'],['기자','기자 = 한빛일보 (지어낸 샘플 기사)']],[['기사 사진','rm-n1']]],
  ['댓글','독자 의견 1',[['이름','sunny1004'],['내용','저도 일곱 시간 걸렸어요...']]],
  ['댓글','독자 의견 2',[['이름','바다사랑'],['내용','다음 주는 집에서 쉬렵니다']]],
  ['목록','주요 뉴스',F('기사 제목',[1,2,3,5,7,8,11,13].map(i=>L[i].t))],
  ['목록','많이 본 뉴스',F('기사 제목',[4,1,20,8,17,11,5].map(i=>L[i].t))],
  ...[['연예',20],['스포츠',23]].map(c=>['목록',c[0]+' 뉴스',[['기사 제목',L[c[1]].t]],[[c[0]+' 사진','rm-'+L[c[1]].id]]])]}};

/* ── 영상: 화면을 담아 이어붙임. 앞 화면에서 다음 화면으로 가는 글자를 마우스로 눌러 넘어간다 ── */
const NAMES={'nv-home':'첫 화면','nv-search':'검색 결과','nv-kin':'지식iN','nv-cafe':'카페','nv-blog':'블로그','nv-mail':'메일','nv-news':'뉴스 기사'};
let S={nv:{}};
const film=()=>(S.nv.film||['nv-home','nv-search','nv-news']).filter(id=>NAMES[id]),mouseOn=()=>S.nv.mouse!=='n',clipOf=id=>K.clips.find(c=>c.id===id);
/* 창 안 자리 = (3+가로, 113+세로) */
const at=(x,y)=>[3+x,113+y],word=(line,w,x,y)=>at(x+tw(line.slice(0,line.indexOf(w)),13,400)+tw(w,13,400)/2,y-4);
const BAR='네이버 홈 | 메일 | 카페 | 블로그 | 지식iN | 뉴스 | 사전 | 지식쇼핑';
const WORD={'nv-home':'네이버 홈','nv-search':'네이버 홈','nv-kin':'지식iN','nv-cafe':'카페','nv-blog':'블로그','nv-mail':'메일','nv-news':'뉴스'};
function link(from,to){
  if(from==='nv-home'){const y=S.opt&&(S.opt['nv-home@첫 화면']||{}).y;if(y)return at(X+430,79);
    /* 첫 화면은 끝에서 260 만큼 내려가 있음 */
    return {'nv-search':at(X+330,20),'nv-kin':at(X+75,62),'nv-mail':at(X+308,62),'nv-cafe':at(X+336,62),'nv-blog':at(X+370,62),'nv-news':at(X+510,34)}[to]||at(X+330,20)}
  if(from==='nv-search'){const s='네이버 | 메일 | 카페 | 블로그 | 포토 | 뉴스 | 쇼핑',x=X+770-tw(s,13,400);return to==='nv-kin'?at(X+500,272):word(s,to==='nv-home'?'네이버':WORD[to],x,31)}
  return word(BAR,WORD[to],X,17)}
/* 마우스: 앞 화면에서 누른 자리부터 이어지게 하고, 끝 자리를 기억 */
let FROM=null,CAP=null;const m0=R.mouse;R.mouse=(t,p)=>{if(FROM){const s=FROM.s;p=[[s,...FROM.at]].concat(p.filter(k=>k[0]>s))}if(CAP){const z=p[p.length-1];CAP.at=[z[1],z[2]]}m0(t,p)};
function scene(id,t,from,mouse,cap){const s=IOS26.ALL.find(s=>s.c.id===id),c=s.c,keep=K.O.opt;K.O.opt=Object.assign({},s.o,S.opt[s.k],{bg:'',mc:mouse&&mouseOn()?'':'n',play:1});FROM=from;CAP=cap||null;c.vid=true;
  try{c.draw(t,c.box&&c.box[0]||977,c.box&&c.box[1]||581)}finally{K.O.opt=keep;FROM=CAP=null;c.vid=false}}
const MOVE=1.2;
/* 화면마다 시작·끝 시각. 첫 화면은 주소를 치는 모습부터 또는 다 뜬 모습부터, 뒤에 나오면 불러오는 모습부터 */
function timeline(){const L=film(),T=[];let t=0;L.forEach((id,i)=>{const c=clipOf(id),s=id==='nv-home'?i?1.55:S.nv.load==='on'?3.5:0:0,len=c.dur-s,move=i<L.length-1?MOVE:0;T.push({id,at:t,s,len,move});t+=len+move});return{T,total:t}}
const rate=()=>({slow:.75,mid:1,fast:1.35})[K.O.opt.spd]||1;
(function(){const base=clipOf('nv-home'),n=Object.assign({},base,{id:'nv-film',name:'이어붙인 영상',opts:[],shown:null});
  Object.defineProperty(n,'dur',{value:8,writable:true,configurable:true,enumerable:true});
  n.plan=()=>Math.max(1,timeline().total/rate());
  n.draw=t=>{const {T,total}=timeline();if(!T.length)return;let now=Math.min(t*rate(),total),i=0;while(i<T.length-1&&now>=T[i].at+T[i].len+T[i].move)i++;
    const g=T[i],u=now-g.at,end=g.s+g.len,from=i?{s:g.s,at:link(T[i-1].id,g.id)}:null;
    if(!g.move||u<g.len){scene(g.id,Math.min(g.s+u,end),from,1);return}
    const v=u-g.len,cap={};
    /* 뉴스 기사는 아래로 내려가 있어서 먼저 위로 올린 뒤 누름 */
    const top=g.id==='nv-news'&&v>.2;scene(g.id,top?3.9:end,from,0,cap);
    if(mouseOn()){const keep=K.O.opt,l=link(g.id,T[i+1].id);K.O.opt={mc:''};G({dx:20,dy:14},()=>m0(v,[[0,...(cap.at||[560,420])],[.8,...l,1]]));K.O.opt=keep}};
  K.clips.push(n)})();
const FILM=()=>({c:clipOf('nv-film'),k:'nv-film@film',o:{video:1,fps:30},t:0,n:'이어붙인 영상'});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#saveMp4'),on=document.querySelector('.ps-side .ps-seg button.on');
  if(!b||!on||on.textContent!=='영상'||!film().length)return;e.stopImmediatePropagation();e.preventDefault();IOS26.clip(FILM())},true);

/* ── 편집칸 ── */
let shown=['화면','기본'];
function showTabs(){const bar=document.querySelector('.ps-side .ps-seg');if(!bar)return false;let lost=0;[...bar.children].forEach(b=>{const ok=shown.includes(b.textContent);b.style.setProperty('display',ok?'':'none',ok?'':'important');if(!ok&&b.classList.contains('on'))lost=1});if(lost)bar.firstChild.click();return true}
new MutationObserver((m,ob)=>{if(showTabs())ob.disconnect()}).observe(document.querySelector('.ps-side'),{childList:true,subtree:true});
window.SCRP=function(api){
  S=api.S;const cur=api.cur,id=cur.c.id,keep=()=>{api.keep();api.later()},again=()=>{api.keep();api.fields();api.later()};
  const box={};['기본','게시글','댓글','목록','사진'].forEach(t=>{box[t]=document.getElementById('nv-'+t);box[t].innerHTML=''});
  const opt=()=>S.opt[cur.k]=S.opt[cur.k]||{};
  const select=(name,value,list,on)=>{const l=el('label','',name),s=el('select');s.setAttribute('data-nokeep','');list.forEach(p=>{const o=el('option','',p[1]);o.value=p[0];s.append(o)});s.value=value;s.onchange=()=>on(s.value);l.append(s);return l};
  /* 해·할 일은 기본 탭 맨 위로(설정 탭에서는 뺌) */
  const top=el('div','xc'),pull=(cur.c.opts||[]).filter(o=>o.k==='do'||o.k==='y');
  pull.forEach(o=>top.append(select(o.n,opt()[o.k]||'',o.l,v=>{opt()[o.k]=v;again()})));
  if(pull.length){box['기본'].append(top);[...document.querySelectorAll('#opts label,#opts .sc-opt')].forEach(e=>{if(pull.some(o=>e.textContent.startsWith(o.n)))e.remove()})}
  const texts=api.texts,pics=document.getElementById('pics');
  /* 2003·2005 첫 화면은 문구가 달라서 화면에서 찾은 칸을 그대로 씀 */
  const other=id==='nv-home'&&opt().y;
  texts.hidden=!other;pics.hidden=!other;
  const used=new Set(),field=(name,key,area)=>{if(used.has(key))return null;used.add(key);const l=el('label','',name),i=el(area?'textarea':'input');i.value=S.edit[key]!=null?S.edit[key]:key;if(area)i.rows=Math.max(2,key.split('\n').length);i.setAttribute('data-nokeep','');i.autocomplete='off';
    i.oninput=()=>{if(i.value===key)delete S.edit[key];else S.edit[key]=i.value;
      /* 뉴스 첫 화면의 요약은 앞 두 문단 */
      const n=news(4)[0];if(key===n.b[0]||key===n.b[1]){const k=n.b[0]+' '+n.b[1],v=(S.edit[n.b[0]]!=null?S.edit[n.b[0]]:n.b[0])+' '+(S.edit[n.b[1]]!=null?S.edit[n.b[1]]:n.b[1]);if(v===k)delete S.edit[k];else S.edit[k]=v}keep()};l.append(i);return l};
  if(!other)SPEC[id]().forEach(([tab,title,rows,ph])=>{const fs=rows.map(r=>field(...r)).filter(Boolean);
    if(fs.length){const d=el('div','xc');fs.forEach(f=>d.append(f));box[tab].append(el('h4','',title),d)}
    if(ph&&ph.length){const d=el('div','xc');ph.forEach(([name,k])=>d.append(api.file(k,name)));box['사진'].append(el('h4','',title),d)}});
  /* 영상 탭 */
  const v=document.getElementById('nvVid');v.innerHTML='';const H=S.nv,set=el('div','xc');
  set.append(select('첫 화면 시작',H.load||'',[['','주소 치는 것부터'],['on','다 떠 있는 것부터']],x=>{H.load=x;keep()}),select('마우스 화살표',H.mouse||'',[['','보이기'],['n','숨기기']],x=>{H.mouse=x;keep()}));
  v.append(el('h4','','영상 설정'),set,el('h4','','화면 담기'));const grid=el('div','sc-grid');v.append(grid);
  Object.keys(NAMES).forEach(x=>{const b=el('button'),cv=el('canvas');b.type='button';cv.width=cv.height=2;b.append(cv,'+ '+NAMES[x]);b.onclick=()=>{H.film=film().concat(x);again()};grid.append(b);
    setTimeout(()=>{const s=window.IOS26&&IOS26.ALL.find(s=>s.c.id===x);if(s&&b.isConnected)IOS26.draw(cv,s,s.t<0?-s.t*s.c.dur:s.t,.25)},300)});
  const L=film();v.append(el('h4','','영상 순서 ('+L.length+')'));
  L.forEach((x,i)=>{const d=el('div','xc'),ops=el('div','ops');[['u','↑'],['d','↓'],['x','✕ 삭제']].forEach(([a,s])=>{const k=el('button','xb',s);k.type='button';k.setAttribute('data-a',a);
      k.onclick=()=>{const n=film();if(a==='x')n.splice(i,1);else{const j=a==='u'?i-1:i+1;if(j<0||j>=n.length)return;n[i]=n[j];n[j]=x}H.film=n;again()};ops.append(k)});d.append(el('b','',(i+1)+'. '+NAMES[x]),ops);v.append(d)});
  v.append(el('p','sc-hint',L.length?"이 탭에서 아래 '영상 저장'을 누르면 위 순서대로 이어서 저장돼요.":'화면을 눌러 담아 주세요.'));
  shown=TABS.filter(t=>t==='화면'||t==='영상'||t==='설정'||t==='기본'||box[t]&&box[t].children.length||other&&t==='사진');showTabs()};
window.SCRP.init=s=>{S=s;if(!s.nv)s.nv={}};
})();

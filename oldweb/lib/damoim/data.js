/* 다모임 자료(전역 DMD): 해, 학교, 회원, 아이템. 사람과 학교 이야기는 모두 지어낸 것 */
(function(){
const D=window.DMD={};
D.Y={3:{n:'2003',d:'2003년 10월 · 학교 커뮤니티',t:[2003,9,18]},4:{n:'2004',d:'2004년 12월 · 메신저와 아이스타일 동영상',t:[2004,11,20]},5:{n:'2005',d:'2005년 7월 · 새 첫 화면과 동영상 메뉴',t:[2005,6,25]}};
D.AR=['서울','경기','인천','부산','대구','광주','대전','강원','충청','전라','경상','제주'];
D.LV=['초등학교','중학교','고등학교','대학교'];
/* [id, 이름, 급, 지역, 동네, 개교, 소개] */
D.SC=[['seoulm','서울중학교',1,'서울','종로구',1952,'언덕 위 빨간 벽돌 학교. 매점 앞 등나무 벤치에서 만나요~'],['hanbit','한빛고등학교',2,'서울','노원구',1984,'한빛인이여 모여라! 축제는 10월, 매점 줄은 1년 내내'],['dongsung','동성여자고등학교',2,'서울','강동구',1967,'동성여고 언니들과 후배들의 수다방입니다 ♡'],['jungang','중앙고등학교',2,'부산','동래구',1958,'축구는 역시 중앙고! 점심시간 운동장은 전쟁터'],['snu','서울대학교',3,'서울','관악구',1946,'선배님들 과외 구해요... 농담이고요 반갑습니다'],
['haetsal','햇살초등학교',0,'서울','노원구',1989],['dolda','돌다리초등학교',0,'서울','은평구',1971],['namsan','남산초등학교',0,'서울','중구',1948],['saebyeok','새벽초등학교',0,'경기','고양시',1994],['bada','바다초등학교',0,'부산','해운대구',1982],['pureun','푸른초등학교',0,'대구','수성구',1986],['byeolm','별내중학교',1,'경기','남양주시',1998],['gangnam','강남여자중학교',1,'서울','강남구',1978],['hanul','한울중학교',1,'서울','노원구',1986],['songdo','송도중학교',1,'인천','연수구',1995],['mudeung','무등중학교',1,'광주','북구',1973],['dongrae','동래여자중학교',1,'부산','동래구',1962],['yusung','유성고등학교',2,'대전','유성구',1981],['ilsan','일산고등학교',2,'경기','고양시',1995],['cheonga','청아여자고등학교',2,'서울','송파구',1988],['mirae','미래정보고등학교',2,'경기','수원시',2000],['palgong','팔공고등학교',2,'대구','동구',1969],['jejum','제주바다고등학교',2,'제주','제주시',1977],['gangwon','설악고등학교',2,'강원','속초시',1965],['jeonju','전주한옥고등학교',2,'전라','전주시',1961],['hansae','한새대학교',3,'서울','성북구',1954],['nurid','누리대학교',3,'경기','용인시',1983],['haeun','해운대학교',3,'부산','해운대구',1979],['cheongju','청주대청대학교',3,'충청','청주시',1972]].map(a=>({id:a[0],n:a[1],lv:a[2],ar:a[3],gu:a[4],est:a[5],pr:a[6]||a[1]+' 친구들 모두 모여라~!',mb:3000+(a[5]*37+a[0].length*911)%19000}));
D.sc=i=>D.SC.find(s=>s.id===i);
/* 회원: 이름|대명|성별|나이 차(고2=0)|아이디|한마디 */
const R=`이예진|☆영원한우정☆|f|0|yejin88|우리 우정 변치말자 ♡
최민석|멋진오빠|m|0|mino_king|축구할 사람 점심시간에 모여
박소연|쪼꼬우유|f|0|chocomilk|매점 쪼꼬우유 누가 다 마셨어 ㅠㅠ
정유진|보라공주|f|0|violet_p|보라색 물건 모으는 중~
강지수|예쁜이♡|f|0|pretty_js|사진 올렸어요 구경 오세요
한도윤|★상큼발랄★|f|-1|sangkm|오늘도 상큼하게!!
윤서현|천사날개|f|0|wing1004|착하게 살자 (불끈)
오태양|귀염둥이|m|-1|cutesun|저 진짜 안 귀여운데요
서보라|얼짱소녀|f|0|ulzzang_b|각도의 힘이에요 ㅋㅋ
임재훈|바람의파이터|m|0|windboy|태권도 3단 / 게임은 초보
송하은|딸기생크림|f|0|berrycream|케이크 먹고 싶다 ㅠ
조현식|겜신현식|m|0|gamegod|테트리스 1위 도전 받아요
장미래|미래로가는기차|f|1|futuretr|고3... 응원해 주세요
신동규|웃음폭탄|m|0|boomhaha|개그맨이 꿈입니다
권나래|별사탕|f|0|starcandy|별 보러 갈래?
황인철|농구왕|m|1|slamhwang|왼손은 거들 뿐
안지혜|토끼이빨|f|-1|bunnyteeth|앞니가 매력 포인트
유승재|카리스마승|m|0|charisma7|말 걸면 웃어 줌
문지영|곰탱이|f|0|gomtaeng|자는 거 아니고 눈 감은 거
배수진|수진이당★|f|0|soojin_d|1촌 말고 다모임 친구!
노은지|은하수|f|1|milkyway|밤하늘 사진 모아요
하준영|까치머리|m|-1|kkachi|머리가 원래 이래요
전소리|솜사탕♡|f|-2|somsatang|중3입니다 언니들 안녕하세요
홍길태|홍길동아님|m|0|notgildong|이름 갖고 놀리지 마세요
고아람|아라비안|f|0|arabian|양탄자 삽니다
남기철|철이와미애|m|2|chulmi|재수생에게 희망을
심혜원|햄토리|f|-1|hamtori|해바라기씨 주세요
백승구|호빵맨|m|0|hobbang|겨울엔 역시 호빵
구자민|꾸꾸까까|f|-2|kkukka|쪽지 많이 보내주세요~
우재석|달리는거북이|m|1|turtlerun|느려도 끝까지
차은별|은별이의일기|f|0|silverst|일기 쓰는 게 취미
성시우|비오는날|m|0|rainyday|비 오면 창가 자리 내 거
민가영|가영이다옹|f|0|gayoung_m|고양이 두 마리 집사
나윤재|윤재의세계|m|-1|yjworld|우주인이 되고 싶다
마동욱|마징가|m|0|mazinga|로봇 조립 10년차
엄수아|수아수아|f|0|suasua|아이스타일 꾸몄어요!
변정호|변선생|m|3|teacherb|국문과 새내기
표지훈|표범|m|0|leopardpyo|달리기 반 대표
라은숙|라면은짜|f|0|ramyun|라면은 역시 짜게
탁재우|탁구공|m|0|pingtak|동네 탁구장 단골
곽하나|하나둘셋|f|1|hana123|넷 다섯 여섯
도경민|도라지|m|0|doraji|할머니가 지어주신 별명
채송이|채송화|f|3|flowerchae|디자인과 / 과제 중
왕지원|왕만두|m|-1|mandoo|만두 열 개까지 가능
연우석|연날리기|m|2|kitefly|휴학했습니다 심심해요
봉소라|소라빵|f|0|sorabread|빵순이 인증
국민재|국가대표|m|0|nationalkm|꿈은 이루어진다 2002!
길은혜|길치은혜|f|0|lostgirl|또 길을 잃었어요
옥지아|옥구슬|f|-1|okbead|노래방 10곡 기본
제갈민|제갈공명|m|1|zegal|작전은 내가 짠다
추상현|추억속으로|m|4|memory80|동창 찾습니다 연락 주세요
태현수|수박바|f|0|watermbar|여름아 빨리 와라
석진우|돌멩이|m|0|stonejw|말수가 적은 편
선예나|예나지금이나|f|1|yenanow|예나 지금이나 같은 자리
가현서|가수현아님|f|0|singersh|노래는 못해요
설지민|눈꽃송이|f|0|snowjm|첫눈 오면 만나자
금나리|황금나리|f|-2|goldnari|중학교 생활 어렵다
지성훈|지구방위대|m|0|earthguard|지구는 내가 지킨다
모태준|모기향|m|-1|mosquito|여름 필수품
편하준|편의점왕|m|0|cvsking|삼각김밥 신메뉴 다 먹어봄
피유나|피아노소녀|f|0|pianogirl|체르니 40번 치는 중
위지호|위풍당당|m|1|wipung|학생회에서 일해요
강다빈|다빈치|m|3|davinci|건축과 밤샘 전문
류아영|아영아영|f|0|ahyoung2|친구 신청 받아요~
명재희|명랑소녀|f|0|cheerful|성공기 쓰는 중
염동준|염소수염|m|2|goatbeard|수염 기르는 중
현지우|현실도피|m|0|escapeme|시험이 뭐죠
방은재|방학언제|f|0|vacation|방학만 기다려요
천세아|천둥번개|f|1|thundersa|성격 급함 주의
어진서|어진이|f|-1|eojin|착한 어린이`;
const hc=['#5a341c','#2a1a14','#c87a2a','#8a3a2a','#3a2a4a'],pick=(a,n)=>a[((n%a.length)+a.length)%a.length];
const FH=['long','tail','twin','bob','wave','bun'],MH=['shag','wolf','spike','short','perm'],FT=['uni|#2a3a6a','sailor|#2a4a8a','hood|#ff8ab8','tee|#ffd23a|#e84a5a','stripe|#e84a5a|#fff','knit|#f4a8c0','cardi|#5ab84a|#fff','dress|#ff9ac0|#fff','pad|#5a8ae0'],MT=['uni|#2a3a6a|#3a7ad8','shirt|#fff|#2a3a6a','hiphop|#e84a3a|#fff','jersey|#e02a3a','stripe|#2a4a8a|#fff','hood|#6a7a8a','tee|#3a3a4a|#ffd23a','pad|#2a2a34'],FB=['plaid|#c83a4a|#fff','skirt|#2a3a6a','jean|#4a6ab0','frill|#ff8ab8|#fff','shorts|#8ab0e0'],MB=['jean|#3a5a9a','cargo|#a8905a','slim|#2a2a3a','jean|#6a8ac0|#ffffff88'],SH=['sneak|#fff|#e84a5a','sneak|#3a8ae0|#fff','walk|#c8883a','mary|#2a2a34','boot|#f4e4c8'],HT=['','','','cap|#e84a5a|#fff','beanie|#5ab84a|#fff','','band|#ff8ab8','bucket|#5a8ae0',''],AC=['','','glass|#222','','phone|#e84a5a','scarf|#e84a5a|#fff','','sun|#333','pin|#ffd23a',''],BK=['','','','bear|#c8883a|#ffe0b0','','back|#3a8ae0','wing|#fff','cross|#e84a5a','','ball|#ff5a6a|#ffd23a'],BG=['sky','heart','star','cherry','room','klass','sun','snow','stage'],SKN=['sky','heart','choco','star','candy','grass','lemon','violet','check','note'],FI={f:['angel','bunny','choco','pretty','purple','snow','star','fresh'],m:['gamer','prince','rain','wolf','study']},FN={angel:4,bunny:4,choco:3,pretty:4,purple:4,snow:3,star:4,fresh:3,gamer:2,prince:3,rain:3,wolf:3,study:2};
D.M=R.split('\n').map((l,i)=>{const[n,nk,g,a,id,s]=l.split('|'),f=g==='f',ag=17+ +a,ar=i%5===3?'부산':i%7===6?D.AR[i%12]:'서울',ed=[];const cur=ag>18?'snu':ag>15?(i<13||i%3===0?'hanbit':f?'dongsung':'jungang'):'seoulm';
 if(ag>18){ed.push({s:cur,gr:ag-18,cl:0});ed.push({s:i%2?'hanbit':'jungang',ago:ag-18})}else if(ag>15){ed.push({s:cur,gr:ag-15,cl:i<9?3:1+i%8});ed.push({s:i%3===2?'hanul':'seoulm',ago:ag-15})}else ed.push({s:'seoulm',gr:ag-12,cl:1+i%6});if(i%4===0)ed.push({s:'haetsal',ago:ag-12});
 const k=pick(FI[g],i*3+(i>>3));return{i:i,id,n,nk,g,a:ag,ar:cur==='jungang'?'부산':ar,s,ed,sk:pick(SKN,i),im:`../haduri/p/${k}${1+i%FN[k]}.jpg`,ph:i%4!==2,av:{g,sk:i%5===4?2:i%2,fc:i%4,ex:[0,0,1,4,2,0,5,3][i%8],ps:i%4,hc:pick(hc,i*3),hr:pick(f?FH:MH,i+(i>>2)),tp:pick(f?FT:MT,i*2+1),bt:pick(f?FB:MB,i),sh:pick(SH,i*3),ht:pick(HT,i*5),ac:pick(AC,i*7),bk:pick(BK,i*3+1),bg:pick(BG,i*2)}}});
D.by={};D.M.forEach(m=>D.by[m.id]=m);D.nk={};D.M.forEach(m=>D.nk[m.nk]=m);
/* 아바타 아이템: id|칸|이름|값|성별|그림. 값 0 은 처음부터 가진 것 */
D.SL=[['hr','머리'],['tp','윗옷·한벌옷'],['bt','아래옷'],['sh','신발'],['ht','모자'],['ac','액세서리'],['bk','가방·소품'],['bg','배경']];
D.IT=`h1|hr|찰랑 생머리|0|f|long
h2|hr|바가지 단발|0|f|bob
h3|hr|단정한 짧은 머리|0|m|short
h4|hr|옆으로 묶은 머리|300|f|tail
h5|hr|양갈래 삐삐머리|300|f|twin
h6|hr|공주 웨이브|500|f|wave
h7|hr|똥머리 두 개|400|f|bun
h8|hr|샤기컷|500|m|shag
h9|hr|울프컷|500|m|wolf
h10|hr|삐죽 까치머리|300|m|spike
h11|hr|뽀글뽀글 파마|400||perm
t1|tp|하얀 하트 티|0||tee|#ffffff|#ff5a8a
t2|tp|교복 재킷|0||uni|#2a3a6a|#c83a3a
t3|tp|세일러 교복|400|f|sailor|#2a4a8a|#e84a5a
t4|tp|분홍 후드티|600||hood|#ff8ab8|#ffd0e0
t5|tp|회색 후드티|600||hood|#8a94a4|#c8d0da
t6|tp|빨강 줄무늬 티|400||stripe|#e84a5a|#fff
t7|tp|파랑 줄무늬 티|400||stripe|#2a4a9a|#fff
t8|tp|넥타이 셔츠|500||shirt|#ffffff|#2a3a6a
t9|tp|힙합 큰 티셔츠|700|m|hiphop|#e84a3a|#fff
t10|tp|붉은 응원 유니폼|700||jersey|#e02a3a|#fff
t11|tp|눈꽃 스웨터|800||knit|#4a8ac8|#ffffff
t12|tp|초록 가디건|700||cardi|#5ab84a|#fff6d0
t13|tp|빵빵 패딩|1200||pad|#2a2a34|#f4e4c8
t14|tp|하늘 패딩|1200||pad|#5ab0f0|#fff
t15|tp|공주 원피스|1000|f|dress|#ff8ab8|#fff
t16|tp|까만 고딕 원피스|1000|f|dress|#3a3048|#c8a0f0
t17|tp|설빔 한복|1500|f|hanbok|#ffe14a|#e84a6a
b1|bt|청바지|0||jean|#4a6ab0
b2|bt|교복 치마|0|f|skirt|#2a3a6a
b3|bt|체크 반바지|0||shorts|#c8a878
b4|bt|빨강 체크 치마|400|f|plaid|#c83a4a|#fff
b5|bt|레이스 치마|500|f|frill|#ff8ab8|#fff
b6|bt|건빵 바지|500||cargo|#a8905a|#8a7444
b7|bt|까만 일자바지|400||slim|#2a2a3a
b8|bt|물 빠진 청바지|600||jean|#8aa8d8|#ffffff
b9|bt|멜빵바지|800||jump|#4a7ac8|#6a9ae0
s1|sh|하얀 운동화|0||sneak|#ffffff|#c8d0da
s2|sh|빨강 단화|300||sneak|#e84a5a|#fff
s3|sh|누런 워커|600||walk|#c8883a
s4|sh|리본 구두|400|f|mary|#2a2a34|#fff
s5|sh|삼선 슬리퍼|200||slip|#2a4a9a|#fff
s6|sh|털 부츠|900||boot|#c89a6a|#fff
c1|ht|별 캡 모자|400||cap|#e84a5a|#fff
c2|ht|방울 비니|500||beanie|#5ab84a|#fff
c3|ht|벙거지 모자|500||bucket|#5a8ae0
c4|ht|왕리본 머리띠|400|f|band|#ff8ab8|#ff5a8a
c5|ht|토끼 귀 머리띠|700||bunny|#ffb0c8
c6|ht|산타 모자|600||santa|#e02a2a
c7|ht|강시 모자|800||ghost
c8|ht|황금 왕관|2000||crown
a1|ac|뿔테 안경|300||glass|#222
a2|ac|분홍 안경|300||glass|#ff5a9a
a3|ac|선글라스|500||sun|#333
a4|ac|DJ 헤드폰|700||phone|#e84a5a|#333
a5|ac|줄무늬 목도리|600||scarf|#e84a5a|#fff
a6|ac|하트 목걸이|400||neck|#d8b03a|#ff5a8a
a7|ac|리본 핀|200|f|pin|#ffd23a|#fff
a8|ac|개구쟁이 반창고|100||plaster|#f4d8a0
g1|bk|천사 날개|1500||wing|#ffffff
g2|bk|까만 날개|1500||wing|#4a4458
g3|bk|학교 가방|400||back|#3a8ae0|#1a4a8a
g4|bk|옆으로 메는 가방|500||cross|#e84a5a|#a82a3a
g5|bk|곰 인형|600||bear|#c8883a|#ffe0b0
g6|bk|풍선 두 개|300||ball|#ff5a6a|#ffd23a
g7|bk|통기타|1200||guit|#d8883a
g8|bk|별 요술봉|700|f|star|#ff8ab8
p1|bg|맑은 하늘|0||sky
p2|bg|하트 뿅뿅|400||heart
p3|bg|별이 빛나는 밤|500||star
p4|bg|벚꽃 날리는 길|500||cherry
p5|bg|눈 오는 마을|600||snow
p6|bg|내 방|300||room
p7|bg|우리 교실|300||klass
p8|bg|콘서트 무대|800||stage
p9|bg|노을 바다|600||sun`.split('\n').map(l=>{const a=l.split('|');return{id:a[0],s:a[1],n:a[2],p:+a[3],g:a[4],d:a.slice(5).join('|'),k:'av'}});
/* 아이스타일 스킨·꾸미기, 프로필 아이템 */
D.SK=[['sky','맑은 하늘',0],['heart','두근두근 하트',500],['choco','달콤 초콜릿',500],['star','별 헤는 밤',800],['candy','알록달록 사탕',600],['grass','풀밭 소풍',500],['lemon','레몬 상큼',400],['violet','보라빛 향기',600],['check','빨강 체크',500],['note','오선지 노트',300],['snow','눈 내리는 창',700],['goth','까만 고양이',800]].map(a=>({id:'k_'+a[0],sk:a[0],n:a[1]+' 스킨',p:a[2],k:'sk'}));
D.DC=[['style','왕하트',200],['star','노란 별',200],['gift','선물 상자',300],['horse','해마 친구',400],['cam','디카',300],['msn','단짝 친구',300],['phone','폰카',300],['note','비밀 편지',200],['girl','리본 소녀',300],['boy','까까머리 소년',300],['cash','황금 동전',500],['web','동글이 웹캠',300]].map(a=>({id:'d_'+a[0],ic:a[0],n:a[1]+' 스티커',p:a[2],k:'dc'}));
D.PI=[{id:'x_id',n:'아이디 변경 아이템',p:3000,k:'id',ic:'boy',x:'한 번 쓰면 아이디를 새로 바꿀 수 있습니다.'},{id:'x_nk1',n:'반짝이 대화명',p:500,k:'nk',ic:'star',x:'글과 채팅에서 내 대화명이 무지개색으로 보입니다.'},{id:'x_nk2',n:'분홍 대화명',p:300,k:'nk',ic:'style',x:'대화명이 분홍색으로 보입니다.'},{id:'x_bd',n:'프로필 금테두리',p:400,k:'bd',ic:'cash',x:'프로필 사진에 금색 테두리가 생깁니다.'}];
D.ALL=[...D.IT,...D.SK,...D.DC,...D.PI];D.it=i=>D.ALL.find(o=>o.id===i);
D.DF={f:{hr:'h1',tp:'t2',bt:'b2',sh:'s1',bg:'p1'},m:{hr:'h3',tp:'t2',bt:'b1',sh:'s1',bg:'p1'}};
})();

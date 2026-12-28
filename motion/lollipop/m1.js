/* 롤리팝폰 모션 03 속 화면: 실제로 단추를 누른 것과 똑같이 움직인다 */
(function(){
const {T}=K,{scene,seg,op,A,setSong,cl}=LPMO;
const read=()=>{LP.S.msg.forEach(m=>m.rd=1);LP.S.log.forEach(l=>l.sn=1)},WALLS=seg('wl','배경 그림',LP.WALL.map((w,i)=>[i?String(i):'',w[0]]).concat([['p','내 사진']])),wall=()=>{const w=op('wl');if(w==='p')LP.S.set.wph='slwall';else LP.S.set.wall=+(w||0)};
const CAR=seg('car','통신사',LP.CAR.map((c,i)=>[i?String(i):'',c])),NAME=['text','지은이','이름','Jieun'],who=()=>{const c=LP.S.pb.find(c=>c.id==='c2');c.n=T('지은이');c.ph=K.O.img&&K.O.img.slface?'slface':'';return c};
/* 한글 한 줄을 천지인 단추 차례로 바꾸기. 단추에 없는 글자는 바로 넣는다 */
const CH='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ',JU='ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ',JO=['','ㄱ','ㄲ','ㄱㅅ','ㄴ','ㄴㅈ','ㄴㅎ','ㄷ','ㄹ','ㄹㄱ','ㄹㅁ','ㄹㅂ','ㄹㅅ','ㄹㅌ','ㄹㅍ','ㄹㅎ','ㅁ','ㅂ','ㅂㅅ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'],KC={4:'ㄱㅋㄲ',5:'ㄴㄹ',6:'ㄷㅌㄸ',7:'ㅂㅍㅃ',8:'ㅅㅎㅆ',9:'ㅈㅊㅉ',0:'ㅇㅁ'},VK=['12','121','122','1221','21','211','221','2211','23','2312','23121','231','223','32','3221','32211','321','322','3','31','1'];
const con=c=>{for(const k in KC){const i=KC[k].indexOf(c);if(i>=0)return k.repeat(i+1)}return''};
const keys=s=>{const o=[];let l='';const add=q=>{if(!q)return;if(l&&l===q[0]&&/[04-9]/.test(l))o.push('right');for(const c of q)o.push(c);l=q[q.length-1]};
  for(const h of s){const n=h.charCodeAt(0)-0xAC00;if(n>=0&&n<11172){add(con(CH[n/588|0]));add(VK[(n%588)/28|0]);for(const j of JO[n%28])add(con(j))}else if(CH.includes(h))add(con(h));else if(h===' '){o.push('#');l=''}else{o.push(()=>LP.top().e.put(h));l=''}}return o};
const type=(s,a,b)=>{const k=keys(s),d=Math.min(.16,(b-a)/Math.max(1,k.length));return k.map((q,i)=>[a+i*d,q,d*.7])};
LPMO.keys=keys;
/* ── 대기 화면 ── */
scene('idle','대기 화면',4,'펼친 롤리팝폰|시계와 배경 그림 움직임|아래에서 올라옴|함께 사라짐',()=>{read();wall();LP.S.set.car=+op('car',0);const n=+op('un',0);LP.S.msg.slice(0,n).forEach(m=>{m.b='in';m.rd=0})},[],{op:[WALLS,CAR,{k:'un',n:'새 문자 표시',type:'seg',v:'',l:[['','없음'],['1','1건'],['2','2건']]}],form:[['pic','slwall','배경 사진']],fn:'배경'});
/* ── 메뉴 ── */
scene('menu','메뉴 둘러보기',5.4,'펼친 롤리팝폰|메뉴 열기 → 방향키로 옮김 → 둘째 쪽|아래에서 올라옴|함께 사라짐',()=>{read();wall()},[[.9,'ok'],[1.6,'right'],[2,'right'],[2.4,'down'],[2.8,'left'],[3.2,'down'],[3.7,'down'],[4.2,'right'],[4.6,'down']],{op:[WALLS],parts:[.8,4.9]});
/* ── 전화 ── */
scene('ring','전화 받기',6.4,'펼친 롤리팝폰|전화 옴 → 통화 단추 → 통화 시간|아래에서 올라옴|함께 사라짐',()=>{read();wall();who()},()=>[[.8,()=>LP.go(A.call('c2','in'))],[3,'send'],[3.9,()=>{LP.top().say=T('여보세요?')}],[5.4,()=>{LP.top().say=''}]].concat(op('ed')==='x'?[[5.6,'end']]:[]),{op:[seg('ed','끝',[['','통화 이어짐'],['x','전화 끊기']])],form:[NAME,['text','여보세요?','말풍선','Hello?'],['pic','slface','전화 건 사람 사진']],fn:'전화',parts:[.8,5.9]});
scene('dial','번호 눌러 전화 걸기',6.6,'펼친 롤리팝폰|번호 하나씩 누름 → 통화 단추 → 연결 중|아래에서 올라옴|함께 사라짐',()=>{read();wall();const c=who();c.p=T('010-0000-1004')},()=>{const n=T('010-0000-1004').replace(/[^0-9*#]/g,'').slice(0,16)||'0',d=Math.min(.26,2.9/n.length);return[...n].map((k,i)=>[.8+i*d,k]).concat([[4.1,'send']])},{form:[NAME,['text','010-0000-1004','전화번호','010-0000-1004'],['pic','slface','받는 사람 사진']],fn:'전화',parts:[.8,6]});
/* ── 문자 ── */
scene('sms-in','문자 받고 읽기',5.6,'펼친 롤리팝폰|새 문자 알림 → 확인 → 문자 내용|아래에서 올라옴|함께 사라짐',()=>{read();wall();who()},()=>{const x=T('오늘 학교 끝나고 떡볶이 먹으러 갈래? ^^');return[[.9,()=>LP.recv('c2',x)],[2.5,'ok']]},{form:[NAME,['text','오늘 학교 끝나고 떡볶이 먹으러 갈래? ^^','받은 문자','Want to grab tteokbokki after school? ^^']],fn:'문자',parts:[.9,5]});
scene('sms-out','천지인으로 문자 쓰기',9.5,'펼친 롤리팝폰|천지인 단추로 한 글자씩 → 보내기 → 날아가는 편지|아래에서 올라옴|함께 사라짐',()=>{read();wall();who()},()=>[[.45,()=>LP.go(A.mw({to:'c2'}))]].concat(type(T('응! 정문에서 봐'),1,6),[[6.5,'send'],[8.35,()=>LP.top().tick&&LP.top().tick()]]),{form:[NAME,['text','응! 정문에서 봐','보낼 문자','See you!']],fn:'문자',parts:[1,8.8]});
/* ── 음악 ── */
scene('mp3','MP3 듣기',5,'펼친 롤리팝폰|사탕 판이 돌고 막대가 움직임|아래에서 올라옴|함께 사라짐',()=>{read();setSong({id:'x',n:T('언덕 위의 창문'),a:T('하루')});LP.mp.on=1;LP.S.pl.i=10;LP.st.push(A.mp3())},[],{form:[['text','언덕 위의 창문','노래 제목','Window on the Hill'],['text','하루','가수','Haru']],fn:'노래'});
/* ── 카메라 ── */
const shoot=()=>{const c=LP.top(),im=K.slot('slcam','찍을 사진'),q=document.createElement('canvas');if(!im)return LP.key('ok');q.width=480;q.height=640;K.quiet(()=>{const w=im.videoWidth||im.naturalWidth||im.width,h=im.videoHeight||im.naturalHeight||im.height,k=Math.max(480/w,640/h);q.getContext('2d').drawImage(im,(480-w*k)/2,(640-h*k)/2,w*k,h*k)});c.shot=q;c.fl=LP.t};
scene('camera','사진 찍기',5,'펼친 롤리팝폰|카메라 화면 → 찰칵 → 저장 물음|아래에서 올라옴|함께 사라짐',()=>{read();const c=A.cam();c.why='';c.live=1;const p=c.pic;c.pic=function(G,x,y,w,h){const im=K.slot('slcam','찍을 사진');if(!im)return p.call(this,G,x,y,w,h);G.save();G.beginPath();G.rect(x,y,w,h);G.clip();const iw=im.videoWidth||im.naturalWidth||im.width,ih=im.videoHeight||im.naturalHeight||im.height,k=Math.max(w/iw,h/ih)*(1+Math.sin(LP.t*.9)*.015+.02);G.drawImage(im,x+(w-iw*k)/2,y+(h-ih*k)/2,iw*k,ih*k);G.restore();LP.frame(this.fr,x,y,w,h,G)};LP.st.push(c);c.fr=+op('fr',0)},[[2.4,shoot],[2.4,()=>{}]],{op:[seg('fr','꾸미기 틀',[['','없음'],['1','하트'],['2','구름'],['3','필름']])],form:[['pic','slcam','찍을 사진']],fn:'사진',parts:[2,4]});
/* ── 알람 ── */
scene('alarm','알람 울리기',4.6,'펼친 롤리팝폰|알람 화면과 LED가 함께 깜빡임|아래에서 올라옴|함께 사라짐',()=>{read();wall()},()=>[[.8,()=>LP.go(A.ringing({n:T('기상!'),h:'07:10',s:4}))]].concat(op('ed')==='x'?[[3.4,'ok']]:[]),{op:[seg('ed','끝',[['','계속 울림'],['x','끄기']])],form:[['text','기상!','알람 이름','Wake up!']],fn:'알람',parts:[.8,4]});
/* ── 일정 ── */
scene('cal','달력 보기',4.8,'펼친 롤리팝폰|날짜 옮기기 → 그날 일정|아래에서 올라옴|함께 사라짐',()=>{read();LP.S.ev=[{id:'e0',n:T('지은이 생일 ♥'),d:'2009-03-28',h:'12:00',al:0}];LP.st.push(A.cal())},[[1.2,'right'],[1.6,'right'],[2,'right'],[2.8,'ok']],{form:[['text','지은이 생일 ♥','일정','Jieun birthday ♥']],fn:'일정',parts:[1.1,4.2]});
})();

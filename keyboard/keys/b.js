/* 65~125 글 선택 · 편집 메뉴 · 시스템 팝업 · 입력 관련 UI · 받아쓰기와 설정 */
(function(){
const {O,clamp,lerp,E,Lin,S,IO,L,T,G,clip,rr,cir,line,grad,txt,tw,wrap,ic,touch,press,shade,pic}=K,{mid,sw,list,panel,check}=FID,{ink,sub,plate,mic}=PH,{F,KH,Z,on,lay,strokes,comp,ty,rt,kb,fld,caret,blink,lay2,seln,drt,paper,bar,M,alr,phone,stat,hit,ft,tc,box,B,W,p2,globe}=KY,ly={ly:1},bg={bg:1},own={own:1},V=()=>!lay();
const Q=(a,b,o)=>Object.assign({parts:[a,b]},o);
/* ── 07 글 선택 ── */
const TX=()=>L('오늘 저녁 7시에 역 앞에서 만나자. 늦으면 먼저 들어가 있을게. 비가 오면 우산도 챙겨 줘.','Meet me at the station at 7 tonight. If I am late, go in first. Bring an umbrella in case it rains.');
const wd=(s,n)=>{const r=/\S+/g;let m,i=0,l=[0,s.length];while(m=r.exec(s)){l=[m.index,m.index+m[0].replace(/[.,!?]+$/,'').length];if(i++===n)break}return l};
const TB=[393,132],tl=(y,s)=>lay2(s||TX(),28,y||44,337,17.500,27),page=(y,h)=>{paper(y,h)};
const tx=(no,id,nm,d,sp,rl,fn)=>F(6,no,id,nm,TB,d,sp,rl,t=>{page(4,124);const q=tl(42);fn(t,q,q.s);drt(q)},bg);
const cur=(q,i,a)=>{const p=q.pos(i);caret(p[0]+.5,p[1]-17.500,22,a);return p};
/* 커서를 옮길 때 위에 뜨는 돋보기 */
const loupe=(q,x,y,k)=>{if(k<=.01)return;const cy=y-66;G({a:clamp(k*2,0,1),s:lerp(.4,1,k),x,y:y-14},()=>{const g=K.c();shade(14,5,'rgba(0,0,0,.22)',()=>rr(x-57,cy-40,114,80,40,O.dark?'#1c1c1e':W));clip(x-57,cy-40,114,80,40,()=>G({s:1.250,x,y:y-6,dy:cy-(y-6)},()=>{drt(q);caret(x,y-17.500,23,1)}));rr(x-56.500,cy-39.500,113,79,39.500,null,grad(x-57,cy-40,x+57,cy+40,['rgba(255,255,255,.9)','rgba(120,160,255,.55)','rgba(255,190,120,.5)','rgba(255,255,255,.9)']),1.500)})};
const dbl=(t,a,n,x,y)=>{for(let i=0;i<n;i++)touch(x,y,IO(t,a+i*.2-.09,a+i*.2+.050,.07))};
/* 커서·선택 2: 한 모션. 고른 동작에 따라 이어 그림 */
F(6,67,'keyboard-cursor-move','커서·선택 2',[393,210],3.400,'글, 커서, 돋보기|커서를 길게 누름 → 위에 돋보기가 뜸 → 끌면 커서가 따라감 → 놓으면 돋보기가 사라짐|커서가 있는 글|커서가 옮겨진 글',1,t=>{switch((K.O.opt||{})['jn_keyboard-cursor-move']){
case 'keyboard-select-all':{page(62,124);const q=tl(100),s=q.s,i=wd(s,2)[1],m=IO(t,.4,1.750,.32,.82),k=S(t,1.750,.3,.8);if(k>0)seln(q,0,s.length,clamp(k,0,1),k);drt(q);if(t<1.750)cur(q,i,1);const r=bar(q.pos(i)[0],24,[M.sel(),M.all(),M.paste()],m,{sel:1,ks:IO(t,1.500,1.800,.1)});touch(r.cs[1],r.y,IO(t,1.350,1.750,.15));break}
default:{page(78,128);const q=tl(118),s=q.s,a=q.pos(wd(s,1)[1])[0],b=q.pos(wd(s,3)[1])[0],x=lerp(a,b,E(t,1.100,1.100)),k=IO(t,.6,2.500,.3,.8);drt(q);caret(x+.5,118-17.500,22,k>.3?1:blink(t,2.500));loupe(q,x,118,k);touch(x,128,IO(t,.4,2.450,.15));}}},K.one('jn_keyboard-cursor-move',['keyboard-cursor-move','keyboard-select-all'],[bg,
 bg]));
K.acts('jn_keyboard-cursor-move',[['keyboard-cursor-move','커서 이동 (돋보기)'],['keyboard-select-all','전체 선택']],{'keyboard-cursor-move':{dur:3.4,parts:null,box:[393,210],spec:{"el":"글, 커서, 돋보기","steps":"커서를 길게 누름 → 위에 돋보기가 뜸 → 끌면 커서가 따라감 → 놓으면 돋보기가 사라짐","enter":"커서가 있는 글","hold":"","exit":"커서가 옮겨진 글"},rl:null,ond:null,poster:null,k:["bg:,x"]},
'keyboard-select-all':{dur:3.2,parts:null,box:[393,190],spec:{"el":"글, 편집 메뉴, 파란 선택 영역","steps":"커서를 누르면 메뉴가 뜸 → 전체 선택을 누름 → 모든 글이 선택됨","enter":"커서가 있는 글","hold":"","exit":"전체가 선택된 글"},rl:null,ond:null,poster:null,k:["bg:,x"]}});
const drag=(t,q,s,o)=>{const w=wd(s,1),e=wd(s,o.to),n=Math.round(lerp(w[1],e[1],E(t,.8,1.200))),h=IO(t,.55,2.300,.2),r=seln(q,w[0],n,1,1+.25*h);if(r)touch(r.b[0],r.b[1]+6,IO(t,.5,2.250,.15))};
/* 커서·선택 1: 한 모션. 고른 동작에 따라 이어 그림 */
tx(65,'keyboard-cursor','커서·선택 1',2.200,'글, 파란 커서|글을 누르면 그 자리에 커서가 나타남|커서가 없는 글|커서가 있는 글',2,(t,q,s)=>{switch((K.O.opt||{})['jn_keyboard-cursor']){
case 'keyboard-cursor-blink':{return cur(q,s.length,blink(t,0));break}
case 'keyboard-text-long-press':{const w=wd(s,3),p=q.pos((w[0]+w[1])/2|0),k=S(t,1,.3,.75);seln(q,w[0],w[1],clamp(k,0,1),k);touch(p[0],p[1]-6,IO(t,.4,1.500,.15));break}
case 'keyboard-word-selection':{const w=wd(s,3),p=q.pos((w[0]+w[1])/2|0),k=S(t,.9,.3,.7);seln(q,w[0],w[1],clamp(k,0,1),k);dbl(t,.65,2,p[0],p[1]-6);break}
case 'keyboard-sentence-selection':{const w=wd(s,3),p=q.pos((w[0]+w[1])/2|0),k=S(t,.9,.3,.7),b=t>1.100;seln(q,b?0:w[0],b?s.length:w[1],clamp(k,0,1),k);dbl(t,.65,3,p[0],p[1]-6);break}
case 'keyboard-selection-highlight':{const w=wd(s,3);seln(q,0,Math.round(w[1]*E(t,.4,1)),t>.4?1:0,0);break}
case 'keyboard-selection-handle':{return drag(t,q,s,{to:4});break}
case 'keyboard-text-selection':{const w=wd(s,2),b=Math.round(lerp(w[1],wd(s,8)[1],E(t,.7,1.100))),a=Math.round(lerp(w[0],0,E(t,2.500,.8))),r=seln(q,a,b,1,1);if(r){touch(r.b[0],r.b[1]+6,IO(t,.4,1.950,.15));touch(r.a[0],r.a[1],IO(t,2.250,3.400,.15))}break}
case 'keyboard-selection-clear':{const w=wd(s,3),k=1-Lin(t,.9,.12),i=wd(s,8)[1],p=q.pos(i);seln(q,w[0],w[1],k,1);if(t>.9)cur(q,i,blink(t,.9));touch(p[0],p[1]-6,IO(t,.55,.95,.15));break}
default:{const i=wd(s,2)[1],p=q.pos(i);if(t>.7)cur(q,i,blink(t,.7));touch(p[0],p[1]-6,IO(t,.4,.75,.15));}}},K.one('jn_keyboard-cursor',['keyboard-cursor','keyboard-cursor-blink','keyboard-text-long-press','keyboard-word-selection','keyboard-sentence-selection','keyboard-selection-highlight','keyboard-selection-handle','keyboard-text-selection','keyboard-selection-clear'],[null,
 null,
 null,
 null,
 null,
 null,
 null,
 null,
 null]));
K.acts('jn_keyboard-cursor',[['keyboard-cursor','텍스트 커서 표시'],['keyboard-cursor-blink','커서 깜빡임'],['keyboard-text-long-press','텍스트 길게 누르기'],['keyboard-word-selection','단어 선택'],['keyboard-sentence-selection','문장(단락) 선택'],['keyboard-selection-highlight','선택 영역의 파란색 강조'],['keyboard-selection-handle','선택 핸들 드래그'],['keyboard-text-selection','텍스트 범위 변경'],['keyboard-selection-clear','선택 영역 해제']],{'keyboard-cursor':{dur:2.2,parts:null,box:[393,132],spec:{"el":"글, 파란 커서","steps":"글을 누르면 그 자리에 커서가 나타남","enter":"커서가 없는 글","hold":"","exit":"커서가 있는 글"},rl:null,ond:null,poster:null,k:["bg:,x"]},
'keyboard-cursor-blink':{dur:3.18,parts:null,box:[393,132],spec:{"el":"글, 파란 커서","steps":"커서가 부드럽게 옅어졌다 진해지기를 반복","enter":"커서","hold":"","exit":"커서"},rl:null,ond:null,poster:null,k:["bg:,x"]},
'keyboard-text-long-press':{dur:2.6,parts:null,box:[393,132],spec:{"el":"글, 선택된 단어","steps":"글을 길게 누르고 있으면 그 자리의 단어가 선택됨","enter":"글","hold":"","exit":"단어가 선택된 글"},rl:null,ond:null,poster:null,k:["bg:,x"]},
'keyboard-word-selection':{dur:2.4,parts:null,box:[393,132],spec:{"el":"글, 파란 선택 영역","steps":"단어를 두 번 두드림 → 단어가 파랗게 선택되고 양쪽에 핸들이 생김","enter":"글","hold":"","exit":"단어가 선택된 글"},rl:null,ond:null,poster:null,k:["bg:,x"]},
'keyboard-sentence-selection':{dur:2.6,parts:null,box:[393,132],spec:{"el":"글, 파란 선택 영역","steps":"세 번 두드림 → 단락 전체가 선택됨","enter":"글","hold":"","exit":"단락이 선택된 글"},rl:null,ond:null,poster:null,k:["bg:,x"]},
'keyboard-selection-highlight':{dur:2.4,parts:null,box:[393,132],spec:{"el":"글, 파란 선택 영역","steps":"파란 영역이 왼쪽에서 오른쪽으로 부드럽게 채워짐","enter":"글","hold":"","exit":"파랗게 강조된 글"},rl:null,ond:null,poster:null,k:["bg:,x"]},
'keyboard-selection-handle':{dur:2.9,parts:null,box:[393,132],spec:{"el":"글, 선택 영역, 둥근 핸들","steps":"오른쪽 핸들을 잡고 끌면 선택 영역이 따라 늘어남","enter":"단어가 선택된 글","hold":"","exit":"넓게 선택된 글"},rl:null,ond:null,poster:null,k:["bg:,x"]},
'keyboard-text-selection':{dur:4.2,parts:null,box:[393,132],spec:{"el":"글, 선택 영역, 양쪽 핸들","steps":"오른쪽 핸들을 다음 줄까지 늘림 → 왼쪽 핸들을 당겨 앞부분도 넣음","enter":"단어가 선택된 글","hold":"","exit":"두 줄이 선택된 글"},rl:null,ond:null,poster:null,k:["bg:,x"]},
'keyboard-selection-clear':{dur:2,parts:null,box:[393,132],spec:{"el":"글, 선택 영역","steps":"다른 곳을 누름 → 파란 영역과 핸들이 사라지고 커서만 남음","enter":"단어가 선택된 글","hold":"","exit":"커서가 있는 글"},rl:null,ond:null,poster:null,k:["bg:,x"]}});
/* ── 08 편집 메뉴 ── */
const MB=[393,186],SEL=()=>[M.cut(),M.copy(),M.paste(),M.del()],pg=(s,fn,o)=>{o=o||{};page(62,120);const q=tl(100,s);fn(q,q.s);drt(q);return q},ms=(q,w)=>{const a=q.pos(w[0]+.01),b=q.pos(w[1]);return b[2]===a[2]?(a[0]+b[0])/2:196};
const mn=(no,id,nm,d,sp,rl,fn,o)=>F(7,no,id,nm,MB,d,sp,rl,fn,Object.assign({bg:1},o));
/* 메뉴에서 하나 누르기 */
const it=(no,id,nm,i,its,rl,more,st2)=>mn(no,id,nm,2.800,`글, 선택 영역, ${st2} 메뉴|메뉴에서 ${st2}를 누르면 항목에 둥근 배경이 생김|편집 메뉴|편집 메뉴`,rl,t=>{let w,q=pg(null,(q,s)=>{w=wd(s,2);seln(q,w[0],w[1],1,1)});const r=bar(ms(q,w),18,its(),1,{more,sel:i,ks:IO(t,1.100,1.700,.12)});touch(r.cs[i],r.y,IO(t,.8,1.650,.15))});
it(77,'keyboard-copy-menu','복사 메뉴',1,SEL,1,1,'복사하기');it(78,'keyboard-paste-menu','붙여넣기 메뉴',2,SEL,1,1,'붙여넣기');it(79,'keyboard-cut-menu','잘라내기 메뉴 (오려두기)',0,SEL,1,1,'오려두기');
it(80,'keyboard-select-all-menu','전체 선택 메뉴',1,()=>[M.sel(),M.all(),M.paste()],2,0,'전체 선택');it(81,'keyboard-translate-menu','번역 메뉴',1,()=>[M.find(),M.tr(),M.sh()],2,1,'번역');it(82,'keyboard-share-menu','공유 메뉴',2,()=>[M.find(),M.tr(),M.sh()],2,1,'공유');
F(7,83,'keyboard-menu-expand','메뉴 확장 (iOS 26은 세로로 펼쳐짐)',[393,390],3.400,'편집 메뉴, 화살표, 세로 메뉴|메뉴 끝의 화살표를 누름 → 알약 메뉴가 세로 목록으로 커지며 바뀜|알약 모양 메뉴|세로로 펼쳐진 메뉴',2,t=>{page(62,120);const q=tl(100),w=wd(q.s,2);seln(q,w[0],w[1],1,1);drt(q);const k=S(t,1.300,.42,.82),c=clamp(k,0,1),r=bar(196,18,SEL(),k>0?0:1,{more:1}),its=SEL().slice(0,3).concat([M.all(),M.find(),M.tr(),M.sh()]);if(k>0){const W2=lerp(r.w,240,k),H=lerp(43.500,its.length*46+16,k);plate(196.500-W2/2,18,W2,H,lerp(21.700,28,c),{op:1,fn:()=>G({a:clamp(c*2-.7,0,1)},()=>its.forEach((m,i)=>txt(m[0],196.500-W2/2+24,18+8+i*46+29,17,400,ink())))});if(c<.5)G({a:1-c*2},()=>bar(196,18,SEL(),1,{more:1}))}touch(r.more,r.y,IO(t,.9,1.350,.15))},bg);
/* 편집 메뉴: 한 모션. 고른 동작에 따라 이어 그림 */
mn(76,'keyboard-context-menu','편집 메뉴',3,'글, 선택 영역, 알약 모양 메뉴|단어를 두 번 두드려 선택 → 위에 메뉴가 커지며 나타남|글|편집 메뉴가 뜬 글',1,t=>{switch((K.O.opt||{})['jn_keyboard-context-menu']){
case 'keyboard-menu-edge':{const b=t>2;let w,q=pg(null,(q,s)=>{w=wd(s,0);if(b){const e=q.ls[0].s.trimEnd().length;const st=q.ls[0].s.trimEnd().lastIndexOf(' ')+1;w=[st,e]}seln(q,w[0],w[1],1,1)});const x=ms(q,w);bar(x,18,SEL().slice(0,3),b?S(t,2.150,.35,.78):IO(t,.3,1.800,.35,.8),{ax:x});break}
case 'keyboard-menu-dismiss':{let w,q=pg(null,(q,s)=>{w=wd(s,2);seln(q,w[0],w[1],1-Lin(t,.95,.12),1);if(t>.95){const i=s.length,p=q.pos(i);caret(p[0]+1,p[1]-17.500,22,blink(t,.95))}});bar(ms(q,w),18,SEL(),1-S(t,.95,.25,1),{more:1});touch(330,158,IO(t,.6,1,.15));break}
case 'keyboard-copy-done':{let w,q=pg(null,(q,s)=>{w=wd(s,2);seln(q,w[0],w[1],1,1)});const r=bar(ms(q,w),18,SEL(),1-S(t,1.150,.25,1),{more:1,sel:1,ks:IO(t,.95,1.300,.1)});touch(r.cs[1],r.y,IO(t,.65,1.100,.15));break}
case 'keyboard-paste-action':{const a=L('약속 장소: ','Address: '),b=L('서울역 1번 출구','Seoul Station, Exit 1'),d=t>1.350,s=d?a+b:a;const q=pg(s,(q)=>{const p=q.pos(s.length);caret(p[0]+1+(d?0:tw(' ',17.500)),p[1]-17.500,22,d?blink(t,1.350):1)});const x=q.pos(a.length)[0]+3,r=bar(x,18,[M.paste(),M.sel(),M.all()],1-S(t,1.350,.25,1),{ax:x,sel:0,ks:IO(t,1.100,1.500,.1)});touch(r.cs[0],r.y,IO(t,.8,1.300,.15));break}
case 'keyboard-cut-action':{const s=TX(),w=wd(s,2),d=t>1.300,s2=s.slice(0,w[0])+s.slice(w[1]).replace(/^\s/,'');const q0=tl(100,s);pg(d?s2:s,q=>{if(d){const p=q.pos(w[0]);caret(p[0]+1,p[1]-17.500,22,blink(t,1.300))}else seln(q,w[0],w[1],1,1)});const r=bar(ms(q0,w),18,SEL(),1-S(t,1.300,.25,1),{more:1,sel:0,ks:IO(t,1.050,1.450,.1)});touch(r.cs[0],r.y,IO(t,.75,1.250,.15));break}
default:{let w,q=pg(null,(q,s)=>{w=wd(s,2);const k=S(t,.7,.3,.7);seln(q,w[0],w[1],clamp(k,0,1),k)});const x=ms(q,w);bar(x,18,SEL(),S(t,.95,.35,.78),{more:1,ax:x});dbl(t,.45,2,x,94);}}},K.one('jn_keyboard-context-menu',['keyboard-context-menu','keyboard-menu-edge','keyboard-menu-dismiss','keyboard-copy-done','keyboard-paste-action','keyboard-cut-action'],[null,
 null,
 null,
 null,
 null,
 null]));
K.acts('jn_keyboard-context-menu',[['keyboard-context-menu','텍스트 선택 후 편집 메뉴 등장'],['keyboard-menu-edge','화면 가장자리에서 메뉴 위치 변경'],['keyboard-menu-dismiss','메뉴 바깥을 탭하여 닫기'],['keyboard-copy-done','복사 후 메뉴 사라짐'],['keyboard-paste-action','붙여넣기 실행'],['keyboard-cut-action','텍스트 잘라내기']],{'keyboard-context-menu':{dur:3,parts:null,box:[393,186],spec:{"el":"글, 선택 영역, 알약 모양 메뉴","steps":"단어를 두 번 두드려 선택 → 위에 메뉴가 커지며 나타남","enter":"글","hold":"","exit":"편집 메뉴가 뜬 글"},rl:null,ond:null,poster:null,k:["bg:,x"]},
'keyboard-menu-edge':{dur:4.2,parts:null,box:[393,186],spec:{"el":"선택 영역, 편집 메뉴","steps":"선택한 단어가 왼쪽 끝이나 오른쪽 끝에 있으면 메뉴가 화면 밖으로 나가지 않게 안쪽으로 붙음","enter":"왼쪽 끝 메뉴","hold":"","exit":"오른쪽 끝 메뉴"},rl:null,ond:null,poster:null,k:["bg:,x"]},
'keyboard-menu-dismiss':{dur:2.2,parts:null,box:[393,186],spec:{"el":"선택 영역, 편집 메뉴","steps":"빈 곳을 누름 → 메뉴가 작아지며 사라지고 선택도 풀림","enter":"편집 메뉴","hold":"","exit":"커서가 있는 글"},rl:null,ond:null,poster:null,k:["bg:,x"]},
'keyboard-copy-done':{dur:2.4,parts:null,box:[393,186],spec:{"el":"선택 영역, 편집 메뉴","steps":"복사하기를 누름 → 메뉴가 사라지고 선택 영역은 그대로 남음","enter":"편집 메뉴","hold":"","exit":"선택된 글"},rl:null,ond:null,poster:null,k:["bg:,x"]},
'keyboard-paste-action':{dur:3,parts:null,box:[393,186],spec:{"el":"커서, 편집 메뉴, 붙여진 글","steps":"붙여넣기를 누름 → 메뉴가 사라지고 복사한 글이 커서 자리에 들어감","enter":"커서와 메뉴","hold":"","exit":"글이 붙여진 모습"},rl:null,ond:null,poster:null,k:["bg:,x"]},
'keyboard-cut-action':{dur:2.8,parts:null,box:[393,186],spec:{"el":"선택 영역, 편집 메뉴","steps":"오려두기를 누름 → 선택한 글이 사라지고 뒤의 글이 당겨짐","enter":"선택된 글과 메뉴","hold":"","exit":"글이 잘려 나간 모습"},rl:null,ond:null,poster:null,k:["bg:,x"]}});
/* ── 09 시스템 팝업 ── */
const OK=()=>L('확인','OK'),CN=()=>L('취소','Cancel'),NA=()=>L('허용 안 함','Don’t Allow'),AL=()=>L('허용','Allow');
const al=(no,id,nm,h,c,rl,o)=>{o=o||{};F(8,no,id,nm,[330,h],3.600,`반투명 팝업, 제목, 설명, 버튼|살짝 큰 상태에서 줄어들며 나타남 → 유지 → 옅어지며 사라짐|아무것도 없음|아무것도 없음`,rl||2,t=>G({dx:-31.500},()=>{const a=c();alr(S(t,.1,.36,.92),12,a[0],a[1],a[2],Object.assign({a:1-E(t,3,.22)},o))}),Q(.8,2.900,own))};
/* 원하는 문구 팝업: 제목·설명·버튼 글자를 바꾸면 높이도 맞춰짐 */
const PWD=()=>{const n=+((O.opt||{}).bn||2),c=(O.opt||{}).bc||'p';return[T('제목을 적어요'),T('여기에 설명을 적어요.'),[[T('버튼 1'),n===1?c:''],[T('버튼 2'),c],[T('버튼 3'),'']].slice(0,n)]};
F(8,88,'system-popup-text','원하는 문구 팝업',[330,206],3.600,'반투명 팝업, 제목, 설명, 버튼 1~3개|살짝 큰 상태에서 줄어들며 나타남 → 유지 → 옅어지며 사라짐|아무것도 없음|아무것도 없음',2,t=>{const p=PWD(),k=S(t,.1,.36,.92),q=E(t,3.200,.25);G({dx:-31.500},()=>alr(k,12,p[0],p[1],p[2],{a:1-q,s:q>0?1-.03*q:null}))},{own:1,parts:[.7,3.100],opts:[{k:'bn',n:'버튼 수',type:'seg',v:'',l:[['1','1개'],['','2개'],['3','3개']]},{k:'bc',n:'마지막 버튼 색',type:'seg',v:'',l:[['','파랑'],['d','빨간 글자'],['n','회색']]}]});
Object.defineProperty(K.clips[K.clips.length-1],'box',{get:()=>{const p=PWD();return[330,alr(0,12,p[0],p[1],p[2]).h+24]}});
al(89,'system-alert','기본 확인 팝업',206,()=>[L('저장할 수 없음','Cannot Save'),L('저장 공간이 부족합니다. 설정에서 저장 공간을 관리할 수 있습니다.','There isn’t enough storage. You can manage storage in Settings.'),[[OK(),'']]]);
al(90,'system-confirmation','취소와 확인 버튼이 있는 팝업',206,()=>[L('변경 사항을 저장할까요?','Save Changes?'),L('저장하면 이전 내용은 새 내용으로 바뀝니다.','The previous version will be replaced.'),[[CN(),''],[OK(),'p']]]);
al(91,'system-alert-two-options','두 가지 선택지가 있는 팝업',206,()=>[L('사진을 어떻게 저장할까요?','How would you like to save?'),L('원본은 저장 공간을 더 많이 사용합니다.','Originals use more storage.'),[[L('원본','Original'),''],[L('작은 크기','Small'),'']]]);
al(92,'system-alert-three-options','세 가지 선택지가 있는 팝업',310,()=>[L('저장하지 않은 내용이 있습니다','You Have Unsaved Changes'),L('나가기 전에 저장할까요?','Save before leaving?'),[[L('저장','Save'),'p'],[L('저장 안 함','Don’t Save'),'d'],[CN(),'']]]);
al(93,'system-warning','경고 팝업',240,()=>[L('이 네트워크는 안전하지 않음','Unsecured Network'),L('이 네트워크에서는 주고받는 정보가 다른 사람에게 보일 수 있습니다. 계속할까요?','Information you send may be visible to others. Do you want to continue?'),[[CN(),''],[L('계속','Continue'),'d']]]);
al(94,'system-delete-confirmation','삭제 확인 팝업',206,()=>[L('메모를 삭제할까요?','Delete Note?'),L('삭제한 메모는 되돌릴 수 없습니다.','This action cannot be undone.'),[[CN(),''],[L('삭제','Delete'),'d']]]);
al(95,'system-permission','권한 요청 팝업',240,()=>[L('‘내 앱’에서 사용자의 연락처에 접근하려고 합니다','“My App” Would Like to Access Your Contacts'),L('친구를 찾는 데 사용합니다.','Used to find your friends.'),[[NA(),''],[AL(),'']]]);
al(96,'system-permission-camera','카메라 접근 권한',240,()=>[L('‘내 앱’에서 카메라에 접근하려고 합니다','“My App” Would Like to Access the Camera'),L('사진과 영상을 찍는 데 사용합니다.','Used to take photos and videos.'),[[NA(),''],[AL(),'']]]);
al(97,'system-permission-photos','사진 접근 권한',340,()=>[L('‘내 앱’에서 사용자의 사진 보관함에 접근하려고 합니다','“My App” Would Like to Access Your Photo Library'),L('프로필 사진을 고르는 데 사용합니다.','Used to choose a profile photo.'),[[L('접근 제한…','Limit Access…'),''],[L('전체 접근 허용','Allow Full Access'),''],[NA(),'']]]);
al(98,'system-permission-microphone','마이크 접근 권한',240,()=>[L('‘내 앱’에서 마이크에 접근하려고 합니다','“My App” Would Like to Access the Microphone'),L('음성을 녹음하는 데 사용합니다.','Used to record audio.'),[[NA(),''],[AL(),'']]]);
const map=(x,y,w,h)=>clip(x,y,w,h,20,()=>{rr(x,y,w,h,0,O.dark?'#2c3138':'#e9ece6');rr(x+w*.58,y+h*.45,w*.36,h*.5,14,O.dark?'#2f4a3a':'#c6e5bd');K.c().lineCap='round';[[[0,.32],[1,.2]],[[0,.78],[1,.62]],[[.22,0],[.34,1]],[[.62,0],[.55,1]]].forEach(r=>line(r.map(p=>[x+p[0]*w,y+p[1]*h]),O.dark?'#4a515b':W,9));cir(x+w*.46,y+h*.5,30,'rgba(10,132,255,.2)');shade(4,1,'rgba(0,0,0,.3)',()=>cir(x+w*.46,y+h*.5,9.500,W));cir(x+w*.46,y+h*.5,7,B);const s=L('정확한 위치: 켬','Precise: On'),n=tw(s,13,600)+40;rr(x+10,y+10,n,28,14,O.dark?'rgba(40,40,44,.9)':'rgba(255,255,255,.92)');p2('M20 4L4 11l7 2 2 7z',x+25,y+24,15,B);txt(s,x+37,y+28.700,13,600,B)});
al(99,'system-permission-location','위치 접근 권한',500,()=>[L('‘내 앱’에서 사용자의 위치를 사용하도록 허용하겠습니까?','Allow “My App” to Use Your Location?'),L('가까운 가게를 보여 주는 데 사용합니다.','Used to show nearby stores.'),[[L('한 번 허용','Allow Once'),''],[L('앱을 사용하는 동안 허용','Allow While Using App'),''],[NA(),'']]],2,{eh:146,ex:map});
al(100,'system-permission-notifications','알림 허용 요청',260,()=>[L('‘내 앱’에서 알림을 보내고자 합니다','“My App” Would Like to Send You Notifications'),L('경고, 사운드 및 아이콘 배지가 알림에 포함될 수 있습니다. 설정에서 이를 구성할 수 있습니다.','Notifications may include alerts, sounds, and icon badges. These can be configured in Settings.'),[[NA(),''],[AL(),'']]]);
const A0=()=>[L('메모를 삭제할까요?','Delete Note?'),L('삭제한 메모는 되돌릴 수 없습니다.','This action cannot be undone.'),[[CN(),''],[L('삭제','Delete'),'d']]],a0=(k,o)=>{const a=A0();return alr(k,12,a[0],a[1],a[2],o)},one=(no,id,nm,d,sp,fn,o)=>F(8,no,id,nm,[330,186],d,sp,2,t=>G({dx:-31.500},()=>fn(t)),o);
one(101,'system-alert-button','팝업 버튼 선택',2.400,'팝업, 눌린 버튼|버튼을 누르면 살짝 커지고 어두워짐 → 손을 떼면 팝업이 사라짐|팝업|아무것도 없음',t=>{const r=a0(1,{sel:1,ks:IO(t,.85,1.400,.18),a:1-E(t,1.450,.22)});touch(r.at(1)[0],r.at(1)[1],IO(t,.6,1.350,.15))},own);
one(102,'system-alert-appear','팝업 등장',1.600,'팝업|살짝 큰 상태에서 제 크기로 줄어들며 나타남|아무것도 없음|팝업',t=>a0(S(t,.2,.36,.92)));
one(103,'system-alert-dismiss','팝업 퇴장',1.200,'팝업|크기는 거의 그대로이고 옅어지며 사라짐|팝업|아무것도 없음',t=>{const k=E(t,.45,.25);a0(1,{a:1-k,s:1-.03*k})},own);
F(8,104,'system-alert-dimming','팝업 뒤쪽 화면이 어두워지는 효과',Z,3.400,'어두운 막, 팝업|팝업이 나타나는 동안 뒤 화면 전체가 어두워짐 → 팝업이 사라지며 다시 밝아짐|아무것도 없음|아무것도 없음',2,t=>{const d=E(t,.1,.25)*(1-E(t,2.700,.25));rr(0,0,393,852,55,`rgba(0,0,0,${.3*d})`);if((O.opt||{}).dm!=='x'){const a=A0();alr(S(t,.1,.36,.92),340,a[0],a[1],a[2],{a:1-E(t,2.700,.22)})}},Q(.8,2.600,{own:1,opts:[{k:'dm',n:'담을 것',type:'seg',v:'',l:[['','어두운 막 + 팝업'],['x','어두운 막만']]}]}));
/* ── 10 입력 UI ── */
const nz=(s,i,d)=>{const m=String(s).match(/\d+/g)||[];return m[i]!=null?+m[i]:d};
/* 돌아가는 목록 */
const wheel=(x,w,ls,p,y)=>{for(let i=Math.floor(p)-4;i<=p+4.500;i++){const s=ls(i);if(s==null)continue;const a=(i-p)*.33;if(Math.abs(a)>1.450)continue;const Y=y+Math.sin(a)*102;G({a:Math.pow(Math.cos(a),1.600)*(Math.abs(i-p)<.5?1:.5),sy:Math.cos(a),x,y:Y},()=>mid(s,x,Y+8,22.500,400,ink()))}};
/* 숫자 패드. ph 전화용 */
const LT=['','','ABC','DEF','GHI','JKL','MNO','PQRS','TUV','WXYZ'],np=(y,h,ph)=>{if(on('b')){const c=K.c();c.beginPath();c.roundRect(0,y,393,292,O.bare?[27,27,0,0]:[27,27,52,52]);c.fillStyle=O.key?(O.dark?'#2b2b2e':'#e1e2e7'):(O.dark?'rgba(43,43,46,.93)':'rgba(224,225,231,.94)');c.fill()}[1,2,3,4,5,6,7,8,9,ph?'+*#':'',0,'del'].forEach((n,i)=>{const x=6.600+(i%3)*126.700,Y=y+9+Math.floor(i/3)*54,w=126.400-6,q=(h||{})[n]||0;if(n==='')return;if(on('k')&&n!=='del'&&n!=='+*#')rr(x,Y,w,46,8.600,O.dark?'#6a6a6f':W);if(q>0&&on('e'))G({a:q},()=>rr(x,Y,w,46,8.600,O.dark?'#8e8e93':'#c3c5cc'));if(!on('k')&&!(q>0&&on('e')))return;if(n==='del')p2(KY.DLP,x+w/2,Y+23,25,ink(),1.700);else if(n==='+*#')mid('+ * #',x+w/2,Y+29,18,400,ink());else{const l=LT[n];mid(String(n),x+w/2,Y+(l?24:32),25,400,ink());if(l)mid(l,x+w/2,Y+39,10.500,600,ink())}})};
const pad=(no,id,nm,s,ph,fm,lb)=>F(9,no,id,nm,[393,360],4.200,'입력창, 숫자 패드|숫자를 차례로 누르면 키 색이 바뀌고 입력창에 숫자가 들어감|빈 입력창|숫자가 입력된 입력창',2,t=>{const ks=Array.from(String(s()).replace(/\D/g,'')),q=ty(t,.6,ks,rt(ks,3.500,2.600));if(V())fld(8,8,377,fm(ks.slice(0,q.n).join('')),{ph:lb(),car:q.done?blink(t,q.end):1});np(66,q.h,ph)},ly);
pad(107,'keyboard-number-pad','숫자 입력 패드',()=>T('25000'),0,s=>s.replace(/\B(?=(\d{3})+$)/g,','),()=>L('금액','Amount'));pad(108,'keyboard-phone-pad','전화번호 입력 패드',()=>T('01000000000'),1,s=>s.length>7?s.slice(0,3)+'-'+s.slice(3,7)+'-'+s.slice(7):s.length>3?s.slice(0,3)+'-'+s.slice(3):s,()=>L('전화번호','Phone'));
const PB=[393,64],PW=()=>T('pass1234'),dot=(n,l)=>'●'.repeat(Math.max(0,n-(l?1:0)))+(l||''),eye=(x,y,k)=>{const g=K.c(),c='#8b8b91';p2('M2 12c3-5 6.500-7 10-7s7 2 10 7c-3 5-6.500 7-10 7s-7-2-10-7zM12 8.700a3.300 3.300 0 100 6.600 3.300 3.300 0 000-6.600z',x,y,23,c,1.900);if(k<1)G({a:1-k},()=>line([[x-8,y-8],[x+8,y+8]],c,1.900))};
/* 검색창 */
const srch=(t,s,k,o)=>{o=o||{};const w=lerp(377,321,k);fld(8,10,w,s,{px:42,ph:L('검색','Search'),cur:o.cur,car:o.car,x:o.x,xp:o.xp});ic('search',29,32,18,'#8b8b91',2.300);if(k>0)G({a:clamp(k*1.500-.3,0,1),s:lerp(.5,1,k),x:363,y:32},()=>{shade(8,2,'rgba(0,0,0,.12)',()=>cir(363,32,22,O.dark?'#2c2c30':W));ic('x',363,32,17,ink(),2.300)})},SQ=()=>L('서울 날씨','Seoul weather');
F(9,115,'system-input-done','텍스트 입력 완료',[393,KH+68],3.200,'입력창, 자판, 파란 완료 키|완료 키를 누름 → 커서가 사라지고 키보드가 내려감|글이 입력된 입력창|입력이 끝난 입력창',2,t=>box(KH+68,()=>{const k=S(t,1.200,.46,1);if(V())fld(8,8,377,L('민지','Minji'),{car:t>1.150?0:1,cur:t>1.150?0:1});if(k<.995)G({dy:k*(KH+20)},()=>kb(66,{go:'check',hits:{ret:hit(t,1)}}));tc('ret','ko',66,IO(t,.7,1.100,.15))}),ly);
/* 입력창: 한 모션. 고른 동작에 따라 이어 그림 */
F(9,105,'system-date-picker','입력창',[350,376],4,'연도와 달, 요일, 날짜, 파란 선택 원|날짜를 누르면 파란 원이 그 날짜로 바뀜 → 화살표를 누르면 다음 달로 넘어감|이번 달|다음 달',2,t=>{switch((K.O.opt||{})['jn_system-date-picker']){
case 'system-time-picker':{const s=T('9:41'),h=nz(s,0,9),m=nz(s,1,41),a=S(t,.6,.7,1),b=S(t,1.900,.9,1);plate(10,10,330,216,34,{op:1,fn:()=>{rr(22,98,306,40,20,O.dark?'rgba(255,255,255,.12)':'rgba(120,120,128,.14)');wheel(82,60,i=>i<0||i>1?null:L(['오전','오후'],['AM','PM'])[i],a,118);wheel(178,60,i=>String(((i-1)%12+12)%12+1),h+2*a,118);wheel(268,60,i=>String((i%60+60)%60).padStart(2,'0'),m+9*b,118)}});touch(178,150-60*E(t,.5,.4),IO(t,.35,.95,.12));touch(268,160-80*E(t,1.800,.4),IO(t,1.650,2.250,.12));break}
case 'system-password-field':{const p=Array.from(PW()),q=ty(t,.5,p,rt(p,4,2)),u=t-(q.end-(p.length-q.n)/rt(p,4,2));fld(8,10,377,dot(q.n,q.n&&u<.7&&(q.n<p.length||u<.7)?p[q.n-1]:''),{ph:L('비밀번호','Password'),car:q.done?blink(t,q.end):1});break}
case 'system-password-toggle':{const v=t>1&&t<2.400,n=Array.from(PW()).length,k=IO(t,1,2.400,.2,1);fld(8,10,377,v?PW():dot(n),{cur:0});eye(355,32,clamp(k,0,1));touch(355,32,IO(t,.65,1.050,.15)+IO(t,2.050,2.450,.15));break}
case 'system-search-focus':{const k=S(t,.8,.4,.85);srch(t,'',k,{cur:t>.8?1:0,car:blink(t,.8)});touch(150,32,IO(t,.45,.85,.15));break}
case 'system-search-typing':{const ks=strokes(SQ()),q=ty(t,.5,ks,rt(ks,6,2.200));srch(t,q.s,1,{car:q.done?blink(t,q.end):1,x:clamp(S(t,.5,.3,.8),0,1.100)});break}
case 'system-search-delete':{const a=Array.from(SQ()),n=clamp(Math.floor((t-.5)*rt(a,6,1.800)),0,a.length);srch(t,a.slice(0,a.length-n).join(''),1,{car:1,x:n>=a.length?0:1});break}
case 'system-clear-button':{const d=t>1.100;fld(8,10,377,d?'':L('서울역 1번 출구','Seoul Station'),{ph:L('장소','Place'),x:d?1-Lin(t,1.100,.12):1,xp:press(t,.95),car:blink(t,1.100)});touch(363,32,IO(t,.7,1.150,.15));break}
case 'system-input-error':{const k=E(t,.7,.2);G({dx:FID.shake(t,.7,8)},()=>fld(8,10,377,T('name@mail'),{cur:0,bad:k}));G({a:E(t,.85,.25),dy:(1-E(t,.85,.25))*-5},()=>txt(L('이메일 주소를 다시 확인하십시오.','Check the email address.'),26,78,14.500,400,'#ff3b30'));break}
case 'system-input-focus':{const d=t>1.100;fld(8,10,377,L('민지','Minji'),{cur:d?0:1,car:blink(t,0)});fld(8,68,377,'',{ph:L('전화번호','Phone'),cur:d?1:0,car:blink(t,1.100)});touch(150,90,IO(t,.75,1.150,.15));break}
default:{const d0=T('2026. 12. 24'),y=nz(d0,0,2026),m=clamp(nz(d0,1,12),1,12)-1,d=nz(d0,2,24),ps=S(t,2.600,.45,1),sel=t<1.200?d:Math.max(1,d-6);plate(10,10,330,356,34,{op:1,fn:()=>{const D=new Date(y,m+(ps>.5?1:0),1),en=O.lang==='en';txt(en?D.toLocaleString('en',{month:'long',year:'numeric'}):D.getFullYear()+'년 '+(D.getMonth()+1)+'월',30,48,18,600,ink());const tw0=tw(en?D.toLocaleString('en',{month:'long',year:'numeric'}):D.getFullYear()+'년 '+(D.getMonth()+1)+'월',18,600);ic('chev',42+tw0,42,12,B,3.200);G({x:276,y:42,r:Math.PI},()=>ic('chev',276,42,17,B,2.700));ic('chev',314,42,17,B,2.700);L(['일','월','화','수','목','금','토'],['SUN','MON','TUE','WED','THU','FRI','SAT']).forEach((s,i)=>mid(s,38+i*45.700,82,13,600,O.dark?'#7c7c82':'#b0b0b6'));clip(12,92,326,272,0,()=>[0,1].forEach(j=>{const f=new Date(y,m+j,1).getDay(),n=new Date(y,m+j+1,0).getDate(),dx=(j-ps)*330;if(Math.abs(dx)>=329)return;G({dx},()=>{for(let i=1;i<=n;i++){const c=(f+i-1)%7,r=Math.floor((f+i-1)/7),X=38+c*45.700,Y=114+r*44;const on2=j===0&&i===sel;if(on2)G({s:t<1.200?1:lerp(.6,1,S(t,1.200,.3,.7)),x:X,y:Y},()=>cir(X,Y,20.500,B));mid(String(i),X,Y+7,20,on2?600:400,on2?W:ink())}})}))}});const f=new Date(y,m,1).getDay(),q=Math.max(1,d-6);touch(38+((f+q-1)%7)*45.700,114+Math.floor((f+q-1)/7)*44,IO(t,.85,1.250,.15));touch(314,42,IO(t,2.250,2.650,.15));}}},K.one('jn_system-date-picker',['system-date-picker','system-time-picker','system-password-field','system-password-toggle','system-search-focus','system-search-typing','system-search-delete','system-clear-button','system-input-error','system-input-focus'],[null,
 null,
 null,
 null,
 null,
 null,
 null,
 null,
 null,
 null]));
K.acts('jn_system-date-picker',[['system-date-picker','날짜 선택기'],['system-time-picker','시간 선택기'],['system-password-field','비밀번호 입력창'],['system-password-toggle','비밀번호 표시 및 숨기기'],['system-search-focus','검색창 활성화'],['system-search-typing','검색어 입력'],['system-search-delete','검색어 삭제'],['system-clear-button','입력창 전체 지우기 버튼'],['system-input-error','입력창 오류 표시'],['system-input-focus','입력창 포커스 변경']],{'system-date-picker':{dur:4,parts:null,box:[350,376],spec:{"el":"연도와 달, 요일, 날짜, 파란 선택 원","steps":"날짜를 누르면 파란 원이 그 날짜로 바뀜 → 화살표를 누르면 다음 달로 넘어감","enter":"이번 달","hold":"","exit":"다음 달"},rl:null,ond:null,poster:null,k:[]},
'system-time-picker':{dur:4,parts:null,box:[350,236],spec:{"el":"오전·오후, 시, 분이 돌아가는 목록, 가운데 선택 띠","steps":"시와 분이 차례로 돌아가다 부드럽게 멈춤","enter":"처음 시각","hold":"","exit":"바뀐 시각"},rl:null,ond:null,poster:null,k:[]},
'system-password-field':{dur:3.6,parts:null,box:[393,64],spec:{"el":"입력창, 검은 점","steps":"글자가 들어올 때마다 마지막 글자만 잠깐 보였다가 점으로 바뀜","enter":"빈 입력창","hold":"","exit":"점으로 가려진 비밀번호"},rl:null,ond:null,poster:null,k:[]},
'system-password-toggle':{dur:3.4,parts:null,box:[393,64],spec:{"el":"입력창, 눈 모양 버튼","steps":"눈 버튼을 누름 → 비밀번호가 글자로 보임 → 다시 누름 → 점으로 가려짐","enter":"가려진 비밀번호","hold":"","exit":"가려진 비밀번호"},rl:null,ond:null,poster:null,k:[]},
'system-search-focus':{dur:2.2,parts:null,box:[393,64],spec:{"el":"검색창, 닫기 버튼","steps":"검색창을 누름 → 폭이 줄고 오른쪽에 닫기 버튼이 나타나며 커서가 생김","enter":"검색창","hold":"","exit":"활성화된 검색창"},rl:null,ond:null,poster:null,k:[]},
'system-search-typing':{dur:3.4,parts:null,box:[393,64],spec:{"el":"검색창, 검색어, 지우기 버튼","steps":"글자가 입력되고 첫 글자부터 지우기 버튼이 나타남","enter":"빈 검색창","hold":"","exit":"검색어가 입력된 검색창"},rl:null,ond:null,poster:null,k:[]},
'system-search-delete':{dur:3,parts:null,box:[393,64],spec:{"el":"검색창, 검색어","steps":"지우기 키로 글자가 하나씩 지워짐","enter":"검색어가 있는 검색창","hold":"","exit":"빈 검색창"},rl:null,ond:null,poster:null,k:[]},
'system-clear-button':{dur:2.4,parts:null,box:[393,64],spec:{"el":"입력창, 동그란 × 버튼","steps":"×를 누름 → 글이 한 번에 지워지고 버튼도 사라짐","enter":"글이 있는 입력창","hold":"","exit":"빈 입력창"},rl:null,ond:null,poster:null,k:[]},
'system-input-error':{dur:3.2,parts:null,box:[393,96],spec:{"el":"입력창, 빨간 테두리, 안내 글","steps":"좌우로 짧게 흔들림 → 테두리가 빨개지고 아래에 안내가 나타남","enter":"입력창","hold":"","exit":"오류가 표시된 입력창"},rl:null,ond:null,poster:null,k:[]},
'system-input-focus':{dur:2.8,parts:null,box:[393,122],spec:{"el":"입력창 두 개, 커서","steps":"두 번째 입력창을 누름 → 커서가 첫 칸에서 둘째 칸으로 옮겨 감","enter":"첫 칸 선택","hold":"","exit":"둘째 칸 선택"},rl:null,ond:null,poster:null,k:[]}});
/* ── 11 받아쓰기·설정 ── 커서 아래 마이크 표시는 설명서 그림대로 */
const DB=[393,KH+92],DT=()=>L('오늘 저녁 7시에 만나자','See you tonight at seven'),dict=(t,s,k,o)=>{o=o||{};if(V()){const e=fld(8,8,377,s,{ph:o.ph?L('메시지','Message'):'',car:k>.5?1:blink(t,0)}),X=Math.min(e+1.500,355);if(k>.01)G({a:clamp(k*2,0,1),s:lerp(.4,1,k),x:X,y:46},()=>{G({a:.25+.15*Math.sin(t*5)},()=>rr(X-22,53,44,30,15,B));rr(X-17.500,56,35,24,12,B);mic(X,68,15.500,W)})}kb(90,Object.assign({mic:k},o.kb))},mt=(t,a)=>touch(349.600,90+294.500,IO(t,a-.35,a+.050,.15));
/* 지구본을 길게 누르면 나오는 메뉴 (설명서 그림과 같은 순서) */
const kbl=(x,y,m)=>{const c=ink();rr(x-16,y-10,32,20,4,null,c,1.800);const o=m*5;for(let j=0;j<2;j++)for(let i=0;i<5;i++)cir(x-7.500+i*3.800+o*.7,y-4+j*4.200,1,c);rr(x-6+o*.7,y+4,12,1.800,.9,c);if(m)line(m>0?[[x-12.500,y-3],[x-9.500,y],[x-12.500,y+3]]:[[x+12.500,y-3],[x+9.500,y],[x+12.500,y+3]],c,1.800)};
/* 설정 화면 */
const SBX=h=>[393,h],hd=(s,y)=>mid(s,196.500,y,17.500,600,ink()),bk=y=>{shade(8,2,'rgba(0,0,0,.08)',()=>cir(42,y-6,20,O.dark?'#2c2c2e':W));line([[45,y-13],[38,y-6],[45,y+1]],ink(),2.500)};
/* 받아쓰기·키보드 설정 1: 한 모션. 고른 동작에 따라 이어 그림 */
F(10,118,'dictation-start','받아쓰기·키보드 설정 1',DB,2.400,'입력창, 자판, 마이크 버튼, 커서 아래 마이크 표시|마이크를 누름 → 버튼에 어두운 원이 생기고 커서 아래에 마이크 표시가 나타남|자판|받아쓰는 중',1,t=>{switch((K.O.opt||{})['jn_dictation-start']){
case 'dictation-active':{return dict(t,'',1);break}
case 'dictation-stop':{dict(t,DT(),1-S(t,1,.3,1));mt(t,1);break}
case 'dictation-text':{const w=DT().split(' '),n=clamp(Math.floor((t-.5)/(2.600/w.length))+ (t>.5?1:0),0,w.length);dict(t,w.slice(0,n).join(' '),1);break}
case 'keyboard-settings-menu':{const k=S(t,1,.4,.82),y=90;kb(y,{});const its=[L('키보드 설정…','Keyboard Settings…'),L('한국어','Korean'),L('영어(미국)','English (US)'),L('이모지','Emoji'),L('키보드 피드백…','Keyboard Feedback…')];if(on('e')&&k>0)G({a:clamp(k*2,0,1),s:lerp(.3,1,k),x:42,y:y+262},()=>plate(5,y-65,228,326,30,{op:1,fn:()=>{its.forEach((s,i)=>{const Y=y-59+i*50;if(i===1)rr(14,Y+1,210,48,24,'rgba(120,120,128,.18)');txt(s,30,Y+31,17.500,400,ink())});const Y=y+221;rr(86,Y-19,66,38,19,'rgba(120,120,128,.18)');kbl(46,Y,-1);kbl(119,Y,0);kbl(192,Y,1)}}));touch(42.600,y+294.500,IO(t,.5,1.500,.2));break}
case 'keyboard-text-replacement':{const a=T('ㅈㄱㅈ'),b=T('지금 가는 중!'),ks=strokes(a),q=ty(t,.4,ks,rt(ks,4,.9)),c=2.200,d=t>=c,f=q.done&&!d,k=clamp(S(t,q.end+.1,.25,1),0,1);ft(t,d?b+' ':q.s,{l:'ko',hits:Object.assign(q.h,{space:hit(t,c)}),sug:f?['“'+a+'”',b,'']:['','',''],hl:1,hk:f?k:0},{sel:f?[0,a.length]:null,sa:k,car:d?blink(t,c):1});tc('space','ko',66,IO(t,c-.3,c+.1,.15));break}
default:{dict(t,'',S(t,1,.35,.78),{ph:1});mt(t,1);}}},K.one('jn_dictation-start',['dictation-start','dictation-active','dictation-stop','dictation-text','keyboard-settings-menu','keyboard-text-replacement'],[ly,
 ly,
 ly,
 ly,
 ly,
 ly]));
K.acts('jn_dictation-start',[['dictation-start','받아쓰기 시작'],['dictation-active','받아쓰기 중 표시'],['dictation-stop','받아쓰기 종료'],['dictation-text','받아쓰기 결과 텍스트 입력'],['keyboard-settings-menu','키보드 설정 메뉴'],['keyboard-text-replacement','텍스트 대치 메뉴']],{'dictation-start':{dur:2.4,parts:null,box:[393,428],spec:{"el":"입력창, 자판, 마이크 버튼, 커서 아래 마이크 표시","steps":"마이크를 누름 → 버튼에 어두운 원이 생기고 커서 아래에 마이크 표시가 나타남","enter":"자판","hold":"","exit":"받아쓰는 중"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]},
'dictation-active':{dur:3.6,parts:null,box:[393,428],spec:{"el":"커서 아래 마이크 표시, 켜진 마이크 버튼","steps":"마이크 표시 둘레가 숨 쉬듯 밝아졌다 어두워짐","enter":"받아쓰는 중","hold":"","exit":"받아쓰는 중"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]},
'dictation-stop':{dur:2.4,parts:null,box:[393,428],spec:{"el":"입력창, 마이크 버튼","steps":"마이크를 다시 누름 → 표시가 작아지며 사라지고 커서만 남음","enter":"받아쓰는 중","hold":"","exit":"받아쓴 글"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]},
'dictation-text':{dur:4,parts:null,box:[393,428],spec:{"el":"입력창, 받아쓴 글, 마이크 표시","steps":"말하는 대로 단어가 하나씩 들어오고 마이크 표시가 커서를 따라감","enter":"빈 입력창","hold":"","exit":"받아쓴 글"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]},
'keyboard-settings-menu':{dur:3.8,parts:null,box:[393,428],spec:{"el":"지구본 버튼, 키보드 메뉴, 한 손 입력 버튼 세 개","steps":"지구본을 길게 누름 → 메뉴가 버튼 쪽에서 커지며 나타남 → 손을 떼도 유지됨","enter":"자판","hold":"","exit":"키보드 메뉴"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]},
'keyboard-text-replacement':{dur:3.8,parts:null,box:[393,404],spec:{"el":"입력창, 파랗게 강조된 줄임말, 추천 칸","steps":"줄임말을 치면 글자가 파랗게 강조되고 추천 칸에 문구가 나옴 → 스페이스를 누름 → 문구로 바뀜","enter":"줄임말","hold":"","exit":"바뀐 문구"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]}});
const tg=(t,a,b)=>S(t,a,.4,.75);
/* 받아쓰기·키보드 설정 2: 한 모션. 고른 동작에 따라 이어 그림 */
F(10,124,'keyboard-haptic-setting','받아쓰기·키보드 설정 2',SBX(214),3,'키보드 피드백 화면, 사운드·햅틱 스위치|햅틱 스위치를 누름 → 손잡이가 넓어지며 오른쪽으로 밀리고 초록색이 됨|햅틱 꺼짐|햅틱 켜짐',1,t=>{switch((K.O.opt||{})['jn_keyboard-haptic-setting']){
case 'keyboard-autocomplete-setting':{panel(8,8,377,406,34);bk(56);hd(L('키보드','Keyboards'),56);const k=1-IO(t,1,2.600,.4,.8);list(24,88,345,[[L('자동 대문자','Auto-Capitalization'),{sw:1}],[L('자동 수정','Auto-Correction'),{sw:1}],[L('맞춤법 및 문법 검사','Check Spelling'),{sw:1}],[L('자동 완성 텍스트','Predictive Text'),{sw:k,pr:IO(t,.95,1.300,.2)+IO(t,2.550,2.900,.2)}],[L('인라인 자동 완성 보기','Show Predictions Inline'),{sw:k}],[L('받아쓰기 활성화','Enable Dictation'),{sw:1}]]);touch(330,270,IO(t,.65,1.100,.15)+IO(t,2.250,2.700,.15));break}
default:{panel(8,8,377,198,34);bk(56);hd(L('키보드 피드백','Keyboard Feedback'),56);const p=IO(t,1,1.350,.2);list(24,88,345,[[L('사운드','Sound'),{sw:1}],[L('햅틱','Haptic'),{sw:tg(t,1.050),pr:p}]]);touch(330,166,IO(t,.7,1.150,.15));}}},K.one('jn_keyboard-haptic-setting',['keyboard-haptic-setting','keyboard-autocomplete-setting'],[null,
 null]));
K.acts('jn_keyboard-haptic-setting',[['keyboard-haptic-setting','키보드 햅틱 설정'],['keyboard-autocomplete-setting','키보드 자동 완성 설정']],{'keyboard-haptic-setting':{dur:3,parts:null,box:[393,214],spec:{"el":"키보드 피드백 화면, 사운드·햅틱 스위치","steps":"햅틱 스위치를 누름 → 손잡이가 넓어지며 오른쪽으로 밀리고 초록색이 됨","enter":"햅틱 꺼짐","hold":"","exit":"햅틱 켜짐"},rl:null,ond:null,poster:null,k:[]},
'keyboard-autocomplete-setting':{dur:4,parts:null,box:[393,422],spec:{"el":"키보드 설정 화면, 스위치 목록","steps":"자동 완성 텍스트를 끔 → 다시 켬","enter":"모두 켜짐","hold":"","exit":"모두 켜짐"},rl:null,ond:null,poster:null,k:[]}});
/* 시스템 팝업(8번 폴더)은 popup/ 페이지에서만, 나머지는 keys/ 페이지에서만 보임 */
const pop=window.PART==='popup',keep=K.clips.filter(c=>(c.f===8)===pop);keep.forEach(c=>{if(pop)c.f=c.no>100?3:c.no>94?2:1;else if(c.f>8)c.f--});K.clips.splice(0,K.clips.length,...keep.sort((a,b)=>a.f-b.f||a.no-b.no));K.clips.forEach((c,i)=>c.no=i+1);if(pop)K.FOLD=['','01_Alerts','02_Permissions','03_Appear_Dismiss'];else K.FOLD.splice(8,1);
})();

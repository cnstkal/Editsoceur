/* 1~64 키보드 기본 · 한글 · 영어/숫자 · 키 입력 · 추천 · 이모지 */
(function(){
const {O,clamp,lerp,E,Lin,S,IO,L,T,G,clip,rr,cir,line,txt,tw,ic,touch,press,avatar}=K,{mid,sw}=FID,{ink,sub,plate}=PH,{F,KH,EH,Z,LY,on,lay,strokes,comp,keys,at,ty,rt,kb,emo,ex,ey,gr,emj,EM,fld,caret,blink,phone,stat,p2,B,W,KE}=KY,ly={ly:1},V=()=>!lay();
const X=[393,KH+14],Y0=14,XF=[393,KH+68],YF=66,XE=[393,EH+14],SC=516,Q=(a,b,o)=>Object.assign({parts:[a,b]},o);
const box=(h,fn)=>clip(-14,-14,421,h+14.500,0,fn),up=(k,h)=>(1-k)*(h||KH+20);
const HI=()=>T('안녕하세요'),EN=()=>T('Hello there');
/* 입력창 + 키보드. 키보드 레이어만 고르면 입력창은 빠짐 */
const ft=(t,s,o,fo)=>{if(V())fld(8,8,377,s,Object.assign({car:1,ph:L('메시지','Message')},fo));kb(YF,Object.assign({},o))};
const tp=(t,ks,a,r,len,o,fo)=>{const q=ty(t,a,ks,rt(ks,r,len));ft(t,q.s,Object.assign({hits:q.h,sh:q.sh},o,o&&o.fsug?{sug:o.fsug(q.s,q)}:0),Object.assign({car:q.done?blink(t,q.end):1},fo));return q};
const sg=(s,a,b)=>s?['“'+s+'”',a||'',b||'']:['','',''];
/* ── 01 기본 ── */
F(1,2,'keyboard-dismiss','키보드 퇴장',X,1.300,'키보드 전체|아래로 내려가 화면 밖으로 사라짐|키보드|아무것도 없음',2,t=>box(X[1],()=>{const k=S(t,.35,.46,1);if(k<.995)G({dy:up(1-k)},()=>kb(Y0,{}))}),{ly:1,own:1});
/* 키보드 등장·전환 1: 한 모션. 고른 동작에 따라 이어 그림 */
F(1,1,'keyboard-appear','키보드 등장·전환 1',X,1.600,'키보드 전체|화면 아래에서 부드럽게 올라와 멈춤|아무것도 없음|키보드',2,t=>{switch((K.O.opt||{})['jn_keyboard-appear']){
case 'keyboard-slide-up':{return box(XF[1],()=>{const k=S(t,.3,.5,1);if(V())G({dy:(1-k)*(KH-22)},()=>fld(8,8,377,'',{ph:L('메시지','Message'),cur:k>.5?1:0}));G({dy:up(k,KH-14)},()=>kb(YF,{}))});break}
case 'keyboard-slide-down':{return box(XF[1],()=>{const k=1-S(t,.4,.46,1);if(V())G({dy:(1-k)*(KH-22)},()=>fld(8,8,377,'',{ph:L('메시지','Message'),cur:k>.5?1:0}));G({dy:up(k,KH-14)},()=>kb(YF,{}))});break}
case 'keyboard-hold':{return kb(Y0,{});break}
default:{return box(X[1],()=>G({dy:up(S(t,.15,.5,1))},()=>kb(Y0,{})));}}},K.one('jn_keyboard-appear',['keyboard-appear','keyboard-slide-up','keyboard-slide-down','keyboard-hold'],[ly,
 ly,
 ly,
 ly]));
K.acts('jn_keyboard-appear',[['keyboard-appear','키보드 등장'],['keyboard-slide-up','키보드가 위로 올라옴 (입력창과 함께)'],['keyboard-slide-down','키보드가 아래로 내려감 (입력창과 함께)'],['keyboard-hold','키보드 표시 상태 유지']],{'keyboard-appear':{dur:1.6,parts:null,box:[393,350],spec:{"el":"키보드 전체","steps":"화면 아래에서 부드럽게 올라와 멈춤","enter":"아무것도 없음","hold":"","exit":"키보드"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]},
'keyboard-slide-up':{dur:1.8,parts:null,box:[393,404],spec:{"el":"입력창, 키보드","steps":"입력창이 키보드 위에 붙은 채 함께 올라옴","enter":"아래에 있는 입력창","hold":"","exit":"입력창과 키보드"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]},
'keyboard-slide-down':{dur:1.7,parts:null,box:[393,404],spec:{"el":"입력창, 키보드","steps":"키보드가 내려가고 입력창도 따라 내려와 아래에 남음","enter":"입력창과 키보드","hold":"","exit":"아래에 있는 입력창"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]},
'keyboard-hold':{dur:3,parts:null,box:[393,350],spec:{"el":"키보드 전체","steps":"움직이지 않고 그대로 있음","enter":"키보드","hold":"","exit":"키보드"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]}});
/* 휴대폰 안의 예시 화면 */
const form=(t,o)=>phone(()=>{stat();const c=O.dark?'#1c1c1e':W;G({dy:-(o.sc||0)},()=>{txt(L('새로운 연락처','New Contact'),22,118,30,700,ink());o.rows.forEach((r,i)=>fld(16,(o.y0||146)+i*58,361,r[0],{ph:r[1],car:o.foc===i?blink(t,o.ft||0):0,cur:o.foc===i?1:0,r:16,h:48}))});G({dy:up(o.k==null?1:o.k)},()=>kb(SC,o.kb||{}))});
const RWS=()=>[[N1(),L('이름','Name')],['',L('전화번호','Phone')],['',L('이메일','Email')]],N1=()=>L('민지','Minji');
const chat=(t,o)=>phone(()=>{const m=[[0,L('오늘 저녁에 볼래?','Dinner tonight?')],[1,L('좋아! 어디서?','Sure! Where?')],[0,L('역 앞 식당 어때?','The place by the station?')],[1,L('거기 맛있지','Love that place')],[0,L('7시에 예약할게','I’ll book for 7')],[1,L('고마워!','Thank you!')],[0,L('이따 보자','See you then')],[1,L('응 이따 봐','See you!')]];clip(0,0,393,o.b,0,()=>m.forEach((q,i)=>{const w=tw(q[1],17)+30,y=o.b-62-(m.length-i)*50+(o.sc||0);rr(q[0]?377-w:16,y,w,40,20,q[0]?B:O.dark?'#26262a':W);txt(q[1],(q[0]?377-w:16)+15,y+26,17,400,q[0]?W:ink())}));stat();fld(12,o.b-52,369,'',{ph:L('메시지','Message'),car:o.k>.5?blink(t,0):0});G({dy:up(o.k)},()=>kb(SC,{}))});
/* 키보드 등장·전환 3: 한 모션. 고른 동작에 따라 이어 그림 */
F(1,6,'keyboard-field-focus','키보드 등장·전환 3',Z,2.600,'화면, 입력창 세 개, 키보드|첫 입력창을 누름 → 커서가 나타나고 키보드가 올라옴|키보드가 없는 화면|키보드가 올라온 화면',2,t=>{switch((K.O.opt||{})['jn_keyboard-field-focus']){
case 'keyboard-field-switch':{form(t,{rows:RWS(),foc:t>1.050?1:0,ft:t>1.050?1.050:0});touch(150,228,IO(t,.7,1.100,.15));break}
case 'keyboard-scroll':{const g=E(t,.6,.8),k=g*110+60*S(t,1.350,.6,1);chat(t,{b:SC,k:1,sc:K.roll(t,k,110,170)});touch(210,250+g*110,IO(t,.4,1.450,.15));break}
case 'keyboard-field-adjust':{const k=S(t,.9,.5,1);chat(t,{b:lerp(824,SC,k),k});touch(150,798,IO(t,.5,.9,.15));break}
case 'keyboard-screen-change':{return phone(()=>{const k=S(t,.8,.55,1);G({dx:-k*393},()=>{G({dx:k*270},()=>form(t,{rows:RWS(),foc:0,k:0}));G({},()=>kb(SC,{}))});if(k>0)G(K.go(k,393),()=>{rr(0,-2,397,856,0,O.dark?'#101012':W);stat();line([[28,78],[20,86],[28,94]],B,2.800);avatar(0,196.500,190,48,Array.from(N1())[0]||'');mid(N1(),196.500,276,28,700,ink());mid(L('연락처를 저장했습니다','Contact saved'),196.500,304,16,400,sub())})});break}
default:{form(t,{rows:[['',L('이름','Name')]].concat(RWS().slice(1)),foc:t>.85?0:-1,ft:.85,k:S(t,.9,.5,1)});touch(150,170,IO(t,.5,.9,.15));}}},K.one('jn_keyboard-field-focus',['keyboard-field-focus','keyboard-field-switch','keyboard-scroll','keyboard-field-adjust','keyboard-screen-change'],[null,
 null,
 null,
 null,
 null]));
K.acts('jn_keyboard-field-focus',[['keyboard-field-focus','입력창을 누르면 키보드 등장'],['keyboard-field-switch','다른 입력창으로 전환'],['keyboard-scroll','키보드가 열린 상태에서 화면 스크롤'],['keyboard-field-adjust','키보드에 맞춰 입력창 위치가 올라감'],['keyboard-screen-change','키보드가 열린 상태에서 다른 화면으로 이동']],{'keyboard-field-focus':{dur:2.6,parts:null,box:[393,852],spec:{"el":"화면, 입력창 세 개, 키보드","steps":"첫 입력창을 누름 → 커서가 나타나고 키보드가 올라옴","enter":"키보드가 없는 화면","hold":"","exit":"키보드가 올라온 화면"},rl:null,ond:null,poster:null,k:[]},
'keyboard-field-switch':{dur:2.6,parts:null,box:[393,852],spec:{"el":"화면, 입력창 세 개, 키보드","steps":"두 번째 입력창을 누름 → 키보드는 그대로 있고 커서만 옮겨 감","enter":"첫 입력창이 선택됨","hold":"","exit":"두 번째 입력창이 선택됨"},rl:null,ond:null,poster:null,k:[]},
'keyboard-scroll':{dur:3,parts:null,box:[393,852],spec:{"el":"대화 화면, 입력창, 키보드","steps":"손가락으로 대화를 아래로 끌면 이전 대화가 내려옴 → 놓으면 조금 더 가다 멈춤. 키보드는 그대로","enter":"키보드가 열린 대화","hold":"","exit":"이전 대화가 보이는 화면"},rl:null,ond:null,poster:null,k:[]},
'keyboard-field-adjust':{dur:2.4,parts:null,box:[393,852],spec:{"el":"대화 화면, 입력창, 키보드","steps":"아래 입력창을 누름 → 키보드가 올라오며 입력창과 대화가 같이 밀려 올라감","enter":"키보드가 없는 대화","hold":"","exit":"키보드 위에 붙은 입력창"},rl:null,ond:null,poster:null,k:[]},
'keyboard-screen-change':{dur:2.6,parts:null,box:[393,852],spec:{"el":"첫 화면, 다음 화면, 키보드","steps":"다음 화면이 오른쪽에서 밀려 들어오고 키보드는 이전 화면과 함께 왼쪽으로 나감","enter":"키보드가 열린 화면","hold":"","exit":"키보드가 없는 다음 화면"},rl:null,ond:null,poster:null,k:[]}});
/* ── 02 한글 ── */
const ko={l:'ko'};
/* 원하는 문구 입력: 한글·영어·숫자·기호·이모지에 맞춰 자판이 저절로 바뀌고, 문구 길이에 맞춰 영상 길이도 정해짐 */
const NUM=c=>at('num',c)?'num':at('sym',c)?'sym':null;
const plan=(s,r)=>{const ev=[],d=1/r;let l=null,let0=/[ㄱ-ㅣ가-힣]/.test(s)||!/[a-z]/i.test(s)?'ko':'en',tt=.6;const first=let0,push=(o,w)=>{ev.push(Object.assign({t:tt,l,sh:0},o));tt+=w};l=let0;const go=n=>{if(l===n)return;if(l==='emo'){push({k:'back'},.3);l=let0;if(l===n)return}if(n==='emo'){if(l==='num'||l==='sym'){push({k:'mode'},.22);l=let0}push({k:'emoji'},.34);l='emo';return}
  if(n==='num'||n==='sym'){if(l==='ko'||l==='en'){push({k:'mode'},.24);l='num'}if(l!==n){push({k:'alt'},.24);l=n}return}
  if(l==='num'||l==='sym'){push({k:'mode'},.24);l=let0}if(l!==n){push({k:'globe'},.3);l=let0=n}};
  gr(s).forEach(g=>{if(g===' '){if(l==='emo')go(let0);push({k:'space',c:' '},d);if(l==='num'||l==='sym')l=let0;return}
    const ks=strokes(g),c0=ks[0],ko0=/[ㄱ-ㅣ]/.test(c0),en0=/[A-Za-z]/.test(c0),nn=ko0||en0?null:g.length===1&&NUM(g);
    if(ko0||en0){go(ko0?'ko':'en');ks.forEach(c=>{const up=/[A-Z]/.test(c)||'ㅃㅉㄸㄲㅆㅒㅖ'.includes(c);if(up)push({k:'shift'},Math.min(.16,d));push({k:c,c,sh:up?1:0},d)})}
    else if(nn){go(nn);push({k:g,c:g},d)}
    else{go('emo');let pg=0,i=-1;EM.some((e,j)=>{if(!j)return false;const q=gr(e).indexOf(g);if(q>=0){pg=j;i=q}return q>=0});push({k:'pick',c:g,pg,i},Math.max(d,.34))}});
  return{ev,first,end:tt}};
const WF=()=>T('오늘 저녁에 시간 돼?'),RT=()=>{const v=+(O.opt||{}).kr;return v>0?v:6};let PK='',PV=null;const PL=()=>{const s=WF(),k=s+'|'+RT();if(k!==PK){PK=k;PV=plan(s,RT())}return PV},tall=()=>PL().ev.some(e=>e.l==='emo'),nof=()=>(O.opt||{}).fd==='x';
F(2,11,'keyboard-type-text','원하는 문구 입력',XF,6,'입력창, 자판, 커진 글자 미리보기, Shift, 이모지|적어 둔 문구가 한 글자씩 입력됨 → 한글·영어·숫자·이모지에 맞춰 자판이 저절로 바뀜 → 다 치면 커서가 깜빡임|빈 입력창|문구가 입력된 입력창',2,t=>{const p=PL(),H=nof()?14:66,top=tall()?EH-KH:0,h={};let n=-1,l=p.first,sh=0,gb=0,le=0,pk=null;
  p.ev.forEach((e,i)=>{if(t>=e.t){n=i;l=e.l;if(e.k==='globe'&&t>e.t+.1)l=l==='ko'?'en':'ko';if(e.k==='mode'&&t>e.t+.1)l=l==='num'||l==='sym'?(p.ev[i+1]?p.ev[i+1].l==='emo'||p.ev[i+1].l==='num'?p.first:p.ev[i+1].k==='globe'||p.ev[i+1].k==='emoji'||p.ev[i+1].c?p.ev[i+1].l:p.first:p.first):'num';if(e.k==='alt'&&t>e.t+.1)l=l==='num'?'sym':'num';if(e.k==='space'&&t>e.t+.1&&p.ev[i+1])l=p.ev[i+1].l}
    const nx=p.ev[i+1]?p.ev[i+1].t-e.t:.3,on1=Math.min(.11,nx*.7),u=t-e.t,v=u<-.02||u>.24?0:u<on1?1:1-clamp((u-on1)/.07,0,1);if(v>0){if(e.k==='globe')gb=v;else if(e.k==='pick')pk=[e,v];else h[e.k]=Math.max(h[e.k]||0,v)}
    if(e.sh&&t>=e.t-.18&&t<Math.min(e.t+.13,p.ev[i+1]?p.ev[i+1].t:9e9))sh=1;
    if(e.k==='emoji')le+=S(t,e.t+.08,.32,1);if(e.k==='back')le-=S(t,e.t+.06,.32,1)});
  const a=p.ev.slice(0,n+1).filter(e=>e.c).map(e=>e.c),done=n===p.ev.length-1,cur=p.ev[n],s=done?WF():comp(a);let em=clamp(le,0,1),pg=0;if(em>0){const q=p.ev.filter(e=>e.k==='pick'&&e.t<=t+.32).pop(),r=p.ev.find(e=>e.k==='pick');pg=(q||r).pg}
  const y=H+top;G({dy:(1-em)*0-em*top},()=>{if(V()&&!nof())fld(8,y-58,377,s,{car:done?blink(t,p.end-.1):1,ph:L('메시지','Message')})});
  const lk=l==='emo'?(cur&&cur.k==='back'?'ko':p.first):l;G({dy:-em*top},()=>{if(em<1)G({a:1-em},()=>{kb(y,{l:lk,hits:h,sh});if(gb>0&&on('e'))G({a:gb},()=>cir(42.600,y+294.500,21,'rgba(120,120,128,.28)'))});if(em>0)G({a:em},()=>{const hi=pk&&pk[0].i>=0?[Math.floor(pk[0].i/4),pk[0].i%4]:null;emo(y,{c:pg,hit:hi,hk:hi?pk[1]:0})})})},ly);
{const c=K.clips[K.clips.length-1];c.opts=[{k:'fd',n:'입력창',type:'seg',v:'',l:[['','보이기'],['x','숨기기 (자판만)']]},{k:'kr',n:'1초에 누르는 키',type:'range',v:6,min:1,max:15,unit:'개'}].concat(LY);Object.defineProperty(c,'dur',{get:()=>PL().end+1.200});Object.defineProperty(c,'box',{get:()=>[393,KH+(nof()?14:68)+(tall()?EH-KH:0)]})}
/* 추천을 골라 넣기 */
const pick=(t,a,s0,s1,sug,i,o,fo)=>{const d=t>=a,h=IO(t,a-.12,a+.2,.1);ft(t,d?s1+' ':s0,Object.assign({sug:d?['','','']:sug,sk:1,hl:i,hk:clamp(h,0,1)},o),Object.assign({car:blink(t,a)},fo));touch([65.500,196,327][i],YF+26,IO(t,a-.35,a+.050,.15))};
/* 자동 수정: 띄어쓰기를 누르면 바뀌고 잠깐 밑줄 */
const fix=(t,a,s0,s1,o,al)=>{const d=t>=a,k=S(t,a,.35,.9),h=t>=a&&t<a+.13?1:t>=a+.13?1-clamp((t-a-.13)/.08,0,1):0;ft(t,d?s1+' ':s0,Object.assign({hits:{space:h},sug:d?['','','']:['“'+s0+'”',s1,''],hl:1,hk:d?1-Lin(t,a,.15):1},o),{ul:d?[0,Array.from(s1).length]:null,ua:d?clamp(k,0,1)*(1-E(t,a+(al||1.500),.4)):0,car:blink(t,a)});touch(196,YF+214+21,IO(t,a-.3,a+.1,.15))};
const hit=(t,a,d)=>{const u=t-a;return u<0?0:u<(d||.13)?1:1-clamp((u-(d||.13))/.08,0,1)},tc=(k,l,y,on2)=>{const q=at(l,k);if(q)touch(q.x+q.w/2,y+q.y+KE/2,on2)};
/* 일반 자판 ↔ 이모지: 높이가 바뀌며 서로 겹쳐 바뀜 */
const sw2=(k,y,A,b)=>{const q=clamp(k,0,1),d=EH-KH;G({dy:(1-q)*d},()=>{if(q<1)G({a:1-q},()=>kb(y,A));if(q>0)G({a:q},()=>emo(y,b||{}))})};
/* 키보드 등장·전환 4: 한 모션. 고른 동작에 따라 이어 그림 */
F(2,32,'keyboard-emoji-switch','키보드 등장·전환 4',XE,2.200,'한글 자판, 이모지 키보드|이모지 키를 누름 → 자판이 이모지 키보드로 바뀌며 조금 높아짐|한글 자판|이모지 키보드',2,t=>{switch((K.O.opt||{})['jn_keyboard-emoji-switch']){
case 'keyboard-language-switch':{kb(Y0,{l:t>1&&t<2.500?'en':'ko'});if(on('e'))G({a:Math.max(hit(t,.9),hit(t,2.400))},()=>cir(42.600,Y0+294.500,21,'rgba(120,120,128,.28)'));touch(42.600,Y0+294.500,IO(t,.6,1,.15)+IO(t,2.100,2.500,.15));break}
case 'keyboard-layout-change':{return box(XE[1],()=>{const i=Math.min(4,Math.floor(t/1.400));sw2(i>3?S(t,5.600,.32,1):0,Y0,{l:['ko','en','num','sym','sym'][i]})});break}
default:{return box(XE[1],()=>{sw2(S(t,.9,.32,1),Y0,{hits:{emoji:hit(t,.8)}});tc('emoji','ko',Y0+54,IO(t,.5,.95,.15))});}}},K.one('jn_keyboard-emoji-switch',['keyboard-emoji-switch','keyboard-language-switch','keyboard-layout-change'],[ly,
 ly,
 ly]));
K.acts('jn_keyboard-emoji-switch',[['keyboard-emoji-switch','이모지 키보드로 전환'],['keyboard-language-switch','언어 전환 버튼'],['keyboard-layout-change','키보드 전환 시 레이아웃 변화']],{'keyboard-emoji-switch':{dur:2.2,parts:null,box:[393,404],spec:{"el":"한글 자판, 이모지 키보드","steps":"이모지 키를 누름 → 자판이 이모지 키보드로 바뀌며 조금 높아짐","enter":"한글 자판","hold":"","exit":"이모지 키보드"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]},
'keyboard-language-switch':{dur:3.6,parts:null,box:[393,350],spec:{"el":"지구본 버튼, 한글 자판, 영문 자판","steps":"왼쪽 아래 지구본을 누름 → 영문 자판으로 바뀜 → 다시 누름 → 한글 자판","enter":"한글 자판","hold":"","exit":"한글 자판"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]},
'keyboard-layout-change':{dur:7,parts:null,box:[393,404],spec:{"el":"한글·영문·숫자·특수문자·이모지 자판","steps":"다섯 자판이 차례로 바뀜","enter":"한글 자판","hold":"","exit":"이모지 키보드"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]}});
/* ── 04 키 입력 ── */
const ltr=()=>O.lang==='en'?T('g'):T('ㅎ'),k1=()=>{const c=strokes(ltr())[0]||' ';return at(O.lang==='en'?'en':'ko',c)?c:O.lang==='en'?'g':'ㅎ'},lg=()=>O.lang==='en'?'en':'ko';
/* 키 하나만 크게 */
const KB1=[110,130],solo=(k,o)=>{const q={k:k1(),x:38.750,w:32.500,y:0,ch:1};o=o||{};if(on('k')||lay()==='b')G({},()=>{shade2(()=>rr(q.x,74,q.w,KE,8.600,O.dark?'#6a6a6f':W));mid(q.k,q.x+q.w/2,74+KE/2+8,/[a-z]/.test(q.k)?25.500:22.500,400,ink())});if(on('e')&&k>0){G({s:o.s,x:55,y:74+KE},()=>KY.balloon(q,74,k))}},shade2=f=>K.shade(4,1,'rgba(0,0,0,.18)',f);
/* 길게 누르면 나오는 관련 글자 (설명서 그림: e 키) */
const VR=()=>gr(T('ëéeèêěẽēėę')).slice(0,10);
const kp=(no,id,nm,k,st2,fn)=>F(3,no,id,nm,X,2.200,'자판, '+st2,2,t=>{const h=hit(t,.8,.25);kb(Y0,Object.assign({hits:{[k]:h}},fn&&fn(t)));tc(k,lg(),Y0,IO(t,.55,1.100,.15))},ly);
kp(42,'keyboard-space','스페이스바 입력','space','스페이스바|스페이스바가 눌리며 색이 어두워졌다 돌아옴|자판|자판');kp(43,'keyboard-return','Return 버튼 입력','ret','줄바꿈 키|줄바꿈 키가 눌리며 색이 어두워졌다 돌아옴|자판|자판');
kp(45,'keyboard-emoji-press','이모지 버튼 입력','emoji','이모지 키|이모지 키가 눌리며 색이 어두워졌다 돌아옴|자판|자판');
/* 키 누르기: 한 모션. 고른 동작에 따라 이어 그림 */
F(3,35,'keyboard-keypress','키 누르기',X,2.200,'자판, 눌린 키, 글자 미리보기|키를 누르면 위로 큰 글자가 떴다가 손을 떼면 사라짐|자판|자판',2,t=>{switch((K.O.opt||{})['jn_keyboard-keypress']){
case 'keyboard-key-preview':{return solo(hit(t,.4,.8));break}
case 'keyboard-key-popup':{const h=IO(t,.95,2.700,.22,1),c=VR();kb(Y0,{l:'en',hits:{e:t<1?hit(t,.5,.5):0}});if(on('e')&&h>.01)G({a:clamp(h*2,0,1),s:lerp(.85,1,h),x:100,y:Y0+50},()=>{if(t>.95&&t<2.750){const q=at('en','e');rr(q.x,Y0+q.y,q.w,KE,8.600,O.dark?'#8e8e93':'#c3c5cc');mid('e',q.x+q.w/2,Y0+q.y+28.500,25.500,400,ink())}shade2(()=>rr(5,Y0-14,383,62,22,O.dark?'#6a6a6f':W));const i=t<1.700?2:1;c.forEach((s,j)=>{const x=5+383*(j+.5)/c.length;if(j===Math.min(i,c.length-1))rr(x-17,Y0-7,34,47,8,O.dark?'#8e8e93':'#d3d4d9');mid(s,x,Y0+24,24,400,ink())})});touch(lerp(101,62,E(t,1.500,.3)),Y0+lerp(72,60,E(t,1.500,.3)),IO(t,.4,2.700,.15));break}
case 'keyboard-key-release':{return solo(t<.5?1:1-clamp((t-.5)/.1,0,1));break}
case 'keyboard-backspace':{const s=L('내일 봐요!!!','See you!!!'),n=[.6,1.150,1.700].filter(a=>t>=a).length;ft(t,comp(Array.from(s).concat(Array(n).fill('\b'))),{hits:{del:Math.max(hit(t,.6),hit(t,1.150),hit(t,1.700))}});break}
case 'keyboard-backspace-hold':{const s=L('이따 저녁에 역 앞에서 만나자','Meet me by the station'),a=Array.from(s),n=t<.5?0:t<.95?1:Math.floor(1+(t-.95)*9);let r=a.slice(0,Math.max(0,a.length-Math.min(n,8))).join('');if(t>1.800)r=r.split(' ').slice(0,Math.max(0,r.split(' ').length-Math.floor((t-1.800)/.28))).join(' ');ft(t,r,{hits:{del:t>.5&&t<3?1:hit(t,2.900)}});tc('del',lg(),YF,IO(t,.3,3,.15));break}
case 'keyboard-shift-press':{kb(Y0,{l:'en',sh:t<.7?0:t<1.700?1:t<2.700?0:t<2.900?1:2,hits:{shift:Math.max(hit(t,.65),hit(t,1.650),hit(t,2.650,.09),hit(t,2.860,.09))}});tc('shift','en',Y0,IO(t,.4,.8,.12)+IO(t,1.400,1.800,.12)+IO(t,2.500,3,.12));break}
case 'keyboard-press-feedback':{const q=ty(t,.5,strokes(L('네','ok')),1.700);kb(Y0,{hits:q.h});break}
default:{const k=k1();kb(Y0,{hits:{[k]:hit(t,.8,.35)}});tc(k,lg(),Y0,IO(t,.55,1.200,.12));}}},K.one('jn_keyboard-keypress',['keyboard-keypress','keyboard-key-preview','keyboard-key-popup','keyboard-key-release','keyboard-backspace','keyboard-backspace-hold','keyboard-shift-press','keyboard-press-feedback'],[ly,
 Q(.55,1.250,ly),
 ly,
 ly,
 ly,
 ly,
 ly,
 ly]));
K.acts('jn_keyboard-keypress',[['keyboard-keypress','일반 키를 누르는 효과'],['keyboard-key-preview','키를 누를 때 확대되는 문자 미리보기'],['keyboard-key-popup','키를 길게 누를 때 나타나는 팝업'],['keyboard-key-release','키를 놓을 때 원래대로 돌아옴'],['keyboard-backspace','백스페이스 입력'],['keyboard-backspace-hold','백스페이스 길게 누르기'],['keyboard-shift-press','Shift 버튼 입력 (한 번 · 두 번)'],['keyboard-press-feedback','키 입력 피드백 (진동은 화면에 안 보임)']],{'keyboard-keypress':{dur:2.2,parts:null,box:[393,350],spec:{"el":"자판, 눌린 키, 글자 미리보기","steps":"키를 누르면 위로 큰 글자가 떴다가 손을 떼면 사라짐","enter":"자판","hold":"","exit":"자판"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]},
'keyboard-key-preview':{dur:1.8,parts:[0.55,1.25],box:[110,130],spec:{"el":"키 하나, 커진 글자","steps":"키 위로 글자 미리보기가 바로 나타나 유지되다가 사라짐","enter":"키","hold":"","exit":"키"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]},
'keyboard-key-popup':{dur:3.4,parts:null,box:[393,350],spec:{"el":"영문 자판, 관련 글자 팝업","steps":"e를 길게 누름 → 관련 글자 줄이 펼쳐짐 → 손가락을 옆으로 밀어 고름 → 떼면 닫힘","enter":"영문 자판","hold":"","exit":"영문 자판"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]},
'keyboard-key-release':{dur:1.4,parts:null,box:[110,130],spec:{"el":"키 하나, 커진 글자","steps":"커져 있던 글자가 짧게 옅어지며 사라짐","enter":"눌린 키","hold":"","exit":"키"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]},
'keyboard-backspace':{dur:2.8,parts:null,box:[393,404],spec:{"el":"입력창, 자판, 지우기 키","steps":"지우기를 한 번씩 누를 때마다 글자가 하나씩 지워짐","enter":"글이 있는 입력창","hold":"","exit":"글자가 줄어든 입력창"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]},
'keyboard-backspace-hold':{dur:3.6,parts:null,box:[393,404],spec:{"el":"입력창, 자판, 지우기 키","steps":"누르고 있으면 글자가 빠르게 지워지다가 단어 단위로 지워짐","enter":"글이 있는 입력창","hold":"","exit":"빈 입력창"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]},
'keyboard-shift-press':{dur:4.4,parts:null,box:[393,350],spec:{"el":"영문 자판, Shift 키","steps":"한 번 누름 → 대문자 → 다시 누름 → 두 번 빠르게 누름 → 화살표 아래에 줄이 생기며 대문자 고정","enter":"소문자 자판","hold":"","exit":"대문자가 고정된 자판"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]},
'keyboard-press-feedback':{dur:2.6,parts:null,box:[393,350],spec:{"el":"자판, 눌린 키","steps":"iOS의 키 진동에는 화면 효과가 없음. 실제로 보이는 키 미리보기만 담음","enter":"자판","hold":"","exit":"자판"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]}});
/* ── 05 추천 ── */
const SU=()=>[L('나는','I'),L('오늘','The'),L('그래','I’m')],S2=()=>[L('저녁에','is'),L('날씨가','was'),L('시간','morning')];
const W4=()=>[L('내이','tomorow'),L('내일','tomorrow'),L('감사','congra'),L('감사합니다','congratulations'),L('감사해요','congrats')];
/* 추천·자동 완성: 한 모션. 고른 동작에 따라 이어 그림 */
F(4,47,'keyboard-suggestion','추천·자동 완성',X,2.400,'추천 단어 세 칸, 자판|빈 줄에 추천 단어 세 개가 부드럽게 나타남|추천이 없는 자판|추천이 표시된 자판',1,t=>{switch((K.O.opt||{})['jn_keyboard-suggestion']){
case 'keyboard-suggestion-change':{const a=1-Lin(t,1.100,.1),b=Lin(t,1.200,.12);kb(Y0,{sug:t<1.200?SU():S2(),sk:t<1.200?a:b});break}
case 'keyboard-suggestion-select':{return pick(t,1.300,'',SU()[1],SU(),1);break}
case 'keyboard-autocomplete':{const w=W4(),a=1.600,d=t>=a,g=w[3].startsWith(w[2])?w[3].slice(w[2].length):'';ft(t,d?w[3]+' ':w[2],{hits:{space:hit(t,a)},sug:d?['','','']:['“'+w[2]+'”',w[3],w[4]]},{gh:d?'':g,car:blink(t,a)});tc('space',lg(),YF,IO(t,a-.3,a+.1,.15));break}
case 'keyboard-autocorrect-suggest':{const w=W4();ft(t,w[0],{sug:['“'+w[0]+'”',w[1],''],sk:E(t,.4,.2),hl:1,hk:clamp(S(t,.7,.3,.9),0,1)},{car:blink(t,0)});break}
case 'keyboard-autocorrect':{const w=W4();fix(t,1.200,w[0],w[1]);break}
case 'keyboard-autocorrect-undo':{const w=W4(),d=t>2.600,m=IO(t,1.200,2.600,.35,.85),n=tw(w[1],17);if(V()){fld(8,64,377,d?w[0]+' ':w[1]+' ',{ul:d?null:[0,Array.from(w[1]).length],car:blink(t,2.600)});G({a:clamp(m*2,0,1),s:lerp(.6,1,m),x:25+n/2,y:58},()=>{const bw=tw(w[0],15.500,500)+62;plate(12,10,bw,43.500,21.700,{op:1,fn:()=>{if(t>2.300)rr(15,13,bw-6,37.500,18.700,'rgba(120,120,128,.26)');ic('reply',34,31.500,18,ink(),2.100);txt(w[0],50,37.200,15.500,500,ink())}})})}kb(122,{});touch(25+n/2,88,IO(t,.8,1.250,.15));touch(50,33,IO(t,2.250,2.650,.15));break}
case 'keyboard-sentence-suggestion':{const s=L('이따','Let me know'),g=L(' 저녁에 만나자',' if you need anything');if(V()){fld(8,8,377,s,{car:1,cur:1});G({a:E(t,.9,.3)},()=>clip(20,8,350,44,0,()=>txt(g,25+tw(s,17)+3,36,17,400,'#a3a3aa')))}kb(YF,{sug:sg(s.split(' ').pop(),L('이따가','knew'),L('있다','known'))});break}
case 'keyboard-context-suggestion':{const a=SU(),b=S2(),c=[L('좋다','cold'),L('춥다','nice'),L('어때','busy')],n=(t>1.200)+(t>2.600),s=['',a[1]+' ',a[1]+' '+b[1]+' '][n],h=IO(t,1.080,1.250,.08)+IO(t,2.480,2.650,.08);ft(t,s,{sug:[a,b,c][n],sk:n?Lin(t,n>1?2.700:1.300,.15):1,hl:1,hk:t>1.250&&t<2.400||t>2.660?0:clamp(h,0,1)},{car:blink(t,n>1?2.600:1.200)});touch(196,YF+26,IO(t,.9,1.250,.12)+IO(t,2.300,2.650,.12));break}
default:{return kb(Y0,{sug:SU(),sk:E(t,.5,.3)});}}},K.one('jn_keyboard-suggestion',['keyboard-suggestion','keyboard-suggestion-change','keyboard-suggestion-select','keyboard-autocomplete','keyboard-autocorrect-suggest','keyboard-autocorrect','keyboard-autocorrect-undo','keyboard-sentence-suggestion','keyboard-context-suggestion'],[ly,
 ly,
 ly,
 ly,
 ly,
 ly,
 ly,
 ly,
 ly]));
K.acts('jn_keyboard-suggestion',[['keyboard-suggestion','키보드 위 추천 단어 표시'],['keyboard-suggestion-change','추천 단어 변경'],['keyboard-suggestion-select','추천 단어 선택'],['keyboard-autocomplete','자동 완성 결과 입력 (회색 이어쓰기)'],['keyboard-autocorrect-suggest','자동 수정 제안'],['keyboard-autocorrect','자동 수정 적용'],['keyboard-autocorrect-undo','자동 수정 취소'],['keyboard-sentence-suggestion','문장 추천 표시 (회색 이어쓰기)'],['keyboard-context-suggestion','입력 문맥에 따른 추천 변화']],{'keyboard-suggestion':{dur:2.4,parts:null,box:[393,350],spec:{"el":"추천 단어 세 칸, 자판","steps":"빈 줄에 추천 단어 세 개가 부드럽게 나타남","enter":"추천이 없는 자판","hold":"","exit":"추천이 표시된 자판"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]},
'keyboard-suggestion-change':{dur:2.8,parts:null,box:[393,350],spec:{"el":"추천 단어 세 칸, 자판","steps":"추천 단어 세 개가 다른 단어로 바뀜","enter":"첫 번째 추천","hold":"","exit":"두 번째 추천"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]},
'keyboard-suggestion-select':{dur:3.2,parts:null,box:[393,404],spec:{"el":"입력창, 추천 단어 세 칸","steps":"추천 단어를 누름 → 둥근 배경이 생기며 입력창에 단어가 들어감","enter":"빈 입력창","hold":"","exit":"단어가 들어간 입력창"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]},
'keyboard-autocomplete':{dur:3.2,parts:null,box:[393,404],spec:{"el":"입력창, 회색으로 이어진 글자, 스페이스바","steps":"치던 단어 뒤에 나머지가 회색으로 보임 → 스페이스를 누름 → 진한 글자로 확정됨","enter":"치던 글자와 회색 글자","hold":"","exit":"완성된 단어"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]},
'keyboard-autocorrect-suggest':{dur:2.8,parts:null,box:[393,404],spec:{"el":"입력창, 추천 단어, 강조된 수정안","steps":"틀린 단어를 치면 가운데 수정안에 둥근 배경이 생김","enter":"틀린 단어","hold":"","exit":"수정안이 강조됨"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]},
'keyboard-autocorrect':{dur:3.8,parts:null,box:[393,404],spec:{"el":"입력창, 추천 단어, 파란 밑줄","steps":"스페이스를 누름 → 맞는 단어로 바뀜 → 잠깐 밑줄이 보였다 사라짐","enter":"틀린 단어","hold":"","exit":"고쳐진 단어"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]},
'keyboard-autocorrect-undo':{dur:4.2,parts:null,box:[393,460],spec:{"el":"밑줄 그어진 단어, 되돌리기 메뉴","steps":"밑줄 그어진 단어를 누름 → 원래 단어가 되돌리기 표시와 함께 메뉴로 나타남 → 누름 → 원래 단어로 돌아옴","enter":"고쳐진 단어","hold":"","exit":"원래 단어"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]},
'keyboard-sentence-suggestion':{dur:3.4,parts:null,box:[393,404],spec:{"el":"입력창, 회색으로 이어진 문장","steps":"치던 글 뒤에 이어질 말이 회색으로 부드럽게 나타남","enter":"치던 글","hold":"","exit":"이어질 말이 보이는 입력창"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]},
'keyboard-context-suggestion':{dur:4.4,parts:null,box:[393,404],spec:{"el":"입력창, 추천 단어","steps":"단어를 이어서 고를 때마다 다음에 올 말로 추천이 바뀜","enter":"빈 입력창","hold":"","exit":"이어진 문장"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]}});
F(4,56,'keyboard-dictation-button','받아쓰기 버튼 표시',X,3,'자판 오른쪽 아래 마이크 버튼|버튼이 살짝 커지며 강조됨|자판|자판',3,t=>{const k=IO(t,.7,2,.4,.7);kb(Y0,{});if(on('e'))G({a:clamp(k,0,1),s:lerp(.7,1,k),x:349.600,y:Y0+294.500},()=>{cir(349.600,Y0+294.500,25,null,B,2.500)})},ly);
/* ── 06 이모지 ── */
const eh=(t,a)=>clamp(S(t,a,.2,.7)-S(t,a+.2,.25,1),0,1.2);
const HR='❤️🧡💛💚💙💜🩷🩵🤍🖤🤎💕💞💓💗💖💘💝💟❣️💔❤️‍🔥';
/* 받아쓰기·이모지: 한 모션. 고른 동작에 따라 이어 그림 */
F(5,57,'keyboard-emoji-appear','받아쓰기·이모지',XE,1.700,'이모지 키보드|화면 아래에서 올라옴|아무것도 없음|이모지 키보드',2,t=>{switch((K.O.opt||{})['jn_keyboard-emoji-appear']){
case 'keyboard-emoji-category':{const i=Math.min(5,Math.floor(Math.max(0,t-.3)/.85)),c=[1,2,3,4,6,8];emo(Y0,{c:c[i]});const n=.3+(i+1)*.85;if(i<5)touch(68.400+c[i+1]*31.950,Y0+294,IO(t,n-.3,n+.050,.12));break}
case 'keyboard-emoji-search':{const ks=strokes(L('하트','heart')),q=ty(t,.8,ks,rt(ks,3.200,1.800));if(V()){fld(8,8,377,q.s,{px:44,ph:L('이모지 검색','Search Emoji'),car:q.done?blink(t,q.end):1});ic('search',32,30,18,'#8b8b91',2.300)}kb(YF,{hits:q.h,nosug:0});break}
case 'keyboard-emoji-search-result':{const r=gr(T(HR)),k=t<.7?0:Math.ceil((t-.7)*40);emo(Y0,t<.7?{c:1,q:L('하트','heart')}:{c:0,q:L('하트','heart'),res:r.slice(0,Math.max(1,k)).join('')});break}
case 'keyboard-emoji-select':{const h=[[.7,0,1],[1.500,2,0],[2.300,4,2]],l=gr(EM[1]),n=h.filter(q=>t>=q[0]),c=h.find(q=>t<q[0]+.6)||h[2];if(V())fld(8,8,377,n.map(q=>l[q[1]*4+q[2]]).join(''),{ph:L('메시지','Message'),car:1});emo(YF,{c:1,hit:[c[1],c[2]],hk:eh(t,c[0]-.050)});h.forEach(q=>touch(ex(q[1]),YF+ey(q[2]),IO(t,q[0]-.3,q[0]+.1,.12)));break}
case 'keyboard-emoji-recent':{emo(Y0,{c:t<1?1:0});touch(68.400,Y0+294,IO(t,.65,1.050,.15));break}
case 'keyboard-emoji-frequent':{const g=E(t,1,.45);emo(Y0,{c:g*.6+.4*S(t,1.350,.45,1)});touch(300-g*190,Y0+170,IO(t,.8,1.450,.12));break}
case 'keyboard-emoji-back':{return box(XE[1],()=>{sw2(1-S(t,.9,.32,1),Y0,{},{c:1});touch(26,Y0+294,IO(t,.5,.95,.15))});break}
default:{return box(XE[1],()=>G({dy:up(S(t,.15,.5,1),EH+20)},()=>emo(Y0,{c:1})));}}},K.one('jn_keyboard-emoji-appear',['keyboard-emoji-appear','keyboard-emoji-category','keyboard-emoji-search','keyboard-emoji-search-result','keyboard-emoji-select','keyboard-emoji-recent','keyboard-emoji-frequent','keyboard-emoji-back'],[ly,
 ly,
 ly,
 ly,
 ly,
 ly,
 ly,
 ly]));
K.acts('jn_keyboard-emoji-appear',[['keyboard-emoji-appear','이모지 키보드 등장'],['keyboard-emoji-category','이모지 카테고리 전환'],['keyboard-emoji-search','이모지 검색창'],['keyboard-emoji-search-result','이모지 검색 결과'],['keyboard-emoji-select','이모지 선택'],['keyboard-emoji-recent','최근 사용 이모지'],['keyboard-emoji-frequent','자주 사용하는 이모지 목록'],['keyboard-emoji-back','이모지 키보드에서 일반 키보드로 복귀']],{'keyboard-emoji-appear':{dur:1.7,parts:null,box:[393,404],spec:{"el":"이모지 키보드","steps":"화면 아래에서 올라옴","enter":"아무것도 없음","hold":"","exit":"이모지 키보드"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]},
'keyboard-emoji-category':{dur:5.4,parts:null,box:[393,404],spec:{"el":"이모지 키보드, 아래 분류 아이콘","steps":"분류 아이콘을 누를 때마다 그 묶음으로 바뀜","enter":"스마일","hold":"","exit":"깃발"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]},
'keyboard-emoji-search':{dur:3.4,parts:null,box:[393,404],spec:{"el":"이모지 검색창, 일반 자판","steps":"검색창을 누른 모습. 커서가 깜박이고 검색어가 입력됨","enter":"빈 검색창","hold":"","exit":"검색어가 입력된 검색창"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]},
'keyboard-emoji-search-result':{dur:2.8,parts:null,box:[393,404],spec:{"el":"검색어, 검색된 이모지","steps":"검색어에 맞는 이모지가 차례로 나타남","enter":"이모지 목록","hold":"","exit":"검색 결과"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]},
'keyboard-emoji-select':{dur:3.6,parts:null,box:[393,458],spec:{"el":"입력창, 이모지 키보드","steps":"이모지를 누르면 살짝 커지며 입력창에 들어감","enter":"빈 입력창","hold":"","exit":"이모지가 들어간 입력창"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]},
'keyboard-emoji-recent':{dur:3.2,parts:null,box:[393,404],spec:{"el":"시계 아이콘, 최근 이모지","steps":"시계 아이콘을 누름 → 최근에 쓴 이모지가 나타남","enter":"스마일 묶음","hold":"","exit":"최근 이모지"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]},
'keyboard-emoji-frequent':{dur:3.4,parts:null,box:[393,404],spec:{"el":"자주 쓰는 이모지, 다음 묶음","steps":"자주 쓰는 이모지를 왼쪽으로 밀면 다음 묶음으로 넘어감","enter":"자주 쓰는 이모지","hold":"","exit":"스마일 묶음"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]},
'keyboard-emoji-back':{dur:2.2,parts:null,box:[393,404],spec:{"el":"이모지 키보드, 한글 버튼, 한글 자판","steps":"왼쪽 아래 한글을 누름 → 한글 자판으로 바뀌며 조금 낮아짐","enter":"이모지 키보드","hold":"","exit":"한글 자판"},rl:null,ond:null,poster:null,k:["ly:,k,b,e"]}});
KY.hit=hit;KY.ft=ft;KY.tc=tc;KY.ko=ko;KY.box=box;
})();

/* 텔레그램 모션 도구(TGMO)와 01 채팅 목록·대화방·길게 누르기. 화면 393×852, 직접 써보기(iOS)와 같은 모습.
   단추 글은 fixed.js(수정 칸 안 생김), 내용 글은 T(고칠 수 있음) */
(function(){
const {O,lerp,E,S,T,G,clip,rr,cir,line,tw,press,slot,cover}=K,I=IG,{c01,opt,seg,lb,lp,lu,tl,tm}=I;
const eo=p=>1-Math.pow(1-p,3),eb=p=>1+2.7*Math.pow(p-1,3)+1.7*Math.pow(p-1,2),BL='#2aabee',W='#fff',TX='#000000',GY='#8a8a8e',LN='#e4e4e8',OUT='#e1ffc7',GR='#4fae4e',WL='#b9d3a6',RD='#ff3b30';
K.FOLD=['','01_Chats','02_Group_Channel_Story','03_Call_Gift','04_PC'];
const V=(f,id,n,d,sp,rl,fn,o)=>I.V(f,'tg-'+id,n,d,sp,rl,t=>{K.bc=null;fn(t);I.bar(K.bc||'#000')},o||{});
const ico=(n,x,y,z,c,f)=>lu(()=>MM.ico(n,x,y,z,c||TX,f));
MM.load({tgme:'../fromm/p/a2.jpg',tg1:'../fromm/p/a1.jpg',tg2:'../fromm/p/a3.jpg',tg3:'../fromm/p/n7.jpg',tg4:'../fromm/p/s4.jpg',tg5:'../fromm/p/s5.jpg',tg6:'../fromm/p/a6.jpg',tgp1:'../pinterest/p/x4.jpg',tgp2:'../pinterest/p/x3.jpg',tgp3:'../pinterest/p/x13.jpg'});
const av=(k,x,y,r,i)=>MM.av(k,i||+k.slice(-1)||0,x,y,r),emo=(e,x,y,z)=>tm(e,x,y+z*.36,z,400,TX);
const bg=c=>lb(()=>rr(-2,-2,397,860,0,c||W));
/* 유리 알약·동그라미 (iOS 26) */
const glass=(x,y,w,h,r)=>lu(()=>K.shade(14,3,'rgba(0,0,0,.14)',()=>rr(x,y,w,h,r==null?h/2:r,'rgba(255,255,255,.86)')));
const gbtn=(x,y,n,p,c)=>G({s:1-.1*(p||0),x,y},()=>{glass(x-21,y-21,42,42);ico(n,x,y,23,c||TX)});
const cnt=(n,x,y,mute)=>lu(()=>{const s=String(n),w=Math.max(21,tw(s,12,700)+12);rr(x-w,y-10.5,w,21,10.5,mute?'#b8bcc2':BL);tm(s,x-w/2,y+4.5,12,700,W)});
const wall=()=>lb(()=>{rr(-2,-2,397,860,0,WL);const g=K.c();g.save();g.strokeStyle='rgba(0,0,0,.08)';g.lineWidth=1.5;for(let j=0;j<12;j++)for(let i=0;i<5;i++){const x=i*86+(j%2)*40+12,y=j*78+18,k=(i+j)%3;g.beginPath();if(k===0){g.arc(x,y,10,0,7);g.moveTo(x-4,y+3);g.quadraticCurveTo(x,y+7,x+4,y+3)}else if(k===1){g.moveTo(x,y+8);g.bezierCurveTo(x-18,y-6,x-4,y-16,x,y-4);g.bezierCurveTo(x+4,y-16,x+18,y-6,x,y+8)}else{g.moveTo(x-12,y);g.lineTo(x+12,y-9);g.lineTo(x+3,y+12);g.lineTo(x-1,y+2);g.closePath()}g.stroke()}g.restore()});
/* ── 채팅 목록 ── */
const ROWS=()=>[['tg1',T('민지'),T('늦지 마라~'),'오후 1:40',2,0,'u'],['tg6',T('루미너스 팬 수다방'),T('다들 오늘 9시 라이브 잊지 마 🔔'),'오후 2:08',58,0,'g'],['tg3',T('앱 리뉴얼 프로젝트'),T('서연: B안 좋아요 👏'),'오후 2:03',2,1,'g'],['tg2',T('하린 정'),T('😍 스티커'),'오후 2:00',3,0,'u'],['tg4',T('루미너스 공식 팬페이지'),T('⭐ 비하인드 사진 공개'),'오후 1:43',3,1,'c'],['tg5',T('엄마'),T('밥 꼭 챙겨 먹고 🍚'),'오후 1:28',1,0,'u'],['tg3',T('연예 속보 NOW'),T('🖼 시상식 레드카펫 현장'),'오후 1:13',7,1,'c']];
const FD=['전체','개인','그룹','채널'],FK=[null,'u','g','c'];
const tabbar=(on,pr)=>{glass(16,766,295,62,31);[['user-circle','연락처'],['phone','통화'],['chats-circle','채팅'],['gear','설정']].forEach(([n,s],i)=>{const x=54+i*73,a=i===on;G({s:1-.1*((pr||[])[i]||0),x,y:797},()=>{if(a)lu(()=>rr(x-35,770,70,54,27,'rgba(120,120,128,.14)'));if(i===3)av('tgme',x,789,12);else ico(n,x,789,25,a?BL:TX,a);tm(s,x,816,10.5,600,a?BL:TX)})});gbtn(349,797,'magnifying-glass')};
const story=()=>{[['tgme','내 스토리'],['tg1',T('민지')],['tg2',T('하린')],['tg4',T('태준')],['tg5',T('유키')]].forEach(([k,n],i)=>{const x=45+i*76;if(i)lu(()=>{const g=K.c(),q=g.createLinearGradient(x-30,120,x+30,180);q.addColorStop(0,'#35c759');q.addColorStop(1,BL);g.strokeStyle=q;g.lineWidth=2.2;g.beginPath();g.arc(x,146,29,0,7);g.stroke()});av(k,x,146,26);if(!i)lu(()=>{cir(x+19,165,10,W);cir(x+19,165,8,BL);line([[x+15,165],[x+23,165]],W,1.6);line([[x+19,161],[x+19,169]],W,1.6)});tm(n,x,191,11.5,500,TX)})};
const list=o=>{o=o||{};bg();const sel=o.f||0,L=ROWS().filter(r=>!FK[sel]||r[6]===FK[sel]);
  let y=242;L.forEach((r,i)=>{const k=o.ap?o.ap(i):1,p=(o.pr&&o.pr.i===i)?o.pr.v:0;G({a:k,dy:(1-k)*16},()=>{if(p)lu(()=>rr(0,y,393,72,0,'rgba(0,0,0,'+(.08*p)+')'));av(r[0],40,y+36,28,i);lu(()=>{const X=80;if(r[6]!=='u')ico(r[6]==='g'?'users':'megaphone',X+7,y+19,14,TX,1);tl(r[1],X+(r[6]!=='u'?19:0),y+24,16,600,TX,'left',210);tl(r[2],X,y+47,14.5,400,GY,'left',250);tl(r[3],381,y+22,12.5,400,GY,'right');rr(X,y+71.5,313,.6,0,LN)});if(r[4])cnt(r[4],381,y+48,r[5])});y+=72});
  lu(()=>rr(0,0,393,242,0,W));glass(14,56,58,36);tm('편집',43,79,15,600,TX);tm('채팅',196.5,80,17,600,TX);gbtn(321,74,'plus');gbtn(367,74,'note-pencil');story();
  let x=14;FD.forEach((s,i)=>{const w=tw(s,14,600)+26,a=i===sel;G({s:1-.08*((o.fp||[])[i]||0),x:x+w/2,y:218},()=>{if(a)lu(()=>rr(x,203,w,30,15,'rgba(42,171,238,.14)'));tm(s,x+w/2,223,14,600,a?BL:GY)});x+=w+4});tabbar(2)};
V(1,'list','채팅 목록과 폴더',4.6,'스토리, 폴더 탭, 채팅 목록|목록이 차례로 나타난 뒤 폴더를 눌러 거름|빈 화면|고른 폴더',2,t=>{const a=2.1,n=+opt('tgf','2');if(t<a)list({ap:i=>K.en(S,t,.2,i*.06,.4,1),fp:FD.map((_,i)=>i===n?press(t,a-.12):0)});else list({f:n,ap:i=>S(t,a+i*.05,.35,1)});let x=14;for(let i=0;i<n;i++)x+=tw(FD[i],14,600)+30;I.tp(x+tw(FD[n],14,600)/2+13,218,t,a)},{opts:[seg('tgf','누를 폴더',[['2','그룹'],['1','개인'],['3','채널']])]});
/* ── 대화방 ── */
const head=(n,sub,o)=>{o=o||{};gbtn(33,76,'caret-left');glass(64,53,265,46);lu(()=>{if(o.lock)ico('lock',196.5-tw(n,16,600)/2-11,69,14,'#2f9e44',1);tm(n,196.5,73,16,600,o.lock?'#2f9e44':TX);tm(sub,196.5,91,12,400,o.blue?BL:GY)});av(o.av||'tg1',360,76,21)};
/* 말풍선(사용자가 준 텔레그램 사진을 잼: 1pt=2.005px). port.py 가 m/base.js 의 msz~one 자리에 끼워 넣음.
   화면 끝과의 여백 16(사용자 요청), 모서리 16, 글 17/22, 안쪽 여백 10, 꼬리는 바깥 5.8 · 안쪽 7 자리에 3.1 높이 홈, 시간 11(바닥에서 8), 인용 상자 39 */
const BO='#edfbd7',BT='#6b9a68',BI='#a0a0a5';
const btm=m=>m.tm||(m.me?'오후 7:14':'오후 7:12'),bmw=m=>tw(btm(m),11,400)+(m.me?21:0);
const bqn=m=>m.me?T('민지'):T('나');
const msz=m=>{if(m.day)return{w:0,h:34};if(m.dots)return{w:60,h:35};if(m.e!=null)return{w:118,h:118};if(m.dr)return{w:m.w,h:m.h+4};if(m.d)return{w:210,h:56};
  const l=K.wrap(m.x||'',244,17,400),last=tw(l[l.length-1]||'',17,400)+9+bmw(m),wide=Math.max(...l.map(s=>tw(s,17,400))),in1=last<=Math.max(wide,250),q=m.q?Math.min(244,Math.max(tw(m.q,15,400),tw(bqn(m),15,600)+24)+18):0;
  return{l,q:!!m.q,in1,w:Math.max(q,wide,in1?last:bmw(m))+20,h:l.length*22+13+(in1?0:16)+(m.q?44:0)}};
const tail=(x,y,w,h,me,c)=>{const g=K.c(),r=16,X=x+w,B=y+h;g.save();if(!me){g.translate(2*x+w,0);g.scale(-1,1)}g.fillStyle=c;g.beginPath();
  g.moveTo(x+r,y);g.arcTo(X,y,X,B,r);g.lineTo(X,B-8);g.bezierCurveTo(X+.2,B-4.5,X+2.6,B-1.8,X+5.8,B-.5);g.quadraticCurveTo(X+5.8,B,X+5,B);g.bezierCurveTo(X+.6,B,X-3.6,B-1.2,X-7,B-3.1);g.bezierCurveTo(X-9.4,B-1.2,X-12.4,B,X-16,B);
  g.arcTo(x,B,x,y,r);g.arcTo(x,y,X,y,r);g.closePath();g.fill();g.restore()};
/* 체크 두 개: 오른쪽 끝 x, 바닥 y */
const checks=(x,y,rd,c)=>{const g=K.c();g.save();g.strokeStyle=c||BT;g.lineWidth=1.25;g.lineCap='round';g.lineJoin='round';g.beginPath();const o=rd?0:4.2;g.moveTo(x-15.4+o,y-3.6);g.lineTo(x-11.9+o,y-.4);g.lineTo(x-4.4+o,y-8.4);if(rd){g.moveTo(x-7.8,y-.4);g.lineTo(x-.2,y-8.4)}g.stroke();g.restore()};
const one=(m,z,y,t,rd,end)=>{if(m.day){lu(()=>{const w=tw(m.day,12,600)+20;rr(196.5-w/2,y+6,w,22,11,'rgba(40,60,40,.34)');tm(m.day,196.5,y+21.5,12,600,W)});return}const me=m.me,k=m.k==null?1:m.k,x=me?377-z.w:16,c=me?BO:W,B=y+z.h,R=x+z.w;
  const meta=(X,Y,col)=>{tl(btm(m),X-(me?21:0),Y,11,400,col||(me?BT:BI),'right');if(me)checks(X,Y,rd,col)};
  /* 사진·스티커 위의 시간 알약 */
  const chip=(X,Y,a)=>{const w=bmw(m)+14;rr(X-w,Y-18,w,18,9,'rgba(0,0,0,'+a+')');meta(X-7,Y-5,W)};
  G({a:c01(k*2),s:.75+.25*k,x:me?377:16,y:B},()=>{
  if(m.e!=null){lp(()=>emo(m.e&&m.e.length>1?m.e:'🐱',x+59,y+52,88));lu(()=>chip(R,B,.32))}
  else if(m.dr){lu(()=>rr(x,y,z.w,z.h,17,c));m.dr(x+2,y+2,z.w-4,m.h,t);lu(()=>{chip(R-8,B-8,.42);if(m.v){cir(x+z.w/2,y+z.h/2,24,'rgba(0,0,0,.45)');ico('play',x+z.w/2+1,y+z.h/2,24,W,1)}})}
  else lu(()=>{if(end)tail(x,y,z.w,z.h,me,c);else rr(x,y,z.w,z.h,16,c);if(m.dots){[0,1,2].forEach(i=>cir(x+18+i*12,y+18-Math.max(0,Math.sin(t*8-i))*5,3.5,'#999'));return}
    if(m.d){cir(x+28,y+28,20,me?GR:BL);ico('play',x+29,y+28,18,W,1);for(let i=0;i<34;i++){const h=4+Math.abs(Math.sin(i*1.7)*14);rr(x+56+i*4.2,y+22-h/2,2.4,h,1.2,i/34<(m.u||0)?(me?GR:BL):'rgba(120,130,150,.45)')}tl('0:'+String(m.d).padStart(2,'0'),x+56,y+46,12,400,GY)}
    else{let Y=y+23.5;if(z.q){const q=me?['#5f9f7e','rgba(95,159,126,.16)']:['#c9706a','rgba(201,112,106,.12)'],w=z.w-20;clip(x+10,y+9,w,39,4,()=>{rr(x+10,y+9,w,39,0,q[1]);rr(x+10,y+9,3,39,0,q[0])});tl(bqn(m),x+19,y+25,15,600,q[0],'left',w-34);tl(m.q,x+19,y+42,15,400,TX,'left',w-16);
        [R-23.2,R-17.4].forEach(X=>{const g=K.c();cir(X,y+15.4,2.1,q[0]);g.fillStyle=q[0];g.beginPath();g.moveTo(X+2.1,y+15.2);g.quadraticCurveTo(X+2.3,y+19.2,X-1,y+20.4);g.quadraticCurveTo(X+.5,y+18.6,X+.1,y+17);g.closePath();g.fill()});Y+=44}
      z.l.forEach((s,i)=>tl(s,x+10,Y+i*22,17,400,TX))}
    meta(R-(me?9:10),B-8)})})};
const DM=()=>[{day:T('12월 28일')},{x:T('주말에 성수 갈래?'),f:1,k:1,tm:'오후 7:08'},{me:1,x:T('좋아! 몇 시에 볼까?'),f:1,k:1,tm:'오후 7:10'},{x:T('두 시 어때 ☕'),f:1,k:1,tm:'오후 7:12'}];
const inbar=(b,o)=>lu(()=>{const Y=b+8,s0=o.s||'';let s=s0;while(s&&tw(s,16,400)>208)s=s.slice(1);gbtn(31,Y+21,'paperclip');glass(60,Y,273,42);tl(s||o.ph||'메시지',76,Y+27,16,400,s?TX:GY);if(o.on!=null&&o.kb)KY.caret(77+(s?tw(s,16,400):-2),Y+11,20,o.on,BL);ico(o.sec?'timer':'smiley',312,Y+21,23,GY);G({s:1-.14*(o.ps||0),x:362,y:Y+21},()=>{if(s0){cir(362,Y+21,21,BL);ico('arrow-up',362,Y+21,22,W,1)}else gbtn(362,Y+21,'microphone')})});
const layout=(l,b)=>{const Z=l.map(msz),P=[];let y=b;for(let i=l.length-1;i>=0;i--){const m=l[i],n=l[i+1],g=m.day||!n?4:(!!n.me!==!!m.me||n.day?6:3);y-=(Z[i].h+g)*(!n&&m.k!=null&&m.k<1?c01(m.k):1);P[i]=y}return{Z,P}};
const bubbles=(l,b,t,skip)=>{const{Z,P}=layout(l,b);l.forEach((m,i)=>{const n=l[i+1];if(skip!==i&&P[i]+Z[i].h>40)one(m,Z[i],P[i],t,l.slice(i+1).some(q=>!q.me&&!q.dots),!n||!!n.me!==!!m.me||!!n.day)});return{Z,P}};
const BB=768;
const room=o=>{o=o||{};wall();const l=o.m||DM(),b=o.b||BB;const q=bubbles(l,b,o.t||0);head(o.name||T('민지'),o.sub||(o.left===1?'입력 중…':'온라인'),{blue:1,av:o.av,lock:o.lock});inbar(b,o);return q.P};
let now=0;const R=K.talk.row;
K.talk((f,id,n,d,sp,rl,fn,o)=>V(f,id,n,d,sp,rl,t=>{now=t;fn(t)},o),1,'chat','대화방','말풍선, 사진, 스티커, 답장, 음성, 입력칸, 키보드|정한 순서대로 하나씩 오고 감. 내 글은 치고 보내며 새 말풍선은 늘 입력칸 바로 위에 붙음|대화방|나눈 대화',2,{you:'상대',DM,room:o=>room(Object.assign({t:now},o)),list:p=>list({pr:{i:0,v:p}}),B:BB,up:62,sx:362,sy:21,ly:278,tm:'19:13',time:m=>{m=(m%1440+1440)%1440;const h=Math.floor(m/60);return(h<12?'오전 ':'오후 ')+(h%12||12)+':'+String(m%60).padStart(2,'0')},tre:/^(오전|오후) \d/,dots:1,kn:{e:'스티커'},stk:[['🐱','웃는 고양이'],['🐥','병아리'],['🎉','축하']],def:()=>[R('t1','me','x',T('좋아, 역 앞에서 보자!')),R('t2','a','p'),R('t3','a','q',T('여기 분위기 좋더라')),R('t4','me','e','🐥')],hit:I.tp,pr:(t,a)=>press(t,a-.13),hint:'누가 무엇을 보낼지 더하고, 순서를 바꾸고, 지울 수 있어요. 키보드는 위의 연출에서 켜고 끕니다.'});
/* ── 길게 누르기: 공감 · 메뉴 ── */
const MN=[['arrow-bend-up-left','답장'],['share-fat','전달'],['copy','복사'],['push-pin','고정'],['check-circle','선택'],['trash','삭제']],RX=['❤️','👍','🔥','🎉','😂','😮','😢'];
V(1,'menu','길게 누르기 메뉴·공감',4.4,'말풍선, 공감 줄, 메뉴|말풍선을 길게 누르면 뒤가 흐려지고 공감 줄과 메뉴가 뜸|대화방|공감·삭제 결과',2,t=>{const a=.8,b=2.7,act=opt('tgm'),m=DM(),j=m.length-1,h=eo(c01((t-a)/.3))*(1-c01((t-b-.1)/.3)),del=act==='d'?c01((t-b-.3)/.4):0;
  wall();const l=del>=1?m.slice(0,j):m;const{Z,P}=layout(l,BB);l.forEach((q,i)=>{if(i===j&&del<1){const sh=.04*press(t,a-.25)+0;if(h<.01)G({s:(1-sh)*(1-del),a:1-del,x:16+Z[i].w/2,y:P[i]+Z[i].h/2},()=>one(q,Z[i],P[i],t,false,true))}else one(q,Z[i],P[i],t,true,i===l.length-1)});
  head(T('민지'),'온라인',{blue:1});inbar(BB,{});
  if(h>.01){lb(()=>rr(-2,-2,397,860,0,'rgba(60,80,55,'+.55*h+')'));const y=lerp(P[j]||600,300,h),z=Z[j];if(z)one(m[j],z,y,t,false,true);
    G({a:h,s:.8+.2*h,x:30,y:y},()=>{glass(16,y-58,300,46);RX.forEach((e,i)=>emo(e,40+i*42,y-35,27*(!act&&i===0?1+.4*press(t,b-.1):1)))});
    const my=y+(z?z.h:0)+10;G({a:h,s:.8+.2*h,x:30,y:my},()=>{K.c().translate(6,0);glass(10,my,220,MN.length*44+10,24);MN.forEach(([n,s],i)=>{const Y=my+5+i*44,d=i===5,p=d&&act==='d'?press(t,b-.1):i===0&&act==='r'?press(t,b-.1):0;if(p)lu(()=>rr(14,Y,212,44,14,'rgba(0,0,0,'+.08*p+')'));lu(()=>tl(s,30,Y+27.500,16,400,d?RD:TX));ico(n,204,Y+22,20,d?RD:TX)})})}
  else if(!act&&t>b){const z=Z[j],k=S(t,b+.35,.45,1);G({s:k,x:44,y:P[j]+z.h+4},()=>{K.c().translate(6,0);lu(()=>rr(14,P[j]+z.h-6,52,26,13,BL));emo('❤️',30,P[j]+z.h+7,15);av('tgme',52,P[j]+z.h+7,9)})}
  if(act==='r'&&t>b+.4){const k=S(t,b+.4,.35,1);G({dy:(1-k)*40,a:k},()=>{lu(()=>{rr(0,726,393,48,0,'rgba(255,255,255,.96)');tl('민지 님에게 답장',52,746,13,600,BL);tl(m[j].x,52,765,13.500,400,TX,'left',300)});ico('arrow-bend-up-left',28,750,22,BL);ico('x',368,750,18,GY)})}
  I.tp(90,(P[j]||690)+24,t,a-.1);I.tp(act==='d'?110:act==='r'?110:34,act==='d'?300+(Z[j]?Z[j].h:0)+10+5*44+27:act==='r'?300+(Z[j]?Z[j].h:0)+37:265,t,b)},{opts:[seg('tgm','하는 일',[['','공감'],['r','답장'],['d','삭제']])]});
window.TGMO={V,ico,av,emo,bg,glass,gbtn,head,wall,one,msz,bubbles,layout,inbar,room,list,tabbar,DM,cnt,BL,W,TX,GY,LN};
})();

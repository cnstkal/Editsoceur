/* 싸이월드 미니홈피 편집칸(기본·게시글·사진, 사용자 요청). oldweb/lib 는 복사본이라 고치지 않고,
   미니홈피 그리기(CYMO.hp·home·pl)를 여기서 감싸 내 값(S.cy)으로 그린다. 좌표는 원래 것 그대로.
   m.js·m1.js 다음, ios26/shell.js 앞에 불러온다. */
(function(){
const {G,rr,cir,line,tw,clip}=K,I=IG,{lb,lu,tl}=IG,{T,im,bx,q}=RMO,D=CYD,M=CYMO,TL='#444',GY='#999',BU=M.BU,MY='haneul81',U0=D.U[0];
const NAV=['홈','프로필','다이어리','사진첩','게시판','방명록'],RK=[[30,'#ef6a78'],[20000,'#6cb06a'],[100,'#5fa9ad'],[12,'#666'],[30,'#d9b310']];
const defaults=()=>({skin:'sky',today:'43',total:'3230',tt:'u._.u',td:'sad',it:'기분 안좋음\n건들 ㄴ',n:'정윤호',sx:'남',by:'1999.03.23',link:'http://www.cyworld.com/haneul81',
  cnt:{dy:['1','4'],pt:['0','5'],bd:['0','3'],gb:['1','6']},
  news:[{k:'dy',x:'우울하다',n:false},{k:'dy',x:'너무 우울하다',n:false},{k:'gb',x:'예뻐염^^',n:false},{k:'pt',x:'입맛이 없다',n:false},{k:'gb',x:'이번 주에 시간 돼요?',n:false}],
  frame:'n',bgm:'Loveholic - 러브홀릭',rank:[{n:'액티브',v:'12'},{n:'페이머스',v:'8431'},{n:'프렌들리',v:'46'},{n:'카르마',v:'3'},{n:'카인드',v:'5'}],scrap:'5',fav:'4'});
let H=defaults(),W=H,GUEST=false;
const FRIEND=D.U[1],copy=v=>JSON.parse(JSON.stringify(v));
const guests=()=>({own:{},seq:10,
  gb:[{id:1,no:'6',name:'박민지',date:'2006.12.28 21:30',x:'나 왔다 간다~ ㅋㅋ\n미니룸 진짜 이쁘다!!\n주말에 보자 ♥',re:'고마워~ 주말에 봐!!'},{id:2,no:'5',name:'박민지',date:'2006.12.28 21:14',x:'하늘아~ 들렀다 간다!\n스킨 바꾼 거 이쁘다 ♥',re:'고마워 민지야 ㅋㅋ'},{id:3,no:'4',name:'최준호',date:'2006.12.27 19:02',x:'방명록 1등 놓쳤네.\n감기 조심하고!',re:''}],
  ic:[{x:'언제나 웃게 해 주는 친구 ♥',name:'단짝 박민지',n:true}].concat(D.RV.filter(r=>r[0]===MY).map(r=>({x:r[2],name:((M.il(U0).find(m=>m[0]===r[1])||['',''])[1]+' '+M.U(r[1]).n).trim(),n:!r[3]})))});
let Q=null;const view=own=>Object.assign(copy(H),copy(own||Q.own));
const num=v=>+v||0;
function apply(v,g){W=v;GUEST=g||'';D.BG.my=[W.bgm,'',2,1,0,'#8fc7e8'];
  Object.assign(U0,{sk:D.SK[W.skin]?W.skin:'sky',cnt:[num(W.today),num(W.total)],tt:W.tt,td:W.td,it:W.it,n:W.n,sx:W.sx,by:W.by,bgm:['my']})}
function init(S){ST=S;if(!S.cy||!S.cy.cnt)S.cy=Object.assign(defaults(),S.cy);if(!S.cyg||!S.cyg.gb)S.cyg=guests();H=S.cy;Q=S.cyg;
  Object.values(S.opt||{}).forEach(o=>delete o.who);if(window.CYX&&CYX.init)CYX.init(S);apply(H)}
const cover=(m,x,y,w,h)=>{const k=Math.max(w/m.width,h/m.height),sw=w/k,sh=h/k;lu(()=>K.c().drawImage(m,(m.width-sw)/2,(m.height-sh)/2,sw,sh,x,y,w,h))};
/* 재생기: 제목만 */
const pl0=M.pl;M.pl=(k,x,y,t,C)=>{if(k!=='my')return pl0(k,x,y,t,C);lb(()=>rr(x,y,146,66,4,'#e3e6e8','#777',1));q('♬',x+7,y+15,13,700,'#2a9ac0');q('배경음악',x+22,y+15,12);lb(()=>rr(x+1,y+21,144,20,0,C||'#238db3'));
  clip(x+4,y+21,138,20,0,()=>{const s=W.bgm,w=tw(s,13,400)+50,d=t<1.2?0:(t-1.2)*32%w;[0,1].forEach(i=>tl(s,x+7-d+i*w,y+36,13,400,'#fff'))});
  const B=(X,w)=>rr(X,y+46,w,15,2,'#fff','#999',1),V=y+53.5,tri=(a,d)=>{const g=K.c();g.beginPath();g.moveTo(a,V-4);g.lineTo(a+6*d,V);g.lineTo(a,V+4);g.closePath();g.fillStyle='#222';g.fill()};
  lu(()=>{B(x+6,17);rr(x+10,V-4,1.5,8,0,'#222');tri(x+19,-1);B(x+26,17);rr(x+31,V-3.5,7,7,0,'#222');B(x+46,17);tri(x+50,1);rr(x+58,V-4,1.5,8,0,'#222');rr(x+68,V-1,36,2,0,'#bbb');cir(x+86,V,4.5,'#777');B(x+109,31)});q('LIST',x+124.5,y+58,11.5,400,'#333','center')};
/* 내 홈피는 고친 값, 친구 홈피는 원래 값 */
const data=u=>{if(u.id===MY)return W;const il=M.il(u).length,d=u.dy.length,g=u.gb.length,news=M.news(u).map(n=>({k:n[0],x:I.cut(T(n[1]),0,13,210),n:n[2]<1}));
  return{bgm:D.BG[u.bgm[0]][0],link:'http://www.cyworld.com/'+u.id,news,cnt:{dy:[1,d],pt:[0,u.pt.length],bd:[0,u.bd.length],gb:[1,g]},scrap:u.pt.length,fav:il,
    rank:[['액티브',u.pt.length+u.bd.length+d],['페이머스',u.cnt[1]],['프렌들리',il*10+g],['카르마',D.RV.filter(r=>r[0]===u.id).length],['카인드',u.pt.reduce((n,p)=>n+p[6].length,0)]].map(r=>({n:r[0],v:r[1]}))}};
/* 오른쪽 칸: 줄 이름·숫자(5개까지), 스크랩·즐겨찾기 */
const side=(u,t,V)=>{const X=862,Y=36;lb(()=>{const g=K.c().createLinearGradient(0,Y,0,Y+18);g.addColorStop(0,'#777');g.addColorStop(1,'#444');rr(X,Y,146,18,2,g,'#222',1);rr(X,Y+21,146,151,0,'rgba(255,255,255,.92)')});q('CYWORLD HOME ▸▸',X+73,Y+13,12,700,'#fff','center');
  V.rank.slice(0,5).forEach((r,i)=>{const y=Y+41+i*17,[max,col]=RK[i];tl(r.n,X+8,y,12,400,TL,'left',50);lb(()=>{rr(X+56,y-7,36,5,0,'#d0d0d0');rr(X+56,y-7,36*Math.max(.06,Math.min(1,num(r.v)/max)),5,0,col)});q('↑',X+99,y,12,700,'#e02020','center');tl(String(num(r.v)),X+107,y,12,400,TL,'left',36)});
  lb(()=>[Y+118,Y+143].forEach(y=>{for(let i=0;i<130;i+=4)rr(X+8+i,y,2,1,0,'#999')}));tl('스크랩 '+num(V.scrap)+' 즐겨찾기 '+num(V.fav),X+8,Y+135,12,400,TL,'left',132);
  lb(()=>{rr(X,Y+176,90,21,2,'#ffd34d','#9a7a20',1);rr(X+92,Y+176,54,21,2,'#ffd34d','#9a7a20',1)});q('내 미니홈피 가기',X+45,Y+191,11,400,'#333','center');q('로그아웃',X+119,Y+191,11,400,'#333','center');M.pl(u.id===MY?'my':u.bgm[0],X,Y+206,t,M.tb(u))};
M.hp=(u,t,o)=>{o=o||{};const V=data(u),C=M.tb(u),on=o.ld||(()=>1),sk=o.sk||u.sk,bk=D.SK[sk].bk;M.tile(sk,0,0,1018,597);if(!on(0))return;G({dy:-18},()=>{
  lb(()=>{rr(14,36,766,548,9,bk,'rgba(0,0,0,.28)',1);const g=K.c();g.save();g.strokeStyle='#fff';g.setLineDash([5,4]);g.beginPath();g.roundRect(19.5,41.5,755,537,6);g.stroke();g.restore();rr(26,48,742,524,6,'#e6e7e8','#8a9296',1)});
  q('TODAY',62,70,12,400,'#666');tl(String(u.cnt[0]),105,70,12,700,'#e8542c');const tx=Math.max(130,113+tw(String(u.cnt[0]),12,700));q('|  TOTAL',tx,70,12,400,'#888');tl(u.cnt[1].toLocaleString('en-US'),tx+52,70,12,400,'#666','left',Math.max(20,228-tx-52));
  const td=D.TD[u.ti]||{},tt=u.tt;let x=236;if(td.a){q(td.a,x,71,14,700,td.c);x+=tw(td.a,14,700)+6}tl(tt,x,71,14,700,C,'left',300);if(td.b)q(td.b,x+Math.min(300,tw(tt,14,700))+6,71,14,700,td.c);tl(V.link,756,70,12,400,GY,'right',230);
  lb(()=>{rr(37,78,186,483,7,'#e9eaeb','#6e7478',1);rr(44,85,172,469,5,'#fff');rr(235,78,522,483,7,'#fff','#6e7478',1)});
  const X=51,w=158;if(on(1)){const m=u.id===MY&&(GUEST&&K.O.img['cy-'+GUEST+'-me']||K.O.img['cy-me']);if(m)cover(m,X,92,w,120);else if(/^r:/.test(u.ph))clip(X,92,w,120,4,()=>M.room(u,-150,-5,t,{r:u.ph==='r:pinkroom'?u.rm:{sc:u.ph.slice(2),wl:'cream',fl:'wood',it:[],mx:248,my:222}}));else im(u.ph,'대표 사진',X,92,w,120)}lb(()=>{for(let i=0;i<w;i+=4)rr(X+i,216,2,1,0,'#777')});lb(()=>rr(X,221,w,22,4,'#fff','#9aa0a3',1));q('TODAY IS..',X+8,236,12,700,'#2a9ac0');M.face(u.td,X+83,224);q(D.MO[u.td][0],X+103,236,13);
  if(on(2))u.it.split('\n').slice(0,8).forEach((l,i)=>tl(l,X,264+i*20,13,400,'#555','left',w));q('▸',X,440,12,400,'#f07818');q('HISTORY',X+10,440,12,400,'#333');lb(()=>{for(let i=0;i<w;i+=4)rr(X+i,447,2,1,0,'#777')});
  const n=Math.min(90,tw(u.n,13,700));tl(u.n,X,467,13,700,'#1d3b7c','left',90);lb(()=>rr(X+n+4,456,14,14,3,'#fff','#888',1));q(u.sx==='남'?'♂':'♀',X+n+11,467,12,400,'#f07818','center');tl(u.by,X+n+22,467,12,400,'#444','left',w-n-22);tl((V.link.replace(/\/+$/,'').split('/').pop()||u.id)+'@cyworld.example',X,486,11.5,400,GY,'left',w+8);
  lb(()=>{rr(100,500,33,22,4,'#fff','#777',1);rr(51,519,158,29,4,'#eee','#777',1);rr(51,498,50,24,4,'#eee','#777',1);rr(51.6,518,48.8,6,0,'#eee')});q('홈주인',76,513,12.5,400,'#222','center');q('나',116,514,12.5,400,'#777','center');const SY=524;bx(55,SY,150,20,'#9fdcf2','#7f9db9');q('★일촌 파도타기',59,SY+15,12.5);lu(()=>{rr(187,SY+2,16,16,2,'#c3d3fd','#98b0ea',1);line([[191,SY+8],[195,SY+12],[199,SY+8]],'#4d6185',2)});
  if(o.r&&on(3))clip(236,79,520,481,6,()=>o.r(245,100,502,C));
  lu(()=>[122,151,462,491].forEach(y=>{const g=K.c().createLinearGradient(0,y+3,0,y+8);[[0,'#888'],[.4,'#fff'],[1,'#777']].forEach(a=>g.addColorStop(...a));cir(219,y+5.5,4,null,'#777',1.5);cir(239,y+5.5,4,null,'#777',1.5);rr(218.5,y+3,21,5,2.5,g,'#777',.8)}));
  NAV.forEach((nm,i)=>{const a=(o.tab||0)===i,y=94+i*31,pk=o.pk&&o.pk[0]===i?o.pk[1]:0;lb(()=>{const g=K.c();g.beginPath();g.roundRect(a?774:780,y,a?71:67,28,[0,6,6,0]);g.fillStyle=a?'#fff':C;g.fill();g.strokeStyle='rgba(0,0,0,.35)';g.stroke();if(pk>.3){g.fillStyle='rgba(255,255,255,.3)';g.fill()}});q(nm,a?810:813,y+19,13,a?700:400,a?'#333':'#fff','center')});
  lb(()=>rr(24,590,o.own===0?262:196,16,0,'rgba(255,255,255,.8)'));q(o.own===0?'즐겨찾기 | 일촌 신청 | 쪽지 보내기 | 창 닫기':'즐겨찾기 추가 | 주소 복사 | 창 닫기',32,602,12);
  if(on(4))side(u,t,V);
  if(o.sel!=null&&o.sel>=0){const L=M.il(u),n=L.length+1;lb(()=>rr(55,SY-n*19-2,190,n*19+2,0,'#fff','#444',1));L.forEach((l,i)=>{const y=SY-n*19+i*19;if(o.sel===i+1)lb(()=>rr(56,y-1,188,19,0,'#316ac5'));tl(T(M.U(l[0]).n)+' ('+T(l[1])+')',61,y+13,12.5,400,o.sel===i+1?'#fff':TL)});q('▶ 랜덤 파도타기',61,SY-6,12.5)}})};
/* 홈 오른쪽: 새 소식(5개까지), 글 숫자, 미니룸(사진을 넣으면 사진) */
M.home=(u,t,o)=>(x,y,w,C)=>{o=o||{};const V=data(u),on=o.ld||(()=>1);q('Updated news',x,y,13,700,BU);q('TODAY STORY',x+tw('Updated news',13,700)+7,y,10,400,'#aaa');bx(x,y+6,w,1,'#d3dbdf');
  if(on(4))V.news.slice(0,5).forEach((n,i)=>{const Y=y+24+i*20;M.bdg(n.k,x,Y);tl(n.x,x+34,Y,13,400,TL,'left',215);if(n.n)M.nn(x+38+Math.min(215,tw(n.x,13,400)),Y);M.ln(x,Y+5,270)});
  if(on(5))[['다이어리','dy'],['사진첩','pt'],['게시판','bd'],['방명록','gb']].forEach(([s,k],i)=>{const X=x+290+(i%2)*110,Y=y+34+Math.floor(i/2)*28,c=V.cnt[k];bx(X-6,Y-18,110,28,'#fafafa','#cfd6d9');q(s,X,Y,13);tl(num(c[0])+'/'+num(c[1]),X+62,Y,13,400,'#888','left',24);if(num(c[0]))M.nn(X+87,Y)});
  q('Mini Room',x,y+146,13,700,BU);q('EXPRESS YOURSELF',x+tw('Mini Room',13,700)+7,y+146,10,400,'#aaa');tl(u.n+'의 미니룸',x+w,y+146,13,700,BU,'right',220);bx(x,y+152,w,1,'#d3dbdf');const ry=y+158;
  if(on(6)){bx(x+10,ry,482,262,'#fff','#c5cdd1');const m=u.id===MY&&K.O.img['cy-room'];if(m)cover(m,x+11,ry+1,480,260);else M.room(u,x+11,ry+1,t,{say:o.say&&on(7)?o.say:0,ps:o.ps});
    if(o.own!==0){let X=x+w-8;['미니룸 꾸미기','미니미 꾸미기'].forEach(s=>{q(s,X,ry+278,12,400,TL,'right');X-=tw(s,12,400)+9;q('▸',X,ry+278,12,400,'#f07818');X-=12})}
    q('What friends say',x,ry+301,13,700,BU);tl('한마디로 표현해봐~',x+tw('What friends say',13,700)+8,ry+301,12,400,'#555')}};

/* 방명록·일촌평(cy-guest): 원래 시간표·자리 그대로, 글은 편집칸 목록. 맨 위 글을 쳐서 올림 */
const {press}=K,{opt}=IG,{type}=RMO;
/* 누구의 미니홈피 고르기는 없앰(사용자 요청) */
K.clips.forEach(c=>{if(/^cy-/.test(c.id))c.opts=(c.opts||[]).filter(o=>o.k!=='who')});
const who=n=>D.U.find(u=>u.n===n)||FRIEND;
const face=(e,x,y)=>{const m=K.O.img['cy-gb-'+e.id];if(m)cover(m,x+4,y+32,62,90);else{M.mini(who(e.name).mm,x+5,y+33,1,0)}};
const gitem=(e,x,y,w,C)=>{bx(x,y,w,24,'#f2f5f6','#d3dbdf');tl('NO.'+e.no,x+7,y+16,12,400,'#888','left',40);tl(e.name,x+52,y+16,13,700,C,'left',90);tl('('+e.date+')',x+148,y+16,12,400,GY,'left',w-156);bx(x+4,y+32,62,90,'#fff','#e0e4e6');face(e,x,y);
  e.x.split('\n').slice(0,4).forEach((l,i)=>tl(l,x+80,y+50+i*22,13.5,400,TL,'left',w-90));if(e.re){bx(x,y+130,w,26,'#f2f5f6');tl(W.n,x+8,y+147,13,400,C,'left',60);tl(': '+e.re,x+16+Math.min(60,tw(W.n,13,400)),y+147,13,400,TL,'left',w-90)}};
const guest=K.clips.find(c=>c.id==='cy-guest');
guest.draw=t=>{SF.setDK(0);apply(view(),'g');G({dx:20,dy:20},()=>{const u=U0,rv=opt('do')==='r',a=.7,b=rv?2.6:3.3,on=t>b+.15;M.gu=u;
  if(rv){const L=Q.ic,e=L[0],s=e?e.x:'';M.hw(()=>M.hp(u,t+3,{own:0,r:(x,y,w,C)=>{const room=GUEST&&K.O.img['cy-room'];if(room)cover(room,x+61,y-10,480*.79,260*.79);else M.room(u,x+61,y-10,t,{z:.79});M.h4('What friends say',x,y+218,w,M.BU,'한마디로 표현해봐~');bx(x,y+232,w,36,'#f2f5f6');q('일촌평',x+8,y+255,13);M.box(x+56,y+239,w-116,22);
      if(!on){const now=type(s,t,a,1.4);tl(now,x+62,y+255,13,400,TL,'left',w-130);if(t%1<.55)lu(()=>rr(x+63+Math.min(w-130,tw(now,13,400)),y+242,1,16,0,'#000'))}M.bt('확인',x+w-52,y+238,46,press(t,b),1);
      (on?L:L.slice(1)).forEach((r,i)=>{const Y=y+292+i*24;if(on&&!i&&t<b+1.6)lb(()=>rr(x,Y-16,w,22,0,'#fff2cf'));const z='· '+r.x,zw=Math.min(320,tw(z,13.5,400)),nm='('+r.name+')';tl(z,x+2,Y,13.5,400,TL,'left',320);tl(nm,x+8+zw,Y,13,400,C,'left',140);if(r.n)M.nn(x+14+zw+Math.min(140,tw(nm,13,400)),Y);M.ln(x,Y+7,w)})}}));
    R.mouse(t,M.up([[0,560,300],[.5,520,364],[b,724,378,1],[b+1.4,600,520]]));return}
  const L=Q.gb,e=L[0],s=e?e.x:'',now=type(s,t,a,2.3).split('\n').slice(0,4);M.hw(()=>M.hp(u,t+3,{tab:5,own:0,r:(x,y,w,C)=>{const total=num(W.cnt.gb[1]);M.h4('방명록',x,y,w,C,String(on?total:Math.max(0,total-1)));bx(x,y+16,w,124,'#f2f5f6');bx(x+8,y+24,62,90,'#fff','#e0e4e6');if(e)face(e,x+4,y-8);M.box(x+82,y+24,w-92,84);
    if(!on){now.forEach((l,i)=>tl(l,x+90,y+44+i*21,13.5,400,'#222','left',w-108));if(t%1<.55)lu(()=>rr(x+92+Math.min(w-108,tw(now[now.length-1],13.5,400)),y+31+(now.length-1)*21,1,16,0,'#000'))}bx(x+w-142,y+117,12,12,'#fff','#888');q('비밀로 하기',x+w-124,y+128,13);M.bt('확인',x+w-50,y+112,42,press(t,b),1);
    let Y=y+152;(on?L:L.slice(1)).forEach((g,i)=>{const it=on&&!i&&t<=b+1.5?{...g,re:''}:g;gitem(it,x,Y,w,C);Y+=g.re?168:140})}}));
  R.mouse(t,M.up([[0,560,300],[.5,520,190],[b,728,251,1],[b+1.4,640,420]]))})};
const R=RMO;

/* ── 편집칸 ── */
const el=(t,c,s)=>{const e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e};
/* 고른 화면에 필요 없는 탭은 띄우지 않음. 탭 줄은 kakao/studio.js 가 늦게 만들 수 있음 */
let shown='',ilchon=false;
function tabs(id){shown=id;const bar=document.querySelector('.ps-side .ps-seg');if(!bar)return;const L=['화면','기본','사진','영상','설정'].concat({'cy-open':['게시글'],'cy-guest':ilchon?['댓글']:[],'cy-photo':['게시글'],'cy-photo2':['게시글'],'cy-photo3':['게시글'],'cy-photo4':['게시글'],'cy-diary':['다이어리'],'cy-note':['쪽지'],'cy-ilchon':['일촌']}[id]||[]);let lost=0;
  [...bar.children].forEach(b=>{const ok=L.includes(b.textContent);b.style.setProperty('display',ok?'':'none',ok?'':'important');if(!ok&&b.classList.contains('on'))lost=1});if(lost)bar.firstChild.click()}
new MutationObserver((m,ob)=>{if(shown&&document.querySelector('.ps-side .ps-seg')){ob.disconnect();tabs(shown)}}).observe(document.querySelector('.ps-side'),{childList:true,subtree:true});
let ST=null;
window.CYX={U0,MY,FRIEND,cover,view,apply,noframe:()=>H.frame==='n'};
Object.defineProperty(CYX,'H',{get:()=>H});Object.defineProperty(CYX,'S',{get:()=>ST});
window.SCRP=function(api){
  if(window.CYFILM)CYFILM(api);
  const id=api.cur.c.id,post=document.getElementById('cyNews'),cm=document.getElementById('cyCm');post.innerHTML='';cm.innerHTML='';const $=i=>document.getElementById(i),dyb=$('cyDy'),ntb=$('cyNt'),ilb=$('cyIl'),setb=$('cySet');dyb.innerHTML=ntb.innerHTML=ilb.innerHTML=setb.innerHTML='';ilchon=id==='cy-guest'&&(api.S.opt[api.cur.k]||{}).do==='r';tabs(id);setTimeout(()=>tabs(api.now().c.id),60);
  const base=api.texts,pics=document.getElementById('pics');base.innerHTML='';pics.innerHTML='';
  let done=()=>{};const redraw=()=>{done();init(api.S);api.keep();api.later()},again=()=>{done();init(api.S);api.keep();api.fields();api.later()};
  const input=(name,o,k,n,area)=>{const l=el('label','',name),i=el(area?'textarea':'input');if(area)i.rows=3;i.value=o[k];i.setAttribute('data-nokeep','');i.autocomplete='off';if(n)i.inputMode='numeric';i.oninput=()=>{if(n)i.value=i.value.replace(/\D/g,'').slice(0,n);o[k]=i.value;redraw()};l.append(i);return l};
  /* 내 댓글 칸의 이름: 비우면 미니홈피 주인 이름 */
  const nm=c=>{const l=input('이름',c,'n');l.querySelector('input').placeholder='비우면 내 이름';return l};
  const select=(name,o,k,list,re)=>{const l=el('label','',name),s=el('select');s.setAttribute('data-nokeep','');list.forEach(p=>{const x=el('option','',p[1]);x.value=p[0];s.append(x)});s.value=o[k];s.onchange=()=>{o[k]=s.value;re?again():redraw()};l.append(s);return l};
  const check=(name,o,k)=>{const l=el('label','xk'),i=el('input');i.type='checkbox';i.checked=!!o[k];i.setAttribute('data-nokeep','');i.onchange=()=>{o[k]=i.checked;redraw()};l.append(i,' '+name);return l};
  const card=(box,rows)=>{const d=el('div','xc');d.append(...rows);box.append(d)};
  const group=(box,title,rows)=>{box.append(el('h4','',title));card(box,rows)};
  const pair=(a,b)=>{const d=el('div','dcr c2');d.append(a,b);return d};
  const list=(box,title,arr,rows,make,max)=>{box.append(el('h4','',title+' ('+arr.length+(max?'/'+max:'')+')'));
    arr.forEach((it,i)=>{const ops=el('div','ops');[['u','↑'],['d','↓'],['x','✕ 삭제']].forEach(([a,s])=>{const k=el('button','xb',s);k.type='button';k.setAttribute('data-a',a);if(a!=='x')k.setAttribute('aria-label',a==='u'?'위로':'아래로');
      k.onclick=()=>{if(a==='x')arr.splice(i,1);else{const j=a==='u'?i-1:i+1;if(j<0||j>=arr.length)return;arr[i]=arr[j];arr[j]=it}again()};ops.append(k)});card(box,rows(it).concat(ops))});
    if(!max||arr.length<max){const a=el('button','addc','+ 추가');a.type='button';a.onclick=()=>{arr.push(make());again()};box.append(a)}};
  /* 기본 탭: 미니홈피와 방명록이 같음. O=고치는 값 */
  const basic=O=>{
  group(base,'테마',[select('테마',O,'skin',Object.keys(D.SK).map(k=>[k,D.SK[k].n]))]);
  group(base,'미니홈피',[input('이름(제목)',O,'tt'),input('링크',O,'link'),pair(input('투데이',O,'today',6),input('토탈',O,'total',9))]);
  group(base,'프로필',[select('TODAY IS',O,'td',Object.keys(D.MO).map(k=>[k,D.MO[k][0]])),input('소개글',O,'it',0,true),input('이름',O,'n'),select('성별',O,'sx',[['여','여'],['남','남']]),input('생년월일',O,'by')]);
  group(base,'배경음악',[input('제목',O,'bgm')]);
  group(base,'새 글 / 전체 숫자',[['다이어리','dy'],['사진첩','pt'],['게시판','bd'],['방명록','gb']].map(([s,k])=>pair(input(s+' 새 글',O.cnt[k],0,3),input(s+' 전체',O.cnt[k],1,4))));
  list(base,'싸이월드 홈',O.rank,r=>[pair(input('이름',r,'n'),input('↑ 숫자',r,'v',6))],()=>({n:'새 항목',v:'0'}),5);
  group(base,'스크랩 · 즐겨찾기',[pair(input('스크랩',O,'scrap',5),input('즐겨찾기',O,'fav',5))]);
  };
  if(id==='cy-open'){basic(H);
  setb.append(select('인터넷 창',H,'frame',[['','보이기'],['n','숨기기']]));
  list(post,'새 소식',H.news,n=>[select('종류',n,'k',[['dy','일기'],['gb','방명'],['pt','사진']]),input('내용',n,'x'),check('N 표시',n,'n')],()=>({k:'dy',x:'',n:true}),5);
  group(pics,'사진',[api.file('cy-me','내 프로필 사진'),api.file('cy-room','미니룸 사진·영상',null,1)]);return}
  /* 다른 화면: 미니홈피 값을 물려받고, 여기서 고친 칸만 그 화면에 따로 담음(미니홈피는 안 바뀜) */
  const Z=CYX.X,guestIs=id==='cy-guest',key=guestIs?'g':id.slice(3),own=guestIs?Q.own:(Z.own[id]=Z.own[id]||{}),O=view(own),rv=((api.S.opt[api.cur.k]||{}).do)==='r';let before=JSON.stringify(O);
  done=()=>{const was=JSON.parse(before);Object.keys(O).forEach(k=>{if(JSON.stringify(O[k])!==JSON.stringify(was[k]))own[k]=copy(O[k])});before=JSON.stringify(O)};
  basic(O);
  group(pics,'내 사진',[api.file('cy-'+key+'-me','내 프로필 사진')]);
  if(guestIs){
    if(rv){list(cm,'일촌평',Q.ic,r=>[input('내용',r,'x'),input('이름',r,'name'),check('N 표시',r,'n')],()=>({x:'',name:'새 일촌',n:true}));return}
    list(pics,'방명록 글',Q.gb,g=>[api.file('cy-gb-'+g.id,'상대 프로필 이미지'),pair(input('넘버',g,'no',5),input('이름',g,'name')),input('날짜',g,'date'),input('멘트',g,'x',0,true),input('답글 (안 써도 됨)',g,'re')],()=>({id:++Q.seq,no:String(num(Q.gb[0]&&Q.gb[0].no)+1),name:'새 친구',date:'2006.12.29 12:00',x:'',re:''}))}
  else if(/^cy-photo/.test(id)){const P=Z['ph'+id.slice(8)]||Z.ph;
    if(id!=='cy-photo'){const del=document.createElement('button'),n=+id.slice(8);del.type='button';del.className='xb';del.textContent='✕ 이 사진첩 삭제';
      del.onclick=()=>{if(!confirm('이 사진첩을 지울까요?'))return;Z.al=(Z.al||[]).filter(k=>k!==n);delete Z['ph'+n];delete Z.own[id];H.film=(H.film||['cy-open','cy-photo']).filter(k=>k!==id);H.hold=[];api.keep();IOS26.pick(IOS26.ALL.find(s=>s.c.id==='cy-photo'),1)};post.append(del)}

    if(!P.fd)P.fd=D.FD.map(n=>({id:++Z.seq,n}));
    if(!P.lst)P.lst=[];if(!P.first)P.first='post';if(id!=='cy-photo'&&P.first==='list')P.first='only';
    /* 기본 탭(사용자 요청): 제목 옆 '전체 N' 숫자와, 왼쪽에서 고른 카테고리 */
    const fd=P.fd||(P.fd=D.FD.map(n=>({id:++Z.seq,n})));
    if(P.all==null)P.all=P.total;
    group(base,'사진첩',[input('전체 숫자',P,'all',4),select('카테고리',P,'sel',[['','전체 보기']].concat(fd.map(e=>[String(e.id),e.n||'(이름 없음)'])))]);
    base.prepend(base.lastChild.previousSibling,base.lastChild);
    if(!fd.some(e=>String(e.id)===P.sel))P.sel='';
    const cats=fd.map(e=>[String(e.id),e.n||'(이름 없음)']),c0=cats[0]?cats[0][0]:'',c1=cats[1]?cats[1][0]:c0;
    if(!P.cat)P.cat=c0;P.lst.forEach(e=>{if(!e.cat)e.cat=c1});
    group(post,'처음 화면',[select('사진첩 열면',P,'first',id==='cy-photo'?[['post','글 바로'],['list','목록 뒤에 글'],['only','목록만']]:[['only','목록만'],['post','글 바로']])]);
    group(post,'글',[input('게시글 제목',P,'title'),select('카테고리',P,'cat',cats),pair(input('번호',P,'no',4),input('장수',P,'total',4)),input('내용',P,'body',0,true),check('마지막에 스크랩 누르기 (영상)',P,'scrap')]);
    list(post,'사진',P.pics,e=>[api.file('cy-ph-'+e.id,'사진')],()=>({id:++Z.seq,def:''}));
    /* 내 댓글(사용자 요청): 영상에서 직접 치고, 등록하거나 등록 직전에 지움 */
    list(post,'댓글',P.cms,c=>{const mine=check('내 댓글 (영상에서 직접 치기)',c,'me'),box=mine.querySelector('input'),on=box.onchange;box.onchange=()=>{on();again()};if(c.me&&!c.end)c.end='add';if(c.me&&c.n==='새 친구')c.n='';
      return c.me?[mine,nm(c),select('치고 나서',c,'end',[['add','등록하기'],['del','지우기']]),input('댓글',c,'x')]:[mine,input('이름',c,'n'),input('댓글',c,'x')]},()=>({n:'새 친구',x:''}),4);
    list(post,'목록의 다른 칸',P.lst,e=>[input('제목',e,'t'),select('카테고리',e,'cat',cats),api.file('cy-ls-'+e.id,'작은 사진')],()=>({id:++Z.seq,t:'',def:'',cat:P.sel||c1}),8);
    list(post,'폴더',P.fd,e=>[input('폴더 이름',e,'n')],()=>({id:++Z.seq,n:'새 폴더'}),12)}
  else if(id==='cy-diary'){const d=Z.dy,nums=(a,b,u)=>Array.from({length:b-a+1},(_,i)=>[String(a+i),(a+i)+u]);d.d=String(Math.min(+d.d,CYX.dim(+d.y,+d.m)));
    group(dyb,'날짜',[select('년도',d,'y',nums(2000,2010,'년'),1),select('월',d,'m',nums(1,12,'월'),1),select('날짜',d,'d',nums(1,CYX.dim(+d.y,+d.m),'일'))]);
    group(dyb,'기분 · 날씨',[select('기분',d,'mood',Object.keys(D.MO).map(k=>[k,D.MO[k][0]])),select('날씨',d,'we',Object.keys(D.WE).map(k=>[k,D.WE[k]]))]);
    group(dyb,'일기',[input('코멘트',d,'x',0,true)])}
  else if(id==='cy-note'){const n=Z.nt;
    group(ntb,'받은 쪽지',[api.file('cy-nt-face','프사'),input('보낸 사람 이름',n,'from'),input('시간',n,'time'),input('내용',n,'x',0,true)]);
    group(ntb,'답장 (영상에서 침)',[input('답장 내용',n,'re',0,true)])}
  else if(id==='cy-ilchon'){const I=Z.il,title=(l,t)=>{l.firstChild.textContent=t;return l};
    const a=input('',I,'nk'),b=input('',I,'mk'),names=()=>{title(a,(I.name||'상대')+'님은 나의');title(b,'나는 '+(I.name||'상대')+'님의')},nm=input('상대 이름',I,'name'),i=nm.querySelector('input'),f=i.oninput;i.oninput=()=>{f();names()};names();
    group(ilb,'상대',[api.file('cy-il-face','상대 프사'),nm]);group(ilb,'일촌명',[a,b,input('남길 말',I,'msg')])}
};
window.SCRP.init=init;
})();

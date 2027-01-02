/* 하두리 메인·사진첩·사진 보기 화면과 편집 탭(사용자 요청). oldweb/lib 는 복사본이라 고치지 않고 여기서 머리(M.head)와 메인 그림을 바꿔 끼운다.
   값은 S.hd, 사진은 'rm-hd-번호' 로 shell.js 가 저장한다. shell.js 앞에 불러온다. */
(function(){
const {G,rr,line,tw,clip,press}=K,I=IG,{lb,lu}=I,R=RMO,{im,bx,q}=R,D=HDD,M=HDMO,{TL,GY,NV,LK,BU,OR}=M;
const user=id=>D.U.find(u=>u.id===id);
let H,S,OV=null; /* OV: 이어붙인 영상에서 화면에 덮어쓰는 값 {y 스크롤, nopop, from 커서 처음 자리, dn 사진 눌림} */
const ov=(k,v)=>OV&&OV[k]!=null?OV[k]:v;
function defaults(){
  const hot=[...D.P].sort((a,b)=>b.rc-a.rc),nw=[...D.P].sort((a,b)=>b.t-a.t);let no=0;
  const ph=p=>({id:++no,n:user(p.u).n,g:user(p.u).g,s:p.s,def:p.src});
  const d={kw:'얼짱각도 앞머리 브이 염색',login:false,uid:'',pw:'',nick:'딸기우유맛',memo:'2',friends:'4',today:'128',
    star:ph(hot[0]),pop:hot.slice(1,7).map(ph),nw:nw.slice(0,10).map(ph),me:{id:'me',def:'star1'},
    top:[...D.U].sort((a,b)=>b.vs-a.vs).slice(0,8).map(u=>({n:u.n,g:u.g,v:String(u.vs)})),
    on:D.U.filter(u=>u.st==='on').slice(0,6).map(u=>({n:u.n,g:u.g})),
    notice:D.N.map(n=>n[1].replace(/^\[.*?\] /,'')),
    rooms:D.R.slice(0,6).map(r=>({n:r[1],c:r[3].length+'/'+r[4],ic:r[2]==='화상'?'cam':'talk'})),
    board:D.BP.filter(p=>p.b==='free').sort((a,b)=>b.t-a.t).slice(0,6).map(p=>p.s)};
  const me=user('pretty'),mine=D.P.filter(p=>p.u==='pretty').sort((a,b)=>b.t-a.t);
  d.q='';
  d.al={nick:me.n,msg:me.dm,sex:'여자',age:String(me.ag),area:me.lo,hobby:me.hb,today:String(me.td),total:String(me.vs),def:'pretty1'};
  d.ph=mine.map(p=>({id:++no,s:p.s,v:String(p.v),rc:String(p.rc),def:p.src}));
  d.rd={title:'',text:mine[0].x,date:'04.12.29 14:20',v:String(mine[0].v+1),rc:String(mine[0].rc),cc:'',photos:[{id:++no,def:''}],
    cms:[['별빛소녀','f','퍼가요~♡','12.29 14:41'],['★테리우스★','m','헉 연예인인줄 -_-;;','12.29 15:02'],['귀여운토끼','f','눈이 진짜 크다 @_@','12.29 15:10']].map(c=>({n:c[0],g:c[1],x:c[2],d:c[3],re:false}))};
  d.vid={rc:true,save:false,write:true,x:'와~ 넘 이뻐여 ^^b 추천 꾸욱!!',re:'감사합니당~ ^^* 답방 갈게여!!'};
  d.cam={pop:true,you:'귀여운토끼',msg:user('bunny').dm,cam:true,mic:true,x:226,y:126,mouse:'',
    rooms:D.R.map(r=>({n:r[1],c:r[3].length+'/'+r[4],ic:r[2]==='화상'?'mic':'talk'})),
    chat:[['sys','화상채팅을 신청했습니다. 상대방의 응답을 기다립니다.'],['sys','화상채팅이 연결되었습니다.'],['you','오 캠 켜졌당!! ㅎㅇㅎㅇ'],['me','하이룽~ 화면 잘 보여여??'],['you','넹 완전 잘보여여~ 브이 해주세염!'],['me','ㅋㅋㅋ 님두 브이~!']].map(c=>({w:c[0],x:c[1]}))};
  d.film=['hd-album','hd-read'];
  d.seq=no;return d}
function init(s){S=s;if(!s.hd||!s.hd.rd||!s.hd.cam)s.hd=Object.assign(defaults(),s.hd);H=s.hd;if(!H.film)H.film=['hd-album','hd-read'];const V=H.vid;if(V.btn){V.rc=V.btn==='rc'||V.btn==='both';V.save=V.btn==='save'||V.btn==='both';V.write=V.write==='y';delete V.btn;delete V.from}}

/* ── 그림 ── */
const who=(n,g,x,y,a,m)=>{let w=tw(n,12,700);if(m)w=Math.min(w,m);if(a==='center')x-=(w+11)/2;if(g)M.ic(g,x,y-10);q(n,x+11,y,12,700,LK,'left',m)};
const photo=(e,x,y,w,h)=>{const mine=K.O.img['rm-hd-'+e.id];im(mine?'hd-'+e.id:e.def||'hd-'+e.id,'사진',x,y,w,h)};
/* 게시글·사진첩에 넣은 사진: 직접 써보기의 캠 화질 보정 + 왼쪽 위 하두리 로고(사용자 요청). 넣은 사진이 없으면 기본 그림(이미 입혀져 있음) */
const SHOT=new WeakMap();
const snap=(e,x,y,w,h)=>{const m=K.O.img['rm-hd-'+e.id];if(!m)return photo(e,x,y,w,h);let c=SHOT.get(m);if(!c){c=HC.mk(640,480);HC.draw(c,0,{s:{k:'i',m},sd:7});SHOT.set(m,c)}lu(()=>K.c().drawImage(c,x,y,w,h))};
const thumb=(e,x,y,w)=>{const h=w*.75;lb(()=>rr(x-2,y-2,w+4,h+4,0,'#fff','#9aa9c2',1));photo(e,x,y,w,h);q(e.s,x+w/2,y+h+17,12,400,LK,'center',w+14);who(e.n,e.g,x+w/2,y+h+32,'center',w)};
M.head=(on,me)=>{HDL.draw(K.c(),8,8,168);const r=me?'로그아웃 | 쪽지함 | 공지사항 | 이용안내':'로그인 | 회원가입 | 쪽지함 | 공지사항 | 이용안내';q(r,966,20,12,400,LK,'right');if(me){const w=tw(r,12,400);q('님',958-w,20,12,400,TL,'right');q(me==='my'?H.nick:K.T('별빛소녀'),946-w,20,12,700,TL,'right',300)}
  bx(420,32,80,21,'#fff','#8ba7cf');q('캠사진',426,47,12,400,'#333');lu(()=>line([[486,40],[490,45],[494,40]],'#333',1.6));bx(502,32,190,21,'#fff','#8ba7cf');if(H.q)q(H.q,508,47,12,400,'#333','left',180);M.b('검색',698,32,48,0);q('인기검색어: '+H.kw,966,47,12,400,GY,'right',214);
  lb(()=>rr(8,63,960,27,0,BU,'#1c4a8c',1));['캠 촬영','사진 꾸미기','캠 갤러리','화상채팅','커뮤니티','친구찾기','내 사진첩'].forEach((s,i)=>{const x=8+i*137.1;if(on===i+1)lb(()=>rr(x+.5,63.5,136.5,26,0,'#ffd94a'));if(i)lb(()=>rr(x,63,1,27,0,'#6d9fe0'));q(s,x+68,81,12,700,on===i+1?'#1c3f7c':'#fff','center')})};
function loginBox(){
  lb(()=>{rr(9,99,180,112,0,'#f4f9ff','#3f7fd0',2);rr(10,100,178,21,0,'#dcebfb')});
  if(H.login){q(H.nick+'님 하이~',17,115,12,700,NV,'left',166);photo(H.me,18,129,60,45);q('쪽지 '+H.memo+'통',88,140,12,400,'#000','left',96);q('접속중 친구 '+H.friends+'명',88,156,12,400,'#000','left',96);q('오늘 방문 '+H.today,88,172,12,400,'#000','left',96);M.b('내 사진첩',22,184,76,0,'blu');M.b('로그아웃',106,184,72,0);return}
  q('회원 로그인',17,115,12,700,NV);[['아이디',H.uid],['비밀번호','*'.repeat(Math.min(8,H.pw.length))]].forEach((r,i)=>{q(r[0],16,142+i*24,12);bx(68,127+i*24,62,20,'#fff','#8ba7cf');if(r[1])q(r[1],72,142+i*24,12,400,'#333','left',55)});M.b('로그인',136,128,46,0,'blu',42);q('회원가입 | ID/PW 찾기',99,199,12,400,LK,'center')}
const ban=(a,b,x,y,w,h,c,t)=>{const k=t%2.4>1.2;lb(()=>rr(x,y,w,h,0,k?'#e84a8a':c,'#1c4a8c',1));q(k?b:a,x+w/2,y+h/2+7,w>300?20:13,700,k?'#fff':'#ffe04a','center',w-14)};
const onH=()=>Math.max(150,18*H.on.length+42);
const pageH=()=>Math.max(814,486+onH()+10);
/* on(n): 접속 영상에서 n번째 묶음이 떴는지, ph(n): n번째 사진이 떴는지 */
function home(t,on,ph){
  const bd=b=>D.BP.filter(p=>p.b===b).sort((a,b)=>b.t-a.t),card=(e,x,y,w,i)=>{if(ph(i))thumb(e,x,y,w);else lb(()=>rr(x-2,y-2,w+4,w*.75+4,0,'#e4e4e4','#9aa9c2',1))};
  if(on(0))loginBox();
  if(on(1)){lb(()=>rr(9,220,180,70,0,'#fff4d6','#ff8a1c',2));M.ic('cam',86,225,2);q('캠 촬영하기',99,274,21,700,'#c24a00','center')}
  if(on(2)){M.bx('인기 사용자 TOP 8',8,298,182,180);H.top.forEach((u,i)=>{const y=337+i*18,v=u.v===''?'':Number(u.v).toLocaleString('en-US'),vw=tw(v,12,400);lb(()=>rr(15,y-11,15,13,0,i<3?OR:'#a8b8d0'));q(String(i+1),22.5,y,11,400,'#fff','center');who(u.n,u.g,36,y,0,134-vw);q(v,184,y,12,400,GY,'right')});
    M.bx('지금 접속중',8,486,182,onH());H.on.forEach((u,i)=>{M.ic('on',16,517+i*18);who(u.n,u.g,26,525+i*18,0,148)})}
  if(on(1))ban('이달의 하두리 얼짱 뽑기!!','지금 1위는? '+H.star.n,198,99,562,46,'#1f5fb8',t);
  if(on(2)){lb(()=>rr(198,152,212,206,0,'#fffbe9','#ffb84a',1));lb(()=>rr(203.5,158.5,201,151,0,'#fff','#c98a1c',1));if(ph(0))photo(H.star,204,159,200,150);M.ic('crown',222,320);q('오늘의 얼짱',236,330,12,700);who(H.star.n,H.star.g,308,330,0,88);q(H.star.s,304,348,12,400,GY,'center',200);
    M.bx('인기 캠 사진',417,152,343,252);H.pop.forEach((e,i)=>card(e,436+(i%3)*110,184+Math.floor(i/3)*114,92,i+1))}
  if(on(3)){M.bx('새로 등록된 캠 사진',198,412,562,256);H.nw.forEach((e,i)=>card(e,212+(i%5)*110,444+Math.floor(i/5)*114,92,i+7))}
  if(on(2)){M.bx('공지사항',768,99,200,98);H.notice.forEach((n,i)=>{if(n)q('· '+n,774,138+i*17,12,400,LK,'left',186)});ban('화상채팅 하러 가자~!','지금 7개 방 입장하기',768,204,200,54,'#1a8f86',t+.6);
    M.bx('화상채팅 인기방',768,265,200,138);H.rooms.forEach((r,i)=>{M.ic(r.ic,775,297+i*18);const cw=tw(r.c,12,400);q(r.n,792,306+i*18,12,400,LK,'left',162-cw);q(r.c,962,306+i*18,12,400,GY,'right')});
    M.bx('자유게시판',768,411,200,160);H.board.forEach((s,i)=>{if(s)q('· '+s,774,450+i*19,12,400,LK,'left',186)})}
  if(on(3))[['show','사진 자랑',198],['cam','캠 사진 공유',483]].forEach(b=>{M.bx(b[1],b[2],676,277,130);bd(b[0]).slice(0,5).forEach((p,i)=>{q('· '+p.s,b[2]+7,716+i*18,12,400,LK,'left',215);q('12.'+(29-i),b[2]+270,716+i*18,12,400,GY,'right')})})}

/* ── 메인 화면: 멈춘 그림은 끝까지 한 장, 영상은 접속한 뒤 바닥까지 스크롤 ── */
const VIEW=580,SPD={slow:110,mid:200,fast:340},IN=2,HOLD=1;
const c=K.clips.find(x=>x.id==='hd-open');
const dist=()=>pageH()-VIEW,speed=()=>SPD[(K.O.opt||{}).spd]||SPD.mid;
c.opts=[];
c.plan=()=>IN+HOLD+dist()/speed()+1.2;
Object.defineProperty(c,'box',{get:()=>window.OLDWEB_FRAME?[1040,760]:[977,c.vid?VIEW+1:pageH()],set(){},configurable:true});
c.draw=t=>G({dx:20,dy:14},()=>{const v=c.vid,y=ov('y',v?Math.max(0,Math.min(dist(),(t-IN-HOLD)*speed())):0);
  const full=!v&&!window.OLDWEB_FRAME;
  R.win({t:'하두리 - 웹캠 포털 사이트',u:M.HM,ld:v?Math.min(1,t/IN):1,sy:y/(dist()||1),nb:1,h:full?pageH()+139:undefined},()=>G({dy:-y},()=>{const me=H.login?'my':0;M.head(0,me);home(v?t:4.6,i=>!v||t>.3+i*.18,i=>!v||t>.9+i*.06)}))});

/* ── 사진첩·사진 보기: 멈춘 그림은 맨 위부터 끝까지 한 장 ── */
const num=v=>v===''?'':Number(v).toLocaleString('en-US');
/* 왼쪽 프로필(주인) */
function side(){const a=H.al,X=8;lb(()=>{rr(X,99,190,360,0,'#fff','#6f9bd6',1);rr(X+.5,99.5,189,22,0,'#dcebfb');rr(X+11,132,168,126,0,'#dcebfb')});q(a.nick+'님의 사진첩',X+6,115,12,700,NV,'left',178);photo({id:'pf',def:a.def},X+15,136,160,118);q(a.nick,X+95,276,12,700,TL,'center',180);q(a.msg?'"'+a.msg+'"':'',X+95,294,12,400,'#d0408a','center',180);
  [['성별',a.sex],['나이',a.age?a.age+'살':''],['지역',a.area],['취미',a.hobby]].forEach((r,i)=>{q(r[0],X+10,318+i*18,12,700,NV);q(r[1],X+56,318+i*18,12,400,TL,'left',128)});
  lb(()=>rr(X+1,382,188,22,0,'#fffbe9'));q('오늘',X+24,397,12);q(a.today,X+50,397,12,700,'#e8352c','left',30);q('| 전체',X+80,397,12);q(num(a.total),X+114,397,12,400,'#000','left',72);
  M.b('친구추가',X+14,408,76,0);M.b('쪽지',X+100,408,76,0);M.b('1:1 채팅',X+14,434,76,0);M.b('화상채팅',X+100,434,76,0,'blu')}
const tabs=()=>{['사진첩 ('+H.ph.length+')','프로필','방명록'].forEach((s,i)=>{bx(210+i*114,99,110,27,i?'#eaf2fb':BU,'#a9c4e6');q(s,265+i*114,117,12,i?400:700,i?LK:'#fff','center')});lb(()=>rr(210,126,758,2,0,BU))};
const gender=()=>H.al.sex==='남자'?'m':'f';
function album(dn){side();tabs();q('사진 '+H.ph.length+'장   최신순 | 추천순 | 조회순 | 댓글순',214,148,12);H.ph.forEach((e,i)=>{const X=226+(i%4)*186,Y=168+Math.floor(i/4)*180;lb(()=>rr(X-2,Y-2,164,124,0,!i&&dn?'#ffe9a8':'#fff',!i&&dn?OR:'#9aa9c2',1));snap(e,X,Y,160,120);q(e.s,X+80,Y+137,12,400,LK,'center',174);who(H.al.nick,gender(),X+80,Y+152,'center',150);q('조회 '+e.v+' · 추천 '+e.rc,X+80,Y+167,12,400,GY,'center')})}
const albumH=()=>Math.max(581,H.ph.length?168+Math.floor((H.ph.length-1)/4)*180+182:581);
const endP=()=>174+Math.max(1,H.rd.photos.length)*388-12;
function lay(rows){const e=endP(),first=e+130,input=Math.max(e+126,first+24*(rows-1)+14);return{e,first,input,h:Math.max(581,input+56)}}
/* 게시물 사진: 첫 장을 안 넣었으면 사진첩 첫 사진 */
const big=(p,i,y)=>{const own=K.O.img['rm-hd-'+p.id];snap(own||i||!H.ph[0]?p:H.ph[0],349,y+8,480,360)};
const cm=(c,y)=>{const re=c.re?18:0;if(c.g)M.ic(c.g,222+re,y-10);if(re)q('└',222,y,12,400,GY);q(c.n,234+re,y,12,700,LK,'left',120);q(c.x,360,y,12,400,TL,'left',500);q(c.d,960,y,12,400,GY,'right',84);lb(()=>{for(let i=0;i<744;i+=4)rr(216+i,y+8,2,1,0,'#c4d6ee')});if(c.nw)M.N(366+Math.min(500,tw(c.x,12,400)),y)};
/* o: rows 댓글 줄, added 새로 단 수, rc 추천 더하기, pr 추천 눌림, ps 저장 눌림, typed 치는 글, pk 등록 눌림, t */
function read(o){const d=H.rd,title=d.title||(H.ph[0]?H.ph[0].s:''),L=lay(o.full),e=L.e;side();tabs();
  lb(()=>{rr(210,136,758,2,0,BU);rr(210,138,758,26,0,'#eaf2fb')});q(title,220,155,12,700,'#28467a','left',560);M.N(226+Math.min(560,tw(title,12,700)),155);q(d.date,958,155,12,400,GY,'right',150);
  d.photos.forEach((p,i)=>{const y=174+i*388;lb(()=>{rr(341,y,496,376,0,'#f4f9ff','#6f8fbf',1);rr(348,y+7,482,362,0,'#333')});big(p,i,y)});
  const rc=d.rc===''?'':String(Number(d.rc)+o.rc),cc=(d.cc===''?d.cms.length:Number(d.cc))+o.added;
  q(d.text,589,e+22,12,400,TL,'center',700);/* 조회·추천·댓글 줄과 단추는 사진 가운데(589)에 맞춤(사용자 요청) */
  const s1='조회 '+d.v+'    추천',s3='댓글 '+cc,w1=tw(s1,12,400),w2=tw(rc,12,700),x0=589-(w1+10+w2+10+tw(s3,12,400))/2;q(s1,x0,e+44,12,400,TL);q(rc,x0+w1+10,e+44,12,700,'#e8352c');q(s3,x0+w1+w2+20,e+44,12);M.b('추천하기',481,e+54,84,o.pr||0,'blu');M.b('내 컴퓨터에 저장',575,e+54,122,o.ps||0);
  lb(()=>rr(210,e+90,758,L.input-e-62,0,'#f7fafe','#c4d6ee',1));q('댓글',220,e+108,12);o.rows.forEach((c,i)=>cm(c,L.first+i*24));
  const iy=L.input;bx(300,iy,440,21,'#fff','#8ba7cf');q(H.nick,222,iy+15,12,700,'#28467a','left',74);if(o.typed!=null){q(o.typed,306,iy+15,12,400,'#333','left',425);if(o.t%1<.55)lu(()=>rr(307+Math.min(425,tw(o.typed,12,400)),iy+3,1,14,0,'#000'))}M.b('댓글등록',750,iy-1,76,o.pk||0)}
/* 창에 담기. 창 틀을 끈 멈춘 그림만 끝까지 한 장 */
const win=(v,h,y,p,fn)=>{const full=!v&&!window.OLDWEB_FRAME;R.win({t:H.al.nick+'님의 사진첩 - 하두리',u:M.HM+p,ld:1,sy:y/Math.max(1,h-VIEW),nb:1,h:full?h+139:undefined},()=>G({dy:-y},()=>{M.head(3,'my');fn()}))};
function register(id,name,height,plan,draw){const base=K.clips.find(x=>x.id==='hd-view'),n=Object.assign({},base,{id,name,opts:[],shown:null});
  Object.defineProperty(n,'dur',{value:8,writable:true,configurable:true,enumerable:true});n.plan=plan;
  Object.defineProperty(n,'box',{get:()=>window.OLDWEB_FRAME?[1040,760]:[977,n.vid?VIEW+1:height()],set(){},configurable:true});
  n.draw=t=>G({dx:20,dy:14},()=>draw(t,n.vid));K.clips.push(n)}
register('hd-album','사진첩',albumH,()=>2.2+(albumH()-VIEW)/speed(),(t,v)=>{const h=albumH(),y=ov('y',v?Math.max(0,Math.min(h-VIEW,(t-1)*speed())):0);win(v,h,y,'u/pretty',()=>album(ov('dn',0)))});
/* 영상 시간표 */
const rowsNow=()=>H.rd.cms.length,added=()=>H.vid.write&&H.vid.x?(H.vid.re?2:1):0;
function time(){const V=H.vid,L=lay(rowsNow()+added()),dist=L.h-VIEW,sp=speed(),both=V.rc&&V.save,act=V.rc||V.save,
  A=act?Math.max(0,Math.min(dist,L.e+54-420)):0,T1=1+A/sp,c1=T1+.6,c2=c1+(both?1:0),T2=act?c2+.9:1,T3=T2+(dist-A)/sp,w=V.write&&!!V.x,
  reg=T3+2.5,end=w?reg+(V.re?3:1.8):T3+1.5;return{V,L,dist,sp,A,T1,c1,c2,T2,T3,w,reg,end}}
register('hd-read','사진 보기·댓글',()=>lay(rowsNow()).h,()=>time().end,(t,v)=>{const d=H.rd;
  if(!v){const L=lay(rowsNow());win(0,L.h,0,'u/pretty/p1',()=>read({full:rowsNow(),rows:d.cms,added:0,rc:0}));return}
  const c=time(),V=c.V,s=t,tr=V.rc?c.c1:-9,tsv=V.save?c.c2:-9;
  const y=ov('y',s<c.T1?Math.max(0,Math.min(c.A,(s-1)*c.sp)):Math.max(c.A,Math.min(c.dist,c.A+(s-c.T2)*c.sp))),rows=d.cms.slice();
  let add=0;if(c.w&&s>c.reg+.2){rows.push({n:H.nick,g:'f',x:V.x,d:'12.29 15:30',nw:1});add++;if(V.re&&s>c.reg+1.4){rows.push({n:H.al.nick,g:gender(),x:V.re,d:'12.29 15:31',nw:1,re:1});add++}}
  const typing=c.w&&s>c.T3+.4&&s<c.reg+.2;
  win(1,c.L.h,y,'u/pretty/p1',()=>read({full:rowsNow()+added(),rows,added:add,rc:tr>0&&s>tr+.12?1:0,pr:tr>0?press(s,tr):0,ps:tsv>0?press(s,tsv):0,typed:typing?V.x.slice(0,Math.floor(Math.max(0,s-c.T3-.6)/1.6*V.x.length)):null,pk:c.w?press(s,c.reg):0,t:s}));
  const P=[[0,...ov('from',[560,430])]],e=c.L.e;if(tr>0)P.push([tr,523,e+65-c.A,1]);if(tsv>0)P.push([tsv,636,e+65-c.A,1]);
  if(c.w)P.push([c.T3+.3,480,c.L.input+11-c.dist,1],[c.reg,788,c.L.input+11-c.dist,1],[c.reg+1,660,440]);M.mouse(s,P)});

/* ── 화상채팅: 뒤는 방 목록, 앞은 화상채팅 창(끄고 켜기·위치) ── */
const roomsH=()=>Math.max(581,168+Math.max(0,H.cam.rooms.length-1)*30+40);
function rooms(){M.bx('화상채팅',8,99,152,150,0);['전체 방','화상 방','수다 방','게임 방','음악 방','지역 방'].forEach((s,i)=>{M.ic('arr',16,133+i*20);q(s,24,141+i*20,12,i?400:700,i?LK:'#c24a00')});lb(()=>{rr(172,120,796,2,0,BU);rr(172,122,796,24,0,'#dcebfb')});q('화상채팅',172,114,12,700,NV);q('방 제목',240,138,12,700,NV);
  H.cam.rooms.forEach((r,i)=>{const y=168+i*30;M.ic(r.ic,184,y-11);q(r.n,240,y,12,400,LK,'left',540);q(r.c,820,y,12,400,TL,'center',70);M.b('입장',890,y-15,50,0)})}
/* 긴 말은 여러 줄로 */
const wrap=(s,first,rest)=>{const L=[];let cur='',w=first;for(const ch of s){if(cur&&tw(cur+ch,12,400)>w){L.push(cur);cur=ch;w=rest}else cur+=ch}L.push(cur);return L};
/* o: on 연결됨, n 보인 말 수, typed 입력칸 글, ty 상대가 치는 중, p 보내기 눌림, sec, po 내 자세, t */
function vwin(o){const C=H.cam,t=o.t;lb(()=>{K.shade(14,6,'rgba(0,0,0,.3)',()=>rr(0,0,560,560,0,'#0831d9'));const g=K.c().createLinearGradient(0,0,0,29);[[0,'#0997ff'],[.4,'#0050ee'],[.88,'#0066ff'],[1,'#003dd7']].forEach(a=>g.addColorStop(...a));rr(0,0,560,29,0,g);rr(3,29,554,528,0,'#eaf2fb')});
  M.ic('talk',9,10);q('화상채팅 -',28,20,13,700,'#fff');q(C.you,32+tw('화상채팅 -',13,700),20,13,700,'#fff','left',380);lu(()=>{rr(534,5,20,20,3,'#e04b28','#fff',1);line([[539,10],[549,20]],'#fff',2);line([[549,10],[539,20]],'#fff',2)});
  photo({id:'cpf',def:'bunny1'},10,36,44,33);q(C.you,62,49,12,700,TL,'left',470);q(C.msg,62,65,12,400,GY,'left',470);
  [[9,0],[284,1]].forEach(([X,my])=>{lb(()=>{rr(X,76,267,201,0,'#5a7bab');rr(X+2,78,263,197,0,'#0d1018')});
    if(my){if(C.cam)M.cam('me',X+2,78,263,197,t+1,{s:{k:'v',p:'star',pose:o.po},mir:1,lg:0},['hd-cme','내 화상화면']);else q('카메라가 꺼져 있습니다',X+133,180,12,400,'#8fa0c0','center')}
    else if(o.on)M.cam('you',X+2,78,263,197,t,{s:{k:'v',p:'bunny',pose:''},lg:0},['hd-cyou','상대 화상화면']);else q('호출하는 중입니다'+'.'.repeat(1+Math.floor(t*2.5)%3),X+133,180,12,400,'#8fa0c0','center');
    q(my?'나':C.you,X,292,12,400,'#000','left',84);const v=my?C.mic:o.on,w=v?48*Math.abs(Math.sin(t*5.8+my)*Math.sin(t*2.3+my*2)):0;bx(X+90,284,50,7,'#fff','#8ba7cf');lb(()=>rr(X+90,284,w,7,0,'#3fae3a'))});
  M.b(C.cam?'카메라 켜짐':'카메라 꺼짐',10,301,86,0,C.cam?'on':'');M.b(C.mic?'마이크 켜짐':'마이크 꺼짐',104,301,86,0,C.mic?'on':'');M.b('캡처',198,301,46,0);M.b('화상채팅 종료',252,301,96,0,'red');q(o.on?'00:'+String(Math.floor(o.sec)%60).padStart(2,'0'):'연결중',548,316,12,400,'#e8352c','right');
  bx(10,332,540,166,'#fff','#8ba7cf');
  /* 입력칸 가까이(아래)부터 쌓임 */
  let y=490;const L=C.chat.slice(0,o.n);for(let i=L.length-1;i>=0&&y>=346;i--){const m=L[i],sys=m.w==='sys',n=sys?'':m.w==='me'?H.nick:C.you,nw=sys?0:Math.min(150,tw(n,12,700))+8,lines=wrap(m.x,524-nw,524);
    for(let j=lines.length-1;j>=0&&y>=346;j--){q(lines[j],j?18:18+nw,y,12,400,sys?'#19903a':TL);if(!j&&!sys)q(n,18,y,12,700,m.w==='me'?'#e84a8a':NV,'left',150);y-=18}}
  if(o.ty)q('메시지를 입력하고 있습니다...',14,512,12,400,GY);bx(10,520,460,25,'#fff','#8ba7cf');if(o.typed!=null){q(o.typed,16,537,12,400,'#000','left',444);if(t%1<.55)lu(()=>rr(17+Math.min(444,tw(o.typed,12,400)),525,1,14,0,'#000'))}M.b('보내기',480,520,68,o.p||0,'blu')}
/* 영상 시간표: 말마다 나타나는 때. 내 말은 입력칸에 치고 보내기 */
const RATE={slow:1.4,mid:1,fast:.7};
function talk(){const k=RATE[(K.O.opt||{}).spd]||1;let t=.3,on=null;const L=H.cam.chat.map(m=>{const it={};if(m.w!=='sys'&&on==null){on=Math.max(t,1.6*k);t=on}
  if(m.w==='me'){const d=Math.min(2.2,Math.max(.7,m.x.length*.08))*k;it.a=t+.5*k;it.send=it.a+d+.2;it.at=it.send+.15}else if(m.w==='you'){it.ty=t+.3*k;it.at=t+1.5*k}else it.at=t+.4*k;t=it.at+.3*k;return it});
  if(on==null)on=1.6*k;return{L,on,end:t+1.8}}
(function(){const base=K.clips.find(x=>x.id==='hd-view'),n=Object.assign({},base,{id:'hd-room',name:'화상채팅',opts:[],shown:null});
  Object.defineProperty(n,'dur',{value:8,writable:true,configurable:true,enumerable:true});
  n.plan=()=>H.cam.pop?talk().end:2.2+(roomsH()-VIEW)/speed();
  Object.defineProperty(n,'box',{get:()=>H.cam.pop||window.OLDWEB_FRAME?[1040,760]:[977,n.vid?VIEW+1:roomsH()],set(){},configurable:true});
  n.draw=t=>G({dx:20,dy:14},()=>{const C=H.cam,v=n.vid,pop=C.pop&&!ov('nopop',0);if(pop)window.OLDWEB_FRAME=true;const full=!v&&!window.OLDWEB_FRAME,h=roomsH(),y=ov('y',v&&!C.pop?Math.max(0,Math.min(h-VIEW,(t-1)*speed())):0);
    R.win({t:'화상채팅 - 하두리',u:M.HM+'chat',ld:1,sy:y/Math.max(1,h-VIEW),nb:1,h:full?h+139:undefined},()=>G({dy:-y},()=>{M.head(4,'my');rooms()}));
    if(!pop)return;const T=talk(),F=ov('from',null),P=[F?[0,F[0]+3,F[1]+113]:[0,840,640]];let o={t:v?t:4.6,on:true,n:C.chat.length,sec:8,po:'v'};
    if(v){o={t,on:t>=T.on,n:0,sec:Math.max(0,t-T.on),po:''};T.L.forEach((it,i)=>{const m=C.chat[i];if(t>=it.at)o.n=i+1;if(m.w==='me'){if(t>=it.a&&t<it.at)o.typed=m.x.slice(0,Math.floor(Math.min(1,(t-it.a)/Math.max(.1,it.send-it.a-.2))*m.x.length));o.p=Math.max(o.p||0,press(t,it.send));P.push([it.a,C.x+240,C.y+533],[it.send,C.x+514,C.y+533,1])}else if(it.ty&&t>=it.ty&&t<it.at)o.ty=true});if(t>T.end-2.2)o.po='v'}
    G({dx:C.x,dy:C.y},()=>vwin(o));if(v&&C.mouse!=='n')R.mouse(t,P)});
  K.clips.push(n)})();

/* ── 이어붙인 영상: '영상' 탭에서 담은 화면을 저장해 둔 그대로 차례로 잇는다(사용자 요청) ── */
const NAMES={'hd-open':'메인','hd-album':'사진첩','hd-read':'사진 보기·댓글','hd-room':'화상채팅','hd-post':'게시판'};
const clipOf=id=>K.clips.find(x=>x.id===id);
const framed=()=>!!S.frame||H.film.includes('hd-room')&&H.cam.pop;
/* 그 화면으로 가려면 누르는 곳(맨 위에서의 쪽 좌표) */
const LINK={'hd-open':[90,38],'hd-album':[350,81],'hd-room':[487,81],'hd-post':[625,81]};
const linkTo=(id,cur)=>id!=='hd-read'?LINK[id]:cur==='hd-album'?[306,228]:cur==='hd-open'?[482,218]:LINK['hd-album'];
const lengthOf=id=>id==='hd-post'?10:clipOf(id).plan();
const endY=id=>id==='hd-open'?dist():id==='hd-album'?albumH()-VIEW:id==='hd-read'?lay(rowsNow()+added()).h-VIEW:id==='hd-room'&&!H.cam.pop?roomsH()-VIEW:0;
/* 화면 하나를 t 초 모습으로. o 는 OV */
function scene(id,t,o,mouse){const c=clipOf(id);c.vid=true;OV=o;K.O.opt.mc=mouse?'':'n';try{c.draw(t,1000,720)}finally{OV=null;c.vid=false;K.O.opt.mc=''}}
const pointer=(t,P)=>G({dx:20,dy:14},()=>M.mouse(t,P));
/* 영상: 화면이 따로 그리는 마우스도 앞 화면에서 멈춘 자리부터(화면 좌표는 쪽 좌표 + [3,113]) */
const km=K.mouse;K.mouse=function(t,p,...a){if(OV&&OV.from&&p&&p.length){const o=p[0];p=[[o[0],OV.from[0]+3,OV.from[1]+113]].concat(p.slice(1).filter(k=>!(!k[3]&&k[1]===o[1]&&k[2]===o[2])))}return km.call(this,t,p,...a)};
/* 그 화면이 끝났을 때 커서 자리(쪽 좌표, 스크롤 뺀 값) */
function cursorEnd(id,from){if(id==='hd-read'){const q=time();if(q.w)return[660,440];if(q.V.save)return[636,q.L.e+65-q.A];if(q.V.rc)return[523,q.L.e+65-q.A];return from}
  if(id==='hd-room'&&H.cam.pop&&H.cam.chat.some(m=>m.w==='me'))return[H.cam.x+511,H.cam.y+420];if(id==='hd-post')return[660,400];return from}
function timeline(){const segs=[];let from=[560,420];const L=H.film.filter(id=>NAMES[id]);
  const add=(dur,draw)=>segs.push({dur,draw});
  L.forEach((id,i)=>{const F=from;
    /* 화상채팅: 방 목록에서 '입장'을 누르면 창이 뜸 */
    if(id==='hd-room'&&H.cam.pop){const to=[920,165];add(1.3,u=>{scene(id,0,{nopop:1,y:0});pointer(u,[[0,...F],[.9,...to,1]])});from=to}
    const st=from,len=lengthOf(id),own=id==='hd-read'||id==='hd-room'&&H.cam.pop||id==='hd-post';
    const wait=+(H.hold||[])[i]||0;add(len+wait,u=>{const v=Math.min(u,len);scene(id,v,{from:st},own);if(!own)pointer(v,[[0,...st]])});
    from=cursorEnd(id,st);
    if(i===L.length-1)return;
    let at=from,pop=id==='hd-room'&&H.cam.pop;const y0=endY(id);
    if(pop){const x=[H.cam.x+541,H.cam.y-98],a=at;add(.9,u=>{scene(id,len,{});pointer(u,[[0,...a],[.7,...x,1]])});at=x}
    const o=y=>({y,nopop:pop?1:null});
    if(y0>0){const a=at;add(.8,u=>{scene(id,len,o(y0*(1-K.E(u,.1,.6))));pointer(u,[[0,...a]])})}
    const to=linkTo(L[i+1],id),a=at;
    add(1.1,u=>{scene(id,len,Object.assign(o(0),{dn:L[i+1]==='hd-read'&&press(u,.8)>.3?1:null}));pointer(u,[[0,...a],[.8,...to,1]])});
    from=to});
  return segs}
(function(){const n=Object.assign({},clipOf('hd-view'),{id:'hd-film',name:'이어붙인 영상',opts:[],shown:null});
  Object.defineProperty(n,'dur',{value:8,writable:true,configurable:true,enumerable:true});
  n.plan=()=>Math.max(1,timeline().reduce((a,s)=>a+s.dur,0));
  Object.defineProperty(n,'box',{get:()=>framed()?[1040,760]:[977,VIEW+1],set(){},configurable:true});
  n.draw=t=>{const L=timeline();if(!L.length)return;let i=0;while(i<L.length-1&&t>=L[i].dur){t-=L[i].dur;i++}window.OLDWEB_FRAME=framed();L[i].draw(Math.min(t,L[i].dur))};
  K.clips.push(n)})();
const FILM=()=>({c:clipOf('hd-film'),k:'hd-film@film',o:{video:1,custom:1},t:0,n:'이어붙인 영상'});
/* '영상' 탭을 열어 둔 채 아래 '영상 저장'을 누르면 담은 순서대로 이어서 저장 */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#saveMp4'),on=document.querySelector('.ps-side .ps-seg button.on');
  if(!b||!on||on.textContent!=='영상'||!H.film.length)return;e.stopImmediatePropagation();e.preventDefault();IOS26.clip(FILM())},true);

/* ── 탭 ── */
const el=(t,c,s)=>{const e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e};
const TABS={'hd-open':['화면','기본','꾸미기','사진','영상'],'hd-album':['화면','기본','사진','영상'],'hd-read':['화면','기본','게시글','댓글','영상'],'hd-room':['화면','기본','채팅','사진','영상','설정'],'hd-post':['화면','기본','영상','설정']};
/* 탭 줄은 kakao/studio.js 가 늦게 만들 수 있어, 생기는 순간에도 맞춤(느린 곳에서 모든 탭이 보이던 문제) */
let shown='';
new MutationObserver((m,ob)=>{if(shown&&document.querySelector('.ps-side .ps-seg')){ob.disconnect();showTabs(shown)}}).observe(document.querySelector('.ps-side'),{childList:true,subtree:true});
function showTabs(id){shown=id;const bar=document.querySelector('.ps-side .ps-seg');if(!bar)return;const L=(TABS[id]||['화면','기본']).slice();if(id==='hd-post'&&document.querySelector('#pics input'))L.push('사진');let lost=0;[...bar.children].forEach(b=>{const ok=L.includes(b.textContent);b.style.setProperty('display',ok?'':'none',ok?'':'important');if(!ok&&b.classList.contains('on'))lost=1});if(lost)bar.firstChild.click()}
/* '영상' 탭: 어느 화면에서나 같음 */
function film(api,box){const redraw=()=>{api.keep();api.later()},again=()=>{api.keep();api.fields();api.later()};
  box.append(el('h4','','화면 담기'));const grid=el('div','sc-grid');box.append(grid);
  Object.keys(NAMES).forEach(id=>{const b=el('button'),cv=el('canvas');b.type='button';cv.width=cv.height=2;b.append(cv,'+ '+NAMES[id]);b.onclick=()=>{const a=(H.hold||[]).slice(0,H.film.length);a[H.film.length]=0;H.hold=a;H.film.push(id);again()};grid.append(b);
    setTimeout(()=>{const list=window.IOS26&&IOS26.ALL.find(s=>s.c.id===id);if(!list||!b.isConnected)return;const w=typeof list.c.box==='function'?list.c.box():list.c.box;IOS26.draw(cv,list,list.t<0?-list.t*list.c.dur:list.t,Math.min(2,240/w[0]))},250)});
  box.append(el('h4','','영상 순서 ('+H.film.length+')'));
  H.film.forEach((id,i)=>{const d=el('div','xc'),ops=el('div','ops');[['u','↑'],['d','↓'],['x','✕ 삭제']].forEach(([a,s])=>{const k=el('button','xb',s);k.type='button';k.setAttribute('data-a',a);
      k.onclick=()=>{const h=H.film.map((_,k)=>+(H.hold||[])[k]||0);if(a==='x'){H.film.splice(i,1);h.splice(i,1)}else{const j=a==='u'?i-1:i+1;if(j<0||j>=H.film.length)return;H.film[i]=H.film[j];H.film[j]=id;const t=h[i];h[i]=h[j];h[j]=t}H.hold=h;again()};ops.append(k)});d.append(el('b','',(i+1)+'. '+NAMES[id]+' · 기본 '+Math.round(lengthOf(id)*10)/10+'초'),ops);{const hl=el('label','','머무는 시간(초)'),hs=el('input');hs.type='text';hs.inputMode='decimal';hs.autocomplete='off';hs.placeholder='0';hs.setAttribute('data-nokeep','');hs.value=(H.hold||[])[i]||'';hs.oninput=function(){const t=hs.value.replace(/[^\d.]/g,'');if(t!==hs.value)hs.value=t;const a=(H.hold||[]).slice();a[i]=Math.min(600,parseFloat(t)||0);H.hold=a;redraw()};hl.append(hs);d.append(hl)};box.append(d)});
  box.append(el('p','sc-hint',H.film.length?"이 탭에서 아래 '영상 저장'을 누르면 위 순서대로 이어서 저장돼요.":'화면을 눌러 담아 주세요.'));
  if(!H.film.includes('hd-read'))return;
  const V=H.vid,c=el('div','xc');box.append(el('h4','','사진 보기에서 할 일'),c);
  [['추천하기 누르기','rc'],['내 컴퓨터에 저장 누르기','save'],['댓글 쓰기','write']].forEach(([n,k])=>{const l=el('label','xk'),i=el('input');i.type='checkbox';i.checked=!!V[k];i.setAttribute('data-nokeep','');i.onchange=()=>{V[k]=i.checked;again()};l.append(i,' '+n);c.append(l)});
  if(V.write)[['내 댓글','x',''],['답글','re','비우면 답글 없음']].forEach(([n,k,ph])=>{const l=el('label','',n),i=el('input');i.value=V[k];i.placeholder=ph;i.setAttribute('data-nokeep','');i.oninput=()=>{V[k]=i.value;redraw()};l.append(i);c.append(l)})}
window.SCRP=function(api){
  const $=i=>document.getElementById(i),base=$('hdBase'),deco=$('hdDeco'),pics=$('hdPics'),post=$('hdPost'),cms=$('hdCms'),vid=$('hdVid'),chat=$('hdChat'),set=$('hdSet'),id=api.cur.c.id;
  $('common').hidden=id==='hd-room';
  [base,deco,pics,post,cms,vid,chat,set].forEach(b=>b.innerHTML='');
  showTabs(id);setTimeout(()=>showTabs(api.now().c.id),60);film(api,vid);
  if(id==='hd-post')return;
  api.texts.innerHTML='';$('pics').innerHTML='';
  const redraw=()=>{api.keep();api.later()},again=()=>{api.keep();api.fields();api.later()};
  const input=(name,o,k,num,type,ph)=>{const l=el('label','',name),i=el('input');if(type)i.type=type;i.value=o[k];if(ph)i.placeholder=ph;i.setAttribute('data-nokeep','');i.autocomplete='off';if(num)i.inputMode='numeric';i.oninput=()=>{if(num)i.value=i.value.replace(/\D/g,'').slice(0,num);o[k]=i.value;redraw()};l.append(i);return l};
  const select=(name,o,k,list,re)=>{const l=el('label','',name),s=el('select');s.setAttribute('data-nokeep','');list.forEach(p=>{const x=el('option','',p[1]);x.value=p[0];s.append(x)});s.value=o[k];s.onchange=()=>{o[k]=s.value;re?again():redraw()};l.append(s);return l};
  const check=(name,o,k,re)=>{const l=el('label','xk'),i=el('input');i.type='checkbox';i.checked=!!o[k];i.setAttribute('data-nokeep','');i.onchange=()=>{o[k]=i.checked;re?again():redraw()};l.append(i,' '+name);return l};
  const card=(box,rows)=>{const d=el('div','xc');rows.forEach(r=>r&&d.append(r));box.append(d);return d};
  /* 같은 묶음은 제목 + 네모(사용자 요청) */
  const group=(box,title,rows)=>{box.append(el('h4','',title));return card(box,rows)};
  const pair=(a,b)=>{const d=el('div','dcr c2');d.append(a,b);return d};
  /* 더하고 빼는 목록. 카드 아래 한 줄: ↑ ↓ ✕ 삭제 (다른 화면들의 .ops 모양) */
  const list=(box,title,arr,max,rows,make,drop)=>{box.append(el('h4','',title+(max?' ('+arr.length+'/'+max+')':' ('+arr.length+')')));
    arr.forEach((it,i)=>{const ops=el('div','ops');[['u','↑'],['d','↓'],['x','✕ 삭제']].forEach(([a,s])=>{const k=el('button','xb',s);k.type='button';k.setAttribute('data-a',a);if(a!=='x')k.setAttribute('aria-label',a==='u'?'위로':'아래로');
      k.onclick=()=>{if(a==='x'){arr.splice(i,1);if(drop)drop(it)}else{const j=a==='u'?i-1:i+1;if(j<0||j>=arr.length)return;arr[i]=arr[j];arr[j]=it}again()};ops.append(k)});card(box,rows(it,i).concat(ops))});
    if(!max||arr.length<max){const a=el('button','addc','+ 추가');a.type='button';a.onclick=()=>{arr.push(make());again()};box.append(a)}};
  const drop=e=>api.drop('rm-hd-'+e.id),file=(e,name)=>api.file('rm-hd-'+e.id,name);
  if(id==='hd-room'){const C=H.cam,names=()=>[['you',C.you||'상대'],['me',H.nick||'나'],['sys','안내 글']];
    const who=()=>chat.querySelectorAll('select[data-who]').forEach(s=>names().forEach((p,i)=>{s.options[i].textContent=p[1]}));
    const named=(name,o,k)=>{const l=input(name,o,k),i=l.querySelector('input'),f=i.oninput;i.oninput=()=>{f();who()};return l};
    group(base,'화상채팅 창',[check('화상채팅 창 띄우기',C,'pop',1),check('카메라 켜짐',C,'cam'),check('마이크 켜짐',C,'mic')]);
    group(base,'상대',[named('이름',C,'you'),input('상태 메시지',C,'msg')]);
    group(base,'나',[named('내 이름',H,'nick')]);
    list(base,'화상채팅방 목록',C.rooms,0,r=>[input('방 이름',r,'n'),select('그림',r,'ic',[['talk','말풍선'],['mic','마이크']]),input('참여자 수',r,'c')],()=>({n:'새 방',c:'1/8',ic:'talk'}));
    list(chat,'채팅',C.chat,0,m=>{const s=select('보낸 사람',m,'w',names());s.querySelector('select').setAttribute('data-who','');return[s,input('내용',m,'x')]},()=>({w:'me',x:''}));
    pics.append(api.file('rm-hd-cpf','상대 프로필 사진'),api.file('rm-hd-cyou','상대 화상화면'),api.file('rm-hd-cme','내 화상화면'));
    const range=(name,k,max)=>{const l=el('label','sc-rg',name),i=el('input');i.type='range';i.min=0;i.max=max;i.value=C[k];i.setAttribute('data-nokeep','');i.oninput=()=>{C[k]=+i.value;redraw()};l.append(i);return l};
    if(C.pop)set.append(range('창 위치 (가로)','x',440),range('창 위치 (세로)','y',160),select('마우스 화살표 (영상)',C,'mouse',[['','보이기'],['n','숨기기']]));
    else{const o={f:api.S.frame?'1':''},s=select('인터넷 창 틀',o,'f',[['','숨기기'],['1','보이기']]);s.querySelector('select').addEventListener('change',()=>{api.S.frame=!!o.f;redraw()});set.append(s)}
    return}
  group(base,'검색',[input('검색창 입력',H,'q'),input('인기 검색어',H,'kw')]);
  if(id==='hd-open'){
    const lg=[check('로그인한 상태 (로그아웃 단추)',H,'login',1)];
    if(H.login)lg.push(input('닉네임',H,'nick'),api.file('rm-hd-me','내 사진'),input('쪽지',H,'memo',4),input('접속중 친구',H,'friends',4),input('오늘 방문',H,'today',7));
    else lg.push(input('아이디',H,'uid'),input('비밀번호',H,'pw',0,'password'));
    group(base,'로그인',lg);
    list(deco,'인기 사용자 TOP 8',H.top,8,u=>[input('이름',u,'n'),input('토탈 방문자',u,'v',9)],()=>({n:'새 친구',g:'',v:'0'}));
    list(deco,'지금 접속중',H.on,0,u=>[input('이름',u,'n')],()=>({n:'새 친구',g:''}));
    deco.append(el('h4','','공지사항'));card(deco,H.notice.map((n,i)=>input('공지 '+(i+1),H.notice,i)));
    list(deco,'화상채팅 인기방',H.rooms,6,r=>[input('방 이름',r,'n'),input('참여자 수',r,'c'),select('모양',r,'ic',[['cam','캠'],['talk','말풍선']])],()=>({n:'새 방',c:'1/8',ic:'talk'}));
    deco.append(el('h4','','자유게시판'));card(deco,[0,1,2,3,4,5].map(i=>{if(H.board[i]==null)H.board[i]='';return input('글 '+(i+1),H.board,i)}));
    const rows=e=>[input('이름',e,'n'),input('제목',e,'s'),file(e,'사진')],make=()=>({id:++H.seq,n:'새 친구',g:'',s:'새 사진',def:''});
    pics.append(el('h4','','오늘의 얼짱'));card(pics,rows(H.star));
    list(pics,'인기 캠 사진',H.pop,6,rows,make,drop);
    list(pics,'새로 등록된 캠 사진',H.nw,10,rows,make,drop);return}
  if(id==='hd-read')group(base,'나',[input('내 이름',H,'nick')]);
  const a=H.al;group(base,'프로필',[input('닉네임',a,'nick'),api.file('rm-hd-pf','프로필 사진'),input('상태 메시지',a,'msg'),select('성별',a,'sex',[['여자','여자'],['남자','남자']]),input('나이',a,'age',3),input('지역',a,'area'),input('취미',a,'hobby'),pair(input('투데이',a,'today',6),input('토탈',a,'total',9))]);
  if(id==='hd-album'){list(pics,'사진',H.ph,0,e=>[input('코멘트',e,'s'),input('조회수',e,'v',8),input('추천수',e,'rc',8),file(e,'사진')],()=>({id:++H.seq,s:'새 사진',v:'0',rc:'0',def:''}),drop);return}
  const d=H.rd,V=H.vid;
  group(post,'글',[input('제목',d,'title',0,'','사진첩 첫 사진 코멘트'),input('설명',d,'text'),input('날짜',d,'date')]);
  group(post,'숫자',[input('조회수',d,'v',8),input('추천수',d,'rc',8),input('댓글수',d,'cc',8,'','댓글 개수대로')]);
  list(post,'메인 사진',d.photos,0,e=>[file(e,'사진')],()=>({id:++H.seq,def:''}),drop);
  list(cms,'댓글',d.cms,0,c=>[input('이름',c,'n'),input('코멘트',c,'x'),input('시간·날짜',c,'d'),check('답글',c,'re')],()=>({n:'새 친구',g:'',x:'',d:'12.29 15:20',re:false}));};
window.SCRP.init=init;
})();

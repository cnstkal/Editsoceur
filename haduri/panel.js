/* 하두리 메인·사진첩·사진 보기 화면과 편집 탭(사용자 요청). oldweb/lib 는 복사본이라 고치지 않고 여기서 머리(M.head)와 메인 그림을 바꿔 끼운다.
   값은 S.hd, 사진은 'rm-hd-번호' 로 shell.js 가 저장한다. shell.js 앞에 불러온다. */
(function(){
const {G,rr,line,tw,clip,press}=K,I=IG,{lb,lu}=I,R=RMO,{im,bx,q}=R,D=HDD,M=HDMO,{TL,GY,NV,LK,BU,OR}=M;
const user=id=>D.U.find(u=>u.id===id);
let H,S;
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
  d.vid={from:'album',btn:'rc',write:'y',x:'와~ 넘 이뻐여 ^^b 추천 꾸욱!!',re:'감사합니당~ ^^* 답방 갈게여!!'};
  d.seq=no;return d}
function init(s){S=s;if(!s.hd||!s.hd.rd)s.hd=Object.assign(defaults(),s.hd);H=s.hd}

/* ── 그림 ── */
const who=(n,g,x,y,a,m)=>{let w=tw(n,12,700);if(m)w=Math.min(w,m);if(a==='center')x-=(w+11)/2;if(g)M.ic(g,x,y-10);q(n,x+11,y,12,700,LK,'left',m)};
const photo=(e,x,y,w,h)=>{const mine=K.O.img['rm-hd-'+e.id];im(mine?'hd-'+e.id:e.def||'hd-'+e.id,'사진',x,y,w,h)};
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
c.draw=t=>G({dx:20,dy:14},()=>{const v=c.vid,y=v?Math.max(0,Math.min(dist(),(t-IN-HOLD)*speed())):0;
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
function album(dn){side();tabs();q('사진 '+H.ph.length+'장   최신순 | 추천순 | 조회순 | 댓글순',214,148,12);H.ph.forEach((e,i)=>{const X=226+(i%4)*186,Y=168+Math.floor(i/4)*180;lb(()=>rr(X-2,Y-2,164,124,0,!i&&dn?'#ffe9a8':'#fff',!i&&dn?OR:'#9aa9c2',1));photo(e,X,Y,160,120);q(e.s,X+80,Y+137,12,400,LK,'center',174);who(H.al.nick,gender(),X+80,Y+152,'center',150);q('조회 '+e.v+' · 추천 '+e.rc,X+80,Y+167,12,400,GY,'center')})}
const albumH=()=>Math.max(581,H.ph.length?168+Math.floor((H.ph.length-1)/4)*180+182:581);
const endP=()=>174+Math.max(1,H.rd.photos.length)*388-12;
function lay(rows){const e=endP(),first=e+130,input=Math.max(e+126,first+24*(rows-1)+14);return{e,first,input,h:Math.max(581,input+56)}}
/* 게시물 사진: 첫 장을 안 넣었으면 사진첩 첫 사진 */
const big=(p,i,y)=>{const own=K.O.img['rm-hd-'+p.id];photo(own||i||!H.ph[0]?p:H.ph[0],349,y+8,480,360)};
const cm=(c,y)=>{const re=c.re?18:0;if(c.g)M.ic(c.g,222+re,y-10);if(re)q('└',222,y,12,400,GY);q(c.n,234+re,y,12,700,LK,'left',120);q(c.x,360,y,12,400,TL,'left',500);q(c.d,960,y,12,400,GY,'right',84);lb(()=>{for(let i=0;i<744;i+=4)rr(216+i,y+8,2,1,0,'#c4d6ee')});if(c.nw)M.N(366+Math.min(500,tw(c.x,12,400)),y)};
/* o: rows 댓글 줄, added 새로 단 수, rc 추천 더하기, pr 추천 눌림, ps 저장 눌림, typed 치는 글, pk 등록 눌림, t */
function read(o){const d=H.rd,title=d.title||(H.ph[0]?H.ph[0].s:''),L=lay(o.full),e=L.e;side();tabs();
  lb(()=>{rr(210,136,758,2,0,BU);rr(210,138,758,26,0,'#eaf2fb')});q(title,220,155,12,700,'#28467a','left',560);M.N(226+Math.min(560,tw(title,12,700)),155);q(d.date,958,155,12,400,GY,'right',150);
  d.photos.forEach((p,i)=>{const y=174+i*388;lb(()=>{rr(341,y,496,376,0,'#f4f9ff','#6f8fbf',1);rr(348,y+7,482,362,0,'#333')});big(p,i,y)});
  const rc=d.rc===''?'':String(Number(d.rc)+o.rc),cc=(d.cc===''?d.cms.length:Number(d.cc))+o.added;
  q(d.text,589,e+22,12,400,TL,'center',700);q('조회 '+d.v+'    추천',579,e+44,12,400,TL,'right');q(rc,589,e+44,12,700,'#e8352c');q('댓글 '+cc,Math.max(622,599+tw(rc,12,700)),e+44,12);M.b('추천하기',516,e+54,84,o.pr||0,'blu');M.b('내 컴퓨터에 저장',610,e+54,122,o.ps||0);
  lb(()=>rr(210,e+90,758,L.input-e-62,0,'#f7fafe','#c4d6ee',1));q('댓글',220,e+108,12);o.rows.forEach((c,i)=>cm(c,L.first+i*24));
  const iy=L.input;bx(300,iy,440,21,'#fff','#8ba7cf');q(H.nick,222,iy+15,12,700,'#28467a','left',74);if(o.typed!=null){q(o.typed,306,iy+15,12,400,'#333','left',425);if(o.t%1<.55)lu(()=>rr(307+Math.min(425,tw(o.typed,12,400)),iy+3,1,14,0,'#000'))}M.b('댓글등록',750,iy-1,76,o.pk||0)}
/* 창에 담기. 창 틀을 끈 멈춘 그림만 끝까지 한 장 */
const win=(v,h,y,p,fn)=>{const full=!v&&!window.OLDWEB_FRAME;R.win({t:H.al.nick+'님의 사진첩 - 하두리',u:M.HM+p,ld:1,sy:y/Math.max(1,h-VIEW),nb:1,h:full?h+139:undefined},()=>G({dy:-y},()=>{M.head(3,'my');fn()}))};
function register(id,name,height,plan,draw){const base=K.clips.find(x=>x.id==='hd-view'),n=Object.assign({},base,{id,name,opts:[],shown:null});
  Object.defineProperty(n,'dur',{value:8,writable:true,configurable:true,enumerable:true});n.plan=plan;
  Object.defineProperty(n,'box',{get:()=>window.OLDWEB_FRAME?[1040,760]:[977,n.vid?VIEW+1:height()],set(){},configurable:true});
  n.draw=t=>G({dx:20,dy:14},()=>draw(t,n.vid));K.clips.push(n)}
register('hd-album','사진첩',albumH,()=>2.2+(albumH()-VIEW)/speed(),(t,v)=>{const h=albumH(),y=v?Math.max(0,Math.min(h-VIEW,(t-1)*speed())):0;win(v,h,y,'u/pretty',()=>album(0))});
/* 영상 시간표 */
const rowsNow=()=>H.rd.cms.length,added=()=>H.vid.write==='y'&&H.vid.x?(H.vid.re?2:1):0;
function time(){const V=H.vid,L=lay(rowsNow()+added()),dist=L.h-VIEW,sp=speed(),pre=V.from==='album'?2.4:0,both=V.btn==='both',act=V.btn!=='none',
  A=act?Math.max(0,Math.min(dist,L.e+54-420)):0,T1=1+A/sp,c1=T1+.6,c2=c1+(both?1:0),T2=act?c2+.9:1,T3=T2+(dist-A)/sp,w=V.write==='y'&&!!V.x,
  reg=T3+2.5,end=w?reg+(V.re?3:1.8):T3+1.5;return{V,L,dist,sp,pre,A,T1,c1,c2,T2,T3,w,reg,end}}
register('hd-read','사진 보기·댓글',()=>lay(rowsNow()).h,()=>{const q=time();return q.pre+q.end},(t,v)=>{const d=H.rd;
  if(!v){const L=lay(rowsNow());win(0,L.h,0,'u/pretty/p1',()=>read({full:rowsNow(),rows:d.cms,added:0,rc:0}));return}
  const c=time(),V=c.V,s=t-c.pre,has=k=>V.btn===k||V.btn==='both',tr=has('rc')?c.c1:-9,tsv=has('save')?c.c2:-9;
  if(s<0){const h=albumH();win(1,h,0,'u/pretty',()=>album(press(t,1.3)>.3));M.mouse(t,[[0,560,420],[1.3,306,228,1],[c.pre,330,260]]);return}
  const y=s<c.T1?Math.max(0,Math.min(c.A,(s-1)*c.sp)):Math.max(c.A,Math.min(c.dist,c.A+(s-c.T2)*c.sp)),rows=d.cms.slice();
  let add=0;if(c.w&&s>c.reg+.2){rows.push({n:H.nick,g:'f',x:V.x,d:'12.29 15:30',nw:1});add++;if(V.re&&s>c.reg+1.4){rows.push({n:H.al.nick,g:gender(),x:V.re,d:'12.29 15:31',nw:1,re:1});add++}}
  const typing=c.w&&s>c.T3+.4&&s<c.reg+.2;
  win(1,c.L.h,y,'u/pretty/p1',()=>read({full:rowsNow()+added(),rows,added:add,rc:tr>0&&s>tr+.12?1:0,pr:tr>0?press(s,tr):0,ps:tsv>0?press(s,tsv):0,typed:typing?V.x.slice(0,Math.floor(Math.max(0,s-c.T3-.6)/1.6*V.x.length)):null,pk:c.w?press(s,c.reg):0,t:s}));
  const P=[[0,560,430]],e=c.L.e;if(tr>0)P.push([tr,558,e+65-c.A,1]);if(tsv>0)P.push([tsv,670,e+65-c.A,1]);
  if(c.w)P.push([c.T3+.3,480,c.L.input+11-c.dist,1],[c.reg,788,c.L.input+11-c.dist,1],[c.reg+1,660,440]);M.mouse(s,P)});

/* ── 탭 ── */
const el=(t,c,s)=>{const e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e};
const TABS={'hd-open':['기본','꾸미기','사진'],'hd-album':['기본','사진'],'hd-read':['기본','게시글','댓글','영상']};
function showTabs(id){const bar=document.querySelector('.ps-side .ps-seg');if(!bar)return;const L=TABS[id]||['기본','꾸미기','사진'];let lost=0;[...bar.children].forEach(b=>{const ok=L.includes(b.textContent);b.style.setProperty('display',ok?'':'none',ok?'':'important');if(!ok&&b.classList.contains('on'))lost=1});if(lost)bar.firstChild.click()}
window.SCRP=function(api){
  const $=i=>document.getElementById(i),base=$('hdBase'),deco=$('hdDeco'),pics=$('hdPics'),post=$('hdPost'),cms=$('hdCms'),vid=$('hdVid'),id=api.cur.c.id;
  [base,deco,pics,post,cms,vid].forEach(b=>b.innerHTML='');
  showTabs(id);setTimeout(()=>showTabs(api.now().c.id),60);
  if(!TABS[id])return;
  api.texts.innerHTML='';$('pics').innerHTML='';
  const redraw=()=>{api.keep();api.later()},again=()=>{api.keep();api.fields();api.later()};
  const input=(name,o,k,num,type,ph)=>{const l=el('label','',name),i=el('input');if(type)i.type=type;i.value=o[k];if(ph)i.placeholder=ph;i.setAttribute('data-nokeep','');i.autocomplete='off';if(num)i.inputMode='numeric';i.oninput=()=>{if(num)i.value=i.value.replace(/\D/g,'').slice(0,num);o[k]=i.value;redraw()};l.append(i);return l};
  const select=(name,o,k,list,re)=>{const l=el('label','',name),s=el('select');s.setAttribute('data-nokeep','');list.forEach(p=>{const x=el('option','',p[1]);x.value=p[0];s.append(x)});s.value=o[k];s.onchange=()=>{o[k]=s.value;re?again():redraw()};l.append(s);return l};
  const check=(name,o,k,re)=>{const l=el('label','xk'),i=el('input');i.type='checkbox';i.checked=!!o[k];i.setAttribute('data-nokeep','');i.onchange=()=>{o[k]=i.checked;re?again():redraw()};l.append(i,' '+name);return l};
  const card=(box,rows)=>{const d=el('div','xc');rows.forEach(r=>r&&d.append(r));box.append(d);return d};
  /* 더하고 빼는 목록 */
  const list=(box,title,arr,max,rows,make,drop)=>{box.append(el('h4','',title+(max?' ('+arr.length+'/'+max+')':' ('+arr.length+')')));
    arr.forEach((it,i)=>{const x=el('button','xb','✕ 삭제');x.type='button';x.onclick=()=>{arr.splice(i,1);if(drop)drop(it);again()};card(box,rows(it,i).concat(x))});
    if(!max||arr.length<max){const a=el('button','addc','+ 추가');a.type='button';a.onclick=()=>{arr.push(make());again()};box.append(a)}};
  const drop=e=>api.drop('rm-hd-'+e.id),file=(e,name)=>api.file('rm-hd-'+e.id,name);
  /* 기본: 몇 칸 안 되므로 네모로 묶지 않음(사용자 요청) */
  base.append(input('검색창 입력',H,'q'),input('인기 검색어',H,'kw'));
  if(id==='hd-open'){
    base.append(check('로그인한 상태 (로그아웃 단추)',H,'login',1));
    if(H.login)base.append(input('닉네임',H,'nick'),api.file('rm-hd-me','내 사진'),input('쪽지',H,'memo',4),input('접속중 친구',H,'friends',4),input('오늘 방문',H,'today',7));
    else base.append(input('아이디',H,'uid'),input('비밀번호',H,'pw',0,'password'));
    list(deco,'인기 사용자 TOP 8',H.top,8,u=>[input('이름',u,'n'),input('토탈 방문자',u,'v',9)],()=>({n:'새 친구',g:'',v:'0'}));
    list(deco,'지금 접속중',H.on,0,u=>[input('이름',u,'n')],()=>({n:'새 친구',g:''}));
    deco.append(el('h4','','공지사항'));card(deco,H.notice.map((n,i)=>input('공지 '+(i+1),H.notice,i)));
    list(deco,'화상채팅 인기방',H.rooms,6,r=>[input('방 이름',r,'n'),input('참여자 수',r,'c'),select('모양',r,'ic',[['cam','캠'],['talk','말풍선']])],()=>({n:'새 방',c:'1/8',ic:'talk'}));
    deco.append(el('h4','','자유게시판'));card(deco,[0,1,2,3,4,5].map(i=>{if(H.board[i]==null)H.board[i]='';return input('글 '+(i+1),H.board,i)}));
    const rows=e=>[input('이름',e,'n'),input('제목',e,'s'),file(e,'사진')],make=()=>({id:++H.seq,n:'새 친구',g:'',s:'새 사진',def:''});
    pics.append(el('h4','','오늘의 얼짱'));card(pics,rows(H.star));
    list(pics,'인기 캠 사진',H.pop,6,rows,make,drop);
    list(pics,'새로 등록된 캠 사진',H.nw,10,rows,make,drop);return}
  if(id==='hd-read')base.append(input('내 이름',H,'nick'));
  const a=H.al;base.append(input('닉네임',a,'nick'),api.file('rm-hd-pf','프로필 사진'),input('상태 메시지',a,'msg'),select('성별',a,'sex',[['여자','여자'],['남자','남자']]),input('나이',a,'age',3),input('지역',a,'area'),input('취미',a,'hobby'),input('투데이',a,'today',6),input('토탈',a,'total',9));
  if(id==='hd-album'){list(pics,'사진',H.ph,0,e=>[input('코멘트',e,'s'),input('조회수',e,'v',8),input('추천수',e,'rc',8),file(e,'사진')],()=>({id:++H.seq,s:'새 사진',v:'0',rc:'0',def:''}),drop);return}
  const d=H.rd,V=H.vid;
  post.append(input('제목',d,'title',0,'','사진첩 첫 사진 코멘트'),input('설명',d,'text'),input('날짜',d,'date'),input('조회수',d,'v',8),input('추천수',d,'rc',8),input('댓글수',d,'cc',8,'','댓글 개수대로'));
  list(post,'메인 사진',d.photos,0,e=>[file(e,'사진')],()=>({id:++H.seq,def:''}),drop);
  list(cms,'댓글',d.cms,0,c=>[input('이름',c,'n'),input('코멘트',c,'x'),input('시간·날짜',c,'d'),check('답글',c,'re')],()=>({n:'새 친구',g:'',x:'',d:'12.29 15:20',re:false}));
  vid.append(select('시작',V,'from',[['album','사진첩에서 눌러 들어가기'],['post','게시물에서 스크롤만']]),select('누를 단추',V,'btn',[['rc','추천하기'],['save','내 컴퓨터에 저장'],['both','둘 다'],['none','안 누르기']]),select('댓글',V,'write',[['y','쓰기'],['n','안 쓰기']],1));
  if(V.write==='y')vid.append(input('내 댓글',V,'x'),input('답글',V,'re',0,'','비우면 답글 없음'))};
window.SCRP.init=init;
})();

/* 사진첩·다이어리·쪽지·일촌 맺기(사용자 요청): 뒤는 내 미니홈피, 글·사진은 편집칸 값(S.cyx). panel.js 다음에 불러온다.
   원래 시간표·좌표를 그대로 쓰고, '배경 끄기'면 창만 그린다. */
(function(){
const {G,rr,cir,line,tw,clip,press,E}=K,{lb,lu,lp,tl,opt}=IG,{im,bx,q,type}=RMO,R=RMO,D=CYD,M=CYMO,TL='#444',GY='#999',WW=1024,WH=648;
const {U0,MY,FRIEND,cover,view,apply}=CYX,who=n=>D.U.find(u=>u.n===n)||FRIEND;
const nick=(a,b)=>(M.il(a).find(m=>m[0]===b.id)||['','친한 친구'])[1];
const defs=()=>({own:{},seq:20,
  ph:{title:'거품 눈사람 라떼',no:'1',total:'4',body:'단골 카페 사장님이 그려 주셨다!\n아까워서 못 마심 ㅠㅠ',pics:[{id:1,def:'r36'},{id:2,def:'f71'},{id:3,def:'b9'},{id:4,def:'a6'}],cms:[{n:'박민지',x:'우와 나도 데려가 ㅠㅠ'},{n:'김태호',x:'커피는 식기 전에 마셔라 ㅋㅋ'}],scrap:false},
  dy:{y:'2006',m:'12',d:'28',mood:'flutter',we:'snow',x:'첫눈이 왔다.\n수업 끝나고 다 같이 운동장으로 뛰어나감.\n손이 꽁꽁 얼어도 좋았던 하루 ♪'},
  nt:{from:FRIEND.n,time:'2006-12-28 21:42',x:'야 뭐해?? ㅋㅋ\n나 미니룸 새로 꾸몄어!\n놀러 와서 방명록 꼭 남겨~',re:'응 좋아 ㅋㅋ\n이따 싸이에서 봐~'},
  il:{name:FRIEND.n,nk:nick(U0,FRIEND),mk:nick(FRIEND,U0),msg:'우리 일촌 해요 ^^'}});
let X=null;
const init=S=>{if(!S.cyx||!S.cyx.ph)S.cyx=defs();X=S.cyx};
const face=(key,v,x,y,z)=>{const m=K.O.img[key];if(m)cover(m,x,y,z,z);else M.head(v.mm,x,y,z)};
/* 화면 하나: 뒤(미니홈피)와 창들. 창 자리(rect)는 배경을 껐을 때의 그림 크기 */
function screen(id,key,rect,draw){const c=K.clips.find(q=>q.id===id);
  /* 투명 배경(배경 끄기)은 없앰: 늘 미니홈피 위에 창이 뜬 MP4·PNG(사용자 요청) */
  const off=()=>false;
  Object.defineProperty(c,'box',{get:()=>off()?[rect[2]+40,rect[3]+40]:[WW+40,WH+40],set(){},configurable:true});
  c.opts=c.opts.filter(o=>o.k!=='bg');
  c.draw=t=>{SF.setDK(0);apply(view(X.own[id]||{}),key);M.gu=U0;const o=off();G({dx:o?20-rect[0]:20,dy:o?20-rect[1]:20},()=>draw(t,back=>{if(!o)back()}))};return c}
/* ── 사진첩 ── */
const picsOf=()=>X.ph.pics.length?X.ph.pics:[{id:0,def:'r36'}];
const shot=(e,x,y,w,h)=>{const m=K.O.img['cy-ph-'+e.id];if(m){rr(x,y,w,h,0,'#eef1f3');cover(m,x,y,w,h)}else if(e.def)im(e.def,'사진',x,y,w,h);else rr(x,y,w,h,0,'#e4e4e4')};
const counter=i=>{const n=+X.ph.no||1,all=Math.max(+X.ph.total||1,1);return Math.min(all,n+i)+' / '+all};
const STEP=1.3,clickAt=k=>1.6+(k-1)*STEP,flips=()=>picsOf().length-1,lastAt=()=>flips()?clickAt(flips())+1.6:2.6;
/* 내 댓글: 입력칸 누르기 → 한글 자모 차례로 치기 → 확인(등록) 또는 한 글자씩 지우기 */
const keys=s=>{const out=[''];let done='';for(const ch of s){const u=ch.charCodeAt(0)-0xAC00;if(u>=0&&u<11172){const a=Math.floor(u/588),b=Math.floor(u%588/28),c=u%28;out.push(done+'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'[a]);if(c)out.push(done+String.fromCharCode(0xAC00+a*588+b*28))}done+=ch;out.push(done)}return out};
const mineList=()=>X.ph.cms.slice(0,4).filter(c=>c.me&&String(c.x||'').trim());
function writes(){let t=lastAt()-.6;return mineList().map(c=>{const K_=keys(String(c.x).trim()),w={c,K:K_,at:t+.5,ty:t+.85};w.done=w.ty+Math.max(.6,(K_.length-1)*.09);w.del=c.end==='del';
  w.press=w.done+.9;w.erase=w.done+.7;w.gone=w.erase+Math.max(.4,[...String(c.x).trim()].length*.07);w.end=w.del?w.gone+.5:w.press+.9;t=w.end;return w})}
/* 내 댓글에 이름을 적으면 그 사람이 씀 */
const by=c=>String(c.n||'').trim()||U0.n;
const wrote=()=>{const L=writes();return L.length?L[L.length-1].end+.3:lastAt()};
const photoPage=(x,y,w,C)=>{const p=X.ph;M.h4('사진첩',x,y,w,C,'전체 '+(+p.total||1));['전체 보기',...D.FD].forEach((f,i)=>q(f,x,y+28+i*22,12.5,i?400:700,i?TL:C));bx(x+88,y+16,1,400,'#e0e4e6');bx(x+102,y+14,w-102,24,'#f2f5f6','#d3dbdf');tl(p.title,x+110,y+30,13,700,TL,'left',w-118);shot(picsOf()[0],x+110,y+48,w-118,250);
  p.body.split('\n').slice(0,2).forEach((l,i)=>tl(l,x+104,y+322+i*20,13,400,'#555','left',w-106));bx(x+102,y+366,w-102,54,'#f2f5f6');p.cms.filter(c=>!c.me).slice(0,2).forEach((c,i)=>{const n=Math.min(70,tw(c.n,13,400));tl(c.n,x+110,y+384+i*20,13,400,C,'left',70);tl(': '+c.x,x+114+n,y+384+i*20,13,400,TL,'left',w-124-n)})};
const RECT=[150,34,570,560];Object.defineProperty(RECT,3,{get:()=>mineList().length?582:560});
const ph=screen('cy-photo','photo',RECT,(t,bg)=>{const u=U0,p=X.ph,L=picsOf(),N=flips();let i=0;while(i<N&&t>clickAt(i+1)+.1)i++;
  const k=i?E(t,clickAt(i)+.1,.35):1,W=writes(),S0=wrote(),still=!ph.vid,sc=p.scrap&&t>S0+.1&&t<S0+1.62,done=p.scrap&&t>S0+1.65;
  bg(()=>M.hw(()=>M.hp(u,3,{tab:3,own:0,r:photoPage})));
  /* 영상에서는 창이 '툭' 커지며 열림(사용자 요청) */
  /* 인터넷 창을 숨기면 창을 조금 줄여 미니홈피 안에 들어오게 */
  const h=RECT[3],fit=CYX.noframe()?Math.min(1,536/h):1,cy=CYX.noframe()?318:34+h/2,at=(x,y)=>[435+(x-435)*fit,cy+(y-34-h/2)*fit];
  const op=still?1:E(t,.25,.35);if(op>0)G({dy:cy-34-h/2},()=>G({s:fit*(.82+.18*op),a:Math.min(1,op*1.6),x:435,y:34+h/2},()=>M.pop(u.n+'님의 사진첩',150,34,570,RECT[3],()=>{bx(14,12,536,26,'#f2f5f6','#d3dbdf');tl(p.title,22,30,14,700,TL,'left',440);q(counter(i),542,30,12,400,GY,'right');
    clip(62,50,440,280,0,()=>{if(k<1)shot(L[i-1],62-440*k,50,440,280);shot(L[i],62+440*(1-k),50,440,280)});
    [['◀',18],['▶',516]].forEach((b,j)=>{const on=j&&i<N&&press(t,clickAt(i+1))>.4;lb(()=>rr(b[1],166,30,46,0,on?'#ddd':'#fff','#ccc',1));G({a:j?(i>=N?.35:1):(i?1:.35)},()=>q(b[0],b[1]+15,195,14,400,TL,'center'))});
    p.body.split('\n').slice(0,2).forEach((l,n)=>tl(l,20,356+n*21,13.5,400,'#555','left',440));q('스크랩',540,392,13,700,sc?'#f07818':M.tb(u),'right');
    /* 내 댓글은 등록을 누른 뒤에 목록에 올라옴 */
    let c=p.cms.slice(0,4).filter(m=>!m.me);W.forEach(w=>{if(!w.del&&(still||t>w.press+.1))c.push({n:by(w.c),x:String(w.c.x).trim(),nw:1})});if(done)c.push({n:who(FRIEND.n).n,x:'퍼가요~ ♡',nw:1});c=c.slice(-4);bx(14,404,536,18+Math.max(1,c.length)*23,'#f2f5f6');
    c.forEach((m,n)=>{const Y=424+n*23,w=Math.min(90,tw(m.n,13.5,400));tl(m.n,24,Y,13.5,400,M.tb(u),'left',90);tl(': '+m.x,28+w,Y,13.5,400,TL,'left',500-w);if(m.nw)M.nn(40+w+tw(m.x,13.5,400),Y)});
    if(W.length){const w=W.find(w=>t<w.end)||W[W.length-1],on=!still&&t>w.at&&t<(w.del?w.end:w.press+.1),n=Math.min(w.K.length-1,Math.max(0,Math.floor((t-w.ty)/((w.done-w.ty)/(w.K.length-1))))),full=String(w.c.x).trim(),
      left=[...full].length-Math.max(0,Math.ceil((t-w.erase)/((w.gone-w.erase)/[...full].length))),s=!on?'':w.del&&t>w.erase?[...full].slice(0,Math.max(0,left)).join(''):t<w.ty?'':w.K[n];
      tl(by(w.c),24,537,13.5,700,M.tb(u),'left',70);M.box(100,520,388,25);let v=s;while(v&&tw(v,13.5,400)>370)v=v.slice(1);tl(v,108,537,13.5,400,'#222','left',374);
      if(on&&t%.8<.5)lu(()=>rr(109+Math.min(372,tw(v,13.5,400)),524,1,17,0,'#000'));M.bt('확인',498,521,52,!w.del&&!still?press(t,w.press):0,1)}})));
  if(sc)M.pop('스크랩',330,250,320,196,()=>{tl(p.title,16,30,13.5,700,TL,'left',288);q('내 사진첩',16,58,13);M.box(82,43,90,21);q('일상',88,58,13);bx(16,74,12,12,'#fff','#888');lu(()=>line([[18,80],[21,83],[26,76]],'#2f8f2f',2));q("댓글로 '퍼가요~ ♡' 남기기",34,85,13);M.bt('스크랩',82,112,72,press(t,S0+1.5),1);M.bt('취소',162,112,62,0)});
  const P=[[0,560,420]];for(let n=1;n<=N;n++)P.push([clickAt(n),...at(684,250),1]);W.forEach(w=>{P.push([w.at,...at(353,593),1],[w.done+.2,...at(420,615)]);if(!w.del)P.push([w.press,...at(677,593),1])});if(p.scrap)P.push([S0,672,450,1],[S0+1.5,450,402,1]);P.push([S0+(p.scrap?2.8:.2),600,500]);R.mouse(t,P)});
ph.plan=()=>wrote()+(X.ph.scrap?3.2:mineList().length?.8:.6);
/* ── 다이어리 ── */
const DOW='일월화수목금토',dim=(y,m)=>new Date(y,m,0).getDate();
screen('cy-diary','diary',[0,0,WW,WH],(t)=>{const u=U0,d=X.dy,Y_=+d.y,mo=+d.m,day=Math.min(+d.d,dim(Y_,mo)),first=new Date(Y_,mo-1,1).getDay(),all=d.x.split('\n').slice(0,11).join('\n'),A=[.8,1.5],w0=2,n=Math.floor(Math.max(0,Math.min(1,(t-w0)/(Math.min(4,all.length*.075)||1)))*all.length),L=all.slice(0,n).split('\n');
  const m=t>A[0]+.08?d.mood:0,we=t>A[1]+.08?d.we:'sun';
  M.hw(()=>M.hp(u,t+3,{tab:2,r:(x,y,w,C)=>{M.h4('다이어리',x,y,w,C,Y_+'년 '+mo+'월');q(Y_+'.'+mo,x+98,y+27,13,700,TL,'center');const cw=28,cx=x,cy=y+36;DOW.split('').forEach((c,i)=>{bx(cx+i*cw,cy,cw,18,'#f2f5f6','#e0e4e6');q(c,cx+i*cw+14,cy+13,12,400,TL,'center')});
    for(let i=1;i<=dim(Y_,mo);i++){const p=i-1+first,X0=cx+(p%7)*cw,Y=cy+18+Math.floor(p/7)*36;bx(X0,Y,cw,36,i===day?'#fff2cf':'#fff','#e0e4e6');q(String(i),X0+14,Y+13,12,i===day?700:400,p%7===0?'#d0503a':p%7===6?'#3f7fd8':TL,'center');if(i===day&&m)M.face(m,X0+7,Y+18,14)}
    bx(x+208,y+18,w-208,410,'#fff','#d5e3ea');const hd=mo+'월 '+day+'일 '+DOW[new Date(Y_,mo-1,day).getDay()]+'요일';q(hd,x+220,y+40,13,700);if(m){M.face(m,x+334,y+28);q(D.MO[m][0],x+353,y+40,13);M.wea(we,x+388,y+28);q(D.WE[we],x+408,y+40,13)}bx(x+220,y+50,w-232,2,'#d5e3ea');for(let i=0;i<11;i++)bx(x+220,y+80+i*26,w-232,1,'#d5e3ea');
    (n?L:[]).forEach((l,i)=>tl(l,x+222,y+73+i*26,14,400,TL,'left',w-236));
    if(t<A[1]+.5){lb(()=>rr(x+214,y+56,w-222,62,0,'#fffdf4','#d5e3ea',1));q('기분',x+222,y+80,13);Object.keys(D.MO).forEach((k,i)=>{const X0=x+256+i*28;if(t>A[0]&&k===d.mood)lb(()=>rr(X0-3,y+64,22,22,3,'#ffe3b0'));M.face(k,X0,y+67)});q('날씨',x+222,y+106,13);Object.keys(D.WE).forEach((k,i)=>{if(t>A[1]&&k===d.we)lb(()=>rr(x+253+i*28,y+90,22,22,3,'#ffe3b0'));M.wea(k,x+256+i*28,y+93)})}
    if(n>0&&n<all.length&&t%1<.6){const l=L[L.length-1];lu(()=>rr(x+224+tw(l,14,400),y+60+(L.length-1)*26,1,17,0,'#000'))}}}));
  R.mouse(t,M.up([[0,620,420],[A[0],513+Object.keys(D.MO).indexOf(d.mood)*28,204,1],[A[1],512+Object.keys(D.WE).indexOf(d.we)*28,232,1],[2.4,700,470]]))});
K.clips.find(c=>c.id==='cy-diary').opts=K.clips.find(c=>c.id==='cy-diary').opts.filter(o=>o.k!=='bg');
/* ── 쪽지 ── */
screen('cy-note','note',[270,130,350,320],(t,bg)=>{const u=U0,n=X.nt,v=who(n.from),A=[2.6,5.4],r=type(n.re,t,3,1.9).split('\n').slice(0,6);
  bg(()=>M.hw(()=>M.hp(u,t+3,{r:M.home(u,t,{})})));
  if(t>.7&&t<A[0]+.12)M.pop('쪽지 보기',270,130,330,310,()=>{face('cy-nt-face',v,14,12,44);q('보낸 사람',68,30,13,400,'#777');tl(n.from,130,30,13.5,700,'#238db3','left',180);tl(n.time,68,49,12,400,GY,'left',240);lb(()=>rr(14,66,296,146,0,'#fffdf4','#ddd',1));n.x.split('\n').slice(0,5).forEach((l,i)=>tl(l,26,92+i*24,14,400,TL,'left',280));M.bt('답장',58,230,66,press(t,A[0]),1);M.bt('삭제',130,230,66,0);M.bt('닫기',202,230,66,0)});
  if(t>=A[0]+.12&&t<A[1]+.12)M.pop('쪽지 보내기',290,150,330,300,()=>{q('받는 사람',14,30,13,400,'#777');M.box(80,14,140,23);tl(n.from,88,31,13.5,400,TL,'left',128);M.box(14,48,296,158);r.forEach((l,i)=>tl(l,24,72+i*23,14,400,'#222','left',278));if(t%1<.55)lu(()=>rr(26+Math.min(278,tw(r[r.length-1],14,400)),58+(r.length-1)*23,1,18,0,'#000'));M.bt('보내기',88,222,74,press(t,A[1]),1);M.bt('취소',170,222,66,0)});
  if(t>A[1]+.25)M.ask(n.from+'님께 쪽지를 보냈습니다.',270,230,330,0,{t:'쪽지',ok:1});R.mouse(t,[[0,560,470],[A[0],364,401,1],[A[1],418,412,1],[A[1]+1.1,560,470]])});
/* ── 일촌 맺기 ── */
screen('cy-ilchon','ilchon',[230,150,410,284],(t,bg)=>{const u=U0,I=X.il,v=who(I.name),b=4,ok=t>b+.6;
  bg(()=>M.hw(()=>M.hp(u,t+3,{own:0,r:M.home(u,t,{own:0})})));
  if(t>.35&&t<b+.15)M.pop('일촌 신청',230,150,410,284,()=>{face('cy-il-face',v,16,14,66);tl(I.name+'님께 일촌을 신청합니다.',96,40,14,700,TL,'left',296);q('일촌이 되면 일촌 공개 글을 볼 수 있습니다.',96,62,12,400,GY);[[I.name+'님은 나의',I.nk,1,.8],['나는 '+I.name+'님의',I.mk,2,.8],['남길 말',I.msg,2.9,.8]].forEach((r,i)=>{const y=96+i*36;tl(r[0],16,y+17,13,400,'#777','left',118);const s=type(r[1],t,r[2],r[3]);M.box(140,y,246,25);tl(s,148,y+17,13.5,400,'#222','left',232);if(t>r[2]-.2&&t<r[2]+r[3]+.1&&t%.8<.5)lu(()=>rr(150+Math.min(232,tw(s,13.5,400)),y+4,1,17,0,'#000'))});M.bt('신청하기',118,212,80,press(t,b),1);M.bt('취소',206,212,70,0)});
  if(ok)M.pop('일촌',250,190,370,196,()=>{M.head(u.mm,60,16,80);face('cy-il-face',v,224,16,80);for(let i=0;i<3;i++){const j=K.S(t,b+.7+i*.12,.4,.5);G({s:j,x:182,y:56},()=>q('♥',160+i*22,64,18,700,'#ff5f86','center'))}tl(u.n+'님과 '+I.name+'님이',182,122,14,400,TL,'center',340);q('일촌이 되었습니다!',182,144,15,700,'#f07818','center')});
  R.mouse(t,[[0,560,470],[.9,470,262],[b,388,406,1],[b+1.6,600,480]])});
/* 인터넷 창 숨기기(미니홈피 설정, 모든 화면에 적용): 제목 줄·상태 줄 없이 페이지만 */
const hw0=M.hw;M.hw=fn=>CYX.noframe()?G({dx:3,dy:29},fn):hw0(fn);
['cy-open','cy-guest','cy-photo','cy-diary','cy-note','cy-ilchon'].forEach(id=>{const c=K.clips.find(q=>q.id===id),d=Object.getOwnPropertyDescriptor(c,'box'),box=d.get?d.get:()=>d.value,draw=c.draw;
  /* 창만 저장(배경 끄기)일 때는 그대로 */
  const bare=()=>CYX.noframe();
  Object.defineProperty(c,'box',{get:()=>bare()?[1018,597]:box(),set(){},configurable:true});
  c.draw=t=>bare()?G({dx:-23,dy:-49},()=>draw(t)):draw(t)});
Object.assign(CYX,{init,dim,picsOf});Object.defineProperty(CYX,'X',{get:()=>X});
})();

/* 12 알림 */
(function(){
const {O,lerp,E,S,IO,T,G,clip,rr,cir,line,grad,shade,txt,tw,wrap,touch}=K,{c01,opt,lb,lp,lt,lu,seg,on,push,ty,IOe,tl,tm,para,kb,cut,roll,F,ask}=IG,{plate}=PH,{W,GN,PU,RD,BL,dk,bgc,gy,ik,sb,LN,fil,card,bg,V,hit,pr,seq,AP,nl,nlg,q,ib,aic,aib,lens,clp,nav,nx,hbar,cur,sbox,btn,sw,chk,tabs,chips,rows,sheet,tst,toast,head,spin,skel,pic,un,ui,av,won,PD,pc,app,DIR}=NV,{home}=NV;
const CT=['전체','뉴스','쇼핑','예약·결제','블로그·카페'],NT=()=>[['bag',PU,'쇼핑','주문한 상품이 배송을 시작했어요','도자기 머그컵 350ml · 내일 도착','방금 전',1],['doc','#4a86f7','뉴스','[속보] 낮부터 찬 바람…오후 비 또는 눈','서촌신문','12분 전',1],['cal',GN,'예약','내일 오후 6시 예약이 있어요','오름 앞 식탁 · 2명','1시간 전',1],['won',GN,'네이버페이','103원이 적립되었어요','서촌 카페 결제','2시간 전',0],['cmt','#ff8a3d','카페','새 댓글이 달렸어요','“저도 이 길 걸어 봤어요!”','어제',0],['heart','#f04a78','클립','서촌 산책 님이 새 클립을 올렸어요','비 오는 날 서촌 골목 걷기','어제',0]],BD={'':['검색','find','주말 전국 비 또는 눈 소식','관심 검색어 “주말 날씨”의 새 소식이에요'],s:['쇼핑','bag','찜한 상품이 30% 할인 중이에요','소이 캔들 우디향 200g'],p:['네이버페이','won','10,320원이 결제되었어요','서촌 카페 · 포인트 103원 적립'],r:['예약','cal','내일 오후 6시 예약이 있어요','오름 앞 식탁 · 2명']},KD=seg('nt','알림',[['','검색 알림'],['s','쇼핑 알림'],['p','결제 알림'],['r','예약 알림']]);
const nt=o=>{o=o||{};bg();const ls=NT(),hs=o.hs||[],off=o.off||0;clip(0,160,393,700,0,()=>{let y=160-(o.sc||0);const A=(o.add||0)>0?[['bag',PU,'쇼핑','찜한 상품이 할인을 시작했어요','소이 캔들 우디향 200g · 30%','방금 전',1]].concat(ls):ls;(o.f?A.filter(o.f):A.concat(o.sc?ls:[])).forEach((e,i)=>{const isN=(o.add||0)>0&&i===0,k=isN?c01(o.add):hs[i]==null?1:hs[i];if(k>.01)AP(isN?null:o.ap,i,()=>G({a:isN?k:1},()=>clip(0,y,393,92*k+1,0,()=>{const un1=e[6]&&!(o.read>0&&(o.read>=1||true)&&(o.rall||i===o.ri))?1:e[6]*(1-(o.read||0)),dx=o.dx&&o.dx[0]===i?o.dx[1]:0;if(dx>0){lu(()=>rr(393-dx,y,dx+2,92,0,RD));if(dx>50)tm('삭제',393-dx/2,y+52,16,700,W)}G({dx:-dx},()=>{lb(()=>{rr(0,y,393,92,0,bgc());if(un1>0)G({a:un1},()=>rr(0,y,393,92,0,dk()?'#12241a':'#f0fbf5'))});if(o.p&&o.p[0]===i)lu(()=>G({a:.06*o.p[1]},()=>rr(0,y,393,92,0,ik())));lu(()=>{cir(40,y+38,20,fil());q(e[0],40,y+38,21,e[1])});tl(e[2],72,y+25,13,600,sb());tl(e[5],374-tw(e[5],13,400),y+25,13,400,sb());tl(e[3],72,y+48,16,600,null,'left',296);tl(e[4],72,y+70,14.500,400,sb(),'left',290);if(un1>0)lu(()=>G({a:un1},()=>cir(372,y+44,4,GN)));lb(()=>rr(72,y+91,321,.8,0,LN()))})})));y+=92*k})});head('알림',{ic:['gear'],r:null,pb:o.pb});tl('모두 읽음',312-tw('모두 읽음',14.500,600)+10,87,14.500,600,sb());return tabs(112,CT,o.tb||0,{z:15.500,g:20,lc:GN})};
/* 알림 화면: 한 모션. 고른 동작(jn_noti-in)에 따라 이어 그림 */
V(12,'noti-in','알림 화면',2.800,'종 단추, 알림 목록|종을 누르면 화면이 밀려 들어오고 알림이 차례로 나타남|검색 홈|알림 화면',2,t=>{switch(opt('jn_noti-in')){
case 'noti-scroll':{nt({sc:K.roll(t,240*IOe(t,.5,1),160,420)+.01});touch(210,640-230*E(t,.5,.6),IO(t,.4,1,.12));break}
case 'noti-cat':{const n=+(opt('n')||1),v=E(t,.7,.3),f=[0,e=>e[2]==='뉴스',e=>e[2]==='쇼핑',e=>e[2]==='예약'||e[2]==='네이버페이',e=>e[2]==='카페'||e[2]==='클립'][n];nt({tb:n*v,f:t>.75?f:null,ap:t>.75?seq(t,.78,.08):null});hit([0,76,134,204,290][n],140,t,.65);break}
case 'noti-read':{const all=opt('m')==='a',a=.7;nt({read:E(t,a+.05,.3),ri:0,rall:all,p:all?null:[0,pr(t,a)]});all?hit(290,82,t,a):hit(200,206,t,a);break}
case 'noti-delete':{const a=1.600,k=E(t,a+.05,.35),d=80*IOe(t,.5,.5);nt({dx:[1,d+(393-80)*E(t,a,.25)],hs:[1,1-k]});if(t<1.200)touch(320-110*E(t,.45,.5),298,IO(t,.4,1.050,.1));hit(353,298,t,a);break}
default:{const k=S(t,.6,.45,1);push(k,()=>home({pn:pr(t,.5)}),()=>nt({ap:seq(t,.85,.08)}));hit(363,84,t,.5);}}},{parts:[1.500,2.400],act:'jn_noti-in',opts:[seg('jn_noti-in','보여 줄 것',[['','알림 화면 열기'],['noti-scroll','알림 목록 스크롤'],['noti-cat','알림 종류 넘기기'],['noti-read','알림 읽음 표시'],['noti-delete','알림 지우기']]),
 on('noti-cat',seg('n','종류',CT.slice(1).map((s,i)=>[i?String(i+1):'',s]))),
 on('noti-read',seg('m','읽기',[['','하나'],['a','모두 읽음']]))],by:{
'noti-scroll':{dur:3,parts:null,sp:'알림 줄|위로 밀면 지난 알림이 이어서 보임|위쪽 알림|지난 알림'},
'noti-cat':{dur:2.400,parts:null,sp:'종류 탭, 알림 줄|탭을 누르면 밑줄이 움직이고 그 종류의 알림만 남음|전체|고른 종류'},
'noti-read':{dur:2.400,parts:null,sp:'초록 점, 옅은 바탕|알림을 누르거나 모두 읽음을 누르면 초록 바탕과 점이 사라짐|새 알림|읽은 알림'},
'noti-delete':{dur:2.800,parts:null,sp:'옆으로 민 알림, 빨간 삭제 칸|왼쪽으로 밀면 삭제가 나오고 누르면 줄이 접히며 사라짐|알림 목록|지운 목록'}}});
/* 잠금 화면·배너 */
const push1=(y,e,o)=>{lb(()=>plate(14,y,365,76,25,{op:o&&o.op}));app(48,y+38,40);tl(e[2],80,y+33,16,600,null,'left',232);tl(e[3],80,y+55,15,400,null,'left',280);const w='지금';tl(w,363-tw(w,13,400),y+32,13,400,PH.sub())};
/* 새 알림: 한 모션. 고른 동작(jn_noti-new)에 따라 이어 그림 */
V(12,'noti-new','새 알림',2.600,'새 알림 줄|맨 위에 새 알림이 끼어들며 나머지가 아래로 밀림|알림 화면|새 알림',2,t=>{switch(opt('jn_noti-new')){
case 'noti-go':{const m=opt('m'),n=m==='n'?1:0,k=S(t,.7,.45,1);push(k,()=>nt({p:[n,pr(t,.6)]}),()=>n?NV.art({ap:seq(t,.95,.1)}):NV.prod({ap:seq(t,.95,.08)}));hit(200,206+n*92,t,.6);break}
case 'push':{const e=BD[opt('nt')],lk=opt('w')==='l';if(lk){lb(()=>HM.wall(0));IG.bar(W);tm('12월 18일 금요일',196,150,20,600,W);tm('9:41',196,238,92,600,W);const k=S(t,.4,.55,.8);G({a:c01(k),dy:(1-k)*90,s:.92+.08*c01(k),x:196,y:700},()=>push1(660,e))}else{lb(()=>HM.wall(0));lu(()=>HM.home({t:0,k:1,skip:4}));const k=S(t,.4,.5,.85)*(1-E(t,2.700,.3));IG.bar(W);G({dy:-150*(1-k)},()=>push1(58,e,{op:1}))}break}
default:{nt({add:Math.max(.001,S(t,.8,.5,1))});}}},{parts:[.7,2.200],act:'jn_noti-new',opts:[seg('jn_noti-new','보여 줄 것',[['','새 알림 들어오기'],['noti-go','알림에서 서비스로'],['push','푸시 알림 (배너·잠금 화면)']]),
 on('noti-go',seg('m','알림',[['','쇼핑'],['n','뉴스']])),
 on('push',KD),
 on('push',seg('w','자리',[['','위쪽 배너'],['l','잠금 화면']]))],by:{
'noti-go':{dur:2.600,parts:[1.500,2.200],sp:'알림 줄, 이어지는 화면|알림을 누르면 그 서비스 화면이 밀려 들어옴|알림 화면|서비스 화면'},
'push':{dur:3.200,parts:[1,2.600],sp:'앱 아이콘, 제목, 내용|위에서 내려오거나 잠금 화면 아래에서 떠오름|빈 화면|알림'}}});
Object.assign(NV,{nt,push1,BD,KD});
})();

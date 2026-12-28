/* 01 피드 */
(function(){
const {O,lerp,E,S,IO,T,G,clip,rr,cir,line,grad,tw,wrap,touch}=K,{c01,opt,lb,lp,lt,lu,seg,push:nav,ty,IOe,kb,ask,DIR}=IG,{W,BK,MU,CD,C2,LN,RD,BL,GN,YL,KT,V,F,bg,hit,pr,seq,AP,tl,tm,tr,para,pm,q,ib,logo,pic,self,PW,PHH,dual,blur,btn,sw,rows,head,sheet,toast,tst,skel,spin,av,un,nm,cur,inp,EMJ,rm,app,mmss,PS,top,post,HP,HH,feed,capb,CY,cam,send,CM,det,cbar,prof,cell,CW,CH,cpos,mem,day,frow,frs,PN,NK,push}=BR;
/* 피드: 한 모션. 고른 동작에 따라 이어 그림 */
V(1,'launch','피드',3,'앱 아이콘, 로고, 피드|아이콘이 커지며 검은 화면이 되고 로고가 뜬 뒤 친구들의 비리얼이 나타남|홈 화면|피드',2,t=>{switch((K.O.opt||{})['jn_br-launch']){
case 'br-feed-in':{return feed({ap:seq(t,.25,.12)});break}
case 'br-feed-scroll':{const N=PS();feed({ls:N.concat(N,N,N,N,N),sc:Math.max(0,K.roll(t,HP*(IOe(t,.5,.9)+IOe(t,2.100,.9)),HP,HP*30))});[.45,2.050].forEach(b=>touch(210,640-330*E(t,b,.55),IO(t,b-.1,b+.55,.12)));break}
case 'br-feed-lock':{const m=opt('m')==='u',k=m?E(t,1.200,.7):0;feed({lk:1-k,ap:seq(t,.1,.08),cap:m?0:1,po:{0:{pl:m?0:pr(t,2.400)}},mine:0});if(m);else hit(196.500,495,t,2.400);break}
case 'br-photo-swap':{const x=opt('dir')==='x',k=E(t,.8,.35);feed({po:{0:{sw:x?1-k:k,pp:pr(t,.8)}}});hit(83,298,t,.8);break}
case 'br-photo-move':{const x=opt('dir')==='x',k=IOe(t,.7,.7),e=S(t,1.350,.4,.8),v=t<1.350?k*.88:lerp(.88*k,1,e),p=x?1-v:v;feed({po:{0:{px:p,pp:IO(t,.55,1.350,.15)*.8}}});touch(lerp(83,310,p),300+Math.sin(k*3.140)*26*(t<1.400?1:0),IO(t,.5,1.350,.12));break}
default:{const a=.5,k=c01(S(t,a,.45,1)),o=E(t,1.500,.35);lb(()=>HM.wall(0));lu(()=>HM.home({t:0,k:1,skip:4}));IG.bar(W);if(k>0){const x=lerp(62,0,k),y=lerp(690,0,k),w=lerp(62,393,k),h=lerp(62,852,k);G({a:c01(k*3)},()=>clip(x,y,w,h,lerp(15,0,k),()=>{lb(()=>rr(-2,-2,397,860,0,BK));if(o<1)logo(196.500,440,40,c01(k*2-1)*(1-o));if(o>0)G({a:K.ts(o)},()=>feed({ap:seq(t,1.600,.06)}))}))}else app(93,721,62);hit(93,721,t,a-.050);}}},K.one('jn_br-launch',['br-launch','br-feed-in','br-feed-scroll','br-feed-lock','br-photo-swap','br-photo-move'],[{parts:[1.500,2.500]},
 {parts:[1.500,2.300]},
 null,
 {opts:[seg('m','상태',[['','가려짐'],['u','올린 뒤 풀림']])]},
 {opts:[DIR('앞쪽을 크게','뒤쪽을 크게')]},
 {opts:[DIR('오른쪽으로','왼쪽으로')]}]));
K.acts('jn_br-launch',[['br-launch','앱 실행'],['br-feed-in','피드 순서대로 나타남'],['br-feed-scroll','피드 스크롤'],['br-feed-lock','올려야 볼 수 있는 피드'],['br-photo-swap','앞뒤 사진 바꾸기'],['br-photo-move','작은 사진 옮기기']],{'br-launch':{dur:3,parts:[1.5,2.5],box:[393,852],spec:{"el":"앱 아이콘, 로고, 피드","steps":"아이콘이 커지며 검은 화면이 되고 로고가 뜬 뒤 친구들의 비리얼이 나타남","enter":"홈 화면","hold":"","exit":"피드"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'br-feed-in':{dur:2.8,parts:[1.5,2.3],box:[393,852],spec:{"el":"로고, 탭, 게시물","steps":"위쪽 막대가 먼저 보이고 게시물의 이름, 사진, 글이 차례로 나타남","enter":"검은 화면","hold":"","exit":"친구 피드"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'br-feed-scroll':{dur:4,parts:null,box:[393,852],spec:{"el":"친구 게시물","steps":"위로 밀면 다음 친구의 비리얼이 이어지고 위쪽 막대가 줄어듦","enter":"첫 게시물","hold":"","exit":"다음 게시물"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'br-feed-lock':{dur:4,parts:null,box:[393,852],spec:{"el":"흐린 사진, 안내, 비리얼 올리기","steps":"내 비리얼을 올리기 전에는 친구 사진이 흐리고, 올리면 선명해짐","enter":"흐린 피드","hold":"","exit":"보이는 피드"},rl:null,ond:0,poster:null,k:["m:,u","ly:,bg,ph,tx,ui"]},
'br-photo-swap':{dur:2.4,parts:null,box:[393,852],spec:{"el":"큰 사진, 작은 사진","steps":"작은 사진을 누르면 앞쪽과 뒤쪽 사진이 서로 자리를 바꿈","enter":"뒤쪽이 큰 사진","hold":"","exit":"앞쪽이 큰 사진"},rl:null,ond:0,poster:null,k:["dir:,x","ly:,bg,ph,tx,ui"]},
'br-photo-move':{dur:2.8,parts:null,box:[393,852],spec:{"el":"작은 사진","steps":"작은 사진을 끌면 손을 따라오다가 반대쪽 모서리에 붙음","enter":"왼쪽","hold":"","exit":"오른쪽"},rl:null,ond:0,poster:null,k:["dir:,x","ly:,bg,ph,tx,ui"]}});
/* 더보기: 신고·공유·숨기기 */
const MENU=[['share','공유하기'],['user','프로필 보기'],['eyex','이 친구의 비리얼 숨기기'],['flag','신고하기',{red:1,chev:0}]],WHY=['부적절한 사진이에요','스팸이에요','나를 괴롭혀요','다른 이유예요'];
const SA=[['#fee500','#191600','bub','카카오톡'],['#34c759',W,'bub','메시지'],['linear',W,'reel','스토리'],['#3a3a3f',W,'link','링크 복사'],['#3a3a3f',W,'dl','저장']];
const share=BR.share=(k,t,a,o)=>{o=o||{};sheet(k,o.h||392,y=>{dual(o.b==null?0:o.b,o.f==null?1:o.f,146,y+34,101,135,{r:34});tm(o.s||T('비리얼 공유하기'),196.500,y+200,18,800);SA.forEach((e,i)=>AP(seq(t,a,.05),i,()=>{const x=48+i*74.300;G({s:1-.1*(o.pr&&o.pr[0]===i?o.pr[1]:0),x,y:y+252},()=>lu(()=>{cir(x,y+252,27,e[0]==='linear'?grad(x-27,y+279,x+27,y+225,['#feda75','#d62976','#4f5bd5']):e[0]);q(e[2],x,y+252,25,e[1],e[2]==='bub'?{f:e[1]}:{})}));tm(T(e[3]),x,y+299,12.500,600,'#c5c5ca')}))})};
/* 게시물: 한 모션. 고른 동작에 따라 이어 그림 */
V(1,'photo-zoom','게시물',2.800,'사진|두 손가락으로 벌리면 커지고 놓으면 제자리로 돌아감|게시물|제자리',2,t=>{switch((K.O.opt||{})['jn_br-photo-zoom']){
case 'br-post-open':{const k=S(t,.65,.45,1);nav(k,()=>feed({}),()=>{det({ap:seq(t,.85,.08)});cbar()});hit(196.500,788,t,.55);break}
case 'br-post-more':{const a=.5,b=1.500,c=2.700,k=S(t,a+.1,.42,1)*(1-E(t,c+.1,.28)),v=E(t,b+.050,.28);feed({po:{0:{pm:pr(t,a)}}});sheet(k,lerp(292,344,v),y=>{if(v<1)G({a:1-v,dx:-40*v},()=>rows(y+30,MENU.map(e=>[e[0],T(e[1]),e[2]||{chev:0}]),{h:58,pr:[3,pr(t,b)]}));if(v>0)G({a:v,dx:40*(1-v)},()=>{tl(T('신고하는 이유가 뭔가요?'),24,y+48,19,800);rows(y+68,WHY.map(e=>[null,T(e)]),{h:58,pr:[0,pr(t,c)]})})});hit(363,184,t,a);hit(196.500,785,t,b);hit(196.500,605,t,c);break}
case 'br-post-share':{const a=.6,b=1.850;feed({po:{0:{ps:pr(t,a)}}});share(S(t,a+.1,.42,1)*(1-E(t,b+.15,.28)),t,a+.25,{pr:[3,pr(t,b)]});hit(36,721,t,a);hit(271,712,t,b);break}
case 'br-feed-refresh':{const p=Math.max(0,56*(IOe(t,.35,.6)-S(t,1.700,.4,1))),n=t>1.700,N=PS();feed({pull:p,pt:t,ls:n?[N[4]].concat(N.filter((e,i)=>i!==4)):N,ap:n?seq(t,1.700,.1):null});touch(200,330+160*E(t,.35,.6),IO(t,.25,1,.12));break}
case 'br-feed-loading':{const on=opt('m')!=='l',k=on?E(t,1.500,.4):0;if(k<1){bg();top({});G({a:1-k},()=>{skel(16,166,36,36,18,t);skel(62,170,120,13,6,t);skel(62,190,80,11,5,t);skel(16,212,PW,PHH,20,t);skel(16,704,38,38,19,t);skel(62,704,70,38,19,t);skel(20,760,230,14,6,t)})}if(k>0)G({a:k},()=>feed({}));break}
case 'br-not-posted':{const ap=seq(t,.2,.08),a=1.900,k=E(t,a+.050,.2);bg();head(T('오늘의 친구들'));AP(ap,0,()=>tl(T('아직 안 올렸어요'),18,150,18,800));[6,3,7,1].forEach((u,i)=>AP(ap,1+i,()=>{const y=166+i*70;frow(u,y,{sb:[T('마지막 접속 2시간 전'),T('어제 32분 늦음'),T('알림을 놓쳤어요'),T('지금 찍는 중...')][i]});const s=i===0&&k>.5;btn(286,y+15,90,37,s?T('보냄'):T('알려 주기'),{z:14,w:!s,p:i===0?pr(t,a):0})}));AP(ap,6,()=>tl(T('올렸어요'),18,486,18,800));[2,5,4].forEach((u,i)=>AP(ap,7+i,()=>{const y=502+i*70;frow(u,y,{sb:[T('제시간에'),T('5분 늦음'),T('32분 늦음')][i]});dual([1,4,3][i],u,334,y+5,42,56,{r:50,fr:1})}));hit(331,199,t,a);break}
case 'br-post-del':{const a=.7,b=2.200,m=1-E(t,b+.2,.4);feed({mine:m});if(t<1.300)sheet(S(t,.15,.35,1)*(1-E(t,a+.1,.2)),160,y=>rows(y+32,[['trash',T('내 비리얼 지우기'),{red:1,chev:0}]],{h:58,pr:[0,pr(t,a)]}));ask(t,{ti:T('오늘의 비리얼을 지울까요?'),bd:T('지우면 친구들의 비리얼도 다시 볼 수 없어요.'),bs:[[T('취소'),''],[T('지우기'),'d']]},a+.2,b,1);hit(196.500,753,t,a);break}
default:{const k=IOe(t,.5,.7)*(1-S(t,1.850,.4,1)),p=PS()[0],s=1+.95*k;feed({});if(k>.012){lu(()=>rr(-2,-2,397,860,0,`rgba(0,0,0,${.55*c01(k)})`));G({s,x:230,y:440},()=>dual(p[3],p[4],16,212,PW,PHH,{fr:1}));}const f=IO(t,.4,1.850,.12),d=34+70*k;touch(230-d,440+d*.6,f);touch(230+d,440-d*.6,f);}}},K.one('jn_br-photo-zoom',['br-photo-zoom','br-post-open','br-post-more','br-post-share','br-feed-refresh','br-feed-loading','br-not-posted','br-post-del'],[null,
 {parts:[1.500,2.200]},
 {parts:[.9,3.900]},
 {parts:[1.200,2.700]},
 null,
 {opts:[seg('m','동작',[['','게시물로 바뀜'],['l','계속 불러옴']])]},
 {parts:[1.400,2.600]},
 null]));
K.acts('jn_br-photo-zoom',[['br-photo-zoom','사진 확대'],['br-post-open','게시물 자세히 보기'],['br-post-more','게시물 더보기·신고'],['br-post-share','게시물 공유'],['br-feed-refresh','당겨서 새로고침·새 게시물'],['br-feed-loading','게시물 불러오는 중'],['br-not-posted','아직 안 올린 친구'],['br-post-del','내 비리얼 지우기']],{'br-photo-zoom':{dur:2.8,parts:null,box:[393,852],spec:{"el":"사진","steps":"두 손가락으로 벌리면 커지고 놓으면 제자리로 돌아감","enter":"게시물","hold":"","exit":"제자리"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'br-post-open':{dur:2.6,parts:[1.5,2.2],box:[393,852],spec:{"el":"게시물, 댓글, RealMoji","steps":"사진 아래를 누르면 상세 화면이 밀려 들어오고 댓글이 차례로 나타남","enter":"피드","hold":"","exit":"상세 화면"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'br-post-more':{dur:4.4,parts:[0.9,3.9],box:[393,852],spec:{"el":"더보기 판, 신고 이유","steps":"점 세 개를 누르면 판이 올라오고 신고를 고르면 이유를 고름","enter":"피드","hold":"","exit":"신고한 뒤"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'br-post-share':{dur:3,parts:[1.2,2.7],box:[393,852],spec:{"el":"공유 판, 앱 단추","steps":"비행기 단추를 누르면 공유 판이 올라오고 링크 복사를 누름","enter":"피드","hold":"","exit":"링크 복사됨"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'br-feed-refresh':{dur:3,parts:null,box:[393,852],spec:{"el":"도는 고리, 새 게시물","steps":"아래로 당기면 고리가 돌고 새 비리얼이 맨 위에 끼어듦","enter":"피드","hold":"","exit":"새 게시물"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'br-feed-loading':{dur:2.6,parts:null,box:[393,852],spec:{"el":"회색 칸","steps":"회색 칸 위로 빛이 지나가다가 게시물로 바뀜","enter":"회색 칸","hold":"","exit":"게시물"},rl:null,ond:0,poster:null,k:["m:,l","ly:,bg,ph,tx,ui"]},
'br-not-posted':{dur:3,parts:[1.4,2.6],box:[393,852],spec:{"el":"친구 사진, 상태, 재촉 단추","steps":"아직 올리지 않은 친구가 한 명씩 나타나고 알려 주기를 누르면 보냄으로 바뀜","enter":"빈 화면","hold":"","exit":"친구 상태"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'br-post-del':{dur:3.6,parts:null,box:[393,852],spec:{"el":"내 게시물, 확인 창","steps":"내 비리얼을 지우면 정말 지울지 묻고 사라짐","enter":"내 비리얼이 있는 피드","hold":"","exit":"지운 피드"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();

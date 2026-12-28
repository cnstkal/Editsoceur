/* 01 홈 피드 */
(function(){
const {O,lerp,E,S,IO,T,G,clip,rr,cir,line,grad,tw,wrap,press,touch}=K,{c01,opt,lb,lp,lt,lu,seg,cut,movie,push,ty,kb,ask,DIR,KT,tl,tm}=IG,{W,B,RD,GN,dk,bgc,sep,ik,sb,LN,fil,f2,sel,blu,bg,V,F,hit,pr,seq,AP,tr,para,pm,q,ib,ms,fmark,disc,app,logo,RN,RE,RC,rx,TN,nx,nav,btn,chips,sw,chk,rows,head,sheet,toast,tst,skel,spin,pic,av,nm,who,cur,cnt,inp,PS,sepb,topb,wr,SP,stories,PIH,ptop,pht,post,cx,HOF,home,CS,com,chh,clist,cbar,cms,det,story,RL,reel,reels,FR,frq,friends,prow,group,prof,MB,ML,mlist,room}=FB,mix=(k,A,B)=>{const u=c01(k);if(u<1)A();if(u>0)G({a:K.ts(u)},B)},up=(k,A,B)=>{const u=k>.997?1:c01(k);if(u<1)A();if(u>0)G(K.go(u,852,'dy'),()=>clip(0,0,393,852,0,B))};

const skl=t=>{bg();clip(0,112,393,662,0,()=>{skel(15,119,38,38,19,t);skel(64,130,220,15,7,t);sepb(164);for(let i=0;i<4;i++)skel(12+i*113,180,106,168,12,t);sepb(359);[0,1].forEach(j=>{const y=364+j*430;skel(14,y+12,39,39,20,t);skel(62,y+16,130,13,6,t);skel(62,y+36,80,11,5,t);skel(14,y+66,340,12,6,t);skel(14,y+86,250,12,6,t);skel(0,y+112,393,300,0,t)})});topb();nav(0)};
/* 피드: 한 모션. 고른 동작에 따라 이어 그림 */
V(1,'launch','피드',3.200,'앱 아이콘, 로고, 홈 화면|아이콘을 누르면 화면이 커지며 파란 로고가 나오고 피드가 열림|홈 화면|피드',2,t=>{switch((K.O.opt||{})['jn_fb-launch']){
case 'fb-load':{const k=E(t,1.200,.3);if(k<1)skl(t);if(k>0)G({a:k},()=>home({ap:seq(t,1.200,.08)}));break}
case 'fb-scroll':{const x=opt('dir')==='x',s=x?1500-K.roll(t,E(t,.6,1.200)*600,600,1.200):K.roll(t,E(t,.6,1)*430+E(t,2,1)*470+E(t,3.300,1)*520,520,3.300);home({sc:Math.max(0,s),hd:x?1-E(t,.7,.3):E(t,.7,.3),u:t});[.6,2,3.300].forEach((a,i)=>{if(!x||i===0)touch(230,x?300+260*E(t,a,.4):560-260*E(t,a,.4),IO(t,a-.1,a+.35,.1))});break}
case 'fb-refresh':{const p=60*E(t,.5,.4)-60*E(t,1.900,.35);home({pull:p,pt:t,ls:t>1.900?[PS()[4],PS()[0]]:PS(),nw:t>1.900?S(t,1.950,.45,1):null});touch(196,260+170*E(t,.45,.45),IO(t,.4,1,.12));break}
case 'fb-stories':{const s=K.roll(t,E(t,.6,.8)*113+E(t,1.900,.8)*141,113,1.900);home({st:{sc:Math.min(s,298)}});[.6,1.900].forEach(a=>touch(300-170*E(t,a-.05,.4),260,IO(t,a-.12,a+.3,.1)));break}
case 'fb-post':{const m=opt('m'),i={'':0,p:1,v:3,x:0}[m],p=PS()[i].slice(),ap=seq(t,.3,.12);if(m==='x'){p[3]=[];p[2]=T('요즘 다들 어떤 책 읽고 계세요? 추천 하나씩만 부탁드려요.')}bg();const y=120;post(p,y,{ap,u:t});topb();nav(0);break}
case 'fb-tabs':{const m=+opt('m2')||3,k=E(t,.9,.18);const scr=()=>{const ap=seq(t,.95,.05);m===3?friends({ap}):m===1?reels({r:{u:t}}):m===2?FB.gtab({ap}):m===4?FB.noti({ap}):FB.menu({ap})};mix(k,()=>home({np:{[m]:pr(t,.85)}}),scr);hit(nx(m),803,t,.85);break}
default:{const a=.6,k=S(t,a+.05,.5,1),h=E(t,1.700,.3);if(k<1){lb(()=>HM.wall(0));IG.bar(W);G({s:1-.08*pr(t,a),x:196.500,y:420},()=>app(196.500,420,74));tm('Facebook',196.500,478,14,500,W)}if(k>0&&h<1)clip(lerp(159.500,0,k),lerp(383,0,k),lerp(74,393,k),lerp(74,852,k),lerp(18,0,k),()=>{bg();disc(196.500,410,lerp(37,40,k));G({a:c01(k*2-1)},()=>{tm('from',196.500,770,14,400,sb());tm('Meta',196.500,794,19,700)});if(k>.5)IG.bar(ik())});if(h>0)G({a:h},()=>home({ap:seq(t,1.800,.07)}));hit(196.500,420,t,a);}}},K.one('jn_fb-launch',['fb-launch','fb-load','fb-scroll','fb-refresh','fb-stories','fb-post','fb-tabs'],[{parts:[2.400,2.900]},
 {parts:[1.900,2.400]},
 {parts:[.5,4.300],opts:[DIR('올리기','내리기')]},
 {parts:[.4,2.500]},
 {parts:[.5,2.900]},
 {parts:[1.100,2.200],opts:[seg('m','종류',[['','사진'],['p','페이지·여러 장'],['v','추천 동영상'],['x','글만']])]},
 K.ren({parts:[1.500,2.200],opts:[seg('m','탭',[['','친구'],['1','릴스'],['2','그룹'],['4','알림'],['5','더 보기']])]},{"m":"m2"})]));
K.acts('jn_fb-launch',[['fb-launch','앱 실행·로고'],['fb-load','피드 불러오기'],['fb-scroll','피드 넘기기'],['fb-refresh','당겨서 새로고침'],['fb-stories','스토리 줄 넘기기'],['fb-post','게시물 등장'],['fb-tabs','아래 탭 옮기기']],{'fb-launch':{dur:3.2,parts:[2.4,2.9],box:[393,852],spec:{"el":"앱 아이콘, 로고, 홈 화면","steps":"아이콘을 누르면 화면이 커지며 파란 로고가 나오고 피드가 열림","enter":"홈 화면","hold":"","exit":"피드"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'fb-load':{dur:2.8,parts:[1.9,2.4],box:[393,852],spec:{"el":"회색 자리, 스토리, 게시물","steps":"회색 자리가 반짝이다가 스토리와 게시물이 차례로 채워짐","enter":"회색 자리","hold":"","exit":"홈 피드"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'fb-scroll':{dur:5,parts:[0.5,4.3],box:[393,852],spec:{"el":"위쪽 막대, 게시물","steps":"올리면 로고 막대가 숨고 게시물이 이어지며, 내리면 막대가 다시 나타남","enter":"맨 위","hold":"","exit":"아래 게시물"},rl:null,ond:0,poster:null,k:["dir:,x","ly:,bg,ph,tx,ui"]},
'fb-refresh':{dur:3,parts:[0.4,2.5],box:[393,852],spec:{"el":"도는 고리, 새 게시물","steps":"아래로 당기면 고리가 돌고 새 게시물이 맨 위에 들어옴","enter":"홈 피드","hold":"","exit":"새 피드"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'fb-stories':{dur:3.6,parts:[0.5,2.9],box:[393,852],spec:{"el":"스토리 카드","steps":"옆으로 밀면 카드가 이어서 지나감","enter":"첫 카드","hold":"","exit":"다음 카드"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'fb-post':{dur:2.6,parts:[1.1,2.2],box:[393,852],spec:{"el":"작성자, 글, 사진, 반응 줄","steps":"작성자, 글, 사진, 버튼 순서로 나타남","enter":"빈 화면","hold":"","exit":"게시물"},rl:null,ond:0,poster:null,k:["m:,p,v,x","ly:,bg,ph,tx,ui"]},
'fb-tabs':{dur:2.6,parts:[1.5,2.2],box:[393,852],spec:{"el":"아래 탭, 파란 줄, 화면","steps":"탭을 누르면 아이콘이 파랗게 채워지고 화면이 바로 바뀜","enter":"홈","hold":"","exit":"누른 탭"},rl:null,ond:0,poster:null,k:["m2:,1,2,4,5","ly:,bg,ph,tx,ui"]}});
const MN=()=>[['save',T('게시물 저장'),{sb:T('저장됨에 추가됩니다')}],['bell',T('이 게시물 알림 켜기')],['plus',T('관심 있음'),{sb:T('비슷한 게시물이 더 많이 보입니다')}],['x',T('관심 없음'),{sb:T('비슷한 게시물이 적게 보입니다')}],['clock',nm(1)+T(' 님 30일 동안 숨기기')],['flag',T('게시물 신고'),{sb:T('작성자에게는 알리지 않습니다')}]];
/* 게시물 메뉴: 한 모션. 고른 동작에 따라 이어 그림 */
V(1,'more','게시물 메뉴',3.600,'아래에서 올라오는 메뉴|점 세 개를 누르면 메뉴가 올라오고 저장을 누름|게시물|저장됨',2,t=>{switch((K.O.opt||{})['jn_fb-more']){
case 'fb-hide':{const a=.8,k=E(t,a+.1,.4),ls=PS();home({sc:40,ls,gp:76,nw:1-k,po:{0:{px:pr(t,a)}}});if(k>0){const y=HOF()-34;G({a:k},()=>{lb(()=>rr(0,y-6,393,76,0,bgc()));lu(()=>q('x',34,y+31,22));tl(T('게시물을 숨겼습니다'),66,y+27,16,600);tl(T('비슷한 게시물을 적게 보여 드립니다.'),66,y+48,13.500,400,sb(),'left',210);btn(298,y+14,82,34,T('취소'),{z:14.500})});topb();nav(0,{bd:{4:3}})}hit(366,355,t,a);break}
default:{const a=.7,b=2,k=S(t,a+.05,.45,1)*(1-E(t,b+.15,.28)),ap=seq(t,a+.15,.05);home({sc:40,po:{0:{pm:pr(t,a)}}});sheet(k,420,y=>rows(y+28,MN(),{h:62,ap,pr:[0,pr(t,b)]}));hit(331,355,t,a);hit(196,491,t,b);}}},K.one('jn_fb-more',['fb-more','fb-hide'],[{parts:[1.400,3.200]},
 {parts:[.7,2.800]}]));
K.acts('jn_fb-more',[['fb-more','게시물 더 보기 메뉴'],['fb-hide','게시물 숨기기']],{'fb-more':{dur:3.6,parts:[1.4,3.2],box:[393,852],spec:{"el":"아래에서 올라오는 메뉴","steps":"점 세 개를 누르면 메뉴가 올라오고 저장을 누름","enter":"게시물","hold":"","exit":"저장됨"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'fb-hide':{dur:3.4,parts:[0.7,2.8],box:[393,852],spec:{"el":"X 단추, 숨김 안내","steps":"X를 누르면 게시물이 접히고 실행 취소 줄이 남음","enter":"게시물","hold":"","exit":"숨김 안내"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();

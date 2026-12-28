/* 06 릴스 */
(function(){
const {O,lerp,E,S,IO,T,G,clip,rr,cir,line,grad,tw,wrap,press,touch}=K,{c01,opt,lb,lp,lt,lu,seg,cut,movie,push,ty,kb,ask,DIR,KT,tl,tm}=IG,{W,B,RD,GN,dk,bgc,sep,ik,sb,LN,fil,f2,sel,blu,bg,V,F,hit,pr,seq,AP,tr,para,pm,q,ib,ms,fmark,disc,app,logo,RN,RE,RC,rx,TN,nx,nav,btn,chips,sw,chk,rows,head,sheet,toast,tst,skel,spin,pic,av,nm,who,cur,cnt,inp,PS,sepb,topb,wr,SP,stories,PIH,ptop,pht,post,cx,HOF,home,CS,com,chh,clist,cbar,cms,det,story,RL,reel,reels,FR,frq,friends,prow,group,prof,MB,ML,mlist,room}=FB,mix=(k,A,B)=>{const u=c01(k);if(u<1)A();if(u>0)G({a:K.ts(u)},B)},up=(k,A,B)=>{const u=k>.997?1:c01(k);if(u<1)A();if(u>0)G(K.go(u,852,'dy'),()=>clip(0,0,393,852,0,B))};
const D=(p,o)=>Object.assign({dk:1,parts:p},o),AX=364,AT={like:478,cm:540,sh:602};
/* 릴스: 한 모션. 고른 동작에 따라 이어 그림 */
V(6,'enter','릴스',2.600,'릴스 화면, 아래 탭|릴스 탭을 누르면 화면이 검게 바뀌고 영상이 가득 참|홈 피드|릴스',2,t=>{switch((K.O.opt||{})['jn_fb-reel-enter']){
case 'fb-reel-swipe':{const x=opt('dir')==='x',a=K.roll(t,S(t,.9,.45,1)+S(t,2.800,.45,1),1,2.800);reels({at:x?Math.max(0,2-a):a,u:t,r:{u:t}});[.9,2.800].forEach(b=>touch(180,x?320+260*E(t,b-.12,.35):580-260*E(t,b-.12,.35),IO(t,b-.2,b+.2,.1)));break}
case 'fb-reel-like':{const d=opt('m')==='d',a=.8,k=S(t,a+(d?.1:0),.45,.5);reels({r:{u:t,lk:k,p:{thumb:d?0:pr(t,a)}}});if(d){const o=1-E(t,a+.75,.25);if(k>.01&&o>0)G({a:o,s:Math.max(.01,k),x:196.500,y:380,dy:-30*(1-o)},()=>rx(0,196.500,380,50));touch(196.500,380,Math.max(IO(t,a-.2,a-.1,.06),IO(t,a,a+.1,.06)))}else hit(AX,AT.like,t,a);break}
case 'fb-reel-comments':{const a=.7;reels({r:{u:t,p:{bub:pr(t,a)}}});cms(S(t,a+.05,.48,1),{H:560,n:7000,ap:seq(t,a+.2,.08),cs:[[3,T('빗소리 들으면서 자고 싶다'),T('2시간'),412],[5,T('여기 우리 동네인데 반갑네요'),T('1시간'),88],[2,T('영상 색감 너무 좋아요'),T('24분'),31],[7,T('다음 편도 기다릴게요'),T('9분'),12]]});hit(AX,AT.cm,t,a);break}
case 'fb-reel-share':{const a=.7,b=2;reels({r:{u:t,p:{shr:pr(t,a)}}});FB.shs(S(t,a+.05,.45,1)*(1-E(t,b+.7,.3)),{ap:seq(t,a+.15,.06),p2:pr(t,b),sent:S(t,b+.1,.35,.6)});hit(AX,AT.sh,t,a);hit(46,644,t,b);break}
case 'fb-reel-save':{const a=.7,b=1.900;reels({r:{u:t,p:{more:pr(t,a)}}});sheet(S(t,a+.05,.45,1)*(1-E(t,b+.15,.28)),322,y=>rows(y+26,[['save',T('릴스 저장')],['plus',T('관심 있음')],['x',T('관심 없음')],['link',T('링크 복사')],['flag',T('동영상 신고')]],{ap:seq(t,a+.15,.05),pr:[0,pr(t,b)]}));hit(AX,734,t,a);hit(196,584,t,b);break}
case 'fb-reel-follow':{const a=.9,w=86+tw(nm(5),15.500,600);reels({r:{u:t,fo:t>a?1:0}});hit(w+24,708,t,a);break}
case 'fb-reel-expand':{const a=.8;reels({r:{u:t,ex:S(t,a,.4,1)}});hit(150,736,t,a);break}
case 'fb-reel-pause':{const a=.8,b=2,v=t<a?t:t<b?a:t-b+a,k=S(t,a,.25,.8)*(1-E(t,b,.2));reels({r:{u:v,pg:.2+v*.05}});if(k>0)G({a:c01(k),s:.7+.3*k,x:196.500,y:390},()=>lu(()=>{cir(196.500,390,36,'rgba(0,0,0,.45)');q('play',199,390,38,W,{f:W})}));hit(196.500,390,t,a);hit(196.500,390,t,b);break}
default:{const k=E(t,.9,.2);mix(k,()=>{home({np:{1:pr(t,.8)}});IG.bar(ik())},()=>{reels({r:{u:t}});IG.bar(W)});if(k<.5)IG.bar(ik());hit(nx(1),803,t,.8);}}},K.one('jn_fb-reel-enter',['fb-reel-enter','fb-reel-swipe','fb-reel-like','fb-reel-comments','fb-reel-share','fb-reel-save','fb-reel-follow','fb-reel-expand','fb-reel-pause'],[D([1.300,2.200]),
 D([.8,4.200],{opts:[DIR('다음','이전')]}),
 D([.7,1.900],{opts:[seg('m','방법',[['','단추 누르기'],['d','두 번 누르기']])]}),
 D([1.500,2.600]),
 D([1.300,3]),
 D([1.300,3]),
 D([.8,1.800]),
 D([1.300,2.200]),
 D([.7,2.500])]));
K.acts('jn_fb-reel-enter',[['fb-reel-enter','릴스 탭 들어가기'],['fb-reel-swipe','위아래로 넘기기'],['fb-reel-like','릴스 좋아요'],['fb-reel-comments','릴스 댓글'],['fb-reel-share','릴스 공유'],['fb-reel-save','릴스 저장·더 보기'],['fb-reel-follow','팔로우 누르기'],['fb-reel-expand','설명 펼치기'],['fb-reel-pause','멈춤·다시 재생']],{'fb-reel-enter':{dur:2.6,parts:[1.3,2.2],box:[393,852],spec:{"el":"릴스 화면, 아래 탭","steps":"릴스 탭을 누르면 화면이 검게 바뀌고 영상이 가득 참","enter":"홈 피드","hold":"","exit":"릴스"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'fb-reel-swipe':{dur:5,parts:[0.8,4.2],box:[393,852],spec:{"el":"릴스 영상","steps":"위로 밀면 다음 영상이 딱 맞게 멈춤","enter":"첫 릴스","hold":"","exit":"세 번째 릴스"},rl:null,ond:0,poster:null,k:["dir:,x","ly:,bg,ph,tx,ui"]},
'fb-reel-like':{dur:2.4,parts:[0.7,1.9],box:[393,852],spec:{"el":"엄지 단추, 가운데 큰 엄지, 숫자","steps":"단추를 누르거나 영상을 두 번 누르면 엄지가 튀며 파랗게 바뀜","enter":"안 누른 상태","hold":"","exit":"누른 상태"},rl:null,ond:0,poster:null,k:["m:,d","ly:,bg,ph,tx,ui"]},
'fb-reel-comments':{dur:3,parts:[1.5,2.6],box:[393,852],spec:{"el":"줄어드는 영상, 댓글 판","steps":"댓글을 누르면 판이 올라오고 댓글이 차례로 나타남","enter":"릴스","hold":"","exit":"댓글 창"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'fb-reel-share':{dur:3.4,parts:[1.3,3],box:[393,852],spec:{"el":"공유 판","steps":"공유를 누르면 판이 올라오고 친구에게 보내면 체크가 붙음","enter":"릴스","hold":"","exit":"보냄"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'fb-reel-save':{dur:3.4,parts:[1.3,3],box:[393,852],spec:{"el":"더 보기 메뉴","steps":"점 세 개를 누르면 메뉴가 올라오고 저장함","enter":"릴스","hold":"","exit":"저장됨"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'fb-reel-follow':{dur:2.2,parts:[0.8,1.8],box:[393,852],spec:{"el":"팔로우 글","steps":"누르면 팔로잉으로 바뀜","enter":"팔로우","hold":"","exit":"팔로잉"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'fb-reel-expand':{dur:2.6,parts:[1.3,2.2],box:[393,852],spec:{"el":"설명 글, 해시태그","steps":"더 보기를 누르면 설명이 위로 펼쳐짐","enter":"한 줄 설명","hold":"","exit":"펼친 설명"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'fb-reel-pause':{dur:3,parts:[0.7,2.5],box:[393,852],spec:{"el":"가운데 재생 표시, 진행 막대","steps":"영상을 누르면 멈추고 표시가 나타나며 다시 누르면 이어짐","enter":"재생 중","hold":"","exit":"재생 중"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();

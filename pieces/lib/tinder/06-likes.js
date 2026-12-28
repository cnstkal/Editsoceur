/* 06 나를 좋아한 사람 */
(function(){
const {O,lerp,E,S,IO,T,G,clip,rr,cir,line,grad,shade,tw,wrap,press,touch}=K,{c01,opt,lb,lp,lt,lu,seg,cut,push,ty,kb,ask,DIR,KT,tl,tm}=IG,{W,RD,WN,HT,GN,BL,PU,YL,GD,FG,dk,bgc,cd,ik,sb,LN,f2,bg,gr,V,F,hit,pr,seq,AP,tr,para,pm,q,ib,flame,app,vb,por,av,PP,pp,glass,btn,rb,BX,BRR,BI,BY0,acts,NX,nav,SM,stamp,card,deck,topb,sw,chk,rows,head,sheet,toast,tst,spin,cur,chip,chipw,detail,match,spark,EM,LK,BLR,likes,EX,explore,CL,list,MT,room,TR,me,GX,GY,edit,slid,disc,FT,PRC,tier,sub}=TD,D=(p,o)=>Object.assign({dk:1,parts:p},o),mix=(k,A,B)=>{const u=c01(k);if(u<1)A();if(u>0)G({a:K.ts(u)},B)},up=(k,A,B)=>{const u=k>.997?1:c01(k);if(u<1)A();if(u>0)G(K.go(u,852,'dy'),()=>clip(0,0,393,852,0,B))};
/* LIKE 목록: 한 모션. 고른 동작에 따라 이어 그림 */
V(6,'enter','LIKE 목록',2.600,'제목, 사진 칸, 골드 단추|사진 칸이 차례로 나타남. 무료는 흐리게, 골드는 또렷하게 보임|빈 화면|목록',1,t=>{switch((K.O.opt||{})['jn_td-like-enter']){
case 'td-like-open':{const a=.8,k=E(t,a+.05,.22);mix(k,()=>deck({u:t,nav:{p:{2:pr(t,a)}}}),()=>likes({pay:opt('m')==='g'?1:0,ap:seq(t,a+.1,.07)}));IG.bar(k>.5?ik():W);hit(NX(2),795,t,a);break}
case 'td-like-unlock':{const k=E(t,.9,1);likes({pay:k>0?1:0,bl:1-k});break}
case 'td-like-like-back':{const a=.6,b=2,k=S(t,a+.05,.48,1),c=b+.35;up(k,()=>likes({pay:1,pr:[0,pr(t,a)]}),()=>detail(3,{ap:seq(t,a+.25,.06),u:t,act:{p:{3:pr(t,b)},k:{3:c01((t-b)/.6)}}}));IG.bar(k>.5?W:ik());if(t>c){match({i:3,b:S(t,c,.45,1),a:S(t,c+.2,.65,.7),w:S(t,c+.55,.5,.6),ap:seq(t,c+.9,.08),u:t});spark(t-c-.6);IG.bar(W)}hit(104,320,t,a);hit(BX[3],782,t,b);break}
case 'td-like-pass':{const a=.7,k=E(t,1.250,.3);likes({pay:1,gn:0,gk:k});touch(150-110*E(t,a,.5),320,IO(t,a-.12,1.250,.12));break}
case 'td-like-paywall':{const a=.8,k=S(t,a+.05,.5,1);up(k,()=>likes({pg:pr(t,a)}),()=>sub({ap:seq(t,a+.2,.08)}));hit(196.500,722,t,a);break}
default:{return likes({pay:opt('m')==='g'?1:0,ap:seq(t,.2,.08)});}}},K.one('jn_td-like-enter',['td-like-enter','td-like-open','td-like-unlock','td-like-like-back','td-like-pass','td-like-paywall'],[{parts:[1.200,2.200],opts:[seg('m','등급',[['','무료 (흐림)'],['g','골드']])]},
 {parts:[1.600,2.200],opts:[seg('m','등급',[['','무료 (흐림)'],['g','골드']])]},
 {parts:[.8,2.800]},
 {parts:[.5,4]},
 {parts:[.6,2.300]},
 {parts:[1.600,2.500]}]));
K.acts('jn_td-like-enter',[['td-like-enter','LIKE 목록 등장'],['td-like-open','탭에서 LIKE 목록으로'],['td-like-unlock','골드로 흐림 풀리기'],['td-like-like-back','나를 LIKE한 사람과 매치'],['td-like-pass','LIKE 목록에서 넘기기'],['td-like-paywall','흐린 목록에서 구독 안내로']],{'td-like-enter':{dur:2.6,parts:[1.2,2.2],box:[393,852],spec:{"el":"제목, 사진 칸, 골드 단추","steps":"사진 칸이 차례로 나타남. 무료는 흐리게, 골드는 또렷하게 보임","enter":"빈 화면","hold":"","exit":"목록"},rl:null,ond:0,poster:null,k:["m:,g","ly:,bg,ph,tx,ui"]},
'td-like-open':{dur:2.6,parts:[1.6,2.2],box:[393,852],spec:{"el":"아래 탭, 목록","steps":"LIKE 탭을 누르면 목록 화면으로 바뀜","enter":"탐색 화면","hold":"","exit":"목록"},rl:null,ond:0,poster:null,k:["m:,g","ly:,bg,ph,tx,ui"]},
'td-like-unlock':{dur:3.2,parts:[0.8,2.8],box:[393,852],spec:{"el":"흐린 사진, 또렷해지는 사진","steps":"골드가 되면 흐린 사진이 하나씩 또렷해지고 이름이 나타남","enter":"흐린 목록","hold":"","exit":"또렷한 목록"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'td-like-like-back':{dur:4.4,parts:[0.5,4],box:[393,852],spec:{"el":"사진 칸, 프로필, 매치 화면","steps":"칸을 눌러 프로필을 보고 하트를 누르면 바로 매치 화면이 나옴","enter":"목록","hold":"","exit":"매치 화면"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'td-like-pass':{dur:2.8,parts:[0.6,2.3],box:[393,852],spec:{"el":"사진 칸, 줄어드는 칸","steps":"칸을 왼쪽으로 밀면 사라짐","enter":"목록","hold":"","exit":"한 칸 비워진 목록"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'td-like-paywall':{dur:3,parts:[1.6,2.5],box:[393,852],spec:{"el":"골드 단추, 구독 화면","steps":"단추를 누르면 구독 안내가 아래에서 올라옴","enter":"흐린 목록","hold":"","exit":"구독 안내"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();

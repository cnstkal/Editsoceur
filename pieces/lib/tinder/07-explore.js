/* 07 둘러보기 */
(function(){
const {O,lerp,E,S,IO,T,G,clip,rr,cir,line,grad,shade,tw,wrap,press,touch}=K,{c01,opt,lb,lp,lt,lu,seg,cut,push,ty,kb,ask,DIR,KT,tl,tm}=IG,{W,RD,WN,HT,GN,BL,PU,YL,GD,FG,dk,bgc,cd,ik,sb,LN,f2,bg,gr,V,F,hit,pr,seq,AP,tr,para,pm,q,ib,flame,app,vb,por,av,PP,pp,glass,btn,rb,BX,BRR,BI,BY0,acts,NX,nav,SM,stamp,card,deck,topb,sw,chk,rows,head,sheet,toast,tst,spin,cur,chip,chipw,detail,match,spark,EM,LK,BLR,likes,EX,explore,CL,list,MT,room,TR,me,GX,GY,edit,slid,disc,FT,PRC,tier,sub}=TD,D=(p,o)=>Object.assign({dk:1,parts:p},o),mix=(k,A,B)=>{const u=c01(k);if(u<1)A();if(u>0)G({a:K.ts(u)},B)},up=(k,A,B)=>{const u=k>.997?1:c01(k);if(u<1)A();if(u>0)G(K.go(u,852,'dy'),()=>clip(0,0,393,852,0,B))};
/* 둘러보기: 한 모션. 고른 동작에 따라 이어 그림 */
V(7,'enter','둘러보기',2.600,'제목, 큰 카드들|카드가 차례로 떠오르고 그림이 살짝 움직임|빈 화면|둘러보기',1,t=>{switch((K.O.opt||{})['jn_td-explore-enter']){
case 'td-explore-scroll':{explore({sc:Math.min(120,120*E(t,.6,.8)),fl:t});touch(196,600-220*E(t,.55,.5),IO(t,.45,1,.12));break}
case 'td-explore-open':{const i=+(opt('i')||0),a=.6,b=2.200,e=EX()[i],k=c01(S(t,a+.08,.5,1)),d=E(t,b+.15,.3),x=16+(i%2)*184.500,y=144+Math.floor(i/2)*232,ap=seq(t,a+.35,.08);if(k<1)explore({pr:[i,pr(t,a)]});if(k>0)clip(lerp(x,0,k),lerp(y,0,k),lerp(176.500,393,k),lerp(222,852,k),lerp(20,0,k),()=>{bg(cd());tm(e[2],lerp(x+88,196.500,k),lerp(y+128,370,k),lerp(82,150,k),400);AP(ap,0,()=>tm(e[0],196.500,470,30,800));AP(ap,1,()=>pm(T('같은 것을 찾는 사람들만 모여 있어요. 참여하면 내 프로필도 여기에 보여요.'),506,300,16.500,24,sb()));AP(ap,2,()=>btn(28,744,337,54,T('참여하기'),{g:1,p:pr(t,b)}));rb(37,85,'x')});if(d>0)G({a:d},()=>{deck({i:4,u:t,c:{ap:seq(t,b+.25,.08)}});});IG.bar(d>.5?W:ik());hit(x+88,y+110,t,a);hit(196.500,771,t,b);break}
default:{return explore({ap:seq(t,.2,.08),fl:t});}}},K.one('jn_td-explore-enter',['td-explore-enter','td-explore-scroll','td-explore-open'],[{parts:[1.200,2.200]},
 {parts:[.5,2.500]},
 {parts:[1.300,3],opts:[seg('i','카드',[['','진지한 연애'],['1','장기 연애'],['2','더블 데이트'],['3','가벼운 만남']])]}]));
K.acts('jn_td-explore-enter',[['td-explore-enter','둘러보기 등장'],['td-explore-scroll','둘러보기 내리기'],['td-explore-open','카드 눌러 들어가기']],{'td-explore-enter':{dur:2.6,parts:[1.2,2.2],box:[393,852],spec:{"el":"제목, 큰 카드들","steps":"카드가 차례로 떠오르고 그림이 살짝 움직임","enter":"빈 화면","hold":"","exit":"둘러보기"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'td-explore-scroll':{dur:3,parts:[0.5,2.5],box:[393,852],spec:{"el":"카드","steps":"위로 올리면 아래 카드가 이어짐","enter":"위쪽","hold":"","exit":"아래쪽"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'td-explore-open':{dur:3.4,parts:[1.3,3],box:[393,852],spec:{"el":"누른 카드, 모드 안내, 카드 더미","steps":"카드가 커지며 안내가 나오고 시작을 누르면 그 모드의 프로필이 나타남","enter":"둘러보기","hold":"","exit":"모드 안에서 탐색"},rl:null,ond:0,poster:null,k:["i:,1,2,3","ly:,bg,ph,tx,ui"]}});
})();

/* 10 추억·달력 */
(function(){
const {O,lerp,E,S,IO,T,G,clip,rr,cir,line,grad,tw,wrap,touch}=K,{c01,opt,lb,lp,lt,lu,seg,push:nav,ty,IOe,kb,ask,DIR}=IG,{W,BK,MU,CD,C2,LN,RD,BL,GN,YL,KT,V,F,bg,hit,pr,seq,AP,tl,tm,tr,para,pm,q,ib,logo,pic,self,PW,PHH,dual,blur,btn,sw,rows,head,sheet,toast,tst,skel,spin,av,un,nm,cur,inp,EMJ,rm,app,mmss,PS,top,post,HP,HH,feed,capb,CY,cam,send,CM,det,cbar,prof,cell,CW,CH,cpos,mem,day,frow,frs,PN,NK,push}=BR;;
const D0=24,P0=cpos(0,D0),CX=P0[0]+24,CYY=P0[1]+32;
/* 칸에서 커지는 하루 */
const open=(k,o)=>{const x=lerp(P0[0],0,k),y=lerp(P0[1],0,k),w=lerp(48,393,k),h=lerp(64,852,k);G({a:c01(k*3)},()=>clip(x,y,w,h,lerp(6,0,k),()=>G({s:lerp(.4,1,k),x:196.500,y:380},()=>day(Object.assign({d:D0,ap:null},o)))))};
/* 일 년 모음 */
const YR=()=>T('2026');
/* 추억: 한 모션. 고른 동작에 따라 이어 그림 */
V(10,'mem-in','추억',2.800,'요일, 달, 날짜 칸|전체 보기를 누르면 달력이 밀려 들어오고 날짜 사진이 줄마다 나타남|내 프로필|추억 달력',1,t=>{switch((K.O.opt||{})['jn_br-mem-in']){
case 'br-mem-scroll':{mem({sc:Math.min(560,Math.max(0,K.roll(t,400*IOe(t,.5,1.100),160,560)))});touch(210,680-330*E(t,.45,.65),IO(t,.35,1.100,.12));break}
case 'br-mem-day':{const a=.7,k=c01(S(t,a+.25,.45,1));mem({on:[0,D0,E(t,a,.15),pr(t,a)]});if(k>0)open(k,{sw:E(t,2,.35)});hit(CX,CYY,t,a);hit(83,235,t,2);break}
case 'br-mem-close':{const k=1-c01(S(t,.65,.45,1));mem({on:[0,D0,k,0]});if(k>0)open(k,{pb:pr(t,.55)});hit(26,83,t,.55);break}
case 'br-mem-save':{const s=opt('m')==='s',a=.7;day({d:D0,pr:[s?1:0,pr(t,a)]});if(s)BR.share(S(t,a+.1,.42,1),t,a+.25,{b:D0*3+1,f:0,s:T('추억 공유하기')});else ;hit(s?196.500:96,742,t,a);break}
case 'br-mem-delete':{const a=.6,b=2,k=1-c01(S(t,b+.25,.45,1)),g=E(t,b+.85,.35);mem({gone:[0,D0,g]});if(k>0)open(k,{pr:[2,pr(t,a)]});ask(t,{ti:T('추억에서 지울까요?'),bd:T('이 비리얼은 되살릴 수 없어요.'),bs:[[T('취소'),''],[T('지우기'),'d']]},a+.15,b,1);hit(297,742,t,a);break}
case 'br-recap':{bg();const a=1.200,b=3.900,k=1-E(t,a-.15,.3);if(k>0){const u=S(t,.2,.6,.75);G({a:k*c01(u*2),s:Math.max(.01,.6+.4*u),x:196.500,y:420},()=>{tm(YR(),196.500,440,96,900);tm(T('나의 비리얼 한 해'),196.500,486,20,700,MU)})}if(t>a-.1&&t<b+.3){const v=c01((t-a)/(b-a)),n=Math.floor(Math.pow(v,.9)*26);G({a:E(t,a-.050,.2)*(1-E(t,b,.25)),s:1+.012*Math.sin(t*30),x:196.500,y:400},()=>{dual(n*3+n%5,n%2?0:4,40,186,313,417);tm([T('1월'),T('2월'),T('3월'),T('4월'),T('5월'),T('6월'),T('7월'),T('8월'),T('9월'),T('10월'),T('11월'),T('12월')][Math.min(11,Math.floor(v*12))],196.500,656,30,800);lu(()=>{rr(40,690,313,5,2.500,'#2a2a2e');rr(40,690,Math.max(5,313*v),5,2.500,W)})})}if(t>b){for(let i=0;i<48;i++){const s=S(t,b+.1+(i%7)*.03+Math.floor(i/6)*.025,.45,.8);if(s>0)G({s:Math.max(.01,s),x:6+(i%6)*64+30.500,y:62+Math.floor(i/6)*92+44},()=>pic(i*5+Math.floor(i/6),6+(i%6)*64,62+Math.floor(i/6)*92,61,88,7))}const e=S(t,b+.75,.5,.8);if(e>0)G({a:c01(e),s:.85+.15*e,x:196.500,y:420},()=>{lu(()=>rr(56,312,281,216,28,'rgba(0,0,0,.84)'));tm(YR(),196.500,384,54,900);tm(T('비리얼 312개'),196.500,424,22,800);tm(T('제시간에 올린 날 184일'),196.500,454,15.500,600,'#c5c5ca');logo(196.500,504,24)})}break}
case 'br-recap-share':{const a=1.300,ap=seq(t,.15,.12);bg();head(YR()+' '+T('모음'),{x:1});AP(ap,0,()=>clip(56,140,281,440,24,()=>{for(let i=0;i<20;i++)pic(i*5+Math.floor(i/4),56+(i%4)*70.500,140+Math.floor(i/4)*88.500,69,87,0);lu(()=>rr(56,140,281,440,0,'rgba(0,0,0,.42)'));tm(YR(),196.500,356,62,900);logo(196.500,396,24)}));AP(ap,1,()=>{btn(40,624,150,54,T('저장'),{ic:'dl',z:17});btn(203,624,150,54,T('공유'),{w:1,ic:'share',z:17,p:pr(t,a)})});BR.share(S(t,a+.1,.42,1),t,a+.25,{b:9,f:0,s:T('올해의 모음 공유하기')});hit(278,651,t,a);break}
default:{const k=S(t,.55,.45,1);nav(k,()=>prof({}),()=>mem({ap:seq(t,.75,.08)}));hit(345,435,t,.45);}}},K.one('jn_br-mem-in',['br-mem-in','br-mem-scroll','br-mem-day','br-mem-close','br-mem-save','br-mem-delete','br-recap','br-recap-share'],[{parts:[1.700,2.400]},
 null,
 {parts:[1.500,2.600]},
 null,
 {opts:[seg('m','동작',[['','저장'],['s','공유']])]},
 null,
 {parts:[.9,5.500]},
 null]));
K.acts('jn_br-mem-in',[['br-mem-in','추억 달력 열기'],['br-mem-scroll','지난달로 스크롤'],['br-mem-day','날짜 골라 그날 사진 보기'],['br-mem-close','달력으로 돌아가기'],['br-mem-save','사진 저장·공유'],['br-mem-delete','추억에서 지우기'],['br-recap','올해의 비리얼 모음'],['br-recap-share','모음 영상 올리기']],{'br-mem-in':{dur:2.8,parts:[1.7,2.4],box:[393,852],spec:{"el":"요일, 달, 날짜 칸","steps":"전체 보기를 누르면 달력이 밀려 들어오고 날짜 사진이 줄마다 나타남","enter":"내 프로필","hold":"","exit":"추억 달력"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'br-mem-scroll':{dur:3.2,parts:null,box:[393,852],spec:{"el":"달력, 달 이름","steps":"아래로 넘기면 지난달 사진이 이어짐","enter":"이번 달","hold":"","exit":"지난달"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'br-mem-day':{dur:3,parts:[1.5,2.6],box:[393,852],spec:{"el":"날짜 칸, 그날의 앞뒤 사진","steps":"날짜를 누르면 흰 테두리가 생기고 사진이 칸에서 커지며 열림","enter":"추억 달력","hold":"","exit":"그날의 비리얼"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'br-mem-close':{dur:2.2,parts:null,box:[393,852],spec:{"el":"그날 사진, 날짜 칸","steps":"닫기를 누르면 사진이 날짜 칸으로 줄어듦","enter":"그날의 비리얼","hold":"","exit":"추억 달력"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'br-mem-save':{dur:3,parts:null,box:[393,852],spec:{"el":"저장, 공유 단추","steps":"저장을 누르면 단추가 눌리고 공유를 누르면 공유 판이 올라옴","enter":"그날의 비리얼","hold":"","exit":"저장이나 공유"},rl:null,ond:0,poster:null,k:["m:,s","ly:,bg,ph,tx,ui"]},
'br-mem-delete':{dur:4,parts:null,box:[393,852],spec:{"el":"확인 창, 빈 날짜","steps":"지우면 달력으로 돌아가고 그 날짜의 사진이 사라짐","enter":"그날의 비리얼","hold":"","exit":"빈 날짜"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'br-recap':{dur:6,parts:[0.9,5.5],box:[393,852],spec:{"el":"연도, 빠르게 넘어가는 사진, 숫자, 모자이크","steps":"연도가 뜨고 일 년 사진이 빠르게 넘어간 뒤 모두 모여 한 화면이 됨","enter":"검은 화면","hold":"","exit":"모음 화면"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'br-recap-share':{dur:3.2,parts:null,box:[393,852],spec:{"el":"모음 화면, 저장·공유 단추","steps":"완성된 모음 아래에서 공유를 누르면 공유 판이 올라옴","enter":"모음 화면","hold":"","exit":"공유 판"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();

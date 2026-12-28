/* 01 로고 등장, 메인 화면 진입, 아래 탭 이동 */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,tw,touch,roll,shade}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm,sh}=IG,{q,ph,hit,pr,seq,AP,tr,up,push,ib,toast,hom,over}=FO,{W,RED,INK,SB,MD,LN,CY,YL,GY,V,F,logo,app,face,bg,line,card,head,num,nav,chips,btn,stars,para,SCH,FB,PS,row,CM,ch,cmt,bar,BL,CW,GX,HR,cell,grid,emo,splash,home,hcard,BD,boards,wbtn,list,post,write,tt,LC,lrow,add,lec,rate,RM,rcard,chats,DM,msg,mh,mw,room,note,meal,seat,bus,IT,shop,item,me,AL,ban,alarm}=EV,D=(p,o)=>Object.assign({parts:p},o);
const TO={'':[1,()=>tt({})],b:[2,()=>boards({})],c:[3,()=>chats({un:'1'})]};
/* 홈: 한 모션. 고른 동작에 따라 이어 그림 */
V(1,'logo','홈',2.600,'반원 입, 검은 점, 빨간 바늘, 문구|입이 왼쪽부터 그려지고 점이 튀어나온 뒤 빨간 바늘이 시계처럼 돌며 자리를 잡음|빈 화면|로고 화면',3,t=>{switch((K.O.opt||{})['jn_ev-start-logo']){
case 'ev-start-home':{const a=opt('m')==='h'?.2:1.100,k=E(t,a,.3);if(k<1&&opt('m')!=='h')splash(t,-1.500);if(k>0)G({a:k},()=>home({ap:seq(t,a+.05,.05),bd:S(t,a+.8,.35,.5)}));break}
case 'ev-start-tab':{const e=TO[opt('to')]||TO[''],a=.7,k=E(t,a+.04,.12);if(k<1)home({pn:{[e[0]]:pr(t,a)}});if(k>0)G({a:K.ts(k)},e[1]);hit(46+e[0]*75.300,797,t,a);break}
default:{return splash(t,.25);}}},K.one('jn_ev-start-logo',['ev-start-logo','ev-start-home','ev-start-tab'],[D([1.300,2]),
 D([2,2.700],{opts:[seg('m','시작',[['','로고 화면부터'],['h','홈만']])]}),
 D([.6,1.300],{opts:[seg('to','도착',[['','시간표'],['b','게시판'],['c','채팅']])]})]));
K.acts('jn_ev-start-logo',[['ev-start-logo','에브리타임 로고 등장'],['ev-start-home','메인 화면 진입'],['ev-start-tab','아래 탭 이동']],{'ev-start-logo':{dur:2.6,parts:[1.3,2],box:[393,852],spec:{"el":"반원 입, 검은 점, 빨간 바늘, 문구","steps":"입이 왼쪽부터 그려지고 점이 튀어나온 뒤 빨간 바늘이 시계처럼 돌며 자리를 잡음","enter":"빈 화면","hold":"","exit":"로고 화면"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'ev-start-home':{dur:3.2,parts:[2,2.7],box:[393,852],spec:{"el":"로고 화면, 학교 이름, 다음 수업, 바로가기, 인기 글","steps":"로고 화면이 옅어지고 홈의 칸이 위에서부터 차례로 올라옴","enter":"로고 화면","hold":"","exit":"홈"},rl:null,ond:0,poster:null,k:["m:,h","ly:,bg,ph,tx,ui"]},
'ev-start-tab':{dur:2.2,parts:[0.6,1.3],box:[393,852],spec:{"el":"아래 탭, 도착 화면","steps":"탭을 누르면 아이콘이 진해지며 바로 화면이 바뀜 (밀려 들어오지 않음)","enter":"홈","hold":"","exit":"고른 화면"},rl:null,ond:0,poster:null,k:["to:,b,c","ly:,bg,ph,tx,ui"]}});
})();

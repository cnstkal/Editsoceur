/* 06 오늘의 학식, 열람실, 셔틀버스, 책방, 내 정보 */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,tw,touch,roll,shade}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm,sh}=IG,{q,ph,hit,pr,seq,AP,tr,up,push,ib,toast,hom,over}=FO,{W,RED,INK,SB,MD,LN,CY,YL,GY,V,F,logo,app,face,bg,line,card,head,num,nav,chips,btn,stars,para,SCH,FB,PS,row,CM,ch,cmt,bar,BL,CW,GX,HR,cell,grid,emo,splash,home,hcard,BD,boards,wbtn,list,post,write,tt,LC,lrow,add,lec,rate,RM,rcard,chats,DM,msg,mh,mw,room,note,meal,seat,bus,IT,shop,item,me,AL,ban,alarm}=EV,D=(p,o)=>Object.assign({parts:p},o);
/* 학식·중고·마이: 한 모션. 고른 동작에 따라 이어 그림 */
V(6,'meal','학식·중고·마이',3.200,'날짜 줄, 식당 칸, 메뉴|들어오면 식당 칸이 차례로 올라옴. 날짜 바꾸기는 빨간 동그라미가 옆 날짜로 옮겨 가고 메뉴가 밀려 바뀜|홈·오늘 메뉴|오늘의 학식',2,t=>{switch((K.O.opt||{})['jn_ev-etc-meal']){
case 'ev-etc-campus':{return opt('m2')==='b'?bus({ap:seq(t,.2,.08),s:5*(1-E(t,.7,1.800))}):seat({ap:seq(t,.2,.06),u:E(t,.45,1.100)});break}
case 'ev-etc-item':{const x=opt('dir')==='x',a=.7,k=x?1-S(t,a,.42,1):S(t,a,.42,1);push(k,()=>shop({r:{0:x?0:pr(t,a)}}),()=>item({pb:x?pr(t,a):0}));x?hit(29,81,t,a):hit(200,165,t,a);break}
case 'ev-etc-sold':{return item({sold:E(t,.7,.35)});break}
case 'ev-etc-my':{const a=.7;push(S(t,a,.42,1),()=>home({}),()=>me({ap:seq(t,a+.12,.06)}));hit(362,98,t,a);break}
default:{const a=.7;if(opt('m')==='d'){meal({d:S(t,a,.4,1)});return hit(112,136,t,a)}push(S(t,a,.42,1),()=>home({}),()=>meal({ap:seq(t,a+.12,.08)}));}}},K.one('jn_ev-etc-meal',['ev-etc-meal','ev-etc-campus','ev-etc-item','ev-etc-sold','ev-etc-my'],[D([.6,2.300],{opts:[seg('m','동작',[['','화면 들어가기'],['d','날짜 바꾸기']])]}),
 K.ren(D([.8,2.300],{opts:[seg('m','화면',[['','열람실'],['b','셔틀버스']])]}),{"m":"m2"}),
 D([.6,1.800],{opts:[DIR('들어가기','나가기')]}),
 D([.6,1.500]),
 D([1.400,2.300])]));
K.acts('jn_ev-etc-meal',[['ev-etc-meal','학식 화면 전환'],['ev-etc-campus','캠퍼스 정보'],['ev-etc-item','중고거래 상품 상세 전환'],['ev-etc-sold','판매 완료로 바뀜'],['ev-etc-my','마이페이지 진입']],{'ev-etc-meal':{dur:3.2,parts:[0.6,2.3],box:[393,852],spec:{"el":"날짜 줄, 식당 칸, 메뉴","steps":"들어오면 식당 칸이 차례로 올라옴. 날짜 바꾸기는 빨간 동그라미가 옆 날짜로 옮겨 가고 메뉴가 밀려 바뀜","enter":"홈·오늘 메뉴","hold":"","exit":"오늘의 학식"},rl:null,ond:0,poster:null,k:["m:,d","ly:,bg,ph,tx,ui"]},
'ev-etc-campus':{dur:3,parts:[0.8,2.3],box:[393,852],spec:{"el":"남은 자리 수와 막대, 다음 버스 시간","steps":"열람실은 막대가 차오르며 숫자가 맞춰지고, 셔틀은 버스가 다가오며 분이 줄어듦","enter":"빈 막대","hold":"","exit":"현황"},rl:null,ond:0,poster:null,k:["m2:,b","ly:,bg,ph,tx,ui"]},
'ev-etc-item':{dur:2.8,parts:[0.6,1.8],box:[393,852],spec:{"el":"상품 줄, 상품 사진, 이름, 값, 문의 단추","steps":"줄을 누르면 상세 화면이 옆에서 들어옴 (나갈 때는 반대로)","enter":"책방 목록","hold":"","exit":"상품 상세"},rl:null,ond:0,poster:null,k:["dir:,x","ly:,bg,ph,tx,ui"]},
'ev-etc-sold':{dur:2.4,parts:[0.6,1.5],box:[393,852],spec:{"el":"상품 사진, 판매완료 표시, 단추","steps":"사진이 어두워지며 판매완료 글자가 나타나고 단추가 회색으로 바뀜","enter":"판매 중","hold":"","exit":"판매완료"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'ev-etc-my':{dur:2.8,parts:[1.4,2.3],box:[393,852],spec:{"el":"프로필, 인증 표시, 내 활동 수, 설정 줄","steps":"오른쪽 위 얼굴을 누르면 내 정보가 들어오고 칸이 차례로 올라옴","enter":"홈","hold":"","exit":"내 정보"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();

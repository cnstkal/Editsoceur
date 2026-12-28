/* 05 구독권 화면, 고르기, 아티스트 고르기, 구독 완료 */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,grad,tw,touch,roll}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm}=IG,{q,av,ph,vid,por,hit,pr,seq,AP,tr,up,push,ib,toast,cur,pp,hom}=FO,{W,PU,TX,SB,LV,V,F,logo,app,ht,ring,bdg,dbar,AR,MY,SAY,head,bg,btn,bub,voice,stick,trb,splash,row,LS,list,DM,room,vbar,ann,prof,tk,shop,pick,done,alarms,bgp,HC}=BU,D=(p,o)=>Object.assign({parts:p},o);
/* 구독권: 한 모션. 고른 동작에 따라 이어 그림 */
V(5,'open','구독권',2.600,'그룹 이용권 카드, 값, 아래 단추|화면이 옆에서 들어오고 카드가 차례로 올라옴|메인 목록|이용권 화면',2,t=>{switch((K.O.opt||{})['jn_bu-ticket-open']){
case 'bu-ticket-pick':{const a=.8;shop({on:{0:1-E(t,a,.15),1:S(t,a,.32,.65)},p:pr(t,2)});hit(200,339,t,a);hit(196.500,784,t,2);break}
case 'bu-ticket-artist':{pick({on:{0:S(t,.7,.32,.65),1:S(t,1.500,.32,.65)},p:pr(t,2.500)});hit(200,190,t,.7);hit(200,279,t,1.500);hit(196.500,784,t,2.500);break}
case 'bu-ticket-done':{return done(t,.4);break}
default:{const a=.6;push(S(t,a,.42,1),()=>list({pt:{1:pr(t,a)}}),()=>shop({ap:seq(t,a+.12,.06)}));hit(322,81,t,a);}}},K.one('jn_bu-ticket-open',['bu-ticket-open','bu-ticket-pick','bu-ticket-artist','bu-ticket-done'],[D([1.300,2.200]),
 D([.7,1.700]),
 D([.6,2.200]),
 D([1.700,2.900])]));
K.acts('jn_bu-ticket-open',[['bu-ticket-open','구독권 화면 전환'],['bu-ticket-pick','구독권 선택'],['bu-ticket-artist','아티스트 지정'],['bu-ticket-done','구독 완료 효과']],{'bu-ticket-open':{dur:2.6,parts:[1.3,2.2],box:[393,852],spec:{"el":"그룹 이용권 카드, 값, 아래 단추","steps":"화면이 옆에서 들어오고 카드가 차례로 올라옴","enter":"메인 목록","hold":"","exit":"이용권 화면"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'bu-ticket-pick':{dur:2.8,parts:[0.7,1.7],box:[393,852],spec:{"el":"이용권 카드 테두리, 체크","steps":"누른 카드로 보라 테두리와 체크가 옮겨 감","enter":"1인권","hold":"","exit":"2인권"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'bu-ticket-artist':{dur:3.2,parts:[0.6,2.2],box:[393,852],spec:{"el":"아티스트 카드, 체크, 고른 인원","steps":"한 명씩 누르면 체크가 켜지고 다 고르면 아래 단추가 보라색이 됨","enter":"빈 선택","hold":"","exit":"2명 선택"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'bu-ticket-done':{dur:3.4,parts:[1.7,2.9],box:[393,852],spec:{"el":"아티스트 사진, 색색 하트, 오늘부터 1일 글","steps":"사진이 튀어 오르고 하트가 사방으로 퍼지며 글이 올라옴","enter":"흰 화면","hold":"","exit":"완료 화면"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();

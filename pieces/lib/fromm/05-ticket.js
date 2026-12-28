/* 05 이용권 안내 전환, 고르기, 변경 대기, 시작 완료 */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,grad,tw,wrap,touch,roll}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm}=IG,{W,PK,GY,TX,SB,OR,PL,V,F,bg,hom,hit,pr,seq,AP,tr,up,push,over,q,ib,mark,word,app,por,av,ph,vid,AR,MY,btn,pill,title,top,nav,day,toast,cur,splash,arow,list,LS,crow,chats,DM,szh,bub,voice,room,vbar,pp,prof,TK,tcard,shop,mytk,done,AL,alarms}=FO,D=(p,o)=>Object.assign({parts:p},o);
/* 이용권: 한 모션. 고른 동작에 따라 이어 그림 */
V(5,'open','이용권',2.800,'이용권 카드, 값, 아래 단추|화면이 옆에서 들어오고 카드가 차례로 올라옴|내 이용권|이용권 목록',2,t=>{switch((K.O.opt||{})['jn_fr-ticket-open']){
case 'fr-ticket-mine':{return mytk({ap:seq(t,.2,.08)});break}
case 'fr-ticket-pick':{const a=.8,k=S(t,a,.32,.65);shop({on:{2:1-E(t,a,.15),4:k},b:t>a?T('₩25,000 · 변경하기'):null,p:pr(t,2.200)});hit(200,494,t,a);hit(196.500,784,t,2.200);break}
case 'fr-ticket-change':{return mytk({c:S(t,.7,.5,.95)});break}
case 'fr-ticket-done':{return done(t,.4);break}
default:{const a=.6;push(S(t,a,.42,1),()=>mytk({p:pr(t,a)}),()=>shop({ap:seq(t,a+.12,.05)}));hit(196.500,784,t,a);}}},K.one('jn_fr-ticket-open',['fr-ticket-open','fr-ticket-mine','fr-ticket-pick','fr-ticket-change','fr-ticket-done'],[D([1.500,2.400]),
 D([1.200,2.200]),
 D([.7,2]),
 D([.7,1.900]),
 D([1.700,2.900])]));
K.acts('jn_fr-ticket-open',[['fr-ticket-open','구독 안내 화면 전환'],['fr-ticket-mine','내 이용권 화면'],['fr-ticket-pick','이용권 고르기'],['fr-ticket-change','변경 대기중인 이용권'],['fr-ticket-done','구독 완료 효과']],{'fr-ticket-open':{dur:2.8,parts:[1.5,2.4],box:[393,852],spec:{"el":"이용권 카드, 값, 아래 단추","steps":"화면이 옆에서 들어오고 카드가 차례로 올라옴","enter":"내 이용권","hold":"","exit":"이용권 목록"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'fr-ticket-mine':{dur:2.6,parts:[1.2,2.2],box:[393,852],spec:{"el":"이용권 이름, 다음 결제일, 프롬친구","steps":"위에서부터 차례로 올라옴","enter":"흰 화면","hold":"","exit":"내 이용권"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'fr-ticket-pick':{dur:3,parts:[0.7,2],box:[393,852],spec:{"el":"고른 카드 테두리, 체크, 단추 글","steps":"누른 카드에 분홍 테두리와 체크가 옮겨 가고 단추에 값이 나타남","enter":"3인 이용권","hold":"","exit":"5인 이용권"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'fr-ticket-change':{dur:2.8,parts:[0.7,1.9],box:[393,852],spec:{"el":"화살표 그림, 바뀔 이용권, 적용일","steps":"아래 목록이 밀려나고 바뀔 이용권이 끼어듦","enter":"내 이용권","hold":"","exit":"변경 대기 표시"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'fr-ticket-done':{dur:3.4,parts:[1.7,2.9],box:[393,852],spec:{"el":"분홍 체크, 하트 조각, 글, 확인 단추","steps":"체크가 튀어 오르고 하트가 사방으로 퍼지며 글이 올라옴","enter":"흰 화면","hold":"","exit":"완료 화면"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();

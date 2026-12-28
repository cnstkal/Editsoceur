/* 04 프로필 전환, 함께한 날, 프롬친구 맺기, 사진 크게 */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,grad,tw,wrap,touch,roll}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm}=IG,{W,PK,GY,TX,SB,OR,PL,V,F,bg,hom,hit,pr,seq,AP,tr,up,push,over,q,ib,mark,word,app,por,av,ph,vid,AR,MY,btn,pill,title,top,nav,day,toast,cur,splash,arow,list,LS,crow,chats,DM,szh,bub,voice,room,vbar,pp,prof,TK,tcard,shop,mytk,done,AL,alarms}=FO,D=(p,o)=>Object.assign({parts:p},o);
/* 프로필: 한 모션. 고른 동작에 따라 이어 그림 */
V(4,'open','프로필',2.800,'배경 사진, 함께한 날, 얼굴, 이름, 대화 단추|아래에서 올라오며 함께한 날 → 얼굴 → 이름 → 단추가 차례로 나타남 (닫을 때는 아래로 내려감)|목록|프로필',2,t=>{switch((K.O.opt||{})['jn_fr-profile-open']){
case 'fr-profile-day':{const n=parseInt(String(AR()[0][3]).replace(/\D/g,''))||52,u=1-Math.pow(1-c01((t-.4)/1.300),3),b=1.700,h=1+.35*Math.max(0,Math.sin(c01((t-b)/.35)*Math.PI))+.18*Math.max(0,Math.sin(c01((t-b-.35)/.3)*Math.PI));prof({t,n:'+'+Math.round(n*u),hk:h});break}
case 'fr-profile-chat':{const a=.7,k=S(t,a,.42,1);push(k,()=>prof({t,p:pr(t,a)}),()=>room({}));K.bc=k>.5?null:W;hit(196.500,784,t,a);break}
case 'fr-profile-join':{const a=.7,k=E(t,a+.1,.3);if(k<1)prof({i:4,fr:0,t,p:pr(t,a)});if(k>0)G({a:K.ts(k)},()=>done(t,a+.3,{a:4,s:[AR()[4][0]+T(' 님과'),T('프롬친구가 되었어요')],d:T('이제 아티의 메시지를 받을 수 있어요'),b:T('1:1 대화하기')}));K.bc=k<.5?W:null;hit(196.500,784,t,a);break}
case 'fr-profile-photo':{const a=.7,k=S(t,a,.45,.9),u=c01(k);prof({t:0});if(u>0){lb(()=>rr(0,0,393,852,0,`rgba(0,0,0,${u.toFixed(3)})`));const w=lerp(124,393,k);por(0,196.500-w/2,lerp(558,426,k)-w/2,w,w,w/2*(1-u));vbar(c01(u*3-2),{})}K.bc=W;hit(196.500,558,t,a);break}
default:{const x=opt('dir')==='x',a=.6,k=x?1-S(t,a,.42,1):S(t,a,.45,1);up(k,()=>list({p:{0:x?0:pr(t,a)}}),()=>prof({t,ap:x?null:seq(t,a+.2,.07)}));K.bc=k>.93?W:null;x?hit(30,80,t,a):hit(160,244,t,a);}}},K.one('jn_fr-profile-open',['fr-profile-open','fr-profile-day','fr-profile-chat','fr-profile-join','fr-profile-photo'],[D([1.500,2.400],{opts:[DIR('열기','닫기')]}),
 D([1.700,2.500]),
 D([.6,1.600]),
 D([2,3.500]),
 D([.6,1.700])]));
K.acts('jn_fr-profile-open',[['fr-profile-open','아티 프로필 전환'],['fr-profile-day','함께한 날 숫자'],['fr-profile-chat','프로필에서 대화방으로'],['fr-profile-join','프롬친구 맺기 완료'],['fr-profile-photo','프로필 사진 크게 보기']],{'fr-profile-open':{dur:2.8,parts:[1.5,2.4],box:[393,852],spec:{"el":"배경 사진, 함께한 날, 얼굴, 이름, 대화 단추","steps":"아래에서 올라오며 함께한 날 → 얼굴 → 이름 → 단추가 차례로 나타남 (닫을 때는 아래로 내려감)","enter":"목록","hold":"","exit":"프로필"},rl:null,ond:0,poster:null,k:["dir:,x","ly:,bg,ph,tx,ui"]},
'fr-profile-day':{dur:3,parts:[1.7,2.5],box:[393,852],spec:{"el":"하트, 숫자, 떠오르는 작은 하트","steps":"숫자가 빠르게 올라가 멈추고 하트가 한 번 뜀","enter":"0일","hold":"","exit":"함께한 날"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'fr-profile-chat':{dur:2.6,parts:[0.6,1.6],box:[393,852],spec:{"el":"대화 단추, 대화방","steps":"1:1 대화하기를 누르면 대화방이 들어옴","enter":"프로필","hold":"","exit":"대화방"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'fr-profile-join':{dur:4,parts:[2,3.5],box:[393,852],spec:{"el":"얼굴, 하트 조각, 글, 단추","steps":"단추를 누르면 얼굴이 튀어 오르고 하트가 퍼지며 글이 올라옴","enter":"추천아티 프로필","hold":"","exit":"완료 화면"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'fr-profile-photo':{dur:2.6,parts:[0.6,1.7],box:[393,852],spec:{"el":"둥근 사진, 전체 화면","steps":"둥근 얼굴 사진이 그 자리에서 커지며 네모난 큰 사진이 됨","enter":"프로필","hold":"","exit":"큰 사진"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();

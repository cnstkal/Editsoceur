/* 04 기념일 화면, 함께한 날 숫자 */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,grad,tw,touch,roll}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm}=IG,{q,av,ph,vid,por,hit,pr,seq,AP,tr,up,push,ib,toast,cur,pp,hom}=FO,{W,PU,TX,SB,LV,V,F,logo,app,ht,ring,bdg,dbar,AR,MY,SAY,head,bg,btn,bub,voice,stick,trb,splash,row,LS,list,DM,room,vbar,ann,prof,tk,shop,pick,done,alarms,bgp,HC}=BU,D=(p,o)=>Object.assign({parts:p},o);
/* 기념일: 한 모션. 고른 동작에 따라 이어 그림 */
V(4,'anniversary','기념일',3.600,'HAPPY bubble ANNIVERSARY 글자, 두 사람 사진, D+숫자, 떨어지는 하트|대화방이 어두워지고 글자가 차례로 튀어나온 뒤 두 사진이 양옆에서 모이고 색색 하트가 떨어짐|대화방|기념일 화면',1,t=>{switch((K.O.opt||{})['jn_bu-day-anniversary']){
case 'bu-day-close':{const a=.7,k=E(t,a,.3);room({});if(k<1)G({a:1-k},()=>ann(t+3,0,{st:1,a:1,px:pr(t,a)}));K.bc=k>.5?null:W;hit(32,81,t,a);break}
case 'bu-day-count':{const n=parseInt(AR()[0][2])||100,b=.9,h=1+.4*Math.max(0,Math.sin(c01((t-b)/.35)*Math.PI))+.2*Math.max(0,Math.sin(c01((t-b-.35)/.3)*Math.PI));room({d:String(t<b?n-1:n),hk:h});break}
default:{room({});ann(t,.4,{});}}},K.one('jn_bu-day-anniversary',['bu-day-anniversary','bu-day-close','bu-day-count'],[D([1.800,3]),
 D([.6,1.300]),
 D([.8,1.800])]));
K.acts('jn_bu-day-anniversary',[['bu-day-anniversary','기념일 화면 등장'],['bu-day-close','기념일 화면 닫기'],['bu-day-count','함께한 날 숫자 올라가기']],{'bu-day-anniversary':{dur:3.6,parts:[1.8,3],box:[393,852],spec:{"el":"HAPPY bubble ANNIVERSARY 글자, 두 사람 사진, D+숫자, 떨어지는 하트","steps":"대화방이 어두워지고 글자가 차례로 튀어나온 뒤 두 사진이 양옆에서 모이고 색색 하트가 떨어짐","enter":"대화방","hold":"","exit":"기념일 화면"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'bu-day-close':{dur:2.2,parts:[0.6,1.3],box:[393,852],spec:{"el":"닫기 단추, 기념일 화면","steps":"닫기를 누르면 화면이 옅어지며 대화방이 보임","enter":"기념일 화면","hold":"","exit":"대화방"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'bu-day-count':{dur:3,parts:[0.8,1.8],box:[393,852],spec:{"el":"bubble 글자, 하트, 숫자","steps":"숫자가 하루 오르며 하트가 두 번 뜀","enter":"어제까지의 날","hold":"","exit":"오늘의 날"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();

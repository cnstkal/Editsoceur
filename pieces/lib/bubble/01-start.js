/* 01 로고, 메인 진입, 아티스트 목록, 프로필 고르기 */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,grad,tw,touch,roll}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm}=IG,{q,av,ph,vid,por,hit,pr,seq,AP,tr,up,push,ib,toast,cur,pp,hom}=FO,{W,PU,TX,SB,LV,V,F,logo,app,ht,ring,bdg,dbar,AR,MY,SAY,head,bg,btn,bub,voice,stick,trb,splash,row,LS,list,DM,room,vbar,ann,prof,tk,shop,pick,done,alarms,bgp,HC}=BU,D=(p,o)=>Object.assign({parts:p},o);
/* 시작: 한 모션. 고른 동작에 따라 이어 그림 */
V(1,'logo','시작',3,'보라에서 노랑으로 가는 바탕, 앱 아이콘, the bubble 글자|아이콘이 톡 튀어나오고 글자가 왼쪽부터 써지듯 나타남|바탕|로고',3,t=>{switch((K.O.opt||{})['jn_bu-start-logo']){
case 'bu-start-enter':{const k=E(t,.6,.45);if(k>0)list({ap:seq(t,.75,.06)});if(k<1)G({a:1-k,s:1+.06*k,x:196.500,y:412},()=>splash(9,0));break}
case 'bu-start-list':{return list({ap:seq(t,.25,.07)});break}
case 'bu-start-profile':{const x=opt('dir')==='x',a=.6,k=x?1-S(t,a,.42,1):S(t,a,.45,1);up(k,()=>list({}),()=>prof({ap:x?null:seq(t,a+.2,.07)}));K.bc=k>.93?W:null;x?hit(30,80,t,a):hit(51,195,t,a);break}
default:{return splash(t,.25);}}},K.one('jn_bu-start-logo',['bu-start-logo','bu-start-enter','bu-start-list','bu-start-profile'],[D([1.300,2.500]),
 D([1.800,2.600]),
 D([1.300,2.200]),
 D([1.500,2.400],{opts:[DIR('열기','닫기')]})]));
K.acts('jn_bu-start-logo',[['bu-start-logo','bubble 로고 등장'],['bu-start-enter','메인 화면 진입'],['bu-start-list','아티스트 목록 등장'],['bu-start-profile','아티스트 프로필 선택']],{'bu-start-logo':{dur:3,parts:[1.3,2.5],box:[393,852],spec:{"el":"보라에서 노랑으로 가는 바탕, 앱 아이콘, the bubble 글자","steps":"아이콘이 톡 튀어나오고 글자가 왼쪽부터 써지듯 나타남","enter":"바탕","hold":"","exit":"로고"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'bu-start-enter':{dur:3,parts:[1.8,2.6],box:[393,852],spec:{"el":"시작 화면, 메인 목록","steps":"시작 화면이 걷히고 아티스트가 차례로 올라옴","enter":"시작 화면","hold":"","exit":"메인 화면"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'bu-start-list':{dur:2.6,parts:[1.3,2.2],box:[393,852],spec:{"el":"아티스트 사진, ARTIST 표시, 이름, 함께한 날, 최근 메시지","steps":"한 줄씩 아래에서 올라옴","enter":"흰 화면","hold":"","exit":"가득 찬 목록"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'bu-start-profile':{dur:2.8,parts:[1.5,2.4],box:[393,852],spec:{"el":"둥근 사진, 배경 사진, 이름, 함께한 날","steps":"사진을 누르면 프로필이 아래에서 올라오고 글이 차례로 나타남 (닫을 때는 아래로)","enter":"메인 목록","hold":"","exit":"프로필"},rl:null,ond:0,poster:null,k:["dir:,x","ly:,bg,ph,tx,ui"]}});
})();

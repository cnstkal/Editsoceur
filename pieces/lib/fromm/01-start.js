/* 01 로고, 메인 진입, 아티 목록 등장, 탭 옮기기, 스크롤 */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,grad,tw,wrap,touch,roll}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm}=IG,{W,PK,GY,TX,SB,OR,PL,V,F,bg,hom,hit,pr,seq,AP,tr,up,push,over,q,ib,mark,word,app,por,av,ph,vid,AR,MY,btn,pill,title,top,nav,day,toast,cur,splash,arow,list,LS,crow,chats,DM,szh,bub,voice,room,vbar,pp,prof,TK,tcard,shop,mytk,done,AL,alarms}=FO,D=(p,o)=>Object.assign({parts:p},o);
/* 시작: 한 모션. 고른 동작에 따라 이어 그림 */
V(1,'logo','시작',3,'분홍 바탕, fromm 글자, 소개 글|글자가 하나씩 톡톡 올라오고 소개 두 줄이 따라 나옴|분홍 바탕|로고',3,t=>{switch((K.O.opt||{})['jn_fr-start-logo']){
case 'fr-start-enter':{const k=E(t,.6,.45);if(k>0)list({ap:seq(t,.75,.05),nav:0});if(k<1)G({a:1-k,s:1+.06*k,x:196.500,y:400},()=>splash(null,()=>1));K.bc=k<.5?W:null;if(k>0)nav(0,{n:3,dy:(1-S(t,.8,.45,1))*100});break}
case 'fr-start-list':{return opt('m2')==='c'?chats({ap:seq(t,.25,.1)}):list({ap:seq(t,.25,.06)});break}
case 'fr-start-tab':{const a=.7,n={p:{1:pr(t,a)}};t<a+.03?list({nv:n}):chats({ap:seq(t,a,.06),nv:n});hit(196.500,797,t,a);break}
case 'fr-start-add':{const a=.8,k=S(t,a,.55,.85),u=c01(k);bg();title(T('목록'));tl(T('프롬친구'),22,136,14,400,'#7d7d85');tl(k>.5?'3':'2',26+tw(T('프롬친구'),14,400),136,14,400,PK);[0,1].forEach(i=>arow(i,176+i*70));G({dy:70*u},()=>{tl(T('추천아티'),22,310,14,400,'#7d7d85');[3,4,5].forEach((i,j)=>arow(i,420+j*70-70*u))});const y=lerp(350,316,k);G({s:1+.05*Math.sin(Math.PI*u),x:196,y},()=>{lb(()=>rr(0,y-34,393,68,0,`rgba(255,231,236,${(.9*Math.sin(Math.PI*u)).toFixed(3)})`));av(2,48,y,26);tl(AR()[2][0],88,y-4,16.500,600,TX);tl(AR()[2][2],88,y+17,14,400,SB);const h=S(t,a+.35,.4,.55);if(h>0)G({s:h,x:350,y},()=>{lu(()=>q('heart',340,y,16,'#ef3b3b'));tl('+1',350,y+5,14.500,400,'#8b8b93')})});nav(0);break}
default:{const m=opt('m')==='f',x=opt('dir')==='x',o=x?E(t,2.300,.45):0;G({a:1-o},()=>{if(m){K.bc=W;bg(PK);const k=S(t,.25,.55,.62);if(k>0)G({s:.4+.6*k,a:c01(k*2),x:196.500,y:400},()=>app(196.500,400,132));hom(W)}else splash(i=>S(t,.25+i*.07,.42,.62),seq(t,.85,.12))});}}},K.one('jn_fr-start-logo',['fr-start-logo','fr-start-enter','fr-start-list','fr-start-tab','fr-start-add'],[D([1.500,2.300],{opts:[seg('m','로고',[['','fromm 글자'],['f','앱 아이콘']]),DIR('등장','등장 후 사라짐')]}),
 D([1.800,2.600]),
 K.ren(D([1.300,2.200],{opts:[seg('m','목록',[['','프롬친구 목록'],['c','채팅 목록']])]}),{"m":"m2"}),
 D([.6,1.800]),
 D([.7,1.800])]));
K.acts('jn_fr-start-logo',[['fr-start-logo','fromm 로고 등장'],['fr-start-enter','메인 화면 진입'],['fr-start-list','아티 목록 등장'],['fr-start-tab','아래 탭 옮기기'],['fr-start-add','프롬친구 자리 추가']],{'fr-start-logo':{dur:3,parts:[1.5,2.3],box:[393,852],spec:{"el":"분홍 바탕, fromm 글자, 소개 글","steps":"글자가 하나씩 톡톡 올라오고 소개 두 줄이 따라 나옴","enter":"분홍 바탕","hold":"","exit":"로고"},rl:null,ond:0,poster:null,k:["m:,f","dir:,x","ly:,bg,ph,tx,ui"]},
'fr-start-enter':{dur:3,parts:[1.8,2.6],box:[393,852],spec:{"el":"로고 화면, 목록, 아래 탭","steps":"로고 화면이 걷히고 목록이 차례로 올라오며 아래 탭이 밀려 올라옴","enter":"로고 화면","hold":"","exit":"목록 화면"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'fr-start-list':{dur:2.6,parts:[1.3,2.2],box:[393,852],spec:{"el":"아티 사진, 이름, 한마디, 함께한 날","steps":"한 줄씩 아래에서 올라옴","enter":"흰 화면","hold":"","exit":"가득 찬 목록"},rl:null,ond:0,poster:null,k:["m2:,c","ly:,bg,ph,tx,ui"]},
'fr-start-tab':{dur:2.6,parts:[0.6,1.8],box:[393,852],spec:{"el":"목록 탭, 채팅 탭","steps":"채팅 탭을 누르면 아이콘이 채워지고 채팅 목록이 나타남","enter":"목록","hold":"","exit":"채팅 목록"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'fr-start-add':{dur:2.8,parts:[0.7,1.8],box:[393,852],spec:{"el":"추천아티 줄, 프롬친구 줄, 숫자","steps":"추천아티가 위로 올라와 프롬친구에 들어가고 함께한 날이 나타남","enter":"추천아티","hold":"","exit":"프롬친구"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();

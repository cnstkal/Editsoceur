/* 04 피드·검색 */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,tw,touch,shade}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm}=IG,{hit,pr,seq,AP,push,over}=FO,{V,P,OR,q,feed,srch,home,pic,row,tag,mini,tabs,tm:_,fol}=SC,D=(p,o)=>Object.assign({parts:p},o);
/* 피드·검색: 한 모션. 고른 동작에 따라 이어 그림 */
V(4,'swipe','피드·검색',4,'화면 가득 커버, 파형, 단추 줄|한 장씩 딱 맞게 넘어가고 바로 재생됨|첫 트랙|다음 트랙',2,t=>{switch((K.O.opt||{})['jn_sc-feed-swipe']){
case 'sc-feed-like':{const a=.6;feed({cur:0,f:.1+t*.016,like:E(t,a,.35)});hit(361,330,t,a);break}
case 'sc-feed-play':{const a=.6;feed({cur:0,pk:1-E(t,a,.25),on:t>a?1:0,f:t>a?(t-a)*.016:0});hit(196,350,t,a);break}
case 'sc-feed-tab':{const a=.6,k=S(t,a,.4,.9);feed({cur:0,f:.1,tb:k,p:0});hit(240,82,t,a);break}
case 'sc-feed-vibes':{return srch({ap:seq(t,.2,.05)});break}
case 'sc-feed-type':{const s=T('새벽'),y=ty(t,1.200,s,6),e=y.end+.9,k=t<e?S(t,.5,.42,1):1-S(t,e+.05,.4,1),v=y.s||'';if(t<e+.1)srch({m:t<.5?'vibe':v?'auto':'rec',k:S(t,.5,.35,1),s:v,cu:t>.6?t:null,L:v?['Search for "'+v+'"',T('새벽 두 시, 플로어'),T('새벽 감성 플레이리스트'),T('새벽')]:[],kb:1});else srch({m:'res',k:1,s,ap:seq(t,e+.1,.06),R:[0,1,8]});kb(k,y);hit(150,81,t,.45);if(t>e-.3)hit(343,KT+190,t,e);break}
case 'sc-feed-result':{return srch({m:'res',k:1,s:T('새벽'),ap:seq(t,.2,.08)});break}
case 'sc-feed-genre':{const a=.6;push(S(t,a+.05,.45,1),()=>srch({pv:4,vp:pr(t,a)}),()=>{SC.bg();clip(0,0,393,700,0,()=>{pic('v1',0,0,393,224,0,'장르 배경');tag('House',18,166,27,800);lu(()=>{cir(35,83,21,'#111');q('back',34,83,24,'#fff')});let x=18;['All','Tracks','Playlists','Albums'].forEach((s,i)=>{const w=tw(s,14,600)+30;lb(()=>rr(x,240,w,34,17,i?null:P.tx(),i?P.c2():null,1));tl(s,x+15,262,14,600,i?P.tx():P.bg());x+=w+8});AP(seq(t,a+.2,.07),0,()=>SC.sec('Trending',318));[0,4,7,3,5].forEach((i,j)=>AP(seq(t,a+.27,.06),j,()=>row(i,334+j*68)))});mini(1);tabs(3);if(t>a+.25)K.bc='#fff'});hit(100,414,t,a);break}
default:{const a=.8,b=2.300,u=S(t,a,.45,1)+S(t,b,.45,1),j=t<a+.2?0:t<b+.2?1:2,z=[0,a+.2,b+.2][j];feed({p:Math.min(2,u),cur:j,f:.05+(t-z)*.016});[a,b].forEach(e=>{const k=IO(t,e-.18,e+.22,.1);if(k>0)touch(200,lerp(520,300,E(t,e-.12,.3)),k)});}}},K.one('jn_sc-feed-swipe',['sc-feed-swipe','sc-feed-like','sc-feed-play','sc-feed-tab','sc-feed-vibes','sc-feed-type','sc-feed-result','sc-feed-genre'],[D([.6,3.200]),
 D([.6,1.500]),
 D([.6,1.500]),
 D([.6,1.500]),
 D([1.100,1.900]),
 D([.6,5]),
 D([1.100,1.900]),
 D([.6,2])]));
K.acts('jn_sc-feed-swipe',[['sc-feed-swipe','피드 위로 넘기기'],['sc-feed-like','피드에서 좋아요'],['sc-feed-play','피드에서 재생'],['sc-feed-tab','Following·Discover 옮기기'],['sc-feed-vibes','검색 화면 등장'],['sc-feed-type','검색어 치기'],['sc-feed-result','검색 결과 등장'],['sc-feed-genre','장르 눌러 들어가기']],{'sc-feed-swipe':{dur:4,parts:[0.6,3.2],box:[393,852],spec:{"el":"화면 가득 커버, 파형, 단추 줄","steps":"한 장씩 딱 맞게 넘어가고 바로 재생됨","enter":"첫 트랙","hold":"","exit":"다음 트랙"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-feed-like':{dur:2.2,parts:[0.6,1.5],box:[393,852],spec:{"el":"하트, 숫자","steps":"하트가 톡 커지며 주황이 됨","enter":"피드","hold":"","exit":"좋아요 누른 피드"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-feed-play':{dur:2.2,parts:[0.6,1.5],box:[393,852],spec:{"el":"가운데 재생 단추","steps":"단추가 커지며 사라지고 파형이 차기 시작함","enter":"멈춘 피드","hold":"","exit":"재생 중"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-feed-tab':{dur:2.2,parts:[0.6,1.5],box:[393,852],spec:{"el":"위쪽 두 탭","steps":"흰 알약이 옆으로 미끄러짐","enter":"Following","hold":"","exit":"Discover"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-feed-vibes':{dur:2.4,parts:[1.1,1.9],box:[393,852],spec:{"el":"검색창, 장르 칸","steps":"장르 칸이 차례로 올라옴","enter":"빈 화면","hold":"","exit":"장르 목록"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-feed-type':{dur:6,parts:[0.6,5],box:[393,852],spec:{"el":"키보드, 자동완성, 결과","steps":"글자를 칠 때마다 추천이 바뀌고 결과가 나옴","enter":"최근 검색","hold":"","exit":"검색 결과"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-feed-result':{dur:2.4,parts:[1.1,1.9],box:[393,852],spec:{"el":"탭, 트랙, 사람, 플레이리스트","steps":"묶음이 차례로 올라옴","enter":"빈 화면","hold":"","exit":"검색 결과"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-feed-genre':{dur:2.8,parts:[0.6,2],box:[393,852],spec:{"el":"장르 칸, 장르 화면","steps":"칸을 누르면 장르 화면이 옆에서 들어옴","enter":"장르 목록","hold":"","exit":"장르 화면"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();

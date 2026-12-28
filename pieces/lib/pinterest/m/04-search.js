/* 04 검색·만들기 */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,tw,touch,shade}=K,{c01,lb,lu,seg,opt,ty,kb,tl,tm,KT}=IG,{hit,pr,seq,AP,up,push}=FO,{V,home,srch,mk,pin,toast,sheet,q,btn,RD,BK,SB,C1,C2,pp,ti,hom}=PI,D=(p,o)=>Object.assign({parts:p},o),QS=[['','노을',[21,18,7,10,4,13,15,1]],['1','포스터',[4,13,5,21,22,25,8,10]],['2','파스타',[2,14,6,12,1,20]]],SG=seg('q','검색어',QS.map(e=>[e[0],e[1]])),qs=()=>QS[+opt('q')||0];
const crt=(k,p)=>sheet(k,240,T('만들기'),y=>[['pin','핀',0],['board','보드',1]].forEach(([ic,s,j])=>{const x=112+j*169;G({s:1-.07*(j===0?p||0:0),x,y:y+48},()=>{lb(()=>rr(x-38,y+10,76,76,22,C1));lu(()=>q(ic,x,y+48,30))});tm(T(s),x,y+112,15,600,BK)}));
/* 검색·만들기 2: 한 모션. 고른 동작에 따라 이어 그림 */
V(4,'topic','검색·만들기 2',2.600,'주제 그림, 검색 결과|주제를 누르면 그 핀들로 바뀜|검색 탭|검색 결과',2,t=>{switch((K.O.opt||{})['jn_pi-search-topic']){
case 'pi-search-filter':{const a=.7,b=1.900,c=3.050,u=E(t,a,.3)+E(t,b,.3);srch({m:'res',s:T(qs()[1]),L:qs()[2],tab:u,ap:t>b+.1?seq(t,b+.15,.05):t>a+.1?seq(t,a+.15,.06):0,fo:{1:E(t,c,.28)},fp:{1:pr(t,c)}});hit(101,131,t,a);hit(161,131,t,b);hit(340,270,t,c);break}
case 'pi-search-load':{return srch({m:'res',s:T(qs()[1]),L:qs()[2],sk:j=>E(t,.5+j*.12,.4)});break}
case 'pi-search-create':{const a=.6;home({p:{plus:pr(t,a)}});crt(S(t,a+.05,.45,1),IO(t,1.550,1.850,.1));hit(361,79,t,a);hit(112,720,t,1.700);break}
default:{const a=.7;push(S(t,a+.05,.42,1),()=>srch({}),()=>srch({m:'res',s:T('노을 배경화면'),ap:seq(t,a+.2,.06)}));hit(289,218,t,a);}}},K.one('jn_pi-search-topic',['pi-search-topic','pi-search-filter','pi-search-load','pi-search-create'],[D([.7,1.800]),
 D([.6,3.500],{opts:[SG]}),
 D([.5,1.700],{opts:[SG]}),
 D([.6,1.500])]));
K.acts('jn_pi-search-topic',[['pi-search-topic','인기 주제 눌러 찾기'],['pi-search-filter','핀·보드·프로필 결과'],['pi-search-load','결과 불러오기'],['pi-search-create','만들기 메뉴 열기']],{'pi-search-topic':{dur:2.6,parts:[0.7,1.8],box:[393,852],spec:{"el":"주제 그림, 검색 결과","steps":"주제를 누르면 그 핀들로 바뀜","enter":"검색 탭","hold":"","exit":"검색 결과"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'pi-search-filter':{dur:4.2,parts:[0.6,3.5],box:[393,852],spec:{"el":"결과 탭, 보드 카드, 프로필 줄","steps":"탭을 바꾸면 결과 종류가 바뀌고 팔로우를 누름","enter":"핀 결과","hold":"","exit":"프로필 결과"},rl:null,ond:0,poster:null,k:["q:,1,2","ly:,bg,ph,tx,ui"]},
'pi-search-load':{dur:2.4,parts:[0.5,1.7],box:[393,852],spec:{"el":"색 칸, 결과 이미지","steps":"색 칸이 자리를 잡고 이미지가 선명해짐","enter":"색 칸","hold":"","exit":"검색 결과"},rl:null,ond:0,poster:null,k:["q:,1,2","ly:,bg,ph,tx,ui"]},
'pi-search-create':{dur:2.2,parts:[0.6,1.5],box:[393,852],spec:{"el":"만들기 판, 핀·보드 단추","steps":"판이 올라와 핀과 보드 중에 고름","enter":"홈","hold":"","exit":"만들기 판"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
/* 검색·만들기 1: 한 모션. 고른 동작에 따라 이어 그림 */
V(4,'type','검색·만들기 1',5.400,'키보드, 추천 검색어, 결과|글자를 칠 때마다 추천이 바뀌고 결과가 벽돌처럼 쌓임|검색 탭|검색 결과',2,t=>{switch((K.O.opt||{})['jn_pi-search-type']){
case 'pi-search-post':{const a=.6,g=1.600,s=T('봄맞이 튤립 카드'),y=ty(t,2.500,s,9),e=y.end+.75,kk=S(t,2,.4,1)*(1-S(t,e-.45,.35,1)),PK=[8,24,12,19,17,20,22,6,14],k=S(t,a+.05,.42,1)*(1-S(t,g+.05,.4,1)),z=S(t,e+.05,.45,1);push(z,()=>mk({up:pr(t,a),im:S(t,g+.2,.45,.85),s:t<2.500?'':y.s||'',cu:kk>.6?t:null,p:pr(t,e),tg:t>1.9?7:-1}),()=>{pin({i:8,on:1,bn:PI.bn(1),im:0});pp(8,0,0,393,589,20);lb(()=>rr(12,64,44,44,14,'rgba(255,255,255,.96)'));lu(()=>q('back',34,86,24))});sheet(k,520,T('사진 고르기'),Y=>PK.forEach((i,j)=>{const x=10+(j%3)*126,yy=Y+4+(j/3|0)*126;pp(i,x,yy,121,121,j===0?14:8);if(j===0)lu(()=>G({a:IO(t,g-.05,g+.6,.1)},()=>rr(x,yy,121,121,14,null,BK,3)))}));kb(kk,y);hit(196,331,t,a);hit(70,456,t,g);hit(150,484,t,2);hit(344,83,t,e);break}
default:{const [,w,R]=qs(),s=T(w),y=ty(t,1.300,s,6),e=y.end+.9,v=t<1.300?'':y.s||'',k=t<e?S(t,.55,.4,1):1-S(t,e+.05,.38,1);if(t<.55)srch({});else if(t<e+.1)srch({m:v?'auto':'rec',s:v,cu:t,L:v?[v,...[' 배경화면',' 색 조합',' 만들기'].map(x=>v+T(x))]:[]});else srch({m:'res',s,L:R,ap:seq(t,e+.1,.06)});kb(k,y);hit(150,83,t,.5);if(t>e-.3)hit(343,KT+190,t,e);}}},K.one('jn_pi-search-type',['pi-search-type','pi-search-post'],[D([.6,4.400],{opts:[SG],rlx:1}),
 D([.6,5.600],{rlx:1})]));
K.acts('jn_pi-search-type',[['pi-search-type','검색어 치고 결과 보기'],['pi-search-post','이미지 올려 핀 게시']],{'pi-search-type':{dur:5.4,parts:[0.6,4.4],box:[393,852],spec:{"el":"키보드, 추천 검색어, 결과","steps":"글자를 칠 때마다 추천이 바뀌고 결과가 벽돌처럼 쌓임","enter":"검색 탭","hold":"","exit":"검색 결과"},rl:null,ond:0,poster:null,k:["q:,1,2","ly:,bg,ph,tx,ui"]},
'pi-search-post':{dur:7,parts:[0.6,5.6],box:[393,852],spec:{"el":"이미지 칸, 제목, 게시 단추","steps":"사진이 들어오고 제목을 친 뒤 게시하면 핀이 됨","enter":"빈 만들기 화면","hold":"","exit":"게시된 핀"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();

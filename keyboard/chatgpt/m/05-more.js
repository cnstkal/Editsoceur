/* 05 프로젝트, GPT 탐색, 플러그인 */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,tw,touch,shade}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm}=IG,{hit,pr,seq,AP,push,over}=FO,{V,toast,PJ,projs,proj,mkp,gpts,gdet,plugs}=GM,D=(p,o)=>Object.assign({parts:p},o);
/* 프로젝트·GPT: 한 모션. 고른 동작에 따라 이어 그림 */
V(5,'projects','프로젝트·GPT',2.400,'잠긴 채팅, 프로젝트 줄|줄이 차례로 올라옴|빈 화면|프로젝트 목록',3,t=>{switch((K.O.opt||{})['jn_cg-more-projects']){
case 'cg-more-create':{const a=.5,s=T('제주 여행'),y=ty(t,1.300,s,8),b=y.end+.6,c=b+.8,k=S(t,a,.45,.95)*(1-S(t,c+.1,.4,1)),ic=t>b?'plane':'fol',n=S(t,c+.3,.45,.8),L=PJ();if(n>.01)L.unshift([s,T('채팅 0 · 파일 0'),'plane','#6a5af0']);projs({pr:pr(t,a),L,ap:n>.01?i=>i===1?n:1:null});mkp(k,{s:y.s,ic,cu:t<b?t:null,p:pr(t,c)});hit(355,82,t,a);hit(284,374+236,t,b);hit(196,374+412,t,c);break}
case 'cg-more-open':{const x=opt('dir')==='x',a=.7,k=x?1-S(t,a,.42,1):S(t,a,.42,1);push(k,()=>projs({pi:0,p:x?0:pr(t,a)}),()=>proj({pb:x?pr(t,a):0}));x?hit(38,82,t,a):hit(190,206,t,a);break}
case 'cg-more-source':{const a=.7;proj({tab:S(t,a,.42,1)});hit(115,319,t,a);break}
case 'cg-more-gpts':{return gpts({ap:seq(t,.25,.07)});break}
case 'cg-more-gpt':{const a=.7;gpts({pi:0,p:pr(t,a)});gdet(S(t,a+.05,.45,.95),{});hit(105,297,t,a);break}
case 'cg-more-plugin':{const a=.8,o=c01((t-a-.1)/.05);plugs({on:o,p:pr(t,a),pop:Math.max(0,1-Math.abs((t-a-.2)/.15))});hit(347,315,t,a);break}
default:{return projs({ap:seq(t,.25,.07)});}}},K.one('jn_cg-more-projects',['cg-more-projects','cg-more-create','cg-more-open','cg-more-source','cg-more-gpts','cg-more-gpt','cg-more-plugin'],[D([1,1.900]),
 D([.4,5.200]),
 D([.6,1.800],{opts:[DIR('들어가기','나가기')]}),
 D([.6,1.600]),
 D([1.100,1.900]),
 D([.6,2.100]),
 D([.7,2.100])]));
K.acts('jn_cg-more-projects',[['cg-more-projects','프로젝트 목록'],['cg-more-create','프로젝트 만들기'],['cg-more-open','프로젝트 들어가기'],['cg-more-source','채팅·소스 탭 바꾸기'],['cg-more-gpts','GPT 탐색 등장'],['cg-more-gpt','GPT 상세 열기'],['cg-more-plugin','플러그인 설치']],{'cg-more-projects':{dur:2.4,parts:[1,1.9],box:[393,852],spec:{"el":"잠긴 채팅, 프로젝트 줄","steps":"줄이 차례로 올라옴","enter":"빈 화면","hold":"","exit":"프로젝트 목록"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'cg-more-create':{dur:6.2,parts:[0.4,5.2],box:[393,852],spec:{"el":"이름 칸, 아이콘, 만들기 단추","steps":"판에서 이름을 쓰고 아이콘을 고르면 목록 맨 위에 새 프로젝트가 생김","enter":"프로젝트 목록","hold":"","exit":"새 프로젝트"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'cg-more-open':{dur:2.8,parts:[0.6,1.8],box:[393,852],spec:{"el":"프로젝트 줄, 상세 화면","steps":"누르면 상세가 옆에서 밀려 들어옴 (나갈 때는 반대로)","enter":"프로젝트 목록","hold":"","exit":"프로젝트 상세"},rl:null,ond:0,poster:null,k:["dir:,x","ly:,bg,ph,tx,ui"]},
'cg-more-source':{dur:2.6,parts:[0.6,1.6],box:[393,852],spec:{"el":"탭, 채팅 줄, 파일 줄","steps":"알약이 옮겨 가고 내용이 옆으로 밀림","enter":"채팅","hold":"","exit":"소스"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'cg-more-gpts':{dur:2.4,parts:[1.1,1.9],box:[393,852],spec:{"el":"검색칸, 추천 카드","steps":"카드가 하나씩 올라옴","enter":"빈 화면","hold":"","exit":"GPT 탐색"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'cg-more-gpt':{dur:3,parts:[0.6,2.1],box:[393,852],spec:{"el":"추천 카드, 상세 판","steps":"카드를 누르면 설명과 시작 단추가 있는 판이 올라옴","enter":"GPT 탐색","hold":"","exit":"GPT 상세"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'cg-more-plugin':{dur:2.8,parts:[0.7,2.1],box:[393,852],spec:{"el":"플러그인 줄, 설치 단추","steps":"설치를 누르면 단추가 설치됨으로 바뀜","enter":"설치 전","hold":"","exit":"설치됨"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();

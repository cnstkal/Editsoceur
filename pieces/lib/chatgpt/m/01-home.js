/* 01 시작 화면, 홈, 탭 막대, 더 보기, 사이드바 */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,tw,touch,shade}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm}=IG,{hit,pr,seq,AP,push,over}=FO,{V,logo,bg,tabs,ph,lay,len,menu,toast,home,more,side,room,Q,AN,an,proj}=GM,D=(p,o)=>Object.assign({parts:p},o);
/* 홈: 한 모션. 고른 동작에 따라 이어 그림 */
V(1,'splash','홈',2.800,'로고, 홈|로고가 살짝 돌며 나타난 뒤 홈으로 바뀌고 내용이 차례로 올라옴|빈 화면|홈',3,t=>{switch((K.O.opt||{})['jn_cg-start-splash']){
case 'cg-start-home':{return home({ap:seq(t,.25,.07)});break}
case 'cg-start-suggest':{const a=.7,u=E(t,a+.05,.25),k=S(t,a+.12,.42,.9),R=lay(AN.em()),n=(t-a-1.100)*52;if(u<1)home({ps:0,pp:pr(t,a)});if(u>0)G({a:K.ts(u)},()=>room([{me:1,x:T('거래처 메일에 답장 써 줘'),k},n<=0?{ph:'dot',t,k:S(t,a+.4,.3,1)}:{R,n,ak:c01((n-len(R))/10)}],{c:{act:n<len(R)?'st':'w'}}));hit(150,390,t,a);break}
case 'cg-start-tabs':{const a=.7,b=2.100,at=2*(S(t,a,.35,.95)-S(t,b,.35,.95)),h=t<a+.1||t>b+.1,p={};p[t<1.400?2:0]=pr(t,a)+pr(t,b);h?home({at,tb:{p}}):more({at,tb:{p},ap:seq(t,a+.05,.04)});hit(274.500,795,t,a);hit(118.500,795,t,b);break}
case 'cg-start-more':{return more({ap:seq(t,.25,.05)});break}
case 'cg-start-pin':{const a=.6,b=1.900,k=S(t,a+.4,.35,.75)*(1-E(t,b+.05,.16)),n=S(t,b+.15,.45,.7);more({pc:1,p:IO(t,a,a+.5,.15)*1.500,at:2+c01(n),tb:n>.01?{pin:'proj',pk:n}:{}});menu(k,289,250,232,[[T('탭 바에 고정'),'pin']],{pi:0,p:pr(t,b)});touch(289,205,IO(t,a-.1,a+.55,.12));hit(270,280,t,b);break}
case 'cg-start-side':{const x=opt('dir')==='x',a=.6,k=x?1-S(t,a,.42,1):S(t,a,.42,1),R=an('');G({dx:-318*(1-k)},()=>side({on:3,ap:x?null:seq(t,a+.05,.03)}));G({dx:318*k},()=>{room([{me:1,x:Q()},{R}],{p0:x?0:pr(t,a)});lb(()=>G({a:.16*c01(k)},()=>rr(-2,-2,397,860,0,'#000')))});x?hit(355,430,t,a):hit(38,82,t,a);break}
case 'cg-start-search':{const a=.5,s=T('부산'),y=ty(t,1.100,s,6),k=S(t,a,.4,1),f=t>y.end;side({s:t>a?y.s:null,cu:t,L:f?[T('주말 부산 여행')]:null,on:f?null:3,ap:f?i=>S(t,y.end+.02,.3,1):null});G({dx:318},()=>room([{me:1,x:Q()},{R:an('')}]));kb(k,y);hit(150,130,t,a);break}
case 'cg-start-chat-menu':{const a=.6,k=S(t,a+.03,.38,.72)*(1-E(t,2.900,.18));room([{me:1,x:Q()},{R:an('')}],{pd:pr(t,a)});menu(k,377,108,240,[[T('공유'),'share'],[T('이름 바꾸기'),'pen'],[T('고정'),'pin'],[T('프로젝트로 이동'),'fol'],[T('보관'),'arc'],0,[T('삭제'),'del',1]],{t:T('마라톤 훈련 계획'),r:1});hit(355,82,t,a);break}
default:{const k=S(t,.15,.6,.75),b=1.400,u=E(t,b,.35);if(u<1){bg();G({a:c01(k*1.500)*(1-u),s:.7+.3*k+u*.25,x:196.500,y:426},()=>logo(196.500,426,76,null,-.9*(1-k)))}if(u>0)G({a:u},()=>home({ap:seq(t,b+.05,.06)}));}}},K.one('jn_cg-start-splash',['cg-start-splash','cg-start-home','cg-start-suggest','cg-start-tabs','cg-start-more','cg-start-pin','cg-start-side','cg-start-search','cg-start-chat-menu'],[D([1.300,2.200]),
 D([1.200,1.900]),
 D([.7,3.800]),
 D([.6,2.700]),
 D([1.200,1.900]),
 D([.6,2.900]),
 D([.6,2],{opts:[DIR('열기','닫기')]}),
 D([.4,3.200]),
 D([.6,2.800])]));
K.acts('jn_cg-start-splash',[['cg-start-splash','앱 시작'],['cg-start-home','홈 화면 등장'],['cg-start-suggest','추천 눌러 대화 시작'],['cg-start-tabs','탭 옮겨 가기'],['cg-start-more','더 보기 카드 등장'],['cg-start-pin','탭 바에 고정하기'],['cg-start-side','사이드바 열고 닫기'],['cg-start-search','채팅 검색'],['cg-start-chat-menu','채팅 메뉴']],{'cg-start-splash':{dur:2.8,parts:[1.3,2.2],box:[393,852],spec:{"el":"로고, 홈","steps":"로고가 살짝 돌며 나타난 뒤 홈으로 바뀌고 내용이 차례로 올라옴","enter":"빈 화면","hold":"","exit":"홈"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'cg-start-home':{dur:2.4,parts:[1.2,1.9],box:[393,852],spec:{"el":"인사말, 추천 세 줄, 입력창, 탭 막대","steps":"인사말부터 추천까지 하나씩 올라옴","enter":"빈 화면","hold":"","exit":"홈"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'cg-start-suggest':{dur:4.6,parts:[0.7,3.8],box:[393,852],spec:{"el":"추천 줄, 내 말풍선, 답변","steps":"추천을 누르면 대화방으로 바뀌고 답변이 바로 나옴","enter":"홈","hold":"","exit":"답변"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'cg-start-tabs':{dur:3.4,parts:[0.6,2.7],box:[393,852],spec:{"el":"홈, 더 보기, 회색 알약","steps":"누르면 회색 알약이 옮겨 가고 화면이 바뀜","enter":"홈","hold":"","exit":"더 보기"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'cg-start-more':{dur:2.4,parts:[1.2,1.9],box:[393,852],spec:{"el":"둥근 카드, 색 아이콘","steps":"카드가 두 줄씩 차례로 올라옴","enter":"빈 화면","hold":"","exit":"더 보기"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'cg-start-pin':{dur:3.8,parts:[0.6,2.9],box:[393,852],spec:{"el":"카드, 풍선 메뉴, 탭 막대","steps":"카드를 길게 누르면 메뉴가 뜨고, 고정을 누르면 탭 막대에 아이콘이 끼어듦","enter":"더 보기","hold":"","exit":"네 칸이 된 탭 막대"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'cg-start-side':{dur:2.8,parts:[0.6,2],box:[393,852],spec:{"el":"메뉴 단추, 사이드바, 채팅 목록","steps":"화면이 오른쪽으로 밀리며 목록이 나옴 (닫을 때는 반대로)","enter":"대화방","hold":"","exit":"사이드바"},rl:null,ond:0,poster:null,k:["dir:,x","ly:,bg,ph,tx,ui"]},
'cg-start-search':{dur:4,parts:[0.4,3.2],box:[393,852],spec:{"el":"검색칸, 결과 줄","steps":"글자를 쓰는 대로 목록이 추려짐","enter":"채팅 목록","hold":"","exit":"검색 결과"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'cg-start-chat-menu':{dur:3.6,parts:[0.6,2.8],box:[393,852],spec:{"el":"대화 제목, 공유·이름·고정·보관·삭제","steps":"더 보기를 누르면 메뉴가 단추에서 퍼져 나옴","enter":"대화방","hold":"","exit":"메뉴"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();

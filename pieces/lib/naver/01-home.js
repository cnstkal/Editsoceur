/* 01 검색 홈·검색창 */
(function(){
const {O,lerp,E,S,IO,T,G,clip,rr,cir,grad,shade,tw,touch}=K,{c01,opt,lb,lp,lt,lu,seg,on,push,ty,IOe,tl,tm}=IG,{plate}=PH,{W,GN,PU,dk,bgc,gy,ik,sb,fil,card,bg,V,hit,pr,seq,AP,nl,q,ib,aic,lens,nav,hbar,srch,home,res,Q,app,rows,sheet,tst,toast,DIR,pic,plc,btn}=NV;
/* 홈 화면: 한 모션. 고른 동작(jn_launch)에 따라 이어 그림 */
V(1,'launch','홈 화면',3,'앱 아이콘, 시작 화면, 검색 홈|아이콘을 누르면 앱이 커지며 열리고 로고 화면 뒤에 홈이 나타남|홈 화면|네이버 홈',2,t=>{switch(opt('jn_launch')){
case 'home-in':{home({ap:seq(t,.15,.08),ndy:(1-E(t,.3,.45))*110});break}
case 'bar-dock':{const x=opt('dir')==='x',p=IOe(t,.6,1),s=K.roll(t,x?430*(1-p):430*p,240,560);home({sc:s});touch(250,x?430+220*E(t,.6,.6):650-220*E(t,.6,.6),IO(t,.5,1.200,.12));break}
default:{const a=.8,k=S(t,a,.5,1),u=c01(k),p=HM.pos(4,300),X=p&&p.x!=null?p.x:60,Y=p&&p.y!=null?p.y:400;if(u<1){lb(()=>HM.wall(0));lu(()=>HM.home({t:0,k:1,skip:4}));G({s:1-.08*pr(t,a),x:X,y:Y},()=>app(X,Y,62));tm('네이버',X,Y+48,12.500,500,W)}if(k>0){const w=lerp(62,393,k),h=lerp(62,852,k),x=lerp(X-31,0,k),y=lerp(Y-31,0,k);G({a:c01(k*5)},()=>clip(x,y,w,h,lerp(15,0,u),()=>{lb(()=>rr(0,0,393,852,0,GN));lu(()=>nl(x+w/2,y+h/2,lerp(37,92,k),W));const o=E(t,1.550,.3);if(o>0)G({a:o},()=>home({ap:seq(t,1.600,.06)}))}))}hit(X,Y,t,a);}}},{parts:[1.600,2.500],act:'jn_launch',opts:[seg('jn_launch','보여 줄 것',[['','앱 실행'],['home-in','홈 화면 등장'],['bar-dock','스크롤하면 검색창 붙기']]),
 on('bar-dock',DIR('내려가기','맨 위로'))],by:{
'home-in':{dur:2.600,parts:[1.300,2.200],sp:'검색창, 날씨·특가 칸, 추천 카드, 아래 탭|검색창이 먼저 보이고 칸과 카드가 차례로 떠오름|빈 화면|검색 홈'},
'bar-dock':{dur:3.200,parts:null,sp:'검색창, 추천 카드, 아래 탭|위로 밀면 검색창이 맨 위에 붙어 작아지고 아래 탭 글자가 사라짐|검색 홈|피드와 붙은 검색창'}}});
/* 음성 검색 */
/* 검색하기: 한 모션. 고른 동작(jn_search-focus)에 따라 이어 그림 */
V(1,'search-focus','검색하기',2.600,'검색창, 최근 검색어, 키보드|검색창을 누르면 위로 붙으며 커서가 깜박이고 키보드와 최근 검색어가 나옴|검색 홈|검색 화면',2,t=>{switch(opt('jn_search-focus')){
case 'search-type':{const y=ty(t,.4,Q(),9),c=3,k=E(t,c+.1,.28);if(k<1)srch({s:y.s,on:t,y,ap:y.s?i=>S(t,.7+i*.05,.35,1):null,pa:[0,pr(t,c)],k:1-c01(S(t,c,.35,1))});if(k>0)G({a:k},()=>res({ap:seq(t,c+.15)}));hit(150,139,t,c);break}
case 'search-recent':{const m=opt('all'),a=1.100,k=E(t,a,.32);if(m==='s')return srch({on:t,ap:seq(t,.3,.09)});srch({on:t,hs:[0,1,2,3].map(i=>m==='1'?1-E(t,a+i*.06,.3):i===1?1-k:1)});m==='1'?hit(346,137,t,a):hit(362,228,t,a);break}
case 'search-suggest':{const a=1.700,k=S(t,a+.1,.42,1);push(k,()=>srch({on:t,k:0,rp:seq(t,.3,.08),pr:[1,pr(t,a)]}),()=>res({q:'근처 맛집',tb:8}));hit(148,435,t,a);break}
case 'search-clear':{const a=.8,k=E(t,a+.030,.2);srch({s:t<a?Q():'',on:t,px:pr(t,a),f:t<a?1:k});hit(355,84,t,a);break}
case 'voice':{const k=S(t,.4,.45,1)*(1-E(t,3.100,.3)),e=E(t,3.050,.3);if(e<1)srch({on:t,k:1-c01(S(t,.35,.4,1))});if(e>0)G({a:K.ts(e)},()=>res({ap:seq(t,3.100)}));if(k>.003)sheet(k,360,y=>{const s=Q(),n=Math.floor(c01((t-1.200)/1.200)*s.length),v=t>1&&t<2.500?1:.25;tm(n?s.slice(0,n):'듣고 있어요',196.500,y+80,n?24:20,700,n?null:sb());lu(()=>{[2,1,0].forEach(i=>cir(196.500,y+210,40+i*(13+9*v*Math.abs(Math.sin(t*6+i))),['#03c75a','rgba(3,199,90,.22)','rgba(3,199,90,.12)'][i]));q('mic',196.500,y+210,38,W)});tm('이 노래 제목이 뭐야? 처럼 말해 보세요',196.500,y+320,14,400,sb())});hit(319,84,t,.350);break}
case 'around':{const k=S(t,.4,.42,1);push(k,()=>srch({on:t,k:0}),()=>{bg();lb(()=>{rr(0,110,393,330,0,dk()?'#1d2126':'#eef1ea');for(let i=0;i<6;i++)rr(-10,140+i*56,413,i%3?5:12,0,dk()?'#2c3138':W);for(let i=0;i<5;i++)rr(30+i*84,110,i%2?5:11,330,0,dk()?'#2c3138':W);rr(128,268,64,45,4,dk()?'#22352a':'#cfe8c4');rr(290,150,62,40,4,dk()?'#22352a':'#cfe8c4')});const u=(t*.7)%1;lu(()=>{cir(196,276,14+34*u,`rgba(47,124,246,${.3*(1-u)})`);cir(196,276,10,W);cir(196,276,7,'#2f7cf6');[[96,205],[262,226],[318,350],[120,372]].forEach((p,i)=>{const v=S(t,1+i*.12,.45,.55);if(v>0)G({s:Math.max(.01,v),x:p[0],y:p[1]},()=>q('pin',p[0],p[1]-14,34,W,{f:GN,w:1.400}))})});lb(()=>shade(14,-3,'rgba(0,0,0,.1)',()=>rr(0,424,393,440,20,bgc())));clip(0,424,393,430,0,()=>[0,1].forEach(i=>AP(seq(t,1.200,.14),i,()=>plc(446+i*178,i))));NV.head('내 주변',{ic:['find']})});if(k<.02)hit(196,470,t,.35);break}
case 'result-go':{const x=opt('dir')==='x',k=S(t,.6,.45,1);push(x?1-k:k,()=>srch({s:Q(),k:0,on:null}),()=>res({pb:x?pr(t,.6):0}));if(x)hit(24,84,t,.6);else hit(150,139,t,.6);break}
default:{const x=opt('dir')==='x',a=.7,k=x?1-S(t,a,.42,1):S(t,a,.42,1),u=c01(k);if(u<1)home({nobar:u>0,sb:{p:pr(t,a)}});if(u>0){G({a:u},()=>srch({f:u,k,on:t}));if(u<.98)G({a:1-c01(u*1.500-.3)},()=>hbar({y:lerp(190,84,u),h:lerp(54,44,u),x:lerp(16,44,u),w:lerp(361,333,u)}))}hit(x?24:160,x?84:190,t,a);}}},{parts:[.6,1.800],act:'jn_search-focus',opts:[seg('jn_search-focus','보여 줄 것',[['','검색창 열기·닫기'],['search-type','검색어 입력·자동 완성'],['search-recent','최근 검색어 표시·지우기'],['search-suggest','추천 검색어 고르기'],['search-clear','검색어 지우기 단추'],['voice','음성 검색'],['around','내 주변 검색'],['result-go','결과로 넘어가기·돌아오기']]),
 on('-',DIR('열기','닫기')),
 on('search-recent',seg('all','동작',[['','하나 지우기'],['1','전체삭제'],['s','목록 등장']])),
 on('result-go',DIR('결과로','이전으로'))],by:{
'search-type':{dur:4.600,parts:[1.500,3.800],sp:'검색어, 자동 완성 목록, 키보드|글자를 칠 때마다 자동 완성이 바뀌고 하나를 누르면 결과로 넘어감|빈 검색창|검색 결과'},
'search-recent':{dur:3,parts:[.9,2.400],sp:'최근 검색어 목록|엑스를 누르면 그 줄이 사라지고, 전체삭제를 누르면 모두 지워짐|최근 검색어 목록|지운 목록'},
'search-suggest':{dur:3.200,parts:[1.100,2.700],sp:'추천 검색어 칩|추천 검색어가 차례로 나타나고 하나를 누르면 결과로 넘어감|검색 화면|검색 결과'},
'search-clear':{dur:2.200,parts:null,sp:'검색어, 지우기 단추|엑스를 누르면 글이 지워지고 최근 검색어로 돌아감|검색어 있는 검색창|빈 검색창'},
'voice':{dur:4,parts:[1,3],sp:'듣는 화면, 파형, 알아들은 글|마이크 화면이 올라오고 말하는 동안 원이 움직이며 글이 나타난 뒤 결과로 넘어감|검색 화면|검색 결과'},
'around':{dur:3.600,parts:[1.500,3],sp:'내 주변 지도, 장소 목록|내 위치가 표시되고 가까운 장소가 핀과 목록으로 나타남|검색 화면|내 주변 결과'},
'result-go':{dur:2.400,parts:null,sp:'검색 화면, 결과 화면|오른쪽에서 결과가 밀려 들어오고, 뒤로 누르면 다시 밀려 나감|검색 화면|결과 화면'}}});
})();

/* 03 홈피드 (주제별 추천) */
(function(){
const {O,lerp,E,S,IO,T,G,clip,rr,cir,line,grad,shade,txt,tw,wrap,touch}=K,{c01,opt,lb,lp,lt,lu,seg,on,push,ty,IOe,tl,tm,para,kb,cut,roll,F,ask}=IG,{plate}=PH,{W,GN,PU,RD,BL,dk,bgc,gy,ik,sb,LN,fil,card,bg,V,hit,pr,seq,AP,nl,nlg,q,ib,aic,aib,lens,clp,nav,nx,hbar,cur,sbox,btn,sw,chk,tabs,chips,rows,sheet,tst,toast,head,spin,skel,pic,un,ui,av,won,PD,pc,app,DIR}=NV,{FD,TP,FH,fcard,home,share,dots}=NV;
const FF=o=>home(Object.assign({sc:438,nk:0},o)),X1=t=>({});
const mix=i=>FD().map((e,j,a)=>a[(j*3+i*2+1)%8]);
/* 글 상세 */
const post=(e,o)=>{o=o||{};bg();const ap=o.ap,s=o.sc||0;clip(0,110,393,742,0,()=>G({dy:-s},()=>{pic(e[0],0,110,393,300,0);AP(ap,1,()=>para('',e[1],20,452,353,23,31,{n:2}));AP(ap,2,()=>{av(e[2],38,528,18);tl(un(e[2]),66,526,15.500,700);tl('어제 · 조회 1.2만',66,544,13,400,sb());btn(303,512,72,33,o.fo>.5?'이웃':'+ 이웃',{g:!(o.fo>.5),z:14,r:16})});AP(ap,3,()=>para('',T('좁은 방이라 자리마다 쓸 일을 하나씩만 정했어요. 책상은 창 옆에 두고, 자주 쓰는 물건만 손 닿는 곳에 뒀습니다. 조명 하나를 바꾸니 저녁 시간이 달라졌어요.'),20,590,353,17,29));AP(ap,4,()=>pic(3,20,740,353,230,12))}));head('',{ic:['share','save'],pb:o.pb,pi:o.pi,ln:0});if(o.sv>0)lu(()=>G({s:Math.max(.01,o.sv),a:c01(o.sv),x:323,y:82},()=>q('save',323,82,24,GN,{f:GN})))};
/* 추천 카드: 한 모션. 고른 동작(jn_feed-open)에 따라 이어 그림 */
V(3,'feed-open','추천 카드',2.800,'추천 카드, 글 화면|카드가 커지며 글 화면으로 이어지고 글이 차례로 나타남|홈피드|글 화면',2,t=>{switch(opt('jn_feed-open')){
case 'feed-hide':{const m=opt('m')==='h'?1:0,a=1.700,k=S(t,.65,.4,1)*(1-E(t,a+.05,.26)),g=E(t,a+.2,.4),fd=FD();FF({tp:0,fd:g>=1?fd.slice(1).concat(fd[0]):null,ap:g>=1?i=>i<5?1:S(t,a+.62+(i-5)*.05,.4,1):g>0?i=>i===5?1-g:1:null});sheet(k,284,y=>rows(y+38,[['eyex','관심 없음',{chev:0,sb:'비슷한 콘텐츠를 덜 보여 줍니다'}],['block',un(5)+' 숨기기',{chev:0,sb:'이 계정의 콘텐츠를 숨깁니다'}],['save','저장하기',{chev:0}],['flag','신고하기',{chev:0}]],{pr:[m,pr(t,a)]}));hit(173,178,t,.6);hit(196,634+m*56,t,a);break}
case 'feed-save':{post(FD()[0],{sv:S(t,.7,.42,.5),pi:{1:pr(t,.7)}});hit(323,82,t,.7);break}
case 'feed-share':{const e=FD()[0];post(e,{pi:{0:pr(t,.6)}});share(S(t,.7,.42,1),e[1],{i:e[0],ap:seq(t,.85,.05)});hit(365,82,t,.6);break}
default:{const x=opt('dir')==='x',a=.7,k=x?1-S(t,a,.45,1):S(t,a,.45,1),u=c01(k),e=FD()[0];if(u<1)FF({tp:0,cp:[0,pr(t,a)]});if(u>0){lb(()=>G({a:u},()=>rr(-2,-2,397,860,0,bgc())));if(u<1)pic(e[0],lerp(10,0,u),lerp(160,110,u),lerp(183,393,u),lerp(183,300,u),lerp(12,0,u));if(u>.6)G({a:c01((u-.6)*2.500)},()=>post(e,{ap:x?null:i=>S(t,a+.3+i*.08,.42,1),pb:x?pr(t,a):0}))}x?hit(26,82,t,a):hit(100,250,t,a);}}},{parts:[1.300,2.400],act:'jn_feed-open',opts:[seg('jn_feed-open','보여 줄 것',[['','추천 카드 열기·닫기'],['feed-hide','관심 없음·숨기기'],['feed-save','콘텐츠 저장'],['feed-share','콘텐츠 공유']]),
 on('-',DIR('열기','돌아가기')),
 on('feed-hide',seg('m','고를 것',[['','관심 없음'],['h','숨기기']]))],by:{
'feed-hide':{dur:3.600,parts:[1.100,3.200],sp:'카드 메뉴|점 세 개를 누르면 메뉴가 올라오고 고른 뒤 카드가 사라지며 빈 자리가 채워짐|홈피드|카드가 빠진 피드'},
'feed-save':{dur:2.600,parts:null,sp:'저장 단추|책갈피를 누르면 초록색으로 채워짐|글 화면|저장된 글'},
'feed-share':{dur:3,parts:[1.300,2.600],sp:'공유 단추, 공유 판|공유를 누르면 아래에서 보낼 곳이 올라옴|글 화면|공유 판'}}});
/* 홈피드: 한 모션. 고른 동작(jn_feed-in)에 따라 이어 그림 */
V(3,'feed-in','홈피드',3,'주제 칩, 추천 카드|위로 밀면 주제 칩이 나타나고 카드가 두 줄로 떠오름|검색 홈|홈피드',2,t=>{switch(opt('jn_feed-in')){
case 'feed-topic':{const n=+(opt('n')||1),a=.7,k=E(t,a,.25),ts=[0,0,0,60,170,240,300][n];FF({tp:t<a?0:i=>i===n?k:i===0?1-k:0,tsc:ts*E(t,.2,.4),fd:t<a+.08?null:mix(n),ap:t<a+.08?null:i=>i>=5?S(t,a+.12+(i-5)*.07,.42,1):1});let x=16-ts;for(let i=0;i<n;i++)x+=tw(TP[i],15,600)+36;hit(x+tw(TP[n],15,600)/2+14,128,t,a);break}
case 'feed-edit':{const L1=['스포츠','엔터','패션뷰티','리빙','여행맛집','건강','경제','지식','게임'],on={1:.9,4:1.300,3:1.700},k=S(t,.3,.42,1)*(1-E(t,2.500,.28));FF({tp:0,fd:t>2.500?mix(3):null,ap:t>2.500?i=>i>=5?S(t,2.550+(i-5)*.07,.42,1):1:null});sheet(k,420,y=>{tl('고른 주제의 콘텐츠를 더 자주 보여 드려요.',20,y+72,14.500,400,sb());L1.forEach((s,i)=>{const x=20+(i%3)*121,Y=y+94+Math.floor(i/3)*82,v=on[i]!=null?E(t,on[i],.2):0;G({s:1-.05*(on[i]!=null?pr(t,on[i]):0),x:x+55,y:Y+35},()=>{lu(()=>{rr(x,Y,111,70,14,fil());if(v>0)G({a:v},()=>rr(x,Y,111,70,14,dk()?'#123322':'#e5f9ed',GN,1.800))});tm(s,x+55.500,Y+41,16,700,v>.5?GN:null)})});btn(20,y+354,353,50,'확인',{g:1,r:12,p:pr(t,2.450)})},{ti:'관심 주제'});[[1,.9],[4,1.300],[3,1.700]].forEach(e=>hit(75+(e[0]%3)*121,432+94+35+Math.floor(e[0]/3)*82,t,e[1]));hit(196,811,t,2.450);break}
case 'feed-scroll':{FF({tp:0,sc:K.roll(t,438+320*IOe(t,.5,1.100),220,900,438,{y:640}),nk:null,n:12});touch(250,640-280*E(t,.5,.6),IO(t,.4,1.100,.12));break}
case 'feed-preview':{FF({tp:0,vp:t>.6?0:null,vu:t>.6?t-.6:0});break}
case 'feed-refresh':{const p=Math.max(0,70*(IOe(t,.4,.6)-S(t,1.800,.4,1)));home({pull:p,fd:t>1.850?mix(2):null,ap:t>1.850?i=>i>=5?S(t,1.900+(i-5)*.07,.42,1):1:null});if(p>4)G({a:c01(p/40)},()=>spin(196.500,128,12,t));touch(220,300+170*E(t,.4,.6),IO(t,.3,1.100,.12));break}
default:{home({sc:438*IOe(t,.4,1),tp:0,ap:i=>i>=5?S(t,.7+(i-5)*.09,.45,1):1});touch(250,650-250*E(t,.4,.6),IO(t,.3,1,.12));}}},{parts:[1.600,2.600],act:'jn_feed-in',opts:[seg('jn_feed-in','보여 줄 것',[['','홈피드 진입'],['feed-topic','주제 고르기'],['feed-edit','관심 주제 정하기'],['feed-scroll','피드 스크롤'],['feed-preview','카드 영상 미리 보기'],['feed-refresh','피드 새로고침']]),
 on('feed-topic',seg('n','주제',TP.slice(1).map((s,i)=>[i?String(i+1):'',s])))],by:{
'feed-topic':{dur:2.600,parts:null,sp:'주제 칩, 추천 카드|칩을 누르면 색이 채워지고 그 주제의 카드로 바뀜|추천|고른 주제'},
'feed-edit':{dur:3.600,parts:[.8,2.400],sp:'관심 주제 고르기 판|주제를 누르면 초록색으로 켜지고 확인하면 피드가 새로 나타남|홈피드|고른 주제의 피드'},
'feed-scroll':{dur:3.200,parts:null,sp:'추천 카드|위로 밀면 새 카드가 이어서 나타남|위쪽 카드|아래쪽 카드'},
'feed-preview':{dur:3,parts:null,sp:'추천 카드|화면 가운데 온 카드가 소리 없이 움직이며 재생됨|멈춘 카드|재생되는 카드'},
'feed-refresh':{dur:3,parts:null,sp:'새로고침 고리, 추천 카드|아래로 당기면 고리가 돌고 새 카드로 바뀜|홈피드|새 홈피드'}}});
NV.post=post;
})();

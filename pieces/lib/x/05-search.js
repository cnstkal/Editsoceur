/* 05 검색·탐색 */
(function(){
const {O,clamp,lerp,E,S,IO,L,T,G,clip,rr,cir,line,grad,shade,txt,tw,wrap,press,touch}=K,{mid}=FID,A=XA,I=IG,{Z,KT,c01,opt,lb,lp,lt,lu,seg,on,F,DIR,push,ty,tp,IOe,cut,roll,movie}=I,{plate}=PH,{V,q,ib,logo,vb,tl,tm,US,nm,id,vf,av,who,lines,rich,N,pics,vidb,quote,poll,ph,AX,heart,burst,acts,post,PS,LG,NVO,glass,tx,ty0,FB,fab,nav,navbg,badge,FT,ftx,tabs,head,feed,top,btn,fbtn,urow,sw,rad,rows,sheet,toast,spin,dim,appi,bg,bgc,ik,sb,LN,fil,card,dk,BL,PK,GN,RD,PU,W,DX,main,RS,rbar,det,comp,TR,NW,XT,sbox,trend,expl,RT,res,NTS,nh,nrow,nx,noti,CLS,crow,cY,chats,bub,mh,mbox,gifp,TK,GK,chat,PG,prof,DWR,DW,drawer,dY,spb,SPT,PPL,spcard,space,dock,ST,sett,sY,sub}=A;
const seq=(t,a,d)=>i=>K.en(S,t,a,i*(d||.06),.42,1);
const seq2=(t,a)=>i=>S(t,a+i*.08,.42,1),Q=()=>L('첫눈','first snow');
/* 검색 중 화면. m: '' 최근, 's' 자동완성 */
const srch=o=>{o=o||{};bg();const f=o.f==null?1:o.f,s=o.s||'';if(!s){G({a:f},()=>{tl(L('최근 검색','Recent'),16,142,18,800);lu(()=>G({s:1-.1*(o.px||0),x:368,y:136},()=>{cir(368,136,10,dk()?'#536471':'#b9cad3');q('x',368,136,9,bgc(),{w:3})}));if(!(o.gone>.99)){G({dy:0},()=>{[4,6,5].forEach((u,i)=>{const X=52+i*100;G({a:1-c01(o.gone||0)},()=>{av(u,X,188,27);tm(cut(nm(u),90,13.500,700),X,234,13.500,700);tm(cut(id(u),90,12.500,400),X,251,12.500,400,sb())})});const h=o.hs||[1,1,1,1];let y=272;[L('첫눈 산책','first snow walk'),L('#겨울책','#winterreads'),L('서촌 책방','bookshop seochon'),L('필름 카메라','film camera')].forEach((e,i)=>{const k=h[i]*(1-c01(o.gone||0));G({a:k,dx:-(o.dx&&o.dx[0]===i?o.dx[1]:0)},()=>{lu(()=>q('find',30,y+25,18,sb()));tl(e,54,y+30.500,16,400);lu(()=>q('x',366,y+25,13,sb(),{w:2.200}))});y+=50*h[i]})})}else G({a:c01(o.gone*3-2)},()=>tm(L('사람, 주제, 키워드를 검색해 보세요','Try searching for people, topics, or keywords'),196.500,186,15,400,sb()))})}else{const A1=[Q(),L('첫눈 산책','first snow walk'),L('첫눈 오는 날','first snow day'),L('첫눈 사진','first snow photos')];A1.forEach((e,i)=>{const k=o.ap?c01(o.ap(i)):1,y=112+i*50;G({a:k,dy:(1-k)*10},()=>{if(o.p&&o.p[0]===i)lb(()=>G({a:.06*o.p[1]},()=>rr(0,y,393,50,0,ik())));lu(()=>q('find',30,y+25,18,ik()));tl(e,54,y+30.500,16,e===s?700:400);lu(()=>G({r:-Math.PI/4,x:366,y:y+25},()=>q('up1',366,y+25,16,sb())))})});lb(()=>rr(0,316,393,.7,0,LN()));[4,6,3].forEach((u,i)=>{const k=o.ap?c01(o.ap(4+i)):1;G({a:k,dy:(1-k)*10},()=>urow(u,318+i*66,{f:0,sub:id(u),r:()=>{}}))})}lb(()=>rr(-2,-2,397,108,0,bgc()));sbox({f,s,on:o.on,sc:1});I.kb(o.k==null?1:o.k,o.y)};
const W1=(p,o)=>({parts:p,opts:(o||[]).concat([NVO])});
const sboxTop=(f,t)=>{lb(()=>rr(0,56,393,48,0,bgc()));sbox({f,on:f>.6?t:null})};
/* 검색: 한 모션. 고른 동작(jn_explore-open)에 따라 이어 그림 */
V(5,'x-explore-open','검색',2.600,'검색 칸, 주제 탭, 큰 소식, 트렌드|검색 칸과 탭이 먼저 보이고 큰 사진과 트렌드가 차례로 나타남|빈 화면|탐색 화면',3,t=>{switch(opt('jn_explore-open')){
case 'search-focus':{const x=opt('dir')==='x',a=.8,k=x?1-S(t,a,.38,1):S(t,a,.38,1),u=c01(k);if(u<1)expl({sb:{f:u}});if(u>0)G({a:K.ts(u)},()=>srch({f:u,k:u,on:t}));sboxTop(u,t);tp(x?355:200,80,t,a-.050);break}
case 'search-type':{const y=ty(t,.5,Q(),6),c=2.800,k=E(t,c+.05,.25);if(k<1)srch({s:y.s,on:t,y,ap:i=>K.en(S,t,.75,i*.06,.35,1),p:[0,press(t,c-.13)],k:1-c01(S(t,c,.35,1))});if(k>0)G({a:K.ts(k)},()=>res({q:Q(),ap:i=>K.en(S,t,c+.15,i*.1,.42,1)}));tp(120,137,t,c-.050);break}
case 'search-recent':{const m=opt('all')==='1',a=.9,k=E(t,a,.35),h=[1,1,1,1];if(!m)h[1]=1-k;const go=()=>srch({hs:h,gone:m?E(t,1.900,.4):0,px:m?press(t,a-.13):0,dx:m?null:[1,60*k]});go();if(m){I.ask(t,{ti:L('최근 검색을 모두 지울까요?','Clear all recent searches?'),bs:[[L('취소','Cancel'),''],[L('지우기','Clear'),'d']]},a+.1,1.850,1);tp(368,136,t,a-.050)}else tp(366,347,t,a-.050);break}
default:{expl({ap:seq2(t,.2)});}}},{parts:[1.300,2.200],act:'jn_explore-open',opts:[seg('jn_explore-open','보여 줄 것',[['','검색 탭 등장'],['search-focus','검색창 열기·닫기'],['search-type','검색어 입력·자동 완성'],['search-recent','최근 검색 지우기']]),
 on('search-focus',DIR('열기','닫기')),
 on('search-recent',seg('all','지울 것',[['','하나만'],['1','모두']])),
 on('- search-focus search-type',NVO)],by:{
'search-focus':{dur:2.600,parts:[.7,1.900],sp:'검색 칸, 취소, 최근 검색, 키보드|검색 칸을 누르면 칸이 넓어지며 취소가 나오고 키보드와 최근 검색이 보임|탐색 화면|검색 화면'},
'search-type':{dur:4.400,parts:[1.500,3.700],sp:'검색어, 추천 검색어, 추천 계정|글자를 칠 때마다 아래에 추천 검색어와 계정이 바뀌어 나타남 → 하나를 누르면 결과로 넘어감|빈 검색창|검색 결과'},
'search-recent':{dur:3,parts:[.8,2.300],sp:'최근 검색 목록|줄 끝의 엑스를 누르면 그 줄이 사라지고, 위쪽 엑스를 누르면 모두 지워짐|최근 검색 목록|지운 목록'}}});
/* 트렌드: 한 모션. 고른 동작(jn_trends)에 따라 이어 그림 */
V(5,'x-trends','트렌드',3.400,'큰 소식 사진, 트렌드 줄|위로 밀면 실시간 트렌드가 이어서 보임|위쪽|아래쪽 트렌드',2,t=>{switch(opt('jn_trends')){
case 'trend-hide':{const a=.7,b=1.700,k=S(t,a,.42,1)-S(t,b+.1,.35,1),g=E(t,b+.25,.4);expl({pm:[1,press(t,a-.13)],hid:[1,g]});const f=sheet(k,[['sad',L('관심 없음','Not interested in this')],['flag',L('유해하거나 스팸인 트렌드','This trend is harmful or spammy')]],{h:58,pr:[0,press(t,b-.13)]});tp(367,452,t,a-.050);tp(150,f(0),t,b-.050);break}
case 'explore-tabs':{const n=+opt('to','2'),a=.9;expl({tab:n*S(t,a,.45,1)});const ls=XT();let x=22,c=0;ls.forEach((s,i)=>{const w=tw(s,15.500,700);if(i===n)c=x+w/2;x+=w+30});tp(c,130,t,a-.050);break}
case 'trend-open':{const a=.8,k=S(t,a,.45,1);push(k,()=>expl({p:[0,press(t,a-.13)]}),()=>res({q:TR()[0][1],ap:i=>K.en(S,t,a+.25,i*.1,.42,1)}));tp(120,388,t,a-.050);break}
default:{const s=K.roll(t,250*IOe(t,.5,1.200),220,260,0,{y:560});expl({sc:s});touch(200,640-260*E(t,.5,.55),IO(t,.4,1.100,.12));}}},{act:'jn_trends',opts:[seg('jn_trends','보여 줄 것',[['','트렌드 목록·스크롤'],['trend-hide','트렌드 관심 없음'],['explore-tabs','주제 탭 넘기기 (트렌드·뉴스)'],['trend-open','트렌드 눌러 결과 보기']]),
 on('explore-tabs',seg('to','갈 탭',[['1','트렌드'],['','뉴스'],['3','스포츠'],['4','엔터']])),
 NVO],by:{
'trend-hide':{dur:3.200,parts:[1.100,2.400],sp:'트렌드 줄, 아래 메뉴|점 세 개를 누르고 관심 없음을 고르면 그 줄이 접혀 사라짐|트렌드 목록|한 줄이 빠진 목록'},
'explore-tabs':{dur:2.800,parts:[.8,1.900],sp:'주제 탭, 밑줄, 목록|탭을 누르면 밑줄이 옮겨 가고 그 주제의 목록이 옆에서 들어옴|추천|고른 주제'},
'trend-open':{dur:2.800,parts:[.7,2],sp:'트렌드 줄, 검색 결과|트렌드를 누르면 그 말의 검색 결과로 넘어감|트렌드 목록|검색 결과'}}});
/* 검색 결과: 한 모션. 고른 동작(jn_search-tabs)에 따라 이어 그림 */
V(5,'x-search-tabs','검색 결과',2.800,'결과 탭, 밑줄, 결과 목록|탭을 누르면 게시물, 사용자, 사진·동영상 결과로 바뀜|인기|고른 탭',2,t=>{switch(opt('jn_search-tabs')){
case 'search-follow':{const a=.9;res({tab:2,fo:S(t,a,.32,.8),pf:press(t,a-.13)});tp(340,275,t,a-.050);break}
case 'search-open-post':{const a=.8,k=S(t,a,.45,1);push(k,()=>res({st:{bgk:press(t,a-.13)}}),()=>det({}));tp(200,210,t,a-.050);break}
default:{const n=+opt('to','2'),a=.9;res({tab:n*S(t,a,.45,1)});tp(393/5*(n+.5),130,t,a-.050);}}},{parts:[.8,1.900],act:'jn_search-tabs',opts:[seg('jn_search-tabs','보여 줄 것',[['','검색 결과 탭 (인기·최신·사용자·미디어)'],['search-follow','검색 결과에서 팔로우'],['search-open-post','검색 결과에서 게시물 열기']]),
 on('-',seg('to','갈 탭',[['1','최신'],['','사용자'],['3','미디어']])),
 NVO],by:{
'search-follow':{dur:2.600,parts:[.8,1.700],sp:'사용자 결과, 팔로우 단추|팔로우를 누르면 단추가 테두리만 있는 팔로잉으로 바뀜|팔로우|팔로잉'},
'search-open-post':{dur:2.600,parts:[.7,1.800],sp:'결과 게시물, 상세 화면|게시물을 누르면 상세 화면이 옆에서 들어옴|검색 결과|게시물 상세'}}});
})();

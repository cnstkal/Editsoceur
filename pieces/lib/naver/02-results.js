/* 02 통합 검색 결과 */
(function(){
const {O,lerp,E,S,IO,T,G,clip,rr,cir,line,grad,shade,txt,tw,wrap,touch}=K,{c01,opt,lb,lp,lt,lu,seg,on,push,ty,IOe,tl,tm,para,kb,cut,roll,F,ask}=IG,{plate}=PH,{W,GN,PU,RD,BL,dk,bgc,gy,ik,sb,LN,fil,card,bg,V,hit,pr,seq,AP,nl,nlg,q,ib,aic,aib,lens,clp,nav,nx,hbar,cur,sbox,btn,sw,chk,tabs,chips,rows,sheet,tst,toast,head,spin,skel,pic,un,ui,av,won,PD,pc,app,DIR}=NV,{FD,Q,RT,res,cont,rel,vw,srch}=NV;
/* 검색 결과: 한 모션. 고른 동작(jn_res-in)에 따라 이어 그림 */
V(2,'res-in','검색 결과',2.800,'검색창, 탭, AI 브리핑, 플레이스, 블로그|검색창과 탭이 먼저 보이고 묶음이 위에서부터 차례로 떠오름|빈 화면|검색 결과',3,t=>{switch(opt('jn_res-in')){
case 'res-tab':{const n=+(opt('n')||1),k=S(t,.7,.4,1),at=n-1+c01(k);res({tb:at>n-.001?n:at,ap:n===1&&k<=0?null:null});const x=n<4?[0,80,160,235][n]:210;hit(x,144,t,.62);break}
case 'res-cards':{res({tb:+(opt('n')||1),ap:seq(t,.25,.12)});break}
case 'res-scroll':{const x=opt('dir')==='x',p=IOe(t,.5,1.100);res({sc:K.roll(t,x?700*(1-p):520*p,260,900)});touch(210,x?420+240*E(t,.5,.6):680-260*E(t,.5,.6),IO(t,.4,1.100,.12));break}
case 'res-refresh':{const p=54*(IOe(t,.4,.6)-S(t,1.800,.4,1));res({pull:Math.max(0,p),pt:t,ap:t>1.850?seq(t,1.850,.08):null});touch(200,330+150*E(t,.4,.6),IO(t,.3,1.100,.12));break}
default:{res({ap:seq(t,.25,.12)});}}},{parts:[1.300,2.400],act:'jn_res-in',opts:[seg('jn_res-in','보여 줄 것',[['','결과 화면 등장'],['res-tab','탭 넘기기'],['res-cards','종류별 결과 카드 등장'],['res-scroll','결과 위아래 스크롤'],['res-refresh','당겨서 새로고침']]),
 on('res-tab',seg('n','고를 탭',RT.slice(1).map((s,i)=>[i?String(i+1):'',s]))),
 on('res-cards',seg('n','종류',RT.slice(1).map((s,i)=>[i?String(i+1):'',s]))),
 on('res-scroll',DIR('내리기','올리기'))],by:{
'res-tab':{dur:2.400,parts:null,sp:'탭 줄, 밑줄, 결과 목록|탭을 누르면 밑줄이 움직이고 목록이 옆으로 넘어감|앞 탭|고른 탭'},
'res-cards':{dur:2.600,parts:[1.200,2.200],sp:'고른 종류의 결과 목록|카드가 위에서부터 차례로 떠오름|빈 목록|결과 목록'},
'res-scroll':{dur:3.200,parts:null,sp:'결과 목록|위로 밀면 플레이스·블로그·이미지·뉴스·동영상이 이어서 보임|위쪽|아래쪽 결과'},
'res-refresh':{dur:3,parts:null,sp:'새로고침 표시, 결과 목록|아래로 당기면 초록 고리가 돌고 목록이 새로 나타남|검색 결과|새 결과'}}});
/* 공유 판. 여러 곳에서 같이 씀 */
const SH=[['블로그','#03c75a','b'],['카페','#03c75a','cafe'],['Keep','#2f7cf6','save'],['메시지','#34c759','cmt'],['메일','#3a86ff','mail'],['링크 복사','','link'],['더보기','','more']];
const share=NV.share=(k,ti,o)=>{o=o||{};sheet(k,300,y=>{lu(()=>rr(20,y+64,353,64,12,fil()));pic(o.i==null?7:o.i,30,y+72,48,48,8);tl(ti,90,y+92,15,600,null,'left',270);tl(o.sub||'naver.example/s/12ab',90,y+112,13,400,sb());SH.slice(0,5).concat(SH.slice(5)).forEach((e,i)=>{const x=48+(i%5)*74,Y=y+(i<5?168:248);if(i>4)return;AP(o.ap,i,()=>G({s:1-.08*(o.p&&o.p[0]===i?o.p[1]:0),x,y:Y},()=>{lu(()=>{cir(x,Y,25,e[1]||fil());e[2]==='b'?FID.mid('b',x,Y+9,26,900,W):e[2]==='cafe'?FID.mid('c',x,Y+8,27,900,W):q(e[2],x,Y,23,e[1]?W:null)});tm(e[0],x,Y+44,12.500,500)}),12)});btn(20,y+232,353,48,'링크 복사',{ic:'link',r:12,p:o.lp})},{ti:'공유하기'})};
/* 결과에서 하기: 한 모션. 고른 동작(jn_res-more)에 따라 이어 그림 */
V(2,'res-more','결과에서 하기',2.800,'블로그 묶음, 더보기 단추|더보기를 누르면 묶음이 아래로 늘어나고, 접기를 누르면 줄어듦|두 개|네 개',2,t=>{switch(opt('jn_res-more')){
case 'res-related':{const a=1.700,k=E(t,a+.12,.3);if(k<1)res({sc:1200,rel:{ap:seq(t,.3,.08),p:[1,pr(t,a)]}});if(k>0)G({a:k},()=>res({q:'동백 군락지',ap:seq(t,a+.15)}));hit(288,404,t,a);break}
case 'res-filter':{const k=S(t,.4,.42,1)*(1-E(t,2.600,.28)),d=E(t,1.400,.2),e=E(t,1.950,.2),ls=[['정렬',['관련도순','최신순'],d],['기간',['전체','1일','1주','1개월','1년'],e*3],['영상 길이',['전체','짧은 영상','긴 영상'],0]];res({tb:1,ap:t>2.650?seq(t,2.700,.08):null});sheet(k,402,y=>{ls.forEach((g,i)=>{const Y=y+70+i*88;tl(g[0],20,Y+10,14,600,sb());chips(Y+22,g[1],g[2],{c:GN})});btn(20,y+338,110,50,'초기화',{r:12});btn(140,y+338,233,50,'적용하기',{g:1,r:12,p:pr(t,2.550)})},{ti:'검색 옵션'});hit(150,560,t,1.350);hit(240,648,t,1.900);hit(255,813,t,2.550);break}
case 'res-web':{const x=opt('dir')==='x',k=x?1-S(t,.7,.45,1):S(t,.6,.45,1);push(k,()=>res({}),()=>{const ap=x?null:seq(t,1.300,.1);bg();head('blog.example',{ic:['more','share'],pb:x?pr(t,.7):0});const l=x?1:E(t,.900,1);if(l<1)lu(()=>rr(0,108,393*l,3,1.500,GN));AP(ap,0,()=>pic(7,0,110,393,230,0));AP(ap,1,()=>{para('',T('제주도 겨울 여행 2박 3일, 동백부터 오름까지'),20,380,353,24,32,{n:2});av(6,34,452,14);tl(un(6)+' · 2일 전',56,457,14.500,500,sb())});AP(ap,2,()=>para('',T('비행기 시간에 맞춰 동쪽부터 돌았어요. 바람이 세니 모자는 꼭 챙기세요. 첫날은 바닷가를 걷고 동백길에 들렀습니다. 해가 일찍 져서 오후 네 시면 숙소로 돌아오는 게 좋아요.'),20,506,353,17,29));AP(ap,3,()=>pic(6,20,650,353,190,12))});if(x)hit(26,82,t,.7);else hit(150,630,t,.6);break}
case 'res-share':{const k=S(t,.4,.42,1)*(1-E(t,1.950,.28));res({});share(k,Q()+' 검색 결과',{ap:seq(t,.5,.05),lp:pr(t,1.850)});hit(196,808,t,1.850);break}
default:{const x=opt('dir')==='x',a=.9,k=c01(S(t,a+.05,.5,1));res({sc:x?510:330,ex:x?1-k:k,mp:pr(t,a)});hit(196,x?162+400+54+608+30-510:162+400+54+304+30-330,t,a);}}},{act:'jn_res-more',opts:[seg('jn_res-more','보여 줄 것',[['','더보기·접기'],['res-related','함께 많이 찾는 검색어'],['res-filter','검색 옵션·정렬'],['res-web','웹 페이지 열기·돌아오기'],['res-share','결과 공유']]),
 on('-',DIR('펼치기','접기')),
 on('res-web',DIR('열기','돌아가기'))],by:{
'res-related':{dur:3,parts:[1,2.500],sp:'연관 검색어 칸|검색어가 차례로 나타나고 하나를 누르면 그 검색어로 다시 검색됨|연관 검색어|새 검색 결과'},
'res-filter':{dur:3.600,parts:[.9,2.500],sp:'옵션 판, 정렬, 기간|아래에서 옵션 판이 올라오고 고른 뒤 적용하면 목록이 새로 나타남|검색 결과|옵션이 적용된 결과'},
'res-web':{dur:3,parts:null,sp:'결과 목록, 앱 안 웹 화면, 진행 막대|결과를 누르면 웹 화면이 밀려 들어오고 초록 진행 막대가 차오름|검색 결과|웹 화면'},
'res-share':{dur:3.200,parts:[1,2.900],sp:'공유 판, 보낼 곳|아래에서 공유 판이 올라오고 링크 복사를 누름|검색 결과|링크 복사'}}});
})();

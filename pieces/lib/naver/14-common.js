/* 14 공통 모션 */
(function(){
const {O,lerp,E,S,IO,T,G,clip,rr,cir,line,grad,shade,txt,tw,wrap,touch}=K,{c01,opt,lb,lp,lt,lu,seg,on,push,ty,IOe,tl,tm,para,kb,cut,roll,F,ask}=IG,{plate}=PH,{W,GN,PU,RD,BL,dk,bgc,gy,ik,sb,LN,fil,card,bg,V,hit,pr,seq,AP,nl,nlg,q,ib,aic,aib,lens,clp,nav,nx,hbar,cur,sbox,btn,sw,chk,tabs,chips,rows,sheet,tst,toast,head,spin,skel,pic,un,ui,av,won,PD,pc,app,DIR}=NV,{home,res,fcard,share}=NV;
/* 화면·버튼 움직임: 한 모션. 고른 동작(jn_screen-push)에 따라 이어 그림 */
V(14,'screen-push','화면·버튼 움직임',2.400,'앞 화면, 뒤 화면|오른쪽에서 밀려 들어오거나 아래에서 올라오거나 서서히 바뀜|앞 화면|다음 화면',2,t=>{switch(opt('jn_screen-push')){
case 'tab-switch':{const n={'':2,s:0,c:3}[opt('n')],a=.7,k=E(t,a+.050,.25),at=lerp(1,n,c01(S(t,a,.35,.9)));if(k<1)home({nonav:1});if(k>0)G({a:K.ts(k)},()=>n===2?NV.today({nonav:1}):n===0?NV.shome({t,ndy:140}):NV.view({u:t,nav:0}));if(n!==0||k<.6)G({a:n===0?1-k:1},()=>nav(at,{p:{[n]:pr(t,a)}}));else G({a:c01((k-.6)*2.500)},()=>nav(0,{m:'s'}));IG.bar(n===3&&k>.5?W:ik());hit(nx(n),803,t,a);break}
case 'button-touch':{const m=opt('m2');bg();const a=.7,k=E(t,a,.2);if(m==='h'){lu(()=>{const v=t<a?0:S(t,a,.42,.45);if(v<1)q('heart',196,426,90);if(v>0)G({s:Math.max(.01,v),x:196,y:426},()=>q('heart',196,426,90,RD,{f:RD}))});hit(196,426,t,a)}else if(m==='s'){G({s:2.400,x:196,y:426},()=>sw(196,426,S(t,a,.3,1)));hit(196,426,t,a)}else{G({s:1.500,x:196,y:426},()=>btn(116,402,160,48,k>.5?'구독중':'구독',{g:k<=.5,r:12,z:17,p:pr(t,a)}));hit(196,426,t,a)}break}
case 'sheet':{home({});if(opt('m3')==='p')ask(t,{ti:'네이버앱을 새로 고칠까요?',bd:'더 빨라진 새 버전이 나왔습니다.',bs:[['나중에',''],['업데이트','b']]},.4,2,1);else share(S(t,.4,.42,1)*(1-E(t,2.200,.3)),'나만의 책상 꾸미기',{i:0,ap:seq(t,.55,.05)});break}
default:{const m=opt('m'),k=c01(S(t,.7,.45,1)),A=()=>home({}),B=()=>res({});if(m==='u'){A();if(k>0){IG.dim(k*.6);G({dy:(1-k)*860},()=>clip(0,0,393,900,0,B))}}else if(m==='f'){A();if(k>0)G({a:k},B)}else push(k,A,B);}}},{act:'jn_screen-push',opts:[seg('jn_screen-push','보여 줄 것',[['','화면 전환'],['tab-switch','아래 탭 바꾸기'],['button-touch','버튼 누르기'],['sheet','아래 판·가운데 창']]),
 on('-',seg('m','방식',[['','옆으로'],['u','아래에서'],['f','서서히']])),
 on('tab-switch',seg('n','고를 탭',[['','투데이'],['s','쇼핑'],['c','클립']])),
 on('button-touch',seg('m2','종류',[['','구독 단추'],['h','하트'],['s','스위치']])),
 on('sheet',seg('m3','모양',[['','아래 판'],['p','가운데 창']]))],by:{
'tab-switch':{dur:2.600,parts:null,sp:'아래 탭, 네 화면|탭을 누르면 회색 칸이 미끄러지듯 옮겨 가고 화면이 바뀜|홈|고른 탭'},
'button-touch':{dur:2,parts:null,sp:'단추|누르면 살짝 작아졌다가 돌아오고 색이 바뀜|누르기 전|누른 뒤'},
'sheet':{dur:2.800,parts:[1,2],sp:'올라오는 판이나 가운데 창|열리고 잠깐 머문 뒤 닫힘|화면|닫힌 화면'}}});
/* 비었거나 안 될 때 */
const empty=(t,ic,a,b,c)=>{const ap=seq(t,.25,.1);AP(ap,0,()=>lu(()=>{cir(196,330,48,fil());q(ic,196,330,46,sb(),{w:1.500})}));AP(ap,1,()=>tm(a,196,420,20,700));AP(ap,2,()=>{tm(b,196,448,15,400,sb());if(c)btn(126,478,141,46,c,{r:23,p:t>1.700?pr(t,1.900):0})})};
/* 불러오기·빈 화면: 한 모션. 고른 동작(jn_loading)에 따라 이어 그림 */
V(14,'loading','불러오기·빈 화면',2.600,'도는 고리나 회색 칸|고리가 돌거나 회색 칸 위로 빛이 지나감|불러오기|불러오는 중',3,t=>{switch(opt('jn_loading')){
case 'content-load':{bg(gy());NV.hbar({y:84,h:46});for(let i=0;i<4;i++){const x=i%2?200:10,y=130+Math.floor(i/2)*262,k=E(t,1.200+i*.12,.3);if(k<1)G({a:1-k},()=>{skel(x,y,183,183,12,t);skel(x+3,y+196,160,14,6,t);skel(x+3,y+218,110,14,6,t)});if(k>0)G({a:k},()=>fcard(i,x,y))}nav(1,{k:1});break}
case 'pull-refresh':{const p=Math.max(0,54*(IOe(t,.4,.6)-S(t,1.800,.4,1)));res({pull:p,pt:t,tb:4,ap:t>1.850?seq(t,1.850,.08):null});touch(200,330+150*E(t,.4,.6),IO(t,.3,1.100,.12));break}
case 'empty':{const m=opt('m2');bg();if(m==='w'){head('');empty(t,'wifi','인터넷에 연결되지 않았어요','연결 상태를 확인하고 다시 시도해 주세요.','다시 시도');hit(196,501,t,1.900)}else if(m==='i'){bg(gy());NV.hbar({y:84,h:46});for(let i=0;i<4;i++){const x=i%2?200:10,y=130+Math.floor(i/2)*262;if(i!==1)fcard(i,x,y);else{const k=E(t,1.800,.35);G({a:1-k},()=>{lb(()=>rr(x,y,183,183,12,dk()?'#1d1f23':'#dfe4ec'));lu(()=>{q('img',x+91,y+72,38,sb(),{w:1.500});q('reload',x+91,y+136,20,sb())});tm('사진을 불러오지 못했어요',x+91,y+110,12.500,500,sb())});if(k>0)G({a:k},()=>fcard(i,x,y));hit(x+91,y+136,t,1.500)}}nav(1,{k:1})}else{NV.sbox({s:'눈꽃사과호수길',res:1});NV.tabs(114,NV.RT,0,{lc:GN});empty(t,'find','검색 결과가 없어요','단어의 철자가 정확한지 확인해 주세요.')}break}
case 'infinite':{const s=700+150*IOe(t,.4,.8)+240*IOe(t,2,.9),k=t>1.700;home({sc:s,n:k?12:6,tp:0,nk:1,ap:i=>i<9.100?1:k?S(t,1.700+(i-9)*.05,.4,1):0});if(!k)G({a:IO(t,1,1.700,.15)},()=>spin(196,740,14,t));touch(220,650-200*E(t,.4,.5),IO(t,.3,.95,.1));touch(220,650-220*E(t,2,.5),IO(t,1.900,2.600,.1));break}
case 'keep-state':{const k=S(t,.7,.45,1)*(1-S(t,2.400,.45,1));push(c01(k),()=>home({sc:640,tp:0,nk:1,cp:[2,pr(t,.6)]}),()=>NV.post(NV.FD()[2],{pb:pr(t,2.300)}));hit(100,300,t,.6);hit(26,82,t,2.300);break}
default:{const m=opt('m');if(m==='r'){bg();spin(196,410,22,t);return}if(m==='n'){bg();lu(()=>{const s=1+.08*Math.sin(t*5);G({s,x:196,y:410},()=>nl(196,410,56,GN));cir(196,410,50,null,fil(),4);const g=K.c();g.strokeStyle=GN;g.lineWidth=4;g.lineCap='round';g.beginPath();g.arc(196,410,50,t*5,t*5+1.800);g.stroke()});return}bg(gy());NV.hbar({y:84,h:46});for(let i=0;i<4;i++){const x=i%2?200:10,y=130+Math.floor(i/2)*262;skel(x,y,183,183,12,t);skel(x+3,y+196,160,14,6,t);skel(x+3,y+218,110,14,6,t)}nav(1,{k:1});}}},{act:'jn_loading',opts:[seg('jn_loading','보여 줄 것',[['','불러오는 중'],['content-load','콘텐츠 다 불러옴'],['pull-refresh','당겨서 새로고침'],['empty','빈 화면·오류'],['infinite','끝없이 이어지는 목록'],['keep-state','돌아왔을 때 자리 그대로']]),
 on('-',seg('m','모양',[['','회색 칸'],['r','초록 고리'],['n','로고 고리']])),
 on('empty',seg('m2','종류',[['','검색 결과 없음'],['w','인터넷 끊김'],['i','사진 불러오기 실패']]))],by:{
'content-load':{dur:2.800,parts:null,sp:'회색 칸, 추천 카드|회색 칸에 빛이 지나가다가 사진과 글로 바뀜|회색 칸|추천 카드'},
'pull-refresh':{dur:2.800,parts:null,sp:'초록 고리, 화면|아래로 당기면 고리가 돌고 놓으면 제자리로 돌아감|화면|새 화면'},
'empty':{dur:2.800,parts:[1,2.400],sp:'그림, 안내 글, 단추|가운데에 그림과 안내가 차례로 나타남|빈 화면|안내 화면'},
'infinite':{dur:3.400,parts:null,sp:'추천 카드, 아래쪽 고리|바닥에 닿으면 고리가 돌고 새 카드가 이어 붙음|마지막 카드|이어진 카드'},
'keep-state':{dur:3.800,parts:null,sp:'피드, 글 화면, 같은 자리의 피드|스크롤한 자리에서 글을 열었다가 돌아오면 같은 자리와 상태가 남아 있음|피드|같은 자리의 피드'}}});
})();

/* 06 알림 탭 */
(function(){
const {O,clamp,lerp,E,S,IO,L,T,G,clip,rr,cir,line,grad,shade,txt,tw,wrap,press,touch}=K,{mid}=FID,A=XA,I=IG,{Z,KT,c01,opt,lb,lp,lt,lu,seg,on,F,DIR,push,ty,tp,IOe,cut,roll,movie}=I,{plate}=PH,{V,q,ib,logo,vb,tl,tm,US,nm,id,vf,av,who,lines,rich,N,pics,vidb,quote,poll,ph,AX,heart,burst,acts,post,PS,LG,NVO,glass,tx,ty0,FB,fab,nav,navbg,badge,FT,ftx,tabs,head,feed,top,btn,fbtn,urow,sw,rad,rows,sheet,toast,spin,dim,appi,bg,bgc,ik,sb,LN,fil,card,dk,BL,PK,GN,RD,PU,W,DX,main,RS,rbar,det,comp,TR,NW,XT,sbox,trend,expl,RT,res,NTS,nh,nrow,nx,noti,CLS,crow,cY,chats,bub,mh,mbox,gifp,TK,GK,chat,PG,prof,DWR,DW,drawer,dY,spb,SPT,PPL,spcard,space,dock,ST,sett,sY,sub}=A;
const seq=(t,a,d)=>i=>K.en(S,t,a,i*(d||.06),.42,1);
const NV=(p,o)=>({parts:p,opts:(o||[]).concat([NVO])}),old=()=>NTS().map(e=>Object.assign(e,{nw:0}));
const NEW=k=>({f:{k:'f',us:[8],s:nx(8)+L('이 나를 팔로우합니다',' followed you')},l:{k:'l',us:[4],s:nx(4)+L('이 내 게시물을 마음에 들어 합니다',' liked your post'),p:L('오늘 아침 하늘이 정말 예뻤다','The sky this morning was beautiful')},t:{k:'t',us:[6],s:nx(6)+L('이 내 게시물을 재게시했습니다',' reposted your post'),p:L('오늘 아침 하늘이 정말 예뻤다','The sky this morning was beautiful')},r:{k:'r',u:1,d:L('방금','now'),to:0,t:L('나도 거기 가 보고 싶어!','I want to go there too!'),n:['','','',T('2')]},m:{k:'m',u:5,d:L('방금','now'),t:L('@haru_daily 님, 주문하신 책이 도착했어요','@haru_daily your book has arrived'),n:['','','',T('4')]},q:{k:'q',u:8,d:L('방금','now'),t:L('이 문장 너무 좋다','I love this line'),q:{u:0,d:L('5시간','5h'),s:L('천천히 걸으면 보이는 게 많아진다.','Walk slower and you see more.')},n:['','','',T('6')]}})[k];
/* 새 알림·반응: 한 모션. 고른 동작(jn_noti-new)에 따라 이어 그림 */
V(6,'x-noti-new','새 알림·반응',2.800,'새 알림 줄, 아래 탭 숫자|맨 위에 파란 바탕의 새 알림이 밀려 들어오고 아이콘이 톡 튀어나옴|알림 목록|새 알림이 붙은 목록',2,t=>{switch(opt('jn_noti-new')){
case 'noti-group':{const n=1+[.8,1.300,1.800,2.200].filter(a=>t>a).length,U=[4,1,8,7,2],c=[0,1,3,6,12][n-1],o=old();const e={k:'l',us:U.slice(0,n),s:nx(4,c)+L('이 내 게시물을 마음에 들어 합니다',' liked your post'),p:L('오늘 아침 하늘이 정말 예뻤다','The sky this morning was beautiful'),nw:1};noti({ls:[e].concat(o.slice(1)),r:{0:{ua:i=>i?S(t,[.8,1.300,1.800,2.200][i-1],.4,.6):1,ik:1+.18*[.8,1.300,1.800,2.200].reduce((a,v)=>Math.max(a,t>v?Math.sin(c01((t-v)/.35)*Math.PI):0),0)}}});break}
case 'noti-open-post':{const a=.8,k=S(t,a,.45,1),p={u:0,d:L('5시간','5h'),s:L('오늘 아침 하늘이 정말 예뻤다','The sky this morning was beautiful'),im:[2],n:[3,6,48,2100],bn:4};push(k,()=>noti({r:{0:{bgk:press(t,a-.13),nw:1-E(t,a,.2)}}}),()=>det({p,rs:RS().slice(2)}));tp(200,215,t,a-.050);break}
case 'noti-follow-back':{const a=.7,b=1.900,k=S(t,a,.45,1),y1=148+nh(NTS()[0]);push(k,()=>noti({r:{1:{bgk:press(t,a-.13)}}}),()=>{bg();top(L('새 팔로워','New followers'),{});[2,6,7].forEach((u,i)=>urow(u,116+i*92,{bio:[L('필름 카메라로 하루를 찍어요','A day on film'),L('매일 만 보 걷기','10,000 steps a day'),L('아침 달리기','Morning runs')][i],f:i===0?S(t,b,.32,.8):0,p:i===0?press(t,b-.13):0,a0:L('맞팔로우','Follow back')}))});tp(200,y1+35,t,a-.050);tp(330,149,t,b-.050);break}
case 'noti-suggest':{bg();top(L('팔로우 추천','Who to follow'),{});[4,9,6,5,8,3].forEach((u,i)=>{const k=c01(S(t,.15+i*.07,.42,1)),A1=[1.200,1.800];G({a:k,dy:(1-k)*18},()=>urow(u,116+i*92,{bio:[L('사진과 커피','Photos and coffee'),L('밤하늘을 관찰합니다','Watching the night sky'),L('매일 만 보 걷기','10,000 steps a day'),L('동네에서 책을 팝니다','We sell books in town'),L('그림 그려요','I draw'),L('오늘의 날씨를 알려 드려요','Weather for today')][i],f:i<2?S(t,A1[i],.32,.8):0,p:i<2?press(t,A1[i]-.13):0}))});tp(340,149,t,1.150);tp(340,241,t,1.750);break}
default:{const e=Object.assign(NEW(opt('kind','l')),{nw:1}),k=S(t,.6,.5,1);noti({ls:old(),new:[e,k,{ik:S(t,.85,.4,.5),nw:1-E(t,2,.6)*.0}],b:{3:T('1')},bk:S(t,.9,.35,.6)});}}},{parts:[1.200,2.300],act:'jn_noti-new',opts:[seg('jn_noti-new','보여 줄 것',[['','새 알림 도착 (종류별)'],['noti-group','알림이 묶여 쌓임'],['noti-open-post','알림 눌러 게시물로 이동'],['noti-follow-back','팔로워 알림 → 맞팔로우'],['noti-suggest','추천 계정 팔로우']]),
 on('-',seg('kind','종류',[['','좋아요'],['t','재게시'],['f','팔로우'],['r','답글'],['m','멘션'],['q','인용']])),
 on('- noti-group noti-open-post noti-follow-back',NVO)],by:{
'noti-group':{dur:3.400,parts:[.7,2.900],sp:'하나로 묶인 좋아요 알림, 프로필 사진 줄|좋아요가 이어지면 프로필 사진이 옆으로 늘어나고 인원 수가 올라감|한 명의 알림|여러 명이 묶인 알림'},
'noti-open-post':{dur:2.800,parts:[.7,1.900],sp:'알림 줄, 게시물 상세|알림을 누르면 바탕이 하얗게 바뀌고(읽음) 해당 게시물 화면으로 넘어감|알림 목록|게시물 상세'},
'noti-follow-back':{dur:3.200,parts:[1.200,2.500],sp:'팔로우 알림, 팔로워 목록|알림을 누르면 새 팔로워 목록이 열리고 맞팔로우를 누르면 팔로잉으로 바뀜|알림 목록|팔로잉'},
'noti-suggest':{dur:2.800,parts:[1,2.400],sp:'추천 계정 줄, 팔로우 단추|추천 계정이 나타나고 팔로우를 차례로 누르면 팔로잉으로 바뀜|추천 목록|팔로우한 목록'}}});
/* 알림 탭: 한 모션. 고른 동작(jn_noti-open)에 따라 이어 그림 */
V(6,'x-noti-open','알림 탭',2.600,'알림 탭, 새 알림(파란 바탕), 지난 알림|알림이 위에서부터 차례로 나타나고 아래 탭의 숫자가 사라짐|빈 화면|알림 목록',2,t=>{switch(opt('jn_noti-open')){
case 'noti-tabs':{const n=+opt('to','2'),a=.9;noti({tab:n*S(t,a,.45,1)});tp(393/3*(n+.5),130,t,a-.050);break}
case 'noti-scroll':{noti({sc:K.roll(t,200*IOe(t,.5,1.300),180,230,0,{y:560})});touch(200,640-280*E(t,.5,.55),IO(t,.4,1.100,.12));break}
case 'noti-read':{const a=.7,k=E(t,a,.16);if(k<1)feed({nav:0});if(k>0)G({a:K.ts(k)},()=>noti({nav:0,nw:1-E(t,1.700,.5)}));navbg();nav(k>.5?3:0,{b:{3:T('5')},bk:1-S(t,a+.1,.25,1),p:{3:press(t,a-.13)},fk:1});tp(tx(3),ty0(),t,a-.050);break}
default:{noti({ap:i=>K.en(S,t,.2,i*.1,.42,1),b:t<.9?{3:T('3')}:{},bk:1-E(t,.7,.2)});}}},{parts:[1.300,2.200],act:'jn_noti-open',opts:[seg('jn_noti-open','보여 줄 것',[['','알림 탭 등장'],['noti-tabs','전체·인증됨·멘션 탭'],['noti-scroll','알림 목록 스크롤'],['noti-read','읽음 처리·탭 숫자 사라짐']]),
 on('noti-tabs',seg('to','갈 탭',[['1','인증됨'],['','멘션']])),
 NVO],by:{
'noti-tabs':{dur:2.800,parts:[.8,1.900],sp:'알림 탭 세 개, 밑줄, 목록|탭을 누르면 밑줄이 옮겨 가고 그 종류의 알림만 보임|전체|고른 탭'},
'noti-scroll':{dur:3.200,parts:null,sp:'알림 목록|위로 밀면 지난 알림이 이어서 보임|새 알림|지난 알림'},
'noti-read':{dur:2.600,parts:[.6,2.300],sp:'아래 탭 숫자, 새 알림 바탕|알림 탭을 누르면 숫자가 사라지고 잠시 뒤 새 알림의 파란 바탕이 걷힘|숫자가 있는 홈|읽은 알림 목록'}}});
})();

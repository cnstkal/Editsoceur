/* 13 교체용 부품 (투명 배경) */
(function(){
const {O,clamp,lerp,E,S,IO,L,T,G,clip,rr,cir,line,grad,shade,txt,tw,wrap,press,touch}=K,{mid}=FID,A=XA,I=IG,{Z,KT,c01,opt,lb,lp,lt,lu,seg,on,F,DIR,push,ty,tp,IOe,cut,roll,movie}=I,{plate}=PH,{V,q,ib,logo,vb,tl,tm,US,nm,id,vf,av,who,lines,rich,N,pics,vidb,quote,poll,ph,AX,heart,burst,acts,post,PS,LG,NVO,glass,tx,ty0,FB,fab,nav,navbg,badge,FT,ftx,tabs,head,feed,top,btn,fbtn,urow,sw,rad,rows,sheet,toast,spin,dim,appi,bg,bgc,ik,sb,LN,fil,card,dk,BL,PK,GN,RD,PU,W,DX,main,RS,rbar,det,comp,TR,NW,XT,sbox,trend,expl,RT,res,NTS,nh,nrow,nx,noti,CLS,crow,cY,chats,bub,mh,mbox,gifp,TK,GK,chat,PG,prof,DWR,DW,drawer,dY,spb,SPT,PPL,spcard,space,dock,ST,sett,sY,sub}=A;
const seq=(t,a,d)=>i=>K.en(S,t,a,i*(d||.06),.42,1);
const P=(id,n,box,d,sp,fn,o)=>F(13,id,n,box,d,sp,3,(t,w,h)=>fn(t,w,h),Object.assign({ly:0},o)),io=(t,d)=>S(t,.15,.5,.9)-S(t,d-.45,.35,1),OP=['tx',{}],cp=(w,h,fn,r)=>{lb(()=>shade(16,4,'rgba(0,0,0,.14)',()=>rr(10,10,w,h,r==null?20:r,bgc())));clip(10,10,w,h,r==null?20:r,fn)};
const PO1=()=>seg('kind','게시물',[['','글만'],['i','사진'],['v','동영상'],['q','인용'],['l','링크'],['p','투표']]),pk=()=>{const k=opt('kind'),a=PS();return k==='i'?a[0]:k==='v'?a[4]:k==='q'?a[2]:k==='l'?a[3]:k==='p'?A.mkp('v'):Object.assign(a[2],{q:null})};
/* 알림·채팅 부품: 한 모션. 고른 동작(jn_asset-notification)에 따라 이어 그림 */
P('x-asset-notification','알림·채팅 부품',[393,100],3,'알림 배너|위에서 내려와 머물다 올라감|없음|없음',t=>{switch(opt('jn_asset-notification')){
case 'asset-bubble':{const me=opt('me')!=='y',k=S(t,.2,.42,.7)-S(t,2.050,.25,1),m={me,s:me?L('좋아! 7시에 봐','Great! See you at 7'):L('오늘 저녁에 시간 있어?','Free tonight?')};G({dx:me?-114:80},()=>bub(m,55-mh(m)/2,k));break}
case 'asset-typing':{lu(()=>{rr(20,16,80,48,24,fil());[0,1,2].forEach(i=>cir(42+i*18,40-5*Math.max(0,Math.sin(t*7.850-i*.9)),5.500,sb()))});break}
case 'asset-newposts':{const k=S(t,.2,.5,.75)-S(t,2.100,.35,1),s=L('새 게시물 보기','See new posts'),w=tw(s,14.500,600)+74;G({dy:-80*(1-k),a:c01(k*2),s:1.250,x:150,y:45},()=>{lu(()=>{shade(12,3,'rgba(0,0,0,.2)',()=>rr(150-w/2,26,w,38,19,BL));[4,1,6].forEach((u,i)=>cir(150-w/2+22+i*13,45,12.500,BL))});[4,1,6].forEach((u,i)=>av(u,150-w/2+22+i*13,45,11));tl(s,150-w/2+62,50.500,14.500,600,W)});break}
case 'asset-tabbar':{G({dy:-734},()=>nav(Math.min(4,Math.floor(c01((t-.4)/2.400)*5)),{b:{3:T('3')}}));break}
case 'asset-logo':{const k=S(t,.2,.5,.62)-S(t,2,.3,1);if(k>0)G({s:Math.max(.01,k),a:c01(k*2),x:100,y:100},()=>opt('k')==='l'?logo(100,100,130):appi(100,100,150));break}
case 'asset-space':{const k=io(t,3.200);G({a:c01(k),s:lerp(.9,1,c01(k)),x:196,y:105},()=>spcard(16,19,361,{t}));break}
default:{const k=S(t,.2,.5,.86)-S(t,2.500,.38,1);G({dy:-110*(1-k),a:c01(k*2)},()=>A.pcard(13,A.NT(opt('nt','d')),{op:1}));}}},{parts:[.8,2.400],act:'jn_asset-notification',opts:[seg('jn_asset-notification','보여 줄 것',[['','알림 배너'],['asset-bubble','채팅 말풍선'],['asset-typing','입력 중 점'],['asset-newposts','새 게시물 알약'],['asset-tabbar','아래 탭 막대'],['asset-logo','X 앱 아이콘·로고'],['asset-space','스페이스 카드']]),
 on('-',seg('nt','알림',[['','새 메시지'],['f','새 팔로워'],['l','좋아요'],['r','답글'],['m','멘션']])),
 on('asset-bubble',seg('me','말풍선',[['','내 것'],['y','상대 것']])),
 on('asset-logo',seg('k','종류',[['','앱 아이콘'],['l','로고만']])),
 on('asset-tabbar',NVO)],by:{
'asset-bubble':{dur:2.400,box:[330,110],parts:[.6,2],sp:'말풍선|말풍선이 톡 떠오름|없음|말풍선'},
'asset-typing':{dur:2.400,box:[120,80],parts:null,sp:'점 세 개|점이 차례로 튀어 오름|점 세 개|점 세 개'},
'asset-newposts':{dur:2.600,box:[300,90],parts:[.7,2.050],sp:'파란 알약|위에서 내려와 톡 멈춤|없음|없음'},
'asset-tabbar':{dur:3.200,box:[393,110],parts:null,sp:'아래 탭 다섯 개, 글쓰기 단추|고른 탭이 차례로 옮겨 감|홈|채팅'},
'asset-logo':{dur:2.400,box:[200,200],parts:[.7,1.950],sp:'앱 아이콘(또는 로고)|작게 시작해 톡 커지며 나타남|없음|아이콘'},
'asset-space':{dur:3.200,box:[393,210],parts:[.7,2.700],sp:'보라색 스페이스 카드|카드가 떠오르고 막대가 소리처럼 움직임|없음|없음'}}});
/* 게시물 부품: 한 모션. 고른 동작(jn_asset-post)에 따라 이어 그림 */
P('x-asset-post','게시물 부품',[413,440],3.200,'게시물 한 개|카드가 아래에서 떠오름|없음|게시물 카드',t=>{switch(opt('jn_asset-post')){
case 'asset-heart':{heart(90,90,86,t<.62?0:S(t,.62,.42,.5));burst(t,.5,90,90,84);break}
case 'asset-counter':{const k=opt('k')||'l',v=Math.round(lerp(1,{l:128400,t:31200,v:4820000}[k],Math.pow(E(t,.2,2.600),2)));lu(()=>q({l:'ht',t:'rt',v:'vw'}[k],52,55,46,{l:PK,t:GN,v:BL}[k],{f:k==='l'?PK:null}));tl(I.cnt(v),92,69,42,800);break}
case 'asset-follow':{const k=S(t,.9,.32,.8);G({s:1.600,x:120,y:50},()=>fbtn(120+38,33.500,k,{p:press(t,.77)}));tp(120,52,t,.85);break}
case 'asset-profile-card':{const k=io(t,3);G({a:c01(k),dy:(1-c01(k))*30},()=>{lb(()=>shade(16,4,'rgba(0,0,0,.14)',()=>rr(12,12,369,300,20,bgc())));clip(12,12,369,300,20,()=>{A.hdrp(12,110);lb(()=>cir(66,126,39,bgc()));av(4,66,126,35);fbtn(365,134,S(t,1.300,.32,.8),{p:press(t,1.170)});tl(nm(4),30,194,21,800);vb(30+tw(nm(4),21,800)+14,187,19);tl(id(4),30,215,15,400,sb());tl(L('사진과 커피. 하루에 한 장씩 올려요.','Photos and coffee. One a day.'),30,245,15.500,400,null,'left',330);tl(T('482'),30,284,15,700);let x=30+tw(T('482'),15,700);tl(L(' 팔로잉',' Following'),x,284,15,400,sb());x+=tw(L(' 팔로잉',' Following'),15,400)+16;tl(T('4.8만'),x,284,15,700);tl(L(' 팔로워',' Followers'),x+tw(T('4.8만'),15,700),284,15,400,sb())})});break}
default:{const p=pk(),h=ph(p)-1,k=io(t,3.200);G({a:c01(k),dy:(1-c01(k))*40+(400-h)/2,s:lerp(.94,1,c01(k)),x:206,y:210},()=>cp(393,h,()=>G({dx:10},()=>post(p,10))));}}},{parts:[.8,2.700],act:'jn_asset-post',opts:[seg('jn_asset-post','보여 줄 것',[['','게시물 카드'],['asset-heart','하트 버튼 (퍼지는 점)'],['asset-counter','숫자 올라가기 (좋아요·재게시·조회)'],['asset-follow','팔로우 단추'],['asset-profile-card','프로필 카드']]),
 on('-',PO1()),
 on('asset-counter',seg('k','종류',[['','좋아요'],['t','재게시'],['v','조회수']]))],by:{
'asset-heart':{dur:2,box:[180,180],parts:[.5,1.500],sp:'하트|분홍 원이 퍼지며 하트가 튀고 점이 흩어짐|빈 하트|분홍 하트'},
'asset-counter':{dur:3.200,box:[300,110],parts:[.2,2.900],sp:'아이콘, 숫자|숫자가 빠르게 올라감|0|큰 숫자'},
'asset-follow':{dur:2.400,box:[240,100],parts:[.5,1.900],sp:'팔로우 단추|단추가 눌리며 팔로잉으로 바뀜|팔로우|팔로잉'},
'asset-profile-card':{dur:3,box:[393,330],parts:[.7,2.500],sp:'헤더, 프로필 사진, 이름, 팔로우 단추|카드가 떠오름|없음|없음'}}});

})();

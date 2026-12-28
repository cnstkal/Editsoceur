/* 01 홈·피드 */
(function(){
const {O,clamp,lerp,E,S,IO,L,T,G,clip,rr,cir,line,txt,tw,press,touch,roll}=K,{mid,check}=FID,I=IG,{W,RD,BL,KT,c01,opt,lb,lp,lt,lu,seg,on,F,V,DIR,NVO,bgc,LN,fil,sb,bg,q,un,nm,av,pic,movie,tl,tm,btn,ib,heart,big,nav,sh,list,top,toast,spin,push,cut,tp,IOe,PO1,feed,post,prof,reel,cpanel,shp,grid,IDS}=I,{ink}=PH;
const SC=122,AY=689,PY=170,X_={h:26,c:108,r:171,s:225,b:366,m:363},f0=(p0,o)=>feed(Object.assign({sc:SC,p0,nk:1},o)),N=o=>Object.assign({},o,{opts:((o||{}).opts||[]).concat([NVO])});
/* 다른 탭 화면 */
const tabs=(i,at)=>[()=>feed({nav:0}),()=>reel(0,1,{nav:0}),()=>I.dmlist({nav:0}),()=>I.explore({nav:0}),()=>prof(0,{nav:0})][i]();
/* 피드 열기·넘기기: 한 모션. 고른 동작(jn_feed)에 따라 이어 그림 */
V(1,'ig-feed','피드 열기·넘기기',4,'게시물, 위 막대, 아래 탭|위로 밀면 위 막대가 물러나고 아래 탭이 작아짐 → 다시 내리면 돌아옴|맨 위|맨 위',2,t=>{switch(opt('jn_feed')){
case 'feed-appear':{feed({ap:i=>i===0?E(t,.1,.3):i===1?E(t,.2,.3):S(t,.7+(i-2)*.15,.5,.92),st:{ap:i=>K.en(S,t,.25,i*.07,.45,.8),rk:i=>E(t,.45+i*.07,.6)}});break}
case 'launch':{const x=opt('dir')==='x',k=x?1-S(t,.6,.5,.9):S(t,.6,.5,.86),u=c01(k),X=lerp(27.500,0,k),Y=lerp(366.500,0,k),w=lerp(62,393,k),h=lerp(62,852,k);lb(()=>{HM.wall(0);HM.home({t:0,k:1,skip:4})});lt(()=>K.txt(T('Instagram'),58.500,443,12,500,W,'center'));clip(X,Y,w,h,lerp(15,55,u),()=>G({s:w/393,x:0,y:0,dx:X,dy:Y},()=>feed(x?{}:{ap:i=>K.en(E,t,.72,i*.07,.28)})));if(u<1)G({a:1-c01(u*3)},()=>lu(()=>I.appi(X,Y,w)));break}
case 'feed-refresh':{const g=130*E(t,.4,.6)-62*S(t,1.100,.35,1)-68*S(t,2.200,.4,1);feed({gap:Math.max(0,g),load:y=>G({a:c01(g/60)},()=>spin(196.500,y,12,t>1?t:c01(g/120)*.79)),st:{seen:i=>t<2.300&&i<3,rk:i=>t<2.300||i>2?1:E(t,2.300+i*.08,.6)}});touch(200,330+230*E(t,.4,.6),IO(t,.3,1.050,.12));break}
default:{const mx=760,a=IOe(t,.4,1.200),b=IOe(t,2.300,1.200),p=roll(t,mx*(a-b),560,1000,0,{y:560}),sc=clamp(p,0,1000);feed({sc,nk:E(t,.5,.3)-E(t,2.400,.3),v:t});touch(200,640-300*E(t,.4,.55),IO(t,.3,1,.12));touch(200,360+300*E(t,2.300,.55),IO(t,2.200,2.900,.12));}}},{act:'jn_feed',opts:[seg('jn_feed','보여 줄 것',[['','스크롤'],['feed-appear','피드 등장'],['launch','앱 실행·종료'],['feed-refresh','당겨서 새로고침']]),
 on('launch',DIR('실행','종료')),
 NVO],by:{
'feed-appear':{dur:2.800,parts:[1.500,2.300],sp:'위 막대, 스토리 줄, 게시물|위 막대 → 스토리 링이 차례로 그려짐 → 게시물이 올라옴|빈 화면|홈 피드'},
'launch':{dur:2.800,parts:[.6,2],sp:'홈 화면, 앱 아이콘, 피드|아이콘에서 화면이 커지며 열림 → 피드가 나타남 (종료는 반대)|홈 화면|피드'},
'feed-refresh':{dur:3.400,parts:[1,2.600],sp:'피드, 돌아가는 표시|아래로 당기면 피드가 내려오고 표시가 돎 → 놓으면 올라가며 새 스토리 링이 생김|피드|새로고침된 피드'}}});
V(1,'ig-tab-swipe','탭 이동 (홈·릴스·DM·검색·프로필)',2.800,'아래 탭, 두 화면|탭을 누르거나 옆으로 밀면 화면이 이어져 넘어가고 아래 탭의 표시도 따라감|홈|고른 탭',2,t=>{const to=+opt('to','1'),sw=opt('how')==='s'&&to===1,a=.9,p=to===1&&sw?lerp(0,1,S(t,a-.2,.5,1)):S(t,a,.42,1),at=lerp(0,to,p);if(p<1)G(K.bk(p,393),()=>clip(0,0,393,852,0,()=>tabs(0)));if(p>0)G(K.go(p,393),()=>clip(0,0,393,852,0,()=>tabs(to)));if(to===1&&p>.5)I.bar(W);nav(at,{d:to===1&&p>.5,p:{[to]:press(t,a-.14)}});if(sw)touch(330-260*E(t,a-.25,.4),480,IO(t,a-.35,a+.2,.12));else tp(27.500+(to+.5)*67.400,802,t,a-.050)},N({parts:[.8,1.800],opts:[seg('to','갈 곳',[['','릴스'],['2','DM'],['3','검색'],['4','프로필']]),seg('how','방법',[['','탭 누르기'],['s','옆으로 밀기 (릴스)']])]}));
V(1,'ig-post-share','게시물을 DM으로 보내기',4.600,'공유 판, 고른 사람, 보내기 버튼|종이비행기를 누름 → 공유 판에서 사람을 고름 → 보내기를 누르면 보냄으로 바뀌고 판이 내려감|피드|보냄 알림',2,t=>{const a=.7,s=1.900,b=2.900,k=S(t,a,.45,.95)-S(t,b+.5,.42,1);f0({p:{s:press(t,a-.13)}});shp(k,{ap:i=>K.en(S,t,a+.15,i*.05,.4,.88),sel:{0:S(t,s,.3,.65)},p:press(t,b-.14),sent:t>b});tp(X_.s,AY,t,a-.050);tp(68,446,t,s-.050);tp(196,741,t,b-.050)},N({parts:[.7,3.900]}));
const MORE=()=>[['star',L('즐겨찾기에 추가','Add to favorites')],['uadd',L('팔로우 취소','Unfollow')],['user',L('이 계정 정보','About this account')],['eyex',L('관심 없음','Not interested')],['flag',L('신고','Report'),{red:1}]],moreSheet=(k,pr)=>sh(k,404,y=>{[['save',L('저장','Save')],['rep',L('리믹스','Remix')],['share',L('QR 코드','QR code')]].forEach((e,i)=>{const X=76+i*120;lu(()=>{cir(X,y+58,27,null,LN(),1.300);q(e[0],X,y+58,24)});tm(e[1],X,y+104,12.500)});lb(()=>rr(0,y+124,393,.7,0,LN()));list(22,y+134,349,MORE(),{h:55,pr})});
I.X_=X_;I.f0=f0;I.moreSheet=moreSheet;
/* 앱 아이콘: 새로 그린 단순한 카메라 모양 */
I.appi=(x,y,s)=>clip(x,y,s,s,s*.235,()=>{const im=K.slot('appicon','앱 아이콘');if(im)return K.cover(im,x,y,s,s);const g=K.c(),r=g.createRadialGradient(x+s*.28,y+s*1.050,0,x+s*.28,y+s*1.050,s*1.200);[['#ffd95a',0],['#ff8a2b',.28],['#ff3560',.55],['#b52ad0',.8],['#5b45e8',1]].forEach(e=>r.addColorStop(e[1],e[0]));rr(x,y,s,s,0,r);g.strokeStyle=W;g.lineWidth=s*.065;g.beginPath();g.roundRect(x+s*.2,y+s*.2,s*.6,s*.6,s*.18);g.stroke();g.beginPath();g.arc(x+s/2,y+s/2,s*.145,0,7);g.stroke();cir(x+s*.67,y+s*.33,s*.036,W)});
})();

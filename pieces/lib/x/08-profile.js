/* 08 프로필 */
(function(){
const {O,clamp,lerp,E,S,IO,L,T,G,clip,rr,cir,line,grad,shade,txt,tw,wrap,press,touch}=K,{mid}=FID,A=XA,I=IG,{Z,KT,c01,opt,lb,lp,lt,lu,seg,on,F,DIR,push,ty,tp,IOe,cut,roll,movie}=I,{plate}=PH,{V,q,ib,logo,vb,tl,tm,US,nm,id,vf,av,who,lines,rich,N,pics,vidb,quote,poll,ph,AX,heart,burst,acts,post,PS,LG,NVO,glass,tx,ty0,FB,fab,nav,navbg,badge,FT,ftx,tabs,head,feed,top,btn,fbtn,urow,sw,rad,rows,sheet,toast,spin,dim,appi,bg,bgc,ik,sb,LN,fil,card,dk,BL,PK,GN,RD,PU,W,DX,main,RS,rbar,det,comp,TR,NW,XT,sbox,trend,expl,RT,res,NTS,nh,nrow,nx,noti,CLS,crow,cY,chats,bub,mh,mbox,gifp,TK,GK,chat,PG,prof,DWR,DW,drawer,dY,spb,SPT,PPL,spcard,space,dock,ST,sett,sY,sub}=A;
const seq=(t,a,d)=>i=>K.en(S,t,a,i*(d||.06),.42,1);
const NV=(p,o)=>({parts:p,opts:(o||[]).concat([NVO])}),WH=()=>seg('u','프로필',[['','다른 사람'],['m','내 프로필']]),U=()=>opt('u')==='m'?0:4;
function x_(){return 2.400}
/* 프로필 보기: 한 모션. 고른 동작(jn_profile-open)에 따라 이어 그림 */
V(8,'x-profile-open','프로필 보기',2.800,'헤더 이미지, 프로필 사진, 이름·소개, 탭|헤더 → 사진 → 이름과 소개 → 탭과 게시물 차례로 나타남|빈 화면|프로필',2,t=>{switch(opt('jn_profile-open')){
case 'profile-scroll':{const p=420*(IOe(t,.4,1.200)-IOe(t,2.200,1.100));prof(U(),{sc:clamp(K.roll(t,p,340,560,0,{y:560}),0,560)});touch(200,640-300*E(t,.4,.55),IO(t,.3,1,.12));touch(200,340+300*E(t,2.200,.55),IO(t,2.100,2.800,.12));break}
case 'profile-pull':{const g=90*E(t,.4,.6)-90*S(t,1.300,.45,1);prof(U(),{sc:-g});G({a:c01(g/50)},()=>spin(196.500,80,10,t));touch(196,320+190*E(t,.4,.6),IO(t,.3,1.250,.12));break}
case 'profile-photo':{const h=opt('w')==='h',a=.7,b=2.300,k=S(t,a,.45,.95)-S(t,b,.4,1),u=c01(k);prof(U(),{avh:!h&&u>.01,pav:h?0:press(t,a-.13)});if(u>.003){lb(()=>rr(-2,-2,397,860,0,`rgba(0,0,0,${.94*u})`));if(h){const Y=lerp(0,350,k);A.hdrp(Y,150)}else av(U(),lerp(56,196.500,k),lerp(168,400,k),lerp(38.500,170,k));G({a:u},()=>{lu(()=>{cir(30,80,17,'rgba(255,255,255,.14)');q('x',30,80,16,W,{w:2.300})})});I.bar(u>.5?W:ik())}tp(h?200:56,h?110:168,t,a-.050);tp(30,80,t,b-.050);break}
case 'profile-tabs':{const n=+opt('to','2'),u=n===3?0:U(),a=.9,o={sc:170,tab:n*S(t,a,.45,1)};prof(u,o);const c=u?3:4;tp(393/c*(n+.5),(o.ty||340)-170+24,t,a-.050);break}
default:{prof(U(),{ap:i=>K.en(S,t,.15,i*.12,.45,1)});}}},{parts:[1.600,2.400],act:'jn_profile-open',opts:[seg('jn_profile-open','보여 줄 것',[['','프로필 등장'],['profile-scroll','프로필 스크롤'],['profile-pull','프로필 당겨서 새로고침'],['profile-photo','프로필 사진·헤더 크게 보기'],['profile-tabs','게시물·답글·미디어·좋아요 탭']]),
 WH(),
 on('profile-photo',seg('w','볼 것',[['','프로필 사진'],['h','헤더 이미지']])),
 on('profile-tabs',seg('to','갈 탭',[['1','답글'],['','미디어'],['3','좋아요']])),
 NVO],by:{
'profile-scroll':{dur:3.800,parts:null,sp:'헤더, 이름, 붙는 탭|위로 밀면 헤더가 줄어 이름만 남고 탭이 위에 붙음 → 다시 내리면 돌아옴|맨 위|맨 위'},
'profile-pull':{dur:2.800,parts:[.9,1.300],sp:'늘어나는 헤더, 도는 표시|아래로 당기면 헤더 이미지가 커지고 놓으면 돌아오며 새로고침됨|프로필|프로필'},
'profile-photo':{dur:3.200,parts:[1.200,2.200],sp:'프로필 사진(또는 헤더), 검은 화면|누르면 제자리에서 커지며 배경이 어두워지고 다시 누르면 돌아감|프로필|프로필'},
'profile-tabs':{dur:2.800,parts:[.8,1.900],sp:'프로필 탭, 밑줄, 목록|탭을 누르면 밑줄과 목록이 옆으로 옮겨 감 (좋아요 탭은 내 프로필에만 보임)|게시물|고른 탭'}}});
/* 프로필에서 하기: 한 모션. 고른 동작(jn_profile-follow)에 따라 이어 그림 */
V(8,'x-profile-follow','프로필에서 하기',3,'팔로우 단추, 알림 종, 팔로워 수|팔로우를 누르면 팔로잉으로 바뀌며 종 단추가 나오고 팔로워가 늘어남 (취소는 확인 창)|팔로우|팔로잉',2,t=>{switch(opt('jn_profile-follow')){
case 'profile-notify':{const a=.7,b=1.800,k=S(t,a,.42,1)-S(t,b+.15,.35,1),on=E(t,b+.2,.2);prof(4,{fo:1,bel:on,pb1:press(t,a-.13)});const f=sheet(k,[['bell',L('모든 게시물','All posts'),{rad:S(t,b,.25,.8)}],['space',L('실시간 스페이스만','Only live Spaces'),{rad:0}],['mute',L('끄기','None'),{rad:1-E(t,b,.12)}]],{ti:L('알림','Notifications'),h:58,pr:[0,press(t,b-.13)]});tp(262,180,t,a-.050);tp(150,f(0),t,b-.050);break}
case 'profile-share':{const a=.8,k=S(t,a,.42,1);prof(4,{psh:press(t,a-.13)});sheet(k,[['link',L('프로필 링크 복사','Copy link to profile')],['mail',L('채팅으로 보내기','Send via Chat')],['up',L('다른 방법으로 공유','Share via…')]],{ti:L('프로필 공유','Share profile'),ex:104,fn:y=>[1,6,2,8,5].forEach((u,i)=>{const X=50+i*74,z=S(t,a+.15+i*.05,.4,.9);G({a:c01(z),s:lerp(.7,1,z),x:X,y:y+34},()=>{av(u,X,y+34,25);tm(cut(nm(u),66,12.500,500),X,y+78,12.500,500)})})});tp(363,80,t,a-.050);break}
case 'profile-pin':{const a=.7,b=1.700,k=S(t,a,.42,1)-S(t,b+.1,.35,1);const o={sc:150,pin:S(t,b+.35,.5,1),st:{1:{pm:press(t,a-.13)}}};prof(0,o);const f=sheet(k,[['trash',L('삭제','Delete'),{red:1}],['pin',L('프로필에 고정','Pin to profile')],['rp',L('답글 허용 범위 변경','Change who can reply')]],{h:56,pr:[1,press(t,b-.13)]});tp(369,(o.ty||350)-150+44+18,t,a-.050);tp(150,f(1),t,b-.050);break}
default:{const x=opt('dir')==='x',a=.9,c=x?1.900:a,k=x?1-S(t,c+.1,.35,.9):S(t,a,.35,.9);prof(4,{fo:k,pf:press(t,a-.13),fn:[x?T('48,214'):T('48,213'),x?T('48,213'):T('48,214'),E(t,c+.1,.3)]});if(x)I.ask(t,{ti:L(id(4)+' 님을 언팔로우할까요?','Unfollow '+id(4)+'?'),bd:L('이 계정의 게시물이 더 이상 홈 타임라인에 표시되지 않습니다.','Their posts will no longer show up in your home timeline.'),bs:[[L('취소','Cancel'),''],[L('언팔로우','Unfollow'),'p']]},a+.1,c+.1,1);tp(335,180,t,a-.050);}}},{parts:[.8,x_()],act:'jn_profile-follow',opts:[seg('jn_profile-follow','보여 줄 것',[['','팔로우·언팔로우'],['profile-notify','프로필 알림 켜기'],['profile-share','프로필 공유하기'],['profile-pin','게시물을 프로필에 고정']]),
 on('-',DIR('팔로우','언팔로우')),
 NVO],by:{
'profile-notify':{dur:3.200,parts:[1.200,2.600],sp:'종 단추, 알림 고르는 판|종을 누르면 알림 종류를 고르는 판이 올라옴 → 고르면 종이 채워짐|빈 종|채워진 종'},
'profile-share':{dur:2.800,parts:[.7,1.900],sp:'공유 단추, 공유 판|위쪽 공유 단추를 누르면 링크 복사와 받을 사람이 있는 판이 올라옴|프로필|공유 판'},
'profile-pin':{dur:3.800,parts:[1.100,3],sp:'점 세 개 메뉴, 고정된 게시물|메뉴에서 프로필에 고정을 고르면 글이 맨 위로 올라와 고정 표시가 붙음|프로필|고정된 게시물'}}});
/* 프로필 수정 화면 */
const edit=o=>{bg();G({dy:0},()=>{const Y=108;if(o.nh>0){A.hdrp(Y,130);lp(()=>G({a:c01(o.nh)},()=>I.pic(6,0,Y,393,130,0)))}else A.hdrp(Y,130);lb(()=>rr(0,Y,393,130,0,'rgba(0,0,0,.28)'));lu(()=>G({s:1-.08*(o.ph_||0),x:196.500,y:Y+65},()=>q('cam',196.500,Y+65,28,W)));lb(()=>cir(56,Y+146,41,bgc()));av(0,56,Y+146,37.500);if(o.np>0)lp(()=>G({a:c01(o.np),s:lerp(.8,1,o.np),x:56,y:Y+146},()=>I.pic(7,18.500,Y+108.500,75,75,37.500)));lu(()=>{cir(56,Y+146,37.500,'rgba(0,0,0,.32)');q('cam',56,Y+146,24,W)});[[L('이름','Name'),o.n==null?nm(0):o.n],[L('자기소개','Bio'),o.b==null?L('걷고, 찍고, 읽습니다.','Walking, shooting, reading.'):o.b],[L('위치','Location'),L('서울','Seoul')],[L('웹사이트','Website'),o.w==null?T('haru-daily.kr'):o.w],[L('생년월일','Birth date'),L('공개 안 함','Private')]].forEach((e,i)=>{const y=Y+206+i*62;lb(()=>rr(0,y,393,.7,0,LN()));tl(e[0],18,y+37,15.500,700);const on=o.f===i;tl(e[1],122,y+37,15.500,400,i===3?BL:on?null:null,'left',255);if(on)lu(()=>KY.caret(124+Math.min(255,tw(e[1],15.500,400)),y+20,22,o.on))})});lb(()=>rr(-2,-2,397,110,0,bgc()));tl(L('취소','Cancel'),16,86,16.500);tm(L('프로필 수정','Edit profile'),196.500,86,17,700);const s=L('저장','Save');G({s:1-.06*(o.ps||0),x:360,y:80},()=>tl(s,377-tw(s,16.500,700),86,16.500,700,o.ch?null:sb()))};
/* 프로필 수정: 한 모션. 고른 동작(jn_profile-edit)에 따라 이어 그림 */
V(8,'x-profile-edit','프로필 수정',6.200,'프로필 수정 화면, 입력 칸, 키보드|프로필 수정을 누르면 창이 올라옴 → 소개(또는 링크)를 고치고 저장하면 프로필 글이 바뀜|내 프로필|바뀐 프로필',2,t=>{switch(opt('jn_profile-edit')){
case 'profile-change-photo':{const h=opt('w2')==='h',a=.7,b=1.800,k=S(t,a,.45,1)-S(t,b+.15,.42,1),v=S(t,b+.4,.45,.9);edit({np:h?0:v,nh:h?v:0,ch:v>.5,ph_:h?press(t,a-.13):0});if(k>.002){dim(k);G(K.go(c01(k),852,'dy'),()=>{lb(()=>rr(0,58,393,820,28,card()));tl(L('취소','Cancel'),18,94,16.500);tm(L('사진 선택','Choose photo'),196.500,94,17,700);clip(0,114,393,760,0,()=>{for(let i=0;i<18;i++)G({s:1-.05*(i===1?press(t,b-.13):0),x:(i%3)*131.700+65,y:114+Math.floor(i/3)*131.700+65},()=>I.pic(i===1?(h?6:7):[0,7,2,3,4,5,6,1,8][i%9],(i%3)*131.700,114+Math.floor(i/3)*131.700,130,130,0))})})}tp(h?196:56,h?173:254,t,a-.050);tp(196,180,t,b-.050);break}
default:{const w=opt('w')==='l',a=.6,s=w?T('haru-walk.com'):L('매일 만 보 걷고 기록해요 🚶','I walk 10,000 steps a day 🚶'),y=ty(t,1.700,s.replace(/ ?🚶/,''),13),c=y.end+.6,z=S(t,a,.45,1)-S(t,c+.05,.45,1),n=t>c;const v=y.done?s:y.s;if(z<.997)prof(0,Object.assign({pe:press(t,a-.13)},n?(w?{lkx:s}:{bio:s}):{}));if(z>.002)G(K.go(c01(z),852,'dy'),()=>{edit({[w?'w':'b']:v||' ',f:w?3:1,on:t,ch:y.s,ps:press(t,c-.13)});I.kb(S(t,a+.5,.4,1),y)});tp(325,180,t,a-.050);tp(355,80,t,c-.050);}}},{parts:[1.300,5.300],act:'jn_profile-edit',opts:[seg('jn_profile-edit','보여 줄 것',[['','프로필 수정 (소개·링크)'],['profile-change-photo','프로필 사진·헤더 바꾸기']]),
 on('-',seg('w','고칠 것',[['','자기소개'],['l','링크']])),
 on('profile-change-photo',seg('w2','바꿀 것',[['','프로필 사진'],['h','헤더 이미지']])),
 on('-',NVO)],by:{
'profile-change-photo':{dur:4.400,parts:[1.200,3.300],sp:'프로필 수정, 사진 고르기|사진(또는 헤더)을 누르면 사진 고르는 창이 올라오고 고른 사진으로 바뀜|프로필 수정|바뀐 사진'}}});
})();

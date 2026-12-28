/* 07 친구 */
(function(){
const {O,lerp,E,S,IO,T,G,clip,rr,cir,line,grad,tw,wrap,press,touch}=K,{c01,opt,lb,lp,lt,lu,seg,cut,movie,push,ty,kb,ask,DIR,KT,tl,tm}=IG,{W,B,RD,GN,dk,bgc,sep,ik,sb,LN,fil,f2,sel,blu,bg,V,F,hit,pr,seq,AP,tr,para,pm,q,ib,ms,fmark,disc,app,logo,RN,RE,RC,rx,TN,nx,nav,btn,chips,sw,chk,rows,head,sheet,toast,tst,skel,spin,pic,av,nm,who,cur,cnt,inp,PS,sepb,topb,wr,SP,stories,PIH,ptop,pht,post,cx,HOF,home,CS,com,chh,clist,cbar,cms,det,story,RL,reel,reels,FR,frq,friends,prow,group,prof,MB,ML,mlist,room}=FB,mix=(k,A,B)=>{const u=c01(k);if(u<1)A();if(u>0)G({a:K.ts(u)},B)},up=(k,A,B)=>{const u=k>.997?1:c01(k);if(u<1)A();if(u>0)G(K.go(u,852,'dy'),()=>clip(0,0,393,852,0,B))};
const cy=i=>204+i*104;
const SG=[2,5,7,3,6];
/* 친구: 한 모션. 고른 동작에 따라 이어 그림 */
V(7,'enter','친구',2.400,'제목, 단추 줄, 친구 요청|제목과 요청이 차례로 나타남|빈 화면|친구 요청 목록',2,t=>{switch((K.O.opt||{})['jn_fb-friend-enter']){
case 'fb-friend-accept':{const x=opt('dir')==='x',a=.9,k=E(t,a+.15,.2),c=E(t,2.100,.4),P=pr(t,a);const ro=x?{pb:P}:k>.5?{mt:T('이제 친구입니다'),st:T('메시지 보내기')}:{pa:P};friends({ro:{0:ro},hs:x?{0:1-E(t,a+.15,.4)}:null});hit(x?310:168,cy(0)+72,t,a);break}
case 'fb-friend-add':{const x=opt('dir')==='x',a=1.100,s=x?t<a+.1:t>a+.1;friends({at:1,body:()=>{tl(T('알 수도 있는 사람'),16,190,20,700);SG.forEach((u,i)=>AP(seq(t,.1,.06),i,()=>frq(u,cy(i),{tm:' ',mt:s&&i===0?T('요청을 보냈습니다'):T('함께 아는 친구 ')+[9,4,3,15,1][i]+T('명'),a:T('친구 추가'),b:T('삭제'),ai:null,st:i===0&&s?T('요청 취소'):null,pa:i===0?pr(t,a):0})))}});hit(x?240:168,cy(0)+72,t,a);break}
case 'fb-friend-sent':{const a=.7,b=2.100,k=S(t,a+.05,.45,1),d=E(t,b+.1,.35);push(k,()=>friends(),()=>{bg();head(T('보낸 요청'),{l:1,ln:1});const ap=seq(t,a+.2,.07);tl(T('보낸 요청 3개'),16,142,18,700);let y=156;[4,7,5].forEach((u,i)=>{const h=i===0?1-d:1;if(h>.01)AP(ap,i,()=>G({a:h,dx:-60*(1-h)},()=>frq(u,y,{tm:['2일','1주','3주'][i],st:T('요청 취소')})));y+=104*h})});hit(330,184,t,a);hit(240,228,t,b);break}
case 'fb-friend-list':{const a=.8,k=S(t,a,.4,1),n=nm(3),y=ty(t,1.500,n,6),f=t>1.900,ap=seq(t,.1,.05);bg();head(T('친구'),{l:1});inp(14,120,365,t>a?y.s:'',T('친구 검색'),{ic:'find',on:t>a?t:null});if(!f)tl('508'+T('명'),16,192,17,700);(f?[3]:[1,2,3,4,5,6,7]).forEach((u,i)=>AP(f?null:ap,i,()=>prow(u,(f?172:204)+i*66)));kb(k,y);hit(190,140,t,a);break}
case 'fb-friend-birthday':{const a=2.300,y=ty(t,.7,T('생일 축하해 🎂'),9),s=S(t,a+.1,.4,.7);friends({at:3,body:()=>{tl(T('오늘 생일'),16,190,20,700);av(2,50,238,34);lu(()=>{cir(74,262,14,bgc());cir(74,262,12,'#f25268');q('cake',74,262,15,W)});tl(nm(2),98,234,17,700);tl(T('오늘 28세가 됩니다'),98,256,14.500,400,sb());if(s>.01)G({a:c01(s)},()=>{lu(()=>{G({s:Math.max(.01,s),x:28,y:304},()=>{cir(28,304,11,GN);q('chk',28,304,14,W,{w:3})})});tl(T('타임라인에 축하 글을 남겼습니다'),48,309.500,15.500,500)});else{inp(16,284,316,y.s,T('축하 글 남기기...'),{on:t>.5?t:null});G({s:1-.1*pr(t,a),x:360,y:304},()=>lu(()=>q('send',360,304,25,blu(),{f:blu(),w:1.200})))}sepb(346);tl(T('다가오는 생일'),16,386,20,700);[5,6,1].forEach((u,i)=>prow(u,400+i*68,{sb:[T('내일'),T('12월 24일'),T('1월 3일')][i],b:T('메시지'),bo:{}}))}});hit(360,304,t,a);break}
default:{return friends({ap:seq(t,.2,.09)});}}},K.one('jn_fb-friend-enter',['fb-friend-enter','fb-friend-accept','fb-friend-add','fb-friend-sent','fb-friend-list','fb-friend-birthday'],[{parts:[1.100,2]},
 {parts:[.8,2.600],opts:[DIR('확인','삭제')]},
 {parts:[.8,2.600],opts:[DIR('추가','취소')]},
 {parts:[1.300,2.900]},
 {parts:[.7,3.700]},
 {parts:[.6,3.200]}]));
K.acts('jn_fb-friend-enter',[['fb-friend-enter','친구 화면 등장'],['fb-friend-accept','친구 요청 수락·삭제'],['fb-friend-add','추천 친구 추가·취소'],['fb-friend-sent','보낸 요청 보기'],['fb-friend-list','내 친구 목록·검색'],['fb-friend-birthday','생일 축하 보내기']],{'fb-friend-enter':{dur:2.4,parts:[1.1,2],box:[393,852],spec:{"el":"제목, 단추 줄, 친구 요청","steps":"제목과 요청이 차례로 나타남","enter":"빈 화면","hold":"","exit":"친구 요청 목록"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'fb-friend-accept':{dur:3.2,parts:[0.8,2.6],box:[393,852],spec:{"el":"확인·삭제 단추, 바뀐 글","steps":"확인을 누르면 친구가 되었다는 글로 바뀌고 삭제를 누르면 줄이 접힘","enter":"요청 목록","hold":"","exit":"처리됨"},rl:null,ond:0,poster:null,k:["dir:,x","ly:,bg,ph,tx,ui"]},
'fb-friend-add':{dur:3.2,parts:[0.8,2.6],box:[393,852],spec:{"el":"추천 목록, 친구 추가 단추","steps":"추가를 누르면 요청 취소 단추로 바뀜","enter":"추천 목록","hold":"","exit":"요청 보냄"},rl:null,ond:0,poster:null,k:["dir:,x","ly:,bg,ph,tx,ui"]},
'fb-friend-sent':{dur:3.4,parts:[1.3,2.9],box:[393,852],spec:{"el":"보낸 요청 목록","steps":"메뉴를 누르면 보낸 요청이 올라오고 취소할 수 있음","enter":"친구 요청","hold":"","exit":"보낸 요청"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'fb-friend-list':{dur:4.2,parts:[0.7,3.7],box:[393,852],spec:{"el":"검색칸, 친구 줄, 키보드","steps":"이름을 치면 맞는 친구만 남음","enter":"전체 목록","hold":"","exit":"찾은 친구"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'fb-friend-birthday':{dur:3.6,parts:[0.6,3.2],box:[393,852],spec:{"el":"생일 친구, 글 칸, 완료 표시","steps":"축하 글을 보내면 보냄 표시로 바뀜","enter":"오늘 생일","hold":"","exit":"보낸 뒤"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();

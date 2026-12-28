/* 14 메신저 연동 */
(function(){
const {O,lerp,E,S,IO,T,G,clip,rr,cir,line,grad,tw,wrap,press,touch}=K,{c01,opt,lb,lp,lt,lu,seg,cut,movie,push,ty,kb,ask,DIR,KT,tl,tm}=IG,{W,B,RD,GN,dk,bgc,sep,ik,sb,LN,fil,f2,sel,blu,bg,V,F,hit,pr,seq,AP,tr,para,pm,q,ib,ms,fmark,disc,app,logo,RN,RE,RC,rx,TN,nx,nav,btn,chips,sw,chk,rows,head,sheet,toast,tst,skel,spin,pic,av,nm,who,cur,cnt,inp,PS,sepb,topb,wr,SP,stories,PIH,ptop,pht,post,cx,HOF,home,CS,com,chh,clist,cbar,cms,det,story,RL,reel,reels,FR,frq,friends,prow,group,prof,MB,ML,mlist,room}=FB,mix=(k,A,B)=>{const u=c01(k);if(u<1)A();if(u>0)G({a:K.ts(u)},B)},up=(k,A,B)=>{const u=k>.997?1:c01(k);if(u<1)A();if(u>0)G(K.go(u,852,'dy'),()=>clip(0,0,393,852,0,B))};
const M0=()=>[[1,T('이번 주말 시간 돼?')],[0,T('응 토요일 좋아')],[0,T('내일 몇 시에 볼까?')]],BY=KT-56,TX=()=>T('열 시 어때?');
/* 메신저: 한 모션. 고른 동작에 따라 이어 그림 */
V(14,'enter','메신저',2.800,'메신저 단추, 대화 목록|메신저 단추를 누르면 목록이 옆에서 들어오고 대화가 차례로 나타남|홈 피드|대화 목록',2,t=>{switch((K.O.opt||{})['jn_fb-msg-enter']){
case 'fb-msg-open':{const x=opt('dir')==='x',a=.7,k=x?1-S(t,a+.05,.45,1):S(t,a+.05,.45,1),e=i=>x?1:S(t,a+.3+i*.08,.4,.8);push(k,()=>mlist({pr:[0,x?0:pr(t,a)],rd:x}),()=>room({m:M0().map((m,i)=>[m[0],m[1],e(i)]),pb:x?pr(t,a):0}));hit(x?24:200,x?84:318,t,a);break}
case 'fb-msg-send':{const a=.5,b=2.300,k=S(t,a,.4,1),y=ty(t,1,TX(),9),n=S(t,b+.05,.4,.8),st=t<b+.1?null:t<b+.7?T('보내는 중'):t<b+1.400?T('보냄'):T('읽음');room({m:M0().concat(t>b?[[1,TX(),n]]:[]),b:lerp(784,BY,k),s:t<b?y.s:'',on:k>.5?t:null,ps:pr(t,b),st});kb(k,y);hit(230,804,t,a);hit(361,BY+28,t,b);break}
case 'fb-msg-receive':{const b=1.700,n=S(t,b,.4,.75),m=M0().slice(0,1).concat([[0,T('응 토요일 좋아'),n]]),ty0=IO(t,.4,b,.15);room({m:n>.01?m:m.slice(0,1),ty:ty0,t,intro:1,b:784});break}
case 'fb-msg-photo':{const a=.6,b=1.700,n=S(t,b+.2,.45,.8);room({m:M0().slice(1).concat(t>b?[[1,7,n]]:[]),pi:pr(t,a),st:t>b+1?T('보냄'):null});sheet(S(t,a+.05,.42,1)*(1-E(t,b+.1,.28)),340,y=>[7,0,4,6,1,9].forEach((p,i)=>pic(p,8+(i%3)*127,y+28+Math.floor(i/3)*150,123,146,8)));hit(106,812,t,a);hit(69,612,t,b);break}
case 'fb-msg-react':{const E5=['❤️','😆','😮','😢','😡','👍'],a=.8,b=1.900,k=S(t,a,.35,.8)*(1-E(t,b+.05,.2)),n=S(t,b+.1,.4,.55),w=tw(T('내일 몇 시에 볼까?'),16.500,400)+28;room({m:M0()});if(k>.01){const y=670;lu(()=>K.shade(16,4,'rgba(0,0,0,.2)',()=>G({s:.7+.3*k,a:c01(k*1.500),x:70,y:y+25},()=>rr(40,y,270,50,25,dk()?'#3a3b3c':W))));E5.forEach((e,i)=>{const p=S(t,a+.05+i*.04,.35,.6)*c01(k);if(p>.01)G({a:c01(p),s:Math.max(.01,p)*(i===0?1+.3*pr(t,b):1),x:67+i*43,y:y+25},()=>tm(e,67+i*43,y+36,30,400))})}if(n>.01)G({s:Math.max(.01,n),x:52+w-12,y:772},()=>{lb(()=>rr(52+w-29,762,32,22,11,bgc(),LN(),1));tm(E5[0],52+w-13,778.500,14,400)});touch(120,752,IO(t,a-.35,a+.1,.12));hit(67,695,t,b);break}
case 'fb-msg-from-profile':{const a=.7,k=S(t,a+.05,.48,1);up(k,()=>{prof({u:1,f:'f',p2:pr(t,a)})},()=>{room({m:[],on:t})});IG.bar(k>.5?ik():W);hit(248,395,t,a);break}
default:{const x=opt('dir')==='x',a=.7,k=x?1-S(t,a+.05,.45,1):S(t,a+.05,.45,1);push(k,()=>home({top:{p:{m:x?0:pr(t,a)},mb:x?null:2}}),()=>mlist({ap:x?null:seq(t,a+.2,.06),pb:x?pr(t,a):0}));hit(x?24:364,84,t,a);}}},K.one('jn_fb-msg-enter',['fb-msg-enter','fb-msg-open','fb-msg-send','fb-msg-receive','fb-msg-photo','fb-msg-react','fb-msg-from-profile'],[{parts:[1.500,2.300],opts:[DIR('들어가기','뒤로')]},
 {parts:[1.500,2.200],opts:[DIR('들어가기','뒤로')]},
 {parts:[.4,4.100]},
 {parts:[.4,2.700]},
 {parts:[1.100,3.100]},
 {parts:[1.200,2.700]},
 {parts:[1.400,2.200]}]));
K.acts('jn_fb-msg-enter',[['fb-msg-enter','피드에서 메신저로'],['fb-msg-open','대화방 들어가기'],['fb-msg-send','메시지 보내기'],['fb-msg-receive','입력 중·받은 메시지'],['fb-msg-photo','사진 보내기'],['fb-msg-react','메시지에 반응 달기'],['fb-msg-from-profile','프로필에서 메시지로']],{'fb-msg-enter':{dur:2.8,parts:[1.5,2.3],box:[393,852],spec:{"el":"메신저 단추, 대화 목록","steps":"메신저 단추를 누르면 목록이 옆에서 들어오고 대화가 차례로 나타남","enter":"홈 피드","hold":"","exit":"대화 목록"},rl:null,ond:0,poster:null,k:["dir:,x","ly:,bg,ph,tx,ui"]},
'fb-msg-open':{dur:2.6,parts:[1.5,2.2],box:[393,852],spec:{"el":"대화 목록, 대화방","steps":"줄을 누르면 대화방이 밀려 들어오고 말풍선이 나타남","enter":"대화 목록","hold":"","exit":"대화방"},rl:null,ond:0,poster:null,k:["dir:,x","ly:,bg,ph,tx,ui"]},
'fb-msg-send':{dur:4.6,parts:[0.4,4.1],box:[393,852],spec:{"el":"키보드, 내 말풍선, 전송 상태","steps":"보내면 말풍선이 입력칸에서 올라오고 보내는 중 → 보냄 → 읽음으로 바뀜","enter":"대화방","hold":"","exit":"보낸 말풍선"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'fb-msg-receive':{dur:3.2,parts:[0.4,2.7],box:[393,852],spec:{"el":"점 세 개, 받은 말풍선","steps":"점이 움직이다가 말풍선이 톡 나타남","enter":"대화방","hold":"","exit":"받은 말풍선"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'fb-msg-photo':{dur:3.6,parts:[1.1,3.1],box:[393,852],spec:{"el":"사진 목록, 보낸 사진","steps":"사진을 고르면 말풍선 자리로 들어감","enter":"대화방","hold":"","exit":"보낸 사진"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'fb-msg-react':{dur:3.2,parts:[1.2,2.7],box:[393,852],spec:{"el":"반응 막대, 말풍선 아래 이모지","steps":"길게 누르면 막대가 뜨고 고르면 말풍선 끝에 붙음","enter":"말풍선","hold":"","exit":"반응이 붙은 말풍선"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'fb-msg-from-profile':{dur:2.6,parts:[1.4,2.2],box:[393,852],spec:{"el":"메시지 단추, 대화방","steps":"친구 프로필에서 메시지를 누르면 대화방이 올라옴","enter":"친구 프로필","hold":"","exit":"대화방"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();

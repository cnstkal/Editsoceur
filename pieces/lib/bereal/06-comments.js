/* 06 댓글 */
(function(){
const {O,lerp,E,S,IO,T,G,clip,rr,cir,line,grad,tw,wrap,touch}=K,{c01,opt,lb,lp,lt,lu,seg,push:nav,ty,IOe,kb,ask,DIR}=IG,{W,BK,MU,CD,C2,LN,RD,BL,GN,YL,KT,V,F,bg,hit,pr,seq,AP,tl,tm,tr,para,pm,q,ib,logo,pic,self,PW,PHH,dual,blur,btn,sw,rows,head,sheet,toast,tst,skel,spin,av,un,nm,cur,inp,EMJ,rm,app,mmss,PS,top,post,HP,HH,feed,capb,CY,cam,send,CM,det,cbar,prof,cell,CW,CH,cpos,mem,day,frow,frs,PN,NK,push}=BR;;
const NEW=()=>[0,T('나도 여기 가 보고 싶다'),T('방금')];
/* 댓글: 한 모션. 고른 동작에 따라 이어 그림 */
V(6,'cm-open','댓글',2.600,'댓글 단추, 게시물, 댓글 목록|댓글 단추를 누르면 화면이 밀려 들어오고 댓글이 차례로 나타남|피드|댓글 화면',2,t=>{switch((K.O.opt||{})['jn_br-cm-open']){
case 'br-cm-write':{const s=NEW()[1],y=ty(t,1,s,12),a=3.300,o=t>a,k=S(t,.5,.4,1)*(1-E(t,a+.1,.3)),n=S(t,a+.15,.45,1),up=c01(k);det({sc:150*up,cs:[NEW()].concat(CM()),hs:{0:n},b:660});cbar({y:lerp(776,KT-56,up),s:o?'':y.s,on:t>.45&&!o?t:null,ps:pr(t,a)});kb(k,y,{});hit(150,798,t,.45);hit(354,KT-34,t,a);break}
case 'br-cm-scroll':{const C1=CM(),L=C1.concat(C1.map((c,i)=>C1[(i+2)%5]),C1,C1,C1,C1);det({cs:L,sc:Math.max(0,K.roll(t,330*IOe(t,.5,1),300,1600))});cbar();touch(210,650-270*E(t,.45,.6),IO(t,.35,1.050,.12));break}
case 'br-cm-delete':{const a=1.800,k=E(t,a+.1,.35),d=80*IOe(t,.5,.5)+313*E(t,a,.25);det({cs:[NEW()].concat(CM()),dx:[0,d],hs:{0:1-k}});cbar();if(t<1.300)touch(320-120*E(t,.45,.5),547,IO(t,.35,1.050,.1));hit(353,547,t,a);break}
case 'br-cm-profile':{const k=S(t,.65,.45,1);nav(k,()=>{det({lp:[0,pr(t,.55)]});cbar()},()=>prof({u:2,ap:seq(t,.85,.1)}));hit(38,546,t,.55);break}
default:{const k=S(t,.65,.45,1);nav(k,()=>feed({po:{0:{pc:pr(t,.55)}}}),()=>{det({ap:seq(t,.85,.08)});cbar()});hit(94,721,t,.55);}}},K.one('jn_br-cm-open',['br-cm-open','br-cm-write','br-cm-scroll','br-cm-delete','br-cm-profile'],[{parts:[1.500,2.200]},
 {parts:[.4,4.300]},
 null,
 null,
 {parts:[1.500,2.200]}]));
K.acts('jn_br-cm-open',[['br-cm-open','댓글 열기'],['br-cm-write','댓글 쓰고 보내기'],['br-cm-scroll','댓글 넘겨 보기'],['br-cm-delete','댓글 지우기'],['br-cm-profile','댓글 쓴 친구 프로필로']],{'br-cm-open':{dur:2.6,parts:[1.5,2.2],box:[393,852],spec:{"el":"댓글 단추, 게시물, 댓글 목록","steps":"댓글 단추를 누르면 화면이 밀려 들어오고 댓글이 차례로 나타남","enter":"피드","hold":"","exit":"댓글 화면"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'br-cm-write':{dur:4.8,parts:[0.4,4.3],box:[393,852],spec:{"el":"입력칸, 키보드, 새 댓글","steps":"칸을 누르고 글을 써서 보내면 키보드가 내려가고 맨 위에 댓글이 나타남","enter":"댓글 화면","hold":"","exit":"보낸 댓글"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'br-cm-scroll':{dur:3.4,parts:null,box:[393,852],spec:{"el":"댓글 목록","steps":"위로 밀면 사진이 올라가고 다음 댓글이 이어짐","enter":"첫 댓글","hold":"","exit":"아래쪽 댓글"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'br-cm-delete':{dur:3.2,parts:null,box:[393,852],spec:{"el":"밀어낸 댓글, 빨간 삭제 칸","steps":"내 댓글을 왼쪽으로 밀어 삭제를 누르면 줄이 접히며 사라짐","enter":"댓글 목록","hold":"","exit":"지운 목록"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'br-cm-profile':{dur:2.6,parts:[1.5,2.2],box:[393,852],spec:{"el":"댓글, 프로필","steps":"댓글의 프로필 사진을 누르면 그 친구의 프로필로 넘어감","enter":"댓글 화면","hold":"","exit":"친구 프로필"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();

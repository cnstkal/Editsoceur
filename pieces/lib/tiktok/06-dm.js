/* 06 받은 편지함 진입, 새 메시지, DM 전환, 보내기, 받기, 영상 공유, 하트 */
(function(){
const {O,lerp,E,S,IO,T,G,clip,rr,cir,line,grad,shade,tw,wrap,press,touch,roll}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm}=IG,{W,PK,CY,SB,F2,SH,V,F,bg,hit,pr,seq,AP,tr,up,push,q,ib,logo,vid,av,us,vd,RX,RY,NH,disc,scene,pp,LV,live,head,NX,nav,btn,top,sheet,toast,tst,cur,spin,cell,HB,CM,cm,cin,cms,shr,sbox,srch,tabs,fol,res,prof,IB,irow,inbox,DM,room,TOOL,ED,pill,cam,edit,post,SN,srow,snds,spage}=TO,D=(p,o)=>Object.assign({parts:p},o),feed=(t,o)=>{o=o||{};scene(o.i||0,t,o);head(1,{a:o.ha});nav(o.at||0,o.nav)},over=(k,A,B)=>{const u=c01(k);if(u<1)A();if(u>0)G({a:u},B)};
const TX=()=>T('좋아! 토요일 오후 어때?');
/* DM: 한 모션. 고른 동작에 따라 이어 그림 */
V(6,'open','DM',2.800,'친구 줄, 알림 묶음, 메시지 줄|받은 편지함 탭을 누르면 친구 사진과 줄이 차례로 올라옴|피드|받은 편지함',2,t=>{switch((K.O.opt||{})['jn_tt-inbox-open']){
case 'tt-inbox-new':{const a=.9,k=S(t,a,.5,.9),L=IB();inbox({L:[L[0],L[1],L[2],L[3],L[4],L[5]],bd:t>a?7:6,r:{3:{dy:73*k},4:{dy:73*k},5:{dy:-146*k,s:t>a?T('다음 달 캠핑 같이 가요! · 방금'):null,n:t>a,u:t>a?'1':null,k:S(t,a+.2,.35,.5)}}});break}
case 'tt-inbox-dm':{const x=opt('dir')==='x',a=.7,k=x?1-S(t,a,.42,1):S(t,a,.42,1);push(k,()=>inbox({r:{3:{p:x?0:pr(t,a)}}}),()=>room({pb:x?pr(t,a):0}));x?hit(26,80,t,a):hit(180,469,t,a);break}
case 'tt-inbox-send':{const a=.5,y=ty(t,1,TX(),10),b=y.end+.4;K.at('send',b);const k=S(t,a,.4,1),n=S(t,b+.03,.4,.72);room({m:DM().concat(t>b?[[1,TX(),n]]:[]),b:lerp(774,KT-54,k),kb:k>.01,s:t<b?y.s:'',on:t>a?t:null,ps:pr(t,b),st:t<b+.3?null:t<b+1.100?T('전송됨'):T('읽음')});kb(k,y);hit(200,800,t,a);hit(350,KT-28,t,b);break}
case 'tt-inbox-receive':{const b=1.700,n=S(t,b,.4,.7);room({m:DM().slice(0,3).concat(n>.01?[[0,DM()[3][1],n]]:[]),ty:IO(t,.4,b,.15),t});break}
case 'tt-inbox-video':{const a=.7;room({m:[DM()[0],DM()[1],[1,T('이거 봐 봐')],[1,{v:5},S(t,a,.45,.72)]],t,st:t>a+.8?T('전송됨'):null});break}
case 'tt-inbox-heart':{const a=.9;room({m:DM().map((m,i)=>i===3?[m[0],m[1],1,{hr:S(t,a+.05,.38,.5)}]:m)});hit(150,712,t,a-.17);hit(150,712,t,a);break}
case 'tt-inbox-emoji':{const a=.8,k=c01(S(t,a+.05,.5,.9)),e=T('😍');room({m:DM().concat(t>a?[[1,{e:1},c01(S(t,a,.4,1))]]:[]),pe:[3,pr(t,a)]});if(t>a)G({},()=>{const x=lerp(195,346,k),y=lerp(752,696,k)-60*Math.sin(Math.PI*k)*.6;lt(()=>KY.emj(e,x,y,lerp(20,40,k)))});hit(195,753,t,a);break}
default:{const a=.6;if(t<a+.02)feed(t,{nav:{p:{3:pr(t,a)}}});else inbox({ap:seq(t,a,.055)});hit(NX(3),798,t,a);}}},K.one('jn_tt-inbox-open',['tt-inbox-open','tt-inbox-new','tt-inbox-dm','tt-inbox-send','tt-inbox-receive','tt-inbox-video','tt-inbox-heart','tt-inbox-emoji'],[D([1.500,2.400]),
 D([.8,2.200]),
 D([.6,1.600],{opts:[DIR('들어가기','나가기')]}),
 D([.4,4.500]),
 D([.4,2.600]),
 D([.6,2]),
 D([.7,1.700]),
 D([.6,1.800])]));
K.acts('jn_tt-inbox-open',[['tt-inbox-open','받은 편지함 진입'],['tt-inbox-new','새 메시지가 맨 위로'],['tt-inbox-dm','DM 화면 전환'],['tt-inbox-send','메시지 보내기'],['tt-inbox-receive','입력 중·받은 메시지'],['tt-inbox-video','영상 공유 말풍선'],['tt-inbox-heart','메시지에 하트'],['tt-inbox-emoji','이모지 바로 보내기']],{'tt-inbox-open':{dur:2.8,parts:[1.5,2.4],box:[393,852],spec:{"el":"친구 줄, 알림 묶음, 메시지 줄","steps":"받은 편지함 탭을 누르면 친구 사진과 줄이 차례로 올라옴","enter":"피드","hold":"","exit":"받은 편지함"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'tt-inbox-new':{dur:3.2,parts:[0.8,2.2],box:[393,852],spec:{"el":"메시지 줄, 빨간 숫자","steps":"아래에 있던 줄이 맨 위로 올라오고 글이 바뀌며 빨간 숫자가 튀어나옴","enter":"받은 편지함","hold":"","exit":"새 메시지"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'tt-inbox-dm':{dur:2.6,parts:[0.6,1.6],box:[393,852],spec:{"el":"메시지 줄, 대화방","steps":"줄을 누르면 대화방이 옆에서 밀려 들어옴 (나갈 때는 반대로)","enter":"받은 편지함","hold":"","exit":"대화방"},rl:null,ond:0,poster:null,k:["dir:,x","ly:,bg,ph,tx,ui"]},
'tt-inbox-send':{dur:5,parts:[0.4,4.5],box:[393,852],spec:{"el":"키보드, 내 말풍선, 읽음 표시","steps":"글을 쓰고 보내면 말풍선이 입력칸에서 올라오고 전송됨 → 읽음으로 바뀜","enter":"대화방","hold":"","exit":"보낸 말풍선"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'tt-inbox-receive':{dur:3.2,parts:[0.4,2.6],box:[393,852],spec:{"el":"점 세 개, 받은 말풍선","steps":"점이 움직이다가 말풍선이 톡 나타남","enter":"대화방","hold":"","exit":"받은 말풍선"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'tt-inbox-video':{dur:2.8,parts:[0.6,2],box:[393,852],spec:{"el":"영상 카드, 재생 표시","steps":"영상 카드가 커지며 나타나고 영상이 움직임","enter":"대화방","hold":"","exit":"영상 말풍선"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'tt-inbox-heart':{dur:2.4,parts:[0.7,1.7],box:[393,852],spec:{"el":"말풍선, 작은 하트","steps":"말풍선을 두 번 누르면 하트가 튀어나와 붙음","enter":"말풍선","hold":"","exit":"하트가 붙은 말풍선"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'tt-inbox-emoji':{dur:2.6,parts:[0.6,1.8],box:[393,852],spec:{"el":"빠른 이모지, 큰 이모지","steps":"이모지를 누르면 그 자리에서 날아올라 대화에 들어감","enter":"대화방","hold":"","exit":"보낸 이모지"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();

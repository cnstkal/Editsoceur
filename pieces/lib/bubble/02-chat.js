/* 02 채팅하기(보낼 것을 골라 차례대로, ios/talk.js), 들어가기·새 메시지, 번역, 복사 */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,grad,tw,touch,roll}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm}=IG,{q,av,ph,vid,por,hit,pr,seq,AP,tr,up,push,ib,toast,cur,pp,hom}=FO,{W,PU,TX,SB,LV,V,F,logo,app,ht,ring,bdg,dbar,AR,MY,SAY,head,bg,btn,bub,voice,stick,trb,splash,row,LS,list,DM,room,vbar,ann,prof,tk,shop,pick,done,alarms,bgp,HC}=BU,D=(p,o)=>Object.assign({parts:p},o);
const J=(L,m)=>L.concat(m);
const R=K.talk.row;
K.talk(V,2,'talk','채팅하기','말풍선, 사진, 동영상, 음성, 이모티콘, 입력칸, 키보드|정한 순서대로 하나씩 오고 감. 내 글은 치고 종이비행기를 눌러 보냄|대화방|나눈 대화',2,{you:'아티스트',DM,room,list:p=>list({r:{0:{p}}}),B:774,up:58,sx:367,sy:29,ly:195,tm:'14:35',time:m=>{m=(m%1440+1440)%1440;const h=Math.floor(m/60);return(h<12?'오전 ':'오후 ')+String(h%12||12).padStart(2,'0')+':'+String(m%60).padStart(2,'0')},tre:/^(오전|오후) \d/,say:s=>SAY(s==null?'':s),def:()=>[R('a1','a','x','{n}[아]!!'),R('a2','a','x','나 지금 카페 왔는데'),R('a3','a','p',null,{n:1}),R('a4','me','x','빨리 보고싶어요~'),R('a5','a','e','🫶')],hit,pr,hint:'{n}이라고 쓰면 내 이름이 들어가요. {n}[아], {n}[이], {n}[은]처럼 쓰면 조사도 맞춰져요. 인용 답장과 내가 보내는 사진·동영상·음성은 실제 앱에서 확인하지 못해 다른 말풍선 모양에 맞춰 그렸어요.'});
K.mix(V,2,'open','채팅방 들어가기·새 메시지 도착','채팅 목록, 안 읽은 숫자, 대화방|줄을 누르면 대화방이 옆에서 들어오거나, 새 메시지가 온 줄이 맨 위로 올라옴|채팅 목록|대화방·새 메시지',2,['lo','동작'],[
 ['','들어가기',2.600,[.6,1.600],t=>{const x=false,a=.7,k=x?1-S(t,a,.42,1):S(t,a,.42,1);push(k,()=>list({r:{0:{p:x?0:pr(t,a),n:x?'':'3'}}}),()=>room({pb:x?pr(t,a):0}));x?hit(28,79,t,a):hit(210,195,t,a)}],
 ['x','나가기',2.600,[.6,1.600],t=>{const x=true,a=.7,k=x?1-S(t,a,.42,1):S(t,a,.42,1);push(k,()=>list({r:{0:{p:x?0:pr(t,a),n:x?'':'3'}}}),()=>room({pb:x?pr(t,a):0}));x?hit(28,79,t,a):hit(210,195,t,a)}],
 ['n','새 메시지 도착',3.200,[.8,2.200],t=>{const a=.9,k=S(t,a,.5,.88),j=t>a;list({r:{0:{dy:92*k},1:{dy:92*k},2:Object.assign({dy:-184*k,n:j?'1':'',k:S(t,a+.2,.35,.5)},j?{s:SAY(T('{n}[아] 나 연습 끝났어!')),tm:T('방금')}:{})}})}]]);
/* 메시지: 한 모션. 고른 동작에 따라 이어 그림 */
V(2,'translate','메시지',3.200,'번역 단추, 원문, 점선, 번역문|단추를 누르면 말풍선이 아래로 늘어나며 점선 밑에 보라색 번역문이 나타남 (다시 누르면 원문만)|원문|원문과 번역문',2,t=>{switch((K.O.opt||{})['jn_bu-chat-translate']){
case 'bu-chat-copy':{const a=1.200,b=1.900,k=S(t,a,.3,.7)*(1-E(t,b+.05,.15)),R=room({}),y=(R[5]||700)-28;if(k>0){G({a:c01(k*1.500),s:.8+.2*k,x:110,y},()=>K.shade(18,4,'rgba(0,0,0,.16)',()=>lb(()=>rr(68,y-22,86,44,12,W))));G({a:c01(k*1.500)},()=>{ib('copy',90,y,17);tl(T('복사'),105,y+5.500,15,400,TX)})}touch(150,y+50,IO(t,a-.5,a+.1,.12));hit(111,y,t,b);break}
default:{const x=opt('dir')==='x',a=.8,k=x?1-S(t,a,.35,1):S(t,a,.4,.9);const o={x:SAY(T('{n}~!\n점심 맛있게 먹어')),f:1,tr:BA.say(T('Jin'),T('{n}~!\nEnjoy your lunch')),tk:k,tb:pr(t,a),tm:T('오후 01:01')};room({m:[DM()[0],o,{me:1,x:'What are you having for lunch today?',f:1,tm:T('오후 01:02')},{p:1,f:1,tm:T('오후 02:30')}]});hit(222,(x?390:436)-(x?0:0),t,a);}}},K.one('jn_bu-chat-translate',['bu-chat-translate','bu-chat-copy'],[D([.7,1.700],{opts:[DIR('번역 보기','원문만 보기')]}),
 D([1.100,2.500])]));
K.acts('jn_bu-chat-translate',[['bu-chat-translate','번역 화면 전환'],['bu-chat-copy','메시지 복사']],{'bu-chat-translate':{dur:3.2,parts:[0.7,1.7],box:[393,852],spec:{"el":"번역 단추, 원문, 점선, 번역문","steps":"단추를 누르면 말풍선이 아래로 늘어나며 점선 밑에 보라색 번역문이 나타남 (다시 누르면 원문만)","enter":"원문","hold":"","exit":"원문과 번역문"},rl:null,ond:0,poster:null,k:["dir:,x","ly:,bg,ph,tx,ui"]},
'bu-chat-copy':{dur:2.8,parts:[1.1,2.5],box:[393,852],spec:{"el":"말풍선, 복사 단추, 알림 글","steps":"길게 누르면 복사 단추가 튀어나오고 누르면 알림이 나옴","enter":"대화방","hold":"","exit":"복사 알림"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
/* 예전에 따로 있던 모션: 이어서 목록에 들어 있으면 이 모션의 같은 내용으로 바꿈 */
const MV=(talk,o)=>['bu-chat-talk',Object.assign({talk},o)];
Object.assign(K.MOVE,{
 'bu-chat-bubble':o=>MV([o.m==='me'?R('b1','me','x','저도 같이 걷고 싶어요💜'):R('b1','a','x','오늘도 {n}[이가] 있어서 행복해💜')],{tty:'x'}),
 'bu-chat-burst':()=>MV([R('b1','a','x','{n}[아]!!'),R('b2','a','x','나 지금 카페 왔는데'),R('b3','a','x','여기 라테가 진짜 맛있어'),R('b4','a','p',null,{n:1})]),
 'bu-chat-send':()=>MV([R('b1','me','x','빨리 보고싶어요~')]),
 'bu-chat-new':()=>['bu-chat-open',{lo:'n'}],
 'bu-chat-open':o=>o.dir==='x'?['bu-chat-open',{lo:'x'}]:null,
 'bu-media-photo':()=>MV([R('b1','a','x','이거 봐 봐'),R('b2','a','p',null,{n:1})]),
 'bu-media-voice':()=>MV([R('b1','a','x','자기 전에 들어 봐'),R('b2','a','d',null,{d:7})]),
 'bu-media-view':o=>o.dir==='x'?['bu-media-view',{vw:'x'}]:null,
 'bu-media-swipe':()=>['bu-media-view',{vw:'s'}],
 'bu-media-control':()=>['bu-media-video',{vd:'c'}],
 'bu-chat-name':()=>MV([R('b1','a','x','{n}[아]~!'),R('b2','a','x','오늘 하루도 {n} 덕분에 힘났어')]),
 'bu-chat-sticker':()=>MV([R('b1','a','e','🫶')]),
});
})();

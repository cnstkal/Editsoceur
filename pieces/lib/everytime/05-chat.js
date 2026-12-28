/* 05 채팅 목록, 대화방 진입, 메시지, 쪽지, 알림 */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,tw,touch,roll,shade}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm,sh}=IG,{q,ph,hit,pr,seq,AP,tr,up,push,ib,toast,hom,over}=FO,{W,RED,INK,SB,MD,LN,CY,YL,GY,V,F,logo,app,face,bg,line,card,head,num,nav,chips,btn,stars,para,SCH,FB,PS,row,CM,ch,cmt,bar,BL,CW,GX,HR,cell,grid,emo,splash,home,hcard,BD,boards,wbtn,list,post,write,tt,LC,lrow,add,lec,rate,RM,rcard,chats,DM,msg,mh,mw,room,note,meal,seat,bus,IT,shop,item,me,AL,ban,alarm}=EV,D=(p,o)=>Object.assign({parts:p},o);
const KD=seg('n','알림 종류',[['','새 댓글'],['l','HOT 게시판'],['m','채팅'],['n','쪽지'],['t','학사일정']]);
/* 채팅·알림: 한 모션. 고른 동작에 따라 이어 그림 */
V(5,'list','채팅·알림',2.400,'참여 중인 채팅, 그룹 채팅 칸, 실명·닉네임 표시|칸이 위에서부터 차례로 올라옴|빈 화면|채팅 탭',3,t=>{switch((K.O.opt||{})['jn_ev-chat-list']){
case 'ev-chat-open':{const x=opt('dir')==='x',a=.7,k=x?1-S(t,a,.42,1):S(t,a,.42,1);push(k,()=>chats({p:x?0:pr(t,a),un:x?'':'2'}),()=>room({pb:x?pr(t,a):0}));x?hit(29,81,t,a):hit(190,238,t,a);break}
case 'ev-chat-receive':{const m=opt('m'),L=DM();if(m==='p')L.push({n:T('솜사탕'),p:2,d:'11:58',k:S(t,.7,.42,.7)});else{L.push({n:T('솜사탕'),x:T('저 지금 도착했어요!'),k:S(t,.7,.42,.7)});if(m!=='1')L.push({x:T('파란 우산 들고 있어요 ☂️'),d:'11:58',k:S(t,1.800,.42,.7)})}room({m:L.filter(e=>e.k==null||e.k>.01)});break}
case 'ev-chat-send':{const a=.5,s=T('네! 금방 갈게요~'),y=ty(t,1,s,10),b=y.end+.4;K.at('send',b);const k=S(t,a,.4,1),n=S(t,b+.03,.4,.7),L=DM();if(n>.01)L.push({me:1,x:s,d:'11:59',k:n});room({m:L,b:lerp(778,KT-52,k),kb:k>.01,s:t<b?y.s:'',cu:t>a?t:null,ps:pr(t,b)});kb(k,y);hit(180,800,t,a);hit(361,KT-30,t,b);break}
case 'ev-chat-list-new':{const a=.7,j=t>a;chats({un:j?'1':'',nk:S(t,a+.05,.35,.5),ls:j?T('저 지금 도착했어요!'):T('학생회관 앞에서 만나요'),ld:j?T('방금'):T('36분 전')});break}
case 'ev-chat-note':{const k=S(t,.7,.45,.95);note({k,nw:1-E(t,1.800,.6)});break}
case 'ev-chat-push':{const e=AL()[opt('n')||'c'],k=S(t,.5,.5,.85)*(1-E(t,2.700,.35)),j=t>.6;home({n:j?'3':'2',bd:1+.35*Math.max(0,1-Math.abs((t-.75)/.18))});ban(k,e);break}
case 'ev-chat-push-open':{const a=1.200,b=S(t,.2,.5,.85)*(1-E(t,a+.05,.25)),L=CM();L.push({n:T('익명')+'4',x:T('지금도 나눠주고 있어?'),d:T('방금'),nw:1-E(t,a+1.200,.5)});push(S(t,a+.05,.42,1),()=>home({n:'3'}),()=>post({cs:L,c:10}));ban(b,AL().c,{p:pr(t,a)});hit(200,96,t,a);break}
case 'ev-chat-alarm':{const a=.6;push(S(t,a,.42,1),()=>home({pt:{1:pr(t,a)}}),()=>alarm({ap:seq(t,a+.12,.05)}));hit(317,98,t,a);break}
default:{return chats({ap:seq(t,.25,.06),un:'1',nk:S(t,.9,.35,.5)});}}},K.one('jn_ev-chat-list',['ev-chat-list','ev-chat-open','ev-chat-receive','ev-chat-send','ev-chat-list-new','ev-chat-note','ev-chat-push','ev-chat-push-open','ev-chat-alarm'],[D([1.200,1.900]),
 D([.6,1.600],{opts:[DIR('들어가기','나가기')]}),
 D([.6,2.600],{opts:[seg('m','메시지',[['','두 개 연속'],['1','한 개'],['p','사진']])]}),
 D([.4,4.100]),
 D([.6,1.600]),
 D([.7,1.800]),
 D([.8,2.600],{opts:[KD]}),
 D([.7,2.200]),
 D([1.300,2.100])]));
K.acts('jn_ev-chat-list',[['ev-chat-list','채팅 목록 등장'],['ev-chat-open','채팅방 진입'],['ev-chat-receive','새 메시지 수신'],['ev-chat-send','메시지 보내기'],['ev-chat-list-new','목록에 새 메시지 도착'],['ev-chat-note','쪽지 수신'],['ev-chat-push','알림 수신'],['ev-chat-push-open','알림 눌러 글로 가기'],['ev-chat-alarm','알림 목록 진입']],{'ev-chat-list':{dur:2.4,parts:[1.2,1.9],box:[393,852],spec:{"el":"참여 중인 채팅, 그룹 채팅 칸, 실명·닉네임 표시","steps":"칸이 위에서부터 차례로 올라옴","enter":"빈 화면","hold":"","exit":"채팅 탭"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'ev-chat-open':{dur:2.6,parts:[0.6,1.6],box:[393,852],spec:{"el":"채팅 줄, 대화방","steps":"줄을 누르면 대화방이 옆에서 밀려 들어옴 (나갈 때는 반대로)","enter":"채팅 목록","hold":"","exit":"대화방"},rl:null,ond:0,poster:null,k:["dir:,x","ly:,bg,ph,tx,ui"]},
'ev-chat-receive':{dur:3.4,parts:[0.6,2.6],box:[393,852],spec:{"el":"얼굴, 이름, 말풍선, 시간","steps":"상대 메시지가 톡 튀어나오며 앞 대화 아래에 붙음","enter":"대화방","hold":"","exit":"새 메시지"},rl:null,ond:0,poster:null,k:["m:,1,p","ly:,bg,ph,tx,ui"]},
'ev-chat-send':{dur:4.8,parts:[0.4,4.1],box:[393,852],spec:{"el":"입력칸, 키보드, 빨간 말풍선","steps":"글을 쓰고 보내면 빨간 말풍선이 오른쪽에 붙음","enter":"대화방","hold":"","exit":"보낸 메시지"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'ev-chat-list-new':{dur:2.4,parts:[0.6,1.6],box:[393,852],spec:{"el":"채팅 줄, 안 읽은 숫자","steps":"마지막 메시지가 바뀌고 빨간 숫자가 톡 튀어나옴","enter":"채팅 목록","hold":"","exit":"안 읽은 숫자"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'ev-chat-note':{dur:2.6,parts:[0.7,1.8],box:[393,852],spec:{"el":"받은 쪽지, 보낸 쪽지","steps":"새 쪽지가 맨 위로 밀고 들어오며 잠깐 옅은 초록으로 표시됨","enter":"쪽지 화면","hold":"","exit":"새 쪽지"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'ev-chat-push':{dur:3.4,parts:[0.8,2.6],box:[393,852],spec:{"el":"앱 아이콘, 제목, 내용, 시간","steps":"위에서 내려와 잠시 머문 뒤 위로 올라감. 종의 숫자도 올라감","enter":"홈","hold":"","exit":"알림"},rl:null,ond:0,poster:null,k:["n:,l,m,n,t","ly:,bg,ph,tx,ui"]},
'ev-chat-push-open':{dur:3,parts:[0.7,2.2],box:[393,852],spec:{"el":"알림, 글 상세","steps":"알림을 누르면 위로 올라가며 그 글이 옆에서 열림","enter":"홈의 알림","hold":"","exit":"댓글이 달린 글"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'ev-chat-alarm':{dur:2.6,parts:[1.3,2.1],box:[393,852],spec:{"el":"종 단추, 알림 줄","steps":"종을 누르면 알림 화면이 들어오고 알림이 차례로 나타남","enter":"홈","hold":"","exit":"알림 화면"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();

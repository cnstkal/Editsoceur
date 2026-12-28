/* 02 게시판 목록, 글 목록, 글 상세, 글 쓰기·등록, 댓글, 추천 */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,tw,touch,roll,shade}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm,sh}=IG,{q,ph,hit,pr,seq,AP,tr,up,push,ib,toast,hom,over}=FO,{W,RED,INK,SB,MD,LN,CY,YL,GY,V,F,logo,app,face,bg,line,card,head,num,nav,chips,btn,stars,para,SCH,FB,PS,row,CM,ch,cmt,bar,BL,CW,GX,HR,cell,grid,emo,splash,home,hcard,BD,boards,wbtn,list,post,write,tt,LC,lrow,add,lec,rate,RM,rcard,chats,DM,msg,mh,mw,room,note,meal,seat,bus,IT,shop,item,me,AL,ban,alarm}=EV,D=(p,o)=>Object.assign({parts:p},o);
/* 작성 화면이 내려가며 목록이 드러남 */
const push0=(k,A,B)=>{const u=c01(k);if(u>0)B();if(u<1)G({dy:u*852},()=>clip(0,0,393,852,0,A))};
/* 게시판: 한 모션. 고른 동작에 따라 이어 그림 */
V(2,'boards','게시판',2.400,'내가 쓴 글·HOT 게시판, 즐겨찾기 핀, 게시판 이름, N 표시|줄이 위에서부터 짧은 간격으로 올라오며 나타남|빈 화면|게시판 탭',3,t=>{switch((K.O.opt||{})['jn_ev-board-boards']){
case 'ev-board-list':{const a=.7;push(S(t,a,.42,1),()=>boards({r:{0:pr(t,a)}}),()=>list({ap:seq(t,a+.12,.05)}));hit(120,363,t,a);break}
case 'ev-board-post':{const x=opt('dir')==='x',a=.7,k=x?1-S(t,a,.42,1):S(t,a,.42,1);push(k,()=>list({r:{0:x?0:pr(t,a)}}),()=>post({pb:x?pr(t,a):0}));x?hit(29,81,t,a):hit(180,196,t,a);break}
case 'ev-board-write-open':{const x=opt('dir')==='x',a=.7,k=x?1-S(t,a,.42,1):S(t,a,.45,1);up(k,()=>list({pw:x?0:pr(t,a)}),()=>write({pb:x?pr(t,a):0}));x?hit(29,81,t,a):hit(196,796,t,a);break}
case 'ev-board-write':{const s=opt('m')==='s',A=T('도서관 자리 남았어?'),B=T('지금 가면 앉을 수 있나'),ya=ty(t,.7,A,11),b0=ya.end+.35,yb=ty(t,b0,B,12),c=s?.7:yb.end+.45,k=S(t,c+.05,.42,1);if(!s)K.at('send',c);const n=S(t,c+.35,.5,.92),P=PS();push0(k,()=>write({a:s?A:ya.s,b:s?B:t>b0-.1?yb.s:'',f:s||t>b0-.1?'b':'a',cu:s?null:t,po:pr(t,c),y:lerp(K.kby(KT-46),774,s?1:E(t,c,.25)),kb:!s&&t<c}),()=>list({p:n>.01?[{t:A,x:B,l:0,c:0,w:T('방금'),k:n,nw:1-E(t,c+1.300,.8)}].concat(P):P}));if(!s)kb(1-S(t,c,.35,1),t>b0-.1?yb:ya);hit(352,81,t,c);break}
case 'ev-board-like':{const m=opt('m2'),a=.8,k=S(t,a+.05,.4,.45),p=Math.max(0,1-Math.abs((t-a-.22)/.18)),on=t>a+.05;if(m==='c'){const L=CM();L[2].o={on,p:pr(t,a),pop:p};post({cs:L});hit(314,583,t,a)}else if(m==='s'){post({sc:on?Math.max(.6,k):0,ps:pr(t,a),spop:p,sv:on?1:0});hit(317,313,t,a)}else{post({on:on?Math.max(.6,k):0,p:pr(t,a),pop:p,l:on?33:32});hit(76,313,t,a)}break}
case 'ev-board-comment':{const r=opt('m3')==='r',a=.7,k=S(t,a,.45,.95),L=CM().slice(0,r?1:3),n=r?{n:T('익명(글쓴이)'),me:1,re:1,x:T('학생증 챙겨서 가 확인한대!!'),d:T('방금')}:{n:T('익명')+'4',x:T('지금도 나눠주고 있어?'),d:T('방금')};if(k>.01)L.push(Object.assign(n,{k,nw:1-E(t,a+1,.7)}));if(r)L.push(CM()[2]);post({cs:L,c:t>a+.05?10:9,cpop:Math.max(0,1-Math.abs((t-a-.2)/.18))});break}
case 'ev-board-comment-send':{const a=.5,s=T('나도 지금 간다!!'),y=ty(t,1,s,10),b=y.end+.4;K.at('send',b);const k=S(t,a,.4,1)*(1-S(t,b+.1,.4,1)),n=S(t,b+.15,.45,.95),L=CM();if(n>.01)L.push({n:T('익명')+'4',x:s,d:T('방금'),k:n});post({cs:L,s:lerp(0,lerp(205,20,c01((t-b)*3)),Math.max(k,n)),b:lerp(768,KT-58,k),kb:k>.01,tx:t>a&&t<b?y.s:'',cu:t>a+.2&&t<b?t:null,pq:pr(t,b),c:n>.1?10:9});kb(k,y);hit(180,800,t,a);hit(361,KT-30,t,b);break}
default:{return boards({ap:seq(t,.25,.04)});}}},K.one('jn_ev-board-boards',['ev-board-boards','ev-board-list','ev-board-post','ev-board-write-open','ev-board-write','ev-board-like','ev-board-comment','ev-board-comment-send'],[D([1.200,1.900]),
 D([1.500,2.300]),
 D([.6,1.600],{opts:[DIR('들어가기','나가기')]}),
 D([.6,1.700],{opts:[DIR('열기','닫기')]}),
 D([.4,6.500],{opts:[seg('m','길이',[['','처음부터 쓰기'],['s','등록만']])]}),
 K.ren(D([.7,1.500],{opts:[seg('m','누를 것',[['','글 공감'],['s','스크랩'],['c','댓글 공감']])]}),{"m":"m2"}),
 K.ren(D([.7,1.700],{opts:[seg('m','종류',[['','댓글'],['r','대댓글']])]}),{"m":"m3"}),
 D([.4,4.200])]));
K.acts('jn_ev-board-boards',[['ev-board-boards','게시판 목록 등장'],['ev-board-list','글 목록 등장'],['ev-board-post','글 상세 화면 전환'],['ev-board-write-open','글 작성 화면 전환'],['ev-board-write','글 쓰고 등록'],['ev-board-like','추천 버튼 반응'],['ev-board-comment','새 댓글 등장'],['ev-board-comment-send','내 댓글 쓰기']],{'ev-board-boards':{dur:2.4,parts:[1.2,1.9],box:[393,852],spec:{"el":"내가 쓴 글·HOT 게시판, 즐겨찾기 핀, 게시판 이름, N 표시","steps":"줄이 위에서부터 짧은 간격으로 올라오며 나타남","enter":"빈 화면","hold":"","exit":"게시판 탭"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'ev-board-list':{dur:2.8,parts:[1.5,2.3],box:[393,852],spec:{"el":"게시판 이름, 정렬, 글 줄","steps":"게시판을 누르면 목록 화면이 옆에서 들어오고 글이 차례로 나타남","enter":"게시판 탭","hold":"","exit":"자유게시판 글 목록"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'ev-board-post':{dur:2.6,parts:[0.6,1.6],box:[393,852],spec:{"el":"글 줄, 글 상세, 댓글","steps":"줄을 누르면 상세 화면이 옆에서 밀려 들어옴 (나갈 때는 반대로)","enter":"글 목록","hold":"","exit":"글 상세"},rl:null,ond:0,poster:null,k:["dir:,x","ly:,bg,ph,tx,ui"]},
'ev-board-write-open':{dur:2.6,parts:[0.6,1.7],box:[393,852],spec:{"el":"글 쓰기 단추, 작성 화면","steps":"단추를 누르면 작성 화면이 아래에서 올라옴 (닫으면 내려감)","enter":"글 목록","hold":"","exit":"글 쓰기"},rl:null,ond:0,poster:null,k:["dir:,x","ly:,bg,ph,tx,ui"]},
'ev-board-write':{dur:7.6,parts:[0.4,6.5],box:[393,852],spec:{"el":"제목, 본문, 완료 단추, 새 글","steps":"제목과 본문을 쓰고 완료를 누르면 화면이 내려가고 새 글이 맨 위로 밀고 들어옴","enter":"글 쓰기","hold":"","exit":"맨 위의 새 글"},rl:null,ond:0,poster:null,k:["m:,s","ly:,bg,ph,tx,ui"]},
'ev-board-like':{dur:2.4,parts:[0.7,1.5],box:[393,852],spec:{"el":"공감 단추, 숫자","steps":"누르면 엄지가 빨갛게 바뀌며 톡 튀고 숫자가 하나 올라감. 스크랩은 노란 책갈피","enter":"누르기 전","hold":"","exit":"누른 뒤"},rl:null,ond:0,poster:null,k:["m2:,s,c","ly:,bg,ph,tx,ui"]},
'ev-board-comment':{dur:2.6,parts:[0.7,1.7],box:[393,852],spec:{"el":"얼굴, 익명 번호, 댓글, 시간, 댓글 수","steps":"새 댓글이 아래에서 올라오며 자리를 넓히고 잠깐 옅은 빨강으로 표시됨. 댓글 수도 올라감","enter":"댓글 목록","hold":"","exit":"새 댓글"},rl:null,ond:0,poster:null,k:["m3:,r","ly:,bg,ph,tx,ui"]},
'ev-board-comment-send':{dur:5,parts:[0.4,4.2],box:[393,852],spec:{"el":"익명 체크, 입력칸, 키보드, 종이비행기","steps":"댓글을 쓰고 보내면 키보드가 내려가고 댓글이 맨 아래에 붙음","enter":"글 상세","hold":"","exit":"내 댓글"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();

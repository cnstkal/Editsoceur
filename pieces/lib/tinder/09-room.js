/* 09 대화방 */
(function(){
const {O,lerp,E,S,IO,T,G,clip,rr,cir,line,grad,shade,tw,wrap,press,touch}=K,{c01,opt,lb,lp,lt,lu,seg,cut,push,ty,kb,ask,DIR,KT,tl,tm}=IG,{W,RD,WN,HT,GN,BL,PU,YL,GD,FG,dk,bgc,cd,ik,sb,LN,f2,bg,gr,V,F,hit,pr,seq,AP,tr,para,pm,q,ib,flame,app,vb,por,av,PP,pp,glass,btn,rb,BX,BRR,BI,BY0,acts,NX,nav,SM,stamp,card,deck,topb,sw,chk,rows,head,sheet,toast,tst,spin,cur,chip,chipw,detail,match,spark,EM,LK,BLR,likes,EX,explore,CL,list,MT,room,TR,me,GX,GY,edit,slid,disc,FT,PRC,tier,sub}=TD,D=(p,o)=>Object.assign({dk:1,parts:p},o),mix=(k,A,B)=>{const u=c01(k);if(u<1)A();if(u>0)G({a:K.ts(u)},B)},up=(k,A,B)=>{const u=k>.997?1:c01(k);if(u<1)A();if(u>0)G(K.go(u,852,'dy'),()=>clip(0,0,393,852,0,B))};
const BY=KT-62,B0=774,TX=()=>T('좋아요! 토요일 오후 어때요?');
/* 대화방: 한 모션. 고른 동작에 따라 이어 그림 */
V(9,'send','대화방',4.800,'키보드, 내 말풍선, 전송 상태|글을 쓰고 보내면 입력칸에서 말풍선이 올라오고 보내는 중 → 보냄 → 읽음으로 바뀜|대화방|보낸 말풍선',1,t=>{switch((K.O.opt||{})['jn_td-chat-send']){
case 'td-chat-receive':{const b=1.700,n=S(t,b,.4,.7),L=MT();room({m:L.slice(0,2).concat(n>.01?[[0,L[2][1],n]]:[]),ty:IO(t,.4,b,.15),t});break}
case 'td-chat-heart':{const a=.8,k=S(t,a+.05,.45,.45),M=MT().map((m,i)=>i===3?[m[0],m[1],1,k]:m),y=740;room({m:M});for(let i=0;i<5;i++){const u=c01((t-a-.05-i*.05)/.8);if(u>0&&u<1)G({a:1-u},()=>lu(()=>q('heart',170+(i-2)*22*u,y-60*u-i*4,13,HT,{f:HT,w:1})))}touch(150,y,Math.max(IO(t,a-.2,a-.1,.06),IO(t,a,a+.1,.06)));break}
case 'td-chat-gif':{const p=opt('m')==='p',a=.6,b=1.900,k=S(t,a+.05,.45,1)*(1-E(t,b+.12,.28)),n=S(t,b+.25,.45,.75),G4=['👋','😂','🥳','😍','🐶','☕️'];room({m:MT().slice(0,3).concat(t>b?[[1,p?1:{g:G4[0]},n]]:[]),pi:p?pr(t,a):0,pg:p?0:pr(t,a),t,st:t>b+1?T('보냄'):null});sheet(k,430,y=>{lb(()=>rr(16,y+26,361,44,22,cd()));lu(()=>q('find',38,y+48,18,sb()));tl(p?T('최근 사진'):T('GIF 검색'),56,y+53.500,16,400,sb());G4.forEach((e,i)=>{const x=16+(i%2)*184.500,Y=y+84+Math.floor(i/2)*118;G({s:1-.05*(i===0?pr(t,b):0),x:x+88,y:Y+54},()=>{if(p)por(i,x,Y,176.500,110,16,{n:1});else{por(i,x,Y,176.500,110,16,{n:2});G({r:.12*Math.sin(t*6+i),s:1+.1*Math.sin(t*8+i),x:x+88,y:Y+55},()=>tm(e,x+88,Y+74,56,400))}})})});hit(p?90:37,801,t,a);hit(104,560,t,b);break}
case 'td-chat-profile':{const a=.7,k=S(t,a+.05,.48,1);up(k,()=>room({m:MT(),pp:pr(t,a)}),()=>detail(2,{ap:seq(t,a+.25,.06),act:0,u:t}));IG.bar(k>.5?W:ik());hit(196.500,96,t,a);break}
case 'td-chat-menu':{const a=.8;room({m:MT(),pm:pr(t,a)});sheet(S(t,a+.05,.45,1),342,y=>{AP(seq(t,a+.12,.06),0,()=>tl(T('안전 도구'),20,y+48,20,800));rows(y+66,[['bell',T('알림 끄기')],['x',T('매치 취소')],['flag',T('신고하기'),{red:1}],['shield',T('안전 센터')]],{ap:seq(t,a+.18,.05)})});hit(356,85,t,a);break}
case 'td-chat-check':{const a=.7,b=2.300,s=T('진짜 답장 안 하네 별로다'),y=ty(9,0,s,12);room({m:MT().slice(0,2),b:BY,s:t<b+.35?s:'',on:t,ps:pr(t,a)});kb(1,{});ask(t,{ti:T('정말 이 메시지를 보내시겠어요?'),bd:T('상대가 불쾌하게 느낄 수 있는 표현이 있어요.'),bs:[[T('그대로 보내기'),''],[T('고치기'),'b']]},a+.15,b,1);hit(356,BY+27,t,a);break}
default:{const a=.5,b=2.900,k=S(t,a,.4,1),y=ty(t,1,TX(),10),n=S(t,b+.05,.4,.75);room({m:MT().concat(t>b?[[1,TX(),n]]:[]),b:lerp(B0,BY,k),s:t<b?y.s:'',on:k>.5?t:null,ps:pr(t,b),st:t<b+.1?null:t<b+.6?T('보내는 중'):t<b+1.200?T('보냄'):T('읽음')});kb(k,y);hit(240,B0+27,t,a);hit(356,BY+27,t,b);}}},K.one('jn_td-chat-send',['td-chat-send','td-chat-receive','td-chat-heart','td-chat-gif','td-chat-profile','td-chat-menu','td-chat-check'],[{parts:[.4,4.300]},
 {parts:[.4,2.700]},
 {parts:[.6,1.900]},
 {parts:[1.100,3.300],opts:[seg('m','종류',[['','GIF'],['p','사진']])]},
 {parts:[1.500,2.200]},
 {parts:[1.500,2.400]},
 {parts:[.6,2.900]}]));
K.acts('jn_td-chat-send',[['td-chat-send','메시지 보내기'],['td-chat-receive','입력 중·받은 메시지'],['td-chat-heart','메시지에 하트'],['td-chat-gif','GIF·사진 보내기'],['td-chat-profile','대화방에서 프로필 보기'],['td-chat-menu','대화 메뉴'],['td-chat-check','보내기 전 확인']],{'td-chat-send':{dur:4.8,parts:[0.4,4.3],box:[393,852],spec:{"el":"키보드, 내 말풍선, 전송 상태","steps":"글을 쓰고 보내면 입력칸에서 말풍선이 올라오고 보내는 중 → 보냄 → 읽음으로 바뀜","enter":"대화방","hold":"","exit":"보낸 말풍선"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'td-chat-receive':{dur:3.2,parts:[0.4,2.7],box:[393,852],spec:{"el":"점 세 개, 받은 말풍선","steps":"점이 움직이다가 말풍선이 톡 나타남","enter":"대화방","hold":"","exit":"받은 말풍선"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'td-chat-heart':{dur:2.4,parts:[0.6,1.9],box:[393,852],spec:{"el":"말풍선, 작은 하트","steps":"받은 말풍선을 두 번 누르면 하트가 튀어나와 붙음","enter":"말풍선","hold":"","exit":"하트가 붙은 말풍선"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'td-chat-gif':{dur:3.8,parts:[1.1,3.3],box:[393,852],spec:{"el":"고르기 판, 보낸 GIF나 사진","steps":"단추를 눌러 고르면 말풍선 자리로 들어감","enter":"대화방","hold":"","exit":"보낸 GIF"},rl:null,ond:0,poster:null,k:["m:,p","ly:,bg,ph,tx,ui"]},
'td-chat-profile':{dur:2.6,parts:[1.5,2.2],box:[393,852],spec:{"el":"위쪽 사진, 프로필","steps":"이름을 누르면 상대 프로필이 아래에서 올라옴","enter":"대화방","hold":"","exit":"프로필"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'td-chat-menu':{dur:2.8,parts:[1.5,2.4],box:[393,852],spec:{"el":"아래 메뉴","steps":"점 세 개를 누르면 알림 끄기·매치 취소·신고가 올라옴","enter":"대화방","hold":"","exit":"메뉴"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'td-chat-check':{dur:3.4,parts:[0.6,2.9],box:[393,852],spec:{"el":"확인 창, 지워지는 글","steps":"거친 말이 있으면 정말 보낼지 묻고, 고치기를 누르면 다시 쓸 수 있음","enter":"쓴 글","hold":"","exit":"다시 쓰는 칸"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();

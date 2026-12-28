/* 07 교체용 부품 (바탕 없이 하나씩) */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,tw,touch,roll,shade}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm,sh}=IG,{q,ph,hit,pr,seq,AP,tr,up,push,ib,toast,hom,over}=FO,{W,RED,INK,SB,MD,LN,CY,YL,GY,V,F,logo,app,face,bg,line,card,head,num,nav,chips,btn,stars,para,SCH,FB,PS,row,CM,ch,cmt,bar,BL,CW,GX,HR,cell,grid,emo,splash,home,hcard,BD,boards,wbtn,list,post,write,tt,LC,lrow,add,lec,rate,RM,rcard,chats,DM,msg,mh,mw,room,note,meal,seat,bus,IT,shop,item,me,AL,ban,alarm}=EV,D=(p,o)=>Object.assign({parts:p},o);
const seat2=u=>{const y=116,k=c01(u),r=[T('중앙도서관 1열람실'),320,241],n=String(Math.round(r[1]-r[2]*k)),z=T('석 남음');card(10,y,373,74,12);tl(r[0],26,y+31,14,700,INK);tl(z,367-tw(z,13,400),y+31,13,400,INK);tl(n,365-tw(z,13,400)-tw(n,16,800),y+31,16,800,INK);lu(()=>{rr(26,y+48,341,6,3,'#efefef');rr(26,y+48,341*r[2]/r[1]*k,6,3,'#fbaa68')})};
const pop=(t,a,x,y,f)=>{const k=S(t,a,.45,.68);if(k>0)G({a:c01(k*1.600),s:.75+.25*k,x,y},f)};
/* 교체용 부품: 한 모션. 고른 동작에 따라 이어 그림 */
F('logo','교체용 부품',[260,220],2.400,'반원 입, 점, 빨간 바늘|입이 그려지고 점과 바늘이 튀어나옴',t=>{switch((K.O.opt||{})['jn_ev-asset-logo']){
case 'ev-asset-icon':{return pop(t,.2,85,85,()=>app(85,85,124));break}
case 'ev-asset-post':{return pop(t,.2,196,81,()=>hcard(PS()[opt('n')==='2'?0:1],10,{n:T('익명')}));break}
case 'ev-asset-comment':{const c=CM()[+(opt('n2')||0)];pop(t,.2,196,57,()=>{lb(()=>rr(4,1,385,112,10,W));cmt(c,3,{nl:1})});break}
case 'ev-asset-like':{const s=opt('m')==='s',a=.8,on=t>a+.05,n=s?T('스크랩'):T('공감')+' '+(on?4:3),w=tw(n,22,700)+34,p=Math.max(0,1-Math.abs((t-a-.2)/.18)),x=90-w/2;G({s:1-.06*pr(t,a),x:90,y:40},()=>{lu(()=>G({s:1+.35*p,x:x+12,y:40},()=>q(s?'esvg':'eupg',x+12,40,24,on?(s?'#ffc400':RED):'#d6d6d6')));tl(n,x+34,47.800,22,700,on?(s?'#ffc400':RED):'#a6a6a6')});break}
case 'ev-asset-block':{const b=BL()[+(opt('n3')||0)];pop(t,.2,50,65,()=>G({s:1.150,x:50,y:65},()=>cell(b[0],b[1],b[2],14,11,72,108)));break}
case 'ev-asset-table':{return grid({y:4,k:i=>S(t,.3+i*.08,.4,.72)});break}
case 'ev-asset-lecture':{return pop(t,.2,196,60,()=>{lb(()=>rr(4,2,385,116,12,W));clip(4,2,385,113,12,()=>lrow(LC()[0],2))});break}
case 'ev-asset-stars':{lb(()=>rr(6,2,381,146,12,W));rate(E(t,.3,1.100),26,34,1);break}
case 'ev-asset-room':{return pop(t,.2,196,64,()=>rcard(RM()[opt('n')==='2'?1:0],10));break}
case 'ev-asset-bubble':{const me=opt('m2')!=='o',m=me?{me:1,x:T('네! 금방 갈게요~')}:{n:T('솜사탕'),x:T('저 지금 도착했어요!')};G({dx:me?-154:0},()=>pop(t,.2,me?379:56,me?62:40,()=>msg(m,me?25:15)));break}
case 'ev-asset-alarm':{return G({dy:-46},()=>ban(S(t,.2,.5,.85),AL()[opt('n4')||'c']));break}
case 'ev-asset-tabs':{return G({dy:-766},()=>nav(Math.min(4,Math.floor(Math.max(0,t-.4)/.5)),{n:'1'}));break}
case 'ev-asset-input':{return G({dy:-6},()=>{const y=ty(t,.4,T('나도 지금 간다!!'),10);clip(0,8,393,60,0,()=>bar(14,{s:y.s,on:t,kb:1}))});break}
case 'ev-asset-seat':{return clip(0,0,393,90,0,()=>G({dy:-108},()=>seat2(E(t,.3,1))));break}
default:{return logo(130,115,190,{k:E(t,.2,.55),d:S(t,.6,.4,.5),n:S(t,.65,.5,.6),r:-2.600*(1-S(t,.65,.7,.55))});}}},K.one('jn_ev-asset-logo',['ev-asset-logo','ev-asset-icon','ev-asset-post','ev-asset-comment','ev-asset-like','ev-asset-block','ev-asset-table','ev-asset-lecture','ev-asset-stars','ev-asset-room','ev-asset-bubble','ev-asset-alarm','ev-asset-tabs','ev-asset-input','ev-asset-seat'],[D([1.300,1.900]),
 D([.7,1.600]),
 D([.7,1.700],{opts:[seg('n','글',[['','도서관 꿀팁'],['2','야식행사']])]}),
 K.ren(D([.7,1.700],{opts:[seg('n','댓글',[['','익명1'],['1','글쓴이 대댓글'],['2','익명3']])]}),{"n":"n2"}),
 D([.7,1.400],{opts:[seg('m','단추',[['','공감'],['s','스크랩']])]}),
 K.ren(D([.7,1.600],{opts:[seg('n','강의',[['','빨강'],['1','노랑'],['2','초록'],['3','파랑'],['4','보라'],['5','주황']])]}),{"n":"n3"}),
 D([1.400,2.300]),
 D([.7,1.700]),
 D([.4,1.900]),
 D([.7,1.700],{opts:[seg('n','방',[['','실명 방'],['2','닉네임 방']])]}),
 K.ren(D([.7,1.600],{opts:[seg('m','누구',[['','내 말풍선'],['o','상대 말풍선']])]}),{"m":"m2"}),
 K.ren(D([.7,2],{opts:[seg('n','종류',[['','새 댓글'],['l','HOT 게시판'],['m','채팅'],['n','쪽지'],['t','학사일정']])]}),{"n":"n4"}),
 D([.4,2.700]),
 D([.4,2.400]),
 D([.4,1.700])]));
K.acts('jn_ev-asset-logo',[['ev-asset-logo','로고'],['ev-asset-icon','앱 아이콘'],['ev-asset-post','글 카드'],['ev-asset-comment','댓글'],['ev-asset-like','공감·스크랩 단추'],['ev-asset-block','강의 블록'],['ev-asset-table','시간표 한 장'],['ev-asset-lecture','강의 줄'],['ev-asset-stars','별점'],['ev-asset-room','그룹 채팅 칸'],['ev-asset-bubble','채팅 말풍선'],['ev-asset-alarm','알림'],['ev-asset-tabs','아래 탭'],['ev-asset-input','댓글 입력칸'],['ev-asset-seat','열람실 막대']],{'ev-asset-logo':{dur:2.4,parts:[1.3,1.9],box:[260,220],spec:{"el":"반원 입, 점, 빨간 바늘","steps":"입이 그려지고 점과 바늘이 튀어나옴","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'ev-asset-icon':{dur:2,parts:[0.7,1.6],box:[170,170],spec:{"el":"앱 아이콘","steps":"톡 튀어나옴","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'ev-asset-post':{dur:2.2,parts:[0.7,1.7],box:[393,162],spec:{"el":"얼굴, 제목, 본문, 공감·댓글 수","steps":"아래에서 올라옴","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["n:,2"]},
'ev-asset-comment':{dur:2.2,parts:[0.7,1.7],box:[393,114],spec:{"el":"얼굴, 익명 이름, 댓글","steps":"아래에서 올라옴","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["n2:,1,2"]},
'ev-asset-like':{dur:2.2,parts:[0.7,1.4],box:[180,80],spec:{"el":"아이콘, 글자, 숫자","steps":"누르면 색이 켜지며 톡 튐","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["m:,s"]},
'ev-asset-block':{dur:2,parts:[0.7,1.6],box:[100,130],spec:{"el":"강의명, 강의실","steps":"톡 튀어나옴","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["n3:,1,2,3,4,5"]},
'ev-asset-table':{dur:2.8,parts:[1.4,2.3],box:[393,460],spec:{"el":"격자, 색 블록","steps":"블록이 하나씩 채워짐","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'ev-asset-lecture':{dur:2.2,parts:[0.7,1.7],box:[393,120],spec:{"el":"강의 이름, 시간, 별점, 경쟁률","steps":"아래에서 올라옴","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'ev-asset-stars':{dur:2.4,parts:[0.4,1.9],box:[393,150],spec:{"el":"평균 별점, 별, 막대","steps":"별이 켜지고 막대가 차오름","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'ev-asset-room':{dur:2.2,parts:[0.7,1.7],box:[393,128],spec:{"el":"방 이름, 실명·닉네임, 참여 조건","steps":"아래에서 올라옴","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["n:,2"]},
'ev-asset-bubble':{dur:2,parts:[0.7,1.6],box:[300,90],spec:{"el":"말풍선","steps":"톡 튀어나옴","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["m2:,o"]},
'ev-asset-alarm':{dur:2.6,parts:[0.7,2],box:[393,100],spec:{"el":"앱 아이콘, 제목, 내용","steps":"위에서 내려옴","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["n4:,l,m,n,t"]},
'ev-asset-tabs':{dur:3.2,parts:[0.4,2.7],box:[393,90],spec:{"el":"다섯 탭","steps":"진한 표시가 탭을 옮겨 다님","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'ev-asset-input':{dur:3,parts:[0.4,2.4],box:[393,64],spec:{"el":"익명 체크, 글, 종이비행기","steps":"글이 써짐","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'ev-asset-seat':{dur:2.2,parts:[0.4,1.7],box:[393,90],spec:{"el":"열람실 이름, 남은 자리, 막대","steps":"막대가 차오름","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]}});
})();

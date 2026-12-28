/* 15 교체용 투명 부품 */
(function(){
const {O,lerp,E,S,IO,T,G,clip,rr,cir,line,grad,tw,wrap,press,touch}=K,{c01,opt,lb,lp,lt,lu,seg,cut,movie,push,ty,kb,ask,DIR,KT,tl,tm}=IG,{W,B,RD,GN,dk,bgc,sep,ik,sb,LN,fil,f2,sel,blu,bg,V,F,hit,pr,seq,AP,tr,para,pm,q,ib,ms,fmark,disc,app,logo,RN,RE,RC,rx,TN,nx,nav,btn,chips,sw,chk,rows,head,sheet,toast,tst,skel,spin,pic,av,nm,who,cur,cnt,inp,PS,sepb,topb,wr,SP,stories,PIH,ptop,pht,post,cx,HOF,home,CS,com,chh,clist,cbar,cms,det,story,RL,reel,reels,FR,frq,friends,prow,group,prof,MB,ML,mlist,room}=FB,mix=(k,A,B)=>{const u=c01(k);if(u<1)A();if(u>0)G({a:K.ts(u)},B)},up=(k,A,B)=>{const u=k>.997?1:c01(k);if(u<1)A();if(u>0)G(K.go(u,852,'dy'),()=>clip(0,0,393,852,0,B))};
const Z=(id,n,box,d,sp,fn,o)=>F(id,n,box,d,sp,fn,o),IN='톡 튀어나옴|없음|있음',out=(t,d)=>1-E(t,d-.35,.25),pop=(t,cx,cy,d,fn,b)=>{const k=S(t,.2,.45,b||.6),q0=out(t,d);if(k>.01)G({a:c01(k*1.500)*q0,s:Math.max(.01,k)*(.85+.15*q0),x:cx,y:cy},fn)},P0={parts:[.7,2]},RO=seg('r','반응',RN.map((n,i)=>[i?String(i):'',n]));
/* 반응 부품: 한 모션. 고른 동작에 따라 이어 그림 */
Z('logo','반응 부품',[300,120],2.400,'파란 원, 글자 로고|'+IN,t=>{switch((K.O.opt||{})['jn_fb-asset-logo']){
case 'fb-asset-reaction':{const r=+(opt('r')||0),k=S(t,.2,.5,.5),w=Math.sin(Math.max(0,t-.7)*9)*.12*Math.exp(-Math.max(0,t-.7)*2.500),q0=out(t,2.400);if(k>.01)G({a:q0,s:Math.max(.01,k)*(.85+.15*q0),r:w,x:70,y:70},()=>rx(r,70,70,44));break}
case 'fb-asset-picker':{const r=+(opt('r')||1);FB.pick(S(t,.2,.35,.85)*out(t,3),64,r,S(t,1.100,.35,.7),t,.2);break}
case 'fb-asset-like-btn':{const a=.8,k=S(t,a,.45,.5),q0=E(t,.1,.25)*out(t,2.600);G({a:q0},()=>{if(k<.98)lu(()=>q('thumb',60,45,46,ik()));if(k>0)G({s:Math.max(.01,k),x:60,y:45},()=>lu(()=>q('thumb',60,45,46,blu(),{f:blu(),w:1.500})));tl(t>a?T('1,285'):T('1,284'),96,56,30,700,k>.3?blu():ik())});touch(60,45,IO(t,a-.15,a+.05,.1));break}
case 'fb-asset-float':{const r=opt('r2');for(let i=0;i<14;i++){const u=(t-i*.12)/1.500;if(u<=0||u>=1)continue;const x=110+Math.sin(u*5+i*1.700)*46+((i*37)%50-25),y=390-u*350;G({a:c01(u*6)*(1-Math.max(0,u*2.200-1.200)),s:.6+.5*u,x,y},()=>rx(r?+r-1:[0,1,3,4][i%4],x,y,22))}break}
default:{const m=opt('m');pop(t,150,60,2.400,()=>m==='w'?tm('facebook',150,76,52,800,O.dark?W:B):m==='a'?app(150,60,92):m==='m'?app(150,60,92,1):disc(150,60,46));}}},K.one('jn_fb-asset-logo',['fb-asset-logo','fb-asset-reaction','fb-asset-picker','fb-asset-like-btn','fb-asset-float'],[{parts:[.7,2],opts:[seg('m','모양',[['','파란 원'],['w','글자'],['a','앱 아이콘'],['m','메신저 아이콘']])]},
 {parts:[.9,2],opts:[RO]},
 {parts:[.9,2.600],opts:[RO]},
 {parts:[.5,2.200]},
 K.ren({parts:[.4,2.400],opts:[seg('r','반응',[['','섞어서']].concat(RN.map((n,i)=>[String(i+1),n])))]},{"r":"r2"})]));
K.acts('jn_fb-asset-logo',[['fb-asset-logo','페이스북 로고'],['fb-asset-reaction','반응 아이콘 하나'],['fb-asset-picker','반응 막대'],['fb-asset-like-btn','좋아요 단추와 숫자'],['fb-asset-float','떠오르는 반응']],{'fb-asset-logo':{dur:2.4,parts:[0.7,2],box:[300,120],spec:{"el":"파란 원, 글자 로고","steps":"톡 튀어나옴","enter":"없음","hold":"","exit":"있음"},rl:null,ond:0,poster:null,k:["m:,w,a,m"]},
'fb-asset-reaction':{dur:2.4,parts:[0.9,2],box:[140,140],spec:{"el":"반응 아이콘","steps":"튀어 오른 뒤 살짝 흔들림","enter":"없음","hold":"","exit":"있음"},rl:null,ond:0,poster:null,k:["r:,1,2,3,4,5,6"]},
'fb-asset-picker':{dur:3,parts:[0.9,2.6],box:[393,130],spec:{"el":"일곱 반응, 이름표","steps":"하나씩 튀어 오르고 고른 것이 커짐","enter":"없음","hold":"","exit":"반응 막대"},rl:null,ond:0,poster:null,k:["r:,1,2,3,4,5,6"]},
'fb-asset-like-btn':{dur:2.6,parts:[0.5,2.2],box:[200,90],spec:{"el":"엄지, 숫자","steps":"눌리면 튀며 채워짐","enter":"빈 엄지","hold":"","exit":"파란 엄지"},rl:null,ond:0,poster:null,k:[]},
'fb-asset-float':{dur:3,parts:[0.4,2.4],box:[220,420],spec:{"el":"여러 반응 아이콘","steps":"아래에서 위로 흔들리며 떠오르다 사라짐","enter":"없음","hold":"","exit":"없음"},rl:null,ond:0,poster:null,k:["r2:,1,2,3,4,5,6,7"]}});
Z('post','게시물 카드',()=>[393,pht(PS()[opt('m')==='p'?1:opt('m')==='v'?3:0])+6],2.800,'작성자, 글, 사진, 반응 줄|떠오르며 차례로 나타남|없음|게시물',t=>{const m=opt('m'),p=PS()[m==='p'?1:m==='v'?3:0],h=pht(p)-6,k=S(t,.15,.45,1),q0=out(t,2.800);G({a:c01(k)*q0,dy:(1-k)*24},()=>{lb(()=>rr(3,3,387,h+4,10,bgc()));clip(3,3,387,h+4,10,()=>post(p,3,{ap:seq(t,.3,.1),u:t}))})},{parts:[1,2.400],opts:[seg('m','종류',[['','사진'],['p','페이지·여러 장'],['v','동영상']])]});
/* 알림·화면 부품: 한 모션. 고른 동작에 따라 이어 그림 */
Z('comment','알림·화면 부품',[380,150],2.600,'프로필, 말풍선, 좋아요|왼쪽 아래에서 커지며 나타남|없음|댓글',t=>{switch((K.O.opt||{})['jn_fb-asset-comment']){
case 'fb-asset-request':{const a=1.500,k=S(t,.2,.45,1),q0=out(t,3),s=t>a+.12;G({a:c01(k)*q0,dy:(1-k)*20},()=>{lb(()=>rr(4,8,385,124,14,bgc()));frq(6,16,s?{mt:T('이제 친구입니다'),st:T('메시지 보내기')}:{pa:pr(t,a)})});hit(168,88,t,a);break}
case 'fb-asset-noti':{const e=FB.NT()[opt('nt')||'l'],k=S(t,.2,.5,.9),q0=out(t,2.600);G({a:c01(k)*q0,dx:(1-k)*80},()=>clip(4,5,385,e[5]?126:88,14,()=>FB.nrow(e,5)));break}
case 'fb-asset-push':{const e={'':[nm(2)+T(' 님이 회원님의 게시물에 댓글을 남겼습니다.'),2],f:[nm(6)+T(' 님이 친구 요청을 보냈습니다.'),6],m:[T('내일 몇 시에 볼까?'),1,1]}[opt('nt2')];G({dy:-110*(1-S(t,.2,.5,.85)*(1-E(t,2.300,.3)))},()=>FB.push1(10,e,{op:1}));break}
case 'fb-asset-badge':{const n=t<1.400?1:t<1.700?2:3,k=S(t,.7,.4,.5),q0=E(t,.1,.2)*out(t,2.600),w=Math.sin((t-.7)*16)*.2*(t>.7?Math.exp(-(t-.7)*3):0);G({a:q0},()=>{G({r:w,x:70,y:40},()=>lu(()=>q('bell',70,74,72,ik(),{f:ik()})));if(k>.01)G({s:Math.max(.01,k)*(1+.2*(IO(t,1.400,1.500,.08)+IO(t,1.700,1.800,.08))),x:94,y:46},()=>{lu(()=>{cir(94,46,21,bgc());cir(94,46,18,RD)});tm(String(n),94,54,22,700,W)})});break}
case 'fb-asset-nav':{const m=+(opt('m')||3),a=1.200;G({dy:-770+100*(1-S(t,.15,.45,1)*out(t,3))},()=>{nav(t>a+.05?m:0,{p:{[m]:pr(t,a)},bd:{4:3}})});hit(nx(m),33,t,a);break}
case 'fb-asset-story-card':{const m=opt('m2');pop(t,70,100,2.600,()=>FB.stc(m==='n'?0:1,17,16,106,168,{sn:m==='s'}),.8);break}
case 'fb-asset-avatar':{return pop(t,100,100,2.600,()=>{av(+(opt('u')||0),100,100,74);const k=E(t,.5,.7);if(k>0)lu(()=>{const g=K.c();g.save();g.strokeStyle=B;g.lineWidth=6;g.lineCap='round';g.beginPath();g.arc(100,100,84,-Math.PI/2,-Math.PI/2+Math.PI*2*k);g.stroke();g.restore()});const d=S(t,1.100,.4,.5);if(d>.01)G({s:Math.max(.01,d),x:154,y:154},()=>lu(()=>{cir(154,154,20,bgc());cir(154,154,14.500,GN)}))},.8);break}
case 'fb-asset-button':{const m=opt('m3'),a=1.300,s=t>a+.12,D={'':['친구 추가','uadd','요청 취소','x'],f:['팔로우','plus','팔로잉','chk'],j:['그룹 가입','grp','가입함','chk'],s:['스토리에 추가','plus','추가됨','chk']}[m];pop(t,150,45,2.800,()=>btn(20,18,260,54,T(D[s?2:0]),{b:!s,ic:D[s?3:1],p:pr(t,a),z:20,iz:23,r:10}),.8);hit(150,45,t,a);break}
case 'fb-asset-upload':{const k=E(t,.4,1.500),q0=E(t,.1,.25)*out(t,3);G({a:q0},()=>{lb(()=>rr(4,6,385,68,12,bgc()));pic(7,18,18,44,44,7);tl(k>=1?T('게시했습니다!'):T('게시 중...'),76,38,16.500,600);lu(()=>{rr(76,50,296,5,2.500,fil());rr(76,50,Math.max(5,296*k),5,2.500,B)})});break}
case 'fb-asset-bubble':{const m=opt('m4'),k=S(t,.2,.4,.7),q0=out(t,2.600),s=T('내일 몇 시에 볼까?'),w=m==='t'?74:tw(s,20,400)+36,me=!m;if(k>.01)G({a:c01(k*1.500)*q0,s:.7+.3*k,x:me?280:60,y:80},()=>{const x=me?284-w:58;if(!me)av(1,34,62,17);lb(()=>rr(x,30,w,50,25,me?MB:f2()));if(m==='t')lu(()=>{for(let i=0;i<3;i++)cir(x+21+i*16,55-5*Math.max(0,Math.sin(t*7-i*.9)),5,sb())});else tl(s,x+18,62,20,400,me?W:ik())});break}
default:{const i=+(opt('i')||0),k=S(t,.2,.45,.75),q0=out(t,2.600);if(k>.01)G({a:c01(k*1.500)*q0,s:.7+.3*k,x:20,y:110},()=>{const c=CS()[i].slice();c[4]=0;com(c,20)});}}},K.one('jn_fb-asset-comment',['fb-asset-comment','fb-asset-request','fb-asset-noti','fb-asset-push','fb-asset-badge','fb-asset-nav','fb-asset-story-card','fb-asset-avatar','fb-asset-button','fb-asset-upload','fb-asset-bubble'],[{parts:[.7,2.200],opts:[seg('i','사람',[['','첫 번째'],['1','두 번째'],['3','세 번째']])]},
 {parts:[.7,2.600]},
 {parts:[.7,2.200],opts:[seg('nt','알림',[['','좋아요'],['c','댓글'],['f','친구 요청'],['b','생일'],['g','그룹'],['p','페이지']])]},
 K.ren({parts:[.7,2.200],opts:[seg('nt','알림',[['','댓글'],['f','친구 요청'],['m','메신저']])]},{"nt":"nt2"}),
 {parts:[.5,2.200]},
 {parts:[.7,2.600],opts:[seg('m','탭',[['','친구'],['1','릴스'],['2','그룹'],['4','알림'],['5','더 보기']])]},
 K.ren({parts:[.7,2.200],opts:[seg('m','종류',[['','새 스토리'],['s','본 스토리'],['n','스토리 만들기']])]},{"m":"m2"}),
 {parts:[1.500,2.200],opts:[seg('u','누구',[['','나'],['1','친구 1'],['2','친구 2'],['3','친구 3']])]},
 K.ren({parts:[.7,2.400],opts:[seg('m','단추',[['','친구 추가'],['f','팔로우'],['j','그룹 가입'],['s','스토리에 추가']])]},{"m":"m3"}),
 {parts:[.4,2.600]},
 K.ren({parts:[.6,2.200],opts:[seg('m','종류',[['','보낸 말'],['r','받은 말'],['t','입력 중']])]},{"m":"m4"})]));
K.acts('jn_fb-asset-comment',[['fb-asset-comment','댓글 말풍선'],['fb-asset-request','친구 요청 카드'],['fb-asset-noti','알림 한 줄'],['fb-asset-push','푸시 알림 띠'],['fb-asset-badge','알림 종과 숫자 배지'],['fb-asset-nav','아래 탭 막대'],['fb-asset-story-card','스토리 카드'],['fb-asset-avatar','프로필 사진'],['fb-asset-button','파란 단추'],['fb-asset-upload','게시 중 막대'],['fb-asset-bubble','메신저 말풍선']],{'fb-asset-comment':{dur:2.6,parts:[0.7,2.2],box:[380,150],spec:{"el":"프로필, 말풍선, 좋아요","steps":"왼쪽 아래에서 커지며 나타남","enter":"없음","hold":"","exit":"댓글"},rl:null,ond:0,poster:null,k:["i:,1,3"]},
'fb-asset-request':{dur:3,parts:[0.7,2.6],box:[393,140],spec:{"el":"프로필, 이름, 확인·삭제","steps":"나타난 뒤 확인을 누르면 글이 바뀜","enter":"없음","hold":"","exit":"이제 친구"},rl:null,ond:0,poster:null,k:[]},
'fb-asset-noti':{dur:2.6,parts:[0.7,2.2],box:[393,140],spec:{"el":"프로필, 종류 표시, 글","steps":"옆에서 밀려 들어옴","enter":"없음","hold":"","exit":"알림"},rl:null,ond:0,poster:null,k:["nt:,c,f,b,g,p"]},
'fb-asset-push':{dur:2.8,parts:[0.7,2.2],box:[393,100],spec:{"el":"앱 아이콘, 사람, 내용","steps":"위에서 내려왔다 올라감","enter":"없음","hold":"","exit":"없음"},rl:null,ond:0,poster:null,k:["nt2:,f,m"]},
'fb-asset-badge':{dur:2.6,parts:[0.5,2.2],box:[140,140],spec:{"el":"종, 빨간 숫자","steps":"배지가 톡 튀고 종이 흔들림","enter":"종","hold":"","exit":"배지가 붙은 종"},rl:null,ond:0,poster:null,k:[]},
'fb-asset-nav':{dur:3,parts:[0.7,2.6],box:[393,90],spec:{"el":"탭 여섯 개, 파란 줄","steps":"아래에서 올라오고 누른 탭으로 줄이 옮겨 감","enter":"없음","hold":"","exit":"탭 막대"},rl:null,ond:0,poster:null,k:["m:,1,2,4,5"]},
'fb-asset-story-card':{dur:2.6,parts:[0.7,2.2],box:[140,200],spec:{"el":"사진, 파란 테두리, 이름","steps":"커지며 나타나고 테두리가 그려짐","enter":"없음","hold":"","exit":"스토리 카드"},rl:null,ond:0,poster:null,k:["m2:,s,n"]},
'fb-asset-avatar':{dur:2.6,parts:[1.5,2.2],box:[200,200],spec:{"el":"동그란 사진, 테두리, 접속 표시","steps":"테두리가 돌며 그려지고 접속 점이 튐","enter":"없음","hold":"","exit":"프로필 사진"},rl:null,ond:0,poster:null,k:["u:,1,2,3"]},
'fb-asset-button':{dur:2.8,parts:[0.7,2.4],box:[300,90],spec:{"el":"단추, 아이콘, 글","steps":"나타난 뒤 눌리고 글이 바뀜","enter":"없음","hold":"","exit":"바뀐 단추"},rl:null,ond:0,poster:null,k:["m3:,f,j,s"]},
'fb-asset-upload':{dur:3,parts:[0.4,2.6],box:[393,80],spec:{"el":"작은 사진, 글, 진행 막대","steps":"막대가 차고 게시했다는 글로 바뀜","enter":"게시 중","hold":"","exit":"게시됨"},rl:null,ond:0,poster:null,k:[]},
'fb-asset-bubble':{dur:2.6,parts:[0.6,2.2],box:[300,110],spec:{"el":"파란 말풍선 또는 입력 중 점","steps":"아래 모서리에서 커지며 나타남","enter":"없음","hold":"","exit":"말풍선"},rl:null,ond:0,poster:null,k:["m4:,r,t"]}});

})();

/* 03 밀어서 넘기기 */
(function(){
const {O,lerp,E,S,IO,T,G,clip,rr,cir,line,grad,shade,tw,wrap,press,touch}=K,{c01,opt,lb,lp,lt,lu,seg,cut,push,ty,kb,ask,DIR,KT,tl,tm}=IG,{W,RD,WN,HT,GN,BL,PU,YL,GD,FG,dk,bgc,cd,ik,sb,LN,f2,bg,gr,V,F,hit,pr,seq,AP,tr,para,pm,q,ib,flame,app,vb,por,av,PP,pp,glass,btn,rb,BX,BRR,BI,BY0,acts,NX,nav,SM,stamp,card,deck,topb,sw,chk,rows,head,sheet,toast,tst,spin,cur,chip,chipw,detail,match,spark,EM,LK,BLR,likes,EX,explore,CL,list,MT,room,TR,me,GX,GY,edit,slid,disc,FT,PRC,tier,sub}=TD,D=(p,o)=>Object.assign({dk:1,parts:p},o),mix=(k,A,B)=>{const u=c01(k);if(u<1)A();if(u>0)G({a:K.ts(u)},B)},up=(k,A,B)=>{const u=k>.997?1:c01(k);if(u<1)A();if(u>0)G(K.go(u,852,'dy'),()=>clip(0,0,393,852,0,B))};
/* 손가락으로 끌다가 놓으면 날아감. m 방향 */
const DR={'':[1,0],n:[-1,0],s:[0,-1]},mv=(t,a,m,d)=>{const v=DR[m],h=E(t,a,.55),f=t<a+.85?0:Math.pow((t-a-.85)/.42,1.700),w=Math.sin((t-a)*5)*4*c01((t-a)*2)*(1-c01(f*3)),L=m==='s'?170:145;return{dx:v[0]*(L*h+560*f)+(v[1]?w:0),dy:v[1]*(L*h+900*f)+(v[0]?26*h+60*f:0),h,f}},ST=seg('m','방향',[['','오른쪽 LIKE'],['n','왼쪽 NOPE'],['s','위로 SUPER LIKE']]),KI={'':3,n:1,s:2};
const act=(t,b,m)=>({k:{[KI[m]]:c01((t-b)/.5)}});
/* 넘기기: 한 모션. 고른 동작에 따라 이어 그림 */
V(3,'drag','넘기기',3,'끌려가는 카드, 표시, 다음 카드|카드가 손가락을 따라 기울며 표시가 진해지고, 놓으면 날아가면서 뒤 카드가 앞으로 나옴|첫 카드|다음 카드',1,t=>{switch((K.O.opt||{})['jn_td-swipe-drag']){
case 'td-swipe-cancel':{const n=opt('m2')==='n'?-1:1,a=.6,r=S(t,1.700,.6,.55),d=78*(E(t,a,.5)+.12*Math.sin(t*4)*E(t,a+.4,.3))*(1-r);deck({dx:n*d,dy:14*(d/78),u:t});touch(196+n*78*E(t,a,.5),470,IO(t,a-.12,1.700,.12));break}
case 'td-swipe-series':{const d=1.250,n=Math.min(3,Math.max(0,Math.floor((t-.4)/d))),a=.4+n*d+.1,m=n%2?'n':'',v=DR[m],h=E(t,a,.35),f=t<a+.42?0:Math.pow((t-a-.42)/.4,1.600);const dx=n>2?0:v[0]*(130*h+560*f);deck({i:1+n,dx,dy:n>2?0:18*h+50*f,u:t,act:n>2?{}:act(t,a+.42,m)});if(n<3)touch(196+v[0]*130*h,480,IO(t,a-.1,a+.44,.1));break}
case 'td-swipe-next':{const k=S(t,.5,.55,.85);deck({i:1,gone:1,nk:k,u:t,nap:seq(t,.6,.08)});break}
case 'td-swipe-match-flow':{const a=.5,p=mv(t,a,''),b=1.750;if(t<b+.4)deck(t>a+1.350?{i:2,u:t}:{i:1,dx:p.dx,dy:p.dy,u:t,act:act(t,a+.85,'')});if(t>b){match({b:S(t,b,.45,1),a:S(t,b+.2,.65,.7),w:S(t,b+.55,.5,.6),ap:seq(t,b+.95,.09),u:t});spark(t-b-.6)}touch(196+(p.f?145:p.dx),470+p.dy*(p.f?0:1),IO(t,a-.12,a+.88,.12));break}
default:{const m=opt('m'),a=.7,p=mv(t,a,m),dn=t>a+1.350;deck(dn?{i:2,u:t}:{i:1,dx:p.dx,dy:p.dy,u:t,act:act(t,a+.85,m)});touch(196+(p.f?DR[m][0]*145:p.dx),470+(p.f?DR[m][1]*170:p.dy),IO(t,a-.12,a+.88,.12));}}},K.one('jn_td-swipe-drag',['td-swipe-drag','td-swipe-cancel','td-swipe-series','td-swipe-next','td-swipe-match-flow'],[D([.6,2.500],{opts:[ST,SM]}),
 K.ren(D([.5,2.300],{opts:[seg('m','방향',[['','오른쪽'],['n','왼쪽']]),SM]}),{"m":"m2"}),
 D([.4,4.500],{opts:[SM]}),
 D([1.200,2]),
 D([.4,4.500],{opts:[seg('mc','매치 색',[['','짙은 빨강 (최신)'],['g','그라데이션']])]})]));
K.acts('jn_td-swipe-drag',[['td-swipe-drag','끌어서 넘기기'],['td-swipe-cancel','끌다가 되돌아오기'],['td-swipe-series','연달아 넘기기'],['td-swipe-next','다음 카드 나타나기'],['td-swipe-match-flow','LIKE에서 매치까지']],{'td-swipe-drag':{dur:3,parts:[0.6,2.5],box:[393,852],spec:{"el":"끌려가는 카드, 표시, 다음 카드","steps":"카드가 손가락을 따라 기울며 표시가 진해지고, 놓으면 날아가면서 뒤 카드가 앞으로 나옴","enter":"첫 카드","hold":"","exit":"다음 카드"},rl:null,ond:0,poster:null,k:["m:,n,s","sm:,i","ly:,bg,ph,tx,ui"]},
'td-swipe-cancel':{dur:2.8,parts:[0.5,2.3],box:[393,852],spec:{"el":"카드, 옅어지는 표시","steps":"조금만 끌고 놓으면 튕기듯 제자리로 돌아옴","enter":"카드","hold":"","exit":"카드"},rl:null,ond:0,poster:null,k:["m2:,n","sm:,i","ly:,bg,ph,tx,ui"]},
'td-swipe-series':{dur:5,parts:[0.4,4.5],box:[393,852],spec:{"el":"여러 카드","steps":"오른쪽·왼쪽으로 번갈아 넘어가며 다음 카드가 계속 나옴","enter":"첫 카드","hold":"","exit":"네 번째 카드"},rl:null,ond:0,poster:null,k:["sm:,i","ly:,bg,ph,tx,ui"]},
'td-swipe-next':{dur:2.4,parts:[1.2,2],box:[393,852],spec:{"el":"뒤에 있던 카드, 이름","steps":"앞 카드가 빠지면 뒤 카드가 커지며 밝아지고 정보가 올라옴","enter":"작고 어두운 카드","hold":"","exit":"앞으로 나온 카드"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'td-swipe-match-flow':{dur:5,parts:[0.4,4.5],box:[393,852],spec:{"el":"넘어가는 카드, 매치 화면","steps":"오른쪽으로 넘기면 서로 좋아한 경우에만 매치 화면이 이어서 나옴","enter":"첫 카드","hold":"","exit":"매치 화면"},rl:null,ond:0,poster:null,k:["mc:,g","ly:,bg,ph,tx,ui"]}});
})();

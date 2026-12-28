/* 02 좋아요, 더블 탭, 팔로우, 즐겨찾기, 앨범 회전, 리포스트 */
(function(){
const {O,lerp,E,S,IO,T,G,clip,rr,cir,line,grad,shade,tw,wrap,press,touch,roll}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm}=IG,{W,PK,CY,SB,F2,SH,V,F,bg,hit,pr,seq,AP,tr,up,push,q,ib,logo,vid,av,us,vd,RX,RY,NH,disc,scene,pp,LV,live,head,NX,nav,btn,top,sheet,toast,tst,cur,spin,cell,HB,CM,cm,cin,cms,shr,sbox,srch,tabs,fol,res,prof,IB,irow,inbox,DM,room,TOOL,ED,pill,cam,edit,post,SN,srow,snds,spage}=TO,D=(p,o)=>Object.assign({parts:p},o),feed=(t,o)=>{o=o||{};scene(o.i||0,t,o);head(1,{a:o.ha});nav(o.at||0,o.nav)},over=(k,A,B)=>{const u=c01(k);if(u<1)A();if(u>0)G({a:u},B)};
const n1=()=>T('12.9만');
/* 반응: 한 모션. 고른 동작에 따라 이어 그림 */
V(2,'like','반응',2.600,'하트 단추, 좋아요 수|누르면 하트가 작아졌다가 분홍으로 튀어 오르고 숫자가 굴러 바뀜 (다시 누르면 취소)|흰 하트|분홍 하트',1,t=>{switch((K.O.opt||{})['jn_tt-act-like']){
case 'tt-act-double':{const m=opt('m')==='m',a=.9;feed(t,{lk:S(t,a+.05,.34,.45),l1:n1()});const P=m?[[190,400,-.2],[150,360,.15],[235,340,-.1],[195,430,.25],[130,440,-.3],[240,420,.1]]:[[190,400,-.2]];P.forEach((p,i)=>{HB(t,a+i*.16,p[0],p[1],104,p[2]);if(i)hit(p[0],p[1]+10,t,a+i*.16)});hit(190,410,t,a-.17);hit(190,410,t,a);break}
case 'tt-act-follow':{const a=.8;feed(t,{fl:E(t,a,.4),fo:E(t,a+1.050,.25),p:{f:pr(t,a)}});hit(RX,RY[0]+25,t,a);break}
case 'tt-act-save':{const a=.7;feed(t,{sv:S(t,a,.34,.45),p:{s:pr(t,a)}});hit(RX,RY[3],t,a);break}
case 'tt-act-disc':{if(opt('m2')==='b'){bg();disc(196.500,400,96,0,t*1.260,t)}else feed(t);break}
case 'tt-act-repost':{const a=1.300,k=S(t,.3,.42,1)*(1-E(t,a+.1,.3)),n=S(t,a+.4,.4,.65);feed(t);if(n>0){const s=T('리포스트함'),w=tw(s,13,700)+34;G({s:Math.max(.01,n),x:12,y:672},()=>{lb(()=>rr(12,658,w,27,6,'rgba(0,0,0,.42)'));lu(()=>q('rep',26,671.500,15));tl(s,38,676,13,700,W)})}shr(k,{pa:[2,3,pr(t,a)]});hit(274,740,t,a);break}
default:{const x=opt('dir')==='x',a=.8,k=x?1-E(t,a,.18):S(t,a,.34,.45);feed(t,{lk:k,l1:n1(),p:{h:pr(t,a)}});if(!x)lu(()=>{const u=c01((t-a)/.5);if(u>0&&u<1)for(let i=0;i<8;i++){const g=i*Math.PI/4,r=16+22*E(u,0,1);cir(RX+Math.cos(g)*r,RY[1]+Math.sin(g)*r,2.600*(1-u),i%2?PK:CY)}});hit(RX,RY[1],t,a);}}},K.one('jn_tt-act-like',['tt-act-like','tt-act-double','tt-act-follow','tt-act-save','tt-act-disc','tt-act-repost'],[D([.7,1.700],{opts:[DIR('좋아요','취소')]}),
 D([.8,2.100],{opts:[seg('m','누르기',[['','두 번'],['m','여러 번']])]}),
 D([.7,2.100]),
 D([.6,2.300]),
 K.ren(D([.6,3.400],{opts:[seg('m','보기',[['','피드 안'],['b','크게']])]}),{"m":"m2"}),
 D([.7,2.600])]));
K.acts('jn_tt-act-like',[['tt-act-like','좋아요 하트'],['tt-act-double','두 번 눌러 좋아요'],['tt-act-follow','팔로우 단추'],['tt-act-save','즐겨찾기 추가'],['tt-act-disc','음악 앨범 회전'],['tt-act-repost','리포스트']],{'tt-act-like':{dur:2.6,parts:[0.7,1.7],box:[393,852],spec:{"el":"하트 단추, 좋아요 수","steps":"누르면 하트가 작아졌다가 분홍으로 튀어 오르고 숫자가 굴러 바뀜 (다시 누르면 취소)","enter":"흰 하트","hold":"","exit":"분홍 하트"},rl:null,ond:0,poster:null,k:["dir:,x","ly:,bg,ph,tx,ui"]},
'tt-act-double':{dur:2.8,parts:[0.8,2.1],box:[393,852],spec:{"el":"큰 하트, 하트 단추, 숫자","steps":"화면을 두 번 누르면 그 자리에 큰 하트가 튀어나와 떠오르며 사라지고 오른쪽 하트도 켜짐 (여러 번 누르면 하트가 쌓임)","enter":"빈 하트","hold":"","exit":"분홍 하트"},rl:null,ond:0,poster:null,k:["m:,m","ly:,bg,ph,tx,ui"]},
'tt-act-follow':{dur:2.8,parts:[0.7,2.1],box:[393,852],spec:{"el":"프로필 사진, + 단추, 체크","steps":"+ 를 누르면 체크로 바뀌며 튕기고 잠시 뒤 작아지며 사라짐","enter":"+ 단추","hold":"","exit":"팔로우한 상태"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'tt-act-save':{dur:3,parts:[0.6,2.3],box:[393,852],spec:{"el":"책갈피 단추, 알림 글","steps":"누르면 책갈피가 노랗게 튀고 위에서 알림이 내려왔다 올라감","enter":"흰 책갈피","hold":"","exit":"노란 책갈피"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'tt-act-disc':{dur:4,parts:[0.6,3.4],box:[393,852],spec:{"el":"앨범, 떠오르는 음표","steps":"앨범이 계속 돌고 음표가 옆으로 떠오르며 사라짐","enter":"재생 중","hold":"","exit":"재생 중"},rl:null,ond:0,poster:null,k:["m2:,b","ly:,bg,ph,tx,ui"]},
'tt-act-repost':{dur:3.2,parts:[0.7,2.6],box:[393,852],spec:{"el":"공유 판, 리포스트 표시","steps":"공유 판에서 리포스트를 누르면 판이 닫히고 설명 위에 표시가 튀어나옴","enter":"피드","hold":"","exit":"리포스트한 영상"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();

/* 02 플레이어 */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,tw,touch,shade}=K,{c01,opt,lb,lp,lt,lu,seg,cut,DIR,tl,tm}=IG,{hit,pr,seq,AP,push,over}=FO,{V,P,OR,q,logo,home,player,track,mi,sheet,row,head,bg,hom,sw,TK,ti,ar,cv,eq,FC,toast,mm,du,mini,tabs}=SC,D=(p,o)=>Object.assign({parts:p},o),SG=seg('i','곡',[['','새벽 두 시'],['1','읽씹'],['3','주말엔 뛰어'],['7','Concrete 132']]),si=()=>+opt('i')||0;
/* 재생: 한 모션. 고른 동작에 따라 이어 그림 */
V(2,'play','재생',6,'커버, 제목표, 파형, 댓글|파형이 왼쪽으로 흐르며 주황으로 채워지고 댓글이 톡 뜸|재생 시작|재생 중',1,t=>{switch((K.O.opt||{})['jn_sc-player-play']){
case 'sc-player-enter':{const k=E(t,.3,.5);player({i:si(),s:12+t*.6,z:1.120-.12*E(t,0,1.200),ck:k,en:(j)=>S(t,.35+Math.abs(j-34)*.012,.45,.7)});break}
case 'sc-player-pause':{const a=.7,b=2.200,s=t<a?20+t:t<b?20+a:20+a+(t-b),k=t<b?E(t,a,.2):1-E(t,b+.05,.2);player({i:1,s,pk:k,on:t>a&&t<b?0:1,pb:{2:pr(t,b)}});hit(196,300,t,a);hit(196.500,390,t,b);break}
case 'sc-player-seek':{const u=E(t,.7,1.400),d=IO(t,.55,2.300,.15),s=t<.7?12+t:lerp(12.700,36,u)+(t>2.300?t-2.300:0);player({s,tz:1+.35*d});if(d>0)touch(lerp(290,110,u),615,d);break}
case 'sc-player-next':{const a=.7,k=S(t,a,.5,1);player(k>.995?{i:4,s:Math.max(0,t-a-.3)}:{i:0,s:30+Math.min(t,a),nx:4,nk:k});if(t<a+.3)touch(lerp(300,110,E(t,a-.05,.3)),380,IO(t,a-.2,a+.25,.12));break}
case 'sc-player-like':{const a=.6;player({s:20+t,like:E(t,a,.35),lt:t>a?T('9,121'):T('9,120')});hit(32,790,t,a);break}
case 'sc-player-repost':{const a=.6;player({s:20+t,rep:E(t,a,.35)});hit(206,790,t,a);break}
case 'sc-player-follow':{const a=.6;player({s:20+t,fo:t>a+.05?1:0});hit(352,140,t,a);break}
case 'sc-player-modes':{const z=[.6,1.500,2.400];player({s:20,on:0,sh:t>z[0],rp:t>z[2]?2:t>z[1]?1:0,pb:{0:pr(t,z[0]),4:pr(t,z[1])+pr(t,z[2])}});hit(42,390,t,z[0]);hit(351,390,t,z[1]);hit(351,390,t,z[2]);break}
default:{const b=IO(t,1.200,3.400,.25),c=IO(t,3.900,5.800,.25);player({i:si(),s:14+t,bub:[['a2',T('이 부분 진짜 미쳤다'),b],['a5',T('볼륨 올려야 해'),c]]});}}},K.one('jn_sc-player-play',['sc-player-play','sc-player-enter','sc-player-pause','sc-player-seek','sc-player-next','sc-player-like','sc-player-repost','sc-player-follow','sc-player-modes'],[D([.4,5.600],{opts:[SG]}),
 D([1.100,1.800],{opts:[SG]}),
 D([.7,2.600]),
 D([.6,2.500]),
 D([.6,1.800]),
 D([.6,1.400]),
 D([.6,1.500]),
 D([.6,1.300]),
 D([.6,2.800])]));
K.acts('jn_sc-player-play',[['sc-player-play','재생 중'],['sc-player-enter','플레이어 등장'],['sc-player-pause','일시 정지·다시 재생'],['sc-player-seek','파형 끌어서 옮기기'],['sc-player-next','다음 곡으로 넘기기'],['sc-player-like','하트 누르기'],['sc-player-repost','리포스트'],['sc-player-follow','아티스트 팔로우'],['sc-player-modes','셔플·반복']],{'sc-player-play':{dur:6,parts:[0.4,5.6],box:[393,852],spec:{"el":"커버, 제목표, 파형, 댓글","steps":"파형이 왼쪽으로 흐르며 주황으로 채워지고 댓글이 톡 뜸","enter":"재생 시작","hold":"","exit":"재생 중"},rl:null,ond:0,poster:null,k:["i:,1,3,7","ly:,bg,ph,tx,ui"]},
'sc-player-enter':{dur:2.2,parts:[1.1,1.8],box:[393,852],spec:{"el":"커버, 제목표, 파형","steps":"커버가 살짝 줄며 나타나고 파형이 차례로 솟음","enter":"빈 화면","hold":"","exit":"플레이어"},rl:null,ond:0,poster:null,k:["i:,1,3,7","ly:,bg,ph,tx,ui"]},
'sc-player-pause':{dur:3.4,parts:[0.7,2.6],box:[393,852],spec:{"el":"가운데 단추 줄","steps":"커버를 누르면 멈추고 단추가 뜸, 다시 누르면 사라짐","enter":"재생 중","hold":"","exit":"재생 중"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-player-seek':{dur:3.4,parts:[0.6,2.5],box:[393,852],spec:{"el":"파형, 시간표","steps":"손가락을 따라 파형이 움직이고 시간표가 커짐","enter":"앞부분","hold":"","exit":"뒷부분"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-player-next':{dur:2.8,parts:[0.6,1.8],box:[393,852],spec:{"el":"커버, 제목표, 파형","steps":"커버가 옆으로 밀리고 파형이 새로 솟음","enter":"첫 곡","hold":"","exit":"다음 곡"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-player-like':{dur:2,parts:[0.6,1.4],box:[393,852],spec:{"el":"하트, 숫자","steps":"하트가 주황으로 채워지며 톡 커짐","enter":"빈 하트","hold":"","exit":"주황 하트"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-player-repost':{dur:2.4,parts:[0.6,1.5],box:[393,852],spec:{"el":"리포스트 단추","steps":"아이콘이 주황이 됨","enter":"플레이어","hold":"","exit":"리포스트됨"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-player-follow':{dur:2,parts:[0.6,1.3],box:[393,852],spec:{"el":"오른쪽 위 사람 단추","steps":"누르면 체크가 붙고 주황이 됨","enter":"플레이어","hold":"","exit":"팔로우됨"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-player-modes':{dur:3.6,parts:[0.6,2.8],box:[393,852],spec:{"el":"셔플, 전체 반복, 한 곡 반복","steps":"누를 때마다 주황으로 켜지고 한 곡 반복은 1이 붙음","enter":"멈춘 화면","hold":"","exit":"셔플·반복 켜짐"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
const QL=[4,2,5,6,3],queue=o=>{o=o||{};bg();head('Next up',{l:'down'});lu(()=>{q('shuf',322,80,22);q('loop',364,80,22)});tl('Now playing',18,138,19,700,P.tx());row(0,152,{on:1,t:o.t,r:0});tl('Playing next',18,246,19,700,P.tx());FO.tr('Clear',375,245,14,600,P.sb());const li=o.li||0,g=o.g||0;(o.L||QL).forEach((i,j)=>{if(j===1&&li>0)return;const y=260+j*68+(j===2||j===3?-(o.sh||0)*68:0);AP(o.ap,j,()=>{row(i,y,{r:'grip',rc:P.sb()});lu(()=>q('x',326,y+28,17,P.sb()))})});if(li>0){const y=260+68+g;lb(()=>shade(18*li,4,'rgba(0,0,0,.22)',()=>rr(0,y-6,393,68,0,P.bg())));row(QL[1],y,{r:'grip',rc:P.sb()});lu(()=>q('x',326,y+28,17,P.sb()))}lb(()=>rr(0,612,393,1,0,P.ln()));tl('Autoplay related tracks',18,648,16,400,P.tx());sw(350,642,1);hom()};SC.queue=queue;
/* 대기열·트랙 화면: 한 모션. 고른 동작에 따라 이어 그림 */
V(2,'queue','대기열·트랙 화면',2.600,'지금 곡, 다음 곡들|대기열이 아래에서 올라오고 줄이 차례로 나옴|플레이어|대기열',2,t=>{switch((K.O.opt||{})['jn_sc-player-queue']){
case 'sc-player-reorder':{const u=E(t,.8,.9),l=IO(t,.55,2,.15),d=t>2.050;queue({t,li:t>.55&&!d?Math.max(.01,l):0,g:136*u,sh:d?0:S(t,1.050,.4,1),L:d?[4,5,6,2,3]:QL});if(l>0)touch(366,356+136*u,l);break}
case 'sc-player-shrink':{const g=E(t,.5,.5)*170,k=S(t,1.050,.4,1),y=t<1.050?g:lerp(170,852,c01(k));home({mi:1,m:{f:.35}});if(y<850)G({dy:y},()=>clip(0,0,393,852,lerp(0,40,c01(y/120)),()=>player({i:1,s:20+t})));touch(196,300+Math.min(y,170),IO(t,.35,1.050,.14));break}
case 'sc-player-track':{const a=.6;push(S(t,a+.03,.45,1),()=>home({}),()=>track({s:18+t,on:1,en:j=>S(t,a+.3+j*.005,.4,.8)}));hit(60,316,t,a);break}
case 'sc-player-wave':{const a=.8,x=250;track({on:1,s:t<a?8+t:lerp(8.800,(x-18)/357*du(0),E(t,a,.25))+Math.max(0,t-a-.25)});hit(x,550,t,a);break}
case 'sc-player-lock':{pic();function pic(){SC.pic('v8',0,0,393,852,0,'잠금 화면 배경')}lb(()=>rr(-2,-2,397,860,0,'rgba(0,0,0,.18)'));tm(T('12월 25일 금요일'),196.500,132,20,600,'#fff');tm('9:41',196.500,224,96,600,'#fff');const k=S(t,.4,.55,.85),s=22+t;G({dy:(1-k)*260,a:c01(k*1.500)},()=>{lb(()=>rr(12,586,369,196,30,'rgba(30,30,34,.72)'));cv(0,28,602,56,8);tl(ti(0),98,626,16,600,'#fff');tl(ar(0),98,647,15,400,'rgba(255,255,255,.7)');eq(350,630,20,t,'#fff');lu(()=>{rr(28,682,337,7,3.500,'rgba(255,255,255,.28)');rr(28,682,337*s/du(0),7,3.500,'#fff')});tl(mm(s),28,706,12,500,'rgba(255,255,255,.7)');FO.tr('-'+mm(du(0)-s),365,706,12,500,'rgba(255,255,255,.7)');lu(()=>{q('pref',122,742,32,'#fff');q('pausf',196.500,742,38,'#fff');q('nexf',271,742,32,'#fff')})});hom('#fff');K.bc='#fff';break}
default:{const a=.6,k=S(t,a+.03,.45,1);player({s:20+t,pq:pr(t,a)});if(k>.002)G({dy:(1-c01(k))*852},()=>queue({t,ap:seq(t,a+.1,.05)}));hit(308,790,t,a);}}},K.one('jn_sc-player-queue',['sc-player-queue','sc-player-reorder','sc-player-shrink','sc-player-track','sc-player-wave','sc-player-lock'],[D([.6,1.700]),
 D([.6,2.200]),
 D([.6,1.700]),
 D([.6,2.100]),
 D([.7,2.200]),
 D([.9,2.600])]));
K.acts('jn_sc-player-queue',[['sc-player-queue','대기열 열기'],['sc-player-reorder','대기열 순서 바꾸기'],['sc-player-shrink','아래로 끌어 닫기'],['sc-player-track','트랙 화면 열기'],['sc-player-wave','트랙 화면 파형 눌러 옮기기'],['sc-player-lock','잠금 화면 재생 창']],{'sc-player-queue':{dur:2.6,parts:[0.6,1.7],box:[393,852],spec:{"el":"지금 곡, 다음 곡들","steps":"대기열이 아래에서 올라오고 줄이 차례로 나옴","enter":"플레이어","hold":"","exit":"대기열"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-player-reorder':{dur:3,parts:[0.6,2.2],box:[393,852],spec:{"el":"손잡이, 들린 줄","steps":"줄이 떠오르고 다른 줄이 비켜 줌","enter":"원래 순서","hold":"","exit":"바뀐 순서"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-player-shrink':{dur:2.4,parts:[0.6,1.7],box:[393,852],spec:{"el":"전체 플레이어, 홈","steps":"손가락을 따라 내려가다 미니 플레이어로","enter":"플레이어","hold":"","exit":"홈"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-player-track':{dur:3,parts:[0.6,2.1],box:[393,852],spec:{"el":"큰 커버, 파형, 설명, 태그","steps":"제목을 누르면 오른쪽에서 트랙 화면이 들어옴","enter":"홈","hold":"","exit":"트랙 화면"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-player-wave':{dur:3,parts:[0.7,2.2],box:[393,852],spec:{"el":"전체 파형, 시간","steps":"누른 자리까지 주황이 한 번에 참","enter":"앞부분","hold":"","exit":"누른 자리부터 재생"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-player-lock':{dur:3.2,parts:[0.9,2.6],box:[393,852],spec:{"el":"앨범 그림, 제목, 진행 막대, 단추","steps":"잠금 화면에 재생 창이 올라옴","enter":"잠금 화면","hold":"","exit":"재생 창"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();

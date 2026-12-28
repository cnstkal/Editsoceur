/* 05 프로필·알림·메시지 */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,tw,touch,shade}=K,{c01,lb,lu,seg,opt,ty,kb,tl,tm,KT}=IG,{hit,pr,seq,AP,push,tr}=FO,{V,home,me,user,alarm,room,RM,msgs,toast,sheet,q,btn,field,av,an,AR,RD,BK,SB,C1,pp,PD,logo,pic,hom,fol,pin}=PI,D=(p,o)=>Object.assign({parts:p},o);
PI.ban=k=>{if(k<=.003)return;G({dy:-130*(1-k)},()=>{lb(()=>shade(24,8,'rgba(0,0,0,.2)',()=>rr(12,58,369,72,26,'rgba(250,250,250,.97)')));lb(()=>rr(26,74,40,40,10,'#fff','#e6e6e2',1));lu(()=>logo(46,94,30));tl('Pinterest',78,90,15,600,BK);tl(T('온유의 방님이 새 핀을 올렸어요'),78,111,14.500,400,BK);tr(T('지금'),365,89,13,400,SB)})};
/* 프로필·알림·메시지 2: 한 모션. 고른 동작에 따라 이어 그림 */
V(5,'edit','프로필·알림·메시지 2',5,'프로필 수정 판, 키보드, 이름|이름을 치고 저장하면 프로필에 바로 반영됨|예전 이름|새 이름',2,t=>{switch((K.O.opt||{})['jn_pi-me-edit']){
case 'pi-me-chat':{const s=T('오늘 저녁에 해 볼게요!'),y=ty(t,1.200,s,10),e=y.end+.4,k=S(t,.5,.4,1),L=[...RM];if(t>e+.05)L.push(['me',s,S(t,e+.05,.4,.85)]);if(t>e+1)L.push([2,T('맛있게 해 드세요 🍝'),S(t,e+1,.4,.85)]);room({L,kb:k,s:t<1.200||t>e+.05?'':y.s||'',cu:k>.7?t:null,p:pr(t,e)});kb(k,y);hit(180,801,t,.5);hit(354,KT-33,t,e);break}
default:{const s=T('하루의 책상'),a=.6,y=ty(t,1.700,s,8),e=y.end+.5,k=S(t,a+.05,.45,1)*(1-S(t,e+.1,.4,1)),kk=S(t,1.100,.4,1)*(1-S(t,e+.05,.35,1));me({nm:t>e+.1?s:null,ep:pr(t,a)});sheet(k,770,T('프로필 수정'),Y=>{av(-1,196.500,Y+50,92);tm(T('사진 바꾸기'),196.500,Y+122,14,600,BK);field(T('이름'),t<1.550?T('김하루'):t<1.700?'':y.s||'',Y+150,{foc:kk>.6&&t<e,cu:t});field(T('소개'),T('좋아 보이는 건 일단 저장'),Y+234);btn(298,Y+306,78,44,T('저장'),{bg:RD,c:'#fff',z:15,p:pr(t,e)})});kb(kk,y);hit(196,347,t,a);hit(120,325,t,1.100);hit(337,470,t,e);}}},K.one('jn_pi-me-edit',['pi-me-edit','pi-me-chat'],[D([.6,4],{rlx:1}),
 D([.5,4.700],{rlx:1})]));
K.acts('jn_pi-me-edit',[['pi-me-edit','프로필 이름 고치기'],['pi-me-chat','메시지 주고받기']],{'pi-me-edit':{dur:5,parts:[0.6,4],box:[393,852],spec:{"el":"프로필 수정 판, 키보드, 이름","steps":"이름을 치고 저장하면 프로필에 바로 반영됨","enter":"예전 이름","hold":"","exit":"새 이름"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'pi-me-chat':{dur:5.6,parts:[0.5,4.7],box:[393,852],spec:{"el":"말풍선, 키보드, 핀 카드","steps":"글을 보내면 아래에서 올라오고 답장이 옴","enter":"대화","hold":"","exit":"답장이 온 대화"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
/* 프로필·알림·메시지 1: 한 모션. 고른 동작에 따라 이어 그림 */
V(5,'me','프로필·알림·메시지 1',2.400,'프로필 사진, 이름, 저장한 핀|아래 프로필을 누르면 저장한 핀이 하나씩 올라옴|홈|내 프로필',2,t=>{switch((K.O.opt||{})['jn_pi-me-me']){
case 'pi-me-tabs':{const a=.6;me({tab:E(t,a,.3),ap:t>a+.12?seq(t,a+.12,.06):0});hit(196,405,t,a);break}
case 'pi-me-user':{const a=1.300,i=+opt('i')||1;user({a:i,ap:seq(t,.15,.05),fo:E(t,a,.28),fp:pr(t,a)});hit(240,357,t,a);break}
case 'pi-me-alarm':{const a=.6,b=1.900;push(S(t,a+.05,.42,1),()=>home({}),()=>alarm({ap:seq(t,a+.2,.07),rd:E(t,b,.25)}));hit(282,79,t,a);hit(350,83,t,b);break}
case 'pi-me-new':{return alarm({g:S(t,.6,.5,.9)});break}
case 'pi-me-push':{const a=1.600,z=S(t,a+.05,.5,1);const lk=()=>{pic('x4',0,0,393,852,0,'잠금 화면 배경');lb(()=>rr(-2,-2,397,860,0,'rgba(0,0,0,.12)'));tm(T('12월 25일 금요일'),196.500,166,20,600,'#fff');tm('9:41',196.500,256,94,600,'#fff');hom('#fff');K.bc='#fff'};if(z<.999)lk();if(z>.002){K.bc=z>.6?BK:'#fff';G({s:lerp(.5,1,c01(z)),a:c01(z*2),x:196.500,y:94},()=>clip(0,0,393,852,lerp(60,0,c01(z)),()=>pin({i:0})))}PI.ban(S(t,.4,.5,.85)*(1-E(t,a+.05,.2)));hit(196,94,t,a);break}
case 'pi-me-sendpin':{const a=.6,g=1.600,k=S(t,a+.05,.42,1)*(1-S(t,g+.1,.4,1)),L=[...RM];if(t>g+.25)L.push(['me',8,S(t,g+.25,.45,.85)]);room({L});sheet(k,540,T('저장한 핀 보내기'),Y=>[8,14,18,2,7,0,15,16,24].forEach((i,j)=>{const x=10+(j%3)*126,yy=Y+4+(j/3|0)*140;pp(i,x,yy,121,135,12);if(!j)lu(()=>G({a:IO(t,g-.05,g+.4,.1)},()=>rr(x,yy,121,135,12,null,BK,3)))}));hit(36,800,t,a);hit(70,440,t,g);break}
default:{const a=.6,u=E(t,a,.22);if(u<1)home({dp:{2:pr(t,a)}});if(u>0)G({a:u},()=>me({ap:seq(t,a+.08,.06)}));hit(350,798,t,a);}}},K.one('jn_pi-me-me',['pi-me-me','pi-me-tabs','pi-me-user','pi-me-alarm','pi-me-new','pi-me-push','pi-me-sendpin'],[D([.6,1.600]),
 D([.6,1.600]),
 D([.9,2],{opts:[seg('i','사람',[['','무이 포스터'],['3','패턴상점 결'],['5','솔비 드로잉']])]}),
 D([.6,2.300]),
 D([.6,1.500]),
 D([.9,2.300]),
 D([.6,2.300])]));
K.acts('jn_pi-me-me',[['pi-me-me','내 프로필 열기'],['pi-me-tabs','저장한 핀에서 보드로'],['pi-me-user','다른 사람 팔로우'],['pi-me-alarm','알림 열기'],['pi-me-new','새 알림 받기'],['pi-me-push','푸시 알림에서 핀 열기'],['pi-me-sendpin','대화에 핀 보내기']],{'pi-me-me':{dur:2.4,parts:[0.6,1.6],box:[393,852],spec:{"el":"프로필 사진, 이름, 저장한 핀","steps":"아래 프로필을 누르면 저장한 핀이 하나씩 올라옴","enter":"홈","hold":"","exit":"내 프로필"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'pi-me-tabs':{dur:2.4,parts:[0.6,1.6],box:[393,852],spec:{"el":"프로필 탭, 보드 카드","steps":"밑줄이 옮겨 가고 보드가 차례로 나옴","enter":"저장한 핀","hold":"","exit":"보드"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'pi-me-user':{dur:2.6,parts:[0.9,2],box:[393,852],spec:{"el":"프로필, 팔로우 단추","steps":"핀이 올라온 뒤 팔로우가 검은 팔로잉으로","enter":"프로필","hold":"","exit":"팔로잉"},rl:null,ond:0,poster:null,k:["i:,3,5","ly:,bg,ph,tx,ui"]},
'pi-me-alarm':{dur:2.8,parts:[0.6,2.3],box:[393,852],spec:{"el":"알림 목록, 빨간 점","steps":"알림이 차례로 나오고 모두 읽음을 누르면 점이 사라짐","enter":"홈","hold":"","exit":"알림"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'pi-me-new':{dur:2.4,parts:[0.6,1.5],box:[393,852],spec:{"el":"새 알림 줄","steps":"맨 위로 새 알림이 들어오고 나머지가 밀려 내려감","enter":"알림 목록","hold":"","exit":"새 알림이 있는 목록"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'pi-me-push':{dur:3.2,parts:[0.9,2.3],box:[393,852],spec:{"el":"푸시 알림, 핀 상세","steps":"배너가 내려오고 누르면 핀이 열림","enter":"잠금 화면","hold":"","exit":"핀 상세"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'pi-me-sendpin':{dur:3,parts:[0.6,2.3],box:[393,852],spec:{"el":"핀 고르기 판, 핀 카드","steps":"저장한 핀을 고르면 대화에 카드로 올라옴","enter":"대화","hold":"","exit":"핀을 보낸 대화"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();

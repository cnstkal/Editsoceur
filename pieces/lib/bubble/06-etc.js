/* 06 알림 수신, 알림 화면, 채팅방 배경 변경, 방 메뉴 */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,grad,tw,touch,roll}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm}=IG,{q,av,ph,vid,por,hit,pr,seq,AP,tr,up,push,ib,toast,cur,pp,hom}=FO,{W,PU,TX,SB,LV,V,F,logo,app,ht,ring,bdg,dbar,AR,MY,SAY,head,bg,btn,bub,voice,stick,trb,splash,row,LS,list,DM,room,vbar,ann,prof,tk,shop,pick,done,alarms,bgp,HC}=BU,D=(p,o)=>Object.assign({parts:p},o);
const e=()=>opt('nt')==='p'?T('사진을 보냈습니다.'):opt('nt')==='d'?T('오늘은 함께한 지 100일이에요!'):SAY(T('{n}[아] 오늘 공연 와 줘서 고마워💜')),card=y=>{K.shade(24,8,'rgba(0,0,0,.14)',()=>lb(()=>rr(12,y,369,72,24,'rgba(255,255,255,.96)')));av(0,46,y+36,20);lb(()=>rr(50,y+40,21,21,6.500,W));app(60.500,y+50.500,18);tl(AR()[0][0],80,y+31,15,700,TX);tl(e(),80,y+53,14.500,400,TX,'left',280);tr(T('지금'),365,y+29,12.500,400,SB)};
/* 알림·배경: 한 모션. 고른 동작에 따라 이어 그림 */
V(6,'push','알림·배경',3.200,'아티스트 얼굴, 앱 아이콘, 내용|위에서 톡 내려왔다가 올라감 (잠금 화면은 아래에서 떠오름)|빈 자리|알림',2,t=>{switch((K.O.opt||{})['jn_bu-etc-push']){
case 'bu-etc-tap':{const a=1.300,k=S(t,.3,.5,.8);push(S(t,a,.42,1),()=>list({}),()=>room({}));if(t<a+.4)G({dy:-150*(1-k*(1-E(t,a+.05,.25))),s:1-.04*pr(t,a),x:196.500,y:92},()=>card(56));hit(196.500,92,t,a);break}
case 'bu-etc-alarms':{const a=.6;push(S(t,a,.42,1),()=>list({pt:{0:pr(t,a)}}),()=>alarms({ap:seq(t,a+.12,.06)}));hit(282,81,t,a);break}
case 'bu-etc-bg':{const n=+(opt('b')||2),a=1;bgp({ap:seq(t,.1,.05),n,k:E(t,a,.35)});hit(75+n%3*121,394+Math.floor(n/3)*114,t,a);break}
case 'bu-etc-bgroom':{return room({bk:E(t,.7,.6),b2:+(opt('b')||2)});break}
default:{const k=S(t,.4,.5,.8);if(opt('w')==='l'){K.bc=W;lb(()=>HM.wall(0));tm(T('12월 25일 금요일'),196.500,150,20,600,W);tm('9:41',196.500,238,92,600,W);G({a:c01(k),dy:(1-k)*90,s:.92+.08*c01(k),x:196.500,y:700},()=>card(660));hom(W)}else{list({});G({dy:-150*(1-k*(1-E(t,2.700,.3)))},()=>card(56))}}}},K.one('jn_bu-etc-push',['bu-etc-push','bu-etc-tap','bu-etc-alarms','bu-etc-bg','bu-etc-bgroom'],[D([1,2.600],{opts:[seg('nt','알림',[['','메시지'],['p','사진'],['d','기념일']]),seg('w','자리',[['','앱 위쪽'],['l','잠금 화면']])]}),
 D([.9,2.200]),
 D([1.300,2.200]),
 D([.9,2.200],{opts:[seg('b','배경',[['','노을'],['3','민트'],['4','하늘'],['5','밤']])]}),
 D([.6,1.700],{opts:[seg('b','배경',[['','노을'],['3','민트'],['4','하늘'],['5','밤']])]})]));
K.acts('jn_bu-etc-push',[['bu-etc-push','알림 수신'],['bu-etc-tap','알림 눌러 채팅방으로'],['bu-etc-alarms','알림 화면 진입'],['bu-etc-bg','채팅방 배경 고르기'],['bu-etc-bgroom','채팅방 배경 변경']],{'bu-etc-push':{dur:3.2,parts:[1,2.6],box:[393,852],spec:{"el":"아티스트 얼굴, 앱 아이콘, 내용","steps":"위에서 톡 내려왔다가 올라감 (잠금 화면은 아래에서 떠오름)","enter":"빈 자리","hold":"","exit":"알림"},rl:null,ond:0,poster:null,k:["nt:,p,d","w:,l","ly:,bg,ph,tx,ui"]},
'bu-etc-tap':{dur:3,parts:[0.9,2.2],box:[393,852],spec:{"el":"알림, 대화방","steps":"내려온 알림을 누르면 대화방이 밀려 들어옴","enter":"메인 목록","hold":"","exit":"대화방"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'bu-etc-alarms':{dur:2.6,parts:[1.3,2.2],box:[393,852],spec:{"el":"종 단추, 알림 줄","steps":"종을 누르면 화면이 들어오고 알림이 차례로 나타남","enter":"메인 목록","hold":"","exit":"알림 화면"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'bu-etc-bg':{dur:3.4,parts:[0.9,2.2],box:[393,852],spec:{"el":"배경 칸, 미리 보기","steps":"칸을 누르면 테두리가 옮겨 가고 위쪽 미리 보기가 부드럽게 바뀜","enter":"기본 배경","hold":"","exit":"새 배경"},rl:null,ond:0,poster:null,k:["b:,3,4,5","ly:,bg,ph,tx,ui"]},
'bu-etc-bgroom':{dur:2.6,parts:[0.6,1.7],box:[393,852],spec:{"el":"대화방 바탕","steps":"대화방 바탕이 다른 색으로 부드럽게 바뀜","enter":"기본 배경","hold":"","exit":"새 배경"},rl:null,ond:0,poster:null,k:["b:,3,4,5","ly:,bg,ph,tx,ui"]}});
})();

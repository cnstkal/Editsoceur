/* 06 새 메시지 알림, 알림 화면 진입, 읽음, 안 읽은 숫자 */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,grad,tw,wrap,touch,roll}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm}=IG,{W,PK,GY,TX,SB,OR,PL,V,F,bg,hom,hit,pr,seq,AP,tr,up,push,over,q,ib,mark,word,app,por,av,ph,vid,AR,MY,btn,pill,title,top,nav,day,toast,cur,splash,arow,list,LS,crow,chats,DM,szh,bub,voice,room,vbar,pp,prof,TK,tcard,shop,mytk,done,AL,alarms}=FO,D=(p,o)=>Object.assign({parts:p},o);
const e=()=>opt('nt')==='p'?[1,AR()[1][0],T('사진을 보냈습니다.')]:opt('nt')==='t'?[null,'fromm',T('이용권이 갱신됐어요')]:[0,AR()[0][0],T('드디어 공연 끝! 고마워 김프롬🫶')],card=(y,wh)=>{const x=e();K.shade(24,8,'rgba(0,0,0,.14)',()=>lb(()=>rr(12,y,369,72,24,'rgba(255,255,255,.96)')));if(x[0]==null)app(46,y+36,40);else{av(x[0],46,y+36,20);lb(()=>rr(50,y+40,21,21,6.500,W));app(60.500,y+50.500,18)}tl(x[1],80,y+31,15,700,TX);tl(x[2],80,y+53,14.500,400,TX,'left',280);tr(T('지금'),365,y+29,12.500,400,SB)},NK=seg('nt','알림',[['','메시지'],['p','사진'],['t','이용권']]);
/* 알림: 한 모션. 고른 동작에 따라 이어 그림 */
V(6,'push','알림',3.200,'아티 얼굴, 앱 아이콘, 이름, 내용|위에서 톡 내려왔다가 올라감 (잠금 화면은 아래에서 떠오름)|빈 자리|알림',2,t=>{switch((K.O.opt||{})['jn_fr-alert-push']){
case 'fr-alert-open':{const a=.6;push(S(t,a,.42,1),()=>list({pb:pr(t,a)}),()=>alarms({ap:seq(t,a+.12,.06)}));hit(363,85,t,a);break}
case 'fr-alert-read':{const a=.8;alarms({r:E(t,a,.3)});hit(345,80,t,a);break}
case 'fr-alert-tap':{const a=1.300,k=S(t,.3,.5,.8),u=S(t,a,.42,1);push(u,()=>list({}),()=>room({}));if(t<a+.4)G({dy:-150*(1-k*(1-E(t,a+.05,.25))),s:1-.04*pr(t,a),x:196.500,y:92},()=>card(56));hit(196.500,92,t,a);break}
case 'fr-alert-badge':{const B=[.6,1.300,2],n=B.filter(b=>t>b).length,l=B[n-1]||9;list({nv:{n:Math.max(1,n),nk:n?S(t,l,.32,.45)*.45+.55:0}});break}
default:{const k=S(t,.4,.5,.8),w=opt('w');if(w==='l'){K.bc=W;lb(()=>HM.wall(0));tm(T('12월 25일 금요일'),196.500,150,20,600,W);tm('9:41',196.500,238,92,600,W);G({a:c01(k),dy:(1-k)*90,s:.92+.08*c01(k),x:196.500,y:700},()=>card(660));hom(W)}else{list({});G({dy:-150*(1-k*(1-E(t,2.700,.3)))},()=>card(56))}}}},K.one('jn_fr-alert-push',['fr-alert-push','fr-alert-open','fr-alert-read','fr-alert-tap','fr-alert-badge'],[D([1,2.600],{opts:[NK,seg('w','자리',[['','앱 위쪽'],['l','잠금 화면']])]}),
 D([1.300,2.200]),
 D([.7,1.500]),
 D([.9,2.200]),
 D([.5,2.500])]));
K.acts('jn_fr-alert-push',[['fr-alert-push','새 메시지 알림'],['fr-alert-open','알림 화면 진입'],['fr-alert-read','모두 읽음'],['fr-alert-tap','알림 눌러 대화방으로'],['fr-alert-badge','안 읽은 숫자 올라가기']],{'fr-alert-push':{dur:3.2,parts:[1,2.6],box:[393,852],spec:{"el":"아티 얼굴, 앱 아이콘, 이름, 내용","steps":"위에서 톡 내려왔다가 올라감 (잠금 화면은 아래에서 떠오름)","enter":"빈 자리","hold":"","exit":"알림"},rl:null,ond:0,poster:null,k:["nt:,p,t","w:,l","ly:,bg,ph,tx,ui"]},
'fr-alert-open':{dur:2.6,parts:[1.3,2.2],box:[393,852],spec:{"el":"종 단추, 알림 줄","steps":"종을 누르면 화면이 들어오고 알림이 차례로 나타남","enter":"목록","hold":"","exit":"알림 화면"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'fr-alert-read':{dur:2.4,parts:[0.7,1.5],box:[393,852],spec:{"el":"분홍 바탕, 빨간 점","steps":"누르면 분홍 바탕과 점이 함께 사라짐","enter":"안 읽은 알림","hold":"","exit":"읽은 알림"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'fr-alert-tap':{dur:3,parts:[0.9,2.2],box:[393,852],spec:{"el":"알림, 대화방","steps":"내려온 알림을 누르면 대화방이 밀려 들어옴","enter":"목록","hold":"","exit":"대화방"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'fr-alert-badge':{dur:3.2,parts:[0.5,2.5],box:[393,852],spec:{"el":"아래 탭 숫자","steps":"1 → 2 → 3으로 바뀔 때마다 톡톡 튐","enter":"숫자 1","hold":"","exit":"숫자 3"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();

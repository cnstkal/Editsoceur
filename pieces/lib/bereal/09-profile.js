/* 09 프로필 */
(function(){
const {O,lerp,E,S,IO,T,G,clip,rr,cir,line,grad,tw,wrap,touch}=K,{c01,opt,lb,lp,lt,lu,seg,push:nav,ty,IOe,kb,ask,DIR}=IG,{W,BK,MU,CD,C2,LN,RD,BL,GN,YL,KT,V,F,bg,hit,pr,seq,AP,tl,tm,tr,para,pm,q,ib,logo,pic,self,PW,PHH,dual,blur,btn,sw,rows,head,sheet,toast,tst,skel,spin,av,un,nm,cur,inp,EMJ,rm,app,mmss,PS,top,post,HP,HH,feed,capb,CY,cam,send,CM,det,cbar,prof,cell,CW,CH,cpos,mem,day,frow,frs,PN,NK,push}=BR;;
/* 프로필: 한 모션. 고른 동작에 따라 이어 그림 */
V(9,'me-in','프로필',2.800,'프로필 사진, 이름, 친구 수, 추억|오른쪽 위 사진을 누르면 프로필이 밀려 들어오고 내용이 차례로 나타남|피드|내 프로필',2,t=>{switch((K.O.opt||{})['jn_br-me-in']){
case 'br-me-photo':{const a=.5,b=1.700,k=S(t,b+.35,.45,.7);prof({ai:t>b+.45?3:0,as:t>b+.3?1-.35*Math.sin(Math.PI*c01((t-b-.3)/.35)):1-.05*pr(t,a)});sheet(S(t,a+.1,.42,1)*(1-E(t,b+.15,.28)),470,y=>{tm(T('사진 선택'),196.500,y+48,19,800);for(let i=0;i<9;i++){const x=16+(i%3)*122,Y=y+70+Math.floor(i/3)*128;G({s:i===1?1-.06*pr(t,b):1,x:x+58,y:Y+61},()=>i===1?lp(()=>av(3,x+58,Y+61,57)):pic(i,x,Y,117,122,10))}});hit(196.500,192,t,a);hit(196.500,513,t,b);break}
case 'br-me-edit':{const s=T('하루에 한 번, 진짜 나'),y=ty(t,1,s,11),a=3.400,k=S(t,.5,.4,1)*(1-E(t,a,.3)),g=c01(S(t,a+.1,.45,1));prof({bio:s});if(g<1)G({dy:860*g},()=>{bg();head(T('프로필 편집'),{x:1,r:T('저장')});av(0,196.500,186,50);tm(T('사진 바꾸기'),196.500,262,15,600,MU);[[T('이름'),nm(0)],[T('사용자 이름'),un(0)],[T('소개'),y.s],[T('위치'),T('서울')]].forEach((e,i)=>{const Y=284+i*62;tl(e[0],20,Y+37,15.500,500,MU);const v=e[1]||T('소개를 써 보세요');tl(v,130,Y+37,16,e[1]?600:400,e[1]?W:MU,'left',240);if(i===2&&t>.45&&t<a)cur(131+(e[1]?tw(e[1],16,600):0),Y+31,t);lb(()=>rr(20,Y+61,353,.8,0,LN))});kb(k,y,{})});hit(200,440,t,.45);hit(355,84,t,a);break}
case 'br-me-count':{return prof({fr:Math.round(48*E(t,.3,1.300))});break}
case 'br-me-share':{const a=.5,b=1.800,k=S(t,a+.1,.42,1)*(1-E(t,b+.15,.28));prof({pr:[0,pr(t,a)]});sheet(k,330,y=>{av(0,196.500,y+74,38);tm('bere.al/'+un(0),196.500,y+142,20,800);tm(T('친구에게 내 프로필을 보내 보세요.'),196.500,y+166,14.500,400,MU);btn(24,y+196,345,52,T('링크 복사'),{w:1,ic:'link',p:pr(t,b)});btn(24,y+258,345,48,T('다른 방법으로 공유'),{ic:'share'})});hit(196.500,679,t,a);hit(196.500,744,t,b);break}
default:{const k=S(t,.6,.45,1);nav(k,()=>feed({top:{p:{m:pr(t,.5)}}}),()=>prof({ap:seq(t,.8,.12)}));hit(365,84,t,.5);}}},K.one('jn_br-me-in',['br-me-in','br-me-photo','br-me-edit','br-me-count','br-me-share'],[{parts:[1.600,2.400]},
 null,
 {parts:[.4,4.100]},
 null,
 {parts:[1.100,2.600]}]));
K.acts('jn_br-me-in',[['br-me-in','내 프로필 열기'],['br-me-photo','프로필 사진 바꾸기'],['br-me-edit','프로필 편집'],['br-me-count','친구 수 올라가기'],['br-me-share','프로필 공유']],{'br-me-in':{dur:2.8,parts:[1.6,2.4],box:[393,852],spec:{"el":"프로필 사진, 이름, 친구 수, 추억","steps":"오른쪽 위 사진을 누르면 프로필이 밀려 들어오고 내용이 차례로 나타남","enter":"피드","hold":"","exit":"내 프로필"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'br-me-photo':{dur:3.4,parts:null,box:[393,852],spec:{"el":"사진첩, 프로필 사진","steps":"사진을 누르고 새 사진을 고르면 둥근 사진이 뒤집히듯 바뀜","enter":"지금 사진","hold":"","exit":"새 사진"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'br-me-edit':{dur:4.6,parts:[0.4,4.1],box:[393,852],spec:{"el":"이름, 사용자 이름, 소개, 키보드","steps":"소개를 누르고 글을 쓴 뒤 저장하면 프로필에 나타남","enter":"편집 화면","hold":"","exit":"바뀐 프로필"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'br-me-count':{dur:2.4,parts:null,box:[393,852],spec:{"el":"친구 수, 비리얼 수, 연속 날짜","steps":"숫자가 빠르게 올라가 멈춤","enter":"0","hold":"","exit":"친구 수"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'br-me-share':{dur:3,parts:[1.1,2.6],box:[393,852],spec:{"el":"공유 판, 주소","steps":"프로필 공유를 누르면 판이 올라오고 주소를 복사함","enter":"내 프로필","hold":"","exit":"복사됨"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();

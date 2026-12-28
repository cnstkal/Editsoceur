/* ── 01 시작 페이지 ── */
(function(){
const {O,lerp,E,S,IO,L,G,clip,rr,txt,touch,press}=K,{ink}=PH,{wbox,sep}=MP,{W,BL,c01,lu,V,seg,fit,scr,q,appi,start,bar,dim,hs,IOe,setDK,tp,load}=SF,op=SF.opt;
let LB=W;
const mk0=(x,y)=>q('plus',x,y,24,BL);
/* 시작 페이지: 한 모션. 고른 동작에 따라 이어 그림 */
V(1,'safari-launch','시작 페이지',2.800,'홈 화면, Safari 아이콘, 시작 페이지|아이콘에서 화면이 커지며 시작 페이지가 나타남 → 항목이 차례로 올라옴 (종료는 반대)|홈 화면|시작 페이지',2,t=>{switch((K.O.opt||{})['jn_safari-launch']){
case 'safari-start-page':{const b=+(op('bg')||0);if(b)setDK(1);start({t,at:.2,bg:b});bar({empty:1,back:0});break}
case 'safari-start-scroll':{const e=IOe(t,.5,.7)*.55+.45*E(t,1.100,1.300);start({sc:K.roll(t,e*300,260,300)});bar({empty:1,back:0,k:0});touch(200,620-190*IOe(t,.5,.7),IO(t,.3,1.200,.15));break}
case 'safari-favorite-open':{const a=.7;if(t<a+.250){start({pr:0,p:press(t,a-.15)});bar({empty:1,back:0})}else{const o=load(0,t,a+.2,1.500);bar(o);G({a:1-E(t,a+.250,.3)},()=>start({}))}tp(56,154,t,a);break}
case 'safari-start-customize':{const x=op('cu')==='x',a=.7,b=2,k=x?1-S(t,a,.45,1):S(t,a,.5,.88);start({sc:300});bar({empty:1,back:0});dim(.2*c01(k));hs(lerp(872,110,k),L('시작 페이지 사용자화','Customize Start Page'),y=>{wbox(16,y+84,361,58,28);txt(L('모든 기기에서 시작 페이지 사용','Use Start Page on All Devices'),36,y+119,fit(L('모든 기기에서 시작 페이지 사용','Use Start Page on All Devices'),16.500,235,500),500,ink());FID.sw(296,y+99,1,0);const R=[['mark',L('즐겨찾기','Favorites')],['clock',L('자주 방문한 사이트','Frequently Visited')],['shield',L('개인정보 보호 리포트','Privacy Report')],['glass',L('읽기 목록','Reading List')],['tabs',L('최근에 닫은 탭','Recently Closed Tabs')]];wbox(16,y+160,361,R.length*56+4,28);R.forEach((r,i)=>{const Y=y+162+i*56,s=i===1?1-(x?1:S(t,b,.35,.85)):1;q(r[0],46,Y+28,22,BL);txt(r[1],74,Y+34,16.500,500,ink());FID.sw(296,Y+13,s,i===1&&!x?press(t,b-.15):0);if(i<R.length-1)sep(74,Y+55.500,290)});txt(L('배경 이미지','Background Image'),30,y+486,17,700,ink());[0,1,2,3].forEach(i=>{const X=18+i*92;clip(X,y+502,82,120,16,()=>{if(i===0){rr(X,y+502,82,120,0,O.dark?'#2c2c30':W);mk0(X+41,y+562)}else G({s:.21,x:0,y:0,dx:X,dy:y+502-20},()=>HM.wall(i))});if(i===1)rr(X-2.500,y+499.500,87,125,18,null,BL,3)})},{r:'x',l:0,pr:x?press(t,a-.15):0});if(x)tp(350,148,t,a);else{tp(196,683,t,a);tp(328,300,t,b)}break}
case 'safari-start-background':{const k=E(t,.9,.7);start({});bar({empty:1,back:0});if(k>0)G({a:k},()=>{setDK(1);start({bg:1});bar({empty:1,back:0})});break}
default:{const x=op('dir')==='x',k=x?1-S(t,.6,.5,.9):S(t,.6,.5,.86),u=c01(k),X=lerp(166,0,k),Y=lerp(752,0,k),w=lerp(62,393,k),h=lerp(62,852,k);LB=u>.93&&!O.dark?'#000':W;lu(()=>{HM.wall(0);HM.home({t:0,k:1})});clip(X,Y,w,h,lerp(15,55,u),()=>G({s:w/393,x:0,y:0,dx:X,dy:Y},()=>{if(x)start({});else start({t,at:.85});bar({empty:1,back:0,a:x?1:E(t,.9,.3)})}));if(u<1)lu(()=>G({a:1-c01(u*3)},()=>appi(X,Y,w)));}}},K.one('jn_safari-launch',['safari-launch','safari-start-page','safari-start-scroll','safari-favorite-open','safari-start-customize','safari-start-background'],[{parts:[.6,2],opts:[seg('dir','동작',[['','실행'],['x','종료']])],scr:{get bar(){return LB}}},
 {parts:[1.200,2.600],opts:[seg('bg','배경',[['','기본'],['1','배경 사진']])]},
 {parts:[.5,2.700]},
 {parts:[.7,3]},
 {parts:[.7,2.400],opts:[seg('cu','동작',[['','열기'],['x','닫기']])]},
 {parts:[.9,1.700]}]));
K.acts('jn_safari-launch',[['safari-launch','Safari 앱 실행·종료'],['safari-start-page','시작 페이지 등장'],['safari-start-scroll','시작 페이지 스크롤'],['safari-favorite-open','즐겨찾기 눌러 페이지 열기'],['safari-start-customize','시작 페이지 사용자화 열기·닫기'],['safari-start-background','시작 페이지 배경 바꾸기']],{'safari-launch':{dur:2.8,parts:[0.6,2],box:[393,852],spec:{"el":"홈 화면, Safari 아이콘, 시작 페이지","steps":"아이콘에서 화면이 커지며 시작 페이지가 나타남 → 항목이 차례로 올라옴 (종료는 반대)","enter":"홈 화면","hold":"","exit":"시작 페이지"},rl:null,ond:0,poster:null,k:["dir:,x","ly:,web,ui"]},
'safari-start-page':{dur:2.6,parts:[1.2,2.6],box:[393,852],spec:{"el":"즐겨찾기, 자주 방문한 사이트, 개인정보 보호 리포트","steps":"묶음마다 아래에서 차례로 올라옴","enter":"빈 화면","hold":"","exit":"시작 페이지"},rl:null,ond:0,poster:null,k:["bg:,1","ly:,web,ui"]},
'safari-start-scroll':{dur:3.8,parts:[0.5,2.7],box:[393,852],spec:{"el":"시작 페이지 전체, 읽기 목록, 편집 버튼","steps":"밀어 올리면 아래 항목이 보임 → 주소창이 작아짐 → 미끄러지다 멈춤","enter":"맨 위","hold":"","exit":"맨 아래"},rl:null,ond:0,poster:null,k:["ly:,web,ui"]},
'safari-favorite-open':{dur:3.8,parts:[0.7,3],box:[393,852],spec:{"el":"즐겨찾기 아이콘, 주소창, 웹페이지","steps":"아이콘을 누름 → 주소창에 파란 막대가 차오름 → 페이지가 나타남","enter":"시작 페이지","hold":"","exit":"웹페이지"},rl:null,ond:0,poster:null,k:["ly:,web,ui"]},
'safari-start-customize':{dur:3.8,parts:[0.7,2.4],box:[393,852],spec:{"el":"편집 버튼, 사용자화 카드, 스위치","steps":"편집을 누름 → 카드가 올라옴 → 스위치를 끄면 바뀜 (닫기는 카드가 내려감)","enter":"시작 페이지","hold":"","exit":"사용자화 카드"},rl:null,ond:0,poster:null,k:["cu:,x","ly:,web,ui"]},
'safari-start-background':{dur:3.2,parts:[0.9,1.7],box:[393,852],spec:{"el":"시작 페이지, 배경 사진","steps":"배경이 부드럽게 바뀌고 글자가 밝은 색으로 바뀜","enter":"기본 배경","hold":"","exit":"배경 사진"},rl:null,ond:0,poster:null,k:["ly:,web,ui"]}});
})();

/* 01 시작·홈 */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,tw,touch}=K,{c01,lb,lu,seg,opt,tl,tm}=IG,{hit,pr,seq,over}=FO,{V,home,homeL,homeTop,bg,mas,logo,word,dock,srch,me,pp,PD,pin,tabs,TBS,TL,RD,BK,hom}=PI,D=(p,o)=>Object.assign({parts:p},o);
/* 홈 피드: 한 모션. 고른 동작에 따라 이어 그림 */
V(1,'splash','홈 피드',2.600,'P 로고, 홈 화면|로고가 톡 뜬 뒤 홈이 나타나며 핀이 하나씩 올라옴|흰 화면|홈',3,t=>{switch((K.O.opt||{})['jn_pi-start-splash']){
case 'pi-start-load':{return home({sk:j=>E(t,.6+j*.13,.4)});break}
case 'pi-start-scroll':{const z=[.5,1.600,2.700],y=K.roll(t,z.reduce((s,a)=>s+430*E(t,a,.95),0),430,2300);home({y});z.forEach(a=>touch(200,lerp(640,330,E(t,a,.3)),IO(t,a-.15,a+.3,.1)));break}
case 'pi-start-tab':{const i=+opt('i')||1,a=.7,k=E(t,a,.35),x={1:80,2:155,3:252}[i];home(t<a+.12?{tab:k*i}:{tab:k*i,L:TL[i],ap:seq(t,a+.12,.06)});hit(x,124,t,a);break}
case 'pi-start-refresh':{const r=1.850,d=t<1?74*E(t,.4,.6):74*(1-E(t,r,.35)),L=[9,18,10,12,13,0,15,16,6,4,20,2,8,24];home({dy:d,L:t>r?L:null,ap:t>r?seq(t,r,.05):0});if(d>4)G({a:c01(d/40)},()=>lu(()=>{cir(196.500,146+d/2-4,17,RD?'#e2e2e0':0);[0,1,2].forEach(i=>{const q=t*5+i*2.094;cir(196.500+7*Math.cos(q),142+d/2+7*Math.sin(q),2.800,'#62625b')})}));homeTop({});touch(196,lerp(260,420,E(t,.4,.6)),IO(t,.25,1.100,.12));break}
case 'pi-start-open':{const j=+opt('i2')||0,a=.7,k=S(t,a+.05,.45,1),e=homeL({})[j],h=Math.min(630,393*PD[e.i][1]);home({z:{[j]:pr(t,a)},hide:k>.002?j:-1});if(k>.002){lb(()=>G({a:c01(k)},()=>rr(-2,-2,397,860,0,'#fff')));const u=Math.min(1,k);pin({i:e.i,im:0,k:E(t,a+.28,.3)});pp(e.i,lerp(e.x,0,u),lerp(e.y,0,u),lerp(e.w,393,u),lerp(e.h,h,u),lerp(16,20,u));if(k>.98)pin({i:e.i})}hit(e.x+e.w/2,e.y+110,t,a);break}
case 'pi-start-dock':{const a=.7,b=2.100,u=E(t,a,.22),v=E(t,b,.22);if(u<1)home({dp:{1:pr(t,a)}});if(u>0&&v<1)G({a:u},()=>srch({ap:seq(t,a+.05,.05),dp:{2:pr(t,b)}}));if(v>0)G({a:v},()=>me({ap:seq(t,b+.05,.05)}));hit(190,798,t,a);hit(350,798,t,b);break}
default:{const a=1.150,k=E(t,a,.3);if(k<1){bg();const s=S(t,.15,.6,.65);G({s:(.5+.5*s)*(1+.35*k),a:c01(s*1.500),x:196.500,y:420},()=>lu(()=>logo(196.500,420,96)));hom()}if(k>0)G({a:k},()=>home({ap:seq(t,a+.05,.05),dk:S(t,a+.2,.5,.9)}));}}},K.one('jn_pi-start-splash',['pi-start-splash','pi-start-load','pi-start-scroll','pi-start-tab','pi-start-refresh','pi-start-open','pi-start-dock'],[D([1.200,2.100]),
 D([.6,2]),
 D([.5,3.600]),
 D([.6,1.900],{opts:[seg('i','주제',[['','인테리어'],['2','포스터'],['3','배경화면']])]}),
 D([.5,2.300]),
 K.ren(D([.6,1.700],{opts:[seg('i','핀',[['','창가'],['1','파스타'],['2','테라초']])]}),{"i":"i2"}),
 D([.6,2.900])]));
K.acts('jn_pi-start-splash',[['pi-start-splash','앱 켜기'],['pi-start-load','피드 불러오기'],['pi-start-scroll','피드 스크롤'],['pi-start-tab','추천 탭 바꾸기'],['pi-start-refresh','당겨서 새로 고침'],['pi-start-open','핀 눌러 크게 보기'],['pi-start-dock','아래 메뉴로 화면 바꾸기']],{'pi-start-splash':{dur:2.6,parts:[1.2,2.1],box:[393,852],spec:{"el":"P 로고, 홈 화면","steps":"로고가 톡 뜬 뒤 홈이 나타나며 핀이 하나씩 올라옴","enter":"흰 화면","hold":"","exit":"홈"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'pi-start-load':{dur:2.8,parts:[0.6,2],box:[393,852],spec:{"el":"색 칸, 핀 이미지","steps":"색만 채운 칸이 먼저 자리를 잡고 이미지가 하나씩 선명해짐","enter":"색 칸","hold":"","exit":"홈 피드"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'pi-start-scroll':{dur:4.2,parts:[0.5,3.6],box:[393,852],spec:{"el":"벽돌 배치 핀 목록","steps":"손가락으로 넘기면 새 핀이 이어서 나옴","enter":"홈 맨 위","hold":"","exit":"아래쪽 피드"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'pi-start-tab':{dur:2.8,parts:[0.6,1.9],box:[393,852],spec:{"el":"위쪽 탭, 핀 목록","steps":"밑줄이 미끄러지고 그 주제의 핀으로 바뀜","enter":"추천","hold":"","exit":"고른 주제"},rl:null,ond:0,poster:null,k:["i:,2,3","ly:,bg,ph,tx,ui"]},
'pi-start-refresh':{dur:3.2,parts:[0.5,2.3],box:[393,852],spec:{"el":"핀 목록, 도는 점","steps":"아래로 당기면 점이 돌고 새 핀으로 바뀜","enter":"홈","hold":"","exit":"새 피드"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'pi-start-open':{dur:2.6,parts:[0.6,1.7],box:[393,852],spec:{"el":"누른 카드, 핀 상세","steps":"카드가 그 자리에서 커지며 상세 화면이 됨","enter":"홈","hold":"","exit":"핀 상세"},rl:null,ond:0,poster:null,k:["i2:,1,2","ly:,bg,ph,tx,ui"]},
'pi-start-dock':{dur:3.8,parts:[0.6,2.9],box:[393,852],spec:{"el":"떠 있는 아래 메뉴","steps":"검색과 프로필을 차례로 누르면 화면이 바뀜","enter":"홈","hold":"","exit":"프로필"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();

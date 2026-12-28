/* 01 시작·홈 */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,tw,touch,shade}=K,{c01,opt,lb,lp,lt,lu,seg,cut,DIR,tl,tm}=IG,{hit,pr,seq,AP,push,over}=FO,{V,P,OR,q,logo,home,track,player,feed,srch,libr,mini,tabs,hom,sheet,mi,btn,pic,bg}=SC,D=(p,o)=>Object.assign({parts:p},o);
/* 홈: 한 모션. 고른 동작에 따라 이어 그림 */
V(1,'launch','홈',2.600,'주황 화면, 로고, 홈|로고가 커졌다가 홈으로 넘어감|주황 화면|홈',3,t=>{switch((K.O.opt||{})['jn_sc-start-launch']){
case 'sc-start-home':{return home({ap:seq(t,.2,.09),mk:S(t,.7,.5,.85)});break}
case 'sc-start-scroll':{const p=K.roll(t,220*(E(t,.5,.9)+E(t,1.900,.9)),220,480);home({sy:p});break}
case 'sc-start-swipe':{const k=S(t,.5,.7,1);home({sx:158*1.500*k});break}
case 'sc-start-play':{const a=.7;home({on:0,ok:S(t,a+.05,.35,.6),mi:0,m:t>a?{nx:1,nk:E(t,a+.1,.35),f:.02+.02*(t-a)}:{f:.3}});hit(91,222,t,a);break}
case 'sc-start-mini':{const k=S(t,.5,.5,.8),x=opt('dir')==='x';home({mk:x?1-S(t,.5,.4,1):k,mi:1});break}
case 'sc-start-full':{const a=.6,x=opt('dir')==='x',k=x?1-S(t,a+.03,.45,1):S(t,a+.03,.45,1);home({mi:1,m:{f:.3}});if(k>.002)G({dy:(1-c01(k))*852},()=>clip(0,0,393,852,0,()=>player({i:1,s:18+t})));x?hit(352,93,t,a):hit(180,735,t,a);break}
case 'sc-start-tabs':{const z=[.6,1.400,2.200],k=t<z[0]?0:t<z[1]?1:t<z[2]?3:4;[home,feed,0,()=>srch({}),libr][k]({});hit([120,273,350][k===0?0:k===1?1:2],790,t,k===0?z[0]:k===1?z[1]:z[2]);if(k===1)K.bc='#fff';break}
case 'sc-start-create':{const a=.6;home({tp:{2:pr(t,a)}});sheet(S(t,a+.03,.42,1),186,y=>{tl('Create',20,y+44,18,700,P.tx());mi('up','Upload a track',y+62);mi('pladd','Create a playlist',y+112)});hit(196.500,795,t,a);break}
case 'sc-start-login':{lb(()=>rr(-2,-2,397,860,0,'#111'));const ap=seq(t,.2,.12);AP(ap,0,()=>lu(()=>logo(72,560,92)));AP(ap,1,()=>['Where music','discovery begins'].forEach((s,i)=>tl(s,26,628+i*43,36,800,'#fff')));AP(ap,2,()=>btn(26,706,341,48,T('시작하기'),{bg:'#fff',c:'#111'}));hom('#fff');K.bc='#fff';break}
default:{const u=E(t,1.100,.4),k=S(t,.15,.55,.7);home({ap:seq(t,1.200,.08),mk:S(t,1.600,.5,.85)});if(u<1){G({a:1-u},()=>{lb(()=>rr(-2,-2,397,860,0,OR));lu(()=>G({s:(.6+.4*k)*(1+.25*u),a:c01(k*1.500),x:196.500,y:426},()=>logo(196.500,426,130,'#fff')))});K.bc=u<.5?'#fff':null}}}},K.one('jn_sc-start-launch',['sc-start-launch','sc-start-home','sc-start-scroll','sc-start-swipe','sc-start-play','sc-start-mini','sc-start-full','sc-start-tabs','sc-start-create','sc-start-login'],[D([1.300,2.100]),
 D([1.200,1.900]),
 D([.4,3.200]),
 D([.5,1.900]),
 D([.7,2.200]),
 D([.5,1.800],{opts:[DIR('올라오기','내려가기')]}),
 D([.6,1.800],{opts:[DIR('열기','닫기')]}),
 D([.6,2.800]),
 D([.6,1.800]),
 D([.9,2])]));
K.acts('jn_sc-start-launch',[['sc-start-launch','앱 켜기'],['sc-start-home','홈 화면 등장'],['sc-start-scroll','홈 스크롤'],['sc-start-swipe','카드 옆으로 넘기기'],['sc-start-play','카드 눌러 재생'],['sc-start-mini','미니 플레이어 올라오기'],['sc-start-full','미니 플레이어에서 크게 열기'],['sc-start-tabs','탭 옮기기'],['sc-start-create','+ 눌러 만들기'],['sc-start-login','시작 화면']],{'sc-start-launch':{dur:2.6,parts:[1.3,2.1],box:[393,852],spec:{"el":"주황 화면, 로고, 홈","steps":"로고가 커졌다가 홈으로 넘어감","enter":"주황 화면","hold":"","exit":"홈"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-start-home':{dur:2.4,parts:[1.2,1.9],box:[393,852],spec:{"el":"위 줄, 추천 카드, 새 트랙, 미니 플레이어","steps":"칸이 차례로 올라오고 미니 플레이어가 올라옴","enter":"빈 화면","hold":"","exit":"홈"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-start-scroll':{dur:3.6,parts:[0.4,3.2],box:[393,852],spec:{"el":"추천·새 트랙·인기·아티스트","steps":"콘텐츠만 위로 밀리고 탭과 미니 플레이어는 그대로","enter":"홈 맨 위","hold":"","exit":"홈 아래쪽"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-start-swipe':{dur:2.6,parts:[0.5,1.9],box:[393,852],spec:{"el":"추천 카드","steps":"카드 줄이 옆으로 흐르다 멈춤","enter":"첫 카드","hold":"","exit":"다음 카드"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-start-play':{dur:3,parts:[0.7,2.2],box:[393,852],spec:{"el":"추천 카드, 미니 플레이어","steps":"카드에 주황 재생 표시가 뜨고 미니 플레이어가 바뀜","enter":"홈","hold":"","exit":"재생 중"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-start-mini':{dur:2.4,parts:[0.5,1.8],box:[393,852],spec:{"el":"미니 플레이어","steps":"아래에서 톡 올라옴","enter":"홈","hold":"","exit":"재생 중인 홈"},rl:null,ond:0,poster:null,k:["dir:,x","ly:,bg,ph,tx,ui"]},
'sc-start-full':{dur:2.8,parts:[0.6,1.8],box:[393,852],spec:{"el":"미니 플레이어, 전체 플레이어","steps":"누르면 전체 플레이어가 아래에서 덮음","enter":"홈","hold":"","exit":"전체 플레이어"},rl:null,ond:0,poster:null,k:["dir:,x","ly:,bg,ph,tx,ui"]},
'sc-start-tabs':{dur:3.6,parts:[0.6,2.8],box:[393,852],spec:{"el":"아래 탭 다섯","steps":"누른 탭이 주황이 되고 화면이 바뀜","enter":"홈","hold":"","exit":"라이브러리"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-start-create':{dur:2.6,parts:[0.6,1.8],box:[393,852],spec:{"el":"만들기 판","steps":"+를 누르면 판이 올라옴","enter":"홈","hold":"","exit":"만들기 판"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-start-login':{dur:2.6,parts:[0.9,2],box:[393,852],spec:{"el":"로고, 큰 문구, 단추","steps":"글과 단추가 차례로 올라옴","enter":"검은 화면","hold":"","exit":"시작 화면"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();

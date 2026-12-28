/* 07 따로 저장하는 부품 */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,tw,touch,shade}=K,{c01,opt,lb,lp,lt,lu,seg,cut,tl,tm}=IG,{hit,pr,seq,AP}=FO,{V,F,P,OR,q,logo,wave,tag,row,cv,pic,ti,ar,TK,eq,mini,fly,toast,fol,mm,du}=SC,D=(p,o)=>Object.assign({parts:p},o),SG=seg('i','곡',[['','새벽 두 시'],['1','읽씹'],['3','주말엔 뛰어'],['7','Concrete 132']]),si=()=>+opt('i')||0;
SC.ban=k=>{if(k<=.003)return;G({dy:-130*(1-k)},()=>{lb(()=>shade(24,8,'rgba(0,0,0,.18)',()=>rr(12,58,369,72,26,P.mi())));lb(()=>rr(26,74,40,40,10,OR));lu(()=>logo(46,94,28,'#fff'));tl('SoundCloud',78,90,15,600,P.tx());tl(T('한서아님이 새 트랙을 올렸어요'),78,111,14.500,400,P.tx());FO.tr(T('지금'),365,89,13,400,P.sb())})};
/* 교체용 부품: 한 모션. 고른 동작에 따라 이어 그림 */
F('logo','교체용 부품',[300,180],2.200,'로고|톡 커지며 나타남',t=>{switch((K.O.opt||{})['jn_sc-asset-logo']){
case 'sc-asset-wave':{const s=22+Math.max(0,t-.8)*1;wave(si(),0,110,393,90,s/du(si()),{mid:196.500,c:opt('c')==='b'?'#111':'#fff',en:j=>S(t,.1+Math.abs(j-20)*.012,.45,.7)});if(!opt('m2')){const a=mm(s),b=' | '+mm(du(si())),w=tw(a,14,700)+tw(b,14,400)+16,k=S(t,.4,.4,.8);G({s:k,x:196.500,y:108},()=>{lb(()=>rr(196.500-w/2,96,w,24,0,'#111'));tl(a,196.500-w/2+8,113,14,700,'#fff');tl(b,196.500-w/2+8+tw(a,14,700),113,14,400,'#bbb')})}break}
case 'sc-asset-bar':{return wave(si(),20,76,353,60,c01((t-.6)/3.800),{w:2.500,g:1.500,c:opt('c')==='b'?'#111':'#fff',en:j=>S(t,.05+j*.004,.4,.8)});break}
case 'sc-asset-label':{const i=si();[[ti(i),24,800,18],[ar(i),19,400,58],['Behind the track',13,600,94]].forEach((e,j)=>{const k=E(t,.15+j*.12,.4),w=tw(e[0],e[1],e[2])+(j===2?46:28);clip(20,e[3],w*k,e[1]+20,0,()=>tag(e[0],20,e[3],e[1],e[2],j===2?{ic:'wave'}:0))});break}
case 'sc-asset-mini':{return G({dy:-696},()=>mini(si(),{k:S(t,.2,.5,.75),f:.2+t*.02}));break}
case 'sc-asset-bubble':{const k=S(t,.2,.4,.6)*(1-E(t,2,.25)),s=T('이 부분 진짜 미쳤다'),w=tw(s,16,400)+62;G({s:.6+.4*k,a:c01(k*1.500),x:196.500,y:45},()=>{lb(()=>rr(196.500-w/2,23,w,44,22,'rgba(17,17,17,.92)'));pic('a2',196.500-w/2+7,30,30,30,15,'프로필 사진');tl(s,196.500-w/2+46,50.500,16,400,'#fff')});break}
case 'sc-asset-emoji':{const e=['🔥','🤯','❤️'][+opt('e')||0];G({dy:-320,dx:-144},()=>fly(t,.1,e,264));break}
case 'sc-asset-row':{const k=S(t,.15,.45,1);G({a:k,dy:(1-k)*16},()=>{lb(()=>rr(4,2,385,72,12,P.bg()));row(si(),10,{on:t>.8,t})});break}
case 'sc-asset-cover':{const i=si(),k=S(t,.15,.55,.8);G({s:.85+.15*k,a:c01(k*1.500),x:130,y:165},()=>{lb(()=>shade(18,6,'rgba(0,0,0,.18)',()=>rr(10,10,240,310,12,P.bg())));cv(i,22,22,216,6);tl(cut(ti(i),200,17,700),22,268,17,700,P.tx());tl(ar(i),22,291,14.500,400,P.sb());lu(()=>{cir(222,274,17,OR);q('playf',223.500,274,18,'#fff')})});break}
case 'sc-asset-heart':{const u=E(t,.5,.3),k=S(t,.5,.5,.5);lu(()=>G({s:t<.5?1-.12*E(t,.35,.15):.85+.15*k+.15*Math.sin(Math.PI*u),x:70,y:70},()=>q(u>.3?'heaf':'heart',70,70,96,u>.3?OR:P.tx())));break}
case 'sc-asset-follow':{fol(30,13,E(t,.6,.3),{p:pr(t,.6)});hit(68,30,t,.6);break}
case 'sc-asset-push':{return G({dy:-50},()=>SC.ban(S(t,.2,.5,.85)*(1-S(t,2.050,.4,1))));break}
default:{const k=S(t,.2,.6,.65);G({s:.5+.5*k,a:c01(k*1.500),x:150,y:90},()=>opt('m')?lu(()=>{rr(80,20,140,140,32,OR);logo(150,90,96,'#fff')}):lu(()=>logo(150,92,200)));}}},K.one('jn_sc-asset-logo',['sc-asset-logo','sc-asset-wave','sc-asset-bar','sc-asset-label','sc-asset-mini','sc-asset-bubble','sc-asset-emoji','sc-asset-row','sc-asset-cover','sc-asset-heart','sc-asset-follow','sc-asset-push'],[D([.8,1.700],{opts:[seg('m','모양',[['','로고만'],['i','앱 아이콘']])]}),
 K.ren(D([.9,5.500],{opts:[SG,seg('c','남은 막대',[['','흰'],['b','검정']]),seg('m','시간표',[['','있음'],['x','없음']])]}),{"m":"m2"}),
 D([.6,4.500],{opts:[SG,seg('c','남은 막대',[['','흰'],['b','검정']])]}),
 D([.8,1.700],{opts:[SG]}),
 D([.8,2]),
 D([.7,1.900]),
 D([.4,2],{opts:[seg('e','이모지',[['','🔥'],['1','🤯'],['2','❤️']])]}),
 D([.8,2],{opts:[SG]}),
 D([.8,1.800],{opts:[SG]}),
 D([.5,1.300]),
 D([.6,1.300]),
 D([.7,2.050])]));
K.acts('jn_sc-asset-logo',[['sc-asset-logo','로고'],['sc-asset-wave','파형'],['sc-asset-bar','파형 한 줄 채우기'],['sc-asset-label','검은 제목표'],['sc-asset-mini','미니 플레이어'],['sc-asset-bubble','댓글 말풍선'],['sc-asset-emoji','떠오르는 이모지'],['sc-asset-row','트랙 한 줄'],['sc-asset-cover','커버 카드'],['sc-asset-heart','하트'],['sc-asset-follow','팔로우 단추'],['sc-asset-push','푸시 알림']],{'sc-asset-logo':{dur:2.2,parts:[0.8,1.7],box:[300,180],spec:{"el":"로고","steps":"톡 커지며 나타남","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["m:,i"]},
'sc-asset-wave':{dur:6,parts:[0.9,5.5],box:[393,170],spec:{"el":"파형","steps":"솟아오른 뒤 주황으로 채워지며 흐름","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["i:,1,3,7","c:,b","m2:,x"]},
'sc-asset-bar':{dur:5,parts:[0.6,4.5],box:[393,120],spec:{"el":"곡 전체 파형","steps":"왼쪽부터 끝까지 채워짐","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["i:,1,3,7","c:,b"]},
'sc-asset-label':{dur:2.2,parts:[0.8,1.7],box:[393,130],spec:{"el":"제목, 아티스트","steps":"왼쪽에서 한 칸씩 펼쳐짐","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["i:,1,3,7"]},
'sc-asset-mini':{dur:2.6,parts:[0.8,2],box:[393,80],spec:{"el":"미니 플레이어","steps":"아래에서 톡 올라옴","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'sc-asset-bubble':{dur:2.4,parts:[0.7,1.9],box:[393,90],spec:{"el":"프로필 사진, 댓글","steps":"톡 튀어나왔다가 사라짐","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'sc-asset-emoji':{dur:2.6,parts:[0.4,2],box:[240,420],spec:{"el":"이모지","steps":"여러 개가 흔들리며 떠오름","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["e:,1,2"]},
'sc-asset-row':{dur:2.6,parts:[0.8,2],box:[393,76],spec:{"el":"커버, 제목, 아티스트","steps":"올라온 뒤 재생 막대가 움직임","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["i:,1,3,7"]},
'sc-asset-cover':{dur:2.4,parts:[0.8,1.8],box:[260,330],spec:{"el":"커버, 제목, 아티스트","steps":"살짝 커지며 나타남","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["i:,1,3,7"]},
'sc-asset-heart':{dur:1.8,parts:[0.5,1.3],box:[140,140],spec:{"el":"하트","steps":"눌리며 주황으로 톡 커짐","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'sc-asset-follow':{dur:1.8,parts:[0.6,1.3],box:[160,60],spec:{"el":"Follow, Following","steps":"누르면 회색으로 넓어짐","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'sc-asset-push':{dur:2.6,parts:[0.7,2.05],box:[393,90],spec:{"el":"앱 아이콘, 알림 글","steps":"위에서 내려왔다가 올라감","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]}});
})();

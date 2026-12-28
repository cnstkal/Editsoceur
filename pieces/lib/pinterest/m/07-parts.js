/* 07 따로 저장하는 부품 */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,tw,touch,shade}=K,{c01,lb,lu,lp,seg,opt,tl,tm,cut}=IG,{hit,pr,seq,AP}=FO,{F,logo,word,q,save,card,sq,lay,mas,bcard,bn,PD,ti,pp,av,fol,toast,cur,field,sheet,picker,BD,RD,BK,SB,C1}=PI,D=(p,o)=>Object.assign({parts:p},o),PS=seg('i','핀',[['','거실'],['2','파스타'],['4','달'],['8','튤립'],['7','물결']]),pi=()=>+opt('i')||0,BS=seg('b','보드',[['','우리 집 거실'],['3','배경화면'],['4','여름 포스터']]),bi=()=>+opt('b')||0;

F('search','검색창',[393,80],3.600,'돋보기, 글자|글자가 하나씩 찍힘',t=>{const s=T('노을 배경화면'),y=IG.ty(t,.8,s,9),k=E(t,.15,.3),v=t<.8?'':y.s||'';G({a:k,s:.96+.04*k,x:196.500,y:40},()=>{lb(()=>rr(16,14,361,52,17,'#fff','#435ee5',2));lu(()=>q('search',42,40,21,SB));tl(v||T('아이디어 검색'),64,46,17,400,v?BK:SB);cur(64+tw(v,17,400)+2,46.500,t,'#435ee5')})},D([.6,2.900],{rlx:1}));
/* 교체용 부품: 한 모션. 고른 동작에 따라 이어 그림 */
F('logo','교체용 부품',[360,180],2.200,'로고|톡 커지며 나타남',t=>{switch((K.O.opt||{})['jn_pi-asset-logo']){
case 'pi-asset-pin':{const i=pi(),w=220,h=Math.min(385,w*PD[i][1]),k=S(t,.15,.55,.85),y=(400-h)/2+4;G({s:.88+.12*k,a:c01(k*1.500),dy:30*(1-k),x:130,y:220},()=>card({i,x:20,y,w,h},{on:S(t,1.200,.4,.7),p:pr(t,1.200),ft:opt('t')?0:1}));if(t>.9)hit(217,y+h-23,t,1.200);break}
case 'pi-asset-masonry':{return clip(0,0,393,560,0,()=>mas(lay([1,2,3,4,5,6,7,8],{y:6,c:opt('c')?3:2,ft:0}),{ap:seq(t,.15,.1),ft:0,b:560}));break}
case 'pi-asset-save':{const k=E(t,.7,.28),w=lerp(76,100,k);save(100+w/2,19,52,k,pr(t,.7));hit(100,45,t,.7);break}
case 'pi-asset-quick':{const k=E(t,.6,.35);G({s:2,x:50,y:50},()=>sq(50,50,k,pr(t,.6)));break}
case 'pi-asset-board':{const k=S(t,.15,.5,.85),b=bi();G({s:.9+.1*k,a:c01(k*1.500),x:150,y:135},()=>bcard(b,20,14,260,{sec:0}));break}
case 'pi-asset-picker':{const b=bi(),c=1.500;K.quiet(()=>0);clip(0,0,393,500,0,()=>G({dy:-352},()=>{const k=S(t,.15,.5,1);G({dy:(1-Math.min(1,k))*510},()=>picker(1,{p:{[b]:IO(t,c-.1,c+.25,.1)},ck:b,ckk:S(t,c+.03,.3,.7),add:t>c?b:-1}));hit(150,482+b*62,t,c)}));break}
case 'pi-asset-heart':{const u=E(t,.5,.3),k=S(t,.5,.5,.5);lu(()=>G({s:t<.5?1-.12*E(t,.35,.15):.85+.15*k+.15*Math.sin(Math.PI*u),x:70,y:70},()=>q(u>.3?'heaf':'heart',70,70,92,u>.3?RD:BK)));break}
case 'pi-asset-follow':{fol(75+(tw(T('팔로잉'),14,600)+30)/2,12,E(t,.6,.28),pr(t,.6),40);hit(75,32,t,.6);break}
case 'pi-asset-push':{return G({dy:-50},()=>PI.ban(S(t,.2,.5,.85)*(1-S(t,2.050,.4,1))));break}
default:{const k=S(t,.2,.6,.65),m=opt('m');G({s:.5+.5*k,a:c01(k*1.500),x:180,y:90},()=>lu(()=>{if(m==='w'){logo(64,90,62);word(103,65,50)}else if(m==='i'){rr(110,20,140,140,32,'#fff','#e4e4e0',1);logo(180,90,104)}else logo(180,90,140)}));}}},K.one('jn_pi-asset-logo',['pi-asset-logo','pi-asset-pin','pi-asset-masonry','pi-asset-save','pi-asset-quick','pi-asset-board','pi-asset-picker','pi-asset-heart','pi-asset-follow','pi-asset-push'],[D([.8,1.700],{opts:[seg('m','모양',[['','P 아이콘'],['w','글자 로고'],['i','앱 아이콘']])]}),
 D([.8,1.800],{opts:[PS,seg('t','제목',[['','있음'],['x','없음']])]}),
 D([1.100,2.400],{opts:[seg('c','줄 수',[['','두 줄'],['3','세 줄']])]}),
 D([.6,1.400]),
 D([.6,1.300]),
 D([.8,1.800],{opts:[BS]}),
 D([.8,2.400],{opts:[BS]}),
 D([.5,1.300]),
 D([.6,1.300]),
 D([.7,2.050])]));
K.acts('jn_pi-asset-logo',[['pi-asset-logo','로고'],['pi-asset-pin','핀 카드'],['pi-asset-masonry','벽돌 배치로 쌓이기'],['pi-asset-save','저장 단추'],['pi-asset-quick','압정 저장 단추'],['pi-asset-board','보드 카드'],['pi-asset-picker','보드 고르기 판'],['pi-asset-heart','하트'],['pi-asset-follow','팔로우 단추'],['pi-asset-push','푸시 알림']],{'pi-asset-logo':{dur:2.2,parts:[0.8,1.7],box:[360,180],spec:{"el":"로고","steps":"톡 커지며 나타남","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["m:,w,i"]},
'pi-asset-pin':{dur:2.4,parts:[0.8,1.8],box:[260,440],spec:{"el":"이미지, 제목","steps":"아래에서 올라오며 나타남","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["i:,2,4,8,7","t:,x"]},
'pi-asset-masonry':{dur:3,parts:[1.1,2.4],box:[393,560],spec:{"el":"핀 여러 장","steps":"비율이 다른 핀이 차례로 올라와 쌓임","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["c:,3"]},
'pi-asset-save':{dur:2,parts:[0.6,1.4],box:[200,90],spec:{"el":"빨간 저장, 검은 저장됨","steps":"누르면 검은 저장됨으로 바뀜","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'pi-asset-quick':{dur:1.8,parts:[0.6,1.3],box:[100,100],spec:{"el":"압정, 체크","steps":"톡 커지며 체크로 바뀜","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'pi-asset-board':{dur:2.4,parts:[0.8,1.8],box:[300,270],spec:{"el":"사진 세 장, 이름, 핀 수","steps":"사진이 하나씩 들어오며 완성됨","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["b:,3,4"]},
'pi-asset-picker':{dur:3,parts:[0.8,2.4],box:[393,500],spec:{"el":"보드 목록, 체크","steps":"판이 올라오고 보드를 고르면 체크가 뜸","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["b:,3,4"]},
'pi-asset-heart':{dur:1.8,parts:[0.5,1.3],box:[140,140],spec:{"el":"하트","steps":"눌리며 빨갛게 톡 커짐","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'pi-asset-follow':{dur:1.8,parts:[0.6,1.3],box:[150,64],spec:{"el":"팔로우, 팔로잉","steps":"누르면 검은 팔로잉으로","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'pi-asset-push':{dur:2.6,parts:[0.7,2.05],box:[393,90],spec:{"el":"앱 아이콘, 알림 글","steps":"위에서 내려왔다가 올라감","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]}});
})();

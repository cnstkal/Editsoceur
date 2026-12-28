/* 버디버디 모션 9: 따로 쓰는 조각 */
(function(){const {V,E,S,T,G,c01,ic,ib,ico,bean,win,rr,btn,xb,mouse,pr,prog,cls,avc,AK,seg,opt,tx,skin,SN,box,rich,who,WHO,fld,bar,ty,tw}=BD;
const SS=['on','away','busy','call','study','eat','lack','boy','girl','off'];
const IC='add find chat info conf note sms talk file box trash star ani avatar bell clock door game lock manage memo music pen share cam mic img disk home emo'.split(' ');
/* 교체용 부품: 한 모션. 고른 동작에 따라 이어 그림 */
V(9,'asset-face','교체용 부품',60,60,2.4,'얼굴|하나|톡 튀어나옴|살짝 흔들림|작아지며 사라짐',2,t=>{switch((K.O.opt||{})['jn_bd-asset-face']){
case 'bd-asset-faces':{return SS.forEach((s,i)=>{const k=K.en(S,t,.2,i*.08,.3,.6);if(k>.01)G({s:k,x:19+i%5*38,y:20+Math.floor(i/5)*44},()=>ic('st-'+s,4+i%5*38,5+Math.floor(i/5)*44,30))});break}
case 'bd-asset-bean':{const k=S(t,.1,.35,.6)*(1-E(t,2.7,.2));if(k>.01)G({s:k,x:24,y:24},()=>bean(+opt('be')||0,0,0,48,t));break}
case 'bd-asset-beans':{return BA.BN.forEach((n,i)=>{const x=i%6*40+4,y=Math.floor(i/6)*40+4,k=K.en(S,t,.2,i*.04,.3,.6);if(k>.01)G({s:k,x:x+16,y:y+16},()=>bean(i,x,y,32,t+i*.13))});break}
case 'bd-asset-window':{return BD.show(t,.2,320,220,()=>win(320,220,T('버디버디'),{},B=>opt('ws')?(rr(B.x,B.y,B.w,B.h,0,cls()?'#d4d0c8':'#ece9d8'),rich(T('여기에 하고 싶은 말'),18,46,280,{t})):skin(B,'buddy',T('버디버디'),[],'',I=>rich(T('여기에 하고 싶은 말'),I.x+2,I.y+2,I.w-4,{t}))),2.6);break}
case 'bd-asset-cursor':{[1,1.3].forEach(a=>{const u=(t-a)/.4;if(u>0&&u<1)BD.cir(38,26,3+u*16,null,'rgba(42,143,208,'+(1-u).toFixed(3)+')',2)});mouse(t,[[0,84,66],[.9,38,26],[1,38,26,1],[1.3,38,26,1]]);break}
case 'bd-asset-button':{const p=pr(t,1.1),s=T('보내기');opt('bs')?xb(14,8,92,s,{p}):btn(14,7,s,{w:92,h:24,p,k:'S',st:'#4f8a94'});mouse(t,[[0,112,40],[1.1,72,24,1]]);break}
case 'bd-asset-input':{fld(0,2,240,24);const a=tx(ty(t,.4,2.2,T('야 너 지금 버디 들어와')),7,18.5,{w:222});bar(8+a,8,t);break}
case 'bd-asset-progress':{const k=c01((t-.3)/2.7);tx(T('접속중')+'...',0,12);tx(Math.round(k*100)+'%',220,12,{al:'r'});prog(0,20,220,k);break}
case 'bd-asset-logo':{const k=S(t,.15,.45,.6)*(1-E(t,2.3,.2));if(k>.01)G({s:k,r:Math.sin(t*4)*.05,x:60,y:60},()=>ico(opt('lg')?'logo-g':'logo-y',4,4,112));break}
case 'bd-asset-avatar':{return BD.show(t,.2,130,150,()=>avc(...AK(opt('aw')?who():'me'),0,0,130,150),2.2);break}
case 'bd-asset-icons':{return IC.forEach((n,i)=>{const x=i%6*39+4,y=Math.floor(i/6)*39+4,k=K.en(S,t,.2,i*.03,.3,.6);if(k>.01)G({s:k,x:x+15,y:y+15},()=>ic(n,x,y,30))});break}
case 'bd-asset-icons-big':{return 'buddy hompy action game music event memo pc mrb mapan talkpc bubble'.split(' ').forEach((n,i)=>{const x=i%4*54+3,y=Math.floor(i/4)*56+3,k=K.en(S,t,.2,i*.06,.3,.6);if(k>.01)G({s:k,x:x+21,y:y+21},()=>ib(n,x,y,44))});break}
default:{const k=S(t,.15,.35,.6)*(1-E(t,2.1,.2)),i=+opt('sf')||0;if(k>.01)G({s:k,r:Math.sin(t*5)*.06,x:30,y:30},()=>ic('st-'+SS[i],0,0,60));}}},K.one('jn_bd-asset-face',['bd-asset-face','bd-asset-faces','bd-asset-bean','bd-asset-beans','bd-asset-window','bd-asset-cursor','bd-asset-button','bd-asset-input','bd-asset-progress','bd-asset-logo','bd-asset-avatar','bd-asset-icons','bd-asset-icons-big'],[{th:0,opts:[seg('sf','상태',SS.map((s,i)=>[i?String(i):'',SN[s]]))],parts:[.5,2.05]},
 {th:0},
 {th:0,opts:[seg('be','이모티콘',BA.BN.map((n,i)=>[i?String(i):'',n]))],parts:[.45,2.65]},
 {th:0},
 {op:1,opts:[seg('ws','안쪽 모양',[['','버디버디 청록'],['x','윈도우 기본']])],parts:[.7,2.55]},
 {th:0},
 {mc:1,opts:[seg('bs','단추 모양',[['','버디버디'],['x','윈도우']])]},
 null,
 {th:0},
 {th:0,opts:[seg('lg','색',[['','노랑'],['g','초록']])],parts:[.6,2.25]},
 {th:0,op:1,opts:[seg('aw','누구',[['','나'],['1','친구']])],parts:[.6,2.15]},
 {th:0},
 {th:0}]));
K.acts('jn_bd-asset-face',[['bd-asset-face','상태 얼굴'],['bd-asset-faces','상태 얼굴 모아보기'],['bd-asset-bean','버디빈 이모티콘'],['bd-asset-beans','버디빈 24개'],['bd-asset-window','빈 창'],['bd-asset-cursor','마우스 화살표 누르기'],['bd-asset-button','단추 누르기'],['bd-asset-input','입력 칸에 글 치기'],['bd-asset-progress','진행 막대'],['bd-asset-logo','신발 로고'],['bd-asset-avatar','아바타 카드'],['bd-asset-icons','아이콘 모아보기'],['bd-asset-icons-big','큰 아이콘 모아보기']],{'bd-asset-face':{dur:2.4,parts:[0.5,2.05],box:[66,66],spec:{"el":"얼굴","steps":"하나","enter":"톡 튀어나옴","hold":"","exit":"살짝 흔들림"},rl:null,ond:0,poster:null,k:["sf:,1,2,3,4,5,6,7,8,9"]},
'bd-asset-faces':{dur:3.2,parts:null,box:[196,90],spec:{"el":"얼굴 10개","steps":"왼쪽부터","enter":"톡톡 튀어나옴","hold":"","exit":"머무름"},rl:null,ond:0,poster:null,k:[]},
'bd-asset-bean':{dur:3,parts:[0.45,2.65],box:[54,54],spec:{"el":"이모티콘","steps":"하나","enter":"톡 튀어나옴","hold":"","exit":"계속 움직임"},rl:null,ond:0,poster:null,k:["be:,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23"]},
'bd-asset-beans':{dur:4,parts:null,box:[246,168],spec:{"el":"이모티콘 24개","steps":"왼쪽 위부터","enter":"톡톡 튀어나옴","hold":"","exit":"저마다 움직임"},rl:null,ond:0,poster:null,k:[]},
'bd-asset-window':{dur:3,parts:[0.7,2.55],box:[326,226],spec:{"el":"창","steps":"창 틀 → 안쪽","enter":"톡 커지며 나타남","hold":"","exit":"머무름"},rl:null,ond:0,poster:null,k:["ws:,x","op:,n","th:,c"]},
'bd-asset-cursor':{dur:2.4,parts:null,box:[96,76],spec:{"el":"화살표","steps":"들어옴 → 두 번 누름","enter":"미끄러져 들어옴","hold":"","exit":"살짝 작아졌다 돌아옴"},rl:null,ond:0,poster:null,k:[]},
'bd-asset-button':{dur:2.4,parts:null,box:[126,46],spec:{"el":"단추","steps":"누름","enter":"없음","hold":"","exit":"눌리면 어두워짐"},rl:null,ond:0,poster:null,k:["bs:,x","mc:,n","th:,c"]},
'bd-asset-input':{dur:3.6,parts:null,box:[246,36],spec:{"el":"입력 칸","steps":"글자 하나씩","enter":"자음부터","hold":"","exit":"커서가 깜빡임"},rl:null,ond:0,poster:null,k:["th:,c"]},
'bd-asset-progress':{dur:3.6,parts:null,box:[226,46],spec:{"el":"막대","steps":"왼쪽에서 오른쪽","enter":"초록 칸이 하나씩","hold":"","exit":"숫자가 올라감"},rl:null,ond:0,poster:null,k:[]},
'bd-asset-logo':{dur:2.6,parts:[0.6,2.25],box:[126,126],spec:{"el":"신발 로고","steps":"하나","enter":"톡 튀어나옴","hold":"","exit":"살짝 흔들림"},rl:null,ond:0,poster:null,k:["lg:,g"]},
'bd-asset-avatar':{dur:2.6,parts:[0.6,2.15],box:[136,156],spec:{"el":"이미지 카드","steps":"하나","enter":"톡 커지며 나타남","hold":"","exit":"머무름"},rl:null,ond:0,poster:null,k:["aw:,1","op:,n"]},
'bd-asset-icons':{dur:3.4,parts:null,box:[238,198],spec:{"el":"아이콘 30개","steps":"왼쪽 위부터","enter":"톡톡 튀어나옴","hold":"","exit":"머무름"},rl:null,ond:0,poster:null,k:[]},
'bd-asset-icons-big':{dur:3.2,parts:null,box:[218,170],spec:{"el":"아이콘 12개","steps":"왼쪽 위부터","enter":"톡톡 튀어나옴","hold":"","exit":"머무름"},rl:null,ond:0,poster:null,k:[]}});
})();

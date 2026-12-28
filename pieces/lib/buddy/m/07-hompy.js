/* 버디버디 모션 7: 버디홈피, 버디챗 */
(function(){const {V,E,S,T,G,c01,HW,HH,HX,hompy,CW,CH,CP,lobby,GW,GH,room,RM,FR,ME,nm,show,pr,ty,mouse,seg,opt}=BD,k=(t,a)=>E(t,a,.12);
/* 홈피·버디챗: 한 모션. 고른 동작에 따라 이어 그림 */
V(7,'hompy-open','홈피·버디챗',HW,HH,3.6,'홈피 창|창 틀 → 최근 글 → 사진 → 방명록|창이 톡 나타나고 하나씩 뜸|머무름|살짝 작아지며 사라짐',2,t=>{switch((K.O.opt||{})['jn_bd-hompy-open']){
case 'bd-hompy-tabs':{let n=0,a=-1;for(let i=1;i<6;i++)if(t>=.7+(i-1)*1){n=i;a=.7+(i-1)*1}hompy({tab:n,ap:i=>K.en(E,t,a,i*.06,.12)},t);const X=HX();mouse(t,[[0,300,240]].concat([1,2,3,4,5].map(i=>[.65+(i-1)*1,X[i][0]+X[i][1]/2,90,1])));break}
case 'bd-hompy-guest':{const s=T('왔다가욤~~ 내 홈피도 놀러와 (방긋)'),e=E(t,3.4,.3),d=T('12-25');hompy({tab:4,in:t<3.4?ty(t,.6,2.2,s):'',f:t>.5&&t<3.4,pw:pr(t,3.3),gb:[[nm(1),s,d,e,0],[nm(2),T('퍼가요~♡'),T('12-23'),1,(e-1)*54],[nm(5),T('사진 잘 나왔네 ㅋㅋ'),T('12-22'),1,(e-1)*54]]},t);mouse(t,[[0,300,300],[.5,240,130,1],[3.3,480,128,1]]);break}
case 'bd-chat-lobby':{const z=+(opt('rz')||2),y=CP.row(z);lobby({ap:i=>K.en(E,t,.2,i*.07,.15),sel:t>2?z:-1,nx:{0:t>1.5?1:0,3:t>2.6?-1:0},p:pr(t,3.2)},t);mouse(t,[[0,300,270],[2,...y,1],[3.2,...CP.go,1]]);break}
case 'bd-chat-room':{const f=FR(),me=ME()[0],L=[{s:1,x:me+' '+T('님이 들어왔습니다.')},{n:nm(9),x:T('하이하이~~ (안녕)')},{n:nm(6),x:T('신청곡 받아요 ♬')},{s:1,x:nm(5)+' '+T('님이 들어왔습니다.')},{n:nm(5),x:T('ㅎㅇㅎㅇ 여기 뭐하는방?')},{n:me,x:T('노래듣는방이요 ㅋㅋ (최고)'),c:'#1c5bb8'},{n:nm(9),x:T('방장님 발라드 틀어주세요~~')}].map((q,i)=>Object.assign(q,{k:k(t,.4+i*.85)}));room({L,P:[[nm(6),1],[nm(9),1],[me,1]].concat(t>2.95?[[nm(5),k(t,2.95)]]:[]),in:'',f:1},t);break}
case 'bd-chat-send':{const me=ME()[0],s=T('이 노래 완전 좋아요!!');room({L:[{n:nm(6),x:T('신청곡 받아요 ♬'),k:1},{n:nm(9),x:T('하이하이~~ (안녕)'),k:1},{n:me,x:s,k:k(t,3.1),c:'#1c5bb8'}],P:[[nm(6),1],[nm(9),1],[me,1]],in:t<3.1?ty(t,.5,1.9,s):'',f:1,p:pr(t,3)},t);mouse(t,[[0,200,220],[3,GW-103,GH-28,1]]);break}
default:{return show(t,.2,HW,HH,()=>hompy({ap:i=>K.en(E,t,.55,i*.12,.2)},t),3.2);}}},K.one('jn_bd-hompy-open',['bd-hompy-open','bd-hompy-tabs','bd-hompy-guest','bd-chat-lobby','bd-chat-room','bd-chat-send'],[{op:1,parts:[1.2,3.15]},
 {mc:1},
 {mc:1},
 {mc:1,opts:[seg('rz','고를 방',[['','게임방'],['0','음악방'],['3','일반방']])]},
 null,
 {mc:1}]));
K.acts('jn_bd-hompy-open',[['bd-hompy-open','버디홈피 열기'],['bd-hompy-tabs','홈피 메뉴 넘기기'],['bd-hompy-guest','방명록 남기기'],['bd-chat-lobby','버디챗 방 고르기'],['bd-chat-room','버디챗 방에서 떠들기'],['bd-chat-send','버디챗에서 글 보내기']],{'bd-hompy-open':{dur:3.6,parts:[1.2,3.15],box:[526,406],spec:{"el":"홈피 창","steps":"창 틀 → 최근 글 → 사진 → 방명록","enter":"창이 톡 나타나고 하나씩 뜸","hold":"","exit":"머무름"},rl:null,ond:0,poster:null,k:["op:,n","th:,c"]},
'bd-hompy-tabs':{dur:6,parts:null,box:[526,406],spec:{"el":"위쪽 메뉴","steps":"홈 → 프로필 → 사진 → 게시판 → 방명록 → 친구","enter":"누르면 바로 바뀜","hold":"","exit":"하나씩 뜸"},rl:null,ond:0,poster:null,k:["mc:,n","th:,c"]},
'bd-hompy-guest':{dur:5,parts:null,box:[526,406],spec:{"el":"방명록 칸 → 목록","steps":"글자 → 남기기 → 맨 위로","enter":"자음부터 하나씩","hold":"","exit":"아래 글이 밀려 내려감"},rl:null,ond:0,poster:null,k:["mc:,n","th:,c"]},
'bd-chat-lobby':{dur:4.2,parts:null,box:[466,316],spec:{"el":"방 목록","steps":"위에서부터 하나씩 → 고름 → 들어가기","enter":"하나씩 뜸","hold":"","exit":"인원이 바뀜"},rl:null,ond:0,poster:null,k:["rz:,0,3","mc:,n","th:,c"]},
'bd-chat-room':{dur:7,parts:null,box:[446,346],spec:{"el":"들어온 알림 → 글","steps":"차례로","enter":"바로 나타남","hold":"","exit":"글이 쌓이고 사람이 들어옴"},rl:null,ond:0,poster:null,k:["th:,c"]},
'bd-chat-send':{dur:4.4,parts:null,box:[446,346],spec:{"el":"입력 칸 → 대화 칸","steps":"글자 → 보내기","enter":"자음부터 하나씩","hold":"","exit":"커서가 깜빡임"},rl:null,ond:0,poster:null,k:["mc:,n","th:,c"]}});
})();

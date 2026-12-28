/* 버디버디 모션 7: 버디홈피, 버디챗 */
(function(){const {V,E,S,T,G,c01,HW,HH,HX,hompy,CW,CH,CP,lobby,GW,GH,room,RM,FR,ME,nm,show,pr,ty,mouse,seg,opt}=BD,k=(t,a)=>E(t,a,.12);
V(7,'hompy-open','버디홈피 열기',HW,HH,3.6,'홈피 창|창 틀 → 최근 글 → 사진 → 방명록|창이 톡 나타나고 하나씩 뜸|머무름|살짝 작아지며 사라짐',2,t=>{const H=BD.O.hp||{};show(t,.2,HW,HH,()=>hompy({ap:i=>K.en(E,t,.55,i*.12,.2),v:H,gb:H.gn!=null?[[H.gn,H.gx,H.gd]]:null},t),3.2)},{op:1,parts:[1.2,3.15]});
V(7,'hompy-tabs','홈피 메뉴 넘기기',HW,HH,6,'위쪽 메뉴|홈 → 프로필 → 사진 → 게시판 → 방명록 → 친구|누르면 바로 바뀜|하나씩 뜸|마지막 메뉴에서 멈춤',2,t=>{let n=0,a=-1;for(let i=1;i<6;i++)if(t>=.7+(i-1)*1){n=i;a=.7+(i-1)*1}hompy({tab:n,ap:i=>K.en(E,t,a,i*.06,.12)},t);const X=HX();mouse(t,[[0,300,240]].concat([1,2,3,4,5].map(i=>[.65+(i-1)*1,X[i][0]+X[i][1]/2,90,1])))},{mc:1});
V(7,'hompy-guest','방명록 남기기',HW,HH,5,'방명록 칸 → 목록|글자 → 남기기 → 맨 위로|자음부터 하나씩|아래 글이 밀려 내려감|그대로',2,t=>{const s=T('왔다가욤~~ 내 홈피도 놀러와 (방긋)'),e=E(t,3.4,.3),d=T('12-25');hompy({tab:4,in:t<3.4?ty(t,.6,2.2,s):'',f:t>.5&&t<3.4,pw:pr(t,3.3),gb:[[nm(1),s,d,e,0],[nm(2),T('퍼가요~♡'),T('12-23'),1,(e-1)*54],[nm(5),T('사진 잘 나왔네 ㅋㅋ'),T('12-22'),1,(e-1)*54]]},t);mouse(t,[[0,300,300],[.5,240,130,1],[3.3,480,128,1]])},{mc:1});
V(7,'chat-lobby','버디챗 방 고르기',CW,CH,4.2,'방 목록|위에서부터 하나씩 → 고름 → 들어가기|하나씩 뜸|인원이 바뀜|단추가 눌림',2,t=>{const z=+(opt('rz')||2),y=CP.row(z);lobby({ap:i=>K.en(E,t,.2,i*.07,.15),sel:t>2?z:-1,nx:{0:t>1.5?1:0,3:t>2.6?-1:0},p:pr(t,3.2)},t);mouse(t,[[0,300,270],[2,...y,1],[3.2,...CP.go,1]])},{mc:1,opts:[seg('rz','고를 방',[['','게임방'],['0','음악방'],['3','일반방']])]});
/* 버디챗 방(사용자 요청): 방 이름·제목·그림·참여자·글은 수정창(O.room)에서. 글은 하나씩 올라오고, 내 글은 '직접 치기'면 입력칸에 침 */
const plan=()=>{const D=BD.O.room,f={slow:1.5,mid:1,fast:.65}[(BD.O.opt||{}).spd||'mid'],P=[[0,215,8],[.35,215,8]];let c=.6;
 const L=D.msgs.map(m=>{const n=Array.from(m.x||'').length;if(m.w==='me'&&m.type&&n){const k=c+.6*f,a=k+.2*f,d=Math.max(.3,n*.13)*f,go=a+d+.55*f;P.push([k,150,GH-28,1],[go,GW-103,GH-28,1]);c=go+.1;return{a,d,go,at:c}}c+=1.2*f;return{at:c}});return{L,P,dur:c+2}};
V(7,'chat-room','버디챗 방',GW,GH,7,'글|하나씩 올라옴|바로 나타남|글이 쌓임|그대로',2,t=>{const D=BD.O.room,q=(BD.O.opt||{}).play?plan():null,me=ME()[0],L=[];let inp='',send=0;
 D.msgs.forEach((m,i)=>{const x=q&&q.L[i];if(x&&x.go!=null){if(t>=x.a&&t<x.at)inp=ty(t,x.a,x.d,m.x);send=Math.max(send,pr(t,x.go))}if(x&&t<x.at)return;const img=m.img?'tk-r'+m.id:'';
  if(m.w==='sys')L.push({s:1,x:m.x,k:1});else{const who=D.people.find(p=>p.id===m.w);L.push({n:m.w==='me'?me:who?who.n:me,x:m.x,k:1,c:m.w==='me'?'#1c5bb8':undefined,img})}});
 room({kind:D.kind,title:D.title,ic:D.ic,L,P:D.people.map(p=>[p.n,1]).concat([[me,1]]),in:inp,f:1,p:send},t);if(q)mouse(t,q.P)},{mc:1});
K.clips.find(c=>c.id==='bd-chat-room').plan=()=>plan().dur;
V(7,'chat-send','버디챗에서 글 보내기',GW,GH,4.4,'입력 칸 → 대화 칸|글자 → 보내기|자음부터 하나씩|커서가 깜빡임|입력 칸이 비워짐',2,t=>{const me=ME()[0],s=T('이 노래 완전 좋아요!!');room({L:[{n:nm(6),x:T('신청곡 받아요 ♬'),k:1},{n:nm(9),x:T('하이하이~~ (안녕)'),k:1},{n:me,x:s,k:k(t,3.1),c:'#1c5bb8'}],P:[[nm(6),1],[nm(9),1],[me,1]],in:t<3.1?ty(t,.5,1.9,s):'',f:1,p:pr(t,3)},t);mouse(t,[[0,200,220],[3,GW-103,GH-28,1]])},{mc:1});
})();

/* 버디버디 모션 1: 로그인 */
(function(){const {V,E,T,G,c01,LW,LH,LP,login,MW,MH,mainw,show,pr,ty,mouse,msgbox,O,seg,opt}=BD;
/* 로그인: 한 모션. 고른 동작에 따라 이어 그림 */
V(1,'login-open','로그인',LW,LH,3,'로그인 창|창 틀 → 그림 → 입력 칸|톡 커지며 나타남|커서가 깜빡임|살짝 작아지며 사라짐',2,t=>{switch((K.O.opt||{})['jn_bd-login-open']){
case 'bd-login-type':{const p=Math.floor(c01((t-2.5)/1.2)*8);login({id:t<.6?'':ty(t,.7,1.1,T('buddy')),pw:p,f:t<.6?0:t<2.2?1:2,ck:[0,0,0]},t);mouse(t,[[0,205,240],[.5,...LP.id,1],[2.2,...LP.pw,1]]);break}
case 'bd-login-go':{const x=(MW-LW)/2,y=(MH-LH)/2;if(t<2.6)G({dx:x,dy:y},()=>show(t,-1,LW,LH,()=>login({p:{go:pr(t,.9)},busy:t>1.05,pw:8},t),2.35));if(t<1.6)mouse(t,[[0,x+150,y+230],[.9,x+LP.go[0],y+LP.go[1],1]]);show(t,2.6,MW,MH,()=>mainw({},t));break}
case 'bd-login-check':{const k=a=>c01((t-a)/.12),N={'':[[.7,0],[1.5,2],[2.3,1]],0:[[.9,0]],2:[[.9,2]]}[opt('ck')],ck=[0,opt('ck')?0:0,opt('ck')==='0'?1:0];N.forEach(q=>ck[q[1]]=k(q[0]));login({ck},t);const P=[[0,210,250]];N.forEach(q=>P.push([q[0],...[LP.c0,LP.c1,LP.c2][q[1]].map((v,i)=>v+i*4),1]));mouse(t,P);break}
case 'bd-login-fail':{login({p:{go:pr(t,.6)},busy:t>.75&&t<1.4,pw:6,f:t>3.1?2:0},t);G({dx:7,dy:150},()=>show(t,1.4,270,136,()=>msgbox(270,136,T('버디버디'),'os-warn',T('비밀번호가 맞지 않습니다.\n다시 확인해 주세요.'),[T('확인')],{pb:[pr(t,2.9)]}),3));mouse(t,[[0,150,250],[.6,...LP.go,1],[2.9,142,264,1]]);break}
default:{return show(t,.2,LW,LH,()=>login({f:1,id:'',pw:0,ck:[0,0,0]},t),2.6);}}},K.one('jn_bd-login-open',['bd-login-open','bd-login-type','bd-login-go','bd-login-check','bd-login-fail'],[{op:1,th:0,parts:[.7,2.55]},
 {mc:1,th:0},
 {mc:1,op:1},
 {mc:1,th:0,opts:[seg('ck','누를 칸',[['','세 칸 모두'],['0','친구 몰래 입장'],['2','비밀번호 저장']])]},
 {mc:1}]));
K.acts('jn_bd-login-open',[['bd-login-open','로그인 창 열기'],['bd-login-type','아이디·비밀번호 치기'],['bd-login-go','로그인하고 메인 창 열기'],['bd-login-check','체크 칸 누르기'],['bd-login-fail','비밀번호 틀림']],{'bd-login-open':{dur:3,parts:[0.7,2.55],box:[289,432],spec:{"el":"로그인 창","steps":"창 틀 → 그림 → 입력 칸","enter":"톡 커지며 나타남","hold":"","exit":"커서가 깜빡임"},rl:null,ond:0,poster:null,k:["op:,n"]},
'bd-login-type':{dur:5,parts:null,box:[289,432],spec:{"el":"입력 칸","steps":"아이디 → 비밀번호","enter":"한 글자씩","hold":"","exit":"점으로 가려짐"},rl:null,ond:0,poster:null,k:["mc:,n"]},
'bd-login-go':{dur:5.2,parts:null,box:[324,576],spec:{"el":"로그인 단추 → 메인 창","steps":"누름 → 접속중 → 바뀜","enter":"메인 창이 톡 커지며 나타남","hold":"","exit":"메인 창이 머무름"},rl:null,ond:0,poster:null,k:["op:,n","mc:,n","th:,c"]},
'bd-login-check':{dur:3.4,parts:null,box:[289,432],spec:{"el":"체크 칸","steps":"몰래 입장 → 저장 → 자동 로그인","enter":"하나씩 체크","hold":"","exit":"체크된 채"},rl:null,ond:0,poster:null,k:["ck:,0,2","mc:,n"]},
'bd-login-fail':{dur:4,parts:null,box:[289,432],spec:{"el":"로그인 창 → 안내 창","steps":"누름 → 접속중 → 안내","enter":"안내 창이 톡 나타남","hold":"","exit":"확인을 누르면 닫힘"},rl:null,ond:0,poster:null,k:["mc:,n","th:,c"]}});
})();

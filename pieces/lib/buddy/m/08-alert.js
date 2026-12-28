/* 버디버디 모션 8: 알림, 안내 창, 메뉴 */
(function(){const {V,E,S,T,G,c01,clip,toast,TW,TT,msgbox,menu,show,pr,mouse,seg,opt,WHO,who,nm,AK,SM,lay}=BD;
const N=[['note','새 쪽지','님이 쪽지를 보냈습니다.'],['talk','새 대화','야 지금 뭐해?? (방긋)'],['file','파일 받기','님이 파일을 보냈습니다.'],['mic','음성 대화','님이 통화를 신청했습니다.'],['home','버디홈피','님이 방명록을 남겼습니다.'],['ani','애니쪽지','님이 애니쪽지를 보냈습니다.']],NO=seg('nt','알림 종류',N.map((q,i)=>[i?String(i):'',q[1]]));
const B=[['os-info','버디버디','1:1 대화를 저장했습니다.',['확인']],['os-warn','버디버디','서버와 연결이 끊어졌습니다.\n다시 접속할까요?',['예','아니오']],['os-err','버디버디','다른 곳에서 같은 아이디로\n접속하여 로그아웃되었습니다.',['확인']],['os-ask','버디버디','버디버디를 끝낼까요?',['예','아니오']]];
/* 알림·메뉴: 한 모션. 고른 동작에 따라 이어 그림 */
V(8,'toast','알림·메뉴',TW,TT,3.6,'알림 풍선|아래에서 위로|쑥 올라옴|머무름|아래로 내려감',2,t=>{switch((K.O.opt||{})['jn_bd-toast']){
case 'bd-toast-stack':{const L=[[0,7],[1,1],[4,2]],e=L.map((q,i)=>E(t,.3+i*.9,.35));clip(-6,-6,TW+12,TT*3+28,0,()=>L.forEach((q,i)=>{const n=N[q[0]],up=e.slice(i+1).reduce((a,b)=>a+b,0);if(e[i]>0)toast(0,(TT+8)*2+(1-e[i])*(TT+10)-up*(TT+8),n[0],T(n[1]),...AK(q[1]),nm(q[1]),T(n[2]),t)}));break}
case 'bd-msgbox':{const q=B[+opt('mb')||0],n=q[3].length;show(t,.3,320,140,()=>msgbox(320,140,T(q[1]),q[0],T(q[2]),q[3].map(T),{pb:[pr(t,2.5)]}),2.65);if(t<2.8)mouse(t,[[0,290,130],[2.5,n>1?123:160,117,1]]);break}
case 'bd-menu-status':{const L=SM();if(t>.2)menu(0,0,L,t<.6?-1:Math.min(9,Math.floor((t-.6)/.26)),{w:150});mouse(t,[[0,110,-4],[.6,96,14]].concat(L.map((q,i)=>[.6+i*.26,96,14+i*22])));break}
default:{const q=N[+opt('nt')||0],k=E(t,.2,.35)*(1-E(t,3,.35));clip(-6,-6,TW+12,TT+12,0,()=>G({dy:(1-k)*(TT+10)},()=>toast(0,0,q[0],T(q[1]),...AK(who()),nm(who()),T(q[2]),t)));}}},K.one('jn_bd-toast',['bd-toast','bd-toast-stack','bd-msgbox','bd-menu-status'],[{th:0,opts:[NO,WHO],parts:[.55,2.95]},
 {th:0},
 {mc:1,op:1,opts:[seg('mb','안내 종류',[['','알림'],['1','연결 끊김'],['2','다른 곳에서 접속'],['3','끝낼까요?']])]},
 {th:0,mc:1}]));
K.acts('jn_bd-toast',[['bd-toast','알림 풍선'],['bd-toast-stack','알림 연달아 쌓기'],['bd-msgbox','안내 창'],['bd-menu-status','상태 메뉴']],{'bd-toast':{dur:3.6,parts:[0.55,2.95],box:[230,94],spec:{"el":"알림 풍선","steps":"아래에서 위로","enter":"쑥 올라옴","hold":"","exit":"머무름"},rl:null,ond:0,poster:null,k:["nt:,1,2,3,4,5","who:,1,2,5,9"]},
'bd-toast-stack':{dur:4.6,parts:null,box:[230,286],spec:{"el":"알림 풍선 3개","steps":"아래에서 위로 차례로","enter":"새 알림이 밀어 올림","hold":"","exit":"머무름"},rl:null,ond:0,poster:null,k:[]},
'bd-msgbox':{dur:3.4,parts:null,box:[326,146],spec:{"el":"안내 창","steps":"창 → 글 → 단추","enter":"톡 커지며 나타남","hold":"","exit":"머무름"},rl:null,ond:0,poster:null,k:["mb:,1,2,3","op:,n","mc:,n","th:,c"]},
'bd-menu-status':{dur:3.4,parts:null,box:[156,232],spec:{"el":"상태 메뉴","steps":"위에서 아래로","enter":"바로 열림","hold":"","exit":"한 줄씩 가리킴"},rl:null,ond:0,poster:null,k:["mc:,n"]}});
})();

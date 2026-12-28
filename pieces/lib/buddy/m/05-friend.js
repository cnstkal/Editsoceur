/* 버디버디 모션 5: 친구 */
(function(){const {V,E,S,T,G,c01,IW,IH,info,toast,TW,TT,msgbox,show,pr,ty,mouse,seg,opt,WHO,who,nm,AK,win,rr,tx,fld,bar,xb,ic,cls}=BD;
const W=330,H=140,q=(t,ti,i,s,b,pb,a,ex)=>show(t,a,W,H,()=>msgbox(W,H,ti,i,s,b,{pb}),ex);
/* 친구: 한 모션. 고른 동작에 따라 이어 그림 */
V(5,'friend-add','친구',W,H,4.6,'친구추가 창 → 안내 창|아이디 침 → 확인 → 안내|글자 하나씩|커서가 깜빡임|안내 창으로 바뀜',2,t=>{switch((K.O.opt||{})['jn_bd-friend-add']){
case 'bd-friend-ask':{const no=opt('ay');q(t,T('친구 요청'),'os-ask',nm(who())+' '+T('님이 회원님을 친구로\n추가하고 싶어합니다. 수락할까요?'),[T('수락'),T('거절'),T('차단')],no==='n'?[0,pr(t,2.5)]:[pr(t,2.5)],.3,2.65);if(t<2.8)mouse(t,[[0,300,130],[2.5,W/2+3-(no==='n'?0:74),115,1]]);break}
case 'bd-friend-toast':{const k=E(t,.2,.35)*(1-E(t,3,.35)),o=opt('oo');BD.clip(-6,-6,TW+12,TT+12,0,()=>G({dy:(1-k)*(TT+10)},()=>toast(0,0,o?'st-off':'st-on',o?T('나감 알림'):T('접속 알림'),...AK(who()),nm(who()),o?T('님이 나갔습니다.'):T('님이 접속하셨습니다.'),t)));break}
case 'bd-friend-info':{return show(t,.2,IW,IH,()=>info({ap:i=>K.en(E,t,.5,i*.1,.2)},t),3.2);break}
case 'bd-friend-block':{const d=opt('bd');q(t,d?T('친구 삭제'):T('친구 차단'),'os-warn',nm(who())+' '+(d?T('님을 친구 목록에서\n삭제할까요?'):T('님을 차단할까요?\n쪽지와 대화를 받지 않아요.')),[T('예'),T('아니오')],[pr(t,2.3)],.3,2.45);if(t<2.6)mouse(t,[[0,300,130],[2.3,W/2-37,115,1]]);break}
default:{if(t<2.75)show(t,-1,W,H,()=>win(W,H,T('친구추가'),{ic:'add',bt:'c'},B=>{rr(B.x,B.y,B.w,B.h,0,cls()?'#d4d0c8':'#ece9d8');tx(T('추가할 친구 아이디를 입력하세요.'),20,54);fld(20,64,W-40,22);const a=tx(ty(t,.6,1.3,nm(who())),26,79);bar(27+a,68,t);xb(W/2-74,102,68,T('확인'),{p:pr(t,2.5)});xb(W/2+6,102,68,T('취소'))}),2.6);q(t,T('버디버디'),'os-info',nm(who())+' '+T('님께 친구 요청을 보냈습니다.\n상대가 수락하면 목록에 나타나요.'),[T('확인')],[0],2.75);mouse(t,[[0,250,60],[2.5,W/2-40,115,1]]);}}},K.one('jn_bd-friend-add',['bd-friend-add','bd-friend-ask','bd-friend-toast','bd-friend-info','bd-friend-block'],[{mc:1,opts:[WHO]},
 {mc:1,op:1,opts:[WHO,seg('ay','고를 단추',[['','수락'],['n','거절']])]},
 {th:0,opts:[WHO,seg('oo','알림',[['','접속'],['x','나감']])],parts:[.55,2.95]},
 {op:1,opts:[WHO],parts:[1,3.15]},
 {mc:1,op:1,opts:[WHO,seg('bd','동작',[['','차단'],['d','삭제']])]}]));
K.acts('jn_bd-friend-add',[['bd-friend-add','친구 추가하기'],['bd-friend-ask','친구 요청 받기'],['bd-friend-toast','접속·나감 알림 풍선'],['bd-friend-info','친구 정보 보기'],['bd-friend-block','친구 차단·삭제']],{'bd-friend-add':{dur:4.6,parts:null,box:[336,146],spec:{"el":"친구추가 창 → 안내 창","steps":"아이디 침 → 확인 → 안내","enter":"글자 하나씩","hold":"","exit":"커서가 깜빡임"},rl:null,ond:0,poster:null,k:["who:,1,2,5,9","mc:,n","th:,c"]},
'bd-friend-ask':{dur:4,parts:null,box:[336,146],spec:{"el":"물음 창","steps":"창 → 고름","enter":"톡 커지며 나타남","hold":"","exit":"머무름"},rl:null,ond:0,poster:null,k:["who:,1,2,5,9","ay:,n","op:,n","mc:,n","th:,c"]},
'bd-friend-toast':{dur:3.6,parts:[0.55,2.95],box:[230,94],spec:{"el":"알림 풍선","steps":"아래에서 위로","enter":"쑥 올라옴","hold":"","exit":"머무름"},rl:null,ond:0,poster:null,k:["who:,1,2,5,9","oo:,x"]},
'bd-friend-info':{dur:3.6,parts:[1,3.15],box:[446,306],spec:{"el":"친구 정보 창","steps":"아이디 → 닉네임 → 나이 → 자기소개","enter":"창이 톡 나타나고 칸이 차례로","hold":"","exit":"머무름"},rl:null,ond:0,poster:null,k:["who:,1,2,5,9","op:,n","th:,c"]},
'bd-friend-block':{dur:3.6,parts:null,box:[336,146],spec:{"el":"물음 창","steps":"창 → 예","enter":"톡 커지며 나타남","hold":"","exit":"머무름"},rl:null,ond:0,poster:null,k:["who:,1,2,5,9","bd:,d","op:,n","mc:,n","th:,c"]}});
})();

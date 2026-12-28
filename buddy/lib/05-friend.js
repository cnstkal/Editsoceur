/* 버디버디 모션 5: 친구 */
(function(){const {V,E,S,T,G,c01,IW,IH,info,toast,TW,TT,msgbox,show,pr,ty,mouse,seg,opt,WHO,who,nm,AK,win,rr,tx,fld,bar,xb,ic,cls}=BD;
const W=330,H=140,q=(t,ti,i,s,b,pb,a,ex)=>show(t,a,W,H,()=>msgbox(W,H,ti,i,s,b,{pb}),ex);
V(5,'friend-add','친구 추가하기',W,H,4.6,'친구추가 창 → 안내 창|아이디 침 → 확인 → 안내|글자 하나씩|커서가 깜빡임|안내 창으로 바뀜',2,t=>{if(t<2.75)show(t,-1,W,H,()=>win(W,H,T('친구추가'),{ic:'add',bt:'c'},B=>{rr(B.x,B.y,B.w,B.h,0,cls()?'#d4d0c8':'#ece9d8');tx(T('추가할 친구 아이디를 입력하세요.'),20,54);fld(20,64,W-40,22);const a=tx(ty(t,.6,1.3,nm(who())),26,79);bar(27+a,68,t);xb(W/2-74,102,68,T('확인'),{p:pr(t,2.5)});xb(W/2+6,102,68,T('취소'))}),2.6);q(t,T('버디버디'),'os-info',nm(who())+' '+T('님께 친구 요청을 보냈습니다.\n상대가 수락하면 목록에 나타나요.'),[T('확인')],[0],2.75);mouse(t,[[0,250,60],[2.5,W/2-40,115,1]])},{mc:1,opts:[WHO]});
/* 친구 요청(사용자 요청): 상대 이름만 고침. 영상은 고른 단추(수락·거절·차단)를 누르고 닫힘 */
const askPlan=()=>{const f={slow:1.5,mid:1,fast:.65}[(BD.O.opt||{}).spd||'mid'],i=+((BD.O.ask||{}).pick||0),go=.5+1.5*f;return{i,go,P:[[0,300,8],[.35,300,8],[go,91+i*74,115,1]],dur:go+1.1}};
V(5,'friend-ask','친구 요청',W,H,4,'물음 창|창 → 고름|톡 커지며 나타남|머무름|누르면 사라짐',2,t=>{const D=BD.O.ask,play=!!(BD.O.opt||{}).play,p=askPlan(),pb=[0,0,0];if(play)pb[p.i]=pr(t,p.go);
 q(t,T('친구 요청'),'os-ask',D.name+' '+T('님이 회원님을 친구로\n추가하고 싶어합니다. 수락할까요?'),[T('수락'),T('거절'),T('차단')],pb,play?.2:-1,play?p.go+.2:undefined);if(play&&t<p.go+.3)mouse(t,p.P)},{mc:1,op:1});
K.clips.find(c=>c.id==='bd-friend-ask').plan=()=>askPlan().dur;
V(5,'friend-toast','접속·나감 알림 풍선',TW,TT,3.6,'알림 풍선|아래에서 위로|쑥 올라옴|머무름|아래로 내려감',2,t=>{const k=E(t,.2,.35)*(1-E(t,3,.35)),o=opt('oo');BD.clip(-6,-6,TW+12,TT+12,0,()=>G({dy:(1-k)*(TT+10)},()=>toast(0,0,o?'st-off':'st-on',o?T('나감 알림'):T('접속 알림'),...AK(who()),nm(who()),o?T('님이 나갔습니다.'):T('님이 접속하셨습니다.'),t)))},{th:0,opts:[WHO,seg('oo','알림',[['','접속'],['x','나감']])],parts:[.55,2.95]});
V(5,'friend-info','친구 정보 보기',IW,IH,3.6,'친구 정보 창|아이디 → 닉네임 → 나이 → 자기소개|창이 톡 나타나고 칸이 차례로|머무름|살짝 작아지며 사라짐',2,/* 고칠 값은 수정창(O.info)에서. 나머지 문구는 고정 */
 t=>show(t,.2,IW,IH,()=>info({ap:i=>K.en(E,t,.5,i*.1,.2),v:BD.O.info,ak:()=>['tk-info','친구 사진']},t),3.2),{op:1,parts:[1,3.15]});
V(5,'friend-block','친구 차단·삭제',W,H,3.6,'물음 창|창 → 예|톡 커지며 나타남|머무름|누르면 사라짐',2,t=>{const d=opt('bd');q(t,d?T('친구 삭제'):T('친구 차단'),'os-warn',nm(who())+' '+(d?T('님을 친구 목록에서\n삭제할까요?'):T('님을 차단할까요?\n쪽지와 대화를 받지 않아요.')),[T('예'),T('아니오')],[pr(t,2.3)],.3,2.45);if(t<2.6)mouse(t,[[0,300,130],[2.3,W/2-37,115,1]])},{mc:1,op:1,opts:[WHO,seg('bd','동작',[['','차단'],['d','삭제']])]});
})();

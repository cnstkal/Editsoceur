/* 버디버디 모션 1: 로그인 */
(function(){const {V,E,T,G,c01,LW,LH,LP,login,MW,MH,mainw,show,pr,ty,mouse,msgbox,O,seg,opt}=BD;
/* 로그인 창(사용자 요청): 한 화면. 영상은 아이디 칸 → 비밀번호 칸 → 체크한 칸 → 로그인 순서, '비밀번호 틀림'을 켜면 안내 창까지 */
const on=k=>!!(O.opt||{})[k],sec=()=>[on('ck0')?1:0,on('ck1')?1:0,on('ck2')?1:0],
/* 안내 창(문구·모양 고정) */
failbox=(t)=>msgbox(270,136,'버디버디','os-warn','비밀번호가 맞지 않습니다.\n다시 확인해 주세요.',['확인']),
plan=()=>{const id=T('buddy'),n=Array.from(T('love1004')).length,P=[[0,205,240]];let c=.8;P.push([c,...LP.id,1]);const i0=c+.25,id1=Math.max(.3,Array.from(id).length*.18),pw=i0+id1+.6;P.push([pw,...LP.pw,1]);const p0=pw+.25,pd=Math.max(.3,n*.16);c=p0+pd;
 const ck=[null,null,null];[0,2,1].forEach(k=>{if(!sec()[k])return;c+=.65;ck[k]=c;const q=[LP.c0,LP.c1,LP.c2][k];P.push([c,q[0]+4,q[1]+4,1])});const go=c+.75;P.push([go,...LP.go,1]);return{id,n,P,i0,id1,pw,p0,pd,ck,go,dur:go+(on('fail')?3:1.8)}};
V(1,'login-open','로그인 창',LW,LH,3,'로그인 창|아이디 → 비밀번호 → 체크 → 로그인|한 글자씩|점으로 가려짐|그대로',2,t=>{
 if(!on('play')){login({id:T('buddy'),pw:Array.from(T('love1004')).length,ck:sec()},t);if(on('fail'))G({dx:7,dy:150},failbox);return}
 const q=plan(),k=c01((t-q.p0)/q.pd),err=on('fail')&&t>q.go+.8;
 login({id:t<q.i0?'':ty(t,q.i0,q.id1,q.id),pw:Math.round(k*q.n),f:t<.8||t>q.go?0:t<q.pw?1:2,ck:q.ck.map(a=>a==null?0:c01((t-a)/.12)),p:{go:pr(t,q.go)},busy:t>q.go+.15&&!err},t);
 if(err)G({dx:7,dy:150},()=>show(t,q.go+.8,270,136,failbox));mouse(t,q.P)},{mc:1,th:0});
K.clips.find(c=>c.id==='bd-login-open').plan=()=>plan().dur;
V(1,'login-failbox','비밀번호 틀림 창',270,136,1,'안내 창|그대로|그대로|그대로|그대로',0,failbox,{th:0});
V(1,'login-go','로그인하고 메인 창 열기',MW,MH,5.2,'로그인 단추 → 메인 창|누름 → 접속중 → 바뀜|메인 창이 톡 커지며 나타남|메인 창이 머무름|그대로',2,t=>{const x=(MW-LW)/2,y=(MH-LH)/2;if(t<2.6)G({dx:x,dy:y},()=>show(t,-1,LW,LH,()=>login({p:{go:pr(t,.9)},busy:t>1.05,pw:Array.from(T('love1004')).length},t),2.35));if(t<1.6)mouse(t,[[0,x+150,y+230],[.9,x+LP.go[0],y+LP.go[1],1]]);show(t,2.6,MW,MH,()=>mainw({},t))},{mc:1,op:1});
V(1,'login-check','체크 칸 누르기',LW,LH,3.4,'체크 칸|몰래 입장 → 저장 → 자동 로그인|하나씩 체크|체크된 채|그대로',2,t=>{const k=a=>c01((t-a)/.12),N={'':[[.7,0],[1.5,2],[2.3,1]],0:[[.9,0]],2:[[.9,2]]}[opt('ck')],ck=[0,opt('ck')?0:0,opt('ck')==='0'?1:0];N.forEach(q=>ck[q[1]]=k(q[0]));login({ck},t);const P=[[0,210,250]];N.forEach(q=>P.push([q[0],...[LP.c0,LP.c1,LP.c2][q[1]].map((v,i)=>v+i*4),1]));mouse(t,P)},{mc:1,th:0,opts:[seg('ck','누를 칸',[['','세 칸 모두'],['0','친구 몰래 입장'],['2','비밀번호 저장']])]});
})();

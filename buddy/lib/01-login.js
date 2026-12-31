/* 버디버디 모션 1: 로그인 */
(function(){const {V,E,T,G,c01,LW,LH,LP,login,MW,MH,mainw,show,pr,ty,mouse,msgbox,O,seg,opt}=BD;
/* 로그인 창(사용자 요청): 한 화면. 영상은 아이디 칸 → 비밀번호 칸 → 체크한 칸 → 로그인 순서, '비밀번호 틀림'을 켜면 안내 창까지 */
const on=k=>!!(O.opt||{})[k],sec=()=>[on('ck0')?1:0,on('ck1')?1:0,on('ck2')?1:0],
/* 안내 창(문구·모양 고정) */
failbox=(t,p)=>msgbox(270,136,'버디버디','os-warn','비밀번호가 맞지 않습니다.\n다시 확인해 주세요.',['확인'],p?{pb:[p]}:null),
/* 재시도 아이디·비밀번호(비우면 처음 것과 같음) */
vals=()=>{const o=O.opt||{},id=T('buddy'),pw=T('love1004');return{id,pw,rid:o.rid||id,rpw:o.rpw||pw}},len=s=>Array.from(s).length,
plan=()=>{const v=vals(),f={slow:1.4,mid:1,fast:.7}[(O.opt||{}).spd||'mid'],P=[[0,215,10],[.35,215,10]],q={v,P};let c=.35;
 const click=(gap,x,y)=>{c+=gap*f;P.push([c,x,y,1]);return c},
 /* 칸을 누르고 글자를 침 */
 type=(gap,at,s,each)=>{const k=click(gap,...at),a=k+.25*f,d=Math.max(.3,len(s)*each)*f;c=a+d;return{k,a,d,s}};
 q.id=type(.65,LP.id,v.id,.18);q.pw=type(.6,LP.pw,v.pw,.16);
 q.ck=[null,null,null];[0,2,1].forEach(k=>{if(!sec()[k])return;const b=[LP.c0,LP.c1,LP.c2][k];q.ck[k]=click(.65,b[0]+4,b[1]+4)});
 q.go=click(.75,...LP.go);
 if(on('fail')){q.err=q.go+.8;
  if(on('retry')){c=q.err;q.ok=click(1.4,142,264);if(v.rid!==v.id)q.id2=type(.7,LP.id,v.rid,.18);q.pw2=type(.7,LP.pw,v.rpw,.16);q.go2=click(.7,...LP.go);q.dur=q.go2+1.8}
  else{c=q.err;q.dur=q.err+2.2}}
 else q.dur=q.go+1.8;return q},
/* 지금까지 친 글 */
typed=(t,x)=>t<x.a?'':ty(t,x.a,x.d,x.s),/* 치는 중인 글자만 보이고, 다음 글자를 치면 앞 글자는 *. 다 치고 조금 뒤에는 모두 * */
dots=(t,x)=>{if(t<x.a)return'';const c=Array.from(x.s),step=x.d/c.length,n=Math.min(c.length,Math.floor((t-x.a)/step)+1);return t<x.a+x.d+.35?'*'.repeat(n-1)+c[n-1]:'*'.repeat(n)};
V(1,'login-open','로그인 창',LW,LH,3,'로그인 창|아이디 → 비밀번호 → 체크 → 로그인|한 글자씩|* 로 가려짐|그대로',2,t=>{
 if(!on('play')){const v=vals();login({id:v.id,pw:len(v.pw),ck:sec()},t);if(on('fail'))G({dx:7,dy:150},()=>failbox(t));return}
 const q=plan(),closed=q.ok!=null&&t>q.ok+.12,err=q.err!=null&&t>q.err&&!closed,busy=(t>q.go+.15&&(q.err==null||t<q.err))||(q.go2!=null&&t>q.go2+.15);
 let id=typed(t,q.id),pw=dots(t,q.pw),f=0;
 if(closed){pw=dots(t,q.pw2);if(q.id2&&t>q.id2.k)id=typed(t,q.id2)}
 const boxes=[[q.id,1],[q.pw,2],[q.id2,1],[q.pw2,2]];boxes.forEach(b=>{if(b[0]&&t>=b[0].k)f=b[1]});if((t>q.go&&!closed)||(q.go2!=null&&t>q.go2))f=0;
 login({id,pw,f,ck:q.ck.map(a=>a==null?0:c01((t-a)/.12)),p:{go:Math.max(pr(t,q.go),q.go2!=null?pr(t,q.go2):0)},busy},t);
 if(err)G({dx:7,dy:150},()=>show(t,q.err,270,136,()=>failbox(t,q.ok!=null?pr(t,q.ok):0)));mouse(t,q.P)},{mc:1,th:0});
K.clips.find(c=>c.id==='bd-login-open').plan=()=>plan().dur;
V(1,'login-failbox','비밀번호 틀림 창',270,136,1,'안내 창|그대로|그대로|그대로|그대로',0,failbox,{th:0});
V(1,'login-go','로그인하고 메인 창 열기',MW,MH,5.2,'로그인 단추 → 메인 창|누름 → 접속중 → 바뀜|메인 창이 톡 커지며 나타남|메인 창이 머무름|그대로',2,t=>{const x=(MW-LW)/2,y=(MH-LH)/2;if(t<2.6)G({dx:x,dy:y},()=>show(t,-1,LW,LH,()=>login({p:{go:pr(t,.9)},busy:t>1.05,pw:Array.from(T('love1004')).length},t),2.35));if(t<1.6)mouse(t,[[0,x+150,y+230],[.9,x+LP.go[0],y+LP.go[1],1]]);show(t,2.6,MW,MH,()=>mainw({},t))},{mc:1,op:1});
V(1,'login-check','체크 칸 누르기',LW,LH,3.4,'체크 칸|몰래 입장 → 저장 → 자동 로그인|하나씩 체크|체크된 채|그대로',2,t=>{const k=a=>c01((t-a)/.12),N={'':[[.7,0],[1.5,2],[2.3,1]],0:[[.9,0]],2:[[.9,2]]}[opt('ck')],ck=[0,opt('ck')?0:0,opt('ck')==='0'?1:0];N.forEach(q=>ck[q[1]]=k(q[0]));login({ck},t);const P=[[0,210,250]];N.forEach(q=>P.push([q[0],...[LP.c0,LP.c1,LP.c2][q[1]].map((v,i)=>v+i*4),1]));mouse(t,P)},{mc:1,th:0,opts:[seg('ck','누를 칸',[['','세 칸 모두'],['0','친구 몰래 입장'],['2','비밀번호 저장']])]});
})();

/* 버디버디 모션 2: 메인 창 */
(function(){const {O,msgbox,V,E,T,G,c01,lerp,MW,MH,MN,mainw,rows,rowY,tabP,LHH,show,pr,ty,mouse,menu,toast,TW,TT,FR,ME,SN,seg,opt,AK,WHO,who,lay}=BD;
const M=(id,n,d,sp,fn,o)=>V(2,'main-'+id,n,MW,MH,d,sp,2,fn,o),SM=()=>['on','away','busy','call','study','eat','lack','boy','girl','off'].map(k=>[SN[k],'st-'+k]);
/* 친구 목록(사용자 요청): 한 화면. 상태 바꾸기·오른쪽 클릭은 켠 것만, 영상은 상태 → 목록 스크롤 → 오른쪽 클릭 순서 */
const FS=['on','away','busy','call','study','eat','lack','boy','girl','off'],CI={talk:[0,15],note:[1,37],info:[5,110],lock:[8,161],trash:[9,183]},
CM=()=>[['대화하기','talk'],['쪽지 보내기','note'],['파일 보내기','file'],['문자 보내기','sms'],'-',['친구 정보 보기','info'],['홈피 가기','home'],'-',['친구 차단','lock'],['친구 삭제','trash']],
clamp2=(v,a,b)=>Math.max(a,Math.min(b,v)),
plan=()=>{const o=O.opt||{},D=Object.assign(BD.defaults(),O.buddy),view=LHH+(D.ad!==false?0:48),P=[[0,215,8],[.35,215,8]],q={P};let c=.6;
 if(o.st){q.z=Math.max(1,FS.indexOf(o.sv||'away'));P.push([c+.4,84,75,1]);q.open=c+.45;q.pick=c+1.7;P.push([c+1.15,120,101+q.z*22],[q.pick,121,101+q.z*22,1]);c=q.pick+.4}
 const me=o.st?FS[q.z]:'on',max=Math.max(0,rows({me}).H-view),v={slow:40,mid:80,fast:160}[o.spd||'mid'];q.max=max;
 if(max>0){q.s0=c+.4;q.s1=q.s0+max/v;c=q.s1+.6}
 if(o.cx&&D.friends.length){const i=clamp2(+(o.cf||0),0,D.friends.length-1),r=rows({}).find(r=>r.k==='p'&&r.i===i),sc=clamp2(r.y-view/2,0,max);q.i=i;q.a=o.ca||'talk';q.sc=sc;
  if(max>0){q.b0=c;q.b1=c+Math.max(.3,(max-sc)/v);c=q.b1+.2}else{q.b0=q.b1=c}
  const y=148+r.y-sc+r.h/2,my=y+4+200>MH?y-200:y+4;q.y=y;q.my=my;q.click=c+.7;q.sel=c+1.9;P.push([q.click,148,y,1],[c+1.4,190,my+CI[q.a][1]],[q.sel,192,my+CI[q.a][1],1]);c=q.sel+.3;
  if(q.a==='lock'||q.a==='trash'){q.ask=c;q.yes=c+1.3;P.push([q.yes,159-37,300-135/2+115,1]);c=q.yes+.4}else{q.win=c}}
 /* 영상에서 바로 다음이 그 창이면(o.nowin) 여기서는 창을 띄우지 않고 메뉴를 누른 데서 끝남 */q.dur=c+(o.nowin&&q.win!=null?.15:2);return q},
/* 고른 창(대화·쪽지·친구 정보)을 목록 위에 띄움. 폭이 넓으면 줄임 */
pop=(a,i,t,at)=>{const [w,h]=a==='talk'?[BD.TW_,BD.TH_]:a==='note'?[BD.NW,BD.NH]:[BD.IW,BD.IH],k=Math.min(1,(MW-10)/w,(MH-40)/h),old=O.opt.who;O.opt.who=String(i);
 G({dx:(MW-w*k)/2,dy:(MH-h*k)/2},()=>G({s:k,x:0,y:0},()=>show(t,at,w,h,()=>a==='talk'?BD.talk({f:1},t):a==='note'?BD.note({out:1,x:'',f:1},t):BD.info({ap:()=>1},t))));O.opt.who=old};
V(2,'main-open','친구 목록',MW,MH,3.2,'메인 창|상태 → 목록 → 오른쪽 클릭|부드럽게 내려감|머무름|그대로',2,t=>{const o=O.opt||{};
 if(!o.play){const z=Math.max(1,FS.indexOf(o.sv||'away'));
  if(o.cx&&FR().length){const i=clamp2(+(o.cf||0),0,FR().length-1),view=LHH+((O.buddy||{}).ad!==false?0:48),r=rows({}).find(r=>r.k==='p'&&r.i===i),sc=clamp2(r.y-view/2,0,Math.max(0,rows({}).H-view)),y=148+r.y-sc+r.h/2,me=o.st?FS[z]:'on';
   mainw({sel:i,sc,me},t);menu(150,y+4+200>MH?y-200:y+4,CM(),CI[o.ca||'talk'][0]);return}
  mainw({},t);if(o.st)menu(73,86,BD.SM(),z);return}
 const q=plan();let sc=0;if(q.max>0){sc=q.max*c01((t-q.s0)/(q.s1-q.s0));if(q.i!=null&&t>q.b0)sc=lerp(q.max,q.sc,E(t,q.b0,q.b1-q.b0))}
 const gone=q.yes!=null&&t>q.yes+.1;
 mainw({me:q.pick!=null&&t>q.pick?FS[q.z]:'on',sc,sel:q.click!=null&&t>q.click&&!gone?q.i:-1,drop:gone?{[q.i]:1}:{}},t);
 if(q.open!=null&&t>q.open&&t<q.pick+.1){const n=t>q.open+.4?Math.round(lerp(0,q.z,E(t,q.open+.4,.6))):-1;menu(73,86,BD.SM(),n)}
 if(q.click!=null&&t>q.click+.05&&t<q.sel+.15)menu(150,q.my,CM(),t>q.click+.6?CI[q.a][0]:-1);
 if(q.ask!=null&&t>q.ask&&t<q.yes+.1)G({dx:(MW-270)/2,dy:300-135/2},()=>msgbox(270,136,q.a==='trash'?'친구 삭제':'친구 차단','os-warn',FR()[q.i][0]+(q.a==='trash'?'님을 친구 목록에서\n삭제할까요?':'님을 차단할까요?\n쪽지와 대화를 받지 않아요.'),['예','아니오']));
 if(q.win!=null&&t>q.win&&!o.nowin)pop(q.a,q.i,t,q.win);
 mouse(t,q.P)},{mc:1});
K.clips.find(c=>c.id==='bd-main-open').plan=()=>plan().dur;
/* 영상: 목록을 다 내린 상태에서 i 번째 친구 줄의 자리(창에 대한 비율) */
BD.friendPoint=i=>{const view=LHH+((O.buddy||{}).ad!==false?0:48),R=rows({}),r=R.find(r=>r.k==='p'&&r.i===i);if(!r)return null;return[148/MW,clamp2(148+r.y-Math.max(0,R.H-view)+r.h/2,148,148+view)/MH]};
M('online','친구가 접속하고 나가기',3.6,'친구 줄|비접속 줄 → 접속 줄|노랗게 켜졌다가 사라짐|접속 수가 바뀜|그대로',t=>{const i=who(),out=opt('oo'),on=t>1.1,st={[i]:on!==!!out?'on':'off'};const k=Math.max(0,1-Math.abs(t-1.5)/1.1);mainw({st,hl:on?[i,Math.min(1,k*2)]:null},t)},{opts:[WHO,seg('oo','동작',[['','접속하기'],['x','나가기']])]});
M('status','내 상태 바꾸기',4,'내 상태 얼굴 → 메뉴|누름 → 목록 → 고름|메뉴가 바로 열림|고른 상태로 바뀜|메뉴만 닫힘',t=>{const L=SM(),z=+(opt('sv')||1),on=t>2.4;mainw({me:on?['on','away','busy','call','study','eat','lack','boy','girl','off'][z]:'on'},t);const x=73,y=86;if(t>.85&&t<2.4){const n=t>1.2?Math.round(lerp(0,z,E(t,1.2,.8))):-1;menu(x,y,L,n)}mouse(t,[[0,190,250],[.8,84,75,1],[1.25,120,y+14],[2.1,120,y+14+z*22],[2.35,121,y+14+z*22,1]])},{mc:1,opts:[seg('sv','바꿀 상태',[['','자리비움'],['2','다른용무중'],['3','통화중'],['4','공부중'],['5','식사중'],['6','애정결핍'],['7','남친구함'],['8','여친구함'],['9','비접속']])]});
M('nick','대화명 바꾸기',4.6,'대화명 줄|누름 → 지움 → 새로 침|입력 칸이 바로 뜸|커서가 깜빡임|엔터를 치면 닫힘',t=>{const n=T('시험 끝!! 놀자~~ ♬');mainw({ed:t>.9&&t<3.8,nick:t<1.3?null:ty(t,1.4,1.9,n)},t);if(t<3.8)mouse(t,[[0,200,240],[.85,130,98,1]])},{mc:1});
M('fold','그룹 접고 펴기',4,'친구 그룹|이름 누름 → 접힘 → 다시 누름|줄이 위로 말려 들어감|접힌 채 잠깐|다시 펴짐',t=>{const f=E(t,.85,.3)-E(t,2.5,.3),b=opt('fo')==='o',s={fold:b?{g0o:f}:{g0:f}};mainw(s,t);const y=148+(b?34:14);mouse(t,[[0,210,300],[.8,b?90:76,y,1],[2.45,b?90:76,y,1]])},{mc:1,opts:[seg('fo','접을 곳',[['','그룹 전체'],['o','접속중만']])]});
M('scroll','친구 목록 내리기',4,'친구 목록|스크롤바 → 목록|부드럽게 내려감|끝에서 멈춤|다시 올라옴',t=>{const m=Math.max(0,rows({}).H-LHH);mainw({sc:m*(E(t,.6,1.3)-E(t,2.6,1))},t)});
M('tabs','왼쪽 탭 넘기기',6.2,'왼쪽 탭 8개|Hompy → Action → Game → Music → Event → Memo|누르면 바로 바뀜|고른 탭이 하얘짐|마지막 탭에서 멈춤',t=>{const L=[1,2,3,4,5,6,0];let k=0;const p={};L.forEach((q,i)=>{const a=.6+i*.8;if(t>=a+.05)k=q;p['t'+q]=pr(t,a)});mainw({tab:k,p},t);mouse(t,[[0,190,260]].concat(L.map((q,i)=>[.6+i*.8,...tabP(q),1])))},{mc:1});
M('context','친구 오른쪽 클릭 메뉴',4,'친구 줄 → 메뉴|고름 → 오른쪽 클릭 → 메뉴|메뉴가 바로 열림|한 줄씩 가리킴|고르면 닫힘',t=>{const i=2,y=rowY({},i),L=[[T('대화하기'),'talk'],[T('쪽지 보내기'),'note'],[T('파일 보내기'),'file'],[T('문자 보내기'),'sms'],'-',[T('친구 정보 보기'),'info'],[T('홈피 가기'),'home'],'-',[T('친구 차단'),'lock'],[T('친구 삭제'),'trash']],z=+(opt('cz')||0),at=[[0,13],[1,35],[2,57],[5,108]][z];mainw({sel:t>.75?i:-1},t);if(t>.85&&t<3)menu(150,y+4,L,t<1.4?-1:t<2.4&&z?[0,1,2,5][Math.round(lerp(0,z,E(t,1.4,.8)))]:at[0]);mouse(t,[[0,220,420],[.8,148,y+2,1],[1.5,190,y+4+13],[2.5,192,y+4+at[1]],[2.95,192,y+4+at[1],1]])},{mc:1,opts:[seg('cz','고를 메뉴',[['','대화하기'],['1','쪽지 보내기'],['2','파일 보내기'],['3','친구 정보 보기']])]});
M('menu','위쪽 메뉴 열기',4.4,'파일 → 친구 → 기능 메뉴|왼쪽부터 차례로|누르면 바로 열림|옆으로 옮기면 바뀜|닫힘',t=>{const D=[[[T('내 상태 바꾸기'),'st-on',1],[T('대화명 바꾸기'),'pen'],'-',[T('다른 아이디로 로그인')],[T('로그아웃'),'door'],[T('끝내기')]],[[T('친구추가'),'add'],[T('친구찾기'),'find'],[T('그룹 만들기'),'manage'],'-',[T('차단 목록'),'lock']],[[T('쪽지 보내기'),'note'],[T('대화하기'),'talk'],[T('문자 보내기'),'sms'],[T('파일 보내기'),'file'],'-',[T('통합 메시지함'),'box'],[T('버디챗'),'chat']]],k=t<.8?-1:t<1.8?0:t<2.7?1:t<3.8?2:-1;mainw({mb:k<0?undefined:k},t);const X=[5,58,111];if(k>=0)menu(X[k],49,D[k],Math.floor((t-[.8,1.8,2.7][k]-.35)/.16)%7);mouse(t,[[0,160,200],[.75,30,38,1],[1.7,84,38],[2.6,136,38]])},{mc:1});
M('double','친구 두 번 눌러 대화 열기',3,'친구 줄|고름 → 두 번 누름|줄이 파랗게 바뀜|단추가 눌림|그대로',t=>{const i=who(),y=rowY({},i);mainw({sel:t>.85?i:-1},t);mouse(t,[[0,220,470],[.8,150,y,1],[1.05,150,y,1]])},{mc:1,opts:[WHO]});
M('newnote','새 쪽지 개수 늘기',3,'아래 새 쪽지 줄|0개 → 1개 → 3개|숫자가 바뀜|머무름|그대로',t=>mainw({nw:t<.8?0:t<1.5?1:t<2?2:3},t));
Object.assign(BD,{SM});
})();

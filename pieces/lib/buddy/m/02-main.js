/* 버디버디 모션 2: 메인 창 */
(function(){const {V,E,T,G,c01,lerp,MW,MH,MN,mainw,rows,rowY,tabP,LHH,show,pr,ty,mouse,menu,toast,TW,TT,FR,ME,SN,seg,opt,AK,WHO,who,lay}=BD;
const M=(id,n,d,sp,fn,o)=>V(2,'main-'+id,n,MW,MH,d,sp,2,fn,o),SM=()=>['on','away','busy','call','study','eat','lack','boy','girl','off'].map(k=>[T(SN[k]),'st-'+k]);
/* 메인 창: 한 모션. 고른 동작에 따라 이어 그림 */
M('open','메인 창',3.2,'메인 창|창 틀 → 친구 목록|톡 커지며 나타남|광고 별이 반짝임|살짝 작아지며 사라짐',t=>{switch((K.O.opt||{})['jn_bd-main-open']){
case 'bd-main-online':{const i=who(),out=opt('oo'),on=t>1.1,st={[i]:on!==!!out?'on':'off'};const k=Math.max(0,1-Math.abs(t-1.5)/1.1);mainw({st,hl:on?[i,Math.min(1,k*2)]:null},t);break}
case 'bd-main-status':{const L=SM(),z=+(opt('sv')||1),on=t>2.4;mainw({me:on?['on','away','busy','call','study','eat','lack','boy','girl','off'][z]:'on'},t);const x=73,y=86;if(t>.85&&t<2.4){const n=t>1.2?Math.round(lerp(0,z,E(t,1.2,.8))):-1;menu(x,y,L,n)}mouse(t,[[0,190,250],[.8,84,75,1],[1.25,120,y+14],[2.1,120,y+14+z*22],[2.35,121,y+14+z*22,1]]);break}
case 'bd-main-nick':{const n=T('시험 끝!! 놀자~~ ♬');mainw({ed:t>.9&&t<3.8,nick:t<1.3?null:ty(t,1.4,1.9,n)},t);if(t<3.8)mouse(t,[[0,200,240],[.85,130,98,1]]);break}
case 'bd-main-fold':{const f=E(t,.85,.3)-E(t,2.5,.3),b=opt('fo')==='o',s={fold:b?{g0o:f}:{g0:f}};mainw(s,t);const y=148+(b?34:14);mouse(t,[[0,210,300],[.8,b?90:76,y,1],[2.45,b?90:76,y,1]]);break}
case 'bd-main-scroll':{const m=Math.max(0,rows({}).H-LHH);mainw({sc:m*(E(t,.6,1.3)-E(t,2.6,1))},t);break}
case 'bd-main-tabs':{const L=[1,2,3,4,5,6,0];let k=0;const p={};L.forEach((q,i)=>{const a=.6+i*.8;if(t>=a+.05)k=q;p['t'+q]=pr(t,a)});mainw({tab:k,p},t);mouse(t,[[0,190,260]].concat(L.map((q,i)=>[.6+i*.8,...tabP(q),1])));break}
case 'bd-main-context':{const i=2,y=rowY({},i),L=[[T('대화하기'),'talk'],[T('쪽지 보내기'),'note'],[T('파일 보내기'),'file'],[T('문자 보내기'),'sms'],'-',[T('친구 정보 보기'),'info'],[T('홈피 가기'),'home'],'-',[T('친구 차단'),'lock'],[T('친구 삭제'),'trash']],z=+(opt('cz')||0),at=[[0,13],[1,35],[2,57],[5,108]][z];mainw({sel:t>.75?i:-1},t);if(t>.85&&t<3)menu(150,y+4,L,t<1.4?-1:t<2.4&&z?[0,1,2,5][Math.round(lerp(0,z,E(t,1.4,.8)))]:at[0]);mouse(t,[[0,220,420],[.8,148,y+2,1],[1.5,190,y+4+13],[2.5,192,y+4+at[1]],[2.95,192,y+4+at[1],1]]);break}
case 'bd-main-menu':{const D=[[[T('내 상태 바꾸기'),'st-on',1],[T('대화명 바꾸기'),'pen'],'-',[T('다른 아이디로 로그인')],[T('로그아웃'),'door'],[T('끝내기')]],[[T('친구추가'),'add'],[T('친구찾기'),'find'],[T('그룹 만들기'),'manage'],'-',[T('차단 목록'),'lock']],[[T('쪽지 보내기'),'note'],[T('대화하기'),'talk'],[T('문자 보내기'),'sms'],[T('파일 보내기'),'file'],'-',[T('통합 메시지함'),'box'],[T('버디챗'),'chat']]],k=t<.8?-1:t<1.8?0:t<2.7?1:t<3.8?2:-1;mainw({mb:k<0?undefined:k},t);const X=[5,58,111];if(k>=0)menu(X[k],49,D[k],Math.floor((t-[.8,1.8,2.7][k]-.35)/.16)%7);mouse(t,[[0,160,200],[.75,30,38,1],[1.7,84,38],[2.6,136,38]]);break}
case 'bd-main-double':{const i=who(),y=rowY({},i);mainw({sel:t>.85?i:-1},t);mouse(t,[[0,220,470],[.8,150,y,1],[1.05,150,y,1]]);break}
case 'bd-main-newnote':{return mainw({nw:t<.8?0:t<1.5?1:t<2?2:3},t);break}
default:{return show(t,.2,MW,MH,()=>mainw({},t),2.8);}}},K.one('jn_bd-main-open',['bd-main-open','bd-main-online','bd-main-status','bd-main-nick','bd-main-fold','bd-main-scroll','bd-main-tabs','bd-main-context','bd-main-menu','bd-main-double','bd-main-newnote'],[{op:1,parts:[.7,2.75]},
 {opts:[WHO,seg('oo','동작',[['','접속하기'],['x','나가기']])]},
 {mc:1,opts:[seg('sv','바꿀 상태',[['','자리비움'],['2','다른용무중'],['3','통화중'],['4','공부중'],['5','식사중'],['6','애정결핍'],['7','남친구함'],['8','여친구함'],['9','비접속']])]},
 {mc:1},
 {mc:1,opts:[seg('fo','접을 곳',[['','그룹 전체'],['o','접속중만']])]},
 null,
 {mc:1},
 {mc:1,opts:[seg('cz','고를 메뉴',[['','대화하기'],['1','쪽지 보내기'],['2','파일 보내기'],['3','친구 정보 보기']])]},
 {mc:1},
 {mc:1,opts:[WHO]},
 null]));
K.acts('jn_bd-main-open',[['bd-main-open','메인 창 열기'],['bd-main-online','친구가 접속하고 나가기'],['bd-main-status','내 상태 바꾸기'],['bd-main-nick','대화명 바꾸기'],['bd-main-fold','그룹 접고 펴기'],['bd-main-scroll','친구 목록 내리기'],['bd-main-tabs','왼쪽 탭 넘기기'],['bd-main-context','친구 오른쪽 클릭 메뉴'],['bd-main-menu','위쪽 메뉴 열기'],['bd-main-double','친구 두 번 눌러 대화 열기'],['bd-main-newnote','새 쪽지 개수 늘기']],{'bd-main-open':{dur:3.2,parts:[0.7,2.75],box:[324,576],spec:{"el":"메인 창","steps":"창 틀 → 친구 목록","enter":"톡 커지며 나타남","hold":"","exit":"광고 별이 반짝임"},rl:null,ond:0,poster:null,k:["op:,n","th:,c"]},
'bd-main-online':{dur:3.6,parts:null,box:[324,576],spec:{"el":"친구 줄","steps":"비접속 줄 → 접속 줄","enter":"노랗게 켜졌다가 사라짐","hold":"","exit":"접속 수가 바뀜"},rl:null,ond:0,poster:null,k:["who:,1,2,5,9","oo:,x","th:,c"]},
'bd-main-status':{dur:4,parts:null,box:[324,576],spec:{"el":"내 상태 얼굴 → 메뉴","steps":"누름 → 목록 → 고름","enter":"메뉴가 바로 열림","hold":"","exit":"고른 상태로 바뀜"},rl:null,ond:0,poster:null,k:["sv:,2,3,4,5,6,7,8,9","mc:,n","th:,c"]},
'bd-main-nick':{dur:4.6,parts:null,box:[324,576],spec:{"el":"대화명 줄","steps":"누름 → 지움 → 새로 침","enter":"입력 칸이 바로 뜸","hold":"","exit":"커서가 깜빡임"},rl:null,ond:0,poster:null,k:["mc:,n","th:,c"]},
'bd-main-fold':{dur:4,parts:null,box:[324,576],spec:{"el":"친구 그룹","steps":"이름 누름 → 접힘 → 다시 누름","enter":"줄이 위로 말려 들어감","hold":"","exit":"접힌 채 잠깐"},rl:null,ond:0,poster:null,k:["fo:,o","mc:,n","th:,c"]},
'bd-main-scroll':{dur:4,parts:null,box:[324,576],spec:{"el":"친구 목록","steps":"스크롤바 → 목록","enter":"부드럽게 내려감","hold":"","exit":"끝에서 멈춤"},rl:null,ond:0,poster:null,k:["th:,c"]},
'bd-main-tabs':{dur:6.2,parts:null,box:[324,576],spec:{"el":"왼쪽 탭 8개","steps":"Hompy → Action → Game → Music → Event → Memo","enter":"누르면 바로 바뀜","hold":"","exit":"고른 탭이 하얘짐"},rl:null,ond:0,poster:null,k:["mc:,n","th:,c"]},
'bd-main-context':{dur:4,parts:null,box:[324,576],spec:{"el":"친구 줄 → 메뉴","steps":"고름 → 오른쪽 클릭 → 메뉴","enter":"메뉴가 바로 열림","hold":"","exit":"한 줄씩 가리킴"},rl:null,ond:0,poster:null,k:["cz:,1,2,3","mc:,n","th:,c"]},
'bd-main-menu':{dur:4.4,parts:null,box:[324,576],spec:{"el":"파일 → 친구 → 기능 메뉴","steps":"왼쪽부터 차례로","enter":"누르면 바로 열림","hold":"","exit":"옆으로 옮기면 바뀜"},rl:null,ond:0,poster:null,k:["mc:,n","th:,c"]},
'bd-main-double':{dur:3,parts:null,box:[324,576],spec:{"el":"친구 줄","steps":"고름 → 두 번 누름","enter":"줄이 파랗게 바뀜","hold":"","exit":"단추가 눌림"},rl:null,ond:0,poster:null,k:["who:,1,2,5,9","mc:,n","th:,c"]},
'bd-main-newnote':{dur:3,parts:null,box:[324,576],spec:{"el":"아래 새 쪽지 줄","steps":"0개 → 1개 → 3개","enter":"숫자가 바뀜","hold":"","exit":"머무름"},rl:null,ond:0,poster:null,k:["th:,c"]}});
Object.assign(BD,{SM});
})();

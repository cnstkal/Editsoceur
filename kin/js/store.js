/* 하나뿐인 저장소. PC 화면과 모바일 화면이 같은 자료를 읽고 쓴다.
   바꿀 때는 언제나 S.act 를 거친다: 최신 자료를 다시 읽고 → 고치고 → 저장 → 모든 화면에 알림 */
(function(){
const KEY='kin-sim-1',R=K.R,P=R.P,H=36e5;let st,raw='';const L=new Set();
const S=K.S={};
const E=m=>{const e=Error(m);e.say=1;return e};
S.on=f=>{L.add(f);return()=>L.delete(f)};const fire=q=>L.forEach(f=>f(!!q)); /* q: 다른 창·자동 저장에서 온 변화 */
const nid=p=>p+(++st.seq).toString(36);

function seed(){const t=Date.now();st={v:1,t0:t,cur:'',seq:1000,users:{},q:{},a:{},n:[],scrap:{},me2:{},up:{},qup:{},drafts:{},book:[],heart:{},rev:{},report:[],kw:{},recent:[]};
 K.SU.forEach(u=>{st.users[u.id]={...u,cats:[...u.cats],kw:[...u.kw],sim:1,g:gradeOf(u),follow:u.cats.slice(0,3),fkw:[],first:{a:u.an>0,ad:u.ad>0,img:!!u.img},point:10000,set:{one:true,gift:true,noti:true},log:[],hides:[]}});
 K.SQ.forEach((a,i)=>{const at=t-a[5]*H,o=a[9],id='q'+(i+1);st.q[id]={id,uid:a[0],c:a[1],s:a[2],title:a[3],html:K.p2h(a[4]),at,v:a[6],pts:a[7],tags:a[8],img:o.img||[],files:[],up:o.up||0,noti:true,hall:o.hall,aha:o.aha,closed:o.closed};
  a[10].forEach((b,j)=>{const aid=`a${i+1}_${j}`,bt=at+b[1]*H;st.a[aid]={id:aid,q:id,uid:b[0],html:K.p2h(b[2]),at:bt,up:b[3],dn:b[4],ad:b[5]?bt+H*.6:0,files:[],ex:[],cm:b[6].map((c,k)=>({id:aid+'c'+k,uid:c[0],text:c[1],at:Math.min(t-6e5,bt+(k+1)*H*.9)}))}})});
 const f=s=>Object.values(st.q).find(q=>q.title.startsWith(s)).id;const nb=f('대학생 노트북'),ol=f('오래된 사진'),sh=f('흰 운동화'),ki=f('김치 국물');
 st.me2.me=[f('새벽 세 시에')];st.scrap.me=[f('아이폰 배터리')];
 [['answer',`'컴박사김씨'님이 답변을 등록했습니다.`,nb,'u1',134],['answer',`'포인트줍는사람'님이 답변을 등록했습니다.`,nb,'u10',124],['adopt','내 답변이 질문자 채택을 받았습니다. 내공 25점이 적립되었습니다.',ki,'u15',60],['up','내 답변이 UP 10개를 넘었습니다.',ki,'',50]].forEach(x=>st.n.push({id:nid('n'),to:'me',type:x[0],text:x[1],q:x[2],by:x[3],at:t-x[4]*H,read:x[4]>100}));
 const lg=(h,n,w,r)=>st.users.me.log.push({at:t-h*H,n,w,ref:r});lg(190,5,'질문 등록',ol);lg(184,5,'답변 채택',ol);lg(140,5,'질문 등록',nb);lg(61,10,'답변 등록',ki);lg(60,25,'질문자 채택 받음',ki);lg(31,5,'질문 등록',sh);
 }
function rateOf(u){return u.an?Math.min(100,Math.round(u.ad/u.an*100)):0}
function gradeOf(u){let g=0;const r=rateOf(u);for(const x of R.G)if(u.pts>=x.pts&&u.ad>=x.ad&&r>=x.rate)g=x.i;return g}
S.rate=rateOf;S.can=gradeOf;
const save=()=>{raw=JSON.stringify(st);try{localStorage.setItem(KEY,raw)}catch(e){throw E('이 기기의 저장 공간이 부족해 저장하지 못했어요.')}};
const load=()=>{let s=null;try{s=localStorage.getItem(KEY)}catch(e){}if(s&&s===raw)return;if(s){try{const o=JSON.parse(s);if(o&&o.v===1){st=o;raw=s;return}}catch(e){}}seed();save()};
S.act=(f,quiet)=>{load();try{const r=f(st);save();fire(quiet);return r===undefined?true:r}catch(e){const keep=raw;raw='';load();if(raw!==keep)fire();if(!e.say)console.error(e);if(!quiet)K.toast(e.say?e.message:'처리하지 못했어요. 다시 시도해 주세요.');return null}};
addEventListener('storage',e=>{if(e.key===KEY||e.key===null){load();fire(1)}});
S.reset=async()=>{localStorage.removeItem(KEY);raw='';await K.F.clear().catch(()=>{});load();fire()};

/* 읽기 */
S.st=()=>st;S.me=()=>st.users[st.cur]||null;S.u=id=>st.users[id]||{id:'',nick:'탈퇴한 이용자',pts:0,ad:0,an:0,g:0,cats:[],kw:[],set:{}};S.q=id=>st.q[id];S.a=id=>st.a[id];
S.g=u=>R.G[u.g||0];
S.see=q=>{const m=st.cur;if(q.to&&!q.opened)return m&&(m===q.uid||m===q.to);if(q.hid)return m===q.uid||S.ans(q.id).some(a=>a.uid===m);return true};
S.qs=()=>Object.values(st.q).filter(q=>S.see(q)&&!q.hid&&!(q.to&&!q.opened));
S.ans=id=>Object.values(st.a).filter(a=>a.q===id);
S.state=q=>{const a=S.ans(q.id);if(a.some(x=>x.ad))return'채택 완료';if(q.closed)return'마감된 질문';return a.length?'답변 완료':'답변 대기'};
S.nick=q=>q.anon?'비공개':S.u(q.uid).nick;
S.time=q=>q.bump||q.at;
S.sort=(a,k)=>{/* o: 수정창에서 정한 순서 */if(k==='best'&&a.some(x=>x.o!=null))return a.sort((x,y)=>(x.o??999)-(y.o??999)||x.at-y.at);const sc=a=>a.up-a.dn*1.5+(a.ad?6:0);return a.sort(k==='new'?(x,y)=>y.at-x.at:k==='grade'?(x,y)=>S.u(y.uid).g-S.u(x.uid).g||S.u(y.uid).pts-S.u(x.uid).pts:(x,y)=>sc(y)-sc(x)||x.at-y.at)};
S.hot=q=>q.v/Math.pow((Date.now()-q.at)/H+8,1.1)+q.up*.6+S.ans(q.id).length*3;
S.mine=(t,uid)=>{uid=uid||st.cur;const Q=Object.values(st.q),A=Object.values(st.a),by=(x,y)=>y.at-x.at;
 return({q:()=>Q.filter(q=>q.uid===uid&&!q.out&&!q.hid).sort(by),a:()=>A.filter(a=>a.uid===uid).sort(by),ad:()=>A.filter(a=>a.uid===uid&&a.ad).sort(by),
 c:()=>A.flatMap(a=>a.cm.filter(c=>c.uid===uid).map(c=>({...c,a:a.id,q:a.q}))).sort(by),me2:()=>(st.me2[uid]||[]).map(S.q).filter(q=>q&&S.see(q)),scrap:()=>(st.scrap[uid]||[]).map(S.q).filter(q=>q&&S.see(q)),
 one:()=>Q.filter(q=>q.to===uid).sort(by),n:()=>st.n.filter(n=>n.to===uid).sort(by)}[t])()};
S.unread=()=>st.cur?st.n.filter(n=>n.to===st.cur&&!n.read).length:0;
S.helped=uid=>{const s=new Set(Object.values(st.a).filter(a=>a.uid===uid).map(a=>(S.q(a.q)||{}).uid));return Math.round((S.u(uid).an-s.size)*.93)+s.size};
const midnight=()=>new Date().setHours(0,0,0,0);
S.today=()=>{const d=midnight(),c=st.cur,A=Object.values(st.a);return{q:Object.values(st.q).filter(q=>q.uid===c&&q.at>=d).length,a:A.filter(a=>a.uid===c&&a.at>=d).length,c:A.flatMap(a=>a.cm).filter(x=>x.uid===c&&x.at>=d).length}};
/* 끌어올리기: 등록 24시간 뒤부터 7일 안, 답변 없음, 질문당 1회 */
S.bumpState=q=>{const d=Date.now()-q.at;if(q.bump)return{ok:0,why:'이미 끌어올린 질문입니다. 질문당 한 번만 할 수 있어요.',done:1};if(S.ans(q.id).length)return{ok:0,why:'답변이 등록된 질문은 끌어올릴 수 없어요.'};if(q.closed||q.hid)return{ok:0,why:'마감되었거나 비공개인 질문이에요.'};if(q.to&&!q.opened)return{ok:0,why:'1:1 질문은 끌어올릴 수 없어요.'};
 if(d<R.bump.from)return{ok:0,why:`등록 24시간 뒤부터 할 수 있어요. ${Math.ceil((R.bump.from-d)/H)}시간 남았습니다.`,wait:1};if(d>R.bump.to)return{ok:0,why:'등록한 지 7일이 지나 끌어올릴 수 없어요.'};return{ok:1,why:`${Math.ceil((R.bump.to-d)/(24*H))}일 안에 한 번 할 수 있어요.`}};

/* 바꾸기 */
const need=()=>{const u=st.users[st.cur];if(!u)throw E('로그인이 필요합니다.');return u};
const pay=(u,n,w,ref)=>{u.pts=Math.max(0,u.pts+n);u.log.unshift({at:Date.now(),n,w,ref});if(u.log.length>300)u.log.length=300};
const note=(to,type,text,q,a)=>{const u=st.users[to];if(!u||to===st.cur||!u.set.noti)return;st.n.unshift({id:nid('n'),to,type,text,q,a,by:st.cur,at:Date.now()});if(st.n.length>600)st.n.length=600};
const limit=k=>{const u=S.me(),m=S.g(u).day[k];if(S.today()[k]>=m)throw E(`${S.g(u).name} 등급은 하루에 ${({q:'질문',a:'답변',c:'댓글'})[k]}을 ${m}개까지 등록할 수 있어요.`)};
const tog=(o,id,v)=>{const a=o[st.cur]=o[st.cur]||[],i=a.indexOf(v);if(i>=0){a.splice(i,1);return false}a.unshift(v);return true};
const getq=id=>{const q=st.q[id];if(!q)throw E('삭제된 질문입니다.');return q},geta=id=>{const a=st.a[id];if(!a)throw E('삭제된 답변입니다.');return a};
S.login=id=>S.act(()=>{const u=st.users[id];if(!u)throw E('없는 계정입니다.');st.cur=id;const d=midnight();if((u.last||0)<d)pay(u,P.login,'로그인');u.last=Date.now()});
S.logout=()=>S.act(()=>{st.cur=''});
const nickOk=(n,me)=>{n=(n||'').trim();if(n.length<2||n.length>12)throw E('별명은 2~12자로 적어 주세요.');if(Object.values(st.users).some(u=>u.nick===n&&u.id!==me))throw E('이미 쓰고 있는 별명입니다.');return n};
S.join=n=>S.act(()=>{n=nickOk(n);const id=nid('m');st.users[id]={id,nick:n,img:'',pts:0,ad:0,an:0,qn:0,cats:[],job:'',intro:'',kw:[],g:0,follow:[],fkw:[],first:{},point:10000,set:{one:true,gift:true,noti:true},log:[],hides:[],last:Date.now()};st.cur=id;pay(st.users[id],P.join,'신규가입');return id});
const chk=(o)=>{o.title=(o.title||'').trim();if(o.title.length<2)throw E('제목을 적어 주세요.');if(!K.text(o.html)&&!/<img/.test(o.html))throw E('내용을 적어 주세요.');if(K.text(o.html).length>R.bodyMax)throw E('내용은 1만 자까지 쓸 수 있어요.');if(!o.c||!o.s)throw E('분야와 세부 분야를 골라 주세요.');o.html=K.clean(o.html)};
S.ask=o=>S.act(()=>{const u=need();chk(o);limit('q');const p=Math.max(0,+o.pts||0);if(p>u.pts)throw E(`가진 내공(${K.num(u.pts)}점)보다 많이 걸 수 없어요.`);
 if(o.to){const t=st.users[o.to];if(!t||o.to===u.id)throw E('1:1 질문을 받을 사람을 다시 골라 주세요.');if(!t.set.one)throw E('1:1 질문을 받지 않는 이용자입니다.')}
 const id=nid('q');st.q[id]={id,uid:u.id,c:o.c,s:o.s,title:o.title.slice(0,R.titleMax),html:o.html,at:Date.now(),v:0,pts:p,tags:(o.tags||[]).slice(0,10),img:[],files:o.files||[],up:0,anon:!!o.anon,noti:o.noti!==false,to:o.to||''};
 u.qn++;if(p)pay(u,-p,'질문에 내공 걸기',id);pay(u,P.q,'질문 등록',id);if(st.drafts[u.id])delete st.drafts[u.id].ask;
 if(o.to)note(o.to,'one',`'${o.anon?'비공개':u.nick}'님의 1:1 질문이 도착했습니다.`,id);return id});
S.editQ=(id,o)=>S.act(()=>{const u=need(),q=getq(id);if(q.uid!==u.id)throw E('내 질문만 고칠 수 있어요.');if(S.ans(id).length)throw E('답변이 등록된 질문은 수정할 수 없어요.');chk(o);Object.assign(q,{title:o.title,html:o.html,c:o.c,s:o.s,tags:o.tags,files:o.files,anon:q.anon||!!o.anon,noti:o.noti,ed:Date.now()});return id});
S.delQ=id=>S.act(()=>{const u=need(),q=getq(id);if(q.uid!==u.id)throw E('내 질문만 삭제할 수 있어요.');if(S.ans(id).length)throw E('답변이 등록된 질문은 삭제할 수 없어요. 대신 비공개로 바꿀 수 있습니다.');delete st.q[id];u.qn--;if(q.pts)pay(u,q.pts,'건 내공 돌려받음');pay(u,P.delQ,'질문 삭제')});
S.hideQ=id=>S.act(()=>{const u=need(),q=getq(id);if(q.uid!==u.id)throw E('내 질문만 바꿀 수 있어요.');if(q.hall||q.aha)throw E('성지·아하 그렇구나에 오른 질문은 비공개로 바꿀 수 없어요.');const d=new Date(),m=new Date(d.getFullYear(),d.getMonth(),1).getTime();if(u.hides.filter(t=>t>=m).length>=R.hidePerMonth)throw E('질문 비공개는 한 달에 세 번까지 할 수 있어요.');if(u.pts<300)throw E('질문 비공개에는 내공 300점이 필요합니다.');u.hides.push(Date.now());q.hid=Date.now();pay(u,P.hide,'질문 비공개',id)});
S.anonQ=id=>S.act(()=>{const u=need(),q=getq(id);if(q.uid!==u.id)throw E('내 질문만 바꿀 수 있어요.');q.anon=true});
S.outQ=id=>S.act(()=>{const q=getq(id);if(q.uid!==need().id)throw E('내 질문만 뺄 수 있어요.');q.out=true;q.anon=true});
S.closeQ=id=>S.act(()=>{const q=getq(id);if(q.uid!==need().id)throw E('내 질문만 마감할 수 있어요.');q.closed=Date.now()});
S.bumpQ=id=>S.act(()=>{const q=getq(id);if(q.uid!==need().id)throw E('내 질문만 끌어올릴 수 있어요.');const b=S.bumpState(q);if(!b.ok)throw E(b.why);q.bump=Date.now()});
S.openOne=id=>S.act(()=>{const q=getq(id);if(q.to!==need().id)throw E('받은 1:1 질문만 반려할 수 있어요.');if(S.ans(id).length)throw E('답변한 질문은 반려할 수 없어요.');q.opened=Date.now();note(q.uid,'one',`'${S.me().nick}'님이 1:1 질문을 반려해 전체 공개로 바뀌었습니다.`,id)});
S.view=id=>{if(st.q[id])S.act(()=>{getq(id).v++},1)};
S.upQ=id=>S.act(()=>{const u=need(),q=getq(id);if(q.uid===u.id)throw E('내 질문은 추천할 수 없어요.');q.up+=tog(st.qup,u.id,id)?1:-1});
S.me2=id=>S.act(()=>{const q=getq(id);if(q.uid===need().id)throw E('내 질문에는 누를 수 없어요.');return{on:tog(st.me2,0,id)}});
S.scrap=id=>S.act(()=>{need();getq(id);return{on:tog(st.scrap,0,id)}});
S.report=(k,id,why)=>S.act(()=>{const u=need();if(st.report.some(r=>r.id===id&&r.by===u.id))throw E('이미 신고한 글입니다.');st.report.push({k,id,why,by:u.id,at:Date.now()})});
S.reported=id=>st.report.some(r=>r.id===id&&r.by===st.cur);
S.request=(id,to)=>S.act(()=>{const q=getq(id);if(q.uid!==need().id)throw E('질문한 사람만 요청할 수 있어요.');q.req=q.req||[];if(q.req.includes(to))throw E('이미 요청한 답변자입니다.');if(q.req.length>=5)throw E('답변 요청은 질문마다 다섯 명까지 할 수 있어요.');q.req.push(to);note(to,'req',`'${S.nick(q)}'님이 답변을 요청했습니다.`,id)});
S.answer=(qid,o)=>S.act(()=>{const u=need(),q=getq(qid);if(!S.see(q))throw E('볼 수 없는 질문입니다.');if(q.uid===u.id)throw E('내 질문에는 답변할 수 없어요.');if(q.closed)throw E('마감된 질문입니다.');if(S.ans(qid).some(a=>a.uid===u.id))throw E('이미 답변한 질문입니다. 내 답변을 수정해 주세요.');
 if(!K.text(o.html)&&!/<img/.test(o.html))throw E('답변 내용을 적어 주세요.');if(K.text(o.html).length>R.bodyMax)throw E('답변은 1만 자까지 쓸 수 있어요.');limit('a');const id=nid('a');st.a[id]={id,q:qid,uid:u.id,html:K.clean(o.html),at:Date.now(),up:0,dn:0,ad:0,files:o.files||[],cm:[],ex:[]};u.an++;
 pay(u,q.to?10:S.g(u).god?P.aGod:P.a,q.to?'1:1 답변 등록':'답변 등록',qid);if(!u.first.a){u.first.a=1;pay(u,P.firstA,'첫 답변 등록')}
 if(!u.follow.includes(q.c)&&u.follow.length<R.followMax&&Object.values(st.a).filter(a=>a.uid===u.id&&(st.q[a.q]||{}).c===q.c).length>=3)u.follow.push(q.c);
 if(st.drafts[u.id]&&st.drafts[u.id].ans)delete st.drafts[u.id].ans[qid];
 if(q.noti)note(q.uid,'answer',`'${u.nick}'님이 답변을 등록했습니다.`,qid,id);for(const k in st.me2)if(k!==q.uid&&st.me2[k].includes(qid))note(k,'me2','나도 궁금해요를 누른 질문에 답변이 등록되었습니다.',qid,id);return id});
S.editA=(id,o)=>S.act(()=>{const a=geta(id);if(a.uid!==need().id)throw E('내 답변만 고칠 수 있어요.');if(!K.text(o.html)&&!/<img/.test(o.html))throw E('답변 내용을 적어 주세요.');a.html=K.clean(o.html);a.files=o.files||[];a.ed=Date.now();return id});
S.delA=id=>S.act(()=>{const u=need(),a=geta(id);if(a.uid!==u.id)throw E('내 답변만 삭제할 수 있어요.');delete st.a[id];u.an--;pay(u,S.g(u).god?-20:P.delA,'답변 삭제',a.q);pay(u,P.delAPen,'답변 삭제 페널티',a.q);if(a.ad){u.ad--;pay(u,P.delAdopted,'질문자 채택받은 답변 삭제',a.q)}if(u.rep===id)delete u.rep});
S.adopt=id=>S.act(()=>{const u=need(),a=geta(id),q=getq(a.q);if(q.uid!==u.id)throw E('질문한 사람만 채택할 수 있어요.');if(a.ad)throw E('이미 채택한 답변입니다.');const w=st.users[a.uid];a.ad=Date.now();pay(u,P.adopt,'답변 채택',q.id);if(w){w.ad++;pay(w,P.adopted,'질문자 채택 받음',q.id);if(!w.first.ad){w.first.ad=1;pay(w,P.firstAdopted,'첫 채택 받음')}if(q.pts&&!q.paid){q.paid=w.id;pay(w,q.pts,'질문에 걸린 내공 받음',q.id)}note(w.id,'adopt',`내 답변이 질문자 채택을 받았습니다. 내공 ${P.adopted+(q.paid===w.id?q.pts:0)}점이 적립되었습니다.`,q.id,id)}});
S.vote=(id,v)=>S.act(()=>{const u=need(),a=geta(id);if(a.uid===u.id)throw E('내 답변에는 누를 수 없어요.');const m=st.up[u.id]=st.up[u.id]||{},o=m[id]||0;if(o===1)a.up--;if(o===-1)a.dn--;if(o===v)delete m[id];else{m[id]=v;v===1?a.up++:a.dn++;if(v===1)note(a.uid,'up',`'${u.nick}'님이 내 답변에 UP을 눌렀습니다.`,a.q,id)}return{on:m[id]||0}});
S.comment=(id,t)=>S.act(()=>{const u=need(),a=geta(id),q=getq(a.q);t=t.trim();if(!t)throw E('댓글을 적어 주세요.');if(t.length>300)throw E('댓글은 300자까지 쓸 수 있어요.');limit('c');a.cm.push({id:nid('c'),uid:u.id,text:t,at:Date.now(),anon:q.anon&&q.uid===u.id});note(a.uid,'cm',`'${q.anon&&q.uid===u.id?'비공개':u.nick}'님이 내 답변에 댓글을 남겼습니다.`,a.q,id);if(q.uid!==a.uid)note(q.uid,'cm',`'${u.nick}'님이 내 질문의 답변에 댓글을 남겼습니다.`,a.q,id)});
S.delC=(id,c)=>S.act(()=>{const a=geta(id),i=a.cm.findIndex(x=>x.id===c);if(i<0||a.cm[i].uid!==need().id)throw E('내 댓글만 삭제할 수 있어요.');a.cm.splice(i,1)});
/* 추가 질문은 질문자, 추가 답변은 답변자가 번갈아 씀 */
S.extra=(id,t)=>S.act(()=>{const u=need(),a=geta(id),q=getq(a.q),k=u.id===q.uid?'q':u.id===a.uid?'a':'';t=t.trim();if(!k)throw E('질문자와 답변자만 쓸 수 있어요.');if(!t)throw E('내용을 적어 주세요.');const l=a.ex[a.ex.length-1];if(k==='a'&&(!l||l.k!=='q'))throw E('추가 질문이 있을 때 추가 답변을 쓸 수 있어요.');if(k==='q'&&l&&l.k==='q')throw E('추가 답변을 기다리는 중입니다.');a.ex.push({id:nid('e'),k,uid:u.id,text:t.slice(0,2000),at:Date.now()});note(k==='q'?a.uid:q.uid,k==='q'?'req':'answer',k==='q'?'내 답변에 추가 질문이 등록되었습니다.':`'${u.nick}'님이 추가 답변을 등록했습니다.`,q.id,id)});
S.gift=(id,n)=>S.act(()=>{const u=need(),a=geta(id),w=st.users[a.uid];n=+n||0;if(!w||w.id===u.id)throw E('내 답변에는 선물할 수 없어요.');if(!w.set.gift||w.p)throw E('포인트 선물을 받지 않는 답변자입니다.');if(n<100)throw E('100포인트부터 선물할 수 있어요.');if(n>u.point)throw E(`가상 포인트가 부족해요. 지금 ${K.num(u.point)}P 있습니다.`);u.point-=n;w.point+=n;(u.glog=u.glog||[]).unshift({at:Date.now(),n:-n,who:w.nick,q:a.q,a:id});(w.glog=w.glog||[]).unshift({at:Date.now(),n,who:u.nick,q:a.q,a:id});note(w.id,'gift',`'${u.nick}'님이 가상 포인트 ${K.num(n)}P를 선물했습니다.`,a.q,id)});
S.profile=o=>S.act(()=>{const u=need();u.nick=nickOk(o.nick,u.id);if(o.img!=null){if(o.img&&!u.first.img){u.first.img=1;pay(u,P.firstImg,'첫 프로필 사진 등록')}u.img=o.img}u.job=(o.job||'').slice(0,30);u.intro=(o.intro||'').slice(0,200);u.cats=o.cats.slice(0,5);u.kw=o.kw.slice(0,10)});
S.setting=(k,v)=>S.act(()=>{need().set[k]=v});
S.rep=id=>S.act(()=>{const u=need();if(geta(id).uid!==u.id)throw E('내 답변만 대표답변으로 정할 수 있어요.');u.rep=u.rep===id?undefined:id});
S.follow=c=>S.act(()=>{const u=need(),i=u.follow.indexOf(c);if(i>=0){u.follow.splice(i,1);return{on:false}}if(u.follow.length>=R.followMax)throw E('관심분야는 20개까지 정할 수 있어요.');u.follow.push(c);if(!u.first.cat){u.first.cat=1;pay(u,P.firstCat,'첫 관심분야 설정')}return{on:true}});
S.area=x=>S.act(()=>{const u=need(),L=u.area||(u.area=[]),i=L.indexOf(x);i>=0?L.splice(i,1):L.push(x)});
S.fkw=w=>S.act(()=>{const u=need();w=w.trim();const i=u.fkw.indexOf(w);if(i>=0){u.fkw.splice(i,1);return}if(!w)throw E('키워드를 적어 주세요.');if(u.fkw.length>=20)throw E('관심 키워드는 20개까지 정할 수 있어요.');u.fkw.push(w);if(!u.first.kw){u.first.kw=1;pay(u,P.firstKw,'첫 관심키워드 설정')}});
S.read=id=>S.act(()=>{st.n.forEach(n=>{if(n.to===st.cur&&(!id||n.id===id))n.read=true})});
S.unreadOne=id=>S.act(()=>{const n=st.n.find(n=>n.id===id);if(n)n.read=false});
S.delN=id=>S.act(()=>{st.n=st.n.filter(n=>!(n.to===st.cur&&(!id?n.read:n.id===id)))});
S.draft=(k,v,id)=>S.act(()=>{const u=need(),d=st.drafts[u.id]=st.drafts[u.id]||{};if(k==='ask'){if(v)d.ask={...v,at:Date.now()};else delete d.ask}else{d.ans=d.ans||{};if(v)d.ans[id]={...v,at:Date.now()};else delete d.ans[id]}},1);
S.getDraft=(k,id)=>{const d=st.drafts[st.cur]||{};return k==='ask'?d.ask:(d.ans||{})[id]};
S.addRecent=w=>S.act(()=>{w=w.trim();if(!w)return;st.recent=[w,...st.recent.filter(x=>x!==w)].slice(0,10);st.kw[w]=(st.kw[w]||0)+1},1);
S.delRecent=w=>S.act(()=>{st.recent=w?st.recent.filter(x=>x!==w):[]});
/* 엑스퍼트: 결제 없이 신청만 */
S.xs=()=>K.SX;S.x=id=>K.SX.find(x=>x.id===id);
S.xrev=id=>[...(st.rev[id]||[]),...S.x(id).rev.map(r=>({...r,at:st.t0-r.ago*H}))];
S.heart=id=>S.act(()=>{need();return{on:tog(st.heart,0,id)}});S.hearted=id=>(st.heart[st.cur]||[]).includes(id);
S.booking=o=>S.act(()=>{const u=need(),x=S.x(o.x);if(x.uid===u.id)throw E('내 상담은 신청할 수 없어요.');if(!o.when||new Date(o.when)<Date.now())throw E('지금보다 뒤의 시간을 골라 주세요.');if(!(o.msg||'').trim())throw E('상담받고 싶은 내용을 적어 주세요.');const id=nid('b');st.book.unshift({id,x:o.x,uid:u.id,to:x.uid,when:o.when,how:o.how,msg:o.msg.trim().slice(0,500),at:Date.now(),s:'신청'});note(x.uid,'expert',`'${u.nick}'님이 상담을 신청했습니다.`);return id});
S.books=()=>st.book.filter(b=>b.uid===st.cur||b.to===st.cur);
S.bookSet=(id,s)=>S.act(()=>{const u=need(),b=st.book.find(b=>b.id===id);if(!b||(b.uid!==u.id&&b.to!==u.id))throw E('없는 신청입니다.');if(b.s==='취소'||b.s==='완료')throw E('이미 끝난 상담입니다.');b.s=s;note(b.uid===u.id?b.to:b.uid,'expert',`상담이 ${s==='완료'?'완료':s==='취소'?'취소':'확정'}되었습니다.`)});
S.review=(id,star,text)=>S.act(()=>{const u=need(),b=st.book.find(b=>b.id===id);if(!b||b.uid!==u.id||b.s!=='완료'||b.rv)throw E('완료한 상담에 한 번만 후기를 쓸 수 있어요.');if(!text.trim())throw E('후기를 적어 주세요.');b.rv=1;(st.rev[b.x]=st.rev[b.x]||[]).unshift({name:u.nick,text:text.trim().slice(0,300),star,at:Date.now()})});

/* 시간이 지나면 저절로 되는 일: 끌어올리기 안내, 자정 등업, 월요일 보너스 내공, 상담 확정 */
const tick=()=>{const t=Date.now(),d=midnight();let job=[];
 for(const q of Object.values(st.q)){if(q.hall||q.bump||q.closed||S.ans(q.id).length||(q.to&&!q.opened))continue;const g=t-q.at;if(g>R.bump.from&&g<R.bump.to&&((q.bn||0)<1||((q.bn||0)<2&&g>R.bump.from+R.bump.again)))job.push(()=>{q.bn=g>R.bump.from+R.bump.again?2:1;const u=st.users[q.uid];if(u&&u.set.noti)st.n.unshift({id:nid('n'),to:q.uid,type:'bump',text:'아직 답변이 없어요. 질문을 끌어올려 보세요.',q:q.id,at:t})})}
 for(const b of st.book)if(b.s==='신청'&&t-b.at>8000)job.push(()=>{b.s='확정';st.n.unshift({id:nid('n'),to:b.uid,type:'expert',text:`'${S.u(b.to).nick}' 상담이 확정되었습니다.`,x:b.id,at:t})});
 if((st.gday||0)<d)job.push(()=>{st.gday=d;const wd=(new Date().getDay()+6)%7,mon=d-wd*24*H;
  if((st.wk||st.t0)<mon){const A=Object.values(st.a).filter(a=>a.at>=mon-7*24*H&&a.at<mon);for(const u of Object.values(st.users)){const m=A.filter(a=>a.uid===u.id);if(m.length<5&&!u.hard)continue;const days=new Set(m.map(a=>new Date(a.at).toDateString())).size,hard=m.length>=25&&m.filter(a=>a.ad&&a.ad<mon).length>=12;u.hw=hard?(u.hw||0)+1:0;if(!u.sim)u.hard=hard;const n=Math.min(10000,(m.length>=10?100:m.length>=5?50:0)*days+(hard?300*u.hw:0));if(n)pay(u,n,'보너스 내공')}}st.wk=t;
  for(const u of Object.values(st.users)){let g=gradeOf(u);while(u.g<g){u.g++;const x=R.G[u.g];if(x.up)pay(u,x.up,`${x.name} 등급업 축하`);if(u.g===g)st.n.unshift({id:nid('n'),to:u.id,type:'grade',text:`축하합니다! '${x.name}' 등급이 되었습니다.`,at:t})}}});
 if(job.length)S.act(()=>job.forEach(f=>f()),1)};
S.tick=()=>{load();tick()};load();tick();setInterval(S.tick,4000);
})();

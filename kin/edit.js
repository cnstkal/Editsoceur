/* 지식iN 수정창: 아이프레임 안 화면(K)의 자료를 바로 고친다. 화면 자체는 눌러서도 그대로 움직인다 */
(()=>{const M=document.body.dataset.k==='m',fr=document.getElementById('kn'),box=document.getElementById('stage'),$=i=>document.getElementById(i);let W,K,S,qid='',aid='',uid='',lock=0;
/* 모바일 393×808(위 상단바 없이), PC 1180×664(16:9) */
const BW=M?393:1180,BH=M?808:664,fit=()=>{const m=box.parentNode,wide=innerWidth>=1100,k=Math.min((m.clientWidth||BW)/BW,wide?(m.clientHeight||BH)/BH:M?innerHeight*.74/BH:9);box.style.width=BW*k+'px';box.style.height=BH*k+'px';fr.style.width=BW+'px';fr.style.height=BH+'px';fr.style.transform=`scale(${k})`};addEventListener('resize',fit);fit();
const h=(t,a,...c)=>{const e=document.createElement(t);for(const k in a||{}){const v=a[k];if(v==null||v===false)continue;if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else if(k==='value'||k==='checked')e[k]=v;else e.setAttribute(k,v===true?'':v)}e.append(...c.flat(9).filter(x=>x!=null&&x!==false));return e};
/* 고치기: f 가 거짓이 아니면 저장하고 화면을 다시 그림. 수정창은 다시 그리지 않음 */
const act=f=>{lock++;try{S.act(f)}finally{lock--}};
const F=(n,v,f,o)=>h('label',{},n,h('input',Object.assign({type:'text',value:v==null?'':v,oninput:e=>act(()=>f(e.target.value))},o)));
const N=(n,v,f)=>F(n,v,x=>f(Math.min(99999999,+x.replace(/[^0-9]/g,'')||0)),{inputmode:'numeric'});
const T=(n,v,f,rows)=>h('label',{},n,h('textarea',{rows:rows||5,value:v,oninput:e=>act(()=>f(e.target.value))}));
const SE=(n,v,L,f)=>{const s=h('select',{onchange:e=>f(e.target.value)},L.map(([a,b])=>h('option',{value:a},b)));s.value=String(v);return h('label',{},n,s)};
const SW=(n,v,f)=>h('div',{class:'ps-tg'},h('span',{},n),h('label',{class:'sw'},h('input',{type:'checkbox',checked:!!v,'aria-label':n,onchange:e=>act(()=>f(e.target.checked))}),h('i')));
const add=(t,f)=>h('button',{type:'button',class:'addc',onclick:f},t);
/* 시간: 숫자 + 단위 */
const UN=[[6e4,'분 전'],[36e5,'시간 전'],[864e5,'일 전']];
const when=o=>{const d=Math.max(6e4,Date.now()-o.at);let u=d<36e5?6e4:d<864e5?36e5:864e5,n=Math.round(d/u);const set=()=>act(()=>{o=get(o);o.at=Date.now()-n*u-1e3});return[h('label',{},'올린 시간',h('input',{type:'text',inputmode:'numeric',value:n,oninput:e=>{n=Math.max(1,Math.min(9999,+e.target.value.replace(/[^0-9]/g,'')||1));set()}})),SE('시간 단위',u,UN,v=>{u=+v;set()})]};
/* 저장소는 고칠 때마다 새로 읽힐 수 있어 늘 번호로 다시 찾음 */
const get=o=>{const s=S.st();if(o.q===undefined)return s.q[o.id]||s.users[o.id];return s.a[o.id]};
const cmOf=(a,i)=>S.st().a[a].cm[i];
const users=()=>Object.values(S.st().users).map(u=>[u.id,u.nick]);
/* 글: 글자만 고치고 글 속 사진은 그대로 */
const pics=s=>s.match(/<img[^>]*data-i[^>]*>/g)||[],setT=(o,v)=>{o.html=K.p2h(v)+pics(o.html).join('')};
/* 사진: 처음부터 있던 그림(img)과 넣은 사진(글 속 data-i)을 한 줄로 */
let pn=0;const up=(name,src,set)=>{const im=h('img',{alt:''}),no=h('span',{},'없음'),show=s=>{if(s)K.setImg(im,s);no.hidden=!!s};show(src);
 const i=h('input',{type:'file',accept:'image/*',id:'knf'+(++pn),onchange:async()=>{const f=i.files&&i.files[0];if(!f){set('');return}try{set(await K.F.pic(f))}catch(e){alert(e.message||'이 사진은 열 수 없어요.')}}});
 return h('div',{class:'upl'},h('div',{class:'upl-th'},im,no),h('div',{class:'upl-body'},h('span',{class:'upl-label'},name),h('b',{class:'upl-name'},src?'넣은 사진':'선택된 파일 없음'),h('div',{class:'upl-acts'},h('label',{class:'upl-btn'},'변경',i),h('button',{type:'button',class:'upl-del'},'삭제'))))};
const photos=(o,re)=>{const L=[...(o.img||[]).map(s=>[s]),...pics(o.html).map(t=>[t.match(/data-i="(\w+)"/)[1],1])];return[...L,['']].map((x,i)=>up(L.length?'사진 '+(i+1):'사진',x[0],v=>{act(()=>{const t=get(o),A=L.map(y=>y.slice());if(v)A[i]=[v,1];else if(i<A.length)A.splice(i,1);if(o.img)t.img=A.filter(y=>!y[1]).map(y=>y[0]);t.html=t.html.replace(/<img[^>]*>/g,'')+A.filter(y=>y[1]).map(y=>`<img data-i="${y[0]}">`).join('')});re()}))};
const face=(u,re)=>up('프로필 사진',u.img,v=>{act(()=>{S.st().users[u.id].img=v});re()});
/* 화면 */
const PG=M?[['','홈'],['qna','Q&A'],['q','질문 보기'],['answer/w','답변하기'],['best','CHOiCE'],['donate','지식기부'],['people','사람들'],['fame','명예의전당'],['u','프로필'],['my','MY']]:[['','홈'],['qna','Q&A'],['q','질문 보기'],['answer/w','답변하기'],['people','사람들'],['best','베스트'],['u','프로필'],['my','내 지식iN']];
const path=()=>W.location.hash.replace(/^#\/?/,''),now=()=>{const p=path(),a=p.split('/')[0];return a==='answer'?'answer/w':PG.some(x=>x[0]===a)?a:''};
const go=p=>K.go(p==='q'?'q/'+qid:p==='u'?'u/'+uid:p);
const Qs=()=>Object.values(S.st().q).filter(q=>!q.hid).sort((a,b)=>b.at-a.at),short=t=>t.length>14?t.slice(0,14)+'…':t;
const pickQ=re=>SE('질문',qid,Qs().map(q=>[q.id,short(q.title)]),v=>{qid=v;aid='';go('q');re()});
function base(){const s=S.st(),me=s.users[s.cur];$('e0').replaceChildren(SE('화면',now(),PG,v=>{go(v);setTimeout(base,80)}),pickQ(all),SE('로그인한 사람',s.cur,[['','로그인 안 함'],...users()],v=>{act(()=>{S.st().cur=v});base()}),
 ...(me?[h('h3',{},'내 정보'),h('div',{class:'card'},F('별명',me.nick,v=>{S.st().users[me.id].nick=v},{maxlength:12}),face(me,all),N('내공',me.pts,v=>{S.st().users[me.id].pts=v}))]:[]))}
function quest(){const q=S.q(qid);if(!q)return $('e1').replaceChildren(add('+ 질문 추가',addQ));const cat=K.cat(q.c),w=S.u(q.uid);
 $('e1').replaceChildren(pickQ(all),h('h3',{},'질문'),h('div',{class:'card'},F('제목',q.title,v=>{get(q).title=v},{maxlength:100}),T('내용',K.text(q.html),v=>setT(get(q),v)),...photos(q,quest),
  SE('분야',q.c,K.C.map(c=>[c.id,c.name]),v=>{act(()=>{const t=get(q);t.c=v;t.s=K.cat(v).subs[0]});quest()}),SE('세부 분야',q.s,cat.subs.map(x=>[x,x]),v=>act(()=>{get(q).s=v})),F('태그',q.tags.join(', '),v=>{get(q).tags=v.split(/[,#]/).map(x=>x.trim()).filter(Boolean).slice(0,10)})),
  h('h3',{},'질문한 사람'),h('div',{class:'card'},SE('사람',q.uid,users(),v=>{act(()=>{get(q).uid=v});all()}),F('별명',w.nick,v=>{S.st().users[q.uid].nick=v},{maxlength:12}),!M&&face(w,all),SW('별명 비공개',q.anon,v=>{get(q).anon=v})),
  h('h3',{},'숫자'),h('div',{class:'card'},when(q),N('조회수',q.v,v=>{get(q).v=v}),N('내공',q.pts,v=>{get(q).pts=v}),!M&&N('추천',q.up,v=>{get(q).up=v})),
  add('+ 질문 추가',addQ),h('button',{type:'button',class:'xb',onclick:()=>{if(Qs().length<2||!confirm('이 질문과 답변을 삭제할까요?'))return;act(()=>{const s=S.st();Object.values(s.a).forEach(a=>{if(a.q===qid)delete s.a[a.id]});delete s.q[qid]});qid=Qs()[0].id;aid='';go('q');all()}},'✕ 질문 삭제'))}
const nid=p=>{const s=S.st();return p+(++s.seq).toString(36)};
const addQ=()=>{act(()=>{const s=S.st(),id=nid('q'),c=K.C[0];s.q[id]={id,uid:s.cur||users()[0][0],c:c.id,s:c.subs[0],title:'새 질문',html:K.p2h('질문 내용을 적어 주세요.'),at:Date.now()-6e4,v:1,pts:0,tags:[],img:[],files:[],up:0,noti:true,to:''};qid=id});aid='';go('q');all();const i=$('e1').querySelector('.card input');i&&i.select()};
/* 답변: 카드 순서가 곧 화면 순서 */
const As=()=>S.sort(S.ans(qid),'best');
const order=L=>act(()=>L.forEach((a,i)=>{const x=S.st().a[a.id];if(x)x.o=i}));
const GR=()=>K.R.G.map(g=>[g.i,g.name]);
function answers(){const L=As();$('e2').replaceChildren(pickQ(all),...L.map((a,i)=>{const u=S.u(a.uid),mv=d=>()=>{const A=L.slice();if(!A[i+d])return;A.splice(i+d,0,A.splice(i,1)[0]);order(A);answers()};
 return h('div',{class:'card it',onfocusin:()=>see(a.id)},SE('답변한 사람',a.uid,users(),v=>{act(()=>{S.st().a[a.id].uid=v});all()}),F('별명',u.nick,v=>{S.st().users[a.uid].nick=v},{maxlength:12}),SE('등급',u.g||0,GR(),v=>act(()=>{S.st().users[a.uid].g=+v})),face(u,all),T('내용',K.text(a.html),v=>setT(S.st().a[a.id],v)),...photos(a,answers),when(a),N('UP',a.up,v=>{S.st().a[a.id].up=v}),N('DOWN',a.dn,v=>{S.st().a[a.id].dn=v}),SW('채택',a.ad,v=>{S.st().a[a.id].ad=v?Date.now():0}),
 h('div',{class:'ops'},h('button',{type:'button','aria-label':'위로',onclick:mv(-1)},'↑'),h('button',{type:'button','aria-label':'아래로',onclick:mv(1)},'↓'),h('button',{type:'button','data-a':'x',onclick:()=>{act(()=>{delete S.st().a[a.id]});if(aid===a.id)aid='';answers();cms()}},'✕ 삭제')))}),
 add('+ 답변 추가',()=>{const used=new Set([S.q(qid).uid,...L.map(a=>a.uid)]),u=users().find(x=>!used.has(x[0]))||users()[0];let id;act(()=>{id=nid('a');S.st().a[id]={id,q:qid,uid:u[0],html:K.p2h('답변 내용을 적어 주세요.'),at:Date.now()-6e4,up:0,dn:0,ad:0,files:[],ex:[],cm:[]}});order([...L,{id}]);answers();cms();see(id)}))}
/* 고치는 답변이 미리보기에 보이게 */
const see=(id,soft)=>{const e=W.document.getElementById('a-'+id);if(!e)return;const v=M?W.document.getElementById('view'):W.document.scrollingElement,r=e.getBoundingClientRect(),top=M?60:130;if(!soft&&r.top>=top-4&&r.top<BH*.5)return;v.scrollTop+=r.top-top};
function cms(){const L=As();if(!L.length)return $('e3').replaceChildren(pickQ(all),h('p',{},'답변이 없습니다.'));if(!L.some(a=>a.id===aid))aid=(L.find(a=>a.cm.length)||L[0]).id;const a=S.a(aid),open=()=>{K.qv(qid).open[aid]=true};
 const re=()=>{open();cms()};
 $('e3').replaceChildren(pickQ(all),SE('답변',aid,L.map((x,i)=>[x.id,`${i+1}. ${S.u(x.uid).nick}`]),v=>{aid=v;open();K.draw();cms();see(v)}),...a.cm.map((c,i)=>{const mv=d=>()=>{act(()=>{const A=S.st().a[aid].cm;if(A[i+d])A.splice(i+d,0,A.splice(i,1)[0])});re()},u=S.u(c.uid);
  return h('div',{class:'card it',onfocusin:()=>{if(!K.qv(qid).open[aid]){open();K.draw()}}},SE('쓴 사람',c.uid,users(),v=>{act(()=>{cmOf(aid,i).uid=v});all()}),F('별명',u.nick,v=>{S.st().users[c.uid].nick=v},{maxlength:12}),T('내용',c.text,v=>{cmOf(aid,i).text=v},3),cwhen(i),
  h('div',{class:'ops'},h('button',{type:'button','aria-label':'위로',onclick:mv(-1)},'↑'),h('button',{type:'button','aria-label':'아래로',onclick:mv(1)},'↓'),h('button',{type:'button','data-a':'x',onclick:()=>{act(()=>{S.st().a[aid].cm.splice(i,1)});re()}},'✕ 삭제')))}),
 add('+ 댓글 추가',()=>{open();act(()=>{const A=S.st().a[aid].cm;A.push({id:nid('c'),uid:A.length%2?a.uid:S.q(qid).uid,text:'댓글 내용',at:Date.now()-6e4})});cms()}))}
const cwhen=i=>{const c=cmOf(aid,i),d=Math.max(6e4,Date.now()-c.at),id=aid;let u=d<36e5?6e4:d<864e5?36e5:864e5,n=Math.round(d/u);const set=()=>act(()=>{cmOf(id,i).at=Date.now()-n*u-1e3});return[h('label',{},'올린 시간',h('input',{type:'text',inputmode:'numeric',value:n,oninput:e=>{n=Math.max(1,Math.min(9999,+e.target.value.replace(/[^0-9]/g,'')||1));set()}})),SE('시간 단위',u,UN,v=>{u=+v;set()})]};
function people(){if(!S.st().users[uid])uid=users()[0][0];const u=S.u(uid),me=()=>S.st().users[uid];$('e4').replaceChildren(SE('사람',uid,users(),v=>{uid=v;if(now()==='u')go('u');people()}),h('div',{class:'card'},F('별명',u.nick,v=>{me().nick=v},{maxlength:12}),face(u,all),SE('등급',u.g||0,GR(),v=>act(()=>{me().g=+v})),N('내공',u.pts,v=>{me().pts=v}),N('채택 답변',u.ad,v=>{me().ad=v;me().an=Math.max(me().an,v)}),N('전체 답변',u.an,v=>{me().an=Math.max(v,me().ad)}),F('하는 일',u.job,v=>{me().job=v}),T('소개',u.intro,v=>{me().intro=v},3),SW('열심답변자',u.hard,v=>{me().hard=v})),
 add('+ 사람 추가',()=>{act(()=>{const id=nid('m'),f=users()[1],b=S.st().users[f[0]];let n=1;while(users().some(x=>x[1]==='새 사람'+n))n++;S.st().users[id]={...JSON.parse(JSON.stringify(b)),id,nick:'새 사람'+n,img:'',pts:0,ad:0,an:0,qn:0,g:0,job:'',intro:'',kw:[],hard:false,x:0,p:0,log:[],hides:[]};uid=id});all()}))}
/* 고치던 질문을 기억해 새로고침해도 그대로 */
const KQ='kin-edit-q',last=()=>{try{return localStorage.getItem(KQ)||''}catch(e){return''}};
const all=()=>{try{localStorage.setItem(KQ,qid)}catch(e){}base();quest();answers();cms();people()};
const typing=()=>{const e=document.activeElement;return e&&e.closest('.editor')&&/INPUT|TEXTAREA|SELECT/.test(e.tagName)};
/* 화면에서 눌러 바꾼 것도 수정창에 옮김. 치는 중이면 기다림 */
let tm;const later=()=>{if(lock)return;clearTimeout(tm);tm=setTimeout(function go2(){if(typing()){tm=setTimeout(go2,800);return}all()},150)};
const moved=()=>{const[p,a]=path().split('/');if(p==='q'&&a&&a!==qid&&S.q(a)){qid=a;aid='';all();return}if(p==='u'&&a&&S.st().users[a])uid=a;if(!typing()){base();people()}};
const boot=()=>{W=fr.contentWindow;if(!/\/(m|pc)\.html$/.test(W.location.pathname)){if(/index\.html$|\/$/.test(W.location.pathname))location.href='index.html';return}K=W.K;if(!K||!K.S||!K.draw)return;S=K.S;
 const st=S.st(),[p,a]=path().split('/');if(!st.q[qid])qid=p==='q'&&st.q[a]?a:st.q[last()]?last():(Object.values(st.q).find(q=>/^아이폰 배터리/.test(q.title))||Qs()[0]).id;uid=uid||st.cur||'u1';if(!p)go('q');all();S.on(later);W.addEventListener('hashchange',()=>setTimeout(moved,30))};
fr.addEventListener('load',()=>{boot();fit()});if(fr.contentDocument&&fr.contentDocument.readyState==='complete'&&fr.contentWindow.K)boot();
$('reset').onclick=async()=>{if(!confirm('질문·답변·댓글과 수정한 내용을 모두 처음 상태로 되돌릴까요?'))return;lock++;try{await S.reset()}finally{lock--}qid='';aid='';uid='';qid=(Object.values(S.st().q).find(q=>/^아이폰 배터리/.test(q.title))||Qs()[0]).id;uid='u1';go('q');all()};

/* ── 그림으로 찍기: 보이는 화면을 SVG 에 담아 캔버스로 ── */
const b64=async u=>{const b=await(await fetch(u)).blob();return new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)})};
const memo={},data=u=>/^data:/.test(u)?u:memo[u]||(memo[u]=b64(u).catch(()=>{delete memo[u];return''}));let css,font;
/* 글꼴: 화면에 나온 글자가 든 조각만 담음 */
const fonts=async txt=>{if(!font)font=(async()=>{const u='https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard-dynamic-subset.css',s=await(await fetch(u)).text();return[...s.matchAll(/@font-face\s*\{[^}]*\}/g)].map(m=>{const r=(m[0].match(/unicode-range:([^;}]+)/)||[])[1]||'',w=+(m[0].match(/font-weight:\s*(\d+)/)||[])[1],f=(m[0].match(/url\(([^)]+\.woff2)[^)]*\)/)||[])[1];return{w,u:f&&new URL(f.replace(/['"]/g,''),u).href,r:r.split(',').map(x=>{const p=x.trim().replace(/^U\+/i,'').split('-').map(y=>parseInt(y,16));return[p[0],p[1]||p[0]]}),rt:r}}).filter(x=>x.u&&[400,500,700].includes(x.w))})().catch(()=>{font=null;return[]});
 const L=await font,C=[...new Set(txt)].map(c=>c.codePointAt(0)),use=L.filter(f=>C.some(c=>f.r.some(r=>c>=r[0]&&c<=r[1])));return(await Promise.all(use.map(async f=>{const d=await data(f.u);return d?`@font-face{font-family:Pretendard;font-weight:${f.w};src:url(${d}) format("woff2");unicode-range:${f.rt}}`:''}))).join('')};
/* o.full: 맨 위부터 끝까지, o.bar: 떠 있는 막대만 */
const shot=async(w,o={})=>{const d=W.document,root=d.documentElement,sc=M?d.getElementById('view'):d.scrollingElement,y=sc.scrollTop;
 if(!css)css=(await Promise.all(['css/kin.css?v=1',M?'css/m.css?v=1':'css/pc.css?v=1'].map(async u=>(await fetch(u)).text()))).join('\n').replace(/:root/g,'html');
 const H=o.full?(M?BH-sc.clientHeight+sc.scrollHeight:sc.scrollHeight):BH,A=[...d.body.querySelectorAll('*')],c=d.body.cloneNode(true),B=[...c.querySelectorAll('*')];
 /* 붙어 있는 머리(sticky)는 그림에서 안 움직이므로 지금 자리만큼 내려 놓음 */
 if(!o.full)A.forEach((e,i)=>{if(W.getComputedStyle(e).position!=='sticky')return;const t=e.getBoundingClientRect().top;e.style.position='relative';e.style.top='0';const n=e.getBoundingClientRect().top;e.style.position='';e.style.top='';B[i].style.position='relative';B[i].style.top=t-n+'px';B[i].style.zIndex=50});else A.forEach((e,i)=>{if(W.getComputedStyle(e).position==='sticky')B[i].style.position='relative',B[i].style.top='0'});
 A.forEach((e,i)=>{const t=B[i];if(e.tagName==='SELECT')[...t.options].forEach((x,k)=>k===e.selectedIndex?x.setAttribute('selected',''):x.removeAttribute('selected'));else if(e.tagName==='INPUT')t.setAttribute('value',e.value);else if(e.tagName==='TEXTAREA')t.textContent=e.value;if(e.scrollLeft&&t.children.length){[...t.children].forEach(x=>{x.style.position='relative';x.style.left=-e.scrollLeft+'px'})}});
 await Promise.all(A.map(async(e,i)=>{if(e.tagName==='IMG'){const s=e.currentSrc||e.src;B[i].removeAttribute('loading');const v=s&&await data(s);if(v)B[i].setAttribute('src',v);else B[i].removeAttribute('src')}}));
 c.querySelectorAll('script').forEach(x=>x.remove());const v=c.querySelector('#view');
 if(!o.full&&y){const k=h('div',{style:`margin-top:${-y}px;min-height:100%`});if(M){k.append(...v.childNodes);v.append(k);v.style.overflow='hidden'}else{const ap=c.querySelector('#app');ap.style.marginTop=-y+'px'}}
 if(o.full&&M){c.querySelectorAll('#mt,#fab').forEach(x=>x.remove());v.style.overflow='visible'}
 if(o.bar){v.style.visibility='hidden';const m=c.querySelector('#mh');if(m)m.style.visibility='hidden'}
 const html=document.createElement('html');html.setAttribute('xmlns','http://www.w3.org/1999/xhtml');html.setAttribute('lang','ko');html.setAttribute('data-v',M?'m':'pc');html.setAttribute('style',`display:block;width:${BW}px;height:${H}px;--vh:${H}px;overflow:hidden;background:${o.bar?'transparent':'#fff'}`);
 const s=document.createElement('style');s.textContent=css+await fonts(d.body.innerText||'')+`body{display:block;width:${BW}px;height:${H}px;min-width:0!important;overflow:hidden;position:relative;${o.bar?'background:none!important':''}}${o.bar?'#app{background:none!important}':''}*{animation:none!important;transition:none!important;caret-color:transparent!important}`;
 c.className=d.body.className;html.append(s,c);
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${BW}" height="${H}"><foreignObject width="100%" height="100%">${new XMLSerializer().serializeToString(html)}</foreignObject></svg>`,im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);await im.decode();await new Promise(r=>setTimeout(r,300));
 const k=Math.min(w/BW,Math.sqrt(16e6/(BW*H))),cv=h('canvas',{width:Math.round(BW*k),height:Math.round(H*k)}),x=cv.getContext('2d');x.scale(k,k);x.drawImage(im,0,0,BW,H);return cv};
window.KINED={shot,frame:fr};
const busy=async(b,f,msg)=>{b.disabled=true;try{await f()}catch(e){console.error(e);alert(msg)}b.disabled=false};
$('savePng').onclick=e=>busy(e.currentTarget,async()=>{const c=await shot(M?1179:2560),b=await new Promise(r=>c.toBlob(r,'image/png')),u=URL.createObjectURL(b),a=h('a',{href:u,download:M?'kin-m.png':'kin-pc.png'});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000)},'그림으로 저장하지 못했어요. 다시 눌러 주세요.');
/* 영상: 맨 위에서 바닥까지 스크롤. 붙는 줄(모바일 탭, PC 머리)은 위에 남고, 모바일 아래 막대는 내리면 숨음 */
$('saveMp4').onclick=e=>busy(e.currentTarget,async()=>{const d=W.document,sc=M?d.getElementById('view'):d.scrollingElement,y=sc.scrollTop,vw=M?1080:1920,vh=M?1920:1080,VH=vh*BW/vw;sc.scrollTop=0;
 const full=await shot(vw,{full:1}),bar=M?await shot(vw,{bar:1}):null,FH=full.height*BW/full.width,L=[];d.querySelectorAll(M?'#mh:not([hidden]),.btabs':'.top,.gn').forEach(x=>{const r=x.getBoundingClientRect();if(r.height)L.push([r.top,r.height,x.id==='mh'||!M?r.top:0])});sc.scrollTop=y;
 scrollVideo({name:M?'kin-m.mp4':'kin-pc.mp4',w:vw,h:vh,still:!M,dist:Math.max(0,FH-VH),draw:(x,o)=>{const k=vw/BW,q=full.width/BW,cut=(sy,h,dy)=>x.drawImage(full,0,sy*q,full.width,h*q,0,dy*k,vw,h*k);x.fillStyle='#fff';x.fillRect(0,0,vw,vh);cut(o,Math.min(VH,FH-o),0);L.forEach(r=>{if(r[0]-o<r[2])cut(r[0],r[1],r[2])});
  if(bar){const t=Math.min(1,o/70);if(t<1){x.globalAlpha=1-t;const s=bar.width/BW;x.drawImage(bar,0,(BH-160)*s,bar.width,160*s,0,(VH-160+74*t)*k,vw,160*k);x.globalAlpha=1}}}})},'영상을 만들지 못했어요. 다시 눌러 주세요.');
})();

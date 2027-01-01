/* 주소(#/…)에 맞는 화면을 그리고, 자료가 바뀌면 다시 그림 */
(function(){
const{h,ic,b,a}=K,S=K.S,$=i=>document.getElementById(i);let cur,path,late=0,user=S.st().cur;K.visit=0;const pos={};
const logo=()=>h('span.logo',h('img',{src:'../icons/kin.png',alt:'',width:28,height:28}),h('b','지식iN'));
const typing=()=>{const e=document.activeElement;return e&&e!==document.body&&(e.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName))&&$('view').contains(e)};
const sc=()=>K.M?$('view'):document.scrollingElement;
/* 검색칸 */
const search=()=>{const i=h('input',{type:'search',placeholder:'지식iN 검색',autocomplete:'off','aria-label':'지식iN 검색',maxLength:60,enterKeyHint:'search'}),box=h('div.sgb',{hidden:true}),go=w=>{w=w.trim();if(!w)return i.focus();i.value=w;box.hidden=true;i.blur();K.go('s/'+encodeURIComponent(w))},draw=()=>{const L=i.value.trim()?K.suggest(i.value,go):K.words(go);box.replaceChildren(...L.flat().filter(Boolean));box.hidden=false};let n=-1;
 i.addEventListener('focus',()=>{if(!K.M)draw()});i.addEventListener('input',()=>{n=-1;if(K.M){const v=$('view');v.replaceChildren(h('div.ms',i.value.trim()?K.suggest(i.value,go):K.words(go)))}else draw()});i.addEventListener('keydown',e=>{if(e.isComposing)return;if(e.key==='Escape'){box.hidden=true;i.blur()}const L=[...box.querySelectorAll('.sg button,.rw li>button:first-child,.hw button')];if(!box.hidden&&L.length&&(e.key==='ArrowDown'||e.key==='ArrowUp')){e.preventDefault();n=(n+(e.key==='ArrowDown'?1:L.length+(n<0?0:-1)))%L.length;L.forEach((x,k)=>x.classList.toggle('on',k===n));L[n].scrollIntoView({block:'nearest'})}if(e.key==='Enter'&&n>=0&&L[n]){e.preventDefault();L[n].click();n=-1}});
 const f=h('form.sch',{role:'search',onsubmit:e=>{e.preventDefault();if(n<0)go(i.value)}},i,h('button',{type:'submit','aria-label':'검색'},ic('search',20)),!K.M&&box);document.addEventListener('pointerdown',e=>{if(!f.contains(e.target))box.hidden=true});addEventListener('hashchange',()=>{box.hidden=true});K.suggDraw=()=>{if(K.M)K.draw();else if(!box.hidden)draw()};return f};
const sch=search();
/* PC 머리 */
const NAV=[['','홈'],['qna','Q&A'],['answer','답변하기'],['people','사람들'],['best','베스트'],['|'],['my','프로필'],['expert','엑스퍼트'],['ai','AI탭'],['guide','이용 안내']];
const userMenu=e=>{const m=S.me();K.menu(e.currentTarget,[['내 프로필',()=>K.go('u/'+m.id)],['나의 질문',()=>K.go('my/q')],['나의 답변',()=>K.go('my/a')],['다른 계정으로 로그인',()=>K.go('login')],['로그아웃',()=>{S.logout();K.toast('로그아웃했습니다.')}]])};
const nPop=e=>K.menu(e.currentTarget,[...S.mine('n').slice(0,5).map(n=>[h('span.np',{class:n.read?'rd':''},n.text,h('small',K.ago(n.at))),()=>{S.read(n.id);K.go(n.q&&S.q(n.q)?'q/'+n.q+(n.a?'/'+n.a:''):'news')}]),['내소식 전체 보기',()=>K.go('news'),'all']]);
const pcTop=()=>{const m=S.me(),n=S.unread(),on=path.split('/')[0];$('util').replaceChildren(...[m?[h('button.ib',{type:'button','aria-label':`내소식 ${n}개`,onclick:nPop},ic('bell',23),n>0&&h('i',n>99?'99+':n)),h('button.us',{type:'button','aria-haspopup':'menu',onclick:userMenu},K.face(m,28),h('span',m.nick),ic('dn',14))]:a('login','.lgb',null,'로그인'),h('button.ib',{type:'button','aria-label':'전체 메뉴',onclick:e=>K.menu(e.currentTarget,[['전체 분야',()=>K.go('cats')],['엑스퍼트',()=>K.go('expert')],['지식iN 성지',()=>K.go('best/hall')],['아하! 그렇구나',()=>K.go('best/aha')],['모바일 화면 열기',()=>{location.href='m.html'+location.hash}],['앱 목록으로',()=>{location.href='index.html'}]])},ic('menu',23))].flat());
 const act={c:'qna',q:'qna',s:'qna',cats:'qna',theme:'best',u:'people',news:'my',x:'expert',login:'my'}[on]||on;$('nav').replaceChildren(...NAV.map(x=>x[0]==='|'?h('i'):a(x[0],'',{class:act===x[0]?'on':'','aria-current':act===x[0]?'page':null},x[1])),h('span.sp'),a('ask','.qb9',null,ic('pen',18),'질문하기'))};
const pcShell=()=>{$('app').append(h('header.top',h('div.w',h('a.nv',{href:'index.html','aria-label':'앱 목록으로'},'NAVER'),a('','.kl',{'aria-label':'지식iN 홈'},'지식iN'),sch,h('span.tick',ic('bell',15),a('best/hall','',null,'올해도 성지순례 오세요!')),h('span.sp'),a('expert','.xlk',null,K.xlogo()),h('div#util'))),h('nav.gn',{'aria-label':'주 메뉴'},h('div.w',{id:'nav'})),h('main.w',{id:'view'}),h('footer.bt0',h('div.w',K.foot())))};
/* 모바일 머리(흰 머리는 검색·쓰기·MY 같은 안쪽 화면), 파란 머리는 본문 맨 위에 붙어 같이 올라감 */
const mTop=()=>{const on=path.split('/')[0],blue=K.Mb.on(on)!=null,H=$('mh'),v=$('view');H.hidden=blue;document.querySelector('meta[name=theme-color]').content=blue?'#3054b4':'#ffffff';v.querySelectorAll(':scope>.bhead,:scope>.btabs').forEach(e=>e.remove());
 if(blue)v.prepend(...K.Mb.head(on));else if(on==='s')H.replaceChildren(b('.ib',ic('back',24),back,{'aria-label':'뒤로'}),sch);else H.replaceChildren(...[b('.ib',ic('back',24),back,{'aria-label':'뒤로'}),h('b.ttl',cur._title||''),cur._right||a('s','.ib',{'aria-label':'검색'},ic('search',24))]);
 const T=$('mt'),hide=['ask','ans','x'].includes(on);T.hidden=hide;v.classList.toggle('pb',!hide);T.replaceChildren(...K.Mb.bar());const f=$('fab'),F=K.Mb.fab(on,path.split('/')[1]);f.replaceChildren(...F?[F]:[])};
const back=()=>{if(K.visit>1)history.back();else K.go('',1)};
const mShell=()=>$('app').append(h('header#mh'),h('main#view'),h('div#fab'),h('nav#mt',{'aria-label':'아래 막대'}));
/* 그리기 */
let moved=0;K.route=()=>{moved=Date.now();$('app').classList.remove('dwn');if(cur&&path!=null){pos[path]=sc().scrollTop;if(cur._leave)cur._leave()}const np=decodeURI(location.hash.replace(/^#\/?/,'').split('?')[0]),pop=K._pop;K._pop=0;path=np;K.visit++;K.draw(1);requestAnimationFrame(()=>{sc().scrollTop=pop&&pos[np]?pos[np]:0})};
addEventListener('popstate',()=>{K._pop=1});addEventListener('hashchange',()=>K.route());
document.addEventListener('click',e=>{const l=e.target.closest('a[href^="#/"]');if(l){K._pop=0;setTimeout(()=>{K._pop=0});if(l.getAttribute('href')===location.hash)K.route()}},true);
K.draw=nav=>{late=0;const[p,...r]=location.hash.replace(/^#\/?/,'').split('/'),f=K.pages[p]||(()=>h('div.empty',h('b','없는 화면입니다.'),a('','.btn.on',null,'홈으로')));if(!nav&&cur&&cur._keep&&user===S.st().cur){top();return}user=S.st().cur;const v=$('view'),y=sc().scrollTop,sx=[...v.querySelectorAll('.cards')].map(x=>x.scrollLeft),ae=!nav&&document.activeElement&&v.contains(document.activeElement)&&document.activeElement.isContentEditable?document.activeElement:null;cur=f(...r);v.replaceChildren(cur);if(!nav){sc().scrollTop=y;v.querySelectorAll('.cards').forEach((x,i)=>x.scrollLeft=sx[i]||0);ae&&ae.isConnected&&ae.focus({preventScroll:true})}const si=sch.querySelector('input');if(document.activeElement!==si)si.value=p==='s'&&r[0]?decodeURIComponent(r[0]):'';top();document.title=(p==='q'&&S.q(r[0])&&S.see(S.q(r[0]))?S.q(r[0]).title:cur._title||'지식iN')+' : 지식iN 시뮬레이터';if(nav&&K.M&&p==='s'&&!r[0])setTimeout(()=>si.focus(),60)};
const top=()=>K.M?mTop():pcTop();
S.on(ext=>{if(ext&&typing()){late=1;top();return}K.draw()});document.addEventListener('focusout',()=>setTimeout(()=>{if(late&&!typing())K.draw()},60));
K.M?mShell():pcShell();
/* 내리면 아래 막대가 숨고 올리면 나옴 */
if(K.M){let y=0;$('view').addEventListener('scroll',()=>{const t=$('view').scrollTop;if(Date.now()-moved<300){y=t;return}if(Math.abs(t-y)<8)return;$('app').classList.toggle('dwn',t>y&&t>60);y=t},{passive:true})}
/* 키보드가 올라오면 보이는 높이에 맞춤 */
if(K.M&&window.visualViewport){const f=()=>{if(matchMedia('(pointer:coarse)').matches||innerWidth<600)document.documentElement.style.setProperty('--vh',visualViewport.height+'px');window.scrollTo(0,0);document.body.classList.toggle('kb',innerHeight-visualViewport.height>140)};visualViewport.addEventListener('resize',f);f()}
K.route();
})();

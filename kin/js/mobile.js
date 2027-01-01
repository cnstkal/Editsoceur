/* 모바일 화면: 사용자가 준 실제 지식iN 모바일 캡처(2027-01-02) 기준. 파란 머리, 미는 탭, 답변하기, 질문 상세의 머리, 아래 막대 */
(function(){
if(!K.M)return;
const{h,ic,b,a}=K,S=K.S,Mb=K.Mb={};
Mb.T=[['','홈'],['qna','Q&A'],['best','CHOiCE'],['answer','답변하기'],['donate','지식기부'],['people','사람들'],['fame','명예의전당']];
const AC={'':'',qna:'qna',q:'qna',c:'qna',best:'best',theme:'best',answer:'answer',donate:'donate',people:'people',fame:'fame'},dot={best:1,people:1};
Mb.on=p=>AC[p];
Mb.head=p=>{const on=AC[p],m=S.me(),n=S.unread();delete dot[on];
 const tabs=h('nav.btabs',{'aria-label':'주 메뉴'},Mb.T.map(t=>a(t[0],'',{class:on===t[0]?'on':'','aria-current':on===t[0]?'page':null},t[1],dot[t[0]]&&h('i'))));
 requestAnimationFrame(()=>{const o=tabs.querySelector('.on');if(o){const w=tabs.clientWidth,x=o.offsetLeft+o.offsetWidth/2-w/2;tabs.scrollLeft=Math.max(0,x)}});
 return[h('div.bhead',a('','.blogo',{'aria-label':'지식iN 홈'},h('i',{html:'<svg viewBox="0 0 26 26" width="26" height="26"><path fill="#fff" d="M0 0h26v26H0z"/><path fill="#3054b4" d="M6 7h4.800l4.500 6.500V7H20v12h-4.800l-4.500-6.500V19H6z"/></svg>'}),h('b','지식iN')),h('u'),a('expert','.bx',{'aria-label':'엑스퍼트'},'expert'),h('span.sp'),a('ask','.ib',{'aria-label':'질문하기'},ic('edit',27)),a(m?'my':'login','.bme',{'aria-label':m?`MY, 새 소식 ${n}개`:'로그인'},K.face(m,28),n>0&&h('i'))),tabs]};
/* 아래에 떠 있는 막대 */
Mb.bar=()=>{const m=S.me(),nx=window.navigation?navigation.canGoForward:true,n=S.unread();return[
 a('','.ib',{'aria-label':'홈'},ic('nbox',27)),b('.ib',ic('left',27),()=>K.visit>1?history.back():K.go('',1),{'aria-label':'뒤로'}),b('.ib',ic('right',27),()=>history.forward(),{'aria-label':'앞으로',disabled:!nx}),a('s','.ib',{'aria-label':'검색'},ic('search',27)),b('.ib',ic('re',26),()=>location.reload(),{'aria-label':'새로고침'}),
 b('.ib',ic('eq',27),e=>K.menu(e.currentTarget,[[n?`내소식 ${n}`:'내소식',()=>K.need(()=>K.go('news'))],['MY',()=>K.need(()=>K.go('my'))],['전체 분야',()=>K.go('cats')],['AI탭',()=>K.go('ai')],['이용 안내',()=>K.go('guide')],[m?'다른 계정으로 로그인':'로그인',()=>K.go('login')],m&&['로그아웃',()=>{S.logout();K.toast('로그아웃했습니다.')}],['PC 화면 열기',()=>{location.href='pc.html'+location.hash}],['앱 목록으로',()=>{location.href='index.html'}]]),{'aria-label':'메뉴'})]};
/* 오른쪽 아래 둥근 단추 */
Mb.fab=(p,id)=>{if(p==='q'){const q=S.q(id),m=S.me();if(!q||!S.see(q)||q.closed||m&&q.uid===m.id||m&&S.ans(id).some(x=>x.uid===m.id))return null;return b('.fab2',ic('wa',34),()=>K.need(()=>K.go('ans/'+id)),{'aria-label':'답변하기'})}return p==='qna'||p==='c'?a('ask','.fab2',{'aria-label':'질문하기'},ic('wq',34)):null};
/* 답변하기 */
const AREA=['서울','경기','인천','부산','대구','광주','대전','울산','세종','강원','충북','충남','전북','전남','경북','경남','제주'];
const SO=[['few','답변적은순'],['many','답변많은순'],['new','최신순']],TT={f:'관심분야',r:'관심지역',k:'관심키워드',w:'전체'};
const inArea=(q,L)=>{const t=q.title+' '+q.tags.join(' ')+' '+K.text(q.html);return L.some(x=>t.includes(x))};
const areaWin=()=>K.need(()=>{const box=h('div.chs'),w=K.win('관심지역',box,[b('.btn.on','완료',()=>w.close())]),draw=()=>box.replaceChildren(...AREA.map(x=>{const on=(S.me().area||[]).includes(x);return b('',x,()=>{S.area(x);draw()},{class:on?'on':'','aria-pressed':String(on)})}));draw()});
const card=(q,one)=>{const m=S.me(),n=S.ans(q.id).length,me2=m&&(S.st().me2[m.id]||[]).includes(q.id),c=Object.values(S.st().me2).filter(l=>l.includes(q.id)).length,t=K.text(q.html).replace(/\n/g,' ');
 return h('article.aq',a('q/'+q.id,'.aqb',null,h('div',h('b',one&&h('span.one','1:1'),q.title),t&&h('p',t),h('small',K.ago(S.time(q)),h('i'),q.s,q.pts>0&&[h('i'),'내공 '+q.pts])),K.thumb(q)),q.tags.length>0&&h('div.aqt',q.tags.map(x=>a('s/'+encodeURIComponent(x),'',null,'#'+x))),
  h('div.aqf',b('',['답변하기 ',h('em',String(n))],()=>K.need(()=>K.go('ans/'+q.id)),{class:'go5'}),b('',['나도궁금해요 ',h('em',String(c))],()=>K.need(()=>{const r=S.me2(q.id);if(r)K.toast(r.on?'답변이 등록되면 내소식으로 알려드릴게요.':'나도 궁금해요를 해제했습니다.')}),{class:me2?'on':'','aria-pressed':String(!!me2)}),b('.shr',ic('shr',24),()=>K.share(q),{'aria-label':'공유'})))};
K.pages.answer=t=>{const g=K.mem,m=S.me();if(t&&g.av!==K.visit){g.av=K.visit;g.an=t}const k=g.an||(m?'f':'w'),so=g.as||'few',pick=g.ac&&g.ac[k]||'',go=v=>{g.an=v;K.draw();document.getElementById('view').scrollTo(0,0)},set=v=>{g.ac={...g.ac,[k]:v};K.draw()};
 const W=S.qs().filter(q=>(!m||q.uid!==m.id&&!S.ans(q.id).some(x=>x.uid===m.id))&&!q.closed&&!q.hall&&!q.aha&&!S.ans(q.id).some(x=>x.ad));
 const own={f:()=>m.follow.map(c=>[c,K.cat(c).name]),r:()=>(m.area||[]).map(x=>[x,x]),k:()=>m.fkw.map(x=>[x,x]),w:()=>K.C.map(c=>[c.id,c.name])},O=k==='o'||k!=='w'&&!m?[]:own[k](),P=pick&&O.some(x=>x[0]===pick)?[pick]:O.map(x=>x[0]);
 let L=k==='o'?(m?S.mine('one').filter(q=>!q.hid):[]):k==='w'?W.filter(q=>!pick||q.c===pick):k==='f'?W.filter(q=>P.includes(q.c)):W.filter(q=>P.length&&inArea(q,P));
 const n=q=>S.ans(q.id).length;L=[...L].sort((x,y)=>(so==='few'?n(x)-n(y):so==='many'?n(y)-n(x):0)||S.time(y)-S.time(x));
 const nm=k==='o'?'받은 1:1 질문':pick?O.find(x=>x[0]===pick)?.[1]||TT[k]+' 전체':k==='w'?'전체 분야':TT[k]+' 전체';
 const drop=e=>K.menu(e.currentTarget,[...(k==='o'?[]:[[k==='w'?'전체 분야':TT[k]+' 전체',()=>set('')],...O.map(x=>[x[1],()=>set(x[0])])]),m&&['받은 1:1 질문',()=>go('o')]]);
 const conf=()=>k==='r'?areaWin():K.need(()=>K.go('my/follow'));
 const step=10,key='an'+k+so+pick;let shown=Math.max(step,g['n'+key]||0);const list=h('div'),draw=()=>{list.replaceChildren(...L.slice(0,shown).map(q=>card(q,k==='o')));if(shown<L.length)list.append(b('.aqm','더보기',()=>{g['n'+key]=shown+=step;draw()}))};draw();
 const none=k!=='w'&&!m?h('div.aqn',h('p','로그인하면 볼 수 있습니다.'),a('login','.btn.on',null,'로그인')):k!=='w'&&k!=='o'&&!O.length?h('div.aqn',h('p',TT[k]+(k==='k'?'를':k==='r'?'을':'를')+' 정하면 질문을 모아 보여 드려요.'),b('.btn.on','설정하기',conf)):h('div.aqn',h('p',k==='o'?'받은 1:1 질문이 없습니다.':'기다리는 질문이 없습니다.'));
 const e=h('div.aw',h('div.ast',{role:'tablist'},Object.keys(TT).map(x=>b('',TT[x],()=>go(x),{class:x===k?'on':'',role:'tab','aria-selected':String(x===k)}))),h('div.afl',h('div',b('.ad1',[nm,h('i')],drop,{'aria-haspopup':'menu'}),b('.ib',ic('gear',20),conf,{'aria-label':'설정'})),h('div.ao',SO.map(x=>b('',x[1],()=>{g.as=x[0];K.draw()},{class:x[0]===so?'on':'','aria-pressed':String(x[0]===so)})))),L.length?list:none);
 e._title='답변하기';return e};
/* 지식기부: 전문가와 지식파트너가 남긴 답변 */
K.pages.donate=()=>{const k=K.mem.dn||'all',U=Object.values(S.st().users).filter(u=>k==='x'?u.x:k==='p'?u.p:u.x||u.p),L=S.qs().flatMap(q=>S.ans(q.id).filter(x=>U.some(u=>u.id===x.uid)).map(x=>({q,a:x}))).sort((x,y)=>y.a.at-x.a.at);
 const e=h('div.mq',h('div.stk',K.tabs([['all','전체'],['x','전문가'],['p','지식파트너']],k,v=>{K.mem.dn=v;K.draw()})),h('div.scr.dnu',U.map(u=>a('u/'+u.id,'',null,K.face(u,56),h('b',u.nick),h('small',u.job)))),K.list(L,{key:'dn'+k,slim:1,none:'아직 답변이 없습니다.'}));e._title='지식기부';return e};
/* 명예의전당: 채택 순위와 분야별 1위 */
K.pages.fame=()=>{const k=K.mem.fm||'all',row=(u,i)=>h('div.plr',K.userRow(u,i)),e=h('div.mq',h('div.stk',K.tabs([['all','전체 순위'],['c','분야별 1위']],k,v=>{K.mem.fm=v;K.draw()})),k==='all'?h('div.pl',K.topU().slice(0,20).map(row)):h('div.pl',K.C.map(c=>{const u=K.topU(c.id)[0];return u&&h('section.fc',h('h3',c.name),row(u))})));e._title='명예의전당';return e};
/* 질문 상세의 질문 부분 */
Mb.q=(q,o)=>{const u=S.u(q.uid),{id,A,me2n,my2,more}=o;return[h('span.qa','Q&A'),h('h1.qh',q.title),h('div.mt3',q.anon?h('b','비공개'):a('u/'+u.id,'',null,h('b',u.nick)),h('i'),h('span','조회수 '+K.num(q.v)),h('i'),h('span',K.ago(q.at)),q.pts>0&&[h('i'),h('span','내공 '+K.num(q.pts))],q.to&&!q.opened&&[h('i'),h('span','1:1 질문')],q.hid&&[h('i'),h('span','비공개 질문')],q.closed&&[h('i'),h('span','마감')]),
 K.big(K.pics(h('div.bdy',{html:K.clean(q.html)}))),q.img.length?K.big(h('div.ims',q.img.map(s=>h('img',{src:s,alt:'질문 첨부 사진',loading:'lazy'})))):null,K.filesView(q.files),
 h('div.tg4',a('c/'+q.c+'/'+encodeURIComponent(q.s),'',null,'#'+q.s),q.tags.filter(t=>t!==q.s).map(t=>a('s/'+encodeURIComponent(t),'',null,'#'+t))),
 h('div.ac4',b('',[ic('cmf',20),A.length?h('em',A.length):null],()=>document.querySelector('.as2').scrollIntoView({behavior:'smooth'}),{'aria-label':'답변 보기'}),b('',[ic('bellf',20),me2n?h('em',me2n):null],()=>K.need(()=>{const r=S.me2(id);if(r)K.toast(r.on?'답변이 등록되면 내소식으로 알려드릴게요.':'나도 궁금해요를 해제했습니다.')}),{class:my2?'on':'','aria-pressed':String(!!my2),'aria-label':'나도 궁금해요'}),b('',ic('fwd',20),()=>K.share(q),{'aria-label':'공유'}),b('',ic('more',20),more,{'aria-label':'더보기','aria-haspopup':'menu'}))]};
})();

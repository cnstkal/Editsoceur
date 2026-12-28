/* 아이폰 푸시 알림 시뮬레이터(사용자 요청): iPhone 18 Pro(402×874pt), iOS 26.
   상태 S 하나를 저장하고(localStorage), 바뀔 때마다 휴대폰 화면을 다시 그림 */
(function(){
'use strict';
const $=i=>document.getElementById(i),STORE='editsoceur-notify-v1',MIN=60000,HOUR=3600000;
/* 앱: [이름, 아이콘, 분류, 소리] */
const APPS={phone:['전화','icons/phone.png','call','default'],messages:['메시지','icons/messages.png','msg','message'],kakao:['카카오톡','icons/kakao.png','msg','message'],instagram:['Instagram','icons/instagram.png','msg','default'],x:['X','icons/x.jpg','etc','default'],telegram:['Telegram','icons/telegram.png','msg','message'],gmail:['Gmail','icons/gmail.png','mail','mail'],youtube:['YouTube','icons/youtube.png','etc','default'],naver:['네이버','icons/naver.png','etc','default'],baemin:['배달의민족','icons/baemin.png','delivery','default'],coupang:['쿠팡','icons/coupang.png','delivery','default'],toss:['토스','icons/toss.png','etc','chime'],calendar:['캘린더','icons/calendar.png','cal','default'],photos:['사진','icons/photos.png','etc','none'],music:['음악','icons/music.png','etc','none'],safari:['Safari','icons/safari.png','etc','default']};
const KINDS=[['text','일반 텍스트'],['image','이미지'],['message','메시지'],['group','그룹 메시지'],['call','통화'],['progress','다운로드·진행'],['delivery','배송·주문'],['calendar','캘린더']];
const SOUNDS=[['default','기본 알림음'],['message','메시지 알림음'],['mail','메일 알림음'],['chime','차임'],['bell','벨'],['note','음표'],['none','무음']];
const PEOPLE=['홍길동','김철수','박영희','엄마','팀장님','지민'];
const WALLS=[['blue','파랑','radial-gradient(120% 80% at 20% 10%,#8fd3ff,transparent 60%),radial-gradient(90% 70% at 90% 60%,#7b5cff,transparent 65%),linear-gradient(165deg,#1466c3,#0b1f55)'],['sunset','노을','radial-gradient(100% 70% at 80% 15%,#ffd27a,transparent 60%),radial-gradient(90% 80% at 10% 70%,#ff5f8f,transparent 65%),linear-gradient(170deg,#ff8a5c,#4b1d6b)'],['light','밝은 색','radial-gradient(90% 60% at 20% 20%,#ffe3f1,transparent 65%),radial-gradient(100% 70% at 90% 80%,#c9f0ff,transparent 65%),linear-gradient(165deg,#f4efe6,#cfd8ea)'],['night','밤','radial-gradient(80% 50% at 70% 20%,#2e4a7a,transparent 70%),linear-gradient(175deg,#0b0f1c,#020203)']];
const P='../fromm/p/';
const COL=['#0f8a5f','#7a4dd8','#c2527a','#2f7fb8','#b8662f','#4a7a3a','#a03f3f'];

/* ── 상태 ── */
let S;
const uid=()=>Math.random().toString(36).slice(2,9);
function make(app,o){return Object.assign({id:uid(),app,kind:'text',title:APPS[app][0],body:'',ts:Date.now(),read:false,cleared:false},o)}
function sample(){const n=Date.now(),a=(app,m,o)=>make(app,Object.assign({ts:n-m*MIN},o));
 const list=[
  a('kakao',1,{kind:'message',title:'홍길동',body:'지금 어디야?',thread:'홍길동'}),
  a('kakao',3,{kind:'message',title:'김철수',body:'사진 보냈어',img:P+'n2.jpg',thread:'김철수'}),
  a('kakao',6,{kind:'message',title:'박영희',body:'내일 만나자',thread:'박영희'}),
  a('messages',9,{kind:'message',title:'엄마',body:'저녁 먹고 들어오니?',thread:'엄마',urgent:true}),
  a('instagram',14,{kind:'image',title:'jimin_01',body:'님이 회원님의 게시물을 좋아합니다.',img:P+'n3.jpg'}),
  a('baemin',18,{kind:'delivery',title:'배달이 시작됐어요',body:'약 24분 뒤 도착 예정이에요.'}),
  a('calendar',26,{kind:'calendar',title:'주간 회의',body:'오후 3:00 – 4:00\n3층 회의실',urgent:true}),
  a('gmail',44,{title:'Google',body:'보안 알림: 새 기기에서 로그인했습니다.'}),
  a('toss',80,{title:'입금 12,000원',body:'홍길동님이 보냈어요 · 잔액 184,200원'}),
  a('youtube',130,{kind:'image',title:'새 동영상',body:'침착맨: 오늘의 원본 방송',img:P+'n4.jpg'})];
 return list}
function fresh(){const apps={};Object.keys(APPS).forEach(k=>apps[k]={allow:true,lock:true,center:true,banner:true,bstyle:'temp',sound:APPS[k][3],badge:true,preview:'default',ts:true,muteUntil:0});
 const modes={dnd:{name:'방해금지 모드',apps:[],people:['엄마']},personal:{name:'개인 시간',apps:['kakao','messages','phone'],people:['엄마','지민']},work:{name:'업무',apps:['gmail','calendar','telegram'],people:['팀장님']},sleep:{name:'수면',apps:['phone'],people:['엄마']}};
 const list=sample();const chats={};list.filter(x=>x.thread).forEach(x=>chats[x.app+'|'+x.thread]=[{me:false,text:x.body,who:x.title,img:x.img,ts:x.ts}]);
 return{notifs:list,chats,apps,set:{allow:true,preview:'always',style:'stack',ts:true,critical:true,vibrate:true,silent:false,summary:{on:false,apps:['instagram','youtube','naver'],times:['08:00','18:00'],done:''}},focus:{active:'',modes},ui:{dark:false,wall:'blue',photo:'',screen:'lock'}}}
try{S=JSON.parse(localStorage.getItem(STORE))}catch(e){}
if(!S||!S.notifs||!S.apps)S=fresh();
const save=()=>{try{localStorage.setItem(STORE,JSON.stringify(S))}catch(e){}};
/* 화면에만 있는 상태(저장 안 함) */
const V={nc:false,app:null,thread:null,set:[],open:{},sum:false,older:false,count:false,banners:[],sheet:null,torch:false,locked:S.ui.screen==='lock'};

/* ── 규칙 ── */
const cfg=n=>S.apps[n.app];
const focusOn=()=>S.focus.modes[S.focus.active];
/* 지금 배너·소리를 내도 되는지 */
function quiet(n){const a=cfg(n),f=focusOn();
 if(n.critical&&S.set.critical)return false;
 if(a.muteUntil>Date.now())return true;
 if(f){if(n.urgent&&S.set.ts&&a.ts)return false;const who=n.sender||n.thread||n.title;return !(f.apps.includes(n.app)||f.people.includes(who))}
 return false}
const inSummary=n=>S.set.summary.on&&S.set.summary.apps.includes(n.app)&&!(n.urgent&&S.set.ts)&&!n.critical;
const live=()=>S.notifs.filter(n=>!n.cleared&&!n.held);
const listFor=where=>live().filter(n=>cfg(n)[where]).sort((a,b)=>b.ts-a.ts);
const hidden=n=>{const p=cfg(n).preview==='default'?S.set.preview:cfg(n).preview;return p==='never'||(p==='unlocked'&&V.locked)};
function ago(t){const m=Math.floor((Date.now()-t)/MIN);if(m<1)return'지금';if(m<60)return m+'분 전';if(m<1440)return Math.floor(m/60)+'시간 전';return Math.floor(m/1440)+'일 전'}

/* ── 소리·진동 ── */
let ac;
addEventListener('pointerdown',()=>{try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch(e){}},true);
function play(name){if(!ac||name==='none'||S.set.silent)return;
 const tune={default:[[1318,0],[1046,.1],[1568,.2]],message:[[880,0],[1175,.12]],mail:[[523,0],[784,.07],[1046,.14]],chime:[[1046,0],[1318,.15],[1568,.3],[2093,.45]],bell:[[988,0],[988,.22]],note:[[659,0]]}[name]||[];
 tune.forEach(([f,d])=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+d;o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+.35);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.4)})}
function buzz(){if(!S.set.vibrate)return;try{navigator.vibrate&&navigator.vibrate([60,60,60])}catch(e){}const p=$('ph');p.classList.remove('phone-shake');void p.offsetWidth;p.classList.add('phone-shake')}

/* ── 알림 도착 ── */
function arrive(n){const a=cfg(n);if(!S.set.allow||!a.allow)return false;
 if(n.thread){const k=n.app+'|'+n.thread;(S.chats[k]=S.chats[k]||[]).push({me:false,text:n.body,who:n.sender||n.title,img:n.img,ts:n.ts})}
 if(inSummary(n))n.held=true;
 S.notifs.push(n);if(S.notifs.length>200)S.notifs.splice(0,S.notifs.length-200);
 if(!n.held&&!quiet(n)){
  if(V.app===n.app&&V.thread===n.thread&&!V.locked&&n.thread)n.read=n.cleared=true;
  else if(a.banner&&!V.locked&&!V.nc)banner(n);
  play(a.sound);buzz()}
 save();render();return true}
function banner(n){const same=V.banners.findIndex(b=>groupKey(b.n)===groupKey(n));let count=1;if(same>-1){count=V.banners[same].count+1;clearTimeout(V.banners[same].t);V.banners.splice(same,1)}
 const b={n,count};V.banners.unshift(b);V.banners.splice(3).forEach(x=>clearTimeout(x.t));arm(b)}
function arm(b){clearTimeout(b.t);if(cfg(b.n).bstyle==='keep'||b.n.kind==='call')return;b.t=setTimeout(()=>dismiss(b),5000)}
function dismiss(b){if(!V.banners.includes(b))return;const e=scr.querySelector('.banner[data-b="'+b.n.id+'"]');if(e)e.classList.add('out');clearTimeout(b.t);setTimeout(()=>{V.banners=V.banners.filter(x=>x!==b);renderBanners()},280)}

/* ── HTML 조각 ── */
const scr=$('scr');
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const icon=k=>'<img src="'+APPS[k][1]+'" alt="" draggable="false">';
const avatar=(name,size)=>'<span class="avt" style="background:'+COL[[...String(name)].reduce((a,c)=>a+c.codePointAt(0),0)%7]+(size?';width:'+size+'px;height:'+size+'px;border-radius:50%':'')+'">'+esc([...String(name)].slice(-2).join(''))+'</span>';
const groupKey=n=>cfg(n)&&n.app+(n.kind==='group'?'|'+n.thread:'');
function inner(n,o){o=o||{};const h=hidden(n),person=['message','group','call'].includes(n.kind)&&!h;
 const ic=person?'<div class="ic">'+avatar(n.sender||n.title)+'<img class="mini" src="'+APPS[n.app][1]+'" alt=""></div>':'<div class="ic">'+icon(n.app)+'</div>';
 let title=h?APPS[n.app][0]:n.title,body=h?'알림':n.body,sub='';
 if(n.kind==='group'&&!h){title=n.thread;sub='<div class="sub">'+esc(n.sender)+'</div>'}
 let extra='';
 if(n.kind==='progress'&&!h)extra='<div class="prog"><i style="width:'+n.prog+'%"></i></div>';
 if(n.kind==='call'&&n.ringing&&!o.plain)extra='<div class="callbtns"><button class="red" data-act="decline" data-id="'+n.id+'">거절</button><button class="green" data-act="accept" data-id="'+n.id+'">받기</button></div>';
 return ic+'<div class="tx">'+(n.urgent&&S.set.ts&&cfg(n).ts?'<div class="urg">시간 민감</div>':'')+'<div class="hd"><span class="t">'+esc(title)+'</span><span class="tm">'+ago(n.ts)+'</span></div>'+sub+'<div class="b">'+esc(body)+'</div>'+extra+(o.more?'<div class="more">알림 '+o.more+'개 더</div>':'')+'</div>'+(n.img&&!h&&!o.nothumb?'<img class="thumb" src="'+n.img+'" alt="" draggable="false">':'')}
function card(n,o){o=o||{};return '<div class="nwrap" data-w="'+n.id+'"><div class="nacts"><button class="glass" data-act="options" data-id="'+n.id+'">옵션</button><button class="red" data-act="clear" data-id="'+n.id+'">지우기</button></div><div class="n glass" data-n="'+n.id+'"'+(o.group?' data-g="'+o.group+'"':'')+'>'+inner(n,o)+'</div></div>'}
function groups(list){const m=new Map();list.forEach(n=>{const k=groupKey(n);if(!m.has(k))m.set(k,[]);m.get(k).push(n)});return[...m]}
function grouped(list,style){if(style==='list')return list.map(n=>card(n)).join('');
 return groups(list).map(([k,a])=>{if(a.length===1)return card(a[0]);
  if(V.open[k])return '<div class="ghead"><span>'+esc(a[0].kind==='group'?a[0].thread:APPS[a[0].app][0])+'</span><span><button class="pill glass" data-act="fold" data-k="'+k+'">간략히 보기</button><button class="pill glass" data-act="clearGroup" data-k="'+k+'">✕</button></span></div>'+a.map(n=>card(n)).join('');
  return '<div class="stack">'+card(a[0],{group:k,more:a.length-1})+'<div class="peek glass"></div>'+(a.length>2?'<div class="peek glass"></div>':'')+'</div>'}).join('')}
function summaryCard(){const a=S.notifs.filter(n=>n.summary&&!n.cleared);if(!a.length)return'';
 if(V.sum)return '<div class="ghead"><span>예약 요약</span><span><button class="pill glass" data-act="sumFold">간략히 보기</button><button class="pill glass" data-act="sumClear">✕</button></span></div>'+a.map(n=>card(n)).join('');
 const apps=[...new Set(a.map(n=>n.app))];
 return '<div class="sumcard glass" data-act="sumOpen"><div class="tx"><div class="hd"><span class="t">예약 요약</span><span class="tm">'+a.length+'개</span></div><div class="b">'+esc(apps.map(k=>APPS[k][0]).join(', '))+'의 알림이 도착했어요</div><div class="sumicons">'+apps.map(icon).join('')+'</div></div></div>'}
const bars='<span class="sig"><i style="height:4px"></i><i style="height:6px"></i><i style="height:9px"></i><i style="height:12px"></i></span><span style="font-size:13px">5G</span><span class="bat"><i></i></span>';
const clock=()=>{const d=new Date();return (d.getHours()%12||12)+':'+String(d.getMinutes()).padStart(2,'0')};
const today=()=>{const d=new Date();return (d.getMonth()+1)+'월 '+d.getDate()+'일 '+'일월화수목금토'[d.getDay()]+'요일'};

/* ── 화면 ── */
function lockHTML(){const all=listFor('lock'),sum=all.filter(n=>n.summary),list=all.filter(n=>!n.summary),f=focusOn();
 let body='';
 if(S.set.style==='count'&&!V.count)body=all.length?'<button class="countpill glass" data-act="showCount">알림 '+all.length+'개</button>':'';
 else body=(S.set.style==='count'?'<div class="ghead"><span></span><span><button class="pill glass" data-act="hideCount">개수만 보기</button></span></div>':'')+(sum.length?summaryCard():'')+grouped(list,S.set.style==='list'?'list':'stack');
 return '<div class="lockhead"><div class="lockic">'+(V.unlocking?'🔓':'🔒')+(f?' · 🌙 '+esc(f.name):'')+'</div><div class="ldate">'+today()+'</div><div class="ltime">'+clock()+'</div><div class="widgets"><div class="wg">서울<b>18°</b>대체로 맑음</div><div class="wg">배터리<b>72%</b>iPhone</div><div class="wg">다음 일정<b>3:00</b>주간 회의</div></div></div><div class="llist" data-scroll="lock"><div class="lwrap">'+body+'</div></div>'+(V.torch?'<div class="torch"></div>':'')+'<button class="lbtn'+(V.torch?' on':'')+'" style="left:44px" data-act="torch" aria-label="손전등"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M7 2h10v4l-2 3v13H9V9L7 6z"/></svg></button><button class="lbtn" style="right:44px" data-act="camera" aria-label="카메라"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M9 4h6l2 3h4v13H3V7h4zm3 5a4.5 4.5 0 100 9 4.5 4.5 0 000-9z"/></svg></button>'}
const badge=k=>{const c=S.notifs.filter(n=>n.app===k&&!n.read).length;return c&&S.apps[k].allow&&S.apps[k].badge&&S.set.allow?'<span class="badge">'+c+'</span>':''};
const appBtn=(k,label)=>'<button class="app" data-act="open" data-app="'+k+'">'+icon(k)+(label?'<span>'+APPS[k][0]+'</span>':'')+badge(k)+'</button>';
function homeHTML(){const dock=['phone','safari','messages','music'];return '<div class="grid">'+Object.keys(APPS).filter(k=>!dock.includes(k)).map(k=>appBtn(k,1)).join('')+'<button class="app" data-act="settings"><span class="gear">⚙︎</span><span>설정</span></button></div><div class="dock">'+dock.map(k=>appBtn(k)).join('')+'</div>'}
const nav=(t,back,label)=>'<div class="anav">'+(back?'<button data-act="'+back+'">‹ '+(label||'뒤로')+'</button>':'<i></i>')+'<span>'+esc(t)+'</span><i></i></div>';
const pic=u=>'<img src="'+u+'" alt="" style="display:block;width:200px;max-width:100%;border-radius:12px;margin:0 0 4px">';
function appHTML(){const k=V.app,a=APPS[k];
 if(V.thread){const msgs=S.chats[k+'|'+V.thread]||[];return '<div class="appv">'+nav(V.thread,'threads')+'<div class="abody" data-scroll="chat" data-bottom style="display:flex;flex-direction:column;gap:5px">'+msgs.map(m=>(m.me?'':'<div class="who">'+esc(m.who||V.thread)+'</div>')+'<div class="bub'+(m.me?' me':'')+'">'+(m.img?pic(m.img):'')+esc(m.text)+'</div>').join('')+'</div><div class="cbar"><input id="chatIn" placeholder="메시지" data-nokeep><button class="send" data-act="chatSend">↑</button></div></div>'}
 const threads=Object.keys(S.chats).filter(x=>x.indexOf(k+'|')===0).map(x=>x.slice(k.length+1));
 const rows=threads.map(t=>{const m=S.chats[k+'|'+t],l=m[m.length-1];return '<button class="row2" data-act="thread" data-t="'+esc(t)+'">'+avatar(t,40)+'<span class="g">'+esc(t)+'<small>'+esc(l?l.text:'')+'</small></span></button>'}).join('');
 const feed=S.notifs.filter(n=>n.app===k&&!n.thread).sort((x,y)=>y.ts-x.ts).map(n=>'<div class="row2">'+(n.img?'<img src="'+n.img+'" alt="">':icon(k))+'<span class="g">'+esc(n.title)+'<small style="white-space:normal">'+esc(n.body)+'</small></span><span class="v">'+ago(n.ts)+'</span></div>').join('');
 return '<div class="appv">'+nav(a[0],'home','홈')+'<div class="abody" data-scroll="app"><h3>'+a[0]+'</h3>'+(rows?'<div class="sec">'+rows+'</div>':'')+(feed?'<h4>최근 소식</h4><div class="sec">'+feed+'</div>':'')+(rows||feed?'':'<div class="empty">아직 내용이 없어요</div>')+'</div></div>'}

/* ── 설정 ── */
const sw=(path,label,small)=>{const on=get(path);return '<div class="row2"><span class="g">'+label+(small?'<small>'+small+'</small>':'')+'</span><button class="sw2'+(on?' on':'')+'" data-act="toggle" data-p="'+path+'" aria-label="'+label+'" aria-pressed="'+!!on+'"></button></div>'};
const sel=(path,label,opts)=>'<div class="row2"><span class="g">'+label+'</span><select data-p="'+path+'" data-nokeep>'+opts.map(o=>'<option value="'+o[0]+'"'+(String(get(path))===o[0]?' selected':'')+'>'+o[1]+'</option>').join('')+'</select></div>';
const go=(to,label,value,img)=>'<button class="row2" data-act="go" data-to="'+to+'">'+(img||'')+'<span class="g">'+label+'</span><span class="v">'+(value||'')+' ›</span></button>';
function get(p){return p.split('.').reduce((o,k)=>o[k],S)}
function put(p,v){const a=p.split('.'),k=a.pop();a.reduce((o,x)=>o[x],S)[k]=v}
const PREVIEW=[['always','항상'],['unlocked','잠금 해제 시'],['never','안 함']];
function setHTML(){const [page,arg]=(V.set[V.set.length-1]||'root').split(':');let title='알림',body='';
 if(page==='root'){body='<div class="sec">'+sw('set.allow','알림 허용')+sel('set.style','알림 표시 방식',[['count','개수'],['stack','스택'],['list','목록']])+sel('set.preview','미리보기 표시',PREVIEW)+'</div><div class="sec" style="margin-top:14px">'+go('summary','예약 요약',S.set.summary.on?'켬':'끔')+go('focus','집중 모드',focusOn()?esc(focusOn().name):'끔')+sw('set.ts','시간 민감 알림','집중 모드·요약 중에도 바로 알림')+sw('set.critical','긴급 알림','항상 소리와 함께 알림')+'</div><h4>사운드</h4><div class="sec">'+sw('set.silent','무음 모드')+sw('set.vibrate','진동')+'</div><h4>알림 스타일</h4><div class="sec">'+Object.keys(APPS).map(k=>{const a=S.apps[k];return go('app:'+k,APPS[k][0],!a.allow?'끔':a.muteUntil>Date.now()?'일시 중지':'',icon(k))}).join('')+'</div>'}
 else if(page==='app'){const p='apps.'+arg+'.',a=S.apps[arg];title=APPS[arg][0];body='<div class="sec">'+sw(p+'allow','알림 허용')+'</div>'+(a.allow?'<h4>알림</h4><div class="sec">'+sw(p+'lock','잠금화면')+sw(p+'center','알림 센터')+sw(p+'banner','배너')+sel(p+'bstyle','배너 스타일',[['temp','임시'],['keep','지속']])+sel(p+'sound','사운드',SOUNDS)+sw(p+'badge','배지')+sel(p+'preview','미리보기 표시',[['default','기본값']].concat(PREVIEW))+sw(p+'ts','시간 민감 알림')+'</div>':'')+(a.muteUntil>Date.now()?'<div class="sec" style="margin-top:14px"><button class="row2" data-act="unmute" data-app="'+arg+'">알림 끄기 해제</button></div>':'')}
 else if(page==='summary'){const s=S.set.summary;title='예약 요약';body='<div class="sec">'+sw('set.summary.on','예약 요약')+'</div>'+(s.on?'<h4>전달 시간</h4><div class="sec">'+s.times.map((t,i)=>'<div class="row2"><span class="g">요약 '+(i+1)+'</span><input type="time" value="'+t+'" data-p="set.summary.times.'+i+'" data-nokeep>'+(s.times.length>1?'<button data-act="timeDel" data-i="'+i+'">✕</button>':'')+'</div>').join('')+'<button class="row2" data-act="timeAdd" style="color:#0a84ff">시간 추가</button></div><h4>요약에 넣을 앱 · 대기 중 '+S.notifs.filter(n=>n.held&&!n.cleared).length+'개</h4><div class="sec">'+Object.keys(APPS).map(k=>'<div class="row2">'+icon(k)+'<span class="g">'+APPS[k][0]+'</span><button class="sw2'+(s.apps.includes(k)?' on':'')+'" data-act="member" data-p="set.summary.apps" data-v="'+k+'"></button></div>').join('')+'</div>':'')}
 else if(page==='focus'){title='집중 모드';body='<div class="sec">'+Object.keys(S.focus.modes).map(k=>'<div class="row2"><button class="g" data-act="go" data-to="mode:'+k+'" style="text-align:left">'+esc(S.focus.modes[k].name)+' ›</button><button class="sw2'+(S.focus.active===k?' on':'')+'" data-act="focus" data-k="'+k+'" aria-label="'+esc(S.focus.modes[k].name)+'"></button></div>').join('')+'<button class="row2" data-act="modeAdd" style="color:#0a84ff">사용자 지정 집중 모드 추가</button></div>'}
 else if(page==='mode'){const m=S.focus.modes[arg],p='focus.modes.'+arg+'.';title=m.name;const row=(list,v,label,img)=>'<div class="row2">'+img+'<span class="g">'+label+'</span><button class="sw2'+(m[list].includes(v)?' on':'')+'" data-act="member" data-p="'+p+list+'" data-v="'+esc(v)+'"></button></div>';
  body='<div class="sec"><div class="row2"><span class="g">켜기</span><button class="sw2'+(S.focus.active===arg?' on':'')+'" data-act="focus" data-k="'+arg+'"></button></div>'+(arg.indexOf('c')===0&&arg.length>5?'<div class="row2"><span class="g">이름</span><input type="text" value="'+esc(m.name)+'" data-p="'+p+'name" data-nokeep></div>':'')+'</div><h4>허용할 사람</h4><div class="sec">'+PEOPLE.map(x=>row('people',x,x,avatar(x,30))).join('')+'</div><h4>허용할 앱</h4><div class="sec">'+Object.keys(APPS).map(k=>row('apps',k,APPS[k][0],icon(k))).join('')+'</div>'}
 return '<div class="appv">'+nav(title,'setBack',V.set.length>1?'뒤로':'홈')+'<div class="abody" data-scroll="set'+page+(arg||'')+'">'+body+'</div></div>'}

/* ── 알림 센터 ── */
function ncHTML(){const all=listFor('center'),now=Date.now(),sum=all.filter(n=>n.summary),rest=all.filter(n=>!n.summary),isNew=n=>!n.read&&now-n.ts<HOUR,fresh_=rest.filter(isNew),old=rest.filter(n=>!isNew(n)),style=S.set.style==='list'?'list':'stack';
 return '<div class="nchead"><div style="font-size:20px;font-weight:600">'+today()+'</div><b>'+clock()+'</b></div><div class="nclist" data-scroll="nc"><div class="nctitle"><span>알림 센터</span><span><button class="pill glass" data-act="settings">설정</button>'+(all.length?'<button class="pill glass" data-act="clearAll">모두 지우기</button>':'')+'</span></div>'+(all.length?(sum.length?summaryCard():'')+grouped(fresh_,style)+(old.length?'<div class="nctitle"><span style="font-size:17px">이전 알림</span></div>'+grouped(old,style):''):'<div class="empty">알림 없음</div>')+'</div><div class="homeind" data-home></div>'}

/* ── 그리기 ── */
function wall(){return S.ui.photo?'url('+S.ui.photo+')':(WALLS.find(w=>w[0]===S.ui.wall)||WALLS[0])[2]}
function mount(){scr.innerHTML='<div class="wall"></div><div id="base"></div><div class="nc" id="nc"></div><div class="banners" id="banners"></div><div id="sheetBox"></div><div class="sbar"><span id="sbt"></span><span class="r">'+bars+'</span></div><div class="island"></div>'}
function keepScroll(box,html){const pos={};box.querySelectorAll('[data-scroll]').forEach(e=>pos[e.dataset.scroll]=e.scrollTop);box.innerHTML=html;box.querySelectorAll('[data-scroll]').forEach(e=>{const k=e.dataset.scroll;if(e.hasAttribute('data-bottom'))e.scrollTop=e.scrollHeight;else if(k in pos)e.scrollTop=pos[k]})}
let held=false;
function render(){if(held){held='again';return}
 scr.classList.toggle('dark',S.ui.dark);scr.querySelector('.wall').style.background=wall();scr.querySelector('.wall').style.backgroundSize='cover';scr.querySelector('.wall').style.backgroundPosition='center';
 const view=V.locked?'lock':V.set.length?'set':V.app?'app':'home';
 const draft=$('chatIn'),text=draft&&draft.value,focus=draft&&document.activeElement===draft;
 const html=view==='lock'?lockHTML():view==='set'?setHTML():view==='app'?appHTML():homeHTML();
 keepScroll($('base'),html+'<div class="homeind" data-home></div>');
 if(text&&$('chatIn')){$('chatIn').value=text;if(focus)$('chatIn').focus()}
 const light=view==='set'||view==='app';scr.style.color=light&&!S.ui.dark&&!V.nc?'#000':'#fff';
 $('nc').classList.toggle('on',V.nc);if(V.nc)keepScroll($('nc'),ncHTML());
 $('sbt').textContent=V.locked&&!V.nc?'SKT':clock();
 renderBanners()}
function renderBanners(){const box=$('banners');if(V.locked||V.nc||V.sheet){box.innerHTML='';return}
 const old=new Set([...box.children].map(e=>e.dataset.b));
 box.innerHTML=V.banners.map((b,i)=>'<div class="banner'+(i?' back':'')+'" data-b="'+b.n.id+'"'+(old.has(b.n.id)?' style="animation:none"':'')+'>'+card(b.n,{more:b.count>1?b.count-1:0})+'</div>').join('')}

/* ── 동작 ── */
const find=id=>S.notifs.find(n=>n.id===id);
function drop(n){n.cleared=true;n.read=true;V.banners=V.banners.filter(b=>b.n!==n)}
function unlock(then){if(!V.locked){then();return}V.unlocking=true;render();setTimeout(()=>{V.unlocking=false;V.locked=false;S.ui.screen='home';then()},380)}
function openApp(k,thread){unlock(()=>{V.nc=false;V.app=k;V.thread=thread||null;V.set=[];S.notifs.forEach(n=>{if(n.app===k&&!n.held&&(!thread||n.thread===thread||!n.thread)){drop(n)}});save();render()})}
function openNotif(n){closeSheet();openApp(n.app,n.thread)}
function openSettings(app){unlock(()=>{V.nc=false;V.app=null;V.set=app?['root','app:'+app]:['root'];closeSheet();render()})}
function reply(n,text){text=text.trim();if(!text)return false;const k=n.app+'|'+(n.thread||n.title);n.thread=n.thread||n.title;(S.chats[k]=S.chats[k]||[]).push({me:true,text,ts:Date.now()});n.read=true;save();return true}

/* ── 확장·메뉴 ── */
function closeSheet(){V.sheet=null;$('sheetBox').innerHTML=''}
function actions(n){const t=APPS[n.app][2],A=(l,a,dg)=>[l,a,dg];
 if(n.kind==='call')return[A(n.ringing?'받기':'다시 걸기',n.ringing?'accept':'callback'),A('거절',n.ringing?'decline':'clear',1),A('메시지 보내기','msgBack')];
 if(n.kind==='progress')return[A(n.paused?'계속 받기':'일시 정지','pause'),A('취소','clear',1)];
 if(t==='msg')return[A('읽음으로 표시','read'),A('알림 끄기','muteMenu'),A('앱에서 열기','openN')];
 if(t==='mail')return[A('답장','mailReply'),A('보관','archive'),A('삭제','trash',1)];
 if(t==='cal'||n.kind==='calendar')return[A('일정 보기','openN'),A('10분 후 다시 알림','snooze'),A('완료','complete')];
 if(t==='delivery'||n.kind==='delivery')return[A('배송 조회','openN'),A('알림 끄기','muteMenu'),A('지우기','clear',1)];
 return[A('열기','openN'),A('10분 후 다시 알림','snooze'),A('알림 끄기','muteMenu')]}
const menu=(n,list)=>'<div class="menu2 glass">'+list.map(x=>'<button'+(x[2]?' class="dg"':'')+' data-act="'+x[1]+'" data-id="'+n.id+'">'+x[0]+'</button>').join('')+'</div>';
function expand(n,replying){const h=hidden(n)&&V.locked;V.banners.forEach(b=>clearTimeout(b.t));V.banners=[];renderBanners();
 const talk=(n.thread&&!h)||replying,k=n.app+'|'+(n.thread||n.title);
 let big='<div class="n" style="background:none">'+inner(n,{nothumb:true,plain:true})+'</div>';
 if(n.img&&!h)big+='<img class="photo" src="'+n.img+'" alt="">';
 if(talk){const m=(S.chats[k]||[{me:false,text:n.body}]).slice(-8);big+='<div class="conv" id="conv">'+m.map(x=>'<div class="bub'+(x.me?' me':'')+'">'+esc(x.text)+'</div>').join('')+'</div><div class="rbar"><input id="rin" inputmode="none" autocomplete="off" placeholder="답장" data-nokeep><button class="send" data-act="send" data-id="'+n.id+'">↑</button></div>'}
 V.sheet=n.id;
 const react=APPS[n.app][2]==='msg'&&!h?'<div class="reacts glass">'+['❤️','👍','👎','😂','‼️','❓'].map(e=>'<button data-act="react" data-id="'+n.id+'" data-v="'+e+'">'+e+'</button>').join('')+'</div>':'';
 $('sheetBox').innerHTML='<div class="sheet'+(talk?' kb':'')+'" data-sheet>'+(talk?'':react)+'<div class="big glass">'+big+'</div>'+(talk?'<div class="kbd" id="kbd"></div>':menu(n,actions(n)))+(talk?'':'')+'</div>';
 if(talk){comp=[];keyboard(false);const c=$('conv');c.scrollTop=c.scrollHeight;
  const bar=$('sheetBox').querySelector('.rbar');bar.insertAdjacentHTML('beforebegin','<div style="display:flex;gap:7px;justify-content:center;flex-wrap:wrap;padding:0 8px 4px">'+actions(n).map(x=>'<button class="pill glass" data-act="'+x[1]+'" data-id="'+n.id+'">'+x[0]+'</button>').join('')+(react?['❤️','👍','😂'].map(e=>'<button class="pill glass" data-act="react" data-id="'+n.id+'" data-v="'+e+'">'+e+'</button>').join(''):'')+'</div>');
  $('rin').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing)act('send',{id:n.id})});setTimeout(()=>$('rin')&&$('rin').focus({preventScroll:true}),50)}}
function sheetMenu(n,list){V.sheet=n.id;$('sheetBox').innerHTML='<div class="sheet" data-sheet>'+menu(n,list)+'</div>';renderBanners()}
function toast(t){$('sheetBox').innerHTML='<div class="sheet" data-sheet><div class="done glass">'+t+'</div></div>';V.sheet='toast';setTimeout(()=>{if(V.sheet==='toast'){closeSheet();render()}},900)}

/* ── 화면 키보드(두벌식) ── */
const CHO='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ',JUNG='ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ',JONG=' ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ';
const VV={'ㅗㅏ':'ㅘ','ㅗㅐ':'ㅙ','ㅗㅣ':'ㅚ','ㅜㅓ':'ㅝ','ㅜㅔ':'ㅞ','ㅜㅣ':'ㅟ','ㅡㅣ':'ㅢ'},TT={'ㄱㅅ':'ㄳ','ㄴㅈ':'ㄵ','ㄴㅎ':'ㄶ','ㄹㄱ':'ㄺ','ㄹㅁ':'ㄻ','ㄹㅂ':'ㄼ','ㄹㅅ':'ㄽ','ㄹㅌ':'ㄾ','ㄹㅍ':'ㄿ','ㄹㅎ':'ㅀ','ㅂㅅ':'ㅄ'};
function compose(keys){let out='',c='',v='',t=[];const flush=()=>{if(c&&v)out+=String.fromCharCode(44032+CHO.indexOf(c)*588+JUNG.indexOf(v)*28+JONG.indexOf(t.length>1?TT[t.join('')]:t[0]||' '));else out+=c+v;c=v='';t=[]};
 keys.forEach(k=>{if(JUNG.includes(k)){
   if(t.length){const last=t.pop();flush();c=last;v=k}else if(v){if(VV[v+k])v=VV[v+k];else{flush();v=k}}else v=k}
  else if(CHO.includes(k)){if(c&&v){if(!t.length&&JONG.includes(k))t=[k];else if(t.length===1&&TT[t[0]+k])t.push(k);else{flush();c=k}}else{flush();c=k}}
  else{flush();out+=k}});
 flush();return out}
let comp=[],prefix='',shift=false,eng=false;
function keyboard(sh){shift=sh;const rows=eng?['qwertyuiop','asdfghjkl','zxcvbnm']:[shift?'ㅃㅉㄸㄲㅆㅛㅕㅑㅒㅖ':'ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔ','ㅁㄴㅇㄹㅎㅗㅓㅏㅣ','ㅋㅌㅊㅍㅠㅜㅡ'];
 const key=c=>{const x=eng&&shift?c.toUpperCase():c;return '<button data-key="'+x+'">'+x+'</button>'};
 $('kbd').innerHTML='<div class="kr">'+[...rows[0]].map(key).join('')+'</div><div class="kr" style="padding:0 18px">'+[...rows[1]].map(key).join('')+'</div><div class="kr"><button class="fn" data-key="shift">⇧</button>'+[...rows[2]].map(key).join('')+'<button class="fn" data-key="del">⌫</button></div><div class="kr"><button class="fn" data-key="lang">'+(eng?'한글':'ABC')+'</button><button class="sp" data-key=" ">스페이스</button><button class="fn" data-key="enter">보내기</button></div>'}
function typeKey(k){const i=$('rin');if(!i)return;
 if(k==='shift'){keyboard(!shift);return}
 if(k==='lang'){eng=!eng;keyboard(false);return}
 if(k==='enter'){act('send',{id:V.sheet});return}
 if(i.value!==prefix+compose(comp)){prefix=i.value;comp=[]}
 if(k==='del'){if(comp.length)comp.pop();else prefix=[...prefix].slice(0,-1).join('')}else comp.push(k);
 i.value=prefix+compose(comp);if(shift)keyboard(false)}

/* 버튼 동작. d 는 data-* 값 */
function act(name,d){const n=d.id?find(d.id):null;
 const again=()=>{save();render()},done=t=>{again();toast(t)};
 switch(name){
  case'torch':V.torch=!V.torch;render();break;
  case'camera':unlock(()=>{V.app=null;render();toast('카메라')});break;
  case'showCount':V.count=true;render();break;
  case'hideCount':V.count=false;render();break;
  case'fold':delete V.open[d.k];render();break;
  case'clearGroup':listFor('center').filter(x=>groupKey(x)===d.k&&!x.summary).forEach(drop);delete V.open[d.k];again();break;
  case'sumOpen':V.sum=true;render();break;
  case'sumFold':V.sum=false;render();break;
  case'sumClear':S.notifs.filter(x=>x.summary).forEach(drop);V.sum=false;again();break;
  case'clearAll':live().forEach(drop);V.banners=[];again();break;
  case'clear':drop(n);closeSheet();again();break;
  case'options':sheetMenu(n,[['1시간 동안 알림 끄기','mute1'],['오늘 동안 알림 끄기','muteDay'],['설정 보기','appSet'],['이 앱 알림 끄기','appOff',1]]);break;
  case'muteMenu':sheetMenu(n,[['1시간 동안 알림 끄기','mute1'],['오늘 동안 알림 끄기','muteDay'],['이 앱 알림 끄기','appOff',1]]);break;
  case'mute1':cfg(n).muteUntil=Date.now()+HOUR;done('1시간 동안 조용히 전달');break;
  case'muteDay':cfg(n).muteUntil=new Date().setHours(23,59,59,999);done('오늘 동안 조용히 전달');break;
  case'appOff':cfg(n).allow=false;S.notifs.filter(x=>x.app===n.app).forEach(drop);done(APPS[n.app][0]+' 알림 끔');break;
  case'appSet':openSettings(n.app);break;
  case'openN':openNotif(n);break;
  case'read':n.read=true;drop(n);done('읽음으로 표시');break;
  case'archive':drop(n);done('보관함으로 이동');break;
  case'trash':drop(n);S.notifs.splice(S.notifs.indexOf(n),1);done('삭제됨');break;
  case'complete':drop(n);done('완료');break;
  case'snooze':drop(n);S.later.push({at:Date.now()+10*MIN,n:Object.assign({},n,{id:uid(),read:false,cleared:false})});done('10분 후 다시 알림');break;
  case'mailReply':expand(n,true);break;
  case'msgBack':n.thread=n.thread||n.title;n.ringing=false;expand(n,true);break;
  case'react':{const k=n.app+'|'+(n.thread||n.title);(S.chats[k]=S.chats[k]||[]).push({me:true,text:d.v+' “'+n.body+'”에 반응',ts:Date.now()});n.read=true;done(d.v+' 보냄');break}
  case'send':{const i=$('rin');if(!i||!reply(n,i.value))break;const c=$('conv');c.insertAdjacentHTML('beforeend','<div class="bub me">'+esc(i.value.trim())+'</div>');c.scrollTop=c.scrollHeight;i.value='';comp=[];prefix='';
    setTimeout(()=>{if(V.sheet!==n.id)return;drop(n);save();toast('답장을 보냈어요')},900);break}
  case'accept':n.ringing=false;n.body='통화 연결됨';V.banners=[];drop(n);closeSheet();done('통화 연결됨');break;
  case'decline':n.ringing=false;n.body='부재중 '+(n.video?'영상통화':'음성통화');V.banners=V.banners.filter(b=>b.n!==n);closeSheet();again();break;
  case'callback':drop(n);closeSheet();done(n.title+'님에게 거는 중…');break;
  case'pause':n.paused=!n.paused;closeSheet();again();break;
  case'open':openApp(d.app);break;
  case'settings':openSettings();break;
  case'home':V.app=null;V.thread=null;render();break;
  case'threads':V.thread=null;render();break;
  case'thread':openApp(V.app,d.t);break;
  case'chatSend':{const i=$('chatIn'),v=i.value.trim();if(!v)break;(S.chats[V.app+'|'+V.thread]=S.chats[V.app+'|'+V.thread]||[]).push({me:true,text:v,ts:Date.now()});i.value='';again();break}
  case'go':V.set.push(d.to);render();break;
  case'setBack':V.set.pop();render();break;
  case'toggle':put(d.p,!get(d.p));if(d.p==='set.summary.on'&&!S.set.summary.on)deliver(true);again();break;
  case'member':{const a=get(d.p),i=a.indexOf(d.v);i>-1?a.splice(i,1):a.push(d.v);again();break}
  case'focus':S.focus.active=S.focus.active===d.k?'':d.k;V.banners=[];again();break;
  case'modeAdd':{const k='c'+uid();S.focus.modes[k]={name:'사용자 지정',apps:[],people:[]};V.set.push('mode:'+k);again();break}
  case'unmute':S.apps[d.app].muteUntil=0;again();break;
  case'timeAdd':S.set.summary.times.push('12:00');again();break;
  case'timeDel':S.set.summary.times.splice(+d.i,1);again();break;
 }}

/* ── 예약 요약 ── */
function deliver(quietly){const a=S.notifs.filter(n=>n.held&&!n.cleared);if(!a.length)return false;a.forEach(n=>{n.held=false;if(!quietly)n.summary=true});
 if(!quietly&&!focusOn()){play('chime');buzz()}save();render();return true}
function tick(){const d=new Date(),hm=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'),key=d.toDateString()+hm;
 if(S.set.summary.on&&S.set.summary.times.includes(hm)&&S.set.summary.done!==key){S.set.summary.done=key;deliver()}
 S.later=S.later.filter(x=>{if(x.at>Date.now())return true;x.n.ts=Date.now();arrive(x.n);return false});
 const run=S.notifs.filter(n=>n.kind==='progress'&&n.prog<100&&!n.paused&&!n.cleared);
 run.forEach(n=>{n.prog=Math.min(100,n.prog+7);if(n.prog===100){n.body=n.file+' · 다운로드 완료';n.title='다운로드 완료';n.ts=Date.now();if(!n.held&&!quiet(n)&&cfg(n).banner&&!V.locked){banner(n);play(cfg(n).sound)}}});
 if(run.length)save();
 const el=document.activeElement;if(!V.sheet&&!(el&&scr.contains(el)&&/INPUT|SELECT/.test(el.tagName)))render()}
S.later=S.later||[];

/* ── 제스처 ── */
let g=null,swallow=false;
const scale=()=>scr.getBoundingClientRect().width/402;
scr.addEventListener('pointerdown',e=>{
 if(e.target.closest('input,select'))return;
 if(e.button===2)return;
 const r=scr.getBoundingClientRect(),k=scale(),y=(e.clientY-r.top)/k,c=e.target.closest('.n[data-n]'),b=e.target.closest('.banner');
 g={x:e.clientX,y:e.clientY,y0:y,dx:0,dy:0,card:c&&!c.closest('.sheet')?c:null,banner:b,home:!!e.target.closest('[data-home]'),top:y<56&&!V.sheet,scroll:e.target.closest('[data-scroll],.conv'),moved:false,mouse:e.pointerType==='mouse',btn:!!e.target.closest('button')};
 g.st=g.scroll?g.scroll.scrollTop:0;swallow=false;held=true;
 if(g.card&&!g.btn)g.long=setTimeout(()=>{const n=find(g.card.dataset.n);if(n&&!g.moved){swallow=true;buzz();release();expand(n)}},480)});
addEventListener('pointermove',e=>{if(!g)return;const k=scale();g.dx=(e.clientX-g.x)/k;g.dy=(e.clientY-g.y)/k;
 if(!g.moved&&Math.hypot(g.dx,g.dy)>9){g.moved=true;clearTimeout(g.long);g.axis=Math.abs(g.dx)>Math.abs(g.dy)?'x':'y'}
 if(!g.moved)return;
 if(g.card&&g.axis==='x'&&!g.banner){g.card.classList.add('drag');const open=g.card.parentNode.classList.contains('open')?-162:0,x=Math.min(120,Math.max(-330,open+g.dx));g.card.style.transform='translateX('+x+'px)';g.card.parentNode.classList.toggle('open',x<-40)}
 else if(g.banner&&g.axis==='y'){g.banner.style.transition='none';g.banner.style.transform='translateY('+(g.dy<0?g.dy:g.dy*.25)+'px)'}
 else if(g.axis==='y'&&g.scroll&&g.mouse&&!g.top&&!g.home)g.scroll.scrollTop=g.st-g.dy});
function release(){const again=held==='again';held=false;g=null;if(again)render()}
function end(cancel){if(!g)return;const s=g;clearTimeout(s.long);
 if(cancel){if(s.card){s.card.classList.remove('drag');s.card.style.transform='';s.card.parentNode.classList.remove('open')}release();return}
 if(s.moved)swallow=true;
 let after=null;
 if(s.banner){const b=V.banners.find(x=>x.n.id===s.banner.dataset.b);s.banner.style.transition='';s.banner.style.transform='';
  if(b&&s.moved){if(s.dy<-18)after=()=>dismiss(b);else if(s.dy>28)after=()=>expand(b.n)}}
 else if(s.top&&s.dy>60&&!V.locked)after=()=>{V.nc=true;V.banners=[];render()};
 else if(s.home&&s.dy<-35)after=()=>{if(V.nc){V.nc=false}else if(V.locked){unlock(()=>render());return}else{V.app=null;V.thread=null;V.set=[]}render()};
 else if(s.card&&s.moved&&s.axis==='x'){const n=find(s.card.dataset.n),w=s.card.parentNode,was=w.classList.contains('open'),x=(new DOMMatrix(getComputedStyle(s.card).transform)).m41;s.card.classList.remove('drag');
  if(s.dx<-250){after=()=>act('clear',{id:n.id})}else if(s.dx>80&&!was){s.card.style.transform='';after=()=>openNotif(n)}else if(x<-70){s.card.style.transform='translateX(-162px)';w.classList.add('open');held=false;g=null;return}else{s.card.style.transform='';w.classList.remove('open')}}
 release();if(after)after()}
addEventListener('pointerup',()=>end(false));addEventListener('pointercancel',()=>end(true));
scr.addEventListener('contextmenu',e=>{const c=e.target.closest('.n[data-n]');if(!c||c.closest('.sheet'))return;e.preventDefault();const n=find(c.dataset.n);if(n){if(g){clearTimeout(g.long);release()}expand(n)}});
scr.addEventListener('mousedown',e=>{if(e.target.closest('[data-key],.send'))e.preventDefault()});
scr.addEventListener('click',e=>{
 if(swallow){swallow=false;e.preventDefault();return}
 const key=e.target.closest('[data-key]');if(key){typeKey(key.dataset.key);return}
 const a=e.target.closest('[data-act]');if(a){act(a.dataset.act,a.dataset);return}
 if(e.target.matches('[data-sheet]')){closeSheet();render();return}
 if(e.target.closest('[data-home]')){return}
 const c=e.target.closest('.n[data-n]');if(!c||c.closest('.sheet'))return;
 const w=c.parentNode;if(w.classList.contains('open')){w.classList.remove('open');c.style.transform='';return}
 if(c.dataset.g){V.open[c.dataset.g]=true;render();return}
 const n=find(c.dataset.n);if(n)openNotif(n)});
scr.addEventListener('change',e=>{const t=e.target.closest('[data-p]');if(t){put(t.dataset.p,t.value);save();render()}});
scr.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='chatIn'&&!e.isComposing)act('chatSend',{})});

/* ── 편집칸 ── */
const opts=(el,list)=>list.forEach(o=>el.add(new Option(o[1],o[0])));
opts($('mApp'),Object.keys(APPS).map(k=>[k,APPS[k][0]]));opts($('mKind'),KINDS);opts($('sWall'),WALLS.map(w=>[w[0],w[1]]));
/* 앱마다 어울리는 알림 문구 [종류, 제목, 내용] */
const T={phone:[['call','엄마','음성통화'],['text','부재중 전화','김철수']],messages:[['message','엄마','올 때 우유 하나만 사 와'],['text','[Web발신]','인증번호 [493021]를 입력해 주세요.']],kakao:[['message','홍길동','지금 어디야?'],['group','주말 모임','다들 몇 시에 올 거야?'],['call','지민','영상통화']],instagram:[['message','jimin_01','님이 릴스를 보냈어요'],['image','soo.park','님이 게시물을 올렸습니다.']],x:[['text','marspark','회원님의 게시물을 재게시했습니다'],['image','트렌드','지금 화제인 이야기를 확인해 보세요']],telegram:[['message','팀장님','내일 자료 확인 부탁해요'],['group','개발팀','배포 끝났습니다 🎉'],['progress','파일 받는 중','회의자료.pdf']],gmail:[['text','GitHub','[editsource] 새 댓글이 달렸습니다'],['text','네이버페이','결제 내역 안내']],youtube:[['image','새 동영상','구독 채널에 새 영상이 올라왔어요'],['text','댓글','회원님의 댓글에 답글이 달렸어요']],naver:[['text','네이버 뉴스','[속보] 오늘의 주요 뉴스'],['delivery','네이버페이 배송','상품이 발송됐어요']],baemin:[['delivery','주문을 접수했어요','약 35분 뒤 도착 예정'],['delivery','배달 완료','맛있게 드세요!']],coupang:[['delivery','배송 시작','주문하신 상품이 출발했어요'],['delivery','배송 완료','문 앞에 두었습니다']],toss:[['text','출금 4,500원','스타벅스 · 잔액 179,700원'],['text','만보기','오늘 포인트를 받아 가세요']],calendar:[['calendar','점심 약속','오후 12:30\n강남역 11번 출구'],['calendar','치과 예약','내일 오전 10:00\n서울치과']],photos:[['image','새로운 추억','작년 오늘의 사진을 확인해 보세요'],['image','공유 앨범','지민님이 사진 3장을 추가했어요']],music:[['image','새 앨범','즐겨 듣는 아티스트의 새 음악'],['progress','보관함 다운로드','밤편지.m4a']],safari:[['progress','다운로드 중','보고서.zip'],['text','웹 알림','관심 상품 가격이 내려갔어요']]};
let turn={},mImg='';
function preset(){const k=$('mApp').value,list=T[k],p=list[(turn[k]||0)%list.length];$('mKind').value=p[0];$('mTitle').value=p[1];$('mBody').value=p[2]}
$('mApp').onchange=preset;preset();
function build(app,kind,title,body,img){const n=make(app,{kind,title:title||APPS[app][0],body});
 if(img)n.img=img;
 if(kind==='message')n.thread=n.title;
 if(kind==='group'){n.thread=n.title;n.sender=PEOPLE[Math.random()*3|0]}
 if(kind==='call'){n.ringing=true;n.video=/영상|페이스/.test(body)}
 if(kind==='progress'){n.prog=0;n.file=body;n.body=body}
 if(kind==='image'&&!n.img)n.img=P+['n1','n2','n3','n4','n6','n7'][Math.random()*6|0]+'.jpg';
 if(kind==='calendar')n.urgent=true;
 return n}
const fromForm=()=>build($('mApp').value,$('mKind').value,$('mTitle').value.trim(),$('mBody').value,mImg);
const blocked=ok=>{if(!ok)alert('이 앱(또는 전체)의 알림이 꺼져 있어요. 설정에서 켜 주세요.')};
$('mSend').onclick=()=>blocked(arrive(fromForm()));
$('mBurst').onclick=()=>[0,1,2].forEach(i=>setTimeout(()=>{const n=fromForm();if(n.thread&&i)n.body=$('mBody').value+' ('+(i+1)+')';blocked(arrive(n)||i)},i*900));
$('mLater').onclick=()=>{const n=fromForm(),b=$('mLater');b.disabled=true;setTimeout(()=>{b.disabled=false;n.ts=Date.now();blocked(arrive(n))},5000)};
function readImage(input,max,done){const f=input.files&&input.files[0];if(!f){done('');return}const u=URL.createObjectURL(f),im=new Image();im.onload=()=>{const m=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*m);c.height=Math.round(im.height*m);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);done(c.toDataURL('image/jpeg',.82))};im.src=u}
$('iImg').addEventListener('change',function(){readImage(this,600,u=>mImg=u)});
$('iWall').addEventListener('change',function(){readImage(this,1400,u=>{S.ui.photo=u;save();render()})});
$('sWall').value=S.ui.wall;$('sWall').onchange=function(){S.ui.wall=this.value;S.ui.photo='';save();render()};
$('sDark').checked=S.ui.dark;$('sDark').onchange=function(){S.ui.dark=this.checked;save();render()};
const reset=()=>{closeSheet();V.nc=false;V.banners=[]};
$('sLock').onclick=()=>{reset();V.locked=true;V.app=null;V.set=[];V.count=false;S.ui.screen='lock';save();render()};
$('sHome').onclick=()=>{reset();V.locked=false;V.app=null;V.thread=null;V.set=[];S.ui.screen='home';save();render()};
$('sNc').onclick=()=>{reset();if(V.locked){V.locked=false;S.ui.screen='home'}V.nc=true;save();render()};
$('sSet').onclick=()=>{reset();openSettings()};
$('dRandom').onclick=()=>{const keys=Object.keys(APPS),k=keys[Math.random()*keys.length|0],p=T[k][Math.random()*T[k].length|0];blocked(arrive(build(k,p[0],p[1],p[2])))};
$('dSum').onclick=()=>{if(!deliver())alert('요약에 대기 중인 알림이 없어요. 설정 > 알림 > 예약 요약을 켜고 알림을 보내 보세요.')};
$('dReset').onclick=()=>{try{localStorage.removeItem(STORE)}catch(e){}S=fresh();S.later=[];reset();V.app=null;V.thread=null;V.set=[];V.open={};V.locked=true;$('sDark').checked=false;$('sWall').value='blue';save();render()};
/* 알림 카드만 PNG(투명 배경) */
$('mPng').onclick=()=>{const n=fromForm(),W=374,c=document.createElement('canvas'),x=c.getContext('2d'),font=(w,s)=>w+' '+s+'px -apple-system,BlinkMacSystemFont,Pretendard,sans-serif';
 const ic=new Image();ic.onload=()=>{x.font=font(400,15);const lines=[];String(n.body).split('\n').forEach(p=>{let l='';for(const ch of p){if(x.measureText(l+ch).width>W-76){lines.push(l);l=''}l+=ch}lines.push(l)});
  const H=Math.max(66,46+lines.length*20);c.width=W*4;c.height=H*4;x.scale(4,4);const rr=(a,b,w,h,r)=>{x.beginPath();x.roundRect(a,b,w,h,r)};
  rr(0,0,W,H,24);x.fillStyle=S.ui.dark?'rgba(44,44,48,.94)':'rgba(245,245,247,.94)';x.fill();
  x.save();rr(14,(H-38)/2,38,38,9);x.clip();x.drawImage(ic,14,(H-38)/2,38,38);x.restore();
  x.fillStyle=S.ui.dark?'#fff':'#000';x.textBaseline='middle';x.font=font(600,15);x.fillText(n.title,62,23,W-120);lines.forEach((l,i)=>x.fillText(l,62,43+i*20),x.font=font(400,15));
  x.font=font(400,13);x.globalAlpha=.55;x.textAlign='right';x.fillText('지금',W-14,23);
  c.toBlob(f=>{if(!f){alert('PNG 저장에 실패했습니다.');return}const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download='notification.png';document.body.appendChild(a);a.click();a.remove()},'image/png')};
 ic.src=APPS[n.app][1]};
/* 탭 */
(function(){const ed=document.querySelector('.ps-side .editor'),p=[...ed.querySelectorAll('.ps-pn')],bar=document.createElement('div');bar.className='ps-seg';
 p.forEach((x,i)=>{const b=document.createElement('button');b.type='button';b.textContent=x.dataset.t;if(!i)b.className='on';b.onclick=()=>{p.forEach((y,j)=>y.hidden=j!==i);[...bar.children].forEach((c,j)=>c.classList.toggle('on',j===i))};bar.appendChild(b)});
 ed.parentNode.insertBefore(bar,ed)})();
/* 휴대폰을 칸 폭에 맞춰 줄임 */
function fit(){const w=$('phwrap'),k=Math.min(1,(w.clientWidth-28)/402);$('ph').style.transform='translateX(-50%) scale('+k+')';w.style.height=(874+26)*k+'px'}
addEventListener('resize',fit);
mount();fit();render();setInterval(tick,3000);
})();

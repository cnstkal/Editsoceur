/* 버디버디 친구 목록 화면의 '기본'·'친구' 탭(사용자 요청). shell.js 가 문구를 만든 뒤 부른다. 값은 S.buddy 에 저장 */
window.SCRP=(function(){
var FACE=[['on','온라인'],['away','자리비움'],['busy','다른용무중'],['call','통화중'],['study','공부중'],['eat','식사중'],['lack','애정결핍'],['boy','남친구함'],['girl','여친구함']],
ACT=[['talk','대화하기'],['note','쪽지 보내기'],['info','친구 정보 보기'],['lock','친구 차단'],['trash','친구 삭제']];
function init(S){if(!S.talk)S.talk=BD.talkDef();if(!S.note)S.note=BD.noteDef();
  if(!S.toast)S.toast={name:'솜사탕ㅎㅎ'};if(!S.ask)S.ask={name:'솜사탕ㅎㅎ',pick:'0'};
  if(!S.room)S.room={kind:'음악방',title:'♬ 신청곡 받아요 ♬',ic:'talkpc',seq:8,people:[{id:1,n:'Oi달빛소년iO'},{id:2,n:'딸기우유♥'},{id:3,n:'바람의파이터'}],
    msgs:[['sys','★zl존성화★ 님이 들어왔습니다.'],[2,'하이하이~~ (안녕)'],[1,'신청곡 받아요 ♬'],['sys','바람의파이터 님이 들어왔습니다.'],[3,'ㅎㅇㅎㅇ 여기 뭐하는방?'],['me','노래듣는방이요 ㅋㅋ (최고)'],[2,'방장님 발라드 틀어주세요~~']].map(function(q,i){return{id:i+1,w:q[0],x:q[1],img:false}})};
  if(!S.info)S.info={id:'솜사탕ㅎㅎ',nick:'이쁜말만 하기',sex:'여자',age:'15 세',area:'서울',about:'안녕하세요~ 친하게 지내요 ^^ (안녕)'};
  if(!S.hp)S.hp={today:'6',total:'575',pt:'홈피 오픈!',pd:'12-22',gn:'★은하별★',gx:'왔다가욤~~ 내 홈피도 놀러와 (방긋)',gd:'12-24'};if(S.buddy)return;var d=BD.defaults(),old=function(v){return S.edit[v]!=null?S.edit[v]:v};
  d.groups=d.groups.map(old);d.friends.forEach(function(f){f.n=old(f.n);f.m=old(f.m)});S.buddy=d}
function el(t,c,s){var e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e}
function input(name,v,fn,num){var l=el('label','',name),i=el('input');i.value=v==null?'':v;i.setAttribute('data-nokeep','');if(num)i.inputMode='numeric';i.oninput=function(){if(num)i.value=i.value.replace(/\D/g,'').slice(0,4);fn(i.value)};l.append(i);return l}
function select(name,list,v,fn){var l=el('label','',name),s=el('select');s.setAttribute('data-nokeep','');list.forEach(function(p){var o=el('option','',p[1]);o.value=p[0];s.append(o)});s.value=String(v);s.onchange=function(){fn(s.value)};l.append(s);return l}
function check(name,v,fn){var l=el('label','xk'),i=el('input');i.type='checkbox';i.checked=!!v;i.setAttribute('data-nokeep','');i.onchange=function(){fn(i.checked)};l.append(i,' '+name);return l}
/* 제목 + 회색 네모. off 가 있으면 제목 오른쪽에 빼기 */
function card(box,title,list,off){var h=el('h4','',title),w=el('div','bd-box bd-card');if(off){var x=el('button','bd-off','✕ 빼기');x.type='button';x.onclick=off;h.append(x)}list.forEach(function(q){if(q)w.append(q)});box.append(h,w)}
/* 알림 풍선·친구 요청 */
function small(api,box,id){var hint=box.querySelector('.sc-hint');if(hint)hint.remove();
  var toast=id==='bd-toast',D=toast?api.S.toast:api.S.ask,redraw=function(){api.keep();api.later()},name=input(toast?'이름':'상대 이름',D.name,function(v){D.name=v;redraw()});
  if(toast)card(box,'알림 풍선',[name,api.file('bd-tk-toast','프로필 사진')]);
  else card(box,'친구 요청',[name,select('고를 단추 (영상)',[['0','수락'],['1','거절'],['2','차단']],D.pick,function(v){D.pick=v;redraw()})])}
/* 버디챗 방: 기본=방·참여자, 채팅=글 */
var ICONS=[['talkpc','컴퓨터'],['music','음악'],['game','게임'],['gpad','게임기'],['mapan','마판'],['mrb','미스터버디'],['hompy','홈피'],['bubble','말풍선'],['letter','편지'],['memo','메모'],['event','이벤트'],['buddy','버디']];
function chatroom(api,box,chat){var D=api.S.room,redraw=function(){api.keep();api.later()},again=function(){api.keep();api.fields();api.later()},set=function(o,k){return function(v){o[k]=v;redraw()}};
  var hint=box.querySelector('.sc-hint');if(hint)hint.remove();
  card(box,'방',[input('챗방 이름',D.kind,set(D,'kind')),input('제목',D.title,set(D,'title')),select('이름 앞 그림',ICONS,D.ic,set(D,'ic'))]);
  var me=api.S.edit['★zl존성화★'],rows=[input('내 이름',me!=null?me:'★zl존성화★',function(v){api.S.edit['★zl존성화★']=v;redraw()})];
  D.people.forEach(function(p,i){var r=el('div','bd-row'),x=el('button','bd-off','✕');x.type='button';x.onclick=function(){D.people.splice(i,1);D.msgs.forEach(function(m){if(m.w===p.id)m.w='me'});again()};r.append(input('참여자 '+(i+1),p.n,set(p,'n')),x);rows.push(r)});
  card(box,'참여자',rows);
  if(D.people.length<12){var ap=el('button','addc','+ 참여자 추가');ap.type='button';ap.onclick=function(){D.people.push({id:++D.seq,n:'새 친구'});again()};box.append(ap)}
  var who=[['me','나']].concat(D.people.map(function(p){return[String(p.id),p.n||'(이름 없음)']}),[['sys','안내 글']]);
  D.msgs.forEach(function(m,i){var c=el('div','xc'),l=el('label','','내용'),ta=el('textarea');ta.rows=2;ta.value=m.x;ta.setAttribute('data-nokeep','');ta.oninput=function(){m.x=ta.value;redraw()};l.append(ta);
    c.append(select('보낸 사람',who,m.w,function(v){m.w=v==='me'||v==='sys'?v:+v;again()}),l);
    if(m.w!=='sys')c.append(api.file('bd-tk-r'+m.id,'사진 첨부',function(has){m.img=has;redraw()}));
    if(m.w==='me')c.append(check('직접 치기 (영상)',m.type,set(m,'type')));
    var x=el('button','xb','✕ 삭제');x.type='button';x.onclick=function(){api.drop('bd-tk-r'+m.id);D.msgs.splice(i,1);again()};c.append(x);chat.append(c)});
  var add=el('button','addc','+ 글 추가');add.type='button';add.onclick=function(){D.msgs.push({id:++D.seq,w:'me',x:'',img:false});again()};chat.append(add)}
/* 친구 정보·버디홈피: 고칠 수 있는 칸만, 묶음마다 한 네모 */
function page(api,box,id){var hint=box.querySelector('.sc-hint');if(hint)hint.remove();
  function redraw(){api.keep();api.later()}
  function f(o,k,name,num){return input(name,o[k],function(v){o[k]=v;redraw()},num)}
  function area(o,k,name){var l=el('label','',name),t=el('textarea');t.rows=2;t.value=o[k];t.setAttribute('data-nokeep','');t.oninput=function(){o[k]=t.value;redraw()};l.append(t);return l}
  if(id==='bd-friend-info'){var D=api.S.info;card(box,'친구 정보',[f(D,'id','아이디'),f(D,'nick','닉네임'),f(D,'sex','성별'),f(D,'age','나이'),f(D,'area','지역'),area(D,'about','자기소개'),api.file('bd-tk-info','친구 사진')]);return}
  var H=api.S.hp,E=api.S.edit,me=function(key,name){return input(name,E[key]!=null?E[key]:key,function(v){E[key]=v;redraw()})};
  card(box,'방문자',[f(H,'today','투데이'),f(H,'total','토탈')]);
  card(box,'내 정보',[me('★zl존성화★','이름'),me('바쁨 연락 ㄴ','소개글'),api.file('bd-av-me','프로필 사진')]);
  card(box,'최근 게시글',[f(H,'pt','제목'),f(H,'pd','날짜')]);
  card(box,'사진',[1,2,3].map(function(n){return api.file('bd-hp'+(n-1),'사진 '+n)}));
  card(box,'방명록',[f(H,'gn','남긴 사람'),area(H,'gx','내용'),f(H,'gd','날짜')])}
function note(api,box){var D=api.S.note,out=D.mode==='out',redraw=function(){api.keep();api.later()},again=function(){api.keep();api.fields();api.later()},set=function(o,k){return function(v){o[k]=v;redraw()}};
  var hint=box.querySelector('.sc-hint');if(hint)hint.remove();
  /* 영상 저장은 쪽지 쓰기에만 */
  var mp4=document.getElementById('saveMp4');if(mp4)mp4.hidden=!out;
  var l=el('label','','내용'),ta=el('textarea');ta.rows=3;ta.value=out?D.out:D.in;ta.setAttribute('data-nokeep','');ta.oninput=function(){D[out?'out':'in']=ta.value;redraw()};l.append(ta);
  card(box,'쪽지',[select('종류',[['in','받은 쪽지'],['out','쪽지 쓰기']],D.mode,function(v){D.mode=v;again()})]);
  card(box,'친구',[input('친구 이름',D.name,set(D,'name')),api.file('bd-tk-note','친구 사진')]);
  card(box,'내용',[!out&&input('발신 시간',D.tm,set(D,'tm')),l,out&&check('직접 치기 (영상)',D.type,set(D,'type')),input('광고 문구',D.ad,set(D,'ad'))])}
function talk(api,box,chat){var D=api.S.talk,redraw=function(){api.keep();api.later()},again=function(){api.keep();api.fields();api.later()},set=function(o,k){return function(v){o[k]=v;redraw()}};
  var hint=box.querySelector('.sc-hint');if(hint)hint.remove();
  /* 대화(방식 · 내 이름) · 상대(이름과 사진이 한 네모) · 광고와 시간 순(사용자 요청) */
  var me=api.S.edit['★zl존성화★'];
  card(box,'대화',[select('대화 방식',[['','개인 채팅'],['1','그룹 채팅']],D.group?'1':'',function(v){D.group=!!v;again()}),input('내 이름',me!=null?me:'★zl존성화★',function(v){api.S.edit['★zl존성화★']=v;redraw()}),api.file('bd-av-me','내 프로필 사진')]);
  card(box,D.group?'상대 1':'상대',[input(D.group?'상대 이름 1':'상대 이름',D.name,set(D,'name')),api.file('bd-tk-p0','프로필 사진')]);
  if(D.group){D.members.forEach(function(n,i){card(box,'상대 '+(i+2),[input('상대 이름 '+(i+2),n,function(v){D.members[i]=v;redraw()}),api.file('bd-tk-p'+(i+1),'프로필 사진')],function(){D.members.splice(i,1);D.msgs.forEach(function(m){if(m.w===i+2)m.w=1;else if(m.w>i+2)m.w--});again()})});
    if(D.members.length<4){var am=el('button','addc','+ 상대 추가');am.type='button';am.onclick=function(){D.members.push('새 친구');again()};box.append(am)}}
  card(box,'광고 · 시간',[input('광고 문구',D.ad,set(D,'ad')),input('시작 시간',D.tm,function(v){D.tm=v;redraw();hints()})]);
  /* 채팅 탭 */
  var who=[['0','나']].concat([D.name].concat(D.group?D.members:[]).map(function(n,i){return[String(i+1),n||'상대']}));
  var times=[];function hints(){var t=BD.talkTimes(Object.assign({},D,{msgs:D.msgs.filter(function(m,i){var a=BD.talkAct(D,i);return a!=='del'&&a!=='stay'})}));times.forEach(function(q,i){q.placeholder=t[i]})}
  D.msgs.forEach(function(m,i){var c=el('div','xc'),l=el('label','','내용'),ta=el('textarea');ta.rows=2;ta.value=m.x;ta.setAttribute('data-nokeep','');ta.oninput=function(){m.x=ta.value;redraw();hints()};l.append(ta);
    var act=BD.talkAct(D,i),gone=act==='del'||act==='stay',tl=!gone&&input('도착 시간',m.tm,function(v){m.tm=v;redraw();hints()});if(tl)times.push(tl.querySelector('input'));
    var f=api.file('bd-tk-m'+m.id,'사진 첨부',function(has){m.img=has;redraw()});
    c.append(select('보낸 사람',who,m.w?Math.min(m.w,who.length-1):0,function(v){m.w=+v;again()}),l);
    if(!gone)c.append(f,tl);
    if(!m.w){var acts=[['','바로 올라옴'],['type','직접 치고 보내기'],['del','치고 나서 지우기']];if(i===D.msgs.length-1)acts.push(['stay','입력창에만 남기기']);c.append(select('영상에서',acts,act,function(v){m.act=v;m.type=v==='type';again()}))}
    var x=el('button','xb','✕ 삭제');x.type='button';x.onclick=function(){api.drop('bd-tk-m'+m.id);D.msgs.splice(i,1);again()};c.append(x);chat.append(c)});
  var add=el('button','addc','+ 말풍선 추가');add.type='button';add.onclick=function(){var last=D.msgs[D.msgs.length-1];D.msgs.push({id:++D.seq,w:last&&!last.w?1:0,x:'',img:false});again()};chat.append(add);hints()}
function panel(api){var cur=api.cur,box=api.texts,fr=document.getElementById('friends');if(!fr)return;fr.innerHTML='';
  var on=cur.c.id==='bd-main-open',chat=document.getElementById('chat');chat.innerHTML='';
  /* 화면에 따라 탭을 보이거나 숨김: 친구(친구 목록) · 채팅(대화, 사진 탭 대신) */
  function tabs(){var id=api.now().c.id,talk=id==='bd-talk-chat',note=id==='bd-note-in',room=id==='bd-chat-room',toast=id==='bd-toast',own=talk||note||room||toast||id==='bd-friend-info'||id==='bd-hompy-open'||id==='bd-friend-ask';[].forEach.call(document.querySelectorAll('.ps-seg button'),function(b){if(b.textContent==='친구')b.hidden=id!=='bd-main-open';if(b.textContent==='채팅')b.hidden=!(talk||room);if(b.textContent==='설정')b.hidden=toast;if(b.textContent==='사진')b.hidden=own})}
  /* 처음 열 때는 탭 단추가 늦게 생겨서 몇 번 더 맞춤 */
  [60,500,1500,4000].forEach(function(ms){setTimeout(tabs,ms)});
  if(cur.c.id==='bd-talk-chat')return talk(api,box,chat);
  if(cur.c.id==='bd-note-in')return note(api,box);
  if(cur.c.id==='bd-chat-room')return chatroom(api,box,chat);
  if(cur.c.id==='bd-toast'||cur.c.id==='bd-friend-ask')return small(api,box,cur.c.id);
  if(cur.c.id==='bd-friend-info'||cur.c.id==='bd-hompy-open')return page(api,box,cur.c.id);
  if(!on)return;var hint=box.querySelector('.sc-hint');if(hint)hint.remove();
  var D=api.S.buddy,O=api.S.opt[cur.k]=api.S.opt[cur.k]||{},set=function(o,k,again){return function(v){o[k]=v;api.keep();if(again)api.fields();api.later()}};
  var names=D.friends.map(function(f,i){return[String(i),f.n||'(이름 없음)']});
  box.append(input('새 쪽지 개수',D.nw,set(D,'nw'),1),input('접속 인원',D.cnt,set(D,'cnt'),1));
  /* 켜는 칸과 딸린 칸은 한 회색 네모에(사용자 요청) */
  function group(title,list){var w=el('div','bd-box');list.forEach(function(x){if(x)w.append(x)});box.append(el('h4','',title),w)}
  group('광고',[check('광고 보이기',D.ad,set(D,'ad',1)),D.ad&&input('광고 제목',D.adT,set(D,'adT')),D.ad&&input('광고 문구',D.adS,set(D,'adS'))]);
  group('상태 바꾸기',[check('상태 바꾸기',O.st,set(O,'st',1)),O.st&&select('바꿀 상태',FACE.slice(1).concat([['off','비접속']]),O.sv||'away',set(O,'sv'))]);
  group('친구 오른쪽 클릭',[check('오른쪽 클릭',O.cx,set(O,'cx',1)),O.cx&&select('친구',names,O.cf||0,set(O,'cf')),O.cx&&select('고를 메뉴',ACT,O.ca||'talk',set(O,'ca'))]);
  /* 친구 탭 */
  D.groups.forEach(function(g,n){var row=input('그룹 '+(n+1),g,function(v){D.groups[n]=v;api.keep();api.later()});fr.append(row);
    if(D.groups.length>1){var del=el('button','xb','✕ 그룹 '+(n+1)+' 삭제');del.type='button';del.onclick=function(){D.groups.splice(n,1);D.friends.forEach(function(f){if(f.g===n)f.g=0;else if(f.g>n)f.g--});api.keep();api.fields();api.later()};if(n>2)fr.append(del)}});
  var ag=el('button','addc','+ 그룹 추가');ag.type='button';ag.onclick=function(){D.groups.push('새 그룹');api.keep();api.fields();api.later()};fr.append(ag);
  D.friends.forEach(function(f,i){var c=el('div','xc');
    var row=el('div','dcr c2'),on=el('label','bd-on'),ck=el('input');
    row.append(select('그룹',D.groups.map(function(g,n){return[String(n),g]}),f.g,function(v){f.g=+v;api.keep();api.later()}),select('얼굴',FACE,f.face,set(f,'face')));
    ck.type='checkbox';ck.checked=!!f.on;ck.setAttribute('data-nokeep','');ck.onchange=function(){f.on=ck.checked;api.keep();api.later()};on.append(el('span','','접속중'),ck);
    c.append(row,input('이름',f.n,set(f,'n')),input('소개글',f.m,set(f,'m')),on);
    var x=el('button','xb','✕ 삭제');x.type='button';x.onclick=function(){D.friends.splice(i,1);O.cf=0;api.keep();api.fields();api.later()};c.append(x);fr.append(c)});
  var add=el('button','addc','+ 친구 추가');add.type='button';add.onclick=function(){D.friends.push({g:0,n:'새 친구',m:'',face:'on',on:true});api.keep();api.fields();api.later()};fr.append(add)}
panel.init=init;return panel})();

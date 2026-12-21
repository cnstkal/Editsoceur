(function(){
var $=function(i){return document.getElementById(i)},QA=function(s){return [].slice.call(document.querySelectorAll(s))};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

var I=window.SNI;

/* ---------- 기본 내용 ---------- */
var DEF={
 app:'SNET',appSub:'Sentinel Network',search:'대화, 사용자, 채널 검색',st1:'연결됨',st2:'암호화 통신 활성화',ph:'메시지를 입력하세요...',me:'나',
 room:'홍중',count:'활동 중',notice:'[공지] 금일 18:00 작전 브리핑 (지휘부 회의실)',noticeOn:false,
 infoT:'홍중',infoD:'제3작전단 · 팀장',
 convs:{'홍중':[{w:'나',x:'브리핑 자료 수정본 올렸어.',t:'17:20'},{w:'홍중',x:'확인했어.',t:'17:21'},{w:'홍중',f:1,fn:'A-3팀_체크리스트_v2.pdf',fs:'3.2MB',t:'17:22'},{w:'홍중',x:'변경된 동선으로 진행.\n현장 도착 후 바로 통신 열어둬.',t:'17:23'},{w:'나',x:'18시 브리핑 잊지 마.',t:'17:24'}],'작전팀 A-3':[{w:'나',x:'브리핑 자료 수정본 올렸어.',t:'17:20'},{w:'민기',x:'확인.',t:'17:21'},{w:'여상',x:'의무실에서 전달 온 거 공유할게.',t:''},{w:'여상',f:1,fn:'A-3팀_체크리스트_v2.pdf',fs:'3.2MB',t:'17:22'},{w:'홍중',x:'변경된 동선으로 진행.\n현장 도착 후 바로 통신 열어둬.',t:'17:23'},{w:'윤호',x:'18시 브리핑 잊지 마.',t:'17:24'}]},
 chats:'홍중 | 18시 브리핑 잊지 마. | 17:24\n#작전팀 A-3 | 윤호: 18시 브리핑 잊지 마. | 17:20 | 무음\n성화 | 응. 끝나고 연락할게. | 16:58 | 고정\n민기 | 아직 안 끝났어? | 15:47 | 1\n+의무실 | [의무 공지] 정기 검진 일정 안내 | 14:22\n*지휘부 | [전달] 작전 계획 수정본 업로드 | 11:03\n여상 | 약은 챙겨 먹었지? | 어제\n우영 | 이번 주말에 시간 돼? | 어제\n종호 | 접근 기록 확인했어. | 어제',
 parts:'홍중 | 팀장\n성화 | 센티널\n윤호 | 센티널\n여상 | 의무\n민기 | 지원\n종호 | 통신'
};
var S={},AV={}; // S: 글자·설정, AV: 이름 → 사진(data URL)
var TXT=['app','appSub','search','st1','st2','ph','me','count','notice','infoT','infoD'];

/* ---------- 저장 (IndexedDB: 사진까지 저장, 새로고침해도 유지) ---------- */
var ready=false,saveT=null;
function idb(mode,fn){try{var r=indexedDB.open('editsoceur-snet',1);r.onupgradeneeded=function(){r.result.createObjectStore('kv')};r.onsuccess=function(){try{fn(r.result.transaction('kv',mode).objectStore('kv'))}catch(e){}}}catch(e){}}
function save(){if(!ready)return;clearTimeout(saveT);saveT=setTimeout(function(){S.convs[S.room]=S.items;idb('readwrite',function(os){os.put({S:S,AV:AV},'state')})},400)}

/* ---------- 그리기 ---------- */
function avHtml(name,cls,kind){
 var k=kind||'',u=AV[name];
 if(k==='#'&&!u)return '<div class="sn-av ic '+cls+'" data-av="'+esc(name)+'">'+I.group+'</div>';
 if(k==='+'&&!u)return '<div class="sn-av ic '+cls+'" data-av="'+esc(name)+'" style="color:#d64545">'+I.cross+'</div>';
 if(k==='*'&&!u)return '<div class="sn-av ic '+cls+'" data-av="'+esc(name)+'">'+I.emb+'</div>';
 return '<div class="sn-av '+(u?'':'def ')+cls+'" data-av="'+esc(name)+'"'+(u?' style="background-image:url(\''+u+'\')"':'')+'>'+(u?'':I.avatar)+'</div>';
}
function split(l){return l.split('|').map(function(x){return x.trim()})}
function renderList(){
 $('vList').innerHTML=S.chats.split('\n').filter(function(l){return l.trim()}).map(function(l){
  var p=split(l),n=p[0]||'',k='';
  if(/^[#+*]/.test(n)){k=n[0];n=n.slice(1).trim()}
  var mark=p[3]||'',right='<span>'+esc(p[2]||'')+'</span>';
  if(mark==='고정')right+=I.pin;else if(/^\d+$/.test(mark))right+='<span class="sn-badge">'+esc(mark)+'</span>';
  return '<div class="sn-item'+(n===S.room?' on':'')+'" data-room="'+esc(n)+'">'+avHtml(n,'',k)+
   '<div class="sn-it"><b>'+esc(n)+'</b><span>'+esc(p[1]||'')+'</span></div>'+
   (mark==='무음'?'<span class="sn-mute">'+I.belloff+'</span>':'')+'<div class="sn-ir">'+right+'</div></div>';
 }).join('');
}
function wname(it){return it.w==='나'?S.me:it.w}
function renderMsgs(){
 var groups=[],g=null;
 S.items.forEach(function(it){var who=wname(it);if(!g||g.who!==who){g={who:who,items:[]};groups.push(g)}g.items.push(it)});
 $('vMsgs').innerHTML=groups.map(function(g){
  var mine=g.who===S.me;
  var rows=g.items.map(function(it){
   var bub=it.f?'<div class="sn-file">'+I.doc+'<div><b>'+esc(it.fn||'')+'</b><span>'+esc(it.fs||'')+'</span></div><i>'+I.down+'</i></div>':'<div class="sn-b">'+esc(it.x||'')+'</div>';
   var tm=it.t?'<span class="sn-t">'+(mine?esc(it.t)+I.checks:esc(it.t))+'</span>':'';
   return mine?'<div class="sn-row sn-me">'+tm+bub+'</div>':'<div class="sn-row">'+bub+tm+'</div>';
  }).join('');
  if(mine)return '<div style="margin-top:4px">'+rows+'</div>';
  return '<div class="sn-g">'+avHtml(g.who,'')+'<div class="sn-gb"><div class="sn-gn">'+esc(g.who)+'</div>'+rows+'</div></div>';
 }).join('');
}
/* 대화 편집 카드 (카카오톡 16:9와 같은 방식) */
function people(){var set=[];S.chats.split('\n').concat(S.parts.split('\n')).forEach(function(l){var n=split(l)[0];if(n&&!/^[#+*]/.test(n)){n=n.trim();if(n&&n!==S.me&&set.indexOf(n)<0)set.push(n)}});
 S.items.forEach(function(it){if(it.w!=='나'&&it.w&&set.indexOf(it.w)<0)set.push(it.w)});return set}
function msgList(){
 var ps=people();
 $('msgList').innerHTML=S.items.map(function(it,i){
  var sel='<label>보낸 사람<select data-f="w">'+ps.map(function(n){return '<option value="'+esc(n)+'"'+(it.w===n?' selected':'')+'>'+esc(n)+'</option>'}).join('')+'<option value="나"'+(it.w==='나'?' selected':'')+'>나 ('+esc(S.me)+')</option></select></label>';
  var body=it.f?'<div class="r2"><label>파일 이름<input data-f="fn" value="'+esc(it.fn||'')+'"></label><label>용량<input data-f="fs" value="'+esc(it.fs||'')+'"></label></div>'
   :'<label>내용<textarea rows="2" data-f="x">'+esc(it.x||'')+'</textarea></label>';
  return '<div class="pe" data-i="'+i+'"><div class="r2">'+sel+'<label>시간<input data-f="t" value="'+esc(it.t||'')+'"></label></div>'+body+
   '<div class="ops"><button type="button" class="xb" data-a="u">↑</button><button type="button" class="xb" data-a="d">↓</button><button type="button" class="xb" data-a="x">✕ 삭제</button></div></div>';
 }).join('');
}
function renderParts(){
 var ls=S.parts.split('\n').filter(function(l){return l.trim()});
 $('vPCount').textContent=ls.length;
 $('vParts').innerHTML=ls.map(function(l){var p=split(l);
  return '<div class="sn-p"><span class="sn-pav">'+avHtml(p[0],'')+(p[2]==='off'?'':'<i></i>')+'</span><b>'+esc(p[0])+'</b>'+(p[1]?'<span class="sn-role">'+esc(p[1])+'</span>':'')+'</div>'}).join('');
}
function rowKind(name){var k='',hit=false;S.chats.split('\n').forEach(function(l){var n=split(l)[0]||'',p='';if(!n)return;if(/^[#+*]/.test(n)){p=n[0];n=n.slice(1).trim()}if(!hit&&n===name){hit=true;k=p}});return hit?k:null}
function rowNames(){var out=[];S.chats.split('\n').forEach(function(l){var n=split(l)[0]||'',p='';if(!n)return;if(/^[#+*]/.test(n)){p=n[0];n=n.slice(1).trim()}if(n)out.push({n:n,k:p})});return out}
function fillRoomSel(){
 var sel=$('f_roomSel');
 sel.innerHTML=rowNames().map(function(r){return '<option value="'+esc(r.n)+'">'+esc(r.n)+(r.k==='#'?' (단체)':r.k?' (채널)':'')+'</option>'}).join('');
 sel.value=S.room;
}
function selectRoom(name){
 if(name===S.room&&S.items)return;
 if(S.items)S.convs[S.room]=S.items;
 S.room=name;S.items=S.convs[name]||(S.convs[name]=[]);
 var k=rowKind(name),role='';
 S.parts.split('\n').forEach(function(l){var p=split(l);if(p[0]===name&&p[1])role=p[1]});
 S.infoT=name;
 if(k==='#'){S.count='참여자 '+S.parts.split('\n').filter(function(l){return l.trim()}).length+'명';S.infoD='센티널 대응 및 현장 임무 수행'}
 else if(k==='+'){S.count='공식 채널';S.infoD='의무 공지 및 상담'}
 else if(k==='*'){S.count='공식 채널';S.infoD='작전 지휘 및 공지 전달'}
 else{S.count='활동 중';S.infoD='제3작전단'+(role?' · '+role:'')}
 ['count','infoT','infoD'].forEach(function(x){$('f_'+x).value=S[x]});
 fillRoomSel();msgList();fillWho();render();
}
function renderRoom(){
 var k=rowKind(S.room),u=AV[S.room],h=$('vRoomAv'),e=$('vRoomEmb');
 h.setAttribute('data-av',S.room);e.setAttribute('data-av',S.room);
 var cross='<span style="display:flex;width:46px;height:46px;color:#d64545">'+I.cross+'</span>';
 if(k==='#'){h.className='sn-av sn-room ic';h.innerHTML=u?'':I.group;e.className='sn-emb';e.innerHTML=u?'':I.emb}
 else if(k==='+'){h.className='sn-av sn-room ic';h.innerHTML=u?'':'<span style="display:flex;width:60%;height:60%;color:#d64545">'+I.cross+'</span>';e.className='sn-emb';e.innerHTML=u?'':cross}
 else if(k==='*'){h.className='sn-av sn-room ic';h.innerHTML=u?'':I.emb;e.className='sn-emb';e.innerHTML=u?'':I.emb}
 else{h.className='sn-av sn-room'+(u?'':' def');h.innerHTML=u?'':I.avatar;e.className='sn-emb'+(u?'':' def');e.innerHTML=u?'':I.avatar}
 [h,e].forEach(function(x){x.style.backgroundImage=u?'url("'+u+'")':'';x.style.backgroundSize='cover'});
 QA('.sn-roomname').forEach(function(x){x.textContent=S.room});
 $('vInfo').classList.toggle('solo',k!=='#');
}
function names(){
 var set=[];
 S.chats.split('\n').concat(S.parts.split('\n')).forEach(function(l){var n=split(l)[0];if(n){n=n.replace(/^[#+*]/,'').trim();if(n&&set.indexOf(n)<0)set.push(n)}});
 S.items.forEach(function(it){var n=wname(it);if(n&&set.indexOf(n)<0)set.push(n)});
 return set;
}
function fillWho(){
 var sel=$('f_who'),cur=sel.value;
 sel.innerHTML=names().map(function(n){return '<option value="'+esc(n)+'">'+esc(n)+'</option>'}).join('');
 if(cur&&names().indexOf(cur)>=0)sel.value=cur;
}
function render(){
 if(rowKind(S.room)===null){var rn=rowNames()[0];if(rn){selectRoom(rn.n);return}}
 TXT.forEach(function(k){QA('.sn [data-k="'+k+'"]').forEach(function(e){if(e!==document.activeElement)e.textContent=S[k]})});
 $('vNotice').classList.toggle('off',!S.noticeOn);
 renderList();renderMsgs();renderParts();renderRoom();fit();save();
}
function fit(){var box=$('fit'),sn=$('sn'),s=box.clientWidth/1672;sn.style.transform='scale('+s+')';box.style.height=941*s+'px'}

/* 고정 부분 */
$('icShield').innerHTML=I.shield;$('icLock').innerHTML=I.lock;$('icSearch').innerHTML=I.search;
$('vWinBtn').innerHTML=I.min+I.max+I.x;$('icListPlus').innerHTML=I.plus;
$('vMenu').innerHTML=[['msg','메시지',1],['users','팀 채널'],['mega','공지'],['file','파일'],['user','프로필'],['gear','설정']].map(function(m){return '<a class="'+(m[2]?'on':'')+'">'+I[m[0]]+'<span>'+m[1]+'</span></a>'}).join('');
$('vCIcons').innerHTML=I.phone+I.video+I.search+I.more;
$('icPin').innerHTML=I.pin;$('icX').innerHTML=I.x;$('icPlus').innerHTML=I.plus;
$('vInR').innerHTML=I.smile+I.clip+'<span class="send">'+I.send+'</span>';
$('icPen').innerHTML=I.pen;$('icPen2').innerHTML=I.pen;$('icPPlus').innerHTML=I.plus;
$('vIBtns').innerHTML='<span>'+I.bell+'</span><span>'+I.pin+'</span><span>'+I.phone+'</span><span>'+I.video+'</span>';

/* ---------- 편집창 ⇄ 미리보기 ---------- */
TXT.forEach(function(k){
 var f=$('f_'+k);f.addEventListener('input',function(){S[k]=f.value;render();if(k==='me'){fillRoomSel();fillWho();msgList()}});
});
/* ---------- 대화 목록·참여자: 한 줄(카드) 하나씩 ---------- */
var CR=[],PR=[];
function parseChats(){return S.chats.split('\n').filter(function(l){return l.trim()}).map(function(l){var p=split(l),n=p[0]||'',k='';if(/^[#+*]/.test(n)){k=n[0];n=n.slice(1).trim()}var m=p[3]||'',mk='',num='';if(m==='무음'||m==='고정')mk=m;else if(/^\d+$/.test(m)){mk='num';num=m}return{n:n,pn:n,k:k,p:p[1]||'',t:p[2]||'',mk:mk,num:num}})}
function serChats(){return CR.map(function(r){var m=r.mk==='num'?(String(r.num).replace(/\D/g,'')||'1'):r.mk;return (r.k||'')+r.n+' | '+String(r.p).replace(/\|/g,'/')+' | '+r.t+(m?' | '+m:'')}).join('\n')}
function parseParts(){return S.parts.split('\n').filter(function(l){return l.trim()}).map(function(l){var p=split(l);return{n:p[0]||'',r:p[1]||'',off:p[2]==='off'?'off':''}})}
function serParts(){return PR.map(function(r){return r.n+' | '+String(r.r).replace(/\|/g,'/')+(r.off?' | off':'')}).join('\n')}
function opts(list,cur){return list.map(function(o){return '<option value="'+o[0]+'"'+(cur===o[0]?' selected':'')+'>'+o[1]+'</option>'}).join('')}
var OPS='<div class="ops"><button type="button" class="xb" data-a="u">↑</button><button type="button" class="xb" data-a="d">↓</button><button type="button" class="xb" data-a="x">✕ 삭제</button></div>';
function chatCards(){
 $('chatCards').innerHTML=CR.map(function(r,i){
  return '<div class="pe" data-i="'+i+'"><label>이름<input data-f="n" value="'+esc(r.n)+'"></label>'+
   '<div class="r2"><label>종류<select data-f="k">'+opts([['','개인'],['#','단체'],['+','의무 채널 (십자)'],['*','지휘 채널 (엠블럼)']],r.k)+'</select></label><label>시간<input data-f="t" value="'+esc(r.t)+'"></label></div>'+
   '<label>미리보기<input data-f="p" value="'+esc(r.p)+'"></label>'+
   '<div class="r2"><label>표시<select data-f="mk">'+opts([['','없음'],['무음','무음'],['고정','고정'],['num','안 읽음']],r.mk)+'</select></label><label>안 읽은 수<input data-f="num" value="'+esc(r.num)+'"></label></div>'+OPS+'</div>';
 }).join('');
}
function partCards(){
 $('partCards').innerHTML=PR.map(function(r,i){
  return '<div class="pe" data-i="'+i+'"><div class="r2"><label>이름<input data-f="n" value="'+esc(r.n)+'"></label><label>역할<input data-f="r" value="'+esc(r.r)+'"></label></div>'+
   '<label>접속 표시<select data-f="off">'+opts([['','접속 중 (초록 점)'],['off','오프라인']],r.off)+'</select></label>'+OPS+'</div>';
 }).join('');
}
function renameName(o,n){ // 방 이름을 바꾸면 그 방의 대화·사진·보낸 사람도 같이 옮기기
 if(!o||o===n)return true;
 if(S.convs[n])return false;
 if(S.room===o)S.room=n;
 if(S.infoT===o)S.infoT=n,$('f_infoT').value=n;
 if(S.convs[o]){S.convs[n]=S.convs[o];delete S.convs[o]}
 if(AV[o]){AV[n]=AV[o];delete AV[o]}
 Object.keys(S.convs).forEach(function(k){S.convs[k].forEach(function(it){if(it.w===o)it.w=n})});
 return true;
}
function chatsChanged(full){S.chats=serChats();render();if(full){fillRoomSel();fillWho();msgList()}}
function partsChanged(){S.parts=serParts();render();fillWho();msgList()}
$('chatCards').addEventListener('input',function(e){var pe=e.target.closest('.pe'),f=e.target.dataset.f;if(!pe||!f)return;
 var r=CR[+pe.dataset.i];r[f]=e.target.value;
 if(f==='n'){var nn=r.n.trim();if(nn&&nn!==r.pn&&renameName(r.pn,nn))r.pn=nn}
 chatsChanged(f==='n'||f==='k')});
$('partCards').addEventListener('input',function(e){var pe=e.target.closest('.pe'),f=e.target.dataset.f;if(!pe||!f)return;PR[+pe.dataset.i][f]=e.target.value;partsChanged()});
function moveRow(arr,pe,b){var i=+pe.dataset.i,a=b.dataset.a;if(a==='x')arr.splice(i,1);else{var k=a==='u'?i-1:i+1;if(k<0||k>=arr.length)return false;var t=arr[i];arr[i]=arr[k];arr[k]=t}return true}
$('chatCards').addEventListener('click',function(e){var b=e.target.closest('[data-a]'),pe=e.target.closest('.pe');if(!b||!pe)return;if(moveRow(CR,pe,b)){chatCards();chatsChanged(true)}});
$('partCards').addEventListener('click',function(e){var b=e.target.closest('[data-a]'),pe=e.target.closest('.pe');if(!b||!pe)return;if(moveRow(PR,pe,b)){partCards();partsChanged()}});
$('addChat').onclick=function(){var n='새 대화방',c=1;while(CR.some(function(r){return r.n===n}))n='새 대화방 '+(++c);CR.push({n:n,pn:n,k:'',p:'',t:'',mk:'',num:''});chatCards();chatsChanged(true);var el=$('chatCards').lastElementChild;el.scrollIntoView({block:'center'});el.querySelector('input').select()};
$('addPart').onclick=function(){PR.push({n:'새 참여자',r:'',off:''});partCards();partsChanged();var el=$('partCards').lastElementChild;el.scrollIntoView({block:'center'});el.querySelector('input').select()};
$('msgList').addEventListener('input',function(e){var pe=e.target.closest('.pe'),f=e.target.dataset.f;if(!pe||!f)return;S.items[+pe.dataset.i][f]=e.target.value;render();if(f==='w')fillWho()});
$('msgList').addEventListener('click',function(e){var b=e.target.closest('[data-a]'),pe=e.target.closest('.pe');if(!b||!pe)return;
 var i=+pe.dataset.i,a=b.dataset.a;
 if(a==='x')S.items.splice(i,1);else{var k=a==='u'?i-1:i+1;if(k<0||k>=S.items.length)return;var t=S.items[i];S.items[i]=S.items[k];S.items[k]=t}
 msgList();render();fillWho()});
QA('[data-add]').forEach(function(b){b.onclick=function(){var last=S.items[S.items.length-1];
 S.items.push(b.dataset.add==='f'?{w:'나',f:1,fn:'파일.pdf',fs:'1.0MB',t:''}:{w:last?last.w:'나',x:'',t:''});msgList();render();
 var c=$('msgList').lastElementChild;if(c){c.scrollIntoView({block:'center'});var q=c.querySelector('textarea,input');if(q)q.focus()}}});
$('f_noticeOn').addEventListener('change',function(){S.noticeOn=this.checked;render()});
$('f_roomSel').addEventListener('change',function(){selectRoom(this.value)});
$('vList').addEventListener('click',function(e){if(e.target.closest('[data-av]'))return;var it=e.target.closest('.sn-item');if(it)selectRoom(it.getAttribute('data-room'))});
QA('.sn [data-k]').forEach(function(e){
 var k=e.getAttribute('data-k');
 e.style.setProperty('font-size',getComputedStyle(e).fontSize,'important'); // 공통 스크립트의 16px 고정 막기
 e.contentEditable='true';e.spellcheck=false;
 e.addEventListener('input',function(){S[k]=e.innerText.replace(/\n/g,' ');$('f_'+k).value=S[k];
  QA('.sn [data-k="'+k+'"]').forEach(function(o){if(o!==e)o.textContent=S[k]});
  if(k==='me'){renderList();renderMsgs()}save()});
 e.addEventListener('keydown',function(ev){if(ev.key==='Enter'){ev.preventDefault();e.blur()}});
 e.addEventListener('paste',function(ev){ev.preventDefault();document.execCommand('insertText',false,(ev.clipboardData||window.clipboardData).getData('text/plain').replace(/\s*\n\s*/g,' '))});
 e.addEventListener('blur',function(){e.textContent=S[k]});
});

/* ---------- 사진 ---------- */
function setPhoto(name,file){
 if(!file){delete AV[name];render();return}
 if(!/^image\//.test(file.type))return;
 var r=new FileReader();r.onload=function(){
  var im=new Image();im.onload=function(){ // 프로필용으로 줄여서 저장
   var c=document.createElement('canvas'),s=Math.min(1,400/Math.min(im.width,im.height));
   c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);
   AV[name]=c.toDataURL('image/jpeg',.9);render();
  };im.src=r.result;
 };r.readAsDataURL(file);
}
$('f_photo').addEventListener('change',function(){var f=this.files&&this.files[0];if(f)setPhoto($('f_who').value,f);else{delete AV[$('f_who').value];render()}});
// 미리보기의 프로필 사진을 누르면 그 사람 사진 바꾸기
var pick=document.createElement('input');pick.type='file';pick.accept='image/*';pick.style.display='none';document.body.appendChild(pick);
var pickName='';
pick.addEventListener('change',function(){var f=pick.files&&pick.files[0];if(f)setPhoto(pickName,f);pick.value=''});
$('sn').addEventListener('click',function(e){var a=e.target.closest('[data-av]');if(!a)return;pickName=a.getAttribute('data-av');$('f_who').value=pickName;pick.click()});
// 이미지 복사 후 Ctrl+V: 사진 탭에서 고른 사람에게
document.addEventListener('paste',function(e){
 var it=[].slice.call((e.clipboardData||{}).items||[]).filter(function(x){return x.kind==='file'&&/^image\//.test(x.type)})[0];
 if(!it)return;e.preventDefault();setPhoto($('f_who').value,it.getAsFile());
});

/* ---------- 버튼 ---------- */
function fromText(s){var out=[];s.split('\n').forEach(function(l){if(!l.trim())return;
 var m=l.match(/^([^:|\s][^:|]{0,11}):\s(.*)$/),t='',body=m?m[2]:l,bar=body.lastIndexOf('|');
 if(bar>=0){t=body.slice(bar+1).trim();body=body.slice(0,bar).trim()}else body=body.trim();
 if(!m){var p=out[out.length-1];if(p&&!p.f){p.x+='\n'+body;if(t)p.t=t}return}
 var w=m[1].trim(),f=body.match(/^\[파일\]\s*(.+?)(?:,\s*([^,]+))?$/);
 out.push(f?{w:w,f:1,fn:f[1],fs:f[2]||'',t:t}:{w:w,x:body,t:t})});return out}
function load(st){
 S=JSON.parse(JSON.stringify(DEF));AV={};
 if(st){
  for(var k in st.S)if(k in DEF)S[k]=st.S[k];AV=st.AV||{};
  if(!st.S.convs){ // 예전 저장본: 대화 하나만 있던 형태 → 그 방의 대화로 옮기기
   var old=st.S.items||(typeof st.S.msgs==='string'?fromText(st.S.msgs):null);
   if(old)S.convs[S.room]=old;
  }
  if(AV.__room){if(!AV[S.room])AV[S.room]=AV.__room;delete AV.__room}
 }
 S.items=S.convs[S.room]||(S.convs[S.room]=[]);
 TXT.forEach(function(k){$('f_'+k).value=S[k]});
 CR=parseChats();PR=parseParts();chatCards();partCards();
 fillRoomSel();msgList();
 $('f_noticeOn').checked=!!S.noticeOn;fillWho();render();
}
$('reset').onclick=function(){if(confirm('처음 내용으로 되돌릴까요? (넣은 사진도 지워져요)'))load(null)};
$('pvBtn').onclick=function(){var on=document.body.classList.toggle('pvmode');this.textContent=on?'편집 모드':'미리보기 모드';setTimeout(fit,0)};
$('savePng').onclick=function(){
 var sn=$('sn'),old=sn.style.transform;
 if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
 sn.style.transform='none';sn.classList.add('exporting');
 html2canvas(sn,{scale:2,backgroundColor:'#ffffff',useCORS:true,width:1672,height:941}).then(function(c){
  sn.style.transform=old;sn.classList.remove('exporting');
  var a=document.createElement('a');a.download='snet.png';a.href=c.toDataURL('image/png');a.click();
 }).catch(function(){sn.style.transform=old;sn.classList.remove('exporting')});
};
window.addEventListener('resize',fit);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);

load(null);
var done=false,fin=function(st){if(done)return;done=true;if(st)load(st);ready=true};
setTimeout(function(){fin(null)},1500);
idb('readonly',function(os){var g=os.get('state');g.onsuccess=function(){fin(g.result)};g.onerror=function(){fin(null)}});
})();

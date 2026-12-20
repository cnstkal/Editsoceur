(function(){
var $=function(i){return document.getElementById(i)},QA=function(s){return [].slice.call(document.querySelectorAll(s))};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

/* ---------- 아이콘 (선 아이콘 SVG) ---------- */
function sv(p,o){o=o||{};return '<svg viewBox="0 0 24 24" fill="'+(o.fill||'none')+'" stroke="'+(o.fill?'none':'currentColor')+'" stroke-width="'+(o.w||1.7)+'" stroke-linecap="round" stroke-linejoin="round"'+'>'+(o.rot?'<g transform="rotate('+o.rot+' 12 12)">'+p+'</g>':p)+'</svg>'}
var I={
 msg:sv('<path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3.5 20l1.2-4.6A8.5 8.5 0 1 1 21 11.5z"/><path d="M8.5 11.6h.01M12.5 11.6h.01M16.5 11.6h.01" stroke-width="2.4"/>'),
 users:sv('<circle cx="9" cy="8" r="3.6"/><path d="M2.5 20v-1.2A4.8 4.8 0 0 1 7.3 14h3.4a4.8 4.8 0 0 1 4.8 4.8V20"/><path d="M15.5 4.6a3.6 3.6 0 0 1 0 6.8M18.2 14.2a4.8 4.8 0 0 1 3.3 4.6V20"/>'),
 mega:sv('<path d="M4 9.5v5h3l7 4.5v-14L7 9.5z"/><path d="M7 14.5 8.5 20h2.5l-1-5"/><path d="M17.5 9a4 4 0 0 1 0 6"/>'),
 file:sv('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>'),
 doc:sv('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',{w:1.4}),
 user:sv('<circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/>'),
 gear:sv('<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>'),
 search:sv('<circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.5-4.5"/>'),
 phone:sv('<path d="M21 16.4v2.8a1.9 1.9 0 0 1-2 1.9 18.7 18.7 0 0 1-8.2-2.9 18.4 18.4 0 0 1-5.7-5.7A18.7 18.7 0 0 1 2.2 4.3 1.9 1.9 0 0 1 4.1 2.2h2.8a1.9 1.9 0 0 1 1.9 1.6c.1.9.4 1.8.7 2.7a1.9 1.9 0 0 1-.4 2L7.9 9.7a15.2 15.2 0 0 0 5.7 5.7l1.2-1.2a1.9 1.9 0 0 1 2-.4c.9.3 1.8.6 2.7.7a1.9 1.9 0 0 1 1.5 1.9z"/>'),
 video:sv('<rect x="2.5" y="6" width="13.5" height="12" rx="1.5"/><path d="m16 10.2 5.5-3.2v10L16 13.8"/>'),
 more:sv('<circle cx="12" cy="5" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="12" cy="19" r="1.4"/>',{fill:'currentColor'}),
 pin:sv('<path d="M12 17v5"/><path d="M9 10.8a2 2 0 0 1-1.1 1.8l-1.8.9A2 2 0 0 0 5 15.2v.8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.8a2 2 0 0 0-1.1-1.8l-1.8-.9a2 2 0 0 1-1.1-1.8V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>',{rot:40}),
 belloff:sv('<path d="M8.7 3.2A6 6 0 0 1 18 8c0 2.2.3 3.9.7 5.2M17 17H3s3-2 3-9c0-.6.1-1.2.3-1.7"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0M2.5 2.5l19 19"/>'),
 bell:sv('<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>'),
 checks:sv('<path d="m2 12.5 4.5 4.5L15 8.5M11 16l1 1 8.5-8.5"/>'),
 down:sv('<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>'),
 smile:sv('<circle cx="12" cy="12" r="9.5"/><path d="M8 14.2s1.5 2.1 4 2.1 4-2.1 4-2.1"/><path d="M9 9.5h.01M15 9.5h.01" stroke-width="2.4"/>'),
 clip:sv('<path d="m21.4 11.1-9.2 9.2a6 6 0 0 1-8.5-8.5l8.6-8.6a4 4 0 1 1 5.7 5.7l-8.6 8.6a2 2 0 0 1-2.8-2.8l8.5-8.5"/>'),
 send:sv('<path d="M3.4 20.6 21.5 12 3.4 3.4 5.6 11zM5.6 11h6"/>',{fill:'currentColor'}),
 plus:sv('<path d="M12 4.5v15M4.5 12h15"/>'),
 x:sv('<path d="M5.5 5.5l13 13M18.5 5.5l-13 13"/>'),
 min:sv('<path d="M4.5 12h15"/>'),
 max:sv('<rect x="5" y="5" width="14" height="14" rx=".8"/>'),
 pen:sv('<path d="M16.5 3.6a2.3 2.3 0 0 1 3.3 3.3L7.5 19.2 3.2 20.4l1.2-4.3z"/>'),
 lock:sv('<rect x="5" y="11" width="14" height="10" rx="2" fill="currentColor"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/>',{w:2}),
 shield:'<svg viewBox="0 0 34 36" fill="none"><path d="M17 2 3.5 7v9.5c0 8.3 5.7 14.8 13.5 17.5 7.8-2.7 13.5-9.2 13.5-17.5V7z" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M17 8.5 9 11.4v5.3c0 5 3.3 8.8 8 10.6z" fill="currentColor"/></svg>',
 group:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="3.3"/><path d="M5.8 18.5c0-3.2 2.8-5.4 6.2-5.4s6.2 2.2 6.2 5.4z"/><circle cx="5.3" cy="9.6" r="2.4"/><path d="M1 17.7c0-2.3 1.7-3.9 4.3-3.9.6 0 1.1.1 1.6.2-1 1-1.6 2.3-1.7 3.7z"/><circle cx="18.7" cy="9.6" r="2.4"/><path d="M23 17.7c0-2.3-1.7-3.9-4.3-3.9-.6 0-1.1.1-1.6.2 1 1 1.6 2.3 1.7 3.7z"/></svg>',
 cross:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/></svg>',
 emb:'<svg viewBox="0 0 70 70" fill="currentColor"><path d="M35 20l7 4v12c0 6-3.2 10.4-7 12.6-3.8-2.2-7-6.6-7-12.6V24z"/><path d="M35 14l2.4 5h-4.8z"/><path transform="translate(-1 -2)" d="M27 27c-5-1-11-.6-16-3.2 1 2 2.6 3.4 4.4 4.2-2.4.2-4.6-.2-6.8-1.2 1.4 2.4 3.6 3.8 6 4.4-2 .6-4 .6-6 .2 2 2.2 4.8 3.2 7.6 3.2-1.4 1-3 1.6-4.8 1.8 3 1.4 6.4 1.4 9.4.2 2.6-1 4.6-2.8 6.2-4.6z"/><path d="M43 27c5-1 11-.6 16-3.2-1 2-2.6 3.4-4.4 4.2 2.4.2 4.6-.2 6.8-1.2-1.4 2.4-3.6 3.8-6 4.4 2 .6 4 .6 6 .2-2 2.2-4.8 3.2-7.6 3.2 1.4 1 3 1.6 4.8 1.8-3 1.4-6.4 1.4-9.4.2-2.6-1-4.6-2.8-6.2-4.6z"/></svg>'
};

/* ---------- 기본 내용 ---------- */
var DEF={
 app:'SNET',appSub:'Sentinel Network',search:'대화, 사용자, 채널 검색',st1:'연결됨',st2:'암호화 통신 활성화',ph:'메시지를 입력하세요...',me:'나',
 room:'작전팀 A-3',count:'참여자 6명',notice:'[공지] 금일 18:00 작전 브리핑 (지휘부 회의실)',noticeOn:true,
 infoT:'A-3 작전팀',infoD:'센티널 대응 및 현장 임무 수행',
 msgs:'나: 브리핑 자료 수정본 올렸어. | 17:20\n민기: 확인. | 17:21\n여상: 의무실에서 전달 온 거 공유할게.\n여상: [파일] A-3팀_체크리스트_v2.pdf, 3.2MB | 17:22\n홍중: 변경된 동선으로 진행.\n현장 도착 후 바로 통신 열어둬. | 17:23\n윤호: 18시 브리핑 잊지 마. | 17:24',
 chats:'#작전팀 A-3 | 윤호: 18시 브리핑 잊지 마. | 17:24 | 무음\n성화 | 응. 끝나고 연락할게. | 16:58 | 고정\n민기 | 아직 안 끝났어? | 15:47 | 1\n+의무실 | [의무 공지] 정기 검진 일정 안내 | 14:22\n*지휘부 | [전달] 작전 계획 수정본 업로드 | 11:03\n홍중 | 자료는 올려뒀어. | 어제\n여상 | 약은 챙겨 먹었지? | 어제\n우영 | 이번 주말에 시간 돼? | 어제\n종호 | 접근 기록 확인했어. | 어제',
 parts:'홍중 | 팀장\n성화 | 센티널\n윤호 | 센티널\n여상 | 의무\n민기 | 지원\n종호 | 통신'
};
var S={},AV={}; // S: 글자·설정, AV: 이름 → 사진(data URL)
var TXT=['app','appSub','search','st1','st2','ph','me','room','count','notice','infoT','infoD'];

/* ---------- 저장 (IndexedDB: 사진까지 저장, 새로고침해도 유지) ---------- */
var ready=false,saveT=null;
function idb(mode,fn){try{var r=indexedDB.open('editsoceur-snet',1);r.onupgradeneeded=function(){r.result.createObjectStore('kv')};r.onsuccess=function(){try{fn(r.result.transaction('kv',mode).objectStore('kv'))}catch(e){}}}catch(e){}}
function save(){if(!ready)return;clearTimeout(saveT);saveT=setTimeout(function(){idb('readwrite',function(os){os.put({S:S,AV:AV},'state')})},400)}

/* ---------- 그리기 ---------- */
function avHtml(name,cls,kind){
 var k=kind||'',u=AV[name];
 if(k==='#'&&!u)return '<div class="sn-av ic '+cls+'" data-av="'+esc(name)+'">'+I.group+'</div>';
 if(k==='+'&&!u)return '<div class="sn-av ic '+cls+'" data-av="'+esc(name)+'" style="color:#f1f4f8">'+I.cross+'</div>';
 if(k==='*'&&!u)return '<div class="sn-av ic '+cls+'" data-av="'+esc(name)+'">'+I.emb+'</div>';
 return '<div class="sn-av '+(u?'':'def ')+cls+'" data-av="'+esc(name)+'"'+(u?' style="background-image:url(\''+u+'\')"':'')+'></div>';
}
function split(l){return l.split('|').map(function(x){return x.trim()})}
function renderList(){
 $('vList').innerHTML=S.chats.split('\n').filter(function(l){return l.trim()}).map(function(l){
  var p=split(l),n=p[0]||'',k='';
  if(/^[#+*]/.test(n)){k=n[0];n=n.slice(1).trim()}
  var mark=p[3]||'',right='<span>'+esc(p[2]||'')+'</span>';
  if(mark==='고정')right+=I.pin;else if(/^\d+$/.test(mark))right+='<span class="sn-badge">'+esc(mark)+'</span>';
  return '<div class="sn-item'+(n===S.room?' on':'')+'">'+avHtml(k==='#'&&n===S.room?'__room':n,'',k)+
   '<div class="sn-it"><b>'+esc(n)+'</b><span>'+esc(p[1]||'')+'</span></div>'+
   (mark==='무음'?'<span class="sn-mute">'+I.belloff+'</span>':'')+'<div class="sn-ir">'+right+'</div></div>';
 }).join('');
}
function renderMsgs(){
 var groups=[],g=null;
 S.msgs.split('\n').forEach(function(l){
  if(!l.trim())return;
  var m=l.match(/^([^:|\s][^:|]{0,11}):\s(.*)$/),t='',body;
  if(m){var who=m[1].trim();body=m[2]}else body=l;
  var bar=body.lastIndexOf('|');if(bar>=0){t=body.slice(bar+1).trim();body=body.slice(0,bar).trim()}else body=body.trim();
  if(m){
   if(!g||g.who!==who){g={who:who,items:[]};groups.push(g)}
   g.items.push({text:body,t:t});
  }else if(g&&g.items.length){var it=g.items[g.items.length-1];it.text+='\n'+body;if(t)it.t=t}
 });
 $('vMsgs').innerHTML=groups.map(function(g){
  var mine=g.who===S.me;
  var rows=g.items.map(function(it){
   var f=it.text.match(/^\[파일\]\s*(.+?)(?:,\s*([^,]+))?$/),bub;
   if(f)bub='<div class="sn-file">'+I.doc+'<div><b>'+esc(f[1])+'</b><span>'+esc(f[2]||'')+'</span></div><i>'+I.down+'</i></div>';
   else bub='<div class="sn-b">'+esc(it.text)+'</div>';
   var tm=it.t?'<span class="sn-t">'+(mine?esc(it.t)+I.checks:esc(it.t))+'</span>':'';
   return mine?'<div class="sn-row sn-me">'+tm+bub+'</div>':'<div class="sn-row">'+bub+tm+'</div>';
  }).join('');
  if(mine)return '<div style="margin-top:4px">'+rows+'</div>';
  return '<div class="sn-g">'+avHtml(g.who,'')+'<div class="sn-gb"><div class="sn-gn">'+esc(g.who)+'</div>'+rows+'</div></div>';
 }).join('');
}
function renderParts(){
 var ls=S.parts.split('\n').filter(function(l){return l.trim()});
 $('vPCount').textContent=ls.length;
 $('vParts').innerHTML=ls.map(function(l){var p=split(l);
  return '<div class="sn-p"><span class="sn-pav">'+avHtml(p[0],'')+(p[2]==='off'?'':'<i></i>')+'</span><b>'+esc(p[0])+'</b>'+(p[1]?'<span class="sn-role">'+esc(p[1])+'</span>':'')+'</div>'}).join('');
}
function renderRoom(){
 QA('[data-av="__room"]').forEach(function(e){
  var u=AV.__room;
  if(e.classList.contains('sn-emb')){e.innerHTML=u?'':I.emb;e.style.backgroundImage=u?'url("'+u+'")':''}
  else{e.className='sn-av sn-room ic';e.innerHTML=u?'':I.group;e.style.backgroundImage=u?'url("'+u+'")':'';e.style.backgroundSize='cover'}
 });
}
function names(){
 var set=['__room'];
 S.chats.split('\n').concat(S.parts.split('\n')).forEach(function(l){var n=split(l)[0];if(n){n=n.replace(/^[#+*]/,'').trim();if(n&&n!==S.room&&set.indexOf(n)<0)set.push(n)}});
 S.msgs.split('\n').forEach(function(l){var m=l.match(/^([^:|\s][^:|]{0,11}):\s/);if(m&&set.indexOf(m[1].trim())<0)set.push(m[1].trim())});
 return set;
}
function fillWho(){
 var sel=$('f_who'),cur=sel.value;
 sel.innerHTML=names().map(function(n){return '<option value="'+esc(n)+'">'+(n==='__room'?'채팅방 대표 사진':esc(n))+'</option>'}).join('');
 if(cur&&names().indexOf(cur)>=0)sel.value=cur;
}
function render(){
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
TXT.concat(['msgs','chats','parts']).forEach(function(k){
 var f=$('f_'+k);f.addEventListener('input',function(){S[k]=f.value;render();if(/msgs|chats|parts|room/.test(k))fillWho()});
});
$('f_noticeOn').addEventListener('change',function(){S.noticeOn=this.checked;render()});
QA('.sn [data-k]').forEach(function(e){
 var k=e.getAttribute('data-k');
 e.style.setProperty('font-size',getComputedStyle(e).fontSize,'important'); // 공통 스크립트의 16px 고정 막기
 e.contentEditable='true';e.spellcheck=false;
 e.addEventListener('input',function(){S[k]=e.innerText.replace(/\n/g,' ');$('f_'+k).value=S[k];
  QA('.sn [data-k="'+k+'"]').forEach(function(o){if(o!==e)o.textContent=S[k]});
  if(k==='room'||k==='me'){renderList();renderMsgs()}save()});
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
function load(st){
 S=JSON.parse(JSON.stringify(DEF));AV={};
 if(st){for(var k in st.S)if(k in DEF)S[k]=st.S[k];AV=st.AV||{}}
 TXT.concat(['msgs','chats','parts']).forEach(function(k){$('f_'+k).value=S[k]});
 $('f_noticeOn').checked=!!S.noticeOn;fillWho();render();
}
$('reset').onclick=function(){if(confirm('처음 내용으로 되돌릴까요? (넣은 사진도 지워져요)'))load(null)};
$('pvBtn').onclick=function(){var on=document.body.classList.toggle('pvmode');this.textContent=on?'편집 모드':'미리보기 모드';setTimeout(fit,0)};
$('savePng').onclick=function(){
 var sn=$('sn'),old=sn.style.transform;
 if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
 sn.style.transform='none';sn.classList.add('exporting');
 html2canvas(sn,{scale:2,backgroundColor:'#0b111a',useCORS:true,width:1672,height:941}).then(function(c){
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

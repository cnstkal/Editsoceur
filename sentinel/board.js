(function(){
var $=function(i){return document.getElementById(i)},QA=function(s){return [].slice.call(document.querySelectorAll(s))},I=window.SNI;
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var DEF={
 app:'SNET',appSub:'Sentinel Network',search:'게시글 검색 (제목, 내용, 태그)',st1:'연결됨',st2:'암호화 통신 활성화',
 title:'익명게시판',desc:'소속·계급과 무관하게 익명으로 자유롭게 이야기할 수 있는 공간입니다.',write:'글쓰기',dot:true,
 tabs:'전체, 잡담, 고민, 질문, 정보공유, 후기, 기타',sort:'최신순',
 noticeOn:true,noticeT:'[안내] 익명게시판 이용 수칙 (필독)',noticeChip:'공지',noticeBy:'관리자',noticeDate:'12.01',
 items:[{t:'방금 훈련장에서 본 거 진짜였나...?',c:'잡담',a:'익명 8921',tm:'방금 전',n:'24',v:'317'},{t:'가이드랑 매칭됐는데 너무 어색함...',c:'고민',a:'익명 7740',tm:'5분 전',n:'37',v:'402'},{t:'센티넬 각성 후 체감 변화 질문',c:'질문',a:'익명 6613',tm:'18분 전',n:'12',v:'189'},{t:'이번 순환 배치 좀 심하지 않나요',c:'잡담',a:'익명 9034',tm:'27분 전',n:'56',v:'891'},{t:'집중 안정화에 도움됐던 방법 공유',c:'정보공유',a:'익명 4187',tm:'36분 전',n:'29',v:'633'},{t:'가이드 향수 추천 좀',c:'기타',a:'익명 3320',tm:'48분 전',n:'18',v:'215'},{t:'이번 작전 참여한 사람... 후기 좀',c:'후기',a:'익명 7751',tm:'1시간 전',n:'41',v:'1,204'}],
 hotT:'실시간 인기글',hot:'가이드랑 매칭됐는데 너무 어색함...\n이번 순환 배치 좀 심하지 않나요\n집중 안정화에 도움됐던 방법 공유\n방금 훈련장에서 본 거 진짜였나...?\n센티넬 각성 후 체감 변화 질문'
};
var TXT=['app','appSub','search','st1','st2','title','desc','write','sort','noticeT','noticeChip','noticeBy','noticeDate','hotT'];
var S={},AV={},ready=false,saveT=null;
function idb(mode,fn){try{var r=indexedDB.open('editsoceur-snet-board',1);r.onupgradeneeded=function(){r.result.createObjectStore('kv')};r.onsuccess=function(){try{fn(r.result.transaction('kv',mode).objectStore('kv'))}catch(e){}}}catch(e){}}
function save(){if(!ready)return;clearTimeout(saveT);saveT=setTimeout(function(){idb('readwrite',function(os){os.put({S:S,AV:AV},'state')})},400)}

$('icShield').innerHTML=I.shield;$('icLock').innerHTML=I.lock;$('icSearch').innerHTML=I.search;$('icBell').innerHTML=I.bell;
$('icPen').innerHTML=I.pen;$('icChev').innerHTML=I.chev;$('icPin').innerHTML=I.pin;$('icFlame').innerHTML=I.flame;
$('vMenu').innerHTML=[['msg','메시지'],['users','팀 채널'],['mega','공지'],['file','파일'],['msg','익명게시판',1],['user','프로필'],['gear','설정']].map(function(m){return '<a class="'+(m[2]?'on':'')+'">'+I[m[0]]+'<span>'+m[1]+'</span></a>'}).join('');

function render(){
 TXT.forEach(function(k){QA('.bd [data-k="'+k+'"]').forEach(function(e){if(e!==document.activeElement)e.textContent=S[k]})});
 $('icBell').classList.toggle('dot',!!S.dot);
 $('vNotice').classList.toggle('off',!S.noticeOn);
 $('vTabs').innerHTML=S.tabs.split(',').map(function(t,i){t=t.trim();return t?'<span class="'+(i?'':'on')+'">'+esc(t)+'</span>':''}).join('');
 $('vPosts').innerHTML=S.items.map(function(it){var p=[it.t,it.c,it.a,it.tm,it.n,it.v];
  return '<div class="bd-post"><div class="bd-pt"><div><b>'+esc(p[0]||'')+'</b>'+(p[1]?'<span class="bd-chip">'+esc(p[1])+'</span>':'')+'</div><div class="bd-pm"><span>'+esc(p[2]||'')+'</span>'+(p[3]?'<i></i><span>'+esc(p[3])+'</span>':'')+'</div></div>'+
   '<div class="bd-pr"><span>'+I.cmt+esc(p[4]||'0')+'</span><span>'+I.eye+esc(p[5]||'0')+'</span></div></div>'}).join('');
 $('vHot').innerHTML=S.hot.split('\n').filter(function(l){return l.trim()}).map(function(l,i){return '<div class="bd-hot"><em class="'+(i<3?'top':'')+'">'+(i+1)+'</em><span>'+esc(l.trim())+'</span></div>'}).join('');
 var me=Q('[data-av="me"]'),bi=Q('[data-av="board"]');
 me.style.backgroundImage=AV.me?'url("'+AV.me+'")':'';me.innerHTML=AV.me?'':I.avatar;
 bi.style.backgroundImage=AV.board?'url("'+AV.board+'")':'';bi.innerHTML=AV.board?'':I.mask;
 fit();save();
}
function Q(s){return document.querySelector(s)}
function fit(){var box=$('fit'),bd=$('bd'),s=box.clientWidth/1672;bd.style.transform='scale('+s+')';box.style.height=940*s+'px'}

var ALL=TXT.concat(['tabs','hot']);
/* 글 목록 편집 카드 */
function postList(){
 $('postList').innerHTML=S.items.map(function(it,i){var f=function(k,l){return '<label>'+l+'<input data-f="'+k+'" value="'+esc(it[k]||'')+'"></label>'};
  return '<div class="pe" data-i="'+i+'">'+f('t','제목')+'<div class="r2">'+f('c','말머리')+f('a','작성자')+'</div><div class="r2">'+f('tm','시간')+f('n','댓글 수')+'</div><div class="r2">'+f('v','조회수')+'<span></span></div>'+
   '<div class="ops"><button type="button" class="xb" data-a="u">↑</button><button type="button" class="xb" data-a="d">↓</button><button type="button" class="xb" data-a="x">✕ 삭제</button></div></div>'}).join('');
}
$('postList').addEventListener('input',function(e){var pe=e.target.closest('.pe'),f=e.target.dataset.f;if(!pe||!f)return;S.items[+pe.dataset.i][f]=e.target.value;render()});
$('postList').addEventListener('click',function(e){var b=e.target.closest('[data-a]'),pe=e.target.closest('.pe');if(!b||!pe)return;var i=+pe.dataset.i,a=b.dataset.a;
 if(a==='x')S.items.splice(i,1);else{var k=a==='u'?i-1:i+1;if(k<0||k>=S.items.length)return;var t=S.items[i];S.items[i]=S.items[k];S.items[k]=t}postList();render()});
$('addPost').onclick=function(){S.items.push({t:'새 게시글',c:'잡담',a:'익명 '+(1000+Math.floor(Math.random()*9000)),tm:'방금 전',n:'0',v:'0'});postList();render();var c=$('postList').lastElementChild;c.scrollIntoView({block:'center'});c.querySelector('input').select()};
ALL.forEach(function(k){var f=$('f_'+k);f.addEventListener('input',function(){S[k]=f.value;render()})});
['dot','noticeOn'].forEach(function(k){$('f_'+k).addEventListener('change',function(){S[k]=this.checked;render()})});
QA('.bd [data-k]').forEach(function(e){
 var k=e.getAttribute('data-k');
 e.style.setProperty('font-size',getComputedStyle(e).fontSize,'important'); // 공통 스크립트의 16px 고정 막기
 e.contentEditable='true';e.spellcheck=false;
 e.addEventListener('input',function(){S[k]=e.innerText.replace(/\n/g,' ');$('f_'+k).value=S[k];save()});
 e.addEventListener('keydown',function(ev){if(ev.key==='Enter'){ev.preventDefault();e.blur()}});
 e.addEventListener('paste',function(ev){ev.preventDefault();document.execCommand('insertText',false,(ev.clipboardData||window.clipboardData).getData('text/plain').replace(/\s*\n\s*/g,' '))});
 e.addEventListener('blur',function(){e.textContent=S[k]});
});
/* 사진 */
function setPhoto(key,file){
 if(!file){delete AV[key];render();return}
 if(!/^image\//.test(file.type))return;
 var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){
  var c=document.createElement('canvas'),s=Math.min(1,300/Math.min(im.width,im.height));
  c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);
  AV[key]=c.toDataURL('image/jpeg',.9);render()};im.src=r.result};r.readAsDataURL(file);
}
['me','board'].forEach(function(k){var f=$('f_'+k);f.addEventListener('change',function(){setPhoto(k,f.files&&f.files[0])});
 Q('[data-av="'+k+'"]').addEventListener('click',function(){f.click()})});
document.addEventListener('paste',function(e){var it=[].slice.call((e.clipboardData||{}).items||[]).filter(function(x){return x.kind==='file'&&/^image\//.test(x.type)})[0];if(!it)return;e.preventDefault();setPhoto('me',it.getAsFile())});

function load(st){
 S=JSON.parse(JSON.stringify(DEF));AV={};
 if(st){for(var k in st.S)if(k in DEF)S[k]=st.S[k];AV=st.AV||{}}
 if(st&&st.S&&!st.S.items&&typeof st.S.posts==='string')S.items=st.S.posts.split('\n').filter(function(l){return l.trim()}).map(function(l){var p=l.split('|').map(function(x){return x.trim()});return{t:p[0]||'',c:p[1]||'',a:p[2]||'',tm:p[3]||'',n:p[4]||'',v:p[5]||''}}); // 예전 줄 글 저장본 옮기기
 postList();
 ALL.forEach(function(k){$('f_'+k).value=S[k]});$('f_dot').checked=!!S.dot;$('f_noticeOn').checked=!!S.noticeOn;render();
}
$('reset').onclick=function(){if(confirm('처음 내용으로 되돌릴까요? (넣은 사진도 지워져요)'))load(null)};
$('pvBtn').onclick=function(){var on=document.body.classList.toggle('pvmode');this.textContent=on?'편집 모드':'미리보기 모드';setTimeout(fit,0)};
$('savePng').onclick=function(){
 var bd=$('bd'),old=bd.style.transform;
 if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
 bd.style.transform='none';bd.classList.add('exporting');
 html2canvas(bd,{scale:2,backgroundColor:'#111925',useCORS:true,width:1672,height:940}).then(function(c){
  bd.style.transform=old;bd.classList.remove('exporting');
  var a=document.createElement('a');a.download='snet-board.png';a.href=c.toDataURL('image/png');a.click();
 }).catch(function(){bd.style.transform=old;bd.classList.remove('exporting')});
};
window.addEventListener('resize',fit);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
load(null);
var done=false,fin=function(st){if(done)return;done=true;if(st)load(st);ready=true};
setTimeout(function(){fin(null)},1500);
idb('readonly',function(os){var g=os.get('state');g.onsuccess=function(){fin(g.result)};g.onerror=function(){fin(null)}});
})();

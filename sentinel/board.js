(function(){
var $=function(i){return document.getElementById(i)},QA=function(s){return [].slice.call(document.querySelectorAll(s))},I=window.SNI;
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var DEF={
 app:'SNET',appSub:'Sentinel Network',search:'게시글 검색 (제목, 내용, 태그)',st1:'연결됨',st2:'암호화 통신 활성화',
 title:'익명게시판',desc:'소속·계급과 무관하게 익명으로 자유롭게 이야기할 수 있는 공간입니다.',write:'글쓰기',dot:true,
 tabs:'전체, 잡담, 고민, 질문, 정보공유, 후기, 기타',sort:'최신순',
 noticeOn:true,noticeT:'[안내] 익명게시판 이용 수칙 (필독)',noticeChip:'공지',noticeBy:'관리자',noticeDate:'12.01',
 posts:'방금 훈련장에서 본 거 진짜였나...? | 잡담 | 익명 8921 | 방금 전 | 24 | 317\n가이드랑 매칭됐는데 너무 어색함... | 고민 | 익명 7740 | 5분 전 | 37 | 402\n센티넬 각성 후 체감 변화 질문 | 질문 | 익명 6613 | 18분 전 | 12 | 189\n이번 순환 배치 좀 심하지 않나요 | 잡담 | 익명 9034 | 27분 전 | 56 | 891\n집중 안정화에 도움됐던 방법 공유 | 정보공유 | 익명 4187 | 36분 전 | 29 | 633\n가이드 향수 추천 좀 | 기타 | 익명 3320 | 48분 전 | 18 | 215\n이번 작전 참여한 사람... 후기 좀 | 후기 | 익명 7751 | 1시간 전 | 41 | 1,204',
 hotT:'실시간 인기글',hot:'가이드랑 매칭됐는데 너무 어색함...\n이번 순환 배치 좀 심하지 않나요\n집중 안정화에 도움됐던 방법 공유\n방금 훈련장에서 본 거 진짜였나...?\n센티넬 각성 후 체감 변화 질문',
 tagT:'인기 태그',tags:'가이드 각성 매칭 훈련 안정화 배치 향수 작전 후기'
};
var TXT=['app','appSub','search','st1','st2','title','desc','write','sort','noticeT','noticeChip','noticeBy','noticeDate','hotT','tagT'];
var S={},AV={},ready=false,saveT=null;
function idb(mode,fn){try{var r=indexedDB.open('editsoceur-snet-board',1);r.onupgradeneeded=function(){r.result.createObjectStore('kv')};r.onsuccess=function(){try{fn(r.result.transaction('kv',mode).objectStore('kv'))}catch(e){}}}catch(e){}}
function save(){if(!ready)return;clearTimeout(saveT);saveT=setTimeout(function(){idb('readwrite',function(os){os.put({S:S,AV:AV},'state')})},400)}

$('icShield').innerHTML=I.shield;$('icLock').innerHTML=I.lock;$('icSearch').innerHTML=I.search;$('icBell').innerHTML=I.bell;
$('icPen').innerHTML=I.pen;$('icChev').innerHTML=I.chev;$('icPin').innerHTML=I.pin;$('icFlame').innerHTML=I.flame;$('icTag').innerHTML=I.tag;
$('vMenu').innerHTML=[['msg','메시지'],['users','팀 채널'],['mega','공지'],['file','파일'],['msg','익명게시판',1],['user','프로필'],['gear','설정']].map(function(m){return '<a class="'+(m[2]?'on':'')+'">'+I[m[0]]+'<span>'+m[1]+'</span></a>'}).join('');

function render(){
 TXT.forEach(function(k){QA('.bd [data-k="'+k+'"]').forEach(function(e){if(e!==document.activeElement)e.textContent=S[k]})});
 $('icBell').classList.toggle('dot',!!S.dot);
 $('vNotice').classList.toggle('off',!S.noticeOn);
 $('vTabs').innerHTML=S.tabs.split(',').map(function(t,i){t=t.trim();return t?'<span class="'+(i?'':'on')+'">'+esc(t)+'</span>':''}).join('');
 $('vPosts').innerHTML=S.posts.split('\n').filter(function(l){return l.trim()}).map(function(l){var p=l.split('|').map(function(x){return x.trim()});
  return '<div class="bd-post"><div class="bd-pt"><div><b>'+esc(p[0]||'')+'</b>'+(p[1]?'<span class="bd-chip">'+esc(p[1])+'</span>':'')+'</div><div class="bd-pm"><span>'+esc(p[2]||'')+'</span>'+(p[3]?'<i></i><span>'+esc(p[3])+'</span>':'')+'</div></div>'+
   '<div class="bd-pr"><span>'+I.cmt+esc(p[4]||'0')+'</span><span>'+I.eye+esc(p[5]||'0')+'</span></div></div>'}).join('');
 $('vHot').innerHTML=S.hot.split('\n').filter(function(l){return l.trim()}).map(function(l,i){return '<div class="bd-hot"><em class="'+(i<3?'top':'')+'">'+(i+1)+'</em><span>'+esc(l.trim())+'</span></div>'}).join('');
 $('vTags').innerHTML=S.tags.split(/\s+/).filter(Boolean).map(function(t){return '<span>#'+esc(t.replace(/^#/,''))+'</span>'}).join('');
 var me=Q('[data-av="me"]'),bi=Q('[data-av="board"]');
 me.style.backgroundImage=AV.me?'url("'+AV.me+'")':'';me.innerHTML=AV.me?'':I.avatar;
 bi.style.backgroundImage=AV.board?'url("'+AV.board+'")':'';bi.innerHTML=AV.board?'':I.mask;
 fit();save();
}
function Q(s){return document.querySelector(s)}
function fit(){var box=$('fit'),bd=$('bd'),s=box.clientWidth/1672;bd.style.transform='scale('+s+')';box.style.height=940*s+'px'}

var ALL=TXT.concat(['tabs','posts','hot','tags']);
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

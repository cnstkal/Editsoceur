(function(){
var $=function(i){return document.getElementById(i)},Q=function(s){return document.querySelector(s)},QA=function(s){return [].slice.call(document.querySelectorAll(s))},I=window.SNI;
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var DEF={
 app:'SNET',appSub:'Sentinel Network',search:'게시글 검색 (제목, 내용, 태그)',st1:'연결됨',st2:'암호화 통신 활성화',dot:true,
 board:'익명게시판',cat:'고민',title:'가이드랑 매칭됐는데 너무 어색함...',author:'익명 7740',date:'2026.12.20 14:27',views:'조회 402',
 body:'이번에 처음으로 가이드랑 정식 매칭됐는데...\n훈련장에서는 괜찮았는데 막상 일상에서 계속 같이 있자니까 너무 어색해.\n가이드 쪽은 되게 편하게 대해주려고 하는 것 같은데 괜히 내가 거리 두는 느낌이라 미안하기도 하고...\n다들 처음엔 이런 거 좀 겪었어?\n어떻게 하면 조금이라도 자연스러워질 수 있을까...',
 tags:'가이드 매칭 적응 고민',up:'추천 56',down:'비추천 2',cmtBtn:'댓글 37',share:'공유',
 cmtT:'댓글 37',sort:'최신순',ph:'익명으로 댓글을 입력하세요...',reg:'등록',
 cms:[{a:'익명 8812',tm:'14:31',l:'32',x:'처음엔 다 그래. 특히 가이드가 먼저 편하게 다가오면 더 어색할 수 있음...\n시간 좀 지나면 자연스러워지니까 너무 부담 갖지 마.'},{a:'익명 6637',tm:'14:34',l:'18',x:'난 오히려 의식 안 하고 지내려고 했더니 더 빨리 편해졌어.\n훈련 외에 가벼운 얘기라도 자주 해봐. 식사나 휴식 시간에.'},{a:'익명 9021',tm:'14:39',l:'7',x:'가이드마다 워낙 성향이 다르긴 한데,\n혹시 너 긴장하면 반응이 좀 예민하게 나오는 편이야?\n그럼 가이드가 그것까지 신경 쓰고 더 조심스러워할 수도 있어.'}],
 hotT:'이 게시판의 인기글',hot:'이번 순환 배치 좀 심하지 않나요\n센티넬 각성 후 체감 변화 질문\n가이드 향수 추천 좀\n방금 훈련장에서 본 거 진짜였나...?\n매칭 후 동거 관련 조언',
};
var TXT=['app','appSub','search','st1','st2','board','cat','title','author','date','views','body','up','down','cmtBtn','share','cmtT','sort','ph','reg','hotT'];
var S={},AV={},ready=false,saveT=null;
function idb(mode,fn){try{var r=indexedDB.open('editsoceur-snet-post',1);r.onupgradeneeded=function(){r.result.createObjectStore('kv')};r.onsuccess=function(){try{fn(r.result.transaction('kv',mode).objectStore('kv'))}catch(e){}}}catch(e){}}
function save(){if(!ready)return;clearTimeout(saveT);saveT=setTimeout(function(){idb('readwrite',function(os){os.put({S:S,AV:AV},'state')})},400)}
var ic={icShield:'shield',icLock:'lock',icSearch:'search',icBell:'bell',icBack:'back',icChr:'chr',icBm:'bmark',icMore:'hmore',icUp:'up',icDn:'dn',icCmt:'cmt',icShare:'share',icChev:'chev',icImg:'img',icFlame:'flame'};
for(var k in ic)$(k).innerHTML=I[ic[k]];
$('vMenu').innerHTML=[['msg','메시지'],['users','팀 채널'],['mega','공지'],['file','파일'],['msg','익명게시판',1],['user','프로필'],['gear','설정']].map(function(m){return '<a class="'+(m[2]?'on':'')+'">'+I[m[0]]+'<span>'+m[1]+'</span></a>'}).join('');
function anon(){return AV.anon?'':I.mask}
function avStyle(){return AV.anon?' style="background-image:url(&quot;'+AV.anon+'&quot;)"':''}
function lines(t){return t.split('\n').filter(function(l){return l.trim()})}
function render(){
 TXT.forEach(function(k){QA('.bd [data-k="'+k+'"]').forEach(function(e){if(e!==document.activeElement)e.textContent=S[k]})});
 QA('.bd [data-k="cat2"]').forEach(function(e){e.textContent=S.cat});
 $('icBell').classList.toggle('dot',!!S.dot);
 $('vTags').innerHTML=S.tags.split(/\s+/).filter(Boolean).map(function(t){return '<span>#'+esc(t.replace(/^#/,''))+'</span>'}).join('');
 $('vCm').innerHTML=S.cms.map(function(c){
  return '<div class="pd-c"><div class="pd-av"'+avStyle()+'>'+anon()+'</div><div class="pd-cb"><div class="pd-cn">'+esc(c.a)+'<span>'+esc(c.tm)+'</span></div><div class="pd-ct">'+esc(c.x)+'</div></div>'+
   '<span class="pd-cmore">'+I.hmore+'</span><div class="pd-cr"><span>'+I.reply+'답글</span><span>'+I.up+esc(c.l||'0')+'</span></div></div>'}).join('');
 cmEditor();
 $('vHot').innerHTML=lines(S.hot).map(function(l,i){return '<div class="bd-hot"><em class="'+(i<3?'top':'')+'">'+(i+1)+'</em><span>'+esc(l.trim())+'</span></div>'}).join('');
 var me=Q('[data-av="me"]'),an=Q('[data-av="anon"]');
 me.style.backgroundImage=AV.me?'url("'+AV.me+'")':'';me.innerHTML=AV.me?'':I.avatar;
 an.style.backgroundImage=AV.anon?'url("'+AV.anon+'")':'';an.innerHTML=anon();
 fit();save();
}
function fit(){var box=$('fit'),bd=$('bd'),s=box.clientWidth/1672;bd.style.transform='scale('+s+')';box.style.height=941*s+'px'}
var ALL=TXT.concat(['tags','hot']);
/* 댓글 편집 카드: 댓글 하나 = 카드 하나 */
function cmEditor(){
 $('cmList').innerHTML=S.cms.map(function(c,i){var f=function(k,l){return '<label>'+l+'<input data-f="'+k+'" value="'+esc(c[k]||'')+'"></label>'};
  return '<div class="pe" data-i="'+i+'">'+f('a','작성자')+'<div class="r2">'+f('tm','시간')+f('l','좋아요')+'</div><label>내용<textarea rows="3" data-f="x">'+esc(c.x||'')+'</textarea></label>'+
   '<div class="ops"><button type="button" class="xb" data-a="u">↑</button><button type="button" class="xb" data-a="d">↓</button><button type="button" class="xb" data-a="x">✕ 삭제</button></div></div>'}).join('');
}
$('cmList').addEventListener('input',function(e){var pe=e.target.closest('.pe'),f=e.target.dataset.f;if(!pe||!f)return;S.cms[+pe.dataset.i][f]=e.target.value;render()});
$('cmList').addEventListener('click',function(e){var b=e.target.closest('[data-a]'),pe=e.target.closest('.pe');if(!b||!pe)return;var i=+pe.dataset.i,a=b.dataset.a;
 if(a==='x')S.cms.splice(i,1);else{var k=a==='u'?i-1:i+1;if(k<0||k>=S.cms.length)return;var t=S.cms[i];S.cms[i]=S.cms[k];S.cms[k]=t}cmEditor();render()});
$('addCm').onclick=function(){S.cms.push({a:'익명 '+(1000+Math.floor(Math.random()*9000)),tm:'방금 전',l:'0',x:'새 댓글'});cmEditor();render();var c=$('cmList').lastElementChild;c.scrollIntoView({block:'center'});c.querySelector('input').select()};
ALL.forEach(function(k){var f=$('f_'+k);f.addEventListener('input',function(){S[k]=f.value;render()})});
$('f_dot').addEventListener('change',function(){S.dot=this.checked;render()});
QA('.bd [data-k]').forEach(function(e){
 var k=e.getAttribute('data-k'),ml=e.hasAttribute('data-ml');if(k==='cat2')k='cat';
 e.style.setProperty('font-size',getComputedStyle(e).fontSize,'important'); // 공통 스크립트의 16px 고정 막기
 e.contentEditable=ml?'plaintext-only':'true';if(ml&&e.contentEditable!=='plaintext-only')e.contentEditable='true';e.spellcheck=false;
 e.addEventListener('input',function(){S[k]=ml?e.innerText.replace(/\n$/,''):e.innerText.replace(/\n/g,' ');$('f_'+k).value=S[k];if(k==='cat')QA('.bd [data-k="cat"],.bd [data-k="cat2"]').forEach(function(o){if(o!==e)o.textContent=S.cat});save()});
 e.addEventListener('keydown',function(ev){if(ev.key==='Enter'&&!ml){ev.preventDefault();e.blur()}});
 e.addEventListener('paste',function(ev){ev.preventDefault();var t=(ev.clipboardData||window.clipboardData).getData('text/plain');document.execCommand('insertText',false,ml?t:t.replace(/\s*\n\s*/g,' '))});
 e.addEventListener('blur',function(){e.textContent=S[k]});
});
function setPhoto(key,file){
 if(!file){delete AV[key];render();return}
 if(!/^image\//.test(file.type))return;
 var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){
  var c=document.createElement('canvas'),s=Math.min(1,300/Math.min(im.width,im.height));
  c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);
  AV[key]=c.toDataURL('image/jpeg',.9);render()};im.src=r.result};r.readAsDataURL(file);
}
['me','anon'].forEach(function(k){var f=$('f_'+k);f.addEventListener('change',function(){setPhoto(k,f.files&&f.files[0])});
 Q('[data-av="'+k+'"]').addEventListener('click',function(){f.click()})});
document.addEventListener('paste',function(e){if(e.target.closest&&e.target.closest('[contenteditable]'))return;var it=[].slice.call((e.clipboardData||{}).items||[]).filter(function(x){return x.kind==='file'&&/^image\//.test(x.type)})[0];if(!it)return;e.preventDefault();setPhoto('me',it.getAsFile())});
function load(st){
 S=JSON.parse(JSON.stringify(DEF));AV={};
 if(st){for(var k in st.S)if(k in DEF)S[k]=st.S[k];AV=st.AV||{}}
 if(st&&st.S&&!st.S.cms&&typeof st.S.cm==='string')S.cms=st.S.cm.split(/\n\s*\n/).filter(function(b){return b.trim()}).map(function(b){var ls=b.trim().split('\n'),h=ls[0].split('|').map(function(x){return x.trim()});return{a:h[0]||'',tm:h[1]||'',l:h[2]||'0',x:ls.slice(1).join('\n')}}); // 예전 글 형식 옮기기
 ALL.forEach(function(k){$('f_'+k).value=S[k]});$('f_dot').checked=!!S.dot;render();
}
$('reset').onclick=function(){if(confirm('처음 내용으로 되돌릴까요? (넣은 사진도 지워져요)'))load(null)};
$('pvBtn').onclick=function(){var on=document.body.classList.toggle('pvmode');this.textContent=on?'편집 모드':'미리보기 모드';setTimeout(fit,0)};
$('savePng').onclick=function(){
 var bd=$('bd'),old=bd.style.transform;
 if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
 bd.style.transform='none';bd.classList.add('exporting');
 html2canvas(bd,{scale:2,backgroundColor:'#111925',useCORS:true,width:1672,height:941}).then(function(c){
  bd.style.transform=old;bd.classList.remove('exporting');
  var a=document.createElement('a');a.download='snet-post.png';a.href=c.toDataURL('image/png');a.click();
 }).catch(function(){bd.style.transform=old;bd.classList.remove('exporting')});
};
window.addEventListener('resize',fit);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
load(null);
var done=false,fin=function(st){if(done)return;done=true;if(st)load(st);ready=true};
setTimeout(function(){fin(null)},1500);
idb('readonly',function(os){var g=os.get('state');g.onsuccess=function(){fin(g.result)};g.onerror=function(){fin(null)}});
})();

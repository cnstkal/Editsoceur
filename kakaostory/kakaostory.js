(function(){
var $=function(i){return document.getElementById(i)},KEY='kakaostory-v2',S;
var HEART='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21 3.8 13.1C1.4 10.8 2.2 6 6 4.9c2.4-.7 4.6.4 6 2.4 1.4-2 3.6-3.1 6-2.4 3.8 1.1 4.6 5.9 2.2 8.2z" fill="currentColor"/></svg>';
var BUBBLE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4.5h16a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5h-9l-4.5 3.5V17.5H4A1.5 1.5 0 0 1 2.5 16V6A1.5 1.5 0 0 1 4 4.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
function clone(o){return JSON.parse(JSON.stringify(o))}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;')}
function newPost(){return {nm:'김영우',tm:'방금 전',x:'',av:'',im:'',lk:'0',cm:'0'}}
var DEF={r:'916',posts:[{nm:'김영우',tm:'19분 전',x:'10주년 지현이의 생일 파티!!\n"지현아, 생일 축하해^^"',av:'',im:'',lk:'23',cm:'19'}]};
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function applyRatio(){
document.querySelector('.phone').setAttribute('data-r',S.r);
var w=S.r==='169';$('kf').classList.toggle('wide',w);if(window.EWide)EWide.set('#kf',w?'16:9':'9:16');
$('ratio').value=S.r}
function feed(){
var h='';
S.posts.forEach(function(p){
var av=p.av?' style="background-image:url(\''+esc(p.av)+'\')"':'';
h+='<div class="pc"><div class="ph"><i class="av"'+av+'>'+(p.av?'':esc(p.nm.charAt(0)))+'</i><div><b>'+esc(p.nm)+'</b><small>'+esc(p.tm)+'</small></div></div>'
+'<p>'+esc(p.x)+'</p>'
+(p.im?'<div class="im" style="background-image:url(\''+esc(p.im)+'\')"></div>':'')
+'<div class="rc"><span class="lk">'+HEART+esc(p.lk)+'</span><span class="cm">'+BUBBLE+esc(p.cm)+'</span><span>공유하기</span></div></div>';
});
$('kFeed').innerHTML=h}
function editor(){
var h='';
S.posts.forEach(function(p,i){
h+='<div class="pcard"><div class="pch"><b>게시글 '+(i+1)+'</b>'+(S.posts.length>1?'<button type="button" class="xb" data-del="'+i+'">삭제</button>':'')+'</div>'
+'<div class="row2"><label>이름<input data-i="'+i+'" data-k="nm"></label><label>게시 시간<input data-i="'+i+'" data-k="tm"></label></div>'
+'<label>본문<textarea rows="4" data-i="'+i+'" data-k="x"></textarea></label>'
+'<label>본문 첨부 사진<input type="file" accept="image/*" data-i="'+i+'" data-f="im"></label>'
+(p.im?'<button type="button" class="ghost" data-clear="im" data-i="'+i+'">첨부 사진 삭제</button>':'')
+'<label>프로필 사진<input type="file" accept="image/*" data-i="'+i+'" data-f="av"></label>'
+'<div class="row2"><label>좋아요 수<input data-i="'+i+'" data-k="lk"></label><label>댓글 수<input data-i="'+i+'" data-k="cm"></label></div>'
+'</div>';
});
$('posts').innerHTML=h;
S.posts.forEach(function(p,i){['nm','tm','x','lk','cm'].forEach(function(k){
var el=$('posts').querySelector('[data-i="'+i+'"][data-k="'+k+'"]');if(el)el.value=p[k]})})}
function render(){applyRatio();feed()}
function load(reset){if(reset)try{localStorage.removeItem(KEY)}catch(e){}
try{var v=!reset&&localStorage.getItem(KEY);S=v?JSON.parse(v):clone(DEF)}catch(e){S=clone(DEF)}
if(!S.posts||!S.posts.length)S=clone(DEF);
render();editor()}
$('posts').addEventListener('input',function(e){var t=e.target,i=t.getAttribute('data-i'),k=t.getAttribute('data-k');if(i==null||!k)return;S.posts[+i][k]=t.value;save();feed()});
$('posts').addEventListener('change',function(e){var t=e.target,i=t.getAttribute('data-i'),f=t.getAttribute('data-f');if(!f||i==null)return;var file=t.files[0];if(!file)return;
var r=new FileReader();r.onload=function(){S.posts[+i][f]=r.result;save();render();editor()};r.readAsDataURL(file)});
$('posts').addEventListener('click',function(e){var t=e.target.closest('button');if(!t)return;
if(t.hasAttribute('data-del')){S.posts.splice(+t.getAttribute('data-del'),1)}
else if(t.hasAttribute('data-clear')){S.posts[+t.getAttribute('data-i')][t.getAttribute('data-clear')]=''}
else return;
save();render();editor()});
$('addPost').onclick=function(){S.posts.push(newPost());save();render();editor()};
$('ratio').onchange=function(){S.r=this.value;save();applyRatio()};
$('reset').onclick=function(){load(true)};
$('savePng').onclick=function(){var b=this,t=b.textContent;b.disabled=true;b.textContent='저장 중...';
var rz=window.EWide?EWide.unzoom($('kf')):function(){};
html2canvas($('kf'),{scale:6,useCORS:true,backgroundColor:'#fff',logging:false}).finally(rz).then(function(c){
c.toBlob(function(bl){var a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='kakaostory.png';document.body.appendChild(a);a.click();a.remove();b.disabled=false;b.textContent=t})
}).catch(function(){b.disabled=false;b.textContent=t;alert('PNG 저장 실패')})};
var tb=document.querySelectorAll('.ps-seg button'),pn=document.querySelectorAll('.ps-pn');
tb.forEach(function(b,i){b.onclick=function(){tb.forEach(function(x,k){x.classList.toggle('on',k===i);pn[k].hidden=k!==i})}});
load(false);
})();

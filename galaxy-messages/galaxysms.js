(function(){
var $=function(i){return document.getElementById(i)},STORE='galaxysms-v1',S;
var DEF={nm:'김서은',tm:'12:45',bat:'80',av:'',ratio:'9:16',m:[
{s:0,x:'어제 진짜 재밌었어',t:'',l:'11월 26일 금요일'},
{s:0,x:'오랜만에 얼굴 보니까 너무 좋다',t:'12:34'},
{s:1,x:'그러게 얼마만에 보는거야~\n근처에 사니까 이제라도 자주 보자',t:'12:39',l:''},
{s:0,x:'좋아~ 그래보자',t:'12:40'}]};
function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function save(){try{localStorage.setItem(STORE,JSON.stringify(S))}catch(e){}}
function render(){
$('gN').textContent=S.nm;
var a=$('gAv');a.style.backgroundImage=S.av?"url('"+S.av+"')":'';a.textContent=S.av?'':S.nm.charAt(0);
var h='';S.m.forEach(function(x,i){var n=S.m[i+1],e=!n||+n.s!==+x.s||n.l;
if(x.l)h+='<div class="dd">'+esc(x.l)+'</div>';
h+='<div class="rw '+(+x.s?'r':'l')+(e?' e':'')+'"><div class="bb">'+(x.img?'<img src="'+x.img+'" alt="" style="display:block;max-width:100%;border-radius:2.4cqw">':'')+esc(x.x)+'</div>'+(x.t?'<span class="tt">'+esc(x.t)+'</span>':'')+'</div>'});
$('gL').innerHTML=h}
function list(){var h='';S.m.forEach(function(x,i){
h+='<div class="mc" data-i="'+i+'"><div class="row"><label>보낸 사람<select data-f="s"><option value="0"'+(+x.s?'':' selected')+'>상대</option><option value="1"'+(+x.s?' selected':'')+'>나</option></select></label><label>시간<input data-f="t" value="'+esc(x.t)+'"></label></div><label>날짜 라벨(위에 표시)<input data-f="l" value="'+esc(x.l)+'"></label><textarea data-f="x" rows="3">'+esc(x.x)+'</textarea><label class="file">사진 첨부<input type="file" accept="image/*" data-f="img"></label>'+(x.img?'<button type="button" class="mb" data-a="ci">사진 삭제</button>':'')+'<div class="row"><button type="button" class="mb" data-a="u">↑</button><button type="button" class="mb" data-a="d">↓</button><button type="button" class="mb" data-a="x">✕</button></div></div>'});
$('mlist').innerHTML=h}
function set(){$('iN').value=S.nm;$('iR').value=S.ratio||'9:16';applyRatio()}
function applyRatio(){var w=(S.ratio==='16:9');document.querySelector('.phone').classList.toggle('wide',w)}
function load(r){if(r)try{localStorage.removeItem(STORE)}catch(e){}
try{var v=!r&&localStorage.getItem(STORE);S=v?JSON.parse(v):JSON.parse(JSON.stringify(DEF));if(!Array.isArray(S.m))throw 0}catch(e){S=JSON.parse(JSON.stringify(DEF))}
set();list();render()}
[['iN','nm']].forEach(function(p){$(p[0]).addEventListener('input',function(){S[p[1]]=this.value;save();render()})});
$('iR').addEventListener('change',function(){S.ratio=this.value;save();applyRatio()});
$('iAv').addEventListener('change',function(e){var f=e.target.files[0];if(!f)return;var r=new FileReader();r.onload=function(){S.av=r.result;save();render()};r.readAsDataURL(f)});
var L=$('mlist'),ix=function(e){return +e.target.closest('.mc').dataset.i};
L.addEventListener('input',function(e){var f=e.target.dataset.f;if(!f)return;S.m[ix(e)][f]=f==='s'?+e.target.value:e.target.value;save();render()});
L.addEventListener('change',function(e){if(e.target.dataset.f==='img'){var g=e.target.files[0];if(g){var r2=new FileReader();r2.onload=function(){S.m[ix(e)].img=r2.result;save();list();render()};r2.readAsDataURL(g)}return}if(e.target.dataset.f==='s'){S.m[ix(e)].s=+e.target.value;save();render()}});
L.addEventListener('click',function(e){var a=e.target.dataset.a;if(!a)return;var i=ix(e),m=S.m,t;
if(a==='ci')delete m[i].img;else if(a==='x')m.splice(i,1);else if(a==='u'&&i>0){t=m[i];m[i]=m[i-1];m[i-1]=t}else if(a==='d'&&i<m.length-1){t=m[i];m[i]=m[i+1];m[i+1]=t}
save();list();render()});
$('addM').onclick=function(){var l=S.m[S.m.length-1];S.m.push({s:l?+l.s:0,x:'새 메시지',t:'',l:''});save();list();render()};
$('reset').onclick=function(){load(true)};
$('savePng').onclick=function(){var b=this,t=b.textContent;b.disabled=true;b.textContent='저장 중...';
html2canvas($('gf'),{scale:6,useCORS:true,backgroundColor:'#fff',logging:false}).then(function(c){
c.toBlob(function(bl){var a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='galaxysms.png';document.body.appendChild(a);a.click();a.remove();b.disabled=false;b.textContent=t})
}).catch(function(){b.disabled=false;b.textContent=t;alert('PNG 저장 실패')})};
var tb=document.querySelectorAll('.ps-seg button'),pn=document.querySelectorAll('.ps-pn');
tb.forEach(function(b,i){b.onclick=function(){tb.forEach(function(x,k){x.classList.toggle('on',k===i);pn[k].hidden=k!==i})}});
load(false);
})();

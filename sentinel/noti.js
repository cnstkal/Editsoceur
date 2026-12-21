(function(){
var $=function(i){return document.getElementById(i)},QA=function(s){return [].slice.call(document.querySelectorAll(s))};
var DEF={time:'지금',title:'제3작전팀(팀 채팅)',msg:'오후 작전 관련 공지 확인 부탁드립니다.',op:100};
var TXT=['time','title','msg'];
var S={},IC=null,ready=false,saveT=null;
function idb(mode,fn){try{var r=indexedDB.open('editsoceur-sentinel-noti',1);r.onupgradeneeded=function(){r.result.createObjectStore('kv')};r.onsuccess=function(){try{fn(r.result.transaction('kv',mode).objectStore('kv'))}catch(e){}}}catch(e){}}
function save(){if(!ready)return;clearTimeout(saveT);saveT=setTimeout(function(){idb('readwrite',function(os){os.put({S:S,IC:IC},'state')})},400)}
function render(){
 TXT.forEach(function(k){QA('.nt [data-k="'+k+'"]').forEach(function(e){if(e!==document.activeElement)e.textContent=S[k]})});
 var ic=$('icon');ic.classList.toggle('has',!!IC);ic.style.backgroundImage=IC?'url("'+IC+'")':'';
 $('nt').style.setProperty('--a',S.op/100);$('o_op').textContent=S.op+'%';
 fit();save();
}
function fit(){var box=$('fit'),cv=$('cv'),s=box.clientWidth/1400;cv.style.transform='scale('+s+')';box.style.height=380*s+'px'}
TXT.forEach(function(k){var f=$('f_'+k);f.addEventListener('input',function(){S[k]=f.value;render()})});
$('f_op').addEventListener('input',function(){S.op=+this.value;render()});
QA('.nt [data-k]').forEach(function(e){
 var k=e.getAttribute('data-k');
 e.style.setProperty('font-size',getComputedStyle(e).fontSize,'important'); // 공통 스크립트의 16px 고정 막기
 e.contentEditable='true';e.spellcheck=false;
 e.addEventListener('input',function(){S[k]=e.innerText.replace(/\n/g,' ');$('f_'+k).value=S[k];save()});
 e.addEventListener('keydown',function(ev){if(ev.key==='Enter'){ev.preventDefault();e.blur()}});
 e.addEventListener('paste',function(ev){ev.preventDefault();document.execCommand('insertText',false,(ev.clipboardData||window.clipboardData).getData('text/plain').replace(/\s*\n\s*/g,' '))});
 e.addEventListener('blur',function(){e.textContent=S[k];render()});
});
function setIcon(file){
 if(!file){IC=null;render();return}
 if(!/^image\//.test(file.type))return;
 var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){
  var c=document.createElement('canvas'),s=Math.min(1,500/Math.min(im.width,im.height));
  c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);
  IC=c.toDataURL('image/png');render()};im.src=r.result};r.readAsDataURL(file);
}
$('f_icon').addEventListener('change',function(){setIcon(this.files&&this.files[0])});
$('icon').addEventListener('click',function(e){if(e.target.closest('[data-k]'))return;$('f_icon').click()});
document.addEventListener('paste',function(e){if(e.target.closest&&e.target.closest('[contenteditable],input,textarea'))return;var it=[].slice.call((e.clipboardData||{}).items||[]).filter(function(x){return x.kind==='file'&&/^image\//.test(x.type)})[0];if(!it)return;e.preventDefault();setIcon(it.getAsFile())});
function load(st){
 S=JSON.parse(JSON.stringify(DEF));IC=null;
 if(st){for(var k in st.S)if(k in DEF)S[k]=st.S[k];IC=st.IC||null}
 TXT.forEach(function(k){$('f_'+k).value=S[k]});$('f_op').value=S.op;render();
}
$('reset').onclick=function(){if(confirm('처음 내용으로 되돌릴까요? (넣은 사진도 지워져요)'))load(null)};
$('pvBtn').onclick=function(){var on=document.body.classList.toggle('pvmode');this.textContent=on?'편집 모드':'미리보기 모드';setTimeout(fit,0)};
function ell(e){ // html2canvas는 text-overflow:ellipsis를 못 그려서, 넘치는 글자를 직접 '…'으로 줄여 준다
 var full=e.textContent;if(e.scrollWidth<=e.clientWidth+1)return function(){};
 var lo=0,hi=full.length;
 while(lo<hi){var mid=Math.ceil((lo+hi)/2);e.textContent=full.slice(0,mid).replace(/\s+$/,'')+'…';if(e.scrollWidth<=e.clientWidth+1)lo=mid;else hi=mid-1}
 e.textContent=full.slice(0,lo).replace(/\s+$/,'')+'…';
 return function(){e.textContent=full};
}
$('savePng').onclick=function(){
 var cv=$('cv'),old=cv.style.transform;
 if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
 cv.style.transform='none';cv.classList.add('exporting');
 var undo=QA('.nt-msg,.nt-title b').map(ell);
 html2canvas(cv,{scale:2,backgroundColor:null,useCORS:true,width:1400,height:380}).then(function(c){
  undo.forEach(function(f){f()});cv.style.transform=old;cv.classList.remove('exporting');
  var a=document.createElement('a');a.download='sentinel-noti.png';a.href=c.toDataURL('image/png');a.click();
 }).catch(function(){undo.forEach(function(f){f()});cv.style.transform=old;cv.classList.remove('exporting')});
};
window.addEventListener('resize',fit);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
load(null);
var done=false,fin=function(st){if(done)return;done=true;if(st)load(st);ready=true};
setTimeout(function(){fin(null)},1500);
idb('readonly',function(os){var g=os.get('state');g.onsuccess=function(){fin(g.result)};g.onerror=function(){fin(null)}});
})();

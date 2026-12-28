/* 디스코드 편집칸 공용: 저장, 입력칸(data-k), 여러 카드 목록, 사진, 탭 */
window.DCED=function(o){
var $=function(i){return document.getElementById(i)},S;
function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function attr(x){return Object.keys(x).map(function(k){return ' data-'+k+'="'+esc(Array.isArray(x[k])?JSON.stringify(x[k]):x[k])+'"'}).join('')}
var K=[].slice.call(document.querySelectorAll('[data-k]')),lists=o.lists;
/* 사진을 많이 넣어도 남도록 IndexedDB 에 저장(안 되면 localStorage) */
var DB=null;
function open(cb){try{var r=indexedDB.open('editsoceur-discord',1);r.onupgradeneeded=function(){r.result.createObjectStore('kv')};r.onsuccess=function(){DB=r.result;cb()};r.onerror=function(){cb()}}catch(e){cb()}}
function old(){try{return JSON.parse(localStorage.getItem(o.store))}catch(e){return null}}
function read(cb){if(!DB)return cb(old());var r=DB.transaction('kv').objectStore('kv').get(o.store);r.onsuccess=function(){cb(r.result||old())};r.onerror=function(){cb(old())}}
function persist(){if(DB){var t=DB.transaction('kv','readwrite');t.objectStore('kv').put(S,o.store);t.oncomplete=function(){try{localStorage.removeItem(o.store)}catch(e){}};t.onerror=function(){console.warn('저장 실패',t.error)}}else try{localStorage.setItem(o.store,JSON.stringify(S))}catch(e){console.warn('저장 실패',e)}}
function render(){$('cap').innerHTML='<div id="set"'+K.map(function(e){return ' data-'+e.dataset.k+'="'+esc(S[e.dataset.k])+'"'}).join('')+'></div>'+Object.keys(lists).map(function(n){return '<ul id="d-'+n+'">'+S[n].map(function(x){return '<li'+attr(x)+'></li>'}).join('')+'</ul>'}).join('');persist()}
var ui={esc:esc,
 f:function(x,k,l){return '<label>'+l+'<input data-f="'+k+'" value="'+esc(x[k])+'"></label>'},
 ta:function(x,k,l){return '<label>'+l+'<textarea data-f="'+k+'" rows="3">'+esc(x[k])+'</textarea></label>'},
 sel:function(x,k,l,opts){return '<label>'+l+'<select data-f="'+k+'">'+opts.map(function(p){return '<option value="'+p[0]+'"'+(String(x[k])===p[0]?' selected':'')+'>'+p[1]+'</option>'}).join('')+'</select></label>'},
 pics:function(x,k,l){return (x[k]&&x[k].length?'<div class="ps-thumbs">'+x[k].map(function(u,i){return '<span><img src="'+u+'" alt=""><button type="button" data-rm="'+k+'" data-i2="'+i+'">✕</button></span>'}).join('')+'</div>':'')+'<label class="ps-addph" style="cursor:pointer">+ '+l+' (여러 장)<input type="file" accept="image/*" multiple hidden data-f="'+k+'"></label>'},
 sw:function(x,k,l){return '<label class="xk"><input type="checkbox" data-f="'+k+'"'+(x[k]?' checked':'')+'> '+l+'</label>'},
 pic:function(x,k,l){var v=x[k];return '<div class="upl" data-keep><div class="upl-th"><img alt=""'+(v?' src="'+v+'"':'')+'><span'+(v?' hidden':'')+'>없음</span></div><div class="upl-body"><span class="upl-label">'+l+'</span><b class="upl-name">'+(v?'넣은 사진':'선택된 파일 없음')+'</b><div class="upl-acts"><label class="upl-btn">변경<input type="file" accept="image/*" data-f="'+k+'"></label><button type="button" class="upl-del" data-clear="'+k+'">삭제</button></div></div></div>'}};
function cards(n){$('l-'+n).innerHTML=S[n].map(function(x,i){return '<div class="xc" data-i="'+i+'">'+lists[n].card(x,ui)+'<div class="ops"><button type="button" class="xb" data-a="u">↑</button><button type="button" class="xb" data-a="d">↓</button><button type="button" class="xb" data-a="x">✕ 삭제</button></div></div>'}).join('')}
function set(){K.forEach(function(e){e.value=S[e.dataset.k];if(e.tagName==='SELECT'&&e.selectedIndex<0)e.value=S[e.dataset.k]=e.options[0].value});Object.keys(lists).forEach(cards)}
function copy(v){return JSON.parse(JSON.stringify(v))}
function use(v){S=v||copy(o.def);
 /* 기본 테마는 라이트: 예전에 다크(기본)로 저장된 것도 한 번만 바꿈 */
 if(!S.lt){if(!S.th||S.th==='o')S.th='l';S.lt=1}
 /* 예전에 한 장만 넣던 사진은 목록으로 옮김 */
 (S.msg||[]).forEach(function(m){if(m.img){m.imgs=[m.img].concat(m.imgs||[]);m.img=''}});set();render()}
function shrink(f){return new Promise(function(ok){var u=URL.createObjectURL(f),im=new Image();im.onload=function(){var k=Math.min(1,900/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);var g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.86))};im.onerror=function(){ok('')};im.src=u})}
K.forEach(function(e){e.addEventListener('input',function(){S[e.dataset.k]=e.value;render()})});
Object.keys(lists).forEach(function(n){var again=function(f){return (lists[n].re||[]).indexOf(f)>=0},L=$('l-'+n),at=function(t){return S[n][+t.closest('.xc').dataset.i]};
 L.addEventListener('input',function(e){var t=e.target,f=t.dataset.f;if(!f||t.type==='checkbox'||t.type==='file')return;at(t)[f]=t.value;render()});
 L.addEventListener('change',function(e){var t=e.target,f=t.dataset.f;if(!f)return;var x=at(t);if(t.tagName==='SELECT'&&again(f)){x[f]=t.value;cards(n);render();return}if(t.type==='checkbox'){x[f]=t.checked?1:0;if(again(f))cards(n);render()}else if(t.type==='file'){if(t.multiple){var fs=[].slice.call(t.files);t.value='';Promise.all(fs.map(shrink)).then(function(us){x[f]=(x[f]||[]).concat(us.filter(Boolean));cards(n);render()})}else if(t.files[0])shrink(t.files[0]).then(function(u){x[f]=u;cards(n);render()})}});
 L.addEventListener('click',function(e){var a=e.target.dataset.a,cl=e.target.dataset.clear,rm=e.target.dataset.rm;if(rm){at(e.target)[rm].splice(+e.target.dataset.i2,1);cards(n);render();return}if(cl){at(e.target)[cl]='';cards(n);render();return}if(!a)return;var i=+e.target.closest('.xc').dataset.i,m=S[n],j=a==='u'?i-1:i+1;if(a==='x')m.splice(i,1);else{if(j<0||j>=m.length)return;var q=m[i];m[i]=m[j];m[j]=q}cards(n);render()});
 $('a-'+n).onclick=function(){S[n].push(JSON.parse(JSON.stringify(lists[n].add)));cards(n);render()}});
$('reset').onclick=function(){use(null)};
open(function(){read(use)});
};

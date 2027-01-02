(function(){
var $=function(i){return document.getElementById(i)};
var DEF={t:'보관함',n:'19,305개의 항목',tab:'0',cut:true,nav:true,r:'phone',cols:7,p:[],fav:{}};
var S,STORE='editsoceur-photos-v1';
var SRC={};                       // 사진 id -> 화면에 쓰는 blob URL
/* ---------- 저장: 메타데이터는 localStorage, 사진 원본은 IndexedDB ---------- */
function persist(){try{localStorage.setItem(STORE,JSON.stringify(S))}catch(e){console.warn('저장 실패',e)}}
function db(){return new Promise(function(ok,no){var r=indexedDB.open('editsoceur-photos-db',1);r.onupgradeneeded=function(){r.result.createObjectStore('imgs')};r.onsuccess=function(){ok(r.result)};r.onerror=function(){no(r.error)}})}
function idb(mode,fn){return db().then(function(d){return new Promise(function(ok,no){var t=d.transaction('imgs',mode),s=t.objectStore('imgs');var q=fn(s);t.oncomplete=function(){d.close();ok(q?q.result:undefined)};t.onerror=function(){d.close();no(t.error)}})})}
function newId(){return 'p'+Date.now().toString(36)+Math.random().toString(36).slice(2,7)}
function putImg(id,blob){SRC[id]=URL.createObjectURL(blob);return idb('readwrite',function(s){return s.put(blob,id)})}
function delImg(id){if(SRC[id]){URL.revokeObjectURL(SRC[id]);delete SRC[id]}return idb('readwrite',function(s){return s.delete(id)}).catch(function(){})}
function loadImgs(){return Promise.all(S.p.map(function(id){return idb('readonly',function(s){return s.get(id)}).then(function(b){if(b&&!SRC[id])SRC[id]=URL.createObjectURL(b)}).catch(function(){})}))}
/* 예전 방식(localStorage에 긴 데이터 주소로 저장된 사진)을 새 방식으로 옮기기 */
function migrate(){
  var legacy=S.p.filter(function(u){return typeof u==='string'&&u.indexOf('data:')===0});
  if(!legacy.length)return Promise.resolve();
  return Promise.all(legacy.map(function(u){return fetch(u).then(function(r){return r.blob()}).then(function(b){var id=newId();if(S.fav&&S.fav[u.length+':'+u.slice(200,260)+u.slice(-60)]){S.fav[id]=1}return putImg(id,b).then(function(){return [u,id]})})}))
  .then(function(pairs){var map={};pairs.forEach(function(p){map[p[0]]=p[1]});S.p=S.p.map(function(u){return map[u]||u});persist()})
}
function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function bg(id){return "background-image:url('"+(SRC[id]||'')+"')"}
function isFav(id){return !!(S.fav&&S.fav[id])}
var selIdx=null;
function moveTo(from,to){var m=S.p,v=m.splice(from,1)[0];m.splice(to,0,v);persist()}
var IMG={};                      // 사진 id -> 그림
function pic(n){var id=S.p[n];if(!id||!SRC[id])return null;var m=IMG[id];if(!m||m.u!==SRC[id]){m=IMG[id]=new Image();m.u=SRC[id];m.onload=render;m.src=m.u}return m.complete&&m.naturalWidth?m:null}
function view(){var w=S.r==='16:9',G=GAL.grid(S.p.length,w,S.cols),long=Math.ceil(G.cells.length/(w?S.cols||7:3))>(w?4:5);
  /* 한 화면에 들어가면 실제 화면처럼 바닥에 맞추고, 더 많으면 길게 */
  return{wide:w,cols:S.cols,n:S.p.length,im:pic,fav:function(i){return S.p[i]&&isFav(S.p[i])},count:S.n,tab:S.tab,nav:S.nav,W:G.W,H:long?G.VH+G.over:G.VH,off:long?0:G.over,cells:G.cells}}
function paint(c,s,sel){var v=view();v.sel=sel;s=Math.min(s,Math.sqrt(16e6/(v.W*v.H)));GAL.photos(GAL.canvas(c,v.W,v.H,s),v);return c}
$('gv').addEventListener('click',function(e){
  var v=view(),R=this.getBoundingClientRect(),k=v.W/R.width,a=(e.clientX-R.left)*k,b=(e.clientY-R.top)*k+v.off,n=-1;
  v.cells.forEach(function(c,i){if(a>=c[0]&&a<=c[0]+c[2]&&b>=c[1]&&b<=c[1]+c[3])n=i});
  if(n<0||n>=S.p.length)return;
  if(selIdx===null){selIdx=n}
  else if(selIdx===n){selIdx=null}
  else{moveTo(selIdx,n);selIdx=null;list()}
  render();
});
var raf=0;function render(){if(!raf)raf=requestAnimationFrame(function(){raf=0;document.querySelector('.phone').classList.toggle('wide',S.r==='16:9');paint($('gv'),1,selIdx)})}
GAL.fonts().then(render);
function list(){var h='';S.p.forEach(function(id,i){h+='<div class="pk" data-i="'+i+'"><i style="'+bg(id)+'"></i><span class="grip">⠿</span><button type="button" data-a="f" class="fb'+(isFav(id)?' on':'')+'">'+(isFav(id)?'♥':'♡')+'</button><button type="button" data-a="u">↑</button><button type="button" data-a="d">↓</button><button type="button" data-a="x">✕</button></div>'});$('plist').innerHTML=h}
function set(){$('iR').value=S.r||'phone';$('iC').value=String(S.cols||7);$('iN').value=S.n;$('iTab').value=S.tab;$('iNav').checked=!!S.nav;$('rTab').style.display=S.nav?'':'none'}
function load(reset){
  if(reset){try{localStorage.removeItem(STORE)}catch(e){}S=JSON.parse(JSON.stringify(DEF));
    Object.keys(SRC).forEach(function(k){URL.revokeObjectURL(SRC[k]);delete SRC[k]});
    idb('readwrite',function(s){return s.clear()}).catch(function(){});
    set();list();render();return}
  try{var sv=localStorage.getItem(STORE);S=sv?JSON.parse(sv):JSON.parse(JSON.stringify(DEF));if(!S||!Array.isArray(S.p))throw 0}catch(e){S=JSON.parse(JSON.stringify(DEF))}
  if(!S.fav)S.fav={};
  set();list();render();
  migrate().then(loadImgs).then(function(){list();render()}).catch(function(){});
}
function glob(){S.t='보관함';S.r=$('iR').value;S.cols=+$('iC').value;S.n=$('iN').value;S.tab=$('iTab').value;S.nav=$('iNav').checked;$('rTab').style.display=S.nav?'':'none';persist();render()}
['iR','iC','iN','iTab','iNav'].forEach(function(id){$(id).addEventListener('input',glob);$(id).addEventListener('change',glob)});
/* 업로드: 최대 6000px로 줄이고 JPEG blob으로 만들기 */
function shrink(f){return new Promise(function(ok){var u=URL.createObjectURL(f);var im=new Image();im.onload=function(){var m=6000,k=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));var x=c.getContext('2d');x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(im,0,0,c.width,c.height);c.toBlob(function(b){URL.revokeObjectURL(u);ok(b)},'image/jpeg',.98)};im.onerror=function(){URL.revokeObjectURL(u);ok(null)};im.src=u})}
$('iP').addEventListener('change',function(e){var fs=Array.prototype.slice.call(e.target.files);if(!fs.length)return;
Promise.all(fs.map(shrink)).then(function(blobs){
  return blobs.reduce(function(p,b){return p.then(function(){if(!b)return;var id=newId();return putImg(id,b).then(function(){S.p.push(id)})})},Promise.resolve())
}).then(function(){e.target.value='';persist();list();render()}).catch(function(){alert('사진 저장에 실패했습니다.')})});
$('plist').addEventListener('click',function(e){var a=e.target.dataset.a;if(!a)return;var i=+e.target.closest('.pk').dataset.i,m=S.p,id=m[i];
if(a==='f'){S.fav=S.fav||{};if(S.fav[id])delete S.fav[id];else S.fav[id]=1;persist();list();render();return}
if(a==='x'){delete (S.fav=S.fav||{})[id];m.splice(i,1);delImg(id)}else if(a==='u'&&i>0){var t=m[i];m[i]=m[i-1];m[i-1]=t}else if(a==='d'&&i<m.length-1){var t2=m[i];m[i]=m[i+1];m[i+1]=t2}
persist();list();render()});
$('reset').onclick=function(){load(true)};
(function(){
var pl=$('plist'),timer=null,sx=0,sy=0,drag=null,armRow=null,armId=null,armMouse=false;
function clr(){clearTimeout(timer);timer=null}
function start(row,id){
  drag={i:+row.dataset.i};row.classList.add('drag');armRow=null;
  try{pl.setPointerCapture(id)}catch(_){}
  if(navigator.vibrate)navigator.vibrate(15);
}
pl.addEventListener('pointerdown',function(e){
  if(e.button!==0||e.target.closest('button'))return;
  var row=e.target.closest('.pk');if(!row)return;
  sx=e.clientX;sy=e.clientY;clr();armRow=row;armId=e.pointerId;armMouse=e.pointerType==='mouse';
  if(!armMouse){timer=setTimeout(function(){timer=null;if(armRow)start(armRow,armId)},350)}
});
pl.addEventListener('pointermove',function(e){
  if(!drag){
    if(!armRow)return;
    var d=Math.hypot(e.clientX-sx,e.clientY-sy);
    if(armMouse&&d>4)start(armRow,armId);      // PC: 누른 채 움직이면 바로 드래그
    else if(!armMouse&&timer&&d>8)clr();      // 모바일: 길게 누르기 전 움직이면 취소(스크롤)
    if(!drag)return;
  }
  var under=document.elementFromPoint(e.clientX,e.clientY);
  var r=under&&under.closest&&under.closest('.pk');if(!r||!pl.contains(r))return;
  var j=+r.dataset.i;if(j===drag.i)return;
  var m=S.p,v=m.splice(drag.i,1)[0];m.splice(j,0,v);drag.i=j;
  list();render();
  var el=pl.querySelector('.pk[data-i="'+j+'"]');if(el)el.classList.add('drag');
});
function end(){clr();armRow=null;if(drag){drag=null;persist();list();render()}}
pl.addEventListener('pointerup',end);
pl.addEventListener('pointercancel',end);
pl.addEventListener('touchmove',function(e){if(drag)e.preventDefault()},{passive:false});
pl.addEventListener('contextmenu',function(e){if(drag||timer)e.preventDefault()});
})();
function stamp(){var d=new Date(),p=function(n){return String(n).padStart(2,'0')};return d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())+'-'+p(d.getHours())+p(d.getMinutes())+p(d.getSeconds())+'-'+String(d.getMilliseconds()).padStart(3,'0')}
$('savePng').onclick=function(){var btn=this,t=btn.textContent;btn.disabled=true;btn.textContent='저장 중...';
Promise.all([GAL.fonts(),loadPics()]).then(function(){
  return new Promise(function(ok){paint(document.createElement('canvas'),3,null).toBlob(ok,'image/png')});
}).then(function(bl){
  var a=document.createElement('a'),u=URL.createObjectURL(bl);a.href=u;
  a.download=(S.r==='16:9'?'photos-16x9_':'photos_')+stamp()+'.png';
  document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},1000);
  btn.disabled=false;btn.textContent=t;
}).catch(function(err){
  btn.disabled=false;btn.textContent=t;console.error(err);alert('PNG 저장에 실패했습니다.')})};
function loadPics(){return Promise.all(S.p.map(function(id,n){pic(n);var m=IMG[id];return m&&m.decode?m.decode().catch(function(){}):0}))}
document.addEventListener('gesturestart',function(e){e.preventDefault()},{passive:false});
document.addEventListener('dblclick',function(e){e.preventDefault()},{passive:false});
load(false);
/* 이어붙인 영상(pagefilm.js). 어디까지 스크롤하고 어느 사진을 누르는지는 pagefilm.js 의 gal 이 정함 */
window.PF=async function(){
  await GAL.fonts();await loadImgs();await loadPics();
  var w=S.r==='16:9',G=GAL.grid(S.p.length,w,S.cols),W=G.W,H=G.VH,c=document.createElement('canvas'),s=w?1600/W:886/W,
    v=({slow:60,mid:120,fast:240}[localStorage.getItem('es-scroll-speed')]||120)*W/393,at=function(o){var q=view();q.H=H;q.off=o;GAL.photos(GAL.canvas(c,W,H,s),q);return c};
  return{sec:2.5,geo:{W:W,H:H,over:G.over,v:v,n:S.p.length,c:G.cells},im:function(n){return pic(n)},at:at,frame:function(t){return at(t>=2.4?G.over:0)}}};
})();

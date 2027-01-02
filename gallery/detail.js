(function(){
'use strict';
var $=function(i){return document.getElementById(i)},DATE='오늘',TIME='오후 2:42',IMG=null,LIB=[];
var wide=function(){return $('ratioSel').value==='wide'},W=function(){return wide()?1920:1179},H=function(){return wide()?1080:2416};
/* 아래 작은 사진 줄은 '사진' 화면에 넣은 사진들. 지금 사진이 그 안에 있으면 그 자리, 없으면 가운데에 끼움 */
function around(im,skip){if(!im)return LIB.length?{n:LIB.length,im:function(i){return LIB[i]},pos:Math.floor((LIB.length-1)/2)}:null;
  if(im.at===undefined)im.at=GAL.find(im,LIB);var k=im.at,L=LIB;if(k<0){k=Math.floor(LIB.length/2);L=LIB.slice();L.splice(k,0,im)}return{n:L.length,im:function(i){return i===k?im:L[i]},pos:k}}
function put(c,s,o){o.wide=wide();if(o.place===undefined)o.place=$('iL').value;if(o.date===undefined){o.date=$('iD').value;o.time=$('iT').value}GAL.detail(GAL.canvas(c,W(),H(),s),o);return c}
var raf=0;function render(){if(!raf)raf=requestAnimationFrame(function(){raf=0;document.body.classList.toggle('wide',wide());put($('gv'),1,{list:[[IMG,0]],strip:around(IMG)})})}
function setImg(u){if(!u){IMG=null;render();return}var im=new Image();im.onload=function(){IMG=im;render()};im.src=u}
function pick(f){if(!f)return;var r=new FileReader();r.onload=function(){setImg(r.result)};r.readAsDataURL(f)}
$('iP').onchange=function(){if(this.files[0])pick(this.files[0]);else{setImg(null);if(window.psState)psState.del('file:iP')}};
['iL','iD','iT'].forEach(function(i){$(i).oninput=render});$('ratioSel').onchange=render;
$('reset').onclick=function(){setImg(null);$('iP').value='';$('iL').value='';$('iD').value=DATE;$('iT').value=TIME;render()};
/* '사진' 화면의 사진들(photos.js 가 저장한 것)을 읽기만 함 */
var lib=(async function(){var ids=[];try{ids=(JSON.parse(localStorage.getItem('editsoceur-photos-v1'))||{}).p||[]}catch(e){}if(!ids.length)return;
  var db=await new Promise(function(ok){var r=indexedDB.open('editsoceur-photos-db',1);r.onupgradeneeded=function(){r.result.createObjectStore('imgs')};r.onsuccess=function(){ok(r.result)};r.onerror=function(){ok(null)}});if(!db)return;
  var L=await Promise.all(ids.map(function(id){return new Promise(function(ok){var q=db.transaction('imgs').objectStore('imgs').get(id);q.onerror=function(){ok(null)};q.onsuccess=function(){if(!q.result)return ok(null);var m=new Image();m.onload=function(){ok(m)};m.onerror=function(){ok(null)};m.src=URL.createObjectURL(q.result)}})}));db.close();
  LIB=L.filter(Boolean);if(IMG)delete IMG.at;render()})().catch(function(e){console.warn(e)});
(function(){var ed=document.querySelector('.editor'),g=[].slice.call(ed.querySelectorAll('.ps-pn')),bar=document.createElement('div');bar.className='ps-seg';
g.forEach(function(p,i){var b=document.createElement('button');b.type='button';b.textContent=p.getAttribute('data-t');if(!i)b.className='on';b.onclick=function(){g.forEach(function(x,j){x.hidden=j!==i});[].forEach.call(bar.children,function(c,j){c.classList.toggle('on',j===i)})};bar.appendChild(b)});ed.parentNode.insertBefore(bar,ed)})();

/* ── 애니메이션 탭: 담은 사진을 옆으로 넘기는 영상 ── */
var A=[];
/* 담은 화면은 다른 화면에 다녀와도 남아 있게 기기에 적어 둠 */
function keepA(){if(window.psState)psState.set('anim',A.map(function(a){return{src:a.img&&a.img.src,l:a.l,d:a.d,t:a.t,hold:a.hold,tr:a.tr,th:a.th}}))}
window.addEventListener('load',function(){if(window.psState)psState.get('anim').then(function(L){if(!L||!L.length||A.length)return;return Promise.all(L.map(function(a){return new Promise(function(r){if(!a.src)return r(a);var im=new Image();im.onload=function(){a.img=im;r(a)};im.onerror=function(){r(a)};im.src=a.src})})).then(function(q){A=q.concat(A);lst()})})});
function lst(){$('stList').innerHTML=A.map(function(a,i){var num=function(l,k){return'<label>'+l+'<input type="text" inputmode="decimal" autocomplete="off" data-k="'+k+'" data-nokeep value="'+a[k]+'"></label>'};return '<div class="st-item pf-card" data-i="'+i+'"><div class="pf-hd"><img src="'+a.th+'" alt=""><b>화면 '+(i+1)+'</b></div><div class="pf-ops"><button type="button" data-a="l">↑</button><button type="button" data-a="r">↓</button><button type="button" class="x" data-a="x">✕ 삭제</button></div>'+num('머무는 시간(초)','hold')+(i<A.length-1?num('넘기는 시간(초)','tr'):'')+'</div>'}).join('');$('aRec').disabled=A.length<2}
$('stAdd').onclick=function(){var c=put(document.createElement('canvas'),240/W(),{list:[[IMG,0]],strip:around(IMG)});A.push({img:IMG,l:$('iL').value,d:$('iD').value,t:$('iT').value,hold:1.5,tr:.7,th:c.toDataURL('image/jpeg',.8)});lst();keepA()};
$('stNew').onclick=function(){$('iP').value='';$('iP').dispatchEvent(new Event('change'))};
$('stList').onclick=function(e){var b=e.target.closest('button');if(!b)return;var i=+b.closest('.st-item').dataset.i,x=b.dataset.a,j=x==='l'?i-1:i+1;
if(x==='x')A.splice(i,1);else if(j>=0&&j<A.length){var q=A[i];A[i]=A[j];A[j]=q}lst();keepA()};
$('stList').oninput=function(e){var t=e.target;if(t.dataset.k){A[t.closest('.st-item').dataset.i][t.dataset.k]=Math.max(.1,+t.value||.1);keepA()}};
var tok=0;
$('aRec').onclick=function(){
if(A.length<2){alert('화면을 2개 이상 담아주세요');return}
var box=document.createElement('div');box.className='st-an';
box.innerHTML='<div class="st-box"><canvas></canvas><p class="st-info">준비 중…</p><div class="st-row"><button type="button" class="st-close">닫기</button><button type="button" class="st-re">다시 보기</button><button type="button" class="st-save">영상 저장</button></div></div>';
document.body.appendChild(box);
var cv=box.querySelector('canvas'),two=document.createElement('canvas'),info=box.querySelector('.st-info'),re=box.querySelector('.st-re'),sv=box.querySelector('.st-save');
box.querySelector('.st-close').onclick=function(){tok++;box.remove()};
var n=A.length,total=0,st={n:n,im:function(i){return A[i].img}};A.forEach(function(a,i){total+=a.hold*1000+(i<n-1?a.tr*1000:0)});
function frame(t){var i=0,p=0;while(i<n-1){if(t<A[i].hold*1000)break;t-=A[i].hold*1000;if(t<A[i].tr*1000){p=t/(A[i].tr*1000);break}t-=A[i].tr*1000;i++}
var e=1-Math.pow(1-p,3),a=A[i],b=A[i+1],L=p>0?[[a.img,-e],[b.img,1-e]]:[[a.img,0]],o=function(q){return{place:q.l||'',date:q.d,time:q.t,list:L,strip:{n:n,im:st.im,pos:i+(p>0?e:0)}}};
put(cv,1,o(a));if(p>0&&(a.l!==b.l||a.d!==b.d||a.t!==b.t)){put(two,1,o(b));var x=cv.getContext('2d');x.globalAlpha=e;x.drawImage(two,0,0);x.globalAlpha=1}
if(window.TOUCH)TOUCH.swipe(cv.getContext('2d'),p,W(),H()*.7,H()*.1,1,W()/393)}
function run(rec){
var id=++tok,mr,ch=[],m='video/mp4';re.disabled=sv.disabled=true;
if(rec){
 if(!window.MediaRecorder||!MediaRecorder.isTypeSupported(m)){info.textContent='이 브라우저는 mp4 저장을 지원하지 않아요. 최신 Chrome에서 열어 주세요';re.disabled=sv.disabled=false;return}
 mr=new MediaRecorder(cv.captureStream(30),{mimeType:m,videoBitsPerSecond:12e6});mr.ondataavailable=function(e){if(e.data.size)ch.push(e.data)};
 mr.onstop=function(){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob(ch,{type:m}));a.download='photo-detail.mp4';document.body.appendChild(a);a.click();a.remove();info.textContent='저장했어요'};
 mr.start();info.textContent='저장 중… (영상 길이만큼 걸려요)'}
else info.textContent='영상 길이 약 '+Math.round(total/1000)+'초 · '+W()+'×'+H();
var t0=performance.now();
(function loop(){if(tok!==id)return;var t=performance.now()-t0;frame(Math.min(t,total));if(t<total)requestAnimationFrame(loop);else setTimeout(function(){if(tok!==id)return;if(mr)mr.stop();re.disabled=sv.disabled=false},300)})()}
re.onclick=function(){run(false)};sv.onclick=function(){run(true)};run(false)};

/* ── 이어붙인 영상(pagefilm.js)에서 부름 ── at(list,strip): strip 을 안 주면 이 화면에 저장된 사진들 */
window.PF=async function(){await GAL.fonts();await lib;for(var i=0;i<20&&!IMG&&$('iP').files[0];i++)await new Promise(function(r){setTimeout(r,100)});
  var c=document.createElement('canvas'),s=(wide()?1600:886)/W(),at=function(list,st){return put(c,s,{list:list,strip:st||around(list[0][0])})};
  return{sec:2.5,own:IMG,band:wide()?[198/1080,880/1080]:[197/2416,2030/2416],at:at,rect:function(m){if(!m)return null;var f=GAL.rect(m,wide());return[f[0]/W(),f[1]/H(),f[2]/W(),f[3]/H()]},frame:function(){return at([[IMG,0]])}}};
var pv=$('pvBtn');pv.onclick=function(){var on=document.body.classList.toggle('pvmode');this.textContent=on?'편집 모드':'미리보기 모드'};
$('save').onclick=function(){GAL.fonts().then(function(){put(document.createElement('canvas'),wide()?2:2.2,{list:[[IMG,0]],strip:around(IMG)}).toBlob(function(b){var a=document.createElement('a');a.download=wide()?'photo-detail-16x9.png':'photo-detail-9x16.png';a.href=URL.createObjectURL(b);document.body.appendChild(a);a.click();a.remove()},'image/png')})};
GAL.fonts().then(render);render();
})();

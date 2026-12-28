/* 편집칸만. 그림과 영상은 view/p/tiktok-main.js 가 Edit_video 틱톡 메인 화면으로 그림.
   담은 화면과 사진·영상 파일은 브라우저(IndexedDB)에 보관 */
(function(){
var $=function(i){return document.getElementById(i)};
var DEF={iN:'이름',iCp:'캡션...',iM:'가수 · 곡 제목',iL:'000',iC:'000',iB:'000',iS:'000',iIb:'3',iPg:30};
var KEY={iN:'n',iCp:'cp',iM:'m',iL:'l',iC:'c',iB:'b',iS:'s',iIb:'ib',iPg:'pg'};
window.TTIMG={fVid:null,fAv:null,fD:null};
var list=[];
var ed=document.querySelector('.editor'),g=[].slice.call(ed.querySelectorAll(':scope > .ps-pn')),bar=document.createElement('div');
bar.className='ps-seg';g.forEach(function(p,i){var b=document.createElement('button');b.type='button';b.textContent=p.getAttribute('data-t');if(!i)b.className='on';b.onclick=function(){g.forEach(function(x,j){x.hidden=j!==i});[].forEach.call(bar.children,function(c,j){c.classList.toggle('on',j===i)})};bar.appendChild(b)});ed.parentNode.insertBefore(bar,ed);
var CM=[{n:'새벽산책',t:'여기 어디예요? 진짜 예쁘다',l:'812'},{n:'민트초코',t:'영상 색감이 너무 좋네요',l:'240'},{n:'하루',t:'저 길 매일 지나가는데 새롭다',l:'31'},{n:'도토리',t:'노래 제목 알려 주세요!',l:'12'}],cms;
function copy(l){return l.map(function(c){return{n:c.n,t:c.t,l:c.l}})}
cms=copy(CM);
function renderCm(){$('cmList').innerHTML=cms.map(function(c,i){return'<div class="it" data-i="'+i+'"><label>이름<input data-c="n" value="'+esc(c.n)+'"></label><label>내용<textarea rows="3" data-c="t">'+esc(c.t)+'</textarea></label><label>좋아요<input data-c="l" value="'+esc(c.l)+'"></label><div class="acts"><button type="button" data-a="u">↑</button><button type="button" data-a="d">↓</button><button type="button" data-a="x">삭제</button></div></div>'}).join('')}
/* 댓글 탭을 보는 동안은 미리보기에도 댓글 창을 띄움 */
window.TTCMTAB=function(){var p=$('cmList').closest('.ps-pn');return!p.hidden};
window.TTCMS=function(){return cms};
function redraw(){window.VW&&VW.redraw()}
function say(t){$('ttMsg').textContent=t}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')}
function db(mode,fn){return new Promise(function(ok,no){var o=indexedDB.open('es_tiktok_list',1);o.onupgradeneeded=function(){o.result.createObjectStore('a')};o.onerror=function(){no(o.error)};
  o.onsuccess=function(){var t=o.result.transaction('a',mode),r=fn(t.objectStore('a'));t.oncomplete=function(){ok(r.result)};t.onerror=function(){no(t.error)};t.onabort=function(){no(t.error)}}})}
function keep(){db('readwrite',function(s){return s.put(list,'list')}).catch(function(){say('브라우저에 보관하지 못했어요(파일이 너무 클 수 있어요). 새로고침하면 사라져요.')})}
/* 사진은 긴 쪽 1600 안으로 줄이고, 영상은 파일 그대로 */
function read(f,done){if(/^video\//.test(f.type)){done({k:'vid',blob:f});return}var u=URL.createObjectURL(f),im=new Image();im.onload=function(){var k=Math.min(1,1600/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);done({k:'img',src:c.toDataURL('image/jpeg',.9)})};im.onerror=function(){URL.revokeObjectURL(u);alert('사진을 열지 못했어요.')};im.src=u}
Object.keys(TTIMG).forEach(function(k){$(k).addEventListener('change',function(){var f=this.files[0];if(!f){TTIMG[k]=null;redraw();return}read(f,function(v){TTIMG[k]=v;redraw()})})});
window.TTNOW=function(){var o={hold:4,like:'',open:false,cmin:'fade',csec:3,cms:copy(cms)};for(var k in KEY)o[KEY[k]]=$(k).value;o.vid=TTIMG.fVid;o.av=TTIMG.fAv;o.disc=TTIMG.fD;return o};
window.TTLIST=function(){return list};
function render(){$('ttList').innerHTML=list.map(function(c,i){return'<div class="it" data-i="'+i+'"><b>'+(i+1)+'. '+esc(c.n)+' · '+(c.vid&&c.vid.k==='vid'?'영상':'사진')+'</b>'+
  '<label>머무는 시간(초)<input type="number" data-f="hold" min="1" max="60" step="0.5" value="'+c.hold+'"></label>'+
  '<label>좋아요<select data-f="like">'+[['','안 누름'],['dbl','두 번 누르기'],['btn','하트 누르기']].map(function(o){return'<option value="'+o[0]+'"'+(o[0]===c.like?' selected':'')+'>'+o[1]+'</option>'}).join('')+'</select></label>'+
  '<label>재생바 시작(%)<input type="number" data-f="pg" min="0" max="100" value="'+esc(c.pg)+'"></label>'+
  '<label class="tg">댓글 열기<input type="checkbox" data-f="open"'+(c.open?' checked':'')+'></label>'+
  (c.open?'<label>댓글 글<select data-f="cmin">'+[['fade','하나씩 나타남'],['on','처음부터 떠 있음']].map(function(o){return'<option value="'+o[0]+'"'+(o[0]===(c.cmin||'fade')?' selected':'')+'>'+o[1]+'</option>'}).join('')+'</select></label><label>댓글 보는 시간(초)<input type="number" data-f="csec" min="1" max="30" step="0.5" value="'+esc(c.csec)+'"></label>':'')+
  '<div class="acts"><button type="button" data-a="u">↑</button><button type="button" data-a="d">↓</button><button type="button" data-a="x">삭제</button></div></div>'}).join('')}
$('ttAdd').onclick=function(){list.push(window.TTNOW());keep();render();say(list.length+'번째로 담았어요. 사진·영상과 글을 바꾸고 또 담으면 이어져요.')};
$('ttList').addEventListener('click',function(e){var a=e.target.getAttribute('data-a');if(!a)return;var i=+e.target.closest('.it').dataset.i,j=a==='u'?i-1:i+1;if(a==='x')list.splice(i,1);else if(j>=0&&j<list.length)list.splice(j,0,list.splice(i,1)[0]);keep();render()});
$('ttList').addEventListener('input',function(e){var f=e.target.getAttribute('data-f');if(!f)return;var c=list[+e.target.closest('.it').dataset.i];if(f==='open'){c.open=e.target.checked;keep();render()}else{c[f]=e.target.value;keep()}});
$('cmAdd').onclick=function(){cms.push({n:'이름',t:'',l:'0'});renderCm();redraw()};
$('cmList').addEventListener('click',function(e){var a=e.target.getAttribute('data-a');if(!a)return;var i=+e.target.closest('.it').dataset.i,j=a==='u'?i-1:i+1;if(a==='x')cms.splice(i,1);else if(j>=0&&j<cms.length)cms.splice(j,0,cms.splice(i,1)[0]);renderCm();redraw()});
$('cmList').addEventListener('input',function(e){var f=e.target.getAttribute('data-c');if(f){cms[+e.target.closest('.it').dataset.i][f]=e.target.value;redraw()}});
function fill(){for(var k in DEF)$(k).value=DEF[k];cms=copy(CM);renderCm();redraw()}
$('reset').onclick=function(){list=[];keep();render();say('');Object.keys(TTIMG).forEach(function(k){TTIMG[k]=null;$(k).value='';$(k).dispatchEvent(new Event('change',{bubbles:true}))});fill()};
fill();
db('readonly',function(s){return s.get('list')}).then(function(v){if(v){list=v.concat(list);render()}}).catch(function(){});
})();

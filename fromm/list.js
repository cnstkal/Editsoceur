/* 편집칸만. 그림은 view/p/fromm-list.js */
(function(){
var $=function(i){return document.getElementById(i)};
var ed=document.querySelector('.editor'),g=[].slice.call(ed.querySelectorAll(':scope > .ps-pn')),bar=document.createElement('div');
bar.className='ps-seg';g.forEach(function(p,i){var b=document.createElement('button');b.type='button';b.textContent=p.getAttribute('data-t');if(!i)b.className='on';b.onclick=function(){g.forEach(function(x,j){x.hidden=j!==i});[].forEach.call(bar.children,function(c,j){c.classList.toggle('on',j===i)})};bar.appendChild(b)});ed.parentNode.insertBefore(bar,ed);
var L,me;
function redraw(){window.VW&&VW.redraw()}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')}
function it(n,s,c){return{n:n,s:s,c:c||'',img:''}}
function fresh(){return{best:[it('아티스트 이름','상태 메시지','+1160')],friend:[],like:[it('아티스트 1','상태 메시지'),it('아티스트 2','상태 메시지'),it('아티스트 3',''),it('아티스트 4',''),it('아티스트 5','상태 메시지')]}}
window.FRLIST=function(){return{name:$('inMe').value,me:me,best:L.best,friend:L.friend,like:L.like}};
function render(k){var box=document.querySelector('.frList[data-g="'+k+'"]');box.innerHTML=L[k].map(function(c,i){return'<div class="it" data-i="'+i+'"><label>이름<input data-c="n" value="'+esc(c.n)+'"></label><label>상태 메시지<input data-c="s" value="'+esc(c.s)+'"></label>'+
 (k==='like'?'':'<label>디데이<input data-c="c" value="'+esc(c.c)+'"></label>')+'<label>사진<input type="file" accept="image/*" data-c="img" data-pv="off"></label><div class="acts"><button type="button" data-a="u">↑</button><button type="button" data-a="d">↓</button><button type="button" data-a="x">삭제</button></div></div>'}).join('')}
function all(){Object.keys(L).forEach(render)}
function shrink(f,done){var u=URL.createObjectURL(f),im=new Image();im.onload=function(){var k=Math.min(1,300/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);done(c.toDataURL('image/jpeg',.9))};im.onerror=function(){URL.revokeObjectURL(u);alert('사진을 열지 못했어요.')};im.src=u}
$('inMe').addEventListener('input',redraw);
$('iMe').addEventListener('change',function(){var f=this.files[0];if(!f){me='';redraw();return}shrink(f,function(s){me=s;redraw()})});
[].forEach.call(document.querySelectorAll('.frAdd'),function(b){b.onclick=function(){var k=b.getAttribute('data-g');L[k].push(it('이름','',k==='like'?'':'+1'));render(k);redraw()}});
[].forEach.call(document.querySelectorAll('.frList'),function(box){var k=box.getAttribute('data-g'),at=function(e){return+e.target.closest('.it').dataset.i};
 box.addEventListener('click',function(e){var a=e.target.getAttribute('data-a');if(!a)return;var i=at(e),j=a==='u'?i-1:i+1,l=L[k];if(a==='x')l.splice(i,1);else if(j>=0&&j<l.length)l.splice(j,0,l.splice(i,1)[0]);render(k);redraw()});
 box.addEventListener('input',function(e){var f=e.target.getAttribute('data-c');if(f&&e.target.type!=='file'){L[k][at(e)][f]=e.target.value;redraw()}});
 box.addEventListener('change',function(e){if(e.target.type!=='file')return;var c=L[k][at(e)],f=e.target.files[0];if(!f){c.img='';redraw();return}shrink(f,function(s){c.img=s;redraw()})})});
function fill(){$('inMe').value='내 이름';me='';L=fresh();all();redraw()}
$('reset').onclick=function(){$('iMe').value='';$('iMe').dispatchEvent(new Event('change',{bubbles:true}));fill()};
fill();
})();

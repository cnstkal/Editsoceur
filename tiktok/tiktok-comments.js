/* 편집칸만. 그림은 view/p/tiktok-comments.js (피드의 댓글 창과 같은 그림) */
(function(){
var $=function(i){return document.getElementById(i)};
var ed=document.querySelector('.editor'),g=[].slice.call(ed.querySelectorAll(':scope > .ps-pn')),bar=document.createElement('div');
bar.className='ps-seg';g.forEach(function(p,i){var b=document.createElement('button');b.type='button';b.textContent=p.getAttribute('data-t');if(!i)b.className='on';b.onclick=function(){g.forEach(function(x,j){x.hidden=j!==i});[].forEach.call(bar.children,function(c,j){c.classList.toggle('on',j===i)})};bar.appendChild(b)});ed.parentNode.insertBefore(bar,ed);
var list,me='';
function redraw(){window.VW&&VW.redraw()}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')}
function cm(n,t,time,l,rpl){return{n:n,t:t,time:time,l:l,rpl:rpl||'',pic:'',img:''}}
function fresh(){return[cm('새벽산책','여기 어디예요? 진짜 예쁘다','3시간 전','812','답글 2개 보기'),cm('민트초코','영상 색감이 너무 좋네요','5시간 전','240'),cm('하루','저 길 매일 지나가는데 새롭다','9시간 전','31'),cm('도토리','노래 제목 알려 주세요!','20시간 전','12')]}
window.TTCMPAGE=function(){return{cnt:$('iCnt').value,ph:$('iPh').value,me:me,list:list.filter(function(c){return c.n.trim()||c.t.trim()||c.img})}};
var F=[['n','이름'],['t','내용'],['time','시간'],['l','좋아요'],['rpl','답글 문구']];
function render(){$('cmList').innerHTML=list.map(function(c,i){return'<div class="it" data-i="'+i+'">'+F.map(function(f){return'<label>'+f[1]+'<input data-c="'+f[0]+'" value="'+esc(c[f[0]])+'"></label>'}).join('')+
 '<label>프로필<input type="file" accept="image/*" data-c="pic" data-pv="off"></label><label>첨부 사진<input type="file" accept="image/*" data-c="img" data-pv="off"></label><div class="acts"><button type="button" data-a="u">↑</button><button type="button" data-a="d">↓</button><button type="button" data-a="x">삭제</button></div></div>'}).join('')}
function shrink(f,max,done){var u=URL.createObjectURL(f),im=new Image();im.onload=function(){var k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);done(c.toDataURL('image/jpeg',.9))};im.onerror=function(){URL.revokeObjectURL(u);alert('사진을 열지 못했어요.')};im.src=u}
$('fMe').addEventListener('change',function(){var f=this.files[0];if(!f){me='';redraw();return}shrink(f,200,function(s){me=s;redraw()})});
$('cmAdd').onclick=function(){list.push(cm('이름','','방금','0'));render();redraw()};
$('cmList').addEventListener('click',function(e){var a=e.target.getAttribute('data-a');if(!a)return;var i=+e.target.closest('.it').dataset.i,j=a==='u'?i-1:i+1;if(a==='x')list.splice(i,1);else if(j>=0&&j<list.length)list.splice(j,0,list.splice(i,1)[0]);render();redraw()});
$('cmList').addEventListener('input',function(e){var f=e.target.getAttribute('data-c');if(f&&e.target.type!=='file'){list[+e.target.closest('.it').dataset.i][f]=e.target.value;redraw()}});
$('cmList').addEventListener('change',function(e){var k=e.target.getAttribute('data-c');if(e.target.type!=='file')return;var c=list[+e.target.closest('.it').dataset.i],f=e.target.files[0];if(!f){c[k]='';redraw();return}shrink(f,k==='pic'?200:900,function(s){c[k]=s;redraw()})});
function fill(){$('iCnt').value='000';$('iPh').value='댓글 추가…';me='';list=fresh();render();redraw()}
$('reset').onclick=function(){$('fMe').value='';$('fMe').dispatchEvent(new Event('change',{bubbles:true}));fill()};
fill();
})();

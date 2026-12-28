/* 편집칸만. 그림과 영상은 view/p/tiktok-live.js */
(function(){
var $=function(i){return document.getElementById(i)};
var DEF={iName:'사용자 이름',iLikes:'3.7만',iView:'000',iFollow:'팔로우',iType:'입력하세요...',iJoin:'사용자 님이 입장했습니다',iColor:'#2f3034',iLikesTo:'4.2만',iViewTo:'356'};
var TALK=['안녕하세요!','방금 들어왔어요','오늘 방송 너무 좋아요','노래 제목 알려 주세요','화질 좋다','다음에도 또 올게요'];
var ed=document.querySelector('.editor'),g=[].slice.call(ed.querySelectorAll(':scope > .ps-pn')),bar=document.createElement('div');
bar.className='ps-seg';g.forEach(function(p,i){var b=document.createElement('button');b.type='button';b.textContent=p.getAttribute('data-t');if(!i)b.className='on';b.onclick=function(){g.forEach(function(x,j){x.hidden=j!==i});[].forEach.call(bar.children,function(c,j){c.classList.toggle('on',j===i)})};bar.appendChild(b)});ed.parentNode.insertBefore(bar,ed);
window.TTIMG={fBg:null,fAv:null,fV1:null,fV2:null};
var chats;
function redraw(){window.VW&&VW.redraw()}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')}
function fresh(){return TALK.slice(0,3).map(function(t){return{n:'이름',t:t,img:''}})}
window.TTCHAT=function(){return chats.filter(function(c){return c.n.trim()||c.t.trim()})};
function render(){$('chatList').innerHTML=chats.map(function(c,i){return'<div class="it" data-i="'+i+'"><label>이름<input data-c="n" value="'+esc(c.n)+'"></label><label>내용<textarea rows="3" data-c="t">'+esc(c.t)+'</textarea></label><label>사진<input type="file" accept="image/*" data-c="img" data-pv="off"></label><div class="acts"><button type="button" data-a="u">↑</button><button type="button" data-a="d">↓</button><button type="button" data-a="x">삭제</button></div></div>'}).join('')}
/* 사진은 긴 쪽 1600 안으로 줄임 */
function shrink(f,max,done){var u=URL.createObjectURL(f),im=new Image();im.onload=function(){var k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);done(c.toDataURL('image/jpeg',.9))};im.onerror=function(){URL.revokeObjectURL(u);alert('사진을 열지 못했어요.')};im.src=u}
Object.keys(TTIMG).forEach(function(k){$(k).addEventListener('change',function(){var f=this.files[0];if(!f){TTIMG[k]=null;redraw();return}
 if(/^video\//.test(f.type)){TTIMG[k]={k:'vid',blob:f};redraw();return}
 shrink(f,1600,function(src){TTIMG[k]={k:'img',src:src};redraw()})})});
$('chatAdd').onclick=function(){chats.push({n:'이름',t:'',img:''});render();redraw();var l=$('chatList').querySelectorAll('[data-c=t]');l[l.length-1].focus()};
$('chatList').addEventListener('click',function(e){var a=e.target.getAttribute('data-a');if(!a)return;var i=+e.target.closest('.it').dataset.i,j=a==='u'?i-1:i+1;if(a==='x')chats.splice(i,1);else if(j>=0&&j<chats.length)chats.splice(j,0,chats.splice(i,1)[0]);render();redraw()});
$('chatList').addEventListener('input',function(e){var f=e.target.getAttribute('data-c');if(f&&f!=='img'){chats[+e.target.closest('.it').dataset.i][f]=e.target.value;redraw()}});
$('chatList').addEventListener('change',function(e){if(e.target.getAttribute('data-c')!=='img')return;var c=chats[+e.target.closest('.it').dataset.i],f=e.target.files[0];if(!f){c.img='';redraw();return}shrink(f,200,function(src){c.img=src;redraw()})});
function fill(){for(var k in DEF)$(k).value=DEF[k];$('tFollow').checked=true;chats=fresh();render();redraw()}
$('reset').onclick=function(){Object.keys(TTIMG).forEach(function(k){TTIMG[k]=null;$(k).value='';$(k).dispatchEvent(new Event('change',{bubbles:true}))});fill()};
fill();
})();

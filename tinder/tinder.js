/* 편집칸만. 그림과 영상은 view/p/tinder-card.js 가 Edit_video 틴더로 그림 */
(function(){
var $=function(i){return document.getElementById(i)};
var DEF={iName:'떵',iAge:'28',iGoal:'진지한 연애',iPos:20,iPosX:50,iZoom:100};
var CH=[{me:false,t:'반가워요! 사진 분위기 너무 좋아요'},{me:true,t:'안녕하세요 :) 고마워요'},{me:false,t:'이번 주말에 커피 어때요?'},{me:true,t:'좋아요!'}];
var ed=document.querySelector('.editor'),g=[].slice.call(ed.querySelectorAll(':scope > .ps-pn')),bar=document.createElement('div');
bar.className='ps-seg';g.forEach(function(p,i){var b=document.createElement('button');b.type='button';b.textContent=p.getAttribute('data-t');if(!i)b.className='on';b.onclick=function(){g.forEach(function(x,j){x.hidden=j!==i});[].forEach.call(bar.children,function(c,j){c.classList.toggle('on',j===i)})};bar.appendChild(b)});ed.parentNode.insertBefore(bar,ed);
window.TDIMG='';window.TDME='';
function copy(l){return l.map(function(m){return{me:m.me,t:m.t}})}
var chat=copy(CH),list=[];
function redraw(){window.VW&&VW.redraw()}
function say(t){$('tdMsg').textContent=t}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')}
function opts(a,v){return a.map(function(o){return'<option value="'+o[0]+'"'+(o[0]===v?' selected':'')+'>'+o[1]+'</option>'}).join('')}
/* 브라우저에 보관 */
function db(mode,fn){return new Promise(function(ok,no){var o=indexedDB.open('es_tinder_list',1);o.onupgradeneeded=function(){o.result.createObjectStore('a')};o.onerror=function(){no(o.error)};
  o.onsuccess=function(){var t=o.result.transaction('a',mode),r=fn(t.objectStore('a'));t.oncomplete=function(){ok(r.result)};t.onerror=function(){no(t.error)}}})}
function keep(){db('readwrite',function(s){return s.put({list:list,me:window.TDME},'v')}).catch(function(){say('브라우저에 보관하지 못했어요. 새로고침하면 사라져요.')})}
/* 대화방 메시지 */
function renderChat(){$('chatList').innerHTML=chat.map(function(m,i){return'<div class="it" data-i="'+i+'"><label>보낸 사람<select data-c="me">'+opts([['0','상대'],['1','나']],m.me?'1':'0')+'</select></label><label>내용<textarea rows="3" data-c="t">'+esc(m.t)+'</textarea></label><div class="acts"><button type="button" data-a="u">↑</button><button type="button" data-a="d">↓</button><button type="button" data-a="x">삭제</button></div></div>'}).join('')}
/* 담은 프로필 */
function render(){$('tdList').innerHTML=list.map(function(c,i){return'<div class="it" data-i="'+i+'"><b>'+(i+1)+'. '+esc(c.name)+', '+esc(c.age)+'</b>'+
  '<label>머무는 시간(초)<input type="number" data-f="hold" min="0.5" max="30" step="0.5" value="'+c.hold+'"></label>'+
  '<label>반응<select data-f="act">'+opts([['like','라이크 (오른쪽)'],['nope','패스 (왼쪽)'],['super','슈퍼 라이크 (위)']],c.act)+'</select></label>'+
  '<label>넘기는 방법<select data-f="how">'+opts([['swipe','밀어서 넘기기'],['button','반응 단추 누르기']],c.how)+'</select></label>'+
  '<label class="tg">매치되면 대화방<input type="checkbox" data-f="match"'+(c.match?' checked':'')+'></label>'+
  '<div class="acts"><button type="button" data-a="u">↑</button><button type="button" data-a="d">↓</button><button type="button" data-a="x">삭제</button></div></div>'}).join('')}
function move(arr,i,a){var j=a==='u'?i-1:i+1;if(a==='x')arr.splice(i,1);else if(j>=0&&j<arr.length)arr.splice(j,0,arr.splice(i,1)[0])}
/* 지금 편집칸의 프로필 한 장 */
window.TDNOW=function(){return{name:$('iName').value,age:$('iAge').value,goal:$('iGoal').value,badge:$('iRecent').checked,img:window.TDIMG,pos:+$('iPos').value,posX:+$('iPosX').value,zoom:+$('iZoom').value,chat:copy(chat),hold:3,act:'like',how:'swipe',match:true}};
window.TDLIST=function(){return list};
$('tdAdd').onclick=function(){list.push(window.TDNOW());keep();render();say(list.length+'번째로 담았어요. 프로필을 바꾸고 또 담으면 이어져요.')};
$('tdList').addEventListener('click',function(e){var a=e.target.getAttribute('data-a');if(!a)return;move(list,+e.target.closest('.it').dataset.i,a);keep();render()});
$('tdList').addEventListener('input',function(e){var f=e.target.getAttribute('data-f');if(!f)return;list[+e.target.closest('.it').dataset.i][f]=f==='match'?e.target.checked:e.target.value;keep()});
$('chatAdd').onclick=function(){chat.push({me:!(chat.length&&chat[chat.length-1].me),t:''});renderChat()};
$('chatList').addEventListener('click',function(e){var a=e.target.getAttribute('data-a');if(!a)return;move(chat,+e.target.closest('.it').dataset.i,a);renderChat()});
$('chatList').addEventListener('input',function(e){var f=e.target.getAttribute('data-c');if(!f)return;var m=chat[+e.target.closest('.it').dataset.i];if(f==='me')m.me=e.target.value==='1';else m.t=e.target.value});
/* 사진: 긴 쪽 1600 안으로 줄여 담음 */
function photo(input,done){input.addEventListener('change',function(){var f=this.files[0];if(!f){done('');return}var u=URL.createObjectURL(f),im=new Image();im.onload=function(){var k=Math.min(1,1600/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);done(c.toDataURL('image/jpeg',.9))};im.onerror=function(){URL.revokeObjectURL(u);alert('사진을 열지 못했어요.')};im.src=u})}
photo($('iPhoto'),function(v){window.TDIMG=v;redraw()});
photo($('iMe'),function(v){window.TDME=v;keep();redraw()});
function fill(){for(var k in DEF)$(k).value=DEF[k];$('iRecent').checked=true;chat=copy(CH);renderChat();redraw()}
$('reset').onclick=function(){window.TDIMG='';window.TDME='';list=[];keep();render();say('');['iPhoto','iMe'].forEach(function(i){$(i).value='';$(i).dispatchEvent(new Event('change',{bubbles:true}))});fill()};
fill();render();
db('readonly',function(s){return s.get('v')}).then(function(v){if(v){list=v.list.concat(list);window.TDME=window.TDME||v.me||'';render();redraw()}}).catch(function(){});
})();

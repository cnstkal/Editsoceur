/* 화면 페이지(에딧소스 모양): 미리보기는 lib/(Edit_video 그림), 편집칸은 탭·라벨·사진 카드·PNG 저장·초기화.
   페이지마다 window.SCREEN=[열쇠,이름] */
/* 이 화면은 스스로 저장함: 공통 persist.js 가 입력칸을 되살리며 덮어쓰지 않게 막음 */
window.psState={get:function(){return Promise.resolve()},set:function(){return Promise.resolve()},del:function(){return Promise.resolve()}};
(function(){
var K_=SCREEN[0],N=SCREEN[1],$=function(s){return document.querySelector(s)},el=function(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
var view=$('.view'),side=$('.side'),edit=$('#edit');
view.prepend(el('div','lbl','Live Preview'),el('h2','','카카오톡 '+N));
side.prepend(el('div','lbl','Edit Panel'),el('h2','',N+' 내용 수정'));
/* 탭: 기본 / 친구·채팅 */
var two={sn_friends:'친구',sn_list:'채팅',sn_in:'채팅'}[K_],tab=0,seg=el('div','pseg');
if(two){['기본',two].forEach(function(n,i){var b=el('button',i?'':'on',n);b.type='button';b.onclick=function(){tab=i;[].forEach.call(seg.children,function(c,j){c.classList.toggle('on',j===i)});mark()};seg.append(b)});edit.parentNode.before(seg)}
function mark(){
  var blocks=[].slice.call(document.querySelectorAll('#edit .tks>.plc,#edit .tks>details'));
  blocks.forEach(function(b,i){var t=b.textContent,basic;
    if(!two||K_==='sn_in')basic=true;else basic=t.indexOf('시계')===0||K_==='sn_friends'&&t.indexOf('프로필 사진: 나')===0;
    b.hidden=!!two&&(basic?tab!==0:tab!==1)});
  var room=$('#edit>.tk:not(.scp)');if(room)room.hidden=tab!==1}
new MutationObserver(mark).observe(edit,{childList:true,subtree:true});mark();
var acts=el('div','pacts'),r=el('button','r','초기화'),s=el('button','s','PNG 저장');r.type=s.type='button';acts.append(r,s);side.append(acts);
s.onclick=function(){$('.view .acts .img').click()};
r.onclick=function(){if(!confirm('카카오톡 화면에서 바꾼 글과 사진을 모두 처음으로 되돌릴까요?'))return;try{localStorage.removeItem('ed-kakao');indexedDB.deleteDatabase('ed-kakao')}catch(e){}location.reload()};
})();

/* 어떤 경우에도 화면이 확대되지 않게 막음: 두 번 터치, 두 손가락 벌리기, 입력창 누르기 */
(function(){
var d=document,V=window.NZV||'width=device-width,initial-scale=1,minimum-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover',A={passive:false,capture:true};
function vp(){var m=d.querySelector('meta[name=viewport]');if(!m){m=d.createElement('meta');m.name='viewport';d.head.appendChild(m)}if(m.content!==V)m.content=V}vp();
/* 입력 글자가 16px보다 작으면 아이폰이 저절로 확대하므로 항상 16px 이상 */
var s=d.createElement('style');s.textContent='html{-webkit-text-size-adjust:100%!important;text-size-adjust:100%!important;touch-action:pan-x pan-y!important}*,*::before,*::after{touch-action:pan-x pan-y!important}input[type=range]{touch-action:pan-y!important}input:not([type=range]):not([type=checkbox]):not([type=radio]):not([type=color]),textarea,select,[contenteditable]{font-size:max(16px,1em)!important}';d.head.appendChild(s);
var no=function(e){if(e.cancelable)e.preventDefault()};
['gesturestart','gesturechange','gestureend'].forEach(function(n){d.addEventListener(n,no,A)});
['touchstart','touchmove'].forEach(function(n){d.addEventListener(n,function(e){if(e.touches.length>1||(e.scale&&e.scale!==1))no(e)},A)});
var t=0,X=0,Y=0,mv=false;
d.addEventListener('touchstart',function(e){var q=e.touches[0];mv=false;if(q){d._x=q.clientX;d._y=q.clientY}},{passive:true,capture:true});
d.addEventListener('touchmove',function(e){var q=e.touches[0];if(q&&Math.hypot(q.clientX-d._x,q.clientY-d._y)>8)mv=true},{passive:true,capture:true});
d.addEventListener('touchend',function(e){var q=e.changedTouches[0],n=Date.now(),g=e.target;if(!q||mv)return;if(n-t<400&&Math.hypot(q.clientX-X,q.clientY-Y)<40&&e.cancelable){/* 빠르게 두 번 누름: 확대는 막고 누르기는 그대로 전달 */
  if(!g.closest('input,textarea,select,[contenteditable]')){e.preventDefault();var b=g.closest('button,a,label,summary,[data-id],[role=button]')||g;b.click&&b.click()}}t=n;X=q.clientX;Y=q.clientY},A);
d.addEventListener('dblclick',no,A);
d.addEventListener('wheel',function(e){if(e.ctrlKey||e.metaKey)no(e)},A);
d.addEventListener('focusin',vp,true);
/* 직접 써보기(body.mob): 키보드가 올라올 때 아이폰이 화면을 통째로 밀어 올리지 않게, 폰 화면을 보이는 자리에 딱 맞춤 */
var vv=window.visualViewport,mx=0,ot='';if(vv){
s.textContent+='body.mob{position:fixed!important;inset:0;overflow:hidden!important}body.mob .wrap{position:relative;top:var(--vt,0px)}body.mob.kup{--hb:0px!important}body.mob.kup .wrap,body.mob.kup .box0{height:var(--vh)}body.mob.kup #phone{height:calc(var(--vh)/var(--k))}body.mob.kup #dock,body.mob.kup .tb{display:none}body.mob.kup #lvb{display:none}body.mob.kup.pn .wrap>.panel{top:var(--vt,0px);bottom:auto;height:var(--vh)}';
var fitv=function(){var b=d.body;if(!b||!b.classList.contains('mob'))return;var a=d.activeElement,on=a&&/^(INPUT|TEXTAREA)$/.test(a.tagName)&&!/^(checkbox|radio|range|file)$/.test(a.type),h=vv.height,o=innerWidth>innerHeight?'l':'p';if(o!==ot){ot=o;mx=0}mx=Math.max(mx,h);var up=on&&mx-h>120,r=d.documentElement.style;
  if(scrollY||scrollX)scrollTo(0,0);['.wrap','.box0','#phone','#app'].forEach(function(q){var e=d.querySelector(q);if(e&&e.scrollTop)e.scrollTop=0});b.scrollTop=0;
  r.setProperty('--vh',h+'px');r.setProperty('--vt',Math.max(0,vv.offsetTop)+'px');var was=b.classList.contains('kup');b.classList.toggle('kup',!!up);if(up&&!was)[].forEach.call(d.querySelectorAll('.l-room .sc,.room .sc,.sc.log'),function(e){e.scrollTop=1e9})};
['resize','scroll'].forEach(function(n){vv.addEventListener(n,fitv)});addEventListener('scroll',fitv,{passive:true});
['focusin','focusout'].forEach(function(n){d.addEventListener(n,function(){[0,60,180,350,600].forEach(function(t){setTimeout(fitv,t)})})})}
})();

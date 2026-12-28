/* 틴더 카드: Edit_video 틴더(tinder/base.js 의 card·deck)와 같은 배치에 편집칸 값을 넣어 그림.
   위 탭·'내가 찾는 관계'는 고정. 관계 목표에 맞춰 이모지가 바뀜 */
(function(){var d=VW.d,T=TD,K=d.K,W='#fff';
var EM={'진지한 연애':'💘','장기적인 관계':'💞','진지한 관계를 원하지만 가벼운 만남도 괜찮음':'😍','가벼운 만남을 원하지만 진지한 관계도 괜찮음':'🙌','가벼운 만남':'🎉','새로운 친구':'👋','아직 잘 모르겠음':'🤔'};
function v(i){return document.getElementById(i).value}
VW.page({el:'#fit',name:'tinder',draw:function(){
 var im=window.TDIMG?d.pic(window.TDIMG):null;K.rr(0,44,393,808,0,K.grad(0,44,0,852,['#a99e8c','#8d8372']));
 if(im){var z=(parseFloat(v('iZoom'))||100)/100,k=Math.max(393/im.naturalWidth,808/im.naturalHeight)*z,w=im.naturalWidth*k,h=im.naturalHeight*k;K.clip(0,44,393,808,0,function(){K.c().drawImage(im,(393-w)*v('iPosX')/100,44+(808-h)*v('iPos')/100,w,h)})}
 K.rr(0,44,393,110,0,K.grad(0,44,0,154,['rgba(0,0,0,.45)','rgba(0,0,0,0)']));K.rr(0,420,393,432,0,K.grad(0,420,0,852,['rgba(0,0,0,0)','rgba(0,0,0,.72)']));K.rr(0,540,393,312,0,K.grad(0,540,0,852,['rgba(0,0,0,0)','rgba(0,0,0,.3)']));
 for(var j=0;j<4;j++)K.rr(20+j*89.5,114,84.5,3.5,1.75,j?'rgba(255,255,255,.38)':W);
 var Y=574;if(document.getElementById('iRecent').checked){var s='내가 받은 LIKE',sw=K.tw(s,13,700)+24;K.rr(20,Y-40,sw,26,13,'#f5b921');K.txt(s,32,Y-22.5,13,700,'#201400')}
 var n=d.cut(v('iName'),280,34,800);K.txt(n,20,Y+24,34,800,W);var x=28+K.tw(n,34,800),a=v('iAge');K.txt(a,x,Y+24,33,400,W);T.vb(x+K.tw(a,33,400)+20,Y+13,23);
 T.q('find',28,Y+46,17,W,{w:2.4});K.txt('내가 찾는 관계',42,Y+51.5,16,500,W);
 var goal=v('iGoal');KY.emj(EM[goal],30,Y+77,22);K.txt(d.cut(goal,325,17,700),48,Y+83,17,700,W);
 T.rb(357,Y+12,'up',{d:1,r:18,z:18});
 T.topb({});T.acts({});T.nav(0,{d:1,bd:{2:12}});return 852}});
/* 사진을 끌어 위치 맞추기 */
var cv=VW.cv,drag=null;cv.addEventListener('pointerdown',function(e){if(!window.TDIMG)return;drag={x:e.clientX,y:e.clientY,px:+v('iPosX'),py:+v('iPos')};cv.setPointerCapture(e.pointerId);e.preventDefault()});
cv.addEventListener('pointermove',function(e){if(!drag)return;var r=cv.getBoundingClientRect(),c=function(n){return Math.max(0,Math.min(100,n))};document.getElementById('iPosX').value=c(drag.px-(e.clientX-drag.x)*100/r.width);document.getElementById('iPos').value=c(drag.py-(e.clientY-drag.y)*100/r.height);VW.redraw()});
['pointerup','pointercancel'].forEach(function(n){cv.addEventListener(n,function(){drag=null})});
new MutationObserver(function(){cv.style.touchAction=window.TDIMG?'none':'pan-y'}).observe(cv,{attributes:true,attributeFilter:['width','height']});
document.getElementById('iPhoto').addEventListener('change',function(){setTimeout(function(){cv.style.touchAction=window.TDIMG?'none':'pan-y'},300)})})();

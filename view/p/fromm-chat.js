/* 프롬 대화방. 9:16 과 16:9 는 같은 디자인이고 화면 폭·높이만 다름.
   영상: 16:9 애니메이션(kakao/anim.js)처럼 대화 전체가 부드럽게 밀려 올라가며 새 말풍선이 나타남. 입력중 줄은 그 시간만큼 점이 움직이다가 다음 말풍선으로 바뀜 */
(function(){var d=VW.d,F=FO,K=d.K,TX='#3c3b42',SB='#a4a4ab';
function items(w0){var pv='',l=[],PK=F.PK,OT='#f3f3f5';
 d.all('#msgs > *').forEach(function(m){
  if(/\bdt\b/.test(m.className)){pv='d';var s=m.textContent.trim();l.push({date:1,h:54,g:0,len:4,draw:function(y){var w=K.tw(s,12.5)+32;K.rr(w0/2-w/2,y+12,w,30,15,'#f8f8fb');d.mid(s,w0/2,y+31.5,12.5,400,'#8f8f97')}});return}
  var me=/\bme\b/.test(m.className),b=m.querySelector('.bb'),p=m.querySelector('.pic'),typ=/\btyp\b/.test(m.className),first=!me&&pv!=='y',g=pv==='d'?6:(me?'m':'y')===pv?8:18,tm=d.g(m,'.tm'),rd=d.g(m,'.read-mark'),z=b&&!typ?d.bub(b.textContent,238,16,22,15,9.5):null,w,h;if(!typ)pv=me?'m':'y';
  if(p){var im=d.pic(d.u(p)),k=(parseFloat(p.style.width)||220)/220;w=216*k;h=(im?Math.min(300,Math.max(110,216*im.naturalHeight/im.naturalWidth)):162)*k}else if(typ){w=66;h=41}else{w=z.w;h=z.h}
  var nm=d.g(m,'.nm'),av=m.querySelector('.av'),avs=av?d.src(m,'.av'):'';
  l.push({typ:typ,sec:typ?+m.getAttribute('data-sec')||1.5:0,h:h+(first?26:0),g:g,me:me,len:b?b.textContent.length:8,draw:function(y,t){
   if(first){d.av(avs,35,y+21,21);K.txt(nm,64,y+16,13,400,'#8f8f97');y+=26}var x=me?w0-14-w:64,bg=me?PK:OT;
   if(p)d.img(d.u(p),x,y,w,h,16);else{K.rr(x,y,w,h,Math.min(20,h/2),bg);if(me)K.rr(x+w-20,y,20,20,5,bg);
    if(typ)d.dots(x,y,t,me?'#fff':'#8f8f97');else z.put(x,y,me?'#fff':TX)}
   if(tm)me?d.right(tm,x-6,y+h-4,12,400,'#b3b3ba'):K.txt(tm,x+w+6,y+h-4,12,400,'#b3b3ba');if(rd)me?d.right(rd,x-6,y+h-19,11.5,500,PK):0}})});
 return l}
d.talk({el:'#fm',name:'fromm',items:items,top:function(){return 110},bot:function(){return d.shown('.ib')?84:20},
 bg:function(w,B){K.rr(0,0,w,B,0,'#fff');if(window.FRBG)d.img(FRBG,0,44,w,B-44)},
 head:function(w){K.rr(0,0,w,110,0,'#fff');d.fib('back',30,80,24,{c:TX});d.mid(d.t('#vTitle'),w/2,86,17.5,600,TX);d.fib('bell',w-73,80,23,{c:TX});d.fib('menu',w-31,80,24,{c:TX});K.rr(0,109,w,.8,0,'#efeff2')},
 foot:function(Y,w){if(!d.shown('.ib'))return;K.rr(0,Y,w,90,0,'#fff');K.rr(16,Y+8,w-32,44,22,'#f3f3f5');K.txt(d.cut(d.t('#vHint'),w-123,16),34,Y+35.5,16,400,SB);d.fq('smile',w-41,Y+30,24,TX)}})})();

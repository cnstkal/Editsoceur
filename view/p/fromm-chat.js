/* 프롬 대화방. 9:16 과 16:9 는 같은 디자인이고 화면 폭·높이만 다름.
   영상: 16:9 애니메이션(kakao/anim.js)처럼 대화 전체가 부드럽게 밀려 올라가며 새 말풍선이 나타남. 입력중 줄은 그 시간만큼 점이 움직이다가 다음 말풍선으로 바뀜 */
(function(){var d=VW.d,F=FO,K=d.K,TX='#3c3b42',SB='#a4a4ab',RISE=.5,TOP=44;
function wide(){return d.v('iR')==='16:9'}
function W(){return wide()?720:393}
function H(){return wide()?405:808}
function ease(x){x=Math.max(0,Math.min(1,x));return 1-Math.pow(1-x,3)}
function items(){var pv='',l=[],w0=W(),PK=F.PK,OT='#f3f3f5';
 d.all('#msgs > *').forEach(function(m){
  if(/\bdt\b/.test(m.className)){pv='d';var s=m.textContent.trim();l.push({date:1,h:54,g:0,len:4,draw:function(y){var w=K.tw(s,12.5)+32;K.rr(w0/2-w/2,y+12,w,30,15,'#f8f8fb');d.mid(s,w0/2,y+31.5,12.5,400,'#8f8f97')}});return}
  var me=/\bme\b/.test(m.className),b=m.querySelector('.bb'),p=m.querySelector('.pic'),typ=/\btyp\b/.test(m.className),first=!me&&pv!=='y',g=pv==='d'?6:(me?'m':'y')===pv?8:18,tm=d.g(m,'.tm'),rd=d.g(m,'.read-mark'),z=b&&!typ?d.bub(b.textContent,238,16,22,15,9.5):null,w,h;if(!typ)pv=me?'m':'y';
  if(p){var im=d.pic(d.u(p)),k=(parseFloat(p.style.width)||220)/220;w=216*k;h=(im?Math.min(300,Math.max(110,216*im.naturalHeight/im.naturalWidth)):162)*k}else if(typ){w=66;h=41}else{w=z.w;h=z.h}
  var nm=d.g(m,'.nm'),av=m.querySelector('.av'),avs=av?d.src(m,'.av'):'';
  l.push({typ:typ,sec:typ?+m.getAttribute('data-sec')||1.5:0,h:h+(first?26:0),g:g,me:me,len:b?b.textContent.length:8,draw:function(y,t){
   if(first){d.av(avs,35,y+21,21);K.txt(nm,64,y+16,13,400,'#8f8f97');y+=26}var x=me?w0-14-w:64,bg=me?PK:OT;
   if(p)d.img(d.u(p),x,y,w,h,16);else{K.rr(x,y,w,h,Math.min(20,h/2),bg);if(me)K.rr(x+w-20,y,20,20,5,bg);
    if(typ)[0,1,2].forEach(function(i){var ph=(((t||0)*1.5-i*.16)%1+1)%1,v=Math.sin(ph*Math.PI);K.G({a:.35+.65*v},function(){K.cir(x+20+i*13,y+20.5-v*2.2,3.6*(.85+.25*v),me?'#fff':'#8f8f97')})});else z.put(x,y,me?'#fff':TX)}
   if(tm)me?d.right(tm,x-6,y+h-4,12,400,'#b3b3ba'):K.txt(tm,x+w+6,y+h-4,12,400,'#b3b3ba');if(rd)me?d.right(rd,x-6,y+h-19,11.5,500,PK):0}})});
 return l}
/* 언제 무엇이 나타나고, 그때 대화 높이가 얼마가 되는지 */
function plan(speed){var l=items(),t=.5,cum=0,ev=[],rows=[];
 l.forEach(function(it){var off=cum+(rows.length?it.g:0);
  if(it.typ){var r={it:it,off:off,a:t,b:t+it.sec*speed};rows.push(r);ev.push({t:t,h:off+it.h});t=r.b;return}
  rows.push({it:it,off:off,a:t});cum=off+it.h;ev.push({t:t,h:cum});t+=(it.date?.8:Math.min(2.2,.95+it.len*.035))*speed});
 var last=l[l.length-1];if(last&&last.typ)ev.push({t:t,h:cum});
 return{rows:rows,ev:ev,sec:t+2.2}}
/* 화면: A={u,q} 면 영상의 u 초, 없으면 다 나온 멈춘 화면(입력중 줄은 뺌) */
function scene(A){var w=W(),inp=d.shown('.ib'),bot=inp?84:20,pic=window.FRBG,rows,total=0,B;
 if(A){rows=A.q.rows;A.q.ev.forEach(function(e){if(A.u>=e.t)total+=(e.h-total)*ease((A.u-e.t)/RISE)});B=TOP+H()}
 else{rows=[];items().forEach(function(it){if(it.typ)return;var off=total+(rows.length?it.g:0);rows.push({it:it,off:off});total=off+it.h});B=Math.max(TOP+H(),110+28+total+bot)}
 var Y=B-bot,y0=Y-14-total;
 K.rr(0,0,w,B,0,'#fff');if(pic)d.img(pic,0,TOP,w,B-TOP);
 K.clip(0,110,w,Y-110,0,function(){rows.forEach(function(r){var y=y0+r.off;if(y>Y||y+r.it.h<60)return;var a=1;
   if(A){if(A.u<r.a)return;a=ease((A.u-r.a)/RISE);if(r.it.typ)a*=1-ease((A.u-r.b)/.2)}if(a<=0)return;
   K.G({a:a},function(){r.it.draw(y,A?A.u-r.a:0)})})});
 K.rr(0,0,w,110,0,'#fff');d.fib('back',30,80,24,{c:TX});d.mid(d.t('#vTitle'),w/2,86,17.5,600,TX);d.fib('bell',w-73,80,23,{c:TX});d.fib('menu',w-31,80,24,{c:TX});K.rr(0,109,w,.8,0,'#efeff2');
 if(inp){K.rr(0,Y,w,90,0,'#fff');K.rr(16,Y+8,w-32,44,22,'#f3f3f5');K.txt(d.cut(d.t('#vHint'),w-123,16),34,Y+35.5,16,400,SB);d.fq('smile',w-41,Y+30,24,TX)}
 return B}
var page={el:'#fm',name:'fromm',wide:true,scroll:'채팅 속도',
 get w(){return W()},get min(){return H()},get vh(){return H()},get vw(){return wide()?1920:886},
 video:function(){var q=plan({slow:1.35,mid:1,fast:.75}[d.spd()]);return q.rows.length?{sec:q.sec,at:function(u){return{u:u,q:q}}}:{err:'넣은 대화가 없어요.'}},
 draw:function(){var c=document.getElementById('vwCv');if(c)c.style.maxWidth=wide()?'720px':'390px';var a=d.anim;return scene(a&&a.q?a:null)}};
VW.page(page)})();

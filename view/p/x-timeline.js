/* X 홈 타임라인 */
(function(){var d=VW.d,A=XA,K=d.K;
VW.page({el:'#xf',name:'x-timeline',draw:function(){K.rr(0,0,393,20000,0,A.bgc());A.logo(196.5,80,25);d.av('',31,80,16);var on=/\bon\b/.test(d.q('#xT0').className)?0:1,y=d.tabrow([d.t('#xT0'),d.t('#xT1')],on,104),cp=d.q('.xcp');
 if(d.c('iCompose')){d.av('',36,y+32,20);K.txt('무슨 일이 일어나고 있나요?',68,y+38,17,400,A.sb());y+=66;K.rr(0,y,393,.8,0,A.LN())}
 d.all('#xL .xw').forEach(function(e){var rb=e.firstElementChild,l=e.querySelector('[data-lk] em');y=d.xpost({rb:/재게시함/.test(rb.textContent)&&!rb.className?rb.textContent.replace('↻','').trim():'',av:d.src(e,'img.xa'),n:d.g(e,'.xn b'),lock:e.querySelectorAll('.xn svg').length>1,m:d.g(e,'.xn span'),s:d.g(e,'.xtx'),ph:[].map.call(e.querySelectorAll('.xtx ~ div:not(.xac) img'),function(i){return i.src}),lk:/f91880/i.test((e.querySelector('[data-lk]')||{innerHTML:''}).innerHTML),c:[].slice.call(e.querySelectorAll('.xac > span'),0,4).map(function(s){return s.textContent.trim()})},y)});
 d.xfab(Math.max(852,y+70)-60);return y+70}})})();

/* X 홈 타임라인 */
(function(){var d=VW.d,A=XA,K=d.K,W='#fff';
d.xpage({el:'#xf',name:'x-timeline',tab:0,pad:70,fab:function(){return d.c('iCompose')},
 head:function(){A.logo(196.5,80,25);d.av('',31,80,16);var on=/\bon\b/.test(d.q('#xT0').className)?0:1;return d.tabrow([d.t('#xT0'),d.t('#xT1')],on,104)},
 body:function(y){ d.all('#xL .xw').forEach(function(e){var rb=e.firstElementChild,l=e.querySelector('[data-lk] em');y=d.xpost({rb:/재게시함/.test(rb.textContent)&&!rb.className?rb.textContent.replace('↻','').trim():'',av:d.src(e,'img.xa'),n:d.g(e,'.xn b'),lock:e.querySelectorAll('.xn svg').length>1,m:d.g(e,'.xn span'),s:d.g(e,'.xtx'),ph:[].map.call(e.querySelectorAll('.xtx ~ div:not(.xac) img'),function(i){return i.src}),sp:d.src(e,'img.xspin'),lk:/f91880/i.test((e.querySelector('[data-lk]')||{innerHTML:''}).innerHTML),c:[].slice.call(e.querySelectorAll('.xac > span'),0,4).map(function(s){return s.textContent.trim()})},y)});return y}})})();

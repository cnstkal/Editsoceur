/* X 검색 결과 */
(function(){var d=VW.d,A=XA,K=d.K;
VW.page({el:'#capture',name:'x-search',draw:function(){K.rr(0,0,393,20000,0,A.bgc());A.ib('back',28,80,22);K.rr(56,60,285,40,20,A.fil());A.q('find',76,80,17,A.ik(),{w:2.3});K.txt(d.cut(d.t('.sb span'),230,16),94,85.7,16,400,A.ik());A.ib('set',367,80,21);
 var ts=d.all('.tabs span'),y=d.tabrow(ts.map(function(e){return e.textContent.trim()}),Math.max(0,ts.findIndex(function(e){return/on/.test(e.className)})),104);
 d.all('.items > .post').forEach(function(e){y=d.xpost({x:'xl',av:d.src(e,'.av img'),n:d.g(e,'.ph b'),lock:!!e.querySelector('.ph svg'),m:d.g(e,'.ph .m')+' '+d.g(e,'.ph .tm'),s:d.g(e,'.pt'),ph:[].map.call(e.querySelectorAll('.pt ~ div img'),function(i){return i.src}),c:[].slice.call(e.querySelectorAll('.ac > span'),0,4).map(function(s){return s.textContent.trim()})},y)});
 d.xfab(Math.max(852,y+70)-60);return y+70}})})();

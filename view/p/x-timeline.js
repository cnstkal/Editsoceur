/* X 홈 타임라인 */
(function(){var d=VW.d,A=XA,K=d.K;
/* 영상(9:16): 머리(로고·탭)는 그대로 두고 마지막 글까지 스크롤. 파란 쓰기 단추는 '트윗 쓰기 버튼 표시'를 끄면 숨김 */
var VH=393*16/9,end=0;
VW.page({el:'#xf',name:'x-timeline',scroll:true,dir:true,vw:1080,vh:VH,video:function(){var dist=Math.max(0,end-(44+VH)),q=d.scroll(dist);return d.dir()==='up'?{sec:q.sec,at:function(u){return{off:dist-q.at(u).off}}}:q},draw:function(){var an=d.anim,B;K.rr(0,0,393,20000,0,A.bgc());
 function head(){A.logo(196.5,80,25);d.av('',31,80,16);var on=/\bon\b/.test(d.q('#xT0').className)?0:1;return d.tabrow([d.t('#xT0'),d.t('#xT1')],on,104)}
 function posts(y){ d.all('#xL .xw').forEach(function(e){var rb=e.firstElementChild,l=e.querySelector('[data-lk] em');y=d.xpost({rb:/재게시함/.test(rb.textContent)&&!rb.className?rb.textContent.replace('↻','').trim():'',av:d.src(e,'img.xa'),n:d.g(e,'.xn b'),lock:e.querySelectorAll('.xn svg').length>1,m:d.g(e,'.xn span'),s:d.g(e,'.xtx'),ph:[].map.call(e.querySelectorAll('.xtx ~ div:not(.xac) img'),function(i){return i.src}),lk:/f91880/i.test((e.querySelector('[data-lk]')||{innerHTML:''}).innerHTML),c:[].slice.call(e.querySelectorAll('.xac > span'),0,4).map(function(s){return s.textContent.trim()})},y)});return y}
 var top=head(),y;if(an){K.clip(0,top,393,44+VH-top,0,function(){K.G({dy:-an.off},function(){y=posts(top)})});B=44+VH}else{y=posts(top);end=y+70;B=Math.max(852,y+70)}
 if(d.c('iCompose'))d.xfab(B-60);return an?B:y+70}})})();

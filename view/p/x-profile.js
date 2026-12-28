/* X 프로필 */
(function(){var d=VW.d,A=XA,K=d.K,W='#fff';
var TABS=['게시물','답글','하이라이트','미디어'],tabY=1e9;
d.xpage({el:'#capture',name:'x-profile',pad:10,fab:function(){return d.c('fab')},
 over:function(off){if(off<190)return;K.rr(0,0,393,104,0,A.bgc());A.q('back',28,76,20,A.ik(),{w:2.2});K.txt(d.cut(d.t('.pname'),290,18,800),60,82,18,800,A.ik());if(tabY-off<104){K.rr(0,103,393,47,0,A.bgc());d.tabrow(TABS,0,104)}else K.rr(0,103,393,.8,0,A.LN())},
 body:function(){var b=d.u('.banner');d.img(d.q('.banner').style.backgroundImage?b:'',0,44,393,124,0,{bg:'#b9c6cf'});K.cir(32,72,17,'rgba(15,20,25,.6)');A.q('back',32,72,18,W,{w:2.2});K.cir(361,72,17,'rgba(15,20,25,.6)');A.q('find',361,72,17,W,{w:2.2});
 K.cir(56,172,42,A.bgc());d.av(d.src(d.q('.pavatar img')),56,172,38);
 var bt=d.all('.btns > *').map(function(e){return e.textContent.trim()}),x=379;for(var i=bt.length-1;i>=0;i--){var w=K.tw(bt[i],14.5,700)+30;x-=w;K.rr(x,180,w,34,17,null,A.dk()?'#536471':'#cfd9de',1.1);d.mid(bt[i],x+w/2,202.2,14.5,700,A.ik());x-=8}
 var n=d.t('.pname');K.txt(n,16,241,22,800,A.ik());if(d.q('.pname svg'))d.lock(20+K.tw(n,22,800),241,18);K.txt(d.t('.phandle'),16,262,15,400,A.sb());var y=286;if(d.t('.pbio'))y=d.para(d.xrich(d.t('.pbio')),16,y,361,15.5,20.5,A.ik())+4;
 var X=16,ms=d.all('.meta > span');ms.forEach(function(e){var s=e.textContent.trim(),ic=/가입/.test(s)?'cal':/태어|생일|출생/.test(s)?'smile':'user',w=K.tw(s,14.5)+34;if(X+w>383&&X>16){X=16;y+=22}A.q(ic,X+8,y-5,16,A.sb());K.txt(s,X+20,y,14.5,400,A.sb());X+=w});if(ms.length)y+=25;
 X=16;d.all('.follow > span').forEach(function(e){var v=d.g(e,'b'),s=e.textContent.replace(v,'').trim();K.txt(v,X,y,15,700,A.ik());X+=K.tw(v,15,700)+4;K.txt(s,X,y,15,400,A.sb());X+=K.tw(s,15)+16});
 tabY=y+8;y=d.tabrow(TABS,0,tabY);
 d.all('.post').forEach(function(e){y=d.xpost({av:d.src(e,'.av img'),n:d.g(e,'.ph b'),lock:!!e.querySelector('.ph svg'),m:d.g(e,'.ph .m'),s:d.g(e,'.pt'),sp:d.src(e,'img.xspin'),ph:[].map.call(e.querySelectorAll('.pt ~ div img'),function(i){return i.src}),c:[].slice.call(e.querySelectorAll('.ac > span'),0,4).map(function(s){return s.textContent.trim()})},y)});return y}})})();

/* 유튜브 PC 홈: youtube/pc.html 첫 화면(폭 1280) */
(function(){var d=VW.d,K=d.K,y=d.yt;VW.page({el:'#pf',top:0,w:1280,min:800,name:'youtube-home-pc',draw:function(){
 var g=d.all('.grid > *'),v=g.map(function(e){var c=e.querySelector('.ch');return{u:d.src(e,'.th'),d:d.g(e,'.dur'),n:d.g(e,'.tt'),ch:c?c.childNodes[0].textContent.trim():'',m:c?[].slice.call(c.childNodes,1).map(function(n){return n.textContent}).join('').trim():'',av:d.src(e,'.av')||d.src(e,'.pf')}});
 y.pc({sr:d.t('.sr .in'),me:d.src('.hd .av'),on:'h',subs:d.all('.sd .sub').map(function(e){return{n:e.textContent.trim(),u:''}})});
 var X=264;d.all('.chips .chip').forEach(function(e){var s=e.textContent,on=/\bon\b/.test(e.className),w=K.tw(s,14,600)+26;if(X+w>1262)return X=2e3;K.rr(X,66,w,32,9,on?'#0f0f0f':'#f2f2f2');y.b(s,X+13,66,32,14,600,on?'#fff':'#0f0f0f');X+=w+10});
 var t=116,m=t;v.forEach(function(c,i){if(i&&i%3===0)t=m+26;m=i%3?Math.max(m,y.gcard(c,i,264+i%3*336,t,320)):y.gcard(c,i,264,t,320)});return Math.max(807,m+30)}})})();

/* 유튜브 홈: youtube/01-home.js 의 home (위 막대·칩·카드·아래 탭) */
(function(){var d=VW.d,K=d.K,Y=YT;VW.page({el:'#yf',name:'youtube-home',draw:function(){Y.bgp();K.rr(0,800,393,20000,0,Y.P().bg);Y.top({y:79});var p=Y.P(),X=12;K.rr(X,108,40,32,8,p.chip);Y.icon('compass',32,124,20,p.ink);X=60;
 d.all('#yTabs .yb').forEach(function(e){var s=e.textContent,on=/\bon\b/.test(e.className),w=K.tw(s,14,600)+24;K.rr(X,108,w,32,8,on?p.sel:p.chip);d.mid(s,X+w/2,129,14,600,on?p.selt:p.ink);X+=w+8});
 var y=148;d.all('#yL .yc').forEach(function(e,i){y=d.yt.card({u:d.src(e,'.yv'),i:i,d:d.g(e,'.yu'),av:d.src(e,'.ya'),ch:e.querySelector('.ym').firstChild.textContent,n:d.g(e,'.yn'),m:d.yt.meta(e.querySelector('.ym'))},y)});
 var B=Math.max(852,y+60);K.G({dy:B-852},function(){Y.tabbar(0,{})});return B-14}})})();

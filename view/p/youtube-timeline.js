/* 유튜브 홈: youtube/01-home.js 의 home (위 막대·칩·카드·아래 탭). 영상: 위 막대·아래 탭은 두고 목록만 스크롤(9:16). 알림 숫자 없음 */
(function(){var d=VW.d,K=d.K,Y=YT,VH=(VW.d.VH||393*16/9),end=148;VW.page({el:'#yf',name:'youtube-home',scroll:'스크롤 속도',vw:1080,vh:VH,
 video:function(){return d.scroll(end-(44+VH-83))},
 draw:function(){var an=d.anim,off=an?an.off:0,p=Y.P(),cards=d.all('#yL .yc');end=148+cards.length*Y.CH;var B=an?44+VH:Math.max(852,end+60);
 Y.bgp();K.rr(0,800,393,20000,0,p.bg);
 K.clip(0,148,393,B,0,function(){var y=148-off;cards.forEach(function(e,i){y=d.yt.card({u:d.src(e,'.yv'),i:i,d:d.g(e,'.yu'),av:d.src(e,'.ya'),ch:e.querySelector('.ym').firstChild.textContent,n:d.g(e,'.yn'),m:d.yt.meta(e.querySelector('.ym'))},y)})});
 K.rr(0,104,393,44,0,p.bg);Y.top({y:79,badge:0});var X=12;K.rr(X,108,40,32,8,p.chip);Y.icon('compass',32,124,20,p.ink);X=60;
 d.all('#yTabs .yb').forEach(function(e){var s=e.textContent,on=/\bon\b/.test(e.className),w=K.tw(s,14,600)+24;K.rr(X,108,w,32,8,on?p.sel:p.chip);d.mid(s,X+w/2,129,14,600,on?p.selt:p.ink);X+=w+8});
 K.G({dy:B-852},function(){Y.tabbar(0,{})});return B-14}})})();

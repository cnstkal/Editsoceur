/* 네이버 검색: 최근 검색어 */
(function(){var d=VW.d,K=d.K,q=NV.q,TX='#1e1e23',SB='#8b8f98';
VW.page({el:'#sf',name:'naver-search',draw:function(){K.rr(0,0,393,20000,0,'#fff');q('back',24,84,24,TX);K.rr(44,62,333,44,22,'#fff',NV.GN,1.6);K.txt(d.t('#sPh'),62,90,16,400,SB);q('mic',319,84,21,SB);NV.aic(351,84,18);K.txt(d.t('.sh2 b'),18,142,15,700,TX);d.right(d.t('.sh2 span'),373,142,14,500,SB);var y=156;
 d.all('#sL .sr').forEach(function(e){if(e.querySelector('.ic')){K.cir(34,y+24,15,'#f1f3f6');q('clock',34,y+24,17,SB)}var x=e.querySelector('.ic')&&getComputedStyle(e.querySelector('.ic')).display!=='none'?60:18;K.txt(d.cut(d.g(e,'b'),245,16,500),x,y+30,16,500,TX);d.right(d.g(e,'s'),340,y+29,13,400,SB);q('x',362,y+24,13,SB);y+=48});return y+14}})})();

/* 사운드클라우드 검색 결과: soundcloud/m/screens.js 의 srch('res') */
(function(){var d=VW.d,K=d.K,Q=SC,P=Q.P,OR=Q.OR,q=Q.q;
function row(e,y,im){d.img(e.img,18,y,56,56,4,{no:function(){var m=d.pic(d.art(im));if(m)K.cover(m,18,y,56,56)}});K.txt(d.cut(e.t,250,15.5,600),86,y+19,15.5,600,P.tx());K.txt(d.cut(e.a,250,13.5,400),86,y+36.5,13.5,400,P.sb());q('playf',91,y+48.5,9,P.sb());K.txt(e.p+' · '+e.d,99,y+52.5,12,400,P.sb());q('dots',366,y+28,20)}
VW.page({el:'.scr',name:'soundcloud-search',png:'#png',min:780,draw:function(){var D=window.S.D;K.rr(0,0,393,20000,0,P.bg());K.rr(18,60,357,42,21,P.c1());q('search',42,81,20,P.sb());K.txt(d.cut(D.q||'Search',270,16,400),62,87,16,400,D.q?P.tx():P.sb());if(D.q)q('x',353,81,17,P.sb());
 var x=18;['All','Tracks','People','Albums','Playlists'].forEach(function(c,j){var w=K.tw(c,14,600)+30,on=!j;K.rr(x,112,w,34,17,on?P.tx():null,on?null:P.c2(),1);K.txt(c,x+15,134,14,600,on?P.bg():P.tx());x+=w+8});var y=180;
 Q.sec('Top result',y,0);if(D.topSelected)K.rr(0,y+8,393,68,0,P.c1());row(D.top,y+14,'v1');y+=112;Q.sec('People',y,D.pf.length>=3?1:0);D.pf.forEach(function(e,i){var Y=y+16+i*64;d.img(e.img,18,Y,56,56,28,{no:function(){var m=d.pic(d.art(['a1','a5','a3'][i%3]));if(m)K.cover(m,18,Y,56,56)}});K.txt(d.cut(e.n,190,15.5,600),86,Y+33.5,15.5,600,P.tx());Q.fol(375,Y+11,0,{r:1})});y+=48+D.pf.length*64;
 if(D.tr.length){Q.sec('Tracks',y,1);D.tr.forEach(function(e,i){row(e,y+14+i*68,['v7','n6','v4','v3'][i%4])});y+=14+D.tr.length*68}
 var B=Math.max(852,y+86);K.G({dy:B-852},function(){Q.tabs(3)});return B-20}})})();

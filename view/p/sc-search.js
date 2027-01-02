/* 사운드클라우드 검색 화면: soundcloud/m/screens.js 의 srch('res'). 영상: 검색창·칩·아래 탭은 두고 끝까지 스크롤(9:16) */
(function(){var d=VW.d,K=d.K,Q=SC,P=Q.P,q=Q.q,VH=(VW.d.VH||393*16/9),end=852;
function row(e,y,im){d.img(e.img,18,y,56,56,4,{no:function(){var m=d.pic(d.art(im));if(m)K.cover(m,18,y,56,56)}});K.txt(d.cut(e.t,250,15.5,600),86,y+19,15.5,600,P.tx());K.txt(d.cut(e.a,250,13.5,400),86,y+36.5,13.5,400,P.sb());q('playf',91,y+48.5,9,P.sb());K.txt(e.p+' · '+e.d,99,y+52.5,12,400,P.sb());q('dots',366,y+28,20)}
VW.page({el:'.scr',name:'soundcloud-search',png:'#png',min:780,vw:1080,vh:VH,scroll:'스크롤 속도',dark:function(){return window.S.D.theme==='black'},
 video:function(){return d.scroll(end-(44+VH-66))},
 draw:function(){var D=window.S.D,an=d.anim,off=an?an.off:0;K.rr(0,0,393,20000,0,P.bg());var y=180;
 K.G({dy:-off},function(){var top=D.tr.filter(function(e){return e.top}),rest=D.tr.filter(function(e){return !e.top});
  function vis(Y){return !an||(Y-off<900&&Y-off>-80)}
  function list(L,a){L.forEach(function(e,i){var Y=y+14+i*68;if(vis(Y))row(e,Y,a[i%a.length])});y+=14+L.length*68}
  if(top.length){Q.sec('Top result',y,0);list(top,['v1','v3','v4']);y+=40}
  if(D.pf.length){Q.sec('People',y,0);D.pf.forEach(function(e,i){var Y=y+16+i*64;if(!vis(Y))return;d.img(e.img,18,Y,56,56,28,{no:function(){var m=d.pic(d.art(['a1','a5','a3'][i%3]));if(m)K.cover(m,18,Y,56,56)}});K.txt(d.cut(e.n,190,15.5,600),86,Y+33.5,15.5,600,P.tx());Q.fol(375,Y+11,e.f?1:0,{r:1})});y+=48+D.pf.length*64}
  if(rest.length){Q.sec('Tracks',y,0);list(rest,['v7','n6','v4','v3'])}});
 end=y+14;
 K.rr(0,0,393,166,0,P.bg());K.rr(18,60,357,42,21,P.c1());q('search',42,81,20,P.sb());K.txt(d.cut(D.q||'Search',270,16,400),62,87,16,400,D.q?P.tx():P.sb());if(D.q)q('x',353,81,17,P.sb());
 var x=18;['All','Tracks','People','Albums','Playlists'].forEach(function(c,j){var w=K.tw(c,14,600)+30,on=!j;K.rr(x,112,w,34,17,on?P.tx():null,on?null:P.c2(),1);K.txt(c,x+15,134,14,600,on?P.bg():P.tx());x+=w+8});
 /* 영상에서는 홈 막대가 화면 밖으로 나가게 20 내림 */var B=an?64+VH:Math.max(852,y+86);K.G({dy:B-852},function(){Q.tabs(3)});return an?B:B-20}})})();

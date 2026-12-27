/* 네이버웹툰: webtoon/m.js 의 tabs·표지·아이콘 */
(function(){var d=VW.d,K=d.K,W='#fff',TX='#111',SB='#888',LN='#ececec',TB=[['cal','웹툰'],['cut','컷츠'],['star','베스트도전'],['my','MY'],['more','더보기']];
var w=d.wt={wi:function(n,x,y,z,c,l){WTI.draw(K.c(),n,x,y,z,c,l)},CV:[22,7,1,13,3,16,6,11,23,9,14,17],
 pic:function(u,n,x,y,a,b,r){d.img(u,x,y,a,b,r||0,{no:function(){var m=d.pic(d.art('wt-'+n+'.webp'));if(m)K.cover(m,x,y,a,b);else K.rr(x,y,a,b,0,'#e9e9ec')}})},
 cv:function(u,i,x,y,a,b,r){w.pic(u,'a-w'+w.CV[i%12],x,y,a,b,r)},
 tabs:function(dy){K.G({dy:dy||0},function(){K.rr(0,759,393,95,0,W);K.rr(0,759,393,.7,0,LN);K.shade(10,3,'rgba(0,0,0,.05)',function(){K.rr(21,768,351,63,31.5,W,'#cfcfcf',.7)});var x=25;TB.forEach(function(q,i){var on=!i,a=on?84:64.8,m=x+a/2;if(on)K.rr(x,772,a,54,27,'#efefef');w.wi(on?'cal1':q[0],m,790,22,TX,on?2.1:1.7);d.mid(q[1],m,817,10.5,500,TX);if(i===1){K.cir(m+12,783,6,'#e8483f');d.mid('N',m+12,786,8,800,W)}x+=a})})}}})();

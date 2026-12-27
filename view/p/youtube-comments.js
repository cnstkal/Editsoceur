/* 유튜브 댓글: youtube/05-comments.js 의 csheet */
(function(){var d=VW.d,K=d.K,Y=YT;VW.page({el:'#mf',name:'youtube-comments',bg:null,draw:function(){var p=Y.P(),v=d.shown('#mV'),SY=v?275:54;
 if(v){K.rr(0,0,393,300,0,'#000');d.yt.th(d.u('#mV'),0,0,54,393,221,0);if(d.shown('#mPi')){var w=parseFloat(d.q('#mPi').style.width)||0;K.rr(0,272,393,3,0,'rgba(255,255,255,.35)');K.rr(0,272,393*w/100,3,0,Y.RED)}}
 var y0=v?275:44;K.clip(0,y0,393,20000,0,function(){K.rr(0,y0,393,20040,16,p.sh);var t=d.t('#mTi');K.txt(t,18,y0+44,18,700,p.ink);Y.icon('x',368,y0+38,22,p.ink)});
 var X=18,on;[['#mC1'],['#mC2']].forEach(function(e){var s=d.t(e[0]);if(!s)return;on=/\bon\b/.test(d.q(e[0]).className);var w=K.tw(s,13.5,600)+24;K.rr(X,y0+62,w,30,8,on?p.sel:p.chip);d.mid(s,X+w/2,y0+82,13.5,600,on?p.selt:p.ink);X+=w+8});
 K.rr(0,y0+102,393,.7,0,p.ln);var y=y0+118;d.all('#mL .mi').forEach(function(e,i){y=d.it(y,function(){return d.yt.cm(e,i,y)})});var ib=d.shown('.mcb'),B=Math.max(852,y+(ib?70:0));if(d.hid)return B;
 if(ib){var iy=B-70;K.rr(0,iy,393,400,0,p.sh);K.rr(0,iy,393,.7,0,p.ln);Y.me(32,iy+30,14);K.rr(56,iy+12,318,36,8,p.chip);K.txt(d.cut(d.t('#mIp'),250,14,400),72,iy+35,14,400,p.sub)}return B-(ib?8:0)}})})();

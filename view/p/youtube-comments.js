/* 유튜브 댓글 창(youtube.js 의 sheet) */
(function(){var d=VW.d,K=d.K,Y=YT;VW.page({el:'#mf',name:'youtube-comments',bg:null,draw:function(){var p=Y.P(),v=d.shown('#mV'),SY=v?275:54;
 if(v){K.rr(0,0,393,300,0,'#000');d.yt.th(d.u('#mV'),0,0,54,393,221,0);if(d.shown('#mPi')){var w=parseFloat(d.q('#mPi').style.width)||0;K.rr(0,272,393,3,0,'rgba(255,255,255,.35)');K.rr(0,272,393*w/100,3,0,Y.RED)}}
 var chips=['#mC1','#mC2'].map(function(i){return[d.t(i),/\bon\b/.test(d.q(i).className)]}),B=d.yt.sheet(v?275:44,d.t('#mTi'),chips,d.all('#mL .mi'),d.shown('.mcb')?d.t('#mIp')||' ':'');return B}})})();

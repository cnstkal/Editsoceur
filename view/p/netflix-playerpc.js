/* 넷플릭스 PC 재생: base.js 의 player(pc) 폭 1200 */
(function(){var d=VW.d,K=d.K,N=NX;VW.page({el:'#pf',top:0,w:1200,min:675,name:'netflix-player-pc',draw:function(){d.nf.play(1200,675,{pc:1,ep:d.v('iEp')});var x1=78,w=1200-156,p=(+d.v('iPg')||0)/100,b=Math.min(1,(+d.v('iBf')||0)/100);if(b>p)K.rr(x1+w*p+9,581,Math.max(0,w*(b-p)-9),4,2,'#a5a5a5');return 675}})})();

/* 틱톡 피드 */
(function(){var d=VW.d,T=TO,K=d.K,W='#fff',S='rgba(0,0,0,.35)';
VW.page({el:'#snap',name:'tiktok',draw:function(){K.rr(0,0,393,860,0,'#000');d.sky(d.u('#vVid'),0,0,393,774);K.rr(0,44,393,100,0,K.grad(0,44,0,144,['rgba(0,0,0,.3)','rgba(0,0,0,0)']));K.rr(0,470,393,304,0,K.grad(0,470,0,774,['rgba(0,0,0,0)','rgba(0,0,0,.5)']));
 d.thead(d.all('.tabs span').map(function(e){return e.textContent.trim()}),2);
 var X=360;K.shade(8,1,S,function(){K.cir(X,368,24,W)});d.av(d.u('#vAv'),X,368,22.5);K.cir(X,391,11,T.PK);T.q('plus',X,391,13,W,{w:3.2});
 K.shade(6,1,S,function(){[['heart','#vL',430],['cmt','#vC',494],['save','#vB',558],['share','#vS',622]].forEach(function(e){T.q(e[0],X,e[2],33,W,{f:W,w:e[0]==='share'?1:1.4});var t=d.t(e[1]);d.mid(t,X,e[2]+31,12.5,600,W)})});
 K.cir(X,690,23,'#1b1b1d');d.av(d.u('#vD'),X,690,15);
 var y=738;if(d.t('#vSr')||d.q('.sbar')){K.rr(0,740,393,34,0,'rgba(20,20,22,.62)');T.q('find',22,757,15,'#ddd',{w:2.2});K.txt(d.cut('검색 · '+d.t('#vSr'),320,14,500),36,762,14,500,'#e8e8e8');T.q('chev',374,757,13,'#ddd',{w:2.4});y=724}
 T.q('mus',23,y-5,14,W,{w:2.4});K.txt(d.cut(d.t('#vM'),260,14,500),35,y,14,500,W);y-=24;var c=d.t('#vCp');if(c){var n=Math.min(3,d.lines(c,290,15));d.para(d.tags(c,W,{}),16,y-(n-1)*20,290,15,20,W,3);y-=n*20+2}if(d.t('#vT')){K.txt(d.cut(d.t('#vT'),290,16,700),16,y,16,700,W);y-=23}K.txt(d.cut(d.t('#vN'),290,16.5,700),16,y,16.5,700,W);y-=22;
 if(d.shown('#vRpW')){var r=d.t('#vRp'),w=K.tw(r,12.5,600);d.av(d.u('#vSa'),27,y-8,12);K.rr(44,y-21,w+40,26,13,'rgba(30,30,32,.62)');T.q('rep',60,y-8,14,'#ffd43b',{w:2.6});K.txt(r,72,y-3.5,12.5,600,W)}
 d.tnav(0,d.shown('#vIb')?d.t('#vIb'):'');return 852}})})();

/* 프롬 목록 */
(function(){var d=VW.d,F=FO,K=d.K,TX='#3c3b42',SB='#a4a4ab';
VW.page({el:'#screen',name:'fromm-list',draw:function(){K.rr(0,0,393,20000,0,'#fff');K.txt(d.t('.ls-top b')||'목록',20,90,25,700,TX);d.fib('uadd',322,82,24,{c:TX});d.fib('gear',362,82,24,{c:TX});var y=112;
 function row(u,n,s,r){d.av(u,46,y+34,26);K.txt(d.cut(n,r?190:290,16.5,600),86,y+(s?31:40),16.5,600,TX);if(s)K.txt(d.cut(s,r?190:290,13.5),86,y+51,13.5,400,SB);if(r){var w=K.tw(r,14,600);d.fq('heart',361-w-10,y+35,15,F.PK,{f:F.PK});d.right(r,373,y+40,14,600,F.PK)}y+=68}
 function h(a,b,e){K.txt(a,20,y+30,14,600,SB);K.txt(b,26+K.tw(a,14,600),y+30,14,600,F.PK);if(e)d.right(e,373,y+30,14,400,SB);y+=42}
 row(d.u('#lMeImg'),d.t('#lMe'),'');var hs=d.all('.ls-h');K.rr(20,y+4,353,.8,0,'#efeff2');y+=6;h('Best프롬친구',d.g(hs[0],'span'));row(d.u('#lBestImg'),d.t('#lBest'),d.t('#lBestSub'),d.t('#lBestCnt'));h('프롬친구',d.g(hs[1],'span'));K.rr(0,y+2,393,8,0,'#f6f6f8');y+=12;h('관심아티',d.t('#lN'),'편집');
 d.all('#lList .ls-row').forEach(function(e){row(d.src(e,'img'),d.g(e,'b'),d.g(e,'small'))});var B=Math.max(852,y+90);
 K.shade(16,3,'rgba(0,0,0,.12)',function(){K.rr(18,B-76,357,58,29,'#fff')});[['user','목록'],['chat','채팅'],['play','채널'],['bag','스토어'],['more','더보기']].forEach(function(e,i){var x=57+i*70;if(!i)K.rr(x-33,B-71,66,48,24,'#f3f3f5');if(e[0]==='bag')d.path('M4.5 8h15l1 12.500h-17zM8.500 10.500V7a3.500 3.500 0 0 1 7 0v3.500',x,B-54,21,{c:TX,w:1.9});else d.fq(e[0],x,B-54,21,TX,i?{}:{f:TX});d.mid(e[1],x,B-31,10.5,i?500:700,TX)});return B}})})();

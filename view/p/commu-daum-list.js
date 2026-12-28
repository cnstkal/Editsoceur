/* 다음 카페 게시판 */
(function(){var d=VW.d,K=d.K,ic=VW.cic,T=K.txt,D=VW.daum,W=D.W,BK=D.BK,GY=D.GY,CR=D.CR;
function g(k){return d.t('#f'+k)}
function body(y,w){var L=d.all('#dlist li'),a=function(e,k){return e.getAttribute('data-'+k)||''},nts=L.filter(function(e){return a(e,'nt')==='1'});
 nts.forEach(function(e){y=d.it(y,function(){var l=d.flow([['      　'+a(e,'ti'),{w:700}]],w-40,16.6).slice(0,2),h=l.length>1?99:77;K.rr(16,y+17.5,27.5,17.5,8.75,'#555');d.mid('공지',29.8,y+30,10.8,400,W);
   var t=d.lines(a(e,'ti'),w-70,16.6,700)>1;var s=a(e,'ti'),first=s,rest='';while(first.length>1&&K.tw(first,16.6,700)>w-64)first=first.slice(0,-1);rest=s.slice(first.length).trim();h=rest?99:77;T(first,48,y+33,16.6,700,BK);if(rest)T(d.cut(rest,w-32,16.6,700),16,y+55.5,16.6,700,BK);D.bars([a(e,'n'),a(e,'d'),D.n0(a(e,'v'))],16,y+h-20);K.rr(0,y+h-1,w,1,0,'#f2f2f2');return y+h})});
 if(nts.length){K.rr(0,y,w,9,0,'#f8f8f8');K.rr(0,y,w,1,0,'#e6e6e6');K.rr(0,y+8,w,1,0,'#e7e7e7');y+=9}
 L.filter(function(e){return a(e,'nt')!=='1'}).forEach(function(e){y=d.it(y,function(){var u=a(e,'img'),has=a(e,'pic')==='1',h=has?85:77,X=16,x=w-393;K.rr(0,y,w,h,0,W);if(has){d.img(u,16,y+16.5,51,51,4);X=85.5}
  var t=d.cut(a(e,'ti'),318+x-X,16.6),tw=K.tw(t,16.6,400);T(t,X,y+33,16.6,400,BK);if(a(e,'nw')==='1'&&X+tw<305+x)D.nb(X+tw+11,y+27);D.bars([a(e,'n'),a(e,'d'),D.n0(a(e,'v'))],X,y+57);K.rr(345.5+x,y+16.5,32,32,16,W,'#ddd',1);d.mid(a(e,'c'),361.5+x,y+37,13.7,400,CR);K.rr(0,y+h-1,w,1,0,'#e7e7e7');return y+h})});
 return y}
D.scroller('daumcafe-list',144,body,function(w){var x=w-393;D.head(w,g('cafe'),g('board'));[['ref',207],['bell',240]].forEach(function(q){K.rr(q[1]-13.5+x,107.5,27.5,27.5,13.75,W,'#bbb',1);ic(q[0],q[1]+x,121,15,'#999',0,1.8)});K.rr(258+x,107.5,54,27.5,13.75,W,'#bbb',1);d.mid('공지',285+x,125.8,12.8,400,'#8a8a8a');K.rr(317+x,107.5,60.5,27.5,13.75,W,CR,1);d.mid('글쓰기',347.2+x,125.8,12.8,400,CR)})})();

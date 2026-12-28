/* 다음 카페 글 */
(function(){var d=VW.d,K=d.K,ic=VW.cic,T=K.txt,D=VW.daum,W=D.W,BK=D.BK,GY=D.GY,RD='#d40304';
function g(k){return d.t('#f'+k)}
function flow(s,w,z,o){var L=[];String(s).split('\n').forEach(function(l){L=L.concat(l?d.flow([[l,o||{}]],w,z):[[]])});return L}
function body(y,w){var x=w-393,L=flow(g('title'),w-32,20.5,{w:700});y+=38;d.put(L,16,y,20.5,29,BK);y+=(L.length-1)*29+26;D.bars([g('nick'),g('time'),'조회 '+D.n0(g('views'))],16,y);
 var n=d.all('#cms li').length;y+=19;[['목록',16,59],['댓글',81,78]].forEach(function(q,i){K.rr(q[1],y,q[2],31,15.5,W,'#bbb',1);if(i){T(q[0],100,y+20.5,14.2,400,BK);T(String(n),130.5,y+20.5,14.2,400,RD)}else d.mid(q[0],q[1]+29.5,y+20.5,14.2,400,BK)});K.rr(299+x,y,78,31,15.5,W,'#bbb',1);K.rr(338+x,y+1,1,29,0,'#ddd');d.mid('가',319+x,y+20.5,14.5,400,'#aaa');d.mid('가',358+x,y+23,19.5,400,BK);y+=51;K.rr(0,y,w,1,0,'#e7e7e7');y+=37;
 var B=g('body');if(B){var BL=flow(B,w-37,16.6);d.put(BL,20,y,16.6,25.5,'#1a1a1a');y+=BL.length*25.5}else y-=16;
 d.all('#imgs img').forEach(function(i){var p=d.pic(i.src),h=p?Math.min(560,(w-40)*p.naturalHeight/p.naturalWidth):212;d.img(i.src,20,y,w-40,h,0);y+=h+10});
 y+=34;var lk=g('like');K.rr(16,y,116,35,17.5,W,'#ddd',1);ic('heart',36,y+17.5,17.5,'#222',0,1.6);T('공감',50,y+22.5,14.2,400,'#222');T(D.n0(lk),84,y+22.5,14.2,400,RD);K.rr(342+x,y,35,35,17.5,null,'#ddd',1);ic('dots',359.5+x,y+17.5,19,'#777');y+=64;
 var c=w/3;K.rr(0,y,w,47,0,'#f1f1f1');K.rr(0,y,c,47,0,W);K.rr(0,y,w,1,0,'#e7e7e7');K.rr(0,y+46,w,1,0,'#e7e7e7');K.rr(c,y,1,47,0,'#e3e3e3');K.rr(c*2,y,1,47,0,'#e3e3e3');var cw=K.tw('댓글',15.2,400),nw=K.tw(String(n),15.2,400),sx=c/2-(cw+nw+5)/2;T('댓글',sx,y+29,15.2,400,BK);T(String(n),sx+cw+5,y+29,15.2,400,RD);d.mid('댓글쓰기',c*1.5,y+29,15.2,400,BK);d.mid('답글쓰기',c*2.5,y+29,15.2,400,BK);y+=47;
 d.all('#cms li').forEach(function(e){y=d.it(y,function(){var re=e.getAttribute('data-re')==='1',me=e.getAttribute('data-me')==='1',X=re?39:16,L=flow(e.textContent,w-X-23,15.7),h=75+(L.length-1)*22,nm=e.getAttribute('data-n'),tm=e.getAttribute('data-t');
  K.rr(0,y,w,h,0,re?'#fafafa':W);if(re)K.line([[23,y+17],[23,y+26],[31,y+26]],'#bbb',1);T(nm,X,y+27,13.7,400,'#777');var x2=X+K.tw(nm,13.7,400);if(me){K.rr(x2+6,y+14,41,18,9,null,D.CR,1);d.mid('글쓴이',x2+26.5,y+27,10.8,500,D.CR);x2+=47}K.rr(x2+9,y+17,1,10,0,'#ddd');T(tm,x2+19,y+27,13.7,400,'#777');d.put(L,X,y+51,15.7,22,'#1a1a1a');K.rr(0,y+h-1,w,1,0,'#eee');return y+h})});
 return y}
D.scroller('daumcafe-post',144,body,function(w){D.head(w,g('cafe'),g('board'))})})();

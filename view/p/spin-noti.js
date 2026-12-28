/* 스핀스핀 알림 */
(function(){var d=VW.d,K=d.K,T=K.txt,rr=K.rr,V=VW.spx;
var h=0;
function body(off,A){var y=-off,Y=154,x=16;['전체','질문·답변','소식','후원·멤버십','메시지'].forEach(function(s,i){x+=V.chip(s,x,108+y,!i)+6});
 V.li('noti').forEach(function(q,i){var a=A?(i<A.n?d.fade(A,i):0):1,l=[];String(q.x||'').split('\n').forEach(function(s){l=l.concat(K.wrap(s,300,12.5,400))});var H=60+l.length*18,top=Y+y;
  if(a>0)K.G({a:a,dx:(1-a)*60},function(){if(q.new==='1')rr(0,top,393,H,0,V.PK);V.sh(16,top+20,36,36,18);V.ic(q.ic||'bell',34,top+38,18,V.RED);T(V.cut(q.t,310,13.5,700),64,top+29,13.5,700,V.BK);l.forEach(function(s,j){T(s,64,top+49+j*18,12.5,400,V.GY)});T(q.tm||'',64,top+49+l.length*18,11,400,V.GY);rr(0,top+H-1,393,1,0,V.LN)});Y+=H});h=Y}
function end(){body(1e5);return h}
V.page('noti',{end:end,body:body,appear:function(){return V.li('noti').map(function(q){return(q.t+q.x).length/2})},fixed:function(b){rr(0,0,393,104,0,'#fff');T(V.g('title'),16,86,20,800,V.BK);V.rt('모두 읽음',377,84,14,400,V.BK);V.tabs(3,b,V.li('noti').filter(function(q){return q.new==='1'}).length)}})})();

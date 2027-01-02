/* 프롬 목록. 영상(9:16): 위 제목과 아래 탭은 그대로 두고 목록만 스크롤 */
(function(){var d=VW.d,F=FO,K=d.K,TX='#3c3b42',SB='#a4a4ab',VH=(VW.d.VH||393*16/9),TOP=44,HEAD=112;
/* 목록 그리기 → 맨 아래 y */
function list(){var v=FRLIST(),y=HEAD;
 function row(c,r){d.av(c.img,46,y+34,26);K.txt(d.cut(c.n,r?190:290,16.5,600),86,y+(c.s?31:40),16.5,600,TX);if(c.s)K.txt(d.cut(c.s,r?190:290,13.5),86,y+51,13.5,400,SB);if(r){var w=K.tw(r,14,600);d.fq('heart',361-w-10,y+35,15,F.PK,{f:F.PK});d.right(r,373,y+40,14,600,F.PK)}y+=68}
 function h(a,n,e){K.txt(a,20,y+30,14,600,SB);K.txt(String(n),26+K.tw(a,14,600),y+30,14,600,F.PK);if(e)d.right(e,373,y+30,14,400,SB);y+=42}
 row({n:v.name,s:'',img:v.me});K.rr(20,y+4,353,.8,0,'#efeff2');y+=6;
 h('Best프롬친구',v.best.length);v.best.forEach(function(c){row(c,c.c)});h('프롬친구',v.friend.length);v.friend.forEach(function(c){row(c,c.c)});K.rr(20,y+4,353,.8,0,'#efeff2');y+=6;
 h('관심아티',v.like.length,'편집');v.like.forEach(function(c){row(c)});return y}
function head(){K.rr(0,0,393,HEAD,0,'#fff');K.txt('목록',20,90,25,700,TX);d.fib('uadd',322,82,24,{c:TX});d.fib('gear',362,82,24,{c:TX})}
function nav(B){K.shade(16,3,'rgba(0,0,0,.12)',function(){K.rr(18,B-76,357,58,29,'#fff')});[['user','목록'],['chat','채팅'],['play','채널'],['bag','스토어'],['more','더보기']].forEach(function(e,i){var x=57+i*70;if(!i)K.rr(x-33,B-71,66,48,24,'#f3f3f5');if(e[0]==='bag')d.path('M4.5 8h15l1 12.500h-17zM8.500 10.500V7a3.500 3.500 0 0 1 7 0v3.500',x,B-54,21,{c:TX,w:1.9});else d.fq(e[0],x,B-54,21,TX,i?{}:{f:TX});d.mid(e[1],x,B-31,10.5,i?500:700,TX)})}
var dist=0;
VW.page({el:'#snap',name:'fromm-list',scroll:true,vh:VH,
 video:function(){var q=d.scroll(dist);return{sec:q.sec,at:function(u){return{off:q.at(u).off}}}},
 draw:function(){var a=d.anim,H=a?VH:808,B=TOP+H;K.rr(0,0,393,20000,0,'#fff');var end=0;
  K.clip(0,HEAD,393,a?B-HEAD:20000,0,function(){K.G({dy:a?-a.off:0},function(){end=list()})});
  if(!a){dist=Math.max(0,end+90-(TOP+VH));B=Math.max(852,end+90)}
  head();nav(B);return B}})})();

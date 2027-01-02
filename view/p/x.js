/* X 공용: 게시물 한 줄. e={av,n,lock,m(아이디·시각),s,ph[사진],c[답글,재게시,좋아요,조회],lk 좋아요 눌림,rb,x 오른쪽 위 아이콘,ln 아래로 이은 선} → 다음 y */
(function(){var d=VW.d,A=XA,K=d.K;
d.photos=function(l,x,y,w){var n=l.length;if(!n)return 0;var g=2,h=n===1?w*.62:w*.66,hw=(w-g)/2,hh=(h-g)/2,bx=n===1?[[0,0,w,h]]:n===2?[[0,0,hw,h],[hw+g,0,hw,h]]:n===3?[[0,0,hw,h],[hw+g,0,hw,hh],[hw+g,hh+g,hw,hh]]:[[0,0,hw,hh],[hw+g,0,hw,hh],[0,hh+g,hw,hh],[hw+g,hh+g,hw,hh]];K.clip(x,y,w,h,16,function(){bx.forEach(function(b,i){d.img(l[i],x+b[0],y+b[1],b[2],b[3])})});K.rr(x,y,w,h,16,null,A.LN(),1);return h};
d.lock=function(x,y,z){var g=K.c(),X=x+z*.1,Y=y-z*.82;K.rr(X,Y+z*.4,z*.78,z*.56,z*.12,A.ik());g.save();g.strokeStyle=A.ik();g.lineWidth=z*.13;g.beginPath();g.arc(X+z*.39,Y+z*.32,z*.21,Math.PI,0);g.lineTo(X+z*.6,Y+z*.45);g.moveTo(X+z*.18,Y+z*.32);g.lineTo(X+z*.18,Y+z*.45);g.stroke();g.restore()};
/* 리트윗은 실제 X 모양. 줄 배치는 사용자 캡처: 답글·리트윗·마음·북마크·공유(그록·조회수 없음) */
d.xrt=function(x,y,z,c){d.path('M4.5 3.88l4.432 4.14-1.364 1.46L5.5 7.55V16c0 1.1.896 2 2 2H13v2H7.5c-2.209 0-4-1.79-4-4V7.55L1.432 9.48.068 8.02 4.5 3.88zM16.5 6H11V4h5.5c2.209 0 4 1.79 4 4v8.45l2.068-1.93 1.364 1.46-4.432 4.14-4.432-4.14 1.364-1.46 2.068 1.93V8c0-1.1-.896-2-2-2z',x,y,z,{f:c})};
d.xacts=function(c,y,o){o=o||{};[['rp',74,0],['rt',149,1],['ht',225,2]].forEach(function(e){var X=e[1],on=e[0]==='ht'&&o.lk,col=on?A.PK:A.sb();if(e[0]==='rt')d.xrt(X,y,20,col);else A.q(e[0],X,y,19,col,on?{f:A.PK}:{});if(c[e[2]])K.txt(c[e[2]],X+15,y+4.7,13.5,400,col)});A.q('bm',338,y,18.5,A.sb());A.q('up',375,y,18.5,A.sb())};
d.xrich=function(s){return d.tags(s,A.BL)};
d.xpost=function(e,y){if(e.rb){d.xrt(56,y+14,15,A.sb());K.txt(e.rb,68,y+19,13,700,A.sb());y+=20}
 var t=y;d.av(e.av,36,y+32,20);var z=15.5,n=d.cut(e.n,180,z,700),X=68,Y=y+27;K.txt(n,X,Y,z,700,A.ik());X+=K.tw(n,z,700)+4;if(e.lock){d.lock(X,Y,14);X+=17}K.txt(d.cut(e.m,(e.x===0?379:352)-X,15),X,Y,15,400,A.sb());if(e.x!==0)A.q(e.x||'more',367,Y-5,e.x?17:18,e.x?A.ik():A.sb());
 y=d.para(d.xrich(e.s),68,Y+20.5,309,z,20.5,A.ik());y-=14;var h=d.photos(e.ph||[],68,y+4,309);if(h)y+=h+10;if(e.sp){var sh=309*XSpin.ratio;d.img(e.sp,68,y+4,309,sh,0,{bg:'transparent'});y+=sh+10}d.xacts(e.c,y+14,{lk:e.lk});y+=34;if(e.ln)K.rr(35,t+58,2,y-t-46,1,A.LN());else K.rr(0,y,393,.8,0,A.LN());return y};
d.tabrow=function(l,at,y){var w=393/l.length;l.forEach(function(s,i){var on=i===at;d.mid(s,(i+.5)*w,y+28,15.5,on?700:500,on?A.ik():A.sb());if(on){var u=K.tw(s,15.5,700);K.rr((i+.5)*w-u/2,y+41,u,4,2,A.BL)}});K.rr(0,y+45,393,.8,0,A.LN());return y+46};
d.xfab=function(b){A.fab?0:0;K.shade(14,4,'rgba(0,0,0,.2)',function(){K.cir(346,b,28,A.BL)});A.q('pls',346,b,25,'#fff',{w:2.4})};
/* X 화면 공용: 영상(9:16)은 머리를 그대로 두고 끝까지 스크롤(방향·속도는 미리보기 창에서).
   o={el,name, head()→본문 시작 y, body(y)→끝 y, pad 아래 빈 곳, over(off) 스크롤 중 위에 덮는 것, fab()→파란 쓰기 단추} */
d.xpage=function(o){var VH=(VW.d.VH||393*16/9),end=0,pad=o.pad==null?20:o.pad;
 VW.page({el:o.el,name:o.name,scroll:true,dir:true,vw:1080,vh:VH,
  video:function(){var dist=Math.max(0,end-(44+VH)),q=d.scroll(dist);return d.dir()==='up'?{sec:q.sec,at:function(u){return{off:dist-q.at(u).off}}}:q},
  draw:function(){var an=d.anim,y,B;K.rr(0,0,393,20000,0,A.bgc());var top=o.head?o.head():44;
   if(an){B=44+VH;K.clip(0,top,393,B-top,0,function(){K.G({dy:-an.off},function(){o.body(top)})});if(o.over)o.over(an.off)}else{y=o.body(top);end=y+pad;B=Math.max(852,y+pad)}
   if(o.fab&&o.fab())d.xfab(B-60);return an?B:y+pad}})};
})();

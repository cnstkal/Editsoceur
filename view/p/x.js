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
/* 작성 단추: 탭바가 펴져 있으면 그 위, 줄어들면(k=1) 오른쪽 아래 같은 줄로 */
d.xfab=function(B,k){var y=B-61-74*(1-k);K.shade(14,4,'rgba(0,0,0,.2)',function(){K.cir(343,y,28+2*k,A.BL)});A.q('pls',343,y,25,'#fff',{w:2.4})};
/* 떠 있는 유리 탭바(2026년 12월): 공식 시연 장면을 잰 것. 홈·검색·그록·알림·채팅, 고른 것은 바탕 표시 없이 진하게 채워지고 나머지는 흐림. 스크롤하면 홈만 남음 */
var tmp=document.createElement('canvas'),TX=function(i){return 61.6+67.4*i};
function ico(i,x,y,on,c){var n=['home','find','grok','bell'][i],z=27;
  if(i===4){d.path('M12.300 3.200a8.800 8.800 0 11-4.300 16.500c-1.300.8-3 1.300-4.700 1.200.9-1.100 1.400-2.300 1.300-3.500A8.800 8.800 0 0112.300 3.200z',x,y,z,on?{c:c,f:c,w:2}:{c:c,w:2});return}
  if(on&&(i===0||i===3)){A.q(n,x,y,z,c,{f:c});if(i===0)K.rr(x-2.300,y+3.500,4.600,7,2,'#f6f6f7')}else A.q(n,x,y,z,c,{w:on?2.800:2})}
d.xnav=function(at,k,B,pr){k=Math.max(0,Math.min(1,k));var g=K.c(),h=60,y=B-91,w=353+(60-353)*k,x=20,m=g.getTransform(),z=m.a||1;
  g.save();g.shadowColor='rgba(0,0,0,.14)';g.shadowBlur=20*z;g.shadowOffsetY=5*z;g.beginPath();g.rect(-10,y-60,420,h+160);g.roundRect(x,y,w,h,h/2);g.clip('evenodd');K.rr(x,y,w,h,h/2,'#fff');g.restore();
  /* 뒤의 글이 흐리게 비침 */try{tmp.width=36;tmp.height=8;var t=tmp.getContext('2d');t.drawImage(g.canvas,m.a*x+m.e,m.d*y+m.f,m.a*w,m.d*h,0,0,36,8);K.clip(x,y,w,h,h/2,function(){g.drawImage(tmp,.5,.5,35,7,x,y,w,h)})}catch(e){}
  K.rr(x,y,w,h,h/2,'rgba(250,250,251,.8)');K.rr(x+.5,y+.5,w-1,h-1,h/2-.5,null,'rgba(255,255,255,.9)',1);K.rr(x,y,w,h,h/2,null,'rgba(0,0,0,.14)',.6);
  var to=pr?pr[0]:at,fr=pr?pr[2]:-1,ch=pr?pr[3]:1;
  K.clip(x,y,w,h,h/2,function(){for(var i=4;i>=0;i--)(function(i){var X=i?TX(i):TX(0)+(50-TX(0))*k,Y=y+h/2,on=i===to?ch:i===fr?1-ch:0,a=i?1-Math.min(1,k*2.5):1;if(a<=0)return;if(!i)on=Math.max(on,k);
    K.G({a:a,s:pr&&pr[0]===i?1-.12*pr[1]:1,x:X,y:Y},function(){if(on<1)K.G({a:1-on},function(){ico(i,X,Y,false,'#7b838a')});if(on>0)K.G({a:on},function(){ico(i,X,Y,true,A.ik())})})})(i)})};
/* X 화면 공용: 영상(9:16)은 머리를 그대로 두고 끝까지 스크롤(방향·속도는 미리보기 창에서).
   o={el,name, head()→본문 시작 y, body(y)→끝 y, pad 아래 빈 곳, over(off) 스크롤 중 위에 덮는 것, fab()→파란 쓰기 단추, tab 아래 탭 번호(있으면 유리 탭바)} */
d.xpage=function(o){var VH=(VW.d.VH||393*16/9),end=0,T=o.tab!=null,PF=/[?&]pf=1/.test(location.search),pad=T?110:o.pad==null?20:o.pad,NEAR=60;
 VW.page({el:o.el,name:o.name,tab:o.tab,scroll:true,dir:true,vw:1080,vh:VH,
  video:function(){var dist=Math.max(0,end-(44+VH)),q=d.scroll(dist);return d.dir()==='up'?{sec:q.sec,at:function(u){return{off:dist-q.at(u).off,up:1}}}:T&&PF&&dist>NEAR?{sec:q.sec+.6,at:function(u){/* 이어붙일 때: 다른 탭을 누르려면 살짝 올려 탭바를 다시 폄 */var e=Math.max(0,Math.min(1,(u-q.sec)/.4));e=1-Math.pow(1-e,3);return{off:q.at(Math.min(u,q.sec)).off-NEAR*e,e:e}}}:q},
  draw:function(){var M=VW.mix;if(M){K.c().drawImage(M.src,0,44,393,d.VH||808);d.xnav(M.at,M.k,44+(d.VH||808),M.pr);return 852}var an=d.anim,y,B,k=0;K.rr(0,0,393,20000,0,A.bgc());var top=o.head?o.head():44;
   if(an){B=44+VH;K.clip(0,top,393,B-top,0,function(){K.G({dy:-an.off},function(){o.body(top)})});if(o.over)o.over(an.off)}else{y=o.body(top);end=y+pad;B=Math.max(852,y+pad)}
   if(T&&an&&!an.up)k=Math.max(0,Math.min(1,an.off/NEAR))*(1-(an.e||0));if(o.fab&&o.fab())d.xfab(T?B:B+1,T?k:1);if(T){VW.navk=k;if(!VW.bare)d.xnav(o.tab,k,B)}return an||T?B:y+pad}})};
})();

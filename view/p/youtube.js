/* 유튜브 화면들이 같이 쓰는 조각. 모바일은 youtube/base.js·05-set.js 를 그대로, PC 는 youtube/pc.html(폭 1280)에서 잰 자리 */
(function(){var d=VW.d,K=d.K,Y=YT,P=Y.P,CO=[['#7b5cff','#b9a7ff'],['#ff7a59','#ffb199'],['#2fa8a0','#8ee0d6'],['#3a78f2','#9dbcff'],['#e0508c','#ffa9cc'],['#5d9b3a','#b6dc94']];
var y=d.yt={
 th:function(u,i,x,Y0,w,h,r,s){d.img(u,x,Y0,w,h,r||0,{no:function(){Y.vid(i,x,Y0,w,h,0)}});if(s){var z=w<200?11:12,q=K.tw(s,z,600)+9;K.rr(x+w-q-6,Y0+h-22,q,18,4,'rgba(0,0,0,.8)');d.mid(s,x+w-6-q/2,Y0+h-9,z,600,'#fff')}},
 av:function(u,x,Y0,r,n,i){d.av(u,x,Y0,r,{no:function(){var c=CO[(i||0)%6];K.rr(x-r,Y0-r,r*2,r*2,0,K.grad(x-r,Y0-r,x+r,Y0+r,[c[1],c[0]]));d.mid((Array.from(String(n||'').replace(/^@/,''))[0]||'?').toUpperCase(),x,Y0+r*.36,r,700,'#fff')}})},
 meta:function(e){var a=[];[].forEach.call(e.childNodes,function(n){var t=(n.textContent||'').replace(/^▷/,'').trim();if(t&&t!=='·'&&n.nodeName!=='svg')a.push(n.textContent[0]==='▷'?'조회수 '+t+'회':t)});return a.join(' · ')},
 /* YT.card 그대로, 글과 사진만 */
 card:function(c,Y0){var p=P();y.th(c.u,c.i,0,Y0,393,221,0,c.d);if(c.pg){K.rr(0,Y0+218,393,3,0,'rgba(255,255,255,.35)');K.rr(0,Y0+218,393*c.pg,3,0,Y.RED)}y.av(c.av,30,Y0+252,18,c.ch,c.i);var n=Y.para(c.n,60,Y0+251,290,15,600,p.ink,2,20);K.txt(d.cut(c.m,290,12.5,400),60,Y0+251+n*20,12.5,400,p.sub);Y.icon('dots',378,Y0+245,20,p.ink);return Y0+Y.CH},
 /* 댓글 하나: 사진 · @아이디 · 시간 / 글 / 좋아요·싫어요·답글 / 파란 '답글 N개' */
 cm:function(e,i,Y0){var p=P(),h=e.querySelector('.mh'),t=[];[].forEach.call(h.childNodes,function(n){if(n.nodeType===3)t.push(n.textContent.trim())});var a=e.querySelector('.mav'),u=d.src(a),name=String(t[0]||'').replace(/^@+/,''),L=e.querySelectorAll('.ma > span:not(.mlk):not(.mdk)'),r=/([\d.,천만]+)개/.exec(d.g(e,'.mr')),lk=e.querySelector('.mlk svg, .ma svg'),dk=e.querySelector('.mdk svg'),on=function(s){return s&&/^#0f/.test(s.getAttribute('fill')||'')},n=L[0]?L[0].textContent:'';
  d.yt.av(u,28,Y0+22,16,name||(a?a.textContent:''),i);K.txt(d.cut('@'+name+(t[1]?' · '+t[1]:''),300,12.5,400),54,Y0+19,12.5,400,p.sub);Y.icon('dots',377,Y0+16,16,p.ink);
  var k=Y.para(e.querySelector('.mt').textContent,54,Y0+40,315,14.5,400,p.ink,0,20),z=Y0+40+(Math.max(1,k)-1)*20+24;
  Y.icon(on(lk)?'likef':'like',62,z,17,p.ink);var x=76;if(n&&n!=='0'){K.txt(n,x,z+4.5,12.5,400,p.ink);x+=K.tw(n,12.5,400)+4}Y.icon(on(dk)?'dislikef':'dislike',x+22,z+1,17,p.ink);Y.icon('cmt',x+66,z+1,17,p.ink);z+=16;
  if(r){z+=18;K.txt('답글 '+r[1]+'개',54,z,13.5,600,Y.BLU);Y.icon('down',62+K.tw('답글 '+r[1]+'개',13.5,600),z-5,11,Y.BLU);z+=8}return z+12},
 /* 댓글 창 전체. y0 창 위, chips [[글,켜짐]], items .mi 들, ph 입력칸 글('' 이면 입력칸 없음) → 맨 아래 y */
 sheet:function(y0,title,chips,items,ph,o){var p=P();o=o||{};K.clip(0,y0,393,20000,0,function(){K.rr(0,y0,393,20040,16,p.sh)});K.rr(178,y0+9,37,4,2,'rgba(128,128,128,.45)');K.txt(title,16,y0+44,17,700,p.ink);Y.icon('x',368,y0+38,22,p.ink);
  var X=16;chips.forEach(function(c){if(!c[0])return;var w=K.tw(c[0],13.5,600)+24;K.rr(X,y0+60,w,32,8,c[1]?p.sel:p.chip);d.mid(c[0],X+w/2,y0+81,13.5,600,c[1]?p.selt:p.ink);X+=w+8});K.rr(0,y0+104,393,.7,0,p.ln);
  var y=y0+108;items.forEach(function(e,i){y=d.it(y,function(){return d.yt.cm(e,i,y)})});var B=Math.max(852,y+(ph?66:0));if(d.hid)return B;
  if(ph){var iy=B-66;K.rr(0,iy,393,400,0,p.sh);K.rr(0,iy,393,.7,0,p.ln);Y.me(30,iy+32,15);K.rr(56,iy+14,323,36,18,p.chip);K.txt(d.cut(ph,280,14,400),72,iy+37,14,400,p.sub)}return B}};
/* ── PC ── */
var I='#0f0f0f',S='#606060',G='#f2f2f2',ic=MM.ico;
y.b=function(s,x,t,h,z,w,c){K.txt(s,x,t+h/2+z*.355,z,w||400,c||I)};
y.num=function(v){return String(v==null?'':v).replace(/^조회수\s*/,'').replace(/\s*(명|개|회)$/,'').trim()};
/* 썸네일 아래 빨간 재생바. p 는 본 만큼(0~100), 0 이면 없음 */
y.prog=function(x,t,w,h,p){p=Math.max(0,Math.min(100,+p||0))/100;if(!p)return;K.clip(x,t,w,h,11,function(){K.rr(x,t+h-4,w,4,0,'rgba(140,140,140,.85)');K.rr(x,t+h-4,w*p,4,0,'#ff0033')})};
/* 옆으로 넘기는 둥근 > 단추 */
y.arrow=function(x,t,r){K.G({},function(){K.cir(x,t,r+1,'rgba(0,0,0,.12)');K.cir(x,t,r,'#fff')});ic('caret-right',x,t,r,I)};
y.cursor=function(x,t){var g=K.c();g.save();g.translate(x,t);var cs=window.CURSOR_K?CURSOR_K():1;g.scale(1.25*cs,1.25*cs);var p=new Path2D('M0 0V17.5L4.2 13.6L7 20L10 18.7L7.2 12.4H13Z');g.lineJoin='round';g.strokeStyle='#fff';g.lineWidth=2.6;g.stroke(p);g.fillStyle='#000';g.fill(p);g.restore()};
/* PC 머리·왼쪽. 왼쪽 메뉴의 맨 아래 y 를 돌려줌 */
y.pc=function(o){if(o.nobg){K.rr(0,0,1280,56,0,'#fff');K.rr(0,56,o.slim?72:240,20000,0,'#fff')}else K.rr(0,0,1280,9000,0,'#fff');
 ic('list',36,28,24,I);K.rr(68,16.5,32,23,7,'#ff0033');ic('play',84,28,13,'#fff',1);y.b('YouTube',106,16,24,20,800);
 K.G({},function(){K.rr(295,8,640,40,20,'#fff','#ccc',1);K.clip(873,8,62,40,0,function(){K.rr(853,8.5,81.5,39,19.5,'#f8f8f8','#ccc',1)});K.rr(873,8,1,40,0,'#ccc')});ic('magnifying-glass',904,28,21,I);y.b(o.sr||'검색',314,8,40,16,400,'#757575');
 K.rr(1076.7,10,91.3,36,18,G);ic('plus',1101.7,28,20,I);y.b('만들기',1117,10,36,14,600);ic('bell',1200,28,24,I);y.av(o.me||'',1248,28,16,'나',0);
 if(o.slim){[['house','홈'],['lightning','Shorts'],['broadcast','라이브'],['cards','구독'],['user-circle','내 페이지']].forEach(function(e,i){ic(e[0],36,86+i*70,23,I);d.mid(e[1],36,112.7+i*70,10.5,400,I)});return 446}
 function r(n,s,t,on,f){if(on)K.rr(12,t,216,40,10,G);ic(n,35.5,t+20,23,I,on);y.b(s,67,t,40,14,on?700:400)}function hr(t){K.rr(12,t,216,1,0,'#e5e5e5')}function h(s,t){y.b(s,24,t,31,16,700)}
 var L=o.subs||[],Z=(L.length-3)*40;r('house','홈',62,o.on==='h');r('lightning','Shorts',102);hr(153);h('구독',165);L.forEach(function(e,i){var t=196+i*40;if(o.on===i)K.rr(12,t,216,40,10,G);y.av(e.u,36,t+20,12,e.n,i+1);y.b(d.cut(e.n||'',150,14,400),68,t,40,14,o.on===i?700:400)});r('cards','모든 구독',316+Z);hr(367+Z);h('내 페이지',379+Z);r('clock-counter-clockwise','시청 기록',410+Z);hr(461+Z);h('탐색',473+Z);[['broadcast','라이브'],['music-notes','음악 라이브'],['game-controller','게임 라이브'],['person-simple-walk','스포츠 라이브'],['chats-circle','토크 라이브'],['film-strip','Shorts 라이브']].forEach(function(e,i){r(e[0],e[1],504+Z+i*40)});hr(755+Z);r('gear','설정',767+Z);return 817+Z};
y.gcard=function(c,i,x,t,w){y.th(c.u,i,x,t,w,w*.5625,12,c.d);var a=t+w*.5625+12;y.av(c.av||'',x+18,a+18,18,c.ch,i);var L=d.flow([[c.n,{w:600}]],w-100,16);if(L.length>2){L=L.slice(0,2)}d.put(L,x+48,a+16.5,16,21.6,I);var b=a+L.length*21.6+4;y.b(c.ch,x+48,b,15,13,400,S);y.b(c.m,x+48,b+19,15,13,400,S);ic('dots-three-vertical',x+w-20,a+20,20,I);return b+34}
})();

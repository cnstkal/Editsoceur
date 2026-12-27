/* 유튜브 화면들이 같이 쓰는 조각. 모바일은 youtube/base.js·05-set.js 를 그대로, PC 는 youtube/pc.html(폭 1280)에서 잰 자리 */
(function(){var d=VW.d,K=d.K,Y=YT,P=Y.P,CO=[['#7b5cff','#b9a7ff'],['#ff7a59','#ffb199'],['#2fa8a0','#8ee0d6'],['#3a78f2','#9dbcff'],['#e0508c','#ffa9cc'],['#5d9b3a','#b6dc94']];
var y=d.yt={
 th:function(u,i,x,Y0,w,h,r,s){d.img(u,x,Y0,w,h,r||0,{no:function(){Y.vid(i,x,Y0,w,h,0)}});if(s){var z=w<200?11:12,q=K.tw(s,z,600)+9;K.rr(x+w-q-6,Y0+h-22,q,18,4,'rgba(0,0,0,.8)');d.mid(s,x+w-6-q/2,Y0+h-9,z,600,'#fff')}},
 av:function(u,x,Y0,r,n,i){d.av(u,x,Y0,r,{no:function(){var c=CO[(i||0)%6];K.rr(x-r,Y0-r,r*2,r*2,0,K.grad(x-r,Y0-r,x+r,Y0+r,[c[1],c[0]]));d.mid((Array.from(String(n||'').replace(/^@/,''))[0]||'?').toUpperCase(),x,Y0+r*.36,r,700,'#fff')}})},
 meta:function(e){var a=[];[].forEach.call(e.childNodes,function(n){var t=(n.textContent||'').replace(/^▷/,'').trim();if(t&&t!=='·'&&n.nodeName!=='svg')a.push(n.textContent[0]==='▷'?'조회수 '+t+'회':t)});return a.join(' · ')},
 /* YT.card 그대로, 글과 사진만 */
 card:function(c,Y0){var p=P();y.th(c.u,c.i,0,Y0,393,221,0,c.d);if(c.pg){K.rr(0,Y0+218,393,3,0,'rgba(255,255,255,.35)');K.rr(0,Y0+218,393*c.pg,3,0,Y.RED)}y.av(c.av,30,Y0+252,18,c.ch,c.i);var n=Y.para(c.n,60,Y0+251,290,15,600,p.ink,2,20);K.txt(d.cut(c.m,290,12.5,400),60,Y0+251+n*20,12.5,400,p.sub);Y.icon('dots',378,Y0+245,20,p.ink);return Y0+Y.CH},
 /* 댓글 하나: 05-set.js 의 item 그대로 */
 cm:function(e,i,Y0){var h=e.querySelector('.mh'),t=[];[].forEach.call(h.childNodes,function(n){if(n.nodeType===3)t.push(n.textContent.trim())});var a=e.querySelector('.mav'),u=d.src(a),id='v'+i;if(u)K.O.img['tk_cm'+id]=d.pic(u)||undefined;else delete K.O.img['tk_cm'+id];
  var L=e.querySelectorAll('.ma > span:not(.mlk):not(.mdk)'),r=/([\d.,천만]+)개/.exec(d.g(e,'.mr')),lk=e.querySelector('.mlk svg, .ma svg'),f=lk&&/^#0f/.test(lk.getAttribute('fill')||'');
  var c=[i,t[0]||'',t[1]||'',e.querySelector('.mt').textContent,L[0]?L[0].textContent:'0',r?r[1]:0,id,0],o={};K.O.lang='ko';Y.item(c,0,Y0,o);if(f)like(c,Y0);return Y0+Y.ih(c,{})}};
function like(c,Y0){var p=P(),n=Y.wrapT(c[3],308,15.5,400).length,I=Y0+12+24.7+(Math.max(1,n)-1)*22+29.7,g=K.c();g.save();g.translate(55.7,I);g.scale(20/24,20/24);g.translate(-12,-12);g.fillStyle=p.ink;g.fill(new Path2D('M4.1 18.7V12.4H6.8C7.9 12.4 8.4 11.7 8.7 10.7L10.8 3.7C12.9 4 14 5.3 13.6 7.2L12.9 10.7H18.2C20.1 10.7 21 12 20.3 13.5C20.6 14.3 20.2 15.2 19.5 15.7C19.7 16.7 19.3 17.6 18.6 18.1C18.4 19.6 17.6 20.4 16.2 20.4H12C9.8 20.4 8.5 18.7 6.8 18.7Z'));g.restore()}
/* ── PC ── */
var I='#0f0f0f',S='#606060',G='#f2f2f2',ic=MM.ico;
y.b=function(s,x,t,h,z,w,c){K.txt(s,x,t+h/2+z*.355,z,w||400,c||I)};
y.pc=function(o){K.rr(0,0,1280,9000,0,'#fff');
 ic('list',36,28,24,I);K.rr(68,16.5,32,23,7,'#ff0033');ic('play',84,28,13,'#fff',1);y.b('YouTube',106,16,24,20,800);
 K.G({},function(){K.rr(295,8,640,40,20,'#fff','#ccc',1);K.clip(873,8,62,40,0,function(){K.rr(853,8.5,81.5,39,19.5,'#f8f8f8','#ccc',1)});K.rr(873,8,1,40,0,'#ccc')});ic('magnifying-glass',904,28,21,I);y.b(o.sr||'검색',314,8,40,16,400,'#757575');
 K.rr(1076.7,10,91.3,36,18,G);ic('plus',1101.7,28,20,I);y.b('만들기',1117,10,36,14,600);ic('bell',1200,28,24,I);y.av(o.me||'',1248,28,16,'나',0);
 if(o.slim){[['house','홈'],['lightning','Shorts'],['broadcast','라이브'],['cards','구독'],['user-circle','내 페이지']].forEach(function(e,i){ic(e[0],36,86+i*70,23,I);d.mid(e[1],36,112.7+i*70,10.5,400,I)});return}
 function r(n,s,t,on,f){if(on)K.rr(12,t,216,40,10,G);ic(n,35.5,t+20,23,I,on);y.b(s,67,t,40,14,on?700:400)}function hr(t){K.rr(12,t,216,1,0,'#e5e5e5')}function h(s,t){y.b(s,24,t,31,16,700)}
 r('house','홈',62,o.on==='h');r('lightning','Shorts',102);hr(153);h('구독',165);(o.subs||[]).slice(0,3).forEach(function(e,i){var t=196+i*40;if(o.on===i)K.rr(12,t,216,40,10,G);y.av(e.u,36,t+20,12,e.n,i+1);y.b(d.cut(e.n,120,14,400),68,t,40,14,o.on===i?700:400)});r('cards','모든 구독',316);hr(367);h('내 페이지',379);r('clock-counter-clockwise','시청 기록',410);hr(461);h('탐색',473);[['broadcast','라이브'],['music-notes','음악 라이브'],['game-controller','게임 라이브'],['person-simple-walk','스포츠 라이브'],['chats-circle','토크 라이브'],['film-strip','Shorts 라이브']].forEach(function(e,i){r(e[0],e[1],504+i*40)});hr(755);r('gear','설정',767)};
y.gcard=function(c,i,x,t,w){y.th(c.u,i,x,t,w,w*.5625,12,c.d);var a=t+w*.5625+12;y.av(c.av||'',x+18,a+18,18,c.ch,i);var L=d.flow([[c.n,{w:600}]],w-100,16);if(L.length>2){L=L.slice(0,2)}d.put(L,x+48,a+16.5,16,21.6,I);var b=a+L.length*21.6+4;y.b(c.ch,x+48,b,15,13,400,S);y.b(c.m,x+48,b+19,15,13,400,S);ic('dots-three-vertical',x+w-20,a+20,20,I);return b+34}
})();

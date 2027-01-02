/* 틴더 화면 8개(스와이프·프로필 상세·매치·LIKE·둘러보기·채팅 목록·대화방·내 프로필)와 이어붙인 영상. 값은 tinder/main.js 의 window.TDM.
   스와이프 카드·단추·아래 메뉴는 사용자가 준 실제 화면을 잰 것, 나머지는 Edit_video 틴더(view/lib/tinder)의 자리와 그림 */
(function(){var d=VW.d,T=TD,K=d.K,O=K.O,W='#fff',VH=(VW.d.VH||393*16/9),CUT=808-VH; /* 영상은 아래쪽 것들이 CUT 만큼 올라옴 */
var EM={'진지한 연애':'love','장기적인 관계':'long','진지한 관계를 원하지만 가벼운 만남도 괜찮음':'open','가벼운 만남을 원하지만 진지한 관계도 괜찮음':'short','가벼운 만남':'fun','새로운 친구':'friend','아직 잘 모르겠음':'think'};
/* 관계 목표 이모지는 아이폰 이모지 그림(view/img/tinder) */
/* 이모지 뒤 빛 색 */
var GLOW={love:'235,70,190',long:'255,80,130',open:'255,70,70',short:'255,140,40',fun:'150,90,255',friend:'50,160,255',think:'240,200,50'};
function emoji(n){return d.pic(window.VIEW_ROOT+'img/tinder/'+n+'.png')}
Object.keys(EM).forEach(function(k){emoji(EM[k])});
var IDX={like:0,nope:1,super:2},BTN={like:3,nope:1,super:2},DIR={like:[1,0],nope:[-1,0],super:[0,-1]};
/* 단추·아래 메뉴 자리는 실제 틴더 화면을 잰 것 */
var BX=[44.7,120.5,196.3,272.5,348],BR=[24,31.5,23.5,31.5,23.5],BY=712.5,BG='#141111';
function clamp(k){return Math.max(0,Math.min(1,k))}
function out(k){return 1-Math.pow(1-clamp(k),3)}
function line(p,x,y,z,c,w,v){d.path(p,x,y,z,{c:c,w:w,vb:v})}
function glow(x,y,r,c){var g=K.c(),q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba('+c+',.8)');q.addColorStop(.45,'rgba('+c+',.45)');q.addColorStop(1,'rgba('+c+',0)');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}
/* 카드 한 장. 화면 높이 H(미리보기 808, 영상 9:16). 아래 모서리만 둥글고, 끌릴 때(all)는 네 모서리 */
function card(p,H,all,n){n=n||0;var im0=shots(p)[n]||'';
 var off=H-808,B=760+off,im=im0?d.pic(im0):null,ph=B-44;
 K.clip(0,all?44:4,393,all?ph:B-4,34,function(){K.rr(0,0,393,B,0,K.grad(0,44,0,B,['#a99e8c','#8d8372']));
  if(im){var z=(p.zoom||100)/100,k=Math.max(393/im.naturalWidth,ph/im.naturalHeight)*z,w=im.naturalWidth*k,h=im.naturalHeight*k;K.c().drawImage(im,(393-w)*p.posX/100,44+(ph-h)*p.pos/100,w,h)}
  K.rr(0,44,393,100,0,K.grad(0,44,0,144,['rgba(0,0,0,.45)','rgba(0,0,0,0)']));
  K.rr(0,B-285,393,285,0,K.grad(0,B-285,0,B,['rgba(18,15,15,0)','rgba(18,15,15,.66)','rgba(18,15,15,.95)','rgba(18,15,15,.97)']))});
 var N=shots(p).length;if(N>1)for(var j=0,bw=(353-(N-1)*5)/N;j<N;j++)K.rr(20+j*(bw+5),114,bw,3.5,1.75,j===n?W:'rgba(255,255,255,.38)');
 var Y=600+off;
 if(p.badge){var s='내가 받은 LIKE',sw=K.tw(s,13.5,500)+31;K.rr(16,Y-56.5,sw,25,12.5,'#eebd0a');K.txt(s,24,Y-39.3,13.5,500,'#191300');line('M9 5l7 7-7 7',16+sw-12,Y-44,12,'#191300',2.6)}
 var n=d.cut(p.name,270,29,500);K.txt(n,17,Y,29,500,W);K.txt(p.age,17+K.tw(n,29,500)+11,Y,29,400,W);
 K.cir(21,Y+21.5,4.8,null,W,1.9);line('M24.6 25.1l3.4 3.4',24,Y+24,48,W,3.8,48);K.txt('내가 찾는 관계',36,Y+28,15.5,400,W);
 var cy=Y+54,e=emoji(EM[p.goal]||'love');glow(32,cy,27,GLOW[EM[p.goal]||'love']);if(e)K.c().drawImage(e,32-13,cy-13,26,26);
 var gz=Math.min(20,20*322/K.tw(p.goal,20,500));K.txt(p.goal,57,Y+61,gz,500,W); /* 긴 목표는 글자를 줄여 다 보이게 */
 var uy=590+off;K.cir(361.5,uy,16,'rgba(16,13,13,.82)','rgba(255,255,255,.08)',1);line('M12 20V5M5.5 11.5 12 5l6.5 6.5',361.5,uy,21,W,3.6)}
/* 더 볼 카드가 없을 때 */
function none(){K.rr(0,44,393,808,0,BG);var y=44+VH*.46;K.cir(196.5,y,96,'rgba(255,60,90,.14)');K.cir(196.5,y,58,'rgba(255,60,90,.24)');K.cir(196.5,y,36,W);T.flame(196.5,y,44);d.mid('근처에 있는 사람을 찾는 중...',196.5,y+140,16,600,'rgba(255,255,255,.7)')}
/* 위 탭(고정) */
function tabs(){
 line('M11 6h10M3 18h10',28,83.5,27,W,2.2);K.cir(21,76.5,4,null,W,2.2);K.cir(35,90.5,4,null,W,2.2);
 K.rr(54,67,91,33.5,16.75,'rgba(16,13,13,.82)');d.mid('FOR YOU',99.5,89,15,500,W);
 d.mid('더블 데이트',198.5,89,15.5,400,W);d.mid('별자리',283.5,89,15.5,400,W);K.clip(330,66,13,36,0,function(){K.txt('두근두근',332,89,15.5,400,'rgba(255,255,255,.4)')});
 d.path('M13.5 2 4.5 13.8h6L9.5 22 19.5 9.8h-6z',361,83.5,25,{f:'#ff9be4',c:'#ff9be4',w:1.2})}
/* 반응 단추. act={p:{번호:눌림},k:{번호:켜짐}} */
function buttons(y,act){act=act||{};var on=['#f5b921','#ff4458','#3f8cff','#ea1a10','#3f8cff'];
 BX.forEach(function(x,i){var p=(act.p||{})[i]||0,k=(act.k||{})[i]||0,r=BR[i],lit=k>.3&&k<.85;
  K.G({s:1-.12*p+.12*Math.sin(Math.PI*clamp(k)),x:x,y:y},function(){K.cir(x,y,r,lit?on[i]:'rgba(20,17,17,.96)','rgba(255,255,255,.09)',1);
   if(i===0)line('M4 4v6h6M5.2 14.5A7.8 7.8 0 1 0 6.8 6.8L4 10',x,y,24,W,3);
   else if(i===1)line('M5.5 5.5l13 13M18.5 5.5l-13 13',x,y,33,W,4.2);
   else if(i===2)d.path('m12 2.5 2.9 6.2 6.6.7-5 4.5 1.5 6.6L12 17.1l-6 3.4 1.5-6.6-5-4.5 6.6-.7z',x,y,28,{f:lit?W:'#9db9ea',c:lit?W:'#9db9ea',w:1.6});
   else if(i===3)d.path('M12 21s-9-5.6-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.4-9 12-9 12z',x,y+1,36,{f:lit?W:'#ea1a10'});
   else d.path('M21 3 3 10.2l7.3 2.7 2.9 7.3z',x,y,27,{f:'#9db9ea',c:'#9db9ea',w:1.6})})})}
/* 아래 메뉴(홈 막대 없음). L 이면 밝은 화면용 유리 막대 */
var NX=[62,129,196,264,332],NAT=null;
function nav(at,L,dy){if(NAT!=null)at=NAT;var x=NX,y=793+dy,c=L?T.ik():W,px=25+at*67.5;
 if(L)T.glass(22,770+dy,349,60,30);else K.rr(22,770+dy,349,60,30,'#171414','rgba(255,255,255,.12)',1);K.rr(px,773+dy,74,54,27,L?'rgba(0,0,0,.065)':'#343030');
 d.path('M12 2c.6 4.3 6.5 6.4 6.5 12.3a6.5 6.5 0 0 1-13 0c0-2.6 1.3-4.3 2.6-5.6.2 1.700.9 2.800 1.9 3.200C9.400 7.800 10.200 4.300 12 2z',x[0],y,24,{f:c});
 K.cir(x[1],y,9.5,null,c,1.8);d.path('m16 8-2.3 5.700L8 16l2.3-5.700z',x[1],y,21,{f:c});
 line('M12 20s-8.5-5.3-8.5-11.2A4.7 4.7 0 0 1 12 6a4.7 4.7 0 0 1 8.5 2.8C20.5 14.7 12 20 12 20z',x[2],y,24,c,1.9);
 line('M12 3.5c5 0 9 3.400 9 7.800s-4 7.8-9 7.8c-1 0-2-.1-2.9-.4L4 21l1.3-4.2C3.900 15.400 3 13.500 3 11.300 3 6.900 7 3.500 12 3.500z',x[3],y,23,c,1.9);
 K.cir(x[4],y-5,4.3,null,c,1.8);line('M4.5 20.500v-1.200c0-3 3.2-4.800 7.5-4.800s7.500 1.800 7.500 4.800v1.200z',x[4],y+1,23,c,1.8);
 ['스와이프','둘러보기','LIKE','채팅','프로필'].forEach(function(t,i){d.mid(t,x[i],819+dy,10.5,500,c)});
 var n=String(M().cnt||'');if(n&&n!=='0'){var bw=K.tw(n,10.5,500)+11;K.rr(x[2]+4,778+dy,bw,16,8,'#d0140c');d.mid(n,x[2]+4+bw/2,789.8+dy,10.5,500,W)}}
function chrome(H,act){var off=H-808;tabs();buttons(BY+off,act);nav(0,0,off)}

/* ── 자료 ── */
function M(){return window.TDM}
function who(id){var l=M().ps;return l.filter(function(p){return p.id===id})[0]||l[0]||{name:'',age:'',goal:'',tags:''}}
function shots(p){return[p.img,p.img2,p.img3].filter(Boolean)}
function face(p,x,y,w,h,r,src){var u=src==null?shots(p)[0]:src;if(u)d.img(u,x,y,w,h,r,{x:(p.posX==null?50:p.posX)/100,y:(p.pos==null?20:p.pos)/100,z:(p.zoom||100)/100});else K.rr(x,y,w,h,r,K.grad(x,y,x,y+h,['#b9ae9c','#8d8372']))}
function av(p,x,y,r){face(p,x-r,y-r,2*r,2*r,r)}
/* 흐린 사진: 아주 작게 줄였다가 늘림(아이폰에서도 됨) */
function blur(p,x,y,w,h,r){var u=shots(p)[0],im=u&&d.pic(u);if(!im)return face(p,x,y,w,h,r);var c=document.createElement('canvas'),g=c.getContext('2d'),k=Math.max(8/im.naturalWidth,11/im.naturalHeight),a=im.naturalWidth*k,b=im.naturalHeight*k;c.width=8;c.height=11;g.imageSmoothingQuality='high';g.drawImage(im,(8-a)/2,(11-b)*.2,a,b);
 var m=document.createElement('canvas'),q=m.getContext('2d');m.width=48;m.height=66;q.imageSmoothingEnabled=true;q.imageSmoothingQuality='high';q.drawImage(c,0,0,48,66);K.clip(x,y,w,h,r,function(){var z=K.c();z.imageSmoothingEnabled=true;z.imageSmoothingQuality='high';z.drawImage(m,x-w*.08,y-h*.08,w*1.16,h*1.16)})}
function tags(p){return String(p.tags||'').split(',').map(function(s){return s.trim()}).filter(Boolean)}
function likers(){return M().ps.filter(function(p){return p.badge})}
function fresh(){return M().ps.filter(function(p){return p.lst==='new'})}
function talks(){return M().ps.filter(function(p){return p.lst==='msg'})}

/* ── 프로필 상세 ── */
function info(p){return[['ruler',p.km?p.km+'km 떨어져 있음':''],['work',p.job],['sch',p.sch]].filter(function(e){return e[1]})}
function bio(p){return p.bio?K.wrap(p.bio,337,16.5,400):[]}
function chips(p){var x=28,y=0;return tags(p).map(function(s){var w=K.tw(s,15,600)+26;if(x+w>365){x=28;y+=44}var o={s:s,x:x,y:y,w:w};x+=w+8;return o})}
function detail(p,off,bt){var y,l=bio(p),c=chips(p),f=info(p),sh=shots(p),im=sh[0]&&d.pic(sh[0]);K.rr(0,44,393,2e4,0,T.bgc());
 function box(h,ti,ic){K.rr(14,y,365,h,20,T.cd());T.q(ic,36,y+26,18,T.sb());K.txt(ti,52,y+31.5,14.5,600,T.sb())}
 K.G({dy:-off},function(){face(p,0,0,393,540,0);K.rr(0,0,393,130,0,K.grad(0,0,0,130,['rgba(0,0,0,.35)','rgba(0,0,0,0)']));if(sh.length>1)for(var j=0,bw=(353-(sh.length-1)*5)/sh.length;j<sh.length;j++)K.rr(20+j*(bw+5),60,bw,3.5,1.75,j?'rgba(255,255,255,.4)':W);
  K.rr(0,512,393,1e4,28,T.bgc());var n=d.cut(p.name,250,32,800),x=28+K.tw(n,32,800);K.txt(n,20,562,32,800,T.ik());K.txt(p.age,x,562,31,400,T.ik());if(p.vb)T.vb(x+K.tw(p.age,31,400)+19,551,22);
  y=584;if(p.goal){box(86,'찾는 관계','heart');var e=emoji(EM[p.goal]||'love'),z=Math.min(20,20*305/K.tw(p.goal,20,700));if(e)K.c().drawImage(e,27,y+46,24,24);K.txt(p.goal,58,y+66,z,700,T.ik());y+=96}
  if(l.length){box(50+l.length*23+10,'자기소개','user');l.forEach(function(s,i){K.txt(s,28,y+60+i*23,16.5,400,T.ik())});y+=70+l.length*23}
  if(f.length){box(50+f.length*33+4,'기본 정보','work');f.forEach(function(e,i){T.q(e[0],38,y+57+i*33,19);K.txt(e[1],58,y+62+i*33,16,500,T.ik())});y+=64+f.length*33}
  if(c.length){var h=c[c.length-1].y;box(104+h,'관심사','star');c.forEach(function(e){K.rr(e.x,y+50+e.y,e.w,36,18,T.f2());K.txt(e.s,e.x+13,y+73.5+e.y,15,600,T.ik())});y+=114+h}
  sh.slice(1).forEach(function(u){face(p,14,y,365,440,20,u);y+=450})});
 T.rb(357,85-Math.min(off,0),'down',{d:off<440,r:20});if(bt!=null){K.rr(0,bt-164,393,166,0,K.grad(0,bt-164,0,bt-62,['rgba(242,242,243,0)','rgba(242,242,243,.96)']));buttons(bt-70)}return y+110}
function dlen(p){var l=bio(p).length,c=chips(p),f=info(p).length;return 584+(p.goal?96:0)+(l?70+l*23:0)+(f?64+f*33:0)+(c.length?114+c[c.length-1].y:0)+Math.max(0,shots(p).length-1)*450+110}

/* ── LIKE ── */
function likes(off,bt){var l=likers(),x=16,S=M();K.rr(0,44,393,2e4,0,T.bgc());K.clip(0,112,393,bt-112,0,function(){K.G({dy:-off},function(){
  [['내가 받은 LIKE '+(S.cnt||''),1],['탑픽',0]].forEach(function(e){x+=T.chip(x,120,e[0].trim(),{k:e[1]})+8});
  d.mid(S.blur?'Tinder 골드로 나를 LIKE한 사람을 확인해 보세요.':'마음에 드는 사람을 누르면 바로 매치돼요.',196.5,184,14.5,400,T.sb());
  l.forEach(function(p,j){var q=likeAt(j);if(S.blur)blur(p,q[0],q[1],176.5,230,18);else face(p,q[0],q[1],176.5,230,18);K.rr(q[0],q[1]+130,176.5,100,18,K.grad(0,q[1]+130,0,q[1]+230,['rgba(0,0,0,0)','rgba(0,0,0,.65)']));
   if(S.blur){K.rr(q[0]+12,q[1]+196,82,12,6,'rgba(255,255,255,.6)');K.rr(q[0]+12,q[1]+213,52,9,4.5,'rgba(255,255,255,.4)')}else{K.txt(d.cut(p.name,110,19,700)+' '+p.age,q[0]+12,q[1]+202,19,700,W);K.cir(q[0]+17,q[1]+215,4,T.GN);K.txt('활동 중',q[0]+26,q[1]+220,13,500,W)}})})});
 K.rr(0,44,393,68,0,T.bgc());T.head('LIKE',{big:1});if(S.blur){K.shade(20,6,'rgba(0,0,0,.2)',function(){K.rr(56,bt-156,281,52,26,W)});T.btn(56,bt-156,281,52,'나를 LIKE한 사람 보기',{bg:K.grad(56,bt-104,337,bt-156,['#f3c969','#e0a63c']),c:'#2a1c05'})}nav(2,1,bt-852)}
function likeAt(j){return[16+(j%2)*184.5,204+Math.floor(j/2)*240]}
function likeLen(){return 204+Math.ceil(likers().length/2)*240+(M().blur?160:96)}

/* ── 둘러보기 ── */
function explore(off,bt){K.rr(0,44,393,2e4,0,T.bgc());K.G({dy:-off},function(){K.txt('둘러보기',20,97,30,800,T.ik());K.txt('같은 이유로 온 사람들을 찾아보세요',20,124,15.5,400,T.sb());
  M().ex.forEach(function(e,i){var x=16+(i%2)*184.5,y=144+Math.floor(i/2)*232;K.rr(x,y,176.5,222,20,T.cd());d.mid(e.e,x+88,y+128,82,400,T.ik());K.txt(d.cut(e.n,112,15.5,700),x+14,y+204,15.5,700,T.ik());d.right(e.c,x+164,y+204,13,400,T.sb())})});nav(1,1,bt-852)}
function exLen(){return 144+Math.ceil(M().ex.length/2)*232+96}

/* ── 채팅 목록 ── */
function list(off,bt,pr){var S=M(),f=fresh(),lk=likers()[0];K.rr(0,44,393,2e4,0,T.bgc());K.clip(0,112,393,bt-112,0,function(){K.G({dy:-off},function(){K.txt('새로운 매치',20,142,17,700,T.ik());
  blur(lk||{},16,156,88,116,14);K.rr(16,156,88,116,14,null,T.GD,2.5);K.cir(60,214,20,'#efc05b');var n=String(S.cnt||'0');d.mid(n,60,214+6*17/17,Math.min(17,17*32/K.tw(n,17,800)),800,'#2a1c05');d.mid('LIKE',60,292,13.5,600,T.ik());
  f.forEach(function(p,i){var x=114+i*98;if(x>393)return;face(p,x,156,88,116,14);if(p.un){K.cir(x+80,163,8,T.bgc());K.cir(x+80,163,5.5,T.HT)}d.mid(d.cut(p.name,88,13.5,600),x+44,292,13.5,600,T.ik())});
  K.txt('메시지',20,332,17,700,T.ik());talks().forEach(function(p,i){var y=344+i*80,tm=p.tm||'',w=p.un?600:400,nm=d.cut(p.name,180,17.5,700);if(pr&&pr[0]===p.id&&pr[1]>0)K.G({a:.06*pr[1]},function(){K.rr(0,y,393,80,0,T.ik())});
   av(p,50,y+40,31);K.txt(nm,96,y+34,17.5,700,T.ik());if(p.vb)T.vb(108+K.tw(nm,17.5,700),y+28,16);K.txt(d.cut(p.last||'',250,15,w),96,y+57,15,w,p.un?T.ik():T.sb());d.right(tm,375,y+34,13,400,T.sb());if(p.un)K.cir(369,y+53,5.5,T.HT)})})});
 K.rr(0,44,393,68,0,T.bgc());T.head('채팅',{big:1,ic:['shield']});nav(3,1,bt-852)}
function listLen(){return 344+talks().length*80+96}
/* 그 사람이 목록에서 있는 자리 */
function rowAt(p,off){var i=fresh().indexOf(p);if(i>=0&&i<3)return[158+i*98,214-off];i=talks().indexOf(p);return i>=0?[200,384+i*80-off]:null}

/* ── 내 프로필 ── */
function me(off,bt){var S=M(),m=S.me;K.rr(0,44,393,2e4,0,T.bgc());K.clip(0,112,393,bt-112,0,function(){K.G({dy:-off},function(){K.rr(16,118,361,118,24,T.cd());K.cir(78,177,43,null,T.f2(),5);
   var g=K.c(),k=clamp((+m.pc||0)/100);if(k>0){g.save();g.strokeStyle=K.grad(35,220,121,134,T.FG);g.lineWidth=5;g.lineCap='round';g.beginPath();g.arc(78,177,43,-Math.PI/2,-Math.PI/2+Math.PI*2*k);g.stroke();g.restore()}
   av({img:m.img,pos:20},78,177,36);var n=d.cut(m.name+' '+m.age,200,23,800);K.txt(n,136,172,23,800,T.ik());if(m.vb)T.vb(150+K.tw(n,23,800),164,20);T.btn(136,184,150,38,'프로필 편집',{k:1,z:15,ic:'pen',iz:16});
   [['star',T.BL,'슈퍼 라이크',m.sup+'개'],['bolt',T.PU,'부스트',m.boost+'개'],['cards','#f0862f','더블 데이트','친구 초대']].forEach(function(e,i){var x=16+i*123;K.rr(x,248,115,108,20,T.cd());T.q(e[0],x+57,280,27,e[1],e[0]==='cards'?{}:{f:e[1],w:1});d.mid(e[2],x+57,320,13.5,700,T.ik());d.mid(e[3],x+57,340,13,400,T.sb())});
   var D='#2a1c05';K.rr(16,368,361,200,24,K.grad(16,568,377,368,['#f7dc94','#dba33a']));T.flame(46,398,26,D);K.txt('tinder',62,406,22,800,D);K.rr(134,388,58,22,6,D);d.mid('GOLD',163,404,12.5,800,'#f7dc94');T.btn(266,382,95,34,'업그레이드',{bg:D,c:W,z:13.5});
   ['나를 LIKE한 사람 확인','무제한 LIKE','매달 부스트 1회'].forEach(function(s,i){K.txt(s,36,448+i*31,15.5,600,D);T.q('chk',344,442.5+i*31,18,D,{w:2.6})});K.rr(36,530,321,.7,0,'rgba(42,28,5,.25)');d.mid('모든 혜택 보기',196.5,552,14.5,700,D);
   T.rows(580,[['shield','안전 센터',{chev:1}],['q','고객센터',{chev:1}],['gear','설정',{chev:1}]],{h:56})})});K.rr(0,44,393,68,0,T.bgc());T.head('프로필',{big:1,ic:['gear','shield']});nav(4,1,bt-852)}

/* ── 매치·대화방 ── 이름과 사진을 바꿔 그림 */
function as(p,fn){var E=O.edit,I=O.img,old=E['지우'],o1=I.tdp1,o0=I.tdp0,u=shots(p)[0],m=M().me.img;
 E['지우']=p.name||' ';I.tdp1=u?d.pic(u):null;I.tdp0=m?d.pic(m):null;try{fn()}finally{if(old===undefined)delete E['지우'];else E['지우']=old;I.tdp1=o1;I.tdp0=o0}}
function match(p,t){as(p,function(){K.rr(0,44,393,808,0,T.WN);var s=function(a,b,c){return t==null?1:K.S(t,a,b,c)};
  K.G({dy:-55+(t==null?55:0),s:t==null?1:.87,x:196.5,y:450},function(){T.match({mc:0,b:1,a:s(.2,.65,.7),w:s(.6,.5,.6),ap:t==null?null:T.seq(t,1,.09),u:t||0})});if(t!=null)K.G({dy:-55},function(){T.spark(t-.65)})})}
function dayOf(p){if(p.day)return p.day;var n=new Date();return(n.getMonth()+1)+'월 '+n.getDate()+'일'}
function msgs(p){return(p.chat||[]).filter(function(m){return String(m.t).trim()})}
/* 대화방 시간표: 상대는 입력 중 점 뒤에, 내 글은 바로 또는 키보드로 치고 보냄 */
function talk(p,type){var f={slow:1.35,mid:1,fast:.75}[d.spd()],u=.8,any=type&&msgs(p).some(function(m){return m.me}),l=msgs(p).map(function(m){var n=KY.strokes(m.t).length,x={me:m.me,t:m.t};if(m.me&&type){x.ty=u;x.rt=11/f;x.at=u+n/x.rt+.45;x.type=1}else if(m.me)x.at=u+.3;else{x.ty=u;x.at=u+Math.min(2,.8+m.t.length*.03)*f}u=x.at+.8*f;return x});return{l:l,kb:any,sec:u+.8}}
function room(p,q,u,bt){var R=[],ty=0,y={s:''},k=0,ps=0,cut=window.KEYSUG?KEYSUG.cut():0,caret;
 if(!q)R=msgs(p).map(function(m){return[m.me?1:0,m.t,1]});
 else{k=q.kb?K.S(u,.25,.4,1):0;q.l.forEach(function(x){if(x.type){if(u>=x.ty&&u<x.at){y=KY.ty(u,x.ty,KY.strokes(x.t),x.rt);ps=Math.max(ps,K.press(u,x.at-.13))}}else if(x.ty!=null&&u>=x.ty&&u<x.at)ty=Math.min(1,(u-x.ty)/.15);if(u>=x.at)R.push([x.me?1:0,x.t,out((u-x.at)/.3)])})}
 var KBH=KY.KH-cut,b=bt-66-(KBH-12)*k;
 if(!q){/* 그림 한 장: 대화가 길면 아래로 늘어남 */var h=R.reduce(function(a,m){return a+K.wrap(m[1],226,16.5,400).length*22+18+14},0);bt=Math.max(bt,200+h+80);b=bt-66}
 as(p,function(){T.room({u:1,m:R,b:b,intro:0,ty:ty,t:u||0,s:y.s||'',on:k>.5?u:null,ps:ps});if(b>420&&R.length<7&&!k||!q)d.mid(dayOf(p)+'에 매치되었어요',196.5,176,14,500,T.sb())});
 if(k>.005){if(window.KEYSUG)KEYSUG.fit=1;K.G({dy:(1-Math.min(1,k))*KBH},function(){KY.kb(bt-KY.KH,{l:/[a-z]/i.test(y.s||'')&&!/[ㄱ-힣]/.test(y.s)?'en':'ko',hits:y.h||{},sh:y.sh})})}
 return bt}

/* ── 스와이프 ── */
function act(o,act,how,next,t,ph){var p=o,v=DIR[act],btn=how==='button',h=btn?0:out(t/.55),f=Math.pow(clamp((t-(btn?.35:.65))/.45),1.7),
  dx=v[0]*(145*h+560*f),dy=v[1]*(170*h+1000*f)+(v[0]?26*h+60*f:0),k=clamp(Math.hypot(dx,dy)/260),a=null;
 if(t>-.1){if(btn){a={p:{},k:{}};a.p[BTN[act]]=K.press(t,0);a.k[BTN[act]]=clamp(t/.6)}else if(t>.65){a={k:{}};a.k[BTN[act]]=clamp((t-.65)/.5)}}
 if(k>.003){if(next){K.rr(0,44,393,808,0,BG);K.G({s:.92+.08*k,x:196.5,y:44+VH/2},function(){card(next,VH)});K.rr(0,44,393,808,0,'rgba(0,0,0,'+(.45*(1-k))+')')}else none()}
 if(f<1)K.G({dx:dx,dy:dy,r:dx/393*.26,x:196.5,y:800},function(){card(p,VH,k>.003,ph);var s=btn?out((t-.05)/.3):clamp((Math.hypot(dx,dy)-22)/90);if(s>0)T.stamp(s,IDX[act],act==='super'?{y:430}:undefined)});
 chrome(VH,a);
 if(btn){var fa=K.IO(t,-.2,.25,.1);if(fa>0)K.touch(BX[BTN[act]],BY-CUT,fa)}
 else{var fb=K.IO(t,-.12,.66,.12);if(fb>0)K.touch(196.5+v[0]*145*h,(v[1]?520:420)+v[1]*170*h,fb)}}
function swipeStep(it,next){var p=who(it.w),N=shots(p).length,hold=sec(it),pre=0,sc=null,last=0;
 if(it.pre==='photos'&&N>1){pre=(N-1)*1.1;last=N-1}if(it.pre==='detail'){sc=d.scroll(dlen(p)-VH-44);pre=.45+sc.sec+.45+.5}
 var go=hold+pre,A=it.act||'like',dur=A==='stay'?go:A==='undo'?go+3:go+1.15;
 return{dur:dur,draw:function(t){var plain=function(n,a){return function(){K.rr(0,44,393,808,0,BG);card(p,VH,0,n);chrome(VH,a)}};
  if(t<go-.1||A==='stay'){if(t>=hold&&last){var n=Math.min(last,1+Math.floor((t-hold)/1.1));plain(n)()}else if(t>=hold&&sc){var u=t-hold,off=u<.45?0:sc.at(Math.min(u-.45,sc.sec)).off,D=function(){detail(p,off,44+VH)};
     if(u<.45)compose('up',plain(0),D,u/.45);else if(u<.45+sc.sec)D();else if(u<.9+sc.sec)compose('down',D,plain(0),(u-.45-sc.sec)/.45);else plain(0)()}
   else plain(0)();
   if(last)for(var i=0;i<last;i++)d_hit(t,hold+i*1.1,330,380);if(sc){d_hit(t,hold-.03,361.5,590-CUT);d_hit(t,hold+.42+sc.sec,357,85)}return}
  if(A==='undo'){var r=t-go-1.5;if(r<.1){act(p,'nope',it.how,next,Math.min(t-go,1.15),last);if(r>-.3){var b={p:{0:K.press(r,0)},k:{0:clamp(r/.6)}};buttons(BY-CUT,b)}}
    else{act(p,'nope','swipe',next,1.15*(1-out((r-.1)/.55)),last);buttons(BY-CUT,{p:{},k:{0:clamp(r/.6)}})}var fa=K.IO(r,-.2,.25,.1);if(fa>0)K.touch(BX[0],BY-CUT,fa);return}
  act(p,A,it.how,next,t-go,last)}}}
function d_hit(t,at,x,y){if(window.TOUCH&&TOUCH.on())TOUCH.hit(K.c(),t,at,x,y)}
function sec(it){return Math.max(.5,Math.min(60,+it.hold||3))}

/* ── 화면 잇기 ── */
var off1=document.createElement('canvas');
/* 위에 올 화면을 먼저 그려 떠 두고, 뒤 화면을 그린 위에 얹음. kind: push pop up down fade tab */
function compose(kind,A,B,k){var e=out(k),top=kind==='pop'||kind==='down'?A:B,und=top===A?B:A,g=K.c(),c=g.canvas,z=c.width/393,x=off1.getContext('2d'),dx=0,dy=0,a=1,ux=0;
 top();if(off1.width!==c.width||off1.height!==c.height){off1.width=c.width;off1.height=c.height}x.drawImage(c,0,0);
 if(kind==='push'){dx=393*(1-e);ux=-118*e}if(kind==='pop'){dx=393*e;ux=-118*(1-e)}if(kind==='up')dy=VH*(1-e);if(kind==='down')dy=VH*e;if(kind==='fade'||kind==='tab')a=k*k*(3-2*k);
 K.rr(0,44,393,808,0,'#000');K.G({dx:ux},und);if(kind==='up'||kind==='down')K.rr(0,44,393,808,0,'rgba(0,0,0,'+.35*(1-dy/VH)+')');
 g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=a;if(kind!=='fade'&&kind!=='tab'){g.shadowColor='rgba(0,0,0,.28)';g.shadowBlur=12*z}g.drawImage(off1,dx*z,dy*z);g.restore()}
var TAB={swipe:0,explore:1,likes:2,list:3,me:4};
/* 이 화면 다음이 저 화면일 때: 모습, 걸리는 시간, 누르는 자리 */
function link(a,b,off){var A=a.k,B=b.k,p=who(b.w),y=44+VH;
 if(A==='swipe'&&B==='swipe')return{kind:'',sec:0};
 if(B==='match'&&A!=='match')return{kind:'fade',sec:.3};
 if(A==='room'&&B!=='room')return{kind:'pop',sec:.5,tap:[37,85]};
 if(A==='detail'&&B!=='detail'&&B!=='room')return{kind:'down',sec:.45,tap:[357,85]};
 if(B==='room'&&A!=='room'){var r=A==='list'?rowAt(p,off):A==='match'?[160,630-CUT*0]:null;return{kind:'push',sec:.5,tap:r&&r[1]<y-90?r:null,p:p}}
 if(A==='match')return{kind:'fade',sec:.35,tap:[196.5,450+(819-450)*.87-55]};
 if(B==='detail'){var t=null;if(A==='swipe')t=[361.5,590-CUT];if(A==='likes'){var j=likers().indexOf(p);if(j>=0){t=likeAt(j);t=[t[0]+88,t[1]+115-off]}}if(A==='list')t=rowAt(p,off);return{kind:'up',sec:.45,tap:t&&t[1]<y-90&&t[1]>112?t:null}}
 if(A in TAB&&B in TAB&&A!==B)return{kind:'tab',sec:.28,tap:[NX[TAB[B]],793-CUT],nav:[TAB[A],TAB[B]]};
 return{kind:'fade',sec:.28}}
var LEN={likes:likeLen,explore:exLen,list:listLen,me:function(){return 844}},DRAW={likes:likes,explore:explore,list:list,me:me};
function make(L){var l=[],t=0,pos={},bt=44+VH;L.forEach(function(it,i){var p=who(it.w),q,nx=null,j;
  if(it.k==='swipe'){for(j=i+1;j<L.length&&!nx;j++)if(L[j].k==='swipe')nx=who(L[j].w);if(!nx){var ps=M().ps,n=ps.indexOf(p);nx=ps.length>1?ps[(n+1)%ps.length]:null}q=swipeStep(it,nx)}
  else if(it.k==='detail'){var c=it.sc?d.scroll(dlen(p)-bt):null;q={dur:c?Math.max(sec(it),c.sec):sec(it),draw:function(u){detail(p,c?c.at(Math.min(u,c.sec)).off:0,bt)}}}
  else if(it.k==='match')q={dur:Math.max(2.2,sec(it)),draw:function(u){match(p,u)}};
  else if(it.k==='room'){var r=talk(p,it.type);q={dur:r.sec,draw:function(u){room(p,r,u,bt);r.l.forEach(function(x){if(x.type)d_hit(u,x.at-.05,356,bt-66-(KY.KH-(window.KEYSUG?KEYSUG.cut():0)-12)+27)})}}}
  else{var s0=pos[it.k],dist=LEN[it.k]()-bt,s=it.sc&&s0==null&&dist>0?d.scroll(dist):null,o0=s0||0,F=DRAW[it.k];pos[it.k]=s?dist:o0;q={off:pos[it.k],dur:s?Math.max(sec(it),s.sec):sec(it),draw:function(u){F(s?s.at(Math.min(u,s.sec)).off:o0,bt)}}}
  q.it=it;q.at=t;t+=q.dur;if(L[i+1]){q.go=link(it,L[i+1],q.off||0);t+=q.go.sec}l.push(q)});return{l:l,sec:t+.3}}
function film(q,t){var i=0,l=q.l;while(i<l.length-1&&t>=l[i+1].at)i++;var a=l[i],u=t-a.at,g=a.go;if(!g||u<a.dur){a.draw(Math.min(u,a.dur));if(g&&g.tap)d_hit(u,a.dur-.06,g.tap[0],g.tap[1]);return}
 var k=clamp((u-a.dur)/g.sec);if(g.nav)NAT=g.nav[0]+(g.nav[1]-g.nav[0])*out(k);try{compose(g.kind,function(){a.draw(a.dur)},function(){l[i+1].draw(0)},k)}finally{NAT=null}}
/* main.js 가 화면마다 몇 초인지 적을 때 씀 */
window.TDSEC=function(L){return make(L).l.map(function(q){return q.dur})};
function allPics(){var l=[M().me.img].filter(Boolean);M().ps.forEach(function(p){l=l.concat(shots(p))});return l.filter(function(u){return!d.pic(u)}).length===0}
VW.page({el:'#cap',cap:'#cap',get name(){return M().on==='film'?'tinder-film':'tinder-'+M().k},vw:1080,vh:VH,bg:'#000',scroll:'빠르기',
 video:function(){var S=M(),L=S.on==='film'?S.fm:[S.one[S.k]];if(!L.length)return{err:'담은 화면이 없어요.'};var q=make(L),ok=0;return{sec:q.sec,/* 사진을 다 읽은 뒤에 만듦 */prep:async function(){if(ok)return;for(var n=0;n<100&&!allPics();n++)await new Promise(function(r){setTimeout(r,60)});ok=1},at:function(u){return{u:u,q:q}}}},
 draw:function(){allPics();var an=d.anim,S=M(),p=who(S.w),k=S.k,B;if(an&&an.q){film(an.q,an.u);return 852}
  if(k==='swipe'){K.rr(0,44,393,808,0,BG);card(p,808);chrome(808);return 852}
  if(k==='detail'){B=Math.max(852,dlen(p));detail(p,0,B);return B}if(k==='match'){match(p,null);return 852}if(k==='room')return room(p,null,0,852);
  B=Math.max(852,LEN[k]());DRAW[k](0,B);return B}})})();

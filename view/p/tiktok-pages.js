/* 틱톡 검색·프로필·받은 편지함·대화방·공유. 자리·아이콘은 Edit_video 틱톡(view/lib/tiktok/screens.js), 값은 window.SPV */
(function(){var d=VW.d,T=TO,K=d.K,q=T.q,W='#fff',SB=T.SB,F2=T.F2,VH=d.VH||393*16/9;
function S(){return window.SPV}
function t(s,x,y,z,w,c){K.txt(String(s==null?'':s),x,y,z,w||400,c||W)}
function face(u,x,y,r){d.av(u||'',x,y,r)}
/* 세로로 긴 화면: 영상은 바닥까지 스크롤, fix 는 제자리 */
function page(id,body,fix,pad){var L=0;VW.page({el:'#cap',cap:'#cap',name:'tiktok-'+id,bg:'#000',dark:function(){return true},scroll:true,vw:1080,vh:VH,video:function(){return d.scroll(L-VH-44)},draw:function(){var a=d.anim,end=0;K.rr(0,0,393,2e4,0,'#000');K.G({dy:a?-(a.off||0):0},function(){end=body(S())});L=end+pad;var B=a?44+VH:Math.max(852,L);fix(S(),B);return B}})}
function cell(p,x,y,w,h,r){d.img(p.img||'',x,y,w,h,r||0,{bg:'#232327'})}
function nav(at,bd,B){T.nav(at,{bd:+bd>0||/\D/.test(bd)?bd:0,dy:B-852});K.rr(120,B-15,153,9,0,'#000')}
var PG={
search:function(){page('search',function(s){t('사용자',18,176,16,600);face(s.av,44,216,26);t(d.cut(s.n,190,15.5,600),82,213,15.5,600);t(d.cut(s.sub,195,13.5),82,233,13.5,400,SB);T.btn(289,199,88,34,s.fo?'팔로잉':'팔로우',{z:14,r:8,bg:s.fo?F2:T.PK});t('인기 동영상',18,274,16,600);
  s.po.forEach(function(p,i){var x=5+(i%2)*194,y=290+Math.floor(i/2)*318;cell(p,x,y,189,252,5);t(d.cut(p.t,178,14),x+5,y+274,14);face(p.av,x+14,y+294,9);t(d.cut(p.n,90,12.5),x+28,y+298.5,12.5,400,SB);d.right(p.v,x+184,y+298.5,12.5,400,SB)});return 290+Math.ceil(s.po.length/2)*318},
 function(s){K.rr(0,0,393,147,0,'#000');T.ib('back',26,82,26);K.rr(48,62,278,40,9,F2);q('find',68,82,18,SB);t(d.cut(s.s||'검색',200,16),86,87.5,16,400,s.s?W:SB);if(s.s){K.cir(309,82,9,'#5a5a60');q('x',309,82,10,'#111',{w:3})}d.mid('검색',357,88,16,700,T.PK);
  ['인기','동영상','사용자','사운드','해시태그'].forEach(function(e,i){d.mid(e,78.6*(i+.5),130,14.5,600,i?'#85858b':W)});K.rr(0,146,393,1,0,'#26262a');K.rr(17.3,145,44,2,1,W)},20)},
profile:function(){page('profile',function(s){var m=s.who==='내 프로필';face(s.av,196.5,158,48);if(m){K.cir(230,192,13,'#000');K.cir(230,192,11,'#20d5ec');q('plus',230,192,13,W,{w:3})}d.mid('@'+String(s.id).replace(/^@/,''),196.5,232,16,600,W);
  [[s.a,'팔로잉'],[s.b,'팔로워'],[s.c,'좋아요']].forEach(function(e,j){var x=104+j*92.5;d.mid(e[0],x,267,18,700,W);d.mid(e[1],x,286,13,400,SB)});
  if(m){T.btn(64,304,128,44,'프로필 편집',{bg:F2});T.btn(200,304,128,44,'프로필 공유',{bg:F2})}else{T.btn(64,304,128,44,s.fo?'팔로잉':'팔로우',{bg:s.fo?F2:T.PK});T.btn(200,304,128,44,'메시지',{bg:F2})}
  var l=s.bio?K.wrap(s.bio,300,14.5,400):[],D=Math.max(0,l.length-1)*20-(l.length?0:24);l.forEach(function(e,i){d.mid(e,196.5,376+i*20,14.5,400,W)});
  var I=m?['grid','lock','rep','savo','hearto']:['grid','rep','hearto'],w=393/I.length;I.forEach(function(n,j){q(n,w*(j+.5),414+D,23,j?'#75757b':W)});K.rr(0,436+D,393,1,0,'#26262a');K.rr(w*.5-22,435+D,44,2,1,W);
  s.po.forEach(function(p,j){var x=(j%3)*131.5,y=438+D+Math.floor(j/3)*175.5;cell(p,x,y,130,174);if(p.v){K.rr(x,y+140,130,34,0,K.grad(0,y+140,0,y+174,['rgba(0,0,0,0)','rgba(0,0,0,.45)']));q('playo',x+12,y+162,13,W);t(p.v,x+21,y+166.5,12.5,700)}});return 438+D+Math.ceil(s.po.length/3)*175.5},
 function(s,B){var m=s.who==='내 프로필';K.rr(0,0,393,102,0,'#000');d.mid(d.cut(s.n,200,17,700),196.5,84,17,700,W);if(m){T.ib('uadd',28,78,25);T.ib('menu',365,78,26);T.ib('share',323,78,24);nav(4,s.bd,B)}else{T.ib('back',28,78,26);T.ib('more',365,78,24);T.ib('share',323,78,24)}},78)},
inbox:function(){page('inbox',function(s){[{img:s.me,n:'만들기'}].concat(s.st).forEach(function(e,i){var x=52+i*86;if(x>440)return;if(i)K.cir(x,146,36,null,K.grad(x-36,110,x+36,182,[T.CY,'#20a4ff']),2.2);face(e.img,x,146,31);if(!i){K.cir(x+22,168,12.5,'#000');K.cir(x+22,168,10.5,'#20d5ec');q('plus',x+22,168,13,W,{w:3})}d.mid(d.cut(e.n,80,12.5),x,200,12.5,400,W)});
  var IC={f:['user','#20a4ff'],a:['bell',T.PK],y:['inboxf','#33353c']};s.ls.forEach(function(e,i){var y=250+i*73,c=IC[e.k];if(c){K.cir(43,y,27,c[1]);q(c[0],43,y,25,W)}else face(e.img,43,y,27);var n=!c&&e.un;t(d.cut(e.n,240,15.5,700),83,y-4,15.5,n?700:600);t(d.cut(e.t,240,13.5,n?600:400),83,y+17,13.5,n?600:400,n?W:SB);if(e.un){var w=Math.max(20,K.tw(String(e.un),12,700)+12);K.rr(364-w/2,y-10,w,20,10,T.PK);d.mid(String(e.un),364,y+4.5,12,700,W)}});return 250+s.ls.length*73-20},
 function(s,B){K.rr(0,0,393,106,0,'#000');T.ib('uadd',28,78,25);d.mid('받은 편지함',196.5,84,17,700,W);T.ib('find',365,78,25);nav(3,s.bd,B)},78)},
dm:function(){function items(){var m=S().m;return m.map(function(e,i){var me=e.w==='m',p=e.img,same=m[i-1]&&m[i-1].w===e.w&&!m[i-1].img===!p,last=!m[i+1]||m[i+1].w!==e.w;if(e.w==='d')return{date:1,h:40,g:0,len:4,draw:function(y){d.mid(e.t,196.5,y+25,12.5,400,SB)}};
   var im=p&&d.pic(p),z=p?{w:150,h:im?Math.max(90,Math.min(266,150*im.naturalHeight/im.naturalWidth)):210}:d.bub(e.t||' ',230,15.5,21,14,10);return{me:me,h:z.h,g:same?3:8,len:String(e.t||'').length,draw:function(y){var x=me?379-z.w:50;if(p)d.img(p,x,y,z.w,z.h,12);else{K.rr(x,y,z.w,z.h,19,me?'#1f8fff':F2);z.put(x,y,W)}if(!me&&last)face(S().av,27,y+z.h-15,15)}}})}
 VW.page({el:'#cap',cap:'#cap',name:'tiktok-dm',bg:'#000',dark:function(){return true},scroll:'채팅 속도',vw:1080,vh:VH,video:function(){return S().m.length?d.steps(items().map(function(i){return i.len})):{err:'넣은 대화가 없어요.'}},
  draw:function(){var s=S();return d.chat({top:106,bot:122,items:items(),bg:function(B){K.rr(0,0,393,B,0,'#000')},
   head:function(){K.rr(0,0,393,106,0,'#000');T.ib('back',26,80,26);face(s.av,66,80,17);t(d.cut(s.n,210,15.5,700),94,s.on?77:85,15.5,700);if(s.on)t('활동 중',94,95,12.5,400,SB);T.ib('more',365,80,25)},
   foot:function(Y){K.rr(0,Y,393,130,0,'#000');['❤️','😂','👍','😍','😮','🔥','🎉'].forEach(function(e,i){K.rr(12+i*53.3,Y+6,46,34,17,'#1f1f22');KY.emj(e,35+i*53.3,Y+23,19)});K.rr(12,Y+47,369,46,23,'#232327');K.cir(35,Y+70,18,'#1f8fff');q('cam',35,Y+70,21,W);t('메시지 보내기…',64,Y+75.5,16,400,SB);q('playo',354,Y+70,21,W)}})}})},
/* 공유 창만(뒤 영상 없음). 이어붙일 때 피드 위로 올라옴 */
share:function(){var A=[['link','링크 복사','#2f80ff'],['msg','메시지','#34c759'],['mail','이메일','#ff9f0a'],['x_','X','#000'],['fb','Facebook','#1877f2'],['more','더 보기','#48484a']],C=[['flag','신고'],['hbrk','관심 없음'],['dl','동영상 저장'],['rep','리포스트'],['spd','속도'],['qr','QR 코드']];
 VW.page({el:'#cap',cap:'#cap',name:'tiktok-share',top:0,min:0,bg:null,vbtn:'#none',draw:function(){var s=S(),any=s.to.some(function(e){return+e.on});K.rr(0,0,393,470,18,T.SH);K.rr(178.5,6,36,4,2,'#4b4b50');d.mid('보내기',196.5,40,15.5,700,W);T.ib('find',28,36,21);T.ib('x',365,36,20);
  s.to.forEach(function(e,i){var x=46+i*76;if(x>440)return;face(e.img,x,96,28);if(+e.on){K.cir(x+20,116,12,T.SH);K.cir(x+20,116,10,T.PK);q('chk',x+20,116,13,W,{w:3.2})}d.mid(d.cut(e.n,72,12),x,142,12,400,W)});K.rr(0,162,393,1,0,T.LN);
  function row(l,y){l.forEach(function(e,i){var x=46+i*76;K.cir(x,y,26,e[2]||(e[0]==='rep'?'#e0a500':'#2c2c2e'));if(e[0]==='x_')d.mid('X',x,y+8,22,800,W);else if(e[0]==='fb')d.mid('f',x,y+10,28,800,W);else q(e[0],x,y,25,W);d.mid(d.cut(e[1],74,12),x,y+44,12,400,W)})}
  if(any){t(s.s||'메시지 쓰기…',18,206,16,400,s.s?W:SB);T.btn(16,232,361,46,'보내기',{});return 310}row(A,206);K.rr(0,272,393,1,0,T.LN);row(C,318);return 400}})}};
PG[document.body.dataset.p]()})();

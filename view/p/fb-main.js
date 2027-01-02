/* 페이스북 홈·메신저 목록·대화방·스토리·프로필. 자리·크기는 앱스토어 공식 화면(2026년 12월, 393 폭으로 맞춤)을 잰 것, 아이콘·반응은 Edit_video 페이스북 그림 */
(function(){var d=VW.d,F=FB,I=IG,K=d.K,q=F.q,VH=d.VH||393*16/9,LAST=0,MB='#0a7cff',ON='#31a24c',FL='#f0f2f5';
function S(){return window.FBM}
function face(u,x,y,r){d.av(u||'',x,y,r)}
function sep(y,h){K.rr(0,y,393,h||4,0,'#c9ccd1')}
function dot(x,y,r){K.cir(x,y,r+2.500,'#fff');K.cir(x,y,r,ON)}
function T(s,x,y,z,w,c){K.txt(s,x,y,z,w||400,c||F.ik())}
function btn(x,y,w,t,ic,blue){K.rr(x,y,w,37.500,8,blue?F.B:'#e2e5e9');var c=blue?'#fff':F.ik(),m=t?K.tw(t,15.500,600)/2+10:0;if(ic==='ms')F.ms(x+w/2-m,y+18.700,19,c,blue?F.B:'#e2e5e9');else q(ic,x+w/2-m,y+18.700,18,c,{w:2.300});if(t)d.mid(t,x+w/2+10,y+24.300,15.500,600,c)}
/* 아래 탭: 홈·릴스·Marketplace·친구·알림·더 보기 */
function store(x,y,c){d.path('M4 10.500V19a1.500 1.500 0 001.500 1.500h13A1.500 1.500 0 0020 19v-8.500M5 3.500h14l2 5.200a2.300 2.300 0 01-4.500.6 2.300 2.300 0 01-4.500 0 2.300 2.300 0 01-4.500 0A2.300 2.300 0 013 8.700zM9.500 20v-4.500h5V20',x,y,24,{c:c,w:1.900})}
function nav(at,B,bd){var y=B-78;K.rr(0,y,393,78,0,'#fff');K.rr(0,y,393,.7,0,'#dcdfe4');K.rr(5.700,y,54,3,1.500,F.blu());
  [['home','홈'],['reel','릴스'],['','Marketplace'],['users','친구'],['bell','알림'],['menu','더 보기']].forEach(function(e,i){var x=32.700+i*65.500,on=i===at,c=on?F.blu():F.ik();if(e[0])q(e[0],x,y+24,25,c,on?{f:c}:{});else store(x,y+24,c);if(i===0&&on)K.rr(x-2.300,y+27,4.600,7.500,1,'#fff');d.mid(e[1],x,y+48,10.300,on?600:500,c);
    if(i===4&&+bd>0){var w=Math.max(17,K.tw(String(bd),11,700)+9);K.rr(x+11-w/2,y+6,w,17,8.500,F.RD);d.mid(String(bd),x+11,y+18.500,11,700,'#fff')}})}
/* 게시물 한 개 → 다음 y */
function post(p,y,own){var n=own?own.n:p.n,x=63,z=16,mx=p.fo&&!own?180:250,nm=d.cut(n,mx,z,600);face(own?own.av:p.av,33.500,y+35,20.500);T(nm,x,y+31,z,600);var X=x+K.tw(nm,z,600)+4;
  if(own?own.vb:p.vb){I.vb(X+7,y+25.500,14,F.B);X+=18}if(p.fo&&!own)T('· 팔로우',X+2,y+31,15.500,600,F.blu());
  T(p.tm+' · ',x,y+49,13.500,400,F.sb());q('globe',x+K.tw(p.tm+' · ',13.500)+7,y+44.500,12.500,F.sb(),{w:2.200});q('more',326,y+27,21,F.sb());q('x',363,y+27,21,F.sb());y+=64;
  if(p.tx)y=d.para(d.tags(p.tx,F.blu()),12.500,y+14,368,16,21.500,F.ik())-9;
  if(p.img){var m=d.pic(p.img),h=m?Math.max(200,Math.min(491,393*m.naturalHeight/m.naturalWidth)):393;d.img(p.img,0,y+4,393,h,0,{bg:'#e4e6eb'});y+=h+4}
  var A=y+25,c=p.on?F.blu():F.ik(),L=26;q('thumb',L,A,24,c,p.on?{f:c}:{});X=L+18;[[p.lk,c],['bub',p.cm],['shr',p.sh]].forEach(function(e,i){if(i){q(e[0],X+12,A,24,F.ik());X+=29}var s=String(i?e[1]:e[0]||'');if(s&&s!=='0'){T(s,X,A+5.500,15.500,600,i?F.ik():c);X+=K.tw(s,15.500,600)+18}else X+=14});
  if(p.lk&&p.lk!=='0')[1,0].forEach(function(r,i){K.cir(368-i*16,A,11,'#fff');F.rx(r,368-i*16,A,9.500)});y+=50;sep(y);return y+4}
/* 스크롤하는 화면. fix(off,B) 늘 떠 있는 것 */
function page(id,body,fix,pad){VW.page({el:'#cap',cap:'#cap',name:'facebook-'+id,scroll:true,vw:1080,vh:VH,video:function(){var c=d.scroll(LAST-VH-44),z;if(id!=='home'||!/[?&]pf=1/.test(location.search)||c.sec<=3)return c;z=c.at(c.sec).off;/* 이어붙일 때는 위쪽 단추를 누르러 맨 위로 돌아옴 */return{sec:c.sec+.9,at:function(u){if(u<=c.sec)return c.at(u);var t=Math.min(1,(u-c.sec)/.6);return{off:z*(t<.5?1-4*t*t*t:Math.pow(2-2*t,3)/2)}}}},
  draw:function(){var an=d.anim,off=an&&an.off||0,B;K.rr(0,0,393,an?900:2e4,0,'#fff');K.G({dy:-off},function(){B=body(S())});B=Math.max(852,B+pad);if(!an)LAST=B;fix(S(),off,an?44+VH:B);return B}})}
function home(s){/* 글쓰기 줄 */face(s.me,33.500,139,20.500);T('무슨 생각을 하고 계신가요?',63,144.500,16,400,F.sb());q('img',367,139,23,F.sb());sep(167.500);
  K.rr(12.500,185,107,190,12,FL,'#dcdfe4',.8);K.clip(12.500,185,107,190,12,function(){d.img(s.me,12.500,185,107,112,0,{bg:'#d5d8dd'})});K.cir(66,298,17,FL);K.cir(66,298,14.500,F.B);q('plus',66,298,17,'#fff',{w:2.800});d.mid('스토리',66,338,13.500,600,F.ik());d.mid('만들기',66,355,13.500,600,F.ik());
  s.st.forEach(function(e,i){var x=127.500+i*115;if(x>393)return;d.img(e.img,x,185,107,190,12,{bg:'#8d949e'});K.rr(x,290,107,85,12,K.grad(0,290,0,375,['rgba(0,0,0,0)','rgba(0,0,0,.6)']));K.cir(x+30,214,21.500,F.B);face(e.av,x+30,214,18.700);T(d.cut(e.n,90,13.500,600),x+10,364,13.500,600,'#fff')});
  sep(388);var y=392;s.po.forEach(function(p){y=post(p,y)});return y}
function hfix(s,off,B){/* 내리면 로고 줄이 위로 숨음 */var h=Math.min(68,Math.max(0,off));K.G({dy:-h},function(){K.rr(0,0,393,112,0,'#fff');F.logo(13,93,31);q('plus',270,82,27,F.ik(),{w:2.300});q('find',316,82,27,F.ik(),{w:2.300});F.ms(362,82,28,F.ik(),'#fff');if(+s.mb>0){var w=Math.max(18,K.tw(String(s.mb),11,700)+9);K.rr(374-w/2,64,w,18,9,F.RD);d.mid(String(s.mb),374,77,11,700,'#fff')}});nav(0,B,s.bd)}
function pfix(s,off,B){var h=Math.max(0,Math.min(1,(off-110)/80)),c=h>.5?F.ik():'#fff';if(h>0){K.G({a:h},function(){K.rr(0,0,393,112,0,'#fff');d.mid(d.cut(s.n,250,18,700),196.500,90,18,700,F.ik())})}q('back',25,82,26,c,{w:2.300});q('find',367,82,26,c,{w:2.300});nav(0,B,0)}
function memo(t,x,y,mx,z){var l=d.flow([[t]],mx,z).slice(0,2),w=l.reduce(function(a,e){return Math.max(a,e.reduce(function(p,f){return p+K.tw(f.t,z)},0))},0)+20,h=l.length*(z+2.500)+13;K.shade(8,2,'rgba(0,0,0,.16)',function(){K.rr(x-w/2,y-h,w,h,Math.min(16,h/2),'#fff')});K.cir(x-10,y+1,5,'#fff');K.cir(x-6,y+8,2.500,'#fff');l.forEach(function(e,i){d.mid(e.map(function(f){return f.t}).join('').trim(),x,y-h+z+4.500+i*(z+2.500),z,400,F.sb())})}
function profile(s){var me=s.who==='내 프로필';d.img(s.cv,0,0,393,230,0,{bg:'#9aa3ae'});K.rr(0,0,393,110,0,K.grad(0,0,0,110,['rgba(0,0,0,.35)','rgba(0,0,0,0)']));K.cir(105,229,92,'#fff');face(s.av,105,229,88);
  if(me){[[165.500,293,18,1],[364,200,17,0]].forEach(function(e){if(e[3])K.cir(e[0],e[1],e[2]+2.500,'#fff');K.cir(e[0],e[1],e[2],'#e2e5e9');q('cam',e[0],e[1],18,F.ik())})}
  if(s.memo){K.G({},function(){K.shade(8,2,'rgba(0,0,0,.14)',function(){var w=Math.max(100,Math.min(170,K.tw(s.memo,14)+36));K.rr(13,118,w,58,22,'#fff');d.mid(d.cut(s.memo,w-20,14),13+w/2,152,14,400,F.sb())});K.cir(50,178,7,'#fff');K.cir(61,188,3.500,'#fff')})}
  var n=d.cut(s.n,300,24.500,700);T(n,13,350,24.500,700);if(s.vb)I.vb(13+K.tw(n,24.500,700)+14,341,19,F.B);T(s.fr,13,375,14.500,600);T('친구',17+K.tw(s.fr,14.500,600),375,14.500,400,F.sb());var y=392;if(s.bio)y=d.para(d.tags(s.bio,F.blu()),13,y+9,367,15.500,21,F.ik())-5;
  if(me){btn(13,y,150,'스토리에 추가','plus',1);btn(172,y,150,'프로필 편집','pen')}else{btn(13,y,150,'친구 추가','uadd',1);btn(172,y,150,'메시지','ms')}btn(331,y,50,'','more');
  y+=51;sep(y);y+=4;var X=13;['게시물','사진','릴스'].forEach(function(t,i){var w=K.tw(t,15.500,600)+26;if(!i)K.rr(X,y+10,w,38,19,'#ebf5ff');d.mid(t,X+w/2,y+34.500,15.500,600,i?F.ik():F.blu());X+=w+6});y+=62;
  if(s.dt.length){T('상세 정보',13,y+25,18,700);y+=35;s.dt.forEach(function(e){q({학교:'book',직장:'work',집:'home',위치:'pin',생일:'cake'}[e.k]||'pin',23.500,y+19,20,F.sb());T(d.cut(e.t,330,16,500),46,y+24.500,16,500);y+=38});y+=10}sep(y);y+=4;
  s.po.forEach(function(p){y=post(p,y,s)});return y}
/* 메신저 목록 */
function list(s){K.rr(17,114,359,42,21,FL);var g=K.c();g.save();var a=g.createLinearGradient(30,125,48,145);a.addColorStop(0,'#1877f2');a.addColorStop(.5,'#3fa9f5');a.addColorStop(1,'#d54bff');g.strokeStyle=a;g.lineWidth=3.600;g.beginPath();g.arc(38.500,135,8,0,7);g.stroke();g.restore();T('Meta AI에 질문하거나 검색해보세요',58,140.500,16,400,F.sb());[[-7,5],[-2.300,11],[2.300,7],[7,14]].forEach(function(e){K.rr(354+e[0]-1,135-e[1]/2,2,e[1],1,F.sb())});
  [{img:s.me,n:'메모 만들기',memo:s.memo,me:1}].concat(s.on).forEach(function(e,i){var x=51+i*88.600;if(x>440)return;face(e.img,x,219,35);if(e.on)dot(x+25,243,6.500);d.mid(d.cut(e.n,82,13),x,272,13,400,e.me?F.sb():F.ik());if(e.memo)memo(e.memo,x,198,62,11.500)});
  s.ls.forEach(function(r,i){var c=322+i*77.600,w=r.un?700:400,mx=r.un?258:285,n=d.cut(r.n,mx-20,16.500,w===700?700:500);face(r.img,46,c,30);if(r.on)dot(67.500,c+21,6.500);T(n,88.700,c-3,16.500,r.un?700:500);if(r.vb)I.vb(88.700+K.tw(n,16.500,r.un?700:500)+11,c-8.500,14,F.B);
    var tm=r.tm?' · '+r.tm:'',t=d.cut(r.t,mx-K.tw(tm,14.500),14.500,w);T(t,88.700,c+18,14.500,w,r.un?F.ik():F.sb());T(tm,88.700+K.tw(t,14.500,w),c+18,14.500,400,F.sb());if(r.un)K.cir(369,c,4.500,MB)});return 322+s.ls.length*77.600-30}
function lfix(s,off,B){K.rr(0,0,393,106,0,'#fff');if(off>0)K.rr(0,105.500,393,.7,0,'#dcdfe4');T('messenger',15,91,27,800,MB);q('pen',320.600,82,24,F.ik());K.cir(364,82,11.500,F.ik());F.fmark(364.500,83.500,19,'#fff');
  var y=B-78,un=s.ls.filter(function(r){return r.un}).length;K.rr(0,y,393,78,0,'#fff');K.rr(0,y,393,.7,0,'#dcdfe4');[['채팅',66],['스토리',196.500],['메뉴',327]].forEach(function(e,i){var x=e[1],c=i?'#65686c':MB,Y=y+23;if(!i){q('bub',x,Y,25,c,{f:c});if(un){K.cir(x+12,Y-9,10,'#fff');K.cir(x+12,Y-9,8.500,F.RD);d.mid(String(un),x+12,Y-5,11,700,'#fff')}}else if(i===1){K.rr(x-11,Y-11,12,22,2.500,c);K.rr(x+3,Y-11,8,10,2,c);K.rr(x+3,Y+1,8,10,2,c)}else q('menu',x,Y,24,c,{w:2.300});d.mid(e[0],x,y+49,11,i?500:600,c)})}
/* 대화방 */
function items(){var s=S();return s.m.map(function(m,i){var nx=s.m[i+1],pv=s.m[i-1];if(m.w==='d')return{h:18,g:18,len:4,draw:function(y){d.mid(m.t,196.500,y+13,12.500,500,F.sb())}};
  var me=m.w==='m',b=m.t?d.bub(m.t,262,16.500,21.500,13,8):null,im=m.img&&d.pic(m.img),pw=m.img?190:0,ph=m.img?im?Math.min(290,Math.max(120,190*im.naturalHeight/im.naturalWidth)):240:0,h=ph+(ph&&b?4:0)+(b?b.h:0);if(!h)h=38;
  return{h:h,g:pv&&pv.w===m.w?3:14,len:b?m.t.length:8,draw:function(y){if(!me&&(!nx||nx.w!=='y'))face(s.av,26,y+h-15,14.500);var Y=y;if(ph){d.img(m.img,me?381-pw:48,Y,pw,ph,18,{bg:'#e4e6eb'});Y+=ph+4}if(b){var x=me?381-b.w:48;K.rr(x,Y,b.w,b.h,Math.min(19,b.h/2),me?MB:FL);b.put(x,Y,me?'#fff':F.ik())}}}})}
function dm(){VW.page({el:'#cap',cap:'#cap',name:'facebook-dm',scroll:'채팅 속도',video:function(){return S().m.length?d.steps(items().map(function(i){return i.len})):{err:'넣은 대화가 없어요.'}},
  draw:function(){var s=S();return d.chat({top:112,bot:72,items:items(),bg:function(B){K.rr(0,0,393,B,0,'#fff')},
   head:function(){K.rr(0,0,393,112,0,'#fff');K.rr(0,111.500,393,.7,0,'#e4e6eb');q('back',25,82,25,MB,{w:2.400});face(s.av,62,82,18);if(s.on)dot(75,95,4.500);var n=d.cut(s.n,190,16.500,600);T(n,90,s.on?80:88,16.500,600);if(s.on)T('활동 중',90,97,12.500,400,F.sb());q('call',314,82,23,MB,{f:MB});q('vid',358,82,26,MB,{f:MB})},
   foot:function(Y){K.rr(0,Y,393,90,0,'#fff');var c=Y+28;K.cir(26,c,11.500,MB);q('plus',26,c,16,'#fff',{w:3});q('cam',70,c,25,MB);q('img',113,c,24,MB);q('mic',157,c,24,MB);K.rr(182,c-19,162,38,19,FL);T('Aa',197,c+6,16.500,400,F.sb());q('smile',324,c,22,MB);q('thumb',367,c-1,26,MB,{f:MB,w:1.200})}})}})}
/* 스토리: 사진마다 위쪽 막대가 차고 다음 사진으로 */
function story(){var sc=function(e){return Math.max(.5,+e.s||5)};VW.page({el:'#cap',cap:'#cap',name:'facebook-story',dark:function(){return true},vbtn:'#anim',video:function(){var p=S().ph;return p.length?{sec:p.reduce(function(a,e){return a+sc(e)},0),at:function(u){return{u:u}}}:{err:'넣은 사진이 없어요.'}},
  draw:function(){var s=S(),p=s.ph;p.forEach(function(e){e.img&&d.pic(e.img)});/* 다음 사진까지 미리 받음 */var u=d.anim?d.anim.u:sc(p[0]||{})*.45,i=0;while(i<p.length-1&&u>=sc(p[i])){u-=sc(p[i]);i++}var k=p.length?Math.min(1,u/sc(p[i])):0,n=Math.max(1,p.length);K.rr(0,0,393,900,0,'#000');d.img(p[i]&&p[i].img||'',0,58,393,693,10,{bg:'#3a3b3c'});K.rr(0,58,393,110,10,K.grad(0,58,0,168,['rgba(0,0,0,.45)','rgba(0,0,0,0)']));
   var w=(369-(n-1)*4)/n;for(var j=0;j<n;j++){var x=12+j*(w+4),f=j<i?1:j>i?0:k;K.rr(x,70,w,2.600,1.300,'rgba(255,255,255,.42)');if(f>0)K.rr(x,70,Math.max(2.600,w*f),2.600,1.300,'#fff')}
   face(s.av,30,100,18);var nm=d.cut(s.n,190,15.500,600);T(nm,56,105.500,15.500,600,'#fff');T(s.tm,64+K.tw(nm,15.500,600),105.500,15,400,'rgba(255,255,255,.75)');q('more',317,100,23,'#fff');q('x',363,100,25,'#fff',{w:2.300});
   K.rr(13,765,245,44,22,'#2b2c2e');T('메시지 보내기',30,793,16,400,'#e4e6eb');[1,3,4].forEach(function(r,j){F.rx(r,291+j*44,787,17)});return 852}})}
({home:function(){page('home',home,hfix,78)},profile:function(){page('profile',profile,pfix,78)},dmlist:function(){page('messenger',list,lfix,98)},dm:dm,story:story})[document.body.dataset.p]()})();

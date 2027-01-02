/* 인스타 홈·검색·DM 목록. 자리·크기는 사용자가 준 실제 아이폰 캡처(2027-01-02, 393 폭)를 잰 것 */
(function(){var d=VW.d,I=IG,K=d.K,INK='#0c1014',SB='#6a717d',FL='#eff0f4',RED='#eb3238',VH=d.VH||393*16/9,R=window.VIEW_ROOT+'../instagram/',LAST=0;
var ic=IGN.ic,face=IGN.face,nav=IGN.nav;
function seen(y,h){return y+h>0&&y<1e5}
/* 스토리 링: 왼쪽 아래 노랑 → 오른쪽 위 보라 */
function ring(x,y,r,s,w){var g=K.c(),a=g.createLinearGradient(x-r*.7,y+r*.7,x+r*.7,y-r*.7);[['#fbcb3c',0],['#f7802a',.25],['#ee2f3c',.55],['#d52bc0',1]].forEach(function(e){a.addColorStop(e[1],e[0])});g.save();g.beginPath();g.arc(x,y,r,0,7);g.lineWidth=s?1:w;g.strokeStyle=s?'#d5d8dd':a;g.stroke();g.restore()}
/* 화면 한 장: 내용을 그린 뒤 막대. body(off) → 내용 맨 아래, head 는 늘 위에 붙어 있는 것 */
function page(id,el,at,body,head){VW.page({people:id==='home'?function(){return window.IGM.st.map(function(s){return{img:s.img,n:s.n}})}:null,el:el,tab:at,name:'instagram-'+id,cap:el,scroll:true,vw:1080,vh:VH,video:function(){return d.scroll(LAST-VH-44)},
  draw:function(){var S=window.IGM,an=d.anim;if(VW.mix)return IGN.mix(S);var off=an&&an.off||0,B;K.rr(0,0,393,an?900:2e4,0,'#fff');K.G({dy:-off},function(){B=body(S,off)});if(head)head(S);B=Math.max(852,B+96);if(!an)LAST=B;IGN.put(S,at,off/46,an?44+VH:B,0);return B}})}
function home(S){var i;ic('pen',-99,0,1);K.rr(28,83.2,20,2.2,1.1,INK);K.rr(36.900,74.300,2.200,20,1.100,INK);
  var lg=d.pic(R+'wordmark.webp');if(lg)K.c().drawImage(lg,126,70.700,122.700,33.300);d.path('m5 9 7 7 7-7',258.300,86,14.500,{c:INK,w:3.300});ic('heart',355,84.600,29.500,{w:2});if(S.hd){K.cir(364,76.200,6.300,'#fff');K.cir(364,76.200,4.100,RED)}
  /* 이어붙인 영상에서: row 스토리 줄을 옆으로 민 만큼, seen 이미 본 사람, hit·down 누르고 있는 사람과 눌린 정도 */var an=d.anim||{},rw=an.row||0;
  S.st.reduce(function(x,s,i){if(x<460&&x>-60){var sn=s.seen||an.seen&&an.seen.indexOf(i)>=0;K.G({s:an.hit===i?1-.08*an.down:1,x:x,y:158.600},function(){ring(x,158.600,44.800,sn,3.200);face(s.img,x,158.600,39.700)});d.mid(d.cut(s.n,97,14),x,223,14,400,sn?SB:INK)}return x+104.700},157-rw);
  K.G({dx:-rw},function(){face(S.me,52.300,158.600,39.700);K.cir(80.300,186.600,14.700,'#fff');K.cir(80.300,186.600,12,'#1c2127');K.rr(74.300,185.500,12,2.300,1.100,'#fff');K.rr(79.150,180.700,2.300,12,1.100,'#fff');d.mid('내 스토리',52.300,223,13.300,400,INK)});
  var y=264.600;S.po.forEach(function(p){y=post(p,y)});return y-26}
function post(p,c){var ow=p.rec?93:22,x=52.300,y;
  if(p.ring){ring(26.700,c,18.700,0,1.900);face(p.av,26.700,c,16)}else face(p.av,26.700,c,16);
  var n=d.cut(p.n,250-(p.rec?60:0),15.500,600),b=p.rec?c-3.800:c+5.500;K.txt(n,x,b,15.500,600,'#1c2127');if(p.vb)I.vb(x+K.tw(n,15.500,600)+11,b-5.500,13);if(p.rec){K.txt('회원님을 위한 추천',x,c+15,13.500,400,INK);K.rr(279,c-16,69.500,31.800,10,FL);d.mid('팔로우',313.700,c+5.300,15,600,INK)}
  K.rr(361,c-5.400,19.500,2,1,INK);K.rr(361,c+2.200,13.500,2,1,INK);
  y=c+26.400;var r=p.r.split(':'),h=393*r[1]/r[0];K.rr(0,y-.4,393,.4,0,'#dfe1e5');d.img(p.img,0,y,393,h,0,{bg:'#e9ebef'});
  if(p.mute){var mx=365.800,my=y+h-27;K.cir(mx,my,13,'rgba(44,46,50,.85)');d.path('M4 9.500v5h3.200L12 18.500v-13L7.200 9.500zM15 9a4 4 0 0 1 0 6M17.500 6.500a8 8 0 0 1 0 11',mx,my,16,{c:'#fff',f:'#fff',w:1});d.path('M4 4l16 16',mx,my,15,{c:'#2c2e32',w:5});d.path('M4 4l16 16',mx,my,15,{c:'#fff',w:2})}
  var A=y+h+24,X=12.400;[['heart',29.500,p.lk,23],['cmt',28,p.cm,22.500],['rep',26.500,p.rp,18.500],['send',28,p.sh,22]].forEach(function(e){ic(e[0],X+e[3]/2,A,e[1],{w:2});X+=e[3]+6.300;if(e[2]){K.txt(e[2],X,A+5.500,15.500,600,INK);X+=K.tw(e[2],15.500,600)}X+=13.800});ic('save',368.800,A,27,{w:2});
  var B=A+38;if(p.ln){face(p.lav,21.700,A+35.300,10);d.para([[p.ln,{w:600}],['님 외 '],['여러 명',{w:600}],['이 좋아합니다']],36.500,A+40.500,345,15.500,21,INK,1);B=A+62}
  var cap=String(p.tx||''),l=[[p.n+' ',{w:600}]].concat(d.tags(cap,'#3344c9'));
  if(cap){if(p.op||d.flow(l,368,15.500).length<2)B=d.para(l,12.400,B,368,15.500,21,INK)-21;else{var more='… 더 보기',one=d.flow(l,368-K.tw(more,15.500),15.500)[0];d.put([one],12.400,B,15.500,21,INK);var q=12.400+one.reduce(function(a,e){return a+K.tw(e.t,15.500,e.o.w||400)},0);K.txt('…',q,B,15.500,400,INK);K.txt(' 더 보기',q+K.tw('…',15.500),B,15.500,400,SB)}B+=23.500}
  if(p.dt){K.txt(p.dt,12.400,B,13.500,400,SB);B+=23.500}return B+24.500}
function pill(x,y,w,t,ix,tx){K.rr(x,y,w,43.700,21.850,FL);ic('find',ix,y+21.700,17.500,{c:SB,w:2.300});K.txt(d.cut(t,w-60,17.500),tx,y+28,17.500,400,'#737a85')}
function search(S){S.gr.forEach(function(g,i){var x=(i%3)*131.300,y=116.700+Math.floor(i/3)*175.400,w=130.400,h=174.500;d.img(g.img,x,y,w,h,0,{bg:'#e9ebef'});
   if(g.v){K.rr(x,y+h-46,w,46,0,K.grad(0,y+h-46,0,y+h,['rgba(0,0,0,0)','rgba(0,0,0,.34)']));d.path('M2.500 12.500C5 7.500 8.500 5.500 12 5.500s7 2 9.500 7',x+11.800,y+161.500,12.500,{c:'#fff',w:2.400});d.path('M12 9.500a5 5 0 1 0 5 5 3 3 0 0 1-5-5z',x+11.800,y+161.500,12.500,{f:'#fff'});K.txt(g.v,x+21.700,y+167,13,600,'#fff')}});
  return 116.700+Math.ceil(S.gr.length/3)*175.400-96+(S.gr.length>12?0:96)}
function shead(S){K.rr(0,0,393,116.700,0,'#fff');pill(15.800,60.900,320.600,S.q,38.700,54.500);ic('save',365,82.800,25.500,{w:2})}
function dm(S){var n=d.cut(S.id,230,22,700),w=K.tw(n,22,700),x=196.500-(w+29)/2;K.txt(n,x,92.400,22,700,INK);d.path('m5 9 7 7 7-7',x+w+10.800,85,14,{c:INK,w:3});K.cir(x+w+25,84.600,4.100,RED);ic('pen',355,84.600,27.500,{w:1.900});
  pill(13.700,117.300,365.600,'검색',36.700,52.300);
  face(S.me,55.700,248,39);d.mid('내 메모',55.700,303,13,400,SB);
  if(S.loc){var s='위치 해제됨',lw=K.tw(s,11.500,600),lx=55.700-(lw+9)/2;d.path('M21 3 3 10.500l7.500 3L13.500 21zM3.500 3.500l17 17',lx+2,315,10.500,{f:RED,c:RED,w:2});K.txt(s,lx+9.500,319,11.500,600,INK)}
  if(S.note){var l=d.flow([[S.note]],74,12).slice(0,3),h=15+l.length*13.600,top=219.300-h,bw=Math.max(56,Math.min(90,l.reduce(function(a,e){return Math.max(a,e.reduce(function(q,t){return q+K.tw(t.t,12)},0))},0)+20)),bx=53.700-bw/2,g=K.c(),z=g.getTransform().a;g.save();g.shadowColor='rgba(0,0,0,.13)';g.shadowBlur=10*z;g.shadowOffsetY=2*z;K.rr(bx,top,bw,h,Math.min(19,h/2),'#fff');g.restore();K.cir(27.700,220.500,6.500,'#fff');K.cir(31,230.300,3,'#fff');
    l.forEach(function(a,i){d.mid(a.map(function(e){return e.t}).join('').trim(),53.700,top+18+i*13.600,12,400,SB)})}
  if(S.map){d.img(R+'map.webp',122,207,82,82,41);d.mid('지도',163,303,13,400,INK)}
  K.txt('메시지',16.500,353,18,700,INK);d.right('요청',375,352.500,16.500,500,SB);
  S.ls.forEach(function(r,i){var c=404.500+i*72;if(r.ring){ring(43.900,c,31.600,0,2.300)}face(r.img,43.900,c,28);var w=r.un?600:400,mx=r.un?270:292,nm=d.cut(r.n,mx-20,15.500,w);K.txt(nm,84.300,c-5.500,15.500,w,INK);if(r.vb)I.vb(84.300+K.tw(nm,15.500,w)+10.500,c-11,13);
    var tm=r.tm?' · '+r.tm:'',tx=d.cut(r.t,mx-K.tw(tm,15.500),15.500,w);K.txt(tx,84.300,c+15.700,15.500,w,r.un?INK:SB);K.txt(tm,84.300+K.tw(tx,15.500,w),c+15.700,15.500,400,SB);if(r.un)K.cir(373,c,4.200,'#4a5df9')});
  return 404.500+S.ls.length*72-36}
({home:function(){page('home','#cap',0,home)},search:function(){page('search','#cap',3,search,shead)},dmlist:function(){page('dm-list','#cap',2,dm)}})[document.body.dataset.p]()})();

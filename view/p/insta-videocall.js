/* 영상통화: 상대 화면 꽉 차게 + 내 화면 구석. 아래 단추 줄과 '전화 거는 중' 화면(DM 에서 이어질 때)은 사용자가 준 실제 아이폰 녹화(2027-01-02)를 잰 것 */
(function(){
var d=VW.d,K=d.K,W='#fff',RD='#cf1f22';
function ph(n,x,y,w,h,r){var u=d.file('f'+n);d.img(u,x,y,w,h,r,{z:d.v('z'+n)/100,x:d.v('x'+n)/100,y:d.v('y'+n)/100,no:function(){K.pic(n===1?0:3,x,y,w,h,0)}})}
/* 통화 단추 줄: 비디오·마이크·함께 보기·카메라 돌리기·끊기 */
function bar(){K.rr(16,741,361,68,34,'rgba(36,36,38,.92)');IG.q('vid',50,775,27,W,{});IG.q('mic',123.3,775,26,W,{});
  d.path('M14.600 7V5.600A3 3 0 0011.600 2.600H5.600A3 3 0 002.600 5.600v6A3 3 0 005.600 14.600H7M2.900 12.300l2.800-2.500 1.500 1.200',196.5,775,25,{c:W,w:1.800});K.cir(192.6,768.800,1.300,W);d.path('M12.400 9.400h6a3 3 0 013 3v6a3 3 0 01-3 3h-6a3 3 0 01-3-3v-6a3 3 0 013-3z',196.5,775,25,{c:W,w:1.800});d.path('M13.800 12.700v5.400l4.700-2.700z',196.5,775,25,{f:W});
  IG.q('flip',269.5,775,27,W,{});K.cir(343,775,22,'#ff0025');d.path('M12 8.200c-4.300 0-7.900 1.300-9.300 3.300-.8 1.200-.6 2.900.1 3.900.4.500 1 .6 1.600.4l3-1c.6-.2.9-.7.9-1.300v-1.400c1.100-.4 2.400-.6 3.700-.6s2.600.2 3.700.6v1.400c0 .6.300 1.100.9 1.300l3 1c.6.2 1.200.1 1.600-.4.700-1 .9-2.700.1-3.900-1.400-2-5-3.300-9.300-3.300z',343,775.500,27,{f:W})}
function down(x,y){d.path('M2.800 7.400L12 16.600l9.200-9.200',x,y,25,{c:W,w:2.200})}
function star4(x,y,r){var q=r*.28;return'M'+x+' '+(y-r)+'L'+(x+q)+' '+(y-q)+'L'+(x+r)+' '+y+'L'+(x+q)+' '+(y+q)+'L'+x+' '+(y+r)+'L'+(x-q)+' '+(y+q)+'L'+(x-r)+' '+y+'L'+(x-q)+' '+(y-q)+'z'}
function tools(){var s=26,x=28,o={f:W,c:W,w:.800};
  d.path(star4(9.200,6.300,5.600)+star4(18.300,15.200,5.200)+star4(5.700,18.300,4.800),x,356.500,s,o);
  d.path('M1.900 19.600L17.800 3.700l3.800 3.800L5.700 23.400z',x,402,s,{c:W,w:1.900});d.path('M17.800 3.700l3.800 3.800-3.400 3.400-3.800-3.800z'+star4(5.600,6.500,3)+star4(18,18.600,3),x,402,s,{f:W});
  d.path('M7.300 10.200A5.700 5.700 0 1116.200 11.200M8.200 11A6 6 0 1012.200 20.600M11.500 12A6 6 0 1115.800 21.800 6 6 0 0111.500 12M11.800 14.800C9.800 14 8 12.200 7.300 10.200M15.600 17C15.800 14.300 14 11 11.800 10.400',x,449,s,{c:W,w:1.800});
  d.path('M14.800 3H6A3.800 3.800 0 002.200 6.800V18A3.800 3.800 0 006 21.800H17.200A3.800 3.800 0 0021 18V10.600M2.600 17.600l4-3.600 3.200 2.800 5.600-5.600 5.300 5.200',x,495,s,{c:W,w:1.900});d.path(star4(21,3.800,3)+star4(16.800,7.400,2.700),x,495,s,{f:W});K.cir(23.800,490.500,1.700,W)}
/* 거는 중: 어두운 화면 → CAM 초에 내 카메라가 바로 켜짐 → LINK 초에 연결되며 내 화면이 구석으로 */
var CAM=.85,MOVE=.45;
function dial(a){var t=a.t,k=Math.max(0,Math.min(1,(t-a.link)/MOVE)),e=1-Math.pow(1-k,3),L=function(p,q){return p+(q-p)*e};
  if(k>0)ph(1,0,0,393,852,0);else K.rr(0,0,393,852,0,'#0e1215');
  if(t>=CAM)ph(2,L(0,265),L(0,d.c('tEnd')||d.c('tDown')?102:72),L(393,112),L(852,160),L(0,22));
  if(k<1)K.G({a:1-k},function(){if(t>=CAM)K.rr(0,0,393,852,0,'rgba(0,0,0,.22)');down(32,86);[-5.5,0,5.5].forEach(function(x){K.cir(364.5+x,86,1.700,W)});
    d.av(a.who.pic,196.500,191.500,48.500);d.mid(a.who.nick,196.5,267,20,600,W);
    /* '전화 거는 중...'은 천천히 밝아졌다 어두워짐 */K.G({a:.75+.25*Math.cos(t*Math.PI/PULSE)},function(){d.mid('전화 거는 중...',196.5,294.500,17,400,W)});tools()});
  return k}
var PULSE=.8;
VW.page({el:'#snap',dial:function(who,more){return{sec:more+2.5,prep:async function(){for(var n=0;n<30&&who.pic&&!d.pic(who.pic);n++)await new Promise(function(r){setTimeout(r,50)})},at:function(t){return{t:t,who:who,link:more-MOVE}}}},name:'instagram-videocall',png:'#save',dark:function(){return true},draw:function(){
  var k=1;if(d.anim&&d.anim.who){k=dial(d.anim)}else{ph(1,0,0,393,852,0);ph(2,265,d.c('tEnd')||d.c('tDown')?102:72,112,160,22)}
  if(k>0)K.G({a:k},function(){
  if(d.c('tDown'))down(30,78);
  if(d.c('tEnd')){K.rr(317,62,58,32,16,RD);IG.q('x',346,78,20,W,{w:2.5})}
  if(d.c('tFace')){side('stk',0);side('star',1)}
  if(d.c('tTool')){side('aa',2);side('mus',3);side('more',4)}
  });if(d.c('tBar')||k<1)bar();
  function side(n,i){var y=420+i*56;K.cir(34,y,20,'rgba(20,20,22,.5)');IG.q(n,34,y,22,W,{})}
  return 852}});
})();

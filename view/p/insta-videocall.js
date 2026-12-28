/* 영상통화: Edit_video 'ig-dm-call' 통화 중 화면(상대 화면 꽉 차게 + 내 화면 구석 + 아래 알약 단추 줄) */
(function(){
var d=VW.d,K=d.K,W='#fff',RD='#cf1f22';
function ph(n,x,y,w,h,r){var u=d.file('f'+n);d.img(u,x,y,w,h,r,{z:d.v('z'+n)/100,x:d.v('x'+n)/100,y:d.v('y'+n)/100,no:function(){K.pic(n===1?0:3,x,y,w,h,0)}})}
VW.page({el:'#snap',name:'instagram-videocall',png:'#save',dark:function(){return true},draw:function(){
  ph(1,0,0,393,852,0);
  ph(2,265,d.c('tEnd')||d.c('tDown')?102:72,112,160,22);
  if(d.c('tDown'))IG.q('chevd',30,78,24,W,{w:2.4});
  if(d.c('tEnd')){K.rr(317,62,58,32,16,RD);IG.q('x',346,78,20,W,{w:2.5})}
  if(d.c('tFace')){side('stk',0);side('star',1)}
  if(d.c('tTool')){side('aa',2);side('mus',3);side('more',4)}
  if(d.c('tBar')){K.rr(28,738,337,76,38,'rgba(30,32,36,.72)','rgba(255,255,255,.12)',1);['vid','mic','flip','star','x'].forEach(function(n,i){var X=66+i*65.3,end=n==='x';K.cir(X,776,26,end?RD:'rgba(255,255,255,.16)');IG.q(n,X,776,24,W,end?{w:2.5}:{})})}
  function side(n,i){var y=420+i*56;K.cir(34,y,20,'rgba(20,20,22,.5)');IG.q(n,34,y,22,W,{})}
  return 852}});
})();

/* 무물: Edit_video 스토리 '질문' 스티커 모양(흰 둥근 카드 + 그림자). 배경 투명 */
(function(){
var d=VW.d,K=d.K;
VW.page({el:'#frame',name:'askmeanything',png:'#savePng',top:0,min:393,bg:null,draw:function(){
  var q=d.q('#vQ').textContent,l=d.flow([[q,{w:700}]],244,18),qh=Math.max(1,l.length)*25,H=68+qh+18+58+16,X=68.5,Y=Math.max(12,(393-H)/2),B=Math.max(393,Y+H+12),c=K.c();
  K.shade(12,3,'rgba(0,0,0,.18)',function(){K.rr(X,Y,256,H,20,'#fff')});
  d.av(d.u('#vAv'),X+36,Y+34,18);K.txt(d.cut(d.t('#vName'),180,15,700),X+62,Y+39,15,700,'#111');
  l.forEach(function(a,j){var W=a.reduce(function(s,e){return s+K.tw(e.t,18,700)},0),x=X+128-W/2;a.forEach(function(e){K.txt(e.t,x,Y+86+j*25,18,700,'#111');x+=K.tw(e.t,18,700)})});
  var by=Y+68+qh+18,col=d.q('#vBtn').style.background||'#000';
  K.rr(X+18,by,220,58,14,col);d.mid(d.t('#vBtn'),X+128,by+34,15,600,'#fff');
  return B}});
})();

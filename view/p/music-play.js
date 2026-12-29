/* 음악 재생: music/base.js 의 player, 표지 크게는 music/07-player.js 의 music_art_layout 끝 장면 */
(function(){var d=VW.d,K=d.K,M=d.mu,W='#fff',W6='rgba(255,255,255,.6)';
function range(){var len=M.secs(d.v('iLen')),f=M.secs(d.v('iFrom')),to=M.secs(d.v('iTo'));return{len:len,f:f,to:to}}
VW.page({el:'#mp',name:'music-play',vw:1080,vh:808,
 video:function(){var r=range();if(!(r.len>0))return{err:'러닝타임을 3:34 처럼 적어 주세요.'};if(!(r.to>r.f))return{err:'영상 끝이 시작보다 뒤여야 해요.'};if(r.f>=r.len)return{err:'영상 시작이 러닝타임보다 뒤예요.'};var sec=Math.min(120,Math.min(r.to,r.len)-r.f);return{sec:sec,at:function(u){return{t:r.f+Math.min(u,sec)}}}},
 draw:function(){var r=range(),a=d.anim,t=a?a.t:r.f,big=d.v('iBig')==='1';M.art(document.getElementById('mp').dataset.art);
  MU.bgd(0);K.rr(167,65,60,4.5,2.3,'rgba(255,255,255,.4)');
  if(big){var s=470,x=196.5-s/2,y=-4,c=MU.cols(0);K.G({mask:function(g){var q=g.createLinearGradient(0,y+s*.55,0,y+s);q.addColorStop(0,'#000');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(-60,-60,520,y+s+60)}},function(){MU.art(0,x,y,s,0)});K.rr(167,65,60,4.5,2.3,'rgba(255,255,255,.4)')}
  else MU.arts(0,32,104,329,14,{sh:26});
  K.txt(d.cut(d.v('iT'),215,21,700),32,482,21,700,W);K.txt(d.cut(d.v('iA'),215,19,400),32,506,19,400,W6);MU.cbtn('star',299,486);MU.cbtn('more',345,486);
  M.ctl(t,r.len,d.v('iVol'),{on:1});return 852}})})();

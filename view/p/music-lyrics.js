/* 음악 가사: music/base.js 의 player(k:1)·ctl, music/screens.js 의 lyrics. 영상: 줄마다 정한 시간만큼 머문 뒤 다음 줄로 올라가고 시간이 흐름 */
(function(){var d=VW.d,K=d.K,M=d.mu,W='#fff',W6='rgba(255,255,255,.6)';
function rows(){return[].map.call(document.querySelectorAll('#el .pe'),function(e){return{t:e.querySelector('[data-f=t]').value,s:e.querySelector('[data-f=tr]').value,r:e.querySelector('[data-f=r]').checked}})}
function first(n){return Math.max(0,Math.min(n-1,(+d.v('iAct')||1)-1))}
function base(){var len=M.secs(d.v('iLen'));return{len:len,t:len*Math.max(0,Math.min(100,+d.v('iPos')||0))/100}}
VW.page({el:'.phone',name:'lyrics',png:'#savePng',vw:1080,vh:808,dark:function(){return false},
 video:function(){var b=base(),R=rows();if(!(b.len>0))return{err:'러닝타임을 3:34 처럼 적어 주세요.'};if(!R.length)return{err:'가사를 넣어 주세요.'};
  var from=first(R.length),ev=[],s=0,ds=document.querySelectorAll('#dwell input');for(var i=from;i<R.length;i++){ev.push({a:s,i:i});s+=Math.max(.5,+(ds[i]&&ds[i].value)||3)}
  var sec=Math.min(120,s);return{sec:sec,at:function(u){var k=0;while(k+1<ev.length&&u>=ev[k+1].a)k++;var i=ev[k].i,e=k?Math.min(1,(u-ev[k].a)/.45):1;e=1-Math.pow(1-e,3);return{t:b.t+u,at:k?i-1+e:i}}}},
 draw:function(){var b=base(),a=d.anim,R=rows(),at=a?a.at:first(R.length||1),fd=d.c('iFd'),Y=0;M.art(d.u('#mArt'));var bu=(document.getElementById('mArt').parentNode.dataset.bg)||'';
 if(d.c('iAuto'))MU.bgd(0);else{var bi=bu?d.pic(bu):null;K.rr(0,0,393,852,0,'#1c1c1e');if(bi){K.clip(0,0,393,852,0,function(){K.cover(bi,0,0,393,852)});K.rr(0,0,393,852,0,'rgba(0,0,0,.45)')}}K.rr(167,65,60,4.5,2.3,'rgba(255,255,255,.4)');
 R.forEach(function(q){q.y=Y;q.w=[];q.t.split('\n').forEach(function(s){q.w=q.w.concat(K.wrap(s||' ',320,29,800))});q.u=q.s?K.wrap(q.s,320,17,600):[];Y+=q.w.length*36+q.u.length*24+26});
 if(R.length){var lo=Math.floor(at),hi=Math.min(R.length-1,lo+1),cur=R[lo].y+(R[hi].y-R[lo].y)*(at-lo);
  K.G({mask:function(c){var g=c.createLinearGradient(0,180,0,545);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.1,'#000');g.addColorStop(.8,'#000');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(-10,180,420,365)}},function(){R.forEach(function(q,i){var D=Math.abs(i-at),y=262+q.y-cur,X=q.r?361:32;if(y<60||y>640)return;var far=fd?Math.max(.12,.42-.07*D):.55,al=D<1?1+(far-1)*D:far;K.G({a:al,s:1-.04*Math.min(1,D),x:X,y:y},function(){q.w.forEach(function(e,n){K.txt(e,X,y+n*36,29,800,W,q.r?'right':'left')});q.u.forEach(function(e,n){K.txt(e,X,y+q.w.length*36-6+n*24,17,600,W,q.r?'right':'left')})})})})}
 K.shade(8,3.2,'rgba(0,0,0,.3)',function(){K.rr(32,91,72,72,7,'#777')});MU.art(0,32,91,72,7);
 K.txt(d.cut(d.v('iT'),160,17,700),118,123,17,700,W);K.txt(d.cut(d.v('iA'),160,15,400),118,143,15,400,W6);MU.cbtn('star',299,128);MU.cbtn('more',345,128);M.ctl(a?a.t:b.t,b.len,d.v('iVol'),{on:1,act:{lyr:1}});return 852}})})();

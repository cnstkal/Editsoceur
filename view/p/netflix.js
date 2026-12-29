/* 넷플릭스 화면들이 같이 쓰는 조각: netflix/m/base.js 의 po·row·player 에 편집칸의 글과 사진을 넣음 */
(function(){var d=VW.d,K=d.K,N=NX,W='#fff';
var n=d.nf={
 pic:function(u,i,x,y,w,h){d.img(u,x,y,w,h,0,{no:function(){var m=d.pic(d.art(N.TI[i%24].p));if(m)K.cover(m,x,y,w,h);else K.rr(x,y,w,h,0,'#222')}})},
 /* 포스터 한 장(po). c={u,r 빨간 띠,w 흰 띠,top} */
 po:function(c,i,x,y,w,h,z){K.clip(x,y,w,h,6,function(){n.pic(c.u,i,x,y,w,h);if(!c.u){K.rr(x,y+h*.3,w,h*.7+1,0,K.grad(0,y+h*.3,0,y+h,['rgba(0,0,0,0)','rgba(0,0,0,.8)']))}
   var b=Math.max(9,Math.min(w,h)*.085),H=b*1.55,Y=y+h;function band(s,bg,fg){if(!s)return;s=d.cut(s,w-b*1.2,b,700);var q=K.tw(s,b,700)+b*1.2;K.rr(x+w/2-q/2,Y-H,q,H,0,bg);d.mid(s,x+w/2,Y-b*.38,b,700,fg);Y-=H}band(c.w,'#fff','#111');band(c.r,N.RD,'#fff');
   if(!c.u)N.big(N.ti(i%24),x+w*.07,Y-7,w*.86,z||Math.min(22,w*.175));
   if(c.top){K.rr(x+w-24,y,24,31,0,N.RD);d.mid('TOP',x+w-12,y+12,9,800,W);d.mid('10',x+w-12,y+26,14,800,W)}})},
 cs:function(s){return d.all(s).map(function(e){return{u:d.u(e),r:d.g(e,'.r'),w:d.g(e,'.w'),top:!!e.querySelector('.tb')}})},
 rows:function(){var r=[[d.t('#nT1'),n.cs('#nR1 .np'),1]],h=n.cs('#nR2 .np');r.push([d.t('#nT2'),h.slice(0,h.length/2)]);d.all('#nSx .nst').forEach(function(e){var p=[].map.call(e.nextElementSibling.querySelectorAll('.np'),function(q){return{u:d.u(q),r:d.g(q,'.r'),w:d.g(q,'.w'),top:!!q.querySelector('.tb')}});r.push([e.textContent,p.slice(0,p.length/2)])});return r},
 /* 재생 화면: player() 그대로. 사진이 없으면 원래처럼 초록 */
 play:function(W0,H0,o){var u=d.u('#pf'),g,O=K.O;if(u)O.img.nfv=d.pic(u)||undefined;else{if(!n.gr){g=n.gr=document.createElement('canvas');g.width=16;g.height=9;g=g.getContext('2d');g.fillStyle='#00ff00';g.fillRect(0,0,16,9);n.gr.naturalWidth=16;n.gr.naturalHeight=9}O.img.nfv=n.gr}
   var tm=n.secs(d.v('iTm')),a=d.anim,k=a&&a.t!=null?Math.max(0,Math.min(1,a.t/(tm||1))):Math.max(0,Math.min(1,(+d.v('iPg')||0)/100));N.TI[0].t=d.v('iTi')||' ';o.k=k;o.tot=tm;o.ep=o.ep||'';o.pz=a&&a.t!=null?false:!d.c('iPl');o.i=0;/* 초록 화면에는 어두운 그늘을 깔지 않음(합성용) */var c=K.c(),f=c.createLinearGradient;if(!u)c.createLinearGradient=function(){var q=f.apply(c,arguments);q.addColorStop=function(){};return q};N.player(W0,H0,o);if(!u)delete c.createLinearGradient},
 secs:function(s){return String(s||'').split(':').reduce(function(a,b){return a*60+(+b||0)},0)},
 /* 재생바가 '영상 시작'부터 '영상 끝'까지 흘러가는 영상(최대 120초) */
 flow:function(){var f=n.secs(d.v('iFrom')),to=n.secs(d.v('iTo')),tot=n.secs(d.v('iTm'));if(!(tot>0))return{err:'전체 길이를 7:27 처럼 적어 주세요.'};if(!(to>f))return{err:'영상 끝이 시작보다 뒤여야 해요.'};if(f>=tot)return{err:'영상 시작이 전체 길이보다 뒤예요.'};
   var sec=Math.min(120,Math.min(to,tot)-f);return{sec:sec,at:function(u){return{t:f+Math.min(u,sec)}}}},
 me:function(){K.O.img.nfa0=d.pic(d.u('#nAv')||d.art('a1'))||undefined}};
})();

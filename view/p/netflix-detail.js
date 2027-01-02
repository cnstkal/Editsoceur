/* 넷플릭스 작품: netflix/m/scenes.js 의 det */
(function(){var d=VW.d,K=d.K,N=NX,n=d.nf,W='#fff',SB=N.SB;/* 올린 영상: 지금 보이는 장면을 그림 */
 function frame(v,x,y,w,h){var s=Math.max(w/v.videoWidth,h/v.videoHeight),W2=v.videoWidth*s,H2=v.videoHeight*s;K.clip(x,y,w,h,0,function(){K.c().drawImage(v,x+(w-W2)/2,y+(h-H2)/2,W2,H2)})}
 function seek(v,t){return new Promise(function(r){if(Math.abs(v.currentTime-t)<.001){r();return}var done=function(){v.removeEventListener('seeked',done);r()};v.addEventListener('seeked',done);v.currentTime=t;setTimeout(done,1500)})}
 VW.page({el:'#nf',name:'netflix-detail',vw:1080,vh:(VW.d.VH||393*16/9),
 video:function(){var v=window.NFDV;if(!v||!v.videoWidth)return{err:'썸네일에 영상을 넣어 주세요.'};v.pause();var L=Math.min(120,v.duration||1);
  return{sec:L,live:function(){if(v.paused&&!v.seeking)v.play().catch(function(){})},prep:function(u){v.pause();return seek(v,Math.min(u,L-.001))},at:function(){return{}}}},
 draw:function(){var v=window.NFDV;if(v&&v.paused&&!d.anim&&!document.querySelector('.vw-an'))v.play().catch(function(){});K.rr(0,0,393,20000,0,'#141414');K.rr(0,0,393,56,0,'#000');if(v&&v.videoWidth)frame(v,0,56,393,219);else n.pic(d.u('#nV'),0,0,56,393,219);
 N.bar(0,272,393,(parseFloat(d.q('#nP').style.width)||0)/100,3);
 K.cir(365,80,15,'rgba(0,0,0,.6)');N.q('x',365,80,17);K.cir(365,248,15,'rgba(0,0,0,.6)');N.q(d.c('iMu')?'mute':'vol',365,248,17);
 var lg=d.c('iLg');if(lg)N.logo(22,296,17);K.txt(d.v('iKd')||'시리즈',lg?34:14,301,13,700,SB);var T=d.flow([[d.t('#nTi'),{w:900}]],362,28);d.put(T,14,334,28,34,W);var y=334+(T.length-1)*34+22,x=14,s=d.t('#nYr');if(s){K.txt(s,x,y+5,14,400,SB);x+=K.tw(s,14)+8}
 s=d.shown('#nRt')&&d.t('#nRt');if(s){var c={'7':'#2f9e44','12':'#e0a800','15':'#e8730c','19':'#d6212a'}[s.replace(/\D/g,'')]||'#2f9e44',w=Math.max(21,K.tw(s,11,800)+9);K.rr(x,y-10.5,w,21,4,c);d.mid(s,x+w/2,y+4,11,800,W);x+=w+8}s=d.t('#nEp');if(s){K.txt(s,x,y+5,14,400,SB);x+=K.tw(s,14)+8}if(d.shown('#nHd')){K.rr(x,y-8,25,16,3,null,'#8f8f8f',1);d.mid('HD',x+12.5,y+4,10,600,SB)}
 y+=22;N.btn(14,y,365,42,d.t('.np')||'재생',{ic:'play'});N.btn(14,y+51,365,42,d.t('.ns')||'저장',{d:1,ic:'dl'});y=d.para(d.t('#nDs'),14,y+124,363,15,22.5,W)+6;
 [d.t('#nCs').replace(/ \.\.\. 더 보기$/,'').trim(),d.t('#nCr')].forEach(function(s){if(s&&!/:\s*$/.test(s)){K.txt(d.cut(s,360,13,400),14,y,13,400,'#8f8f8f');y+=19}});
 y+=16;var rv=d.v('iRv');N.plus(54,y,27,d.c('iMy')?1:0);
 if(rv){var g=K.c();g.save();g.translate(142,y);if(rv==='down')g.rotate(Math.PI);N.q('like',0,0,25);g.globalAlpha=.95;g.fillStyle=W;var q=new Path2D(NFA.I.like.replace(/^\*/,''));g.translate(-12.5,-12.5);g.scale(25/24,25/24);g.fill(q);g.restore()}else N.q('like',142,y,25);N.q('share',218,y,24);['내가 찜한 콘텐츠','평가','공유'].forEach(function(s,j){d.mid(s,[54,142,218][j],y+31,11.5,400,'#a5a5a5')});y+=54;
 K.rr(14,y,365,1,0,'#333');x=14;d.all('.ntb span').forEach(function(e,i){var film=d.v('iKd')==='영화';if(film&&!i)return;var s=e.textContent,on=film?i===1:/\bon\b/.test(e.className),w=K.tw(s,15.5,700);K.txt(s,x,y+29,15.5,700,on?W:'#999');if(on)K.rr(x,y,w,3,0,N.RD);x+=w+22});
 if(d.v('iKd')==='영화')return Math.max(852,y+70);s=d.cut(d.t('#nTi2'),240,15,700);var sw=K.tw(s,15,700)+48;K.rr(14,y+50,sw,40,5,'#2b2b2b');K.txt(s,28,y+75,15,700,W);N.q('down',14+sw-18,y+70,14);y+=104;
 d.all('#nL .ne').forEach(function(e,j){K.clip(14,y,124,70,5,function(){n.pic(d.src(e,'.nth'),j+1,14,y,124,70)});K.cir(76,y+35,17,'rgba(0,0,0,.5)',W,1.2);N.q('play',77,y+35,15);N.q('dl',362,y+35,22);K.txt(d.cut(d.g(e,'b'),190,15,600),150,y+33,15,600,W);K.txt(d.g(e,'span'),150,y+53,13,400,'#999');y+=82;var p=d.g(e,'p');if(p)y=d.para(p,14,y+8,363,13,19,'#a5a5a5')+4});return Math.max(852,y+10)}})})();

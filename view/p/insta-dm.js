/* 인스타 DM */
(function(){var d=VW.d,I=IG,K=d.K;
function items(){var out=[],prev=null;d.all('#chat > *').forEach(function(m){
  if(/\bdt\b/.test(m.className)){var s=m.textContent.trim();out.push({h:18,g:18,len:4,draw:function(y){d.mid(s,196.5,y+13,12.5,400,I.sb())}});prev='d';return}
  var me=/\bs\b/.test(m.className),b=m.querySelector('.b'),pics=[].map.call(m.querySelectorAll('img.pic,img.sb'),function(e){return e.src}),rl=m.querySelector('.med.r'),hrt=m.querySelector('.hrt'),av=m.querySelector('.mav'),last=av&&!/hid/.test(av.className),o={me:me,g:/gap/.test(m.className)?14:4,len:b?b.textContent.length:8},w,h;
  function X(){return me?379-w:48}
  if(b){var z=d.bub(b.textContent,250,16,21,14,8.5);w=z.w;h=z.h}
  else if(rl){w=196;h=348}else{var im=pics.length?d.pic((m.querySelector('img.pic')||{}).src):null;w=200;h=im?Math.min(300,Math.max(120,200*im.naturalHeight/im.naturalWidth)):240;if(pics.length>1){w=214}}
  o.h=h+(hrt?17:0);o.draw=function(y){var x=X();
    if(!me&&last)d.av(d.u('#vHav'),28,y+h-14,14);
    if(b){var c=d.v('iMyColor');K.rr(x,y,w,h,Math.min(20,h/2),me?(c&&c.toLowerCase()!=='#7a3be0'?c:I.mg()):(d.u('#dm')?'#fff':I.fil()));z.put(x,y,me?'#fff':PH.ink())}
    else if(rl){d.img(d.u2(rl),x,y,w,h,18,{bg:'#cfd2d7'});var rh=rl.querySelector('.rh');d.av(d.u2(rh.querySelector('i')),x+22,y+22,12);var t=(rh.querySelector('span')||{}).textContent||'';K.txt(d.cut(t,120,13,600),x+40,y+26.5,13,600,'#fff');if(rh.querySelector('svg'))I.vb(x+40+Math.min(120,K.tw(t,13,600))+11,y+22,13,'#fff');I.q('reel',x+20,y+h-20,20,'#fff');var g=K.c();g.fillStyle='#fff';g.beginPath();g.moveTo(x+w/2-13,y+h/2-18);g.lineTo(x+w/2+19,y+h/2);g.lineTo(x+w/2-13,y+h/2+18);g.fill()}
    else{var u=(m.querySelector('img.pic')||{}).src;pics.filter(function(s){return s!==u}).slice(0,3).forEach(function(s,i){K.G({r:(i%2?-1:1)*(.05+.03*i),x:x+w/2,y:y+h/2},function(){d.img(s,x+7,y+4,w-14,h-8,18)})});d.img(u||'',x,y,w,h,20)}
    if((pics.length||rl)){var sx=me?x-26:x+w+26;K.cir(sx,y+h/2,17,I.fil());I.q('send',sx,y+h/2,17);}
    if(hrt){var hx=me?x+w-22:x+20;K.rr(hx-17,y+h-10,34,26,13,'#efefef','#fff',2.5);KY.emj('❤️',hx,y+h+3,15)}};
  out.push(o)});return out}
d.u2=function(e){return e?d.u(e):''};
VW.page({el:'#dm',name:'instagram-dm',scroll:'영상 속도',video:function(){var q=d.steps(items().map(function(i){return i.len})),f={slow:1.6,mid:1,fast:.6}[d.spd()];return{sec:q.sec*f,at:function(u){return q.at(u/f)}}},draw:function(){var bg=d.u('#dm'),sb=I.sb();
 return d.chat({top:112,bot:80,items:items(),bg:function(B){K.rr(0,0,393,B,0,I.bgc());if(bg)d.img(bg,0,44,393,B-44)},
  head:function(){if(!bg)K.rr(0,0,393,112,0,I.bgc());I.ib('back',26,82,26);d.av(d.u('#vHav'),64,82,17);var n=d.t('#vNick');K.txt(d.cut(n,180,16,600),90,80,16,600,PH.ink());I.q('chev',90+Math.min(180,K.tw(n,16,600))+9,75,11,sb,{w:2.6});K.txt(d.cut(d.t('#vId'),190,12.5),90,98,12.5,400,sb);I.ib('call',322,82,26);I.ib('vid',365,82,28)},
  foot:function(Y){var bt=Y+4;K.rr(12,bt,369,46,23,'#fff',I.LN(),1.2);K.cir(35,bt+23,17.5,'#3b6cf6');I.q('cam',35,bt+23,20,'#fff',{w:2.1});var t=/typed/.test(d.q('#vPh').className);K.txt(d.cut(d.t('#vPh'),t?230:180,16),64,bt+29,16,400,t?PH.ink():sb);if(t){K.rr(332,bt+7,42,32,16,'#3b6cf6');I.q('send',352,bt+23,18,'#fff',{f:'#fff'})}else[['mic',256],['img',292],['stk',328],['plus',360]].forEach(function(e){I.ib(e[0],e[1],bt+23,24)})}})}})})();

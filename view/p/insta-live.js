/* 인스타 라이브 */
(function(){var d=VW.d,I=IG,K=d.K,W='#fff';
VW.page({el:'#live',name:'instagram-live',touch:'#live',draw:function(){var im=d.q('#lvBg'),e=d.q('#live'),k=393/(e.offsetWidth||390);
 K.rr(0,0,393,860,0,getComputedStyle(e).backgroundColor);
 if(d.shown('#lvBg')&&im.src){var p=d.pic(im.src);if(p){var a=im.getBoundingClientRect(),b=e.getBoundingClientRect();K.c().drawImage(p,(a.left-b.left)*k,44+(a.top-b.top)*k,a.width*k,a.height*k)}}
 if(d.shown('#lvBg')&&im.src){K.rr(0,44,393,110,0,K.grad(0,44,0,154,['rgba(0,0,0,.28)','rgba(0,0,0,0)']));K.rr(0,600,393,260,0,K.grad(0,600,0,852,['rgba(0,0,0,0)','rgba(0,0,0,.34)']))}
 d.av(d.u('#lvAv'),31,80,17);var n=d.cut(d.t('#lvNm'),130,15,600);K.txt(n,56,85,15,600,W);I.q('down',56+K.tw(n,15,600)+12,81,13,W,{w:3});
 I.ib('x',365,80,24,{c:W,w:2.2});var v=d.t('#lvVw'),vw=K.tw(v,13,600)+38,x=345-vw;K.rr(x,66,vw,28,7,'rgba(20,20,22,.5)');I.q('eye',x+16,80,16,W,{w:2.1});K.txt(v,x+28,84.7,13,600,W);K.rr(x-54,66,48,28,7,'#ff0f51');d.mid('LIVE',x-30,84.7,13,700,W);
 var y=776,l=d.all('#lvCm .lv-r');for(var i=l.length-1;i>=0;i--){var r=l[i],b=r.querySelector('b'),u=b.textContent,j=/\bj\b/.test(r.querySelector('.lv-t').className),sp=r.querySelector('span');
  if(j){y-=36;d.av(d.u(r.querySelector('.lv-ca')),29,y+14,13);K.txt(u,52,y+19,14,600,W);K.txt(r.querySelector('.lv-t').textContent.slice(u.length),52+K.tw(u,14,600),y+19,14,400,'rgba(255,255,255,.85)')}
  else{var ln=d.lines(sp.textContent,300,14.5);y-=ln*19+30;d.av(d.u(r.querySelector('.lv-ca')),29,y+18,15);K.txt(u,52,y+14,13.5,600,W);d.para(sp.textContent,52,y+33,300,14.5,19,W)}}
 K.rr(14,785,200,46,23,null,'rgba(255,255,255,.55)',1.2);K.txt(d.cut(d.t('#lvPh'),165,15),32,813,15,400,W);I.ib('more',240,808,24,{c:W});K.cir(280,808,10.5,null,W,1.9);d.mid('?',280,813,14,700,W);I.ib('send',321,808,26,{c:W});I.ib('heart',363,808,28,{c:W});return 852}})})();

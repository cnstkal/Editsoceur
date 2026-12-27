/* 틱톡 공용 */
(function(){var d=VW.d,T=TO,K=d.K,W='#fff';
d.tnav=function(on,bd,o){o=o||{};if(!o.clear)K.rr(0,774,393,90,0,'#000');[['homeo','홈'],['clock','샵'],null,['mail','메시지'],['user','프로필']].forEach(function(e,i){var x=43+i*76.75;if(!e){K.rr(x-26.5,784,45,30,9,T.CY);K.rr(x-18.5,784,45,30,9,T.PK);K.rr(x-22.5,784,45,30,9,W);T.q('plus',x,799,21,'#000',{w:3});return}var c=i===on?W:'#a6a6ab';if(i===1)d.bag(x,794,c);else T.q(i?e[0]:'home',x,794,26,c,i===on?{f:c}:{});d.mid(e[1],x,820,11,i===on?700:500,c);if(i===3&&bd){var w=Math.max(18,K.tw(bd,11,700)+11);K.rr(x+4,777,w,18,9,T.PK);d.mid(bd,x+4+w/2,790,11,700,W)}})};
d.bag=function(x,y,c){d.path('M4.5 8h15l1 12.500h-17zM8.500 10.500V7a3.500 3.500 0 0 1 7 0v3.500',x,y,25,{c:c,w:1.9})};
d.thead=function(l,at){K.shade(7,1,'rgba(0,0,0,.4)',function(){thead(l,at)})};function thead(l,at){T.live(30,78);var z=16.5,ws=l.map(function(s){return K.tw(s,z,700)}),t=ws.reduce(function(a,b){return a+b},0)+18*(l.length-1),x=196.5-t/2;l.forEach(function(s,i){K.txt(s,x,84,z,i===at?700:600,i===at?W:'rgba(255,255,255,.65)');if(i===at)K.rr(x+ws[i]/2-13,92,26,3,1.5,W);x+=ws[i]+18});T.q('find',363,78,27,W)}
d.sky=function(u,x,y,w,h){d.img(u,x,y,w,h,0,{no:function(){YA.draw(0,x,y,w,h,0)}})};
})();

/* 음악 보관함: music/screens.js 의 library, music/base.js 의 head·tabbar */
(function(){var d=VW.d,K=d.K,X=SF.X,PK='#fa2d48',ink='#000',sub='#8a8a8e',HR='rgba(0,0,0,.1)';function smp(u){return !u||/^data:image\/svg/.test(u)}
function im(u,i,x,y,s,r){var p=smp(u)?null:d.pic(u);if(p)K.clip(x,y,s,s,r,function(){K.cover(p,x,y,s,s)});else MU.art(i,x,y,s,r)}
VW.page({el:'#snap',name:'music-home',png:'#save',draw:function(){K.rr(0,0,393,3000,0,'#fff');K.txt(d.t('#vT'),20,112,33,800,ink);var a=d.src('#vAv');d.av(smp(a)?'':a,355,101,18);
 var P=d.all('#pl > div'),y=136;P.forEach(function(e,i){var x=20+i%3*121.5,Y=y+Math.floor(i/3)*150;K.shade(10,3,'rgba(0,0,0,.18)',function(){K.rr(x,Y,110,110,7,'#777')});im(d.src(e,'img'),[4,0,2,3,5,1][i%6],x,Y,110,7);d.mid(d.cut(d.g(e,'span'),110,12.5,500),x+55,Y+128,12.5,500,ink)});y+=Math.ceil(P.length/3)*150;
 MU.LB().forEach(function(r,i){var Y=y+i*52;SF.q(r[0],38,Y+26,25,PK);K.txt(r[1],66,Y+33,20,400,ink);K.ic('chev',360,Y+26,12,sub,2.4);if(i<5)K.rr(66,Y+51.5,307,.7,0,HR)});y+=312;
 K.txt(d.t('#vH'),20,y+34,21,700,ink);d.all('#ra img').forEach(function(e,i){im(d.src(e),[1,3][i%2],20+i%2*184,y+50+Math.floor(i/2)*185,169,10)});y+=50+Math.ceil(d.all('#ra img').length/2)*185;var B=Math.max(852,y+94);K.G({dy:B-852},function(){MU.tabbar({sel:3})});return B-6}})})();

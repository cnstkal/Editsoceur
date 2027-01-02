/* 음악 플레이리스트: music/base.js 의 detail·row */
(function(){var d=VW.d,K=d.K,PK='#fa2d48',ink='#000',sub='#8a8a8e';
function im(u,i,x,y,s,r){var p=d.pic(u);if(p)K.clip(x,y,s,s,r,function(){K.cover(p,x,y,s,s)});else MU.art(i%6,x,y,s,r)}
var VH=(VW.d.VH||393*16/9),end=852;
/* 영상: 위 단추와 아래 탭은 두고 곡 목록 끝까지 스크롤(9:16) */
VW.page({el:'#cap',name:'playlist',scroll:'스크롤 속도',vw:1080,vh:VH,video:function(){return d.scroll(end-(44+VH-83))},
 draw:function(){var an=d.anim,off=an?an.off:0,L=d.all('#vList li');K.rr(0,0,393,20000,0,'#fff');K.G({dy:-off},function(){K.shade(22,8.8,'rgba(0,0,0,.3)',function(){K.rr(81.5,112,230,230,12,'#777')});im(d.src(d.q('#vCv')),4,81.5,112,230,12);
 d.mid(d.cut(d.t('#vTitle'),330,21,700),196.5,374,21,700,ink);d.mid(d.t('#vOwner'),196.5,398,16.5,400,PK);var u=d.t('#vUp'),y=u?418:398;if(u)d.mid(u,196.5,418,12.5,500,sub);
 [[20,'play','재생'],[201.5,'shuf','임의 재생']].forEach(function(b){var w=K.tw(b[2],16.5,600)+26;K.rr(b[0],y+16,171.5,46,23,'rgba(0,0,0,.06)');SF.q(b[1],b[0]+94-w/2,y+39,b[1]==='play'?15:20,PK);K.txt(b[2],b[0]+112-w/2,y+45,16.5,600,PK)});y+=74;
 L.forEach(function(e,i){var Y=y+i*60;if(Y-off>1000&&an||Y-off<-70)return;im(d.src(e,'.th'),i,20,Y+6,48,6);K.txt(d.cut(d.g(e,'b'),243,16.5,500),82,Y+27,16.5,500,ink);K.txt(d.cut(d.g(e,'small'),243,13.5,400),82,Y+46,13.5,400,sub);SF.q('more',350,Y+30,20,sub);K.rr(82,Y+59.5,291,.7,0,'rgba(0,0,0,.1)')});end=y+L.length*60+12});SF.cbt('back',42,86,{});SF.cbt('more',351,86,{});var B=an?44+VH:Math.max(852,end+88);K.G({dy:B-852},function(){MU.tabbar({sel:3})});return an?B:B-6}})})();

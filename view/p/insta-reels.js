/* 인스타 릴스. 진행 막대(.rlpg)가 숨겨지면 안 그림: 원래 영상 저장 코드가 그 자리에 직접 채움 */
(function(){var d=VW.d,I=IG,K=d.K,W='#fff';
VW.page({el:'#rl',name:'instagram-reels',cap:'#rl',css:'#rl{height:auto!important;aspect-ratio:393/808!important}#rl .rlpg{position:absolute!important;left:0!important;right:0!important;width:100%!important;top:88.1%!important;bottom:auto!important;height:2px!important;margin:0!important}',draw:function(){
 var u=d.u('#rlBg')||d.u('#rl');K.rr(0,0,393,860,0,getComputedStyle(d.q('#rl')).backgroundColor);if(u)d.img(u,0,44,393,808);if(u)K.rr(0,500,393,352,0,K.grad(0,500,0,852,['rgba(0,0,0,0)','rgba(0,0,0,.55)']));
 if(d.shown('#rlTop')){K.txt('릴스',22,92,24,700,W);K.txt('친구',22+K.tw('릴스',24,700)+16,92,24,700,'rgba(255,255,255,.55)');I.ib('cam',361,83,27,{c:W})}
 var X=363;['heart','cmt','rep','send','save'].forEach(function(n,i){var y=396+i*67;I.ib(n,X,y,32,{c:W});d.mid(d.t('#c'+i),X,y+30,12.5,600,W)});I.ib('more',X,728,26,{c:W});
 var cap=d.t('#vCap'),ln=Math.min(3,d.lines(cap,300,14.5)),yy=752-ln*20-4;
 d.av(d.u('#vAv'),34,yy-26,17);if(/\b(on|ring)\b/.test(d.q('#rlRing').className)||d.c('iRing'))I.ring(34,yy-26,20.5,1,'');var n=d.t('#vUn');K.txt(n,62,yy-21,15,600,W);if(d.shown('#vFw')){var f=d.t('#vFw'),fx=62+K.tw(n,15,600)+10,fw=K.tw(f,13.5,600)+22;K.rr(fx,yy-40,fw,28,8,null,'rgba(255,255,255,.8)',1.2);d.mid(f,fx+fw/2,yy-21.3,13.5,600,W)}
 d.para(d.tags(cap,W,{}),18,yy+13,300,14.5,20,W,3);
 if(d.q('.rlpg').style.visibility!=='hidden'){K.rr(0,756,393,2,0,'rgba(255,255,255,.3)');K.rr(0,756,393*Math.min(100,parseFloat(d.q('#vPg').style.width)||0)/100,2,0,W)}
 if(!d.c('iNavOff')){I.nav(1,{d:1,bd:0});d.av(d.u('.rlnav .ni:last-child')||d.u('.rlnav .ni:last-child i'),332,802,13)}return 852}})})();

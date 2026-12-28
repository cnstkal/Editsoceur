/* 다음 카페 글쓰기 */
(function(){var d=VW.d,K=d.K,ic=VW.cic,ico=MM.ico,T=K.txt,D=VW.daum,W=D.W,BK=D.BK;
function g(k){return d.t('#f'+k)}
D.page({el:'#cap',name:'daumcafe-write',draw:function(w){var x=w-393;K.rr(0,0,w,20000,0,W);ic('x',30,82,25,BK,0,1.3);K.rr(203+x,65,103,33,16.5,W,'#e2e3e8',1);T('임시저장',216+x,86.5,13.7,400,'#222');K.rr(273+x,76,1,12,0,'#ddd');d.mid(g('temp')||'0',289+x,86.5,13.7,400,'#222');K.rr(315+x,65,60,33,16.5,'#2b2d33');d.mid('발행',345+x,86.7,13.7,600,W);
 var bd=d.cut(g('board'),w-60,13.7);T(bd,18.5,136,13.7,400,'#222');ic('down',27+K.tw(bd,13.7,400),131.5,13,'#888',0,2.2);
 var t=g('title'),y=191,TL=d.flow([[t||'제목']],w-37,18.6);d.put(TL,18.5,y,18.6,26,t?BK:'#8a8f9c');y+=(TL.length-1)*26+21;K.rr(18.5,y,w-37,1,0,'#e9e9ed');y+=36;
 var b=g('body'),BL=[];String(b).split('\n').forEach(function(s){BL=BL.concat(s?d.flow([[s]],w-37,16.1):[[]])});if(b){d.put(BL,18.5,y,16.1,25,'#222');y+=BL.length*25}else{T('내용을 입력하세요',18.5,y,16.1,400,'#8a8f9c');y+=25}
 d.all('#imgs img').forEach(function(i){var p=d.pic(i.src),h=p?Math.min(520,(w-37)*p.naturalHeight/p.naturalWidth):250;d.img(i.src,18.5,y,w-37,h,0);y+=h+10});
 var F=Math.max(D.wide()?y+16:780,y+16);K.rr(0,F,w,1,0,'#f0f1f5');['plus-circle','image','video-camera','smiley','text-t','dots-nine'].forEach(function(q,i){ico(q,32+i*44,F+27,24,'#33363f')});ico('gear',361+x,F+27,24,'#33363f');return F+74}})})();

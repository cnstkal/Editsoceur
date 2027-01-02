/* 넷플릭스 홈: netflix/m/scenes.js 의 home(히어로·단추) 과 base.js 의 row·num·dock. 영상은 9:16, 머리·하단 바는 제자리에서 목록만 스크롤 */
(function(){var d=VW.d,K=d.K,N=NX,n=d.nf,VH=(VW.d.VH||393*16/9),end=852;
 /* 순위 숫자: base.js 의 num 모양. 숫자 아랫선을 포스터 아랫선에 맞추고, 오른쪽 1/3 쯤이 포스터에 가려지게 */
 function rank(s,x,bottom){var g=K.c();g.save();g.font='900 150px Pretendard,sans-serif';var m=g.measureText(s),l=m.actualBoundingBoxLeft,r=m.actualBoundingBoxRight,dc=m.actualBoundingBoxDescent,w=l+r,bx=x+l,by=bottom-dc-2;g.lineWidth=4.5;g.strokeStyle='#9a9a9a';g.lineJoin='round';g.strokeText(s,bx,by);g.fillStyle='#0b0b0b';g.fillText(s,bx,by);g.restore();return w}
 function wid(s){var g=K.c();g.save();g.font='900 150px Pretendard,sans-serif';var m=g.measureText(s);g.restore();return m.actualBoundingBoxLeft+m.actualBoundingBoxRight}
 function hero(y){var u=d.u('#nHc');K.clip(20,y,353,486,14,function(){d.img(u,20,y,353,486,0,{no:function(){var m=d.pic(d.art(N.TI[0].p));if(m)K.cover(m,20,y,353,486);else K.rr(20,y,353,486,0,'#3a1d46')}});K.rr(20,y+240,353,246,0,K.grad(0,y+240,0,y+486,['rgba(0,0,0,0)','rgba(0,0,0,.9)']))});K.rr(20,y,353,486,14,null,'rgba(255,255,255,.2)',1);N.logo(42,y+30,30);
  d.mid(d.cut(d.t('#nHt'),325,14,500),196.5,y+408,14,500,'#fff');N.btn(34,y+430,157,42,d.t('#nB1'),{ic:'play'});K.rr(201,y+430,158,42,6,'rgba(78,78,82,.9)');var s=d.t('#nB2'),w=K.tw(s,13,700),X=280-(w+22)/2;N.plus(X+8,y+451,20,0);K.txt(s,X+22,y+456,13,700,'#fff')}
 function body(y){hero(y);y+=486+22;n.rows().forEach(function(r,j){K.txt(d.cut(r[0],365,18,700),14,y+18,18,700,'#fff');
   if(r[2]){var x=10;r[1].forEach(function(c,i){if(x>393)return;var s=String(i+1),w=wid(s),px=x+w-Math.max(20,w*.34);rank(s,x,y+203);n.po(c,j*5+i,px,y+32,114,171);x=px+114+14})}
   else r[1].forEach(function(c,i){var X=14+i*127;if(X<393)n.po(c,j*5+i,X,y+32,114,171)});y+=228});return y}
 VW.page({el:'#nx',name:'netflix-home',min:780,bar:80,scroll:'스크롤 속도',vw:1080,vh:VH,
  video:function(){var tab=document.getElementById('iTab'),shown=!tab||tab.checked;return d.scroll(end-(44+VH-(shown?90:10)))},
  draw:function(){var an=d.anim,off=an?an.off:0,tb=document.getElementById('iTab'),shown=!tb||tb.checked;
   K.rr(0,0,393,20000,0,'#000');var y;
   K.clip(0,an?104:0,393,20000,0,function(){K.G({dy:-off},function(){K.rr(0,0,393,620,0,K.grad(0,0,0,620,['#24193c','#000']));y=body(116)})});
   end=y;if(an&&off<20)K.rr(0,0,393,104,0,'#24193c');else if(an)K.rr(0,0,393,104,0,'#000');
   N.logo(30,78,32);var x=56;d.all('#nCh > i').forEach(function(e,i){x+=N.chip(e.textContent.trim(),x,62,{d:i===3})+7});
   var B=an?44+VH:Math.max(852,y+(shown?84:10));if(d.hid)return B;
   if(shown)K.G({dy:B-852},function(){n.me();N.dock(0,{})});return an?B:B-(shown?20:0)}})})();

/* 유튜브 PC 채널(폭 1280, 왼쪽은 아이콘 줄). 값은 youtube/channel-pc.js 의 window.YTPC.
   묶음 모양: one 하나만 크게 · big 한 줄 3개 · sm 한 줄 5개. 영상은 16:9 로 아래까지 스크롤(머리·탭은 제자리) */
(function(){var d=VW.d,K=d.K,y=d.yt,I='#0f0f0f',S_='#606060',G='#f2f2f2',ic=MM.ico,X=96,W=1142,full=800;
 function meta(v,x,t){var vw=y.num(v.vw);if(vw){ic('play',x+6,t+8,11,S_);y.b(vw,x+16,t,16,13,400,S_);x+=K.tw(vw,13)+27}y.b(v.ago||'',x,t,16,13,400,S_)}
 function thumb(v,i,x,t,w,h){y.th(v.th,i,x,t,w,h,11,v.d);y.prog(x,t,w,h,v.pg)}
 function title(s,x,t,w,z){var L=d.flow([[s,{w:600}]],w,z).slice(0,2);d.put(L,x,t+z,z,z*1.36,I);return L.length*z*1.36}
 function tabs(t){K.rr(72,t,1208,48,0,'#fff');var x=X;['홈','동영상','Shorts','재생목록','게시물'].forEach(function(s,i){var w=K.tw(s,15.5,600)+30;y.b(s,x+15,t,48,15.5,600,i?S_:I);if(!i)K.rr(x,t+46,w,2,0,I);x+=w});ic('magnifying-glass',x+30,t+24,22,S_);K.rr(X,t+47,W,1,0,'#e5e5e5')}
 VW.page({el:'#pf',top:0,w:1280,min:800,vw:1920,vh:720,scroll:'스크롤 속도',name:'youtube-channel-pc',
 video:function(){return d.scroll(full-720)},
 draw:function(){var S=window.YTPC;if(!S)return 800;var A=d.anim,off=A?A.off:0,u=A?A.u||0:0,end=0,nm=S.nm||'';
  K.rr(0,0,1280,20000,0,'#fff');
  K.clip(72,56,1208,20000,0,function(){K.G({dy:-off},function(){
    /* 머리: 사용자가 준 실제 채널 화면의 자리(배너 → 큰 사진 · 이름 · 아이디와 숫자 · 소개 · 링크 · 구독) */
    d.img(S.bn,X,68,W,184,12,{no:function(){K.clip(X,68,W,184,12,function(){YT.vid(0,X,68,W,184,0)})}});
    var hx=X+176,hd='@'+String(S.hd||'').replace(/^@+/,'');
    y.av(S.av,X+80,360,80,nm,0);var big=d.cut(nm,800,36,800),nw=K.tw(big,36,800);y.b(big,hx,272,40,36,800);if(S.vf){K.cir(hx+nw+17,293,9.5,I);ic('check',hx+nw+17,293,13,'#fff')}
    y.b(hd,hx,318,18,14,600);var x=hx+K.tw(hd,14,600)+18;[['users',y.num(S.sb)],['play',y.num(S.cn)]].forEach(function(q){if(!q[1])return;if(q[0]==='users')ic('users',x,327,16,I);else{K.rr(x-7,321.5,14,11,2.5,'#fff',I,1.4);ic('play',x+.5,327,7,I,1)}y.b(q[1],x+13,318,18,14,400);x+=13+K.tw(q[1],14)+22});
    var dc=d.cut(S.ds||'',600,14);y.b(dc,hx,350,18,14,400,S_);y.b('...더보기',hx+K.tw(dc,14)+5,350,18,14,600);
    var more=y.num(S.ln);if(S.lk){ic('link',hx+8,391,17,'#065fd4');y.b(S.lk,hx+22,382,18,14,500,'#065fd4');if(more&&more!=='0')y.b('외 링크 '+more+'개',hx+26+K.tw(S.lk,14,500),382,18,14,600)}
    var on=!!S.on,py=S.lk?414:384;if(on){K.rr(hx,py,130,40,20,G);ic('bell',hx+28,py+20,20,I);y.b('구독중',hx+47,py,40,14,600);ic('caret-down',hx+108,py+20,15,I)}else{K.rr(hx,py,76,40,20,I);d.mid('구독',hx+38,py+25,14,600,'#fff')}
    tabs(466);var t=530;
    S.sec.forEach(function(s,n){if(n){K.rr(X,t,W,1,0,'#e5e5e5');t+=22}if(s.t){y.b(s.t,X,t,30,20,700);t+=46}
      if(s.ty==='one'){var v=s.v[0];if(!v)return;thumb(v,n,X,t,300,168.8);var h=title(v.t,X+312,t+6,600,18),a=t+14+h;y.b(nm,X+312,a,17,12.5,400,S_);y.b([y.num(v.vw)?'조회수 '+y.num(v.vw)+'회':'',v.ago].filter(Boolean).join(' · '),X+312,a+21,17,12.5,400,S_);ic('dots-three-vertical',X+W-10,t+24,22,I);t+=168.8+24;return}
      var big=s.ty==='big',per=big?3:5,w=big?374:221,g=big?10:9.2,h2=w*.5625,m=t+h2+30;
      K.clip(X,t-2,W+14,600,0,function(){s.v.slice(0,per+1).forEach(function(v,i){var x=X+i*(w+g),b=t+h2+10,th=title(v.t,x,b,w-34,big?15:14);meta(v,x,b+th+6);ic('dots-three-vertical',x+w-10,b+14,19,I);m=Math.max(m,b+th+28);thumb(v,n+i,x,t,w,h2)})});
      if(s.v.length>per)y.arrow(X+W,t+h2/2,23);t=m+20});
    end=t+10})});
  if(off>410)tabs(56);
  y.pc({nobg:1,slim:1,me:S.me});
  if(A&&S.cur)y.cursor(700+Math.sin(u*.8)*16,430+Math.sin(u*1.1)*10);
  full=end;return Math.max(800,end)}})})();

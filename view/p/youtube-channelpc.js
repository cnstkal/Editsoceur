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
    y.av(S.av,X+38,104,38,nm,0);y.b(nm,X+98,66,36,30,700);y.b('@'+String(S.hd||'').replace(/^@+/,''),X+98,106,16,14,600);var hx=X+104+K.tw('@'+String(S.hd||'').replace(/^@+/,''),14,600);y.b('· 구독자 '+y.num(S.sb)+'명 · 동영상 '+y.num(S.cn)+'개',hx,106,16,14,400,S_);
    var dc=d.cut(S.ds||'',600,14);y.b(dc,X+98,126,16,14,400,S_);y.b('...더보기',X+102+K.tw(dc,14),126,16,14,600);if(S.lk)y.b(S.lk,X+166+K.tw(dc,14),126,16,14,500,'#065fd4');
    var on=!!S.on;K.rr(X,160,110,37,19,on?G:I);d.mid(on?'구독중':'구독',X+55,184,14.5,600,on?I:'#fff');K.rr(X+118,160,110,37,19,G);d.mid('가입',X+173,184,14.5,600,I);
    tabs(211);var t=276;
    S.sec.forEach(function(s,n){if(n){K.rr(X,t,W,1,0,'#e5e5e5');t+=22}if(s.t){y.b(s.t,X,t,30,20,700);t+=46}
      if(s.ty==='one'){var v=s.v[0];if(!v)return;thumb(v,n,X,t,300,168.8);var h=title(v.t,X+312,t+6,600,18),a=t+14+h;y.b(nm,X+312,a,17,12.5,400,S_);y.b([y.num(v.vw)?'조회수 '+y.num(v.vw)+'회':'',v.ago].filter(Boolean).join(' · '),X+312,a+21,17,12.5,400,S_);ic('dots-three-vertical',X+W-10,t+24,22,I);t+=168.8+24;return}
      var big=s.ty==='big',per=big?3:5,w=big?374:221,g=big?10:9.2,h2=w*.5625,m=t+h2+30;
      K.clip(X,t-2,W+14,600,0,function(){s.v.slice(0,per+1).forEach(function(v,i){var x=X+i*(w+g),b=t+h2+10,th=title(v.t,x,b,w-34,big?15:14);meta(v,x,b+th+6);ic('dots-three-vertical',x+w-10,b+14,19,I);m=Math.max(m,b+th+28);thumb(v,n+i,x,t,w,h2)})});
      if(s.v.length>per)y.arrow(X+W,t+h2/2,23);t=m+20});
    end=t+10})});
  if(off>155)tabs(56);
  y.pc({nobg:1,slim:1,me:S.me});
  if(A&&S.cur)y.cursor(700+Math.sin(u*.8)*16,430+Math.sin(u*1.1)*10);
  full=end;return Math.max(800,end)}})})();

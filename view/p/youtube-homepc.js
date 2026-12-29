/* 유튜브 PC 홈(폭 1280). 값은 youtube/home-pc.js 의 window.YTPC. 영상은 16:9 로 아래까지 스크롤(머리·왼쪽·카테고리는 제자리) */
(function(){var d=VW.d,K=d.K,y=d.yt,full=800;VW.page({el:'#pf',top:0,w:1280,min:800,vw:1920,vh:720,scroll:'스크롤 속도',name:'youtube-home-pc',
 video:function(){return d.scroll(full-720)},
 draw:function(){var S=window.YTPC;if(!S)return 800;var A=d.anim,off=A?A.off:0,u=A?A.u||0:0,end=0;
  K.rr(0,0,1280,20000,0,'#fff');
  K.clip(240,106,1040,20000,0,function(){K.G({dy:-off},function(){var t=116,m=t;S.v.forEach(function(v,i){if(i&&i%3===0)t=m+26;var x=264+i%3*336,w=320,vw=y.num(v.vw),
    b=y.gcard({u:v.th,d:v.d,n:v.t,ch:v.c,m:[vw?'조회수 '+vw+'회':'',v.ago].filter(Boolean).join(' · '),av:v.av},i,x,t,w);y.prog(x,t,w,w*.5625,v.pg);m=i%3?Math.max(m,b):b});end=m+30})});
  var side=y.pc({nobg:1,sr:S.sr,me:S.me,on:'h',subs:S.subs});
  K.rr(240,56,1040,50,0,'#fff');var X=264;S.chips.some(function(s,i){var on=i===S.sel,w=K.tw(s,14,600)+26;if(X+w>1232){y.arrow(1248,82,16);return true}K.rr(X,66,w,32,9,on?'#0f0f0f':'#f2f2f2');y.b(s,X+13,66,32,14,600,on?'#fff':'#0f0f0f');X+=w+10});
  if(A&&S.cur)y.cursor(764+Math.sin(u*.8)*16,430+Math.sin(u*1.1)*10);
  full=Math.max(end,side);return Math.max(800,full)}})})();

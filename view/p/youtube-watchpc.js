/* 유튜브 PC 영상 상세(폭 1280). 값은 youtube/detail-pc.js 의 window.YTPC.
   추천 영상을 끄면 영상·댓글이 오른쪽 끝까지 넓어짐. 영상은 16:9 로 아래까지 스크롤(머리·왼쪽은 제자리) */
(function(){var d=VW.d,K=d.K,y=d.yt,I='#0f0f0f',S_='#606060',G='#f2f2f2',ic=MM.ico,full=800;
 VW.page({el:'#pf',top:0,w:1280,min:800,vw:1920,vh:720,scroll:'스크롤 속도',name:'youtube-watch-pc',
 video:function(){return d.scroll(full-720)},
 draw:function(){var S=window.YTPC;if(!S)return 800;var A=d.anim,off=A?A.off:0,u=A?A.u||0:0,end=0,rl=!!S.ro,X=96,W=rl?790.4:1160,R0=X+W,vh=W*.5625;
  K.rr(0,0,1280,20000,0,'#fff');
  K.clip(72,56,1208,20000,0,function(){K.G({dy:-off},function(){
    d.img(S.th,X,76,W,vh,12,{bg:'#66ff00'});/* 사진이 없으면 초록 */
    var t=76+vh+27,T=d.flow([[S.ti||'',{w:800}]],W,20);d.put(T,X,t,20,27,I);t+=T.length*27-3.5;
    var nm=S.cn||'',sb='구독자 '+y.num(S.sb)+'명',nw=Math.max(K.tw(nm,15.5,700)+(S.vf?18:0),K.tw(sb,12));
    y.av(S.pf,116,t+20,20,nm,0);y.b(nm,146,t+2.5,19,15.5,700);if(S.vf)ic('seal-check',146+K.tw(nm,15.5,700)+10,t+12,15,S_,1);y.b(sb,146,t+23.5,14,12,400,S_);
    var x=146+nw+14;if(S.ss==='on'){K.rr(x,t+1.5,109.6,37,19,G);ic('bell',x+25,t+20,18,I);y.b('구독중',x+40,t+1.5,37,14.5,600);ic('caret-down',x+87,t+20,13,I)}else{var kw=K.tw('구독',14.5,600)+32;K.rr(x,t+1.5,kw,37,19,I);y.b('구독',x+16,t+1.5,37,14.5,600,'#fff')}
    var R=R0;[['bookmark-simple','저장'],['share-fat','공유']].forEach(function(e){R-=78.6;K.rr(R,t+2,78.6,36,18,G);ic(e[0],R+24,t+20,20,I);y.b(e[1],R+40,t+2,36,14,600);R-=8});
    var lk=S.lk||'',lw=K.tw(lk,14,600)+100;R-=lw;K.rr(R,t+2,lw,36,18,G);ic('thumbs-up',R+24,t+20,20,I);y.b(lk,R+40,t+2,36,14,600);K.rr(R+lw-49,t+10,1,20,0,'#ccc');ic('thumbs-down',R+lw-24,t+20,20,I);
    t+=52;var vw=y.num(S.vw),head=[vw?'조회수 '+vw+'회':'',S.ag].filter(Boolean).join('  '),l=d.flow([[S.ds||'']],W-26,14),h=43.7+l.length*21.7;K.rr(X,t,W,h,12,G);y.b(head,109,t+13,16,14,700);d.put(l,109,t+50,14,21.7,I);t+=h+8;
    y.b('댓글 '+(S.cm||'')+'개',X,t,54,20,700);t+=62;y.av(S.me,115,t+19,19,'나',0);K.txt(S.ph||'',148,t+17,15,400,'#757575');K.rr(148,t+31,W-119.6,1,0,'#ccc');K.rr(R0-53.6,t,53.6,36,18,'#065fd4');d.mid('댓글',R0-26.8,t+23,14,600,'#fff');t+=60;
    S.c.forEach(function(c,i){var n=c.n||'';y.av(c.av,115,t+19,19,n,i+1);y.b(n,148,t+3,15,13,700);y.b(c.ag||'',154+K.tw(n,13,700),t+3,15,13,400,S_);
      var sp=String(c.t||'').split(/(\d{1,2}:\d{2})/).map(function(s,j){return[s,j%2?{c:'#065fd4'}:{}]}),L=d.flow(sp,W-90,14.5);d.put(L,148,t+37.5,14.5,21,I);var b=t+28+L.length*21,lk=c.l||'';ic('thumbs-up',156,b+7,16,S_);y.b(lk,170,b-1,16,12.5,400,S_);var x=184+K.tw(lk,12.5);ic('thumbs-down',x+8,b+7,16,S_);y.b('답글',x+30,b-1,16,12.5,600,I);ic('dots-three-vertical',R0-10,t+12,18,I);b+=21;
      var r=String(c.r||'').trim();if(r){var rr=/^[\d.,]+[천만]?$/.test(r)?'답글 '+r+'개':r;y.b(rr,148,b+4,18,14,600,'#065fd4');ic('caret-down',160+K.tw(rr,14,600),b+13,14,'#065fd4');b+=26}t=b+19});
    if(rl){var z=124;S.r.forEach(function(r,i){y.th(r.th,i+1,910.4,z,168,94.5,9,r.d);y.prog(910.4,z,168,94.5,r.pg);var L=d.flow([[r.t||'',{w:600}]],122,14.5).slice(0,2);d.put(L,1089.4,z+16,14.5,19.6,I);var q=z+L.length*19.6+5,v=y.num(r.vw);[r.c,[v?'조회수 '+v+'회':'',r.ag].filter(Boolean).join(' · ')].forEach(function(s,j){y.b(d.cut(s||'',150,12.5),1089.4,q+j*20,17.5,12.5,400,S_)});ic('dots-three-vertical',1239,z+16,20,I);z+=106});t=Math.max(t,z);
      /* 분류는 추천 영상 위(제자리에서 같이 올라감) */
      var cx=910.4;S.chips.some(function(s,i){var on=i===S.sel,w=K.tw(s,14,600)+26;if(cx+w>1262){y.arrow(1250,92,15);return true}K.rr(cx,76,w,32,9,on?I:G);y.b(s,cx+13,76,32,14,600,on?'#fff':I);cx+=w+10})}
    end=t+20})});
  y.pc({nobg:1,slim:1,sr:S.sr,me:S.me});
  if(A&&S.cur)y.cursor(560+Math.sin(u*.8)*16,430+Math.sin(u*1.1)*10);
  full=end;return Math.max(800,end)}})})();

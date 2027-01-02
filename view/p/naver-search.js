/* 네이버 검색: 최근 검색어. 영상: 검색창을 누르면 키보드가 올라와서 검색어를 침(키보드를 끄면 글자만 입력) */
(function(){var d=VW.d,K=d.K,q=NV.q,TX='#1e1e23',SB='#8b8f98';
var on=function(id){var e=document.getElementById(id);return !!(e&&e.checked)};
var bump=function(u,at){var x=(u-at+.15)/.3;return x>0&&x<1?Math.sin(x*Math.PI):0};
function bar(y){K.rr(0,y,393,62,0,'#fff');K.rr(0,y,393,1,0,'#e5e5e5');K.txt(d.t('#sbt b')||'취소',18,y+37,16,700,TX);q('mic',258,y+31,25,NV.GN);NV.aic(307,y+31,20);q('pin',358,y+31,25,NV.GN)}
VW.page({el:'#sf',name:'naver-search',scroll:'치는 속도',
video:function(){var w=d.v('iType').trim();if(!w)return{err:'기본 탭의 입력할 검색어를 넣어 주세요.'};var kb=on('iKb'),tap=.8,start=tap+(kb?.6:.35),rate=10*{slow:.6,mid:1,fast:1.7}[d.spd()],end=KY.ty(0,start,KY.strokes(w),rate).end,enter=end+.5;
  return{sec:enter+1.3,at:function(u){return{u:u,q:{w:w,kb:kb,tap:tap,start:start,rate:rate,end:end,enter:enter}}}}},
draw:function(){var a=d.anim&&d.anim.q?d.anim:null,v=a&&a.q,u=a&&a.u,barOn=on('iIc'),rows=d.all('#sL .sr');
 K.rr(0,0,393,20000,0,'#fff');q('back',24,84,24,TX);K.rr(44,62,333,44,22,'#fff',NV.GN,1.6);
 var st={s:'',h:{}},focus=v&&u>=v.tap;if(v&&u>=v.start)st=KY.ty(u,v.start,KY.strokes(v.w),v.rate);
 if(v&&bump(u,v.tap))K.G({a:bump(u,v.tap)*.5},function(){K.cir(150,84,20,'#cfd4da')});
 if(st.s){K.txt(d.cut(st.s,240,16.5),62,90,16.5,500,TX)}else K.txt(d.t('#sPh'),focus?66:62,90,16,400,SB);
 if(focus&&(u<v.end||(u-v.tap)%1<.55))K.rr(63+(st.s?K.tw(d.cut(st.s,240,16.5),16.5,500):0),73,2,22,1,NV.GN);
 q('mic',319,84,21,SB);NV.aic(351,84,18);K.txt(d.t('.sh2 b'),18,142,15,700,TX);d.right(d.t('.sh2 span'),373,142,14,500,SB);
 var k=v&&v.kb&&focus?Math.max(0,Math.min(1,(u-v.tap-.05)/.35)):0;if(k)k=1-Math.pow(1-k,3);
 var y=156,full=156+rows.length*48,bottom=v?852:Math.max(852,full+14+(barOn?62:0)),kh=336-(window.KEYSUG?KEYSUG.cut():0),by=bottom-62-k*kh;
 K.clip(0,156,393,Math.max(0,(barOn?by:bottom-k*kh)-156),0,function(){rows.forEach(function(e){if(e.querySelector('.ic')){K.cir(34,y+24,15,'#f1f3f6');q('clock',34,y+24,17,SB)}K.txt(d.cut(d.g(e,'b'),245,16,500),60,y+30,16,500,TX);d.right(d.g(e,'s'),340,y+29,13,400,SB);q('x',362,y+24,13,SB);y+=48})});
 if(barOn)bar(by);
 if(k){var enter=Math.max(0,1-Math.abs(u-v.enter)/.12);if(enter)st.h.ret=enter;if(window.KEYSUG)KEYSUG.fit=1;IG.kb(k,st)}
 if(v){d.hit(v.tap,150,84);if(v.kb)d.hit(v.enter,345,752)}return bottom}})})();

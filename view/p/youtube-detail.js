/* 유튜브 영상 보기: 제목 → 조회수·시간 → 채널 줄(구독자·구독) → 단추 줄 → 댓글 칸 → 다음 영상. 댓글 모드는 youtube.js 의 댓글 창 */
(function(){var d=VW.d,K=d.K,Y=YT;VW.page({el:'#df',name:'youtube-watch',draw:function(){var p=Y.P(),x=0;Y.bgp();K.rr(0,800,393,20000,0,p.bg);K.rr(0,0,393,54,0,'#000');var pg=(parseFloat(d.q('#dPi').style.width)||0)/100;
 d.yt.th(d.u('#dV'),0,0,54,393,221,0);K.rr(0,272,393,3,0,'rgba(255,255,255,.35)');K.rr(0,272,393*pg,3,0,Y.RED);
 if(!d.q('#cList').hidden||/cmode/.test(d.q('#df').className)){var chips=d.all('.dchip span'),B=d.yt.sheet(275,d.t('.dti'),chips.map(function(e){return[e.textContent,/\bon\b/.test(e.className)]}),d.all('.dcl .mi'),'댓글 추가...');return B}
 var n=Y.para(d.t('#dN'),14,303,362,18,700,p.ink,2,24),z=303+n*24,s=d.t('#dS').split(' · '),lk=(s[0]||'').replace(/^좋아요 ?/,'').replace(/개$/,''),meta=d.cut(s.slice(1).join(' · '),280,13,400)+'  ',mw=K.tw(meta,13,400);K.txt(meta,14,z,13,400,p.sub);K.txt('...더보기',16+mw,z,13,700,p.ink);
 /* 채널 줄 */
 z+=34;var ch=d.t('#dH'),su=String(d.v('iSu')||'').replace(/^구독자\s*/,'').replace(/\s*명$/,''),sb=d.t('#dSb'),off=/중/.test(sb),w=off?100:Math.max(68,K.tw(sb,14,600)+34);
 d.yt.av(d.u('#dA0'),31,z,17,ch,0);var cn=d.cut(ch,200,15,700);K.txt(cn,58,z+5,15,700,p.ink);if(su)K.txt(d.cut('구독자 '+su+'명',Math.max(40,366-w-72-K.tw(cn,15,700)),12.5,400),66+K.tw(cn,15,700),z+5,12.5,400,p.sub);
 K.rr(379-w,z-18,w,36,18,off?p.chip:p.sel);if(off){Y.icon('bell',379-w+22,z,18,p.ink);d.mid(sb,379-w+56,z+5,13.5,600,p.ink);Y.icon('down',379-15,z,11,p.ink)}else d.mid(sb,379-w/2,z+5,14,600,p.selt);
 /* 단추 줄 */
 z+=48;var L=/^#0f/.test(d.q('#dLkU').getAttribute('fill')),D=/^#0f/.test(d.q('#dLkD').getAttribute('fill')),lw=K.tw(lk,13.5,600)+46;x=14;K.rr(x,z-18,lw+48,36,18,p.chip);Y.icon(L?'likef':'like',x+21,z,19,p.ink);K.txt(lk,x+34,z+5,13.5,600,p.ink);K.rr(x+lw+3,z-10,1,20,0,p.ln);Y.icon(D?'dislikef':'dislike',x+lw+25,z+1,19,p.ink);x+=lw+56;
 [['share','공유'],['remix','리믹스'],['dl','오프라인 저장'],['save','저장']].forEach(function(q){var W=K.tw(q[1],13.5,600)+50;Y.pill(x,z-18,W,36,q[1],{ic:q[0],z:13.5,is:18});x+=W+8});
 z+=30;var cx=d.q('#dCx').textContent.trim(),l=d.flow([[cx]],308,13),H=64+Math.max(1,l.length)*18;K.rr(12,z,369,H,12,p.chip);K.txt('댓글',24,z+26,14,700,p.ink);K.txt(d.t('#dCn'),30+K.tw('댓글',14,700),z+26,14,400,p.sub);K.cir(353,z+21,3,p.ink);K.cir(364,z+21,3,'#b5b5b5');d.yt.av(d.u('#dCa'),36,z+55,12,'댓글',2);d.put(l,56,z+60,13,18,p.ink);z+=H+16;
 d.all('#dL .dcd').forEach(function(e,i){var pb=e.querySelector('.dpb i');z=d.yt.card({u:d.src(e,'.dth'),i:i+1,d:d.g(e,'.dur'),av:d.src(e,'.dav'),ch:e.querySelector('.dmt').firstChild.textContent,n:d.g(e,'.dtt'),m:d.yt.meta(e.querySelector('.dmt')),pg:pb?parseFloat(pb.style.width)/100:0},z)});return Math.max(852,z)}})})();

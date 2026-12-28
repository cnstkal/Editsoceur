/* 스핀스핀 크리에이터 프로필 */
(function(){var d=VW.d,K=d.K,T=K.txt,rr=K.rr,cir=K.cir,V=VW.spx,W=V.W,RED=V.RED,BK=V.BK,GY=V.GY,LN=V.LN,BG=V.BG;
function answersY(){return V.li('st').length?706:530}
var h=0;
function body(off){var g=V.g,y=-off,nm=g('nm'),av=d.u?g('av'):'';
 var cover=(V.li('img')[0]||{}).cover,face=(V.li('img')[0]||{}).av;
 if(cover)d.img(cover,0,y,393,230);else rr(0,y,393,230,0,K.grad(0,y,393,y+230,['#f7909d','#e73a4e']));rr(0,y,393,120,0,K.grad(0,y,0,y+120,['rgba(0,0,0,.32)','rgba(0,0,0,0)']));
 V.sh(16,170+y,361,282,18);cir(196.5,172+y,49,W);V.av(face,nm,196.5,172+y,46);
 V.mid(V.cut(nm+'의 질문함!',320,18,800),196.5,252+y,18,800,BK);var c=g('cat'),s='에서 스핀중!',X=196.5-(K.tw(c,12.5,700)+K.tw(s,12.5,400))/2;T(c,X,274+y,12.5,700,RED);T(s,X+K.tw(c,12.5,700),274+y,12.5,400,GY);
 V.mid(V.cut(g('bio'),330,13),196.5,300+y,13,400,GY);V.mid('팔로워 '+g('fol')+' · 답변 '+g('ans')+' · 게시물 '+g('posts'),196.5,326+y,12,400,GY);
 V.btn(32,344+y,161,'질문하기',{ic:'ask'});V.btn(200,344+y,161,'선물하기',{ic:'gift',f:BG,c:BK,s:LN});
 var f=g('fw')==='1';V.btn(32,398+y,105,f?'팔로잉':'팔로우',{h:34,z:13,f:f?BG:V.DK,c:f?GY:W});V.btn(144,398+y,105,g('mem')==='1'?'구독 관리':'멤버십 가입',{h:34,z:13,f:BG,c:BK,s:LN});V.btn(256,398+y,105,'메시지',{h:34,z:13,f:BG,c:BK,s:LN});
 var x=78;['보드','답변','포스트','멤버십'].forEach(function(s,i){x+=V.chip(s,x,470+y,!i)+4});
 var st=V.li('st');if(st.length){T('답변된 스타 요청',16,530+y,15,700,BK);V.rt('모두 보기',377,530+y,13,400,V.BL);st.slice(0,2).forEach(function(q,i){var X=16+i*272,Y=546+y;V.sh(X,Y,260,136);V.anon(X+28,Y+26,24);T('익명',X+46,Y+31,13,700,BK);V.star(q.star||'0',X+246,Y+13);T(V.cut(q.q,228,13.5),X+16,Y+66,13.5,400,BK);rr(X+14,Y+82,232,38,9,null,LN,1);V.av(face,nm,X+34,Y+101,11);T(V.cut(q.a,180,13),X+52,Y+106,13,400,BK)})}
 var Y=answersY();T('새로 올라온 답변',16,Y+y+14,16,700,BK);Y+=30;V.li('qa').forEach(function(q){Y+=V.card(Y+y,q,nm,face)+12});h=Y}
function end(){body(1e5);return h}
V.page('main',{end:end,body:body,fixed:function(b,off){if(off>120){var a=Math.min(1,(off-120)/40);K.G({a:a},function(){rr(0,0,393,104,0,W);rr(0,104,393,1,0,LN);T(V.cut(V.g('nm'),250,17,700),52,85,17,700,BK)})}
  var c=off>140?BK:W;V.ic('back',26,78,24,c,0,2.2);if(off<=140){V.mid(V.g('nm'),196.5,76,15,700,W);V.mid(V.g('id'),196.5,93,12,400,'rgba(255,255,255,.85)');cir(365,78,16,'rgba(0,0,0,.45)');V.ic('share',365,77,17,W)}V.tabs(0,b)}})})();

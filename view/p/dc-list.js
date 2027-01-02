/* 디시인사이드 갤러리 목록: dcinside/m.js 의 gall·row */
(function(){var d=VW.d,K=d.K,T=K.txt,ico=MM.ico,C=d.DC,W=C.W,NB=C.NB,TX=C.TX,MU=C.MU,BL=C.BL,CT=C.CT,T0=C.T0,CR=C.CR,end=0,TOP=188;
function pt(k,x,y){var A=DCAR,q=A.T[k]||A.T.txt;if(k==='txt'){C.vec(A.BB,x,y,1,q[0]);C.vec(A.DT,x,y,1,W)}else{K.cir(x+7.5,y+7.5,7.5,q[0]);C.vec(q[1],x,y,1,W)}}
function n0(v){return /^\d+$/.test(v)?Number(v).toLocaleString():v}
function row(e,y,w){var g=function(k){return e.getAttribute('data-'+k)||''},nt=g('nt')==='1',h=nt?36:52;K.rr(355+w-393,y,38,h,0,CT);K.rr(0,y+h-1,w,1,0,BL);d.mid(g('c'),374+w-393,y+h/2+4,12,400,CR);
 if(nt){K.rr(12.5,y+8.5,34,18,9,null,'#e84f1a',1);d.mid('공지',29.5,y+21.5,11,700,'#e84f1a');T(d.cut(g('t'),w-97,14),52,y+22.5,14,400,T0);return y+h}
 pt(g('img')==='1'?'img':'txt',12,y+8);T(d.cut(g('t'),w-75,14),31,y+20.5,14,400,T0);var x=12;function q(t,last){if(!t)return;T(t,x,y+41,12,400,MU);x+=K.tw(t,12,400)+7;if(!last){K.line([[x,y+32],[x,y+41]],BL,1);x+=7}}
 q(g('h'));if(g('ip'))q(g('n')+'('+g('ip')+')');else{T(g('n'),x,y+41,12,400,MU);x+=K.tw(g('n'),12,400)+3;C.gk(x,y+41);x+=21;K.line([[x,y+32],[x,y+41]],BL,1);x+=7}q(g('d'));q('조회 '+n0(g('v')));q('추천 '+g('r'),1);return y+h}
function body(y,w){var x=w-393;['전체','개념글','공지'].forEach(function(n,i){var s=w/4;d.mid(n,s*i+s/2,y+25,15,700,i?T0:NB);if(i)K.line([[s*i,y+15],[s*i,y+24]],BL,1)});K.rr(0,y+38,w,1,0,BL);K.rr(0,y+36,w/4,2,0,NB);T('30개',322+x,y+24.5,14,400,TX);ico('caret-down',374+x,y+19.5,15,'#9e9fab');K.rr(0,y+39,w,36,0,CT);K.rr(0,y+74,w,1,0,BL);
 ['전체'].concat((d.q('.gh').getAttribute('data-hs')||'').split(/[,，]/).map(function(v){return v.trim()}).filter(Boolean)).reduce(function(X,n,i){if(X+K.tw(n,13,i?400:700)>292+x)return 1e4;T(n,X,y+61.5,13,i?400:700,i?TX:CR);return X+K.tw(n,13,400)+16},12);T('최신순',306+x,y+61.5,12.5,400,TX);ico('caret-down',350+x,y+57,12,MU);ico('arrow-clockwise',376+x,y+57,15,MU);y+=75;
 d.all('#dlist li').forEach(function(e){y=d.it(y,function(){return row(e,y,w)})});return y}
function H(){return C.wide()?405:(VW.d.VH||393*16/9)}
C.page({el:'#cap',name:'dcinside-list',scroll:true,dir:true,get vw(){return C.wide()?1920:1080},get vh(){return H()},
 video:function(){var dist=Math.max(0,end+12-(44+H())),q=d.scroll(dist);return d.dir()==='up'?{sec:q.sec,at:function(u){return{off:dist-q.at(u).off}}}:q},
 draw:function(w){var an=d.anim,B,gh=d.q('.gh');K.rr(0,0,w,20000,0,W);
  if(an){B=44+H();K.clip(0,TOP,w,Math.max(1,B-TOP),0,function(){K.G({dy:-an.off},function(){body(TOP,w)})})}else{end=body(TOP,w);B=end+12}
  C.top(w);C.gall(w,d.t('.gh .g'),!/nostar/.test(gh.className));return B}})})();

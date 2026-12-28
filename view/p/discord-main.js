/* 디스코드 서버 채팅 */
(function(){var d=VW.d,K=d.K,T=K.txt,V=VW.dcx,D=V.D,c=V.c,X=V.X,W=V.W,H=V.H;
var ST={on:'온라인',idle:'자리 비움',dnd:'방해 금지',off:'오프라인'};
V.page('main',function(){var g=V.g,srv=g('srv'),ch=g('ch'),mem=g('showmem')!=='0',r=mem?W-240:W,others=g('chs').split(/[,，]/).map(function(s){return s.trim()}).filter(Boolean),F=V.faces(),vcs=g('vc').split(/[,，]/).map(function(s){return s.trim()}).filter(Boolean);
 V.shell(srv,function(){V.rail(srv);var cl=[['ct','채팅 채널']].concat([['hash',ch]],others.map(function(n){return['hash',n]}),[['ct','음성 채널']],vcs.map(function(n){return['vol',n]}));
  D.chan({sn:d.cut(srv,170,16,600),ch:1,cl:cl});V.foot({me:g('me'),av:F[g('me')]});V.head({n:ch,tp:g('tp')});
  V.log(V.li('msg'),r,H-82);V.comp(r,'#'+ch+'에 메시지 보내기');
  if(mem){var x=W-240;K.rr(x,81,240,H-81,0,c('b1'));K.rr(x,81,1,H,0,c('ln'));var L=V.li('mem'),on=L.filter(function(m){return m.st!=='off'}),off=L.filter(function(m){return m.st==='off'}),y=92;
   [['온라인',on],['오프라인',off]].forEach(function(gr){if(!gr[1].length)return;T(gr[0]+' — '+gr[1].length,x+17,y+22,13.5,500,c('mu'));y+=32;gr[1].forEach(function(m){K.G({a:m.st==='off'?.45:1},function(){V.av(m.n,m.av||F[m.n],x+16,y+5,32,m.st,c('b1'));T(d.cut(m.n,160,15.5),x+58,y+(m.s?19:26),15.5,500,c('hd'));if(m.s)T(d.cut(m.s,160,12),x+58,y+34,12,400,c('mu'))});y+=43});y+=8})}})},true)})();

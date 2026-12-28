/* 디스코드 DM */
(function(){var d=VW.d,K=d.K,T=K.txt,V=VW.dcx,D=V.D,c=V.c,X=V.X,W=V.W,H=V.H;
V.page('dm',function(){var g=V.g,other=g('other'),me=g('me'),F=V.faces(),face={},st=g('st'),frs=V.li('fr');V.li('face').forEach(function(p){if(p.av)face[p.who]=p.av});if(face.other)F[other]=face.other;if(face.me)F[me]=face.me;
 V.shell(other,function(){V.rail(other,true);K.rr(80,41,224,32,8,c('b3'),c('ln'),1);d.mid('대화 찾기 또는 시작하기',192,61.5,13.5,500,c('hd'));K.rr(72,80,240,1,0,c('ln'));D.q('frd',102,110,22,c('mu'));T('친구',124,115.5,16,500,c('mu'));T('다이렉트 메시지',89,157,13.5,500,c('mu'));D.q('plus',291,152,18);
  [{n:other,st:st,s:g('os'),av:F[other]}].concat(frs).forEach(function(p,i){var y=170+i*44;if(y>H-120)return;if(!i)K.rr(80,y,224,42,8,c('se'));V.av(p.n,p.av||F[p.n],88,y+5,32,p.st,c(i?'b2':'b4'));T(d.cut(p.n,160,15.5),130,y+(p.s?20:27),15.5,500,i?c('mu'):c('hd'));if(p.s)T(d.cut(p.s,160,12),130,y+35,12,400,c('mu'))});
  V.foot({me:me,av:F[me]});V.head({dm:other,st:st,av:F[other]});
  V.log(V.li('msg').map(function(m){return Object.assign({},m,{n:m.who==='me'?me:other,av:F[m.who==='me'?me:other]||''})}),W,H-82);V.comp(W,'@'+other+'에 메시지 보내기',g('typing')==='1'?other:'')})},true)})();

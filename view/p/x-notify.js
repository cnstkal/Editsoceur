/* X 알림 */
(function(){var d=VW.d,A=XA,K=d.K;
VW.page({el:'#capture',name:'x-notify',draw:function(){A.bg();K.rr(0,800,393,20000,0,A.bgc());d.av(d.src(d.q('.top .av img')),31,80,16);d.mid('알림',196.5,86,18,700,A.ik());A.ib('set',365,80,22);var ts=d.all('.tabs span'),y=d.tabrow(ts.map(function(e){return e.textContent.trim()}),Math.max(0,ts.findIndex(function(e){return/on/.test(e.className)})),104);
 d.all('.items > *').forEach(function(e){if(/\bmn\b/.test(e.className)){var p=e.querySelector('.pb'),to=e.querySelector('.to');y=d.xpost({av:d.src(e,'.av img'),n:d.g(e,'.ph b'),lock:!!e.querySelector('.ph svg'),m:d.g(e,'.ph .m')+' '+d.g(e,'.ph .tm'),s:(to?to.textContent.trim()+'\n':'')+d.g(e,'.tt'),c:[].slice.call(e.querySelectorAll('.ac span'),0,4).map(function(s){return s.textContent.trim()})},y);return}
  var hrt=e.querySelector('.hrt').innerHTML,k=/M12 20|M12 21|heart|f91880|ff[0-9a-f]{4}/i.test(hrt)&&!/00ba7c|00b/i.test(hrt)?'ht':'rt';if(k==='rt')d.xrt(38,y+30,28,A.GN);else A.q(k,38,y+30,27,A.PK,{f:A.PK});
  var av=[].slice.call(e.querySelectorAll('.avs img')),th=d.src(e,'.th img'),mx=th?232:311;av.forEach(function(a,i){d.av(a.src,82+i*(av.length>6?28:36),y+30,16)});
  var L=[].map.call(e.querySelector('.tx').childNodes,function(n){return[n.textContent,n.nodeName==='B'?{w:700}:n.nodeType===3?{}:{c:A.sb()}]});var Y=d.para(L,68,y+70,mx,15.5,20.5,A.ik());if(d.g(e,'.pv'))Y=d.para(d.g(e,'.pv'),68,Y+4,mx,15,20,A.sb(),4);
  if(th)d.img(th,313,y+54,64,64,12);y=Math.max(Y-4,th?y+130:0);K.rr(0,y,393,.8,0,A.LN())});return y+20}})})();

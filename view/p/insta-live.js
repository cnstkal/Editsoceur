/* 인스타 라이브. 영상(9:16): 댓글이 하나씩 올라오기 · 시청자 수 늘고 줄기, 하나만 또는 둘 다 */
(function(){var d=VW.d,I=IG,K=d.K,W='#fff',VH=(VW.d.VH||393*16/9);
/* '1,020'·'1.2만' 같은 시청자 수 읽고 같은 모양으로 쓰기 */
function num(s){var m=String(s).replace(/,/g,'').match(/^\s*([\d.]+)\s*(만|천|K|M)?/i);if(!m)return NaN;return Math.round(+m[1]*({'만':1e4,'천':1e3,k:1e3,m:1e6}[(m[2]||'').toLowerCase()]||1))}
function fmt(n,s){var u=(String(s).match(/(만|천|K|M)\s*$/i)||[])[1];if(!u)return n.toLocaleString('en-US');return(n/({'만':1e4,'천':1e3,k:1e3,m:1e6}[u.toLowerCase()])).toFixed(1).replace(/\.0$/,'')+u}
function rows(){return d.c('iCm')?d.all('#lvCm .lv-r'):[]}
function video(){var cm=d.c('lvVidCm')&&rows().length,vw=d.c('lvVidVw');if(!cm&&!vw)return{err:d.c('lvVidCm')?'올릴 댓글이 없어요. 댓글을 추가하거나 시청자 수 변화를 켜 주세요.':'댓글 올라오기나 시청자 수 변화 중 하나는 켜 주세요.'};
  var gap={slow:1.8,mid:1.1,fast:.6}[d.spd()],n=rows().length,sec=cm?.6+n*gap+1.2:6;
  var from=num(d.t('#lvVw')),to=num(d.v('lvEnd'));if(vw&&isNaN(from))return{err:'시청자 수를 숫자로 적어 주세요.'};if(isNaN(to))to=Math.round(from*1.3)+20;
  return{sec:sec,at:function(u){var a={};if(cm){var i=Math.floor((u-.6)/gap)+1;a.n=Math.max(0,Math.min(n,i));a.k=a.n&&i<=n?Math.min(1,(u-.6-(a.n-1)*gap)/.28):1}
    if(vw){/* 0.4초마다 들쭉날쭉 바뀌다가 끝 숫자에 닿음 */var st=Math.max(1,Math.floor((sec-.8)/.4)),j=Math.max(0,Math.min(st,Math.floor(u/.4))),p=j/st;if(j&&j<st)p+=Math.sin(j*12.9898)*.35/st;a.v=fmt(Math.round(from+(to-from)*p),d.t('#lvVw'))}return a}}}
VW.page({el:'#live',name:'instagram-live',touch:'#live',scroll:'댓글 올라오는 속도',vw:1080,vh:VH,video:video,draw:function(){var an=d.anim,H=an?VH:808,B=44+H,cut=(808-H)/2,im=d.q('#lvBg'),e=d.q('#live'),k=393/(e.offsetWidth||390);
 K.rr(0,0,393,860,0,getComputedStyle(e).backgroundColor);
 if(d.shown('#lvBg')&&im.src){var p=d.pic(im.src);if(p){var a=im.getBoundingClientRect(),b=e.getBoundingClientRect();K.c().drawImage(p,(a.left-b.left)*k,44+(a.top-b.top)*k-(an?cut:0),a.width*k,a.height*k)}}
 if(d.shown('#lvBg')&&im.src){K.rr(0,44,393,110,0,K.grad(0,44,0,154,['rgba(0,0,0,.28)','rgba(0,0,0,0)']));K.rr(0,B-252,393,260,0,K.grad(0,B-252,0,B,['rgba(0,0,0,0)','rgba(0,0,0,.34)']))}
 d.av(d.u('#lvAv'),31,80,17);var n=d.cut(d.t('#lvNm'),130,15,600);K.txt(n,56,85,15,600,W);I.q('down',56+K.tw(n,15,600)+12,81,13,W,{w:3});
 I.ib('x',365,80,24,{c:W,w:2.2});var v=an&&an.v||d.t('#lvVw'),vw=K.tw(v,13,600)+38,x=345-vw;K.rr(x,66,vw,28,7,'rgba(20,20,22,.5)');I.q('eye',x+16,80,16,W,{w:2.1});K.txt(v,x+28,84.7,13,600,W);K.rr(x-54,66,48,28,7,'#ff0f51');d.mid('LIVE',x-30,84.7,13,700,W);
 /* 댓글: 아래에서 위로. 영상이면 지금까지 나온 것만, 새 댓글은 밀려 올라오며 나타남 */
 var l=rows();if(an&&an.n!=null)l=l.slice(0,an.n);var parts=l.map(function(r){var bb=r.querySelector('b'),u=bb.textContent,j=/\bj\b/.test(r.querySelector('.lv-t').className),sp=r.querySelector('span'),ln=j?0:d.lines(sp.textContent,300,14.5);return{r:r,u:u,j:j,sp:sp,h:j?36:ln*19+30}});
 var top=B-250;K.clip(0,top,393,B-76-top,0,function(){/* 위로 올라가는 댓글은 서서히 사라짐 */var fresh=an&&an.n!=null&&an.k<1,y=B-76+(fresh&&parts.length?(1-an.k)*parts[parts.length-1].h:0);
  for(var i=parts.length-1;i>=0&&y>top;i--){var q=parts[i];y-=q.h;(function(q,y){function row(){if(q.j){d.av(d.u(q.r.querySelector('.lv-ca')),29,y+14,13);K.txt(q.u,52,y+19,14,600,W);K.txt(q.r.querySelector('.lv-t').textContent.slice(q.u.length),52+K.tw(q.u,14,600),y+19,14,400,'rgba(255,255,255,.85)')}
     else{d.av(d.u(q.r.querySelector('.lv-ca')),29,y+18,15);K.txt(q.u,52,y+14,13.5,600,W);d.para(q.sp.textContent,52,y+33,300,14.5,19,W)}}
    var al=Math.max(0,Math.min(1,(y-top)/56))*(fresh&&i===parts.length-1?an.k:1);if(al>=1)row();else if(al>0)K.G({a:al},row)})(q,y)}});
 K.rr(14,B-67,200,46,23,null,'rgba(255,255,255,.55)',1.2);K.txt(d.cut(d.t('#lvPh'),165,15),32,B-39,15,400,W);I.ib('more',240,B-44,24,{c:W});K.cir(280,B-44,10.5,null,W,1.9);d.mid('?',280,B-39,14,700,W);I.ib('send',321,B-44,26,{c:W});I.ib('heart',363,B-44,28,{c:W});return 852}})})();

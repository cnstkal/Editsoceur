/* X 쪽지 */
(function(){var d=VW.d,A=XA,K=d.K;
function items(){var ch=d.all('.msgs > *').filter(function(e){return !/\brd\b/.test(e.className)}),pv='';var o=ch.map(function(e){var s=e.textContent.trim(),me=/\bme\b/.test(e.className),im=[].map.call(e.querySelectorAll('img'),function(i){return i.src}),k=/\btm\b/.test(e.className)?'t':me?'m':'y',g=k==='t'||pv==='t'?14:k===pv?4:12;pv=k;
  if(k==='t')return{h:18,g:g,len:4,draw:function(y){d.mid(s,196.5,y+13,12.5,400,A.sb())}};
  if(im.length){var p=d.pic(im[0]),w=210,h=p?Math.min(320,Math.max(120,w*p.naturalHeight/p.naturalWidth)):210;return{h:h,g:g,me:me,len:8,draw:function(y){d.img(im[0],me?379-w:14,y,w,h,20)}}}
  var z=d.bub(s,290,16,21,15,8.5);return{h:z.h,g:g,me:me,len:s.length,draw:function(y){var x=me?379-z.w:14;K.rr(x,y,z.w,z.h,Math.min(20,z.h/2),me?A.BL:A.fil());z.put(x,y,me?'#fff':A.ik())}}});
 var r=d.q('.msgs .rd');if(r&&r.textContent.trim())o.push({h:14,g:5,len:3,draw:function(y){d.right(r.textContent.trim(),379,y+11,12.5,400,A.sb())}});return o}
VW.page({el:'#capture',name:'x-dm',scroll:'영상 속도',video:function(){var q=d.steps(items().map(function(i){return i.len})),f={slow:1.6,mid:1,fast:.6}[d.spd()];return{sec:q.sec*f,at:function(u){return q.at(u/f)}}},draw:function(){var inp=!!d.q('.inp');
 return d.chat({top:112,bot:inp?72:24,items:items(),bg:function(B){K.rr(0,0,393,B,0,A.bgc())},head:function(){K.rr(0,0,393,112,0,A.bgc());A.ib('back',28,82,22);d.av(d.src(d.q('.dh .av img')),70,82,17);K.txt(d.cut(d.t('.dh b'),190,16.5,700),98,88,16.5,700,A.ik());if(d.q('.dh .ic')){A.ib('call',322,82,22);A.ib('vid',363,82,24)}K.rr(0,111,393,.8,0,A.LN())},
  foot:function(Y){if(!inp)return;K.rr(0,Y,393,90,0,A.bgc());K.cir(32,Y+30,19,A.fil());A.q('pls',32,Y+30,20,A.ik(),{w:2.1});K.rr(60,Y+9,319,42,21,A.fil());K.txt(d.cut(d.t('.inp .box'),240,16),78,Y+35.5,16,400,A.sb());A.q('mic',356,Y+30,20,A.ik())}})}})})();

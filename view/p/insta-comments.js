/* 인스타 댓글 */
(function(){var d=VW.d,I=IG,K=d.K;
/* 영상은 9:16 고정: 머리와 아래 입력칸은 그대로 두고 댓글만 스크롤 */
var VH=(VW.d.VH||393*16/9),BAR=110,end=0;
VW.page({el:'#cap',name:'instagram-comments',top:0,min:700,scroll:true,vw:1080,vh:VH,video:function(){return d.scroll(end-(VH-BAR))},draw:function(){I.bg();var ink=PH.ink(),sb=I.sb(),an=d.anim,y=72;
 function list(){
 d.all('#list .cm').forEach(function(c){y=d.it(y,function(){var g=function(s){var e=c.querySelector(s);return e?e.textContent.trim():''},hd=c.querySelector('.hd'),u=(hd.childNodes[0]||{}).textContent||'',a=c.querySelector('.av'),i=c.querySelector('.av'),x=64;u=u.trim()||(hd.querySelector('b')||{textContent:''}).textContent;
  d.av(d.u(a),34,y+22,18);if(/ring/.test(a.className))I.ring(34,y+22,21.5,1,'');K.txt(u,x,y+17,13.5,600,ink);var X=x+K.tw(u,13.5,600)+6;if(hd.querySelector('svg')){I.vb(X+6,y+12,13);X+=17}K.txt(g('small'),X,y+17,13,400,sb);
  var e=d.para(g('.tx'),x,y+37,273,14.5,20,ink);K.txt('답글 달기',x,e+1,12.5,600,sb);var lk=c.querySelector('.lk');I.heart(366,y+22,17,/on|liked/.test(lk.className+(lk.querySelector('svg')||{getAttribute:function(){}}).getAttribute('class'))?1:0,sb);d.mid(g('.lk'),366,y+43,12,400,sb);
  if(g('.more')){e+=24;K.rr(x,e-4,26,1,0,'#c4c4c8');K.txt(g('.more').replace(/^[—–\-\s]+/,''),x+36,e+1,12.5,600,sb)}return y=e+22})});}
 var B;if(an){B=VH-BAR;K.clip(0,61,393,B-61,0,function(){K.G({dy:-an.off},list)})}else{list();end=y+4;B=Math.max(y+4,632)}
 K.rr(176,9,41,4.5,2.3,'#c7c7cc');d.mid('댓글',196.5,42,16.5,700,ink);I.ib('send',361,36,24);K.rr(0,60,393,.7,0,I.LN());
 I.cin(B,{ph:d.t('#vPh')});d.av(d.u('#vMe'),34,B+68,18);return B+BAR}})})();

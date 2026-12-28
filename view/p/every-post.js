/* 에브리타임 글. 구분선은 댓글 묶음 사이에만(댓글과 그 답댓 사이에는 없음, 사용자 요청) */
(function(){var d=VW.d,E=EV,K=d.K,q=d.fq,INK='#292929',SB='#a6a6a6',GI='#bdbdbd';
function face(u,x,y,z){d.img(u,x,y,z,z,z*.22,{no:function(){E.face(x,y,z)}})}
d.epage({el:'#pf',name:'everytime-post',fh:78,
 head:function(w){q('ebk',28,80,22,INK);d.mid(d.t('#eBd'),w/2,78,16.5,700,INK);d.mid(d.t('#eSc'),w/2,97,12.5,400,SB);q('bell',w-73,80,22,INK);d.kebab(w-29,80,INK)},
 body:function(y,w){var tw=w-48;
  face(/has/.test(d.q('#pAv').className)?d.u('#pAv'):'',24,y+10,42);K.txt(d.t('#pNm'),76,y+28,16,700,INK);K.txt(d.t('#pTm'),76,y+47,13.5,400,SB);y=d.para([[d.t('#pTi'),{w:700}]],24,y+82,tw,19,26,INK);y=d.para(d.q('#pBd').textContent,24,y+3,tw,16,23,'#333')-8;
  d.all('#pPhs img').forEach(function(i){var p=d.pic(i.src),h=p?Math.min(560,tw*p.naturalHeight/p.naturalWidth):240;d.img(i.src,24,y+4,tw,h,12);y+=h+8});y+=8;K.rr(0,y,w,.8,0,'#ededed');
  [['eupg','공감 '+d.t('#pLk'),66/393],['ecmg','댓글 '+d.t('#pCn'),190/393],['esvg','스크랩',316/393]].forEach(function(e){var tt=K.tw(e[1],14),x=e[2]*w;q(e[0],x-tt/2-2,y+24,16,GI);K.txt(e[1],x-tt/2+12,y+29,14,400,SB)});y+=48;K.rr(0,y,w,.8,0,'#ededed');
  var first=true;d.all('#pL > *').forEach(function(c){y=d.it(y,function(){var re=/\brp\b/.test(c.className),x=re?52:24,n=re?2:3,bw=n*36.7,R=re?w-32:w-24,bx=R-bw,b=c.querySelector('.cr b'),t=d.g(c,'.cb'),ct=c.querySelector('.ct'),lk=ct.getAttribute('data-lk')||'',ln=d.lines(t,R-x,16),h=re?54+ln*22+22:58+ln*22+24;
   if(!re&&!first)K.rr(0,y,w,.8,0,'#ededed');first=false;
   if(re){q('erl',30,y+26,15,SB,1.5);K.rr(42,y+4,w-66,h-4,8,'#f8f8f8')}var Y=y+15;face('',x,Y,24);K.txt(b.textContent,x+33,Y+17.5,15.5,700,/\bw\b/.test(b.className)?'#0b9ea2':INK);K.rr(bx,Y,bw,24,4,re?'#f0f0f0':'#f9f9f9');for(var i=1;i<n;i++)K.rr(bx+i*36.7,Y+8,1,8,0,GI);(re?['eupg','k']:['ecmg','eupg','k']).forEach(function(e,i){var X=bx+18.4+i*36.7;e==='k'?d.kebab(X,Y+12,GI,.62):q(e,X,Y+12,13.5,GI)});d.para(t,x,Y+45.5,R-x,16,22,'#333');
   var tm=ct.textContent,ty=Y+48+ln*22;K.txt(tm,x,ty,13.5,400,SB);if(lk&&lk!=='0'){var X=x+K.tw(tm,13.5)+10;q('eup',X+6,ty-5,13,E.RED);K.txt(lk,X+16,ty,13,500,E.RED)}
   y+=h+(re?4:0);return y})});
  if(!first)K.rr(0,y+4,w,.8,0,'#ededed');return y+6},
 foot:function(B,w){K.rr(0,B-78,w,80,0,'#fff');K.rr(14,B-70,w-28,46,23,'#f5f5f5');K.rr(30,B-55,16,16,4,E.RED);d.path('M5 12.500l5 5L19.500 7',38,B-47,13,{c:'#fff',w:3.2});K.txt('익명',52,B-41.5,14.5,700,E.RED);K.txt('댓글을 입력하세요.',92,B-41.5,15.5,400,SB);q('eplg',w-41,B-47,21,E.RED)}})})();

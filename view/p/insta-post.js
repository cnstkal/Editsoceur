/* 인스타 게시물 */
(function(){var d=VW.d,I=IG,K=d.K;
/* 영상: 하트를 누르면 빨갛게 튀고 좋아요 수가 1 오름(Edit_video '반응' 움직임). 적은 좋아요 수가 누른 뒤의 수 */
function less(s){return/^[\d,]+$/.test(s)&&+s.replace(/,/g,'')>0?(+s.replace(/,/g,'')-1).toLocaleString('en-US'):s}
VW.page({el:'#post',name:'instagram-post',vw:1080,vh:393*16/9,video:function(){return{sec:3.2,at:function(u){return{t:u}}}},draw:function(){var an=d.anim,T=an?an.t:0;I.bg();var u=d.t('#vName'),y=112,sb=I.sb();
 I.top(d.t('.title strong')||'게시물',{z:17});K.quiet?0:0;d.mid(u,196.5,103,12.5,400,sb);
 d.av(d.u('#vAvatar'),30,y+28,16);K.txt(u,56,y+(d.shown('#vMusic')?25:33),14.5,600,I.bg&&PH.ink());var w=K.tw(u,14.5,600);if(d.shown('#vBadge'))I.vb(56+w+12,y+(d.shown('#vMusic')?20:28),14);
 if(d.shown('#vMusic')){I.q('mus',62,y+37.5,12,PH.ink(),{w:2.3});K.txt(d.cut(d.t('#vMusicTxt'),250,12),72,y+42,12,400,PH.ink())}I.ib('more',363,y+28,24);
 var Y=y+56,m=d.q('#media'),h=m&&m.offsetWidth?Math.min(700,Math.max(200,393*m.offsetHeight/m.offsetWidth)):491,sl=d.all('.slide'),dt=[].slice.call(d.q('#dots').children),pg=Math.max(0,dt.findIndex(function(e){return/\bon\b/.test(e.className)}));
 /* 9:16 영상에서 좋아요 줄까지 보이게 사진 높이만 살짝 줄임 */
 if(an)h=Math.min(h,393*16/9+44-30-(Y+28+36+(dt.length>1?8:0)));
 d.img(sl[pg]?d.u('#slides .slide:nth-child('+(pg+1)+')'):'',0,Y,393,h,0,{no:function(){K.rr(0,Y,393,h,0,K.grad(0,Y,393,Y+h,['#cdb196','#7e5a40']))}});
 if(d.shown('#counter')){var s=d.t('#counter'),cw=K.tw(s,12.5,500)+20;K.rr(381-cw,Y+14,cw,26,13,'rgba(20,20,22,.7)');d.mid(s,381-cw/2,Y+31.5,12.5,500,'#fff')}
 var A=Y+h+28;if(d.shown('#dots')&&dt.length>1)dt.forEach(function(_,i){K.cir(196.5+(i-(dt.length-1)/2)*11,Y+h+9,i===pg?3.3:2.6,i===pg?'#4a5df9':'#d0d0d4')});if(dt.length>1)A+=8;
 var X=26,hx=26;[['heart','#vLike'],['cmt','#vCmt'],['rep','#vRep'],['send','#vShr']].forEach(function(e,i){var n=d.t(e[1]);if(i)I.ib(e[0],X,A,26);else{var v=an?K.S(T,1.1,.32,.5):d.c('iLikeOn')&&/\b(on|liked)\b/.test(d.q('#like').className)?1:0,pr=an?K.press(T,.97):0;K.G({s:1-.12*pr,x:X,y:A},function(){I.heart(X,A,26,v)});if(an&&v<.4)n=less(n)}K.txt(n,X+18,A+5,13.5,600,PH.ink());X+=K.tw(n,13.5,600)+(n?46:34)});I.ib('save',366,A,25);
 var B=A+36,ink=PH.ink();
 if(d.shown('#vLikedRow')){var x=20,mn=d.all('#vMinis .mini');mn.forEach(function(_,i){K.cir(29+i*13,B-5,11,I.bgc());d.av(d.u('#vMinis .mini:nth-child('+(i+1)+')'),29+i*13,B-5,9.5)});if(mn.length)x=29+(mn.length-1)*13+17;var L=[].slice.call(d.q('#vLiked').childNodes).map(function(n){return[n.textContent,{w:n.nodeType===3?400:600}]});d.para(L,x,B,373-x,14,20,ink,1);B+=24}
 var cap=[[u+' ',{w:600}]].concat(d.tags(d.v('iCap'),'#00376b'));B=d.para(cap,20,B,353,14.5,20,ink);
 if(d.t('#vDate')){K.txt(d.t('#vDate'),20,B+2,12.5,400,sb);B+=22}
 d.all('#vCmts .cm').forEach(function(c){var t=c.querySelector('.cm-t'),b=t.querySelector('b'),n=b?b.textContent:'';B=d.para([[n+' ',{w:600}],[t.textContent.slice(n.length).trim()]],20,B+4,325,14,20,ink);I.q('heart',366,B-26,14,sb)});
 /* 누르는 손가락 */
 if(an){var f=K.S(T,.8,.2,1)-K.S(T,1.3,.3,1);if(f>.01)K.G({a:Math.min(1,f)*.55},function(){K.cir(hx,A,17*(1.3-.3*Math.min(1,f)),'rgba(140,140,150,.75)','rgba(255,255,255,.9)',1.5)})}
 return B+14}})})();

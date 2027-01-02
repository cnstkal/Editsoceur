/* 인스타 게시물 */
(function(){var d=VW.d,I=IG,K=d.K;
/* 영상: 하트를 누르면 빨갛게 튀고 좋아요 수가 1 오름(Edit_video '반응' 움직임). 적은 좋아요 수가 누른 뒤의 수 */
/* 사진 두 번 누르기: 실제 화면 녹화를 잰 것(초, 중심 x, 세로 자리(누른 곳에서), 크기 pt, 기울기 도, 진하기). 마지막은 좋아요 단추로 날아감 */
var BIG=[[0,0,0,0,0,0],[.033,2,0,30,18,.5],[.067,2,-17,50,12,.8],[.1,0,-30,70,0,1],[.133,-1,-45,83,-12,1],[.167,-1,-57,90,-15,1],[.2,-3,-63,92,-14,1],[.233,-1,-63,87,-10,1],[.267,0,-62,80,-5,1],[.3,0,-60,67,0,1],[.333,-8,-58,53,4,1]];
function big(u,x,y,tx,ty){if(u<=0||u>=.56)return;var p;if(u<.333){for(var i=1;BIG[i][0]<u;i++);var a=BIG[i-1],b=BIG[i],k=(u-a[0])/(b[0]-a[0]),v=a.map(function(n,j){return n+(b[j]-n)*k});p={x:x+v[1],y:y+v[2],s:v[3],r:v[4],a:v[5]}}
  else{var k=(u-.333)/.223,e=k*k*(2-k),sx=x-8,sy=y-58;p={x:sx+(tx-sx)*e,y:sy+(ty-sy)*e,s:53+(24-53)*Math.min(1,k*1.5),r:4-14*Math.sin(k*3.14),a:1}}
  var g=d.K.c(),s=p.s/17;g.save();g.globalAlpha*=p.a;g.translate(p.x,p.y);g.rotate(p.r*Math.PI/180);g.scale(s,s);g.translate(-12,-13.3);
  var gr=g.createLinearGradient(3,20,21,6);gr.addColorStop(0,'#ff0844');gr.addColorStop(1,'#ff0099');g.fillStyle=gr;g.shadowColor='rgba(0,0,0,.18)';g.shadowBlur=10;
  g.fill(new Path2D('M12 21s-8.5-5.2-8.5-11A4.8 4.8 0 0 1 12 7.2 4.8 4.8 0 0 1 20.5 10c0 5.8-8.5 11-8.5 11z'));g.restore()}
function less(s){return/^[\d,]+$/.test(s)&&+s.replace(/,/g,'')>0?(+s.replace(/,/g,'')-1).toLocaleString('en-US'):s}
VW.page({el:'#post',name:'instagram-post',vw:1080,vh:(VW.d.VH||393*16/9),video:function(){return{sec:3.2,at:function(u){return{t:u}}}},draw:function(){var an=d.anim,T=an?an.t:0,dbl=an&&d.v('likeHow')!=='btn',START=.9;I.bg();var u=d.t('#vName'),y=112,sb=I.sb();
 I.top(d.t('.title strong')||'게시물',{z:17});K.quiet?0:0;d.mid(u,196.5,103,12.5,400,sb);
 d.av(d.u('#vAvatar'),30,y+28,16);K.txt(u,56,y+(d.shown('#vMusic')?25:33),14.5,600,I.bg&&PH.ink());var w=K.tw(u,14.5,600);if(d.shown('#vBadge'))I.vb(56+w+12,y+(d.shown('#vMusic')?20:28),14);
 if(d.shown('#vMusic')){I.q('mus',62,y+37.5,12,PH.ink(),{w:2.3});K.txt(d.cut(d.t('#vMusicTxt'),250,12),72,y+42,12,400,PH.ink())}I.ib('more',363,y+28,24);
 var Y=y+56,m=d.q('#media'),h=m&&m.offsetWidth?Math.min(700,Math.max(200,393*m.offsetHeight/m.offsetWidth)):491,sl=d.all('.slide'),dt=[].slice.call(d.q('#dots').children),pg=Math.max(0,dt.findIndex(function(e){return/\bon\b/.test(e.className)}));
 /* 9:16 영상에서 좋아요 줄까지 보이게 사진 높이만 살짝 줄임 */
 if(an)h=Math.min(h,(VW.d.VH||393*16/9)+44-30-(Y+28+36+(dt.length>1?8:0)));
 d.img(sl[pg]?d.u('#slides .slide:nth-child('+(pg+1)+')'):'',0,Y,393,h,0,{no:function(){K.rr(0,Y,393,h,0,K.grad(0,Y,393,Y+h,['#cdb196','#7e5a40']))}});
 if(d.shown('#counter')){var s=d.t('#counter'),cw=K.tw(s,12.5,500)+20;K.rr(381-cw,Y+14,cw,26,13,'rgba(20,20,22,.7)');d.mid(s,381-cw/2,Y+31.5,12.5,500,'#fff')}
 var A=Y+h+28;if(d.shown('#dots')&&dt.length>1)dt.forEach(function(_,i){K.cir(196.5+(i-(dt.length-1)/2)*11,Y+h+9,i===pg?3.3:2.6,i===pg?'#4a5df9':'#d0d0d4')});if(dt.length>1)A+=8;
 var X=26,hx=26;[['heart','#vLike'],['cmt','#vCmt'],['rep','#vRep'],['send','#vShr']].forEach(function(e,i){var n=d.t(e[1]);if(i)I.ib(e[0],X,A,26);else{var v=an?(dbl?K.S(T,START+.54,.3,.5):K.S(T,1.1,.32,.5)):d.c('iLikeOn')&&/\b(on|liked)\b/.test(d.q('#like').className)?1:0,pr=an?K.press(T,dbl?START+.5:.97):0;K.G({s:1-.12*pr,x:X,y:A},function(){I.heart(X,A,26,v)});if(an&&v<.4)n=less(n)}K.txt(n,X+18,A+5,13.5,600,PH.ink());X+=K.tw(n,13.5,600)+(n?46:34)});I.ib('save',366,A,25);
 var B=A+36,ink=PH.ink();
 if(d.shown('#vLikedRow')){var x=20,mn=d.all('#vMinis .mini');mn.forEach(function(_,i){K.cir(29+i*13,B-5,11,I.bgc());d.av(d.u('#vMinis .mini:nth-child('+(i+1)+')'),29+i*13,B-5,9.5)});if(mn.length)x=29+(mn.length-1)*13+17;var L=[].slice.call(d.q('#vLiked').childNodes).map(function(n){return[n.textContent,{w:n.nodeType===3?400:600}]});d.para(L,x,B,373-x,14,20,ink,1);B+=24}
 var cap=[[u+' ',{w:600}]].concat(d.tags(d.v('iCap'),'#00376b'));B=d.para(cap,20,B,353,14.5,20,ink);
 if(d.t('#vDate')){K.txt(d.t('#vDate'),20,B+2,12.5,400,sb);B+=22}
 d.all('#vCmts .cm').forEach(function(c){var t=c.querySelector('.cm-t'),b=t.querySelector('b'),n=b?b.textContent:'';B=d.para([[n+' ',{w:600}],[t.textContent.slice(n.length).trim()]],20,B+4,325,14,20,ink);I.q('heart',366,B-26,14,sb)});
 /* 누르는 손가락 */
 if(dbl)big(T-START,196.5,Y+h*.6,hx,A);
 if(an&&!dbl){var f=K.S(T,.8,.2,1)-K.S(T,1.3,.3,1);if(f>.01)K.touch(hx,A,Math.min(1,f))}
 if(dbl)[START-.2,START].forEach(function(b){var f=K.IO(T,b-.08,b+.1,.06);if(f>0)K.touch(196.5,Y+h*.6,f)});
 return B+14}})})();

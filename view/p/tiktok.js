/* 틱톡 공용 */
(function(){var d=VW.d,T=TO,K=d.K,W='#fff';
d.tnav=function(on,bd,o){o=o||{};if(!o.clear)K.rr(0,774,393,90,0,'#000');[['homeo','홈'],['clock','샵'],null,['mail','메시지'],['user','프로필']].forEach(function(e,i){var x=43+i*76.75;if(!e){K.rr(x-26.5,784,45,30,9,T.CY);K.rr(x-18.5,784,45,30,9,T.PK);K.rr(x-22.5,784,45,30,9,W);T.q('plus',x,799,21,'#000',{w:3});return}var c=i===on?W:'#a6a6ab';if(i===1)d.bag(x,794,c);else T.q(i?e[0]:'home',x,794,26,c,i===on?{f:c}:{});d.mid(e[1],x,820,11,i===on?700:500,c);if(i===3&&bd){var w=Math.max(18,K.tw(bd,11,700)+11);K.rr(x+4,777,w,18,9,T.PK);d.mid(bd,x+4+w/2,790,11,700,W)}})};
d.bag=function(x,y,c){d.path('M4.5 8h15l1 12.500h-17zM8.500 10.500V7a3.500 3.500 0 0 1 7 0v3.500',x,y,25,{c:c,w:1.9})};
d.thead=function(l,at){K.shade(7,1,'rgba(0,0,0,.4)',function(){thead(l,at)})};function thead(l,at){T.live(30,78);var z=16.5,ws=l.map(function(s){return K.tw(s,z,700)}),t=ws.reduce(function(a,b){return a+b},0)+18*(l.length-1),x=196.5-t/2;l.forEach(function(s,i){K.txt(s,x,84,z,i===at?700:600,i===at?W:'rgba(255,255,255,.65)');if(i===at)K.rr(x+ws[i]/2-13,92,26,3,1.5,W);x+=ws[i]+18});T.q('find',363,78,27,W)}
d.sky=function(u,x,y,w,h){d.img(u,x,y,w,h,0,{no:function(){YA.draw(0,x,y,w,h,0)}})};
/* 올린 사진·영상 {k:'img',src} | {k:'vid',blob} → 그릴 수 있는 것 */
var map=new Map(),idle=0;
var V=window.TTV={
 media:function(m){if(!m)return null;if(m.k==='img')return d.pic(m.src);var v=map.get(m.blob);
  if(!v){v=document.createElement('video');v.muted=true;v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';v.src=URL.createObjectURL(m.blob);['loadeddata','seeked','durationchange'].forEach(function(n){v.addEventListener(n,function(){VW.redraw()})});
   /* 길이를 모르는 파일(녹화한 webm)은 끝으로 보내 알아냄 */
   v.addEventListener('loadedmetadata',function(){if(!isFinite(v.duration)){v.currentTime=1e7;v.addEventListener('durationchange',function f(){if(isFinite(v.duration)){v.removeEventListener('durationchange',f);v.currentTime=0}})}});map.set(m.blob,v)}return v},
 isv:function(m){return m&&m.k==='vid'},
 cover:function(el,x,y,w,h){if(!el)return false;var ew=el.videoWidth||el.naturalWidth,eh=el.videoHeight||el.naturalHeight;if(!ew||!eh)return false;var k=Math.max(w/ew,h/eh),a=ew*k,b=eh*k;K.clip(x,y,w,h,0,function(){K.c().drawImage(el,x+(w-a)/2,y+(h-b)/2,a,b)});return true},
 circle:function(el,x,y,r){if(!el||!el.naturalWidth)return false;K.clip(x-r,y-r,2*r,2*r,r,function(){V.cover(el,x-r,y-r,2*r,2*r)});return true},
 seek:function(v,x){if(Math.abs(v.currentTime-x)<.001&&v.readyState>=2)return Promise.resolve();return new Promise(function(ok){var done=function(){v.removeEventListener('seeked',done);clearTimeout(to);ok()},to=setTimeout(done,1500);v.addEventListener('seeked',done);v.currentTime=x})},
 ready:function(v){if(v.readyState>=2&&isFinite(v.duration))return Promise.resolve();return new Promise(function(ok){var n=0,i=setInterval(function(){if(v.readyState>=2&&isFinite(v.duration)||++n>100){clearInterval(i);ok()}},50)})},
 /* 미리보기: 그냥 틀어 두고 어긋나면 맞춤. 부르지 않게 되면 저절로 멈춤 */
 play:function(l){var on=[];l.forEach(function(e,i){var v=e[0],x=e[1];if(on.indexOf(v)>=0)return;on.push(v);if(!v.seeking&&Math.abs(v.currentTime-x)>.4)v.currentTime=x;if(i===0&&v.paused)v.play().catch(function(){})});
  map.forEach(function(v){if(on.indexOf(v)<0)v.pause()});clearTimeout(idle);idle=setTimeout(function(){V.stop();VW.redraw()},400)},
 stop:function(){map.forEach(function(v){v.pause()})}
};
/* 댓글 창(피드와 댓글 화면이 같이 씀).
   o={y 윗선, iy 입력칸 윗선, bottom 창 끝, head 제목, list:[{n,t,l,time,pic,img,rpl}], me, ph, t 연 뒤 초(null 이면 다 떠 있음), run 내려 읽는 정도 0~1} */
var TIMES=['3시간 전','5시간 전','9시간 전','20시간 전','1일 전'];
function clamp(k){return Math.max(0,Math.min(1,k))}
function rows(l){return l.map(function(c){var n=d.lines(c.t,268,14.5),im=c.img?d.pic(c.img):null,ih=c.img?(im&&im.naturalWidth?Math.min(200,150*im.naturalHeight/im.naturalWidth):130):0;return{c:c,n:n,ih:ih,h:44+n*20+(ih?ih+8:0)+(c.rpl?26:0)}})}
function face(src,i,x,y,r){if(!src||!V.circle(d.pic(src),x,y,r))IG.face((i*3+4)%8,x,y,r)}
d.cmHeight=function(l){return rows(l).reduce(function(a,r){return a+r.h},66+8+84)};
d.cmsheet=function(o){var y=o.y,iy=o.iy,end=o.bottom,R=rows(o.list),ah=iy-(y+58),total=R.reduce(function(a,r){return a+r.h},8),Y=y+66-Math.max(0,total-ah)*(o.run||0);
 K.rr(0,y,393,end-y,18,T.SH);K.rr(178.5,y+6,36,4,2,'#4b4b50');d.mid(o.head,196.5,y+40,15.5,700,W);T.ib('sort',28,y+36,20,{});T.ib('x',365,y+36,20,{});
 K.clip(0,y+58,393,Math.max(1,ah),0,function(){R.forEach(function(r,i){var a=o.t==null?1:clamp((o.t-.2-i*.07)/.28);if(a>0)K.G({a:a,dy:(1-a)*14},function(){var c=r.c,yy=Y;
   face(c.pic,i,27,yy+15,13);K.txt(d.cut(c.n,230,13,600),51,yy+14,13,600,T.SB);d.para(c.t,51,yy+34,268,14.5,20,W);var b=yy+34+r.n*20;
   if(r.ih){d.img(c.img,51,b-12,150,r.ih,8);b+=r.ih+8}
   var when=c.time||TIMES[i%5];K.txt(when,51,b-2,12.5,400,T.SB);K.txt('답글',51+K.tw(when,12.5,400)+14,b-2,12.5,600,T.SB);
   T.q('hearto',362,yy+18,18,T.SB);d.mid(c.l,362,yy+41,12,500,T.SB);
   if(c.rpl){K.rr(51,b+15,24,1,0,'#4b4b50');K.txt(c.rpl,83,b+20,13,600,T.SB);T.q('down',93+K.tw(c.rpl,13,600),b+16,12,T.SB,{w:2.6})}});Y+=r.h})});
 K.rr(0,iy,393,end-iy,0,T.SH);K.rr(0,iy,393,1,0,T.LN);['😁','🥰','😂','😳','😏','😅','🥺'].forEach(function(e,i){KY.emj(e,34+i*54,iy+22,25)});
 face(o.me,1,29,iy+61,17);K.rr(55,iy+41,326,40,20,T.F2);K.txt(d.cut(o.ph||'댓글 추가…',230,16,400),70,iy+66.5,16,400,T.SB);T.ib('at',357,iy+61,22,{})};
})();

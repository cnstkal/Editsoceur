/* 미리보기 틀. VW.page({el 원래 미리보기, name 저장 이름, draw(d)→맨 아래 y, …}). 원래 미리보기는 화면 밖에 그대로 살아 있고(값을 읽는 곳),
   바뀔 때마다 캔버스를 다시 그린다. d 는 값 읽기·사진·글 흘리기 도구. 좌표는 폭 393, 위 44(상단바 자리)는 잘라 냄. */
(function(){
var K=window.K,O=K.O;O.opt=O.opt||{};O.edit=O.edit||{};O.nobar=true;O.lang='ko';O.touch=false;
var cv=document.createElement('canvas'),cx=cv.getContext('2d'),P=null,host=null,wait=0,pics={},H=808,q=function(s,r){return typeof s==='string'?(r||document).querySelector(s):s};
function pic(u){if(!u)return null;var o=pics[u];if(!o){o=pics[u]=new Image();if(!/^(data|blob):/.test(u))o.crossOrigin='anonymous';o.onload=function(){redraw()};o.src=u}return o.complete&&o.naturalWidth?o:null}
/* 글 흘리기. l=[[글,{w 굵기,c 색}]…] → 줄 목록 [[조각…]…]. 빈칸에서 끊고, 긴 낱말은 글자에서 끊음 */
function flow(l,mx,z){var out=[[]],x=0;function push(t,o){var a=out[out.length-1],e=a[a.length-1];if(e&&e.o===o)e.t+=t;else a.push({t:t,o:o})}
  l.forEach(function(p){var o=p[1]||{};String(p[0]==null?'':p[0]).split('\n').forEach(function(s,i){if(i){out.push([]);x=0}
    (s.match(/\s+|[^\s]+/g)||[]).forEach(function(w){var W=K.tw(w,z,o.w||400);if(/^\s/.test(w)){if(x===0&&out[out.length-1].length===0&&out.length>1)return;push(w,o);x+=W;return}
      if(x+W<=mx){push(w,o);x+=W;return}
      if(x>0&&W<=mx){out.push([]);x=W;push(w,o);return}
      Array.from(w).forEach(function(c){var C=K.tw(c,z,o.w||400);if(x+C>mx&&x>0){out.push([]);x=0}push(c,o);x+=C})})})});return out}
function put(lines,x,y,z,lh,c){lines.forEach(function(a,j){var X=x;a.forEach(function(e){var t=e.t;K.txt(t,X,y+j*lh,z,e.o.w||400,e.o.c||c);X+=K.tw(t,z,e.o.w||400)})});return y+lines.length*lh}
var d={K:K,pic:pic,flow:flow,put:put,
 /* 글 여러 줄 한 번에 → 다음 줄 y */
 para:function(l,x,y,mx,z,lh,c,max){if(typeof l==='string')l=[[l]];var f=flow(l,mx,z);if(max&&f.length>max){f=f.slice(0,max);var a=f[max-1],e=a[a.length-1];if(e)e.t=e.t.replace(/\s+$/,'').slice(0,-1)+'…'}return put(f,x,y,z,lh,c)},
 lines:function(l,mx,z,w){return flow(typeof l==='string'?[[l,{w:w||400}]]:l,mx,z).length},
 /* #태그·@이름 색 */
 tags:function(s,c,o){return String(s||'').split(/([#@][^\s#@]+)/).filter(Boolean).map(function(t){return[t,/^[#@]./.test(t)?{c:c}:o||{}]})},
 q:function(s){return q(s,host)||q(s)},all:function(s){return[].slice.call(host.querySelectorAll(s))},
 t:function(s){var e=d.q(s);return e?String(e.textContent).trim():''},
 v:function(i){var e=document.getElementById(i);return e?e.value:''},c:function(i){var e=document.getElementById(i);return !!(e&&e.checked)},
 /* 캔버스로 그리던 옛 화면은 사진을 파일 칸에서 읽음 */
 file:function(i){var e=document.getElementById(i),f=e&&e.files&&e.files[0];if(!f)return'';if(!f.vwU)f.vwU=URL.createObjectURL(f);return f.vwU},
 g:function(e,s){var a=e&&e.querySelector(s);return a?a.textContent.trim():''},src:function(e,s){if(typeof e==='string')e=d.q(e);var a=e&&(s?e.querySelector(s):e);if(!a)return'';if(a.tagName==='IMG')return a.getAttribute('src')?a.src:'';return d.u(a)},
 shown:function(s){var e=d.q(s);if(!e)return false;for(;e&&e!==host.parentNode;e=e.parentNode)if(e.hidden||(e.style&&e.style.display==='none'))return false;return true},
 /* 사진 주소: 배경이나 img */
 u:function(s){var e=d.q(s);if(!e)return'';if(e.tagName==='IMG')return e.getAttribute('src')?e.src:'';var b=e.style.backgroundImage||'';if(!/url\(/.test(b))b=getComputedStyle(e).backgroundImage||'';var m=/url\(["']?(.*?)["']?\)/.exec(b);if(m)return m[1];e=e.querySelector&&e.querySelector('img[src]');return e?e.src:''},
 ph:function(){return O.dark?'#2a2d31':'#e3e5e9'},
 img:function(u,x,y,w,h,r,o){o=o||{};var im=pic(u);K.clip(x,y,w,h,r||0,function(){if(im){if(o.z||o.x||o.y){var s=Math.max(w/im.naturalWidth,h/im.naturalHeight)*(o.z||1),W=im.naturalWidth*s,H=im.naturalHeight*s;K.c().drawImage(im,x+(w-W)*(o.x==null?.5:o.x),y+(h-H)*(o.y==null?.5:o.y),W,H)}else K.cover(im,x,y,w,h)}else if(o.no)o.no();else K.rr(x,y,w,h,0,o.bg||d.ph())})},
 /* 동그란 사진. 없으면 회색 사람 */
 av:function(u,x,y,r,o){d.img(u,x-r,y-r,2*r,2*r,o&&o.r!=null?o.r:r,{no:function(){if(o&&o.no)return o.no();K.rr(x-r,y-r,2*r,2*r,0,O.dark?'#3a3e44':'#dbdfe4');var w=O.dark?'#8d939b':'#fff';K.cir(x,y-r*.16,r*.34,w);var g=K.c();g.fillStyle=w;g.beginPath();g.ellipse(x,y+r*.84,r*.64,r*.52,0,0,7);g.fill()}})},
 right:function(s,x,y,z,w,c){K.txt(s,x-K.tw(s,z,w||400),y,z,w||400,c)},
 mid:function(s,x,y,z,w,c){K.txt(s,x-K.tw(s,z,w||400)/2,y,z,w||400,c)},
 cut:function(s,mx,z,w){s=String(s);if(K.tw(s,z,w||400)<=mx)return s;var a=Array.from(s);while(a.length&&K.tw(a.join('')+'…',z,w||400)>mx)a.pop();return a.join('')+'…'},
 path:function(p,x,y,s,o){var g=K.c(),v=o.vb||24;g.save();g.translate(x-s/2,y-s/2);g.scale(s/v,s/v);g.lineCap=g.lineJoin='round';var a=new Path2D(p);if(o.f){g.fillStyle=o.f;g.fill(a,o.eo?'evenodd':'nonzero')}if(o.c){g.strokeStyle=o.c;g.lineWidth=o.w||2;g.stroke(a)}g.restore()},
 /* 기본 그림(view/img). 사진을 안 넣은 자리에 */art:function(n){return window.VIEW_ROOT+'img/'+n+(/\./.test(n)?'':'.jpg')},
 redraw:redraw,anim:null};
/* 프롬·버블·위버스·에브리타임 아이콘. 없는 이름은 인스타 것 */
d.fq=function(n,x,y,s,c,o){if(typeof o==='number')o={w:o};o=o||{};if(n!=='heart'&&n!=='more'&&!o.f&&window.FA&&FA.I[n])FO.q(n,x,y,s,c,o.w);else IG.q(n,x,y,s,c,o)};d.fib=function(n,x,y,s,o){d.fq(n,x,y,s,o&&o.c,o)};
/* 대화방(인스타 DM·X·틴더…): items=[{h 높이, g 위 간격, len 글자 수, draw(y)}]. 대화는 입력칸 바로 위에서 시작하고, 길면 그림이 아래로 길어짐.
   o: top 머리 아래 자리, bot 입력칸 높이, head(), foot(Y 입력칸 위쪽), bg(B) → 맨 아래 y. 영상이면 d.anim={n,k} 만큼만 보임 */
/* 새 말이 나올 때 대화 전체가 부드럽게 밀려 올라감(프롬 16:9 와 같은 모션, 사용자 요청). adv[i]=줄 i 가 차지하는 높이 */
d.ease=function(x){x=Math.max(0,Math.min(1,x));return 1-Math.pow(1-x,3)};
d.fade=function(A,i){return d.ease((A.u-A.at[i])/.5)};
d.push=function(A,adv){var cum=0,T=0,i;for(i=0;i<A.n;i++){cum+=adv[i];T+=(cum-T)*d.fade(A,i)}return T};
d.chat=function(o){var l=o.items,A=d.anim,n=A&&A.n!=null?A.n:l.length,adv=l.map(function(it,i){return it.h+(i?it.g||0:0)}),T=A?d.push(A,adv):adv.reduce(function(a,b){return a+b},0),i;
  var gap=o.pad==null?10:o.pad,B=A?852:Math.max(852,o.top+gap*2+T+o.bot),Y=B-o.bot,y=Y-gap-T;o.bg&&o.bg(B);K.clip(0,o.top,o.w||393,Y-o.top,0,function(){for(i=0;i<n;i++){if(i)y+=l[i].g||0;var a=A?d.fade(A,i):1;if(a>0&&y<Y+400&&y+l[i].h>-50)K.G({a:a},function(){l[i].draw(y)});y+=l[i].h}});o.head(B);o.foot(Y,B);return B};
/* 말풍선 크기 재기 → {l,w,h,put(x,y,색)} */
d.bub=function(s,mx,z,lh,px,py,w){var l=flow([[s,{w:w||400}]],mx-2*px,z),W=0;l.forEach(function(a){W=Math.max(W,a.reduce(function(q,e){return q+K.tw(e.t.replace(/\s+$/,''),z,w||400)},0))});var h=l.length*lh+2*py;return{l:l,w:W+2*px,h:h,n:l.length,put:function(x,y,c){put(l,x+px,y+py+lh/2+z*.355,z,lh,c)}}};
/* 9:16·16:9 가 같은 디자인인 대화방(프롬·버블). 올라오는 모습은 kakao/anim.js(16:9 애니메이션)처럼 대화 전체가 부드럽게 밀려 올라감.
   o={el,name, items(w)→[{date,typ,sec,h,g,len,draw(y,지난 초)}], bg(w,B), head(w,B), foot(Y,w), top(), bot(), pad} */
d.talk=function(o){var RISE=.5;
  function wide(){return d.v('iR')==='16:9'}function W(){return wide()?720:393}function H(){return wide()?405:808}
  function ease(x){x=Math.max(0,Math.min(1,x));return 1-Math.pow(1-x,3)}
  function plan(speed){var t=.5,cum=0,ev=[],rows=[],l=o.items(W());
    l.forEach(function(it){var off=cum+(rows.length?it.g:0);
      if(it.typ){var r={it:it,off:off,a:t,b:t+it.sec*speed};rows.push(r);ev.push({t:t,h:off+it.h});t=r.b;return}
      rows.push({it:it,off:off,a:t});cum=off+it.h;ev.push({t:t,h:cum});t+=(it.date?.8:Math.min(2.2,.95+it.len*.035))*speed});
    if(l.length&&l[l.length-1].typ)ev.push({t:t,h:cum});
    return{rows:rows,ev:ev,sec:t+2.2}}
  function scene(A){var w=W(),top=o.top(),bot=o.bot(),pad=o.pad||14,rows,total=0,B;
    if(A){rows=A.q.rows;A.q.ev.forEach(function(e){if(A.u>=e.t)total+=(e.h-total)*ease((A.u-e.t)/RISE)});B=TOP+H()}
    else{rows=[];o.items(w).forEach(function(it){if(it.typ)return;var off=total+(rows.length?it.g:0);rows.push({it:it,off:off});total=off+it.h});B=Math.max(TOP+H(),top+pad*2+total+bot)}
    var Y=B-bot,y0=Y-pad-total;o.bg(w,B);
    K.clip(0,top,w,Math.max(1,Y-top),0,function(){rows.forEach(function(r){var y=y0+r.off;if(y>Y||y+r.it.h<top-50)return;var a=1;
      if(A){if(A.u<r.a)return;a=ease((A.u-r.a)/RISE);if(r.it.typ)a*=1-ease((A.u-r.b)/.2)}if(a<=0)return;
      K.G({a:a},function(){r.it.draw(y,A?A.u-r.a:0)})})});
    o.head(w,B);o.foot(Y,w);return B}
  VW.page({el:o.el,name:o.name,wide:true,scroll:'채팅 속도',
    get w(){return W()},get min(){return H()},get vh(){return H()},get vw(){return wide()?1920:886},
    video:function(){var q=plan({slow:1.35,mid:1,fast:.75}[d.spd()]);return q.rows.length?{sec:q.sec,at:function(u){return{u:u,q:q}}}:{err:'넣은 대화가 없어요.'}},
    draw:function(){var c=document.getElementById('vwCv');if(c)c.style.maxWidth=wide()?'720px':'430px';var a=d.anim;return scene(a&&a.q?a:null)}})};
/* 입력중 점 세 개 */
d.dots=function(x,y,t,c){[0,1,2].forEach(function(i){var ph=(((t||0)*1.5-i*.16)%1+1)%1,v=Math.sin(ph*Math.PI);K.G({a:.35+.65*v},function(){K.cir(x+20+i*13,y+20.5-v*2.2,3.6*(.85+.25*v),c)})})};
/* 대화 줄마다 하나씩 나오는 영상 시간표 */
d.steps=function(lens){var f={slow:1.35,mid:1,fast:.75}[d.spd()],at=[],t=.5;lens.forEach(function(n){at.push(t);t+=Math.min(2.2,.95+n*.035)*f});return{sec:t+2.2,at:function(u){var n=0;while(n<at.length&&u>=at[n])n++;return{n:n,u:u,at:at}}}};
var TOP=0;
/* 터치 표시(touch.js, 기본 꺼짐): 영상에서만. 스크롤은 여기서, 누르는 자리는 화면마다 d.hit */
var SW=null;function tch(){return !!(d.anim&&window.TOUCH&&TOUCH.on())}
d.hit=function(at,x,y){if(tch())TOUCH.hit(K.c(),d.anim.u,at,x,y)};d.swipe=function(k,h,side){if(tch())TOUCH.swipe(K.c(),k,P.w||393,h,TOP,side)};
function one(ctx,h,bg){O.touch=tch();var W=P.w||393,s=ctx.canvas.width/W,bot=0;O.dark=P.dark?!!P.dark(d):false;O.key=false;if(d.its)d.its=[];
  K.render(ctx,{id:'v',box:[393,852],full:1,dur:1,own:true,hold:null,draw:function(){ctx.setTransform(s,0,0,s,0,-TOP*s);ctx.save();ctx.beginPath();ctx.rect(0,TOP,W,h);ctx.clip();bot=P.draw(d)||0;if(SW&&tch())TOUCH.scroll(ctx,SW,W,h,TOP,P.dir&&dir==='up');SW=null;ctx.restore()}},0,{exit:false,bg:bg});return bot}
var probe=document.createElement('canvas').getContext('2d');
/* 이어붙인 영상(pagefilm.js)의 틀 안: 폰 화면은 모두 393×808 로 맞춰 그림 */
var PFM=/[?&]pf=1/.test(location.search);var OVER=/[?&]pfover=1/.test(location.search);if(PFM)d.VH=OVER?756:808;
function now(){wait=0;if(!P)return;if(oldBox&&!PFM)flip(d.v('iR')==='16:9'&&!P.wide||!!(P.off&&P.off(d)));if(OFF)return;try{
  var W=P.w||393,px=PFM?.5:W>500?2:3;d.anim=null;
  probe.canvas.width=W>500?300:393;probe.canvas.height=probe.canvas.width;var b=one(probe,20000);H=Math.max(P.min==null?808:P.min,Math.ceil(b-TOP));
  var w=Math.round(W*px),h=Math.min(16000,Math.round(H*px));if(cv.width!==w)cv.width=w;if(cv.height!==h)cv.height=h;one(cx,H,P.bg===null?undefined:P.bg)}catch(e){console.error('view',e)}}
function redraw(){if(!wait)wait=requestAnimationFrame(now)}
function save(b){var t=b.textContent;b.disabled=true;b.textContent='저장 중...';(document.fonts?document.fonts.ready:Promise.resolve()).then(function(){now();cv.toBlob(function(bl){var a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download=P.name+'.png';document.body.appendChild(a);a.click();a.remove();b.disabled=false;b.textContent=t;setTimeout(function(){URL.revokeObjectURL(a.href)},6e4)},'image/png')})}
/* 지금 모습을 폭 w 의 캔버스로 */
function shot(w){now();var c=document.createElement('canvas');c.width=Math.round(w);c.height=Math.round(w*H/(P.w||393));one(c.getContext('2d'),H,P.bg===null?undefined:P.bg);return c}
/* 댓글·글처럼 하나씩 등장시키는 줄: y=d.it(y,function(){…;return 아래 y}). VW.parts() 가 줄을 뺀 바탕과 줄마다의 그림을 돌려줌(에타·위버스 애니메이션) */
d.it=function(y,f){if(d.its)d.its.push({y:y});if(d.hid){var b;K.G({dy:1e5},function(){b=f()});if(d.its)d.its[d.its.length-1].e=b;return b}var e=f();if(d.its)d.its[d.its.length-1].e=e;return e};
function parts(){if(!P||OFF)return null;now();var W=P.w||393,full;d.its=[];full=shot(W*3);var its=d.its;d.its=null;d.hid=1;var base=shot(W*3);d.hid=0;now();
  return{hdr:P.hdr==null?68:P.hdr,bar:P.bar||0,base:base,full:full,W:W,H:H,items:its.map(function(i,n){var c=document.createElement('canvas'),y=i.y-TOP,h=i.e-i.y;c.width=W*3;c.height=Math.max(1,Math.round(h*3));c.getContext('2d').drawImage(full,0,-y*3);return{idx:n,x:0,y:y,w:W,h:h,cx:0,cw:W,arrow:null,img:c}})}}
/* 원래 코드가 미리보기 전체를 찍을 때(릴스·스토리 영상 등)는 새 그림을 줌 */
function mine(el){return P&&!OFF&&el&&(el===host||el.contains(host)||P.cap&&el.matches&&el.matches(P.cap)||host.contains(el)&&el.offsetWidth>host.offsetWidth*.97&&el.offsetHeight>host.offsetHeight*.97)}
function hook(o,k,sc){var f=o&&o[k];if(!f||f.vw)return;o[k]=function(el,q){if(!mine(el))return f.apply(this,arguments);q=q||{};var c=shot(Math.min(4320,(q[sc]||2)*el.offsetWidth));return Promise.resolve(k==='toPng'?c.toDataURL('image/png'):k==='toBlob'?new Promise(function(r){c.toBlob(r)}):c)};o[k].vw=1}
function hooks(){hook(window.IGImg,'capture','scale');hook(window,'html2canvas','scale');['toCanvas','toPng','toBlob'].forEach(function(k){hook(window.htmlToImage,k,'pixelRatio')})}
/* 영상: P.video(d) → {sec, at(초) → d.anim}. 단추는 P.vbtn(기본 #anim) */
async function movie(b){var t=b.textContent,q=P.video(d),W=P.vw===886?1080:P.vw||1080,Hh=P.vh||808,c=document.createElement('canvas'),x=c.getContext('2d'),i,bad;if(!q||q.err){alert(q&&q.err||'넣은 대화가 없어요.');return}
  c.width=W;c.height=Math.round(W*Hh/(P.w||393)/2)*2;b.disabled=true;try{if(!window.Mp4Muxer)await new Promise(function(r,n){var s=document.createElement('script');s.src=window.VIEW_ROOT+'lib/ios/mp4-muxer.min.js';s.onload=r;s.onerror=n;document.head.appendChild(s)});
  if(!window.VideoEncoder)throw new Error('이 브라우저는 MP4 저장이 안 돼요.');var cfg={codec:'avc1.640033',width:c.width,height:c.height,bitrate:18e6,framerate:30,latencyMode:'quality'};
  var mux=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:c.width,height:c.height,frameRate:30},fastStart:'in-memory'}),en=new VideoEncoder({output:function(a,m){mux.addVideoChunk(a,m)},error:function(e){bad=e}});en.configure(cfg);
  var N=Math.round(q.sec*30);for(i=0;i<N;i++){if(bad)throw bad;if(q.prep)await q.prep(i/30);/* 올린 영상은 그 순간으로 옮긴 뒤 그림 */d.anim=q.at(i/30);one(x,Hh,P.bg||'#fff');var f=new VideoFrame(c,{timestamp:Math.round(i*1e6/30),duration:33333});en.encode(f,{keyFrame:i%30===0});f.close();d.anim=null;if(i%4===0)b.textContent='만드는 중 '+Math.round(i/N*100)+'%';do{await new Promise(function(r){var m=new MessageChannel();m.port1.onmessage=r;m.port2.postMessage(0)})}while(en.encodeQueueSize>6&&!bad)}
  await en.flush();en.close();mux.finalize();var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([mux.target.buffer],{type:'video/mp4'}));a.download=P.name+'.mp4';document.body.appendChild(a);a.spvDone=1;a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},6e4);var done=true}
  catch(e){console.error('view',e);alert('저장하지 못했어요. '+(e.message||''))}d.anim=null;b.disabled=false;b.textContent=t;redraw();return !!done}
/* 스크롤 영상: 잠깐 멈춤 → dist 만큼 일정한 빠르기로(처음·끝은 부드럽게) → 잠깐 멈춤. 빠르기는 아래 '스크롤 속도' 칸 */
var SPD={slow:60,mid:120,fast:240},spd='mid';try{spd=SPD[localStorage.getItem('es-scroll-speed')]?localStorage.getItem('es-scroll-speed'):'mid'}catch(e){}
d.spd=function(){return spd};
/* 스크롤 방향(P.dir 인 화면): 'down' 위에서 아래로, 'up' 아래에서 위로 */
var dir='down';d.dir=function(){return dir};
d.scroll=function(dist){if(!(dist>0))return{sec:3,at:function(){return{off:0}}};var v=SPD[spd],r=Math.min(.4,dist/v),T=dist/v+r,a=.8;
  return{sec:a+T+1.2,at:function(u){var t=Math.max(0,Math.min(T,u-a)),x=t<r?v*t*t/(2*r):t>T-r?dist-v*(T-t)*(T-t)/(2*r):v*(t-r/2);SW={u:u,a:a,T:T,off:x};return{off:x}}}};
/* 영상 저장을 누르면 뜨는 미리보기: 되풀이해 보여 주고, 빠르기를 여기서 고른 뒤 저장 */
function preview(){var q0=P.video(d);if(!q0||q0.err){alert(q0&&q0.err||'넣은 대화가 없어요.');return}
  var W=P.w||393,Hh=P.vh||808,box=document.createElement('div'),btn='flex:1;height:48px;border:0;border-radius:14px;font:inherit;font-size:15px;font-weight:700;cursor:pointer;';
  box.className='vw-an';box.style.cssText='position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.75)';
  box.innerHTML='<div style="width:min(420px,100%);max-height:100%;overflow:auto;padding:14px;border-radius:18px;background:#fff;color:#17171a"><canvas style="display:block;margin:0 auto;max-width:100%;max-height:60vh;border-radius:10px"></canvas>'+
    '<p class="vw-info" style="margin:8px 0 0;text-align:center;font-size:13px;color:#6f6f76"></p>'+
    (P.scroll?'<span style="display:block;margin:10px 0 2px;font-size:13px;font-weight:700;color:#6f6f76">'+(typeof P.scroll==='string'?P.scroll:'영상 스크롤 속도')+'</span><div class="sc-seg" style="display:flex">'+
      [['slow','느리게'],['mid','보통'],['fast','빠르게']].map(function(o){return'<button type="button" data-s="'+o[0]+'"'+(o[0]===spd?' class="on"':'')+' style="flex:1;height:40px;border:0;background:none;font:inherit;font-weight:700">'+o[1]+'</button>'}).join('')+'</div>':'')+
    (P.dir?'<span style="display:block;margin:10px 0 2px;font-size:13px;font-weight:700;color:#6f6f76">스크롤 방향</span><div class="sc-seg" style="display:flex">'+
      [['down','위에서 아래로'],['up','아래에서 위로']].map(function(o){return'<button type="button" data-d="'+o[0]+'"'+(o[0]===dir?' class="on"':'')+' style="flex:1;height:40px;border:0;background:none;font:inherit;font-weight:700">'+o[1]+'</button>'}).join('')+'</div>':'')+
    '<div style="display:flex;gap:8px;margin-top:12px"><button type="button" class="vw-close" style="'+btn+'background:#f2f3f5;color:#222">닫기</button><button type="button" class="vw-save" style="'+btn+'background:#e8457a;color:#fff">영상 저장</button></div></div>';
  document.body.appendChild(box);
  var c=box.querySelector('canvas'),x=c.getContext('2d'),info=box.querySelector('.vw-info'),sv=box.querySelector('.vw-save'),raf=0,q=q0,t0=0;
  c.width=540;c.height=Math.round(540*Hh/W);
  function step(now){t0=t0||now;var t=((now-t0)/1000)%(q.sec+.6);if(q.live)q.live(Math.min(t,q.sec));d.anim=q.at(Math.min(t,q.sec));try{one(x,Hh,P.bg||'#fff')}finally{d.anim=null}raf=requestAnimationFrame(step)}
  function play(){cancelAnimationFrame(raf);q=P.video(d);t0=0;info.textContent='영상 길이 약 '+q.sec.toFixed(1)+'초';raf=requestAnimationFrame(step)}
  function close(){cancelAnimationFrame(raf);box.remove()}
  box.addEventListener('click',function(e){var b=e.target.closest('button'),s=b&&b.getAttribute('data-s');if(!b)return;
    if(s){spd=s;try{localStorage.setItem('es-scroll-speed',s)}catch(x){}[].forEach.call(box.querySelectorAll('[data-s]'),function(o){o.classList.toggle('on',o===b)});play();return}
    var w=b.getAttribute('data-d');if(w){dir=w;[].forEach.call(box.querySelectorAll('[data-d]'),function(o){o.classList.toggle('on',o===b)});play();return}
    if(b.classList.contains('vw-close'))close();
    else{cancelAnimationFrame(raf);var all=box.querySelectorAll('button');[].forEach.call(all,function(o){o.disabled=true});
      movie(b).then(function(ok){[].forEach.call(all,function(o){o.disabled=false});if(ok)close();else play()})}});
  play()}
/* 화면 위 끌기·두 손가락을 원래 미리보기로 넘김 */
function touch(sel){var ids={};try{var sp=Element.prototype.setPointerCapture;Element.prototype.setPointerCapture=function(i){try{return sp.call(this,i)}catch(e){}}}catch(e){}
  cv.style.touchAction='none';['pointerdown','pointermove','pointerup','pointercancel'].forEach(function(n){cv.addEventListener(n,function(e){var t=q(sel);if(!t||OFF)return;if(n==='pointerdown'){try{cv.setPointerCapture(e.pointerId)}catch(x){}ids[e.pointerId]=1}if(!ids[e.pointerId])return;if(n!=='pointerdown'&&n!=='pointermove')delete ids[e.pointerId];
    var a=cv.getBoundingClientRect(),b=t.getBoundingClientRect(),k=b.width/a.width;t.dispatchEvent(new PointerEvent(n,{bubbles:false,pointerId:e.pointerId,pointerType:e.pointerType,clientX:b.left+(e.clientX-a.left)*k,clientY:b.top+(e.clientY-a.top)*k}));redraw()})});
  cv.addEventListener('wheel',function(e){var t=q(sel);if(!t||OFF)return;e.preventDefault();t.dispatchEvent(new WheelEvent('wheel',{deltaY:e.deltaY,cancelable:true}));redraw()},{passive:false})}
/* 비율 칸(iR)이 16:9 이거나 P.off(d) 가 참이면 원래 미리보기를 그대로 보여 줌 */
var OFF=false,oldBox=null;function flip(v){if(v===OFF)return;OFF=v;document.body.classList.toggle('vw-on',!v);cv.style.display=v?'none':'block';/* 원래 자리로 되돌렸다가 다시 넣음 */if(v)oldBox.parentNode.insertBefore(host,oldBox);else oldBox.appendChild(host);window.dispatchEvent(new Event('resize'))}
window.KV={get anim(){return d.anim},set anim(v){d.anim=v},redraw:redraw,square:function(){return true},frame:function(ctx,bg){one(ctx,P.vh||808,bg)}};
var mo;
async function pf(){var i,W=P.w||393,c=document.createElement('canvas'),x=c.getContext('2d'),q,Hh,bg=OVER?undefined:P.bg||'#fff',p=null,act=null;now();
  for(i=0;i<60&&Object.keys(pics).some(function(k){return!pics[k].complete});i++)await new Promise(function(r){setTimeout(r,100)});now();
  q=P.video&&P.video(d);if(q&&q.err)q=null;Hh=W>500?P.vh||Math.min(H,W*9/16):P.vh||808;if(W>500&&!q&&!P.vh)Hh=Math.round(W*9/16);
  if(!q&&W<=500&&H<Hh-40)Hh=H;if(!q&&P.hdr!=null&&H>Hh+40&&(p=parts()))q=d.scroll(H-Hh);
  c.width=W>500?1600:886;c.height=Math.round(c.width*Hh/W/2)*2;
  /* 아래 탭이 있는 화면(P.tab): 막대를 뺀 그림(bare)과, 두 화면을 민 그림 위에 막대만 얹는 것(mix) */
  var out={sec:q?q.sec:2.5};if(P.tab!=null&&W<=500)out.tab={at:P.tab,bare:async function(t){VW.bare=1;try{var r=await out.frame(t);return{c:r,k:VW.navk||0}}finally{VW.bare=0}},
    /* 릴스의 막대도 홈의 내 사진·안읽은 DM 을 씀(넘어갈 때 바뀌어 보이지 않게) */give:function(){return window.IGM?{me:IGM.me,bd:IGM.bd}:null},take:async function(s){VW.tabS=s;for(var n=0;n<30&&s.me&&!d.pic(s.me);n++)await new Promise(function(r){setTimeout(r,50)})},
    mix:function(m){VW.mix=m;try{one(x,Hh,bg)}finally{VW.mix=null}return c}};
  /* DM → 영상 통화: 상대 이름·사진을 넘겨 '전화 거는 중'부터 */if(P.who)out.who=P.who;/* 홈에서 사람을 골라 누르기 · 스토리 주인 바꾸기(pagefilm.js 의 crowd) */if(P.people){out.people=P.people;out.act=function(f){act=f}}if(P.as)out.as=function(w){if(w&&w.img)d.pic(w.img);P.as(w)};out.pic=function(u){return d.pic(u)};if(P.dial)out.dial=function(w,more){q=P.dial(w,more);out.sec=q.sec};
  out.frame=async function(t){var an=null;if(OVER)x.clearRect(0,0,c.width,c.height);if(act)an=act(t);else if(q){t=Math.min(t,q.sec);if(q.prep)await q.prep(t);an=q.at(t)}
    if(p){var s=p.full.width/W,z=c.width/W,hd=p.hdr,b=p.bar,o=an.off;x.drawImage(p.full,0,(hd+o)*s,W*s,(Hh-hd)*s,0,hd*z,c.width,(Hh-hd)*z);if(hd)x.drawImage(p.full,0,0,W*s,hd*s,0,0,c.width,hd*z);if(b)x.drawImage(p.full,0,(H-b)*s,W*s,b*s,0,(Hh-b)*z,c.width,b*z);/* 떠 있는 단추 P.fl=[왼쪽, 아래에서, 폭, 높이, 둥글기] */var f=P.fl;if(f){x.save();x.beginPath();x.roundRect(f[0]*z,(Hh-f[1])*z,f[2]*z,f[3]*z,f[4]*z);x.clip();x.drawImage(p.full,f[0]*s,(H-f[1])*s,f[2]*s,f[3]*s,f[0]*z,(Hh-f[1])*z,f[2]*z,f[3]*z);x.restore()}return c}
    d.anim=an;try{one(x,Hh,bg)}finally{d.anim=null}/* 사진을 안 넣은 빈 자리(투명)는 검정 */if(P.bg===null&&!OVER){x.save();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='destination-over';x.fillStyle='#000';x.fillRect(0,0,c.width,c.height);x.restore()}return c};return out}
window.VW={pf:pf,d:d,redraw:redraw,save:save,cv:cv,hush:function(){mo&&mo.takeRecords()},
 /* 지금 모습 한 장 + 줄(d.it) 자리 */
 snap:function(w){if(!P||OFF)return null;d.its=[];var c=shot(w),its=d.its;d.its=null;return{c:c,H:H,its:its,TOP:TOP,W:P.w||393}},
 parts:parts,page:function(p){P=p;host=q(p.el);if(!host)return console.error('view: 미리보기 없음',p.el);TOP=p.top==null?44:p.top;
  try{O.dark=p.dark?!!p.dark(d):false;P.draw&&one(probe,808)}catch(e){console.error('view',e);return} /* 못 그리면 원래 미리보기 */
  cv.id='vwCv';cv.style.cssText='display:block;width:100%;max-width:'+(p.max||(p.w>500?'none':'430px'))+';height:auto;margin:0 auto;border-radius:0;'+(p.bg===null?'background:repeating-conic-gradient(#8c8c8c 0 25%,#7d7d7d 0 50%) 0 0/20px 20px;':'')+'touch-action:pan-y';
  /* 미리보기 그림 바깥(좌우)에 투명 무늬가 보이지 않게(사용자 요청) */
  var nb=document.createElement('style');nb.textContent='html body.vw-on:not(#_):not(#__) :is(.ps-stage,.ps-frame,.phone,.wrap):has(#vwCv){background:none!important}';document.head.appendChild(nb);document.body.classList.add('vw-on');
  var box=document.createElement('div');box.className='vw-old';box.setAttribute('aria-hidden','true');box.style.cssText='position:absolute;left:-12000px;top:0;width:'+Math.max(320,host.offsetWidth||390)+'px;pointer-events:none';
  host.parentNode.insertBefore(cv,host);host.parentNode.insertBefore(box,host);box.appendChild(host);box.dataset.w=parseInt(box.style.width);oldBox=box;if(p.css){var st=document.createElement('style');st.textContent=p.css;document.head.appendChild(st)}if(p.touch)touch(p.touch);hooks();setTimeout(hooks,1500);
  (mo=new MutationObserver(redraw)).observe(host,{subtree:true,childList:true,characterData:true,attributes:true});
  ['input','change','click'].forEach(function(n){document.addEventListener(n,function(){redraw();setTimeout(redraw,120)})});
  /* PNG 저장은 캔버스로 */
  document.addEventListener('click',function(e){if(OFF)return;var b=e.target.closest&&e.target.closest('button');if(!b||b.id==='saveMp4')return;if(P.video&&b.matches(P.vbtn||'#anim')){e.preventDefault();e.stopImmediatePropagation();preview();return}hooks();if(p.png?b.matches(p.png):/PNG|이미지 저장|^저장$/.test(b.textContent)&&b.closest('.ps-acts,.ps-side,.ps-savers')){e.preventDefault();e.stopImmediatePropagation();save(b)}},true);
  if(document.fonts){[400,500,600,700,800].forEach(function(w){document.fonts.load(w+' 17px Pretendard','가A').then(redraw,function(){})});document.fonts.ready.then(redraw);document.fonts.addEventListener('loadingdone',redraw)}
  now();window.VIEW_OK=1}};
})();

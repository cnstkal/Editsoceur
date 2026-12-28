/* 틱톡 메인 화면: Edit_video 틱톡(tiktok/base.js 의 scene·nav)과 같은 배치에 편집칸 값을 넣어 그림. 팔로잉 옆 빨간 점은 없음.
   영상(9:16): 담은 화면을 머무는 시간만큼 보여 주고 위로 넘김. 좋아요 누르기, 재생바는 정한 %에서 시작해 흐름 */
(function(){var d=VW.d,T=TO,K=d.K,W='#fff',RX=T.RX,RY=T.RY,NH=T.NH,VH=393*16/9,CUT=808-VH,PHOTO=15; /* 사진의 재생바는 15초짜리로 침 */
/* 올린 사진·영상 → 그릴 수 있는 것 */
var map=new Map(),idle=0;
function media(m){if(!m)return null;if(m.k==='img')return d.pic(m.src);var v=map.get(m.blob);
 if(!v){v=document.createElement('video');v.muted=true;v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';v.src=URL.createObjectURL(m.blob);['loadeddata','seeked','durationchange'].forEach(function(n){v.addEventListener(n,function(){VW.redraw()})});
  /* 길이를 모르는 파일(녹화한 webm)은 끝으로 보내 알아냄 */
  v.addEventListener('loadedmetadata',function(){if(!isFinite(v.duration)){v.currentTime=1e7;v.addEventListener('durationchange',function f(){if(isFinite(v.duration)){v.removeEventListener('durationchange',f);v.currentTime=0}})}});map.set(m.blob,v)}return v}
function isv(m){return m&&m.k==='vid'}
function dur(m){if(!isv(m))return PHOTO;var v=media(m);return isFinite(v.duration)&&v.duration>0?v.duration:PHOTO}
/* 화면이 나타난 뒤 t 초일 때 재생 자리(초). 끝까지 가면 처음부터 */
function at(p,t){var L=dur(p.vid);return(Math.max(0,Math.min(100,+p.pg||0))/100*L+Math.max(0,t))%L}
function out(k){return 1-Math.pow(1-Math.max(0,Math.min(1,k)),3)}
function cover(el,x,y,w,h){var ew=el.videoWidth||el.naturalWidth,eh=el.videoHeight||el.naturalHeight;if(!ew||!eh)return false;var k=Math.max(w/ew,h/eh),a=ew*k,b=eh*k;K.clip(x,y,w,h,0,function(){K.c().drawImage(el,x+(w-a)/2,y+(h-b)/2,a,b)});return true}
function circle(el,x,y,r){if(!el||!el.naturalWidth)return false;K.clip(x-r,y-r,2*r,2*r,r,function(){cover(el,x-r,y-r,2*r,2*r)});return true}
function plus1(s){return/^[\d,]+$/.test(s)?(+s.replace(/,/g,'')+1).toLocaleString('en-US'):s}
/* 피드 한 장. H 아래 끝, s={t 나타난 뒤 초, prog 0~1, like, a 누르는 때} */
function feed(p,H,s){
 var off=H-NH,m=media(p.vid),t=s.t||0;K.rr(0,0,393,H,0,'#000');if(!m||!cover(m,0,0,393,H)){if(!isv(p.vid))YA.draw(0,0,0,393,H,t)}
 K.rr(0,0,393,130,0,K.grad(0,0,0,130,['rgba(0,0,0,.3)','rgba(0,0,0,0)']));K.rr(0,H-294,393,294,0,K.grad(0,H-294,0,H,['rgba(0,0,0,0)','rgba(0,0,0,.5)']));
 var a=s.a,lk=p.like&&a!=null?K.S(t,a+(p.like==='dbl'?.2:0),.3,.5):0,pr=p.like==='btn'&&a!=null?K.press(t,a):0,y=RY.map(function(v){return v+off});
 K.cir(RX,y[0],25,W);if(!circle(media(p.av),RX,y[0],23.5))IG.face(0,RX,y[0],23.5);K.cir(RX,y[0]+25,11.5,T.PK);T.q('plus',RX,y[0]+25,14,W,{w:3.4});
 K.G({s:(lk>.01&&lk<.999||lk>1?Math.max(.35,lk):1)*(1-.12*pr),x:RX,y:y[1]},function(){T.q('heart',RX,y[1],36,lk>.02?T.PK:W)});d.mid(lk>.4?plus1(p.l):p.l,RX,y[1]+31,12.5,600,W);
 T.ib('cmt',RX,y[2],35,{});d.mid(p.c,RX,y[2]+30,12.5,600,W);
 T.q('save',RX,y[3],34,W);d.mid(p.b,RX,y[3]+30,12.5,600,W);
 T.ib('share',RX,y[4],35,{});d.mid(p.s,RX,y[4]+30,12.5,600,W);
 T.disc(RX,y[5],24,0,t*1.26,t,{});circle(media(p.disc),RX,y[5],15);
 var ls=K.wrap(p.cp,286,14.5,400).slice(0,2),y0=H-24;
 K.txt(d.cut(p.n,286,16,700),12,y0-ls.length*20-10,16,700,W);
 ls.forEach(function(l,j){var x=12;l.split(/(\s)/).forEach(function(w){var h=w.charAt(0)==='#';K.txt(w,x,y0-(ls.length-j)*20+12,14.5,h?700:400,W);x+=K.tw(w,14.5,h?700:400)})});
 T.q('note',18,y0+9,12,W);K.txt(d.cut(p.m,260,14,500),30,y0+14,14,500,W);
 K.rr(0,H-2,393,2,0,'rgba(255,255,255,.28)');K.rr(0,H-2,393*Math.max(0,Math.min(1,s.prog)),2,0,'rgba(255,255,255,.75)');
 if(p.like==='dbl'&&a!=null){[a,a+.2].forEach(function(b){var f=K.IO(t,b-.08,b+.1,.06);if(f>0)K.touch(196.5,H*.45,f)});T.HB(t,a+.2,196.5,H*.45,130)}
 if(p.like==='btn'&&a!=null){var f=K.IO(t,a-.2,a+.2,.1);if(f>0)K.touch(RX,y[1],f)}}
/* 댓글 창: k 올라온 정도, top 다 올라왔을 때 윗선, bottom 화면 끝, t 연 뒤 초, run 길 때 내려 읽는 정도(0~1) */
function comments(p,k,top,bottom,t,run){var y=bottom+6+(top-bottom-6)*k,l=(p.cms||[]).filter(function(c){return c.t.trim()});
 K.rr(0,y,393,bottom-y+60,18,T.SH);K.rr(178.5,y+6,36,4,2,'#4b4b50');d.mid('댓글 '+p.c,196.5,y+40,15.5,700,W);T.ib('x',365,y+36,20,{});
 var iy=y+(bottom-top)-84,ah=iy-(y+58),rows=l.map(function(c){var ls=K.wrap(c.t,268,14.5,400);return{c:c,ls:ls,h:44+ls.length*20}}),total=rows.reduce(function(a,r){return a+r.h},8),dy=Math.max(0,total-ah)*run,Y=y+66-dy;
 K.clip(0,y+58,393,Math.max(1,ah),0,function(){rows.forEach(function(r,i){var a=t==null?1:clamp((t-.15-i*.06)/.25);if(a>0)K.G({a:a,dy:(1-a)*14},function(){var j=(i*3+4)%8,yy=Y;IG.face(j,27,yy+15,13);K.txt(d.cut(r.c.n,230,13,600),51,yy+14,13,600,T.SB);r.ls.forEach(function(s,n){K.txt(s,51,yy+34+n*20,14.5,400,W)});
   var by=yy+34+r.ls.length*20-2;K.txt(['3시간 전','5시간 전','9시간 전','20시간 전','1일 전'][i%5]+'    답글',51,by,12.5,400,T.SB);T.q('hearto',362,yy+18,18,T.SB);d.mid(r.c.l,362,yy+41,12,500,T.SB)});Y+=r.h})});
 K.rr(0,iy,393,bottom-iy+60,0,T.SH);K.rr(0,iy,393,1,0,T.LN);['😁','🥰','😂','😳','😏','😅','🥺'].forEach(function(e,i){KY.emj(e,34+i*54,iy+22,25)});K.cir(29,iy+61,17,T.F2);K.rr(55,iy+41,326,40,20,T.F2);K.txt('댓글 추가…',70,iy+66.5,16,400,T.SB);T.ib('at',357,iy+61,22,{})}
function clamp(k){return Math.max(0,Math.min(1,k))}
/* 댓글 창이 열릴 때 위로 작아지는 영상 */
function mini(p,u,H,top){var m=media(p.vid),h=H+(top-H)*u,y0=44*u,hh=h-y0,w=393+(hh*9/16-393)*u;K.rr(0,0,393,H,0,'#000');if(!m||!cover(m,196.5-w/2,y0,w,hh)){if(!isv(p.vid))K.clip(196.5-w/2,y0,w,hh,0,function(){YA.draw(0,0,0,393,H,0)})}}
/* 위 탭·아래 탭(고정) */
function head(){T.live(30,78);var z=17,A='팔로잉',B='추천',wa=K.tw(A,z,700),wb=K.tw(B,z,700),x0=196.5-(wa+wb+20)/2,xb=x0+wa+20;
 K.txt(A,x0,84,z,600,'rgba(255,255,255,.62)');K.txt(B,xb,84,z,700,W);K.rr(xb+wb/2-13,92,26,3,1.5,W);T.ib('find',363,78,27,{})}
function nav(p,dy){T.nav(0,{bd:p.ib||0,dy:dy||0})}
/* 시간표 */
function plan(){var sw={slow:.7,mid:.45,fast:.3}[d.spd()],l=TTLIST().length?TTLIST():[TTNOW()],t=0;
 return{sw:sw,l:l.map(function(p){var h=Math.max(1,Math.min(60,+p.hold||4));if(p.like)h=Math.max(h,2);var like=p.like?Math.min(1.4,h*.4):null,c=null;
  if(p.open){var on=like!=null?like+1.1:1,see=Math.max(1,Math.min(30,+p.csec||3));c={a:on,b:on+.45+see};h=Math.max(h,c.b+.9)}
  var o={p:p,a:t,h:h,like:like,cm:c};t+=h+sw;return o})}}
function find(q,u){var i=0;while(i<q.l.length-1&&u>=q.l[i].a+q.l[i].h+q.sw)i++;var o=q.l[i],k=i<q.l.length-1?Math.max(0,Math.min(1,(u-o.a-o.h)/q.sw)):0;
 /* 지금 보이는 것들과 각자의 시간 */
 var seen=[{o:o,t:u-o.a}];if(k>0)seen.push({o:q.l[i+1],t:0});return{o:o,k:k,next:q.l[i+1],seen:seen}}
function seek(v,x){if(Math.abs(v.currentTime-x)<.001&&v.readyState>=2)return Promise.resolve();return new Promise(function(ok){var done=function(){v.removeEventListener('seeked',done);clearTimeout(to);ok()},to=setTimeout(done,1500);v.addEventListener('seeked',done);v.currentTime=x})}
function ready(v){if(v.readyState>=2&&isFinite(v.duration))return Promise.resolve();return new Promise(function(ok){var n=0,i=setInterval(function(){if(v.readyState>=2&&isFinite(v.duration)||++n>100){clearInterval(i);ok()}},50)})}
function stop(){map.forEach(function(v){v.pause()})}
function video(){var q=plan(),last=q.l[q.l.length-1];
 var vids=q.l.filter(function(o){return isv(o.p.vid)}).map(function(o){return media(o.p.vid)});
 return{sec:last.a+last.h,at:function(u){return{u:u,q:q}},
  /* 저장: 그 순간의 장면으로 옮긴 다음 그림 */
  prep:async function(u){stop();await Promise.all(vids.map(ready));var f=find(q,u),done={};for(var i=0;i<f.seen.length;i++){var s=f.seen[i],m=s.o.p.vid;if(!isv(m))continue;var v=media(m);if(done[v.src])continue;done[v.src]=1;await seek(v,at(s.o.p,s.t))}},
  /* 미리보기: 그냥 틀어 두고 어긋나면 맞춤 */
  live:function(u){var f=find(q,u),on=[];f.seen.forEach(function(s,i){var m=s.o.p.vid;if(!isv(m))return;var v=media(m);if(on.indexOf(v)>=0)return;on.push(v);var x=at(s.o.p,s.t);if(!v.seeking&&Math.abs(v.currentTime-x)>.4)v.currentTime=x;if(i===0&&v.paused)v.play().catch(function(){})});
   map.forEach(function(v){if(on.indexOf(v)<0)v.pause()});clearTimeout(idle);idle=setTimeout(function(){stop();VW.redraw()},400)}}}
function film(an){var q=an.q,u=an.u,f=find(q,u),o=f.o,H=NH-CUT,e=f.k<.5?4*f.k*f.k*f.k:1-Math.pow(-2*f.k+2,3)/2;
 function one(x,t,dy){var p=x.p,v=isv(p.vid),L=dur(p.vid);var c=x.cm,k=c?out((t-c.a)/.4)*(1-out((t-c.b)/.35)):0;
  K.G({dy:dy},function(){if(k<=.001){K.clip(0,0,393,H,0,function(){feed(p,H,{t:t,prog:at(p,t)/L,a:x.like})})}else{mini(p,k,H,268);var see=c.b-c.a-.45;comments(p,k,268,743,t-c.a,clamp((t-c.a-1)/Math.max(.5,see-1.2)));if(k<1&&t<c.a+.4)K.G({a:1-clamp(k*3)},function(){T.q('cmt',RX,RY[2]-CUT,35,W)})}
   if(c){var f1=K.IO(t,c.a-.25,c.a+.1,.08),f2=K.IO(t,c.b-.25,c.b+.1,.08);if(f1>0)K.touch(RX,RY[2]-CUT,f1);if(f2>0)K.touch(365,268+36,f2)}})}
 function opened(x,t){var c=x.cm;return c?out((t-c.a)/.4)*(1-out((t-c.b)/.35)):0}
 K.rr(0,0,393,860,0,'#000');K.clip(0,0,393,opened(o,u-o.a)>.001?743:H,0,function(){one(o,Math.min(u-o.a,o.h),-e*H);if(f.k>0)one(f.next,0,(1-e)*H)});var k=f.k>0?0:opened(o,u-o.a);if(k<.999)K.G({a:1-clamp(k*3)},head);if(k<=.001)nav(o.p,-CUT)}
VW.page({el:'#snap',name:'tiktok',bg:'#000',scroll:'넘기는 속도',vw:1080,vh:VH,video:video,draw:function(){var an=d.anim;
 if(an&&an.q){film(an);return 852}
 var p=TTNOW();p.cms=window.TTCMS?TTCMS():[];K.rr(0,0,393,860,0,'#000');var m=media(p.vid),L=dur(p.vid);
 if(isv(p.vid)&&m.paused&&!m.seeking&&m.readyState>=2){var x=at(p,0);if(Math.abs(m.currentTime-x)>.05)m.currentTime=x} /* 미리보기는 재생바 시작 자리의 장면 */
 if(window.TTCMTAB&&TTCMTAB()){mini(p,1,NH,292);comments(p,1,292,852,null,0);return 852}
 feed(p,NH,{t:0,prog:at(p,0)/L});head();nav(p);return 852}});
})();

/* 사진 앱 그리기(사진·사진 상세가 같이 씀). 자리·크기·색은 사용자가 준 실제 아이폰 캡처 두 장(1179×2556)을 잰 것이고, 위 상태 표시줄 140은 뺌.
   전역 GAL: photos(사진) · detail(사진 상세) · glass(리퀴드 글래스). 좌표는 세로 1179 · 가로 1920 기준이고 x 에는 미리 크기(scale)만 걸어 둠 */
(function(){
'use strict';
var INK='#111',BLUE='#3683f7',mk=function(w,h){var c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
var font=function(x,w,s){x.font=w+' '+s+'px Pretendard,-apple-system,"Apple SD Gothic Neo",sans-serif'};
function text(x,t,a,b,w,s,al,col){font(x,w,s);x.textAlign=al||'left';x.textBaseline='alphabetic';x.fillStyle=col||INK;if('letterSpacing' in x)x.letterSpacing=(-.02*s)+'px';x.fillText(t,a,b);var m=x.measureText(t).width;if('letterSpacing' in x)x.letterSpacing='0px';return m}
/* iOS 의 이어지는 둥근 알약 */
function pill(x,X,Y,W,H){var r=H/2;if(W-H<2){x.moveTo(X+W,Y+r);x.arc(X+r,Y+r,r,0,Math.PI*2);x.closePath();return}
  var a=Math.min(r*1.4,W/2),b=r*.6,c=r*.42,R=X+W,B=Y+H;
  x.moveTo(X+a,Y);x.lineTo(R-a,Y);x.bezierCurveTo(R-b,Y,R,Y+c,R,Y+r);x.bezierCurveTo(R,B-c,R-b,B,R-a,B);x.lineTo(X+a,B);x.bezierCurveTo(X+b,B,X,B-c,X,Y+r);x.bezierCurveTo(X,Y+c,X+b,Y,X+a,Y);x.closePath()}
/* 리퀴드 글래스: 뒤를 흐리게 비추고 가장자리는 렌즈처럼 휘게. 흰 바탕에서는 옆이 진하고 위아래가 옅은 실선과 옅은 그림자만 보임 */
function glass(x,X,Y,W,H){
  var s=x.getTransform().a,r=H/2,src=x.canvas,P=40,ax=Math.max(0,X-P),ay=Math.max(0,Y-P),aw=Math.min(src.width/s,X+W+P)-ax,ah=Math.min(src.height/s,Y+H+P)-ay;
  /* 뒤 그림: m 은 조금, b 는 많이 흐림(사파리는 filter 가 없어 줄였다 늘림) */
  var m=mk(aw/5,ah/5),g=m.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(src,ax*s,ay*s,aw*s,ah*s,0,0,m.width,m.height);
  var t=mk(aw/22,ah/22),tg=t.getContext('2d');tg.imageSmoothingQuality='high';tg.drawImage(m,0,0,t.width,t.height);
  var b=mk(aw/8,ah/8),bg=b.getContext('2d');bg.imageSmoothingQuality='high';bg.drawImage(t,0,0,b.width,b.height);
  x.save();x.beginPath();x.rect(X-120,Y-120,W+240,H+260);pill(x,X,Y,W,H);x.clip('evenodd');x.shadowColor='rgba(0,0,0,.05)';x.shadowBlur=46*s;x.shadowOffsetY=16*s;x.fillStyle='#fff';x.beginPath();pill(x,X+2,Y+2,W-4,H-4);x.fill();x.restore();
  x.save();x.beginPath();pill(x,X,Y,W,H);x.clip();x.imageSmoothingQuality='high';x.drawImage(b,ax,ay,aw,ah);
  for(var i=0;i<6;i++){var d=(6-i)*3.6,k=1+.05*(i+1),kx=1+(k-1)*H/W*1.4,cx=X+W/2,cy=Y+H/2;x.save();x.beginPath();pill(x,X,Y,W,H);pill(x,X+d,Y+d,W-2*d,H-2*d);x.clip('evenodd');x.translate(cx,cy);x.scale(kx,k);x.translate(-cx,-cy);x.globalAlpha=.8;x.drawImage(m,ax,ay,aw,ah);x.restore()}
  var w=x.createLinearGradient(0,Y,0,Y+H);w.addColorStop(0,'rgba(255,255,255,.74)');w.addColorStop(.5,'rgba(255,255,255,.64)');w.addColorStop(1,'rgba(255,255,255,.7)');x.fillStyle=w;x.fillRect(X,Y,W,H);
  /* 안쪽 빛: 왼쪽 위와 오른쪽 아래 */
  var l=x.createLinearGradient(X,Y,X+Math.min(W,H*1.6),Y+H);l.addColorStop(0,'rgba(255,255,255,.95)');l.addColorStop(.35,'rgba(255,255,255,.15)');l.addColorStop(.65,'rgba(255,255,255,.15)');l.addColorStop(1,'rgba(255,255,255,.9)');
  x.strokeStyle=l;x.lineWidth=9;x.beginPath();pill(x,X,Y,W,H);x.stroke();x.restore();
  var e=x.createLinearGradient(X,0,X+W,0),q=Math.min(.5,r/W);e.addColorStop(0,'rgba(0,0,0,.34)');e.addColorStop(q*.35,'rgba(0,0,0,.24)');e.addColorStop(q,'rgba(0,0,0,.1)');e.addColorStop(1-q,'rgba(0,0,0,.1)');e.addColorStop(1-q*.35,'rgba(0,0,0,.24)');e.addColorStop(1,'rgba(0,0,0,.34)');
  x.strokeStyle=e;x.lineWidth=2;x.beginPath();pill(x,X+1,Y+1,W-2,H-2);x.stroke()}
function cover(x,im,X,Y,W,H,r){var w=im.naturalWidth||im.width,h=im.naturalHeight||im.height,k=Math.max(W/w,H/h);x.save();x.beginPath();x.roundRect(X,Y,W,H,r);x.clip();x.drawImage(im,(w-W/k)/2,(h-H/k)/2,W/k,H/k,X,Y,W,H);x.restore()}
function line(x,d,w,a,b,k){x.save();x.translate(a||0,b||0);if(k)x.scale(k,k);x.strokeStyle=INK;x.lineWidth=w;x.lineCap=x.lineJoin='round';x.stroke(new Path2D(d));x.restore()}
function circle(x,a,b,r){glass(x,a-r,b-r,r*2,r*2)}
var HEART=new Path2D('M12 21.2l-1.45-1.32C5.4 15.14 2 12.06 2 8.28 2 5.2 4.42 2.8 7.5 2.8c1.74 0 3.41.81 4.5 2.09C13.09 3.61 14.76 2.8 16.5 2.8 19.58 2.8 22 5.2 22 8.28c0 3.78-3.4 6.86-8.55 11.54L12 21.2z');

/* ── 사진 ── n 장이 놓일 자리와 전체 높이 */
function grid(n,wide,cols){var W=wide?1920:1179,C=wide?cols||7:3,top=wide?204:265,gap=wide?4:5,VH=wide?1080:2416,foot=wide?182:281,w=(W-gap*(C-1))/C,cells=[],N=n||(wide?C*4:15),rows=Math.ceil(N/C);
  for(var i=0;i<N;i++)cells.push([i%C*(w+gap),top+Math.floor(i/C)*(w+gap),w,w]);
  return{W:W,VH:VH,top:top,foot:foot,cells:cells,over:Math.max(0,top+rows*(w+gap)-gap+foot-VH)}}
/* o: {wide,cols,n,im(i),fav(i),sel,count,tab,nav,off,H}. off 는 스크롤, H 를 주면 그만큼 길게 */
function photos(x,o){var G=grid(o.n,o.wide,o.cols),W=G.W,H=o.H||G.VH,off=o.off||0,wd=o.wide;x.imageSmoothingQuality='high';
  x.fillStyle='#fff';x.fillRect(0,0,W,H);x.save();x.beginPath();x.rect(0,G.top,W,H-G.top);x.clip();
  G.cells.forEach(function(c,i){var y=c[1]-off;if(y>H||y+c[3]<0)return;var im=o.im(i),r=wd?4:7;if(im)cover(x,im,c[0],y,c[2],c[3],r);else{x.fillStyle='#e5e5ea';x.beginPath();x.roundRect(c[0],y,c[2],c[3],r);x.fill()}
    if(o.fav&&o.fav(i)){x.save();x.translate(c[0]+c[2]*.05,y+c[3]*.8);x.scale(c[2]*.15/24,c[2]*.15/24);x.fillStyle='#fff';x.fill(HEART);x.restore()}
    if(o.sel===i){x.strokeStyle='#e8457a';x.lineWidth=12;x.strokeRect(c[0]+6,y+6,c[2]-12,c[3]-12)}});x.restore();
  if(wd){text(x,'보관함',38,112,700,71);text(x,o.count,38,168,600,36);circle(x,1716,96,43);bars(x,1716,96,.63);glass(x,1774,53,119,86);text(x,'선택',1833.5,109,500,36,'center')}
  else{text(x,'보관함',47,138,700,102);text(x,o.count,49,218,600,53);circle(x,833,103.5,68);bars(x,833,103,1);glass(x,934,36,199,135);text(x,'선택',1033.5,123,500,56,'center')}
  if(o.nav!==false)wd?tabs(x,706,H-146,.63,351,449,o.tab):tabs(x,62,H-250,1,567,961,o.tab)}
function bars(x,a,b,k){x.strokeStyle=INK;x.lineWidth=5*k;x.lineCap='round';[[34,-18.5],[25.5,0],[18.5,18.5]].forEach(function(q){x.beginPath();x.moveTo(a-q[0]*k,b+q[1]*k);x.lineTo(a+q[0]*k,b+q[1]*k);x.stroke()})}
/* 아래 유리 막대: 보관함·모음 + 떨어져 있는 돋보기. (X,Y) 왼쪽 위, cx 는 돋보기 가운데까지 */
function tabs(x,X,Y,k,w,cx,tab){glass(x,X,Y,w,188*k);glass(x,X+cx-94*k,Y,188*k,188*k);var on=+tab?1:0;
  x.save();x.translate(X,Y);x.scale(k,k);x.fillStyle='rgba(0,0,0,.06)';x.beginPath();pill(x,on?272:13,13,282,162);x.fill();
  var c0=on?INK:BLUE,c1=on?BLUE:INK,f=new Path2D(),h;
  /* 보관함: 겹친 사진 두 장 */
  x.fillStyle=c0;h=new Path2D('M0 12a12 12 0 0 1 12-12h46a12 12 0 0 1 12 9H28a15 15 0 0 0-15 15v28A12 12 0 0 1 0 41z');x.save();x.translate(112,38);x.fill(h);
  f.roundRect(17,14,68,55,13);f.moveTo(47,35);f.arc(40,35,7,0,7,true);f.addPath(new Path2D('M23 60v-4l13-11q3-2.500 6 0l7 6 12-12q3.500-3.500 7 0l11 11v9q0 4-4 4H27q-4 0-4-3z'));x.fill(f,'evenodd');x.restore();
  text(x,'보관함',153,149,500,30,'center',c0);
  x.fillStyle=c1;x.beginPath();x.roundRect(376,54,71,57,11);x.fill();x.beginPath();x.moveTo(385,48.5);x.quadraticCurveTo(386,44,390,44);x.lineTo(433,44);x.quadraticCurveTo(437,44,439,48.5);x.closePath();x.moveTo(391,39);x.quadraticCurveTo(392,35,396,35);x.lineTo(427,35);x.quadraticCurveTo(431,35,433,39);x.closePath();x.fill();
  text(x,'모음',411.5,149,500,30,'center',c1);x.restore();
  x.save();x.translate(X+cx,Y+94*k);x.scale(k,k);x.strokeStyle=INK;x.lineCap='round';x.lineWidth=6.5;x.beginPath();x.arc(-7,-7,24.5,0,7);x.stroke();x.lineWidth=9;x.beginPath();x.moveTo(12,12);x.lineTo(28,28);x.stroke();x.restore()}

/* ── 사진 상세 ── */
var thumbs=new WeakMap();
function small(im){var c=thumbs.get(im);if(!c||!c.width){c=mk(128,128);cover(c.getContext('2d'),im,0,0,128,128,0);thumbs.set(im,c)}return c}
/* 큰 사진이 놓일 자리 */
function rect(im,wide){var W=wide?1920:1179,cy=wide?539:1137,ah=wide?622:1764,w=im.naturalWidth||im.width,h=im.naturalHeight||im.height,k=Math.min(W/w,ah/h);return[(W-w*k)/2,cy-h*k/2,w*k,h*k]}
/* 아래 작은 사진 줄: pos 번째가 가운데에서 넓어짐(넘기는 중이면 소수) */
function strip(x,st,y){var p=st.pos,lo=Math.max(0,Math.floor(p)-13),hi=Math.min(st.n-1,Math.ceil(p)+13),L=[],e=0;if(st.n<1)return;
  for(var i=lo;i<=hi;i++){var f=Math.max(0,1-Math.abs(i-p)),w=60+30*f,m=29*f;e+=m;L.push([i,e,w]);e+=w+m+9}
  var mid=function(i){var q=L[Math.max(0,Math.min(L.length-1,i-lo))];return q[1]+q[2]/2},a=mid(Math.floor(p)),sh=589.5-(a+(mid(Math.ceil(p))-a)*(p-Math.floor(p)));
  L.forEach(function(q){var X=q[1]+sh,im=st.im(q[0]);if(X>1179||X+q[2]<0)return;if(im)cover(x,small(im),X,y,q[2],90,11);else{x.fillStyle='#e5e5ea';x.beginPath();x.roundRect(X,y,q[2],90,11);x.fill()}});
  [[0,46],[1179,1133]].forEach(function(q){var g=x.createLinearGradient(q[0],0,q[1],0);g.addColorStop(0,'#fff');g.addColorStop(.25,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(Math.min(q[0],q[1]),y-2,46,94)})}
/* o: {wide,place,date,time,list:[[사진,옆으로 밀린 정도]],strip} */
function detail(x,o){var wd=o.wide,W=wd?1920:1179,H=wd?1080:2416,T=wd?198:197,B=wd?880:2030,c=W/2,R=wd?1774:1065,by=wd?980:2260;x.imageSmoothingQuality='high';x.fillStyle='#fff';x.fillRect(0,0,W,H);
  x.save();x.beginPath();x.rect(0,T,W,B-T);x.clip();o.list.forEach(function(q){if(!q[0])return;var f=rect(q[0],wd);x.drawImage(q[0],f[0]+q[1]*(W+60),f[1],f[2],f[3])});x.restore();
  if(!wd&&o.strip)strip(x,o.strip,2039);
  x.fillStyle='#e6e6e8';x.fillRect(0,T-1,W,2);x.fillRect(0,wd?879:2156,W,2);
  var t1=o.place||o.date,t2=o.place?[o.date,o.time].filter(Boolean).join('  '):o.time;font(x,600,52);var tw=x.measureText(t1).width;font(x,500,41);tw=Math.min(wd?1200:740,Math.max(482,Math.max(tw,x.measureText(t2).width)+166));
  glass(x,c-tw/2,22,tw,162);x.save();x.beginPath();x.rect(c-tw/2+40,0,tw-80,T);x.clip();text(x,t1,c,t2?96:120,600,52,'center');if(t2)text(x,t2,c,150,500,41,'center');x.restore();
  circle(x,114,103,67);line(x,'M123 76 94 103l29 28',9);circle(x,R,103,67);x.fillStyle=INK;[-26,0,26].forEach(function(d){x.beginPath();x.arc(R+d,103,7,0,7);x.fill()});
  var X1=wd?146:156,X2=wd?1773:1023,d=c-589.5,y=by-2260;circle(x,X1,by,73);line(x,'M142 2242h-6q-11 0-11 11v31q0 11 11 11h39q11 0 11-11v-31q0-11-11-11h-6M155.500 2265v-45M141 2232l14.500-14 14.500 14',7,X1-156,y);
  glass(x,c-254,by-73,508,146);line(x,'M421 2290c-22-16-35-29-35-45 0-23 27-25 35-6 8-19 35-17 35 6 0 16-13 29-35 45z',7,d,y);
  line(x,'M625 2260a35 35 0 1 1-70 0 35 35 0 1 1 70 0M582 2256h7v22M579 2278h20',7,d-.5,y);x.fillStyle=INK;x.beginPath();x.arc(d+588.5,y+2243,5,0,7);x.fill();
  line(x,'M724 2237h37M781 2237h11M724 2260h11M755 2260h37M724 2283h37M781 2283h11',7,d,y);x.strokeStyle=INK;x.lineWidth=6;[[761,2230],[735,2253],[761,2276]].forEach(function(q){x.beginPath();x.roundRect(d+q[0],y+q[1],20,14,7);x.stroke()});
  circle(x,X2,by,73);line(x,'M991 2232h64M1010 2231v-7q0-5 5-5h16q5 0 5 5v7M998 2234l3.500 53q.7 8 8.500 8h26q7.800 0 8.500-8l3.500-53M1011.500 2248l1.500 31M1023 2248v31M1034.500 2248l-1.500 31',7,X2-1023,y)}
/* 사진 상세의 사진이 보관함에도 있으면 몇 번째인지 */
function find(im,L){var px=function(m){var c=mk(8,8),g=c.getContext('2d');g.drawImage(small2(m),0,0,8,8);return g.getImageData(0,0,8,8).data},small2=function(m){var c=mk(64,64);c.getContext('2d').drawImage(m,0,0,64,64);return c},a=px(im),best=-1,lo=12;L.forEach(function(m,n){if(!m)return;var b=px(m),s=0;for(var i=0;i<256;i++)s+=Math.abs(a[i]-b[i]);s/=192;if(s<lo){lo=s;best=n}});return best}
var fonts=function(){return document.fonts?Promise.race([Promise.all([500,600,700].map(function(w){return document.fonts.load(w+' 40px Pretendard','보관함 선택 모음 1')})).catch(function(){}),new Promise(function(r){setTimeout(r,2500)})]):Promise.resolve()};
window.GAL={photos:photos,grid:grid,detail:detail,rect:rect,find:find,fonts:fonts,glass:glass,
  canvas:function(c,W,H,s){var w=Math.round(W*s),h=Math.round(H*s);if(c.width!==w||c.height!==h){c.width=w;c.height=h}var x=c.getContext('2d');x.setTransform(s,0,0,s,0,0);return x}};
})();

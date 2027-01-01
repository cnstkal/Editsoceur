/* 미리보기: 확대·이동·비교. 화면 크기만큼만 계산하므로 큰 사진도 바로 움직인다. 원본 그림은 읽기만 한다. */
(function(){
var CM=window.CM,clamp=CM.clamp,BG=[.9,.9,.9];
CM.View=function(cv,onZoom){
  var me=this,z=0,px=.5,py=.5,sp=.5,raf=0,k=null,bm=null,im=null,small=null,ptr={},act=null;
  me.mode='after';me.hold=false;me.gpu=null;
  try{me.gpu=new CM.GPU(cv)}catch(e){console.warn('GPU 를 쓸 수 없어 CPU 로 그립니다:',e.message);var c2=document.createElement('canvas');cv.replaceWith(c2);c2.id=cv.id;c2.setAttribute('role','img');c2.setAttribute('aria-label','사진 미리보기');cv=c2;me.ctx=cv.getContext('2d')}
  me.cv=cv;
  cv.addEventListener('webglcontextlost',function(e){e.preventDefault()});
  cv.addEventListener('webglcontextrestored',function(){me.gpu=new CM.GPU(cv);if(im){me.gpu.image(im.tex,true);if(k)me.gpu.recipe(k,bm);draw()}});
  function size(){var r=cv.parentNode.getBoundingClientRect(),d=Math.min(me.gpu?3:1.5,window.devicePixelRatio||1),w=Math.max(1,Math.round(r.width*d)),h=Math.max(1,Math.round(r.height*d));if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}me.d=d}
  function area(){return me.mode==='side'?(cv.width>cv.height?[cv.width/2,cv.height]:[cv.width,cv.height/2]):[cv.width,cv.height]}
  function fit(){var a=area(),p=10*me.d;return Math.min((a[0]-p*2)/im.w,(a[1]-p*2)/im.h)}
  function geo(){var a=area(),f=fit(),s=z||f,w=im.w*s,h=im.h*s;
    px=w<=a[0]?.5:clamp(px,a[0]/2/w,1-a[0]/2/w);py=h<=a[1]?.5:clamp(py,a[1]/2/h,1-a[1]/2/h);
    return {s:s,x:a[0]/2-px*w,y:a[1]/2-py*h,a:a,f:f}}
  /* src: {w,h,tex(그림), small(ImageData)} */
  me.load=function(o){im=o;small=null;z=0;px=py=.5;if(me.gpu)me.gpu.image(o.tex,true);else{var s=Math.min(1,1100/Math.max(o.w,o.h)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(o.w*s));c.height=Math.max(1,Math.round(o.h*s));var g=c.getContext('2d',{willReadFrequently:true});g.imageSmoothingQuality='high';g.drawImage(o.tex,0,0,c.width,c.height);small={o:c,d:g.getImageData(0,0,c.width,c.height),r:document.createElement('canvas')};small.r.width=c.width;small.r.height=c.height}me.draw()};
  me.recipe=function(x){k=x;bm=im?CM.bloomMap(im.small,k):null;if(me.gpu)me.gpu.recipe(k,bm);else if(small)small.dirty=1;me.draw()};
  me.draw=function(){if(!raf)raf=requestAnimationFrame(function(){raf=0;draw()})};
  function draw(){
    size();if(!im)return;var g=geo(),W=cv.width,H=cv.height,o={w:im.w,h:im.h,x:g.x,y:g.y,s:g.s,bg:BG,orig:me.hold},line=null;
    if(me.gpu){
      if(me.mode==='side'){var v=W>H;me.gpu.draw(Object.assign({},o,{orig:true,clip:v?[0,0,W/2|0,H]:[0,0,W,H/2|0]}));o.x+=v?W/2:0;o.y+=v?0:H/2;me.gpu.draw(Object.assign({},o,{clip:v?[W/2|0,0,W-(W/2|0),H]:[0,H/2|0,W,H-(H/2|0)]}))}
      else{if(me.mode==='split')o.split=line=split(g);me.gpu.draw(o)}
    }else if(small){
      if(small.dirty&&k){small.r.getContext('2d').putImageData(CM.processData(small.d,k,bm),0,0);small.dirty=0}
      var c=me.ctx;c.fillStyle='#e6e6e6';c.fillRect(0,0,W,H);var put=function(q,x,y,cl){c.save();c.beginPath();c.rect.apply(c,cl);c.clip();c.drawImage(q,x,y,im.w*g.s,im.h*g.s);c.restore()};
      if(me.mode==='side'){var v2=W>H;put(small.o,g.x,g.y,v2?[0,0,W/2,H]:[0,0,W,H/2]);put(me.hold?small.o:small.r,g.x+(v2?W/2:0),g.y+(v2?0:H/2),v2?[W/2,0,W/2,H]:[0,H/2,W,H/2])}
      else{put(me.hold?small.o:small.r,g.x,g.y,[0,0,W,H]);if(me.mode==='split'){line=split(g);put(small.o,g.x,g.y,[0,0,line,H])}}
    }
    me.onDraw&&me.onDraw({line:line==null?null:line/me.d,y0:Math.max(0,g.y)/me.d,y1:Math.min(H,g.y+im.h*g.s)/me.d,side:me.mode==='side',vert:W>H});
    cv.classList.toggle('z',!!z);/* 확대했을 때만 손가락 이동을 사진이 가져감. 아니면 화면 스크롤 */
    onZoom(Math.round(g.s*100),!z);
  }
  function split(g){var a=Math.max(0,g.x),b=Math.min(cv.width,g.x+im.w*g.s);return a+(b-a)*sp}
  me.zoom=function(f,cx,cy){if(!im)return;var g=geo(),n=clamp(g.s*f,Math.min(g.f,1)*.5,16);
    if(cx==null){cx=g.a[0]/2;cy=g.a[1]/2}else if(me.mode==='side'){if(cv.width>cv.height)cx%=cv.width/2;else cy%=cv.height/2}
    var ix=(cx-g.x)/g.s,iy=(cy-g.y)/g.s;z=n;px=(ix*n-(cx-g.a[0]/2))/(im.w*n);py=(iy*n-(cy-g.a[1]/2))/(im.h*n);if(Math.abs(n/g.f-1)<.02&&f<1){z=0}me.draw()};
  me.fit=function(){z=0;px=py=.5;me.draw()};
  me.setMode=function(m){me.mode=m;me.draw()};
  me.nudge=function(d){sp=clamp(sp+d,0,1);me.draw()};
  function pos(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)*me.d,(e.clientY-r.top)*me.d]}
  cv.addEventListener('pointerdown',function(e){if(!im)return;e.preventDefault();cv.setPointerCapture(e.pointerId);ptr[e.pointerId]=pos(e);var n=Object.keys(ptr).length,p=ptr[e.pointerId];
    if(n===1)act=me.mode==='split'&&(Math.abs(p[0]-split(geo()))<30*me.d||!z)?'split':'pan';else act='pinch';if(act==='split')mv(p)});
  function mv(p){var g=geo(),a=Math.max(0,g.x),b=Math.min(cv.width,g.x+im.w*g.s);sp=clamp((p[0]-a)/(b-a),0,1);me.draw()}
  cv.addEventListener('pointermove',function(e){var o=ptr[e.pointerId];if(!o)return;var p=pos(e),ks=Object.keys(ptr);
    if(act==='split')mv(p);
    else if(act==='pan'){var g=geo();px-=(p[0]-o[0])/(im.w*g.s);py-=(p[1]-o[1])/(im.h*g.s);me.draw()}
    else if(ks.length>1){var q=ptr[ks.find(function(i){return i!==String(e.pointerId)})],d0=Math.hypot(o[0]-q[0],o[1]-q[1]),d1=Math.hypot(p[0]-q[0],p[1]-q[1]);g=geo();px-=(p[0]-o[0])/2/(im.w*g.s);py-=(p[1]-o[1])/2/(im.h*g.s);if(d0>5)me.zoom(d1/d0,(p[0]+q[0])/2,(p[1]+q[1])/2)}
    ptr[e.pointerId]=p});
  ['pointerup','pointercancel'].forEach(function(t){cv.addEventListener(t,function(e){delete ptr[e.pointerId];act=Object.keys(ptr).length?'pan':null})});
  cv.addEventListener('wheel',function(e){if(!im)return;e.preventDefault();var p=pos(e);me.zoom(Math.exp(-clamp(e.deltaY*(e.deltaMode?16:1),-120,120)*.0025),p[0],p[1])},{passive:false});
  new ResizeObserver(function(){me.draw()}).observe(cv.parentNode);
};
})();

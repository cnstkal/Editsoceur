/* 일정 완료 애니메이션: 날짜가 빠른 일정부터 취소선이 그어지고 흐려짐 + 영상 저장 */
(function(){
var $=function(i){return document.getElementById(i)},FPS=30,LEAD=.6,DRAW=.45,STEP=.7,TAIL=1.6;
var SPEEDS=[['느리게',1.35],['보통',1],['빠르게',.7]];
function loadMuxer(){
 if(window.Mp4Muxer)return Promise.resolve();
 return new Promise(function(ok,no){var sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.5/build/mp4-muxer.min.js';
  sc.onload=ok;sc.onerror=function(){sc.remove();no(new Error('muxer'))};document.head.appendChild(sc)});
}
/* 프리뷰를 한 번 캡처하고 일정 막대 위치(날짜순 = DOM 순서)를 기록 */
function snapshot(){
 var cap=$('cap'),cls=cap.className,t=cap.style.transform,tall=cap.classList.contains('tall');
 var W=tall?393:874,H=tall?852:491.625,w=tall?1772:3840,h=tall?3840:2160;
 return (document.fonts?document.fonts.ready:Promise.resolve()).then(function(){
  cap.classList.remove('tp','bgonly');cap.style.transform='none';
  var o=cap.getBoundingClientRect();
  var items=[].map.call(cap.querySelectorAll('.ev'),function(n){var r=n.getBoundingClientRect();
   return{x:r.left-o.left,y:r.top-o.top,w:r.width,h:r.height,round:parseFloat(getComputedStyle(n).borderTopLeftRadius)||0}});
  var opt={width:W,height:H,canvasWidth:w,canvasHeight:h,pixelRatio:1,cacheBust:true};
  /* 사파리는 첫 캡처에서 글꼴이 빠질 수 있어 한 번 미리 그림 */
  return htmlToImage.toCanvas(cap,opt).then(function(){return htmlToImage.toCanvas(cap,opt)})
   .then(function(img){return{img:img,items:items,w:w,h:h,k:w/W,tall:tall}});
 }).finally(function(){cap.className=cls;cap.style.transform=t});
}
function clamp(v){return v<0?0:v>1?1:v}
function draw(g,s,time){
 g.setTransform(1,0,0,1,0,0);g.drawImage(s.img,0,0,s.w,s.h);g.setTransform(s.k,0,0,s.k,0,0);
 s.items.forEach(function(it,i){
  var p=clamp((time-LEAD-i*STEP)/DRAW);if(!p)return;
  var e=1-Math.pow(1-p,3),fade=clamp((time-LEAD-i*STEP-DRAW*.6)/.35);
  /* 끝난 일정: 흰 막을 덮어 흐리게 */
  g.fillStyle='rgba(255,255,255,'+(.45*fade)+')';g.beginPath();
  var x=it.x-.5,y=it.y-.5,w=it.w+1,h=it.h+1,r=Math.min(it.round,h/2);
  g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.fill();
  g.strokeStyle='#48484a';g.lineWidth=s.tall?1.8:1.6;g.lineCap='round';g.beginPath();
  var mid=Math.round(it.y+it.h/2)+.5;g.moveTo(it.x-2,mid);g.lineTo(it.x-2+(it.w+4)*e,mid);g.stroke();
 });
}
function open(s){
 var box=document.createElement('div');box.className='an';
 box.innerHTML='<div class="an-box" role="dialog" aria-modal="true" aria-label="애니메이션"><canvas></canvas><div class="an-speed">'+
  SPEEDS.map(function(v,i){return'<button type="button" data-s="'+i+'"'+(i===1?' class="on"':'')+'>'+v[0]+'</button>'}).join('')+
  '</div><div class="an-info" aria-live="polite"></div><div class="an-acts"><button type="button" class="an-close">닫기</button><button type="button" class="an-replay">다시 보기</button><button type="button" class="an-save">영상 저장</button></div></div>';
 document.body.appendChild(box);
 var q=function(c){return box.querySelector(c)},cv=q('canvas'),g=cv.getContext('2d'),speed=1,raf=0,rec=null,dead=false,saved='';
 cv.width=s.w;cv.height=s.h;
 var total=LEAD+Math.max(0,s.items.length-1)*STEP+DRAW+TAIL;
 function play(done){
  cancelAnimationFrame(raf);var start=null;
  (function tick(now){
   if(dead)return;
   if(now!==undefined&&start===null)start=now;
   var el=start===null?0:(now-start)/1000/speed;draw(g,s,Math.min(el,total));
   if(el<total)raf=requestAnimationFrame(tick);else if(done)done();
  })();
 }
 function lock(v){[].forEach.call(box.querySelectorAll('button:not(.an-close)'),function(b){b.disabled=v})}
 function fail(t){lock(false);q('.an-info').textContent=t}
 function done(blob){
  var a=document.createElement('a');a.href=URL.createObjectURL(blob);
  a.download='calendar-'+(s.tall?'iphone':'16x9')+'-anim-'+Date.now()+(blob.type.indexOf('mp4')>=0?'.mp4':'.webm');
  document.body.appendChild(a);a.spvDone=1;a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},60000);
  lock(false);q('.an-info').textContent='저장했어요. ('+saved+')';
 }
 /* 1순위: WebCodecs MP4 (프레임을 하나씩 인코딩해서 끊김 없음, 4K 우선) */
 function save(){
  cancelAnimationFrame(raf);lock(true);q('.an-info').textContent='고화질 영상 만드는 중…';
  encode().then(function(b){if(!dead)done(b)}).catch(function(){if(!dead)record()});
 }
 function encode(){
  if(!window.VideoEncoder||!window.VideoFrame)return Promise.reject(new Error('no webcodecs'));
  var half=function(v){return Math.round(v/4)*2};
  var tiers=[{w:s.w,h:s.h,br:40000000,codecs:['avc1.640034','avc1.640033']},{w:half(s.w),h:half(s.h),br:20000000,codecs:['avc1.640028','avc1.4d0028']}];
  return tiers.reduce(function(p,t){return p.then(function(found){
   if(found)return found;
   return Promise.all(t.codecs.map(function(c){
    var want={codec:c,width:t.w,height:t.h,bitrate:t.br,framerate:FPS,avc:{format:'avc'},latencyMode:'quality'};
    return VideoEncoder.isConfigSupported(want).then(function(r){return r.supported?{t:t,cfg:r.config}:null},function(){return null});
   })).then(function(r){return r.filter(Boolean)[0]||null});
  })},Promise.resolve(null)).then(function(found){
   if(!found)throw new Error('no h264');
   return loadMuxer().then(function(){
    var w=found.t.w,h=found.t.h,small=null;
    if(w!==cv.width){small=document.createElement('canvas');small.width=w;small.height=h}
    var mux=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:w,height:h,frameRate:FPS},fastStart:'in-memory'});
    var err=null,enc=new VideoEncoder({output:function(c,m){mux.addVideoChunk(c,m)},error:function(e){err=e}});
    enc.configure(found.cfg);
    var sp=speed,n=Math.ceil(total*sp*FPS),i=0;saved=w+'×'+h;
    return new Promise(function(ok,no){(function step(){
     try{
      if(err)throw err;
      if(dead){enc.close();return no(new Error('cancel'))}
      while(i<n&&enc.encodeQueueSize<8){
       draw(g,s,i/FPS/sp);if(small)small.getContext('2d').drawImage(cv,0,0,w,h);
       var f=new VideoFrame(small||cv,{timestamp:Math.round(i*1e6/FPS),duration:Math.round(1e6/FPS)});
       enc.encode(f,{keyFrame:i%(FPS*2)===0});f.close();i++;
      }
      q('.an-info').textContent='고화질 영상 만드는 중… '+Math.round(i/n*100)+'%';
      if(i<n)return setTimeout(step,0);
      enc.flush().then(function(){if(err)throw err;enc.close();mux.finalize();ok(new Blob([mux.target.buffer],{type:'video/mp4'}))}).catch(no);
     }catch(e){no(e)}
    })()});
   });
  });
 }
 /* 2순위: 화면 녹화 방식 (같은 해상도, 높은 비트레이트) */
 function record(){
  var type=window.MediaRecorder&&cv.captureStream&&['video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9','video/webm'].filter(function(t){return MediaRecorder.isTypeSupported(t)})[0];
  if(!type)return fail('이 브라우저는 영상 저장을 지원하지 않아요.');
  q('.an-info').textContent='영상 녹화 중… 화면을 그대로 두세요.';saved=s.w+'×'+s.h;
  draw(g,s,0);var parts=[],stream=cv.captureStream(FPS);
  rec=new MediaRecorder(stream,{mimeType:type,videoBitsPerSecond:40000000});
  rec.ondataavailable=function(e){if(e.data.size)parts.push(e.data)};
  rec.onstop=function(){stream.getTracks().forEach(function(t){t.stop()});rec=null;if(!dead)done(new Blob(parts,{type:type.split(';')[0]}))};
  rec.start();play(function(){setTimeout(function(){if(rec)rec.stop()},150)});
 }
 function close(){dead=true;cancelAnimationFrame(raf);if(rec)rec.stop();removeEventListener('keydown',key);box.remove()}
 function key(e){if(e.key==='Escape')close()}
 addEventListener('keydown',key);
 q('.an-close').onclick=close;q('.an-replay').onclick=function(){play()};q('.an-save').onclick=save;
 q('.an-speed').onclick=function(e){var b=e.target.closest('button');if(!b)return;speed=SPEEDS[+b.dataset.s][1];
  [].forEach.call(this.children,function(c){c.classList.toggle('on',c===b)});play()};
 if(!s.items.length)q('.an-info').textContent='보이는 달에 일정이 없어요. 일정 탭에서 추가해 주세요.';
 play();
}
$('anim').onclick=function(){var b=this;b.disabled=true;b.textContent='준비 중...';
 snapshot().then(open).catch(function(){alert('애니메이션을 만들지 못했어요.')}).then(function(){b.disabled=false;b.textContent='애니메이션'})};
})();

/* SNET 메신저 애니메이션(카카오톡 16:9와 같은 미리보기 창): 메시지가 정해진 간격마다 하나씩 '띡띡' 쌓임 + 영상 저장 */
(function(){
var $=function(i){return document.getElementById(i)};
var SPEEDS=[['느리게',1.5],['보통',0.9],['빠르게',0.6]]; // 메시지 사이 간격(초)
var LEAD=0.7,TAIL=2.2,FPS=30;                 // 첫 메시지 전 / 마지막 뒤 멈춤(초), 영상 프레임
var MUXER='https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.5/build/mp4-muxer.min.js';
function rows(){return [].slice.call(document.querySelectorAll('#vMsgs .sn-row'))}
function show(k){ // 앞에서 k개 메시지만 보이기 (이름·프로필 묶음은 안에 보이는 메시지가 있을 때만)
 rows().forEach(function(r,i){r.style.display=i<k?'':'none'});
 [].forEach.call($('vMsgs').children,function(g){var any=[].some.call(g.querySelectorAll('.sn-row'),function(r){return r.style.display!=='none'});g.style.display=any?'':'none'});
 setPreview(k);
}
function showAll(){rows().forEach(function(r){r.style.display=''});[].forEach.call($('vMsgs').children,function(g){g.style.display=''});setPreview(-1)}
/* 왼쪽 목록에서 지금 열린 방의 미리보기·시간을 마지막으로 보인 메시지 기준으로 바꾸기 */
var orig=null;
function setPreview(k){
 var it=document.querySelector('#vList .sn-item.on');if(!it)return;
 var pv=it.querySelector('.sn-it span'),tm=it.querySelector('.sn-ir span');if(!pv)return;
 if(k<0){if(orig){pv.textContent=orig.p;if(tm)tm.textContent=orig.t}orig=null;return}
 if(!orig)orig={p:pv.textContent,t:tm?tm.textContent:''};
 if(k===0){pv.textContent=orig.p;if(tm)tm.textContent=orig.t;return}
 var rs=rows(),r=rs[k-1],f=r.querySelector('.sn-file b'),b=r.querySelector('.sn-b'),txt=f?'[파일] '+f.textContent:(b?b.textContent:''),t='';
 txt=txt.replace(/\s*\n\s*/g,' ');
 for(var i=k-1;i>=0&&!t;i--){var e=rs[i].querySelector('.sn-t');if(e)t=e.textContent.trim()}
 if(!$('vInfo').classList.contains('solo')){var g=r.closest('.sn-g'),gn=g&&g.querySelector('.sn-gn');if(gn)txt=gn.textContent+': '+txt}
 pv.textContent=txt;if(tm&&t)tm.textContent=t;
}
/* 메시지 0개 ~ n개 상태를 한 장씩 캡처 */
function shots(n,set){
 var sn=$('sn'),old=sn.style.transform,out=[],k=0;
 if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
 sn.style.transform='none';sn.classList.add('exporting');
 function done(){sn.style.transform=old;sn.classList.remove('exporting');showAll()}
 return new Promise(function(ok,no){
  (function next(){
   if(k>n){done();ok(out);return}
   show(k);set(k,n);meta[k]=measure();
   html2canvas(sn,{scale:2,backgroundColor:'#ffffff',useCORS:true,width:1672,height:941,logging:false}).then(function(c){out.push(c);k++;next()}).catch(function(e){done();no(e)});
  })();
 });
}
/* 새 말이 나올 때 대화가 부드럽게 밀려 올라감(프롬 16:9 와 같은 모션) */
var meta=[],mix=null;
function measure(){var sn=$('sn').getBoundingClientRect(),m=$('vMsgs'),r=m.getBoundingClientRect(),all=[].filter.call(m.children,function(e){return e.offsetHeight});
 return{x:(r.left-sn.left)*2,y:(r.top-sn.top)*2,w:r.width*2,h:r.height*2,c:all.length?(all[all.length-1].getBoundingClientRect().bottom-all[0].getBoundingClientRect().top)*2:0}}
function frame(caps,n,d,t){var k=frameAt(t,n,d),x=k?(t-LEAD-(k-1)*d)/0.5:1;if(x>=1)return caps[k];
 var e=1-Math.pow(1-Math.max(0,x),3),a=meta[k-1],b=meta[k],dl=Math.max(0,b.c-a.c),pad=40,nh=Math.min(b.h,dl+pad);
 if(!mix){mix=document.createElement('canvas')}if(mix.width!==caps[k].width){mix.width=caps[k].width;mix.height=caps[k].height}
 var g=mix.getContext('2d');g.drawImage(caps[k],0,0);g.save();g.beginPath();g.rect(b.x,b.y,b.w,b.h);g.clip();g.fillStyle='#fff';g.fillRect(b.x,b.y,b.w,b.h);
 g.drawImage(caps[k-1],b.x,b.y,b.w,b.h,b.x,b.y-dl*e,b.w,b.h);
 g.globalAlpha=e;g.drawImage(caps[k],b.x,b.y+b.h-nh,b.w,nh-pad,b.x,b.y+b.h-nh+dl*(1-e),b.w,nh-pad);g.restore();return mix}
function frameAt(t,n,d){if(t<LEAD)return 0;return Math.min(n,1+Math.floor((t-LEAD)/d))}
function total(n,d){return LEAD+(n-1)*d+TAIL}
function loadMuxer(){if(window.Mp4Muxer)return Promise.resolve();return new Promise(function(ok,no){var s=document.createElement('script');s.src=MUXER;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
function pick(w,h){
 var tries=[{w:w,h:h,br:20000000,c:['avc1.640033','avc1.640034']},{w:1920,h:1080,br:12000000,c:['avc1.640028','avc1.4d0028','avc1.42e028']}],list=[];
 tries.forEach(function(t){t.c.forEach(function(c){list.push({t:t,c:c})})});
 return list.reduce(function(p,x){return p.then(function(f){if(f)return f;return VideoEncoder.isConfigSupported({codec:x.c,width:x.t.w,height:x.t.h,bitrate:x.t.br,framerate:FPS}).then(function(r){return r.supported?{w:x.t.w,h:x.t.h,cfg:r.config}:null},function(){return null})})},Promise.resolve(null));
}
function toMp4(caps,n,d,prog,live){
 if(!(window.VideoEncoder&&window.VideoFrame))return Promise.reject(new Error('codec'));
 return loadMuxer().then(function(){return pick(caps[0].width&~1,caps[0].height&~1)}).then(function(p){
  if(!p)throw new Error('codec');
  var cv=document.createElement('canvas');cv.width=p.w;cv.height=p.h;var g=cv.getContext('2d');
  var mux=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:p.w,height:p.h,frameRate:FPS},fastStart:'in-memory'});
  var err=null,enc=new VideoEncoder({output:function(c,m){mux.addVideoChunk(c,m)},error:function(e){err=e}});
  enc.configure(p.cfg);
  var all=Math.ceil(total(n,d)*FPS),i=0;
  return new Promise(function(ok,no){
   (function loop(){
    if(err){no(err);return}
    if(!live()){no(new Error('closed'));return}
    if(enc.encodeQueueSize>8){setTimeout(loop,10);return}
    if(i>=all){enc.flush().then(function(){if(err)throw err;enc.close();mux.finalize();ok(new Blob([mux.target.buffer],{type:'video/mp4'}))}).catch(no);return}
    var k=frameAt(i/FPS,n,d);
    g.drawImage(frame(caps,n,d,i/FPS),0,0,p.w,p.h);
    var f=new VideoFrame(cv,{timestamp:Math.round(i*1e6/FPS),duration:Math.round(1e6/FPS)});
    enc.encode(f,{keyFrame:i%(FPS*2)===0||(i>0&&k!==frameAt((i-1)/FPS,n,d))});f.close();i++;
    if(i%FPS===0)prog(i/all);
    loop();
   })();
  });
 });
}
function toWebm(caps,n,d,prog,live){ // 영상 인코더가 없는 브라우저: 실제 시간으로 녹화
 var cv=document.createElement('canvas');cv.width=1920;cv.height=1080;var g=cv.getContext('2d');
 var type=['video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9','video/webm'].filter(function(t){return window.MediaRecorder&&MediaRecorder.isTypeSupported(t)})[0];
 if(!type||!cv.captureStream)return Promise.reject(new Error('unsupported'));
 var rec=new MediaRecorder(cv.captureStream(FPS),{mimeType:type,videoBitsPerSecond:12000000}),parts=[],t0=0,T=total(n,d);
 rec.ondataavailable=function(e){if(e.data.size)parts.push(e.data)};
 return new Promise(function(ok,no){
  rec.onstop=function(){live()?ok(new Blob(parts,{type:type.split(';')[0]})):no(new Error('closed'))};
  g.drawImage(caps[0],0,0,1920,1080);rec.start();t0=performance.now();
  (function tick(){var t=(performance.now()-t0)/1000;g.drawImage(frame(caps,n,d,t),0,0,1920,1080);prog(Math.min(1,t/T));if(t<T&&live())requestAnimationFrame(tick);else rec.stop()})();
 });
}
function download(blob){
 var a=document.createElement('a'),d=new Date(),p2=function(x){return(x<10?'0':'')+x};
 a.download='snet-chat-16x9-anim-'+d.getFullYear()+p2(d.getMonth()+1)+p2(d.getDate())+'-'+p2(d.getHours())+p2(d.getMinutes())+p2(d.getSeconds())+(/mp4/.test(blob.type)?'.mp4':'.webm');
 a.href=URL.createObjectURL(blob);document.body.appendChild(a);a.spvDone=1;a.click();a.remove();
 setTimeout(function(){URL.revokeObjectURL(a.href)},60000);
}

/* ----- 미리보기 창 (카카오톡 16:9와 같은 모양) ----- */
function open(caps,n){
 var box=document.createElement('div');box.className='an';
 box.innerHTML='<div class="an-box" role="dialog" aria-modal="true" aria-label="애니메이션 미리보기"><canvas width="'+caps[0].width+'" height="'+caps[0].height+'"></canvas>'+
  '<div class="an-speed">'+SPEEDS.map(function(v,i){return '<button type="button" data-s="'+i+'"'+(i===1?' class="on"':'')+'>'+v[0]+'</button>'}).join('')+'</div>'+
  '<div class="an-info" aria-live="polite"></div><div class="an-acts"><button type="button" class="an-close">닫기</button><button type="button" class="an-replay">다시 보기</button><button type="button" class="an-save">영상 저장</button></div></div>';
 document.body.appendChild(box);
 var q=function(c){return box.querySelector(c)},cv=q('canvas'),g=cv.getContext('2d');cv.style.background='#ffffff';
 var d=SPEEDS[1][1],raf=0,alive=true,busy=false;
 function info(){q('.an-info').textContent='영상 길이 약 '+Math.round(total(n,d))+'초 · '+cv.width+'×'+cv.height}
 function play(){
  cancelAnimationFrame(raf);info();var t0=null,T=total(n,d);
  raf=requestAnimationFrame(function step(now){if(t0===null)t0=now;var t=(now-t0)/1000;g.drawImage(frame(caps,n,d,Math.min(t,T)),0,0);if(t<T)raf=requestAnimationFrame(step)});
 }
 function lock(on){busy=on;[].forEach.call(box.querySelectorAll('button:not(.an-close)'),function(b){b.disabled=on})}
 function close(){alive=false;cancelAnimationFrame(raf);document.removeEventListener('keydown',key);box.remove()}
 function key(e){if(e.key==='Escape')close()}
 document.addEventListener('keydown',key);
 q('.an-close').onclick=close;
 q('.an-replay').onclick=play;
 q('.an-speed').onclick=function(e){var b=e.target.closest('[data-s]');if(!b||busy)return;d=SPEEDS[+b.dataset.s][1];[].forEach.call(this.children,function(c){c.classList.toggle('on',c===b)});play()};
 q('.an-save').onclick=function(){
  cancelAnimationFrame(raf);lock(true);
  var live=function(){return alive},prog=function(p){q('.an-info').textContent='영상 만드는 중... '+Math.floor(p*100)+'% (창을 닫지 마세요)'};
  prog(0);
  toMp4(caps,n,d,prog,live).catch(function(e){if(!alive)throw e;return toWebm(caps,n,d,prog,live)})
   .then(function(bl){if(!alive)return;download(bl);q('.an-info').textContent='저장 완료!'})
   .catch(function(){if(alive)q('.an-info').textContent='이 브라우저에서는 영상 저장에 실패했어요. 최신 크롬이나 사파리에서 다시 시도해 주세요.'})
   .then(function(){if(alive)lock(false)});
 };
 play();
}

var btn=$('anim');
btn.onclick=function(){
 var n=rows().length;if(!n){alert('먼저 메시지를 추가해 주세요.');return}
 var b=this,label=b.textContent;b.disabled=true;
 shots(n,function(k,n){b.textContent='준비 중... '+k+'/'+n}).then(function(caps){open(caps,n)})
  .catch(function(e){console.error(e);alert('애니메이션을 준비하지 못했습니다.')})
  .then(function(){b.disabled=false;b.textContent=label});
};
})();

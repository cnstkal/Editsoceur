/* SNET 메신저 애니메이션: 입력한 메시지가 정해진 간격마다 하나씩 '띡띡' 쌓이는 미리 재생 + MP4 저장 */
(function(){
var $=function(i){return document.getElementById(i)};
var GAP={fast:0.45,normal:0.9,slow:1.5};   // 메시지 사이 간격(초)
var LEAD=0.7,TAIL=2.2,FPS=15;                 // 첫 메시지 전 / 마지막 뒤 멈춤(초), 영상 프레임
var MUXER='https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.5/build/mp4-muxer.min.js';
var busy=false,timer=null;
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
function gap(){return GAP[$('animSpeed').value]||GAP.normal}
function lock(on){busy=on;$('animSave').disabled=on;$('animPlay').disabled=on&&!timer}

/* 미리 재생 */
function stopPlay(){clearTimeout(timer);timer=null;showAll();$('animPlay').textContent='미리 재생';lock(false)}
$('animPlay').onclick=function(){
 if(timer){stopPlay();return}
 var n=rows().length,k=0,d=gap();if(!n)return;
 lock(true);this.textContent='멈춤';this.disabled=false;show(0);
 function step(){k++;show(k);timer=setTimeout(k<n?step:stopPlay,(k<n?d:TAIL)*1000)}
 timer=setTimeout(step,LEAD*1000);
};

/* 영상 저장 */
function loadMuxer(){if(window.Mp4Muxer)return Promise.resolve();return new Promise(function(ok,no){var s=document.createElement('script');s.src=MUXER;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
function shots(n,set){ // 메시지 0개 ~ n개 상태를 한 장씩 캡처
 var sn=$('sn'),old=sn.style.transform,out=[],k=0;
 if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
 sn.style.transform='none';sn.classList.add('exporting');
 function done(){sn.style.transform=old;sn.classList.remove('exporting');showAll()}
 return new Promise(function(ok,no){
  (function next(){
   if(k>n){done();ok(out);return}
   show(k);set('준비 중 '+k+'/'+n);
   html2canvas(sn,{scale:2,backgroundColor:'#0b111a',useCORS:true,width:1672,height:941,logging:false}).then(function(c){out.push(c);k++;next()}).catch(function(e){done();no(e)});
  })();
 });
}
function pick(){ // 이 브라우저에서 되는 크기·코덱 고르기
 var tries=[{w:3344,h:1882,br:20000000,c:['avc1.640033','avc1.640034']},{w:1920,h:1080,br:12000000,c:['avc1.640028','avc1.4d0028','avc1.42e028']}],list=[];
 tries.forEach(function(t){t.c.forEach(function(c){list.push({t:t,c:c})})});
 return list.reduce(function(p,x){return p.then(function(f){if(f)return f;return VideoEncoder.isConfigSupported({codec:x.c,width:x.t.w,height:x.t.h,bitrate:x.t.br,framerate:FPS}).then(function(r){return r.supported?{w:x.t.w,h:x.t.h,cfg:r.config}:null},function(){return null})})},Promise.resolve(null));
}
function frameAt(i,n,d){var t=i/FPS;if(t<LEAD)return 0;return Math.min(n,1+Math.floor((t-LEAD)/d))}
function toMp4(caps,n,d,set){
 return loadMuxer().then(pick).then(function(p){
  if(!p)throw new Error('codec');
  var cv=document.createElement('canvas');cv.width=p.w;cv.height=p.h;var g=cv.getContext('2d');
  var mux=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:p.w,height:p.h,frameRate:FPS},fastStart:'in-memory'});
  var err=null,enc=new VideoEncoder({output:function(c,m){mux.addVideoChunk(c,m)},error:function(e){err=e}});
  enc.configure(p.cfg);
  var total=Math.ceil((LEAD+n*d+TAIL)*FPS),i=0,last=-1;
  return new Promise(function(ok,no){
   (function loop(){
    if(err){no(err);return}
    if(enc.encodeQueueSize>8){setTimeout(loop,10);return}
    if(i>=total){enc.flush().then(function(){if(err)throw err;enc.close();mux.finalize();ok(new Blob([mux.target.buffer],{type:'video/mp4'}))}).catch(no);return}
    var k=frameAt(i,n,d);
    if(k!==last){g.drawImage(caps[k],0,0,p.w,p.h);last=k}
    var f=new VideoFrame(cv,{timestamp:Math.round(i*1e6/FPS),duration:Math.round(1e6/FPS)});
    enc.encode(f,{keyFrame:i%(FPS*2)===0||k!==frameAt(i-1,n,d)});f.close();i++;
    if(i%FPS===0)set('영상 만드는 중 '+Math.round(i/total*100)+'%');
    loop();
   })();
  });
 });
}
function toWebm(caps,n,d,set){ // 영상 인코더가 없는 브라우저: 실제 시간으로 녹화
 var cv=document.createElement('canvas');cv.width=1920;cv.height=1080;var g=cv.getContext('2d');
 var type=['video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9','video/webm'].filter(function(t){return window.MediaRecorder&&MediaRecorder.isTypeSupported(t)})[0];
 if(!type||!cv.captureStream)return Promise.reject(new Error('unsupported'));
 var rec=new MediaRecorder(cv.captureStream(FPS),{mimeType:type,videoBitsPerSecond:12000000}),parts=[],t0=0,total=LEAD+n*d+TAIL;
 rec.ondataavailable=function(e){if(e.data.size)parts.push(e.data)};
 return new Promise(function(ok){
  rec.onstop=function(){ok(new Blob(parts,{type:type.split(';')[0]}))};
  g.drawImage(caps[0],0,0,1920,1080);rec.start();t0=performance.now();
  (function tick(){var t=(performance.now()-t0)/1000;g.drawImage(caps[frameAt(Math.floor(t*FPS),n,d)],0,0,1920,1080);set('녹화 중 '+Math.min(100,Math.round(t/total*100))+'%');if(t<total)requestAnimationFrame(tick);else rec.stop()})();
 });
}
$('animSave').onclick=function(){
 if(busy)return;var n=rows().length;if(!n){alert('대화에 메시지를 먼저 넣어 주세요.');return}
 var btn=this,label=btn.textContent,d=gap(),set=function(s){btn.textContent=s};
 lock(true);
 shots(n,set).then(function(caps){
  return (window.VideoEncoder&&window.VideoFrame?toMp4(caps,n,d,set).catch(function(){return toWebm(caps,n,d,set)}):toWebm(caps,n,d,set));
 }).then(function(blob){
  var a=document.createElement('a');a.download='snet-chat.'+(/mp4/.test(blob.type)?'mp4':'webm');a.href=URL.createObjectURL(blob);a.click();
  setTimeout(function(){URL.revokeObjectURL(a.href)},4000);
 }).catch(function(){alert('이 브라우저에서는 영상 저장이 안 돼요. 크롬이나 엣지에서 해 주세요.')}).then(function(){btn.textContent=label;lock(false)});
};
})();

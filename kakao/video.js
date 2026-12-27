/* 통화 영상 저장: 00:01 부터 '통화 시간' 까지 1초씩 세는 영상. 길이(초) = 마지막 숫자.
   VIDEO(열쇠, 시간읽기, 화면읽기, 시작전) → 편집칸에 넣을 단추 묶음 */
(function(){
var W=886,H=1920,FPS=30,busy=false,stop=false;
function secs(s){var p=String(s).trim().split(':');if(!p.length||p.length>3||p.some(function(x){return!/^\d+$/.test(x)}))return 0;return p.reduce(function(a,x){return a*60+ +x},0)}
function fmt(n){var z=function(x){return (x<10?'0':'')+x},h=Math.floor(n/3600),m=Math.floor(n/60)%60;return(h?h+':':'')+z(m)+':'+z(n%60)}
function wait(){return new Promise(function(r){var c=new MessageChannel();c.port1.onmessage=r;c.port2.postMessage(0)})}
function down(b,name){var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},6e4)}
async function make(mov,N,prog){
  var n=N*FPS,cv=document.createElement('canvas'),i,bg=mov||KV.square()?null:'#00ff00';cv.width=W;cv.height=H;
  var x=cv.getContext('2d',{willReadFrequently:mov});
  function shot(){KV.anim={time:fmt(Math.floor(i/FPS)+1),t:3+i/FPS};KV.frame(x,bg)}
  if(mov){var m=new ProResMov(W,H,FPS),prev=null;for(i=0;i<n;i++){if(stop)throw new Error('stop');shot();var px=x.getImageData(0,0,W,H).data,cur=new Uint32Array(px.buffer),same=!!prev;
      for(var k=0;same&&k<cur.length;k++)if(cur[k]!==prev[k])same=false;
      if(same){var last=m.sizes[m.sizes.length-1];m.parts.push(m.parts[m.parts.length-1]);m.sizes.push(last);m.bytes+=last}else m.add(px);
      prev=cur;if(i%3===0){prog(i/n);await wait()}}return m.finish()}
  if(!window.VideoEncoder)throw new Error('mp4');
  var cfg={codec:'avc1.640033',width:W,height:H,bitrate:12e6,framerate:FPS,latencyMode:'quality'};if(!(await VideoEncoder.isConfigSupported(cfg)).supported)throw new Error('mp4');
  var mux=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:W,height:H,frameRate:FPS},fastStart:'in-memory'}),bad,en=new VideoEncoder({output:function(a,b){mux.addVideoChunk(a,b)},error:function(e){bad=e}});en.configure(cfg);
  try{for(i=0;i<n;i++){if(stop)throw new Error('stop');if(bad)throw bad;shot();var f=new VideoFrame(cv,{timestamp:Math.round(i*1e6/FPS),duration:Math.round(1e6/FPS)});en.encode(f,{keyFrame:i%FPS===0});f.close();if(i%3===0)prog(i/n);do{await wait()}while(en.encodeQueueSize>6&&!bad)}
    await en.flush();if(bad)throw bad}finally{if(en.state!=='closed')en.close()}
  mux.finalize();return new Blob([mux.target.buffer],{type:'video/mp4'})}
window.VIDEO=function(key,time,screen,before){
  var box=document.createElement('div'),tip=document.createElement('p'),row=document.createElement('div'),note=document.createElement('p');
  tip.textContent='영상 저장: 00:01부터 위의 통화 시간까지 1초씩 올라가고, 영상 길이도 그만큼이에요.';tip.style.cssText=note.style.cssText='font-size:13px;color:#6b717b;margin:4px 0 8px;line-height:1.5';note.setAttribute('role','status');
  row.style.cssText='display:flex;gap:8px';box.style.cssText='margin:0 0 16px';
  [[false,'영상 저장 (MP4)'],[true,'투명 영상 (MOV)']].forEach(function(q){var mov=q[0],b=document.createElement('button');b.type='button';b.textContent=q[1];b.style.cssText='flex:1;min-width:0;height:50px;border-radius:14px;font:inherit;font-weight:700;cursor:pointer;border:1px solid #e8457a;background:#fff;color:#e8457a';
    b.onclick=async function(e){e.preventDefault();if(busy){stop=true;return}
      var N=secs(time()),max=mov?60:600;
      if(screen()!=='talk'){note.textContent="'화면'을 '통화 중'으로 골라야 시간이 올라가요.";return}
      if(!N){note.textContent='통화 시간을 00:12 처럼 적어 주세요.';return}
      if(N>max){note.textContent=mov?'투명 MOV는 용량이 커서 01:00까지만 돼요. 더 길면 MP4로 저장해 주세요.':'10:00까지 저장할 수 있어요.';return}
      busy=true;stop=false;before();note.textContent='';document.body.classList.add('vbusy');
      try{var out=await make(mov,N,function(p){b.textContent='만드는 중 '+Math.round(p*100)+'% (누르면 멈춤)'});down(out,(key?'kakao-facetalk':'kakao-voicetalk')+'-'+N+'s'+(mov?'.mov':'.mp4'));
        note.textContent=N+'초 영상을 저장했어요.'+(!mov&&!KV.square()?' 둥근 모서리 바깥은 초록색이에요. 꽉 차게 하려면 기본 탭에서 각지게를 골라 주세요.':'')}
      catch(x){note.textContent=x.message==='stop'?'멈췄어요.':x.message==='mp4'?'이 브라우저는 MP4 저장이 안 돼요.':'저장하지 못했어요. ('+x.message+')'}
      KV.anim=null;busy=false;b.textContent=q[1];document.body.classList.remove('vbusy');KV.redraw()};
    row.appendChild(b)});
  box.append(tip,row,note);return box};
})();

/* 통화 영상 저장. 통화 중: 00:01 부터 '통화 시간' 까지 1초씩 셈. 거는 중: 점 세 개가 차례로 움직임. 길이(초) = 통화 시간 칸.
   VIDEO(get) → PNG 저장 옆 'MP4 저장' 단추 */
(function(){
var W=886,H=1822,FPS=30,busy=false,stop=false;
function secs(s){var p=String(s).trim().split(':');if(!p.length||p.length>3||p.some(function(x){return!/^\d+$/.test(x)}))return 0;return p.reduce(function(a,x){return a*60+ +x},0)}
function fmt(n){var z=function(x){return (x<10?'0':'')+x},h=Math.floor(n/3600),m=Math.floor(n/60)%60;return(h?h+':':'')+z(m)+':'+z(n%60)}
function wait(){return new Promise(function(r){var c=new MessageChannel();c.port1.onmessage=r;c.port2.postMessage(0)})}
function down(b,name){var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},6e4)}
async function make(N,prog){
  var n=N*FPS,cv=document.createElement('canvas'),i,bg='#fff';cv.width=W;cv.height=H;
  var x=cv.getContext('2d');
  function shot(){KV.anim={time:fmt(Math.floor(i/FPS)+1),t:3+i/FPS};KV.frame(x,bg)}
  if(!window.VideoEncoder)throw new Error('mp4');
  var cfg={codec:'avc1.640033',width:W,height:H,bitrate:12e6,framerate:FPS,latencyMode:'quality'};if(!(await VideoEncoder.isConfigSupported(cfg)).supported)throw new Error('mp4');
  var mux=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:W,height:H,frameRate:FPS},fastStart:'in-memory'}),bad,en=new VideoEncoder({output:function(a,b){mux.addVideoChunk(a,b)},error:function(e){bad=e}});en.configure(cfg);
  try{for(i=0;i<n;i++){if(stop)throw new Error('stop');if(bad)throw bad;shot();var f=new VideoFrame(cv,{timestamp:Math.round(i*1e6/FPS),duration:Math.round(1e6/FPS)});en.encode(f,{keyFrame:i%FPS===0});f.close();if(i%3===0)prog(i/n);do{await wait()}while(en.encodeQueueSize>6&&!bad)}
    await en.flush();if(bad)throw bad}finally{if(en.state!=='closed')en.close()}
  mux.finalize();return new Blob([mux.target.buffer],{type:'video/mp4'})}
/* PNG 저장 옆에 'MP4 저장'. get() 은 누를 때 지금 탭의 {key 페이스톡이면 'f', time, screen} */
window.VIDEO=function(get){
  var acts=document.querySelector('.ps-acts'),b=document.createElement('button'),note=document.createElement('p'),label='MP4 저장';
  b.type='button';b.id='saveMp4';b.className='primary';b.textContent=label;acts.appendChild(b);
  /* 초기화 · PNG 저장 · MP4 저장 순서, 두 저장 단추는 같은 모양 */
  b.style.cssText='order:9;flex:2;min-width:0;height:52px;border:0;border-radius:14px;font:inherit;font-size:16px;font-weight:700;background:#e8457a;color:#fff;cursor:pointer';
  note.style.cssText='font-size:13px;color:#6b717b;margin:8px 0 0;line-height:1.5';note.setAttribute('role','status');acts.after(note);
  b.onclick=async function(e){e.preventDefault();if(busy){stop=true;return}
    var q=get(),N=secs(q.time);
    if(q.screen==='ring'){note.textContent="'걸려 온 전화'는 움직임이 없어요. PNG로 저장해 주세요.";return}
    if(!N){note.textContent='통화 시간을 00:12 처럼 적어 주세요.';return}
    if(N>600){note.textContent='10:00까지 저장할 수 있어요.';return}
    busy=true;stop=false;note.textContent='만드는 동안 단추를 다시 누르면 멈춰요.';
    try{var out=await make(N,function(p){b.textContent=Math.round(p*100)+'%'});down(out,(q.key?'kakao-facetalk':'kakao-voicetalk')+'-'+N+'s.mp4');note.textContent=N+'초 영상을 저장했어요.'}
    catch(x){note.textContent=x.message==='stop'?'멈췄어요.':x.message==='mp4'?'이 브라우저는 MP4 저장이 안 돼요.':'저장하지 못했어요. ('+x.message+')'}
    KV.anim=null;busy=false;b.textContent=label;KV.redraw()}};
})();

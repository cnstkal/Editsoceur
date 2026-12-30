/* 영상(MP4) 저장. VIDEO(get) → PNG 저장 옆 'MP4 저장' 단추.
   get() 은 누를 때 {sec 길이(초), name 파일 이름, anim(초) 그 순간의 KV.anim 값, ready 사진을 기다리는 약속} 이나 {err 안내 글} 을 돌려줌.
   {modes, make(등장,퇴장) → {sec,name,anim}} 이면 미리보기 창에서 등장·퇴장을 골라 다시 만듦(프로필).
   통화 화면(call)과 프로필 게시물(profile)이 같이 씀. */
(function(){
var W=886,H=1822,FPS=30,busy=false,stop=false;
function secs(s){var p=String(s).trim().split(':');if(!p.length||p.length>3||p.some(function(x){return!/^\d+$/.test(x)}))return 0;return p.reduce(function(a,x){return a*60+ +x},0)}
function fmt(n){var z=function(x){return (x<10?'0':'')+x},h=Math.floor(n/3600),m=Math.floor(n/60)%60;return(h?h+':':'')+z(m)+':'+z(n%60)}
function wait(){return new Promise(function(r){var c=new MessageChannel();c.port1.onmessage=r;c.port2.postMessage(0)})}
function down(b,name,extra){var a=document.createElement('a');a.spvExtra=extra;a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},6e4)}
async function make(N,anim,prog){
  var n=Math.round(N*FPS),cv=document.createElement('canvas'),i,bg='#fff';cv.width=W;cv.height=H;
  var x=cv.getContext('2d');
  function shot(){KV.anim=anim(i/FPS);KV.frame(x,bg)}
  if(!window.VideoEncoder)throw new Error('mp4');
  var cfg={codec:'avc1.640033',width:W,height:H,bitrate:12e6,framerate:FPS,latencyMode:'quality'};if(!(await VideoEncoder.isConfigSupported(cfg)).supported)throw new Error('mp4');
  var mux=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:W,height:H,frameRate:FPS},fastStart:'in-memory'}),bad,en=new VideoEncoder({output:function(a,b){mux.addVideoChunk(a,b)},error:function(e){bad=e}});en.configure(cfg);
  try{for(i=0;i<n;i++){if(stop)throw new Error('stop');if(bad)throw bad;shot();var f=new VideoFrame(cv,{timestamp:Math.round(i*1e6/FPS),duration:Math.round(1e6/FPS)});en.encode(f,{keyFrame:i%FPS===0});f.close();if(i%3===0)prog(i/n);do{await wait()}while(en.encodeQueueSize>6&&!bad)}
    await en.flush();if(bad)throw bad}finally{if(en.state!=='closed')en.close()}
  mux.finalize();return new Blob([mux.target.buffer],{type:'video/mp4'})}
/* 미리보기 창의 '등장'·'퇴장' 단추(하나나 둘). 고른 모양은 한 번만 만들고 다시 씀 */
function chooser(q,first,note){return function(box,swap,saveBtn){
  var on={'in':true,out:false},done={'10':first},btn={};
  box.style.cssText='display:flex;gap:10px;margin:12px 0 0';
  [['in','등장'],['out','퇴장']].forEach(function(k){var b=document.createElement('button');b.type='button';b.textContent=k[1];btn[k[0]]=b;box.appendChild(b);
    b.onclick=function(){if(busy)return;on[k[0]]=!on[k[0]];if(!on['in']&&!on.out){on[k[0]]=true;return}render()}});
  function paint(){for(var k in btn){btn[k].style.cssText='flex:1;height:44px;border-radius:12px;font:700 15px -apple-system,sans-serif;cursor:pointer;border:1.5px solid '+(on[k]?'#e8457a;background:#fde8ef;color:#e8457a':'#e3e5e9;background:#fff;color:#8a8f98');btn[k].setAttribute('aria-pressed',on[k])}}
  async function render(){paint();var key=(on['in']?'1':'0')+(on.out?'1':'0'),m=q.make(on['in'],on.out),label=saveBtn.textContent;
    if(!done[key]){busy=true;stop=false;saveBtn.disabled=true;saveBtn.style.opacity=.5;
      try{done[key]=await make(m.sec,m.anim,function(p){saveBtn.textContent='만드는 중 '+Math.round(p*100)+'%';if(!box.isConnected)stop=true})}
      catch(x){if(x.message!=='stop')note.textContent='저장하지 못했어요. ('+x.message+')'}
      KV.anim=null;busy=false;saveBtn.disabled=false;saveBtn.style.opacity='';saveBtn.textContent=label;KV.redraw()}
    if(done[key])swap(done[key],m.name+'.mp4')}
  paint()}}
/* 미리보기 창에서 하나를 고르는 단추(q.picks=[[값,이름]…], q.make(값)). 고른 모양은 한 번만 만듦 */
function picker(q,first,note){return function(box,swap,saveBtn){
  var cur=q.pick,done={},btn={};done[cur]=first;
  box.style.cssText='display:flex;gap:8px;margin:12px 0 0';
  q.picks.forEach(function(k){var b=document.createElement('button');b.type='button';b.textContent=k[1];btn[k[0]]=b;box.appendChild(b);
    b.onclick=function(){if(busy||cur===k[0])return;cur=k[0];render()}});
  function paint(){for(var k in btn){var on=k===cur;btn[k].style.cssText='flex:1;height:44px;border-radius:12px;font:700 15px -apple-system,sans-serif;cursor:pointer;border:1.5px solid '+(on?'#e8457a;background:#fde8ef;color:#e8457a':'#e3e5e9;background:#fff;color:#8a8f98');btn[k].setAttribute('aria-pressed',on)}}
  async function render(){paint();var key=cur,m=q.make(key),label=saveBtn.textContent;
    if(!done[key]){busy=true;stop=false;saveBtn.disabled=true;saveBtn.style.opacity=.5;
      try{done[key]=await make(m.sec,m.anim,function(p){saveBtn.textContent='만드는 중 '+Math.round(p*100)+'%';if(!box.isConnected)stop=true})}
      catch(x){if(x.message!=='stop')note.textContent='저장하지 못했어요. ('+x.message+')'}
      KV.anim=null;busy=false;saveBtn.disabled=false;saveBtn.style.opacity='';saveBtn.textContent=label;KV.redraw()}
    if(done[key]&&cur===key)swap(done[key],m.name+'.mp4')}
  paint()}}
/* PNG 저장 옆에 'MP4 저장'. get() 은 누를 때 지금 탭의 {key 페이스톡이면 'f', time, screen} */
window.VIDEO=function(get){window.PFV=get;
  var acts=document.querySelector('.ps-acts'),b=document.createElement('button'),note=document.createElement('p'),label='MP4 저장';
  b.type='button';b.id='saveMp4';b.className='primary';b.textContent=label;acts.appendChild(b);
  /* 초기화 · PNG 저장 · MP4 저장 순서, 두 저장 단추는 같은 모양 */
  b.style.cssText='order:9;flex:2;min-width:0;height:52px;border:0;border-radius:14px;font:inherit;font-size:16px;font-weight:700;background:#e8457a;color:#fff;cursor:pointer';
  note.style.cssText='font-size:13px;color:#6b717b;margin:8px 0 0;line-height:1.5';note.setAttribute('role','status');acts.after(note);
  b.onclick=async function(e){e.preventDefault();if(busy){stop=true;return}
    var q=get();if(q.err){note.textContent=q.err;return}
    busy=true;stop=false;note.textContent='만드는 동안 단추를 다시 누르면 멈춰요.';
    try{if(q.ready)await q.ready;var m=q.modes?q.make(true,false):q.picks?q.make(q.pick):q;var out=await make(m.sec,m.anim,function(p){b.textContent=Math.round(p*100)+'%'});down(out,m.name+'.mp4',q.modes?chooser(q,out,note):q.picks?picker(q,out,note):null);note.textContent=Math.round(m.sec)+'초 영상을 만들었어요.'}
    catch(x){note.textContent=x.message==='stop'?'멈췄어요.':x.message==='mp4'?'이 브라우저는 MP4 저장이 안 돼요.':'저장하지 못했어요. ('+x.message+')'}
    KV.anim=null;busy=false;b.textContent=label;KV.redraw()}};
/* 통화: 1초씩 세고 길이 = '통화 시간' 칸 */
window.VIDEO.call=function(q){var N=secs(q.time);
  if(!N)return{err:'통화 시간을 00:12 처럼 적어 주세요.'};
  if(N>600)return{err:'10:00까지 저장할 수 있어요.'};
  return{sec:N,name:(q.key?'kakao-facetalk':'kakao-voicetalk')+'-'+N+'s',anim:function(u){return{time:fmt(Math.floor(u+1e-6)+1),t:3+u,u:u,len:N}}}};
})();

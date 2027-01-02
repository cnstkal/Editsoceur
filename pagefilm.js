/* 화면마다 페이지가 따로인 앱(카카오톡·텔레그램·위챗·비리얼)의 '영상' 탭(사용자 요청): 화면을 담아 순서대로 이어붙여 저장.
   다른 화면은 그 페이지를 안 보이는 틀(iframe, ?pf=1)로 열어 저장해 둔 그대로 그려 온다. 탭 줄을 만드는 스크립트(studio.js·ps-tabs.js) 앞에 불러온다.
   틀 안에서는 PFOPEN(id) → {sec, frame(t) → 캔버스} 만 내놓음. 페이지가 window.PF(id) 를 두면 그것을, 아니면 카카오(KV)·iOS(IOS26) 것을 씀. */
(function(){
var sleep=function(ms){return new Promise(function(r){setTimeout(r,ms)})};
var fontsReady=function(){return Promise.race([document.fonts?document.fonts.ready:Promise.resolve(),sleep(6000)])};
if(/[?&]pf=1/.test(location.search)){
  window.PFOPEN=async function(id){
    if(window.PREADY)await window.PREADY;await fontsReady();
    if(window.PF)return window.PF(id);
    if(window.KV){var c=document.createElement('canvas'),x=c.getContext('2d');c.width=886;c.height=1822;await sleep(400);
      var shot=function(an){KV.anim=an;KV.frame(x,'#fff');KV.anim=null;return c},q=window.PFV&&window.PFV();
      if(!q||q.err){return{sec:2.5,frame:function(){return shot(null)}}}
      if(q.ready)await q.ready;var m=q.modes?q.make(true,false):q.picks?q.make(q.pick):q;
      return{sec:m.sec,frame:function(t){return shot(m.anim(Math.min(t,m.sec)))}}}
    if(window.IOS26){var s=IOS26.ALL[+id||0],cv=document.createElement('canvas');await sleep(900);var d=s.c.dur;
      return{sec:d+.6,frame:function(t){s.vid=1;try{IOS26.draw(cv,s,Math.min(t,d),886/393,'#000000')}finally{s.vid=0}return cv}}}
    throw new Error('pf')};
  return;
}
var B=function(list){return list.map(function(q){return{k:q[0],n:q[1],p:q[2],id:q[3]}})};
var APPS={
  kakao:B([['friends','친구 목록','friends.html'],['profile','상대 프로필','profile.html?who=other'],['myprofile','내 프로필','profile.html?who=me'],['chats','채팅 목록','chats.html'],['chat','채팅방','chat.html'],['voice','보이스톡','call.html?mode=v'],['face','페이스톡','call.html?mode=f']]),
  telegram:B([['list','채팅 목록','list.html'],['chat','대화방','chat.html'],['call','통화','call.html'],['pc','PC','pc.html']]),
  '위챗':B([['chats','채팅','chats.html'],['contacts','대화 상대','contacts.html'],['chat','대화방','chat.html']]),
  bereal:B([['feed0','친구 피드','feed.html',0],['feed1','올려야 볼 수 있는 피드','feed.html',1],['feed2','게시물 자세히','feed.html',2],['time0','잠금 화면 알림','time.html',0],['time1','홈 화면 배너','time.html',1],['time2','2분 카운트다운','time.html',2],['rm0','RealMoji 고르기','realmoji.html',0],['rm1','누가 반응했는지','realmoji.html',1],['cm0','댓글 화면','comments.html',0],['cm1','댓글 쓰기','comments.html',1],['pr0','내 프로필','profile.html',0],['pr1','친구 프로필','profile.html',1],['mem0','추억 달력','memories.html',0],['mem1','그날의 비리얼','memories.html',1],['mem2','올해의 비리얼 모음','memories.html',2]])};
var APP=decodeURIComponent(location.pathname.split('/').slice(-2)[0]),SCREENS=APPS[APP],ed=document.querySelector('.ps-edwrap .editor')||document.querySelector('.editor');
if(!SCREENS||!ed)return;
var KEY='pagefilm-'+APP,S={};try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
function keep(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
var byKey=function(k){return SCREENS.filter(function(s){return s.k===k})[0]},film=function(){return(S.film||[]).filter(byKey)};
var el=function(t,c,s){var e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e};
/* ── 틀 ── */
var frames={},chain=Promise.resolve();
function drop(){Object.keys(frames).forEach(function(k){frames[k].f.remove()});frames={}}
function load(k){if(frames[k])return frames[k].p;var s=byKey(k),f=document.createElement('iframe'),o=frames[k]={f:f};
  f.setAttribute('aria-hidden','true');f.tabIndex=-1;f.style.cssText='position:fixed;left:-20000px;top:0;width:1200px;height:900px;border:0';
  o.p=chain=chain.catch(function(){}).then(function(){return new Promise(function(ok,no){
    var t=setTimeout(function(){no(new Error('timeout'))},30000),who=null;try{who=localStorage.getItem('kakao_profile_who')}catch(e){}
    f.onload=async function(){try{for(var i=0;i<100&&!f.contentWindow.PFOPEN;i++)await sleep(100);var r=await f.contentWindow.PFOPEN(s.id);
        /* 내 프로필을 열어도 프로필 화면에서 고르던 것은 그대로 */if(APP==='kakao'&&who!==null)localStorage.setItem('kakao_profile_who',who);clearTimeout(t);ok(r)}catch(e){clearTimeout(t);no(e)}};
    f.src=s.p+(s.p.indexOf('?')<0?'?':'&')+'pf=1';document.body.append(f)})});
  return o.p}
/* ── 편집칸 ── */
var pane=el('div','ps-pn');pane.setAttribute('data-t','영상');var box=el('div','pf');pane.append(box);ed.append(pane);
var css=el('style');css.textContent='.pf h4{margin:14px 0 8px;font-size:14px}.pf .pf-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.pf .pf-grid button{display:flex;flex-direction:column;align-items:center;gap:6px;padding:8px 4px;border:0;border-radius:12px;background:#f5f6f8;font:inherit;font-size:12px;font-weight:700;color:#222;cursor:pointer}.pf .pf-grid canvas{width:100%;height:110px;object-fit:contain}.pf .pf-card{background:#f5f6f8;border-radius:14px;padding:10px 12px;margin:0 0 8px}.pf .pf-card b{display:block;font-size:13px;margin-bottom:8px}.pf .pf-ops{display:flex;gap:8px}.pf .pf-ops button{flex:1;height:38px;border:0;border-radius:10px;background:#fff;font:inherit;font-weight:700;cursor:pointer;color:#222}.pf .pf-ops button.x{background:#fde8ef;color:#d4285f}.pf .pf-card label{display:flex;align-items:center;gap:10px;margin-top:8px;font-size:13px;font-weight:700}.pf .pf-card input{flex:1;min-width:0;height:38px;border:0;border-radius:10px;padding:0 10px;font:inherit;background:#fff}.pf .pf-card select{flex:1;height:38px;border:0;border-radius:10px;font:inherit;background:#fff}.pf .pf-hint{font-size:12px;color:#8a8f98}.pf .pf-go{width:100%;height:52px;border:0;border-radius:14px;background:#e8457a;color:#fff;font:inherit;font-size:16px;font-weight:700;cursor:pointer;margin-top:10px}.pf .pf-go:disabled{opacity:.4}'
  +'.pf-pv{position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.75)}.pf-pv>div{width:min(420px,100%);max-height:100%;overflow:auto;padding:14px;border-radius:18px;background:#fff}.pf-pv canvas{display:block;margin:0 auto;max-width:100%;max-height:56vh;background:#000}.pf-pv p{margin:8px 0;text-align:center;font-size:13px;color:#6f6f76}.pf-pv .r{display:flex;gap:8px;margin-top:8px}.pf-pv button{flex:1;height:46px;border:0;border-radius:14px;font:inherit;font-weight:700;background:#f2f3f5;color:#222;cursor:pointer}.pf-pv button.on{background:#e8457a;color:#fff}';
document.head.append(css);
var shown=0;
function render(){var run=++shown;box.innerHTML='';
  box.append(el('h4','','화면 담기'));var grid=el('div','pf-grid');box.append(grid);
  var cvs=SCREENS.map(function(s){var b=el('button'),cv=el('canvas');b.type='button';cv.width=cv.height=2;b.append(cv,'+ '+s.n);b.onclick=function(){var a=(S.hold||[]).slice(0,film().length);a[film().length]=0;S.hold=a;S.film=film().concat(s.k);keep();list()};grid.append(b);return cv});
  var rest=el('div');box.append(rest);
  function list(){var L=film();rest.innerHTML='';rest.append(el('h4','','영상 순서 ('+L.length+')'));
    L.forEach(function(k,i){var d=el('div','pf-card'),ops=el('div','pf-ops');[['u','↑'],['d','↓'],['x','✕ 삭제']].forEach(function(a){var x=el('button',a[0]==='x'?'x':'',a[1]);x.type='button';
        x.onclick=function(){var n=film();var h=film().map(function(_,q){return +(S.hold||[])[q]||0});if(a[0]==='x'){n.splice(i,1);h.splice(i,1)}else{var j=a[0]==='u'?i-1:i+1;if(j<0||j>=n.length)return;n[i]=n[j];n[j]=k;var t=h[i];h[i]=h[j];h[j]=t}S.film=n;S.hold=h;keep();list()};ops.append(x)});d.append(el('b','',(i+1)+'. '+byKey(k).n),ops);{const hl=el('label','','머무는 시간(초)'),hs=el('input');hs.type='text';hs.inputMode='decimal';hs.autocomplete='off';hs.placeholder='0';hs.setAttribute('data-nokeep','');hs.value=(S.hold||[])[i]||'';hs.oninput=function(){const t=hs.value.replace(/[^\d.]/g,'');if(t!==hs.value)hs.value=t;const a=(S.hold||[]).slice();a[i]=Math.min(600,parseFloat(t)||0);S.hold=a;keep()};hl.append(hs);d.append(hl)};rest.append(d)});
    rest.append(el('p','pf-hint',L.length?'각 화면에서 고쳐 둔 그대로, 위 순서대로 이어져요.':'화면을 눌러 담아 주세요.'));
    var go=el('button','pf-go','영상 저장');go.type='button';go.disabled=!L.length;go.onclick=preview;rest.append(go)}
  list();
  (async function(){for(var i=0;i<SCREENS.length;i++){if(run!==shown)return;try{var r=await load(SCREENS[i].k),src=await r.frame(r.sec*.7),cv=cvs[i];cv.width=240;cv.height=Math.round(240*src.height/src.width);cv.getContext('2d').drawImage(src,0,0,cv.width,cv.height)}catch(e){console.warn(SCREENS[i].k,e)}}})()}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.ps-side .ps-seg button');if(!b||b.textContent!=='영상')return;setTimeout(function(){shown++;drop();chain=Promise.resolve();render()},0)},true);
/* 화면 a 에서 b 로 갈 때 누를 자리(가로·세로 비율) */
function TAPS(app,a,b){var back=[.07,.05];
  if(app==='kakao'){if(a==='chats'&&(b==='chat'||b==='voice'||b==='face'))return[.45,.3];if(a==='friends'&&b==='myprofile')return[.15,.05];if(a==='friends'&&b==='profile')return[.4,.5];
    if(a==='friends'||a==='chats')return b==='friends'?[.1,.935]:b==='chats'?[.3,.935]:[.4,.4];if(a==='voice'||a==='face')return[.5,.909];return back}
  if(app==='telegram'){if(a==='list')return[.45,.44];if(a==='chat')return b==='call'?[.84,.09]:back;if(a==='call')return[.853,.88]}
  if(app==='위챗'){if(a==='chat')return back;if(b==='chat')return[.45,.3];return b==='contacts'?[.375,.955]:[.125,.955]}
  return[.5,.5]}
/* ── 이어붙이기 ── */
var PUSH=.4;
async function build(){
  var T=[],at=0,L=film();for(var i=0;i<L.length;i++){var r=await load(L[i]),f=await r.frame(0),move=i<L.length-1?PUSH:0;T.push({k:L[i],r:r,at:0,move:move,hold:+(S.hold||[])[i]||0,wait:0,w:f.width,h:f.height})}
  var W=886,H=Math.round(886*T[0].h/T[0].w);if(T[0].w>T[0].h){W=1600;H=Math.round(1600*T[0].h/T[0].w)}W&=~1;H&=~1;
  var buf=el('canvas'),bx=buf.getContext('2d');buf.width=W;buf.height=H;
  /* 화면 하나를 W×H 에 꽉 차지 않으면 가장자리 색으로 채워 가운데에 */
  async function put(x,q,t,dx){var src=await q.r.frame(t),k=Math.min(W/src.width,H/src.height),w=src.width*k,h=src.height*k;
    bx.fillStyle='#000';bx.fillRect(0,0,W,H);if(w<W-1||h<H-1){bx.drawImage(src,w<W-1?1:src.width>>1,h<H-1?1:src.height>>1,1,1,0,0,W,H)}
    bx.drawImage(src,(W-w)/2,(H-h)/2,w,h);x.drawImage(buf,dx,0)}
  async function draw(x,t){var i=0;while(i<T.length-1&&t>=T[i].at+T[i].r.sec+T[i].wait+T[i].move)i++;var q=T[i],u=t-q.at;
    if(!q.move||u<=q.r.sec+q.wait){await put(x,q,Math.min(u,q.r.sec),0);return}
    var k=(u-q.r.sec-q.wait)/q.move;k=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
    await put(x,q,q.r.sec,-W*.3*k);x.fillStyle='rgba(0,0,0,'+.25*k+')';x.fillRect(0,0,W,H);await put(x,T[i+1],0,W*(1-k))}
  /* 터치 표시(기본 꺼짐): 다음 화면으로 넘어가기 직전에 그 화면으로 가는 곳을 누름 */
  function tap(x,t){if(!window.TOUCH||!TOUCH.on())return;T.forEach(function(q,i){var n=T[i+1];if(!n||q.w>q.h)return;var at=q.at+q.r.sec+q.wait,u=t-at;if(u<-.5||u>.4)return;var p=(window.PFTAP||TAPS)(APP,q.k,n.k),g=x,z=W/393,k=Math.max(0,Math.min(1,u/q.move));
      TOUCH.hit(g,t,at-.03,p[0]*W-W*.3*k,p[1]*H,z)})}
  /* 머무는 시간은 빠르기와 상관없이 실제 초 */
  var F={W:W,H:H,sec:0,draw:async function(x,t){await draw(x,t);tap(x,t)},use:function(rate){var at=0;T.forEach(function(q){q.wait=q.hold*rate;q.at=at;at+=q.r.sec+q.wait+q.move});F.sec=at}};return F}
async function preview(){
  var pv=el('div','pf-pv'),card=el('div'),cv=el('canvas'),info=el('p','','화면을 불러오는 중...'),spd=el('div','r'),bar=el('div','r'),no=el('button','','닫기'),ok=el('button','on','저장'),rate=S.spd||1,F=null,closed=false,saving=false,t0=0;
  card.append(cv,info,spd,bar);pv.append(card);document.body.append(pv);no.type=ok.type='button';bar.append(no,ok);ok.disabled=true;
  no.onclick=function(){if(saving){closed=true}closed=true;pv.remove()};
  [[.75,'느리게'],[1,'보통'],[1.35,'빠르게']].forEach(function(p){var b=el('button',rate===p[0]?'on':'',p[1]);b.type='button';b.onclick=function(){if(saving)return;rate=S.spd=p[0];if(F)F.use(rate);keep();t0=0;[].forEach.call(spd.children,function(q){q.className=q===b?'on':''});say()};spd.append(b)});
  function say(){if(F)info.textContent='영상 길이 약 '+(F.sec/rate).toFixed(1)+'초'}
  try{drop();chain=Promise.resolve();F=await build();F.use(rate)}catch(e){console.error(e);info.textContent='화면을 불러오지 못했어요. 닫고 다시 눌러 주세요.';return}
  if(closed)return;cv.width=F.W;cv.height=F.H;var x=cv.getContext('2d');ok.disabled=false;say();
  var off=el('canvas'),ox=off.getContext('2d');off.width=F.W;off.height=F.H;
  (async function loop(){while(!closed){if(!saving){var n=performance.now();t0=t0||n;var t=((n-t0)/1000)%(F.sec/rate+.6);await F.draw(ox,Math.min(F.sec,t*rate));if(!saving)x.drawImage(off,0,0)}await new Promise(requestAnimationFrame)}})();
  ok.onclick=async function(){if(saving)return;if(!window.VideoEncoder){info.textContent='이 브라우저는 영상 저장을 지원하지 않아요. 크롬에서 열어 주세요.';return}
    saving=true;ok.disabled=true;var enc,bad;
    try{if(!window.Mp4Muxer)await new Promise(function(r){var q=el('script');q.src='../view/lib/ios/mp4-muxer.min.js';q.onload=q.onerror=r;document.body.append(q)});
      var fps=30,n=Math.ceil((F.sec/rate+.6)*fps),cfg={codec:'avc1.640033',width:F.W,height:F.H,bitrate:14e6,framerate:fps},c=el('canvas'),cx=c.getContext('2d');c.width=F.W;c.height=F.H;
      if(!(await VideoEncoder.isConfigSupported(cfg)).supported)throw new Error('mp4');
      var mux=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:F.W,height:F.H,frameRate:fps},fastStart:'in-memory'});
      enc=new VideoEncoder({output:function(a,b){mux.addVideoChunk(a,b)},error:function(e){bad=e}});enc.configure(cfg);
      for(var i=0;i<n;i++){if(closed)throw new Error('stop');if(bad)throw bad;await F.draw(cx,Math.min(F.sec,i/fps*rate));var f=new VideoFrame(c,{timestamp:Math.round(i*1e6/fps),duration:Math.round(1e6/fps)});enc.encode(f,{keyFrame:i%(fps*2)===0});f.close();
        if(i%5===0)info.textContent='영상 만드는 중... '+Math.round(i/n*100)+'%';do{await sleep(0)}while(enc.encodeQueueSize>6&&!bad)}
      await enc.flush();if(bad)throw bad;mux.finalize();var a=el('a');a.spvDone=1;a.href=URL.createObjectURL(new Blob([mux.target.buffer],{type:'video/mp4'}));a.download=APP+'-film.mp4';document.body.append(a);a.click();a.remove();closed=true;pv.remove()}
    catch(e){if(e.message!=='stop'){console.error(e);info.textContent='영상을 만들지 못했어요. 다시 눌러 주세요.';saving=false;ok.disabled=false}}
    if(enc&&enc.state!=='closed')enc.close()}}
})();

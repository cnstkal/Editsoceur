/* 사운드클라우드 재생 화면: soundcloud/m/screens.js 의 player. 영상: 곡의 시작~끝만큼 주파수가 흘러가고, 켜면 키보드로 코멘트를 침 */
(function(){var d=VW.d,K=d.K,Q=SC,P=Q.P,q=Q.q,OR=Q.OR;
function secs(s){return String(s||'').split(':').reduce(function(a,b){return a*60+(+b||0)},0)}
function tm(s){s=Math.max(0,Math.floor(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function range(){var D=window.S.D,len=secs(D.len),f=secs(D.from),to=secs(D.to);return{len:len,f:f,to:to}}
function cover(v,x,y,w,h){var W=v.videoWidth||v.naturalWidth,H=v.videoHeight||v.naturalHeight,s=Math.max(w/W,h/H);K.c().drawImage(v,x+(w-W*s)/2,y+(h-H*s)/2,W*s,H*s)}
function seek(v,t){return new Promise(function(r){if(Math.abs(v.currentTime-t)<.001){r();return}var done=function(){v.removeEventListener('seeked',done);r()};v.addEventListener('seeked',done);v.currentTime=t;setTimeout(done,1500)})}
/* 주파수: 1초에 막대 4개, 지금 시각이 가운데. 지나간 막대는 주황, 가운데 근처는 들썩임 */
function wave(t,len,wv,u,y){var n=Math.floor(len*4),now=t*4,h=76,i,j0=Math.max(0,Math.floor(now-40)),j1=Math.min(n,Math.ceil(now+40)),g=K.c();
 for(i=j0;i<j1;i++){var X=196.5+(i-now)*5;if(X<5||X>385)continue;var p=i/n*(wv.length-1),a=Math.floor(p),v=wv[a]+((wv[Math.min(wv.length-1,a+1)]||0)-wv[a])*(p-a),jit=.62+.38*Math.abs(Math.sin(i*12.9898)*43758.5453%1),near=Math.max(0,1-Math.abs(i-now)/14);
  if(u!=null)jit*=1+near*.3*Math.sin(u*11+i*1.7);var H=Math.max(2,Math.min(1.1,v*jit)*h),al=g.globalAlpha;g.fillStyle=i<now?OR:'#fff';g.fillRect(X,y-H,3,H);g.globalAlpha=al*.45;g.fillRect(X,y+1.5,3,H*.45);g.globalAlpha=al}}
VW.page({el:'.scr',name:'soundcloud-playback',png:'#png',bg:null,vw:1080,vh:808,dark:function(){var D=window.S.D;return !D.img&&!window.SCV&&D.bgMode!=='green'},
 video:function(){var D=window.S.D,r=range(),v=window.SCV;if(!(r.len>0))return{err:'러닝타임을 3:48 처럼 적어 주세요.'};if(!(r.to>r.f))return{err:'영상 끝이 시작보다 뒤여야 해요.'};if(r.f>=r.len)return{err:'영상 시작이 러닝타임보다 뒤예요.'};
  var sec=Math.min(120,Math.min(r.to,r.len)-r.f),w=D.kb?D.cm.trim():'',k=null;
  if(w){var rate=10*{slow:.6,mid:1,fast:1.7}[d.spd()],start=1.4,end=KY.ty(0,start,KY.strokes(w),rate).end;k={w:w,tap:.7,start:start,rate:rate,end:end,close:end+.9};sec=Math.min(120,Math.max(sec,k.close+.8))}
  var out={sec:sec,at:function(u){return{u:u,t:Math.min(r.len,r.f+u),k:k}}};
  if(v&&v.videoWidth){var L=v.duration||1;out.live=function(){if(v.paused&&!v.seeking)v.play().catch(function(){})};out.prep=function(u){v.pause();return seek(v,Math.min(u%L,L-.001))}}
  return out},
 draw:function(){var D=window.S.D,a=d.anim&&d.anim.t!=null?d.anim:null,v=window.SCV,r=range(),t=a?a.t:Math.min(r.f,r.len),u=a?a.u:null,tr=!D.img&&!v&&D.bgMode!=='green';
  if(v&&v.paused&&!a&&!document.querySelector('.vw-an'))v.play().catch(function(){});
  /* MP4 는 투명이 안 되므로 영상에서 투명은 그린스크린으로 */
  if(tr&&a){tr=false;K.O.dark=false}
  if(!tr)K.rr(0,0,393,900,0,P.bg());
  if(v&&v.videoWidth)K.clip(8,58,377,702,18,function(){cover(v,8,58,377,702)});else if(D.img||!tr)d.img(D.img,8,58,377,702,18,{bg:'#00ff00'});
  var L=d.flow([[D.t,{w:700}]],285,18).map(function(l){return l.map(function(e){return e.t}).join('').trim()}),y=72;L.forEach(function(s){Q.tag(s,20,y,18,700);y+=31});if(D.s){Q.tag(d.cut(D.s,300,16,700),20,y,16,700);y+=29}Q.tag(D.a,20,y,16,400);y+=34;Q.tag('Behind the track',20,y,12,600,{ic:'wave'});
  K.cir(352,93,21,'#111');q('down',352,94,24,'#fff');q('uadd',352,140,24,'#fff');var k=a&&a.k,kb=0;if(k){var up=Math.max(0,Math.min(1,(u-k.tap)/.35)),dn=Math.max(0,Math.min(1,(u-k.close)/.35));kb=(1-Math.pow(1-up,3))*(1-dn*dn)}
  /* 키보드가 올라오면 주파수는 그 위로 비켜 감 */
  var cut=(window.KEYSUG?KEYSUG.cut():0),wy=634-(250-cut)*kb;wave(t,r.len||1,D.wv,u,wy);
  var s1=tm(t),s2=' | '+tm(r.len),w=K.tw(s1,12.5,700)+K.tw(s2,12.5,400)+14;K.rr(196.5-w/2,wy-13,w,21,0,'#111');K.txt(s1,203.5-w/2,wy+2,12.5,700,'#fff');K.txt(s2,203.5-w/2+K.tw(s1,12.5,700),wy+2,12.5,400,'#bbb');
  q('heart',32,790,23);K.txt(D.likes,50,795,14,600,P.tx());var x=Math.max(122,50+K.tw(D.likes,14,600)+26);q('cmt',x,790,23);K.txt(D.cmts,x+18,795,14,600,P.tx());q('rep',Math.max(206,x+44+K.tw(D.cmts,14,600)),790,23);q('share',256,790,23);q('queue',308,790,23);q('dots',359,790,23);
  var st={s:'',h:{}},say=D.cm,cu=false;
  if(k){if(u>=k.start)st=KY.ty(u,k.start,KY.strokes(k.w),k.rate);say=u>=k.close?k.w:st.s;cu=kb>.5&&(u<k.end||(u-k.tap)%1<.55)}
  var by=698+(460+cut-698)*kb;K.rr(22,by,349,48,24,'rgba(17,17,17,.85)');var sw=say?d.cut(say,k&&kb>.5?270:185,15,400):'';
  if(sw)K.txt(sw,40,by+29.5,15,400,'#fff');else if(!cu)K.txt('Drop a comment',40,by+29.5,15,400,'#cfcfcf');if(cu)K.rr(41+(sw?K.tw(sw,15,400):0),by+14,2,20,1,OR);
  if(!(k&&kb>.5))['🔥','🤯','❤️'].forEach(function(e,j){FID.mid(e,264+j*42,by+33,24,400,'#fff')});
  if(kb>0){if(window.KEYSUG)KEYSUG.fit=1;IG.kb(kb,st)}if(k){d.hit(k.tap,120,722);d.hit(k.close,345,752)}return 834}})})();

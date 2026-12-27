/* 영상에 넣는 소리: 소리 파일 불러오기, 시각 계산, 섞기, 미리 듣기, 소리 칸. app.js 가 SND.init 으로 켠다 */
(function(){
var A=window.APP,SR=48000,el=function(t,c,s){var e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e},H,box,rows,msg,chk,ac,node,got={},libs,mine=[],ready=null,ver=0,timer;
/* 오디오 탭의 소리 목록은 소리를 켰을 때만 받는다 */
function js(n){return new Promise(function(ok,no){var s=el('script');s.src='../audio/'+n+'.js?v=7';s.onload=ok;s.onerror=function(){no(new Error('소리 파일을 받지 못했어요'))};document.head.append(s)})}
function lib(){return libs||(libs=js('synth').then(function(){return js('00-files')}).then(own).catch(function(e){libs=null;throw e}))}
/* 오디오 탭의 '내 소리' */
function own(){return new Promise(function(r){try{var q=indexedDB.open('editsource-kb-audio',1);q.onupgradeneeded=function(){q.result.createObjectStore('a')};q.onerror=function(){r()};q.onsuccess=function(){var c=q.result.transaction('a').objectStore('a').openCursor();c.onerror=function(){r()};c.onsuccess=function(){var v=c.result;if(!v)return r();mine.push({id:'my:'+v.key,name:v.value.n,c:'내 소리',b:v.value.b});v.continue()}}}catch(e){r()}})}
function all(){return AU.list.concat(mine)}
/* 녹음 파일 앞의 빈 소리는 건너뜀 */
function lead(b){var d=b.getChannelData(0),i=0;while(i<d.length&&Math.abs(d[i])<.006)i++;b.lead=i<d.length?Math.max(0,i/SR-.005):0;return b}
function buf(id){return got[id]||(got[id]=(function(){var s=all().find(function(q){return q.id===id});if(!s)return Promise.resolve(null);
  if(s.make){var B=s.make(),b=new AudioBuffer({length:B.n,numberOfChannels:2,sampleRate:SR});b.copyToChannel(Float32Array.from(B.L),0);b.copyToChannel(Float32Array.from(B.R),1);return Promise.resolve(b)}
  return (s.b?s.b.arrayBuffer():fetch('../audio/'+s.src).then(function(r){if(!r.ok)throw new Error('소리 파일을 받지 못했어요');return r.arrayBuffer()})).then(function(a){return new OfflineAudioContext(2,1,SR).decodeAudioData(a)}).then(lead)})().catch(function(e){delete got[id];throw e}))}
/* 이 모션의 소리 [[이름, 시작초, 끝초|0]] : 저장되는 영상 기준 시각 */
function cues(c){var G=H.chain&&H.chain(),r=[];if(!G)return cue1(c,H.plan(c));G.L.forEach(function(g,i){SEQ.as(g.it,function(){cue1(g.c,Object.assign({},g,{T:g.run})).forEach(function(q){var o=g.at+g.lag;r.push([q[0],q[1]+o,q[2]?Math.min(q[2],g.run)+o:0,i])})})});return join(r,G)}
/* 칸이 바뀌어도 이어지는 소리(벨소리 등)는 한 번만 틀어 끝까지 잇고, 경계에서 겹쳐 두 번 나는 소리는 하나만 */
function join(l,G){var r=[];l.sort(function(a,b){return a[1]-b[1]});l.forEach(function(q){var p=r.filter(function(e){return e[0]===q[0]&&e[3]!==q[3]}).pop(),g=G.L[q[3]];if(p&&p[2]&&q[2]&&q[1]-p[2]<Math.max(.4,g.lag+g.f+.1)){p[2]=Math.max(p[2],q[2]);p[3]=q[3];return}if(p&&!q[2]&&!p[2]&&q[1]-p[1]<.09)return;r.push(q)});return r}
function cue1(c,p){var u=H.set.snd[c.id],f=SNDMAP[c.oid?c.oid():c.id],r=[];if(u)u=u.filter(function(q){return SNDMAP.ok(q[0])});if(u)return u.map(function(q){q=q.slice();if(p.it){var v=H.plan(c).v,f=function(t){return(t*v-p.a)/p.v};q[1]=f(q[1]);if(q[2]){q[2]=q[2]>1e8?p.T:Math.min(p.T,f(q[2]));q[1]=Math.max(0,q[1])}}return q}).filter(function(q){return !p.it||q[1]>-.02&&q[1]<p.T&&(!q[2]||q[2]>q[1])});if(!f)return r;
  if(typeof f==='function'){var v=el('canvas').getContext('2d');v.canvas.width=54;v.canvas.height=96;K.marks={};K.render(v,c,0,{exit:false,x:p.x});f=f(function(k){return(K.O.opt||{})[k]||''},K.marks)}
  f.forEach(function(q){K.when(c,p.x,q[1]).forEach(function(a,i){if(i&&q[2])return;var e=q[2]?Math.min(p.T,((q[2]>1e8?1e9:K.when(c,p.x,q[2])[0])-p.a)/p.v):0;a=(a-p.a)/p.v;if(a<p.T-.02&&(q[2]?e>.02:a>-.02))r.push([q[0],Math.max(0,a),e])})});return r.sort(function(a,b){return a[1]-b[1]})}
/* 영상 길이에 맞춰 한 줄로 섞기 */
async function mix(c,T,fade){var l=cues(c),bs;if(!l.length)return null;await lib();bs=await Promise.all(l.map(function(q){return buf(q[0])}));var x=new OfflineAudioContext(2,Math.max(1,Math.round(T*SR)),SR),n=0;
  l.forEach(function(q,i){var b=bs[i];if(!b||q[1]>=T)return;var s=x.createBufferSource(),g=x.createGain(),e=q[2]?Math.min(T,q[2]):Math.min(T,q[1]+b.duration-(b.lead||0)),j;for(j=i+1;j<l.length;j++)if(l[j][0]===q[0]&&l[j][3]===q[3]&&l[j][1]>q[1]){e=Math.min(e,l[j][1]);break}
    if(e<=q[1])return;s.buffer=b;s.loop=!!q[2];s.loopStart=b.lead||0;s.loopEnd=b.duration;g.gain.setValueAtTime(1,Math.max(q[1],e-(q[2]&&q[3]!=null?.18:.04)));g.gain.linearRampToValueAtTime(0,e);s.connect(g).connect(x.destination);s.start(q[1],b.lead||0);s.stop(e);n++});
  if(!n)return null;var o=await x.startRendering();if(fade)[0,1].forEach(function(ch){var d=o.getChannelData(ch),w=Math.min(d.length,Math.round(fade*SR));for(var i=0;i<w;i++)d[d.length-1-i]*=i/w});return o}
/* 미리 듣기 */
function halt(){if(node){try{node.stop()}catch(e){}node=null}}
function play(o){halt();if(!H.set.sound||!ready||!ac||ac.state!=='running')return;node=ac.createBufferSource();node.buffer=ready;node.connect(ac.destination);node.start(0,Math.max(0,o||0))}
function wake(){if(!H||!H.set.sound)return;if(!ac)ac=new (window.AudioContext||window.webkitAudioContext)();if(ac.state!=='running')ac.resume().then(function(){H.again()},function(){})}
/* 모션·길이·속도·설정이 바뀌면 다시 섞음 */
function update(){if(!H)return;clearTimeout(timer);halt();ready=null;var v=++ver;if(!H.set.sound){show();return}timer=setTimeout(function(){show();var c=H.cur();lib().then(function(){if(v===ver)show();return H.chain&&H.chain()?mix(c,H.chain().T,0):mix(c,H.plan(c).T,H.plan(c).fade)}).then(function(b){if(v!==ver)return;ready=b;H.again()},function(e){if(v===ver){msg.hidden=false;msg.textContent=e.message+'. 인터넷을 확인하고 다시 켜 주세요.'}})},220)}
function put(l){if(l)H.set.snd[H.cur().id]=l;else delete H.set.snd[H.cur().id];H.keep();update()}
function show(){var on=H.set.sound,c=H.cur();chk.checked=!!on;box.hidden=!on;if(!on)return;var l=cues(c),lo=window.AU&&AU.list.length>0;rows.innerHTML='';msg.hidden=!!l.length;msg.textContent=lo?'이 모션에 정해 둔 소리는 없어요. 아래에서 골라 넣을 수 있어요.':'소리를 불러오는 중…';if(!lo)return;box.lastChild.hidden=false;if(H.chain&&H.chain()){msg.hidden=false;msg.textContent='고른 모션마다 정해 둔 소리가 순서대로 들어가요.';box.lastChild.hidden=true;return}
  l.forEach(function(q,i){var r=el('div','cue'),s=el('select'),n=el('input'),d=el('button','ghost','삭제'),g={};s.setAttribute('aria-label','소리 '+(i+1));all().forEach(function(a){if(!g[a.c]){g[a.c]=el('optgroup');g[a.c].label=a.c;s.append(g[a.c])}var o=el('option','',a.name);o.value=a.id;g[a.c].append(o)});s.value=q[0];s.onchange=function(){q[0]=s.value;put(l)};
    n.type='number';n.min=0;n.step=.1;n.value=+q[1].toFixed(2);n.setAttribute('aria-label','소리 '+(i+1)+' 시작 (초)');n.onchange=function(){var v=Math.max(0,+n.value||0);if(q[2]&&q[2]<=v)q[2]=1e9;q[1]=v;put(l)};d.type='button';d.setAttribute('aria-label','소리 '+(i+1)+' 삭제');d.onclick=function(){l.splice(i,1);put(l)};r.append(s,n,el('span','','초부터'),d);rows.append(r)})}
function init(h){H=h;var a=el('label','ln fade','소리 넣기 (저장할 때 같이)');chk=el('input');chk.type='checkbox';a.append(chk);box=el('div','cues');rows=el('div');msg=el('p','none');
  chk.onchange=function(){H.set.sound=chk.checked;H.keep();if(chk.checked)wake();update()};var b=el('div','acts'),p=el('button','ghost','소리 추가'),z=el('button','ghost','처음으로');p.type=z.type='button';p.onclick=function(){if(!window.AU)return;var l=cues(H.cur());l.push(['iphone-text-ding',0,0]);put(l)};z.onclick=function(){put(null)};b.append(p,z);box.append(msg,rows,b);h.at.after(a,box);
  document.addEventListener('pointerdown',wake,true);document.addEventListener('keydown',wake,true);document.addEventListener('visibilitychange',function(){if(document.hidden)halt();else H.again()});update()}
/* MOV용 16비트 소리 */
function pcm(b){var L=b.getChannelData(0),R=b.getChannelData(1),o=new Int16Array(L.length*2),i,f=function(v){return Math.round(Math.max(-1,Math.min(1,v))*32767)};for(i=0;i<L.length;i++){o[i*2]=f(L[i]);o[i*2+1]=f(R[i])}return o}
var AAC={codec:'mp4a.40.2',sampleRate:SR,numberOfChannels:2,bitrate:192000};
async function aac(){try{return !!window.AudioEncoder&&(await AudioEncoder.isConfigSupported(AAC)).supported}catch(e){return false}}
/* MP4용: 섞은 소리를 AAC로 눌러 mux 에 넣음 */
async function encode(b,mux){var bad,en=new AudioEncoder({output:function(a,m){mux.addAudioChunk(a,m)},error:function(e){bad=e}}),n=b.length,s=4800,i,w,d;en.configure(AAC);for(i=0;i<n;i+=s){w=Math.min(s,n-i);d=new Float32Array(w*2);d.set(b.getChannelData(0).subarray(i,i+w),0);d.set(b.getChannelData(1).subarray(i,i+w),w);var a=new AudioData({format:'f32-planar',sampleRate:SR,numberOfFrames:w,numberOfChannels:2,timestamp:Math.round(i/SR*1e6),data:d});en.encode(a);a.close()}await en.flush();en.close();if(bad)throw bad}
function wav(b){return new Blob([AU.wav({n:b.length,L:b.getChannelData(0),R:b.getChannelData(1)})],{type:'audio/wav'})}
window.SND={init:init,update:update,play:play,halt:halt,mix:mix,cues:cues,pcm:pcm,aac:aac,encode:encode,wav:wav};
})();

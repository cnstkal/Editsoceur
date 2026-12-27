/* 오디오 목록: 듣기 · 한 번에 저장(WAV) · 내 소리 넣기 */
(function(){
var $=function(i){return document.getElementById(i)},el=function(t,c,s){var e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e},MY='내 소리',cat='',au=new Audio(),on=null,mine=[],SVG={p:'M8 5.500v13l11-6.500z',s:'M7 6h3.500v12H7zM13.500 6H17v12h-3.500z'};
var KEY='editsource-kb-audio',cats=[];AU.list.forEach(function(s){if(cats.indexOf(s.c)<0)cats.push(s.c)});cats.push(MY);
try{cat=localStorage.getItem(KEY)||''}catch(e){}if(cats.indexOf(cat)<0)cat=cats[0];
/* 소리 → {b 파일, p 파형, sec 길이}. 처음 쓸 때 한 번만 만든다 */
function get(s){if(s.d)return s.d;var B=AU.cut(s.make()),n=72,p=[],i,j,w=Math.floor(B.n/n);for(i=0;i<n;i++){var m=0;for(j=0;j<w;j+=3)m=Math.max(m,Math.abs(B.L[i*w+j]),Math.abs(B.R[i*w+j]));p.push(m)}var mx=Math.max.apply(0,p)||1;s.sec=B.n/AU.SR;return s.d={b:new Blob([AU.wav(B)],{type:'audio/wav'}),p:p.map(function(v){return v/mx})}}
function url(s){return s.src||s.u||(s.u=URL.createObjectURL(s.file||get(s).b))}
function icon(b,k){b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+SVG[k]+'"/></svg>'}
function draw(r,k){var c=r.cv,p=r.p,x=c.getContext('2d'),W=c.width,H=c.height,n=72,w=W/n;x.clearRect(0,0,W,H);for(var i=0;i<n;i++){var h=Math.max(4,(p?p[i]:.06)*H*.94);x.fillStyle=i/n<k?'#e8457a':'#c9cad3';x.beginPath();x.roundRect(i*w+1,(H-h)/2,w-3,h,3);x.fill()}}
function halt(){au.pause();if(on){icon(on.pb,'p');on.pb.setAttribute('aria-label',on.s.name+' 듣기');draw(on,0);on=null}}
function play(r){var same=on===r;halt();if(same)return;on=r;icon(r.pb,'s');r.pb.setAttribute('aria-label',r.s.name+' 멈추기');au.src=url(r.s);au.currentTime=0;var p=au.play();if(p)p.catch(function(){if(on===r){halt();note('이 소리는 이 브라우저에서 들을 수 없어요.')}});tick()}
function tick(){if(!on)return;draw(on,au.duration>0?au.currentTime/au.duration:0);requestAnimationFrame(tick)}
au.onended=halt;
function note(s){$('note').textContent=s||'';$('note').hidden=!s}
function save(s){var a=el('a');a.href=url(s);a.download=s.file?s.fn:s.id+(s.src?'.mp3':'.wav');document.body.append(a);a.click();a.remove();note(s.name+' 저장했어요.')}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);var r=e.target.row;setTimeout(function(){if(!r.s.file&&!r.s.src){r.p=get(r.s).p;r.sc.textContent=r.s.sec.toFixed(1)+'초';if(on!==r)draw(r,0)}},0)})},{rootMargin:'150px'});
function list(){halt();io.disconnect();var L=$('list');L.innerHTML='';[].forEach.call($('chips').children,function(b){b.setAttribute('aria-pressed',b.dataset.c===cat)});
  $('add').hidden=cat!==MY;var ls=cat===MY?mine:AU.list.filter(function(s){return s.c===cat});if(!ls.length)L.append(el('p','none','아직 넣은 소리가 없어요.'));
  ls.forEach(function(s){var d=el('div','snd'),r={s:s,p:s.file||s.src?s.p:s.d&&s.d.p},t=el('div','t'),h=el('div');r.pb=el('button','pl');r.pb.type='button';r.pb.setAttribute('aria-label',s.name+' 듣기');icon(r.pb,'p');r.cv=el('canvas');r.cv.width=576;r.cv.height=64;r.cv.setAttribute('aria-hidden','true');h.append(el('b','',s.name),r.sc=el('small','',s.sec?s.sec.toFixed(1)+'초':''));t.append(h,r.cv);
    var b=el('button','main sv','저장');b.type='button';b.setAttribute('aria-label',s.name+' 저장');b.onclick=function(){save(s)};r.pb.onclick=function(){play(r)};r.cv.onclick=function(){play(r)};d.append(r.pb,t,b);
    if(s.file){var x=el('button','ghost','삭제');x.type='button';x.setAttribute('aria-label',s.name+' 삭제');x.onclick=function(){if(!confirm(s.name+'을(를) 목록에서 지울까요?'))return;store('delete',s.key);mine=mine.filter(function(m){return m!==s});chips();list()};d.append(x)}
    d.row=r;draw(r,0);L.append(d);io.observe(d)})}
function chips(){var c=$('chips');c.innerHTML='';cats.forEach(function(n){var k=n===MY?mine.length:AU.list.filter(function(s){return s.c===n}).length,b=el('button','',n+' '+k);b.type='button';b.dataset.c=n;b.onclick=function(){cat=n;try{localStorage.setItem(KEY,n)}catch(e){}note('');list()};c.append(b)})}
/* 내 소리는 이 기기 안에만 저장 */
var db=new Promise(function(r){try{var q=indexedDB.open(KEY,1);q.onupgradeneeded=function(){q.result.createObjectStore('a')};q.onsuccess=function(){r(q.result)};q.onerror=function(){r(null)}}catch(e){r(null)}});
function store(m,k,v){return db.then(function(d){if(!d)return;var s=d.transaction('a','readwrite').objectStore('a');m==='put'?s.put(v,k):s.delete(k)})}
function own(f,fn,key){return f.arrayBuffer().then(function(a){var C=window.AudioContext||window.webkitAudioContext,x=new C();return new Promise(function(ok,no){var p=x.decodeAudioData(a,ok,no);if(p&&p.catch)p.catch(no)}).then(function(b){x.close();var D=b.getChannelData(0),w=Math.floor(D.length/72),p=[],i,j;for(i=0;i<72;i++){var m=0;for(j=0;j<w;j+=7)m=Math.max(m,Math.abs(D[i*w+j]));p.push(m)}var mx=Math.max.apply(0,p)||1;return{key:key,file:f,fn:fn,name:fn.replace(/\.[^.]+$/,''),sec:b.duration,p:p.map(function(v){return v/mx})}},function(e){x.close();throw e})})}
$('file').onchange=function(){var fs=[].slice.call(this.files),bad=0;this.value='';Promise.all(fs.map(function(f,i){var k=Date.now()+'-'+i;return own(f,f.name,k).then(function(s){mine.push(s);return store('put',k,{b:f,n:f.name})},function(){bad++})})).then(function(){chips();list();note(bad?bad+'개는 열 수 없는 파일이에요. MP3, WAV, M4A로 넣어 주세요.':fs.length?fs.length+'개를 넣었어요.':'')})};
db.then(function(d){if(!d)return;var q=d.transaction('a').objectStore('a').openCursor(),w=[];q.onsuccess=function(){var c=q.result;if(c){w.push([c.key,c.value]);c.continue()}else if(w.length)Promise.all(w.map(function(e){return own(e[1].b,e[1].n,e[0]).then(function(s){mine.push(s)},function(){})})).then(function(){chips();if(cat===MY)list()})}});
chips();list();
})();

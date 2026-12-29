(function(){
var $=function(i){return document.getElementById(i)};
var DEF={time:'9:41',bat:'80',chg:false,
m:{gs:false,thRaw:'',th:'',n:'샘플 영상 제목입니다. 여기에 원하는 제목을 적어 주세요',ch:'샘플 채널',su:'1만',h:'@samplechannel',lk:'4.3천개',vw:'1.2만회',time:'2시간 전',sub:'구독',pg:'20'},
c:{cnt:'350',x:'샘플 댓글입니다.\n여기에 원하는 댓글 내용을 적어 주세요.'},
cl:{on:false,ti:'댓글',c1:'인기순',c2:'최신순',act:'0',l:[{h:'@username',time:'1일 전',x:'샘플 댓글입니다. 여기에 내용을 적어 주세요',lk:'1.3천',rp:'15',lt:'U',cl:'#5b3fc4'},{h:'@sample2',time:'23시간 전',x:'두 번째 샘플 댓글이에요',lk:'268',rp:'',lt:'S',cl:'#3a9ea0'}]},
u:{n:'다른 샘플 영상의 긴 제목 예시입니다',ch:'샘플 채널',bd:true,vw:'12만',time:'5시간 전',dur:'28:40',pg:'100'}};
var BD='<svg width="12" height="12" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#606060"/><path d="M13 6v7.200a2.600 2.600 0 1 0 1.500 2.300V9h3V6z" fill="#fff"/></svg>',
DOTS='<svg class="ddt" width="16" height="5" viewBox="0 0 16 5" fill="#0f0f0f"><circle cx="2.500" cy="2.500" r="2.300"/><circle cx="8" cy="2.500" r="2.300"/><circle cx="13.500" cy="2.500" r="2.300"/></svg>';
var UP='<path d="M7.500 10.500V20h-4v-9.500zM7.500 10.500 11 3.500c1.600 0 2.600 1.400 2.200 2.900L12.600 9.500H19a2 2 0 0 1 2 2.400l-1.300 6.600A2 2 0 0 1 17.700 20H7.500"/>',
IC=function(d,g,f){return '<svg width="18" height="18" viewBox="0 0 24 24" fill="'+(f?'#0f0f0f':'none')+'" stroke="#0f0f0f" stroke-width="1.800" stroke-linejoin="round" stroke-linecap="round">'+(g?'<g transform="rotate(180 12 12)">'+d+'</g>':d)+'</svg>'},
RP='<path d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-6l-4 3.500V17H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM7.500 8.500h9M7.500 12h6"/>',
CH='<svg width="7" height="12" viewBox="0 0 7 12" fill="none" stroke="#0f0f0f" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M1.200 1.200 5.800 6l-4.600 4.800"/></svg>';
function cmts(){var h='';(S.cl.l||[]).forEach(function(x){
h+='<div class="mi">'+(x.av?'<i class="mav" style="'+bgi(x.av)+'"></i>':'<i class="mav" style="background-color:'+esc(x.cl||'#999')+'">'+esc(x.lt)+'</i>')+(x.rp?'<i class="cth"></i>':'')+
'<div class="mb"><div class="mh">'+esc(x.h)+'<i class="md"></i>'+esc(x.time)+'</div><div class="mt">'+ts(x.x)+'</div><div class="ma">'+IC(UP,0,x.liked)+'<span>'+esc(x.lk)+'</span>'+IC(UP,1,x.disliked)+IC(RP)+'</div>'+(x.rp?'<div class="mr">답글 '+esc(x.rp)+'개'+CH+'</div>':'')+'</div></div>'});
var c=S.cl,a=String(c.act||'0');
var hd='<div class="dch"><i class="dhd"></i><div class="dti">'+esc(c.ti||'댓글')+'</div>'+
'<svg class="din" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0f0f0f" stroke-width="2.100"><circle cx="12" cy="12" r="10"/><text x="12" y="17" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="14" fill="#0f0f0f" stroke="none">i</text></svg>'+
'<svg class="dcx2" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#0f0f0f" stroke-width="2.600" stroke-linecap="round"><path d="M2 2l12 12M14 2 2 14"/></svg>'+
'<div class="dchip"><span'+(a==='0'?' class="on"':'')+'>'+esc(c.c1||'인기순')+'</span><span'+(a==='1'?' class="on"':'')+'>'+esc(c.c2||'최신순')+'</span></div></div>';
return hd+'<div class="dcl">'+(h||'')+'</div>'}
var S,STORE='editsoceur-youtube-detail-v2';
function save(){try{localStorage.setItem(STORE,JSON.stringify(S))}catch(e){console.warn('영상 세부 데이터 저장 실패',e)}}
var PT=0;function persist(){clearTimeout(PT);PT=setTimeout(save,400)}addEventListener('pagehide',save);document.addEventListener('visibilitychange',function(){if(document.hidden)save()});
var UC=new Map();function U(u){if(!u||String(u).slice(0,5)!=='data:')return u;var c=UC.get(u);if(c)return c;try{var i=u.indexOf(','),meta=u.slice(5,i),raw=/;base64/.test(meta)?atob(u.slice(i+1)):decodeURIComponent(u.slice(i+1)),a=new Uint8Array(raw.length);for(var k=0;k<raw.length;k++)a[k]=raw.charCodeAt(k);c=URL.createObjectURL(new Blob([a],{type:meta.split(';')[0]}))}catch(e){c=u}UC.set(u,c);return c}

function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function pc(v){v=parseFloat(v);return isNaN(v)?0:Math.max(0,Math.min(100,v))}
function ts(t){return esc(t).replace(/(\d{1,2}:\d{2}(?::\d{2})?)/g,'<span class="tsl">$1</span>')}
function bgi(u){return u?"background-image:url('"+U(u)+"')":''}
var KEYC={};
function keyGreen(src,cb){
var im=new Image();im.onload=function(){var m=Math.min(1,900/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*m);c.height=Math.round(im.height*m);var x=c.getContext('2d');x.drawImage(im,0,0,c.width,c.height);try{var d=x.getImageData(0,0,c.width,c.height),p=d.data;for(var i=0;i<p.length;i+=4){var r=p[i],g=p[i+1],b=p[i+2];var df=g-Math.max(r,b);if(df>45)p[i+3]=0;else if(df>20)p[i+3]=Math.round(p[i+3]*(45-df)/25)}x.putImageData(d,0,0);cb(c.toDataURL('image/png'))}catch(e){cb(src)}};im.onerror=function(){cb(src)};im.src=src}
function buildTh(){var m=S.m;if(!m.thRaw){m.th='';return}if(!m.gs){m.th=m.thRaw;return}var k=m.thRaw;if(KEYC[k]){m.th=KEYC[k];return}keyGreen(k,function(d){KEYC[k]=d;S.m.th=d;persist();render()})}
function render(){
var m=S.m,p=pc(m.pg);$('dLkU').setAttribute('fill',m.liked?'#0f0f0f':'none');$('dLkD').setAttribute('fill',m.disliked?'#0f0f0f':'none');
$('dV').style.cssText=bgi(m.th);
$('dPi').style.width=p+'%';$('dPu').style.left=p+'%';$('dPu').style.width=Math.min(7,100-p)+'%';
$('dN').textContent=m.n;$('dH').textContent=m.ch;
$('dS').textContent='좋아요 '+m.lk+' · 조회수 '+m.vw+' · '+m.time;
$('dA0').style.cssText=bgi(m.av);$('dSb').textContent=m.sub;[].forEach.call(document.querySelectorAll('#sbSeg button'),function(b){b.classList.toggle('on',/중/.test(m.sub)===/중/.test(b.dataset.v))});
$('dCn').textContent=S.c.cnt;$('dCx').innerHTML=ts(S.c.x);$('dCa').style.cssText=bgi(S.c.av);
var u=S.u;
$('df').classList.toggle('cmode',!!S.cl.on);$('cPrev').hidden=!!S.cl.on;$('cList').hidden=!S.cl.on;
if(S.cl.on){$('dL').innerHTML=cmts();return}
$('dL').innerHTML='<div class="dcd"><div class="dth" style="'+bgi(u.th)+'">'+(u.dur?'<div class="dur">'+esc(u.dur)+'</div>':'')+'<div class="dpb"><i style="width:'+pc(u.pg)+'%"></i></div></div><div class="dif"><i class="dav" style="'+bgi(u.av)+'"></i><div class="dtx"><div class="dtt">'+esc(u.n)+'</div><div class="dmt">'+esc(u.ch)+(u.bd?BD:'')+'<span>▷'+esc(u.vw)+'</span><span class="dsep">·</span><span>'+esc(u.time)+'</span></div></div></div>'+DOTS+'</div>'}
function get(p){return p.split('.').reduce(function(o,k){return o&&o[k]},S)}
function put(p,v){var a=p.split('.'),l=a.pop();a.reduce(function(o,k){return o[k]},S)[l]=v}
var els=[].slice.call(document.querySelectorAll('[data-k]'));
function set(){els.forEach(function(e){if(e.type==='file')return;var v=get(e.dataset.k);if(e.type==='checkbox')e.checked=!!v;else e.value=v==null?'':v})}
function rd(f,cb){var r=new FileReader();r.onload=function(){cb(r.result)};r.readAsDataURL(f)}
els.forEach(function(e){
if(e.type==='file')e.addEventListener('change',function(){if(e.files[0])rd(e.files[0],function(d){put(e.dataset.k,d);if(e.dataset.k==='m.thRaw')buildTh();persist();render()})});
else{var h=function(){put(e.dataset.k,e.type==='checkbox'?e.checked:e.value);if(e.dataset.k==='m.gs')buildTh();persist();render()};e.addEventListener('input',h);e.addEventListener('change',h)}});
function load(reset){if(reset){try{localStorage.removeItem(STORE)}catch(e){}S=JSON.parse(JSON.stringify(DEF))}else{try{var saved=localStorage.getItem(STORE);S=saved?JSON.parse(saved):JSON.parse(JSON.stringify(DEF));if(!S||!S.m||!S.c||!S.u)throw new Error('invalid saved data')}catch(e){S=JSON.parse(JSON.stringify(DEF))}}if(!S.cl)S.cl=JSON.parse(JSON.stringify(DEF.cl));['ti','c1','c2','act'].forEach(function(k){if(S.cl[k]==null)S.cl[k]=DEF.cl[k]});if(!S.cl.l)S.cl.l=[];if(S.m.ch==null)S.m.ch=DEF.m.ch;if(S.m.su==null)S.m.su=DEF.m.su;if(S.m.th&&!S.m.thRaw)S.m.thRaw=S.m.th;buildTh();set();list();render()}
$('reset').onclick=function(){load(true)};
[].forEach.call(document.querySelectorAll('#sbSeg button'),function(b){b.onclick=function(){S.m.sub=b.dataset.v;persist();render()}});
function list(){var h='';S.cl.l.forEach(function(x,i){
h+='<div class="ec" data-i="'+i+'"><div class="row"><label>아이디<input data-f="h" value="'+esc(x.h)+'"></label><label>시간<input data-f="time" value="'+esc(x.time)+'"></label></div>'+
'<label>내용<textarea rows="3" data-f="x">'+esc(x.x)+'</textarea></label>'+
'<div class="row"><label>좋아요<input data-f="lk" value="'+esc(x.lk)+'"></label><label>답글 수(비우면 숨김)<input data-f="rp" value="'+esc(x.rp)+'"></label></div>'+
'<div class="row"><label>프로필 글자<input data-f="lt" value="'+esc(x.lt)+'"></label><label>프로필 색<input data-f="cl" value="'+esc(x.cl)+'"></label></div>'+
'<div class="row"><label class="dpf">프로필 사진 '+(x.av?'(있음)':'')+'<input type="file" accept="image/*" data-f="av"></label></div>'+
'<div class="row"><button type="button" class="eb" data-a="u">↑</button><button type="button" class="eb" data-a="d">↓</button><button type="button" class="eb" data-a="x">✕ 삭제</button></div></div>'});
$('clist').innerHTML=h}
var CL=$('clist'),ix=function(e){return +e.target.closest('.ec').dataset.i};
CL.addEventListener('input',function(e){var f=e.target.dataset.f;if(!f||e.target.type==='file')return;S.cl.l[ix(e)][f]=e.target.value;persist();render()});
CL.addEventListener('change',function(e){var t=e.target;if(t.type==='file'&&t.files[0]){var o=S.cl.l[ix(e)];rd(t.files[0],function(d){o.av=d;persist();list();render()})}});
CL.addEventListener('click',function(e){var a=e.target.dataset.a;if(!a)return;var i=ix(e),m=S.cl.l;
if(a==='x')m.splice(i,1);else if(a==='u'&&i>0){var t=m[i];m[i]=m[i-1];m[i-1]=t}else if(a==='d'&&i<m.length-1){var t2=m[i];m[i]=m[i+1];m[i+1]=t2}
persist();list();render()});
$('addC').onclick=function(){S.cl.l.push({h:'@username',time:'1시간 전',x:'',lk:'',rp:'',lt:'',cl:'#999999'});persist();list();render()};

$('dLkU').addEventListener('click',function(){S.m.liked=!S.m.liked;if(S.m.liked)S.m.disliked=false;persist();render()});
$('dLkD').addEventListener('click',function(){S.m.disliked=!S.m.disliked;if(S.m.disliked)S.m.liked=false;persist();render()});
/* 저장 직전: svg 아이콘을 고해상도 이미지로, 배경 사진(cover)을 실제 img로 바꿔 선명하게 캡처 */
function prep(root){var undo=[],ps=[];
[].slice.call(root.querySelectorAll('svg')).forEach(function(sv){var r=sv.getBoundingClientRect();if(!r.width)return;var c=sv.cloneNode(true);
if(!c.getAttribute('viewBox'))c.setAttribute('viewBox','0 0 '+(sv.getAttribute('width')||r.width)+' '+(sv.getAttribute('height')||r.height));
c.setAttribute('width',r.width*4);c.setAttribute('height',r.height*4);c.setAttribute('xmlns','http://www.w3.org/2000/svg');c.removeAttribute('style');
var im=new Image();im.className=sv.getAttribute('class')||'';im.setAttribute('style',sv.getAttribute('style')||'');im.style.width=r.width+'px';im.style.height=r.height+'px';im.style.display='inline-block';
im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(c));
var par=sv.parentNode;par.replaceChild(im,sv);undo.push(function(){par.replaceChild(sv,im)});ps.push(im.decode?im.decode().catch(function(){}):Promise.resolve())});
[].slice.call(root.querySelectorAll('*')).forEach(function(el){var bg=getComputedStyle(el).backgroundImage,m=/^url\("?(.*?)"?\)$/.exec(bg);if(!m)return;
var src=m[1],w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;
ps.push(new Promise(function(ok){var im=new Image();im.onload=function(){var s=Math.max(w/im.naturalWidth,h/im.naturalHeight),iw=im.naturalWidth*s,ih=im.naturalHeight*s;
im.style.cssText='position:absolute;left:'+(w-iw)/2+'px;top:'+(h-ih)/2+'px;width:'+iw+'px;height:'+ih+'px;max-width:none;pointer-events:none;border-radius:0';
var o={bi:el.style.backgroundImage,ov:el.style.overflow,pos:el.style.position};var cs=getComputedStyle(el);
el.style.backgroundImage='none';el.style.overflow='hidden';if(cs.position==='static')el.style.position='relative';el.insertBefore(im,el.firstChild);
undo.push(function(){im.remove();el.style.backgroundImage=o.bi;el.style.overflow=o.ov;el.style.position=o.pos});ok()};im.onerror=function(){ok()};im.src=src}))});
return Promise.all(ps).then(function(){return function(){undo.reverse().forEach(function(f){f()})}})}
$('savePng').onclick=function(){var b=this,t=b.textContent,restore=function(){};b.disabled=true;b.textContent='저장 중...';
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(function(){return prep($('df'))}).then(function(rs){restore=rs;
return html2canvas($('df'),{scale:Math.max(4,Math.min(8,Math.sqrt(16e6/($('df').offsetWidth*$('df').scrollHeight)))),useCORS:true,backgroundColor:'#fff',logging:false})}).then(function(c){restore();
c.toBlob(function(bl){var a=document.createElement('a');a.href=URL.createObjectURL(bl);var n=new Date(),z=function(x,l){return String(x).padStart(l||2,'0')};a.download='youtube-detail-'+n.getFullYear()+z(n.getMonth()+1)+z(n.getDate())+'-'+z(n.getHours())+z(n.getMinutes())+z(n.getSeconds())+z(n.getMilliseconds(),3)+'.png';
document.body.appendChild(a);a.click();a.remove();b.disabled=false;b.textContent=t},'image/png')
}).catch(function(){restore();b.disabled=false;b.textContent=t;alert('PNG 저장에 실패했습니다.')})};
document.addEventListener('gesturestart',function(e){e.preventDefault()},{passive:false});
load(false);
})();

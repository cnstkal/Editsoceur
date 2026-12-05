(function(){
var $=function(i){return document.getElementById(i)},STORE='windows-login-v1',S;
var DEF={rt:'16/9',md:'b',nm:'사용자',sb:'로그인',pw:'123',sh:'0',rd:'0',ic:'1',av:'',bg:''};
function save(){try{localStorage.setItem(STORE,JSON.stringify(S))}catch(e){}}
function render(){
var f=$('lf');f.style.aspectRatio=S.rt;f.classList.toggle('w',S.rt==='16/9');
$('lNm').textContent=S.nm;$('lSb').textContent=S.sb;$('lSb').style.display=S.md==='b'?'flex':'none';
var p=$('lPw');p.style.display=S.md==='p'?'flex':'none';p.classList.toggle('rd',S.rd==='1');
$('lPt').textContent=S.sh==='1'?S.pw:new Array(S.pw.length+1).join('\u25CF');
$('lIc').style.display=S.ic==='1'?'flex':'none';
var a=$('lAv');a.style.backgroundImage=S.av?"url('"+S.av+"')":'';a.classList.toggle('has',!!S.av);
$('lBg').style.backgroundImage=S.bg?"url('"+S.bg+"')":'';$('lBg').style.display=S.bg?'block':'none'}
var F={iMd:'md',iNm:'nm',iSb:'sb',iPw:'pw',iSh:'sh',iRd:'rd',iIc:'ic'};
function set(){for(var k in F)$(k).value=S[F[k]]}
function load(r){if(r)try{localStorage.removeItem(STORE)}catch(e){}
try{var v=!r&&localStorage.getItem(STORE);S=v?JSON.parse(v):JSON.parse(JSON.stringify(DEF))}catch(e){S=JSON.parse(JSON.stringify(DEF))}
S.rt='16/9';
set();render()}
Object.keys(F).forEach(function(k){var h=function(){S[F[k]]=this.value;save();render()};$(k).addEventListener('input',h);$(k).addEventListener('change',h)});
[['iAv','av'],['iBg','bg']].forEach(function(p){$(p[0]).addEventListener('change',function(e){var f=e.target.files[0];if(!f)return;var r=new FileReader();r.onload=function(){S[p[1]]=r.result;save();render()};r.readAsDataURL(f)})});
$('dAv').onclick=function(){S.av='';$('iAv').value='';save();render()};
$('dBg').onclick=function(){S.bg='';$('iBg').value='';save();render()};
$('reset').onclick=function(){load(true)};
$('savePng').onclick=function(){var b=this,t=b.textContent;b.disabled=true;b.textContent='저장 중...';
html2canvas($('lf'),{scale:3,useCORS:true,backgroundColor:'#000',logging:false}).then(function(c){
c.toBlob(function(bl){var a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='windows-login.png';document.body.appendChild(a);a.click();a.remove();b.disabled=false;b.textContent=t})
}).catch(function(){b.disabled=false;b.textContent=t;alert('PNG 저장 실패')})};

function cap(){return html2canvas($('lf'),{scale:2,useCORS:true,backgroundColor:'#000',logging:false})}
function wait(ms){return new Promise(function(r){setTimeout(r,ms)})}
/* 프레임을 한 번 만든 뒤 미리보기 창에서 재생하고, 거기서 저장 */
function build(say){
var bak=JSON.parse(JSON.stringify(S)),full=S.pw||'',fr={},lf=$('lf');
function shot(k,fn){fn&&fn();return wait(30).then(cap).then(function(c){fr[k]=c})}
var p=(document.fonts&&document.fonts.ready)||Promise.resolve();
return p.then(function(){S.md='b';render();say('프레임 만드는 중... 1');return shot('b')})
.then(function(){$('lSb').classList.add('pr');return shot('pr')})
.then(function(){$('lSb').classList.remove('pr');var q=Promise.resolve();
 for(var i=0;i<=full.length;i++)(function(i){q=q.then(function(){say('프레임 만드는 중... '+(i+2));S.md='p';S.pw=full.slice(0,i);render();return shot('p'+i)})})(i);return q})
.then(function(){$('lPw').querySelector('.ar').classList.add('ap');return shot('ap')})
.then(function(){$('lPw').querySelector('.ar').classList.remove('ap');
 var sbr=$('lSb'),cw=lf.getBoundingClientRect(),W=fr.b.width,H=fr.b.height,k=W/cw.width;
 S.md='b';render();var r=sbr.getBoundingClientRect(),bx=(r.left+r.width*.6-cw.left)*k,by=(r.top+r.height*.6-cw.top)*k;
 Object.assign(S,bak);render();
 var tl=[],t=0;function add(key,d){tl.push({t:t,k:key});t+=d}
 add('b',1400);add('pr',350);add('p0',700);
 for(var i=1;i<=full.length;i++)add('p'+i,i===full.length?600:150+Math.random()*130);
 add('ap',500);add('p'+full.length,500);
 return{fr:fr,tl:tl,T:t,W:W,H:H,bx:bx,by:by}
}).catch(function(e){Object.assign(S,bak);render();throw e})}
function cur(g,W,x,y){g.save();g.translate(x,y);g.scale(W/700,W/700);g.beginPath();g.moveTo(0,0);g.lineTo(0,17);g.lineTo(4.500,13.500);g.lineTo(7.500,20);g.lineTo(10,19);g.lineTo(7,12.500);g.lineTo(12,12.500);g.closePath();g.fillStyle='#fff';g.strokeStyle='#000';g.lineWidth=1;g.fill();g.stroke();g.restore()}
function drawAt(g,A,e){var tl=A.tl,key=tl[0].k;
 for(var i=0;i<tl.length;i++)if(tl[i].t<=e)key=tl[i].k;
 g.drawImage(A.fr[key],0,0);
 if(key==='b'||key==='pr'){var q=Math.min(1,e/900),s=1-Math.pow(1-q,3);cur(g,A.W,A.W*.72+(A.bx-A.W*.72)*s+(key==='pr'?1:0),A.H*.85+(A.by-A.H*.85)*s+(key==='pr'?1:0))}}
function openPreview(A){
var box=document.createElement('div');box.className='an';
box.innerHTML='<div class="an-box" role="dialog" aria-modal="true"><canvas width="'+A.W+'" height="'+A.H+'"></canvas><div class="an-info"></div><div class="an-acts"><button type="button" class="an-close">닫기</button><button type="button" class="an-replay">다시 보기</button><button type="button" class="an-save">영상 저장</button></div></div>';
document.body.appendChild(box);
var q=function(c){return box.querySelector(c)},cv=q('canvas'),g=cv.getContext('2d'),raf=0,alive=true,busy=false;
function lock(on){busy=on;[].forEach.call(box.querySelectorAll('button:not(.an-close)'),function(b){b.disabled=on})}
function run(done){cancelAnimationFrame(raf);var st=performance.now();
 (function step(){var e=performance.now()-st;drawAt(g,A,Math.min(e,A.T));if(!alive)return;if(e<A.T)raf=requestAnimationFrame(step);else done&&done()})()}
function play(){q('.an-info').textContent='미리보기 · 영상 길이 약 '+Math.ceil(A.T/1000)+'초';run()}
function close(){alive=false;cancelAnimationFrame(raf);document.removeEventListener('keydown',key);box.remove()}
function key(e){if(e.key==='Escape')close()}
document.addEventListener('keydown',key);
q('.an-close').onclick=close;q('.an-replay').onclick=function(){if(!busy)play()};
q('.an-save').onclick=function(){
 var mime=['video/mp4;codecs=avc1','video/webm;codecs=vp9','video/webm'].filter(function(m){return window.MediaRecorder&&MediaRecorder.isTypeSupported(m)})[0];
 if(!mime){q('.an-info').textContent='이 브라우저는 영상 저장을 지원하지 않아요 (크롬 권장)';return}
 lock(true);q('.an-info').textContent='영상 녹화 중... (창을 닫지 마세요)';
 var rec=new MediaRecorder(cv.captureStream(30),{mimeType:mime,videoBitsPerSecond:8e6}),ch=[];
 rec.ondataavailable=function(e){e.data.size&&ch.push(e.data)};
 rec.onstop=function(){if(!alive)return;var ext=mime.indexOf('mp4')>-1?'mp4':'webm',a=document.createElement('a');a.href=URL.createObjectURL(new Blob(ch,{type:mime}));a.download='windows-login.'+ext;document.body.appendChild(a);a.click();a.remove();q('.an-info').textContent='저장 완료!';lock(false)};
 rec.start();run(function(){setTimeout(function(){rec.stop()},120)})};
play()}
$('mkAnim').onclick=function(){
var btn=this,t0=btn.textContent;btn.disabled=true;
build(function(m){btn.textContent=m}).then(function(A){btn.disabled=false;btn.textContent=t0;openPreview(A)})
.catch(function(e){btn.disabled=false;btn.textContent=t0;alert(e&&e.message||'영상 만들기에 실패했어요')})};
var tb=document.querySelectorAll('.ps-seg button'),pn=document.querySelectorAll('.ps-pn');
tb.forEach(function(b,i){b.onclick=function(){tb.forEach(function(x,k){x.classList.toggle('on',k===i);pn[k].hidden=k!==i})}});
load(false);
})();

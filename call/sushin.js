(function(){
var $=function(i){return document.getElementById(i)};
var DEF={st:'0',ar:'p',rn:'성화',num:'1588-3819',sub:'대한민국',cn:'연결 중...',tm:'00:00',ed:'통화 종료',bg:'',ty:'0'};
var S,STORE='editsoceur-sushin-v1';
var IDS={iSt:'st',iAr:'ar',iRn:'rn',iCn:'cn',iTm:'tm',iEd:'ed',iTy:'ty'};
function persist(){try{localStorage.setItem(STORE,JSON.stringify(S))}catch(e){}}
function render(){
var f=$('cf'),d=S.st==='3';
f.classList.toggle('c0',S.st==='0'||d);f.classList.toggle('c3',d);f.classList.toggle('wide',S.ar==='w');document.querySelector('.phone').classList.toggle('is-wide',S.ar==='w');var w=S.ar==='w',cs=getComputedStyle(f),ph=w&&cs.backgroundImage.indexOf('url(')>-1;[document.querySelector('.ps-stage'),document.querySelector('.phone')].forEach(function(e){e.style.setProperty('background-image',w?(ph?cs.backgroundImage:'none'):'','important');e.style.setProperty('background-color',w?(ph?cs.backgroundColor:'#2d453f'):'','important');e.style.backgroundSize=w?'cover':'';e.style.backgroundPosition=w?'center':''});
$('rowEnd').style.display=d?'':'none';
f.style.setProperty('background-image',S.bg?'linear-gradient(rgba(0,0,0,.25),rgba(0,0,0,.25)),url("'+S.bg+'")':'','important');f.style.backgroundSize='cover';f.style.setProperty('--ty',(+S.ty||0)+'cqw');f.style.backgroundPosition='center';
$('cS').textContent=d?S.ed:(S.st==='0'?S.cn:S.tm);
$('cN').textContent=S.rn;

$('rowTime').style.display=S.st==='0'?'none':'';}
function set(){for(var k in IDS)$(k).value=S[IDS[k]]}
function load(reset){
if(reset){try{localStorage.removeItem(STORE)}catch(e){}S=JSON.parse(JSON.stringify(DEF))}
else{try{var sv=localStorage.getItem(STORE);S=sv?JSON.parse(sv):JSON.parse(JSON.stringify(DEF));if(!S||typeof S.st!=='string')throw 0;if(S.st==='2')S.st='0';for(var k in DEF)if(S[k]==null)S[k]=DEF[k]}catch(e){S=JSON.parse(JSON.stringify(DEF))}}
set();render();if(S.bg)setTimeout(thumb,0)}
/* 저장해 둔 배경 사진은 카드에도 보여 줌(upl.js 가 카드를 만든 뒤) */
function thumb(){var c=$('iBg').closest('.upl');if(!c){document.addEventListener('DOMContentLoaded',function(){setTimeout(thumb,0)},{once:true});return}var i=c.querySelector('.upl-th img'),t=c.querySelector('.upl-th span');i.src=S.bg;t.hidden=true}
function glob(){for(var k in IDS)S[IDS[k]]=$(k).value;persist();render()}
Object.keys(IDS).forEach(function(id){$(id).addEventListener('input',glob);$(id).addEventListener('change',glob)});
$('reset').onclick=function(){load(true)};
$('iBg').addEventListener('change',function(){var f=this.files&&this.files[0];if(!f){S.bg='';persist();render();return}var u=URL.createObjectURL(f),im=new Image();im.onload=function(){var m=Math.min(1,1000/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*m);c.height=Math.round(im.height*m);c.getContext('2d').drawImage(im,0,0,c.width,c.height);S.bg=c.toDataURL('image/jpeg',.85);URL.revokeObjectURL(u);glob()};im.src=u});
$('savePng').onclick=function(){var b=this,t=b.textContent;b.disabled=true;b.textContent='저장 중...';
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(function(){
return html2canvas($('cf'),{scale:4,useCORS:true,backgroundColor:null,logging:false})}).then(function(c){
c.toBlob(function(bl){var a=document.createElement('a');a.href=URL.createObjectURL(bl);var n=new Date(),z=function(x,l){return String(x).padStart(l||2,'0')};a.download='sushin-'+n.getFullYear()+z(n.getMonth()+1)+z(n.getDate())+'-'+z(n.getHours())+z(n.getMinutes())+z(n.getSeconds())+z(n.getMilliseconds(),3)+'.png';
document.body.appendChild(a);a.click();a.remove();b.disabled=false;b.textContent=t},'image/png')
}).catch(function(){b.disabled=false;b.textContent=t;alert('PNG 저장에 실패했습니다.')})};
$('anim').onclick=function(){var b=this,t=b.textContent,N=Math.max(1,Math.min(120,Math.round(+$('iSec').value)||10)),f=$('cf'),cS=$('cS');
var mt=['video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9','video/webm'].filter(function(m){return window.MediaRecorder&&MediaRecorder.isTypeSupported(m)})[0];
if(!mt){alert('이 브라우저는 영상 저장을 지원하지 않아요. 크롬에서 열어주세요.');return}
var fmt=function(s){return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
var sc=Math.min(4,2560/Math.max(f.offsetWidth,f.offsetHeight));
b.disabled=true;b.textContent='준비 중...';
var cs=getComputedStyle(cS),fr=f.getBoundingClientRect(),z=fr.width/f.offsetWidth||1,tr=cS.getBoundingClientRect();
var st={cx:(tr.left+tr.width/2-fr.left)/z*sc,cy:(tr.top+tr.height/2-fr.top)/z*sc,fs:parseFloat(cs.fontSize)*sc,fw:cs.fontWeight,col:cs.color,ls:(parseFloat(cs.letterSpacing)||0)*sc};
cS.style.visibility='hidden';
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(function(){return html2canvas(f,{scale:sc,useCORS:true,backgroundColor:'#000',logging:false})}).then(function(base){
cS.style.visibility='';b.disabled=false;b.textContent=t;
var W=base.width&~1,H=base.height&~1,ov=document.createElement('div'),raf=0,saving=false,rec,chunks=[];
ov.style.cssText='position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.82);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:16px;box-sizing:border-box';
ov.innerHTML='<canvas style="max-width:100%;max-height:74vh;border-radius:10px;background:#000"></canvas><div class="aif" style="color:#fff;font-size:13px;opacity:.8"></div><div style="display:flex;gap:10px"><button type="button" data-x="c">닫기</button><button type="button" data-x="r">다시 보기</button><button type="button" data-x="s">영상 저장</button></div>';
[].forEach.call(ov.querySelectorAll('button'),function(x){x.style.cssText='height:46px;padding:0 22px;border:0;border-radius:12px;font:inherit;font-size:15px;font-weight:700;cursor:pointer;background:'+(x.dataset.x==='s'?'#e8457a;color:#fff':'#fff;color:#222')});
document.body.appendChild(ov);
var cv=ov.querySelector('canvas'),info=ov.querySelector('.aif'),g;cv.width=W;cv.height=H;g=cv.getContext('2d');
function drawTo(g,n){g.drawImage(base,0,0);g.fillStyle=st.col;g.font=st.fw+' '+st.fs+'px Pretendard,-apple-system,sans-serif';g.textAlign='center';g.textBaseline='middle';if('letterSpacing' in g)g.letterSpacing=st.ls+'px';g.fillText(fmt(n),st.cx,st.cy)}
function draw(n){drawTo(g,n)}
function play(done){cancelAnimationFrame(raf);var t0=performance.now();(function step(){var e=(performance.now()-t0)/1000;draw(Math.min(N,Math.floor(e)+1));if(e<N+1.5)raf=requestAnimationFrame(step);else if(done)done()})()}
function close(){if(!saving)cancelAnimationFrame(raf);ov.remove()}
function stamp(ext){var n=new Date(),z2=function(x,l){return String(x).padStart(l||2,'0')};return 'sushin-anim-'+n.getFullYear()+z2(n.getMonth()+1)+z2(n.getDate())+'-'+z2(n.getHours())+z2(n.getMinutes())+z2(n.getSeconds())+z2(n.getMilliseconds(),3)+ext}
function download(blob,ext){var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=stamp(ext);document.body.appendChild(a);a.spvDone=1;a.click();a.remove();saving=false;info.textContent='저장했어요'}
function loadMuxer(){return window.Mp4Muxer?Promise.resolve():new Promise(function(ok,no){var sc2=document.createElement('script');sc2.src='https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.5/build/mp4-muxer.min.js';sc2.onload=ok;sc2.onerror=no;document.head.appendChild(sc2)})}
/* 빠른 저장: 프리뷰를 어디까지 봤는지와 상관없이 정한 초 전체를 바로 인코딩 */
function fast(){if(!window.VideoEncoder||!window.VideoFrame)return Promise.reject();
var FPS=30,total=N+1.5,n=Math.ceil(total*FPS),ec=document.createElement('canvas'),eg;ec.width=W;ec.height=H;eg=ec.getContext('2d');
var cfg={codec:'avc1.640033',width:W,height:H,bitrate:30000000,framerate:FPS,avc:{format:'avc'},latencyMode:'quality'};
return VideoEncoder.isConfigSupported(cfg).then(function(r){if(!r.supported)throw 0;return loadMuxer()}).then(function(){
var mux=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:W,height:H,frameRate:FPS},fastStart:'in-memory'}),err=null,enc=new VideoEncoder({output:function(c,m){mux.addVideoChunk(c,m)},error:function(e){err=e}}),i=0;
enc.configure(r0(cfg));
return new Promise(function(ok,no){(function step(){try{if(err)throw err;
while(i<n&&enc.encodeQueueSize<8){drawTo(eg,Math.min(N,Math.floor(i/FPS)+1));var fr=new VideoFrame(ec,{timestamp:Math.round(i*1e6/FPS),duration:Math.round(1e6/FPS)});enc.encode(fr,{keyFrame:i%(FPS*2)===0});fr.close();i++}
info.textContent='저장 중... '+Math.round(i/n*100)+'%';
if(i<n)return setTimeout(step,0);
enc.flush().then(function(){if(err)throw err;enc.close();mux.finalize();ok(new Blob([mux.target.buffer],{type:'video/mp4'}))}).catch(no)}catch(e){no(e)}})()})})}
function r0(c){return c}
function realtime(){info.textContent='저장 중... 끝날 때까지 기다려주세요';
rec=new MediaRecorder(cv.captureStream(30),{mimeType:mt,videoBitsPerSecond:30000000});chunks=[];
rec.ondataavailable=function(e){if(e.data&&e.data.size)chunks.push(e.data)};
rec.onstop=function(){download(new Blob(chunks,{type:mt.split(';')[0]}),mt.indexOf('mp4')>=0?'.mp4':'.webm')};
rec.start();play(function(){rec.stop()})}
function save(){if(saving)return;saving=true;info.textContent='저장 중...';fast().then(function(bl){download(bl,'.mp4')}).catch(function(){realtime()})}
ov.addEventListener('click',function(e){var x=e.target.dataset&&e.target.dataset.x;if(x==='c')close();else if(x==='r'&&!saving){info.textContent='';play()}else if(x==='s')save()});
play()
}).catch(function(){cS.style.visibility='';b.disabled=false;b.textContent=t;alert('영상 준비에 실패했습니다.')})};
document.addEventListener('gesturestart',function(e){e.preventDefault()},{passive:false});
document.addEventListener('dblclick',function(e){e.preventDefault()},{passive:false});
load(false);
})();

/* 가벼운 움직임 (저장 결과에는 들어가지 않게 저장하는 동안 멈춤) */
(function(){
var f=document.getElementById('cf'),s=document.getElementById('iSt'),t=0,h=0;
function wait(){f.classList.toggle('wait',s.value==='0'&&!h)}
function go(){if(h)return;clearTimeout(t);f.classList.remove('go','wait');void f.offsetWidth;f.classList.add('go');t=setTimeout(function(){f.classList.remove('go');wait()},900)}
function stop(){clearTimeout(t);clearTimeout(h);f.classList.remove('go','wait');h=setTimeout(function(){h=0;wait()},6000)}
s.addEventListener('change',go);
['savePng','anim'].forEach(function(i){document.getElementById(i).addEventListener('click',stop,true)});
go();
})();

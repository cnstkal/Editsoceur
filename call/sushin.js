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
set();render()}
function glob(){for(var k in IDS)S[IDS[k]]=$(k).value;persist();render()}
Object.keys(IDS).forEach(function(id){$(id).addEventListener('input',glob);$(id).addEventListener('change',glob)});
$('reset').onclick=function(){load(true)};
$('iBg').addEventListener('change',function(){var f=this.files&&this.files[0];if(!f)return;var u=URL.createObjectURL(f),im=new Image();im.onload=function(){var m=Math.min(1,1000/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*m);c.height=Math.round(im.height*m);c.getContext('2d').drawImage(im,0,0,c.width,c.height);S.bg=c.toDataURL('image/jpeg',.85);URL.revokeObjectURL(u);glob()};im.src=u});
$('bgRm').onclick=function(){S.bg='';$('iBg').value='';persist();render()};
$('savePng').onclick=function(){var b=this,t=b.textContent;b.disabled=true;b.textContent='저장 중...';
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(function(){
return html2canvas($('cf'),{scale:4,useCORS:true,backgroundColor:null,logging:false})}).then(function(c){
c.toBlob(function(bl){var a=document.createElement('a');a.href=URL.createObjectURL(bl);var n=new Date(),z=function(x,l){return String(x).padStart(l||2,'0')};a.download='sushin-'+n.getFullYear()+z(n.getMonth()+1)+z(n.getDate())+'-'+z(n.getHours())+z(n.getMinutes())+z(n.getSeconds())+z(n.getMilliseconds(),3)+'.png';
document.body.appendChild(a);a.click();a.remove();b.disabled=false;b.textContent=t},'image/png')
}).catch(function(){b.disabled=false;b.textContent=t;alert('PNG 저장에 실패했습니다.')})};
$('anim').onclick=function(){var b=this,t=b.textContent,N=Math.max(1,Math.min(120,Math.round(+$('iSec').value)||10)),f=$('cf'),cS=$('cS');
var fmt=function(s){return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
var sc=Math.min(4,2560/Math.max(f.offsetWidth,f.offsetHeight));
var cap=function(s){cS.textContent=fmt(s);return html2canvas(f,{scale:sc,useCORS:true,backgroundColor:'#000',logging:false})};
var wait=function(ms){return new Promise(function(ok){setTimeout(ok,Math.max(0,ms))})};
var mt=['video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9','video/webm'].filter(function(m){return window.MediaRecorder&&MediaRecorder.isTypeSupported(m)})[0];
if(!mt){alert('이 브라우저는 영상 저장을 지원하지 않아요. 크롬에서 열어주세요.');return}
b.disabled=true;b.textContent='만드는 중... 1/'+N;
var cv=document.createElement('canvas'),g,cur,keep,rec,chunks=[],start;
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(function(){return cap(1)}).then(function(c){
cv.width=c.width&~1;cv.height=c.height&~1;g=cv.getContext('2d');cur=c;g.drawImage(c,0,0);
rec=new MediaRecorder(cv.captureStream(30),{mimeType:mt,videoBitsPerSecond:30000000});
rec.ondataavailable=function(e){if(e.data&&e.data.size)chunks.push(e.data)};rec.start();start=performance.now();
keep=setInterval(function(){g.drawImage(cur,0,0)},100);
var p=Promise.resolve();
for(var s=2;s<=N;s++)(function(s){p=p.then(function(){return cap(s)}).then(function(c){b.textContent='만드는 중... '+s+'/'+N;return wait(start+(s-1)*1000-performance.now()).then(function(){cur=c})})})(s);
return p}).then(function(){return wait(start+N*1000+1500-performance.now())}).then(function(){
return new Promise(function(ok){rec.onstop=ok;clearInterval(keep);rec.stop()})}).then(function(){
var blob=new Blob(chunks,{type:mt.split(';')[0]}),a=document.createElement('a'),n=new Date(),z=function(x,l){return String(x).padStart(l||2,'0')};
a.href=URL.createObjectURL(blob);a.download='sushin-anim-'+n.getFullYear()+z(n.getMonth()+1)+z(n.getDate())+'-'+z(n.getHours())+z(n.getMinutes())+z(n.getSeconds())+z(n.getMilliseconds(),3)+(mt.indexOf('mp4')>=0?'.mp4':'.webm');
document.body.appendChild(a);a.click();a.remove()}).catch(function(){alert('애니메이션 저장에 실패했습니다.')}).then(function(){clearInterval(keep);render();b.disabled=false;b.textContent=t})};
document.addEventListener('gesturestart',function(e){e.preventDefault()},{passive:false});
document.addEventListener('dblclick',function(e){e.preventDefault()},{passive:false});
load(false);
})();

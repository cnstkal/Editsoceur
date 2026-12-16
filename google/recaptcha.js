(function(){
var $=function(i){return document.getElementById(i)};
var N=9,OK='건너뛰기',TH='#4a90e2';
var D={Key:'소화전',Txt:'가 있는 타일을 모두 선택하세요.\n아무것도 없으면 건너뛰기를 클릭하세요.',Th:'#4a90e2'};
var img=[],sel=[],ord=[];
function load(){$('iKey').value=D.Key;$('iTxt').value=D.Txt;$('iTh').value=D.Th;img=[];sel=[];ord=[];r()}
function r(){
var cap=$('cap');
cap.style.setProperty('--th',$('iTh').value);
$('vKey').textContent=$('iKey').value;$('vTxt').textContent=$('iTxt').value;$('vOk').textContent=OK;
var g=$('grid'),p=$('ph');g.innerHTML='';p.innerHTML='';
for(var i=0;i<N;i++)(function(i){
var c=document.createElement('div');c.className='c'+(sel[i]?' s':'');
var b=document.createElement('b');if(img[i])b.style.backgroundImage='url('+img[i]+')';c.appendChild(b);
c.onclick=function(){if(busy)return;sel[i]=!sel[i];ord=ord.filter(function(x){return x!==i});if(sel[i])ord.push(i);c.classList.toggle('s',sel[i])};g.appendChild(c);
var l=document.createElement('label');l.textContent=img[i]?'':i+1;if(img[i])l.style.backgroundImage='url('+img[i]+')';
var f=document.createElement('input');f.type='file';f.accept='image/*';
f.onchange=function(){if(f.files[0]){img[i]=URL.createObjectURL(f.files[0]);r()}};
l.appendChild(f);p.appendChild(l)})(i);
}
['iKey','iTxt','iTh'].forEach(function(k){$(k).addEventListener('input',r)});
$('reset').onclick=load;
var busy=false;
var cur=document.createElement('div');cur.id='cur';cur.hidden=true;
cur.innerHTML='<svg viewBox="0 0 24 24"><path d="M5 3l14 8-6 1.5L16 21l-3 1.3L10 14.8 5.8 19z" fill="#fff" stroke="#111" stroke-width="1.2" stroke-linejoin="round"/></svg>';
$('cap').appendChild(cur);
var FPS=15,EASE=function(x){return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2};
function plan(){
 var cap=$('cap'),cb=cap.getBoundingClientRect(),tiles=[].slice.call(document.querySelectorAll('#grid .c'));
 var okEl=cap.querySelector('.ok');
 function ctr(el){var r=el.getBoundingClientRect();return{x:r.left-cb.left+r.width/2,y:r.top-cb.top+r.height/2}}
 var g=ctr($('grid')),t=0.5,prev={x:g.x,y:g.y},steps=[];
 ord.forEach(function(i){var p=ctr(tiles[i]),arrive=t+0.5;steps.push({from:prev,to:p,a:t,arrive:arrive,click:arrive+0.1,done:arrive+0.35,tile:i,btn:false});t=arrive+0.35;prev=p});
 var bp=ctr(okEl),arrive=t+0.5;steps.push({from:prev,to:bp,a:t,arrive:arrive,click:arrive+0.1,done:arrive+0.35,tile:-1,btn:true});
 var end=arrive+0.35+1.2;
 return{steps:steps,end:end,g:g,tiles:tiles,ok:okEl};
}
function setFrame(P,time){
 var s=P.steps,x=P.g.x,y=P.g.y,pressed=false,btnDown=false;
 var last=null;
 for(var k=0;k<s.length;k++){var st=s[k];
  if(time<st.a){break}
  if(time<st.arrive){var e=EASE((time-st.a)/(st.arrive-st.a));x=st.from.x+(st.to.x-st.from.x)*e;y=st.from.y+(st.to.y-st.from.y)*e}
  else{x=st.to.x;y=st.to.y}
  last=st;
  if(time>=st.click&&time<st.click+0.15){pressed=true}
  if(st.btn&&time>=st.click&&time<st.click+0.25)btnDown=true;
 }
 // 선택 상태: 클릭 시점 이후에만 체크
 P.steps.forEach(function(st){if(!st.btn){var on=time>=st.click;P.tiles[st.tile].classList.toggle('s',on)}});
 cur.style.transform='translate('+x+'px,'+y+'px) scale('+(pressed?.85:1)+')';
 P.ok.classList.toggle('pr',btnDown);
}
$('anim').onclick=function(){
 if(busy)return;busy=true;
 var btn=this,cap=$('cap');btn.disabled=true;
 if(!window.html2canvas||!window.MediaRecorder){alert('녹화를 지원하지 않는 환경이거나 html2canvas 로딩 실패');busy=false;btn.disabled=false;return}
 var t0=0,P=plan(),n=Math.ceil(P.end*FPS),canvas=null,ctx=null,stream=null,track=null,rec=null,chunks=[];
 var mime=['video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'].filter(function(m){return MediaRecorder.isTypeSupported(m)})[0]||'video/webm';
 // 저장 중에는 선택 상태를 기록 전 상태로 되돌린다
 var before=sel.slice();
 sel=[];
 cur.hidden=false;
 P.tiles.forEach(function(t){t.classList.remove('s')});
 var f=0;
 function fin(){
  if(rec&&rec.state!=='inactive'){rec.stop()}
 }
 function step(){
  if(f>=n){fin();return}
  var time=f/FPS;setFrame(P,time);if(!t0)t0=Date.now();
  return html2canvas(cap,{scale:2,backgroundColor:'#fff',useCORS:true}).then(function(cv){
   if(!canvas){canvas=document.createElement('canvas');canvas.width=cv.width;canvas.height=cv.height;ctx=canvas.getContext('2d');
    stream=canvas.captureStream(0);track=stream.getVideoTracks()[0];rec=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:6000000});
    rec.ondataavailable=function(e){if(e.data.size)chunks.push(e.data)};
    rec.onstop=function(){var a=document.createElement('a');a.download='recaptcha-anim.webm';a.href=URL.createObjectURL(new Blob(chunks,{type:'video/webm'}));a.click();done()};
    rec.start();}
   ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(cv,0,0,canvas.width,canvas.height);
   if(track.requestFrame)track.requestFrame();
   f++;btn.textContent='저장 중… '+Math.round(f/n*100)+'%';
   var wait=Math.max(0,1000/FPS-(Date.now()-t0));t0=Date.now()+wait;
   return new Promise(function(res){setTimeout(res,wait)}).then(step);
  });
 }
 function done(){
  cur.hidden=true;P.ok.classList.remove('pr');sel=before;r();busy=false;btn.disabled=false;btn.textContent='애니메이션으로 저장';
 }
 step().catch(function(){alert('애니메이션 저장에 실패했어요');done()});
};
$('save').onclick=function(){
var cap=$('cap'),ch=cap.parentNode,bg=ch.style.background,pd=ch.style.padding;ch.style.background='none';ch.style.padding='0';
(document.fonts?document.fonts.ready:Promise.resolve()).then(function(){
return html2canvas(cap,{backgroundColor:null,scale:4,useCORS:true})}).then(function(cv){
ch.style.background=bg;ch.style.padding=pd;
var a=document.createElement('a');a.download='recaptcha.png';a.href=cv.toDataURL('image/png');a.click()
}).catch(function(){ch.style.background=bg;ch.style.padding=pd})};
load();
})();

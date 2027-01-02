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
$('save').onclick=function(){
 var b=this;if(busy)return;if(!window.html2canvas){alert('저장 도구를 불러오지 못했어요. 새로고침해 주세요.');return}
 b.disabled=true;
 html2canvas($('cap'),{scale:3,backgroundColor:'#fff',useCORS:true}).then(function(c){var a=document.createElement('a');a.download='recaptcha.png';a.href=c.toDataURL('image/png');document.body.appendChild(a);a.click();a.remove();b.disabled=false},function(){b.disabled=false;alert('PNG 저장에 실패했어요.')});
};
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
/* 이어붙인 영상(pagefilm.js)에서 부름: 누를 때마다 바뀌는 모습만 찍어 두고 화살표는 따로 그림 */
window.PF=async function(){
 var cap=$('cap'),P=plan(),A=[0],L=[],Z=3,c=document.createElement('canvas'),x=c.getContext('2d'),p=new Path2D('M5 3l14 8-6 1.5L16 21l-3 1.3L10 14.8 5.8 19z');
 P.steps.forEach(function(s){A.push(s.click+.001);if(s.btn)A.push(s.click+.26)});cur.hidden=true;
 for(var i=0;i<A.length;i++){setFrame(P,A[i]);L.push(await html2canvas(cap,{scale:Z,backgroundColor:'#fff',useCORS:true,logging:false}))}
 return{sec:P.end,frame:function(t){setFrame(P,t);var k=0;A.forEach(function(a,i){if(t>=a)k=i});c.width=L[k].width;c.height=L[k].height;x.drawImage(L[k],0,0);
  var m=cur.style.transform.match(/-?[\d.]+/g).map(Number),w=(cur.offsetWidth||24)/24;x.setTransform(Z,0,0,Z,m[0]*Z,m[1]*Z);x.scale(m[2]*w*(window.CURSOR_K?CURSOR_K():1),m[2]*w*(window.CURSOR_K?CURSOR_K():1));x.fillStyle='#fff';x.strokeStyle='#111';x.lineWidth=1.2;x.lineJoin='round';x.fill(p);x.stroke(p);x.setTransform(1,0,0,1,0,0);return c}}};
var MUX='https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.5/build/mp4-muxer.min.js';
function loadMuxer(){if(window.Mp4Muxer)return Promise.resolve();return new Promise(function(ok,no){var s=document.createElement('script');s.src=MUX;s.onload=ok;s.onerror=function(){s.remove();no(new Error('mp4-muxer 로딩 실패'))};document.head.appendChild(s)})}
$('anim').onclick=function(){
 if(busy)return;
 var btn=this,cap=$('cap');
 if(!window.html2canvas||!window.VideoEncoder||!window.VideoFrame){alert('이 브라우저에서는 MP4 저장을 지원하지 않아요 (Chrome/Edge 권장)');return}
 busy=true;btn.disabled=true;
 var P=plan(),n=Math.ceil(P.end*FPS),before=sel.slice();
 sel=[];cur.hidden=false;
 P.tiles.forEach(function(t){t.classList.remove('s')});
 var enc=null,mux=null,canvas=null,ctx=null,W=0,H=0,err=null;
 function setupEnc(cv){
  W=cv.width&~1;H=cv.height&~1;
  canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;ctx=canvas.getContext('2d');
  return loadMuxer().then(function(){
   var cands=['avc1.640028','avc1.4d0028','avc1.42001f'];
   return Promise.all(cands.map(function(c){return VideoEncoder.isConfigSupported({codec:c,width:W,height:H,bitrate:8000000,framerate:FPS,avc:{format:'avc'}}).then(function(r){return r.supported?r.config:null},function(){return null})})).then(function(arr){
    var cfg=arr.filter(Boolean)[0];if(!cfg)throw new Error('H.264 인코더를 쓸 수 없어요');
    mux=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:W,height:H,frameRate:FPS},fastStart:'in-memory'});
    enc=new VideoEncoder({output:function(c,m){mux.addVideoChunk(c,m)},error:function(e){err=e}});
    enc.configure(cfg);
   });
  });
 }
 function draw(cv,f){
  ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);ctx.drawImage(cv,0,0,W,H);
  var vf=new VideoFrame(canvas,{timestamp:Math.round(f*1e6/FPS),duration:Math.round(1e6/FPS)});
  enc.encode(vf,{keyFrame:f%(FPS*2)===0});vf.close();
 }
 function step(f){
  if(f>=n)return enc.flush().then(function(){
   if(err)throw err;enc.close();mux.finalize();
   var a=document.createElement('a');a.download='recaptcha-anim.mp4';a.href=URL.createObjectURL(new Blob([mux.target.buffer],{type:'video/mp4'}));a.click();
  });
  setFrame(P,f/FPS);
  return html2canvas(cap,{scale:2,backgroundColor:'#fff',useCORS:true}).then(function(cv){
   var pre=enc?Promise.resolve():setupEnc(cv);
   return pre.then(function(){draw(cv,f);if(err)throw err;btn.textContent='저장 중… '+Math.round((f+1)/n*100)+'%';return step(f+1)});
  });
 }
 function finish(){
  cur.hidden=true;P.ok.classList.remove('pr');sel=before;r();busy=false;btn.disabled=false;btn.textContent='애니메이션으로 저장';
 }
 step(0).then(finish,function(e){alert('MP4 저장에 실패했어요: '+(e&&e.message||e));finish()});
};
load();
})();

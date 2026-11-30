(function(){
var $=function(i){return document.getElementById(i)};
var CF=$('sf')?{id:'sf',sc:'.sl',n:'search'}:$('pf')?{id:'pf',sc:'.pbody',n:'profile'}:$('ks')?{id:'ks',sc:null,n:'jisikin2',W:1080,MH:1920}:null;
if(!CF||!window.html2canvas)return;
var KEY='nvAnim_'+CF.n,DEF={sp:100,hs:.8,he:1,p0:0,p1:100,bg:'tp'},S={};
for(var q in DEF)S[q]=DEF[q];
try{var sv=JSON.parse(localStorage.getItem(KEY)||'{}');for(q in sv)if(q in DEF)S[q]=sv[q]}catch(e){}
var img,top=0,bot=0,sH=0,Hn=0,W0=0,H0=0,cs=1,max=0,dur=0,total=1,t=0,playing=false,raf=0,last=0;

/* ---------- UI ---------- */
var st=document.createElement('style');
st.textContent='#nvOv{position:fixed;inset:0;background:rgba(0,0,0,.6);display:none;align-items:center;justify-content:center;z-index:9999;padding:12px}#nvOv.on{display:flex}'
+'#nvBox{background:#fff;color:#111;border-radius:20px;padding:16px;width:min(560px,100%);max-height:100%;overflow:auto}'
+'#nvCv{display:block;margin:0 auto 8px;height:min(46vh,720px);width:auto;max-width:100%;background:repeating-conic-gradient(#ddd 0 25%,#fff 0 50%) 0 0/20px 20px}#nvCv.gr{background:#0f0}'
+'#nvOv .r{display:grid;grid-template-columns:repeat(var(--c),1fr);gap:8px;margin:0 0 8px}'
+'#nvOv button{height:auto!important;padding:11px 4px;border:0;border-radius:10px;background:#e8e8e8;color:#222;font-size:14px;font-weight:600;cursor:pointer}'
+'#nvOv button.on,#nvOv button.k{background:#1a1a1a;color:#fff}#nvOv button:disabled{opacity:.5}'
+'#nvOv label{display:grid;grid-template-columns:84px 1fr 56px;align-items:center;gap:8px;font-size:13px;margin:0 0 6px}#nvOv label b{text-align:right;font-weight:600}'
+'#nvOv input[type=range]{width:100%;margin:0;padding:0;height:auto;border:0}#nvInfo{text-align:center;font-size:12.5px;color:#555;margin:2px 0 8px}';
document.head.appendChild(st);
var ov=document.createElement('div');ov.id='nvOv';
ov.innerHTML='<div id="nvBox"><canvas id="nvCv"></canvas><input id="nvT" type="range" min="0" max="1000" value="0" style="width:100%;margin:0 0 8px">'
+'<div class="r" style="--c:2"><button id="nvP">재생</button><button id="nvRs">처음부터</button></div>'
+'<label>속도<input id="nvSp" type="range" min="10" max="600" step="5"><b></b></label>'
+'<label>스크롤 시간<input id="nvDu" type="range" min=".5" max="30" step=".1"><b></b></label>'
+'<label>시작 대기<input id="nvHs" type="range" min="0" max="5" step=".1"><b></b></label>'
+'<label>끝 대기<input id="nvHe" type="range" min="0" max="5" step=".1"><b></b></label>'
+'<label>시작 위치<input id="nvP0" type="range" min="0" max="100" step="1"><b></b></label>'
+'<label>끝 위치<input id="nvP1" type="range" min="0" max="100" step="1"><b></b></label>'
+'<div class="r" style="--c:2" data-g="bg"><button data-v="tp">투명</button><button data-v="gr">그린 스크린</button></div>'
+'<div id="nvInfo"></div><div class="r" style="--c:3"><button id="nvX">닫기</button><button id="nvSv">설정 저장</button><button id="nvS" class="k">영상 저장</button></div></div>';
document.body.appendChild(ov);
var cv=$('nvCv'),info=$('nvInfo');
var ab=document.createElement('button');ab.id='nvAnim';ab.type='button';ab.textContent='애니메이션 모드';
ab.style.cssText='flex:1.4;height:52px;border:0;border-radius:14px;background:#15161a;color:#fff;font-size:15px;font-weight:700;cursor:pointer';
$('savePng').parentNode.appendChild(ab);

/* ---------- capture (스크롤 영역을 펼쳐서 전체를 한 장으로) ---------- */
function capture(){
 var el=$(CF.id),m={};
 W0=CF.W||el.offsetWidth;
 var est=CF.W?el.offsetHeight:el.offsetHeight+(CF.sc&&el.querySelector(CF.sc)?el.querySelector(CF.sc).scrollHeight:0);
 cs=Math.max(1,Math.min(2160/W0,15000/Math.max(est,100)));
 var saveT=el.style.transform;
 return (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(function(){
  var o={};if(CF.W){H0=el.offsetHeight;el.style.transform='none'}else H0=el.offsetHeight;
  return html2canvas(el,{backgroundColor:null,scale:cs,useCORS:true,logging:false,onclone:function(d){
   var c=d.getElementById(CF.id);
   for(var p=c.parentElement;p;p=p.parentElement){p.style.overflow='visible';p.style.height='auto';p.style.maxHeight='none';p.style.transform='none';p.style.zoom='1'}
   c.style.transform='none';c.style.height='auto';c.style.aspectRatio='auto';c.style.overflow='visible';c.style.flex='none';
   var s=CF.sc&&c.querySelector(CF.sc);
   if(s){s.style.flex='none';s.style.height='auto';s.style.maxHeight='none';s.style.overflow='visible'}
   var cr=c.getBoundingClientRect();
   if(s){var sr=s.getBoundingClientRect();m.top=sr.top-cr.top;m.sH=sr.height}
  }})}).then(function(c){
  el.style.transform=saveT;
  img=c;Hn=c.height/cs;top=m.top||0;sH=m.sH||Hn;bot=Math.max(0,Hn-top-sH);
  if(CF.W)H0=Math.min(Hn,CF.MH);
  max=Math.max(0,sH-(H0-top-bot));
 }).catch(function(e){el.style.transform=saveT;throw e});
}

/* ---------- timeline ---------- */
var cl=function(x){return Math.max(0,Math.min(1,x))};
function plan(){
 var dist=max*Math.abs(S.p1-S.p0)/100,v=S.sp*W0/360;
 dur=dist?Math.max(.5,dist/v):0;total=Math.max(.1,S.hs+dur+S.he);
}
function pos(tt){var p=dur?cl((tt-S.hs)/dur):0,e=(1-Math.cos(Math.PI*p))/2;return max*(S.p0+(S.p1-S.p0)*e)/100}
function draw(c,tt){
 var ctx=c.getContext('2d'),k=c.width/W0,sy=pos(tt),vis=H0-top-bot;
 ctx.clearRect(0,0,c.width,c.height);
 if(S.bg=='gr'){ctx.fillStyle='#00ff00';ctx.fillRect(0,0,c.width,c.height)}
 function seg(y0,h,dy){var a=Math.round(y0*cs),b=Math.min(img.height,Math.round((y0+h)*cs));if(b<=a)return;
  ctx.drawImage(img,0,a,img.width,b-a,0,dy*k,W0*k,(b-a)/cs*k)}
 if(top>0)seg(0,top,0);
 seg(top+sy,vis,top);
 if(bot>0)seg(Hn-bot,bot,H0-bot);
}
function paint(){draw(cv,t);$('nvT').value=t/total*1000;
 info.textContent=(max?'':'스크롤할 내용이 거의 없어요 · ')+'스크롤 '+dur.toFixed(1)+'초 · 총 '+total.toFixed(1)+'초 · '+(S.bg=='gr'?'그린 스크린':'투명 WebM')}
function tick(now){if(!playing)return;t=Math.min(total,t+(now-last)/1000);last=now;paint();
 if(t>=total){playing=false;$('nvP').textContent='재생'}else raf=requestAnimationFrame(tick)}
function play(){if(t>=total)t=0;playing=true;last=performance.now();$('nvP').textContent='일시정지';raf=requestAnimationFrame(tick)}
function pause(){playing=false;cancelAnimationFrame(raf);$('nvP').textContent='재생'}

/* ---------- controls ---------- */
function lab(i,txt){$(i).parentNode.lastChild.textContent=txt}
function syncUI(){
 plan();
 $('nvSp').value=S.sp;lab('nvSp',S.sp);$('nvHs').value=S.hs;lab('nvHs',(+S.hs).toFixed(1)+'초');$('nvHe').value=S.he;lab('nvHe',(+S.he).toFixed(1)+'초');
 $('nvP0').value=S.p0;lab('nvP0',S.p0+'%');$('nvP1').value=S.p1;lab('nvP1',S.p1+'%');$('nvDu').value=dur;lab('nvDu',dur.toFixed(1)+'초');
 [].forEach.call(ov.querySelectorAll('[data-g] button'),function(x){x.classList.toggle('on',x.dataset.v==S.bg)});
 cv.className=S.bg=='gr'?'gr':'';t=Math.min(t,total);paint();
}
[['nvSp','sp'],['nvHs','hs'],['nvHe','he'],['nvP0','p0'],['nvP1','p1']].forEach(function(a){
 $(a[0]).addEventListener('input',function(){S[a[1]]=+this.value;syncUI()})});
$('nvDu').addEventListener('input',function(){var dist=max*Math.abs(S.p1-S.p0)/100;if(!dist)return;
 S.sp=Math.max(10,Math.min(600,dist/(W0/360)/(+this.value)));syncUI()});
$('nvT').addEventListener('input',function(){pause();t=this.value/1000*total;paint()});
ov.addEventListener('click',function(e){var x=e.target;if(x.tagName=='BUTTON'&&x.parentNode.dataset.g){S.bg=x.dataset.v;syncUI()}});
$('nvP').onclick=function(){playing?pause():play()};
$('nvRs').onclick=function(){pause();t=0;play()};
$('nvSv').onclick=function(){try{localStorage.setItem(KEY,JSON.stringify(S));this.textContent='저장됨 ✓'}catch(e){this.textContent='저장 실패'}var b=this;setTimeout(function(){b.textContent='설정 저장'},1200)};
$('nvX').onclick=function(){pause();ov.classList.remove('on')};
ab.onclick=function(){ov.classList.add('on');info.textContent='준비 중…';pause();
 capture().then(function(){cv.width=720;cv.height=Math.round(720*H0/W0);t=0;syncUI();play()}).catch(function(){info.textContent='캡처에 실패했어요'})};

/* ---------- save video ---------- */
$('nvS').onclick=function(){
 var btn=this;pause();
 var Wo=2160,Ho=Math.round(2160*H0/W0/2)*2;if(Ho>3840){Ho=3840;Wo=Math.round(3840*W0/H0/2)*2}
 var oc=document.createElement('canvas');oc.width=Wo;oc.height=Ho;
 var list=S.bg=='tp'?['video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm']:['video/mp4;codecs=avc1','video/webm;codecs=vp9','video/webm'];
 var mime=list.filter(function(m){return window.MediaRecorder&&MediaRecorder.isTypeSupported(m)})[0];
 if(!mime){alert('이 브라우저는 영상 저장을 지원하지 않아요. 크롬에서 열어주세요.');return}
 draw(oc,0);var rec=new MediaRecorder(oc.captureStream(30),{mimeType:mime,videoBitsPerSecond:40e6}),ch=[];
 rec.ondataavailable=function(e){if(e.data.size)ch.push(e.data)};
 rec.onstop=function(){var a=document.createElement('a'),ext=mime.indexOf('mp4')>0?'mp4':'webm';
  a.href=URL.createObjectURL(new Blob(ch,{type:mime}));a.download='naver-'+CF.n+'-scroll-'+(S.bg=='tp'?'transparent':'green')+'.'+ext;a.click();
  btn.disabled=false;btn.textContent='영상 저장'};
 btn.disabled=true;btn.textContent='저장 중…';rec.start();
 var t0=performance.now();(function f(now){var tt=Math.min(total,(now-t0)/1000);draw(oc,tt);
  if(tt<total)requestAnimationFrame(f);else setTimeout(function(){rec.stop()},150)})(t0);
};
})();

(function(){
var $=function(i){return document.getElementById(i)};
var S={sp:260},img=null,raf=0,total=0,max=0,VIEW=480,Hn=640,cs=4,name='namuwiki';

var css=document.createElement('style');
css.textContent='#anOv{position:fixed;inset:0;background:rgba(0,0,0,.6);display:none;align-items:center;justify-content:center;z-index:9999;padding:12px}'
+'#anOv.on{display:flex}#anBox{background:#fff;border-radius:20px;padding:18px;width:min(810px,100%);max-height:100%;overflow:auto}'
+'#anCv{display:block;margin:0 auto 10px;max-width:100%;max-height:48vh;background:#fff;border:1px solid #ddd}'
+'.anR{display:grid;grid-template-columns:repeat(var(--c),1fr);gap:8px;margin-bottom:8px}'
+'.anR button{height:auto!important;padding:13px 4px;border:0;border-radius:10px;background:#e8e8e8;color:#222;font-size:14px;font-weight:500;cursor:pointer}'
+'.anR button.on{background:#1a1a1a;color:#fff}.anR button:disabled{opacity:.5}#anInfo{text-align:center;font-size:13px;color:#555;margin:2px 0 8px}';
document.head.appendChild(css);

var ov=document.createElement('div');ov.id='anOv';
ov.innerHTML='<div id="anBox"><canvas id="anCv"></canvas>'
+'<div class="anR" style="--c:3" data-g="sp"><button data-v="140">느리게</button><button data-v="260" class="on">보통</button><button data-v="480">빠르게</button></div>'
+'<div id="anInfo"></div><div class="anR" style="--c:3"><button id="anX">닫기</button><button id="anR">다시 보기</button><button id="anS" style="background:#1a1a1a;color:#fff">영상 저장</button></div></div>';
document.body.appendChild(ov);
var cv=$('anCv'),info=$('anInfo');

var b=document.createElement('button');b.id='anim';b.type='button';b.textContent='애니메이션 저장';
b.style.cssText='flex:1.6;background:#1a1a1a;color:#fff';
$('savePng').parentNode.appendChild(b);

/* 위키 화면을 한 장으로 캡처. 맨 위 여백(상단 흰 공간)은 잘라내고, 가로 360 기준으로 맞춰 비율이 늘어나지 않게 함 */
function capture(){
 var card=$('wC'),cr=card.getBoundingClientRect(),f=cr.width/360;
 var hd=card.querySelector('.wh'),top0=hd?(hd.getBoundingClientRect().top-cr.top)/f:0;
 Hn=card.scrollHeight/f;
 cs=Math.max(2,Math.min(6,15000/Math.max(Hn,VIEW)));
 return (document.fonts?document.fonts.ready:Promise.resolve()).then(function(){
  return html2canvas(card,{backgroundColor:"#ffffff",scale:cs,useCORS:true,onclone:function(d){
   var c=d.getElementById('wC');c.style.height='auto';c.style.overflow='visible';c.style.flex='none';
  }})}).then(function(c){
   var u=c.width/360,t=Math.max(0,Math.round(top0*u)),o=document.createElement('canvas');
   o.width=c.width;o.height=c.height-t;
   o.getContext('2d').drawImage(c,0,t,c.width,o.height,0,0,o.width,o.height);
   img=o;Hn=o.height/u;
  });
}

function plan(){
 max=Math.max(0,Hn-VIEW);var dur=max?Math.max(1.5,max/S.sp):0;
 S.dur=dur;total=.6+dur+.8;
}
var cl=function(x){return Math.max(0,Math.min(1,x))},ea=function(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};

function size(c,big){c.width=big?2160:720;c.height=big?2880:960}

function draw(c,t){
 var ctx=c.getContext('2d'),W=c.width,H=c.height;ctx.fillStyle="#fff";ctx.fillRect(0,0,W,H);
 var u=img.width/360,sy=S.dur?max*ea(cl((t-.6)/S.dur)):0;
 ctx.drawImage(img,0,sy*u,img.width,VIEW*u,0,0,W,H);   // 360×480(3:4) 영역을 그대로 채움: 늘어남 없음
}

function play(){
 cancelAnimationFrame(raf);if(!img)return;plan();size(cv,0);
 info.textContent=(max?total.toFixed(1)+'초':'스크롤할 내용이 없어요 (내용을 더 추가해 주세요)')+' · 2160×2880 (3:4)';
 var t0=performance.now();(function f(now){var t=Math.min(total,(now-t0)/1000);draw(cv,t);if(t<total)raf=requestAnimationFrame(f)})(t0);
}

function save(){
 var btn=$('anS');cancelAnimationFrame(raf);plan();
 var oc=document.createElement('canvas');size(oc,1);
 var list=['video/mp4;codecs=avc1','video/webm;codecs=vp9','video/webm'];
 var mime=list.filter(function(m){return window.MediaRecorder&&MediaRecorder.isTypeSupported(m)})[0];
 if(!mime){alert('이 브라우저는 영상 저장을 지원하지 않아요. 크롬에서 열어주세요.');return}
 draw(oc,0);var rec=new MediaRecorder(oc.captureStream(30),{mimeType:mime,videoBitsPerSecond:40e6}),ch=[];
 rec.ondataavailable=function(e){if(e.data.size)ch.push(e.data)};
 rec.onstop=function(){var a=document.createElement('a'),ext=mime.indexOf('mp4')>0?'mp4':'webm';
  a.href=URL.createObjectURL(new Blob(ch,{type:mime}));a.download=name+'_scroll.'+ext;a.click();
  btn.disabled=false;btn.textContent='영상 저장'};
 btn.disabled=true;btn.textContent='저장 중…';rec.start();
 var t0=performance.now();(function f(now){var t=Math.min(total,(now-t0)/1000);draw(oc,t);
  if(t<total)requestAnimationFrame(f);else setTimeout(function(){rec.stop()},150)})(t0);
}

ov.addEventListener('click',function(e){var x=e.target;if(x.tagName!='BUTTON'||x.disabled)return;var g=x.parentNode.dataset.g;
 if(g){S[g]=+x.dataset.v;[].forEach.call(x.parentNode.children,function(y){y.classList.toggle('on',y===x)});play()}});
b.onclick=function(){ov.classList.add('on');info.textContent='준비 중…';capture().then(play).catch(function(){info.textContent='캡처에 실패했어요'})};
$('anX').onclick=function(){cancelAnimationFrame(raf);ov.classList.remove('on')};
$('anR').onclick=play;$('anS').onclick=save;
})();

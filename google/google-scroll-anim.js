(function(){
var $=function(i){return document.getElementById(i)};
var S={ori:'v',bg:'none',sp:110},img=null,top=0,Hn=640,cs=4,total=0,max=0,raf=0,name=location.pathname.split('/').pop().replace('.html','');

var css=document.createElement('style');
css.textContent='#anOv{position:fixed;inset:0;background:rgba(0,0,0,.6);display:none;align-items:center;justify-content:center;z-index:9999;padding:12px}'
+'#anOv.on{display:flex}#anBox{background:#fff;border-radius:20px;padding:18px;width:min(810px,100%);max-height:100%;overflow:auto}'
+'#anCv{display:block;margin:0 auto 10px;max-width:100%;max-height:48vh;background:repeating-conic-gradient(#ddd 0 25%,#fff 0 50%) 0 0/20px 20px}'
+'#anCv.gr{background:#0f0}.anR{display:grid;grid-template-columns:repeat(var(--c),1fr);gap:8px;margin-bottom:8px}'
+'.anR button{height:auto!important;padding:13px 4px;border:0;border-radius:10px;background:#e8e8e8;color:#222;font-size:14px;font-weight:500;cursor:pointer}'
+'.anR button.on{background:#1a1a1a;color:#fff}.anR button:disabled{opacity:.5}#anInfo{text-align:center;font-size:13px;color:#555;margin:2px 0 8px}';
document.head.appendChild(css);

var ov=document.createElement('div');ov.id='anOv';
ov.innerHTML='<div id="anBox"><canvas id="anCv"></canvas>'
+'<div class="anR" style="--c:3" data-g="sp"><button data-v="60">느리게</button><button data-v="110">보통</button><button data-v="200">빠르게</button></div>'
+'<div id="anInfo"></div><div class="anR" style="--c:3"><button id="anX">닫기</button><button id="anR">다시 보기</button><button id="anS" style="background:#1a1a1a;color:#fff">저장</button></div></div>';
document.body.appendChild(ov);
var cv=$('anCv'),info=$('anInfo');

var b=document.createElement('button');b.id='anim';b.type='button';b.textContent='애니메이션 저장';
b.style.cssText='flex:1.6;background:#1a1a1a;color:#fff';
$('savePng').parentNode.appendChild(b);

/* 카드 전체(스크롤 영역 펼친 상태)를 한 장으로 캡처 */
function capture(){
 var card=document.querySelector('#cap .card'),sc=document.querySelector('#cap .gd')||document.querySelector('#cap .vl');
 var cr=card.getBoundingClientRect(),f=cr.width/360;
 top=sc?(sc.getBoundingClientRect().top-cr.top)/f:0;
 var est=sc?top+sc.scrollHeight/f:card.scrollHeight/f;
 cs=Math.max(2,Math.min(6,15000/Math.max(est,640)));
 return (document.fonts?document.fonts.ready:Promise.resolve()).then(function(){
  return html2canvas(card,{backgroundColor:null,scale:cs,useCORS:true,onclone:function(d){
   ['stage','fit'].forEach(function(i){var e=d.getElementById(i);if(e){e.style.overflow='visible';e.style.zoom=1;e.style.height='auto'}});
   var fr=d.querySelector('.fr');if(fr)fr.style.height='auto';
   var cp=d.getElementById('cap');cp.style.height='auto';cp.style.alignItems='flex-start';
   var c=d.querySelector('#cap .card');c.style.height='auto';c.style.aspectRatio='auto';c.style.overflow='visible';c.style.flex='none';
   var s=d.querySelector('#cap .gd')||d.querySelector('#cap .vl');if(s){s.style.height='auto';s.style.overflow='visible';s.style.flex='none'}
  }})}).then(function(c){img=c;Hn=c.height/cs});
}

function plan(){
 max=Math.max(0,Hn-640);var dur=max?Math.max(1.5,max/S.sp):0;
 S.dur=dur;total=.6+dur+.8;
}
function size(c,big){var h=S.ori=='h';c.width=big?(h?3840:2160):(h?1280:720);c.height=big?(h?2160:3840):(h?720:1280)}
var cl=function(x){return Math.max(0,Math.min(1,x))},ea=function(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};

function draw(c,t){
 var ctx=c.getContext('2d'),W=c.width,H=c.height;ctx.clearRect(0,0,W,H);
 var k=S.ori=='v'?W/360:H*.9/640,dx=(W-360*k)/2,dy=(H-640*k)/2;
 var sy=S.dur?max*ea(cl((t-.6)/S.dur)):0;
 if(top>0)ctx.drawImage(img,0,0,img.width,top*cs,dx,dy,360*k,top*k);
 var vis=640-top;
 ctx.drawImage(img,0,(top+sy)*cs,img.width,vis*cs,dx,dy+top*k,360*k,vis*k);
}

function play(){
 cancelAnimationFrame(raf);if(!img)return;plan();size(cv,0);
 info.textContent=(max?total.toFixed(1)+'초':'스크롤할 내용이 없어요 (항목을 더 추가해 주세요)')+' · 2160×3840 · 화면 그대로';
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
  btn.disabled=false;sync()};
 btn.disabled=true;btn.textContent='저장 중…';rec.start();
 var t0=performance.now();(function f(now){var t=Math.min(total,(now-t0)/1000);draw(oc,t);
  if(t<total)requestAnimationFrame(f);else setTimeout(function(){rec.stop()},150)})(t0);
}

function sync(){[].forEach.call(ov.querySelectorAll('[data-g]'),function(g){[].forEach.call(g.children,function(x){x.classList.toggle('on',String(S[g.dataset.g])==x.dataset.v)})});
 $('anS').textContent='영상 저장'}
ov.addEventListener('click',function(e){var x=e.target;if(x.tagName!='BUTTON'||x.disabled)return;var g=x.parentNode.dataset.g;
 if(g){S[g]=g=='sp'?+x.dataset.v:x.dataset.v;sync();play()}});
b.onclick=function(){ov.classList.add('on');sync();info.textContent='준비 중…';capture().then(play).catch(function(){info.textContent='캡처에 실패했어요'})};
$('anX').onclick=function(){cancelAnimationFrame(raf);ov.classList.remove('on')};
$('anR').onclick=play;$('anS').onclick=save;
})();

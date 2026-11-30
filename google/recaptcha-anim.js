(function(){
var $=function(i){return document.getElementById(i)};
var S={ori:'h',bg:'tp',ph:'both',sp:.55},imgs=[],raf=0,total=0,tl=null;

/* ---------- style ---------- */
var css=document.createElement('style');
css.textContent='#anOv{position:fixed;inset:0;background:rgba(0,0,0,.6);display:none;align-items:center;justify-content:center;z-index:9999;padding:12px}'
+'#anOv.on{display:flex}#anBox{background:#fff;border-radius:20px;padding:18px;width:min(810px,100%);max-height:100%;overflow:auto;font-family:Roboto,"Noto Sans KR",sans-serif}'
+'#anCv{display:block;margin:0 auto 10px;max-width:100%;max-height:48vh;background:repeating-conic-gradient(#ddd 0 25%,#fff 0 50%) 0 0/20px 20px}'
+'#anCv.gr{background:#0f0}.anR{display:grid;grid-template-columns:repeat(var(--c),1fr);gap:8px;margin-bottom:8px}'
+'.anR button{padding:13px 4px;border:0;border-radius:10px;background:#e8e8e8;color:#222;font:inherit;font-size:14px;font-weight:500;cursor:pointer}'
+'.anR button.on{background:#1a1a1a;color:#fff}.anR button:disabled{opacity:.5}#anInfo{text-align:center;font-size:13px;color:#555;margin:2px 0 8px}';
document.head.appendChild(css);

/* ---------- modal ---------- */
var ov=document.createElement('div');ov.id='anOv';
ov.innerHTML='<div id="anBox"><canvas id="anCv"></canvas>'
+'<div class="anR" style="--c:2" data-g="ori"><button data-v="h">가로 16:9</button><button data-v="v">세로 9:16</button></div>'
+'<div class="anR" style="--c:2" data-g="bg"><button data-v="tp">투명</button><button data-v="gr">그린 스크린</button></div>'
+'<div class="anR" style="--c:3" data-g="ph"><button data-v="both">등장+퇴장</button><button data-v="in">등장만</button><button data-v="out">퇴장만</button></div>'
+'<div class="anR" style="--c:3" data-g="sp"><button data-v=".9">느리게</button><button data-v=".55">보통</button><button data-v=".35">빠르게</button></div>'
+'<div id="anInfo"></div><div class="anR" style="--c:3"><button id="anX">닫기</button><button id="anR">다시 보기</button><button id="anS" style="background:#1a1a1a;color:#fff">저장</button></div></div>';
document.body.appendChild(ov);
var cv=$('anCv'),info=$('anInfo');

/* 버튼 추가 */
var b=document.createElement('button');b.id='anim';b.textContent='애니메이션 저장';
var acts=document.querySelectorAll('.acts');acts[acts.length-1].appendChild(b);

/* ---------- timeline ---------- */
function sels(){var a=[],c=$('grid').children;for(var i=0;i<c.length;i++)if(c[i].classList.contains('s'))a.push(i);
 if(!a.length)for(i=0;i<c.length;i++)a.push(i);return a}
function plan(){
 var s=sels(),tin=S.ph!='out'?.5:0,pre=S.ph=='out'?0:.4,tout=S.ph!='in'?.5:0,st={};
 s.forEach(function(ix,k){st[ix]=S.ph=='out'?-9:tin+pre+k*S.sp});
 total=tin+pre+(S.ph=='out'?0:s.length*S.sp)+.9+tout;
 tl={tin:tin,tout:tout,st:st};
}
var cl=function(x){return Math.max(0,Math.min(1,x))},ea=function(x){return 1-Math.pow(1-x,3)};

/* ---------- draw ---------- */
function wrap(ctx,txt,w){var out=[];txt.split('\n').forEach(function(p){var line='',ws=p.split(' ');
 ws.forEach(function(wd){var t=line?line+' '+wd:wd;if(line&&ctx.measureText(t).width>w){out.push(line);line=wd}else line=t});out.push(line)});return out}
function rr(ctx,x,y,w,h,r){ctx.beginPath();ctx.arc(x+w/2,y+h/2,r,0,7);}
var P=['M17.65 6.35A8 8 0 1 0 19.73 14h-2.08A6 6 0 1 1 12 6c1.66 0 3.14.69 4.22 1.78L13 11h7V4z',
'M12 1a9 9 0 0 0-9 9v7a3 3 0 0 0 3 3h3v-8H5v-2a7 7 0 0 1 14 0v2h-4v8h3a3 3 0 0 0 3-3v-7a9 9 0 0 0-9-9z',
'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-6h2zm0-8h-2V7h2z'].map(function(d){return new Path2D(d)});

function draw(c,t){
 var ctx=c.getContext('2d'),W=c.width,H=c.height;ctx.clearRect(0,0,W,H);
 if(S.bg=='gr'){ctx.fillStyle='#00ff00';ctx.fillRect(0,0,W,H)}
 var n=$('grid').children.length,rows=Math.ceil(n/3),T=(386-8)/3,CW=400;
 var gy=7+168+6,CH=gy+rows*T+(rows-1)*4+7+75;
 var sc=S.ori=='h'?H*.72/CH:W*.8/CW;
 var a=tl.tin?ea(cl(t/tl.tin)):1,dy=(1-a)*30;
 if(tl.tout)a*=1-cl((t-(total-tl.tout))/tl.tout);
 ctx.save();ctx.globalAlpha=a;ctx.translate(W/2-CW*sc/2,H/2-CH*sc/2+dy*sc);ctx.scale(sc,sc);
 ctx.fillStyle='#fff';ctx.shadowColor='rgba(0,0,0,.25)';ctx.shadowBlur=8;ctx.fillRect(0,0,CW,CH);ctx.shadowColor='transparent';
 ctx.fillStyle='#4d8ddf';ctx.fillRect(7,7,386,168);
 ctx.fillStyle='#fff';ctx.textBaseline='top';
 ctx.font='700 34px Roboto,"Noto Sans KR",sans-serif';ctx.fillText($('vKey').textContent,33,33);
 ctx.font='400 15px Roboto,"Noto Sans KR",sans-serif';
 wrap(ctx,$('vTxt').textContent,334).forEach(function(l,i){ctx.fillText(l,33,81+i*22.5)});
 for(var i=0;i<n;i++){
  var x=7+(i%3)*(T+4),y=gy+Math.floor(i/3)*(T+4),p=tl.st[i]==null?0:ea(cl((t-tl.st[i])/.25));
  ctx.save();ctx.beginPath();ctx.rect(x,y,T,T);ctx.clip();
  ctx.fillStyle=p>0?'#fff':'#e5e5e5';ctx.fillRect(x,y,T,T);
  var k=1-.14*p,w=T*k,ix=x+(T-w)/2,iy=y+(T-w)/2,im=imgs[i];
  if(im){var r=Math.max(w/im.width,w/im.height),sw=w/r,sh=w/r;ctx.drawImage(im,(im.width-sw)/2,(im.height-sh)/2,sw,sh,ix,iy,w,w)}
  else{ctx.fillStyle='#e5e5e5';ctx.fillRect(ix,iy,w,w)}
  ctx.fillStyle='rgba(0,0,0,'+.3*p+')';ctx.fillRect(ix,iy,w,w);
  if(p>0){var d=T*.2,cx=x+T-T*.005-d/2*p,cy=y+T*.005+d/2*p;ctx.globalAlpha=a*p;
   ctx.fillStyle='#4a90e2';ctx.beginPath();ctx.arc(cx,cy,d/2*p,0,7);ctx.fill();
   ctx.strokeStyle='#fff';ctx.lineWidth=d*.095;ctx.lineCap=ctx.lineJoin='round';ctx.beginPath();
   ctx.moveTo(cx-d*.28*p,cy+d*.01*p);ctx.lineTo(cx-d*.07*p,cy+d*.2*p);ctx.lineTo(cx+d*.26*p,cy-d*.2*p);ctx.stroke();ctx.globalAlpha=a}
  ctx.restore();
 }
 var fy=gy+rows*T+(rows-1)*4+7;
 ctx.fillStyle='#ddd';ctx.fillRect(0,fy,CW,1);
 ctx.fillStyle='#737373';
 for(i=0;i<3;i++){ctx.save();ctx.translate(20+i*62,fy+1+16+5);ctx.scale(34/24,34/24);ctx.fill(P[i]);ctx.restore()}
 ctx.fillStyle='#4a90e2';ctx.fillRect(293,fy+17,100,44);
 ctx.fillStyle='#fff';ctx.font='500 15px Roboto,"Noto Sans KR",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.fillText($('vOk').textContent,343,fy+39);ctx.textAlign='left';
 ctx.restore();
}

/* ---------- preview ---------- */
function size(c,big){var h=S.ori=='h';c.width=big?(h?3840:2160):(h?1280:720);c.height=big?(h?2160:3840):(h?720:1280)}
function play(){
 cancelAnimationFrame(raf);plan();size(cv,0);cv.className=S.bg=='gr'?'gr':'';
 info.textContent=total.toFixed(1)+'초 · '+(S.ori=='h'?'3840×2160':'2160×3840')+' · '+(S.bg=='gr'?'그린 스크린':'투명 WebM');
 var t0=performance.now();(function f(now){var t=Math.min(total,(now-t0)/1000);draw(cv,t);if(t<total)raf=requestAnimationFrame(f)})(t0);
}
function load(){
 var c=$('grid').children;imgs=[];
 return Promise.all([].map.call(c,function(el,i){return new Promise(function(ok){
  var m=/url\("?([^")]+)"?\)/.exec(el.firstChild.style.backgroundImage||'');
  if(!m)return ok();var im=new Image();im.onload=function(){imgs[i]=im;ok()};im.onerror=ok;im.src=m[1]})}));
}

/* ---------- save ---------- */
function save(){
 var btn=$('anS');cancelAnimationFrame(raf);plan();
 var oc=document.createElement('canvas');size(oc,1);
 var list=S.bg=='tp'?['video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm']:['video/mp4;codecs=avc1','video/webm;codecs=vp9','video/webm'];
 var mime=list.filter(function(m){return window.MediaRecorder&&MediaRecorder.isTypeSupported(m)})[0];
 if(!mime){alert('이 브라우저는 영상 저장을 지원하지 않아요. 크롬에서 열어주세요.');return}
 draw(oc,0);var rec=new MediaRecorder(oc.captureStream(30),{mimeType:mime,videoBitsPerSecond:40e6}),ch=[];
 rec.ondataavailable=function(e){if(e.data.size)ch.push(e.data)};
 rec.onstop=function(){var a=document.createElement('a'),ext=mime.indexOf('mp4')>0?'mp4':'webm';
  a.href=URL.createObjectURL(new Blob(ch,{type:mime}));a.download='recaptcha_'+(S.bg=='tp'?'transparent':'green')+'.'+ext;a.click();
  btn.disabled=false;btn.textContent=(S.bg=='tp'?'투명':'그린')+' 영상 저장'};
 btn.disabled=true;btn.textContent='저장 중…';rec.start();
 var t0=performance.now();(function f(now){var t=Math.min(total,(now-t0)/1000);draw(oc,t);
  if(t<total)requestAnimationFrame(f);else setTimeout(function(){rec.stop()},150)})(t0);
}

/* ---------- events ---------- */
function sync(){[].forEach.call(ov.querySelectorAll('[data-g]'),function(g){[].forEach.call(g.children,function(x){x.classList.toggle('on',String(S[g.dataset.g])==x.dataset.v||(g.dataset.g=='sp'&&+x.dataset.v==S.sp))})});
 $('anS').textContent=(S.bg=='tp'?'투명':'그린')+' 영상 저장'}
ov.addEventListener('click',function(e){var x=e.target;if(x.tagName!='BUTTON'||x.disabled)return;var g=x.parentNode.dataset.g;
 if(g){S[g]=g=='sp'?+x.dataset.v:x.dataset.v;sync();play()}});
b.onclick=function(){ov.classList.add('on');sync();load().then(play)};
$('anX').onclick=function(){cancelAnimationFrame(raf);ov.classList.remove('on')};
$('anR').onclick=play;$('anS').onclick=save;
})();

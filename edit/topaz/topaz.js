(function(){
var $=function(i){return document.getElementById(i)};
var out=$('out'),ctx=out.getContext('2d'),img=null,raf=0,sampleC=null;
var res=null,maskView=null,cache={key:'',sm:null,mk:null},W=0,H=0,srcC=null;
function cvs(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c}
function cl(x,a,b){return x<a?a:x>b?b:x}
function ss(a,b,x){var t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t)}
function sched(){cancelAnimationFrame(raf);raf=requestAnimationFrame(render)}

function sample(){if(sampleC)return sampleC;var c=cvs(640,640),g=c.getContext('2d');
 g.fillStyle='#e9e4e8';g.fillRect(0,0,640,640);
 g.fillStyle='#16101a';g.beginPath();g.ellipse(320,330,230,290,0,0,7);g.fill();
 g.fillStyle='#dba58f';g.beginPath();g.ellipse(320,350,150,200,0,0,7);g.fill();
 g.fillStyle='#16101a';g.beginPath();g.ellipse(320,190,160,70,0,0,7);g.fill();
 g.fillStyle='#fff';[250,390].forEach(function(x){g.beginPath();g.ellipse(x,330,30,16,0,0,7);g.fill()});
 g.fillStyle='#1a1214';[250,390].forEach(function(x){g.beginPath();g.arc(x,330,13,0,7);g.fill()});
 g.fillStyle='#c2403f';g.beginPath();g.ellipse(320,450,38,15,0,0,7);g.fill();
 g.fillStyle='#fff';g.fillRect(0,590,640,50);
 g.fillStyle='#000a';g.font='20px sans-serif';g.textAlign='center';g.fillText('샘플 · 사진을 올려주세요',320,625);
 return sampleC=c}

// ---------- box filter (edge-normalised) ----------
function box(s,d,w,h,r,t){
 for(var y=0;y<h;y++){var row=y*w,acc=0,e=Math.min(r,w-1),x;for(x=0;x<=e;x++)acc+=s[row+x];
  for(x=0;x<w;x++){var lo=Math.max(0,x-r),hi=Math.min(w-1,x+r);t[row+x]=acc/(hi-lo+1);
   if(x+r+1<w)acc+=s[row+x+r+1];if(x-r>=0)acc-=s[row+x-r]}}
 for(var x2=0;x2<w;x2++){var acc2=0,e2=Math.min(r,h-1),y2;for(y2=0;y2<=e2;y2++)acc2+=t[y2*w+x2];
  for(y2=0;y2<h;y2++){var lo2=Math.max(0,y2-r),hi2=Math.min(h-1,y2+r);d[y2*w+x2]=acc2/(hi2-lo2+1);
   if(y2+r+1<h)acc2+=t[(y2+r+1)*w+x2];if(y2-r>=0)acc2-=t[(y2-r)*w+x2]}}
}

// ---------- analysis: skin/lip mask + guided-filter smoothing (low-res) ----------
function analyze(src,sens,smooth){
 var SW=src.width,SH=src.height,ds=Math.min(1,1100/Math.max(SW,SH)),w=Math.max(1,Math.round(SW*ds)),h=Math.max(1,Math.round(SH*ds)),n=w*h;
 var c=cvs(w,h),g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(src,0,0,w,h);
 var a=g.getImageData(0,0,w,h).data,I=new Float32Array(n),ch=[new Float32Array(n),new Float32Array(n),new Float32Array(n)];
 var sk=new Float32Array(n),lp=new Float32Array(n),dd=(sens-50)*.35;
 for(var i=0,j=0;j<n;i+=4,j++){var r=a[i],gg=a[i+1],b=a[i+2],Y=.299*r+.587*gg+.114*b;
  ch[0][j]=r/255;ch[1][j]=gg/255;ch[2][j]=b/255;I[j]=Y/255;
  var cb=128-.168736*r-.331264*gg+.5*b,cr=128+.5*r-.418688*gg-.081312*b;
  var e=Math.max(77-dd*1.4-cb,cb-(127+dd),133-dd-cr,cr-(173+dd),0);
  var p=cl(1-e/10,0,1)*cl((r-b+4)/12,0,1)*ss(45,95,Y);sk[j]=p;
  var red=(r-gg)/(r+8);lp[j]=ss(.27,.40,red)*ss(50,110,Y)*(r>b?1:0);sk[j]=p*(1-lp[j])}
 var t=new Float32Array(n),t2=new Float32Array(n),L=Math.max(w,h),rm=Math.max(1,Math.round(L*.003));
 box(sk,t2,w,h,rm,t);box(t2,sk,w,h,rm,t);box(lp,t2,w,h,Math.max(1,rm>>1),t);lp=t2;
 var mk=new Uint8ClampedArray(n*4);t2=new Float32Array(n);
 for(j=0;j<n;j++){mk[j*4]=ss(.15,.85,sk[j])*255;mk[j*4+1]=lp[j]*255;mk[j*4+2]=0;mk[j*4+3]=255}
 // guided filter (guide = luma)
 var s=smooth/100,r2=Math.max(2,Math.round(L*(.004+.016*s))),eps=Math.pow(.02+s*.3,2),passes=1+(s>.4?1:0)+(s>.75?1:0);
 var mI=new Float32Array(n),vI=new Float32Array(n),tmp=new Float32Array(n),sq=new Float32Array(n);
 box(I,mI,w,h,r2,tmp);for(j=0;j<n;j++)sq[j]=I[j]*I[j];box(sq,vI,w,h,r2,tmp);for(j=0;j<n;j++)vI[j]=Math.max(0,vI[j]-mI[j]*mI[j]);
 var mp=new Float32Array(n),ip=new Float32Array(n),cip=new Float32Array(n),A=new Float32Array(n),B=new Float32Array(n),mA=new Float32Array(n),mB=new Float32Array(n);
 var o=new Uint8ClampedArray(n*4);
 for(var k=0;k<3;k++){var P=ch[k];
  for(var ps=0;ps<passes;ps++){
   box(P,mp,w,h,r2,tmp);for(j=0;j<n;j++)ip[j]=I[j]*P[j];box(ip,cip,w,h,r2,tmp);
   for(j=0;j<n;j++){var aa=(cip[j]-mI[j]*mp[j])/(vI[j]+eps);A[j]=aa;B[j]=mp[j]-aa*mI[j]}
   box(A,mA,w,h,r2,tmp);box(B,mB,w,h,r2,tmp);
   for(j=0;j<n;j++)P[j]=mA[j]*I[j]+mB[j]}
  for(j=0;j<n;j++)o[j*4+k]=cl(P[j],0,1)*255}
 for(j=0;j<n;j++)o[j*4+3]=255;
 var smC=cvs(w,h);smC.getContext('2d').putImageData(new ImageData(o,w,h),0,0);
 var mkC=cvs(w,h);mkC.getContext('2d').putImageData(new ImageData(mk,w,h),0,0);
 return{sm:smC,mk:mkC}
}
function up(c,w,h){var u=cvs(w,h),g=u.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(c,0,0,w,h);return g.getImageData(0,0,w,h).data}

// ---------- full-res compositing ----------
function process(){
 var src=img||sample();W=src.width;H=src.height;
 var sens=+$('iSens').value,sm=+$('iSmooth').value,key=[sens,sm,W,H,img?1:0].join('|');
 if(cache.key!==key){var an=analyze(src,sens,sm);cache={key:key,sm:an.sm,mk:an.mk}}
 var oc=cvs(W,H),og=oc.getContext('2d');og.drawImage(src,0,0);srcC=oc;
 var od=og.getImageData(0,0,W,H),o=od.data,S=up(cache.sm,W,H),M=up(cache.mk,W,H);
 var bri=+$('iBri').value/100,hi=+$('iHi').value/100,lip=+$('iLip').value/100,blk=+$('iBlack').value/100,tint=+$('iTint').value/100,sS=+$('iSmooth').value/100;
 var mix=Math.min(1,sS*1.2+.1),gam=1/(1+1.4*bri),n=W*H;
 var mv=new Uint8ClampedArray(n*4);
 for(var i=0;i<n*4;i+=4){
  var r=o[i],g=o[i+1],b=o[i+2],m=M[i]/255,lm=M[i+1]/255,Lo=.299*r+.587*g+.114*b;
  mv[i]=m*255+lm*0;mv[i+1]=Math.max(m*255,lm*255);mv[i+2]=m*255*(1-lm);mv[i+3]=255;
  // 1. skin smoothing with detail protection
  var sr=S[i],sg=S[i+1],sb=S[i+2],Ls=.299*sr+.587*sg+.114*sb,keep=ss(30,80,Math.abs(Lo-Ls));
  var w1=m*(1-keep*.9)*mix;r+=(sr-r)*w1;g+=(sg-g)*w1;b+=(sb-b)*w1;
  // 2. skin brightening toward pale pink-white
  var wb=m*(1-keep*.7);
  if(bri>0&&wb>0){var rr=255*Math.pow(r/255,gam),gg=255*Math.pow(g/255,gam),bb=255*Math.pow(b/255,gam),pm=.38*bri;
   rr+=(255-rr)*pm;gg+=(244-gg)*pm;bb+=(248-bb)*pm;
   r+=(rr-r)*wb;g+=(gg-g)*wb;b+=(bb-b)*wb}
  // 3. highlight overexposure
  if(hi>0){var pw=1+1.6*hi*(.35+.65*m),x1=1-Math.pow(1-r/255,pw),x2=1-Math.pow(1-g/255,pw),x3=1-Math.pow(1-b/255,pw),gn=1+.3*hi*m;
   r=Math.min(255,x1*255*gn);g=Math.min(255,x2*255*gn);b=Math.min(255,x3*255*gn)}
  // 4. cool-white / pale-pink cast (no yellow)
  if(tint>0){var br=(r+g+b)/765,tw=br*br*tint;r+=4*tw*(1+m);g-=3*tw;b+=7*tw*(1+m)}
  // 5. lips: saturation + rosy shift
  if(lip>0&&lm>.01){var gr=.299*r+.587*g+.114*b,f=1+1.8*lip*lm,pk=.22*lip*lm;
   r=gr+(r-gr)*f;g=gr+(g-gr)*f;b=gr+(b-gr)*f;
   r+=(238-r)*pk;g+=(72-g)*pk;b+=(110-b)*pk;var dk=1-.1*lip*lm;r*=dk;g*=dk;b*=dk}
  // 6. deep black hair & eye contrast
  if(blk>0){var hw=(1-ss(60,135,Lo))*(1-m)*(1-lm),dk2=1-.92*blk*hw;r*=dk2;g*=dk2;b*=dk2}
  o[i]=cl(r,0,255);o[i+1]=cl(g,0,255);o[i+2]=cl(b,0,255)}
 res=cvs(W,H);res.getContext('2d').putImageData(od,0,0);
 maskView=cvs(W,H);maskView.getContext('2d').putImageData(new ImageData(mv,W,H),0,0);
}

function draw(){
 if(!res)return;
 if(out.width!==W||out.height!==H){out.width=W;out.height=H}
 ctx.clearRect(0,0,W,H);
 ctx.drawImage($('iMask').checked?maskView:res,0,0);
 if($('iCmp').checked){var x=Math.round(W*(+$('iSplit').value/100));
  ctx.save();ctx.beginPath();ctx.rect(0,0,x,H);ctx.clip();ctx.drawImage(srcC,0,0);ctx.restore();
  var lw=Math.max(2,Math.round(W/400));ctx.fillStyle='#fff';ctx.fillRect(x-lw/2,0,lw,H);
  ctx.fillStyle='#7c5cff';ctx.beginPath();ctx.arc(x,H/2,lw*5,0,7);ctx.fill()}
 $('info').textContent=W+' × '+H+(img?'':' · 샘플 이미지예요. 사진을 올려보세요');
}
function render(){process();draw()}

// ---------- UI ----------
var EL=[].slice.call(document.querySelectorAll('.editor input:not([type=file])')),DEFS={};
function outs(){[].forEach.call(document.querySelectorAll('output[data-for]'),function(o){o.textContent=$(o.dataset.for).value})}
function vis(){$('lSplit').hidden=!$('iCmp').checked;outs()}
EL.forEach(function(e){DEFS[e.id]=e.type==='checkbox'?e.checked:e.value;
 var light=(e.id==='iMask'||e.id==='iCmp'||e.id==='iSplit');
 var fn=function(){vis();if(light){draw()}else sched()};e.addEventListener('input',fn);e.addEventListener('change',fn)});
$('iImg').addEventListener('change',function(){var f=this.files&&this.files[0];if(!f){img=null;sched();return}
 var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){img=im;sched()};im.src=r.result};r.readAsDataURL(f)});
function moveSplit(ev){if(!$('iCmp').checked)return;var b=out.getBoundingClientRect();$('iSplit').value=cl((ev.clientX-b.left)/b.width*100,0,100);vis();draw()}
var drag=false;out.addEventListener('pointerdown',function(e){drag=true;out.setPointerCapture(e.pointerId);moveSplit(e)});
out.addEventListener('pointermove',function(e){if(drag)moveSplit(e)});out.addEventListener('pointerup',function(){drag=false});
function blob(cb){if(!res)return;res.toBlob(cb,'image/png')}
$('savePng').onclick=function(){blob(function(b){var a=document.createElement('a');a.download='porcelain-blur.png';a.href=URL.createObjectURL(b);a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},2000)})};
if($('share'))$('share').onclick=function(){blob(function(b){if(!b)return;var f=new File([b],'porcelain-blur.png',{type:'image/png'});
 if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f]}).catch(function(){});else $('savePng').onclick()})};
$('reset').onclick=function(){img=null;$('iImg').value='';EL.forEach(function(e){if(e.type==='checkbox')e.checked=DEFS[e.id];else e.value=DEFS[e.id]});vis();sched()};

// ---- tabs / upload card ----
[].forEach.call(document.querySelectorAll('.tab'),function(t){t.onclick=function(){
 [].forEach.call(document.querySelectorAll('.tab'),function(x){x.classList.toggle('on',x===t)});
 [].forEach.call(document.querySelectorAll('.pane'),function(p){p.hidden=p.dataset.p!==t.dataset.t})}});
var thumbUrl=null;
function setFile(f){if(thumbUrl){URL.revokeObjectURL(thumbUrl);thumbUrl=null}
 if(f){thumbUrl=URL.createObjectURL(f);$('thumb').style.backgroundImage='url('+thumbUrl+')';$('thumb').textContent='';$('fname').textContent=f.name}
 else{$('thumb').style.backgroundImage='';$('thumb').textContent='없음';$('fname').textContent='선택된 파일 없음'}}
$('pick').onclick=function(){$('iImg').click()};
$('iImg').addEventListener('change',function(){setFile(this.files&&this.files[0])});
$('reset').addEventListener('click',function(){setFile(null)});
vis();render();
})();

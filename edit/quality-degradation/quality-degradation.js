(function(){
var $=function(i){return document.getElementById(i)};
var out=$('out'),ctx=out.getContext('2d'),img=null,raf=0,seed=1234,work=null,workFor=null,sampleC=null,hold=false;
var KEYS=['pixel','down','blur','jpeg','yellow','fade','cyber','noise','glitch','rgb','scan','chroma','static','interf','grain','scratch','dust','expo','wash','bri','con','sat','sharp','master'];
var ADJ={bri:1,con:1,sat:1,sharp:1,master:1};
var PRESETS={
 aged:{yellow:70,fade:55,grain:30,wash:40,expo:30,con:-10,sat:-15},
 cyber:{cyber:75,noise:40,glitch:45,rgb:50,con:20,sat:-10,pixel:10},
 vhs:{scan:60,chroma:60,static:40,interf:45,blur:20,sat:15,rgb:20},
 dirty:{grain:65,scratch:60,dust:60,expo:55,wash:60,yellow:25,con:-5},
 lofi:{pixel:45,down:50,jpeg:70,blur:15,sat:-10},
 ruin:{pixel:25,down:35,jpeg:60,yellow:45,cyber:55,noise:50,glitch:60,rgb:55,scan:50,chroma:40,static:40,grain:55,scratch:50,dust:50,expo:40,wash:40,con:15}
};
function id(k){return 'i'+k.charAt(0).toUpperCase()+k.slice(1)}
function read(){var p={};KEYS.forEach(function(k){p[k]=+$(id(k)).value});return p}
function cvs(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c}
function clamp(v){return v<0?0:v>255?255:v}
function sched(){cancelAnimationFrame(raf);raf=requestAnimationFrame(render)}
function rngOf(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

function sample(){var c=cvs(640,420),g=c.getContext('2d'),s=g.createLinearGradient(0,0,0,420);
 s.addColorStop(0,'#2a1a6e');s.addColorStop(.5,'#ff5e8a');s.addColorStop(1,'#ffc15e');g.fillStyle=s;g.fillRect(0,0,640,420);
 g.fillStyle='#fff3c4';g.beginPath();g.arc(320,230,90,0,7);g.fill();
 g.fillStyle='#1b0f3a';g.beginPath();g.moveTo(0,420);g.lineTo(0,330);g.lineTo(120,270);g.lineTo(220,340);g.lineTo(340,260);g.lineTo(470,350);g.lineTo(560,290);g.lineTo(640,340);g.lineTo(640,420);g.fill();return c}

/* 미리보기용 축소본 (원본 이미지는 건드리지 않음) */
function getWork(){var src=img||(sampleC||(sampleC=sample()));
 if(workFor!==src){var sw=src.naturalWidth||src.width,sh=src.naturalHeight||src.height,sc=Math.min(1,960/Math.max(sw,sh));
  work=cvs(Math.max(1,Math.round(sw*sc)),Math.max(1,Math.round(sh*sc)));work.getContext('2d').drawImage(src,0,0,work.width,work.height);workFor=src}
 return work}

function pass(a,b,lines,len,es,ls,r){var win=2*r+1;
 for(var l=0;l<lines;l++){var base=l*ls;
  for(var c=0;c<3;c++){var sum=0,i;for(i=-r;i<=r;i++)sum+=a[base+Math.min(len-1,Math.max(0,i))*es+c];
   for(i=0;i<len;i++){b[base+i*es+c]=sum/win;sum+=a[base+Math.min(len-1,i+r+1)*es+c]-a[base+Math.max(0,i-r)*es+c]}}}}
function boxBlur(d,w,h,r){var t=new Uint8ClampedArray(d.length);for(var n=0;n<2;n++){pass(d,t,h,w,4,w*4,r);pass(t,d,w,h,w*4,4,r)}}
function sharpen(d,w,h,a){var o=new Uint8ClampedArray(d),c=1+4*a;
 for(var y=1;y<h-1;y++)for(var x=1;x<w-1;x++){var i=(y*w+x)*4;
  for(var k=0;k<3;k++)d[i+k]=c*o[i+k]-a*(o[i-4+k]+o[i+4+k]+o[i-w*4+k]+o[i+w*4+k])}}

/* Canvas ImageData 기반 실제 이미지 처리 */
function process(src,p,sd){
 var w=src.width,h=src.height,s=Math.max(.5,w/1000),K=p.master/100;
 function A(n){return(p[n]||0)/100*K}
 function R(n){return rngOf(sd*31+n*977)}
 var o2=cvs(w,h),c2=o2.getContext('2d',{willReadFrequently:true});c2.drawImage(src,0,0);
 var b=Math.max(1+A('down')*7,1+A('pixel')*24*s);
 if(b>1.05){var tw=Math.max(1,Math.round(w/b)),th=Math.max(1,Math.round(h/b)),t=cvs(tw,th),tc=t.getContext('2d');
  tc.imageSmoothingEnabled=true;tc.drawImage(o2,0,0,tw,th);
  c2.clearRect(0,0,w,h);c2.imageSmoothingEnabled=A('pixel')<.12;c2.drawImage(t,0,0,w,h);c2.imageSmoothingEnabled=true}
 var im=c2.getImageData(0,0,w,h),d=im.data,x,y,i,k;
 var br=Math.round(A('blur')*6*s);if(br>=1)boxBlur(d,w,h,br);
 var j=A('jpeg');
 if(j>.01){var r1=R(1),q=1+j*40;
  for(var by=0;by<h;by+=8)for(var bx=0;bx<w;bx+=8){
   var x1=Math.min(w,bx+8),y1=Math.min(h,by+8),m=[0,0,0],n=0;
   for(y=by;y<y1;y++)for(x=bx;x<x1;x++){i=(y*w+x)*4;m[0]+=d[i];m[1]+=d[i+1];m[2]+=d[i+2];n++}
   var off=(r1()-.5)*j*14;
   for(y=by;y<y1;y++)for(x=bx;x<x1;x++){i=(y*w+x)*4;
    for(k=0;k<3;k++){var v=d[i+k]+(m[k]/n-d[i+k])*j*.55+off;d[i+k]=Math.round(v/q)*q}}}}
 if(p.sharp)sharpen(d,w,h,p.sharp>0?p.sharp/100*1.2:p.sharp/100*.2);
 /* 색 보정 */
 var con=1+p.con/100,bri=p.bri*1.5,sat=1+p.sat/100,ya=A('yellow'),fa=A('fade'),cy=A('cyber'),wa=A('wash'),ex=A('expo');
 var re=R(2),ph1=re()*6,ph2=re()*6;
 for(y=0;y<h;y++){var fy=y/h,dy=fy-.5;
  for(x=0;x<w;x++){i=(y*w+x)*4;var r=d[i],g=d[i+1],bl=d[i+2];
   r=(r-128)*con+128+bri;g=(g-128)*con+128+bri;bl=(bl-128)*con+128+bri;
   var l=.299*r+.587*g+.114*bl;r=l+(r-l)*sat;g=l+(g-l)*sat;bl=l+(bl-l)*sat;
   if(fa){var f=fa*.4;r=r*(1-f)+190*f;g=g*(1-f)+180*f;bl=bl*(1-f)+160*f}
   if(ya){r=r*(1+.1*ya)+18*ya;g=g*(1+.02*ya)+10*ya;bl=bl*(1-.5*ya)}
   if(cy){r+=8*cy;g+=28*cy;bl-=28*cy}
   if(wa){var wk=1-wa*.16,wl=wa*42;r=r*wk+wl;g=g*wk+wl;bl=bl*wk+wl}
   if(ex){var dx=x/w-.5,gr=Math.sin(x/w*4+ph1)*Math.cos(fy*3+ph2),mm=1+ex*(.3*gr-.6*(dx*dx+dy*dy));r*=mm;g*=mm;bl*=mm}
   d[i]=clamp(r);d[i+1]=clamp(g);d[i+2]=clamp(bl)}}
 /* RGB 분리 */
 var rg=Math.round(A('rgb')*14*s),o;
 if(rg>0){o=new Uint8ClampedArray(d);
  for(y=0;y<h;y++)for(x=0;x<w;x++){i=(y*w+x)*4;d[i]=o[(y*w+Math.min(w-1,x+rg))*4];d[i+2]=o[(y*w+Math.max(0,x-rg))*4+2]}}
 /* 글리치 */
 var ga=A('glitch');
 if(ga>.01){o=new Uint8ClampedArray(d);var r3=R(3),gn=Math.round(ga*14)+1;
  for(k=0;k<gn;k++){var y0=(r3()*h)|0,hh=(2+r3()*30*s)|0,sh=((r3()*2-1)*ga*w*.15)|0,tt=k%3;
   for(y=y0;y<Math.min(h,y0+hh);y++)for(x=0;x<w;x++){i=(y*w+x)*4;var j2=(y*w+((x-sh+w*2)%w))*4;
    d[i]=o[j2];d[i+1]=o[j2+1];d[i+2]=o[j2+2];d[i+tt]=d[i+tt]*.4+100*ga}}}
 /* VHS */
 var ch=A('chroma'),ia=A('interf'),sc=A('scan');
 if(ch>.01||ia>.01){o=new Uint8ClampedArray(d);var r4=R(4),ph=r4()*6,bands=[],nb=Math.round(ia*4);
  for(k=0;k<nb;k++)bands.push([(r4()*h)|0,(6+r4()*34*s)|0,(r4()-.5)*ia*40*s]);
  for(y=0;y<h;y++){var shc=Math.round(Math.sin(y*.04+ph)*ch*8*s),band=0,add=0;
   for(k=0;k<bands.length;k++)if(y>=bands[k][0]&&y<bands[k][0]+bands[k][1]){band=Math.round(bands[k][2]);add=ia*35}
   for(x=0;x<w;x++){i=(y*w+x)*4;var xb=(x-band+w*2)%w,ib=(y*w+xb)*4;
    d[i]=clamp(o[(y*w+Math.min(w-1,Math.max(0,xb+shc)))*4]+add);
    d[i+1]=clamp(o[ib+1]+add);
    d[i+2]=clamp(o[(y*w+Math.min(w-1,Math.max(0,xb-shc)))*4+2]+add)}}}
 if(sc>.01){var per=Math.max(2,Math.round(3*s)),mu=1-sc*.5;
  for(y=0;y<h;y++)if(Math.floor(y/(per/2))%2===0)for(x=0;x<w;x++){i=(y*w+x)*4;d[i]*=mu;d[i+1]*=mu;d[i+2]*=mu}}
 /* 그레인 / 노이즈 / 스태틱 */
 var gnv=A('grain')*90,nz=A('noise'),st=A('static'),rn=R(5);
 if(gnv||nz||st){var rowI=new Float32Array(h);for(y=0;y<h;y++)rowI[y]=rn()<.08?rn():0;
  for(y=0;y<h;y++)for(x=0;x<w;x++){i=(y*w+x)*4;var v2=gnv?(rn()-.5)*gnv:0;
   if(st)v2+=(rn()-.5)*st*60+rowI[y]*st*90;
   d[i]+=v2;d[i+1]+=v2;d[i+2]+=v2;
   if(nz&&rn()<nz*.04){d[i+((rn()*3)|0)]=rn()<.5?0:255}}
  if(st){var sn=Math.round(st*30);for(k=0;k<sn;k++){y=(rn()*h)|0;var xs=(rn()*w)|0,len=(20+rn()*100*s)|0;
   for(x=xs;x<Math.min(w,xs+len);x++){i=(y*w+x)*4;d[i]=d[i+1]=d[i+2]=230}}}}
 c2.putImageData(im,0,0);
 /* 스크래치 / 먼지 */
 var sa=A('scratch'),da=A('dust'),rs=R(6);
 if(sa>.01){var sn2=Math.round(sa*25);for(k=0;k<sn2;k++){var sx=rs()*w,sy=rs()*h*.5,sl=h*(.2+rs()*.6);
  c2.strokeStyle='rgba('+(rs()<.7?'255,250,230':'20,20,20')+','+(.15+rs()*.35)+')';c2.lineWidth=s*(.5+rs());c2.beginPath();c2.moveTo(sx,sy);
  for(var yy=sy;yy<sy+sl;yy+=20*s){sx+=(rs()-.5)*2*s;c2.lineTo(sx,yy)}c2.stroke()}}
 if(da>.01){var dn=Math.round(da*400*(w*h/1e6));for(k=0;k<dn;k++){
  c2.fillStyle=rs()<.6?'rgba(240,235,215,'+(.3+rs()*.5)+')':'rgba(15,12,8,'+(.3+rs()*.5)+')';
  c2.beginPath();c2.arc(rs()*w,rs()*h,(.6+rs()*1.8)*s,0,6.283);c2.fill()}}
 return o2}

function render(){
 var w=getWork(),o=($('iOrig').checked||hold)?w:process(w,read(),seed);
 if(out.width!==o.width||out.height!==o.height){out.width=o.width;out.height=o.height}
 ctx.drawImage(o,0,0);
 $('info').textContent=(img?(img.naturalWidth+' × '+img.naturalHeight+' px'):'샘플 이미지 · 사진을 올리면 화질이 망가져요')+(($('iOrig').checked||hold)?' · 원본':' · 편집본');
}

/* 컨트롤 */
var EL=[].slice.call(document.querySelectorAll('.editor input:not([type=file]),.editor select')),DEFS={};
function clearOn(){[].forEach.call(document.querySelectorAll('.qd-chip.on'),function(c){c.classList.remove('on')})}
EL.forEach(function(e){DEFS[e.id]=e.type==='checkbox'?e.checked:e.value;
 e.addEventListener('input',function(){if(e.type==='range')clearOn();sched()});e.addEventListener('change',sched)});

[].forEach.call(document.querySelectorAll('.qd-chip[data-p]'),function(b){b.addEventListener('click',function(){
 var pr=PRESETS[b.getAttribute('data-p')],stack=$('iStack').checked;
 if(!stack)KEYS.forEach(function(k){$(id(k)).value=DEFS[id(k)]});
 for(var k in pr){var el=$(id(k));el.value=(stack&&!ADJ[k])?Math.max(+el.value,pr[k]):pr[k]}
 clearOn();b.classList.add('on');sched()})});
$('reroll').onclick=function(){seed=(Math.random()*1e9)|0;sched()};

/* 업로드 (파일 선택 + 드래그 앤 드롭) */
function loadFile(f){if(!f||f.type.indexOf('image/')!==0)return;var r=new FileReader();
 r.onload=function(){var im=new Image();im.onload=function(){img=im;sched()};im.src=r.result};r.readAsDataURL(f)}
$('iImg').addEventListener('change',function(){var f=this.files&&this.files[0];if(!f){img=null;sched();return}loadFile(f)});
var wrap=$('cvWrap');
['dragenter','dragover'].forEach(function(t){wrap.addEventListener(t,function(e){e.preventDefault();wrap.classList.add('drag')})});
['dragleave','drop'].forEach(function(t){wrap.addEventListener(t,function(e){e.preventDefault();wrap.classList.remove('drag')})});
wrap.addEventListener('drop',function(e){var f=e.dataTransfer&&e.dataTransfer.files[0];if(!f||f.type.indexOf('image/')!==0)return;
 try{var dt=new DataTransfer();dt.items.add(f);$('iImg').files=dt.files;$('iImg').dispatchEvent(new Event('change',{bubbles:true}))}catch(err){loadFile(f)}});
window.addEventListener('dragover',function(e){e.preventDefault()});window.addEventListener('drop',function(e){e.preventDefault()});

/* 캔버스를 누르고 있으면 원본 비교 */
out.addEventListener('pointerdown',function(){hold=true;sched()});
window.addEventListener('pointerup',function(){if(hold){hold=false;sched()}});

/* 저장 / 공유 (원본 해상도, 최대 4096px) */
function finalCanvas(){var src=img||(sampleC||(sampleC=sample())),sw=src.naturalWidth||src.width,sh=src.naturalHeight||src.height,sc=Math.min(1,4096/Math.max(sw,sh));
 var c=cvs(Math.round(sw*sc),Math.round(sh*sc));c.getContext('2d').drawImage(src,0,0,c.width,c.height);
 var o=process(c,read(),seed);
 if($('iFmt').value==='jpg'){var f=cvs(o.width,o.height),g=f.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,f.width,f.height);g.drawImage(o,0,0);o=f}
 return o}
function mime(){return $('iFmt').value==='jpg'?'image/jpeg':'image/png'}
function ext(){return $('iFmt').value==='jpg'?'jpg':'png'}
$('savePng').onclick=function(){finalCanvas().toBlob(function(b){if(!b)return;var a=document.createElement('a');a.download='quality-degradation.'+ext();a.href=URL.createObjectURL(b);a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},2000)},mime(),.92)};
$('share').onclick=function(){finalCanvas().toBlob(function(b){if(!b)return;var f=new File([b],'quality-degradation.'+ext(),{type:mime()});
 if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f]}).catch(function(){});else $('savePng').onclick()},mime(),.92)};
$('reset').onclick=function(){EL.forEach(function(e){if(e.type==='checkbox')e.checked=DEFS[e.id];else e.value=DEFS[e.id]});clearOn();seed=1234;sched()};
render();
})();

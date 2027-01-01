/* 사진 보정. 색·밝기·피부결만 바꾸고 얼굴 모양은 건드리지 않는다(자리를 옮기는 계산이 없음).
   SP.fx(그림판, 값, 얼굴들) : 제자리에서 고친다. 얼굴은 그 그림판 px 의 {x,y,w,h,k:[눈·코·입 자리]} */
(function(){
const SP=window.SP;
/* sm 피부결, tgt 얼굴 밝기 목표, ct 대비, sat 채도, tmp 색온도, tint [r,g,b,세기], wh 피부 톤, glow 빛 번짐, fade 어두운 곳 띄우기, flash 플래시, sharp 선명, vig 가장자리, noise 노이즈, grain 필름 */
SP.FL={
ppo:['핑크 뽀샤시','뽀얗고 매끈하게, 은은한 분홍빛',{tmp:-.04,sm:.78,tgt:.67,ct:.06,sat:.16,wh:.4,glow:.3,fade:.01,tint:[255,226,240,.08]}],
milky:['밀키 화이트','우유처럼 뽀얗고 맑게',{tmp:-.06,sm:.74,tgt:.74,ct:-.08,sat:-.08,wh:.52,glow:.34,fade:.05,tint:[255,250,240,.14]}],
pink:['캔디 핑크','하얀 피부에 진한 분홍빛',{sm:.66,tgt:.68,ct:.05,sat:.2,wh:.4,glow:.34,fade:.02,tint:[255,176,212,.24]}],
sky:['블루 스카이','맑고 시원한 하늘빛',{sm:.62,tgt:.69,ct:.06,sat:.12,tmp:-.28,wh:.42,glow:.28,tint:[196,232,255,.16]}],
purp:['퍼플 드림','몽롱한 보랏빛',{sm:.66,tgt:.67,ct:.02,sat:.1,tmp:-.12,wh:.4,glow:.55,fade:.03,tint:[226,196,255,.24]}],
glit:['글리터 플래시','플래시 위로 반짝이가 톡톡',{sm:.6,tgt:.72,ct:.14,sat:.16,wh:.45,glow:.4,flash:.5,glt:1}],
retro:['레트로 디카','2000년대 디카 색감',{sm:.24,tgt:.62,ct:.2,sat:.12,tmp:.1,fade:.04,noise:.16,sharp:.5,vig:.3,glow:.14,tint:[214,255,226,.08]}],
puri:['일본 프리쿠라','아주 하얗고 또렷하게',{tmp:-.1,sm:.95,tgt:.79,ct:.16,sat:.2,wh:.78,glow:.34,sharp:.35,tint:[255,222,238,.08]}],
nat:['내추럴','티 안 나게 정돈',{sm:.3,tgt:.62,ct:.04,sat:.06,wh:.16,glow:.1}],
flash:['정면 플래시','플래시가 터진 느낌',{sm:.42,tgt:.72,ct:.22,sat:.1,wh:.45,glow:.16,flash:.75,vig:.3,tmp:-.05,sharp:.2}],
soft:['소프트','경계를 풀어 은은하게',{sm:.6,tgt:.68,ct:-.12,sat:0,wh:.3,glow:.55,fade:.04,blur:.12}],
glow:['글로우','은은하게 번지는 빛',{sm:.55,tgt:.69,ct:0,sat:.1,wh:.32,glow:.95,fade:.02,tint:[255,240,226,.08]}],
cool:['쿨톤','노란기를 빼고 맑게',{sm:.52,tgt:.68,ct:.06,sat:0,tmp:-.3,wh:.45,glow:.24,fade:.02}]};
SP.FLK=Object.keys(SP.FL);
const cl=(v,a,b)=>v<a?a:v>b?b:v;
/* 네모 흐림(가로·세로 한 번씩). 크기와 상관없이 같은 빠르기 */
const box=(s,w,h,r,t)=>{r=Math.max(1,Math.min(r|0,(Math.min(w,h)-1)>>1));const n=2*r+1;t=t||new Float32Array(w*h);
  for(let y=0;y<h;y++){const o=y*w;let v=s[o]*r;for(let i=0;i<=r;i++)v+=s[o+i];for(let x=0;x<w;x++){t[o+x]=v/n;v+=s[o+(x+r+1<w?x+r+1:w-1)]-s[o+(x-r>0?x-r:0)]}}
  const d=new Float32Array(w*h),q=new Float32Array(w);for(let x=0;x<w;x++)q[x]=t[x]*r;for(let i=0;i<=r;i++){const o=i*w;for(let x=0;x<w;x++)q[x]+=t[o+x]}
  for(let y=0;y<h;y++){const o=y*w,a=(y+r+1<h?y+r+1:h-1)*w,b=(y-r>0?y-r:0)*w;for(let x=0;x<w;x++){d[o+x]=q[x]/n;q[x]+=t[a+x]-t[b+x]}}return d};
SP.box=box;
/* 노이즈·필름 무늬는 한 번만 만든다(같은 사진은 늘 같은 무늬) */
let NZ;const nz=()=>{if(NZ)return NZ;let s=7;NZ=new Float32Array(65536);for(let i=0;i<65536;i++){s=(s*1103515245+12345)&0x7fffffff;const a=s/0x7fffffff;s=(s*1103515245+12345)&0x7fffffff;NZ[i]=(a+s/0x7fffffff-1)}return NZ};
const on=v=>Math.abs(v||0)>.004;
SP.fx=(cv,P,F,quick)=>{const w=cv.width,h=cv.height,N=w*h;if(!N)return cv;const c=cv.getContext('2d',{willReadFrequently:true}),im=c.getImageData(0,0,w,h),D=im.data;F=F||[];
  const fs=F.length?F.reduce((a,f)=>Math.max(a,f.w),0):w*.34,Y=new Float32Array(N);
  for(let i=0,j=0;i<N;i++,j+=4)Y[i]=(D[j]*.299+D[j+1]*.587+D[j+2]*.114)/255;
  /* 1. 피부: 색으로 피부를 찾고(어두운 피부도 들어오게 밝기는 넓게), 눈·입 가까이는 덜 다듬는다 */
  let M;if(on(P.sm)||on(P.wh)){M=new Float32Array(N);for(let i=0,j=0;i<N;i++,j+=4){const r=D[j],g=D[j+1],b=D[j+2],cb=128-.169*r-.331*g+.5*b,cr=128+.5*r-.419*g-.081*b,y=Y[i];let k=1-Math.max(Math.abs(cr-152)-15,0)/9;const q=1-Math.max(Math.abs(cb-106)-18,0)/9;k=cl(k,0,1)*cl(q,0,1);M[i]=y<.1?k*y*10:k}
    M=box(M,w,h,fs*.03+1)}
  if(on(P.sm)){const r=Math.max(2,fs*.052),E=.0036+.006*P.sm,m=box(Y,w,h,r),y2=new Float32Array(N);for(let i=0;i<N;i++)y2[i]=Y[i]*Y[i];const v=box(y2,w,h,r),a=y2,b=new Float32Array(N);for(let i=0;i<N;i++){const s=Math.max(0,v[i]-m[i]*m[i]);a[i]=s/(s+E);b[i]=m[i]*(1-a[i])}
    const A=box(a,w,h,r),B=box(b,w,h,r),K=[];F.forEach(f=>(f.k||[]).forEach((q,i)=>{if(i<2||i===3)K.push([q[0],q[1],f.w*(i===3?.2:.15)])}));
    let R=null,G=null,Bl=null;if(!quick){R=new Float32Array(N);Bl=new Float32Array(N);for(let i=0,j=0;i<N;i++,j+=4){R[i]=D[j]/255-Y[i];Bl[i]=D[j+2]/255-Y[i]}R=box(R,w,h,r*.7);Bl=box(Bl,w,h,r*.7)}
    for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i++){let k=P.sm*(.16+.84*M[i]);for(let n=0;n<K.length;n++){const u=x-K[n][0],z=y-K[n][1],q=(u*u+z*z*1.6)/(K[n][2]*K[n][2]);if(q<4)k*=1-.72*Math.exp(-q*1.2)}
      const s=A[i]*Y[i]+B[i],d=(s-Y[i])*k*255,j=i*4;let r0=D[j]+d,g0=D[j+1]+d,b0=D[j+2]+d;
      if(R){const y0=(r0*.299+g0*.587+b0*.114),t=k*M[i]*.6,r1=y0+R[i]*255,b1=y0+Bl[i]*255,g1=(y0-.299*r1-.114*b1)/.587;r0+=(r1-r0)*t;g0+=(g1-g0)*t;b0+=(b1-b0)*t}
      D[j]=r0;D[j+1]=g0;D[j+2]=b0}}
  /* 2. 밝기: 얼굴(없으면 가운데)이 목표 밝기가 되도록 휘게 올린다. 원래 밝은 사진은 조금만 */
  let gm=1;if(P.tgt){let s=0,n=0;const add=(x0,y0,x1,y1)=>{const t=Math.max(1,(x1-x0)/40|0);for(let y=cl(y0|0,0,h);y<cl(y1,0,h);y+=t)for(let x=cl(x0|0,0,w);x<cl(x1,0,w);x+=t){s+=Y[y*w+x];n++}};if(F.length)F.forEach(f=>add(f.x+f.w*.15,f.y+f.h*.15,f.x+f.w*.85,f.y+f.h*.85));else add(w*.2,h*.15,w*.8,h*.85);const m=cl(n?s/n:.5,.06,.94);gm=cl(Math.log(P.tgt)/Math.log(m),.42,1.12)}
  if(P.br)gm*=Math.pow(2,-P.br*1.1);
  const ct=P.ct||0,fd=P.fade||0,tm=P.tmp||0,ti=P.tint||[255,255,255,0],L=[0,1,2].map(ch=>{const t=new Uint8ClampedArray(256),mul=ch===0?1+tm*.16:ch===2?1-tm*.2:1+tm*.015;for(let i=0;i<256;i++){let v=Math.pow(i/255,gm)*mul;v=ct>0?v+(v*v*(3-2*v)-v)*ct*1.5:v-ct*3.4*v*(1-v)*(1-v);v=fd+v*(1-fd);v=v*(1-ti[3])+ti[3]*(1-(1-v)*(1-ti[ch]/255*.55))*(.8+.2*ti[ch]/255);if(v>.9)v=.9+(v-.9)*.88;t[i]=v*255+.5}return t}),sa=1+(P.sat||0),wh=P.wh||0,sh=P.sharp||0;
  let BY=null;if(on(sh)){BY=box(Y,w,h,Math.max(1,w/420))}
  for(let i=0,j=0;i<N;i++,j+=4){let r=L[0][D[j]],g=L[1][D[j+1]],b=L[2][D[j+2]];
    if(wh){const k=wh*M[i],y=r*.299+g*.587+b*.114,s=1-.26*k,l=k*.3*(1-Math.abs(y/255-.6))*(255-y)*.55;r=y+(r-y)*s+l+5*k;g=y+(g-y)*s+l*.97-1*k;b=y+(b-y)*(s-.22*k)+l*1.05+4*k}
    if(sa!==1){const y=r*.299+g*.587+b*.114;r=y+(r-y)*sa;g=y+(g-y)*sa;b=y+(b-y)*sa}
    if(BY){const d=cl((Y[i]-BY[i])*sh*255*1.5,-34,34);r+=d;g+=d;b+=d}
    D[j]=r;D[j+1]=g;D[j+2]=b}
  /* 3. 빛 번짐: 밝은 곳만 넓게 흐려 스크린으로 얹음 */
  if(on(P.glow)||on(P.blur)){const q=Math.max(1,Math.round(w/180)),sw=Math.ceil(w/q),sh2=Math.ceil(h/q);c.putImageData(im,0,0);const t=document.createElement('canvas');t.width=sw;t.height=sh2;const g=t.getContext('2d',{willReadFrequently:true});g.imageSmoothingQuality='high';g.drawImage(cv,0,0,sw,sh2);const id=g.getImageData(0,0,sw,sh2),e=id.data,C=[0,1,2].map(ch=>{const f=new Float32Array(sw*sh2);for(let i=0;i<f.length;i++)f[i]=e[i*4+ch];return f});
    const put=(r,lift)=>{const Z=C.map(f=>box(box(f,sw,sh2,r),sw,sh2,r));for(let i=0;i<sw*sh2;i++)for(let ch=0;ch<3;ch++){const v=Z[ch][i];e[i*4+ch]=lift?v*cl((v-70)/150,0,1):v}g.putImageData(id,0,0)};
    c.save();c.imageSmoothingQuality='high';if(on(P.blur)){put(Math.max(1,sw*.012*(.5+P.blur*2)),0);c.globalAlpha=cl(P.blur*1.6,0,1);c.drawImage(t,0,0,w,h)}
    if(on(P.glow)){put(Math.max(2,sw*.032),1);c.globalCompositeOperation='screen';c.globalAlpha=cl(P.glow*.5,0,.8);c.drawImage(t,0,0,w,h)}c.restore()}else c.putImageData(im,0,0);
  if(on(P.flash)){const f=F.length?F.reduce((a,b)=>b.w>a.w?b:a):{x:w*.3,y:h*.2,w:w*.4,h:h*.4},x=f.x+f.w/2,y=f.y+f.h/2,R=Math.max(w,h)*.78,g=c.createRadialGradient(x,y,0,x,y,R),k=P.flash;c.save();g.addColorStop(0,`rgba(255,253,250,${.4*k})`);g.addColorStop(.4,`rgba(255,253,250,${.2*k})`);g.addColorStop(1,'rgba(255,255,255,0)');c.globalCompositeOperation='screen';c.fillStyle=g;c.fillRect(0,0,w,h);const d=c.createRadialGradient(x,y,R*.4,x,y,R*1.05);d.addColorStop(0,'rgba(20,20,45,0)');d.addColorStop(1,`rgba(20,20,45,${.38*k})`);c.globalCompositeOperation='source-over';c.fillStyle=d;c.fillRect(0,0,w,h);c.restore()}
  if(on(P.vig)){const g=c.createRadialGradient(w/2,h/2,Math.min(w,h)*.36,w/2,h/2,Math.hypot(w,h)*.56);g.addColorStop(0,'rgba(40,10,35,0)');g.addColorStop(1,`rgba(40,10,35,${cl(P.vig*.8,0,1)})`);c.fillStyle=g;c.fillRect(0,0,w,h)}
  if(on(P.noise)||on(P.grain)){const z=nz(),i2=c.getImageData(0,0,w,h),e=i2.data,st=420/w,n1=(P.noise||0)*70,g1=(P.grain||0)*62;for(let y=0,j=0;y<h;y++){const a=((y*st)|0)&255,b=((y*st*.62)|0)&255;for(let x=0;x<w;x++,j+=4){const u=((x*st)|0)&255,i=a<<8|u,v=z[((b*131)&255)<<8|(((x*st*.62)|0)&255)]*g1;e[j]+=z[i]*n1+v;e[j+1]+=z[i+37&65535]*n1*.8+v;e[j+2]+=z[i+91&65535]*n1*1.15+v}}c.putImageData(i2,0,0)}
  /* 글리터: 얼굴을 피해 밝은 반짝이를 흩는다 */
  if(on(P.glt)){let r=11;const R=()=>(r=(r*16807)%2147483647)/2147483647,m=Math.min(w,h);for(let i=0;i<150;i++){const x=R()*w,y=R()*h,q=R();if(F.some(f=>x>f.x-f.w*.1&&x<f.x+f.w*1.1&&y>f.y-f.h*.2&&y<f.y+f.h*1.1))continue;if(i<16&&SP.ST['3tw'])SP.put(c,'3tw',x,y,m*(.05+q*.1),0);else{c.fillStyle=['#fff','#ffd6ee','#fff3c0','#d6ecff'][i%4];c.globalAlpha=.5+q*.5;c.beginPath();c.arc(x,y,m*(.0015+q*.004),0,7);c.fill()}}c.globalAlpha=1}
  return cv}})();

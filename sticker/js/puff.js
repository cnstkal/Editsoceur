/* 볼록하게 부풀리기·반짝이 가루. 그림판의 투명도에서 높이를 구해 빛을 비춘다(그림 만들기 tools/ 와 글씨가 같이 쓴다) */
(function(){
const SP=window.SP=window.SP||{};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
/* 가장자리까지의 거리(제곱 거리 변환) */
const INF=1e12;
const edt=(f,w,h)=>{const n=Math.max(w,h),v=new Int32Array(n),z=new Float64Array(n+1),t=new Float64Array(n),run=(o,st,m)=>{let k=0;for(let i=0;i<m;i++)t[i]=f[o+i*st];v[0]=0;z[0]=-INF;z[1]=INF;for(let q=1;q<m;q++){let s;do{const r=v[k];s=((t[q]+q*q)-(t[r]+r*r))/(2*q-2*r)}while(s<=z[k]&&--k>-1);k++;v[k]=q;z[k]=s;z[k+1]=INF}k=0;for(let q=0;q<m;q++){while(z[k+1]<q)k++;const d=q-v[k];f[o+q*st]=d*d+t[v[k]]}};for(let x=0;x<w;x++)run(x,w,h);for(let y=0;y<h;y++)run(y*w,1,w);return f};
const blur=(s,w,h,r)=>{r=Math.max(1,Math.min(r|0,(Math.min(w,h)-1)>>1));const n=2*r+1,t=new Float32Array(w*h),d=new Float32Array(w*h);for(let y=0;y<h;y++){const o=y*w;let v=s[o]*(r+1);for(let i=1;i<=r;i++)v+=s[o+i];for(let x=0;x<w;x++){t[o+x]=v/n;v+=s[o+Math.min(w-1,x+r+1)]-s[o+Math.max(0,x-r)]}}for(let x=0;x<w;x++){let v=t[x]*(r+1);for(let i=1;i<=r;i++)v+=t[x+i*w];for(let y=0;y<h;y++){d[x+y*w]=v/n;v+=t[x+Math.min(h-1,y+r+1)*w]-t[x+Math.max(0,y-r)*w]}}return d};
/* R 둥근 폭 px, k 볼록함, am 바탕 밝기, sp 흰 빛, pw 빛 날카로움, gl 아래쪽 속빛, rim 가장자리 어둠 */
SP.puff=(cv,o)=>{o=Object.assign({R:20,k:1,am:.62,df:.5,sp:.9,pw:26,gl:.28,rim:.25},o);const w=cv.width,h=cv.height,c=cv.getContext('2d',{willReadFrequently:true}),im=c.getImageData(0,0,w,h),D=im.data,N=w*h,f=new Float64Array(N);
  for(let i=0;i<N;i++)f[i]=D[i*4+3]>110?INF:0;edt(f,w,h);let H=new Float32Array(N);const R=Math.max(1.5,o.R);for(let i=0;i<N;i++){const t=Math.min(1,Math.sqrt(f[i])/R),u=1-t;H[i]=Math.sqrt(Math.max(0,1-u*u))}H=blur(H,w,h,R*.16);H=blur(H,w,h,R*.12);
  const S=R*1.05*o.k,lx=-.42,ly=-.62,lz=.66,hx=-.3,hy=-.44,hz=.847;
  for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i++){const j=i*4;if(D[j+3]<3)continue;const a=H[x>0?i-1:i],b=H[x<w-1?i+1:i],e=H[y>0?i-w:i],g=H[y<h-1?i+w:i];let nx=(a-b)*.5*S,ny=(e-g)*.5*S,nz=1;const q=1/Math.sqrt(nx*nx+ny*ny+1);nx*=q;ny*=q;nz=q;const d=Math.max(0,nx*lx+ny*ly+nz*lz),s=Math.pow(Math.max(0,nx*hx+ny*hy+nz*hz),o.pw)*o.sp,s2=Math.pow(Math.max(0,nx*.45+ny*.72+nz*.52),6)*o.gl,edge=1-o.rim*Math.pow(1-nz,1.5)*1.4,m=(o.am+d*o.df*1.25)*edge,fl=nx*nx+ny*ny<.0004?0:1;
    for(let z=0;z<3;z++){const b=D[j+z];let v=m<1?b*m*.42+255*Math.pow(b/255,1+(1-m)*2.1)*.58:b*m;v=v*(1+s2*.55)+(255-v)*s2*.22;v=Math.min(255,v);v+=(255-v)*Math.min(1,s*fl);D[j+z]=v}}
  c.putImageData(im,0,0);return cv};
/* 반짝이 가루. g 알갱이 px, a 세기, hue 이면 무지개빛 */
SP.glit=(cv,g,a,hue,sd)=>{const w=cv.width,h=cv.height,c=cv.getContext('2d',{willReadFrequently:true}),im=c.getImageData(0,0,w,h),D=im.data;let s=(sd||7)*7919;const R=()=>(s=(s*16807)%2147483647)/2147483647;const T=new Float32Array(4096),U=new Float32Array(4096);for(let i=0;i<4096;i++){const r=R();T[i]=r>.93?1.9:r>.8?.75:(r-.45)*.95;U[i]=R()*6.283}g=Math.max(1,g);
  for(let y=0,j=0;y<h;y++){const gy=y/g;for(let x=0;x<w;x++,j+=4){if(D[j+3]<3)continue;const r0=gy|0,gx=x/g+(r0&1)*.5,n=((gx|0)*73+(r0*151))&4095,fx=gx-(gx|0)-.5,fy=gy-r0-.5,q=1-Math.min(1,(fx*fx+fy*fy)*1.9),v=T[n]*a*(v0(T[n])?q:1),u=U[n];for(let z=0;z<3;z++){let p=D[j+z];const t=hue?v*(1+.55*Math.cos(u+z*2.1)):v;p=t>0?p+(255-p)*Math.min(1,t):p*(1+t);D[j+z]=p}}}c.putImageData(im,0,0);return cv};
const v0=t=>t>.5;SP.mk=SP.mk||mk;
})();

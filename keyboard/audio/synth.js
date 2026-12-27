/* 효과음 만드는 도구(AU). 녹음 파일 없이 식으로만 소리를 만든다. 시간은 초, 48kHz 스테레오 */
(function(g){
const SR=48000,list=[],TAU=Math.PI*2;
/* 소리 하나를 담는 그릇 */
function Buf(sec){const n=Math.ceil(sec*SR);return{n,sec,L:new Float32Array(n),R:new Float32Array(n)}}
let seed=1;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/1073741823.5-1};
const env=(u,a,d,len,r)=>(a>0&&u<a?u/a:1)*Math.exp(-Math.max(0,u-a)/d)*(u>len-r?Math.max(0,(len-u)/r):1);
/* 음 하나. f 높이(숫자나 시간 함수), h 배음 세기, a 시작 시간, d 줄어드는 빠르기, p 좌우 -1~1, b 떨림 */
function tone(B,t0,f,len,v,o){o=o||{};const h=o.h||[1],a=o.a==null?.003:o.a,d=o.d||9,r=Math.min(len/2,o.r||.012),p=o.p||0,gl=Math.cos((p+1)*Math.PI/4)*1.414,gr=Math.sin((p+1)*Math.PI/4)*1.414,s=Math.floor(t0*SR),n=Math.floor(len*SR);let ph=h.map(()=>0);
  for(let i=0;i<n&&s+i<B.n;i++){const u=i/SR,F=typeof f==='function'?f(u):f;let y=0;for(let k=0;k<h.length;k++){const m=o.m?o.m[k]:k+1,q=F*m;if(!h[k]||q>20000)continue;ph[k]+=q/SR;let w=ph[k]*TAU;if(o.fm)w+=o.fm[1]*Math.exp(-u/(o.fm[2]||.1))*Math.sin(TAU*F*o.fm[0]*u);y+=h[k]*Math.sin(w)*(o.hd?Math.exp(-u*k*o.hd):1)}
    if(o.tr)y*=1-o.tr[1]*(.5+.5*Math.sin(TAU*o.tr[0]*u));y*=v*env(u,a,d,len,r);if(s+i>=0){B.L[s+i]+=y*gl;B.R[s+i]+=y*gr}}return B}
/* 바람 소리·두드리는 소리. f 걸러낼 높이(숫자나 시간 함수), q 좁기, k 'l'낮은 쪽 'h'높은 쪽 'b'가운데, e 직접 정한 크기 모양 */
function noise(B,t0,f,len,v,o){o=o||{};const a=o.a==null?.001:o.a,d=o.d||9,r=Math.min(len/2,o.r||.008),s=Math.floor(t0*SR),n=Math.floor(len*SR);
  for(let c=0;c<2;c++){let lo=0,ba=0;const D=c?B.R:B.L,q=1/(o.q||1);seed=(o.s||7)+c*(o.w===0?0:991);
    for(let i=0;i<n&&s+i<B.n;i++){const u=i/SR,F=Math.min(11000,typeof f==='function'?f(u):f),w=2*Math.sin(Math.PI*F/SR/2);let hi=0;const z=rnd();for(let j=0;j<2;j++){lo+=w*ba;hi=z-lo-q*ba;ba+=w*hi}
      const p=o.p?(typeof o.p==='function'?o.p(u/len):o.p):0,y=(o.k==='l'?lo:o.k==='h'?hi:ba*q)*v*(o.e?o.e(u/len):env(u,a,d,len,r))*(c?1+p:1-p);if(s+i>=0)D[s+i]+=y}}return B}
/* 울림. k 세기, sz 방 크기 */
function room(B,k,sz){sz=sz||1;[B.L,B.R].forEach((D,c)=>{const src=Float32Array.from(D);[[1557,.8],[1617,.79],[1491,.81],[1422,.78]].forEach(([n0,fb])=>{const n=Math.floor((n0+c*23)*sz),z=new Float32Array(n);let lp=0;for(let i=0,j=0;i<D.length;i++){const y=z[j];lp=y*.75+lp*.25;z[j]=src[i]+lp*fb;D[i]+=y*k*.25;j=j+1===n?0:j+1}})});return B}
/* 사람 목소리 한 조각: 높이 f, 모음 자리 fm(처음), f2(끝) */
function vowel(B,t0,f,len,v,fm,f2,o){o=o||{};const bw=[90,110,170,250,300],s=Math.floor(t0*SR),n=Math.floor(len*SR),K=Math.floor(7500/f(0)),ph=new Float64Array(K+1);let A=[];
  for(let i=0;i<n&&s+i<B.n;i++){const u=i/SR,F=f(u)*(1+.004*Math.sin(TAU*5.5*u));if(i%64===0){const z=Math.min(1,u/(o.g||.05));A=[];for(let k=1;k<=K;k++){const x=F*k;let m=0;for(let j=0;j<fm.length;j++){const c=fm[j]+(f2[j]-fm[j])*z,b=bw[j]*(1+c/4000);m+=[1,.8,.42,.24,.12][j]/Math.sqrt(1+Math.pow((x-c)/(b*.9),2))}A[k]=m/Math.pow(k,.55)}}
    let y=0;for(let k=1;k<=K;k++){ph[k]+=F*k/SR;y+=A[k]*Math.sin(TAU*ph[k]+k*k*.35)}y*=v*Math.min(1,u/(o.a||.012))*Math.min(1,(len-u)/(o.r||.03));B.L[s+i]+=y;B.R[s+i]+=y}return B}
/* 가장 큰 곳을 lv(기본 0.8)에 맞추고 끝을 부드럽게 */
function fin(B,lv){let m=0,dl=0,dr=0;for(let i=0;i<B.n;i++){/* 아주 낮은 울렁임 빼기 */dl+=(B.L[i]-dl)*.0012;dr+=(B.R[i]-dr)*.0012;B.L[i]-=dl;B.R[i]-=dr;m=Math.max(m,Math.abs(B.L[i]),Math.abs(B.R[i]))}const k=(lv||.8)/(m||1),e=Math.min(B.n,Math.floor(.02*SR));for(let i=0;i<B.n;i++){const z=k*Math.min(1,(B.n-1-i)/e)*Math.min(1,i/24);B.L[i]*=z;B.R[i]*=z}return B}
/* WAV(48kHz 16비트 스테레오) */
function wav(B){const d=new DataView(new ArrayBuffer(44+B.n*4)),w=(p,s)=>{for(let i=0;i<s.length;i++)d.setUint8(p+i,s.charCodeAt(i))};w(0,'RIFF');d.setUint32(4,36+B.n*4,true);w(8,'WAVEfmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,2,true);d.setUint32(24,SR,true);d.setUint32(28,SR*4,true);d.setUint16(32,4,true);d.setUint16(34,16,true);w(36,'data');d.setUint32(40,B.n*4,true);
  for(let i=0;i<B.n;i++){d.setInt16(44+i*4,Math.max(-1,Math.min(1,B.L[i]))*32767,true);d.setInt16(46+i*4,Math.max(-1,Math.min(1,B.R[i]))*32767,true)}return d.buffer}
/* 앞뒤 빈 곳 자르기. 들리는 소리가 시작하는 곳부터 끝나는 곳까지만 남김 */
function cut(B){const w=240,n=Math.floor(B.n/w),e=[];let p=0;for(let i=0;i<n;i++){let m=0;for(let j=i*w;j<(i+1)*w;j++)m+=B.L[j]*B.L[j]+B.R[j]*B.R[j];e.push(Math.sqrt(m/w/2));p=Math.max(p,e[i])}let a=0,b=n-1;while(a<b&&e[a]<p*.01)a++;while(b>a&&e[b]<p*.008)b--;
  const s=Math.max(0,a*w-240),t=Math.min(B.n,(b+1)*w+1440),L=B.L.slice(s,t),R=B.R.slice(s,t),N=t-s,f=Math.min(N>>2,2400);for(let i=0;i<f;i++){const z=.5-.5*Math.cos(Math.PI*i/f);L[N-1-i]*=z;R[N-1-i]*=z}return{L,R,n:N}}
/* 등록: 묶음, 파일 이름, 이름, 길이, 만들기, 크기 */
/* 받은 녹음 파일은 합성하지 않고 files/이름.mp3 그대로 듣고 저장 */
const file=(c,id,name,sec,p)=>list.push({c,id,name,sec,p,src:'files/'+id+'.mp3?v=2'});
const add=(c,id,name,sec,fn,lv)=>list.push({c,id,name,sec,make:()=>{const B=Buf(sec);fn(B);return fin(B,lv)}});
/* 음 이름 → 높이. N('A5') */
const N=s=>{const m=/^([A-G])(#?)(\d)$/.exec(s);return 440*Math.pow(2,({C:-9,D:-7,E:-5,F:-4,G:-2,A:0,B:2}[m[1]]+(m[2]?1:0)+(m[3]-4)*12)/12)};
/* 자주 쓰는 악기 */
const bell=(B,t,f,v,d,p)=>{tone(B,t,f,(d||.4)*5,v,{h:[1,.35,.16,.06],m:[1,2,3.01,5.4],d:d||.4,hd:3,a:.002,p,r:.05});return B},
marimba=(B,t,f,v,d,p)=>{tone(B,t,f,(d||.22)*5,v,{h:[1,.28,.1],m:[1,3.93,9.2],d:d||.22,hd:14,a:.001,p,r:.04});noise(B,t,2600,.02,v*.35,{d:.004,q:1.2,s:Math.round(f)});return B},
pop=(B,t,f,v,o)=>{o=o||{};tone(B,t,u=>f*(1+(o.up||1.2)*(1-Math.exp(-u/(o.g||.03)))),o.len||.12,v,{d:o.d||.028,a:.0015});return B},
knock=(B,t,f,v,s)=>{tone(B,t,u=>f*(1+.7*Math.exp(-u/.008)),.12,v,{h:[1,.4,.15],m:[1,1.7,2.6],d:.024,a:.0008});noise(B,t,f*4,.03,v*.5,{d:.006,q:.8,s:s||3,w:0});return B};
g.AU={file,cut,SR,list,tone,noise,room,vowel,add,wav,N,bell,marimba,pop,knock,TAU};
})(typeof window==='undefined'?globalThis:window);

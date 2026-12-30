/* 웹캠: 가상(구워 둔 움직임 c/)과 진짜 카메라. HC.view(캔버스, ()=>옵션) 이 1초에 12장쯤 그린다 */
(function(){
const HC=window.HC={},A=HDA,I={};
HC.V=[['star','별빛소녀 (여)'],['pretty','이쁜이 (여)'],['choco','쪼꼬우유 (여)'],['wolf','늑대의유혹 (남)']];HC.PO=[['','기본'],['v','브이'],['wink','윙크'],['laugh','활짝'],['duck','이쁜척'],['up','얼짱각도'],['look','딴데보기']];
const im=HC.im=n=>I[n]||(I[n]=Object.assign(new Image(),{src:(HC.dir||'')+'c/'+n+'.jpg'})),ok=i=>i.complete&&i.width;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};HC.mk=mk;const W=320,H=240,N=W*H,B=mk(W,H),b=B.getContext('2d',{willReadFrequently:true}),Y=new Float32Array(N),U=new Float32Array(N),V=new Float32Array(N),S=new Float32Array(N);
/* 가로로만 번지는 싸구려 색 */
const bl=(P,n)=>{for(let y=0;y<H;y++){const o=y*W;let s=0;for(let j=-n;j<=n;j++)s+=P[o+Math.max(0,j)];for(let x=0;x<W;x++){S[x]=s/(2*n+1);s+=P[o+Math.min(W-1,x+n+1)]-P[o+Math.max(0,x-n)]}for(let x=0;x<W;x++)P[o+x]=S[x]}};
let sd=1;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647-.5;
/* o: br ct 밝기·대비 -100~100, n 노이즈, real 진짜 카메라면 옛 화질로 */
HC.old=(g,o)=>{const D=g.getImageData(0,0,W,H),d=D.data,br=(o.br||0)*1.1,ct=1+(o.ct||0)/110,n=o.n==null?1:o.n;sd=(o.sd||Math.random()*1e6|0)+1;
if(o.real){for(let i=0;i<N;i++){const r=d[i*4],a=d[i*4+1],e=d[i*4+2];Y[i]=.3*r+.59*a+.11*e;U[i]=(e-Y[i])*.5;V[i]=(r-Y[i])*.72}bl(U,3);bl(V,3)}
for(let i=0;i<N;i++){const q=(rn()+rn())*15*n+(i/W&1?.7:-.7)*n;let r,a,e;if(o.real){let l=Y[i]*1.06+8;l=l>200?200+(l-200)*1.3:l;const h=l>226?Math.max(0,1-(l-226)/32):1;const u=U[i]*h+3,v=V[i]*h+1.5;r=l+v*1.4;a=l-.72*v-.35*u;e=l+u*1.77}else{r=d[i*4];a=d[i*4+1];e=d[i*4+2]}
d[i*4]=(r-118)*ct+118+br+q+rn()*9*n;d[i*4+1]=(a-118)*ct+118+br+q;d[i*4+2]=(e-118)*ct+118+br+q+rn()*12*n}g.putImageData(D,0,0)};
/* 원래 화면 한 장 */
HC.raw=(g,t,s)=>{if(s.m){const v=s.m,vw=v.videoWidth||v.naturalWidth||v.width,vh=v.videoHeight||v.naturalHeight||v.height;if(vw){const r=Math.max(W/vw,H/vh);g.drawImage(v,(W-vw*r)/2,(H-vh*r)/2,vw*r,vh*r);return 1}}if(s.k==='r'&&HC.vd&&HC.vd.videoWidth){const v=HC.vd,r=Math.max(W/v.videoWidth,H/v.videoHeight),w=v.videoWidth*r,h=v.videoHeight*r;g.drawImage(v,(W-w)/2,(H-h)/2,w,h);return 1}
const q=s.pose?im(s.p+'-'+s.pose):im(s.p);if(!ok(q)){const m=im(s.p);if(ok(m)){g.drawImage(m,0,0,W,H,0,0,W,H);return 1}g.fillStyle='#10131c';g.fillRect(0,0,W,H);return 0}const f=s.pose?Math.floor(t*6)%8:Math.floor(t*8)%32;g.drawImage(q,f%8*W,(f>>3)*H,W,H,0,0,W,H);return 1};
/* 다 합친 한 장을 cv(어떤 크기든)에. o: s 소스, mir 좌우, br ct fx 효과, fr 프레임, dt 날짜 글, lg 로고 */
HC.draw=(cv,t,o)=>{const g=cv.getContext('2d'),w=cv.width,h=cv.height;b.save();b.setTransform(1,0,0,1,0,0);if(o.mir){b.translate(W,0);b.scale(-1,1)}HC.raw(b,t,o.s);b.restore();if(o.old!==0)HC.old(b,{br:o.br,ct:o.ct,n:o.n==null?1:o.n,real:o.s.k==='r'||!!o.s.m,sd:o.sd});A.fx(b,W,H,o.fx);g.imageSmoothingEnabled=true;g.drawImage(B,0,0,w,h);HC.over(g,w,h,o)};
HC.over=(g,w,h,o)=>{g.save();g.scale(w/W,h/H);if(o.fr&&A.FR[o.fr])A.FR[o.fr][1](g);if(o.lg!==0)HDL.draw(g,o.fr?24:6,o.fr?22:5,74);if(o.dt)A.date(g,o.dt,o.fr==='heart'||o.fr==='pink'?236:o.fr==='flower'?296:o.fr?292:308,o.fr==='pola'?168:o.fr==='flower'?184:o.fr==='film'?190:o.fr?200:216,13);g.restore()};
/* 살아 있는 화면들. 캔버스가 사라지면 저절로 멈춘다 */
const L=[];let on=0,last=0;const tick=t=>{if(!L.length){on=0;return}requestAnimationFrame(tick);if(t-last<80)return;last=t;for(let i=L.length-1;i>=0;i--){const v=L[i];if(!v.c.isConnected){L.splice(i,1);continue}const o=v.o();if(o)HC.draw(v.c,t/1000+(v.d||0),o)}};
HC.view=(c,o,d)=>{L.push({c,o,d});if(!on){on=1;requestAnimationFrame(tick)}};
/* 진짜 카메라. 꺼내 쓰는 곳이 없어지면 끈다 */
HC.open=async()=>{if(HC.vd)return 1;try{const s=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:640},height:{ideal:480},facingMode:'user'}}),v=document.createElement('video');v.muted=v.playsInline=true;v.srcObject=s;await v.play();HC.vd=v;return 1}catch(e){return 0}};
HC.shut=()=>{if(HC.vd){HC.vd.srcObject.getTracks().forEach(t=>t.stop());HC.vd=null}};
/* 그림 불러오기 */
HC.load=src=>new Promise((y,n)=>{const i=new Image();i.onload=()=>y(i);i.onerror=n;i.src=src});
})();

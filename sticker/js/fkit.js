/* 프레임 도구: 사진 창 모양, 테두리, 바탕 무늬, 꽃·하트 뿌리기. 모두 짧은 변을 100으로 보고 그린다 */
(function(){
const SP=window.SP,Q=SP.Q,T=Math.PI*2,put=SP.p3;const F=SP.F={};
/* ── 사진 창 모양: 점을 이은 고리 (왼쪽 위 기준) ── */
const pm=new Map();
F.pts=(s,w,h,rd)=>{const id=[s,w.toFixed(2),h.toFixed(2),(rd||0).toFixed(2)].join();let P=pm.get(id);if(P)return P;P=[];const N=160;
  if(s==='o')for(let i=0;i<N;i++)P.push([w/2+w/2*Math.sin(i*T/N),h/2-h/2*Math.cos(i*T/N)]);
  else if(s==='h'){for(let i=0;i<N;i++){const t=i*T/N;P.push([w/2+w/2*Math.pow(Math.sin(t),3),h*(.42-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*.0338)])}}
  else if(s==='s')for(let i=0;i<N;i++){const a=i*T/N,k=Math.abs(((a*5/T)%1)-.5)*2,r=.34+.16*Math.pow(k,1.2);P.push([w/2+w*r*Math.sin(a),h*.5-h*r*Math.cos(a)])}
  else if(s==='c'){const n=Math.max(8,Math.round((w+h)/Math.min(w,h)*6));for(let i=0;i<N*2;i++){const a=i*T/N/2,r=.465+.035*Math.abs(Math.sin(a*n/2));P.push([w/2+w*r*Math.sin(a),h/2-h*r*Math.cos(a)])}}
  else if(s==='a'){const r=w/2,y=Math.min(r,h*.55);for(let i=0;i<=80;i++){const a=-Math.PI/2+i*Math.PI/80;P.push([r+r*Math.sin(a),y-y*Math.cos(a)])}const k=Math.min(w,h)*.06;P.push([w,h-k],[w-k*.3,h-k*.3],[w-k,h],[k,h],[k*.3,h-k*.3],[0,h-k])}
  else{const r=Math.min(rd||0,w/2,h/2);[[w-r,r,0],[w-r,h-r,1],[r,h-r,2],[r,r,3]].forEach(([x,y,k])=>{if(r<.01)P.push([x,y]);else for(let i=0;i<=8;i++){const a=(k+i/8)*Math.PI/2;P.push([x+r*Math.sin(a),y-r*Math.cos(a)])}})}
  if(pm.size>300)pm.clear();pm.set(id,P);return P};
F.path=(c,P)=>{c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath()};
/* 고리를 따라 같은 간격으로 */
F.walk=(P,st,f)=>{const n=P.length,D=[0];for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n];D.push(D[i]+Math.hypot(b[0]-a[0],b[1]-a[1]))}const len=D[n],m=Math.max(4,Math.round(len/st)),s=len/m;let k=0;for(let i=0;i<m;i++){const d=(i+.5)*s;while(D[k+1]<d)k++;const a=P[k],b=P[(k+1)%n],t=(d-D[k])/(D[k+1]-D[k]||1);f(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,Math.atan2(b[1]-a[1],b[0]-a[0]),i,s)}};
/* ── 반짝이 종이 ── */
const gt=new Map();F.gp=(c,col,sz,hue)=>{const id=col+(hue?1:0);let t=gt.get(id);if(!t){t=SP.mk(300,300);const g=t.getContext('2d',{willReadFrequently:true});g.fillStyle=col;g.fillRect(0,0,300,300);SP.glit(t,2.2,.95,hue,5);gt.set(id,t)}const p=c.createPattern(t,'repeat');p.setTransform(new DOMMatrix().scale((sz||34)/300));return p};
const ln=(c,P,col,w,a)=>{F.path(c,P);c.lineWidth=w;c.strokeStyle=col;if(a!=null){c.save();c.globalAlpha=a;c.stroke();c.restore()}else c.stroke()};
const zz=c=>{const m=c.getTransform();return Math.hypot(m.a,m.b)||1};
const sh=(c,b,y,f,col)=>{c.save();const z=zz(c);c.shadowColor=col||'rgba(80,10,60,.5)';c.shadowBlur=b*z;c.shadowOffsetY=y*z;f();c.restore()};
/* ── 테두리: u 는 사진 아래, v 는 사진 위 ── */
F.BD={
none:['없음'],
white:['흰 테두리',{u:(c,P,k)=>sh(c,2.500*k,.8*k,()=>ln(c,P,'#fff',4.200*k))}],
lace:['레이스',{u:(c,P,k)=>{F.walk(P,6.400*k,(x,y,a,i,s)=>{c.save();c.translate(x,y);c.rotate(a+Math.PI);put(c,'lace',0,s*.36,s*1.06,0);c.restore()});ln(c,P,'#fff',3*k)},v:(c,P,k)=>{ln(c,P,'#fff',2*k);ln(c,P,'#ff7ab8',.8*k)}}],
pearl:['진주',{u:(c,P,k)=>ln(c,P,'#fff',3*k),v:(c,P,k)=>F.walk(P,2.700*k,(x,y)=>put(c,'pearl',x,y,3*k,0))}],
pearl2:['큰 진주',{u:(c,P,k)=>ln(c,P,'#ffe3f1',3*k),v:(c,P,k)=>F.walk(P,3.300*k,(x,y,a,i)=>put(c,i%4?'pearl':'rhp',x,y,(i%4?3:4.400)*k,0))}],
rh:['큐빅',{u:(c,P,k)=>ln(c,P,'#fff',3*k),v:(c,P,k)=>F.walk(P,2.600*k,(x,y)=>put(c,'rhc',x,y,2.900*k,0))}],
glit:['핑크 글리터',{u:(c,P,k)=>sh(c,2*k,.6*k,()=>ln(c,P,'#fff',6*k)),v:(c,P,k)=>{ln(c,P,F.gp(c,'#ff4fa4'),3.400*k)}}],
glits:['은 글리터',{u:(c,P,k)=>sh(c,2*k,.6*k,()=>ln(c,P,'#fff',6*k)),v:(c,P,k)=>ln(c,P,F.gp(c,'#cfd4e4',34,1),3.400*k)}],
gold:['금테',{u:(c,P,k)=>sh(c,2.500*k,.9*k,()=>ln(c,P,'#8a5206',4.400*k)),v:(c,P,k)=>{[['#9a5f0a',3.800],['#f5b92e',3],['#fff2b0',1.700],['#e8a31c',.9]].forEach(q=>ln(c,P,q[0],q[1]*k))}}],
chrome:['은테',{u:(c,P,k)=>sh(c,2.500*k,.9*k,()=>ln(c,P,'#4a4f66',4.400*k)),v:(c,P,k)=>{[['#5a6078',3.800],['#b9c0d2',3],['#ffffff',1.700],['#9aa2ba',.8]].forEach(q=>ln(c,P,q[0],q[1]*k))}}],
heart:['하트 줄',{u:(c,P,k)=>ln(c,P,'#fff',3*k),v:(c,P,k)=>F.walk(P,4.600*k,(x,y,a,i)=>put(c,i%2?'hpink':'hwhite',x,y,4.600*k,i%2?.15:-.15))}],
star:['별 줄',{u:(c,P,k)=>ln(c,P,'#fff',3*k),v:(c,P,k)=>F.walk(P,5*k,(x,y,a,i)=>put(c,['sgold','spink','ssky'][i%3],x,y,5.400*k,i))}],
flower:['꽃 줄',{u:(c,P,k)=>ln(c,P,'#fff',3*k),v:(c,P,k)=>F.walk(P,4.400*k,(x,y,a,i)=>put(c,['fpink','fwhite','fvio'][i%3],x,y,5.600*k,i))}],
chain:['체인',{u:(c,P,k)=>ln(c,P,'#1a1018',3.400*k),v:(c,P,k)=>{ln(c,P,'#ff3f9a',1*k);F.walk(P,9.600*k,(x,y,a,i,s)=>put(c,'chain',x,y,s*1.02,a))}}],
neon:['네온',{v:(c,P,k)=>{const z=zz(c);c.save();c.shadowColor='#ff2fa0';c.shadowBlur=5*k*z;ln(c,P,'#ff4fb2',2.200*k);ln(c,P,'#ff4fb2',2.200*k);c.restore();ln(c,P,'#fff0fa',.9*k)}}],
stitch:['바느질',{u:(c,P,k)=>sh(c,2*k,.6*k,()=>ln(c,P,'#ffb3d3',6*k)),v:(c,P,k)=>{ln(c,P,'#ffd6e8',3.600*k);c.save();c.setLineDash([2*k,1.300*k]);ln(c,P,'#e0307f',.7*k);c.restore()}}],
cane:['사탕 지팡이',{u:(c,P,k)=>sh(c,2*k,.6*k,()=>ln(c,P,'#fff',4.400*k)),v:(c,P,k)=>{ln(c,P,'#fff',3.400*k);c.save();c.setLineDash([2.400*k,2.400*k]);ln(c,P,'#ee2f5f',3.400*k);c.restore();ln(c,P,'rgba(255,255,255,.55)',.9*k)}}],
rain:['무지개',{u:(c,P,k)=>sh(c,2*k,.6*k,()=>ln(c,P,'#fff',7.400*k)),v:(c,P,k)=>['#ff6f9f','#ffb14f','#ffee6a','#86e08a','#6cc4ff','#b78fff'].forEach((q,i)=>ln(c,P,q,(6-i)*k))}]};
/* ── 바탕 무늬 ── */
const blob=(c,x,y,r,col,a)=>{if(col.length===4)col='#'+[1,2,3].map(i=>col[i]+col[i]).join('');const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col+'00');c.save();c.globalAlpha=a==null?1:a;c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,T);c.fill();c.restore()};
const B=F.B={fill:Q.fill,blob,
glow:(c,o,a,b,x,y)=>{const g=c.createRadialGradient(o.w*(x==null?.5:x),o.h*(y==null?.42:y),0,o.w*.5,o.h*.5,Math.hypot(o.w,o.h)*.58);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,o.w,o.h)},
aur:(c,o,K)=>{Q.fill(c,o,K[0]);for(let i=0;i<14;i++)blob(c,o.R()*o.w,o.R()*o.h,(.3+o.R()*.45)*Math.min(o.w,o.h),K[1+i%(K.length-1)],.75)},
bok:(c,o,n,s)=>{for(let i=0;i<(n||18);i++)put(c,'bokeh',o.R()*o.w,o.R()*o.h,(s||12)*(.3+o.R()*1.300),0,{a:.25+o.R()*.5})},
sp:(c,o,n,s,k)=>{const A=o.L?o.L.map(q=>[q.x+q.w/2,q.y+q.h*.42,q.w*.33,q.h*.34]):[[o.w/2,o.h*.42,o.w*.33,o.h*.34]];for(let i=0;i<(n||14);i++){let x,y,t=0;do{x=o.R()*o.w;y=o.R()*o.h}while(t++<12&&A.some(a=>((x-a[0])/a[2])**2+((y-a[1])/a[3])**2<1));put(c,k||'tw',x,y,(s||8)*(.35+o.R()),0)}},
dust:(c,o,n,K,s)=>{K=K||['#ffffff'];for(let i=0;i<n;i++){c.fillStyle=K[i%K.length];c.globalAlpha=.5+o.R()*.5;c.beginPath();c.arc(o.R()*o.w,o.R()*o.h,(.15+o.R()*.5)*(s||1),0,T);c.fill()}c.globalAlpha=1},
ray:(c,o,a,n,x,y)=>{const X=o.w*(x==null?.5:x),Y=o.h*(y==null?.45:y),r=Math.hypot(o.w,o.h);c.fillStyle=a;n=n||16;for(let i=0;i<n;i++){const t=i*T/n;c.beginPath();c.moveTo(X,Y);c.arc(X,Y,r,t,t+T/n/2);c.fill()}},
/* 가운데서 퍼지는 겹 하트 */
hray:(c,o,a,b,l,y)=>{Q.fill(c,o,a);const m=Math.max(o.w,o.h)*1.900,n=11;for(let i=0;i<n;i++){const s=m*(1-i/n);Q.sh(c,SP.HT,o.w/2,o.h*(y||.44)+s*.03,s,0,i%2?a:b)}c.save();for(let i=1;i<n-1;i+=2){const s=m*(1-i/n);c.save();c.globalAlpha=.8;Q.sh(c,SP.HT,o.w/2,o.h*(y||.44)+s*.03,s,0,'',l||'#ffffff',.7*100/s);c.restore()}c.restore()},
sprk:(c,o,s,K,z,a)=>{Q.grid(o,s,(x,y,i,j)=>put(c,K[(i+j)%K.length],x,y,s*(z||.6)*(.85+(i%3)*.12),((i*37)%10-5)*.07,{a:a==null?1:a}))},
ging:(c,o,s,a,b)=>{Q.fill(c,o,a);Q.ging(c,o,s,b)},
tart:(c,o,s,a,b,d,e)=>{Q.fill(c,o,a);c.fillStyle=b;for(let x=0;x<o.w;x+=s*2)c.fillRect(x,0,s,o.h);for(let y=0;y<o.h;y+=s*2)c.fillRect(0,y,o.w,s);c.fillStyle=d;for(let x=s*.38;x<o.w;x+=s*2)c.fillRect(x,0,s*.22,o.h);for(let y=s*.38;y<o.h;y+=s*2)c.fillRect(0,y,o.w,s*.22);c.fillStyle=e;for(let x=s*1.450;x<o.w;x+=s*2)c.fillRect(x,0,s*.1,o.h);for(let y=s*1.450;y<o.h;y+=s*2)c.fillRect(0,y,o.w,s*.1);/* 천 결 */c.strokeStyle='rgba(255,255,255,.07)';c.lineWidth=.16;c.beginPath();for(let i=-o.h;i<o.w;i+=.7){c.moveTo(i,0);c.lineTo(i+o.h,o.h)}c.stroke()},
quilt:(c,o,s,a,b,k)=>{for(let y=-s,j=0;y<o.h+s;y+=s/2,j++)for(let x=(j%2?s/2:0)-s;x<o.w+s;x+=s){const g=c.createRadialGradient(x-s*.1,y-s*.12,0,x,y,s*.56);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.beginPath();c.moveTo(x,y-s/2-.05);c.lineTo(x+s/2+.05,y);c.lineTo(x,y+s/2+.05);c.lineTo(x-s/2-.05,y);c.fill()}if(k)for(let y=0,j=0;y<o.h+s;y+=s/2,j++)for(let x=j%2?0:s/2;x<o.w+s;x+=s)put(c,k,x,y,s*.2,0)},
satin:(c,o,a,b,d)=>{const g=c.createLinearGradient(0,0,o.w,o.h*.5);for(let i=0;i<=16;i++)g.addColorStop(i/16,[a,b,d,b][i%4]);c.fillStyle=g;c.fillRect(0,0,o.w,o.h);for(let i=0;i<9;i++){const x=o.R()*o.w*1.3-o.w*.2,w=4+o.R()*14,l=c.createLinearGradient(x,0,x+w,w*.4);l.addColorStop(0,'rgba(255,255,255,0)');l.addColorStop(.5,'rgba(255,255,255,.4)');l.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=l;c.beginPath();c.moveTo(x,0);c.bezierCurveTo(x+14,o.h*.3,x-12,o.h*.6,x+10,o.h);c.lineTo(x+10+w,o.h);c.bezierCurveTo(x-12+w,o.h*.6,x+14+w,o.h*.3,x+w,0);c.fill()}},
swirl:(c,o,col,n)=>{c.save();c.strokeStyle=col;c.lineCap='round';for(let i=0;i<(n||10);i++){const x=o.R()*o.w,y=o.R()*o.h,r=6+o.R()*12,d=o.R()<.5?-1:1,a=o.R()*T;c.lineWidth=.5+o.R()*.5;c.beginPath();for(let t=0;t<14;t+=.25){const q=r*Math.exp(-t*.17);c.lineTo(x+d*q*Math.cos(a+t)+d*t*.5,y+q*Math.sin(a+t))}c.stroke();c.beginPath();c.arc(x+d*(r+2.500),y+1,.9,0,T);c.fillStyle=col;c.fill()}c.restore()},
glit:(c,o,col,hue)=>{c.fillStyle=F.gp(c,col,34,hue);c.fillRect(0,0,o.w,o.h)},
words:(c,o,t,s,col,f)=>{c.save();c.fillStyle=col;c.font=SP.font(f||'script',s);c.translate(o.w/2,o.h/2);c.rotate(-.38);const w=c.measureText(t+'  ').width,m=Math.hypot(o.w,o.h);for(let y=-m/2,j=0;y<m/2;y+=s*1.700,j++)for(let x=-m/2-(j%2?w/2:0);x<m/2;x+=w)c.fillText(t,x,y);c.restore()},
paper:(c,o,a,b)=>{Q.fill(c,o,a);c.strokeStyle=b;c.lineWidth=.35;c.beginPath();for(let y=7;y<o.h;y+=5){c.moveTo(0,y);c.lineTo(o.w,y)}c.stroke()},
strip:(c,o,s,K,d)=>{if(d)return Q.diag(c,o,s,K);for(let x=0,i=0;x<o.w;x+=s,i++){c.fillStyle=K[i%K.length];c.fillRect(x,0,s+.1,o.h)}},
sky:(c,o)=>{Q.fill(c,o,['#4fb8f8','#a9e2ff'],['#eefaff']);for(let i=0;i<7;i++)put(c,'cloud',o.R()*o.w,(.08+i*.13)*o.h,18+o.R()*22,0,{a:.95})},
night:(c,o,a,b,d)=>{Q.fill(c,o,a||'#0d0b3e',b||'#5a2a9c');for(let i=0;i<5;i++)blob(c,o.R()*o.w,o.R()*o.h,30+o.R()*25,d||'#b04fe0',.4);B.dust(c,o,Math.round(o.w*o.h/45),['#ffffff','#ffe9a8','#bfe2ff']);B.sp(c,o,Math.round(o.w*o.h/900),9)},
leo:(c,o,s,K)=>Q.leo(c,o,...(K||['#f6c980','#c47a2c','#2e150a']),o.R,s||12),
roses:(c,o,s,K)=>{const A=[];Q.grid(o,s*.62,(x,y,i)=>A.push([x+(o.R()-.5)*s*.3,y+(o.R()-.5)*s*.3,i]));A.sort(()=>o.R()-.5).forEach((p,i)=>put(c,K[i%K.length],p[0],p[1],s*(.75+o.R()*.45),o.R()*T))}};
/* ── 장식 놓기 ── */
const pick=(o,K)=>K[Math.floor(o.R()*K.length)];
/* 한쪽 변을 따라 흩뿌림 (첨부 사진의 하트 줄) */
F.trail=(c,o,sd,K,n,a,b,band)=>{band=band||16;for(let i=0;i<n;i++){const t=(i+o.R()*.9)/n,d=Math.pow(o.R(),1.400)*band,s=a+(b-a)*Math.pow(o.R(),1.500);let x,y;if(sd==='l'){x=d;y=t*o.h}else if(sd==='r'){x=o.w-d;y=t*o.h}else if(sd==='t'){x=t*o.w;y=d}else{x=t*o.w;y=o.h-d}put(c,pick(o,K),x,y,s,(o.R()-.5)*.9)}};
/* 아래(또는 위) 꽃밭: 양 끝이 높다 */
F.bed=(c,o,K,s,lift,top)=>{const A=[];lift=lift==null?s*.9:lift;[[1,0],[.8,.5]].forEach(([z,f],r)=>{const st=s*.62,n=Math.ceil(o.w/st);for(let i=0;i<=n;i++){const x=(i+f*.9)*o.w/n,u=Math.abs(2*x/o.w-1),y=(r?-s*.02:s*.34)+u*u*lift;A.push([x+(o.R()-.5)*s*.2,y+(o.R()-.5)*s*.16,s*z*(.82+o.R()*.36),r])}for(let q=0;q<2;q++){const m=q?o.w:0;if(!r&&lift>s*.6)A.push([m,lift+s*.5,s*.86,r])}});A.sort((p,q)=>q[1]-p[1]);A.forEach(p=>put(c,pick(o,K),p[0],top?p[1]:o.h-p[1],p[2],(o.R()-.5)*1.600+(top?Math.PI:0)*0))};
/* 구석 꽃다발 */
const CO={tl:[0,0,1,1],tr:[1,0,-1,1],bl:[0,1,1,-1],br:[1,1,-1,-1]};
F.cor=(c,o,w,K,s,S2)=>{const q=CO[w],X=q[0]*o.w,Y=q[1]*o.h,P=[[.95,.06,.5],[.06,.95,.5],[.72,.3,.55],[.3,.74,.55],[.5,.08,.72],[.08,.52,.72],[.28,.28,1]];P.forEach((p,i)=>put(c,i===6?K[0]:(S2&&i<4?S2[i%S2.length]:K[i%K.length]),X+q[2]*p[0]*s*1.25,Y+q[3]*p[1]*s*1.25,s*p[2],(o.R()-.5)*1.200))};
/* 둘레 전체 화환 */
F.wreath=(c,o,K,s,in_)=>{const A=[];F.walk(F.pts('r',o.w-2*(in_||0),o.h-2*(in_||0),s*.5),s*.66,(x,y)=>A.push([x+(in_||0),y+(in_||0)]));A.sort(()=>o.R()-.5).forEach(p=>put(c,pick(o,K),p[0]+(o.R()-.5)*s*.3,p[1]+(o.R()-.5)*s*.3,s*(.7+o.R()*.6),(o.R()-.5)*1.800))};
/* 레이스 단 */
F.lace=(c,o,sd,s)=>{const H=sd==='t'||sd==='b',L=H?o.w:o.h,n=Math.max(3,Math.round(L/s)),z=L/n;for(let i=0;i<n;i++){c.save();const p=(i+.5)*z;if(sd==='t')c.translate(p,0);else if(sd==='b'){c.translate(p,o.h);c.rotate(Math.PI)}else if(sd==='l'){c.translate(0,p);c.rotate(-Math.PI/2)}else{c.translate(o.w,p);c.rotate(Math.PI/2)}put(c,'lace',0,z*.46,z*1.05,0);c.restore()}};
F.laces=(c,o,s)=>['l','r','t','b'].forEach(d=>F.lace(c,o,d,s));
/* 줄 장식: 위에서 늘어진 곡선을 따라 */
F.swag=(c,x0,y0,x1,y1,dip,k,s,st)=>{const n=Math.max(2,Math.round(Math.hypot(x1-x0,y1-y0)*1.1/(st||s)));for(let i=0;i<=n;i++){const t=i/n;put(c,Array.isArray(k)?k[i%k.length]:k,x0+(x1-x0)*t,y0+(y1-y0)*t+dip*4*t*(1-t),s,Array.isArray(k)&&i%2?.2:0)}};
F.p=(c,o,k,x,y,s,r,q)=>put(c,k,x*o.w,y*o.h,s,r||0,q);
F.sp=B.sp;
/* 칸 사이가 만나는 자리와 변 */
F.cross=(o,f)=>{const S=new Set();(o.L||[]).forEach(q=>{if(q.sh||q.r)return;const x=q.x+q.w+o.gp/2,y=q.y+q.h+o.gp/2,id=x.toFixed(0)+','+y.toFixed(0);if(x<o.w-o.mg-1&&y<o.h-o.mg-1&&!S.has(id)){S.add(id);f(x,y,S.size-1)}})};
F.gaps=(o,f)=>{let n=0;(o.L||[]).forEach(q=>{if(q.sh||q.r)return;if(q.y+q.h<o.h-o.mg-2)f(q.x+q.w/2,q.y+q.h+o.gp/2,0,n++);if(q.x+q.w<o.w-o.mg-2)f(q.x+q.w+o.gp/2,q.y+q.h/2,1,n++)})};
/* 칸 글씨: x,y 는 0~1. 사용자가 고친 글과 모양(o.ws)이 있으면 그것을 쓴다 */
F.w=(c,o,...a)=>{if(o.rec)o.rec.a=a};
F.word=(c,o,[x,y,s,r,st,ex])=>{const t=o.txt(0);if(!t)return;const W=SP.wsOf(o.ws||st,Object.assign({t,s},o.ws?{}:ex)),m=SP.wordBox(W),k=Math.min(1,o.w*(o.sh==='h'?.84:.95)/(m.w+s*.3));W.s*=k;let hw=(m.w*k+s*.3*k)/2,hh=(m.h*k+s*.1*k)/2,y0=y*o.h;if(o.fa){const[a,b]=o.fa,dn=y0>=(a+b)/2,z=Math.min(1,Math.max(.6,(dn?o.h-b:a)/(hh*2)));W.s*=z;hw*=z;hh*=z;y0=dn?Math.max(y0,b+hh):Math.min(y0,a-hh)}const X=Math.min(Math.max(x*o.w,hw),o.w-hw),Y=Math.min(Math.max(y0,hh),o.h-hh);c.save();c.translate(X,Y);c.rotate(r||0);SP.word(c,W);c.restore();return{x:X,y:Y,r:r||0,o:W}};
})();

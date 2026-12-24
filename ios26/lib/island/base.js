/* 다이내믹 아일랜드 공통 부품. 크기는 Apple 디자인 문서의 표(393×852 화면): 작은 표시 양옆 52.33×36.67, 최소 표시 36.67~45, 확장 371×84~160 */
(function(){
const {O,D,clamp,lerp,E,Lin,S,IO,P,L,T,G,slot,cover,clip,rr,cir,line,grad,shade,txt,tw,ic,touch,press,pic,avatar}=K,{mid,glyph}=FID,C=()=>K.c(),PI=Math.PI;
K.FOLD=['','01_Basic_Shape','02_Phone_FaceTime','03_Music_Audio','04_Timer_Stopwatch','05_Maps','06_Live_Activities','07_System','08_Interaction','09_Reference_Only'];
const X=196.500,Y=14,IW=126,CW=230.700,EW=371,H=36.670,W='#fff',GY='#98989f',GR='#30d158',RD='#ff453a',OR='#ff9f0a',BL='#0a84ff',BX=[393,232],Z=[393,852];
/* 모션 등록. rl: 1 문서에서 확인, 2 실제 기능·세부 모습은 새로 그림, 3 디자인 참고용. parts=[등장 끝,퇴장 시작] */
const F=(f,no,id,name,dur,sp,rl,draw,o)=>{o=o||{};sp=sp.split('|');D(f,no,'dynamic-island-'+id,name,o.box||BX,dur,[sp[0],sp[1],sp[2],'',sp[3]].join('|'),draw,o);const c=K.clips[K.clips.length-1];c.rl=rl;c.src='';c.parts=o.parts;c.poster=o.poster};
/* 아이폰의 이어지는 곡률 모서리: 둥근 끝(알약)에서 부드러운 모서리까지 자동으로 바뀜 */
const AP=[[1.52866,0],[1.08849,0],[.86841,0],[.63149,.07491],[.37282,.16906]],CP=(()=>{const p=.3774,k=4/3*Math.tan(p/4),m=4/3*Math.tan((PI/2-2*p)/4),x=1-Math.sin(p),y=1-Math.cos(p),c=Math.cos(p),n=Math.sin(p);return[[1,0],[1-k,0],[x+k*c,y-k*n],[x,y],[x-m*c,y+m*n]]})();
/* 가운데는 진짜 원호, 양 끝만 부드럽게 이어짐. 공간이 모자라면(알약) 점점 완전한 반원이 됨 */
const path=(x,y,w,h,r)=>{r=Math.max(.1,Math.min(r,h/2,w/2));const f=m=>clamp((m/r-1)/.52866,0,1),qx=.5*Math.min(f(w/2),f(h/2)),qy=qx,at=(i,q)=>[lerp(CP[i][0],AP[i][0],q)*r,lerp(CP[i][1],AP[i][1],q)*r],c=C();c.beginPath();
  /* 모서리마다: (dx,dy) 안쪽 방향, 가로변→세로변 또는 반대로 */
  [[x+w,y,-1,1,0],[x+w,y+h,-1,-1,1],[x,y+h,1,-1,0],[x,y,1,1,1]].forEach((k,j)=>{const H1=i=>{const p=at(i,qx);return[k[0]+k[2]*p[0],k[1]+k[3]*p[1]]},V=i=>{const p=at(i,qy);return[k[0]+k[2]*p[1],k[1]+k[3]*p[0]]},A=k[4]?V:H1,B=k[4]?H1:V,s=A(0);j?c.lineTo(s[0],s[1]):c.moveTo(s[0],s[1]);const z=(p,q,e)=>c.bezierCurveTo(p[0],p[1],q[0],q[1],e[0],e[1]);z(A(1),A(2),A(3));z(A(4),B(4),B(3));z(B(2),B(1),B(0))});c.closePath()};
/* 검은 모양. 어두운 화면에서는 문서 설명대로 가는 테두리(key line)가 보임 */
const blob=(x,y,w,h,r,fn,key)=>{const c=C();path(x,y,w,h,r);c.fillStyle='#000';const e=O.key?0:clamp((h-44)/40,0,1);e>0?shade(22,8,`rgba(0,0,0,${.28*e})`,()=>c.fill()):c.fill();if(O.dark&&key!==false){c.save();c.globalAlpha*=.42;c.strokeStyle=key||'#8a8a90';c.lineWidth=1;c.stroke();c.restore()}if(fn){c.save();path(x,y,w,h,r);c.clip();fn();c.restore()}};
/* 활동 a={cw 작은 폭,h 확장 높이,r,key 테두리색, lead(x,y,s,k,t), trail(x,y,k,t), L:[왼쪽에서,위에서,크기], R:[오른쪽에서,위에서], ex(t,l,p), min(x,y,t)}
   c: 기본→작은 표시, e: 작은→확장. a 투명도 o.a */
const geo=(a,c,e,eh)=>{eh=eh==null?e:eh;return{w:lerp(lerp(IW,a.cw||CW,c),EW,e),h:lerp(H,a.h||84,eh),r:lerp(H/2,a.r||Math.min(42,(a.h||84)/2),clamp(eh,0,1))}};
const body=(a,g,c,e,t,al)=>{const l=X-g.w/2,q=clamp(e,0,1),v=clamp(c*1.8-.8,0,1)*(al==null?1:al),my=Y+g.h/2,N=a.L||[42,42,48],R=a.R||[26,42],s=lerp(.55,1,clamp(c,0,1));
  if(a.lead)G({a:v,s,x:l+18,y:Y+H/2},()=>a.lead(l+lerp(18.300,N[0],e),lerp(Y+H/2,Y+N[1],e),lerp(1,N[2]/24,e),q,t));
  if(a.trail)G({a:v,s,x:l+g.w-18,y:Y+H/2},()=>a.trail(l+g.w-lerp(13,R[0],e),lerp(Y+H/2,Y+R[1],e),q,t));
  if(a.ex&&q>.25)G({a:clamp(q*2.2-1.100,0,1)*(al==null?1:al),s:lerp(.86,1,e),x:X,y:Y+20},()=>a.ex(t,X-EW/2,Y,q))};
const isl=(t,a,c,e,o)=>{o=o||{};e=e||0;const g=geo(a,c,e,o.eh);G({dx:o.dx||0,s:o.s,x:X,y:Y+18},()=>blob(X-g.w/2,Y,g.w,g.h,g.r,()=>{body(a,g,c,e,t,o.al);if(o.over)o.over(g)},a.key))};
/* 활동 A → B 바뀜. q 0~1 */
const swap=(t,A,b,q,c,e,cb,eb)=>{const u=geo(A,c,e),v=geo(b,cb==null?c:cb,eb==null?e:eb),d=Math.sin(PI*clamp(q,0,1)),g={w:lerp(u.w,v.w,q)-10*d*(1-clamp(e,0,1)),h:lerp(u.h,v.h,q),r:lerp(u.r,v.r,clamp(q,0,1))};blob(X-g.w/2,Y,g.w,g.h,g.r,()=>{G({a:1-clamp(q*2.4,0,1),s:1-.2*clamp(q,0,1),x:X,y:Y+g.h/2},()=>body(A,u,c,e,t));G({a:clamp(q*2-.8,0,1),s:lerp(.84,1,q),x:X,y:Y+g.h/2},()=>body(b,v,cb==null?c:cb,eb==null?e:eb,t))},q>.5?b.key:A.key)};
/* 두 활동. k 0 작은 표시 하나 → 1 붙은 최소 표시(왼쪽)+떨어진 원(오른쪽). 떨어질 때 목이 늘어났다 끊어짐 */
const neck=(x1,x2,y,d)=>{const g=(x2-x1)*d;if(g<=0||g>11)return;const m=lerp(13,1.500,g/11),c=C(),a=x1-9*d,b=x2+9*d;c.fillStyle='#000';c.beginPath();c.moveTo(a,y-15);c.quadraticCurveTo((x1+x2)/2,y-m+3,b,y-15);c.lineTo(b,y+15);c.quadraticCurveTo((x1+x2)/2,y+m-3,a,y+15);c.fill()};
const pair=(t,A,b,k,o)=>{o=o||{};const cy=Y+H/2,q=clamp(k,0,1),c0=o.c==null?1:o.c,hw=lerp(IW,A.cw||CW,c0)/2,l=lerp(X-hw,X-96,k),r=lerp(X+hw,X+63,k),bw=lerp(30,40,k),bx=lerp(X+hw-22,X+96,k);
  neck(r,bx-bw/2,cy,1);const bs=lerp(26,H,clamp(k*1.500,0,1));if(k>.02)blob(bx-bw/2,cy-bs/2,bw,bs,bs/2,()=>G({a:clamp(k*2.500-1.200,0,1),s:lerp(.5,1,k),x:bx,y:cy},()=>b.min(bx,cy,t)),k>.6&&b.key);
  blob(l,Y,r-l,H,H/2,()=>{A.lead&&G({a:c0},()=>A.lead(l+18.300,cy,1,0,t));A.trail&&G({a:c0*(1-clamp(q*2.500,0,1)),s:1-.4*q,x:r-18,y:cy},()=>A.trail(r-13,cy,0,t));if(o.over)o.over()},(k<.02||k>.6)&&A.key)};
/* 15초 뒤로·30초 앞으로 */
const jump=(x,y,s,c,d,n)=>{const g=C(),r=s*.42;g.strokeStyle=g.fillStyle=c;g.lineWidth=s*.085;g.lineCap='round';g.beginPath();g.arc(x,y,r,-PI/2,-PI/2-d*.6,d<0);g.stroke();const X0=x+Math.cos(-PI/2-d*.6)*r-d*s*.02,Y0=y+Math.sin(-PI/2-d*.6)*r;g.beginPath();g.moveTo(X0,Y0-s*.17);g.lineTo(X0+d*s*.2,Y0);g.lineTo(X0,Y0+s*.17);g.closePath();g.fill();txt(n,x,y+s*.13,s*.35,700,c,'center')};
/* ── 그림 조각 ── */
/* 소리 막대: 1초마다 같은 모습으로 돌아와서 반복해도 이어짐 */
const eq=(x,y,n,h,c,t,on,bw)=>{bw=bw||2.400;const g=bw*1.750;for(let i=0;i<n;i++){const f=[1,2,1,3,2][i%5],v=.5+.3*Math.sin(2*PI*(t*f+i*.37))+.2*Math.sin(2*PI*(t*2-i*.23)),z=lerp(bw,h*lerp(.22,1,v)*(1-.25*Math.abs(i-(n-1)/2)/(n/2)),on==null?1:clamp(on,0,1));rr(x+(i-(n-1)/2)*g-bw/2,y-z/2,bw,z,bw/2,typeof c==='function'?c(i/(n-1)):c)}};
const arc=(x,y,r,p,c,lw,bg)=>{const g=C();cir(x,y,r,null,bg||'rgba(255,255,255,.2)',lw);if(p<=0)return;g.beginPath();g.arc(x,y,r,-PI/2,-PI/2+2*PI*Math.min(.9999,p));g.strokeStyle=c;g.lineWidth=lw;g.lineCap='round';g.stroke()};
const btn=(n,x,y,r,bg,c,pr,s)=>G({s:1-.1*(pr||0),x,y},()=>{cir(x,y,r,bg);typeof n==='function'?n(x,y,s||r*.95,c):ic(n,x,y,s||r*.95,c,2.300)});
const hang=(x,y,s,c)=>G({r:2.356,x,y},()=>ic('call',x,y,s,c));
const skip=(x,y,s,c,d)=>{const g=C();g.fillStyle=g.strokeStyle=c;g.lineJoin='round';g.lineWidth=s*.08;[-.42,.08].forEach(q=>{g.beginPath();[[q,-.3],[q+.42,0],[q,.3]].forEach((p,i)=>g[i?'lineTo':'moveTo'](x+d*p[0]*s,y+p[1]*s));g.closePath();g.fill();g.stroke()})};
const tmr=(x,y,s,c,p)=>{arc(x,y,s*.42,p==null?1:p,c,s*.11,'rgba(255,159,10,.28)');line([[x,y],[x,y-s*.24]],c,s*.09)};
const stw=(x,y,s,c,t)=>{cir(x,y+s*.05,s*.38,null,c,s*.1);rr(x-s*.09,y-s*.5,s*.18,s*.1,s*.04,c);const a=(t||0)*PI*2-PI/2;line([[x,y+s*.05],[x+Math.cos(a)*s*.22,y+s*.05+Math.sin(a)*s*.22]],c,s*.09)};
const drop=(x,y,s,c,k)=>{const g=C();g.strokeStyle=c;g.lineCap='round';g.lineWidth=s*.085;[.14,.27,.4].forEach((r,i)=>{g.save();g.globalAlpha*=k==null?1:clamp(.35+.65*Math.sin(PI*2*(k-i*.18)),.35,1);g.beginPath();g.arc(x,y-s*.02,r*s+s*.03,PI*.76,PI*2.240);g.stroke();g.restore()});g.fillStyle=c;g.beginPath();g.moveTo(x,y+s*.02);g.lineTo(x+s*.17,y+s*.4);g.lineTo(x-s*.17,y+s*.4);g.closePath();g.fill()};
/* 방향 화살표. d -1 왼쪽 0 직진 1 오른쪽 */
const turn=(x,y,s,d,c)=>{const g=C();g.strokeStyle=c;g.lineWidth=s*.13;g.lineCap=g.lineJoin='round';g.beginPath();if(!d){g.moveTo(x,y+s*.4);g.lineTo(x,y-s*.36);g.moveTo(x-s*.26,y-s*.1);g.lineTo(x,y-s*.38);g.lineTo(x+s*.26,y-s*.1)}else{g.moveTo(x-d*s*.26,y+s*.4);g.lineTo(x-d*s*.26,y+s*.06);g.quadraticCurveTo(x-d*s*.26,y-s*.14,x-d*s*.06,y-s*.14);g.lineTo(x+d*s*.34,y-s*.14);g.moveTo(x+d*s*.1,y-s*.4);g.lineTo(x+d*s*.36,y-s*.14);g.lineTo(x+d*s*.1,y+s*.12)}g.stroke()};
const car=(x,y,s,c)=>{const g=C();g.fillStyle=c;g.beginPath();g.moveTo(x-s*.48,y+s*.16);g.lineTo(x-s*.48,y-s*.02);g.quadraticCurveTo(x-s*.46,y-s*.1,x-s*.32,y-s*.12);g.lineTo(x-s*.16,y-s*.3);g.lineTo(x+s*.14,y-s*.3);g.lineTo(x+s*.3,y-s*.1);g.quadraticCurveTo(x+s*.48,y-s*.08,x+s*.48,y+s*.04);g.lineTo(x+s*.48,y+s*.16);g.closePath();g.fill();[-.26,.26].forEach(q=>{cir(x+q*s,y+s*.17,s*.12,'#000');cir(x+q*s,y+s*.17,s*.085,c)})};
const bag=(x,y,s,c)=>{rr(x-s*.34,y-s*.18,s*.68,s*.58,s*.1,c);const g=C();g.strokeStyle=c;g.lineWidth=s*.09;g.beginPath();g.arc(x,y-s*.18,s*.17,PI,0);g.stroke()};
const plane=(x,y,s,c,r)=>G({r:r||0,x,y},()=>{const g=C();g.fillStyle=c;g.beginPath();[[.5,0],[.38,-.07],[.12,-.07],[-.14,-.44],[-.26,-.44],[-.12,-.07],[-.34,-.07],[-.44,-.2],[-.52,-.2],[-.45,0],[-.52,.2],[-.44,.2],[-.34,.07],[-.12,.07],[-.26,.44],[-.14,.44],[.12,.07],[.38,.07]].forEach((p,i)=>g[i?'lineTo':'moveTo'](x+p[0]*s,y+p[1]*s));g.closePath();g.fill()});
const home=(x,y,s,c)=>{const g=C();g.fillStyle=c;g.beginPath();[[0,-.42],[.44,-.04],[.32,-.04],[.32,.38],[-.32,.38],[-.32,-.04],[-.44,-.04]].forEach((p,i)=>g[i?'lineTo':'moveTo'](x+p[0]*s,y+p[1]*s));g.closePath();g.fill()};
const art=(n,x,y,s,r)=>{const im=slot('art'+n,n?'다음 앨범 사진':'앨범 사진');if(im){clip(x-s/2,y-s/2,s,s,r,()=>cover(im,x-s/2,y-s/2,s,s));return}clip(x-s/2,y-s/2,s,s,r,()=>{rr(x-s/2,y-s/2,s,s,0,grad(x-s/2,y-s/2,x+s/2,y+s/2,[['#ff9a56','#b832d9'],['#4fd1ff','#3246d9'],['#a77bff','#5a2bd0'],['#ffcf5c','#e8662a']][n]));[.42,.29,.16].forEach(q=>cir(x+s*.08,y+s*.04,s*q,`rgba(255,255,255,${.24})`))})};
const ms=(v)=>{v=Math.max(0,Math.floor(v));return Math.floor(v/60)+':'+String(v%60).padStart(2,'0')};
/* 숫자 바꿀 수 있게: 처음 값은 T로 받고 초를 더함 */
const sec=s=>{const p=String(s).split(':').map(Number);return p.some(isNaN)?0:p.reduce((a,b)=>a*60+b,0)};
const hop=(t,a,d)=>S(t,a,d||.46,.72);
/* 등장 .25초 → 유지 3초 → 퇴장 */
const IN=1.200,OUT=4.200,DU=5.300,PT=[IN,OUT],cc=t=>S(t,.25,.5,.74)-S(t,OUT+.05,.46,.92);
const hold=(f,no,id,name,sp,rl,a,o)=>F(f,no,id,name,DU,sp,rl,t=>{const x=typeof a==='function'?a(t):a;isl(t,x,cc(t),0)},Object.assign({parts:PT},o));
const IDLE={cw:IW,h:84};
window.DI={X,Y,IW,CW,EW,H,W,GY,GR,RD,OR,BL,BX,Z,F,path,blob,geo,body,isl,swap,neck,pair,eq,arc,btn,hang,skip,jump,tmr,stw,drop,turn,car,bag,plane,home,art,ms,sec,hop,IN,OUT,DU,PT,cc,hold,IDLE};
})();

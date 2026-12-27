/* Face ID 모션 공통 부품: 얼굴 아이콘·자물쇠·스캔 원·키패드·스위치·설정 목록 */
(function(){
const {O,D,clamp,lerp,E,Lin,S,IO,rnd,P,L,G,clip,rr,cir,line,grad,shade,glass,txt,tw,wrap,ic,touch,press,face,type}=K,C=()=>K.c(),PI=Math.PI;
const {T,slot,cover}=K;
K.FOLD=['','01_Unlock','02_Authentication','03_FaceID_Setup','04_Face_Scan','05_FaceID_Icons','06_Passcode','07_Apple_Pay','08_App_Authentication','09_Attention_Aware'];
const B='#0a84ff',GR='#34c759',RD='#ff3b30';
/* F(폴더,기능번호,파일명,이름,[폭,높이],길이,'요소|순서|시작|종료',참고 문서 번호,그리기,옵션). 옵션 ond: 어두운 화면 위에 얹는 흰 글자 UI */
const F=(f,no,id,name,box,dur,sp,src,draw,o)=>{sp=sp.split('|');D(f,no,id,name,box,dur,[sp[0],sp[1],sp[2],'',sp[3]].join('|'),draw,o);const c=K.clips[K.clips.length-1];c.src=src;c.ond=o&&o.ond};
const mid=(s,x,y,z,w,c)=>txt(s,x,y,z,w,c,'center');
const lines=(s,x,y,max,z,w,c,lh)=>{const l=wrap(s,max,z,w);l.forEach((q,i)=>mid(q,x,y+i*(lh||z*1.38),z,w,c));return l.length};
const shake=(t,a,m)=>{const u=t-a;return u<=0||u>.6?0:(m||9)*Math.sin(u*34)*Math.exp(-u*6)*(1-u/.6)};
/* 선을 p(0~1)만큼만 그리기 */
const part=(q,p,c,lw)=>{if(p<=0)return;let n=0;const d=[];for(let i=1;i<q.length;i++){d.push(Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]));n+=d[i-1]}let r=n*p;const o=[q[0]];for(let i=0;i<d.length&&r>0;i++){const k=Math.min(1,r/d[i]);o.push([lerp(q[i][0],q[i+1][0],k),lerp(q[i][1],q[i+1][1],k)]);r-=d[i]}line(o,c,lw)};
const check=(x,y,s,p,c,lw)=>part([[x-.26*s,y+.02*s],[x-.08*s,y+.2*s],[x+.27*s,y-.19*s]],p,c,lw||s*.075);
/* 얼굴 아이콘. o:{br 모서리 벌어짐,lx,ly 시선,bl 깜빡임} */
const glyph=(x,y,s,c,o)=>{o=o||{};const g=C(),u=s/24,lw=1.75,b=(o.br||0);g.save();g.translate(x,y);g.scale(u,u);g.strokeStyle=c;g.lineWidth=lw;g.lineCap=g.lineJoin='round';
  if(!o.noc)for(let i=0;i<4;i++){g.save();g.rotate(i*PI/2);g.translate(-b,-b);g.beginPath();g.moveTo(-10.6,-5.6);g.lineTo(-10.6,-7.4);g.quadraticCurveTo(-10.6,-10.6,-7.4,-10.6);g.lineTo(-5.6,-10.6);g.stroke();g.restore()}
  g.translate((o.lx||0)*2,(o.ly||0)*2);const e=1-(o.bl||0);[-4.6,4.6].forEach(q=>{g.beginPath();g.moveTo(q,-3.2+1.05*(1-e));g.lineTo(q,-1.1-1.05*(1-e)+.01);g.stroke()});
  g.beginPath();g.moveTo(.5,-3.2);g.lineTo(.5,1);g.quadraticCurveTo(.5,2.1,-.7,2.1);g.stroke();g.beginPath();g.moveTo(-4,4.9);g.quadraticCurveTo(0,8.1-(o.sad||0)*6,4,4.9);g.stroke();g.restore()};
const rings=(x,y,s,c,u)=>{const g=C(),r=s*.45;g.save();g.strokeStyle=c;g.lineWidth=s*.05;cir(x,y,r,null,c,s*.05);for(let j=0;j<3;j++){g.save();g.translate(x,y);g.rotate(u*1.5+j*PI/3);g.beginPath();g.ellipse(0,0,r,Math.max(.01,r*Math.abs(Math.cos(u*4.2+j*1.05))),0,0,7);g.globalAlpha*=.75;g.stroke();g.restore()}g.restore()};
/* 인증 과정: 얼굴 아이콘 → 도는 원 → 체크(ok) 또는 얼굴로 돌아와 흔들림(fail) */
const auth=(t,x,y,s,c,a,b,res,cOk)=>{const i=E(t,a,.28),o=E(t,b,.24),f=res==='fail',m=res?o:0;
  G({dx:f?shake(t,b+.1,s*.13):0},()=>{G({a:f?Math.max(1-i,m):1-i,s:1-.12*i*(f?1-m:1),x,y},()=>glyph(x,y,s*.94,c,{bl:0,sad:f?m*.6:0}));G({a:i*(1-m),s:lerp(1.1,1,i),x,y},()=>rings(x,y,s,c,t-a))});
  if(res==='ok'){const k=S(t,b+.08,.42,.62);G({a:m,s:lerp(.86,1,k),x,y},()=>{cir(x,y,s*.45,null,cOk||c,s*.055);check(x,y,s,E(t,b+.1,.32),cOk||c,s*.07)})}};
/* 자물쇠. k 0 잠김 → 1 열림: 고리가 들리며 오른쪽 다리를 축으로 돌아감 */
const lock=(x,y,s,k,c)=>{const g=C(),w=.34*s,h=.5*s,lift=.09*s*clamp(k*1.6,0,1.15);rr(x-w,y-.06*s,2*w,h,.11*s,c);g.save();g.strokeStyle=c;g.lineWidth=.095*s;g.lineCap='butt';const r=.205*s;g.translate(x+r,y-.04*s-lift);g.scale(Math.cos(PI*clamp(k,0,1))||.001,1);
  g.beginPath();g.moveTo(0,.06*s+lift);g.lineTo(0,-.16*s);g.arc(-r,-.16*s,r,0,PI,true);g.lineTo(-2*r,.05*s+(k>0?-.01*s:0));g.stroke();g.restore()};
/* 잠금 화면 위쪽 묶음: 자물쇠·날짜·시계만 */
const lockscr=(k,o)=>{o=o||{};G({dx:o.sh||0},()=>lock(150,34,34,k,'#fff'));mid(L('12월 24일 목요일','Thursday, December 24'),150,92,21,600,'#fff');mid(T('9:41'),150,186,104,600,'#fff')};
/* 다이내믹 아일랜드형 인증 창 */
const island=(t,k,x,y,fn)=>{const w=lerp(122,146,k),h=lerp(36,146,k);rr(x-w/2,y,w,h,lerp(18,46,clamp(k,0,1)),'#000');G({a:clamp(k*1.6-.6,0,1),s:lerp(.4,1,k),x,y:y+h/2},()=>fn(x,y+h/2))};
/* 스캔 원. p 진행률(0~1), o:{al 등장, ok 완성, r} */
const scan=(x,y,r,p,o)=>{o=o||{};const N=64;for(let i=0;i<N;i++){const q=i/N,a=q*PI*2-PI/2,on=clamp((p-q)*N/5,0,1),al=clamp((o.al==null?1:o.al)*1.6-q*.6,0,1),r0=r+9,l=lerp(9,17,on)*(1-.35*(o.ok||0));if(al<=0)continue;const c=Math.cos(a),s=Math.sin(a);G({a:al},()=>line([[x+c*r0,y+s*r0],[x+c*(r0+l),y+s*(r0+l)]],on>.02?GR:(O.dark?'#55555a':'#c4c4ca'),3.2))}};
/* 원 안의 얼굴(카메라 미리보기 대신 그린 얼굴). hx,hy 고개 방향 */
const cam=(x,y,r,o)=>{o=o||{};clip(x-r,y-r,2*r,2*r,r,()=>{const im=slot('face','얼굴');if(im&&!im.alpha){G({dx:(o.hx||0)*r*.1+(o.dx||0),dy:(o.hy||0)*r*.08+(o.dy||0),a:o.a},()=>cover(im,x-r*1.15,y-r*1.15,2.3*r,2.3*r));return}C().fillStyle=grad(0,y-r,0,y+r,['#dfe6ee','#aebccb']);C().fillRect(x-r,y-r,2*r,2*r);G({a:o.a,dx:(o.hx||0)*r*.13+(o.dx||0),dy:(o.hy||0)*r*.1+(o.dy||0)},()=>{const c=C();c.fillStyle='#5b7da6';c.beginPath();c.ellipse(x-(o.hx||0)*r*.1,y+r*1.18,r*.82,r*.55,0,0,7);c.fill();rr(x-r*.17,y+r*.35,r*.34,r*.5,r*.12,'#e9aa80');wear(x,y+r*.02,r*1.28,Object.assign({look:(o.hx||0)*1.5,tilt:(o.hx||0)*.07,smile:.35},o))})})};
/* 마스크·안경·수염을 얹은 얼굴 */
const wear=(x,y,s,o)=>{face(x,y,s,o);const g=C();g.save();g.translate(x,y);g.rotate(o.tilt||0);g.scale(s,s);
  if(o.beard)G({a:o.beard},()=>{g.fillStyle='#4a2f27';const c=C();c.fillStyle='#4a2f27';c.beginPath();c.moveTo(-.37,.12);c.bezierCurveTo(-.36,.42,-.18,.53,0,.53);c.bezierCurveTo(.18,.53,.36,.42,.37,.12);c.bezierCurveTo(.3,.26,.16,.2,0,.2);c.bezierCurveTo(-.16,.2,-.3,.26,-.37,.12);c.fill();line([[-.09,.3],[0,.325],[.09,.3]],'#d98a78',.03)});
  if(o.mask)G({a:o.mask*2,dy:(1-o.mask)*.25},()=>{const c=C();line([[-.31,.16],[-.4,.07]],'#e8eef3',.018);line([[.31,.16],[.4,.07]],'#e8eef3',.018);c.fillStyle=grad(0,.1,0,.52,['#fff','#d5e2ec']);c.beginPath();c.moveTo(-.33,.15);c.quadraticCurveTo(0,.06,.33,.15);c.bezierCurveTo(.34,.36,.2,.52,0,.52);c.bezierCurveTo(-.2,.52,-.34,.36,-.33,.15);c.fill();[.24,.32,.4].forEach((q,i)=>line([[-.24+i*.04,q],[0,q+.02],[.24-i*.04,q]],'#bccbd8',.009))});
  if(o.glass)G({a:o.glass*2,dy:(1-o.glass)*-.25},()=>{[-1,1].forEach(d=>{rr(d*.16-.115,-.05,.23,.18,.075,'rgba(255,255,255,.2)','#22252b',.022)});line([[-.045,.03],[0,.015],[.045,.03]],'#22252b',.022);line([[-.275,.02],[-.385,.0]],'#22252b',.022);line([[.275,.02],[.385,.0]],'#22252b',.022)});g.restore()};
/* 암호 점과 키패드 */
const dots=(x,y,n,sh,N)=>{N=N||6;G({dx:sh||0},()=>{for(let i=0;i<N;i++){const X=x+(i-(N-1)/2)*25;cir(X,y,6,i<n?'#fff':null,'#fff',1.4)}})};
const LT=['','','ABC','DEF','GHI','JKL','MNO','PQRS','TUV','WXYZ'];
const keyXY=n=>n===0?[1,3]:[(n-1)%3,Math.floor((n-1)/3)];
/* hits:[[숫자,시각]] */
const pad=(t,x,y,a,hits)=>{[1,2,3,4,5,6,7,8,9,0].forEach(n=>{const q=keyXY(n),X=x+(q[0]-1)*96,Y=y+q[1]*88,k=a==null?1:S(t,a+(q[1]*.03+Math.abs(q[0]-1)*.015),.42,.82);let h=0;hits.forEach(p=>{if(p[0]===n)h=Math.max(h,t<p[1]?0:t<p[1]+.07?1:1-E(t,p[1]+.07,.28))});
  G({a:k,s:lerp(.7,1,k),x:X,y:Y},()=>{cir(X,Y,38,`rgba(255,255,255,${.2+.45*h})`,'rgba(255,255,255,.28)',.8);mid(String(n),X,Y+(n>0?8:12),35,400,'#fff');if(LT[n])mid(LT[n],X,Y+23,10,600,'#fff')});hits.forEach(p=>{if(p[0]===n)touch(X,Y,IO(t,p[1]-.08,p[1]+.1,.15))})})};
const cnt=(t,h)=>h.filter(p=>t>=p[1]).length;
/* iOS 26식 넓은 스위치 */
const sw=(x,y,k,pr)=>{k=clamp(k,-.03,1.03);const q=clamp(k,0,1);rr(x,y,64,28,14,O.dark?'#39393d':'#dcdce1');G({a:q},()=>rr(x,y,64,28,14,GR));const w=39*(1+.12*(pr||0)),h=24*(1+.22*(pr||0)),X=lerp(x+21.5,x+42.5,k);shade(5,1.5,'rgba(0,0,0,.18)',()=>rr(X-w/2,y+14-h/2,w,h,h/2,pr>.05?`rgba(255,255,255,${1-.25*pr})`:'#fff'))};
/* 설정 목록 카드. rows:[글자,오른쪽(글자|{sw,pr}|'>'),색] */
const list=(x,y,w,rows,o)=>{o=o||{};const H=52;rr(x,y,w,rows.length*H,26,P().card);rows.forEach((r,i)=>{const Y=y+i*H;if(o.sel===i)G({a:o.ks},()=>clip(x,y,w,rows.length*H,26,()=>rr(x,Y,w,H,0,P().fill)));let z=16.5;const lim=w-36-(r[1]&&r[1].sw!=null?74:r[1]?30:0);while(tw(r[0],z)>lim&&z>11)z-=.5;txt(r[0],x+18,Y+32,z,400,r[2]||P().ink);if(r[1]&&r[1].sw!=null)sw(x+w-80,Y+12,r[1].sw,r[1].pr);else if(r[1]==='>')ic('chev',x+w-22,Y+26,13,P().sub,2.6);else if(r[1])txt(r[1],x+w-18,Y+32,16,400,P().sub,'right');if(i<rows.length-1)line([[x+18,Y+H],[x+w-18,Y+H]],P().line,.7)})};
const pill=(s,x,y,w,h,f,c,k,z)=>G({s:1-.05*(k||0),x:x+w/2,y:y+h/2},()=>{rr(x,y,w,h,h/2,f);mid(s,x+w/2,y+h/2+(z||17)*.35,z||17,600,c)});
/* 안내 창. bs:[글자…] 마지막이 강조 */
const alert=(t,k,x,y,w,ti,bd,bs,sel,ks)=>{const n=wrap(bd,w-44,15).length,h=66+n*20+bs.length*52+10;G({a:clamp(k*2,0,1),s:lerp(1.12,1,clamp(k,0,1.1)),x:x+w/2,y:y+h/2},()=>{glass(x,y,w,h,34);txt(ti,x+22,y+36,17,600);wrap(bd,w-44,15).forEach((l,i)=>txt(l,x+22,y+58+i*20,15,400,P().sub));bs.forEach((b,i)=>{const Y=y+68+n*20+i*52;pill(b,x+14,Y,w-28,46,i===bs.length-1&&bs.length>1?P().fill:P().fill,P().ink,0,16);if(sel===i)G({a:ks},()=>rr(x+14,Y,w-28,46,23,P().fill))})});return{h,by:i=>y+68+n*20+i*52+23}};
/* 설정 화면의 카드 배경 */
const panel=(x,y,w,h,r)=>shade(20,5,'rgba(0,0,0,.12)',()=>rr(x,y,w,h,r||34,O.dark?'#000':'#f2f2f7'));
window.FID={F,B,GR,RD,PI,C,mid,lines,shake,part,check,glyph,rings,auth,lock,lockscr,island,scan,cam,wear,dots,pad,keyXY,cnt,sw,list,pill,alert,panel};
})();

/* 꾸민 글씨: 글자마다 자리·색, 두꺼운 테두리, 입체 두께, 볼록, 글리터, 휘기, 뒤 장식. SP.word(그림판, o) 는 (0,0) 가운데 */
(function(){
const SP=window.SP,T=Math.PI*2;
Object.assign(SP.FT,{goth:['굵은 고딕','"Black Han Sans"',1],toon:['만화체','"Single Day"',1.25],brush:['붓글씨','"Nanum Brush Script"',1.45],story:['또박또박','"Poor Story"',1.1],script:['필기체','Pacifico',.9]});
SP.FT.neo[0]='픽셀';SP.FT.cute[0]='인터넷체';SP.FT.bagel[0]='버블';SP.FT.jua[0]='둥근 글씨';SP.FT.gaegu[0]='손글씨';
const RB=['#ff4f97','#ff9a2e','#ffd21f','#4cc45a','#36aef5','#9a62ee'],IC={'♡':1,'♥':1,'★':1,'☆':1};
const HP=new Path2D('M0 44C-34 18-46 4-45-16-44-40-14-42 0-20 14-42 44-40 45-16 46 4 34 18 0 44Z'),SPt=(()=>{let d='';for(let i=0;i<10;i++){const a=i*T/10-T/4,r=i%2?21:48;d+=(i?'L':'M')+(r*Math.cos(a)).toFixed(1)+' '+(r*Math.sin(a)+3).toFixed(1)}return new Path2D(d+'Z')})();
/* 글자 자리 잡기 (크기 s 기준) */
const mc=document.createElement('canvas').getContext('2d');
const lay=o=>{const s=o.s,L=String(o.t==null?'':o.t).split('\n'),lh=s*1.14,ls=(o.ls||0)*s,G=[];mc.font=SP.font(o.f,s);let n=0,X0=1e9,X1=-1e9,Y0=1e9,Y1=-1e9;
  L.forEach((t,li)=>{const A=[...t],W=A.map(ch=>IC[ch]?s*.95:ch===' '?s*.3:mc.measureText(ch).width),w=W.reduce((a,b)=>a+b,0)+ls*(A.length-1),y=(li-(L.length-1)/2)*lh;let x=-w/2;A.forEach((ch,i)=>{const g={ch,i:n,w:W[i],x:x+W[i]/2,y,r:0,k:1,ky:1};x+=W[i]+ls;
      if(o.cv){const th=o.cv*2.6*(g.x/Math.max(w,s*2)),R=Math.max(w,s*2)/(o.cv*2.6),rr=R+(-y);g.x=rr*Math.sin(th);g.y=R-rr*Math.cos(th);g.r=th}
      if(o.j){const q=(ch.charCodeAt(0)*7+n*13+li*5)%11/10-.5;g.y+=q*s*.13*o.j;g.r+=q*.2*o.j;g.k=1+q*.12*o.j;g.ky=1-q*.14*o.j}
      const e=o.lo&&o.lo[n];if(e){g.x+=(e.x||0)*s;g.y+=(e.y||0)*s;g.r+=e.r||0;const z=e.s||1;g.k*=z;g.ky*=z;g.c=e.c}
      if(ch.trim()){const b=Math.max(g.w*g.k,s*g.ky*.9)/2+Math.abs(g.r)*s*.1;X0=Math.min(X0,g.x-Math.max(g.w*g.k/2,Math.abs(Math.sin(g.r))*b));X1=Math.max(X1,g.x+Math.max(g.w*g.k/2,Math.abs(Math.sin(g.r))*b));Y0=Math.min(Y0,g.y-s*.52*g.ky);Y1=Math.max(Y1,g.y+s*.52*g.ky)}G.push(g);n++})});
  if(X0>X1){X0=-s/2;X1=s/2;Y0=-s/2;Y1=s/2}const sk=Math.abs(o.sk||0)*(Y1-Y0)/2;return{G,X0:X0-sk,X1:X1+sk,Y0,Y1}};
SP.wordBox=o=>{const l=lay(o);return{w:l.X1-l.X0,h:l.Y1-l.Y0,cx:(l.X0+l.X1)/2,cy:(l.Y0+l.Y1)/2,G:l.G}};
const mem=new Map();let area=0;
const KEY=['t','f','m','c','c2','o1','o2','ow','sh','j','b','ls','sk','cv','e3','ex','xc','gl','tw','bk','bc','lo','lc'];
/* 한 번 그려 둔 그림판을 준다. z = 화면 배율 */
const make=(o,z)=>{const id=JSON.stringify(KEY.map(k=>o[k]))+(o.s*z).toFixed(1);let e=mem.get(id);if(e){mem.delete(id);mem.set(id,e);return e}
  const s=o.s*z,l=lay(Object.assign({},o,{s})),ow=o.ow==null?1:o.ow,a=o.o1?s*.17*ow:0,b=o.o2?a+s*.15*ow:a,ex=(o.ex||0)*s,p=Math.ceil(b+ex+s*(o.bk?.55:.3)+6),w=Math.ceil(l.X1-l.X0+2*p),h=Math.ceil(l.Y1-l.Y0+2*p),cv=SP.mk(w,h),c=cv.getContext('2d',{willReadFrequently:true}),cx=p-l.X0,cy=p-l.Y0;
  const pre=(g,dx,dy)=>{g.setTransform(1,0,0,1,cx+(dx||0),cy+(dy||0));if(o.sk)g.transform(1,0,-o.sk,1,0,0);g.font=SP.font(o.f,s);g.textAlign='center';g.textBaseline='middle';g.lineJoin=g.lineCap='round'};
  const each=(g,f)=>l.G.forEach(q=>{if(!q.ch.trim())return;g.save();g.translate(q.x,q.y);g.rotate(q.r);g.scale(q.k,q.ky);f(q);g.restore()});
  const pen=(g,q,lw,fill)=>{const k=IC[q.ch];if(k){g.scale(s*.0095,s*.0095);const P=q.ch==='♡'||q.ch==='♥'?HP:SPt;if(lw){g.lineWidth=(lw+(fill&&(q.ch==='♡'||q.ch==='☆')?s*.1:0))/(s*.0095);g.stroke(P)}if(fill&&(q.ch==='♥'||q.ch==='★'))g.fill(P);else if(!fill&&lw&&(q.ch==='♥'||q.ch==='★'))g.fill(P)}else{if(lw){g.lineWidth=lw;g.strokeText(q.ch,0,0)}if(fill)g.fillText(q.ch,0,0)}};
  const stroke=(g,col,lw)=>{g.strokeStyle=g.fillStyle=col;each(g,q=>{const open=q.ch==='♡'||q.ch==='☆';pen(g,q,lw+(open?s*.1:0))})};
  /* 뒤 장식 */
  if(o.bk){const bc=o.bc;pre(c);if(o.bk==='big'){const W=l.X1-l.X0,H=l.Y1-l.Y0,S=Math.min(Math.max(W*.62,H*1.3),w*.95,h*1.15);SP.p3(c,bc||'hglp',(l.X0+l.X1)/2,(l.Y0+l.Y1)/2,S,-.1)}else if(o.bk==='cloud'){c.fillStyle=bc||'#fff';c.shadowColor='rgba(120,40,110,.4)';c.shadowBlur=s*.1;c.beginPath();l.G.forEach(q=>{if(q.ch.trim()){c.moveTo(q.x+s*.72,q.y);c.arc(q.x,q.y,s*.72,0,T)}});c.fill();c.shadowColor='transparent'}else if(o.bk==='glow'){c.shadowColor=bc||'#ff5fb4';c.shadowBlur=s*.34;for(let i=0;i<3;i++)stroke(c,bc||'#ff5fb4',Math.max(b,s*.2));c.shadowColor='transparent'}else l.G.forEach((q,i)=>{if(q.ch.trim())SP.p3(c,o.bk==='star'?(i%2?'sglit':'sgls'):(i%2?'hpink':'hwhite'),q.x,q.y,s*1.32,(i%2?.16:-.16))})}
  /* 그림자와 두께 */
  const far=Math.max(b,a),base=far||(o.b?s*.065*o.b:0);if(o.sh){pre(c,0,0);c.save();c.shadowColor='rgba(70,10,60,.5)';c.shadowBlur=s*.09;c.shadowOffsetX=s*.03+ex*.6;c.shadowOffsetY=s*.06+ex;stroke(c,o.o2||o.o1||o.c,base||1);c.restore()}
  if(ex){const n=Math.ceil(ex/1.2);for(let i=n;i>0;i--){pre(c,ex*.6*i/n,ex*i/n);stroke(c,o.xc||o.o2||'#a0145e',base||1)}}
  pre(c);if(b>a)stroke(c,o.o2,b);if(a)stroke(c,o.o1,a);
  /* 속 색 */
  const d=SP.mk(w,h),g=d.getContext('2d',{willReadFrequently:true});pre(g);each(g,q=>{let f=q.c||(o.m==='l'&&o.lc&&o.lc[q.i%o.lc.length])||(o.m==='r'?RB[q.i%6]:0);if(!f){if(o.m==='g'){const z2=g.createLinearGradient(0,-s*.46,0,s*.46);z2.addColorStop(.08,o.c);z2.addColorStop(.92,o.c2||'#fff');f=z2;if(IC[q.ch]){f=g.createLinearGradient(0,-48,0,48);f.addColorStop(0,o.c);f.addColorStop(1,o.c2||'#fff')}}else if(o.m==='c'){const k=IC[q.ch]?100/s:1,z2=g.createLinearGradient(0,-s*.48*k,0,s*.48*k);[[0,'#ffffff'],[.34,o.c2||'#c8d0e6'],[.5,o.c||'#5f6a8c'],[.56,'#ffffff'],[1,o.c2||'#b4bdd6']].forEach(e=>z2.addColorStop(...e));f=z2}else f=o.c}g.fillStyle=g.strokeStyle=f;pen(g,q,o.b?s*.065*o.b:0,1)});
  if(o.gl)SP.glit(d,Math.max(1,s*.022),o.gl,o.m==='c'||o.m==='r',3);if(o.e3)SP.puff(d,{R:Math.max(2,s*.1),k:.6+o.e3*.8,am:1-.36*o.e3,df:.42*o.e3+.02,sp:.95*o.e3,pw:16,gl:.3*o.e3,rim:.25*o.e3});
  c.setTransform(1,0,0,1,0,0);c.drawImage(d,0,0);
  if(o.tw){let r=17;const R=()=>(r=(r*16807)%2147483647)/2147483647;pre(c);const V=l.G.filter(q=>q.ch.trim()),n=Math.max(2,Math.round(V.length*1.2*o.tw));R();for(let i=0;i<n&&V.length;i++){const q=V[Math.floor(R()*V.length)];SP.p3(c,'tw',q.x+(R()-.5)*q.w*1.1,q.y+(R()-.5)*s*.9,s*(.24+R()*.36),0)}}
  e={cv,x:cx,y:cy};mem.set(id,e);area+=w*h;while(area>6e6&&mem.size>1){const k=mem.keys().next().value,v=mem.get(k);area-=v.cv.width*v.cv.height;mem.delete(k)}return e};
SP.word=(c,o)=>{if(!String(o.t||'').trim())return;const m=c.getTransform(),z=Math.min(Math.hypot(m.a,m.b)||1,520/o.s),e=make(o,z);c.save();c.scale(1/z,1/z);c.drawImage(e.cv,-e.x,-e.y);c.restore()};
/* 글씨 모양 모음 */
const W=SP.WS={
crayon:['크레용 빨강',{f:'gaegu',c:'#d3134a',o1:'#ffc4d8',o2:'#8d0a32',ow:.55,b:1,e3:.5,sh:1,j:1}],
glitk:['까만 글리터',{f:'gaegu',c:'#39424a',o1:'#ffffff',o2:'#f7b6df',ow:.75,b:1,gl:.95,sh:1,j:1}],
neon:['하늘 네온',{f:'gaegu',c:'#ffffff',o1:'#5cc8f8',o2:'#e9faff',ow:.7,b:.5,bk:'glow',bc:'#4fc3ff',j:1}],
friend:['우정 파랑',{f:'bagel',m:'g',c:'#e2fbff',c2:'#4bb4ee',o1:'#1b3f96',o2:'#ffffff',ow:.75,e3:.7,sh:1,j:1}],
bubble:['버블 핑크',{f:'bagel',m:'g',c:'#ff9fd2',c2:'#ff2b92',o1:'#ffffff',o2:'#d4106f',ow:.9,e3:1,sh:1,j:.6}],
honey:['꿀 글씨',{f:'bagel',m:'g',c:'#fff3a0',c2:'#ffa61c',o1:'#8a3d08',o2:'#fff6d8',ow:.75,e3:1,sh:1,j:.7}],
chrome:['크롬',{f:'goth',m:'c',c:'#586284',c2:'#c3cce4',o1:'#2b2350',o2:'#ff8fd2',ow:.7,e3:.35,ex:.06,xc:'#8a2f9a',sh:1,tw:1}],
glitp:['핑크 글리터',{f:'bagel',c:'#ff3f9f',o1:'#ffffff',o2:'#ff4fa6',ow:.95,gl:.95,e3:.35,sh:1,tw:.8,j:.5}],
glits:['은 글리터',{f:'goth',c:'#c9cede',o1:'#7a35c0',o2:'#ffffff',ow:.85,gl:1,sh:1,tw:1}],
rainb:['무지개',{f:'bagel',m:'r',c:'#ff4f97',o1:'#ffffff',o2:'#7a4fd8',ow:.9,e3:.8,sh:1,j:1}],
pop:['입체 만화',{f:'toon',c:'#ffe52e',o1:'#e0207a',o2:'#ffffff',ow:.8,b:.7,ex:.11,xc:'#7a1ba0',sh:1,j:1}],
punk:['펑크',{f:'goth',c:'#ff2f92',o1:'#14080f',o2:'#ffffff',ow:.9,gl:.5,ex:.05,xc:'#14080f',sk:.14,j:1}],
script:['필기체',{f:'script',m:'g',c:'#ffffff',c2:'#ffd9f0',o1:'#a04fe0',o2:'#ffffff',ow:.6,e3:.3,sh:1,tw:.6}],
gold:['금 필기체',{f:'script',m:'c',c:'#b8730a',c2:'#ffe28a',o1:'#6b3a00',o2:'#fff3c8',ow:.55,sh:1,tw:.8}],
mint:['민트 사탕',{f:'jua',m:'g',c:'#e5fff4',c2:'#33cfa0',o1:'#0b7a6a',o2:'#ffffff',ow:.75,e3:.9,sh:1,j:.8}],
grape:['포도 젤리',{f:'bagel',m:'g',c:'#dcb4ff',c2:'#7b30e0',o1:'#ffffff',o2:'#4b149a',ow:.85,e3:1,sh:1,j:.7}],
pen:['형광펜',{f:'gaegu',c:'#ff3f9a',o1:'#ffffff',ow:1.15,b:.9,sh:1,j:1}],
white:['흰 펜',{f:'gamja',c:'#ffffff',o1:'#ff4f9e',ow:.75,b:.8,sh:1,j:1}],
ink:['붓글씨',{f:'brush',c:'#2a1420',o1:'#ffffff',ow:.8,b:.9,sh:1}],
pixel:['픽셀',{f:'neo',c:'#ffffff',o1:'#ff3f97',o2:'#ffffff',ow:.75}],
net:['인터넷 꾸미기',{f:'cute',m:'l',lc:['#ff4fa0','#7a5cf0','#22b0f0'],c:'#ff4fa0',o1:'#ffffff',o2:'#ffc4e2',ow:.9,b:.8,sh:1}],
star:['별 위 글씨',{f:'bagel',c:'#ffffff',o1:'#ff3f97',ow:.9,bk:'star',sh:1}],
hearts:['하트 위 글씨',{f:'jua',c:'#ff2f8c',o1:'#ffffff',ow:.8,bk:'heart',sh:1}],
bigh:['큰 하트 위',{f:'bagel',c:'#ffffff',o1:'#c4106a',o2:'#ffffff',ow:.75,e3:.6,bk:'big',bc:'hpink',sh:1}]};
SP.WK=Object.keys(W);SP.wsOf=(k,x)=>Object.assign({m:'s',ow:1},(W[k]||W.bubble)[1],x);
})();

/* 롤리팝폰 속 화면(LCD 240×400)의 뼈대. 전역 LP. 화면은 모두 LP.g(3배 캔버스)에 그리고, 직접 써보기와 모션이 같이 쓴다.
   화면 하나 = {t 제목, sk [왼쪽,확인,오른쪽], draw(), key(k), long(k), on(), off()}. 누르기는 LP.key(k) 하나로 들어온다 */
(function(){
const W=240,H=400,Q=3,cv=document.createElement('canvas');cv.width=W*Q;cv.height=H*Q;const g=cv.getContext('2d');g.scale(Q,Q);
const KEY='editsource-kb-lollipop',LP=window.LP={W,H,Q,cv,g,st:[],t:0,pop:null,dirty:1,A:{},sim:0};
/* ── 저장 ── */
LP.load=()=>{const d=LP.DEF();let s={};if(!LP.sim)try{s=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}LP.S=Object.assign(d,s);LP.S.set=Object.assign(LP.DEF().set,s.set||{});return LP.S};
let sv=0;LP.save=()=>{LP.dirty=1;if(LP.sim)return;clearTimeout(sv);sv=setTimeout(LP.flush,120)};
LP.flush=()=>{if(LP.sim||!LP.S||LP.wiped)return;clearTimeout(sv);try{localStorage.setItem(KEY,JSON.stringify(LP.S))}catch(e){}};
LP.wipe=()=>{LP.wiped=1;clearTimeout(sv);localStorage.removeItem(KEY);try{indexedDB.deleteDatabase(KEY)}catch(e){}location.reload()};
let db;const idb=()=>db||(db=new Promise((k,n)=>{const r=indexedDB.open(KEY,1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>k(r.result);r.onerror=()=>{db=null;n(r.error)}}));
LP.put=(id,b)=>idb().then(d=>new Promise((k,n)=>{const x=d.transaction('f','readwrite');x.objectStore('f').put(b,id);x.oncomplete=k;x.onerror=x.onabort=()=>n(x.error)}));
LP.get=id=>idb().then(d=>new Promise(k=>{const r=d.transaction('f').objectStore('f').get(id);r.onsuccess=()=>k(r.result);r.onerror=()=>k()}));
LP.del=id=>idb().then(d=>{d.transaction('f','readwrite').objectStore('f').delete(id)}).catch(()=>{});
LP.id=()=>'n'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
/* ── 시각: 날짜를 2009년으로 돌려 쓸 수 있음 ── */
LP.now=()=>{if(LP.fix)return new Date(LP.fix);const d=new Date(),s=LP.S.set;if(s.y09){const m=d.getMonth(),q=m===1&&d.getDate()===29?28:d.getDate();d.setFullYear(2009,m,q)}return d};
const p2=n=>String(n).padStart(2,'0');LP.p2=p2;LP.WD=['일','월','화','수','목','금','토'];
LP.ymd=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
LP.hm=d=>{const h=d.getHours();return(h<12?'오전 ':'오후 ')+(h%12||12)+':'+p2(d.getMinutes())};
LP.when=ts=>{const d=new Date(ts);return LP.ymd(d)===LP.ymd(LP.now())?p2(d.getHours())+':'+p2(d.getMinutes()):p2(d.getMonth()+1)+'/'+p2(d.getDate())};
/* ── 색: 실제 화면처럼 물 빠진 종이. p 종이, a 고른 띠, b 진한 색, c 옅은 색, d 먹색, e 중간, f 돋보이는 색 ── */
LP.TH={aqua:{p:'#a9dcd6',a:'#10b2ba',b:'#17727c',c:'#e2f4f0',d:'#25343a',e:'#7fcfcb',f:'#f2627c'},pink:{p:'#f3d5d3',a:'#ee8199',b:'#a3415b',c:'#fdf0ee',d:'#3b2b2f',e:'#f5b3c0',f:'#22a896'},titan:{p:'#d3d6d3',a:'#66727c',b:'#3a434b',c:'#f0f1ee',d:'#22272c',e:'#aab4b9',f:'#f0743a'},cream:{p:'#f4e8c8',a:'#f0a23a',b:'#8a5a1c',c:'#fdf7e6',d:'#3a3022',e:'#f5cf86',f:'#3aa6b8'}};LP.TN=['몸체 색에 맞춤','민트','핑크','그레이','크림'];
LP.th=()=>LP.TH[[LP.S.color,'aqua','pink','titan','cream'][LP.S.set.skin||0]]||LP.TH.aqua;
/* ── 그리기 도구. 글씨는 손글씨체(Gaegu, 없으면 기본 글꼴) ── */
const F=(z,b)=>(b?'bold ':'')+Math.round(z*1.14*10)/10+'px LPG,Pretendard,sans-serif';
const D=LP.D={
tx(s,x,y,z,c,al,b){g.font=F(z||16,b);g.fillStyle=c||'#222';g.textAlign=al||'left';g.textBaseline='alphabetic';g.fillText(s,x,y)},
/* 배경 그림 위 글자: 흰 테두리 */
ot(s,x,y,z,c,o,al,b,w){g.font=F(z,b);g.textAlign=al||'left';g.lineJoin='round';g.lineWidth=w||3;g.strokeStyle=o;g.strokeText(s,x,y);g.fillStyle=c;g.fillText(s,x,y)},
w(s,z,b){g.font=F(z||16,b);return g.measureText(s).width},
cut(s,w,z,b){s=String(s);if(D.w(s,z,b)<=w)return s;while(s&&D.w(s+'..',z,b)>w)s=s.slice(0,-1);return s+'..'},
wrap(s,w,z){const o=[];String(s).split('\n').forEach(l=>{let c='';for(const h of l){if(c&&D.w(c+h,z)>w){o.push(c);c=h}else c+=h}o.push(c)});return o},
rr(x,y,w,h,r,c){g.beginPath();g.roundRect(x,y,w,h,r);if(c){g.fillStyle=c;g.fill()}},
r(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)},
ln(x,y,w,c){g.fillStyle=c;g.fillRect(x,y,w,1)},
gr(y,h,...c){const q=g.createLinearGradient(0,y,0,y+h);c.forEach((k,i)=>q.addColorStop(i/(c.length-1),k));return q},
c(x,y,r,c){g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=c;g.fill()},
clip(x,y,w,h,r,f){g.save();g.beginPath();g.roundRect(x,y,w,h,r);g.clip();f();g.restore()},
img(im,x,y,w,h,fit){if(!im)return;const iw=im.videoWidth||im.naturalWidth||im.width,ih=im.videoHeight||im.naturalHeight||im.height;if(!iw)return;const k=fit?Math.min(w/iw,h/ih):Math.max(w/iw,h/ih),sw=w/k,sh=h/k;if(fit)g.drawImage(im,x+(w-iw*k)/2,y+(h-ih*k)/2,iw*k,ih*k);else g.drawImage(im,(iw-sw)/2,(ih-sh)/2,sw,sh,x,y,w,h)},
/* 고른 자리: 납작한 띠 */
bar(x,y,w,h,r){D.rr(x,y,w,h,r==null?3:r,LP.th().a)},
/* 손으로 오린 종이: 네 귀퉁이가 조금씩 어긋남 */
tag(x,y,w,h,c,k){const q=(k||0)*7%5-2;g.beginPath();g.moveTo(x,y+.5);g.lineTo(x+w-q*.6,y+(q>0?1.200:0));g.lineTo(x+w+q*.7,y+h-1);g.lineTo(x+1,y+h);g.closePath();g.fillStyle='rgba(30,40,45,.16)';g.save();g.translate(1.500,2);g.fill();g.restore();g.fillStyle=c||'#fffefb';g.fill();g.strokeStyle='rgba(40,48,52,.55)';g.lineWidth=.8;g.stroke()},
/* 빨래집게 */
clip2(x,y,c){g.save();g.translate(x,y);g.rotate(.08);D.rr(-2.500,-8,5,16,1.500,c||'#e9c46a');g.strokeStyle=LP.th().d;g.lineWidth=.9;g.stroke();g.beginPath();g.moveTo(-2.500,-1);g.lineTo(2.500,-1);g.stroke();g.restore()},
panel(x,y,w,h){const t=LP.th();D.rr(x+3,y+4,w,h,5,'rgba(20,30,35,.25)');D.rr(x,y,w,h,5,'#fffefb');g.strokeStyle=t.d;g.lineWidth=1.200;g.stroke();g.setLineDash([3,3]);D.rr(x+3.500,y+3.500,w-7,h-7,3);g.strokeStyle=t.e;g.stroke();g.setLineDash([])},
sb(y,h,n,v,o){if(n<=v)return;const t=LP.th(),k=Math.max(18,h*v/n);D.rr(234,y,3.500,h,2,'rgba(0,0,0,.12)');D.rr(234,y+(h-k)*o/(n-v),3.500,k,2,t.b)}};
/* ── 위 상태 줄 18 ── */
LP.env={bat:.8,chg:0,sig:4};
LP.status=(dark)=>{const c=dark||LP.th().d,S=LP.S,s=S.set,e=LP.env;let x=5;
  g.fillStyle=c;g.fillRect(x,4,7,1.500);g.fillRect(x+2.700,4,1.600,9);g.beginPath();g.moveTo(x,4);g.lineTo(x+7,4);g.lineTo(x+3.500,8.500);g.fill();
  for(let i=0;i<4;i++){g.globalAlpha=i<e.sig?1:.3;g.fillRect(x+9+i*3.700,11-i*2.300,2.500,2+i*2.300)}g.globalAlpha=1;D.tx('3G',x+27,13,12,c,'left',1);x=52;
  const un=S.msg.filter(m=>m.b==='in'&&!m.rd).length;
  if(un){g.strokeStyle=c;g.lineWidth=1.200;g.strokeRect(x+.5,4.500,12,8);g.beginPath();g.moveTo(x+.5,4.500);g.lineTo(x+6.500,9);g.lineTo(x+12.500,4.500);g.stroke();x+=18}
  if(S.al.some(a=>a.on)){g.strokeStyle=c;g.lineWidth=1.300;g.beginPath();g.arc(x+5,9,4,0,7);g.moveTo(x+5,6.500);g.lineTo(x+5,9);g.lineTo(x+7,9);g.moveTo(x,5);g.lineTo(x+2,3);g.moveTo(x+10,5);g.lineTo(x+8,3);g.stroke();x+=16}
  if(s.man){D.rr(x+3,3,6,11,1.500);g.strokeStyle=c;g.lineWidth=1.200;g.stroke();g.beginPath();g.moveTo(x,6);g.lineTo(x,11);g.moveTo(x+12,6);g.lineTo(x+12,11);g.stroke();x+=18}
  if(S.bt.on){g.strokeStyle=S.bt.dev.some(d=>d.con)?'#ffe066':c;g.lineWidth=1.200;g.beginPath();g.moveTo(x+1,6);g.lineTo(x+7,11);g.lineTo(x+4,14);g.lineTo(x+4,3);g.lineTo(x+7,6);g.lineTo(x+1,11);g.stroke();x+=13}
  if(LP.mp&&LP.mp.on){D.tx('♪',x,13,12,c)}
  const n0=LP.now(),hm=n0.getHours()%12||12;D.tx((n0.getHours()<12?'AM ':'PM ')+hm+':'+p2(n0.getMinutes()),235,13,12,c,'right',1);
  /* 파란 배터리 */
  const X=160;D.rr(X,3.500,18,10,2.500,'#fff');g.strokeStyle=c;g.lineWidth=1;g.stroke();D.r(X+18.500,6.500,2,4,c);const n=e.chg?Math.floor(LP.t*2)%5:Math.max(0,Math.ceil(e.bat*4));for(let i=0;i<n;i++)D.r(X+1.800+i*3.800,5.200,3.200,6.600,e.bat<.15&&!e.chg?'#ff4b4b':'#2f7fd6')};
/* 종이 바탕: 얼룩이 있는 물빛 종이 */
const pp={};LP.paper=()=>{const c=LP.th().p;let q=pp[c];if(!q){q=pp[c]=document.createElement('canvas');q.width=240;q.height=400;const G=q.getContext('2d');G.fillStyle=c;G.fillRect(0,0,240,400);let s=7;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<260;i++){G.fillStyle=i%2?'rgba(255,255,255,.055)':'rgba(40,70,80,.022)';G.beginPath();G.ellipse(r()*240,r()*400,6+r()*32,4+r()*20,r()*3,0,7);G.fill()}for(let i=0;i<900;i++){G.fillStyle=i%2?'rgba(255,255,255,.16)':'rgba(40,60,70,.05)';G.fillRect(r()*240,r()*400,1,1)}}g.drawImage(q,0,0,W,H)};
/* 줄에 매달린 제목 쪽지 */
LP.title=(s,r)=>{const t=LP.th();LP.status();g.strokeStyle=t.d;g.lineWidth=.9;g.beginPath();g.moveTo(0,21);g.quadraticCurveTo(120,27,240,19);g.stroke();const n=D.cut(s,r?140:200,16,1),w=D.w(n,16,1)+26;g.save();g.translate(8,25);g.rotate(-.012);D.tag(0,0,w,21,'#fffefb',s.length);D.tx(n,11,16,16,t.d,'left',1);g.restore();D.clip2(8+w-4,24,t.f);if(r)D.tx(r,232,41,12,t.d,'right',1)};
/* 아래 소프트키 줄 26: 점선 위에 글씨 */
LP.soft=(l,o,r,clear)=>{const t=LP.th();if(clear)D.r(0,374,W,26,'rgba(20,30,34,.5)');else{D.r(0,374,W,26,t.p);g.setLineDash([3,3]);g.strokeStyle=t.d;g.lineWidth=.8;g.beginPath();g.moveTo(5,374.500);g.lineTo(235,374.500);g.stroke();g.setLineDash([])}const c=clear?'#fff':t.d;
  if(l)D.tx(l,9,392,12,c,'left',1);if(r)D.tx(r,231,392,12,c,'right',1);
  if(o){const w=Math.max(38,D.w(o,12,1)+20);D.rr(120-w/2,378.500,w,17.500,8.700,clear?'rgba(255,255,255,.9)':'#fffefb');g.strokeStyle=t.d;g.lineWidth=1;g.stroke();D.tx(o,120,391.500,12,t.d,'center',1)}};
LP.bg=()=>LP.paper();
/* ── 화면 쌓기와 전환 ── */
const old=document.createElement('canvas');old.width=cv.width;old.height=cv.height;const og=old.getContext('2d');let tr=null;
const snap=d=>{if(LP.sim||LP.S.set.fx===0)return;og.drawImage(cv,0,0);tr={d,s:LP.t}};
const top=()=>LP.st[LP.st.length-1];LP.top=top;
const leave=s=>{s&&s.off&&s.off()},enter=s=>{LP.dirty=1;s&&s.on&&s.on()};
LP.go=s=>{snap(1);LP.pop=null;const p=top();p&&p.hide&&p.hide();LP.st.push(s);enter(s);return s};
LP.rep=s=>{snap(1);LP.pop=null;leave(LP.st.pop());LP.st.push(s);enter(s);return s};
LP.back=n=>{if(LP.st.length<2)return;snap(-1);LP.pop=null;for(let i=0;i<(n||1)&&LP.st.length>1;i++)leave(LP.st.pop());enter(top())};
LP.home=()=>{if(LP.st.length<2){LP.pop=null;LP.dirty=1;return}snap(-1);LP.pop=null;while(LP.st.length>1)leave(LP.st.pop());enter(top())};
LP.render=()=>{const s=top();g.save();g.globalAlpha=1;if(s){s.draw();if(!s.nosk){const k=typeof s.sk==='function'?s.sk():s.sk||['','확인','이전'];if(!LP.pop)LP.soft(k[0],k[1],k[2],s.clr)}}
  if(LP.pop)LP.pop.draw();g.restore();
  if(tr){const k=(LP.t-tr.s)/.2;if(k>=1||k<0){tr=null}else{LP.dirty=1;const e=1-Math.pow(1-k,3),o=tr.d>0?e*W:-e*W;g.save();g.setTransform(1,0,0,1,0,0);og.globalCompositeOperation='source-over';
    /* 앞 화면을 옆으로 밀어내고 새 화면을 끌어옴 */
    const n=tmp();n.getContext('2d').drawImage(cv,0,0);g.drawImage(old,-o*Q,0);g.drawImage(n,(tr.d>0?W-o:-W-o)*Q,0);g.restore()}}};
let tc;const tmp=()=>{if(!tc){tc=document.createElement('canvas');tc.width=cv.width;tc.height=cv.height}return tc};
/* ── 누르기 ── */
LP.key=k=>{LP.dirty=1;const s=LP.pop||top();if(!s)return;
  if(k==='end'&&!(s.key&&s.end)){LP.pop=null;LP.home();return}
  if(s.key&&s.key(k)!==false)return;
  if(k==='mr'||k==='clr'){LP.pop?LP.close():LP.back()}};
LP.long=k=>{LP.dirty=1;const s=LP.pop||top();return s&&s.long?s.long(k):false};
LP.close=()=>{const p=LP.pop;LP.pop=null;LP.dirty=1;p&&p.off&&p.off()};
/* ── 팝업: 알림·묻기·메뉴·고르기 ── */
const shade=()=>D.r(0,0,W,374,'rgba(10,20,30,.38)');
const face=(x,y,k)=>{D.c(x,y,15,k==='?'?'#ffd24a':k==='x'?'#ff8d8d':'#8ee07f');g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1.500;g.stroke();D.c(x-5,y-3,1.800,'#333');D.c(x+5,y-3,1.800,'#333');g.beginPath();k==='x'?g.arc(x,y+9,5,3.6,5.8):g.arc(x,y+2,5.500,.3,2.8);g.stroke()};
const box=(m,f,sk)=>{shade();const L=D.wrap(m,176,16),h=62+L.length*21,y=196-h/2;D.panel(20,y,200,h);face(120,y+24,f);L.forEach((l,i)=>D.tx(l,120,y+60+i*21,16,'#2a2f38','center'));LP.soft(...sk)};
LP.alert=(m,fn,f)=>{LP.pop={draw(){box(m,f||'o',['','확인',''])},key(k){if(['ok','mr','clr','ml'].includes(k)){LP.close();fn&&fn()}return true}};LP.dirty=1;LP.sn&&LP.sn.fx(f==='x'?'err':'pop')};
LP.ask=(m,yes,no)=>{LP.pop={draw(){box(m,'?',['예','','아니오'])},key(k){if(k==='ml'||k==='ok'){LP.close();yes()}else if(k==='mr'||k==='clr'){LP.close();no&&no()}return true}};LP.dirty=1;LP.sn&&LP.sn.fx('pop')};
/* items: [이름, 할 일] */
LP.menu=items=>{items=items.filter(Boolean);let i=0;LP.pop={items,get i(){return i},set i(v){i=v},draw(){const h=items.length*26+12,y=370-h;D.r(0,0,W,374,'rgba(10,20,30,.25)');D.panel(4,y,150,h);items.forEach((q,j)=>{const a=y+6+j*26;if(j===i)D.bar(9,a,140,25);D.tx((j+1)+'.'+q[0],15,a+18,16,j===i?'#fff':'#2a2f38')});LP.soft('선택','확인','닫기')},
  key(k){if(k==='up')i=(i+items.length-1)%items.length;else if(k==='down')i=(i+1)%items.length;else if(/^[1-9]$/.test(k)&&items[k-1]){LP.close();items[k-1][1]()}else if(k==='ok'||k==='ml'){LP.close();items[i][1]()}else if(k==='mr'||k==='clr')LP.close();return true}};LP.dirty=1};
/* 고르기 화면. seen(i)은 옮길 때마다(미리 듣기 등) */
LP.pick=(t,names,cur,fn,seen,off)=>LP.go({t,i:Math.max(0,cur),o:0,sk:['',' 선택 ','이전'],draw(){LP.bg();LP.title(t);const v=11;this.o=Math.max(Math.min(this.o,this.i),this.i-v+1);names.slice(this.o,this.o+v).forEach((n,j)=>{const q=j+this.o,y=51+j*29;if(q===this.i)D.bar(5,y,224,27);D.c(18,y+13.500,6,'#fff');g.strokeStyle=LP.th().b;g.lineWidth=1;g.stroke();if(q===cur)D.c(18,y+13.500,3.500,LP.th().f);D.tx(D.cut(n,190,16),32,y+19,16,q===this.i?'#fff':'#2a2f38')});D.sb(52,316,names.length,v,this.o)},
  key(k){const n=names.length;if(k==='up'||k==='down'){this.i=(this.i+(k==='up'?n-1:1))%n;seen&&seen(this.i)}else if(k==='ok'){cur=this.i;LP.back();fn(this.i)}else return false},off(){off&&off()}});
/* ── 목록 화면. items()는 {n 이름, s 둘째 줄, r 오른쪽, ic(x,y) 그림, go()} ── */
LP.list=(o)=>Object.assign({i:0,o:0,sk(){const n=this.items().length;return[this.left?(this.leftn||'메뉴'):'',n?(this.okn||'선택'):'','이전']},cur(){return this.items()[this.i]},
  draw(){LP.bg();const L=this.items(),t=LP.th();this.i=Math.max(0,Math.min(this.i,L.length-1));LP.title(this.t,L.length&&this.cnt?(this.i+1)+'/'+L.length:'');const two=this.two,h=two?46:35,y0=this.y0||52,v=Math.floor((373-y0)/h);this.head&&this.head();this.o=Math.max(0,Math.min(Math.max(Math.min(this.o,this.i),this.i-v+1),Math.max(0,L.length-v)));
    g.strokeStyle=t.d;g.lineWidth=.9;g.beginPath();g.moveTo(11,this.y0?this.y0-4:22);g.lineTo(11.500,374);g.stroke();
    if(!L.length){D.tag(24,184,192,38);D.tx(this.empty||'목록이 비어 있습니다',120,208,D.w(this.empty||'',16)>180?12:16,'#5a666d','center');return}
    /* 세로 줄에 고리로 매단 쪽지, 고른 줄은 화면을 가로지르는 띠 */
    L.slice(this.o,this.o+v).forEach((q,j)=>{const y=y0+j*h,k=j+this.o,on=k===this.i,c=t.d,c2='#5a666d';if(on)D.r(0,y-1,W,h,t.a);const rw=q.r?D.w(q.r,12)+12:0,lg=two||q.r||q.ic,tw0=lg?206:Math.min(206,Math.max(96,D.w(q.n,16,q.b)+28+(k*13)%17));D.tag(22,y+2,tw0,h-6,'#fffefb',k+3);D.rr(7,y+h/2-4,18,4.500,2.200,['#f3a683','#8fd45a','#f7d06b','#f5a8bc','#9ad3f0'][k%5]);g.strokeStyle=t.d;g.lineWidth=.8;g.stroke();
      let x=33;if(q.ic){g.save();g.translate(-(q.ix||46)*0+18,0);q.ic(10,y+(h-2)/2,0);g.restore();x=(q.ix||46)+18}const s2=two&&q.s!=null;D.tx(D.cut(q.n,(s2?221:222)-x-rw,16,q.b),x,y+(s2?20:(h-2)/2+6),16,typeof q.c==='string'&&q.c||c,'left',q.b);if(s2)D.tx(D.cut(q.s,218-x,12),x,y+36,12,c2);if(q.r)D.tx(q.r,221,y+(s2?18:(h-2)/2+5),12,c2,'right')});
    D.sb(y0+2,h*v-6,L.length,v,this.o)},
  key(k){const n=this.items().length;if(this.pre&&this.pre(k)===true)return;if((k==='up'||k==='down')&&n)this.i=(this.i+(k==='up'?n-1:1))%n;else if(k==='ok'&&n){const q=this.cur();q.go&&q.go()}else if(k==='ml'&&this.left)this.left();else if(this.num&&/^[1-9]$/.test(k)&&this.items()[k-1]){this.i=k-1;this.cur().go()}else return false}},o);
/* 비밀번호 없이 안내만 적는 글 화면 */
LP.text=(t,s,left)=>({t,o:0,sk:[left?'메뉴':'','확인','이전'],draw(){LP.bg();LP.title(t);const L=D.wrap(s,212,16);this.n=L.length;D.clip(0,48,W,324,0,()=>L.forEach((l,i)=>D.tx(l,12,72+(i-this.o)*22,16,'#262b33')));D.sb(52,316,L.length,14,this.o)},key(k){if(k==='up')this.o=Math.max(0,this.o-1);else if(k==='down')this.o=Math.max(0,Math.min(this.n-14,this.o+1));else if(k==='ok')LP.back();else if(k==='ml'&&left)left();else return false}});
})();

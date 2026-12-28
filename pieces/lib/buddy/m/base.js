/* 버디버디 모션 공통: 창, 단추, 글자, 이미지 칸, 이모티콘, 마우스. 좌표는 창 픽셀, 글꼴 Galmuri11 12px. 모양은 buddy.css·xp.css(실제 화면 사진 기준)와 같음 */
(function(){
const {O,lerp,clamp,S,E,T,G,clip,rr,cir,line,shade,slot,cover}=K,C=()=>K.c(),c01=v=>clamp(v,0,1),IM={};
K.FOLD=['','01_Login','02_Main','03_Chat','04_Note','05_Friend','06_File_SMS_Call','07_Hompy_BuddyChat','08_Alert_Menu','09_Assets'];
const opt=(k,d)=>(O.opt||{})[k]||d||'',seg=(k,n,l)=>({k,n,type:'seg',v:'',l}),cls=()=>opt('th')==='c';
const TH=seg('th','창 모양',[['','윈도우 XP'],['c','윈도우 98']]),MC=seg('mc','마우스 화살표',[['','보이기'],['n','숨기기']]),OP=seg('op','창 나타나기',[['','톡 커지며'],['n','바로']]);
/* f 폴더, w·h 창 크기. fn(t)는 창 왼쪽 위가 0,0 */
const V=(f,id,n,w,h,d,sp,rl,fn,o)=>{o=o||{};const p=sp.split('|');K.D(f,K.clips.length+1,'bd-'+id,n,[w+6,h+6],d,[p[0],p[1],p[2],'',p[3]].join('|'),t=>G({dx:3,dy:2},()=>fn(t)),{own:o.own});const c=K.clips[K.clips.length-1];c.rl=rl;c.src='';c.parts=o.parts||null;c.ond=0;c.poster=o.poster;c.opts=(o.opts||[]).concat(o.op?[OP]:[],o.mc?[MC]:[],o.th===0?[]:[TH])};
/* ── 글자 ── o: z 크기, b 굵게, c 색, al c·r, w 넘치면 …, u 밑줄 */
const FT='Galmuri11,"Apple SD Gothic Neo","Malgun Gothic",'+K.EMF+',sans-serif',sf=(g,o)=>{g.font=(o.b?'700 ':'')+(o.z||12)+'px '+(o.f||FT)},
tw=(s,o)=>{const g=C();g.save();sf(g,o||{});const w=g.measureText(String(s)).width;g.restore();return w},
tx=(s,x,y,o)=>{o=o||{};s=String(s);if(!s)return 0;const g=C();g.save();sf(g,o);let w=g.measureText(s).width;if(o.w&&w>o.w){const a=Array.from(s);while(a.length&&g.measureText(a.join('')+'…').width>o.w)a.pop();s=a.join('')+'…';w=g.measureText(s).width}const X=o.al==='c'?x-w/2:o.al==='r'?x-w:x;g.textAlign='left';if(o.sh){g.fillStyle=o.sh;K.quiet(()=>g.fillText(s,X+1,y+1))}g.fillStyle=o.c||'#000000';g.fillText(s,X,y);if(o.u)g.fillRect(X,y+2,w,1);g.restore();return w};
const CW={},cw=(ch,o)=>{const k=(o.b?'b':'')+(o.z||12)+ch;return CW[k]!=null?CW[k]:CW[k]=K.quiet(()=>tw(ch,o))};
/* ── 도트 그림 ── */
const ico=(n,x,y,s)=>{const im=IM[n];if(!im)return;const g=C(),d=g.getTransform();g.save();g.imageSmoothingEnabled=/^logo|login/.test(n)||Math.hypot(d.a,d.b)*s<im.width*.6;g.imageSmoothingQuality='high';g.drawImage(im,x,y,s,s*im.height/im.width);g.restore()},ic=(n,x,y,s)=>ico('ic-'+n,x,y,s||20),ib=(n,x,y,s)=>ico('ib-'+n,x,y,s||28);
/* 버디빈 이모티콘: 24칸 도트로 구워 두고 씀 */
const BC={},bean=(i,x,y,s,t)=>{const f=Math.floor((((t||0)*.9)%1+1)%1*8),k=i+'_'+f;let c=BC[k];if(!c){c=BC[k]=document.createElement('canvas');c.width=c.height=24;const g=c.getContext('2d',{willReadFrequently:true});K.quiet(()=>BA.bean(g,i,f/8));const d=g.getImageData(0,0,24,24);for(let j=3;j<d.data.length;j+=4)d.data[j]=d.data[j]>105?255:0;g.putImageData(d,0,0)}const g=C();g.save();g.imageSmoothingEnabled=false;g.drawImage(c,x,y,s||24,s||24);g.restore()};
/* (방긋) 처럼 쓰면 이모티콘으로 바뀌는 여러 줄 글 */
const lay=(s,w,o)=>{const R=[];let l={it:[],x:0,h:16};const nl=()=>{R.push(l);l={it:[],x:0,h:16}};String(s).split(/(\([가-힣]{1,6}\)|\n)/).forEach(p=>{if(!p)return;if(p==='\n')return nl();const m=/^\((.+)\)$/.exec(p),i=m?BA.BN.indexOf(m[1]):-1;if(i>=0){if(l.x+26>w)nl();l.it.push(['b',i,l.x+1]);l.x+=26;l.h=26;return}Array.from(p).forEach(ch=>{const q=cw(ch,o);if(l.x+q>w&&l.x>0){nl();if(ch===' ')return}const e=l.it[l.it.length-1];if(e&&e[0]==='c')e[1]+=ch;else l.it.push(['c',ch,l.x]);l.x+=q})});R.push(l);R.H=R.reduce((a,q)=>a+q.h,0);return R},
rich=(s,x,y,w,o)=>{o=o||{};const R=lay(s,w,o);R.forEach(l=>{l.it.forEach(e=>e[0]==='b'?bean(e[1],x+e[2],y+1,24,o.t):tx(e[1],x+e[2],y+(l.h>16?18:12),o));y+=l.h});return R.H};
/* ── 칠하기 ── */
const gv=(y0,y1,st)=>{const g=C().createLinearGradient(0,y0,0,y1);st.forEach((s,i)=>Array.isArray(s)?g.addColorStop(s[0],s[1]):g.addColorStop(i/(st.length-1),s));return g},gh=(x0,x1,st)=>{const g=C().createLinearGradient(x0,0,x1,0);st.forEach((s,i)=>g.addColorStop(i/(st.length-1),s));return g},
box=(x,y,w,h,r,f,s)=>{const g=C();g.beginPath();g.roundRect(x+(s?.5:0),y+(s?.5:0),w-(s?1:0),h-(s?1:0),r||0);if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=1;g.stroke()}},
/* 98 입체 테두리 */
bev=(x,y,w,h,d)=>{const A=d?['#808080','#ffffff','#404040','#d4d0c8']:['#ffffff','#404040','#d4d0c8','#808080'];rr(x,y,w,1,0,A[0]);rr(x,y,1,h,0,A[0]);rr(x,y+h-1,w,1,0,A[1]);rr(x+w-1,y,1,h,0,A[1]);if(!d){rr(x+w-2,y+1,1,h-2,0,A[3]);rr(x+1,y+h-2,w-2,1,0,A[3])}};
/* ── 창 ── o: ic 아이콘, off 비활성, bt 단추(n 최소화, m 최대화, c 닫기), pc 닫기 눌림. fn(B) 안쪽 자리 */
const tbtn=(k,x,off,p)=>{const y=3;if(cls()){rr(x+3,5,16,14,0,'#d4d0c8');bev(x+3,5,16,14,p>.4);const g='#000000';if(k==='n')rr(x+7,14,6,2,0,g);if(k==='m'){rr(x+6.500,7.500,9,8,0,null,g,1);rr(x+6,7,10,2,0,g)}if(k==='c'){line([[x+8,9],[x+14,15]],g,1.600);line([[x+14,9],[x+8,15]],g,1.600)}return}
 G({a:off?.75:1},()=>{const g=C(),q=g.createRadialGradient(x+19,y+19,0,x+19,y+19,25);(k==='c'?['#cc4600','#dc6527','#cd7546','#ffccb2','#ffffff']:['#0054e9','#2263d5','#4479e4','#a3bbec','#ffffff']).forEach((c,i)=>q.addColorStop([0,.55,.7,.9,1][i],c));box(x,y,21,21,3,q);box(x,y,21,21,3,null,'#ffffff');if(p>.05)G({a:.35*p},()=>rr(x,y,21,21,3,'#000000'));if(k==='n')rr(x+5,y+13,8,3,0,'#ffffff');if(k==='m'){rr(x+5.500,y+5.500,10,10,0,null,'#ffffff',1);rr(x+5,y+5,11,3,0,'#ffffff')}if(k==='c'){line([[x+6.500,y+6.500],[x+14.500,y+14.500]],'#ffffff',2);line([[x+14.500,y+6.500],[x+6.500,y+14.500]],'#ffffff',2)}})};
const win=(w,h,ti,o,fn)=>{o=o||{};const off=o.off,bt=o.bt||'nmc';if(cls()){shade(4,2,'rgba(0,0,0,.3)',()=>rr(0,0,w,h,0,'#d4d0c8'));bev(0,0,w,h);rr(3,3,w-6,20,0,gh(3,w-3,o.blink?['#d9772b','#f3c79a']:off?['#808080','#c0c0c0']:['#0a246a','#a6caf0']))}
 else{const R=[7,7,0,0];shade(5,2,'rgba(0,0,0,.35)',()=>box(0,0,w,h,R,off?'#7697e7':'#0a5ae8'));box(0,0,w,h,R,null,off?'#6e8bd8':'#0831d9');box(0,0,w,27,R,o.blink?'#f0953c':off?gv(0,27,['#9db4f0','#7a96df','#7b98e2','#8aa7ee','#6f8cd8']):gv(0,27,[[0,'#0997ff'],[.08,'#0053ee'],[.4,'#0050ee'],[.88,'#0066ff'],[.95,'#005bff'],[.97,'#003dd7'],[1,'#003dd7']]))}
 const bw=bt.length*23+6,c=off?'#d8e4f8':'#ffffff';let x=5;if(o.ic!==0){ic(o.ic||'shoeg',x,cls()?4:4,18);x+=21}tx(ti,x,cls()?17:18,{b:1,c:cls()?(off?'#d4d0c8':'#ffffff'):c,w:w-x-bw-4,sh:off||cls()?null:'#0f1089'});
 Array.from(bt).forEach((k,i)=>tbtn(k,w-26-(bt.length-1-i)*23,off,k==='c'?o.pc||0:k==='n'?o.pn||0:0));
 const B={x:3,y:27,w:w-6,h:h-30};if(cls()){B.y=24;B.h=h-27;rr(B.x,B.y,B.w,B.h,0,'#ece9d8')}else rr(B.x,B.y,B.w,B.h,0,'#ece9d8');clip(B.x,B.y,B.w,B.h,0,()=>fn(B))};
/* 메뉴 줄 [글, 글쇠] */
const mb=(B,L,on)=>{rr(B.x,B.y,B.w,22,0,'#ece9d8');let x=B.x+2;const P=[];L.forEach((q,i)=>{const s=q[0]+'(',a=tw(s),b=tw(q[1]),w=a+b+tw(')')+14,h=on===i;if(h)rr(x,B.y+1,w,20,0,'#316ac5');const c=h?'#ffffff':'#000000';tx(s,x+7,B.y+15,{c});tx(q[1],x+7+a,B.y+15,{c,u:1});tx(')',x+7+a+b,B.y+15,{c});P.push([x,B.y+22]);x+=w});return P};
/* 단추. p 눌림, ic 아이콘 */
const btn=(x,y,s,o)=>{o=o||{};const h=o.h||22,w=o.w||tw(s,o)+(o.k?tw('('+o.k+')'):0)+(o.ic?20:0)+13,p=c01(o.p||0);G({a:o.dis?.5:1},()=>{box(x,y,w,h,2,gv(y,y+h,['#ffffff','#f2fbfb','#cdeaea']),o.st||'#6fa5ad');box(x+1,y+1,w-2,h-2,1,null,'#ffffff');if(p>.02)G({a:.16*p},()=>rr(x,y,w,h,2,'#0b4450'));const q=tw(s,o)+(o.k?tw('('+o.k+')'):0)+(o.ic?(s?21:18):0);let X=x+(w-q)/2;if(o.ic){ic(o.ic,X-1,y+h/2-10);X+=s?21:18}const c=o.c||'#2a5a68';X+=tx(s,X,y+h/2+4.500,{c,b:o.b});if(o.k){X+=tx('(',X,y+h/2+4.500,{c});X+=tx(o.k,X,y+h/2+4.500,{c,u:1});tx(')',X,y+h/2+4.500,{c})}});return w},
/* XP 기본 단추 */
xb=(x,y,w,s,o)=>{o=o||{};if(cls()){rr(x,y,w,22,0,'#d4d0c8');bev(x,y,w,22,(o.p||0)>.4)}else{box(x,y,w,22,3,gv(y,y+22,[[0,'#ffffff'],[.86,'#ecebe5'],[1,'#d8d0c4']]),'#003c74');if(o.p>.02)G({a:.18*c01(o.p)},()=>rr(x,y,w,22,3,'#000000'))}tx(s,x+w/2,y+15,{al:'c'})},
/* 글 칸 */
fld=(x,y,w,h,c)=>{if(cls()&&!c){rr(x,y,w,h,0,'#ffffff');bev(x,y,w,h,1)}else box(x,y,w,h,0,'#ffffff',c||'#7f9db9')},bar=(x,y,t,h,c)=>{if((t*1.100)%1<.6)rr(x,y,1,h||13,0,c||'#000000')};
/* ── 청록 창 틀 ── ic 큰 아이콘, name 글 또는 그리는 함수(x,y,오른쪽 끝), R 오른쪽 글자 단추, ad 맨 밑 한 줄 */
const skin=(B,i,name,R,ad,fn,o)=>{o=o||{};rr(B.x,B.y,B.w,B.h,0,gv(B.y,B.y+B.h,[[0,'#5f9ea3'],[.02,'#8cc6c9'],[.98,'#8cc6c9'],[1,'#6aa9ae']]));const x=B.x+4,y=B.y+3,w=B.w-8;box(x,y+1,w,30,5,'#b9dfe0');box(x,y,w,30,5,gv(y,y+30,[[0,'#ffffff'],[.6,'#ffffff'],[1,'#eef8f8']]),'#5b979d');
 let r=x+w-10;(R||[]).slice().reverse().forEach((s,j)=>{const q=(o.pr||{})[R.length-1-j]||0;const a=tw(s);tx(s,r-a,y+19.500,{c:q>.3?'#e8720c':'#2a6470'});r-=a;if(j<R.length-1){rr(r-7,y+10,1,10,0,'#a9cdd0');r-=14}});let X=x+6;if(i){if(IM['ib-'+i])ib(i,X,y+1),X+=33;else ic(i,X,y+5),X+=25}if(typeof name==='function')name(X,y+19.500,r-8);else tx(name,X,y+19.500,{c:'#1c5460',w:r-X-10});
 const iy=y+34,ih=B.y+B.h-4-iy;box(x,iy,w,ih,5,'#d2efed','#5b979d');box(x+1,iy+1,w-2,ih-2,4,null,'#effafa');const I={x:x+7,y:iy+7,w:w-14,h:ih-14};if(ad){I.h-=26;const ay=I.y+I.h+5;box(I.x,ay,I.w,21,0,'#e8f8f6','#a3cfd0');tx(ad,I.x+9,ay+14.500,{c:'#3f7f8a',w:I.w-18})}fn(I)};
/* 6.0 창 틀(애니쪽지): 왼쪽 위 흰 탭 */
const skinA=(B,i,name,R,fn)=>{rr(B.x,B.y,B.w,B.h,0,'#559aa6');rr(B.x,B.y,B.w,22,0,gv(B.y,B.y+22,['#7eb6c3','#5499a8','#5096a2']));const w=tw(name)+42;box(B.x+3,B.y+2,w,22,[4,4,0,0],'#ffffff');ic(i,B.x+9,B.y+3,19);tx(name,B.x+33,B.y+16);let r=B.x+B.w-6;R.slice().reverse().forEach(s=>{const a=tw(s)+11;r-=a;box(r,B.y+3,a,16,2,gv(B.y+3,B.y+19,['#6fb0bb','#5a9eaa']),'#87b9ba');tx(s,r+5.500,B.y+15,{c:'#f2fbfc'});r-=3});box(B.x,B.y+22,B.w,B.h-22,[0,4,0,0],'#ffffff');fn({x:B.x+4,y:B.y+26,w:B.w-8,h:B.h-30})};
/* 연한 청록 줄 */
const strip=(x,y,w,h,d)=>box(x,y,w,h,3,gv(y,y+h,d?['#c6e4ec','#a2c6d2']:['#c6e9f1','#b8dbe3']),'#badad7');
/* ── 이미지 칸 ── 캐릭터·사진은 사용자가 넣음. o: r 둥글기, c 1이면 잘라 채우기 */
const pic=(k,n,x,y,w,h,o)=>{o=o||{};const im=slot('bd-'+k,n);if(im){if(o.c)return clip(x,y,w,h,o.r||0,()=>cover(im,x,y,w,h));const s=Math.min(w/im.width,h/im.height),a=im.width*s,b=im.height*s;C().drawImage(im,x+(w-a)/2,o.mid?y+(h-b)/2:y+h-b,a,b);return}K.quiet(()=>{if(o.bg!==0)rr(x,y,w,h,o.r||0,o.c?'#e6f3f6':'#f4fafb');const s=Math.min(o.z||34,w*.72,h*.72);G({a:.6},()=>ic(o.i||(o.c?'img':'avatar'),x+(w-s)/2,y+(h-s)/2,s))})},
avc=(k,n,x,y,w,h)=>{box(x,y,w,h,3,'#ffffff','#8fbfc3');box(x+2,y+2,w-4,h-4,1,null,'#d5e6e6');pic(k,n,x+5,y+5,w-10,h-10)};
/* 세로 스크롤바. p 0~1 자리, f 보이는 비율 */
const sbar=(x,y,h,p,f)=>{const c=cls();rr(x,y,16,h,0,c?'#ebe8e2':'#f3f1ec');const b=(yy,hh)=>{if(c){rr(x,yy,16,hh,0,'#d4d0c8');bev(x,yy,16,hh)}else box(x+.5,yy,15,hh,3,gh(x,x+16,['#d2defd','#bacbf9']),'#98b0ee')};b(y,16);b(y+h-16,16);line([[x+5,y+9.500],[x+8,y+6.500],[x+11,y+9.500]],c?'#000000':'#4d6185',1.800);line([[x+5,y+h-9.500],[x+8,y+h-6.500],[x+11,y+h-9.500]],c?'#000000':'#4d6185',1.800);if(f<1){const H=h-32,z=Math.max(18,H*f);b(y+16+(H-z)*c01(p),z)}};
/* 목록 줄 */
const lrow=(x,y,w,s,o)=>{o=o||{};if(o.on)rr(x,y,w,20,0,'#316ac5');let X=x+5;if(o.ic){ic(o.ic,X-1,y);X+=23}tx(s,X,y+14,{c:o.on?'#ffffff':o.c,b:o.b,w:x+w-X-4})};
/* ── 오른쪽 클릭·상태 메뉴 ── L [글, 아이콘|1 체크, 하위] 또는 '-'. at 가리킨 줄 */
const menu=(x,y,L,at,o)=>{o=o||{};const w=o.w||Math.max(...L.map(q=>q==='-'?0:tw(q[0])))+50,h=L.reduce((a,q)=>a+(q==='-'?7:22),0)+4;shade(3,2,'rgba(0,0,0,.4)',()=>rr(x,y,w,h,0,'#ffffff'));box(x,y,w,h,0,'#ffffff','#aca899');let Y=y+2;const P=[];L.forEach((q,i)=>{if(q==='-'){rr(x+4,Y+3,w-8,1,0,'#aca899');Y+=7;P.push(null);return}const on=at===i;if(on)rr(x+2,Y,w-4,22,0,'#316ac5');if(q[1]===1)tx('✓',x+8,Y+15,{c:on?'#ffffff':'#000000'});else if(q[1])ic(q[1],x+4,Y+1);tx(q[0],x+27,Y+15,{c:on?'#ffffff':'#000000'});if(q[2])tx('▶',x+w-16,Y+14,{z:9,c:on?'#ffffff':'#000000'});P.push([x+30,Y+13]);Y+=22});return P};
/* ── 알림 풍선 ── 188×86 */
const TW=224,TT=88,toast=(x,y,i,ti,k,kn,who,s,t)=>{shade(4,2,'rgba(0,0,0,.3)',()=>box(x,y,TW,TT,3,'#ffffff'));box(x,y,TW,TT,3,'#f4fbfb','#4a8f98');box(x+1,y+1,TW-2,22,[2,2,0,0],gv(y,y+23,['#7eb6c3','#5499a8']));ic(i,x+5,y+2);tx(ti,x+28,y+16,{c:'#ffffff',b:1,w:TW-52});tx('✕',x+TW-16,y+16,{c:'#e4f6f7'});box(x+8,y+31,46,48,0,'#ffffff','#a3cfd0');pic(k,kn,x+10,y+33,42,44);tx(who,x+62,y+46,{b:1,w:TW-70});lay(s,TW-70,{}).slice(0,2).forEach((l,j)=>l.it.forEach(e=>e[0]==='b'?bean(e[1],x+62+e[2],y+50+j*16,20,t):tx(e[1],x+62+e[2],y+63+j*15,{c:'#3c5a62'})))};
/* 물음·안내 창. i os-info os-ask os-warn os-err */
const msgbox=(w,h,ti,i,s,B0,o)=>win(w,h,ti,Object.assign({bt:'c'},o),B=>{rr(B.x,B.y,B.w,B.h,0,cls()?'#d4d0c8':'#ece9d8');ic(i,B.x+14,B.y+18,34);const R=lay(s,B.w-78,{});let y=B.y+18+Math.max(0,(34-R.H)/2);R.forEach(l=>{l.it.forEach(e=>e[0]==='c'&&tx(e[1],B.x+60+e[2],y+12));y+=16});const n=B0.length,x0=B.x+(B.w-n*74+6)/2;B0.forEach((b,j)=>xb(x0+j*74,B.y+B.h-34,68,b,{p:((o||{}).pb||{})[j]||0}))});
/* ── 시간 ── 창 열림·닫힘 */
const show=(t,a,w,h,fn,b,ex)=>{const n=opt('op')==='n',k=n?(t>=a?1:0):S(t,a,.3,.74),e=b!=null?E(t,b,.16):0;if(k<=.002||e>=.999)return;G({a:c01(k*2)*(1-e),s:(.86+.14*k)*(1-.05*e),x:w/2,y:h/2},fn)},pr=(t,a)=>K.press(t,a,.12);
/* 한글을 자모부터 치는 모습. a부터 d초 동안 s를 침 */
const LJ='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ',ste=s=>{const r=[''];let p='';Array.from(s).forEach(ch=>{const c=ch.charCodeAt(0)-44032;if(c>=0&&c<11172){r.push(p+LJ[Math.floor(c/588)]);if(c%28)r.push(p+String.fromCharCode(44032+c-c%28))}p+=ch;r.push(p)});return r},ty=(t,a,d,s)=>{const r=ste(s);return r[Math.round(c01((t-a)/d)*(r.length-1))]};
/* 마우스 화살표. P [[시각,x,y,누름]] 시각에 그 자리에 도착 */
const arrow=(x,y,k)=>{G({s:1-.1*c01(k),x,y},()=>{const g=C();g.save();g.translate(x,y);g.beginPath();[[0,0],[0,16.500],[3.800,13],[6.300,19],[9,17.900],[6.500,12],[11.600,12]].forEach((q,i)=>g[i?'lineTo':'moveTo'](q[0],q[1]));g.closePath();g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=2*g.getTransform().a;g.shadowOffsetY=1.500*g.getTransform().a;K.quiet(()=>{g.fillStyle='#fff';g.fill();g.shadowColor='transparent';g.strokeStyle='#000';g.lineWidth=1;g.lineJoin='round';g.stroke()});g.restore()})};
K.DESK=9;K.ptr=arrow;const mouse=(t,P)=>{if(opt('mc')!=='n')K.mouse(t,P,arrow,.55,pr)};
/* 진행 막대 */
const prog=(x,y,w,k)=>{box(x,y,w,15,3,'#ffffff','#686868');const n=Math.floor((w-4)/10*c01(k)+.001);for(let i=0;i<n;i++)rr(x+3+i*10,y+3,8,9,0,gv(y+3,y+12,['#acedad','#2fc93a','#7ff087']))};
/* ── 사람 ── [아이디, 대화명, 상태, 그룹]. 이름은 쓰는 순간에만 T로 등록해서 수정 목록에 안 보이는 친구가 안 나옴 */
const FL=[['mr.버디','매일매일 부츠 신고 뛰어요','on',0],['★은하별★','오늘 야자 째고 싶다','on',0],['Orㄱi공쥬','♡행복하자 우리♡','on',0],['xX까만별Xx','건들지마라...','busy',0],['토토로사랑','','off',0],['바람의파이터','축구하러 갈사람','on',1],['Oi달빛소년iO','시험기간 ㅠㅠ','study',1],['솜사탕ㅎㅎ','이쁜말만 하기','away',1],['얼음왕자v','폰 바꿨음 번호 물어봐','off',1],['딸기우유♥','수학숙제 보여줄사람','on',2],['꼬마마법사','ㅂrㅂr2','off',2],['비타민C','','off',2]],FR=()=>FL.map(q=>{const o=[,,q[2],q[3]];[0,1].forEach(k=>Object.defineProperty(o,k,{get:()=>q[k]&&T(q[k])}));return o}),GR=()=>[T('내친구'),T('우리반'),T('학원')],ME=()=>{const q=[T('☆버디짱☆'),T('방학이 최고야~~♬')],m=K.st&&K.st.in.main;if(m&&m.nick!=null)q[1]=m.nick;return q},SN={on:'접속',away:'자리비움',busy:'다른용무중',call:'통화중',study:'공부중',eat:'식사중',lack:'애정결핍',boy:'남친구함',girl:'여친구함',off:'비접속'},WHO=seg('who','대화 상대',[['','솜사탕ㅎㅎ'],['1','★은하별★'],['2','Orㄱi공쥬'],['5','바람의파이터'],['9','딸기우유♥']]),who=()=>+(opt('who')||7),AK=i=>['av-'+i,i==='me'?'내 아바타 이미지':'친구 이미지 ('+FR()[i][0]+')'];
/* 그림과 글꼴을 먼저 받음 */
const ready=L=>Promise.all(L.map(n=>new Promise(r=>{const i=new Image;i.onload=()=>{IM[n]=i;r()};i.onerror=r;i.src='img/'+n+(n==='login'?'.jpg':'.png?9')})).concat(['12px','700 12px'].map(f=>document.fonts.load(f+' Galmuri11','가').catch(()=>{})))).then(()=>{});
/* ── 이어 붙일 때의 창 상태 ── K.st={in:{창:앞 칸이 남긴 상태}, first:{창:이 칸의 처음 상태}, last, rec}. seq.js 가 칸마다 넣어 줌. 혼자 재생할 때는 없음.
   이 칸이 아직 바꾸지 않은 값은 앞 칸이 남긴 값을 쓰고, 바꾼 순간부터 이 칸의 값을 씀. key 가 다르면(다른 상대) 이어받지 않음 */
K.keep={open:{'bd-login-open':'login','bd-talk-open':'talk','bd-main-open':''},shut:{'bd-talk-close':'talk'}};
const cp=v=>v===undefined?v:JSON.parse(JSON.stringify(v)),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),seen=m=>m&&(m.k==null||m.k>.5),
hold=(name,s,F,key)=>{const R=K.st;if(!R)return s;key=key||'';const c=o=>{const q={key};F.forEach(k=>q[k]=cp(o[k]));return q},f=R.first[name]||c(s),I=R.in[name],o=Object.assign({},s);if(R.rec)R.first[name]=f;
 if(I&&I.key===key)F.forEach(k=>{const v=I[k],a=s[k],b=f[k];if(v==null)return;
  if(k==='L'){o.L=v.concat((a||[]).filter((m,i)=>!seen((b||[])[i])));return}
  if(k==='nw'||k==='sec'){o[k]=v+(a||0)-(b||0);return}
  if(k==='st'||k==='ck'){const z=k==='ck'?v.slice():Object.assign({},v);Object.keys(a||{}).forEach(i=>{if(!(i in v)||!eq(a[i],(b||{})[i]))z[i]=a[i]});o[k]=z;return}
  if(eq(a,b))o[k]=v});
 if(R.rec){const q=c(o);if(F.includes('L'))q.L=(q.L||[]).filter(seen).map(m=>{m.k=1;return m}).slice(-14);R.last[name]=q}return o};
window.BD={hold,O,lerp,clamp,c01,S,E,T,G,clip,rr,cir,line,shade,C,IM,opt,seg,cls,TH,MC,OP,V,tw,tx,ico,ic,ib,bean,lay,rich,gv,gh,box,bev,win,mb,btn,xb,fld,bar,skin,skinA,strip,pic,avc,sbar,lrow,menu,toast,TW,TT,msgbox,show,pr,ty,mouse,prog,FR,GR,ME,SN,WHO,who,AK,ready};
})();

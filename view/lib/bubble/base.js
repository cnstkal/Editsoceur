/* 버블 모션 공통: 로고, 하트 막대, 대화방 조각. 언제나 밝은 화면. 사진·아이콘·단추는 fromm/base.js(FO)를 같이 쓰고 그 다음에 불러옴. 화면 기준은 앱스토어 공식 화면 */
(function(){
const {O,lerp,E,S,T,G,clip,rr,cir,grad,tw,wrap}=K,I=IG,{c01,opt,lb,lp,lt,lu,cut,tl,tm}=I,X=FO,{q,av,ph,vid,tr,hom,pr,ib,AP}=X,C=()=>K.c(),W='#fff',PU='#9d86e0',TX='#1c1b20',SB='#9a99a3',LV='#ece6fb';
K.FOLD=['','01_Start_List','02_Chat','03_Media','04_Anniversary','05_Ticket','06_Alert_Setting','07_Assets'];
const NM=['','start-','chat-','media-','day-','ticket-','etc-'],lt0=f=>(t,w,h)=>{const d=O.dark;O.dark=false;try{f(t,w,h)}finally{O.dark=d}},
 V=(f,id,n,d,sp,rl,fn,o)=>I.V(f,'bu-'+NM[f]+id,n,d,sp,rl,lt0(t=>{K.bc=null;fn(t);I.bar(K.bc||'#000')}),o||{}),F=(id,n,box,d,sp,fn,o)=>I.F(7,'bu-asset-'+id,n,box,d,sp+'|빈 자리|부품',3,lt0(fn),Object.assign({ly:0},o));
const P={},p2=d=>P[d]||(P[d]=new Path2D(d)),fill=(d,x,y,z,c)=>{const g=C();g.save();g.translate(x,y);g.scale(z,z);g.fillStyle=c;g.fill(p2(d),'evenodd');g.restore()},
 /* 글자 로고: x 가운데, y 가운데, h 높이, k 왼쪽부터 드러난 정도 */
 logo=(n,x,y,h,c,k)=>{const w=(n==='the'?334.7:215.5)*h/60,u=k==null?1:c01(k);if(u<=0)return;clip(x-w/2-4,y-h/2-6,(w+8)*u,h+12,0,()=>fill(n==='the'?BA.THE:BA.BUB,x-w/2,y-h/2,h/60,c||'#000'))},
 app=(x,y,s)=>{const x0=x-s/2,y0=y-s/2,z=s/780;lb(()=>{rr(x0,y0,s,s,s*.226,grad(x0,y0,x0+s*.6,y0+s,['#2b2b2b','#12121b','#332d50']));K.quiet(()=>{fill(BA.SIDE,x0,y0,z,grad(170,150,480,600,['#fcf9d0','#f3f1f0','#d5cdea']));fill(BA.FACE,x0,y0,z,grad(230,160,620,630,['#e6e6e4','#d9d8e0','#b9add6']));fill(BA.STAR,x0,y0,z,'#171622')})})},
 ht=(x,y,s)=>K.quiet(()=>q('heart',x,y,s,grad(20,3,5,20,['#f8c08e','#ee6f78']))),RG=(x,y,r)=>grad(x-r,y-r,x+r,y+r,['#a78fe6','#c9b3cf','#e6e0ad']),
 ring=(i,x,y,r)=>{lb(()=>{cir(x,y,r+3.500,RG(x,y,r));cir(x,y,r+1.800,W)});av(i,x,y,r)},bdg=(x,y)=>{lb(()=>rr(x,y-11,46,15,7.500,grad(x,0,x+46,0,['#9a80e2','#b7a5cf','#dcd8b8'])));tm('ARTIST',x+23,y,9.500,800,W)},
 /* bubble ♥ + N */
 dbar=(x,y,n,o)=>{o=o||{};const z=o.z||1,c=o.c||'#000',s='+ '+n,w=54*z+8*z+18*z+6*z+tw(s,14.500*z,700),x0=x-w/2;lu(()=>{logo('bub',x0+27*z,y,15*z,c);G({s:o.k||1,x:x0+71*z,y},()=>ht(x0+71*z,y,18*z))});tl(s,x0+86*z,y+5.200*z,14.500*z,700,c)};
const AR=()=>FA.N.map((e,i)=>[T(e[0]),T(e[1]),['100','234','8'][i]&&T(['100','234','8'][i])]),MY=()=>T('진'),SAY=(s)=>BA.say(MY(),s),BGS=[['#dbd6ec','#e4e3eb','#eeeeee'],['#ffffff','#ffffff'],['#ffd9c7','#f7c3d3','#c9b6e8'],['#d5f0e6','#e8f5ee'],['#cfe2f7','#eaf2fb'],['#2f2b45','#4b4468']],BGN=()=>[T('기본'),T('흰색'),T('노을'),T('민트'),T('하늘'),T('밤')];
const head=(s,o)=>{o=o||{};ib('lt',30,80,25,{p:o.pb});tm(s,196.500,86,18,600,TX);if(o.r)tr(o.r,376,86,15,400,TX)},bg=c=>lb(()=>rr(-2,-2,397,860,0,c||W)),btn=(x,y,w,h,s,o)=>X.btn(x,y,w,h,s,Object.assign({bg:PU},o));
/* ── 대화 한 줄: {me, x 글 | p 사진 | v 영상 | d 음성 초 | e 이모티콘, k 나온 정도, tm, f 묶음 첫 줄, tr 번역글, tk 번역 열린 정도, day} ── */
const Z=15.500,BW=222,L0=(s)=>s.split('\n').reduce((a,l)=>a.concat(wrap(l,BW,Z,400)),[]),thh=m=>m.tr&&m.tk>0?(L0(m.tr).length*22+19)*c01(m.tk):0,szh=m=>m.day?46:m.p!=null?m.h||162:m.v?m.h||250:m.d?48:m.e?108:L0(m.x).length*22+20+thh(m)+(m.q?24:0),gap=m=>m.day?4:m.f?(m.me?16:42):7,
 corner=(x,y,w,h,r,c,a,b)=>{const g=C();g.beginPath();g.roundRect(x,y,w,h,[a?0:r,r,b?0:r,r]);g.fillStyle=c;g.fill()},
 stick=(e,x,y,k)=>lt(()=>G({r:Math.sin(k*9)*.08*(1-c01(k-.4)),x:x+48,y:y+54},()=>K.text?K.text(e,x+48,y+88,92,'center'):tm(e,x+48,y+88,92,400,TX))),
 bub=(m,x,y)=>{const me=m.me,ls=L0(m.x),t=m.tr&&m.tk>0?L0(m.tr):[],h=szh(m),w=Math.max(...ls.map(l=>tw(l,Z,400)),...t.map(l=>tw(l,Z,400)),m.q?tw(cut(m.q,170,13,400),13,400)+10:0)+30,x0=me?x-w:x,qo=m.q?24:0;lb(()=>corner(x0,y,w,h,16,me?PU:W,!me&&m.f,me));if(m.q){lu(()=>rr(x0+15,y+11,2,16,1,me?W:PU));tl(cut(m.q,170,13,400),x0+24,y+24,13,400,me?'rgba(255,255,255,.8)':'#8f8f97')}ls.forEach((l,i)=>tl(l,x0+15,y+25.500+qo+i*22,Z,400,me?W:'#111'));if(t.length)clip(x0,y,w,h,0,()=>{const Y=y+ls.length*22+20+qo;lu(()=>{const g=C();g.save();g.setLineDash([5,4]);g.strokeStyle='#d5d3e0';g.lineWidth=1.500;g.beginPath();g.moveTo(x0,Y);g.lineTo(x0+w,Y);g.stroke();g.restore()});G({a:c01(m.tk*1.400-.4)},()=>t.forEach((l,i)=>tl(l,x0+15,Y+24+i*22,Z,400,PU)))});return w},
 voice=(m,x,y)=>{lb(()=>corner(x,y,212,48,16,W,m.f));lu(()=>{cir(x+27,y+24,17,PU);q(m.u>0&&m.u<1?'pause':'play',x+27,y+24,16,W);for(let i=0;i<22;i++){const h=5+15*Math.abs(Math.sin(i*1.700+2));rr(x+54+i*4.500,y+24-h/2,2.500,h,1.200,i/22<(m.u||0)?PU:'#cfcfd9')}});const s=Math.round(m.d*(m.u>0&&m.u<1?1-m.u:1));tl('0:'+String(s).padStart(2,'0'),x+162,y+28.500,12.500,400,'#8f8f97')},
 trb=(x,y,on,p)=>lu(()=>G({s:1-.15*(p||0),x,y},()=>{cir(x,y,12,on?PU:'#c6c5cd');q('tr',x,y,17,W,1.900)}));
window.BU={W,PU,TX,SB,LV,V,F,logo,app,ht,ring,bdg,dbar,AR,MY,SAY,BGS,BGN,head,bg,btn,szh,gap,bub,voice,stick,trb,corner,p2,fill};
})();

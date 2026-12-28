/* 옛 PC 화면 모션 공용(야후코리아·천리안): 익스플로러 창, 마우스, 도트 글자, 링크·제목 줄. 글꼴은 Galmuri11(K.FT) */
(function(){
const {lerp,E,S,G,rr,cir,line,tw,clip,cover,press}=K,I=IG,{c01,lb,lp,lu,tl,tm,opt}=I,Z={};K.FT='Galmuri11';window.RMO=Z;
const T=Z.T=s=>K.T(s),Pw=Z.W=1000,Ph=Z.H=720;
/* SVG 글을 그림으로 떠 둠 */
const SV={},sv=Z.svg=(k,s,w,h)=>{if(!SV[k]){const i=new Image();s=s.replace(/class="[^"]*"/g,'').replace(/^<svg /,`<svg ${/xmlns=/.test(s)?'':'xmlns="http://www.w3.org/2000/svg" '}`);const a=/width="([\d.]+)"/.exec(s),b=/height="([\d.]+)"/.exec(s);if(a&&+a[1]<200)s=s.replace(a[0],`width="${a[1]*4}"`).replace(b[0],`height="${b[1]*4}"`);i.src='data:image/svg+xml,'+encodeURIComponent(s);SV[k]=i}return SV[k]};
Z.put=(k,x,y,w,h)=>{const i=SV[k];if(i&&i.width)lu(()=>K.c().drawImage(i,x,y,w,h))};Object.keys(IE.G).forEach(k=>sv('ie_'+k,IE.ic(k,24)));const g=(k,x,y,z)=>Z.put('ie_'+k,x,y,z,z);
const im=Z.im=(k,l,x,y,w,h)=>{const m=K.slot('rm-'+k,l||'사진')||MM.IM['rm-'+k];lp(()=>clip(x,y,w,h,0,()=>{rr(x,y,w,h,0,'#e4e4e4');if(m)cover(m,x,y,w,h)}))};Z.load=o=>MM.load(Object.fromEntries(Object.keys(o).map(k=>['rm-'+k,o[k]])));
const bx=Z.bx=(x,y,w,h,f,s,lw)=>lb(()=>rr(x,y,w,h,0,f,s,lw||1)),q=Z.q=(s,x,y,z,w,c,a,m)=>K.quiet(()=>tl(s,x,y,z||13,w||400,c||'#000',a,m));
/* 밑줄 링크 */
Z.lk=(s,x,y,z,w,c,m)=>{s=T(s);z=z||13;if(m)s=I.cut(s,m,z,w||400);tl(s,x,y,z,w||400,c||'#00c');const W=tw(s,z,w||400);lu(()=>rr(x,y+2.5,W,1,0,c||'#00c'));return W};
/* 튀어나온 회색 단추(98) / 납작한 단추(xp) */
const edge=Z.edge=(x,y,w,h,dn)=>lb(()=>{rr(x,y,w,h,0,dn?'#808080':'#fff');rr(x+1,y+1,w-1,h-1,0,dn?'#fff':'#404040');rr(x+1,y+1,w-2,h-2,0,dn?'#c0c0c0':'#a0a0a0');rr(x+1,y+1,w-3,h-3,0,'#c0c0c0')});
Z.btn=(s,x,y,w,h,p,o)=>{o=o||{};if(o.n)edge(x,y,w,h,p>.4);else lb(()=>rr(x,y,w,h,2,p>.4?'#d8d4c4':o.f||'#f4f3ee',o.s||'#003c74',1));K.quiet(()=>tl(s,x+w/2+(p>.4?1:0),y+h/2+5+(p>.4?1:0),13,o.w||400,o.c||'#000','center'))};
Z.inp=(s,x,y,w,h,car,t)=>{lb(()=>rr(x,y,w,h,0,'#fff','#7f9db9',1));if(s)tl(s,x+6,y+h/2+5,13,400,'#000');if(car&&t%1<.55)lu(()=>rr(x+8+(s?tw(s,13,400):0),y+5,1,h-10,0,'#000'))};
Z.type=(s,t,a,d)=>s.slice(0,Math.floor(c01((t-a)/d)*s.length+.001));
/* 창. o: n98, t 제목, u 주소, ld 불러온 만큼 0~1, pb 누른 단추 이름, pk 누름, m 상태 글, sy 스크롤 0~1, un 주소 입력 중 */
const MN=['파일(F)','편집(E)','보기(V)','즐겨찾기(A)','도구(T)','도움말(H)'],TB=[['back','뒤로','뒤로'],['fwd','','앞으로'],['stop','','멈춤'],['re','','새로고침'],['home','','시작'],0,['srch','검색','검색'],['fav','즐겨찾기','즐겨찾기'],['hist','','목록보기'],0,['mail','','메일'],['prn','','인쇄']];
Z.top=o=>o.n98?112:113;Z.bot=24;
Z.win=(o,fn)=>{const n=o.n98,X=0,ph=o.h||Ph,ld=o.ld==null?1:o.ld,H=Z.top(o),gr='#c0c0c0',F=n?gr:'#ece9d8',R=n?0:7;lb(()=>K.shade(26,10,'rgba(10,20,60,.35)',()=>rr(0,0,Pw,ph,R,F)));clip(0,0,Pw,ph+4,R,()=>{
 lb(()=>{rr(0,0,Pw,ph+4,0,n?gr:'#0831d9');if(n){edge(0,0,Pw,ph);const g=K.c().createLinearGradient(0,0,Pw,0);g.addColorStop(0,'#000080');g.addColorStop(1,'#1084d0');rr(3,3,Pw-6,22,0,g)}else{const g=K.c().createLinearGradient(0,0,0,29);[[0,'#0997ff'],[.09,'#0053ee'],[.4,'#0050ee'],[.88,'#0066ff'],[1,'#003dd7']].forEach(q=>g.addColorStop(...q));rr(0,0,Pw,29,0,g);rr(3,29,Pw-6,ph-32,0,F)}});
 const ty=n?0:3;lu(()=>{g('ie',7,ty+5,17);const y=n?6:5,z=n?17:20;[0,1,2].forEach(i=>{const x=Pw-7-(3-i)*(z+2)+(n&&i<2?0:2);if(n)edge(x,y,z,z-1);else rr(x,y,z,z,3,i===2?'#e04b28':'#2663e0','#fff',1);const c=n?'#000':'#fff',m=z/2;if(!i)rr(x+4,y+z-7,m-1,2.5,0,c);else if(i===1){rr(x+4,y+4,z-9,z-10,0,null,c,1.3);rr(x+4,y+4,z-9,2,0,c)}else{line([[x+5,y+4.5],[x+z-5,y+z-5.5]],c,2);line([[x+z-5,y+4.5],[x+5,y+z-5.5]],c,2)}})});q((o.t||'')+' - Microsoft Internet Explorer',29,ty+19,13,700,'#fff');
 const my=n?27:30;let x=10;MN.forEach(s=>{q(s,x,my+15,13);x+=tw(s,13,400)+16});lb(()=>{rr(3,my+22,Pw-6,1,0,n?'#808080':'#d0ccb8');rr(Pw-44,my,40,21,0,n?'#000':'#fff')});G({r:ld<1?ld*900:0,x:Pw-24,y:my+10.5},()=>g('ie',Pw-33,my+2,18));
 const by=my+24,bh=n?38:34;x=6;TB.forEach(b=>{if(!b){lb(()=>rr(x+3,by+4,1,bh-8,0,n?'#808080':'#c5c2b2'));x+=9;return}const lb2=n?b[2]:b[1],w=n?58:lb2?tw(lb2,13,400)+38:32,on=o.pb===b[0]?o.pk||0:0,off=(b[0]==='fwd'&&!o.fw)||(b[0]==='back'&&o.nb)||(b[0]==='stop'&&ld>=1);if(on>.05)n?edge(x,by,w,bh-2,1):lb(()=>rr(x,by+1,w,bh-4,0,'#dcd9c8','#b0ad9c',1));G({a:off?.38:1},()=>{if(n){g(b[0],x+w/2-10,by+2,19);K.quiet(()=>tl(lb2,x+w/2,by+34,12,400,'#000','center'))}else{g(b[0],x+4,by+4,24);if(lb2)q(lb2,x+32,by+21,13)}});x+=w+(n?0:2)});lb(()=>rr(3,by+bh,Pw-6,1,0,n?'#808080':'#d0ccb8'));
 const ay=by+bh+2;q('주소(D)',9,ay+15,13,400,n?'#000':'#7a7664');lb(()=>rr(60,ay,Pw-130,20,0,'#fff',n?'#808080':'#7f9db9',1));g('ie',63,ay+2,16);K.quiet(()=>tl(o.u||'http://',84,ay+15,13,400,'#000','left',Pw-200));lb(()=>rr(Pw-89,ay+2,17,16,0,n?gr:'#c8d6fb','#8fa5c8',1));lu(()=>line([[Pw-84,ay+8],[Pw-80.5,ay+12],[Pw-77,ay+8]],'#224',1.5));g('go',Pw-64,ay+1,18);q('이동',Pw-41,ay+15,13);
 const vh=ph-H-Z.bot-3;lb(()=>rr(3,H,Pw-6,vh,0,'#fff'));clip(3,H,Pw-23,vh,0,()=>G({dy:H,dx:3},fn));
 lb(()=>{const a=Pw-20,sb=n?gr:'#f3f2ea';rr(a,H,17,vh,0,n?'#dfdfdf':sb);if(n){edge(a,H,17,17);edge(a,H+vh-17,17,17)}else{rr(a+.5,H+.5,16,16,2,'#c8d6fb','#9eb5e8',1);rr(a+.5,H+vh-16.5,16,16,2,'#c8d6fb','#9eb5e8',1)}const th=vh*.36,ty=H+18+(vh-36-th)*c01(o.sy||0);n?edge(a,ty,17,th):rr(a+.5,ty,16,th,2,'#c8d6fb','#9eb5e8',1)});lu(()=>{const a=Pw-11.5;line([[a-3.5,H+10],[a,H+6.5],[a+3.5,H+10]],'#224',1.6);line([[a-3.5,H+vh-10],[a,H+vh-6.5],[a+3.5,H+vh-10]],'#224',1.6)});
 const sy=ph-Z.bot-2;lb(()=>rr(3,sy,Pw-6,Z.bot-1,0,F));q(o.m||(ld<1?(o.u||'')+' 여는 중...':'완료'),10,sy+16,13);lb(()=>{rr(Pw-300,sy+4,120,14,0,n?gr:'#fff','#9d9a88',1);if(ld<1)for(let i=0;i<Math.ceil(ld*14);i++)rr(Pw-298+i*8.3,sy+6,6.5,10,0,n?'#000080':'#35c435')});q(o.net||'인터넷',Pw-80,sy+16,13)})};
/* 98 모양 작은 창 */
Z.dlg=(n,t,x,y,w,h,fn,k)=>{k=k==null?1:k;if(k<=0)return;G({a:k>=.5?1:0},()=>{if(n)edge(x,y,w,h);else{lb(()=>K.shade(16,6,'rgba(0,0,0,.35)',()=>rr(x,y,w,h,4,'#0a4be0')));lb(()=>rr(x+3,y+27,w-6,h-30,0,'#ece9d8'))}lb(()=>{if(n){const g=K.c().createLinearGradient(x,0,x+w,0);g.addColorStop(0,'#000080');g.addColorStop(1,'#1084d0');rr(x+3,y+3,w-6,21,0,g)}});q(t,x+10,y+18,13,700,'#fff');const c=x+w-22;if(n)edge(c,y+5,17,16);else lb(()=>rr(c-1,y+4,18,18,3,'#e04b28','#fff',1));lu(()=>{const c1=n?'#000':'#fff';line([[c+4,y+9],[c+12,y+17]],c1,2);line([[c+12,y+9],[c+4,y+17]],c1,2)});G({dx:x,dy:y+28},fn)})};
/* 옛 흰 화살표 */
const arrow=Z.arrow=(x,y,k)=>lu(()=>K.quiet(()=>{const g=K.c();g.save();g.translate(x,y);g.scale(1.25,1.25);const P=[[0,0],[0,16],[1,16],[4,13],[5,13],[7,18],[9,18],[9,17],[7,12],[11,12],[11,11]];g.beginPath();P.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fillStyle='#fff';g.fill();g.lineWidth=1.2;g.strokeStyle='#000';g.stroke();g.restore()}));
Z.mouse=(t,p)=>{if(opt('mc')!=='n')K.mouse(t,p,arrow,.6,press)};K.WIN=[20,14,Pw,Ph,0];K.ptr=arrow;
Z.V=(f,id,n,d,sp,rl,fn,o)=>{o=o||{};I.F(f,id,n,[Pw+40,Ph+40],d,sp,rl,t=>G({dx:20,dy:14},()=>fn(t)),{...o,ly:0,opts:[...(o.opts||[]),{k:'mc',n:'마우스 화살표',type:'seg',v:'',l:[['','보이기'],['n','숨기기']]}]})};
/* 스크롤 한 번씩 툭툭 */
Z.step=(t,a,n,d)=>Math.min(n,Math.max(0,Math.floor((t-a)/d)+1));
})();

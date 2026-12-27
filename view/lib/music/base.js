/* 음악 앱 전체 화면용 공통 부품: 곡, 표지, 배경 색, 재생 화면, 탭 막대, 미니 플레이어, 목록.
   재생 화면의 자리는 Apple 설명서(iOS 26)의 '대기 목록' 그림에서 잰 값 */
(function(){
const {O,clamp,lerp,E,S,IO,L,T,G,slot,cover,clip,rr,cir,line,grad,shade,txt,tw,ic,press}=K,{mid,check}=FID,{plate,ink,sub}=PH,{sep}=MP,{W,Z,c01,opt,lu,seg,cut,fit,scr,q}=SF,{pp,skip,tm}=MU0,C=()=>K.c(),PI=Math.PI,PK='#fa2d48';
K.FOLD=['','01_Player','02_Lyrics_Queue','03_Mini_LockScreen','04_Library_Share','05_Basic','06_Mini_Player','07_Full_Player','08_Album_Art','09_Lyrics','10_Queue','11_Library','12_Search','13_Audio','14_Menus','15_Status'];
const la=f=>{const v=opt('ly');if(!v||v==='art')f()},LY={k:'ly',n:'저장할 레이어',type:'seg',v:'',l:[['','전체'],['art','표지·배경만'],['ui','글자·버튼만']]};
/* 화면 바탕: '글자·버튼만' 저장할 때는 아래 화면의 글자가 비치지 않게 지운다 */
const cov=f=>{if(opt('ly')==='ui'){const g=C();g.save();g.globalCompositeOperation='destination-out';g.fillStyle='#000';g.fillRect(-2,-2,397,860);g.restore()}else la(f)},pgl=()=>cov(page);
/* 작은 영역 모션 F, 휴대폰 화면 모션 V */
const F=(f,id,n,box,d,sp,rl,fn,o)=>SF.F(f,id,n,box,d,sp,rl,fn,Object.assign({},o,{ly:0}));
const V=(f,id,n,d,sp,rl,fn,o)=>{o=o||{};F(f,id,n,Z,d,sp,rl,t=>{SF.setDK(0);bc.v=0;scr(()=>fn(t),SCR)},Object.assign({},o,{opts:(o.opts||[]).concat([LY])}))};const bc={v:0},SCR={get bar(){return bc.v==='none'?0:bc.v||undefined}};
/* ── 아이콘 ── */
const I=(f)=>(x,y,s,c)=>{const g=C();g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=g.strokeStyle=c;g.lineCap=g.lineJoin='round';g.lineWidth=.08;f(g);g.restore()},ln=(g,a)=>{g.beginPath();a.forEach((p,i)=>g[i?(p.length>4?'bezierCurveTo':p.length>2?'quadraticCurveTo':'lineTo'):'moveTo'](...p))},st=(g,a)=>{ln(g,a);g.stroke()},tri=(g,x,y,r)=>{g.beginPath();g.moveTo(x-r*.8,y-r);g.lineTo(x+r,y);g.lineTo(x-r*.8,y+r);g.closePath();g.fill()};
const star=(g,r)=>{g.beginPath();for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,R=i%2?r*.46:r;g[i?'lineTo':'moveTo'](Math.cos(a)*R,.03+Math.sin(a)*R)}g.closePath()};
const X={
star:I(g=>{star(g,.42);g.stroke()}),starf:I(g=>{star(g,.42);g.fill();g.stroke()}),staro:I(g=>{star(g,.42);g.stroke();st(g,[[-.38,-.38],[.38,.38]])}),
house:I(g=>{ln(g,[[-.44,-.02],[0,-.42],[.44,-.02],[.32,-.02],[.32,.4],[.1,.4],[.1,.14],[-.1,.14],[-.1,.4],[-.32,.4],[-.32,-.02]]);g.closePath();g.fill();g.stroke()}),
newg:I(g=>{[[-.4,-.4],[.06,-.4],[-.4,.06],[.06,.06]].forEach(p=>{g.beginPath();g.roundRect(p[0],p[1],.34,.34,.08);g.fill()})}),
radio:I(g=>{g.beginPath();g.arc(0,0,.09,0,7);g.fill();[.24,.42].forEach(r=>[[-.8,.8],[PI-.8,PI+.8]].forEach(a=>{g.beginPath();g.arc(0,0,r,a[0],a[1]);g.stroke()}))}),
lib:I(g=>{g.lineWidth=.07;st(g,[[-.24,-.42],[.24,-.42]]);st(g,[[-.32,-.28],[.32,-.28]]);g.beginPath();g.roundRect(-.42,-.14,.84,.56,.12);g.fill();g.fillStyle=g.strokeStyle=O.dark?'#1c1c1e':'#fff';g.beginPath();g.arc(-.06,.24,.075,0,7);g.fill();g.lineWidth=.06;st(g,[[.01,.24],[.01,-.02],[.15,.05]]);}),
note:I(g=>{g.beginPath();g.ellipse(-.2,.3,.15,.12,0,0,7);g.fill();g.beginPath();g.ellipse(.26,.2,.15,.12,0,0,7);g.fill();g.lineWidth=.09;st(g,[[-.09,.3],[-.09,-.28],[.37,-.4],[.37,.2]])}),
mic2:I(g=>{g.lineWidth=.08;g.beginPath();g.arc(.18,-.2,.2,0,7);g.stroke();ln(g,[[.0,-.1],[-.38,.3],[-.28,.4],[.1,.0]]);g.stroke()}),
disc:I(g=>{g.beginPath();g.arc(0,0,.4,0,7);g.stroke();g.beginPath();g.arc(0,0,.12,0,7);g.stroke()}),
alb:I(g=>{g.lineWidth=.07;st(g,[[-.2,-.42],[.2,-.42]]);st(g,[[-.28,-.29],[.28,-.29]]);g.beginPath();g.roundRect(-.36,-.16,.72,.58,.12);g.stroke()}),
note1:I(g=>{g.beginPath();g.ellipse(-.1,.28,.17,.14,0,0,7);g.fill();ln(g,[[.05,.28],[.05,-.36],[.26,-.42],[.26,-.22],[.05,-.16]]);g.closePath();g.fill();g.stroke()}),
dlo:I(g=>{g.lineWidth=.07;g.beginPath();g.arc(0,0,.4,0,7);g.stroke();st(g,[[0,-.2],[0,.18]]);st(g,[[-.14,.05],[0,.19],[.14,.05]])}),
person:I(g=>{g.beginPath();g.arc(0,-.18,.19,0,7);g.fill();g.beginPath();g.arc(0,.44,.36,PI,0);g.fill()}),
list:I(g=>{[-.26,0,.26].forEach(y=>{g.beginPath();g.arc(-.36,y,.055,0,7);g.fill();st(g,[[-.18,y],[.4,y]])})}),
plist:I(g=>{st(g,[[-.4,-.28],[.2,-.28]]);st(g,[[-.4,-.04],[.02,-.04]]);st(g,[[-.4,.2],[-.08,.2]]);g.beginPath();g.ellipse(.12,.28,.12,.1,0,0,7);g.fill();st(g,[[.22,.28],[.22,-.12],[.42,-.02]])}),
addl:I(g=>{st(g,[[-.42,-.28],[.24,-.28]]);st(g,[[-.42,-.04],[.02,-.04]]);st(g,[[-.42,.2],[-.06,.2]]);st(g,[[.24,.02],[.24,.4]]);st(g,[[.05,.21],[.43,.21]])}),
next:I(g=>{st(g,[[-.4,-.02],[.4,-.02]]);st(g,[[-.4,.24],[.4,.24]]);tri(g,-.3,-.3,.12);st(g,[[-.08,-.3],[.4,-.3]])}),
last:I(g=>{st(g,[[-.4,-.28],[.4,-.28]]);st(g,[[-.4,-.02],[.4,-.02]]);tri(g,-.3,.26,.12);st(g,[[-.08,.26],[.4,.26]])}),
lyr:I(g=>{g.lineWidth=.08;ln(g,[[-.34,-.34],[.34,-.34],[.46,-.34,.46,-.22],[.46,.1],[.46,.22,.34,.22],[-.02,.22],[-.2,.4],[-.2,.22],[-.34,.22],[-.46,.22,-.46,.1],[-.46,-.22],[-.46,-.34,-.34,-.34]]);g.closePath();g.stroke();[-.14,.14].forEach(x=>{g.beginPath();g.arc(x,-.1,.085,0,7);g.fill();g.lineWidth=.06;st(g,[[x+.055,-.08],[x+.04,.03,x-.05,.06]])})}),
air:I(g=>{g.lineWidth=.07;[.17,.3,.43].forEach(r=>{g.beginPath();g.arc(0,-.05,r,PI*.78,PI*2.220);g.stroke()});ln(g,[[0,.04],[.24,.38],[-.24,.38]]);g.closePath();g.fill()}),
shuf:I(g=>{st(g,[[-.42,-.2],[-.2,-.2],[-.02,-.2,.04,.2,.22,.2],[.38,.2]]);st(g,[[-.42,.2],[-.2,.2],[-.02,.2,.04,-.2,.22,-.2],[.38,-.2]]);[-.2,.2].forEach(y=>st(g,[[.28,y-.12],[.41,y],[.28,y+.12]]))}),
rep:I(g=>{st(g,[[-.42,.02],[-.42,-.22,-.2,-.22],[.36,-.22]]);st(g,[[.24,-.36],[.39,-.22],[.24,-.08]]);st(g,[[.42,-.02],[.42,.22,.2,.22],[-.36,.22]]);st(g,[[-.24,.36],[-.39,.22],[-.24,.08]])}),
inf:I(g=>{g.lineWidth=.085;ln(g,[[0,0],[-.12,-.2,-.2,-.21,-.27,-.21],[-.52,-.21,-.52,.21,-.27,.21],[-.16,.21,-.1,.15,0,0],[.1,-.15,.16,-.21,.27,-.21],[.52,-.21,.52,.21,.27,.21],[.2,.21,.12,.2,0,0]]);g.stroke()}),
mix:I(g=>{g.lineWidth=.07;g.beginPath();g.arc(-.15,0,.27,0,7);g.stroke();g.beginPath();g.arc(.15,0,.3,0,7);g.fill()}),
grip:I(g=>{g.lineWidth=.05;[-.2,0,.2].forEach(y=>st(g,[[-.42,y],[.42,y]]))}),
dl:I(g=>{g.beginPath();g.arc(0,0,.42,0,7);g.fill();g.fillStyle=g.strokeStyle=O.dark?'#1c1c1e':'#fff';st(g,[[0,-.2],[0,.18]]);st(g,[[-.15,.04],[0,.2],[.15,.04]]);}),
cam:I(g=>{ln(g,[[-.42,-.18],[-.2,-.18],[-.12,-.32],[.12,-.32],[.2,-.18],[.42,-.18],[.42,.32],[-.42,.32]]);g.closePath();g.stroke();g.beginPath();g.arc(0,.06,.15,0,7);g.stroke()}),
play:(x,y,s,c)=>ic('play',x+s*.04,y,s,c),
warn:I(g=>{ln(g,[[0,-.38],[.44,.36],[-.44,.36]]);g.closePath();g.stroke();st(g,[[0,-.1],[0,.1]]);g.beginPath();g.arc(0,.23,.045,0,7);g.fill()}),
off:I(g=>{g.lineWidth=.08;[.16,.3,.44].forEach(r=>{g.beginPath();g.arc(0,.26,r,-PI*.75,-PI*.25);g.stroke()});g.beginPath();g.arc(0,.26,.05,0,7);g.fill();st(g,[[-.36,-.34],[.36,.38]])}),
spk:I(g=>{ln(g,[[-.38,-.12],[-.2,-.12],[.04,-.32],[.04,.32],[-.2,.12],[-.38,.12]]);g.closePath();g.fill();[.2,.36].forEach(r=>{g.beginPath();g.arc(.06,0,r,-.8,.8);g.stroke()})})};
SF.X=X;
/* ── 곡과 표지 ── 앞 세 곡은 기존 모션과 같은 곡·같은 사진 자리를 씀 */
const SG=()=>[[T('Night Drive'),T('Blue Avenue')],[T('Slow Morning'),T('Hana Kim')],[T('Paper Planes'),T('The Rooftops')],[T('Harbor Lights'),T('Mina Park')],[T('Second Floor'),T('North Room')],[T('Rain Check'),T('Owen Gray')]];
const CO=MU0.CO.concat([['#12355b','#e4572e','#f6c667'],['#ff9f7f','#c1385c','#40235e'],['#7fb2c9','#3b5b7a','#1c2b40']]);
const art=(i,x,y,s,r)=>{i=i%6;if(i<3)return MU0.art(i,x,y,s,r);clip(x,y,s,s,r,()=>{const im=slot('album'+i,'앨범 표지 '+(i+1));if(im)return cover(im,x,y,s,s);const c=CO[i];rr(x-1,y-1,s+2,s+2,0,grad(x,y,x,y+s,c));
 if(i===3){cir(x+s*.5,y+s*.46,s*.2,c[2]);for(let j=0;j<4;j++)rr(x,y+s*(.6+j*.1),s,s*.05,0,c[0])}else if(i===4){for(let j=0;j<5;j++)rr(x+s*(.12+j*.16),y+s*(.72-j*.12),s*.12,s*(.28+j*.12),0,`rgba(255,255,255,${.35+j*.12})`)}else for(let j=0;j<14;j++){const a=x+s*((j*.37)%1),b=y+s*((j*.61)%1);line([[a,b],[a-s*.05,b+s*.16]],'rgba(255,255,255,.55)',s*.012)}})};
const arts=(i,x,y,s,r,o)=>la(()=>{o=o||{};shade((o.sh==null?s*.075:o.sh),(o.sh==null?s*.03:o.sh*.4),'rgba(0,0,0,.3)',()=>rr(x,y,s,s,r,'#777'));art(i,x,y,s,r)});
/* 표지에서 색 세 개 뽑기 (사진을 바꾸면 배경도 따라 바뀜) */
const cc=new Map(),hex=a=>'#'+a.map(v=>Math.round(clamp(v,0,255)).toString(16).padStart(2,'0')).join('');
const cols=i=>{i=i%6;const im=slot('album'+(i||''),'앨범 표지 '+(i+1));if(!im)return CO[i];if(cc.has(im))return cc.get(im);let r=CO[i];try{const c=document.createElement('canvas');c.width=c.height=3;const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(im,0,0,3,3);const d=g.getImageData(0,0,3,3).data,p=n=>{const a=[d[n*4],d[n*4+1],d[n*4+2]],m=(a[0]+a[1]+a[2])/3;return hex(a.map(v=>m+(v-m)*1.500))};r=[p(0),p(5),p(7)]}catch(e){}cc.set(im,r);return r};
const bgd=(i,w,h,sh)=>{const c=cols(i),g=C(),u=sh||0;w=w||393;h=h||852;rr(-2,-2,w+4,h+4,0,c[1]);[[.15+.1*Math.sin(u),.12,.85,c[0]],[.9,.35+.08*Math.cos(u*.8),.8,c[1]],[.25+.12*Math.cos(u*.7),.95,.9,c[2]]].forEach(b=>{const x=b[0]*w,y=b[1]*h,r=b[2]*Math.max(w,h*.7),q2=g.createRadialGradient(x,y,0,x,y,r);q2.addColorStop(0,b[3]);q2.addColorStop(1,b[3]+'00');g.fillStyle=q2;g.fillRect(-2,-2,w+4,h+4)});rr(-2,-2,w+4,h+4,0,'rgba(16,14,24,.42)')};
const bg=(i,j,k,sh)=>cov(()=>{bgd(i,0,0,sh);if(k>0)G({a:c01(k)},()=>bgd(j,0,0,sh))});
/* ── 재생 화면 ── */
const W6='rgba(255,255,255,.6)',W2='rgba(255,255,255,.2)',dark=f=>{const d=O.dark;O.dark=true;try{f()}finally{O.dark=d}};
const cbtn=(n,x,y,o)=>{o=o||{};G({s:1-.1*(o.p||0),x,y},()=>{cir(x,y,16.500,'rgba(255,255,255,.17)');q(n,x,y,o.z||19,o.c||W)})};
/* 제목 줄: k 0 큰 표지 → 1 위쪽 작은 표지(가사·대기 목록) */
const ttl=(i,x,y,o)=>{o=o||{};const s=SG()[i%6];txt(cut(s[0],o.w||230,o.z||21,700),x,y,o.z||21,700,W);txt(cut(s[1],o.w||230,(o.z||21)-3,400),x,y+(o.dy||24),(o.z||21)-2,400,W6)};
const LEN=214;
const ctl=(o)=>lu(()=>{o=o||{};const pos=o.pos==null?.4:o.pos,g=o.g||0,h=lerp(7,14,g),y=562,Y=655,on=o.on==null?1:o.on;rr(32,y-h/2,329,h,h/2,W2);clip(32,y-h/2,329,h,h/2,()=>rr(32,y-h/2,329*pos,h,0,g>.4?W:'rgba(255,255,255,.75)'));if(o.glow>0)G({a:o.glow},()=>shade(9,0,'rgba(255,255,255,.9)',()=>rr(32,y-h/2,329*pos,h,h/2,W)));txt(tm(pos*LEN),32,586,11.500,600,W6);txt('-'+tm((1-pos)*LEN),361,586,11.500,600,W6,'right');if(o.mix>0)G({a:o.mix},()=>mid(L('믹싱','Mixing'),196.500,586,11.500,600,W));
 skip(90,Y,42,-1,o.pv||0,W);if(o.load>0)spin(196.500,Y,15,o.t||0,W);else G({s:1-.14*(o.pp||0),x:196.500,y:Y},()=>pp(196.500,Y,52,on,W));skip(303,Y,42,1,o.nx||0,W);
 const v=o.vol==null?.4:o.vol;X.spk(40,742,13,W6);rr(58,739,268,6.500,3.300,W2);rr(58,739,268*v,6.500,3.300,W6);X.spk(347,742,18,W6);
 [['lyr',83],['air',197],['list',311]].forEach(b=>{const a=(o.act&&o.act[b[0]])||0,p=(o.p&&o.p[b[0]])||0;G({s:1-.12*p,x:b[1],y:786},()=>{G({a},()=>cir(b[1],786,19,'rgba(255,255,255,.72)'));q(b[0],b[1],786,24,a>.5?'rgba(40,36,50,.9)':W6)})});if(o.dev)mid(o.dev,197,815,11.500,500,W6)});
const spin=(x,y,r,t,c)=>{for(let i=0;i<8;i++){const a=i*PI/4;G({a:.2+.8*(((i/8-t*1.200)%1+1)%1)},()=>line([[x+Math.cos(a)*r*.5,y+Math.sin(a)*r*.5],[x+Math.cos(a)*r,y+Math.sin(a)*r]],c,r*.19))}};
/* o:{i,on,k 작은 표지로 바뀐 정도,ctl:{…},bg 0이면 배경 없음,sh 배경 흐름,fn 가운데 내용} */
const player=(o)=>{o=o||{};bc.v=W;const i=o.i||0,k=o.k||0,on=o.on==null?1:o.on,z=lerp(270,329,on),s=lerp(z,72,k),x=lerp(196.500-z/2,32,k),y=lerp(268-z/2,91,k);if(o.bg!==0)bg(i,0,0,o.sh);lu(()=>rr(167,65,60,4.500,2.300,'rgba(255,255,255,.4)'));if(o.fn&&k>0)o.fn(c01(k*2-1));if(o.art!==0)arts(i,x,y,s,lerp(14,7,k),{sh:lerp(26,8,k)});
 if(o.tt!==0)lu(()=>{G({a:1-c01(k*2.500)},()=>ttl(i,32,482,{w:215}));G({a:c01(k*2-1)},()=>ttl(i,118,123,{z:17,w:160,dy:20}));const yy=lerp(486,128,k);G({a:Math.abs(k*2-1)},()=>{const Y=k<.5?486:128;cbtn(o.fav?'starf':'star',299,Y,{p:o.ps});cbtn('more',345,Y,{p:o.pm})});void yy});ctl(Object.assign({on},o.ctl))};
/* ── 탭 막대·미니 플레이어 ── sel 고른 탭(소수 가능), k 작아진 정도 */
const TB=()=>[['house',L('홈','Home')],['newg',L('새로운 음악','New')],['radio',L('라디오','Radio')],['lib',L('보관함','Library')]];
const tabx=i=>54+i*69.500,TY=802;
const tabbar=(o)=>{o=o||{};const k=c01(o.k||0),sel=o.sel||0,sf=o.sf||0;lu(()=>G({a:o.a,dy:o.dy},()=>{const w=lerp(286,50,k),h=lerp(60,50,k),x=lerp(18,18,k),y=TY-h/2;plate(x,y,w,h,h/2,{op:1});clip(x,y,w,h,h/2,()=>{G({a:1-c01(k*2.200)},()=>{if(sel<=3.500)rr(x+3+Math.min(3,sel)*69.500,y+3,71,h-6,(h-6)/2,O.dark?'rgba(255,255,255,.13)':'rgba(0,0,0,.075)');TB().forEach((b,i)=>{const on=Math.abs(sel-i)<.5,p=o.p&&o.p[0]===i?o.p[1]:0,X0=tabx(i)+3,c=on?PK:ink();G({s:1+.1*p,x:X0,y:TY},()=>{q(b[0],X0,TY-8,23,c);mid(b[1],X0,TY+19,fit(b[1],10.500,64,600),600,c)})})});G({a:c01(k*2.200-1.200)},()=>q(TB()[Math.min(3,Math.round(sel))][0],x+25,TY,23,PK))});
 const r=lerp(30,25,k);if(sf<1)G({a:1-sf,s:1+.1*(o.ps||0),x:345,y:TY},()=>{plate(345-r,TY-r,r*2,r*2,r,{op:1});MP.mag(345,TY,22,sel>3.500?PK:ink())})}))};
const mini=(o)=>{o=o||{};const k=c01(o.k||0),x=lerp(18,76,k),w=lerp(357,236,k),y=lerp(713,TY-25,k)+(o.dy||0),h=lerp(50,50,k),on=o.on==null?1:o.on;G({a:o.a},()=>{lu(()=>plate(x,y,w,h,h/2,{op:1}));clip(x,y,w,h,h/2,()=>{const one=(i,dx,a)=>G({dx,a},()=>{const s=SG()[i%6];if(o.art!==0)la(()=>art(i,x+11,y+9,32,6));lu(()=>clip(x-dx,y,w-88,h,0,()=>{txt(cut(s[0],w-150,14.500,600),x+54,y+23,14.500,600,ink());txt(cut(s[1],w-150,12.500,400),x+54,y+39,12.500,400,sub())}))}),m=o.m||0;if(m!==0){const u=Math.abs(m),d=m>0?1:-1;one(o.i||0,-d*w*u,1-u);one(o.j||0,d*w*(1-u),u)}else one(o.i||0,0,1)});lu(()=>{G({s:1-.16*(o.pp||0),x:x+w-70,y:y+h/2},()=>o.load?spin(x+w-70,y+h/2,9,o.load,ink()):pp(x+w-70,y+h/2,24,on,ink()));skip(x+w-30,y+h/2,21,1,o.nx||0,ink())})})};
/* ── 화면 ── */
const page=()=>rr(-2,-2,397,860,0,O.dark?'#000':W),head=(s,sc,o)=>{o=o||{};G({a:1-c01(((sc||0)-20)/40),dy:-(sc||0)},()=>lu(()=>txt(s,20,112,33,800,ink())));G({a:c01(((sc||0)-30)/30)},()=>lu(()=>mid(s,196.500,86,17,700,ink())))};
const more3=(x,y,c,p)=>G({s:1+.2*(p||0),x,y},()=>q('more',x,y,20,c||sub()));
/* 곡 한 줄: 표지 x20, 높이 60 */
const row=(i,y,o)=>{o=o||{};const s=o.s||SG()[i%6],x=o.x==null?20:o.x,c=o.w?W:ink(),c2=o.w?W6:sub();G({a:o.a,dx:o.dx,dy:o.dy,s:o.sc,x:196.500,y:y+30},()=>{if(o.p>0)lu(()=>G({a:.1*o.p},()=>rr(8,y+1,377,58,14,c)));if(o.round)la(()=>{const im=slot('person'+i,'가수 사진 '+(i+1));clip(x,y+6,48,48,24,()=>im?cover(im,x,y+6,48,48):K.avatar(i,x+24,y+30,24,Array.from(s[0])[0]))});else if(o.no!=null)lu(()=>mid(o.no,x+10,y+36,16,400,c2));else la(()=>art(i,x,y+6,48,6));const X0=o.no!=null?x+34:x+62,w=361-X0-(o.r===0?10:36);lu(()=>{txt(cut(s[0],w,16.500,500),X0,o.no!=null&&!o.two?y+36:y+27,16.500,500,o.c||c);if(o.no==null||o.two)txt(cut(o.sb||s[1],w,13.500,400),X0,y+46,13.500,400,c2);if(o.r==='grip')X.grip(350,y+30,24,c2);else if(o.r==='chev')ic('chev',352,y+30,12,c2,2.400);else if(typeof o.r==='function')o.r(350,y+30);else if(o.r!==0)more3(350,y+30,c2,o.pm);if(o.l!==0)rr(X0,y+59.500,373-X0,.7,0,o.w?'rgba(255,255,255,.12)':O.dark?'rgba(255,255,255,.13)':'rgba(0,0,0,.1)')})})};
const vol=(a,b,k,f,g)=>{if(k<1)G({a:1-k},f);if(k>0)G({a:k},g)};
/* 추천 카드(그림+글). 배경은 표지 색 */
const PL=()=>[L('밤 산책 플레이리스트','Night Walk Playlist'),L('집중할 때','Focus Time'),L('주말 아침','Weekend Morning'),L('비 오는 날','Rainy Day'),L('드라이브','On the Road'),L('다시 듣기','On Repeat')];
const bcard=(i,x,y,w,h,o)=>{o=o||{};const p=o.p||0;G({s:1-.04*p,x:x+w/2,y:y+h/2},()=>{la(()=>{rr(x,y,w,h,16,cols(i)[1]);clip(x,y,w,h,16,()=>{art(i,x,y,w,0);rr(x,y+w,w,h-w,0,cols(i)[1]);rr(x,y+w,w,h-w,0,'rgba(0,0,0,.22)')})});lu(()=>{mid(cut(PL()[i],w-24,15.500,700),x+w/2,y+w+31,15.500,700,W);mid(cut(SG()[i][1],w-24,13,400),x+w/2,y+w+51,13,400,'rgba(255,255,255,.75)')})})};
const sq=(i,x,y,s,o)=>{o=o||{};const p=o.p||0,m=SG()[i%6];G({a:o.a,dy:o.dy,s:1-.05*p,x:x+s/2,y:y+s/2},()=>{la(()=>art(i,x,y,s,10));lu(()=>{txt(cut(o.t||m[0],s-4,14,500),x+1,y+s+20,14,500,ink());txt(cut(m[1],s-4,13,400),x+1,y+s+38,13,400,sub())})})};
/* 홈. t 있으면 차례로 등장, sc 세로, hx 가로 */
const home=(o)=>{o=o||{};const sc=o.sc||0,hx=o.hx||0,st2=(n,f)=>{const k=o.t==null?1:S(o.t,(o.at||0)+n*.09,.5,.87);if(k>0)G({a:c01(k*1.500),dy:(1-k)*26},f)};pgl();const y=-sc;
 st2(1,()=>{lu(()=>txt(L('추천 음악','Top Picks for You'),20,y+158,21,700,ink()));[0,1,2,3].forEach(i=>bcard(i,20+i*252-hx,y+174,240,310,{p:o.pr===i?o.p:0}))});
 st2(2,()=>{lu(()=>{const s=L('최근 재생한 음악','Recently Played');txt(s,20,y+524,21,700,ink());ic('chev',32+tw(s,21,700),y+517,13,sub(),2.800)});[3,4,5,1].forEach((n,i)=>sq(n,20+i*172-(o.hx2||0),y+540,160,{p:o.pr===10+i?o.p:0}))});
 st2(3,()=>{lu(()=>txt(L('새로운 발매','New Releases'),20,y+778,21,700,ink()));[2,5,0].forEach((n,i)=>sq(n,20+i*172,y+794,160))});st2(4,()=>{lu(()=>txt(L('기분에 맞게','For Your Mood'),20,y+1032,21,700,ink()));[4,1,3].forEach((n,i)=>sq(n,20+i*172,y+1048,160))});
 if(sc>1)la(()=>rr(-2,-2,397,58,0,O.dark?'rgba(0,0,0,.9)':'rgba(255,255,255,.92)'));st2(0,()=>{G({dy:-sc},()=>lu(()=>{txt(L('홈','Home'),20,112,33,800,ink());cir(355,100,17,grad(338,83,372,117,['#ff9db0','#8a6bf5']));mid(Array.from(L('지우','Jiwoo'))[0],355,106,15,700,W)}))})};
/* 앨범·플레이리스트 화면. o:{i,ti,k 내용 등장,n 곡 수,sc,rows 줄 그리기,pp,ps,on} */
const detail=(o)=>{o=o||{};const i=o.i||0,k=o.k==null?1:o.k,sc=o.sc||0,y=-sc;if(o.pg!==0)pgl();if(o.art!==0)arts(i,81.500,y+112,230,12,{sh:22});lu(()=>{G({a:c01(k),dy:(1-k)*18},()=>{mid(cut(o.ti||SG()[i][0],330,21,700),196.500,y+374,21,700,ink());mid(o.sb||SG()[i][1],196.500,y+398,16.500,400,o.sb?sub():PK);[[20,'play',L('재생','Play'),o.pp],[201.500,'shuf',L('임의 재생','Shuffle'),o.ps]].forEach(b=>G({s:1-.05*(b[3]||0),x:b[0]+86,y:y+437},()=>{rr(b[0],y+414,171.500,46,23,O.dark?'rgba(255,255,255,.12)':'rgba(0,0,0,.06)');const w=tw(b[2],16.500,600)+26;q(b[1],b[0]+86-w/2+8,y+437,b[1]==='play'?15:20,PK);txt(b[2],b[0]+86-w/2+26,y+443,16.500,600,PK)}))})});if(o.rows)o.rows(y+476,k);else for(let n=0;n<(o.n||6);n++){const e=c01(k*3-n*.25);if(e>0)G({a:e,dy:(1-e)*14},()=>row((i+n)%6,y+476+n*56,{no:String(n+1),l:n<5?1:0}))}
 lu(()=>{SF.cbt('back',42,86,{p:o.pb});SF.cbt('more',351,86,{p:o.pm})})};
const push=(k,A,B)=>{k=K.ts(k);G({dx:-118*c01(k)},A);if(k>0)G(K.go(k,393),()=>{la(()=>shade(18,0,'rgba(0,0,0,.2)',()=>rr(0,0,393,852,0,W)));B()})};
/* 떠오르는 칩 알림 */
const chip=(n,s,k)=>k>0&&SF.pill2(n,s,k,{y:640});
window.MU={la,pgl,F,V,bc,X,SG,CO,art,arts,cols,bgd,bg,dark,cbtn,ttl,LEN,ctl,spin,player,TB,tabx,TY,tabbar,mini,page,head,more3,row,PL,bcard,sq,home,detail,push,chip,W6,W2,PK};
})();

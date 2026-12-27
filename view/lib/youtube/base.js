/* YouTube 앱 공통 부품(YT): 색, 아이콘, 썸네일·채널 사진 자리, 홈 피드, 탭 막대, 재생 화면, 미니 플레이어, 시트·메뉴·알림.
   자리와 크기는 알려진 iOS YouTube 앱 모습을 바탕으로 393×852 화면에 새로 그림(참고 이미지 사이트는 접속이 막혀 확인하지 못함) */
(function(){
const {O,clamp,lerp,E,S,IO,L,T,G,slot,cover,clip,rr,cir,line,grad,shade,txt,tw,touch,press}=K,{W,Z,c01,opt,seg,cut,scr}=SF,C=()=>K.c(),PI=Math.PI,RED='#ff0033',BLU='#3ea6ff';
K.FOLD=['','01_Home_Feed','02_Player','03_Mini_Player','04_Video_Detail','05_Comments','06_Shorts','07_Search','08_Channel','09_Library','10_System'];
/* ── 색 ── */
const P=()=>O.dark?{bg:'#0f0f0f',ink:'#f1f1f1',sub:'#aaaaaa',chip:'#272727',ln:'#3d3d3d',sh:'#212121',sk:'#2a2a2a',sel:'#f1f1f1',selt:'#0f0f0f',dim:'rgba(0,0,0,.6)'}:{bg:'#ffffff',ink:'#0f0f0f',sub:'#606060',chip:'#f2f2f2',ln:'#e5e5e5',sh:'#ffffff',sk:'#ececec',sel:'#0f0f0f',selt:'#ffffff',dim:'rgba(0,0,0,.4)'};
const dk=f=>{const d=O.dark;O.dark=true;try{f()}finally{O.dark=d}};
/* ── 저장할 레이어: 전체 / UI만(영상·사진 자리 비움) / 영상·사진만 ── */
const LYO=seg('yl','저장할 레이어',[['','전체'],['ui','UI만 (영상·사진 자리 투명)'],['md','영상·사진만']]),MR=[];
const media=(x,y,w,h,r,f)=>{r=Math.max(0,r||0);w=Math.max(.1,w);h=Math.max(.1,h);const g=C(),m=opt('yl');MR.push({m:g.getTransform(),x,y,w,h,r});if(m==='ui'){g.save();g.globalCompositeOperation='destination-out';rr(x,y,w,h,r,'#000');g.restore();return}clip(x,y,w,h,r,f)};
const post=()=>{if(opt('yl')!=='md')return;const g=C(),p=new Path2D();MR.forEach(q=>{const a=new Path2D();a.roundRect(q.x,q.y,q.w,q.h,q.r||0);p.addPath(a,q.m)});g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='destination-in';g.fillStyle='#000';g.fill(p);g.restore()};
const ui=f=>{if(opt('yl')!=='md')f()};
/* 불러오기 연출: 끄면 회색 자리·로딩 원·차례로 나타나기 없이 처음부터 다 보임 */
const LDO=seg('ld','불러오기 연출',[['','켜기 (차례로 나타남)'],['n','끄기 (처음부터 보임)']]),anim=()=>opt('ld')!=='n',ap=v=>anim()&&!K.still()?v:1;
/* 화면 모션 V(세로), LV(가로 화면) */
const bc={v:0};
const V=(f,id,n,d,sp,rl,fn,o)=>{o=o||{};SF.F(f,id,n,Z,d,sp,rl,t=>{MR.length=0;bc.v=0;scr(()=>{fn(t);ui(()=>{if(bc.v!=='none')PH.bar(bc.v||P().ink)})},{bar:0});post()},Object.assign({},o,{ly:0,opts:(o.opts||[]).concat([LYO,LDO])}))};
const LZ=[852,393];
const LV=(f,id,n,d,sp,rl,fn,o)=>{o=o||{};SF.F(f,id,n,LZ,d,sp,rl,t=>{MR.length=0;clip(0,0,852,393,55,()=>{rr(-2,-2,856,397,0,'#000');fn(t)});post()},Object.assign({},o,{ly:0,opts:(o.opts||[]).concat([LYO,LDO])}))};
/* ── 아이콘 (24칸 기준, 가운데 x,y) ── */
const IP={
home:'F M12 3l9 7.5V21h-6.500v-6.500h-5V21H3V10.500z',homeo:'M12 3.700l8 6.700V20h-5v-6.300H9V20H4v-9.600z',
plus:'M12 2.500a9.500 9.500 0 100 19 9.500 9.500 0 000-19zM12 7.500v9M7.500 12h9',subs:'M4 9h16v11H4zM6 6h12M8.500 3h7M10.500 11.800v5.400l4.500-2.700z',subsf:'F M5 8.500h14a1.500 1.500 0 011.500 1.500v9a1.500 1.500 0 01-1.500 1.500H5A1.500 1.500 0 013.500 19v-9A1.500 1.500 0 015 8.500zM10.200 11.500v6l5-3zM6 5.300h12v1.600H6zM8.500 2.300h7v1.600h-7z',
search:'M10.500 4a6.500 6.500 0 100 13 6.500 6.500 0 000-13zM15.300 15.300L21 21',bell:'M6 16.500v-5.500a6 6 0 0112 0v5.500l1.500 2h-15zM10 21h4',
cast:'M3 8V6.500A1.500 1.500 0 014.500 5h15A1.500 1.500 0 0121 6.500v11a1.500 1.500 0 01-1.500 1.500H14M3 12a7 7 0 017 7M3 15.500a3.500 3.500 0 013.500 3.500',
mic:'M12 3a3 3 0 00-3 3v6a3 3 0 006 0V6a3 3 0 00-3-3zM5.500 11.500a6.500 6.500 0 0013 0M12 18v3',back:'M15 4.500L7.500 12l7.500 7.500',down:'M5 9l7 7 7-7',chev:'M9 5l7 7-7 7',
like:'M7.500 10.500V20H3.500v-9.500zM7.500 10.500l4.200-7c1.700 0 2.700 1.300 2.300 3L13.300 9.500h5.700a2 2 0 012 2.300l-1.200 6.500A2.200 2.200 0 0117.600 20H7.500',
likef:'F M7.500 10V20.500H3V10zM8.800 10l4.200-7.500c2 .1 3.200 1.600 2.700 3.600l-.8 3.200h5a2.300 2.300 0 012.300 2.700l-1.300 6.800a2.300 2.300 0 01-2.300 1.700H8.800z',
share:'M14 5l7 6.500-7 6.500v-4c-5 0-8.500 1.500-11 5.500.7-5.700 4-10.200 11-11z',remix:'M4 8h11.500M12.500 4.500L16 8l-3.500 3.500M20 16H8.500M11.500 12.500L8 16l3.500 3.500',
save:'M3 6h12M3 11h12M3 16h7M18 12.500v8M14 16.500h8',dl:'M12 3.500v11.500M7 10.500l5 5 5-5M5 20.500h14',flag:'M5.500 21V4M5.500 4.500h11.500l-2.500 4 2.500 4H5.500',
clock:'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3.500 2',hist:'M4.500 12a7.500 7.500 0 102.200-5.300M4.500 4v4h4M12 8v4.500l3 2',x:'M6 6l12 12M18 6L6 18',
gear:'M12 8.800a3.200 3.200 0 100 6.400 3.200 3.200 0 000-6.400zM12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M5.300 18.700l2.100-2.100M16.600 7.400l2.100-2.100',
full:'M4 9.500V4h5.500M14.500 4H20v5.500M20 14.500V20h-5.500M9.500 20H4v-5.500',exitf:'M9.500 4v5.500H4M20 9.500h-5.500V4M14.500 20v-5.500H20M4 14.500h5.500V20',
play:'F M7 4.500l13 7.500-13 7.500z',pause:'F M6 4.500h4.200v15H6zM13.800 4.500H18v15h-4.200z',next:'F M4.500 5l10.500 7-10.500 7zM16.500 5H19v14h-2.500z',prev:'F M19.500 5L9 12l10.500 7zM5 5h2.500v14H5z',
replay:'M5 12a7 7 0 102.100-5M5 3.500V8h4.500',lock:'M7.500 11V8a4.500 4.500 0 019 0v3M5 11h14v10H5z',unlock:'M7.500 11V8a4.500 4.500 0 018.700-1.600M5 11h14v10H5z',
filter:'M3.500 7h10M17.500 7h3M3.500 17h3M10.500 17h10M15.500 4.500v5M8.500 14.500v5',sort:'M4 6h16M7 12h10M10 18h4',cmt:'M4 4.500h16v11.500H9l-5 4z',
heart:'F M12 20.500l-1.400-1.300C5.600 14.700 2.500 11.900 2.500 8.400A4.400 4.400 0 017 4c1.900 0 3.700.9 5 2.400C13.300 4.900 15.100 4 17 4a4.400 4.400 0 014.500 4.400c0 3.500-3.100 6.300-8.100 10.800z',
hearto:'M12 20l-1.300-1.200C5.800 14.400 3 11.800 3 8.500A4 4 0 017 4.500c1.800 0 3.600.9 5 2.500 1.400-1.600 3.200-2.500 5-2.500a4 4 0 014 4c0 3.300-2.800 5.900-7.700 10.300z',
check:'M5 12.500l4.500 4.500L19 7.500',link:'M10 14a4 4 0 005.700 0l3-3a4 4 0 00-5.700-5.700l-1 1M14 10a4 4 0 00-5.700 0l-3 3a4 4 0 005.700 5.700l1-1',nw:'M7 7h8M7 7v8M7 7l11 11',
music:'M9 18V5.500l11-2V16M9 18a3 3 0 11-3-3 3 3 0 013 3zM20 16a3 3 0 11-3-3 3 3 0 013 3z',cam:'M3 8h4l2-3h6l2 3h4v12H3zM12 10a3.500 3.500 0 100 7 3.500 3.500 0 000-7z',
compass:'M12 3a9 9 0 100 18 9 9 0 000-18zM15.500 8.500l-2 5-5 2 2-5z',pl:'M4 6h12M4 11h12M4 16h7M15.500 14v6l5-3z',edit:'M4 20h4L19 9l-4-4L4 16zM13.500 6.500l4 4',
trash:'M4 7h16M9 7V4h6v3M6.500 7l1 13h9l1-13',grip:'M5 9h14M5 15h14',user:'M12 4a4 4 0 100 8 4 4 0 000-8zM4 21a8 8 0 0116 0',
mute:'M3.500 9h4l5-4v14l-5-4h-4zM16 9.500l5 5M21 9.500l-5 5',vol:'M3.500 9h4l5-4v14l-5-4h-4zM16.500 8.500a5 5 0 010 7',
speed:'M4.500 17.500a8.500 8.500 0 1115 0M12 13l4-4.500',acct:'M16 3l4 4-4 4M20 7H8M8 21l-4-4 4-4M4 17h12',
wifix:'M2.500 8.800a14 14 0 0119 0M5.800 12.200a9 9 0 0112.400 0M9.200 15.500a4.200 4.200 0 015.600 0M12 19h.01M3 3l18 18',info:'M12 3a9 9 0 100 18 9 9 0 000-18zM12 11v6M12 7.500v.3',
fx:'M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800z',flip:'M4.500 12a7.500 7.500 0 0113.200-4.900M19.500 12a7.500 7.500 0 01-13.200 4.900M18 3v4.200h-4.200M6 21v-4.200h4.200',
timer:'M12 7a7 7 0 100 14 7 7 0 000-14zM12 10.500V14M10 2.500h4',gs:'M4 4h16v16H4zM7.500 16.500l3.500-4.500 2.500 3 2-2.200 3 3.700',upload:'M12 16V4M7 9l5-5 5 5M5 20h14',
live:'M12 10a2 2 0 100 4 2 2 0 000-4zM7.800 7.800a6 6 0 000 8.400M16.200 7.800a6 6 0 010 8.400M5 5a10 10 0 000 14M19 5a10 10 0 010 14',post:'M5 4h14v16H5zM8 9h8M8 13h8M8 17h5',
trend:'M3 17l6-6 4 4 8-8M15 7h6v6',cut:'M6 4a2.500 2.500 0 100 5 2.500 2.500 0 000-5zM6 15a2.500 2.500 0 100 5 2.500 2.500 0 000-5zM8 8l12 10M8 16L20 6',
people:'M9 4a3.500 3.500 0 100 7 3.500 3.500 0 000-7zM2.500 20a6.500 6.500 0 0113 0M16 4.500a3 3 0 010 6M18 13.500a5.500 5.500 0 013.500 6',
eye:'M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12zM12 9a3 3 0 100 6 3 3 0 000-6z',pin:'M9 3h6l-1 6 4 3v2H6v-2l4-3zM12 14v7',
emoji:'M12 3a9 9 0 100 18 9 9 0 000-18zM8 14.500s1.500 2.500 4 2.500 4-2.500 4-2.500M9 9.500v.5M15 9.500v.5',send:'F M3 20.500l18-8.500L3 3.500 5.500 12zM5.500 12H13'};
const PC={};let SHP;
const icon=(n,x,y,s,c,lw)=>{const g=C();if(n==='dots'||n==='dotsh'){const h=n==='dotsh';[-1,0,1].forEach(i=>cir(x+(h?i*s*.25:0),y+(h?0:i*s*.25),s*.085,c));return}
 if(n==='shorts'||n==='shortsf'){const f=n==='shortsf',k=s*.92/24;SHP=SHP||new Path2D('M18.93 9.99l-1.44-.6 1.717-.913a4.48 4.48 0 001.874-6.078 4.506 4.506 0 00-6.09-1.874L4.792 5.929a4.504 4.504 0 00-2.402 4.193 4.521 4.521 0 002.666 3.904l1.442.6-1.706.901a4.51 4.51 0 00-2.369 3.967A4.528 4.528 0 006.93 24c.725 0 1.437-.174 2.08-.508l10.21-5.406a4.494 4.494 0 002.39-4.192 4.525 4.525 0 00-2.678-3.904z');g.save();g.translate(x-12*k,y-12*k);g.scale(k,k);if(f){g.fillStyle=c;g.fill(SHP)}else{g.save();g.translate(12,12);g.scale(.92,.92);g.translate(-12,-12);g.strokeStyle=c;g.lineWidth=(lw||s*.075)/k/.92;g.lineJoin='round';g.stroke(SHP);g.restore()}g.fillStyle=f?(O.dark?'#0f0f0f':'#fff'):c;g.beginPath();g.moveTo(9.6,8.6);g.lineTo(15.6,12);g.lineTo(9.6,15.4);g.closePath();g.fill();g.restore();return}
 if(n==='cc'){rr(x-s*.42,y-s*.3,s*.84,s*.6,s*.1,null,c,lw||s*.075);txt('CC',x,y+s*.13,s*.34,800,c,'center');return}
 if(n==='dislike'||n==='dislikef'){g.save();g.translate(x,y);g.rotate(PI);icon(n==='dislike'?'like':'likef',0,0,s,c,lw);g.restore();return}
 const d=IP[n];if(!d)return;const fill=d[0]==='F';let p=PC[n];if(!p)p=PC[n]=new Path2D(fill?d.slice(2):d);
 g.save();g.translate(x-s/2,y-s/2);g.scale(s/24,s/24);if(fill){g.fillStyle=c;g.fill(p,n==='subsf'?'evenodd':'nonzero')}else{g.strokeStyle=c;g.lineWidth=(lw||s*.075)*24/s;g.lineCap=g.lineJoin='round';g.stroke(p)}g.restore()};
const logo=(x,y,c)=>{rr(x,y-10,29,20.500,6,RED);const g=C();g.fillStyle='#fff';g.beginPath();g.moveTo(x+11.500,y-4.500);g.lineTo(x+19.500,y+.2);g.lineTo(x+11.500,y+4.900);g.closePath();g.fill();txt('YouTube',x+32,y+7,19.500,800,c||P().ink)};
/* ── 데이터 ── */
const VD=()=>[[L('서울 야경 드라이브 4K | 밤의 도시를 달리다','Seoul Night Drive 4K | Running Through the City'),T('Blue Avenue'),L('조회수 128만회','1.2M views'),L('3일 전','3 days ago'),'12:48',L('구독자 52.1만명','521K subscribers')],
[L('10분 만에 만드는 아침 토스트 3가지','3 Breakfast Toasts in 10 Minutes'),T('Hana Kitchen'),L('조회수 42만회','420K views'),L('1주 전','1 week ago'),'10:02',L('구독자 18만명','180K subscribers')],
[L('비 오는 날 듣기 좋은 플레이리스트','Rainy Day Playlist for Slow Mornings'),T('Mood Room'),L('조회수 310만회','3.1M views'),L('2개월 전','2 months ago'),'1:02:15',L('구독자 96만명','960K subscribers')],
[L('처음 가본 제주 오름 브이로그','My First Jeju Oreum Vlog'),T('Mina Trip'),L('조회수 8.4만회','84K views'),L('5시간 전','5 hours ago'),'18:31',L('구독자 3.2만명','32K subscribers')],
[L('새 스마트폰 한 달 사용 후기','One Month With the New Phone'),T('Tech Owl'),L('조회수 96만회','960K views'),L('2주 전','2 weeks ago'),'14:07',L('구독자 141만명','1.41M subscribers')],
[L('첫눈 오는 날 혼자 떠난 겨울 캠핑','Solo Winter Camping on the First Snow'),T('Camp Note'),L('조회수 540만회','5.4M views'),L('1년 전','1 year ago'),'3:26',L('구독자 230만명','2.3M subscribers')]];
const vd=i=>VD()[((i%6)+6)%6];
/* ── 썸네일·영상·채널 사진 (사진 자리에 영상도 들어감) ── */
const CO=[['#1b1f4b','#e0567a'],['#7a3e1d','#e07b39'],['#3a4a5f','#7b97b3'],['#1d4d34','#3f8f5d'],['#2a2f7d','#6a78e8'],['#17305a','#e08a3a']];
const art=(i,x,y,w,h,ph)=>YA.draw(((i%6)+6)%6,x,y,w,h,ph);
const vid=(i,x,y,w,h,r,ph)=>media(x,y,w,h,r||0,()=>{const im=slot('v'+(((i%6)+6)%6),'영상·썸네일 '+((((i%6)+6)%6)+1));if(im)cover(im,x,y,w,h);else art(i,x,y,w,h,ph)});
const thumb=(i,x,y,w,h,r,o)=>{o=o||{};vid(i,x,y,w,h,r,o.ph);if(o.dur!==0)ui(()=>{const s=o.d||vd(i)[4],z=w<200?11:12,q=tw(s,z,600)+9;rr(x+w-q-6,y+h-q*0+(-22),q,18,4,'rgba(0,0,0,.8)');txt(s,x+w-6-q/2,y+h-9,z,600,W,'center')});if(o.pr)ui(()=>{rr(x,y+h-3,w,3,0,'rgba(255,255,255,.35)');rr(x,y+h-3,w*o.pr,3,0,RED)})};
const ava=(i,x,y,r)=>media(x-r,y-r,r*2,r*2,r,()=>{i=((i%6)+6)%6;const im=slot('ch'+i,'채널 사진 '+(i+1));if(im)return cover(im,x-r,y-r,r*2,r*2);rr(x-r,y-r,r*2,r*2,0,grad(x-r,y-r,x+r,y+r,[CO[i][1],CO[i][0]]));txt(Array.from(vd(i)[1])[0],x,y+r*.36,r,700,'#fff','center')});
const me=(x,y,r)=>media(x-r,y-r,r*2,r*2,r,()=>{const im=slot('me','내 프로필 사진');if(im)return cover(im,x-r,y-r,r*2,r*2);rr(x-r,y-r,r*2,r*2,0,'#7c4dff');txt(T('J'),x,y+r*.36,r,700,'#fff','center')});
/* ── 글 ── */
const wrapT=(s,w,z,m,n)=>{const a=Array.from(String(s)),out=[];let cur='';a.forEach(ch=>{if(tw(cur+ch,z,m)>w&&cur){out.push(cur);cur=ch.trim()?ch:''}else cur+=ch});if(cur)out.push(cur);if(n&&out.length>n){out.length=n;out[n-1]=cut(out[n-1]+'…',w,z,m)}return out};
const para=(s,x,y,w,z,m,c,n,lh)=>{const a=wrapT(s,w,z,m,n);a.forEach((q,i)=>txt(q,x,y+i*(lh||z*1.35),z,m,c));return a.length};
/* ── 버튼 ── */
const pill=(x,y,w,h,s,o)=>{o=o||{};const p=P();G({s:1-.06*(o.p||0),x:x+w/2,y:y+h/2},()=>{rr(x,y,w,h,h/2,o.bg||p.chip);let X=x+w/2;if(o.ic){const q=tw(s,o.z||14,600);X=x+w/2+(s?11:0);icon(o.ic,s?X-q/2-13:x+w/2,y+h/2,o.is||18,o.c||p.ink)}if(s)txt(s,X,y+h/2+5,o.z||14,600,o.c||p.ink,'center')})};
const subBtn=(x,y,k,o)=>{o=o||{};const p=P(),bw=Math.max(62,tw(L('구독','Subscribe'),14,600)+30),w=lerp(bw,106,k);x+=w-62;G({s:1-.06*(o.p||0),x:x+w/2,y:y+18},()=>{if(k<.5){rr(x-(w-62),y,w,36,18,p.sel);txt(L('구독','Subscribe'),x-(w-62)+w/2,y+23,14,600,p.selt,'center')}else{const X=x+62-w;rr(X,y,w,36,18,p.chip);icon(o.bl===2?'bell':'bell',X+22,y+18,18,p.ink);if(o.bl===2)line([[X+15,y+11],[X+29,y+25]],p.ink,1.600);txt(L('구독중','Subscribed'),X+58,y+23,13.500,600,p.ink,'center');icon('down',X+w-14,y+18,12,p.ink)}});return w};
const sw=(x,y,on,c)=>{rr(x,y,46,26,13,on>.5?(c||RED):'#78788029');G({a:1-on},()=>rr(x,y,46,26,13,O.dark?'#39393d':'#e9e9ea'));shade(4,1,'rgba(0,0,0,.2)',()=>cir(x+13+20*on,y+13,11,'#fff'))};
const spin=(x,y,r,t,c,w)=>{const g=C(),a=t*6.500;g.save();g.strokeStyle=c||RED;g.lineWidth=w||3.500;g.lineCap='round';g.beginPath();g.arc(x,y,r,a,a+PI*(1.100+.5*Math.sin(t*3.500)));g.stroke();g.restore()};
/* ── 홈 상단·카테고리·카드·탭 막대 ── */
const CHIP=()=>[L('전체','All'),L('구독','Subs'),L('음악','Music'),L('게임','Gaming'),L('실시간','Live'),L('요리','Cooking'),L('여행','Travel'),L('뉴스','News')];
const top=(o)=>{o=o||{};const p=P(),y=o.y==null?79:o.y;ui(()=>{if(o.bg!==0)rr(0,0,393,y+25,0,p.bg);logo(14,y,p.ink);[['cast',279],['bell',320],['search',361]].forEach((q,i)=>{G({s:1-.12*((o.p||[])[i]||0),x:q[1],y},()=>icon(q[0],q[1],y,24,p.ink));if(i===1&&o.badge!==0){rr(q[1]+3,y-14,o.badge>9?22:17,15,7.500,RED);txt(String(o.badge||3),q[1]+(o.badge>9?14:11.500),y-2.700,10.500,700,W,'center')}})})};
const chips=(y,sel,o)=>{o=o||{};const p=P(),a=CHIP(),off=o.off||0;ui(()=>{rr(0,y-4,393,40,0,p.bg);let x=12-off;rr(x,y,40,32,8,p.chip);icon('compass',x+20,y+16,20,p.ink);x+=48;a.forEach((s,i)=>{const w=tw(s,14,600)+24,k=typeof sel==='number'?(i===sel?1:0):(sel[i]||0);rr(x,y,w,32,8,p.chip);G({a:k},()=>rr(x,y,w,32,8,p.sel));txt(s,x+w/2,y+21,14,600,k>.5?p.selt:p.ink,'center');chips.X[i]=x+w/2;x+=w+8})})};chips.X=[];
const CH=322;
const card=(i,y,o)=>{o=o||{};const p=P(),v=vd(i);G({a:o.a,dy:o.dy||0,s:o.s,x:196,y:y+150},()=>{thumb(i,0,y,393,221,0,{ph:o.ph,pr:o.pr});ui(()=>{ava(i,30,y+252,18);const n=para(v[0],60,y+251,290,15,600,p.ink,2,20);txt(cut(v[1]+' · '+v[2]+' · '+v[3],290,12.500,400),60,y+251+n*20,12.500,400,p.sub);icon('dots',378,y+245,20,p.ink)})})};
const skel=(y,t)=>{const p=P(),k=.75+.25*Math.sin(t*5);ui(()=>G({a:k},()=>{rr(0,y,393,221,0,p.sk);cir(30,y+252,18,p.sk);rr(60,y+238,280,15,4,p.sk);rr(60,y+262,190,13,4,p.sk)}))};
const feed=(y0,sc,o)=>{o=o||{};const L0=o.list||[0,1,2,3,4,5];L0.forEach((i,j)=>{const y=y0+j*CH-sc;if(y>-CH&&y<852){if(o.sk&&o.sk>j*.12&&anim())skel(y,o.t||0);else{const c=Object.assign({},o.co&&o.co(j,y)||{});if(!anim()){delete c.a;delete c.dy}card(i,y,c)}}})};
const TABS=()=>[['home','homeo',L('홈','Home')],['shortsf','shorts',T('Shorts')],['plus','plus',''],['subsf','subs',L('구독','Subscriptions')],['me','me',L('내 페이지','You')]];
const TX=i=>[49,147,246,49,344][i];
const tabbar=(sel,o)=>{o=o||{};const p=o.dark?{bg:'rgba(15,15,15,.96)',ink:'#f1f1f1',ln:'#2b2b2b'}:P();ui(()=>{rr(0,769,393,83,0,o.dark?'#0f0f0f':p.bg);rr(0,769,393,.7,0,p.ln);TABS().forEach((q,i)=>{if(i===3)return;/* 구독은 2026년 개편으로 홈 위 칩으로 이동 */const x=TX(i),j=sel===3?0:sel,k=typeof j==='number'?(i===j?1:0):(j[i]||0),pr=(o.p||[])[i]||0;G({s:1-.12*pr,x,y:793},()=>{if(i===2){cir(x,793,19,o.dark||O.dark?'#272727':'#f2f2f2');line([[x-9,793],[x+9,793]],p.ink,1.900);line([[x,784],[x,802]],p.ink,1.900)}else if(i===4){if(k>.5)cir(x,791,14,p.ink);me(x,791,12)}else icon(k>.5?q[0]:q[1],x,791,25,p.ink);if(q[2])txt(q[2],x,819,10,k>.5?700:500,p.ink,'center')})})})};
/* ── 재생 화면(세로) ── 영상 y 54~275 */
const VY=54,VH=221;
const tfmt=s=>{s=Math.max(0,Math.round(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),q=s%60;return(h?h+':'+String(m).padStart(2,'0'):m)+':'+String(q).padStart(2,'0')};
const dsec=i=>{const a=vd(i)[4].split(':').map(Number);return a.reduce((s,v)=>s*60+v,0)};
const vframe=(o)=>{o=o||{};const x=o.x||0,y=o.y==null?VY:o.y,w=o.w||393,h=o.h||VH,i=o.i||0;vid(i,x,y,w,h,o.r||0,o.ph);if(o.j!=null&&o.jk>0)G({a:o.jk},()=>vid(o.j,x,y,w,h,o.r||0,o.ph))};
/* 컨트롤: k 보이기, pp 0 재생중 1 일시정지, pos 0~1, cc 자막 켜짐, au 자동재생, ld 로딩, fs 가로 전체 화면(852×393) */
const ctl=(o)=>{o=o||{};const x=o.x||0,y=o.y==null?VY:o.y,w=o.w||393,h=o.h||VH,k=o.k||0,pos=o.pos||0,cy=y+h/2,dur=dsec(o.i||0),fs=o.fs,BG='rgba(20,20,20,.42)',m=fs?1.3:1,R=x+w;
 const pY=fs?y+h-72:y+h-1.500,px=fs?x+44:x,pw=fs?w-88:w,th=lerp(2.500,fs?4:3,k);
 ui(()=>{if(o.ld&&anim())spin(x+w/2,cy,18*m,o.t||0,'#fff',3.500);
  G({a:k},()=>{rr(x,y,w,h,0,'rgba(0,0,0,.3)');if(fs)rr(x,y+h*.45,w,h*.55,0,grad(0,y+h*.45,0,y+h,['rgba(0,0,0,0)','rgba(0,0,0,.6)']));const tY=y+(fs?36:24),e=fs?52:28,gp=fs?56:42;cir(x+(fs?46:25),tY,17*m,BG);icon('down',x+(fs?46:25),tY+1,20*m,W);
   const au=o.au==null?1:o.au,X0=R-e-gp*3-(fs?6:5);rr(X0-25*m,tY-17*m,R-e+20*m-X0+25*m,34*m,17*m,BG);rr(X0-16*m,tY-7*m,32*m,14*m,7*m,'rgba(255,255,255,.38)');const ax=X0+lerp(-9,9,au)*m;cir(ax,tY,9.500*m,au>.5?'#fff':'#dcdcdc');icon(au>.5?'play':'pause',ax+(au>.5?.5:0),tY,10*m,'#0f0f0f');
   icon('cast',R-e-gp*2,tY,20*m,W);icon('cc',R-e-gp,tY,22*m,W);if(o.cc)rr(R-e-gp-9*m,tY+10.500*m,18*m,2.500*m,1.200,RED);icon('gear',R-e,tY,21*m,W);
   if(!(o.ld&&anim())){const pp=o.pp||0,d=fs?132:90;[['prev',-d],['next',d]].forEach(q=>{cir(x+w/2+q[1],cy,22*m,BG);icon(q[0],x+w/2+q[1],cy,22*m,W)});G({s:1-.1*(o.ppp||0),x:x+w/2,y:cy},()=>{cir(x+w/2,cy,31*m,BG);G({a:1-pp},()=>icon('pause',x+w/2,cy,34*m,W));G({a:pp},()=>icon(o.end?'replay':'play',x+w/2+(o.end?0:2),cy,34*m,W))})}
   const z=fs?15:12.500,a=tfmt(pos*dur),b=' / '+vd(o.i||0)[4],aw=tw(a,z,600),bw=tw(b,z,500),bY=fs?pY-30:y+h-23,bx=fs?x+44:x+10,bh=fs?32:26;rr(bx,bY-bh/2,aw+bw+22,bh,bh/2,BG);txt(a,bx+10,bY+z*.36,z,600,W);txt(b,bx+11+aw,bY+z*.36,z,500,'rgba(255,255,255,.8)');cir(R-(fs?60:24),bY,bh/2+1,BG);icon(fs?'exitf':'full',R-(fs?60:24),bY,fs?20:16,W)});
  G({a:fs?k:1},()=>{rr(px,pY-th/2,pw,th,fs?2:0,'rgba(255,255,255,'+lerp(.25,.35,k)+')');rr(px,pY-th/2,pw*(o.buf||Math.min(1,pos+.15)),th,fs?2:0,'rgba(255,255,255,.35)');rr(px,pY-th/2,pw*pos,th,fs?2:0,RED);
  const sk=Math.max(k,o.drag||0);if(sk>0)cir(px+pw*pos,pY,lerp(0,6.500,sk)*(1+.4*(o.drag||0))*m,RED)})})};
/* 영상 아래 정보. 위치는 PIy에 담김 */
const PIy={};
const hnd=v=>'@'+String(v).toLowerCase().replace(/ /g,'');
const pinfo=(o)=>{o=o||{};const p=P(),i=o.i||0,v=vd(i),y=(o.y||275)-(o.sc||0);ui(()=>{rr(0,y,393,900,0,p.bg);const n=para(v[0],14,y+30,362,18,700,p.ink,2,24);let Y=y+30+n*24;const mt=hnd(v[1])+' · '+v[2]+' · '+v[3]+'  ',mw=tw(mt,12.500,400);txt(mt,14,Y,12.500,400,p.sub);txt(L('...더보기','...more'),16+mw,Y,12.500,700,p.ink);PIy.more=[38+mw,Y-4];
 Y+=36;const lk=o.lk||0,dl=o.dl||0;let X=14-(o.ax||0);ava(i,X+16,Y,16);PIy.ch=[X+16,Y];X+=40;const sw0=subBtn(X,Y-18,o.sb||0,{p:o.sbp,bl:o.bl});PIy.sub=[X+sw0/2,Y];X+=sw0+8;
 const lc=L(lk>.5?'1.3만':'1.2만',lk>.5?'13K':'12K'),lw=tw(lc,13.500,600)+46;G({s:1-.06*(o.lkp||0),x:X+50,y:Y},()=>{rr(X,Y-18,lw+48,36,18,p.chip);icon(lk>.5?'likef':'like',X+21,Y,19,p.ink);txt(lc,X+34,Y+5,13.500,600,p.ink);rr(X+lw+3,Y-10,1,20,0,p.ln);icon(dl>.5?'dislikef':'dislike',X+lw+25,Y+1,19,p.ink)});PIy.like=[X+24,Y];PIy.dis=[X+lw+25,Y];X+=lw+56;
 [['share',''],['ask',''],['save',L('저장','Save')],['dl',L('오프라인 저장','Download')],['flag',L('신고','Report')]].forEach((q,j)=>{const w=q[1]?tw(q[1],13.500,600)+50:46;if(j===1){rr(X,Y-18,w,36,18,p.chip);spark(X+w/2,Y,9.500,p.ink)}else pill(X,Y-18,w,36,q[1],{ic:q[0],z:13.500,is:q[1]?18:20,p:(o.ap||[])[j]});PIy[q[0]]=[X+w/2,Y];X+=w+8});
 Y+=32;rr(12,Y,369,82,12,p.chip);txt(K.F('댓글','Comments'),24,Y+26,14,700,p.ink);txt(L('1.2천','1.2K'),24+tw(K.F('댓글','Comments'),14,700)+6,Y+26,14,400,p.sub);cir(353,Y+21,3,p.ink);cir(364,Y+21,3,O.dark?'#6a6a6a':'#b5b5b5');const c1=YT.CM&&O.opt.cmts&&YT.CM()[0];if(c1)YT.face(c1,36,Y+55,12);else ava(2,36,Y+55,12);const c0=O.opt.cmts&&O.opt.cmts[0];txt(c0?K.F(cut(c0.x,300,13,400),cut(c0.x,300,13,400)):cut(L('영상 분위기 너무 좋아요. 밤에 틀어두기 딱이에요','Love the vibe. Perfect for late nights'),300,13,400),56,Y+60,13,400,p.ink);PIy.cmt=[196,Y+41];PIy.cy=Y;
 Y+=98;PIy.rel=Y;if(o.rel!==0)[1,2,3].forEach((j,q)=>card(i+j,Y+q*CH))})};
/* 질문하기(별 모양) */
const spark=(x,y,r,c)=>{const g=C(),q=r*.2;g.fillStyle=c;g.beginPath();g.moveTo(x,y-r);g.quadraticCurveTo(x+q*.6,y-q*.6,x+r,y);g.quadraticCurveTo(x+q*.6,y+q*.6,x,y+r);g.quadraticCurveTo(x-q*.6,y+q*.6,x-r,y);g.quadraticCurveTo(x-q*.6,y-q*.6,x,y-r);g.fill()};
const player=(o)=>{o=o||{};const p=P();rr(0,0,393,VY+VH,0,'#000');if(o.info!==0)pinfo(o);vframe(o);ctl(o.c?Object.assign({i:o.i},o.c):{i:o.i})};
/* ── 미니 플레이어: 탭 막대 위에 떠 있는 작은 영상 창(왼쪽 위 재생, 오른쪽 위 닫기, 아래 빨간 진행 줄). o.hd 옆에 숨겼을 때 손잡이(±1 방향) ── */
const MW=216,MH=122,MX=167,MY=635;
const mini=(o)=>{o=o||{};const x=MX+(o.dx||0),y=MY+(o.dy||0);G({a:o.a,s:o.s,x:x+MW/2,y:y+MH/2},()=>{ui(()=>shade(18,5,'rgba(0,0,0,.35)',()=>rr(x,y,MW,MH,12,'#000')));K.clip(x,y,MW,MH,12,()=>{thumb(o.i||0,x,y,MW,MH,0,{dur:0,ph:o.ph});if(o.j!=null&&o.jk>0)G({a:o.jk},()=>thumb(o.j,x,y,MW,MH,0,{dur:0}));
 ui(()=>G({a:o.u==null?1:o.u},()=>{const pp=o.pp||0,Y=y+24,B='rgba(0,0,0,.45)';G({s:1-.12*(o.ppp||0),x:x+24,y:Y},()=>{cir(x+24,Y,16,B);G({a:1-pp},()=>icon('pause',x+24,Y,19,W));G({a:pp},()=>icon('play',x+25,Y,19,W))});G({s:1-.12*(o.xp||0),x:x+MW-24,y:Y},()=>{cir(x+MW-24,Y,16,B);icon('x',x+MW-24,Y,19,W,2)});rr(x,y+MH-3,MW,3,0,'rgba(255,255,255,.35)');rr(x,y+MH-3,MW*(o.pos||.18),3,0,RED)}))})});
 if(o.hk>0)ui(()=>{const r=o.hd>0,X=r?393-26*o.hk:-40+26*o.hk;G({a:o.hk},()=>{shade(10,2,'rgba(0,0,0,.3)',()=>rr(X,y+MH/2-34,40,68,14,'#272727'));const cx=r?X+13:X+27;line(r?[[cx+3,y+MH/2-8],[cx-4,y+MH/2],[cx+3,y+MH/2+8]]:[[cx-3,y+MH/2-8],[cx+4,y+MH/2],[cx-3,y+MH/2+8]],'#fff',2.400)})})};
/* ── 시트·메뉴·대화상자·알림 ── */
const dim=k=>ui(()=>G({a:k},()=>rr(-2,-2,860,860,0,'rgba(0,0,0,.6)')));
const sheet=(k,y,f,o)=>{o=o||{};const p=P(),h=852-y;if(k<=0)return;ui(()=>G({dy:(1-k)*(h+30)},()=>{shade(20,0,'rgba(0,0,0,.25)',()=>rr(o.x||0,y,o.w||393,h+40,o.r||16,o.bg||p.sh));rr(176.500,y+8,40,4,2,O.dark?'#555':'#ccc');f(y)}))};
const rows=(y,a,o)=>{o=o||{};const p=P();a.forEach((q,i)=>{const Y=y+i*(o.h||52),hl=(o.hl||[])[i]||0;if(hl>0)rr(0,Y,393,o.h||52,0,O.dark?'rgba(255,255,255,'+.1*hl+')':'rgba(0,0,0,'+.06*hl+')');if(q[0])icon(q[0],32,Y+(o.h||52)/2,22,q[2]||p.ink);txt(q[1],q[0]?66:22,Y+(o.h||52)/2+5.500,15,400,q[2]||p.ink);if(q[3])txt(q[3],372,Y+(o.h||52)/2+5,14,400,p.sub,'right')})};
const menu=(k,a,o)=>{o=o||{};const h=a.length*52+44;dim(k*.8);sheet(k,852-h-(o.b||0),y=>rows(y+26,a,o))};
const MOREV=()=>[['pl',L('현재 재생목록에 추가','Add to queue')],['clock',L('나중에 볼 동영상에 저장','Save to Watch later')],['save',L('재생목록에 저장','Save to playlist')],['dl',L('오프라인 저장','Download video')],['share',L('공유','Share')],['x',L('관심 없음','Not interested')],['user',L('채널 추천 안함',"Don't recommend channel")],['flag',L('신고','Report')]];
const dlg=(k,ti,bd,bs,o)=>{o=o||{};if(k<=0)return;const p=P(),lines=bd?wrapT(bd,270,14.500,400):[],h=70+lines.length*20+52,y=426-h/2;dim(k*.8);ui(()=>G({a:c01(k*2),s:lerp(.9,1,k),x:196,y:426},()=>{rr(32,y,329,h,14,p.sh);txt(ti,56,y+40,17,700,p.ink);lines.forEach((q,i)=>txt(q,56,y+70+i*20,14.500,400,p.sub));let X=338;bs.slice().reverse().forEach((b,i)=>{const w=tw(b[0],14.500,600)+28;X-=w;const pr=(o.pr||[])[bs.length-1-i]||0;if(pr>0)rr(X,y+h-46,w,36,18,O.dark?'rgba(255,255,255,'+.12*pr+')':'rgba(0,0,0,'+.07*pr+')');txt(b[0],X+w/2,y+h-23,14.500,600,b[1]?BLU:p.ink,'center');X-=6})}))};
const toast=(k,s,a,o)=>{o=o||{};if(k<=0)return;const y=o.y||(o.tab===0?780:o.mini?640:700);ui(()=>G({a:c01(k*1.6),dy:(1-k)*30},()=>{shade(10,2,'rgba(0,0,0,.25)',()=>rr(12,y,369,48,8,'#323232'));txt(cut(s,a?250:340,14,400),28,y+29,14,400,'#fff');if(a)txt(a,365,y+29,14,600,BLU,'right')}))};
const tp=SF.tp,ty=SF.ty,kbd=PO.kbd,caret=PO.caret,KT=852-KY.KH;
/* 화면 바탕 */
const bgp=()=>ui(()=>rr(-2,-2,400,860,0,P().bg));
const hdr=(s,o)=>{o=o||{};const p=P();ui(()=>{rr(0,0,393,104,0,p.bg);icon('back',24,79,24,p.ink);if(s)txt(cut(s,250,18,700),56,85,18,700,p.ink);(o.ic||['search','dots']).forEach((n,i)=>icon(n,n==='dots'?375:330-i*0,79,22,p.ink))})};
window.YT={LDO,anim,ap,RED,BLU,P,dk,LYO,media,ui,bc,V,LV,LZ,icon,logo,VD,vd,art,vid,thumb,ava,me,wrapT,para,pill,subBtn,sw,spin,CHIP,top,chips,CH,card,skel,feed,TABS,tabbar,TX,VY,VH,tfmt,dsec,vframe,ctl,spark,hnd,PIy,pinfo,player,MW,MH,MX,MY,mini,dim,sheet,rows,menu,MOREV,dlg,toast,tp,ty,kbd,caret,KT,bgp,hdr};
})();

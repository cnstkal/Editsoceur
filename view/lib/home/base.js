/* 잠금 화면·홈 화면 공통 부품: 배경·시계·위젯·알림·앱 아이콘·앱 화면·키보드. 화면 좌표는 393×852 */
(function(){
const {O,clamp,lerp,E,Lin,S,IO,rnd,P,L,T,G,slot,cover,clip,rr,cir,line,grad,shade,glass,txt,tw,wrap,ic,touch,press}=K,{mid,check}=FID,C=()=>K.c(),PI=Math.PI,W='#fff',B='#0a84ff';
K.FOLD=['','01_LockScreen','02_Clock_Date','03_LockScreen_Customization','04_LockScreen_Widgets','05_LockScreen_Notifications','06_Flashlight_Camera','07_HomeScreen_Transition','08_App_Icons','09_App_Folders','10_HomeScreen_Widgets','11_Spotlight_Search','12_App_Switcher','13_App_Transitions'];
const SW=393,SH=852,SR=55,ink=()=>P().ink;
/* 화면 크기 묶음을 중심 (x,y), 배율 s로 놓기 */
const at=(x,y,s,fn,o)=>G(Object.assign({dx:x-SW*s/2,dy:y-SH*s/2,s,x:0,y:0},o),fn);
const scr=(fn,r)=>clip(0,0,SW,SH,r==null?SR:r,fn);
/* 배경 사진 */
const WP=[['#2f62d9','#86b8ff','#ffdcc0','#1b3a86'],['#3a1c70','#c45fa8','#ffb68c','#22114a'],['#0e5a5e','#5cbda8','#ecf5cc','#0a3b43'],['#1d2230','#56607a','#c3cad8','#10131c']];
const wall=i=>{i=i||0;const im=slot('wall'+i,'배경 사진 '+(i+1));if(im){cover(im,0,0,SW,SH);return}const p=WP[i%4],c=C();c.fillStyle=grad(0,0,0,SH*.8,[p[0],p[1],p[2]]);c.fillRect(-2,-2,SW+4,SH+4);cir(SW*(.72-.14*i),SH*.47,40,'rgba(255,255,255,.6)');
  for(let j=0;j<3;j++)G({a:.42+.28*j},()=>{const g=C();g.fillStyle=p[3];g.beginPath();g.moveTo(-2,SH+2);for(let q=0;q<=30;q++){const v=q/30;g.lineTo(-2+(SW+4)*v,SH*(.62+.12*j)-SH*.045*Math.sin(v*(4+j*1.3)+i*1.9+j*2.2)-SH*.014*Math.sin(v*12+i+j))}g.lineTo(SW+2,SH+2);g.fill()})};
/* 시계. o:{c 색,z 크기,w 굵기,sy 세로 늘임} */
const TIME=()=>T('9:41'),DATE=()=>L('12월 24일 목요일','Thursday, December 24');
const clock=(x,y,o)=>{o=o||{};G({sy:o.sy||1,x,y:y-(o.z||108)*.72},()=>mid(TIME(),x,y,o.z||108,o.w||600,o.c||W))};
/* 잠금 화면 위젯: bat·temp(원 74) cal(직사각형 158×74) */
const lwid=(n,x,y,k,o)=>{k=k==null?1:k;const w=n==='cal'?158:74;G({a:k*1.6,s:lerp(.5,1,k),x:x+w/2,y:y+37},()=>{if(n==='cal'){rr(x,y,3.5,74,2,'rgba(255,255,255,.9)');txt(L('오전 11:00','11:00 AM'),x+13,y+20,14,500,'rgba(255,255,255,.8)');txt(L('팀 회의','Team Meeting'),x+13,y+42,17,600,W);txt(L('회의실 2','Room 2'),x+13,y+63,14,500,'rgba(255,255,255,.8)');return}
  cir(x+37,y+37,37,'rgba(0,0,0,.16)');const c=C(),v=n==='bat'?.78:.55;c.lineCap='round';c.lineWidth=5.5;[[1,'rgba(255,255,255,.3)'],[v,W]].forEach(q=>{c.beginPath();c.arc(x+37,y+37,31,.75*PI,.75*PI+1.5*PI*q[0]);c.strokeStyle=q[1];c.stroke()});if(n==='bat'){mid(T('78'),x+37,y+43,19,700,W);rr(x+28,y+55,16,8,2.5,null,W,1.4);rr(x+30,y+57,9.5,4,1,W)}else{mid(T('23'),x+37,y+44,21,700,W);mid(T('18  27'),x+37,y+67,9.5,600,W)}})};
/* 손전등 그림 */
const torch=(x,y,s,c)=>{const g=C();g.save();g.translate(x,y);g.scale(s/24,s/24);g.fillStyle=c;g.beginPath();g.roundRect(-5.5,-11,11,3.4,1.2);g.fill();g.beginPath();g.moveTo(-5.5,-6.2);g.lineTo(5.5,-6.2);g.quadraticCurveTo(5.5,-2.5,3.2,-.6);g.lineTo(3.2,9.4);g.quadraticCurveTo(3.2,11,1.6,11);g.lineTo(-1.6,11);g.quadraticCurveTo(-3.2,11,-3.2,9.4);g.lineTo(-3.2,-.6);g.quadraticCurveTo(-5.500,-2.5,-5.5,-6.2);g.fill();g.globalCompositeOperation='destination-out';g.beginPath();g.roundRect(-1.2,1,2.4,4.6,1.2);g.fill();g.restore()};
/* 아래쪽 둥근 버튼. on 0~1 켜짐, p 눌림 */
const lbtn=(n,x,y,on,p)=>{on=clamp(on||0,0,1);G({s:1-.12*(p||0)+.0*on,x,y},()=>{cir(x,y,26,'rgba(40,40,48,.42)','rgba(255,255,255,.28)',1);G({a:on},()=>cir(x,y,26,W));const f=c=>n==='torch'?G({a:.999-.01},()=>torch(x,y,25,c)):ic('camera',x,y,25,c,2.1);G({a:1-on},()=>f(W));if(on>0)G({a:on},()=>f(n==='torch'?B:'#000'))})};
/* 잠금 화면 글자·버튼 묶음. o:{d,c,w,b 각 투명도, dy, ck:시계 옵션, wid:위젯 목록} */
const lockui=o=>{o=o||{};const v=n=>o[n]==null?1:o[n];G({dy:o.dy||0},()=>{G({a:v('d')},()=>mid(DATE(),SW/2,112,21,600,(o.ck&&o.ck.c)||W));G({a:v('c')},()=>clock(SW/2,212,o.ck));G({a:v('w')},()=>{(o.wid||['cal','bat','temp']).reduce((x,n)=>{lwid(n,x,250);return x+(n==='cal'?174:90)},35)})});G({a:v('b')},()=>{lbtn('torch',62,776);lbtn('camera',SW-62,776)})};
/* ── 앱 ── */
const APPS=[['전화','Phone','#5ee077','#28b445','call'],['사진첩','Gallery','#ffd25e','#ff8a3c','photo'],['카메라','Camera','#b9bdc6','#7b808b','camera'],['음악','Tunes','#ff6b83','#f5264c','note'],['지도','Maps','#66d6b2','#1f9d86','pinloc'],['메모','Notes','#ffe07a','#f2b400','edit'],['시계','Clock','#4b4b55','#17171b','clock'],['운동','Fitness','#ff8f5e','#f0452c','heart'],
['일기','Journal','#c08bff','#7a45e6','doc'],['녹음','Recorder','#ff7a7a','#c4222f','mic'],['링크','Links','#7fc4ff','#2b7de9','link'],['친구','Friends','#8fd0ff','#3a8fe0','people'],['그림','Sketch','#ffa3d1','#e0468f','brush'],['투표','Polls','#ffbf70','#ef7d1a','poll'],['깃발','Goals','#a5e36b','#4da32a','flag'],['알림판','Alerts','#ff9b8c','#e2503d','bell'],
['검색','Search','#9aa4b5','#566175','search'],['번역','Translate','#7ee0e8','#1e9fb0','translate'],['소리','Sound','#b39bff','#5a3fe0','wave'],['보관함','Files','#8ab8ff','#3b66e0','copy']];
const an=i=>L(APPS[i][0],APPS[i][1]);
const skin=(i,x,y,s,st,tint)=>{const q=APPS[i],im=slot('app'+i,'앱 아이콘: '+q[0]),X=x-s/2,Y=y-s/2,g=s*.54;clip(X,Y,s,s,s*.25,()=>{
  if(st===3)rr(X,Y,s,s,s*.25,'rgba(255,255,255,.26)');else rr(X-1,Y-1,s+2,s+2,0,st?grad(0,Y,0,Y+s,['#34343a','#131316']):grad(0,Y,0,Y+s,[q[2],q[3]]));
  if(im){G({a:st===3?.6:st===2?.55:1},()=>cover(im,X,Y,s,s));if(st===1)rr(X,Y,s,s,0,'rgba(0,0,0,.42)');if(st===2)G({a:.45},()=>rr(X,Y,s,s,0,tint))}
  else ic(q[4],x,y,g,st===1?q[2]:st===2?tint:W,2)});if(st===3)rr(X+.6,Y+.6,s-1.2,s-1.2,s*.25,null,grad(X,Y,X+s,Y+s,['rgba(255,255,255,.95)','rgba(255,255,255,.2)','rgba(255,255,255,.75)']),1.2)};
/* 아이콘 하나. o:{l 이름 투명도, st:[전,후,k], tint, r 회전, a, k 크기, x- 배지} */
const icon=(i,x,y,o)=>{o=o||{};const s=o.z||62;G({a:o.a,s:o.k==null?1:o.k,r:o.r,x,y},()=>{if(o.st&&o.st[2]>0){G({a:1-o.st[2]},()=>skin(i,x,y,s,o.st[0],o.tint));G({a:o.st[2]},()=>skin(i,x,y,s,o.st[1],o.tint))}else skin(i,x,y,s,o.st?o.st[0]:0,o.tint);if(o.dim)rr(x-s/2,y-s/2,s,s,s*.25,`rgba(0,0,0,${.3*o.dim})`);if(o.l!==0)G({a:o.l},()=>mid(an(i),x,y+s/2+17,12.5,500,o.lc||W));if(o.m>0)minus(x-s/2+4,y-s/2+4,o.m)})};
const minus=(x,y,k)=>G({a:k*2,s:k,x,y},()=>{cir(x,y,11,'rgba(205,205,212,.96)');rr(x-5,y-1.1,10,2.2,1,'#1c1c1e')});
/* 편집 상태의 흔들림 */
const jig=(t,i,k)=>k<=0?0:k*.036*Math.sin(t*23.5+(i%2?PI:0)+rnd(i+2)*1.3);
const jd=(t,i,k)=>k*.55*Math.sin(t*20+rnd(i+9)*6);
const pos=(n,y0)=>[58.5+(n%4)*92,(y0==null?48:y0)+Math.floor(n/4)*98];
/* ── 홈 화면 위젯 ── weather cal music todo ring */
const NM={weather:['날씨','Weather'],cal:['캘린더','Calendar'],music:['음악','Tunes'],todo:['할 일','To-Do'],ring:['배터리','Batteries']};
const hw=(n,x,y,w,h,o)=>{o=o||{};const X=x+17,big=w>200,c=C;clip(x,y,w,h,25,()=>{
  if(n==='weather'){rr(x,y,w,h,0,grad(0,y,0,y+h,['#2f76d8','#79b7f5']));txt(L('서울','Seoul'),X,y+31,17,600,W);txt(T('23°'),X,y+73,42,400,W);cir(X+9,y+(h>200?103:h-62),8,'#ffd84d');txt(L('맑음','Sunny'),X,y+(h>200?134:h-34),14,600,W);txt(L('최고 27° 최저 18°','H:27° L:18°'),X,y+(h>200?153:h-15),13,500,W);
    if(big)for(let i=0;i<4;i++){const a=x+w-190+i*50;mid((i+10)+(O.lang==='en'?'':'시'),a,y+38,13,500,'rgba(255,255,255,.85)');cir(a,y+68,9,'#ffd84d');mid(22+i+'°',a,y+104,15,600,W)}
    if(h>200)for(let i=0;i<4;i++){const Y=y+186+i*42;line([[X,Y-14],[x+w-17,Y-14]],'rgba(255,255,255,.25)',.8);txt(L(['금','토','일','월'][i],['Fri','Sat','Sun','Mon'][i]),X,Y+12,16,600,W);cir(X+72,Y+6,8,'#ffd84d');rr(X+130,Y+4,130,5,2.5,'rgba(0,0,0,.18)');rr(X+130+i*14,Y+4,70+i*8,5,2.5,'#ffe07a');txt(26+i+'°',x+w-17,Y+12,16,600,W,'right')}}
  else if(n==='cal'){rr(x,y,w,h,0,P().card);txt(L('목요일','THURSDAY'),X,y+30,13,700,'#ff3b30');txt(T('24'),X,y+68,38,400);const e=(X,Y,s,u,col,W2)=>{rr(X,Y,3.5,36,2,col);txt(s,X+10,Y+14,14,600);txt(u,X+10,Y+32,12.500,400,P().sub)};if(big){e(x+w/2,y+20,L('팀 회의','Team Meeting'),L('오전 11:00','11:00 AM'),B);e(x+w/2,y+68,L('점심 약속','Lunch'),L('오후 1:00','1:00 PM'),'#34c759')}else e(X,y+92,L('팀 회의','Team Meeting'),L('오전 11:00','11:00 AM'),B);
    if(h>200)for(let i=0;i<31;i++){const a=X+20+(i+2)%7*44,b=y+160+Math.floor((i+2)/7)*38;if(i===23)cir(a,b-5,15,'#ff3b30');mid(String(i+1),a,b,15,500,i===23?W:null)}}
  else if(n==='music'){rr(x,y,w,h,0,grad(x,y,x+w,y+h,['#ff6f91','#a02bd6']));const im=slot('album','앨범 표지'),z=big?h-34:62;clip(X,y+17,z,z,10,()=>{if(im)cover(im,X,y+17,z,z);else{rr(X,y+17,z,z,0,grad(X,y,X+z,y+z,['#ffd36e','#ff5f8f']));for(let j=0;j<4;j++)cir(X+z*.65,y+17+z*.4,z*(.46-.11*j),'rgba(255,255,255,.2)')}});const a=big?X+z+16:X,b=big?y+40:y+h-42;txt(T('Night Drive'),a,b,15,600,W);txt(T('Blue Avenue'),a,b+19,13,500,'rgba(255,255,255,.8)');const k=clamp(o.play||0,0,1),px=big?a+20:x+w-37,py=big?y+h-44:y+38;G({s:1-.15*(o.pr||0),x:px,y:py},()=>{cir(px,py,20,'rgba(255,255,255,.28)');G({a:1-k},()=>ic('play',px+1,py,18,W));G({a:k},()=>ic('pause',px,py,18,W))});if(big&&k>0)for(let i=0;i<5;i++){const v=lerp(4,9+13*Math.abs(Math.sin((o.t||0)*(5+i)+i*2)),k);rr(px+38+i*7,py-v/2,4,v,2,W)}}
  else if(n==='todo'){rr(x,y,w,h,0,P().card);txt(L('할 일','To-Do'),X,y+31,17,700,'#ff9500');[L('물 마시기','Drink water'),L('영상 편집','Edit video'),L('산책하기','Take a walk')].slice(0,3).forEach((s,i)=>{const Y=y+58+i*(h>200?52:33),k=clamp((o.ck||[])[i]||0,0,1.2);cir(X+10,Y,10,null,k>.5?'#ff9500':P().sub,1.6);G({s:k,x:X+10,y:Y},()=>{cir(X+10,Y,10.5,'#ff9500');check(X+10,Y,20,clamp(k,0,1),W,2.4)});G({a:1-.55*clamp(k,0,1)},()=>{txt(s,X+29,Y+5.5,15.5,500);if(k>0)line([[X+29,Y],[X+29+tw(s,15.5,500)*clamp(k,0,1),Y]],ink(),1.3)})})}
  else{rr(x,y,w,h,0,P().card);[['#34c759',.82],['#34c759',.55],['#ffcc00',.18],['#34c759',.96]].forEach((q,i)=>{const s=big?(w-34)/4:(w-24)/2,a=(big?X:x+12)+s*(big?i:i%2)+s/2,b=big?y+h/2-10:y+12+(h-24)/2*(Math.floor(i/2)+.5),r=Math.min(27,s*.42),g=C();cir(a,b,r,null,P().fill,6);g.beginPath();g.arc(a,b,r,-PI/2,-PI/2+2*PI*q[1]*(o.k==null?1:o.k));g.strokeStyle=q[0];g.lineWidth=6;g.lineCap='round';g.stroke();ic(['call','clock','wave','mic'][i],a,b,r*.8,ink(),2);if(big)mid(Math.round(q[1]*100)+'%',a,b+50,15,600)})}
  });if(o.l)G({a:o.l},()=>mid(L(NM[n][0],NM[n][1]),x+w/2,y+h+17,12.5,500,W));if(o.m>0)minus(x+5,y+5,o.m)};
/* 위젯 목록에 쓰는 작은 그림 */
const wic=(n,x,y,s)=>{const a=x-s/2,b=y-s/2;if(n==='music')return skin(3,x,y,s,0);rr(a,b,s,s,s*.25,n==='weather'?grad(0,b,0,b+s,['#2f76d8','#79b7f5']):n==='ring'?'#2c2c31':W,'rgba(0,0,0,.08)',.6);if(n==='weather')cir(x,y,s*.23,'#ffd84d');else if(n==='cal'){rr(a+s*.3,b+s*.14,s*.4,s*.09,s*.04,'#ff3b30');mid(T('24'),x,y+s*.3,s*.46,500,'#000')}else if(n==='todo')[0,1,2].forEach(i=>{cir(a+s*.27,b+s*(.27+i*.23),s*.065,['#ff9500','#34c759',B][i]);rr(a+s*.42,b+s*(.245+i*.23),s*.36,s*.05,1,'#c4c4ca')});else{cir(x,y,s*.26,null,'rgba(255,255,255,.2)',s*.1);const c=C();c.beginPath();c.arc(x,y,s*.26,-PI/2,PI*.95);c.strokeStyle='#34c759';c.lineWidth=s*.1;c.lineCap='round';c.stroke()}};
/* ── 앱 화면 (안쪽만, 상태 막대 없음) ── */
const appscr=i=>{const im=slot('scr'+i,'앱 화면: '+APPS[i][0]);if(im){cover(im,0,0,SW,SH);return}const q=APPS[i],p=P();rr(-2,-2,SW+4,SH+4,0,O.dark?'#101012':'#f3f3f7');txt(an(i),24,122,34,700);
  if(i===1)for(let j=0;j<18;j++)K.pic(j,24+(j%3)*117,148+Math.floor(j/3)*117,111,111,10);
  else if(i===3){hw('music',24,150,345,158,{play:1,t:.4});for(let j=0;j<6;j++){const y=334+j*78;rr(24,y,60,60,10,grad(24,y,84,y+60,[APPS[(j*3+1)%16][2],APPS[(j*3+1)%16][3]]));rr(100,y+14,150-j%3*24,12,6,p.fill);rr(100,y+36,100,10,5,p.fill)}}
  else{rr(24,150,345,130,24,grad(24,150,369,280,[q[2],q[3]]));ic(q[4],86,215,56,W,1.8);rr(140,192,150,14,7,'rgba(255,255,255,.85)');rr(140,220,100,11,5.5,'rgba(255,255,255,.55)');for(let j=0;j<6;j++){const y=300+j*84;rr(24,y,345,72,20,p.card);cir(62,y+36,20,grad(0,y+16,0,y+56,[q[2],q[3]]));rr(96,y+20,170-(j%3)*30,12,6,p.fill);rr(96,y+42,110+(j%2)*40,10,5,p.fill)}}};
/* 아이콘(x,y,크기 s) ↔ 앱 화면. k=0 아이콘, 1 화면 */
const zoom=(k,i,x,y,s,o)=>{o=o||{};const q=clamp(k,0,1),w=lerp(s,SW,k),h=lerp(s,SH,Math.pow(q,1.25)*(k>1?k:1)),X=lerp(x,SW/2,E(q,0,.75)+(k>1?k-1:0)),Y=lerp(y,SH/2,E(q,0,.85));G({a:o.a},()=>{shade(30*q*(1-q)*4,8,`rgba(0,0,0,${.3*q*(1-q)*4})`,()=>rr(X-w/2,Y-h/2,w,h,lerp(s*.25,SR,q),'#888'));clip(X-w/2,Y-h/2,w,h,lerp(s*.25,SR,E(q,0,.35)),()=>{G({s:w/SW,x:0,y:0,dx:X-w/2,dy:Y-h/2},()=>appscr(i));G({a:1-E(q,.04,.3)},()=>{const z=Math.max(w,h)+2;skin(i,X,Y,z,0)})})})};
/* ── 알림 ── o:{k 펼침 0~1, hide 내용 숨김 0~1} */
const NT=()=>[[11,()=>L('민지','Minji'),()=>L('이따 7시에 역 앞에서 만나자! 늦지 않게 와','Meet me at the station at 7! Don’t be late')],[5,()=>L('메모','Notes'),()=>L('장보기 목록이 바뀌었어요','Your shopping list was updated')],[7,()=>L('운동','Fitness'),()=>L('오늘 목표까지 10분 남았어요','10 minutes to today’s goal')]];
const noti=(i,y,o)=>{o=o||{};const n=NT()[i],k=o.k||0,h=lerp(74,94,k),hd=o.hide||0;G({a:o.a,s:o.s,x:188.5,y:y+37,dx:o.dx,dy:o.dy},()=>{glass(6,y,365,h,25);if(o.empty)return;skin(n[0],40,y+37,40,0);txt(n[1](),72,y+31,16,600);txt(L('지금','now'),355,y+30,13,400,P().sub,'right');G({a:hd},()=>txt(L('알림','Notification'),72,y+53,15.5,400,P().sub));G({a:1-hd},()=>{const l=wrap(n[2](),282,15.5);txt(k<.5&&l.length>1?l[0].replace(/\s*$/,'')+'…':l[0],72,y+53,15.5,400);G({a:k*2-1},()=>{if(l[1])txt(l[1],72,y+74,15.5,400)})})});return h};
/* ── 키보드 ── */
const KB={ko:['ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔ','ㅁㄴㅇㄹㅎㅗㅓㅏㅣ','ㅋㅌㅊㅍㅠㅜㅡ'],en:['qwertyuiop','asdfghjkl','zxcvbnm']};
const kbd=(y,hit)=>{if(!K.kbon())return;const p=P(),key=O.dark?'#6b6b70':'#fff';glass(0,y,SW,268,30,.08);const kk=(x,Y,w,s,c)=>{rr(x,Y,w,44,9,c||key);if(s)mid(s,x+w/2,Y+30,s.length>1?16:22,400)};KB[O.lang==='en'?'en':'ko'].forEach((r,j)=>Array.from(r).forEach((s,i,a)=>{const x=SW/2-a.length*38.2/2+i*38.2+2.8,Y=y+14+j*54;kk(x,Y,32.6,s);if(hit===s)G({a:.25},()=>rr(x,Y,32.6,44,9,'#000'))}));const g=O.dark?'#46464a':'#d5d6dc';kk(8,y+122,44,'',g);ic('arrow',30,y+144,18,ink(),2);kk(SW-52,y+122,44,'',g);ic('x',SW-30,y+144,15,ink(),2);kk(8,y+176,84,'123',g);kk(98,y+176,196,O.lang==='en'?'space':'스페이스');rr(300,y+176,85,44,9,B);ic('search',342,y+198,20,W,2.6)};
/* 검색칸 */
const sfield=(x,y,w,s,ph,t)=>{glass(x,y,w,46,23,.12);ic('search',x+24,y+23,17,P().sub,2.4);txt(s||ph,x+42,y+29,17,400,s?ink():P().sub);if(t!=null&&(t*1.7%1)<.6)rr(x+43+(s?tw(s,17):0),y+13,2,20,1,B)};
/* 유리 알약 버튼(흰 글자) */
const gp=(s,x,y,w,pr,c)=>G({s:1-.07*(pr||0),x:x+w/2,y:y+19},()=>{rr(x,y,w,38,19,c||'rgba(120,120,130,.5)','rgba(255,255,255,.3)',1);mid(s,x+w/2,y+25,15.5,600,W)});
/* 전체 홈 화면. o:{jk 흔들림 정도, t, k 모여드는 정도(1=제자리), skip, wg 위젯} */
const home=o=>{o=o||{};const t=o.t||0,j=o.jk||0,k=o.k==null?1:o.k,f=(i,x,y,l)=>{if(o.skip===i)return;G({s:lerp(1.7,1,k),a:clamp(k*1.5,0,1),x:SW/2,y:SH/2},()=>icon(i,x,y+jd(t,i,j),{l,r:jig(t,i,j),m:l===0?0:j}))};
  G({s:lerp(1.7,1,k),a:clamp(k*1.5,0,1),x:SW/2,y:SH/2},()=>G({r:jig(t,31,j)*.35,x:196,y:150},()=>hw(o.wg||'weather',27,72,339,158,{l:1,m:j})));for(let i=0;i<16;i++){const p=pos(i,300);f(i,p[0],p[1])}
  G({a:clamp(k*1.5,0,1),dy:(1-k)*90},()=>{rr(14,740,SW-28,98,36,'rgba(255,255,255,.24)','rgba(255,255,255,.3)',1);for(let i=16;i<20;i++)icon(i,58.5+(i-16)*92,789+jd(t,i,j),{l:0,r:jig(t,i,j)});G({a:1-j},()=>{rr(SW/2-38,696,76,28,14,'rgba(255,255,255,.24)');ic('search',SW/2-22,710,12,W,2.8);mid(L('검색','Search'),SW/2+8,714.5,12.5,600,W)})})};
window.HM={SW,SH,SR,ink,at,scr,wall,TIME,DATE,clock,lwid,torch,lbtn,lockui,APPS,an,skin,icon,minus,jig,jd,pos,hw,wic,NM,appscr,zoom,NT,noti,kbd,sfield,gp,home,W,B};
})();

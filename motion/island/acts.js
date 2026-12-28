/* 활동 모양: 전화·음악·타이머·지도·실시간 현황·녹음·AirDrop */
(function(){
const {O,clamp,lerp,E,Lin,S,IO,L,T,G,slot,cover,clip,rr,cir,line,grad,txt,tw,ic,pic,avatar,press}=K,{mid,glyph,check}=FID,{X,Y,EW,H,W,GY,GR,RD,OR,BL,eq,arc,btn,hang,skip,jump,tmr,stw,drop,turn,car,bag,plane,home,art,ms,sec}=DI;
const R=X+EW/2,num=(s,x,y,z,w,c,al)=>txt(s,x,y+z*.35,z,w,c,al);
const who=()=>L('민지','Minji'),ini=()=>Array.from(who())[0]||'';
const M={};
/* 전화. o:{t0 통화 시작 시각,inc 울리는 중,out 발신 중,mute,ft 'a'|'v',pa,pd 버튼 눌림} */
M.call=o=>{o=o||{};const c=GR,lab=o.inc?(o.ft?L('FaceTime 통화','FaceTime Call'):L('휴대전화','mobile')):null,tm=t=>o.txt?o.txt(t):o.out?L('연결 중','calling…'):ms(sec(T('0:12'))+Math.max(0,t-(o.t0||0)));
return{h:o.ft==='v'&&!o.inc?146:84,r:42,key:c,L:[42,42,50],R:[26,42],
 lead:(x,y,s,k,t)=>{G({a:1-clamp(k*2.500,0,1)},()=>{ic(o.ft==='v'?'camera':'call',x-1,y,15.500*lerp(1,1.300,k),c,2.500);if(!o.inc&&!o.out)txt(tm(t),x+9.500,y+4.800,13.500,600,c)});G({a:clamp(k*2-.6,0,1)},()=>avatar(0,x,y,12*s,ini()))},
 trail:(x,y,k,t)=>G({a:1-clamp(k*2.500,0,1)},()=>{if(o.mute!=null)G({a:o.mute,s:lerp(.5,1,o.mute),x:x-7,y},()=>mic(x-7,y,17,RD,1));G({a:1-(o.mute||0)},()=>o.inc||o.out?[0,1,2].forEach(i=>cir(x-18+i*8,y,2.300,`rgba(48,209,88,${.3+.7*Math.pow(Math.max(0,Math.sin(Math.PI*2*(t-i*.18))),2)})`)):eq(x-9,y,5,17,c,t,1))}),
 ex:(t,l,p)=>{const y=p+42;txt(lab||tm(t),l+78,y-6,14.500,500,o.inc?GY:c);txt(who(),l+78,y+15,18.500,600,W);
  if(o.inc){btn(hang,R-92,y,24,RD,W,o.pd,25);btn(o.ft==='v'?'camera':'call',R-36,y,24,GR,W,o.pa,24)}
  else if(o.ft==='v'){btn(hang,R-36,y,24,RD,W,o.pd,25);[['camera',L('카메라','Camera')],[mic,L('소리 끔','Mute')],['wave',L('스피커','Speaker')]].forEach((q,i)=>{const x=l+70+i*116;rr(x-50,p+88,100,42,21,'rgba(255,255,255,.17)');typeof q[0]==='function'?q[0](x-24,p+109,19,W,0):ic(q[0],x-24,p+109,19,W,2.200);txt(q[1],x-8,p+114,14,600,W)})}
  else{btn('wave',R-92,y,24,'rgba(255,255,255,.2)',W,0,22);btn(hang,R-36,y,24,RD,W,o.pd,25)}},
 min:(x,y,t)=>ic('call',x,y,17,c)}};
const mic=(x,y,s,c,k)=>{ic('mic',x,y,s,c,2.200);if(k>0)line([[x-s*.4,y-s*.4],[x-s*.4+s*.8*k,y-s*.4+s*.8*k]],c,s*.1)};
/* 음악. o:{n 곡,on 재생 정도,p 진행,kind:'pod'|'book',pr 눌림} */
const SG=n=>[[L('밤 산책','Night Walk'),L('파란 창문','Blue Window')],[L('여름 끝','Late Summer'),L('모래시계','Hourglass')],[L('아침 이야기','Morning Talk'),L('매일 듣는 라디오','Daily Radio')],[L('작은 섬','The Small Island'),L('3장 · 바다','Chapter 3 · The Sea')]][n];
const HU=[['#ff9a56','#e25bd0'],['#6fdcff','#5b74ff'],['#c79bff','#8b5bff'],['#ffd36b','#ff8a3c']];
M.music=o=>{o=o||{};const n=o.n==null?(o.kind==='pod'?2:o.kind==='book'?3:0):o.n,on=t=>o.on==null?1:o.on,cl=u=>u<.5?HU[n][0]:HU[n][1];return{h:192,r:42,key:HU[n][0],L:[52,50,62],R:[24,50],
 lead:(x,y,s,k)=>art(n,x,y,24.500*(1+(s-1)*.98),lerp(6,12,k)),
 trail:(x,y,k,t)=>eq(x-lerp(8.500,10,k),y,o.kind==='book'?4:6-(k<.5?1:0),lerp(17,24,k),cl,t,on(t),lerp(2.400,2.800,k)),
 ex:(t,l,p)=>{const s=SG(n),q=o.p==null?.32+.004*t:o.p,len=sec(T(o.kind==='pod'?'42:10':o.kind==='book'?'18:30':'3:24'));clip(l+96,p,EW-150,90,0,()=>{txt(s[0],l+96,p+46,18,600,W);txt(s[1],l+96,p+68,16,400,GY)});txt(ms(len*q),l+24,p+111,12.500,500,GY);txt('-'+ms(len*(1-q)),R-24,p+111,12.500,500,GY,'right');const a=l+62,w=EW-128;rr(a,p+103.500,w,6,3,'rgba(255,255,255,.24)');rr(a,p+103.500,Math.max(6,w*q),6,3,W);
  const y=p+154,ofs=66,pp=o.pr||0;if(o.kind){[['-',-1],['+',1]].forEach((d,i)=>{const cx=X+d[1]*ofs;jump(cx,y,34,W,d[1],T(i?'30':'15'))})}else{G({s:1-.14*(o.pb||0),x:X-ofs,y},()=>skip(X-ofs,y,32,W,-1));G({s:1-.14*(o.pn||0),x:X+ofs,y},()=>skip(X+ofs,y,32,W,1))}const v=on(t);G({s:1-.14*pp,x:X,y},()=>{G({a:v,s:lerp(.6,1,v),x:X,y},()=>ic('pause',X,y,38,W));G({a:1-v,s:lerp(1,.6,v),x:X,y},()=>ic('play',X+2,y,36,W))});ic('wave',R-40,y,22,GY,2.200)},
 min:(x,y,t)=>art(n,x,y,24.500,7)}};
/* 타이머. o:{v(t) 남은 초,tot,on 1 실행 0 멈춤,pr} */
M.timer=o=>{const v=o.v,tot=o.tot||300,on=o.on==null?1:o.on;return{h:84,r:42,key:OR,cw:222,L:[98,42,17],R:[24,50],
 lead:(x,y,s,k,t)=>G({a:1-clamp(k*3,0,1)},()=>tmr(x,y,19.500,OR,clamp(v(t)/tot,0,1))),
 trail:(x,y,k,t)=>G({a:o.bl?o.bl(t):1},()=>num(ms(Math.ceil(v(t))),x+lerp(2,0,k),y,lerp(15.500,42,k),k>.5?400:600,OR,'right')),
 ex:(t,l,p)=>{const y=p+42;G({s:1-.1*(o.pr||0),x:l+40,y},()=>{cir(l+40,y,26,'rgba(255,159,10,.28)');G({a:on},()=>ic('pause',l+40,y,28,OR));G({a:1-on},()=>ic('play',l+42,y,26,OR))});btn('x',l+100,y,26,'rgba(255,255,255,.2)',W,0,19);txt(o.nm?o.nm():L('타이머','Timer'),R-24-tw(ms(Math.ceil(v(t))),42,400)-9,p+61,15.500,500,OR,'right')},
 min:(x,y,t)=>{arc(x,y,14.500,clamp(v(t)/tot,0,1),OR,2.200,'rgba(255,159,10,.25)');num(v(t)>=60?String(Math.ceil(v(t)/60)):String(Math.ceil(v(t))),x,y,12.500,700,OR,'center')}}};
/* 스톱워치. o:{v(t),lap(t)->[번호,초],on} */
const cs=v=>ms(v)+'.'+String(Math.floor(v*100%100)).padStart(2,'0');
M.watch=o=>({h:o.lap?112:84,r:42,key:OR,cw:222,L:[98,42,17],R:[24,o.lap?48:44],
 lead:(x,y,s,k,t)=>G({a:1-clamp(k*3,0,1)},()=>stw(x,y-.5,20,OR,o.v(t))),
 trail:(x,y,k,t)=>{const z=lerp(15.500,38,k),s=k>.5?cs(o.v(t)):ms(o.v(t)),f=k>.5?400:600;if(k>.5){let q=x-Array.from(s).reduce((a,c)=>a+(/\d/.test(c)?z*.6:z*.27),0);Array.from(s).forEach(c=>{const g=/\d/.test(c)?z*.6:z*.27;num(c,q+g/2,y,z,f,OR,'center');q+=g})}else num(s,x+2,y,z,f,OR,'right')},
 ex:(t,l,p)=>{const y=p+(o.lap?48:42),on=o.on==null?1:o.on;G({s:1-.1*(o.pr||0),x:l+42,y},()=>{cir(l+42,y,26,'rgba(255,159,10,.28)');G({a:on},()=>ic('pause',l+42,y,28,OR));G({a:1-on},()=>ic('play',l+44,y,26,OR))});btn((x,y)=>mid(L('랩','Lap'),x,y+5.500,15,600,W),l+102,y,26,'rgba(255,255,255,.2)',W,o.pl||0);if(o.lap){const q=o.lap(t);G({a:q[2]==null?1:q[2]},()=>{txt(L('랩','Lap')+' '+q[0],l+26,p+95,14.500,500,GY);txt(cs(q[1]),R-26,p+95,14.500,500,W,'right')})}},
 min:(x,y,t)=>stw(x,y,20,OR,o.v(t))});
/* 지도. o:{d 방향,m 거리 글자,st 길 이름,k 화살표 진행,p 전체 진행,arr 도착} */
M.maps=o=>({h:o.arr?96:150,r:42,key:BL,cw:234,L:[50,o.arr?48:46,50],R:[24,46],
 lead:(x,y,s,k,t)=>o.arr?ic('flag',x+1,y,18*lerp(1,1.900,k),W,2.300):G({s:o.pop==null?1:lerp(.5,1,o.pop),a:o.pop,x,y},()=>turn(x,y,lerp(20,46,k),o.d||0,W)),
 trail:(x,y,k,t)=>G({a:1-clamp(k*2.500,0,1)},()=>num(o.m?o.m(t):T('120m'),x+1,y,15,600,W,'right')),
 ex:(t,l,p)=>{const xx=l+92;if(o.arr){txt(o.big?o.big():L('곧 도착합니다','Arriving'),xx,p+44,22,700,W);txt(L('서울숲','Seoul Forest'),xx,p+68,16,400,GY);return}txt(o.m?o.m(t):T('120m'),xx,p+48,31,700,W);txt(o.st?o.st():o.d?(o.d<0?L('좌회전 · 숲길','Left on Forest Rd'):L('우회전 · 강변로','Right on River Rd')):L('직진 · 강변로','Straight on River Rd'),xx,p+72,16.500,400,GY);
  const y=p+106;rr(l+18,y-14,EW-36,42,21,'rgba(255,255,255,.13)');[[L('9:58 도착','9:58 ETA'),.17],[L('12분','12 min'),.46],[T('4.2km'),.7]].forEach(q=>mid(q[0],l+18+(EW-36)*q[1],y+12.500,15,600,W));cir(R-40,y+7,14,RD);ic('x',R-40,y+7,11,W,3);if(o.p!=null){rr(l+92,p+80,EW-122,4,2,'rgba(255,255,255,.2)');rr(l+92,p+80,(EW-122)*o.p,4,2,BL)}},
 min:(x,y,t)=>turn(x,y,20,o.d||0,W)});
/* 앱이 만드는 실시간 현황 네 가지 */
const LT='#5cd6ff';
M.food=o=>({h:148,r:42,key:LT,L:[46,46,46],R:[24,46],
 lead:(x,y,s,k)=>bag(x,y,lerp(19,40,k),LT),trail:(x,y,k,t)=>{const m=o.m(t);G({a:1-clamp(k*2.500,0,1)},()=>num(m,x+1,y,15,600,LT,'right'))},
 ex:(t,l,p)=>{const q=o.q(t),st=[L('주문 확인','Confirmed'),L('조리 중','Preparing'),L('배달 중','On the way'),L('도착','Delivered')],i=Math.min(3,Math.floor(q*3+.01));txt(st[i],l+82,p+44,20,700,W);txt(L('맛있는 식당','Good Kitchen'),l+82,p+65,15,400,GY);txt(o.m(t),R-26,p+52,26,700,LT,'right');const a=l+34,w=EW-68,y=p+102;rr(a,y-3,w,6,3,'rgba(255,255,255,.2)');rr(a,y-3,w*q,6,3,LT);[0,1,2,3].forEach(j=>{const x=a+w*j/3,on=clamp((q-j/3)*14+1,0,1);cir(x,y,11,'#26262b');G({a:on},()=>cir(x,y,11,LT));const c=on>.5?'#000':GY;j===0?ic('check',x,y,12,c,3.400):j===1?ic('clock',x,y,14,c,2.500):j===2?car(x,y,14,c):home(x,y,13,c)});st.forEach((s,j)=>txt(s,j===0?a-10:j===3?a+w+10:a+w*j/3,p+130,11.500,j===i?600:400,j===i?W:GY,j===0?'left':j===3?'right':'center'))},
 min:(x,y,t)=>{arc(x,y,14.500,o.q(t),LT,2.200);bag(x,y,14,LT)}});
M.sport=o=>{const A='#ff6b5e',Bc='#5aa8ff',bd=(x,y,s,c,n)=>{const g=K.c();g.fillStyle=c;g.beginPath();g.moveTo(x-s*.4,y-s*.42);g.lineTo(x+s*.4,y-s*.42);g.lineTo(x+s*.4,y+s*.08);g.quadraticCurveTo(x+s*.36,y+s*.36,x,y+s*.5);g.quadraticCurveTo(x-s*.36,y+s*.36,x-s*.4,y+s*.08);g.fill();num(n,x,y-s*.02,s*.46,800,W,'center')},a=()=>L('서','S'),b=()=>L('부','B');return{h:134,r:42,key:A,cw:236,L:[62,54,52],R:[62,54],
 lead:(x,y,s,k,t)=>{bd(x+lerp(0,0,k),y,lerp(20,50,k),A,a());const q=o.s(t);G({a:q[2]==null?1:1},()=>num(q[0],x+lerp(18.500,58,k),y,lerp(16,38,k),700,W,'center'))},
 trail:(x,y,k,t)=>{const q=o.s(t),bx=x-lerp(5.300,0,k);bd(bx,y,lerp(20,50,k),Bc,b());num(q[1],bx-lerp(18.500,58,k),y,lerp(16,38,k),700,W,'center')},
 ex:(t,l,p)=>{const c=o.ck(t);txt(L('서울','Seoul'),l+62,p+104,15,500,GY,'center');txt(L('부산','Busan'),R-62,p+104,15,500,GY,'center');mid(c[0],X,p+66,17,700,W);mid(c[1],X,p+87,13.500,500,A)},
 min:(x,y,t)=>num(o.s(t)[0]+':'+o.s(t)[1],x,y,13.500,700,W,'center')}};
const YL='#ffd60a';
M.taxi=o=>({h:148,r:42,key:YL,L:[46,44,46],R:[24,44],
 lead:(x,y,s,k)=>car(x,y,lerp(22,46,k),YL),trail:(x,y,k,t)=>G({a:1-clamp(k*2.500,0,1)},()=>num(o.m(t),x+1,y,15,600,YL,'right')),
 ex:(t,l,p)=>{const q=o.q(t),a=l+40,w=EW-80,y=p+106;txt(q>.98?L('차량이 도착했습니다','Your ride is here'):L('차량이 오고 있습니다','Your ride is coming'),l+84,p+42,18.500,700,W);txt(L('흰색 승용차 · 12가 3456','White sedan · 12A 3456'),l+84,p+63,14.500,400,GY);rr(a,y-2.500,w,5,2.500,'rgba(255,255,255,.2)');rr(a,y-2.500,w*q,5,2.500,YL);ic('pinloc',a+w,y-9,25,W);cir(a+w*q*.94,y,16,'#000');car(a+w*q*.94,y-3,30,YL);txt(o.m(t),a-10,p+134,13.500,600,YL);txt(L('서울역 1번 출구','Seoul Station Exit 1'),R-30,p+134,13.500,400,GY,'right')},
 min:(x,y,t)=>car(x,y,22,YL)});
const SK='#7ab8ff';
M.fly=o=>({h:148,r:42,key:SK,L:[46,44,24],R:[24,44],
 lead:(x,y,s,k)=>G({a:1-clamp(k*2.500,0,1)},()=>plane(x,y,20,SK,-.5)),trail:(x,y,k,t)=>G({a:1-clamp(k*2.500,0,1)},()=>num(o.m(t),x+1,y,15,600,SK,'right')),
 ex:(t,l,p)=>{const q=o.q(t),a=l+104,w=EW-208,y=p+50;txt(T('ICN'),l+28,p+59,27,700,W);txt(T('NRT'),R-28,p+59,27,700,W,'right');for(let i=0;i<=14;i++)cir(a+w*i/14,y,1.500,i/14<=q?SK:'rgba(255,255,255,.25)');cir(a+w*q,y,14,'#000');plane(a+w*q,y,24,SK);txt(L('서울','Seoul'),l+28,p+79,13.500,400,GY);txt(L('도쿄','Tokyo'),R-28,p+79,13.500,400,GY,'right');rr(l+18,p+94,EW-36,40,20,'rgba(255,255,255,.12)');[[L('탑승구 24','Gate 24'),.18],[L('좌석 17A','Seat 17A'),.5],[o.m(t),.82]].forEach((c,i)=>mid(c[0],l+18+(EW-36)*c[1],p+119,14.500,600,i===2?SK:W))},
 min:(x,y,t)=>plane(x,y,20,SK,-.5)});
/* 음성 메모: 문서 그림과 같은 빨간 점선 파형 + 재생 막대 + 빨간 시간 */
const vw=(x,y,w,h,t,on)=>{const n=Math.round(w/3.100),m=Math.round(n*.68);for(let i=0;i<n;i++){const u=i-m+(on?Math.floor(t*10):0),v=i<m&&on?Math.abs(Math.sin(u*1.900)*Math.sin(u*.63+1)):0,z=1.700+v*(h-2);G({a:i<m?1:.75},()=>rr(x+i*3.100,y-z/2,1.700,z,.85,RD))}rr(x+m*3.100-.4,y-h*.62,1.700,h*1.240,.85,RD)};
M.memo=o=>{o=o||{};return{h:112,r:42,key:RD,L:[26,72,24],R:[24,42],
 lead:(x,y,s,k,t)=>vw(x-lerp(6,2,k),y,lerp(42,EW-120,k),lerp(15,34,k),t,o.on==null?1:o.on),
 trail:(x,y,k,t)=>num(ms(sec(T('0:10'))+t),x+1,y-lerp(0,4,k),lerp(15,17,k),600,RD,'right'),
 ex:(t,l,p)=>{txt(L('새로운 녹음','New Recording'),l+26,p+44,17,600,W);G({s:1-.1*(o.pr||0),x:R-44,y:p+76},()=>{cir(R-44,p+76,19,null,W,2.500);rr(R-51,p+69,14,14,3.500,RD)})},
 min:(x,y,t)=>eq(x,y,4,15,RD,t,1)}};
M.scr=o=>{o=o||{};const dot=(x,y,s,t)=>{cir(x,y,s*.46,null,RD,s*.09);cir(x,y,s*.3,`rgba(255,69,58,${.72+.28*Math.cos(Math.PI*2*t)})`)};return{h:84,r:42,key:RD,cw:222,L:[44,42,44],R:[92,42],
 lead:(x,y,s,k,t)=>dot(x,y,lerp(18,40,k),t),trail:(x,y,k,t)=>G({a:1-clamp(k*2.500,0,1)},()=>num(ms(sec(T('0:10'))+t),x+1,y,15,600,RD,'right')),
 ex:(t,l,p)=>{txt(L('화면 기록','Screen Recording'),l+80,p+38,17,600,W);txt(ms(sec(T('0:10'))+t),l+80,p+60,15.500,500,RD);const w=74;G({s:1-.08*(o.pr||0),x:R-22-w/2,y:p+42},()=>{rr(R-22-w,p+22,w,40,20,RD);mid(L('중단','Stop'),R-22-w/2,p+47.500,16,600,W)})},
 min:(x,y,t)=>dot(x,y,20,t)}};
/* AirDrop·파일. o:{q(t) 진행,done(t) 완료} */
M.drop=o=>({h:96,r:42,key:BL,L:[50,48,52],R:[30,48],
 lead:(x,y,s,k,t)=>{const f=o.file;G({a:1-clamp(k*2,0,1)},()=>f?ic('doc',x,y,18,BL,2.300):drop(x,y,22,BL,o.done&&o.done(t)?null:t));G({a:clamp(k*2-.8,0,1)},()=>{const im=slot('send','보내는 사진'),w=24*s;if(f){rr(x-w/2,y-w/2,w,w,13,'#26262b');ic('doc',x,y,28,BL,2)}else clip(x-w/2,y-w/2,w,w,13,()=>im?cover(im,x-w/2,y-w/2,w,w):pic(0,x-w/2,y-w/2,w,w,0))})},
 trail:(x,y,k,t)=>{const q=o.q(t),d=o.done?clamp(o.done(t),0,1.200):0,r=lerp(9.500,17,k),cx=x-lerp(6,8,k);G({a:1-clamp(d,0,1)},()=>{arc(cx,y,r,q,BL,lerp(2.800,3.600,k));G({a:k},()=>rr(cx-4,y-4,8,8,2,BL))});if(d>0)G({a:clamp(d*2,0,1),s:lerp(.5,1,d),x:cx,y},()=>{cir(cx,y,r*1.150,BL);check(cx,y,r*1.900,clamp(d,0,1),W,r*.23)})},
 ex:(t,l,p)=>{const d=o.done?o.done(t):0;txt(o.file?L('여행 계획.pdf','Trip Plan.pdf'):T('AirDrop'),l+92,p+44,18,600,W);const a=clamp(d*2,0,1);G({a:1-a},()=>txt(o.file?L('보내는 중','Sending…'):L('민지님에게 보내는 중','Sending to Minji'),l+92,p+66,15.500,400,GY));G({a},()=>txt(L('전송 완료','Sent'),l+92,p+66,15.500,500,BL))},
 min:(x,y,t)=>drop(x,y,20,BL,t)});
DI.M=M;DI.cs=cs;DI.mic=mic;DI.num=num;DI.SG=SG;
})();

/* 말풍선(사용자가 준 텔레그램 사진을 잼: 1pt=2.005px). port.py 가 m/base.js 의 msz~one 자리에 끼워 넣음.
   화면 끝과의 여백 16(사용자 요청), 모서리 16, 글 17/22, 안쪽 여백 10, 꼬리는 바깥 5.8 · 안쪽 7 자리에 3.1 높이 홈, 시간 11(바닥에서 8), 인용 상자 39 */
const BO='#edfbd7',BT='#6b9a68',BI='#a0a0a5';
const btm=m=>m.tm||(m.me?'오후 7:14':'오후 7:12'),bmw=m=>tw(btm(m),11,400)+(m.me?21:0);
const bqn=m=>m.me?T('민지'):T('나');
const msz=m=>{if(m.day)return{w:0,h:34};if(m.dots)return{w:60,h:35};if(m.e!=null)return{w:118,h:118};if(m.dr)return{w:m.w,h:m.h+4};if(m.d)return{w:210,h:56};
  const l=K.wrap(m.x||'',244,17,400),last=tw(l[l.length-1]||'',17,400)+9+bmw(m),wide=Math.max(...l.map(s=>tw(s,17,400))),in1=last<=Math.max(wide,250),q=m.q?Math.min(244,Math.max(tw(m.q,15,400),tw(bqn(m),15,600)+24)+18):0;
  return{l,q:!!m.q,in1,w:Math.max(q,wide,in1?last:bmw(m))+20,h:l.length*22+13+(in1?0:16)+(m.q?44:0)}};
const tail=(x,y,w,h,me,c)=>{const g=K.c(),r=16,X=x+w,B=y+h;g.save();if(!me){g.translate(2*x+w,0);g.scale(-1,1)}g.fillStyle=c;g.beginPath();
  g.moveTo(x+r,y);g.arcTo(X,y,X,B,r);g.lineTo(X,B-8);g.bezierCurveTo(X+.2,B-4.5,X+2.6,B-1.8,X+5.8,B-.5);g.quadraticCurveTo(X+5.8,B,X+5,B);g.bezierCurveTo(X+.6,B,X-3.6,B-1.2,X-7,B-3.1);g.bezierCurveTo(X-9.4,B-1.2,X-12.4,B,X-16,B);
  g.arcTo(x,B,x,y,r);g.arcTo(x,y,X,y,r);g.closePath();g.fill();g.restore()};
/* 체크 두 개: 오른쪽 끝 x, 바닥 y */
const checks=(x,y,rd,c)=>{const g=K.c();g.save();g.strokeStyle=c||BT;g.lineWidth=1.25;g.lineCap='round';g.lineJoin='round';g.beginPath();const o=rd?0:4.2;g.moveTo(x-15.4+o,y-3.6);g.lineTo(x-11.9+o,y-.4);g.lineTo(x-4.4+o,y-8.4);if(rd){g.moveTo(x-7.8,y-.4);g.lineTo(x-.2,y-8.4)}g.stroke();g.restore()};
const one=(m,z,y,t,rd,end)=>{if(m.day){lu(()=>{const w=tw(m.day,12,600)+20;rr(196.5-w/2,y+6,w,22,11,'rgba(40,60,40,.34)');tm(m.day,196.5,y+21.5,12,600,W)});return}const me=m.me,k=m.k==null?1:m.k,x=me?377-z.w:16,c=me?BO:W,B=y+z.h,R=x+z.w;
  const meta=(X,Y,col)=>{tl(btm(m),X-(me?21:0),Y,11,400,col||(me?BT:BI),'right');if(me)checks(X,Y,rd,col)};
  /* 사진·스티커 위의 시간 알약 */
  const chip=(X,Y,a)=>{const w=bmw(m)+14;rr(X-w,Y-18,w,18,9,'rgba(0,0,0,'+a+')');meta(X-7,Y-5,W)};
  G({a:c01(k*2),s:.75+.25*k,x:me?377:16,y:B},()=>{
  if(m.e!=null){lp(()=>emo(m.e&&m.e.length>1?m.e:'🐱',x+59,y+52,88));lu(()=>chip(R,B,.32))}
  else if(m.dr){lu(()=>rr(x,y,z.w,z.h,17,c));m.dr(x+2,y+2,z.w-4,m.h,t);lu(()=>{chip(R-8,B-8,.42);if(m.v){cir(x+z.w/2,y+z.h/2,24,'rgba(0,0,0,.45)');ico('play',x+z.w/2+1,y+z.h/2,24,W,1)}})}
  else lu(()=>{if(end)tail(x,y,z.w,z.h,me,c);else rr(x,y,z.w,z.h,16,c);if(m.dots){[0,1,2].forEach(i=>cir(x+18+i*12,y+18-Math.max(0,Math.sin(t*8-i))*5,3.5,'#999'));return}
    if(m.d){cir(x+28,y+28,20,me?GR:BL);ico('play',x+29,y+28,18,W,1);for(let i=0;i<34;i++){const h=4+Math.abs(Math.sin(i*1.7)*14);rr(x+56+i*4.2,y+22-h/2,2.4,h,1.2,i/34<(m.u||0)?(me?GR:BL):'rgba(120,130,150,.45)')}tl('0:'+String(m.d).padStart(2,'0'),x+56,y+46,12,400,GY)}
    else{let Y=y+23.5;if(z.q){const q=me?['#5f9f7e','rgba(95,159,126,.16)']:['#c9706a','rgba(201,112,106,.12)'],w=z.w-20;clip(x+10,y+9,w,39,4,()=>{rr(x+10,y+9,w,39,0,q[1]);rr(x+10,y+9,3,39,0,q[0])});tl(bqn(m),x+19,y+25,15,600,q[0],'left',w-34);tl(m.q,x+19,y+42,15,400,TX,'left',w-16);
        [R-23.2,R-17.4].forEach(X=>{const g=K.c();cir(X,y+15.4,2.1,q[0]);g.fillStyle=q[0];g.beginPath();g.moveTo(X+2.1,y+15.2);g.quadraticCurveTo(X+2.3,y+19.2,X-1,y+20.4);g.quadraticCurveTo(X+.5,y+18.6,X+.1,y+17);g.closePath();g.fill()});Y+=44}
      z.l.forEach((s,i)=>tl(s,x+10,Y+i*22,17,400,TX))}
    meta(R-(me?9:10),B-8)})})};

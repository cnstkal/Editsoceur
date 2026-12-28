/* 썸원 그림 도구(SOA)와 반려몽. 모두 코드로 새로 그린 캐릭터이고 직접 써보기와 모션이 같이 쓴다.
   pet(g,{sp 종,st 단계 0알 1금 간 알 2아기몽 3어린 4다 자란,x,y 발 자리,s 크기,t 초,act 동작,at 동작 시작 뒤 초,look 보는 쪽 -1~1,wear 입은 것}) */
(function(){
const A=window.SOA={},PI=Math.PI,OL='#6b5750',EG='#a8936f',sin=Math.sin,cos=Math.cos,cl=(v,a,b)=>v<a?a:v>b?b:v,sm=k=>(k=cl(k,0,1),k*k*(3-2*k));
A.OL=OL;A.cl=cl;A.sm=sm;A.W={};
A.rn=s=>{const v=sin(s*127.1+311.7)*43758.5453;return v-Math.floor(v)};
/* 도구: 길 하나를 칠하고 두른다 */
const P={},pp=d=>P[d]||(P[d]=new Path2D(d));
A.p=(g,d,f,s,w)=>{const q=pp(d);if(f){g.fillStyle=f;g.fill(q)}if(s){g.strokeStyle=s;g.lineWidth=w||6;g.lineCap=g.lineJoin='round';g.stroke(q)}};
A.e=(g,x,y,rx,ry,f,s,w,r)=>{g.beginPath();g.ellipse(x,y,rx,ry==null?rx:ry,r||0,0,7);if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=w||6;g.stroke()}};
A.at=(g,x,y,r,sx,sy,f)=>{g.save();g.translate(x,y);if(r)g.rotate(r);g.scale(sx,sy);f();g.restore()};
A.al=(g,a,f)=>{if(a<=0)return;g.save();g.globalAlpha*=a;f();g.restore()};
A.heart='M0 9C-3 5-12 1-12-5.500-12-10-8.500-12-6-12-3-12-1-10 0-7.500 1-10 3-12 6-12 8.500-12 12-10 12-5.500 12 1 3 5 0 9Z';
const HD='M0-62C46-62 82-35 82 4 82 42 50 60 0 60-50 60-82 42-82 4-82-35-46-62 0-62Z',BD='M-27-50C-33-30-36-14-33-4-30 3 30 3 33-4 36-14 33-30 27-50Z';
/* 종마다: 이름, 털색, 배색, 볼, 뒤(귀·꼬리)와 앞(머리털·무늬) */
A.SP={
bunny:{n:'달콩',k:'연애',d:'설레는 이야기를 먹고 자란 토끼 몽. 좋아하는 말을 들으면 귀 끝이 분홍이 돼요.',c:'#fffdfa',b:'#ffeef0',ck:'#ffb3b3',
 back(g,o){for(const s of[-1,1])A.at(g,s*46,-46,s*(-.1+.05*sin(o.t*1.7+s)+o.ear*.55),s,1,()=>{A.p(g,'M-14 2C-8-26 26-34 44-10 58 10 58 54 44 72 34 84 18 78 14 62 10 44 8 24-14 2Z','#fffdfa',OL,6.5);A.p(g,'M10-2C24-10 38 4 41 26 43 46 40 62 33 64 25 65 24 52 22 38 20 20 14 10 10-2Z','#ffd3d6')})},
 front(g,o){A.p(g,'M-11-60C-18-74-6-82 0-74 6-82 18-74 11-60 8-55 3-54 0-52-3-54-8-55-11-60Z','#ffc4c8',OL,5.5)},tail(g,o){A.e(g,36,-14,12,11,'#fffdfa',OL,6)}},
bear:{n:'구름',k:'추억',d:'추억을 폭신하게 모아 두는 곰 몽. 오래된 답변을 읽어 주면 스르르 잠들어요.',c:'#fff9ee',b:'#fdeccb',ck:'#ffc39a',
 back(g,o){for(const s of[-1,1])A.at(g,s*56,-46,s*.05*sin(o.t*1.3)+s*o.ear*.2,1,1,()=>{A.e(g,0,0,24,23,'#fff9ee',OL,6.5);A.e(g,s,2,12,11,'#f6d7a8')})},
 front(g,o){A.p(g,'M-34-56C-42-72-22-82-13-72-8-86 14-86 17-71 28-80 42-68 32-55 22-46 10-52 2-48-8-46-22-46-34-56Z','#fff9ee',OL,5.5);A.e(g,0,17,21,14.500,'#fdeccb')},tail(g){A.e(g,34,-14,9,9,'#fff9ee',OL,6)}},
cat:{n:'치즈',k:'취향',d:'좋고 싫은 게 분명한 고양이 몽. 새로운 취향을 알려 주면 꼬리가 살랑거려요.',c:'#fffaf0',b:'#fff1da',ck:'#ffb79e',
 back(g,o){for(const s of[-1,1])A.at(g,s*50,-40,s*o.ear*.25,s,1,()=>{A.p(g,'M-24-6C-14-30 2-48 14-46 28-42 32-12 30 14Z',s<0?'#fffaf0':'#f8c98c',OL,6.5);A.p(g,'M-6-14C0-26 7-34 12-32 18-28 20-14 20-2Z','#ffd2c4')})},
 front(g,o){g.save();g.clip(pp(HD));A.p(g,'M8-70C14-36 34-22 90-14L90-80Z','#f8c98c');A.p(g,'M-22-66C-22-52-18-46-14-44-10-46-8-54-9-66Z','#f3d3a2');g.restore();for(const s of[-1,1]){A.p(g,s<0?'M-70 10L-58 12M-69 22L-58 20':'M70 10L58 12M69 22L58 20',null,'#cdb39b',3.500)}A.p(g,HD,null,OL,6.5)},
 tail(g,o){A.at(g,28,-14,.25*sin(o.t*2.2),1,1,()=>{A.p(g,'M0 0C26 6 40-10 34-34',null,OL,22);A.p(g,'M0 0C26 6 40-10 34-34',null,'#f8c98c',10.500)})}},
otter:{n:'도담',k:'일상',d:'하루 있었던 일을 조약돌처럼 품는 수달 몽. 사소한 이야기를 제일 좋아해요.',c:'#c9a98e',b:'#fbeedd',ck:'#f3a48b',
 back(g,o){for(const s of[-1,1])A.at(g,s*62,-36,s*o.ear*.3,1,1,()=>A.e(g,0,0,15,14,'#c9a98e',OL,6.5))},
 front(g,o){g.save();g.clip(pp(HD));A.p(g,'M0-20C16-38 60-34 74 4 80 50 40 74 0 74-40 74-80 50-74 4-60-34-16-38 0-20Z','#fdf3e6');g.restore();A.p(g,HD,null,OL,6.5);A.p(g,'M-7-60C-8-72 2-74 3-64 7-72 14-68 9-58',null,OL,5)},
 tail(g,o){A.at(g,26,-8,.12*sin(o.t*1.8),1,1,()=>A.p(g,'M-4-10C16-12 44-22 50-14 54-4 30 8 0 8Z','#b8967a',OL,6))}},
dragon:{n:'새록',k:'미래',d:'앞으로의 이야기를 들으면 머리 위 새싹이 자라는 아기용 몽. 꿈이 아주 커요.',c:'#d9f0dc',b:'#fbf6d9',ck:'#ffb9a8',
 back(g,o){for(const s of[-1,1]){A.at(g,s*40,-54,s*.3,1,1,()=>{A.p(g,'M-11 6C-10-10-4-24 2-25 9-22 12-6 11 6Z','#ffe9b8',OL,6);A.p(g,'M-8-5L8-5',null,'#eac27d',3)});A.at(g,s*78,-4,s*(o.ear*.4+.08*sin(o.t*2)),s,1,()=>A.p(g,'M-6-12C10-22 24-20 27-13 20-8 24-2 27 4 18 4 10 12-4 13Z','#b9e0c3',OL,6))}},
 front(g,o){A.at(g,0,-60,.1*sin(o.t*1.9),1,1,()=>{A.p(g,'M0 4C-1-6 0-12 1-18',null,OL,5);A.p(g,'M1-16C-6-30-24-28-26-20-20-10-6-10 1-16Z','#93cf9b',OL,5);A.p(g,'M1-17C6-34 24-32 28-24 22-12 10-10 1-17Z','#a9dcab',OL,5)});A.e(g,-46,-24,5,4,'#bfe3c8');A.e(g,-56,-13,3.500,3,'#bfe3c8');A.e(g,52,-22,4.500,4,'#bfe3c8')},
 tail(g,o){A.at(g,26,-8,.12*sin(o.t*1.7),1,1,()=>{A.p(g,'M-4-14C16-10 28-16 40-32 48-20 42 8 0 8Z','#d9f0dc',OL,6);A.p(g,'M33-26L46-42 52-24Z','#ffe9b8',OL,5)})}},
owl:{n:'소곤',k:'가치관',d:'밤에 나누는 깊은 이야기를 좋아하는 부엉이 몽. 비밀은 꼭 지켜 줘요.',c:'#d9d2ef',b:'#f6f1fd',ck:'#f7b4c8',bk:1,
 back(g,o){for(const s of[-1,1])A.at(g,s*50,-44,s*o.ear*.3,s,1,()=>A.p(g,'M-22 0C-10-14 6-34 24-34 30-20 28 4 20 20Z','#c4b9e4',OL,6.5))},
 front(g,o){g.save();g.clip(pp(HD));for(const s of[-1,1])A.e(g,s*34,8,37,37,'#f8f4ff');A.p(g,'M-20-70L0-26 20-70Z','#c4b9e4');g.restore();A.p(g,HD,null,OL,6.5);A.e(g,-9,-50,2.600,3.600,'#a99bd3');A.e(g,9,-50,2.600,3.600,'#a99bd3');A.e(g,0,-40,2.600,3.600,'#a99bd3')},
 tail(g){A.p(g,'M22-14L46-10 40 2 18 2Z','#c4b9e4',OL,6)}},
fox:{n:'노을',k:'서로 생각',d:'서로를 생각하는 마음이 노을빛으로 물든 여우 몽. 콕 찌르면 하루 종일 웃어요.',c:'#ffc6a1',b:'#fff5ea',ck:'#ff9d8c',
 back(g,o){for(const s of[-1,1])A.at(g,s*50,-40,s*o.ear*.3,s,1,()=>{A.p(g,'M-26-4C-16-34 4-60 18-58 34-52 36-14 30 16Z','#ffc6a1',OL,6.5);A.p(g,'M5-47C9-55 14-58 18-58 25-55 29-46 31-36 22-42 12-46 5-47Z','#8d6a5e');A.p(g,'M-6-12C0-26 8-36 14-34 21-30 22-14 20 0Z','#fff0e4')})},
 front(g,o){g.save();g.clip(pp(HD));A.p(g,'M0 2C-22-14-56-10-90 10L-90 80 90 80 90 10C56-10 22-14 0 2Z','#fff8f1');g.restore();A.p(g,HD,null,OL,6.5);A.p(g,'M-8-59C-10-70 0-74 1-64 5-74 15-68 8-58',null,OL,5)},
 tail(g,o){A.at(g,26,-12,.16*sin(o.t*1.9),1,1,()=>{A.p(g,'M-4-4C20 10 58 0 58-30 58-46 46-54 40-46 34-32 18-30-4-20Z','#ffc6a1',OL,6);A.p(g,'M56-40C55-50 45-54 40-46 38-41 36-38 33-36 42-30 52-32 56-40Z','#fff8f1',OL,4.500)})}}};
A.SPK=Object.keys(A.SP);
/* 얼굴: eye dot·happy·close·sleep·wide, mouth smile·open·o·flat·chew */
const face=(g,o,c)=>{const {eye,mo,lx,ly}=o,y=2+ly*5,x0=lx*9,ew=c.ew||31;
 for(const s of[-1,1]){const w=1-Math.max(0,s*lx)*.14;A.al(g,.62+.3*(o.bl||0),()=>{A.e(g,x0*.8+s*(ew+19)*w,y+17,13.500,8.500,c.ck||'#ffb3b3')});A.p2(g,x0*.8+s*(ew+19)*w,y+17,c.ck);
  A.at(g,x0+s*ew*w,y,0,1,1,()=>{if(eye==='happy')A.p(g,'M-8 3C-5-6 5-6 8 3',null,OL,5);else if(eye==='sleep')A.p(g,'M-8-1C-5 5 5 5 8-1',null,OL,4.600);else if(eye==='star'){A.e(g,0,0,9.500,10,OL);A.e(g,-2.500,-3,3.600,3.600,'#fff');A.e(g,3,3,1.800,1.800,'#fff')}else{const q=1-o.blink;if(q<.2)A.p(g,'M-7 0L7 0',null,OL,4.400);else{A.e(g,0,0,6.600,7.400*q,OL);A.e(g,-1.800,-2.400*q,1.900,1.900*q,'#fff')}}})}
 A.at(g,x0*1.15,y+11,0,1,1,()=>{if(c.bk){A.p(g,'M-7-4C-3-8 3-8 7-4 5 3 2 7 0 8-2 7-5 3-7-4Z','#ffcf7d',OL,4);if(mo==='open')A.p(g,'M-4 12C-2 15 2 15 4 12',null,OL,3.500);return}
  A.e(g,0,-3,3.800,2.900,c.ns||'#e58f86');if(mo==='open'){A.p(g,'M-7 4C-4 5 4 5 7 4 7 13 3 17 0 17-3 17-7 13-7 4Z','#8a4b46',OL,3.600);A.p(g,'M-4 13C-2 10 2 10 4 13 3 15 1 16 0 16-1 16-3 15-4 13Z','#ff9b9b')}else if(mo==='o')A.e(g,0,8,3.600,4.200,'#8a4b46',OL,3.200);else if(mo==='chew'){const q=sin(o.t*13);A.p(g,'M-6 7C-3 '+(q>0?11:8)+' 3 '+(q>0?8:11)+' 6 7',null,OL,4)}else if(mo==='flat')A.p(g,'M-4 7L4 7',null,OL,4);else A.p(g,'M-8 4C-7 9-1 9 0 4 1 9 7 9 8 4',null,OL,4)})};
/* 볼의 빗금 */
A.p2=(g,x,y,c)=>A.at(g,x,y,0,1,1,()=>A.al(g,.75,()=>A.p(g,'M-5 3L-3-3M1 3L3-3',null,'#f08d86',2.200)));
/* 동작마다 자세 값 */
const pose=o=>{const t=o.t,u=o.at==null?t:o.at,q={t,x:0,y:0,sq:1,rot:0,hr:0,hy:0,ear:0,al:0,ar:0,fl:0,fr:0,lx:0,ly:0,blink:0,eye:'dot',mo:'smile',bl:0},b=(t+(o.sd||0)*1.7)%4.3;
 q.blink=b<.16?sin(b/.16*PI):b>2.1&&b<2.24?sin((b-2.1)/.14*PI):0;const br=sin(t*2.1);q.sq=1+.012*br;q.hy=-1.6*br;q.al=q.ar=.06*br;
 const lk=(t*.23+(o.sd||0)*.31)%1;q.lx=lk<.3?0:lk<.5?-sm((lk-.3)/.05)*1:lk<.55?-1+sm((lk-.5)/.05)*2:lk<.72?1:1-sm((lk-.72)/.06);q.hr=q.lx*.035;if(o.look!=null)q.lx=o.look;
 const a=o.act;
 if(a==='walk'){const w=t*9;q.y=-Math.abs(sin(w))*5;q.rot=.05*sin(w);q.fl=sin(w);q.fr=-sin(w);q.al=.35*sin(w);q.ar=-.35*sin(w);q.lx=(o.dir||1)*.9;q.ear=.12*sin(w*2)}
 else if(a==='joy'){const w=(u*1.9)%1,h=sin(w*PI);q.y=-h*34;q.sq=w<.12||w>.88?.9:1.04;q.al=q.ar=1.9+.25*sin(u*16);q.eye='happy';q.mo='open';q.bl=1;q.ear=-.35*h+.2;q.lx=0}
 else if(a==='love'){q.eye='happy';q.mo='smile';q.bl=1;q.rot=.05*sin(u*5);q.hr=.07*sin(u*5);q.ear=.18*sin(u*5);q.lx=.3*sin(u*2.5);q.al=q.ar=.5}
 else if(a==='sleep'){q.eye='sleep';q.mo=sin(t*1.4)>.3?'o':'flat';q.sq=1+.035*sin(t*1.4);q.hr=.09+.02*sin(t*1.4);q.hy=9;q.lx=.2;q.ly=.5;q.ear=.22;q.al=q.ar=-.1}
 else if(a==='eat'){q.mo='chew';q.eye=(u*1.1)%1>.55?'happy':'dot';q.al=q.ar=1.25;q.hy=1.5*sin(u*13);q.bl=.6;q.lx=0;q.ly=.25}
 else if(a==='wave'){q.ar=2.35+.35*sin(u*11);q.mo='open';q.hr=.05*sin(u*5.5);q.lx=.35}
 else if(a==='wonder'){q.mo='o';q.hr=.12*sm(u*3);q.lx=.4;q.ly=-.6;q.eye='star';q.ar=1.3}
 else if(a==='sing'){q.eye='happy';q.mo='open';q.rot=.07*sin(u*4.6);q.hr=-.08*sin(u*4.6);q.al=.8+.4*sin(u*4.6);q.ar=.8-.4*sin(u*4.6);q.y=-Math.abs(sin(u*4.6))*4}
 else if(a==='sit'){q.mo='smile';q.ly=.2}
 else if(a==='play'){const w=(u*1.25)%1;q.y=-sin(w*PI)*16;q.lx=cos(u*3.9)*.8;q.ly=-.5;q.al=q.ar=1.5+.4*sin(u*8);q.mo='open'}
 return q};
A.pose=pose;
const arm=(g,s,r,c,wv)=>A.at(g,s*27,-40,0,s,1,()=>A.at(g,0,0,-r,1,1,()=>A.p(g,wv?'M-6-6C6-8 20 4 22 26 14 30 2 24-6 14Z':'M-5-7C6-9 14 2 17 14 19 24 7 28 2 20-1 14-5 8-6 2Z',c,OL,6)));
const wearing=(g,w,k,o)=>{const i=w&&w[k]&&A.W[w[k]];if(i&&i.d)i.d(g,o)};
/* 알과 금 간 알 */
const EP='M0-128C38-128 66-78 66-46 66-14 40 0 0 0-40 0-66-14-66-46-66-78-38-128 0-128Z',CR='M-66-58L-48-70-34-54-16-72 2-56 20-74 36-56 50-70 66-58';
const egg=(g,o)=>{const t=o.t,c=o.st===1,u=o.at==null?t:o.at,W=o.wear||{},b=(t%4.1),bl=b<.15?1:0;let r=c?.05*sin(t*9)*(t%3<1.1?1:.15):.03*sin(t*1.6),y=0,sq=1+.012*sin(t*2);
 if(o.act==='joy'){const w=(u*2)%1;y=-sin(w*PI)*26;sq=w<.12||w>.88?.92:1.03;r=.1*sin(u*12)}else if(o.act==='love')r=.09*sin(u*6);else if(o.act==='walk')r=.16*sin(t*7);
 const lx=o.look!=null?o.look:(t*.21%1>.55&&t*.21%1<.8?.8:t*.21%1<.2?-.7:0),hp=o.act==='joy'||o.act==='love',sl=o.act==='sleep';
 A.at(g,0,y,r,2-sq,sq,()=>{const gr=g.createLinearGradient(0,-128,0,0);gr.addColorStop(0,'#fffefb');gr.addColorStop(1,'#fdf4e3');A.p(g,EP,gr);g.save();g.clip(pp(EP));[[-38,-34,9,'#ffd9cf'],[44,-60,7,'#d8ecd7'],[26,-104,8,'#ffe6b3'],[-24,-98,5,'#d9d6f0'],[36,-18,6,'#ffe6b3'],[-52,-64,5,'#d8ecd7'],[8,-12,5,'#ffd9cf']].forEach(q=>A.e(g,q[0],q[1],q[2],q[2]*.86,q[3]));A.al(g,.5,()=>A.e(g,40,-30,26,50,'#f1e2c6'));g.restore();A.p(g,EP,null,EG,6.5);
  if(c){A.p(g,'M-65-60L-46-72-32-56-14-74',null,EG,5);A.p(g,'M65-60L48-74 38-58',null,EG,5)}
  for(const s of[-1,1]){A.al(g,.6,()=>A.e(g,lx*7+s*37,-34,10,6.5,'#ffb9ab'));A.at(g,lx*8+s*20,-48,0,1,1,()=>{if(hp)A.p(g,'M-6 2C-4-5 4-5 6 2',null,OL,4.200);else if(sl||bl)A.p(g,'M-5 0C-3 3 3 3 5 0',null,OL,4);else{A.e(g,0,0,5.200,5.800,OL);A.e(g,-1.400,-2,1.500,1.500,'#fff')}})}
  A.at(g,lx*9,-39,0,1,1,()=>hp?A.p(g,'M-5 0C-3 1 3 1 5 0 5 7 2 9 0 9-2 9-5 7-5 0Z','#8a4b46',OL,3):A.p(g,'M-4 1C-2 5 2 5 4 1',null,OL,3.600));
  A.at(g,lx*8,-46,0,.78,.78,()=>wearing(g,W,'face',{}));A.at(g,0,-68,0,.74,.74,()=>wearing(g,W,'hat',{t}))})};
/* 아기몽: 껍데기 모자를 쓴 동글이 */
const baby=(g,o)=>{const q=pose(o),W=o.wear||{};A.at(g,q.x,q.y,q.rot,2-q.sq,q.sq,()=>{for(const s of[-1,1])A.e(g,s*24,-4-Math.max(0,s<0?q.fl:q.fr)*6,14,9,'#fff3d8',OL,6);
 A.at(g,-60,-40,.3+q.al*.5,1,1,()=>A.e(g,0,0,10,14,'#fff3d8',OL,6));A.at(g,60,-40,-.3-q.ar*.5,1,1,()=>A.e(g,0,0,10,14,'#fff3d8',OL,6));
 A.p(g,'M0-104C44-104 66-78 66-44 66-14 40-4 0-4-40-4-66-14-66-44-66-78-44-104 0-104Z','#fff6df',OL,6.5);A.at(g,0,-46,q.hr,1,1,()=>face(g,q,{ck:'#ffbf8f',ew:25}));
 A.at(g,0,-14,0,.72,.72,()=>wearing(g,W,'neck',q));A.at(g,q.lx*7,-46,0,.86,.86,()=>wearing(g,W,'face',q));
 A.at(g,q.lx*3,-2-q.hy*.6+(o.act==='joy'?-Math.max(0,sin((o.at||0)*1.9%1*PI))*12:0),q.hr,1,1,()=>{const c='M-70-70C-66-108-34-132 0-132 34-132 66-108 70-70L52-84 36-68 18-84 0-68-18-84-36-68-52-84Z';A.p(g,c,'#fffefa',EG,6.5);g.save();g.clip(pp(c));A.e(g,-32,-104,8,7,'#ffd9cf');A.e(g,30,-96,7,6,'#d8ecd7');A.e(g,4,-118,6,5,'#ffe6b3');g.restore();A.at(g,0,-70,0,.72,.72,()=>wearing(g,W,'hat',q))});
 hand(g,o,q,52,-42)})};
/* 손에 든 것과 간식 */
const hand=(g,o,q,x,y)=>{if(o.act==='eat')A.at(g,0,y+16,.08*sin((o.at||o.t)*13),.8,.8,()=>A.snack(g,o.fd||'cookie',cl((o.at||0)/3,0,1)));else if(o.act!=='sleep'&&o.act!=='joy'&&o.act!=='wave')A.at(g,x,y,.05*sin(o.t*1.8),1,1,()=>wearing(g,o.wear,'hand',{t:o.t}))};
A.snack=(g,k,e)=>{if(k==='berry'){A.p(g,'M0 20C-16 10-20-6-12-13-5-17 5-17 12-13 20-6 16 10 0 20Z','#ff7a78',OL,5);A.p(g,'M-11-13L-3-17 0-24 4-17 12-13 3-9 0-5-4-9Z','#8fca8a',OL,3.500);[[-6,-1],[5,0],[-1,8]].forEach(q=>A.e(g,q[0],q[1],1.400,2,'#ffe7a8'))}else if(k==='milk'){A.p(g,'M-11 20C-15 14-14-4-8-10L-8-17 8-17 8-10C14-4 15 14 11 20Z','#fff',OL,5);A.p(g,'M-12 2C-4-2 4 5 12 1L10 17-10 17Z','#ffd7dc');A.p(g,'M-8-19L8-19',null,'#9cc7e6',7)}else if(k==='cake'){A.p(g,'M-22 14L-22-4C-10-16 10-16 22-4L22 14Z','#fff6e2',OL,5);A.p(g,'M-20 5L20 5',null,'#ffb0b0',5);A.e(g,0,-15,6.500,6.500,'#ff7a78',OL,4)}else{g.save();if(e>.35){g.beginPath();g.rect(-40,-40,80,80);g.arc(17,-13,e>.7?17:11,0,7,true);g.clip('evenodd')}A.e(g,0,0,20,19,'#eabf84',OL,5);[[-7,-6],[6,-8],[8,6],[-5,8],[0,0]].forEach(q=>A.e(g,q[0],q[1],2.600,2.400,'#8a5a3c'));g.restore()}};
A.pet=(g,o)=>{o=Object.assign({t:0,s:1,x:0,y:0,st:4,sp:'bunny',wear:{}},o);const k=o.s*(o.st===3?.84:1),W=o.wear||{};
 g.save();g.translate(o.x,o.y);g.scale(k,k);const q0=pose(o),hi=cl(-(q0.y||0)/40,0,1);if(!o.ns)A.al(g,.17*(1-hi*.5),()=>A.e(g,0,1,(o.st<2?50:54)*(1-hi*.25),9,'#6a5a6e'));
 if(o.st<2)egg(g,o);else if(o.st===2)baby(g,o);else{const c=A.SP[o.sp]||A.SP.bunny,q=q0,big=o.st===3?1.1:1.04;
 A.at(g,q.x,q.y,q.rot,2-q.sq,q.sq,()=>{if(c.tail)c.tail(g,q);
  for(const s of[-1,1]){const f=Math.max(0,s<0?q.fl:q.fr);A.at(g,s*17,-3-f*8,s*-.08,1,1,()=>A.e(g,0,0,15,10,c.c,OL,6))}
  const behind=o.act==='joy';if(behind)for(const s of[-1,1])arm(g,s,s<0?q.al:q.ar,c.c,c.bk);
  A.p(g,BD,c.c,OL,6.5);g.save();g.clip(pp(BD));A.e(g,0,-14,20,21,c.b);g.restore();wearing(g,W,'body',q);
  if(!behind&&o.act!=='eat')for(const s of[-1,1])arm(g,s,s<0?q.al:q.ar,c.c,c.bk);
  wearing(g,W,'neck2',q);
  A.at(g,q.lx*2,-96+q.hy,q.hr,big,big,()=>{c.back(g,q);A.p(g,HD,c.c,OL,6.5);A.at(g,q.lx*4,0,0,1,1,()=>0);c.front(g,q);face(g,q,c);A.at(g,q.lx*9,2+q.ly*5,0,1,1,()=>wearing(g,W,'face',q));wearing(g,W,'hat',q)});
  A.at(g,q.lx*2,-43+q.hy*.4,0,1,1,()=>wearing(g,W,'neck',q));
  if(o.act==='eat')for(const s of[-1,1])arm(g,s,-.6,c.c,c.bk);
  hand(g,o,q,40,-22)})}
 g.restore();if(!o.nf)A.fx(g,o,k)};
/* 동작 위에 뜨는 것: 하트, 음표, Z, 물음표, 반짝이 */
A.fx=(g,o,k)=>{const u=o.at==null?o.t:o.at,H=(o.st<2?128:o.st===2?132:172)*k;const up=(n,sp,f)=>{for(let i=0;i<n;i++){const w=(u*sp+i/n)%1;if(u*sp<i/n)continue;A.al(g,sin(w*PI),()=>f(i,w))}};
 if(o.act==='love'||o.act==='joy')up(4,.55,(i,w)=>A.at(g,o.x+(i-1.5)*34*k+6*sin(w*7+i),o.y-H*.75-w*62*k,.2*sin(w*6+i),(.7+.3*A.rn(i))*k*1.15,(.7+.3*A.rn(i))*k*1.15,()=>A.p(g,A.heart,['#ff8f92','#ffb3b8','#ffa184','#ffc7a8'][i],'#fff',3)));
 else if(o.act==='sleep')up(3,.3,(i,w)=>A.at(g,o.x+(52+w*30)*k,o.y-H*.8-w*46*k,0,(.5+w*.6)*k,(.5+w*.6)*k,()=>A.p(g,'M-9-10L9-10-9 10 9 10',null,'#a7a2c6',5)));
 else if(o.act==='sing')up(3,.5,(i,w)=>A.at(g,o.x+(i%2?66:-70)*k+8*sin(w*6),o.y-H*.7-w*40*k,.15*sin(w*8),k,k,()=>{A.e(g,-5,9,6,4.800,OL,null,0,-.3);A.p(g,'M0 8L0-12C4-6 10-8 10 0',null,OL,3.800)}));
 else if(o.act==='play'){const w=(u*1.25)%1;A.at(g,o.x+cos(u*3.9)*62*k,o.y-H-sin(w*PI)*30*k,u*3,k*1.1,k*1.1,()=>{A.e(g,0,0,17,17,'#ffe6a6',OL,5);A.p(g,'M-15-7C-6-2 6-2 15-7M-15 7C-6 2 6 2 15 7',null,'#ff9f8f',4)})}};
/* 말풍선 안 기호 */
A.mark=(g,k,x,y,s)=>A.at(g,x,y,0,s,s,()=>{const c='#b7a288';if(k==='!'){A.p(g,'M0-15L0 5',null,c,8);A.e(g,0,16,4.500,4.500,c)}else if(k==='?'){A.p(g,'M-9-9C-8-18 9-18 9-8 9-1 0-1 0 6',null,c,6.500);A.e(g,0,16,4,4,c)}else if(k==='h')A.at(g,0,2,0,1.25,1.25,()=>A.p(g,A.heart,'#ff8f92'));else if(k==='z')A.p(g,'M-8-9L8-9-8 9 8 9',null,'#a7a2c6',5);else if(k==='f')A.at(g,0,1,0,.8,.8,()=>A.snack(g,'cookie',0));else for(let i=-1;i<2;i++)A.e(g,i*12,0,3.600,3.600,c)});
/* 조약돌과 표정 하트 */
A.stone=(g,x,y,s)=>A.at(g,x,y,0,s,s,()=>{A.p(g,'M-15 2C-16-7-7-12 2-11 11-11 17-5 16 3 15 10 6 12-3 11-11 11-15 8-15 2Z','#cfc9b6','#b3ab95',1.600);A.e(g,-5,-6,6,2.600,'#e4dfd0',null,0,-.3);A.e(g,-4,0,1.500,1.700,'#6b6354');A.e(g,6,0,1.500,1.700,'#6b6354');A.p(g,'M-1 3C0 5 2 5 3 3',null,'#6b6354',1.500)});
A.RX=[['love','설레요','#ff8587'],['laugh','웃겨요','#ffc24d'],['wow','놀랐어요','#8fc4ea'],['moved','감동이에요','#f0a3d0'],['thanks','고마워요','#9ed29b'],['hug','안아 줄래요','#ff9f7a']];
A.rx=(g,k,x,y,s)=>{const c=(A.RX.find(q=>q[0]===k)||A.RX[0])[2],E='#6e3a3e';A.at(g,x,y,0,s,s,()=>{A.p(g,A.heart,c);A.al(g,.4,()=>A.e(g,-6,-8,3.200,2,'#fff',null,0,-.5));const e=(f)=>{f(-4.200,-4);f(4.200,-4)};
 if(k==='love')e((a,b)=>A.at(g,a,b,0,.24,.24,()=>A.p(g,A.heart,'#d8383f')));else if(k==='laugh'||k==='hug')e((a,b)=>A.at(g,a,b,0,1,1,()=>A.p(g,'M-1.800 1C-1-1 1-1 1.800 1',null,E,1.100)));else if(k==='wow')e((a,b)=>{A.e(g,a,b,1.700,1.900,'#fff');A.e(g,a,b,.9,1,E)});else if(k==='moved')e((a,b)=>{A.e(g,a,b,1.500,1.700,E);A.e(g,a-.5,b-.6,.6,.6,'#fff');A.p(g,'M'+a+' '+(b+2.500)+'L'+a+' '+(b+4.500),null,'#d9f1ff',1.300)});else e((a,b)=>A.e(g,a,b,1.100,1.200,E));
 if(k==='wow')A.e(g,0,0,1.200,1.500,E);else if(k==='laugh')A.p(g,'M-2.500-1.500L2.500-1.500C2.500 2-2.500 2-2.500-1.500Z',E);else A.p(g,'M-1.800-1C-1 .6 1 .6 1.800-1',null,E,1.100)})};
/* 화면 아이콘: 24칸, 둥근 선 */
A.I={home:'M12 2.800c4.300 0 7.600 5 7.600 10 0 4.700-3.300 8.400-7.600 8.400s-7.600-3.700-7.600-8.400c0-5 3.300-10 7.600-10z',homeh:'M12 16.300c-.8-1-4-2.400-4-4.900 0-1.500 1.100-2.400 2.200-2.400.8 0 1.500.5 1.800 1.200.3-.7 1-1.200 1.800-1.200 1.100 0 2.200.9 2.200 2.400 0 2.500-3.200 3.900-4 4.900z',
 book:'M6 4h14M6 4a2.200 2.200 0 0 0 0 4.500h14M6 8.500h14M6 4h14v4.500M18 10H6.500a2.200 2.200 0 0 0 0 4.500H20M6 16a2.200 2.200 0 0 0 0 4.500h14V16zM14.500 4v3l1.500-1 1.500 1V4',
 pet:'M6.200 7.200C4 7.600 3 5.500 4 4.200 5.200 2.700 7.600 3.300 8.200 5c2.300-1 5.300-1 7.600 0 .6-1.700 3-2.300 4.200-.8 1 1.300 0 3.400-2.200 3 1.700 1.500 2.700 3.500 2.700 5.600 0 4.700-3.800 7.700-8.500 7.700s-8.500-3-8.500-7.700c0-2.100 1-4.100 2.700-5.600zM8.500 12v.6M15.500 12v.6M10.300 14.500c.4 1.200 1.700 1.200 1.700.1 0 1.100 1.300 1.100 1.700-.1',
 shop:'M5.500 3.500h13l2.300 5.300c0 1.600-1.200 2.700-2.700 2.700-1.300 0-2.300-.9-2.600-2-.4 1.200-1.500 2-3.500 2s-3.100-.8-3.500-2c-.3 1.100-1.300 2-2.600 2-1.500 0-2.700-1.100-2.700-2.700zM5 13v7.500h14V13M9.500 20.500V17a2.500 2.500 0 0 1 5 0v3.500M8.500 9l1-5.500M15.500 9l-1-5.500',
 duo:'M8.300 11.500a3.600 3.600 0 1 0 0-7.200 3.600 3.600 0 0 0 0 7.200zM2.500 20c0-3.400 2.500-5.800 5.800-5.800 1.500 0 2.800.5 3.700 1.300M17 20.500c-.8-1.100-4.300-2.500-4.300-5 0-1.500 1.100-2.400 2.200-2.400.9 0 1.700.5 2.100 1.300.4-.8 1.200-1.300 2.100-1.300 1.100 0 2.200.9 2.200 2.400 0 2.500-3.500 3.900-4.300 5zM15 5a3.200 3.200 0 0 1 1.300 6',
 egg:'M12 3c4 0 7.200 4.700 7.200 9.600 0 4.600-3.100 8-7.200 8s-7.200-3.400-7.200-8C4.800 7.700 8 3 12 3zM5 12l2.800-2 2.800 2.600L13.500 10l2.700 2.600 2.800-2',poke:'M20.500 3.800 3.500 10l6 3.300 3.800 6.700zM9.500 13.300l5.500-4.500',bell:'M12 3.500c-3.600 0-5.800 2.700-5.800 6v4L4.500 17h15l-1.700-3.500v-4c0-3.300-2.200-6-5.800-6zM10 19.500c.6 1 3.400 1 4 0',
 back:'M10.500 5.500 4 12l6.500 6.500M4.500 12H20',x:'M6 6l12 12M18 6 6 18',mark:'M6.500 3.500h11v17L12 16l-5.500 4.500z',pen:'M4 20l1-4.500L16 4.500l3.500 3.500L8.500 19zM13.500 7l3.500 3.500M13 20h7',find:'M10.500 17a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13zM15.500 15.500 20 20',next:'M9 5.500l6.500 6.500L9 18.500',down:'M5.500 9l6.500 6.500L18.500 9',lock:'M6 10.500h12v9.500H6zM8.500 10.500V8a3.500 3.500 0 0 1 7 0v2.500M12 14.500v2',ok:'M5 12.500l4.500 4.500L19 7',cal:'M4 5.500h16V20H4zM4 9.500h16M8.500 3.500v3.500M15.500 3.500v3.500',cake:'M4 20h16v-8H4zM4 15.500c2 1.500 3.300 1.500 5.300 0 2 1.500 3.400 1.500 5.400 0 2 1.500 3.300 1.500 5.300 0M12 12V8M12 5.500v-1',send:'M12 19V5.500M6 11.500l6-6 6 6',clock:'M12 20.500a8.500 8.500 0 1 0 0-17 8.500 8.500 0 0 0 0 17zM12 7.500V12l3 2',cam:'M4 7.500h4l1.500-2.500h5L16 7.500h4V19H4zM12 16a3.200 3.200 0 1 0 0-6.400 3.200 3.200 0 0 0 0 6.400z',plus:'M12 5v14M5 12h14',list:'M5 6.500h14M5 12h14M5 17.500h14',copy:'M8.500 8.500H20V20H8.500zM15.500 8.500V4H4v11.500h4.500'};
A.ic=(g,n,x,y,z,c,w,f)=>A.at(g,x-z/2,y-z/2,0,z/24,z/24,()=>A.p(g,A.I[n],f?c:null,c,w||1.600));
})();

/* 롤리팝폰 몸체 둘째 파일: 뒷면, 부분 떠 두기, 여닫는 중간 모습 */
(function(){
const DV=window.DV,CL=DV.CL,T2=Math.PI*2;
const lg=(g,x,y,a,b,...c)=>{const q=g.createLinearGradient(x,y,a,b);c.forEach((k,i)=>Array.isArray(k)?q.addColorStop(k[0],k[1]):q.addColorStop(i/(c.length-1),k));return q},rr=(g,x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};
/* 뒷면: 보도 사진(보드나라 70174, 지디넷 2009-03-24)에서 본 대로. 앞면보다 짙은 무광 한 판, 가운데 볼록한 카메라, 양옆 옅은 받침, 배터리 덮개 금 */
DV.back=(g,col)=>{const c=CL[col],q=({aqua:['#0a86c6','#0a5fae','#0b4f9c'],pink:['#ee7f9d','#dd5a7e','#c9486c'],titan:['#6b6662','#4c4845','#3a3735']})[col],T=a=>'rgba('+(col==='aqua'?'120,225,240':'255,255,255')+','+(col==='aqua'?a:a*.6)+')',B=()=>{g.beginPath();g.moveTo(4,-14);g.quadraticCurveTo(204,-48,405,-14);g.lineTo(406,745);g.quadraticCurveTo(402,764,386,769);g.quadraticCurveTo(204,832,23,769);g.quadraticCurveTo(7,764,3,745);g.closePath()};
  B();g.fillStyle=lg(g,0,0,409,0,[0,q[0]],[.06,q[1]],[.5,q[2]],[.94,q[1]],[1,q[0]]);g.fill();g.save();B();g.clip();g.fillStyle=lg(g,409,-40,60,800,T(.26),'rgba(255,255,255,0)','rgba(255,255,255,0)',T(.2));g.fillRect(0,-50,409,880);
  /* 받침 둘 */
  [[92,56],[317,56]].forEach(k=>{rr(g,k[0]-15,k[1]-13,30,26,11);g.fillStyle='rgba(255,255,255,.05)';g.fill();g.strokeStyle='rgba(0,0,0,.22)';g.lineWidth=1.300;g.stroke()});
  /* 볼록한 자리 */
  const X=204.500,Y=84;let r=g.createRadialGradient(X-14,Y-22,14,X,Y,82);r.addColorStop(0,T(.6));r.addColorStop(.5,T(.24));r.addColorStop(.78,'rgba(0,10,40,.2)');r.addColorStop(1,'rgba(0,10,40,0)');g.fillStyle=r;g.beginPath();g.arc(X,Y,82,0,T2);g.fill();
  g.beginPath();g.arc(X,Y,43,0,T2);g.fillStyle=lg(g,0,Y-43,0,Y+43,'#e9eef2','#7d858c','#cfd6db');g.fill();g.beginPath();g.arc(X,Y,38,0,T2);g.fillStyle='#0a0b0e';g.fill();
  g.setLineDash([1.600,4]);g.beginPath();g.arc(X,Y,33,0,T2);g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=2.600;g.stroke();g.setLineDash([]);g.beginPath();g.arc(X,Y,25,0,T2);g.strokeStyle='#33373d';g.lineWidth=2;g.stroke();
  r=g.createRadialGradient(X-4,Y-5,1,X,Y,18);r.addColorStop(0,'#44538a');r.addColorStop(.5,'#141a33');r.addColorStop(1,'#030406');g.fillStyle=r;g.beginPath();g.arc(X,Y,18,0,T2);g.fill();g.beginPath();g.ellipse(X-7,Y-8,5,3,-.7,0,T2);g.fillStyle='rgba(255,255,255,.75)';g.fill();
  /* 배터리 덮개 금 */
  [[0,'rgba(0,0,0,.4)'],[1.800,'rgba(255,255,255,.3)']].forEach(k=>{g.beginPath();g.moveTo(0,172+k[0]);g.quadraticCurveTo(204,156+k[0],409,172+k[0]);g.strokeStyle=k[1];g.lineWidth=1.500;g.stroke()});g.restore();B();g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1.500;g.stroke()};
/* 부분마다 따로 떠 둔 그림. pad 10, 축은 lidIn 815 / lidOut 40 / base 50 */
DV.PAD=10;DV.SZ={base:[429,880,50],lidIn:[429,865,815],lidOut:[429,860,40],back:[429,880,50]};
DV.make=(k,s,cv)=>{const z=DV.SZ[k],c=cv||document.createElement('canvas');c.width=z[0]*s;c.height=z[1]*s;c._s=s;return c};
DV.paint=(c,k,col,o)=>{const g=c.getContext('2d'),z=DV.SZ[k];g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.setTransform(c._s,0,0,c._s,DV.PAD*c._s,z[2]*c._s);g.save();DV[k](g,col,o);g.restore();return c};
/* 여닫는 중간 모습을 가로로 잘게 잘라 원근을 넣어 그리기(모션·이미지 저장용). k 0 펼침 ~ 1 닫힘, 축이 (0,0) */
let fc;DV.fold=(G,k,inn,out)=>{let g=G;if(k<=.002){G.drawImage(inn,-10,-815,429,865);return}if(k>=.998){G.drawImage(out,-10,-40,429,860);return}
  /* 그늘이 덮개 밖으로 나가지 않게 따로 그린 뒤 얹음 */fc=fc||document.createElement('canvas');fc.width=1300;fc.height=3500;g=fc.getContext('2d');g.setTransform(2,0,0,2,240,2340);
  const th=k*Math.PI,cs=Math.cos(th),sn=Math.sin(th),F=2600,a=cs>=0,im=a?inn:out,s=im._s,n=140,h=805/n,pr=d=>{const p=F/(F-d*sn);return[-d*cs*p,p]};
  /* 덮개 두께: 덮개 뒤에 먼저 그려 가장자리만 보임 */
  if(sn>.2){const e=pr(784),w=190*e[1];g.fillStyle=lg(g,0,e[0]-9*sn,0,e[0]+14*sn,'#fbfcfd','#aeb4ba');g.beginPath();g.roundRect(204.5-w,e[0]-10*sn,w*2,(a?14:22)*sn,6);g.fill()}
  for(let i=0;i<n;i++){const j=a?n-1-i:i;const d0=j*h,d1=d0+h,p0=pr(d0),p1=pr(d1),y0=Math.min(p0[0],p1[0]),y1=Math.max(p0[0],p1[0]),p=(p0[1]+p1[1])/2,sy=a?(815-d1)*s:(40+d0)*s;g.drawImage(im,0,sy,im.width,h*s+1,204.5-214.5*p,y0,429*p,Math.max(.6,y1-y0+.6))}
  /* 접히는 동안 어두워짐 */
  g.globalCompositeOperation='source-atop';  const e=pr(805);g.fillStyle='rgba(0,0,0,'+.28*sn+')';g.beginPath();const q0=pr(0);g.moveTo(0,q0[0]);g.lineTo(204.5-204.5*e[1],e[0]);g.lineTo(204.5+204.5*e[1],e[0]);g.lineTo(409,q0[0]);g.fill();g.globalCompositeOperation='source-over';G.drawImage(fc,-120,-1170,650,1750)};
})();

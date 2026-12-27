/* 셋로그 영상 카드 위 글과 단추, 스마일 얼굴. 직접 써보기와 모션이 같이 씀 */
(function(){
const FF='Pretendard,-apple-system,"Noto Sans KR",sans-serif',C={me:'#f767f5',yuna:'#ff7a45',sol:'#6d8bff',dami:'#ffc93d',jun:'#3fc6c0',sera:'#a77bff',min:'#5cc46a',bori:'#ff8fb1',ian:'#4fb3ff',noa:'#e2574c'},P={};
const face=SC.face=(g,x,y,r,c,up)=>{g.save();g.translate(x,y);if(!up)g.scale(1,-1);g.fillStyle=c;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.strokeStyle=g.fillStyle='#1b1020';g.lineWidth=r*.11;g.lineCap='round';g.beginPath();g.arc(0,-r*.02,r*.58,.16,Math.PI-.16);g.stroke();[-1,1].forEach(s=>{g.beginPath();g.ellipse(s*r*.2,-r*.36,r*.065,r*.17,0,0,7);g.fill()});g.restore()};
SC.col=u=>C[u]||'#f767f5';SC.ava=(u,z)=>{const c=document.createElement('canvas');c.width=c.height=z||160;face(c.getContext('2d'),c.width/2,c.width/2,c.width/2+.5,SC.col(u));return c};
const ico=(g,n,x,y,z,f,c)=>{const k=n+f,p=P[k]=P[k]||new Path2D((LVI[n]||['',''])[f?1:0]);g.save();g.translate(x-z/2,y-z/2);g.scale(z/256,z/256);g.fillStyle=c||'#fff';g.fill(p);g.restore()},
tx=(g,s,x,y,z,w,al,c)=>{g.font=`${w} ${z}px ${FF}`;g.textAlign=al||'left';g.fillStyle=c||'#fff';g.fillText(s,x,y)};
/* 가로로 넓은 굵은 시각 */
SC.time=(g,s,x,y,z)=>{g.save();g.translate(x,y);g.scale(1.34,1);tx(g,s,0,0,z,900,'center');g.restore()};
SC.hm=n=>(n%24)+':00';SC.rad=(w,h)=>Math.min(w*.072,h*.2);
/* o: {k 배율, n 이름, a 얼굴 그림, t 시각, x 한마디, cm:{a,x}, rx 이모지, own, act 단추 표시} */
SC.card=(g,x,y,w,h,o)=>{const k=o.k,sm=h<112*k,tg=(z,f)=>{g.save();g.shadowColor='rgba(0,0,0,.38)';g.shadowBlur=z*k;f();g.restore()};g.textBaseline='alphabetic';
const r=14*k,ax=x+17*k+r,ay=y+(sm?10:14)*k+r;if(o.a){g.save();g.beginPath();g.arc(ax,ay,r,0,7);g.clip();const m=Math.min(o.a.naturalWidth||o.a.width,o.a.naturalHeight||o.a.height);g.drawImage(o.a,((o.a.naturalWidth||o.a.width)-m)/2,((o.a.naturalHeight||o.a.height)-m)/2,m,m,ax-r,ay-r,r*2,r*2);g.restore()}
tg(5,()=>{tx(g,o.n,ax+r+8*k,ay+5.300*k,15.500*k,500);if(o.t){const z=(sm?22:25)*k,cy=y+h/2+(sm?0:3*k);SC.time(g,o.t,x+w/2,cy+(o.x?0:z*.36),z);if(o.x)tx(g,o.x,x+w/2,cy+21*k,(sm?15:16.500)*k,500,'center')}
if(o.act){const ix=x+w-27*k;if(o.own)ico(g,'dots-three',ix,y+h-(sm?22:27)*k,27*k,0);else{ico(g,'arrow-bend-up-left',ix,y+h-(sm?h/k*.66:74)*k,21*k,0);if(o.rx)tx(g,o.rx,ix,y+h-(sm?18:21)*k,19*k,400,'center');else ico(g,'heart',ix,y+h-(sm?25:27)*k,21*k,0)}}});
if(o.cm&&!sm){const s=11.500*k,cy=y+h-27*k,cx=x+17*k+s;if(o.cm.a){g.save();g.beginPath();g.arc(cx,cy,s,0,7);g.clip();g.drawImage(o.cm.a,cx-s,cy-s,s*2,s*2);g.restore()}g.font=`800 ${12*k}px ${FF}`;let t=o.cm.x;const mx=w-120*k;while(t.length>2&&g.measureText(t).width>mx)t=t.slice(0,-2)+'…';const W=g.measureText(t).width+20*k;g.fillStyle='rgba(240,240,240,.94)';g.beginPath();g.roundRect(cx+s+5*k,cy-12.500*k,W,25*k,12.500*k);g.fill();tx(g,t,cx+s+15*k,cy+4.300*k,12*k,800,'left','#141414')}};
/* 카드 위에서 누른 곳 */
SC.hit=(w,h,k,px,py,own)=>{if(px<w-52*k)return'';if(own)return py>h-54*k?'more':'';const s=h<112*k;return py>h-(s?h*.5/1:51*k)?'heart':py>h-(s?h:98*k)?'reply':''};
})();

/* 도트 그림 도구(전역 PX). 칸마다 색을 찍고 테두리를 두른다. 부드러운 가장자리 없음. 직접 써보기와 모션이 같이 쓴다 */
(function(){
const M={},hex=c=>{if(M[c])return M[c];let h=c.slice(1);if(h.length===3)h=[...h].map(x=>x+x).join('');return M[c]=[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]},to=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
/* 밝고 어둡게: k -1~1 */
const sh=(c,k)=>{const a=hex(c);return to(k<0?a.map(v=>v*(1+k)):a.map(v=>v+(255-v)*k))};
class B{constructor(w,h){this.w=w;this.h=h;this.d=new Array(w*h).fill(null)}
 p(x,y,c){x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<this.w&&y<this.h)this.d[y*this.w+x]=c;return this}
 g(x,y){return x>=0&&y>=0&&x<this.w&&y<this.h?this.d[y*this.w+x]:null}
 r(x,y,w,h,c){for(let j=0;j<h;j++)for(let i=0;i<w;i++)this.p(x+i,y+j,c);return this}
 e(cx,cy,rx,ry,c){for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const a=(x-cx)/(rx+.35),b=(y-cy)/(ry+.35);if(a*a+b*b<=1)this.p(x,y,c)}return this}
 l(x0,y0,x1,y1,c,t){const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);t=t||1;for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;t>1?this.e(x,y,(t-1)/2,(t-1)/2,c):this.p(x,y,c)}return this}
 /* 다각형 */
 q(P,c){let a=1e9,b=-1e9;P.forEach(p=>{a=Math.min(a,p[1]);b=Math.max(b,p[1])});for(let y=Math.max(0,Math.floor(a));y<=Math.min(this.h-1,Math.ceil(b));y++){const X=[],Y=y+.001;P.forEach((p,i)=>{const n=P[(i+1)%P.length];if((p[1]<=Y&&n[1]>Y)||(n[1]<=Y&&p[1]>Y))X.push(p[0]+(Y-p[1])/(n[1]-p[1])*(n[0]-p[0]))});X.sort((m,n)=>m-n);for(let i=0;i+1<X.length;i+=2)for(let x=Math.round(X[i]);x<Math.round(X[i+1]);x++)this.p(x,y,typeof c==='function'?c(x,y):c)}return this}
 /* 바깥 테두리. c 가 없으면 옆 색을 어둡게 */
 o(c,k){const n=this.d.slice();for(let y=0;y<this.h;y++)for(let x=0;x<this.w;x++)if(!this.d[y*this.w+x]){const v=this.g(x-1,y)||this.g(x+1,y)||this.g(x,y-1)||this.g(x,y+1);if(v)n[y*this.w+x]=c||sh(v,k||-.6)}this.d=n;return this}
 m(b,dx,dy){dx=dx||0;dy=dy||0;for(let y=0;y<b.h;y++)for(let x=0;x<b.w;x++){const v=b.d[y*b.w+x];if(v)this.p(x+dx,y+dy,v)}return this}
 /* 글자표로 찍기 */
 t(x,y,rows,pal){rows.forEach((r,j)=>[...r].forEach((c,i)=>pal[c]&&this.p(x+i,y+j,pal[c])));return this}
 flip(){const n=new B(this.w,this.h);for(let y=0;y<this.h;y++)for(let x=0;x<this.w;x++)n.d[y*this.w+this.w-1-x]=this.d[y*this.w+x];return n}
 /* 잘라 낼 자리 */
 box(){let a=1e9,b=1e9,c=-1,d=-1;for(let y=0;y<this.h;y++)for(let x=0;x<this.w;x++)if(this.d[y*this.w+x]){a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);d=Math.max(d,y)}return[a,b,c-a+1,d-b+1]}
 cv(crop){const[bx,by,w,h]=crop?this.box():[0,0,this.w,this.h],c=document.createElement('canvas');c.width=Math.max(1,w);c.height=Math.max(1,h);const g=c.getContext('2d'),I=g.createImageData(c.width,c.height);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const v=this.g(x+bx,y+by);if(v){const a=hex(v),i=(y*w+x)*4;I.data[i]=a[0];I.data[i+1]=a[1];I.data[i+2]=a[2];I.data[i+3]=255}}g.putImageData(I,0,0);c.ox=bx;c.oy=by;return c}}
const PX=window.PX={B,sh,hex,to,new:(w,h)=>new B(w,h)},UC={};
/* 주소로: 한 번 그린 것은 다시 쓴다 */
PX.url=(k,f)=>UC[k]||(UC[k]=f().toDataURL());PX.mem=UC;
})();

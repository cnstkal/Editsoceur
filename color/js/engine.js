/* 보정 엔진(픽셀 계산). gl.js 의 셰이더와 같은 식이며, 분석·썸네일·WebGL 이 없는 기기에서 쓴다. */
(function(){
var CM=window.CM,N=CM.N,clamp=CM.clamp,lum=CM.luma,LB=[0,0,0],O=[0,0,0];
var BC=CM.BANDS.map(function(b){return b[2]}).concat(360);
function sm(a,b,x){x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)}
function look(T,k,x){x=clamp(x,0,1)*(N-1);var i=Math.min(N-2,x|0),f=x-i;return T[i*4+k]*(1-f)+T[i*4+4+k]*f}
function soft(b,s){return s<=.5?b-(1-2*s)*b*(1-b):b+(2*s-1)*((b<=.25?((16*b-12)*b+4)*b:Math.sqrt(b))-b)}
function hard(b,s){return s<=.5?2*b*s:1-2*(1-b)*(1-s)}
function ch(m,b,s){switch(m){
  case 1:return b*s;case 2:return b+s-b*s;case 3:return hard(s,b);case 4:return soft(b,s);case 5:return hard(b,s);
  case 6:return b<=0?0:Math.min(1,b/Math.max(1-s,1e-6));case 7:return b>=1?1:1-Math.min(1,(1-b)/Math.max(s,1e-6));
  case 8:return Math.min(1,b+s);case 9:return Math.max(b,s);case 10:return Math.min(b,s);
  case 13:return s<=.5?Math.min(b,2*s):Math.max(b,2*s-1);case 15:return Math.abs(b-s)}return s}
function blend(m,o,c){
  var r=o[0],g=o[1],b=o[2],a=c[3],x=c[0],y=c[1],z=c[2],lb,ls;
  if(m===11||m===12){lb=lum(r,g,b);ls=lum(x,y,z);if((m===11)===(lb>=ls)){x=r;y=g;z=b}}
  else if(m===14||m>15){
    if(m===18){ls=lum(x,y,z);x=r;y=g;z=b;lb=ls}
    else{lb=lum(r,g,b);if(m>15){var A=m===16?[x,y,z]:[r,g,b],D=m===16?[r,g,b]:[x,y,z],mn=Math.min(A[0],A[1],A[2]),sp=Math.max(A[0],A[1],A[2])-mn,sd=Math.max(D[0],D[1],D[2])-Math.min(D[0],D[1],D[2]),q=sp<1e-6?0:sd/sp;x=(A[0]-mn)*q;y=(A[1]-mn)*q;z=(A[2]-mn)*q}}
    ls=lb-lum(x,y,z);x+=ls;y+=ls;z+=ls;var n=Math.min(x,y,z),h=Math.max(x,y,z),t=1;
    if(n<0)t=Math.min(t,lb/Math.max(lb-n,1e-6));if(h>1)t=Math.min(t,(1-lb)/Math.max(h-lb,1e-6));x=lb+(x-lb)*t;y=lb+(y-lb)*t;z=lb+(z-lb)*t}
  else{x=ch(m,r,x);y=ch(m,g,y);z=ch(m,b,z)}
  o[0]=r+(x-r)*a;o[1]=g+(y-g)*a;o[2]=b+(z-b)*a;
}
/* o[0..2] 를 제자리에서 바꾼다. 선명도·빛 번짐·강도는 밖에서 */
/* 자리마다 정해진 난수: 미리보기·조각 저장·다시 저장에서 알갱이가 똑같다 */
function rnd(x,y,s){var h=Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(s,1442695041)|0;h=Math.imul(h^(h>>>13),1274126177);h^=h>>>16;return (h&65535)/65535}
CM.grain=function(W,H){return Math.max(1,Math.round(Math.max(W,H)/1800))};
/* nx,ny: 알갱이 자리(없으면 노이즈를 건너뜀: 분석용) */
CM.pixel=function(k,o,nx,ny,na){
  var r0=o[0],g0=o[1],b0=o[2],i,j,f,v;
  for(i=0;i<k.fx.length;i++){f=k.fx[i];v=f.v;
    if(f.t===0)for(j=0;j<3;j++)o[j]=clamp(o[j]*v[j],0,1);
    else if(f.t===1)for(j=0;j<3;j++)o[j]=clamp((Math.pow(o[j],v[0])-.5)*v[1]+.5,0,1);
    else if(f.t===2){var X=Math.max(o[0],o[1],o[2]),M=Math.min(o[0],o[1],o[2]),l=(X+M)/2,s=X-M<1e-6?0:(X-M)/Math.max(1e-6,1-Math.abs(2*l-1)),h=(CM.hue(o[0],o[1],o[2])+v[0]+720)%360;
      s=clamp(s*v[1],0,1);l=v[2]>0?l+(1-l)*v[2]:l*(1+v[2]);CM.hsl2rgb(h,s,l,o)}
    else if(f.t===3)blend(v[0],o,f.c);
    else if(f.t===5){if(nx!==undefined&&rnd(nx,ny,i*8+7)<v[1])for(j=0;j<3;j++)o[j]=clamp(o[j]+(rnd(nx,ny,i*8+(v[2]?j:0))*2-1)*v[0]*na,0,1)}
    else{var y0=lum(r0,g0,b0);for(j=0;j<3;j++)o[j]+=(y0-o[j])*f.c[3]}
  }
  var r=o[0],g=o[1],b=o[2];
  if(k.hasWb){r=look(k.A,0,r);g=look(k.A,1,g);b=look(k.A,2,b)}
  /* 명암은 제일 밝은·어두운 채널만 곡선에 태우고 가운데는 비율로: 색상각이 틀어지지 않는다 */
  if(k.hasTone){var hi=Math.max(r,g,b),lo=Math.min(r,g,b),H=look(k.A,3,hi),W=look(k.A,3,lo),q=hi-lo<1e-5?0:(H-W)/(hi-lo);r=W+(r-lo)*q;g=W+(g-lo)*q;b=W+(b-lo)*q}
  if(k.color){
    var hu=CM.hue(r,g,b);i=0;while(i<7&&hu>=BC[i+1])i++;
    var t=(hu-BC[i])/(BC[i+1]-BC[i]),n=(i+1)%8,B=k.bands;t=t*t*(3-2*t);
    CM.toLab(r,g,b,LB);var C=Math.hypot(LB[1],LB[2]),w=sm(.008,.05,C),dh=(B[i*3]*(1-t)+B[n*3]*t)*w*.6108652,ds=(B[i*3+1]*(1-t)+B[n*3+1]*t)*w,dl=(B[i*3+2]*(1-t)+B[n*3+2]*t)*w,
      sc=Math.max(0,1+ds)*(k.sat<0?1+k.sat:1+k.sat*(1-.5*Math.min(1,C/.25))),cs=Math.cos(dh)*sc,sn=Math.sin(dh)*sc,L=clamp(LB[0]*(1+.35*dl),0,1);
    CM.fromLab(L,LB[1]*cs-LB[2]*sn,LB[1]*sn+LB[2]*cs,O);r=O[0];g=O[1];b=O[2];
  }
  if(k.hasC){r=look(k.C,0,r);g=look(k.C,1,g);b=look(k.C,2,b)}
  o[0]=r;o[1]=g;o[2]=b;
};
/* 색만 바꾸는 간단한 실행: Float32 RGB 묶음 → 새 묶음 */
CM.run=function(src,k){
  var out=new Float32Array(src.length),o=[0,0,0],s=k.strength;
  for(var i=0;i<src.length;i+=3){o[0]=src[i];o[1]=src[i+1];o[2]=src[i+2];CM.pixel(k,o);
    for(var j=0;j<3;j++)out[i+j]=src[i+j]+(o[j]-src[i+j])*s}
  return out;
};
/* 빛 번짐 그림: 작게 줄인 보정 결과의 밝은 곳만 흐리게 */
CM.bloomMap=function(im,k){
  if(!k.bloom||!im)return null;
  var w=im.width,h=im.height,d=im.data,a=new Float32Array(w*h*4),o=[0,0,0],i,j;
  for(i=0;i<w*h;i++){for(j=0;j<3;j++)o[j]=d[i*4+j]/255;CM.pixel(k,o);for(j=0;j<3;j++)a[i*4+j]=clamp((o[j]-.7)/.3,0,1);a[i*4+3]=1}
  var R=Math.max(1,Math.round(Math.max(w,h)*.06)),t=new Float32Array(a.length);
  function box(s,e,n,m,st,sl){for(var y=0;y<m;y++)for(var c=0;c<3;c++){var q=y*sl+c,sum=0,x;for(x=-R;x<=R;x++)sum+=s[q+clamp(x,0,n-1)*st];for(x=0;x<n;x++){e[q+x*st]=sum/(2*R+1);sum+=s[q+Math.min(n-1,x+R+1)*st]-s[q+Math.max(0,x-R)*st]}}}
  for(i=0;i<3;i++){box(a,t,w,h,4,w*4);box(t,a,h,w,w*4,4)}
  for(i=3;i<a.length;i+=4)a[i]=1;
  return {w:w,h:h,d:a};
};
/* ImageData 의 한 부분을 보정. g 는 전체 사진 안에서의 자리 {x,y,W,H} */
CM.processData=function(im,k,bm,g){
  var w=im.width,h=im.height,d=im.data,out=new ImageData(w,h),e=out.data,o=[0,0,0],x,y,i,j;g=g||{x:0,y:0,W:w,H:h};var gs=CM.grain(g.W,g.H),na=clamp(Math.max(g.W,g.H)/1600,.25,1);/* 작은 사진은 알갱이가 커 보이므로 약하게 */
  function Y(x,y){var q=(clamp(y,0,h-1)*w+clamp(x,0,w-1))*4;return (.3*d[q]+.59*d[q+1]+.11*d[q+2])/255}
  for(y=0;y<h;y++)for(x=0;x<w;x++){
    i=(y*w+x)*4;for(j=0;j<3;j++)o[j]=d[i+j]/255;CM.pixel(k,o,(g.x+x)/gs|0,(g.y+y)/gs|0,na);
    if(k.sharp){var dt=clamp((Y(x,y)-(Y(x-1,y)+Y(x+1,y)+Y(x,y-1)+Y(x,y+1))/4)*k.sharp*1.6,-.1,.1);for(j=0;j<3;j++)o[j]=clamp(o[j]+dt,0,1)}
    if(bm){var u=clamp((g.x+x+.5)/g.W*bm.w-.5,0,bm.w-1),v=clamp((g.y+y+.5)/g.H*bm.h-.5,0,bm.h-1),ui=Math.min(bm.w-2,u|0),vi=Math.min(bm.h-2,v|0);ui=Math.max(0,ui);vi=Math.max(0,vi);u-=ui;v-=vi;
      for(j=0;j<3;j++){var p=(vi*bm.w+ui)*4+j,z=(bm.d[p]*(1-u)+bm.d[p+4]*u)*(1-v)+(bm.d[p+bm.w*4]*(1-u)+bm.d[p+bm.w*4+4]*u)*v;o[j]=1-(1-o[j])*(1-z*k.bloom)}}
    for(j=0;j<3;j++)e[i+j]=(d[i+j]/255+(o[j]-d[i+j]/255)*k.strength)*255+.5|0;
    e[i+3]=d[i+3];
  }
  return out;
};
})();

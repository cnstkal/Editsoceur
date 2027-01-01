/* 보정값(레시피)의 정의와, 보정값 → 계산표(LUT) 굽기. 원본 사진과는 완전히 따로 있는 값이다. */
(function(){
var CM=window.CM,clamp=CM.clamp,N=CM.N=1024;
/* [이름표 키, 이름, 최소, 최대, 기본, 단계] */
CM.BASIC=[
 ['밝기',[['bright','밝기',-100,100,0,1],['exposure','노출',-3,3,0,.05],['contrast','대비',-100,100,0,1],['hi','하이라이트',-100,100,0,1],['sh','섀도',-100,100,0,1],['wh','화이트',-100,100,0,1],['bl','블랙',-100,100,0,1],['gamma','감마',.4,2.5,1,.01]]],
 ['색',[['temp','색온도',-100,100,0,1],['tint','색조',-100,100,0,1],['sat','채도',-100,100,0,1]]],
 ['마무리',[['sharp','선명도',0,100,0,1],['fade','페이드',0,100,0,1],['bloom','빛 번짐',0,100,0,1]]]];
CM.BANDS=[['red','빨강',0,'#f0483e'],['orange','주황',30,'#f59331'],['yellow','노랑',60,'#f2d330'],['green','초록',120,'#45b854'],['aqua','청록',180,'#35c4c4'],['blue','파랑',240,'#3f6fe8'],['purple','보라',280,'#8a52e0'],['magenta','자홍',320,'#e04cb4']];
CM.MODES=[['normal','일반'],['multiply','곱하기'],['screen','스크린'],['overlay','오버레이'],['soft','소프트 라이트'],['hard','하드 라이트'],['dodge','색상 닷지'],['burn','색상 번'],['add','더하기'],['lighten','밝게'],['darken','어둡게'],['lighter','밝은 색상'],['darker','어두운 색상'],['pin','핀 라이트'],['color','색상'],['difference','차이'],['hue','색조'],['saturation','채도'],['luminosity','광도']];
/* 순서대로 거는 효과 단계. 네 번째 값부터가 조절 칸 */
CM.FX={
 cb:['색상 균형',[['r','빨강',-100,100,0],['g','초록',-100,100,0],['b','파랑',-100,100,0]]],
 bc:['밝기·대비',[['b','밝기',-100,100,0],['c','대비',-100,100,0]]],
 hsl:['색조·채도·명도',[['h','색조',-180,180,0],['s','채도',-100,100,0],['l','명도',-100,100,0]]],
 layer:['색 레이어',[['o','불투명도',0,100,50]]],
 noise:['노이즈',[['s','강도',0,100,40],['a','양',0,100,20]]],
 gray:['흑백 원본 겹치기',[['o','불투명도',0,100,20]]]};
CM.FXT=['cb','bc','hsl','layer','gray','noise'];CM.FXMAX=16;
CM.newFx=function(t){var f={t:t,on:1};CM.FX[t][1].forEach(function(c){f[c[0]]=c[4]});if(t==='layer'){f.color='#ff9db8';f.m='soft'}if(t==='noise')f.k='gray';return f};
var CH=CM.CH=['rgb','r','g','b'];
CM.defaults=function(){
  var p={fx:[],strength:100,hsl:{},curve:{}};
  CM.BASIC.forEach(function(g){g[1].forEach(function(d){p[d[0]]=d[4]})});
  CM.BANDS.forEach(function(b){p.hsl[b[0]]=[0,0,0]});CH.forEach(function(c){p.curve[c]=[[0,0],[1,1]]});return p;
};
CM.clone=function(o){return JSON.parse(JSON.stringify(o))};
var DEF=JSON.stringify(CM.defaults());
CM.isDefault=function(p){var q=CM.clone(p);q.strength=100;return JSON.stringify(Object.assign(CM.defaults(),q))===DEF};

/* 오르내림이 튀지 않는 곡선(단조 3차 보간) */
CM.spline=function(pts){
  var n=pts.length,d=[],m=[],i;
  for(i=0;i<n-1;i++)d.push((pts[i+1][1]-pts[i][1])/Math.max(1e-6,pts[i+1][0]-pts[i][0]));
  m[0]=d[0];m[n-1]=d[n-2];
  for(i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]);
  for(i=0;i<n-1;i++){if(d[i]===0){m[i]=m[i+1]=0;continue}m[i]=d[i]>0?Math.min(m[i],3*d[i]):Math.max(m[i],3*d[i]);m[i+1]=d[i]>0?Math.min(m[i+1],3*d[i]):Math.max(m[i+1],3*d[i])}
  return function(x){
    if(x<=pts[0][0])return pts[0][1];if(x>=pts[n-1][0])return pts[n-1][1];
    var i=0;while(x>pts[i+1][0])i++;
    var h=pts[i+1][0]-pts[i][0],t=(x-pts[i][0])/h,t2=t*t,t3=t2*t;
    return (2*t3-3*t2+1)*pts[i][1]+(t3-2*t2+t)*h*m[i]+(3*t2-2*t3)*pts[i+1][1]+(t3-t2)*h*m[i+1];
  };
};
/* 명암 슬라이더를 모두 합친 한 줄짜리 함수(곡선 제외) */
CM.tone=function(p,x){
  if(p.exposure){var g=Math.pow(2,p.exposure),l=CM.dec(x);x=CM.enc(g>1?l*g/(1+l*(g-1)):l*g)}
  if(p.gamma!==1)x=Math.pow(x,1/p.gamma);
  if(p.bright)x+=p.bright/100*.9*x*(1-x);
  if(p.contrast)x-=p.contrast/100*.85*Math.sin(2*Math.PI*x)/(2*Math.PI);
  var y=x,u=1-x;
  if(p.hi)y+=p.hi/100*.13*6.75*x*x*u;
  if(p.sh)y+=p.sh/100*.13*6.75*x*u*u;
  if(p.wh)y+=p.wh/100*.18*x*x*x*x;
  if(p.bl)y+=p.bl/100*.18*u*u*u*u;
  if(p.fade)y=y*(1-p.fade/100*.27)+p.fade/100*.2;
  return clamp(y,0,1);
};
/* 화이트 밸런스: 선형 RGB 에 곱하는 값. 회색의 밝기는 그대로 둔다 */
CM.wb=function(temp,tint){
  var t=temp/100,m=tint/100,r=Math.pow(2,.6*t+.14*m),g=Math.pow(2,-.36*m),b=Math.pow(2,-.75*t+.14*m),y=.2126*r+.7152*g+.0722*b;
  return [r/y,g/y,b/y];
};
CM.bake=function(p){
  var wb=CM.wb(p.temp,p.tint),A=new Float32Array(N*4),C=new Float32Array(N*4),i,k,last=0,
    cv=CH.map(function(c){var q=p.curve[c];return q.length===2&&q[0][0]===0&&q[0][1]===0&&q[1][0]===1&&q[1][1]===1?null:CM.spline(q)});
  for(i=0;i<N;i++){
    var x=i/(N-1),l=CM.dec(x);
    for(k=0;k<3;k++){A[i*4+k]=wb[k]===1?x:CM.enc(Math.min(1,l*wb[k]));C[i*4+k]=cv[k+1]?clamp(cv[k+1](x),0,1):x}
    var y=CM.tone(p,x);if(cv[0])y=clamp(cv[0](y),0,1);
    if(!cv[0])y=last=Math.max(last,y);
    A[i*4+3]=y;
  }
  var fx=p.fx.filter(function(f){return f.on}).slice(0,CM.FXMAX).map(function(f){
    var t=CM.FXT.indexOf(f.t),v=[0,0,0],c=[0,0,0,0];
    if(f.t==='cb')v=[1+f.r/100,1+f.g/100,1+f.b/100];
    /* 밝기·대비·색상 균형 공식은 아이비스 페인트 전/후 사진으로 맞춘 것 */
    else if(f.t==='bc')v=[Math.pow(2,-f.b/100*1.166),f.c>0?1/(1-Math.min(.99,f.c/100*.87)):1+f.c/100*.87,0];
    else if(f.t==='hsl')v=[f.h,1+f.s/100,f.l/100];
    else if(f.t==='noise')v=[f.s/100,f.a/100,f.k==='color'?1:0];
    else{c[3]=f.o/100;if(f.t==='layer'){v[0]=CM.MODES.findIndex(function(m){return m[0]===f.m});var h=CM.unhex(f.color);c[0]=h[0];c[1]=h[1];c[2]=h[2]}}
    return {t:t,v:v,c:c};
  });
  var bands=[],anyB=false;CM.BANDS.forEach(function(b){var q=p.hsl[b[0]];if(q[0]||q[1]||q[2])anyB=true;bands.push(q[0]/100,q[1]/100,q[2]/100)});
  var hasTone=false;for(i=0;i<N;i+=31)if(Math.abs(A[i*4+3]-i/(N-1))>1e-5)hasTone=true;
  return {A:A,C:C,fx:fx,bands:bands,sat:p.sat/100,color:anyB||!!p.sat,hasWb:!!(p.temp||p.tint),hasTone:hasTone,hasC:!!(cv[1]||cv[2]||cv[3]),sharp:p.sharp/100,bloom:p.bloom/100,strength:p.strength/100};
};
})();

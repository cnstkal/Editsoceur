/* 색감 맞추기: 참고 사진의 분석 결과 + 내 사진의 표본 → 슬라이더·색상별·곡선 값.
   결과는 모두 편집칸에 보이는 값이라 사람이 이어서 고칠 수 있다. 내 사진마다 새로 계산한다. */
(function(){
var CM=window.CM,clamp=CM.clamp;
function rnd(x){return Math.round(x)}
CM.match=function(src,ref){
  var p=CM.defaults(),s0=CM.measure(src),i,k;
  var after=function(){return CM.lab({rgb:CM.run(src.rgb,CM.bake(p))})};
  /* 1. 명암: 분위수끼리 짝지은 목표선. 기울기를 묶어 사진이 뭉개지거나 깨지지 않게 */
  var x=s0.q,n=x.length,t=x.map(function(v,i){return v+(ref.q[i]-v)*.85}),mid=n>>1;
  for(i=mid+1;i<n;i++)t[i]=clamp(t[i],t[i-1]+(x[i]-x[i-1])*.35,t[i-1]+(x[i]-x[i-1])*2.4+.002);
  for(i=mid-1;i>=0;i--)t[i]=clamp(t[i],t[i+1]-(x[i+1]-x[i])*2.4-.002,t[i+1]-(x[i+1]-x[i])*.35);
  t=t.map(function(v){return clamp(v,0,1)});
  fitTone(p,x,t);
  /* 슬라이더로 못 맞춘 나머지는 RGB 곡선으로 */
  var pts=[],last=-1;
  [1,4,9,16,23,28,31].forEach(function(j){var a=CM.tone(p,x[j]),b=clamp(a+(t[j]-a)*.9,.01,.99);if(a<.03||a>.97||a-last<.07)return;if(pts.length&&b<=pts[pts.length-1][1]+.004)b=pts[pts.length-1][1]+.004;pts.push([a,Math.min(.995,b)]);last=a});
  var end=pts.length?pts[pts.length-1]:[0,0],e0=x[0]<.04?clamp(t[0]-CM.tone(p,x[0]),0,.3):0;
  if(pts.length&&e0>pts[0][1])e0=pts[0][1]*.9;
  p.curve.rgb=[[0,e0]].concat(pts,[[1,1]]).map(r3);if(end[1]>1)p.curve.rgb=[[0,0],[1,1]];
  /* 2. 전체 색 기울기 → 색온도·색조 */
  for(k=0;k<2;k++){
    var z=CM.zones(after()).z,da=0,db=0,W=0;
    z.forEach(function(q,i){var w=Math.sqrt(Math.min(q.w,.4)+.01)*Math.sqrt(Math.min(ref.z[i].w,.4)+.01);da+=w*(ref.z[i].a-q.a);db+=w*(ref.z[i].b-q.b);W+=w});
    solveWb(p,clamp(da/W,-.09,.09)*.78,clamp(db/W,-.11,.11)*.9);
  }
  /* 3. 명암 구간마다 다른 색 기운 → 빨강·초록·파랑 곡선 */
  z=CM.zones(after()).z;var cu={r:[],g:[],b:[]},o=[0,0,0];
  CM.ZK.forEach(function(v,i){
    var c=Math.min(1,z[i].w/.03)*.85,A=clamp(ref.z[i].a-z[i].a,-.05,.05)*c,B=clamp(ref.z[i].b-z[i].b,-.06,.06)*c,L=Math.cbrt(CM.dec(v));
    CM.fromLab(L,A,B,o);['r','g','b'].forEach(function(h,j){cu[h].push([v,clamp(o[j],0,1)])});
  });
  ['r','g','b'].forEach(function(h){
    var q=cu[h];if(!q.some(function(a){return Math.abs(a[0]-a[1])>.006}))return;
    for(var j=1;j<5;j++)q[j][1]=Math.max(q[j][1],q[j-1][1]+.02);
    p.curve[h]=[[0,clamp((q[0][1]-q[0][0])*.6,0,.12)]].concat(q,[[1,clamp(1+(q[4][1]-q[4][0])*.6,.85,1)]]).map(r3);
  });
  /* 4. 채도: 색 기운을 뺀 나머지 색의 진하기 */
  for(k=0;k<2;k++){
    var m=CM.measure(after()),ratio=Math.pow((ref.spread+.001)/(m.spread+.004),.9);
    if(ref.spread<.012)ratio=0;
    var now=1+p.sat/100;p.sat=rnd(clamp((now*clamp(ratio,0,2.2)-1)*100,-100,80));
  }
  /* 5. 색상별 색조·채도·밝기: 두 사진에 다 있는 색만 */
  if(ref.spread>=.02){
    m=CM.measure(after());
    CM.BANDS.forEach(function(b,i){
      var a=m.bands[i],r=ref.bands[i],c=Math.min(a.w,r.w);c=c/(c+.03);if(c<.1)return;
      var dh=((r.h-a.h+540)%360)-180;if(Math.abs(dh)>40)return;
      p.hsl[b[0]]=[rnd(clamp(dh/35*100*c*.75,-60,60)),rnd(clamp((Math.pow(r.c/a.c,.7)-1)*100*c,-55,55)),rnd(clamp((r.l/a.l-1)/.35*100*c*.4,-35,35))];
    });
    guard(p,src,ref);
  }
  return p;
};
function r3(a){return [Math.round(a[0]*1e3)/1e3,Math.round(a[1]*1e3)/1e3]}
/* 슬라이더 일곱 개를 최소제곱으로 맞춤(가우스-뉴턴, 값이 커질수록 벌점) */
function fitTone(p,x,t){
  var D=[['exposure',1,-1.8,1.8,.05,.02],['gamma',.5,.6,1.7,.01,.05],['contrast',100,-90,90,1,.01],['hi',100,-90,90,1,.012],['sh',100,-90,90,1,.012],['wh',100,-90,90,1,.014],['bl',100,-90,90,1,.014],['fade',100,0,70,1,.01]];
  var n=D.length,F=function(){return x.map(function(v){return CM.tone(p,v)})};
  for(var it=0;it<14;it++){
    var f=F(),J=D.map(function(d){var o=p[d[0]],h=d[1]*.02;p[d[0]]=o+h;var g=F();p[d[0]]=o;return g.map(function(v,i){return (v-f[i])/.02})}),
      A=[],i,j,k;
    for(i=0;i<n;i++){A[i]=[];for(j=0;j<n;j++){A[i][j]=0;for(k=0;k<x.length;k++)A[i][j]+=J[i][k]*J[j][k]}A[i][i]+=D[i][5]*x.length*.4;A[i][n]=0;for(k=0;k<x.length;k++)A[i][n]+=J[i][k]*(t[k]-f[k]);A[i][n]-=D[i][5]*x.length*.4*(p[D[i][0]]-(i===1?1:0))/D[i][1]}
    for(i=0;i<n;i++){for(j=i+1;j<n;j++){var q=A[j][i]/A[i][i];for(k=i;k<=n;k++)A[j][k]-=q*A[i][k]}}
    for(i=n-1;i>=0;i--){var s=A[i][n];for(j=i+1;j<n;j++)s-=A[i][j]*A[j][n];A[i][n]=s/A[i][i]}
    D.forEach(function(d,i){p[d[0]]=clamp(p[d[0]]+clamp(A[i][n],-.5,.5)*.8*d[1],d[2],d[3])});
  }
  D.forEach(function(d){p[d[0]]=Math.round(Math.round(p[d[0]]/d[4])*d[4]*100)/100});
}
function solveWb(p,da,db){
  var L=CM.toLab(.5,.5,.5,[0,0,0])[0],f=function(t,m){var w=CM.wb(t,m),y=CM.dec(.5),o=CM.toLab(CM.enc(y*w[0]),CM.enc(y*w[1]),CM.enc(y*w[2]),[0,0,0]);return [o[1],o[2]]};
  var t=p.temp,m=p.tint,b=f(t,m),A=b[0]+da,B=b[1]+db;
  for(var i=0;i<8;i++){var c=f(t,m),x=f(t+1,m),y=f(t,m+1),a1=x[0]-c[0],a2=y[0]-c[0],b1=x[1]-c[1],b2=y[1]-c[1],d=a1*b2-a2*b1,e=A-c[0],g=B-c[1];t=clamp(t+(e*b2-a2*g)/d,-100,100);m=clamp(m+(a1*g-e*b1)/d,-100,100)}
  p.temp=rnd(t);p.tint=rnd(m);
}
/* 피부 지키기: 참고 사진의 피부(없으면 자연스러운 범위)에서 색상각이 너무 멀어지면 주황·빨강을 되돌림 */
function guard(p,src,ref){
  var sk=[];for(var i=0;i<src.n;i++){var j=i*3;if(CM.isSkin(src.rgb[j],src.rgb[j+1],src.rgb[j+2],src.lab[j],src.lab[j+1],src.lab[j+2]))sk.push(src.rgb[j],src.rgb[j+1],src.rgb[j+2])}
  if(sk.length/3<src.n*.03)return;
  sk=new Float32Array(sk);var has=ref.skin&&ref.skin.w>.03,rl=has?CM.toLab(ref.skin.rgb[0],ref.skin.rgb[1],ref.skin.rgb[2],[0,0,0]):null;
  for(var k=0;k<3;k++){
    var o=CM.run(sk,CM.bake(p)),a=0,b=0,L=[0,0,0],n=o.length/3;for(i=0;i<o.length;i+=3){CM.toLab(o[i],o[i+1],o[i+2],L);a+=L[1]/n;b+=L[2]/n}
    var h=Math.atan2(b,a)*57.29578,c=Math.hypot(a,b),lo=has?Math.atan2(rl[2],rl[1])*57.29578-10:28,hi=has?lo+20:72,mx=has?Math.hypot(rl[1],rl[2])*1.25+.01:.13;
    var dh=h<lo?lo-h:h>hi?hi-h:0;if(c<.02)return;
    ['red','orange'].forEach(function(q){var v=p.hsl[q];if(Math.abs(dh)<60)v[0]=rnd(clamp(v[0]+dh/35*80,-80,80));if(c>mx)v[1]=rnd(clamp(v[1]-(1-mx/c)*100,-60,60))});
  }
}
})();

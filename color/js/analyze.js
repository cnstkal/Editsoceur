/* 색감 분석: 사진(작게 줄인 ImageData) → 분석 결과(profile, 저장할 수 있는 JSON).
   CM.addAnalyzer(이름, fn(표본, profile, ImageData)) 로 나중에 AI 분석을 더할 수 있다(Promise 도 됨). */
(function(){
var CM=window.CM,clamp=CM.clamp,list=[];
CM.addAnalyzer=function(n,fn){list=list.filter(function(a){return a[0]!==n});list.push([n,fn])};
CM.QN=33;CM.ZK=[.1,.3,.5,.7,.9];
/* 표본: 색값과 OKLab, v(같은 밝기의 회색값) */
CM.samples=function(im,max){
  var d=im.data,n=im.width*im.height,st=Math.max(1,Math.floor(n/(max||12000))),r=[],xy=[];if(st>1&&im.width%st===0)st++;
  for(var i=0;i<n;i+=st){if(d[i*4+3]<128)continue;r.push(d[i*4]/255,d[i*4+1]/255,d[i*4+2]/255);xy.push((i%im.width)/im.width,Math.floor(i/im.width)/im.height)}
  return CM.lab({rgb:new Float32Array(r),xy:xy});
};
CM.lab=function(s){
  var n=s.n=s.rgb.length/3,L=s.lab=new Float32Array(n*3),v=s.v=new Float32Array(n),o=[0,0,0];
  for(var i=0;i<n;i++){CM.toLab(s.rgb[i*3],s.rgb[i*3+1],s.rgb[i*3+2],o);L[i*3]=o[0];L[i*3+1]=o[1];L[i*3+2]=o[2];v[i]=clamp(CM.enc(Math.pow(Math.max(0,o[0]),3)),0,1)}
  return s;
};
CM.quant=function(a,n){a=Float32Array.from(a).sort();var r=[];for(var i=0;i<n;i++){var p=i/(n-1)*(a.length-1),j=Math.min(a.length-2,p|0);r.push(a.length<2?a[0]||0:a[j]+(a[j+1]-a[j])*(p-j))}return r};
CM.isSkin=function(r,g,b,L,A,B){
  var h=Math.atan2(B,A)*57.29578,c=Math.hypot(A,B);return L>.38&&L<.95&&c>.025&&c<.17&&h>12&&h<82&&r>g&&g>b*.85;
};
/* 명암 구간마다 '무채색이어야 할 곳'이 어느 쪽으로 물들었는지. 진한 물건 색에 끌려가지 않게 제일 모인 곳을 찾는다 */
CM.zones=function(s){
  var n=s.n,g=cast(function(){return 1},null),r=CM.ZK.map(function(k){return cast(function(v){var d=(v-k)/.13;return Math.exp(-d*d)},g)});
  function cast(w,pr){
    var a=0,b=0,W=0,i,t,x;
    for(i=0;i<n;i++){x=w(s.v[i]);W+=x;a+=x*s.lab[i*3+1];b+=x*s.lab[i*3+2]}
    var m=W/n,ma=W?a/W:0,mb=W?b/W:0;a=ma;b=mb;
    for(t=0;t<8;t++){var A=0,B=0,Q=1e-6,sg=t<4?.05:.03;for(i=0;i<n;i++){var da=s.lab[i*3+1]-a,db=s.lab[i*3+2]-b,na=s.lab[i*3+1],nb=s.lab[i*3+2];x=w(s.v[i])*Math.exp(-(da*da+db*db)/(2*sg*sg)-(na*na+nb*nb)/(2*.055*.055));Q+=x;A+=x*na;B+=x*nb}a=A/Q;b=B/Q}
    a=a*.88+ma*.12;b=b*.88+mb*.12;
    if(pr){var f=m/(m+.02);a=a*f+pr.a*(1-f);b=b*f+pr.b*(1-f)}
    return {a:a,b:b,w:m};
  }
  return {all:g,z:r};
};
CM.castAt=function(z,v){var K=CM.ZK,i=0;if(v<=K[0])return [z[0].a,z[0].b];if(v>=K[4])return [z[4].a,z[4].b];while(v>K[i+1])i++;var t=(v-K[i])/(K[i+1]-K[i]);return [z[i].a+(z[i+1].a-z[i].a)*t,z[i].b+(z[i+1].b-z[i].b)*t]};
CM.measure=function(s){
  var p={},n=s.n,i,k;
  p.q=CM.quant(s.v,CM.QN);var z=CM.zones(s);p.cast=z.all;p.z=z.z;
  var sp=new Float32Array(n),mc=0,bd=CM.BANDS.map(function(){return {w:0,x:0,y:0,c:0,l:0}});
  for(i=0;i<n;i++){
    var A=s.lab[i*3+1],B=s.lab[i*3+2],c=Math.hypot(A,B),t=CM.castAt(p.z,s.v[i]),da=A-t[0],db=B-t[1];sp[i]=Math.hypot(da,db);mc+=c;
    if(c<.025)continue;
    var h=CM.hue(s.rgb[i*3],s.rgb[i*3+1],s.rgb[i*3+2]),H=CM.BANDS,j=0;while(j<7&&h>=H[j+1][2])j++;
    var f=(h-H[j][2])/((j<7?H[j+1][2]:360)-H[j][2]);f=f*f*(3-2*f);
    [[j,1-f],[(j+1)%8,f]].forEach(function(q){var b=bd[q[0]],w=q[1];b.w+=w;b.x+=A/c*w;b.y+=B/c*w;b.c+=c*w;b.l+=s.lab[i*3]*w});
  }
  /* 색의 진하기는 색이 있는 위쪽 35%만 본다(흰 배경이 많다고 채도를 낮추지 않게) */
  sp.sort();var S0=0,i0=Math.floor(n*.65);for(i=i0;i<n;i++)S0+=sp[i];p.spread=S0/(n-i0);p.chroma=mc/n;
  p.bands=bd.map(function(b){var w=b.w||1;return {w:b.w/n,h:Math.atan2(b.y,b.x)*57.29578,c:b.c/w,l:b.l/w}});
  return p;
};
CM.addAnalyzer('tone',function(s,p){Object.assign(p,CM.measure(s))});
CM.addAnalyzer('rgb',function(s,p){
  p.hist=[0,1,2].map(function(){return new Array(64).fill(0)});p.mean=[0,0,0];var ch=[[],[],[]];
  for(var i=0;i<s.n;i++)for(var k=0;k<3;k++){var x=s.rgb[i*3+k];p.hist[k][Math.min(63,x*64|0)]++;p.mean[k]+=x/s.n;ch[k].push(x)}
  p.rgbq=ch.map(function(c){return CM.quant(c,9).map(r4)});p.hist=p.hist.map(function(h){return h.map(function(x){return r4(x/s.n)})});
});
function r4(x){return Math.round(x*1e4)/1e4}
function avg(s,ok){var a=[0,0,0],n=0;for(var i=0;i<s.n;i++)if(ok(i)){n++;for(var k=0;k<3;k++)a[k]+=s.rgb[i*3+k]}return n?{w:r4(n/s.n),rgb:a.map(function(x){return r4(x/n)})}:{w:0,rgb:[0,0,0]}}
CM.skinOf=function(s){return avg(s,function(i){var j=i*3;return CM.isSkin(s.rgb[j],s.rgb[j+1],s.rgb[j+2],s.lab[j],s.lab[j+1],s.lab[j+2])})};
CM.addAnalyzer('skin',function(s,p){p.skin=CM.skinOf(s)});
CM.addAnalyzer('background',function(s,p){p.bg=avg(s,function(i){var x=s.xy[i*2],y=s.xy[i*2+1],j=i*3;return (x<.16||x>.84||y<.14)&&!CM.isSkin(s.rgb[j],s.rgb[j+1],s.rgb[j+2],s.lab[j],s.lab[j+1],s.lab[j+2])})});
/* 대표 색 6개(OKLab k-평균) */
CM.addAnalyzer('palette',function(s,p){
  var K=6,c=[],i,k,t,st=Math.max(1,s.n/2500|0),o=Array.from({length:s.n},function(_,i){return i}).sort(function(a,b){return s.v[a]-s.v[b]});
  for(k=0;k<K;k++){i=o[Math.floor((k+.5)/K*s.n)]*3;c.push([s.lab[i],s.lab[i+1],s.lab[i+2],0])}
  for(t=0;t<12;t++){var a=c.map(function(){return [0,0,0,0]});
    for(i=0;i<s.n;i+=st){var b=0,bd=9;for(k=0;k<K;k++){var x=s.lab[i*3]-c[k][0],y=(s.lab[i*3+1]-c[k][1])*2,z=(s.lab[i*3+2]-c[k][2])*2,d=x*x+y*y+z*z;if(d<bd){bd=d;b=k}}var q=a[b];q[0]+=s.lab[i*3];q[1]+=s.lab[i*3+1];q[2]+=s.lab[i*3+2];q[3]++}
    c=a.map(function(q,k){return q[3]?[q[0]/q[3],q[1]/q[3],q[2]/q[3],q[3]]:c[k].slice(0,3).concat(0)})}
  var tot=c.reduce(function(a,b){return a+b[3]},0),u=[0,0,0];
  p.palette=c.filter(function(q){return q[3]}).sort(function(a,b){return b[3]-a[3]}).map(function(q){CM.fromLab(q[0],q[1],q[2],u);return {hex:CM.hex(u[0],u[1],u[2]),w:r4(q[3]/tot)}});
});
CM.analyze=function(im){
  var s=CM.samples(im),p={v:1};if(s.n<16)return Promise.reject(new Error('분석할 내용이 없는 사진입니다'));
  return list.reduce(function(a,x){return a.then(function(){return x[1](s,p,im)})},Promise.resolve()).then(function(){return p});
};

/* 분석값 수정: 참고 사진의 분석 결과를 사람이 다듬은 만큼 바꾼다 */
CM.TWEAK=[['temp','색온도'],['tint','색조'],['bright','밝기'],['contrast','대비'],['sat','채도'],['black','블랙 포인트'],['white','화이트 포인트']];
CM.tweaked=function(p,t){
  if(!t||!CM.TWEAK.some(function(k){return t[k[0]]}))return p;
  p=CM.clone(p);var g=function(k){return (t[k]||0)/100},m=p.q[16];
  p.q=p.q.map(function(v){v+=g('bright')*.9*v*(1-v);v=m+(v-m)*(1+g('contrast')*.8);v+=g('black')*.25*Math.pow(1-clamp(v,0,1),4)+g('white')*.25*Math.pow(clamp(v,0,1),4);return clamp(v,0,1)});
  var c=1+g('sat');p.spread*=c;p.chroma*=c;p.bands.forEach(function(b){b.c*=c});
  p.z.concat(p.cast).forEach(function(z){z.a+=g('tint')*.05;z.b+=g('temp')*.07-g('tint')*.015});return p;
};
/* 화면에 보여 줄 숫자들 */
CM.describe=function(p){
  var q=p.q,at=function(x){return q[Math.round(x*32)]},m=at(.5),sh=0,hi=0;p.hist;
  for(var i=0;i<33;i++){if(q[i]<.33)sh++;else if(q[i]>.67)hi++}
  var pc=function(x){return Math.round(x*100)},sg=function(x){x=Math.round(x);return (x>0?'+':'')+x};
  var warm=p.cast.b/.07*100,tint=(p.cast.a+p.cast.b*.2)/.05*100;
  return [['색온도',sg(warm)+(warm>8?' 따뜻함':warm<-8?' 차가움':' 중립')],['색조',sg(tint)+(tint>8?' 자홍 쪽':tint<-8?' 초록 쪽':' 중립')],
   ['화이트 밸런스',p.mean.map(pc).join(' · ')],['밝기',pc(q.reduce(function(a,b){return a+b})/33)+'%'],['노출',(function(e){return (e>0?'+':'')+e.toFixed(1)+' EV'})(Math.log2(Math.max(.002,CM.dec(m))/.18))],
   ['대비',pc(at(.9)-at(.1))+'%'],['하이라이트',pc(at(.94))+'%'],['섀도',pc(at(.15))+'%'],['채도',pc(Math.min(1,p.chroma/.2))+'%'],
   ['블랙 포인트',pc(at(.03))+'%'],['화이트 포인트',pc(at(.97))+'%'],['감마',clamp(Math.log(.5)/Math.log(clamp(m,.02,.98)),.2,5).toFixed(2)],['명암 분포','어두움 '+pc(sh/33)+' · 중간 '+pc((33-sh-hi)/33)+' · 밝음 '+pc(hi/33)]];
};
})();

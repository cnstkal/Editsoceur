/* 이어 붙이기의 셈과 그리기. 화면(이어서 탭)은 seq-ui.js.
   set.join 켜짐, set.seq=[{id, o:{고르기 값}, e:{이 칸만의 문구}, d:재생 시간(초), k:넘어가는 방법, f:넘어가는 시간, p:[누르는 자리]}], set.trim false 면 멈춘 시간을 그대로 둠, set.fing false 면 손가락 숨김
   넘어가는 방법 k: ''자동 same그대로 push옆으로 pop뒤로 up위로 down아래로 scroll스크롤 page위로 넘기기 sheet아래 판 zoom누른 곳에서 tab탭 바꾸기 soft겹치기 cut바로 */
(function(){
var O=K.O,H,S,P=null,cache={},mem={},ST=new WeakMap(),el=function(t,c,s){var e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e},c01=function(v){return Math.max(0,Math.min(1,v))},lerp=K.lerp,sm=function(u){u=c01(u);return u*u*(3-2*u)};
function clip(id){return K.clips.find(function(c){return c.id===id})}
function on(){return !!(H&&S.join&&S.seq.length)}
/* 그 칸의 값(고르기·문구·길이)으로 바꿔 놓고 f 를 부름 */
/* 합친 모션이면 고른 동작의 옛 id */
function akey(it){var c=clip(it.id);return c&&c.act&&it.o&&it.o[c.act]||it.id}
function as(it,f){var o=O.opt,e=O.edit,c=clip(it.id),tc=O.touch,ln=S.len[c.id],own=it.e&&Object.keys(it.e).length,n=Object.assign({},S.opt);(c.opts||[]).forEach(function(q){if(it.o[q.k]==null)delete n[q.k];else n[q.k]=it.o[q.k]});O.opt=n;if(S.fing!==false)O.touch=true;if(it.d)delete S.len[c.id];if(own){O.edit=Object.assign({},S.edit,it.e);K.mark()}var st=K.st;K.st=K.keep&&ST.get(it)||null;
  try{return f(c)}finally{K.st=st;O.opt=o;O.touch=tc;if(ln!=null)S.len[c.id]=ln;if(own){O.edit=e;K.mark()}}}
/* 화면이 놓인 자리: 폰 화면, PC 창, 없으면 부품 */
function rect(c){var b=c.box;if(c.full)return null;if(b[0]===393&&b[1]===852)return[0,0,393,852,55];var w=K.WIN;return w&&b[0]===w[2]+40?w:null}
/* 두 모션이 같은 자리에 같은 크기로 놓이는지 */
function alike(a,b){var p=rect(a),q=rect(b);return p||q?!!p&&!!q&&p[2]===q[2]:!a.full===!b.full&&a.box[0]===b.box[0]&&a.box[1]===b.box[1]}
function isPhone(c){var r=rect(c);return !!r&&r[2]===393}
/* 장면을 작게 찍어 둠: 밝기와 채워진 정도 */
function shrink(d,w,h){var n=(w>>1)*(h>>1),a=new Uint8Array(n*2),j=0;for(var y=0;y<h;y+=2)for(var x=0;x<w;x+=2){var i=(y*w+x)*4;a[j++]=(d[i]*3+d[i+1]*6+d[i+2])/10;a[j++]=d[i+3]}return a}
function dif(p,q){var n=0,m=0;for(var j=0;j<p.length;j+=2){if(p[j+1]<40&&q[j+1]<40)continue;m++;if(Math.abs(p[j]-q[j])>16||Math.abs(p[j+1]-q[j+1])>60)n++}return m?n/m:0}
function cov(p){var n=0;for(var j=1;j<p.length;j+=2)if(p[j]>200)n++;return n}
/* 바탕이 아닌 것이 얼마나 있는지 */
function full(p){var h={},n=0,m=0,b=0,j;for(j=0;j<p.length;j+=2)if(p[j+1]>200){var v=p[j]>>3;m++;h[v]=(h[v]||0)+1;if(h[v]>n){n=h[v];b=v}}return m?1-n/m:0}
function luma(p){var s=0,n=0;for(var j=0;j<p.length;j+=2)if(p[j+1]>200){s+=p[j];n++}return n?s/n:128}
/* 처음과 끝에 멈춰 있는 시간을 찾고, 장면마다 작은 사진을 남김 */
function look(it,fresh,inn){var c=clip(it.id),k=it.id+JSON.stringify([it.o,it.e||0])+(inn?JSON.stringify(inn):''),g=JSON.stringify([S.edit,S.lang,it.d?0:S.len[it.id],O.still,O.dark,O.nobar,O.bare,O.fit,O.lst]),r=cache[k];if(r&&(r.g===g||!fresh)){if(r.g!==g){clearTimeout(look.w);look.w=setTimeout(function(){if(on()&&!H.busy()){P=null;plan(1);window.SEQ.changed()}},900)}return r}
  if(inn)ST.set(it,{in:inn,first:{},last:{},rec:1});
  return cache[k]=as(it,function(){var st=K.st;var pc=!isPhone(c)&&!!rect(c),W=pc?192:108,Q=pc?120:192,v=el('canvas'),x=v.getContext('2d',{willReadFrequently:true}),x0=H.xt(c),T=c.dur+x0,n=Math.min(60,Math.max(24,Math.ceil(T*9))),F=[],Z=[],i,a=0,b=n,ms={};v.width=W;v.height=Q;K.mq=function(X,Y,k,P,cap,pr,cx){grab(ms,X,Y,P,cap,pr,cx.getTransform(),K.base(W,Q,c),T*i/n);return true};
    try{for(i=0;i<=n;i++){K.render(x,c,T*i/n,{exit:false,x:x0});var d=x.getImageData(0,0,W,Q).data;F.push(d);Z.push(shrink(d,W,Q))}
      /* 손으로 그리거나 끄는 움직임은 촘촘히 다시 받음 */
      var rw=Object.keys(ms).filter(function(k){return ms[k].raw&&k!=='s'}).map(function(k){return ms[k].t});if(rw.length){var R0=rw.reduce(function(a,b){return Math.min(a,b)})-T/n,R1=Math.max.apply(0,rw)+T/n;for(var tt=Math.max(0,R0);tt<=Math.min(T,R1);tt+=1/30){i=tt*n/T;K.render(x,c,tt,{exit:false,x:x0})}}}finally{K.mq=null}
    var same=function(p,q){for(var j=0;j<p.length;j++)if(Math.abs(p[j]-q[j])>10)return false;return true};while(a<n&&same(F[a],F[0]))a++;while(b>0&&same(F[b],F[n]))b--;if(st)st.rec=0;
    /* 누르는 순간은 멈춘 것처럼 보여도 자르지 않음 */
    var pt=Object.keys(ms).filter(function(k){return ms[k].p}).map(function(k){return K.when(c,x0,ms[k].t)[0]}),p0=pt.length?Math.min.apply(0,pt):1e9,p1=pt.length?Math.max.apply(0,pt):-1;
    return{g:g,st:st,in:inn?JSON.stringify(inn):'',p0:p0,p1:p1,T:T,n:n,Z:Z,W:W,Q:Q,ms:Object.keys(ms).filter(function(k){return k!=='s'}).map(function(k){return ms[k]}).sort(function(p,q){return p.t-q.t}),m0:ms.s,a:a>=n?0:Math.max(0,Math.min(p0-.25,T*(a-1)/n-.12)),b:a>=n?T:Math.min(T,Math.max(p1+.3,T*(b+1)/n+.38))}})}
/* 모션 안의 마우스 경로를 모음. 자리는 창이 움직이거나 커져도 맞게 화면에 놓인 자리로 바꿔 둠. 맨 앞 자리(P[0])는 그 모션만의 임시 자리라 첫 칸에서만 씀 */
function grab(o,X,Y,P,cap,pr,z,m,now){var at=function(x,y){return{x:(z.a*x+z.e-m.e)/m.s,y:(z.d*y+z.f-m.f)/m.s}},q,i;if(P.length<2){q=at(X,Y);q.t=q.w=now;q.raw=1;q.d=9;o['r'+now]=q;if(!o.s)o.s=q;return}
  if(!o.s)o.s=at(P[0][1],P[0][2]);for(i=1;i<P.length;i++){var k=P[i][0].toFixed(2)+(P[i][3]?'!':''),e=Math.abs(P[i][0]-now);if(o[k]&&o[k].e<=e)continue;q=at(P[i][1],P[i][2]);q.t=P[i][0];q.e=e;q.p=!!P[i][3];q.pr=pr;q.d=Math.min(cap,P[i][0]-P[i-1][0]);o[k]=q}}
/* 그 순간 화면에 있는 글자와 자리(모션 좌표) */
function words(g,t){return as(g.it,function(c){var v=el('canvas'),m;v.width=540;v.height=960;m=K.base(540,960,c);return K.hits(c,v.getContext('2d',{willReadFrequently:true}),t,{exit:false,x:g.x}).map(function(h){return{s:h[0].trim(),x:((h[1]+h[3])/2-m.e)/m.s,y:((h[2]+h[4])/2-m.f)/m.s,w:(h[3]-h[1])/m.s}})})}
/* 누르는 자리: 뒤 화면 제목과 같은 글자가 앞 화면에 있으면 거기, 없으면 가운데에서 가장 가까운 글자 */
function spot(p,g){var r=rect(p.c),A=words(p,p.b).filter(function(w){return w.x>r[0]+8&&w.x<r[0]+r[2]-8&&w.y>r[1]+r[3]*.07&&w.y<r[1]+r[3]*.95&&w.s.length>1}),B=words(g,g.a).filter(function(w){return w.y<r[1]+r[3]*.2&&w.s.length>1&&!/^[\d:.,\s]+$/.test(w.s)}),best=null,s=0;
  A.forEach(function(w){B.forEach(function(q){if((w.s===q.s||q.s.length>2&&w.s.indexOf(q.s)>=0)&&w.y>r[1]+r[3]*.14&&q.s.length>s){s=q.s.length;best=w}})});
  if(!best){var d=1e9;A.forEach(function(w){var k=Math.hypot(w.x-r[0]-r[2]*.5,(w.y-r[1]-r[3]*.52)*.8);if(k<d&&w.y>r[1]+r[3]*.18&&w.y<r[1]+r[3]*.88){d=k;best=w}})}
  return best?[Math.max(r[0]+30,Math.min(r[0]+r[2]-30,best.x)),best.y]:[r[0]+r[2]/2,r[1]+r[3]*.5]}
/* 아래 탭 줄: 아이콘 자리가 같으면 어느 탭이 새로 켜졌는지 돌려줌 */
function icons(f){var B={},x,y,v,C=[],o=null,gap=9,z=0;for(y=768;y<822;y+=3){var h={},n=0;for(x=40;x<354;x+=3){v=f(x,y)>>3;h[v]=(h[v]||0)+1;if(h[v]>n){n=h[v];B[y]=v*8+4}}}
  for(x=16;x<378;x+=3){var k=0,m=0;for(y=768;y<822;y+=3){v=Math.abs(f(x,y)-B[y]);if(v>45)k++;m+=v}if(k){if(!o||gap>4){o={a:x,m:0,n:0};C.push(o)}o.b=x;o.m+=m;o.n+=k;gap=0}else gap++;z++}return C.filter(function(q){return q.n>6&&q.b-q.a<70}).map(function(q){q.c=(q.a+q.b)/2;return q})}
function tabs(a,b){var A=icons(a),B=icons(b),hit=0,best=.12,at=-1;if(A.length<4||B.length<4||A.length>6||B.length>6)return null;var sa=0,sb=0;B.forEach(function(q){var p=A.find(function(e){return Math.abs(e.c-q.c)<15});if(p){q.p=p;hit++;sa+=p.m;sb+=q.m}});if(hit<4||hit<Math.max(A.length,B.length)*.75)return null;B.forEach(function(q){if(!q.p)return;var d=q.m/sb-q.p.m/sa;d=d/(q.p.m/sa);if(d>best){best=d;at=q.c}});return{at:at}}
/* 두 칸 사이를 어떻게 이을지 */
function joint(p,g){var A=p.r,B=g.r,ri=rect(p.c),rj=rect(g.c),key=[p.it.id,JSON.stringify([p.it.o,p.it.e,p.it.d]),A.g,A.in,B.in,g.it.id,JSON.stringify([g.it.o,g.it.e,g.it.d]),B.g].join('|');if(mem[key])return mem[key];var z={k:'soft'};
  /* 컴퓨터 창: 스스로 닫히는 끝은 빼고 다음 창이 열릴 때까지 열어 둠. 단추를 눌러 닫는 것은 그대로. 크기가 비슷한 창끼리는 다시 열지 않음 */
  if(K.DESK&&!rect(p.c)&&p.c.f!==K.DESK&&g.c.f!==K.DESK){var top1=function(R){var q=R.Z.map(cov).sort(function(a,b){return a-b});return q[Math.floor(q.length*.6)]},i1=Math.round(c01(p.b/A.T)*A.n),j1=Math.round(c01(g.a/B.T)*B.n),m1=top1(A)*.97,m2=top1(B)*.97,near=[0,1].every(function(k){return Math.abs(p.c.box[k]-g.c.box[k])<p.c.box[k]*.15}),i0=i1,j0=j1;
    if(!p.it.d){while(i1>A.n*.4&&cov(A.Z[i1])<m1)i1--;var tc=A.T*i1/A.n;if(i1<i0&&!A.ms.some(function(q){return q.p&&q.t<tc+.1&&q.t>tc-.6}))z.b=tc}
    if(near&&!g.it.d){while(j1<B.n*.4&&cov(B.Z[j1])<m2)j1++;if(j1>j0)z.a=B.T*j1/B.n}}
  if(!alike(p.c,g.c)||A.W!==B.W)return mem[key]=z;
  var ai=function(t){return Math.round(c01(t/A.T)*A.n)},bi=function(t){return Math.round(c01(t/B.T)*B.n)},e=p.it.d?A.n:ai(p.b),s=bi(g.a),ma=Math.max.apply(0,A.Z.map(cov)),mb=Math.max.apply(0,B.Z.map(cov));
  if(ri&&!p.it.d)while(e>A.n*.5&&cov(A.Z[e])<ma*.93)e--;if(ri&&!g.it.d)while(s<B.n*.45&&cov(B.Z[s])<mb*.93)s++;
  if(e!==ai(p.b)&&!p.it.d)z.b=A.T*e/A.n;if(s!==bi(g.a))z.a=B.T*s/B.n;
  mem[key]=z;var slid=function(){if(ri&&ri[2]!==393){var pn=pane(p,z.b!=null?z.b:p.b,g,z.a!=null?z.a:g.a,ri);if(pn){z.k='scroll';z.sy=pn[4];z.pn=pn}}return z};
  if(dif(A.Z[e],B.Z[s])<.05){z.k='same';return slid()}
  /* 앞 모션의 뒤쪽·뒤 모션의 앞쪽에서 서로 같은 순간을 찾음 */
  if(!p.it.d&&!g.it.d&&!K.keep){var best=1,I=-1,J=-1,i,j;for(i=e;i>=Math.max(A.n*.45,e-A.n*.42,(A.p1+.25)/A.T*A.n);i--)for(j=s;j<=Math.min(s+B.n*.25,Math.max(s,(B.p0-.1)/B.T*B.n));j+=1){var d=dif(A.Z[i],B.Z[j]);if(d<.035){d+=(e-i)/A.n*.2+(j-s)/B.n*.3;if(d<best){best=d;I=i;J=j}}}if(I>=0){z.k='same';z.b=Math.min(A.T,A.T*I/A.n+.05);z.a=B.T*J/B.n;return slid()}}
  if(!ri)return z;if(ri[2]!==393)return slid();
  var la=luma(A.Z[e]),lb=luma(B.Z[s]),ga=big(p,z.b!=null?z.b:p.b),gb=big(g,z.a!=null?z.a:g.a),pa=panel(ga),pb=panel(gb),top=function(f){return[f(14,75),f(379,75),f(100,70),f(300,70)]},cap=function(f){return[f(60,9),f(330,9)]},gl=big(g,Math.min(g.b,(z.a!=null?z.a:g.a)+.9)),ca=cap(ga),cb=cap(gl),b=tabs(ga,gb)||tabs(ga,gl),ni=function(f){var n=icons(f).length;return n>3&&n<7},ta=top(ga),tb=top(gb),all=function(q,f){return q.every(f)},sh;
  if(!!pa!==!!pb){z.k='sheet';z.sh=[pa||pb,!!pa]}else if(pa&&pb)z.k='soft';
  else if(!b&&ni(gl)&&!ni(ga)&&!all(ca,function(v){return v<70}))z.k='pop';
  else if(sh=shift(ga,gb)){z.k='scroll';z.sy=sh}
  else if(b&&b.at<0){z.k=[ta,tb].every(function(q){return all(q,function(v){return v>12&&v<244})})?'page':'soft'}
  else if(!b&&all(ca,function(v){return v<70})&&all(cb,function(v){return v>200}))z.k='down';else if(!b&&all(ca,function(v){return v>200})&&all(cb,function(v){return v<70}))z.k='zoom';
  else if(b){z.k='tab';z.p=[b.at,796]}
  else if(full(A.Z[0])>.12&&dif(B.Z[s],A.Z[0])<.06)z.k='pop';else if(la-lb>75)z.k='zoom';else if(lb-la>75)z.k='down';else z.k='push';return mem[key]=z}
/* 두 화면을 자세히 견줌: 밝기만, 모션 좌표로 읽음 */
function big(g,t,cw,ch){cw=cw||540;ch=ch||960;return as(g.it,function(c){var v=el('canvas'),x=v.getContext('2d',{willReadFrequently:true}),m,d,a,i;v.width=cw;v.height=ch;m=K.base(cw,ch,c);K.render(x,c,t,{exit:false,x:g.x});d=x.getImageData(0,0,cw,ch).data;a=new Uint8Array(cw*ch);for(i=0;i<a.length;i++)a[i]=(d[i*4]*3+d[i*4+1]*6+d[i*4+2])/10;return function(X,Y){return a[Math.round(m.f+Y*m.s)*cw+Math.round(m.e+X*m.s)]}})}
/* 같은 화면을 얼마나 스크롤했는지. 바탕이 아닌 곳만 셈 */
function shift(a,b){var h={},bg=255,n=0,x,y,v;for(y=120;y<750;y+=14)for(x=14;x<380;x+=14){v=a(x,y);h[v]=(h[v]||0)+1;if(h[v]>n){n=h[v];bg=v}}
  var sc=function(q,st){var m=0,k=0,u,w;for(var y=Math.max(120,120+q);y<Math.min(740,740+q);y+=st)for(var x=14;x<380;x+=6){u=a(x,y);w=b(x,y-q);if(Math.abs(u-bg)<12&&Math.abs(w-bg)<12)continue;m++;if(Math.abs(u-w)<14)k++}return m>300/st*6?k/m:0},z=sc(0,9),best=0,at=0,q;for(q=-440;q<=440;q+=3){var c=sc(q,9);if(c>best){best=c;at=q}}for(var o=at,i=-3;i<4;i++){var e=sc(o+i,4);if(!i)best=Math.max(best,e);if(e>best){best=e;at=o+i}}return best>.8&&best>z+.12&&Math.abs(at)>10?at:0}
/* PC 창: 달라진 네모 안이 같은 내용을 위아래로 민 것이면 [x,y,폭,높이,민 거리] */
function pane(p,ta,g,tb,r){var a=big(p,ta,1240,800),b=big(g,tb,1240,800),st=8,x0=1e9,y0=1e9,x1=-1,y1=-1,x,y,n=0;for(y=r[1]+4;y<r[1]+r[3];y+=st)for(x=r[0]+4;x<r[0]+r[2];x+=st)if(Math.abs(a(x,y)-b(x,y))>14){n++;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}var w=x1-x0,h=y1-y0;if(n<60||w<150||h<150||w>r[2]*.8)return null;
  var h0={},bg=0,m=0;for(y=y0;y<y1;y+=st)for(x=x0;x<x1;x+=st){var v=a(x,y);h0[v]=(h0[v]||0)+1;if(h0[v]>m){m=h0[v];bg=v}}
  var sc=function(q,e){var k=0,m=0;for(var y=Math.max(y0,y0+q);y<Math.min(y1,y1+q);y+=e)for(var x=x0;x<x1;x+=7){var u=a(x,y),v=b(x,y-q);if(Math.abs(u-bg)<8&&Math.abs(v-bg)<8)continue;m++;if(Math.abs(u-v)<14)k++}return m>80?k/m:0},z=sc(0,9),best=0,at=0,q,i;for(q=-Math.round(h*.75);q<h*.75;q+=2){var c=sc(q,9);if(c>best){best=c;at=q}}for(i=-1;i<2;i++){c=sc(at+i,4);if(c>best){best=c;at+=i}}return best>.82&&best>z+.15&&Math.abs(at)>8?[x0-4,y0-4,w+st,h+st,at]:null}
/* 뒤가 어두워지고 아래 판이 올라와 있으면 판 윗자리 */
function panel(a){var t=a(14,75),u=a(379,75);if(t<85||t>195||Math.abs(t-u)>14&&a(196,62)>200)return 0;for(var y=70;y<700;y+=2)if([50,150,196,250,340].every(function(x){return a(x,y)>236&&a(x,y+6)>236})&&a(196,y-8)<215)return y;return 0}
var FT={scroll:.6,page:.5,sheet:.5,same:.18,push:.55,pop:.6,up:.6,down:.55,zoom:.6,tab:.22,soft:.3,cut:0};
/* 순서표: 칸마다 시작 시각 at, 모션 안의 구간 a~b, 속도 v, 길이 T, 앞에서 넘어오는 시간 f, 그동안 멈춰 있는 시간 lag */
function plan(fresh){if(P&&!fresh)return P;var t=0,N=S.seq.length,V=K.keep?{}:null,L=S.seq.map(function(it,i){return as(it,function(c){if(it.d&&c.hold===undefined||S.len[c.id]&&c.hold===undefined)K.scan(c);var o1=V&&K.keep.open[akey(it)];if(o1)delete V[o1];var r=look(it,fresh,V?Object.assign({},V):null);if(V){ST.set(it,r.st);Object.assign(V,r.st.last);if(K.keep.shut[akey(it)])delete V[K.keep.shut[akey(it)]]}var x=H.xt(c),z=i===N-1,ex=z&&!!S.exit&&!c.own;return{it:it,c:c,dur:c.dur,r:r,x:x,ex:ex,v:H.spd(c),a:S.trim===false||S.len[c.id]?0:r.a,b:ex?K.total(c,true,x):S.trim===false||S.len[c.id]?c.dur+x:z?Math.min(r.T,r.b+.5):r.b}})});
  L.forEach(function(g,i){if(!i)return;var p=L[i-1],z=joint(p,g);g.k=g.it.k||(S.tr==='m'?z.k:S.tr==='f'?'soft':'cut');g.auto=z.k;g.sh=z.sh;g.sy=z.sy;g.pn=z.pn;if(g.k==='scroll'&&!z.sy||g.k==='sheet'&&!z.sh)g.k=z.k;if(z.b!=null&&!p.it.d&&z.b>p.a+.4)p.b=z.b;if(z.a!=null&&z.a<g.b-.4)g.a=z.a;g.tp=null;
    if(g.k==='push'||g.k==='zoom'||g.k==='up'||g.k==='tab'||g.k==='soft'&&K.WIN&&rect(p.c)&&rect(g.c))g.tp=g.it.p||(g.k==='tab'&&z.p!=null?z.p||null:rect(p.c)?z.q||(z.q=spot(p,g)):null)});
  L.forEach(function(g){if(g.b-g.a<.5){g.a=0;g.b=g.dur+g.x}var n=(g.b-g.a)/g.v;g.nat=n;if(g.it.d){if(g.it.d>n||g.c.free){var q=Math.max(-g.dur*.6,(g.it.d-n)*g.v);g.x+=q;g.b+=q}else g.v*=n/g.it.d}g.T=(g.b-g.a)/g.v});
  /* 이어지는 동안 화면 자리가 튀지 않게 모두 같은 자리로 */
  var hi=0;if(O.bare)L.forEach(function(g){H.aim(g.c);hi+=g.c.vp?1:-1});L.forEach(function(g){g.vp=O.fit?null:hi>0?1:0});
  L.forEach(function(g,i){g.f=i?Math.min(g.it.f!=null&&g.k!=='cut'&&g.k!=='same'?g.it.f:g.k==='soft'&&K.WIN&&rect(g.c)?.1:FT[g.k],1.5):0;g.lag=g.k&&!/^(same|cut|soft)$/.test(g.k)?g.f*.65:0;g.run=g.T});
  var tr=track(L);L.forEach(function(g){g.end=g.at+g.T});t=L[N-1].end;
  return P={L:L,T:t,tr:tr,grp:tr.grp}}
function idx(t){var L=plan().L,i=L.length-1;while(i>0&&t<L[i].at)i--;return i}
var A1,B1;
function one(x,g,t,bg,key){as(g.it,function(c){if(K.ptr)K.mq=function(){return true};try{K.render(x,c,g.a+Math.max(0,Math.min(g.run,t-g.at-g.lag))*g.v,{exit:g.ex,x:g.x,bg:bg,key:key,vp:g.vp})}finally{K.mq=null}})}
/* ── 전체 영상에 하나뿐인 마우스 ──
   칸마다 있는 경로를 한 줄의 시간표로 이음: 앞 칸의 마지막 자리에서 다음 칸의 첫 목표로 바로 감(모션의 임시 시작 자리는 안 씀).
   손이 옮겨 갈 시간이 모자라면 그만큼만 다음 칸의 시작(lag)이나 앞 칸의 끝(tail)을 기다림. 자리는 영상 크기 기준 */
function mousy(g){return !!K.ptr&&g.it.o.mc!=='n'&&(K.DESK?!g.c.full:!!rect(g.c)&&!isPhone(g.c))}
function track(L){var N=[],t=0,z=S.size.split('x').map(Number),last=null,grp=K.DESK?L.filter(function(g){return g.c.f!==K.DESK&&!g.c.full}).map(function(g){return[typeof g.c.box[0]==='function'?g.c.box[0]():g.c.box[0],g.c.box[1]]}):null,
    put=function(g,q){var m=K.base(z[0],z[1],g.c,g.vp);return{x:m.e+q.x*m.s,y:m.f+q.y*m.s,s:m.s}},go=function(p,q){var d=Math.hypot(p.x-q.x,p.y-q.y)/q.s;return d<4?0:Math.max(.38,Math.min(.95,.3+d/1500))},rest=function(q){return q.p?.14:.04},add=function(q){N.push(q);last=q};K.grp=grp;
  try{L.forEach(function(g,i){var ns=!K.ptr?[]:g.r.ms.map(function(q){var r=put(g,q);r.T=((q.raw?q.t:K.when(g.c,g.x,q.t)[0])-g.a)/g.v;r.d=q.d/g.v;r.p=q.p;r.pr=q.pr;r.raw=q.raw;return r}).filter(function(q){return q.T>=-.001&&q.T<=g.run+.001}),f=L.find(function(e){return e.r.m0}),w;
    if(!i&&f&&K.ptr){var q0=put(f,f.r.m0);q0.T=0;add(q0);if(f===g&&ns.length&&!ns[0].raw){g.lag=Math.max(0,Math.min(go(q0,ns[0]),.6)-ns[0].T);ns[0].d=Math.max(ns[0].d,Math.min(.6,ns[0].T+g.lag))}}
    /* 붙어 움직이다 다른 데로 건너뛰면: 그 앞의 가만히 있는 동안 옮겨 감 */
    for(var j=1;j<ns.length;j++)if(ns[j].raw&&Math.hypot(ns[j].x-ns[j-1].x,ns[j].y-ns[j-1].y)>90*ns[j].s){var h0=j-1;while(h0>0&&ns[j].T-ns[h0-1].T<.6&&Math.hypot(ns[h0-1].x-ns[j-1].x,ns[h0-1].y-ns[j-1].y)<3*ns[j].s)h0--;ns.splice(h0+1,j-h0-1);j=h0+1;ns[j]=Object.assign({},ns[j],{raw:0,far:1,d:ns[j].T-ns[h0].T})}
    /* 넘어가려고 누르는 자리 */
    if(i&&g.tp&&mousy(g)&&mousy(L[i-1])){var c=put(g,{x:g.tp[0],y:g.tp[1]}),pr=L.concat().reduce(function(a,e){return a||(e.r.ms.find(function(q){return q.pr})||{}).pr},null)||function(u,a){return c01(1-Math.abs(u-a-.06)/.12)};if(!last){last={x:c.x+90*c.s,y:c.y+120*c.s,s:c.s,T:0};N.push(last)}
      w=go(last,c);var tail=Math.max(0,last.T+rest(last)+w-t);L[i-1].T+=tail;t+=tail;c.T=t;c.d=w;c.p=true;c.pr=pr;c.far=1;add(c)}
    g.at=t;if(ns.length&&i&&last){w=go(last,ns[0]);g.lag+=Math.max(0,w+rest(last)-(t+g.lag+ns[0].T-last.T));if(!ns[0].raw){ns[0].d=w;ns[0].far=1}else{var h=Object.assign({},ns[0],{raw:0,d:w,far:1});ns.unshift(h)}}
    ns.forEach(function(q){q.T+=t+g.lag;add(q)});g.T=g.lag+g.run;t+=g.T})}finally{K.grp=null}
  N.grp=grp;N.W=z[0];var g0=L.find(function(g){return g.c.f!==K.DESK})||L[0];K.grp=grp;N.s=K.base(z[0],z[1],g0.c,g0.vp).s/z[0];K.grp=null;return N}
/* t초의 마우스 [x, y, 누름] */
function where(N,t){if(!N.length)return null;var i=N.length-1,k=0,j;while(i>0&&t<N[i].T)i--;for(j=Math.max(0,i-3);j<Math.min(N.length,i+4);j++)if(N[j].p)k=Math.max(k,N[j].pr(t,N[j].T));var a=N[i],b=N[i+1];if(!b||t<a.T)return[a.x,a.y,k];
  var d=Math.min(b.d,b.T-a.T),u=d>0?c01((t-b.T+d)/d):t>=b.T?1:0,v=b.raw?u:b.far?u*u*u*(u*(u*6-15)+10):u*u*(3-2*u),X=b.x-a.x,Y=b.y-a.y,o=b.far?Math.sin(Math.PI*v)*Math.min(.05,24*b.s/(Math.hypot(X,Y)||1)):0;return[a.x+X*v-Y*o,a.y+Y*v+X*o,k]}
function pointer(x,i,t){var P=plan(),L=P.L,g=L[i],p=L[i-1],q=K.ptr&&where(P.tr,t),n=mousy(g),o=p?mousy(p):n,a=n===o?n?1:0:n?sm((t-g.at)/(g.f||.2)):1-sm((t-g.at)/(g.f||.2));if(!q||a<=0)return;
  var k=x.canvas.width/P.tr.W,s=P.tr.s*x.canvas.width;K.on(x,function(){x.save();x.globalAlpha=a;x.globalCompositeOperation='source-over';x.setTransform(s,0,0,s,q[0]*k,q[1]*k);K.ptr(0,0,q[2]);x.restore()})}
/* 손가락: 누르기 전부터 뗀 뒤까지. 뒤로 가기는 화면과 같이 움직임 */
function finger(x,i,t){if(S.fing===false)return;var L=plan().L;[L[i],L[i+1]].forEach(function(g,j){if(!g||!g.f)return;var c=L[i+j-1]&&L[i+j-1].c;if(!c||!isPhone(c)||!isPhone(g.c))return;var u=t-g.at,X,Y,a=0,s=1,f=g.f;
    if(g.k==='pop'){if(u<-.25||u>f*.8)return;X=10+300*nav('pop',c01(u/f));Y=470-18*c01(u/f);a=c01((u+.25)/.15)*c01((f*.8-u)/.12)}
    else if(g.k==='down'){if(u<-.25||u>f*.7)return;X=200;Y=300+420*nav('down',c01(u/f));a=c01((u+.25)/.15)*c01((f*.7-u)/.12)}
    else if(g.k==='scroll'||g.k==='page'||g.k==='sheet'){if(g.k==='sheet'&&!g.sh[1]||u<-.25||u>f*.62)return;var q=g.k==='scroll'?-g.sy:g.k==='page'?-460:430,y0=g.k==='scroll'?(q<0?640:300):g.k==='page'?660:g.sh[0]+22,v=c01(u/f/.62);X=205+6*v;Y=Math.max(110,Math.min(790,y0+q*(.35*v+.65*nav(g.k,v))));a=c01((u+.25)/.15)*c01((f*.62-u)/.12)}
    else{if(!g.tp||u<-.38||u>.16)return;X=g.tp[0];Y=g.tp[1];a=c01((u+.38)/.16)*c01((.16-u)/.14);s=u<-.1?1.18:1.18-.26*c01((u+.1)/.08)+.2*c01(u/.16)}
    var m=K.base(x.canvas.width,x.canvas.height,g.c,g.vp);x.save();x.setTransform(m.s,0,0,m.s,m.e,m.f);x.globalAlpha=a*.62;x.beginPath();x.arc(X,Y,21*(window.TOUCH?TOUCH.k():1)*s,0,7);x.fillStyle='rgba(130,132,142,.8)';x.fill();x.lineWidth=2;x.strokeStyle='rgba(255,255,255,.95)';x.stroke();x.restore()})}
/* 넘어가는 빠르기: 아이폰처럼 빠르게 출발해 부드럽게 멈춤. 손가락을 따라가는 것은 천천히 출발 */
function nav(k,u){if(k==='scroll'||k==='page'||k==='sheet'){var j=Math.min(1,u*1.05);return j<.3?j*j*1.9:nav('push',(j-.3)/.7)*.829+.171}if(k==='pop'||k==='down')return u*u*u*(u*(u*6-15)+10);var w=8.5,f=function(v){return 1-(1+w*v)*Math.exp(-w*v)};return f(u)/f(1)}
function buf(q,w,h){if(q.canvas.width!==w||q.canvas.height!==h){q.canvas.width=w;q.canvas.height=h}return q}
function path(x,X,Y,w,h,r){x.beginPath();x.roundRect(X,Y,w,h,Math.max(0,r))}
/* t초 장면 */
function draw(x,t,bg){var P=plan(),L=P.L,i=idx(t),g=L[i];K.grp=P.grp;try{scene(x,t,bg,L,i,g);pointer(x,i,t);finger(x,i,t)}finally{K.grp=null}}
function scene(x,t,bg,L,i,g){var u=g.f?(t-g.at)/g.f:1;if(u>=1)return one(x,g,t,bg);var p=L[i-1],w=x.canvas.width,h=x.canvas.height,R=rect(g.c),Rp=rect(p.c),ok=alike(g.c,p.c),k=ok&&!R&&!/^(same|soft)$/.test(g.k)?'soft':g.k;A1=buf(A1||el('canvas').getContext('2d'),w,h);B1=buf(B1||el('canvas').getContext('2d'),w,h);
  var m=K.base(w,h,g.c,g.vp),ba=null,bb=null,sb=R&&ok&&isPhone(g.c)&&!/^(same|soft|sheet)$/.test(k),hook=function(f){return function(c){var q=K.c(),z=q.getTransform();if(q.globalAlpha<.99||Math.abs(z.a-m.s)>m.s*.004||Math.abs(z.e-m.e)>m.s*2||Math.abs(z.f-m.f)>m.s*2)return false;f(c);return true}};
  try{if(sb)K.bq=hook(function(c){ba=[c]});one(A1,p,t,null,!!bg);if(sb)K.bq=hook(function(c){bb=[c]});one(B1,g,t,null,!!bg)}finally{K.bq=null}
  var a=A1.canvas,b=B1.canvas;x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.clearRect(0,0,w,h);
  if(!ok&&k!=='same'&&K.DESK&&g.c.f!==K.DESK&&p.c.f!==K.DESK){/* 컴퓨터 창: 새 창이 위에 열리고 앞 창은 그 뒤에서 닫힘 */x.globalAlpha=1-sm((u-.45)/.55);x.drawImage(a,0,0);x.globalAlpha=sm(u/.5);x.drawImage(b,0,0)}
  else if(!ok&&k!=='same'){/* 부품: 앞은 줄어들며 사라지고 뒤는 커지며 나타남 */var o=sm(u/.55),n=nav('push',c01((u-.3)/.7)),put=function(v,al,s){x.globalAlpha=al;x.drawImage(v,w/2*(1-s),h/2*(1-s),w*s,h*s)};put(a,1-o,1-.05*o);put(b,c01(n*1.4),.93+.07*n)}
  else if(k==='same'||k==='soft'||k==='tab'){var q=sm(u);x.globalAlpha=1-q;x.drawImage(a,0,0);x.globalAlpha=q;x.globalCompositeOperation='lighter';x.drawImage(b,0,0)}
  else{var X=m.e+R[0]*m.s,Y=m.f+R[1]*m.s,W=R[2]*m.s,Q=R[3]*m.s,rad=O.bare&&isPhone(g.c)?0:R[4]*m.s,v=nav(k,u),dimm=function(al){x.fillStyle='rgba(0,0,0,'+al.toFixed(3)+')';x.fillRect(X,Y,W,Q)},lay=function(c,dx,dy){x.drawImage(c,dx,dy)},edge=function(f){x.save();x.shadowColor='rgba(0,0,0,.28)';x.shadowBlur=26*m.s;f();x.restore()};
    x.save();path(x,X,Y,W,Q,rad);x.clip();
    if(g.pn&&k==='scroll'){var n4=g.pn,dy=g.sy*m.s,q=sm(u);x.globalAlpha=1-q;x.drawImage(a,0,0);x.globalAlpha=q;x.globalCompositeOperation='lighter';x.drawImage(b,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';path(x,m.e+n4[0]*m.s,m.f+n4[1]*m.s,n4[2]*m.s,n4[3]*m.s,0);x.clip();lay(b,0,dy*(1-v));x.globalAlpha=1-c01((u-.35)/.5);path(x,0,m.f+n4[1]*m.s-dy*v,w,n4[3]*m.s,0);x.clip();lay(a,0,-dy*v)}
    else if(k==='push'){lay(a,-W*.3*v,0);dimm(.12*v);edge(function(){lay(b,W*(1-v),0)})}
    else if(k==='pop'){lay(b,-W*.3*(1-v),0);dimm(.12*(1-v));edge(function(){lay(a,W*v,0)})}
    else if(k==='up'){lay(a,0,0);dimm(.3*v);edge(function(){lay(b,0,Q*(1-v))})}
    else if(k==='scroll'||k==='page'){/* 내용은 한 장처럼 같이 움직이고, 위아래 막대는 제자리에서 바뀜 */var d=k==='page'?Q:g.sy*m.s,q=sm(u),bh=k==='page'?84*m.s:92*m.s,th=k==='page'?0:112*m.s,strip=function(y,h){if(!h)return;x.save();path(x,X,y,W,h,0);x.clip();x.clearRect(X,y,W,h);x.globalAlpha=1-q;x.drawImage(a,0,0);x.globalAlpha=q;x.globalCompositeOperation='lighter';x.drawImage(b,0,0);x.restore()};x.fillStyle=k==='page'?'#000':'rgba(0,0,0,0)';if(k==='page')x.fillRect(X,Y,W,Q);
      if(k==='scroll'){lay(b,0,d*(1-v));x.save();path(x,X,d>0?Y-d*v:Y-d*v,W,Q,0);x.clip();x.globalAlpha=1-c01((u-.35)/.5);lay(a,0,-d*v);x.restore();x.save();x.globalCompositeOperation='destination-over';lay(b,0,0);x.restore();strip(Y,th)}else{lay(a,0,-d*v);lay(b,0,d*(1-v))}strip(Y+Q-bh,bh)}
    else if(k==='sheet'){var o=g.sh[1],w1=o?1-v:v,sy=Y+g.sh[0]*m.s,F=o?a:b,bk=o?b:a;lay(bk,0,0);x.save();x.globalAlpha=w1;path(x,X,Y,W,sy-Y+30*m.s,0);x.clip();lay(F,0,0);x.restore();dimm(.4*w1*(1-w1));var hh=Y+Q-sy,dy=hh*(1-w1);x.save();x.shadowColor='rgba(0,0,0,.18)';x.shadowBlur=20*m.s;path(x,X,sy+dy,W,hh+60*m.s,36*m.s);x.fillStyle='#fff';x.fill();x.restore();x.save();path(x,X,sy+dy,W,hh+60*m.s,36*m.s);x.clip();lay(F,0,dy);x.restore()}
    else if(k==='down'){lay(b,0,0);dimm(.3*(1-v));edge(function(){lay(a,0,Q*v)})}
    else{var tp=g.tp||[R[0]+R[2]/2,R[1]+R[3]/2],w0=W*.5,h0=Q*.16,cx=m.e+tp[0]*m.s,cy=m.f+tp[1]*m.s,x1=lerp(Math.max(X+8*m.s,Math.min(X+W-w0-8*m.s,cx-w0/2)),X,v),y1=lerp(cy-h0/2,Y,v),w1=lerp(w0,W,v),h1=lerp(h0,Q,v),s=w1/W;dimm(0);lay(a,0,0);dimm(.35*v);x.save();x.globalAlpha=c01(u*6);path(x,x1,y1,w1,h1,lerp(22*m.s,rad,v));x.save();x.shadowColor='rgba(0,0,0,.3)';x.shadowBlur=30*m.s*(1-v*.8);x.fillStyle='#888';x.fill();x.restore();x.clip();x.drawImage(b,X,Y,W,Q,x1,y1,w1,Q*s);x.restore()}
    x.restore()}
  x.globalAlpha=1;x.globalCompositeOperation='source-over';
  /* 시간·아일랜드·신호는 화면이 넘어가도 제자리 */
  if((ba||bb)&&window.PH){var c=u>.45?bb||ba:ba||bb,al=ba&&bb?1:bb?sm(u):1-sm(u);as((c===bb?g:p).it,function(){K.on(x,function(){x.save();x.setTransform(m.s,0,0,m.s,m.e,m.f);x.globalAlpha=al;PH.bar(c[0]);x.restore()})})}
  if(bg){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='destination-over';x.fillStyle=bg;x.fillRect(0,0,w,h)}x.restore()}
window.SEQ={boot:function(h){H=h;S=h.set;S.seq=(Array.isArray(S.seq)?S.seq:[]).filter(function(q){return q&&clip(q.id)}).map(function(q){q.o=q.o||{};return q})},clip:clip,on:on,join:function(){return !!(H&&S.join)},plan:plan,draw:draw,idx:idx,as:as,rect:rect,alike:alike,dirty:function(){P=null},changed:function(){}};
})();

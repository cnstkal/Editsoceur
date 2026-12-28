/* 투명 배경 MOV 저장: ProRes 4444(알파 8비트) 인코더 + MOV 묶기. 외부 라이브러리 없이 브라우저에서 동작
   var m=new ProResMov(폭,높이,fps); m.add(imageData.data); m.finish() → Blob */
(function(){
var SCAN=[0,1,8,9,2,3,10,11,16,17,24,25,18,19,26,27,4,5,12,20,13,6,7,14,21,28,29,22,15,23,30,31,32,33,40,48,41,34,35,42,49,56,57,50,43,36,37,44,51,58,59,52,45,38,39,46,53,60,61,54,47,55,62,63];
var QM=[4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,5,4,4,4,4,4,4,5,5,4,4,4,4,4,5,5,6,4,4,4,4,5,5,6,7,4,4,4,4,5,6,7,7];
var DCB=[0x04,0x28,0x4D,0x70],ACB=[0x04,0x28,0x4C,0x05,0x29,0x06,0x0A];
var RUN=[5,5,3,3,0,4,4,4,4,1,1,1,1,1,1,2],LEV=[0,6,3,5,0,1,1,1,1,2];
var Q=2,IQ,IQS={};[2,6].forEach(function(z){IQS[z]=new Float32Array(QM.map(function(q){return 1/(q*z)}))});IQ=IQS[2];   // Q: 압축 정도. 평소 2, 입자가 많은 칸만 6
var C=new Float32Array(64);   // DCT 행렬(직교) × 2 → 두 번 곱하면 ProRes 규격 배율(×4)
for(var u=0;u<8;u++)for(var n=0;n<8;n++)C[u*8+n]=2*Math.cos((2*n+1)*u*Math.PI/16)*(u?.5:Math.SQRT1_2/2);
/* 비트 쓰기 */
var out=new Uint8Array(1<<20),op=0,acc=0,nb=0;
function put(n,v){
  while(n>0){var k=Math.min(n,8-nb),s=n-k;acc=(acc<<k)|((v>>>s)&((1<<k)-1));nb+=k;n-=k;if(nb===8){out[op++]=acc;acc=0;nb=0}}
}
function flush(){if(nb){out[op++]=acc<<(8-nb);acc=0;nb=0}}
function vlc(cb,v){
  var sb=(cb&3)+1,ro=cb>>5,eo=(cb>>2)&7,sv=sb<<ro;
  if(v>=sv){v-=sv-(1<<eo);var e=31-Math.clz32(v);put(e-eo+sb,0);put(e+1,v)}
  else{var x=v>>ro;if(x)put(x,0);put(1,1);if(ro)put(ro,v&((1<<ro)-1))}
}
function code(x){return (x*2)^(x>>31)}
var coef=new Int32Array(64*32),tmp=new Float32Array(64);
function dct(src,o,st,dst){
  var i,u,n,s,flat=true,f=src[o];
  for(i=0;i<8&&flat;i++)for(n=0;n<8;n++)if(src[o+i*st+n]!==f){flat=false;break}
  if(flat){coef.fill(0,dst,dst+64);coef[dst]=Math.trunc((f*32-16384)*IQ[0]);return}
  for(i=0;i<8;i++)for(u=0;u<8;u++){s=0;for(n=0;n<8;n++)s+=C[u*8+n]*src[o+i*st+n];tmp[i*8+u]=s}
  for(u=0;u<8;u++)for(i=0;i<8;i++){s=0;for(n=0;n<8;n++)s+=C[u*8+n]*tmp[n*8+i];
    if(!u&&!i)s-=16384;coef[dst+u*8+i]=Math.round(s*IQ[u*8+i])}
}
function plane(src,w,mbs,chroma){
  var b=0,m,k,N=mbs*4,off=chroma?[0,8*w,8,8*w+8]:[0,8,8*w,8*w+8];
  for(m=0;m<mbs;m++)for(k=0;k<4;k++)dct(src,m*16+off[k],w,64*b++);
  var prev=coef[0],cb=3,sign=0,c,d,ns,i,idx,run=0,rc=RUN[4],lc=LEV[2],l,a;
  vlc(0xB8,code(prev));
  for(i=1;i<N;i++){d=coef[i*64]-prev;prev=coef[i*64];ns=d>>31;d=(d^sign)-sign;c=code(d);vlc(DCB[cb],c);cb=Math.min((c+(c&1))>>1,3);sign=ns}
  for(i=1;i<64;i++)for(idx=SCAN[i];idx<N*64;idx+=64){
    l=coef[idx];
    if(l){a=l<0?-l:l;vlc(ACB[rc],run);vlc(ACB[lc],a-1);put(1,l<0?1:0);rc=RUN[Math.min(run,15)];lc=LEV[Math.min(a,9)];run=0}else run++;
  }
  flush();
}
function adiff(cur,prev){
  var d=(cur-prev)&255;if(d>=248)d-=256;
  if(d<-8||d>8||!d){put(1,1);put(8,d&255)}else{put(1,0);put(3,Math.abs(d)-1);put(1,d<0?1:0)}
}
function arun(r){if(r){put(1,0);if(r<16)put(4,r);else put(15,r)}else put(1,1)}
function alpha(A,n){
  var prev=255,run=0,i,c=A[0];adiff(c,prev);prev=c;
  for(i=1;i<n;i++){c=A[i];if(c!==prev){arun(run);adiff(c,prev);prev=c;run=0}else run++}
  if(run)arun(run);flush();
}
var Y=new Float32Array(2048),U=new Float32Array(2048),V=new Float32Array(2048),A=new Uint8Array(2048),R=new Uint8Array(2048),G=new Uint8Array(2048),B=new Uint8Array(2048);
function slice(px,W,H,x0,y0,mbs){   // → {buf(머리 8 + 데이터)}
  var w=mbs*16,x,y,i,o,j,last,first,any=false;
  for(y=0;y<16;y++){
    var sy=Math.min(H-1,y0+y);last=-1;first=-1;
    for(x=0;x<w;x++){
      i=y*w+x;o=(sy*W+Math.min(W-1,x0+x))*4;A[i]=px[o+3]<2?0:px[o+3];
      if(A[i]){R[i]=px[o];G[i]=px[o+1];B[i]=px[o+2];if(first<0)first=x;last=i;any=true}
      else if(last>=0){R[i]=R[last];G[i]=G[last];B[i]=B[last]}   // 투명한 곳은 옆 색으로 채워 테두리에 검은 띠가 안 생기게
    }
    if(first<0){for(x=0;x<w;x++){i=y*w+x;if(y&&any){j=i-w;R[i]=R[j];G[i]=G[j];B[i]=B[j]}else R[i]=G[i]=B[i]=0}}
    else for(x=0;x<first;x++){i=y*w+x;j=y*w+first;R[i]=R[j];G[i]=G[j];B[i]=B[j]}
  }
  for(i=0;i<w*16;i++){var r=R[i],g=G[i],b=B[i];   // BT.709, 10비트 제한 범위
    Y[i]=64+(.2126*r+.7152*g+.0722*b)*3.435294;U[i]=512+(-.114572*r-.385428*g+.5*b)*3.513725;V[i]=512+(.5*r-.454153*g-.045847*b)*3.513725}
  for(var t=0;t<2;t++){
    Q=t?6:2;IQ=IQS[Q];op=8;acc=nb=0;out[0]=64;out[1]=Q;
    plane(Y,w,mbs,0);var a=op;plane(U,w,mbs,1);var bb=op;plane(V,w,mbs,1);var c=op;
    if(c<700*mbs)break;
  }
  alpha(A,w*16);
  [a-8,bb-a,c-bb].forEach(function(v,k){out[2+k*2]=v>>8;out[3+k*2]=v&255});
  return out.slice(0,op);
}
function be(n,v){var a=[];while(n--)a.push(Math.floor(v/Math.pow(256,n))%256);return a}
function str(s){return s.split('').map(function(c){return c.charCodeAt(0)})}
function box(t){var a=[];for(var i=1;i<arguments.length;i++)a=a.concat(arguments[i]);return be(4,a.length+8).concat(str(t),a)}
function Mov(W,H,fps){
  this.W=W;this.H=H;this.fps=fps;this.sizes=[];this.parts=[];this.prev=null;this.bytes=0;
  var mw=Math.ceil(W/16),mh=Math.ceil(H/16),S=[],x,y,n;
  for(y=0;y<mh;y++)for(x=0,n=8;x<mw;x+=n){while(mw-x<n)n>>=1;S.push([x*16,y*16,n])}
  this.S=S;this.cache=new Array(S.length);
}
Mov.prototype.add=function(px){
  var W=this.W,H=this.H,S=this.S,cur=new Uint32Array(px.buffer.slice(px.byteOffset,px.byteOffset+px.byteLength)),prev=this.prev,i,y,x,s,tot=0,same;
  for(i=0;i<S.length;i++){
    s=S[i];same=!!prev;
    if(same)for(y=s[1];y<Math.min(H,s[1]+16)&&same;y++)for(x=y*W+s[0];x<y*W+Math.min(W,s[0]+s[2]*16);x++)if(cur[x]!==prev[x]){same=false;break}
    if(!same)this.cache[i]=slice(px,W,H,s[0],s[1],s[2]);   // 안 바뀐 칸은 앞 장면 결과를 그대로 씀
    tot+=this.cache[i].length;
  }
  this.prev=cur;
  var hd=be(2,148).concat(be(2,0),str('apl0'),be(2,W),be(2,H),[3<<6,0,1,1,1,0x41,0,3],QM,QM),pic=8+S.length*2+tot,size=8+148+pic;
  var f=new Uint8Array(size),p=0;
  f.set(be(4,size).concat(str('icpf'),hd,[0x40],be(4,pic),be(2,S.length),[3<<4]));p=8+148+8;
  for(i=0;i<S.length;i++){f[p++]=this.cache[i].length>>8;f[p++]=this.cache[i].length&255}
  for(i=0;i<S.length;i++){f.set(this.cache[i],p);p+=this.cache[i].length}
  this.sizes.push(size);this.bytes+=size;this.parts.push(new Blob([f]));
};
/* pcm: 48kHz 16비트 스테레오 Int16Array. 있으면 소리 길을 하나 더 넣음(1초씩 번갈아 담음) */
Mov.prototype.finish=function(pcm){
  var W=this.W,H=this.H,n=this.sizes.length,T=this.fps,Z=[0,0,0,0],one=[0,1,0,0],mat=one.concat(Z,Z,Z,one,Z,Z,Z,[64,0,0,0]);
  var ftyp=box('ftyp',str('qt  '),be(4,0x200),str('qt  ')),start=ftyp.length+16;
  var name=str('Apple ProRes 4444');while(name.length<31)name.push(0);
  var ent=box('ap4h',be(6,0),be(2,1),Z,str('appl'),Z,be(4,1023),be(2,W),be(2,H),[0,72,0,0,0,72,0,0],Z,be(2,1),[17],name,be(2,32),[255,255],
    box('colr',str('nclc'),be(2,1),be(2,1),be(2,1)),box('fiel',[1,0]),box('pasp',be(4,1),be(4,1)));
  var off=[],o=start,data=[],ao=[],ac=[],N=pcm?pcm.length/2:0,ap=0,parts=this.parts,k;
  this.sizes.forEach(function(s,i){if(N&&i%T===0&&ap<N){k=i+T>=n?N-ap:Math.min(N-ap,48000);data.push(new Blob([pcm.subarray(ap*2,(ap+k)*2)]));ao.push(o);ac.push(k);ap+=k;o+=k*4}off.push(o);o+=s;data.push(parts[i])});
  var co=[],sz=[];off.forEach(function(v,i){Array.prototype.push.apply(co,be(8,v))});this.sizes.forEach(function(v){Array.prototype.push.apply(sz,be(4,v))});
  var hdl=function(a,b,nm){return box('hdlr',Z,str(a),str(b),str('appl'),be(8,0),[nm.length],str(nm))};
  var stbl=box('stbl',box('stsd',Z,be(4,1),ent),box('stts',Z,be(4,1),be(4,n),be(4,1)),box('stsc',Z,be(4,1),be(4,1),be(4,1),be(4,1)),box('stsz',Z,Z,be(4,n),sz),box('co64',Z,be(4,n),co));
  var snd=[];
  if(N){var sc=[],e=0;ac.forEach(function(v,i){if(i&&v===ac[i-1])return;e++;sc=sc.concat(be(4,i+1),be(4,v),be(4,1))});var cb=[];ao.forEach(function(v){Array.prototype.push.apply(cb,be(8,v))});
    snd=box('trak',box('tkhd',[0,0,0,15],Z,Z,be(4,2),Z,be(4,n),be(8,0),be(2,0),be(2,0),[1,0,0,0],mat,be(4,0),be(4,0)),
      box('mdia',box('mdhd',Z,Z,Z,be(4,48000),be(4,N),be(4,0)),hdl('mhlr','soun','SoundHandler'),
        box('minf',box('smhd',Z,Z),hdl('dhlr','alis','DataHandler'),box('dinf',box('dref',Z,be(4,1),box('alis',[0,0,0,1]))),
          box('stbl',box('stsd',Z,be(4,1),box('sowt',be(6,0),be(2,1),Z,Z,be(2,2),be(2,16),Z,be(2,48000),[0,0])),box('stts',Z,be(4,1),be(4,N),be(4,1)),box('stsc',Z,be(4,e),sc),box('stsz',Z,be(4,4),be(4,N)),box('co64',Z,be(4,ao.length),cb)))))}
  var moov=box('moov',box('mvhd',Z,Z,Z,be(4,T),be(4,n),one,[1,0],be(10,0),mat,be(24,0),be(4,N?3:2)),
    box('trak',box('tkhd',[0,0,0,15],Z,Z,be(4,1),Z,be(4,n),be(8,0),be(8,0),mat,be(2,W),[0,0],be(2,H),[0,0]),
      box('mdia',box('mdhd',Z,Z,Z,be(4,T),be(4,n),be(4,0)),hdl('mhlr','vide','VideoHandler'),
        box('minf',box('vmhd',[0,0,0,1],be(8,0)),hdl('dhlr','alis','DataHandler'),box('dinf',box('dref',Z,be(4,1),box('alis',[0,0,0,1]))),stbl))),snd);
  return new Blob([new Uint8Array(ftyp),new Uint8Array(be(4,1).concat(str('mdat'),be(8,this.bytes+N*4+16)))].concat(data,[new Uint8Array(moov)]),{type:'video/quicktime'});
};
window.ProResMov=Mov;
})();
